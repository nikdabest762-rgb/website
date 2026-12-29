"use client";

/*
 * "Gilly the Kid": the Upper Edgee shop mascot, an original character built in
 * React Three Fiber. A Gila monster gunslinger in a hat and bandana, roasting a
 * marshmallow by the campfire, with a row of tin cans to shoot at.
 *
 * Interactions:
 *  - follows the pointer; drag to spin; tap for a gun twirl and a flare-up
 *  - draw(): a can jumps off the stump and he shoots it out of the air
 *  - twirl(): spins the revolver on his finger
 *  - stoke(): the campfire climbs to blue "max heat", then cools
 *  - setDance(), tipHat()
 */

import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";
import { Flame, pointsMaterial, useParticles } from "../visuals/Flame3D";

type V3 = [number, number, number];
const v3 = (a: V3) => new THREE.Vector3(...a);

// ---------------------------------------------------------------- geometry --

/** A smooth body part: ellipses [x, y, z, half-width, half-depth] strung along a curve. */
function loft(rows: [number, number, number, number, number][], along = 48, around = 36) {
  const pos = new THREE.CatmullRomCurve3(rows.map((r) => new THREE.Vector3(r[0], r[1], r[2])), false, "centripetal");
  const rad = new THREE.CatmullRomCurve3(rows.map((r, i) => new THREE.Vector3(r[3], r[4], i * 0.001)), false, "catmullrom", 0.5);
  const verts: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];
  const c = new THREE.Vector3();
  const t = new THREE.Vector3();
  const r = new THREE.Vector3();
  const side = new THREE.Vector3();
  const up = new THREE.Vector3();
  for (let i = 0; i <= along; i++) {
    const u = i / along;
    pos.getPoint(u, c);
    pos.getTangent(u, t);
    rad.getPoint(u, r);
    side.set(1, 0, 0).addScaledVector(t, -t.x).normalize();
    up.crossVectors(t, side).normalize();
    for (let j = 0; j <= around; j++) {
      const a = (j / around) * Math.PI * 2;
      const x = Math.cos(a) * Math.max(0.001, r.x);
      const y = Math.sin(a) * Math.max(0.001, r.y);
      verts.push(c.x + side.x * x + up.x * y, c.y + side.y * x + up.y * y, c.z + side.z * x + up.z * y);
      uvs.push(j / around, u);
    }
  }
  const w = around + 1;
  for (let i = 0; i < along; i++)
    for (let j = 0; j < around; j++) {
      const a = i * w + j;
      idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Beaded Gila monster skin: orange with dark blotches (or bands, on the tail). */
function skin(mode: "blotch" | "belly" | "head" | "band", seed = 0) {
  const m = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.55, metalness: 0.02, side: THREE.DoubleSide });
  const M = { blotch: 0, belly: 1, head: 2, band: 3 }[mode];
  m.onBeforeCompile = (s) => {
    s.uniforms.uSeed = { value: seed };
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vP; varying vec2 vU;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = position; vU = uv;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `#include <common>
varying vec3 vP; varying vec2 vU; uniform float uSeed;
float gh(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float gn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(gh(i),gh(i+vec3(1,0,0)),f.x),mix(gh(i+vec3(0,1,0)),gh(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(gh(i+vec3(0,0,1)),gh(i+vec3(1,0,1)),f.x),mix(gh(i+vec3(0,1,1)),gh(i+vec3(1,1,1)),f.x),f.y),f.z); }
float bead(vec3 p){ vec3 i=floor(p), f=fract(p); float d=1.;
  for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z);
    vec3 o=g+.5+.28*(vec3(gh(i+g),gh(i+g+7.),gh(i+g+13.))-.5)-f; d=min(d,dot(o,o)); }
  return 1.-smoothstep(.0,.42,d); }`,
      )
      .replace(
        "#include <color_fragment>",
        /* glsl */ `#include <color_fragment>
vec3 q = vP + uSeed*3.7;
vec3 wq = q*3.1 + 1.3*vec3(gn(q*4.), gn(q*4.+9.), gn(q*4.+21.));
float n = gn(wq)*.75 + gn(wq*2.3)*.25;
float thr = .5;
${M === 1 ? "thr += smoothstep(.12,.5,vP.z)*.34*smoothstep(2.2,1.7,vP.y);" : ""}
${M === 2 ? "thr += .1 + smoothstep(.2,.45,vP.z)*.12 - smoothstep(-.06,-.16,vP.y)*.6 - smoothstep(.70,.76,vP.z)*.6;" : ""}
${M === 3 ? "n = .5 + .5*sin(vU.y*30. + 2.2*gn(q*4.)) ; n = mix(n, 1., smoothstep(.9,1.,vU.y)); thr = .52;" : ""}
float dark = smoothstep(thr-.025, thr+.025, n);
float bd = bead(vP*${M === 2 ? "17." : "15."});
vec3 org = mix(vec3(.95,.2,.02), vec3(1.,.31,.045), gn(q*2.));
${M === 1 ? "org = mix(org, vec3(1.,.42,.12), smoothstep(.1,.45,vP.z)*.6);" : ""}
diffuseColor.rgb = mix(org, vec3(.045,.03,.03), dark) * (.6 + .55*bd);`,
      );
  };
  m.customProgramCacheKey = () => `gila-${mode}`;
  return m;
}

const HEAD_ROWS: [number, number, number, number, number][] = [
  [0, 0, -0.4, 0.02, 0.02],
  [0, 0.01, -0.33, 0.23, 0.2],
  [0, 0.02, -0.12, 0.38, 0.32],
  [0, 0.02, 0.12, 0.42, 0.33],
  [0, -0.01, 0.36, 0.36, 0.265],
  [0, -0.045, 0.58, 0.29, 0.2],
  [0, -0.07, 0.74, 0.19, 0.135],
  [0, -0.08, 0.81, 0.02, 0.02],
];

