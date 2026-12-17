// Scenes for section 4: Kani (S4-1 … S4-4)
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Code, Door, Rail, RAILS, Plate, Trap, Machine, MPlate, DialRing, wedge, Duplicator, Padlock, Pin, Key, Tx, Lb, Draw, Mark, Tag, lerp, clamp01, mix, bump, txt, lineY, codeGeo, brace, STEEL_F} from '../motifs';
import {DOORS, Behind, spanBox} from './s0';
import {OpenLeaf, MiniStack} from './s3';

export const KANI = ['#[kani::proof]', '#[kani::unwind(101)]', 'fn check_sum_to() {', '    let n: u32 = kani::any();', '    kani::assume(n <= 100);', '    let s = sum_to(n);', '    assert!(2 * s as u64 == n as u64 * (n as u64 + 1));', '}'];

// S4-1: two keys laid blade to blade: the same cuts on a C bow and a Rust bow
const CUTS_A = [0.2, 0.9, 0.5, 0.1, 0.7, 0.4], CUTS_B = [0.6, 0.3, 0.8, 0.2, 0.5, 0.9];
export const F16: React.FC = () => {
  const S = useS();
  const CX = 700, CY = 250, CS = 30;
  const type = S.lin('15.0s', 24);
  const any = S.ease('18.2s', 10), asm = S.ease('21.8s', 10), p100 = bump(S.lin('24.7s', 16));
  const ghost = S.ease('26.2s', 16);
  const keys = S.ease('28.5s', 18);
  const bA = spanBox(CX, CY, CS, 3, 17, 11), b100 = spanBox(CX, CY, CS, 4, 22, 3);
  const cardH = codeGeo(CS).pad * 2 + codeGeo(CS).lh * KANI.length;
  const GY = CY + cardH + 30;
  const pairs = [{x: 830, a: 'nondet_uint()', cuts: CUTS_A}, {x: 1340, a: '__CPROVER_assume(…)', cuts: CUTS_B}];
  return (
    <>
      <OpenLeaf x={80} y={230} w={540} h={760} o={S.lin('0.5s', 10)} />
      <Plate x={120} y={270} w={460} at="0.5s" lines={[{at: '0.5s', t: 'CBMC', s: 40}, {at: '0.5s', t: 'model checker', badge: true, c: C.mc, s: 26}]} o={0.6} />
      <Plate x={120} y={460} w={460} at="2.4s" lines={[
        {at: '2.6s', t: 'Kani', s: 60},
        {at: '2.6s', t: 'model checker', badge: true, c: C.mc, s: 28},
        {at: '4.2s', t: 'for Rust', s: 34},
        {at: '6.1s', t: 'started at AWS', s: 34},
        {at: '8.4s', t: 'runs on top of CBMC', s: 34},
        {at: '11.4s', t: 'checks real Rust,', s: 34},
        {at: '11.4s', t: 'unsafe code included', s: 34},
      ]} />
      <Code x={CX} y={CY} w={1120} s={CS} lines={KANI} o={S.lin('15.0s', 6)}
        ln={i => ({show: clamp01(type * 8 - i), hl: i === 4 ? asm : 0, c: i === 4 && asm > 0 ? C.amber : C.text})} />
      {any > 0 ? <div style={{position: 'absolute', left: bA.x, top: bA.y, width: bA.w, height: bA.h, borderRadius: 8, background: rgba(C.blue, 0.22 * any), border: `2.5px solid ${rgba(C.blue, any)}`}} /> : null}
      {p100 > 0 ? <div style={{position: 'absolute', left: b100.x, top: b100.y, width: b100.w, height: b100.h, borderRadius: 8, border: `3px solid ${rgba(C.amber, p100)}`, transform: `scale(${1 + 0.25 * p100})`}} /> : null}
      {/* the ghost twins slide out from behind the Kani lines */}
      {pairs.map((p, i) => ghost > 0 ? (
        <div key={i} style={{position: 'absolute', left: p.x, top: lerp(lineY(CY, CS, 3 + i) - 20, GY, ghost), opacity: ghost * (1 - keys), ...txt(30, 500, C.dim, true)}}>
          <span style={{color: C.blue}}>{i === 0 ? 'kani::any()' : 'kani::assume(…)'}</span>{'  ≈  '}{p.a}
        </div>
      ) : null)}
      <Svg>
        {keys > 0 ? pairs.map((p, i) => (
          <g key={i} opacity={keys}>
            <Key x={p.x + 90} y={GY + 60} len={300} cuts={p.cuts} />
            {S.on('32.4s') ? <Tx x={p.x - 14} y={GY + 72} s={30} c={C.text} mono a="end" o={S.lin('32.4s', 8)}>C</Tx> : null}
            <g transform={`translate(0,${2 * (GY + 60) + 72}) scale(1,-1)`}><Key x={p.x + 90} y={GY + 60} len={300} cuts={p.cuts} /></g>
            {S.on('32.4s') ? <Tx x={p.x - 14} y={GY + 144} s={30} c={C.mc} mono a="end" o={S.lin('32.4s', 8)}>Rust</Tx> : null}
          </g>
        )) : null}
      </Svg>
      <Lb at="32.9s" x={CX} y={GY + 200} w={1120} center s={32} c={C.text} it>same cuts, different bow</Lb>
      <Illus x={1660} y={GY + 250} at="28.5s" />
    </>
  );
};

