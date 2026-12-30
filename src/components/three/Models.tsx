"use client";
// Procedural 3D models built from three.js primitives (no GLB downloads, so they load instantly).
// They stand in for scanned/modelled products until real models or photos arrive.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ArtKind } from "@/lib/catalog";

const SHYAM = "#3b4f9e";
const GOLD = "#e0a526";

const v2 = (pts: [number, number][]) => pts.map(([x, y]) => new THREE.Vector2(x, y));

function Gold({ color = GOLD, rough = 0.28 }: { color?: string; rough?: number }) {
  return <meshStandardMaterial color={color} metalness={0.9} roughness={rough} />;
}

function Skin({ brass }: { brass?: boolean }) {
  return brass ? <Gold color="#c8963e" rough={0.32} /> : <meshStandardMaterial color={SHYAM} roughness={0.45} />;
}

export function Lotus({ radius = 1.25, petals = 14, color = "#f4a3bd" }: { radius?: number; petals?: number; color?: string }) {
  const items = useMemo(() => Array.from({ length: petals }, (_, i) => (i / petals) * Math.PI * 2), [petals]);
  return (
    <group>
      {items.map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * radius * 0.82, 0.12, Math.sin(a) * radius * 0.82]} rotation={[0, -a, i % 2 ? 0.55 : 0.85]} scale={[0.42, 0.13, 0.22]} castShadow>
          <sphereGeometry args={[1, 20, 12]} />
          <meshStandardMaterial color={i % 2 ? color : "#f7bfd2"} roughness={0.55} />
        </mesh>
      ))}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[radius * 0.82, radius * 0.9, 0.18, 40]} />
        <Gold />
      </mesh>
    </group>
  );
}

export function Feather({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.012, 0.018, 0.7, 6]} />
        <meshStandardMaterial color="#2e7d32" />
      </mesh>
      <mesh scale={[0.22, 0.34, 0.03]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#2e8b57" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.04, 0.02]} scale={[0.16, 0.21, 0.035]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#d4a017" roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.05, 0.04]} scale={[0.12, 0.15, 0.035]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#1aa59a" roughness={0.25} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.06, 0.06]} scale={[0.065, 0.08, 0.03]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#0f2f7a" roughness={0.2} metalness={0.4} />
      </mesh>
    </group>
  );
}

export function Mukut({ colors: [a, b], feather = true }: { colors: [string, string]; feather?: boolean }) {
  const spikes = [-0.5, -0.25, 0, 0.25, 0.5];
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.44, 0.4, 0.22, 40, 1, true]} />
        <meshStandardMaterial color={a} metalness={a === "#f5f0e6" ? 0.1 : 0.9} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      {spikes.map((x, i) => (
        <mesh key={i} position={[Math.sin(x * 2.2) * 0.42, 0.22 + (i === 2 ? 0.08 : 0), Math.cos(x * 2.2) * 0.42]} rotation={[0.18 * Math.cos(x * 2.2), 0, -0.18 * Math.sin(x * 2.2)]}>
          <coneGeometry args={[0.1, i === 2 ? 0.38 : 0.26, 4]} />
          <meshStandardMaterial color={a} metalness={0.85} roughness={0.3} />
        </mesh>
      ))}
      {[-0.7, -0.35, 0, 0.35, 0.7].map((x, i) => (
        <mesh key={i} position={[Math.sin(x) * 0.445, 0, Math.cos(x) * 0.445]}>
          <sphereGeometry args={[i === 2 ? 0.06 : 0.04, 16, 12]} />
          <meshStandardMaterial color={b === "#0e7c86" && i !== 2 ? "#c0392b" : b} roughness={0.15} metalness={0.2} />
        </mesh>
      ))}
      {feather && (
        <group position={[0.16, 0.62, -0.1]} rotation={[0, 0, -0.32]}>
          <Feather scale={0.95} />
        </group>
      )}
    </group>
  );
}

