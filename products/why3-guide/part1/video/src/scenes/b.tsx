// Chapters 2 and 3: a first file, the graphical tool.
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, FONT, MONO, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {
  W, Code, GoalChip, Fx, Badge, Lbl, Txt, CodeBox, lineY, colX, Term, KeyCap, HELLO, Win, WIN, PANE, Tree, rowTops, RH, Out, lerp, clamp01, type Row,
} from './_shared';
import {Shelf} from './a';

const HL = HELLO.split('\n');
const col = (line: number, s: string) => { const c = HL[line].indexOf(s); if (c < 0) throw new Error(`no ${s} on line ${line}`); return c; };

// ---------------------------------------------------------------- S0201 Three goals
const F = {x: 100, y: 290, w: 1060, s: 38};
const TAGS = [
  {k: 'g1', line: 1, name: 'G1', say: 'true'},
  {k: 'g2', line: 2, name: 'G2', say: '(true ⇒ false) ∧ (true ∨ false)'},
  {k: 'g3', line: 4, name: 'G3', say: 'every square ≥ 0'},
];
const Tag: React.FC<{x: number; y: number; ax: number; ay: number; name: string; say: string; at: string}> = ({x, y, ax, ay, name, say, at}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const t = (S.f - S.at(at)) / 30;
  const swing = 14 * Math.exp(-2.2 * t) * Math.cos(7 * t);
  const o = S.lin(at, 8);
  return <>
    <Svg><line x1={ax} y1={ay} x2={x} y2={y + 30} stroke={C.gold} strokeWidth={3} opacity={o} /><circle cx={ax} cy={ay} r={6} fill={C.gold} opacity={o} /></Svg>
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transformOrigin: '0 30px', transform: `rotate(${swing}deg)`, color: C.text}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '8px 18px 8px 14px', borderRadius: '10px 18px 18px 10px', background: rgba(C.gold, 0.16), border: `3px solid ${C.gold}`}}>
        <div style={{width: 14, height: 14, borderRadius: 7, border: `3px solid ${C.gold}`}} />
        <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>{name}</span>
        <span style={{fontFamily: FONT, fontSize: 26, color: C.text}}>{say}</span>
      </div>
    </div>
  </>;
};
export const S0201: React.FC = () => {
  const S = useS();
  const show = S.lin(0, 54, 4);
  const fr = S.ease('theory', 18);
  const top = lineY(F.y, F.s, 0) - 6, bot = lineY(F.y, F.s, 6) + 6;
  // the int spine: from the shelf (callback) into the use line
  const fly = S.ease('use', 30, 4);
  const useY = lineY(F.y, F.s, 3);
  const sx = lerp(1290, colX(F.x, F.s, 15) + 10, fly), sy = lerp(830, useY - 8, fly);
  const g3 = lineY(F.y, F.s, 4) + F.s * 0.69;
  return (
    <>
      <H color={C.gold}>Three goals</H>
      <CodeBox x={F.x} y={F.y} w={F.w} code={HELLO} size={F.s} title="hello_proof.why" tag="copied from the source" show={show} hl={S.on('use', 24) ? [4] : []} hlColor={C.teal} />
      {fr > 0 ? <Svg>
        <rect x={F.x - 16} y={top} width={F.w + 32} height={(bot - top)} rx={18} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" opacity={fr} />
      </Svg> : null}
      <Lbl at="theory" d={8} x={F.x} y={bot + 18} s={28} c={C.gold}>every declaration lives in a theory</Lbl>
      {TAGS.map((t, i) => {
        const ly = lineY(F.y, F.s, t.line) + F.s * 0.69;
        return <Tag key={t.k} at={t.k} x={F.x + F.w + 70} y={ly - 30 + [-26, 12, 40][i]} ax={F.x + F.w + 2} ay={ly} name={t.name} say={t.say} />;
      })}
      {/* the library shelf, called back from the platform slide */}
      <In at="g3" d={20} x={1210} y={720} from="fade"><Shelf x={0} y={0} hide={S.on('use') ? ['int'] : []} /></In>
      <Lbl at="g3" d={20} x={1470} y={960} s={24} c={C.dim} center>standard library</Lbl>
      {S.on('use') ? (() => {
        const w = lerp(48, 92, fly), h = lerp(130, 44, fly);
        return <div style={{position: 'absolute', left: sx, top: sy - (1 - fly) * 70, width: w, height: h, borderRadius: 6, background: rgba('#7fb2ff', 0.9), border: '2px solid #7fb2ff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg, opacity: 1 - S.lin('use', 12, 40)}}>int</div>;
      })() : null}
      {S.on('use', 30) ? <Svg>
        {['*', '>='].map((op, j) => {
          const c = col(4, op === '*' ? ' * ' : '>=') + (op === '*' ? 1 : 0);
          const x2 = colX(F.x, F.s, c) + F.s * 0.3 * (op === '*' ? 1 : 2);
          return <path key={op} d={`M${colX(F.x, F.s, 6)},${useY + F.s * 1.2} C${colX(F.x, F.s, 6) + 120},${useY + F.s * 1.6} ${x2 - 60},${g3 - 60} ${x2},${g3 - 26}`}
            fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - S.ease('use', 20, 32 + j * 6)} />;
        })}
      </Svg> : null}
      <Lbl at="use" d={50} x={F.x} y={bot + 60} s={26} c={C.teal}>integer arithmetic: needed for * and &gt;= in G3</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 why3 config
const RC = {x: 540, y: 960, r: 420};
const FOLDERS = [
  {n: '/usr/bin', a0: 180, a1: 240, files: [{f: 'ls', a: 196, r: 0.42}, {f: 'coqc', a: 214, r: 0.8, p: 'Coq'}, {f: 'git', a: 230, r: 0.45}]},
  {n: '/usr/local/bin', a0: 240, a1: 300, files: [{f: 'python3', a: 252, r: 0.7}, {f: 'cvc4', a: 274, r: 0.5, p: 'CVC4'}, {f: 'make', a: 290, r: 0.82}]},
  {n: '~/.opam/default/bin', a0: 300, a1: 360, files: [{f: 'alt-ergo', a: 318, r: 0.72, p: 'Alt-Ergo'}, {f: 'ocaml', a: 340, r: 0.34}]},
];
const pol = (a: number, r: number) => [RC.x + r * Math.cos((a * Math.PI) / 180), RC.y + r * Math.sin((a * Math.PI) / 180)];
const CONF = {x: 1080, y: 252, w: 740};
const LP = {x: 1080, y: 590, w: 740, s: 30};
const LIST = 'Alt-Ergo 1.30\nCVC4 1.5\nCoq 8.6';
export const S0202: React.FC = () => {
  const S = useS();
  const sweepT = S.on('scan') ? clamp01((S.f - S.at('scan')) / 96) : 0;
  const arm = 180 + 180 * sweepT;
  const fly = S.ease('conf', 22);
  const provers = FOLDERS.flatMap(fd => fd.files.filter(f => f.p)).sort((a, b) => ['Alt-Ergo', 'CVC4', 'Coq'].indexOf(a.p!) - ['Alt-Ergo', 'CVC4', 'Coq'].indexOf(b.p!));
  return (
    <>
      <H color={C.blue}>Before anything: why3 config</H>
      <Term x={100} y={252} w={820} cmd="why3 config" at="run" />
      <Svg>
        <g opacity={S.lin('run', 12, 10)}>
          {FOLDERS.map((fd, i) => {
            const [x0, y0] = pol(fd.a0, RC.r), [x1, y1] = pol(fd.a1, RC.r);
            return <path key={i} d={`M${RC.x},${RC.y} L${x0},${y0} A${RC.r},${RC.r} 0 0 1 ${x1},${y1} Z`} fill={rgba(C.blue, 0.05 + 0.04 * i)} stroke={C.line} strokeWidth={3} />;
          })}
          {[0.33, 0.66].map(k => <path key={k} d={`M${RC.x - RC.r * k},${RC.y} A${RC.r * k},${RC.r * k} 0 0 1 ${RC.x + RC.r * k},${RC.y}`} fill="none" stroke={rgba(C.line, 0.6)} strokeWidth={2} />)}
        </g>
        {S.on('scan') && sweepT < 1 ? (() => {
          const [ax, ay] = pol(arm, RC.r);
          const [bx, by] = pol(arm - 14, RC.r);
          return <g>
            <path d={`M${RC.x},${RC.y} L${bx},${by} A${RC.r},${RC.r} 0 0 1 ${ax},${ay} Z`} fill={rgba(W.proved, 0.18)} />
            <line x1={RC.x} y1={RC.y} x2={ax} y2={ay} stroke={W.proved} strokeWidth={5} />
          </g>;
        })() : null}
        {FOLDERS.flatMap(fd => fd.files).map(f => {
          const [x, y] = pol(f.a, RC.r * f.r);
          const hit = S.on('scan') && arm >= f.a;
          const since = hit ? S.f - (S.at('scan') + ((f.a - 180) / 180) * 96) : 0;
          const ping = f.p && hit && since < 24 ? since / 24 : 0;
          const lit = f.p && hit;
          const gone = f.p ? fly : 0;
          return <g key={f.f} opacity={S.lin('run', 12, 14)}>
            {ping > 0 ? <circle cx={x} cy={y} r={14 + 46 * ping} fill="none" stroke={W.proved} strokeWidth={4} opacity={1 - ping} /> : null}
            <circle cx={x} cy={y} r={11} fill={lit ? W.proved : C.line} opacity={1 - 0.6 * gone} />
          </g>;
        })}
      </Svg>
      <Lbl at="run" d={14} x={RC.x - RC.r + 40} y={RC.y - 96} s={24} c={C.slate} mono>/usr/bin</Lbl>
      <Lbl at="run" d={14} x={RC.x} y={RC.y - RC.r - 44} s={24} c={C.slate} mono center>/usr/local/bin</Lbl>
      <Lbl at="run" d={14} x={RC.x + RC.r - 40} y={RC.y - 96} s={24} c={C.slate} mono right>~/.opam/default/bin</Lbl>
      {FOLDERS.flatMap(fd => fd.files).map(f => {
        const [x, y] = pol(f.a, RC.r * f.r);
        const lit = f.p && S.on('scan') && arm >= f.a;
        return <Lbl key={f.f} at="run" d={14} x={x + 18} y={y - 16} s={24} c={lit ? W.proved : C.dim} mono w={lit ? 700 : 500}>{f.f}</Lbl>;
      })}
      <Badge x={100} y={970} t="illustration" at="run" d={14} />
      {/* pings fly into the configuration file */}
      {S.on('conf') ? provers.map((f, i) => {
        const [x, y] = pol(f.a, RC.r * f.r);
        const p = S.ease('conf', 22, i * 5);
        const tx = CONF.x + 40, ty = CONF.y + 74 + i * 40;
        return p < 1 ? <div key={f.f} style={{position: 'absolute', left: lerp(x, tx, p) - 10, top: lerp(y, ty, p) - 10, width: 20, height: 20, borderRadius: 10, background: W.proved, opacity: 1 - p * 0.3}} /> : null;
      }) : null}
      <In at="conf" x={CONF.x} y={CONF.y} from="right">
        <div style={{width: CONF.w, height: 220, boxSizing: 'border-box', borderRadius: 16, background: '#f1ede2', border: '3px solid #b8a984', padding: '14px 26px', color: '#1d2440'}}>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#1d2440'}}>why3.conf</div>
          {provers.map((f, i) => <div key={f.f} style={{fontFamily: MONO, fontSize: 26, color: '#2a3358', marginTop: 6, opacity: S.lin('conf', 8, 18 + i * 5)}}>prover: {f.p}</div>)}
        </div>
      </In>
      <Badge x={CONF.x + CONF.w - 206} y={CONF.y - 50} t="illustration" at="conf" />
      <Term x={LP.x} y={500} w={LP.w} cmd="why3 config list-provers" at="list" />
      {S.on('list', 20) ? <Out x={LP.x} y={LP.y} w={LP.w} code={LIST} size={LP.s} o={S.lin('list', 10, 20)} /> : null}
      {S.on('first') ? <Svg>
        {LIST.split('\n').map((l, i) => {
          const n = l.split(' ')[0].length;
          const y = lineY(LP.y, LP.s, i) + LP.s * 1.24;
          const x0 = colX(LP.x, LP.s, 0);
          return <line key={i} x1={x0} y1={y} x2={x0 + (x0 + n * LP.s * 0.6 - x0) * S.ease('first', 14, i * 5)} y2={y} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />;
        })}
      </Svg> : null}
      <Lbl at="first" d={14} x={LP.x} y={LP.y + 250} s={28} c={C.gold}>the identifier you pass to -P</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Pause: which goal fails?
export const S0203: React.FC = () => {
  const P = {x: 100, y: 300, s: 38};
  return (
    <>
      <H color={C.amber}>Pause: which goal fails?</H>
      <CodeBox x={P.x} y={P.y} w={1060} code={HELLO} size={P.s} title="hello_proof.why" tag="copied from the source" />
      {[[1, 'G1'], [2, 'G2'], [4, 'G3']].map(([l, g]) => (
        <div key={g as string} style={{position: 'absolute', left: P.x + 1100, top: lineY(P.y, P.s, l as number) + 2, color: C.text}}><GoalChip name={g as string} status="pending" size={24} /></div>
      ))}
      <Txt x={P.x} y={720} s={32} w={600} c={C.dim}>One of these can never be proved, by any prover. Which, and why?</Txt>
      <Ring x={1620} y={420} r={80} />
    </>
  );
};

// ---------------------------------------------------------------- the window, with hello_proof.why in its source pane
const SRC = {x: PANE.src.x + 30, y: PANE.src.y + WIN.tabs + 22, s: 30};
const SrcCode: React.FC<{code?: string; hl?: number[]; hlColor?: string}> = ({code = HELLO, hl, hlColor}) => (
  <div style={{position: 'absolute', left: SRC.x, top: SRC.y, width: PANE.src.w - 60, color: C.text}}>
    <Code code={code} size={SRC.s} hl={hl} hlColor={hlColor} style={{background: 'transparent', border: 'none'}} />
  </div>
);
const srcY = (i: number) => lineY(SRC.y, SRC.s, i, false);
const srcX = (c: number) => colX(SRC.x, SRC.s, c);
const BASE: Row[] = [
  {k: 'f', label: 'hello_proof.why', lvl: 0, kind: 'file'},
  {k: 't', label: 'HelloProof', lvl: 1, kind: 'theory'},
];

// ---------------------------------------------------------------- S0301 The window, and a task
const TASK = `------------ Local Context ------------
---------------- Goal ----------------
goal G1 : true`;
export const S0301: React.FC = () => {
  const S = useS();
  const draw = S.ease(0, 26, 4);
  const lv = (i: number) => S.lin('tree', 10, [0, 0, 12, 18, 24][i] + (i >= 2 ? 0 : i * 6));
  const rows: Row[] = [
    {...BASE[0], o: lv(0)}, {...BASE[1], o: lv(1)},
    {k: 'g1', label: 'G1', lvl: 2, kind: 'goal', st: 'pending', o: lv(2), hi: S.lin('task', 8)},
    {k: 'g2', label: 'G2', lvl: 2, kind: 'goal', st: 'pending', o: lv(3)},
    {k: 'g3', label: 'G3', lvl: 2, kind: 'goal', st: 'pending', o: lv(4)},
  ];
  const drawer = S.ease('task', 22, 8);
  const D = {x: PANE.src.x + 24, y: PANE.src.y + WIN.tabs + 18, w: PANE.src.w - 48, s: 30};
  const flash = S.on('empty') ? Math.max(0, Math.sin(Math.PI * clamp01((S.f - S.at('empty')) / 24))) : 0;
  return (
    <>
      <H color={C.blue}>The window, and a task</H>
      <Term x={1010} y={128} w={810} cmd="why3 ide hello_proof.why" at="open" size={26} />
      <Win draw={draw} tab={S.on('task', 8) ? 'Task' : 'Source'} taskOut={drawer}>
        <Tree rows={rows} />
        <div style={{position: 'absolute', left: PANE.src.x + 2, top: PANE.src.y + WIN.tabs + 2, width: PANE.src.w - 4, height: PANE.src.h - WIN.tabs - 4, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: SRC.x - PANE.src.x - 2, top: SRC.y - PANE.src.y - WIN.tabs - 2, color: C.text, opacity: 1 - drawer}}>
            <Code code={HELLO} size={SRC.s} style={{background: 'transparent', border: 'none'}} />
          </div>
          {/* the Task tab, pulled out like a drawer */}
          {drawer > 0 ? <div style={{position: 'absolute', left: 0, top: -(1 - drawer) * (PANE.src.h - WIN.tabs), width: PANE.src.w - 4, height: PANE.src.h - WIN.tabs - 4, background: '#111836', borderBottom: `4px solid ${C.blue}`, color: C.text}}>
            <div style={{position: 'absolute', left: D.x - PANE.src.x - 2, top: D.y - PANE.src.y - WIN.tabs - 2, color: C.text}}>
              <Code code={TASK} lang="plain" size={D.s} style={{background: 'transparent', border: 'none'}} />
            </div>
          </div> : null}
        </div>
        {flash > 0 ? <div style={{position: 'absolute', left: D.x + 24, top: lineY(D.y, D.s, 1, false) - 5, width: 700, height: 10, borderRadius: 5, background: rgba(C.gold, 0.9 * flash), boxShadow: `0 0 ${24 * flash}px ${rgba(C.gold, 0.8)}`}} /> : null}
        <Lbl at="empty" d={4} x={D.x + 800} y={lineY(D.y, D.s, 1, false) - 20} s={28} c={C.gold}>← empty context</Lbl>
        {S.on('bundle') ? <Svg>
          <path d={`M${D.x + 748},${lineY(D.y, D.s, 0, false) + 6} h22 v${D.s * 1.38 * 3 - 12} h-22`} fill="none" stroke={C.teal} strokeWidth={4} opacity={S.lin('bundle', 10)} />
        </Svg> : null}
        <Lbl at="bundle" d={10} x={D.x + 30} y={lineY(D.y, D.s, 3, false) + 30} s={30} c={C.teal}>task = a goal + everything it may assume</Lbl>
      </Win>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Calling a prover
export const S0302: React.FC = () => {
  const S = useS();
  const rows: Row[] = [
    BASE[0], {...BASE[1], hi: S.lin('menu', 8) * (1 - S.lin('green', 10))},
    {k: 'g1', label: 'G1', lvl: 2, kind: 'goal', st: 'proved', from: 'pending', at: 'green'},
    {k: 'g2', label: 'G2', lvl: 2, kind: 'goal', st: 'unknown', from: 'pending', at: 'q'},
    {k: 'g3', label: 'G3', lvl: 2, kind: 'goal', st: 'proved', from: 'pending', at: 'green'},
  ];
  const tops = rowTops(rows);
  const menuO = S.lin('menu', 8) * (1 - S.lin('every', 10, 16));
  const leak = S.on('green') ? S.lin('green', 70) : 0;
  // the light passes through: up over the first checks, gone before the answer is read out
  const leakO = S.on('green') ? S.lin('green', 14) * (1 - S.lin('green', 45, 60)) : 0;
  const ux = srcX(col(2, '(true -> false)')), uw = 15 * SRC.s * 0.6;
  return (
    <>
      <H color={W.proved}>Calling a prover</H>
      <Win>
        {/* the light leak, behind the tree rows, screened over the pane; G2's row is masked back to the pane colour, outside the light */}
        {leakO > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 0.5 * leakO, mixBlendMode: 'screen',
            WebkitMaskImage: 'linear-gradient(90deg, black 0%, black 18%, transparent 34%)', maskImage: 'linear-gradient(90deg, black 0%, black 18%, transparent 34%)'}}>
            <Fx x={PANE.tree.x} y={PANE.tree.y} w={PANE.tree.w} h={PANE.tree.h} effects={[lightLeak({seed: 3, hueShift: 25, progress: 0.2 + 0.55 * leak})]}>
              <div style={{position: 'absolute', inset: 0, background: '#151a2c'}} />
            </Fx>
          </div>
        ) : null}
        {leakO > 0 ? <div style={{position: 'absolute', left: PANE.tree.x + 6, top: tops[3], width: PANE.tree.w - 12, height: RH, background: '#0d1328', opacity: leakO}} /> : null}
        <Tree rows={rows} />
        <SrcCode />
        {menuO > 0 ? (
          <div style={{position: 'absolute', left: PANE.tree.x + 250, top: tops[1] + 36, width: 260, opacity: menuO, borderRadius: 10, background: '#1f2a52', border: `2px solid ${C.slate}`, boxShadow: '0 16px 40px rgba(0,0,0,0.6)', padding: '6px 0', color: C.text}}>
            {['Alt-Ergo', 'Z3', 'CVC5', 'Coq', 'Split VC'].map((m, i) => (
              <div key={m} style={{padding: '4px 22px', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, background: i === 0 && S.on('menu', 14) ? rgba(C.blue, 0.5) : undefined, borderTop: i === 4 ? `1px solid ${C.line}` : undefined}}>{m}</div>
            ))}
          </div>
        ) : null}
        {S.on('every') ? <Svg>
          {[2, 3, 4].map((r, j) => (
            <path key={r} d={`M${PANE.tree.x + 70},${tops[1] + RH / 2} C${PANE.tree.x + 40},${tops[1] + 60} ${PANE.tree.x + 50},${tops[r] + RH / 2} ${PANE.tree.x + 80},${tops[r] + RH / 2}`}
              fill="none" stroke={C.blue} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('every', 14, j * 3)} opacity={1 - S.lin('green', 12, 20)} />
          ))}
        </Svg> : null}
        {S.on('false') ? <Svg><line x1={ux} y1={srcY(2) + SRC.s * 1.25} x2={ux + uw * S.ease('false', 14)} y2={srcY(2) + SRC.s * 1.25} stroke={W.invalid} strokeWidth={5} strokeLinecap="round" /></Svg> : null}
        <Lbl at="false" d={8} x={PANE.msg.x + 24} y={PANE.msg.y + 56} s={30} c={W.invalid}>G2: true ⇒ false is false, so G2 can never be proved</Lbl>
      </Win>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Splitting a goal
export const S0303: React.FC = () => {
  const S = useS();
  const sub = S.ease('two', 16, 14);
  const run = S.ease('proved', 12);
  const fold = 1 - S.ease('collapse', 18, 12);
  const rows: Row[] = [
    BASE[0], BASE[1],
    {k: 'g1', label: 'G1', lvl: 2, kind: 'goal', st: 'proved'},
    {k: 'g1a', label: 'Alt-Ergo', lvl: 3, kind: 'attempt', st: 'proved', h: fold},
    {k: 'g2', label: 'G2', lvl: 2, kind: 'goal', st: 'unknown', hi: S.lin('trans', 8) * (1 - S.lin('two', 10))},
    {k: 'g2a', label: 'Alt-Ergo', lvl: 3, kind: 'attempt', st: 'unknown'},
    {k: 'sv', label: 'split_vc', lvl: 3, kind: 'trans', h: S.ease('split', 12, 4)},
    {k: 's0', label: '0', lvl: 4, kind: 'goal', st: 'unknown', from: 'pending', at: 'proved', h: sub},
    {k: 's0a', label: 'Alt-Ergo', lvl: 5, kind: 'attempt', st: 'unknown', h: run},
    {k: 's1', label: '1', lvl: 4, kind: 'goal', st: 'proved', from: 'pending', at: 'proved', h: sub},
    {k: 's1a', label: 'Alt-Ergo', lvl: 5, kind: 'attempt', st: 'proved', h: run * fold},
    {k: 'g3', label: 'G3', lvl: 2, kind: 'goal', st: 'proved'},
    {k: 'g3a', label: 'Alt-Ergo', lvl: 3, kind: 'attempt', st: 'proved', h: fold},
  ];
  const tops = rowTops(rows);
  // the wishbone: G2's formula lifts out of the source, snaps at the "and", each arm drops into the tree
  const lift = S.ease('split', 22, 6);
  const snap = S.ease('two', 14);
  const drop = S.ease('two', 22, 12);
  const WB = {x: 1240, y: 730};
  const armL = {x: lerp(WB.x - 220, WB.x - 300, snap), y: WB.y - 70};
  const armR = {x: lerp(WB.x + 220, WB.x + 300, snap), y: WB.y - 70};
  const t0 = {x: PANE.tree.x + 300, y: tops[7] + RH / 2}, t1 = {x: PANE.tree.x + 300, y: tops[9] + RH / 2};
  const lx = lerp(armL.x, t0.x, drop), ly = lerp(armL.y, t0.y, drop), rx = lerp(armR.x, t1.x, drop), ry = lerp(armR.y, t1.y, drop);
  const wbO = lift * (1 - S.lin('two', 8, 30));
  return (
    <>
      <H color={C.teal}>Splitting a goal</H>
      <Win>
        <Tree rows={rows} />
        <SrcCode hl={S.on('split') ? [3] : []} hlColor={C.teal} />
        {lift > 0 ? <Svg>
          <g opacity={wbO}>
            <path d={`M${WB.x},${WB.y + 110 - 40 * (1 - lift)} L${WB.x},${WB.y + 10}`} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
            <path d={`M${WB.x - 12 * snap},${WB.y + 10} Q${WB.x - 60 - 40 * snap},${WB.y - 40} ${armL.x + 150},${armL.y}`} stroke={C.slate} strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d={`M${WB.x + 12 * snap},${WB.y + 10} Q${WB.x + 60 + 40 * snap},${WB.y - 40} ${armR.x - 150},${armR.y}`} stroke={C.slate} strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
        </Svg> : null}
        {lift > 0 ? <>
          <div style={{position: 'absolute', left: WB.x - 30, top: WB.y + 10, width: 60, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.gold, opacity: wbO}}>/\</div>
          {[{x: snap < 1 || drop === 0 ? armL.x : lx, y: drop > 0 ? ly : armL.y, t: '(true -> false)', c: W.unknown}, {x: drop > 0 ? rx : armR.x, y: drop > 0 ? ry : armR.y, t: '(true \\/ false)', c: W.proved}].map((a, i) => (
            <div key={i} style={{position: 'absolute', left: a.x - 150, top: a.y - 24, width: 300, textAlign: 'center', opacity: lift * (1 - S.lin('two', 8, 34)), color: C.text}}>
              <span style={{display: 'inline-block', padding: '4px 14px', borderRadius: 10, background: '#1b2448', border: `2px solid ${S.on('two') ? (i === 0 ? W.unknown : W.proved) : C.slate}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, transform: `scale(${1 - 0.3 * drop})`}}>{a.t}</span>
            </div>
          ))}
        </> : null}
        <Lbl at="split" d={10} x={WB.x} y={WB.y + 130} s={26} c={C.dim} center o={1 - S.lin('two', 8, 30)}>split at the "and"</Lbl>
        <KeyCap x={PANE.src.x + 40} y={PANE.msg.y + 50} label="!" at="collapse" w={70} />
        <Lbl at="collapse" d={4} x={PANE.src.x + 140} y={PANE.msg.y + 64} s={28} c={C.text}>collapse proved goals</Lbl>
      </Win>
    </>
  );
};

// ---------------------------------------------------------------- S0304 The last resort, and why it fails
const COQ = `(* This file is generated by Why3's Coq driver *)
(* Beware! Only edit allowed sections below    *)
Require Import BuiltIn.
Require BuiltIn.

(* Why3 goal *)
Theorem G2 : False.
Proof.

Qed.`;
const COQL = COQ.split('\n');
const ED = {x: 600, y: 300, w: 1180, s: 30};
export const S0304: React.FC = () => {
  const S = useS();
  const slide = S.ease('writes', 24) * (1 - S.ease('fix', 22));
  const rows: Row[] = [
    BASE[0], BASE[1],
    {k: 'g1', label: 'G1', lvl: 2, kind: 'goal', st: 'proved'},
    {k: 'g2', label: 'G2', lvl: 2, kind: 'goal', st: 'unknown'},
    {k: 'sv', label: 'split_vc', lvl: 3, kind: 'trans'},
    {k: 's0', label: '0', lvl: 4, kind: 'goal', st: 'unknown', hi: S.lin('inter', 8)},
    {k: 's0a', label: 'Alt-Ergo', lvl: 5, kind: 'attempt', st: 'unknown'},
    {k: 's0c', label: 'Coq', lvl: 5, kind: 'attempt', st: 'unknown', h: S.ease('writes', 12)},
    {k: 's1', label: '1', lvl: 4, kind: 'goal', st: 'proved'},
    {k: 'g3', label: 'G3', lvl: 2, kind: 'goal', st: 'proved'},
  ];
  const ex = lerp(1920, ED.x, slide);
  const rip = S.on('false') && !S.on('fix', 10);
  const str = rip ? 13 * S.lin('false', 10) * (1 - S.lin('fix', 10)) : 0;
  const thY = lineY(ED.y, ED.s, 6);
  return (
    <>
      <H color={C.violet}>The last resort, and why it fails</H>
      <Win>
        <Tree rows={rows} />
        <SrcCode />
      </Win>
      {slide > 0.001 ? (
        <div style={{position: 'absolute', left: ex - ED.x, top: 0, width: 1920, height: 1080, color: C.text}}>
          <div style={{position: 'absolute', left: ED.x - 20, top: ED.y - 70, width: ED.w + 40, height: 620, borderRadius: 18, background: '#0e1225', border: `2px solid ${C.violet}`, boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}} />
          <Txt x={ED.x} y={ED.y - 58} s={24} c={C.violet}>CoqIDE</Txt>
          <Txt x={ED.x + ED.w - 360} y={ED.y - 58} s={24} w={500} c={C.dim} style={{fontStyle: 'italic'}}>schematic of the Coq editor</Txt>
          <CodeBox x={ED.x} y={ED.y} w={ED.w} code={rip ? COQL.map((l, i) => (i === 6 ? '' : l)).join('\n') : COQ} lang="coq" size={ED.s} title="generated by Why3" tag="copied from the source" show={S.lin('writes', 40, 12)} />
          {/* masking tape over the comments Why3 needs */}
          {[0, 1, 5].map((l, j) => {
            const o = S.lin('keep', 10, j * 6);
            if (o <= 0) return null;
            const w = COQL[l].trimEnd().length * ED.s * 0.6 + 20;
            return <div key={l} style={{position: 'absolute', left: colX(ED.x, ED.s, 0) - 10, top: lineY(ED.y, ED.s, l) + 3, width: w * S.ease('keep', 14, j * 6), height: ED.s * 1.2, background: rgba('#f0e0a0', 0.28), borderTop: `2px dashed ${rgba('#f0e0a0', 0.7)}`, borderBottom: `2px dashed ${rgba('#f0e0a0', 0.7)}`, opacity: o}} />;
          })}
          <Lbl at="keep" d={18} x={ED.x + 660} y={lineY(ED.y, ED.s, 3) - 6} s={26} c={'#f0e0a0'}>keep: Why3 regenerates around these</Lbl>
          {rip ? (
            <Fx x={colX(ED.x, ED.s, 0) - 20} y={thY - 30} w={560} h={ED.s * 1.38 + 60} effects={str > 0.05 ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.95, strength: str, seed: Math.floor(S.f / 2), grainSize: 10, passes: 4, feather: 0.4})] : []}>
              <div style={{position: 'absolute', left: 20, top: 30, color: C.text}}>
                <Code code={COQL[6]} lang="coq" size={ED.s} style={{background: 'transparent', border: 'none', padding: 0}} />
              </div>
            </Fx>
          ) : null}
          <Lbl at="false" d={10} x={colX(ED.x, ED.s, 22)} y={thY + 2} s={28} c={W.invalid} o={1 - S.lin('fix', 8)}>← nobody can prove False</Lbl>
        </div>
      ) : null}
      <Lbl at="fix" d={16} x={PANE.src.x + 30} y={PANE.msg.y + 56} s={30} c={W.proved}>a false goal needs a correct file, not a cleverer proof</Lbl>
    </>
  );
};
