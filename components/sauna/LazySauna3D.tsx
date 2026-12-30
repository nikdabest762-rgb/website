"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import SaunaScene from "./SaunaScene";

/** If 3D isn't available, show the drawing instead. */
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <SaunaScene /> : this.props.children;
  }
}

const load = () => import("./Sauna3D").catch(() => new Promise((r) => setTimeout(r, 1500)).then(() => import("./Sauna3D")));
const Sauna3D = dynamic(load, { ssr: false, loading: () => <SaunaScene /> });

export default function LazySauna3D() {
  return <Boundary><Sauna3D /></Boundary>;
}
