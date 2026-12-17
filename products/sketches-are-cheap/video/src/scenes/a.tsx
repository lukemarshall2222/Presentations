// Chapters 0 and 1: cold open; start from the hardware.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {longShadows} from '@remotion/effects/long-shadows';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, CL} from '../kit';
import {Foot} from '../lib';
import {P, lerp, clamp01, Fx, Rough, Illus, Pad, Pencil, Stroke, rectD, Sticky, PriceTag, Chip, Mark, Pill} from '../motifs';

const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});

// ---------------------------------------------------------------- S0001 A blank page, or a pile of code
const FILES = ['main.c', 'render.c', 'spi_drv.c', 'fonts.c', 'flash.c', 'log.c', 'lcd.c'];
/** The blank sheet: a pad with a pencil lying on it. */
const Blank: React.FC<{w: number; h: number; pencil?: boolean}> = ({w, h, pencil = true}) => (
  <Pad x={0} y={0} w={w} h={h}>
    {pencil ? <Pencil x={w * 0.36} y={h * 0.62} a={-18} s={1.2} /> : null}
    <div style={{position: 'absolute', left: w * 0.36 + 10, top: h * 0.62 + 24, width: 260, height: 16, borderRadius: 8, background: rgba('#000', 0.35), filter: 'blur(6px)', transform: 'rotate(-18deg)', transformOrigin: '0 0', opacity: pencil ? 1 : 0}} />
  </Pad>
);
/** The pile: leaning printouts with file names on their spines, a sticky note and a calendar. */
const Pile: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#121a30', border: `2px solid ${rgba(P.paper, 0.22)}`, overflow: 'hidden'}}>
    {FILES.map((f, i) => (
      <div key={f} style={{position: 'absolute', left: w * 0.12 + i * 6, top: h * 0.78 - (i + 1) * 46, width: w * 0.5, height: 40, borderRadius: 4, background: i % 2 ? '#dfe3ee' : '#cfd5e4', transform: `rotate(${(i % 3 - 1) * 2.2 + i * 0.4}deg)`, boxShadow: '0 3px 6px rgba(0,0,0,0.4)'}}>
        <div style={{...txt(22, 700, '#2b3350'), fontFamily: MONO, padding: '6px 14px'}}>{f}</div>
      </div>
    ))}
    <Sticky x={w * 0.62} y={h * 0.2} w={200} t={<span style={{fontFamily: MONO}}>docs: TODO</span>} a={6} />
    <div style={{position: 'absolute', left: w * 0.64, top: h * 0.52, width: 190, height: 170, borderRadius: 10, background: '#eef1f8', boxShadow: '0 6px 14px rgba(0,0,0,0.4)'}}>
      <div style={{height: 36, borderRadius: '10px 10px 0 0', background: P.bad}} />
      {Array.from({length: 15}, (_, i) => <div key={i} style={{position: 'absolute', left: 16 + (i % 5) * 34, top: 50 + Math.floor(i / 5) * 36, width: 22, height: 14, borderRadius: 3, background: '#b9c0d3'}} />)}
      <div style={{position: 'absolute', left: 16 + 3 * 34 - 10, top: 50 + 2 * 36 - 10, width: 42, height: 34, borderRadius: 21, border: `4px solid ${P.bad}`}} />
    </div>
  </div>
);
/** Animation S0-1: one card, flipped in CSS 3D (blank page → pile); it halves into two faces side by
    side; the pencil rolls across and draws one rough box on each side: the pad's first appearance. */
