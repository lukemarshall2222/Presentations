// Scenes for section 10: Outro (S10-1, S10-2)
import React from 'react';
import {random} from 'remotion';
import {C, FONT, MONO, rgba, useS, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Draw, Tx, Pipe, Handwheel, Coupling, Stub, Laptop, Led, lerp, clamp01, mix} from '../motifs';

const GREY = '#7d828c';

// S10-1: one pipe run assembled fitting by fitting, a lesson per fitting
export const F32: React.FC = () => {
  const S = useS();
  const RY = 600;
  // the run grows from the left, one stretch per fitting
  const g1 = S.ease('3.28s', 30), g2 = S.ease('10.16s', 24), g3 = S.ease('19.52s', 20), g4 = S.ease('26.24s', 20);
  const runX = 80 + 440 * g1 + 480 * g2 + 440 * g3 + 400 * g4;
  // the coupling: centre top, then into the run as the second fitting
  const mv = S.ease('10.16s', 24);
  const cx = lerp(960, 760, mv), cy = lerp(250, RY + 70, mv);
  const OY = 250 + 150;
  // fitting 1: the handwheel valve
  const v1 = S.ease('5.12s', 14);
  const turn = 720 * S.ease('6.88s', 36);
  // fitting 3: the concealed run
  const pan = S.ease('19.52s', 14, 8);
  // fitting 4: the model in its clamp
  const m4 = S.ease('26.24s', 14, 8);
  const grey = S.ease('27.44s', 18);
  const rc = (c: string) => mix(c, GREY, grey);
  const restTxt = mix(C.text, '#b8bbc2', grey);
  const marker = (x: number, k: string, kind: number) => {
    const o = S.ease(k, 12);
    if (o <= 0) return null;
    return (
      <g opacity={o} transform={`translate(${x},${418 - (1 - o) * 20})`}>
        {kind === 0 ? <g>
          {[-16, 0, 16].map(y => <line key={y} x1={-42} y1={y} x2={42} y2={y} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />)}
          <rect x={-8} y={-28} width={16} height={56} rx={4} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={3} />
        </g> : null}
        {kind === 1 ? <g>
          <Pipe d="M-46,0 L46,0" w={22} />
          <circle cx={0} cy={0} r={13} fill={C.teal} />
        </g> : null}
        {kind === 2 ? <g>
          <Pipe d="M-46,-12 L46,-12" w={20} c={C.lilac} bore={rgba(C.lilac, 0.18)} />
          <Pipe d="M0,-12 L0,22" w={20} c={C.lilac} bore={rgba(C.lilac, 0.18)} />
          <rect x={-16} y={20} width={32} height={14} rx={4} fill={C.slate} />
          <path d="M-16,36 l6,8 l6,-8 l6,8 l6,-8 l6,8" fill="none" stroke={C.gold} strokeWidth={2.5} />
        </g> : null}
      </g>
    );
  };
  return (
    <>
      <H color={C.teal} at={0}>Recap</H>
      <Svg>
        {/* the run */}
        {g1 > 0 ? <Pipe d={`M80,${RY} L${runX},${RY}`} w={30} /> : null}
        {g1 > 0 ? <rect x={66} y={RY - 22} width={16} height={44} rx={4} fill={C.slate} /> : null}

        {/* fitting 1: init, the handwheel valve */}
        {v1 > 0 ? <g opacity={v1} transform={`translate(0,${-(1 - v1) * 50})`}>
          <rect x={240} y={RY - 30} width={80} height={60} rx={10} fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={4} />
          <Handwheel x={280} y={RY - 86} r={36} a={turn} stem={20} c={C.blue} />
        </g> : null}
        {S.on('6.88s') ? <Tx x={350} y={RY - 92} s={30} c={C.gold} a="start" o={S.ease('6.88s', 10)}>× 2</Tx> : null}

        {/* fitting 3: hidden state, the concealed run behind its panel */}
        {pan > 0 ? <g opacity={pan}>
          <rect x={1090} y={RY - 72} width={260} height={144} rx={12} fill={C.panel2} stroke={C.teal} strokeWidth={4} />
          {[-15, 15].map(d => <line key={d} x1={1090} y1={RY + d} x2={1350} y2={RY + d} stroke={rgba(C.slate, 0.8)} strokeWidth={3} strokeDasharray="10 8" />)}
          <text x={1220} y={RY - 30} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontSize={28} fontWeight={700}>static</text>
        </g> : null}
        {marker(1090, '22.16s', 0)}
        {marker(1220, '23.04s', 1)}
        {marker(1350, '24.88s', 2)}

        {/* fitting 4: keep the model, replace the rest */}
        {m4 > 0 ? <g opacity={m4}>
          {/* the rest */}
          <line x1={1640} y1={452} x2={1640} y2={RY - 72} stroke={rc(C.slate)} strokeWidth={4} />
          <line x1={1600} y1={RY + 72} x2={1535} y2={720} stroke={rc(C.slate)} strokeWidth={4} />
          <line x1={1680} y1={RY + 72} x2={1745} y2={720} stroke={rc(C.slate)} strokeWidth={4} />
          <rect x={1555} y={400} width={170} height={52} rx={10} fill={rgba(rc(C.teal), 0.14)} stroke={rc(C.teal)} strokeWidth={4} />
          <text x={1640} y={435} textAnchor="middle" fill={restTxt} fontFamily={FONT} fontSize={24} fontWeight={700}>controller</text>
          <rect x={1460} y={720} width={150} height={52} rx={10} fill={rgba(rc(C.slate), 0.18)} stroke={rc(C.slate)} strokeWidth={4} />
          <text x={1535} y={755} textAnchor="middle" fill={restTxt} fontFamily={FONT} fontSize={24} fontWeight={700}>UI view</text>
          <rect x={1670} y={720} width={150} height={52} rx={10} fill={rgba(rc(C.slate), 0.18)} stroke={rc(C.slate)} strokeWidth={4} />
          <text x={1745} y={755} textAnchor="middle" fill={restTxt} fontFamily={FONT} fontSize={24} fontWeight={700}>DAC view</text>
          {/* the model, clamped */}
          <rect x={1570} y={RY - 46} width={140} height={92} rx={12} fill="#2a3550" stroke={C.blue} strokeWidth={4} />
          <text x={1640} y={RY + 10} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={30} fontWeight={800}>Model</text>
          <rect x={1580} y={RY - 72} width={120} height={20} rx={4} fill={C.slate} />
          <rect x={1580} y={RY + 52} width={120} height={20} rx={4} fill={C.slate} />
          {[1594, 1686].map(x => <g key={x}><circle cx={x} cy={RY - 62} r={4} fill={C.bg} /><circle cx={x} cy={RY + 62} r={4} fill={C.bg} /></g>)}
        </g> : null}

        {/* the coupling, top then in the run */}
        <Coupling x={cx} y={cy} o={S.ease('1.04s', 14)} w={lerp(200, 230, mv)}
          title={mv < 0.5 ? 'one interface' : undefined} names={mv >= 0.5 ? ['Log(sys, level, msg)'] : undefined} ns={mv < 0.5 ? 30 : 26} />
        {/* its pipes, top: serial, LED, RAM */}
        <g opacity={1 - mv}>
          <Stub x={960} y={OY} len={50} o={S.ease('1.04s', 10)} slide={S.ease('2.40s', 8)}>
            <Laptop x={0} y={44} s={0.5} />
            <Tx x={80} y={50} s={26} c={C.text} a="start">serial</Tx>
          </Stub>
          <Stub x={960} y={OY} len={50} o={S.ease('2.40s', 8, 8)} slide={S.ease('2.40s', 8, 18)}>
            <Led x={0} y={4} lit={1} s={1.1} c={C.gold} />
            <Tx x={60} y={30} s={26} c={C.text} a="start">LED</Tx>
          </Stub>
          <Stub x={960} y={OY} len={50} o={S.ease('2.40s', 8, 26)}>
            <rect x={-80} y={0} width={160} height={52} rx={8} fill={rgba(C.lilac, 0.14)} stroke={C.lilac} strokeWidth={4} />
            <Tx x={0} y={36} s={26} c={C.lilac} mono>RAM</Tx>
          </Stub>
        </g>
        {/* its pipe in the run: swaps once */}
        <Stub x={760} y={RY + 70 + 150} len={44} o={S.ease('12.00s', 10)} slide={S.ease('17.52s', 8)}>
          <Led x={0} y={4} lit={1} s={1.1} c={C.gold} />
        </Stub>
        <Stub x={760} y={RY + 70 + 150} len={44} o={S.ease('17.52s', 8, 10)}>
          <rect x={-80} y={0} width={160} height={52} rx={8} fill={rgba(C.lilac, 0.14)} stroke={C.lilac} strokeWidth={4} />
          <Tx x={0} y={36} s={26} c={C.lilac} mono>RAM</Tx>
        </Stub>
      </Svg>
      {/* captions, one per fitting */}
      <Lb at="5.12s" x={40} y={RY + 50} w={480} s={26} c={C.text} center wrap>start every interface with an init</Lb>
      <Lb at="8.96s" x={40} y={RY + 100} w={480} s={26} c={C.dim} center wrap>initializes what it depends on</Lb>
      <Lb at="19.52s" x={1010} y={RY + 92} w={420} s={28} c={C.text} center>hide state with static</Lb>
      <Lb at="20.40s" x={1010} y={RY + 136} w={420} s={26} c={C.dim} center>share it on purpose</Lb>
      <Lb at="22.16s" x={1020} y={476} w={140} s={24} c={C.text} center>structure</Lb>
      <Lb at="23.04s" x={1150} y={476} w={140} s={24} c={C.text} center>singleton</Lb>
      <Lb at="24.88s" x={1280} y={476} w={140} s={24} c={C.text} center>back door</Lb>
      <Lb at="32.88s" x={1440} y={800} w={400} s={28} c={C.text} center wrap>run it in a sandbox, on a PC</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S10-2
type Box = {x: number; y: number; w: number; h: number; c: string; seed: number; dash?: boolean};
/** A hand-drawn rectangle: four seeded strokes, bowed a little; some overshoot their corners by `over`. */
const handRect = ({x, y, w, h, seed}: Box, over: number) => {
  const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py], i) => [px + (random(`${seed}-x${i}`) - 0.5) * 8, py + (random(`${seed}-y${i}`) - 0.5) * 8]);
  let d = '';
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = P[i], [bx, by] = P[(i + 1) % 4];
    const L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L;
    const e = random(`${seed}-o${i}`) > 0.55 ? over * (8 + random(`${seed}-e${i}`) * 10) : 0;
    const bow = (random(`${seed}-b${i}`) - 0.5) * 10;
    const sx = ax - ux * e * 0.5, sy = ay - uy * e * 0.5, ex = bx + ux * e, ey = by + uy * e;
    d += `M${sx},${sy} Q${(ax + bx) / 2 - uy * bow},${(ay + by) / 2 + ux * bow} ${ex},${ey} `;
  }
  return d;
};
const handLine = (x1: number, y1: number, x2: number, y2: number, seed: number, over: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const bow = (random(`${seed}-l`) - 0.5) * 10, e = over * 10;
  return `M${x1 + (random(`${seed}-a`) - 0.5) * 6},${y1 + (random(`${seed}-c`) - 0.5) * 6} Q${(x1 + x2) / 2 - uy * bow},${(y1 + y2) / 2 + ux * bow} ${x2 + ux * e},${y2 + uy * e}`;
};

