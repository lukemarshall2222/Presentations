// Chapters 6 and 7: designing for change; drivers that all look alike.
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {cornerPin} from '@remotion/effects/corner-pin';
import {lightning} from '@remotion/effects/lightning';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {P, lerp, clamp01, Fx, Illus, Figure, Flag, Pill, DBox, Diagram, BLOCK, BLOCK_EDGES, ORG, ORG_EDGES, mid, linkD, R, Layout, BoxStyle, Mark} from '../motifs';

const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
const pick = (L: Layout, ids: string[]) => Object.fromEntries(ids.filter(i => L[i]).map(i => [i, L[i]])) as Layout;
const BIDS = ['proc', 'flashChip', 'lcdChip', 'blChip', 'spi', 'flash', 'images', 'text', 'gen', 'render', 'sbuf', 'par', 'bl', 'pwm'];
const TREE = ['main', 'display', 'sensor', 'logging', 'render', 'text', 'images', 'gen', 'lcd', 'bl', 'flash', 'par', 'pwm', 'spi'];

// ---------------------------------------------------------------- S0601 What is going to change?
const SPECIFIC: [string, string][] = [['flashChip', 'flash chip: model ????'], ['lcdChip', 'LCD panel: model ????'], ['images', 'format: ????'], ['text', 'font: ????']];
/** Animation S6-1: the clean block diagram under a rose question; three steady badges; the specific part
    lines burn away (film-burn), leaving plain boxes; a soft halo on each: the ideal of its thing. */
