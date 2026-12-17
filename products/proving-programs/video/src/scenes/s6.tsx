// Scenes for section 6: Creusot (S6-1 … S6-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Code, Rail, RAILS, Plate, Machine, MPlate, Hand, Tx, Lb, Draw, Mark, Tag, lerp, clamp01, mix, bump, txt, lineY, codeGeo, STEEL_F, STEEL_D, PAPER} from '../motifs';
import {OpenLeaf} from './s3';

// S6-1: a u32 box whose ceiling plate unbolts into Int
const CREU = ['#[requires(n@ <= 92681)]', '#[ensures(2 * result@ == n@ * (n@ + 1))]', 'pub fn sum_to(n: u32) -> u32 {', '    let mut s = 0u32; let mut i = 0u32;', '    #[invariant(i@ <= n@)]', '    #[invariant(2 * s@ == i@ * (i@ + 1))]', '    while i < n { i += 1; s += i; }', '    s', '}'];
const CROLE = ['a', 'a', 'b', 'b', 'a', 'a', 'b', 'b', 'b'];
export const F27: React.FC = () => {
  const S = useS();
  const CX = 640, CY = 250, CS = 28;
  const g = codeGeo(CS);
  const blue = S.ease('16.9s', 10);
  const amK = (i: number) => i === 0 ? '20.7s' : i === 1 ? '21.2s' : '22.0s';
  const at = bump(S.lin('26.2s', 16));
  const unbolt = S.ease('30.4s', 30);
  const relet = S.ease('32.1s', 10);
  const BX = 1520, BW = 260, BB = 960, BT = 600;
  const sideTop = lerp(BT, 140, unbolt);
  return (
    <>
      <OpenLeaf x={80} y={220} w={520} h={780} o={S.lin('0.4s', 10)} />
      <Plate x={110} y={250} w={460} at="0.4s" o={0.6} lines={[{at: '0.4s', t: 'Verus', s: 40}, {at: '0.4s', t: 'deductive verifier', badge: true, c: C.dv, s: 24}]} />
      <Plate x={110} y={440} w={460} at="1.6s" lines={[
        {at: '1.8s', t: 'Creusot', s: 56},
        {at: '1.8s', t: 'deductive verifier', badge: true, c: C.dv, s: 28},
        {at: '4.1s', t: 'Inria, France', s: 32},
        {at: '6.4s', t: 'built on Why3', s: 32},
        {at: '9.1s', t: 'showcase: a SAT solver in Rust', s: 28},
        {at: '11.8s', t: 'verified with Creusot', s: 32},
      ]} />
      {/* the code card, with every @ able to pulse */}
      {S.on('14.4s') ? (
        <div style={{position: 'absolute', left: CX, top: CY, width: 820, height: g.pad * 2 + g.lh * CREU.length, opacity: S.lin('14.4s', 8)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#111419', border: `2.5px solid ${C.line}`}} />
          <div style={{position: 'absolute', right: 0, top: -34}}><Tag x={0} y={0} rel /></div>
          {CREU.map((l, i) => {
            const col = CROLE[i] === 'b' ? mix(C.text, C.blue, blue) : mix(C.text, C.amber, S.ease(amK(i), 8));
            return <div key={i} style={{position: 'absolute', left: Math.round(CS * 0.8), top: g.pad + g.lh * i, height: g.lh, display: 'flex', alignItems: 'center', ...txt(CS, 500, col, true), whiteSpace: 'pre'}}>
              {l.split('@').map((p, k, arr) => <React.Fragment key={k}>{p}{k < arr.length - 1 ? <span style={{color: at > 0 ? C.dv : col, background: rgba(C.dv, 0.35 * at), borderRadius: 4, display: 'inline-block', transform: `scale(${1 + 0.4 * at})`}}>@</span> : null}</React.Fragment>)}
            </div>;
          })}
        </div>
      ) : null}
      <Lb at="24.8s" x={CX} y={CY + g.pad * 2 + g.lh * CREU.length + 14} s={30} c={C.amber}>↑ the four attributes are written in Pearlite</Lb>
      {/* the u32 box */}
      {S.on('28.6s') ? <Svg><g opacity={S.lin('28.6s', 10)}>
        <line x1={BX} y1={BB} x2={BX + BW} y2={BB} stroke={C.steel} strokeWidth={8} />
        <line x1={BX} y1={BB} x2={BX} y2={sideTop} stroke={C.steel} strokeWidth={8} />
        <line x1={BX + BW} y1={BB} x2={BX + BW} y2={sideTop} stroke={C.steel} strokeWidth={8} />
        <rect x={BX + 4} y={sideTop} width={BW - 8} height={BB - sideTop} fill={rgba(C.blue, 0.08)} />
        <defs><linearGradient id="intfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.bg} stopOpacity={1} /><stop offset="1" stopColor={C.bg} stopOpacity={0} /></linearGradient></defs>
        {unbolt > 0 ? <rect x={BX - 10} y={sideTop - 2} width={BW + 20} height={130} fill="url(#intfade)" opacity={unbolt} /> : null}
        {/* the ceiling plate and its four bolts */}
        <g transform={`translate(${unbolt * 140},${-unbolt * 260}) rotate(${unbolt * 18} ${BX + BW / 2} ${BT})`} opacity={1 - clamp01((unbolt - 0.6) * 2.5)}>
          <rect x={BX - 20} y={BT - 22} width={BW + 40} height={44} rx={6} fill={STEEL_F} stroke={C.steel} strokeWidth={3} />
          <Tx x={BX + BW / 2} y={BT + 10} s={26} c={C.text} mono>4,294,967,295</Tx>
        </g>
        {[BX - 6, BX + BW + 6].map((x, i) => [0, 1].map(k => <circle key={`${i}${k}`} cx={x + (k ? 0 : 0)} cy={BT - 10 + k * 20 - unbolt * 40 * (k + 1)} r={7} fill={STEEL_D} stroke={C.steel} strokeWidth={2} opacity={1 - unbolt} />))}
        <text x={BX + BW / 2} y={BB - 140} textAnchor="middle" fontFamily={MONO} fontSize={64} fontWeight={700} fill={relet > 0.5 ? C.dv : C.text}>{relet > 0.5 ? 'Int' : 'u32'}</text>
      </g></Svg> : null}
      {S.on('32.1s') ? <div style={{position: 'absolute', left: BX - 170, top: BB - 120, opacity: 1 - S.ease('35.4s', 16), ...txt(26, 700, C.text, true), border: `2px solid ${C.dim}`, borderRadius: 999, padding: '2px 12px'}}>u32</div> : null}
      <Lb at="35.4s" x={BX - 60} y={BB + 10} w={BW + 120} center s={28} c={C.dim}>not machine words</Lb>
      <Illus x={BX} y={BB + 56} at="28.6s" />
    </>
  );
};

// S6-2: two exits off the compiler's line; one merges into a wide band to three machines
export const F28: React.FC = () => {
  const S = useS();
  const LY = 330, HX = 400, MX = 900;
  const glow = S.ease('10.4s', 16);
  const b1 = S.ease('1.3s', 20);
  const b2 = S.ease('11.6s', 18);
  const band = S.ease('22.6s', 16);
  const fan = S.ease('24.7s', 16);
  const st = (x: number, y: number, t: string, k: string, c: string = C.dv) => S.on(k) ? (
    <g opacity={S.lin(k, 8)}><circle cx={x} cy={y} r={14} fill={C.bg} stroke={c} strokeWidth={5} /><Tx x={x + 30} y={y + 10} s={30} c={C.text} mono a="start">{t}</Tx></g>
  ) : null;
  return (
    <>
      <Svg>
        {/* the compiler's line */}
        <line x1={120} y1={LY} x2={1800} y2={LY} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
        {glow > 0 ? <line x1={HX} y1={LY} x2={lerp(HX, MX, glow)} y2={LY} stroke={rgba(C.blue, 0.8)} strokeWidth={8} strokeLinecap="round" /> : null}
        <Tx x={130} y={LY - 30} s={30} c={C.dim} a="start">rustc</Tx>
        {[[HX, 'HIR'], [MX, 'MIR']].map(([x, t]) => <g key={t as string}><circle cx={x as number} cy={LY} r={14} fill={C.bg} stroke={C.text} strokeWidth={4} /><Tx x={x as number} y={LY - 30} s={30} c={C.text} mono>{t}</Tx></g>)}
        {/* Verus: its own road */}
        <Draw d={`M${HX},${LY} C${HX},${LY + 120} 470,420 470,500 L560,680 L640,800`} p={b1} c={C.dv} w={6} len={700} />
        {S.on('2.9s') ? <circle cx={HX} cy={LY} r={14} fill={C.bg} stroke={C.dv} strokeWidth={5} opacity={S.lin('2.9s', 8)} /> : null}
        {st(470, 500, 'VIR', '5.2s')}
        {st(560, 680, 'AIR', '7.0s')}
        {S.on('8.0s') ? <Machine x={680} y={880} s={0.6} c={C.green} label="Z3" ls={28} o={S.lin('8.0s', 8)} /> : null}
        {b1 > 0.3 ? <Tx x={270} y={480} s={32} c={C.dv} o={clamp01((b1 - 0.3) * 2)}>Verus</Tx> : null}
        {/* Creusot: leaves later, at MIR */}
        {S.on('13.6s') ? <Tx x={MX - 130} y={LY + 50} s={26} c={C.green} o={S.lin('13.6s', 8)}>borrow check ✓</Tx> : null}
        <Draw d={`M${MX},${LY} C${MX},${LY + 100} 1000,420 1000,500 L1060,600`} p={b2} c={C.dv} w={6} len={600} />
        {st(1000, 500, 'Coma', '17.5s')}
        {b2 > 0.3 ?  <Tx x={1060} y={LY + 110} s={32} c={C.dv} a="start" o={clamp01((b2 - 0.3) * 2)}>Creusot</Tx> : null}
        {/* the highway */}
        {band > 0 ? <g opacity={band}>
          <path d={`M1060,600 L1100,${640 - 40 * band} L${lerp(1100, 1700, band)},${640 - 40 * band} L${lerp(1100, 1700, band)},${640 + 40 * band} L1100,${640 + 40 * band} Z`} fill={rgba(C.dv, 0.18)} stroke={C.dv} strokeWidth={3} />
          <Tx x={1400} y={652} s={34} c={C.text}>Why3</Tx>
        </g> : null}
        {fan > 0 ? ['Alt-Ergo', 'Z3', 'CVC5'].map((t, i) => <g key={t} opacity={fan}>
          <line x1={1700} y1={640} x2={1250 + i * 250} y2={790} stroke={C.green} strokeWidth={4} />
          <Machine x={1250 + i * 250} y={860} s={0.55} c={C.green} label={t} ls={28} />
        </g>) : null}
      </Svg>
      <Lb at="19.3s" x={1060} y={530} s={26} c={C.dim}>Why3 platform</Lb>
    </>
  );
};

// S6-3: a borrow as an open tray and a sealed combination envelope
export const F29: React.FC = () => {
  const S = useS();
  const split = S.ease('11.4s', 16);
  const seal = S.ease('19.0s', 10);
  const brk = S.ease('27.6s', 12);
  const card = S.ease('30.0s', 18);
  const pure = S.ease('35.8s', 14);
  const TX = 420, TY = 640, EX = 1160, EY = 580;
  const v13 = S.on('25.2s');
  return (
    <>
      {/* the code card, later re-lettered as a pure function */}
      {pure < 1 ? <Code x={100} y={230} w={900} s={34} o={S.lin('1.6s', 8) * (1 - pure)}
        lines={['#[ensures(^s == *s + i)]', 'fn add(s: &mut u32, i: u32) { *s += i; }']}
        ln={i => ({hl: i === 1 ? Math.max(S.ease('4.4s', 8) * (1 - split), S.ease('22.2s', 8) * (1 - S.ease('25.2s', 20))) : i === 0 ? S.ease('32.6s', 8) : 0, hc: i === 0 ? C.green : C.blue, c: i === 0 ? C.amber : C.text})} /> : null}
      {pure > 0 ? <Code x={100} y={230} w={900} s={40} o={pure} lines={['add(s, i) = s + i']} ink={C.blue} /> : null}
      {S.on('6.2s') ? <div style={{position: 'absolute', left: 560, top: 384, ...txt(72, 800, C.dim), opacity: 0.7 * S.lin('6.2s', 8) * (1 - split)}}>?</div> : null}
      <Lb at="8.5s" x={1080} y={240} s={40} c={C.text}>predict the future</Lb>
      <Lb at="8.5s" d={6} x={1080} y={296} s={24} c={C.dim} wt={600}>after RustHorn and RustHornBelt</Lb>
      <Lb at="22.2s" x={1080} y={340} s={32} c={C.blue} mono out="35.8s">i = 3 <span style={{...txt(24, 600, C.dim)}}>for example</span></Lb>
      <Svg>
        {/* the borrow's bracket over both halves */}
        {split > 0 ? <g opacity={split}>
          <path d={`M${TX - 40},${TY - 60} L${TX - 40},${TY - 110} L${EX + 330},${TY - 110} L${EX + 330},${lerp(TY - 60, TY - 110, brk)}`} fill="none" stroke={C.blue} strokeWidth={4} />
          <Tx x={(TX + EX + 290) / 2} y={TY - 126} s={30} c={C.blue} mono>&amp;mut s</Tx>
        </g> : null}
        {/* the open tray: now */}
        {S.on('13.2s') ? <g opacity={S.lin('13.2s', 10)}>
          <path d={`M${TX - 20},${TY} L${TX},${TY + 180} L${TX + 300},${TY + 180} L${TX + 320},${TY}`} fill={rgba(C.steel, 0.12)} stroke={C.steel} strokeWidth={4} strokeLinejoin="round" />
          <Tx x={TX + 150} y={TY + 250} s={34} c={C.text} mono>*s</Tx>
          <Tx x={TX + 150} y={TY + 292} s={28} c={C.dim} w={600}>now</Tx>
        </g> : null}
        {S.on('14.7s') ? <Tx x={TX + 150} y={TY + 130} s={80} c={v13 ? C.green : C.text} mono o={S.lin('14.7s', 8)}>{v13 ? '13' : '10'}</Tx> : null}
        {/* the sealed envelope: final */}
        {S.on('15.8s') ? <g opacity={S.lin('15.8s', 10)}>
          <rect x={EX} y={EY} width={290} height={210} rx={10} fill="#c9bfa8" stroke={PAPER} strokeWidth={3} />
          <path d={`M${EX},${EY} L${EX + 145},${EY + 120 - 200 * brk} L${EX + 290},${EY}`} fill="#b5aa90" stroke={PAPER} strokeWidth={3} />
          {seal > 0 ? <g opacity={seal * (1 - brk)} transform={`translate(${EX + 145},${EY + 120})`}>
            <circle r={28 * (0.6 + 0.4 * seal)} fill="#b3343a" />
            <circle r={16} fill="none" stroke="#7d1f24" strokeWidth={3} />
          </g> : null}
          {brk > 0 ? <g opacity={brk * (1 - card)}><path d={`M${EX + 120},${EY + 110} l-16,-10 M${EX + 170},${EY + 110} l16,-10`} stroke="#b3343a" strokeWidth={7} /></g> : null}
          {card > 0 ? <g transform={`translate(${card * 300},0)`} opacity={clamp01(card * 3)}>
            <rect x={EX + 50} y={EY + 30} width={190} height={150} rx={6} fill={PAPER} />
            <Tx x={EX + 145} y={EY + 130} s={64} c="#1a1d23" mono>13</Tx>
          </g> : null}
          <Tx x={EX + 145} y={EY + 270} s={34} c={C.text} mono>^s</Tx>
          <Tx x={EX + 145} y={EY + 312} s={28} c={C.dim} w={600}>final</Tx>
        </g> : null}
        {/* the heap grid that is not needed */}
        {S.on('35.8s') ? <g opacity={0.4 * S.lin('35.8s', 10) * (1 - S.ease('38.5s', 12))}>
          {Array.from({length: 5}, (_, i) => <line key={'h' + i} x1={1100} y1={220 + i * 40} x2={1800} y2={220 + i * 40} stroke={C.line} strokeWidth={2} />)}
          {Array.from({length: 15}, (_, i) => <line key={'v' + i} x1={1100 + i * 50} y1={220} x2={1100 + i * 50} y2={380} stroke={C.line} strokeWidth={2} />)}
        </g> : null}
      </Svg>
      <Lb at="14.7s" x={TX + 340} y={TY + 150} s={24} c={C.dim} wt={600}>for example</Lb>
      <Lb at="32.6s" x={0} y={950} w={1920} center s={40} c={C.green} mono out="35.8s">13 == 10 + 3</Lb>
      <Lb at="35.8s" x={0} y={950} w={1920} center s={38} c={C.text}>mutation becomes a pure functional program</Lb>
      <Illus x={EX + 380} y={EY + 290} at="15.8s" />
    </>
  );
};

// S6-4: eight goals wired to three machines; any one machine's answer turns a goal green
const CR = RAILS.creusot;
const ANS = [0, 1, 2, 0, 1, 2, 1, -1]; // which machine answers each goal (the eighth: none)
export const F30: React.FC = () => {
  const S = useS();
  const lit = CR.map((_, i) => i < 5 ? 1 : i === 5 ? S.ease('0.8s', 10) : i === 6 ? S.ease('3.3s', 10) : i === 7 ? S.ease('8.7s', 10) : S.ease('16.1s', 10));
  const split = S.ease('3.3s', 16);
  const GX = (i: number) => 140 + i * 210, GY = 400, GW = 170, GH = 90;
  const MXs = [520, 960, 1400], MY = 820;
  const wires = S.ease('10.8s', 14);
  const greenAt = (i: number) => S.at('12.8s') + Math.round(i * (S.at('14.2s') - S.at('12.8s')) / 6);
  const replay = S.on('17.4s') ? (S.on('17.4s', 14) ? 0.15 : 1) : 1;
  const unk = S.ease('23.7s', 10);
  const back = S.ease('25.0s', 12);
  return (
    <>
      <Rail stages={CR} lit={lit} c={C.dv} />
      {split < 1 ? <In at="0.8s" x={100} y={GY} out="3.3s"><div style={{...txt(34, 700, C.amber), border: `3px solid ${C.amber}`, borderRadius: 14, padding: '20px 28px', background: rgba(C.amber, 0.08)}}>verification conditions</div></In> : null}
      <Svg>
        {wires > 0 ? Array.from({length: 8}, (_, i) => MXs.map((mx, m) => {
          const isG = ANS[i] === m && S.on(greenAt(i)) && i < 7;
          const second = i === 3 && S.on('20.0s');
          const red = (i === 7 && unk > 0) || (second && m === 1);
          const sec2 = second && m === 0;
          const col = red ? C.red : isG || sec2 ? C.green : C.dim;
          const o = (isG || red || sec2 ? 1 : 0.35) * wires * (isG ? replay : 1) * (i === 7 || second ? 1 - 0.65 * back : 1 - 0.6 * back);
          return <line key={`${i}${m}`} x1={GX(i) + GW / 2} y1={GY + GH} x2={mx} y2={MY - 60} stroke={col} strokeWidth={isG || red || sec2 ? 3.5 : 2} strokeDasharray={isG || red || sec2 ? undefined : '6 6'} opacity={o} />;
        })) : null}
        {['Alt-Ergo', 'Z3', 'CVC5'].map((t, m) => S.on(['8.7s', '9.6s', '10.8s'][m]) ? <Machine key={t} x={MXs[m]} y={MY} s={0.7} c={C.green} label={t} ls={30} o={S.lin(['8.7s', '9.6s', '10.8s'][m], 8)} /> : null)}
      </Svg>
      {split > 0 ? Array.from({length: 8}, (_, i) => {
        const g = i < 7 && S.on(greenAt(i)) ? S.ease(greenAt(i), 6) * replay : 0;
        const bad = i === 7 ? unk : 0;
        return <div key={i} style={{position: 'absolute', left: lerp(160, GX(i), split), top: GY, width: GW, height: GH, opacity: split, borderRadius: 12, border: `3px solid ${bad > 0 ? mix(C.amber, C.red, bad) : mix(C.amber, C.green, g)}`, background: rgba(g > 0.5 ? C.green : C.amber, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text)}}>goal {i + 1}</div>;
      }) : null}
      <Lb at="20.0s" x={GX(3) - 60} y={GY - 56} w={GW + 120} center s={26} c={C.dim} out="23.7s">a second opinion</Lb>
      <Lb at="23.7s" x={GX(7) - 30} y={GY - 56} w={GW + 60} center s={30} c={C.red}>unknown</Lb>
      {/* the saved proof session */}
      {S.on('16.1s') ? <In at="16.1s" x={1600} y={760} from="up">
        <svg width={70} height={86}><path d="M4,4 L46,4 L66,24 L66,82 L4,82 Z" fill={rgba(C.text, 0.08)} stroke={C.text} strokeWidth={3} /><path d="M46,4 L46,24 L66,24" fill="none" stroke={C.text} strokeWidth={3} /></svg>
        <div style={{...txt(26, 700, C.text), marginTop: 6}}>proof session</div>
        <div style={{...txt(24, 600, C.dim)}}>(saved){S.on('17.4s') ? ' · replayed' : ''}</div>
      </In> : null}
      {/* you step in */}
      <Svg>{S.on('25.0s') ? <Hand x={GX(7) + 60} y={GY + 170} o={back} r={-30} /> : null}</Svg>
      {[{t: <>a <span style={{fontFamily: MONO}}>#[logic]</span> lemma (ensures + variant)</>, k: '26.5s'}, {t: 'open the goal in the Why3 IDE', k: '28.6s'}, {t: 'an interactive prover: Rocq', k: '32.2s'}].map((o, i) => (
        <In key={i} at={o.k} x={980} y={560 + i * 80} w={560} from="left">
          <div style={{...txt(28, 700, C.text), background: '#15181d', border: `2.5px solid ${C.amber}`, borderRadius: 12, padding: '10px 18px'}}>{o.t}</div>
        </In>
      ))}
    </>
  );
};

// S6-5: the shared row welding across both columns; Meeting Point #2b
const ROWS = [
  {l: 'leaves Rust at', v: 'HIR', vk: '3.4s', c: 'MIR', ck: '6.3s', k: 'r1', mono: true},
  {l: 'intermediate representation', v: 'VIR → AIR', vk: '8.9s', c: 'Coma (Why3)', ck: '11.6s', k: 'r2', mono: true},
  {l: 'solvers', v: 'Z3', vk: '14.6s', c: 'Alt-Ergo, Z3, CVC5, …', ck: '16.8s', k: 'r3', mono: false},
  {l: 'handling &mut', v: 'ownership + tracked permissions', vk: '20.8s', c: 'prophecies (^x)', ck: '23.9s', k: 'r4', mono: false},
];
export const F31: React.FC = () => {
  const S = useS();
  const X = 100, W = [300, 400, 400], Y = 240, RH = 118;
  const cx = [X, X + W[0], X + W[0] + W[1]];
  const TW = W[0] + W[1] + W[2];
  const shared = S.ease('26.5s', 14);
  const melt = S.ease('26.5s', 22, 8);
  const next = ['r2', 'r3', 'r4', '26.5s'];
  const SY = Y + 80 + 4 * RH;
  return (
    <>
      <In at="0.0s" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: X, top: Y, width: TW, height: 70, display: 'flex'}}>
          <div style={{width: W[0]}} />
          <div style={{width: W[1], ...txt(38, 800, C.dv), textAlign: 'center'}}>Verus</div>
          <div style={{width: W[2], ...txt(38, 800, C.dv), textAlign: 'center'}}>Creusot</div>
        </div>
      </In>
      <Svg>
        <g opacity={S.lin('0.0s', 10)}>
          <line x1={X} y1={Y + 70} x2={X + TW} y2={Y + 70} stroke={C.line} strokeWidth={3} />
          <line x1={cx[2]} y1={Y + 10} x2={cx[2]} y2={SY} stroke={C.line} strokeWidth={3} />
          <line x1={cx[2]} y1={SY} x2={cx[2]} y2={lerp(SY + 130, SY, melt)} stroke={C.line} strokeWidth={3} opacity={1 - melt} />
          {ROWS.map((r, i) => <line key={i} x1={X} y1={Y + 80 + (i + 1) * RH - 6} x2={X + TW} y2={Y + 80 + (i + 1) * RH - 6} stroke={rgba(C.line, 0.6)} strokeWidth={2} />)}
        </g>
      </Svg>
      {ROWS.map((r, i) => {
        const dim = S.on(next[i]) ? 0.6 : 1;
        const y = Y + 80 + i * RH;
        const cell = (t: string, k: string, col: number) => S.on(k) ? <div style={{position: 'absolute', left: cx[col] + 16, top: y, width: W[col] - 32, height: RH - 12, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: S.lin(k, 8) * dim, ...txt(r.mono ? 32 : 28, 700, C.text, r.mono), whiteSpace: 'normal'}}>{t}</div> : null;
        return <React.Fragment key={i}>
          {S.on(r.k) ? <div style={{position: 'absolute', left: X, top: y, width: W[0] - 10, height: RH - 12, display: 'flex', alignItems: 'center', opacity: S.lin(r.k, 8) * dim, ...txt(28, 700, C.dim), whiteSpace: 'normal'}}>{r.l}</div> : null}
          {cell(r.v, r.vk, 1)}{cell(r.c, r.ck, 2)}
        </React.Fragment>;
      })}
      {shared > 0 ? (
        <div style={{position: 'absolute', left: X, top: SY, width: TW, height: 130, opacity: shared, borderRadius: 14, background: rgba(C.dv, 0.08 * melt), border: `2.5px solid ${rgba(C.dv, 0.6 * melt)}`}}>
          <div style={{position: 'absolute', left: 16, top: 0, width: W[0] - 30, height: 130, display: 'flex', alignItems: 'center', ...txt(28, 700, C.dim), whiteSpace: 'normal'}}>what they share</div>
          <div style={{position: 'absolute', left: W[0] + 10, top: 18, width: W[1] + W[2] - 30, ...txt(30, 700, C.text), whiteSpace: 'normal', lineHeight: 1.5}}>
            {[['modular', '28.5s'], ['unbounded', '29.4s'], ['contracts + invariants', '30.4s'], ['a human supplies the insight', '32.6s']].map(([t, k], i) => S.on(k) ? <span key={i} style={{opacity: S.lin(k, 8)}}>{i ? ' · ' : ''}{t}</span> : null)}
          </div>
        </div>
      ) : null}
      <MPlate x={1320} y={300} w={500} n="#2b" kind="dv2" k={[S.ease('35.6s', 14), 1, 0, S.ease('38.7s', 14)]} o={S.ease('34.7s', 12)}
        cap="code becomes a functional program, and the program becomes obligations" capP={S.lin('35.6s', 10)} capS={28} />
    </>
  );
};
