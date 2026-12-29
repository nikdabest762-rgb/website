"use client";

import dynamic from "next/dynamic";
import { Component, type ComponentProps, type ReactNode } from "react";

function Fallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <img src="/brand/gilly.webp" alt="" className="h-3/4 w-auto object-contain opacity-90" />
    </div>
  );
}

/** If WebGL is unavailable or the 3D scene fails, show a still picture of him instead. */
class Boundary extends Component<{ children: ReactNode; className?: string }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className={this.props.className}>
        <Fallback />
      </div>
    ) : (
      this.props.children
    );
  }
}

const MascotStage = dynamic(() => import("./MascotStage"), { ssr: false, loading: Fallback });

export default function LazyMascot(props: ComponentProps<typeof MascotStage>) {
  return (
    <Boundary className={props.className}>
      <MascotStage {...props} />
    </Boundary>
  );
}
