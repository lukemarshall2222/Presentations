// Scenes for section 15: Reference and next steps (S15-1 … S15-3)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Draw, lerp, clamp01, mix, txt} from '../motifs';

// ---------------------------------------------------------------- S15-1: the caution-and-warning panel complete, four read heads
const KINDS: [number, string, string, string][] = [
  [1, 'panic', 'a task body panics', C.red], [2, 'MemManage', 'an access outside the MPU view', C.red], [6, 'overrun', 'a Job runs out of its budget', C.red],
  [7, 'deadline miss', 'a Job finishes after its deadline', C.red], [9, 'MIT violation', 'a release inside the MIT, deferred', C.amber],
  [10, 'operating end', 'the operating duration is over', C.slate], [12, 'protocol violation', "a role's state is not stored", C.red], [16, 'Partition restart', 'its restart response runs', C.amber],
  [17, 'Partition stop', 'its stop response runs', C.amber], [18, 'safe state', 'the safe state is entered', C.slate],
  [19, 'Job ended', 'END_JOB cuts a Job short', C.amber], [25, 'Endpoint full', 'a send finds the box full', C.amber], [26, 'message rejected', 'validation rejects a message', C.red],
].map(([n, t, w, c]) => [n, t, w, c] as [number, string, string, string]);
export const F56: React.FC = () => {
  const S = useS();
  const TW = 330, TH = 150;
  const tx = (i: number) => 100 + (i % 5) * 346, ty = (i: number) => 236 + Math.floor(i / 5) * 168;
  const heads: [string, string, number][] = [['log_len', '11.04s', 300], ['log_kind', '12.72s', 700], ['log_task', '13.52s', 1100], ['log_partition', '14.08s', 1500]];
  return (
    <>
      <H color={C.slate} at="0.20s">The event log</H>
      <In at="1.52s" x={80} y={216} w={1760} h={530} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, background: rgba(C.slate, 0.06), border: `3px solid ${rgba(C.slate, 0.6)}`}} />
      </In>
      {KINDS.map(([n, t, w, c], i) => {
        const row = Math.floor(i / 5);
        return (
          <In key={n} at="4.08s" d={row * 10 + (i % 5) * 2} x={tx(i)} y={ty(i)} w={TW} h={TH} from="pop">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, background: rgba(c, 0.1), border: `2.5px solid ${rgba(c, 0.75)}`, padding: '12px 16px'}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
                <span style={{...txt(32, 800, c, true)}}>{n}</span><span style={{...txt(28, 700, C.text)}}>{t}</span>
              </div>
              <div style={{...txt(24, 500, C.dim), whiteSpace: 'normal', marginTop: 10, opacity: S.lin('7.00s', 10)}}>{w}</div>
            </div>
          </In>
        );
      })}
      <Illus x={1660} y={700} at="1.52s" />
      <Svg>
        {S.on('9.84s') ? (
          <g opacity={S.lin('9.84s', 10)}>
            <rect x={100} y={790} width={1720} height={60} rx={10} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={3} />
            {Array.from({length: 22}, (_, k) => <rect key={k} x={112 + k * 78} y={800} width={66} height={40} rx={6} fill={rgba(C.slate, k < 9 ? 0.3 : 0.06)} stroke={rgba(C.slate, 0.5)} strokeWidth={1.5} />)}
          </g>
        ) : null}
        {heads.map(([t, k, x]) => S.on(k) ? <polygon key={t} points={`${x},${858} ${x - 16},${884} ${x + 16},${884}`} fill={C.green} opacity={S.lin(k, 8)} /> : null)}
      </Svg>
      <Lb at="9.84s" x={100} y={752} s={24} c={C.dim} wt={600}>the log, read by the safe state</Lb>
      {heads.map(([t, k, x]) => <In key={t} at={k} x={x - 110} y={896} w={220} from="up"><div style={{textAlign: 'center'}}><Pill c={C.green} s={26} mono>{t}</Pill></div></In>)}
    </>
  );
};

