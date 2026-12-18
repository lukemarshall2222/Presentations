// "Cold open" and "Going through things".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, Arrow} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, termGeom, msgGeom} from '../rustkit';
import {Lab, Illus, Val} from '../motifs';
import {useUid, Book, Code, Counter, Handle, KeyFrame, ORG, Organ, Piece, Slip, Street, Tx, reading, seg, steps, lerp, mix, mono, smooth, cl, BOARD, BOARD2, EDGE, INK, GILT, BRASS, BRASS2, WOOD, WOOD2, PAPER, PAPER2, HOLE} from '../world';
import {LINE, W_LAZY, LOOP, ITER_FOR, SRC_CHARS, SRC_RANGE, SRC_MAP, SRC_LINES} from '../code';

// ------------------------------------------------------------------ S0001 It did nothing
export const S0001: React.FC = () => {
  const S = useS();
  const w = smooth(S.lin('warn', 34, -8));
  const k = lerp(1.22, 0.78, w), ox = lerp(240, 72, w), oy = lerp(124, 376, w);
  const sweep = S.lin('runs', 34), hush = S.ease('nothing', 20) * (1 - 0.5 * w);
  const g = msgGeom(1002, 300, 22);
  return (<>
    <Street y={oy + 716 * k - 14} lx={lerp(950, 560, w)} warm={1} />
    <div style={{position: 'absolute', left: ox, top: oy, width: 1180, height: 760, transform: `scale(${k})`, transformOrigin: '0 0'}}>
      <svg width={1180} height={760} style={{position: 'absolute', overflow: 'visible'}}><Organ adv={0.12} glow={S.lin('vec', 16) * (1 - S.lin('line', 20))} /></svg>
      {S.on('line') ? <>
        {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: 170, top: 498, width: 700, height: 66, overflow: 'hidden', borderRadius: 9}}><div style={{position: 'absolute', top: 0, bottom: 0, width: 190, left: lerp(-200, 720, sweep), background: `linear-gradient(90deg, transparent, ${rgba(C.gold, 0.5)}, transparent)`}} /></div> : null}
        <Piece t={LINE.slice(0, Math.floor(LINE.length * S.lin('line', 30)))} x={234} y={503} s={38} />
        {S.on('comp') ? <div style={{position: 'absolute', left: 820, top: 500, fontSize: 54, lineHeight: '62px', fontWeight: 900, fontFamily: FONT, color: C.green, transform: `scale(${S.sp('comp')})`}}>✓</div> : null}
      </> : null}
      {S.on('runs') ? <div style={{opacity: S.ease('runs', 12)}}><Counter x={498} y={590} n={0} s={1.15} hot={hush} /></div> : null}
    </div>
    {S.on('warn') ? <>
      <CompilerMessage x={1002} y={300} s={22} at="warn" text={W_LAZY} w={846} stagger={4} faded={[]} />
      {S.on('lazy') ? <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineTop(6) - 1, width: 782 * S.ease('lazy', 22), height: g.lh + 2, borderRadius: 6, background: rgba(C.gold, 0.2), borderBottom: `3px solid ${C.gold}`}} /> : null}
      <Illus x={1002} y={596} t="output trimmed" o={S.ease('warn', 12, 30)} />
      <Lab x={1002} y={690} s={52} c={C.text} o={S.ease('idea', 14)} style={{transform: `translateY(${(1 - S.ease('idea', 18)) * 20}px)`}}>It waits to be asked.</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS(), id = useUid();
  const N = 8, PW = 222, X0 = 72, Y = 232, HH = 560, op = S.lin(0, 40, 2), light = S.ease(0, 26, 40);
  const xs = [X0]; const tops: number[] = [];
  for (let i = 0; i < N; i++) { const q = smooth(op * (N + 2.4) - i) ; const p = cl(q); xs.push(xs[i] + PW * lerp(0.05, 1, p)); tops.push(p); }
  const zz = (j: number) => { const p = j === 0 ? tops[0] : j === N ? tops[N - 1] : Math.min(tops[j - 1], tops[j]); return (j % 2 ? 1 : -1) * lerp(46, 7, p); };
  return (<>
    <div style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, background: `radial-gradient(1000px 420px at 1020px 560px, rgba(255,196,110,${0.2 * light}), transparent 75%)`}} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <defs><mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
        <rect width={1920} height={1080} fill="#fff" />
        {op >= 1 ? <g fill="#000" fontFamily={FONT} fontWeight={800} textAnchor="middle" fontSize={206} letterSpacing={2}><text x={960} y={450}>Nothing Until</text><text x={960} y={662}>You Ask</text></g> : null}
      </mask>
      <linearGradient id={id + 'b'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2cf" /><stop offset="1" stopColor="#ffb64d" /></linearGradient></defs>
      {op >= 1 ? <rect x={120} y={260} width={1680} height={450} fill={mix('#101216', '#ffd78a', light)} /> : null}
      {op >= 1 ? <rect x={120} y={260} width={1680} height={450} fill={`url(#${id}b)`} opacity={light} /> : null}
      <g mask={`url(#${id})`}>
        {Array.from({length: N}, (_, i) => {
          const a = xs[i], b = xs[i + 1], z0 = zz(i), z1 = zz(i + 1), e = i % 2 === 0;
          return <g key={i}><polygon points={`${a + 8},${Y + z0 + 18} ${b + 8},${Y + z1 + 18} ${b + 8},${Y + HH + z1 + 18} ${a + 8},${Y + HH + z0 + 18}`} fill="#000" opacity={0.3} />
            <polygon points={`${a},${Y + z0} ${b},${Y + z1} ${b},${Y + HH + z1} ${a},${Y + HH + z0}`} fill={mix(e ? '#a98450' : '#94713f', '#4a3824', 0.4 * (1 - tops[i]) + 0.42 * light)} stroke={EDGE} strokeWidth={3} strokeLinejoin="round" />
            <polygon points={`${a},${Y + HH + z0 - 12} ${b},${Y + HH + z1 - 12} ${b},${Y + HH + z1} ${a},${Y + HH + z0}`} fill={EDGE} opacity={0.5} />
            {tops[i] > 0.9 ? [0, 1, 2, 3, 4].map(r => <rect key={r} x={a + 24 + ((i * 37 + r * 61) % 130)} y={Y + 18 + zz(i) * 0.3 + (r % 2) * 14} width={34} height={9} rx={4.5} fill={HOLE} opacity={0.5} />) : null}</g>;
        })}
      </g>
    </svg>
    <Lab x={0} y={702} w={1920} center s={50} wt={700} c="#f6e6c4" o={S.ease('sub', 20)} style={{letterSpacing: 1}}>iterators in Rust</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 The bookkeeping
const PIECES: [number, number, string, string, string][] = [
  [0, 0, 'let mut i = 0;', 'zero', 'start a counter'], [2, 24, 'v1[i]', 'fetch', 'fetch the item'], [3, 4, 'i += 1;', 'add', 'add one'], [1, 6, 'i < v1.len()', 'stop', 'stop at the end']];
export const S0101: React.FC = () => {
  const S = useS();
  const CX = 1010, CY = 300, s = 34, g = rustGeom(CX, CY, s);
  const pack = (i: number) => smooth(S.lin('iter', 20, 16 + i * 9)), lid = smooth(S.lin('iter', 16, 66));
  const box = S.ease('iter', 20), BX = 180, BY = 640, BW = 560, BH = 250;
  const rest = S.ease('none', 18), slip = S.on('slip') ? Math.sin((S.f - S.at('slip')) / 2.2) * 7 * Math.max(0, 1 - S.lin('slip', 34)) : 0;
  const done = S.ease('iter', 18, 62), rise = -150 * smooth(S.lin('iter', 22, 74));
  return (<>
    <H at="say" color={C.red}>{'Getting the next item, by hand'}</H>
    <Code code={LOOP} x={CX} y={CY} s={s} o={Math.min(1, S.sp('say') * 1.4)} lo={i => i === 1 || i === 4 ? 1 - 0.75 * rest : i === 2 ? 1 : 1}
      cut={PIECES.map(([l, c, t, cue]) => [l, c, c + t.length, S.lin(cue, 5)] as [number, number, number, number])}
      hl={[[2, 4, 23, rest * (1 - done), C.teal]]} />
    <Illus x={CX + 552} y={CY + 324} t="for example" o={S.ease('say', 12, 10)} />
    {/* the box the bookkeeping goes into */}
    <Svg style={{opacity: Math.min(1, box * 1.5), transform: `translateY(${(1 - box) * 60 + rise}px)`}}>
      <ellipse cx={BX + BW / 2} cy={BY + BH + 4} rx={BW / 2 + 24} ry={16} fill="#000" opacity={0.4} />
      <polygon points={`${BX},${BY} ${BX + 40},${BY - 46} ${BX + BW - 40},${BY - 46} ${BX + BW},${BY}`} fill="#1a130d" /><polygon points={`${BX + 40},${BY - 46} ${BX + BW - 40},${BY - 46} ${BX + BW - 46},${BY - 34} ${BX + 46},${BY - 34}`} fill={WOOD2} />
    </Svg>
    {PIECES.map(([l, c, t, cue, what], i) => {
      if (!S.on(cue)) return null;
      const p = S.ease(cue, 26), q = pack(i), hx = 170, hy = 262 + i * 88;
      const x = lerp(lerp(g.colX(c), hx, p), BX + 120 + (i % 2) * 130, q), y0 = lerp(g.lineTop(l), hy, p) - Math.sin(p * Math.PI) * 40;
      const y = q > 0 ? lerp(hy, BY + 60, q * q) - Math.sin(q * Math.PI) * 60 : y0;
      const sway = p >= 1 && q <= 0 ? Math.sin((S.f + i * 23) / 22) * 1.2 : 0;
      return q < 1 ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: x - 18, top: y - 6, padding: '4px 18px', borderRadius: 10, background: rgba('#262b35', 0.95 * p), border: `2px solid ${rgba(i === 2 && S.on('slip') ? C.red : C.violet, 0.6 * p)}`, transform: `rotate(${sway + (i === 2 ? slip * 0.3 : 0)}deg) translateX(${i === 2 ? slip : 0}px)`, boxShadow: `0 12px 26px rgba(0,0,0,${0.5 * p})`, fontFamily: mono, fontSize: s, lineHeight: '51px', whiteSpace: 'pre', clipPath: q > 0.72 ? `inset(0 0 ${(q - 0.72) / 0.28 * 100}% 0)` : undefined}}>{paintRust(t)}</div>
          <Lab x={hx + 380} y={hy + 6} s={30} c={C.dim} wt={600} o={S.ease(cue, 14, 14) * (1 - cl(q * 4))}>{what}</Lab>
        </React.Fragment>
      ) : null;
    })}
    {S.on('slip') && done <= 0 ? <Lab x={170} y={616} s={30} c={C.red} o={S.ease('slip', 8) * (1 - S.lin('iter', 8))}>off by one?</Lab> : null}
    <Svg style={{opacity: Math.min(1, box * 1.5), transform: `translateY(${(1 - box) * 60 + rise}px)`}}>
      {/* front and lid */}
      <rect x={BX} y={BY} width={BW} height={BH} rx={6} fill={WOOD} /><rect x={BX} y={BY} width={BW} height={12} fill="#a77747" />
      {[0, 1, 2].map(i => <line key={i} x1={BX} x2={BX + BW} y1={BY + 72 + i * 60} y2={BY + 72 + i * 60} stroke={WOOD2} strokeWidth={4} />)}
      {[BX + 14, BX + BW - 40].map(x => <g key={x}><rect x={x} y={BY} width={26} height={BH} fill={IRON2} />{[22, BH / 2, BH - 22].map(y => <circle key={y} cx={x + 13} cy={BY + y} r={5} fill="#8891a3" />)}</g>)}
      <g opacity={Math.min(1, lid * 3)} transform={`translate(${BX},${BY - 170 * (1 - lid)}) rotate(${-7 * (1 - lid)})`}><rect x={-10} y={-30} width={BW + 20} height={32} rx={5} fill="#8d6039" /><rect x={-10} y={-30} width={BW + 20} height={8} rx={4} fill="#b98a58" /><rect x={BW - 40} y={-30} width={26} height={32} fill={IRON2} /><rect x={14} y={-30} width={26} height={32} fill={IRON2} /></g>
      <g opacity={S.ease('iter', 14, 78)}><rect x={BX + 130} y={BY + 86} width={300} height={84} rx={8} fill={PAPER} /><Tx x={BX + 280} y={BY + 142} s={44} c={INK} m>iterator</Tx></g>
    </Svg>
    {/* what is left: ask the box, print */}
    <Svg>{S.on('next') ? <Arrow x1={BX + BW + 30} y1={BY - 30} x2={CX - 16} y2={g.lineY(2) + 6} at="next" color={C.teal} bend={-30} dur={20} w={6} /> : null}</Svg>
    {S.on('next') ? ['1', '2', '3', 'no more'].map((t, i) => { const q = S.lin('next', 34, 14 + i * 15); return q > 0 && q < 1 ? <div key={i} style={{position: 'absolute', left: lerp(BX + BW - 10, CX - 60, q), top: lerp(BY - 60, g.lineY(2) - 30, q) - 70 - 50 * Math.sin(q * Math.PI)}}><Val t={t} s={30} color={i === 3 ? C.dim : C.gold} style={{background: '#2a2620', transform: `scale(${Math.min(1, q * 8, (1 - q) * 8)})`}} /></div> : null; }) : null}
  </>);
};
const IRON2 = '#4a5060';

