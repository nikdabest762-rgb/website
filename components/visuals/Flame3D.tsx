"use client";

/* Shared shader flame and particle helpers for the React Three Fiber scenes. */

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export const FLAME_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`;

// highp matters: phones run mediump at half precision, which breaks the noise and hides the flames.
// Keep smoothstep limits low to high too: reversed limits are undefined in GLSL.
export const FLAME_FRAG = /* glsl */ `
precision highp float;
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
  f = clamp(f * 1.7, 0., 1.) * (1. - smoothstep(mix(.38, .08, y), mix(.5, .22, y), d)) * (1. - smoothstep(.8, 1., uv.y));
  vec3 c = mix(vec3(.6,.06,.0), vec3(1.,.36,.05), smoothstep(.0,.35,f));
  c = mix(c, vec3(1.,.7,.2), smoothstep(.35,.7,f));
  c = mix(c, vec3(1.,.96,.8), smoothstep(.82,1.,f));
  // max heat: a blue-white core climbing up from the base
  vec3 b = mix(vec3(.1,.22,1.), vec3(.35,.65,1.), smoothstep(.0,.5,f));
  b = mix(b, vec3(.92,.97,1.), smoothstep(.7,1.,f));
  float bh = uHot * (1. - smoothstep(.0, .2 + .6*uHot, y));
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

export function useParticles(N: number) {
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

export function pointsMaterial(color: string, size: number, additive: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { uC: { value: new THREE.Color(color) } },
    vertexShader: `attribute float alpha; varying float vA; void main(){ vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = ${size.toFixed(1)} / -mv.z; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float d = length(gl_PointCoord-.5); float a = (1. - smoothstep(.0,.5,d))*vA; gl_FragColor = vec4(uC*${additive ? "a*1.4" : "1."}, a); }`,
  });
}
