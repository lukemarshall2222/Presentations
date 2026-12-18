import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {TH, Illus} from '../series';
import {H_, mix, seg, lerp, lp, path, Tx, Draw, Guy, Hand, Room, Door, Cap, Tag, Bricks, Window, Shelf, useUid} from '../world';
import * as K from '../code';

const Mn: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em'}}>{children}</span>;
/** A glass jar with a paper label. (x, y) middle of the base. */
export const Jar: React.FC<{x: number; y: number; s?: number; t: string; fill?: string; level?: number; o?: number; ls?: number; w?: number}> = ({x, y, s = 1, t, fill = '#c9543f', level = 0.7, o = 1, ls = 54, w = 130}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={2} rx={w * 0.52} ry={8} fill="#000" opacity={0.3} />
    <rect x={-w / 2} y={-150} width={w} height={150} rx={20} fill="#cfe3e6" opacity={0.35} />{level > 0.01 ? <rect x={-w / 2 + 7} y={-143 * level} width={w - 14} height={143 * level - 6} rx={14} fill={fill} /> : null}
    <rect x={-w / 2 + 10} y={-136} width={12} height={120} rx={6} fill="#fff" opacity={0.4} /><rect x={-w / 2} y={-150} width={w} height={150} rx={20} fill="none" stroke="#e7f3f5" strokeWidth={4} opacity={0.8} />
    <rect x={-w / 2 + 4} y={-176} width={w - 8} height={30} rx={7} fill="#7a4a3a" /><rect x={-w / 2 + 4} y={-176} width={w - 8} height={9} rx={4} fill="#fff" opacity={0.2} />
    <rect x={-w / 2 + 18} y={-108} width={w - 36} height={68} rx={5} fill={H_.paper} /><Tx x={0} y={-74} s={ls} mono c={H_.ink}>{t}</Tx></g>
);

