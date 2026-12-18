// Chapter 3, the table and the choice: S0305 the kitchen-table grid; S0306 the cam drum;
// S0307 margin notes; S0308 five doorways, one room.
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, MONO, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {D, MAIN, AMBER, LIGHT, FAULT} from '../palette';
import {V, St, LST, nextOf} from '../values';
import {SvgL, Lab, Head, Code, Stoplight, Tag, ez, lin, win, pulse, lerp, clamp01, steps, easeIO, KK} from '../motifs';
import {useUid, Glow} from '../town';
import {Chip, B} from './a';

const INKC: Record<string, string> = {Red: '#c93f37', Yellow: '#b98a05', Green: '#23804b'};
const HEADS = ['light', ...V.events];
/** Squared paper: the state table, its headings and cells written in by hand. cells 0..12 in reading order. */
const Paper: React.FC<{w: number; h: number; gridO?: number}> = ({w, h, gridO = 1}) => <g>
  <rect x={0} y={0} width={w} height={h} fill={D.paper} />
  <g opacity={gridO} stroke="#b9cbd8" strokeWidth={2}>{Array.from({length: Math.floor(w / 44)}, (_, i) => <line key={'v' + i} x1={(i + 1) * 44} x2={(i + 1) * 44} y1={0} y2={h} />)}{Array.from({length: Math.floor(h / 44)}, (_, i) => <line key={'h' + i} y1={(i + 1) * 44} y2={(i + 1) * 44} x1={0} x2={w} />)}</g>
</g>;
const PW = 1440, PH = 740, C0 = 250, CW = (PW - C0 - 30) / 4, R0 = 130, RH = (PH - R0 - 30) / 3;
const cellX = (j: number) => C0 + j * CW, cellY = (i: number) => R0 + i * RH;
const TableSheet: React.FC<{rows: number; cols: number; n: number; blank?: boolean; fs?: number; lit?: number}> = ({rows, cols, n, blank, fs = 46, lit = 0}) => {
  const id = useUid();
  return <g>
    <defs><clipPath id={id}><rect x={0} y={0} width={PW} height={PH} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <path d={`M 24 ${R0} H ${PW - 24} M ${C0} 24 V ${PH - 24} ${[1, 2].map(i => `M 24 ${R0 + i * RH} H ${PW - 24}`).join(' ')} ${[1, 2, 3].map(j => `M ${C0 + j * CW} 24 V ${PH - 24}`).join(' ')}`} stroke="#3a4256" strokeWidth={5} strokeLinecap="round" fill="none" />
      {V.states.map((s, i) => { const p = clamp01(rows * 3 - i); return p > 0 ? <g key={s}><circle cx={44} cy={cellY(i) + RH / 2} r={17} fill={LIGHT[s]} opacity={p} /><text x={76} y={cellY(i) + RH / 2 + 17} fontFamily={FONT} fontWeight={800} fontSize={fs} fill="#2a2f3d" opacity={p}>{s}</text></g> : null; })}
      {HEADS.map((e, j) => { const p = clamp01(cols * 4 - j); return p > 0 ? <text key={e} x={cellX(j) + CW / 2} y={92} textAnchor="middle" fontFamily={j ? MONO : FONT} fontWeight={800} fontSize={fs - 2} fill="#2a2f3d" opacity={p}>{e}</text> : null; })}
      {V.states.map((s, i) => HEADS.map((e, j) => {
        const k = i * 4 + j, to = j === 0 ? s : V.cells[i][j - 1], p = clamp01(n - k);
        if (p <= 0 || (blank && i === 1 && j === 1)) return null;
        const ch = j > 0 && to !== s;
        return <g key={k} opacity={p}><rect x={cellX(j) + 8} y={cellY(i) + 8} width={CW - 16} height={RH - 16} rx={10} fill={LIGHT[to]} opacity={j === 0 ? 0.55 : ch ? 0.5 + 0.2 * lit : 0.16} /><text x={cellX(j) + CW / 2} y={cellY(i) + RH / 2 + 17} textAnchor="middle" fontFamily={FONT} fontWeight={ch ? 800 : 600} fontSize={fs} fill={j === 0 || ch ? '#1c2130' : INKC[to]}>{j === 0 ? to.toLowerCase() : to}</text></g>;
      }))}
    </g>
  </g>;
};

