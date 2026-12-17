// Chapter 3: checking the values by running them.
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {Fx, Illus, GoalChip, Code, W, B, Lb, ChipAt, MiniLadder, M, why, useBump, lerp, clamp01, PAPER, INK} from './_shared';
import {A, R1, R2} from '../model';

// ---------------------------------------------------------------- S0301 The prompter's box
const SCRIPT = ['let test_ce (ref x : int) (y:int)', '    requires { 0 <= x <= 10 /\\ 3 <= y <= 17 }', '  = x <- x + y;', '    … any int …', '    ensures  { 17 <= x <= 42 }'];
export const S0301: React.FC = () => {
  const S = useS();
  const ry = (i: number) => 372 + i * 78;
  // the run: waits at the signature for its arguments, checks requires, runs, asks for `any`, checks ensures
  const stops: [string, number, number][] = [['args', 46, 1], ['any', 0, 2], ['any', 10, 3], ['oracle', 0, 4]];
  let pos = 0; stops.forEach(([k, d, to]) => { pos = lerp(pos, to, S.ease(k, 12, d)); });
  const my = ry(0) + pos * 78 + 22;
  const pass = (k: string, d: number) => S.ease(k, 20, d);
  const box = (i: number, k: string, d: number, ok: boolean) => (
    <B x={1190} y={ry(i) - 2} w={52} h={52} style={{border: `4px solid ${S.on(k, d) ? (ok ? W.proved : W.invalid) : C.slate}`, borderRadius: 10, opacity: S.lin('rac', 12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, fontWeight: 800, color: ok ? W.proved : W.invalid}}>{S.on(k, d) ? (ok ? '✓' : '✗') : ''}</B>
  );
  const slip = (t: string, k: string, d: number, x1: number, y1: number) => {
    const p = pass(k, d); if (p <= 0) return null;
    return <B x={lerp(1500, x1, p)} y={lerp(790, y1, p) - 60 * Math.sin(Math.PI * p)} style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, background: W.unknown, color: C.bg, borderRadius: 8, padding: '2px 12px', whiteSpace: 'nowrap'}}>{t}</B>;
  };
  return (
    <>
      <H color={C.violet}>The prompter's box</H>
      <MiniLadder i={1} />
      {/* stage */}
      <Svg>
        <path d="M60,250 C150,480 130,700 60,850 Z M1860,250 C1770,480 1790,700 1860,850 Z" fill="#7a2638" stroke="#4e1422" strokeWidth={5} />
        <path d="M60,850 H1860 L1800,890 H120 Z" fill="#5f4226" stroke="#3a2815" strokeWidth={4} />
      </Svg>
      <Illus x={100} y={218} />
      {/* the script on its lectern */}
      <B x={190} y={290} w={1080} h={480} style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, boxShadow: '0 24px 40px rgba(0,0,0,0.5)'}} />
      <B x={230} y={308} style={{fontSize: 26, color: C.dim, fontStyle: 'italic'}}>the script: <M>test_ce</M></B>
      <Svg><path d="M650,770 L600,850 M810,770 L860,850" stroke="#8f6a41" strokeWidth={14} strokeLinecap="round" /></Svg>
      {SCRIPT.map((t, i) => i === 3 && !S.on('any') ? null : (
        <B key={i} x={282} y={ry(i)} style={{fontFamily: MONO, fontSize: 32, whiteSpace: 'pre', opacity: i === 3 ? S.lin('any', 10) : 1, border: i === 3 ? `3px dashed ${rgba(C.slate, 0.7)}` : undefined, borderRadius: 8, paddingRight: i === 3 ? 20 : 0, color: C.text}}>{why(t, 'l' + i)}</B>
      ))}
      <Svg><polygon points={`212,${my - 20} 254,${my} 212,${my + 20}`} fill={C.teal} opacity={S.lin('check', 12)} /></Svg>
      {box(1, 'args', 62, true)}{box(4, 'oracle', 16, false)}
      {slip('x = 0', 'args', 2, 592, 318)}{slip('y = 3', 'args', 20, 786, 318)}{slip('a value', 'any', 18, 640, ry(3) + 2)}
      {/* the hood */}
      <Svg>
        <path d="M1330,850 C1330,650 1440,590 1560,590 C1680,590 1790,650 1790,850 Z" fill="#3a4568" stroke="#202843" strokeWidth={6} />
        <path d="M1380,850 C1380,710 1460,650 1560,650 C1660,650 1740,710 1740,850 Z" fill="#0b0f1c" />
      </Svg>
      <In at={0} d={10} x={1420} y={690} w={280} from="pop">
        <div style={{background: PAPER, borderRadius: 10, padding: '12px 10px', textAlign: 'center', color: INK, boxShadow: S.on('oracle') ? `0 0 40px ${rgba(W.unknown, 0.7)}` : undefined}}>
          <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 700, color: '#85631f', lineHeight: 1.15}}>potential counterexample</div>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: INK, marginTop: 6, whiteSpace: 'nowrap'}}>x = 0, y = 3</div>
        </div>
      </In>
      <Lb at="oracle" x={1330} y={488} w={460} center s={34} c={W.unknown} wt={800}>an oracle: asked only when needed</Lb>
      <Lb at="check" x={100} y={912} w={1720} center s={30} c={C.text}><M c={W.unknown}>--check-ce</M>: validate a counterexample by runtime assertion checking (RAC);</Lb>
      <Lb at="rac" x={100} y={954} w={1720} center s={30} c={C.text}>the model answers only what the run cannot compute</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Read cover to cover, or by its blurb
