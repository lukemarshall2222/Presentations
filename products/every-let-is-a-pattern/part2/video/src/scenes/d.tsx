// "Ignoring what you don't need", first half: _ for a whole value, _ for part of one, several _, _name.
import React from 'react';
import {lines as linesFx} from '@remotion/effects/lines';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard, CompilerMessage, ADV, LH} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Template, tplGeom, sockAt, Tile, tileW, seat, PLATE_H, TAG_H, type Part} from '../template';
import {CodeLines, SKIN, cl01, lerp, smooth, mix, mono, colX, rowY} from '../world';
import {FOO, FOO_CALL, FOO_OUT, FOO_X, W_UNUSED_X, SETTING, SETTING_OUT, SETTING_NONE_OUT, SETTING_NONE, NUMBERS5, TUPLE_IGNORE, TUPLE_OUT, UNDER_VAR, W_UNUSED_Y} from '../code';

/** A tile falling from y0 to y1 from frame f0 (accelerating), seen only above clipY: it drops out of sight. */
const Fall: React.FC<{f: number; f0: number; x: number; y0: number; y1: number; dur: number; v: string; s?: number; clipY: number}> = ({f, f0, x, y0, y1, dur, v, s = 1, clipY}) => {
  const u = cl01((f - f0) / dur);
  if (u >= 1) return null;
  const y = lerp(y0, y1, u * u);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: clipY, overflow: 'hidden'}}><Tile x={x} y={y} v={v} s={s} lift={1 - u * 0.5} /></div>;
};

