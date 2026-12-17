// Outside the venue: the street at night and the folding sandwich board. Used by the title and the close.
import React from 'react';
import {C, FONT, rgba, rnd} from './kit';
import {Defs, Person, Guitar, mix} from './world';

/** The front of the venue at night, full bleed: brick, a door, a lit window, pavement. */
export const Street: React.FC = () => {
  const bricks: React.ReactNode[] = [];
  for (let r = 0; r < 24; r++) for (let i = 0; i < 24; i++) {
    const t = rnd(`b${r}-${i}`);
    bricks.push(<rect key={`${r}-${i}`} x={-40 + i * 92 - (r % 2) * 46} y={r * 37} width={87} height={32} rx={2} fill={`rgb(${Math.round(62 + 22 * t)},${Math.round(38 + 12 * t)},${Math.round(38 + 10 * t)})`} />);
  }
  return (
    <div style={{position: 'absolute', left: -80, top: -80, width: 2080, height: 1240}}>
      <svg width={2080} height={1240}>
        <Defs />
        <defs>
          <linearGradient id="v-pave" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a3d46" /><stop offset="1" stopColor="#23252c" /></linearGradient>
          <radialGradient id="v-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffc873" stopOpacity="0.5" /><stop offset="1" stopColor="#ffc873" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={2080} height={890} fill="#241a1b" />
        {bricks}
        {/* fascia with bulbs */}
        <rect x={0} y={60} width={2080} height={112} fill="#1b2333" /><rect x={0} y={60} width={2080} height={6} fill="#3a4760" /><rect x={0} y={164} width={2080} height={10} fill="#0f141f" />
        {Array.from({length: 27}, (_, i) => <g key={i}><circle cx={26 + i * 78} cy={154} r={22} fill="#ffc873" opacity={0.18} /><circle cx={26 + i * 78} cy={154} r={8} fill="#ffe3ab" /></g>)}
        {/* door */}
        <rect x={196} y={262} width={296} height={630} fill="#15181f" /><rect x={214} y={280} width={260} height={612} fill="#2c4a44" /><rect x={214} y={280} width={260} height={612} fill="url(#w-shadeR)" />
        {[[238, 560, 94, 290], [356, 560, 94, 290]].map(([a, b, c, d], i) => <rect key={i} x={a} y={b} width={c} height={d} rx={4} fill="none" stroke="#1d332f" strokeWidth={7} />)}
        <circle cx={344} cy={420} r={62} fill="#0f141a" stroke="#c9a35c" strokeWidth={8} /><circle cx={344} cy={420} r={54} fill="#ffc873" opacity={0.35} />
        <rect x={436} y={590} width={12} height={84} rx={6} fill="#c9a35c" />
        {/* window with the band inside */}
        <clipPath id="v-win"><rect x={1500} y={286} width={440} height={412} /></clipPath>
        <rect x={1476} y={262} width={488} height={460} fill="#15181f" /><rect x={1500} y={286} width={440} height={412} fill="url(#w-warm)" />
        <g clipPath="url(#v-win)">
          <g style={{filter: 'brightness(0.22) sepia(0.6)'}}>
            <Person x={1610} y={800} s={0.98} c="#6b3b2a" lh={[-100, -236]} rh={[46, -206]} lb={-1} front={<Guitar />} />
            <Person x={1820} y={800} s={0.98} c="#6b3b2a" lh={[-20, -330]} rh={[26, -322]} nod={-6} />
          </g>
          <path d="M1500,286 L1500,400 Q1560,360 1560,286 Z M1940,286 L1940,400 Q1880,360 1880,286 Z" fill="#7c2f33" />
        </g>
        <path d="M1720,286 L1720,698" stroke="#15181f" strokeWidth={10} /><rect x={1462} y={716} width={516} height={20} rx={3} fill="#4a4d57" />
        <ellipse cx={1720} cy={500} rx={480} ry={420} fill="url(#v-glow)" opacity={0.6} />
        {/* pavement */}
        <rect y={890} width={2080} height={350} fill="url(#v-pave)" /><rect y={890} width={2080} height={8} fill="#0f1014" />
        {[940, 1010, 1110].map(y => <rect key={y} y={y} width={2080} height={4} fill="#17181d" />)}
        {Array.from({length: 15}, (_, i) => <path key={i} d={`M${1040 + (i - 7) * 190},898 L${1040 + (i - 7) * 330},1240`} stroke="#17181d" strokeWidth={4} />)}
        <polygon points="1440,900 2000,900 1700,1240 820,1240" fill="#ffc873" opacity={0.12} />
        <ellipse cx={1340} cy={1030} rx={640} ry={130} fill="url(#v-glow)" opacity={0.65} />
      </svg>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(1100px 800px at 55% 50%, transparent 40%, rgba(6,7,12,0.72) 100%)'}} />
    </div>
  );
};

