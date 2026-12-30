import type { ArtKind } from "@/lib/catalog";

const SHYAM = "#33468f";
const SHYAM_D = "#24336e";

/** Flat illustrations for products. Stand-ins until real photos arrive. */
export function ProductArt({ kind, colors: [a, b], className }: { kind: ArtKind; colors: [string, string]; className?: string }) {
  const p = { viewBox: "0 0 100 100", className, "aria-hidden": true } as const;
  switch (kind) {
    case "poshak":
      return (
        <svg {...p}>
          <path d="M38 22 Q50 17 62 22 L70 30 L80 38 L74 46 L66 40 L76 82 Q50 90 24 82 L34 40 L26 46 L20 38 L30 30 Z" fill={a} />
          <path d="M24 82 Q50 90 76 82" stroke={b} strokeWidth="5" fill="none" />
          <path d="M28 76 Q50 83 72 76" stroke="#f6d365" strokeWidth="1.6" strokeDasharray="2 3" fill="none" />
          <path d="M50 24 V80" stroke={b} strokeWidth="2.2" strokeDasharray="1 4" strokeLinecap="round" />
          {[[40, 50], [60, 50], [44, 64], [56, 64]].map(([x, y]) => <circle key={x + "" + y} cx={x} cy={y} r="2.2" fill="#f6d365" />)}
          <path d="M42 22 Q50 30 58 22" stroke={b} strokeWidth="3" fill="none" />
        </svg>
      );
    case "mukut":
      return (
        <svg {...p}>
          <path d="M58 40 Q64 18 70 8" stroke="#2e7d32" strokeWidth="2" fill="none" />
          <ellipse cx="70" cy="14" rx="9" ry="13" fill="#1b7f5c" transform="rotate(25 70 14)" />
          <ellipse cx="70" cy="14" rx="5" ry="7.5" fill={b} transform="rotate(25 70 14)" />
          <circle cx="71" cy="13" r="3" fill="#123b8a" />
          <path d="M22 78 L26 44 L38 58 L50 34 L62 58 L74 44 L78 78 Z" fill={a} />
          <rect x="20" y="74" width="60" height="10" rx="3" fill={a} stroke="#9a6b12" strokeWidth="1.5" />
          {[30, 42, 58, 70].map((x) => <circle key={x} cx={x} cy="79" r="2.4" fill="#c0392b" />)}
          <circle cx="50" cy="58" r="5" fill={b} stroke="#fff6" strokeWidth="1.5" />
        </svg>
      );
    case "bansuri":
      return (
        <svg {...p}>
          <path d="M14 76 L86 24" stroke={a} strokeWidth="8" strokeLinecap="round" />
          {[0.3, 0.4, 0.5, 0.6].map((t) => <circle key={t} cx={14 + 72 * t} cy={76 - 52 * t} r="1.8" fill="#3b2410" />)}
          {[0.12, 0.8].map((t) => <path key={t} d={`M${14 + 72 * t - 3} ${76 - 52 * t - 4} l6 8`} stroke={b} strokeWidth="3" />)}
          <path d="M30 66 Q28 80 34 90 M30 66 Q36 78 40 86" stroke="#c0392b" strokeWidth="2" fill="none" />
          <circle cx="30" cy="66" r="3" fill={b} />
        </svg>
      );
    case "mala":
      return (
        <svg {...p}>
          {Array.from({ length: 22 }, (_, i) => {
            const t = (i / 22) * Math.PI * 2;
            return <circle key={i} cx={50 + 30 * Math.cos(t)} cy={46 + 34 * Math.sin(t)} r={i % 3 ? 3.4 : 4.6} fill={i % 3 ? a : b} />;
          })}
          <path d="M50 80 l-5 12 h10 Z" fill={b} />
        </svg>
      );
    case "matki":
      return (
        <svg {...p}>
          <path d="M36 8 L30 34 M64 8 L70 34 M50 4 V30" stroke="#8a6a3a" strokeWidth="1.6" />
          <ellipse cx="50" cy="62" rx="30" ry="28" fill={a} />
          <path d="M28 56 Q50 66 72 56" stroke="#7a3412" strokeWidth="2" fill="none" />
          <rect x="36" y="30" width="28" height="9" rx="3" fill="#8f3f18" />
          <ellipse cx="50" cy="31" rx="14" ry="5" fill={b} />
          <path d="M40 30 Q44 22 50 26 Q56 21 60 30" fill={b} />
          <circle cx="40" cy="70" r="2" fill="#f6d365" /><circle cx="50" cy="74" r="2" fill="#f6d365" /><circle cx="60" cy="70" r="2" fill="#f6d365" />
        </svg>
      );
    case "jhula":
      return (
        <svg {...p}>
          <path d="M14 10 H86" stroke="#7a4b12" strokeWidth="5" strokeLinecap="round" />
          <path d="M28 12 V62 M72 12 V62" stroke={a} strokeWidth="2.5" />
          {[20, 30, 40, 50].map((y) => <circle key={y} cx="28" cy={y} r="2.6" fill={b} />)}
          {[20, 30, 40, 50].map((y) => <circle key={y} cx="72" cy={y} r="2.6" fill={b} />)}
          <path d="M20 62 H80 L74 76 H26 Z" fill={a} />
          <path d="M26 76 Q50 86 74 76" stroke={b} strokeWidth="3" fill="none" />
          <path d="M28 62 Q50 50 72 62" fill="#c0392b" opacity=".8" />
        </svg>
      );
    case "murti":
      return (
        <svg {...p}>
          <defs>
            <linearGradient id="brass" x1="0" x2="1">
              <stop offset="0" stopColor="#f3d27a" /><stop offset="1" stopColor={a} />
            </linearGradient>
          </defs>
          <ellipse cx="50" cy="88" rx="34" ry="7" fill={b} opacity=".5" />
          <ellipse cx="50" cy="78" rx="28" ry="11" fill="url(#brass)" />
          <path d="M34 76 Q38 50 50 48 Q62 50 66 76 Z" fill="url(#brass)" />
          <circle cx="50" cy="34" r="15" fill="url(#brass)" />
          <circle cx="32" cy="62" r="5" fill="url(#brass)" />
          <circle cx="68" cy="60" r="5" fill="url(#brass)" />
          <circle cx="68" cy="60" r="3" fill="#fff4cf" />
          <path d="M44 33 q3 -3 6 0 M50 33 q3 -3 6 0" stroke={b} strokeWidth="1.4" fill="none" />
        </svg>
      );
    case "thali":
      return (
        <svg {...p}>
          <circle cx="50" cy="54" r="38" fill={a} />
          <circle cx="50" cy="54" r="31" fill="none" stroke="#9a6b12" strokeWidth="1.4" strokeDasharray="2 3" />
          <path d="M38 50 Q50 60 62 50 L58 46 H42Z" fill="#8f3f18" />
          <path d="M50 46 Q44 36 50 26 Q56 36 50 46" fill="#ff9f1c" />
          <circle cx="30" cy="66" r="6" fill="#fff" /><circle cx="30" cy="66" r="4" fill={b} />
          <circle cx="47" cy="74" r="6" fill="#fff" /><circle cx="47" cy="74" r="4" fill="#f2b705" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={62 + (i % 2) * 7} cy={64 + Math.floor(i / 2) * 7} r="3" fill="#e86a92" />)}
        </svg>
      );
    case "pichwai":
      return (
        <svg {...p}>
          <rect x="8" y="8" width="84" height="84" fill="#6d3b1a" />
          <rect x="13" y="13" width="74" height="74" fill={a} />
          <rect x="13" y="13" width="74" height="74" fill="none" stroke="#e0a526" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="70" cy="28" r="7" fill="#fff4d6" />
          <ellipse cx="44" cy="58" rx="16" ry="9" fill="#f6efe4" />
          <circle cx="28" cy="52" r="6" fill="#f6efe4" />
          <path d="M24 46 l-3 -5 M31 46 l3 -5" stroke="#f6efe4" strokeWidth="2" />
          <path d="M34 66 v9 M54 66 v9" stroke="#f6efe4" strokeWidth="3" />
          {[22, 38, 54, 70].map((x) => <ellipse key={x} cx={x} cy="82" rx="6" ry="3.5" fill={b} />)}
        </svg>
      );
    case "singhasan":
      return (
        <svg {...p}>
          <path d="M22 30 Q50 6 78 30 V52 H22Z" fill={a} />
          <path d="M28 32 Q50 14 72 32 V50 H28Z" fill={b} opacity=".85" />
          <rect x="18" y="50" width="64" height="12" rx="3" fill={a} />
          <rect x="24" y="62" width="52" height="10" rx="2" fill="#c0392b" />
          <path d="M24 72 V86 M76 72 V86" stroke={a} strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="22" r="4" fill="#f6d365" />
        </svg>
      );
    case "bell":
      return (
        <svg {...p}>
          <path d="M50 10 Q58 14 56 22 L44 22 Q42 14 50 10Z" fill={b} />
          <rect x="47" y="22" width="6" height="12" fill={a} />
          <path d="M30 76 Q30 40 50 34 Q70 40 70 76Z" fill={a} />
          <rect x="24" y="74" width="52" height="7" rx="3" fill={b} />
          <circle cx="50" cy="86" r="5" fill={b} />
        </svg>
      );
    case "lota":
      return (
        <svg {...p}>
          <path d="M36 24 H64 L60 34 Q80 44 76 64 Q72 86 50 86 Q28 86 24 64 Q20 44 40 34Z" fill={a} />
          <ellipse cx="50" cy="24" rx="16" ry="4" fill={b} />
          <path d="M28 56 Q50 64 72 56" stroke={b} strokeWidth="2" fill="none" />
        </svg>
      );
    case "diya":
      return (
        <svg {...p}>
          <path d="M50 26 Q42 40 50 52 Q58 40 50 26" fill={b} />
          <path d="M18 56 Q50 54 82 56 Q78 76 50 78 Q22 76 18 56Z" fill={a} />
          <path d="M18 56 Q50 64 82 56" stroke="#9a6b12" strokeWidth="2" fill="none" />
          <path d="M40 78 H60 L64 86 H36Z" fill={a} />
        </svg>
      );
    case "tee":
      return (
        <svg {...p}>
          <path d="M34 14 Q50 22 66 14 L88 28 L80 42 L72 38 V88 H28 V38 L20 42 L12 28 Z" fill={a} stroke="#d9cbb6" strokeWidth="1.2" />
          <text x="50" y="62" textAnchor="middle" fontSize="15" fill={b} fontFamily="var(--font-head), serif">राधे राधे</text>
          <path d="M44 68 Q50 74 56 68" stroke="#e0a526" strokeWidth="1.6" fill="none" />
        </svg>
      );
  }
}

