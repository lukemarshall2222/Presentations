// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, In, T, Svg, rgba, useS, interpolate, CL, rnd} from '../kit';
import {Illus} from '../fx';
import {LangCard, tok, colOf, Square, Paper, Route, fmtN, clamp01} from '../motifs';

export const RUST_ADD = `pub fn add_overflow(a: u32, b: u32) -> u32 {
    a + b
}`;
const R0 = RUST_ADD.split('\n')[0];

// ================================================================ F01 A promise about a Rust function
const PINS: [number, number][] = [[0.18, 0.7], [0.62, 0.22], [0.35, 0.4], [0.82, 0.6], [0.48, 0.86], [0.12, 0.15]];
export const F01: React.FC = () => {
  const S = useS();
  const CX = 110, CY = 250, s = 30;
  const plus = tok(s, 1, 4, 5);
  const u1 = tok(s, 0, colOf(R0, 'u32', 0), 3), u2 = tok(s, 0, colOf(R0, 'u32', 1), 3);
  const ul = S.ease('2.40s', 14), us = S.lin('2.96s', 10);
  // the square
  const SX = 1250, SY = 250, SS = 480;
  const ax = S.ease('s2', 20), dg = S.ease('s2', 16, 16), tri = S.lin('s2', 14, 26);
  const sweep = S.ease('22.40s', 42);
  const pinsOut = S.lin('22.40s', 30, 6);
  const pulse = S.on('20.88s') ? Math.sin(clamp01((S.f - S.at('20.88s')) / 16) * Math.PI) : 0;
  const cnt = S.ease('16.56s', Math.max(10, S.at('18.40s') - S.at('16.56s')));
  const BIG = 18446744073709551616;
  const cntStr = cnt >= 1 ? '18,446,744,073,709,551,616' : fmtN(BIG * Math.pow(cnt, 4));
  return (
    <>
      <In at="0.88s" x={CX} y={CY} from="left">
        <LangCard x={0} y={0} w={880} lang="rust" code={RUST_ADD} s={s}>
          {ul > 0 ? <div style={{position: 'absolute', left: plus.x - 2, top: plus.y + plus.h - 6, width: (plus.w + 4) * ul, height: 4, borderRadius: 2, background: C.orange}} /> : null}
          {us > 0 ? <>
            <div style={{position: 'absolute', left: u1.x - 4, top: u1.y + 3, width: u1.w + 8, height: u1.h - 6, borderRadius: 7, background: rgba(C.slate, 0.25 * us), border: `2px solid ${rgba(C.slate, 0.8 * us)}`}} />
            <div style={{position: 'absolute', left: u2.x - 4, top: u2.y + 3, width: u2.w + 8, height: u2.h - 6, borderRadius: 7, background: rgba(C.slate, 0.25 * us), border: `2px solid ${rgba(C.slate, 0.8 * us)}`}} />
          </> : null}
        </LangCard>
      </In>
      <Illus x={CX + 700} y={CY - 52} t="for example" at="0.88s" d={8} />
      {/* the promise, on a note card clipped under the Rust card */}
      {S.on('5.92s') ? (() => {
        const p = S.ease('5.92s', 16);
        return (
          <div style={{position: 'absolute', left: CX + 40, top: CY + 190, width: 760, height: 300, clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`}}>
            <Paper x={0} y={0} w={760} h={300} style={{padding: '30px 38px'}}>
              <T s={24} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14}}>the promise</T>
              {[['7.68s', <>if the sum fits in a <span style={{fontFamily: MONO, color: C.slate}}>u32</span>,</>], ['9.44s', 'it returns the sum,'], ['11.20s', 'and never panics.']].map(([k, t], i) => {
                const q = S.on(k as string) ? S.ease(k as string, 14) : 0;
                return <div key={i} style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: i === 2 ? C.gold : C.text, lineHeight: 1.4, opacity: q, transform: `translateX(${(1 - q) * -16}px)`}}>{t}</div>;
              })}
            </Paper>
          </div>
        );
      })() : null}
      <Illus x={CX + 640} y={CY + 500} t="illustration" at="5.92s" d={6} />
      {/* Aeneas, under the Rust card */}
      <In at="28.40s" x={CX + 40} y={CY + 560}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
          <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.dim}}>with</span>
          <span style={{fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.text, borderBottom: `6px solid ${C.violet}`, lineHeight: 1.05}}>Aeneas</span>
        </div>
      </In>
      {/* the input square */}
      {S.on('s2') ? (
        <Svg>
          <Square x={SX} y={SY} s={SS} id={`f01-${S.f}`} axes={ax} diag={dg} tri={tri * (1 - sweep)} solid={sweep}>
            {PINS.map(([a, b], i) => {
              const k = S.at('14.44s') + i * 4;
              if (S.f < k) return null;
              const q = clamp01((S.f - k) / 6) * (1 - pinsOut);
              return <circle key={i} cx={a * SS} cy={(1 - b) * SS} r={(6 + 5 * pulse) * q} fill={C.blue} stroke="#dbe8ff" strokeWidth={1.5} opacity={q} />;
            })}
            <text x={SS * 0.08} y={SS * 0.9} fill={sweep > 0.5 ? C.bg : C.gold} fontFamily={FONT} fontSize={30} fontWeight={800} opacity={tri}>{sweep > 0.5 ? 'returns the sum' : 'the sum fits'}</text>
            {sweep > 0.55 ? <text x={SS * 0.97} y={SS * 0.1} fill={C.slate} fontFamily={FONT} fontSize={26} fontWeight={700} textAnchor="end" opacity={clamp01((sweep - 0.55) * 3)}>
              <tspan x={SS * 0.97} dy={0}>doesn't fit:</tspan><tspan x={SS * 0.97} dy={32}>the promise says nothing</tspan></text> : null}
          </Square>
        </Svg>
      ) : null}
      <Illus x={SX + SS - 290} y={SY - 46} t="tests (for example)" at="14.44s" />
      {S.on('16.56s') ? (
        <div style={{position: 'absolute', left: SX - 160, top: SY + SS + 70, width: SS + 220, textAlign: 'center', opacity: S.lin('16.56s', 8)}}>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>{cntStr}</div>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>pairs of inputs</div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ F02 Title and road map
export const F02: React.FC = () => {
  const S = useS();
  const lift = S.ease('3.32s', 26);
  const pl = S.sp('0.40s'), pr = S.sp('0.72s');
  const y0 = interpolate(lift, [0, 1], [330, 190]), sc = interpolate(lift, [0, 1], [1, 0.8]);
  const groups: [number, number, string][] = [[0, 1, 's1'], [2, 2, 's2'], [3, 5, 's3']];
  return (
    <>
      <div style={{position: 'absolute', left: 260, top: y0, width: 1400, height: 340, transform: `scale(${sc})`, transformOrigin: '50% 0'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 690, height: 340, opacity: Math.min(1, pl * 1.5), transform: `translateX(${(1 - pl) * -40}px) perspective(1400px) rotateY(${(1 - pl) * 30}deg)`, transformOrigin: '100% 50%',
          background: `linear-gradient(90deg, ${C.panel}, ${C.panel2})`, borderRadius: '18px 4px 4px 18px', border: `2px solid ${rgba(C.orange, 0.4)}`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 50, boxSizing: 'border-box'}}>
          <span style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.orange}}>Rust In,</span>
        </div>
        <div style={{position: 'absolute', left: 710, top: 0, width: 690, height: 340, opacity: Math.min(1, pr * 1.5), transform: `translateX(${(1 - pr) * 40}px) perspective(1400px) rotateY(${-(1 - pr) * 30}deg)`, transformOrigin: '0% 50%',
          background: `linear-gradient(90deg, ${C.panel2}, ${C.panel})`, borderRadius: '4px 18px 18px 4px', border: `2px solid ${rgba(C.text, 0.3)}`, display: 'flex', alignItems: 'center', paddingLeft: 50, boxSizing: 'border-box'}}>
          <span style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text}}>Proof Out.</span>
        </div>
        <div style={{position: 'absolute', left: 699, top: 10, width: 2, height: 320, background: rgba(C.dim, 0.6 * Math.min(pl, pr))}} />
      </div>
      <Route y={720} big draw="3.32s" fill={['5.92s', '9.72s', '14.56s', '16.52s', '18.28s', '19.40s']} marker="21.84s" />
      {/* three groups */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {groups.map(([a, b, k], i) => {
          if (!S.on(k)) return null;
          const p = S.ease(k, 16);
          const xa = 230 + a * 292 - 60, xb = 230 + b * 292 + 60;
          return <path key={i} d={`M${xa},${660} L${xa},${645} L${xb},${645} L${xb},${660}`} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={3} strokeDasharray={`${(xb - xa + 30) * p} 4000`} />;
        })}
      </svg>
    </>
  );
};
