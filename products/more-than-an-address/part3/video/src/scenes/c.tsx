// "Keeping count".
import React from 'react';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, H, In, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {PassBoard, hookAt, Person, Palm, RedLamp, Drip, Board, Stool, Tx, lerp, cl, smooth, keys, mono, COATS, PAPER, INK, STEEL, STEEL_L, WATER, Pt} from '../world';
import {Wall} from './a';
import {REF_BLOCK, CELL_COUNTS, OUT_COUNTS, SEND_TWICE, PANIC_AT, ALREADY, REF_QUIZ_MAIN, CELL_QUIZ_MAIN, CELL_QUIZ_FIXED_MAIN, OUT_REF_QUIZ, PANIC_MAIN, OUT_CELL_QUIZ_FIXED, E0277} from '../code';

const Arrowish: React.FC<{t: string; a: string; c?: string}> = ({t, a, c = C.teal}) => (
  <div style={{fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}><span style={{color: C.blue}}>{t}</span> <span style={{color: C.dim}}>⇒</span> <span style={{color: c}}>{a}</span></div>
);

// ------------------------------------------------------------------ S0301 Ref and RefMut
export const S0301: React.FC = () => {
  const S = useS();
  const BX = 90, BY = 300;
  const V: Pt[] = [[1300, 980], [1620, 980]];
  const chest = (i: number): Pt => [V[i][0] - 10, V[i][1] - 0.85 * 250];
  const out0 = S.lin('gives', 30, 10);
  const out1 = S.lin('counts', 30, 4) - S.lin('back', 26, 6);
  const readers = (S.on('gives', 36) ? 1 : 0) + (S.f >= S.at('counts', 30) && S.f < S.at('back', 26) ? 1 : 0);
  const g = rustGeom(1160, 232, 30);
  return (<>
    <Wall />
    <H>What <span style={{fontFamily: mono}}>borrow</span> hands you</H>
    <Svg>
      {V.map((v, i) => <g key={i} opacity={S.ease(i ? 'counts' : 'gives', 16, -20)}><Person x={v[0]} y={v[1]} s={0.85} cap={null} color={COATS[i + 2]} hair={['#3a2a20', '#6b4a2a'][i]} /></g>)}
      <PassBoard x={BX} y={BY} readers={readers} writer={false} out={[out0, out1]} to={[chest(0), chest(1)]} glowW={S.ease('refmut', 10) * (1 - S.lin('counts', 12))} />
    </Svg>
    <RustCard x={1160} y={232} s={30} at="gives" d={-8} code={REF_BLOCK} lineAt={[undefined, 'counts', 'counts', 'counts']} hl={[{line: 0, at: 'gives', from: 4, to: 7, out: 'counts'}, {line: 2, at: 'counts', from: 8, to: 11, out: 'back'}, {line: 3, at: 'back', from: 0, to: 1, color: C.gold}]} />
    <Illus x={1160} y={g.lineTop(4) + 30} t="illustration" o={S.ease('gives', 10, 4)} />
    <In at="gives" d={10} x={1160} y={520}><Arrowish t="borrow()" a="Ref<T>" /></In>
    <In at="refmut" x={1160} y={576}><Arrowish t="borrow_mut()" a="RefMut<T>" c={C.red} /></In>
  </>);
};

// ------------------------------------------------------------------ S0302 Readers first
export const S0302: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const X0 = 140, X1 = 1780, LY = 920;
  // the strip of time: where "now" is, as the narration moves through the program
  const now = keys(S.f, [[A('two'), 300], [A('can'), 560], [A('no'), 620], [A('drop'), 640], [A('again'), 1020], [A('yes'), 1100], [A('rule'), 1300]], false);
  const ends = [keys(S.f, [[A('drop', 8), 0], [A('drop', 9), 1]]) > 0.5 ? 800 : null, keys(S.f, [[A('drop', 24), 0], [A('drop', 25), 1]]) > 0.5 ? 880 : null];
  const bar = (i: number) => { const x0 = 300 + i * 60; if (!S.on('two', i * 10)) return null; const x1 = Math.min(ends[i] ?? 1e9, Math.max(x0, now)); return <g key={i}><rect x={x0} y={LY - 110 + i * 44} width={x1 - x0} height={30} rx={15} fill={C.blue} opacity={0.85} /><Tx x={x0 + 14} y={LY - 87 + i * 44} s={22} a="start" c="#0e1a2a">{['one', 'two'][i]}</Tx>{ends[i] ? <rect x={x1 - 4} y={LY - 116 + i * 44} width={8} height={42} rx={3} fill="#e6e2d8" /> : null}</g>; };
  const probe = (x: number, at: string, back: string, ans: string, ok: boolean) => {
    const dn = keys(S.f, [[A(at), 0], [A(at, 22), 1], [A(back), 1], [A(back, 20), 0]]);
    if (!S.on(at)) return null;
    const y = lerp(720, LY - 40, dn);
    return <g>
      <line x1={x} y1={690} x2={x} y2={y} stroke="#8b929e" strokeWidth={5} />
      <rect x={x - 14} y={y - 8} width={28} height={36} rx={6} fill="#c5ccd8" /><rect x={x - 4} y={y + 28} width={8} height={12} fill="#e6e2d8" />
      {S.on(back) ? <g opacity={S.ease(back, 10)}><rect x={x - 62} y={644} width={124} height={44} rx={10} fill={ok ? C.green : C.red} /><Tx x={x} y={676} s={28} m c="#101216">{ans}</Tx></g> : null}
    </g>;
  };
  return (<>
    <Wall />
    <H>Readers first</H>
    <RustCard x={80} y={230} s={24} at="watch" code={CELL_COUNTS} hl={[{line: 2, at: 'two', from: 0, to: 24, out: 'can'}, {line: 3, at: 'two', d: 10, from: 0, to: 24, out: 'can'}, {line: 5, at: 'asks', from: 30, to: 50, out: 'drop'}, {line: 7, at: 'drop', from: 0, to: 9, out: 'yes'}, {line: 8, at: 'drop', d: 16, from: 0, to: 9, out: 'yes'}, {line: 9, at: 'again', from: 30, to: 50, out: 'rule'}]} />
    <TerminalCard x={1220} y={230} s={26} at="can" d={-30} cmdAt={A('can', -26)} lines={[{t: OUT_COUNTS.split('\n')[0], at: 'can', d: 2}, {t: OUT_COUNTS.split('\n')[1], at: 'no', c: C.red}, {t: OUT_COUNTS.split('\n')[2], at: 'yes', c: C.green}]} />
    <Illus x={1220} y={460} t="for example" o={S.ease('can', 10)} />
    <Svg>
      <line x1={X0} y1={LY} x2={X1} y2={LY} stroke={C.line} strokeWidth={4} /><path d={`M${X1},${LY} l-16,-9 v18 Z`} fill={C.line} />
      <Tx x={X1} y={LY + 40} s={22} a="end" c={C.dim}>time</Tx>
      {[0, 1].map(bar)}
      {probe(560, 'can', 'no', 'false', false)}
      {probe(1020, 'again', 'yes', 'true', true)}
    </Svg>
    <In at="rule" x={1220} y={640}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.gold}}>many readers, or one writer</span></In>
  </>);
};