// ------------------------------------------------------------------ S0102 Ready, not running
export const S0102: React.FC = () => {
  const S = useS();
  const turn = steps(seg(S, 'asking', 'every', 2, -12), 3, 0.25), adv = 0.14 + turn * 1.137;
  const clamp = S.sp('iter', 4, {damping: 11, stiffness: 190}) * (S.on('iter', 4) ? 1 : 0);
  const KX = 1040, BY = 600, BH = 270, WX = 1610, WY = 420;
  const g = rustGeom(100, 240, 30);
  const out = [1, 2, 3].map(n => turn >= n - 0.12);
  const at = (n: number) => { // frame a turn completes
    const a = S.at('asking', 2), b = S.at('every', -12); return a + (b - a) * ((n - 0.25) / 3); };
  return (<>
    <H at={0} color={C.teal}>{'Ready, not running'}</H>
    <RustCard code={ITER_FOR} x={100} y={240} s={30} at="get" lineAt={['iter', undefined, 'for', 'for', 'for']} hl={[{line: 2, at: 'asking', from: 0, to: 3, color: C.violet}]} />
    <Svg>
      <Book kx={KX} y={BY} h={BH} w={250} adv={adv} open={[4.6, 3.8]} lead={5} tail={7} />
      <KeyFrame x={KX} y={BY} h={BH} clamp={clamp} on={reading(adv)} w={56} />
      {/* the belt from the wheel to the roller that draws the book through */}
      <path d={`M${WX - 88},${WY + 30} L${KX + 162},${BY - 40} M${WX - 30},${WY + 92} L${KX + 196},${BY - 2}`} stroke="#2c2620" strokeWidth={11} /><path d={`M${WX - 88},${WY + 30} L${KX + 162},${BY - 40} M${WX - 30},${WY + 92} L${KX + 196},${BY - 2}`} stroke="#5a4b3c" strokeWidth={5} strokeDasharray="16 10" strokeDashoffset={-turn * 180} />
      <g transform={`translate(${KX + 180},${BY - 16}) rotate(${turn * 400})`}><circle r={38} fill={WOOD2} /><circle r={31} fill={WOOD} /><circle r={9} fill={GILT} /><path d="M0,-26 V-12 M0,26 V12 M-26,0 H-12 M26,0 H12" stroke={WOOD2} strokeWidth={6} /></g>
      <Handle x={WX} y={WY} r={140} turn={turn} label={S.on('for') ? 'for' : undefined} ls={48} />
    </Svg>
    <Lab x={KX - 300} y={966} w={600} center s={28} c={C.teal} o={S.ease('ready', 14) * (1 - S.lin('for', 10))}>shut on the book, and still</Lab>
    <TerminalCard x={760} y={240} w={420} s={30} cmd="" at="for" d={8} rows={3} lines={['Got: 1', 'Got: 2', 'Got: 3'].map((t, i) => ({t, at: out[i] ? at(i + 1) : 99999}))} />
  </>);
};

