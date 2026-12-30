"use client";
// Shared WebGL stage: pauses rendering when off-screen, caps pixel ratio for mid-range Android,
// and falls back to the 2D illustration if WebGL is unavailable or crashes.
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Stage({
  children,
  fallback,
  camera = [0, 1.6, 6.5],
  fov = 35,
  shadowY = 0,
  className,
  label,
}: {
  children: ReactNode;
  fallback: ReactNode;
  camera?: [number, number, number];
  fov?: number;
  shadowY?: number;
  className?: string;
  label: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ok, setOk] = useState<boolean | null>(null);

  useEffect(() => {
    // WebGL support can only be known in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOk(hasWebGL());
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={"stage3d " + (className ?? "")} role="img" aria-label={label}>
      {ok === false || ok === null ? (
        fallback
      ) : (
        <Boundary fallback={fallback}>
          <Canvas
            shadows
            dpr={[1, 1.75]}
            frameloop={visible ? "always" : "never"}
            camera={{ position: camera, fov }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <hemisphereLight args={["#fff4dc", "#6b3d1f", 0.9]} />
            <directionalLight position={[3, 6, 4]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} color="#fff1d6" />
            <directionalLight position={[-4, 3, -3]} intensity={0.8} color="#9cc8ff" />
            <pointLight position={[0, 2.5, 3]} intensity={1.2} color="#ffd28a" />
            {children}
            <ContactShadows position={[0, shadowY, 0]} opacity={0.45} scale={8} blur={2.6} far={4} />
          </Canvas>
        </Boundary>
      )}
    </div>
  );
}