/** The folding sandwich board. (x, y): middle of its feet. open 0..1 unfolds it; turn 0..180 swings it round.
    front/back are painted on its two faces; sub sits on the small lower panel. */
export const SandwichBoard: React.FC<{x: number; y: number; w?: number; h?: number; open?: number; turn?: number; front: React.ReactNode; sub?: React.ReactNode; back?: React.ReactNode; backSub?: React.ReactNode}> = ({x, y, w = 900, h = 660, open = 1, turn = 0, front, sub, back, backSub}) => {
  const face = turn > 90, cs = Math.abs(Math.cos((turn * Math.PI) / 180));
  const low = 108, sk = 10 * Math.sin((turn * Math.PI) / 180);
  const light = mix(0.3, 1, open) * mix(0.62, 1, cs);
  const spread = 74 * open;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h, width: w, height: h}}>
      <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
        <ellipse cx={w / 2} cy={h + 6} rx={(w / 2) * Math.max(0.2, cs) + spread} ry={24} fill="#000" opacity={0.5 * Math.max(0.3, open)} />
        {/* the back leaf, seen past the edges once it's open */}
        <g transform={`translate(${w / 2},${h}) scale(${Math.max(0.03, cs)},${Math.cos((mix(68, 4, open) * Math.PI) / 180) * mix(0.8, 1, open)}) translate(0,${-h})`}>
          <path d={`M${-w / 2 + 30},30 L${-w / 2 + 30 - spread},${h - 34} l26,0 L${-w / 2 + 62},30 Z M${w / 2 - 30},30 L${w / 2 - 30 + spread},${h - 34} l-26,0 L${w / 2 - 62},30 Z`} fill="#4b331d" />
        </g>
      </svg>
      <div style={{position: 'absolute', inset: 0, perspective: 2200, perspectiveOrigin: '50% 20%'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 100%', transform: `rotateX(${mix(68, 4, open)}deg) skewY(${face ? -sk : sk}deg) scaleX(${Math.max(0.02, cs)})`, filter: `brightness(${light})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: 'linear-gradient(90deg,#9a6f41,#b98a54 18%,#8c6338 80%,#6d4b29)', borderRadius: 10, clipPath: `polygon(0 0, 100% 0, 100% 100%, 93% 100%, 93% ${h - 26}px, 7% ${h - 26}px, 7% 100%, 0 100%)`}} />
          <div style={{position: 'absolute', left: 26, right: 26, top: 26, height: h - low - 78, background: 'linear-gradient(160deg,#22252d,#14161b)', borderRadius: 4, boxShadow: 'inset 0 6px 18px rgba(0,0,0,0.7)'}}>{face ? back : front}</div>
          <div style={{position: 'absolute', left: 26, right: 26, top: h - low - 30, height: low - 22, background: 'linear-gradient(160deg,#22252d,#14161b)', borderRadius: 4, boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: '#f0e2bf'}}>{face ? backSub : sub}</div>
          {[60, w - 60].map(hx => <div key={hx} style={{position: 'absolute', left: hx - 26, top: -8, width: 52, height: 26, borderRadius: 5, background: 'linear-gradient(180deg,#b9c0cc,#5c6372)'}} />)}
        </div>
      </div>
    </div>
  );
};
export const paint = {fontFamily: FONT, fontWeight: 800, color: '#f5e7c3', textShadow: `0 2px 0 ${rgba('#000000', 0.5)}`} as const;
