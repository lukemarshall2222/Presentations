// "The ? operator" and the first slide of "Where ? works".
import React from 'react';
import {C, FONT, MONO, H, In, Svg, Arrow, Ring, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Lab, Illus, Val, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';
import {Skip} from '../site';
import {MATCH_FN, Q_FN, OUR_ENUM, OUR_FN, OUR_OUT, FS_FN, MISSING_OUT, Q_MAIN, E0277, E0277_HEAD2} from '../code';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {roughenEdges} from '@remotion/effects/roughen-edges';

const NEVER = 1e6; // a frame no scene reaches: hides a RustCard line

// ------------------------------------------------------------------ S0201 One character
export const S0201: React.FC = () => {
  const S = useS();
  const LX = 60, LY = 262, ls = 22, lg = rustGeom(LX, LY, ls);
  const LW = 59 * ls * 0.6 + 72;
  const RX = 990, RY = 330, rs = 23, rg = rustGeom(RX, RY, rs);
  const blocks = [[3, 6], [10, 13]];
  const hidden = new Set([3, 4, 5, 6, 10, 11, 12, 13]);
  const dis = S.on('op') ? S.lin('op', 34, 4) : 0;
  const qs = [{line: 1, col: 51}, {line: 3, col: 47}];
  const arrive = S.at('op', 40);
  const qOn = S.f >= arrive;
  const okP = S.on('ok') ? S.ease('ok', 14) : 0, errP = S.on('err') ? S.ease('err', 14) : 0;
  const ML = MATCH_FN.split('\n');
  return (<>
    <H at="show" color={C.gold}>One character</H>
    <RustCard x={LX} y={LY} s={ls} at="show" code={MATCH_FN} lineAt={ML.map((_, i) => hidden.has(i) ? NEVER : undefined)} />
    {S.on('show') ? blocks.map(([a, b], k) => {
      const fx = LX + 6, fy = Math.round(lg.lineTop(a)), fw = Math.round(LW - 12), fh = Math.round(lg.lineTop(b + 1) - lg.lineTop(a));
      return (
        <Fx key={k} x={fx} y={fy} w={fw} h={fh} effects={dis > 0 ? [pixelDissolve({progress: dis, columns: 60, rows: 8, seed: 3 + k, feather: 0.15})] : []}>
          <div style={{position: 'absolute', inset: 0, background: R.code}} />
          {ML.slice(a, b + 1).map((l, i) => (
            <div key={i} style={{position: 'absolute', left: lg.colX(0) - fx, top: lg.lineTop(a + i) - fy, height: lg.lh, lineHeight: `${lg.lh}px`, fontFamily: monoStack(MONO), fontSize: ls, whiteSpace: 'pre', color: R.ident}}>{paintRust(l)}</div>
          ))}
        </Fx>
      );
    }) : null}
    <Lab x={LX} y={LY - 38} s={24} c={C.dim} o={S.ease('show', 12) * (1 - 0.6 * dis)}>by hand, with match</Lab>
    {S.on('op') ? <>
      <RustCard x={RX} y={RY} s={rs} at="op" code={Q_FN} hl={qOn ? qs.map(q => ({line: q.line, at: arrive - 1, from: q.col, to: q.col + 1, color: C.gold})) : []} />
      {!qOn ? qs.map((q, k) => <div key={k} style={{position: 'absolute', left: rg.colX(q.col) - 1, top: rg.lineTop(q.line), width: rg.cw + 4, height: rg.lh, background: R.code}} />) : null}
      <Lab x={RX} y={RY - 38} s={24} c={C.dim} o={S.ease('op', 12)}>with the <span style={{color: C.gold, fontFamily: monoStack(MONO)}}>?</span> operator</Lab>
      {/* pixels streaming from the dissolving blocks into the two ?s */}
      <Svg>
        {blocks.flatMap(([a, b], k) => Array.from({length: 34}, (_, i) => {
          const t0 = S.at('op', 6 + (i % 17) * 1.4 + k * 3);
          const p = interpolate(S.f, [t0, t0 + 20], [0, 1], {...CL, easing: (x: number) => x * x * (3 - 2 * x)});
          if (p <= 0 || p >= 1) return null;
          const x0 = LX + 40 + rnd(`x${k}${i}`) * (LW - 120), y0 = lg.lineTop(a) + rnd(`y${k}${i}`) * (lg.lineTop(b + 1) - lg.lineTop(a));
          const x1 = rg.colX(qs[k].col) + rg.cw / 2, y1 = rg.lineY(qs[k].line);
          const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 120;
          const x = (1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * cx + p * p * x1, y = (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * cy + p * p * y1;
          return <rect key={`${k}-${i}`} x={x - 4} y={y - 4} width={8} height={8} fill={C.gold} opacity={0.9} />;
        }))}
      </Svg>
    </> : null}
    {qOn ? qs.map((q, k) => {
      const lit = k === 0 ? okP : errP;
      if (!lit) return null;
      const col = k === 0 ? C.green : C.red;
      return <div key={k} style={{position: 'absolute', left: rg.colX(q.col) - 8, top: rg.lineTop(q.line) - 4, width: rg.cw + 16, height: rg.lh + 8, borderRadius: 8, border: `3px solid ${col}`, boxShadow: `0 0 18px ${rgba(col, 0.7)}`, opacity: lit}} />;
    }) : null}
    {S.on('ok') ? <div style={{position: 'absolute', left: RX, top: 640, opacity: okP, display: 'flex', alignItems: 'center', gap: 22}}>
      <Val t="Ok(v)" color={C.green} s={32} /><span style={{fontFamily: FONT, fontSize: 40, color: C.dim}}>→</span><Val t="v" color={C.gold} s={32} />
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text}}>and the function carries on</span>
    </div> : null}
    {S.on('err') ? <div style={{position: 'absolute', left: RX, top: 740, opacity: errP, display: 'flex', alignItems: 'center', gap: 22}}>
      <Val t="Err(e)" color={C.red} s={32} /><span style={{fontFamily: FONT, fontSize: 40, color: C.dim}}>→</span><Val t="return Err(e)" color={C.red} s={32} />
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text}}>early exit</span>
    </div> : null}
    {S.on('err') ? <div style={{position: 'absolute', left: rg.colX(50) + 12, top: rg.lineTop(3) - 2, opacity: errP, transform: `translateX(${(1 - errP) * -16}px)`, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.bg, background: C.red, borderRadius: 8, padding: '2px 10px'}}>↑ exit</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 ? converts the error
export const S0202: React.FC = () => {
  const S = useS();
  const EX = 80, EY = 190, es = 22, eg = rustGeom(EX, EY, es);
  const FX = 80, FY = 610, fs = 22, fg = rustGeom(FX, FY, fs);
  // the conversion lane, with a dark backing so the channel split shows
  const LX = 720, LY = 290, LW = 1160, LH = 260, gate = 560; // gate x inside the lane
  const travel = S.on('conv') ? S.ease('conv', 46) : 0;
  const cardX = interpolate(travel, [0, 1], [30, 650]);
  const through = Math.max(0, 1 - Math.abs(cardX + 85 - gate) / 200); // 1 while the card is in the gate
  const become = cardX + 85 > gate;
  const impl = S.on('impl') ? S.ease('impl', 16) : 0;
  return (<>
    <RustCard x={FX} y={FY} s={fs} at="one" code={OUR_FN} hl={[{line: 0, at: 'own', from: 32, to: 56, color: C.teal}, {line: 1, at: 'conv', from: 51, to: 52, color: C.gold}, {line: 3, at: 'conv', from: 47, to: 48, color: C.gold}]} />
    <RustCard x={EX} y={EY} s={es} at="own" code={OUR_ENUM} hl={[5, 6, 7, 8, 9].map(l => ({line: l, at: 'impl', color: C.gold}))} />
    <Illus x={EX + 560} y={EY + 8} t="for example" o={S.on('own') ? S.ease('own', 12) : 0} />
    {S.on('one') ? <>
      <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: LH, borderRadius: 20, background: '#121419', border: `2px solid ${rgba(C.slate, 0.3)}`, opacity: S.ease('one', 12)}} />
      <Fx x={LX} y={LY} w={LW} h={LH} effects={through > 0.02 && S.on('conv') ? [chromaticAberration({amount: 26 * through, angle: 12})] : []}>
        <div style={{position: 'absolute', inset: 0, background: '#121419', borderRadius: 20}} />
        {/* the ? gate */}
        <div style={{position: 'absolute', left: gate - 46, top: 30, width: 92, height: LH - 60, borderRadius: 16, border: `4px solid ${C.gold}`, background: rgba(C.gold, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 72, fontWeight: 700, color: C.gold}}>?</div>
        {/* the error card on its way through */}
        <div style={{position: 'absolute', left: cardX, top: become ? 70 : 90, height: become ? 120 : 80, borderRadius: 14, display: 'flex', alignItems: 'center', padding: '0 20px', whiteSpace: 'nowrap',
          background: become ? rgba(C.teal, 0.14) : rgba(C.red, 0.12), border: `3px solid ${become ? C.teal : C.red}`, fontFamily: monoStack(MONO), fontSize: 30, color: C.text}}>
          {become ? <><span style={{color: C.teal}}>OurError::Io(</span><span style={{border: `2px solid ${rgba(C.red, 0.7)}`, borderRadius: 8, padding: '4px 10px', margin: '0 6px', color: C.teal}}>io::Error</span><span style={{color: C.teal}}>)</span></> : <span style={{color: C.teal}}>io::Error</span>}
        </div>
      </Fx>
      <Lab x={LX + gate - 120} y={LY + LH + 14} w={240} center s={26} c={C.gold} o={S.on('from') ? S.ease('from', 12) : 0} mono>from()</Lab>
      <Lab x={LX + 20} y={LY - 44} s={24} c={C.dim} o={S.ease('one', 12)}>an error passing through ?</Lab>
    </> : null}
    {S.on('impl') ? <Svg><Arrow x1={eg.colX(35) + 20} y1={eg.lineY(6)} x2={LX + gate - 10} y2={LY + LH + 50} at="impl" d={4} color={C.gold} w={4} bend={60} /></Svg> : null}
    <Lab x={LX + gate - 260} y={LY + LH + 60} w={520} center s={24} c={C.gold} o={impl}>the route the conversion takes</Lab>
    <TerminalCard x={760} y={872} s={21} at="out" cmd="cargo run -q" title="Terminal · no hello.txt" lines={[{t: OUR_OUT, c: R.termText}]} />
  </>);
};

// ------------------------------------------------------------------ S0203 Shorter still (pause)
const SKIP = {x: 1460, y: 560, w: 320, h: 160};
/** A code line tipped into the skip: lifts, arcs over, rotates and drops in. */
const Tip: React.FC<{text: string; x: number; y: number; s: number; at: string; d?: number}> = ({text, x, y, s, at, d = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 26, d);
  if (p >= 1) return null;
  const tx = SKIP.x + SKIP.w / 2 - 120, ty = SKIP.y + 30;
  const cx = (x + tx) / 2, cy = Math.min(y, ty) - 200;
  const X = (1 - p) * (1 - p) * x + 2 * (1 - p) * p * cx + p * p * tx, Y = (1 - p) * (1 - p) * y + 2 * (1 - p) * p * cy + p * p * ty;
  return <div style={{position: 'absolute', left: X, top: Y, fontFamily: monoStack(MONO), fontSize: s * (1 - 0.5 * p), whiteSpace: 'pre', transform: `rotate(${p * 35}deg)`, transformOrigin: '0 50%', opacity: 1 - interpolate(p, [0.85, 1], [0, 1], CL), color: R.ident}}>{paintRust(text)}</div>;
};
export const S0203: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.06);
  const after = useAfterGap();
  const X = 110, Y = 230, s = 28, g = rustGeom(X, Y, s);
  const Q = Q_FN.split('\n');
  const CH = ['fn read_username_from_file() -> Result<String, io::Error> {', '    let mut username = String::new();', '', '    File::open("hello.txt")?.read_to_string(&mut username)?;', '', '    Ok(username)', '}'];
  const stage = S.on('one') ? 2 : S.on('chain') ? 1 : 0;
  const swap = S.on('chain') ? S.ease('chain', 12, 18) : 0;
  const swap2 = S.on('one') ? S.ease('one', 12, 18) : 0;
  const outs = [['match', 'propagate_match'], ['?', 'propagate_q'], ['chained ?', 'propagate_chain'], ['fs::read_to_string', 'propagate_fs']];
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <H at={0} color={C.gold}>Shorter still</H>
      {stage === 0 || (stage === 1 && swap < 1) ? <RustCard x={X} y={Y} s={s} at={0} code={Q_FN} style={{opacity: stage === 1 ? 1 - swap : 1}} lineAt={stage === 1 ? Q.map((_, i) => i === 1 || i === 3 ? NEVER : undefined) : undefined} /> : null}
      {stage === 1 ? <RustCard x={X} y={Y} s={s} at={0} code={CH.join('\n')} style={{opacity: swap * (1 - swap2)}} hl={[{line: 3, at: 'chain', d: 20, from: 4, to: 59, color: C.gold}]} lineAt={S.on('one') ? CH.map((_, i) => i === 1 || i === 3 || i === 5 ? NEVER : undefined) : undefined} /> : null}
      {stage === 2 ? <>
        <RustCard x={X} y={Y} s={s} at={0} code={CH.join('\n')} style={{opacity: 1 - swap2}} lineAt={CH.map((_, i) => i === 1 || i === 3 || i === 5 ? NEVER : undefined)} />
        <RustCard x={X} y={Y} s={s} at={0} code={FS_FN} style={{opacity: swap2}} hl={[{line: 1, at: 'one', d: 20, from: 4, to: 35, color: C.gold}]} />
      </> : null}
      <Tip text={Q[1].trim()} x={g.colX(4)} y={g.lineTop(1)} s={s} at="chain" />
      <Tip text={Q[3].trim()} x={g.colX(4)} y={g.lineTop(3)} s={s} at="chain" d={5} />
      <Tip text={CH[1].trim()} x={g.colX(4)} y={g.lineTop(1)} s={s} at="one" />
      <Tip text={CH[3].trim()} x={g.colX(4)} y={g.lineTop(3)} s={s} at="one" d={4} />
      <Tip text={CH[5].trim()} x={g.colX(4)} y={g.lineTop(5)} s={s} at="one" d={8} />
      {S.on('chain') ? <div style={{opacity: S.ease('chain', 12) * (1 - after)}}><Skip x={SKIP.x} y={SKIP.y} w={SKIP.w} h={SKIP.h} /></div> : null}
      <Illus x={SKIP.x + 80} y={SKIP.y + SKIP.h + 24} o={S.on('chain') ? S.ease('chain', 12) * (1 - after) : 0} />
    </div>
    <Question at="q">There's no <span style={{fontFamily: monoStack(MONO), color: C.gold}}>hello.txt</span>, and <span style={{fontFamily: monoStack(MONO), color: C.blue}}>main</span> prints <span style={{fontFamily: monoStack(MONO), color: C.blue}}>read_username_from_file()</span>. What does it print?</Question>
    <Ring x={1650} y={850} />
    {outs.map(([t], i) => (
      <TerminalCard key={t} x={110 + (i % 2) * 870} y={560 + Math.floor(i / 2) * 200} s={18} w={850} at="ans" d={4} cmd="cargo run -q" title={`Terminal · ${t}`} lines={[{t: MISSING_OUT, at: 'four', d: 2, c: C.red}]} />
    ))}
  </>);
};

