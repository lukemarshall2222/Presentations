// Scenes for section 13: Outro
import React from 'react';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {FinePage, fileGeo, SPOTS, GLOSS, CORNER, Corner, Tab, Lb, lerp, clamp01} from '../motifs';

const PX = 140, PY = 30, LH = 28.6;
const g = fileGeo(LH);
/** Footnote slot n (1..9): three columns by cue, three rows; page-local coordinates of the tab. */
const foot = (n: number) => ({x: 20 + Math.floor((n - 1) / 3) * 540, y: 816 + ((n - 1) % 3) * 48});
const tabHome = (n: number) => {
  const s = SPOTS[n][0];
  return {x: g.tabX(s.col), y: g.y(s.line) + (LH - 30) / 2};
};

/**
 * The fine-print file in its footnote form, in a 1920x1080 frame. slide(n): 0..1 progress of tab n
 * from its margin to its footnote; gloss(n): 0..1 opacity of its gloss; rule: 0..1; count: the counter.
 */
const Footnoted: React.FC<{slide: (n: number) => number; gloss: (n: number) => number; rule: number; count: number; hair?: (n: number) => number}> = ({slide, gloss, rule, count, hair = () => 0}) => {
  const ns = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div style={{position: 'absolute', left: PX, top: PY}}>
      <FinePage lh={LH} h={970} strokes={() => 1} tabs={() => 1} tabPos={n => (slide(n) > 0 ? null : {dx: 0, dy: 0})}>
        <svg width={PAGE} height={1000} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {ns.map(n => {
            const p = slide(n), ho = hair(n);
            if (p <= 0 || ho <= 0) return null;
            const s = SPOTS[n][0], h = tabHome(n), f = foot(n);
            const tx = lerp(h.x, f.x, p) + 4, ty = lerp(h.y, f.y, p) + 15;
            return <line key={n} x1={g.x(s.col, s.a)} y1={g.y(s.line) + LH * 0.8} x2={tx} y2={ty} stroke={rgba(C.gold, 0.6 * ho)} strokeWidth={1.5} />;
          })}
          {rule > 0 ? <line x1={20} y1={790} x2={20 + 1300 * rule} y2={790} stroke={C.dim} strokeWidth={2} /> : null}
        </svg>
        {ns.map(n => {
          const p = slide(n);
          if (p <= 0) return null;
          const h = tabHome(n), f = foot(n);
          const lift = Math.sin(p * Math.PI) * 30;
          return <Tab key={n} n={n} x={lerp(h.x, f.x, p)} y={lerp(h.y, f.y, p) - lift} />;
        })}
        {ns.map(n => {
          const o = gloss(n);
          if (o <= 0) return null;
          const f = foot(n);
          return <div key={'g' + n} style={{position: 'absolute', left: f.x + 64, top: f.y - 2, opacity: o, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>{GLOSS[n]}</div>;
        })}
        <div style={{position: 'absolute', left: 1360, top: 772, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.gold, whiteSpace: 'nowrap'}}>explained: {count} / 9</div>
      </FinePage>
    </div>
  );
};
const PAGE = 1640;

// ---------------------------------------------------------------- F34 The fine print, footnoted
const FOOT_T: Record<number, string> = {1: '4.4s', 2: '7.2s', 3: '11.0s', 4: '14.1s', 5: '17.7s', 6: '20.6s', 7: '24.1s', 8: '28.8s', 9: '31.4s'};
export const F34: React.FC = () => {
  const S = useS();
  const grow = S.ease(0, 36);
  const k = lerp(CORNER.sc, 1, grow);
  const ox = lerp(CORNER.x - PX * CORNER.sc, 0, grow), oy = lerp(CORNER.y - PY * CORNER.sc, 0, grow);
  const landed = [1, 2, 3, 4, 5, 6, 7, 8].filter(n => S.on(FOOT_T[n], 24)).length + (S.on('33.5s') ? 1 : 0);
  return (
    <>
      <div style={{position: 'absolute', left: ox, top: oy, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: '0 0'}}>
        <Footnoted
          slide={n => (S.on(FOOT_T[n]) ? S.ease(FOOT_T[n], 24) : 0)}
          gloss={n => (S.on(FOOT_T[n], 18) ? S.lin(FOOT_T[n], 10, 18) : 0)}
          hair={n => (S.on(FOOT_T[n]) ? 1 - S.lin(FOOT_T[n], 30, 36) : 0)}
          rule={S.ease('1.5s', 50)}
          count={landed}
        />
      </div>
      {grow >= 1 ? <Illus x={1420} y={748} t="footnotes: illustration" at="1.5s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F35 In short
const ROWS: {at: string; c: string; title: string; text: React.ReactNode; secs: string[]}[] = [
  {at: 's1', c: C.violet, title: 'Values', text: 'every type means a piece of mathematics, and references, pointers and strings are equal only in the ways you can prove.', secs: ['What a value is']},
  {at: 's2', c: C.gold, title: 'Expressions', text: <>the brackets are where precedence puts them, and <span style={{fontFamily: MONO}}>forall</span> reaches right until a <span style={{fontFamily: MONO}}>&amp;&amp;&amp;</span> stops it.</>, secs: ['How an expression parses', 'Arithmetic, bits and casts', 'Operators that are method calls']},
  {at: 's3', c: C.blue, title: 'Signatures', text: 'an impl may promise more, but never ask for more.', secs: ['Termination fine print', 'Everything a signature can say', 'Variable modes']},
  {at: 's4', c: C.green, title: 'Other spellings', text: <><span style={{fontFamily: MONO}}>exec_spec_verified!</span> turns specs into checked code, and <span style={{fontFamily: MONO}}>#[verus_spec]</span> keeps a function plain Rust.</>, secs: ['Running a spec', 'Verus without verus!']},
];

export const F35: React.FC = () => {
  const S = useS();
  const dim = S.lin('s5', 15);
  const growT = S.ease('37.9s', 42);
  const k = lerp(CORNER.sc, 1, growT);
  const ox = lerp(CORNER.x - PX * CORNER.sc, 0, growT), oy = lerp(CORNER.y - PY * CORNER.sc, 0, growT);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - S.lin('37.9s', 15)}}><H color={C.gold}>In short</H></div>
      <div style={{opacity: (1 - 0.75 * dim) * (1 - S.lin('37.9s', 20))}}>
        {ROWS.map((r, i) => {
          if (!S.on(r.at)) return null;
          const y = 250 + i * 160;
          const p = S.sp(r.at);
          return (
            <div key={r.title}>
              <div style={{position: 'absolute', left: 240, top: y, width: 1500, opacity: S.lin(r.at, 12), transform: `translateX(${(1 - p) * -40}px)`}}>
                <div style={{position: 'absolute', left: 0, top: 6, width: 14, height: 110, borderRadius: 7, background: r.c}} />
                <div style={{marginLeft: 40, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: r.c}}>{r.title}</div>
                <div style={{marginLeft: 40, marginTop: 6, fontFamily: FONT, fontSize: 30, fontWeight: 500, color: C.text, lineHeight: 1.3, width: 1420}}>{r.text}</div>
              </div>
              {r.secs.map((t, j) => {
                const key = r.at;
                const st = S.f - S.at(key) - 8 - j * 8;
                if (st < 0 || st > 60) return null;
                const drop = clamp01(st / 16), fold = clamp01((st - 26) / 18);
                return (
                  <div key={t} style={{position: 'absolute', left: 1000 + j * 10, top: lerp(y - 60, y + 4 + j * 30, drop), transform: `scaleY(${1 - fold})`, transformOrigin: 'center bottom', opacity: (1 - fold) * drop, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{t}</div>
                );
              })}
            </div>
          );
        })}
      </div>
      {S.on('37.9s') ? (
        <div style={{position: 'absolute', left: ox, top: oy, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: '0 0', opacity: 0.55 + 0.25 * growT}}>
          <Footnoted slide={() => 1} gloss={() => 1} rule={1} count={9} />
        </div>
      ) : null}
      {S.on('s5') ? (
        <div style={{position: 'absolute', left: 260, top: 520, width: 1400, textAlign: 'center', opacity: S.lin('s5', 16), transform: `translateY(${(1 - S.ease('s5', 20)) * 20}px)`}}>
          <div style={{display: 'inline-block', padding: '22px 40px', borderRadius: 18, background: rgba('#16181d', 0.9), fontFamily: FONT, fontSize: 46, fontWeight: 800, lineHeight: 1.3, color: C.text}}>
            Say exactly what the code must do, and let the solver check it for every input.
          </div>
        </div>
      ) : null}
      <Corner count={9} o={1 - S.lin('37.9s', 8)} />
    </>
  );
};