export const S0001: React.FC = () => {
  const S = useS();
  const W = 1000, Hh = 620;
  const flip = S.sp('flip', 0, {damping: 18, stiffness: 60, mass: 1.2});
  const split = S.ease('comp', 30);
  const roll = S.ease('split', 40);
  const draw = S.lin('box', 26);
  const boxL = S.lin('box', 20), boxR = S.lin('box', 20, 22);
  const lx = lerp(460, 80, split), rx = lerp(460, 1000, split), cw = lerp(W, 840, split), ch = lerp(Hh, 540, split);
  const y0 = lerp(250, 290, split);
  return (
    <>
      {split < 0.02 ? (
        <div style={{position: 'absolute', left: 460, top: 250, width: W, height: Hh, perspective: 2600}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${180 * flip}deg)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}><Blank w={W} h={Hh} /></div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}><Pile w={W} h={Hh} /></div>
          </div>
        </div>
      ) : (
        <>
          <div style={{position: 'absolute', left: lx, top: y0, width: cw, height: ch}}><Blank w={cw} h={ch} pencil={false} /></div>
          <div style={{position: 'absolute', left: rx, top: y0, width: cw, height: ch}}><Pile w={cw} h={ch} /></div>
          {/* the pencil rolls from the blank page onto the pile, then stands to draw */}
          {(() => {
            const px = lerp(80 + cw * 0.36, 1000 + cw * 0.2, roll), py = lerp(y0 + ch * 0.62, y0 + ch * 0.86, roll);
            const stand = S.ease('box', 10);
            const bx = boxL < 1 ? lerp(180, 520, boxL) : lerp(1100, 1440, boxR);
            return draw > 0 ? <Pencil x={bx} y={y0 + 120 + 12 * Math.sin(S.f / 2)} a={lerp(-18, -70, stand)} s={1.1} /> : <Pencil x={px} y={py} a={-18 + 360 * roll} s={1.1} />;
          })()}
          <Rough x={0} y={0} w={1920} h={1080} amount={S.on('box') ? 1 : 0}>
            <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
              <Stroke d={rectD(180, y0 + 120, 340, 200, 8)} p={boxL} w={6} />
              <Stroke d={rectD(1100, y0 + 120, 340, 200, 8)} p={boxR} w={6} />
            </svg>
          </Rough>
        </>
      )}
      <In at="comp" d={10} x={lx} y={y0 + ch + 24} w={cw}><T s={40} w={800} c={P.sw} center>composition</T><T s={26} w={500} c={C.dim} center>from a blank page</T></In>
      <In at="comp" d={20} x={rx} y={y0 + ch + 24} w={cw}><T s={40} w={800} c={P.cu} center>decomposition</T><T s={26} w={500} c={C.dim} center>taking it apart</T></In>
      {S.on('flip') && !S.on('comp') ? <Illus x={460} y={890} t="illustration" /> : null}
      <In at="box" d={10} x={0} y={150} w={1920}><T s={58} w={800} center>Either way: <span style={{color: C.gold}}>draw it.</span></T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0002 An OK design, improved
type Bx = [number, number];
const BW = 170, BH = 84;
const V1: Bx[] = [[470, 330], [1230, 330], [850, 520], [470, 720], [1230, 720]];
const V1E: [number, number][] = [[0, 4], [1, 3], [0, 2], [1, 2], [2, 3], [3, 4], [0, 1]];
const V3: Bx[] = [[470, 340], [850, 340], [1230, 340], [470, 640], [850, 640], [1230, 520]];
const V3E: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 4], [1, 4], [2, 5], [4, 5]];
const cx = (b: Bx) => [b[0] + BW / 2, b[1] + BH / 2];
const lineD = (a: Bx, b: Bx) => { const [x1, y1] = cx(a), [x2, y2] = cx(b); return `M${x1},${y1} L${x2},${y2}`; };
/** One draft: boxes and lines in pencil. bend routes edge k around (v2). */
const Draft: React.FC<{boxes: Bx[]; edges: [number, number][]; p: number; o?: number; off?: number; bend?: number[]}> = ({boxes, edges, p, o = 1, off = 0, bend = []}) => (
  <g opacity={o} transform={`translate(${off},${off * 0.6})`}>
    {edges.map(([a, b], i) => {
      const d = bend.includes(i) ? (() => { const [x1, y1] = cx(boxes[a]), [x2, y2] = cx(boxes[b]); return `M${x1},${y1} Q${1520},${(y1 + y2) / 2} ${x2},${y2}`; })() : lineD(boxes[a], boxes[b]);
      return <Stroke key={i} d={d} p={clamp01(p * 1.6 - 0.6)} w={3.5} />;
    })}
    {boxes.map((b, i) => <g key={i}><rect x={b[0]} y={b[1]} width={BW} height={BH} rx={10} fill={P.pad} /><Stroke d={rectD(b[0], b[1], BW, BH, 10)} p={clamp01(p * 1.6)} w={4.5} /></g>)}
  </g>
);
/** Animation S0-2: onion skinning: v1, v2 and v3 each drawn over the last, the earlier ones left as
    offset ghosts; a dashed box slides into the gap v3 left; the title is lettered by a pencil stroke. */