/** A book. open: the cover swings back over pages; flip: it turns to its back cover. */
const Book: React.FC<{x: number; y: number; title: string; c: string; open?: number; flip?: number; body?: React.ReactNode; left?: React.ReactNode; blurb?: React.ReactNode; leaf?: number; w?: number; h?: number}> =
  ({x, y, title, c, open = 0, flip = 0, body, left, blurb, leaf = 0, w = 300, h = 252}) => {
    const back = flip > 0.5, sx = Math.abs(Math.cos(Math.PI * flip));
    const cov = Math.cos(Math.PI * open); // 1 closed (cover on the right page), -1 open (cover on the left)
    const page: React.CSSProperties = {position: 'absolute', top: 8, width: w - 10, height: h - 16, background: PAPER, color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', textAlign: 'center'};
    const tw = Math.cos(Math.PI * leaf);
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scaleX(${flip > 0 ? Math.max(0.03, sx) : 1})`, color: C.text}}>
        <div style={{position: 'absolute', inset: 0, background: c, borderRadius: '6px 14px 14px 6px', border: '4px solid rgba(0,0,0,0.45)', boxSizing: 'border-box', boxShadow: '0 18px 36px rgba(0,0,0,0.5)'}} />
        {back ? (
          <div style={{position: 'absolute', inset: 16, background: rgba('#f1e8d2', 0.95), borderRadius: 6, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>{blurb}</div>
        ) : (
          <>
            {open > 0 ? <div style={{...page, left: 0, borderRadius: '0 8px 8px 0', fontFamily: MONO, fontWeight: 700, fontSize: 34}}>{body}</div> : null}
            {open > 0 && leaf > 0 && leaf < 1 ? <div style={{...page, left: 0, transformOrigin: '0 50%', transform: `scaleX(${tw})`, background: '#e3d8bb'}} /> : null}
            <div style={{position: 'absolute', inset: 0, transformOrigin: '0 50%', transform: `scaleX(${cov})`, background: c, borderRadius: '6px 14px 14px 6px', border: '4px solid rgba(0,0,0,0.45)', boxSizing: 'border-box'}} />
            {cov > 0.05 ? <div style={{position: 'absolute', inset: 0, transformOrigin: '0 50%', transform: `scaleX(${cov})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: '#fff8e8', textAlign: 'center', lineHeight: 1.3}}>{title}</div> : null}
            {cov < -0.6 ? <div style={{...page, left: 10 - w, borderRadius: '8px 0 0 8px', fontFamily: FONT, fontWeight: 700, fontSize: 27, color: '#5b5230', padding: 16}}>{left}</div> : null}
          </>
        )}
      </div>
    );
  };
