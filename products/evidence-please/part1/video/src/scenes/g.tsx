// Arrays and non-empty lists: a chain of cells against one block (pattern); a gold head and an ordinary tail, the three
// arms of get? with pictures, folded into the short version; valid positions in green, magnify over the not sign.
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {magnify} from '@remotion/effects/magnify';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom, paintLean} from '../lean';
import {Fx, Illus, Lab, Tick} from '../motifs';
import {lerp} from '../world';
import {ARRAY, ARRAY_OUT, ARRAY_ERR1, ARRAY_GOAL, NEL, IDAHO, GET_LONG, GET_SHORT, GET_CALLS, GET_OUT, INBOUNDS, THM_THREE, THM_SIX, GET, GET4, GET4_OUT} from '../code';

// the spiders, read from the listing
const SPIDERS = Array.from(IDAHO.matchAll(/"([^"]+)"/g)).map(m => m[1]);
const two = (t: string) => { const w = t.split(' '); const k = Math.ceil(w.length / 2); return [w.slice(0, k).join(' '), w.slice(k).join(' ')]; };

// ------------------------------------------------------------------ S0601 Arrays
const TREES = Array.from(ARRAY.matchAll(/"([^"]+)"/g)).map(m => m[1]);
const ListCell: React.FC<{x: number; y: number; t: string; lit?: number; o?: number}> = ({x, y, t, lit = 0, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={4} y={8} width={170} height={76} rx={10} fill="#000" opacity={0.35} />
    <rect x={0} y={0} width={170} height={76} rx={10} fill={rgba(C.gold, 0.16 + 0.3 * lit)} stroke={C.gold} strokeWidth={3} />
    <line x1={118} y1={0} x2={118} y2={76} stroke={C.gold} strokeWidth={2} opacity={0.7} />
    <text x={59} y={48} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26}>{t}</text>
    <circle cx={144} cy={38} r={7} fill={C.blue} />
  </g>
);
export const S0601: React.FC = () => {
  const S = useS();
  const POS = [{x: 120, y: 330}, {x: 360, y: 500}, {x: 590, y: 300}, {x: 820, y: 470}];
  const CW = 115, SX = 120, SY = 620, TH = 80;
  const gather = S.ease('block', 22);
  const at = (i: number) => ({x: lerp(POS[i].x, SX + i * CW, gather), y: lerp(POS[i].y, SY, gather)});
  const chain = S.ease('lists', 14);
  // the marker follows the pointers one hop at a time
  const hop = S.on('follow') ? Math.min(3, Math.floor((S.f - S.at('follow')) / 14)) : 0;
  const hopP = S.on('follow') ? S.ease(S.at('follow') + hop * 14, 10) : 0;
  const band = S.ease('block', 26, 16);
  // on the strip: jumps straight to a cell
  const jumpTo = S.on('elm') ? 2 : S.on('step', 34) ? 7 : S.on('step') ? 4 : 0;
  const jP = S.on('elm') ? S.ease('elm', 12) : S.on('step', 34) ? S.ease('step', 12, 34) : S.ease('step', 12);
  const jumpFrom = S.on('elm') ? 7 : S.on('step', 34) ? 4 : 0;
  const mxStrip = lerp(SX + jumpFrom * CW + CW / 2, SX + jumpTo * CW + CW / 2, jP);
  const arc = Math.sin(Math.PI * jP) * 60;
  const strip = S.on('block', 30);
  const copy = S.ease('copy', 16) * (1 - S.ease('place', 14));
  const inPlace = S.ease('place', 12, 10);
  const L = ARRAY.split('\n');
  const R = ARRAY_OUT.split('\n');
  return (<>
    <H at="lists" color={C.gold}>Arrays</H>
    {/* the chain of cells */}
    <Svg style={{opacity: chain}}>
      {gather < 1 ? [0, 1, 2].map(i => {
        const a = at(i), b = at(i + 1);
        return <path key={i} d={`M${a.x + 144},${a.y + 38} C${a.x + 230},${a.y + 38} ${b.x - 60},${b.y + 38} ${b.x - 4},${b.y + 38}`} fill="none" stroke={C.blue} strokeWidth={3} opacity={(1 - gather) * S.ease('chain', 14)} markerEnd="" />;
      }) : null}
      {gather < 1 ? [0, 1, 2].map(i => { const b = at(i + 1); return <polygon key={i} points={`${b.x - 2},${b.y + 38} ${b.x - 16},${b.y + 30} ${b.x - 16},${b.y + 46}`} fill={C.blue} opacity={(1 - gather) * S.ease('chain', 14)} />; }) : null}
      {TREES.map((t, i) => { const p = at(i); return gather < 1 ? <ListCell key={i} x={p.x} y={p.y} t={t} lit={!S.on('block') && S.on('follow') && hop === i ? hopP : 0} /> : null; })}
      {S.on('follow') && !S.on('block') ? (() => { const a = at(Math.max(0, hop - 1)), b = at(hop); const p = hop === 0 ? 1 : hopP; const x = lerp(a.x, b.x, p) + 59, y = lerp(a.y, b.y, p) - 14 - Math.sin(Math.PI * p) * 30; return <polygon points={`${x},${y} ${x - 16},${y - 26} ${x + 16},${y - 26}`} fill={C.green} />; })() : null}
    </Svg>
    {S.on('follow') && !S.on('block') ? <Lab x={120} y={640} s={24} c={C.dim} wt={600} o={S.ease('follow', 12)}>{`pointers followed: ${hop}`}</Lab> : null}
    {/* one unbroken block: one cell repeated edge to edge */}
    {S.on('block') ? <>
      <div style={{position: 'absolute', left: SX, top: SY, width: 920, height: TH, clipPath: `inset(0 ${100 - band * 100}% 0 0)`}}>
        <Fx w={920} h={TH} effects={[pattern({scale: 1, cropRight: 920 - CW, cropBottom: 0, wrap: false})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: TH, boxSizing: 'border-box', borderTop: `3px solid ${C.gold}`, borderBottom: `3px solid ${C.gold}`, borderLeft: `3px solid ${rgba(C.gold, 0.6)}`, background: rgba(C.gold, 0.1)}} />
        </Fx>
      </div>
      <Svg>
        {gather > 0 ? TREES.map((t, i) => { const p = at(i); const lit = (S.on('elm') && i === 2 ? S.ease('elm', 10, 10) : 0); return <g key={i}>
          <rect x={p.x + 3} y={p.y + 3} width={CW - 6} height={TH - 6} fill={rgba(C.gold, 0.18 + 0.3 * lit)} />
          <text x={p.x + CW / 2} y={p.y + 50} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26}>{i === 2 && inPlace > 0.5 ? 'ash' : t}</text>
          {i === 2 && inPlace > 0 ? <rect x={p.x + 3} y={p.y + 3} width={CW - 6} height={TH - 6} fill="none" stroke={C.green} strokeWidth={4} opacity={inPlace} /> : null}
        </g>; }) : null}
        {Array.from({length: 8}, (_, i) => <text key={i} x={SX + i * CW + CW / 2} y={SY + TH + 30} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontSize={22} opacity={band}>{i}</text>)}
        {strip ? <polygon points={`${mxStrip},${SY - 8 - arc} ${mxStrip - 16},${SY - 34 - arc} ${mxStrip + 16},${SY - 34 - arc}`} fill={C.green} opacity={S.ease('block', 10, 30)} /> : null}
      </Svg>
      {S.on('step') ? <Lab x={SX} y={SY - 110} s={24} c={C.dim} wt={600} o={S.ease('step', 12) * (1 - S.ease('copy', 10))}>any position: one step</Lab> : null}
    </> : null}
    {/* a changed copy, withdrawn when nothing else refers to it */}
    {copy > 0 ? <Svg style={{opacity: copy}}>
      {TREES.map((t, i) => <g key={i} transform={`translate(${SX + i * CW},${SY + 130 + (1 - S.ease('copy', 16)) * 30})`}>
        <rect x={0} y={0} width={CW} height={TH} fill={rgba(C.gold, i === 2 ? 0.35 : 0.12)} stroke={C.gold} strokeWidth={2.5} />
        <text x={CW / 2} y={50} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26}>{i === 2 ? 'ash' : t}</text>
      </g>)}
      <text x={SX + 4 * CW + 20} y={SY + 130 + 50} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>a changed copy</text>
    </Svg> : null}
    {S.on('place') ? <Lab x={SX + 4 * CW + 20} y={SY - 50} s={24} c={C.green} wt={700} o={inPlace}>changed in place</Lab> : null}
    {S.on('copy') ? <Illus x={860} y={SY + 140} o={S.ease('copy', 12)} /> : null}
    {/* the code */}
    <LeanCard x={1120} y={250} w={720} s={28} at="hash" lines={[L[0], L[1], L[2], {t: L[3], at: 'size'}, {t: L[4], at: 'elm'}, {t: L[5], at: 'eight'}]}
      marks={[{at: 'hash', line: 2, a: 2, b: 3, c: C.gold}, {at: 'eight', line: 6, a: L[5].indexOf('[8]'), b: L[5].indexOf('[8]') + 3, c: C.red, wave: true}]} />
    <Info x={1120} y={570} w={720} s={26} at="size" lines={[{t: R[0]}, {t: R[1], at: 'elm'}]} />
    <Nope x={1120} y={710} w={720} s={22} at="eight" msg={[ARRAY_ERR1, '  …', ARRAY_GOAL]} />
    {S.on('eight') ? <Illus x={1840 - 190} y={718} t="output trimmed" o={S.ease('eight', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 A head and a tail
const Spider: React.FC<{x: number; y: number; w: number; h: number; t: string; head?: boolean; o?: number; lit?: number; s?: number}> = ({x, y, w, h, t, head, o = 1, lit = 0, s = 20}) => {
  if (o <= 0) return null;
  const [a, b] = two(t);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 12, boxSizing: 'border-box',
      background: head ? `linear-gradient(180deg, ${rgba(C.gold, 0.45 + 0.3 * lit)}, ${rgba(C.gold, 0.25 + 0.3 * lit)})` : rgba(C.gold, 0.12 + 0.3 * lit),
      border: `${head ? 4 : 2.5}px solid ${C.gold}`, boxShadow: head ? `0 10px 26px rgba(0,0,0,0.45), 0 0 ${20 * lit}px ${rgba(C.gold, 0.5)}` : '0 8px 18px rgba(0,0,0,0.35)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: s, fontWeight: 700, color: C.text, lineHeight: 1.2, textAlign: 'center'}}>
      <span>{a}</span><span>{b}</span>
    </div>
  );
};
export const S0602: React.FC = () => {
  const S = useS();
  const HX = 100, HY = 440, HW = 260, HH = 110;
  const TX = (i: number) => 400 + i * 190, TY = 447, TW = 175, THh = 96;
  const show = S.ease('head', 14);
  const tailIn = S.ease('tail', 14);
  const emptied = S.ease('always', 14) * (1 - S.ease('idaho', 14));
  const L = GET_LONG.split('\n');
  const SH = GET_SHORT.split('\n');
  const arm = S.on('short') ? 0 : S.on('else') ? 3 : S.on('empty') ? 2 : S.on('zero') ? 1 : 0;
  const pic = S.ease('zero', 14) * (1 - S.ease('short', 12));
  // mini pictures for each arm
  const MX = 1270, MY = 640;
  const mini = (x: number, y: number, t: string, head: boolean, lit = 0, dashed = false) => (
    <div style={{position: 'absolute', left: x, top: y, width: head ? 110 : 90, height: 60, borderRadius: 10, boxSizing: 'border-box', border: `${dashed ? 2.5 : 3}px ${dashed ? 'dashed' : 'solid'} ${dashed ? C.slate : C.gold}`, background: dashed ? 'none' : rgba(C.gold, head ? 0.4 + 0.3 * lit : 0.14 + 0.3 * lit), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, color: dashed ? C.slate : C.text}}>{t}</div>
  );
  return (<>
    <H at="own" color={C.gold}>A head and a tail</H>
    <LeanCard x={100} y={250} w={720} s={24} at="nel" lines={NEL.split('\n')}
      hl={[{at: 'head', a: 2, b: 2, c: C.gold, until: 'tail'}, {at: 'tail', a: 3, b: 3, c: C.teal, until: 'always'}]} />
    {/* the spiders */}
    <Spider x={HX} y={HY} w={HW} h={HH} t={SPIDERS[0]} head o={show} s={22} lit={arm === 1 ? 1 : 0} />
    {S.on('head') ? <Lab x={HX} y={HY - 38} s={22} c={C.gold} wt={700} o={show}>head</Lab> : null}
    {SPIDERS.slice(1).map((t, i) => <Spider key={i} x={TX(i)} y={TY + 30 * emptied} w={TW} h={THh} t={t} o={tailIn * S.ease('tail', 10, i * 4) * (1 - emptied)} lit={arm === 3 && i === 0 ? 1 : 0} />)}
    {S.on('tail') ? <Lab x={TX(0)} y={TY - 45} s={22} c={C.teal} wt={700} o={tailIn}>tail: an ordinary list, maybe empty</Lab> : null}
    {emptied > 0 ? <div style={{position: 'absolute', left: TX(0), top: TY, width: 4 * 190 - 15, height: THh, borderRadius: 12, border: `2.5px dashed ${rgba(C.slate, 0.7)}`, opacity: emptied, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.slate}}>tail empty: still a non-empty list</div> : null}
    {S.on('idaho') ? <Lab x={TX(3) + TW + 20} y={TY + 30} s={24} c={C.dim} wt={700} o={S.ease('idaho', 12, 8)}>five</Lab> : null}
    {S.on('idaho') ? <Illus x={1260} y={TY - 40} t="sketch" o={S.ease('idaho', 12)} /> : null}
    {/* the three arms, then the short version */}
    <LeanCard x={100} y={620} w={1130} s={24} at="three"
      lines={[L[0], L[1], {t: L[2], out: 'short'}, {t: L[3], out: 'short'}, {t: SH[2], at: S.at('short', 10)}]}
      hl={[{at: 'zero', a: 2, b: 2, c: C.gold, until: 'empty'}, {at: 'empty', a: 3, b: 3, c: C.slate, until: 'else'}, {at: 'else', a: 4, b: 4, c: C.teal, until: 'short'}, {at: S.at('short', 16), a: 5, b: 5, c: C.green}]} />
    {pic > 0 ? <div style={{position: 'absolute', left: MX, top: MY - 40, width: 560, height: 280, opacity: pic}}>
      <div style={{position: 'absolute', left: 0, top: 0, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>{arm === 1 ? 'position 0: the head' : arm === 2 ? 'past 0, empty tail: nothing' : 'past 0: one less, in the tail'}</div>
      {arm === 1 ? <>{mini(0, 60, 'head', true, 1)}{[0, 1, 2].map(i => mini(130 + i * 100, 60, '', false))}
        <div style={{position: 'absolute', left: 20, top: 140, fontFamily: MONO, fontSize: 26, color: C.text, whiteSpace: 'pre'}}>{paintLean('some xs.head', 'a1')}</div></> : null}
      {arm === 2 ? <>{mini(0, 60, 'head', true)}{mini(130, 60, '[ ]', false, 0, true)}
        <div style={{position: 'absolute', left: 20, top: 140, fontFamily: MONO, fontSize: 26, color: C.text, whiteSpace: 'pre'}}>{paintLean('none', 'a2')}</div></> : null}
      {arm === 3 ? (() => { const p = S.ease('else', 20, 6); return <>
        <div style={{opacity: 1 - 0.75 * p, transform: `translateY(${-20 * p}px)`}}>{mini(0, 60, 'head', true)}</div>
        {[0, 1, 2].map(i => mini(130 + i * 100, 60, i === 0 ? 'h' : 't', false, i === 0 ? p : 0))}
        <div style={{position: 'absolute', left: 20, top: 140, fontFamily: MONO, fontSize: 26, color: C.text, whiteSpace: 'pre'}}>{paintLean('n + 1  →  n', 'a3')}</div></>; })() : null}
    </div> : null}
    {/* replies */}
    <LeanCard x={1270} y={620} w={570} s={24} at={S.at('short', 24)} lines={GET_CALLS.split('\n')} />
    <Info x={1270} y={770} w={570} s={24} at={S.at('short', 36)} lines={GET_OUT.split('\n')} />
    {S.on('short', 24) ? <Illus x={1840 - 170} y={580} t="for example" o={S.ease('short', 12, 24)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 In bounds, by proof
export const S0603: React.FC = () => {
  const S = useS();
  const HX = 100, HY = 250, HW = 210, HH = 92;
  const TX = (i: number) => 350 + i * 170, TW = 158;
  const cx = (k: number) => (k === 0 ? HX + HW / 2 : TX(k - 1) + TW / 2);
  const n = S.on('tail') ? 4 : S.on('two') ? 1 : S.on('one') ? 0 : 4; // tail cells shown
  const nP = S.on('tail') ? S.ease('tail', 12) : S.on('two') ? S.ease('two', 12) : S.on('one') ? S.ease('one', 12) : 1;
  const green = S.on('one');
  const br = S.ease('tail', 16, 10);
  // the code, inside the lens's frame
  const FX = 100, FY = 470, FW = 1100, FH = 500;
  const s = 24;
  const g = leanGeom(0, 0, s);
  const I = INBOUNDS.split('\n'), G = GET.split('\n');
  const lines = [{t: I[0], at: 'inb'}, {t: I[1], at: 'inb'}, {t: '', at: 'decide'}, {t: THM_THREE, at: 'decide'}, {t: THM_SIX, at: 'five'}, {t: '', at: 'entry'},
    ...G.map(t => ({t, at: 'entry' as string | number})), {t: GET4, at: S.at('entry', 24)}];
  const neg = THM_SIX.indexOf('¬');
  const end5 = THM_SIX.indexOf(' := by');
  const lens = interpolate(S.f, [S.at('not'), S.at('not', 12), S.at('not', 70), S.at('not', 84)], [0, 1, 1, 0], CL);
  const arch = S.ease('not', 18, 14);
  const lx0 = g.col(neg + 1), lx1 = g.col(end5), ly = g.line(5);
  const marker = S.on('five') ? 5 : S.on('decide') ? 2 : -1;
  const mx = marker < 0 ? 0 : marker <= 4 ? cx(marker) : TX(3) + TW + 90;
  const mP = S.on('five') ? S.ease('five', 12) : S.ease('decide', 12);
  return (<>
    <H at={0} color={C.green}>In bounds, by proof</H>
    <Spider x={HX} y={HY} w={HW} h={HH} t={SPIDERS[0]} head s={20} />
    {SPIDERS.slice(1).map((t, i) => <Spider key={i} x={TX(i)} y={HY + 6} w={TW} h={HH - 12} t={t} o={i < n ? (i === n - 1 ? nP : 1) : S.on('one') ? 0 : 1} />)}
    <Svg>
      {[0, 1, 2, 3, 4].map(k => { const vis = k <= n || !S.on('one'); const ok = green && k <= n; return vis ? <text key={k} x={cx(k)} y={HY + HH + 34} textAnchor="middle" fill={ok ? C.green : C.slate} fontFamily={MONO} fontSize={26} fontWeight={ok ? 700 : 400}>{k}</text> : null; })}
      {br > 0 ? <g opacity={br}>
        <path d={`M${TX(0)},${HY + HH + 50} v10 H${TX(3) + TW} v-10`} fill="none" stroke={C.teal} strokeWidth={3} />
        <text x={TX(3) + TW + 16} y={HY + HH + 66} fill={C.teal} fontFamily={MONO} fontSize={24}>xs.tail.length = 4</text>
      </g> : null}
      {marker >= 0 ? <g opacity={mP} transform={`translate(${mx},${HY - 14})`}>
        <polygon points="0,0 -16,-26 16,-26" fill={marker <= 4 ? C.green : C.red} />
        {marker > 4 ? <rect x={-TW / 2} y={18} width={TW} height={HH - 12} rx={12} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="10 8" /> : null}
        {marker > 4 ? <text x={0} y={HY + HH + 34 - (HY - 14)} textAnchor="middle" fill={C.red} fontFamily={MONO} fontSize={26} fontWeight={700}>5</text> : null}
      </g> : null}
    </Svg>
    {S.on('one') && !S.on('tail', 30) ? <Lab x={1260} y={HY + 20} w={560} s={24} c={C.green} wt={700} o={S.ease('one', 12)}>{n === 0 ? 'one entry: only 0' : 'two entries: 0 and 1'}</Lab> : null}
    {S.on('tail', 30) ? <Lab x={1260} y={HY + 20} w={560} s={24} c={C.green} wt={700} o={S.ease('tail', 12, 30)}>valid: no more than the tail's length</Lab> : null}
    <Fx x={FX} y={FY} w={FW} h={FH} effects={[magnify({center: [((g.col(neg) + lx1) / 2) / FW, (ly + g.lh / 2) / FH], magnification: 130, size: 240, feather: 14, opacity: lens})]}>
      <LeanCard x={0} y={0} w={FW - 10} s={s} lines={lines} at="inb"
        hl={[{at: 'decide', a: 4, b: 4, c: C.green, until: 'five'}, {at: 'five', a: 5, b: 5, c: C.green, until: 'entry'}, {at: S.at('entry', 24), a: 12, b: 12, c: C.gold}]} />
      {arch > 0 ? <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M${lx0 - 2},${ly + g.lh - 6} q0,10 10,10 H${lerp(lx0 + 8, lx1 - 8, arch)}`} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={2.5} />
        {arch >= 1 ? <path d={`M${lx1 - 8},${ly + g.lh + 4} q10,0 10,-10`} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={2.5} /> : null}
      </svg> : null}
    </Fx>
    <Tick x={1210} y={FY + g.line(4) - 4} at="decide" d={16} s={34} />
    <Tick x={1210} y={FY + g.line(5) - 4} at="five" d={16} s={34} />
    {S.on('not') ? <Lab x={1260} y={FY + g.line(5) - 4} w={580} s={24} c={C.gold} wt={700} o={S.ease('not', 12, 20) * (1 - S.ease('entry', 10))}>¬ covers everything after it</Lab> : null}
    <Info x={1260} y={FY + g.line(12) - 60} w={580} s={26} at={S.at('entry', 40)} lines={[GET4_OUT]} />
    {S.on('entry', 40) ? <Lab x={1260} y={FY + g.line(12) + 44} s={22} c={C.dim} wt={600} o={S.ease('entry', 12, 46)}>the entry itself: no some</Lab> : null}
    {S.on('entry', 24) ? <Illus x={1670} y={FY + g.line(12) - 96} t="for example" o={S.ease('entry', 12, 24)} /> : null}
  </>);
};
