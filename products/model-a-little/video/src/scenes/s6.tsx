// Scenes for section 6: Model a little (S6-1 … S6-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, clamp01, mix, useP, useClock, Tx, TickG, MiniCard, Lbl, Cap, Probe, Badge, Loop, LoopG, loopPt, loopPerim, ST_U, StationArc, Tunnel, Smoke, Sting, Balance, PlaneS} from '../motifs';

// ---------------------------------------------------------------- S6-1 The loop
const G6: LoopG = {cx: 960, cy: 560, w: 1300, h: 560, r: 140};
export const F27: React.FC = () => {
  const S = useS();
  const P = useP();
  const st = ST_U.map(u => loopPt(G6, u)); // models (612,280) · code (1378,280) · testing (1378,840) · operation (542,840)
  const solid = P.e('1.60s', 24);
  const snap = P.e('18.00s', 16);
  const tracer = P.l('14.88s', 40);
  const pulse = P.l('50.84s', 26);
  const ret = P.e('43.68s', 30);
  const rewrite = P.e('48.40s', 12);
  const cardsX = [470, 560, 650];
  return (
    <>
      <Svg>
        <Loop g={G6} p={1} o={lerp(0.35, 1, solid)} returnLit={ret} />
        {/* station 1: models */}
        {S.on('3.24s') ? <Badge x={410} y={402} r={22} o={P.l('3.24s', 10)} /> : null}
        {cardsX.map((x, i) => S.on('4.16s', i * 4) ? <rect key={i} x={lerp(x, 470, snap)} y={380} width={lerp(76, 256, snap)} height={lerp(54, 64, snap)} rx={8} fill={rgba(C.violet, 0.16)} stroke={C.violet} strokeWidth={3} opacity={P.l('4.16s', 8, i * 4) * (i === 0 ? 1 : 1 - snap)} /> : null)}
        {S.on('8.08s') ? <rect x={760} y={380} width={150} height={54} rx={8} fill={rgba(C.amber, 0.16)} stroke={C.amber} strokeWidth={3} opacity={P.l('8.08s', 10)} /> : null}
        <TickG x={950} y={404} p={P.e('10.56s', 10)} c={C.violet} s={0.8} />
        {S.on('12.32s') ? <g opacity={P.l('12.32s', 10)}>
          <Badge x={490} y={526} r={20} />
          <rect x={530} y={486} width={140} height={80} rx={8} fill={rgba(C.teal, 0.1)} stroke={C.teal} strokeWidth={3} />
          <circle cx={566} cy={526} r={14} fill="none" stroke={C.teal} strokeWidth={2.5} /><rect x={596} y={516} width={54} height={20} rx={4} fill={rgba(C.teal, 0.4)} />
        </g> : null}
        <StationArc x={st[0].x} y={st[0].y} r={60} p={P.e('14.88s', 16)} n="①" c={C.teal} lx={st[0].x + 100} ly={st[0].y - 30} />
        {tracer > 0 && tracer < 1 ? <circle cx={st[0].x + 60 * Math.cos(-Math.PI / 2 + tracer * Math.PI * 2)} cy={st[0].y + 60 * Math.sin(-Math.PI / 2 + tracer * Math.PI * 2)} r={9} fill={C.teal} /> : null}
        {/* station 2: code */}
        {S.on('22.88s') ? <g opacity={P.l('22.88s', 10)}>
          <rect x={1240} y={340} width={220} height={120} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} />
          {[0, 1, 2, 3].map(k => <rect key={k} x={1256 + (k % 2) * 16} y={358 + k * 24} width={150 - (k % 3) * 30} height={10} rx={5} fill={k < 2 && S.on('24.56s') ? C.violet : rgba(C.blue, 0.7)} />)}
        </g> : null}
        <Arrow x1={924} y1={380} x2={1230} y2={380} at="24.56s" color={C.violet} w={4} />
        {/* station 3: testing */}
        <StationArc x={st[2].x} y={st[2].y} r={60} p={P.e('27.20s', 16)} n="②" c={C.teal} lx={st[2].x + 100} ly={st[2].y - 30} />
        {S.on('27.20s') ? <Probe x={st[2].x} y={690} s={1} o={P.l('27.20s', 10)} /> : null}
        <Arrow x1={1340} y1={670} x2={780} y2={448} at="32.08s" color={C.red} w={4} bend={-30} />
        <Arrow x1={1378} y1={662} x2={1378} y2={470} at="32.08s" d={4} color={C.red} w={4} />
        {/* station 4: operation */}
        {S.on('35.12s') ? <g opacity={P.l('35.12s', 10)}>
          <rect x={462} y={680} width={160} height={74} rx={14} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={3.5} />
          <rect x={482} y={698} width={70} height={14} rx={6} fill={rgba(C.blue, 0.6)} /><rect x={482} y={722} width={110} height={14} rx={6} fill={rgba(C.blue, 0.4)} />
        </g> : null}
        {S.on('37.68s') ? <Probe x={680} y={690} s={0.85} o={P.l('37.68s', 10)} /> : null}
        <StationArc x={st[3].x} y={st[3].y} r={60} p={P.e('42.32s', 16)} n="③" c={C.teal} lx={st[3].x + 100} ly={st[3].y - 30} />
        {ret > 0 ? <Tx x={250} y={575} s={40} c={C.amber} w={800} a="middle" o={ret}>④</Tx> : null}
        {/* one pulse round the whole circuit */}
        {pulse > 0 && pulse < 1 ? (() => { const q = loopPt(G6, ST_U[0] + pulse); return <circle cx={q.x} cy={q.y} r={14} fill={C.text} />; })() : null}
      </Svg>
      <Illus x={1650} y={150} at="1.60s" />
      <Lbl at="1.60s" x={st[0].x - 120} y={160} w={240} a="center" s={28} c={C.dim} wt={700}>models</Lbl>
      <Lbl at="1.60s" x={st[1].x - 120} y={160} w={240} a="center" s={28} c={C.dim} wt={700}>code</Lbl>
      <Lbl at="1.60s" x={st[2].x - 120} y={910} w={240} a="center" s={28} c={C.dim} wt={700}>testing</Lbl>
      <Lbl at="1.60s" x={st[3].x - 120} y={910} w={240} a="center" s={28} c={C.dim} wt={700}>operation</Lbl>
      <Lbl at="3.24s" x={340} y={458} w={140} a="center" s={24} c={C.slate} it>engineers</Lbl>
      {S.on('8.08s') ? <div style={{position: 'absolute', left: 760, top: 392, width: 150, textAlign: 'center', opacity: P.l('8.08s', 10), ...txt(22, 700, C.amber)}}>{rewrite > 0.5 ? 'updated' : 'environment'}</div> : null}
      <Lbl at="12.32s" x={690} y={508} w={300} s={24} c={C.slate} it>customer, simulating</Lbl>
      <Lbl at="14.88s" x={380} y={596} w={560} s={28} c={C.teal} wt={700}>loop one: model, analyze, repeat</Lbl>
      <Lbl at="18.00s" x={380} y={636} w={560} s={24} c={C.dim} it>small models composed into larger ones</Lbl>
      <Lbl at="24.56s" x={930} y={396} w={300} a="center" s={24} c={C.violet} it>some synthesized</Lbl>
      <Lbl at="27.20s" x={690} y={746} w={600} a="right" s={26} c={C.teal} wt={700}>loop two: testing, with runtime verification</Lbl>
      <Lbl at="32.08s" x={770} y={786} w={520} a="right" s={24} c={C.red} it>defects fix the models or the code</Lbl>
      <Lbl at="35.12s" x={736} y={688} w={440} s={28} c={C.teal} wt={700}>loop three: watched in operation</Lbl>
      <Lbl at="43.68s" x={60} y={960} w={900} s={28} c={C.amber} wt={700}>④ loop four: field data updates the assumptions</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S6-2 Model a little
const Swap: React.FC<{a: string; b: string; p: number; c: string}> = ({a, b, p, c}) => (
  <span style={{display: 'inline-grid', verticalAlign: 'bottom'}}>
    <span style={{gridArea: '1/1', opacity: 1 - p, transform: `translateY(${-50 * p}px)`, color: C.text}}>{a}</span>
    <span style={{gridArea: '1/1', opacity: p, transform: `translateY(${-40 * (1 - p)}px)`, color: c, textAlign: 'center'}}>{b}</span>
  </span>
);
export const F28: React.FC = () => {
  const S = useS();
  const P = useP();
  const w = P.l('8.96s', 120);
  const s1 = P.e('15.84s', 14), s2 = P.e('17.04s', 14), s3 = P.e('18.48s', 14), lrn = P.e('20.64s', 14);
  const seg = (i: number) => clamp01(w * 7 - i);
  const sim = P.e('27.44s', 18);
  const front = P.e('30.20s', 16);
  return (
    <>
      <Lbl at="2.04s" x={100} y={140} s={28} c={C.dim} wt={800}>FROM AGILE</Lbl>
      {[0, 1, 2].map(i => (
        <In key={i} at="2.04s" d={i * 4} x={100 + i * 580} y={190} w={540} h={80} from="up">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `2.5px ${i === 0 && S.on('4.00s') || i === 1 && S.on('23.36s') ? 'solid' : 'dashed'} ${C.line}`, background: rgba(C.panel, 0.6), display: 'flex', alignItems: 'center', padding: '0 24px', ...txt(34, 800, C.text)}}>
            <span style={{color: C.dim, marginRight: 16}}>{i + 1}</span>
            {i === 0 && S.on('4.00s') ? <span style={{opacity: P.l('4.00s', 10)}}>the rhythm</span> : null}
            {i === 1 && S.on('23.36s') ? <span style={{opacity: P.l('23.36s', 10)}}>the customer</span> : null}
          </div>
        </In>
      ))}
      {S.on('8.96s') ? (
        <div style={{position: 'absolute', left: 0, top: 380, width: 1920, textAlign: 'center', ...txt(46, 700, C.text)}}>
          <span style={{opacity: seg(0)}}><Swap a="build" b="model" p={s1} c={C.violet} /></span>
          <span style={{opacity: seg(1)}}> a little, </span>
          <span style={{opacity: seg(2)}}><Swap a="test" b="simulate" p={s2} c={C.teal} /></span>
          <span style={{opacity: seg(3)}}> a little, </span>
          <span style={{opacity: seg(4)}}><Swap a="experiment" b="formally verify" p={s3} c={C.violet} /></span>
          <span style={{opacity: seg(5)}}> a little — </span>
          <span style={{opacity: seg(6), color: mix(C.text, C.green, lrn)}}>learn a lot.</span>
        </div>
      ) : null}
      <Lbl at="6.24s" out="15.84s" x={0} y={500} w={1920} a="center" s={32} c={C.dim} it>a U.S. Navy rear admiral, on agile</Lbl>
            {/* the customer and the simulator */}
      <In at="26.28s" x={360} y={660} w={260} h={170} from="up">
        <MiniCard c={C.violet} h="100%"><div style={txt(30, 800, C.violet)}>formal model</div><div style={{...txt(24, 600, C.dim), marginTop: 6}}>executable</div></MiniCard>
      </In>
      {sim > 0 ? (
        <div style={{position: 'absolute', left: 680, top: 620, width: 520 * sim, height: 300, overflow: 'hidden', borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.06)}}>
          <div style={{position: 'absolute', left: 18, top: 12, ...txt(26, 700, C.teal)}}>simulation</div>
          <svg width={520} height={300} style={{position: 'absolute', left: 0, top: 0, opacity: front}}>
            <rect x={40} y={70} width={440} height={200} rx={18} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
            {[0, 1, 2].map(i => <g key={i}><circle cx={120 + i * 140} cy={150} r={42} fill="none" stroke={C.slate} strokeWidth={4} /><line x1={120 + i * 140} y1={150} x2={120 + i * 140 + 30 * Math.cos(-1 + i)} y2={150 + 30 * Math.sin(-1 + i)} stroke={C.teal} strokeWidth={4} /></g>)}
            {[0, 1, 2, 3].map(i => <rect key={i} x={90 + i * 95} y={216} width={60} height={30} rx={8} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2} />)}
          </svg>
        </div>
      ) : null}
      <Svg>
        {sim > 0 ? <path d="M620,745 L676,745" stroke={C.teal} strokeWidth={4} /> : null}
        {S.on('32.64s') ? <Badge x={1320} y={740} r={28} o={P.l('32.64s', 10)} /> : null}
        <TickG x={1400} y={720} p={P.e('35.12s', 10)} c={C.green} />
      </Svg>
      <Illus x={1000} y={930} at="30.20s" />
      <Lbl at="30.20s" x={680} y={590} w={520} a="right" s={24} c={C.dim} it>a front end like the real system's</Lbl>
      <Lbl at="32.64s" x={1260} y={830} w={300} s={28} c={C.slate} it>customer</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S6-3 One operation at a time (pause)