// ------------------------------------------------------------------ S0501: door signs under door signs
export const S0501: React.FC = () => {
  const S = useS(); const X = 100, Y = 235, W = 1750, HH = 770, fy = Y + HH - 90, DW = 320, DHH = 560, d1 = X + 470, d2 = X + 1180, dy = fy - DHH;
  const hatch = S.ease('usually', 22), knock = S.on('always') ? Math.max(0, Math.sin((S.f - S.at('always')) / 3.2)) * (1 - S.lin('always', 6, 44)) : 0;
  const unscrew = S.ease('names', 26, 4), f1 = S.lin('shared', 22, -8), f2 = S.lin('exclusive', 22, -8);
  const enamel = (cx: number, cy: number, t: string, c: string, fg: string, rot = 0, o = 1) => <g transform={`translate(${cx},${cy}) rotate(${rot})`} opacity={o}><rect x={-140} y={-42} width={280} height={84} rx={14} fill={mix(c, '#000000', 0.3)} /><rect x={-136} y={-40} width={272} height={76} rx={12} fill={c} /><rect x={-126} y={-31} width={252} height={58} rx={8} fill="none" stroke={fg} strokeWidth={3} opacity={0.7} /><circle cx={-116} cy={-2} r={6} fill={H_.ironL} /><circle cx={116} cy={-2} r={6} fill={H_.ironL} /><Tx x={0} y={-3} s={40} c={fg}>{t}</Tx></g>;
  const fall = (p: number, cx: number, cy: number, t: string) => p < 1 ? enamel(cx + p * 30, cy + p * p * 520, t, '#d7dde2', '#39414d', p * 95, 1 - seg(p, 0.75, 1)) : null;
  const sd = (cx: number, cy: number) => <g transform={`translate(${cx},${cy}) rotate(${-35})`}><rect x={0} y={-5} width={110} height={10} fill={H_.ironL} /><rect x={108} y={-17} width={120} height={34} rx={14} fill="#c9543f" />{[0, 1, 2].map(i => <rect key={i} x={122} y={-11 + i * 8 + 2 * Math.sin(S.f * 0.9 + i)} width={92} height={3} fill="#000" opacity={0.25} />)}</g>;
  const knob = S.on('usually', 10);
  return (
    <>
      <H>Two better names</H>
      <Svg>
        <Room id="s51" x={X} y={Y} w={W} h={HH} floor={90} lx={0.48}>
          <Window x={X + 70} y={Y + 110} w={130} h={170} />
          <Door x={d1} y={dy} w={DW} h={DHH} c="#4c6b62" /><Door x={d2} y={dy} w={DW} h={DHH} c="#6b4c52" />
          {enamel(d1 + DW / 2, dy + 290, 'shared', '#2f7d74', '#eafff9')}{enamel(d2 + DW / 2, dy + 290, 'exclusive', '#a23c46', '#fff0ee')}
          {fall(f1, d1 + DW / 2, dy + 290, 'immutable')}{fall(f2, d2 + DW / 2, dy + 290, 'mutable')}
          {S.on('names', -4) && f1 < 1 ? <g opacity={S.lin('names', 8, -4)}>{sd(d1 + DW / 2 + (unscrew < 0.5 ? -116 : 116), dy + 288)}</g> : null}{S.on('shared', 4) && f2 < 1 ? sd(d2 + DW / 2 + (S.on('exclusive', -18) ? 116 : -116), dy + 288) : null}
          {/* the hatch beside the shared door */}
          <g transform={`translate(${X + 270},${dy + 190})`}><rect x={-12} y={-12} width={164} height={184} rx={6} fill={H_.skirt} /><rect width={140} height={160} fill={hatch > 0 ? '#ffe0a0' : '#1c232b'} opacity={1} />{hatch > 0.4 ? <Jar x={70} y={154} s={0.78} t="1" /> : null}<g transform={`scale(${Math.max(0.06, Math.cos(hatch * 1.5))},1)`}><rect width={140} height={160} fill="#4c6b62" /><rect x={14} y={14} width={112} height={132} rx={4} fill="none" stroke="#38524b" strokeWidth={5} /><circle cx={124} cy={82} r={7} fill={H_.brass} /></g></g>
          {hatch > 0.02 ? <path d={`M${X + 270},${dy + 350} l-120,${fy - dy - 330} h420 l-160,${-(fy - dy - 330)} z`} fill={H_.lamp} opacity={0.12 * hatch} /> : null}
          <Guy x={X + 180} y={fy + 60} who="A" s={1.2} look={0.7} hr={knob ? lp([44, -74], [78, -190], S.ease('usually', 18, 10)) : [44, -74]} /><Guy x={X + 900} y={fy + 62} who="B" s={1.2} look={-0.6} />
          {S.on('exclusive') ? <Guy x={lerp(X + 1780, X + 1600, S.ease('exclusive', 26, 6))} y={fy + 62} who="main" s={1.2} look={-0.8} walk={S.ease('exclusive', 26, 6) < 0.98 ? S.ease('exclusive', 26, 6) * 4 : 0} hl={S.on('always', -8) ? [-74 - knock * 18, -176] : [-44, -74]} /> : null}
          {knock > 0.5 ? <path d={`M${d2 + DW - 8},${fy - 190} l-26,-26 M${d2 + DW - 16},${fy - 160} l-36,0 M${d2 + DW - 8},${fy - 130} l-26,24`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
          <Cap x={d1 + DW / 2} y={dy - 52} t="&T" n={2} mono s={44} c={C.teal} /><Cap x={d2 + DW / 2} y={dy - 52} t="&mut T" n={6} mono s={44} c={C.red} />
          {S.on('interior') ? <g opacity={S.lin('interior', 12) * (1 - S.lin('usually', 8))}><Cap x={X + 1000} y={Y + HH - 46} t="interior mutability: change it through a shared reference" n={52} s={34} c={C.gold} /></g> : null}
          {S.on('usually', 14) ? <g opacity={S.lin('usually', 12, 14)}><Cap x={X + 560} y={Y + HH - 46} t="Rc and Arc already do this, with their counter" n={44} s={30} c={C.teal} /></g> : null}
          {S.on('always', 10) ? <g opacity={S.lin('always', 12, 10)}><Cap x={d2 + DW / 2 + 60} y={Y + HH - 46} t="nobody else is there" n={20} s={30} c={C.red} /></g> : null}
        </Room>
      </Svg>
      {S.on('never') && !S.on('interior') ? <Svg><g opacity={S.lin('never', 10)}><Cap x={975} y={Y + HH - 46} t="taken strictly: nothing shared could ever change" n={46} s={34} c={C.dim} /></g></Svg> : null}
    </>
  );
};

// ------------------------------------------------------------------ S0502: two hatches, one cupboard
export const S0502: React.FC = () => {
  const S = useS(); const X = 930, Y = 235, W = 920, HH = 770, hw = 300, hh = 330, hy = Y + 190, ha = X + 90, hb = X + 530, base = hy + hh - 24;
  const gl = S.ease('same', 34), ch = S.ease('changes', 14, 12), vec = S.on('vector'), tk = S.ease('take', 24), pu = S.ease('put', 24, 6), one = S.on('one');
  const mid = X + W / 2, jx = [lerp(ha + hw / 2, mid, gl), lerp(hb + hw / 2, mid, gl)], id = useUid('s52');
  const val = ch > 0.5 ? '2' : '1', reach = interpolate(S.f, [S.at('changes', -6), S.at('changes', 10), S.at('changes', 26), S.at('changes', 44)], [0, 1, 1, 0], CL);
  const intro = S.on('copy') && !S.on('two') ? S.ease('copy', 20) : 0;
  return (
    <>
      <H>Cell: copy it, or replace it whole</H>
      {vec ? <RustCard code={K.TAKE} x={100} y={235} s={40} w={790} at="vector" hl={[{line: 0, at: 'take', out: 'put'}, {line: 1, at: 'take', d: 34, out: 'put'}, {line: 2, at: 'put'}]} /> :
        <RustCard code={K.F_CELLS} x={100} y={228} s={28} w={790} at="two" hl={[{line: 2, at: 'changes', color: TH.B, out: 'comparison'}, {line: 4, at: 'comparison', color: C.gold}]} />}
      <In at="cell" x={100} y={260} w={760} out="two"><T s={76} w={800} mono c={C.teal}>Cell&lt;T&gt;</T></In>
      <In at="copy" x={100} y={390} w={760} out="two"><T s={42} w={700}>copy it out, or replace it whole</T><T s={34} c={C.dim} style={{marginTop: 10}}>never borrow what's inside</T></In>
      <In at="ask" d={-4} x={100} y={690} w={620} out="yes"><T s={46} w={800} c={C.gold} lh={1.2}>Can <Mn c={C.gold}>before != after</Mn> be true?</T></In>
      <Ring x={805} y={845} r={62} />
      <In at="yes" x={100} y={690} w={790} out="comparison"><T s={46} w={800} c={C.green} lh={1.2}>Yes. <Mn c={TH.A}>a</Mn> and <Mn c={TH.B}>b</Mn> may be the same cell.</T></In>
      {S.on('comparison') && !vec ? <TerminalCard x={100} y={616} w={790} s={26} cmd="" at="comparison" title="ARM64, optimised" rows={8} stagger={4} lines={K.ASM_CELLS.slice(0, 8).map((t, i) => ({t, at: 'comparison', d: i * 4, c: i >= 4 && i <= 6 ? C.gold : undefined}))} /> : null}
      <In at="one" x={100} y={560} w={790}><T s={44} w={800} c={C.gold}>for one thread only</T></In>
      <Svg>
        <Room id="s52" x={X} y={Y} w={W} h={HH} floor={90} lx={0.5}>
          <defs><clipPath id={`${id}a`}><rect x={ha} y={hy} width={hw} height={hh} /></clipPath><clipPath id={`${id}b`}><rect x={hb} y={hy} width={hw} height={hh} /></clipPath><clipPath id={`${id}m`}><rect x={ha} y={hy} width={hb + hw - ha} height={hh} /></clipPath></defs>
          {[ha, hb].map((h, i) => <g key={i}><rect x={h - 16} y={hy - 16} width={hw + 32} height={hh + 32} rx={6} fill={H_.skirt} /><rect x={h} y={hy} width={hw} height={hh} fill="#2b2119" /></g>)}
          {gl > 0 ? <rect x={ha} y={hy} width={hb + hw - ha} height={hh} fill="#2b2119" opacity={gl} /> : null}
          <g clipPath={gl > 0.02 ? `url(#${id}m)` : undefined}><rect x={ha} y={base} width={gl > 0.02 ? hb + hw - ha : hw} height={26} fill={H_.wood} />{gl <= 0.02 ? <rect x={hb} y={base} width={hw} height={26} fill={H_.wood} /> : null}
            <ellipse cx={mid} cy={hy + 30} rx={320} ry={180} fill={H_.lamp} opacity={0.12 * gl} />
            {vec ? <>{tk > 0.4 && pu < 0.6 ? <Jar x={mid} y={base} s={1.35} t="[ ]" ls={38} w={150} level={0} o={0.9} /> : null}
            </> : gl < 1 ? <><g clipPath={`url(#${id}a)`}><Jar x={jx[0]} y={base} s={1.35} t={val} /></g><g clipPath={`url(#${id}b)`}><Jar x={jx[1]} y={base} s={1.35} t={val} /></g></> : <Jar x={mid} y={base} s={1.35} t={val} fill={ch > 0.5 ? '#5b8fd0' : undefined} />}
          </g>
          {gl > 0 ? <g opacity={gl}><rect x={ha + hw} y={hy} width={hb - ha - hw} height={hh} fill="#bfe6ee" opacity={0.16} /><path d={`M${ha + hw + 24},${hy + hh - 30} l70,-180 M${ha + hw + 60},${hy + hh - 20} l50,-130`} stroke="#fff" strokeWidth={8} opacity={0.3} strokeLinecap="round" /><path d={`M${ha + hw},${hy} v${hh} M${hb},${hy} v${hh}`} stroke="#e3f3f6" strokeWidth={5} opacity={0.5} /></g> : null}
          {intro > 0 ? <g opacity={Math.min(1, intro * 2)}><Cap x={ha + hw / 2} y={hy + hh + 60} t="copied out: 1" n={13} s={30} c={TH.A} /></g> : null}
          {reach > 0 ? <Hand who="B" x={lerp(X + W + 60, mid + 88, reach)} y={base - 100} rot={184} s={1.25} grip len={420} flip /> : null}
          {vec ? <g transform={`translate(${-(tk - pu) * 250},${(tk - pu) * 200})`}><Jar x={mid} y={base} s={1.35} t={S.on('take', 36) ? '[7, 1]' : '[7]'} ls={S.on('take', 36) ? 28 : 38} w={150} fill="#b07a35" level={S.on('take', 36) ? 0.85 : 0.6} /></g> : null}
          {vec && (tk > 0 && pu < 1) ? <Hand who="A" x={mid - 88 - (tk - pu) * 250} y={base - 90 + (tk - pu) * 200} rot={-8} s={1.2} grip len={420} /> : null}
          <Cap x={vec ? mid : ha + hw / 2} y={hy - 60} t={vec ? 'v' : 'a'} n={1} mono s={46} c={TH.A} />{vec ? null : <Cap x={hb + hw / 2} y={hy - 60} t="b" n={1} mono s={46} c={TH.B} />}
          {ch > 0.9 && !vec ? <g opacity={S.lin('changes', 10, 22)}><Cap x={ha + hw / 2} y={hy + hh + 62} t="a sees 2 as well" n={16} s={30} c={TH.A} /><Cap x={hb + hw / 2} y={hy + hh + 62} t="b.set(2)" n={8} mono s={30} c={TH.B} /></g> : null}
        </Room>
      </Svg>
      {one ? null : null}
    </>
  );
};

// ------------------------------------------------------------------ S0503: falling saucepans
const Pan: React.FC<{x: number; y: number; rot?: number; s?: number; c?: string; lid?: boolean}> = ({x, y, rot = 0, s = 1, c = '#8d97a6', lid}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{lid ? <><path d="M-70,0 Q0,-46 70,0 Z" fill={c} /><rect x={-74} y={-3} width={148} height={9} rx={4} fill={mix(c, '#ffffff', 0.3)} /><circle cx={0} cy={-30} r={9} fill={H_.ironD} /></> : <><path d="M-66,-62 h132 l-6,58 q-2,8 -12,8 h-96 q-10,0 -12,-8 z" fill={c} /><rect x={-72} y={-68} width={144} height={11} rx={5} fill={mix(c, '#ffffff', 0.3)} /><rect x={64} y={-58} width={104} height={15} rx={7} fill={H_.ironD} /><path d="M-52,-50 l4,44" stroke="#fff" strokeWidth={7} opacity={0.35} strokeLinecap="round" /></>}</g>;
export const S0503: React.FC = () => {
  const S = useS(); const X = 960, Y = 235, W = 890, HH = 770, fy = Y + HH - 110, cbx = X + 120, cby = Y + 110, cw = 420, chh = 470;
  const ct = S.on('already') ? 1 : S.on('count', 52) ? 0 : S.on('count', 24) ? 1 : 0;
  const t = S.f - S.at('panics'), reach = S.ease('already', 26, 8);
  const pans: [number, number, number, boolean, string][] = [[0, 0, 0, false, '#8d97a6'], [1, -70, 6, false, '#a9674f'], [2, -138, 12, false, '#7f8aa0'], [3, -206, 18, true, '#b4bcc9']];
  const land: [number, number][] = [[X + 150, 12], [X + 350, -8], [X + 560, 14], [X + 730, 0]];
  return (
    <>
      <H>RefCell: checked while it runs</H>
      <RustCard code={K.REFCELL} x={100} y={250} s={38} w={820} at="ref" />
      <RustCard code={K.REFCELL_TWO} x={100} y={420} s={38} w={820} at="already" hl={[{line: 0, at: 'already', color: TH.A}, {line: 1, at: 'already', d: 20, color: C.red}]} />
      <TerminalCard x={100} y={620} w={820} s={38} cmd="" at="panics" lines={[{t: K.REFCELL_PANIC, at: 'panics', d: 34, c: C.red}]} />
      <In at="ub" x={100} y={820} w={820}><T s={42} w={800} c={C.gold}>a crash, not undefined behaviour</T><T s={34} c={C.dim} style={{marginTop: 10}}>one thread only, like <Mn>Cell</Mn></T></In>
      <Svg>
        <Room id="s53" x={X} y={Y} w={W} h={HH} floor={110} lx={0.4}>
          <rect x={cbx - 20} y={cby - 20} width={cw + 40} height={chh + 40} rx={8} fill={H_.woodL} /><rect x={cbx} y={cby} width={cw} height={chh} fill="#33241a" /><rect x={cbx} y={cby + 232} width={cw} height={18} fill={H_.wood} />
          <Jar x={cbx + 130} y={cby + chh} s={1.15} t="[7]" ls={40} fill="#b07a35" level={0.6} /><g opacity={0.9}><rect x={cbx + 246} y={cby + chh - 120} width={110} height={120} rx={8} fill="#6f8f7a" /><rect x={cbx + 246} y={cby + chh - 120} width={110} height={26} rx={8} fill="#55705f" /></g>
          {pans.map(([i, dy, dl, lid, c]) => { const q = Math.max(0, t - dl), T0 = 22, u = Math.min(1, q / T0), x0 = cbx + 230, y0 = cby + 232 + dy, [tx, tr] = land[i], x = lerp(x0, tx, u), y = u < 1 ? lerp(y0, fy + 46, u * u) - Math.sin(u * Math.PI) * 40 : fy + 46 - (q < T0 + 12 ? Math.sin(((q - T0) / 12) * Math.PI) * 26 : 0); const wob = lid && q > T0 ? Math.sin(q * 0.9) * 16 * Math.max(0, 1 - (q - T0) / 40) : 0; return <Pan key={i} x={x} y={y} rot={u * tr + wob} c={c} lid={lid} s={1.02} />; })}
          <g transform={`rotate(${t > 0 ? 0 : 0})`}><rect x={cbx + cw + 60} y={cby - 4} width={250} height={320} rx={6} fill={H_.paper} /><rect x={cbx + cw + 150} y={cby - 18} width={70} height={28} rx={6} fill={H_.iron} /><Tx x={cbx + cw + 185} y={cby + 48} s={30} c="#8a8272">borrowed</Tx><path d={`M${cbx + cw + 80},${cby + 76} h210`} stroke="#c9bfa8" strokeWidth={3} /><Tx x={cbx + cw + 185} y={cby + 176} s={150} mono c={ct ? '#b3313b' : H_.ink}>{String(ct)}</Tx></g>
          {S.on('already') ? <Guy x={lerp(X + W + 80, X + 640, reach)} y={fy + 96} who="B" s={1.35} look={-0.8} walk={reach < 0.98 ? reach * 4 : 0} hl={reach > 0.9 && t < 30 ? [-86, -176] : t >= 30 ? [-52, -190] : [-44, -74]} hr={t >= 24 ? [52, -190] : [44, -74]} mouth={t > 4 ? 'o' : 'smile'} /> : null}
        </Room>
      </Svg>
    </>
  );
};

// ------------------------------------------------------------------ S0504: the floor plan
export const S0504: React.FC = () => {
  const S = useS(); const tilt = S.ease('under', 34), X = 140, Y = 240, W = 1640, HH = 590, wall = '#cfd6df', sy = 1 - 0.14 * tilt;
  const room = (x: number, y: number, w: number, h: number, at: string, t: string, c: string, el: React.ReactNode, d = 0) => { const o = S.lin(at, 12, d); return <g opacity={0.18 + 0.82 * o}><rect x={x} y={y} width={w} height={h} fill={mix('#242a33', c, 0.22 * o)} stroke={wall} strokeWidth={11} />{el}{o > 0 ? <Tx x={x + w / 2} y={y + 36} s={38} mono c={c} o={o}>{t}</Tx> : null}</g>; };
  const top = (x: number, y: number, c: string, h: string) => <g transform={`translate(${x},${y})`}><path d="M-30,4 l-8,-26 M30,4 l8,-26" stroke={mix(c, '#101218', 0.2)} strokeWidth={13} strokeLinecap="round" /><rect x={-38} y={-9} width={76} height={30} rx={15} fill={c} /><circle r={18} fill={h} cy={2} /><path d="M-9,-15 a18,18 0 0 1 18,0 l-3,8 h-12 z" fill="#e2b48d" /></g>;
  const cor = (y: number, at: string, t: React.ReactNode, n: number, c = C.gold) => { const p = S.ease(at, 22); return p > 0 ? <g><rect x={X + 560} y={y - 34} width={(W - 560 - 560) * p} height={68} fill="#39414e" /><path d={`M${X + 560},${y - 34} h${520 * p} M${X + 560},${y + 34} h${520 * p}`} stroke={wall} strokeWidth={8} />{p > 0.9 ? <Tx x={X + W / 2} y={y} s={32} c={c}>{t}</Tx> : null}</g> : null; void n; };
  return (
    <>
      <H>The same ideas, for threads</H>
      <Svg>
        <g transform={`translate(0,${Y}) scale(1,${sy}) translate(0,${-Y})`}>
          <rect x={X - 14} y={Y - 14} width={W + 28} height={HH + 28} fill="#1a1f27" stroke={wall} strokeWidth={16} />
          {room(X, Y, 560, 190, 'threads', 'Cell', C.teal, <><rect x={X + 30} y={Y + 80} width={150} height={84} rx={10} fill="#5d6b86" /><rect x={X + 36} y={Y + 86} width={38} height={72} rx={8} fill={H_.cream} />{top(X + 330, Y + 124, TH.main, '#6a4a35')}</>, 0)}
          {room(X, Y + 200, 560, 190, 'threads', 'RefCell', C.teal, <><rect x={X + 380} y={Y + 280} width={150} height={84} rx={10} fill="#5d6b86" /><rect x={X + 486} y={Y + 286} width={38} height={72} rx={8} fill={H_.cream} />{top(X + 210, Y + 322, TH.main, '#6a4a35')}</>, 6)}
          <g opacity={0.5}><rect x={X} y={Y + 400} width={560} height={190} fill="#22352a" stroke={wall} strokeWidth={11} />{[[90, 60], [200, 110], [320, 70], [440, 120]].map(([a, b], i) => <circle key={i} cx={X + a} cy={Y + 400 + b} r={26} fill="#3f6b4a" />)}</g>
          {room(X + W - 560, Y, 560, 190, 'atomic', 'AtomicU32', TH.B, <><circle cx={X + W - 280} cy={Y + 126} r={34} fill={H_.wood} />{top(X + W - 390, Y + 126, TH.A, '#2d2422')}{top(X + W - 170, Y + 126, TH.B, '#b5803f')}</>)}
          {room(X + W - 560, Y + 200, 560, 190, 'rw', 'RwLock', TH.B, <><rect x={X + W - 400} y={Y + 290} width={240} height={70} rx={16} fill="#7a4a52" />{top(X + W - 350, Y + 322, TH.A, '#2d2422')}{top(X + W - 280, Y + 322, TH.B, '#b5803f')}{top(X + W - 210, Y + 322, TH.C, '#4a4f5e')}</>)}
          {room(X + W - 560, Y + 400, 560, 190, 'mutex', 'Mutex', TH.B, <><rect x={X + W - 250} y={Y + 480} width={170} height={86} rx={40} fill="#dfe8ec" /><rect x={X + W - 238} y={Y + 490} width={146} height={66} rx={32} fill="#9cc3cf" />{top(X + W - 380, Y + 524, TH.A, '#2d2422')}</>)}
          {cor(Y + 95, 'atomic', 'copied whole', 12)}{cor(Y + 295, 'rw', <>{S.on('wait') ? 'panics → waits' : 'panics →'}</>, 14)}
          <Tx x={X + W / 2} y={Y + 495} s={32} c={TH.B} o={S.lin('mutex', 10)}>exclusive access only</Tx>
        </g>
        {tilt > 0 ? <g opacity={Math.min(1, tilt * 2)}><Bricks x={X - 22} y={Y + (HH + 22) * sy} w={W + 44} h={128 * tilt} bw={92} bh={32} /><rect x={X - 22} y={Y + (HH + 22) * sy} width={W + 44} height={8} fill={wall} />{tilt > 0.8 ? <g opacity={seg(tilt, 0.8, 1)}><rect x={X + W / 2 - 190} y={Y + (HH + 22) * sy + 28} width={380} height={76} rx={12} fill="#12161d" /><Tx x={X + W / 2} y={Y + (HH + 22) * sy + 66} s={46} mono c={C.gold}>UnsafeCell</Tx></g> : null}</g> : null}
        {S.on('threads') ? <g opacity={S.lin('threads', 12) * (1 - tilt)}><Tx x={X + 280} y={Y + HH + 62} s={34} c={C.dim}>one thread</Tx><Tx x={X + W - 280} y={Y + HH + 62} s={34} c={C.dim}>many threads</Tx></g> : null}
      </Svg>
      <In at="under" d={20} x={100} y={940} w={1720} out="built"><T s={34} c={C.dim} center>a raw pointer, and no promises</T></In>
      <In at="built" x={100} y={940} w={1720}><T s={38} w={800} center c={C.green}>the safe types are what's built around it</T></In>
    </>
  );
};
void FONT; void rgba; void path; void Draw; void Tag; void Shelf; void Illus;