export const S0002: React.FC = () => {
  const S = useS();
  const p1 = S.lin('v1', 30), p2 = S.lin('v2', 30), p3 = S.lin('v3', 30);
  const title = S.ease('title', 20);
  const age = (k: string) => S.ease(k, 14);
  const V2 = V1.map((b, i) => (i === 2 ? [b[0] - 220, b[1] - 60] as Bx : b));
  const gapIn = S.sp('gap');
  const letter = S.lin('title', 40, 8);
  const swing = Math.sin(S.f / 5) * 18 * Math.exp(-Math.max(0, S.f - S.at('title', 30)) / 25);
  const tag = S.on('v3') ? 'v3' : S.on('v2') ? 'v2' : 'v1';
  return (
    <>
      <div style={{opacity: 1 - title}}>
        <Pad x={380} y={250} w={1160} h={640}>
          <div style={{position: 'absolute', right: 30, top: 24}}><Pill x={0} y={0} c={C.gold} s={30} solid={tag === 'v3'}>{tag}</Pill></div>
        </Pad>
        <Svg>
          <Draft boxes={V1} edges={V1E} p={p1} o={S.on('v2') ? lerp(1, 0.2, age('v2')) * (S.on('v3') ? 0.55 : 1) : 1} off={S.on('v2') ? -8 * age('v2') - (S.on('v3') ? 8 * age('v3') : 0) : 0} />
          {S.on('v2') ? <Draft boxes={V2} edges={V1E} p={p2} bend={[1]} o={S.on('v3') ? lerp(1, 0.18, age('v3')) : 1} off={S.on('v3') ? -8 * age('v3') : 0} /> : null}
          {S.on('v3') ? <Draft boxes={V3} edges={V3E} p={p3} /> : null}
          {S.on('gap') ? <g transform={`translate(${lerp(400, 0, gapIn)},0)`} opacity={Math.min(1, gapIn * 1.5)}><rect x={1230} y={720} width={BW} height={BH} rx={10} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={4} strokeDasharray="12 9" /></g> : null}
        </Svg>
        {S.on('gap') ? <div style={{position: 'absolute', left: 1222, top: 812, opacity: gapIn, ...txt(24, 700, C.gold)}}>new feature</div> : null}
        <In at="v1" d={8} out="v3" x={400} y={904} w={600}><T s={28} w={700} c={C.dim}>an OK design: lines crossing</T></In>
        <In at="v3" d={26} x={1000} y={904} w={520}><T s={28} w={800} c={P.ok} style={{textAlign: 'right'}}>✓ improved before building</T></In>
        <Illus x={400} y={200} t="illustration" />
      </div>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: title}}>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <text x={960} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={156} fill={rgba(C.text, clamp01(letter * 1.6 - 0.6))} stroke={P.paper} strokeWidth={2.5} strokeDasharray="700 700" strokeDashoffset={700 * (1 - letter)}>
              Sketches Are <tspan fill={rgba(C.gold, clamp01(letter * 1.6 - 0.6))}>Cheap</tspan>
            </text>
          </svg>
          <Pencil x={lerp(260, 1660, letter)} y={500 + 20 * Math.sin(S.f / 1.6)} a={-60} s={1.1} o={letter < 1 ? 1 : 1 - S.lin('title', 10, 50)} />
          <PriceTag x={1460} y={610} a={swing - 8} t="cheap" o={S.lin('title', 10, 40)} s={30} />
          <In at="title" d={46} x={0} y={680} w={1920}><T s={36} w={500} c={C.dim} center>four drawings of one device, before the code</T></In>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Software rests on hardware
/** Animation S1-1: a hardware slab with software blocks on it; the slab alone wobbles under
    noise-displacement and the tower shakes, bugs appear on the software; the blame arrow swings from
    software to slab; arrows for top-down and bottom-up; two drafts meet over an older board. */
