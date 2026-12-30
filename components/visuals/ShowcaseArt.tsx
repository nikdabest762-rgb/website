import type { ArtKind } from "@/lib/showcase";

const outdoorKinds: ArtKind[] = ["grill-island", "masonry-grill", "pellet-grill", "gas-grill", "barrel", "cube"];

/** Our own drawings of each kind of product. They show the style, not the exact model. */
export default function ShowcaseArt({ kind, id, label, className = "" }: { kind: ArtKind; id: string; label: string; className?: string }) {
  const u = (n: string) => `url(#${id}-${n})`;
  const outdoor = outdoorKinds.includes(kind);

  const Fire = ({ x, y, w, h, r = 5 }: { x: number; y: number; w: number; h: number; r?: number }) => {
    const b = y + h;
    const tongue = (cx: number, fw: number, fh: number, fill: string) => (
      <path d={`M${cx - fw / 2} ${b} C${cx - fw / 2} ${b - fh * 0.5} ${cx - fw * 0.12} ${b - fh * 0.55} ${cx} ${b - fh} C${cx + fw * 0.2} ${b - fh * 0.6} ${cx + fw / 2} ${b - fh * 0.45} ${cx + fw / 2} ${b} Z`} fill={fill} />
    );
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={r} fill="#120704" />
        <rect x={x} y={y} width={w} height={h} rx={r} fill={u("ember")} />
        {tongue(x + w * 0.28, w * 0.34, h * 0.55, "#d8401a")}
        {tongue(x + w * 0.73, w * 0.34, h * 0.6, "#e2551c")}
        {tongue(x + w * 0.5, w * 0.44, h * 0.82, "#ff7a22")}
        {tongue(x + w * 0.5, w * 0.24, h * 0.5, "#ffc861")}
        <rect x={x + w * 0.14} y={b - 9} width={w * 0.72} height="9" rx="4" fill="#4a2b18" />
        <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke="#000" strokeWidth="3" />
      </g>
    );
  };
  const Pipe = ({ x, to, w = 30 }: { x: number; to: number; w?: number }) => (
    <g><rect x={x - w / 2} width={w} height={to} fill={u("pipe")} /><rect x={x - w / 2 - 4} y={to - 12} width={w + 8} height="12" rx="2" fill="#201e1c" /></g>
  );
  const Shadow = ({ w }: { w: number }) => <ellipse cx="240" cy="334" rx={w} ry="10" fill="#000" opacity=".45" />;
  const Handle = ({ x, y }: { x: number; y: number }) => <rect x={x} y={y} width="6" height="28" rx="3" fill="#c27a45" />;
  const Logs = ({ x, y, n, rows }: { x: number; y: number; n: number; rows: number }) => (
    <g>
      {Array.from({ length: rows * n }, (_, i) => {
        const row = Math.floor(i / n);
        return <g key={i}><circle cx={x + (i % n) * 18 + (row % 2) * 6} cy={y - row * 16} r="8.5" fill="#6b4529" /><circle cx={x + (i % n) * 18 + (row % 2) * 6} cy={y - row * 16} r="6" fill="#c99b67" /></g>;
      })}
    </g>
  );
  const Stones = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => {
    const cols = Math.round(w / 17);
    const rows = Math.round(h / 15);
    return (
      <g>
        {Array.from({ length: rows * cols }, (_, i) => {
          const r = Math.floor(i / cols);
          return <ellipse key={i} cx={x + 9 + (i % cols) * (w / cols) + (r % 2) * 4 - 2} cy={y + 8 + r * 15} rx="10" ry="8" fill={["#6c6a67", "#565451", "#7d7a75", "#4a4846"][(i * 7 + r) % 4]} />;
        })}
      </g>
    );
  };

  const draw: Record<ArtKind, () => React.ReactNode> = {
    cookstove: () => (
      <g>
        <Pipe x={150} to={150} /><Shadow w={150} />
        <rect x="104" y="84" width="272" height="34" rx="4" fill={u("iron")} /><rect x="112" y="118" width="256" height="40" fill="#111" />
        <path d="M176 101h40M264 101h40" stroke="#c27a45" strokeWidth="5" strokeLinecap="round" />
        <rect x="96" y="158" width="288" height="164" rx="6" fill={u("iron")} /><rect x="88" y="150" width="304" height="13" rx="4" fill="#0c0b0b" />
        <Fire x={118} y={182} w={96} h={78} />
        <rect x="236" y="182" width="126" height="100" rx="5" fill={u("oven")} stroke="#000" strokeWidth="3" /><path d="M236 250h126" stroke="#1a0c06" strokeWidth="3" />
        <path d="M272 249c-8-27 12-34 27-34s35 7 27 34z" fill="#d18f4a" /><path d="M286 222l5 11M299 220l5 11M312 222l5 11" stroke="#8a4f1e" strokeWidth="3" strokeLinecap="round" />
        <rect x="118" y="276" width="96" height="30" rx="4" fill="#100f0e" /><path d="M150 291h32M262 192h74" stroke="#c27a45" strokeWidth="5" strokeLinecap="round" />
        <path d="M108 322h20v12h-20zM352 322h20v12h-20z" fill="#0c0b0b" />
        <path d="M290 150v-24h54v24z" fill="#b9552b" /><path d="M286 126h62" stroke="#dd7a48" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    "cabin-cooker": () => (
      <g>
        <Pipe x={274} to={96} /><Shadow w={100} />
        <path d="M178 316l-12 18h16l12-18zM302 316l12 18h-16l-12-18z" fill="#0c0b0b" />
        <rect x="168" y="100" width="144" height="92" rx="5" fill={u("iron")} /><rect x="174" y="192" width="132" height="126" rx="5" fill={u("iron")} /><rect x="160" y="92" width="160" height="11" rx="3" fill="#0c0b0b" />
        <path d="M188 176v-30q0-22 22-22h50q22 0 22 22v30z" fill={u("oven")} stroke="#000" strokeWidth="3" /><path d="M206 175v-18q29-14 58 0v18z" fill="#d18f4a" />
        <Fire x={194} y={212} w={92} h={76} r={16} /><circle cx="240" cy="304" r="7" fill="#050505" /><Handle x={294} y={136} /><Handle x={294} y={236} />
        <path d="M186 92v-22q0-12 12-12h24q12 0 12 12v22z" fill="#5c5753" /><path d="M192 58q18-26 36 0" fill="none" stroke="#7a5236" strokeWidth="5" />
      </g>
    ),
    "bench-stove": () => (
      <g>
        <Pipe x={196} to={142} w={36} /><Shadow w={170} />
        <rect x="106" y="138" width="190" height="16" rx="2" fill="#262423" /><rect x="106" y="154" width="190" height="92" fill="#0d0c0c" />
        <Fire x={116} y={156} w={172} h={82} r={2} /><path d="M250 156v82" stroke="#e9dfd2" strokeOpacity=".35" strokeWidth="2" /><path d="M262 156l24 0v82h-24z" fill="#fff" opacity=".08" />
        <rect x="100" y="244" width="204" height="22" fill="#262423" /><path d="M186 255h32" stroke="#6a6561" strokeWidth="4" strokeLinecap="round" />
        <rect x="96" y="266" width="298" height="15" rx="2" fill="#2c2a28" /><path d="M96 281h60v52H96zM376 281h18v52h-18z" fill="#1c1a19" /><Logs x={178} y={322} n={6} rows={2} />
      </g>
    ),
    hanging: () => (
      <g>
        <ellipse cx="240" cy="4" rx="38" ry="9" fill="#1b1a19" /><rect x="228" width="24" height="120" fill={u("pipe")} />
        <path d="M228 112q0 40-54 64h132q-54-24-54-64z" fill={u("iron")} /><circle cx="240" cy="218" r="82" fill={u("iron")} />
        <clipPath id={`${id}-mouth`}><path d="M172 216q68-34 136 0q-6 50-68 50t-68-50z" /></clipPath>
        <g clipPath={u("mouth")}><Fire x={170} y={186} w={140} h={78} r={0} /></g>
        <path d="M172 216q68-34 136 0q-6 50-68 50t-68-50z" fill="none" stroke="#050505" strokeWidth="4" /><ellipse cx="240" cy="334" rx="92" ry="9" fill="#ff7a22" opacity=".18" />
      </g>
    ),
    "cast-stove": () => (
      <g>
        <Pipe x={240} to={126} w={34} /><Shadow w={130} />
        <path d="M134 296q-6 26-18 38h20q10-14 16-38zM346 296q6 26 18 38h-20q-10-14-16-38z" fill="#0c0b0b" />
        <rect x="124" y="140" width="232" height="162" rx="8" fill={u("red")} /><rect x="112" y="124" width="256" height="18" rx="6" fill="#4c1712" />
        <Fire x={146} y={164} w={90} h={98} r={24} /><Fire x={244} y={164} w={90} h={98} r={24} /><Handle x={237} y={200} />
        <rect x="106" y="286" width="268" height="14" rx="5" fill="#4c1712" />
      </g>
    ),
    "gas-stove": () => (
      <g>
        <Shadow w={118} /><path d="M150 292q-4 26-14 42h18q10-18 14-42zM330 292q4 26 14 42h-18q-10-18-14-42z" fill="#0c0b0b" />
        <rect x="140" y="126" width="200" height="172" rx="8" fill={u("iron")} /><rect x="128" y="112" width="224" height="16" rx="6" fill="#0c0b0b" />
        <Fire x={164} y={152} w={152} h={98} r={22} /><path d="M240 152v98" stroke="#0c0b0b" strokeWidth="5" />
        <path d="M176 270h128M176 280h128" stroke="#000" strokeWidth="4" strokeLinecap="round" /><circle cx="326" cy="276" r="4" fill="#ffb347" />
      </g>
    ),
    "gas-insert": () => (
      <g>
        <rect x="58" y="96" width="364" height="238" fill="#5b4a3d" />
        {Array.from({ length: 24 }, (_, i) => <rect key={i} x={62 + (i % 4) * 90 + (Math.floor(i / 4) % 2) * 8} y={100 + Math.floor(i / 4) * 39} width={i % 3 ? 80 : 72} height="33" rx="5" fill={["#756353", "#67574a", "#83705e"][i % 3]} />)}
        <rect x="40" y="76" width="400" height="24" rx="3" fill="#8a5c36" />
        <rect x="112" y="142" width="256" height="192" rx="4" fill={u("iron")} /><Fire x={136} y={166} w={208} h={128} r={3} /><path d="M150 314h180" stroke="#000" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
    "pellet-stove": () => (
      <g>
        <Shadow w={118} /><rect x="146" y="92" width="188" height="238" rx="10" fill={u("iron")} /><rect x="136" y="82" width="208" height="16" rx="5" fill="#0c0b0b" />
        <rect x="164" y="108" width="152" height="24" rx="4" fill="#0e0d0d" /><circle cx="296" cy="120" r="5" fill="#ffb347" /><path d="M180 120h52" stroke="#57514b" strokeWidth="4" strokeLinecap="round" />
        <Fire x={166} y={146} w={148} h={112} r={8} /><path d="M170 276h140M170 288h140M170 300h140" stroke="#000" strokeWidth="5" strokeLinecap="round" />
        <path d="M352 334v-42q0-10 10-10h38q10 0 10 10v42z" fill="#d9cdb8" /><path d="M362 306h38M362 316h26" stroke="#8a5c36" strokeWidth="4" />
      </g>
    ),
    "grill-island": () => (
      <g>
        <Shadow w={200} /><path d="M52 62h20v272H52zM408 62h20v272h-20z" fill="#b9814d" /><path d="M72 128l56-56h20l-76 78zM408 128l-56-56h-20l76 78z" fill="#a06c3d" /><path d="M24 44h432l12 22H12z" fill="#c9905a" /><path d="M24 44h432v-8H24z" fill="#3a3631" />
        <path d="M196 66h88v22l34 26H162l34-26z" fill="#c9c5bf" /><rect x="72" y="222" width="336" height="14" fill="#ddd8d0" /><rect x="76" y="236" width="328" height="98" fill="#1d1c1b" />
        <path d="M172 130v92M308 130v92M172 132h136" stroke="#8d8982" strokeWidth="6" /><circle cx="322" cy="150" r="20" fill="none" stroke="#c9c5bf" strokeWidth="4" /><path d="M322 130v40M302 150h40" stroke="#c9c5bf" strokeWidth="3" />
        <path d="M184 178h112" stroke="#c9c5bf" strokeWidth="5" /><path d="M200 134v42M280 134v42" stroke="#77736d" strokeWidth="2" /><path d="M208 174q16-14 32 0zM246 174q14-12 28 0z" fill="#8c3b22" />
        <Fire x={172} y={194} w={136} h={40} r={2} /><rect x="88" y="250" width="72" height="26" fill="#2b2927" /><rect x="320" y="250" width="72" height="26" fill="#2b2927" /><path d="M112 263h24M344 263h24" stroke="#c9c5bf" strokeWidth="4" strokeLinecap="round" />
        <rect x="176" y="250" width="128" height="78" fill="#0a0a0a" /><Logs x={190} y={318} n={6} rows={4} />
      </g>
    ),
    "masonry-grill": () => (
      <g>
        <Shadow w={118} /><rect x="206" y="20" width="68" height="10" rx="2" fill="#efe8dc" /><path d="M214 30h52v62q4 40 54 66v14H160v-14q50-26 54-66z" fill="#e3dac9" />
        <path d="M160 172h160v52H160z" fill="#8a8781" /><path d="M178 222v-32q0-26 62-26t62 26v32z" fill="#150906" /><Fire x={182} y={184} w={116} h={38} r={2} /><path d="M180 194h120" stroke="#c9c5bf" strokeWidth="4" /><path d="M200 192q14-12 28 0zM240 192q14-12 28 0z" fill="#9c4326" />
        <rect x="136" y="222" width="208" height="14" rx="4" fill="#efe8dc" /><path d="M154 236h172v88H154z" fill="#8a8781" /><path d="M182 324v-42q0-24 58-24t58 24v42z" fill="#0f0a07" /><Logs x={198} y={312} n={5} rows={2} /><rect x="142" y="322" width="196" height="12" rx="3" fill="#cfc6b6" />
      </g>
    ),
    "pellet-grill": () => (
      <g>
        <Shadow w={150} /><path d="M150 236l-24 98M330 236l24 98" stroke="#2b2927" strokeWidth="12" strokeLinecap="round" /><path d="M136 300h210" stroke="#2b2927" strokeWidth="10" /><circle cx="354" cy="322" r="14" fill="#0c0b0b" /><circle cx="354" cy="322" r="5" fill="#77736d" />
        <rect x="136" y="132" width="218" height="112" rx="52" fill={u("iron")} /><path d="M140 194h210" stroke="#000" strokeWidth="3" /><path d="M192 170h106" stroke="#c9c5bf" strokeWidth="7" strokeLinecap="round" /><circle cx="318" cy="166" r="11" fill="#efe8dc" /><path d="M318 166l5-6" stroke="#d8401a" strokeWidth="2" />
        <rect x="84" y="150" width="58" height="92" rx="6" fill="#2b2927" /><rect x="94" y="206" width="38" height="20" rx="3" fill="#ff8a2b" opacity=".85" /><rect x="80" y="142" width="66" height="10" rx="3" fill="#0c0b0b" />
        <rect x="350" y="200" width="70" height="8" rx="2" fill="#8a5c36" /><path d="M340 140v-34h18v40" fill="#1b1a19" /><path d="M349 92q-12-16 0-30t0-30" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
    "gas-grill": () => (
      <g>
        <Shadow w={170} /><path d="M146 184v-26q0-46 46-46h96q46 0 46 46v26z" fill={u("steel")} /><path d="M184 164h112" stroke="#3a3631" strokeWidth="8" strokeLinecap="round" /><circle cx="240" cy="138" r="10" fill="#fff" />
        <rect x="140" y="184" width="200" height="42" fill="#23211f" />{[168, 204, 240, 276, 312].map((x) => <g key={x}><circle cx={x} cy="205" r="10" fill="#c9c5bf" /><path d={`M${x} 205v-8`} stroke="#23211f" strokeWidth="3" /></g>)}
        <rect x="62" y="186" width="78" height="14" rx="3" fill="#c9c5bf" /><rect x="340" y="186" width="78" height="14" rx="3" fill="#c9c5bf" />
        <rect x="148" y="226" width="184" height="96" fill={u("steel")} /><path d="M240 226v96" stroke="#55514c" strokeWidth="3" /><path d="M228 250v44M252 250v44" stroke="#3a3631" strokeWidth="5" strokeLinecap="round" /><circle cx="166" cy="327" r="9" fill="#0c0b0b" /><circle cx="314" cy="327" r="9" fill="#0c0b0b" />
      </g>
    ),
    barrel: () => (
      <g>
        <Shadow w={170} /><path d="M196 62h140q70 26 70 122t-70 122H196z" fill="#1a1918" />{[84, 112, 142, 226, 256, 284].map((y) => <path key={y} d={`M250 ${y}h136`} stroke="#33302d" strokeWidth="2" />)}
        <path d="M120 296h34l12 38h-58zM310 300h42l10 34h-62z" fill="#0c0b0b" /><circle cx="196" cy="184" r="122" fill="#111" /><circle cx="196" cy="184" r="112" fill="#2b2826" />
        {[-80, -56, 56, 80].map((d) => <path key={d} d={`M${196 + d} ${184 - Math.sqrt(12544 - d * d)}V${184 + Math.sqrt(12544 - d * d)}`} stroke="#151413" strokeWidth="3" />)}
        <rect x="160" y="92" width="72" height="188" rx="4" fill={u("warm")} stroke="#0c0b0b" strokeWidth="5" /><path d="M160 208h72M160 240h72" stroke="#7a4a24" strokeWidth="5" /><rect x="166" y="180" width="5" height="34" rx="2" fill="#c27a45" />
      </g>
    ),
    cube: () => (
      <g>
        <Shadow w={170} /><path d="M330 60h20q44 0 60 34v196q-10 26-60 32h-20z" fill="#151413" /><rect x="86" y="58" width="268" height="266" rx="44" fill="#1b1a19" /><rect x="102" y="74" width="236" height="234" rx="32" fill={u("warm")} />
        {[212, 262].map((y) => <rect key={y} x="102" y={y} width="236" height="10" fill="#8a5429" />)}<path d="M102 120h236M102 146h236M102 172h236" stroke="#8a5429" strokeOpacity=".45" strokeWidth="2" />
        <rect x="118" y="222" width="42" height="72" rx="3" fill="#141312" /><Stones x={118} y={206} w={42} h={18} /><path d="M184 74v234M262 74v234" stroke="#1b1a19" strokeWidth="6" /><rect x="250" y="172" width="5" height="44" rx="2" fill="#1b1a19" /><path d="M204 84l40 0-44 130z" fill="#fff" opacity=".1" /><path d="M110 322h38v12h-38zM300 322h38v12h-38z" fill="#0c0b0b" />
      </g>
    ),
    "sauna-stove": () => (
      <g>
        <Pipe x={240} to={104} w={34} /><Shadow w={88} /><rect x="170" y="100" width="140" height="222" rx="10" fill="#1b1a19" /><Stones x={174} y={102} w={132} h={210} />
        <path d="M174 112v204M306 112v204M170 140h140M170 172h140M170 304h140" stroke="#b9b5ae" strokeWidth="3" /><rect x="192" y="196" width="96" height="94" rx="8" fill="#151413" /><Fire x={204} y={208} w={72} h={64} r={6} /><Handle x={280} y={228} /><path d="M176 322h18v12h-18zM286 322h18v12h-18z" fill="#0c0b0b" />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 480 360" role="img" aria-label={label} className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">{outdoor ? <><stop stopColor="#2b3a52" /><stop offset=".55" stopColor="#b8683c" /><stop offset="1" stopColor="#e8a060" /></> : <><stop stopColor="#4a3b2f" /><stop offset="1" stopColor="#2a201a" /></>}</linearGradient>
        <radialGradient id={`${id}-glow`} cx=".5" cy=".62" r=".55"><stop stopColor="#ff8a2b" stopOpacity=".4" /><stop offset="1" stopColor="#ff8a2b" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-ember`} cx=".5" cy="1" r=".9"><stop stopColor="#ff6a1f" stopOpacity=".55" /><stop offset="1" stopColor="#ff6a1f" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-oven`} cx=".5" cy=".9" r=".9"><stop stopColor="#ff9a3c" stopOpacity=".8" /><stop offset="1" stopColor="#3a1709" /></radialGradient>
        <linearGradient id={`${id}-pipe`}><stop stopColor="#0b0b0b" /><stop offset=".4" stopColor="#4d4946" /><stop offset="1" stopColor="#0b0b0b" /></linearGradient>
        <linearGradient id={`${id}-iron`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#403c39" /><stop offset="1" stopColor="#151413" /></linearGradient>
        <linearGradient id={`${id}-red`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8f2c20" /><stop offset="1" stopColor="#511710" /></linearGradient>
        <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#dedad4" /><stop offset="1" stopColor="#8d8982" /></linearGradient>
        <linearGradient id={`${id}-warm`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffd28a" /><stop offset="1" stopColor="#c2753a" /></linearGradient>
      </defs>
      <rect width="480" height="360" fill={u("bg")} />
      {outdoor && <path d="M0 236l70-46h54l30 28 62-54h70l34 40 66-30h40l54 44v116H0z" fill="#7c3f2a" opacity=".65" />}
      <rect y="318" width="480" height="42" fill={outdoor ? "#4c3222" : "#5a3b26"} />
      {!outdoor && <path d="M0 318h480M0 336h480M90 318l-30 42M210 318l-10 42M330 318l12 42M440 318l34 42" stroke="#2a1a10" strokeWidth="2" />}
      <rect width="480" height="360" fill={u("glow")} />
      {draw[kind]()}
    </svg>
  );
}
