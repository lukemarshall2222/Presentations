// Chapter 3: inverting an injection (S0301-S0308).
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {W, Code, Fx, Illus, GoalChip} from '../series';
import {Lbl, codeGeo, Cells, cellX, Mark, lerp, clamp01} from './_m';
import {INV5, INV5_B, PZ_A, PZ_B, BAD_A, injective, surjective, inRange} from '../model';

// ---------------------------------------------------------------- S0301 The task
const X5 = (k: number) => 600 + k * 190;
const RULE = 560, AROW = 330, BROW = 690, C5 = 110;
export const S0301: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.teal}>Inverting an injection</H>
      <Cells x={X5(0) - C5 / 2} y={AROW} vals={INV5} size={C5} gap={190 - C5} c={C.violet} label="a" />
      <Svg>
        <line x1={X5(0) - 100} y1={RULE} x2={X5(4) + 100} y2={RULE} stroke={C.slate} strokeWidth={3} opacity={S.lin('inj', 10)} />
        {INV5.map((_, v) => <g key={v} opacity={S.lin('inj', 10)}><line x1={X5(v)} y1={RULE - 10} x2={X5(v)} y2={RULE + 10} stroke={C.slate} strokeWidth={3} /><text x={X5(v) - 16} y={RULE + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
        {INV5.map((v, i) => <Arrow key={'u' + i} at="inj" d={8 + i * 8} x1={X5(i)} y1={AROW + C5 + 6} x2={X5(v)} y2={RULE - 14} color={C.violet} w={4} bend={(v - i) * 8} />)}
        {INV5.map((v, i) => <Arrow key={'l' + i} at="baai" d={10 + i * 10} x1={X5(i)} y1={RULE + 14} x2={X5(v)} y2={BROW - 8} color={C.teal} w={4} bend={-(v - i) * 8} />)}
      </Svg>
      <Cells x={X5(0) - C5 / 2} y={BROW} vals={INV5_B.map((b, v) => (S.on('baai', 34 + INV5.indexOf(v) * 10) ? b : ''))} idx={false} size={C5} gap={190 - C5} c={C.teal} label="b" />
      {INV5.map((_, v) => <div key={v} style={{position: 'absolute', left: X5(v) - 20, top: BROW + C5 + 6, width: 40, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.dim, opacity: S.lin('baai', 10)}}>{v}</div>)}
      <Lbl at="inj" d={30} x={X5(4) + 110} y={RULE - 90} w={360} s={26} c={C.violet}>a: index → value, no value hit twice</Lbl>
      <Lbl at="baai" d={20} x={X5(4) + 110} y={RULE + 30} w={360} s={26} c={C.teal}>b runs each arc backwards: b[a[i]] = i</Lbl>
      <In at="one" x={460} y={880} w={1100}>
        <Code code={'for i = 0 to n - 1 do b[a[i]] <- i done'} size={34} />
      </In>
      <Illus x={100} y={290} at="inj" />
    </>
  );
};

// ---------------------------------------------------------------- S0302 Pause: invert it
const X4 = (k: number) => 650 + k * 170;
const C4 = 130, A4Y = 380, B4Y = 660;
const PairRows: React.FC<{b: (number | string)[]; bStyle?: (i: number) => React.CSSProperties | undefined}> = ({b, bStyle}) => (
  <>
    <Cells x={X4(0)} y={A4Y} vals={PZ_A} size={C4} gap={170 - C4} c={C.violet} label="a" s={60} />
    <Cells x={X4(0)} y={B4Y} vals={b} size={C4} gap={170 - C4} c={C.teal} label="b" s={60} cellStyle={bStyle} />
  </>
);
export const S0302: React.FC = () => (
  <>
    <H color={C.teal}>Invert it</H>
    <PairRows b={['', '', '', '']} />
    <Lbl at="q" x={X4(0)} y={880} w={700} s={34} c={C.text}>b[a[i]] = i. What is b?</Lbl>
    <Ring x={1660} y={560} />
  </>
);

// ---------------------------------------------------------------- S0303 The answer
export const S0303: React.FC = () => {
  const S = useS();
  const hopAt = (i: number): [string, number] => (i === 0 ? ['h0', 4] : i === 1 ? ['h1', 4] : ['rest', 4 + (i - 2) * 30]);
  const landed = (i: number) => S.on(hopAt(i)[0], hopAt(i)[1] + 26);
  const b = PZ_B.map((v, cell) => (landed(PZ_A.indexOf(cell)) ? (v as number) : ''));
  return (
    <>
      <H color={C.teal}>The answer</H>
      <PairRows b={b} bStyle={cell => (landed(PZ_A.indexOf(cell)) ? {background: rgba(W.proved, 0.2), borderColor: W.proved} : undefined)} />
      <Svg>
        {PZ_A.map((v, i) => {
          const [k, d] = hopAt(i);
          if (!S.on(k, d)) return null;
          const p = S.ease(k, 26, d);
          const a: [number, number] = [X4(i) + C4 / 2, A4Y + C4], z: [number, number] = [X4(v) + C4 / 2, B4Y];
          const c: [number, number] = [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2 - 120];
          const q = (t: number) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * z[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * z[1]];
          const pts = Array.from({length: 21}, (_, n) => q((n / 20) * p));
          const [x, y] = q(p);
          return (
            <g key={i}>
              <path d={'M' + pts.map(pt => pt.join(',')).join(' L')} fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={4} strokeDasharray="8 8" />
              {p < 1 ? <g><circle cx={x} cy={y} r={22} fill={C.gold} /><text x={x} y={y + 9} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={26}>{i}</text></g> : null}
            </g>
          );
        })}
      </Svg>
      <Lbl at="rest" d={90} x={X4(0)} y={880} w={900} s={34} c={W.proved} wt={700}>{`b = [${PZ_B.join(', ')}]`}<span style={{fontSize: 24, color: C.dim, fontStyle: 'italic', fontWeight: 500}}>{'   checked'}</span></Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0304 Three predicates
const PREDS = `predicate injective (a: array int) (n: int) =
  forall i j. 0 <= i < n -> 0 <= j < n -> i <> j -> a[i] <> a[j]
predicate surjective (a: array int) (n: int) =
  forall i. 0 <= i < n -> exists j: int. (0 <= j < n /\\ a[j] = i)
predicate range (a: array int) (n: int) =
  forall i. 0 <= i < n -> 0 <= a[i] < n`;
const SC = [880, 1380];
export const S0304: React.FC = () => {
  const S = useS();
  const hl = S.on('range') ? [5, 6] : S.on('sur') ? [3, 4] : S.on('inj') ? [1, 2] : [];
  const arrs = [PZ_A, BAD_A];
  const res = [[injective, 'inj'], [surjective, 'sur'], [inRange, 'range']] as const;
  const blink = (k: string, d = 16) => S.on(k, d) && S.f < S.at(k, d + 60) ? (Math.floor((S.f - S.at(k, d)) / 8) % 2 === 0) : false;
  return (
    <>
      <H color={C.teal}>Three predicates</H>
      <Code code={PREDS} size={24} hl={hl} hlColor={C.teal} w={1720} style={{position: 'absolute', left: 100, top: 250}} />
      {arrs.map((a, c) => (
        <div key={c} style={{position: 'absolute', left: SC[c] - 160, top: 560, opacity: S.lin('inj', 10)}}>
          <Cells x={0} y={0} vals={a} size={66} gap={18} c={C.violet} idx={false} s={34}
            cellStyle={i => (c === 1 && a[i] === 0 && blink('inj') ? {borderColor: W.invalid, background: rgba(W.invalid, 0.35)} : undefined)} />
        </div>
      ))}
      {S.on('sur') ? arrs.map((a, c) => (
        <div key={'v' + c} style={{position: 'absolute', left: SC[c] - 160, top: 646, display: 'flex', gap: 18, opacity: S.lin('sur', 10)}}>
          {[0, 1, 2, 3].map(v => {
            const hit = a.includes(v);
            return <div key={v} style={{width: 66, height: 40, borderRadius: 8, boxSizing: 'border-box', textAlign: 'center', fontFamily: MONO, fontSize: 26, lineHeight: '36px',
              color: hit ? C.dim : W.invalid, border: `2px ${hit ? 'solid' : 'dashed'} ${hit ? C.line : W.invalid}`, background: !hit && blink('sur') ? rgba(W.invalid, 0.3) : undefined}}>{hit ? v : '_'}</div>;
          })}
        </div>
      )) : null}
      <Lbl at="sur" d={4} x={520} y={650} w={180} s={24} c={C.dim}>values hit</Lbl>
      {res.map(([fn, k], r) => (
        <React.Fragment key={k}>
          <Lbl at={k} x={160} y={720 + r * 86} w={400} s={34} c={C.text} wt={700}>{['injective', 'surjective', 'range'][r]}</Lbl>
          {arrs.map((a, c) => S.on(k, 8 + c * 8) ? (
            <div key={c} style={{position: 'absolute', left: SC[c] - 30, top: 716 + r * 86, opacity: S.lin(k, 8, 8 + c * 8), transform: `scale(${0.6 + 0.4 * S.ease(k, 10, 8 + c * 8)})`}}><Mark ok={fn(a)} s={54} /></div>
          ) : null)}
        </React.Fragment>
      ))}
      <Illus x={100} y={566} at="inj" />
    </>
  );
};

// ---------------------------------------------------------------- S0305 A lemma, not an axiom
const AX_CARD = `axiom injective_surjective:
  forall a: array int, n: int.
    injective a n -> range a n -> surjective a n`;
const LE_CARD = `lemma injective_surjective:
  forall a: array int, n: int.
    injective a n -> range a n -> surjective a n`;
export const S0305: React.FC = () => {
  const S = useS();
  const sink = S.ease('trust', 24), lift = S.ease('goal', 24);
  return (
    <>
      <H color={C.teal}>A lemma, not an axiom</H>
      <Lbl at={0} d={10} x={100} y={262} w={1720} s={30} c={C.dim} center>injective and in range ⇒ surjective: n positions, n values, none used twice</Lbl>
      <Fx x={80} y={320} w={880} h={250} effects={[shadowsHighlights({shadows: -1 * sink, highlights: -1 * sink}), shadowsHighlights({shadows: -1 * sink, highlights: -0.6 * sink})]}>
        <div style={{width: 880, height: 250, borderRadius: 24, background: 'linear-gradient(160deg, #1c2448, #0f1430)', padding: 20, boxSizing: 'border-box'}}>
          <Code code={AX_CARD} size={26} tag="illustration" w={840} style={{height: 210, background: '#151b38'}} />
        </div>
      </Fx>
      <Fx x={960} y={320} w={880} h={250} effects={[shadowsHighlights({shadows: 1 * lift, highlights: 0.4 * lift}), shadowsHighlights({shadows: 1 * lift, highlights: 0})]}>
        <div style={{width: 880, height: 250, borderRadius: 24, background: 'linear-gradient(160deg, #1c2448, #0f1430)', padding: 20, boxSizing: 'border-box'}}>
          <Code code={LE_CARD} size={26} tag="as in the source" w={840} style={{height: 210, background: '#151b38', borderColor: lift > 0 ? W.proved : W.codeEdge}} />
        </div>
      </Fx>
      <In at="trust" d={10} x={100} y={580} w={840}>
        <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
          <span style={{padding: '6px 16px', borderRadius: 999, border: `2px solid ${C.dim}`, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>axiom: trusted, never checked</span>
        </div>
      </In>
      <In at="goal" d={8} x={980} y={580} w={840}>
        <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
          <GoalChip name="injective_surjective" status={S.on('induction', 20) ? 'proved' : 'pending'} size={30} word={!S.on('induction', 20)} />
          {S.on('induction', 20) ? null : <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>first, a goal to prove</span>}
        </div>
      </In>
      <Svg><Arrow at="fact" x1={1240} y1={650} x2={1240} y2={760} color={W.proved} w={5} /></Svg>
      <In at="fact" d={10} x={1060} y={780} w={760}>
        <div style={{position: 'relative', height: 150}}>
          {[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: k * 18, top: k * 16, width: 420, height: 90, borderRadius: 14, background: C.panel2, border: `2px solid ${C.line}`}} />)}
          <div style={{position: 'absolute', left: 50, top: 52, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>later goals use it</div>
        </div>
      </In>
      <In at="induction" x={1420} y={680} w={420}>
        <div style={{padding: '10px 16px', borderRadius: 12, border: `2px dashed ${C.violet}`, fontFamily: FONT, fontSize: 26, color: C.text, lineHeight: 1.3}}>by induction, in an interactive prover: Coq (now Rocq)</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0306 The function
const HEAD = `module InvertingAnInjection
  use int.Int
  use array.Array
  (* injective, surjective, range, and the lemma, as above *)`;
const FN = `  let inverting (a: array int) (b: array int) (n: int)
    requires { n = length a = length b }
    requires { injective a n /\\ range a n }
    ensures  { injective b n }
  = for i = 0 to n - 1 do
      invariant { forall j. 0 <= j < i -> b[a[j]] = j }
      b[a[i]] <- i
    done
end`;
const HKX = (k: number) => 1200 + k * 160;
export const S0306: React.FC = () => {
  const S = useS();
  const t0 = S.at('sofar') + 10, L = (S.at('auto') - t0) / 4.2;
  const rnd = (j: number) => S.ease(t0 + j * L, 16);
  const hl = S.on('sofar') ? [5, 6, 7] : S.on('chain') ? [2, 3] : [];
  const ch = S.lin('chain', 10) * (1 - S.lin('chain', 12, 80));
  const rows = PZ_A.map((v, j) => `${j} → b[${v}] = ${j}`);
  const nIn = PZ_A.filter((_, j) => S.f >= t0 + j * L).length;
  return (
    <>
      <H color={C.teal}>The function</H>
      <Code code={HEAD} size={24} tag="shortened" w={960} style={{position: 'absolute', left: 100, top: 240}} />
      <Code code={FN} size={24} hl={hl} hlColor={C.teal} w={960} style={{position: 'absolute', left: 100, top: 470}} />
      {ch > 0 ? (
        <div style={{position: 'absolute', left: 1120, top: 500, width: 700, opacity: ch, display: 'flex', gap: 16, alignItems: 'center', fontFamily: MONO, fontSize: 28, color: C.text}}>
          <span style={{padding: '6px 12px', border: `2px solid ${C.teal}`, borderRadius: 10}}>n = length a</span>
          <span style={{fontFamily: FONT, color: C.dim}}>and</span>
          <span style={{padding: '6px 12px', border: `2px solid ${C.teal}`, borderRadius: 10}}>length a = length b</span>
        </div>
      ) : null}
      {/* the key board */}
      {S.on('sofar') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('sofar', 12)}}>
          <div style={{position: 'absolute', left: 1140, top: 270, width: 660, height: 14, borderRadius: 7, background: C.slate}} />
          {[0, 1, 2, 3].map(k => (
            <React.Fragment key={k}>
              <div style={{position: 'absolute', left: HKX(k) + 26, top: 284, width: 8, height: 26, background: C.slate}} />
              <div style={{position: 'absolute', left: HKX(k) - 20, top: 236, width: 100, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>{`b[${k}]`}</div>
            </React.Fragment>
          ))}
          {PZ_A.map((v, j) => {
            const p = rnd(j);
            if (p <= 0) return null;
            const sw = 8 * Math.sin((S.f - (t0 + j * L)) / 4) * Math.exp(-(S.f - (t0 + j * L)) / 18);
            return (
              <div key={j} style={{position: 'absolute', left: HKX(v) - 10, top: 306, width: 80, height: 96, opacity: p, transform: `translateY(${(1 - p) * -60}px) rotate(${sw}deg)`, transformOrigin: '50% 0'}}>
                <div style={{width: 18, height: 18, margin: '0 auto', borderRadius: '50%', border: `4px solid ${C.gold}`}} />
                <div style={{height: 64, borderRadius: 10, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 36, fontWeight: 700, textAlign: 'center', lineHeight: '64px'}}>{j}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 1200, top: 450, width: 600, padding: '12px 0', borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`, height: 4 * 52 + 24, boxSizing: 'border-box'}}>
            {rows.map((r, j) => <div key={j} style={{height: 52, paddingLeft: 30, fontFamily: MONO, fontSize: 30, color: C.text, opacity: rnd(j)}}>{r}</div>)}
          </div>
          {nIn > 0 ? (
            <div style={{position: 'absolute', left: 1160, top: 462, width: 24, height: nIn * 52, borderLeft: `4px solid ${W.proved}`, borderTop: `4px solid ${W.proved}`, borderBottom: `4px solid ${W.proved}`, borderRadius: '10px 0 0 10px'}} />
          ) : null}
          {nIn > 0 ? <div style={{position: 'absolute', left: 1060, top: 462 + nIn * 26 - 18, width: 90, textAlign: 'right', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: W.proved}}>j &lt; i</div> : null}
          <Illus x={1660} y={694} />
        </div>
      ) : null}
      <Lbl at="sofar" d={4} x={1200} y={730} w={600} s={24} c={C.dim}>{`a = [${PZ_A.join(', ')}]: key j hangs on hook a[j]`}</Lbl>
      <Illus x={100} y={858} at="auto" />
      {S.on('auto') ? (
        <div style={{position: 'absolute', left: 100, top: 900, width: 1720, display: 'flex', gap: 18, flexWrap: 'wrap'}}>
          {['index in bounds', 'invariant holds at the start', 'invariant kept', 'postcondition'].map((n, k) => (
            <div key={n} style={{opacity: S.lin('auto', 8, k * 6)}}><GoalChip name={n} status="proved" from="pending" at={S.at('auto', 8 + k * 6)} size={26} /></div>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0307 What the contract says
const CONTRACT5 = `let inverting (a: array int) (b: array int) (n: int)
  requires { n = length a = length b }
  requires { injective a n /\\ range a n }
  ensures  { injective b n }
  ensures  { forall i. 0 <= i < n -> b[a[i]] = i }`;
const KG = codeGeo(100, 260, 28);
export const S0307: React.FC = () => {
  const S = useS();
  const more = S.ease('more', 16);
  const row = (y: number, label: React.ReactNode, ok: boolean, o: number, tag: string, tagC: string) => (
    <div style={{position: 'absolute', left: 100, top: y, width: 1000, height: 92, borderRadius: 16, border: `2px ${o < 0.9 ? 'dashed' : 'solid'} ${rgba(C.slate, 0.6)}`, background: rgba(C.panel2, 0.8 * o),
      display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', boxSizing: 'border-box', opacity: Math.max(o, 0.45)}}>
      <div style={{width: 54}}>{ok ? <Mark ok s={50} /> : <div style={{width: 50, height: 50, borderRadius: '50%', border: `3px dashed ${C.dim}`}} />}</div>
      <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, flex: 1}}>{label}</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: tagC}}>{tag}</div>
    </div>
  );
  return (
    <>
      <H color={C.teal}>What the contract says</H>
      <Code code={CONTRACT5} size={28} show={S.on('more') ? 0.8 + 0.2 * more : 0.8} hl={S.on('more') ? [5] : [4]} hlColor={S.on('more') ? C.gold : C.teal} w={1000} style={{position: 'absolute', left: 100, top: 260}} />
      {S.on('more') ? <Illus x={1130} y={KG.lineY(5) + 4} at="more" /> : null}
      {row(620, 'b is injective', true, 1, 'stated', W.proved)}
      {S.on('task') ? <div style={{opacity: S.lin('task', 12)}}>{row(740, 'b[a[i]] = i', S.on('more', 10), 0.45 + 0.55 * more, S.on('more') ? 'stated' : 'implied by the invariant, not stated', S.on('more') ? W.proved : C.dim)}</div> : null}
      <Cells x={1200} y={632} vals={PZ_B.map((v, k) => (S.on('every', k * 10) ? v : ''))} size={68} gap={14} c={C.teal} idx={false} s={34} />
      <Lbl at="every" d={4} x={1200} y={720} w={620} s={24} c={C.dim}>{`a hits every value, so every cell of b is written (a = [${PZ_A.join(', ')}])`}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0308 Why the preconditions matter
const X2 = (k: number) => 760 + k * 220;
export const S0308: React.FC = () => {
  const S = useS();
  const w1 = S.ease(10, 22), w2 = S.ease('same', 22);
  const knock = S.ease('same', 24, 18);
  const cell0 = w2 >= 1 ? '1' : w1 >= 1 ? '0' : '';
  const drop = (from: number, to: number, p: number, v: string) => {
    if (p <= 0 || p >= 1) return null;
    const x = lerp(X2(from) + 75, X2(to) + 75, p), y = lerp(330 + 150, 600, p) - 90 * Math.sin(Math.PI * p);
    return <div style={{position: 'absolute', left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: '50%', background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: '52px'}}>{v}</div>;
  };
  return (
    <>
      <H color={C.teal}>Why the preconditions matter</H>
      <Cells x={X2(0)} y={330} vals={[0, 0]} size={150} gap={70} c={C.violet} label="a" s={66} />
      <Cells x={X2(0)} y={600} vals={[cell0, S.on('never') ? '?' : '']} size={150} gap={70} c={C.teal} label="b" s={66}
        cellStyle={i => (i === 1 && S.on('never') ? {borderStyle: 'dashed', color: C.dim} : i === 0 && S.on('same', 22) ? {borderColor: W.invalid, background: rgba(W.invalid, 0.15)} : undefined)} />
      {drop(0, 0, w1, '0')}
      {drop(1, 0, w2, '1')}
      {S.on('same', 18) && knock < 1 ? (
        <div style={{position: 'absolute', left: X2(0) + 75 - 26 - 240 * knock, top: 600 + 49 - 26 + 200 * knock * knock - 120 * knock, opacity: 1 - knock, transform: `rotate(${-200 * knock}deg)`,
          width: 52, height: 52, borderRadius: '50%', background: C.slate, color: C.bg, fontFamily: MONO, fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: '52px'}}>0</div>
      ) : null}
      <Lbl at={10} d={24} x={X2(0) - 380} y={500} w={340} s={26} c={C.dim}>i = 0: b[a[0]] ← 0</Lbl>
      <Lbl at="same" d={24} x={X2(1) + 200} y={500} w={360} s={26} c={C.dim}>i = 1: b[a[1]] ← 1</Lbl>
      <In at="breaks" x={100} y={820} w={1720}>
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 32, color: C.text}}>
          invariant for j = 0: <span style={{fontFamily: MONO}}>b[a[0]] = b[0] = 1</span>, not 0 <span style={{color: W.invalid, fontWeight: 800}}>✗</span>
        </div>
      </In>
      <Lbl at="never" d={6} x={X2(1) - 20} y={770} w={300} s={26} c={C.dim} center>never written</Lbl>
      <In at={0} x={100} y={900} w={720}>
        <Code code={'b[a[i]] <- i'} size={30} />
      </In>
      <Lbl at="never" d={20} x={860} y={918} w={960} s={24} c={C.dim}>checked: with a = [0, 0] the invariant breaks and b[1] stays unwritten</Lbl>
    </>
  );
};