/** The grin: a line that wraps the snout and turns up at the corners. */
function mouthCurve(grow = 1.012) {
  const pts: THREE.Vector3[] = [];
  const row = (z: number) => {
    for (let i = 0; i < HEAD_ROWS.length - 1; i++) {
      const a = HEAD_ROWS[i];
      const b = HEAD_ROWS[i + 1];
      if (z >= a[2] && z <= b[2]) {
        const k = (z - a[2]) / (b[2] - a[2]);
        return a.map((n, j) => n + (b[j] - n) * k);
      }
    }
    return HEAD_ROWS[HEAD_ROWS.length - 1] as number[];
  };
  const half: THREE.Vector3[] = [];
  for (let i = 0; i <= 12; i++) {
    const z = 0.18 + (i / 12) * 0.56;
    const [, cy, , rx, ry] = row(z);
    const lift = Math.pow(1 - i / 12, 3) * 0.55;
    const a = -0.38 + lift;
    half.push(new THREE.Vector3(Math.cos(a) * rx * grow, cy + Math.sin(a) * ry * grow, z));
  }
  half.forEach((p) => pts.push(p));
  pts.push(new THREE.Vector3(0, -0.125, 0.805));
  [...half].reverse().forEach((p) => pts.push(new THREE.Vector3(-p.x, p.y, p.z)));
  return new THREE.CatmullRomCurve3(pts);
}

// ------------------------------------------------------------- accessories --

const steel = { color: "#c9ced6", metalness: 0.75, roughness: 0.28 } as const;

/** Six-shooter. Grip at the origin, barrel along +z. */
function Revolver({ flash }: { flash?: React.RefObject<THREE.Group | null> }) {
  return (
    <group>
      <mesh position={[0, -0.1, -0.03]} rotation={[0.32, 0, 0]}>
        <boxGeometry args={[0.06, 0.24, 0.1]} />
        <meshStandardMaterial color="#8a4a22" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.05, 0.06]}>
        <boxGeometry args={[0.055, 0.12, 0.24]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0, 0.06, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.068, 0.068, 0.15, 6]} />
        <meshStandardMaterial color="#8d949e" metalness={0.8} roughness={0.25} flatShading />
      </mesh>
      <mesh position={[0, 0.085, 0.38]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.034, 0.44, 16]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0, 0.13, 0.57]}>
        <boxGeometry args={[0.014, 0.04, 0.05]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0, 0.13, -0.05]} rotation={[-0.6, 0, 0]}>
        <boxGeometry args={[0.03, 0.09, 0.03]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0, -0.03, 0.09]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.05, 0.011, 8, 18]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      {flash && (
        <group ref={flash} position={[0, 0.085, 0.62]} visible={false}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} rotation={[Math.PI / 2, (i * Math.PI) / 3, 0]} position={[0, 0, 0.14]}>
              <coneGeometry args={[0.13 - i * 0.03, 0.42 + i * 0.08, 5, 1, true]} />
              <meshBasicMaterial color={["#ff7a1f", "#ffc04a", "#fff6d0"][i]} transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function Hat() {
  const { brim, crown } = useMemo(() => {
    const b = new THREE.RingGeometry(0.2, 0.68, 56, 8);
    b.rotateX(-Math.PI / 2);
    const p = b.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const z = p.getZ(i);
      // sides curl up, front and back dip
      p.setXYZ(i, x * 0.92, Math.pow(Math.abs(x), 2.4) * 0.75 - Math.pow(Math.abs(z), 2) * 0.22, z * 1.08);
    }
    b.computeVertexNormals();
    const c = new THREE.LatheGeometry(
      [[0.37, -0.02], [0.36, 0.1], [0.335, 0.24], [0.3, 0.36], [0.23, 0.44], [0.12, 0.45], [0.001, 0.43]].map(([x, y]) => new THREE.Vector2(x, y)),
      48,
    );
    const q = c.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < q.count; i++) {
      const x = q.getX(i);
      const y = q.getY(i);
      const z = q.getZ(i);
      const top = THREE.MathUtils.smoothstep(y, 0.2, 0.44);
      // center crease plus two front pinches
      const crease = Math.exp(-(x * x) / 0.008) * 0.12 * top;
      const pinch = 1 - 0.32 * top * THREE.MathUtils.smoothstep(z, 0.02, 0.25);
      q.setXYZ(i, x * pinch, y - crease + z * 0.1 * top, z);
    }
    c.computeVertexNormals();
    return { brim: b, crown: c };
  }, []);
  return (
    <group>
      <mesh geometry={brim}>
        <meshStandardMaterial color="#e9d9bd" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={crown}>
        <meshStandardMaterial color="#f0e2c8" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.366, 0.374, 0.085, 48, 1, true]} />
        <meshStandardMaterial color="#5a2a16" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.055, 0.372]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.06, 0.06, 0.02]} />
        <meshStandardMaterial color="#ffb347" emissive="#ff6a1f" emissiveIntensity={0.6} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Can() {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.12, 0.12, 0.3, 24]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.123, 0.123, 0.18, 24, 1, true]} />
        <meshStandardMaterial color="#c23a1e" roughness={0.5} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.1245, 0.1245, 0.05, 24, 1, true]} />
        <meshStandardMaterial color="#f0e2c8" roughness={0.6} />
      </mesh>
    </group>
  );
}

