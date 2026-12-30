"use client";
// three.js is split into its own chunk and loaded only in the browser, after the page is interactive.
// Until it arrives (or if WebGL is missing), the 2D illustration passed as `fallback` stays on screen,
// so the page never looks empty and the LCP element is plain SVG.
import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import type * as Mod from "./Scenes3D";

type Scenes = typeof Mod;
let loaded: Promise<Scenes> | null = null;
const load = () => (loaded ??= import("./Scenes3D"));

function lazy<P extends { fallback: ReactNode }>(pick: (m: Scenes) => ComponentType<P>) {
  return function Lazy(props: P) {
    const [C, setC] = useState<ComponentType<P> | null>(null);
    useEffect(() => {
      let live = true;
      load().then((m) => live && setC(() => pick(m)));
      return () => {
        live = false;
      };
    }, []);
    if (!C) return <div className="stage3d loading">{props.fallback}</div>;
    return <C {...props} />;
  };
}

export const Hero3D = lazy((m) => m.HeroScene);
export const Viewer3D = lazy((m) => m.ViewerScene);
export const Sajao3D = lazy((m) => m.SajaoScene);
