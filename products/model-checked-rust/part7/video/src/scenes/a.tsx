// Part 0, cold open: slides 7-1-1, 7-1-2, 7-1-3 and 7-2-1.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Mark, Stamp, CBMC} from '../kani';
import {AsmPanel, Src, Pane, Txt, ReportCard, LOOP_H, geo, ly, mix, clamp01, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- 7-1-1 · A harness Kani can't see into
export const S0001: React.FC = () => {
  const S = useS();
  const s = 30, X = 120, Y = 200, W = 980;
  const g = geo(s, true);
  const amt = S.ease('asm', 26);
  const u = S.ease('assert', 14);
  const blkY = Y + ly(s, 1), blkH = 3 * g.lh;
  const aY = Y + ly(s, 10) + g.lh * 0.86;
  return (
    <>
      <AsmPanel x={X} y={Y} w={W} s={s} amt={amt} at="panel" />
      <In at="panel" d={30} x={X + 12 * g.cw + g.padL} y={Y + ly(s, 4) + 4} from="left">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>← <span style={{fontFamily: MONO, color: C.text}}>nop</span>: the instruction that does nothing</div>
      </In>
      {/* the slate tag clipped to the blurred block */}
      <In at="asm" d={14} x={X + W - 24} y={blkY + blkH / 2 - 30} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 0}}>
          <div style={{width: 40, height: 4, background: C.slate}} />
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg, background: C.slate, borderRadius: 10, padding: '8px 18px'}}>opaque to Kani</div>
        </div>
      </In>
      {/* plainly true: a thin white underline on the assertion */}
      {S.on('assert') ? <div style={{position: 'absolute', left: X + g.padL + 4 * g.cw, top: aY, width: 16 * g.cw * u, height: 4, borderRadius: 2, background: C.text}} /> : null}
      <In at="assert" d={8} x={X + g.padL + 21 * g.cw} y={aY - 34} from="left"><T s={30} w={700}>plainly true</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 7-1-2 · Pause beat 1, then the answer
const R1 = [
  {t: 'Check 1: unsupp.unsupported_construct.1', c: C.text},
  {t: '   - Status: FAILURE', c: C.red},
  {t: '   - Description: "TerminatorKind::InlineAsm is not', c: '#c9ced8'},
  {t: '     currently supported by Kani. …"', c: '#c9ced8'},
];
const R2 = [
  {t: 'Check 2: main.assertion.1', c: C.text},
  {t: '   - Status: UNDETERMINED', c: C.amber},
  {t: '   - Description: "assertion failed: x == 0"', c: '#c9ced8'},
];
export const S0002: React.FC = () => {
  const S = useS();
  const s = 22, X = 100, Y = 200, W = 760;
  const g = geo(s, true);
  const TX = 960, TY = 330, lh = 22 * 1.45;
  const th = S.ease('thread', 22);
  // from the "?" mark back to the blurred block
  const qx = TX - 10, qy = TY + 33 + 5 * lh + lh * 0.5;
  const bx = X + W, by = Y + ly(s, 2) + g.lh / 2;
  return (
    <>
      <AsmPanel x={X} y={Y} w={W} s={s} amt={1} />
      <In at="q" x={TX} y={200} w={720} from="fade" out="c1">
        <T s={40} w={800} lh={1.2}>Kani can't model one line.</T>
        <T s={34} w={600} c={C.dim} style={{marginTop: 8}}>SUCCESSFUL, FAILED, or something else?</T>
      </In>
      <Ring x={1760} y={250} />
      <Pane x={TX} y={TY} w={860} title="kani test.rs" term at="c1" s={22}>
        <Txt s={22} lines={[...R1.map(l => ({...l, at: 'c1'})), {t: ''}, ...R2.map(l => ({...l, at: 'c2'}))]} />
      </Pane>
      <Mark x={TX - 70} y={TY + 33 + 1 * lh - 10} kind="bad" s={50} at="c1" d={6} />
      <Mark x={TX - 70} y={TY + 33 + 6 * lh - 10} kind="q" s={50} at="c2" d={6} />
      <Svg>
        {S.on('thread') ? <path d={`M${qx - 60},${qy + 18} C ${qx - 120},${qy + 120} ${bx + 80},${by + 160} ${bx + 4},${by}`} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="6 9" strokeDashoffset={0} opacity={th} pathLength={1} /> : null}
      </Svg>
      {S.on('thread') ? <div style={{position: 'absolute', left: bx - 6, top: by - 6, width: 12, height: 12, borderRadius: 99, background: C.slate, opacity: th}} /> : null}
      <Stamp x={TX} y={720} ok={false} at="stamp" sum=" ** 1 of 2 failed (1 undetermined)" s={30} />
      <In at="warn" x={100} y={900} w={1720} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 12, background: rgba(C.amber, 0.12), border: `2px solid ${rgba(C.amber, 0.7)}`, padding: '12px 22px', fontFamily: MONO, fontSize: 22, color: C.amber, whiteSpace: 'nowrap', overflow: 'hidden'}}>** WARNING: A Rust construct that is not currently supported by Kani was found to be reachable. Check the …</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 7-1-3 · Title: the back of the stamp
