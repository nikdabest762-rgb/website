"use client";

/*
 * "Cinder" — the Cactus Flame mascot, built procedurally in React Three Fiber.
 * Original implementation modelled on the Cactus Flame logo: a ribbed saguaro in a
 * black pot with an ember band, aviator shades, and three shader-driven flames.
 *
 * Interactions:
 *  - follows the pointer; drag to spin (with inertia); tap to flare up
 *  - water(): a copper watering can pours, the flames hiss low and steam, Cinder
 *    grows; the third watering makes him bloom with desert flowers
 *  - heatUp(): flames climb through orange to blue-white "max heat", then cool
 *  - setDance(): rhythmic dance (bounce, sway, arm pumps, twists)
 *  - toggleHat(): drops a cowboy hat on (the crown flame burns through it)
 *  - idle personality: peek over the shades, wave, hop, look around
 */

import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";

// ---------------------------------------------------------------- geometry --

function ribbed(geo: THREE.BufferGeometry, ribs: number, depth: number) {
  const p = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const th = Math.atan2(v.z, v.x);
    const k = 1 + depth * Math.pow(Math.abs(Math.cos((th * ribs) / 2)), 3) - depth * 0.5;
    p.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

export const FLAME_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`;

export const FLAME_FRAG = /* glsl */ `
precision mediump float;
varying vec2 vUv;
uniform float uTime; uniform float uI; uniform float uSeed; uniform float uHot;
float h21(vec2 p){ p = fract(p*vec2(233.34,851.73)); p += dot(p,p+23.45); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.55; for(int i=0;i<4;i++){ v+=a*vn(p); p=p*2.1+vec2(3.1,1.7); a*=.5; } return v; }
void main(){
  float t = uTime + uSeed*13.;
  vec2 uv = vUv;
  float n  = fbm(vec2(uv.x*2.5 + uSeed, uv.y*2.2 - t*2.0));
  float n2 = fbm(vec2(uv.x*6.0 - n, uv.y*4.5 - t*3.4));
  float y = uv.y / max(mix(.55, 1., clamp(uI/1.6, 0., 1.)) * smoothstep(0., .6, uI), .02);
  float dx = (n - .5) * .35 * y + sin(y*7. - t*5.)*.03*y;
  float width = .34 * pow(max(1. - y, 0.), .75) * smoothstep(-.02, .18, y);
  float d = abs(uv.x - .5 + dx);
  float f = 1. - d / max(width, .001);
  f *= 1. - pow(clamp(y, 0., 1.), 1.6);
  f += (n2 - .5) * .55 * y;
  f = clamp(f * 1.7, 0., 1.);
  vec3 c = mix(vec3(.6,.06,.0), vec3(1.,.36,.05), smoothstep(.0,.35,f));
  c = mix(c, vec3(1.,.7,.2), smoothstep(.35,.7,f));
  c = mix(c, vec3(1.,.96,.8), smoothstep(.82,1.,f));
  // max heat: a blue-white core climbing up from the base
  vec3 b = mix(vec3(.1,.22,1.), vec3(.35,.65,1.), smoothstep(.0,.5,f));
  b = mix(b, vec3(.92,.97,1.), smoothstep(.7,1.,f));
  float bh = uHot * smoothstep(.2 + .6*uHot, .0, y);
  c = mix(c, b, clamp(bh, 0., 1.));
  float a = smoothstep(.04, .45, f) * smoothstep(0., .12, uI);
  gl_FragColor = vec4(c * a * 1.15, a);
}`;

export function Flame({
  seed,
  scale = 1,
  intensity,
  hot,
}: {
  seed: number;
  scale?: number;
  intensity: { current: number };
  hot?: { current: number };
}) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uI: { value: 1 }, uSeed: { value: seed }, uHot: { value: 0 } }),
    [seed],
  );
  const tmp = useMemo(
    () => ({ wp: new THREE.Vector3(), pq: new THREE.Quaternion(), q: new THREE.Quaternion(), e: new THREE.Euler() }),
    [],
  );
  useFrame(({ clock, camera }) => {
    if (!mat.current || !mesh.current) return;
    mat.current.uniforms.uTime.value = clock.elapsedTime;
    mat.current.uniforms.uI.value = intensity.current;
    mat.current.uniforms.uHot.value = hot?.current ?? 0;
    const m = mesh.current;
    m.getWorldPosition(tmp.wp);
    m.parent?.getWorldQuaternion(tmp.pq);
    const yaw = Math.atan2(camera.position.x - tmp.wp.x, camera.position.z - tmp.wp.z);
    tmp.q.setFromEuler(tmp.e.set(0, yaw, 0));
    m.quaternion.copy(tmp.pq.invert().multiply(tmp.q));
    const s = scale * (0.85 + intensity.current * 0.25);
    m.scale.set(s, s * (0.9 + intensity.current * 0.2), s);
  });
  return (
    <mesh ref={mesh} position={[0, 0.32 * scale, 0]} renderOrder={10}>
      <planeGeometry args={[0.9, 1.2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={FLAME_VERT}
        fragmentShader={FLAME_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// ---------------------------------------------------------------- particles --

type Particle = { p: THREE.Vector3; v: THREE.Vector3; life: number; max: number };

function useParticles(N: number) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3).fill(-99);
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("alpha", new THREE.BufferAttribute(new Float32Array(N), 1));
    return g;
  }, [N]);
  const state = useMemo<Particle[]>(
    () =>
      Array.from({ length: N }, () => ({ p: new THREE.Vector3(0, -99, 0), v: new THREE.Vector3(), life: 1, max: 1 })),
    [N],
  );
  return { geo, state };
}

function pointsMaterial(color: string, size: number, additive: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { uC: { value: new THREE.Color(color) } },
    vertexShader: `attribute float alpha; varying float vA; void main(){ vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = ${size.toFixed(1)} / -mv.z; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float d = length(gl_PointCoord-.5); float a = smoothstep(.5,.0,d)*vA; gl_FragColor = vec4(uC*${additive ? "a*1.4" : "1."}, a); }`,
  });
}

function EmberField({
  burst,
  sources,
  hot,
}: {
  burst: { current: number };
  sources: THREE.Vector3[];
  hot: { current: number };
}) {
  const { geo, state } = useParticles(110);
  const mat = useMemo(() => pointsMaterial("#ff8c2a", 26, true), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const al = geo.attributes.alpha as THREE.BufferAttribute;
    let toSpawn = burst.current > 0 ? 6 : Math.random() < 0.3 + hot.current * 0.4 ? 1 : 0;
    if (burst.current > 0) burst.current -= dt;
    (mat.uniforms.uC.value as THREE.Color).setRGB(1 - hot.current * 0.4, 0.55 + hot.current * 0.25, 0.16 + hot.current * 0.8);
    state.forEach((s, i) => {
      if (s.life >= s.max && toSpawn > 0) {
        const src = sources[(Math.random() * sources.length) | 0];
        s.p.copy(src).add(tmp.set((Math.random() - 0.5) * 0.15, 0.3, (Math.random() - 0.5) * 0.15));
        s.v.set((Math.random() - 0.5) * 0.5, 0.6 + Math.random() * 0.9, (Math.random() - 0.5) * 0.5);
        if (burst.current > 0) s.v.multiplyScalar(1.7);
        s.life = 0;
        s.max = 1 + Math.random() * 1.6;
        toSpawn--;
      }
      if (s.life < s.max) {
        s.life += dt;
        s.v.x += Math.sin(s.life * 5 + i) * 0.4 * dt;
        s.p.addScaledVector(s.v, dt);
      }
      pos.setXYZ(i, s.p.x, s.p.y, s.p.z);
      al.setX(i, s.life < s.max ? Math.sin(Math.PI * (s.life / s.max)) : 0);
    });
    pos.needsUpdate = true;
    al.needsUpdate = true;
  });
  return <points geometry={geo} material={mat} frustumCulled={false} />;
}

/** Water drops from the can's spout, and a puff of steam where they hit the hot cactus. */
function WaterFx({
  pouring,
  spout,
}: {
  pouring: { current: boolean };
  spout: React.RefObject<THREE.Object3D | null>;
}) {
  const drops = useParticles(90);
  const steam = useParticles(40);
  const dropMat = useMemo(() => pointsMaterial("#8fd3ff", 32, false), []);
  const steamMat = useMemo(() => pointsMaterial("#ece8e0", 110, false), []);
  const tip = useMemo(() => new THREE.Vector3(), []);
  const root = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05);
    if (spout.current && root.current) {
      spout.current.getWorldPosition(tip);
      root.current.worldToLocal(tip);
    }
    let spawn = pouring.current ? 3 : 0;
    let steamSpawn = 0;
    const dp = drops.geo.attributes.position as THREE.BufferAttribute;
    const da = drops.geo.attributes.alpha as THREE.BufferAttribute;
    const sp = steam.geo.attributes.position as THREE.BufferAttribute;
    const sa = steam.geo.attributes.alpha as THREE.BufferAttribute;
    drops.state.forEach((s, i) => {
      if (s.life >= s.max && spawn > 0) {
        s.p.set(tip.x + (Math.random() - 0.5) * 0.06, tip.y, tip.z + (Math.random() - 0.5) * 0.06);
        s.v.set(-0.7 - Math.random() * 0.6, 0.1, (Math.random() - 0.5) * 0.3);
        s.life = 0;
        s.max = 2;
        spawn--;
      }
      if (s.life < s.max) {
        s.life += dt;
        s.v.y -= 9 * dt;
        s.p.addScaledVector(s.v, dt);
        const hitCactus = Math.abs(s.p.x) < 0.45 && s.p.y < 3.25;
        if (hitCactus || s.p.y < 0.8) {
          s.life = s.max;
          if (hitCactus && Math.random() < 0.4) steamSpawn++;
        }
      }
      dp.setXYZ(i, s.p.x, s.p.y, s.p.z);
      da.setX(i, s.life < s.max ? 0.9 : 0);
    });
    steam.state.forEach((s, i) => {
      if (s.life >= s.max && steamSpawn > 0) {
        s.p.set((Math.random() - 0.5) * 0.6, 2.9 + Math.random() * 0.5, (Math.random() - 0.2) * 0.3);
        s.v.set((Math.random() - 0.5) * 0.3, 0.6 + Math.random() * 0.5, 0);
        s.life = 0;
        s.max = 1.2 + Math.random();
        steamSpawn--;
      }
      if (s.life < s.max) {
        s.life += dt;
        s.p.addScaledVector(s.v, dt);
      }
      sp.setXYZ(i, s.p.x, s.p.y, s.p.z);
      sa.setX(i, s.life < s.max ? Math.sin(Math.PI * (s.life / s.max)) * 0.35 : 0);
    });
    dp.needsUpdate = da.needsUpdate = sp.needsUpdate = sa.needsUpdate = true;
  });
  return (
    <group ref={root}>
      <points geometry={drops.geo} material={dropMat} frustumCulled={false} />
      <points geometry={steam.geo} material={steamMat} frustumCulled={false} />
    </group>
  );
}

// ------------------------------------------------------------ accessories --

function Blossom({
  position,
  rotation = [0, 0, 0],
  size = 1,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={size}>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.07, 0.02, Math.sin(a) * 0.07]}
            rotation={[0, -a, 0.45]}
            scale={[1.4, 0.35, 0.8]}
          >
            <sphereGeometry args={[0.06, 12, 8]} />
            <meshStandardMaterial color={i % 2 ? "#ff5fa2" : "#ff82bb"} roughness={0.5} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.04, 0]}>
        <sphereGeometry args={[0.045, 12, 10]} />
        <meshStandardMaterial color="#ffd23f" emissive="#ffb000" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

function CowboyHat() {
  const brim = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.3, 0.0),
      new THREE.Vector2(0.5, 0.03),
      new THREE.Vector2(0.64, 0.1),
      new THREE.Vector2(0.66, 0.12),
      new THREE.Vector2(0.62, 0.115),
      new THREE.Vector2(0.48, 0.055),
      new THREE.Vector2(0.3, 0.03),
      new THREE.Vector2(0.0, 0.03),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);
  const crown = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.34, 0),
      new THREE.Vector2(0.33, 0.2),
      new THREE.Vector2(0.28, 0.33),
      new THREE.Vector2(0.14, 0.37),
      new THREE.Vector2(0.12, 0.37),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);
  return (
    <group>
      <mesh geometry={brim} castShadow>
        <meshStandardMaterial color="#6b4428" roughness={0.75} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={crown} position={[0, 0.02, 0]} castShadow>
        <meshStandardMaterial color="#5a3820" roughness={0.75} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.343, 0.343, 0.06, 40, 1, true]} />
        <meshStandardMaterial color="#c27a45" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function WateringCan({ spoutRef }: { spoutRef: React.RefObject<THREE.Object3D | null> }) {
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.22, 0.24, 0.5, 28]} />
        <meshStandardMaterial color="#c27a45" metalness={0.75} roughness={0.3} />
      </mesh>
      {[-0.25, 0.25].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.23, 0.018, 8, 28]} />
          <meshStandardMaterial color="#e0a274" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0.05, 0.22, 0]}>
        <torusGeometry args={[0.16, 0.025, 8, 24, Math.PI]} />
        <meshStandardMaterial color="#a8642f" metalness={0.75} roughness={0.35} />
      </mesh>
      <group position={[-0.25, 0.02, 0]} rotation={[0, 0, 0.75]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 0.5, 12]} />
          <meshStandardMaterial color="#c27a45" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[0.07, 0.035, 0.06, 16]} />
          <meshStandardMaterial color="#e0a274" metalness={0.75} roughness={0.3} />
        </mesh>
        <object3D ref={spoutRef} position={[0, 0.56, 0]} />
      </group>
    </group>
  );
}

// ------------------------------------------------------------------ mascot --

export type CinderHandle = {
  flare: () => void;
  wave: () => void;
  peek: () => void;
  /** Pour water on him. Returns waterings so far (3 = in bloom), or -1 if still pouring. */
  water: () => number;
  /** Turn up the heat. Returns the new heat level 1–3. */
  heatUp: () => number;
  setDance: (on: boolean) => void;
  /** Returns whether the hat is now on. */
  toggleHat: () => boolean;
  /** Current watering count and heat level (0–3, cools over time). */
  status: () => { water: number; heat: number };
};

type Props = {
  onPoke?: () => void;
  /** Called with a short label when an idle personality move happens. */
  onIdle?: (move: string) => void;
  scale?: number;
  position?: [number, number, number];
};

export const MAX_WATER = 3;

const Cinder = forwardRef<CinderHandle, Props>(function Cinder(
  { onPoke, onIdle, scale = 1, position = [0, 0, 0] },
  ref,
) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const shades = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const light = useRef<THREE.PointLight>(null);
  const flowerHead = useRef<THREE.Group>(null);
  const flowerL = useRef<THREE.Group>(null);
  const flowerR = useRef<THREE.Group>(null);
  const hat = useRef<THREE.Group>(null);
  const crown = useRef<THREE.Group>(null);
  const can = useRef<THREE.Group>(null);
  const spout = useRef<THREE.Object3D>(null);
  const flameI = useRef(1);
  const hot = useRef(0);
  const burst = useRef(0);
  const pouring = useRef(false);
  const { gl } = useThree();

  const anim = useRef({
    yaw: 0,
    yawVel: 0,
    dragging: false,
    lastX: 0,
    moved: 0,
    flareT: -99,
    waveT: -99,
    peekT: -99,
    hopT: -99,
    lookT: -99,
    waterT: -99,
    water: 0,
    grow: 0,
    bloom: 0,
    bloomBurst: false,
    heat: 0,
    heatT: -99,
    dance: false,
    hat: false,
    hatAmt: 0,
    nextIdle: 4 + Math.random() * 3,
    hover: false,
  });

  const now = () => performance.now() / 1000;
  const flare = () => {
    const a = anim.current;
    a.flareT = now();
    a.hopT = now();
    a.yawVel += 9;
    burst.current = 0.5;
  };

  useImperativeHandle(ref, () => ({
    flare,
    wave: () => {
      anim.current.waveT = now();
    },
    peek: () => {
      anim.current.peekT = now();
    },
    water: () => {
      const a = anim.current;
      if (now() - a.waterT < 2.1) return -1;
      a.waterT = now();
      a.water = Math.min(MAX_WATER, a.water + 1);
      return a.water;
    },
    heatUp: () => {
      const a = anim.current;
      a.heat = Math.min(3, Math.floor(a.heat) + 1);
      a.heatT = now();
      flare();
      return a.heat;
    },
    setDance: (on: boolean) => {
      anim.current.dance = on;
    },
    toggleHat: () => (anim.current.hat = !anim.current.hat),
    status: () => ({ water: anim.current.water, heat: anim.current.heat }),
  }));

  const geos = useMemo(() => {
    const bodyG = ribbed(new THREE.CapsuleGeometry(0.4, 1.7, 12, 72), 12, 0.09);
    const armV = ribbed(new THREE.CapsuleGeometry(0.19, 0.5, 8, 40), 8, 0.1);
    const armH = ribbed(new THREE.CapsuleGeometry(0.17, 0.32, 8, 40), 8, 0.08).rotateZ(Math.PI / 2);
    const spine = new THREE.ConeGeometry(0.018, 0.12, 5).rotateZ(-Math.PI / 2);
    return { bodyG, armV, armH, spine };
  }, []);

  const spineMatrices = useMemo(() => {
    const out: THREE.Matrix4[] = [];
    const ribs = 12;
    for (let r = 0; r < ribs; r++) {
      const th = (r / ribs) * Math.PI * 2;
      for (let y = -0.75; y <= 0.95; y += 0.28) {
        const yy = y + (r % 2) * 0.14;
        const m = new THREE.Matrix4();
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -th, (Math.random() - 0.3) * 0.6));
        m.compose(new THREE.Vector3(Math.cos(th) * 0.43, yy, Math.sin(th) * 0.43), q, new THREE.Vector3(1, 1, 1));
        out.push(m);
      }
    }
    return out;
  }, []);
  const spinesRef = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const im = spinesRef.current;
    if (!im) return;
    spineMatrices.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
  }, [spineMatrices]);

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
    const up = () => {
      const a = anim.current;
      if (!a.dragging) return;
      a.dragging = false;
      if (a.moved < 6) {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, onPoke]);

  const down = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const a = anim.current;
    a.dragging = true;
    a.lastX = e.nativeEvent.clientX;
    a.moved = 0;
    gl.domElement.style.cursor = "grabbing";
  };

  const flameSources = useMemo(
    () => [new THREE.Vector3(0, 3.4, 0), new THREE.Vector3(-0.81, 2.7, 0), new THREE.Vector3(0.81, 2.5, 0)],
    [],
  );

  useFrame(({ pointer, clock }, dt) => {
    dt = Math.min(dt, 0.05);
    const a = anim.current;
    const t = clock.elapsedTime;
    const n = now();
    const beat = n * Math.PI * 2 * 2; // 120 bpm, on the wall clock so sound can follow

    // idle personality (not while dancing)
    if (!a.dragging && !a.dance && t > a.nextIdle) {
      const moves = ["peek", "wave", "hop", "look"] as const;
      const m = moves[(Math.random() * moves.length) | 0];
      if (m === "peek") a.peekT = n;
      if (m === "wave") a.waveT = n;
      if (m === "hop") a.hopT = n;
      if (m === "look") a.lookT = n;
      onIdle?.(m);
      a.nextIdle = t + 7 + Math.random() * 6;
    }

    // heat cools off after a while
    if (a.heat > 0 && n - a.heatT > 7) a.heat = Math.max(0, a.heat - dt * 0.3);
    const hotTarget = a.heat >= 2.5 ? 1 : a.heat >= 1.5 ? 0.4 : 0;
    hot.current = THREE.MathUtils.damp(hot.current, hotTarget, 3, dt);

    // spin inertia
    if (!a.dragging) {
      a.yaw += a.yawVel * dt * 0.6;
      a.yawVel *= Math.pow(0.04, dt);
      a.yaw *= Math.pow(0.35, dt);
    }

    // look at the pointer (+ look-around, + dance twist)
    const lookAround = n - a.lookT < 2.4 ? Math.sin(((n - a.lookT) / 2.4) * Math.PI * 2) * 0.7 : 0;
    const danceTwist = a.dance ? Math.sin(beat / 4) * 0.55 : 0;
    const targetYaw = (a.dance ? 0 : pointer.x * 0.55) + lookAround + danceTwist;
    if (body.current) {
      body.current.rotation.y = THREE.MathUtils.damp(body.current.rotation.y, a.yaw + targetYaw, 5, dt);
      body.current.rotation.x = THREE.MathUtils.damp(body.current.rotation.x, a.dance ? 0 : -pointer.y * 0.12, 5, dt);
      body.current.rotation.z = THREE.MathUtils.damp(
        body.current.rotation.z,
        a.dance ? Math.sin(beat / 2) * 0.16 : Math.sin(t * 1.3) * 0.025,
        10,
        dt,
      );
    }

    // growth from watering (lands just after the pour)
    const wt = n - a.waterT;
    const grownTo = wt > 1.3 ? a.water : Math.max(0, a.water - 1);
    a.grow = THREE.MathUtils.damp(a.grow, grownTo, 2.5, dt);
    if (body.current) body.current.scale.set(1 + a.grow * 0.05, 1 + a.grow * 0.1, 1 + a.grow * 0.05);
    const blooming = a.water >= MAX_WATER && wt > 1.5;
    if (blooming && !a.bloomBurst) {
      a.bloomBurst = true;
      burst.current = 0.8;
      a.hopT = n;
    }
    a.bloom = THREE.MathUtils.damp(a.bloom, blooming ? 1 : 0, 3, dt);
    const bs = Math.max(0.0001, a.bloom * (1 + Math.sin(t * 3) * 0.04));
    flowerHead.current?.scale.setScalar(bs);
    flowerL.current?.scale.setScalar(bs);
    flowerR.current?.scale.setScalar(bs);

    // hop (tap / idle) or dance bounce
    const hk = (n - a.hopT) / 0.6;
    const hop = hk >= 0 && hk < 1 ? Math.sin(hk * Math.PI) * 0.28 : 0;
    const danceHop = a.dance ? Math.abs(Math.sin(beat / 2)) * 0.16 : 0;
    if (root.current) {
      root.current.position.y = position[1] + hop + danceHop + Math.sin(t * 2) * 0.015;
      const squash =
        hk >= 0 && hk < 1 ? 1 + Math.sin(hk * Math.PI * 2) * 0.05 : a.dance ? 1 + Math.cos(beat) * 0.03 : 1;
      const hs = a.hover ? 1.03 : 1;
      root.current.scale.set((scale * hs) / Math.sqrt(squash), scale * hs * squash, (scale * hs) / Math.sqrt(squash));
    }

    // arms: idle sway, wave, dance pumps
    const wk = (n - a.waveT) / 1.8;
    const waveAmt = wk >= 0 && wk < 1 ? Math.sin(wk * Math.PI) * (0.5 + Math.sin(wk * 28) * 0.25) : 0;
    const pump = a.dance ? Math.sin(beat / 2) * 0.45 : 0;
    if (armR.current)
      armR.current.rotation.z = THREE.MathUtils.damp(
        armR.current.rotation.z,
        -0.05 + Math.sin(t * 1.6) * 0.05 + waveAmt + pump,
        12,
        dt,
      );
    if (armL.current)
      armL.current.rotation.z = THREE.MathUtils.damp(armL.current.rotation.z, 0.05 - Math.sin(t * 1.6 + 1) * 0.05 + pump, 12, dt);

    // shades peek
    const pk = (n - a.peekT) / 2.2;
    const peekAmt = pk >= 0 && pk < 1 ? Math.min(1, Math.sin(pk * Math.PI) * 1.6) : 0;
    if (shades.current) {
      shades.current.position.y = 0.62 - peekAmt * 0.13;
      shades.current.rotation.x = peekAmt * 0.25;
    }
    if (eyes.current) eyes.current.scale.setScalar(Math.max(0.001, Math.min(1, peekAmt * 3)));
    if (pupils.current) {
      pupils.current.position.x = THREE.MathUtils.damp(pupils.current.position.x, pointer.x * 0.025, 8, dt);
      pupils.current.position.y = THREE.MathUtils.damp(pupils.current.position.y, pointer.y * 0.02, 8, dt);
    }
    // a bigger grin while dancing, blooming or running hot
    if (mouth.current) {
      const grin = a.dance || a.bloom > 0.5 || a.heat >= 2 ? 1.35 : 1;
      const g = THREE.MathUtils.damp(mouth.current.scale.x, grin, 6, dt);
      mouth.current.scale.set(g, g, 1);
    }

    // hat drops on from above
    a.hatAmt = THREE.MathUtils.damp(a.hatAmt, a.hat ? 1 : 0, 6, dt);
    if (hat.current) {
      hat.current.visible = a.hatAmt > 0.01;
      hat.current.position.y = 2.1 + (1 - a.hatAmt) * 1.6;
      hat.current.rotation.z = (1 - a.hatAmt) * 0.6 + (a.dance ? Math.sin(beat / 2) * 0.08 : -0.08);
    }
    if (crown.current) crown.current.position.y = 2.38 + a.hatAmt * 0.32;

    // watering can: fly in, tip, pour, fly out
    pouring.current = wt > 0.45 && wt < 1.5;
    if (can.current) {
      const show = wt >= 0 && wt < 2 ? Math.min(1, wt * 4, (2 - wt) * 4) : 0;
      can.current.visible = show > 0.01;
      can.current.scale.setScalar(Math.max(0.001, show));
      can.current.position.x = 1.45 + (1 - show) * 0.8;
      can.current.rotation.z = THREE.MathUtils.damp(can.current.rotation.z, pouring.current ? 0.75 : 0, 6, dt);
    }

    // flames: flare, heat and dance push them up; water knocks them down
    const fk = n - a.flareT;
    let target = fk < 1.6 ? 2.1 - fk * 0.5 : 1;
    target = Math.min(2.3, target + a.heat * 0.14 + (a.dance ? 0.2 : 0));
    if (pouring.current) target = 0.4;
    flameI.current = THREE.MathUtils.damp(flameI.current, target + Math.sin(t * 9) * 0.04, 6, dt);
    if (light.current) {
      light.current.intensity = (2.2 + Math.sin(t * 13) * 0.25 + Math.sin(t * 7.3) * 0.3) * Math.min(flameI.current, 1.6);
      light.current.color.setRGB(1 - hot.current * 0.35, 0.54 + hot.current * 0.25, 0.23 + hot.current * 0.75);
    }
  });

  const green = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3f8a4c", roughness: 0.55, metalness: 0.05 }), []);
  const greenDark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2f6e3a", roughness: 0.6 }), []);

  return (
    <group
      ref={root}
      position={position}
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
      {/* pot */}
      <group position={[0, 0.38, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.6, 0.46, 0.76, 48]} />
          <meshStandardMaterial color="#141210" roughness={0.45} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.68, 0.66, 0.16, 48]} />
          <meshStandardMaterial color="#1c1a18" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.577, 0.572, 0.05, 48, 1, true]} />
          <meshStandardMaterial color="#ff6a1f" emissive="#ff5a10" emissiveIntensity={0.9} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.47, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.62, 40]} />
          <meshStandardMaterial color="#2a1c14" roughness={1} />
        </mesh>
      </group>

      {/* cactus */}
      <group ref={body} position={[0, 0.85, 0]}>
        <mesh geometry={geos.bodyG} material={green} position={[0, 1.05, 0]} castShadow />
        <instancedMesh ref={spinesRef} args={[geos.spine, undefined, spineMatrices.length]} position={[0, 1.05, 0]}>
          <meshStandardMaterial color="#efe6cf" roughness={0.6} />
        </instancedMesh>

        <group ref={armL} position={[-0.36, 0.9, 0]}>
          <mesh geometry={geos.armH} material={greenDark} position={[-0.22, 0, 0]} />
          <mesh geometry={geos.armV} material={green} position={[-0.45, 0.4, 0]} castShadow />
          <group ref={flowerL} scale={0.0001}>
            <Blossom position={[-0.45, 0.55, 0.19]} rotation={[1.1, 0, 0.3]} size={0.8} />
          </group>
          <group position={[-0.45, 0.98, 0]}>
            <Flame seed={1.7} scale={0.55} intensity={flameI} hot={hot} />
          </group>
        </group>
        <group ref={armR} position={[0.36, 0.7, 0]}>
          <mesh geometry={geos.armH} material={greenDark} position={[0.22, 0, 0]} />
          <mesh geometry={geos.armV} material={green} position={[0.45, 0.4, 0]} castShadow />
          <group ref={flowerR} scale={0.0001}>
            <Blossom position={[0.45, 0.5, 0.19]} rotation={[1.1, 0, -0.3]} size={0.8} />
          </group>
          <group position={[0.45, 0.98, 0]}>
            <Flame seed={3.1} scale={0.55} intensity={flameI} hot={hot} />
          </group>
        </group>

        {/* face */}
        <group position={[0, 1.15, 0.38]}>
          <group ref={eyes} position={[0, 0.6, 0.02]} scale={0.001}>
            {[-0.13, 0.13].map((x) => (
              <mesh key={x} position={[x, 0, 0]}>
                <sphereGeometry args={[0.065, 20, 16]} />
                <meshStandardMaterial color="#fffaf0" roughness={0.3} />
              </mesh>
            ))}
            <group ref={pupils}>
              {[-0.13, 0.13].map((x) => (
                <mesh key={x} position={[x, 0, 0.055]}>
                  <sphereGeometry args={[0.03, 16, 12]} />
                  <meshStandardMaterial color="#0b0a09" />
                </mesh>
              ))}
            </group>
          </group>
          <group ref={shades} position={[0, 0.62, 0.07]}>
            {[-0.16, 0.16].map((x) => (
              <group key={x} position={[x, 0, 0]} rotation={[0, x * 1.4, 0]}>
                <RoundedBox args={[0.3, 0.19, 0.05]} radius={0.045} smoothness={3}>
                  <meshPhysicalMaterial color="#060606" roughness={0.12} metalness={0.6} clearcoat={1} />
                </RoundedBox>
                <mesh position={[0.02, -0.035, 0.027]} rotation={[0, 0, -0.12]}>
                  <planeGeometry args={[0.2, 0.06]} />
                  <meshBasicMaterial color="#ff8a2b" transparent opacity={0.9} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 0.04, 0]}>
              <boxGeometry args={[0.08, 0.03, 0.03]} />
              <meshStandardMaterial color="#0b0a09" metalness={0.6} roughness={0.3} />
            </mesh>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.33, 0.04, -0.14]} rotation={[0, s * 1.35, 0]}>
                <boxGeometry args={[0.3, 0.02, 0.02]} />
                <meshStandardMaterial color="#0b0a09" />
              </mesh>
            ))}
          </group>
          <mesh ref={mouth} position={[0, 0.38, 0.03]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.09, 0.014, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#173d1f" roughness={0.8} />
          </mesh>
        </group>

        {/* blossoms on the head (after three waterings) */}
        <group ref={flowerHead} scale={0.0001}>
          <Blossom position={[-0.26, 2.08, 0.2]} rotation={[0.5, 0, 0.6]} />
          <Blossom position={[0.27, 2.06, 0.18]} rotation={[0.5, 0, -0.6]} />
          <Blossom position={[0.05, 2.16, 0.3]} rotation={[0.9, 0, 0]} size={0.85} />
        </group>

        {/* cowboy hat */}
        <group ref={hat} position={[0, 3.7, 0]} visible={false}>
          <CowboyHat />
        </group>

        {/* crown flame */}
        <group ref={crown} position={[0, 2.38, 0]}>
          <Flame seed={0.3} scale={1} intensity={flameI} hot={hot} />
        </group>
      </group>

      {/* watering can */}
      <group ref={can} position={[1.45, 3.75, 0.5]} visible={false}>
        <WateringCan spoutRef={spout} />
      </group>
      <WaterFx pouring={pouring} spout={spout} />

      <pointLight ref={light} position={[0, 3.2, 0.6]} color="#ff8a3a" distance={9} decay={1.6} />
      <EmberField burst={burst} sources={flameSources} hot={hot} />
    </group>
  );
});

export default Cinder;
