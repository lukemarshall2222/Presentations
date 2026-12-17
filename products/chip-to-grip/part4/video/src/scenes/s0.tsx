// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {R, L, txt, lerp, clamp01, bump, fk, P, Frame2, Arm, FoldMap, Ar, Dial, mix} from '../motifs';

// ---------------------------------------------------------------- S0-1 Pick up the cup
const head = (x: number, y: number, fx: number, fy: number, c: string = R.hi, s = 14) => {
  const a = Math.atan2(y - fy, x - fx), ux = Math.cos(a), uy = Math.sin(a);
  return <polygon points={`${x},${y} ${x - ux * s * 1.6 - uy * s * 0.8},${y - uy * s * 1.6 + ux * s * 0.8} ${x - ux * s * 1.6 + uy * s * 0.8},${y - uy * s * 1.6 - ux * s * 0.8}`} fill={c} />;
};
const TY = 790; // table top
const TABLE = {x0: 150, x1: 1250};
const ARM = {ox: 430, oy: TY - 26, u: 200};
const A1 = 62, A2 = -80, AL = 1.5;
const CUP = {x: 1000, y: TY - 48};
const LENS: [number, number] = [1046, 378];
const PEG = {x: 1110, top: 600};
const TAGS = [
  {who: 'from the camera', v: '(0.6, 0.4)', c: C.blue},
  {who: 'from the table corner', v: '(1.3, 0.2)', c: R.geo},
  {who: 'from the gripper', v: '(−0.1, 0.5)', c: R.body},
];

const Tag: React.FC<{x: number; y: number; who: string; v: string; c: string; o: number; rot?: number}> = ({x, y, who, v, c, o, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 330, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: 'left center'}}>
    <div style={{borderRadius: 12, border: `3px solid ${c}`, background: rgba(R.paper, 0.08), padding: '8px 18px'}}>
      <div style={{...txt(24, 700, c)}}>{who}</div>
      <div style={{...txt(38, 700, C.text, true)}}>{v}</div>
    </div>
  </div>
);

