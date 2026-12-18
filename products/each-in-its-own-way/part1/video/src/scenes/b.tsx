// "Hiding the insides".
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {Drum, Hall, Hand, Ideas, Ln, Tx, mono, mix, lerp, smooth, cl01, path} from '../world';
import {AVG_STRUCT, AVG_ADD, SIG_ADD, SIG_REMOVE, SIG_AVERAGE, SIG_UPDATE, AVG_OUT1, AVG_OUT2, STALE_MAIN, E0616, AVG_MAIN, AVG_UPDATE, TOT_STRUCT, TOT_ADD, TOT_REMOVE, TOT_AVERAGE, AVG_REMOVE, AVG_AVERAGE, TOT_OUT} from '../code';

/** A tuning key: a T-shaped socket, pointing down from the hand. */
export const Key: React.FC<{tw?: number}> = ({tw = 0}) => <g><rect x={-7} y={-6} width={14} height={78} rx={4} fill="#b9c0ce" /><rect x={-13} y={66} width={26} height={30} rx={5} fill="#8891a3" /><rect x={-13} y={66} width={9} height={30} rx={4} fill="#dfe4ee" /><rect x={-44 * Math.abs(Math.cos(tw)) - 8} y={-16} width={88 * Math.abs(Math.cos(tw)) + 16} height={18} rx={8} fill="#dfe4ee" /></g>;