// ------------------------------------------------------------------ S0301 Not in a function that returns ()
export const S0301: React.FC = () => {
  const S = useS();
  const QX = 100, QY = 120, qs = 24;
  const MX = 100, MY = 410, ms = 21, mg = msgGeom(MX, MY, ms);
  const L = E0277.split('\n');
  const text = [L[0], E0277_HEAD2, ...L.slice(1)].join('\n');
  const MW = Math.round(Math.max(...text.split('\n').map(l => l.length)) * ms * 0.6 + 2 * 32 + 8), MH = Math.round(2 * 22 + 15 * ms * 1.5);
  const rough = S.on('fit') ? S.ease('fit', 20) : 0;
  // rows in the shown text: 5 = "  | ---------", 7 = "  | ^ ...", 9.. = help block
  const T = text.split('\n');
  const dashX0 = mg.colX(T[5].indexOf('-')), dashX1 = mg.colX(T[5].lastIndexOf('-') + 1), caretX = mg.colX(T[7].indexOf('^'));
  return (<>
    <RustCard x={QX} y={QY} s={qs} at="code" title="src/main.rs" code={Q_MAIN} hl={[{line: 3, at: 'code', d: 10, from: 47, to: 48, color: C.gold}, {line: 2, at: 'code', d: 10, from: 0, to: 11, color: C.slate}]} />
    <Lab x={QX + 820} y={QY + 120} s={28} c={C.dim} o={S.ease('code', 14, 12)}>main returns <span style={{fontFamily: monoStack(MONO), color: C.teal}}>()</span>: nothing</Lab>
    {S.on('card') ? (
      <Fx x={MX - 30} y={MY - 30} w={MW + 60} h={MH + 60} effects={rough > 0.01 ? [roughenEdges({amount: 0.9 * rough, border: 20, scale: 0.12, seed: 77})] : []}>
        <CompilerMessage x={30} y={30} s={ms} at="card" stagger={2} text={text} />
      </Fx>
    ) : null}
    {S.on('res') ? <div style={{position: 'absolute', left: mg.colX(0) - 8, top: mg.lineTop(1) - 2, width: E0277_HEAD2.length * ms * 0.6 + 16, height: mg.lh + 4, borderRadius: 6, border: `2px solid ${rgba(C.gold, 0.8)}`, opacity: S.ease('res', 10)}} /> : null}
    {S.on('fit') ? <>
      <div style={{position: 'absolute', left: dashX0 - 6, top: mg.lineTop(5) - 2, width: dashX1 - dashX0 + 12, height: mg.lh + 4, borderRadius: 6, border: `3px solid ${C.blue}`, opacity: rough}} />
      <div style={{position: 'absolute', left: caretX - 8, top: mg.lineTop(7) - 2, width: mg.cw + 16, height: mg.lh + 4, borderRadius: 6, border: `3px solid ${C.red}`, opacity: rough}} />
      <Lab x={MX + MW + 20} y={mg.lineTop(5)} s={26} c={C.gold} o={rough}>these two<br />don't fit</Lab>
    </> : null}
    {[9, 10, 11, 12, 13, 14].map((row, i) => S.on('help', i * 4) ? (
      <div key={row} style={{position: 'absolute', left: MX + 6, top: mg.lineTop(row), width: MW - 12, height: mg.lh, background: rgba(C.green, 0.13 * S.lin('help', 8, i * 4)), borderLeft: `5px solid ${rgba(C.green, S.lin('help', 8, i * 4))}`}} />
    ) : null)}
  </>);
};