export const F01: React.FC = () => {
  const S = useS();
  const set = S.ease('0.40s', 18);
  const peg = S.sp('1.76s');
  const q = S.ease('4.00s', 10);
  const {e, h} = fk(AL, AL, A1, A2);
  const E = P(ARM, e[0], e[1]), Hd = P(ARM, h[0], h[1]);
  const grDir = A1 + A2;
  const lines = [S.ease('7.28s', 16), S.ease('12.40s', 16), S.ease('16.48s', 16)];
  const fan = S.ease('19.24s', 22);
  const lineO = 1 - fan;
  const from: [number, number][] = [LENS, [TABLE.x0, TY], Hd];
  const pegHead: [number, number] = [PEG.x, PEG.top];
  // tags: hanging on strings to the right, then fanned round the peg
  const hang = [[1340, 330], [1340, 470], [1340, 610]];
  const fanned = [[1290, 300], [1400, 470], [1290, 640]];
  const tagAt = [S.on('7.28s'), S.on('12.40s'), S.on('16.48s')];
  const tagP = [S.ease('7.28s', 14, 8), S.ease('12.40s', 14, 8), S.ease('16.48s', 14, 8)];
  const tp = (i: number) => [lerp(hang[i][0], fanned[i][0], fan), lerp(hang[i][1], fanned[i][1], fan)];
  const flash = bump(S.lin('10.56s', 16));
  const fill = S.ease('28.76s', 14);
  const pairs = S.ease('25.88s', 18);
  const glyph = [S.ease('5.88s', 14), S.ease('12.40s', 14), S.ease('16.48s', 14)];
  return (
    <>
      <H color={R.read} at="0.20s">Pick up the cup</H>
      <Svg>
        <g opacity={set}>
          {/* table */}
          <rect x={TABLE.x0} y={TY} width={TABLE.x1 - TABLE.x0} height={22} rx={4} fill={rgba(R.grey, 0.22)} stroke={R.grey} strokeWidth={3} />
          <rect x={TABLE.x0 + 40} y={TY + 22} width={20} height={190} fill={rgba(R.grey, 0.18)} stroke={rgba(R.grey, 0.7)} strokeWidth={2} />
          <rect x={TABLE.x1 - 60} y={TY + 22} width={20} height={190} fill={rgba(R.grey, 0.18)} stroke={rgba(R.grey, 0.7)} strokeWidth={2} />
          {/* cup */}
          <path d={`M${CUP.x - 36},${TY - 92} L${CUP.x + 36},${TY - 92} L${CUP.x + 30},${TY} L${CUP.x - 30},${TY} Z`} fill={rgba(R.grey, 0.2)} stroke={R.grey} strokeWidth={4} />
          <path d={`M${CUP.x + 34},${TY - 74} q34,4 30,30 q-4,20 -34,22`} fill="none" stroke={R.grey} strokeWidth={4} />
          {/* camera on its pole */}
          <line x1={1230} y1={TY} x2={1230} y2={312} stroke={R.grey} strokeWidth={7} />
          <line x1={1230} y1={316} x2={1110} y2={316} stroke={R.grey} strokeWidth={7} />
          <g transform={`translate(1080,338) rotate(28)`}>
            <rect x={-46} y={-28} width={92} height={56} rx={9} fill={rgba(R.grey, 0.2)} stroke={R.grey} strokeWidth={4} />
            <rect x={-14} y={28} width={28} height={18} fill={R.grey} />
          </g>
          {/* arm base and arm */}
          <rect x={ARM.ox - 50} y={TY - 26} width={100} height={26} rx={6} fill={rgba(R.body, 0.25)} stroke={R.body} strokeWidth={3} />
          <Arm m={ARM} l1={AL} l2={AL} t1={A1} t2={A2} />
          <path d={`M${Hd[0]},${Hd[1]} l26,-14 M${Hd[0]},${Hd[1]} l26,14`} stroke={R.body} strokeWidth={6} strokeLinecap="round" transform={`rotate(${-grDir} ${Hd[0]} ${Hd[1]})`} />
        </g>
        {/* the survey peg */}
        {S.on('1.76s') ? (
          <g transform={`translate(0 ${-50 * (1 - peg)})`} opacity={Math.min(1, peg * 1.5)}>
            <line x1={PEG.x} y1={TY + 4} x2={PEG.x} y2={PEG.top} stroke={R.hi} strokeWidth={7} strokeLinecap="round" />
            <path d={`M${PEG.x},${PEG.top} L${PEG.x + 96},${PEG.top + 30} L${PEG.x},${PEG.top + 60} Z`} fill={rgba(R.paper, 0.12 + 0.2 * fill)} stroke={R.paper} strokeWidth={3} />
            {q > 0 && fill < 1 ? <L x={PEG.x + 36} y={PEG.top + 42} c={R.read} s={34} o={q * (1 - fill)}>?</L> : null}
            {fill > 0 ? (
              <g opacity={fill} transform={`translate(${PEG.x + 34},${PEG.top + 30}) scale(0.3)`}>
                <path d="M-36,-46 L36,-46 L30,46 L-30,46 Z" fill={rgba(R.grey, 0.3)} stroke={C.text} strokeWidth={10} />
                <path d="M34,-28 q34,4 30,30 q-4,20 -34,22" fill="none" stroke={C.text} strokeWidth={10} />
              </g>
            ) : null}
          </g>
        ) : null}
        {/* three frames */}
        <Frame2 x={LENS[0]} y={LENS[1]} ang={-90} len={90} p={glyph[0]} o={1 + 0.0 * flash} w={5 + 3 * flash} ls={24} />
        <Frame2 x={TABLE.x0} y={TY} ang={0} len={110} p={glyph[1]} ls={24} />
        <Frame2 x={Hd[0]} y={Hd[1]} ang={grDir} len={80} p={glyph[2]} ls={24} />
        {/* sight lines */}
        {lines.map((p, i) => p > 0 && lineO > 0 ? (
          <line key={i} x1={from[i][0]} y1={from[i][1]} x2={lerp(from[i][0], CUP.x, p)} y2={lerp(from[i][1], CUP.y - 40, p)} stroke={TAGS[i].c} strokeWidth={4} strokeDasharray="12 10" opacity={lineO} />
        ) : null)}
        {/* strings from the peg to the tags */}
        {tagAt.map((on, i) => on ? <line key={'s' + i} x1={pegHead[0]} y1={pegHead[1] + 4} x2={tp(i)[0]} y2={tp(i)[1] + 50} stroke={rgba(TAGS[i].c, 0.7)} strokeWidth={2.5} opacity={tagP[i]} /> : null)}
        {/* pairwise translations between the tags */}
        {pairs > 0 ? [[0, 1], [1, 2], [0, 2]].map(([a, b], k) => {
          const A = tp(a), B = tp(b);
          const ax = A[0] + 330, ay = A[1] + 50, bx = B[0] + 330, by = B[1] + 50;
          const bend = k === 2 ? 110 : 50;
          const cx = Math.max(ax, bx) + bend, cy = (ay + by) / 2;
          return <g key={k} opacity={pairs}>
            <path d={`M${ax + 8},${ay} Q${cx},${cy} ${bx + 8},${by}`} fill="none" stroke={R.hi} strokeWidth={4} />
            {head(ax + 8, ay, cx, cy)}{head(bx + 8, by, cx, cy)}
          </g>;
        }) : null}
      </Svg>
      {TAGS.map((t, i) => tagAt[i] ? <Tag key={i} x={tp(i)[0]} y={tp(i)[1]} who={t.who} v={t.v} c={t.c} o={tagP[i]} rot={lerp(0, [-5, 0, 5][i], fan)} /> : null)}
      <In at="20.24s" x={1300} y={820} from="pop">
        <div style={{...txt(30, 700, R.hi), display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{...txt(64, 800, R.hi, true)}}>3</span>sets of numbers, one cup
        </div>
      </In>
      <Illus x={PEG.x - 80} y={TY + 40} at="1.76s" />
      {S.on('7.28s') && !S.on('19.24s') ? <Illus x={1340} y={248} t="for example" at="7.28s" /> : null}
      <Illus x={1700} y={248} t="for example" at="19.24s" />
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title and road map
const PW = 400, PH = 560, MX = 160, MY = 330;

const Slots: React.FC<{keys: string[]; ch: string[]}> = ({keys, ch}) => {
  const S = useS();
  return (
    <div style={{display: 'flex', gap: 14, justifyContent: 'center'}}>
      {ch.map((c, i) => (
        <div key={i} style={{width: 66, height: 76, borderRadius: 10, border: `3px solid ${rgba(R.read, 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(42, 700, R.read)}}>
          <span style={{opacity: S.lin(keys[i], 8)}}>{c}</span>
        </div>
      ))}
    </div>
  );
};

/** The road map's four panels: shared with the recap's map in S6-1 only by the FoldMap itself. */
const Road: React.FC<{o1: number; o2: number; o3: number; o4: number}> = ({o1, o2, o3, o4}) => {
  const S = useS();
  const mat = S.ease('5.76s', 14);
  const fw = S.ease('18.00s', 10), inv = S.ease('21.76s', 10);
  const hd = (n: string, t: string) => (
    <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center'}}>
      <div style={{...txt(24, 700, C.dim), letterSpacing: 3}}>{n}</div>
      <div style={{...txt(38, 800, C.text), marginTop: 4}}>{t}</div>
    </div>
  );
  return (
    <FoldMap x={MX} y={MY} pw={PW} ph={PH} panels={[
      {open: o1, node: <>
        {hd('STOP 1', 'Frames')}
        <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
          <Frame2 x={70} y={470} len={150} ls={26} />
          {mat > 0 ? <g opacity={mat}>
            <path d="M262,230 h-14 v160 h14 M362,230 h14 v160 h-14" fill="none" stroke={C.text} strokeWidth={4} />
            {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(k => <circle key={r + '' + k} cx={268 + k * 28} cy={250 + r * 38} r={5} fill={k === 3 ? C.blue : r === 3 ? R.hi : R.geo} />))}
            <text x={312} y={452} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">4 × 4</text>
          </g> : null}
        </svg>
      </>},
      {open: o2, node: <>
        {hd('STOP 2', 'Four numbers')}
        <div style={{position: 'absolute', left: 0, right: 0, top: 230}}><Slots keys={['11.60s', '11.90s', '12.20s', '12.50s']} ch={['θ', 'b', 'a', 'α']} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 340, textAlign: 'center', ...txt(28, 600, C.dim)}}>per joint</div>
      </>},
      {open: o3, node: <>
        {hd('STOP 3', 'Forward, inverse')}
        <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
          <Dial x={100} y={320} r={56} a={40} c={R.read} />
          <rect x={250} y={262} width={116} height={116} fill={rgba(R.geo, 0.08)} stroke={R.geo} strokeWidth={3} />
          {[1, 2, 3].map(k => <line key={k} x1={250 + k * 29} y1={262} x2={250 + k * 29} y2={378} stroke={rgba(R.geo, 0.3)} strokeWidth={1.5} />)}
          {[1, 2, 3].map(k => <line key={'h' + k} x1={250} y1={262 + k * 29} x2={366} y2={262 + k * 29} stroke={rgba(R.geo, 0.3)} strokeWidth={1.5} />)}
          <circle cx={322} cy={298} r={9} fill={R.ok} />
          <Ar x1={164} y1={292} x2={240} y2={292} c={mix('#5a606c', R.ok, fw)} w={5} />
          <Ar x1={240} y1={350} x2={164} y2={350} c={mix('#5a606c', R.read, inv)} w={5} />
          <text x={200} y={450} fill={mix('#5a606c', R.ok, fw)} fontFamily={FONT} fontSize={28} fontWeight={700} textAnchor="middle">forward</text>
          <text x={200} y={492} fill={mix('#5a606c', R.read, inv)} fontFamily={FONT} fontSize={28} fontWeight={700} textAnchor="middle">inverse</text>
        </svg>
      </>},
      {open: o4, node: <>
        {hd('STOP 4', 'How fast')}
        <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={90} y1={440} x2={190} y2={330} stroke={R.body} strokeWidth={14} strokeLinecap="round" />
          <circle cx={90} cy={440} r={14} fill={C.bg} stroke={R.body} strokeWidth={5} />
          <circle cx={190} cy={330} r={11} fill={R.body} />
          <Ar x1={190} y1={330} x2={300} y2={230} c={R.geo} w={7} />
          <text x={300} y={420} fill={R.geo} fontFamily={MONO} fontSize={30} fontWeight={700} textAnchor="middle">v</text>
        </svg>
      </>},
    ]} />
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const t = S.ease('0.48s', 18);
  const away = S.ease('2.24s', 20);
  const o = [S.ease('2.24s', 24), S.ease('8.96s', 24), S.ease('14.72s', 24), S.ease('24.16s', 24)];
  const done = S.ease('26.16s', 14);
  const ty = lerp(MY + 140, 120, away);
  const ts = lerp(92, 60, away);
  return (
    <>
      {/* the cover */}
      <div style={{position: 'absolute', left: MX, top: MY, width: 4 * PW, height: PH, perspective: '2200px'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 4 * PW, height: PH, transformOrigin: 'left center', transform: `rotateY(${-100 * away}deg)`, opacity: t * (1 - away), ...{background: `linear-gradient(180deg, ${rgba(R.paper, 0.14)}, ${rgba(R.paper, 0.06)})`, border: `2px solid ${rgba(R.paper, 0.3)}`, borderRadius: 10}}}>
          {[1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: k * PW, top: 0, width: 2, height: PH, background: rgba('#000', 0.35)}} />)}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: ty, textAlign: 'center', opacity: t}}>
        <div style={{...txt(ts, 800, C.text)}}>Where Is the Hand?</div>
        <div style={{...txt(lerp(34, 26, away), 500, C.dim), marginTop: 10}}>Frames, rotations and the 4 × 4 trick; forward and inverse kinematics; and the Jacobian</div>
      </div>
      <Road o1={o[0]} o2={o[1]} o3={o[2]} o4={o[3]} />
      <div style={{position: 'absolute', left: MX, top: MY + PH + 18, width: 4 * PW, height: 6, borderRadius: 3, background: R.hi, opacity: done, transform: `scaleX(${done})`, transformOrigin: 'left'}} />
      <Illus x={MX + 4 * PW - 170} y={MY + PH + 40} at="0.48s" />
    </>
  );
};
