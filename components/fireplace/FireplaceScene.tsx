"use client";

/*
 * A grand direct-vent gas fireplace, built procedurally in React Three Fiber,
 * shown as a cutaway so the working parts are visible: the control compartment
 * under the firebox is open, and the chase above the mantel is cut away to show
 * the co-axial vent pipe. Every part is clickable and has a camera view.
 */

import { RoundedBox } from "@react-three/drei";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { Flame } from "../visuals/Flame3D";

// ----------------------------------------------------------------- textures --

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Stacked ledgestone, drawn once on a canvas. */
function useStoneTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 1024;
    const g = c.getContext("2d")!;
    const r = rng(7);
    g.fillStyle = "#151311";
    g.fillRect(0, 0, 1024, 1024);
    let y = 0;
    while (y < 1024) {
      const h = 14 + r() * 26;
      let x = -r() * 120;
      while (x < 1024) {
        const w = 70 + r() * 220;
        const v = 38 + r() * 40;
        const warm = r() * 10;
        g.fillStyle = `rgb(${v + warm},${v + warm * 0.6},${v})`;
        g.fillRect(x + 2, y + 2, w - 4, h - 4);
        g.fillStyle = `rgba(255,255,255,${0.03 + r() * 0.05})`;
        g.fillRect(x + 2, y + 2, w - 4, 2);
        x += w;
      }
      y += h;
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }, []);
}

/** Fine mesh for the safety screen. */
function useMeshTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    g.strokeStyle = "rgba(20,20,20,1)";
    g.lineWidth = 2;
    for (let i = 0; i <= 64; i += 8) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 64);
      g.moveTo(0, i);
      g.lineTo(64, i);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(60, 24);
    return t;
  }, []);
}

// -------------------------------------------------------------- part frames --

/** Camera view per part: where to look, and from which direction. */
export const views: Record<string, { target: [number, number, number]; offset: [number, number, number] }> = {
  overview: { target: [0, 1.85, 0], offset: [0, 0.45, 8.2] },
  pilot: { target: [-1.3, 0.82, -0.25], offset: [0.45, 0.3, 1.5] },
  burner: { target: [0, 0.85, -0.4], offset: [0.2, 0.55, 2.5] },
  valve: { target: [-0.95, 0.38, -0.25], offset: [0.25, 0.2, 1.35] },
  board: { target: [-0.1, 0.42, -0.45], offset: [0.1, 0.12, 1.35] },
  remote: { target: [1.55, 0.24, 0.42], offset: [-0.35, 0.7, 1.25] },
  media: { target: [0, 1.0, -0.4], offset: [-0.3, 0.35, 2.3] },
  vent: { target: [0, 3.75, -0.25], offset: [0.4, -0.1, 3.4] },
  blower: { target: [1.0, 0.4, -0.3], offset: [-0.75, 0.2, 1.15] },
  glass: { target: [0, 1.3, 0], offset: [1.2, 0.25, 3.4] },
};

/** Where each hotspot marker floats. */
export const anchors: Record<string, [number, number, number]> = {
  pilot: [-1.3, 0.98, -0.15],
  burner: [0.45, 0.8, -0.1],
  valve: [-0.95, 0.53, -0.05],
  board: [-0.1, 0.58, -0.3],
  remote: [1.6, 0.36, 0.42],
  media: [-0.45, 1.25, -0.4],
  vent: [0.0, 3.9, 0.05],
  blower: [1.0, 0.58, -0.05],
  glass: [1.15, 1.7, 0.05],
};

function Part({
  id,
  onSelect,
  onHover,
  children,
}: {
  id: string;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  children: ReactNode;
}) {
  return (
    <group
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(id);
      }}
      onPointerOut={() => onHover(null)}
    >
      {children}
    </group>
  );
}

const noRay = () => null;

// --------------------------------------------------------------- the scene --

