"use client";

import { useEffect, useRef, useState } from "react";
import CssFlame from "./CssFlame";

export type FlameMode = "linear" | "wood" | "single";
const MODE: Record<FlameMode, number> = { linear: 0, wood: 1, single: 2 };

/*
 * Procedural flame rendered with a single full-screen fragment shader.
 * Original implementation for Cactus Flame: fractal value-noise advected
 * upward, shaped by a per-mode height profile and mapped to a black-body-ish
 * colour ramp. Rendering pauses while the canvas is off-screen.
 */
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FRAG = `
precision mediump float;
uniform vec2 R; uniform float T; uniform float M; uniform float I;
float h21(vec2 p){ p = fract(p*vec2(233.34,851.73)); p += dot(p,p+23.45); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.55; for(int i=0;i<5;i++){ v+=a*vn(p); p=p*2.07+vec2(3.1,1.7); a*=.5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / R;
  float asp = R.x / R.y;
  float x = uv.x * asp;
  float t = T;
  float warp = fbm(vec2(x*1.6, uv.y*1.2 - t*.55));
  float n  = fbm(vec2(x*2.6 + warp*1.2, uv.y*2.2 - t*1.7));
  float n2 = fbm(vec2(x*7.0 - warp, uv.y*5.0 - t*3.1));
  float base, h;
  if (M < .5) {           // linear burner: a row of tongues
    base = .16;
    h = (.34 + .42*n + .18*sin(x*14. + t*1.3 + n*4.)) ;
    h *= smoothstep(.0,.07,uv.x) * smoothstep(1.,.93,uv.x);
  } else if (M < 1.5) {   // wood / log set: mound shaped
    base = .14;
    h = (.85*exp(-pow((uv.x-.5)*2.4,2.)) + .12) * (.7 + .6*n);
  } else {                // pellet / single: narrow central flame
    base = .1;
    h = .95*exp(-pow((uv.x-.5)*3.6,2.)) * (.75 + .5*n);
  }
  h *= I;
  float y = uv.y - base;
  float f = 1. - y / max(h, .001);
  f += (n2 - .5) * .75 * smoothstep(0., .3, y);
  f *= smoothstep(-.03, .05, y);
  f = clamp(f, 0., 1.);
  vec3 c = mix(vec3(.35,.02,.0), vec3(.95,.25,.03), smoothstep(.0,.35,f));
  c = mix(c, vec3(1.,.62,.18), smoothstep(.35,.7,f));
  c = mix(c, vec3(1.,.93,.72), smoothstep(.78,1.,f));
  float a = smoothstep(.04,.3,f);
  // ember / media bed
  float bed = smoothstep(base+.02, base-.06, uv.y) * smoothstep(0., base*.4, uv.y);
  float glow = fbm(vec2(x*9., t*.6)) ;
  vec3 bedc = mix(vec3(.4,.05,.0), vec3(1.,.45,.08), glow) * bed * (M < .5 ? .55 : 1.);
  bedc *= M < .5 ? smoothstep(.0,.07,uv.x) * smoothstep(1.,.93,uv.x) : smoothstep(.0,.25,uv.x) * smoothstep(1.,.75,uv.x);
  float ba = clamp(length(bedc)*1.2,0.,1.);
  vec3 col = c*a + bedc*(1.-a);
  float alpha = max(a, ba);
  gl_FragColor = vec4(col, alpha);
}`;

export default function FlameGL({
  mode = "linear",
  intensity = 1,
  className = "",
}: {
  mode?: FlameMode;
  intensity?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) {
      setFailed(true);
      return;
    }
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
      return s;
    };
    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    } catch {
      setFailed(true);
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "R");
    const uT = gl.getUniformLocation(prog, "T");
    const uM = gl.getUniformLocation(prog, "M");
    const uI = gl.getUniformLocation(prog, "I");
    gl.uniform1f(uM, MODE[mode]);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let raf = 0;
    let visible = false;
    let curI = intensityRef.current;
    const start = performance.now();

    const resize = () => {
      const w = Math.max(1, Math.round(cv.clientWidth * dpr * 0.75));
      const h = Math.max(1, Math.round(cv.clientHeight * dpr * 0.75));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    const draw = (now: number) => {
      resize();
      curI += (intensityRef.current - curI) * 0.08;
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, reduce ? 4.2 : (now - start) / 1000);
      gl.uniform1f(uI, curI);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) raf = requestAnimationFrame(loop);
      },
      { rootMargin: "100px" },
    );
    io.observe(cv);
    const onLost = (e: Event) => {
      e.preventDefault();
      setFailed(true);
    };
    cv.addEventListener("webglcontextlost", onLost);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cv.removeEventListener("webglcontextlost", onLost);
    };
  }, [mode]);

  if (failed) return <CssFlame mode={mode} className={className} />;
  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
