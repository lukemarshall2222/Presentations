// Chapters 6 and 7: the rest of the toolbox; close.
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, FONT, MONO, In, T, H, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, GoalChip, Code, W, B, Lb, M, Term, TagBox, MiniScreen, FoldingScreen, Dinghy, Svg, lerp, clamp01, useBump, MINE, MARK, INK, WOOD, WOOD2, BRASS, STEEL, PAPER} from './_shared';
import {Sea} from './a';

const TOOL = C.violet;
// ---------------------------------------------------------------- S0601 A pair of tinted spectacles
const SNIP = ['let f (x: int) : int', '  requires { x > 0 }', '  ensures  { result > x }', '= x + 1'];
const tint = (t: string) => t.split(/(\b(?:let|int)\b|\b(?:requires|ensures)\b|\{[^}]*\}|\b\d+\b)/).map((p, i) => {
  if (/^\{/.test(p)) return <span key={i} style={{color: '#7fb2ff'}}>{p.split(/(\b\d+\b)/).map((q, j) => <span key={j} style={/^\d+$/.test(q) ? {color: W.unknown} : undefined}>{q}</span>)}</span>;
  const c = /^(let|int)$/.test(p) ? W.proved : /^(requires|ensures)$/.test(p) ? '#7fb2ff' : /^\d+$/.test(p) ? W.unknown : '#dfe6fb';
  return <span key={i} style={{color: c, fontWeight: /^(let|int|requires|ensures)$/.test(p) ? 800 : 600}}>{p}</span>;
});
export const S0601: React.FC = () => {
  const S = useS();
  const down = S.ease('emacs', 26), lens = [S.lin('emacs', 12, 20), S.lin('vim', 14)];
  const LX = [170, 1030], LY = 296, LW = 720, LH = 320;
  const dy = (1 - down) * -420;
  return (
    <>
      <H color={TOOL}>Editor modes</H>
      <MiniScreen i={3} />
      <Illus x={620} y={142} />
      {LX.map((x, i) => (
        <React.Fragment key={i}>
          <B x={x + 60} y={LY + 52} style={{fontFamily: MONO, fontSize: 38, lineHeight: 1.45, whiteSpace: 'pre', color: '#7d8699', opacity: S.lin('snip', 12) * (1 - lens[i])}}>{SNIP.join('\n')}</B>
          {lens[i] > 0 ? <B x={x + 60} y={LY + 52} style={{fontFamily: MONO, fontSize: 38, lineHeight: 1.45, whiteSpace: 'pre', opacity: lens[i]}}>{SNIP.map((t, j) => <div key={j}>{tint(t)}</div>)}</B> : null}
        </React.Fragment>
      ))}
      {S.on('emacs') ? (
        <div style={{opacity: clamp01(down * 3)}}>
          <Svg>
            <g transform={`translate(0,${dy})`} fill="none">
              {LX.map((x, i) => <rect key={i} x={x} y={LY} width={LW} height={LH} rx={120} stroke={BRASS} strokeWidth={14} fill={rgba(i ? '#5b9dff' : '#b08cff', 0.05 + 0.06 * lens[i])} />)}
              <path d={`M${LX[0] + LW},${LY + 130} Q960,${LY + 60} ${LX[1]},${LY + 130}`} stroke={BRASS} strokeWidth={16} />
              <path d={`M${LX[0]},${LY + 120} L80,${LY + 96} M${LX[1] + LW},${LY + 120} L1840,${LY + 96}`} stroke={BRASS} strokeWidth={14} strokeLinecap="round" />
            </g>
          </Svg>
        </div>
      ) : null}
      <Lb at="emacs" d={18} x={LX[0]} y={636} w={LW} center s={34} wt={800} c={BRASS}>Emacs: <M>why3.el</M></Lb>
      <Lb at="vim" d={4} x={LX[1]} y={636} w={LW} center s={34} wt={800} c={BRASS}>Vim: configuration files</Lb>
      <In at="dir" x={170} y={746} from="up"><Code lang="shell" size={34} w={720} code={'$ why3 --print-datadir'} /></In>
      {S.on('dir', 18) ? <In at="dir" d={18} x={196} y={862} from="fade"><div style={{display: 'flex', alignItems: 'center', gap: 20}}><svg width={78} height={60}><path d="M4,10 H30 L38,18 H74 V56 H4 Z" fill={BRASS} stroke="#7d6021" strokeWidth={4} strokeLinejoin="round" /></svg><span style={{fontFamily: FONT, fontSize: 31, fontWeight: 700, color: C.text}}>the shared data directory</span></div></In> : null}
      <In at="opam" x={1030} y={746} from="up">
        <div style={{width: 720, boxSizing: 'border-box', background: rgba(TOOL, 0.1), border: `2px solid ${rgba(TOOL, 0.6)}`, borderRadius: 16, padding: '18px 26px', color: C.text, fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.4}}>
          <span style={{color: TOOL, fontWeight: 800}}>With opam</span><br />Emacs mode: in opam's shared Emacs folder
          <div style={{opacity: S.lin('setup', 10), marginTop: 10}}>package <M c={C.gold}>user-setup</M> connects the two</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0602 A shoehorn
const Horn: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 250, height: 190, opacity: o}}>
    <svg width={250} height={190} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d="M2,34 C26,96 60,120 120,124 L214,132 C244,136 244,180 212,180 L110,172 C36,166 4,110 2,34 Z" fill="#c9a066" stroke="#6b4424" strokeWidth={5} strokeLinejoin="round" /><circle cx={216} cy={156} r={9} fill={C.bg} />
    </svg>
    <div style={{position: 'absolute', left: 92, top: 130, width: 110, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, lineHeight: '36px', color: INK, transform: 'rotate(4deg)'}}>Tab</div>
  </div>
);
export const S0602: React.FC = () => {
  const S = useS();
  const s = 60, cw = s * 0.6, X = 190;
  const line = (y: number, pre: string, rest: string, k: string, show: number) => {
    const p = S.ease(k, 26, 10), hin = S.ease(k, 14), out = S.lin(k, 12, 50);
    const x1 = X + 40 + pre.length * cw;
    return (
      <>
        <B x={X} y={y} w={1540} h={116} style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, opacity: show}} />
        <B x={X + 40} y={y + 18} style={{fontFamily: MONO, fontSize: s, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.3, opacity: show}}><span style={{color: W.comment}}>$ </span>{pre.slice(2)}</B>
        <B x={x1} y={y + 18} w={rest.length * cw * p + 2} h={90} style={{overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: s, fontWeight: 600, color: W.proved, whiteSpace: 'pre', lineHeight: 1.3}}>{rest}</div></B>
        <B x={x1 + rest.length * cw * p + 4} y={y + 24} w={6} h={66} style={{background: C.text, opacity: show * 0.8}} />
        {hin > 0 && out < 1 ? <Horn x={lerp(x1 + 300, x1 - 8 + rest.length * cw * p, hin)} y={y + 26 + out * 30} o={clamp01(hin * 2) * (1 - out)} /> : null}
      </>
    );
  };
  return (
    <>
      <H color={TOOL}>Shell completion</H>
      {line(244, '$ why3 rea', 'lize', 'tab', S.lin('comp', 12))}
      {line(424, '$ why3 realize --dr', 'iver', 'opt', S.lin('opt', 10, -8))}
      <TagBox at="bash" x={190} y={640} c={C.teal} s={28}>bash: from Why3's sources</TagBox>
      <In at="bash" x={190} y={696} from="up"><Code lang="shell" size={31} w={1540} code={'$ sudo make install-bash'} style={{padding: '14px 26px'}} /></In>
      <TagBox at="copy" x={190} y={806} c={C.teal} s={28}>or copy it directly</TagBox>
      <In at="copy" x={190} y={862} from="up"><Code lang="plain" size={30} w={1540} tag="" code={'$ sudo /usr/bin/install -c `why3 --print-datadir`/bash/why3 /etc/bash_completion.d'} style={{padding: '14px 26px'}} /></In>
      <TagBox at="copy" d={16} x={1130} y={640} c={C.slate} s={28}>zsh: file in the same data directory</TagBox>
    </>
  );
};

