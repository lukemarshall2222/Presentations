// Chapters 2 and 3: keeping the question small; must it stop?
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, GoalChip} from '../series';
import {Code4, At, Txt, Badge, Head, Slip, SlipText, lerp, clamp01, charW, codeLineY, SEC, INK, INK2, W, ATTR} from '../p4';
import {PATHS, RESULTS, MILLION, trace, bits32, BV_STEPS} from '../model';

const TWO_IFS = `predicate p int
let f (x:int) (y:int) : int
  ensures { p result }
= let ref r = 0 in
  if 0 < x then r <- r + 1 else r <- r + 2;
  if 0 < y then r <- r + 3 else r <- r + 4;
  r`;
const THREE_IFS = `predicate p int
let f (x:int) (y:int) (z:int) : int
  ensures { p result }
= let ref r = 0 in
  if 0 < x then r <- r + 1 else r <- r + 2;
  if 0 < y then r <- r + 3 else r <- r + 4;
  if 0 < z then r <- r + 5 else r <- r + 6;
  r`;
const TWO_IFS_SP = `predicate p int
let f (x:int) (y:int) : int
  ensures { p result }
= [@vc:sp]
  let ref r = 0 in
  if 0 < x then r <- r + 1 else r <- r + 2;
  if 0 < y then r <- r + 3 else r <- r + 4;
  r`;
// the VCs exactly as the source prints them
const VC_WP = [
  'forall x:int, y:int.',
  '   if 0 < x',
  '   then forall r:int.',
  '         r = (0 + 1) ->',
  '         (if 0 < y then forall r1:int. r1 = (r + 3) -> p r1',
  '          else forall r1:int. r1 = (r + 4) -> p r1)',
  '   else forall r:int.',
  '         r = (0 + 2) ->',
  '         (if 0 < y then forall r1:int. r1 = (r + 3) -> p r1',
  '          else forall r1:int. r1 = (r + 4) -> p r1)',
];
const VC_SP = [
  'forall x:int, y:int.',
  '   forall r:int.',
  '    (if 0 < x then r = (0 + 1) else r = (0 + 2)) ->',
  '    (forall r1:int. (if 0 < y then r1 = (r + 3) else r1 = (r + 4)) -> p r1)',
];
const P_LINES = [5, 6, 9, 10];
/** Lights "p r1" at the end of a line. */
const litP = (ln: string, on: boolean, c: string) => {
  const i = ln.lastIndexOf('p r1');
  if (i < 0 || !on) return ln;
  return <>{ln.slice(0, i)}<span style={{background: c, color: C.bg, borderRadius: 5, padding: '0 3px', margin: '0 -3px', fontWeight: 700}}>p r1</span>{ln.slice(i + 4)}</>;
};

