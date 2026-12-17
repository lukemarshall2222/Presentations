// Chapters 6 and 7: designing with modules; modules imitating types.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {ModuleBox, TokenChip, TOKENS, EXPR, Listing, lineY, Illus, shade, lerp, clamp01, PUB, PRIV, DATA, TOK, CALL} from '../motifs';

const Lab: React.FC<{x: number; y: number; c?: string; w?: number; children?: React.ReactNode}> = ({x, y, c = C.dim, w, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: c, whiteSpace: 'nowrap'}}>{children}</div>
);
/** A procedure card (S0604 / S0605). */
const Card: React.FC<{x: number; y: number; t: string; c?: string; w?: number; o?: number; lit?: number; z?: number}> = ({x, y, t, c = CALL, w = 170, o = 1, lit = 0, z}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 60, zIndex: z, opacity: o, borderRadius: 10, boxSizing: 'border-box', background: `linear-gradient(180deg, ${rgba(c, 0.3 + 0.3 * lit)}, ${rgba(c, 0.14)})`, border: `2.5px solid ${rgba(c, 0.9)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}}>{t}</div>
);

// ---------------------------------------------------------------- S0601 Modules = visibility + initialization
const TRACE = ['scaninit', 'expr', 'term', 'factor', 'scan', 'getch', 'getnum', 'expr', 'term', 'factor', 'scan', 'getch'];
const Trace: React.FC<{x: number; y: number; start: number; label: string; c?: string; o?: number}> = ({x, y, start, label, c = CALL, o = 1}) => {
  const S = useS();
  const n = Math.floor((S.f - start) / 6);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, marginBottom: 8}}>{label}</div>
      <div style={{display: 'flex', gap: 6}}>
        {TRACE.map((t, i) => (
          <div key={i} style={{width: 132, height: 46, borderRadius: 8, boxSizing: 'border-box', border: `2px solid ${rgba(c, i <= n ? 0.9 : 0.25)}`, background: i === n ? rgba(c, 0.35) : i < n ? rgba(c, 0.14) : 'transparent', fontFamily: MONO, fontSize: 21, fontWeight: 700, color: i <= n ? C.text : rgba(C.dim, 0.5), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{t}</div>
        ))}
      </div>
    </div>
  );
};
export const S0601: React.FC = () => {
  const S = useS();
  const eq = 'modules = visibility + initialization';
  const typed = Math.floor(interpolate(S.f, [S.at('eq', 6), S.at('eq', 60)], [0, eq.length], CL));
  const lift = S.ease('lift', 24);
  const cut = eq.indexOf(' + ');
  const terr = S.ease('terr', 30);
  return (
    <>
      <H color={C.teal}>What modules do to the text</H>
      <div style={{position: 'absolute', left: 100, top: 270, fontFamily: MONO, fontSize: 50, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
        <span>{eq.slice(0, Math.min(typed, cut))}</span>
        <span style={{display: 'inline-block', color: C.gold, transform: `translateY(${-lift * 50}px)`, opacity: 1 - 0.75 * lift, textDecoration: lift > 0.5 ? 'line-through' : undefined}}>{typed > cut ? eq.slice(cut, typed) : ''}</span>
      </div>
      {S.on('eq', 60) ? <Trace x={100} y={380} start={S.at('eq', 70)} label="run time, with module boundaries" /> : null}
      {S.on('eq', 60) ? <Illus x={1600} y={372} /> : null}
      {S.on('lift', 20) ? <Trace x={100} y={490} start={S.at('lift', 20)} label="run time, boundaries removed" c={C.violet} /> : null}
      {S.on('lift', 100) ? <In at="lift" d={100} x={1360} y={300} w={460}><T s={30} w={800} c={C.green}>identical, call for call ✓</T></In> : null}
      {terr > 0 ? (
        <>
          <div style={{position: 'absolute', left: 100, top: 640, width: 840, height: 330, borderRadius: 18, background: rgba(C.gold, 0.06), border: `2px solid ${rgba(C.gold, 0.5)}`, opacity: terr}}>
            <Lab x={24} y={18} c={C.gold}>the scanner’s: characters</Lab>
            <div style={{position: 'absolute', left: 30, top: 130, display: 'flex', gap: 8}}>
              {EXPR.split('').map((ch, i) => (
                <div key={i} style={{width: 54, height: 70, borderRadius: 6, border: `2px solid ${rgba(C.gold, 0.7)}`, background: '#101833', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.gold, opacity: S.sp('terr', 10 + i * 2)}}>{ch}</div>
              ))}
            </div>
          </div>
          <div style={{position: 'absolute', left: 980, top: 640, width: 840, height: 330, borderRadius: 18, background: rgba(TOK, 0.06), border: `2px solid ${rgba(TOK, 0.5)}`, opacity: terr}}>
            <Lab x={24} y={18} c={TOK}>the parser’s: tokens</Lab>
          </div>
          {TOKENS.map((t, i) => (
            <TokenChip key={i} x={1010 + (i % 4) * 200} y={720 + Math.floor(i / 4) * 110} k={t.k} v={t.v} s={24} o={S.sp('terr', 20 + i * 3)} />
          ))}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 The scanner's interface
const TK = ['plus', 'minus', 'times', 'divide', 'number', 'lparen', 'rparen', 'semi'];
export const S0602: React.FC = () => {
  const S = useS();
  const BX = 200, BY = 470, BW = 620;
  const wall = BX + BW;           // right wall of the box
  const SY = 600;                 // pigeonhole top
  const d0 = S.at('drop', 15), d1 = S.at('drop', 75);
  const inP = interpolate(S.f, [d0, d0 + 25], [0, 1], CL);
  const outP = interpolate(S.f, [d1, d1 + 30], [0, 1], CL);
  const tokX = outP > 0 ? lerp(wall + 40, 1380, outP) : lerp(BX + 300, wall - 20, inP);
  const valX = outP > 0 ? lerp(wall + 40, 1380, outP) : lerp(BX + 300, wall - 20, inP);
  const PRIVN = ['ch', 'tok', 'getch', 'getnum', 'scaninit'];
  return (
    <>
      <H color={C.teal}>The scanner’s interface</H>
      <In at="type" x={100} y={250} w={1720} from="fade">
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text, whiteSpace: 'pre'}}><span style={{color: C.violet, fontWeight: 700}}>type</span> token = (plus, minus, times, divide, number, lparen, rparen, semi);</div>
      </In>
      {TK.map((t, i) => S.on('type', 30 + i * 5) ? (
        <div key={t} style={{position: 'absolute', left: lerp(860, 100 + i * 210, S.sp('type', 30 + i * 5)), top: lerp(250, 320, S.sp('type', 30 + i * 5)), transform: `rotate(${(1 - S.sp('type', 30 + i * 5)) * 20}deg)`}}>
          <TokenChip x={0} y={0} k={t} s={26} />
        </div>
      ) : null)}
      {S.on('slot') ? (
        <>
          <In at="slot" x={0} y={0} from="fade">
            <ModuleBox x={BX} y={BY} w={BW} name="Scanner" pub={['scan']} ph={260} vh={210} s={28} />
          </In>
          {/* the pigeonhole in the wall */}
          <div style={{position: 'absolute', zIndex: 5, left: wall - 90, top: SY, width: 180, opacity: S.sp('slot', 15)}}>
            {['lookahead', 'lookvalue'].map((nm, i) => (
              <div key={nm} style={{position: 'relative', height: 64, marginBottom: 10, borderRadius: 6, border: `3px solid ${C.gold}`, background: '#1d1a10', boxSizing: 'border-box'}}>
                <div style={{position: 'absolute', left: 0, top: -26, width: 180, textAlign: 'center', fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.gold}}>{i === 0 ? nm : ''}</div>
              </div>
            ))}
            <div style={{position: 'absolute', left: 0, top: 148, width: 180, textAlign: 'center', fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.gold}}>lookvalue</div>
          </div>
          <In at="slot" d={20} x={wall + 120} y={SY - 70} w={240} from="fade"><T s={22} w={700} c={C.dim}>half inside, half outside</T></In>
          <In at="slot" d={10} x={1300} y={470} w={480} h={230}>
            <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2.5px solid ${rgba(C.violet, 0.8)}`, background: rgba(C.violet, 0.08), padding: '18px 24px'}}>
              <T s={30} w={800} c={C.violet} mono>Parser</T>
              <T s={24} w={500} c={C.dim} style={{marginTop: 8}}>takes the token from outside</T>
            </div>
          </In>
        </>
      ) : null}
      {S.on('drop', 15) ? (
        <>
          <div style={{position: 'absolute', zIndex: 6, left: tokX - 60, top: SY + 8}}><div style={{padding: '6px 12px', borderRadius: 8, background: rgba(TOK, 0.3), border: `2px solid ${TOK}`, fontFamily: MONO, fontSize: 24, fontWeight: 700}}>number</div></div>
          <div style={{position: 'absolute', zIndex: 6, left: valX - 40, top: SY + 82}}><div style={{padding: '6px 12px', borderRadius: 8, background: rgba(DATA, 0.25), border: `2px solid ${DATA}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: DATA}}>512</div></div>
          <Illus x={wall + 120} y={SY + 160} />
        </>
      ) : null}
      {PRIVN.map((n, i) => S.on('priv', 10 + i * 12) ? (
        <div key={n} style={{position: 'absolute', zIndex: 4, left: BX + 26 + (i % 2) * 240, top: lerp(BY + 320, BY + 340 + Math.floor(i / 2) * 50, S.sp('priv', 10 + i * 12)), opacity: S.sp('priv', 10 + i * 12), fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.slate}}>{n}</div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- S0603 The parser's insides
const RULES = ['expr   ::= term { plus term }', 'term   ::= factor { times factor }', 'factor ::= number | lparen expr rparen'];
const SKEL = [
  {name: 'expr', code: 'function expr : integer;\n  term;\n  while lookahead = plus do\n    begin scan; term end'},
  {name: 'term', code: 'function term : integer;\n  factor;\n  while lookahead = times do\n    begin scan; factor end'},
  {name: 'factor', code: 'function factor : integer;\n  if lookahead = number then scan\n  else begin scan; expr; scan end'},
];
export const S0603: React.FC = () => {
  const S = useS();
  const span = Math.max(90, S.at('loop') - S.at('rules'));
  const ap = (i: number) => S.at('rules', span * (0.12 + 0.27 * i));
  const sink = S.ease('sink', 26);
  const RXc = 100, RY = 300, rs = 30;
  const CX = 1000, CY0 = 270;
  const blockY = (i: number) => CY0 + i * 232 + (i > 0 ? sink * 40 : 0);
  const loopP = S.ease('loop', 36, 10), forkP = S.ease('fork', 36, 10);
  // a glyph that travels from the grammar card to the code
  const travel = (p: number, x0: number, y0: number, x1: number, y1: number) => ({x: lerp(x0, x1, p), y: lerp(y0, y1, p) - Math.sin(Math.PI * p) * 120});
  const g1 = travel(loopP, 640, lineY(RY, rs, 1, true), CX + 30, blockY(0) + 100);
  const g2 = travel(forkP, 640, lineY(RY, rs, 3, true), CX + 30, blockY(2) + 75);
  const hlRule = (ln: string, i: number) => {
    // braces gold from {loop}, bar teal from {fork}
    const parts = ln.split(/([{}|])/);
    return parts.map((p, k) => (
      <span key={k} style={{color: (p === '{' || p === '}') && S.on('loop') ? C.gold : p === '|' && S.on('fork') ? C.teal : /::=/.test(p) ? C.text : undefined, fontWeight: (p === '{' || p === '}' || p === '|') ? 800 : 600}}>{p}</span>
    ));
  };
  return (
    <>
      <H color={C.teal}>The parser’s insides</H>
      <In at="rules" x={0} y={0} from="fade">
        <Listing x={RXc} y={RY} w={840} s={rs} lang="plain" title="grammar" code={RULES.join('\n')} render={(ln, i) => S.on('rules', 0) && S.f >= ap(i) - 20 ? hlRule(ln, i) : <span style={{opacity: 0.25}}>{ln}</span>} />
      </In>
      <In at="rules" d={20} x={RXc} y={560} w={840}><T s={26} w={600} c={C.dim}>{'{ … }'} repeat zero or more times · {'|'} or</T></In>
      {SKEL.map((b, i) => S.f >= ap(i) ? (
        <div key={i} style={{position: 'absolute', left: CX, top: blockY(i), opacity: interpolate(S.f, [ap(i), ap(i) + 12], [0, 1], CL)}}>
          <Listing x={0} y={0} w={820} s={24} lang="pascal" code={b.code}
            style={{background: i > 0 && sink > 0 ? `${shade(sink)}, #0d1328` : '#0d1328'}}
            hl={[{at: 'loop', a: i < 2 ? 3 : 0, b: i < 2 ? 4 : 0, c: C.gold, until: 'fork'}, {at: 'fork', a: i === 2 ? 2 : 0, b: i === 2 ? 3 : 0, c: C.teal, until: 'sink'}]} />
        </div>
      ) : null)}
      {S.f >= ap(0) ? <Illus x={CX} y={232} t="outline, for example" /> : null}
      {/* travelling glyphs */}
      {S.on('loop', 10) && loopP < 1 ? <div style={{position: 'absolute', zIndex: 6, left: g1.x - 40, top: g1.y - 40, fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.gold, transform: `rotate(${loopP * 360}deg)`}}>{loopP < 0.5 ? '{}' : '↻'}</div> : null}
      {S.on('fork', 10) && forkP < 1 ? <div style={{position: 'absolute', zIndex: 6, left: g2.x - 30, top: g2.y - 40, fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.teal}}>{forkP < 0.5 ? '|' : '⑂'}</div> : null}
      {S.on('loop', 46) ? <In at="loop" d={46} x={RXc} y={640} w={840}><T s={32} w={800} c={C.gold}>{'{ }'} becomes a loop: while</T></In> : null}
      {S.on('fork', 46) ? <In at="fork" d={46} x={RXc} y={700} w={840}><T s={32} w={800} c={C.teal}>{'|'} becomes a choice: if … else</T></In> : null}
      {S.on('sink') ? (
        <>
          <In at="sink" x={RXc} y={790} w={840}><T s={32} w={800} c={C.text}>Public: <span style={{color: PUB}}>expr</span> only · <span style={{color: PRIV}}>term, factor</span> private</T></In>
          <Lab x={CX + 650} y={blockY(0) + 8} c={PUB}>public</Lab>
          <Lab x={CX + 640} y={blockY(1) + 8} c={PRIV}>private</Lab>
          <Lab x={CX + 640} y={blockY(2) + 8} c={PRIV}>private</Lab>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0604 Three organizations
type P = {x: number; y: number};
const CARDS = ['scan', 'getch', 'getnum', 'expr', 'term', 'factor'];
const SC = (n: string) => ['scan', 'getch', 'getnum'].includes(n);
// layout A: one table; B: nested (cards inside each other); C: three folders
const LA: Record<string, P> = {scan: {x: 160, y: 640}, getch: {x: 420, y: 640}, getnum: {x: 680, y: 640}, expr: {x: 1060, y: 640}, term: {x: 1320, y: 640}, factor: {x: 1580, y: 640}};
const LB: Record<string, P> = {scan: {x: 150, y: 330}, getch: {x: 190, y: 420}, getnum: {x: 190, y: 500}, expr: {x: 150, y: 620}, term: {x: 190, y: 710}, factor: {x: 230, y: 800}};
const LC: Record<string, P> = {scan: {x: 170, y: 520}, getch: {x: 170, y: 600}, getnum: {x: 170, y: 680}, expr: {x: 830, y: 520}, term: {x: 830, y: 600}, factor: {x: 830, y: 680}};
const NEST_SRC = `function expr : integer;
  var … ;
  function term : integer;
    var … ;
    function factor : integer;
      var … ;
    begin
      … factor's statements …
    end;
  begin
    … term's statements …
  end;
begin
  … expr's statements …
end;`;
export const S0604: React.FC = () => {
  const S = useS();
  const b = S.ease('nest', 40), c = S.ease('units', 40);
  const pos = (n: string): P => {
    const a = LA[n], m = LB[n], z = LC[n];
    const x1 = lerp(a.x, m.x, b), y1 = lerp(a.y, m.y, b);
    return {x: lerp(x1, z.x, c), y: lerp(y1, z.y, c)};
  };
  const flatO = 1 - b;
  const spanN = Math.max(120, S.at('units') - S.at('nest'));
  const scroll = interpolate(S.f, [S.at('nest', spanN * 0.4), S.at('nest', spanN * 0.75)], [0, 1], CL);
  const counted = Math.round(scroll * 11);
  const VX = 980, VY = 300, VW = 840, VH = 440, ls = 28;
  const lineH = ls * 1.42;
  const warn = S.on('flat', 0) ? interpolate(S.f, [S.at('nest', -160), S.at('nest', -130)], [0, 1], CL) : 0;
  return (
    <>
      <H color={C.teal}>Three organizations</H>
      {/* ---------- A: one level */}
      {flatO > 0.01 ? (
        <div style={{opacity: flatO}}>
          <Lab x={100} y={280} c={C.blue}>1 · all at one level</Lab>
          <div style={{position: 'absolute', left: 100, top: 600, width: 1720, height: 140, borderRadius: 16, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.3)}`}} />
          {['ch', 'tok'].map((v, i) => (
            <div key={v} style={{position: 'absolute', left: 830 + i * 170, top: 400, width: 120, height: 64, borderRadius: 10, background: rgba(DATA, 0.18), border: `2.5px solid ${DATA}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: DATA, opacity: S.sp('flat', 20 + i * 6)}}>{v}</div>
          ))}
          <Svg>
            {CARDS.map((n, i) => ['ch', 'tok'].map((v, j) => {
              const p = LA[n];
              const bad = !SC(n);
              const col = bad && warn > 0 ? C.red : C.gold;
              return <line key={n + v} x1={890 + j * 170} y1={464} x2={p.x + 85} y2={p.y} stroke={col} strokeWidth={3} opacity={0.55 * S.lin('flat', 20, 40 + i * 4)} />;
            }))}
            <line x1={960} y1={560} x2={960} y2={770} stroke={C.dim} strokeWidth={3} strokeDasharray="8 10" opacity={S.lin('flat', 20, 100)} />
          </Svg>
          {S.on('flat', 100) ? <In at="flat" d={100} x={760} y={780} w={400}><T s={24} w={600} c={C.dim} center>scanner | parser: only in the designer’s mind</T></In> : null}
          {warn > 0 ? <In at="nest" d={-130} x={1180} y={400} w={640}><T s={26} w={700} c={C.red}>ch and tok reach the parser too</T></In> : null}
        </div>
      ) : null}
      {/* ---------- B: nested boxes and the scrolling listing */}
      {b > 0 && c < 1 ? (
        <div style={{opacity: b * (1 - c)}}>
          <Lab x={100} y={280} c={C.blue}>2 · nested procedures</Lab>
          <div style={{position: 'absolute', left: 130, top: 320, width: 330, height: 250, borderRadius: 14, border: `2.5px solid ${rgba(C.blue, 0.6)}`}} />
          <div style={{position: 'absolute', left: 130, top: 610, width: 400, height: 280, borderRadius: 14, border: `2.5px solid ${rgba(C.blue, 0.6)}`}} />
          <div style={{position: 'absolute', left: 170, top: 700, width: 340, height: 180, borderRadius: 12, border: `2.5px solid ${rgba(C.blue, 0.45)}`}} />
          <div style={{position: 'absolute', left: 210, top: 790, width: 280, height: 82, borderRadius: 10, border: `2.5px solid ${rgba(C.blue, 0.35)}`}} />
          <div style={{position: 'absolute', left: VX, top: VY - 6, opacity: S.lin('nest', 20, 30)}}>
            <div style={{position: 'relative', width: VW, height: VH, overflow: 'hidden', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`}}>
              <div style={{position: 'absolute', left: 0, top: 16 - scroll * (15 * lineH + 32 - VH) , width: VW}}>
                {NEST_SRC.split('\n').map((ln, i) => (
                  <div key={i} style={{fontFamily: MONO, fontSize: ls, lineHeight: `${lineH}px`, whiteSpace: 'pre', padding: '0 24px', color: i === 0 || i === 12 ? C.gold : C.text, background: i === 0 || i === 12 ? rgba(C.gold, 0.1) : undefined}}>{ln.replace(/^(\s*)(function|var|begin|end)/, '$1$2')}</div>
                ))}
              </div>
            </div>
          </div>
          <div style={{position: 'absolute', left: VX, top: VY + VH + 14, display: 'flex', gap: 20, alignItems: 'baseline', opacity: S.lin('nest', 20, 30)}}>
            <T s={26} w={700} c={C.dim}>lines between <span style={{fontFamily: MONO, color: C.gold}}>expr</span>’s name and its <span style={{fontFamily: MONO, color: C.gold}}>begin</span>:</T>
            <T s={40} w={800} c={C.gold} mono>{counted}</T>
          </div>
          <Illus x={VX + VW - 160} y={VY + VH + 70} t="outline" />
        </div>
      ) : null}
      {/* ---------- C: three folders */}
      {c > 0 ? (
        <div style={{opacity: c}}>
          <Lab x={100} y={280} c={C.blue}>3 · units</Lab>
          {[{x: 130, t: 'Scanner', tab: 'token · lookahead · lookvalue · scan · scaninit', w: 620}, {x: 790, t: 'Parser', tab: 'expr', w: 420}, {x: 1250, t: 'Controller', tab: 'uses Scanner, Parser', w: 540}].map((f, i) => (
            <div key={i} style={{position: 'absolute', left: f.x, top: 380}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: f.w, height: 58, borderRadius: '14px 14px 0 0', background: '#c9a96e', color: '#2a2418', fontFamily: MONO, fontSize: 21, fontWeight: 700, padding: '6px 16px', boxSizing: 'border-box', lineHeight: 1.2}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 22}}>{f.t}</div>
                <div style={{whiteSpace: 'nowrap', overflow: 'hidden'}}>{f.tab}</div>
              </div>
              <div style={{position: 'absolute', left: 0, top: 58, width: f.w, height: 400, borderRadius: '0 0 14px 14px', background: '#a8894f', opacity: 0.35}} />
            </div>
          ))}
          <div style={{position: 'absolute', left: 1290, top: 520, fontFamily: MONO, fontSize: 26, color: C.text}}>begin … end.</div>
          {['ch', 'tok'].map((v, i) => <div key={v} style={{position: 'absolute', left: 420, top: 520 + i * 80, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: DATA}}>{v}</div>)}
          {S.on('units', 60) ? <In at="units" d={60} x={130} y={880} w={1660}><T s={28} w={700} c={C.green}>The split is in the text; the compiler checks units meet only through interfaces.</T></In> : null}
        </div>
      ) : null}
      {/* the cards themselves travel between layouts */}
      {CARDS.map((n, i) => {
        const p = pos(n);
        return S.on('flat', i * 4) ? <Card key={n} x={p.x} y={p.y} t={n} c={SC(n) ? C.gold : C.violet} o={S.sp('flat', i * 4)} z={3} /> : null;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0605 What the units version says
export const S0605: React.FC = () => {
  const S = useS();
  const init = S.ease('init', 30);
  const tr = S.ease('traces', 20);
  // scanner's cards use ch / tok in turn
  const use = Math.floor((S.f - S.at('tab', 120)) / 30);
  const users = ['getch', 'getnum', 'scan', 'scaninit'];
  const FX = 120, FY = 300;
  const dimAll = 1 - 0.8 * tr;
  const path = (k: number, off: number) => {
    // call depth over time: controller → scaninit, expr → term → factor → scan → getch, ...
    const D = [0, 1, 0, 1, 2, 3, 4, 5, 4, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0];
    const x0 = 260, x1 = 1660, y0 = 820;
    return D.map((d, i) => `${i ? 'L' : 'M'}${x0 + ((x1 - x0) * i) / (D.length - 1)},${y0 - d * 85 + off}`).join(' ');
  };
  const merge = S.ease('traces', 30, 60);
  return (
    <>
      <H color={C.teal}>What the units version says</H>
      <div style={{opacity: dimAll}}>
        {/* Scanner folder */}
        <div style={{position: 'absolute', left: FX, top: FY, opacity: S.sp('tab')}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 700, height: 70, borderRadius: '14px 14px 0 0', background: '#c9a96e', color: '#2a2418', padding: '6px 18px', boxSizing: 'border-box', boxShadow: S.on('tab', 40) ? `0 0 0 4px ${rgba(C.violet, 0.8)}` : undefined}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 22}}>Scanner · interface</div>
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, whiteSpace: 'nowrap'}}>token · lookahead · lookvalue · scan{init > 0.9 ? <span style={{color: '#0b6b5f'}}> · scaninit</span> : null}</div>
          </div>
          <div style={{position: 'absolute', left: 0, top: 70, width: 700, height: 520, borderRadius: '0 0 14px 14px', background: `${shade(1.5)}, #3b3220`}} />
        </div>
        {S.on('tab') ? (
          <>
            {['ch', 'tok'].map((v, i) => (
              <div key={v} style={{position: 'absolute', left: FX + 470, top: FY + 140 + i * 110, width: 140, height: 70, borderRadius: 10, border: `2.5px solid ${DATA}`, background: rgba(DATA, use >= 0 && use % 2 === i ? 0.45 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: DATA}}>{v}</div>
            ))}
            {users.map((u, i) => {
              const y = u === 'scaninit' ? lerp(FY + 470, FY + 30, init) : FY + 110 + i * 90;
              const lit = use >= 0 && use % 4 === i && !(u === 'scaninit' && init > 0);
              return <Card key={u} x={FX + 40} y={y} t={u} c={C.gold} w={200} lit={lit ? 1 : 0} o={u === 'scaninit' ? 1 - interpolate(init, [0.8, 1], [0, 1], CL) : 1} z={4} />;
            })}
            <Svg>
              {users.slice(0, 3).map((u, i) => {
                const lit = use >= 0 && use % 4 === i;
                return lit ? <line key={u} x1={FX + 240} y1={FY + 140 + i * 90} x2={FX + 470} y2={FY + 175 + (use % 2) * 110} stroke={C.gold} strokeWidth={4} /> : null;
              })}
            </Svg>
            {/* Parser looks in and sees only the tab */}
            <In at="tab" d={20} x={1150} y={300} w={660} h={170}>
              <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${rgba(C.violet, 0.85)}`, background: rgba(C.violet, 0.08), padding: '14px 22px'}}>
                <T s={28} w={800} c={C.violet} mono>unit Parser;</T>
                <T s={26} w={600} mono style={{marginTop: 4}}>interface uses Scanner;</T>
                <T s={24} w={600} c={C.dim} style={{marginTop: 6}}>can call <span style={{color: C.text, fontFamily: MONO}}>scan</span> · not <span style={{color: C.red, fontFamily: MONO}}>getch</span>, <span style={{color: C.red, fontFamily: MONO}}>getnum</span></T>
              </div>
            </In>
            <Svg><Arrow x1={1150} y1={360} x2={FX + 710} y2={FY + 30} at="tab" d={40} color={C.violet} w={5} dash /></Svg>
          </>
        ) : null}
        {/* Controller calls scaninit first; Modula-2 initializes itself */}
        <In at="init" d={20} x={1150} y={520} w={660} h={150}>
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${rgba(C.blue, 0.8)}`, background: rgba(C.blue, 0.08), padding: '14px 22px'}}>
            <T s={26} w={800} c={C.blue} mono>program Controller;</T>
            <T s={26} w={600} mono style={{marginTop: 4}}>begin <span style={{color: C.gold, background: rgba(C.gold, 0.15 * S.lin('init', 10, 50))}}>scaninit;</span> … end.</T>
          </div>
        </In>
        <In at="init" d={110} x={1150} y={710} w={660} h={170}>
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.06), padding: '14px 22px', position: 'relative'}}>
            <T s={26} w={800} c={C.teal}>Modula-2 module</T>
            <T s={24} w={600} c={C.text} style={{marginTop: 6}}>execution begins → its hidden initialization runs, uncalled</T>
            <div style={{position: 'absolute', right: 20, top: 14, width: 26, height: 26, borderRadius: 13, background: C.teal, opacity: interpolate(S.f, [S.at('init', 150), S.at('init', 160), S.at('init', 190), S.at('init', 210)], [0, 1, 1, 0.35], CL)}} />
          </div>
        </In>
      </div>
      {/* three run traces, drawn over one another */}
      {tr > 0 ? (
        <>
          <div style={{position: 'absolute', left: 230, top: 420, width: 1480, height: 470, borderRadius: 18, background: rgba(C.bg, 0.85 * tr), border: `2px solid ${rgba(C.slate, 0.4 * tr)}`}} />
          <Svg>
            {[{c: C.blue, off: -24}, {c: C.gold, off: 0}, {c: C.violet, off: 24}].map((t, k) => {
              const ev = S.ease('traces', 30, 6 + k * 10);
              return <path key={k} d={path(k, t.off * (1 - merge))} fill="none" stroke={t.c} strokeWidth={k === 2 ? 4 : 6} strokeDasharray="4000" strokeDashoffset={4000 * (1 - ev)} opacity={0.9} />;
            })}
          </Svg>
          <In at="traces" x={260} y={440} w={1400} from="fade">
            <T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>call depth at run time · <span style={{color: C.blue}}>one level</span> · <span style={{color: C.gold}}>nested</span> · <span style={{color: C.violet}}>units</span></T>
          </In>
          <Illus x={1500} y={844} />
          {S.on('traces', 90) ? <In at="traces" d={90} x={260} y={900} w={1400}><T s={32} w={800} c={C.green} center>The same procedures run. Only the text differs.</T></In> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0701 Exporting and importing
const EXP = ['token', 'lookahead', 'lookvalue', 'scan', 'scaninit'];
const INOUT = ['Read', 'ReadString', 'ReadInt', 'Write', 'WriteLn', 'WriteInt', 'WriteString'];
export const S0701: React.FC = () => {
  const S = useS();
  const SX = 120, SY = 290;
  const PX = 1180, PY = 290;
  const rowH = 44;
  const own = ['expr', 'term', 'factor'];
  const dealt = EXP.map((_, i) => S.ease('deal', 24, 40 + i * 10));
  const pick = S.ease('pick', 30, 50);
  const fanO = S.sp('pick');
  return (
    <>
      <H color={C.teal}>Exporting and importing</H>
      <In at="flag" x={0} y={0} from="fade">
        <ModuleBox x={SX} y={SY} w={480} name="Scanner" pub={[]} priv={['ch', 'tok', 'getch', 'getnum']} ph={EXP.length * 42 + 40} s={26} />
      </In>
      {EXP.map((n, i) => {
        const p = dealt[i];
        const x = lerp(SX + 26, PX + 30, p), y = lerp(SY + 70 + i * 42, PY + 90 + (own.length + i) * rowH, p);
        return S.on('flag', 10 + i * 6) ? (
          <div key={n} style={{position: 'absolute', zIndex: 5, left: x, top: y, display: 'flex', gap: 10, alignItems: 'center', opacity: S.sp('flag', 10 + i * 6), transform: `rotate(${Math.sin(Math.PI * p) * -8}deg)`}}>
            <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{n}</span>
            <span style={{fontSize: 20, color: C.teal}}>⚑</span>
            {p >= 1 ? <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 600, color: C.dim}}>from Scanner</span> : null}
          </div>
        ) : null;
      })}
      {EXP.map((n, i) => S.on('deal', 40 + i * 10) ? <div key={'g' + n} style={{position: 'absolute', zIndex: 4, left: SX + 26, top: SY + 70 + i * 42, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: rgba(C.text, 0.45)}}>{n} <span style={{fontSize: 20, color: rgba(C.teal, 0.6)}}>⚑</span></div> : null)}
      <In at="flag" d={20} x={SX} y={SY - 46} w={480} from="fade"><T s={22} w={700} c={C.teal}>⚑ exported</T></In>
      <In at="flag" x={PX} y={PY} w={620} h={90 + (own.length + EXP.length) * rowH + 20}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${rgba(C.violet, 0.8)}`, background: rgba(C.violet, 0.06), padding: '14px 26px'}}>
          <T s={26} w={800} c={C.violet} mono>unit Parser; <span style={{color: C.text, opacity: S.lin('deal', 10)}}>uses Scanner;</span></T>
          <T s={20} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginTop: 6}}>declarations</T>
          {own.map((n, i) => <div key={n} style={{position: 'absolute', left: 30, top: 90 + i * rowH, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{n}</div>)}
        </div>
      </In>
      {/* InOut fan and selective import */}
      {S.on('pick') ? (
        <>
          <div style={{position: 'absolute', left: 120, top: 800, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: fanO}}><span style={{color: C.violet}}>from</span> InOut <span style={{color: C.violet}}>import</span> ReadInt, WriteInt;</div>
          {INOUT.map((n, i) => {
            const chosen = n === 'ReadInt' || n === 'WriteInt';
            const di = i - (INOUT.length - 1) / 2;
            const a = di * 3;
            const bx = 600 + di * 160, by = 1040 - (9 - di * di) * 4;
            const k = n === 'ReadInt' ? 0 : 1;
            const x = chosen ? lerp(bx, 1260 + k * 260, pick) : bx, y = chosen ? lerp(by, 910, pick) : by;
            return (
              <div key={n} style={{position: 'absolute', zIndex: chosen ? 5 : 1, left: x - 75, top: y - 120, width: 150, height: 58, borderRadius: 8, background: chosen && pick > 0 ? '#fff7e0' : '#f4ecd6', color: '#2a2418', border: chosen && pick > 0 ? `3px solid ${C.gold}` : '1.5px solid #c9bd9a', fontFamily: MONO, fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: '50% 50%', transform: `rotate(${chosen ? a * (1 - pick) : a}deg)`, opacity: fanO * (chosen ? 1 : 1 - 0.5 * pick), boxShadow: '0 6px 12px rgba(0,0,0,0.4)'}}>{n}</div>
            );
          })}
          {S.on('pick', 80) ? <In at="pick" d={80} x={1180} y={880} w={640}><T s={26} w={700} c={C.dim}>just these two; nothing else</T></In> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 An opaque type
const Tile: React.FC<{x: number; y: number; w: number; h: number; t: string; s?: number; o?: number; tail?: number}> = ({x, y, w, h, t, s = 44, o = 1, tail = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    {tail > 0 ? (
      <svg width={w + 140} height={h + 80} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M${w - 40},${h - 30} L${w - 40 + 110 * tail},${h + 40 * tail}`} stroke={C.teal} strokeWidth={6} strokeLinecap="round" />
        <circle cx={w - 40} cy={h - 30} r={8} fill={C.teal} />
      </svg>
    ) : null}
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(160deg,#1a1d26,#050608)', border: '2.5px solid #3b4258', boxShadow: '0 16px 30px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text}}>{t}</div>
  </div>
);
const M2_IFACE = `type stack;
function newstack : stack;
procedure push(a : integer; s : stack);
function pop(s : stack) : integer;`;
export const S0702: React.FC = () => {
  const S = useS();
  const TX = 1080, TY = 290, TW = 380, TH = 220;
  return (
    <>
      <H color={C.violet}>An opaque type</H>
      <In at="tile" x={0} y={0} from="fade">
        <Listing x={100} y={290} w={860} s={28} lang="pascal" title="StackManager · interface" code={M2_IFACE}
          hl={[{at: 'tile', a: 1, b: 1, c: C.violet}, {at: 'vars', a: 0, b: 0}, {at: 'handles', a: 2, b: 4, c: C.teal}]} />
      </In>
      <In at="tile" d={10} x={0} y={0} from="pop"><Tile x={TX} y={TY} w={TW} h={TH} t="stack" s={52} tail={S.ease('tile', 20, 60)} /></In>
      {S.on('tile', 70) ? <In at="tile" d={70} x={TX + 40} y={TY + TH + 40} w={300} from="fade"><T s={24} w={700} c={C.teal}>implicitly a pointer</T></In> : null}
      <In at="tile" d={20} x={TX} y={TY - 44} w={TW} from="fade"><T s={22} w={700} c={C.dim}>only the name is exported</T></In>
      {S.on('vars') ? (
        <>
          <In at="vars" x={100} y={560} w={860}><T s={30} w={700} mono><span style={{color: C.violet}}>var</span> s, t : stack;</T></In>
          <In at="vars" d={10} x={0} y={0} from="pop"><Tile x={180} y={640} w={200} h={120} t="s" s={40} /></In>
          <In at="vars" d={16} x={0} y={0} from="pop"><Tile x={640} y={640} w={200} h={120} t="t" s={40} /></In>
          {[{t: 's := t', d: 60, y: 660}, {t: 's = t', d: 90, y: 730}].map((o, i) => (
            <In key={i} at="vars" d={o.d} x={400} y={o.y} w={240}><T s={28} w={700} mono center>{o.t} <span style={{color: C.green}}>✓</span></T></In>
          ))}
          {S.on('vars', 60) ? <In at="vars" d={100} x={100} y={800} w={860}><T s={26} w={600} c={C.dim}>assign and compare: on the tiles themselves</T></In> : null}
        </>
      ) : null}
      {S.on('handles') ? ['newstack', 'push', 'pop'].map((h, i) => {
        const p = S.sp('handles', i * 8);
        return (
          <div key={h} style={{position: 'absolute', left: 1530, top: 300 + i * 120, opacity: p, transform: `translateY(${(1 - p) * -30}px) rotate(${Math.sin((S.f - S.at('handles', i * 8)) / 8) * 4 * (1 - clamp01((S.f - S.at('handles', i * 8)) / 40))}deg)`, transformOrigin: '30px 0'}}>
            <svg width={60} height={50} style={{position: 'absolute', left: 0, top: -10}}><circle cx={30} cy={24} r={16} fill="none" stroke={C.teal} strokeWidth={6} /></svg>
            <div style={{position: 'absolute', left: 60, top: 0, padding: '8px 16px', borderRadius: 10, background: rgba(C.teal, 0.16), border: `2.5px solid ${C.teal}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{h}</div>
          </div>
        );
      }) : null}
      <Svg>{S.on('handles') ? [0, 1, 2].map(i => <line key={i} x1={TX + TW} y1={TY + 40 + i * 60} x2={1530} y2={314 + i * 120} stroke={rgba(C.teal, 0.5)} strokeWidth={3} strokeDasharray="6 8" opacity={S.lin('handles', 12, i * 8)} />) : null}</Svg>
      {S.on('handles', 40) ? <In at="handles" d={40} x={1100} y={680} w={720}><T s={28} w={700} c={C.teal}>every other operation: one of these handles</T></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0703 Behind the name
const REP = `type stack = ^rep;
     rep = record
       elements : array [0..100] of integer;
       top : integer
     end;`;
const NEWSTACK = `function newstack : stack;
  var s : stack;
begin
  new(s); s^.top := 0; newstack := s
end;`;
export const S0703: React.FC = () => {
  const S = useS();
  const FY = 440;            // the interface floor
  const open = S.ease('trap', 30, 6);
  const nw = S.ease('new', 20, 20), topSet = S.on('new', 60), handUp = S.ease('new', 30, 100);
  const TX = 780, TW = 360;
  return (
    <>
      <H color={C.violet}>Behind the name</H>
      <Lab x={100} y={FY - 44} c={C.teal}>interface</Lab>
      <Lab x={100} y={FY + 20} c={PRIV}>private</Lab>
      {/* floor with a trapdoor under the tile */}
      <div style={{position: 'absolute', left: 100, top: FY, width: TX - 100 - 20, height: 12, background: rgba(C.teal, 0.6), borderRadius: 6}} />
      <div style={{position: 'absolute', left: TX + TW + 20, top: FY, width: 1820 - TX - TW - 20, height: 12, background: rgba(C.teal, 0.6), borderRadius: 6}} />
      {[0, 1].map(k => <div key={k} style={{position: 'absolute', left: TX - 20 + k * (TW / 2 + 20) + (k ? 1 : -1) * open * (TW / 2 + 10), top: FY - 4, width: TW / 2 + 20, height: 20, background: '#7a6a8a', border: '2px solid #a99abb', boxSizing: 'border-box', borderRadius: 4, opacity: 1 - 0.6 * open}} />)}
      {open > 0 ? <div style={{position: 'absolute', left: TX - 10, top: FY, width: TW + 20, height: 24 * open, background: 'linear-gradient(180deg, #000 0%, transparent 100%)', opacity: 0.8}} /> : null}
      <div style={{position: 'absolute', left: TX, top: lerp(FY - 200, FY - 230, open), opacity: 1}}><Tile x={0} y={0} w={TW} h={180} t="stack" s={48} /></div>
      {open > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: open}}>
          <Listing x={100} y={FY + 70} w={900} s={27} lang="pascal" code={REP} style={{background: `${shade()}, #0d1328`}} />
        </div>
      ) : null}
      {S.on('new') ? (
        <>
          <Listing x={100} y={FY + 330} w={900} s={24} lang="pascal" code={NEWSTACK} hl={[{at: 'new', a: 4, b: 4, c: C.gold}]} style={{opacity: S.lin('new', 12)}} />
          {/* the record */}
          <div style={{position: 'absolute', left: 1180, top: FY + 140, opacity: nw, transform: `scale(${0.7 + 0.3 * nw})`, transformOrigin: '0 0'}}>
            <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>rep</div>
            <div style={{width: 560, borderRadius: 14, border: `2.5px solid ${C.slate}`, background: '#101833', padding: 18, boxSizing: 'border-box'}}>
              <div style={{fontFamily: MONO, fontSize: 22, color: C.slate}}>elements [0..100]</div>
              <div style={{display: 'flex', gap: 4, marginTop: 8}}>{Array.from({length: 12}, (_, i) => <div key={i} style={{width: 36, height: 36, border: `2px solid ${rgba(C.slate, 0.6)}`, borderRadius: 4, fontFamily: MONO, fontSize: 18, color: C.dim, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 11 ? '…' : ''}</div>)}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
                <div style={{fontFamily: MONO, fontSize: 24, color: C.slate}}>top</div>
                <div style={{width: 70, height: 46, borderRadius: 6, border: `2.5px solid ${topSet ? DATA : C.slate}`, background: topSet ? rgba(DATA, 0.18) : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: DATA}}>{topSet ? '0' : '?'}</div>
              </div>
            </div>
          </div>
          {/* the pointer s handed up through the trapdoor */}
          <Svg>
            {S.on('new', 100) ? <Arrow x1={lerp(1180, TX + 200, handUp)} y1={lerp(FY + 150, FY - 60, handUp)} x2={1180} y2={FY + 200} at="new" d={100} color={C.teal} w={6} dur={20} /> : null}
          </Svg>
          {S.on('new', 100) ? <div style={{position: 'absolute', left: lerp(1150, TX + 170, handUp), top: lerp(FY + 100, FY - 110, handUp), fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.teal}}>s</div> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0704 Where the imitation leaks (pause)
const Rec: React.FC<{x: number; y: number; o?: number; grey?: number; v?: string}> = ({x, y, o = 1, grey = 0, v = '10'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 130, opacity: o, filter: grey ? `grayscale(${grey})` : undefined, borderRadius: 14, border: `2.5px solid ${grey > 0.5 ? rgba(C.slate, 0.4) : C.slate}`, background: '#101833', padding: '12px 18px', boxSizing: 'border-box'}}>
    <div style={{fontFamily: MONO, fontSize: 20, color: C.dim}}>rep</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10}}>
      <div style={{fontFamily: MONO, fontSize: 22, color: C.dim}}>holds</div>
      <div style={{width: 64, height: 48, border: `2px solid ${C.slate}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: grey > 0.5 ? C.dim : DATA}}>{v}</div>
    </div>
  </div>
);
export const S0704: React.FC = () => {
  const S = useS();
  const sw = S.ease('swing', 24);
  const gb = S.ease('garbage', 24);
  const wob = (k: number) => Math.sin(S.f / 9 + k) * 6;
  const AX = 1000, AY = 330; // answer diagram origin
  const sY = AY + 60, tY = AY + 330;
  const recS = {x: AX + 500, y: AY + 10}, recT = {x: AX + 500, y: AY + 290};
  // s's arrow end swings from its own record to t's
  const sEnd = {x: recS.x, y: lerp(recS.y + 65, recT.y + 40, sw)};
  return (
    <>
      <H color={C.violet}>Where the imitation leaks</H>
      {/* dangling references */}
      <In at="loose" out="q" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 140, top: 280, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.amber, whiteSpace: 'nowrap'}}>1 · initialization is explicit</div>
        {['s', 't'].map((n, i) => (
          <div key={n} style={{position: 'absolute', left: 160, top: 380 + i * 180}}>
            <div style={{width: 120, height: 90, borderRadius: 12, border: `2.5px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700}}>{n}</div>
            <svg width={300} height={120} style={{position: 'absolute', left: 120, top: 0, overflow: 'visible'}}>
              <path d={`M0,45 C80,${45 + wob(i)} 150,${80 + wob(i + 2)} 220,${110 + wob(i + 1)}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="10 8" />
              <circle cx={220} cy={110 + wob(i + 1)} r={8} fill="none" stroke={C.red} strokeWidth={4} />
            </svg>
            <div style={{position: 'absolute', left: 360, top: 70, fontFamily: MONO, fontSize: 30, color: C.red}}>?</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 700, top: 470, width: 900, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>Until <span style={{fontFamily: MONO, color: C.teal}}>newstack</span> is called, s and t dangle.</div>
      </In>
      {/* the question */}
      <In at="q" x={100} y={280} w={820}>
        <div style={{boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.amber, 0.6)}`, background: rgba(C.amber, 0.07), padding: '22px 30px'}}>
          <T s={28} w={700} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>2 · try it</T>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, lineHeight: 1.45, marginTop: 10, whiteSpace: 'pre'}}>{'s := newstack; t := newstack;\npush(10, s);  push(10, t);'}</div>
          <T s={34} w={700} style={{marginTop: 14}}>Is <span style={{fontFamily: MONO}}>s = t</span> ?</T>
          <T s={34} w={700} style={{marginTop: 6}}>And after <span style={{fontFamily: MONO}}>s := t</span> ?</T>
        </div>
      </In>
      <Ring x={510} y={790} />
      {/* the answer */}
      {S.on('ans') ? (
        <>
          <In at="ans" x={0} y={0} from="fade">
            {[{n: 's', y: sY}, {n: 't', y: tY}].map(v => (
              <div key={v.n} style={{position: 'absolute', left: AX, top: v.y, width: 110, height: 90, borderRadius: 12, border: `2.5px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700}}>{v.n}</div>
            ))}
            <Rec x={recS.x} y={recS.y} grey={gb} o={1 - 0.4 * gb} />
            <Rec x={recT.x} y={recT.y} />
          </In>
          <Svg>
            <Arrow x1={AX + 112} y1={sY + 45} x2={sEnd.x - 4} y2={sEnd.y} at="ans" d={8} color={sw > 0 ? C.gold : C.teal} w={6} />
            <Arrow x1={AX + 112} y1={tY + 45} x2={recT.x - 4} y2={recT.y + 65} at="ans" d={14} color={C.teal} w={6} />
          </Svg>
          <In at="ans" d={40} x={100} y={720} w={820}>
            <T s={40} w={800} c={C.red}>s = t : false</T>
            <T s={26} w={600} c={C.dim} style={{marginTop: 4}}>= compares pointers: two different records</T>
          </In>
          {S.on('swing') ? <In at="swing" d={20} x={100} y={840} w={820}><T s={40} w={800} c={C.green}>after s := t : true</T></In> : null}
          {S.on('garbage') ? (
            <In at="garbage" d={10} x={recS.x + 240} y={recS.y + 30} w={240} from="fade">
              <div style={{display: 'inline-block', padding: '6px 14px', borderRadius: 8, background: rgba(C.slate, 0.2), border: `2px solid ${C.slate}`, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.slate}}>garbage</div>
              <T s={22} w={600} c={C.dim} style={{marginTop: 6}}>unreachable</T>
            </In>
          ) : null}
        </>
      ) : null}
      {S.on('fix') ? (
        <In at="fix" x={980} y={800} w={840}>
          <div style={{boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.1), padding: '16px 24px'}}>
            <T s={30} w={800} c={C.violet}>Classes are designed to remove both limits</T>
            <T s={24} w={600} c={C.dim} style={{marginTop: 4}}><s>explicit initialization</s> · <s>pointer rules for = and :=</s></T>
          </div>
        </In>
      ) : null}
    </>
  );
};
