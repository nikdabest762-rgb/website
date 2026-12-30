"use client";

/*
 * A barrel sauna built in React Three Fiber, with a slice of the roof left off so the
 * benches, stove and steam are visible. Separate from the 3D fireplace; it only borrows
 * the shared flame shader and particle helpers.
 */

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { Flame, pointsMaterial, useParticles } from "../visuals/Flame3D";

export type StoveKind = "electric" | "wood";
export type View = { yaw: number; pitch: number; dragging: boolean };

const R = 1.5; // barrel radius
const L = 2.9; // barrel length
const STAVES = 40;
/** Staves left off (radians, 0 = right side, counter-clockwise) so you can see in. */
const CUT: [number, number] = [0.18, 1.5];

/** Wood grain, drawn once in light tones and tinted by the material color. */
function useGrain() {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = "#e9e2da";
    g.fillRect(0, 0, 64, 512);
    let s = 11;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) {
      const x = r() * 64;
      g.strokeStyle = `rgba(70,35,12,${0.08 + r() * 0.2})`;
      g.lineWidth = 0.6 + r() * 1.6;
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + r() * 8 - 4, 170, x + r() * 8 - 4, 340, x, 512);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

function Board({ at, size, color, map, rot = [0, 0, 0] }: { at: [number, number, number]; size: [number, number, number]; color: string; map: THREE.Texture; rot?: [number, number, number] }) {
  return (
    <mesh position={at} rotation={rot}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} map={map} roughness={0.75} />
    </mesh>
  );
}