export function Bansuri({ colors: [a, b] }: { colors: [string, string] }) {
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 1.4, 20]} />
        <meshStandardMaterial color={a} roughness={0.5} />
      </mesh>
      {[-0.1, 0.05, 0.2, 0.35].map((x) => (
        <mesh key={x} position={[x, 0.044, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.014, 0.014, 0.01, 10]} />
          <meshStandardMaterial color="#2b1a0b" />
        </mesh>
      ))}
      {[-0.6, -0.45, 0.6].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.04, 20]} />
          <Gold color={b} />
        </mesh>
      ))}
      <group position={[-0.45, -0.05, 0]}>
        <mesh position={[0, -0.16, 0]}>
          <coneGeometry args={[0.05, 0.26, 10]} />
          <meshStandardMaterial color="#c0392b" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.04, 12, 10]} />
          <Gold />
        </mesh>
      </group>
    </group>
  );
}

export function Mala({ colors: [a, b], rx = 0.5, ry = 0.6, open = false }: { colors: [string, string]; rx?: number; ry?: number; open?: boolean }) {
  const n = 28;
  const beads = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => {
        const t = open ? Math.PI * (0.05 + (0.9 * i) / (n - 1)) : (i / n) * Math.PI * 2;
        return [Math.cos(t) * rx, -Math.sin(t) * ry, 0, i] as const;
      }),
    [rx, ry, open],
  );
  return (
    <group>
      {beads.map(([x, y, z, i]) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[i % 3 ? 0.035 : 0.05, 14, 10]} />
          <meshStandardMaterial color={i % 3 ? a : b} roughness={0.25} metalness={i % 3 ? 0.1 : 0.7} />
        </mesh>
      ))}
    </group>
  );
}

export type Look3D = {
  poshak: [string, string];
  mukut: [string, string];
  mala: boolean;
  bansuri: boolean;
  brass?: boolean;
};