export type Look = {
  poshak: [string, string];
  mukut: [string, string];
  mala: boolean;
  bansuri: boolean;
  makhan?: boolean;
  prop?: { kind: ArtKind; colors: [string, string] };
};

/** Stylised Laddu Gopal in a flat Pichwai manner. Figure box viewBox 0 0 300 340. */
export function KanhaFigure({ look, className }: { look: Look; className?: string }) {
  const [pa, pb] = look.poshak;
  const [ma, mb] = look.mukut;
  return (
    <svg viewBox="0 0 300 340" className={className} role="img" aria-label="Laddu Gopal">
      <defs>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#fff3c4" stopOpacity=".95" />
          <stop offset=".6" stopColor="#ffd27a" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4258a8" /><stop offset="1" stopColor={SHYAM_D} />
        </linearGradient>
      </defs>
      <circle cx="150" cy="130" r="120" fill="url(#halo)" className="halo" />
      {/* lotus seat */}
      {[-90, -54, -18, 18, 54, 90].map((dx) => (
        <path key={dx} d={`M${150 + dx} 316 q-20 -26 0 -40 q20 14 0 40Z`} fill="#f4a3bd" stroke="#d76c94" strokeWidth="1.5" />
      ))}
      <ellipse cx="150" cy="318" rx="118" ry="14" fill="#d76c94" />
      {/* seated legs */}
      <ellipse cx="150" cy="288" rx="86" ry="27" fill="url(#skin)" />
      <circle cx="78" cy="292" r="14" fill={SHYAM} /><circle cx="222" cy="292" r="14" fill={SHYAM} />
      <path d="M70 296 q8 6 16 0 M214 296 q8 6 16 0" stroke="#e0a526" strokeWidth="3" fill="none" />
      {/* poshak */}
      <path d="M108 158 Q150 146 192 158 L234 284 Q150 308 66 284 Z" fill={pa} />
      <path d="M66 284 Q150 308 234 284" stroke={pb} strokeWidth="11" fill="none" />
      <path d="M72 274 Q150 297 228 274" stroke="#f6d365" strokeWidth="2.5" strokeDasharray="3 5" fill="none" />
      <path d="M150 162 V290" stroke={pb} strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
      {[[118, 220], [182, 220], [130, 252], [170, 252], [104, 250], [196, 250]].map(([x, y]) => (
        <g key={x + "-" + y}><circle cx={x} cy={y} r="4" fill="#f6d365" /><circle cx={x} cy={y} r="1.6" fill={pb} /></g>
      ))}
      <path d="M118 160 Q150 182 182 160" stroke={pb} strokeWidth="6" fill="none" />
      {/* arms */}
      <path d="M116 172 Q92 196 92 224" stroke="url(#skin)" strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M184 172 Q208 192 204 214" stroke="url(#skin)" strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M100 190 l14 8 M196 186 l-14 8" stroke="#e0a526" strokeWidth="5" strokeLinecap="round" />
      <circle cx="92" cy="228" r="13" fill={SHYAM} />
      {look.makhan ? (
        <g><circle cx="92" cy="218" r="11" fill="#fffaf0" /><path d="M84 214 q8 -8 16 0" stroke="#f3e3c3" strokeWidth="2" fill="none" /></g>
      ) : (
        <circle cx="92" cy="220" r="9" fill="#f2b705" stroke="#d48806" strokeWidth="1.5" />
      )}
      {/* bansuri behind right hand */}
      {look.bansuri && (
        <g>
          <path d="M176 214 L284 174" stroke="#b07d3c" strokeWidth="9" strokeLinecap="round" />
          {[0.45, 0.55, 0.65, 0.75].map((t) => <circle key={t} cx={176 + 108 * t} cy={214 - 40 * t} r="2" fill="#3b2410" />)}
          <path d="M268 170 l4 11 M190 205 l4 11" stroke="#e0a526" strokeWidth="3" />
          <path d="M200 206 q-4 18 2 30 M200 206 q6 14 10 24" stroke="#c0392b" strokeWidth="2.5" fill="none" />
        </g>
      )}
      <circle cx="204" cy="214" r="13" fill={SHYAM} />
      {/* neck + head */}
      <rect x="138" y="142" width="24" height="20" rx="8" fill={SHYAM_D} />
      <circle cx="150" cy="112" r="47" fill="url(#skin)" />
      <path d="M103 104 Q108 66 150 64 Q192 66 197 104 Q186 84 150 82 Q114 84 103 104Z" fill="#141a33" />
      <circle cx="104" cy="122" r="7" fill={SHYAM} /><circle cx="196" cy="122" r="7" fill={SHYAM} />
      <circle cx="102" cy="134" r="6" fill="#e0a526" /><circle cx="198" cy="134" r="6" fill="#e0a526" />
      {/* face */}
      <path d="M123 98 q12 -7 23 -2 M154 96 q11 -5 23 2" stroke="#0d1226" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M119 114 Q134 101 149 114 Q134 121 119 114Z" fill="#fffaf0" stroke="#0d1226" strokeWidth="2.4" />
      <path d="M151 114 Q166 101 181 114 Q166 121 151 114Z" fill="#fffaf0" stroke="#0d1226" strokeWidth="2.4" />
      <circle cx="137" cy="113" r="4.6" fill="#0d1226" /><circle cx="167" cy="113" r="4.6" fill="#0d1226" />
      <circle cx="138.4" cy="111.6" r="1.3" fill="#fff" /><circle cx="168.4" cy="111.6" r="1.3" fill="#fff" />
      <path d="M144 82 L146.5 98 Q150 102 153.5 98 L156 82" stroke="#fff4d6" strokeWidth="2.6" fill="none" />
      <circle cx="150" cy="94" r="2.2" fill="#d62828" />
      <circle cx="125" cy="130" r="7" fill="#e86a92" opacity=".22" /><circle cx="175" cy="130" r="7" fill="#e86a92" opacity=".22" />
      <path d="M141 134 Q150 142 159 134" stroke="#c0392b" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* mala */}
      {look.mala &&
        Array.from({ length: 15 }, (_, i) => {
          const t = i / 14;
          const x = 116 + 68 * t;
          const y = 160 + 46 * Math.sin(Math.PI * t);
          return <circle key={i} cx={x} cy={y} r={i % 2 ? 4 : 5.5} fill={i % 2 ? "#f6d365" : "#c0392b"} />;
        })}
      {/* mukut + mor pankh */}
      <g className="feather">
        <path d="M162 62 Q170 40 176 20" stroke="#2e7d32" strokeWidth="3" fill="none" />
        <ellipse cx="177" cy="22" rx="12" ry="19" fill="#1b7f5c" transform="rotate(20 177 22)" />
        <ellipse cx="177" cy="22" rx="7.5" ry="11" fill="#2bb3a0" transform="rotate(20 177 22)" />
        <ellipse cx="178" cy="21" rx="4.2" ry="5.6" fill="#123b8a" transform="rotate(20 178 21)" />
      </g>
      <path d="M108 84 L114 54 L130 70 L150 40 L170 70 L186 54 L192 84 Z" fill={ma} stroke="#9a6b12" strokeWidth="2" />
      <rect x="106" y="78" width="88" height="13" rx="5" fill={ma} stroke="#9a6b12" strokeWidth="2" />
      {[120, 135, 165, 180].map((x) => <circle key={x} cx={x} cy="84.5" r="3.2" fill={mb === "#0e7c86" ? "#c0392b" : mb} />)}
      <circle cx="150" cy="68" r="6.5" fill={mb} stroke="#fff8" strokeWidth="1.5" />
      <circle cx="114" cy="54" r="3.5" fill={mb} /><circle cx="186" cy="54" r="3.5" fill={mb} />
      {look.prop && (
        <svg x="0" y="236" width="86" height="86" viewBox="0 0 100 100">
          <ProductArt kind={look.prop.kind} colors={look.prop.colors} />
        </svg>
      )}
    </svg>
  );
}