function Barrel({ color, map }: { color: string; map: THREE.Texture }) {
  const staves = useMemo(
    () => Array.from({ length: STAVES }, (_, i) => (i / STAVES) * Math.PI * 2).filter((a) => a < CUT[0] || a > CUT[1]),
    [],
  );
  const w = (2 * Math.PI * R) / STAVES;
  const shades = useMemo(() => [0, -0.05, 0.03, -0.02].map((d) => `#${new THREE.Color(color).offsetHSL(0, 0, d).getHexString()}`), [color]);
  const back = useMemo(() => {
    const n = 14;
    return Array.from({ length: n }, (_, i) => {
      const bw = (2 * R) / n;
      const x = -R + bw * (i + 0.5);
      return { x, w: bw * 0.97, h: 2 * Math.sqrt(Math.max(R * R - x * x, 0.05)) };
    });
  }, []);
  const arc = Math.PI * 2 - (CUT[1] - CUT[0]);
  return (
    <group>
      {staves.map((a, i) => (
        <Board key={a} at={[Math.cos(a) * R, Math.sin(a) * R, 0]} rot={[0, 0, a]} size={[0.075, w * 0.985, L]} color={shades[i % 4]} map={map} />
      ))}
      {[-1.15, 0, 1.15].map((z) => (
        <mesh key={z} position={[0, 0, z]} rotation={[0, 0, CUT[1]]}>
          <torusGeometry args={[R + 0.05, 0.018, 8, 80, arc]} />
          <meshStandardMaterial color="#8d8f92" metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
      {back.map((b, i) => (
        <Board key={b.x} at={[b.x, 0, -L / 2 + 0.12]} size={[b.w, b.h, 0.06]} color={shades[(i + 1) % 4]} map={map} />
      ))}
      {/* round window with a sunset behind it */}
      <group position={[0, 0.62, -L / 2 + 0.16]}>
        <mesh><circleGeometry args={[0.36, 40]} /><meshBasicMaterial color="#f08a45" /></mesh>
        <mesh position={[0, 0, 0.002]}><circleGeometry args={[0.36, 32, Math.PI + 0.35, Math.PI - 0.7]} /><meshBasicMaterial color="#4b2230" /></mesh>
        <mesh position={[0.1, 0.02, 0.003]}><circleGeometry args={[0.075, 24]} /><meshBasicMaterial color="#ffe9b0" /></mesh>
        <mesh position={[0, 0, 0.01]}><torusGeometry args={[0.37, 0.035, 10, 48]} /><meshStandardMaterial color={shades[1]} roughness={0.7} /></mesh>
      </group>
      {/* cradles */}
      {[-0.95, 0.95].map((z) => (
        <group key={z} position={[0, -R - 0.02, z]}>
          <Board at={[0, -0.09, 0]} size={[2.1, 0.2, 0.2]} color={shades[1]} map={map} />
          <Board at={[-0.88, 0.12, 0]} rot={[0, 0, -0.55]} size={[0.5, 0.2, 0.2]} color={shades[1]} map={map} />
          <Board at={[0.88, 0.12, 0]} rot={[0, 0, 0.55]} size={[0.5, 0.2, 0.2]} color={shades[1]} map={map} />
        </group>
      ))}
    </group>
  );
}

function Interior({ color, map }: { color: string; map: THREE.Texture }) {
  const light = `#${new THREE.Color(color).lerp(new THREE.Color("#ffdcae"), 0.35).getHexString()}`;
  return (
    <group>
      {Array.from({ length: 9 }, (_, i) => (
        <Board key={i} at={[-0.84 + i * 0.21, -1.13, 0.05]} size={[0.19, 0.05, L - 0.35]} color={light} map={map} />
      ))}
      {[-1, 1].map((s) => (
        <group key={s}>
          {[0.72, 0.9, 1.08].map((x) => (
            <Board key={x} at={[s * x, -0.52, s < 0 ? 0.12 : -0.25]} size={[0.16, 0.06, s < 0 ? L - 0.55 : L - 1.3]} color={light} map={map} />
          ))}
          {(s < 0 ? [-0.95, 0.12, 1.2] : [-0.95, 0.45]).map((z) => (
            <Board key={z} at={[s * 0.9, -0.82, z]} size={[0.1, 0.56, 0.08]} color={color} map={map} />
          ))}
          {/* glow under the bench */}
          <mesh position={[s * 0.98, -0.57, s < 0 ? 0.12 : -0.25]}><boxGeometry args={[0.04, 0.02, s < 0 ? L - 0.7 : L - 1.45]} /><meshBasicMaterial color="#ffc27a" /></mesh>
        </group>
      ))}
      {/* backrest on the left */}
      {[-0.12, 0.08].map((y) => <Board key={y} at={[-1.33, y, 0.12]} rot={[0, 0, 0.08]} size={[0.05, 0.13, L - 0.7]} color={light} map={map} />)}
      {/* wool hat */}
      <group position={[-0.9, -0.49, 0.95]}>
        <mesh position={[0, 0.17, 0]}><sphereGeometry args={[0.17, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#d9cdbb" roughness={1} side={THREE.DoubleSide} /></mesh>
        <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.17, 0.18, 0.15, 24]} /><meshStandardMaterial color="#d9cdbb" roughness={1} /></mesh>
        <mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.19, 0.25, 0.05, 24]} /><meshStandardMaterial color="#b9a88f" roughness={1} /></mesh>
        <mesh position={[0, 0.36, 0]}><sphereGeometry args={[0.03, 10, 8]} /><meshStandardMaterial color="#de4c17" roughness={1} /></mesh>
      </group>
      {/* folded towel */}
      <mesh position={[-0.9, -0.44, 0.3]}><boxGeometry args={[0.36, 0.1, 0.3]} /><meshStandardMaterial color="#f1e8da" roughness={1} /></mesh>
      <mesh position={[-0.9, -0.385, 0.3]}><boxGeometry args={[0.365, 0.012, 0.06]} /><meshStandardMaterial color="#c27a45" roughness={1} /></mesh>
      {/* bucket and ladle */}
      <group position={[-0.32, -1.1, 0.72]}>
        <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[0.17, 0.13, 0.3, 20, 1, true]} /><meshStandardMaterial color={light} map={map} side={THREE.DoubleSide} roughness={0.8} /></mesh>
        <mesh position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.15, 20]} /><meshStandardMaterial color="#5f8fa0" roughness={0.15} metalness={0.2} /></mesh>
        {[0.07, 0.23].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.137 + y * 0.12, 0.009, 6, 28]} /><meshStandardMaterial color="#3d3a37" metalness={0.6} roughness={0.4} /></mesh>)}
        <mesh position={[0.12, 0.34, 0]} rotation={[0, 0, -0.75]}><cylinderGeometry args={[0.014, 0.014, 0.42, 8]} /><meshStandardMaterial color="#e7bd8c" /></mesh>
      </group>
    </group>
  );
}

