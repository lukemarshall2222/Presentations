// "A working program" and "Four problems, one plan".
import React from 'react';
import {C, FONT, MONO, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Illus, Val, Fx, Tick} from '../motifs';
import {monoStack} from '../palette';
import {POEM, PoemCard, poemSize} from '../poem';
import {W, lerp, Unicyclist, Plain, walk, type Plate} from '../troupe';
import {Defs, Floor, Board, boardW, Sash, Silk, ClownShoe, Lace, Pie, Tray, Tent, Txt} from '../world';
import {TWO_VARS, CMD_TEST, TEST_OUT, USE_FS, READ_LINES, CMD_THE, THE_OUT, MAIN_FULL, CMD_MISSING_Q, CMD_SRC_Q, MISS_PANIC, DIR_PANIC, cmd} from '../code';
import {evolve} from '@remotion/effects/evolve';
import {irisWipe} from '@remotion/effects/iris-wipe';

const mono = monoStack(MONO);
const M: React.FC<{c?: string; children: React.ReactNode}> = ({c, children}) => <span style={{fontFamily: mono, color: c}}>{children}</span>;

// ------------------------------------------------------------------ S0201 Two names
export const S0201: React.FC = () => {
  const S = useS();
  const gy = 962, fs = 1.95;
  const who = [{t: 'target/debug/minigrep', x: 1075, suit: W.red}, {t: 'test', x: 1420, suit: W.teal}, {t: 'sample.txt', x: 1710, suit: W.violet}];
  const q = S.on('query') ? S.sp('query', 4, {damping: 13}) : 0, fp = S.on('path') ? S.sp('path', 4, {damping: 13}) : 0;
  const zero = S.on('zero') ? S.ease('zero', 16) : 0;
  return (<>
    <H at="code" color={C.gold}>Two names</H>
    <RustCard x={90} y={225} s={29} at="code" title="src/main.rs" code={TWO_VARS}
      hl={[{line: 0, at: 'query', out: 'zero', color: C.gold, from: 4, to: 25}, {line: 1, at: 'path', out: 'zero', color: C.gold, from: 4, to: 29}, {line: 0, at: 'zero', out: 'print', from: 22, to: 23, color: C.gold}, {line: 1, at: 'zero', out: 'print', from: 26, to: 27, color: C.gold}, {line: 3, at: 'print', color: C.violet}, {line: 4, at: 'print', color: C.violet}]} />
    <TerminalCard x={90} y={650} s={29} w={776} at="run" cmd={cmd(CMD_TEST)} lines={TEST_OUT.split('\n').map((t, i) => ({t, at: 'ok' as const, d: i * 8, c: C.green}))} />
    <Lab x={96} y={886} s={21} c={C.dim} wt={600} o={S.on('run') ? S.ease('run', 14, 10) : 0}>Cargo's own lines left out</Lab>
    <Svg><Defs />
      <g opacity={S.ease('code', 16)}><Floor y={gy} x0={900} /></g>
      {who.map((w, i) => {
        const p = S.ease('code', 50, i * 8), x = lerp(w.x + 900, w.x, p), walking = p < 0.985;
        if (x > 2100) return null;
        const bw = boardW(w.t, 27), hd = Math.max(34, Math.min(bw / 2 - 14, 90) / fs);
        return <g key={i} opacity={i === 0 ? 1 - 0.62 * zero : 1}>
          <Plain x={x} y={gy} s={fs} suit={w.suit} legs={W.navyD} flip={walking} feet={walking ? walk(-x / 40, 26, 14) : undefined} knee={walking ? {L: -1, R: -1} : undefined}
            hands={{L: [-hd, -244], R: [hd, -244]}} elbow={{L: -1, R: 1}} deco={i === 1 ? <Sash t="query" p={q} /> : i === 2 ? <Sash t="file_path" p={fp} c="#f0d9a0" /> : null} />
          <Board x={x} y={gy - 262 * fs} w={bw} h={50} t={w.t} s={27} bg="#20242d" fg={C.gold} rim={C.gold} />
          <Txt x={x + 92} y={gy - 18} s={64} m c={i === 0 ? C.dim : C.teal} o={p}>{i}</Txt>
        </g>;
      })}
    </Svg>
    <Lab x={930} y={232} w={290} center s={26} c={C.dim} o={zero}>the program itself</Lab>
    <Lab x={1290} y={232} w={560} center s={30} c={C.gold} o={zero}>ours start at 1</Lab>
  </>);
};