// ---------------------------------------------------------------- S0201 Two ifs, four copies: a copier at each branch
const Copier: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <svg width={72} height={64} style={{position: 'absolute', left: x - 4, top: y - 2, opacity: o}}>
    <rect x={20} y={3} width={46} height={48} rx={5} fill={C.panel2} stroke={C.gold} strokeWidth={3} />
    <rect x={6} y={13} width={46} height={48} rx={5} fill={C.panel2} stroke={C.gold} strokeWidth={3} />
    <text x={29} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.gold}>×2</text>
  </svg>
);
export const S0201: React.FC = () => {
  const S = useS();
  const SX = 950, SY = 240, fs = 24, lh = fs * 1.36, top = SY + 22 + 52;
  const ly = (n: number) => top + (n - 0.5) * lh;
  const a1 = S.ease('split', 14), a2 = S.ease('copied', 14);
  const pulse = (k: string) => S.on(k) ? Math.max(0, 1 - Math.abs(S.f - S.at(k, 8)) / 12) : 0;
  const nLit = P_LINES.filter((_, i) => S.on('four', i * 9)).length;
  const lineStyle = (n: number): React.CSSProperties | undefined => {
    const band = n >= 3 && n <= 6 ? C.teal : n >= 7 && n <= 10 ? C.violet : null;
    const sub = n === 5 || n === 6 || n === 9 || n === 10;
    const bg = band ? rgba(band, 0.16 * a1 + (sub ? 0.12 * a2 : 0)) : undefined;
    const pl = n === 2 ? pulse('split') : n === 5 || n === 9 ? pulse('copied') : 0;
    return {background: pl ? rgba(C.gold, 0.5 * pl) : bg, margin: '0 -10px', padding: '0 10px'};
  };
  const merge = S.ease('three', 18, 30);
  return (
    <>
      <Head c={SEC[1]}>Two ifs, four copies</Head>
      <At x={80} y={250} w={760}><Code4 code={TWO_IFS} size={26} tag="copied from the source" w={760} hl={S.on('copied') ? [5, 6] : S.on('split') ? [5] : []} hlColor={C.gold} /></At>
      <div style={{position: 'absolute', left: SX, top: SY}}>
        <Slip head={<span>f'vc <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: INK2, marginLeft: 16}}>the default (WP) goal, as Why3 prints it</span></span>} w={930}>
          <SlipText lines={VC_WP} size={fs} lineStyle={lineStyle} lit={(n, t) => litP(t, P_LINES.indexOf(n) >= 0 && S.on('four', P_LINES.indexOf(n) * 9), W.unknown)} />
        </Slip>
      </div>
      <Copier x={SX - 74} y={ly(2) - 30} o={a1 * (0.4 + 0.6 * pulse('split'))} />
      <Copier x={SX - 74} y={ly(5) - 30} o={a2 * (0.4 + 0.6 * pulse('copied'))} />
      <Copier x={SX - 74} y={ly(9) - 30} o={a2 * (0.4 + 0.6 * pulse('copied'))} />
      <At at="split" d={8} x={SX} y={SY + 450} w={930}><div style={{display: 'flex', gap: 30}}><Txt s={26} c={C.teal}>■ then-branch copy</Txt><Txt s={26} c={C.violet}>■ else-branch copy</Txt></div></At>
      <At at="four" x={SX} y={SY + 510} w={930}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
          <Txt s={30} c={C.dim}>copies of the postcondition</Txt>
          <span style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: W.unknown}}>{nLit}</span>
        </div>
      </At>
      {/* four paths, three results */}
      <At at="three" x={80} y={600} w={760}>
        <Txt s={26} c={C.dim} style={{marginBottom: 8}}>paths through the two ifs</Txt>
        {PATHS.map((p, i) => (
          <div key={i} style={{display: 'flex', gap: 22, fontFamily: MONO, fontSize: 32, height: 52, alignItems: 'center', color: C.text, opacity: S.lin('three', 8, i * 6)}}>
            <span style={{width: 130, color: C.text}}>{`${p.a} + ${p.b}`}</span>
            <span style={{color: C.dim}}>→</span>
            <span style={{color: p.r === 5 ? C.gold : C.text}}>{p.r}</span>
          </div>
        ))}
      </At>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M 290 ${600 + 44 + 52 * 1.5} h 26 V ${600 + 44 + 52 * 2.5} h -26`} fill="none" stroke={C.gold} strokeWidth={4} opacity={merge} />
      </svg>
      <At at="three" d={30} x={330} y={600 + 44 + 52 * 2 - 18}><Txt s={26} c={C.gold}>same result</Txt></At>
      <At at="three" d={40} x={500} y={650} w={340}>
        <Txt s={30} c={C.gold} w={700}>{`${PATHS.length} paths, ${RESULTS.length} results:`}</Txt>
        <Txt s={30} c={C.gold} mono>{`{ ${RESULTS.join(', ')} }`}</Txt>
      </At>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Pause: three ifs
export const S0202: React.FC = () => (
  <>
    <Head c={SEC[1]}>Add a third if</Head>
    <At x={440} y={250} w={1040}><Code4 code={THREE_IFS} size={30} tag="illustration" w={1040} hl={[7]} hlColor={C.amber} /></At>
    <At x={300} y={720} w={1320}><Txt s={44} w={700} center>How many copies of <span style={{fontFamily: MONO, color: C.gold}}>p</span> in the WP formula?</Txt></At>
    <Ring x={1740} y={190} />
  </>
);

// ---------------------------------------------------------------- S0203 Eight, or one: shrink-wrapped
export const S0203: React.FC = () => {
  const S = useS();
  const swap = S.ease('sp', 16);
  const cs = 24, L = (n: number) => 230 + codeLineY(n, cs);
  const flip = S.ease('eight', 14);
  const once = S.on('once');
  const wrap = S.ease('carries', 40);
  const settle = S.ease('carries', 30, 40);
  const amt = wrap * (1 - S.ease('once', 34)); // the film tightens, then relaxes so the formula can be read
  const fsz = 24, lh = fsz * 1.36;
  const hWP = 22 * 2 + 52 + VC_WP.length * lh, hSP = 22 * 2 + 52 + VC_SP.length * lh;
  const h = lerp(hWP, hSP, S.ease('carries', 34, 10));
  const showSP = S.ease('carries', 14, 18);
  const nCopies = once ? '1' : S.on('sp', 10) ? '4' : flip > 0.5 ? '8' : '4';
  const ctx = once ? 'two ifs, with [@vc:sp]' : S.on('sp', 10) ? 'two ifs, default WP' : 'three ifs, default WP';
  return (
    <>
      <Head c={SEC[1]}>Eight, or one</Head>
      <div style={{position: 'absolute', left: 90, top: 230, opacity: 1 - swap}}><Code4 code={THREE_IFS} size={cs} tag="illustration" w={820} /></div>
      {swap > 0 ? <div style={{position: 'absolute', left: 90, top: 230, opacity: swap}}>
        <Code4 code={TWO_IFS_SP} size={cs} tag="copied from the source, [@vc:sp] added" w={820} hl={S.on('back') ? [7] : [4]} hlColor={ATTR} />
      </div> : null}
      {S.on('back') ? (
        <div style={{position: 'absolute', left: 770, top: L(7) - 20, opacity: S.lin('back', 10), transform: `translateX(${(1 - S.ease('back', 14)) * 40}px)`, display: 'flex', alignItems: 'center', gap: 14, color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: ATTR, borderRadius: 8, padding: '2px 10px'}}>[@vc:wp]</span>
          <Txt s={26} c={ATTR} w={700}>back to WP here</Txt>
        </div>
      ) : null}
      {/* the counter */}
      <div style={{position: 'absolute', left: 1080, top: 230, width: 740, height: 200, borderRadius: 20, background: rgba(C.panel, 0.8), border: `2px solid ${C.line}`, color: C.text}}>
        <Txt s={28} c={C.dim} style={{position: 'absolute', left: 30, top: 20}}>copies of the postcondition <span style={{color: C.text}}>· {ctx}</span></Txt>
        <div style={{position: 'absolute', left: 30, top: 66, display: 'flex', alignItems: 'baseline', gap: 26}}>
          <span style={{fontFamily: MONO, fontSize: 96, fontWeight: 800, color: once ? W.proved : W.unknown, transform: `scale(${1 + 0.15 * Math.sin(Math.PI * flip)})`, display: 'inline-block'}}>{nCopies}</span>
          {S.on('twenty') && !S.on('sp', 10) ? <span style={{fontFamily: MONO, fontSize: 30, color: C.text, opacity: S.lin('twenty', 12)}}>{`20 ifs: 2²⁰ = ${MILLION.toLocaleString('en-US')} copies`}</span> : null}
          
        </div>
      </div>
      {/* the slip, then the film that pulls it tight */}
      <Fx x={90} y={590} w={1740} h={Math.ceil(h) + 4} effects={amt > 0.01 ? [shrinkwrap({amount: amt, displacement: 4, wrinkleDensity: 0.5, edgeTension: 0.6, highlightIntensity: 0.7, seed: 3})] : []}>
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <Slip head={<span>f'vc <span style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: INK2, marginLeft: 16}}>{showSP > 0.5 ? 'with [@vc:sp]: the strongest-postcondition form' : 'the default (WP) form'}</span></span>} w={1740} h={h}>
            <div style={{position: 'relative'}}>
              <div style={{opacity: 1 - showSP, position: showSP > 0.5 ? 'absolute' : 'relative', top: 0}}>
                <SlipText lines={VC_WP} size={fsz} lit={(n, t) => litP(t, P_LINES.includes(n), W.unknown)} />
              </div>
              {showSP > 0 ? <div style={{opacity: showSP, position: showSP > 0.5 ? 'relative' : 'absolute', top: 0}}>
                <SlipText lines={VC_SP} size={fsz} lit={(n, t) => litP(t, n === 4 && once, W.proved)} />
              </div> : null}
            </div>
          </Slip>
        </div>
      </Fx>
    </>
  );
};

// ---------------------------------------------------------------- S0301 A loop with no variant: static on the line
const F1 = `let f1 (x:int) : int =
  let ref r = 100 in
  while r > 0 do r <- r - x done;
  r`;
export const S0301: React.FC = () => {
  const S = useS();
  const t30 = trace(30);
  const noise = S.ease('false', 20, 6);
  const tick = S.on('never') ? (S.f - S.at('never')) : 0;
  return (
    <>
      <Head c={SEC[2]}>A loop with no variant</Head>
      <At x={100} y={250} w={760}><Code4 code={F1} size={30} tag="copied from the source" w={760} hl={[3]} hlColor={C.slate} /></At>
      {S.on('warns') ? (
        <div style={{position: 'absolute', left: 960, top: lerp(170, 250, S.ease('warns', 16)), width: 860, opacity: S.lin('warns', 8), color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, background: rgba(W.unknown, 0.18), border: `2px solid ${W.unknown}`, borderRadius: 12, padding: '12px 20px'}}>
            <span style={{fontSize: 34, color: W.unknown}}>⚠</span>
            <Txt s={30} w={700} c={C.text}>termination of this loop cannot be proved</Txt>
          </div>
        </div>
      ) : null}
      <Badge x={960} y={334} t="illustration of the warning" at="warns" />
      <At at="stops" x={960} y={380} w={860}>
        <div style={{display: 'flex', gap: 14, alignItems: 'baseline', fontFamily: MONO, fontSize: 32, color: C.text}}>
          <span style={{color: C.dim, width: 140}}>x = 30</span>
          {t30.vals.map((v, i) => <span key={i} style={{opacity: S.lin('stops', 6, 4 + i * 6), color: v <= 0 ? C.green : C.text}}>{(v < 0 ? '−' + -v : v) + (i < t30.vals.length - 1 ? ',' : '')}</span>)}
          <span style={{opacity: S.lin('stops', 8, 40), color: C.green, fontFamily: FONT, fontWeight: 700}}>stops</span>
        </div>
      </At>
      <At at="never" x={960} y={450} w={860}>
        <div style={{display: 'flex', gap: 14, alignItems: 'baseline', fontFamily: MONO, fontSize: 32, color: C.text}}>
          <span style={{color: C.dim, width: 140}}>x = 0</span>
          <div style={{width: 520, overflow: 'hidden', whiteSpace: 'nowrap', WebkitMaskImage: 'linear-gradient(90deg, black 75%, transparent)'}}>
            <span style={{display: 'inline-block', transform: `translateX(${-((tick * 3) % 96)}px)`, color: C.text}}>{'100, '.repeat(14)}…</span>
          </div>
          <span style={{color: W.invalid, fontFamily: FONT, fontWeight: 700}}>never</span>
        </div>
      </At>
      <At at="false" x={960} y={560} w={520} h={200}>
        <Fx w={520} h={200} effects={noise > 0.01 ? [whiteNoise({amount: 0.82 * noise, seed: S.f % 97})] : []}>
          <div style={{width: 520, height: 200, borderRadius: 18, background: C.panel2, border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text}}>
            <span style={{fontFamily: MONO, fontSize: 80, fontWeight: 800, color: W.kw}}>false</span>
          </div>
        </Fx>
      </At>
      <At at="false" x={1510} y={630}><GoalChip name="f1'vc" status="invalid" from="pending" at="false" size={30} /></At>
      <At at="false" d={16} x={960} y={780} w={860}><Txt s={30} c={C.dim} i>no prover can prove false: this goal never closes</Txt></At>
      {[['variant', 'give it a variant'], ['say', 'declare diverges']].map(([k, t], i) => (
        <At key={k} at={k} x={100} y={580 + i * 110}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, background: rgba(C.teal, 0.2), border: `3px solid ${C.teal}`, borderRadius: 10, padding: '12px 22px', color: C.text}}>
            <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.bg, background: C.teal, borderRadius: 6, padding: '0 10px', letterSpacing: 2}}>EXIT</span>
            <Txt s={32} w={700}>{i === 0 ? 'give it a variant' : <>declare <span style={{fontFamily: MONO, color: W.spec}}>diverges</span></>}</Txt>
            <span style={{fontSize: 34, color: C.teal}}>→</span>
          </div>
        </At>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0302 Saying it may not stop: a baton handed up the call chain
const F1_DIV = `let f1 (x:int) : int diverges =
  let ref r = 100 in
  while r > 0 do r <- r - x done;
  r
let g1 () = f1 3`;
const F2_BAD = `let f2 (x:int) : int diverges =
  100 - x`;
const F2 = `let f2 (x:int) : int =
  [@vc:divergent]
  100 - x
let g2 () = f2 7`;
const NodeBox: React.FC<{x: number; y: number; w?: number; c?: string; lit?: number; children: React.ReactNode}> = ({x, y, w = 380, c = C.blue, lit = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 92, borderRadius: 18, background: `linear-gradient(180deg, ${rgba(c, 0.28)}, ${rgba(c, 0.12)})`, border: `3px solid ${c}`,
    boxShadow: lit ? `0 0 ${30 * lit}px ${rgba(W.unknown, 0.7 * lit)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{children}</div>
);
const Baton: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, background: W.unknown, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 26, borderRadius: 30, padding: '8px 20px', boxShadow: '0 8px 20px rgba(0,0,0,0.45)', whiteSpace: 'nowrap'}}>may not stop</div>
);
export const S0302: React.FC = () => {
  const S = useS();
  const NX = 1300, G1 = 250, F1Y = 440, G2 = 680, F2Y = 870;
  const b1 = S.ease('callers', 30), b2 = S.ease('still', 30);
  const shake = S.on('error') && !S.on('attr') ? Math.sin((S.f - S.at('error')) * 1.6) * 8 * Math.max(0, 1 - (S.f - S.at('error')) / 40) : 0;
  const attr = S.on('attr');
  return (
    <>
      <Head c={SEC[2]}>Saying it may not stop</Head>
      <At x={90} y={240} w={860}><Code4 code={F1_DIV} size={26} tag="corrected" w={860} hl={S.on('div') && !S.on('callers') ? [1] : S.on('callers') && !S.on('error') ? [5] : []} hlColor={W.spec} /></At>
      <At x={90} y={505} w={860}><Txt s={24} c={C.dim} i>corrected: g1 calls f1, the function being discussed</Txt></At>
      <At at="error" x={90 + shake} y={580} w={860}>
        {!attr ? <Code4 code={F2_BAD} size={26} tag="illustration: not allowed" w={860} hl={[1]} hlColor={W.invalid} />
          : <Code4 code={F2} size={26} tag="copied from the source" w={860} show={S.on('still') ? 1 : 0.75} hl={[2]} hlColor={C.amber} />}
      </At>
      <At at="error" d={10} out="attr" x={90} y={760} w={860}><Txt s={28} c={W.invalid} w={700}>error: nothing here can diverge</Txt></At>
      {/* call diagram */}
      <At x={NX} y={G1} rise={0}><NodeBox x={0} y={0} lit={S.on('callers', 26) ? 1 : 0}>g1 (){S.on('needs') ? <span style={{color: W.spec, marginLeft: 16, opacity: S.lin('needs', 10)}}>diverges</span> : null}</NodeBox></At>
      <At x={NX} y={F1Y} rise={0}><NodeBox x={0} y={0}>f1<span style={{color: W.spec, marginLeft: 16}}>diverges</span></NodeBox></At>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={NX + 190} y1={G1 + 96} x2={NX + 190} y2={F1Y - 10} stroke={C.slate} strokeWidth={4} />
        <polygon points={`${NX + 190},${F1Y - 2} ${NX + 180},${F1Y - 20} ${NX + 200},${F1Y - 20}`} fill={C.slate} />
        {S.on('still') ? <>
          <line x1={NX + 190} y1={G2 + 96} x2={NX + 190} y2={F2Y - 10} stroke={C.slate} strokeWidth={4} opacity={S.lin('still', 10)} />
          <polygon points={`${NX + 190},${F2Y - 2} ${NX + 180},${F2Y - 20} ${NX + 200},${F2Y - 20}`} fill={C.slate} opacity={S.lin('still', 10)} />
        </> : null}
      </svg>
      <At x={NX + 210} y={G1 + 112}><Txt s={24} c={C.dim}>calls</Txt></At>
      {S.on('callers') ? <Baton x={NX - 210} y={lerp(F1Y + 22, G1 + 22, b1)} o={S.lin('callers', 8)} /> : null}
      <At at="callers" d={28} x={NX + 400} y={G1 + 24}><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.bg, background: W.unknown, borderRadius: 8, padding: '4px 12px'}}>⚠ warning</span></At>
      <At at="error" x={NX} y={F2Y} rise={0}><NodeBox x={0} y={0} c={attr ? C.blue : W.invalid}>f2{attr ? <span style={{color: C.amber, marginLeft: 14, fontSize: 26}}>[@vc:divergent]</span> : <span style={{color: W.spec, marginLeft: 16}}>diverges</span>}</NodeBox></At>
      <At at="still" x={NX} y={G2} rise={0}><NodeBox x={0} y={0} lit={S.on('still', 26) ? 1 : 0}>g2 ()</NodeBox></At>
      {S.on('still') ? <Baton x={NX - 210} y={lerp(F2Y + 22, G2 + 22, b2)} o={S.lin('still', 8)} /> : null}
      <At at="still" d={28} x={NX + 400} y={G2 + 24}><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.bg, background: W.unknown, borderRadius: 8, padding: '4px 12px'}}>⚠ warning</span></At>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Your own order: an odometer running down
