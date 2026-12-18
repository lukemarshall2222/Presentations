// Chapter 2, States and events: S0201 same key, different doors; S0202 the light comes to the corner;
// S0203 a tag in the air; S0204 nine answers.
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring, rnd} from '../kit';
import {Illus} from '../fx';
import {D, MAIN, AMBER, LIGHT} from '../palette';
import {V, St, nextOf} from '../values';
import {SvgL, Lab, Head, Panel, Stoplight, Graph, PegBoard, Tag, ez, lin, pulse, lerp, clamp01, steps, easeIO} from '../motifs';
import {House, StreetBack, StreetGround, Night, Stars, Fade, TopFade, StreetLamp, Tree} from '../town';
import {Chip, B} from './a';

// ================================================================ S0201 Same key, different doors
const Key: React.FC<{x: number; y: number; rot?: number; s?: number; glow?: number}> = ({x, y, rot = 0, s = 1, glow = 0}) => <g transform={`translate(${x},${y}) scale(${s})`}>
  {glow > 0 ? <circle cx={0} cy={110} r={150} fill={AMBER} opacity={0.16 * glow} /> : null}
  {/* seen end on at the hole, the bow hanging below; turning = the bow swings round */}
  <g transform={`rotate(${rot})`}>
    <rect x={-11} y={-18} width={22} height={150} rx={9} fill="#d9a441" stroke="#7a5518" strokeWidth={4} /><rect x={-6} y={-12} width={6} height={138} rx={3} fill="#f6d98a" />
    <path d="M -11 8 H -40 V 26 H -26 V 38 H -42 V 56 H -11 Z" fill="#d9a441" stroke="#7a5518" strokeWidth={4} strokeLinejoin="round" />
    <rect x={-20} y={118} width={40} height={16} rx={6} fill="#c08a2c" stroke="#7a5518" strokeWidth={4} />
    <path d="M 0 132 C -70 132 -78 224 0 232 C 78 224 70 132 0 132 Z M 0 156 C 36 158 38 206 0 210 C -38 206 -36 158 0 156 Z" fill="#d9a441" fillRule="evenodd" stroke="#7a5518" strokeWidth={4} /><path d="M -48 168 Q -42 144 -14 142" stroke="#f6d98a" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