// S4-2: a new front half on the same back half; checks sprouting on their own
const KR = RAILS.kani;
const FREE = [{c: 's += i;', t: 'arithmetic overflow', k: '26.1s'}, {c: 'v[k]', t: 'index out of bounds', k: '27.2s'}, {c: 'x.unwrap()', t: 'unwrap on None', k: '28.6s'}, {c: 'unsafe { *p }', t: 'undefined behaviour', k: '30.2s'}];
export const F17: React.FC = () => {
  const S = useS();
  const lit = KR.map((_, i) => i === 0 ? S.lin('rust', 8) : i === 1 ? S.ease('3.3s', 10) : i === 2 ? S.ease('8.8s', 10) : i === 3 ? S.ease('11.0s', 10) : i >= 4 ? S.ease('13.7s', 12) : 0);
  const mir = S.ease('8.8s', 16), relet = S.ease('11.0s', 14);
  const n = KR.length, gap = 24, bw = (1720 - gap * (n - 1)) / n;
  const sx = (i: number) => 100 + i * (bw + gap);
  const bracket = S.ease('13.7s', 14);
  const step = S.on('19.8s') ? 3 : S.on('18.8s') ? 2 : S.on('17.7s') ? 1 : S.on('16.6s') ? 0 : -1;
  const panic = S.ease('33.6s', 12);
  const WX = 1180, WY = 300, WW = 620, WH = 340;
  const BB = [{x: 150, y: 300, t: 'bb0'}, {x: 150, y: 450, t: 'bb1'}, {x: 420, y: 450, t: 'bb2'}, {x: 150, y: 600, t: 'bb3'}];
  const GL = ['IF !(i < n) GOTO 2', 'i := i + 1', 's := s + i', 'GOTO 1'];
  return (
    <>
      <Rail stages={KR} lit={lit} c={C.mc} o={S.lin('rust', 10)} />
      <Lb at="3.3s" x={sx(1)} y={200} w={bw} center s={26} c={C.green} wt={700}>types ✓</Lb>
      <Lb at="3.8s" x={sx(1)} y={234} w={bw} center s={26} c={C.green} wt={700}>borrows ✓</Lb>
      {/* the harness as MIR basic blocks, then as a GOTO list */}
      <Svg>
        {mir > 0 ? <g opacity={mir * (1 - relet)}>
          {BB.map((b, i) => <g key={i}>
            <rect x={b.x} y={b.y + (1 - mir) * -40} width={220} height={90} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} />
            <Tx x={b.x + 110} y={b.y + 56 + (1 - mir) * -40} s={30} c={C.text} mono>{b.t}</Tx>
          </g>)}
          <line x1={260} y1={390} x2={260} y2={450} stroke={C.dim} strokeWidth={3} />
          <line x1={370} y1={495} x2={420} y2={495} stroke={C.dim} strokeWidth={3} />
          <line x1={260} y1={540} x2={260} y2={600} stroke={C.dim} strokeWidth={3} />
          <path d="M530,450 Q560,345 370,345" fill="none" stroke={C.dim} strokeWidth={3} />
          <Tx x={110} y={760} s={26} c={C.dim} a="start" w={600}>MIR basic blocks</Tx>
        </g> : null}
      </Svg>
      {relet > 0 ? <Code x={120} y={300} w={640} s={30} lines={GL} o={relet} /> : null}
      {relet > 0 ? <Lb at="11.0s" x={120} y={530} s={26} c={C.dim} wt={600}>a GOTO program</Lb> : null}
      {/* the back half: CBMC, unchanged */}
      {bracket > 0 ? <Svg><g opacity={bracket}>
        <path d={brace(sx(4), sx(6) + bw, 200, 18, true)} fill="none" stroke={C.mc} strokeWidth={3} transform={`translate(0,${0}) scale(1,1)`} />
      </g></Svg> : null}
      <Lb at="13.7s" x={sx(4)} y={240} w={sx(6) + bw - sx(4)} center s={30} c={C.mc}>CBMC: unchanged</Lb>
      {/* a small window replaying CBMC's steps at four times speed */}
      {step >= 0 ? (
        <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 16, border: `2.5px solid ${rgba(C.mc, 0.6)}`, background: '#111419', opacity: S.lin('16.6s', 8) * (1 - S.ease('22.9s', 12)), overflow: 'hidden'}}>
          <svg width={WW} height={WH}>
            {step === 0 ? <MiniStack x={230} y={50} s={1.1} /> : null}
            {step === 1 ? <g>{['s₀', 's₁', 's₂'].map((t, i) => <Tx key={i} x={140 + i * 170} y={190} s={56} c={C.blue} mono>{t}</Tx>)}<line x1={80} y1={220} x2={540} y2={220} stroke={C.dim} strokeWidth={3} /></g> : null}
            {step === 2 ? <g>{Array.from({length: 32}, (_, i) => <Pin key={i} x={70 + i * 15.5} y={200} up={(i * 7 + 3) % 5 < 2 ? 1 : 0} w={8} h={60} />)}</g> : null}
            {step === 3 ? <Machine x={310} y={150} c={C.green} label="SAT" ls={30} /> : null}
          </svg>
          <div style={{position: 'absolute', right: 14, bottom: 10, ...txt(24, 700, C.dim)}}>{['unwinding', 'SSA', 'bits', 'the SAT solver'][step]} · 4×</div>
        </div>
      ) : null}
      {/* free properties */}
      {S.on('24.7s') ? <Code x={120} y={640} w={440} s={30} lines={FREE.map(f => f.c)} tag="for example" tagRight={false} o={S.lin('24.7s', 8)} /> : null}
      {FREE.map((f, i) => S.on(f.k) ? (
        <In key={i} at={f.k} x={600} y={lineY(640, 30, i) - 24} from="left">
          <span style={{...txt(30, 700, C.amber), display: 'inline-flex', alignItems: 'center', gap: 12, border: `2.5px solid ${mix(C.amber, C.red, panic)}`, borderRadius: 10, padding: '2px 14px', background: rgba(C.amber, 0.08)}}>
            ✓ {f.t}{panic > 0 ? <span style={{...txt(26, 800, C.red, true), opacity: panic}}>panic!</span> : null}
          </span>
        </In>
      ) : null)}
      <Lb at="35.0s" x={1180} y={760} w={620} wrap s={40} c={C.red}>a panic is a property violation</Lb>
    </>
  );
};