// ---------------------------------------------------------------- S0603 An incubator
export const S0603: React.FC = () => {
  const S = useS();
  const lit = S.ease('conf', 20, 16), yes = S.lin('yes', 10);
  const X = 100, Y = 250;
  const eggs = [{t: 'apron', k: 'opam', g: 'opam', c: W.proved}, {t: 'camllib', k: 'opam', g: 'opam', c: W.proved}, {t: 'fixpoint', k: 'src', g: 'build from source', c: W.unknown}];
  const sw = (k: string, y: number, t: React.ReactNode) => { const p = S.ease(k, 12); return (
    <B x={1000} y={y} w={820} h={84} style={{background: rgba(W.proved, 0.04 + 0.12 * p), border: `2px solid ${p > 0.5 ? W.proved : C.line}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 24, paddingLeft: 24, opacity: 0.25 + 0.75 * p}}>
      <span style={{position: 'relative', width: 84, height: 44, borderRadius: 22, background: p > 0.5 ? W.proved : '#3a4468', display: 'inline-block'}}><span style={{position: 'absolute', left: 5 + 40 * p, top: 5, width: 34, height: 34, borderRadius: 17, background: '#f1f4ff'}} /></span>
      <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre'}}>{t}</span></B>
  ); };
  return (
    <>
      <H color={TOOL}>An experimental invariant finder</H>
      <Illus x={1620} y={140} />
      <div style={{opacity: S.lin('inc', 12)}}>
        {/* glass case */}
        <B x={X} y={Y} w={840} h={520} style={{borderRadius: 26, border: `10px solid ${STEEL}`, background: `radial-gradient(circle at 50% 10%, ${rgba('#ffcf7a', 0.06 + 0.42 * lit)}, ${rgba('#1b2444', 0.9)} 75%)`}} />
        <Svg>
          <path d={`M${X + 420},${Y + 8} V${Y + 60}`} stroke={STEEL} strokeWidth={8} /><circle cx={X + 420} cy={Y + 88} r={30} fill={lit > 0.3 ? '#ffe7a8' : '#4a5478'} stroke={STEEL} strokeWidth={5} />
          <path d={`M${X + 60},${Y + 40} L${X + 30},${Y + 250}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.16} />
        </Svg>
        <B x={X} y={Y + 520} w={840} h={196} style={{background: 'linear-gradient(180deg, #39445f, #28314c)', borderRadius: '0 0 26px 26px', border: `6px solid ${STEEL}`, borderTop: 'none'}} />
        <B x={X + 10} y={Y + 132} w={820} style={{textAlign: 'center', fontSize: 31, fontWeight: 800, color: lit > 0.5 ? '#ffe7a8' : C.slate}}>invariant inference <span style={{color: W.unknown}}>(experimental)</span></B>
      </div>
      <B x={X + 40} y={Y + 418} w={760} h={26} style={{background: WOOD, borderRadius: 8, opacity: S.lin('inc', 12)}} />
      {eggs.map((e, i) => {
        const p = S.sp('three', i * 8, {damping: 12}), x = X + 160 + i * 260;
        return S.on('three', i * 8) ? (
          <div key={e.t} style={{position: 'absolute', left: x - 92, top: Y + 206 - (1 - p) * 60, width: 184, height: 216, opacity: clamp01(p * 2), color: INK}}>
            <svg width={184} height={216}><path d="M92,4 C150,4 178,100 178,138 C178,186 140,212 92,212 C44,212 6,186 6,138 C6,100 34,4 92,4 Z" fill={lit > 0.5 ? '#fff0cf' : '#e9dfc8'} stroke="#a98d56" strokeWidth={5} /></svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: 112, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800}}>{e.t}</div>
          </div>
        ) : null;
      })}
      {eggs.map((e, i) => <In key={e.t} at={e.k} d={i === 1 ? 8 : 0} x={X + 160 + i * 260 - 130} y={Y + 454} w={260} from="pop"><div style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: e.c, background: rgba(e.c, 0.16), border: `2px solid ${e.c}`, borderRadius: 8, padding: '3px 12px', whiteSpace: 'nowrap'}}>{e.g}</span></div></In>)}
      {/* the display */}
      <B x={X + 60} y={Y + 546} w={720} h={144} style={{background: '#081a12', border: `4px solid ${rgba(W.proved, 0.3 + 0.5 * lit)}`, borderRadius: 12, opacity: S.lin('inc', 12), padding: '12px 22px', fontFamily: MONO, fontSize: 29, fontWeight: 600, lineHeight: 1.4, whiteSpace: 'pre', color: '#9be8bd'}}>
        {lit > 0.6 ? <>{'Components\n'}<span style={{opacity: 0.35 + 0.65 * yes}}>{'    Invariant inference(exp): '}<span style={{background: rgba(W.proved, 0.6 * yes), color: yes > 0.5 ? '#fff' : undefined, fontWeight: 800, borderRadius: 5}}>yes</span></span></> : null}
        {lit > 0.6 ? <span style={{position: 'absolute', right: 18, top: 10, fontFamily: FONT, fontStyle: 'italic', fontSize: 24, color: '#6fae8c'}}>example output</span> : null}
      </B>
      <Term at="inc" d={10} x={1000} y={250} w={820} word="abstract interpretation">computing facts about a program by running it on approximate values</Term>
      <TagBox at="inc" d={30} x={1000} y={362} s={28} c={W.unknown}>work in progress · not built by default</TagBox>
      <In at="conf" x={1000} y={456} from="right"><Code lang="shell" size={34} w={820} title="then build Why3 with it" code={'$ ./configure --enable-infer'} /></In>
      <Lb at="on" x={1000} y={640} s={30} c={C.slate} wt={800}>turn it on, either way:</Lb>
      {S.on('conf') ? <div style={{opacity: S.lin('conf', 10)}}>{sw('on', 694, '--debug=infer:loop')}{sw('attr', 796, <>let f <span style={{color: W.ghost}}>[@infer]</span> …</>)}</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0604 Rain into three ponds (effect: rainFall)
type Drop = {t: string; x: number; y: number; k: string; d: number; dim?: boolean; c?: string; ring?: boolean};
const FSZ = 25, dw = (t: string) => t.length * FSZ * 0.6 + 26;
const flow = (names: [string, boolean?][], x: number, y: number, w: number, k: string, d0: number, c?: string): Drop[] => {
  let cx = x, cy = y;
  return names.map(([t, dim], i) => { const W0 = dw(t); if (cx + W0 > x + w) { cx = x; cy += 46; } const r = {t, x: cx, y: cy, k, d: d0 + i * 7, dim, c}; cx += W0 + 12; return r; });
};
const P1 = {x: 40, w: 940}, P2 = {x: 1000, w: 400}, P3 = {x: 1420, w: 460}, PY = 500;
const DROPS: Drop[] = [
  ...flow([['case_split', true], ['stop_split', true], ['induction', true], ['rewrite', true]], 110, 576, 400, 'g1', 0),
  ...flow([['vc:sp'], ['vc:wp'], ['vc:divergent'], ['vc:keep_precondition']], 560, 576, 400, 'g2', 0),
  ...flow([['extraction:*'], ['java:*'], ['cfg:stackify', true], ['cfg:subregion_analysis', true]], 110, 758, 420, 'g3', 0),
  ...flow([['model_trace', true], ['infer', true], ['inline:trivial', true]], 560, 758, 350, 'g3', 30),
  {t: 'vc:annotation', x: 290, y: 918, k: 'never', d: 0, ring: true}, {t: 'vc:white_box', x: 530, y: 918, k: 'never', d: 10, ring: true},
  ...[['realized_theory', 1], ['compute_max_steps', 1], ['rewrite', 1], ['rewrite_def', 1], ['keep:literal', 1], ['vc:proved_wf', 0]].map(([t, dim], i) => ({t: t as string, x: 1200 - dw(t as string) / 2, y: [600, 652, 704, 756, 808, 860][i], k: 'metas', d: i * 8, dim: !!dim && i > 0, c: i === 0 ? MARK : undefined})),
  ...['infer:loop', 'infer:print_cfg', 'infer:print_ai_result', 'print:inferred_invs', 'print:domains_loop', 'stack_trace'].map((t, i) => ({t, x: 1650 - dw(t) / 2, y: [600, 652, 704, 756, 808, 860][i], k: 'flags', d: i * 8})),
];
export const S0604: React.FC = () => {
  const S = useS(); const bump = useBump();
  const stop = S.lin(S.dur - 34, 20), rainO = S.lin('rain', 16) * (1 - stop);
  const pond = (p: {x: number; w: number}, name: string, k: string) => (
    <g opacity={0.4 + 0.6 * S.lin(k, 12)}>
      <rect x={p.x} y={PY} width={p.w} height={490} rx={130} fill="#123255" stroke="#3f6ea3" strokeWidth={6} /><rect x={p.x + 16} y={PY + 14} width={p.w - 32} height={462} rx={118} fill="#173f6a" />
      <rect x={p.x + p.w / 2 - 5} y={PY - 24} width={10} height={60} fill={WOOD} />
    </g>
  );
  const sign = (p: {x: number; w: number}, name: string, k: string) => <B x={p.x + p.w / 2 - 130} y={PY - 74} w={260} style={{textAlign: 'center', background: PAPER, color: INK, border: `4px solid ${WOOD}`, borderRadius: 8, fontSize: 32, fontWeight: 800, padding: '4px 0', opacity: S.lin('rain', 10), boxShadow: S.on(k) ? `0 0 0 4px ${rgba(C.gold, 0.5 * S.lin(k, 10))}` : undefined}}>{name}</B>;
  const raft = (x: number, y: number, t: string, k: string, d = 0) => <Lb at={k} d={d} x={x} y={y} s={25} wt={800} c="#9cc4ff">{t}</Lb>;
  const nd = S.lin('nodesc', 16);
  return (
    <>
      <H color={TOOL}>Attributes, metas, debug flags</H>
      {/* sparse rain falls behind the ponds and stops when the narration does */}
      <Fx x={0} y={214} w={1920} h={300} effects={rainO > 0.01 ? [rainFall({time: Math.min(10, 1 + (S.f - S.at('rain')) / 30 % 8), drops: 1500, size: 1.7, speed: 1500, color: '#9cc4ff', opacity: 0.5 * rainO, appearance: 'soft-solid', seed: 16})] : []} style={{maskImage: 'linear-gradient(180deg, transparent, #000 35%)', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 35%)'}}><div style={{width: 1920, height: 300}} /></Fx>
      <Svg>{pond(P1, 'attributes', 'attr')}{pond(P2, 'metas', 'metas')}{pond(P3, 'debug flags', 'flags')}</Svg>
      {sign(P1, 'attributes', 'attr')}{sign(P2, 'metas', 'metas')}{sign(P3, 'debug flags', 'flags')}
      <Lb at="attr" x={100} y={428} s={28} c={W.ghost} mono wt={700}>[@…]</Lb>
      {raft(112, 538, 'splitting and induction', 'g1')}{raft(562, 538, 'VC generation', 'g2')}{raft(112, 720, 'extraction and code', 'g3')}{raft(562, 720, 'other', 'g3', 30)}
      {DROPS.map((d, i) => {
        if (!S.on(d.k, d.d)) return null;
        const t = S.f - S.at(d.k, d.d), p = interpolate(t, [0, 13], [0, 1], {...CL, easing: (u: number) => u * u});
        const rip = interpolate(t, [13, 34], [0, 1], CL), W0 = dw(d.t);
        const glow = d.t === 'realized_theory' ? S.lin('rt', 12) : 0;
        const col = d.ring ? W.invalid : d.c ?? '#eaf2ff';
        return (
          <React.Fragment key={i}>
            {rip > 0 && rip < 1 ? <B x={d.x - 30 * rip} y={d.y - 14 * rip} w={W0 + 60 * rip} h={42 + 28 * rip} style={{borderRadius: 60, border: `3px solid ${rgba('#9cc4ff', 0.7 * (1 - rip))}`}} /> : null}
            <B x={d.x} y={lerp(230, d.y, p) + (p >= 1 ? 1.5 * Math.sin((t + i * 9) / 16) * (1 - stop) : 0)} w={W0} h={42} style={{borderRadius: 21, background: d.ring ? '#3a1a22' : glow > 0 ? '#16482f' : '#0d2340', border: `${d.ring ? 4 : 2}px solid ${d.ring ? W.invalid : glow > 0 ? MARK : rgba('#9cc4ff', 0.55)}`, fontFamily: MONO, fontSize: FSZ, fontWeight: 700, textAlign: 'center', lineHeight: d.ring ? '33px' : '37px', color: glow > 0.5 ? '#baf5d2' : col, opacity: d.dim ? 1 - 0.55 * nd : 1, whiteSpace: 'nowrap', boxShadow: glow > 0 ? `0 0 ${26 * glow}px ${rgba(MARK, 0.8)}` : undefined}}>{d.t}</B>
          </React.Fragment>
        );
      })}
      <Lb at="never" d={14} x={140} y={923} s={26} c={W.invalid} wt={800}>internal:</Lb>
      <Lb at="metas" d={56} x={1030} y={908} w={340} center s={24} c="#9cc4ff">declares a well-founded relation's proof</Lb>
      <In at="list" x={1230} y={284} from="down"><Code lang="shell" size={32} w={590} code={'$ why3 --list-debug-flags'} style={{boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}} /></In>
      <Lb at="nodesc" x={100} y={300} s={30} c={C.slate} wt={700}>dimmed: listed by name only, no description</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0701 Close: sail and oars
const MiniHouse: React.FC<{o: number}> = ({o}) => (
  <svg width={250} height={220} viewBox="0 0 250 220" style={{position: 'absolute', left: 424, top: 176, opacity: o}}>
    <path d="M4,82 L124,14 L244,82 Z" fill="#7c3f3f" stroke={WOOD2} strokeWidth={5} /><rect x={18} y={82} width={212} height={126} fill="#f0e2c4" stroke={WOOD2} strokeWidth={6} /><path d="M124,82 V146 M18,146 H230" stroke={WOOD2} strokeWidth={6} />
    {[[36, 92], [142, 92]].map(([x, y], i) => <g key={i}><path d={`M${x},${y} h14 l-8,8 v38 l8,6 h-14 Z`} fill="#8f4a4a" stroke="#4a2020" strokeWidth={2} /><text x={x + 48} y={y + 38} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#1f7f4c">✓</text></g>)}
    <rect x={60} y={176} width={60} height={8} fill={WOOD} /><path d="M68,184 V204 M112,184 V204" stroke={WOOD} strokeWidth={5} />
  </svg>
);
export const S0701: React.FC = () => {
  const S = useS();
  const going = S.ease('sail', 260), real = S.ease('real', 18);
  const fold = (i: number) => 1 - S.ease('regen', 16, (3 - i) * 9);
  const end = S.lin('regen', 20, 44);
  const icon = (k: string, x: number, kid: React.ReactNode, t: string) => S.on(k) ? (
    <In at={k} x={x} y={930} from="pop"><div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#16203c', border: `3px solid ${BRASS}`, borderRadius: 12, padding: '7px 14px', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>{kid}{t}</div></In>
  ) : null;
  return (
    <>
      <div style={{opacity: 1 - end}}><In at={0} x={0} y={66} w={1920} from="fade"><T s={88} w={800} center lh={1}>When Automation Runs Out</T></In></div>
      <div style={{opacity: S.lin(0, 16) * 0.95}}><FoldingScreen x={950} y={250} k={0.66} open={[0, 1, 2, 3].map(fold)} lit={[1, 1, 1, 1]} /></div>
      <Sea y={860} />
      <Svg>{[0, 1, 2].map(i => <path key={i} d={`M${130 + going * 120 - i * 80},${880 + i * 12} q-40,12 -80,0`} fill="none" stroke="#cfe0ff" strokeWidth={5} strokeLinecap="round" opacity={0.6 * (1 - i * 0.25)} />)}</Svg>
      <div style={{opacity: S.lin(0, 12)}}>
        <Dinghy x={50 + going * 120} y={290} fill={0.94} oars={1} shipped names={[1, 1, 1].map(() => 1 - real)} chip={<GoalChip name="goal" status="proved" from="unknown" at={S.at('rep', 4)} size={34} />}
          inset={real > 0 ? <MiniHouse o={real} /> : null} />
      </div>
      {icon('r1', 250, <svg width={74} height={30}><rect x={0} y={4} width={24} height={22} rx={4} fill="#4f7fa8" /><rect x={50} y={4} width={24} height={22} rx={4} fill="#4f7fa8" /><rect x={26} y={12} width={22} height={7} rx={3} fill={BRASS} /></svg>, 'empty lines')}
      {icon('r2', 700, <svg width={54} height={36}><rect x={2} y={0} width={5} height={36} fill="#d9b98a" /><rect x={7} y={2} width={44} height={20} rx={4} fill="#123a27" stroke={MARK} strokeWidth={3} /></svg>, 'marker comments')}
      {icon('r3', 1190, <span style={{fontFamily: MONO, color: W.invalid, textDecoration: 'line-through'}}>(* Qed *)</span>, 'a few words kept out')}
    </>
  );
};
