// Chapters 2 and 3 (start): Defining functions (S0201–S0203) and One clause per constructor (S0301).
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Session, ex, val0, Exchange, exReplyAt, VTree, PTree, treeOf, patTree, layoutTree, Fx, Mono, Cap, Question, lerp, VALC, TYC, ERRC, CONC, KWC, paintML, TypeChip, showValue} from '../motifs';
import {valueOf, evalV, drop2, VChip, Toks, must} from './common';

const CW = (s: number) => s * 0.6; // JetBrains Mono advance

// ---------------------------------------------------------------- S0201 fun
const s0201 = new Session();
const F1 = {
  twice: ex(s0201, 'fun twice x = 2*x;'), t4: ex(s0201, 'twice 4;'),
  fact: ex(s0201, 'fun fact x = if x=0 then 1 else x*fact(x-1);'), f5: ex(s0201, 'fact 5;'),
  plus: ex(s0201, 'fun plus(x, y) : int = x+y;'), p45: ex(s0201, 'plus(4, 5);'),
  local: ex(s0201, 'local val pi = 3.141592654\nin fun circumference r = 2.0 * pi * r\n   fun area r = pi * r * r\nend;'),
};
const BIND45 = ex(new Session(), 'val (x, y) = (4, 5);');
const T45 = treeOf(valueOf('(4, 5)'));
const SUM45 = evalV('4+5;');
must(SUM45, val0(F1.p45).value, 'S0201 4+5');
export const S0201: React.FC = () => {
  const S = useS();
  const s = 28, lh = s * 1.42;
  const rows: [any, string | number, number][] = [[F1.twice, 'twice', 0], [F1.t4, 'twice', 50], [F1.fact, 'fact', 0], [F1.f5, 'fact', 70], [F1.plus, 'plus', 0], [F1.p45, 'plus', 50]];
  const Y0 = 250, GAP = 2 * lh + 14;
  // plus(4, 5) rewrites itself into val (x, y) = (4, 5)
  const M = S.at('match');
  const from = 'plus(4, 5)', to = 'val (x, y) = (4, 5)';
  const del = Math.floor(Math.max(0, S.f - M - 6) / 3);           // backspace "plus" one char per 3 frames
  const typ = Math.floor(Math.max(0, S.f - M - 6 - 4 * 3 - 6) / 2); // then type "val (x, y) = "
  const head = 'val (x, y) = ';
  const shown = del < 4 ? from.slice(del) : head.slice(0, Math.min(head.length, typ)) + from.slice(4);
  const done = typ >= head.length;
  const L = layoutTree(T45, 1260, 560, 230, 120);
  const seat = S.at('body', 6);
  const dP = S.on('match') ? drop2(S, M + 60, seat) : 0;
  const fill = S.lin(seat + 18, 8);
  const sum = S.lin(seat + 34, 8);
  const R = seat + 54;
  const cy = Y0 + 4 * GAP; // the plus definition's line
  const ci = 'fun plus(x, y) : int = x+y;'.indexOf(': int');
  const glow = S.on('constraint') ? interpolate(S.f, [S.at('constraint'), S.at('constraint', 10), S.at('constraint', 40), S.at('constraint', 60)], [0, 1, 1, 0.35], CL) : 0;
  const moreO = S.lin('more', 10);
  return (
    <>
      <H>fun</H>
      {rows.map(([e, k, d], i) => <Exchange key={i} x={110} y={Y0 + i * GAP} e={e} at={k} d={d} s={s} />)}
      {glow > 0 ? <div style={{position: 'absolute', left: 110 + CW(s) * (2 + ci) - 6, top: cy - 2, width: CW(s) * 5 + 12, height: lh + 4, borderRadius: 8, border: `3px solid ${C.amber}`, boxShadow: `0 0 ${26 * glow}px ${rgba(C.amber, 0.8 * glow)}`, opacity: glow}} /> : null}
      {glow > 0 ? <Cap x={110 + CW(s) * (2 + ci) - 6} y={cy - 40} s={24} c={C.amber} wt={700} o={glow}>type constraint</Cap> : null}
      {/* application is a value binding */}
      {S.on('match') ? (
        <div style={{opacity: 1 - moreO}}>
          <Cap x={1000} y={250} s={24} o={S.lin('match', 8)}>applying plus(4, 5) is a value binding:</Cap>
          <Mono x={1000} y={296} s={40} c={C.text}>{paintML(shown)}<span style={{opacity: done ? 0 : 0.8, color: C.text}}>▏</span></Mono>
          <Mono x={1000} y={356} s={40} c={sum > 0 ? VALC : C.dim} o={S.lin(M + 60, 10)}>{sum > 0.5 ? '4+5' : 'x+y'}<span style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>{'   '}the body</span></Mono>
          <VTree t={T45} x={1260} y={560} lay={L} at={M + 60} s={34} />
          <PTree p={patTree('(x, y)')} lay={L} drop={dP} fill={fill} s={34} />
          {S.f >= R ? <Exchange x={1000} y={760} e={F1.p45} at={R} typed replyOnly reply={R} s={34} /> : null}
          {BIND45.lines.length !== 2 ? <div>bad</div> : null}
        </div>
      ) : null}
      {/* function bindings are declarations like any other */}
      {S.on('more') ? <Exchange x={1000} y={300} e={F1.local} at="more" d={8} s={26} rate={3} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Recursion, and the loop that never ends
const s0202 = new Session();
const R_FACT = ex(s0202, 'fun fact x = if x=0 then 1 else x*fact(x-1);');
const R_F = ex(s0202, 'fun f(x) = f(x);');
/** The arguments fact 5 is called with, computed by stepping x-1 until the base case. */
const ARGS = (() => { const out: string[] = []; const s = new Session(); let n = '5'; for (let i = 0; i < 10; i++) { out.push(n); if (evalV(`${n} = 0;`) === 'true') break; n = evalV(`${n} - 1;`); } void s; return out; })();
const FTYPE = val0(R_F).type; // 'a -> 'b
export const S0202: React.FC = () => {
  const S = useS();
  const open = S.ease('self', 20, 40);
  const nestAt = (k: number) => S.at('nest', 10 + k * 26);
  const NX = 110, NY = 380, NW = 820, NH = 560;
  const bane = S.on('bane');
  const B = S.at('bane', 30);
  const hollow = S.lin('type', 14);
  return (
    <>
      <H>Recursion</H>
      <Exchange x={110} y={250} e={R_FACT} at="self" s={28} noReply />
      {/* the fact on the right-hand side opens like a window onto a smaller copy of the definition */}
      {open > 0 ? <div style={{position: 'absolute', left: 110 + CW(28) * (2 + 'fun fact x = if x=0 then 1 else x*'.length) - 4, top: 248, width: CW(28) * 4 + 8, height: 44, borderRadius: 8, border: `3px solid ${C.amber}`, opacity: open}} /> : null}
      {ARGS.map((a, k) => {
        const at = k === 0 ? S.at('self', 50) : nestAt(k);
        if (S.f < at) return null;
        const p = S.ease(at, 16);
        const sc = Math.pow(0.8, k);
        const w = NW * sc, h = NH * sc;
        const x = NX + (NW - w) * 0.62, y = NY + (NH - h) * 0.7;
        const last = k === ARGS.length - 1 && evalV(`${a} = 0;`) === 'true';
        const solid = last ? S.lin(at + 10, 10) : 0;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 14 * sc + 4, border: `${Math.max(2, 3 * sc)}px solid ${last ? VALC : C.amber}`, background: last ? rgba(VALC, 0.35 * solid) : rgba(C.bg, 0.5), opacity: p, transform: `scale(${0.92 + 0.08 * p})`}}>
            <div style={{position: 'absolute', left: 12 * sc + 4, top: 8 * sc + 2, fontFamily: MONO, fontWeight: 700, fontSize: Math.max(13, 30 * sc), color: last ? VALC : C.text, whiteSpace: 'pre'}}>fact {a}</div>
            {last && solid > 0 ? <div style={{position: 'absolute', right: 10, bottom: 8, fontFamily: FONT, fontSize: 18, fontWeight: 800, color: VALC, opacity: solid}}>stops</div> : null}
          </div>
        );
      })}
      {/* f(x) = f(x): the same nest, every copy the same size and argument; it never reaches a solid one */}
      {bane ? <Exchange x={1000} y={380} e={R_F} at="bane" s={30} /> : null}
      {bane ? Array.from({length: 9}, (_, k) => {
        const at = B + 20 + k * 14;
        if (S.f < at) return null;
        const p = S.ease(at, 12);
        return (
          <div key={k} style={{position: 'absolute', left: 1040 + k * 70, top: 520 + k * 36, width: 300, height: 170, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.amber}`, background: rgba(C.bg, 0.75), opacity: p * (1 - k / 11)}}>
            <div style={{position: 'absolute', left: 14, top: 10, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text}}>f(x)</div>
          </div>
        );
      }) : null}
      {bane ? <Cap x={1000} y={980} s={26} c={ERRC} wt={700} o={S.lin(B + 150, 10)}>never smaller, never solid: it loops forever</Cap> : null}
      {S.on('type') ? (
        <div style={{position: 'absolute', left: 1000, top: 250, opacity: hollow, whiteSpace: 'pre', fontFamily: MONO, fontSize: 64, fontWeight: 800}}>
          {FTYPE.split(/('[a-z])/).map((t, i) => t.startsWith("'") ? <span key={i} style={{color: 'transparent', WebkitTextStroke: `2.5px ${TYC}`}}>{t}</span> : <span key={i} style={{color: TYC}}>{t}</span>)}
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>{'  '}commits to nothing</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0203 A home-made if (pause 1)
const s0203 = new Session();
const R_NEWIF = ex(s0203, 'fun new_if(A, B, C) = if A then B else C;');
const R_NFACT = ex(s0203, 'fun fact n = new_if(n=0, 1, n*fact(n-1));');
const COND = evalV('2=0;');           // false
const B2 = evalV('1;');                // 1
/** The calls fact 2 makes before new_if could ever be called: fact 1, fact 0, fact ~1, … (n-1 each time, never stopping). */
const CALLS = (() => { const out: string[] = []; let n = '2'; for (let i = 0; i < 90; i++) { n = evalV(`${n} - 1;`); out.push(`fact ${n}`); } return out; })();
const sBI = new Session(); sBI.run('fun fact x = if x=0 then 1 else x*fact(x-1);');
const BUILTIN = ex(sBI, 'if 0=0 then 1 else 0*fact(0-1);'); // the built-in if never evaluates fact(~1)
export const S0203: React.FC = () => {
  const S = useS();
  const Q = S.at('question'), A = S.at('answer');
  const pre = S.f < A ? 1 - S.lin('question', 10) : 0;
  const slots = ['A', 'B', 'C'];
  const SX = 360, SY = 560;
  const fill1 = S.lin(A + 40, 8), fill2 = S.lin(A + 60, 8);
  const T0 = S.at('trail');
  const t = Math.max(0, S.f - T0);
  const BI = S.at('builtin');
  const biO = S.lin('builtin', 10);
  void Q;
  return (
    <>
      <H>A home-made if</H>
      {pre > 0 ? (
        <div style={{opacity: pre}}>
          <Exchange x={110} y={250} e={R_NEWIF} at="def" s={30} />
          <Exchange x={110} y={380} e={R_NFACT} at="fact" s={30} />
          {S.on('def') ? (
            <div style={{position: 'absolute', left: SX, top: SY, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('def', 10, 50), fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>
              new_if(
              {slots.map((n, i) => <React.Fragment key={n}><span style={{display: 'inline-block', minWidth: 120, height: 66, borderRadius: 12, border: `3px dashed ${C.dim}`, textAlign: 'center', lineHeight: '64px', color: C.dim, fontSize: 30}}>{n}</span>{i < 2 ? ',' : ''}</React.Fragment>)}
              )
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on('question') && S.f < A + 10 ? (
        <div style={{opacity: S.lin('question', 10) * (1 - S.lin(A, 10))}}>
          <Question x={110} y={300} w={1300}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'pre', lineHeight: 1.45}}>{'fun new_if(A, B, C) = if A then B else C\nfun fact n = new_if(n=0, 1, n*fact(n-1))'}</div>
            <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, marginTop: 14}}>What does <span style={{fontFamily: MONO, color: VALC}}>fact 2</span> do?</div>
          </Question>
        </div>
      ) : null}
      <Ring x={1660} y={340} />
      {S.on('answer') ? (
        <div style={{opacity: S.lin('answer', 10)}}>
          <Mono x={110} y={260} s={36} c={C.text}>fact 2  <span style={{color: C.dim}}>⇒</span>  new_if(2=0, 1, 2*fact(2-1))</Mono>
          <div style={{position: 'absolute', left: 110, top: 360, display: 'flex', alignItems: 'center', gap: 14, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>
            new_if(
            {[COND, B2, ''].map((v, i) => {
              const f = i === 0 ? fill1 : i === 1 ? fill2 : 0;
              const busy = i === 2 && S.f >= A + 80;
              return <React.Fragment key={i}><span style={{display: 'inline-block', minWidth: 150, height: 66, borderRadius: 12, border: `3px ${f > 0 ? 'solid' : 'dashed'} ${busy ? C.amber : f > 0 ? (i === 0 ? C.green : TYC) : C.dim}`, textAlign: 'center', lineHeight: '64px', color: VALC, boxShadow: busy ? `0 0 ${18 + 8 * Math.sin(S.f / 5)}px ${rgba(C.amber, 0.6)}` : undefined}}>{f > 0 ? <span style={{opacity: f}}>{v}</span> : busy ? <span style={{color: C.amber, fontSize: 26}}>evaluating…</span> : ''}</span>{i < 2 ? ',' : ''}</React.Fragment>;
            })}
            )
          </div>
          <Cap x={110} y={460} w={820} s={28} c={C.text} wt={600} o={S.lin(A + 100, 10)}>call-by-value: all three arguments first, including <span style={{fontFamily: MONO, color: VALC}}>2*fact(2-1)</span></Cap>
          {S.on('trail') ? <Cap x={110} y={540} w={820} s={30} c={ERRC} wt={800} o={S.lin(T0 + 90, 10)}>new_if is never called</Cap> : null}
          {/* the calls streak down under lightTrail */}
          {S.on('trail') ? (
            <Fx x={1000} y={240} w={420} h={780} effects={[lightTrail({direction: 90, distance: 260, intensity: 3, decay: 0.96, samples: 48, color: C.amber})]}>
              {CALLS.map((c, k) => {
                const y = -60 + (t - k * 18) * 4.5;
                if (y < -60 || y > 800) return null;
                return <div key={k} style={{position: 'absolute', left: 40, top: y, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#ffe2b0', whiteSpace: 'pre'}}>{c}</div>;
              })}
            </Fx>
          ) : null}
          {S.on('trail') ? <Cap x={1450} y={900} w={400} s={26} c={C.dim} o={S.lin(T0 + 40, 10)}>…and on, forever</Cap> : null}
          {/* the built-in if, given fact 0, lights only the branch it picks */}
          {S.on('builtin') ? (
            <div style={{position: 'absolute', left: 110, top: 680, opacity: biO, width: 820, padding: '20px 26px', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.9)}}>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>The built-in if, when <span style={{fontFamily: MONO}}>n</span> is 0</div>
              <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, marginTop: 10, whiteSpace: 'pre'}}>
                <span style={{color: KWC}}>if </span><span style={{color: C.text}}>0=0 </span><span style={{color: KWC}}>then </span>
                <span style={{color: VALC, padding: '0 6px', borderRadius: 8, background: rgba(VALC, 0.2 * S.lin(BI + 14, 8)), boxShadow: `0 0 ${16 * S.lin(BI + 14, 8)}px ${rgba(VALC, 0.6)}`}}>1</span>
                <span style={{color: KWC}}> else </span><span style={{color: C.dim, opacity: 1 - 0.55 * S.lin(BI + 14, 8)}}>0*fact(0-1)</span>
              </div>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8}}>gives <span style={{fontFamily: MONO, color: VALC}}>{val0(BUILTIN).value}</span>; the else branch is never evaluated</div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0301 One clause per constructor
const s0301 = new Session();
const R_ISNIL = ex(s0301, 'fun is_nil(nil) = true | is_nil(_::_) = false;');
const R_IN1 = ex(s0301, 'is_nil nil;');
const R_IN2 = ex(s0301, 'is_nil [2,3];');
const T23 = treeOf(valueOf('[2,3]'));
export const S0301: React.FC = () => {
  const S = useS();
  const FX = 760, FY = 430; // fork root
  const BL = {x: 470, y: 640}, BR = {x: 1050, y: 640};
  const forkP = S.ease('fork', 26, 120);
  const N = S.at('nil'), K = S.at('cons');
  const nilP = S.ease(N, 28, 4);
  const consP = S.ease(K, 30, 10);
  const anyP = S.lin('any', 12);
  const L23 = layoutTree(T23, 0, 0, 80, 62);
  const v1 = val0(R_IN1).value, v2 = val0(R_IN2).value;
  const path = (b: {x: number; y: number}, p: number) => ({x: lerp(FX, b.x, p), y: lerp(FY, b.y, p)});
  const nilPos = nilP < 0.5 ? {x: lerp(FX - 400, FX, nilP * 2), y: FY - 30} : path(BL, (nilP - 0.5) * 2);
  const consPos = consP < 0.5 ? {x: lerp(FX + 500, FX, consP * 2), y: FY - 30} : path(BR, (consP - 0.5) * 2);
  return (
    <>
      <H>One clause per constructor</H>
      <Exchange x={110} y={250} e={R_ISNIL} at="fork" s={30} />
      {forkP > 0 ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[BL, BR].map((b, i) => <line key={i} x1={FX} y1={FY} x2={lerp(FX, b.x, forkP)} y2={lerp(FY, b.y, forkP)} stroke={CONC} strokeWidth={8} strokeLinecap="round" />)}
            {anyP > 0 ? <line x1={FX} y1={FY} x2={FX} y2={FY + 260 * anyP} stroke={ERRC} strokeWidth={6} strokeDasharray="14 12" opacity={0.8} /> : null}
          </svg>
          <div style={{position: 'absolute', left: FX - 30, top: FY - 30, width: 60, height: 60, borderRadius: 30, background: rgba(CONC, 0.35), border: `3px solid ${CONC}`, opacity: forkP}} />
          <div style={{position: 'absolute', left: BL.x - 260, top: BL.y + 150, width: 520, textAlign: 'center', opacity: forkP, fontFamily: MONO, fontSize: 34, fontWeight: 700}}><span style={{color: CONC}}>nil</span><span style={{color: C.dim}}>  ⇒  </span><span style={{color: VALC}}>true</span></div>
          <div style={{position: 'absolute', left: BR.x - 260, top: BR.y + 150, width: 520, textAlign: 'center', opacity: forkP, fontFamily: MONO, fontSize: 34, fontWeight: 700}}><span style={{color: CONC}}>_::_</span><span style={{color: C.dim}}>  ⇒  </span><span style={{color: VALC}}>false</span></div>
        </>
      ) : null}
      {S.on('nil') ? <div style={{position: 'absolute', left: nilPos.x, top: nilPos.y, transform: 'translate(-50%, -50%)', padding: '4px 14px', borderRadius: 10, border: `3px solid ${CONC}`, background: rgba(CONC, 0.2), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: CONC, opacity: 1 - 0.6 * S.lin(K, 10)}}>nil</div> : null}
      {S.on('cons') ? (
        <div style={{position: 'absolute', left: consPos.x - L23['r'].x, top: consPos.y - L23['r'].y, width: 1, height: 1}}>
          <VTree t={T23} x={0} y={0} lay={L23} at={K} s={24} />
        </div>
      ) : null}
      {S.on('nil') ? <Exchange x={110} y={880} e={R_IN1} at={N + 30} typed reply={N + 34} s={28} /> : null}
      {S.on('cons') ? <Exchange x={560} y={880} e={R_IN2} at={K + 34} typed reply={K + 38} s={28} /> : null}
      {must(v1, 'true', 'S0301') && must(v2, 'false', 'S0301') ? null : null}
      {anyP > 0 ? (
        <>
          <div style={{position: 'absolute', left: FX - 40, top: FY + 270, fontFamily: FONT, fontSize: 60, fontWeight: 800, color: ERRC, opacity: anyP}}>✗</div>
          <Cap x={1250} y={430} w={600} s={30} c={C.text} wt={700} o={anyP}>No third way in:<br />every list's top node is <span style={{fontFamily: MONO, color: CONC}}>nil</span> or <span style={{fontFamily: MONO, color: CONC}}>::</span></Cap>
        </>
      ) : null}
    </>
  );
};
