// "What the call does".
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Control, Folder, Hall, Ln, PAPER, PAPER2, INK, INK2, Stand, Tx, mono, mix, dk, lerp, smooth, cl01, BTN, TXT, SEL, BRASS, DESKY} from '../world';
import type {Kind} from '../world';
import {IMPL_BUTTON, IMPL_SELECT, SZ_BOXB, SZ_DYN, SHOW, SHOW_BTN, SHOW_SEL, CALL_ITEM, INLINED, VALUE, LOOP_CALL} from '../code';

/** Camera keys: [frame, cx, cy, zoom]; eased between keys. */
const camAt = (f: number, K: [number, number, number, number][]) => {
  if (f <= K[0][0]) return K[0].slice(1) as [number, number, number];
  for (let i = 1; i < K.length; i++) {
    if (f <= K[i][0]) {
      const a = K[i - 1], b = K[i], t = smooth((f - a[0]) / Math.max(1, b[0] - a[0]));
      return [lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)] as [number, number, number];
    }
  }
  return K[K.length - 1].slice(1) as [number, number, number];
};
/** A path drawn on from 0 to p. */
const Draw: React.FC<{d: string; p: number; c: string; w?: number; o?: number; dash?: string; cap?: 'round' | 'butt'}> = ({d, p, c, w = 6, o = 1, dash, cap = 'round'}) =>
  p <= 0 ? null : <path d={d} pathLength={1} stroke={c} strokeWidth={w} fill="none" strokeLinecap={cap} opacity={o} strokeDasharray={dash ?? `${p} 1`} />;
const Head: React.FC<{x: number; y: number; a: number; c: string; o?: number}> = ({x, y, a, c, o = 1}) => <path d="M0,0 L-18,-10 L-18,10 Z" transform={`translate(${x},${y}) rotate(${a})`} fill={c} opacity={o} />;