// ------------------------------------------------------------------ S0301 An underscore for a whole value
const LONE: Part[] = [{wild: true, w: 150}];
const PARAMS = (named: boolean): Part[] => ['fn foo(', named ? {name: 'x', w: 150} : {wild: true, w: 150}, ': i32, ', {name: 'y'}, ': i32)'];
const LX = 829, LY = 400, LS = 1.3;              // the lone _ socket, early on
const PX = 150, PY = 560;                          // the parameter template
export const S0301: React.FC = () => {
  const S = useS();
  const gL = tplGeom(LONE), gP = tplGeom(PARAMS(false));
  // the lone socket travels into the parameter list's first socket
  const mv = smooth(S.lin('param', 22));
  const lx = lerp(LX, PX + gP.socks[0].x - 6 - 26, mv), ly = lerp(LY, PY, mv), ls = lerp(LS, 1, mv);
  const loneO = S.ease('often', 14) * (1 - S.lin('param', 6, 22));
  const parO = S.ease('param', 10, 16);
  const named = S.on('name', 6) && !S.on('back', 4);
  const flash = (k: string, d: number) => S.on(k, d) ? Math.max(0, 1 - (S.f - S.at(k, d)) / 12) : 0;
  const swapGlow = Math.max(flash('name', 6), flash('back', 4));
  // chips: the ways to ignore, previewed
  const chipO = S.ease('ways', 12) * (1 - S.lin('param', 10));
  // values that fall through the lone _
  const THRU = ['3', '"hi"', 'true'];
  const loneBottom = LY + PLATE_H * LS;
  const [lcx] = sockAt(gL, LX, LY, LS, 0);
  // the call: 3 and 4 hang over the sockets, then drop
  const [c0x] = sockAt(gP, PX, PY, 1, 0), [c1x, c1y] = sockAt(gP, PX, PY, 1, 1);
  const callO = S.ease('foo', 10);
  const four = seat(S.f, S.at('foo', 26), [c1x, PY - 80], [c1x, c1y], 16);
  // with a name: a second 3 seats in x, then falls through when the _ comes back
  const x3 = seat(S.f, S.at('name', 16), [c0x, PY - 80], [c0x, c1y], 16);
  const x3gone = S.on('back', 4);
  const xLit = named ? x3.done : 0;
  const flag = S.ease('warns', 14) * (1 - S.lin('back', 10));
  const warnO = 1 - S.lin('back', 10);
  // the signature isn't yours: a bracket over the plate
  const brO = S.ease('trait', 12) * (1 - S.lin('name', 10));
  const lockO = S.ease('fixes', 10) * (1 - S.lin('name', 10));
  const cardLines = [S.on('name', 6) && !S.on('back', 4) ? FOO_X : FOO.split('\n')[0], ...FOO.split('\n').slice(1)];
  const tagX = c0x, tagY = PY + PLATE_H + 10;
  return (<>
    <H at="often">An underscore for a whole value</H>
    {/* the ways to ignore, as chips */}
    {chipO > 0 ? ['_', '_x', '..'].map((t, i) => <div key={t} style={{position: 'absolute', left: 1240 + i * 180, top: 214, width: 150, height: 64, lineHeight: '64px', textAlign: 'center', fontFamily: mono, fontSize: 38, fontWeight: 700,
      color: i === 0 && S.on('under') ? '#2a1b05' : C.text, background: i === 0 && S.on('under') ? C.gold : C.panel2, border: `2px solid ${rgba(C.gold, i === 0 ? 0.8 : 0.35)}`, borderRadius: 14, opacity: chipO * S.ease('ways', 10, i * 6)}}>{t}</div>) : null}
    {/* the lone _ socket and what falls through it */}
    {loneO > 0 ? <>
      <Template parts={LONE} x={lx} y={ly} s={ls} o={loneO} layer="floor" />
      {THRU.map((v, i) => <Fall key={v} f={S.f} f0={S.at('under', 10 + i * 20)} x={lcx} y0={LY - 120} y1={LY + 420} dur={22} v={v} clipY={loneBottom} />)}
      <Template parts={LONE} x={lx} y={ly} s={ls} o={loneO} layer="plate" />
      <Illus x={LX + 230} y={LY - 70} o={S.ease('under', 10) * (1 - S.lin('param', 8))} />
      {S.on('binds') ? <div style={{opacity: S.ease('binds', 12) * (1 - S.lin('param', 8))}}>
        <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
          <rect x={lcx - 60} y={loneBottom + 14} width={120} height={52} rx={12} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="7 7" />
        </svg>
        <Lab x={lcx - 60} y={loneBottom + 24} w={120} center s={24} c={C.slate}>no name</Lab>
        <Lab x={lcx + 90} y={loneBottom + 22} s={28} c={C.dim}>binds nothing</Lab>
      </div> : null}
    </> : null}
    {/* the function */}
    <CodeLines x={80} y={205} s={28} lines={cardLines} o={S.ease('param', 12)} boxes={[{line: 0, from: 7, to: named ? 8 : 8, o: S.ease('param', 10, 20) * (1 - S.lin('foo', 10)) + Math.max(swapGlow, S.ease('why', 10) * (1 - S.lin('name', 6))), color: C.gold}]} />
    <Illus x={80 + 1030 + 24} y={214} t="for example" o={named ? 1 : 0} />
    {/* the parameter list as a template */}
    {parO > 0 ? <>
      <Template parts={PARAMS(named)} x={PX} y={PY} s={1} o={parO} layer="floor" />
      <Fall f={S.f} f0={S.at('foo', 26)} x={c0x} y0={PY - 80} y1={PY + 520} dur={24} v="3" clipY={PY + PLATE_H} />
      {x3gone ? <Fall f={S.f} f0={S.at('back', 6)} x={c0x} y0={c1y} y1={PY + 520} dur={20} v="3" clipY={PY + PLATE_H} /> : null}
      <Template parts={PARAMS(named)} x={PX} y={PY} s={1} o={parO} layer="plate" glow={{0: swapGlow + S.ease('why', 10) * (1 - S.lin('trait', 10)) * 0.8}} />
      <Template parts={PARAMS(named)} x={PX} y={PY} s={1} o={parO} layer="marks" lit={{0: xLit, 1: four.done}} />
    </> : null}
    {/* the 3 and the 4 waiting over the sockets */}
    {S.on('foo') && !S.on('foo', 26) ? <Tile x={c0x} y={PY - 80} v="3" lift={1} o={callO} /> : null}
    {S.on('foo') ? <Tile x={four.x} y={four.y} v="4" lift={four.lift} sx={four.sx} sy={four.sy} o={callO} /> : null}
    {S.on('name', 6) && !x3gone ? <Tile x={x3.x} y={x3.y} v="3" lift={x3.lift} sx={x3.sx} sy={x3.sy} o={S.ease('name', 8, 6)} /> : null}
    <CodeLines x={1180} y={420} s={30} lines={[FOO_CALL]} o={callO} />
    <TerminalCard x={1180} y={560} s={26} at="prints" cmdAt={S.at('prints', -30)} lines={[{t: FOO_OUT[0], at: 'prints', d: 4}]} />
    {/* the signature is fixed by a trait */}
    {brO > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: brO}}>
      <path d={`M${PX + 4},${PY - 18} V${PY - 34} H${PX + gP.w - 4} V${PY - 18}`} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray={`${(gP.w + 40) * S.ease('trait', 18)} 3000`} />
      {lockO > 0 ? <g transform={`translate(${PX},${PY - 94})`} opacity={lockO}>
        <path d="M6,20 V12 a10,10 0 0 1 20,0 V20" fill="none" stroke={C.violet} strokeWidth={4} />
        <rect x={0} y={20} width={32} height={26} rx={5} fill={C.violet} />
      </g> : null}
    </svg> : null}
    {brO > 0 ? <Lab x={PX + 44 * lockO} y={PY - 92} s={28} c={C.violet} o={brO}>the signature isn't yours to choose{lockO > 0 ? <span style={{opacity: lockO}}>: a trait fixes it</span> : null}</Lab> : null}
    {/* with a name: the warning flag on x's tag, and the warning */}
    {flag > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
      <g transform={`translate(${tagX + 52},${tagY + 46 - 40 * flag})`} opacity={flag}>
        <path d="M0,0 V-46" stroke={C.orange} strokeWidth={4} strokeLinecap="round" />
        <path d="M0,-46 L34,-36 L0,-26 Z" fill={C.orange} />
      </g>
    </svg> : null}
    <div style={{opacity: warnO}}>
      <CompilerMessage text={W_UNUSED_X} x={80} y={784} s={22} at="warns" d={6} />
      <Illus x={80 + 1130} y={754} t="for example · output trimmed" o={S.ease('warns', 10, 6)} />
    </div>
  </>);
};