// ---------------------------------------------------------------- S15-2: twelve symptoms, each drawing a line to its fix
type Fix = {s: React.ReactNode; f: React.ReactNode; k?: string; pre?: boolean};
const mo = (t: string, c: string = C.text, s = 24) => <span style={{...txt(s, 600, c, true)}}>{t}</span>;
const FIXES: Fix[] = [
  {s: <>{mo('[PR-xx]')} at a line</>, f: <>read the rule's rationale, {mo('docs/profile.md', C.lilac)}</>, k: '6.56s'},
  {s: mo('requires priority = …'), f: 'add the attribute', k: '9.44s'},
  {s: mo('write 10.ms()'), f: 'add the unit', k: '10.48s'},
  {s: 'generated files are stale', f: <>{mo('cargo xtask gen', C.green)}, commit gen/</>, k: '12.80s'},
  {s: <>{mo('E0499')} on a nested {mo('lock')}</>, f: 'read the value out first', k: '16.20s'},
  {s: 'the lint rejects a static', f: 'declare state or a resource', k: '20.96s'},
  {s: 'QEMU exits 2, no report', f: <>run through {mo('cargo xtask qemu', C.green)}</>, k: '25.60s'},
  {s: <>kind 2 at {mo('mmio::write')}</>, f: 'add the peripheral, or check the offset', k: '30.72s'},
  {s: <span style={{...txt(24, 600, C.text, true), letterSpacing: -0.8}}>rsk-entry binds exactly one Application</span>, f: <>one {mo('app-*', C.green)} feature per binary</>, pre: true},
  {s: <>Creusot fails on {mo('+')} or {mo('/')}</>, f: mo('saturating_add', C.green), k: '35.72s'},
  {s: 'the Analyzer FAILs a short task', f: 'read its B term', k: '40.48s'},
  {s: 'board count < QEMU count', f: 'compare the budget with the WCET record', k: '44.56s'},
];
export const F57: React.FC = () => {
  const S = useS();
  const CW = 570;
  const cx = (i: number) => 90 + Math.floor(i / 4) * 580, cy = (i: number) => 225 + (i % 4) * 192;
  return (
    <>
      <H color={C.red} at="0.20s">When something goes wrong</H>
      <Svg>
        {FIXES.map((it, i) => {
          const p = it.pre ? 1 : it.k ? S.ease(it.k, 12) : 0;
          return p > 0 ? <line key={i} x1={cx(i) + 40} y1={cy(i) + 70} x2={cx(i) + 40} y2={cy(i) + 70 + 34 * p} stroke={it.pre ? C.dim : C.green} strokeWidth={4} opacity={it.pre ? 0.5 * S.lin('0.80s', 10, 30) : 1} /> : null;
        })}
      </Svg>
      {FIXES.map((it, i) => {
        const on = it.pre ? 1 : it.k ? S.lin(it.k, 10, 6) : 0;
        return (
          <React.Fragment key={i}>
            <In at="0.80s" d={i * 2} x={cx(i)} y={cy(i)} w={CW} h={68} from="fade">
              <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, background: rgba(C.red, 0.08), border: `2px solid ${rgba(C.red, it.pre ? 0.3 : 0.6)}`, padding: '0 14px', display: 'flex', alignItems: 'center', ...txt(25, 600, C.text), opacity: it.pre ? 0.6 : 1}}><span style={{...txt(25, 600, C.text)}}>{it.s}</span></div>
            </In>
            <In at="0.80s" d={i * 2 + 4} x={cx(i)} y={cy(i) + 104} w={CW} h={68} from="fade">
              <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `2px ${on > 0.5 ? 'solid' : 'dashed'} ${on > 0.5 ? rgba(it.pre ? C.dim : C.green, 0.8) : rgba(C.line, 0.9)}`, background: on > 0.5 && !it.pre ? rgba(C.green, 0.08) : undefined, padding: '0 14px', display: 'flex', alignItems: 'center', ...txt(25, 600, it.pre ? C.dim : C.text)}}>
                <span style={{opacity: on, color: it.pre ? C.dim : C.text}}>{it.f}</span>
              </div>
            </In>
          </React.Fragment>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S15-3: three mission patches for three next experiments
const DOCS: [string, string][] = [['design.md', '2.40s'], ['requirements.md', '4.00s'], ['docs/profile.md', '4.80s'], ['docs/verification_plan.md', '7.48s'], ['docs/traceability_matrix.md', '8.96s'], ['apps/p1-demo/decl/src/lib.rs', '13.44s']];
const READS: [React.ReactNode, React.ReactNode, string][] = [
  ['Burns & Wellings', <i>Real-Time Systems and Programming Languages</i>, '16.48s'],
  ['Joseph & Pandya 1986 · Audsley et al. 1993', 'the original response-time papers', '18.16s'],
  ['Baker 1991', 'the Stack Resource Policy', '19.84s'],
  ['Honda, Yoshida & Carbone 2008', 'multiparty session types', '22.36s'],
  ['Ada Reference Manual §D.13 · the ISO Ravenscar guide', '', '24.56s'],
];
export const F58: React.FC = () => {
  const S = useS();
  const PY = 832, PR = 92;
  const px = [1150, 1430, 1710];
  const patch: [string, string][] = [['a chain across telemetry', '30.32s'], ['level B, END_JOB, a long Job', '34.32s'], ['a third partition on the triangle', '37.76s']];
  return (
    <>
      <H color={C.lilac} at="0.20s">Where to go next</H>
      <Lb at="1.28s" x={100} y={226} s={24} c={C.dim} wt={700}>in the repository</Lb>
      {DOCS.map(([t, k], i) => <In key={t} at={k} x={100} y={272 + i * 70} from="left"><Pill c={C.lilac} s={26} mono>{t}</Pill></In>)}
      <Lb at="16.48s" x={740} y={226} s={24} c={C.dim} wt={700}>for the theory</Lb>
      {READS.map(([a, b, k], i) => (
        <In key={k} at={k} x={740} y={272 + i * 92} w={1080} h={80} from="left">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.5)}`, borderLeft: `7px solid ${C.slate}`, padding: '6px 18px'}}>
            <div style={{...txt(26, 700, C.text)}}>{a}</div>
            {b ? <div style={{...txt(24, 500, C.dim)}}>{b}</div> : null}
          </div>
        </In>
      ))}
      <Svg>
        {S.on('27.92s') ? px.map((x, i) => {
          const fill = S.ease(patch[i][1], 14);
          return (
            <g key={i} opacity={S.lin('27.92s', 10, i * 3)}>
              <circle cx={x} cy={PY} r={PR} fill={rgba(C.hull, 0.04 + 0.08 * fill)} stroke={C.hull} strokeWidth={6} />
              <circle cx={x} cy={PY} r={PR - 14} fill="none" stroke={rgba(C.amber, 0.6 * fill)} strokeWidth={3} />
              {fill > 0 ? (
                <g opacity={fill}>
                  {i === 0 ? <>
                    <ellipse cx={x - 22} cy={PY} rx={30} ry={16} fill="none" stroke={C.amber} strokeWidth={6} />
                    <ellipse cx={x + 22} cy={PY} rx={30} ry={16} fill="none" stroke={C.amber} strokeWidth={6} />
                  </> : null}
                  {i === 1 ? <>
                    <path d={`M${x - 30},${PY - 40} L${x + 30},${PY - 40} L${x + 30},${PY + 6} Q${x},${PY + 44} ${x - 30},${PY + 6} Z`} fill={rgba(C.rose, 0.3)} stroke={C.rose} strokeWidth={4} />
                    <Tx x={x} y={PY + 8} s={36} c={C.rose} w={800}>B</Tx>
                  </> : null}
                  {i === 2 ? <>
                    <path d={`M${x},${PY - 40} L${x + 38},${PY + 28} L${x - 38},${PY + 28} Z`} fill="none" stroke={C.lilac} strokeWidth={4} />
                    {[[x, PY - 40, C.sky], [x + 38, PY + 28, C.sand], [x - 38, PY + 28, C.rose]].map(([a, b, c], k) => <circle key={k} cx={a as number} cy={b as number} r={11} fill={c as string} />)}
                  </> : null}
                </g>
              ) : null}
            </g>
          );
        }) : null}
      </Svg>
      {patch.map(([t, k], i) => <Lb key={t} at={k} x={px[i]} w={260} center y={PY + PR + 12} s={24} c={C.text} wt={700} wrap>{t}</Lb>)}
      <Lb at="27.92s" x={740} y={PY - 60} s={30} c={C.amber} wt={800}>three experiments</Lb>
      <Lb at="27.92s" x={740} y={PY - 22} s={30} c={C.amber} wt={800}>to try next</Lb>
      <Illus x={740} y={PY + 40} at="27.92s" />
    </>
  );
};