export const S0101: React.FC = () => {
  const S = useS();
  const wob = S.lin('wobble', 12) * (1 - S.lin('dirs', 24));
  const drafts = S.ease('drafts', 26);
  const shake = Math.sin(S.f * 1.7) * 7 * wob;
  const blame = S.ease('blame', 30, 26);
  const ang = S.on('blame') ? lerp(-40, 32, blame) : -40;
  const BLOCKS: [number, number, number][] = [[600, 560, 230], [840, 560, 230], [1080, 560, 230], [680, 460, 260], [950, 460, 260], [800, 360, 300]];
  return (
    <>
      <H color={P.hw}>Software rests on hardware</H>
      <div style={{opacity: 1 - drafts}}>
        {/* software tower */}
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${shake}px) rotate(${shake * 0.06}deg)`, transformOrigin: '960px 660px'}}>
          {BLOCKS.map(([x, y, w], i) => (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: 90, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${P.sw}`, background: rgba(P.sw, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <span style={txt(26, 700)}>software</span>
              {S.on('wobble', 14 + i * 5) ? <div style={{position: 'absolute', right: 12, top: 10, ...txt(30, 800, P.bad), transform: `scale(${S.sp('wobble', 14 + i * 5)})`}}>✱</div> : null}
            </div>
          ))}
        </div>
        {/* hardware slab, displaced while unstable */}
        <Fx x={480} y={640} w={960} h={190} effects={wob > 0.02 ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.9, strength: 26 * wob, seed: Math.floor(S.f / 2), grainSize: 14, passes: 4})] : []}>
          <div style={{position: 'absolute', left: 60, top: 20, width: 840, height: 120, borderRadius: 14, background: `linear-gradient(180deg, ${P.hwFill}, #1c2440)`, border: `3px solid ${P.hw}`, boxShadow: `inset 0 -8px 0 ${rgba(P.cu, 0.5)}`}}>
            {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', left: 30 + i * 58, top: 116, width: 10, height: 20, background: P.cu}} />)}
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 800, P.hw)}}>hardware</div>
          </div>
        </Fx>
        {S.on('blame') ? (
          <div style={{position: 'absolute', left: 1500, top: 440, width: 10, height: 10, transform: `rotate(${ang}deg)`, transformOrigin: '0 0', opacity: S.lin('blame', 10) * (1 - S.lin('dirs', 12))}}>
            <svg width={260} height={40} style={{position: 'absolute', left: -250, top: -20, overflow: 'visible'}}>
              <line x1={250} y1={20} x2={20} y2={20} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
              <polygon points="0,20 30,4 30,36" fill={C.gold} />
            </svg>
          </div>
        ) : null}
        <In at="blame" d={34} out="dirs" x={1260} y={880} w={600}><T s={28} w={700} c={C.gold} style={{textAlign: 'right'}}>hardware change, or software bug?</T></In>
        {S.on('wobble') && !S.on('dirs') ? <Illus x={480} y={860} t="illustration" /> : null}
        {/* top-down and bottom-up */}
        <In at="dirs" x={120} y={260} w={330} from="left"><div style={{border: `2.5px solid ${C.violet}`, borderRadius: 14, padding: '12px 18px', background: rgba(C.violet, 0.12)}}><T s={26} w={700}>what the product must do</T></div></In>
        <Svg>
          <Arrow at="dirs" d={8} x1={290} y1={370} x2={290} y2={640} color={C.violet} w={6} />
          <Arrow at="dirs" d={20} x1={420} y1={760} x2={420} y2={420} color={C.gold} w={6} />
        </Svg>
        <In at="dirs" d={10} x={110} y={660} w={260}><T s={26} w={800} c={C.violet}>top-down</T></In>
        <In at="dirs" d={22} x={440} y={700} w={260}><T s={26} w={800} c={C.gold}>bottom-up</T></In>
        <In at="dirs" d={36} x={1340} y={260} w={480}><Pill x={0} y={0} c={C.gold} s={28}>here: from the bottom</Pill></In>
      </div>
      {S.on('drafts') ? (
        <>
          <div style={{position: 'absolute', left: 560, top: 330, width: 800, height: 520, opacity: 0.22 * drafts, borderRadius: 18, background: '#1d3a33', border: `3px solid ${P.hw}`}}>
            <div style={{position: 'absolute', left: 20, bottom: 14, ...txt(24, 700, P.hw)}}>an earlier design</div>
          </div>
          {[0, 1].map(i => {
            const sp = S.sp('drafts', i * 8, {damping: 18});
            const x = i === 0 ? lerp(-700, 420, sp) : lerp(2000, 980, sp);
            const c = i === 0 ? C.teal : P.sw;
            return (
              <div key={i} style={{position: 'absolute', left: x, top: 380, width: 520, height: 400, borderRadius: 16, border: `3px solid ${c}`, background: rgba(C.panel, 0.92), boxShadow: '0 18px 40px rgba(0,0,0,0.45)', transform: `rotate(${i ? 2 : -2}deg)`}}>
                <T s={30} w={800} c={c} center style={{marginTop: 18}}>{i === 0 ? 'draft schematic' : 'draft software architecture'}</T>
                <svg width={520} height={320} style={{position: 'absolute', top: 70}}>
                  {i === 0
                    ? <g stroke={c} strokeWidth={3} fill="none">{[0, 1, 2, 3].map(k => <path key={k} d={`M60,${60 + k * 50} H200 V${80 + k * 40} H460`} />)}<rect x={200} y={40} width={110} height={200} rx={8} /><path d="M380,40 v30 m-10,0 h20 m-20,10 h20" /></g>
                    : <g stroke={c} strokeWidth={3} fill={rgba(c, 0.12)}>{[[60, 40], [220, 40], [380, 40], [140, 160], [300, 160]].map(([a, b], k) => <rect key={k} x={a} y={b} width={110} height={70} rx={10} />)}<path d="M170,110 L195,160 M330,110 L355,160 M275,110 L250,160" fill="none" /></g>}
                </svg>
              </div>
            );
          })}
          <In at="drafts" d={30} x={0} y={860} w={1920}><T s={30} w={600} c={C.dim} center>both usually based on an earlier design</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 Archetypal hardware
const IDEAL = [{t: 'some processor', x: 300}, {t: 'some memory', x: 820}, {t: 'some screen', x: 1340}];
/** Animation S1-2: three ideal shapes on a floor; a low light gives each a long shadow (long-shadows);
    as the light shifts, each shadow's far end shows a different specific chip; on "the ideal" the
    light goes flat and the boxes slide into a small pencil pad. */
export const S0102: React.FC = () => {
  const S = useS();
  const light = S.ease('light', 30) * (1 - S.ease('ideal', 24));
  const shift = S.lin('shadow', S.at('ideal') - S.at('shadow'));
  const go = S.ease('ideal', 30, 20);
  const angle = lerp(20, 34, shift);
  const which = Math.min(2, Math.floor(shift * 3));
  return (
    <>
      <H color={P.hw} sub="the specific part comes later">Some processor, some memory, some screen</H>
      <div style={{position: 'absolute', left: 120, top: 700, width: 1680, height: 4, background: rgba(P.paper, 0.25)}} />
      {S.on('ideal') ? <Pad x={1380} y={760} w={440} h={220} o={S.lin('ideal', 14)}><div style={{position: 'absolute', left: 20, bottom: 12, ...txt(22, 700, C.dim)}}>drawn from now on</div></Pad> : null}
      <Fx x={0} y={300} w={1920} h={700} effects={light > 0.02 ? [longShadows({length: 420 * light, angle, color: '#04070f', opacity: 0.85 * light})] : []}>
        {IDEAL.map((b, i) => {
          const sp = S.sp('shapes', i * 7);
          const tx = lerp(0, 1460 - b.x + i * 120, go), ty = lerp(0, 410, go), sc = lerp(1, 0.38, go);
          return S.on('shapes', i * 7) ? (
            <div key={i} style={{position: 'absolute', left: b.x, top: 400 - 300 + (1 - sp) * 40, width: 280, height: 200, opacity: Math.min(1, sp * 1.5), transform: `translate(${tx}px, ${ty}px) scale(${sc})`, transformOrigin: '0 0'}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: `linear-gradient(160deg, #3b4670, ${P.hwFill})`, border: `3px solid ${rgba(P.paper, 0.6)}`}} />
            </div>
          ) : null;
        })}
      </Fx>
      {IDEAL.map((b, i) => S.on('shapes', i * 7) ? (
        <div key={i} style={{position: 'absolute', left: b.x, top: 470, width: 280, opacity: S.lin('shapes', 12, i * 7) * (1 - go), textAlign: 'center', ...txt(32, 800)}}>{b.t}</div>
      ) : null)}
      {/* the far end of each shadow shows one particular chip, then another */}
      {S.on('shadow') && !S.on('ideal', 10) ? IDEAL.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: b.x + 300, top: 760, opacity: 0.75 * S.lin('shadow', 12) * (1 - S.lin('ideal', 10))}}>
          <Chip x={0} y={0} s={[70, 90, 60][which] + i * 6} pins={[3, 6, 4][(which + i) % 3]} c={rgba(P.paper, 0.7)} />
        </div>
      )) : null}
      <In at="shadow" d={10} out="ideal" x={300} y={900} w={1320}><T s={30} w={700} c={C.dim} center>each particular chip: one shadow of the idea · <span style={{color: C.gold}}>the specific part: later</span></T></In>
      <In at="ideal" d={34} x={120} y={780} w={1200}><T s={44} w={800}>Each box: the <span style={{color: C.gold}}>ideal</span> of its thing.</T></In>
      {S.on('shapes') ? <Illus x={120} y={260} t="illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0103 Sketches, not documents
/** A small sketched diagram: 5 boxes and 5 lines, drawn at progress p. */
const Sketch: React.FC<{x: number; y: number; p: number; s?: number}> = ({x, y, p, s = 1}) => {
  const B: [number, number][] = [[0, 0], [300, 0], [600, 0], [150, 230], [450, 230]];
  const E: [number, number][] = [[0, 1], [1, 2], [0, 3], [1, 4], [3, 4]];
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${x},${y}) scale(${s})`}>
        {E.map(([a, b], i) => <Stroke key={i} d={`M${B[a][0] + 80},${B[a][1] + 45} L${B[b][0] + 80},${B[b][1] + 45}`} p={clamp01(p * 2 - 1)} w={4} />)}
        {B.map(([a, b], i) => <g key={i}><rect x={a} y={b} width={160} height={90} rx={10} fill={P.pad} /><Stroke d={rectD(a, b, 160, 90)} p={clamp01(p * 2 - i * 0.12)} w={5} /></g>)}
      </g>
    </svg>
  );
};
/** Animation S1-3: a rough sketch on the pad; the page is crumpled (shrinkwrap) and thrown in a bin;
    redrawn faster; two scales side by side with a locator; four boxes bundle into one that opens on a
    page of its own; four empty frames for the four drawings. */
export const S0103: React.FC = () => {
  const S = useS();
  const crumple = S.lin('crumple', 26);
  const toss = S.ease('crumple', 22, 26);
  const fresh = S.on('redraw');
  const sc = S.ease('scales', 24);
  const bun = S.ease('bundle', 24), lift = S.ease('bundle', 24, 30);
  const four = S.on('four');
  const pageO = 1 - sc;
  const bx = lerp(0, 1440, toss), by = lerp(0, 560, toss) - Math.sin(Math.PI * toss) * 260;
  return (
    <>
      <H color={C.gold}>Sketches, not documents</H>
      {/* phase 1: the first page, crumpled and thrown */}
      {!fresh && S.on('pad') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${bx}px, ${by}px) scale(${lerp(1, 0.12, clamp01(crumple * 1.3))})`, transformOrigin: '960px 580px', opacity: 1 - S.lin('crumple', 8, 44)}}>
          <Fx x={360} y={270} w={1200} h={620} effects={crumple > 0.01 ? [shrinkwrap({amount: crumple, displacement: 22 * crumple, wrinkleDensity: 0.7, seed: 3})] : []}>
            <Pad x={0} y={14} w={1200} h={606} />
            <Rough x={0} y={0} w={1200} h={620} amount={1}><Sketch x={260 - 360} y={420 - 270} p={S.lin('pad', 50)} /></Rough>
          </Fx>
        </div>
      ) : null}
      {S.on('crumple', 20) && !S.on('scales') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M1440,860 L1460,990 H1600 L1620,860 Z" fill={rgba(P.paper, 0.06)} stroke={rgba(P.paper, 0.5)} strokeWidth={4} />
          <line x1={1430} y1={860} x2={1630} y2={860} stroke={rgba(P.paper, 0.6)} strokeWidth={5} strokeLinecap="round" />
        </svg>
      ) : null}
      {/* phase 2: a fresh page, the same sketch redrawn fast */}
      {fresh && pageO > 0.01 ? (
        <div style={{opacity: pageO}}>
          <Pad x={360} y={284} w={1200} h={606} />
          <Rough x={360} y={270} w={1200} h={620} amount={1}><Sketch x={260 - 360} y={420 - 270} p={S.lin('redraw', 22)} /></Rough>
          <In at="redraw" d={20} x={360} y={910} w={1200}><T s={28} w={600} c={C.dim} center>pencil and paper: attention on the information</T></In>
        </div>
      ) : null}
      {/* phase 3: two scales, then bundling */}
      {S.on('scales') && !four ? (
        <div style={{opacity: sc * (1 - S.lin('four', 10))}}>
          <Pad x={150} y={300} w={640} h={520} />
          <T s={30} w={800} c={C.text} style={{position: 'absolute', left: 170, top: 830}}>your piece</T>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[[220, 380], [520, 380], [370, 600]].map(([a, b], i) => <g key={i}><rect x={a} y={b} width={200} height={110} rx={12} fill={P.pad} stroke={P.paper} strokeWidth={4} /></g>)}
            <path d="M420,435 H520 M320,490 L420,600 M620,490 L520,600" stroke={P.paper} strokeWidth={3.5} fill="none" />
          </svg>
          <Pad x={880} y={300} w={900} h={520} />
          <T s={30} w={800} c={C.text} style={{position: 'absolute', left: 900, top: 830}}>the whole product</T>
          {Array.from({length: 12}, (_, i) => {
            const col = i % 4, row = Math.floor(i / 4);
            let x = 940 + col * 205, y = 360 + row * 145;
            const inB = [5, 6, 9, 10].includes(i);
            if (inB) { const k = [5, 6, 9, 10].indexOf(i); x = lerp(x, 1150 + (k % 2) * 90, bun); y = lerp(y, 520 + Math.floor(k / 2) * 60, bun); }
            const w = inB ? lerp(160, 80, bun) : 160, h = inB ? lerp(90, 50, bun) : 90;
            return <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 10, border: `3px solid ${inB && S.on('bundle') ? C.gold : P.paper}`, background: P.pad, boxSizing: 'border-box', opacity: inB ? 1 - lift : 1}} />;
          })}
          {S.on('bundle') ? <div style={{position: 'absolute', left: 1135, top: 505, width: 200, height: 140, borderRadius: 14, border: `5px solid ${C.gold}`, opacity: S.lin('bundle', 10, 20) * (1 - lift * 0.3), transform: `translate(${-400 * lift}px, ${-170 * lift}px) scale(${1 + 0.15 * lift})`, background: rgba(C.gold, 0.08)}} /> : null}
          <div style={{position: 'absolute', left: 1130, top: 492, width: 230, height: 170, border: `4px solid ${P.bad}`, borderRadius: 6, opacity: S.lin('scales', 12, 20) * (1 - S.lin('bundle', 10))}} />
          {S.on('bundle', 30) ? (
            <div style={{position: 'absolute', left: 560, top: 230, width: 820, height: 600, opacity: lift}}>
              <Pad x={0} y={0} w={820} h={600}>
                <T s={30} w={800} c={C.gold} style={{position: 'absolute', left: 30, top: 24}}>one box, its own page</T>
                {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 120 + (k % 2) * 330, top: 130 + Math.floor(k / 2) * 220, width: 240, height: 130, borderRadius: 12, border: `4px solid ${P.paper}`, background: P.pad}} />)}
              </Pad>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* phase 4: the four kinds */}
      {four ? ['context', 'block', 'organigram', 'layering'].map((t, i) => {
        const sp = S.sp('four', 6 + i * 10);
        return (
          <div key={t} style={{position: 'absolute', left: 150 + i * 420, top: 380 + (1 - sp) * 260, width: 360, height: 360, opacity: Math.min(1, sp * 1.4)}}>
            <Pad x={0} y={0} w={360} h={300} />
            <T s={34} w={800} c={C.text} center style={{position: 'absolute', top: 320, width: 360}}>{t}</T>
          </div>
        );
      }) : null}
      {S.on('pad') && !fresh ? <Illus x={360} y={914} at="pad" /> : null}
    </>
  );
};