// S10-2: the phone traced into a riser diagram of what comes in and what goes out
export const F33: React.FC = () => {
  const S = useS();
  const PX = 660, PY = 340, PW = 600, PH = 340;
  const hp = S.ease('37.81s', 20);                 // the hand redraw
  const over = S.ease('39.01s', 10);               // a few strokes overshoot
  const clean = 1 - hp;
  const phone = S.ease('5.68s', 16);
  const detail = phone * (1 - S.ease('29.25s', 14));
  // stubs: [x1, y1, x2, y2, key, inlet?]
  const stubs: [number, number, number, number, string, boolean][] = [
    [480, 430, PX, 430, '15.85s', true], [480, 590, PX, 590, '16.41s', true],
    [PX + PW, 430, 1440, 430, '13.09s', false], [PX + PW, 590, 1440, 590, '13.93s', false],
  ];
  const stubP = S.ease('11.41s', 16);
  const cable = S.ease('18.45s', 14);
  const boxes: (Box & {k: string; t: string; tc?: string})[] = [
    {x: PX, y: PY, w: PW, h: PH, c: C.slate, seed: 1, k: '5.68s', t: ''},
    {x: 520, y: 630, w: 110, h: 50, c: C.lilac, seed: 2, k: '26.05s', t: 'ADC'},
    {x: 690, y: 592, w: 165, h: 46, c: C.teal, seed: 3, k: '29.25s', t: 'audio'},
    {x: 878, y: 592, w: 165, h: 46, c: C.teal, seed: 4, k: '29.25s', t: 'display'},
    {x: 1066, y: 592, w: 165, h: 46, c: C.teal, seed: 5, k: '29.25s', t: 'buttons'},
    {x: 690, y: 484, w: 165, h: 76, c: C.blue, seed: 6, k: '30.61s', t: 'call'},
    {x: 878, y: 484, w: 165, h: 76, c: C.blue, seed: 7, k: '30.61s', t: 'UI'},
    {x: 1066, y: 470, w: 165, h: 104, c: C.blue, seed: 8, k: '35.93s', t: 'contacts list', dash: true},
  ];
  return (
    <>
      <H color={C.gold} at="0.48s">A question worth answering</H>
      <Lb at="7.28s" x={360} y={870} w={1200} s={36} c={C.text} center out="37.65s">Describe the architecture of this phone.</Lb>
      <Svg>
        {/* the phone icon's details: grille, screen, keys (cleared once the diagram starts) */}
        {detail > 0 ? <g opacity={detail}>
          {Array.from({length: 5}, (_, r) => Array.from({length: 5}, (_, c) => {
            const dx = (c - 2) * 22, dy = (r - 2) * 22;
            return dx * dx + dy * dy <= 48 * 48 ? <circle key={`${r}-${c}`} cx={960 + dx} cy={500 + dy} r={5} fill={C.slate} /> : null;
          }))}
          <circle cx={960} cy={500} r={64} fill="none" stroke={C.slate} strokeWidth={3} />
          <rect x={1100} y={420} width={110} height={56} rx={6} fill={rgba(C.blue, 0.12)} stroke={C.slate} strokeWidth={3} />
          {[0, 1, 2].map(c => [0, 1].map(r => <rect key={`${c}${r}`} x={720 + c * 40} y={440 + r * 40} width={30} height={26} rx={5} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={2.5} />))}
          <circle cx={1155} cy={560} r={16} fill={rgba(C.red, 0.15)} stroke={C.red} strokeWidth={3} />
        </g> : null}

        {/* boxes: clean, then redrawn by hand */}
        {boxes.map(b => {
          const o = b.seed === 1 ? phone : S.ease(b.k, 12);
          if (o <= 0) return null;
          const fill = b.seed === 1 ? rgba(C.slate, 0.08) : rgba(b.c, 0.12);
          return (
            <g key={b.seed} opacity={o}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.seed === 1 ? 40 : 8} fill={fill} stroke={b.c} strokeWidth={b.seed === 1 ? 5 : 3.5} strokeDasharray={b.dash ? '10 8' : undefined} opacity={b.seed === 1 ? 1 : 1} strokeOpacity={clean} />
              {hp > 0 ? <Draw d={handRect(b, over)} p={hp} c={b.c} w={b.seed === 1 ? 5 : 3.5} len={2 * (b.w + b.h) + 200} dash={b.dash ? '10 8' : undefined} /> : null}
            </g>
          );
        })}
        {/* inlets and outlets */}
        {stubs.map(([x1, y1, x2, y2, k, inlet], i) => {
          const o = stubP;
          if (o <= 0) return null;
          const lit = S.ease(k, 10);
          const c = mix(C.slate, C.gold, lit);
          const hx = inlet ? x2 : x2, dir = inlet ? 1 : 1; // arrows point right: in on the left, out on the right
          return (
            <g key={i} opacity={o}>
              <line x1={x1} y1={y1} x2={lerp(x1, x2, o)} y2={y2} stroke={c} strokeWidth={6} strokeOpacity={clean} />
              {hp > 0 ? <Draw d={handLine(x1, y1, x2, y2, 20 + i, over)} p={hp} c={c} w={6} len={260} /> : null}
              <path d={`M${hx - 18 * dir},${y2 - 12} L${hx},${y2} L${hx - 18 * dir},${y2 + 12}`} fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" opacity={o} />
            </g>
          );
        })}
        {/* the cable, both ways */}
        {cable > 0 ? <g opacity={cable}>
          <line x1={960} y1={PY + PH} x2={960} y2={lerp(PY + PH, 790, cable)} stroke={C.gold} strokeWidth={6} strokeOpacity={clean} />
          {hp > 0 ? <Draw d={handLine(960, PY + PH, 960, 790, 31, over)} p={hp} c={C.gold} w={6} len={160} /> : null}
        </g> : null}
        {S.on('19.73s') ? <g opacity={S.ease('19.73s', 10)} stroke={C.gold} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M920,770 L920,700 M908,714 L920,700 L932,714" />
          <path d="M1000,700 L1000,770 M988,756 L1000,770 L1012,756" />
        </g> : null}
        {/* reuse: the UI object is marked */}
        {S.on('33.09s') ? <g opacity={S.ease('33.09s', 12)}>
          <rect x={870} y={476} width={181} height={92} rx={12} fill="none" stroke={C.green} strokeWidth={4} />
          <line x1={960} y1={320} x2={960} y2={474} stroke={C.green} strokeWidth={3} strokeDasharray="6 6" />
        </g> : null}
        {/* power button ⇒ software? */}
        {S.on('23.65s') ? <Draw d="M660,430 C740,430 780,470 850,470" p={S.ease('23.65s', 16)} c={C.gold} w={4} len={300} dash="10 8" /> : null}
        {/* the ADC's question mark */}
        {S.on('26.05s') ? <Tx x={496} y={668} s={34} c={C.gold} o={S.ease('26.05s', 10) * (1 - S.ease('28.13s', 10))}>?</Tx> : null}
      </Svg>
      {/* labels */}
      <Lb at="15.85s" x={180} y={414} w={280} s={28} c={C.text} right>buttons</Lb>
      <Lb at="16.41s" x={180} y={574} w={280} s={28} c={C.text} right>microphone</Lb>
      <Lb at="13.09s" x={1460} y={414} s={28} c={C.text}>speaker</Lb>
      <Lb at="13.93s" x={1460} y={574} s={28} c={C.text}>display</Lb>
      <Lb at="11.41s" x={180} y={350} w={280} s={24} c={C.dim} right out="23.65s">in</Lb>
      <Lb at="11.41s" x={1460} y={350} s={24} c={C.dim}>out</Lb>
      <Lb at="18.45s" x={1030} y={714} s={28} c={C.text}>cable</Lb>
      <Lb at="23.65s" x={140} y={350} w={500} s={26} c={C.gold} right>power button ⇒ software?</Lb>
      <Lb at="26.05s" x={526} y={640} w={98} s={26} c={C.text} center>ADC</Lb>
      <Lb at="28.13s" x={90} y={694} w={540} s={24} c={C.dim} right>analog-to-digital converter</Lb>
      <Lb at="29.25s" x={700} y={600} w={145} s={24} c={C.text} center>audio</Lb>
      <Lb at="29.25s" x={888} y={600} w={145} s={24} c={C.text} center>display</Lb>
      <Lb at="29.25s" x={1076} y={600} w={145} s={24} c={C.text} center>buttons</Lb>
      <Lb at="30.61s" x={700} y={504} w={145} s={26} c={C.text} center>call</Lb>
      <Lb at="30.61s" x={888} y={504} w={145} s={26} c={C.text} center>UI</Lb>
      <Lb at="35.93s" x={1076} y={484} w={145} s={24} c={C.text} center>contacts list</Lb>
      <Lb at="35.93s" x={1076} y={524} w={145} s={22} c={C.dim} center it>made up</Lb>
      <Lb at="29.25s" x={700} y={642} s={24} c={C.teal}>drivers</Lb>
      <Lb at="30.61s" x={1040} y={436} w={190} s={24} c={C.blue} right>objects</Lb>
      <Lb at="33.09s" x={760} y={282} w={400} s={28} c={C.green} center>reuse in the next phone</Lb>
      <Illus x={1460} y={860} t="sketch" at="29.25s" />
      <Lb at="41.01s" x={360} y={880} w={1200} s={38} c={C.text} center>the drawing is the answer</Lb>
      <Lb at="41.01s" x={360} y={950} w={1200} s={26} c={C.dim} center d={8}>One Interface, Any Pipe</Lb>
    </>
  );
};