// ------------------------------------------------------------------ S0302 Part of a value
const SL = SETTING.split('\n');
const D1 = 1250, D2 = 1630, DY = 430, DR = 96;
const ang = (v: number) => -130 + (260 * Math.min(v, 12)) / 12;     // a dial reads 0..12; None rests at 0
const Dial: React.FC<{cx: number; cy: number; nv: number; txt: string | null; label: string; numO: number; rim: number; rimC: string; o: number; glow?: number}> = ({cx, cy, nv, txt, label, numO, rim, rimC, o, glow = 0}) => {
  const a = ang(nv) * Math.PI / 180;
  return (
    <g opacity={o}>
      <circle cx={cx} cy={cy} r={DR + 8} fill="none" stroke={rimC} strokeWidth={6} opacity={rim} style={rim > 0 ? {filter: `drop-shadow(0 0 10px ${rimC})`} : undefined} />
      <circle cx={cx} cy={cy} r={DR} fill="#1b1f27" stroke={glow > 0 ? mix(C.slate, C.gold, glow) : C.slate} strokeWidth={3 + 3 * glow} />
      {Array.from({length: 13}, (_, i) => { const t = (-130 + i * 260 / 12) * Math.PI / 180; return <line key={i} x1={cx + Math.sin(t) * (DR - 8)} y1={cy - Math.cos(t) * (DR - 8)} x2={cx + Math.sin(t) * (DR - (i % 6 === 0 ? 22 : 15))} y2={cy - Math.cos(t) * (DR - (i % 6 === 0 ? 22 : 15))} stroke={C.slate} strokeWidth={i % 6 === 0 ? 3 : 2} />; })}
      <line x1={cx} y1={cy} x2={cx + Math.sin(a) * (DR - 26)} y2={cy - Math.cos(a) * (DR - 26)} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={7} fill={C.slate} />
      {txt === null ? <text x={cx} y={cy + 50} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={26} fill={C.slate}>None</text>
        : <text x={cx} y={cy + 56} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill={C.gold} opacity={numO}>{txt}</text>}
      <text x={cx} y={cy + DR + 50} textAnchor="middle" fontFamily={mono} fontWeight={600} fontSize={24} fill={C.text}>{label}</text>
    </g>
  );
};
const SOME: Part[] = ['Some(', {wild: true}, ')'];
const FS = 0.8;
export const S0302: React.FC = () => {
  const S = useS();
  const gS = tplGeom(SOME);
  const fx = (cx: number) => cx - (gS.w * FS) / 2, fy = DY + DR + 100;
  // the None case, for example: dial 1 empties, then 10 is copied across; then back to the source's 5
  const none = S.on('other', 4) && !S.on('here');
  const empty = S.lin('other', 14, 4), copy = smooth(S.lin('other', 20, 46)), back = smooth(S.lin('here', 16));
  // dial 1: Some(5); emptied to None; 10 copied in; back to the source's 5
  const nv1 = !S.on('other', 4) ? 5 : none ? (copy > 0 ? lerp(0, 10, copy) : lerp(5, 0, smooth(empty))) : lerp(10, 5, back);
  const txt1 = !S.on('other', 4) ? '5' : none ? (copy >= 1 ? '10' : empty >= 1 ? null : '5') : (back < 0.5 ? '10' : '5');
  const care = S.ease('care', 12);
  const numO = 1 - 0.65 * care * (1 - S.lin('prints', 10));
  const there = S.ease('there', 12) * (1 - S.lin('other', 8));
  const miss = S.ease('other', 10, 20) * (1 - S.lin('here', 10)) * (1 - 0.7 * S.lin('other', 16, 66));
  const rimC1 = miss > 0 ? C.red : C.green;
  const rules = [['✓ set it if unset', C.green, 'set', 0], ['✓ unset it', C.green, 'set', 30], ['✗ overwrite a custom value', C.red, 'but', 0]] as const;
  const pairO = S.ease('pair', 14);
  const hl = (line: number, k: string, end: string | null, col: string, from = 4, to?: number) => ({line, from, to: to ?? SL[line].length, o: S.ease(k, 10) * (end ? 1 - S.lin(end, 10) : 1), color: col});
  const stays = S.on('stays') ? Math.max(0, Math.sin(cl01((S.f - S.at('stays', 6)) / 24) * Math.PI)) : 0;
  return (<>
    <H at="part">Part of a value</H>
    <CodeLines x={80} y={200} s={22} lines={[none ? SETTING_NONE : SL[0], ...SL.slice(1)]} o={S.ease('rule', 12)}
      boxes={[hl(3, 'pair', 'some', C.teal, 0), hl(4, 'some', 'refuse', C.gold), {...hl(5, 'refuse', 'other', C.red, 8)}, {line: 7, from: 4, to: 10, o: S.ease('other', 10, 30) * (1 - S.lin('here', 10)), color: C.teal}, {line: 8, from: 8, to: SL[8].length, o: S.ease('other', 10, 40) * (1 - S.lin('here', 10)), color: C.teal}, {line: 0, from: 0, to: 30, o: miss, color: C.violet, dash: true, fill: 0.04}]} />
    <Illus x={80 + 900 - 150} y={158} t="for example" o={none ? 1 : 0} />
    {/* the rule */}
    {rules.map(([t, c, k, d], i) => S.on(k, d) ? <div key={i} style={{position: 'absolute', left: 1080 + [0, 300, 0][i], top: i === 2 ? 268 : 214, padding: '6px 16px', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: c, border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 12, background: rgba(c, 0.08 + 0.2 * (i === 2 ? Math.max(0, Math.sin(cl01((S.f - S.at('refuse')) / 20) * Math.PI)) * (S.on('refuse') ? 1 : 0) : 0)), opacity: S.ease(k, 10, d), whiteSpace: 'nowrap'}}>{t}</div> : null)}
    <Svg>
      {/* the pair: one bracket round both dials */}
      {pairO > 0 ? <g opacity={pairO} stroke={C.teal} strokeWidth={4} fill="none" strokeLinecap="round">
        <path d={`M${D1 - DR - 34},${DY - DR - 10} Q${D1 - DR - 70},${DY} ${D1 - DR - 34},${DY + DR + 10}`} />
        <path d={`M${D2 + DR + 34},${DY - DR - 10} Q${D2 + DR + 70},${DY} ${D2 + DR + 34},${DY + DR + 10}`} />
        <text x={(D1 + D2) / 2} y={DY + 20} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={56} fill={C.teal} stroke="none">,</text>
      </g> : null}
      <Dial cx={D1} cy={DY} nv={nv1} txt={txt1} label="setting_value" numO={numO} rim={Math.max(there, miss)} rimC={rimC1} o={S.ease('rule', 12, 6)} glow={stays} />
      <Dial cx={D2} cy={DY} nv={10} txt="10" label="new_setting_value" numO={numO} rim={there} rimC={C.green} o={S.ease('rule', 12, 12)} />
      {/* the frames look up at their dials */}
      {[D1, D2].map((cx, i) => { const p = i === 0 ? Math.max(there, miss) : there; return p > 0 ? <path key={i} d={`M${cx},${fy - 6} V${DY + DR + 62}`} stroke={i === 0 && miss > 0 ? C.red : C.green} strokeWidth={3} strokeDasharray="4 7" opacity={p} /> : null; })}
    </Svg>
    {/* the 10, copied across */}
    {S.on('other', 46) && copy < 1 ? <div style={{position: 'absolute', left: lerp(D2, D1, copy) - 40, top: DY + 52 - 34 - 40 * Math.sin(copy * Math.PI), width: 80, textAlign: 'center', fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.gold, textShadow: `0 0 14px ${rgba(C.gold, 0.8)}`}}>10</div> : null}
    {[D1, D2].map((cx, i) => <Template key={i} parts={SOME} x={fx(cx)} y={fy} s={FS} o={S.ease('some', 12, i * 6)} glow={{0: i === 0 ? Math.max(there, miss) : there}} glowColor={i === 0 && miss > 0 ? C.red : C.green} />)}
    {/* the output: the None case first (for example), then the source's run */}
    <div style={{opacity: 1 - S.lin('here', 8)}}>
      <TerminalCard x={80} y={760} s={24} at="other" d={60} cmdAt={S.at('other', 40)} lines={[{t: SETTING_NONE_OUT[0], at: 'other', d: 62}]} />
      <Illus x={80 + 370} y={778} t="for example" o={S.ease('other', 10, 40)} />
    </div>
    <TerminalCard x={80} y={760} s={24} at="here" d={8} cmdAt={S.at('prints', -30)} lines={[{t: SETTING_OUT[0], at: 'prints', d: 2}, {t: SETTING_OUT[1], at: 'stays', d: 4}]} />
  </>);
};

