// Scenes for section 7: Model, view, controller (S7-1, S7-2, S7-3)
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Pipe, Player, FileIc, lerp, clamp01, mix} from '../motifs';

type K = string | number;
type Pt = [number, number];
/** A supply-and-return pair between two points: two parallel pipes, chevrons running opposite ways.
    fwd/back = 0..1 visibility of the a→b and b→a lines; runA/runB = chevron phase (moves only while said). */
const PipePair: React.FC<{a: Pt; b: Pt; fwd: number; back: number; runA?: number; runB?: number; ca?: string; cb?: string; w?: number; gap?: number; bright?: number; capA?: number; capB?: number}> =
  ({a, b, fwd, back, runA = 0, runB = 0, ca = C.slate, cb = C.slate, w = 14, gap = 15, bright = 0, capA = 0, capB = 0}) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const line = (side: number, p: number, dir: number, run: number, c: string, cap: number) => {
      if (p <= 0) return null;
      const ox = nx * gap * side, oy = ny * gap * side;
      const x1 = a[0] + ox, y1 = a[1] + oy, x2 = a[0] + ox + dx * p, y2 = a[1] + oy + dy * p;
      const n = Math.floor(L / 60);
      const col = mix(c, '#ffffff', bright * 0.4);
      return (
        <g>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={w} strokeLinecap="round" opacity={1 - cap * 0.85} />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.bg} strokeWidth={w - 7} strokeLinecap="round" opacity={1 - cap * 0.85} />
          {p >= 1 && cap < 0.5 ? Array.from({length: n}, (_, i) => {
            let t = ((i + 0.5) / n + run * 0.25) % 1; if (dir < 0) t = 1 - t;
            const cx = x1 + dx * t, cy = y1 + dy * t, s = 5;
            const fx = ux * dir, fy = uy * dir;
            return <path key={i} d={`M${cx - fx * s - nx * s},${cy - fy * s - ny * s} L${cx + fx * s},${cy + fy * s} L${cx - fx * s + nx * s},${cy - fy * s + ny * s}`} stroke={col} strokeWidth={2.5} fill="none" />;
          }) : null}
          {cap > 0 ? <g opacity={cap}>{[[x1, y1], [x2, y2]].map(([px, py], k) => <line key={k} x1={px - nx * 12} y1={py - ny * 12} x2={px + nx * 12} y2={py + ny * 12} stroke={C.red} strokeWidth={6} />)}</g> : null}
        </g>
      );
    };
    return <g>{line(1, fwd, 1, runA, ca, capA)}{line(-1, back, -1, runB, cb, capB)}</g>;
  };
const run = (S: ReturnType<typeof useS>, k: K, until: K) => S.on(k) ? (Math.min(S.f, S.at(until)) - S.at(k)) / 30 : 0;

