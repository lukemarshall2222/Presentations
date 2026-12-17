// Chapters 4 and 5: the organigram; the layering diagram.
import React from 'react';
import {getLength, getPointAtLength} from '@remotion/paths';
import {evolve} from '@remotion/effects/evolve';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {fisheye} from '@remotion/effects/fisheye';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {P, lerp, clamp01, Fx, Illus, Pad, Sticky, Figure, Flag, Pill, PriceTag, DBox, Diagram, BLOCK, ORG, ORG_EDGES, LAYER, mixLayout, linkD, mid, R, Layout, BoxStyle} from '../motifs';

const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
const pick = (L: Layout, ids: string[]) => Object.fromEntries(ids.filter(i => L[i]).map(i => [i, L[i]])) as Layout;
const TREE = ['main', 'display', 'sensor', 'logging', 'render', 'text', 'images', 'gen', 'lcd', 'bl', 'flash', 'par', 'pwm', 'spi'];
/** A point a fraction t along an edge path. */
const along = (d: string, t: number) => { const L = getLength(d); return getPointAtLength(d, clamp01(t) * L); };

// ---------------------------------------------------------------- S0401 An org chart for software
/** Animation S4-1: the block diagram's boxes glide into a tree (the box morph) and the tree is revealed
    top-down by evolve; Main gets a tie; orders run down and answers up, once an error from SPI; a new
    box appears and hops into a block-diagram thumbnail. */
