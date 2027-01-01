"use client";

/*
 * An original, unbranded infrared sauna cabin in React Three Fiber.
 * Shares nothing with the 3D fireplace or the barrel sauna, so neither can be affected by edits here.
 */

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";

type V3 = [number, number, number];
type View = { yaw: number; pitch: number; dragging: boolean };

const WOOD = "#c98f5e";
const TRIM = "#b47a4b";
const PALE = "#e0b183";
const START: View = { yaw: -0.5, pitch: 0.14, dragging: false };
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/** Wood drawn once on a canvas: `boards` > 1 adds the grooves between wall boards. */
function useWood(boards: number) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    let s = 17 + boards;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const h = 512 / boards;
    for (let b = 0; b < boards; b++) {
      const l = 218 + r() * 26;
      g.fillStyle = `rgb(${l},${l - 7},${l - 15})`;
      g.fillRect(0, b * h, 512, h);
      for (let i = 0; i < (boards > 1 ? 9 : 50); i++) {
        const y = b * h + r() * h;
        g.strokeStyle = `rgba(85,42,15,${0.05 + r() * 0.15})`;
        g.lineWidth = 0.6 + r() * 1.5;
        g.beginPath();
        g.moveTo(0, y);
        g.bezierCurveTo(170, y + r() * 8 - 4, 340, y + r() * 8 - 4, 512, y);
        g.stroke();
      }
      if (boards > 1) {
        g.fillStyle = "rgba(45,20,6,.6)";
        g.fillRect(0, b * h, 512, 2.5);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [boards]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

function Box({ at, size, color = TRIM, map, rough = 0.75 }: { at: V3; size: V3; color?: string; map?: THREE.Texture; rough?: number }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} map={map} roughness={rough} />
    </mesh>
  );
}

const vertex = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;

/** Heater face: dark when off, a soft warm glow when on. */
const panelFragment = `precision highp float; varying vec2 vUv; uniform float uHeat; uniform float uTime;
void main(){
  vec2 p=abs(vUv-0.5)*2.0;
  float edge=(1.0-smoothstep(0.55,1.0,p.x))*(1.0-smoothstep(0.6,1.0,p.y));
  float weave=0.9+0.1*sin(vUv.x*110.0)*sin(vUv.y*150.0);
  float breathe=0.95+0.05*sin(uTime*1.3);
  vec3 off=vec3(0.035,0.028,0.026);
  vec3 on=mix(vec3(0.34,0.055,0.012),vec3(1.0,0.40,0.11),edge)*weave*breathe;
  gl_FragColor=vec4(mix(off,on,uHeat),1.0);
  #include <colorspace_fragment>
}`;

/** Heat: soft wavy strands that travel from the panel (u = 0) to the bench (u = 1). */
const waveFragment = `precision highp float; varying vec2 vUv; uniform float uHeat; uniform float uTime; uniform float uSeed;
void main(){
  float u=vUv.x;
  float y=vUv.y*4.0+0.16*sin(u*7.0-uTime*1.7+uSeed);
  float d=abs(fract(y)-0.5);
  float strand=1.0-smoothstep(0.0,0.44,d);
  float pulse=0.3+0.7*pow(0.5+0.5*sin(u*6.0-uTime*2.0+uSeed+floor(y)*1.4),2.0);
  float ends=smoothstep(0.0,0.14,u)*(1.0-smoothstep(0.5,1.0,u))*smoothstep(0.0,0.2,vUv.y)*(1.0-smoothstep(0.8,1.0,vUv.y));
  gl_FragColor=vec4(vec3(1.0,0.50,0.20),strand*strand*pulse*ends*uHeat*0.42);
}`;

type Uniforms = { uHeat: { value: number }; uTime: { value: number } };

/** Built by hand so every panel and wave shares the same live heat and time values. */
function useShader(make: () => THREE.ShaderMaterial, deps: unknown[]) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mat = useMemo(make, deps);
  useEffect(() => () => mat.dispose(), [mat]);
  return mat;
}

function Panel({ at, turn, size, u, map }: { at: V3; turn: number; size: [number, number]; u: Uniforms; map: THREE.Texture }) {
  const [w, h] = size;
  const face = useShader(() => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vertex, fragmentShader: panelFragment, toneMapped: false }), [u]);
  return (
    <group position={at} rotation={[0, turn, 0]}>
      <mesh><boxGeometry args={[w + 0.08, h + 0.08, 0.03]} /><meshStandardMaterial color="#221d1a" roughness={0.6} /></mesh>
      <mesh position={[0, 0, 0.018]} material={face}><planeGeometry args={[w, h]} /></mesh>
      {[-0.3, 0, 0.3].map((f) => <Box key={f} at={[0, f * h, 0.04]} size={[w + 0.08, 0.026, 0.02]} color={PALE} map={map} />)}
    </group>
  );
}

