// Chapters 0 and 1 (first half): the reading line, four layers, blanks and comments, literals, names, scopes.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Lbl, Txt, M, Illus, ChipAt, Ok, No, ReadingLine, Tally, RL, tokXY, tokAt, BUMP, TOKS, W, lerp, clamp01, type Tok} from './_shared';

// ---------------------------------------------------------------- S0001 One line to read
export const FULL = {x: 118, y: 330};
export const STRIP = {x: 387, y: 70, s: 0.68};
const TOTAL = BUMP.reduce((a, l) => a + l.length + 4, 0);
const LIGHT = ['req', 'idx', 'up', 'same'];
const GLOSS = ['needs: the array is non-empty', 'promises: the result is a valid index', 'promises: that cell went up by one', 'promises: every other cell stayed the same'];
export const S0001: React.FC = () => {
  const S = useS();
  const typed = S.lin('type', 80, 4) * TOTAL;
  const sh = S.ease('goal', 26);
  const sc = lerp(1, STRIP.s, sh), x = lerp(FULL.x, STRIP.x, sh), y = lerp(FULL.y, STRIP.y, sh);
  const up = S.ease('under', 34);
  const lit = (l: number) => {
    if (l < 1 || l > 4) return 0;
    const nx = LIGHT[l] ?? 'goal';
    return S.lin(LIGHT[l - 1], 8) * (1 - S.lin(nx, 8));
  };
  const cur = LIGHT.reduce((a, k, i) => (S.on(k) ? i : a), -1);
  return (
    <>
      <ReadingLine x={x} y={y} scale={sc} typed={typed} under={() => W.unknown} underP={up} lineBg={lit} />
      <Illus x={FULL.x} y={FULL.y - 58} at="type" o={1 - sh} />
      {cur >= 0 && !S.on('goal') ? (
        <Txt x={960} y={720} center width={1600} s={40} w={600} c={W.unknown} o={S.lin(LIGHT[cur], 10)}>{GLOSS[cur]}</Txt>
      ) : null}
      <Lbl at="goal" d={10} x={960} y={520} center s={52} w={800}>Every symbol, read by the end.</Lbl>
      <Lbl at="goal" d={24} x={960} y={610} center s={32} w={500} c={C.dim}>amber underline = not yet read · green = read</Lbl>
      {S.on('under') ? <Tally x={1560} y={S.on('goal') ? 860 : 880} n={Math.round(68 * S.ease('under', 30))} o={S.lin('under', 10)} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002 Four layers
const RAILS = [
  {k: 'words', name: 'words', c: C.teal, toks: [[0, 'bump'], [0, 'a'], [1, '0'], [3, '1'], [4, '->']]},
  {k: 'types', name: 'types', c: C.blue, toks: [[0, 'array', 'array int'], [0, 'int', 'int', 1]]},
  {k: 'terms', name: 'terms', c: C.violet, toks: [[2, '0', '0 <= result < length a'], [4, 'a', 'a[j]', 1]]},
  {k: 'meaning', name: 'meaning', c: C.amber, toks: [[3, 'old'], [4, 'forall'], [4, '->', '->', 1]]},
] as {k: string; name: string; c: string; toks: (string | number)[][]}[];
const RAIL_Y = [430, 570, 710, 850];
export const S0002: React.FC = () => {
  const S = useS();
  const back = S.ease('back', 26, 20);
  return (
    <>
      <ReadingLine x={STRIP.x} y={STRIP.y} scale={STRIP.s} under={() => W.unknown} />
      <Svg>
        {RAILS.map((r, i) => (
          <g key={i} opacity={S.lin('rails', 12, i * 6)}>
            <line x1={430} y1={RAIL_Y[i] + 34} x2={1780} y2={RAIL_Y[i] + 34} stroke={rgba(r.c, S.on(r.k) ? 0.9 : 0.4)} strokeWidth={6} strokeLinecap="round" />
          </g>
        ))}
      </Svg>
      {RAILS.map((r, i) => (
        <In key={i} at="rails" d={i * 6} x={140} y={RAIL_Y[i] - 4} from="left">
          <div style={{width: 250, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: S.on(r.k) ? r.c : C.dim}}>{r.name}</div>
        </In>
      ))}
      {RAILS.map((r, i) => {
        let px = 470;
        return r.toks.map((tk, j) => {
          const [line, text, label, n] = tk as [number, string, string?, number?];
          const t = tokAt(line, text, n ?? 0);
          const src = tokXY(t);
          const sx = STRIP.x + src.x * STRIP.s, sy = STRIP.y + src.y * STRIP.s;
          const lab = label ?? text;
          const w = lab.length * 21.6 + 36;
          const dx = px; px += w + 26;
          if (!S.on(r.k, j * 6)) return null;
          const p = S.ease(r.k, 24, j * 6);
          const q = back;
          const X = lerp(lerp(sx - 18, dx, p), sx - 18, q), Y = lerp(lerp(sy, RAIL_Y[i] - 26, p), sy, q);
          return (
            <div key={`${i}-${j}`} style={{position: 'absolute', left: X, top: Y, padding: '6px 18px', borderRadius: 12, background: rgba(r.c, 0.18), border: `2.5px solid ${r.c}`,
              fontFamily: MONO, fontSize: 36, color: C.text, whiteSpace: 'pre', opacity: 1 - q, lineHeight: 1.2}}>{lab}</div>
          );
        });
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Blanks and comments
const CM = '(* outer (* inner *) still outer *) x';
const CFS = 52, CCW = CFS * 0.6, CX = 260, CY = 520;
const cxAt = (i: number) => CX + i * CCW;
export const S0101: React.FC = () => {
  const S = useS();
  const o1 = CM.indexOf('(*'), o2 = CM.indexOf('(*', 2), c1 = CM.indexOf('*)'), c2 = CM.indexOf('*)', c1 + 2), xi = CM.length - 1;
  const inner = S.ease('nest', 18), outer = S.ease('nest', 18, 22), grey = S.lin('nest', 14, 44);
  const arc = (a: number, b: number, h: number, p: number, col: string) => {
    const x1 = cxAt(a) + CCW, x2 = cxAt(b) + CCW, y0 = CY - 4;
    const L = (x2 - x1) * 1.4 + h;
    return <path d={`M${x1},${y0} C${x1},${y0 - h} ${x2},${y0 - h} ${x2},${y0}`} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />;
  };
  // the trap: an arc leaves (*) , finds no partner and pulls back
  const TX = 560, TY = 820;
  const reach = S.ease('trap', 20, 6) * (1 - S.ease('trap', 18, 40));
  const snap = S.ease('op', 16);
  return (
    <>
      <H color={C.teal}>Blanks and comments</H>
      <In at="blank" d={6} x={160} y={290} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: MONO, fontSize: 40, color: C.text}}>
          <span>let</span><span style={{color: C.dim}}>·</span><span>x</span><span style={{color: C.dim}}>→</span><span>=</span><span style={{color: C.dim}}>·</span><span>1</span><span style={{color: C.dim}}>↵</span>
          <span style={{fontFamily: FONT, fontSize: 30, color: C.dim, marginLeft: 30}}>space · tab → line break ↵ : they only separate words</span>
        </div>
      </In>
      {S.on('com') ? (
        <div style={{position: 'absolute', left: CX, top: CY, fontFamily: MONO, fontSize: CFS, whiteSpace: 'pre', opacity: S.lin('com', 10), color: C.text}}>
          <span style={{color: grey > 0 ? `rgba(158,171,208,${1 - 0.45 * grey})` : C.text, fontStyle: grey > 0.5 ? 'italic' : undefined}}>{CM.slice(0, xi - 1)}</span>
          <span>{' '}</span><span style={{color: C.gold, fontWeight: 700}}>x</span>
        </div>
      ) : null}
      <Svg>
        {S.on('nest') ? arc(o2, c1, 70, inner, C.violet) : null}
        {S.on('nest') ? arc(o1, c2, 150, outer, C.teal) : null}
        {S.on('trap') ? (() => {
          const x1 = TX + CCW, y0 = TY - 4, x2 = x1 + 500 * reach;
          return <path d={`M${x1},${y0} C${x1},${y0 - 90 * reach} ${x2},${y0 - 90 * reach} ${x2},${y0}`} fill="none" stroke={rgba(C.teal, 0.8)} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" />;
        })() : null}
      </Svg>
      <Lbl at="nest" d={44} x={CX + 10} y={CY + 80} s={30} c={C.dim}>all of this is one comment</Lbl>
      <Lbl at="nest" d={44} x={cxAt(xi) - 20} y={CY + 80} s={30} c={C.gold}>still code</Lbl>
      {S.on('trap') ? (
        <div style={{position: 'absolute', left: TX - snap * 14, top: TY, display: 'flex', alignItems: 'center', opacity: S.lin('trap', 10), color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: CFS, letterSpacing: (1 - snap) * 6, padding: snap ? '2px 14px' : '2px 0', borderRadius: 14,
            background: rgba(C.violet, 0.22 * snap), border: `3px solid ${rgba(C.violet, snap)}`, color: snap > 0.5 ? C.violet : C.text}}>(*)</div>
        </div>
      ) : null}
      <Lbl at="trap" d={6} x={TX + 150} y={TY + 12} s={30} c={C.dim} out="op">no partner: not a comment</Lbl>
      <ChipAt at="op" d={10} x={TX + 160} y={TY + 4} kind="ok" t="operator: multiplication" size={30} />
    </>
  );
};

// ---------------------------------------------------------------- S0102 Numbers and strings
const INTS: [string, string, number][] = [['255', 'dec', 140], ['0xFF', 'hex', 380], ['0o377', 'oct', 660], ['0b1111_1111', 'bin', 960]];
const UP = 280, LOW = 420;
const Lit: React.FC<{at: string; d?: number; x: number; y: number; c?: string; s?: number; children: React.ReactNode}> = ({at, d = 0, x, y, c = C.text, s = 44, children}) => (
  <In at={at} d={d} x={x} y={y} from="down">
    <div style={{fontFamily: MONO, fontSize: s, color: c, whiteSpace: 'pre', padding: '4px 14px', borderRadius: 10, background: rgba(C.panel2, 0.9), border: `2px solid ${C.line}`}}>{children}</div>
  </In>
);
export const S0102: React.FC = () => {
  const S = useS();
  const lowX = 700;
  return (
    <>
      <H color={C.teal}>Numbers and strings</H>
      <Txt x={60} y={UP + 12} s={26} c={C.dim} o={S.lin('dec', 10)}>literal</Txt>
      <Txt x={60} y={LOW + 12} s={26} c={C.dim} o={S.lin('dec', 10)}>value</Txt>
      {INTS.map(([s, k, x]) => <Lit key={k} at={k} x={x} y={UP}>{s}</Lit>)}
      <Svg>
        {INTS.map(([s, k, x]) => {
          const w = s.length * 26.4 + 28;
          return <path key={k} d={`M${x + w / 2},${UP + 72} L${lowX + 70},${LOW - 6}`} stroke={rgba(C.teal, 0.85)} strokeWidth={4} fill="none"
            pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease(k, 16, 6)} />;
        })}
      </Svg>
      <In at="dec" d={10} x={lowX} y={LOW} from="pop">
        <div style={{fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.teal, padding: '2px 18px', border: `3px solid ${C.teal}`, borderRadius: 12}}>255</div>
      </In>
      <Lit at="under" x={1400} y={UP}>1_000_000</Lit>
      <In at="under" d={12} x={1400} y={LOW} from="down"><T s={40} w={700} c={C.teal}>one million</T></In>
      <Lbl at="under" d={40} x={1400} y={LOW + 64} s={28} c={C.dim}>exact · no size limit</Lbl>
      {/* reals */}
      <Txt x={60} y={572} s={26} c={C.dim} o={S.lin('real', 10)}>reals</Txt>
      <Lit at="real" x={220} y={558} c={W.num}>2.5</Lit>
      <Lit at="real" d={10} x={420} y={558} c={W.num}>1e3</Lit>
      <Lit at="hexr" x={640} y={558} c={W.num}>0x1.8<span style={{textDecoration: 'underline', textDecorationColor: C.gold, textDecorationThickness: 4, textUnderlineOffset: 8}}>p3</span></Lit>
      <Lbl at="hexr" d={14} x={900} y={572} s={30} c={C.gold}>← exponent written in decimal</Lbl>
      {/* strings */}
      <Txt x={60} y={736} s={26} c={C.dim} o={S.lin('str', 10)}>strings</Txt>
      <Lit at="str" x={220} y={722} c={W.str}>"a\tb"</Lit>
      <In at="str" d={16} x={220} y={812} from="down">
        <div style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 40, color: C.text}}>a<span style={{display: 'inline-block', width: 110, height: 6, margin: '0 8px', borderRadius: 3, background: rgba(C.teal, 0.6)}} />b</div>
      </In>
      <Lit at="quote" x={520} y={722} c={W.str}>{'"say \\"hi\\""'}</Lit>
      <In at="quote" d={16} x={520} y={812} from="down"><T mono s={40}>say "hi"</T></In>
      <Lit at="err" x={900} y={722} c={C.red}>"\q"</Lit>
      <ChipAt at="err" d={10} x={900} y={816} kind="no" t="unknown escape: parse error" size={28} />
      <In at="quote" d={30} x={1440} y={530} from="fade">
        <div style={{padding: '14px 22px', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.9), color: C.text, width: 440, boxSizing: 'border-box'}}>
          <T s={26} c={C.dim} w={600}>escapes</T>
          <T mono s={30} style={{marginTop: 6}}>{'\\"  \\\\  \\n  \\r  \\t'}</T>
          <T s={26} c={C.dim} w={600} style={{marginTop: 10}}>character codes</T>
          <T mono s={30} style={{marginTop: 6}}>{'\\DDD  \\oOOO  \\xXX'}</T>
        </div>
      </In>
      <In at="cont" x={1440} y={730} from="fade">
        <div style={{padding: '14px 22px', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.9), color: C.text, width: 440, boxSizing: 'border-box'}}>
          <T mono s={30} c={W.str}>{'"ab\\'}</T>
          <T mono s={30} c={W.str} style={{whiteSpace: 'pre'}}>{'    cd"'}<span style={{fontFamily: FONT, color: C.dim, fontSize: 26}}>{'  =  "abcd"'}</span></T>
          <T s={24} c={C.dim} style={{marginTop: 4}}>line-end backslash: leading spaces dropped</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Three kinds of name
const CHUTES = [{x: 400, t: 'lowercase or _', c: C.teal, k: 'lower'}, {x: 960, t: 'Uppercase', c: C.blue, k: 'upper'}, {x: 1520, t: "'prime", c: C.violet, k: 'prime'}];
const DROPS: [string, number, number][] = [['length', 0, 0], ['_tmp', 0, 14], ["x1'", 0, 28], ['Cons', 1, 0], ['Some', 1, 14], ['Map', 1, 28], ["'a", 2, 0], ["'b", 2, 14]];
export const S0103: React.FC = () => {
  const S = useS();
  const slot = [0, 0, 0];
  const gate = S.ease('max', 14);
  const fall = S.ease('max', 20, -18);
  const bounce = S.ease('max', 16, 6);
  return (
    <>
      <H color={C.teal}>Three kinds of name</H>
      <In at={0} d={8} x={100} y={240} from="fade"><T s={30} c={C.dim}>letters, digits, _ and primes; the first character decides</T></In>
      <Svg>
        {CHUTES.map((ch, i) => (
          <g key={i} opacity={S.lin(0, 12, 10 + i * 5)}>
            <path d={`M${ch.x - 240},560 L${ch.x - 180},660 L${ch.x - 180},980 L${ch.x + 180},980 L${ch.x + 180},660 L${ch.x + 240},560`} fill={rgba(ch.c, 0.07)} stroke={rgba(ch.c, S.on(ch.k) ? 0.95 : 0.45)} strokeWidth={5} strokeLinejoin="round" />
          </g>
        ))}
        {S.on('res') ? <g opacity={S.lin('res', 10)}>
          <rect x={400 - 240} y={548 - 10 * gate} width={480} height={16} rx={8} fill={W.invalid} />
        </g> : null}
      </Svg>
      {CHUTES.map((ch, i) => <Lbl key={i} at={0} d={10 + i * 5} x={ch.x} y={680} center s={32} c={ch.c}>{ch.t}</Lbl>)}
      {DROPS.map(([n, ci, d], k) => {
        const ch = CHUTES[ci];
        if (!S.on(ch.k, d)) return null;
        const p = S.ease(ch.k, 22, d);
        const s = slot[ci]++;
        const x0 = 300 + k * 170, y0 = 300;
        return <div key={k} style={{position: 'absolute', left: lerp(x0, ch.x - 90, p), top: lerp(y0, 740 + s * 72, p), width: 180, textAlign: 'center', fontFamily: MONO, fontSize: 40, color: C.text,
          padding: '2px 0', borderRadius: 10, background: rgba(ch.c, 0.2), border: `2px solid ${ch.c}`}}>{n}</div>;
      })}
      <In at="prime" d={34} x={1700} y={300} from="pop">
        <div style={{textAlign: 'center', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 44, padding: '0 22px', borderRadius: 10, border: `2px dashed ${C.dim}`, display: 'inline-block'}}>_</div>
          <T s={26} c={C.dim} style={{marginTop: 8}}>not a name<br />on its own</T>
        </div>
      </In>
      {S.on('res') ? (
        <div style={{position: 'absolute', left: lerp(760, 310, fall) , top: lerp(330, 470, fall) - 30 * Math.sin(Math.PI * bounce) + (S.on('max', 6) ? 0 : 0), fontFamily: MONO, fontSize: 44, color: C.text,
          padding: '2px 18px', borderRadius: 10, background: rgba(C.panel2, 0.95), border: `2px solid ${S.on('max', 6) ? W.invalid : C.line}`, opacity: S.lin('res', 10)}}>
          int32<span style={{background: rgba(W.unknown, 0.4), color: W.unknown, borderRadius: 4}}>'m</span>ax
        </div>
      ) : null}
      <Lbl at="max" d={10} x={720} y={470} s={32} c={W.invalid}>reserved for Why3</Lbl>
      <Lbl at="max" d={20} x={720} y={512} s={26} c={C.dim}>a prime then a letter, mid-name</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Qualified names and local opening
const DOORS = [{x: 260, t: 'Map'}, {x: 760, t: 'S'}];
export const S0104: React.FC = () => {
  const S = useS();
  const open = S.ease('get', 18);
  const walk = S.ease('get', 40, 24) * (1 - S.ease('get', 40, 80));
  const cam = 1 + 0.5 * walk;
  const win = S.ease('open', 18, 10);
  const rec = S.ease('rec', 18, 20);
  return (
    <>
      <H color={C.teal}>Qualified names and local opening</H>
      <div style={{position: 'absolute', left: 0, top: 230, width: 1920, height: 400, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 400, transform: `scale(${cam})`, transformOrigin: '1380px 200px', opacity: S.lin('corr', 12)}}>
          <svg width={1920} height={400} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={160} y={60} width={1460} height={300} rx={20} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={3} />
            <rect x={DOORS[1].x + 120} y={70} width={1620 - DOORS[1].x - 130} height={280} rx={14} fill={rgba(C.teal, 0.06 + 0.12 * Math.max(open, win))} />
            {DOORS.map((d, i) => (
              <g key={i}>
                <rect x={d.x} y={90} width={120} height={250} rx={8} fill={C.bg} stroke={C.slate} strokeWidth={4} />
                <rect x={d.x + 6} y={96} width={108 * (1 - 0.85 * open * (S.on('open') ? 1 - S.ease('open', 12) : 1))} height={238} rx={6} fill={rgba(C.blue, 0.45)} />
              </g>
            ))}
            <rect x={1310} y={250} width={160} height={70} rx={8} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={3} />
          </svg>
          {DOORS.map((d, i) => <div key={i} style={{position: 'absolute', left: d.x - 40, top: 30, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.blue}}>{d.t}</div>)}
          <div style={{position: 'absolute', left: 1310, top: 182, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.gold}}>get</div>
          <div style={{position: 'absolute', left: 420, top: 330, fontFamily: FONT, fontSize: 26, color: C.dim}}>scope Map</div>
          <div style={{position: 'absolute', left: 920, top: 330, fontFamily: FONT, fontSize: 26, color: C.dim}}>scope S, inside Map</div>
        </div>
      </div>
      <In at="get" x={160} y={660} from="left"><T mono s={48}><span style={{color: C.blue}}>Map</span>.<span style={{color: C.blue}}>S</span>.<span style={{color: C.gold}}>get</span></T></In>
      <Lbl at="get" d={20} x={160} y={730} s={28} c={C.dim}>reach in, no import</Lbl>
      {S.on('open') ? (
        <div style={{position: 'absolute', left: 660, top: 652, fontFamily: MONO, fontSize: 48, color: C.text, opacity: S.lin('open', 10), whiteSpace: 'pre'}}>
          <span style={{color: C.blue}}>Map.S.</span>
          <span style={{padding: '2px 6px', borderRadius: 12, background: rgba(C.teal, 0.16 * win), border: `3px solid ${rgba(C.teal, win)}`}}>(<span style={{color: win > 0.5 ? C.gold : C.text}}>get</span> m i)</span>
        </div>
      ) : null}
      <Lbl at="open" d={24} x={660} y={730} s={28} c={C.dim}>the brackets are a window into S</Lbl>
      {S.on('rec') ? (
        <div style={{position: 'absolute', left: 1240, top: 652, fontFamily: MONO, fontSize: 48, color: C.text, opacity: S.lin('rec', 10), whiteSpace: 'pre'}}>
          <span style={{color: C.blue}}>M.</span>
          <span style={{color: rgba('#ffffff', 0.5 * (1 - rec)), position: 'relative'}}>(</span>
          <span style={{padding: '2px 4px', borderRadius: 12, border: `3px solid ${rgba(C.teal, rec)}`}}>{'{ x = 1; y = 2 }'}</span>
          <span style={{color: rgba('#ffffff', 0.5 * (1 - rec))}}>)</span>
        </div>
      ) : null}
      <Lbl at="rec" d={30} x={1260} y={730} s={28} c={C.dim}>braces are the window: ( ) not needed</Lbl>
      <Illus x={1600} y={880} at="corr" t="illustration" />
    </>
  );
};