export const F29: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const L = {x: 120, y: 450, w: 760, h: 300}, R = {x: 1040, y: 450, w: 760, h: 300};
  const merge = P.e('26.90s', 30);
  const curl = P.e('26.90s', 30, 10);
  const red = P.e('28.34s', 14);
  const brk = P.e('32.18s', 10);
  const comp = P.e('34.94s', 16);
  const chk = P.l('37.18s', 16);
  const glow = P.e('17.04s', 12);
  const tunL = P.e('s1', 18), tunR = P.e('14.08s', 18);
  // merged tunnel spans the middle
  const MX = lerp(L.x, 380, merge), MW = lerp(L.w, 1160, merge);
  const m1x = lerp(L.x + 380, 860, merge), m2x = lerp(R.x + 380, 1140, merge);
  const balL = [0.48, 0.55, 0.45], balBad = [0.48 + 0.42 * brk, 0.55 - 0.45 * brk, 0.45 + 0.4 * brk];
  return (
    <>
      <Lbl at="1.04s" x={100} y={140} s={40} wt={800} c={C.text}>one operation at a time</Lbl>
      <In at="3.68s" x={660} y={138} w={150} h={60} from="pop"><MiniCard c={C.violet} h="100%" pad="6px 10px"><div style={{...txt(24, 700, C.violet), textAlign: 'center'}}>model</div></MiniCard></In>
      <Svg>
        {/* left tunnel: cruise control (it becomes the shared tunnel) */}
        {tunL > 0 ? <g>
          <Tunnel x={MX} y={L.y} w={MW} h={L.h} p={tunL} />
          {S.on('8.48s') ? <Smoke x0={MX + 20} x1={MX + MW - 20} ys={[470, 520, 570, 620, 670]} body={{x: m1x, y: 570, w: 140, h: 26}} t={t} curl={curl} curlC={red > 0.5 ? C.red : C.teal} /> : null}
          {S.on('8.48s') ? <g opacity={P.l('8.48s', 10)}><Sting x={m1x} y1={L.y + L.h} y2={590} /><PlaneS x={m1x} y={570} L={200} c={C.violet} /></g> : null}
          {S.on('8.48s') ? <Balance x={lerp(L.x + 280, 860, merge)} y={L.y + L.h + 24} vals={merge > 0.5 ? balBad : balL} glow={merge > 0.5 ? 0 : glow} bad={brk} o={P.l('8.48s', 10)} /> : null}
        </g> : null}
        {/* right tunnel: automatic parking */}
        {tunR > 0 ? <g>
          {merge < 1 ? <Tunnel x={R.x} y={R.y} w={R.w} h={R.h} p={tunR} o={1 - merge} /> : null}
          {merge < 1 ? <Smoke x0={R.x + 20} x1={R.x + R.w - 20} ys={[470, 520, 570, 620, 670]} body={{x: R.x + 380, y: 570, w: 140, h: 26}} t={t} o={1 - merge} /> : null}
          <Sting x={m2x} y1={R.y + R.h} y2={590} o={tunR} />
          <PlaneS x={m2x} y={570} L={200} c={C.violet} o={tunR} />
          {merge < 1 ? <Balance x={R.x + 280} y={R.y + R.h + 24} vals={[0.5, 0.42, 0.58]} glow={glow} o={tunR * (1 - merge)} /> : null}
        </g> : null}
        {[['9.76s', 0], ['10.56s', 1], ['11.60s', 2]].map(([k, i]) => <g key={k as string} opacity={1 - merge}><TickG x={L.x + 540 + (i as number) * 44} y={L.y + L.h + 70} p={P.e(k as string, 10)} c={C.violet} s={0.8} /></g>)}
        {S.on('15.52s') ? [0, 1, 2].map(i => <g key={i} opacity={1 - merge}><TickG x={R.x + 540 + i * 44} y={R.y + R.h + 70} p={P.e('15.52s', 10, i * 4)} c={C.violet} s={0.8} /></g>) : null}
        {[0, 1].map(i => { const cx0 = i ? m2x : m1x; const x0 = lerp(cx0 - 125, m1x - 125, comp), x1 = lerp(cx0 + 125, m2x + 125, comp); return comp > 0 ? <rect key={i} x={x0} y={510} width={x1 - x0} height={120} rx={14} fill="none" stroke={C.violet} strokeWidth={4} opacity={i ? 1 - comp : 1} /> : null; })}
        {chk > 0 ? <line x1={m1x - 125} y1={500} x2={m1x - 125 + (m2x - m1x + 250) * chk} y2={500} stroke={C.violet} strokeWidth={7} strokeLinecap="round" /> : null}
      </Svg>
      <Lbl at="8.48s" out="26.90s" x={L.x + 20} y={L.y - 46} s={30} c={C.violet} wt={800}>cruise control</Lbl>
      <Lbl at="14.08s" out="26.90s" x={R.x + 20} y={R.y - 46} s={30} c={C.violet} wt={800}>automatic parking</Lbl>
      <Lbl at="9.76s" out="26.90s" x={L.x + 500} y={L.y + L.h + 96} w={240} s={22} c={C.dim}>model · verify · validate</Lbl>
      <Lbl at="15.52s" out="26.90s" x={R.x + 500} y={R.y + R.h + 96} w={240} s={22} c={C.dim}>model · verify · validate</Lbl>
      <Lbl at="17.04s" out="24.50s" x={0} y={226} w={1920} a="center" s={34} c={C.green} wt={700}>both pass</Lbl>
      <Lbl at="18.80s" out="24.50s" x={0} y={290} w={1920} a="center" s={48} wt={800} c={C.text}>Is the car safe?</Lbl>
      <Lbl at="19.76s" out="24.50s" x={0} y={356} w={1920} a="center" s={32} wt={700} c={C.amber}>Your turn.</Lbl>
      <Lbl at="24.50s" x={0} y={240} w={1920} a="center" s={48} wt={800} c={C.text}>Not necessarily.</Lbl>
      <Lbl at="34.94s" out="38.02s" x={0} y={316} w={1920} a="center" s={30} wt={700} c={C.violet}>compose the models, and check the combination</Lbl>
      <Lbl at="28.34s" x={1100} y={L.y - 46} w={440} a="right" s={30} c={C.red} wt={800}>feature interaction</Lbl>
      <Lbl at="32.18s" x={1080} y={L.y + L.h + 50} w={500} s={28} c={C.red} wt={700}>a critical property breaks</Lbl>
      <Lbl at="38.02s" x={0} y={316} w={1920} a="center" s={30} c={C.text} it>a 2009 analysis of a semiautonomous car</Lbl>
      <Lbl at="42.90s" x={0} y={900} w={1920} a="center" s={50} c={C.red} wt={800}>11 critical design defects</Lbl>
      <Illus x={1640} y={L.y - 40} at="s1" />
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- S6-4 Three more pieces
const G64: LoopG = {cx: 330, cy: 620, w: 420, h: 420, r: 80};
export const F30: React.FC = () => {
  const S = useS();
  const P = useP();
  const st = ST_U.map(u => loopPt(G64, u));
  const lift = (k: string) => P.e(k, 18);
  const heads: [string, string][] = [['14.00s', 'variables'], ['15.12s', 'data types'], ['15.68s', 'operations'], ['16.64s', 'properties'], ['18.24s', 'environmental assumptions']];
  const dash = P.e('27.84s', 10);
  const fam = P.e('31.44s', 18);
  const shared = P.e('35.04s', 14);
  const split = P.e('36.72s', 18);
  const pays = P.e('39.04s', 16);
  const MX = 760, MY = 420, DX = 1150, DY = 340;
  const outS3 = 1 - P.l('s3', 12);
  const bars = [lerp(240, 120, split), lerp(0, 120, split) - 60 * pays, 60 * pays];
  return (
    <>
      <Svg>
        <Loop g={G64} p={P.e('0.00s', 20)} duct={24} />
        {S.on('4.64s') ? <Probe x={st[2].x} y={st[2].y - 76} s={0.8} o={P.l('4.64s', 10)} /> : null}
        {S.on('5.84s') ? <Probe x={st[3].x} y={st[3].y - 76} s={0.8} o={P.l('5.84s', 10)} /> : null}
      </Svg>
      {['runtime verification: monitor or enforce', 'requirements document', 'product lines'].map((l, i) => (
        <In key={i} at="0.00s" d={i * 4} x={720 + i * 380} y={180} w={350} h={96} from="up">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `2.5px ${S.on(['7.44s', '10.16s', '31.44s'][i]) ? 'solid' : 'dashed'} ${C.line}`, background: rgba(C.panel, 0.6), display: 'flex', alignItems: 'center', padding: '0 18px', ...txt(28, 800, C.text), whiteSpace: 'normal', lineHeight: 1.15}}>
            <span style={{color: C.dim, marginRight: 12}}>{i + 1}</span>
            <span style={{opacity: P.l(['7.44s', '10.16s', '31.44s'][i], 10)}}>{l}</span>
          </div>
        </In>
      ))}
      {/* s2: model and the document */}
      <div style={{opacity: outS3}}>
        <In at="10.16s" x={MX} y={MY} w={260} h={300} from="up">
          <MiniCard c={C.violet} h="100%"><div style={txt(30, 800, C.violet)}>formal model</div>
            <svg width={220} height={200} style={{marginTop: 10}}>{[[50, 50], [160, 50], [50, 150], [160, 150]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={40} ry={24} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={2.5} />)}<line x1={90} y1={50} x2={120} y2={50} stroke={C.violet} strokeWidth={2.5} /><line x1={50} y1={74} x2={50} y2={126} stroke={C.violet} strokeWidth={2.5} /></svg>
          </MiniCard>
        </In>
        <In at="10.16s" x={DX} y={DY} w={560} h={430} from="up">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 12, background: '#1e2440', border: `3px solid ${C.slate}`, padding: '20px 28px'}}>
            <div style={txt(30, 800, C.slate)}>requirements document</div>
            {Array.from({length: 9}, (_, i) => <div key={i} style={{height: 2, background: rgba(C.slate, 0.25), marginTop: 36}} />)}
          </div>
        </In>
        {heads.map(([k, h], i) => {
          if (!S.on(k)) return null;
          const p = lift(k);
          return <div key={i} style={{position: 'absolute', left: lerp(MX + 30, DX + 30, p), top: lerp(MY + 120, DY + 74 + i * 66, p) - 40 * Math.sin(Math.PI * p), ...txt(30, 700, C.violet)}}>{h}</div>;
        })}
        <In at="22.80s" x={MX - 140} y={780} w={400} h={200} from="up">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08), padding: 16}}>
            <div style={txt(26, 700, C.blue)}>a running demo</div>
            <div style={{display: 'flex', gap: 14, marginTop: 30, padding: 8, borderRadius: 10, border: `3px dashed ${rgba(C.amber, dash)}`}}>
              {[0, 1, 2, 3].map(i => <div key={i} style={{width: 64, height: 40, borderRadius: 8, background: rgba(C.blue, 0.3), border: `2px solid ${C.blue}`}} />)}
            </div>
          </div>
        </In>
        {dash > 0 ? <div style={{position: 'absolute', left: MX + 280, top: 860, opacity: dash, ...txt(30, 700, C.amber)}}><span style={{fontSize: 56, marginRight: 14}}>?</span>required, or one option among many?</div> : null}
      </div>
      {/* s3: a product family */}
      {fam > 0 ? (
        <>
          <In at="31.44s" x={1060} y={340} w={360} h={90} from="pop">
            <MiniCard c={C.violet} h="100%"><div style={{...txt(30, 800, C.violet), textAlign: 'center'}}>one verified model</div></MiniCard>
          </In>
          <Svg>
            {[{x: 850, L: 260}, {x: 1240, L: 330}, {x: 1630, L: 410}].map((v, i) => (
              <g key={i} opacity={clamp01(fam * 3 - i * 0.6)}>
                <line x1={1240} y1={432} x2={v.x} y2={520} stroke={rgba(C.violet, 0.6)} strokeWidth={3} />
                <PlaneS x={v.x} y={600} L={v.L} c={C.blue} />
                {shared > 0 ? <g opacity={shared}>
                  <ellipse cx={v.x - 0.02 * v.L} cy={600 + 0.02 * v.L} rx={0.17 * v.L} ry={0.025 * v.L + 4} fill={rgba(C.violet, 0.6)} />
                  <path d={`M${v.x - 0.47 * v.L},${600 - 0.055 * v.L} L${v.x - 0.5 * v.L},${600 - 0.24 * v.L}`} stroke={C.violet} strokeWidth={8} />
                </g> : null}
                {split > 0 && bars[i] > 1 ? <rect x={v.x - 40} y={960 - bars[i]} width={80} height={bars[i]} rx={8} fill={rgba(C.violet, 0.45)} stroke={C.violet} strokeWidth={2.5} /> : null}
              </g>
            ))}
            {pays > 0 ? <g opacity={pays}><line x1={760} y1={870} x2={1800} y2={870} stroke={C.green} strokeWidth={3} strokeDasharray="12 8" /></g> : null}
          </Svg>
          <Lbl at="31.44s" d={10} x={760} y={680} w={1060} s={26} c={C.dim} it>short, standard and stretched</Lbl>
          <Lbl at="35.04s" x={1500} y={680} w={320} a="right" s={26} c={C.violet} wt={700}>shared parts</Lbl>
          <Lbl at="36.72s" x={460} y={910} w={320} a="right" s={24} c={C.dim} it>model cost, per product</Lbl>
          <Lbl at="39.04s" x={1300} y={810} w={500} a="right" s={28} c={C.green} wt={800}>pays for itself</Lbl>
          <Illus x={1640} y={300} at="31.44s" />
        </>
      ) : null}
      <Lbl at="0.00s" x={120} y={360} w={420} a="center" s={26} c={C.dim} it>the loop</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S6-5 What stands in the way
