// One place decides (S0501 to S0503) and Learning from real schemas (S0601 to S0604).
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import rough from 'roughjs';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, H, HAND, MONO, Svg, rgba, rnd, useS, In, T, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {V, n} from '../values';
import {bakeMatter, snapAt, Matter} from '../lib3d';
import {Card, Code, MiniCard, Pane, Planned, PlannedSvg, Tag, clamp01, ez, js, lerp, li, since, smooth} from '../motifs';

// ================================================================ S0501 The order of asking
const RAIL_Y = 470, SLOPE = 0.1, DW = 280, BALL_R = 30;
const DOORS = [{k: 'model', l: 'trained model?', x: 420}, {k: 'bits', l: 'shortest description', x: 700}, {k: 'prio', l: 'highest-ranked technique', x: 980}, {k: 'fall', l: 'careful fallback', x: 1260}];
const railY = (x: number) => RAIL_Y + (x - 200) * SLOPE;
const SEGS = [[150, DOORS[0].x - DW / 2], ...DOORS.map(d => [d.x - DW / 2, d.x + DW / 2]), [DOORS[3].x + DW / 2, 1460]];
const CHUTE = {x: DOORS[1].x, top: railY(DOORS[1].x) + 60, bot: 840};
const PEG = {x: DOORS[1].x + DW / 2 - 4, r: 12};
export const S0501: React.FC = () => {
  const S = useS();
  const T0 = S.at('model'), open = S.at('bits') - T0 + 10, end = Math.max(80, S.at('write') - T0 + 80);
  const snaps = useMemo(() => bakeMatter(end, (e) => {
    e.gravity.y = 1;
    const opt = {isStatic: true, angle: SLOPE, friction: 0, frictionStatic: 0};
    const parts = SEGS.map(([x0, x1]) => Matter.Bodies.rectangle((x0 + x1) / 2, railY((x0 + x1) / 2), x1 - x0, 14, opt));
    const bitsDoor = parts[2];
    // a peg just past the second door holds the ball there until that door opens
    const peg = Matter.Bodies.circle(PEG.x, railY(PEG.x) - 7 - PEG.r, PEG.r, {isStatic: true});
    const h = CHUTE.bot - CHUTE.top;
    const chuteL = Matter.Bodies.rectangle(CHUTE.x - 130, (CHUTE.top + CHUTE.bot) / 2, 14, h, {isStatic: true, angle: -0.1});
    const chuteR = Matter.Bodies.rectangle(CHUTE.x + 130, (CHUTE.top + CHUTE.bot) / 2, 14, h, {isStatic: true, angle: 0.1});
    const floor = Matter.Bodies.rectangle(CHUTE.x, CHUTE.bot + 10, 400, 20, {isStatic: true});
    const ball = Matter.Bodies.circle(180, railY(180) - 7 - BALL_R - 2, BALL_R, {restitution: 0.1, friction: 0, frictionStatic: 0, frictionAir: 0.002, density: 0.004});
    Matter.Body.setVelocity(ball, {x: 2.5, y: 0});
    Matter.Composite.add(e.world, [...parts, peg, chuteL, chuteR, floor, ball]);
    return {track: [ball], each: (k) => { if (k === open) Matter.Composite.remove(e.world, bitsDoor); }};
  }), [end, open]);
  const k = S.f - T0, b = k < 0 ? {x: 180, y: railY(180) - 7 - BALL_R - 2, a: 0} : snapAt(snaps, k)[0];
  const doorOpen = ez(S, 'bits', 12, 10);
  const lit = (d: string) => S.on(d);
  const deg = (SLOPE * 180) / Math.PI;
  return <>
    <H>The order of asking</H>
    <Svg>
      {SEGS.map(([x0, x1], i) => { const cx = (x0 + x1) / 2, cy = railY(cx), door = i >= 1 && i <= 4 ? DOORS[i - 1] : null;
        const hinge = door?.k === 'bits' ? 90 * doorOpen : 0;
        return <g key={i} transform={`rotate(${hinge}, ${x0}, ${railY(x0)})`}><rect x={x0} y={cy - 7} width={x1 - x0} height={14} rx={4} fill={door && lit(door.k) ? C.brass : '#6b5a44'} transform={`rotate(${deg}, ${cx}, ${cy})`} /></g>; })}
      <circle cx={PEG.x} cy={railY(PEG.x) - 7 - PEG.r} r={PEG.r} fill="#6b5a44" />
      {DOORS.map((d, i) => { const y = railY(d.x); return <g key={d.k} opacity={S.on('one') ? li(S, 'one', 10, i * 5) : 0}>
        <text x={d.x} y={y - 120} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill={lit(d.k) ? C.gold : C.dim}>{i + 1}. {d.k === 'prio' ? 'priority' : d.k === 'fall' ? 'fallback' : d.k}</text>
        <text x={d.x} y={y - 84} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={26} fill={lit(d.k) ? C.text : C.dim}>{d.l}</text>
      </g>; })}
      {S.on('model') ? <text x={DOORS[0].x + 90} y={railY(DOORS[0].x) + 60} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.red} opacity={li(S, 'model', 10, 20)}>none in the bundle: stays shut</text> : null}
      {[-1, 1].map(sd => { const dx = Math.tan(0.1) * (CHUTE.bot - CHUTE.top) / 2; return <line key={sd} x1={CHUTE.x + sd * (130 + dx)} y1={CHUTE.top} x2={CHUTE.x + sd * (130 - dx)} y2={CHUTE.bot} stroke="#6b5a44" strokeWidth={14} strokeLinecap="round" />; })}
      {/* the printer */}
      <rect x={CHUTE.x - 160} y={CHUTE.bot + 2} width={320} height={70} rx={10} fill={C.brass} />
      <rect x={CHUTE.x - 110} y={CHUTE.bot + 50} width={220} height={12} rx={6} fill="#2a2015" />
      {/* the ball */}
      <g transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`}>
        <circle r={BALL_R} fill={C.paper} stroke={C.ink} strokeWidth={3} />
        <text y={8} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={C.ink}>?</text>
      </g>
      {S.on('write') ? <Tag x={CHUTE.x + 160} y={CHUTE.bot + 40} rot={-4} w={560} mono o={li(S, 'write', 10)} s={ez(S, 'write', 16)} lines={[`producer: ${V.status.producer}`, `method: ${V.status.method}`, `closed ${n(Math.round(V.status.closed))} · open ${n(Math.round(V.status.open))}`]} /> : null}
    </Svg>
    <In at="t0" d={6} x={100} y={250} from="left"><T s={30} w={600} c={C.dim}>the question: <span style={{fontFamily: MONO, color: C.text}}>status</span>, closed or open?</T></In>
    <In at="n29" x={1300} y={600} from="up"><div style={{background: 'rgba(16,12,10,0.8)', borderRadius: 12, padding: '14px 20px', width: 520}}>
      <T s={30} w={700}>on the orders: <b>{V.decisions.total}</b> decisions</T>
      <div style={{display: 'flex', height: 34, marginTop: 12, borderRadius: 6, overflow: 'hidden'}}>
        <div style={{width: `${(100 * V.decisions.mdl / V.decisions.total) * ez(S, 'all', 20)}%`, background: C.gold}} />
        <div style={{width: `${(100 * V.decisions.fallback / V.decisions.total) * ez(S, 'all', 20, 10)}%`, background: C.pencil}} />
      </div>
      {S.on('all') ? <T s={26} w={600} c={C.dim} style={{marginTop: 8}}><span style={{color: C.gold}}>{V.decisions.mdl} by bits</span> · {V.decisions.fallback} by fallback</T> : null}
    </div></In>
  </>;
};

// ================================================================ S0502 Switch everything off
type Seg = {t: string; rm?: 'one' | 'all'};
const OS = V.orders_schema, P = OS.properties;
const L = (...s: (string | Seg)[]): Seg[] => s.map(x => typeof x === 'string' ? {t: x} : x);
const SCH: Seg[][] = [
  L('{', {t: '"additionalProperties": false,', rm: 'all'}),
  L(' "properties": {'),
  L('  "coupon": {', {t: `"maximum": ${P.coupon.maximum}, "minimum": ${P.coupon.minimum}, `, rm: 'one'}, '"type": "integer"},'),
  L('  "discount": {', {t: `"maximum": ${P.discount.maximum}, "minimum": ${P.discount.minimum}, `, rm: 'one'}, '"type": "integer"},'),
  L('  "email": {', {t: '"format": "email", ', rm: 'all'}, '"type": "string"},'),
  L('  "id": {', {t: `"maximum": ${P.id.maximum}, "minimum": ${P.id.minimum}, `, rm: 'one'}, '"type": "integer"},'),
  L('  "items": {"items": {…}, ', {t: `"maxItems": ${P.items.maxItems}, "minItems": ${P.items.minItems}, `, rm: 'all'}, '"type": "array"},'),
  L('  "placed": {', {t: '"format": "date", ', rm: 'all'}, '"type": "string"', {t: ', "x-latent-type": "date"', rm: 'all'}, '},'),
  L('  "status": {', {t: `"enum": ${js(P.status.enum)}, `, rm: 'all'}, '"type": "string"}},'),
  L(` "required": ${js(OS.required)}}`),
];
const AO = V.all_off.properties;
const EASY = `{
 "properties": {
  "coupon": {"type": "${AO.coupon.type}"},
  "discount": {"type": "${AO.discount.type}"},
  "email": {"type": "${AO.email.type}"},
  "id": {"type": "${AO.id.type}"},
  "items": {"items": {…}, "type": "${AO.items.type}"},
  "placed": {"type": "${AO.placed.type}"},
  "status": {"type": "${AO.status.type}"}},
 "required": ${js(V.all_off.required)}}`;
const CW = 26 * 0.6, LH = 26 * 1.45, SX = 110, SY = 270;
const TOK = (() => { const out: {t: string; rm: 'one' | 'all'; x: number; y: number; w: number}[] = [];
  SCH.forEach((line, r) => { let c = 0; line.forEach(s => { if (s.rm) out.push({t: s.t, rm: s.rm, x: SX + c * CW, y: SY + r * LH, w: s.t.length * CW}); c += s.t.length; }); }); return out; })();
const TECH = V.techniques as {id: string; on: boolean}[];
export const S0502: React.FC = () => {
  const S = useS();
  const T0 = S.at('one'), allK = S.at('all') - T0, end = Math.max(60, S.at('easy') - T0 + 80);
  const snaps = useMemo(() => bakeMatter(end, (e) => {
    e.gravity.y = 1.2;
    const box = [Matter.Bodies.rectangle(640, 1050, 900, 20, {isStatic: true}), Matter.Bodies.rectangle(190, 960, 20, 200, {isStatic: true}), Matter.Bodies.rectangle(1090, 960, 20, 200, {isStatic: true})];
    const bodies = TOK.map(t => Matter.Bodies.rectangle(t.x + t.w / 2, t.y + LH / 2, t.w, LH - 6, {friction: 0.3, restitution: 0.1, chamfer: {radius: 6}}));
    bodies.forEach(b => Matter.Body.setStatic(b, true));
    Matter.Composite.add(e.world, [...box, ...bodies]);
    return {track: bodies, each: (k) => {
      TOK.forEach((t, i) => { const at = t.rm === 'one' ? i * 3 : allK + i * 3; if (k === at) { Matter.Body.setStatic(bodies[i], false); Matter.Body.setAngularVelocity(bodies[i], (rnd('w' + i) - 0.5) * 0.05); } });
    }};
  }), [end, allK]);
  const k = S.f - T0, snap = k < 0 ? null : snapAt(snaps, k);
  const easy = ez(S, 'easy', 20);
  return <>
    <H>Switch everything off</H>
    {/* the schema, with the removable words cut out of their lines */}
    <div style={{position: 'absolute', left: SX - 22, top: SY - 16, width: 1180, height: SCH.length * LH + 32, background: 'rgba(16,12,10,0.88)', border: `2px solid ${rgba(C.film, 0.45)}`, borderRadius: 14, opacity: li(S, 't0', 10, 6)}} />
    <div style={{position: 'absolute', left: SX, top: SY, opacity: (1 - easy) * li(S, 't0', 10, 6)}}>
      {SCH.map((line, r) => <div key={r} style={{fontFamily: MONO, fontSize: 26, lineHeight: `${LH}px`, whiteSpace: 'pre', color: C.text}}>
        {line.map((s, j) => <span key={j} style={{opacity: s.rm ? 0 : 1}}>{s.t}</span>)}</div>)}
    </div>
    <div style={{position: 'absolute', left: SX, top: SY, opacity: easy}}>
      {EASY.split('\n').map((l, r) => <div key={r} style={{fontFamily: MONO, fontSize: 26, lineHeight: `${LH}px`, whiteSpace: 'pre', color: C.text}}>{l}</div>)}
    </div>
    {/* the loose words, falling into the box */}
    <Svg>
      <path d="M 180 860 V 1060 H 1100 V 860" fill="none" stroke={C.brass} strokeWidth={14} strokeLinejoin="round" opacity={S.on('one') ? 1 : 0.3} />
      {TOK.map((t, i) => { const b = snap ? snap[i] : {x: t.x + t.w / 2, y: t.y + LH / 2, a: 0}; return <g key={i} transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`} opacity={li(S, 't0', 10, 6)}>
        <rect x={-t.w / 2 - 4} y={-LH / 2 + 3} width={t.w + 8} height={LH - 6} rx={6} fill={rgba(t.rm === 'one' ? C.gold : C.film, 0.22)} stroke={t.rm === 'one' ? C.gold : C.film} strokeWidth={2} />
        <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.text} style={{whiteSpace: 'pre'}}>{t.t.trim()}</text></g>; })}
    </Svg>
    {/* the switch panel */}
    <In at="sw" x={1340} y={260} from="right"><div style={{width: 500}}>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>{TECH.map((t, i) => { const off = !t.on ? 1 : ez(S, 'all', 8, i * 0.6); return <div key={t.id} style={{width: 58, height: 30, borderRadius: 15, background: t.on && off < 0.5 ? C.green : '#4a3f37', position: 'relative', opacity: S.on('n35') ? 1 : 0.4, outline: S.on('one') && !S.on('all') && t.id === 'values.bounds' ? `3px solid ${C.gold}` : undefined}}>
        <div style={{position: 'absolute', top: 3, left: lerp(31, 3, t.on ? (t.id === 'values.bounds' ? Math.max(off, ez(S, 'one', 8)) : off) : 1), width: 24, height: 24, borderRadius: 12, background: t.on ? C.paper : '#6e6258'}} /></div>; })}</div>
      <div style={{display: 'flex', gap: 14, marginTop: 18}}>
        {S.on('n35') ? <Chip color={C.dim} size={28}>{TECH.length} registered</Chip> : null}
        {S.on('n15') ? <Chip color={C.green} size={28}>{TECH.filter(t => t.on).length} built</Chip> : null}
      </div>
    </div></In>
    <Code at="one" x={1340} y={560} w={500} s={26} text={'--technique values.bounds=off'} color={C.gold} />
    <Pane at="careful" x={1340} y={680} w={500} s={28}>fallbacks: an open object · a plain list · no rule · no bound</Pane>
    <Pane at="easy" x={1340} y={830} w={500} s={30}>all off = <b style={{color: C.film}}>the easy schema</b>, word for word</Pane>
  </>;
};

