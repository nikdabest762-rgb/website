"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import FireplaceVisual from "../visuals/FireplaceVisual";

function Fallback() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-white/10 bg-coal">
      <FireplaceVisual variant="linear" lite className="h-full w-full" />
    </div>
  );
}

/** If WebGL is unavailable or the scene fails, show the illustrated fireplace instead. */
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

// Try once more if the download drops (weak phone signal) before settling for the flat picture.
const load = () =>
  import("./FireplaceExplorer").catch(() => new Promise((r) => setTimeout(r, 1500)).then(() => import("./FireplaceExplorer")));

const FireplaceExplorer = dynamic(load, { ssr: false, loading: Fallback });

export default function LazyFireplace({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Boundary>
        <FireplaceExplorer className="h-full w-full" />
      </Boundary>
    </div>
  );
}