const MiniTables: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={170} height={120} rx={8} fill={C.panel2} stroke={C.violet} strokeWidth={3} />
    {[0, 1].map(r => [0, 1].map(c => <g key={`${r}${c}`}><rect x={x + 12 + c * 80} y={y + 12 + r * 52} width={66} height={44} rx={4} fill={rgba(C.violet, 0.1)} stroke={C.violet} strokeWidth={1.5} /><line x1={x + 52 + c * 80} y1={y + 12 + r * 52} x2={x + 52 + c * 80} y2={y + 56 + r * 52} stroke={C.violet} strokeWidth={1.2} /></g>))}
  </g>
);
export const F31: React.FC = () => {
  const S = useS();
  const P = useP();
  const PY = 560, PH = 90;
  const path = P.e('s1', 24);
  const AX = [480, 860, 1240];
  const drop = [P.e('16.48s', 14), P.e('23.28s', 14), P.e('30.00s', 14)];
  const lift = [P.e('34.00s', 14), P.e('34.00s', 14, 10), P.e('34.00s', 14, 20)];
  const big = P.e('35.20s', 16);
  const tilt = P.e('36.56s', 30);
  const arm = (x: number, a: number, len: number, o = 1, w = 18) => (
    <g opacity={o}>
      <rect x={x - 10} y={PY - 70} width={20} height={70} rx={4} fill={C.slate} />
      <g transform={`rotate(${a} ${x} ${PY - 60})`}>
        <rect x={x - w / 2} y={PY - 60} width={w} height={len} rx={w / 2} fill={C.slate} />
        {Array.from({length: Math.floor(len / 40)}, (_, i) => <rect key={i} x={x - w / 2} y={PY - 60 + 12 + i * 40} width={w} height={16} fill={C.bg} opacity={0.75} />)}
      </g>
    </g>
  );
  return (
    <>
      {[['3.52s', 'Esterel'], ['4.56s', 'B-Method'], ['5.52s', 'Lustre'], ['6.56s', 'SCR']].map(([k, l], i) => (
        <In key={i} at={k} x={140 + i * 300} y={200} from="up"><span style={{...txt(34, 800, C.violet), padding: '8px 22px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12)}}>{l}</span></In>
      ))}
      <Lbl at="1.68s" x={140} y={140} s={26} c={C.dim} wt={700}>FORMAL METHODS THAT HAVE WORKED ON REAL SYSTEMS</Lbl>
      <Svg>
        {S.on('8.80s') ? <g opacity={P.l('8.80s', 12)}>
          <path d="M1150,226 C1260,226 1320,236 1404,236" fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="6 6" />
          <MiniTables x={1410} y={176} />
        </g> : null}
        {path > 0 ? <g>
          <rect x={100} y={PY} width={1720 * path} height={PH} rx={20} fill={rgba(C.green, 0.08)} stroke={rgba(C.green, 0.5)} strokeWidth={3} />
          <path d={`M130,${PY + PH / 2} L${100 + 1700 * path},${PY + PH / 2}`} stroke={rgba(C.green, 0.5)} strokeWidth={4} strokeDasharray="20 16" />
        </g> : null}
        {AX.map((x, i) => drop[i] > 0 ? <g key={i}>{arm(x, lerp(180, 0, drop[i]) + 180 * lift[i], 200, Math.min(1, drop[i] * 3))}</g> : null)}
        {big > 0 ? <g transform={`translate(${(1 - big) * 120},0)`}>{arm(1600, lerp(0, 50, tilt), 260, big, 26)}</g> : null}
      </Svg>
      <Lbl at="8.80s" x={1395} y={304} w={200} a="center" s={24} c={C.dim}>the A-7 tables</Lbl>
      <Lbl at="s1" x={120} y={PY + 20} s={34} c={C.green} wt={800}>routine use</Lbl>
      <Lbl at="16.48s" x={AX[0] - 160} y={PY + PH + 70} w={320} a="center" s={36} c={C.text} wt={800}>tools</Lbl>
      {['quality', 'usability', 'robustness', 'maintenance'].map((l, i) => <Lbl key={i} at={['17.52s', '18.40s', '19.30s', '21.28s'][i]} x={AX[0] - 160} y={PY + PH + 118 + i * 36} w={320} a="center" s={28} c={C.dim}>{l}</Lbl>)}
      <Lbl at="23.28s" x={AX[1] - 170} y={PY + PH + 70} w={340} a="center" s={36} c={C.text} wt={800}>foundations</Lbl>
      <Lbl at="23.28s" d={6} x={AX[1] - 170} y={PY + PH + 118} w={340} a="center" s={28} c={C.dim}>a solid mathematical basis for engineers' models</Lbl>
      <Lbl at="30.00s" x={AX[2] - 160} y={PY + PH + 70} w={320} a="center" s={36} c={C.text} wt={800}>training</Lbl>
      <Lbl at="30.00s" d={6} x={AX[2] - 160} y={PY + PH + 118} w={320} a="center" s={28} c={C.dim}>most developers have none</Lbl>
      <Lbl at="38.48s" x={1440} y={PY + PH + 70} w={360} a="center" s={38} c={C.red} wt={800}>today's high cost</Lbl>
    </>
  );
};