// ------------------------------------------------------------------ S0103 Not only lists
const Wavy: React.FC<{x: number; y: number; n: number; w: number; h: number; amp: number; ph: number; ch: string[]}> = ({x, y, n, w, h, amp, ph, ch}) => {
  // a ribbon whose right end is at x; each letter sits on its own stretch
  const f = (u: number) => amp * Math.sin(u / 74 + ph), L = n * w, N = 60;
  const top = Array.from({length: N + 1}, (_, i) => { const u = (i / N) * L; return `${x - u},${y - h / 2 + f(u)}`; });
  const bot = Array.from({length: N + 1}, (_, i) => { const u = (1 - i / N) * L; return `${x - u},${y + h / 2 + f(u)}`; });
  return (
    <g>
      <polygon points={[...top, ...bot].join(' ')} fill="#c2557f" /><polyline points={top.join(' ')} fill="none" stroke="#e58bab" strokeWidth={6} /><polyline points={bot.join(' ')} fill="none" stroke="#8c3558" strokeWidth={6} />
      <polygon points={`${x - L},${y - h / 2 + f(L)} ${x - L - 46},${y - h / 2 + f(L) + 8} ${x - L - 20},${y + f(L)} ${x - L - 46},${y + h / 2 + f(L) - 6} ${x - L},${y + h / 2 + f(L)}`} fill="#a84870" />
      {ch.map((c, i) => { const u = (i + 0.5) * w; return <g key={i} transform={`translate(${x - u},${y + f(u)}) rotate(${-Math.atan(amp / 74 * Math.cos(u / 74 + ph)) * 57.3})`}><Tx x={0} y={26} s={78} c="#fff2f6" m>{c}</Tx></g>; })}
    </g>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const KX = 960, Y = 412, BY = Y - 85, BH = 170;
  const cs = ['chars', 'range', 'pairs', 'lines', 'some'], col = ['#e58bab', C.gold, C.teal, C.text];
  // how far the k-th source has come; its items pass the key one at a time
  const P = cs.slice(0, 4).map((c, k) => seg(S, c, cs[k + 1], -2, k === 3 ? 6 : -4));
  const code = [SRC_CHARS, SRC_RANGE, SRC_MAP, SRC_LINES], outs = [['h', 'e', 'y'], ['1', '2', '3'], ['a=1', 'b=2'], ['one', 'two']];
  const span = [3 * 150, 3 * 150, 2 * 250, 2 * 280], W = [150, 150, 250, 280];
  // right end of the k-th source: enters from the left edge, leaves with its last item just past the key
  const X = (k: number) => lerp(KX - 900, KX + span[k] + 30, smooth(P[k]) * 0.35 + P[k] * 0.65);
  const passed = (k: number) => Math.max(0, Math.min(outs[k].length, Math.floor((X(k) - KX) / W[k] + 0.55)));
  const go = (k: number) => k < 3 ? S.lin(cs[k + 1], 14, -4) : S.lin('some', 16, 10);
  const draw = (k: number, x: number): React.ReactNode => (<>
            {k === 0 ? <Wavy x={x} y={Y} n={3} w={150} h={108} amp={22} ph={S.f / 13} ch={['h', 'e', 'y']} /> : null}
            {k === 1 ? <g>
              <rect x={x - 500} y={Y - 46} width={500} height={92} fill="#e8b93c" /><rect x={x - 500} y={Y - 46} width={500} height={10} fill="#f8d978" /><rect x={x - 8} y={Y - 56} width={14} height={112} rx={3} fill="#9aa3b5" />
              {Array.from({length: 46}, (_, i) => <line key={i} x1={x - 20 - i * 10.7} x2={x - 20 - i * 10.7} y1={Y + 46} y2={Y + (i % 5 ? 30 : 16)} stroke="#3a2c0c" strokeWidth={3} />)}
              {[1, 2, 3].map(n => <Tx key={n} x={x - (n - 0.5) * 150} y={Y + 14} s={62} c="#3a2c0c" m>{n}</Tx>)}
              <rect x={x - 660} y={Y - 104} width={176} height={190} rx={34} fill="#3a4050" /><rect x={x - 660} y={Y - 104} width={176} height={60} rx={30} fill="#4d5568" /><circle cx={x - 572} cy={Y - 4} r={52} fill="#e08a5b" /><circle cx={x - 572} cy={Y - 4} r={36} fill="#2a2f3a" />
            </g> : null}
            {k === 2 ? <g>
              <path d={`M${x + 10},${Y} H${x - 700}`} stroke="#8891a3" strokeWidth={7} strokeDasharray="20 9" />
              {[['a', '1'], ['b', '2']].map(([a, b], i) => { const cx = x - (i + 0.5) * 250, sw = Math.sin(S.f / 9 + i * 2) * 5; return (
                <g key={a} transform={`rotate(${sw},${cx},${Y - 10})`}>
                  {[[-56, a, '#5ec4b6'], [52, b, '#ffbf5e']].map(([d, t, c], j) => <g key={j} transform={`translate(${cx + (d as number)},${Y + 6}) rotate(${j ? 5 : -5})`}><path d="M-44,-40 L-18,-64 H18 L44,-40 V54 H-44 Z" fill={c as string} /><path d="M-44,-40 L-18,-64 H-4 V54 H-44 Z" fill="#fff" opacity={0.16} /><circle cx={0} cy={-46} r={8} fill="#16181d" /><Tx x={0} y={32} s={62} c="#16181d" m>{t}</Tx></g>)}
                  <path d={`M${cx - 34},${Y - 40} q${32},${22} ${64},0`} stroke="#c9ced8" strokeWidth={6} fill="none" />
                </g>); })}
            </g> : null}
            {k === 3 ? <g>
              <path d={`M${x},${Y - 60} L${x - 14},${Y - 45} L${x},${Y - 30} L${x - 14},${Y - 15} L${x},${Y} L${x - 14},${Y + 15} L${x},${Y + 30} L${x - 14},${Y + 45} L${x},${Y + 60} H${x - 640} V${Y - 60} Z`} fill={PAPER} /><rect x={x - 640} y={Y + 48} width={626} height={12} fill={PAPER2} />
              {['one', 'two'].map((t, i) => <g key={t}><Tx x={x - (i + 0.5) * 280} y={Y + 24} s={72} c={INK} m>{t}</Tx><line x1={x - (i + 1) * 280} x2={x - (i + 1) * 280} y1={Y - 48} y2={Y + 44} stroke="#a89a78" strokeWidth={4} strokeDasharray="9 8" /></g>)}
              <ellipse cx={x - 660} cy={Y - 8} rx={74} ry={92} fill="#d6cbad" /><ellipse cx={x - 672} cy={Y - 8} rx={66} ry={84} fill={PAPER} stroke="#b8ab89" strokeWidth={3} />{[56, 40].map(r => <ellipse key={r} cx={x - 672} cy={Y - 8} rx={r} ry={r * 1.27} fill="none" stroke="#c9bd9c" strokeWidth={2.5} />)}<ellipse cx={x - 672} cy={Y - 8} rx={20} ry={26} fill="#7a5233" />
            </g> : null}
  </>);
  const active = P.findIndex((p, k) => p > 0 && go(k) < 1);
  return (<>
    <H at="not" color={C.teal}>Not only lists</H>
    <Svg>
      {P.map((p, k) => {
        if (p <= 0 || go(k) >= 1) return null;
        const x = X(k) + 900 * go(k) * go(k), o = 1 - go(k);
        return (
          <g key={k} opacity={o}>
            {draw(k, x)}
          </g>);
      })}
      {S.on('each') ? [[400, 0], [800, 1], [1400, 2], [1836, 3]].map(([x, k]) => { const q = S.ease('each', 22, k * 7), up = S.on('all') ? Math.sin(Math.min(1, S.lin('all', 20, k * 4)) * Math.PI) * 14 : 0; return q > 0 ? <g key={'b' + k} opacity={q} transform={`translate(${x + (1 - q) * (k < 2 ? -60 : 60)},${Y - up}) scale(0.46) translate(0,${-Y})`}>{draw(k, 0)}</g> : null; }) : null}
      <KeyFrame x={KX} y={BY} h={BH} w={48} clamp={S.ease('not', 14)} on={active >= 0 && X(active) > KX && X(active) < KX + span[active] ? [2, 3, 4] : []} />
    </Svg>
    {/* what came out, under the frame */}
    {code.map((c, k) => {
      if (!S.on(cs[k])) return null;
      const n = passed(k), y = 606 + k * 92, lit = S.lin('all', 14) * 0.5 + (active === k ? 0.5 : 0);
      return (
        <React.Fragment key={k}>
          <div style={{position: 'absolute', left: 100, top: y, width: 1720, height: 78, borderRadius: 14, background: rgba(col[k], 0.05 + 0.09 * lit), borderLeft: `7px solid ${col[k]}`, opacity: S.ease(cs[k], 12)}} />
          <Piece t={c} x={132} y={y + 18} s={27} o={S.ease(cs[k], 12)} />
          {outs[k].slice(0, n).map((t, i) => { const q = cl((X(k) - KX - (i + 0.45) * W[k]) / 60); return <div key={i} style={{position: 'absolute', left: 1160 + i * 170, top: y + 8, opacity: q, transform: `translateY(${(1 - q) * -70}px)`}}><Val t={t} s={36} color={mix(col[k], '#ffffff', 0.15)} /></div>; })}
        </React.Fragment>
      );
    })}
    {S.on('each') ? <Illus x={1660} y={562} t="for example" o={S.ease('each', 12)} /> : null}
  </>);
};