// S4-3: a pin stack in a chamber 255 tall, jamming at 276; the trap snapping shut
export const F18: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 230, CS = 28;
  const u8 = S.on('2.9s'), b255 = S.on('4.0s');
  const lines = KANI.map((l, i) => i === 1 && b255 ? '#[kani::unwind(256)]' : i === 3 && u8 ? '    let n: u8 = kani::any();' : i === 4 && b255 ? '    kani::assume(n <= 255);' : l);
  const chg = (i: number) => i === 3 ? bump(S.lin('2.9s', 30)) : (i === 1 || i === 4) ? bump(S.lin('4.0s', 30)) : 0;
  const fold = S.ease('26.0s', 18);
  const blink = S.on('6.3s') && !S.on('6.3s', 10) ? 0.1 : 1;
  // the pin chamber
  const KX = 1460, KW = 240, KB = 960, PPU = 2.5, TOP = KB - 255 * PPU;
  const nPins = S.on('16.3s') ? 23 : S.on('12.4s') ? Math.min(22, Math.floor(1 + 21 * S.lin('12.4s', S.at('15.2s') - S.at('12.4s')))) : 0;
  const drop23 = S.ease('16.3s', S.at('18.5s') - S.at('16.3s'));
  const jam = S.ease('18.5s', 8);
  let acc = 0;
  const pins = Array.from({length: nPins}, (_, j) => { const k = j + 1; const y0 = acc; acc += k; return {k, y0}; });
  const sum = acc;
  return (
    <>
      <Code x={CX} y={CY} w={1000} s={CS} lines={lines} o={S.lin('0.9s', 8)}
        ln={i => ({hl: chg(i), hc: C.amber})} />
      {u8 && !S.on('2.9s', 30) ? <div style={{position: 'absolute', left: spanBox(CX, CY, CS, 3, 11, 3).x, top: spanBox(CX, CY, CS, 3, 11, 3).y - 34, ...txt(26, 700, C.red, true), textDecoration: 'line-through', opacity: 1 - S.lin('2.9s', 30)}}>u32</div> : null}
      <Svg>
        <Machine x={1250} y={330} s={0.7} c={C.green} label="SAT" ls={26} eye={blink} o={S.lin('0.9s', 10) * (1 - S.ease('12.4s', 10))} />
        {/* the chamber */}
        {S.on('12.4s') ? <g opacity={S.lin('12.4s', 10)}>
          <rect x={KX} y={TOP - 120} width={KW} height={KB - TOP + 120} rx={8} fill="#121419" stroke={C.steel} strokeWidth={3} />
          <line x1={KX - 30} y1={TOP} x2={KX + KW + 30} y2={TOP} stroke={jam > 0 ? C.red : C.amber} strokeWidth={4} />
          <Tx x={KX - 40} y={TOP + 10} s={32} c={C.amber} mono a="end">255</Tx>
          {pins.map(p => {
            const isNew = p.k === 23;
            const yTop = KB - (p.y0 + p.k) * PPU - (isNew ? (1 - drop23) * 200 : 0);
            return <rect key={p.k} x={KX + 30} y={yTop} width={KW - 60} height={Math.max(2, p.k * PPU - 1)} rx={2} fill={jam > 0 ? mix(C.steel, C.red, jam) : p.k % 2 ? C.steel : '#8c94a0'} opacity={isNew ? clamp01(drop23 * 3) : 1} />;
          })}
          <Tx x={KX + KW + 24} y={KB - sum * PPU + 12} s={34} c={jam > 0 ? C.red : C.text} mono a="start">{sum}</Tx>
          <Tx x={KX + KW / 2} y={KB + 44} s={26} c={C.dim} w={600}>{`pins 1 … ${nPins}`}</Tx>
        </g> : null}
        {/* the trap snapping shut */}
        {S.on('7.3s') ? <Trap x={1170} y={lineY(670, 30, 0) + 26} s={1.6} shut={S.ease('11.3s', 6)} o={S.lin('7.3s', 8) * (1 - fold)} /> : null}
      </Svg>
      <Lb at="20.2s" x={KX - 120} y={TOP - 200} w={KW + 240} center s={30} c={C.red}>won't fit in 8 bits</Lb>
      <Illus x={KX} y={KB + 56} at="12.4s" />
      {/* the readout, then the generated test */}
      {S.on('7.3s') ? <Code x={CX} y={650} w={960} s={30} lines={['COUNTEREXAMPLE  n = 23', 'attempt to add with overflow']} border={C.red} ink={C.red} o={S.lin('7.3s', 8) * (1 - fold)}
        ln={i => ({show: i === 1 ? S.lin('11.3s', 10) : 1, w: 700})} /> : null}
      {S.on('11.3s') ? <div style={{position: 'absolute', left: 1120, top: 760, ...txt(28, 600, C.dim, true), opacity: S.lin('11.3s', 8) * (1 - fold)}}>s += i</div> : null}
      {fold > 0 ? <Code x={CX} y={650} w={960} s={25} o={fold} style={{transform: `scaleY(${0.5 + 0.5 * fold})`, transformOrigin: 'top'}}
        lines={['#[test]', 'fn kani_concrete_playback_check() {', '    let concrete_vals: Vec<Vec<u8>> = vec![vec![23]];', '    kani::concrete_playback_run(concrete_vals, check_sum_to);', '}']} /> : null}
      {S.on('29.2s') ? <In at="29.2s" x={1090} y={700} from="pop"><span style={{...txt(32, 700, C.green)}}>▶ <span style={{fontFamily: MONO}}>cargo test</span></span></In> : null}
      <Lb at="24.0s" x={CX} y={920} s={36} c={C.text}>small worlds bring the bug into view</Lb>
      <Sequence from={S.at('7.3s')}><Audio src={staticFile('sfx/blip.mp3')} volume={0.5} /></Sequence>
    </>
  );
};