export const S0401: React.FC = () => {
  const S = useS();
  const glide = S.ease('morph', 36);
  const {L, o} = mixLayout(pick(BLOCK, ['proc', 'flashChip', 'lcdChip', 'blChip', 'sbuf', ...TREE]), pick(ORG, TREE), glide);
  const rev = S.lin('morph', 70, 34);
  const st: Record<string, BoxStyle> = {};
  for (const id in o) st[id] = {o: o[id]};
  const ghost = rev < 1;
  const newBox: R = [1110, 490, 220, 66];
  const hop = S.ease('more', 26, 24);
  return (
    <>
      <H color={P.sw}>The organigram: who tells whom</H>
      <Pad x={70} y={226} w={1780} h={780} o={S.lin('morph', 14)} />
      {ghost ? <div style={{opacity: rev > 0 ? 0.3 : 1}}><Diagram L={L} ids={Object.keys(L)} st={st} edgeO={0} /></div> : null}
      {rev > 0 ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={rev < 1 ? [evolve({progress: rev, direction: 'top', feather: 0.12} as any)] : []}>
          <Diagram L={pick(ORG, TREE)} ids={TREE} edges={ORG_EDGES} mode="v" />
        </Fx>
      ) : null}
      {S.on('tie') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('tie', 10)}}>
          <path d="M953,300 L967,300 L964,306 L972,326 L960,336 L948,326 L956,306 Z" fill={P.bad} />
        </svg>
      ) : null}
      {S.on('traffic') ? (
        <Svg>
          {ORG_EDGES.map(([a, b], i) => {
            const d = linkD(ORG[a], ORG[b], 'v');
            const t0 = ((S.f - S.at('traffic') + i * 9) % 45) / 45;
            const down = along(d, t0), up = along(d, 1 - ((t0 + 0.5) % 1));
            return <g key={a + b}><rect x={down.x - 9} y={down.y - 4} width={18} height={8} rx={4} fill={P.sw} /><rect x={up.x - 9} y={up.y - 4} width={18} height={8} rx={4} fill={C.teal} /></g>;
          })}
          {(() => {
            const t = S.lin('traffic', 40, 50);
            if (t <= 0 || t >= 1) return null;
            const d = `M${mid(ORG.spi)[0]},${ORG.spi[1]} V${ORG.flash[1] + 66} M${mid(ORG.flash)[0]},${ORG.flash[1]} V${ORG.text[1] + 76}`;
            const pt = along(`M320,880 V700`, t);
            void d;
            return <g><rect x={pt.x - 10} y={pt.y - 6} width={20} height={12} rx={4} fill={P.bad} /><text x={pt.x + 18} y={pt.y + 8} fill={P.bad} fontFamily={FONT} fontWeight={800} fontSize={26}>error!</text></g>;
          })()}
        </Svg>
      ) : null}
      {S.on('traffic') ? (
        <div style={{position: 'absolute', left: 1360, top: 860, display: 'flex', gap: 30, opacity: S.lin('traffic', 12)}}>
          <span style={txt(28, 800, P.sw)}>▼ orders</span><span style={txt(28, 800, C.teal)}>▲ answers</span>
        </div>
      ) : null}
      {S.on('more') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={linkD(ORG.sensor, newBox, 'v')} stroke={rgba(C.slate, 0.75)} strokeWidth={3.5} fill="none" opacity={S.lin('more', 10)} /></svg>
          <DBox id="x" r={newBox} st={{t: 'Calibration', dash: true, sc: S.sp('more'), c: C.gold}} />
          <Illus x={1110} y={566} t="new box: for example" at="more" />
          <div style={{position: 'absolute', left: 1540, top: 250, width: 280, height: 170, opacity: S.lin('more', 12, 10)}}>
            <svg width={280} height={170}><rect x={2} y={2} width={276} height={166} rx={12} fill={P.pad} stroke={rgba(P.paper, 0.4)} strokeWidth={2} /><rect x={70} y={30} width={180} height={110} rx={8} fill="none" stroke={P.hw} strokeWidth={3} />{[[86, 50], [86, 90], [150, 50], [150, 90]].map(([x, y], i) => <rect key={i} x={x} y={y} width={50} height={26} rx={4} fill="none" stroke={P.sw} strokeWidth={2} />)}<rect x={14} y={70} width={40} height={40} rx={4} fill="none" stroke={P.hw} strokeWidth={3} /></svg>
            <div style={{position: 'absolute', left: 0, top: 174, width: 280, textAlign: 'center', ...txt(22, 700, C.dim)}}>block diagram</div>
          </div>
          {hop > 0 ? <div style={{position: 'absolute', left: lerp(1150, 1745, hop), top: lerp(500, 330, hop) - Math.sin(Math.PI * hop) * 140, width: lerp(140, 50, hop), height: lerp(46, 26, hop), borderRadius: 6, border: `3px dashed ${C.gold}`, background: rgba(C.gold, 0.15)}} /> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 One flash, two users
/** Animation S4-2: text and images both reach Flash; thermal-vision shows Flash white-hot where the
    requests meet; Rendering passes a baton to one user at a time and the heat cools; the flag goes green. */
export const S0402: React.FC = () => {
  const S = useS();
  const heat = S.ease('red', 20) * (1 - S.ease('turn', 40, 30));
  const baton = S.on('boss');
  const turn = S.on('turn') ? (Math.floor((S.f - S.at('turn')) / 40) % 2) : -1;
  const both = S.on('two') && !S.on('turn');
  const st: Record<string, BoxStyle> = {};
  const hot = heat * (both || !S.on('turn') ? 1 : 0.4);
  st.flash = {fill: lerp(0.14, 1, hot), glow: hot, c: heat > 0.05 ? '#ffffff' : undefined};
  st.spi = {fill: lerp(0.14, 0.55, hot)};
  for (const id of TREE) if (!['flash', 'spi', 'text', 'images', 'render'].includes(id)) st[id] = {o: lerp(1, 0.35, heat)};
  const flagC = S.on('turn', 70) ? P.ok : S.on('red') ? P.bad : C.amber;
  const stream = (from: string, on: boolean, k: number) => on ? [0, 1, 2].map(j => {
    const d = linkD(ORG[from], ORG.flash, 'v');
    const p = along(d, ((S.f + j * 13 + k * 6) % 40) / 40);
    return <circle key={from + j} cx={p.x} cy={p.y} r={10} fill={heat > 0.05 ? '#ffffff' : P.sw} />;
  }) : null;
  const holder = turn === 0 ? 'text' : turn === 1 ? 'images' : 'render';
  const bx = mid(ORG[holder])[0] + 90, by = ORG[holder][1] - 14;
  return (
    <>
      <H color={P.bad}>One flash, two users</H>
      <Fx x={0} y={220} w={1920} h={760} effects={heat > 0.02 ? [thermalVision({amount: heat})] : []}>
        {heat > 0.02 ? <div style={{position: 'absolute', inset: 0, background: '#0a0f1f', borderRadius: 20}} /> : null}
        <div style={{position: 'absolute', left: 0, top: -220, width: 1920, height: 1080}}>
          <Diagram L={pick(ORG, TREE)} ids={TREE} edges={ORG_EDGES} mode="v" st={st}
            es={(a, b) => (b === 'flash' && (a === 'text' || a === 'images')) ? {c: P.sw, w: 6, o: turn === -1 || (turn === 0 && a === 'text') || (turn === 1 && a === 'images') ? 1 : 0.25} : {}} />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {stream('text', both || turn === 0, 0)}
            {stream('images', both || turn === 1, 1)}
          </svg>
        </div>
      </Fx>
      <Flag x={ORG.flash[0] + 168} y={ORG.flash[1] + 62} s={0.75} ls={22} c={flagC} label={S.on('turn', 70) ? 'one at a time' : S.on('red') ? 'red flag' : undefined} f={S.f} />
      {baton ? <div style={{position: 'absolute', left: bx, top: by, width: 90, height: 16, borderRadius: 8, background: C.gold, boxShadow: `0 0 18px ${rgba(C.gold, 0.8)}`, transform: 'rotate(-20deg)', opacity: S.lin('boss', 10)}} /> : null}
      <In at="boss" d={8} x={1240} y={540} w={600}><T s={30} w={700} c={C.gold}>Rendering is the boss of both: it holds the baton</T></In>
      {S.on('red') ? <Illus x={100} y={940} t="heat map: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 Your turn: a serial number (pause 1)
const IMG = (k: number) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(180deg, #3f7bd9 0%, #79b4ff 55%, #3a8a55 56%, #2c6b40 100%)'}}>
    <div style={{position: 'absolute', left: 60 + k, top: 40, width: 60, height: 60, borderRadius: 30, background: C.gold}} />
    <div style={{position: 'absolute', left: 150, top: 70, width: 0, height: 0, borderLeft: '70px solid transparent', borderRight: '70px solid transparent', borderBottom: '90px solid #5a6688'}} />
  </div>
);
/** Animation S4-3: two options with price tags and the countdown ring; the chip's tags drop; Print serial
    number grows under Logging with a line to Flash, whose flag twitches; two requests collide and the
    image breaks apart (pixel-dissolve) while the digits scramble; an owner flag fixes it. */
export const S0403: React.FC = () => {
  const S = useS();
  const cards = !S.on('two');
  const drop = (i: number) => S.ease('reveal', 20, 20 + i * 10);
  const tree = S.ease('two', 24);
  const ids = [...TREE.filter(i => i !== 'par' && i !== 'pwm'), 'sn'];
  const L = pick(ORG, ids);
  const grow = S.ease('two', 20, 14);
  const coll = S.on('collide') && !S.on('owner');
  const brk = coll ? S.lin('collide', 26, 30) * (1 - S.lin('owner', 10)) : S.on('owner') ? 1 - S.lin('owner', 30, 30) : 0;
  const scramble = coll && S.on('collide', 30);
  const digits = scramble ? Array.from({length: 8}, (_, i) => '0123456789ABCDEF'[Math.floor((Math.sin(S.f * 7.1 + i * 3) + 1) * 8) % 16]).join('') : 'SN 4821-0';
  const req = S.lin('collide', 30);
  const turnPhase = S.on('owner') ? Math.floor((S.f - S.at('owner')) / 30) % 2 : -1;
  return (
    <>
      <H color={C.amber} sub="programmed at the factory, reported on request">Your turn: a serial number</H>
      <Ring x={1760} y={200} />
      {cards ? (
        <div style={{opacity: 1 - S.lin('two', 12)}}>
          {[{t: 'A new small memory chip', tags: ['cost', 'board complexity', 'software complexity']}, {t: 'The flash you already have', tags: ['software complexity']}].map((c, i) => (
            <div key={i} style={{position: 'absolute', left: 260 + i * 760, top: 360 + (i === 0 ? 80 * drop(3) : 0), width: 640, height: 260, opacity: i === 0 ? 1 - 0.55 * drop(3) : 1, transform: `scale(${q(i === 0 ? 1 - 0.15 * drop(3) : 1)})`}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `3px solid ${i ? P.sw : P.hw}`, background: rgba(C.panel, 0.95), padding: '26px 30px', boxSizing: 'border-box'}}>
                <span style={txt(36, 800)}>{c.t}</span>
              </div>
              {c.tags.map((t, k) => {
                const d = i === 0 && S.on('reveal') ? drop(k) : 0;
                return <PriceTag key={t} x={60 + (k % 2) * 250} y={120 + Math.floor(k / 2) * 60 + k * 0 + d * 300} a={-4 + k * 3 + d * 40} t={t} o={S.lin('q', 12, 20 + k * 6) * (1 - d)} s={22} />;
              })}
            </div>
          ))}
          {S.on('reveal') ? <div style={{position: 'absolute', left: 1020, top: 660, width: 640, opacity: S.lin('reveal', 12, 40)}}><T s={28} w={700} c={P.ok}>the flash has room: only the software grows</T></div> : null}
        </div>
      ) : null}
      {S.on('two') ? (
        <div style={{opacity: tree}}>
          <Diagram L={L} ids={ids} edges={[...ORG_EDGES.filter(([a, b]) => ids.includes(a) && ids.includes(b)), ['logging', 'sn'], ['sn', 'flash']]} mode="v"
            st={{sn: {sc: grow, glow: 0.3}, flash: {glow: coll ? 0.8 : 0, c: coll ? P.bad : undefined}}}
            es={(a, b) => a === 'sn' && b === 'flash' ? {c: P.st, w: 5, p: S.lin('two', 20, 24)} : a === 'logging' && b === 'sn' ? {p: S.lin('two', 14, 14)} : {}} />
          <Flag x={ORG.flash[0] + 168} y={ORG.flash[1] + 62} s={0.75} ls={22} c={S.on('owner') ? P.ok : coll ? P.bad : C.amber} tw={S.on('owner') ? 0 : 1} f={S.f} label={S.on('owner') ? 'owner' : 'two bosses'} />
          {/* the display's image, read from flash, and the serial number readout */}
          <div style={{position: 'absolute', left: 1520, top: 640, width: 300, height: 200, borderRadius: 12, border: `3px solid ${P.sw}`, overflow: 'hidden'}}>
            <Fx x={0} y={0} w={300} h={200} effects={brk > 0.01 ? [pixelDissolve({progress: brk, columns: 14, rows: 10, seed: 5, feather: 0.1})] : []}>{IMG(0)}</Fx>
          </div>
          <div style={{position: 'absolute', left: 1520, top: 848, width: 300, textAlign: 'center', ...txt(22, 700, C.dim)}}>image on the display</div>
          <div style={{position: 'absolute', left: 1520, top: 520, width: 300, padding: '10px 0', borderRadius: 12, border: `3px solid ${P.st}`, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: scramble ? P.bad : P.st}}>{digits}</div>
          {S.on('collide') ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {(() => {
                const a = along(linkD(ORG.sn, ORG.flash, 'v'), turnPhase === 1 ? ((S.f % 30) / 30) : turnPhase === 0 ? 0 : req);
                const b = along(linkD(ORG.images, ORG.flash, 'v'), turnPhase === 0 ? ((S.f % 30) / 30) : turnPhase === 1 ? 0 : req);
                return <><circle cx={a.x} cy={a.y} r={13} fill={P.st} /><circle cx={b.x} cy={b.y} r={13} fill={P.sw} /></>;
              })()}
            </svg>
          ) : null}
          <In at="collide" d={30} out="owner" x={560} y={190} w={900}><T s={40} w={800} c={P.bad} center>collision: corruption</T></In>
          <Illus x={1520} y={480} t="for example" />
        </div>
      ) : null}
    </>
  );
};
const q = (v: number) => v;

// ---------------------------------------------------------------- S0404 Two bosses
/** Animation S4-4: sticky notes collect on Flash and a hairline crack grows; a figure between two
    bosses; stepping through the tree in a debugger, fisheye bulges each box stepped into; footprints. */
export const S0404: React.FC = () => {
  const S = useS();
  const treeO = 1 - S.ease('managers', 16) * (1 - S.ease('debug', 16));
  const notes = S.on('notes') ? Math.min(3, Math.floor((S.f - S.at('notes')) / 40) + 1) : 0;
  const crack = S.lin('notes', 120);
  const steps = ['main', 'display', 'render', 'images'];
  const stepIdx = S.on('debug') ? Math.min(3, Math.floor((S.f - S.at('debug')) / 45)) : -1;
  const relax = S.ease('route', 30);
  const cur = stepIdx >= 0 ? ORG[steps[stepIdx]] : ORG.main;
  const bulge = stepIdx > 0 ? (1 - relax) * clamp01(((S.f - S.at('debug')) % 45) / 15) : 0;
  const [ux, uy] = [mid(cur)[0] / 1920, (mid(cur)[1] - 200) / 800];
  const mg = S.on('managers') && !S.on('debug');
  const turn = Math.sin((S.f - S.at('managers')) / 14);
  return (
    <>
      <H color={C.amber}>Two bosses</H>
      <div style={{opacity: treeO}}>
        <Fx x={0} y={200} w={1920} h={800} effects={bulge > 0.02 ? [fisheye({center: [ux, uy], radius: 0.28, fieldOfView: 1.7 * bulge, zoom: 1 + 0.25 * bulge} as any)] : []}>
          <div style={{position: 'absolute', left: 0, top: -200, width: 1920, height: 1080}}>
            <Diagram L={pick(ORG, [...TREE, 'sn'])} ids={[...TREE, 'sn']} edges={[...ORG_EDGES, ['logging', 'sn'], ['sn', 'flash']]} mode="v"
              st={stepIdx >= 0 ? {[steps[stepIdx]]: {glow: 0.8, c: C.gold}} : {}} />
            {/* footprints along the steps taken */}
            {stepIdx > 0 ? steps.slice(0, stepIdx + 1).map((s, i) => i === 0 ? null : (() => {
              const d = linkD(ORG[steps[i - 1]], ORG[s], 'v');
              return [0.2, 0.4, 0.6, 0.8].map(t => { const p = along(d, t); return <div key={s + t} style={{position: 'absolute', left: p.x + 12, top: p.y - 6, width: 10, height: 15, borderRadius: 6, background: C.gold, transform: `rotate(${t * 40}deg)`}} />; });
            })()) : null}
          </div>
        </Fx>
        {notes > 0 ? ['watch out for logging', 'only one reader at a time', 'check the owner flag'].slice(0, notes).map((t, i) => <Sticky key={t} x={10 + i * 14} y={712 + i * 62} w={190} t={t} a={-4 + i * 4} s={19} />) : null}
        {S.on('notes') && !S.on('debug') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d="M700,230 L760,330 L720,420 L840,520 L800,600 L930,700 L890,790 L1010,880 L980,960" stroke={P.bad} strokeWidth={4} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - crack)} /></svg> : null}
        <In at="notes" d={30} out="managers" x={1240} y={880} w={600}><T s={30} w={700} c={P.bad} style={{textAlign: 'right'}}>a little less robust</T></In>
      </div>
      {mg ? (
        <div style={{opacity: S.lin('managers', 14) * (1 - S.lin('debug', 12))}}>
          <Figure x={460} y={420} s={1.4} c={P.hw} arm={1} /><Figure x={1320} y={420} s={1.4} c={P.hw} arm={1} />
          <div style={{position: 'absolute', left: 380, top: 380, ...txt(30, 800, P.hw)}}>boss: Rendering</div>
          <div style={{position: 'absolute', left: 1260, top: 380, ...txt(30, 800, P.hw)}}>boss: Logging</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><Arrow x1={620} y1={500} x2={820} y2={560} color={P.sw} w={5} /><Arrow x1={1320} y1={500} x2={1100} y2={560} color={P.st} w={5} /></svg>
          <div style={{position: 'absolute', left: 890, top: 470, transform: `scaleX(${S.on('self') ? 1 : turn > 0 ? 1 : -1})`}}><Figure x={0} y={0} s={1.2} c={C.gold} arm={S.on('self') ? 1 : 0} /></div>
          {S.on('self') ? <Flag x={1010} y={500} c={P.ok} label="manage yourself a little" rise={S.ease('self', 16)} f={S.f} /> : null}
        </div>
      ) : null}
      {S.on('debug') ? (
        <div style={{position: 'absolute', left: mid(cur)[0] - 20, top: cur[1] - 50, opacity: 1 - relax}}>
          <svg width={40} height={40}><path d="M4,4 L4,34 L13,26 L20,38 L26,35 L19,23 L31,23 Z" fill={C.text} stroke={C.bg} strokeWidth={2} /></svg>
        </div>
      ) : null}
      <In at="debug" d={6} x={1260} y={250} w={580}><Pill x={0} y={0} c={C.gold} s={26} mono>debugger: step into</Pill></In>
      <In at="route" d={10} x={0} y={960} w={1920}><T s={32} w={800} c={C.gold} center>a few passes, and you know the way</T></In>
      {S.on('notes') && !S.on('managers') ? <Illus x={1240} y={930} t="notes: for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- the layering diagram helpers
const LAYER_IDS = ['spi', 'par', 'pwm', 'flash', 'lcd', 'bl', 'snL', 'text', 'images', 'gen', 'logging', 'render'];
/** Contact edges between a user and what it rests on, for the green lights. */
const CONTACTS: [string, string][] = [['flash', 'spi'], ['lcd', 'par'], ['bl', 'pwm'], ['snL', 'flash'], ['text', 'flash'], ['images', 'flash'], ['logging', 'snL'], ['render', 'text'], ['render', 'images'], ['render', 'gen'], ['render', 'lcd'], ['render', 'bl']];
const contactLine = (a: R, b: R) => { const x1 = Math.max(a[0], b[0]) + 6, x2 = Math.min(a[0] + a[2], b[0] + b[2]) - 6, y = a[1] + a[3] + 5; return `M${x1},${y} H${x2}`; };

// ---------------------------------------------------------------- S0501 Boxes sized by complexity
/** Animation S5-1: the tree's boxes glide down into layers (the box morph) and are built bottom up as
    bevelled bricks (bevel-alpha); contact edges light green; Rendering is lowered across the top and a
    rose gap closes. */
export const S0501: React.FC = () => {
  const S = useS();
  const glide = S.ease('bottom', 30);
  const order: [string, string, number][] = [['spi', 'bottom', 34], ['par', 'bottom', 42], ['pwm', 'bottom', 50], ['flash', 'flash', 0], ['lcd', 'flash', 8], ['bl', 'flash', 16], ['snL', 'flash', 30], ['text', 'flash', 38], ['images', 'flash', 46], ['gen', 'top', 20], ['logging', 'top', 30], ['render', 'top', 46]];
  const st: Record<string, BoxStyle> = {};
  for (const [id, cue, d] of order) {
    const s = S.sp(cue, d, {damping: 12});
    st[id] = {o: S.on(cue, d) ? Math.min(1, s * 2) : 0, ty: (1 - s) * -120 + (id === 'render' && !S.on('top', 70) ? -14 : 0)};
  }
  const {L: ghostL, o: go} = mixLayout(pick(ORG, LAYER_IDS.map(i => i === 'snL' ? 'sn' : i)), pick(LAYER, LAYER_IDS), glide);
  const touch = S.lin('touch', 20);
  return (
    <>
      <H color={P.sw} sub="each box sized by how complex it is likely to be">The layering diagram</H>
      <Pad x={160} y={250} w={1600} h={720} />
      {glide < 1 || !S.on('bottom', 34) ? <div style={{opacity: 0.35 * (1 - S.lin('bottom', 12, 30))}}><Diagram L={ghostL} ids={Object.keys(ghostL)} st={Object.fromEntries(Object.keys(go).map(k => [k, {o: go[k]}]))} /></div> : null}
      <Fx x={0} y={0} w={1920} h={1080} effects={[bevelAlpha({edgeThickness: 14, lightAngle: -60, lightIntensity: 0.85})]}>
        <Diagram L={pick(LAYER, LAYER_IDS)} ids={LAYER_IDS} st={st} />
      </Fx>
      {touch > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {CONTACTS.map(([a, b], i) => {
            const on = (st[a].o ?? 0) > 0.9 && (st[b].o ?? 0) > 0.9;
            return on ? <path key={a + b} d={contactLine(LAYER[a], LAYER[b])} stroke={P.ok} strokeWidth={6} strokeLinecap="round" opacity={clamp01(touch * 3 - i * 0.15)} /> : null;
          })}
          {S.on('top', 46) && !S.on('top', 70) ? <rect x={390} y={648} width={1090} height={10} fill={P.bad} opacity={0.8} /> : null}
        </svg>
      ) : null}
      <In at="touch" d={6} x={1180} y={300} w={560}><T s={30} w={800} c={P.ok} style={{textAlign: 'right'}}>every box touches everything it uses</T></In>
      <In at="top" d={40} x={760} y={920} w={500}><T s={22} w={700} c={C.dim} center>Generated graphics: a leaf under Rendering</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 The sneaky rule
/** Animation S5-2: Flash stretches sideways to keep touching each user that lands on it; a ghost of the
    small Rendering stretches across the top; then Rendering pinches and divides with a gooey edge
    (an SVG blur-and-threshold filter). */
export const S0502: React.FC = () => {
  const S = useS();
  const users = ['snL', 'text', 'images'];
  const landed = users.map((_, i) => S.ease('stretch', 16, 20 + i * 22));
  const fw = 200 + 270 * (landed[1] * 0.5 + landed[2] * 0.5);
  const L: Layout = {...LAYER, flash: [260, 744, fw, 76], spi: [260, 830, Math.max(fw, 250), 76]};
  const st: Record<string, BoxStyle> = {flash: {glow: S.on('stretch') && !S.on('small') ? 0.8 : 0}};
  users.forEach((u, i) => { st[u] = {o: landed[i] > 0 ? 1 : 0.15, ty: (1 - landed[i]) * -80}; });
  const small = S.ease('small', 50, 20);
  const rw = lerp(165, 1090, small);
  const split = S.ease('two', 36, 4);
  const gap = 26 * split;
  const ids = LAYER_IDS.filter(i => i !== 'render');
  return (
    <>
      <H color={P.sw}>The sneaky rule</H>
      <Pad x={160} y={250} w={1600} h={720} />
      <Diagram L={L} ids={ids} st={st} />
      {S.on('stretch') && !S.on('small', 20) ? <div style={{position: 'absolute', left: 280, top: 920, opacity: S.lin('stretch', 12, 30), ...txt(30, 800, C.gold)}}>shared → bigger</div> : null}
      {/* Rendering: the ghost of its small start stretches, then it divides */}
      {S.on('small') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <defs>
              <filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation={split > 0 && split < 1 ? 12 : 0.01} result="b" /><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -12" /></filter>
            </defs>
            <rect x={390} y={572} width={165} height={76} rx={14} fill="none" stroke={rgba(P.sw, 0.6)} strokeWidth={2.5} strokeDasharray="8 7" />
            <g filter="url(#goo)">
              {split <= 0 ? <rect x={390} y={572} width={rw} height={76} rx={14} fill="#22355f" /> : (
                <>
                  <rect x={390} y={572} width={535 - gap / 2} height={76} rx={14} fill="#22355f" />
                  <rect x={935 + gap / 2} y={572} width={545 - gap / 2} height={76} rx={14} fill="#22355f" />
                </>
              )}
            </g>
            {split <= 0 || split >= 1 ? (split <= 0 ? <rect x={390} y={572} width={rw} height={76} rx={14} fill="none" stroke={P.sw} strokeWidth={2.5} /> : <><rect x={390} y={572} width={535 - gap / 2} height={76} rx={14} fill="none" stroke={P.sw} strokeWidth={2.5} /><rect x={935 + gap / 2} y={572} width={545 - gap / 2} height={76} rx={14} fill="none" stroke={P.sw} strokeWidth={2.5} /></>) : null}
          </svg>
          {split <= 0 ? <div style={{position: 'absolute', left: 390, top: 572, width: rw, height: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(25, 700)}}>Rendering</div> : (
            <>
              <div style={{position: 'absolute', left: 390, top: 590, width: 535, textAlign: 'center', opacity: split, ...txt(25, 700)}}>Rendering: fonts and images</div>
              <div style={{position: 'absolute', left: 935, top: 590, width: 545, textAlign: 'center', opacity: split, ...txt(25, 700)}}>Rendering: screen</div>
            </>
          )}
        </>
      ) : null}
      <In at="small" d={4} x={260} y={480} w={700}><T s={26} w={700} c={C.dim}>started small: moving data from flash to the LCD</T></In>
      <In at="two" d={30} x={0} y={980} w={1920}><T s={30} w={800} c={C.gold} center>a large module, and then two</T></In>
      {S.on('two') ? <Illus x={1500} y={520} t="split: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0503 Reading the layers
/** Animation S5-3: one outline (the outline effect) drawn around LCD and its parallel interface, then the
    backlight pair; a sideways bracket on text and images; an SN driver splits off Flash, takes one
    snapshot at start-up and sleeps; the flash's flag turns green. */
export const S0503: React.FC = () => {
  const S = useS();
  const o1 = S.lin('pair', 20), o2 = S.lin('pair2', 20);
  const split = S.ease('sn', 26, 40);
  const snap = S.on('sn', 80) ? Math.exp(-(S.f - S.at('sn', 80)) / 6) : 0;
  const sleep = S.ease('sn', 20, 100);
  const L: Layout = {...LAYER, flash: [lerp(260, 400, split), 744, lerp(470, 330, split), 76], snDrv: [260, 744, 120, 76]};
  const ring = (ids: string[], p: number, key: string) => p > 0 ? (
    <Fx key={key} x={0} y={0} w={1920} h={1080} style={{opacity: p}} effects={[outline({width: 9, color: C.gold})]}>
      {ids.map(id => <React.Fragment key={id}><div style={{position: 'absolute', left: LAYER[id][0], top: LAYER[id][1] - 4, width: LAYER[id][2], height: LAYER[id][3] + 8, borderRadius: 14, background: '#1b2547'}} /><DBox id={id} r={[LAYER[id][0], LAYER[id][1] - 4, LAYER[id][2], LAYER[id][3] + 8]} /></React.Fragment>)}
    </Fx>
  ) : null;
  return (
    <>
      <H color={P.sw}>Reading the layers</H>
      <Pad x={160} y={250} w={1600} h={720} />
      <Diagram L={L} ids={[...LAYER_IDS]} />
      {split > 0 ? <DBox id="x" r={L.snDrv} st={{t: 'SN driver', s: 20, c: P.st, o: 1 - 0.55 * sleep, glow: snap}} /> : null}
      {snap > 0.02 ? <div style={{position: 'absolute', left: 250, top: 734, width: 140, height: 96, borderRadius: 14, background: '#fff', opacity: snap}} /> : null}
      {sleep > 0 ? <div style={{position: 'absolute', left: 300, top: 706, ...txt(26, 800, C.dim), opacity: sleep}}>z z</div> : null}
      {ring(['lcd', 'par'], o1, 'a')}
      {ring(['bl', 'pwm'], o2, 'b')}
      <In at="pair" d={10} x={960} y={350} w={520}><T s={28} w={800} c={C.gold} center>perhaps one module · each</T></In>
      {S.on('side') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('side', 14)}}>
          <path d="M392,652 V640 H728 V652" stroke={C.teal} strokeWidth={5} fill="none" />
          <path d="M392,738 V750 H728 V738" stroke={C.teal} strokeWidth={5} fill="none" opacity={0} />
          <text x={560} y={630} textAnchor="middle" fill={C.teal} fontFamily={FONT} fontWeight={800} fontSize={24}>same box above · same box below</text>
        </svg>
      ) : null}
      {S.on('sn') ? <Flag x={L.flash[0] + L.flash[2] - 46} y={816} s={0.65} c={split >= 1 ? P.ok : C.amber} f={S.f} /> : null}
      {split >= 1 ? <Pill x={500} y={918} c={P.ok} s={24} o={S.lin('sn', 12, 70)}>flash: the display's alone</Pill> : null}
      {S.on('sn', 80) ? <div style={{position: 'absolute', left: 170, top: 920, ...txt(22, 700, P.st), opacity: S.lin('sn', 10, 80)}}>start-up: read once</div> : null}
      {S.on('sn') ? <Illus x={170} y={268} t="SN driver: illustration" /> : null}
      <In at="options" d={6} x={0} y={980} w={1920}><T s={34} w={800} c={C.gold} center>the drawing shows the options</T></In>
    </>
  );
};
