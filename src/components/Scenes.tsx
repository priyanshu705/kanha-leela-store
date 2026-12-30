import type { ThemeSlug } from "@/lib/catalog";

/* Illustrated, code-drawn scenes in a flat Pichwai manner.
   Placeholders for the AI video loops: swap each <Scene> for a <video> with the same poster later. */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
// deterministic pseudo-random so server and client render the same
const rnd = (i: number, s = 1) => {
  const x = Math.sin(i * 12.9898 * s + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function Cow({ x, y, s = 1, tone = "#f8f3ea" }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="70" ry="34" fill={tone} />
      <path d="M-50 20 v44 M-30 24 v40 M30 24 v40 M50 20 v44" stroke={tone} strokeWidth="11" strokeLinecap="round" className="legs" />
      <path d="M68 -6 q22 -16 40 -6 q10 18 -6 32 q-18 8 -30 -4Z" fill={tone} />
      <path d="M84 -14 q-2 -18 -14 -24 M100 -12 q6 -18 18 -20" stroke="#e0a526" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="96" cy="2" r="3" fill="#2a1a0e" />
      <path d="M-70 -6 q-22 14 -16 44" stroke={tone} strokeWidth="5" fill="none" className="tail" />
      <circle cx="-10" cy="-6" r="10" fill="#e86a92" opacity=".7" />
      <circle cx="22" cy="6" r="7" fill="#e0a526" opacity=".8" />
      <path d="M66 14 q8 10 18 6" stroke="#c0392b" strokeWidth="4" fill="none" />
      <circle cx="78" cy="26" r="6" fill="#e0a526" />
    </g>
  );
}

function Gopi({ x, y, s = 1, c = "#c0392b" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 70 L0 -10 L26 70 Z" fill={c} />
      <path d="M-26 70 h52" stroke="#e0a526" strokeWidth="5" />
      <circle cx="0" cy="-24" r="14" fill="#a5643a" />
      <path d="M-16 -26 Q0 -48 16 -26 L20 10 Q0 0 -20 10Z" fill="#f6d365" opacity=".9" />
      <ellipse cx="0" cy="-50" rx="16" ry="13" fill="#b5562a" />
      <ellipse cx="0" cy="-60" rx="9" ry="3" fill="#8f3f18" />
      <path d="M-14 0 q-12 -30 4 -44" stroke="#a5643a" strokeWidth="6" fill="none" />
    </g>
  );
}

function Lotus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="10" rx="46" ry="10" fill="#1f5f4a" />
      {[-30, -15, 0, 15, 30].map((r) => (
        <path key={r} d="M0 6 q-12 -24 0 -44 q12 20 0 44Z" fill="#f4a3bd" stroke="#d76c94" strokeWidth="1.5" transform={`rotate(${r} 0 6)`} />
      ))}
    </g>
  );
}

function Stars({ n, h }: { n: number; h: number }) {
  return (
    <g className="twinkle">
      {range(n).map((i) => (
        <circle key={i} cx={rnd(i) * 1600} cy={rnd(i, 2) * h} r={rnd(i, 3) * 2 + 0.6} fill="#fff8e1" opacity={0.4 + rnd(i, 4) * 0.6} style={{ animationDelay: `${-rnd(i, 5) * 4}s` }} />
      ))}
    </g>
  );
}

