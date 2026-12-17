// Scenes for section 2: Less to write (S2-1 … S2-5)
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {LeanCard, Info, Nope} from '../lean';
import {Fx, Illus} from '../fx';
import {Glyphs, Bed, G, Cap, Lit, L, Mark, txt, lerp, clamp01, bump, useE} from '../motifs';

// ================================================================ S2-1 Leave the type argument out
export const F10: React.FC = () => {
  const S = useS();
  const e = useE();
  const BX = 100, BY = 360, s = 44, cw = s * 0.6, lh = s * 1.45, PX = BX + 30, PY = BY + 20;
  const lift = e('9.92s', 16);
  const close = e('9.92s', 16, 8);
  const reopen = e('16.68s', 18);
  const sh = -11 * close + 7 * reopen;
  const aGlow = S.on('11.44s') ? S.lin('11.44s', 8) * (1 - e('s2', 8, 20) * 0.4) : 0;
  const q = e('12.92s', 10) * (1 - e('18.96s', 10));
  const g: G[] = [
    {t: 'def length', a: [0, 0]},
    {t: '{α : Type}', a: [0, 11], dy: -110 * lift, o: 1 - lift, glow: S.on('5.84s') ? S.lin('5.84s', 8) : 0, gc: C.teal},
    {t: '(xs : List', a: [0, 22 + sh]},
    {t: 'α', a: [0, 33 + sh], glow: aGlow, gc: C.teal},
    {t: ') : Nat :=', a: [0, 34 + sh]},
    {t: '  match xs with', a: [1, 0]},
    {t: '  | [] => 0', a: [2, 0]},
    {t: '  | y :: ys => Nat.succ (length ys)', a: [3, 0]},
  ];
  const ghostX = PX + 11 * cw - 4;
  const aX = PX + (33 + sh) * cw;
  return (
    <>
      <H color={C.teal} at="0.30s">Leave the type argument out</H>
      <In at="3.68s" x={0} y={0} from="up">
        <Bed x={BX} y={BY} w={1240} h={4 * lh + 40} />
        <Glyphs x={PX} y={PY} s={s} g={g} />
      </In>
      <In at="8.24s" x={PX + 11 * cw} y={BY - 64} w={300} from="up" out="9.92s"><span style={{padding: '4px 14px', borderRadius: 8, background: rgba(C.teal, 0.18), border: `2px solid ${C.teal}`, ...txt(30, 700, C.teal)}}>implicit</span></In>
      {q > 0 ? <div style={{position: 'absolute', left: aX - 6, top: PY - 60 - 10 * (1 - q), width: cw + 12, textAlign: 'center', opacity: q, ...txt(52, 800, C.slate, true)}}>?</div> : null}
      {reopen > 0 ? (
        <div style={{position: 'absolute', left: ghostX, top: PY + 8, width: 6.6 * cw, height: lh - 16, opacity: reopen, borderRadius: 10, border: `3px dashed ${C.teal}`, background: rgba(C.teal, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${(1 - reopen) * -60}px)`}}>
          <span style={txt(25, 700, C.teal, true)}>{'{α : Type}'}</span>
        </div>
      ) : null}
      {reopen > 0 ? <div style={{position: 'absolute', left: ghostX - 20, top: BY - 58, opacity: reopen, ...txt(30, 700, C.teal)}}>added by Lean</div> : null}
      <In at="s1" x={BX} y={BY + 4 * lh + 80} w={1500} from="fade" out="s2"><div style={txt(36, 600, C.dim)}>you don't have to declare <span style={{fontFamily: MONO, color: C.teal}}>α</span>: just use it</div></In>
      <In at="16.68s" x={BX} y={BY + 4 * lh + 80} w={1500} from="fade"><div style={txt(36, 600, C.dim)}>a name Lean doesn't know, in a type ⇒ an implicit argument, added automatically</div></In>
      <In at="24.00s" x={1380} y={BY + 10} w={440} from="fade"><div style={{...txt(32, 700, C.slate), whiteSpace: 'normal'}}>10 characters you didn't write</div></In>
    </>
  );
};

// ================================================================ S2-2 Match arms, straight after the type
export const F11: React.FC = () => {
  const S = useS();
  const e = useE();
  const BX = 100, BY = 290, s = 44, cw = s * 0.6, lh = s * 1.45, PX = BX + 30, PY = BY + 20;
  const mv = e('8.88s', 20);
  const arrow = e('13.76s', 12);
  const slide = e('16.24s', 14);
  const fall = e('18.08s', 16);
  const phase2 = e('s3', 14, -4);
  const thr = e('3.44s', 18) * (1 - 0.7 * e('7.92s', 12)) * (1 - mv);
  const pulse = S.on('5.28s') ? bump(S.lin('5.28s', 18)) : 0;
  const xsDim = 1 - 0.6 * e('7.92s', 12);
  const g: G[] = [
    {t: 'def length', a: [0, 0]},
    {t: '(', a: [0, 11], o: 1 - mv},
    {t: 'xs', a: [0, 12], o: xsDim * (1 - mv)},
    {t: ':', a: [0, 15], o: 1 - mv},
    {t: 'List α', a: [0, 17], b: [0, 13], p: mv},
    {t: ')', a: [0, 23], o: 1 - mv},
    {t: ':', a: [0, 25], b: [0, 11], p: mv},
    {t: '→', a: [0, 20], o: arrow},
    {t: 'Nat', a: [0, 27], b: [0, 22], p: mv},
    {t: ':=', a: [0, 31], b: [0, 26], p: mv, dy: 140 * fall, o: 1 - fall},
    {t: 'match', a: [1, 2], dy: 140 * fall, o: 1 - fall},
    {t: 'xs', a: [1, 8], dy: 140 * fall, o: xsDim * (1 - fall)},
    {t: 'with', a: [1, 11], dy: 140 * fall, o: 1 - fall},
    {t: '| [] => 0', a: [2, 2], b: [1, 2], p: fall, dy: -10 * slide * (1 - fall)},
    {t: '| y :: ys => Nat.succ (length ys)', a: [3, 2], b: [2, 2], p: fall, dy: -10 * slide * (1 - fall)},
  ];
  const x1 = PX + 12.9 * cw, y1 = PY + lh * 0.92, x2 = PX + 8.9 * cw, y2 = PY + lh * 1.08;
  const V1 = ['def length {α : Type} (xs : List α) : Nat :=', '  match xs with', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)'];
  const V2 = ['def length (xs : List α) : Nat :=', '  match xs with', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)'];
  const V3 = ['def length : List α → Nat', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)'];
  const cs = 28, lhc = cs * 1.45;
  const lock = e('20.88s', 14);
  const blocks = [{y: 250, w: 800, L: V1}, {y: 470, w: 800, L: V2}, {y: 690, w: 800, L: V3}];
  return (
    <>
      <H color={C.teal} at="0.30s">Match arms, straight after the type</H>
      {phase2 < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: (S.on('0.72s') ? S.lin('0.72s', 10) : 0) * (1 - phase2)}}>
          <Bed x={BX} y={BY} w={1100} h={lerp(4, 3, fall) * lh + 40} />
          <Glyphs x={PX} y={PY} s={s} g={g} />
          {thr > 0 ? (
            <Svg>
              <path d={`M${x1},${y1} C${x1},${y1 + 40} ${x2},${y2 - 30} ${x2},${y2}`} fill="none" stroke={C.gold} strokeWidth={4 + 4 * pulse} opacity={thr} strokeDasharray="300" strokeDashoffset={300 * (1 - e('3.44s', 18))} />
            </Svg>
          ) : null}
          <In at="3.44s" x={1260} y={BY + 20} w={560} from="fade" out="s1"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}><span style={{fontFamily: MONO, color: C.text}}>xs</span> is used only once: it's handed straight to <span style={{fontFamily: MONO, color: C.violet}}>match</span></div></In>
          <In at="7.92s" x={1260} y={BY + 20} w={560} from="fade" out="s2"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}>so you can skip naming it</div></In>
          <In at="13.76s" x={1260} y={BY + 20} w={560} from="fade"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}>the type reads <span style={{fontFamily: MONO, color: C.teal}}>List α → Nat</span>; the arms replace <span style={{fontFamily: MONO, color: C.text}}>:=</span></div></In>
        </div>
      ) : null}
      {/* three formes locked up with quoins */}
      {blocks.map((b, i) => (
        <React.Fragment key={i}>
          <LeanCard x={100} y={b.y} w={b.w} s={cs} at="19.76s" d={i * 4} lines={b.L} border={i === 2 ? C.green : C.line}
            hl={i === 2 ? [{at: '25.20s', a: 2, b: 2, c: C.gold}, {at: '28.24s', a: 3, b: 3, c: C.gold}] : []} />
          {S.on('19.76s', i * 4) ? (
            <Svg>
              {[0.3, 0.7].map((f, j) => {
                const hh = b.L.length * lhc + cs + 4;
                const cx = 100 + b.w + 34, cy = b.y + hh * f;
                return <g key={j} transform={`translate(${cx},${cy}) rotate(${90 + (1 - lock) * (j ? 35 : -35)})`} opacity={S.lin('19.76s', 8, i * 4)}>
                  <polygon points="-30,0 30,-9 30,9" fill={C.orange} opacity={0.85} />
                  <polygon points="30,0 -30,-9 -30,9" fill={C.orange} opacity={0.5} />
                </g>;
              })}
            </Svg>
          ) : null}
        </React.Fragment>
      ))}
      {lock > 0 ? (
        <Svg>
          <path d={`M980,250 h18 V${690 + 3 * lhc + cs + 4} h-18`} fill="none" stroke={C.blue} strokeWidth={4} opacity={lock} />
          <text x={1030} y={420} fontFamily={MONO} fontWeight={700} fontSize={48} fill={C.blue} opacity={lock}>length</text>
        </Svg>
      ) : null}
      {S.on('19.76s') ? <Illus x={1030} y={290} at="20.88s" t="quoins: illustration" /> : null}
      <In at="20.88s" x={1030} y={470} w={800} from="fade"><div style={txt(42, 700, C.text)}>three versions, one function</div></In>
      <In at="25.20s" x={1030} y={720} w={800} from="fade"><div style={txt(34, 600, C.dim)}><span style={{fontFamily: MONO, color: C.text}}>[]</span> : an empty list</div></In>
      <In at="28.24s" x={1030} y={780} w={800} from="fade"><div style={txt(34, 600, C.dim)}><span style={{fontFamily: MONO, color: C.text}}>y :: ys</span> : an entry followed by the rest</div></In>
    </>
  );
};

// ================================================================ S2-3 More than one argument
export const F12: React.FC = () => {
  const S = useS();
  const e = useE();
  const CX = 100, CY = 250, cs = 32, lh = cs * 1.45, cw = cs * 0.6;
  const rowY = (card: number, n: number) => card + 2 + cs * 0.5 + (n - 1) * lh;
  const commas = [12, 5, 14];
  const notes = [{t: 'zero, any list: the list', at: '11.20s'}, {t: 'anything, empty: empty', at: '14.80s'}, {t: 'one more: drop one fewer', at: '18.00s'}];
  // brass rule for drop 2 [1, 2, 3, 4]
  const steps1 = [{k: '22.88s', row: 4, a: '2, [1, 2, 3, 4]'}, {k: '24.56s', row: 4, a: '1, [2, 3, 4]'}, {k: '25.04s', row: 2, a: '0, [3, 4]'}];
  const cur1 = steps1.reduce((a, s, i) => (S.on(s.k) ? i : a), -1);
  const r1y = cur1 < 0 ? rowY(CY, 4) : lerp(cur1 > 0 ? rowY(CY, steps1[cur1 - 1].row) : rowY(CY, 4), rowY(CY, steps1[cur1].row), e(steps1[cur1].k, 10));
  const ruleO1 = (S.on('22.88s') ? S.lin('22.88s', 8) : 0) * (1 - e('s2', 10));
  // fromOption
  const FY = 560;
  const steps2 = [{k: '41.12s', row: 3}, {k: '43.60s', row: 2}];
  const cur2 = steps2.reduce((a, s, i) => (S.on(s.k) ? i : a), -1);
  const r2y = cur2 < 0 ? rowY(FY, 3) : lerp(cur2 > 0 ? rowY(FY, 3) : rowY(FY, 3), rowY(FY, steps2[cur2].row), e(steps2[cur2].k, 10));
  const ruleO2 = S.on('41.12s') ? S.lin('41.12s', 8) : 0;
  const brass = (y: number, o: number, x: number, w: number) => <div style={{position: 'absolute', left: x, top: y + 2, width: w, height: lh - 4, borderRadius: 8, border: `3px solid #c9a96a`, background: rgba('#c9a96a', 0.14), boxShadow: `0 0 16px ${rgba('#c9a96a', 0.5)}`, opacity: o}} />;
  return (
    <>
      <H color={C.teal} at="0.30s">More than one argument</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.55 * e('s2', 10)}}>
        <LeanCard x={CX} y={CY} w={780} s={cs} at="4.32s" lines={['def drop : Nat → List α → List α', '  | Nat.zero, xs => xs', '  | _, [] => []', '  | Nat.succ n, x :: xs => drop n xs']} />
      </div>
      {S.on('4.32s', 8) ? (
        <Svg>
          {commas.map((c, i) => {
            const x = CX + 2 + cs * 0.8 + (c + 1.5) * cw, y = rowY(CY, i + 2);
            return <line key={i} x1={x} y1={y + 4} x2={x} y2={y + lh - 4} stroke={rgba(C.slate, 0.8 * (1 - 0.6 * e('s2', 10)))} strokeWidth={2.5} opacity={S.lin('4.32s', 10, 8)} />;
          })}
          {[2, 3].map(n => <line key={n} x1={CX + 20} x2={CX + 760} y1={rowY(CY, n + 1)} y2={rowY(CY, n + 1)} stroke={rgba(C.slate, 0.35 * (1 - 0.6 * e('s2', 10)))} strokeWidth={1.5} opacity={S.lin('4.32s', 10, 8)} />)}
        </Svg>
      ) : null}
      {notes.map((n, i) => <In key={i} at={n.at} x={CX + 810} y={rowY(CY, i + 2) + 4} w={460} from="left" dim="s2"><div style={txt(28, 600, C.dim)}>{n.t}</div></In>)}
      {ruleO1 > 0 ? brass(r1y, ruleO1, CX + 6, 1240) : null}
      {cur1 >= 0 && ruleO1 > 0 ? <div style={{position: 'absolute', left: CX + 1270, top: r1y + 6, opacity: ruleO1, ...txt(30, 700, '#e3c27f', true)}}>{steps1[cur1].a}</div> : null}
      <LeanCard x={CX} y={CY + 230} w={620} s={cs} at="s1" out="s2" lines={['#eval drop 2 [1, 2, 3, 4]']} />
      <Info x={CX + 660} y={CY + 216} w={300} s={cs} at="26.32s" out="s2" lines={['[3, 4]']} />
      {S.on('s1') ? <Illus x={CX + 1000} y={CY + 236} at="s1" t="brass rule: illustration" /> : null}
      {/* fromOption */}
      <LeanCard x={CX} y={FY} w={900} s={cs} at="29.92s" lines={['def fromOption (default : α) : Option α → α', '  | none => default', '  | some x => x']} />
      <In at="31.60s" x={0} y={0} from="fade">
        <Svg>
          {[{a: 15, b: 28, t: 'named', c: C.gold}, {a: 31, b: 43, t: 'matched', c: C.violet}].map((q, i) => {
            const x0 = CX + 2 + cs * 0.8 + q.a * cw, x1 = CX + 2 + cs * 0.8 + q.b * cw;
            return <g key={i}><path d={`M${x0},${FY - 6} v-14 H${x1} v14`} fill="none" stroke={q.c} strokeWidth={3} /><text x={(x0 + x1) / 2} y={FY - 30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={q.c}>{q.t}</text></g>;
          })}
        </Svg>
      </In>
      <In at="38.88s" x={CX + 940} y={FY + 14} w={400} from="left"><L t="= Option.getD" s={36} c={C.blue} style={{color: C.blue}} /></In>
      {ruleO2 > 0 ? brass(r2y, ruleO2, CX + 6, 880) : null}
      <LeanCard x={CX} y={FY + 200} w={640} s={30} at="41.12s" lines={['#eval (some "salmonberry").getD ""', {t: '#eval none.getD ""', at: '43.60s'}]} />
      <Info x={CX + 680} y={FY + 190} w={420} s={30} at="41.12s" lines={['"salmonberry"', {t: '""', at: '44.64s'}]} />
    </>
  );
};

// ================================================================ S2-4 What Lean can work out
export const F13: React.FC = () => {
  const S = useS();
  const e = useE();
  const fade = e('29.70s', 16);
  const lift = e('30.28s', 20);
  // white balance: warm (Nat) → cool (Int) → warm, inside 31.20–35.40 s
  const fx0 = S.at('31.20s'), fx1 = S.at('34.48s', 28);
  const fxOn = S.f >= fx0 && S.f <= fx1;
  const warmIn = clamp01((S.f - fx0) / 8);
  const toCool = clamp01((S.f - fx0 - 8) / 52);
  const toWarm = clamp01((S.f - S.at('34.48s')) / 14);
  const off = clamp01((S.f - S.at('34.48s', 16)) / 12);
  const temp = Math.max(-1, Math.min(1, (lerp(lerp(0, 0.8, warmIn), -0.85, toCool) * (1 - toWarm) + 0.8 * toWarm) * (1 - off)));
  const tagInt = S.on('31.20s', 34) && !S.on('34.48s', 8);
  const rows = [
    {y: 270, lab: 'literals: usually fine', c: C.green, at: 's1'},
    {y: 430, lab: 'return types: often fine', c: C.green, at: 's2'},
    {y: 590, lab: 'parameters: usually needed', c: C.red, at: 's3'},
  ];
  const CX = 600, cs = 32;
  return (
    <>
      <H color={C.teal} at="0.30s">What Lean can work out</H>
      <In at="0.30s" x={100} y={300} w={1600} from="fade" out="s1"><div style={txt(40, 600, C.dim)}>Lean can often work types out, on <span style={{fontFamily: MONO, color: C.violet}}>def</span> and on <span style={{fontFamily: MONO, color: C.violet}}>let</span> alike</div></In>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - fade, transform: `translateY(${-30 * fade}px)`}}>
        {rows.map((r, i) => <In key={i} at={r.at} x={100} y={r.y + 14} w={470} from="left"><div style={{...txt(32, 700, r.c), whiteSpace: 'normal'}}>{r.lab}</div></In>)}
        <LeanCard x={CX} y={270} w={360} s={cs} at="10.56s" lines={['#check 14']} />
        <Info x={CX + 400} y={262} w={320} s={cs} at="12.56s" lines={['14 : Nat']} />
        {S.on('12.56s') && lift < 0.05 ? <div style={{position: 'absolute', left: CX + 135, top: 336, opacity: S.lin('12.56s', 10), padding: '2px 10px', borderRadius: 8, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12), ...txt(26, 700, C.teal, true)}}>: Nat</div> : null}
        <LeanCard x={CX} y={430} w={520} s={cs} at="15.68s" lines={['def id (x : α) := x']} />
        <In at="18.80s" x={CX + 550} y={432} w={700} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mark s={52} /><span style={txt(30, 600, C.dim)}>Lean finds the return type <span style={{fontFamily: MONO, color: C.teal}}>α</span></span></div></In>
        <In at="23.36s" x={0} y={0} from="up">
          <Bed x={CX} y={590} w={440} h={cs * 1.45 + 34} />
          <Glyphs x={CX + 26} y={607} s={cs} g={[{t: 'def id x', a: [0, 0]}, {t: ':= x', a: [0, 9 + 3 * e('23.36s', 12, 8)]}]} />
          <div style={{position: 'absolute', left: CX + 26 + 8.6 * cs * 0.6, top: 613, width: cs * 0.6 * 2.4 * e('23.36s', 12, 8), height: cs * 1.45 - 12, borderRadius: 6, border: `2.5px dashed ${C.red}`}} />
        </In>
        <Nope x={CX} y={690} w={760} s={28} at="25.52s" msg={['Failed to infer type of binder `x`']} />
      </div>
      {/* the same 14 under two lights */}
      {lift > 0 ? (
        <Fx x={360} y={330} w={560} h={460} effects={fxOn ? [whiteBalance({temperature: temp, tint: 0})] : []} style={{opacity: lift}}>
          <div style={{position: 'absolute', left: 30, top: 30, width: 500, height: 400, borderRadius: 30, background: 'radial-gradient(circle at 50% 42%, #fbf8f1 0%, #ddd8cc 55%, #a9a497 100%)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', ...txt(170, 700, '#1b1d22', true)}}>14</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center'}}>
              <span style={{padding: '6px 20px', borderRadius: 10, border: '3px solid #1f6f66', background: 'rgba(31,111,102,0.15)', ...txt(44, 700, '#1f6f66', true)}}>{tagInt ? ': Int' : ': Nat'}</span>
            </div>
          </div>
        </Fx>
      ) : null}
      {lift > 0 ? <Illus x={390} y={810} at="30.28s" t="lighting: illustration" /> : null}
      <LeanCard x={1040} y={420} w={520} s={36} at="31.20s" lines={['#check (14 : Int)']} />
      <Info x={1040} y={540} w={360} s={36} at="31.20s" d={20} lines={['14 : Int']} />
      <Cap at="s4" d={6} y={880} c={C.gold} s={36} out="29.70s">even when Lean finds a type, it may not be the one you meant</Cap>
      <Cap at="36.20s" y={880} c={C.dim} s={38}>nothing said otherwise</Cap>
    </>
  );
};

// ================================================================ S2-5 Err on the side of annotations
export const F14: React.FC = () => {
  const S = useS();
  const e = useE();
  const reasons = [
    {t: 'they say what you meant', at: 's1'},
    {t: 'errors show up in the right place', at: 's2'},
    {t: 'the type is a spec Lean checks as you write', at: 's3'},
    {t: 'inference is best effort: there may be no single best type', at: 's4'},
  ];
  const move = e('s5', 22);
  const CX = 100, CY = 250, s = 32, cw = s * 0.6, lh = s * 1.45, PX = CX + 28, PY = CY + 18;
  const open = e('34.80s', 12);
  const qO = e('36.32s', 10);
  const fadeCb = e('37.44s', 16);
  const fxOn = S.f >= S.at('34.80s') && S.f <= S.at('37.44s', 16);
  const g: G[] = [
    {t: 'def unzip pairs', a: [0, 0]},
    {t: ':=', a: [0, 16 + 6 * open]},
    {t: '  match pairs with', a: [1, 0]},
    {t: '  | [] => ([], [])', a: [2, 0]},
    {t: '  | (x, y) :: xys =>', a: [3, 0]},
    {t: '    let unzipped', a: [4, 0]},
    {t: ':= unzip xys', a: [4, 17 + 3 * open]},
    {t: '    (x :: unzipped.fst, y :: unzipped.snd)', a: [5, 0]},
  ];
  const holes = [{c: 16, l: 0}, {c: 19, l: 0}, {c: 17, l: 4}].map(h => ({x: PX + h.c * cw, y: PY + h.l * lh + 6, w: 2.2 * cw, h: lh - 12}));
  return (
    <>
      <H color={C.teal} at="0.30s">Err on the side of annotations</H>
      <In at="0.30s" x={100} y={250} w={1600} from="fade" out="s1"><div style={txt(40, 600, C.dim)}>too many type annotations, not too few</div></In>
      {/* the four reasons, then slid up and dimmed into the right column */}
      <div style={{position: 'absolute', left: lerp(100, 1180, move), top: lerp(250, 250, move), transformOrigin: '0 0', transform: `scale(${lerp(1, 0.52, move)})`, opacity: 1 - 0.55 * move}}>
        {reasons.map((r, i) => S.on(r.at) ? (
          <div key={i} style={{position: 'absolute', left: 0, top: i * 140, width: 1300, display: 'flex', alignItems: 'center', gap: 30, opacity: S.lin(r.at, 10), transform: `translateX(${(1 - S.ease(r.at, 14)) * -30}px)`}}>
            <div style={{width: 80, height: 80, borderRadius: 99, background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(42, 800, C.bg), flexShrink: 0}}>{i + 1}</div>
            <div style={{...txt(46, 700, C.text), whiteSpace: 'normal'}}>{r.t}</div>
          </div>
        ) : null)}
      </div>
      {/* the typeless unzip */}
      {S.on('30.96s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('30.96s', 10), transform: `translateY(${(1 - S.ease('30.96s', 14)) * 30}px)`}}>
          <Bed x={CX} y={CY} w={1020} h={6 * lh + 36} />
          <Glyphs x={PX} y={PY} s={s} g={g} />
          {S.on('33.04s') ? <div style={{position: 'absolute', left: PX + 4 * cw - 4, top: PY + 2 * lh + 4, width: 2 * cw + 8, height: lh - 8, borderRadius: 6, border: `3px solid ${C.red}`, background: rgba(C.red, 0.15), opacity: S.lin('33.04s', 8)}} /> : null}
        </div>
      ) : null}
      {/* holes where the types should be: dark sockets, the checkerboard showing through, then a ? */}
      {open > 0 ? holes.map((h, i) => <div key={i} style={{position: 'absolute', left: h.x, top: h.y, width: h.w * open, height: h.h, borderRadius: 6, background: '#0b0c10', border: `2px dashed ${C.slate}`}} />) : null}
      {fxOn && open > 0 ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={[checkerboard({colors: ['#c9ced8', '#6f7686'], cellSize: 7, maskToSourceAlpha: true})]} style={{opacity: 1 - fadeCb}}>
          {holes.map((h, i) => <div key={i} style={{position: 'absolute', left: h.x + 3, top: h.y + 3, width: Math.max(1, h.w * open - 6), height: h.h - 6, background: '#0b0c10', borderRadius: 4}} />)}
        </Fx>
      ) : null}
      {qO > 0 ? holes.map((h, i) => <div key={i} style={{position: 'absolute', left: h.x, top: h.y, width: h.w, height: h.h, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: qO, ...txt(30, 800, C.slate, true), textShadow: '0 0 6px #000'}}>?</div>) : null}
      <Nope x={CX} y={CY + 6 * lh + 60} w={1020} s={25} at="33.04s" msg={['Invalid match expression: This pattern contains metavariables:', '[]']} plain={<span>unknown parts Lean couldn't fill in</span>} plainAt="36.32s" />
      <In at="40.00s" x={1180} y={600} w={640} from="up">
        <div style={{borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), padding: '20px 26px'}}>
          <div style={{...txt(32, 700, C.text), whiteSpace: 'normal'}}>a message says "failed to infer", or shows a metavariable like <span style={{fontFamily: MONO, color: C.slate}}>?m.3</span></div>
          <div style={{...txt(36, 800, C.green), marginTop: 14, opacity: e('43.68s', 10)}}>⇒ add a type annotation</div>
        </div>
      </In>
    </>
  );
};