// ================================================================ S0503 A close call
const RC = V.record;
const TapePaper: React.FC<{y: number; bits: number; label: string; w: number}> = ({y, bits, label, w}) => (
  <g>
    <rect x={60} y={y} width={w} height={90} fill="#ddd2bd" />
    {Array.from({length: 12}, (_, i) => { const x = 60 + (i / 11.77) * w; return <g key={i}><line x1={x} x2={x} y1={y} y2={y + 26} stroke="#7d7462" strokeWidth={3} />
      <text x={x + 6} y={y + 60} fontFamily={MONO} fontSize={24} fill="#7d7462">{n(i * 10000)}</text></g>; })}
    <text x={70} y={y - 14} fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.text}>{label}</text>
  </g>
);
export const S0503: React.FC = () => {
  const S = useS();
  const W = 1800, wOpen = W, wClosed = W * RC.closed / RC.open;
  const push = ez(S, 'four', 40);
  const zoom = ez(S, 'four', 24, 30);
  return <>
    <H>A close call</H>
    <In at="closed" x={100} y={250} from="left"><T s={34} w={700}>the order object: <b style={{color: C.film}}>closed</b> or open?</T></In>
    <Fx x={0} y={330} w={1920} h={360} effects={[contrast({amount: 1 + 2.6 * push})]}>
      <svg width={1920} height={360} style={{position: 'absolute', left: 0, top: 0}}>
        <TapePaper y={60} bits={RC.open} label={S.on('two') ? `open: ${n(RC.open)} bits` : 'open'} w={wOpen} />
        <TapePaper y={220} bits={RC.closed} label={S.on('two') ? `closed: ${n(RC.closed)} bits` : 'closed'} w={wClosed} />
      </svg>
    </Fx>
    {/* the magnified end */}
    {S.on('four', 30) ? <div style={{position: 'absolute', left: 1460, top: 640, width: 360, height: 360, borderRadius: 180, overflow: 'hidden', border: `10px solid ${C.brass}`, background: '#fff', opacity: zoom, transform: `scale(${0.6 + 0.4 * zoom})`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
      <svg width={360} height={360}>
        <rect x={0} y={70} width={260} height={90} fill="#fff" stroke="#000" strokeWidth={3} />
        <rect x={0} y={200} width={210} height={90} fill="#fff" stroke="#000" strokeWidth={3} />
        <line x1={210} x2={260} y1={182} y2={182} stroke={C.red} strokeWidth={4} />
        <text x={180} y={318} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={38} fill="#000">{RC.margin.toFixed(1)} bits</text>
      </svg>
    </div> : null}
    {S.on('four', 30) ? <Illus x={1490} y={1010} t="magnified" /> : null}
    <Code at="wins" x={100} y={730} w={760} s={28} text={'"additionalProperties": false'} />
    <Pane at="thin" x={100} y={830} w={1240} s={30}>a <b style={{color: C.gold}}>thin margin</b>: one of the calls a trained model is meant to make</Pane>
    <Pane at="bundle" x={100} y={920} w={1240} s={30}>no trained models in the default bundle: description length decided alone</Pane>
  </>;
};

// ================================================================ S0601 Answers you already know
const ANS = ['map', 'closed', 'tuple'];
export const S0601: React.FC = () => {
  const S = useS();
  const PX = 960, PY = 560;
  // cards leave the press one after another from {writes}
  const cards = ANS.map((a, i) => { const t = clamp01(since(S, 'writes', i * 22) / 40); return {a, t: smooth(t), x: lerp(PX - 60, 300 - i * 30 + 0, smooth(t)), y: PY + 20 + i * 70}; });
  const feed = ez(S, 'writes', 30, -10);
  return <>
    <H>Answers you already know</H>
    <Svg>
      {/* the stack of published schemas, blank forms */}
      {Array.from({length: 7}, (_, i) => <g key={i} opacity={S.on('real') ? li(S, 'real', 8, i * 3) : 0}><rect x={1480 + i * 6} y={560 - i * 14} width={300} height={190} rx={8} fill={rgba(C.film, 0.16)} stroke={C.film} strokeWidth={3} /></g>)}
      {S.on('real') ? <text x={1630} y={810} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.film}>real, published schemas</text> : null}
      {/* one blank form fed into the press from the wrong end */}
      <g transform={`translate(${lerp(1480, PX + 80, feed)},${lerp(476, PY - 20, feed)})`} opacity={S.on('writes', -10) ? 1 - li(S, 'writes', 10, 24) : 0}><rect width={300} height={190} rx={8} fill={rgba(C.film, 0.2)} stroke={C.film} strokeWidth={3} /></g>
      {/* the press */}
      <rect x={PX - 140} y={PY - 160} width={280} height={340} rx={20} fill={C.brass} stroke="#8a6d2c" strokeWidth={5} />
      {[0, 1].map(k => <g key={k} transform={`translate(${PX},${PY - 70 + k * 110}) rotate(${-S.f * 4 * (k ? -1 : 1)})`}><circle r={48} fill="#5a4423" stroke="#e9c97a" strokeWidth={6} /><line x1={-44} x2={44} y1={0} y2={0} stroke="#e9c97a" strokeWidth={5} /></g>)}
      <text x={PX} y={PY + 160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#2a2015">← runs backwards</text>
    </Svg>
    {cards.map((c, i) => S.on('writes', i * 22) ? <div key={i} style={{position: 'absolute', left: c.x - 200, top: c.y - 40}}>
      <Card x={0} y={0} w={360} rot={-3 + i * 2} rows={[['a', ['17', 'x', '9'][i]], ['b', ['"u2"', 'true', '"k"'][i]], ['c', ['4', '"p"', '1.5'][i]]]} hand={30} />
      {S.on('known') ? <div style={{position: 'absolute', left: 260, top: -24, background: C.manila, color: C.ink, fontFamily: HAND, fontSize: 36, padding: '4px 16px', borderRadius: 6, transform: `rotate(${6 - i * 3}deg) scale(${ez(S, 'known', 14, i * 6)})`, boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}}>{c.a}</div> : null}
    </div> : null)}
    <Pane at="known" x={100} y={250} w={760} s={30}>the right answer is <b style={{color: C.gold}}>known</b>, because the schema is known</Pane>
    <In at="run" x={100} y={860} from="up"><div style={{display: 'flex', background: 'rgba(16,12,10,0.85)', borderRadius: 12, overflow: 'hidden', fontFamily: FONT, fontSize: 28, width: 1060}}>
      {['judgment call', 'what it saw', 'what the schema says'].map((h, i) => <div key={h} style={{flex: 1, padding: '10px 18px', borderRight: i < 2 ? `1.5px solid ${rgba(C.dim, 0.3)}` : undefined}}>
        <div style={{fontWeight: 800, color: C.dim, fontSize: 24}}>{h}</div>
        <div style={{fontFamily: MONO, fontSize: 26, color: i === 2 ? C.gold : C.text, opacity: S.on('record') ? li(S, 'record', 10, i * 6) : 0}}>{['record or map?', 'features …', 'map'][i]}</div></div>)}
    </div></In>
    <Illus x={1640} y={250} t="illustration" />
  </>;
};

// ================================================================ S0602 Five small models
const KINDS = ['record or map', 'closed or open record', 'tuple or list', 'closed or open set', 'merge or split'];
const SWARMS = [{p: 0.5, n: 10, ok: 5, cue: 'right', d: 0}, {p: 0.8, n: 10, ok: 8, cue: 'eighty', d: 0}, {p: 0.95, n: 20, ok: 19, cue: 'right', d: 24}];
const AX = {x0: 300, x1: 1620, y: 860};
const axX = (p: number) => AX.x0 + p * (AX.x1 - AX.x0);
const SWARM_POS = (() => {
  const nodes = SWARMS.flatMap((s, si) => d3.range(s.n).map(i => ({si, x: axX(s.p) + (rnd(`s${si}${i}`) - 0.5) * 10, y: AX.y - 30 - i * 2}))) as any[];
  const sim = d3.forceSimulation(nodes).force('x', d3.forceX((d: any) => axX(SWARMS[d.si].p)).strength(0.2)).force('y', d3.forceY(AX.y - 30).strength(0.4)).force('c', d3.forceCollide(22).iterations(4)).stop();
  for (let k = 0; k < 400; k++) { sim.tick(); nodes.forEach((d: any) => { if (d.y > AX.y - 26) d.y = AX.y - 26; }); }
  return SWARMS.map((_, si) => nodes.filter((d: any) => d.si === si).map((d: any) => [d.x, d.y] as [number, number]));
})();
export const S0602: React.FC = () => {
  const S = useS();
  return <>
    <H>Five small models</H>
    <In at="kinds" x={100} y={250} from="up"><div style={{display: 'flex', flexWrap: 'wrap', gap: 12, width: 1720}}>
      {KINDS.map((k, i) => <Chip key={k} color={C.film} size={28} style={{opacity: li(S, 'kinds', 10, i * 10)}}>{k}</Chip>)}</div></In>
    <In at="classic" x={100} y={340} from="left"><Chip color={C.gold} size={28}>classical models · hand-built features</Chip></In>
    <In at="nollm" x={760} y={340} from="left"><Chip color={C.red} size={28}>no language model, anywhere</Chip></In>
    <Svg>
      {S.on('prob') ? <g opacity={li(S, 'prob', 12)}>
        <line x1={AX.x0} x2={AX.x1} y1={AX.y} y2={AX.y} stroke={C.dim} strokeWidth={4} />
        {[0, 0.25, 0.5, 0.75, 1].map(p => <g key={p}><line x1={axX(p)} x2={axX(p)} y1={AX.y} y2={AX.y + 14} stroke={C.dim} strokeWidth={3} /><text x={axX(p)} y={AX.y + 50} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={C.dim}>{p * 100}%</text></g>)}
        <text x={AX.x0} y={AX.y + 100} fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.dim}>confidence the model gave</text>
      </g> : null}
      {SWARMS.map((s, si) => SWARM_POS[si].map(([x, y], i) => {
        const st = since(S, s.cue, s.d + i * 3); if (st < 0) return null;
        const fall = smooth(clamp01(st / 16)), slide = smooth(clamp01((st - 14) / 14));
        const fy = lerp(420, AX.y - 26, fall), px = lerp(axX(s.p), x, slide), py = lerp(fy, y, slide);
        const judge = ez(S, 'right', 14, s.cue === 'right' ? s.d + 50 : 20);
        const good = i < s.ok;
        return <circle key={`${si}-${i}`} cx={px} cy={py} r={20} fill={d3.interpolateRgb(C.paper, good ? C.green : C.red)(judge)} stroke="#1a1411" strokeWidth={2} />;
      }))}
      {SWARMS.map((s, si) => S.on('right', (s.cue === 'right' ? s.d + 50 : 20) + 10) ? <text key={si} x={axX(s.p)} y={600 - (si === 2 ? 50 : 0)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.green}>{s.ok} of {s.n}</text> : null)}
    </Svg>
    <Pane at="eighty" x={100} y={430} w={640} s={28}>of answers given at 80%, about 80% right</Pane>
    <Illus x={100} y={990} t="illustration" />
  </>;
};

// ================================================================ S0603 Small numbers, said plainly
const gen = rough.generator();
const Rough: React.FC<{d: any; t?: number}> = ({d, t = 1}) => <>{gen.toPaths(d).map((p, i) =>
  <path key={i} d={p.d} stroke={p.stroke} strokeWidth={p.strokeWidth} fill={p.fill && p.fill !== 'none' ? p.fill : 'none'} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} strokeLinecap="round" opacity={t > 0 ? 1 : 0} />)}</>;