// ================================================================ S0305 The kitchen-table grid
export const S0305: React.FC = () => {
  const S = useS();
  const px = 240, py = 222;
  const rows = S.on('row') ? S.lin('row', 18) : 0, cols = S.on('col') ? S.lin('col', 20) : 0;
  const n = S.on('fill') ? Math.min(12, (S.f - S.at('fill')) / 4.2) : 0;
  const filled = S.on('gap', 52);
  const draught = win(S, 'gap', 'gap', 10, -10, 44);
  const lift = draught * (0.75 + 0.25 * Math.sin(S.f * 0.5));
  const toys = ez(S, 'toys', 26) * (1 - ez(S, 'press', 20, 44));
  const bxX = px + cellX(1) + CW / 2, bxY = py + cellY(1) + RH / 2;
  const N = 30, cw = (PW - 170) / N;
  const down = S.on('press') ? clamp01(1 - Math.abs((S.f - S.at('press', 12)) / 12)) : 0;
  return <>
    <SvgL>
      <rect x={-80} y={196} width={2080} height={960} fill="#6a4730" />{[0, 1, 2, 3, 4, 5].map(i => <g key={i}><path d={`M -80 ${200 + i * 150} H 2000`} stroke="#573924" strokeWidth={6} /><path d={`M -80 ${260 + i * 150} Q 600 ${244 + i * 150} 1200 ${264 + i * 150} T 2000 ${256 + i * 150}`} stroke="#5f3f29" strokeWidth={4} fill="none" /></g>)}<rect x={-80} y={190} width={2080} height={12} fill="#94663f" />
      <Glow x={960} y={560} r={1000} a={0.16} />
      <rect x={px + 10} y={py + 16} width={PW} height={PH} fill="#00000050" />
      <g transform={`translate(${px},${py})`}>
        <Paper w={PW} h={PH} />
        <g opacity={1 - toys}><TableSheet rows={rows} cols={cols} n={n} blank={!filled} lit={S.on('look') ? 1 : 0} /></g>
        {filled && !S.on('toys') ? <rect x={cellX(1) + 8} y={cellY(1) + 8} width={CW - 16} height={RH - 16} rx={10} fill="none" stroke={AMBER} strokeWidth={8} opacity={1 - lin(S, 'gap', 24, 60)} /> : null}
        {/* thirty buttons, thirty columns */}
        {toys > 0 ? <g opacity={toys}>
          {Array.from({length: N + 1}, (_, k) => <line key={k} x1={140 + k * cw} x2={140 + k * cw} y1={24} y2={PH - 24} stroke="#3a4256" strokeWidth={3} />)}
          {[0, 1, 2].map(i => <path key={i} d={`M 24 ${R0 + i * RH} H ${PW - 24}`} stroke="#3a4256" strokeWidth={4} />)}
          {V.states.map((s, i) => <circle key={s} cx={80} cy={cellY(i) + RH / 2} r={22} fill={['#8fa6ab', '#b98a3a', '#8a6fa8'][i]} />)}
          {Array.from({length: N}, (_, k) => { const last = k === N - 1, dy = last ? 12 * down : 0; return <g key={k}><ellipse cx={140 + (k + 0.5) * cw} cy={86} rx={17} ry={12} fill="#2a2f3d" /><ellipse cx={140 + (k + 0.5) * cw} cy={72 + dy} rx={16} ry={12} fill={last ? FAULT : ['#4f86a6', '#b98a3a', '#8a6fa8', '#8fa6ab'][k % 4]} /><rect x={140 + (k + 0.5) * cw - 16} y={72 + dy} width={32} height={Math.max(0, 12 - dy)} fill={last ? '#b3455f' : '#3a4256'} /></g>; })}
          {[0, 1, 2].map(i => Array.from({length: N}, (_, k) => <rect key={i + '-' + k} x={140 + k * cw + 7} y={cellY(i) + 14} width={cw - 14} height={RH - 28} rx={5} fill={k === N - 1 && S.on('press') ? FAULT : ['#8fa6ab', '#b98a3a', '#8a6fa8'][Math.floor(rnd('t' + i + k) * 3)]} opacity={k === N - 1 ? 0.75 : 0.4} />))}
        </g> : null}
      </g>
      {/* the draught: air through the empty cell lifts the corner of the sheet */}
      {draught > 0 ? <g>
        <g stroke="#5f86a3" strokeWidth={10} fill="none" strokeLinecap="round" opacity={draught}>{[0, 1, 2].map(i => { const q = ((S.f * 0.035 + i * 0.33) % 1); return <path key={i} d={`M ${bxX - 60 + i * 20} ${bxY - 30 + i * 34} q 90 ${-30 + i * 8} 170 0 t 190 8 q 90 12 92 -34 q -6 -36 -46 -22`} strokeDasharray="150 620" strokeDashoffset={-q * 620} />; })}</g>
        <rect x={px + cellX(1) + 8} y={py + cellY(1) + 8} width={CW - 16} height={RH - 16} rx={10} fill="none" stroke={FAULT} strokeWidth={7} strokeDasharray="16 10" opacity={draught} />
        <path d={`M ${px + PW - 240 * lift} ${py + PH + 2} L ${px + PW + 2} ${py + PH + 2} L ${px + PW + 2} ${py + PH - 200 * lift} Z`} fill="#533723" />
        <path d={`M ${px + PW - 240 * lift} ${py + PH} Q ${px + PW - 150 * lift} ${py + PH - 130 * lift} ${px + PW - 110 * lift} ${py + PH - 190 * lift} Q ${px + PW - 40 * lift} ${py + PH - 170 * lift} ${px + PW} ${py + PH - 200 * lift} Z`} fill="#d8cfb4" stroke="#b5a581" strokeWidth={3} />
      </g> : null}
    </SvgL>
    <Head>Five: make it a table</Head>
    {toys > 0.5 ? <Chip right x={1820} y={110} c={C.dim} o={toys} t="a toy with thirty buttons" /> : null}
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0306 The cam drum
const R = 200, DW = Math.round(2 * Math.PI * R), DL = 1000;   // circumference and length of the drum, in px
const CVY = 40;                                                 // the effect's canvas runs from y = 40 to 1040
/** The sheet as it lies round the drum: rows along the circumference, columns along the length (screen axes). */
const DrumSkin: React.FC<{from: number; other?: number}> = ({from, other = 0}) => {
  const rowH = DW / 3, lab = 170, cw = (DL - lab) / 3;
  const ALT = ['#8fb0de', '#e6dcc0', '#b98a5a'], altT = [[1, 0, 0], [1, 2, 1], [2, 2, 0]];
  const sheet = (alt: boolean) => <g>
    <rect x={14} y={0} width={DL - 28} height={DW} fill={alt ? '#dfe7ee' : D.paper} />
    {[0, 1, 2].map(i => <g key={i}>
      <rect x={14} y={i * rowH} width={DL - 28} height={5} fill="#3a4256" />
      <circle cx={92} cy={(i + 0.5) * rowH} r={44} fill={alt ? ALT[i] : LIGHT[V.states[i]]} stroke="#2a2f3d" strokeWidth={5} />
      {[0, 1, 2].map(j => { const c = alt ? ALT[altT[i][j]] : LIGHT[V.cells[i][j]], cx = lab + (j + 0.5) * cw, cy = (i + 0.5) * rowH; return <g key={j}>
        <rect x={lab + j * cw} y={i * rowH} width={5} height={rowH} fill="#3a4256" />
        <ellipse cx={cx + 14} cy={cy + 24} rx={62} ry={58} fill="#000" opacity={0.28} /><circle cx={cx} cy={cy + 8} r={58} fill="#2a2f3d" /><circle cx={cx} cy={cy} r={58} fill={c} stroke="#2a2f3d" strokeWidth={5} /><circle cx={cx - 8} cy={cy - 10} r={38} fill="#fff" opacity={0.28} />
      </g>; })}
    </g>)}
  </g>;
  return <div style={{position: 'absolute', left: 0, top: 0, width: DW, height: DL}}>
    <svg width={DW} height={DL} viewBox={`0 0 ${DW} ${DL}`} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`matrix(0 -1 1 0 0 ${DL})`}>
        <rect x={0} y={0} width={DL} height={DW} fill="#5b6579" />{Array.from({length: 24}, (_, k) => <rect key={k} x={0} y={k * DW / 24} width={DL} height={DW / 48} fill="#667189" />)}
        <svg x={0} y={from * DW} width={DL} height={(1 - from) * DW} viewBox={`0 ${from * DW} ${DL} ${(1 - from) * DW}`}>
          <g transform={`translate(${other * DL},0)`}>{other < 1 ? sheet(false) : null}{other > 0 ? <g transform={`translate(${-DL},0)`}>{sheet(true)}</g> : null}</g>
        </svg>
        <rect x={0} y={0} width={14} height={DW} fill="#39434f" /><rect x={DL - 14} y={0} width={14} height={DW} fill="#39434f" />
      </g>
    </svg>
  </div>;
};
export const S0306: React.FC = () => {
  const S = useS();
  const cx = 820, cy = 620;
  const wind = S.on('engine') ? easeIO(S.lin('engine', 44)) : 0;
  const drumOn = S.on('engine') && !S.on('dozens', 12);
  const [e1, e2] = V.drum_run;
  const rowU = (s: St) => (V.states.indexOf(s) + 0.5) / 3;
  // spin in turns: the front shows u = 0.5 + spin
  const wound = 0.75 - wind;
  let spin = wound;
  const go1 = S.on('row') ? easeIO(S.lin('row', 26)) : 0;
  spin = lerp(spin, rowU(e1[0]) - 0.5, go1);
  const turn1 = S.on('does', 12) ? easeIO(S.lin('does', 20, 12)) : 0;
  spin = lerp(spin, rowU(e1[2]) - 0.5, turn1);
  const turn2 = S.on('does', 78) ? easeIO(S.lin('does', 20, 78)) : 0;
  spin = lerp(spin, rowU(e2[2]) - 0.5, turn2);
  const press1 = S.on('col') ? clamp01(S.lin('col', 10) - S.lin('does', 10, 14)) : 0;
  const press2 = S.on('does', 52) ? clamp01(S.lin('does', 10, 52) - S.lin('does', 10, 84)) : 0;
  const lit: St = S.on('does', 78) ? e2[2] : S.on('does', 6) ? e1[2] : e1[0];
  const other = S.on('next') ? easeIO(S.lin('next', 34)) : 0;
  const code = LST('S3.6');
  const codeO = 1 - lin(S, 'engine', 5) + lin(S, 'dozens', 12, 8);
  const left = cx - DL / 2, lab = 170, cw = (DL - lab) / 3;
  const top = cy - R;
  const late = S.on('dozens');
  const rest = (1 - wind);
  return <>
    <Head>The table becomes the program</Head>
    {drumOn ? <Fx x={cx - DW / 2} y={CVY} w={DW} h={DL} effects={[cylinder({radius: R, rotation: spin * 360, rotationX: 0, rotationY: 0, rotationZ: 90, position: [0.5, (cy - CVY) / DL], render: 'front', shading: 0.45})]}>
      <DrumSkin from={rest} other={other} />
    </Fx> : null}
    <SvgL>
      {drumOn ? <g opacity={S.lin('engine', 10) * (1 - lin(S, 'dozens', 12))}>
        {/* the sheet still lying behind the drum, foreshortened, being drawn on */}
        {rest > 0.01 ? <g transform={`translate(${left},${top - DW * rest * 0.2}) scale(1,0.2)`}><rect x={14} y={0} width={DL - 28} height={DW * rest} fill={D.paper} />{[0, 1, 2].map(i => i / 3 < rest ? <g key={i}><rect x={14} y={i * DW / 3} width={DL - 28} height={14} fill="#3a4256" />{[0, 1, 2].map(j => (i + 0.5) / 3 < rest ? <circle key={j} cx={lab + (j + 0.5) * cw} cy={(i + 0.5) * DW / 3} r={58} fill={LIGHT[V.cells[i][j]]} /> : null)}{(i + 0.5) / 3 < rest ? <circle cx={92} cy={(i + 0.5) * DW / 3} r={44} fill={LIGHT[V.states[i]]} /> : null}</g> : null)}</g> : null}
        {/* axle and stands */}
        {[-1, 1].map(d => <g key={d} transform={`translate(${cx + d * (DL / 2 + 22)},${cy})`}><rect x={-22} y={-R - 6} width={44} height={2 * R + 12} rx={18} fill="#39434f" stroke="#1c2335" strokeWidth={5} /><circle r={30} fill="#aab6d2" stroke="#1c2335" strokeWidth={5} /><rect x={-5} y={-22} width={10} height={44} fill="#1c2335" transform={`rotate(${-spin * 360})`} /><path d={`M -30 ${R + 6} L -46 ${R + 160} H 46 L 30 ${R + 6} Z`} fill="#5d3b24" stroke="#33281f" strokeWidth={4} /></g>)}
        <rect x={left - 80} y={968} width={DL + 160} height={30} rx={8} fill="#5d3b24" />
        {/* the current row is the one at the front */}
        {S.on('row') ? <g opacity={ez(S, 'row', 12)}><rect x={left - 4} y={cy - 132} width={DL + 8} height={264} rx={18} fill="none" stroke={AMBER} strokeWidth={6} /><text x={left - 62} y={cy - R - 26} textAnchor="start" fontFamily={FONT} fontWeight={700} fontSize={28} fill={AMBER}>current row</text></g> : null}
        {/* three levers, one per event */}
        {V.events.map((e, j) => { const x = left + lab + (j + 0.5) * cw, p = j === V.events.indexOf(e1[1]) ? press1 : j === V.events.indexOf(e2[1]) ? press2 : 0; return <g key={e} opacity={ez(S, 'engine', 14, 30 + j * 4)}>
          <path d={`M ${x} 966 L ${x} ${lerp(850, 700, p)}`} stroke="#1c2335" strokeWidth={30} strokeLinecap="round" /><path d={`M ${x} 966 L ${x} ${lerp(850, 700, p)}`} stroke={p > 0.3 ? AMBER : '#aab6d2'} strokeWidth={20} strokeLinecap="round" /><circle cx={x} cy={lerp(850, 690, p)} r={25} fill={p > 0.3 ? AMBER : '#cdd6e8'} stroke="#1c2335" strokeWidth={5} />
          <rect x={x - 92} y={902} width={184} height={52} rx={12} fill={p > 0.3 ? AMBER : '#18213a'} stroke={AMBER} strokeWidth={3} /><text x={x} y={938} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={p > 0.3 ? '#141a2a' : C.text}>{e}</text></g>; })}
        {S.on('engine', 24) ? <g opacity={lin(S, 'engine', 12, 24) * (1 - other)}><Stoplight x={1650} y={360} s={1.28} lit={lit} /></g> : null}
      </g> : null}
    </SvgL>
    {codeO > 0 ? <Code x={100} y={late ? 210 : 300} w={1720} rows={6} s={late ? 33 : 36} code={code} o={codeO} hl={late ? [] : [{at: 'data', a: 2, b: 4, c: AMBER}]} /> : null}
    {late ? <SheetToCode /> : null}
    <Illus x={1660} y={968} at="engine" />
  </>;
};
/** A spreadsheet, a short script, and the rows it writes. */
const SheetToCode: React.FC = () => {
  const S = useS();
  const p = ez(S, 'dozens', 16, 10), q = S.on('sheet') ? S.lin('sheet', 70) : 0;
  const rows = 9, cols = 5;
  return <SvgL style={{opacity: p}}>
    <g transform="translate(100,610)"><rect x={0} y={0} width={620} height={380} rx={12} fill="#f4f7fa" /><rect x={0} y={0} width={620} height={44} rx={12} fill="#3f7d8a" />{Array.from({length: rows}, (_, r) => Array.from({length: cols}, (_, c) => <rect key={r + '-' + c} x={14 + c * 120} y={56 + r * 35} width={112} height={28} rx={4} fill={c === 0 ? '#c9d4de' : LIGHT[V.states[Math.floor(rnd('sc' + r + c) * 3)]]} opacity={c === 0 ? 1 : 0.55} />))}{q > 0 && q < 1 ? <rect x={8} y={52 + Math.floor(q * rows) * 35} width={604} height={36} rx={6} fill="none" stroke={AMBER} strokeWidth={6} /> : null}<text x={20} y={33} fontFamily={FONT} fontWeight={800} fontSize={28} fill="#fff">spreadsheet</text></g>
    <g opacity={ez(S, 'sheet', 12)}><path d="M 744 800 H 860" stroke={AMBER} strokeWidth={8} strokeLinecap="round" /><polygon points="18,0 -14,-17 -14,17" fill={AMBER} transform="translate(872,800)" />
      <rect x={900} y={720} width={240} height={160} rx={16} fill="#18213a" stroke={AMBER} strokeWidth={5} /><text x={1020} y={790} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.text}>a short</text><text x={1020} y={834} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.text}>script</text>
      <path d="M 1164 800 H 1226" stroke={AMBER} strokeWidth={8} strokeLinecap="round" /><polygon points="18,0 -14,-17 -14,17" fill={AMBER} transform="translate(1238,800)" /></g>
    <g transform="translate(1270,610)"><rect x={0} y={0} width={550} height={340} rx={12} fill="#131b30" stroke={C.line} strokeWidth={3} />{Array.from({length: rows}, (_, r) => r < q * rows ? <g key={r} transform={`translate(24,${30 + r * 34})`}><text x={0} y={22} fontFamily={MONO} fontSize={26} fontWeight={700} fill="#8f9bb6">{'{'}</text>{Array.from({length: cols - 1}, (_, c) => <rect key={c} x={34 + c * 112} y={4} width={96} height={18} rx={5} fill={LIGHT[V.states[Math.floor(rnd('sc' + r + (c + 1)) * 3)]]} opacity={0.6} />)}<text x={486} y={22} fontFamily={MONO} fontSize={26} fontWeight={700} fill="#8f9bb6">{'},'}</text></g> : null)}</g>
  </SvgL>;
};