// ------------------------------------------------------------------ S0303 Several underscores
const FIVE = ['2', '4', '8', '16', '32'];
const TUP: Part[] = ['(', {name: 'first'}, ', ', {wild: true}, ', ', {name: 'third'}, ', ', {wild: true}, ', ', {name: 'fifth'}, ')'];
export const S0303: React.FC = () => {
  const S = useS();
  const g = tplGeom(TUP);
  const X = Math.round(960 - g.w / 2), Y = 680;
  const sock = (k: number) => sockAt(g, X, Y, 1, k);
  const take = [0, 2, 4], skip = [1, 3];
  const drops = FIVE.map((v, k) => {
    const [x, y] = sock(k);
    const f0 = take.includes(k) ? S.at('takes', 8 + take.indexOf(k) * 7) : S.at('skips', 30 + skip.indexOf(k) * 8);
    return {v, k, st: seat(S.f, f0, [x, Y - 92], [x, y], 16)};
  });
  // the ruling: it sweeps across the skipped sockets from the left
  const rule = smooth(S.lin('skips', 22));
  const lit = Object.fromEntries(take.map((k, i) => [k, drops[k].st.done]));
  const RX0 = sock(1)[0] - 80, RW = sock(3)[0] + 80 - RX0;
  return (<>
    <H at="several">Several underscores</H>
    <CodeLines x={80} y={200} s={26} lines={[NUMBERS5, '', ...TUPLE_IGNORE.split('\n')]} o={S.ease('several', 12)}
      boxes={[{line: 0, from: 14, to: 32, o: S.ease('tuple', 10) * (1 - S.lin('pat', 10)), color: C.gold}, {line: 3, from: 4, to: 31, o: S.ease('pat', 10), color: C.teal}]} />
    <TerminalCard x={1220} y={330} s={28} at="prints" cmdAt={S.at('prints', -30)} lines={[{t: TUPLE_OUT[0], at: 'prints', d: 4}]} />
    <Template parts={TUP} x={X} y={Y} s={1} o={S.ease('pat', 14)} lit={lit} />
    {drops.map(d => <Tile key={d.v} x={d.st.x} y={d.st.y} v={d.v} lift={d.st.lift} sx={d.st.sx} sy={d.st.sy} o={S.ease('tuple', 10, d.k * 4)} />)}
    {/* the ruling over the two skipped sockets: a dark wash, then fine diagonal lines, like boxes on a form you're told to leave blank */}
    {rule > 0 ? <>
      {skip.map(k => { const s = g.socks[k]; return <div key={k} style={{position: 'absolute', left: X + s.x, top: Y + (PLATE_H - 100) / 2, width: s.w * cl01(rule * 1.4 - (k === 3 ? 0.4 : 0)), height: 100, borderRadius: 16, background: 'rgba(20,23,30,0.82)'}} />; })}
      <Fx x={RX0} y={Y} w={RW} h={PLATE_H} effects={[linesFx({colors: ['#aab3c4', '#7d879a'], thickness: 2.5, gap: 10, angle: 45, maskToSourceAlpha: true})]}>
        {skip.map(k => { const s = g.socks[k]; return <div key={k} style={{position: 'absolute', left: X + s.x - RX0, top: (PLATE_H - 100) / 2, width: s.w * cl01(rule * 1.4 - (k === 3 ? 0.4 : 0)), height: 100, borderRadius: 16, background: '#fff'}} />; })}
      </Fx>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 A name that starts with an underscore
const UL = UNDER_VAR.split('\n');
const UCS = 56, UCX = Math.round(960 - (32 + 18 * UCS * ADV + 170) / 2), BCX = UCX + 32 + 18 * UCS * ADV;   // the bells hang at column 18
const Bell: React.FC<{x: number; y: number; a: number; ring: number; o?: number}> = ({x, y, a, ring, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(1.3)`} opacity={o}>
    <path d="M-14,-30 H14" stroke={C.slate} strokeWidth={4} strokeLinecap="round" />
    <g transform={`rotate(${a})`}>
      <path d="M0,-30 V-22" stroke={C.slate} strokeWidth={3} />
      <path d="M-18,14 C-18,-6 -14,-22 0,-22 C14,-22 18,-6 18,14 L24,20 H-24 Z" fill={C.gold} stroke="#7a5212" strokeWidth={2} />
      <circle cx={0} cy={24} r={5} fill="#7a5212" />
    </g>
    {ring > 0 ? [0, 1].map(i => <path key={i} d={`M${34 + i * 12},${-14 - i * 6} q${10 + i * 4},${14 + i * 6} 0,${28 + i * 12}`} fill="none" stroke={C.gold} strokeWidth={3} strokeLinecap="round" opacity={ring * (0.9 - i * 0.3)} />) : null}
  </g>
);
export const S0304: React.FC = () => {
  const S = useS();
  const CX = UCX, CY = 220, CS = UCS;
  const y1 = rowY(CY, CS, 1), y2 = rowY(CY, CS, 2);
  // sway: from "never used" both bells swing; louder on "noisy"; the first stops under the thumb
  const amp = (k: 0 | 1) => {
    if (!S.on('never')) return 0;
    let A = 10 * S.ease('never', 16) + 10 * S.ease('noisy', 12);
    if (k === 0) A *= 1 - smooth(S.lin('start', 10, 24));
    else A *= 1 - 0.4 * S.ease('away', 20) + 0.4 * S.ease('only', 10);
    return A;
  };
  const sw = (k: 0 | 1) => amp(k) * Math.sin((S.f - S.at('never')) / 3.2 + k * 1.3);
  const ring = (k: 0 | 1) => amp(k) > 9 ? cl01((amp(k) - 9) / 8) * (0.6 + 0.4 * Math.abs(Math.sin((S.f + k * 7) / 4))) : 0;
  // the thumb: the underscore of _x, laid on the first bell
  const th = smooth(S.lin('start', 24, 4));
  const ux = colX(CX, CS, 8) + CS * ADV / 2, uy = y1 + CS * 0.45;
  const tx = lerp(ux, BCX + 8, th), ty = lerp(uy, y1 - 8, th) - 90 * Math.sin(th * Math.PI), ts = lerp(0.3, 1.45, th), tr = lerp(0, -28, th);
  const uGlow = S.ease('start', 8) * (1 - S.lin('start', 10, 30));
  const named = S.ease('here', 10);
  return (<>
    <H at="warns">A name that starts with an underscore</H>
    <CodeLines x={CX} y={CY} s={CS} w={BCX - CX + 130} lines={UL} o={S.ease('warns', 12)}
      boxes={[{line: 1, from: 8, to: 9, o: uGlow, color: C.gold}, {line: 1, from: 8, to: 10, o: named * (1 - S.lin('only', 10)), color: C.teal}, {line: 2, from: 8, to: 9, o: named, color: C.gold}]} />
    <Illus x={BCX + 150} y={CY + 12} o={S.ease('never', 12)} />
    <Svg>
      <Bell x={BCX} y={y1 + 4} a={sw(0)} ring={ring(0)} o={S.ease('never', 10)} />
      <Bell x={BCX} y={y2 + 4} a={sw(1)} ring={ring(1)} o={S.ease('never', 10, 4)} />
      {S.on('start', 4) ? <g transform={`translate(${tx},${ty}) rotate(${tr}) scale(${ts})`}>
        {/* a thumb, nail up, laid across the bell */}
        <path d="M-46,8 C-46,-12 -30,-20 -6,-20 L30,-18 C44,-17 50,-8 50,2 C50,12 44,20 30,20 L-6,20 C-30,20 -46,24 -46,8 Z" fill={SKIN} stroke="#8a6248" strokeWidth={2.5} />
        <path d="M18,-12 C30,-12 40,-8 40,0 C40,8 30,12 18,12 C12,12 10,6 10,0 C10,-6 12,-12 18,-12 Z" fill="#ead2c0" stroke="#a37b62" strokeWidth={2} />
        <path d="M-20,-8 Q-14,0 -20,8" fill="none" stroke="#a37b62" strokeWidth={2} />
      </g> : null}
    </Svg>
    <CompilerMessage text={W_UNUSED_Y} x={312} y={680} s={24} at="only" d={6} />
    <Illus x={312 + 1100} y={636} t="output trimmed" o={S.ease('only', 10, 6)} />
  </>);
};