export default function FireplaceScene({
  selected,
  hovered,
  onSelect,
  onHover,
  fireOn,
  compact,
  hotspots,
}: {
  selected: string | null;
  hovered: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  fireOn: boolean;
  /** Small screens: panel sits at the bottom instead of the right. */
  compact: boolean;
  /** DOM hotspot buttons, positioned over their parts every frame. */
  hotspots: { current: Record<string, HTMLElement | null> };
}) {
  const stone = useStoneTexture();
  const meshTex = useMeshTexture();
  const stoneL = useMemo(() => {
    const t = stone.clone();
    t.repeat.set(5.85 / 3, 5 / 3);
    t.needsUpdate = true;
    return t;
  }, [stone]);
  const stoneTop = useMemo(() => {
    const t = stone.clone();
    t.repeat.set(3.5 / 3, 2.9 / 3);
    t.offset.set(0.3, 0.1);
    t.needsUpdate = true;
    return t;
  }, [stone]);

  const flameI = useRef(1);
  const fireLight = useRef<THREE.PointLight>(null);
  const blowerCage = useRef<THREE.Group>(null);
  const led = useRef<THREE.MeshStandardMaterial>(null);
  const pilotFlame = useRef<THREE.Mesh>(null);
  const embers = useRef<THREE.MeshStandardMaterial>(null);

  // camera rig
  const { camera, size, pointer } = useThree();
  const cur = useRef({ pos: new THREE.Vector3(0, 2.4, 9), target: new THREE.Vector3(0, 2.05, 0) });
  const tmp = useMemo(() => ({ pos: new THREE.Vector3(), target: new THREE.Vector3() }), []);
  const proj = useMemo(() => new THREE.Vector3(), []);

  // vent air flow particles
  const flow = useMemo(() => {
    const N = 70;
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const seeds = Array.from({ length: N }, (_, i) => ({ exhaust: i % 2 === 0, t: Math.random(), a: Math.random() * Math.PI * 2 }));
    seeds.forEach((s, i) => {
      const c = s.exhaust ? [1, 0.35, 0.05] : [0.2, 0.6, 1];
      col.set(c, i * 3);
    });
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const m = new THREE.PointsMaterial({ size: 0.07, vertexColors: true, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending });
    return { g, m, seeds };
  }, []);

  useFrame(({ clock }, dt) => {
    dt = Math.min(dt, 0.05);
    const t = clock.elapsedTime;

    // camera
    const aspect = size.width / size.height;
    const v = views[selected ?? "overview"] ?? views.overview;
    const portraitK = selected ? (aspect < 1 ? 1.45 : 1) : aspect < 1.2 ? Math.min(2.4, 0.82 / aspect) : 1;
    tmp.target.set(...v.target);
    if (!selected && aspect < 1) tmp.target.y = 1.55;
    tmp.pos.set(v.target[0] + v.offset[0] * portraitK, v.target[1] + v.offset[1] * portraitK, v.target[2] + v.offset[2] * portraitK);
    if (selected) {
      const d = tmp.pos.distanceTo(tmp.target);
      if (!compact) {
        // panel on the right: slide the view so the part sits left of centre
        tmp.pos.x += d * 0.2;
        tmp.target.x += d * 0.2;
      } else {
        // panel at the bottom: raise the view so the part sits in the top half
        tmp.pos.y -= d * 0.16;
        tmp.target.y -= d * 0.16;
      }
    } else {
      tmp.pos.x += pointer.x * 0.35;
      tmp.pos.y += pointer.y * 0.2;
    }
    const k = 1 - Math.pow(0.02, dt);
    cur.current.pos.lerp(tmp.pos, k);
    cur.current.target.lerp(tmp.target, k);
    camera.position.copy(cur.current.pos);
    camera.lookAt(cur.current.target);

    // fire
    flameI.current = THREE.MathUtils.damp(flameI.current, fireOn ? 1 + Math.sin(t * 7) * 0.05 : 0, 4, dt);
    if (fireLight.current)
      fireLight.current.intensity = fireOn ? (3 + Math.sin(t * 11) * 0.4 + Math.sin(t * 6.3) * 0.5) * flameI.current : 0;
    if (embers.current) embers.current.emissiveIntensity = 0.25 + flameI.current * (0.9 + Math.sin(t * 2.3) * 0.15);
    if (pilotFlame.current) {
      const s = 1 + Math.sin(t * 20) * 0.08;
      pilotFlame.current.scale.set(s, 1 + Math.sin(t * 13) * 0.12, s);
    }
    if (blowerCage.current) blowerCage.current.rotation.x += dt * (fireOn ? 14 : 0);
    if (led.current) led.current.emissiveIntensity = Math.sin(t * 4) > 0 ? 2.5 : 0.4;

    // vent flow: exhaust rises in the inner pipe, fresh air falls in the outer ring
    const pos = flow.g.attributes.position as THREE.BufferAttribute;
    flow.seeds.forEach((s, i) => {
      s.t = (s.t + dt * (fireOn ? 0.28 : 0.04)) % 1;
      if (s.exhaust) {
        s.a += dt * 0.5;
        pos.setXYZ(i, Math.cos(s.a) * 0.06, 2.15 + s.t * 2.85, -0.25 + Math.sin(s.a) * 0.06);
      } else {
        pos.setXYZ(i, Math.cos(s.a) * 0.165, 5.0 - s.t * 2.85, -0.25 + Math.sin(s.a) * 0.165);
      }
    });
    pos.needsUpdate = true;

    // hotspots follow their parts on screen
    for (const id in anchors) {
      const el = hotspots.current[id];
      if (!el) continue;
      proj.set(...anchors[id]).project(camera);
      const x = (proj.x * 0.5 + 0.5) * size.width;
      const y = (-proj.y * 0.5 + 0.5) * size.height;
      const off = proj.z > 1 || x < -40 || y < -40 || x > size.width + 40 || y > size.height + 40;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-14px, -50%)`;
      el.style.visibility = off ? "hidden" : "";
    }
  });

  const steel = <meshStandardMaterial color="#0d0c0b" roughness={0.35} metalness={0.7} />;
  const fireboxMat = <meshStandardMaterial color="#141210" roughness={0.28} metalness={0.55} />;
  const sel = (id: string) => selected === id || hovered === id;

  const flames = [-1.15, -0.77, -0.38, 0, 0.38, 0.77, 1.15];

  return (
    <group>
      {/* lights */}
      <ambientLight intensity={0.28} />
      <hemisphereLight args={["#ffe2c4", "#120e0c", 0.45]} />
      <directionalLight position={[3, 6, 6]} intensity={0.9} color="#ffe6cc" />
      <spotLight position={[0, 6.5, 3.5]} angle={0.55} penumbra={0.8} intensity={22} distance={14} color="#ffd2a6" />
      <pointLight ref={fireLight} position={[0, 1.15, -0.1]} color="#ff7a2a" distance={7} decay={1.6} />
      <pointLight position={[0, 0.45, 0.35]} color="#cfe3ff" intensity={0.9} distance={2.2} decay={2} />
      <pointLight position={[0, 3.8, 0.6]} color="#ffd8b0" intensity={1.2} distance={3} decay={2} />

      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color="#1b1410" roughness={0.85} />
      </mesh>

      {/* stone wall, built around the openings */}
      <mesh position={[-4.675, 2.5, -0.2]}>
        <boxGeometry args={[5.85, 5, 0.4]} />
        <meshStandardMaterial map={stoneL} roughness={0.95} />
      </mesh>
      <mesh position={[4.675, 2.5, -0.2]}>
        <boxGeometry args={[5.85, 5, 0.4]} />
        <meshStandardMaterial map={stoneL} roughness={0.95} />
      </mesh>
      <mesh position={[0, 2.425, -0.2]}>
        <boxGeometry args={[3.5, 0.65, 0.4]} />
        <meshStandardMaterial map={stoneTop} roughness={0.95} />
      </mesh>
      <mesh position={[-1.1, 3.875, -0.2]}>
        <boxGeometry args={[1.3, 2.25, 0.4]} />
        <meshStandardMaterial map={stoneTop} roughness={0.95} />
      </mesh>
      <mesh position={[1.1, 3.875, -0.2]}>
        <boxGeometry args={[1.3, 2.25, 0.4]} />
        <meshStandardMaterial map={stoneTop} roughness={0.95} />
      </mesh>

      {/* chase cutaway: dark framing, copper trim */}
      <mesh position={[0, 3.875, -0.62]}>
        <boxGeometry args={[0.9, 2.25, 0.05]} />
        <meshStandardMaterial color="#0e0c0a" roughness={0.9} />
      </mesh>
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, 3.875, -0.02]}>
          <boxGeometry args={[0.03, 2.25, 0.06]} />
          <meshStandardMaterial color="#c27a45" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 2.76, -0.02]}>
        <boxGeometry args={[0.93, 0.03, 0.06]} />
        <meshStandardMaterial color="#c27a45" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* wood studs in the chase */}
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, 3.875, -0.35]}>
          <boxGeometry args={[0.06, 2.25, 0.4]} />
          <meshStandardMaterial color="#7a5236" roughness={0.9} />
        </mesh>
      ))}

      {/* steel surround */}
      <mesh position={[0, 2.03, 0.02]}>
        <boxGeometry args={[3.5, 0.14, 0.06]} />
        {steel}
      </mesh>
      {[-1.68, 1.68].map((x) => (
        <mesh key={x} position={[x, 1.08, 0.02]}>
          <boxGeometry args={[0.14, 2.04, 0.06]} />
          {steel}
        </mesh>
      ))}
      {/* louver bar between firebox and control compartment */}
      <mesh position={[0, 0.66, 0.02]}>
        <boxGeometry args={[3.22, 0.08, 0.06]} />
        {steel}
      </mesh>
      {Array.from({ length: 30 }, (_, i) => (
        <mesh key={i} position={[-1.45 + i * 0.1, 0.66, 0.052]}>
          <boxGeometry args={[0.06, 0.015, 0.005]} />
          <meshBasicMaterial color="#000" />
        </mesh>
      ))}
      <mesh position={[0, 0.17, 0.02]}>
        <boxGeometry args={[3.5, 0.1, 0.06]} />
        {steel}
      </mesh>

      {/* hearth */}
      <mesh position={[0, 0.09, 0.38]} receiveShadow castShadow>
        <boxGeometry args={[5, 0.18, 0.76]} />
        <meshStandardMaterial color="#2a2623" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* mantel */}
      <mesh position={[0, 2.62, 0.2]} castShadow>
        <boxGeometry args={[4.8, 0.22, 0.42]} />
        <meshStandardMaterial color="#6b4428" roughness={0.7} />
      </mesh>
      {/* a few mantel objects */}
      <mesh position={[-1.8, 2.86, 0.2]}>
        <cylinderGeometry args={[0.08, 0.1, 0.26, 20]} />
        <meshStandardMaterial color="#c27a45" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[1.9, 2.81, 0.18]}>
        <boxGeometry args={[0.5, 0.16, 0.06]} />
        <meshStandardMaterial color="#2a2623" />
      </mesh>

      {/* firebox interior */}
      <group>
        <mesh position={[0, 1.33, -0.85]}>
          <planeGeometry args={[3.2, 1.3]} />
          {fireboxMat}
        </mesh>
        <mesh position={[0, 0.68, -0.425]}>
          <boxGeometry args={[3.2, 0.04, 0.85]} />
          <meshStandardMaterial color="#0c0b0a" roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.96, -0.425]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.2, 0.85]} />
          {fireboxMat}
        </mesh>
        {[-1.6, 1.6].map((x) => (
          <mesh key={x} position={[x, 1.33, -0.425]} rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
            <planeGeometry args={[0.85, 1.3]} />
            {fireboxMat}
          </mesh>
        ))}
      </group>

      {/* media: ember bed + logs */}
      <Part id="media" onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 0.715, -0.42]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.9, 0.55]} />
          <meshStandardMaterial ref={embers} color="#2a120a" emissive="#ff4a10" emissiveIntensity={1} roughness={1} />
        </mesh>
        {[
          { p: [-0.75, 0.79, -0.55], r: [0, 0.15, Math.PI / 2], l: 1.15, rad: 0.085 },
          { p: [0.7, 0.79, -0.58], r: [0, -0.12, Math.PI / 2], l: 1.2, rad: 0.09 },
          { p: [-0.15, 0.88, -0.48], r: [0.2, 0.5, Math.PI / 2], l: 0.95, rad: 0.075 },
          { p: [0.25, 0.77, -0.25], r: [0, -0.35, Math.PI / 2], l: 0.7, rad: 0.065 },
          { p: [-0.5, 0.77, -0.7], r: [0, 0.6, Math.PI / 2], l: 0.55, rad: 0.06 },
        ].map((g, i) => (
          <mesh key={i} position={g.p as [number, number, number]} rotation={g.r as [number, number, number]}>
            <cylinderGeometry args={[g.rad, g.rad * 1.08, g.l, 14]} />
            <meshStandardMaterial color={sel("media") ? "#6e4a32" : "#4a3222"} emissive="#ff5a1a" emissiveIntensity={0.08} roughness={0.95} />
          </mesh>
        ))}
      </Part>

      {/* burner */}
      <Part id="burner" onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 0.74, -0.38]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.035, 0.035, 2.6, 16]} />
          <meshStandardMaterial color={sel("burner") ? "#9a9590" : "#5f5a55"} metalness={0.8} roughness={0.35} />
        </mesh>
        {Array.from({ length: 26 }, (_, i) => (
          <mesh key={i} position={[-1.25 + i * 0.1, 0.775, -0.38]}>
            <cylinderGeometry args={[0.008, 0.008, 0.01, 6]} />
            <meshBasicMaterial color="#000" />
          </mesh>
        ))}
      </Part>
      {flames.map((x, i) => (
        <group key={x} position={[x, 0.95, -0.38]}>
          <Flame seed={i * 1.3 + 0.4} scale={0.62} intensity={flameI} />
        </group>
      ))}

      {/* pilot assembly */}
      <Part id="pilot" onSelect={onSelect} onHover={onHover}>
        <group position={[-1.3, 0.72, -0.2]}>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.14, 0.06, 0.08]} />
            <meshStandardMaterial color={sel("pilot") ? "#b0aaa2" : "#7c776f"} metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[0.02, 0.1, 0]}>
            <cylinderGeometry args={[0.018, 0.022, 0.09, 12]} />
            <meshStandardMaterial color="#a8a29a" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* thermocouple / flame sensor and igniter */}
          <mesh position={[-0.035, 0.1, 0.01]}>
            <cylinderGeometry args={[0.007, 0.007, 0.12, 8]} />
            <meshStandardMaterial color="#c9c3bb" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0.06, 0.1, 0.01]}>
            <cylinderGeometry args={[0.008, 0.008, 0.1, 8]} />
            <meshStandardMaterial color="#efe9df" roughness={0.4} />
          </mesh>
          <mesh ref={pilotFlame} position={[0.02, 0.18, 0]}>
            <coneGeometry args={[0.018, 0.08, 12]} />
            <meshBasicMaterial color="#5ab0ff" transparent opacity={0.85} blending={THREE.AdditiveBlending} />
          </mesh>
          {/* copper pilot tube down to the valve */}
          <mesh position={[0.03, -0.17, 0]}>
            <cylinderGeometry args={[0.006, 0.006, 0.34, 8]} />
            <meshStandardMaterial color="#c27a45" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      </Part>

      {/* control compartment */}
      <mesh position={[0, 0.42, -0.62]}>
        <planeGeometry args={[3.2, 0.42]} />
        <meshStandardMaterial color="#1c1a18" roughness={0.7} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.215, -0.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 0.62]} />
        <meshStandardMaterial color="#151311" roughness={0.8} />
      </mesh>

      {/* gas supply line + shutoff (part of the valve story) */}
      <Part id="valve" onSelect={onSelect} onHover={onHover}>
        <mesh position={[-1.42, 0.3, -0.3]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 0.36, 12]} />
          <meshStandardMaterial color="#e3b52a" roughness={0.5} />
        </mesh>
        <group position={[-1.24, 0.3, -0.3]}>
          <mesh>
            <boxGeometry args={[0.07, 0.06, 0.06]} />
            <meshStandardMaterial color="#b8893a" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.05, 0.04]} rotation={[0.3, 0, 0]}>
            <boxGeometry args={[0.02, 0.09, 0.015]} />
            <meshStandardMaterial color="#f0c419" roughness={0.5} />
          </mesh>
        </group>
        <mesh position={[-1.1, 0.33, -0.3]} rotation={[0, 0, Math.PI / 2 - 0.3]}>
          <cylinderGeometry args={[0.018, 0.018, 0.22, 12]} />
          <meshStandardMaterial color="#e3b52a" roughness={0.5} />
        </mesh>
        <group position={[-0.92, 0.38, -0.3]}>
          <RoundedBox args={[0.26, 0.15, 0.17]} radius={0.015} smoothness={2}>
            <meshStandardMaterial color={sel("valve") ? "#d8d4cc" : "#a8a39b"} metalness={0.75} roughness={0.32} />
          </RoundedBox>
          <mesh position={[0.02, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.035, 20]} />
            <meshStandardMaterial color="#111" roughness={0.5} />
          </mesh>
          <mesh position={[0.02, 0.02, 0.12]}>
            <boxGeometry args={[0.012, 0.03, 0.01]} />
            <meshStandardMaterial color="#e03a1f" />
          </mesh>
          <mesh position={[0.17, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 0.1, 10]} />
            <meshStandardMaterial color="#8d887f" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      </Part>

      {/* control board + battery pack */}
      <Part id="board" onSelect={onSelect} onHover={onHover}>
        <group position={[-0.12, 0.42, -0.58]}>
          <mesh>
            <boxGeometry args={[0.36, 0.25, 0.02]} />
            <meshStandardMaterial color={sel("board") ? "#2f8f4d" : "#1f6b38"} roughness={0.5} />
          </mesh>
          {[
            [-0.1, 0.06, 0.08, 0.06],
            [0.05, 0.07, 0.1, 0.05],
            [-0.05, -0.05, 0.12, 0.04],
            [0.11, -0.06, 0.05, 0.07],
          ].map(([x, y, w, h], i) => (
            <mesh key={i} position={[x, y, 0.016]}>
              <boxGeometry args={[w, h, 0.012]} />
              <meshStandardMaterial color="#111" roughness={0.4} />
            </mesh>
          ))}
          <mesh position={[0.15, 0.1, 0.018]}>
            <sphereGeometry args={[0.009, 8, 8]} />
            <meshStandardMaterial ref={led} color="#3dff6e" emissive="#3dff6e" emissiveIntensity={2} />
          </mesh>
          {/* wiring */}
          {[-0.12, -0.04, 0.04].map((x, i) => (
            <mesh key={x} position={[x, -0.16, 0.02]}>
              <cylinderGeometry args={[0.005, 0.005, 0.08, 6]} />
              <meshStandardMaterial color={["#d22", "#eee", "#222"][i]} />
            </mesh>
          ))}
        </group>
        <group position={[0.22, 0.3, -0.45]}>
          <mesh>
            <boxGeometry args={[0.18, 0.08, 0.09]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.046]}>
            <planeGeometry args={[0.14, 0.05]} />
            <meshStandardMaterial color="#2c2c2c" />
          </mesh>
        </group>
      </Part>

      {/* remote receiver (in the compartment) + remote on the hearth */}
      <Part id="remote" onSelect={onSelect} onHover={onHover}>
        <group position={[0.48, 0.3, -0.32]}>
          <mesh>
            <boxGeometry args={[0.16, 0.1, 0.08]} />
            <meshStandardMaterial color="#26231f" roughness={0.6} />
          </mesh>
          <mesh position={[0.06, 0.1, 0]} rotation={[0, 0, -0.2]}>
            <cylinderGeometry args={[0.004, 0.004, 0.14, 6]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        </group>
        <group position={[1.6, 0.195, 0.42]} rotation={[0, -0.5, 0]}>
          <RoundedBox args={[0.12, 0.028, 0.26]} radius={0.012} smoothness={3}>
            <meshStandardMaterial color={sel("remote") ? "#2a2724" : "#141210"} roughness={0.35} metalness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0.0145, -0.06]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.08, 0.06]} />
            <meshStandardMaterial color="#0d2236" emissive="#3fa9ff" emissiveIntensity={0.9} />
          </mesh>
          {[0.03, 0.07].map((z) =>
            [-0.025, 0.025].map((x) => (
              <mesh key={`${x}${z}`} position={[x, 0.016, z]}>
                <cylinderGeometry args={[0.012, 0.012, 0.006, 12]} />
                <meshStandardMaterial color="#c27a45" metalness={0.6} roughness={0.35} />
              </mesh>
            )),
          )}
        </group>
      </Part>

      {/* blower */}
      <Part id="blower" onSelect={onSelect} onHover={onHover}>
        <group position={[1.02, 0.4, -0.32]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15, 0.15, 0.3, 28, 1, true]} />
            <meshStandardMaterial color={sel("blower") ? "#5a5550" : "#3a3631"} metalness={0.6} roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
          <group ref={blowerCage}>
            {Array.from({ length: 18 }, (_, i) => {
              const a = (i / 18) * Math.PI * 2;
              return (
                <mesh key={i} position={[0, Math.cos(a) * 0.11, Math.sin(a) * 0.11]} rotation={[a, 0, 0]}>
                  <boxGeometry args={[0.27, 0.005, 0.04]} />
                  <meshStandardMaterial color="#8a837a" metalness={0.6} roughness={0.4} />
                </mesh>
              );
            })}
          </group>
          <mesh position={[0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.07, 0.07, 0.14, 20]} />
            <meshStandardMaterial color="#1d1b19" metalness={0.5} roughness={0.5} />
          </mesh>
        </group>
      </Part>

      {/* glass + safety screen (markers only: they must not block clicks on the parts behind) */}
      <mesh position={[0, 1.33, 0.005]} raycast={noRay}>
        <planeGeometry args={[3.2, 1.3]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={sel("glass") ? 0.16 : selected ? 0 : 0.06}
          roughness={0.05}
          metalness={0}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 1.33, 0.06]} raycast={noRay}>
        <planeGeometry args={[3.2, 1.3]} />
        <meshBasicMaterial map={meshTex} transparent opacity={sel("glass") ? 0.55 : selected ? 0 : 0.28} depthWrite={false} color="#000" />
      </mesh>

      {/* co-axial vent pipe, visible through the chase cutaway */}
      <Part id="vent" onSelect={onSelect} onHover={onHover}>
        <mesh position={[0, 3.875, -0.25]}>
          <cylinderGeometry args={[0.2, 0.2, 2.25, 32, 1, true]} />
          <meshStandardMaterial
            color={sel("vent") ? "#cfd3d6" : "#9aa0a4"}
            metalness={0.85}
            roughness={0.3}
            transparent
            opacity={0.38}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, 3.875, -0.25]}>
          <cylinderGeometry args={[0.11, 0.11, 2.25, 24, 1, true]} />
          <meshStandardMaterial color="#6b7075" metalness={0.8} roughness={0.35} transparent opacity={0.45} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
        {[3.0, 3.75, 4.5].map((y) => (
          <mesh key={y} position={[0, y, -0.25]}>
            <torusGeometry args={[0.2, 0.012, 8, 32]} />
            <meshStandardMaterial color="#c9ced2" metalness={0.9} roughness={0.25} />
          </mesh>
        ))}
      </Part>
      <points geometry={flow.g} material={flow.m} frustumCulled={false} />

    </group>
  );
}