// ------------------------------------------------------------------ S0201 What encapsulation is for
export const S0201: React.FC = () => {
  const S = useS();
  const cut = path(S.f, [[10, 0], [34, 0.9], [S.at('reach', 4), 0.9], [S.at('reach', 30), 0]]);
  const lid = S.lin('reach', 22, 2), hx = path(S.f, [[S.at('reach', -4), -420], [S.at('reach', 30), 190], [S.at('reach', 36), 172], [S.at('iface', -10), 176], [S.at('iface', 26), -520]]);
  const press = (k: string) => path(S.f, [[S.at(k, 0), 0], [S.at(k, 16), 1], [S.at(k, 50), 1], [S.at(k, 74), 0]]);
  const p = Math.max(press('step'), press('same')), foot = S.on('step', -24);
  const works = smooth(S.lin('change', 36, 4)), seams = interpolate(S.f, [S.at('change'), S.at('change', 8), S.at('change', 36), S.at('change', 50)], [0, 1, 1, 0], CL) * (0.75 + 0.25 * Math.sin(S.f / 2.6));
  const lit = S.ease('iface', 16);
  const job = (n: string, t: string, at: string, y: number) => S.on('jobs') ? <div style={{position: 'absolute', left: 1330, top: y, width: 500, display: 'flex', gap: 22, alignItems: 'center', opacity: S.ease('jobs', 12, n === '1' ? 0 : 8)}}><div style={{width: 70, height: 70, borderRadius: 35, background: S.on(at) ? C.gold : 'rgba(255,255,255,.1)', color: S.on(at) ? C.bg : C.dim, fontFamily: FONT, fontWeight: 800, fontSize: 40, textAlign: 'center', lineHeight: '70px', flex: 'none'}}>{n}</div><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, lineHeight: 1.15, color: C.text, opacity: S.ease(at, 12)}}>{t}</div></div> : null;
  return (<>
    <Hall floor={700} front={1200} light={0.75} pools={[{x: 700, r: 460, y: 880, o: 0.6}]} edge={false} />
    <H at="enc" color={C.gold}>Hiding the insides</H>
    <Svg>
      <Drum x={690} y={430} s={1.06} cut={cut} lid={lid} rods={1 - 0.0 * lid} pitch={p} pedal={p} works={works} seams={seams} lit={lit} foot={foot} />
      {S.on('reach', -4) && S.f < S.at('iface', 28) ? <Hand x={hx + 180} y={470} s={0.9} rot={4} /> : null}
      <g opacity={lit}>
        <path d="M1085,250 q60,-44 120,-40" stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="10 8" /><Tx x={1216} y={220} s={34} a="start" c={C.gold}>the gauge: read it</Tx>
        <path d="M330,905 q10,52 60,62" stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="10 8" /><Tx x={404} y={980} s={34} a="start" c={C.gold}>the pedal: use it</Tx>
      </g>
      {S.on('reach', 22) ? <g opacity={S.lin('reach', 12, 22)}><rect x={590} y={566} width={200} height={62} rx={31} fill="#2a140a" opacity={0.75} /><Tx x={690} y={610} s={38} c="#ffd9b8">private</Tx></g> : null}
    </Svg>
    {job('1', 'keeps its parts in step', 'step', 400)}{job('2', 'lets you change the insides', 'change', 530)}
    {S.on('iface') ? <Lab x={1330} y={318} s={40} c={C.gold} o={S.ease('iface', 14) * (1 - S.lin('jobs', 10))}>the public interface</Lab> : null}
    {S.on('pub') ? <In at="pub" x={1330} y={700} w={500} from="right"><div style={{background: rgba(C.bg, 0.82), border: `3px solid ${C.violet}`, borderRadius: 18, padding: '16px 28px'}}><span style={{fontFamily: mono, fontSize: 78, fontWeight: 700, color: C.violet}}>pub</span><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>without it, private</div></div></In> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 A list that knows its average
export const S0202: React.FC = () => {
  const S = useS();
  const FL = 880, U = 7.6, X0 = 980, g = rustGeom(100, 300, 32);
  const b = [S.sp('list', 4), S.on('list', 14) ? S.sp('list', 14) : 0, S.on('agree', 8) ? S.sp('agree', 8, {damping: 13}) : 0];
  const v = [10, 20, 60], lv = lerp(15, 30, smooth(S.lin('with', 16, 0))), lp = S.ease('avg', 22);
  const bad = S.on('agree', 22) ? 1 - S.lin('with', 12, 0) : 0, ly = FL - lv * U;
  return (<>
    <H at="card" color={C.gold}>A list that knows its average</H>
    <RustCard x={100} y={300} s={32} code={AVG_STRUCT} type={0} typeDur={44} hl={[
      {line: 1, at: 'list', out: 'avg', from: 4, to: 18}, {line: 2, at: 'avg', out: 'public', from: 4, to: 17}, {line: 0, at: 'public', out: 'agree', color: C.violet, from: 0, to: 3},
      {line: 1, at: 'agree', from: 4, to: 18}, {line: 2, at: 'agree', from: 4, to: 17}]} />
    {S.on('public') ? <>
      <Lab x={g.colX(0)} y={566} s={32} c={C.violet} o={S.ease('public', 12)}>pub: the struct</Lab>
      <Lab x={g.colX(0)} y={614} s={32} c={C.dim} o={S.ease('public', 12, 34)}>no pub: the two fields are private</Lab></> : null}
    {S.on('agree') ? <Lab x={g.colX(0)} y={700} s={40} c={C.gold} o={S.ease('agree', 12)}>these two must agree</Lab> : null}
    <Svg>
      <path d={`M${X0 - 40},${FL} H1800`} stroke="#8a6344" strokeWidth={14} strokeLinecap="round" /><path d={`M${X0 - 40},${FL + 12} H1800`} stroke="#4a3323" strokeWidth={10} strokeLinecap="round" />
      {v.map((n, i) => { const x = X0 + 30 + i * 220, h = n * U, p = b[i]; return p > 0 ? <g key={n} transform={`translate(0,${(1 - p) * -260})`} opacity={cl01(p * 1.6)}>
        <rect x={x + 6} y={FL - h + 6} width={150} height={h - 6} rx={8} fill="#000" opacity={0.35} /><rect x={x} y={FL - h} width={150} height={h} rx={8} fill={C.gold} /><rect x={x} y={FL - h} width={18} height={h} rx={8} fill="#fff" opacity={0.25} /><rect x={x + 126} y={FL - h} width={24} height={h} rx={8} fill="#000" opacity={0.16} />
        <Tx x={x + 75} y={FL - 18} s={44} m c="#3a2808">{n}</Tx></g> : null; })}
      {lp > 0 ? <g><path d={`M${X0 - 20},${ly} H${lerp(X0 - 20, 1660, lp)}`} stroke={mix(C.teal, C.red, bad)} strokeWidth={8} strokeDasharray="22 12" />
        <g opacity={cl01(lp * 3 - 2)}><rect x={1664} y={ly - 36} width={160} height={72} rx={14} fill={C.bg} stroke={mix(C.teal, C.red, bad)} strokeWidth={4} /><Tx x={1744} y={ly + 16} s={46} m c={mix(C.teal, C.red, bad)}>{Math.round(lv)}</Tx></g></g> : null}
    </Svg>
    <Lab x={1664} y={ly - 80} w={160} center s={28} c={mix(C.teal, C.red, bad)} o={cl01(lp * 3 - 2)}>average</Lab>
    {S.on('nobody') ? <Lab x={960} y={300} w={640} s={34} c={C.text} o={S.ease('nobody', 14) * (1 - S.lin('public', 10))}>Worked out once, then kept.</Lab> : null}
    {bad > 0 ? <Lab x={1560} y={ly - 150} w={270} center s={34} c={C.red} o={bad * S.lin('agree', 10, 26)}>out of date</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Three ways in
export const S0203: React.FC = () => {
  const S = useS();
  // the plan: an outer wall with three openings on the left
  const X = 560, Y = 300, W = 640, HH = 560, DY = [372, 552, 732], up = {x: 880, y: 520, w: 290, h: 130};
  const go = (k: string, dur: number, d = 0) => S.lin(k, dur, d);
  const a1 = go('add', 30), a2 = go('upd', 44, -2), r1 = go('rem', 40, 6), r2 = go('rem', 60, 64), v1 = go('get', 44);
  const stroke = (d: string, len: number, p: number, c: string) => p > 0 ? <path d={d} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} /> : null;
  const hw = (i: number) => 46;
  const box = (x: number, y: number, w: number, h: number, t: string, c: string, lit: number) => <g><rect x={x} y={y} width={w} height={h} rx={12} fill={mix('#1b1e25', c, 0.22 * lit)} stroke={mix('#4b5261', c, 0.3 + 0.7 * lit)} strokeWidth={4} /><Tx x={x + w / 2} y={y + h / 2 + 10} s={28} m c={mix('#a3a9b6', c, 0.4 + 0.6 * lit)}>{t}</Tx></g>;
  const listLit = S.lin('add', 8, 22);
  return (<>
    <H at="three" color={C.gold}>Three ways in</H>
    <Svg>
      {/* ground, walls with three gaps */}
      <rect x={X} y={Y} width={W} height={HH} fill="#1d2129" />{Array.from({length: 10}, (_, i) => <path key={i} d={`M${X},${Y + 56 * i} h${W}`} stroke="#fff" strokeOpacity={0.03} strokeWidth={2} />)}
      <path d={`M${X},${DY[0] - hw(0)} V${Y} H${X + W} V${Y + HH} H${X} V${DY[2] + hw(2)} M${X},${DY[0] + hw(0)} V${DY[1] - hw(1)} M${X},${DY[1] + hw(1)} V${DY[2] - hw(2)}`} stroke="#8891a3" strokeWidth={18} fill="none" strokeLinecap="square" />
      {box(700, 336, 400, 76, 'list: Vec<i32>', C.gold, Math.max(listLit * (1 - S.lin('upd', 10, 10)), S.lin('rem', 8, 30) * (1 - S.lin('helper', 10))))}
      {box(700, 740, 400, 76, 'average: f64', C.teal, Math.max(S.lin('upd', 8, 40) * (1 - S.lin('rem', 10)), S.lin('rem', 8, 118) * (1 - S.lin('helper', 10)), S.lin('get', 8, 20)))}
      {box(up.x, up.y, up.w, up.h, 'update_average', C.blue, Math.max(S.lin('upd', 8, 10) * (1 - S.lin('rem', 8)), S.lin('rem', 8, 80) * (1 - S.lin('get', 10))))}
      {/* paths */}
      {stroke(`M380,372 H730 M730,372`, 350, a1, C.gold)}{stroke(`M730,372 V470 H960 V520`, 378, a1 >= 1 ? cl01(a2 * 2) : 0, C.gold)}{stroke(`M960,650 V700 H850 V740`, 200, cl01(a2 * 2 - 1), C.gold)}
      {stroke(`M380,552 H660 V430 H800 V414`, 566, r1, C.orange)}{stroke(`M800,414 V490 H1060 V520`, 366, cl01(r2 * 1.6), C.orange)}{stroke(`M1060,650 V700 H1010 V740`, 140, cl01(r2 * 2.6 - 1.6), C.orange)}
      {stroke(`M380,722 H640 V766 H700`, 364, cl01(v1 * 2), C.teal)}{stroke(`M700,792 H616 V750 H392`, 350, cl01(v1 * 2 - 1), C.teal)}{v1 >= 1 ? <path d="M400,732 L372,750 L400,768 Z" fill={C.teal} /> : null}
      {S.on('helper') ? <g opacity={S.ease('helper', 12)}><rect x={up.x - 10} y={up.y - 10} width={up.w + 20} height={up.h + 20} rx={18} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray="14 10" /></g> : null}
      {/* doors' names */}
      {['add', 'remove', 'average'].map((t, i) => { const p = S.ease('three', 14, 30 + i * 18); return <g key={t} opacity={p} transform={`translate(${(1 - p) * -30},0)`}><rect x={84} y={DY[i] - 48} width={290} height={96} rx={14} fill="#23262f" stroke={[C.gold, C.orange, C.teal][i]} strokeWidth={4} /><text x={229} y={DY[i] + 14} fontFamily={mono} fontWeight={700} fontSize={40} textAnchor="middle"><tspan fill={C.violet}>pub </tspan><tspan fill={C.blue}>{t}</tspan></text></g>; })}
    </Svg>
    {S.on('helper') ? <Lab x={up.x} y={up.y + 92} w={up.w} center s={24} c={C.dim} o={S.ease('helper', 12)}>no pub, no way in</Lab> : null}
    {S.on('add') ? <RustCard x={1250} y={300} s={24} code={AVG_ADD} w={580} at="add" hl={[{line: 1, at: 'add', d: 8, out: 'upd'}, {line: 2, at: 'upd', out: 'rem', color: C.blue}]} /> : null}
    {S.on('helper') ? <RustCard x={1250} y={500} s={24} w={580} code={SIG_UPDATE + ' … }'} at="helper" border={C.slate} /> : null}
    {S.on('run') ? <TerminalCard x={1250} y={622} w={580} s={36} at="run" lines={[{t: AVG_OUT1, at: 'thirty'}, {t: AVG_OUT2, at: 'fifteen'}]} /> : null}
    {S.on('run') ? <><Lab x={1410} y={749} s={28} c={C.dim} o={S.lin('thirty', 8)}>10, 20, 60 added</Lab><Lab x={1410} y={803} s={28} c={C.dim} o={S.lin('fifteen', 8)}>one removed</Lab></> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Someone reaches in (pause)
export const S0204: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const tw = interpolate(S.f, [S.at('push', 8), S.at('push', 52)], [0, Math.PI * 1.5], CL);
  const hand = path(S.f, [[S.at('push', -34), 1], [S.at('push', 4), 0], [S.at('says', -4), 0], [S.at('says', 24), 1], [S.at('priv', 8), 1], [S.at('priv', 34), 0], [S.at('priv', 42), 0.03], [S.at('priv', 50), 0], [S.at('priv', 58), 0.03], [S.at('priv', 66), 0], [S.at('err', -6), 0], [S.at('err', 26), 1]]);
  const skin = smooth(S.lin('push', 40, 10)), lid = S.on('priv') ? S.ease('priv', 20, 2) : 0;
  const strike = S.on('real') ? S.lin('real', 60, -6) : 0;
  const DX = 446, DY = 540, s = 0.86, rodX = DX - 112 * s;
  return (<>
    <Hall floor={760} front={1200} light={0.6} pools={[{x: 446, r: 420, y: 930, o: 0.5}]} edge={false} />
    <div style={{opacity: dim}}><H at="pubf" color={C.gold}>Suppose the list were public</H></div>
    <Svg style={{opacity: lerp(0.35, 1, (dim - 0.16) / 0.84)}}>
      <Drum x={DX} y={DY} s={s} pitch={skin * (1 - lid)} needle={0.1} scale={[0, 25, 50, 75, 100]} lid={lid} turn={lid > 0 ? 0 : tw} ring={strike > 0 && strike < 1 ? strike : 0} />
      {S.on('push', -34) ? <g transform={`translate(${rodX},${DY - 70 + hand * -60 - lid * 22})`}><Hand x={hand * -700 - 8} y={-34} s={0.82}><g transform="translate(6,0) scale(1.1)"><Key tw={tw} /></g></Hand></g> : null}
      {strike > 0 ? <g opacity={S.ease('real', 10)}><path d={`M${DX + 80},${DY - 60} l62,-176`} stroke="#e9dcc0" strokeWidth={9} strokeLinecap="round" opacity={strike < 0.5 ? 1 : 0} /><circle cx={DX + 80} cy={DY - 56} r={20} fill="#f3ead6" opacity={strike < 0.5 ? 1 : 0} /></g> : null}
    </Svg>
    {S.on('real') ? <div style={{position: 'absolute', left: DX - 190, top: 236, width: 260, textAlign: 'center', fontFamily: mono, fontSize: 92, fontWeight: 700, color: C.green, opacity: S.ease('real', 12) * (1 - S.lin('priv', 10)), transform: `translateY(${(1 - S.ease('real', 12)) * 40}px)`}}>50<div style={{fontFamily: FONT, fontSize: 30, color: C.green}}>the real average</div></div> : null}
    <RustCard x={960} y={270} s={30} code={STALE_MAIN} w={880} at="pubf" d={10} lineAt={[undefined, 'ten', 'push', 'ask']} hl={[{line: 2, at: 'push', color: C.gold, out: 'err'}, {line: 3, at: 'ask', color: C.teal, out: 'says'}, {line: 2, at: 'err', color: C.red, from: 7, to: 11}]} />
    <Illus x={960} y={510} t="for example" />
    {S.on('ask') ? <Question at="ask" x={960} y={610} w={880}>The list holds 10 and 90. What's the answer?</Question> : null}
    <Ring x={1400} y={840} />
    {S.on('says') ? <div style={{opacity: 1 - S.lin('err', 8, -6)}}><In at="says" d={12} x={960} y={590} from="pop"><div style={{fontFamily: mono, fontSize: 150, fontWeight: 700, color: C.gold, lineHeight: 1.1}}>10</div><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.dim}}>the stored average, never told</div></In></div> : null}
    {S.on('err') ? <><CompilerMessage text={E0616} x={770} y={610} s={22} at="err" /><Illus x={770} y={836} t="output trimmed" o={S.ease('err', 10, 12)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0205 Changing the insides
export const S0205: React.FC = () => {
  const S = useS();
  const s = 22, LHX = s * 1.5;
  // the right side as rows; the three public signatures are the seam and never move
  type Row = {a: string; b: string; seam?: boolean};
  const body = (t: string) => t.split('\n').slice(1);
  const A: Row[] = [
    ...AVG_STRUCT.split('\n').map((a, i) => ({a, b: TOT_STRUCT.split('\n')[i]})), {a: '', b: ''}];
  const blocks: {sig: string; a: string[]; b: string[]}[] = [{sig: SIG_ADD, a: body(AVG_ADD), b: body(TOT_ADD)}, {sig: SIG_REMOVE, a: body(AVG_REMOVE), b: body(TOT_REMOVE)}, {sig: SIG_AVERAGE, a: body(AVG_AVERAGE), b: body(TOT_AVERAGE)}];
  blocks.forEach(b => { A.push({a: b.sig, b: b.sig, seam: true}); const n = Math.max(b.a.length, b.b.length); for (let i = 0; i < n; i++) A.push({a: b.a[i] ?? '', b: b.b[i] ?? ''}); });
  const X = 960, Y = 206, N = A.length;
  const sw = (i: number) => S.lin('every', 9, i * 5);
  const lit = S.ease('dont', 14), run2 = S.on('prints');
  return (<>
    <H at="second" color={C.gold}>New insides, same outside</H>
    <RustCard x={100} y={270} s={25} code={AVG_MAIN} title="src/main.rs" w={780} />
    <Lab x={560} y={278} w={290} s={26} c={C.green} o={S.ease('dont', 14, 30)} style={{textAlign: 'right'}}>not a line touched</Lab>
    <div style={{position: 'absolute', left: X, top: Y, width: 880, height: N * LHX + 40, borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box', boxShadow: '0 18px 44px rgba(0,0,0,.45)', opacity: S.ease(0, 12, 6)}} />
    {A.map((r, i) => { const p = r.seam ? 0 : sw(i), y = Y + 20 + i * LHX; return (
      <React.Fragment key={i}>
        {r.seam ? <div style={{position: 'absolute', left: X - 34, top: y - 2, width: 874, height: LHX + 4, borderRadius: 8, background: rgba(C.gold, 0.1 + 0.14 * lit), border: `2px solid ${rgba(C.gold, 0.35 + 0.65 * lit)}`, boxSizing: 'border-box', opacity: S.ease(0, 12, 6)}} /> : null}
        <Ln x={X + 30} y={y + 2} t={r.a} s={s} o={S.ease(0, 12, 6) * (1 - cl01(p * 2))} w={500} style={{transform: `translateX(${p * 60}px)`}} />
        {!r.seam && p > 0.4 ? <Ln x={X + 30} y={y + 2} t={r.b} s={s} o={cl01(p * 2 - 1)} w={500} style={{transform: `translateX(${(1 - p) * -60}px)`}} /> : null}
      </React.Fragment>); })}
    {S.on('total') ? <div style={{position: 'absolute', left: 1400, top: Y + 92, fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.teal, opacity: S.ease('total', 12) * (1 - S.lin('dont', 10)), background: C.bg, border: `2px solid ${C.teal}`, borderRadius: 12, padding: '8px 16px', whiteSpace: 'pre'}}>average: f64 <span style={{color: C.text}}>⇒</span> total: i32</div> : null}
    <Illus x={1650} y={Y - 50} t="for example" o={S.ease(0, 10, 10)} />
    {run2 ? <TerminalCard x={100} y={768} w={420} s={26} at="prints" lines={TOT_OUT.split('\n')} /> : null}
    {S.on('yes') ? <Ideas x={590} y={790} s={0.72} v={[1, S.sp('yes'), 0]} o={S.ease('yes', 10, -4)} /> : null}
  </>);
};
