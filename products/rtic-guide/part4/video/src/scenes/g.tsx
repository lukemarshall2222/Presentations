// Chapter 6: Outro (S0601–S0603).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {K, ERR} from '../palette';
import {V} from '../values';
import {SvgL, Wall, Shelf, Stations, Cook, Plate, Lines, Head, Lab, Refused, paintRust, ez, lin, win, pulse, lerp, clamp01, toqueTop} from '../motifs';
import {Board86} from './a';
import {Salamander} from './c';

// ================================================================ S0601 What the compiler sends back
export const S0601: React.FC = () => {
  const S = useS();
  const R = V.refused_shown;
  const keys = ['r1', 'r2', 'r3', 'r4'];
  const rowY = [196, 376, 566, 756];
  const gone = ez(S, 'none', 30);
  return <>
    <Head y={112}>What the compiler sends back</Head>
    <SvgL>
      <Shelf x={100} y={940} w={1720} />
      {R.map((r, i) => {
        const p = ez(S, keys[i], 22);
        if (p <= 0) return null;
        // each plate slides in from the dining-room side, then all four stack and go to the dish pit
        const x = lerp(1900, 230, p), y = rowY[i] + 70;
        const sx = lerp(x, 120, gone), sy = lerp(y, 930 - i * 10, gone);
        return <g key={i} opacity={1 - clamp01(gone * 1.4 - 0.4)}><Plate x={sx} y={sy} w={170} /></g>;
      })}
    </SvgL>
    {R.map((r, i) => {
      const k = keys[i];
      if (!S.on(k, 14)) return null;
      const o = ez(S, k, 14, 14);
      return <div key={i} style={{position: 'absolute', left: 360, top: rowY[i], width: 1460, opacity: o, transform: `scaleY(${0.3 + 0.7 * o})`, transformOrigin: 'top'}}>
        <div style={{background: '#f6f3ea', borderRadius: 10, padding: '10px 18px', display: 'inline-block', boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>
          {r.lines.map((l, j) => <div key={j} style={{fontFamily: MONO, fontSize: 24, lineHeight: '32px', whiteSpace: 'pre', color: '#1d2228'}}>
            <span style={{display: 'inline-block', width: 64, color: '#7a7f86', fontWeight: 700}}>{l.task}</span>
            <span style={{background: C.panel, borderRadius: 4, padding: '0 6px'}}>{paintRust(l.code)}</span>
          </div>)}
        </div>
      </div>;
    })}
    {R.map((r, i) => <Refused key={i} x={360} y={rowY[i] + 30 + r.lines.length * 32 + 4} w={900} at={keys[i]} d={22} reason={r.title} s={23} />)}
  </>;
};

// ================================================================ S0602 Pick the blade
const SETTINGS = ['#[local]', '&name', '#[lock_free]', 'lock'];
export const S0602: React.FC = () => {
  const S = useS();
  const keys = ['l', 'r', 'f', 'k'];
  const angOf = (i: number) => -135 + 90 * i;
  let ang = angOf(0) - 40, cur = -1;
  keys.forEach((k, i) => { if (S.on(k)) { ang = lerp(i === 0 ? angOf(0) - 40 : angOf(i - 1), angOf(i), ez(S, k, 8)); cur = i; } });
  if (S.on('all')) {
    const t = clamp01((S.f - S.at('all')) / 40);
    ang = angOf(3) + 360 * Math.sin(t * Math.PI / 2) * (t < 1 ? 1 : 1);   // one full sweep through all four, back to lock
    cur = 3;
  }
  const dial = {x: 330, y: 560, r: 100};
  const slice = (k: string) => S.on(k, 6) ? clamp01((S.f - S.at(k, 6)) / 18) : 0;
  return <>
    <Head>Pick the blade</Head>
    <SvgL>
      <Wall x={100} y={300} w={940} h={520} id="s602" />
      {/* the board, the mandoline and its blade */}
      <rect x={140} y={800} width={860} height={26} rx={6} fill={K.wood} stroke={K.woodDark} strokeWidth={3} />
      <path d={`M 520 790 L 960 560 L 990 590 L 560 800 Z`} fill={K.steel} stroke={K.steelHi} strokeWidth={3} />
      <line x1={700} y1={712} x2={780} y2={672} stroke={K.steelHi} strokeWidth={6} />
      {keys.map((k, i) => {
        const t = slice(k);
        if (t <= 0 || t >= 1) return null;
        return <ellipse key={k} cx={740 + 10 * i} cy={lerp(700, 790, t)} rx={26} ry={8} fill="#7fb35a" opacity={1 - t * 0.3} />;
      })}
      {/* the thickness dial with four settings engraved round it */}
      <circle cx={dial.x} cy={dial.y} r={dial.r + 14} fill="#2b3139" stroke={K.steel} strokeWidth={3} />
      {SETTINGS.map((t, i) => {
        const a = angOf(i) * Math.PI / 180;
        const lx = dial.x + Math.sin(a) * (dial.r + 70), ly = dial.y - Math.cos(a) * (dial.r + 70);
        return <text key={i} x={lx} y={ly + 8} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={i === cur ? C.gold : rgba(K.ink, 0.6)}>{t}</text>;
      })}
      <g transform={`rotate(${ang}, ${dial.x}, ${dial.y})`}>
        <circle cx={dial.x} cy={dial.y} r={dial.r} fill={K.steelLo} stroke={K.steelHi} strokeWidth={4} />
        <rect x={dial.x - 9} y={dial.y - dial.r + 6} width={18} height={60} rx={6} fill={K.ink} />
      </g>
    </SvgL>
    <Illus x={110} y={240} at={0} />
    <Lines x={1100} y={300} w={720} s={32} items={[
      {at: 'l', t: 'one owner → `#[local]`', c: K.local},
      {at: 'r', t: 'read only → `&name`', c: K.shared},
      {at: 'f', t: "one level, can't interleave → `#[lock_free]`", c: K.shared},
      {at: 'k', t: 'otherwise → `lock`, to the ceiling', c: C.gold},
    ]} />
  </>;
};

// ================================================================ S0603 Close
export const S0603: React.FC = () => {
  const S = useS();
  const L = V.lost_update;
  const ceil = L.ceiling;                             // the taller cook's toque: the board's ceiling here
  const [lo] = L.cooks;
  const shelfY = 760;
  const B = {x: 835, y: 250};
  const up = ez(S, 'lk', 16) * (1 - ez(S, 'go', 14));
  const aL = lo + (ceil - lo) * up;
  const bStep = S.on('lk', 14) && !S.on('go') ? Math.sin(Math.PI * clamp01((S.f - S.at('lk', 14)) / 24)) * 0.5 : 0;
  const bIn = ez(S, 'go', 18, 10);
  const p1 = ez(S, 'w4', 26, 14), p2 = ez(S, 'w3', 26, 14);
  const knobs = [0, 1, 2, 3].map(i => 1 - ez(S, 'title', 10, (3 - i) * 8));
  const salY = shelfY + toqueTop(ceil);
  return <>
    <SvgL>
      <Wall x={160} y={200} w={1600} h={560} id="s603" />
      <Board86 x={B.x} y={B.y} v0={L.start} changes={[{at: 'w4', to: L.start - 1}, {at: 'w3', to: L.right}]} />
      <Salamander x0={420} x1={1500} y={salY} bracketTop={480} />
      <Cook x={lerp(1340, 1180, bStep + bIn)} y={shelfY} role="sw" level={ceil} name="cook 2" num />
      <Cook x={560} y={shelfY} role="sw" level={aL} name="cook 1" num />
      <Shelf x={160} y={shelfY} w={1600} />
      <Stations x={360} y={shelfY} sw={300} n={4} labels={['', '', '', '']} knob={knobs} />
      {S.on('w4', 14) ? <Plate x={lerp(560, 1560, p1)} y={shelfY + 4} /> : null}
      {S.on('w3', 14) ? <Plate x={lerp(1180, 1680, p2)} y={shelfY + 4} /> : null}
    </SvgL>
    <Illus x={B.x + 270} y={B.y} at={0} />
    {S.on('two') ? <Lab x={B.x + 280} y={B.y + 120} s={34} wt={800} c={K.sw} o={lin(S, 'two', 12)}>{`${L.plates} plated, board says ${L.right}`}</Lab> : null}
    {S.on('title') ? <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 104, color: C.text, letterSpacing: -1, opacity: ez(S, 'title', 18), transform: `translateY(${(1 - ez(S, 'title', 18)) * -30}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.7)'}}>Lock to the Ceiling</div> : null}
  </>;
};