// ------------------------------------------------------------------ S0303 Two writers
export const S0303: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const g = rustGeom(80, 232, 26);
  const CX = 1180, CY = 560, CW = 600, CH = 380;
  const h1 = keys(S.f, [[A('left'), 0], [A('left', 26), 1]]);
  const h2 = keys(S.f, [[A('second'), 0], [A('second', 16), 1]]);
  const split = S.f >= A('second', 14) && S.f < A('second', 24) ? 1 : 0;
  const shut = S.lin('second', 8, 24), lamp = S.f >= A('second', 24) ? 1 - 0.6 * S.lin('panics', 40, 30) : 0;
  const hatch = 1 - shut;
  const list = (
    <svg width={CW - 80} height={220} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={CW - 80} height={220} fill="#13232a" />
      <rect x={60} y={24} width={CW - 200} height={170} rx={6} fill={PAPER} />
      <text x={84} y={64} fontFamily={mono} fontSize={24} fontWeight={700} fill={INK}>sent_messages</text>
      {[0, 1, 2].map(i => <line key={i} x1={84} x2={CW - 170} y1={100 + i * 30} y2={100 + i * 30} stroke="#b8ad94" strokeWidth={2} />)}
    </svg>
  );
  const tg = termGeom(80, 620, 26);
  return (<>
    <Wall />
    <H>Two writers</H>
    <RustCard x={80} y={232} s={26} at="now" code={SEND_TWICE} hl={[{line: 1, at: 'two', from: 4, to: 56, out: 'compiles'}, {line: 2, at: 'two', d: 8, from: 4, to: 56, out: 'compiles'}, {line: 1, at: 'left', from: 44, to: 56, out: 'second'}, {line: 2, at: 'second', from: 44, to: 56, color: C.red}]} />
    {S.on('compiles') ? <div style={{position: 'absolute', left: 1100, top: 250, opacity: S.ease('compiles', 8) * (1 - S.lin('second', 8)), fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.bg, background: C.green, padding: '8px 22px', borderRadius: 12}}>compiled ✓</div> : null}
    <Svg>
      <RedLamp x={CX + CW / 2} y={360} on={lamp} glow={700} />
      <g opacity={S.ease('stand', 14)}>
        <rect x={CX} y={CY} width={CW} height={CH} rx={12} fill={STEEL} /><rect x={CX + 24} y={CY + 24} width={CW - 48} height={CH - 48} fill="#0b151b" />
        <rect x={CX + 24} y={CY + 24} width={CW - 48} height={CH - 48} fill="#9fd2df" opacity={0.08} />
        <rect x={CX} y={CY - 16} width={CW} height={18} rx={4} fill="#3a414d" />
        <g transform={`rotate(${-hatch * 64},${CX + 170},${CY - 8})`}><rect x={CX + 170} y={CY - 18} width={240} height={20} rx={3} fill="#55606f" /></g>
      </g>
    </Svg>
    {S.on('stand') ? <Fx x={CX + 40} y={CY + 100} w={CW - 80} h={220} effects={split ? [chromaticAberration({amount: 16, angle: 0})] : []} style={{opacity: S.ease('stand', 14)}}>{list}</Fx> : null}
    <Svg>
      {h1 > 0 && shut < 1 ? <g opacity={1 - shut} transform={`translate(0,${(1 - h1) * -260 - shut * 300})`}><Palm x={CX + 250} y={CY + 30} rot={180} s={0.9} sleeve="#5d6b8a" /></g> : null}
      {h2 > 0 && shut < 1 ? <g opacity={1 - shut} transform={`translate(0,${(1 - h2) * -260 - shut * 300})`}><Palm x={CX + 360} y={CY + 50} rot={180} s={0.9} sleeve="#8a5d5d" /></g> : null}
      {S.on('panics') ? <path d={`M${tg.colX(23)},${tg.lineTop(1) + 4} C${tg.colX(23)},${g.lineY(2) + 160} ${g.colX(50)},${g.lineY(2) + 120} ${g.colX(50)},${g.lineY(2) + 22}`} stroke={C.red} strokeWidth={3} fill="none" strokeDasharray="8 6" opacity={S.ease('panics', 12, 10)} /> : null}
    </Svg>
    <TerminalCard x={80} y={620} s={26} w={900} at="run" cmd="cargo test" cmdAt={A('run', 4)} lines={[{t: PANIC_AT, at: 'panics', c: C.red}, {t: ALREADY, at: 'panics', d: 4, c: C.red}]} />
    <Illus x={80} y={850} t="output trimmed" o={S.ease('panics', 10, 6)} />
  </>);
};