function Wave({ at, turn, size, seed, u }: { at: V3; turn: number; size: [number, number]; seed: number; u: Uniforms }) {
  const heat = useShader(() => new THREE.ShaderMaterial({
    uniforms: { ...u, uSeed: { value: seed } }, vertexShader: vertex, fragmentShader: waveFragment,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
  }), [u, seed]);
  return (
    <mesh position={at} rotation={[0, turn, 0]} renderOrder={5} material={heat}>
      <planeGeometry args={size} />
    </mesh>
  );
}

function Glass({ at, size, turn = 0 }: { at: V3; size: [number, number]; turn?: number }) {
  return (
    <mesh position={at} rotation={[0, turn, 0]} renderOrder={10}>
      <planeGeometry args={size} />
      <meshStandardMaterial color="#cfe0e4" transparent opacity={0.1} roughness={0.08} metalness={0.1} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  );
}

// Cabin: 2.1 wide, 2.2 tall, 1.5 deep, centred on the origin. The front faces +z.
function Cabin({ open, hot, view }: { open: boolean; hot: boolean; view: MutableRefObject<View> }) {
  const wall = useWood(13);
  const grain = useWood(1);
  const rig = useRef<THREE.Group>(null);
  const door = useRef<THREE.Group>(null);
  const lampA = useRef<THREE.PointLight>(null);
  const lampB = useRef<THREE.PointLight>(null);
  const u = useMemo<Uniforms>(() => ({ uHeat: { value: 1 }, uTime: { value: 0 } }), []);
  const shadow = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 18, 64, 64, 64);
    grad.addColorStop(0, "rgba(0,0,0,.6)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => shadow.dispose(), [shadow]);

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.05);
    const ease = (from: number, to: number, speed: number) => THREE.MathUtils.damp(from, to, speed, dt);
    u.uTime.value += dt;
    u.uHeat.value = ease(u.uHeat.value, hot ? 1 : 0, 1.8);
    if (door.current) door.current.rotation.y = ease(door.current.rotation.y, open ? -1.75 : 0, 2.6);
    if (lampA.current) lampA.current.intensity = 0.5 + u.uHeat.value * 2.6;
    if (lampB.current) lampB.current.intensity = u.uHeat.value * 1.8;
    if (rig.current) {
      rig.current.rotation.y = ease(rig.current.rotation.y, view.current.yaw, 9);
      rig.current.rotation.x = ease(rig.current.rotation.x, view.current.pitch, 9);
    }
  });

  return (
    <group ref={rig} position={[0, 0.08, 0]} rotation={[START.pitch, START.yaw, 0]}>
      {/* room floor, rug and shadow */}
      <mesh position={[0, -1.25, 0]}><cylinderGeometry args={[2, 2.04, 0.08, 64]} /><meshStandardMaterial color="#6b4a35" roughness={0.9} /></mesh>
      <mesh position={[0, -1.205, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}><planeGeometry args={[3.5, 2.9]} /><meshBasicMaterial map={shadow} transparent depthWrite={false} /></mesh>

      {/* base, roof, back and left wall */}
      <Box at={[0, -1.13, 0]} size={[2.14, 0.14, 1.54]} map={grain} />
      <Box at={[0, -1.045, 0]} size={[1.98, 0.03, 1.38]} color={PALE} map={wall} />
      <Box at={[0, 1.1, 0]} size={[2.24, 0.12, 1.64]} map={grain} />
      <Box at={[0, 1.18, 0]} size={[2.06, 0.05, 1.46]} color={WOOD} map={grain} />
      <Box at={[0, 0, -0.72]} size={[2.1, 2.1, 0.06]} color={WOOD} map={wall} />
      <Box at={[-1.02, 0, 0]} size={[0.06, 2.1, 1.5]} color={WOOD} map={wall} />
      {/* right wall: solid at the back, window at the front */}
      <Box at={[1.02, 0, -0.37]} size={[0.06, 2.1, 0.76]} color={WOOD} map={wall} />
      <Box at={[1.02, -0.96, 0.37]} size={[0.06, 0.2, 0.72]} map={grain} />
      <Box at={[1.02, 0.96, 0.37]} size={[0.06, 0.18, 0.72]} map={grain} />
      <Glass at={[1.02, 0.01, 0.35]} size={[0.68, 1.74]} turn={Math.PI / 2} />

      {/* front frame and fixed glass */}
      {[-1.01, 1.01].map((x) => <Box key={x} at={[x, 0, 0.72]} size={[0.1, 2.1, 0.1]} map={grain} />)}
      {[-0.4, 0.4].map((x) => <Box key={x} at={[x, 0, 0.72]} size={[0.06, 2.1, 0.08]} map={grain} />)}
      <Box at={[0, 0.98, 0.72]} size={[2, 0.14, 0.08]} map={grain} />
      {[-0.7, 0.7].map((x) => (
        <group key={x}>
          <Box at={[x, -0.96, 0.72]} size={[0.56, 0.2, 0.07]} map={grain} />
          <Glass at={[x, 0.02, 0.72]} size={[0.54, 1.78]} />
        </group>
      ))}

      {/* glass door, hinged on the left */}
      <group ref={door} position={[-0.36, 0, 0.74]}>
        {[0.03, 0.69].map((x) => <Box key={x} at={[x, -0.06, 0]} size={[0.05, 1.92, 0.045]} color="#a06a3f" map={grain} />)}
        {[-0.98, 0.86].map((y) => <Box key={y} at={[0.36, y, 0]} size={[0.7, 0.08, 0.045]} color="#a06a3f" map={grain} />)}
        <Glass at={[0.36, -0.06, 0]} size={[0.62, 1.78]} />
        <Box at={[0.63, -0.02, 0.06]} size={[0.035, 0.5, 0.035]} color="#2a211b" rough={0.5} />
        {[-0.2, 0.16].map((y) => <Box key={y} at={[0.63, y, 0.035]} size={[0.025, 0.025, 0.05]} color="#2a211b" />)}
        {[-0.7, 0.6].map((y) => <Box key={y} at={[0, y, 0.01]} size={[0.04, 0.12, 0.05]} color="#3a322c" rough={0.4} />)}
      </group>

      {/* bench, with a folded towel */}
      {[-0.6, -0.48, -0.36, -0.24].map((z) => <Box key={z} at={[0, -0.44, z]} size={[1.96, 0.05, 0.105]} color={PALE} map={grain} />)}
      <Box at={[0, -0.75, -0.2]} size={[1.96, 0.56, 0.04]} color={WOOD} map={wall} />
      <Box at={[0.62, -0.375, -0.38]} size={[0.34, 0.08, 0.26]} color="#f3eadc" rough={1} />
      <Box at={[0.62, -0.33, -0.38]} size={[0.345, 0.012, 0.06]} color="#c27a45" rough={1} />

      {/* heater panels: two behind the bench, one on each side */}
      {[-0.48, 0.48].map((x) => <Panel key={x} at={[x, 0.17, -0.67]} turn={0} size={[0.6, 0.86]} u={u} map={grain} />)}
      <Panel at={[-0.97, 0.17, -0.2]} turn={Math.PI / 2} size={[0.6, 0.86]} u={u} map={grain} />
      <Panel at={[0.97, 0.17, -0.35]} turn={-Math.PI / 2} size={[0.5, 0.86]} u={u} map={grain} />

      {/* heat drifting from every panel to the bench */}
      {[-0.42, -0.12].map((z, i) => <Wave key={z} at={[-0.5, 0.12, z]} turn={0} size={[0.86, 0.95]} seed={i * 2} u={u} />)}
      {[-0.45, -0.2].map((z, i) => <Wave key={z} at={[0.5, 0.12, z]} turn={Math.PI} size={[0.86, 0.95]} seed={4 + i * 2} u={u} />)}
      {[-0.65, -0.3, 0.3, 0.65].map((x, i) => <Wave key={x} at={[x, 0.05, -0.35]} turn={-Math.PI / 2} size={[0.6, 0.9]} seed={8 + i} u={u} />)}

      <pointLight ref={lampA} position={[0, 0.35, -0.1]} color="#ff9a55" intensity={3} distance={3} decay={1.6} />
      <pointLight ref={lampB} position={[-0.3, -0.2, 0.95]} color="#ff8a45" intensity={1.8} distance={2.4} decay={1.8} />
      <mesh position={[0, 1.03, -0.1]}><boxGeometry args={[0.5, 0.015, 0.06]} /><meshBasicMaterial color="#ffd9a8" /></mesh>

      {/* potted plant */}
      <group position={[1.5, -1.2, 0.35]}>
        <mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.15, 0.11, 0.28, 24]} /><meshStandardMaterial color="#a8583a" roughness={0.9} /></mesh>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <mesh key={i} position={[Math.sin(i * 2.4) * 0.07, 0.5 + (i % 3) * 0.06, Math.cos(i * 2.4) * 0.07]} rotation={[Math.cos(i * 2.4) * 0.3, 0, -Math.sin(i * 2.4) * 0.3]} scale={[1, 1, 0.35]}>
            <coneGeometry args={[0.05, 0.62, 8]} /><meshStandardMaterial color={i % 2 ? "#3f8a4c" : "#2f6a3c"} roughness={0.8} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Steps back on narrow screens so the whole cabin and its open door fit. */
