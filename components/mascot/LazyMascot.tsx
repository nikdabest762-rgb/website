"use client";

import dynamic from "next/dynamic";
import { Component, type ComponentProps, type ReactNode } from "react";
import { CactusMark } from "../ui/Logo";

function Fallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <CactusMark className="h-1/2 w-1/2 opacity-90 drop-shadow-[0_0_40px_rgba(255,106,31,.45)]" />
    </div>
  );
}

/** If WebGL is unavailable or the 3D scene fails, show the vector mascot instead. */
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