// S7-1: model, view, controller; a supply and a return line between each pair
export const F23: React.FC = () => {
  const S = useS();
  const split = S.ease('6.40s', 20);
  const VB = {x: 380, y: 660, w: 480, h: 300}, MB = {x: 1360, y: 660, w: 480, h: 300}, CB = {x: 720, y: 270, w: 480, h: 190};
  const frame = (b: typeof VB, k: K, c: string, title: string, sub: string, ch?: React.ReactNode) => {
    const on = S.ease(k, 14);
    return (
      <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, opacity: split, boxSizing: 'border-box', borderRadius: 18, border: `3px ${on > 0.5 ? 'solid' : 'dashed'} ${on > 0.5 ? c : C.line}`, background: rgba(c, 0.1 * on), padding: '14px 20px'}}>
        {on > 0 ? <div style={{opacity: on}}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: c}}>{title}</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>{sub}</div>
          {ch}
        </div> : null}
      </div>
    );
  };
  // pair anchor points
  const cv: [Pt, Pt] = [[800, 460], [640, 660]], cm: [Pt, Pt] = [[1120, 460], [1580, 660]], mv: [Pt, Pt] = [[1360, 810], [860, 810]];
  return (
    <>
      <H color={C.blue} at="7.52s">Model-view-controller</H>
      {/* the module column, dim, at the left edge */}
      <div style={{position: 'absolute', left: 50, top: 300, opacity: S.ease('1.76s', 14) * 0.45}}>
        {['App', 'Display', 'Flash', 'SPI'].map((n, i) => (
          <div key={n}>
            <div style={{width: 200, height: 70, borderRadius: 10, border: `3px solid ${C.blue}`, background: C.panel2, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
            {i < 3 ? <div style={{width: 140, height: 14, margin: '6px 30px', borderRadius: 4, background: rgba(C.teal, 0.5)}} /> : null}
          </div>
        ))}
      </div>
      {S.on('4.00s') ? <div style={{position: 'absolute', left: 340, top: 250, width: 1540, height: 740, borderRadius: 24, border: `3px dashed ${C.line}`, opacity: S.ease('4.00s', 12) * (1 - split)}}>
        <div style={{position: 'absolute', left: 30, top: 20, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.dim}}>algorithm boxes</div>
      </div> : null}
      {frame(MB, '9.84s', C.blue, 'Model', 'data · state · logic', <>
        {S.on('15.12s') ? <div style={{opacity: S.ease('15.12s', 10), fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.text, marginTop: 6, width: 270, lineHeight: 1.25}}>the algorithm that makes the product special</div> : null}
        {S.on('17.68s') ? <div style={{opacity: S.ease('17.68s', 10), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.blue, marginTop: 10}}>song database</div> : null}
        {S.on('18.56s') ? <div style={{opacity: S.ease('18.56s', 10), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.blue}}>codec</div> : null}
      </>)}
      {frame(VB, '19.76s', C.slate, 'View', 'what goes in and comes out')}
      {frame(CB, '28.08s', C.teal, 'Controller', 'the glue')}
      <Svg>
        <g opacity={S.ease('16.32s', 14)}><Player x={1740} y={830} s={0.5} c={C.blue} /></g>
        {/* button and sensor enter the view; a screen leaves it */}
        {S.on('24.56s') ? <g transform={`translate(${lerp(-200, 0, S.ease('24.56s', 16))},0)`} opacity={S.ease('24.56s', 12)}>
          <circle cx={440} cy={880} r={26} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
          <Tx x={440} y={940} s={22} c={C.dim}>button</Tx>
          <path d="M520,860 a20,20 0 0 1 40,0 l0,40 l-40,0 z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
          <Tx x={540} y={940} s={22} c={C.dim}>sensor</Tx>
        </g> : null}
        {S.on('26.32s') ? <g transform={`translate(${lerp(0, -420, S.ease('26.32s', 18))},${lerp(0, 60, S.ease('26.32s', 18))})`} opacity={S.ease('26.32s', 8)}>
          <rect x={600} y={850} width={90} height={60} rx={6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
          <Tx x={645} y={940} s={22} c={C.dim}>screen</Tx>
        </g> : null}
        {/* the button press: a raw edge in, a neat token out */}
        {S.on('30.24s') ? <g opacity={1 - S.ease('31.36s', 8)}>
          <path d={`M${lerp(560, 700, S.ease('30.24s', 14))},360 l10,-30 l10,40 l10,-50 l10,60 l10,-20`} stroke={C.rose} strokeWidth={4} fill="none" />
        </g> : null}
        {S.on('31.36s') ? (() => {
          const p = S.ease('31.36s', 30);
          const x = lerp(1180, 1560, p), y = lerp(420, 640, p);
          return <g opacity={1 - S.ease('32.88s', 10)}><rect x={x - 46} y={y - 22} width={92} height={44} rx={22} fill={rgba(C.rose, 0.3)} stroke={C.rose} strokeWidth={3} /><Tx x={x} y={y + 9} s={24} c={C.text} mono>play</Tx></g>;
        })() : null}
        <PipePair a={cv[0]} b={cv[1]} fwd={S.ease('34.44s', 14)} back={S.ease('36.88s', 14)} runA={run(S, '34.44s', '36.88s')} runB={run(S, '36.88s', 's5')} />
        <PipePair a={cm[0]} b={cm[1]} fwd={S.ease('39.36s', 14)} back={S.ease('41.68s', 14)} runA={run(S, '39.36s', '41.68s')} runB={run(S, '41.68s', 's6')} />
        <PipePair a={mv[0]} b={mv[1]} fwd={S.ease('44.48s', 14)} back={S.ease('47.68s', 14)} runA={run(S, '44.48s', '47.68s')} runB={run(S, '47.68s', 48.32 * 30)} gap={22} />
      </Svg>
      <Lb at="34.44s" x={340} y={490} s={24} c={C.text}>change display</Lb>
      <Lb at="36.88s" x={420} y={560} s={24} c={C.text} w={260} wrap>user action (button press)</Lb>
      <Lb at="39.36s" x={1400} y={490} s={24} c={C.text}>change state / take action</Lb>
      <Lb at="41.68s" x={1600} y={540} s={24} c={C.text}>notify errors</Lb>
      <Lb at="44.48s" x={900} y={740} s={24} c={C.text}>notify data change</Lb>
      <Lb at="47.68s" x={900} y={858} s={24} c={C.text}>request data and state</Lb>
      <Illus x={1660} y={980} t="illustration" at="34.44s" />
    </>
  );
};

// a triangle of the three boxes, drawn at any scale (S7-2)
type TriState = {cv: [number, number]; cm: [number, number]; mv: [number, number]; ctrl: number; union?: number; capCV?: number; capMV?: number; capVM?: number; capCM?: number; translator?: number; bright?: number; brightCM?: number};
const Tri: React.FC<{x: number; y: number; s: number; st: TriState; o?: number; labels?: boolean; lift?: number}> = ({x, y, s, st, o = 1, labels, lift = 0}) => {
  const Cc: Pt = [x, y], Vc: Pt = [x - 260 * s, y + 250 * s], Mc: Pt = [x + 260 * s, y + 250 * s];
  const bw = 210 * s, bh = 80 * s;
  const box = (c: Pt, n: string, col: string, op = 1, dy = 0) => op <= 0 ? null : (
    <g opacity={op} transform={`translate(0,${dy})`}>
      <rect x={c[0] - bw / 2} y={c[1] - bh / 2} width={bw} height={bh} rx={12 * s} fill={rgba(col, 0.16)} stroke={col} strokeWidth={Math.max(2, 4 * s)} />
      {labels !== false ? <text x={c[0]} y={c[1] + 11 * s} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={32 * s} fontWeight={700}>{n}</text> : null}
    </g>
  );
  const ws = Math.max(5, 14 * s), gp = Math.max(5, 14 * s);
  return (
    <g opacity={o}>
      <PipePair a={[Cc[0] - 60 * s, Cc[1] + bh / 2]} b={[Vc[0] + 30 * s, Vc[1] - bh / 2]} fwd={st.cv[0]} back={st.cv[1]} w={ws} gap={gp} bright={st.bright} capA={st.capCV} capB={st.capCV} />
      <PipePair a={[Cc[0] + 60 * s, Cc[1] + bh / 2]} b={[Mc[0] - 30 * s, Mc[1] - bh / 2]} fwd={st.cm[0]} back={st.cm[1]} w={ws} gap={gp} bright={Math.max(st.bright || 0, st.brightCM || 0)} capA={st.capCM} capB={st.capCM} />
      <PipePair a={[Mc[0] - bw / 2, Mc[1]]} b={[Vc[0] + bw / 2, Vc[1]]} fwd={st.mv[0]} back={st.mv[1]} w={ws} gap={gp} bright={st.bright} capA={st.capMV} capB={st.capVM ?? st.capMV} />
      {st.union ? <g opacity={st.union}>
        <rect x={x - 30 * s} y={Vc[1] - 26 * s} width={60 * s} height={52 * s} rx={8 * s} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3 * s} />
      </g> : null}
      {box(Cc, 'Controller', C.teal, st.ctrl, -lift * 120)}
      {box(Vc, 'View', C.slate)}
      {box(Mc, 'Model', C.blue)}
      {st.translator && st.ctrl > 0 ? <text x={x} y={y - 54 * s} textAnchor="middle" fill={C.teal} fontFamily={FONT} fontSize={28} fontWeight={700} opacity={st.translator * st.ctrl}>⇄ translator</text> : null}
    </g>
  );
};

// S7-2: the same triangle re-plumbed in place; copies along the foot
export const F24: React.FC = () => {
  const S = useS();
  const lines = S.ease('5.36s', 16);
  const vmCap = S.ease('14.28s', 12), vmOut = S.ease('14.28s', 12, 12);
  const tr = S.ease('16.96s', 12);
  const mv2Cap = S.ease('19.28s', 12), mv2Out = S.ease('19.28s', 12, 12);
  const ctrlCap = S.ease('21.36s', 12), ctrlOut = S.ease('21.36s', 14, 12);
  const uni = S.ease('23.52s', 14);
  const bright = S.on('36.48s') ? 1 : 0;
  const cmHi = S.on('11.12s') && !S.on('14.28s') ? 1 : 0;
  // big triangle state
  const big: TriState = {
    cv: [lines * (1 - ctrlOut), lines * (1 - ctrlOut)], cm: [lines * (1 - ctrlOut), lines * (1 - ctrlOut)],
    mv: [lines * (1 - mv2Out) + uni, lines * (1 - vmOut) + uni], ctrl: 1 - ctrlOut, translator: tr,
    capMV: mv2Cap * (1 - mv2Out), capVM: Math.max(vmCap * (1 - vmOut), mv2Cap * (1 - mv2Out)), capCV: ctrlCap * (1 - ctrlOut), capCM: ctrlCap * (1 - ctrlOut), union: uni, brightCM: cmHi,
  };
  const states: TriState[] = [
    {cv: [1, 1], cm: [1, 1], mv: [1, 1], ctrl: 1, bright},
    {cv: [1, 1], cm: [1, 1], mv: [1, 0], ctrl: 1, bright},
    {cv: [1, 1], cm: [1, 1], mv: [0, 0], ctrl: 1, translator: 1, bright},
    {cv: [0, 0], cm: [0, 0], mv: [1, 1], ctrl: 0, union: 1, bright},
  ];
  const keys = ['7.44s', '14.28s', '19.28s', '23.52s'];
  const caps = ['1 · as drawn', '2 · model takes data only from the controller', '3 · controller as translator', '4 · model-view'];
  const sang = S.ease('26.48s', 12) * (1 - S.ease('34.64s', 12));
  return (
    <>
      <H color={C.blue} at={0}>Many MVCs</H>
      <Svg>
        <g opacity={S.ease('2.60s', 14) * (1 - 0.55 * S.ease('25.20s', 14))}>
          <Tri x={960} y={300} s={1} st={big} lift={ctrlOut} />
        </g>
        {/* copies along the foot */}
        {states.map((st, i) => {
          const p = S.ease(keys[i], 16, 10);
          if (p <= 0) return null;
          const cx = 280 + i * 450;
          return <g key={i} opacity={p} transform={`translate(0,${(1 - p) * -80})`}><Tri x={cx} y={800} s={0.42} st={st} /></g>;
        })}
      </Svg>
      {states.map((_, i) => <Lb key={i} at={keys[i]} d={10} x={90 + i * 450} y={930} w={380} s={24} c={C.text} center wrap>{caps[i]}</Lb>)}
      <Lb at="7.44s" d={10} x={90} y={740} s={26} c={C.dim} dim="34.64s">MVC</Lb>
      {/* sanguine */}
      {sang > 0 ? <div style={{position: 'absolute', left: 560, top: 574, width: 800, height: 110, opacity: sang, borderRadius: 14, border: `2px solid ${C.line}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', boxSizing: 'border-box'}}>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, opacity: S.ease('28.00s', 10)}}>murderous</span>
        <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.gold, fontStyle: 'italic'}}>sanguine</span>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, opacity: S.ease('29.52s', 10)}}>cheerfully optimistic</span>
      </div> : null}
      {S.on('32.56s') && sang > 0 ? <div style={{position: 'absolute', left: 560, top: 692, width: 800, textAlign: 'center', opacity: S.ease('32.56s', 10) * sang, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>⌞ about someone's mood ⌟</div> : null}
      <Cap at="36.48s" x={460} y={660} w={1000} s={40} c={C.gold} center>read the arrows, not the name</Cap>
      <Illus x={1660} y={250} t="illustration" at="5.36s" />
    </>
  );
};

// S7-3: the device side reflected through the model, whose reflection is itself
export const F25: React.FC = () => {
  const S = useS();
  const MX = 960, MY = 560;
  const hwFade = S.ease('13.36s', 16);
  const mOn = S.on('15.52s') && !S.on('18.48s');
  const reveal = S.ease('15.52s', 24);
  const after = S.on('18.48s');
  const glowM = S.on('21.68s') ? clamp01(1 - Math.abs(S.f - S.at('21.68s') - 10) / 12) + (S.on('26.88s') ? 0.4 : 0) : 0;
  const teal = S.ease('23.60s', 12);
  const only = S.on('10.80s') ? clamp01(1 - Math.abs(S.f - S.at('10.80s') - 12) / 14) : 0;
  const HW: [string, number, K][] = [['buttons', 330, '5.84s'], ['display', 520, '6.88s'], ['DAC', 710, '7.60s']];
  const left = (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {/* the model, symmetric about the axis */}
      <rect x={MX - 150} y={MY - 80} width={300} height={160} rx={18} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={5} />
      {S.on('3.40s') ? <g opacity={S.ease('3.40s', 12)}>
        <line x1={MX - 150} y1={MY} x2={760} y2={MY} stroke={mix(C.blue, C.gold, only)} strokeWidth={6 + 4 * only} />
        <rect x={520} y={MY - 55} width={240} height={110} rx={14} fill={rgba(C.slate, 0.15)} stroke={mix(C.slate, C.teal, teal)} strokeWidth={4} />
        <text x={640} y={MY + 12} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={36} fontWeight={700}>View</text>
      </g> : null}
      {HW.map(([n, y, k]) => S.on(k) ? (
        <g key={n} opacity={S.ease(k, 12)}>
          <path d={`M520,${MY} C440,${MY} 440,${y} 380,${y}`} fill="none" stroke={C.copper} strokeWidth={4} />
          <rect x={160} y={y - 40} width={220} height={80} rx={12} fill={rgba(C.slate, 0.14 * (1 - hwFade))} stroke={C.slate} strokeWidth={4} strokeDasharray={hwFade > 0.5 ? '10 8' : undefined} opacity={1 - 0.5 * hwFade} />
          <text x={270} y={y + 11} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={30} fontWeight={700} opacity={1 - 0.5 * hwFade}>{n}</text>
        </g>
      ) : null)}
      {S.on('8.88s') ? <g opacity={S.ease('8.88s', 12) * (1 - 0.5 * hwFade)}>
        <path d="M270,750 C250,800 290,820 270,860" stroke={C.gold} strokeWidth={4} fill="none" />
        <path d="M240,880 l20,0 l24,-22 l0,64 l-24,-22 l-20,0 z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
      </g> : null}
    </svg>
  );
  return (
    <>
      <H color={C.blue} at={0}>Same model, two worlds</H>
      <Svg><line x1={MX} y1={240} x2={MX} y2={1000} stroke={rgba(C.dim, 0.4)} strokeWidth={2} strokeDasharray="6 10" opacity={S.ease('1.60s', 14)} /></Svg>
      {mOn ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 960 + 960 * reveal, height: 1080, overflow: 'hidden'}}>
          <Fx x={0} y={0} w={1920} h={1080} effects={[mirror({direction: 'horizontal', position: 0.5})]}>{left}</Fx>
        </div>
      ) : <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.ease('1.60s', 14)}}>{left}</div>}
      {/* after the effect: the PC side, plain */}
      {after ? <Svg>
        <g opacity={1}>
          <line x1={MX + 150} y1={MY} x2={1160} y2={MY} stroke={C.blue} strokeWidth={6} />
          <rect x={1160} y={MY - 55} width={240} height={110} rx={14} fill={rgba(C.slate, 0.15)} stroke={mix(C.slate, C.teal, teal)} strokeWidth={4} />
          <text x={1280} y={MY + 12} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={36} fontWeight={700}>View</text>
          {HW.map(([n, y], i) => (
            <g key={n}>
              <path d={`M1400,${MY} C1480,${MY} 1480,${y} 1540,${y}`} fill="none" stroke={C.copper} strokeWidth={4} />
              {i > 0 ? <Draw d={`M1400,${MY + 10} C1490,${MY + 10} 1490,${y} 1560,${y}`} p={S.ease('19.68s', 14, i * 4)} c={C.gold} w={3} len={400} /> : null}
              <FileIc x={1600} y={y} s={0.9} c={C.slate} />
              <text x={1650} y={y + 10} fill={C.text} fontFamily={FONT} fontSize={28} fontWeight={700}>{n} file</text>
            </g>
          ))}
        </g>
      </Svg> : null}
      <Lb at="3.40s" x={520} y={MY + 70} s={28} c={C.dim}>on the device</Lb>
      <Lb at="18.48s" x={1160} y={MY + 70} s={28} c={C.dim}>on a PC</Lb>
      <Lb at="10.80s" x={MX - 200} y={MY - 140} w={400} s={26} c={C.gold} center out="15.52s">the model's only way out</Lb>
      <Cap at="26.88s" x={MX - 500} y={940} w={1000} s={36} c={C.text} center>run the real algorithm on your desk</Cap>
      <div style={{position: 'absolute', left: MX - 150, top: MY - 30, width: 300, textAlign: 'center', fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, opacity: S.ease('1.60s', 14)}}>Model</div>
      {glowM > 0 ? <div style={{position: 'absolute', left: MX - 160, top: MY - 90, width: 320, height: 180, borderRadius: 22, boxShadow: `0 0 0 4px ${rgba(C.blue, glowM)}, 0 0 50px ${rgba(C.blue, 0.6 * glowM)}`}} /> : null}
      <Illus x={1660} y={980} t="illustration" at="18.48s" />
    </>
  );
};
