"use client";

/*
 * "Obbie" the fire gnome: an original procedural character in React Three Fiber.
 * A hot-headed little fire boss: flame hair bursting out from under a charcoal hat
 * with glowing ember seams, a spiky ember beard, glowing eyes and a big grin, a coal-black
 * coat with molten trim, and a fireball he juggles in one hand. He pops up from the
 * bottom of the screen, bobs, waves, and flares up when tapped.
 */

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Flame } from "../visuals/Flame3D";

function Sparks({ heat }: { heat: { current: number } }) {
  const N = 40;
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      p[i * 3] = (Math.random() - 0.5) * 1.6;
      p[i * 3 + 1] = Math.random() * 3;
      p[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, []);
  const mat = useRef<THREE.PointsMaterial>(null);
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05);
    const p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      let y = p.getY(i) + dt * (0.5 + (i % 4) * 0.25) * (1 + heat.current);
      if (y > 3.2) {
        y = 0.4 + Math.random() * 0.6;
        p.setX(i, (Math.random() - 0.5) * 1.2);
      }
      p.setY(i, y);
      p.setX(i, p.getX(i) + Math.sin(y * 3 + i) * dt * 0.15);
    }
    p.needsUpdate = true;
    if (mat.current) mat.current.size = 0.05 + heat.current * 0.03;
  });
  return (
    <points geometry={geo}>
      <pointsMaterial ref={mat} size={0.05} color="#ffb35a" transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

type Props = { shown: boolean; hop: { current: number }; hover: { current: boolean } };

function Gnome({ shown, hop, hover }: Props) {
  const root = useRef<THREE.Group>(null);
  const hat = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const ball = useRef<THREE.Group>(null);
  const glow = useRef<THREE.PointLight>(null);
  const flameI = useRef(1);
  const hairI = useRef(1);
  const heat = useRef(0);
  // The canvas itself takes no taps (it would block the page), so watch the pointer from the window.
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: 1 - (e.clientY / window.innerHeight) * 2 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const rise = useRef(0);

  const molten = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ff7a1f", emissive: "#ff5a12", emissiveIntensity: 1.4, roughness: 0.4 }), []);
  const eyeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#fff3b0", emissive: "#ffcc40", emissiveIntensity: 2.2 }), []);
  const beardHot = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ffb040", emissive: "#ff8a1f", emissiveIntensity: 1.3, roughness: 0.5 }), []);
  const beardOut = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ff5a1a", emissive: "#e2401c", emissiveIntensity: 1.1, roughness: 0.5 }), []);
  const seams = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ff6a1f", emissive: "#ff4a10", emissiveIntensity: 1.6 }), []);

  const hatGeo = useMemo(() => {
    // tall, slightly hooked cone
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      pts.push(new THREE.Vector2(0.44 * Math.pow(1 - t, 0.85) + 0.004, t * 1.3));
    }
    return new THREE.LatheGeometry(pts, 40);
  }, []);
  const coatGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.64, 0),
      new THREE.Vector2(0.62, 0.18),
      new THREE.Vector2(0.54, 0.55),
      new THREE.Vector2(0.44, 0.86),
      new THREE.Vector2(0.3, 0.99),
      new THREE.Vector2(0.001, 1.0),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);
  // spiky ember beard: cones pointing down around the jaw
  const beardSpikes = useMemo(() => {
    const out: { pos: [number, number, number]; rot: [number, number, number]; len: number; hot: boolean }[] = [];
    const n = 11;
    for (let i = 0; i < n; i++) {
      const a = -1.25 + (i / (n - 1)) * 2.5;
      const len = 0.32 + (1 - Math.abs(a) / 1.25) * 0.38;
      out.push({ pos: [Math.sin(a) * 0.24, -0.12, Math.cos(a) * 0.2 + 0.08], rot: [Math.PI - 0.5, 0, -Math.sin(a) * 0.5], len, hot: i % 2 === 0 });
    }
    return out;
  }, []);

  useFrame(({ clock }, dt) => {
    dt = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    rise.current = THREE.MathUtils.damp(rise.current, shown ? 1 : 0, shown ? 4 : 6, dt);
    const r = rise.current;
    const overshoot = shown ? Math.sin(Math.min(1, r) * Math.PI) * 0.25 : 0;
    const hk = hop.current > 0 ? hop.current : 0;
    if (hop.current > 0) hop.current = Math.max(0, hop.current - dt * 1.4);
    const hopY = Math.sin((1 - hk) * Math.PI) * (hk > 0 ? 0.7 : 0);
    heat.current = THREE.MathUtils.damp(heat.current, hk > 0 ? 1.4 : hover.current ? 0.5 : 0, 5, dt);
    if (root.current) {
      root.current.position.y = -3.4 * (1 - r) + overshoot + hopY + Math.sin(t * 2.2) * 0.03;
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.current.x * 0.5 + Math.sin(t * 0.7) * 0.12 + (hk > 0 ? (1 - hk) * Math.PI * 2 : 0), 6, dt);
      root.current.rotation.z = Math.sin(t * 1.6) * 0.03;
      const s = hover.current ? 1.06 : 1;
      root.current.scale.setScalar(THREE.MathUtils.damp(root.current.scale.x, s, 8, dt));
    }
    if (hat.current) hat.current.rotation.z = Math.sin(t * 1.8) * 0.06 - 0.18;
    if (head.current) {
      head.current.rotation.x = -pointer.current.y * 0.15;
      head.current.rotation.z = Math.sin(t * 1.1) * 0.05;
    }
    // confident wave every few seconds
    const wave = t % 5 < 1.4 ? Math.sin(((t % 5) / 1.4) * Math.PI) : 0;
    if (armR.current) armR.current.rotation.z = -0.35 - wave * (1.6 + Math.sin(t * 16) * 0.25);
    // juggle the fireball
    const toss = Math.abs(Math.sin(t * 2.4));
    if (ball.current) {
      ball.current.position.y = -0.36 + toss * 0.32;
      ball.current.rotation.y += dt * 4;
    }
    if (armL.current) armL.current.rotation.x = 0.2 - (1 - toss) * 0.15;
    flameI.current = THREE.MathUtils.damp(flameI.current, 1.05 + heat.current * 0.9 + Math.sin(t * 8) * 0.06, 6, dt);
    hairI.current = THREE.MathUtils.damp(hairI.current, 0.95 + heat.current * 0.8 + Math.sin(t * 6 + 1) * 0.08, 6, dt);
    const e = 1.3 + heat.current * 1.2 + Math.sin(t * 5) * 0.15;
    molten.emissiveIntensity = e;
    seams.emissiveIntensity = e + 0.3;
    eyeMat.emissiveIntensity = 2 + heat.current * 2 + (Math.sin(t * 0.9) > 0.985 ? -2 : 0);
    if (glow.current) glow.current.intensity = 1.2 + heat.current * 3 + Math.sin(t * 11) * 0.25;
  });

  const coat = <meshStandardMaterial color="#6e1d10" roughness={0.5} metalness={0.1} />;
  const skin = <meshStandardMaterial color="#e8693c" emissive="#8a2408" emissiveIntensity={0.35} roughness={0.55} />;

  return (
    <group ref={root}>
      <Sparks heat={heat} />
      {/* boots with molten soles */}
      {[-0.23, 0.23].map((x) => (
        <group key={x} position={[x, 0.09, 0.12]}>
          <mesh scale={[1, 0.7, 1.5]}>
            <sphereGeometry args={[0.17, 20, 14]} />
            <meshStandardMaterial color="#0e0d0c" roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh position={[0, -0.08, 0]} scale={[1, 0.25, 1.5]} material={molten}>
            <sphereGeometry args={[0.165, 20, 10]} />
          </mesh>
        </group>
      ))}
      {/* coat with glowing hem and seams */}
      <mesh geometry={coatGeo} position={[0, 0.12, 0]} castShadow>
        {coat}
      </mesh>
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={seams}>
        <torusGeometry args={[0.63, 0.025, 8, 48]} />
      </mesh>
      {[-0.07, 0.07].map((x) => (
        <mesh key={x} position={[x, 0.62, 0.5]} rotation={[-0.38, 0, x > 0 ? -0.18 : 0.18]} material={seams}>
          <boxGeometry args={[0.025, 0.62, 0.02]} />
        </mesh>
      ))}
      {/* belt + flame buckle */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.545, 0.56, 0.11, 40]} />
        <meshStandardMaterial color="#2a1a12" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.5, 0.56]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.15, 0.15, 0.035]} />
        <meshStandardMaterial color="#e0a274" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.5, 0.585]} rotation={[0, 0, Math.PI / 4]} material={molten}>
        <boxGeometry args={[0.08, 0.08, 0.02]} />
      </mesh>
      {/* shoulder flames */}
      {[-0.4, 0.4].map((x, i) => (
        <group key={x} position={[x, 1.0, -0.02]}>
          <Flame seed={3.3 + i} scale={0.34} intensity={hairI} />
        </group>
      ))}
      {/* left arm juggling a fireball */}
      <group ref={armL} position={[-0.46, 0.86, 0.05]} rotation={[0.2, 0, 0.35]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.1, 0.3, 6, 16]} />
          {coat}
        </mesh>
        <mesh position={[0, -0.45, 0.06]}>
          <sphereGeometry args={[0.1, 16, 12]} />
          {skin}
        </mesh>
        <group ref={ball} position={[0, -0.36, 0.32]}>
          <mesh material={molten}>
            <icosahedronGeometry args={[0.11, 1]} />
          </mesh>
          <group position={[0, -0.05, 0]}>
            <Flame seed={2.4} scale={0.3} intensity={flameI} />
          </group>
        </group>
      </group>
      {/* right arm (waves) */}
      <group ref={armR} position={[0.46, 0.9, 0.02]}>
        <mesh position={[0.02, -0.22, 0]}>
          <capsuleGeometry args={[0.1, 0.3, 6, 16]} />
          {coat}
        </mesh>
        <mesh position={[0.02, -0.45, 0.02]}>
          <sphereGeometry args={[0.1, 16, 12]} />
          {skin}
        </mesh>
      </group>
      {/* head */}
      <group ref={head} position={[0, 1.24, 0.02]}>
        <mesh>
          <sphereGeometry args={[0.32, 28, 22]} />
          {skin}
        </mesh>
        {/* flame hair bursting out both sides */}
        {[
          [-0.34, 0.02, -0.02, 0.5, 0.3],
          [0.34, 0.02, -0.02, 0.5, 1.1],
          [-0.2, 0.12, -0.2, 0.5, 2.0],
          [0.2, 0.12, -0.2, 0.5, 2.7],
          [0, 0.1, -0.3, 0.55, 4.2],
        ].map(([x, y, z, sc, seed]) => (
          <group key={seed} position={[x, y, z]}>
            <Flame seed={seed} scale={sc} intensity={hairI} />
          </group>
        ))}
        {/* spiky ember beard */}
        {beardSpikes.map((b, i) => (
          <group key={i} position={b.pos} rotation={b.rot}>
            <mesh position={[0, b.len / 2, 0]} material={b.hot ? beardHot : beardOut}>
              <coneGeometry args={[0.08, b.len, 10]} />
            </mesh>
          </group>
        ))}
        {/* mustache */}
        {[-1, 1].map((sd) => (
          <group key={sd} position={[sd * 0.04, -0.06, 0.31]} rotation={[0, 0, sd * -1.9]}>
            <mesh position={[0, 0.1, 0]} material={beardHot}>
              <coneGeometry args={[0.045, 0.2, 10]} />
            </mesh>
          </group>
        ))}
        {/* nose */}
        <mesh position={[0, 0.02, 0.32]}>
          <sphereGeometry args={[0.085, 20, 16]} />
          <meshStandardMaterial color="#d24f28" emissive="#8a2408" emissiveIntensity={0.4} roughness={0.45} />
        </mesh>
        {/* glowing eyes + slanted brows */}
        {[-0.11, 0.11].map((x) => (
          <mesh key={`e${x}`} position={[x, 0.11, 0.285]} scale={[1, 0.7, 0.6]} material={eyeMat}>
            <sphereGeometry args={[0.065, 14, 10]} />
          </mesh>
        ))}
        {/* friendly raised brows */}
        {[-0.11, 0.11].map((x) => (
          <mesh key={`b${x}`} position={[x, 0.215, 0.28]} rotation={[0, 0, x > 0 ? -0.22 : 0.22]}>
            <boxGeometry args={[0.12, 0.03, 0.03]} />
            <meshStandardMaterial color="#1a0f0a" roughness={0.6} />
          </mesh>
        ))}
        {/* rosy cheeks */}
        {[-0.17, 0.17].map((x) => (
          <mesh key={`c${x}`} position={[x, -0.02, 0.25]} scale={[1, 0.7, 0.4]}>
            <sphereGeometry args={[0.05, 12, 10]} />
            <meshStandardMaterial color="#ff7a5a" emissive="#ff4a2a" emissiveIntensity={0.35} transparent opacity={0.75} />
          </mesh>
        ))}
        {/* big happy grin */}
        <mesh position={[0, -0.09, 0.28]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.085, 0.016, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#3a0e04" />
        </mesh>
        <mesh position={[0, -0.125, 0.27]} scale={[1, 0.45, 0.4]}>
          <sphereGeometry args={[0.06, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color="#5a1406" emissive="#a02a0c" emissiveIntensity={0.3} />
        </mesh>
        {/* charcoal hat with ember seams */}
        <group ref={hat} position={[0, 0.25, -0.04]} rotation={[-0.15, 0, 0]}>
          <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={seams}>
            <torusGeometry args={[0.35, 0.045, 12, 36]} />
          </mesh>
          <mesh geometry={hatGeo} rotation={[-0.1, 0, 0]}>
            <meshStandardMaterial color="#15120f" roughness={0.45} metalness={0.2} />
          </mesh>
          {[0.35, 0.7].map((y, i) => (
            <mesh key={y} position={[0, y, -0.03]} rotation={[Math.PI / 2 - 0.1, 0, 0]} material={seams}>
              <torusGeometry args={[0.44 * Math.pow(1 - y / 1.3, 0.85) + 0.005, 0.012, 6, 36]} />
            </mesh>
          ))}
          <group position={[0, 1.24, -0.13]}>
            <Flame seed={0.9} scale={0.8} intensity={flameI} />
          </group>
        </group>
      </group>
      <pointLight ref={glow} position={[0, 1.0, 1.4]} color="#ff9a4a" intensity={1.2} distance={4} decay={1.6} />
      <pointLight position={[0, 2.8, 0.6]} color="#ff8a3a" intensity={2} distance={5} decay={1.6} />
    </group>
  );
}

export default function GnomeScene({ shown, hop, hover }: Props) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.55, 7.2], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, 1.45, 0)}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#ffe2c4", "#1a1412", 0.6]} />
      <directionalLight position={[3, 5, 5]} intensity={1.2} color="#fff0de" />
      <directionalLight position={[-4, 2, -3]} intensity={1} color="#c27a45" />
      <directionalLight position={[2, 3, -4]} intensity={2.2} color="#7fa8ff" />
      <Gnome shown={shown} hop={hop} hover={hover} />
    </Canvas>
  );
}
