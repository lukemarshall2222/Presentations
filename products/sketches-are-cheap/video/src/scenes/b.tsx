// Chapters 2 and 3: the context diagram; the block diagram.
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {magnify} from '@remotion/effects/magnify';
import {emboss} from '@remotion/effects/emboss';
import {halftone} from '@remotion/effects/halftone';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {P, lerp, clamp01, Fx, Rough, Illus, Pad, Pencil, Stroke, Sticky, Figure, Flag, Pill, Chip, DBox, Diagram, BLOCK, BLOCK_EDGES, mid, R, Layout} from '../motifs';

const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});

// ---------------------------------------------------------------- the context diagrams (Figure 2-1, redrawn)
/** A context-diagram box. */
const CBox: React.FC<{x: number; y: number; w?: number; h?: number; t: string; c?: string; lid?: number; glow?: number; children?: React.ReactNode}> = ({x, y, w = 260, h = 110, t, c = P.paper, lid = 0, glow = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c}`, background: P.pad, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: glow ? `0 0 ${40 * glow}px ${rgba(C.amber, 0.9 * glow)}` : undefined}}>
    <span style={txt(28, 800)}>{t}</span>
    {lid > 0 ? <div style={{position: 'absolute', inset: 6, borderRadius: 10, opacity: lid, background: `repeating-linear-gradient(135deg, ${rgba(P.paper, 0.1)} 0 6px, transparent 6px 16px), ${rgba('#0b1124', 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={txt(28, 800)}>{t}</span></div> : null}
    {children}
  </div>
);
const SEIS = {dev: [520, 470] as const, srv: [1080, 470] as const, oth: [1460, 330] as const, sci: [560, 700] as const, emg: [1120, 700] as const};
/** The seismic network context diagram. p draws its arrows; lid covers the boxes; warn lights the warning arrow. */
const Seismic: React.FC<{p: number; lid?: number; warn?: number; devGlow?: number; labels?: number}> = ({p, lid = 0, warn = 0, devGlow = 0, labels = 0}) => (
  <>
    <Svg>
      <Arrow x1={782} y1={510} x2={1078} y2={510} at={0} color={P.paper} w={4} />
      <Arrow x1={1078} y1={550} x2={782} y2={550} at={0} color={P.paper} w={4} />
      <Arrow x1={1342} y1={500} x2={1456} y2={420} at={0} color={P.paper} w={4} />
      <Arrow x1={1456} y1={460} x2={1342} y2={540} at={0} color={P.paper} w={4} />
      <Arrow x1={620} y1={582} x2={620} y2={690} at={0} color={P.paper} w={4} />
      <Arrow x1={680} y1={690} x2={680} y2={582} at={0} color={P.paper} w={4} />
      {warn > 0 ? <Arrow x1={1210} y1={582} x2={1210} y2={700} at={0} color={C.amber} w={7} /> : <Arrow x1={1210} y1={582} x2={1210} y2={700} at={0} color={P.paper} w={4} />}
    </Svg>
    <div style={{position: 'absolute', inset: 0, opacity: p}}>
      <CBox x={SEIS.dev[0]} y={SEIS.dev[1]} t="My device" c={C.gold} lid={lid} glow={devGlow} />
      <CBox x={SEIS.srv[0]} y={SEIS.srv[1]} t="Server" lid={lid} />
      {[2, 1, 0].map(k => <CBox key={k} x={SEIS.oth[0] + k * 14} y={SEIS.oth[1] - k * 14} t={k === 0 ? "Someone else's devices" : ''} w={300} lid={lid} />)}
      <Figure x={530} y={700} s={0.8} c={C.teal} /><div style={{position: 'absolute', left: 470, top: 846, width: 220, textAlign: 'center', ...txt(24, 700, C.teal)}}>Local scientist</div>
      <Figure x={1170} y={700} s={0.8} c={C.amber} /><div style={{position: 'absolute', left: 1100, top: 846, width: 240, textAlign: 'center', ...txt(24, 700, C.amber)}}>Emergency service</div>
      <div style={{position: 'absolute', left: 1230, top: 620, ...txt(24, 800, C.amber), opacity: Math.max(warn, 0.85)}}>Early warning</div>
      {labels > 0 ? (
        <>
          {[[880, 470, 'in · out'], [1340, 400, 'to the system at large'], [700, 620, 'to the users']].map(([x, y, t]) => <div key={t as string} style={{position: 'absolute', left: x as number, top: y as number, ...txt(22, 800, C.gold), opacity: labels, background: rgba(C.bg, 0.85), padding: '1px 8px', borderRadius: 6}}>{t}</div>)}
        </>
      ) : null}
    </div>
  </>
);

// ---------------------------------------------------------------- S0201 The device among its users
/** Animation S2-1: the toy's context diagram sketched and settled; it slides to a corner and the seismic
    network is drawn; a seismic wave (rings) spreads from My device; the warning runs to the emergency service. */
export const S0201: React.FC = () => {
  const S = useS();
  const settle = 1 - S.ease('toy', 30, 30);
  const corner = S.ease('net', 26);
  const settle2 = S.on('net') ? 1 - S.ease('net', 30, 34) : 1;
  const wave = S.lin('quake', 70);
  const warnP = S.lin('warn', 24);
  const [dx, dy] = [SEIS.dev[0] + 130, SEIS.dev[1] + 55];
  return (
    <>
      <H color={C.gold}>The context diagram</H>
      <Pad x={140} y={250} w={1640} h={720} />
      {/* the toy */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${1 - 0.62 * corner})`, transformOrigin: '1760px 280px', opacity: 1 - 0.4 * corner}}>
        <Rough w={1920} h={1080} amount={settle}>
          <Figure x={520} y={520} s={1.1} c={P.paper} />
          <Figure x={700} y={540} s={0.85} c={P.paper} />
          <div style={{position: 'absolute', left: 1000, top: 560, width: 300, height: 170, borderRadius: 26, border: `4px solid ${P.paper}`, background: P.pad}}>
            {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 40 + i * 80, top: 100, width: 50, height: 40, borderRadius: 20, background: [C.red, C.gold, C.green][i]}} />)}
            <div style={{position: 'absolute', left: 30, top: 30, ...txt(26, 800)}}>activity buttons</div>
          </div>
          <div style={{position: 'absolute', left: 1090, top: 360, width: 400, padding: '14px 20px', borderRadius: 22, border: `3px solid ${P.paper}`, background: P.pad, ...txt(26, 700)}}>Hello, my name is Toy. I mean you no harm!</div>
          <svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M1150,452 L1130,560" stroke={P.paper} strokeWidth={3} /></svg>
        </Rough>
      </div>
      {/* the seismic network */}
      {S.on('net') ? (
        <div style={{opacity: S.lin('net', 14, 10)}}>
          <Rough w={1920} h={1080} amount={settle2} seed={11}>
            <Seismic p={1} warn={warnP} devGlow={wave > 0 && wave < 1 ? Math.sin(Math.PI * wave) : 0} />
          </Rough>
        </div>
      ) : null}
      {wave > 0 && wave < 1 ? (
        <Fx x={dx - 600} y={dy - 500} w={1200} h={1000} style={{mixBlendMode: 'screen'}} effects={[rings({colors: [rgba(C.amber, 0.0), rgba(C.amber, 0.85)], center: [0.5, 0.5], thickness: 26, gap: 30, offset: -S.f * 3, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', left: 600 - 560 * wave, top: 500 - 560 * wave, width: 1120 * wave, height: 1120 * wave, borderRadius: '50%', background: `radial-gradient(circle, transparent 35%, rgba(255,255,255,${0.9 * (1 - wave)}) 60%, transparent 71%)`}} />
        </Fx>
      ) : null}
      {S.on('warn') ? (() => {
        const t = clamp01(warnP * 1.4);
        const x = t < 0.5 ? lerp(782, 1080, t * 2) : 1210, y = t < 0.5 ? 530 : lerp(582, 700, t * 2 - 1);
        return t < 1 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><circle cx={x} cy={y} r={12} fill={C.amber} /></svg> : null;
      })() : null}
      {S.on('quake') ? <Illus x={160} y={930} t="seismic wave: illustration" at="quake" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Inputs, outputs and the goal
/** Animation S2-2: every box gets a matte lid; a magnify lens over My device shows only "?"; the lens
    drifts onto the arrows, whose labels sharpen; four questions as sticky notes; a you-are-here pin. */
export const S0202: React.FC = () => {
  const S = useS();
  const lid = S.ease('lids', 20);
  const lensOn = S.on('lens') && !S.on('qs', 10);
  const move = S.ease('arrows', 30);
  const cx = lerp(650, 930, move) / 1920, cy = lerp(525, 495, move) / 1080;
  const pin = S.sp('pin', 0, {damping: 9, stiffness: 120});
  const QS = ['what problem does it solve?', 'device: in / out', 'users: in / out', 'system: in / out'];
  return (
    <>
      <H color={C.gold}>Draw the relationships, not the insides</H>
      <Pad x={140} y={250} w={1640} h={720} />
      <Fx x={0} y={0} w={1920} h={1080} effects={lensOn ? [magnify({center: [cx, cy], magnification: 220, size: 230, shape: 'circle', feather: 10})] : []}>
        <Seismic p={1} lid={lid} labels={S.lin('arrows', 14)} />
        {S.on('lens') ? <div style={{position: 'absolute', left: SEIS.dev[0] + 112, top: SEIS.dev[1] + 74, ...txt(26, 800, C.gold), opacity: lid}}>?</div> : null}
      </Fx>
      {lensOn ? <div style={{position: 'absolute', left: cx * 1920 - 118, top: cy * 1080 - 118, width: 236, height: 236, borderRadius: '50%', border: `6px solid ${C.text}`, boxShadow: '0 0 0 3px rgba(0,0,0,0.5)'}}><div style={{position: 'absolute', left: 190, top: 200, width: 90, height: 18, borderRadius: 9, background: C.text, transform: 'rotate(45deg)', transformOrigin: '0 50%'}} /></div> : null}
      {lid > 0 ? <div style={{position: 'absolute', left: 160, top: 268, opacity: lid, ...txt(24, 700, C.dim)}}>insides: not drawn</div> : null}
      {QS.map((q, i) => S.on(['qs', 'q2', 'q3', 'q4'][i]) ? (
        <Sticky key={q} x={190 + i * 400} y={918 + (1 - S.sp(['qs', 'q2', 'q3', 'q4'][i])) * 60} w={360} t={q} a={(i % 2 ? 2 : -2)} s={26} o={S.lin(['qs', 'q2', 'q3', 'q4'][i], 8)} />
      ) : null)}
      {S.on('pin') ? (
        <div style={{position: 'absolute', left: SEIS.dev[0] + 200, top: SEIS.dev[1] - 90 + (1 - pin) * -200, opacity: Math.min(1, pin * 2)}}>
          <svg width={60} height={84} viewBox="0 0 60 84"><path d="M30,82 C10,50 2,40 2,28 a28,28 0 0 1 56,0 C58,40 50,50 30,82 Z" fill={P.bad} stroke={C.text} strokeWidth={3} /><circle cx={30} cy={28} r={10} fill={C.text} /></svg>
          <div style={{position: 'absolute', left: 66, top: 10, ...txt(26, 800, P.bad), whiteSpace: 'nowrap'}}>you are here</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0301 Chips are objects, wires are objects
const CHIPS = [
  {k: 'flash', t: 'Flash', x: 360, y: 470, s: 120, to: [90, 470, 230, 160] as R},
  {k: 'lcd', t: 'LCD', x: 1320, y: 400, s: 130, to: [1560, 400, 260, 110] as R},
  {k: 'bl', t: 'Backlight', x: 1340, y: 700, s: 100, to: [1560, 720, 260, 100] as R},
];
/** Animation S3-1: an embossed board (emboss); the chips lift off as flat object cards, then the SPI and
    parallel traces lift and fold into teal cards; the board fades and the cards arrange into the start
    of the block diagram. */
export const S0301: React.FC = () => {
  const S = useS();
  const lifted = (i: number) => S.ease('lift', 22, i * 14);
  const wires = S.ease('wires', 22), wires2 = S.ease('wires', 22, 16);
  const arr = S.ease('arrange', 34);
  const relief = 1 - 0.35 * (lifted(0) + lifted(1) + lifted(2)) / 3 - 0.3 * wires2;
  const spiTo: R = [410, 540, 170, 80], parTo: R = [1290, 415, 180, 80];
  const procR: R = [380, 300, 1110, 640];
  const card = (from: R, to: R, p: number, a: number, t: string, c: string, tag: boolean, key: string) => {
    const x = lerp(from[0], to[0], a), y = lerp(from[1] - 60 * p, to[1], a), w = lerp(from[2], to[2], a), h = lerp(from[3], to[3], a);
    return (
      <div key={key} style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 2), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c}`, background: c === P.hw ? P.hwFill : rgba(c, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 ${20 * p * (1 - a)}px 40px rgba(0,0,0,0.5)`}}>
        <span style={txt(28, 800)}>{t}</span>
        {tag ? <div style={{position: 'absolute', right: -10, top: -18, ...txt(18, 800, C.bg), background: C.gold, borderRadius: 8, padding: '2px 8px', opacity: 1 - a}}>object</div> : null}
      </div>
    );
  };
  return (
    <>
      <H color={P.hw}>Chips are objects; so are the wires</H>
      <div style={{opacity: 1 - arr}}>
        <Fx x={200} y={300} w={1500} h={620} effects={[emboss({amount: 0.75 * relief, size: 18, depth: 0.8 * relief, lineWidth: 5, lightAngle: 135})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: '#1d3a33', border: `5px solid ${P.hw}`}} />
          <Chip x={720} y={190} s={220} pins={8} label="CPU" />
          {/* SPI traces and parallel traces */}
          <svg width={1500} height={620} style={{position: 'absolute', opacity: 1 - wires}}>{[0, 1, 2, 3].map(k => <path key={k} d={`M${300},${220 + k * 22} H${690}`} stroke={P.cu} strokeWidth={6} fill="none" />)}</svg>
          <svg width={1500} height={620} style={{position: 'absolute', opacity: 1 - wires2}}>{Array.from({length: 8}, (_, k) => <path key={k} d={`M${960},${210 + k * 16} H${1120}`} stroke={P.cu} strokeWidth={5} fill="none" />)}<path d="M960,420 H1140" stroke={P.cu} strokeWidth={6} /></svg>
          {CHIPS.map((c, i) => <div key={c.k} style={{opacity: 1 - lifted(i)}}><Chip x={c.x - 200} y={c.y - 300} s={c.s} pins={4} /></div>)}
        </Fx>
      </div>
      {S.on('arrange') ? <div style={{position: 'absolute', left: procR[0], top: procR[1], width: procR[2], height: procR[3], opacity: arr, borderRadius: 20, border: `3px solid ${P.hw}`, background: rgba(P.hwFill, 0.35), boxSizing: 'border-box'}}><div style={{...txt(30, 800, P.hw), textAlign: 'center', marginTop: 12}}>Processor</div></div> : null}
      {CHIPS.map((c, i) => S.on('lift', i * 14) ? card([c.x, c.y, c.s * 1.6, c.s * 0.8], c.to, lifted(i), arr, c.t, P.hw, true, c.k) : null)}
      {S.on('wires') ? card([500, 500, 220, 90], spiTo, wires, arr, 'SPI', C.teal, true, 'spi') : null}
      {S.on('wires', 16) ? card([1160, 480, 240, 90], parTo, wires2, arr, 'Parallel interface', C.teal, true, 'par') : null}
      {S.on('arrange') ? (
        <Svg>
          <Arrow at="arrange" d={20} x1={320} y1={580} x2={406} y2={580} color={C.slate} w={4} head={false} />
          <Arrow at="arrange" d={24} x1={1474} y1={455} x2={1556} y2={455} color={C.slate} w={4} head={false} />
        </Svg>
      ) : null}
      {S.on('board') && !S.on('arrange') ? <Illus x={200} y={940} t="illustration" /> : null}
      <In at="arrange" d={30} x={0} y={964} w={1920}><T s={30} w={600} c={C.dim} center>processor in the middle · communication just inside · chips attached outside</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0302 From schematic to software boxes
/** A simplified schematic: a flash symbol, the processor's edge, four lines, pull-ups, pin numbers. */
const Schematic: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={0} width={w} height={h} fill="#f2f0e8" rx={10} />
    <g stroke="#1f2a44" strokeWidth={4} fill="none">
      <rect x={140} y={130} width={260} height={300} />
      <path d={`M${w - 140},60 V${h - 60}`} strokeWidth={6} />
      {[0, 1, 2, 3].map(k => <path key={k} d={`M400,${180 + k * 60} H${w - 140}`} />)}
      {[0, 1].map(k => <path key={'r' + k} d={`M${560 + k * 90},${180 + k * 60} V110 m-12,0 h24 M${560 + k * 90},150 l-10,-6 l20,-12 l-20,-12 l10,-6`} />)}
      <path d="M270,430 V480 m-30,0 h60 m-46,12 h32 m-18,12 h4" />
    </g>
    <g fontFamily={MONO} fontSize={22} fill="#1f2a44" fontWeight={700}>
      {['CS', 'SCK', 'MOSI', 'MISO'].map((t, k) => <text key={t} x={410} y={172 + k * 60}>{k + 1} {t}</text>)}
      {['P2_7', 'P2_11', 'P0_9', 'P0_8'].map((t, k) => <text key={t} x={w - 280} y={172 + k * 60}>{t}</text>)}
      <text x={170} y={120}>FLASH</text><text x={w - 230} y={50}>PROCESSOR</text>
      <text x={170} y={300}>U2</text><text x={550} y={95}>10k</text><text x={640} y={95}>10k</text>
    </g>
  </svg>
);
/** Animation S3-2: a simplified schematic in halftone; the dots grow until only blobs remain, which firm
    up into the hardware block diagram; "said spy"; the software diagram gets SPI and Flash boxes. */
export const S0302: React.FC = () => {
  const S = useS();
  const grow = S.lin('shrink', 40);
  const firm = S.ease('shrink', 20, 44);
  const sw = S.ease('sw', 24);
  const side = S.ease('sw', 30);
  const dot = lerp(9, 70, grow), sp = lerp(10, 80, grow);
  const hx = lerp(0, -420, side);
  return (
    <>
      <H color={C.teal} sub="the flash holds data: this processor cannot run its program from it">From schematic to software boxes</H>
      {firm < 1 ? (
        <Fx x={360} y={340} w={1200} h={560} style={{opacity: 1 - firm}} effects={[halftone({dotSize: dot, dotSpacing: sp, colorMode: 'solid', dotColor: '#e9edf7', shape: 'circle'} as any)]}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - grow * 0.6}}><Schematic w={1200} h={560} /></div>
          {grow > 0 ? (
            <svg width={1200} height={560} style={{position: 'absolute', opacity: grow}}>
              <rect x={140} y={130} width={260} height={300} fill="#1f2a44" /><rect x={1000} y={60} width={120} height={440} fill="#1f2a44" /><rect x={400} y={260} width={600} height={60} fill="#1f2a44" />
            </svg>
          ) : null}
        </Fx>
      ) : null}
      {S.on('sch') && firm < 1 ? <Illus x={360} y={914} t="simplified illustration" /> : null}
      {/* the hardware block diagram */}
      {firm > 0 ? (
        <div style={{position: 'absolute', left: hx, top: 0, width: 1920, height: 1080, opacity: firm}}>
          <DBox id="flashChip" r={[520, 470, 240, 150]} st={{sub: S.on('sw') ? 'memory' : undefined}} />
          <svg width={1920} height={1080} style={{position: 'absolute'}}><line x1={772} y1={545} x2={1080} y2={545} stroke={C.teal} strokeWidth={6} /></svg>
          <div style={{position: 'absolute', left: 860, top: 495, ...txt(28, 800, C.teal)}}>SPI</div>
          <DBox id="proc" r={[1080, 400, 320, 290]} />
          <div style={{position: 'absolute', left: 520, top: 730, width: 880, textAlign: 'center', ...txt(28, 700, C.dim)}}>hardware block diagram</div>
        </div>
      ) : null}
      {/* the software block diagram */}
      {S.on('sw') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: sw}}>
          <DBox id="flashChip" r={[1060, 470, 220, 150]} />
          <DBox id="proc" r={[1380, 350, 440, 390]} />
          <DBox id="spi" r={[1400, 505, 130, 80]} st={{sc: S.sp('sw', 6)}} />
          {S.on('flash') ? <DBox id="flash" r={[1570, 505, 180, 80]} st={{sc: S.sp('flash')}} /> : null}
          <svg width={1920} height={1080} style={{position: 'absolute'}}><line x1={1292} y1={545} x2={1396} y2={545} stroke={C.slate} strokeWidth={4} />{S.on('flash') ? <line x1={1534} y1={545} x2={1566} y2={545} stroke={C.slate} strokeWidth={4} /> : null}</svg>
          <div style={{position: 'absolute', left: 1060, top: 780, width: 760, textAlign: 'center', ...txt(28, 700, C.dim)}}>software block diagram</div>
        </div>
      ) : null}
      {S.on('spy') && !S.on('shrink') ? (
        <div style={{position: 'absolute', left: 1180, top: 260, opacity: S.lin('spy', 10), display: 'flex', alignItems: 'center', gap: 12}}>
          <svg width={44} height={40} viewBox="0 0 44 40"><path d="M4,14 H12 L24,4 V36 L12,26 H4 Z" fill={C.teal} />{[0, 1].map(k => <path key={k} d={`M${30 + k * 6},${12 - k * 3} q${6 + k * 3},8 0,${16 + k * 6}`} stroke={C.teal} strokeWidth={3} fill="none" opacity={(Math.floor(S.f / 6) + k) % 2 ? 1 : 0.4} />)}</svg>
          <span style={txt(30, 800, C.teal)}>SPI: said “spy”</span>
        </div>
      ) : null}
      <In at="forNow" d={6} x={0} y={880} w={1920}><T s={34} w={800} c={C.gold} center>alike, for now</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Keep the wire separate from the chip
/** Animation S3-3: two more chips join the same SPI box; the owner flag rises on it and data queues from
    three directions; the schematic slides in behind and a linear-progressive-blur softens it; it slides
    off as "another sheet". */
export const S0303: React.FC = () => {
  const S = useS();
  const more = S.sp('more');
  const blur = S.lin('blur', 40);
  const back = S.ease('details', 24) * (1 - S.ease('sheet', 26));
  const sheetX = lerp(0, 1100, S.ease('sheet', 30));
  const chips: [number, string][] = [[300, 'Flash'], [520, 'chip B'], [740, 'chip C']];
  const spi: R = [700, 520, 160, 80];
  return (
    <>
      <H color={C.teal}>Keep the wire separate from the chip</H>
      {S.on('details') ? (
        <Fx x={240 + sheetX} y={280} w={1440} h={680} style={{opacity: back * 0.32}} effects={[linearProgressiveBlur({start: [0.62, 0.5], end: [0.05, 0.5], startBlur: 0, endBlur: 70 * blur})]}>
          <div style={{position: 'absolute', left: 120, top: 60, width: 1200, height: 560}}><Schematic w={1200} h={560} /></div>
        </Fx>
      ) : null}
      {S.on('sheet') ? <div style={{position: 'absolute', left: 1500, top: 300, opacity: S.lin('sheet', 12, 16)}}><Pill x={0} y={0} c={C.dim} s={28}>another sheet →</Pill></div> : null}
      <DBox id="proc" r={[640, 300, 820, 520]} />
      <DBox id="spi" r={spi} st={{glow: S.on('shared') ? 0.6 : 0}} />
      <DBox id="flash" r={[920, 520, 180, 80]} />
      <DBox id="render" r={[1180, 520, 220, 80]} st={{t: '…'}} />
      {chips.map(([y, t], i) => {
        const o = i === 0 ? 1 : Math.min(1, more * 1.4);
        const x = i === 0 ? 220 : lerp(-300, 220, more);
        return <div key={t} style={{opacity: o}}><DBox id="flashChip" r={[x, y, 220, 110]} st={{t}} /></div>;
      })}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {chips.map(([y], i) => <path key={i} d={`M452,${y + 55} C580,${y + 55} 580,560 696,560`} stroke={C.teal} strokeWidth={4} fill="none" opacity={i === 0 ? 1 : more} />)}
        <line x1={864} y1={560} x2={916} y2={560} stroke={C.slate} strokeWidth={4} />
        {S.on('shared') ? chips.map(([y], i) => [0, 1, 2].map(k => {
          const t = ((S.f - S.at('shared') + k * 12 + i * 5) % 40) / 40;
          const bunch = Math.min(t, 0.82 + 0.05 * k);
          const px = lerp(452, 690, bunch), py = lerp(y + 55, 560, bunch * bunch);
          return <circle key={i + '-' + k} cx={px} cy={py} r={9} fill={[C.gold, C.violet, C.green][i]} />;
        })) : null}
      </svg>
      {S.on('shared') ? <Flag x={spi[0] + 20} y={spi[1] + 4} rise={S.ease('shared', 20)} label="shared" f={S.f} /> : null}
      <In at="shared" d={20} x={640} y={840} w={820}><T s={30} w={700} c={C.amber} center>expect contention: two users at once</T></In>
      <In at="more" d={12} x={220} y={860} w={400}><Illus x={0} y={0} t="chips B and C: illustration" /></In>
    </>
  );
};

// ---------------------------------------------------------------- S0304 What each chip is for
const DROPS = ['images', 'text', 'gen', 'render', 'sbuf', 'par', 'bl', 'pwm'];
/** Animation S3-4: the tall processor with SPI and Flash; the other boxes drop in under spring gravity and
    bounce once; the flash gets its three stripes; two extra boxes overflow and the processor stretches;
    two quick redraws, then the clean draft. */
export const S0304: React.FC = () => {
  const S = useS();
  const stretch = S.sp('more', 18, {damping: 10, stiffness: 90});
  const d1 = S.on('drafts') && !S.on('drafts', 16), d2 = S.on('drafts', 16) && !S.on('drafts', 32);
  const jit = d1 ? 1 : d2 ? -1 : 0;
  const L: Layout = {...BLOCK, proc: [380, lerp(300, 230, stretch), 1110, lerp(640, 710, stretch)]};
  const st: Record<string, any> = {};
  DROPS.forEach((id, i) => {
    const s = S.sp('drop', 10 + i * 9, {damping: 7, stiffness: 140, mass: 0.8});
    st[id] = {o: S.on('drop', 10 + i * 9) ? 1 : 0, ty: (1 - s) * -520 + jit * ((i * 37) % 90 - 45), tx: jit * ((i * 53) % 120 - 60)};
  });
  ['lcdChip', 'blChip'].forEach((id, i) => { const s = S.sp('outside', i * 8, {damping: 9}); st[id] = {o: S.on('outside', i * 8) ? 1 : 0, ty: (1 - s) * -300}; });
  const stripes = S.lin('outside', 20, 10);
  const edgesOn = S.on('drafts', 32) ? S.lin('drafts', 14, 32) : 0;
  const draftN = S.on('drafts', 32) ? 3 : S.on('drafts', 16) ? 2 : S.on('drafts') ? 1 : 0;
  st.flashChip = {t: '', s: 1};
  const ids = ['proc', 'flashChip', 'lcdChip', 'blChip', 'spi', 'flash', ...DROPS];
  return (
    <>
      <H color={P.sw}>What each chip is for</H>
      <Diagram L={L} ids={ids} edges={BLOCK_EDGES} st={st} edgeO={S.on('drafts') ? edgesOn : S.on('outside') ? S.lin('outside', 14, 30) * 0.6 : 0} />
      <div style={{position: 'absolute', left: 90, top: 482, width: 230, textAlign: 'center', ...txt(26, 800)}}>Flash</div>
      {stripes > 0 ? ['Version', 'Image data', 'Font data'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: 102, top: 530 + i * 70, width: 206, height: 58, borderRadius: 8, background: rgba(P.st, 0.16), border: `2px solid ${rgba(P.st, 0.7)}`, opacity: clamp01(stripes * 3 - i), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700)}}>{t}</div>
      )) : null}
      {S.on('more') ? ['Buffers', 'State machine'].map((t, i) => {
        const s = S.sp('more', i * 9, {damping: 7, stiffness: 140});
        return <div key={t} style={{position: 'absolute', left: 620 + i * 230, top: 270 + (1 - s) * -400, opacity: S.on('drafts', 32) ? 0.5 : 1}}><DBox id="x" r={[0, 0, 200, 70]} st={{t, dash: true, s: 23}} /></div>;
      }) : null}
      {S.on('more') ? <Illus x={1100} y={250} t="extra boxes: for example" at="more" d={10} /> : null}
      {draftN ? <Pill x={1640} y={150} c={C.gold} s={30} solid={draftN === 3}>draft {draftN}</Pill> : null}
      <In at="more" d={30} x={380} y={970} w={1110}><T s={28} w={700} c={C.dim} center>too many boxes is better than too few</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0305 Inheriting code? Start with the file names
const FOLDERS = ['spi/', 'flash/', 'render/', 'fonts/', 'images/', 'lcd/', 'log/'];
const HEAP: [number, number][] = [[860, 600], [1040, 640], [960, 520], [1180, 560], [900, 700], [1100, 470], [1250, 680]];
const SH1: [number, number][] = [[820, 330], [1080, 330], [1340, 330], [820, 520], [1080, 520], [1340, 520], [1080, 710]];
const SH2: [number, number][] = [[820, 560], [1080, 330], [1340, 560], [1080, 560], [820, 330], [1340, 330], [1080, 760]];
/** A small thumbnail diagram for a cube face. */
const Face: React.FC<{k: number; weak?: number}> = ({k, weak = 0}) => {
  const box = (x: number, y: number, w: number, h: number, c: string = P.paper, key?: string) => <rect key={key ?? `${x}${y}`} x={x} y={y} width={w} height={h} rx={8} fill={P.pad} stroke={c} strokeWidth={4} />;
  const rose = (Math.floor(weak * 6) % 2 === 1 && weak < 1) || weak >= 1 ? P.bad : P.paper;
  return (
    <svg width={520} height={400} viewBox="0 0 520 400">
      <rect x={4} y={4} width={512} height={392} rx={20} fill={P.pad} stroke={rgba(P.paper, 0.4)} strokeWidth={3} />
      {k === 0 ? <g>{box(150, 70, 300, 260, P.hw)}{box(20, 150, 90, 80, rose)}{box(170, 160, 60, 40, C.teal)}{box(250, 160, 70, 40, rose)}{box(340, 110, 80, 40)}{box(340, 220, 80, 40)}<path d="M110,190 H170" stroke={P.paper} strokeWidth={3} /></g> : null}
      {k === 1 ? <g>{box(210, 40, 100, 50)}{[60, 210, 360].map(x => box(x, 150, 100, 50))}{[30, 140, 250].map(x => box(x, 260, 90, 50))}<path d="M260,90 V120 H110 V150 M260,120 H410 V150 M260,120 V150 M110,200 V230 H75 V260 M110,230 H185 V260 M110,230 H295 V260" stroke={P.paper} strokeWidth={3} fill="none" /></g> : null}
      {k === 2 ? <g>{box(60, 300, 400, 50, C.teal)}{box(60, 240, 250, 50)}{box(320, 240, 140, 50)}{box(60, 180, 120, 50)}{box(190, 180, 120, 50)}{box(60, 120, 400, 50)}</g> : null}
      {k === 3 ? <g>{box(200, 160, 120, 70, C.gold)}{box(380, 160, 110, 70)}<circle cx={80} cy={150} r={20} fill="none" stroke={P.paper} strokeWidth={4} /><path d="M80,170 V230 M80,190 L55,210 M80,190 L105,210 M80,230 L60,270 M80,230 L100,270 M110,195 H196 M324,195 H376" stroke={P.paper} strokeWidth={4} fill="none" /></g> : null}
      <text x={260} y={380} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.dim}>{['block', 'organigram', 'layering', 'context'][k]}</text>
    </svg>
  );
};
/** Animation S3-5: a folder tree; each name arcs into a box on the pad; the boxes heap, shuffle twice;
    the block diagram becomes one face of a CSS 3D cube that turns to show the other three drawings;
    back on the block face, Flash and Rendering blink rose. */
export const S0305: React.FC = () => {
  const S = useS();
  const cube = S.on('cube');
  const turns = [0, 1, 2, 3, 4].map(i => S.ease('cube', 18, 8 + i * 26));
  const rot = -90 * (turns[0] + turns[1] + turns[2] + turns[3]);
  const s1 = S.ease('shuffle', 18), s2 = S.ease('shuffle', 18, 26);
  return (
    <>
      <H color={P.sw}>Inheriting code? Start with the file names</H>
      {!cube || S.lin('cube', 10) < 1 ? (
        <div style={{opacity: 1 - S.lin('cube', 10)}}>
          <div style={{position: 'absolute', left: 140, top: 300, width: 420, padding: '20px 28px', borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: C.dim, marginBottom: 6}}>firmware/</div>
            {FOLDERS.map((f, i) => <div key={f} style={{fontFamily: MONO, fontSize: 30, color: C.text, opacity: S.lin('tree', 8, i * 5) * (S.on('tree', 30 + i * 6) ? 0.35 : 1), lineHeight: 1.5}}>{'├─ ' + f}</div>)}
          </div>
          <Illus x={140} y={260} t="for example" />
          <Pad x={720} y={270} w={1060} h={640} />
          {FOLDERS.map((f, i) => {
            const fly = S.ease('tree', 24, 30 + i * 6);
            if (fly <= 0) return null;
            const sx = 200, sy = 360 + i * 45;
            const [hx, hy] = HEAP[i];
            const tx = s2 > 0 ? lerp(SH1[i][0], SH2[i][0], s2) : s1 > 0 ? lerp(hx, SH1[i][0], s1) : hx;
            const ty = s2 > 0 ? lerp(SH1[i][1], SH2[i][1], s2) : s1 > 0 ? lerp(hy, SH1[i][1], s1) : hy;
            const x = lerp(sx, tx, fly), y = lerp(sy, ty, fly) - Math.sin(Math.PI * fly) * 160;
            return <div key={f} style={{position: 'absolute', left: x, top: y, transform: `rotate(${S.on('heap') && !S.on('shuffle') ? ((i * 23) % 20) - 10 : 0}deg)`}}><DBox id="x" r={[0, 0, 200, 80]} st={{t: f.replace('/', ''), s: 26}} /></div>;
          })}
        </div>
      ) : null}
      {cube ? (
        <div style={{position: 'absolute', left: 700, top: 300, width: 520, height: 400, perspective: 2200, opacity: S.lin('cube', 12)}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translateZ(-260px) rotateY(${rot}deg)`}}>
            {[0, 1, 2, 3].map(k => (
              <div key={k} style={{position: 'absolute', inset: 0, transform: `rotateY(${k * 90}deg) translateZ(260px)`, backfaceVisibility: 'hidden', opacity: k === 0 ? 1 : 0.85}}>
                <Face k={k} weak={k === 0 && S.on('weak') ? S.lin('weak', 40) : 0} />
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <In at="cube" d={20} x={0} y={800} w={1920}><T s={30} w={700} c={C.dim} center>the other three show what this one hides</T></In>
      <In at="weak" d={8} x={0} y={860} w={1920}><T s={36} w={800} c={P.bad} center>the weak spots move the most</T></In>
    </>
  );
};
