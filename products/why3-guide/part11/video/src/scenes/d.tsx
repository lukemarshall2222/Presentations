// Chapter 3: the session command.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, rgba, useS, rnd} from '../kit';
import {pageTurn} from '@remotion/effects/page-turn';
import {Fx, Illus, Code, GoalChip, W, Lb, lerp, clamp01, mix, MiniRings, RingIntro} from './_shared';
import type {Status} from '../series';
import {Disk} from './c';
import {HELLO, STATS} from '../model';

// ---------------------------------------------------------------- S0301 Five subcommands
type Bl = {k: string; px: number; py: number; a: number; c: string; lx: number; ly: number; al: 'left' | 'right' | 'center'; sub: string};
const BLADES: Bl[] = [
  {k: 'info', px: 720, py: 800, a: 162, c: '#c6d0e4', lx: 90, ly: 655, al: 'right', sub: 'read only'},
  {k: 'latex', px: 740, py: 785, a: 122, c: '#c6d0e4', lx: 210, ly: 455, al: 'right', sub: 'read only'},
  {k: 'html', px: 960, py: 780, a: 90, c: '#c6d0e4', lx: 800, ly: 362, al: 'center', sub: 'read only'},
  {k: 'update', px: 1180, py: 785, a: 58, c: W.unknown, lx: 1385, ly: 455, al: 'left', sub: 'modifies the session'},
  {k: 'create', px: 1200, py: 800, a: 18, c: W.proved, lx: 1535, ly: 640, al: 'left', sub: 'a new session, from source files · -o <dir>'},
];
export const S0301: React.FC = () => {
  const S = useS();
  return (
    <>
      <RingIntro />
      <H color={W.proved} at="cmd">Five subcommands</H>
      <In at="cmd" d={6} x={100} y={236}><Code code={`$ why3 session <subcommand> [options] <session directories>`} lang="shell" size={34} /></In>
      {S.on('cmd', 6) ? (
        <Svg>
          <g opacity={S.lin('cmd', 14, 6)} transform="translate(0 45)">
            {BLADES.map(b => {
              const p = S.sp(b.k, 0, {damping: 12, stiffness: 90});
              const open = S.on(b.k) ? p : 0;
              const left = b.a > 90;
              const ang = lerp(left ? 0 : 180, b.a, open);      // folded along the handle -> open
              return (
                <g key={b.k} transform={`translate(${b.px} ${b.py}) rotate(${-ang})`}>
                  <path d={left ? 'M0,-24 L270,-24 Q330,-20 345,20 L345,24 L0,24 Z' : 'M0,24 L270,24 Q330,20 345,-20 L345,-24 L0,-24 Z'} fill={b.c} stroke="#5d6884" strokeWidth={4} strokeLinejoin="round" />
                  <path d={left ? 'M30,10 L320,10' : 'M30,-10 L320,-10'} stroke="#ffffff" strokeOpacity={0.5} strokeWidth={4} />
                </g>
              );
            })}
            <rect x={650} y={766} width={620} height={130} rx={65} fill="#8c2f33" stroke="#5b1a1e" strokeWidth={6} />
            <rect x={690} y={786} width={540} height={18} rx={9} fill="#ffffff" opacity={0.18} />
            {[[720, 830], [960, 830], [1200, 830]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={15} fill="#d8c08a" stroke="#7a6230" strokeWidth={4} /><line x1={x - 8} y1={y} x2={x + 8} y2={y} stroke="#7a6230" strokeWidth={3} /></g>)}
          </g>
        </Svg>
      ) : null}
      {BLADES.map(b => (
        <In key={b.k} at={b.k} d={8} x={b.lx} y={b.ly + (b.k === 'html' ? 0 : 45)} w={b.al === 'center' ? 320 : 290} from="fade">
          <div style={{textAlign: b.al, color: C.text}}>
            <div style={{fontFamily: MONO, fontSize: 42, fontWeight: 700, color: b.c, lineHeight: 1.1}}>{b.k}</div>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.slate, lineHeight: 1.25}}>{b.sub}</div>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0302 Info and statistics
const OUT = `== Number of root goals ==
  total: 3  proved: 2
== Number of sub goals ==
  total: 2  proved: 1
...
  Alt-Ergo 2.1.0   :     5     3   0.00   0.00   0.00
  Coq 8.11.2       :     1     0   0.00   0.00   0.00`;
// the printed example must agree with the recomputed statistics
if (!OUT.includes(`total: ${STATS.root.total}  proved: ${STATS.root.proved}`) || !OUT.includes(`total: ${STATS.sub.total}  proved: ${STATS.sub.proved}`)
  || !OUT.includes(`Alt-Ergo 2.1.0   :     ${STATS.alt.n}     ${STATS.alt.ok}`) || !OUT.includes(`Coq 8.11.2       :     ${STATS.coq.n}     ${STATS.coq.ok}`)) throw new Error('S0302: statistics');
const TABS5: [string, string][] = [['--provers', 'prov'], ['--edited-files', 'edited'], ['--session-stats', 'stats'], ['--provers-stats', 'pstats'], ['--graph', 'graph']];
const TABLETS = [{n: 'G1', ok: true, root: 0, pr: 0}, {n: 'G2', ok: false, root: 1, pr: -1}, {n: 'G3', ok: true, root: 2, pr: 1}, {n: 'G2.0', ok: false, sub: 0, pr: -1}, {n: 'G2.1', ok: true, sub: 1, pr: 0}] as {n: string; ok: boolean; root?: number; sub?: number; pr: number}[];
const Plot: React.FC<{x: number; kind: 'all' | 'hist' | 'scatter'; p: number}> = ({x, kind, p}) => (
  <g transform={`translate(${x} 350)`} opacity={Math.min(1, p * 2)}>
    <rect x={0} y={0} width={540} height={380} rx={16} fill={W.code} stroke={W.codeEdge} strokeWidth={3} />
    <path d="M50,30 L50,330 L510,330" fill="none" stroke={C.slate} strokeWidth={4} />
    {kind === 'all' ? <>
      <path d="M50,330 C260,322 400,290 500,120" fill="none" stroke={C.blue} strokeWidth={6} strokeDasharray="620 620" strokeDashoffset={620 * (1 - p)} /><path d="M50,330 C180,322 300,270 380,60" fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="620 620" strokeDashoffset={620 * (1 - p)} />
    </> : kind === 'hist' ? Array.from({length: 11}, (_, i) => { const h = (20 + 24 * i + (i > 7 ? 14 * (i - 7) : 0)) * p; return <rect key={i} x={66 + i * 40} y={328 - h} width={30} height={h} fill={i < 5 ? C.blue : C.amber} />; })
      : <>
        <line x1={50} y1={330} x2={350} y2={30} stroke={C.dim} strokeWidth={4} strokeDasharray="10 8" />
        {Array.from({length: 22}, (_, i) => { const a = 40 + rnd('sx' + i) * 250, b = a + (rnd('sy' + i) - 0.45) * 170; return <circle key={i} cx={50 + a} cy={330 - Math.max(12, Math.min(290, b))} r={9 * p} fill={b > a ? C.blue : C.amber} />; })}
      </>}
  </g>
);
export const S0302: React.FC = () => {
  const S = useS();
  const root = S.ease('root', 34), fallR = S.ease('root', 20, 34), sub = S.ease('sub', 30), fallS = S.ease('sub', 20, 32), dish = S.ease('g20', 22);
  const phB = S.on('stats') ? S.lin('stats', 10, 8) * (1 - S.lin('graph', 8)) : 0;
  const shown = S.on('pstats') ? 1 : S.on('sub') ? 4 / 7 : S.on('root') ? 2 / 7 : 0;
  const os = 25, ocw = os * 0.6, ox = 990, oy = 350;
  return (
    <>
      <H color={W.proved}>Info and statistics</H>
      <MiniRings />
      {TABS5.map(([t, k], i) => {
        const cur = TABS5.reduce((a, q, j) => (S.on(q[1]) ? j : a), -1) === i;
        return <In key={t} at={k} x={[100, 305, 590, 890, 1190][i]} y={240} from="pop"><div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, borderRadius: 10, padding: '8px 16px', color: cur ? C.bg : C.slate, background: cur ? C.gold : '#141b33', border: `2px solid ${cur ? C.gold : C.line}`}}>{t}</div></In>;
      })}
      <Lb at="prov" d={6} out="edited" x={100} y={340} s={34} c={C.text} wt={600}>the provers this session uses</Lb>
      <In at="edited" d={6} out="stats" x={100} y={350}>
        <Code code={`$ why3 session info --edited-files --print0 my_proofs | xargs -0 git add`} lang="shell" size={34} title="" tag="example" />
      </In>
      {S.on('edited', 60) && !S.on('stats', 8) ? <div style={{position: 'absolute', left: 100 + 28 + 54 * 34 * 0.6 - 6, top: 350 + 20 + 39 - 2, width: 34, height: 50, borderRadius: 8, border: `3px solid ${W.proved}`, background: rgba(W.proved, 0.2), opacity: S.lin('edited', 10, 60)}} /> : null}
      <Lb at="edited" d={40} out="stats" x={100} y={510} s={32} c={W.proved} wt={600}><span style={{fontFamily: MONO}}>\0</span> separators: safe for names with spaces</Lb>
      <Lb at="edited" d={8} out="stats" x={100} y={565} s={30} c={C.slate} wt={500}>the proof scripts you edited, ready for another command</Lb>
      {/* the pill-counting tray */}
      {phB > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: phB, color: C.text}}>
          <Svg>
            <rect x={100} y={350} width={850} height={560} rx={34} fill="#2a3763" stroke="#4b5c94" strokeWidth={6} />
            {[[470, 'root'], [620, 'sub']].map(([y]) => <rect key={y} x={370} y={y as number} width={320} height={110} rx={20} fill="#18213f" />)}
            {[470, 620].map(y => <rect key={y} x={720} y={y} width={210} height={110} rx={20} fill={rgba(W.proved, 0.18)} stroke={rgba(W.proved, 0.7)} strokeWidth={3} />)}
            <ellipse cx={560} cy={830} rx={110} ry={52} fill="#18213f" stroke={W.unknown} strokeWidth={4} opacity={S.lin('g20', 10)} />
            {/* the spatula */}
            {S.on('root') && !S.on('g20') ? (() => {
              const p = S.on('sub') ? sub : root, y = S.on('sub') ? 675 : 525;
              return p < 1 ? <g transform={`translate(${lerp(150, 400, p)} ${lerp(410, y, p)})`}><rect x={-12} y={-48} width={18} height={96} rx={6} fill="#dfe5f5" /><rect x={-130} y={-8} width={120} height={16} rx={8} fill="#dfe5f5" /></g> : null;
            })() : null}
          </Svg>
          {TABLETS.map((t, i) => {
            const hx = 190 + i * 150, hy = 410;
            const m = t.root !== undefined ? root : sub, f = t.root !== undefined ? fallR : fallS;
            const ry = t.root !== undefined ? 525 : 675;
            const slot = t.root !== undefined ? 432 + t.root * 98 : 470 + t.sub! * 110;
            let x = lerp(hx, slot, m), y = lerp(hy, ry, m);
            if (t.pr >= 0) x = lerp(x, (t.root !== undefined ? 775 : 825) + t.pr * 100, f);
            if (t.n === 'G2.0') { x = lerp(x, 560, dish); y = lerp(y, 830, dish); }
            const c = t.ok ? W.proved : W.unknown;
            return <div key={t.n} style={{position: 'absolute', left: x - 46, top: y - 29, width: 92, height: 58, borderRadius: 29, background: `linear-gradient(180deg, ${mix(c, '#ffffff', 0.35)}, ${c})`, boxShadow: '0 5px 10px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.bg}}>{t.n}</div>;
          })}
          <Lb at="root" d={30} x={130} y={505} s={30} wt={700}>root goals: <b style={{color: C.gold}}>{STATS.root.total}</b></Lb>
          <Lb at="sub" d={28} x={130} y={655} s={30} wt={700}>sub goals: <b style={{color: C.gold}}>{STATS.sub.total}</b></Lb>
          <Lb at="root" d={40} x={735} y={436} s={26} wt={700} c={W.proved}>proved: {STATS.root.proved}</Lb>
          <Lb at="sub" d={40} x={735} y={586} s={26} wt={700} c={W.proved}>proved: {STATS.sub.proved}</Lb>
          <Lb at="g20" d={6} x={700} y={812} s={30} wt={700} c={W.unknown}>not proved</Lb>
        </div>
      ) : null}
      {S.on('root') && phB > 0 ? (
        <div style={{position: 'absolute', left: ox, top: oy, opacity: phB * S.lin('root', 12), color: C.text}}>
          <Code code={OUT} lang="plain" size={os} w={840} show={shown} tag="example output · shortened" />
        </div>
      ) : null}
      {S.on('pstats') && phB > 0 ? (
        <div style={{opacity: phB}}>
          <Lb at="pstats" d={10} x={ox} y={690} s={28} c={C.slate} wt={600}>attempts, successes, then min, max and average time</Lb>
          {S.on('succ') ? <div style={{position: 'absolute', left: ox + 28 + 35 * ocw - 8, top: oy + 20 + 39 + 5 * os * 1.38 - 3, width: 18 * ocw + 16, height: 2 * os * 1.38 + 6, borderRadius: 8, border: `3px solid ${C.gold}`, opacity: S.lin('succ', 10), boxSizing: 'border-box'}} /> : null}
          <Lb at="succ" d={4} x={ox} y={740} s={30} c={C.gold} wt={700}>times: successful attempts only</Lb>
        </div>
      ) : null}
      {S.on('graph', 6) ? (
        <>
          <Svg>{(['all', 'hist', 'scatter'] as const).map((k, i) => <Plot key={k} x={100 + i * 590} kind={k} p={S.ease('graph', 26, 8 + i * 22)} />)}</Svg>
          {[['all', 'cumulative time per prover'], ['hist', 'time ratio, per pair of provers'], ['scatter', 'one dot per goal; the diagonal splits who was faster']].map(([k, t], i) => (
            <Lb key={k} at="graph" d={16 + i * 22} x={100 + i * 590} y={750} w={540} s={30} c={C.slate} wt={600}><b style={{fontFamily: MONO, color: C.gold}}>{k}</b>: {t}</Lb>
          ))}
          <Illus x={100} y={870} at="graph" d={20} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 LaTeX and HTML
type Cell = {t: string; s: 'valid' | 'other' | 'none'};
const rowOf = (g: (typeof HELLO)[number]) => ['Alt-Ergo 2.1.0', 'Coq 8.11.2'].map((p): Cell => { const a = g.tries.find(t => t.p === p); return a ? (a.ok ? {t: '0.00', s: 'valid'} : {t: 'unknown', s: 'other'}) : {t: '---', s: 'none'}; });
const isProved = (g: (typeof HELLO)[number]): boolean => g.tries.some(t => t.ok) || (!!g.sub && g.sub.every(isProved));
const TROWS: {n: string; ind: number; cells?: Cell[]; ok: boolean}[] = HELLO.flatMap(g => [{n: g.name, ind: 0, cells: rowOf(g), ok: isProved(g)},
  ...(g.sub ? [{n: 'split_goal_right', ind: 1, ok: true}, ...g.sub.map(s => ({n: s.name, ind: 2, cells: rowOf(s), ok: isProved(s)}))] : [])]);
const TT: React.FC<{mode: 'latex' | 'html'; green?: number; none?: number; other?: number; red?: number; valid?: number}> = ({mode, green = 0, none = 0, other = 0, red = 0, valid = 0}) => {
  const paper = mode === 'latex' ? '#fbf8ef' : '#ffffff';
  const ink = '#1d2233';
  const bg = (c?: Cell) => !c ? paper : mode === 'latex' ? (c.s === 'valid' ? mix(paper, '#a9dfb8', green) : paper) : c.s === 'valid' ? mix(paper, '#8fd6a5', valid) : c.s === 'none' ? mix(paper, '#bfc3cc', none) : mix(paper, '#f5b25e', other);
  const font = mode === 'latex' ? 'Georgia, "Times New Roman", serif' : FONT;
  const td: React.CSSProperties = {fontFamily: font, fontSize: 29, color: ink, height: 58, padding: '0 18px', border: `2px solid ${mode === 'latex' ? ink : '#aab2c4'}`, boxSizing: 'border-box', whiteSpace: 'nowrap'};
  return (
    <table style={{borderCollapse: 'collapse', color: ink}}><tbody>
      <tr><td style={{...td, width: 380, fontWeight: 700}}>HelloProof</td><td style={{...td, width: 250, fontWeight: 700}}>Alt-Ergo 2.1.0</td><td style={{...td, width: 250, fontWeight: 700}}>Coq 8.11.2</td></tr>
      {TROWS.map(r => (
        <tr key={r.n}><td colSpan={r.cells ? 1 : 3} style={{...td, paddingLeft: 18 + r.ind * 34, fontStyle: r.cells ? undefined : 'italic', background: mode === 'html' && r.cells && !r.ok ? mix('#ffffff', '#f08a84', red) : paper}}>{r.n}</td>
          {r.cells?.map((c, i) => <td key={i} style={{...td, background: bg(c)}}>{c.t}</td>)}</tr>
      ))}
    </tbody></table>
  );
};
const PX0 = 100, PY0 = 240, PW = 1000, PH = 590;
export const S0303: React.FC = () => {
  const S = useS();
  const tl = S.lin('turn', 56, 0), t = tl * tl * (3 - 2 * tl);
  const ht = S.on('html');
  const fold = lerp(1.15, -0.35, t);
  const simple = S.on('tree') && !S.on('grey');
  return (
    <>
      <H color={W.proved}>{ht ? 'As a web page' : 'As printed tables'}</H>
      <MiniRings />
      {!ht ? (
        <>
          <div style={{position: 'absolute', left: PX0, top: PY0, width: PW, height: PH, background: '#fbf8ef', borderRadius: 4, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', color: '#1d2233'}}>
            <div style={{position: 'absolute', left: 60, top: 62}}><TT mode="latex" green={S.lin('colours', 16)} /></div>
          </div>
          {t < 1 ? (
            <Fx x={PX0} y={PY0} w={PW} h={PH} effects={t > 0 ? [pageTurn({foldPosition: [fold, fold], foldDirection: 315, foldRadius: 70, paperColor: '#e9e2cd', backPageOpacity: 0.12})] : []}>
              <div style={{position: 'absolute', inset: 0, background: '#f3ecd9'}} />
              <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
                <g stroke="#6b7390" strokeWidth={4} fill="none"><path d="M90,110 L90,490 M90,180 L150,180 M90,260 L150,260 M190,290 L190,410 M190,340 L250,340 M190,410 L250,410 M90,490 L150,490" /></g>
                {[['HelloProof', 60, 92, ''], ['G1', 165, 192, 'p'], ['G2', 165, 272, 'u'], ['G2.0', 265, 352, 'u'], ['G2.1', 265, 422, 'p'], ['G3', 165, 502, 'p']].map(([n, x, y, s]) => (
                  <g key={n as string}><text x={x as number} y={y as number} fontFamily={MONO} fontWeight={700} fontSize={36} fill="#1d2233">{n}</text>
                    {s ? <><circle cx={(x as number) + 130} cy={(y as number) - 12} r={19} fill={s === 'p' ? '#2f8f58' : '#c98a24'} /><text x={(x as number) + 130} y={(y as number) - 2} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#ffffff">{s === 'p' ? '✓' : '?'}</text></> : null}</g>
                ))}
              </svg>
            </Fx>
          ) : null}
          {[['--style=1|2', 'two layouts'], ['--longtable', 'long tables'], ['-o <dir>', 'where to write']].map(([o, d], i) => (
            <In key={o} at="turn" d={50 + i * 10} x={1150} y={250 + i * 106} from="left"><div style={{color: C.text}}><div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold}}>{o}</div><div style={{fontFamily: FONT, fontSize: 28, color: C.slate}}>{d}</div></div></In>
          ))}
          <In at="e" x={1150} y={568} from="left"><div style={{color: C.text}}><div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold}}>-e file.theory.goal</div><div style={{fontFamily: FONT, fontSize: 28, color: C.slate, lineHeight: 1.3}}>one table per named element,<br />instead of one per theory</div></div></In>
          <In at="macros" x={100} y={870} from="up">
            <div style={{display: 'flex', gap: 14}}>{['\\provername{…}', '\\valid{…}', '\\noresult', '\\timeout', '\\explanation{…}'].map((m, i) => {
              const v = i === 1 ? S.lin('colours', 10) : 0;
              return <span key={m} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, padding: '10px 18px', borderRadius: 10, background: v > 0.5 ? W.proved : W.code, color: v > 0.5 ? C.bg : C.text, border: `2px solid ${v > 0.5 ? W.proved : W.codeEdge}`, opacity: S.lin('macros', 8, i * 12)}}>{m}</span>;
            })}</div>
          </In>
          <Lb at="colours" x={100} y={950} s={30} c={W.proved} wt={600}>you define <span style={{fontFamily: MONO}}>\valid</span>: here, a green cell</Lb>
        </>
      ) : (
        <>
          <In at="html" x={PX0} y={PY0} from="pop">
            <div style={{width: PW, height: 680, background: '#ffffff', borderRadius: 16, overflow: 'hidden', color: '#1d2233', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
              <div style={{height: 62, background: '#d9deea', display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px'}}>
                {['#e5645e', '#e0a84a', '#4fb37a'].map(c => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
                <span style={{marginLeft: 16, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#1d2233'}}>why3session.html</span>
                <div style={{marginLeft: 'auto', display: 'flex', fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
                  {['table', 'simpletree'].map((m, i) => <span key={m} style={{padding: '4px 16px', background: (i === 1) === simple ? '#1d2233' : '#ffffff', color: (i === 1) === simple ? '#ffffff' : '#59627e'}}>{m}</span>)}</div>
              </div>
              {simple ? (
                <div style={{padding: '30px 50px', fontFamily: FONT, fontSize: 31, lineHeight: 1.6, color: '#1d2233'}}>
                  <div>• HelloProof</div><div style={{paddingLeft: 44}}>• G1</div><div style={{paddingLeft: 44}}>• G2</div><div style={{paddingLeft: 88}}>• split_goal_right</div><div style={{paddingLeft: 132}}>• G2.0</div><div style={{paddingLeft: 132}}>• G2.1</div><div style={{paddingLeft: 44}}>• G3</div></div>
              ) : <div style={{padding: '40px 60px'}}><TT mode="html" none={S.lin('grey', 12)} valid={S.lin('green', 10)} other={S.lin('orange', 10)} red={S.lin('red', 10)} /></div>}
            </div>
          </In>
          {([['grey', '#bfc3cc', "prover wasn't run"], ['green', '#8fd6a5', 'valid'], ['orange', '#f5b25e', 'anything else'], ['red', '#f08a84', 'goal not proved']] as const).map(([k, c, l], i) => (
            <In key={k} at={k} x={1150} y={250 + i * 74} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}><span style={{width: 62, height: 46, borderRadius: 8, background: c}} />{l}</div></In>
          ))}
          <In at="html" d={30} x={1150} y={590} from="fade"><div style={{color: C.text}}>
            <div style={{fontFamily: FONT, fontSize: 28, color: C.slate, marginBottom: 8}}>also:</div>
            {['--context', '--add_pp', '--coqdoc', '-o <dir>'].map(o => <div key={o} style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, lineHeight: 1.45}}>{o}</div>)}</div></In>
        </>
      )}
      <Illus x={1380} y={150} />
    </>
  );
};

// ---------------------------------------------------------------- S0304 Update
type At = {s: Status; obs?: boolean};
const URows: {g: string; ind: number; leaf: boolean; ok: boolean; ae: At; c4: At; c5: Status}[] = [
  {g: 'G1', ind: 0, leaf: true, ok: true, ae: {s: 'proved'}, c4: {s: 'proved', obs: true}, c5: 'proved'},
  {g: 'G2', ind: 0, leaf: false, ok: false, ae: {s: 'unknown', obs: true}, c4: {s: 'timeout'}, c5: 'unknown'},
  {g: 'G2.0', ind: 1, leaf: true, ok: false, ae: {s: 'invalid', obs: true}, c4: {s: 'timeout'}, c5: 'unknown'},
  {g: 'G2.1', ind: 1, leaf: true, ok: true, ae: {s: 'proved'}, c4: {s: 'proved'}, c5: 'proved'},
  {g: 'G3', ind: 0, leaf: true, ok: false, ae: {s: 'unknown', obs: true}, c4: {s: 'timeout'}, c5: 'proved'},
  {g: 'G4', ind: 0, leaf: true, ok: true, ae: {s: 'proved', obs: true}, c4: {s: 'proved'}, c5: 'proved'},
];
type Att = {r: (typeof URows)[number]; p: 'Alt-Ergo' | 'CVC4'; a: At};
const FILT: [string, string, (a: Att) => boolean][] = [
  ['fp', '--filter-prover=Alt-Ergo', a => a.p === 'Alt-Ergo'], ['fo', '--filter-obsolete=yes', a => !!a.a.obs], ['fpr', '--filter-proved=no', a => !a.r.ok],
  ['fl', '--filter-is-leaf=yes', a => a.r.leaf], ['fs', '--filter-status=invalid', a => a.a.s === 'invalid'],
];
const ATTS: Att[] = URows.flatMap(r => [{r, p: 'Alt-Ergo' as const, a: r.ae}, {r, p: 'CVC4' as const, a: r.c4}]);
if (FILT.map((_, n) => ATTS.filter(a => FILT.slice(0, n + 1).every(f => f[2](a))).length).join() !== '6,4,3,2,1') throw new Error('S0304: filter funnel');
export const S0304: React.FC = () => {
  const S = useS();
  const moved = S.on('move');
  const act = moved ? [] : FILT.filter(f => S.on(f[0]));
  const n = ATTS.filter(a => act.every(f => f[2](a))).length;
  const ren = S.on('rename', 24);
  const gone = S.ease('rm', 20);
  const cell = (a: Att) => {
    const ok = act.every(f => f[2](a));
    const drop = a.p === 'CVC4' ? 1 - gone : 1;
    return <div style={{width: 320, display: 'flex', alignItems: 'center', gap: 10, opacity: (ok ? 1 : 0.2) * drop, color: C.text, transform: a.p === 'CVC4' ? `translateY(${gone * 20}px)` : undefined}}>
      <GoalChip name={a.p} status={a.a.s} size={25} />{a.a.obs ? <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: W.unknown}}>obsolete</span> : null}</div>;
  };
  return (
    <>
      <H color={W.proved}>Update, in bulk</H>
      <MiniRings />
      <Illus x={1380} y={150} at="upd" />
      <div style={{position: 'absolute', left: 100, top: 232, width: 1720, display: 'flex', flexWrap: 'wrap', gap: '12px 14px', color: C.text}}>
        {act.map(([k, t]) => <span key={k} style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, padding: '8px 16px', borderRadius: 10, color: C.gold, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.12), opacity: S.lin(k, 8)}}>{t}</span>)}
      </div>
      {act.length ? <div style={{position: 'absolute', left: 1330, top: 400, color: C.text, fontFamily: FONT, fontSize: 34, fontWeight: 600}}>matching attempts: <b style={{fontFamily: MONO, color: C.gold, fontSize: 44}}>{n}</b></div> : null}
      <In at="upd" x={100} y={370} from="up">
        <div style={{width: 1160, height: 570, boxSizing: 'border-box', background: '#131a31', border: `2px solid ${C.line}`, borderRadius: 18, padding: '18px 28px', color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 30, fontWeight: 700, height: 48, color: ren ? C.gold : C.text}}>
            <svg width={30} height={38}><path d="M2,2 L20,2 L28,10 L28,36 L2,36 Z" fill="none" stroke={ren ? C.gold : C.slate} strokeWidth={3} /></svg>{ren ? 'new.mlw' : 'old.mlw'}</div>
          {URows.map(r => (
            <div key={r.g} style={{display: 'flex', alignItems: 'center', height: 80, color: C.text}}>
              <span style={{width: 170, paddingLeft: 24 + r.ind * 30, boxSizing: 'border-box', fontFamily: MONO, fontSize: 30, fontWeight: 700}}>{r.g}</span>
              {cell({r, p: 'Alt-Ergo', a: r.ae})}{cell({r, p: 'CVC4', a: r.c4})}
              {S.on('add') ? <div style={{opacity: S.lin('add', 12, 4), transform: `translateX(${-gone * 310}px)`}}><GoalChip name="CVC5" status={S.on('rep', 12) ? r.c5 : 'pending'} size={25} /></div> : null}
            </div>
          ))}
        </div>
      </In>
      <In at="rename" out="fp" x={1310} y={390} from="left">
        <div style={{color: C.text, fontFamily: FONT}}>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold}}>--rename-file</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 24}}>
            <svg width={100} height={100} viewBox="-48 -48 96 96"><Disk x={0} y={0} fill={0} /></svg>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, lineHeight: 1.4}}><span style={{color: C.dim}}>old.mlw →</span><br /><span style={{color: ren ? C.gold : C.dim}}>new.mlw</span></div></div>
          <div style={{fontSize: 28, color: C.slate, marginTop: 16}}>in the session and on disk</div></div>
      </In>
      <In at="rename" d={130} out="move" x={1310} y={720} from="fade">
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, lineHeight: 1.6, color: C.slate}}><div>--mark-obsolete</div><div>--remove-proofs</div><div>--add-provers</div></div>
      </In>
      <Lb at="move" x={1300} y={390} s={34} wt={700} c={C.text}>To a new prover:</Lb>
      {([['add', '--add-provers=CVC5'], ['rep', 'why3 replay'], ['rm', '--remove-proofs\n--filter-prover=CVC4']] as const).map(([k, t], i) => (
        <In key={k} at={k} x={1300} y={460 + i * 112} from="right">
          <div style={{display: 'flex', gap: 18, alignItems: 'flex-start', color: C.text}}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.gold, lineHeight: '68px'}}>{i + 1}</span><Code code={t} lang="plain" size={30} /></div></In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0305 Create, then bench
const GX = 420, GY = 420, NC = 12, NR = 6, DX = 84, DY = 82, HX = 250, HY = 625;
const DROPS = Array.from({length: NC * NR}, (_, i) => {
  const c = i % NC, r = Math.floor(i / NC), x = GX + c * DX, y = GY + r * DY, v = rnd('b' + i);
  const a = Math.atan2(y - HY, x - HX) * 180 / Math.PI;
  return {i, x, y, a: (a + 55) / 110, st: (v < 0.72 ? 'proved' : v < 0.88 ? 'unknown' : 'timeout') as Status};
});
const COL: Record<string, [string, string]> = {proved: [W.proved, '✓'], unknown: [W.unknown, '?'], timeout: [W.timeout, '◷']};
export const S0305: React.FC = () => {
  const S = useS();
  const span = S.at('int') - S.at('bench');
  const on = S.on('bench');
  const halt = S.on('int') && !S.on('int', 34);
  const sweep = S.on('f', 8) ? 0.62 * S.lin('f', 70, 14) : S.on('int', 34) ? lerp(0.58, 0.74, S.lin('int', Math.max(1, S.at('f') - S.at('int') - 30), 34)) : 0.58 * S.lin('bench', span, 10);
  const ang = -55 + 110 * sweep;
  const ticks = S.on('save') ? (S.f - S.at('save')) / 60 : 0;
  const blink = S.on('save') ? Math.max(0, 1 - ((S.f - S.at('save')) % 60) / 24) : 0;
  return (
    <>
      <H color={W.proved}>Create, then bench</H>
      <MiniRings />
      <In at="create" x={100} y={232}><Code code={`$ why3 session create -a split_vc -P alt-ergo:z3 -t 10 -o my_bench file.mlw`} lang="shell" size={34} /></In>
      <Illus x={1380} y={150} />
      {DROPS.map(d => {
        const o = S.lin('create', 8, 14 + d.i * 0.8);
        const p = on ? clamp01((sweep - d.a) * 14) : 0;
        const [c, g] = COL[d.st];
        return <div key={d.i} style={{position: 'absolute', left: d.x - 27, top: d.y - 27, width: 54, height: 54, borderRadius: 27, boxSizing: 'border-box', border: `4px ${p > 0.5 ? 'solid' : 'dashed'} ${p > 0.5 ? c : C.dim}`, background: p > 0 ? rgba(c, p) : 'transparent', opacity: o,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.bg}}>{p > 0.5 ? g : ''}</div>;
      })}
      <Lb at="create" d={40} out="bench" x={GX - 30} y={920} s={32} c={C.slate} wt={600}>recorded, untried: no prover started</Lb>
      {on ? (
        <Svg>
          <defs><clipPath id="jets"><rect x={200} y={385} width={1200} height={580} /></clipPath></defs>
          <g opacity={S.lin('bench', 10)}>
            <g clipPath="url(#jets)"><g transform={`translate(${HX} ${HY}) rotate(${ang})`}>
              {!halt ? [-7, -3, 0, 3, 7].map((k, i) => <path key={k} d={`M40,${k} Q 600,${k * 9 - 26} 1120,${k * 22}`} fill="none" stroke="#8fc4ff" strokeOpacity={0.55} strokeWidth={5} strokeDasharray="20 26" strokeDashoffset={-((S.f * 14 + i * 9) % 46)} />) : null}
              <rect x={-10} y={-15} width={62} height={30} rx={8} fill="#d5b25a" />
            </g></g>
            <circle cx={HX} cy={HY} r={30} fill="#59658a" stroke="#cfd6ea" strokeWidth={5} /><rect x={HX - 8} y={HY + 30} width={16} height={120} fill="#59658a" /><path d={`M${HX - 60},${HY + 152} L${HX + 60},${HY + 152}`} stroke="#59658a" strokeWidth={12} strokeLinecap="round" />
          </g>
        </Svg>
      ) : null}
      <Lb at="bench" x={130} y={800} s={36} mono c={C.gold} wt={700}>why3 bench</Lb>
      <Lb at="bench" d={8} x={130} y={850} w={260} s={27} c={C.slate} wt={600}>runs what hasn't been tried</Lb>
      {/* clock and disk */}
      {S.on('save') ? (
        <Svg><g opacity={S.lin('save', 10)}>
          <circle cx={1560} cy={470} r={64} fill="#141b33" stroke={C.slate} strokeWidth={6} />
          {[0, 90, 180, 270].map(a => <line key={a} x1={1560} y1={416} x2={1560} y2={426} stroke={C.slate} strokeWidth={5} transform={`rotate(${a} 1560 470)`} />)}
          <line x1={1560} y1={470} x2={1560} y2={422} stroke={C.gold} strokeWidth={7} strokeLinecap="round" transform={`rotate(${360 * ticks} 1560 470)`} />
          <text x={1650} y={482} fontFamily={MONO} fontWeight={700} fontSize={38} fill={C.gold}>60 s</text>
          <Disk x={1560} y={612} s={1.2} fill={0.25 + 0.75 * blink} />
          <text x={1650} y={624} fontFamily={FONT} fontWeight={700} fontSize={32} fill={W.proved}>saved</text>
        </g></Svg>
      ) : null}
      <Lb at="save" d={10} x={1490} y={690} s={28} c={C.slate} wt={600}><span style={{fontFamily: MONO, color: C.gold}}>-d &lt;sec&gt;</span>, default 60</Lb>
      <Lb at="int" out="f" x={1490} y={770} s={32} c={C.text} wt={700}>{halt ? 'interrupted …' : '… resumed'}</Lb>
      <Lb at="f" x={1490} y={770} s={32} c={C.text} wt={700}><span style={{fontFamily: MONO, color: C.gold}}>-f</span>: rerun everything</Lb>
      <Lb at="create" d={60} out="bench" x={100} y={334} s={28} c={C.slate} wt={600}><span style={{fontFamily: MONO, color: C.gold}}>-a</span> transformations (can nest) · <span style={{fontFamily: MONO, color: C.gold}}>-P</span> provers · <span style={{fontFamily: MONO, color: C.gold}}>-t</span> time · <span style={{fontFamily: MONO, color: C.gold}}>-s</span> steps · <span style={{fontFamily: MONO, color: C.gold}}>-m</span> memory</Lb>
    </>
  );
};