// ------------------------------------------------------------------ S0304 Read, then push (pause)
export const S0304: React.FC = () => {
  const S = useS();
  const dim = useGapDim(), after = useAfterGap();
  const s = 28, LX = 110, RX = 940, Y = 240;
  const gl = rustGeom(LX, Y, s), gr = rustGeom(RX, Y, s);
  const fix = S.lin('block', 18);
  const vbar = (x: number, y0: number, y1: number, c: string, o = 1) => <rect x={x - 26} y={y0} width={12} height={Math.max(0, y1 - y0)} rx={6} fill={c} opacity={o} />;
  const lp = S.ease('sees', 20);
  const rp = S.ease('end', 30);
  const red = S.ease('end', 12, 30) * (1 - fix);
  // right bar: from the borrow (line 2) to the closing brace (line 6); after the fix, lines 3 to 5 of the new card
  const rTop = gr.lineTop(2) + 6, rEnd = lerp(gr.lineTop(2) + 10, gr.lineTop(7) - 6, rp);
  const fTop = gr.lineTop(3) + 6, fEnd = gr.lineTop(5) + gr.lh - 6;
  const braces = S.f >= S.at('block') && fix < 1;
  return (<>
    <Wall />
    <H>Read, then push</H>
    <div style={{opacity: 1}}>
      <RustCard x={LX} y={Y} s={s} at="catches" code={REF_QUIZ_MAIN} hl={[{line: 2, at: 'borrow', from: 4, to: 22, out: 'compiles'}, {line: 4, at: 'borrow', d: 30, from: 4, to: 17, out: 'compiles'}]} />
      {fix < 1 ? <RustCard x={RX} y={Y} s={s} at="cell" code={CELL_QUIZ_MAIN} style={{opacity: 1 - fix}} hl={[{line: 2, at: 'cell', d: 6, from: 4, to: 30, out: 'q'}, {line: 4, at: 'cell', d: 40, from: 4, to: 30, out: 'q'}, {line: 4, at: 'end', d: 30, from: 4, to: 30, color: C.red, out: 'block'}]} /> : null}
      {fix > 0 ? <RustCard x={RX} y={Y} s={s} at="block" code={CELL_QUIZ_FIXED_MAIN} style={{opacity: fix}} hl={[{line: 2, at: 'block', from: 4, to: 5, color: C.gold}, {line: 5, at: 'block', from: 4, to: 5, color: C.gold}]} /> : null}
    </div>
    {braces ? <Svg>{['{', '}'].map((b, i) => <Tx key={i} x={lerp(1840, gr.colX(4) + 8, smooth(S.lin('block', 16)))} y={(i ? gr.lineTop(5) : gr.lineTop(2)) + 34} s={34} m c={C.gold}>{b}</Tx>)}</Svg> : null}
    <Svg>
      {lp > 0 ? vbar(LX, gl.lineTop(2) + 6, lerp(gl.lineTop(2) + 10, gl.lineTop(3) + gl.lh - 6, lp), C.blue) : null}
      {rp > 0 && fix < 1 ? vbar(RX, rTop, rEnd, red > 0.5 ? C.red : C.blue, 1 - fix) : null}
      {fix > 0 ? vbar(RX, fTop, fEnd, C.blue, fix) : null}
    </Svg>
    <div style={{opacity: 1}}>
      <TerminalCard x={LX} y={690} s={24} w={640} at="ans" d={-24} cmdAt={S.at('ans', -20)} lines={[{t: OUT_REF_QUIZ.split('\n')[0], at: 'ans', d: 2}, {t: OUT_REF_QUIZ.split('\n')[1], at: 'ans', d: 6, c: C.green}]} />
      {fix < 1 ? <TerminalCard x={RX} y={690} s={24} w={820} at="ans" d={-24} cmdAt={S.at('ans', -20)} style={{opacity: 1 - fix}} lines={[{t: '3', at: 'ans', d: 2}, {t: PANIC_MAIN, at: 'ans', d: 6, c: C.red}, {t: ALREADY, at: 'ans', d: 8, c: C.red}]} /> : null}
      {fix > 0 ? <TerminalCard x={RX} y={690} s={24} w={820} at="block" cmdAt={S.at('block', 2)} style={{opacity: fix}} lines={[{t: OUT_CELL_QUIZ_FIXED.split('\n')[0], at: 'works', d: -6}, {t: OUT_CELL_QUIZ_FIXED.split('\n')[1], at: 'works', c: C.green}]} /> : null}
      <Illus x={RX} y={934} t="output trimmed" o={S.ease('ans', 10) * (1 - fix)} />
    </div>
    <Illus x={LX} y={592} t="for example" o={S.ease('catches', 10) * (1 - after * 0) * Math.max(dim, 0)} />
    <Question at="q" y={760}>Borrow, print the length, then <span style={{fontFamily: mono}}>borrow_mut</span> and push. With a <span style={{fontFamily: mono}}>RefCell</span>, what happens?</Question>
    <Ring x={1720} y={850} />
  </>);
};

