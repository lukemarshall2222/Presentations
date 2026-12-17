// Scenes for section 1: A proof harness (S1-1 … S1-4)
import React from 'react';
import {C, MONO, rgba, useS, In, T, H, Svg, Arrow, rnd} from '../kit';
import {CodeCard, CBMC} from '../kani';
import {Illus} from '../fx';
import {ROUND_UP, TEST, HARN, ROUND_UP_OPT, HARN_OPT, FStrip, StripBody, Bay, Readout, Scope, Hold, Cap, Pill, geo, lerp, clamp01, bell, txt, ROSE} from '../motifs';

// ---------------------------------------------------------------- F03 · S1-1 A harness looks like a test
const RUL = (x: number, y: number, w: number) => ({x, y, w});
export const F03: React.FC = () => {
  const S = useS();
  const s = 30;
  const gT = geo(100, 300, s, true), gH = geo(1020, 300, s, true);
  const shrink = S.ease('s2', 24);
  const railsOut = 1 - S.lin('s1', 12);
  const rails = [
    {k: '11.44s', t: 'set up', a: 24, b: 29, hy: gH.mid(2), hy2: gH.mid(3)},
    {k: '12.68s', t: 'call', a: 15, b: 23, hy: gH.mid(4)},
    {k: '13.72s', t: 'assert', a: 4, b: 14, hy: gH.mid(5)},
  ];
  const ty = gT.mid(2);
  const rl = RUL(100, 760, 800), rr = RUL(1020, 760, 800);
  const fill = S.ease('22.0s', S.at('23.76s') - S.at('22.0s'));
  const anyX = gH.col(17) + 90;
  // the radar sweep
  const SC = {cx: 960, cy: 640, r: 290};
  const BL = Array.from({length: 18}, (_, i) => {
    const a = rnd('a' + i) * 360, d = 0.25 + 0.68 * rnd('d' + i);
    const kind = i < 6 ? 't' : i < 9 ? 'h' : 'o';
    return {a, x: SC.cx + Math.cos((a * Math.PI) / 180) * d * SC.r, y: SC.cy + Math.sin((a * Math.PI) / 180) * d * SC.r, kind};
  });
  const NAMES = ['check_round_up', 'check_align_one', 'check_double'];
  const sw1 = S.lin('26.48s', 78), sw2 = S.lin('30.0s', 60);
  const sweep = S.on('30.0s') ? (sw2 < 1 ? -90 + 360 * sw2 : null) : S.on('26.48s') && sw1 < 1 ? -90 + 360 * sw1 : null;
  const passed = (a: number, p: number) => ((a + 90 + 360) % 360) / 360 <= p;
  const dimScope = S.ease('s3', 16);
  return (
    <>
      <H color={C.teal}>A harness looks like a test</H>
      {[0, 1].map(side => (
      <div key={side} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${1 - 0.55 * shrink})`, transformOrigin: side ? '1820px 230px' : '100px 230px', opacity: 1 - 0.2 * shrink, clipPath: side ? 'inset(0 0 0 960px)' : 'inset(0 960px 0 0)'}}>
        <In at="2.32s" x={100} y={252} from="fade"><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a test</T></In>
        <CodeCard x={100} y={300} w={800} s={s} gut at="2.32s" lines={TEST.map(t => ({t}))} marks={rails.map(r => ({at: r.k, line: 3, a: r.a, b: r.b, c: C.gold, out: 's1'}))} />
        <In at="6.0s" x={1020} y={252} from="fade"><T s={26} w={800} c={C.teal} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a proof harness</T></In>
        <CodeCard x={1020} y={300} w={800} s={s} gut at="6.0s" lines={HARN.map(t => ({t, m: 'h' as any}))} marks={rails.flatMap(r => [{at: r.k, line: r.t === 'set up' ? 3 : r.t === 'call' ? 5 : 6, a: 4, b: r.t === 'set up' ? 28 : r.t === 'call' ? 30 : 20, c: C.gold, out: 's1'}, ...(r.t === 'set up' ? [{at: r.k, line: 4, a: 4, b: 32, c: C.gold, out: 's1'}] : [])])} />
        {/* rails between matching lines */}
        <Svg>
          {rails.map((r, i) => {
            const p = S.ease(r.k, 14);
            if (p <= 0 || railsOut <= 0) return null;
            const x0 = gT.col(36) + 6, y0 = ty;
            const path = `M${x0},${y0} C${900},${y0} ${900},${r.hy} ${1030},${r.hy}`;
            return (
              <g key={i} opacity={railsOut}>
                <path d={path} fill="none" stroke={rgba(C.gold, 0.85)} strokeWidth={3} strokeDasharray="5 9" opacity={p} />
              </g>
            );
          })}
        </Svg>
        {rails.map((r, i) => (
          <In key={i} at={r.k} out="s1" x={905} y={r.hy - 20} w={110} from="fade"><div style={{textAlign: 'center'}}><Pill c={C.gold} s={22}>{r.t}</Pill></div></In>
        ))}
        {/* u32 rulers */}
        {[rl, rr].map((R, i) => (
          <In key={i} at="s1" d={i * 4} x={R.x} y={R.y} w={R.w} from="fade">
            <div style={{position: 'relative', height: 30, borderRadius: 8, border: `2px solid ${rgba(C.slate, 0.7)}`, background: '#0c1016', overflow: 'hidden'}}>
              {i === 1 ? <div style={{position: 'absolute', top: 0, bottom: 0, left: `${(anyX - R.x) / R.w * 100 * (1 - fill)}%`, right: `${(1 - (anyX - R.x) / R.w) * 100 * (1 - fill)}%`, background: rgba(C.violet, 0.85), opacity: S.on('22.0s') ? 1 : 0}} /> : null}
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, ...txt(24, 500, C.dim, true)}}><span>0</span><span style={{color: i ? C.violet : C.dim, fontWeight: 700}}>x: u32</span><span>4294967295</span></div>
          </In>
        ))}
        {S.on('22.0s') ? <Svg><line x1={anyX} y1={gH.mid(2) + 24} x2={anyX} y2={rr.y} stroke={C.violet} strokeWidth={4} strokeDasharray="6 6" opacity={S.lin('22.0s', 8)} /></Svg> : null}
        {/* the test's two lamps */}
        {S.on('18.88s') ? (
          <Svg>
            {[0, 1].map(k => <g key={k} opacity={S.lin('18.88s', 8, k * 4)}><circle cx={rl.x + 8 + k * 9} cy={rl.y + 15} r={6} fill={C.gold} /><line x1={rl.x + 8 + k * 9} y1={rl.y - 4} x2={rl.x + 70 + k * 90} y2={rl.y - 46} stroke={C.gold} strokeWidth={2} /></g>)}
          </Svg>
        ) : null}
        <In at="18.88s" x={rl.x + 60} y={rl.y - 92} from="fade"><Pill c={C.gold} s={26} mono>10</Pill></In>
        <In at="18.88s" d={4} x={rl.x + 150} y={rl.y - 92} from="fade"><Pill c={C.gold} s={26} mono>16</Pill></In>
        <Cap at="18.88s" d={8} x={rl.x + 260} y={rl.y - 86} w={500} c={C.dim} s={26}>two values, tried</Cap>
        <Cap at="23.76s" x={rr.x + 160} y={rr.y - 86} w={640} c={C.violet} s={26}>every u32, from kani::any()</Cap>
      </div>
      ))}
      {/* radar sweep over a crate */}
      {S.on('s2') ? (
        <>
          <Svg>
            <g opacity={S.ease('s2', 18)}>
              <Scope cx={SC.cx} cy={SC.cy} r={SC.r} sweep={sweep} sweepC={S.on('30.0s') ? C.teal : C.slate} dim={dimScope}>
                {BL.map((b, i) => {
                  const lit = b.kind === 't' ? S.on('26.48s') && (S.on('30.0s') || passed(b.a, sw1)) : b.kind === 'h' ? S.on('30.0s') && passed(b.a, sw2) : false;
                  const c = b.kind === 'h' ? C.teal : C.slate;
                  return <g key={i}>{lit ? <circle cx={b.x} cy={b.y} r={20} fill={rgba(c, 0.25)} /> : null}<circle cx={b.x} cy={b.y} r={lit ? 9 : 6} fill={lit ? c : rgba(C.slate, 0.35)} /></g>;
                })}
              </Scope>
            </g>
          </Svg>
          {BL.filter(b => b.kind === 'h').map((b, i) => (
            <In key={i} at="32.08s" d={i * 3} out="s3" x={b.x + (b.x > SC.cx ? 22 : -262)} y={b.y - 22} w={240} from="fade">
              <StripBody w={240} name={NAMES[i]} s={18} edge={C.teal} />
            </In>
          ))}
          <In at="26.48s" x={100} y={600} from="fade" out="s3"><Pill c={C.slate} s={30} mono>cargo test</Pill><T s={24} w={600} c={C.dim} style={{marginTop: 8}}>finds every #[test]</T></In>
          <In at="30.0s" x={1440} y={600} from="fade" out="s3"><Pill c={C.teal} s={30} mono>cargo kani</Pill><T s={24} w={600} c={C.dim} style={{marginTop: 8}}>finds every #[kani::proof]</T></In>
          <Illus x={SC.cx + SC.r - 60} y={SC.cy + SC.r - 20} t="illustration" at="s2" d={10} />
        </>
      ) : null}
      {S.on('s3') ? (
        <In at="s3" x={160} y={600} w={1600} from="fade">
          <T s={50} w={800} center>A harness is a test whose inputs are <span style={{color: S.on('35.36s') ? C.violet : C.text}}>every</span> value.</T>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F04 · S1-2 kani::any(): every value at once
const QPATH = (cx: number, cy: number, u: number): [number, number] => {
  // the outline of one large "?": hook (arc), neck, stem, then the dot
  const R = 120;
  if (u < 0.62) {
    const t = u / 0.62, a = ((160 + t * 255) * Math.PI) / 180;
    return [cx + Math.cos(a) * R, cy - 90 + Math.sin(a) * R];
  }
  const a1 = ((160 + 255) * Math.PI) / 180, ex = cx + Math.cos(a1) * R, ey = cy - 90 + Math.sin(a1) * R;
  if (u < 0.78) { const t = (u - 0.62) / 0.16; return [lerp(ex, cx, t), lerp(ey, cy + 70, t)]; }
  if (u < 0.92) { const t = (u - 0.78) / 0.14; return [cx, lerp(cy + 70, cy + 120, t)]; }
  const t = (u - 0.92) / 0.08, a = t * Math.PI * 6;
  return [cx + Math.cos(a) * 10 * t, cy + 175 + Math.sin(a) * 10 * t];
};
export const F04: React.FC = () => {
  const S = useS();
  const s = 52;
  const g = geo(330, 260, s);
  const callX = g.col(17), callX2 = g.col(28);
  // reel
  const spin = S.lin('2.72s', 12);
  const reelO = 1 - S.lin('5.68s', 8);
  const stretch = S.ease('5.68s', 22);
  const RX = 200, RW = 1460, RY = 600;
  const rx0 = (callX + callX2) / 2 - 50;
  const rulerL = lerp(rx0, RX, stretch), rulerR = lerp(rx0 + 100, RX + RW, stretch), rulerY = lerp(400, RY, stretch), rulerH = lerp(80, 40, stretch);
  const fillAll = S.on('11.68s');
  const rulersOut = 1 - S.lin('s4', 14);
  const GY = 450;
  const grey = S.ease('s3', 18);
  const pulse = bell(S.lin('21.68s', 24));
  // the code that bends into "?"
  const CODE = [...ROUND_UP.slice(1), ...HARN];
  const cs = 22, cx0 = 110, cy0 = 330, lh = cs * 1.45;
  const chars: {ch: string; x: number; y: number; c: string}[] = [];
  CODE.forEach((ln, li) => ln.split('').forEach((ch, ci) => { if (ch !== ' ') chars.push({ch, x: cx0 + 24 + ci * cs * 0.6, y: cy0 + 16 + li * lh, c: li < 3 ? C.blue : C.teal}); }));
  const bend = S.ease('29.52s', 26);
  const drop = S.ease('30.64s', 18);
  const QX = 960, QY = 650;
  const SATX = 1350 + 169, SATY = 360 + 18 + 94 + 44;
  const codeOn = S.on('s4');
  return (
    <>
      <H color={C.violet}>kani::any(): every value at once</H>
      <div style={{opacity: rulersOut}}>
        <CodeCard x={330} y={260} w={1000} s={s} lines={['let align: u32 = kani::any();']} />
        {/* the reel that picks a number, struck out */}
        {S.on('2.72s') && reelO > 0 ? (
          <div style={{position: 'absolute', left: rx0, top: 400, width: 100, height: 80, borderRadius: 12, border: `3px solid ${C.slate}`, background: '#0c1016', overflow: 'hidden', opacity: reelO}}>
            {Array.from({length: 6}, (_, k) => {
              const v = spin < 1 ? Math.floor(rnd('reel' + Math.floor(S.f / 2) + k) * 90 + 10) : 37;
              return k === 0 ? <div key={k} style={{position: 'absolute', left: 0, right: 0, top: spin < 1 ? -20 + ((S.f * 13) % 40) : 12, textAlign: 'center', ...txt(46, 700, C.text, true)}}>{v}</div> : null;
            })}
            {S.on('3.16s') ? <div style={{position: 'absolute', left: 8, right: 8, top: 38, height: 5, background: C.red, transform: `scaleX(${S.ease('3.16s', 8)})`, transformOrigin: 'left'}} /> : null}
          </div>
        ) : null}
        <Cap at="3.16s" out="5.68s" x={rx0 + 120} y={420} w={500} c={C.dim} s={28}>not a number it picked</Cap>
        {/* the value box stretched into a ruler */}
        {S.on('5.68s') ? (
          <div style={{position: 'absolute', left: rulerL, top: rulerY, width: rulerR - rulerL, height: rulerH, borderRadius: 10, border: `3px solid ${C.violet}`, background: fillAll ? rgba(C.violet, 0.85) : '#0c1016', boxSizing: 'border-box'}} />
        ) : null}
        <In at="5.68s" d={14} x={RX} y={RY + 50} from="fade"><T s={26} mono c={C.dim}>0</T></In>
        <In at="8.96s" x={RX + RW - 200} y={RY + 50} w={200} from="fade"><T s={26} mono c={C.dim} style={{textAlign: 'right'}}>4294967295</T></In>
        <In at="5.68s" d={14} x={RX} y={RY - 46} from="fade"><T s={28} w={700} mono c={C.violet}>kani::any()</T></In>
        {/* the die, crossed out */}
        <In at="10.32s" x={RX + RW + 40} y={RY - 16} from="pop">
          <svg width={80} height={80}>
            <rect x={6} y={6} width={66} height={66} rx={12} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
            {[[24, 24], [54, 24], [39, 39], [24, 54], [54, 54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={C.text} />)}
            <line x1={0} y1={78} x2={78} y2={0} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
          </svg>
        </In>
        <Cap at="11.68s" x={RX} y={RY + 92} w={RW} center c={C.violet} s={32} it={false}>not a random value: every value</Cap>
        {/* property testing's ruler, dusted */}
        {S.on('s3') ? (
          <div style={{position: 'absolute', left: RX, top: GY - (1 - grey) * 40, width: RW, height: 40, opacity: grey, borderRadius: 10, border: `3px solid ${C.slate}`, background: pulse > 0 ? rgba(C.amber, 0.28 * pulse) : '#0c1016', boxSizing: 'border-box', overflow: 'hidden'}}>
            {S.on('18.8s') ? Array.from({length: 300}, (_, i) => <div key={i} style={{position: 'absolute', left: rnd('sp' + i) * (RW - 6), top: 8, width: 1, height: 18, background: C.text, opacity: S.lin('18.8s', 10, Math.floor(rnd('st' + i) * 12))}} />) : null}
          </div>
        ) : null}
        <In at="s3" x={RX} y={GY - 46} from="fade"><T s={28} w={700} c={C.slate}>property test</T></In>
        <In at="18.8s" x={RX + 260} y={GY - 46} from="fade"><T s={28} w={600} c={C.dim}>300 of 4,294,967,296</T></In>
        <Illus x={RX + RW - 160} y={GY - 44} t="illustration" at="18.8s" />
      </div>
      {/* doesn't run the code: one logical question */}
      {codeOn ? (
        <>
          <div style={{position: 'absolute', left: cx0, top: cy0, width: 580, height: CODE.length * lh + 30, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, opacity: S.lin('s4', 12) * (1 - bend)}} />
          {chars.map((c, i) => {
            const [qx, qy] = QPATH(QX, QY, i / (chars.length - 1));
            const x = lerp(lerp(c.x, qx, bend), SATX + (qx - QX) * 0.18, drop), y = lerp(lerp(c.y, qy, bend), SATY + (qy - QY) * 0.18, drop);
            return <div key={i} style={{position: 'absolute', left: x - cs * 0.3, top: y - cs * 0.6, ...txt(cs * (1 + 0.35 * bend) * (1 - 0.7 * drop), 700, bend > 0.5 ? C.amber : c.c, true), opacity: S.lin('s4', 12) * (1 - S.lin('30.64s', 10, 14))}}>{c.ch}</div>;
          })}
          <In at="23.68s" x={760} y={340} from="pop">
            <svg width={110} height={110}>
              <circle cx={55} cy={55} r={48} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
              <path d="M42,32 L80,55 L42,78 Z" fill={C.slate} />
              <line x1={14} y1={96} x2={96} y2={14} stroke={C.red} strokeWidth={7} strokeLinecap="round" />
            </svg>
          </In>
          <Cap at="23.68s" d={4} x={880} y={372} w={400} c={C.dim} s={28}>not run</Cap>
          <Cap at="29.52s" x={QX - 240} y={QY + 240} w={480} center c={C.amber} s={30} out="30.64s">one logical question</Cap>
        </>
      ) : null}
      <CBMC x={1350} y={360} s={1.3} at="25.0s" sat={S.on('30.64s', 16) ? <span style={{color: C.amber, fontSize: 30}}>SAT  ?</span> : 'SAT'} />
      <In at="30.64s" d={16} x={1520} y={300} from="fade"><T s={24} w={700} c={C.dim}>the solver</T></In>
      {[['35.04s', C.green, 'no input breaks it'], ['37.28s', C.red, "here's one that does"]].map(([k, c, t], i) => (
        <In key={i} at={k} x={1300} y={760 + i * 80} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 40, height: 40, borderRadius: 99, background: c, boxShadow: `0 0 22px ${c}`}} />
            <T s={34} w={700} c={c}>{t}</T>
            {i === 1 ? <div style={{width: 18, height: 18, borderRadius: 99, background: C.red, marginLeft: 6}} /> : null}
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- F05 · S1-3 What gets checked
const BODY = '(x + align - 1) / align * align';
const STRIPS = [
  {name: 'round_up.assertion.1', desc: 'attempt to add with overflow', st: 'bad', k: '8.88s', op: 3},
  {name: 'round_up.assertion.2', desc: 'attempt to subtract with overflow', st: 'bad', k: '10.96s', op: 11},
  {name: 'round_up.assertion.3', desc: 'attempt to divide by zero', st: 'bad', k: '12.0s', op: 16},
  {name: 'round_up.arithmetic_overflow.1', desc: 'attempt to divide by zero', st: 'ok', k: '14.56s', op: 16},
  {name: 'round_up.division-by-zero.1', desc: 'division by zero', st: 'ok', k: '14.56s', op: 16, d: 8},
  {name: 'round_up.assertion.4', desc: 'attempt to multiply with overflow', st: 'ok', k: '16.24s', op: 24},
  {name: 'check_round_up.assertion.1', desc: 'assertion failed: r >= x', st: 'ok', k: '21.24s', op: -1},
] as const;
export const F05: React.FC = () => {
  const S = useS();
  const BS = 44, bx = 120, by = 380, bcw = BS * 0.6;
  const opX = (c: number) => bx + c * bcw + bcw / 2;
  const ax = 120, ay = 600, AS = 40;
  const BAY = {x: 1050, y: 330, w: 790, h: 640};
  const SW = 750, pitch = 87;
  const slotY = (i: number) => BAY.y + 22 + i * pitch;
  const lit = (c: number) => STRIPS.some(st => st.op === c && S.on(st.k) && !S.on(st.k, 30));
  const tabs = [['32.08s', 'overflow'], ['33.52s', 'divide by zero'], ['34.96s', 'index out of bounds'], ['36.64s', 'unwrap on None'], ['38.32s', 'your asserts']];
  const brk = S.ease('43.2s', 16);
  return (
    <>
      <H color={C.blue}>What gets checked</H>
      <Illus x={bx} y={by - 50} t="for example" />
      <div style={{position: 'absolute', left: bx - 30, top: by - 26, width: BODY.length * bcw + 60, height: 120, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: bx, top: by, whiteSpace: 'pre', ...txt(BS, 700, C.text, true)}}>
        {BODY.split('').map((ch, i) => <span key={i} style={{color: lit(i) ? C.amber : '+-/*'.includes(ch) ? C.blue : C.text, textShadow: lit(i) ? `0 0 18px ${C.amber}` : undefined}}>{ch}</span>)}
      </div>
      <div style={{position: 'absolute', left: ax - 30, top: ay - 22, width: 17 * AS * 0.6 + 60, height: 100, borderRadius: 16, background: '#111318', border: `2px solid ${rgba(C.teal, 0.6)}`}} />
      <div style={{position: 'absolute', left: ax, top: ay, whiteSpace: 'pre', ...txt(AS, 700, S.on('21.24s') && !S.on('21.24s', 30) ? C.amber : C.text, true)}}>assert!(r &gt;= x);</div>
      <In at="3.92s" x={ax + 17 * AS * 0.6 + 50} y={ay + 4} from="pop"><Pill c={C.teal} s={30} solid>1 assert</Pill></In>
      <Cap at="18.92s" x={opX(24) - 120} y={by - 74} w={360} c={C.dim} s={26}>never overflows here</Cap>
      <Bay x={BAY.x} y={BAY.y} w={BAY.w} h={BAY.h} label="checks" />
      {/* tracks from each operator into the bay */}
      <Svg>
        {STRIPS.map((st, i) => {
          if (!S.on(st.k, (st as any).d || 0)) return null;
          const x0 = st.op < 0 ? ax + 17 * AS * 0.6 + 30 : opX(st.op), y0 = st.op < 0 ? ay + 40 : by + 70;
          const x1 = BAY.x + 20, y1 = slotY(i) + 38;
          return <path key={i} d={`M${x0},${y0} C${x0},${y1} ${x1 - 200},${y1} ${x1},${y1}`} fill="none" stroke={rgba(st.op < 0 ? C.teal : C.slate, 0.35)} strokeWidth={2.5} strokeDasharray="4 6" opacity={1 - 0.5 * S.lin('s6', 14)} />;
        })}
      </Svg>
      {STRIPS.map((st, i) => {
        const dd = (st as any).d || 0;
        if (!S.on(st.k, dd)) return null;
        const p = S.ease(st.k, 22, dd);
        const x0 = st.op < 0 ? ax + 17 * AS * 0.6 + 30 : opX(st.op), y0 = st.op < 0 ? ay + 40 : by + 70;
        const x1 = BAY.x + 20, y1 = slotY(i);
        const u = p, mx = lerp(lerp(x0, x0, u), lerp(x1 - 200, x1, u), u), my = lerp(lerp(y0, y1, u), lerp(y1, y1, u), u);
        const stK = st.st === 'bad' ? '23.6s' : '24.88s';
        const on = S.on(stK);
        const glow = i === 6 ? S.ease('26.24s', 12) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: mx, top: my, transform: `scale(${0.35 + 0.65 * p})`, transformOrigin: 'left top', opacity: Math.min(1, p * 3)}}>
            <StripBody w={SW} name={st.name} desc={st.desc} st={on ? st.st : null} stP={on ? S.sp(stK) : 0} edge={i === 6 ? C.teal : undefined} s={23} glow={glow} />
          </div>
        );
      })}
      {tabs.map(([k, t], i) => {
        const on = S.on(k);
        return (
          <In key={i} at="s6" d={i * 2} x={BAY.x + [0, 175, 420, 0, 260][i]} y={i < 3 ? 226 : 272} from="fade">
            <Pill c={on ? C.gold : C.slate} s={24} style={{opacity: on ? 1 : 0.45, background: on ? rgba(C.gold, 0.16) : rgba('#0b0d12', 0.9)}}>{t}</Pill>
          </In>
        );
      })}
      {brk > 0 ? (
        <Svg>
          <path d={`M${BAY.x - 6},${slotY(0)} h-22 V${slotY(6) + 76} h22`} fill="none" stroke={C.gold} strokeWidth={4} opacity={brk} strokeLinejoin="round" />
        </Svg>
      ) : null}
      <Cap at="43.2s" x={180} y={820} w={800} c={C.gold} s={36} it={false}>passes only if every check does</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F06 · S1-4 Fix it, then narrow it
export const F06: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 240;
  const g = geo(X, Y, s, true);
  const lines = [
    ...ROUND_UP_OPT.map(t => ({t, m: 'c' as any})),
    {t: ''},
    ...HARN_OPT.slice(0, 4).map(t => ({t, m: 'h' as any})),
    {t: '    kani::assume(align > 0 && align < 8);', m: 'h' as any, at: '29.68s'},
    ...HARN_OPT.slice(4).map(t => (t.includes('r - x') ? {t, m: 'h' as any, at: '11.6s'} : {t, m: 'h' as any})),
  ];
  const tS3 = S.at('s3');
  // the bay of 13 strips
  const B = {x: 1250, y: 250, w: 570};
  const slim = (i: number) => B.y + 20 + i * 41;
  const SUB = 8;
  const sub = S.ease('21.6s', 16);
  // restricted airspace
  const SC = {cx: 1420, cy: 520, r: 250};
  const W0 = -118, W1 = -62;
  const blips = Array.from({length: 34}, (_, i) => {
    const a = rnd('al' + i) * 360, d = 0.18 + 0.78 * rnd('ad' + i);
    return {a, d};
  });
  const inWedge = Array.from({length: 7}, (_, i) => ({a: -90 + (i % 2 ? 9 : -9), d: 0.2 + i * 0.12}));
  const pt = (a: number, d: number): [number, number] => [SC.cx + Math.cos((a * Math.PI) / 180) * d * SC.r, SC.cy + Math.sin((a * Math.PI) / 180) * d * SC.r];
  const wedge = S.ease('36.24s', 18), fadeOut = S.ease('38.56s', 18), bright = S.ease('42.44s', 10);
  const scopeOn = S.on('s3');
  // holding pattern
  const fly = S.on('44.88s') ? (S.f - S.at('44.88s')) / 75 : null;
  const ticks = [0, 1, 2].filter(k => S.on('47.28s', k * 5)).length;
  return (
    <>
      <H color={C.teal}>Fix it, then narrow it</H>
      <CodeCard x={X} y={Y} w={820} s={s} gut lines={lines}
        hl={[{at: '3.52s', a: 2, b: 4, until: '6.88s'}, {at: '6.88s', a: 5, b: 5, until: '11.6s'}, {at: '11.6s', a: 15, b: 15, c: C.teal, until: 's1'}]}
        marks={[{at: '6.88s', line: 5, a: 9, b: 34, c: C.gold, out: '11.6s'}, {at: '21.6s', line: 15, a: 16, b: 21, c: C.green, out: 's3'}]} />
      {/* run Kani again */}
      <Svg><Arrow x1={930} y1={420} x2={1000} y2={420} at="s1" color={C.slate} w={5} out="s3" /></Svg>
      <CBMC x={1010} y={330} s={0.8} at="s1" out="s3" busy={['s1', '16.96s']} />
      <Bay x={B.x} y={B.y} w={B.w} h={13 * 41 + 30} at="s1" out="s3" label="13 checks" />
      {Array.from({length: 13}, (_, i) => {
        const isSub = i === SUB;
        return (
          <In key={i} at="16.96s" d={i * 2} out="s3" x={B.x + 18} y={slim(i)} w={B.w - 36} from="right">
            <div style={{height: 34, borderRadius: 6, background: '#232833', border: `2px solid ${rgba(C.green, isSub ? 0.4 + 0.6 * bell(S.lin('25.84s', 20)) + 0.4 * sub : 0.4)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px 0 18px', position: 'relative', overflow: 'hidden', boxShadow: isSub ? `0 0 ${26 * bell(S.lin('25.84s', 20))}px ${C.green}` : undefined}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: C.green}} />
              {isSub && sub > 0 ? <span style={{...txt(21, 600, C.text, true), opacity: sub}}>"attempt to subtract with overflow"</span> : <div style={{width: 160 + (i * 53) % 140, height: 8, borderRadius: 4, background: rgba(C.slate, 0.35)}} />}
              <span style={{...txt(24, 800, C.green)}}>✓</span>
            </div>
          </In>
        );
      })}
      <Readout x={B.x} y={836} w={B.w} s={28} at="16.96s" out="s3" state={S.on('20.16s') ? 'ok' : 'off'} sum={[{t: ' ** 0 of 13 failed', c: C.green}]} />
      {S.on('21.6s') && !S.on('s3') ? (
        <Svg><path d={`M${g.col(31) + 8},${g.mid(13)} C${1100},${g.mid(13)} ${1150},${slim(SUB) + 17} ${B.x + 18},${slim(SUB) + 17}`} fill="none" stroke={C.green} strokeWidth={3} strokeDasharray="1" pathLength={1} style={{strokeDasharray: `${sub} 1`}} /></Svg>
      ) : null}
      {/* restricted airspace */}
      {scopeOn ? (
        <Svg>
          <g opacity={S.ease('s3', 16)}>
            <Scope cx={SC.cx} cy={SC.cy} r={SC.r}>
              {wedge > 0 ? (() => {
                const [ax, ay] = pt(W0, 1), [bx2, by2] = pt(W1, 1);
                return <path d={`M${SC.cx},${SC.cy} L${ax},${ay} A${SC.r},${SC.r} 0 0 1 ${bx2},${by2} Z`} fill={rgba(C.gold, 0.08 + 0.1 * bright)} stroke={C.gold} strokeWidth={3 + 3 * bright} pathLength={1} style={{strokeDasharray: `${wedge} 1`}} />;
              })() : null}
              {blips.map((b, i) => { const [x, y] = pt(b.a, b.d); const inside = false; return <circle key={i} cx={x} cy={y} r={7} fill={C.violet} opacity={(inside ? 1 : 1 - fadeOut) * 0.85} />; })}
              {inWedge.map((b, i) => { const [x, y] = pt(b.a, b.d); return <circle key={'w' + i} cx={x} cy={y} r={8} fill={C.violet} />; })}
            </Scope>
          </g>
        </Svg>
      ) : null}
      {inWedge.map((b, i) => { const [x, y] = pt(b.a, b.d); return <In key={i} at="38.56s" d={6 + i * 2} x={i % 2 ? x + 14 : x - 30} y={y - 15} from="fade"><T s={22} w={800} mono c={C.gold}>{i + 1}</T></In>; })}
      <In at="s3" d={10} x={SC.cx - SC.r - 60} y={SC.cy - SC.r + 10} from="fade"><T s={28} w={700} mono c={C.violet}>align: u32</T></In>
      <Illus x={SC.cx + SC.r - 120} y={SC.cy + SC.r - 10} t="illustration" at="s3" d={10} />
      <In at="36.24s" d={8} x={SC.cx + 150} y={SC.cy - SC.r - 4} from="fade"><Pill c={C.gold} s={26} mono>1 … 7</Pill></In>
      <Cap at="42.44s" x={SC.cx - 300} y={SC.cy + SC.r + 14} w={600} center c={C.gold} s={30}>only these are checked</Cap>
      {/* loops: the holding pattern */}
      <In at="s4" x={980} y={860} w={840} h={130} from="up">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `2px solid ${rgba(C.gold, 0.6)}`, background: rgba(C.gold, 0.06)}} />
      </In>
      {S.on('s4') ? (
        <Svg>
          <Hold cx={1110} cy={925} w={180} h={70} u={fly} ticks={ticks} flag={S.ease('50.0s', 10)} />
        </Svg>
      ) : null}
      <Cap at="47.28s" x={1350} y={882} w={460} c={C.gold} s={26} it={false}>unrolled up to a bound</Cap>
      <Cap at="50.0s" x={1350} y={922} w={460} c={C.amber} s={26} it={false}>Kani says if it wasn't enough</Cap>
    </>
  );
};