export const S0003: React.FC = () => {
  const S = useS();
  const rot = 180 * S.ease('flip', 36, 10);
  const mv = S.ease('title', 26);
  const cx = mix(960, 470, mv), cy = mix(560, 560, mv);
  const ttl = S.sp('title', 6);
  return (
    <>
      <div style={{position: 'absolute', left: cx - 300, top: cy - 170, width: 600, height: 340, perspective: 1600}}>
        <div style={{position: 'relative', width: 600, height: 340, transformStyle: 'preserve-3d', transform: `rotateY(${rot}deg) scale(${mix(1, 0.95, mv)})`}}>
          {/* front: the FAILED stamp */}
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{border: `6px solid ${C.red}`, borderRadius: 18, padding: '26px 34px', background: rgba(C.red, 0.12), fontFamily: MONO, transform: 'rotate(-3deg)'}}>
              <div style={{fontSize: 24, color: C.red, whiteSpace: 'pre'}}>{' ** 1 of 2 failed (1 undetermined)'}</div>
              <div style={{fontSize: 40, fontWeight: 700, color: C.red, whiteSpace: 'pre'}}>VERIFICATION:- FAILED</div>
            </div>
          </div>
          {/* back: the report card, boxes still empty */}
          <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <ReportCard w={560} />
          </div>
        </div>
      </div>
      <In at={0} x={100} y={170} from="fade" out="title"><T s={36} w={600} c={C.dim}>Kani would rather say it doesn't know than say something false.</T></In>
      {S.on('title', 6) ? (
        <div style={{position: 'absolute', left: 860, top: 400, opacity: Math.min(1, ttl * 1.6), transform: `translateX(${(1 - ttl) * 60}px)`}}>
          <T s={118} w={800} lh={1.0}>Who Checks</T>
          <T s={118} w={800} lh={1.05}>the Checker</T>
          <T s={40} w={600} c={C.dim} style={{marginTop: 22}}>Model-Checked Rust · video 7</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 7-2-1 · What to carry in: four acetate sheets
export const S0004: React.FC = () => {
  const S = useS();
  const s = 26, X = 520, Y = 230, W = 860;
  const g = geo(s, true);
  const H = g.th + g.pt * 2 + LOOP_H.length * g.lh;
  const L = (i: number) => Y + ly(s, i);
  const keys = ['s1', 's2', 's3', 's4'];
  // each sheet: marks on lines, a label at the left
  const sheets: {label: string; c: string; marks: {line: number; a: number; b: number; c: string}[]; note?: React.ReactNode}[] = [
    {label: 'A harness', c: C.teal, marks: [{line: 1, a: 0, b: 14, c: C.teal}]},
    {label: 'Every input', c: C.violet, marks: [{line: 7, a: 17, b: 28, c: C.violet}, {line: 8, a: 4, b: 34, c: C.gold}]},
    {label: 'Loops are unrolled', c: C.gold, marks: [{line: 2, a: 0, b: 18, c: C.gold}], note: <span>too low ⇒ the <b>unwinding assertion</b> fails</span>},
    {label: 'Under the hood', c: C.slate, marks: []},
  ];
  return (
    <>
      <In at={0} x={100} y={150} from="left"><T s={50} w={800}>Four things to carry in</T></In>
      <Src x={X} y={Y} w={W} s={s} title="docs/src/tutorial/loops-unwinding/src/lib.rs" lines={LOOP_H} at={0} />
      {sheets.map((sh, k) => {
        if (!S.on(keys[k])) return null;
        const p = S.ease(keys[k], 22);
        const off = (1 - p) * 1100;
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: X - 10 + k * 6 + off, top: Y - 10 + k * 6, width: W + 20, height: H + 20, borderRadius: 18, background: rgba('#ffffff', 0.035), border: `2px solid ${rgba(sh.c, 0.45)}`, boxShadow: `inset 0 0 0 1px ${rgba('#ffffff', 0.05)}`}}>
              {sh.marks.map((m, j) => (
                <div key={j} style={{position: 'absolute', left: 10 - k * 6 + g.padL + m.a * g.cw - 6, top: 10 - k * 6 + ly(s, m.line) + 2, width: (m.b - m.a) * g.cw + 12, height: g.lh - 4, borderRadius: 8, border: `3px solid ${m.c}`, background: rgba(m.c, 0.12)}} />
              ))}
            </div>
            <div style={{position: 'absolute', left: 100, top: 300 + k * 150, opacity: p, transform: `translateX(${(1 - p) * -30}px)`, width: 380}}>
              <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: sh.c}}>{k + 1}</div>
              <T s={34} w={800} c={sh.c}>{sh.label}</T>
            </div>
          </React.Fragment>
        );
      })}
      <In at="s3" d={14} x={100} y={300 + 2 * 150 + 84} w={400} from="left"><T s={24} w={600} c={C.gold}>too low ⇒ the unwinding assertion fails</T></In>
      {/* sheet 4: a small CBMC machine prints the four status chips */}
      <CBMC x={1470} y={230} s={0.62} at="s4" d={8} label="CBMC" sat="SAT" />
      {S.on('s4', 20) ? (
        <div style={{position: 'absolute', left: 1430, top: 470, display: 'flex', flexDirection: 'column', gap: 12}}>
          {[['SUCCESS', C.green], ['FAILURE', C.red], ['UNREACHABLE', C.amber], ['UNDETERMINED', C.amber]].map(([t, c], i) => (
            <div key={t} style={{opacity: S.lin('s4', 10, 20 + i * 8), transform: `translateY(${(1 - S.ease('s4', 12, 20 + i * 8)) * -20}px)`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: c, background: rgba(c, 0.12), border: `2px solid ${rgba(c, 0.7)}`, borderRadius: 999, padding: '5px 16px', textAlign: 'center', width: 260}}>{t}</div>
          ))}
        </div>
      ) : null}
    </>
  );
};