function Stove({ kind, steam }: { kind: StoveKind; steam: MutableRefObject<number> }) {
  const fire = useRef(1);
  const lamp = useRef<THREE.PointLight>(null);
  const stones = useMemo(() => {
    let s = 5;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: 26 }, (_, i) => {
      const top = i > 17;
      const a = (i / (top ? 8 : 18)) * Math.PI * 2 + r();
      const d = top ? r() * 0.1 : 0.06 + r() * 0.15;
      return { p: [Math.cos(a) * d, (top ? 0.12 : 0.04) + r() * 0.03, Math.sin(a) * d] as [number, number, number], s: 0.06 + r() * 0.035, rot: [r() * 3, r() * 3, 0] as [number, number, number], c: r() > 0.5 ? "#6f6861" : "#4f4a46" };
    });
  }, []);
  // steam puffs, only while water is on the stones
  const { geo, state } = useParticles(70);
  const mat = useMemo(() => pointsMaterial("#fff4e6", 330, false), []);
  useEffect(() => () => { mat.dispose(); geo.dispose(); }, [mat, geo]);
  useFrame(({ clock }, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    if (lamp.current) lamp.current.intensity = 3.4 + Math.sin(clock.elapsedTime * 9) * 0.25 + Math.sin(clock.elapsedTime * 23) * 0.15;
    steam.current = Math.max(0, steam.current - dt);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const al = geo.attributes.alpha as THREE.BufferAttribute;
    state.forEach((q, i) => {
      q.life += dt;
      if (q.life >= q.max) {
        if (steam.current > 0 && Math.random() < 0.12) {
          q.life = 0;
          q.max = 2 + Math.random() * 1.6;
          q.p.set((Math.random() - 0.5) * 0.3, 0.1, (Math.random() - 0.5) * 0.3);
          q.v.set((Math.random() - 0.5) * 0.35, 0.45 + Math.random() * 0.35, Math.random() * 0.4);
        } else q.p.y = -99;
      } else q.p.addScaledVector(q.v, dt);
      pos.setXYZ(i, q.p.x, q.p.y, q.p.z);
      al.setX(i, q.life < q.max ? 0.16 * Math.sin((q.life / q.max) * Math.PI) : 0);
    });
    pos.needsUpdate = al.needsUpdate = true;
  });
  const black = <meshStandardMaterial color="#1d1b1a" metalness={0.5} roughness={0.5} />;
  return (
    <group position={[0, -1.1, -0.72]}>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.72, 0.05, 0.66]} /><meshStandardMaterial color="#77736e" roughness={0.9} /></mesh>
      <mesh position={[0, 0.4, 0]}><boxGeometry args={[0.52, 0.68, 0.46]} />{black}</mesh>
      {kind === "wood" ? (
        <>
          <mesh position={[0, 0.37, 0.232]}><planeGeometry args={[0.38, 0.36]} /><meshBasicMaterial color="#2a0e04" /></mesh>
          <group position={[0, 0.19, 0.25]}><Flame seed={2} scale={0.3} intensity={fire} /></group>
          <group position={[-0.09, 0.19, 0.245]}><Flame seed={5} scale={0.22} intensity={fire} /></group>
          <group position={[0.09, 0.19, 0.245]}><Flame seed={8} scale={0.24} intensity={fire} /></group>
          <mesh position={[0, 0.21, 0.245]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.03, 0.03, 0.28, 10]} /><meshStandardMaterial color="#5a3319" emissive="#ff5a14" emissiveIntensity={0.35} /></mesh>
          {[-0.2, 0.2].map((x) => <mesh key={x} position={[x, 0.37, 0.24]}><boxGeometry args={[0.025, 0.4, 0.03]} />{black}</mesh>)}
          {[0.17, 0.57].map((y) => <mesh key={y} position={[0, y, 0.24]}><boxGeometry args={[0.42, 0.025, 0.03]} />{black}</mesh>)}
          <mesh position={[0, 1.95, -0.14]}><cylinderGeometry args={[0.075, 0.075, 2.5, 20]} />{black}</mesh>
          <mesh position={[0, 3.24, -0.14]}><coneGeometry args={[0.16, 0.12, 20]} />{black}</mesh>
        </>
      ) : (
        [0.2, 0.29, 0.38, 0.47, 0.56].map((y) => (
          <mesh key={y} position={[0, y, 0.234]}><boxGeometry args={[0.38, 0.022, 0.01]} /><meshBasicMaterial color="#ff7a24" /></mesh>
        ))
      )}
      <group position={[0, 0.74, 0.03]}>
        {stones.map((s, i) => (
          <mesh key={i} position={s.p} rotation={s.rot} scale={[s.s * 1.25, s.s * 0.85, s.s]}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color={s.c} roughness={0.95} flatShading /></mesh>
        ))}
        <points geometry={geo} material={mat} frustumCulled={false} renderOrder={20} />
      </group>
      <pointLight ref={lamp} position={[0, 0.7, 0.65]} color="#ff9a4a" intensity={3.4} distance={4.5} decay={1.6} />
    </group>
  );
}