// S4-4: two contract badges carried across from door 2's bench; plate #1 + Rust
export const F19: React.FC = () => {
  const S = useS();
  const DW = 300, DH = 440, DY = 300;
  const fw = Math.round(DW * 0.07);
  const b1 = S.ease('1.2s', S.at('4.4s') - S.at('1.2s'));
  const b2 = S.ease('5.6s', 40);
  const mp = S.ease('15.5s', 16);
  const badge = (t: string, p: number, y: number, exp: boolean) => (
    <div style={{position: 'absolute', left: lerp(1490, 480, p), top: y - 60 * bump(p), opacity: clamp01(p * 4)}}>
      <span style={{...txt(30, 700, C.amber, true), border: `2.5px solid ${C.amber}`, background: rgba(C.amber, 0.1), borderRadius: 10, padding: '4px 14px'}}>{t}</span>
      {exp ? <span style={{...txt(24, 700, C.dim), marginLeft: 16, border: `2px dashed ${C.dim}`, borderRadius: 8, padding: '2px 10px', opacity: S.lin('7.9s', 8)}}>experimental</span> : null}
    </div>
  );
  return (
    <>
      <Door x={100} y={DY} w={DW} h={DH} kind="dial" open={70} tag="model checkers" tagC={C.mc} tagP={1} behind={<Behind i={0} w={DW - 2 * fw} h={DH - 2 * fw} rot={0} />} o={S.lin('0.1s', 8)} />
      <Door x={1520} y={DY} w={DW} h={DH} kind="lever" open={70} tag="deductive verifiers" tagC={C.dv} tagP={1} behind={<Behind i={1} w={DW - 2 * fw} h={DH - 2 * fw} rot={0} />} o={S.lin('0.1s', 8)} />
      <Illus x={1600} y={DY - 50} at="0.1s" />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.0 * mp}}>
        {S.on('1.2s') ? badge('#[kani::requires] · #[kani::ensures]', b1, 210, S.on('7.9s')) : null}
        {S.on('5.6s') ? badge('#[kani::loop_invariant]', b2, 280, S.on('7.9s')) : null}
      </div>
      <Lb at="9.9s" x={480} y={420} s={40} c={C.text} out="15.5s">describe what code does</Lb>
      <Lb at="12.1s" x={480} y={490} s={34} c={C.dim} wt={600} out="15.5s">instead of exploring everything it might do</Lb>
      <Svg>
        {S.on('12.1s') ? <g opacity={0.4 * S.lin('12.1s', 10) * (1 - mp)}>
          <DialRing cx={960} cy={720} r={110} />
          <path d={wedge(960, 720, 108, 0, 360)} fill={rgba(C.blue, 0.3)} />
        </g> : null}
      </Svg>
      <MPlate x={680} y={380} w={560} n="#1" kind="mcr" k={[1, S.ease('19.6s', 12)]} o={mp} glow={bump(S.lin('17.9s', 24))}
        cap="code turns into constraints; the solver hunts for a bug" capP={mp} cap2="Rust's semantics supply properties for free" cap2P={S.lin('21.9s', 8)} capS={30} />
    </>
  );
};