/** Seated Laddu Gopal. Height ~2.7 units, base at y=0. */
export function LadduGopal({ look }: { look: Look3D }) {
  const { brass } = look;
  const frock = useMemo(
    () => new THREE.LatheGeometry(v2([[0.001, 1.42], [0.3, 1.42], [0.36, 1.3], [0.5, 1.0], [0.72, 0.62], [0.95, 0.36], [0.96, 0.3], [0.001, 0.3]]), 48),
    [],
  );
  const [pa, pb] = brass ? ["#c8963e", "#a87a2c"] : look.poshak;
  const hemDots = useMemo(() => Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2), []);
  return (
    <group>
      <Lotus />
      <group position={[0, 0.18, 0]}>
        {/* feet peeking out from under the poshak */}
        {[-0.5, 0.5].map((x) => (
          <mesh key={x} position={[x, 0.2, 0.86]} scale={[1, 0.7, 1.2]} castShadow>
            <sphereGeometry args={[0.16, 20, 14]} />
            <Skin brass={brass} />
          </mesh>
        ))}
        {/* poshak */}
        <mesh geometry={frock} castShadow>
          <meshStandardMaterial color={pa} roughness={brass ? 0.3 : 0.55} metalness={brass ? 0.9 : 0.05} />
        </mesh>
        <mesh position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.95, 0.045, 12, 64]} />
          {brass ? <Gold color="#a87a2c" /> : <meshStandardMaterial color={pb} roughness={0.4} />}
        </mesh>
        {!brass &&
          hemDots.map((a, i) => (
            <mesh key={i} position={[Math.cos(a) * 0.86, 0.48, Math.sin(a) * 0.86]}>
              <sphereGeometry args={[0.028, 10, 8]} />
              <Gold />
            </mesh>
          ))}
        {!brass && (
          <mesh position={[0, 1.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.33, 0.04, 10, 40]} />
            <meshStandardMaterial color={pb} roughness={0.4} />
          </mesh>
        )}
        {/* arms */}
        <mesh position={[-0.52, 1.0, 0.25]} rotation={[0.9, 0, 0.5]} castShadow>
          <capsuleGeometry args={[0.13, 0.42, 8, 16]} />
          <Skin brass={brass} />
        </mesh>
        <mesh position={[0.52, 1.0, 0.25]} rotation={[0.9, 0, -0.5]} castShadow>
          <capsuleGeometry args={[0.13, 0.42, 8, 16]} />
          <Skin brass={brass} />
        </mesh>
        {[-0.68, 0.68].map((x) => (
          <mesh key={x} position={[x, 0.84, 0.5]} castShadow>
            <sphereGeometry args={[0.15, 20, 14]} />
            <Skin brass={brass} />
          </mesh>
        ))}
        <mesh position={[-0.7, 0.98, 0.56]}>
          <sphereGeometry args={[0.12, 20, 14]} />
          <meshStandardMaterial color="#f2b705" roughness={0.6} />
        </mesh>
        {/* head */}
        <group position={[0, 1.88, 0.02]}>
          <mesh castShadow>
            <sphereGeometry args={[0.52, 40, 28]} />
            <Skin brass={brass} />
          </mesh>
          {!brass && (
            <>
              <mesh position={[0, 0.06, -0.02]} rotation={[-0.35, 0, 0]}>
                <sphereGeometry args={[0.535, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
                <meshStandardMaterial color="#141a33" roughness={0.6} />
              </mesh>
              {[-0.17, 0.17].map((x) => (
                <group key={x} position={[x, 0.02, 0.46]} rotation={[0, x * 1.2, 0]}>
                  <mesh scale={[0.13, 0.065, 0.04]}>
                    <sphereGeometry args={[1, 20, 12]} />
                    <meshStandardMaterial color="#fffaf0" roughness={0.2} />
                  </mesh>
                  <mesh position={[0, 0, 0.03]}>
                    <sphereGeometry args={[0.045, 16, 12]} />
                    <meshStandardMaterial color="#0d1226" roughness={0.1} />
                  </mesh>
                  <mesh position={[0.012, 0.014, 0.068]}>
                    <sphereGeometry args={[0.012, 8, 6]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                </group>
              ))}
              <mesh position={[0, 0.24, 0.47]} rotation={[-0.4, 0, 0]}>
                <boxGeometry args={[0.035, 0.16, 0.01]} />
                <meshStandardMaterial color="#fff4d6" />
              </mesh>
              <mesh position={[0, 0.17, 0.5]}>
                <sphereGeometry args={[0.022, 10, 8]} />
                <meshStandardMaterial color="#d62828" />
              </mesh>
              <mesh position={[0, -0.2, 0.47]} rotation={[0.3, 0, Math.PI]}>
                <torusGeometry args={[0.07, 0.016, 8, 20, Math.PI]} />
                <meshStandardMaterial color="#c0392b" />
              </mesh>
              {[-0.53, 0.53].map((x) => (
                <mesh key={x} position={[x, -0.16, 0.05]}>
                  <sphereGeometry args={[0.07, 14, 10]} />
                  <Gold />
                </mesh>
              ))}
            </>
          )}
          <group position={[0, 0.42, -0.02]} rotation={[-0.12, 0, 0]}>
            <Mukut colors={brass ? ["#c8963e", "#a87a2c"] : look.mukut} feather={!brass} />
          </group>
        </group>
        {look.mala && !brass && (
          <group position={[0, 1.34, 0.4]} rotation={[0.35, 0, 0]}>
            <Mala colors={["#c0392b", "#f6d365"]} rx={0.4} ry={0.45} open />
          </group>
        )}
        {look.bansuri && !brass && (
          <group position={[0.42, 0.92, 0.62]} rotation={[0.2, -0.3, 0.42]}>
            <Bansuri colors={["#b07d3c", GOLD]} />
          </group>
        )}
      </group>
    </group>
  );
}

export function Matki({ colors: [a, b] }: { colors: [string, string] }) {
  const g = useMemo(() => new THREE.LatheGeometry(v2([[0.001, 0], [0.4, 0.05], [0.62, 0.35], [0.6, 0.65], [0.38, 0.9], [0.3, 0.98], [0.34, 1.06], [0.001, 1.06]]), 48), []);
  return (
    <group>
      <mesh geometry={g} castShadow>
        <meshStandardMaterial color={a} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.625, 0.02, 8, 48]} />
        <Gold />
      </mesh>
      <mesh position={[0, 1.07, 0]} scale={[1, 0.6, 1]}>
        <sphereGeometry args={[0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={b} roughness={0.9} />
      </mesh>
    </group>
  );
}

export function Diya({ flicker = true }: { flicker?: boolean }) {
  const flame = useRef<THREE.Mesh>(null);
  const g = useMemo(() => new THREE.LatheGeometry(v2([[0.001, 0], [0.18, 0.02], [0.3, 0.12], [0.32, 0.16], [0.001, 0.08]]), 32), []);
  useFrame(({ clock }) => {
    if (flicker && flame.current) {
      const t = clock.elapsedTime * 9;
      flame.current.scale.set(1 + Math.sin(t) * 0.06, 1 + Math.sin(t * 1.7) * 0.14, 1);
    }
  });
  return (
    <group>
      <mesh geometry={g}>
        <meshStandardMaterial color="#b5562a" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={flame} position={[0, 0.27, 0]}>
        <coneGeometry args={[0.06, 0.24, 16]} />
        <meshBasicMaterial color="#ffb703" toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0.4, 0]} color="#ffb347" intensity={0.8} distance={2.2} />
    </group>
  );
}