function Fit() {
  const camera = useThree((s) => s.camera);
  const aspect = useThree((s) => s.size.width / s.size.height);
  useEffect(() => {
    camera.position.z = 6.3 * Math.max(1, 1.02 / aspect);
  }, [camera, aspect]);
  return null;
}

const chip = (on: boolean) => `min-h-11 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition ${on ? "border-copper bg-[#3a2416] text-flame" : "border-white/20 bg-ink/85 text-cream hover:border-copper"}`;

/** Drag to turn the cabin, tap it (or the button) to open the door. */
export default function InfraredSauna3D({ onLost }: { onLost: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const view = useRef<View>({ ...START });
  const press = useRef<{ x: number; y: number; moved: number } | null>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(true);
  const [sharp, setSharp] = useState(1.75);

  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  // the door swings open by itself once, so visitors see that it can
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setOpen(true), 1100);
    return () => clearTimeout(t);
  }, [ready]);

  const end = () => {
    press.current = null;
    view.current.dragging = false;
  };
  const turn = (by: number) => { view.current.yaw += by; };

  return (
    <div ref={wrap} className={`absolute inset-0 bg-coal transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
      <div
        data-stage
        className="absolute inset-0 cursor-grab touch-pan-y bg-[radial-gradient(440px_340px_at_50%_55%,rgba(222,110,50,.38),rgba(70,40,75,.28)_60%,transparent)] active:cursor-grabbing"
        onPointerDown={(e) => {
          press.current = { x: e.clientX, y: e.clientY, moved: 0 };
          view.current.dragging = true;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const p = press.current;
          if (!p) return;
          const dx = e.clientX - p.x;
          const dy = e.clientY - p.y;
          turn(dx * 0.009);
          if (e.pointerType === "mouse") view.current.pitch = clamp(view.current.pitch + dy * 0.004, 0, 0.55);
          press.current = { x: e.clientX, y: e.clientY, moved: p.moved + Math.abs(dx) + Math.abs(dy) };
        }}
        onPointerUp={() => {
          if (press.current && press.current.moved < 8) setOpen((o) => !o);
          end();
        }}
        onPointerCancel={end}
      >
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, sharp]}
          camera={{ position: [0, 0.35, 6.3], fov: 34, near: 0.1, far: 30 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ touchAction: "pan-y" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", onLost);
            requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
          }}
          role="img"
          aria-label={`3D infrared sauna cabin with the door ${open ? "open" : "closed"} and the heater panels ${hot ? "glowing" : "off"}`}
        >
          {/* slower phones drop to fewer pixels instead of stuttering */}
          <PerformanceMonitor onDecline={() => setSharp(1)} />
          <Fit />
          <hemisphereLight args={["#ffeeda", "#5a4636", 1.15]} />
          <directionalLight position={[4, 5, 6]} intensity={1.7} color="#ffe6cc" />
          <directionalLight position={[-6, 3, 1]} intensity={0.5} color="#8fa3ff" />
          <Cabin open={open} hot={hot} view={view} />
        </Canvas>
      </div>
      <p data-ui className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/80 px-4 py-2 text-xs font-semibold text-cream">Drag to turn, tap to open</p>
      <div data-ui className="absolute inset-x-4 bottom-4 flex justify-center gap-2">
        <button type="button" aria-label="Turn left" onClick={() => turn(-0.6)} className={`${chip(false)} w-11 shrink-0 !px-0`}>←</button>
        <button type="button" onClick={() => setOpen(!open)} className={chip(open)}>{open ? "Close door" : "Open door"}</button>
        <button type="button" aria-pressed={hot} onClick={() => setHot(!hot)} className={chip(hot)}>Heat {hot ? "on" : "off"}</button>
        <button type="button" aria-label="Turn right" onClick={() => turn(0.6)} className={`${chip(false)} w-11 shrink-0 !px-0`}>→</button>
      </div>
    </div>
  );
}
