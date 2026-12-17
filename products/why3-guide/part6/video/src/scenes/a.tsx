// Chapters 0 and 1: cold open; the shape of a program function.
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, Code, W, Lb, Note, ChipAt, ToolRoll, useBump, lerp, clamp01, Strike} from './_shared';

// ---------------------------------------------------------------- S0001 Eight tools
export const Title: React.FC<{at: string | number; y?: number; d?: number}> = ({at, y = 150, d = 0}) => (
  <In at={at} d={d} x={0} y={y} w={1920} from="fade">
    <T s={92} w={800} center lh={1}>State, Ghosts and Loops</T>
  </In>
);
export const S0001: React.FC = () => {
  const S = useS();
  const bump = useBump();
  const ks = [1, 2, 3, 4, 5, 6, 7, 8].map(i => `t${i}`);
  return (
    <>
      <div style={{opacity: S.lin('roll', 14)}}>
        <ToolRoll open={S.ease('unroll', 54, 6)} tie={1 - S.ease('unroll', 16)} lift={ks.map(k => bump(k, 0.3))} caps={ks.map(k => S.lin(k, 10))} bright={ks.map(k => S.lin(k, 8) - S.lin(k, 20, 30) * 0.6)} />
      </div>
      <Lb at="roll" d={4} out="unroll" x={0} y={880} w={1920} center s={34} c={C.dim} wt={500}>in logic: nothing changes, nothing happens</Lb>
      <Title at="t8" d={6} />
    </>
  );
};