// ------------------------------------------------------------------ S0601 Two pointers
export const S0601: React.FC = () => {
  const S = useS();
  const [cx, cy, k] = camAt(S.f, [
    [S.at('how'), 960, 560, 1], [S.at('val'), 960, 560, 1], [S.at('val', 26), 450, 780, 1.5], [S.at('tab', -4), 450, 780, 1.5],
    [S.at('tab', 20), 960, 470, 1.2], [S.at('tab', 46), 1400, 730, 1.45], [S.at('where'), 1400, 730, 1.45], [S.at('where', 24), 1480, 860, 1.4],
    [S.at('sixteen', -6), 1480, 860, 1.4], [S.at('sixteen', 22), 960, 560, 1],
  ]);
  const open = S.ease('two', 26), sp = lerp(765, 960, open); // spine x
  const th = open * Math.PI, cw = 390 * Math.cos(th); // the cover, turning on the spine
  const FY = 330, FH = 247;
  const gold = S.ease('val', 30, 6), viol = S.ease('tab', 34, 14), row = S.ease('where', 20, 4);
  const goldD = `M${sp - 195},${FY + FH / 2 - 10} C${sp - 230},540 470,560 440,696`;
  const violD = `M${sp + 195},${FY + FH / 2 - 10} C${sp + 230},540 1380,560 1390,646`;
  const g = rustGeom(1180, 810, 22), rowD = `M1550,718 C1640,718 1640,${g.lineY(1) - 40} 1560,${g.lineY(1) + 4}`;
  const meas = S.ease('sixteen', 14, 18), eight = S.ease('eight', 14), forgot = S.ease('forgot', 16);
  const glow = 0.5 + 0.5 * Math.sin((S.f - S.at('forgot')) / 7);
  return (<>
    <H at="how" color={C.violet}>Two pointers</H>
    <div style={{position: 'absolute', left: 0, top: 180, width: 1920, height: 840, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: -180, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * k}px,${560 - cy * k}px) scale(${k})`}}>
        <Svg>
          {/* the two ends */}
          <Draw d={goldD} p={gold} c={C.gold} w={12} cap="butt" />
          <Draw d={violD} p={viol} c={C.violet} w={12 + 4 * glow * forgot} cap="butt" />
          {/* the value */}
          <g opacity={S.ease('val', 14, 18)} transform={`translate(170,700)`}>
            <rect x={6} y={8} width={540} height={190} rx={10} fill="#000" opacity={0.35} /><rect width={540} height={190} rx={10} fill={PAPER} stroke={C.gold} strokeWidth={5} />
            <Tx x={20} y={40} s={22} a="start" c={INK2}>the value</Tx>
            <Tx x={20} y={92} s={26} a="start" m c={INK}>{VALUE}</Tx>
            <Control kind="Button" x={150} y={116} w={240} p={S.ease('val', 20, 24)} s={0.92} />
          </g>
          {/* the table */}
          <g opacity={S.ease('tab', 12, 40)}>
            <rect x={1236} y={656} width={320} height={110} rx={8} fill="#000" opacity={0.35} />
            <rect x={1230} y={650} width={320} height={110} rx={8} fill={PAPER} stroke={C.violet} strokeWidth={5} />
            <Tx x={1390} y={686} s={22} c={INK2}>table for Button</Tx>
            <path d="M1240,700 H1540" stroke={INK2} strokeWidth={2} />
            <g opacity={row}><rect x={1240} y={702} width={300} height={50} fill={rgba(C.violet, 0.16)} /><Tx x={1262} y={738} s={28} a="start" m c={INK}>draw</Tx><circle cx={1520} cy={727} r={8} fill={C.violet} /></g>
          </g>
          <Draw d={rowD} p={S.ease('where', 18, 12)} c={C.violet} w={5} />
          {S.ease('where', 18, 12) > 0.98 ? <Head x={1560} y={g.lineY(1) + 4} a={160} c={C.violet} /> : null}
          {/* the folder, opened out */}
          <g>
            <rect x={sp + 6} y={FY - FH / 2 + 8} width={390} height={FH} rx={10} fill="#000" opacity={0.35} />
            <rect x={sp} y={FY - FH / 2} width={390} height={FH} rx={10} fill={PAPER} />
            <g opacity={cl01(open * 3 - 1)}>
              <rect x={sp + 40} y={FY - 40} width={310} height={110} rx={8} fill={rgba(C.violet, 0.14)} stroke={C.violet} strokeWidth={4} />
              <Tx x={sp + 195} y={FY + 26} s={30} c={INK}>table</Tx>
            </g>
            {cw < 0 ? <g>
              <rect x={sp + cw} y={FY - FH / 2} width={-cw} height={FH} rx={10} fill={mix(PAPER, PAPER2, 0.6)} />
              <g opacity={cl01(open * 3 - 2)}>
                <rect x={sp - 350} y={FY - 40} width={310} height={110} rx={8} fill={rgba(C.gold, 0.16)} stroke={C.gold} strokeWidth={4} />
                <Tx x={sp - 195} y={FY + 26} s={30} c={INK}>value</Tx>
              </g>
            </g> : <g>
              <rect x={sp} y={FY - FH / 2} width={Math.max(2, cw)} height={FH} rx={10} fill="#3d4a5f" />
              <rect x={sp} y={FY - FH / 2} width={Math.max(2, Math.min(cw, 52))} height={FH} rx={10} fill={dk('#3d4a5f', 0.38)} />
              {cw > 300 ? <><rect x={sp + 70} y={FY - 40} width={290} height={80} rx={8} fill={PAPER} /><text x={sp + 215} y={FY + 12} fontFamily={mono} fontSize={30} fontWeight={700} fill={INK} textAnchor="middle">Box&lt;dyn Draw&gt;</text></> : null}
            </g>}
            <rect x={sp - 4} y={FY - FH / 2} width={8} height={FH} fill={dk('#3d4a5f', 0.5)} />
          </g>
          {/* the measure */}
          <g opacity={meas}>
            <rect x={566} y={448} width={120} height={44} rx={22} fill={C.gold} /><Tx x={626} y={479} s={24} c="#1b1508">8 bytes</Tx>
            <rect x={1236} y={448} width={120} height={44} rx={22} fill={C.violet} /><Tx x={1296} y={479} s={24} c="#120d1d">8 bytes</Tx>
          </g>
        </Svg>
        {S.on('where', 6) ? <RustCard x={1180} y={810} w={640} s={22} code={IMPL_BUTTON} at="where" d={6} border={BTN} hl={[{line: 1, at: 'where', d: 30, color: C.violet}]} /> : null}
        {meas > 0 ? <Ln x={960 - SZ_DYN.length * 0.3 * 30} y={520} t={SZ_DYN} s={30} bg o={meas} /> : null}
        {eight > 0 ? <>
          <Svg><g opacity={eight} transform="translate(900,640)">
            <path d="M-60,44 C-64,80 -50,110 -56,150" stroke={C.gold} strokeWidth={10} fill="none" />
            <rect x={-80} y={-48} width={160} height={96} rx={8} fill="#3d4a5f" /><rect x={-80} y={-48} width={24} height={96} rx={6} fill={dk('#3d4a5f', 0.38)} />
            <rect x={-46} y={-20} width={116} height={40} rx={5} fill={PAPER} /><text x={12} y={8} fontFamily={mono} fontSize={22} fontWeight={700} fill={INK} textAnchor="middle">Button</text>
          </g></Svg>
          <Ln x={900 - SZ_BOXB.length * 0.3 * 26} y={810} t={SZ_BOXB} s={26} bg o={eight} />
        </> : null}
      </div>
    </div>
    {forgot > 0 ? <>
      <Illus x={170} y={916} t="simplified" o={forgot} />
      <Lab x={1572} y={656} w={270} s={22} c={C.dim} o={forgot}>the real table holds a few more entries</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Settled in advance
const Copy: React.FC<{x: number; y: number; w: number; name: string; body: string; c: string; o?: number; dy?: number; swap?: number}> = ({x, y, w, name, body, c, o = 1, dy = 0, swap = 0}) => (
  <div style={{position: 'absolute', left: x, top: y + dy, width: w, height: 140, opacity: o, background: '#1b1e25', border: `3px solid ${c}`, borderRadius: 14, boxShadow: '0 10px 30px rgba(0,0,0,.45)', fontFamily: mono}}>
    <div style={{position: 'absolute', left: 24, top: 16, fontSize: 28, fontWeight: 700, color: c}}>{name}</div>
    <div style={{position: 'absolute', left: 54, top: 78, fontSize: 26, color: C.text, opacity: 1 - swap, whiteSpace: 'pre'}}>{body}</div>
    {swap > 0 ? <div style={{position: 'absolute', left: 54, top: 78, fontSize: 24, color: C.text, opacity: swap, whiteSpace: 'pre'}}>{INLINED}</div> : null}
  </div>
);
export const S0602: React.FC = () => {
  const S = useS();
  const deal = S.ease('copy', 24), cards = S.on('copy');
  const LX = lerp(620, 120, deal), RX = lerp(620, 1100, deal), CY = lerp(230, 420, deal);
  const lines = S.ease('exact', 18, 12);
  // inlining: the body comes up into the caller as the bellows closes
  const close = smooth(S.lin('right', 54, 6)), gone = S.ease('inl', 14, -6);
  const top0 = 700, top = lerp(top0, 562, close), gap = top - 562;
  const sw = S.ease('inl', 14, 0);
  return (<>
    <H at="gen" color={C.teal}>Settled in advance</H>
    {!cards || deal < 1 ? <RustCard x={620} y={230} w={680} s={26} code={`${SHOW} {\n    ${CALL_ITEM}\n}`} at="gen" out="copy" /> : null}
    <Illus x={1330} y={236} t="illustration" o={S.ease('gen', 12, 10)} />
    {S.on('sees') ? <>
      <Lab x={620} y={404} s={26} c={BTN} o={S.ease('sees', 12) * (1 - deal)} mono>{SHOW_BTN}</Lab>
      <Lab x={1000} y={404} s={26} c={SEL} o={S.ease('sees', 12, 10) * (1 - deal)} mono>{SHOW_SEL}</Lab>
    </> : null}
    {cards ? <>
      <Copy x={LX} y={CY} w={700} name={SHOW_BTN} body={CALL_ITEM} c={BTN} o={deal} swap={sw} />
      <Copy x={RX} y={CY} w={720} name={SHOW_SEL} body={CALL_ITEM} c={SEL} o={deal} />
    </> : null}
    {/* the bellows: zigzag folds fill the gap as it closes */}
    {S.on('right') && gap > 1 ? (
      <Fx x={150} y={562} w={640} h={140} effects={[zigzag({colors: ['#2b211b', '#8b6a4a'], direction: 'horizontal', thickness: 9, gap: 0, amplitude: 22, wavelength: 64, maskToSourceAlpha: true} as any)]}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 640, height: gap, background: '#000', borderRadius: 6}} />
      </Fx>
    ) : null}
    <Svg>
      {[[460, BTN, S.on('right')], [1460, SEL, false]].map(([x, c, b]) => b ? null : <g key={String(x)} opacity={lines}>
        <path d={`M${x},562 V${lerp(562, 690, lines)}`} stroke={c as string} strokeWidth={6} /><Head x={x as number} y={lerp(562, 698, lines)} a={90} c={c as string} />
      </g>)}
    </Svg>
    {S.on('exact') ? <>
      <RustCard x={120} y={top} w={700} s={22} code={IMPL_BUTTON} at="exact" border={BTN} style={{opacity: 1 - gone}} />
      <RustCard x={1080} y={700} w={760} s={22} code={IMPL_SELECT} at="exact" d={8} border={SEL} />
    </> : null}
    {S.on('static') ? <Lab x={0} y={930} w={1920} center s={32} c={C.teal} o={S.ease('static', 14)}>static dispatch: chosen while compiling</Lab> : null}
    {S.on('inl') ? <Lab x={120} y={330} s={28} c={C.gold} o={S.ease('inl', 12, 8)}>inlined: the body in place of the call</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Settled on the way
const KINDS: [Kind, string][] = [['Button', BTN], ['TextField', TXT], ['SelectBox', SEL]];
export const S0603: React.FC = () => {
  const S = useS();
  const XS = [720, 1060, 1400], OX = 1700, BY = 860, SS = 0.9;
  const deskX = 250, deskY = 500; // where the call sits
  const tableY = BY + DESKY * SS, ctlY = 330;
  // three strikes: [start, first jump, second jump]
  const st = [S.at('follow'), S.at('dyn', 6), S.at('dyn', 54)];
  const seg = (i: number) => { const a = st[i], b = i === 0 ? S.at('find') : a + 12, c = i === 0 ? S.at('go', 14) : a + 26; return S.f >= a && S.f < b ? 1 : S.f >= b && S.f < c ? 2 : 0; };
  const hit = (i: number) => cl01((S.f - (i === 0 ? S.at('go') : st[i] + 18)) / 14);
  const cur = [0, 1, 2].findIndex(i => seg(i) > 0);
  const FX = {x: 0, y: 180, w: 1920, h: 820};
  const uv = (x: number, y: number): [number, number] => [x / FX.w, (y - FX.y) / FX.h];
  const fx = cur < 0 ? [] : [lightning({lightningType: 'strike', origin: seg(cur) === 1 ? uv(deskX + 150, deskY + 10) : uv(XS[cur], tableY - 20), direction: seg(cur) === 1 ? uv(XS[cur] - 40, tableY) : uv(XS[cur], ctlY + 70),
    conductivityState: 3 + cur * 5 + Math.floor((S.f - st[cur]) / 3), coreColor: '#ffffff', coreRadius: 3, glowColor: '#9fb8ff', glowRadius: 36, glowOpacity: 0.85, seed: 11 + cur} as any)];
  const marker = cur >= 0 ? cur : S.on('dyn', 54) ? 2 : S.on('dyn', 6) ? 1 : 0;
  const markerX = lerp(XS[Math.max(0, marker - 1)], XS[marker], S.on('dyn', 6) ? smooth((S.f - st[marker]) / 10) : 1);
  const cost = S.ease('cost', 20), open = S.ease('open', 24), nb = S.ease('nobody', 18);
  const serve = S.ease('serve', 18);
  return (<>
    <Hall floor={700} front={880} light={0.32} pools={[...XS.map((x, i) => ({x, y: 800, r: 200, o: 0.2 + 0.8 * hit(i)})), {x: OX, y: 800, r: 200, o: 0.6 * open}]} />
    <H at="cant" color={C.violet}>Settled on the way</H>
    <Svg>
      {/* the conductor's desk */}
      <path d={`M${deskX - 130},${deskY + 60} h260 l-20,${BY - deskY - 60} h-220 Z`} fill="#2a1d16" /><rect x={deskX - 140} y={deskY + 48} width={280} height={18} rx={4} fill="#5b4030" />
      {/* one dashed line to every stand, the empty one too */}
      {[...XS, OX].map((x, i) => <path key={x} d={`M${deskX + 150},${deskY + 10} L${x},${tableY - 40}`} stroke={C.dim} strokeWidth={3} strokeDasharray="8 10" opacity={serve * (i === 3 ? nb : 1) * (1 - cost) * 0.8} />)}
      {XS.map((x, i) => <Stand key={x} x={x} y={BY} s={SS} lamp={hit(i)} dark={0.4 * (1 - hit(i))}>
        <Folder x={0} y={-4} s={0.56} plate={false} ribbons={0.5} c={mix('#3d4a5f', KINDS[i][1], 0.25)} />
      </Stand>)}
      <Stand x={OX} y={BY} s={SS} lamp={open} dark={0.5 * (1 - open)} o={nb} />
      {XS.map((x, i) => <Control key={x} kind={KINDS[i][0]} x={x - 130} y={ctlY} w={260} p={hit(i)} f={S.f} />)}
      {/* the loop's marker */}
      {S.on('follow', -10) ? <path d={`M${markerX},${BY + 22} l-16,24 h32 Z`} fill={BRASS} opacity={S.ease('follow', 10, -10) * (1 - cost)} /> : null}
      {/* the bent paths, and the straight one for comparison */}
      {cost > 0 ? <g opacity={cost}>
        {XS.map((x, i) => <path key={x} d={`M${deskX + 150},${deskY + 10} L${x - 40},${tableY} L${x},${ctlY + 70}`} stroke={KINDS[i][1]} strokeOpacity={0.45} strokeWidth={4} fill="none" strokeLinejoin="miter" />)}
        <Draw d={`M${deskX + 150},${deskY - 20} L${XS[0] - 150},${ctlY + 40}`} p={S.ease('cost', 20, 30)} c={C.teal} w={5} />
      </g> : null}
    </Svg>
    <Ln x={deskX - 150} y={deskY - 30} t={LOOP_CALL} s={28} bg o={S.ease('cant', 14, 4)} />
    {S.on('single') ? <div style={{position: 'absolute', left: deskX - 160, top: deskY - 38, width: 320, height: 56, borderRadius: 10, border: `3px solid ${C.gold}`, opacity: S.ease('single', 10) * (1 - S.ease('serve', 14, 30))}} /> : null}
    {nb > 0 ? <Lab x={OX - 130} y={BY - 274 * SS - 52} w={260} center s={24} c={C.dim} o={nb * (1 - open)}>not written yet</Lab> : null}
    <div style={{position: 'absolute', left: 0, top: 950, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
      <span style={{opacity: S.ease('follow', 10)}}>look in the table</span>
      <span style={{opacity: S.ease('find', 10), color: C.dim}}> ⇒ </span><span style={{opacity: S.ease('find', 10)}}>find <span style={{fontFamily: mono}}>draw</span></span>
      <span style={{opacity: S.ease('go', 10), color: C.dim}}> ⇒ </span><span style={{opacity: S.ease('go', 10)}}>go</span>
    </div>
    {S.on('dyn') ? <Lab x={0} w={1920} center y={210} s={30} c={C.violet} o={S.ease('dyn', 14)}>dynamic dispatch: chosen while running</Lab> : null}
    {cost > 0 ? <Lab x={430} y={300} s={26} c={C.teal} o={S.ease('cost', 12, 44)}>static</Lab> : null}
    {open > 0 ? <Lab x={OX - 130} y={BY - 274 * SS - 96} w={260} center s={26} c={C.gold} o={open}>the open list</Lab> : null}
    <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={fx}><div style={{position: 'absolute', inset: 0}} /></Fx>
  </>);
};