export function Thali({ colors: [a, b] }: { colors: [string, string] }) {
  return (
    <group>
      <mesh castShadow>
        <cylinderGeometry args={[1, 0.95, 0.06, 64]} />
        <Gold color={a} />
      </mesh>
      <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.8, 0.84, 64]} />
        <meshStandardMaterial color="#9a6b12" />
      </mesh>
      <group position={[0, 0.04, 0]}><Diya /></group>
      {[[-0.5, 0.35, b], [0.5, 0.35, "#f2b705"], [0, -0.55, "#e86a92"]].map(([x, z, c], i) => (
        <group key={i} position={[x as number, 0.05, z as number]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.12, 0.1, 24]} />
            <Gold />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.02, 24]} />
            <meshStandardMaterial color={c as string} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Jhula({ colors: [a, b] }: { colors: [string, string] }) {
  const beads = Array.from({ length: 9 }, (_, i) => i);
  return (
    <group>
      {[-1, 1].map((x) => (
        <mesh key={x} position={[x * 0.9, 1, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.06, 2, 12]} />
          <Gold color={a} />
        </mesh>
      ))}
      <mesh position={[0, 2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 2.1, 12]} />
        <Gold color={a} />
      </mesh>
      {[-0.55, 0.55].map((x) =>
        beads.map((i) => (
          <mesh key={x + "-" + i} position={[x, 1.9 - i * 0.12, 0]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color={i % 2 ? b : "#ffd166"} />
          </mesh>
        )),
      )}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[1.3, 0.08, 0.6]} />
        <Gold color={a} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[1.2, 0.1, 0.5]} />
        <meshStandardMaterial color="#c0392b" roughness={0.8} />
      </mesh>
    </group>
  );
}

/** The product model shown in the 3D viewer, scaled to roughly fit a 2.6-unit box. */
export function ProductModel({ kind, colors }: { kind: ArtKind; colors: [string, string] }) {
  switch (kind) {
    case "poshak":
      return <LadduGopal look={{ poshak: colors, mukut: [GOLD, "#0e7c86"], mala: false, bansuri: false }} />;
    case "murti":
      return <LadduGopal look={{ poshak: colors, mukut: colors, mala: false, bansuri: false, brass: true }} />;
    case "mukut":
      return <group position={[0, 0.9, 0]} scale={1.9}><Mukut colors={colors} /></group>;
    case "bansuri":
      return <group position={[0, 1.2, 0]} scale={1.6} rotation={[0.3, 0.4, 0.25]}><Bansuri colors={colors} /></group>;
    case "mala":
      return <group position={[0, 1.3, 0]} scale={1.6}><Mala colors={colors} rx={0.55} ry={0.6} /></group>;
    case "matki":
      return <group scale={1.6}><Matki colors={colors} /></group>;
    case "thali":
      return <group position={[0, 0.6, 0]} rotation={[0.5, 0, 0]} scale={1.1}><Thali colors={colors} /></group>;
    case "jhula":
      return <group scale={1.1}><Jhula colors={colors} /></group>;
    case "diya":
      return <group position={[0, 0.4, 0]} scale={3.2}><Diya /></group>;
    default:
      return null;
  }
}
