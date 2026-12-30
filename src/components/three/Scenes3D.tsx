"use client";
// The three WebGL scenes. This module is only ever loaded through next/dynamic with ssr:false (see Lazy3D.tsx).
import { useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, OrbitControls, PresentationControls, Sparkles } from "@react-three/drei";
import type * as THREE from "three";
import type { ArtKind } from "@/lib/catalog";
import { Diya, Feather, LadduGopal, ProductModel, type Look3D } from "./Models";
import { Stage } from "./Stage";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Turntable({ speed = 0.25, children }: { speed?: number; children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const still = useMemo(() => reduced(), []);
  useFrame((_, dt) => {
    if (g.current && !still) g.current.rotation.y += dt * speed;
  });
  return <group ref={g}>{children}</group>;
}

function FeatherRing() {
  const g = useRef<THREE.Group>(null);
  const still = useMemo(() => reduced(), []);
  const items = useMemo(() => Array.from({ length: 7 }, (_, i) => ({ a: (i / 7) * Math.PI * 2, y: 0.6 + (i % 3) * 0.7, r: 2.3 + (i % 2) * 0.35 })), []);
  useFrame((_, dt) => {
    if (g.current && !still) g.current.rotation.y -= dt * 0.12;
  });
  return (
    <group ref={g}>
      {items.map((f, i) => (
        <Float key={i} speed={1.4} rotationIntensity={0.8} floatIntensity={0.9}>
          <group position={[Math.cos(f.a) * f.r, f.y, Math.sin(f.a) * f.r]} rotation={[0.3, -f.a, 0.5]}>
            <Feather scale={0.9} />
          </group>
        </Float>
      ))}
    </group>
  );
}

function DiyaArc() {
  const xs = [-1.9, -1.05, 1.05, 1.9];
  return (
    <group position={[0, 0, 0.6]}>
      {xs.map((x) => (
        <group key={x} position={[x, 0, Math.abs(x) > 1.5 ? 0.1 : 0.9]} scale={0.9}>
          <Diya />
        </group>
      ))}
    </group>
  );
}

/** Homepage hero: Laddu Gopal on a lotus, feathers circling, diyas and golden sparkles. Drag to turn. */
export function HeroScene({ look, fallback, label, sparkle }: { look: Look3D; fallback: ReactNode; label: string; sparkle: string }) {
  return (
    <Stage fallback={fallback} label={label} camera={[0, 2.1, 7.6]} fov={34} className="hero3d">
      <group position={[0, -1.35, 0]}>
        <PresentationControls global={false} snap polar={[-0.1, 0.2]} azimuth={[-0.9, 0.9]} speed={1.4}>
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.35} floatingRange={[0, 0.12]}>
            <LadduGopal look={look} />
          </Float>
        </PresentationControls>
        <FeatherRing />
        <DiyaArc />
        <Sparkles count={70} scale={[6, 4, 4]} position={[0, 2, 0]} size={3} speed={0.35} color={sparkle} />
      </group>
    </Stage>
  );
}

/** Product page: orbit any product. */
export function ViewerScene({ kind, colors, fallback, label }: { kind: ArtKind; colors: [string, string]; fallback: ReactNode; label: string }) {
  return (
    <Stage fallback={fallback} label={label} camera={[0, 1.6, 6]} fov={36} className="viewer3d">
      <group position={[0, -1.25, 0]}>
        <Turntable speed={0.35}>
          <ProductModel kind={kind} colors={colors} />
        </Turntable>
        <Sparkles count={24} scale={[4, 3, 3]} position={[0, 1.6, 0]} size={2} speed={0.3} color="#ffd166" />
      </group>
      <OrbitControls enablePan={false} minDistance={3.2} maxDistance={9} minPolarAngle={0.5} maxPolarAngle={1.6} target={[0, 0, 0]} />
    </Stage>
  );
}

/** Sajao studio: the configured Laddu Gopal, free to orbit. */
export function SajaoScene({ look, fallback, label }: { look: Look3D; fallback: ReactNode; label: string }) {
  return (
    <Stage fallback={fallback} label={label} camera={[0, 1.3, 8.2]} fov={34} className="sajao3d">
      <group position={[0, -1.35, 0]}>
        <Turntable speed={0.18}>
          <LadduGopal look={look} />
        </Turntable>
        <DiyaArc />
        <Sparkles count={40} scale={[5, 3.5, 3]} position={[0, 2, 0]} size={2.4} speed={0.3} color="#ffd166" />
      </group>
      <OrbitControls enablePan={false} minDistance={3.4} maxDistance={9} minPolarAngle={0.6} maxPolarAngle={1.65} />
    </Stage>
  );
}