/** Embers from the campfire, with a burst when it flares. */
function Embers({ burst, hot, at }: { burst: { current: number }; hot: { current: number }; at: THREE.Vector3 }) {
  const { geo, state } = useParticles(90);
  const mat = useMemo(() => pointsMaterial("#ff8c2a", 26, true), []);
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const al = geo.attributes.alpha as THREE.BufferAttribute;
    let spawn = burst.current > 0 ? 6 : Math.random() < 0.3 + hot.current * 0.4 ? 1 : 0;
    if (burst.current > 0) burst.current -= dt;
    (mat.uniforms.uC.value as THREE.Color).setRGB(1 - hot.current * 0.4, 0.55 + hot.current * 0.25, 0.16 + hot.current * 0.8);
    state.forEach((s, i) => {
      if (s.life >= s.max && spawn > 0) {
        s.p.set(at.x + (Math.random() - 0.5) * 0.4, at.y + 0.3, at.z + (Math.random() - 0.5) * 0.3);
        s.v.set((Math.random() - 0.5) * 0.5, 0.7 + Math.random() * 1.1, (Math.random() - 0.5) * 0.4);
        if (burst.current > 0) s.v.multiplyScalar(1.7);
        s.life = 0;
        s.max = 1 + Math.random() * 1.6;
        spawn--;
      }
      if (s.life < s.max) {
        s.life += dt;
        s.v.x += Math.sin(s.life * 5 + i) * 0.4 * dt;
        s.p.addScaledVector(s.v, dt);
      }
      pos.setXYZ(i, s.p.x, s.p.y, s.p.z);
      al.setX(i, s.life < s.max ? Math.sin(Math.PI * (s.life / s.max)) : 0);
    });
    pos.needsUpdate = al.needsUpdate = true;
  });
  return <points geometry={geo} material={mat} frustumCulled={false} />;
}

// ------------------------------------------------------------------- limbs --

const Y = new THREE.Vector3(0, 1, 0);
/** Stand a mesh between two points. */
function span(m: THREE.Object3D | null, a: THREE.Vector3, b: THREE.Vector3) {
  if (!m) return;
  m.position.copy(a).add(b).multiplyScalar(0.5);
  const d = b.clone().sub(a);
  m.scale.y = d.length();
  m.quaternion.setFromUnitVectors(Y, d.normalize());
}
const UPPER = 0.52;
const FORE = 0.5;
/** Two-bone elbow position. Pulls the hand in if it's out of reach. */
function elbow(shoulder: THREE.Vector3, hand: THREE.Vector3, pole: THREE.Vector3) {
  const d = hand.clone().sub(shoulder);
  const len = Math.min(d.length(), (UPPER + FORE) * 0.995);
  d.normalize();
  hand.copy(shoulder).addScaledVector(d, len);
  const a = (UPPER * UPPER - FORE * FORE + len * len) / (2 * len);
  const h = Math.sqrt(Math.max(0, UPPER * UPPER - a * a));
  const p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
  return shoulder.clone().addScaledVector(d, a).addScaledVector(p, h);
}

// ------------------------------------------------------------------ mascot --

export const CANS = 3;

export type GillyHandle = {
  /** Shoot the next can. Returns cans hit so far (1 to 3), or -1 if he's mid-shot. */
  draw: () => number;
  twirl: () => void;
  /** Stoke the campfire. Returns the new heat level 1 to 3. */
  stoke: () => number;
  setDance: (on: boolean) => void;
  tipHat: () => void;
  /** Cans hit and heat level (0 to 3, cools over time). */
  status: () => { cans: number; heat: number };
};

type Props = {
  onPoke?: () => void;
  /** Called with a short label when an idle personality move happens. */
  onIdle?: (move: string) => void;
  /** Called at the moment the shot goes off. */
  onShot?: () => void;
  /** Hold still between interactions (reduced motion). */
  calm?: boolean;
};

const REST_YAW = 0.42;
const FIRE = new THREE.Vector3(1.5, 0.12, 0.35);
const STUMP: V3 = [-1.72, 0, -0.15];
const canHome = (i: number) => new THREE.Vector3(STUMP[0] + [-0.2, 0.2, 0][i], 0.61 + (i === 2 ? 0.3 : 0), STUMP[2]);
const SHOT_AT = 0.72; // seconds into the draw
const DRAW_LEN = 1.7;