// ================================================================ S0307 Margin notes
const NCW = 336, NC0 = 190, NRH = 208, NR0 = 92;
export const S0307: React.FC = () => {
  const S = useS();
  const px = 110, py = 220, W = NC0 + 3 * NCW + 20, H = NR0 + 3 * NRH + 16;
  const cue: [KK, number][] = [['kept', -14], ['tmo', 14], ['tmo', 58]];
  const lit: St = S.on('red') ? V.kept[1] : V.kept[0];
  const hide = S.on('kept') ? S.ease('kept', 18) : 0, out = S.on('red', 22) ? S.ease('red', 20, 22) : 0;
  const yel = {x: px + NC0, y: py + NR0 + NRH};
  const tIn = ez(S, 'go', 18);
  const gx = lerp(lerp(1900, yel.x + NCW - 60, tIn), yel.x + NCW - 190, hide), gy = lerp(yel.y - 70, yel.y + NRH - 44, hide);
  const back = ez(S, 'doc', 20);
  return <>
    <SvgL>
      {/* the drum, resting in the background */}
      <g opacity={0.3 + 0.35 * back} transform="translate(-110,0)"><rect x={880} y={640} width={760} height={300} rx={26} fill="#5b6579" />{[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={880} y={664 + i * 44} width={760} height={10} fill="#6f7b94" />)}{[0, 1, 2].map(i => [0, 1, 2, 3].map(j => <circle key={i + '-' + j} cx={990 + j * 190} cy={700 + i * 92} r={28} fill="#8793ad" stroke="#39434f" strokeWidth={5} />))}<rect x={852} y={628} width={36} height={324} rx={14} fill="#39434f" /><rect x={1632} y={628} width={36} height={324} rx={14} fill="#39434f" /><path d="M 1650 940 L 1636 1030 H 1690 Z" fill="#5d3b24" /></g>
      <g transform={`rotate(${0.6 * Math.sin(back * 3)} ${px + W / 2} ${py})`}>
        <rect x={px + 12} y={py + 16} width={W} height={H} fill="#00000060" />
        <g transform={`translate(${px},${py})`}><Paper w={W} h={H} />
          <path d={`M 14 ${NR0} H ${W - 14} M ${NC0} 14 V ${H - 14} ${[1, 2].map(i => `M 14 ${NR0 + i * NRH} H ${W - 14}`).join(' ')} ${[1, 2].map(j => `M ${NC0 + j * NCW} 14 V ${H - 14}`).join(' ')}`} stroke="#3a4256" strokeWidth={5} fill="none" />
          {V.states.map((s, i) => <text key={s} x={22} y={NR0 + (i + 0.5) * NRH + 14} fontFamily={FONT} fontWeight={800} fontSize={34} fill={INKC[s]}>{s}</text>)}
          {V.events.map((e, j) => <text key={e} x={NC0 + (j + 0.5) * NCW} y={64} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#2a2f3d">{e}</text>)}
          {V.cells.map((r, i) => r.map((to, j) => { const ch = to !== V.states[i]; return <g key={i + '-' + j}><rect x={NC0 + j * NCW + 10} y={NR0 + i * NRH + 10} width={NCW - 20} height={NRH - 20} rx={10} fill={LIGHT[to]} opacity={ch ? 0.6 : 0.16} /><text x={NC0 + (j + 0.5) * NCW} y={NR0 + (i + 0.5) * NRH + 14} textAnchor="middle" fontFamily={FONT} fontWeight={ch ? 800 : 600} fontSize={42} fill={ch ? '#1c2130' : INKC[to]}>{to}</text></g>; }))}
        </g>
        {/* the go tag, kept behind the yellow cell */}
        {S.on('go') && !S.on('red', 22) ? <Tag x={gx} y={gy} t="go" s={40} rot={lerp(-8, 2, hide)} /> : null}
        {V.richer.map((r, k) => {
          const i = V.states.indexOf(r.cell[0]), j = V.events.indexOf(r.cell[1]);
          const p = S.on(...cue[k]) ? easeIO(S.lin(cue[k][0], 20, cue[k][1])) : 0;
          if (p <= 0) return null;
          const x = px + NC0 + j * NCW + 10, y = py + NR0 + i * NRH + 10, w = NCW - 20, h = NRH - 20;
          const ws = r.note.split(' '); const lines: string[] = ['']; ws.forEach(q => { const l = lines[lines.length - 1]; if ((l + ' ' + q).length > 17) lines.push(q); else lines[lines.length - 1] = (l + ' ' + q).trim(); });
          const to = V.cells[i][j], c = Math.cos(p * Math.PI * 0.53);
          return <g key={k}>
            <rect x={x} y={y} width={w} height={h} fill="#22304d" /><rect x={x} y={y} width={w} height={h} fill="none" stroke="#141a2a" strokeWidth={6} />
            {lines.map((l, m) => <text key={m} x={x + w / 2 + 14} y={y + h / 2 + 12 + (m - (lines.length - 1) / 2) * 44} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#f4ead4" opacity={clamp01(p * 2 - 0.6)}>{l}</text>)}
            <g transform={`translate(${x},${y})`}><path d={`M 0 0 L ${w * c} ${-26 * Math.sin(p * Math.PI * 0.53)} V ${h + 26 * Math.sin(p * Math.PI * 0.53)} L 0 ${h} Z`} fill={c > 0 ? D.paper : '#cfc5a8'} stroke="#8a744e" strokeWidth={4} opacity={c < 0 ? 0.96 : 1} />{c > 0.2 ? <text x={w * c / 2} y={h / 2 + 14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42 * Math.max(0.3, c)} fill={INKC[to]}>{to}</text> : null}</g>
          </g>;
        })}
        {out > 0 ? <Tag x={lerp(yel.x + NCW - 190, 1610, out)} y={lerp(yel.y + NRH - 44, 830, out)} t="go" s={40} rot={lerp(2, -4, out)} /> : null}
        {back > 0 ? <g transform={`translate(${px + W / 2},${lerp(60, py + 8, back)})`}><ellipse cx={10} cy={16} rx={20} ry={8} fill="#00000050" /><circle r={21} fill={FAULT} stroke="#8c3047" strokeWidth={4} /><circle cx={-6} cy={-7} r={7} fill="#fff" opacity={0.7} /></g> : null}
      </g>
      <Stoplight x={1706} y={240} s={1.25} lit={lit} />
    </SvgL>
    <Head>Richer tables</Head>
    <Illus x={100} y={984} at={0} />
  </>;
};

// ================================================================ S0308 Five doorways, one room
const WAYS: [string, string][] = [['state', 'state'], ['hidden', 'hidden'], ['event', 'event'], ['object', 'object'], ['table', 'table']];
const SIEVES: {cue: KK; t: string; left: number[]}[] = [{cue: 's1', t: 'least code', left: [0, 1, 4]}, {cue: 's2', t: 'least copying', left: [1, 4]}, {cue: 's3', t: 'easiest for someone else to read', left: [1]}];
const REPEATS = [[0, 2, 3], [3]];
export const S0308: React.FC = () => {
  const S = useS();
  const [s0, ev] = V.sieve_event;
  const res = WAYS.map(([k]) => V.ways[k][V.states.indexOf(s0)][V.events.indexOf(ev)]);
  const X = (i: number) => 320 + i * 320, aw = 220, top = 470, bot = 840;
  const inn = S.on('t0') ? easeIO(S.lin('t0', 70, 8)) : 0;
  const quick1 = win(S, 'test', 'last', 8), quick2 = ez(S, 'last', 8);
  const phase = quick2 > 0 ? 5 : quick1 > 0 ? 4 : S.on('s3', 14) ? 3 : S.on('s2', 14) ? 2 : S.on('s1', 14) ? 1 : 0;
  const alive = phase === 5 ? REPEATS[1] : phase === 4 ? (S.on('test', 22) ? [0] : REPEATS[0]) : phase === 3 ? SIEVES[2].left : phase === 2 ? SIEVES[1].left : phase === 1 ? SIEVES[0].left : [0, 1, 2, 3, 4];
  return <>
    <SvgL>
      <rect x={100} y={top - 96} width={1720} height={bot - top + 96} fill="#3a4560" stroke="#222b41" strokeWidth={6} />{Array.from({length: 60}, (_, k) => <rect key={k} x={110 + rnd('ar' + k) * 1650} y={top - 88 + rnd('as' + k) * 440} width={54} height={20} rx={3} fill={k % 2 ? '#46527199' : '#313b5499'} />)}
      <rect x={80} y={top - 116} width={1760} height={26} rx={6} fill="#55628a" />
      {/* the far side: one lamp per way, and the same one lights */}
      <rect x={100} y={300} width={1720} height={14} rx={6} fill="#55628a" />
      {WAYS.map(([k, t], i) => {
        const on = alive.includes(i), arrived = inn > 0.92 ? clamp01((inn - 0.92) / 0.08) : 0, one = alive.length === 1 && on && phase >= 3;
        const ty = lerp(960, 262, inn), hidden = ty < bot - 60 && ty > top - 120;
        return <g key={k}>
          <path d={`M ${X(i) - aw / 2} ${bot} V ${top + 90} A ${aw / 2} ${aw / 2 - 10} 0 0 1 ${X(i) + aw / 2} ${top + 90} V ${bot} Z`} fill={one ? '#5a4520' : '#141b2e'} />
          {one ? <Glow x={X(i)} y={top + 200} r={190} a={0.9} /> : null}
          <path d={`M ${X(i) - aw / 2 - 12} ${bot} V ${top + 90} A ${aw / 2 + 12} ${aw / 2 + 2} 0 0 1 ${X(i) + aw / 2 + 12} ${top + 90} V ${bot}`} fill="none" stroke={one ? AMBER : on ? '#aab6d2' : '#55628a'} strokeWidth={22} /><path d={`M ${X(i) - 18} ${top - 36} h 36 l -7 40 h -22 Z`} fill={one ? AMBER : on ? '#cdd6e8' : '#6b789c'} />
          <g opacity={on ? 1 : 0.4}><rect x={X(i) - 84} y={top + 250} width={168} height={56} rx={10} fill="#0e1524" stroke={one ? AMBER : '#8793ad'} strokeWidth={3} /><text x={X(i)} y={top + 290} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={one ? AMBER : C.text}>{t}</text></g>
          <circle cx={X(i)} cy={258} r={42} fill="#10172a" stroke="#4a5675" strokeWidth={4} /><circle cx={X(i)} cy={258} r={35} fill={LIGHT[res[i]]} opacity={0.15 + 0.85 * arrived} />{arrived > 0 ? <circle cx={X(i)} cy={258} r={66} fill={LIGHT[res[i]]} opacity={0.2 * arrived} /> : null}
          {!hidden ? <g transform={`translate(${X(i)},${ty})`} opacity={1 - arrived}><circle r={30} fill="#fff" stroke={AMBER} strokeWidth={9} /></g> : null}
        </g>;
      })}
      {/* the sieves */}
      {SIEVES.map((q, k) => { const p = S.on(q.cue) ? S.sp(q.cue, 0, {damping: 13, stiffness: 150}) : 0, gone = phase >= 4 ? ez(S, 'test', 10) : 0; if (p <= 0 || gone >= 1) return null; const y = lerp(60, bot - 104 + 0 - k * 94, p);
        const was = k === 0 ? [0, 1, 2, 3, 4] : SIEVES[k - 1].left; return <g key={k} opacity={Math.min(1, p * 2) * (1 - gone)}>{was.filter(i => !q.left.includes(i)).map(i => <g key={i}><rect x={X(i) - 126} y={y} width={252} height={78} rx={10} fill="#8793ad" opacity={0.95} /><rect x={X(i) - 114} y={y + 12} width={228} height={54} fill="#26314a" />{Array.from({length: 11}, (_, m) => <line key={m} x1={X(i) - 108 + m * 21.6} x2={X(i) - 108 + m * 21.6} y1={y + 12} y2={y + 66} stroke="#aab6d2" strokeWidth={4} />)}{[0, 1].map(m => <line key={m} x1={X(i) - 114} x2={X(i) + 114} y1={y + 30 + m * 18} y2={y + 30 + m * 18} stroke="#aab6d2" strokeWidth={4} />)}<circle cx={X(i)} cy={y + 8} r={21} fill="#fff" stroke={AMBER} strokeWidth={7} /></g>)}</g>; })}
    </SvgL>
    <Head>Which one?</Head>
    {[[0, 's1'], [1, 's2'], [2, 's3']].map(([i, c]) => { const q = SIEVES[i as number]; const x = [100, 560, 1060][i as number]; return <div key={c as string} style={{position: 'absolute', left: x, top: 896, opacity: ez(S, c, 12), fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}><span style={{color: AMBER, fontWeight: 800}}>{(i as number) + 1}</span>{'  '}{q.t}</div>; })}
    <Chip right x={1820} y={104} c={C.dim} o={ez(S, 'test', 12)} t="states a test can call one at a time" />
    <Illus x={100} y={984} at={0} />
  </>;
};