function Cactus({ at, s = 1 }: { at: [number, number, number]; s?: number }) {
  const m = <meshStandardMaterial color="#2f5a3a" roughness={0.9} />;
  return (
    <group position={at} scale={s}>
      <mesh position={[0, 0.75, 0]}><capsuleGeometry args={[0.15, 1.3, 6, 12]} />{m}</mesh>
      <mesh position={[0.32, 0.85, 0]}><capsuleGeometry args={[0.09, 0.5, 6, 10]} />{m}</mesh>
      <mesh position={[0.18, 0.62, 0]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.08, 0.2, 6, 10]} />{m}</mesh>
      <mesh position={[-0.3, 1.02, 0]}><capsuleGeometry args={[0.08, 0.4, 6, 10]} />{m}</mesh>
      <mesh position={[-0.17, 0.82, 0]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.07, 0.2, 6, 10]} />{m}</mesh>
    </group>
  );
}

export default function Sauna3DScene({ color, stove, steam, view, still }: { color: string; stove: StoveKind; steam: MutableRefObject<number>; view: MutableRefObject<View>; still: boolean }) {
  const map = useGrain();
  const rig = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!rig.current) return;
    const v = view.current;
    const sway = still || v.dragging ? 0 : Math.sin(clock.elapsedTime * 0.35) * 0.1;
    rig.current.rotation.y += (v.yaw + sway - rig.current.rotation.y) * 0.1;
    rig.current.rotation.x += (v.pitch - rig.current.rotation.x) * 0.1;
  });
  return (
    <>
      <hemisphereLight args={["#ffeeda", "#5a4636", 1.3]} />
      <directionalLight position={[4, 6, 6]} intensity={1.8} color="#ffe6cc" />
      <directionalLight position={[-6, 3, 2]} intensity={0.6} color="#8fa3ff" />
      <group ref={rig} position={[0, 0.18, 0]} rotation={[0.12, -0.36, 0]}>
        <Barrel color={color} map={map} />
        <Interior color={color} map={map} />
        <Stove kind={stove} steam={steam} />
        <pointLight position={[0, 0.2, 0.7]} color="#ffc68a" intensity={2.4} distance={4} decay={1.6} />
        <mesh position={[0, -1.78, 0]}><cylinderGeometry args={[2.75, 2.85, 0.14, 64]} /><meshStandardMaterial color="#9c7356" roughness={1} /></mesh>
        <Cactus at={[-2.15, -1.72, -0.9]} />
        <Cactus at={[2.2, -1.72, -1]} s={0.6} />
        {([[2.1, 0.9, 0.17], [2.3, 0.6, 0.1], [-1.9, 1.3, 0.13], [-2.2, 1, 0.08]] as const).map(([x, z, s]) => (
          <mesh key={x} position={[x, -1.68, z]} scale={[s * 1.4, s, s]}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#a8583a" flatShading roughness={1} /></mesh>
        ))}
      </group>
    </>
  );
}