const BV = `use bv.BV32
let f () =
  let ref b = (42 : BV32.t) in
  while BV32.sgt b (0:BV32.t) do
    variant { b with BV32.slt }
    b <- BV32.sub b (1:BV32.t)
  done`;
export const S0303: React.FC = () => {
  const S = useS();
  const span = Math.max(60, Math.min(150, S.at('wf') - S.at('down') - 8));
  const p = S.on('down') ? clamp01((S.f - S.at('down')) / span) : 0;
  const k = Math.min(BV_STEPS, Math.floor(BV_STEPS * p * p + 1e-9));
  const v = 42 - k, prev = Math.min(42, v + 1);
  const bits = bits32(v), pbits = bits32(prev);
  const WW = 46, GAP = 6, GG = 22, OX = 100, OY = 690;
  const wx = (i: number) => OX + i * (WW + GAP) + Math.floor(i / 8) * GG;
  const show = S.ease('b42', 12);
  const done = k >= BV_STEPS;
  return (
    <>
      <Head c={SEC[2]}>Your own order</Head>
      <At x={90} y={240} w={830}><Code4 code={BV} size={26} tag="copied from the source" w={830} hl={S.on('wf') ? [5] : []} hlColor={C.gold} /></At>
      <At at="known1" x={980} y={240} w={850}>
        <Txt s={26} c={C.dim} style={{marginBottom: 10}}>orders Why3 already knows are well-founded</Txt>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
          {['int (down to 0)', 'range types', 'algebraic types', ...(S.on('known2') ? ['bit-vector strict orders'] : [])].map((t, i) => (
            <span key={t} style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12), borderRadius: 30, padding: '4px 16px', opacity: i === 3 ? S.lin('known2', 10) : S.lin('known1', 8, i * 5)}}>{t}</span>
          ))}
        </div>
      </At>
      <At at="wf" x={980} y={420} w={850}>
        <Txt s={30} w={700} c={C.gold}>well-founded: no endless descending chain</Txt>
        <Txt s={24} c={C.dim} i>Why3 adds an obligation (accessibility) for the order you name</Txt>
      </At>
      <At at="meta" x={980} y={530} w={850}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '4px 12px'}}>meta vc:proved_wf</span>
          <Txt s={26} c={C.text}>proved once, never asked again</Txt>
        </div>
      </At>
      {S.on('b42') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: show, whiteSpace: 'nowrap', color: C.text}}>
          {bits.split('').map((b, i) => {
            const ch = b !== pbits[i] && k > 0 && !done;
            return (
              <div key={i} style={{position: 'absolute', left: wx(i), top: OY, width: WW, height: 84, borderRadius: 10, background: `linear-gradient(180deg, #11172e, ${ch ? rgba(C.gold, 0.45) : '#232c52'} 50%, #11172e)`,
                border: `2px solid ${b === '1' ? C.gold : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: b === '1' ? C.gold : C.dim}}>{b}</div>
            );
          })}
          <div style={{position: 'absolute', left: OX, top: OY + 104, display: 'flex', gap: 40, alignItems: 'baseline', fontFamily: MONO, color: C.text}}>
            <span style={{fontSize: 40, fontWeight: 800, color: C.text}}>b = {v}</span>
            {S.on('down') ? <span style={{fontSize: 30, color: C.green}}>{`slt ✓ × ${k}`}</span> : null}
            {done ? <span style={{fontFamily: FONT, fontSize: 30, color: C.dim, fontStyle: 'italic'}}>sgt b 0 is false: the loop ends</span> : null}
          </div>
          <div style={{position: 'absolute', left: OX, top: OY - 44, fontFamily: FONT, fontSize: 26, color: C.dim}}>b, as 32 bits</div>
        </div>
      ) : null}
    </>
  );
};