// ------------------------------------------------------------------ S0305 What you pay
export const S0305: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const st = [{x: 360, t: 'compile', at: 'later'}, {x: 960, t: 'test', at: 'test'}, {x: 1560, t: 'in use', at: 'use'}];
  const tick = S.f >= A('cost') ? Math.max(0, Math.sin(((S.f - A('cost')) % 30) / 30 * Math.PI)) : 0;
  return (<>
    <Wall />
    <H>What you pay</H>
    <Svg>
      <g opacity={S.ease('later', 14)}>
        <line x1={160} y1={560} x2={1780} y2={560} stroke={C.line} strokeWidth={4} /><path d="M1780,560 l-16,-9 v18 Z" fill={C.line} />
        {st.map((s0, i) => <g key={i} opacity={S.ease(s0.at, 14)}>
          <circle cx={s0.x} cy={560} r={12} fill={i ? C.gold : C.green} />
          <Tx x={s0.x} y={606} s={28} c={C.text}>{s0.t}</Tx>
          <Drip x={s0.x} y={520} f={S.f + i * 13} puddle={i === 0 ? 0 : i === 1 ? 0.5 : 1} cloth={i === 0 ? S.lin('later', 60, 10) : 0} />
          {i === 2 ? [[-70, 0], [60, 1]].map(([dx, k]) => <Person key={k} x={s0.x + dx} y={522} s={0.5} cap={null} color={COATS[k]} />) : null}
        </g>)}
      </g>
      <g opacity={S.ease('cost', 14, -10)}>
        <Stool x={240} y={780} h={200} /><Person x={276} y={895} s={0.6} sit hl={[60, -150]} hr={[150 + 20 * tick, -200]} />
        <Board x={380} y={700} s={0.9} readers={tick > 0.5 ? 1 : 0} writer={false} />
      </g>
    </Svg>
    <In at="later" d={20} x={1480} y={650}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.gold}}>found later</span></In>
    <In at="cost" d={10} x={160} y={1000 - 70} w={10} style={{display: 'none'}}><span /></In>
    <In at="cost" d={10} x={610} y={750}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>a small cost, every borrow</span></In>
    <CompilerMessage x={760} y={840} s={22} at="threads" text={E0277} />
    <Illus x={760} y={920} t="output trimmed" o={S.ease('threads', 10, 6)} />
    <In at="threads" d={20} x={1240} y={930}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.red}}>not shared between threads</span></In>
  </>);
};