const Gilly = forwardRef<GillyHandle, Props>(function Gilly({ onPoke, onIdle, onShot, calm = false }, ref) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const hat = useRef<THREE.Group>(null);
  const lids = useRef<THREE.Group>(null);
  const pupils = useRef<(THREE.Group | null)[]>([]);
  const tongue = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group>(null);
  const upR = useRef<THREE.Mesh>(null);
  const foR = useRef<THREE.Mesh>(null);
  const upL = useRef<THREE.Mesh>(null);
  const foL = useRef<THREE.Mesh>(null);
  const elR = useRef<THREE.Mesh>(null);
  const elL = useRef<THREE.Mesh>(null);
  const handR = useRef<THREE.Group>(null);
  const handL = useRef<THREE.Group>(null);
  const gun = useRef<THREE.Group>(null);
  const flash = useRef<THREE.Group>(null);
  const stick = useRef<THREE.Group>(null);
  const cans = useRef<(THREE.Group | null)[]>([]);
  const mallow = useRef<THREE.MeshStandardMaterial>(null);
  const light = useRef<THREE.PointLight>(null);
  const flames = useRef<THREE.Group>(null);
  const flameI = useRef(1);
  const hot = useRef(0);
  const burst = useRef(0);
  const { gl } = useThree();

  const anim = useRef({
    yaw: 0, yawVel: 0, dragging: false, lastX: 0, moved: 0, hover: false,
    flareT: -99, hopT: -99, lookT: -99, twirlT: -99, tipT: -99, drawT: -99, resetT: -99, blinkT: -99, tongueT: -99,
    shot: true, cans: 0, heat: 0, heatT: -99, dance: false,
    nextIdle: 5 + Math.random() * 3, nextBlink: 2,
    canV: Array.from({ length: CANS }, () => ({ v: new THREE.Vector3(), hit: false, up: false })),
    rh: new THREE.Vector3(-0.62, 1.42, 0.42), lh: new THREE.Vector3(0.6, 1.5, 0.6),
    rq: new THREE.Quaternion(),
  });
  // His own clock, so on a slow phone the shot still waits for the aim.
  const time = useRef(0);
  const now = () => time.current;
  const busy = () => now() - anim.current.drawT < DRAW_LEN || now() - anim.current.resetT < 0;
  const flare = () => {
    anim.current.flareT = now();
    burst.current = 0.5;
  };

  useImperativeHandle(ref, () => ({
    draw: () => {
      const a = anim.current;
      if (busy()) return -1;
      if (a.cans >= CANS) a.cans = 0;
      const c = a.canV[CANS - 1 - a.cans];
      a.drawT = now();
      a.shot = false;
      c.up = true;
      c.v.set(0.12, 8.1, 0.25);
      a.cans++;
      return a.cans;
    },
    twirl: () => {
      anim.current.twirlT = now();
    },
    stoke: () => {
      const a = anim.current;
      a.heat = Math.min(3, Math.floor(a.heat) + 1);
      a.heatT = now();
      flare();
      return a.heat;
    },
    setDance: (on) => {
      anim.current.dance = on;
    },
    tipHat: () => {
      anim.current.tipT = now();
    },
    status: () => ({ cans: anim.current.cans, heat: anim.current.heat }),
  }));

  const g = useMemo(() => {
    const mouth = mouthCurve();
    const teeth: { p: THREE.Vector3; a: number }[] = [];
    for (let i = 0; i < 17; i++) {
      const u = 0.12 + (i / 16) * 0.76;
      const p = mouth.getPointAt(u);
      const t = mouth.getTangentAt(u);
      teeth.push({ p, a: Math.atan2(-t.z, t.x) });
    }
    return {
      torso: loft([[0, 0.6, -0.05, 0.05, 0.05], [0, 0.7, -0.03, 0.4, 0.36], [0, 1.0, 0.04, 0.53, 0.5], [0, 1.35, 0.06, 0.52, 0.48], [0, 1.72, 0, 0.45, 0.38], [0, 2.02, -0.04, 0.37, 0.31], [0, 2.28, -0.02, 0.29, 0.28], [0, 2.5, 0.04, 0.22, 0.22]], 60, 44),
      tail: loft([[0, 0.95, -0.15, 0.3, 0.32], [0, 0.72, -0.5, 0.31, 0.31], [-0.1, 0.42, -0.82, 0.28, 0.28], [-0.42, 0.25, -1.02, 0.235, 0.235], [-0.82, 0.18, -0.98, 0.18, 0.18], [-1.14, 0.14, -0.72, 0.12, 0.12], [-1.3, 0.13, -0.45, 0.02, 0.02]], 64, 28),
      head: loft(HEAD_ROWS, 60, 44),
      leg: (s: number) => loft([[s * 0.24, 0.98, 0.02, 0.05, 0.05], [s * 0.3, 0.88, 0.04, 0.25, 0.27], [s * 0.45, 0.58, 0.18, 0.21, 0.22], [s * 0.45, 0.3, 0.06, 0.14, 0.15], [s * 0.43, 0.1, 0.05, 0.12, 0.13], [s * 0.43, 0.02, 0.05, 0.1, 0.1]], 32, 24),
      foot: loft([[0, 0.07, -0.16, 0.02, 0.02], [0, 0.08, -0.1, 0.1, 0.07], [0, 0.08, 0.08, 0.15, 0.08], [0, 0.06, 0.24, 0.16, 0.055], [0, 0.05, 0.3, 0.02, 0.02]], 20, 20),
      lips: new THREE.TubeGeometry(mouth, 80, 0.02, 8),
      teeth,
      arm: (r0: number, r1: number) => new THREE.CylinderGeometry(r1, r0, 1, 20, 6),
      belt: (() => {
        const b = new THREE.CylinderGeometry(1, 1.02, 0.17, 48, 1, true);
        return b;
      })(),
    };
  }, []);
  const parts = useMemo(
    () => ({
      legL: g.leg(1), legR: g.leg(-1),
      upper: g.arm(0.15, 0.125), fore: g.arm(0.125, 0.1),
      mTorso: skin("belly", 0.4), mHead: skin("head", 2.1), mTail: skin("band", 0), mLeg: skin("blotch", 1.3), mArm: skin("blotch", 5.2),
      claw: new THREE.MeshStandardMaterial({ color: "#efe3cc", roughness: 0.4 }),
      dark: new THREE.MeshStandardMaterial({ color: "#2a1f1d", roughness: 0.6 }),
      leather: new THREE.MeshStandardMaterial({ color: "#6b3418", roughness: 0.6 }),
      brass: new THREE.MeshStandardMaterial({ color: "#ffc25a", metalness: 0.75, roughness: 0.25 }),
      red: new THREE.MeshStandardMaterial({ color: "#d8301c", roughness: 0.7, side: THREE.DoubleSide }),
    }),
    [g],
  );

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const a = anim.current;
      if (!a.dragging) return;
      const dx = e.clientX - a.lastX;
      a.lastX = e.clientX;
      a.moved += Math.abs(dx);
      a.yawVel = dx * 0.9;
      a.yaw += dx * 0.012;
    };
    const up = (e: PointerEvent) => {
      const a = anim.current;
      if (!a.dragging) return;
      a.dragging = false;
      if (e.type === "pointerup" && a.moved < 6) {
        a.twirlT = now();
        flare();
        onPoke?.();
      }
      gl.domElement.style.cursor = a.hover ? "grab" : "";
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [gl, onPoke]);

  const down = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const a = anim.current;
    a.dragging = true;
    a.lastX = e.nativeEvent.clientX;
    a.moved = 0;
    gl.domElement.style.cursor = "grabbing";
  };

  useFrame(({ pointer, clock }, dt) => {
    dt = Math.min(dt, 0.05);
    const a = anim.current;
    const t = clock.elapsedTime;
    time.current += dt;
    const n = now();
    const D = THREE.MathUtils.damp;
    const live = calm ? 0 : 1;
    const beat = (performance.now() / 1000) * Math.PI * 4; // 120 bpm, on the wall clock so it follows the music
    const dk = n - a.drawT;
    const drawing = dk < DRAW_LEN;

    if (!calm && !a.dragging && !a.dance && !drawing && t > a.nextIdle) {
      const m = (["look", "twirl", "tip", "tongue"] as const)[(Math.random() * 4) | 0];
      if (m === "look") a.lookT = n;
      if (m === "twirl") a.twirlT = n;
      if (m === "tip") a.tipT = n;
      if (m === "tongue") a.tongueT = n;
      onIdle?.(m);
      a.nextIdle = t + 7 + Math.random() * 6;
    }

    // campfire heat
    if (a.heat > 0 && n - a.heatT > 7) a.heat = Math.max(0, a.heat - dt * 0.3);
    hot.current = D(hot.current, a.heat >= 2.5 ? 1 : a.heat >= 1.5 ? 0.4 : 0, 3, dt);
    const fk = n - a.flareT;
    const target = Math.min(2.3, (fk < 1.4 ? 1.9 - fk * 0.5 : 1.05) + a.heat * 0.2);
    flameI.current = D(flameI.current, target + Math.sin(t * 9) * 0.04, 6, dt);
    if (flames.current) flames.current.position.y = Math.max(0, flameI.current - 1) * 0.42;
    if (light.current) {
      light.current.intensity = (7 + Math.sin(t * 13) * 0.7 + Math.sin(t * 7.3) * 0.9) * Math.min(flameI.current, 1.7);
      light.current.color.setRGB(1 - hot.current * 0.35, 0.5 + hot.current * 0.25, 0.2 + hot.current * 0.75);
    }
    if (mallow.current) mallow.current.color.setRGB(1 - a.heat * 0.2, 0.95 - a.heat * 0.26, 0.88 - a.heat * 0.28);

    // facing
    if (!a.dragging) {
      a.yaw += a.yawVel * dt * 0.6;
      a.yawVel *= Math.pow(0.04, dt);
      a.yaw *= Math.pow(0.35, dt);
    }
    const aiming = drawing && dk < 1.25;
    const look = n - a.lookT < 2.6 ? Math.sin(((n - a.lookT) / 2.6) * Math.PI * 2) : 0;
    const yawTo = aiming ? -0.75 : REST_YAW + (a.dance ? Math.sin(beat / 4) * 0.5 : pointer.x * 0.25);
    if (body.current) body.current.rotation.y = D(body.current.rotation.y, a.yaw + yawTo, aiming ? 13 : 5, dt);
    const tk = n - a.tipT;
    const tip = tk >= 0 && tk < 1.5 ? Math.min(1, Math.sin((tk / 1.5) * Math.PI) * 1.7) : 0;
    if (torso.current) {
      torso.current.rotation.z = D(torso.current.rotation.z, a.dance ? Math.sin(beat / 2) * 0.14 : Math.sin(t * 1.2) * 0.02 * live, 10, dt);
      torso.current.rotation.x = D(torso.current.rotation.x, aiming ? -0.12 : tip * 0.1 + Math.sin(t * 1.7) * 0.012 * live, 9, dt);
    }
    if (tail.current) tail.current.rotation.y = Math.sin(t * (a.dance ? 6 : 1.4)) * (a.dance ? 0.16 : 0.07) * live;
    if (head.current) {
      head.current.rotation.y = D(head.current.rotation.y, aiming ? -0.15 : 0.12 + pointer.x * 0.4 + look * 0.55, 7, dt);
      head.current.rotation.x = D(head.current.rotation.x, aiming ? -0.24 : 0.06 - pointer.y * 0.2 + tip * 0.16 + (a.dance ? Math.sin(beat) * 0.08 : 0), 9, dt);
      head.current.rotation.z = D(head.current.rotation.z, a.dance ? -Math.sin(beat / 2) * 0.12 : look * 0.05, 8, dt);
    }

    // hop / dance bounce
    const hk = (n - a.hopT) / 0.6;
    const hop = hk >= 0 && hk < 1 ? Math.sin(hk * Math.PI) * 0.32 : 0;
    if (root.current) root.current.position.y = hop + (a.dance ? Math.abs(Math.sin(beat / 2)) * 0.13 : 0);

    // eyes
    if (!calm && t > a.nextBlink) {
      a.blinkT = n;
      a.nextBlink = t + 2.5 + Math.random() * 3.5;
    }
    const blink = n - a.blinkT < 0.16;
    if (lids.current) lids.current.rotation.x = D(lids.current.rotation.x, blink ? 1.25 : aiming ? 0.3 : 0, 30, dt);
    pupils.current.forEach((p) => {
      if (!p) return;
      p.rotation.y = D(p.rotation.y, aiming ? 0 : pointer.x * 0.35, 9, dt);
      p.rotation.x = D(p.rotation.x, aiming ? -0.3 : -pointer.y * 0.25, 9, dt);
    });
    const gk = (n - a.tongueT) / 1.1;
    if (tongue.current) {
      const out = gk >= 0 && gk < 1 ? Math.sin(gk * Math.PI) : 0;
      tongue.current.visible = out > 0.02;
      tongue.current.scale.set(1, 1, Math.max(0.01, out));
      tongue.current.rotation.x = 0.25 + Math.sin(gk * 40) * 0.18;
    }

    // hands, in torso space: resting, aiming at the can, tipping the hat, dancing
    const spin = n - a.twirlT;
    const twirling = spin >= 0 && spin < 1.1;
    const rh = new THREE.Vector3(-0.7, 1.52, 0.5);
    const rq = new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.15, 0.1, 0.12));
    if (a.dance) {
      rh.set(-0.72, 1.85 + Math.sin(beat / 2) * 0.32, 0.42);
      rq.setFromEuler(new THREE.Euler(-1.3 + Math.sin(beat / 2) * 0.4, 0, 0.2));
    }
    if (twirling) rh.set(-0.74, 1.78, 0.55);
    if (aiming) {
      const kick = dk > SHOT_AT ? Math.exp(-(dk - SHOT_AT) * 9) : 0;
      rh.set(-0.46, 2.3 + kick * 0.14, 0.9 - kick * 0.2);
      rq.setFromEuler(new THREE.Euler(-0.6 - kick * 0.55, -0.35, 0));
    }
    const lh = new THREE.Vector3(0.62, 1.42 + Math.sin(t * 1.5) * 0.02 * live, 0.55);
    if (a.dance) lh.y = 1.7 - Math.sin(beat / 2) * 0.25;
    if (tip > 0) lh.lerp(new THREE.Vector3(0.5, 2.84, 0.42), tip);
    const ease = aiming ? 16 : 9;
    a.rh.lerp(rh, 1 - Math.exp(-ease * dt));
    a.lh.lerp(lh, 1 - Math.exp(-ease * dt));
    a.rq.slerp(rq, 1 - Math.exp(-ease * dt));
    const sR = new THREE.Vector3(-0.37, 1.95, 0.02);
    const sL = new THREE.Vector3(0.37, 1.95, 0.02);
    const eR = elbow(sR, a.rh, new THREE.Vector3(-0.7, -0.8, -0.4));
    const eL = elbow(sL, a.lh, new THREE.Vector3(0.7, -0.8, -0.4));
    span(upR.current, sR, eR);
    span(foR.current, eR, a.rh);
    span(upL.current, sL, eL);
    span(foL.current, eL, a.lh);
    elR.current?.position.copy(eR);
    elL.current?.position.copy(eL);
    if (handR.current) {
      handR.current.position.copy(a.rh);
      handR.current.quaternion.copy(a.rq);
    }
    handL.current?.position.copy(a.lh);
    if (gun.current) gun.current.rotation.x = twirling ? -(1 - Math.pow(1 - spin / 1.1, 2)) * Math.PI * 6 : 0;
    // the marshmallow stick goes down while he tips his hat
    if (stick.current) {
      stick.current.rotation.x = D(stick.current.rotation.x, tip > 0.1 ? 1.1 : 0.3, 8, dt);
      stick.current.visible = tip < 0.35;
    }
    if (hat.current) {
      hat.current.position.y = 0.37 + tip * 0.06;
      hat.current.rotation.x = -0.2 + tip * 0.28;
      hat.current.rotation.z = -0.07 + (a.dance ? Math.sin(beat / 2) * 0.05 : 0);
    }

    // the shot
    if (!a.shot && dk > SHOT_AT) {
      a.shot = true;
      onShot?.();
      const c = a.canV[CANS - a.cans];
      c.hit = true;
      c.up = false;
      c.v.set(-2.2, 3.2, -3.5);
      if (a.cans >= CANS) {
        a.resetT = n + 2.2;
        a.hopT = n + 0.7;
        a.twirlT = n + 0.7;
        a.flareT = n + 0.5;
        burst.current = 0.9;
      }
    }
    if (flash.current) {
      const s = dk - SHOT_AT;
      flash.current.visible = a.shot && s >= 0 && s < 0.09;
      flash.current.rotation.z = Math.random() * 3;
    }
    if (a.resetT > 0 && n > a.resetT) {
      a.resetT = -99;
      a.cans = 0;
      a.canV.forEach((c, i) => {
        c.hit = c.up = false;
        c.v.set(0, 0, 0);
        cans.current[i]?.position.copy(canHome(i)).setY(canHome(i).y + 1.4);
      });
    }
    a.canV.forEach((c, i) => {
      const m = cans.current[i];
      if (!m) return;
      if (c.up || c.hit) {
        c.v.y -= (c.up ? 11 : 9) * dt;
        m.position.addScaledVector(c.v, dt);
        m.rotation.x += dt * (c.hit ? 17 : 5);
        m.rotation.z += dt * (c.hit ? 9 : 2);
        m.visible = m.position.y > -0.5;
      } else {
        const h = canHome(i);
        m.visible = true;
        m.position.set(h.x, D(m.position.y, h.y, 7, dt), h.z);
        m.rotation.set(0, i, 0);
      }
    });
  });

  const hand = (s: number) => (
    <>
      <mesh material={parts.mArm} scale={[1, 0.85, 1.05]}>
        <sphereGeometry args={[0.125, 20, 16]} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[s * 0.02, 0.055 - i * 0.055, 0.1]} rotation={[0, s * -0.9, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={parts.mArm}>
            <capsuleGeometry args={[0.034, 0.1, 6, 12]} />
          </mesh>
          <mesh position={[0, 0, 0.11]} rotation={[Math.PI / 2, 0, 0]} material={parts.claw}>
            <coneGeometry args={[0.022, 0.07, 10]} />
          </mesh>
        </group>
      ))}
    </>
  );

  return (
    <group>
      <group
        ref={root}
        onPointerDown={down}
        onPointerOver={(e) => {
          e.stopPropagation();
          anim.current.hover = true;
          if (!anim.current.dragging) gl.domElement.style.cursor = "grab";
        }}
        onPointerOut={() => {
          anim.current.hover = false;
          if (!anim.current.dragging) gl.domElement.style.cursor = "";
        }}
      >
        <group ref={body} rotation={[0, REST_YAW, 0]}>
          {/* tail, legs, feet */}
          <group ref={tail}>
            <mesh geometry={g.tail} material={parts.mTail} />
          </group>
          <mesh geometry={parts.legL} material={parts.mLeg} />
          <mesh geometry={parts.legR} material={parts.mLeg} />
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.45, 0, 0.12]} rotation={[0, s * 0.35, 0]}>
              <mesh geometry={g.foot} material={parts.mLeg} />
              {[-0.105, -0.035, 0.035, 0.105].map((x) => (
                <group key={x} position={[x, 0.05, 0.27]} rotation={[0, x * 3, 0]}>
                  <mesh rotation={[Math.PI / 2, 0, 0]} material={parts.mLeg}>
                    <capsuleGeometry args={[0.04, 0.12, 6, 12]} />
                  </mesh>
                  <mesh position={[0, -0.01, 0.13]} rotation={[Math.PI / 2 + 0.2, 0, 0]} material={parts.claw}>
                    <coneGeometry args={[0.028, 0.1, 10]} />
                  </mesh>
                </group>
              ))}
            </group>
          ))}

          <group ref={torso}>
            <mesh geometry={g.torso} material={parts.mTorso} />

            {/* gun belt, buckle, bullets, holsters */}
            <group position={[0, 1.0, 0.04]} rotation={[0.05, 0, -0.06]}>
              <mesh geometry={g.belt} material={parts.leather} scale={[0.555, 1, 0.525]} />
              <group position={[0, 0, 0.545]}>
                <mesh material={parts.brass} scale={[1, 0.8, 1]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.15, 0.15, 0.04, 32]} />
                </mesh>
                <mesh position={[0, -0.01, 0.03]} scale={[0.75, 1.15, 0.3]}>
                  <coneGeometry args={[0.07, 0.15, 14]} />
                  <meshStandardMaterial color="#ff5a12" emissive="#ff4a10" emissiveIntensity={0.7} />
                </mesh>
              </group>
              {[-1.1, -0.9, -0.7, -0.5, 0.5, 0.7, 0.9, 1.1].map((r) => (
                <mesh key={r} position={[Math.sin(r) * 0.575, 0.01, Math.cos(r) * 0.545]} material={parts.brass}>
                  <capsuleGeometry args={[0.022, 0.08, 4, 10]} />
                </mesh>
              ))}
              {[-1, 1].map((s) => (
                <group key={s} position={[s * 0.6, -0.2, 0.02]} rotation={[0.1, 0, s * 0.12]}>
                  <mesh material={parts.leather} scale={[0.6, 1, 1]}>
                    <cylinderGeometry args={[0.14, 0.09, 0.4, 20]} />
                  </mesh>
                  <mesh position={[s * 0.05, 0.08, 0]} material={parts.brass}>
                    <sphereGeometry args={[0.03, 12, 10]} />
                  </mesh>
                  {s === 1 && (
                    <group position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
                      <Revolver />
                    </group>
                  )}
                </group>
              ))}
            </group>

            {/* arms */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.36, 1.95, 0.02]} material={parts.mArm}>
                <sphereGeometry args={[0.17, 22, 18]} />
              </mesh>
            ))}
            <mesh ref={upR} geometry={parts.upper} material={parts.mArm} />
            <mesh ref={foR} geometry={parts.fore} material={parts.mArm} />
            <mesh ref={upL} geometry={parts.upper} material={parts.mArm} />
            <mesh ref={foL} geometry={parts.fore} material={parts.mArm} />
            <mesh ref={elR} material={parts.mArm}><sphereGeometry args={[0.127, 18, 14]} /></mesh>
            <mesh ref={elL} material={parts.mArm}><sphereGeometry args={[0.127, 18, 14]} /></mesh>
            <group ref={handR}>
              {hand(-1)}
              <group ref={gun} position={[0.02, 0.03, 0.09]} scale={1.15}>
                <Revolver flash={flash} />
              </group>
            </group>
            <group ref={handL}>
              {hand(1)}
              {/* marshmallow on a stick, over the fire */}
              <group ref={stick} rotation={[0.3, 0.62, 0]}>
                <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.013, 0.018, 0.9, 8]} />
                  <meshStandardMaterial color="#8a6238" roughness={0.9} />
                </mesh>
                <mesh position={[0, 0, 0.78]} rotation={[Math.PI / 2, 0, 0]}>
                  <capsuleGeometry args={[0.07, 0.07, 8, 18]} />
                  <meshStandardMaterial ref={mallow} color="#fff2e0" roughness={0.7} />
                </mesh>
              </group>
            </group>

            {/* bandana */}
            <mesh position={[0, 2.2, 0]} rotation={[Math.PI / 2 + 0.12, 0, 0]} scale={[1, 0.96, 1]} material={parts.red}>
              <torusGeometry args={[0.3, 0.075, 14, 40]} />
            </mesh>
            <mesh position={[0, 2.03, 0.31]} rotation={[0.28, 0, Math.PI]} scale={[1, 1, 0.3]} material={parts.red}>
              <coneGeometry args={[0.24, 0.36, 4]} />
            </mesh>

            {/* head */}
            <group position={[0, 2.62, 0.08]} scale={1.18}>
              <group ref={head}>
                <mesh geometry={g.head} material={parts.mHead} />
                <mesh geometry={g.lips} material={parts.dark} />
                {g.teeth.map((k, i) => (
                  <mesh key={i} position={[k.p.x, k.p.y - 0.004, k.p.z]} rotation={[0, k.a, 0]} scale={[1, 1, 0.7]}>
                    <boxGeometry args={[0.046, 0.042, 0.05]} />
                    <meshStandardMaterial color="#fff8ea" roughness={0.35} />
                  </mesh>
                ))}
                {[-1, 1].map((s) => (
                  <mesh key={s} position={[s * 0.085, 0.03, 0.735]} scale={[1, 0.7, 0.6]}>
                    <sphereGeometry args={[0.022, 12, 10]} />
                    <meshStandardMaterial color="#000" />
                  </mesh>
                ))}
                {/* eyes */}
                {[-1, 1].map((s, i) => (
                  <group key={s} position={[s * 0.225, 0.235, 0.33]} rotation={[0, s * 0.42, 0]} scale={1.22}>
                    <mesh>
                      <sphereGeometry args={[0.125, 26, 20]} />
                      <meshStandardMaterial color="#fffdf4" roughness={0.2} />
                    </mesh>
                    <group ref={(el) => { pupils.current[i] = el; }}>
                      <group rotation={[0, -s * 0.3, 0]}>
                        <mesh position={[0, 0, 0.082]} scale={[1, 1, 0.65]}>
                          <sphereGeometry args={[0.072, 20, 16]} />
                          <meshStandardMaterial color="#c9640e" roughness={0.25} />
                        </mesh>
                        <mesh position={[0, 0, 0.108]} scale={[0.85, 1.1, 0.6]}>
                          <sphereGeometry args={[0.045, 18, 14]} />
                          <meshStandardMaterial color="#0b0706" roughness={0.15} />
                        </mesh>
                        <mesh position={[0.022, 0.028, 0.133]}>
                          <sphereGeometry args={[0.013, 10, 8]} />
                          <meshBasicMaterial color="#fff" />
                        </mesh>
                      </group>
                    </group>
                  </group>
                ))}
                {/* heavy, cool eyelids; both turn together to blink */}
                <group ref={lids} position={[0, 0.235, 0.33]}>
                  {[-1, 1].map((s) => (
                    <group key={s} position={[s * 0.225, 0, 0]} rotation={[0, s * 0.42, 0]} scale={1.22}>
                      <mesh rotation={[-0.14, 0, s * -0.26]} material={parts.mHead}>
                        <sphereGeometry args={[0.137, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
                      </mesh>
                    </group>
                  ))}
                </group>
                {/* forked tongue */}
                <group ref={tongue} position={[0, -0.13, 0.78]} visible={false}>
                  <mesh position={[0, 0, 0.12]}>
                    <boxGeometry args={[0.045, 0.012, 0.26]} />
                    <meshStandardMaterial color="#d8475e" />
                  </mesh>
                  {[-1, 1].map((s) => (
                    <mesh key={s} position={[s * 0.028, 0, 0.29]} rotation={[0, s * 0.4, 0]}>
                      <boxGeometry args={[0.02, 0.011, 0.13]} />
                      <meshStandardMaterial color="#d8475e" />
                    </mesh>
                  ))}
                </group>
                <group ref={hat} position={[0, 0.37, -0.14]} scale={0.94}>
                  <Hat />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>

      {/* stump and cans */}
      <mesh position={[STUMP[0], 0.23, STUMP[2]]}>
        <cylinderGeometry args={[0.42, 0.48, 0.46, 18]} />
        <meshStandardMaterial color="#5b3a22" roughness={0.95} flatShading />
      </mesh>
      <mesh position={[STUMP[0], 0.465, STUMP[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.4, 24]} />
        <meshStandardMaterial color="#c99a62" roughness={0.9} />
      </mesh>
      {Array.from({ length: CANS }, (_, i) => (
        <group key={i} ref={(el) => { cans.current[i] = el; }} position={canHome(i)}>
          <Can />
        </group>
      ))}

      {/* campfire */}
      <group position={FIRE}>
        {Array.from({ length: 10 }, (_, i) => {
          const r = (i / 10) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(r) * 0.5, -0.03, Math.sin(r) * 0.42]} rotation={[i, i * 2, 0]} scale={[1, 0.8, 1]}>
              <dodecahedronGeometry args={[0.13 + (i % 3) * 0.02, 0]} />
              <meshStandardMaterial color={i % 2 ? "#7d6a5c" : "#66564b"} roughness={0.95} flatShading />
            </mesh>
          );
        })}
        {[0.3, 1.35, 2.4].map((r, i) => (
          <mesh key={r} position={[0, 0.06 + i * 0.03, 0]} rotation={[0.18, r, Math.PI / 2 - 0.2]}>
            <cylinderGeometry args={[0.065, 0.075, 0.74, 12]} />
            <meshStandardMaterial color="#4b2c18" emissive="#ff4a10" emissiveIntensity={0.14} roughness={0.95} />
          </mesh>
        ))}
        <group ref={flames}>
        <group position={[0, 0.24, 0.02]}><Flame seed={0.3} scale={1.15} intensity={flameI} hot={hot} /></group>
        <group position={[-0.17, 0.16, 0.08]}><Flame seed={1.7} scale={0.75} intensity={flameI} hot={hot} /></group>
        <group position={[0.18, 0.16, 0.06]}><Flame seed={3.1} scale={0.7} intensity={flameI} hot={hot} /></group>
        </group>
        <pointLight ref={light} position={[-0.1, 0.9, 0.7]} color="#ff8a3a" distance={8} decay={1.5} />
      </group>
      <Embers burst={burst} hot={hot} at={FIRE} />
    </group>
  );
});

export default Gilly;