function MakhanChori() {
  return (
    <>
      <defs>
        <linearGradient id="mc-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffcf8b" /><stop offset="1" stopColor="#f39a55" />
        </linearGradient>
        <linearGradient id="mc-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6d8" stopOpacity=".75" /><stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#mc-wall)" />
      <g data-depth="0.15">
        {/* arched window */}
        <path d="M140 160 h240 v300 h-240 Z M140 160 q120 -110 240 0" fill="#ffe7b0" />
        <path d="M140 460 V180 Q260 70 380 180 V460" fill="none" stroke="#b5562a" strokeWidth="18" />
        <path d="M260 110 V460 M140 310 H380" stroke="#b5562a" strokeWidth="10" />
        <polygon points="140,180 380,180 1500,900 700,900" fill="url(#mc-beam)" className="beam" />
        {/* jaali border */}
        {range(32).map((i) => <circle key={i} cx={30 + i * 50} cy="40" r="10" fill="#e88a3c" />)}
        <rect y="58" width="1600" height="10" fill="#c45f2a" />
      </g>
      {/* hanging chheenka with matki */}
      <g data-depth="0.45">
        {[1010, 1380].map((x, i) => (
          <g key={x} className="sway" style={{ animationDelay: `${-i * 1.6}s`, transformOrigin: `${x}px 60px` }}>
            <path d={`M${x} 60 L${x - 40} 190 M${x} 60 L${x + 40} 190 M${x} 60 V190`} stroke="#8a6a3a" strokeWidth="4" />
            <ellipse cx={x} cy="222" rx="60" ry="54" fill="#b5562a" />
            <path d={`M${x - 54} 206 Q${x} 230 ${x + 54} 206`} stroke="#7a3412" strokeWidth="5" fill="none" />
            <rect x={x - 30} y="158" width="60" height="18" rx="6" fill="#8f3f18" />
            <path d={`M${x - 27} 161 q13 -22 27 -8 q14 -15 27 8Z`} fill="#fffaf0" />
            {[-30, 0, 30].map((d) => <circle key={d} cx={x + d} cy="238" r="4" fill="#f6d365" />)}
          </g>
        ))}
      </g>
      {/* floor + dust motes */}
      <path d="M0 760 Q800 720 1600 760 V900 H0Z" fill="#c56b3c" />
      {[1450, 1530].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={735 - i * 6} rx={40 - i * 6} ry={38 - i * 6} fill={i ? "#d4a017" : "#c8963e"} />
          <rect x={x - 16} y={688 - i * 12} width="32" height="12" rx="4" fill="#9a6b12" />
        </g>
      ))}
      <path d="M0 790 Q800 752 1600 790" stroke="#e88a3c" strokeWidth="6" fill="none" strokeDasharray="22 16" />
      <g className="motes">
        {range(26).map((i) => (
          <circle key={i} cx={700 + rnd(i) * 700} cy={180 + rnd(i, 2) * 560} r={rnd(i, 3) * 3 + 1.5} fill="#fff6d8" style={{ animationDelay: `${-rnd(i, 4) * 9}s` }} />
        ))}
      </g>
    </>
  );
}

function GauCharan() {
  return (
    <>
      <defs>
        <linearGradient id="gc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1a3d" /><stop offset="1" stopColor="#1d3a6e" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#gc-sky)" />
      <Stars n={70} h={420} />
      <circle cx="1340" cy="160" r="70" fill="#fff4d6" />
      <circle cx="1340" cy="160" r="110" fill="#fff4d6" opacity=".08" />
      <g data-depth="0.15">
        {/* kadamba tree */}
        <path d="M130 820 Q150 600 120 420" stroke="#4a2a12" strokeWidth="38" fill="none" />
        {[[120, 330, 170], [0, 420, 120], [250, 400, 130], [130, 230, 110]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#1f5f4a" : "#174a3a"} />
        ))}
        {range(60).map((i) => (
          <circle key={i} cx={-30 + rnd(i) * 320} cy={180 + rnd(i, 2) * 330} r="7" fill="#f2b705" className="twinkle" style={{ animationDelay: `${-rnd(i, 3) * 4}s` }} />
        ))}
      </g>
      <path d="M0 700 Q400 670 800 690 T1600 685 V900 H0Z" fill="#244f3a" />
      {/* walking band: cows and gopis */}
      <g data-depth="0.35" className="walk-band">
        <g className="walk">
          <Cow x={100} y={720} s={0.62} />
          <Gopi x={300} y={690} s={0.74} c="#c0392b" />
          <Cow x={500} y={730} s={0.7} tone="#fff6e8" />
          <Cow x={760} y={720} s={0.58} />
          <Gopi x={940} y={692} s={0.7} c="#e86a92" />
          <Cow x={1140} y={730} s={0.66} tone="#fff6e8" />
          <Gopi x={1360} y={690} s={0.74} c="#ef6c00" />
          <Cow x={1560} y={720} s={0.62} />
          {/* duplicate set so the loop is seamless */}
          <Cow x={1700} y={720} s={0.62} />
          <Gopi x={1900} y={690} s={0.74} c="#c0392b" />
          <Cow x={2100} y={730} s={0.7} tone="#fff6e8" />
          <Cow x={2360} y={720} s={0.58} />
          <Gopi x={2540} y={692} s={0.7} c="#e86a92" />
          <Cow x={2740} y={730} s={0.66} tone="#fff6e8" />
          <Gopi x={2960} y={690} s={0.74} c="#ef6c00" />
          <Cow x={3160} y={720} s={0.62} />
        </g>
      </g>
      {/* lotus pond */}
      <path d="M0 790 Q800 765 1600 790 V900 H0Z" fill="#123d52" />
      <g className="ripple">
        {range(8).map((i) => <path key={i} d={`M${i * 220 - 40} 820 q55 -12 110 0 t110 0`} stroke="#2b7a8c" strokeWidth="4" fill="none" />)}
      </g>
      {[[160, 800, 1], [520, 830, 0.8], [980, 805, 1.1], [1400, 830, 0.9]].map(([x, y, s], i) => (
        <g key={i} className="bob" style={{ animationDelay: `${-i * 1.2}s` }}><Lotus x={x} y={y} s={s} /></g>
      ))}
      <g className="flies">
        {range(18).map((i) => (
          <circle key={i} cx={500 + rnd(i) * 1000} cy={300 + rnd(i, 2) * 380} r="3" fill="#ffe680" style={{ animationDelay: `${-rnd(i, 3) * 6}s` }} />
        ))}
      </g>
    </>
  );
}

