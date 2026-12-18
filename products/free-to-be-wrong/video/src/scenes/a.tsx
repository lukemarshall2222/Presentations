// Cold open and what a schema says (S0001 to S0103).
import React, {useMemo} from 'react';
import {C, FONT, H, HAND, MONO, Svg, rgba, rnd, useS, In, T, Arrow, Chip} from '../kit';
import {Illus} from '../fx';
import {V, OP} from '../values';
import {bakeMatter, snapAt, Matter} from '../lib3d';
import {Card, Code, FBox, Film, MiniCard, Pane, Planned, clamp01, ez, js, lerp, li, orderRows, since, smooth} from '../motifs';

const O = V.order_line;
const orderJson = `{"id": ${O.id}, "placed": "${O.placed}",
 "status": "${O.status}",
 "email": "${O.email}",
 "items": ${js(O.items)},
 "coupon": ${O.coupon}, "discount": ${O.discount}}`;

// ================================================================ S0001 Three hundred forms, no blank one
/** The drawer, drawn in SVG; tip 0..1 turns it down about its front lower corner. */
const Drawer: React.FC<{x: number; y: number; tip: number; slot?: number}> = ({x, y, tip, slot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${tip * 32}, 380, 150)`}>
    <rect x={0} y={0} width={380} height={150} rx={8} fill="#5a4231" stroke="#2a1d14" strokeWidth={4} />
    <rect x={14} y={-12} width={352} height={22} rx={4} fill="#2b2019" />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={40 + i * 44} y={-26} width={30} height={30} rx={3} fill={C.paper} opacity={tip < 0.5 ? 1 : 0} />)}
    <rect x={150} y={40} width={92} height={48} rx={6} fill="none" stroke={C.brass} strokeWidth={6} />
    <rect x={158} y={48} width={76} height={32} rx={3} fill={slot > 0 ? rgba(C.gold, 0.25 * slot) : '#2b2019'} />
    {slot > 0 ? <text x={196} y={74} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.gold} opacity={slot}>?</text> : null}
    <rect x={160} y={100} width={72} height={18} rx={9} fill={C.brass} />
  </g>
);
const NCARD = 46;
export const S0001: React.FC = () => {
  const S = useS();
  const T0 = S.at('t0', 30); // the cards start to pour once the drawer has tipped
  const snaps = useMemo(() => bakeMatter(240, (e) => {
    e.gravity.y = 1.2;
    const cards: Matter.Body[] = [];
    const ground = Matter.Bodies.rectangle(700, 1030, 1600, 60, {isStatic: true, friction: 0.8});
    const left = Matter.Bodies.rectangle(40, 600, 60, 1200, {isStatic: true});
    const right = Matter.Bodies.rectangle(1010, 500, 60, 1200, {isStatic: true});
    Matter.Composite.add(e.world, [ground, left, right]);
    return {track: cards, each: (k) => {
      if (k % 3 === 0 && k / 3 < NCARD) {
        const c = Matter.Bodies.rectangle(470 + rnd('cx' + k) * 30, 330, 150, 96, {friction: 0.5, frictionAir: 0.01, restitution: 0.05, angle: rnd('ca' + k) * 0.8 - 0.4});
        Matter.Body.setVelocity(c, {x: 2 + rnd('vx' + k) * 6, y: 1 + rnd('vy' + k) * 3}); Matter.Body.setAngularVelocity(c, (rnd('w' + k) - 0.5) * 0.2);
        Matter.Composite.add(e.world, c); cards.push(c);
      }
    }};
  }, 4), []);
  const k = S.f - T0, snap = k < 0 ? [] : snapAt(snaps, k);
  const tip = smooth(clamp01(since(S, 't0', 12) / 18)), inn = ez(S, 't0', 14);
  return <>
    <Svg>
      <g transform={`translate(${lerp(-460, 0, inn)},0)`}><Drawer x={110} y={210} tip={tip} slot={S.on('nobody') ? ez(S, 'nobody', 12) : 0} /></g>
      {snap.map((b, i) => <MiniCard key={i} x={b.x} y={b.y} a={b.a} seed={i} />)}
    </Svg>
    <In at="one" x={150} y={420} from="up"><Card x={0} y={0} w={700} rot={-3} rows={orderRows(O)} hand={32} lab={24} /></In>
    <Code at="one" d={8} x={1060} y={150} w={780} s={26} text={orderJson} />
    <Pane at="q1" x={1060} y={510} w={780}>Which fields does every order have?</Pane>
    <Pane at="q2" x={1060} y={590} w={780}>Is <span style={{fontFamily: MONO}}>status</span> free text, or one of a few words?</Pane>
    <Pane at="q3" x={1060} y={670} w={780}>Is that string a date?</Pane>
    <Pane at="nobody" x={1060} y={770} w={780} c={C.dim}><b style={{color: C.text}}>300</b> of these · no description</Pane>
    <In at="schema" x={1060} y={860} from="pop"><div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.film}}>the description: a schema</div></In>
  </>;
};

// ================================================================ S0002 What it promises
const PILE = Array.from({length: 46}, (_, i) => ({x: 200 + rnd('px' + i) * 880, y: 640 + rnd('py' + i) * 330, a: (rnd('pa' + i) - 0.5) * 1.4}));
export const S0002: React.FC = () => {
  const S = useS();
  const down = smooth(clamp01(since(S, 't0', 6) / 32));
  const files = ['schema.json', 'explanation.json', 'report.json', 'effective-config.toml', 'certificate.json'];
  const promise = (k: string, i: number, t: string) => S.on(k) ? <div style={{position: 'absolute', left: 50, top: 70 + i * 96, fontSize: 38, fontWeight: 700, color: C.film, opacity: li(S, k, 12), whiteSpace: 'nowrap', background: 'rgba(16,12,10,0.82)', borderRadius: 14, padding: '8px 22px 8px 12px'}}>
    <span style={{display: 'inline-block', width: 52, height: 52, lineHeight: '50px', textAlign: 'center', border: `3px solid ${C.film}`, borderRadius: 26, marginRight: 22, fontSize: 30}}>{i + 1}</span>{t}</div> : null;
  return <>
    <Svg>{PILE.map((p, i) => <MiniCard key={i} x={p.x} y={p.y} a={p.a} seed={i} />)}</Svg>
    <Film x={150} y={lerp(-700, 330, down)} w={960} h={620} rot={lerp(-6, -1.5, down)}>
      {promise('p1', 0, 'accepts every document you gave it')}
      {promise('p2', 1, 'every line has a reason')}
      {promise('p3', 2, 'same data, same bytes')}
      <div style={{position: 'absolute', left: 560, top: 400, width: 360, height: 180, border: `3px dashed ${C.pencil}`, borderRadius: 10, opacity: li(S, 'half', 14), color: C.pencil}}>
        <div style={{position: 'absolute', right: 10, top: -16, background: '#26302f', padding: '0 8px', fontSize: 22, fontWeight: 800, letterSpacing: 2}}>PLANNED</div>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700, background: 'rgba(16,12,10,0.78)', borderRadius: 10}}>about half built</div>
      </div>
    </Film>
    <Code at="cmd" x={1180} y={330} w={660} s={26} title="one command" text={'jsinfer infer orders.jsonl --out out'} />
    {files.map((f, i) => <In key={f} at="cmd" d={16 + i * 5} x={1200} y={500 + i * 56} from="left"><T s={28} mono c={i === 0 ? C.film : C.dim}>out/{f}</T></In>)}
    <In at="three" x={1180} y={820} from="fade"><T s={34} w={700}>three promises</T></In>
  </>;
};

// ================================================================ S0101 A blank form for JSON
const RQ = V.orders_schema.required as string[];
const S11 = `"status": {"enum": ${js(OP.status.enum)},
           "type": "${OP.status.type}"},
"placed": {"format": "${OP.placed.format}", "type": "${OP.placed.type}",
           "x-latent-type": "${OP.placed['x-latent-type']}"},
"discount": {"maximum": ${OP.discount.maximum}, "minimum": ${OP.discount.minimum},
             "type": "${OP.discount.type}"},
"required": ${js(RQ.slice(0, 3)).replace(']', ',')}
             ${js(RQ.slice(3)).replace('[', '')}`;
const lineY = (y0: number, i: number, s = 26) => y0 + 16 + (i + 0.5) * s * 1.4;
export const S0101: React.FC = () => {
  const S = useS();
  const FX = 1040, FY = 270;
  const box = (k: string) => ez(S, k, 16);
  const tick = (x: number, y: number, l: string, p: number) => <g opacity={p}><rect x={x} y={y} width={34} height={34} rx={4} fill="none" stroke={C.ink} strokeWidth={3} /><text x={x + 46} y={y + 27} fontFamily={FONT} fontWeight={600} fontSize={28} fill={C.ink}>{l}</text></g>;
  const st = OP.status.enum as string[];
  return <>
    <H>A blank form for JSON</H>
    <Code x={100} y={290} w={900} s={26} text={S11} hl={S.on('req') ? [6, 7] : S.on('discount') ? [4, 5] : S.on('placed') ? [2, 3] : S.on('status') ? [0, 1] : []} />
    <In at="t0" d={6} x={FX} y={FY} from="right">
      <div style={{width: 780, height: 640, background: C.paper, borderRadius: 10, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
    </In>
    <Svg>
      {S.on('t0', 6) ? <g opacity={li(S, 't0', 12, 6)}>
        <text x={FX + 36} y={FY + 56} fontFamily={FONT} fontWeight={800} fontSize={28} letterSpacing={3} fill={rgba(C.ink, 0.7)}>ORDER</text>
        <line x1={FX + 36} x2={FX + 744} y1={FY + 74} y2={FY + 74} stroke={rgba(C.ink, 0.3)} strokeWidth={2} />
      </g> : null}
      {/* status: three tick boxes */}
      <g opacity={box('status')}><text x={FX + 36} y={FY + 130} fontFamily={FONT} fontWeight={700} fontSize={28} fill={rgba(C.ink, 0.75)}>status</text>
        {st.map((w, i) => tick(FX + 200 + i * 180, FY + 104, w, ez(S, 'status', 12, 6 + i * 5)))}</g>
      {/* placed: date cells */}
      <g opacity={box('placed')}><text x={FX + 36} y={FY + 230} fontFamily={FONT} fontWeight={700} fontSize={28} fill={rgba(C.ink, 0.75)}>placed</text>
        {['Y', 'Y', 'Y', 'Y', '-', 'M', 'M', '-', 'D', 'D'].map((c, i) => c === '-' ? <text key={i} x={FX + 210 + i * 46} y={FY + 232} fontSize={30} fill={C.ink}>–</text>
          : <g key={i}><rect x={FX + 200 + i * 46} y={FY + 196} width={40} height={50} rx={3} fill="none" stroke={C.ink} strokeWidth={2.5} /><text x={FX + 220 + i * 46} y={FY + 230} textAnchor="middle" fontFamily={FONT} fontSize={24} fill={rgba(C.ink, 0.35)}>{c}</text></g>)}</g>
      {/* discount: a number box with its ends printed */}
      <g opacity={box('discount')}><text x={FX + 36} y={FY + 330} fontFamily={FONT} fontWeight={700} fontSize={28} fill={rgba(C.ink, 0.75)}>discount</text>
        <rect x={FX + 200} y={FY + 296} width={300} height={52} rx={4} fill="none" stroke={C.ink} strokeWidth={3} />
        <text x={FX + 200} y={FY + 384} fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{OP.discount.minimum}</text>
        <text x={FX + 500} y={FY + 384} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.ink}>{OP.discount.maximum}</text>
        <text x={FX + 520} y={FY + 332} fontFamily={FONT} fontSize={26} fill={rgba(C.ink, 0.6)}>whole number</text></g>
      {/* required: an asterisk beside each */}
      <g opacity={box('req')}>{(V.orders_schema.required as string[]).map((r, i) => <text key={r} x={FX + 36 + (i % 3) * 240} y={FY + 460 + Math.floor(i / 3) * 56} fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.ink}>{r}<tspan fill={C.red} fontSize={36}> *</tspan></text>)}</g>
      {/* threads from each keyword to the box it made */}
      <Arrow at="status" d={4} x1={985} y1={lineY(290, 0)} x2={FX + 190} y2={FY + 120} color={C.film} w={3} bend={-30} />
      <Arrow at="placed" d={4} x1={985} y1={lineY(290, 2)} x2={FX + 190} y2={FY + 222} color={C.film} w={3} bend={-20} />
      <Arrow at="discount" d={4} x1={985} y1={lineY(290, 4)} x2={FX + 190} y2={FY + 322} color={C.film} w={3} bend={20} />
      <Arrow at="req" d={4} x1={985} y1={lineY(290, 6)} x2={FX + 26} y2={FY + 450} color={C.film} w={3} bend={30} />
    </Svg>
    <In at="lay" x={100} y={700} from="up"><div style={{display: 'flex', gap: 16, alignItems: 'center'}}><T s={32} w={600}>a validator lays it over a document:</T><Chip color={C.green} size={30}>yes</Chip><Chip color={C.red} size={30}>no</Chip></div></In>
    <Pane at="con" x={100} y={800} w={860} s={32}>each rule is <b style={{color: C.film}}>a constraint</b>, and choosing them is the hard part</Pane>
  </>;
};

// ================================================================ S0102 The easy answer
const S12 = `"status": {"type": "string"}, "placed": {"type": "string"}, "discount": {"type": "integer"},
"required": ${js(V.all_off.required)}`;
const RH = 34 * 1.15 + 7.5; // one card row
const TY = ['number', 'text', 'text', 'text', 'list', 'number', 'number'];
export const S0102: React.FC = () => {
  const S = useS();
  const rows = orderRows(O);
  const CXp = 640, CYp = 420;
  return <>
    <H>The easy answer</H>
    <Code x={100} y={250} w={1720} s={26} text={S12} />
    {/* the card held behind the ruled film */}
    <Card x={CXp} y={CYp} w={680} rows={rows} hand={34} />
    <Film x={CXp - 30} y={CYp - 20} w={760} h={420} grid={false} o={li(S, 't0', 14, 6)}>
      {rows.map((_, i) => <FBox key={i} x={196} y={38 + i * RH} w={500} h={RH - 4}>
        <div style={{position: 'absolute', right: 10, top: 4, fontSize: 24, fontWeight: 800, color: C.film, background: 'rgba(16,12,10,0.8)', borderRadius: 6, padding: '0 8px', opacity: li(S, 'any', 10, i * 3)}}>any {TY[i]}</div>
      </FBox>)}
      {S.on('req') ? rows.map((_, i) => i < 5 ? <div key={'s' + i} style={{position: 'absolute', left: 708, top: 30 + i * RH, fontSize: 40, fontWeight: 800, color: C.red, opacity: li(S, 'req', 10, i * 3)}}>*</div> : null) : null}
    </Film>
    <In at="never" x={100} y={420} from="left"><T s={34} w={700} c={C.green}>never wrong</T></In>
    <In at="never" d={14} x={100} y={474} from="left"><T s={34} w={700} c={C.dim}>says very little</T></In>
    <In at="off" x={100} y={600} from="up"><div style={{width: 460}}>
      <T s={26} w={600} c={C.dim}>every technique switched off</T>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12}}>{Array.from({length: 15}, (_, i) => { const p = ez(S, 'off', 8, i * 2); return <div key={i} style={{width: 58, height: 30, borderRadius: 15, background: p > 0.5 ? '#4a3f37' : C.green, position: 'relative'}}><div style={{position: 'absolute', top: 3, left: lerp(31, 3, p), width: 24, height: 24, borderRadius: 12, background: C.paper}} /></div>; })}</div>
    </div></In>
    <Pane at="call" x={100} y={860} w={1720} s={32}>everything beyond this is <b style={{color: C.gold}}>a judgment call</b></Pane>
  </>;
};

// ================================================================ S0103 Three kinds of judgment
const LENS: {k: string; name: string; qs: string[]; c: string}[] = [
  {k: 's', name: 'Structure', qs: ['record or map?', 'one kind of object or several?', 'list or tuple?'], c: C.film},
  {k: 'r', name: 'Rules between fields', qs: ['required?', 'always together?'], c: C.gold},
  {k: 'v', name: 'Values', qs: ['a date?', 'a closed set?', 'which range?'], c: C.green},
];
const CX = 1000, CY = 330, CW = 700;
/** The card as one lens sees it. */
const Seen: React.FC<{mode: number}> = ({mode}) => {
  const rows = orderRows(O);
  if (mode === 0) return <Card x={CX} y={CY} w={CW} rows={rows.map(([l]) => [l, ''] as [string, string])} hand={32} style={{background: '#e9f6f8'}}>
    {rows.map((_, i) => <div key={i} style={{position: 'absolute', left: 190, top: 20 + i * (32 * 1.15 + 7.5), width: 470, height: 36, border: `3px solid ${C.film}`, borderRadius: 6}} />)}</Card>;
  if (mode === 1) return <Card x={CX} y={CY} w={CW} rows={rows.map(([l, v]) => [l + (['id', 'placed', 'status', 'email', 'items'].includes(l) ? ' *' : ''), v] as [string, string])} hand={32} hl={[5, 6]} style={{background: '#fbf1dc'}} />;
  return <Card x={CX} y={CY} w={CW} rows={rows} hand={34} style={{background: '#eaf6ee'}} />;
};
export const S0103: React.FC = () => {
  const S = useS();
  const lensAt = (i: number) => {
    const k = LENS[i].k, nx = i < 2 ? LENS[i + 1].k : null;
    const inn = ez(S, k, 22), out = nx ? ez(S, nx, 18, -6) : 0;
    return {p: inn * (1 - out), on: S.on(k) && (!nx || !S.on(nx, 12))};
  };
  return <>
    <H>Three kinds of judgment</H>
    <Card x={CX} y={CY} w={CW} rows={orderRows(O)} hand={32} />
    {LENS.map((L, i) => {
      const {p, on} = lensAt(i);
      if (!on || p <= 0) return null;
      const r = 230, lx = lerp(2000, 1250, p), ly = 520 + (i - 1) * 30;
      const ang = lerp(-50, 0, p);
      return <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, pointerEvents: 'none'}}>
        <Svg><line x1={1960} y1={ly - 360} x2={lx} y2={ly} stroke={C.brass} strokeWidth={14} strokeLinecap="round" transform={`rotate(${ang},1960,${ly - 360})`} /></Svg>
        <div style={{position: 'absolute', left: lx - r, top: ly - r, width: 2 * r, height: 2 * r, borderRadius: r, overflow: 'hidden', border: `12px solid ${C.brass}`, boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.55)', background: '#ffffff'}}>
          <div style={{position: 'absolute', left: -(lx - r) - 12, top: -(ly - r) - 12, width: 1920, height: 1080}}><Seen mode={i} /></div>
          <div style={{position: 'absolute', inset: 0, borderRadius: r, background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.35), transparent 40%)'}} />
          {i === 1 ? <svg style={{position: 'absolute', left: 0, top: 0}} width={2 * r} height={2 * r}><path d={`M ${CX + 400 - (lx - r)} ${CY + 18 + 5 * (32 * 1.15 + 7.5) - (ly - r)} q 50 44 0 88`} fill="none" stroke={C.red} strokeWidth={6} /></svg> : null}
        </div>
      </div>;
    })}
    {LENS.map((L, i) => <In key={L.k} at={L.k} x={100} y={300 + i * 210} from="left">
      <div style={{borderLeft: `8px solid ${L.c}`, paddingLeft: 22, width: 780}}>
        <T s={40} w={800} c={L.c}>{L.name}</T>
        <T s={28} w={500} c={C.dim} style={{marginTop: 4}}>{L.qs.join(' · ')}</T>
      </div>
    </In>)}
  </>;
};