const ModelCard: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <div style={{background: 'linear-gradient(180deg,#fff6e2,#f0dcb4)', border: '4px solid #b98e3e', borderRadius: 12, padding: '10px 18px', color: INK, whiteSpace: 'nowrap'}}>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 25, color: '#85631f'}}>from the model</div>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK}}>{children}</div>
  </div>
);
export const S0302: React.FC = () => {
  const S = useS();
  const lf = S.lin('conc', 16, 34);
  const panel = (x: number, k: string, c: string, t: string, sub: string) => (
    <B x={x} y={226} w={870} h={720} style={{borderRadius: 24, border: `3px solid ${rgba(c, 0.25 + 0.6 * S.lin(k, 12))}`, background: rgba(c, 0.07)}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 20, padding: '14px 30px', opacity: S.lin(k, 12), color: C.text}}>
        <span style={{fontSize: 40, fontWeight: 800, color: c}}>{t}</span><span style={{fontSize: 28, color: C.dim}}>{sub}</span>
      </div>
    </B>
  );
  return (
    <>
      <H color={C.blue}>Two runs: concrete and abstract</H>
      <Illus x={1600} y={140} />
      {panel(70, 'conc', C.teal, 'concrete run', 'reads every page')}{panel(980, 'abs', C.violet, 'abstract run', 'reads only the blurb')}
      {/* the call incr a, as a book */}
      <Book x={400} y={326} title="incr" c="#2f6f8f" open={S.ease('conc', 24, 8)} leaf={lf} left="the code inside" body="x + 1" />
      <Book x={1060} y={326} title="incr" c="#2f6f8f" flip={S.ease('abs', 24, 8)} blurb={<><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: '#5b5230', marginBottom: 12}}>on the back</div><div style={{fontFamily: MONO, fontSize: 27, fontWeight: 700, color: INK, lineHeight: 1.3}}>ensures<br />{'{ result > x }'}</div></>} />
      <Lb at="conc" d={50} x={716} y={380} w={210} center s={28} c={C.dim}>result<br /><M c={W.proved}>= a + 1</M></Lb>
      <In at="abs" d={30} x={1400} y={352} from="right"><ModelCard>result = {R2}</ModelCard></In>
      <Lb at="assume" x={1400} y={480} s={34} mono c={W.proved} wt={700}>{R2} &gt; {A} ✓</Lb>
      <Lb at="assume" d={8} x={1400} y={524} s={28} c={C.dim}>accepted (with a = {A})</Lb>
      {/* a loop, as a second book */}
      <div style={{opacity: S.lin('conc', 14, 30), color: C.text}}><Book x={400} y={640} title="while … do … done" c="#7d5a3c" open={S.ease('loop', 24, 0)} leaf={S.lin('loop', 16, 26)} left="every iteration" body={<span style={{fontSize: 30}}>do …<br />done</span>} /></div>
      <div style={{opacity: S.lin('loop', 10), color: C.text}}><Book x={1060} y={640} title="while … do … done" c="#7d5a3c" flip={S.ease('loop', 24, 10)} blurb={<><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: '#5b5230', marginBottom: 12}}>on the back</div><div style={{fontFamily: MONO, fontSize: 27, fontWeight: 700, color: INK, lineHeight: 1.3}}>invariant<br />{'{ … }'}</div></>} /></div>
      <In at="loop" d={34} x={1400} y={680} from="right"><ModelCard>changed variables</ModelCard></In>
      <Lb at="loop" d={50} x={1400} y={806} s={28} c={C.dim}>invariant assumed</Lb>
      <Lb at="saw" x={0} y={962} w={1920} center s={36} c={C.violet} wt={800}>the abstract run sees what the prover saw: contracts, not code</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0303 The lamp grid