function Raas() {
  return (
    <>
      <defs>
        <linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1433" /><stop offset="1" stopColor="#263d7a" />
        </linearGradient>
        <linearGradient id="rs-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b4c8c" /><stop offset="1" stopColor="#0d1d45" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#rs-sky)" />
      <Stars n={110} h={520} />
      <g data-depth="0.1">
        <circle cx="1180" cy="210" r="130" fill="#fffbea" />
        <circle cx="1180" cy="210" r="200" fill="#fffbea" opacity=".07" />
        <circle cx="1180" cy="210" r="280" fill="#fffbea" opacity=".04" />
      </g>
      <g data-depth="0.25">
        {/* ghat temple silhouettes */}
        <path d="M0 560 V430 h80 v-60 l40 -50 l40 50 v60 h120 v-90 l60 -80 l60 80 v90 h100 V560Z" fill="#14245a" />
        <path d="M1280 560 V450 h60 v-70 l50 -60 l50 60 v70 h160 V560Z" fill="#14245a" />
      </g>
      <rect y="560" width="1600" height="340" fill="url(#rs-water)" />
      <path d="M1100 560 q80 160 0 340 h160 q-80 -180 0 -340Z" fill="#fffbea" opacity=".12" />
      <g className="ripple">
        {range(12).map((i) => (
          <path key={i} d={`M${(i % 4) * 420 - 60} ${600 + Math.floor(i / 4) * 90} q70 -14 140 0 t140 0`} stroke="#5b7fc7" strokeWidth="3" fill="none" opacity=".7" />
        ))}
      </g>
      {/* floating diyas */}
      {[[220, 700], [480, 780], [760, 690], [1000, 800], [1300, 720], [1480, 820]].map(([x, y], i) => (
        <g key={i} className="bob" style={{ animationDelay: `${-i * 0.9}s` }}>
          <path d={`M${x - 22} ${y} q22 18 44 0Z`} fill="#c8963e" />
          <path d={`M${x} ${y - 2} q-7 -12 0 -24 q7 12 0 24`} fill="#ffb703" className="flicker" />
          <circle cx={x} cy={y - 10} r="26" fill="#ffb703" opacity=".12" />
        </g>
      ))}
    </>
  );
}

function Utsav() {
  return (
    <>
      <defs>
        <linearGradient id="ut-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9f1c" /><stop offset=".55" stopColor="#e2557a" /><stop offset="1" stopColor="#8e2a6b" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#ut-sky)" />
      <g data-depth="0.15">
        {/* marigold torans */}
        {[0, 1].map((row) => (
          <g key={row}>
            {range(40).map((i) => {
              const x = i * 42;
              const y = 50 + row * 60 + Math.sin((i / 39) * Math.PI * 4) * 22;
              return <circle key={i} cx={x} cy={y} r="13" fill={i % 3 === 0 ? "#ffd166" : "#ff8c1a"} />;
            })}
          </g>
        ))}
        {range(28).map((i) => (
          <path key={i} d={`M${30 + i * 57} 118 q-14 30 0 62 q14 -32 0 -62Z`} fill={i % 2 ? "#2e7d32" : "#3f9a46"} />
        ))}
      </g>
      <g data-depth="0.3">
        {/* jhula frame */}
        <path d="M120 900 V260 M1480 900 V260" stroke="#7a4b12" strokeWidth="26" />
        <path d="M100 260 H1500" stroke="#7a4b12" strokeWidth="30" strokeLinecap="round" />
        {range(26).map((i) => <circle key={i} cx={130 + i * 52} cy="282" r="11" fill={i % 2 ? "#ffd166" : "#e86a92"} />)}
      </g>
      <path d="M0 780 Q800 740 1600 780 V900 H0Z" fill="#6b1f4f" />
      {/* gulal + petals */}
      <g className="petals">
        {range(40).map((i) => (
          <ellipse key={i} cx={rnd(i) * 1600} cy={-20} rx={5 + rnd(i, 2) * 5} ry="3.5" fill={["#ffd166", "#ff4d6d", "#9b5de5", "#00bbf9", "#fff"][i % 5]} style={{ animationDelay: `${-rnd(i, 3) * 12}s`, animationDuration: `${9 + rnd(i, 4) * 7}s` }} />
        ))}
      </g>
    </>
  );
}

export function Scene({ slug }: { slug: ThemeSlug }) {
  return (
    <svg className="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
      {slug === "makhan-chori" && <MakhanChori />}
      {slug === "gau-charan" && <GauCharan />}
      {slug === "raas" && <Raas />}
      {slug === "utsav" && <Utsav />}
    </svg>
  );
}