// ---------------------------------------------------------------- S0101 Two pages of one atlas
const LEFT_ISLES = ['42', 'x', '()', '{ f = e; }', '{ e with f = e; }', 'e.f', 'f x', '- x', 'not', 'if', 'match', 'let', 'let rec … with', 'fun', 'begin … end'];
type Region = {k: string; name: string; c: string; x: number; y: number; w: number; h: number; lines: string[]; note?: string};
const REGIONS: Region[] = [
  {k: 'coll', name: 'collections', c: C.teal, x: 1000, y: 330, w: 430, h: 200, lines: ['a[i]   a[i <- v]', 'a[i..j] a[i..] a[..j]'], note: "primes ' allowed after the brackets"},
  {k: 'assign', name: 'assignment · sequence', c: C.blue, x: 1445, y: 330, w: 335, h: 150, lines: ['e1 <- e2', 'e1; e2']},
  {k: 'loops', name: 'loops', c: C.violet, x: 1000, y: 545, w: 430, h: 225, lines: ['while … do … done', 'for … to/downto …', 'for p in e with S', 'break   continue']},
  {k: 'exc', name: 'exceptions', c: C.red, x: 1445, y: 495, w: 335, h: 150, lines: ['raise E e', 'try … with … end']},
  {k: 'check', name: 'checkpoints', c: C.green, x: 1445, y: 660, w: 335, h: 110, lines: ['assert assume', 'check']},
  {k: 'labels', name: 'labels', c: C.gold, x: 1000, y: 785, w: 430, h: 110, lines: ['label A in e']},
];
const BLOB = ['34px 64px 40px 70px / 54px 34px 62px 40px', '60px 30px 66px 38px / 36px 58px 40px 60px', '44px 70px 30px 56px / 60px 40px 54px 34px'];
export const S0101: React.FC = () => {
  const S = useS();
  const strait = S.ease('lazy', 16);
  return (
    <>
      <H color={C.teal}>Two pages of one atlas</H>
      {/* the book */}
      <div style={{position: 'absolute', left: 110, top: 236, width: 1700, height: 700, borderRadius: 18, background: '#121a33', border: `3px solid ${C.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 130, top: 252, width: 810, height: 668, borderRadius: 10, background: rgba(C.slate, 0.06), border: `1.5px solid ${rgba(C.slate, 0.25)}`}} />
      <div style={{position: 'absolute', left: 980, top: 252, width: 810, height: 668, borderRadius: 10, background: rgba(C.slate, 0.06), border: `1.5px solid ${rgba(C.slate, 0.25)}`}} />
      {/* gutter / strait */}
      <div style={{position: 'absolute', left: 940, top: 252, width: 40, height: 668, background: strait > 0 ? rgba(W.unknown, 0.18 + 0.5 * strait) : 'linear-gradient(90deg, #0b1020, #1b2444, #0b1020)'}} />
      <Lb at="left" x={160} y={270} s={30} c={C.dim} wt={700}>shared with logic</Lb>
      <Lb at="right" x={1010} y={270} s={30} c={C.dim} wt={700}>programs only</Lb>
      <In at="left" x={160} y={330} w={760} from="fade">
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, color: C.text}}>
          {LEFT_ISLES.map((t, i) => (
            <div key={t} style={{fontFamily: MONO, fontSize: 26, color: C.slate, padding: '10px 20px', borderRadius: BLOB[i % 3], background: rgba(C.slate, 0.11), border: `2px solid ${rgba(C.slate, 0.3)}`, opacity: S.lin('left', 8, i * 3)}}>{t}</div>
          ))}
        </div>
      </In>
      {/* blank coastline on the right page */}
      <Svg>
        <path d="M1000,330 C1120,312 1240,350 1380,326 S1640,340 1780,322 L1780,910 C1640,926 1500,898 1380,916 S1120,900 1000,914 Z" fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={3} strokeDasharray="12 10" opacity={S.lin('right', 12)} />
      </Svg>
      {REGIONS.map((r, i) => {
        const p = S.sp(r.k, 0, {damping: 18});
        if (!S.on(r.k)) return null;
        return (
          <div key={r.k} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, boxSizing: 'border-box', padding: '10px 26px', borderRadius: BLOB[i % 3],
            background: rgba(r.c, 0.2 * p), border: `3px solid ${rgba(r.c, 0.85)}`, opacity: Math.min(1, p * 1.5), transform: `scale(${0.85 + 0.15 * p})`, color: C.text}}>
            <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 800, color: r.c}}>{r.name}</div>
            {r.lines.map(l => <div key={l} style={{fontFamily: MONO, fontSize: 25, color: C.text, whiteSpace: 'pre', lineHeight: 1.3}}>{l}</div>)}
            {r.note ? <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, marginTop: 4}}>{r.note}</div> : null}
          </div>
        );
      })}
      {strait > 0 ? (
        <div style={{position: 'absolute', left: 930, top: 470, width: 60, textAlign: 'center', opacity: strait, color: C.text}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.bg, background: W.unknown, borderRadius: 10, padding: '6px 0', marginBottom: 14}}>&&</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.bg, background: W.unknown, borderRadius: 10, padding: '6px 0'}}>||</div>
        </div>
      ) : null}
      <Lb at="lazy" d={8} x={700} y={942} w={520} center s={28} c={W.unknown} wt={800} style={{textShadow: '0 2px 8px #000'}}>lazy in programs</Lb>
      {/* chained comparison inset on the left page */}
      <In at="chain" x={170} y={690} w={740} from="up">
        <div style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 14, padding: '16px 22px', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 34, color: C.text}}>0 &lt; x &lt;= 10</div>
          <div style={{width: 250, height: 14, borderLeft: `3px solid ${C.gold}`, borderRight: `3px solid ${C.gold}`, borderBottom: `3px solid ${C.gold}`, marginTop: 4}} />
          <div style={{fontFamily: FONT, fontSize: 26, color: C.gold, marginTop: 8}}>one chain: <span style={{fontFamily: MONO}}>0 &lt; x /\ x &lt;= 10</span></div>
        </div>
      </In>
      <Illus x={680} y={700} at="chain" d={6} />
      <Note at="left" d={20}>grammar listed in order of decreasing precedence</Note>
    </>
  );
};

// ---------------------------------------------------------------- S0102 The label on the bottle
const ROWS: {k: string; clause: string[]; gloss: string; c?: string}[] = [
  {k: 'req', clause: ['requires { … }'], gloss: 'take only if'},
  {k: 'ens', clause: ['ensures { … result … }'], gloss: 'what it does'},
  {k: 'ret', clause: ['returns { | (a, b) -> … }'], gloss: 'what it does, by shape'},
  {k: 'raises', clause: ['raises { E1, E2 }', 'raises { | E1 x -> … }'], gloss: 'possible side effects'},
  {k: 'variant', clause: ['variant { n }', 'variant { a, b }', 'variant { t with lt }'], gloss: 'treatment ends when'},
  {k: 'div', clause: ['diverges'], gloss: 'may continue indefinitely', c: '#b06a00'},
];
export const S0102: React.FC = () => {
  const S = useS();
  const printing = ROWS.some(r => S.on(r.k) && !S.on(r.k, 18));
  let y = 452;
  return (
    <>
      <H color={C.violet}>The label on the bottle</H>
      {/* label printer */}
      <In at="label" x={110} y={270} w={420} h={210} from="left">
        <div style={{width: 420, height: 210, borderRadius: 22, background: 'linear-gradient(180deg,#2a3354,#1a2140)', border: `3px solid ${C.line}`, position: 'relative', color: C.text}}>
          <div style={{position: 'absolute', left: 30, top: 26, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, letterSpacing: 2}}>LABEL PRINTER</div>
          <div style={{position: 'absolute', left: 30, top: 80, width: 18, height: 18, borderRadius: 9, background: printing ? C.green : rgba(C.green, 0.25)}} />
          <div style={{position: 'absolute', left: 60, right: 30, top: 140, height: 16, borderRadius: 8, background: '#0a0f1f'}} />
          <div style={{position: 'absolute', left: 80, top: 148, width: 260, height: printing ? 50 : 20, background: '#efe7d4', borderRadius: '0 0 4px 4px'}} />
        </div>
      </In>
      {/* the bottle */}
      <Svg>
        <g opacity={S.lin('label', 12)}>
          <rect x={1010} y={252} width={580} height={78} rx={14} fill="#e9eef8" stroke="#9aa6c2" strokeWidth={4} />
          {[1040, 1100, 1160, 1220, 1280, 1340, 1400, 1460, 1520].map(x => <line key={x} x1={x} y1={262} x2={x} y2={320} stroke="#b8c2d8" strokeWidth={4} />)}
          <rect x={830} y={326} width={940} height={640} rx={60} fill="#5a3418" stroke="#3a2010" strokeWidth={5} />
          <rect x={850} y={346} width={60} height={600} rx={28} fill={rgba('#ffffff', 0.12)} />
        </g>
      </Svg>
      <In at="label" d={6} x={880} y={380} w={860} from="fade">
        <div style={{width: 860, height: 540, background: '#f4ecd8', borderRadius: 10, boxShadow: 'inset 0 0 0 3px #d8c9a4', color: '#1d1a14'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18, padding: '14px 26px 6px', borderBottom: '3px solid #c9b68a', color: '#1d1a14'}}>
            <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: '#7a2b1c'}}>Rx</span>
            <span style={{fontFamily: MONO, fontSize: 28, color: '#1d1a14'}}>let f …</span>
          </div>
        </div>
      </In>
      {ROWS.map(r => {
        const top = y; y += r.clause.length * 34 + 22;
        if (!S.on(r.k)) return null;
        const p = S.ease(r.k, 16);
        return (
          <div key={r.k} style={{position: 'absolute', left: 906, top, width: 820, display: 'flex', gap: 16, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, color: '#1d1a14'}}>
            <div style={{width: 470}}>{r.clause.map(c => <div key={c} style={{fontFamily: MONO, fontSize: 25, fontWeight: 700, color: r.c ?? '#5b2fa0', whiteSpace: 'pre', lineHeight: 1.36}}>{c}</div>)}</div>
            <div style={{fontFamily: FONT, fontSize: 26, fontStyle: 'italic', fontWeight: 600, color: r.c ?? '#3b352a', lineHeight: 1.3}}>{r.gloss}</div>
          </div>
        );
      })}
      {/* named clause tag */}
      <In at="names" x={110} y={520} from="pop">
        <div style={{fontFamily: MONO, fontSize: 26, color: C.text, background: rgba(C.violet, 0.18), border: `2px solid ${C.violet}`, borderRadius: 10, padding: '6px 14px'}}>requires <span style={{color: C.gold}}>pos</span> {'{ … }'}</div>
      </In>
      <Illus x={510} y={530} at="names" d={4} />
      <Svg><Arrow at="names" d={6} x1={430} y1={556} x2={898} y2={470} color={C.violet} w={3.5} bend={-30} /></Svg>
      {/* clauses after the equals sign */}
      <In at="eq" x={100} y={640} w={720}>
        <Code w={720} size={25} title="spec after =" tag="illustration" hl={[2]} hlColor={C.violet} code={`let f (x: int) : int =\n  requires { x > 0 } ensures { result > x }\n  x + 1`} />
        <div style={{fontFamily: MONO, fontSize: 25, color: C.dim, marginTop: 12}}>fun_head spec* "=" spec* expr</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Footprints on the floor
const TILES = [
  {n: 'x', c: 0, r: 0}, {n: 'x.a', c: 1, r: 0}, {n: 'x.a.b', c: 2, r: 0},
  {n: 'y', c: 0, r: 1}, {n: 'count', c: 1, r: 1}, {n: 'res', c: 2, r: 1},
];
const TW = 250, TH = 190, TX = 330, TY = 300, TG = 14;
const tpos = (n: string) => { const t = TILES.find(q => q.n === n)!; return [TX + t.c * (TW + TG), TY + t.r * (TH + TG)]; };
const Foot: React.FC<{x: number; y: number; hollow?: boolean; c?: string; o?: number; flip?: boolean}> = ({x, y, hollow, c = '#24305a', o = 1, flip}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`} opacity={o}>
    {[[0, 0, 18, 30], [26, -12, 18, 30]].map(([fx, fy, rx, ry], i) => (
      <g key={i}>
        <ellipse cx={fx} cy={fy} rx={rx * 0.8} ry={ry} fill={hollow ? 'none' : c} stroke={c} strokeWidth={4} />
        {[-10, -2, 6].map((tx, j) => <circle key={j} cx={fx + tx} cy={fy - ry - 8} r={4.5} fill={hollow ? 'none' : c} stroke={c} strokeWidth={2.5} />)}
      </g>
    ))}
  </g>
);
export const S0103: React.FC = () => {
  const S = useS();
  const sweep = S.ease('empty', 14);
  const inkO = 1 - sweep;
  const auto = S.on('body') ? S.lin('body', 10, 6) * (1 - S.lin('nobody', 10)) : 0;
  // the function card walks along the bottom edge of the floor
  const walk = S.on('nobody') ? 0 : lerp(lerp(0, 0.45, S.ease('writes', 40)), 1, S.ease('reads', 40));
  const cx = lerp(TX - 10, TX + 2 * (TW + TG) + 30, walk);
  const leg = Math.sin(S.f / 4) * 10 * (S.on('writes') && !S.on('alias') ? 1 : 0);
  const [xa, ya] = tpos('x.a'), [cX, cY] = tpos('count'), [yX, yY] = tpos('y'), [rX, rY] = tpos('res'), [xX, xY] = tpos('x'), [bX, bY] = tpos('x.a.b');
  return (
    <>
      <H color={C.teal}>Footprints on the floor</H>
      {TILES.map(t => {
        const [x, y] = tpos(t.n);
        return (
          <In key={t.n} at="fx" d={TILES.indexOf(t) * 2} x={x} y={y} w={TW} h={TH} from="fade">
            <div style={{width: TW, height: TH, borderRadius: 10, background: 'linear-gradient(135deg,#d9d4c7,#bdb6a6)', boxShadow: 'inset 0 0 0 3px #8f887a', position: 'relative', color: '#1d1a14'}}>
              <div style={{position: 'absolute', left: 14, top: 8, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#2a2a3a'}}>{t.n}</div>
            </div>
          </In>
        );
      })}
      <Svg>
        {/* writes: inked prints */}
        {S.on('writes') ? <>
          <Foot x={xa + 110} y={ya + 130} o={S.lin('writes', 8, 10) * inkO} />
          <Foot x={cX + 110} y={cY + 130} o={S.lin('writes', 8, 24) * inkO} />
        </> : null}
        {/* reads: hollow prints */}
        {S.on('reads') ? <Foot x={yX + 110} y={yY + 130} hollow o={S.lin('reads', 8, 6) * inkO} /> : null}
        {/* alias: a tether from res to x */}
        {S.on('alias') ? <path d={`M${rX + 125},${rY + 100} C${rX + 125},${rY - 120} ${xX + 125},${xY - 40} ${xX + 125},${xY + 100}`} fill="none" stroke={C.violet} strokeWidth={6} strokeDasharray="2000" strokeDashoffset={2000 * (1 - S.ease('alias', 24))} opacity={inkO} /> : null}
        {/* inferred effects: prints appear on their own */}
        {auto > 0 ? <>
          <Foot x={xa + 110} y={ya + 130} c={W.proved} o={auto} />
          <Foot x={cX + 110} y={cY + 130} c={W.proved} o={auto} />
        </> : null}
      </Svg>
      <Lb at="writes" d={6} x={bX + 14} y={bY + TH - 44} s={24} c={'#2a2a3a'} wt={700} out="empty">path: v.field1.field2</Lb>
      {/* the walking card */}
      {S.on('fx') ? (
        <div style={{position: 'absolute', left: cx, top: TY + 2 * (TH + TG) + 14, opacity: S.lin('fx', 10, 10), color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 28, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 10, padding: '8px 16px', color: C.text}}>
            {S.on('nobody') ? <><span style={{color: W.kw, fontWeight: 700}}>val</span> g …</> : <><span style={{color: W.kw, fontWeight: 700}}>let</span> f …</>}
          </div>
          {!S.on('nobody') ? <svg width={120} height={40} style={{display: 'block', marginLeft: 20}}>
            <line x1={30} y1={0} x2={30 + leg} y2={34} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
            <line x1={70} y1={0} x2={70 - leg} y2={34} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
          </svg> : null}
        </div>
      ) : null}
      <Illus x={TX} y={TY + 2 * (TH + TG) + 110} at="fx" d={12} />
      {/* clause column */}
      <In at="writes" x={1180} y={300} w={640}>
        <Code size={27} code={'writes { x.a, count }'} />
      </In>
      <In at="reads" x={1180} y={400} w={640}>
        <Code size={27} code={'reads { y }'} />
      </In>
      <In at="alias" x={1180} y={500} w={640}>
        <Code size={27} code={'alias { x with result }'} tag="illustration" />
        <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, marginTop: 6}}>the grammar's gloss: <span style={{fontFamily: MONO}}>arg1 with result</span></div>
      </In>
      {S.on('empty') ? (
        <div style={{position: 'absolute', left: TX + 180, top: TY + 150, opacity: S.lin('empty', 10, 10) * (1 - S.lin('body', 10)), transform: `rotate(-3deg)`, background: '#f4ecd8', border: '4px solid #7a2b1c', borderRadius: 10, padding: '10px 22px', color: '#1d1a14'}}>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#1d1a14'}}>writes {'{}'}</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontStyle: 'italic', color: '#7a2b1c'}}>touches nothing</div>
        </div>
      ) : null}
      <ChipAt at="body" d={14} x={1180} y={680} name="declared ⊆ inferred" status="proved" size={26} out="nobody" />
      <Lb at="body" d={14} x={1180} y={736} s={26} c={C.dim} wt={500} out="nobody">with a body: effects worked out, clauses checked</Lb>
      <Lb at="nobody" d={6} x={1180} y={680} w={640} s={27} c={C.text} wt={600}>no body (<span style={{fontFamily: MONO, color: W.kw}}>val</span>): the clauses are all the prover has</Lb>
      <Note at="writes" d={20}>standard meaning; the grammar lists these clauses without describing them</Note>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Pitons on the wall
const PIT = [
  {k: 'assert', x: 560, y: 760, tag: 'assert { P }', cap: 'proved, then used'},
  {k: 'check', x: 960, y: 590, tag: 'check { P }', cap: 'proved, not kept'},
  {k: 'assume', x: 1360, y: 420, tag: 'assume { P }', cap: 'taken without proof'},
];
const Hammer: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  // two taps over ~24 frames
  const a = t < 0 || t > 30 ? -50 : -50 + 50 * Math.abs(Math.sin((t / 24) * Math.PI * 2));
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`} opacity={t < 0 || t > 34 ? 0 : 1}>
      <rect x={-8} y={-10} width={16} height={130} rx={6} fill="#9a6a3a" stroke="#3a2410" strokeWidth={3} />
      <rect x={-34} y={-34} width={68} height={30} rx={6} fill="#c8ccd6" stroke="#4a4f5c" strokeWidth={3} />
    </g>
  );
};
export const S0104: React.FC = () => {
  const S = useS();
  const pulled = S.ease('check', 16, 40);
  const wob = S.on('danger') ? Math.sin((S.f - S.at('danger')) / 3) * 8 * Math.max(0, 1 - (S.f - S.at('danger')) / 60) : 0;
  const rope = (k: string, d = 30) => S.ease(k, 20, d);
  const [A, B, Cc] = PIT;
  const top = {x: 1560, y: 240}, base = {x: 360, y: 1000};
  const amber = S.lin('danger', 12);
  return (
    <>
      <H color={C.green}>Pitons on the wall</H>
      <Svg>
        <polygon points="250,250 640,226 1020,262 1440,220 1760,246 1800,1000 210,1000" fill="#3a3b46" stroke="#55566a" strokeWidth={4} opacity={S.lin('wall', 12)} />
        {[[330, 420, 560, 380], [700, 330, 900, 420], [1120, 300, 1300, 340], [420, 880, 700, 900], [1100, 760, 1400, 720], [1460, 560, 1700, 600], [300, 620, 420, 680]].map(([a, b, c, d], i) =>
          <path key={i} d={`M${a},${b} L${(a + c) / 2},${(b + d) / 2 + 20} L${c},${d}`} stroke="#55566a" strokeWidth={4} fill="none" opacity={S.lin('wall', 12)} />)}
        {/* rope segments */}
        <path d={`M${base.x},${base.y} Q${(base.x + A.x) / 2 - 40},${(base.y + A.y) / 2} ${A.x},${A.y + 14}`} fill="none" stroke="#e05a3a" strokeWidth={7} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - rope('assert'))} />
        {/* check: the rope runs free of the pulled piton */}
        <path d={`M${A.x},${A.y + 14} Q${B.x - 40},${B.y + 120 + 60 * pulled} ${B.x + 10 * pulled},${B.y + 14 + 70 * pulled}`} fill="none" stroke="#e05a3a" strokeWidth={7} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - rope('check'))} />
        <path d={`M${B.x + 10 * pulled},${B.y + 14 + 70 * pulled} Q${Cc.x - 60},${Cc.y + 160} ${Cc.x},${Cc.y + 14}`} fill="none" stroke="#e05a3a" strokeWidth={7} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - rope('assume', 26))} />
        <path d={`M${Cc.x},${Cc.y + 14} Q${Cc.x + 140},${Cc.y - 40} ${top.x},${top.y}`} fill="none" stroke={amber > 0 ? W.unknown : '#e05a3a'} strokeWidth={7} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - rope('assume', 40))} />
        {PIT.map((p, i) => {
          const shown = S.lin('wall', 10, 8 + i * 6);
          const off = i === 1 ? pulled * 60 : i === 2 ? (1 - S.ease('assume', 14, 4)) * 50 : 0;
          const rot = i === 2 ? wob : 0;
          return (
            <g key={p.k} opacity={shown * (i === 1 ? 1 - 0.55 * pulled : 1)} transform={`translate(${p.x - off},${p.y}) rotate(${rot})`}>
              <polygon points="-70,-9 0,-14 0,14 -70,9" fill="#c8ccd6" stroke="#4a4f5c" strokeWidth={3} />
              <circle cx={10} cy={0} r={20} fill="none" stroke="#c8ccd6" strokeWidth={8} />
              {/* carabiner clipped */}
              {(i === 0 && S.on('assert', 28)) || (i === 2 && S.on('assume', 26)) ? <ellipse cx={18} cy={18} rx={12} ry={22} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
            </g>
          );
        })}
        {S.on('assert') ? <Hammer x={A.x + 70} y={A.y - 20} t={S.f - S.at('assert')} /> : null}
        {S.on('check') ? <Hammer x={B.x + 70} y={B.y - 20} t={S.f - S.at('check')} /> : null}
        {/* the hand that pushes assume in */}
        {S.on('assume') ? <g opacity={1 - S.lin('assume', 10, 22)} transform={`translate(${Cc.x + 40 + (1 - S.ease('assume', 14, 4)) * 50},${Cc.y})`}>
          <rect x={0} y={-36} width={70} height={72} rx={26} fill="#e8b48e" stroke="#7a4a2a" strokeWidth={3} />
          <rect x={-18} y={-30} width={30} height={18} rx={9} fill="#e8b48e" stroke="#7a4a2a" strokeWidth={3} />
        </g> : null}
      </Svg>
      {PIT.map((p, i) => (
        <React.Fragment key={p.k}>
          <Lb at="wall" d={10 + i * 6} x={p.x - 90} y={p.y - 90} s={30} mono c={C.text} style={{background: rgba(C.bg, 0.8), padding: '2px 12px', borderRadius: 8}}>{p.tag}</Lb>
          <Lb at={p.k} d={30} x={p.x - 90} y={p.y + 44} s={28} c={i === 2 ? W.unknown : C.text} wt={700} style={{background: rgba(C.bg, 0.8), padding: '2px 12px', borderRadius: 8}}>{p.cap}</Lb>
        </React.Fragment>
      ))}
      <ChipAt at="assert" d={14} x={A.x + 130} y={A.y - 30} name="" status="proved" from="pending" flip="assert" size={26} />
      {S.on('check') ? <div style={{position: 'absolute', left: B.x + 130 - 60 * pulled, top: B.y - 30, opacity: S.lin('check', 8, 14) * (1 - 0.5 * pulled), color: C.text}}>
        <ChipAt at="check" d={14} x={0} y={0} name="" status="proved" size={26} />
      </div> : null}
      <Lb at="danger" d={6} x={1180} y={262} s={28} c={W.unknown} wt={800} style={{background: rgba(C.bg, 0.85), padding: '2px 12px', borderRadius: 8}}>a wrong assumption is never caught</Lb>
      <Note at="wall" d={30} y={1000}>standard meaning; the grammar lists check and assume without describing them</Note>
    </>
  );
};

// ---------------------------------------------------------------- S0105 What the outside sees
const BLOCK = `let y = begin
  ensures { result >= 0 }
  if x >= 0
  then x
  else - x
end in`;
export const S0105: React.FC = () => {
  const S = useS();
  const down = S.ease('hide', 26);
  const lift = S.ease('checked', 12) - S.ease('checked', 14, 34);
  const cy = (1 - down) * -790 + lift * -70; // it waits above the frame, clear of the title
  const bl = down * 12 * (1 - 0.7 * lift);
  return (
    <>
      <H color={C.slate}>What the outside sees</H>
      <Svg>
        <ellipse cx={900} cy={776} rx={440} ry={46} fill="#cfd5e2" stroke="#7d869c" strokeWidth={4} opacity={S.lin('block', 10)} />
        <ellipse cx={900} cy={770} rx={360} ry={30} fill="#e7ebf3" opacity={S.lin('block', 10)} />
      </Svg>
      <Fx x={590} y={330} w={620} h={440} effects={bl > 0.3 ? [blur({radius: bl})] : []} style={{opacity: S.lin('block', 10)}}>
        <div style={{position: 'absolute', left: 0, top: 60, width: 620}}>
          <Code w={620} size={28} code={BLOCK} hl={[2]} hlColor={C.violet} />
        </div>
      </Fx>
      <Illus x={430} y={300} at="block" d={6} />
      {/* the cloche */}
      <Svg>
        <g transform={`translate(0,${cy})`}>
          <defs>
            <linearGradient id="cloche" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#8d95a8" /><stop offset="0.35" stopColor="#eef1f6" /><stop offset="0.6" stopColor="#b6bccb" /><stop offset="1" stopColor="#6e768a" /></linearGradient>
          </defs>
          <path d="M470,770 C470,420 680,300 900,300 C1120,300 1330,420 1330,770 Z" fill="url(#cloche)" opacity={0.62} stroke="#5e667a" strokeWidth={5} />
          <ellipse cx={900} cy={286} rx={36} ry={20} fill="#d5dae5" stroke="#5e667a" strokeWidth={4} />
        </g>
      </Svg>
      {S.on('hide') ? (
        <div style={{position: 'absolute', left: 700, top: 600 + cy, transform: 'rotate(-2deg)', opacity: S.lin('hide', 10, 14), background: '#f4ecd8', borderRadius: 10, border: '3px solid #c9b68a', padding: '10px 20px', boxShadow: '0 10px 24px rgba(0,0,0,0.4)', color: '#1d1a14'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: '#7a2b1c'}}>MENU</div>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#5b2fa0'}}>ensures {'{ result >= 0 }'}</div>
        </div>
      ) : null}
      <ChipAt at="checked" d={8} x={1110} y={560 + cy} name="" status="proved" size={28} />
      <In at="rely" x={500} y={850} w={820}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Code size={28} code={'assert { y = x \\/ y = - x }'} />
        </div>
      </In>
      <ChipAt at="rely" d={10} x={1010} y={862} name="sees only the menu" status="unknown" size={26} />
      <In at="attach" x={1400} y={420} w={420}>
        <Code size={30} code={'e ensures { … }'} />
        <div style={{fontFamily: FONT, fontSize: 26, fontStyle: 'italic', color: C.dim, marginTop: 8}}>added specification</div>
      </In>
      <Note at="block" d={20}>abstract block: grammar begin spec+ expr end; meaning is standard Why3</Note>
    </>
  );
};