type L = 'off' | 'red' | 'green' | 'stuck';
const LC: Record<L, string> = {off: '#2a3353', red: W.invalid, green: W.proved, stuck: C.slate};
const LW: Record<L, string> = {off: '', red: 'broke', green: 'passed', stuck: "couldn't finish"};
const Lamp: React.FC<{s: L; r: number}> = ({s, r}) => (
  <div style={{width: 2 * r, height: 2 * r, boxSizing: 'border-box', borderRadius: '50%', background: s === 'off' ? '#141b35' : s === 'stuck' ? rgba(C.slate, 0.15) : `radial-gradient(circle at 35% 30%, #ffffffaa, ${LC[s]} 45%)`, border: `${Math.max(3, r / 8)}px ${s === 'stuck' ? 'dashed' : 'solid'} ${LC[s]}`, boxShadow: s === 'red' || s === 'green' ? `0 0 ${r}px ${rgba(LC[s], 0.6)}` : undefined, flexShrink: 0}} />
);
const PL: {k: string; p: [L, L]; t: string; g: string; c: string}[] = [
  {k: 'comply', p: ['red', 'off'], t: 'The program does not comply to the verification goal', g: 'the code is wrong', c: W.invalid},
  {k: 'under', p: ['green', 'red'], t: 'The contracts of some function or loop are underspecified', g: 'a postcondition or an invariant is too weak', c: W.unknown},
  {k: 'either', p: ['stuck', 'red'], t: '… or the contracts of some loop or function are too weak', g: "either of the two: Why3 can't tell which", c: C.violet},
  {k: 'sorry', p: ['green', 'green'], t: "Sorry, we don't have a good counterexample for you :(", g: 'nothing broke: the model was invalid, nothing is shown', c: C.slate},
  {k: 'cnv', p: ['stuck', 'stuck'], t: 'The counterexample model could not be verified', g: 'shown all the same, with a warning', c: C.gold},
];
export const S0303: React.FC = () => {
  const S = useS(); const bump = useBump();
  let cur = -1; PL.forEach((p, i) => { if (S.on(p.k)) cur = i; });
  const pat: [L, L] = cur < 0 ? ['off', 'off'] : PL[cur].p;
  const inv = Math.min(1, 1.6 * bump('under', 54, 6));
  const card = S.on('cnv') ? S.lin('cnv', 12) : 1 - S.lin('sorry', 18, 20);
  return (
    <>
      <H color={C.blue}>Five verdicts</H>
      <Fx x={80} y={240} w={560} h={420} effects={inv > 0.01 ? [invert({amount: inv})] : []}>
        <div style={{position: 'absolute', inset: 0, background: '#0e1428', border: `4px solid ${C.line}`, borderRadius: 22, boxSizing: 'border-box', color: C.text, fontFamily: FONT}}>
          {(['concrete run', 'abstract run'] as const).map((n, i) => (
            <div key={n} style={{position: 'absolute', left: 30, top: 30 + i * 192, height: 170, display: 'flex', alignItems: 'center', gap: 30, color: C.text}}>
              <Lamp s={pat[i]} r={66} />
              <div><div style={{fontSize: 38, fontWeight: 800, color: C.text}}>{n}</div><div style={{fontSize: 32, fontWeight: 700, color: pat[i] === 'off' ? C.dim : LC[pat[i]], minHeight: 42}}>{cur === 0 && i === 1 ? '—' : LW[pat[i]]}</div></div>
            </div>
          ))}
        </div>
      </Fx>
      <Illus x={1560} y={140} t="a reading aid" />
      {card > 0 ? (
        <B x={110} y={720} w={500} style={{opacity: card, background: W.code, border: `3px solid ${W.unknown}`, borderRadius: 16, padding: '18px 26px'}}>
          <div style={{fontSize: 28, fontWeight: 700, color: C.dim}}>potential counterexample</div>
          <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: W.unknown, marginTop: 8}}>x = 0, y = 3</div>
        </B>
      ) : null}
      {S.on('cnv') ? <Svg style={{opacity: S.lin('cnv', 10, 10)}}><polygon points="560,690 604,766 516,766" fill={W.unknown} stroke={C.bg} strokeWidth={6} strokeLinejoin="round" /><text x={560} y={756} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={48} fill={C.bg}>!</text></Svg> : null}
      {PL.map((p, i) => {
        const on = cur === i, seen = S.on(p.k);
        return (
          <In key={p.k} at="five" d={i * 4} x={690} y={240 + i * 146} w={1150} h={130} from="right">
            <div style={{height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, padding: '0 24px', borderRadius: 18, background: on ? rgba(p.c, 0.18) : rgba(C.panel, 0.85), border: `3px solid ${seen ? rgba(p.c, on ? 1 : 0.45) : C.line}`, color: C.text}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10}}><Lamp s={seen ? p.p[0] : 'off'} r={20} /><Lamp s={seen ? p.p[1] : 'off'} r={20} /></div>
              <div style={{opacity: seen ? (on ? 1 : 0.6) : 0.16}}>
                <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{p.t}</div>
                <div style={{fontFamily: FONT, fontSize: 29, fontWeight: 600, color: p.c, marginTop: 8, opacity: S.lin(p.k, 10, 10)}}>{p.g}</div>
              </div>
            </div>
          </In>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- the paper boats (S0304 and S0305)
const GX0 = 800, GX1 = 1840, L1 = 1120, L2 = 1370, FIN = 1640;
type Boat = {x: number; sail: string; skip?: number};
const BoatG: React.FC<{b: Boat; y: number}> = ({b, y}) => (
  <g transform={`translate(${b.x} ${y - 46 - 92 * (b.skip ?? 0)})`}>
    <path d="M-62,0 H62 L38,38 H-38 Z" fill="#f1f4ff" stroke="#7f8bb0" strokeWidth={4} strokeLinejoin="round" />
    <path d="M0,-112 L64,-4 H-64 Z" fill="#dfe6fb" stroke="#7f8bb0" strokeWidth={4} strokeLinejoin="round" />
    <text x={0} y={-14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={b.sail.length > 3 ? 25 : 38} fill="#172040">{b.sail}</text>
  </g>
);
const Gutters: React.FC<{conc: Boat; abs: Boat; endC?: React.ReactNode; endA?: React.ReactNode; open?: [number, number]; one?: boolean; absO?: number}> = ({conc, abs, endC, endA, open = [0, 0], one, absO = 1}) => (
  <>
    <Svg>
      {[400, 640].map((y, r) => (
        <g key={y} opacity={r ? absO : 1}>
          <path d={`M${GX0},${y - 62} V${y + 28} H${GX1} V${y - 62}`} fill="none" stroke="#5f6d97" strokeWidth={10} strokeLinejoin="round" />
          <rect x={GX0 + 5} y={y - 22} width={GX1 - GX0 - 10} height={45} fill={rgba(C.blue, 0.42)} />
          {[L1, L2].map((x, i) => { const up = r === 0 ? open[i] : 0; return (
            <g key={x} opacity={one && i === 1 ? 0.18 : 1}><rect x={x - 9} y={y - 96 - up * 100} width={18} height={118} rx={5} fill="#b98a4e" stroke="#5d4326" strokeWidth={3} />
              <rect x={x - 24} y={y - 128} width={48} height={14} rx={5} fill="#5d4326" /></g>); })}
          <line x1={FIN} y1={y - 150} x2={FIN} y2={y + 22} stroke={C.gold} strokeWidth={8} />
        </g>
      ))}
      <BoatG b={conc} y={400} /><g opacity={absO}><BoatG b={abs} y={640} /></g>
    </Svg>
    {[400, 640].map((y, r) => (
      <div key={y} style={{opacity: r ? absO : 1, color: C.text}}>
        <B x={GX0} y={y + 34} style={{fontSize: 30, fontWeight: 800, color: r ? C.violet : C.teal}}>{r ? 'abstract run' : 'concrete run'}</B>
        {[L1, L2].map((x, i) => <B key={x} x={x - 60} y={y + 34} w={120} style={{textAlign: 'center', fontFamily: one && i ? FONT : MONO, fontSize: 28, fontStyle: one && i ? 'italic' : undefined, color: one && i ? C.dim : C.slate}}>{one && i ? 'no call' : 'incr'}</B>)}
        <B x={FIN - 170} y={y + 34} w={370} style={{textAlign: 'center', fontFamily: MONO, fontSize: 26, color: C.gold, whiteSpace: 'nowrap'}}>result = a + 2?</B>
        <B x={FIN + 14} y={y - 146} style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'nowrap'}}>{r ? endA : endC}</B>
      </div>
    ))}
  </>
);
const Plate: React.FC<{x: number; t: string; c: string; lit: number}> = ({x, t, c, lit}) => (
  <B x={x} y={756} w={505} h={88} style={{borderRadius: 16, border: `4px solid ${lit > 0.5 ? c : C.line}`, background: rgba(c, 0.3 * lit), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800, color: lit > 0.5 ? c : C.slate, boxShadow: lit > 0.5 ? `0 0 40px ${rgba(c, 0.4)}` : undefined}}>{t}</B>
);
const PROG = (ens: string, body: string) => `let incr (x: int) : int
  ensures { ${ens} }
= x + 1

let main (a: int) : int
  ensures { result = a + 2 }
= ${body}`;
export const S0304: React.FC = () => {
  const S = useS();
  const hl = S.on('q') ? [] : S.on('conc') ? [] : S.on('five') ? [2] : S.on('main') ? [5, 6, 7] : S.on('incr') ? [2] : [];
  return (
    <>
      <H color={C.amber}>Bug, or weak contract?</H>
      <In at={0} x={80} y={250} from="left"><Code code={PROG('result > x', 'incr (incr a)')} size={32} w={640} tag="illustration" hl={hl} /></In>
      <div style={{opacity: S.lin('conc', 14), color: C.text}}>
        <Gutters conc={{x: 920, sail: 'a = 0'}} abs={{x: 920, sail: 'a = 0'}} />
      </div>
      <Illus x={1600} y={140} at="conc" />
      <div style={{opacity: S.lin('q', 12), color: C.text}}><Plate x={800} t="does not comply" c={W.invalid} lit={0} /><Plate x={1335} t="underspecified" c={W.unknown} lit={0} /></div>
      <Lb at="q" x={800} y={880} w={1040} center s={42} c={C.amber} wt={800}>Which verdict?</Lb>
      <ChipAt at="main" x={80} y={680} name="main'vc" status="unknown" size={34} />
      <Ring x={400} y={830} />
    </>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  const once = S.on('once');
  // concrete boat: through both locks, 1 then 2; on `once` it runs again with a single call
  const c1 = S.ease('csail', 62, 2), c2 = S.ease('once', 56, 10);
  const cx = once ? lerp(920, FIN - 66, c2) : lerp(920, FIN - 66, c1);
  const csail = once ? (cx < L1 ? '0' : '1') : cx < L1 ? (S.on('csail') ? '0' : 'a = 0') : cx < L2 ? '1' : '2';
  // abstract boat: handed over each lock with a value from the model
  const a1 = S.ease('asail', 30, 70), a2 = S.ease('asail', 30, 112), a3 = S.ease('fails', 22);
  const ax = lerp(lerp(lerp(920, 1245, a1), 1490, a2), FIN - 66, a3);
  const skip = Math.sin(Math.PI * a1) + Math.sin(Math.PI * a2);
  const fixed = S.on('proved'); // with the exact contract the model's results must be 1 then 2
  const asail = fixed ? '2' : a2 > 0.5 ? String(R2) : a1 > 0.5 ? String(R1) : 'a = 0';
  const near = (x: number) => clamp01(1 - Math.abs(cx - x) / 90);
  const tight = S.ease('tight', 34, 6);
  const isTight = tight > 0.6;
  const rx = lerp(230, 560, tight), stickR = (x: number) => 12 + (x - 110) * 0.094;
  const ringR = lerp(74, stickR(560) + 8, tight);
  const vals = [1, 2, 5, 9];
  const under = S.lin('under', 10) * (1 - S.lin('proved', 10));
  return (
    <>
      <H color={W.unknown}>The contract, and its fix</H>
      <Illus x={1600} y={140} />
      <B x={80} y={250}><Code code={PROG(isTight ? 'result = x + 1' : 'result > x', once ? 'incr a' : 'incr (incr a)')} size={32} w={640} tag="illustration" hl={once ? [7] : S.on('under') ? [2] : []} hlColor={once ? W.invalid : isTight ? W.proved : W.unknown} /></B>
      <Gutters conc={{x: cx, sail: csail}} abs={{x: ax, sail: asail, skip}} open={[near(L1), once ? 0 : near(L2)]}
        endC={once ? (c2 > 0.97 ? <span style={{color: W.invalid}}>1 ≠ 2 ✗</span> : null) : c1 > 0.97 ? <span style={{color: W.proved}}>2 = 2 ✓</span> : null}
        one={once} absO={once ? 1 - 0.75 * S.lin('once', 12) : 1}
        endA={fixed ? <span style={{color: W.proved}}>2 = 2 ✓</span> : S.on('fails', 18) ? <span style={{color: W.invalid}}>{R2} ≠ 2 ✗</span> : null} />
      {[[R1, 70, 1120], [R2, 112, 1370]].map(([v, d, x], i) => S.on('asail', d - 10) && !S.on('under') ? (
        <In key={i} at="asail" d={d - 10} x={x - 58} y={478} from="down"><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, background: W.unknown, color: C.bg, borderRadius: 8, padding: '0 10px', whiteSpace: 'nowrap'}}>model: {v}</div></In>
      ) : null)}
      <Plate x={800} t="does not comply" c={W.invalid} lit={S.lin('dnc', 10)} /><Plate x={1335} t="underspecified" c={W.unknown} lit={under} />
      <B x={1120} y={884}><GoalChip name="main'vc" status={once ? 'invalid' : 'proved'} from="unknown" at={once ? 'dnc' : 'proved'} size={38} /></B>
      {once ? <Lb at="once" x={1400} y={894} s={30} c={C.dim} it>with one call</Lb> : null}
      {/* ring sizer */}
      <div style={{opacity: S.lin('under', 14), color: C.text}}>
        <Svg>
          <path d={`M110,${842 - 12} L670,${842 - 65} V${842 + 65} L110,${842 + 12} Z`} fill="#b9c2d8" stroke="#5f6d97" strokeWidth={4} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 190 + i * 60; return <line key={i} x1={x} x2={x} y1={842 - stickR(x)} y2={842 + stickR(x)} stroke="#7f8bb0" strokeWidth={3} />; })}
          <rect x={670} y={842 - 34} width={60} height={68} rx={12} fill="#7a5632" />
          <ellipse cx={rx} cy={842} rx={26} ry={ringR} fill="none" stroke={isTight ? W.proved : W.unknown} strokeWidth={13} />
        </Svg>
        <B x={100} y={664} w={620} style={{textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: isTight ? W.proved : W.unknown, whiteSpace: 'nowrap'}}>{isTight ? 'result = x + 1' : 'result > x'}</B>
        <B x={100} y={938} w={620} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, whiteSpace: 'nowrap'}}>
          <span style={{fontSize: 28, color: C.dim, marginRight: 4}}>for x = 0 lets through</span>
          {vals.map(v => <span key={v} style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: isTight ? (v === 1 ? W.proved : rgba(C.slate, 0.3)) : W.unknown, textDecoration: isTight && v !== 1 ? 'line-through' : undefined}}>{v}</span>)}
          <span style={{fontSize: 30, color: isTight ? rgba(C.slate, 0.3) : W.unknown}}>…</span>
        </B>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0306 A five-detent volume knob