// ------------------------------------------------------------------ S0202 Reading the file
export const S0202: React.FC = () => {
  const S = useS();
  const SX = 1240, SY = 84, SW = 600, SH = 880;
  const p = S.on('read') ? S.lin('read', 78, 6) : 0;
  const out = THE_OUT.split('\n').slice(0, 7);
  const tree = [['minigrep/', 0], ['Cargo.toml', 1], ['poem.txt', 1], ['src/main.rs', 1]] as const;
  return (<>
    <H at="file" color={C.teal}>Reading the file</H>
    <In at="file" d={6} x={930} y={236} w={270} from="pop"><div style={{boxSizing: 'border-box', padding: '16px 22px', borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`, fontFamily: mono, fontSize: 25, lineHeight: 1.62, whiteSpace: 'pre'}}>
      {tree.map(([t, d]) => { const on = t === 'poem.txt'; return <div key={t} style={{color: on ? C.gold : C.dim, paddingLeft: d * 24, fontWeight: on ? 700 : 500, background: on ? rgba(C.gold, 0.14 * S.ease('file', 14, 50)) : undefined, borderRadius: 6}}>{t}</div>; })}
    </div></In>
    {/* the poem, then filed away as poem.txt */}
    {(() => { const k = S.on('use', -16) ? S.ease('use', 18, -16) : 0, z = poemSize(27); return k < 1 ? <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', opacity: interpolate(k, [0.6, 1], [1, 0], CL), transform: `translate(${lerp(90, 960, k)}px,${lerp(300, 345, k)}px) scale(${lerp(1, 0.08, k)})`, width: z.w, height: z.h}}><PoemCard x={0} y={0} s={27} at="file" d={14} /></div> : null; })()}
    <RustCard x={60} y={225} s={22} at="use" code={USE_FS} hl={[{line: 1, at: 'use', color: C.gold}]} w={842} />
    <RustCard x={60} y={352} s={22} at="read" code={READ_LINES} w={842} hl={[{line: 0, at: 'read', out: 'res', from: 19, to: 49, color: C.blue}, {line: 0, at: 'res', out: 'expect', from: 8, to: 16, color: C.teal}, {line: 1, at: 'expect', out: 'run', color: C.red, from: 8, to: 58}, {line: 3, at: 'run', color: C.violet}]} />
    <TerminalCard x={60} y={640} s={20} w={842} at="run" cmd={cmd(CMD_THE)} lines={out} stagger={3} />
    <Illus x={728} y={652} t="shortened" o={S.on('run') ? S.ease('run', 12) : 0} />
    {S.on('read') ? <Lab x={925} y={500} w={290} center s={30} c={C.teal} mono o={S.ease('read', 14, 40)}>io::Result<br />{'<String>'}</Lab> : null}
    {S.on('res') ? <div style={{position: 'absolute', left: 925, top: 600, width: 290, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, lineHeight: 1.5}}>
      <div style={{color: C.green, opacity: S.ease('res', 12)}}>the whole text</div><div style={{color: C.red, opacity: S.ease('res', 12, 22)}}>or an error</div></div> : null}
    {/* the rig, and the silk let down from it */}
    <Svg><Defs />
      <g opacity={S.ease('file', 16)}><rect x={SX + 110} y={64} width={SW - 220} height={16} rx={8} fill="url(#gMetal)" />{[0.25, 0.75].map(k => <line key={k} x1={SX + SW * k} y1={-40} x2={SX + SW * k} y2={66} stroke="#b9a67c" strokeWidth={6} />)}
        <circle cx={SX + SW / 2} cy={74} r={15} fill="url(#gGold)" /></g>
    </Svg>
    {p > 0 ? <Fx x={SX} y={SY} w={SW} h={SH} effects={p < 1 ? [evolve({progress: p, direction: 'top', feather: 0.07})] : []}>
      <svg width={SW} height={SH}><Silk w={SW} h={SH} lines={POEM} s={20} y0={300} lh={56} /></svg>
    </Fx> : null}
    <Illus x={1700} y={988} o={p} />
  </>);
};

// ------------------------------------------------------------------ S0203 It works, but
export const S0203: React.FC = () => {
  const S = useS();
  const X = 60, Y = 232, s = 22, g = rustGeom(X, Y, s, 'src/main.rs');
  const jobs = [['j1', 'read', C.blue, [1]], ['j2', 'name', C.gold, [3, 4]], ['j3', 'open', C.teal, [9]], ['j4', 'handle errors', C.red, [10]], ['j5', 'print', C.violet, [6, 7, 12]]] as const;
  const soft = {[C.blue]: '#8fbcf5', [C.gold]: '#f0c368', [C.teal]: '#7fcfc2', [C.red]: '#ee8a82', [C.violet]: '#b7a6ee'} as Record<string, string>;
  const plates: Plate[] = jobs.map(([k, t, c]) => ({t, p: S.on(k) ? S.sp(k, 0, {damping: 14}) : 0, c: soft[c]}));
  const extra = S.on('grow') ? S.sp('grow', 4, {damping: 16, stiffness: 70}) : 0;
  const n = jobs.filter(([k]) => S.on(k)).length, strain = extra;
  const ux = 1395, gy = 968, us = 1.62;
  const wob = Math.sin(S.f / 9) * (1 + 0.5 * n + 1.6 * strain);
  const ex = lerp(2060, 1742, extra), ey = 760 + Math.sin(S.f / 14) * 5;
  return (<>
    <H at="works" color={C.green}>It works{S.on('but') ? <span style={{color: C.dim, opacity: S.ease('but', 12)}}>, but</span> : null}</H>
    <RustCard x={X} y={Y} s={s} at="works" title="src/main.rs" code={MAIN_FULL} hl={jobs.flatMap(([k, , c, ls]) => ls.map(l => ({line: l, at: k as string, color: c})))} />
    {S.on('thin') ? <div style={{position: 'absolute', left: g.colX(7), top: g.lineTop(10) + 1, width: 51 * g.cw + 4, height: g.lh - 2, border: `3px solid ${C.red}`, borderRadius: 8, opacity: S.ease('thin', 10) * (1 - S.lin('small', 14)), boxSizing: 'border-box'}} /> : null}
    <Svg><Defs />
      <g opacity={S.ease('works', 16)}><Floor y={gy} x0={960} spot={[ux, 330]} /><ellipse cx={ux} cy={gy + 3} rx={70} ry={8} fill="#000" opacity={0.4} />
        <Unicyclist x={ux} y={gy} s={us} roll={S.f / 18 + Math.sin(S.f / 26)} wob={wob} f={S.f} plates={n ? plates : []} labelS={17.5} /></g>
      {/* one more plate, held out from the edge of the frame */}
      {extra > 0 ? <g transform={`translate(${ex},${ey})`}>
        <path d="M34,52 L200,120" stroke="#1f2430" strokeWidth={50} strokeLinecap="round" /><path d="M40,48 L200,112" stroke="#3a4356" strokeWidth={30} strokeLinecap="round" /><path d="M26,46 L52,60" stroke={W.white} strokeWidth={34} strokeLinecap="round" />
        <circle cx={14} cy={34} r={19} fill={W.skin} /><path d="M6,22 L-8,8" stroke={W.skin} strokeWidth={13} strokeLinecap="round" />
        <ellipse cx={-22} cy={4} rx={86} ry={18} fill="#8d8f96" /><ellipse cx={-22} cy={-4} rx={86} ry={18} fill="#d4d6db" /><ellipse cx={-22} cy={-6} rx={56} ry={10} fill="#b5b8bf" />
      </g> : null}
    </Svg>
    <In at="small" x={60} y={826} w={840} from="left"><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, lineHeight: 1.4}}>fine at this size{S.on('grow') ? <span style={{opacity: S.ease('grow', 12)}}>; not as it grows</span> : null}</div></In>
    <In at="ref" x={60} y={884} w={840} from="left"><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, lineHeight: 1.35}}><span style={{color: C.green}}>refactor</span>: change the structure,<br />not what it does</div></In>
    <Illus x={1690} y={136} o={S.on('j1') ? S.ease('j1', 12) : 0} />
  </>);
};

// ------------------------------------------------------------------ S0301 Jobs and names
const Prob: React.FC<{n: number; at: string; x: number; y: number; w: number; t: React.ReactNode; sub?: React.ReactNode; h?: number; dim?: string}> = ({n, at, x, y, w, t, sub, h, dim}) => (
  <In at={at} x={x} y={y} w={w} h={h} from="left" dim={dim}>
    <div style={{display: 'flex', gap: 26, alignItems: 'flex-start'}}>
      <div style={{width: 66, height: 66, borderRadius: 33, flexShrink: 0, background: C.red, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      <div><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.text, lineHeight: '66px', whiteSpace: 'nowrap'}}>{t}</div>{sub}</div>
    </div>
  </In>
);
export const S0301: React.FC = () => {
  const S = useS();
  const gy = 962;
  // the shoe: jobs drop in, then it is lifted, tipped, and set back
  const tip = S.on('p2') ? S.ease('p2', 26, 6) : 0, backP = S.on('set') ? S.ease('set', 34, -4) : 0, t = tip * (1 - backP);
  const shX = 1330, shY = gy - t * 130, rot = -118 * t, mouth: [number, number] = [shX - 10, gy - 350];
  const names = [
    {t: 'args', x: 830, r: -9, y: gy - 34}, {t: 'contents', x: 1110, r: 5, y: gy - 34},
    {t: 'query', x: 895, r: -3, y: gy - 106}, {t: 'file_path', x: 1082, r: 4, y: gy - 108}];
  const grp = S.on('group') ? S.ease('group', 22) : 0, lace = S.on('group') ? S.lin('group', 44, 20) : 0;
  const tied = {query: {x: 866, y: 652}, file_path: {x: 1070, y: 652}} as Record<string, {x: number; y: number}>;
  const jobs = [['reading arguments', 10], ['reading files', 34]] as const;
  return (<>
    <H at="p1" color={C.red}>Jobs, and names</H>
    <Prob n={1} at="p1" x={90} y={240} w={700} t={<><M c={C.blue}>main</M> has more than one job</>} sub={<div style={{display: 'flex', gap: 14, marginTop: 10}}>
      {['to reason about', 'to test', 'to change'].map((x, i) => S.on('harder', 50 + i * 26) ? <div key={x} style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, border: `2px solid ${C.line}`, borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap', opacity: S.ease('harder', 10, 50 + i * 26)}}>{i === 0 ? 'harder ' : ''}{x}</div> : null)}</div>} />
    {S.on('one') ? <Lab x={182} y={368} s={32} c={C.green} o={S.ease('one', 12)}>one function, one job</Lab> : null}
    <Prob n={2} at="p2" x={90} y={462} w={700} t="its variables are mixed together" />
    <Svg><Defs />
      <g opacity={S.ease('p1', 16)}><Floor y={gy} x0={640} /></g>
      {/* the jobs dropping into the shoe, drawn behind its cuff */}
      {jobs.map(([j, d]) => { const p = S.on('p1', d + 14) ? S.lin('p1', 46, d + 14) : 0; if (p <= 0 || p >= 1) return null; const hh = interpolate(p, [0, 0.45, 1], [0, 0.06, 1], CL), yy = lerp(330, gy - 190, hh * hh * 0.6 + hh * 0.4);
        return <g key={j} opacity={interpolate(p, [0, 0.12, 0.9, 1], [0, 1, 1, 0], CL)}><Board x={shX + 112} y={yy} w={boardW(j, 26) - 30} h={46} t={j} s={26} m={false} bg="#20242d" fg={C.blue} rim={C.blue} /></g>; })}
      <ClownShoe x={shX} y={shY} rot={rot} s={0.98} />
      {names.map((n, i) => {
        if (!S.on('p2', 22 + i * 11)) return null;
        const p = S.ease('p2', 24, 22 + i * 11), w = boardW(n.t, 34), bounce = Math.sin(Math.min(1, p) * Math.PI) * 30, td = tied[n.t];
        let x = lerp(mouth[0], n.x, p), y = lerp(mouth[1], n.y, p * p) - bounce, r = n.r + (1 - p) * 200;
        if (td && grp > 0) { x = lerp(x, td.x, grp); y = lerp(y, td.y, grp); r = lerp(r, 0, grp); }
        const isSet = !!td, mark = isSet ? (S.on('set') ? S.ease('set', 12) : 0) : n.t === 'contents' ? (S.on('data') ? S.ease('data', 12) : 0) : 0;
        const col = mark > 0.5 ? (isSet ? C.gold : C.teal) : '#9aa3b5';
        return <Board key={i} x={x} y={y} w={w} h={60} t={n.t} s={34} rot={r} bg="#20242d" fg={mark > 0.5 ? col : C.text} rim={col} />;
      })}
      <Lace x={766} y={574} w={444} h={130} p={lace} />
    </Svg>
    <Lab x={766} y={722} w={444} center s={28} c={C.gold} o={S.on('group') ? S.ease('group', 14, 40) : 0}>the settings, together</Lab>
    {S.on('set') ? <Lab x={182} y={540} s={30} c={C.gold} o={S.ease('set', 12)}>how to run: <M>query</M>, <M>file_path</M></Lab> : null}
    {S.on('data') ? <Lab x={182} y={588} s={30} c={C.teal} o={S.ease('data', 12)}>what it works on: <M>contents</M></Lab> : null}
    <Illus x={1690} y={136} o={S.ease('p1', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0302 Errors that don't help
export const S0302: React.FC = () => {
  const S = useS();
  const s = 24, X = 60, W1 = 1640, rows = [{k: 'miss', y: 222, c: CMD_MISSING_Q, p: MISS_PANIC, l: 'file missing'}, {k: 'dir', y: 402, c: CMD_SRC_Q, p: DIR_PANIC, l: "it's a directory"}] as const;
  const nShared = 'Should have been able to read the file'.length;
  const same = S.on('same') ? S.ease('same', 14) : 0, cause = S.on('cause') ? S.ease('cause', 14) : 0;
  const gy = 950, pieX = [270, 660];
  return (<>
    <H at="p3" color={C.red}>Errors that don't help</H>
    {rows.map(r => S.on(r.k) ? <div key={r.k}>
      <TerminalCard x={X} y={r.y} s={s} w={W1} at={r.k} cmd={cmd(r.c)} rows={2} lines={[]} title="Terminal">
        {S.on(r.k, 64) ? <div style={{position: 'absolute', left: 32, top: 46 + 22 + s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: S.ease(r.k, 8, 64)}}>
          <span style={{color: C.red, background: rgba(C.red, 0.2 * same), borderRadius: 5, boxShadow: same > 0 ? `0 0 0 ${3 * same}px ${rgba(C.red, 0.2)}` : undefined}}>{r.p.slice(0, nShared)}</span><span style={{color: C.text, opacity: 1 - 0.55 * Math.max(same, cause)}}>{r.p.slice(nShared)}</span></div> : null}
      </TerminalCard>
      <Illus x={1532} y={r.y + 8} t="shortened" o={S.ease(r.k, 12)} />
    </div> : null)}
    <RustCard x={60} y={420} s={34} at="p3" d={6} out="miss" code={READ_LINES.split('\n').slice(0, 2).join('\n')} hl={[{line: 1, at: 'p3', d: 50, from: 8, to: 58, color: C.red}]} />
    <Svg><Defs />
      <g opacity={S.ease('p3', 16)}><Floor y={gy} /></g>
      {rows.map((r, i) => {
        if (!S.on('same', i * 9)) return null;
        const p = S.sp('same', i * 9, {damping: 12, stiffness: 110});
        const q = S.lin('same', 18, i * 9);
        return <g key={r.k}><Pie x={lerp(pieX[i] - 900, pieX[i], Math.min(1, q))} y={gy - 2 - Math.sin(q * Math.PI) * 130} rot={(1 - q) * -50 + (q >= 1 ? Math.sin(p * 9) * 0.8 * Math.max(0, 1.2 - p) : 0)} s={1.02} l1="Should have been able" l2="to read the file" /></g>;
      })}
      {S.on('place') ? <Tray x={lerp(2350, 1370, S.ease('place', 40))} y={gy - 2} w={740} t={S.on('msg') ? 'errors, for users' : ''} /> : null}
    </Svg>
    {rows.map((r, i) => <Lab key={r.k} x={pieX[i] - 190} y={650} w={380} center s={30} c={C.text} o={S.on('same', i * 9 + 18) ? S.ease('same', 12, i * 9 + 18) : 0}>{r.l}</Lab>)}
    {S.on('p4') ? <In at="p4" x={920} y={620} w={900} from="left"><div style={{display: 'flex', gap: 24}}>
      <div style={{width: 66, height: 66, borderRadius: 33, flexShrink: 0, background: C.red, color: C.bg, fontFamily: MONO, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>4</div>
      <div style={{fontFamily: FONT, color: C.text}}><div style={{fontSize: 40, fontWeight: 800, lineHeight: '66px'}}>too few arguments</div>
        <div style={{fontSize: 30, fontWeight: 600, color: C.dim, lineHeight: 1.4, opacity: S.ease('p4', 12, 60)}}>the user sees <M c={C.red}>index out of bounds</M></div></div></div></In> : null}
    {S.on('place') ? <Lab x={1000} y={824} w={740} center s={32} c={C.green} o={S.ease('place', 14, 26)}>all in one place</Lab> : null}
    <Illus x={1590} y={136} t="pies: illustration" o={S.on('same') ? S.ease('same', 12) : 0} />
  </>);
};

// ------------------------------------------------------------------ S0303 Where things should live
export const S0303: React.FC = () => {
  const S = useS();
  const gy = 945, TW = 800, TH = 600;
  const hole = S.on('lib') ? S.ease('lib', 30) : 0, sep = S.on('small') ? S.ease('small', 46) : 0;
  const x1 = lerp(960, 492, sep), x2 = lerp(1150, 1428, sep), s1 = lerp(1, 0.92, sep), s2 = lerp(0.36, 0.92, sep), lit = S.on('logic') ? S.ease('logic', 16) : 0;
  const r = 152 * hole * (1 - interpolate(sep, [0.55, 1], [0, 1], CL));
  const BW = 980, BH = 800, bx = Math.round(x1 - BW / 2), by = 180;
  const door1 = S.on('small') ? S.ease('small', 24, 46) : 0;
  const jobs = [['a', 'call the argument parsing'], ['b', 'set up other configuration'], ['c', 'call a run function'], ['d', 'handle its error']] as const;
  const reach = S.on('reach') ? S.sp('reach', 10) : 0;
  const dy0 = gy - 270;
  return (<>
    <H at="tent" color={C.green}>Where things should live</H>
    <Svg><Defs />
      <g opacity={S.ease('tent', 16)}><Floor y={gy} /></g>
      {hole > 0 ? <>
        {/* a pool of light behind the first tent, so the hole reads as a hole */}
        <circle cx={1150} cy={gy - 168} r={r > 0 ? 165 : 0} fill="#2a2016" opacity={1 - Math.min(1, sep * 4)} />
        <Tent id="lib" x={x2} y={lerp(gy - 60, gy, sep)} w={TW} h={TH} s={s2} c1={W.navy} c2={W.cream} sign="src/lib.rs" signS={lerp(48, 34, sep)} open={1} lit={lit} dw={480} dh={270} />
      </> : null}
    </Svg>
    {S.on('tent') ? <Fx x={bx} y={by} w={BW} h={BH} effects={r > 1 ? [irisWipe({center: [(1150 - 960 + BW / 2) / BW, (gy - 168 - by) / BH], points: 48, outerRadius: r, feather: 2})] : []}>
      <svg width={BW} height={BH} style={{opacity: 1}}><Defs /><Tent id="main" x={BW / 2} y={gy - by} w={TW} h={TH} s={s1} sign="src/main.rs" open={door1} dw={480} dh={270} /></svg>
    </Fx> : null}
    {/* a rim round the hole */}
    <Svg>{r > 1 ? <circle cx={x1 + 190} cy={gy - 168} r={r} fill="none" stroke={W.goldD} strokeWidth={7} /> : null}</Svg>
    {S.on('small') && !S.on('four') ? <div style={{position: 'absolute', left: 270, top: dy0 + 56, width: 440, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.4, opacity: S.ease('small', 14, 70)}}>argument parsing:<br />stays while it's small<br /><span style={{color: C.dim}}>grows? take it out</span></div> : null}
    {jobs.map(([k, t], i) => S.on(k) ? (
      <div key={k} style={{position: 'absolute', left: 310, top: dy0 + 32 + i * 57, width: 420, display: 'flex', alignItems: 'center', gap: 13, opacity: S.ease(k, 10), transform: `translateX(${(1 - S.ease(k, 14)) * -24}px)`, fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
        <span style={{fontFamily: mono, color: C.gold, fontSize: 28}}>{i + 1}</span>{t}</div>) : null)}
    {reach > 0 ? <div style={{position: 'absolute', left: 1430 - 180, top: dy0 + 58, width: 360, textAlign: 'center', transform: `scale(${reach})`}}><Val t="the logic" color={C.green} s={44} /></div> : null}
    {S.on('reach') ? <Lab x={1430 - 220} y={dy0 + 170} w={440} center s={30} c={C.green} o={S.ease('reach', 14, 26)}>where a test can reach it</Lab> : null}
    <Lab x={490 - 300} y={gy + 22} w={600} center s={28} c={C.dim} o={S.on('small') ? S.ease('small', 14, 40) * (S.on('test') ? 1 - S.lin('test', 8) : 1) : 0}>the binary crate</Lab>
    {S.on('test') ? <Lab x={490 - 400} y={gy + 22} w={800} center s={28} c={C.gold} o={S.ease('test', 14, 8)}>can't be tested directly: keep it easy to read</Lab> : null}
    <Lab x={1430 - 300} y={gy + 22} w={600} center s={28} c={C.dim} o={S.on('small') ? S.ease('small', 14, 40) : 0}>the library crate</Lab>
  </>);
};
void Tick;