const MODELS = V.facts.models as Record<string, number | null>;
const BARS = [{k: 'record_or_map', l: 'record or map', cue: 'rm'}, {k: 'tuple_or_list', l: 'tuple or list', cue: 'tl'}, {k: 'closed_or_open_enum', l: 'closed or open set', cue: 'ce'}, {k: 'closed_or_open_record', l: 'closed or open record', cue: 'two'}, {k: 'merge_or_split', l: 'merge or split', cue: 'two'}];
export const S0603: React.FC = () => {
  const S = useS();
  const BY = 760, BH = 420, BW = 170, X0 = 260, GAP = 290;
  const shapes = useMemo(() => BARS.map((b, i) => {
    const v = MODELS[b.k], x = X0 + i * GAP;
    return v === null
      ? {line: gen.line(x, BY, x + BW, BY, {stroke: C.pencil, strokeWidth: 4, roughness: 1.5, seed: 20 + i}), cross: gen.line(x - 10, BY - 60, x + BW + 10, BY + 40, {stroke: C.red, strokeWidth: 5, roughness: 1.5, seed: 40 + i})}
      : {rect: gen.rectangle(x, BY - BH * v, BW, BH * v, {stroke: C.ink, strokeWidth: 3, fill: C.gold, fillStyle: 'hachure', hachureGap: 9, fillWeight: 3, roughness: 1.6, seed: 10 + i})};
  }), []);
  return <>
    <H>Small numbers, said plainly</H>
    <div style={{position: 'absolute', left: 180, top: 240, width: 1560, height: 700, background: '#efe6d2', borderRadius: 8, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', opacity: li(S, 't0', 12, 4)}} />
    <Svg>
      <g opacity={li(S, 't0', 12, 4)}><line x1={220} x2={1700} y1={BY} y2={BY} stroke={C.ink} strokeWidth={3} /></g>
      {BARS.map((b, i) => {
        const v = MODELS[b.k], x = X0 + i * GAP, sh: any = shapes[i], on = S.on(b.cue);
        const grow = ez(S, b.cue, 30, b.k === 'merge_or_split' ? 10 : 0);
        return <g key={b.k}>
          {v !== null ? <g><clipPath id={`bar${i}`}><rect x={x - 20} y={BY - (BH * v + 20) * grow} width={BW + 40} height={(BH * v + 20) * grow + 4} /></clipPath>
            <g clipPath={`url(#bar${i})`}><Rough d={sh.rect} /></g>
            {on ? <text x={x + BW / 2} y={BY - BH * v - 20} textAnchor="middle" fontFamily={HAND} fontSize={46} fill={C.ink} opacity={li(S, b.cue, 10, 26)}>{Math.round(v * 1000) / 10}%</text> : null}</g>
            : <g><Rough d={sh.line} t={on ? ez(S, b.cue, 16, b.k === 'merge_or_split' ? 10 : 0) : 0} /><Rough d={sh.cross} t={ez(S, 'left', 16, i === 4 ? 10 : 0)} /></g>}
          <text x={x + BW / 2} y={BY + 50} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={C.ink} opacity={li(S, 't0', 12, 8)}>{b.l}</text>
        </g>;
      })}
      {S.on('two') ? <text x={X0 + 3.5 * GAP + BW / 2} y={BY - 90} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={C.ink} opacity={li(S, 'two', 10, 20)}>learned nothing</text> : null}
      {S.on('bits') ? <text x={X0 + 3.5 * GAP + BW / 2} y={BY + 120} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={C.red} opacity={li(S, 'bits', 10)}>left out, bits decide</text> : null}
      <text x={1700} y={300} textAnchor="end" fontFamily={HAND} fontSize={36} fill={C.ink} opacity={S.on('small') ? li(S, 'small', 10) : 0}>{V.facts.fixture_schemas} schemas</text>
    </Svg>
    <Planned at="full" x={1100} y={965} w={640} h={90} tag="set up" label={`full collection: meant to fit in ${V.facts.train_hours} hours on a laptop`} s={26} />
  </>;
};

// ================================================================ S0604 No peeking
const GROUPS = [[420, 400], [560, 640], [380, 820], [700, 470], [760, 820], [920, 330], [960, 640], [1180, 420], [1260, 760], [1420, 560], [1560, 360], [1520, 860]];
const SIDE = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]; // train (0) or test (1); 5 and 6 straddle the middle
const MEM = GROUPS.flatMap((g, gi) => d3.range(3 + Math.floor(rnd('m' + gi) * 4)).map(j => ({gi, sx: 300 + rnd(`x${gi}${j}`) * 1320, sy: 280 + rnd(`y${gi}${j}`) * 680, dx: Math.cos(j * 2.1 + gi) * (16 + j * 8), dy: Math.sin(j * 2.1 + gi) * (16 + j * 8)})));
export const S0604: React.FC = () => {
  const S = useS();
  const grp = ez(S, 'group', 40);
  const band = ez(S, 'group', 20, 34);
  const pos = MEM.map(m => [lerp(m.sx, GROUPS[m.gi][0] + m.dx, grp), lerp(m.sy, GROUPS[m.gi][1] + m.dy, grp)] as [number, number]);
  // the dividing line bends round group 5 (train, near the middle) and group 6 (test)
  const line = 'M 1000 250 C 1000 300, 1040 330, 1020 380 S 880 520, 860 580 S 900 720, 1060 760 S 1080 900, 1060 1000';
  return <>
    <H>No peeking</H>
    <Svg>
      {S.on('group', 34) ? GROUPS.map((g, gi) => { const pts = pos.filter((_, i) => MEM[i].gi === gi); const h = d3.polygonHull(pts) ?? pts; const c = d3.polygonCentroid(h as any);
        return <path key={gi} d={'M' + h.map(p => p.join(',')).join('L') + 'Z'} fill={rgba(SIDE[gi] ? C.gold : C.film, 0.18 * band)} stroke={rgba(SIDE[gi] ? C.gold : C.film, 0.5 * band)} strokeWidth={70} strokeLinejoin="round" transform={`translate(${c[0]},${c[1]}) scale(1) translate(${-c[0]},${-c[1]})`} />; }) : null}
      {pos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill={S.on('whole') ? (SIDE[MEM[i].gi] ? C.gold : C.film) : C.paper} opacity={S.on('near') && !S.on('group') && MEM[i].gi === 6 ? 1 : S.on('near') && !S.on('group') ? 0.5 : 1} />)}
      {S.on('whole') ? <path d={line} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="1 0" pathLength={1} style={{strokeDasharray: 1, strokeDashoffset: 1 - ez(S, 'whole', 40)}} /> : null}
      {S.on('whole') ? <g opacity={li(S, 'whole', 10, 20)}><text x={300} y={1040} fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.film}>train</text><text x={1620} y={1040} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={36} fill={C.gold}>test</text></g> : null}
      {S.on('bench') ? <g opacity={li(S, 'bench', 10)}>
        <circle cx={1770} cy={330} r={70} fill="none" stroke={C.pencil} strokeWidth={4} strokeDasharray="10 8" /><rect x={1755} y={240} width={30} height={20} fill="none" stroke={C.pencil} strokeWidth={3} strokeDasharray="6 5" />
        <line x1={1770} y1={330} x2={1770} y2={285} stroke={C.pencil} strokeWidth={4} />
        <text x={1770} y={440} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} letterSpacing={2} fill={C.pencil}>PLANNED</text>
      </g> : null}
    </Svg>
    <Pane at="test" x={1300} y={250} w={340} s={28}>test schemas, and their <b style={{color: C.gold}}>near copies</b>, never train</Pane>
    <In at="check" x={100} y={250} from="left"><div style={{background: 'rgba(16,12,10,0.88)', border: `3px solid ${C.red}`, borderRadius: 12, padding: '10px 20px', transform: `rotate(-3deg) scale(${0.8 + 0.2 * ez(S, 'check', 10)})`}}>
      <T s={30} w={800} c={C.red} mono>LeakageError</T><T s={26} w={600} c={C.dim}>checked before any benchmark</T></div></In>
  </>;
};