const DET = ['imported values', '+ function calls', '+ loops', '+ termination', '+ global initialisation'];
export const S0306: React.FC = () => {
  const S = useS();
  // the knob passes one detent about every half second on the sentence, then settles back on 4
  const steps = [20, 72, 98, 116, 146];
  let pos = 0; steps.forEach((d, i) => { if (i) pos += S.ease('log', 10, d); });
  pos -= S.ease('def', 12);
  const ang = -120 + pos * 60;
  const hl = S.on('split') ? [2] : S.on('log') ? [5] : S.on('neg') ? [4] : S.on('limits') ? [3, 4] : S.on('racp') ? [3] : [];
  const kx = 300, ky = 790;
  return (
    <>
      <H color={C.teal}>Options for the check</H>
      <B x={100} y={244}><Code lang="shell" size={32} w={1720} tag="illustration" title="command" show={S.lin(0, 40, 6)} hl={hl} dimOthers code={`$ why3 prove -P CVC4,1.7,counterexamples --check-ce \\
    -a split_vc \\
    --rac-prover=Alt-Ergo,2.6.0 --rac-timelimit=2 \\
    --rac-steplimit=1000 --rac-try-negate \\
    --ce-log-verbosity=2 file.mlw`} /></B>
      {[['racp', 1290, 400, 'prover for hard formulas'], ['limits', 1290, 444, 'its time and step limits'], ['neg', 1290, 444, 'also tries the negation'], ['log', 1290, 488, 'how much is logged'], ['split', 1290, 356, 'one goal per function']].map(([k, x, , t], i, a) => {
        const next = a[i + 1]?.[0] as string | undefined;
        const ys: Record<string, number> = {racp: 399, limits: 443, neg: 443, log: 487, split: 355};
        return <Lb key={k as string} at={k as string} out={next} x={x as number} y={ys[k as string]} s={30} c={W.unknown} wt={700}>{t}</Lb>;
      })}
      <div style={{opacity: S.lin('log', 12), color: C.text}}>
        <Svg>
          {[0, 1, 2, 3, 4].map(i => { const a = (-120 + i * 60 - 90) * Math.PI / 180; return <g key={i}><line x1={kx + 122 * Math.cos(a)} y1={ky + 122 * Math.sin(a)} x2={kx + 144 * Math.cos(a)} y2={ky + 144 * Math.sin(a)} stroke={Math.abs(pos - i) < 0.3 ? C.gold : C.dim} strokeWidth={7} strokeLinecap="round" />
            <text x={kx + 172 * Math.cos(a)} y={ky + 172 * Math.sin(a) + 12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={Math.abs(pos - i) < 0.3 ? C.gold : C.dim}>{i + 1}</text></g>; })}
          <circle cx={kx} cy={ky} r={104} fill="#2a3354" stroke="#0a0f1f" strokeWidth={8} /><circle cx={kx} cy={ky} r={84} fill="#39456f" />
          <g transform={`rotate(${ang} ${kx} ${ky})`}><rect x={kx - 7} y={ky - 98} width={14} height={56} rx={7} fill={C.gold} /></g>
        </Svg>
        <B x={540} y={590} style={{fontFamily: MONO, fontSize: 28, color: C.slate}}>--ce-log-verbosity</B>
        {DET.map((t, i) => {
          const on = Math.abs(pos - i) < 0.3;
          return <B key={t} x={540} y={640 + i * 62} w={480} h={54} style={{opacity: i === 0 ? S.lin('log', 10, 10) : S.lin('log', 10, steps[i]), display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px', borderRadius: 10, fontSize: 30, fontWeight: 700, color: on ? C.gold : C.text, background: on ? rgba(C.gold, 0.16) : rgba(C.panel, 0.8), border: `2px solid ${on ? C.gold : C.line}`, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: MONO}}>{i + 1}</span>{t}{i === 3 && S.on('def') ? <span style={{marginLeft: 'auto', fontSize: 26, color: C.gold}}>default</span> : null}</B>;
        })}
      </div>
      {/* the split */}
      {S.on('split') ? (
        <>
          <Svg>{[0, 1, 2].map(i => <path key={i} d={`M1310,764 C1390,764 1380,${664 + i * 100} 1450,${664 + i * 100}`} fill="none" stroke={W.unknown} strokeWidth={5} opacity={S.lin('split', 12, 6 + i * 5)} />)}</Svg>
          <ChipAt at="split" x={1120} y={738} name="file" status="unknown" size={34} />
          {["test_ce'vc", "incr'vc", "main'vc"].map((n, i) => <ChipAt key={n} at="split" d={10 + i * 5} x={1456} y={640 + i * 100} name={n} status="pending" size={32} style={i === 0 ? {border: `3px solid ${W.unknown}`, boxShadow: `0 0 0 6px ${rgba(W.unknown, 0.25)}`} : undefined} />)}
          <Lb at="split" d={26} x={1120} y={920} w={700} center s={30} c={W.unknown} wt={700}>a single function to run</Lb>
          <Illus x={1600} y={584} at="split" />
        </>
      ) : null}
    </>
  );
};
