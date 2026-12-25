import type { CSSProperties, ReactNode } from "react";

/** One flat panel of a CSS 3D scene, centred on its own middle before the transform is applied. */
export default function Face({ w, h, t, c = "", s, children }: { w: number; h: number; t: string; c?: string; s?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={`d3-face ${c}`} style={{ width: w, height: h, left: -w / 2, top: -h / 2, transform: t, ...s }}>
      {children}
    </div>
  );
}