export const S0601: React.FC = () => {
  const S = useS();
  const qO = S.lin('q', 16) * (1 - S.lin('steady', 14));
  const burn = S.lin('burn', 70, 16);
  const halo = S.ease('ideal', 24);
  const st: Record<string, BoxStyle> = {};
  for (const id of BIDS) st[id] = {glow: id === 'proc' ? 0 : 0.5 * halo};
  return (
    <>
      <H color={P.bad}>What is going to change?</H>
      <Diagram L={pick(BLOCK, BIDS)} ids={BIDS} edges={BLOCK_EDGES} st={st} />
      {S.on('steady') ? [['lcdChip', 'display'], ['flashChip', 'flash for pictures'], ['spi', 'SPI']].map(([id, t], i) => {
        const r = BLOCK[id];
        return S.on('steady', i * 8) ? <div key={id} style={{position: 'absolute', left: r[0] + r[2] - 40, top: r[1] - 22, transform: `scale(${S.sp('steady', i * 8)})`}}><Pill x={0} y={0} c={P.ok} s={18} solid>steady</Pill></div> : null;
      }) : null}
      {/* the specific lines, which burn away */}
      {S.on('burn') ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={burn > 0 && burn < 1 ? [filmBurn({progress: burn, center: [0.45, 0.5], seed: 3})] : []} style={{opacity: burn >= 1 ? 0 : 1}}>
          {SPECIFIC.map(([id, t]) => {
            const r = BLOCK[id];
            return <div key={id} style={{position: 'absolute', left: r[0] - 20, top: r[1] + r[3] + 4, width: r[2] + 40, textAlign: 'center', fontFamily: MONO, fontSize: 19, fontWeight: 700, color: C.gold, background: rgba('#2a2210', 0.95), border: `1.5px solid ${C.gold}`, borderRadius: 6, padding: '2px 4px', opacity: S.lin('burn', 10)}}>{t}</div>;
          })}
          <div style={{position: 'absolute', left: 400, top: 310, ...txt(20, 700, C.gold)}}>storage format: ????</div>
        </Fx>
      ) : null}
      {qO > 0 ? <div style={{position: 'absolute', left: 0, top: 540, width: 1920, textAlign: 'center', opacity: qO, ...txt(84, 800, P.bad), textShadow: '0 6px 30px #000'}}>what is going to change?</div> : null}
      {S.on('burn') && burn < 1 ? <Illus x={100} y={960} t="part lines: illustration" /> : null}
      <In at="ideal" d={10} x={0} y={960} w={1920}><T s={34} w={800} c={C.gold} center>each box: the ideal of its thing, not one part</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0602 Encapsulate modules
const CHECKS = ['a box used by only one other', 'boxes always used together', 'boxes with many dependencies', 'neighbours: a few sentences'];
const MB: React.FC<{x: number; y: number; w?: number; h?: number; t: string; c?: string; o?: number}> = ({x, y, w = 170, h = 64, t, c = P.sw, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${c}`, background: '#1b2547', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(22, 700)}}>{t}</div>
);
/** Animation S6-2: four checks build down the left, each lighting a small diagram on the right; the
    second one closes a lid on a CSS 3D hinge (hardware abstraction layer); the LCD's lid closes over
    its parallel interface; without Rendering, the lines tangle; with it, they snap tidy. */
export const S0602: React.FC = () => {
  const S = useS();
  const cur = S.on('lcd') ? (S.on('rend') ? 5 : 4) : S.on('c4') ? 3 : S.on('c3') ? 2 : S.on('c2') ? 1 : S.on('c1') ? 0 : -1;
  const pO = (k: string, nxt: string) => S.lin(k, 12) * (1 - S.lin(nxt, 10));
  const lid = (k: string, d = 20) => S.sp(k, d, {damping: 13, stiffness: 70});
  const P0 = {x: 940, y: 300};
  const rendOut = S.on('rend') ? S.ease('rend', 20) * (1 - S.ease('tidy', 18)) : 0;
  const tidy = S.ease('tidy', 18);
  return (
    <>
      <H color={C.teal} sub="interfaces that don't depend on the insides">Encapsulate modules</H>
      {CHECKS.map((c, i) => (
        <In key={c} at={['c1', 'c2', 'c3', 'c4'][i]} x={100} y={330 + i * 120} w={760} from="left">
          <div style={{display: 'flex', gap: 18, alignItems: 'center', opacity: cur === i ? 1 : 0.5}}>
            <div style={{width: 56, height: 56, borderRadius: 28, background: cur === i ? C.teal : rgba(C.teal, 0.2), ...txt(30, 800, cur === i ? C.bg : C.teal), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <span style={txt(34, 700)}>{c}</span>
          </div>
        </In>
      ))}
      <div style={{position: 'absolute', left: P0.x, top: P0.y, width: 880, height: 600, borderRadius: 22, border: `2px solid ${rgba(C.slate, 0.4)}`, background: rgba(C.panel, 0.6), opacity: S.lin('c1', 12)}} />
      {/* 1: a pair merges */}
      {cur === 0 ? (() => { const m = S.ease('c1', 24, 30); return <div style={{opacity: pO('c1', 'c2')}}><MB x={1290} y={360} t="Display" /><svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M1375,424 V${lerp(520, 480, m)}`} stroke={C.slate} strokeWidth={3} /></svg><MB x={1290} y={lerp(520, 470, m)} t={m > 0.9 ? 'Display + Rendering' : 'Rendering'} w={lerp(170, 300, m)} /><Pill x={1180} y={680} c={C.dim} s={22}>change together? combine</Pill></div>; })() : null}
      {/* 2: three boxes, a lid on a hinge */}
      {cur === 1 ? (
        <div style={{opacity: pO('c2', 'c3')}}>
          {['LCD', 'Parallel interface', 'Backlight'].map((t, i) => <MB key={t} x={1040 + i * 230} y={600} w={210} t={t} c={C.teal} />)}
          <div style={{position: 'absolute', left: 1020, top: 590, width: 690, height: 90, perspective: 900}}>
            <div style={{position: 'absolute', left: 0, top: -120, width: 690, height: 210, transformOrigin: '50% 100%', transform: `rotateX(${lerp(-100, 0, lid('c2'))}deg)`, transformStyle: 'preserve-3d'}}>
              <div style={{position: 'absolute', left: 0, top: 120, width: 690, height: 90, borderRadius: 14, background: `linear-gradient(180deg, ${rgba(C.teal, 0.55)}, ${rgba(C.teal, 0.3)})`, border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800)}}>hardware abstraction layer</div>
            </div>
          </div>
        </div>
      ) : null}
      {/* 3: a tangle straightens into bundles */}
      {cur === 2 ? (() => {
        const t = S.ease('c3', 30, 30);
        const A = [[1020, 380], [1020, 620], [1580, 380], [1580, 620]];
        return (
          <div style={{opacity: pO('c3', 'c4')}}>
            {A.map(([x, y], i) => <MB key={i} x={x} y={y} t={['A', 'B', 'C', 'D'][i]} w={140} />)}
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {[[0, 3], [1, 2], [0, 2], [1, 3], [0, 1], [2, 3]].map(([a, b], i) => {
                const [x1, y1] = [A[a][0] + 140, A[a][1] + 32], [x2, y2] = [A[b][0], A[b][1] + 32];
                const by = lerp((y1 + y2) / 2 + (i % 2 ? 90 : -90), i < 2 || i > 3 ? 470 : 530, t);
                return <path key={i} d={`M${x1},${y1} Q${1300},${by} ${x2},${y2}`} stroke={i % 2 ? C.violet : C.gold} strokeWidth={3} fill="none" opacity={i > 3 ? 1 - t : 1} />;
              })}
            </svg>
          </div>
        );
      })() : null}
      {/* 4: two neighbours, three sentences */}
      {cur === 3 ? (
        <div style={{opacity: pO('c4', 'lcd')}}>
          <MB x={1040} y={560} t="Flash" /><MB x={1520} y={560} t="Images" />
          <div style={{position: 'absolute', left: 1180, top: 380, width: 360, padding: '16px 22px', borderRadius: 24, border: `3px solid ${C.text}`, background: P.pad, ...txt(28, 700)}}>“read image k” · “how many” · “ready?” <span style={{color: P.ok}}>✓</span></div>
          <Pill x={1130} y={700} c={C.dim} s={22}>a good place for an interface</Pill>
        </div>
      ) : null}
      {/* the LCD hides its parallel interface */}
      {cur === 4 ? (
        <div style={{opacity: S.lin('lcd', 12) * (1 - S.lin('rend', 10))}}>
          <MB x={1250} y={620} w={260} t="Parallel interface" c={C.teal} />
          <div style={{position: 'absolute', left: 1240, top: 420, width: 280, height: 290, perspective: 900}}>
            <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 0%', transform: `rotateX(${lerp(70, 0, lid('lcd', 30))}deg)`, borderRadius: 16, background: '#203058', border: `3px solid ${P.sw}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 30, boxSizing: 'border-box', ...txt(34, 800)}}>LCD</div>
          </div>
          <Pill x={1160} y={760} c={P.ok} s={24}>only LCD is showing</Pill>
        </div>
      ) : null}
      {/* Rendering lifted out: a tangle; dropped back: tidy */}
      {cur === 5 ? (() => {
        const XS = [1000, 1210, 1420, 1630];
        return (
          <div style={{opacity: S.lin('rend', 12)}}>
            {['Text and fonts', 'Images', 'LCD', 'Backlight'].map((t, i) => <MB key={t} x={XS[i] - 20} y={640} t={t} w={190} />)}
            <MB x={1160} y={lerp(420, 230, rendOut)} w={440} t="Rendering" o={1 - 0.4 * rendOut} />
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {XS.map((x, i) => <path key={i} d={`M${x + 75},640 V${lerp(560, 484, tidy)}`} stroke={C.slate} strokeWidth={3} opacity={tidy} />)}
              {rendOut > 0.05 ? [[0, 2], [0, 3], [1, 2], [1, 3], [0, 1], [2, 3]].map(([a, b], i) => <path key={i} d={`M${XS[a] + 75},640 Q${(XS[a] + XS[b]) / 2 + 75},${500 - i * 22} ${XS[b] + 75},640`} stroke={P.bad} strokeWidth={3} fill="none" opacity={rendOut} />) : null}
            </svg>
            <In at="tidy" d={10} x={940} y={790} w={880}><T s={28} w={700} c={P.ok} center>a cleaner drawing ⇄ better encapsulation</T></In>
          </div>
        );
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- S0603 Hand off whole boxes
const SUB = ['display', 'render', 'text', 'images', 'gen', 'lcd', 'bl'];
/** The tree scaled into the left of the frame. */
const SmallTree: React.FC<{st?: Record<string, BoxStyle>; hide?: string[]; children?: React.ReactNode}> = ({st = {}, hide = [], children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'translate(20px, 120px) scale(0.78)', transformOrigin: '0 0'}}>
    <Diagram L={pick(ORG, TREE)} ids={TREE.filter(i => !hide.includes(i))} edges={ORG_EDGES.filter(([a, b]) => !hide.includes(a) && !hide.includes(b))} mode="v" st={st} />
    {children}
  </div>
);
const sx = (x: number) => 20 + x * 0.78, sy = (y: number) => 120 + y * 0.78;
/** Animation S6-3: a helper at a desk; the dull chores are stamped no; marching ants round the Display
    subtree, which lifts out as a card and is laid flat on the desk (corner-pin); rubber bands stay
    stretched to the tree until a semaphore flag is planted on Flash. */
export const S0603: React.FC = () => {
  const S = useS();
  const ants = S.on('whole') ? -S.f * 1.5 : 0;
  const lift = S.ease('whole', 30, 30);
  const pin = S.ease('whole', 30, 60);
  const relax = S.ease('flag', 30, 10);
  const lifted = S.on('whole', 30);
  // subtree bounds (org coordinates)
  const bx = 110, by = 360, bw = 1090, bh = 350;
  return (
    <>
      <H color={C.violet}>Hand off whole boxes</H>
      <SmallTree hide={lifted ? SUB : []} st={{flash: {glow: S.on('flag') ? 0.5 : 0}}} />
      {S.on('whole') && !lifted ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><rect x={sx(bx)} y={sy(by)} width={bw * 0.78} height={bh * 0.78} rx={18} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={ants} /></svg> : null}
      {/* the helper and the desk */}
      <Figure x={1600} y={420} s={1.1} c={C.violet} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d="M1220,640 L1840,640 L1880,720 L1180,720 Z" fill="#2a2440" stroke={C.violet} strokeWidth={3} /><path d="M1220,720 V900 M1840,720 V900" stroke={C.violet} strokeWidth={6} /></svg>
      <div style={{position: 'absolute', left: 1580, top: 380, ...txt(26, 800, C.violet)}}>helper</div>
      {S.on('dull') && !S.on('whole') ? ['tests', 'documentation', 'laundry'].map((t, i) => {
        const sl = S.ease('dull', 20, i * 14);
        const stamp = S.on('dull', 24 + i * 14);
        return (
          <div key={t} style={{position: 'absolute', left: lerp(900, 1240 + i * 40, sl), top: 470 + i * 52, opacity: sl, transform: `rotate(${-4 + i * 4}deg)`}}>
            <div style={{padding: '8px 18px', borderRadius: 10, background: '#e9e4d6', ...txt(24, 700, '#2b2418')}}>{i === 2 ? '🧺 ' : ''}{t}</div>
            {stamp ? <div style={{position: 'absolute', right: -16, top: -12, ...txt(28, 900, P.bad), border: `4px solid ${P.bad}`, borderRadius: 8, padding: '0 8px', transform: `rotate(-12deg) scale(${S.sp('dull', 24 + i * 14)})`}}>NO</div> : null}
          </div>
        );
      }) : null}
      {/* the lifted subtree, then laid onto the desk in perspective */}
      {lifted ? (() => {
        const W = 700, Hh = 260;
        const x = lerp(sx(bx), 1190, pin), y = lerp(sy(by) - 40 * lift, 470, pin);
        const k = pin;
        return (
          <Fx x={x} y={y} w={W} h={Hh} effects={k > 0.01 ? [cornerPin({topLeft: [0.14 * k, 0.55 * k], topRight: [1 - 0.14 * k, 0.55 * k], bottomRight: [1, 1], bottomLeft: [0, 1]})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b2547', border: `3px solid ${C.gold}`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
              {['Display', 'Rendering'].map((t, i) => <MB key={t} x={270} y={14 + i * 78} w={170} h={56} t={t} />)}
              {['Text', 'Images', 'Gen.', 'LCD', 'Backlight'].map((t, i) => <MB key={t} x={20 + i * 135} y={180} w={120} h={56} t={t} />)}
            </div>
          </Fx>
        );
      })() : null}
      {S.on('tangle') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {[[sx(320), sy(760)], [sx(870), sy(793)], [sx(1090), sy(793)]].map(([x, y], i) => (
            <path key={i} d={`M${1260 + i * 120},640 Q${lerp(900, (1260 + x) / 2, relax)},${lerp(900, (640 + y) / 2 + 60, relax)} ${x},${y}`} stroke={C.gold} strokeWidth={lerp(2.5, 4, relax)} fill="none" strokeDasharray={relax > 0.5 ? '8 8' : undefined} opacity={S.lin('tangle', 12) * (1 - 0.5 * relax)} />
          ))}
        </svg>
      ) : null}
      {S.on('flag') ? <Flag x={sx(ORG.flash[0]) + 130} y={sy(ORG.flash[1]) + 50} c={P.ok} label="semaphore" s={0.8} ls={24} rise={S.ease('flag', 16)} f={S.f} /> : null}
      <In at="alone" d={6} x={0} y={960} w={1920}><div style={{textAlign: 'center'}}><span style={{...txt(30, 700, C.dim), background: rgba(C.slate, 0.15), padding: '8px 26px', borderRadius: 10}}>no helpers? do the exercise anyway</span></div></In>
      {S.on('dull') ? <Illus x={1220} y={930} t="helper: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0604 Defend against the helper's bugs
/** Animation S6-4: the helper's subtree behind a teal wall with one gate; malformed data chips are zapped
    by lightning at the wall and fall back, well-formed ones pass; a crossing meter drops when one box
    moves into the group; the chips that passed settle into a store with one door. */
export const S0604: React.FC = () => {
  const S = useS();
  const wall = S.ease('wall', 24, 14);
  const t0 = S.at('zap');
  const moved = S.ease('least', 30, 30);
  const rate = S.on('least', 30) ? lerp(9, 3, moved) : 9;
  const store = S.ease('store', 30);
  const chips = Array.from({length: 8}, (_, i) => {
    const bad = i % 3 === 1;
    const start = t0 + i * 24;
    const p = (S.f - start) / 40;
    return {i, bad, p};
  });
  const zapping = chips.find(c => c.bad && c.p > 0.55 && c.p < 0.75 && !S.on('store'));
  return (
    <>
      <H color={C.teal}>Defend against the helper's bugs</H>
      {/* the helper's side */}
      <div style={{position: 'absolute', left: 1100, top: 300, width: 720, height: 560, borderRadius: 30, border: `4px dashed ${C.violet}`, transform: `rotate(${Math.sin(S.f / 9) * 0.6}deg)`}}>
        <div style={{position: 'absolute', left: 24, top: 14, ...txt(28, 800, C.violet)}}>the helper's part: a little bit wrong</div>
        {['Display', 'Rendering', 'Text and fonts', 'Images'].map((t, i) => <DBox key={t} id="x" r={[60 + (i % 2) * 330, 100 + Math.floor(i / 2) * 120, 280, 76]} st={{t}} />)}
      </div>
      {/* our side */}
      <div style={{position: 'absolute', left: 100, top: 300, width: 620, height: 560, borderRadius: 30, border: `3px solid ${rgba(C.slate, 0.5)}`}}>
        <div style={{position: 'absolute', left: 24, top: 14, ...txt(28, 800, C.dim)}}>your part</div>
        {['Flash', 'Logging', 'SPI'].map((t, i) => <DBox key={t} id="x" r={[i === 1 ? lerp(330, 1060, moved) : 40 + (i % 2) * 290, 100 + Math.floor(i / 2) * 120 + (i === 1 ? lerp(0, 240, moved) : 0), 250, 76]} st={{t}} />)}
      </div>
      {/* the wall and its gate */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={880} y={860 - 560 * wall} width={26} height={560 * wall} fill={rgba(C.teal, 0.5)} stroke={C.teal} strokeWidth={3} />
        {wall > 0.9 ? <rect x={876} y={540} width={34} height={70} fill={C.bg} stroke={C.teal} strokeWidth={3} strokeDasharray="6 5" /> : null}
        {S.on('zap') ? chips.map(c => {
          if (c.p <= 0) return null;
          let x: number, y: number;
          if (c.bad) { const q = Math.min(c.p, 0.65); x = lerp(1240, 920, q / 0.65); y = 420 + c.i * 40 % 300; if (c.p > 0.65) { x = 920 + (c.p - 0.65) * 300; y += (c.p - 0.65) * 900; } }
          else { x = lerp(1240, store > 0 ? 560 : 500, c.p); y = lerp(380 + (c.i * 53) % 400, 575, Math.min(1, c.p * 1.6)); if (store > 0 && c.p > 1) { x = 560 + (c.i % 3) * 40; y = 740 + Math.floor(c.i / 3) * 30; } }
          if (c.p > 1.6 && c.bad) return null;
          if (!c.bad && c.p > 1 && store <= 0) return null;
          return <path key={c.i} d={c.bad ? `M${x - 16},${y} l8,-14 l8,10 l8,-12 l8,14 l-6,14 l-10,-6 l-8,10 Z` : `M${x - 16},${y - 12} h32 v24 h-32 Z`} fill={c.bad ? P.bad : P.st} />;
        }) : null}
      </svg>
      {zapping ? (
        <Fx x={760} y={300} w={300} h={560} effects={[lightning({origin: [0.5, 0.02], direction: [0.62, clamp01(((420 + zapping.i * 40 % 300) - 300) / 560)], coreColor: '#ffffff', glowColor: C.teal, glowRadius: 30, seed: zapping.i, complexity: 7, turbulence: 1.4} as any)]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {S.on('least') ? (
        <div style={{position: 'absolute', left: 800, top: 210, width: 190, padding: '8px 14px', borderRadius: 12, border: `2px solid ${C.teal}`, background: P.pad, textAlign: 'center'}}>
          <div style={txt(20, 700, C.dim)}>crossing / s</div>
          <div style={{...txt(40, 800, C.teal), fontFamily: MONO}}>{Math.round(rate)}</div>
        </div>
      ) : null}
      {store > 0 ? (
        <div style={{position: 'absolute', left: 520, top: 700, width: 200, height: 120, borderRadius: 16, border: `3px solid ${P.st}`, background: rgba(P.st, 0.1), opacity: store}}>
          <div style={{position: 'absolute', left: 140, top: 30, width: 44, height: 70, borderRadius: 6, border: `3px solid ${P.st}`, background: P.pad}} />
          <div style={{position: 'absolute', left: -40, top: 128, width: 300, textAlign: 'center', ...txt(22, 700, P.st)}}>read through the interface</div>
        </div>
      ) : null}
      {S.on('zap') ? <Illus x={100} y={900} t="wall and data: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0701 Open, close, read, write, ioctl
const CALLS = [['open', 'get the driver ready'], ['close', 'clean up'], ['read', 'data from the device'], ['write', 'data to the device'], ['ioctl', 'everything else']];
/** Animation S7-1: a yo-yo between what you want and what you have; five cards dealt from a deck, each
    turned face up as it is named; ioctl is the joker, stamped twice. */
export const S0701: React.FC = () => {
  const S = useS();
  const yo = S.on('yoyo') ? (S.f - S.at('yoyo', 20)) / 60 : 0;
  const cyc = Math.max(0, Math.min(2, yo));
  const pos = (1 - Math.cos(2 * Math.PI * cyc)) / 2;
  const yoO = 1 - S.lin('deal', 14);
  const cueN = ['open', 'close', 'read', 'write', 'ioctl'];
  return (
    <>
      <H color={C.teal} sub="the POSIX driver model">Drivers: open, close, read, write, ioctl</H>
      {yoO > 0 ? (
        <div style={{opacity: yoO}}>
          <div style={{position: 'absolute', left: 760, top: 270, width: 400, textAlign: 'center', ...txt(32, 800, C.violet)}}>what you want</div>
          <div style={{position: 'absolute', left: 760, top: 880, width: 400, textAlign: 'center', ...txt(32, 800, C.gold)}}>what you have</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={960} y1={320} x2={960} y2={340 + 450 * pos} stroke={P.paper} strokeWidth={3} />
            <g transform={`translate(960, ${360 + 450 * pos}) rotate(${S.f * 14})`}>
              <circle r={40} fill={P.bad} /><circle r={14} fill={C.bg} /><path d="M-40,0 H40 M0,-40 V40" stroke={rgba('#fff', 0.35)} strokeWidth={4} />
            </g>
          </svg>
          <In at="yoyo" d={40} x={1240} y={560} w={500}><T s={36} w={800} c={C.gold}>yo-yo design</T><T s={26} w={500} c={C.dim}>top-down and bottom-up, back and forth</T></In>
        </div>
      ) : null}
      {S.on('deal') ? CALLS.map(([n, m], i) => {
        const deal = S.ease('deal', 18, 10 + i * 6);
        const face = S.ease(cueN[i], 14);
        const ang = (i - 2) * 9;
        const x = lerp(860, 300 + i * 290, deal), y = lerp(860, 380 + Math.abs(i - 2) * 26, deal);
        const joker = i === 4;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: y, width: 240, height: 340, perspective: 1200, transform: `rotate(${ang * deal}deg)`}}>
            <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${180 - 180 * face}deg)`}}>
              <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 18, background: joker ? '#2a1d3f' : '#e9edf7', border: `4px solid ${joker ? C.violet : C.teal}`, padding: 18, boxSizing: 'border-box'}}>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: joker ? C.violet : '#16304a'}}>{n}</div>
                <div style={{...txt(24, 700, joker ? C.text : '#2b3350'), marginTop: 12}}>{m}</div>
                {joker ? <div style={{position: 'absolute', bottom: 16, left: 0, right: 0, textAlign: 'center', fontSize: 70}}>🃏</div> : <div style={{position: 'absolute', bottom: 16, right: 20, fontFamily: MONO, fontSize: 30, color: C.teal}}>{['◆', '♣', '♥', '♠'][i]}</div>}
              </div>
              <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 18, background: `repeating-linear-gradient(45deg, ${C.teal} 0 10px, #0f3a3a 10px 20px)`, border: `4px solid ${P.paper}`}} />
            </div>
            {joker && S.on('joker') ? <div style={{position: 'absolute', left: -30, top: 236, ...txt(20, 900, P.bad), border: `3px solid ${P.bad}`, borderRadius: 8, padding: '2px 8px', transform: `rotate(-10deg) scale(${S.sp('joker')})`, background: rgba(C.bg, 0.85), whiteSpace: 'nowrap'}}>discouraged by kernel programmers</div> : null}
            {joker && S.on('popular') ? <div style={{position: 'absolute', left: 0, top: 270, ...txt(24, 900, P.ok), border: `3px solid ${P.ok}`, borderRadius: 8, padding: '2px 8px', transform: `rotate(6deg) scale(${S.sp('popular')})`, background: rgba(C.bg, 0.9), whiteSpace: 'nowrap'}}>still very popular</div> : null}
          </div>
        );
      }) : null}
      {S.on('deal') ? <Illus x={100} y={940} t="cards: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 Without an operating system
const REEL = ['spi.open()', 'spi_open()', 'SpiOpen(WITH_LOCK)', 'spi.close()', 'spi_read(buf, n)', 'SpiIoctl(kChangeFrequency, THIRTY_MHz)', 'spi.ioctl_changeFrequency(THIRTY_MHz)', 'SpiWrite(buf, n)'];
/** Animation S7-2: the kernel gate and the fd ticket; the gate fades; a slot reel bent into a drum
    (barrel-distortion) stops on three spellings of one call; select/poll and mmap on a footnote;
    a round peg bounces off a square hole. */
export const S0702: React.FC = () => {
  const S = useS();
  const gateO = S.lin('gate', 12) * (1 - S.lin('noos', 20));
  const tk = S.ease('ticket', 30, 10);
  const stops: [string, number][] = [['reel', 0], ['r2', 1], ['r3', 5]];
  let idx = 0, spin = 0;
  for (const [k, target] of stops) {
    if (S.on(k)) { const p = S.ease(k, 26); idx = target; spin = 1 - p; }
  }
  const reelOn = S.on('reel') && !S.on('peg');
  const ITEM = 92;
  const off = -(idx * ITEM) - spin * ITEM * 6;
  const peg = S.on('peg') ? (S.f - S.at('peg')) : -1;
  const pegY = peg < 0 ? -200 : peg < 20 ? lerp(-200, 470, (peg / 20) ** 2) : 470 - Math.abs(Math.sin((peg - 20) / 8)) * 120 * Math.exp(-(peg - 20) / 18);
  const pegX = peg < 20 ? 960 : 960 + Math.min(300, (peg - 20) * 7);
  return (
    <>
      <H color={C.teal}>Without an operating system</H>
      {gateO > 0 ? (
        <div style={{opacity: gateO}}>
          <div style={{position: 'absolute', left: 1100, top: 300, width: 60, height: 560, borderRadius: 10, background: `repeating-linear-gradient(0deg, ${P.hw} 0 20px, ${P.hwFill} 20px 40px)`}} />
          <div style={{position: 'absolute', left: 1060, top: 250, ...txt(30, 800, P.hw)}}>kernel</div>
          <div style={{position: 'absolute', left: lerp(260, 820, tk), top: 360, fontFamily: MONO, fontSize: 30, color: C.gold, fontWeight: 700}}>open("/dev/…")</div>
          {S.on('ticket', 20) ? <div style={{position: 'absolute', left: 900, top: 420, transform: `rotate(-6deg) scale(${S.sp('ticket', 20)})`, padding: '6px 18px', background: '#f3e7c9', borderRadius: 6, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#2b2418'}}>fd 3</div> : null}
          {['read(fd, …)', 'write(fd, …)', 'ioctl(fd, …)', 'close(fd)'].map((t, i) => <In key={t} at="ticket" d={40 + i * 8} x={560} y={520 + i * 70} w={520}><div style={{fontFamily: MONO, fontSize: 28, color: C.text}}>{t} <span style={{background: '#f3e7c9', color: '#2b2418', padding: '0 8px', borderRadius: 4, fontSize: 22}}>fd 3</span></div></In>)}
        </div>
      ) : null}
      {reelOn ? (
        <>
          <div style={{position: 'absolute', left: 360, top: 330, width: 1200, height: 420, borderRadius: 30, background: '#2a1d1d', border: `6px solid ${C.gold}`, boxShadow: `0 0 40px ${rgba(C.gold, 0.3)}`, opacity: S.lin('reel', 12)}} />
          <Fx x={400} y={360} w={1120} h={360} effects={[barrelDistortion({amount: 0.55})]}>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #0a0a0a, #f3efe2 30%, #f3efe2 70%, #0a0a0a)', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, width: 1120, top: 180 - ITEM / 2 + off}}>
                {[...REEL, ...REEL, ...REEL].map((t, i) => <div key={i} style={{height: ITEM, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: '#1a1a1a'}}>{t}</div>)}
              </div>
            </div>
          </Fx>
          <div style={{position: 'absolute', left: 380, top: 534, width: 0, height: 0, borderTop: '18px solid transparent', borderBottom: '18px solid transparent', borderLeft: `26px solid ${P.bad}`}} />
          <In at="reel" d={30} x={0} y={790} w={1920}><T s={34} w={800} c={C.gold} center>same model, any spelling</T></In>
          <In at="extra" d={4} x={1240} y={860} w={560}><div style={{padding: '10px 18px', borderRadius: 10, border: `2px solid ${C.slate}`, background: P.pad, ...txt(24, 600, C.dim)}}>also: <span style={{fontFamily: MONO, color: C.text}}>select</span>/<span style={{fontFamily: MONO, color: C.text}}>poll</span> to wait · <span style={{fontFamily: MONO, color: C.text}}>mmap</span> to share memory</div></In>
        </>
      ) : null}
      {S.on('peg') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={760} y={560} width={400} height={60} fill={P.hwFill} stroke={P.hw} strokeWidth={3} />
            <rect x={900} y={560} width={120} height={60} fill={C.bg} />
            <circle cx={pegX} cy={pegY + 20} r={70} fill={C.gold} />
          </svg>
          <In at="peg" d={44} x={0} y={700} w={1920}><T s={38} w={800} c={C.gold} center>round peg, square hole: don't force it</T></In>
        </>
      ) : null}
      {S.on('reel') ? <Illus x={360} y={290} t="slot reel: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0703 Every driver is an adapter
/** A hardware piece with a notched right edge (two notch styles), or an adapter that locks into it. */
const Piece: React.FC<{x: number; y: number; kind: 'spi' | 'i2c' | 'new'; adapter?: boolean; label: string; o?: number}> = ({x, y, kind, adapter, label, o = 1}) => {
  const notch = kind === 'spi' ? 'l30,0 l0,40 l-30,0 l0,40 l30,0 l0,40 l-30,0' : kind === 'i2c' ? 'l40,30 l-40,30 l40,30 l-40,30' : 'q40,30 0,60 q40,30 0,60';
  const c = adapter ? C.teal : P.hw;
  const d = adapter ? `M0,0 ${notch} V200 H340 V0 Z` : `M0,0 H300 ${notch} V200 H0 Z`;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 360, height: 200, opacity: o}}>
      <svg width={360} height={200} style={{position: 'absolute', overflow: 'visible'}}><path d={d} fill={adapter ? rgba(C.teal, 0.18) : P.hwFill} stroke={c} strokeWidth={4} strokeLinejoin="round" /></svg>
      <div style={{position: 'absolute', left: adapter ? 60 : 20, top: 14, ...txt(28, 800, adapter ? C.teal : P.hw)}}>{label}</div>
      {adapter ? <div style={{position: 'absolute', left: 60, top: 60, fontFamily: MONO, fontSize: 22, color: C.text, lineHeight: 1.35}}>open close<br />read write<br />ioctl</div> : null}
    </div>
  );
};
/** Animation S7-3: SPI and I²C pieces with different notches; adapters lock in, each with the same flat
    face; a client connects to both without changing shape; the top stack is swapped under a checkerboard
    transition while the client side stays put. */
export const S0703: React.FC = () => {
  const S = useS();
  const lockA = S.ease('hw', 24, 10), lockB = S.ease('hw', 24, 24);
  const cl = S.ease('client', 20);
  const swap = S.lin('swap', 40, 6);
  const swapped = swap >= 0.5;
  const which = S.on('client', 50) ? 1 : 0;
  return (
    <>
      <H color={C.teal} sub="a wrapper: an awkward interface made easy to use">Every driver is an adapter</H>
      <In at="adapter" x={150} y={270} w={600}><T s={28} w={600} c={C.dim}>usually written over an ugly library…</T></In>
      <div style={{position: 'absolute', left: 0, top: 0}}>
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <Piece x={260} y={330} kind={swapped ? 'new' : 'spi'} label={swapped ? 'new part' : 'SPI'} />
          <Piece x={lerp(1000, 560, lockA)} y={330} kind={swapped ? 'new' : 'spi'} adapter label={swapped ? 'new driver' : 'SPI driver'} o={S.lin('hw', 10)} />
        </div>
        <Piece x={260} y={620} kind="i2c" label="I²C" />
        <Piece x={lerp(1000, 560, lockB)} y={620} kind="i2c" adapter label="I²C driver" o={S.lin('hw', 10, 14)} />
      </div>
      {swap > 0 && swap < 1 ? (
        <Fx x={250} y={320} w={660} h={220} style={{opacity: Math.sin(Math.PI * swap)}} effects={[checkerboard({colors: [C.teal, '#0a0f1f'], cellSize: 44, offsetX: swap * 88, maskToSourceAlpha: true} as any)]}>
          {Array.from({length: 60}, (_, i) => { const cx = i % 15, cy = Math.floor(i / 15); const show = (cx + cy) % 2 === 0 ? swap < 0.5 : swap >= 0.5; return <div key={i} style={{position: 'absolute', left: cx * 44, top: cy * 55, width: 44, height: 55, background: show ? '#fff' : 'transparent'}} />; })}
        </Fx>
      ) : null}
      {/* client */}
      <div style={{position: 'absolute', left: 1360, top: lerp(470, which ? 640 : 350, cl), width: 260, height: 160, borderRadius: 18, border: `3px solid ${P.sw}`, background: rgba(P.sw, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: cl, ...txt(30, 800)}}>client code</div>
      {cl > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: cl}}><path d={`M1360,${lerp(550, which ? 720 : 430, cl)} H${which ? 900 : 900}`} stroke={C.text} strokeWidth={6} /><rect x={1270} y={lerp(530, which ? 700 : 410, cl)} width={40} height={40} fill={C.text} /></svg> : null}
      <In at="client" d={20} x={1340} y={850} w={480}><T s={26} w={700} c={C.dim}>same connector both times: a consistent interface</T></In>
      {S.on('rewrite') ? (
        <>
          <Pill x={300} y={548} c={P.bad} s={26} solid>rewrite</Pill>
          <Pill x={1400} y={580} c={P.ok} s={26} solid>unchanged</Pill>
        </>
      ) : null}
      {S.on('swap') ? <Illus x={260} y={920} t="new part: for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0704 Your turn: a different memory (pause 2)
/** Half of a nesting doll (opaque): the bottom stays, the top lifts by lift. */
const DOLL_FILL: Record<string, string> = {[P.sw]: '#1d3466', [P.hw]: '#2f3858', [C.teal]: '#164845', [P.st]: '#3a2f5c'};
const DollHalf: React.FC<{half: 'top' | 'bottom'; cx: number; base: number; s: number; c: string; label?: string; lift?: number; tab?: number}> = ({half, cx, base, s, c, label, lift = 0, tab = 0}) => {
  const w = 240 * s, h = 380 * s;
  const top = base - h - (half === 'top' ? lift * 230 * s : 0);
  const fill = DOLL_FILL[c] ?? '#1d3466';
  return (
    <div style={{position: 'absolute', left: cx - w / 2, top, width: w, height: h}}>
      <svg width={w} height={h} viewBox="0 0 240 380" style={{position: 'absolute', overflow: 'visible'}}>
        {half === 'bottom'
          ? <path d="M20,200 C10,300 40,378 120,378 C200,378 230,300 220,200 Z" fill={fill} stroke={c} strokeWidth={5 / s} />
          : <g><path d="M20,200 C20,150 60,130 70,110 C40,90 50,10 120,10 C190,10 200,90 170,110 C180,130 220,150 220,200 Z" fill={fill} stroke={c} strokeWidth={5 / s} /><circle cx={120} cy={62} r={34} fill={rgba('#fff', 0.18)} /></g>}
      </svg>
      {half === 'bottom' && label ? <div style={{position: 'absolute', left: -20, right: -20, top: 268 * s, textAlign: 'center', ...txt(Math.max(20, 32 * s), 800)}}>{label}</div> : null}
      {half === 'bottom' && tab > 0 ? <div style={{position: 'absolute', left: w - 6, top: 230 * s, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.bg, background: C.gold, padding: '2px 10px', borderRadius: '0 8px 8px 0', opacity: tab, transform: `translateX(${(tab - 1) * 30}px)`}}>test</div> : null}
    </div>
  );
};
/** Animation S7-4: three nesting dolls (Display ⊃ Flash ⊃ SPI) open in turn; the question with the
    ring; the inner two are replaced by EEPROM and I²C and Display closes back over them; cost meters;
    test tabs; then the stack as a list of calls. */
export const S0704: React.FC = () => {
  const S = useS();
  const o1 = S.ease('open', 20), o2 = S.ease('open', 20, 30), o3 = S.ease('open', 16, 60);
  const rv = S.ease('reveal', 30), rv2 = S.ease('reveal', 30, 30), close = S.ease('reveal', 24, 60);
  const list = S.ease('test', 24, 40);
  const tab = S.ease('test', 16);
  const meters = S.on('price');
  const dollsO = 1 - list;
  return (
    <>
      <H color={C.amber}>Drivers stack: your turn</H>
      <Ring x={1760} y={200} />
      {dollsO > 0 ? (
        <div style={{opacity: dollsO}}>
          {(() => {
            const D = [{s: 1, c: P.sw, l: 'Display', lift: o1 * (1 - close)}, {s: 0.72, c: rv > 0.5 ? P.st : P.hw, l: rv > 0.5 ? 'EEPROM' : 'Flash', lift: o2 * (1 - rv)}, {s: 0.48, c: C.teal, l: rv2 > 0.5 ? 'I²C' : 'SPI', lift: o3 * (1 - rv2)}];
            // a swapped doll slides out and back in
            const slide = (k: number) => k === 1 ? Math.sin(Math.PI * rv) * 520 : k === 2 ? Math.sin(Math.PI * rv2) * 520 : 0;
            return (
              <>
                {D.map((d, k) => <DollHalf key={'b' + k} half="bottom" cx={960 + slide(k)} base={900} s={d.s} c={d.c} tab={tab} />)}
                {[2, 1, 0].map(k => <DollHalf key={'t' + k} half="top" cx={960 + slide(k)} base={900} s={D[k].s} c={D[k].c} lift={D[k].lift} />)}
                {D.map((d, k) => (k === 0 || o1 > 0.3) && (k < 2 || o2 > 0.3) ? (
                  <div key={'l' + k} style={{position: 'absolute', left: 520 + slide(k), top: 600 + k * 90, width: 260, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12}}>
                    <span style={txt(30, 800, d.c)}>{d.l}</span><div style={{width: 120 - k * 30, height: 3, background: d.c}} />
                  </div>
                ) : null)}
              </>
            );
          })()}
          {S.on('open') ? ['Display open', 'Flash open', 'SPI open'].map((t, i) => S.on('open', 4 + i * 30) ? <div key={i} style={{position: 'absolute', left: 1240, top: 400 + i * 60, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, opacity: (1 - S.lin('q', 12))}}>{i ? '→ ' : ''}{t}</div> : null) : null}
          {S.on('q') && !S.on('reveal') ? <div style={{position: 'absolute', left: 140, top: 330, width: 640, opacity: S.lin('q', 12)}}><T s={40} w={800}>SPI flash → I²C EEPROM.</T><T s={40} w={800} c={C.amber}>Which modules change?</T></div> : null}
          {S.on('reveal') ? <div style={{position: 'absolute', left: 140, top: 330, width: 640, opacity: S.lin('reveal', 12)}}><T s={36} w={800}>Only the bottom of the stack:</T><T s={30} w={600} c={C.dim}>SPI → I²C · Flash → EEPROM</T></div> : null}
          {S.on('reveal', 60) ? <><Mark x={1110} y={430} at="reveal" d={70} /><div style={{position: 'absolute', left: 1180, top: 440, ...txt(30, 800, P.ok), opacity: S.lin('reveal', 10, 70)}}>Display: unchanged</div><div style={{position: 'absolute', left: 1180, top: 490, fontFamily: MONO, fontSize: 22, color: C.dim, opacity: S.lin('reveal', 10, 80)}}>at most: flash calls → EEPROM calls</div></> : null}
          {meters ? [['memory', 0.35], ['delay', 0.35], ['maintainability', 0.9]].map(([t, v], i) => {
            const p = S.ease('price', 20, i * 12);
            return (
              <div key={t as string} style={{position: 'absolute', left: 140, top: 560 + i * 80, width: 520}}>
                <div style={txt(24, 700, i === 2 ? P.ok : C.amber)}>{t}</div>
                <div style={{height: 14, borderRadius: 7, background: rgba('#fff', 0.1), marginTop: 6}}><div style={{width: `${(v as number) * 100 * p}%`, height: '100%', borderRadius: 7, background: i === 2 ? P.ok : C.amber}} /></div>
              </div>
            );
          }) : null}
        </div>
      ) : null}
      {list > 0 ? (
        <div style={{opacity: list}}>
          {[['Display', 'open close read write ioctl test', P.sw], ['Rendering', 'init test …', P.sw], ['Text and fonts', 'init test …', P.sw], ['Image', 'init test getImageData', P.sw], ['Flash', 'open close read write ioctl test', P.sw], ['SPI', 'open close read write ioctl test', C.teal]].map(([n, calls, c], i) => (
            <div key={n} style={{position: 'absolute', left: 360, top: 300 + i * 100, width: 1200, height: 84, borderRadius: 14, border: `2.5px solid ${c}`, background: rgba(c as string, 0.12), display: 'flex', alignItems: 'center', gap: 30, padding: '0 28px', boxSizing: 'border-box'}}>
              <span style={{...txt(30, 800), width: 260}}>{n}</span>
              <span style={{fontFamily: MONO, fontSize: 26, color: C.text}}>{(calls as string).split(' ').map((w, k) => <span key={k} style={{color: w === 'test' ? C.gold : C.text, marginRight: 16}}>{w}</span>)}</span>
            </div>
          ))}
        </div>
      ) : null}
      {S.on('dolls') && list < 1 ? <Illus x={140} y={940} t="dolls: illustration" /> : null}
    </>
  );
};