</g>;
const COLX = [400, 960, 1520], LAMPC = ['#f2b950', '#8fb0de', '#efe3c6'];
export const S0201: React.FC = () => {
  const S = useS();
  const hy = 452;
  const kx = steps(S, 180, [['same', COLX[0]], ['same', COLX[1], 46], ['same', COLX[2], 92]], 20);
  const turn = (d: number) => { const t = S.on('same', d) ? (S.f - S.at('same', d)) / 22 : 0; return clamp01(t); };
  const t1 = turn(20), t2 = turn(66), t3 = turn(112);
  const back = (t: number) => (t < 1 ? easeIO(t) : 1);
  const rot = S.on('same', 92) ? 70 * Math.sin(Math.PI * t3) : S.on('same', 46) ? 70 * Math.sin(Math.PI * Math.min(1, t2)) : 70 * Math.sin(Math.PI * t1);
  const open = back(t1), wind = t2;
  const circ = ez(S, 'flow', 30);
  const st = ez(S, 'state', 14), ev = ez(S, 'event', 14);
  const kp = S.on('same') ? 1 : 0;
  return <>
    <SvgL>
      <g opacity={1 - circ}>
        {/* a panelled wall of three identical locks */}
        <rect x={-80} y={200} width={2080} height={900} fill="#34405c" /><rect x={-80} y={200} width={2080} height={14} fill="#4a587a" />
        {COLX.map((x, i) => <g key={i}>
          <rect x={x - 250} y={236} width={500} height={724} rx={10} fill="#2c3751" stroke="#46547a" strokeWidth={6} /><rect x={x - 226} y={260} width={452} height={676} rx={6} fill="none" stroke="#222b41" strokeWidth={5} />
          <ellipse cx={x} cy={452} rx={205} ry={180} fill={LAMPC[i]} opacity={0.15 + 0.12 * st} />
          <path d={`M ${x} 236 V 276`} stroke="#151c2e" strokeWidth={8} /><path d={`M ${x - 58} 326 Q ${x - 50} 272 ${x} 270 Q ${x + 50} 272 ${x + 58} 326 Z`} fill="#151c2e" stroke="#55648a" strokeWidth={4} /><ellipse cx={x} cy={328} rx={46} ry={14} fill={LAMPC[i]} /><circle cx={x} cy={334} r={18} fill="#fff" opacity={0.85} />
          <g transform={`translate(${x},${hy})`}><rect x={-46} y={-64} width={92} height={136} rx={26} fill="#b98a3a" stroke="#6a4a18" strokeWidth={5} /><circle cx={0} cy={-14} r={17} fill="#141a2a" /><path d="M -9 -6 H 9 L 15 40 H -15 Z" fill="#141a2a" /><circle cx={0} cy={-50} r={5} fill="#6a4a18" /><circle cx={0} cy={60} r={5} fill="#6a4a18" /></g>
        </g>)}
        {/* 1: a drawer opens */}
        <g transform={`translate(${COLX[0]},800)`}><rect x={-178} y={-70} width={356} height={150} rx={8} fill="#5d3b24" stroke="#3b2414" strokeWidth={5} /><rect x={-160} y={-54} width={320} height={118} fill="#22160c" />
          <g transform={`translate(0,${26 * open}) scale(${1 + 0.1 * open})`}>{open > 0.1 ? <g><path d={`M -160 -54 H 160 L 150 ${-54 - 44 * open} H -150 Z`} fill="#8a5a37" stroke="#3b2414" strokeWidth={4} /><rect x={-92} y={-54 - 40 * open} width={84} height={46} rx={4} fill={D.paper} transform="rotate(-6 -50 -70)" /><circle cx={54} cy={-58 - 14 * open} r={24} fill={AMBER} stroke="#7a5518" strokeWidth={4} /></g> : null}
            <rect x={-164} y={-56} width={328} height={122} rx={6} fill="#a56c3f" stroke="#3b2414" strokeWidth={5} /><circle cx={0} cy={5} r={15} fill="#d9a441" stroke="#7a5518" strokeWidth={4} /></g></g>
        {/* 2: a clock is wound */}
        <g transform={`translate(${COLX[1]},800)`}><circle r={104} fill="#b98a3a" stroke="#6a4a18" strokeWidth={6} /><circle r={84} fill="#f6f0df" />{Array.from({length: 12}, (_, k) => <line key={k} y1={-74} y2={k % 3 ? -64 : -56} stroke="#3b4356" strokeWidth={5} transform={`rotate(${k * 30})`} />)}<path d="M 0 0 V -42" stroke="#3b4356" strokeWidth={9} strokeLinecap="round" transform={`rotate(${40 + 60 * wind})`} /><path d="M 0 0 V -62" stroke="#3b4356" strokeWidth={6} strokeLinecap="round" transform={`rotate(${700 * easeIO(wind)})`} /><circle r={8} fill="#3b4356" /></g>
        {/* 3: nothing at all */}
        <g transform={`translate(${COLX[2]},800)`}><rect x={-164} y={-64} width={328} height={136} rx={8} fill="none" stroke="#46547a" strokeWidth={5} strokeDasharray="14 12" />{t3 >= 1 ? <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={38} fill={C.dim} opacity={lin(S, 'same', 10, 136)}>nothing</text> : null}</g>
        <Key x={kx} y={kp ? hy : 560} rot={rot} s={1} glow={ev} />
      </g>
      {/* the locks become the diagram to come */}
      {circ > 0 ? <g opacity={circ}>{COLX.map((x, i) => <g key={i}>
        <circle cx={x} cy={560} r={lerp(60, 130, circ)} fill={rgba(LAMPC[i], 0.18)} stroke={LAMPC[i]} strokeWidth={9} />
        {i < 2 ? <g opacity={lin(S, 'flow', 10, 20 + i * 8)}><path d={`M ${x + 148} 520 Q ${x + 280} 440 ${COLX[i + 1] - 162} 512`} fill="none" stroke="#aab6d2" strokeWidth={8} strokeLinecap="round" /><polygon points="14,0 -16,-16 -16,16" fill="#aab6d2" transform={`translate(${COLX[i + 1] - 150},522) rotate(34)`} /></g> : <g opacity={lin(S, 'flow', 10, 40)}><path d={`M ${x - 60} 690 C ${x - 260} 900 ${COLX[0] + 260} 900 ${COLX[0] + 70} 704`} fill="none" stroke="#aab6d2" strokeWidth={8} strokeLinecap="round" /><polygon points="14,0 -16,-16 -16,16" fill="#aab6d2" transform={`translate(${COLX[0] + 64},692) rotate(-118)`} /></g>}
      </g>)}</g> : null}
    </SvgL>
    <Head>It depends what’s going on</Head>
    <Chip right x={1820} y={110} c={AMBER} o={ez(S, 'sm', 12)} t={<><B c={AMBER}>state machine:</B> what it does depends on its state</>} />
    {circ < 0.5 ? COLX.map((x, i) => <Lab key={i} x={x + 78} y={300} s={30} wt={800} c={LAMPC[i]} o={st}>{i === 0 ? 'the state' : ''}</Lab>) : null}
    {circ < 0.5 ? <Lab x={COLX[2] + 66} y={596} s={30} wt={800} c={AMBER} o={ev}>the event</Lab> : null}
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ the corner with the stoplight
const POST = {x: 470, y: 226, s: 1.32};
const HOOK = {x: 470 + 92, y: 226 + 1.32 * 404 + 44};
const CornerStop: React.FC<{lit: St | null; children?: React.ReactNode; name?: string | null; o?: number}> = ({lit, children, name, o = 1}) => {
  const lampY = lit ? 226 + 1.32 * (62 + 104 * ['Red', 'Yellow', 'Green'].indexOf(lit)) : 0;
  return <g opacity={o}>
    <StreetBack horizon={640} />
    {[[-70, 3, .78], [196, 0, .74], [640, 4, .74], [880, 5, .76]].map(([x, i, s], k) => <House key={k} i={i} x={x} y={812} s={s} noSign />)}
    <StreetGround y={812} />
    <Night lights={[{x: POST.x, y: 560, r: 560, ry: 480, a: 0.5, cool: true}, ...(lit ? [{x: POST.x, y: lampY, r: 360, a: 0.7, c: LIGHT[lit]}] : [])]} />
    <Stars h={300} />
    <TopFade h={210} />
    <Stoplight x={POST.x} y={POST.y} s={POST.s} lit={lit} name={name} post={250} />
    <path d={`M ${POST.x + 10} ${HOOK.y - 26} H ${HOOK.x + 4} V ${HOOK.y - 4} a 11 11 0 0 1 -22 0`} fill="none" stroke="#8f9bb8" strokeWidth={8} strokeLinecap="round" />
    {children}
    <Fade />
  </g>;
};

// ================================================================ S0202 The light comes to the corner
export const S0202: React.FC = () => {
  const S = useS();
  const cyc = S.on('arrows') ? 3 * clamp01((S.f - S.at('arrows')) / (S.dur - 26 - S.at('arrows'))) : 0;
  const lit: St | null = S.on('arrows') ? V.cycle3[Math.min(3, Math.floor(cyc + 0.0001))] : S.on('time') ? 'Red' : S.on('stop', 12) ? 'Yellow' : S.on('go', 12) ? 'Green' : S.on('red') ? 'Red' : null;
  const hang = (k: string, until?: string) => { if (!S.on(k)) return null; const p = ez(S, k, 12), q = until && S.on(until) ? ez(S, until, 14) : 0; return {x: lerp(1150, HOOK.x - 8, p) - 0, y: lerp(HOOK.y - 260, HOOK.y, p) + q * 340, rot: 26 * (1 - p) + 8 * Math.exp(-(S.f - S.at(k)) / 14) * Math.sin((S.f - S.at(k)) * 0.4) + q * 40, o: 1 - q}; };
  const g = hang('go', 'stop'), s = hang('stop', 'time'), t = hang('time', 'three');
  const pl = ez(S, 'red', 18);
  return <>
    <SvgL><CornerStop lit={lit}>
      {[[g, 'go'], [s, 'stop'], [t, 'timeout']].map(([q, n]: any) => q && q.o > 0 ? <Tag key={n} x={q.x} y={q.y} t={n} rot={q.rot} o={q.o} s={36} /> : null)}
    </CornerStop></SvgL>
    <Panel x={960} y={196} w={860} h={800} o={pl} />
    <SvgL>{pl > 0 ? <g opacity={pl}><Graph cx={1392} cy={632} R={250} r={92} go={ez(S, 'go', 18, 12)} stop={ez(S, 'stop', 18, 12)} timeout={ez(S, 'time', 18)} lit={lit} dot={S.on('arrows') && cyc < 2.97 ? cyc : undefined} fs={38} /></g> : null}</SvgL>
    <Head>A stoplight</Head>
    <Chip right x={1820} y={110} c={C.dim} o={ez(S, 'three', 12)} t="three states, three events" />
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0203 Pause: yellow, and go
// the tag swings in and settles well before the countdown, short of the hook
const tagAir = (f: number, f0: number) => { const t = Math.max(0, f - f0); const p = clamp01(t / 16); const e = 1 - Math.pow(1 - p, 3); const w = t < 60 ? Math.exp(-t / 13) * Math.sin(t * 0.33) : 0; return {x: lerp(1100, HOOK.x + 104, e) + w * 26, y: HOOK.y - lerp(240, 30, e), rot: -6 + w * 20}; };
export const S0203: React.FC = () => {
  const S = useS();
  const a = tagAir(S.f, S.at('go'));
  return <>
    <SvgL><CornerStop lit="Yellow">{S.on('go') ? <Tag x={a.x} y={a.y} t="go" rot={a.rot} s={46} /> : null}</CornerStop></SvgL>
    <Head>Yellow, and a go message</Head>
    <Panel x={1060} y={300} w={760} h={560} o={ez(S, 'q', 14)} />
    <Lab x={1110} y={350} w={660} s={58} wt={800} o={ez(S, 'q', 14)} style={{lineHeight: 1.2}}>What should the light do?</Lab>
    <Ring x={1440} y={630} r={92} />
    <Illus x={100} y={968} at={0} />
  </>;
};

// ================================================================ S0204 Answer: every event, in every state
export const S0204: React.FC = () => {
  const S = useS();
  const to = nextOf('Yellow', 'go');
  const hook = ez(S, 't0', 14), a = tagAir(1000, 0);
  const fold = S.on('grid') ? easeIO(S.lin('grid', 14)) : 0, unf = S.on('grid', 7) ? easeIO(S.lin('grid', 18, 7)) : 0;
  const pegs = S.on('nine') ? Math.min(9, (S.f - S.at('nine')) / 5) : 0;
  const n = V.changes.length;
  const bx = 640, by = 620, u = 218;
  return <>
    <SvgL>
      {unf < 1 ? <g transform={`translate(0,${900 * fold}) scale(1,${1 - fold})`} opacity={1 - fold * 0.5}>
        <CornerStop lit={to}><Tag x={lerp(a.x, HOOK.x - 8, hook)} y={lerp(a.y, HOOK.y, hook)} rot={lerp(-6, 4, hook)} t="go" s={46} /></CornerStop></g> : null}
      {unf > 0 ? <g transform={`translate(0,${by * (1 - unf)}) scale(1,${unf})`}><PegBoard x={bx + 60} y={by} u={u} pegs={pegs} lit={S.on('three') ? S.lin('three', 12) : 0} curls={S.on('six') ? S.lin('six', 12) : 0} fs={38} /></g> : null}
    </SvgL>
    <Panel x={1060} y={250} w={760} h={700} o={ez(S, 'stay', 14) * (1 - lin(S, 'grid', 10))} />
    {!S.on('grid', 10) && S.on('stay') ? <SvgL style={{opacity: ez(S, 'stay', 14) * (1 - lin(S, 'grid', 10))}}><Graph cx={1470} cy={644} R={196} r={76} lit={to} curl={ez(S, 'stay', 22, 8)} fs={32} /></SvgL> : null}
    <Head>Every event, in every state</Head>
    <Chip right x={1820} y={170} c={LIGHT.Yellow} s={34} o={ez(S, 'stay', 12)} t={<><B c={LIGHT.Yellow}>yellow + go</B> → stay {to.toLowerCase()}</>} />
    {S.on('nine') ? <div style={{position: 'absolute', left: 1240, top: 320, width: 580}}>
      <Lab x={0} y={0} s={130} wt={800} c={C.text} o={ez(S, 'nine', 14)}>{V.cells.flat().length}</Lab><Lab x={110} y={62} s={42} wt={700} o={ez(S, 'nine', 14)}>answers</Lab>
      <Lab x={0} y={170} s={130} wt={800} c={AMBER} o={ez(S, 'three', 14)}>{n}</Lab><Lab x={110} y={232} s={42} wt={700} o={ez(S, 'three', 14)}>change the light</Lab>
      <Lab x={0} y={340} s={130} wt={800} c="#aab6d2" o={ez(S, 'six', 14)}>{9 - n}</Lab><Lab x={110} y={402} s={42} wt={700} o={ez(S, 'six', 14)}>stay where they are</Lab>
      <Lab x={4} y={536} w={560} s={32} wt={600} c={C.dim} o={ez(S, 'ign', 14)}>An improper event: ignore it, or report an error.</Lab>
    </div> : null}
    <Illus x={100} y={968} at={0} />
  </>;
};
