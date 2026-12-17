// Scenes for section 9: Binary search
import React from 'react';
import {duotone} from '@remotion/effects/duotone';
import {C, M, MONO, H, Svg, Arrow, rgba, useS, Ring} from '../kit';
import {ErrBlock, Mark, Contract} from '../verus';
import {Fx, Illus} from '../fx';
import {PCode, pcXY, Stamp, Ledge, Inst, Bars, Cap, Token, Slot, Machine, ResLine, lerp, txt, useFade, useTrack} from '../motifs';

const V = [3, 8, 12, 15, 21, 27, 30, 34]; // for example
const K = 27, KW = 5; // k and where it lives
const REQ1 = 'forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],';
const REQ2 = 'exists|i: int| 0 <= i < v.len() && k == v[i],';
const SIG = 'fn binary_search(v: &Vec<u64>, k: u64) -> (r: usize)';

/** Calipers over a bar row: two jaws at bars a and b (fractional), a crossbar on top, the span shaded. */
const Calipers: React.FC<{bx: number; base: number; bw: number; gap: number; a: number; b: number; top: number; o?: number; shade?: number; label?: string}> = ({bx, base, bw, gap, a, b, top, o = 1, shade = 0, label}) => {
  const xa = bx + a * (bw + gap) - gap / 2, xb = bx + b * (bw + gap) + bw + gap / 2;
  return (
    <Svg>
      <g opacity={o}>
        {shade ? <rect x={xa} y={top} width={xb - xa} height={base - top} fill={rgba(C.teal, 0.12 * shade)} /> : null}
        <rect x={xa - 4} y={top - 8} width={xb - xa + 8} height={10} rx={4} fill={C.slate} />
        <path d={`M${xa},${top} V${base + 14} h-16`} fill="none" stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${xb},${top} V${base + 14} h16`} fill="none" stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
        {label ? null : <><text x={xa - 8} y={top - 20} textAnchor="end" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>i1</text><text x={xb + 8} y={top - 20} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>i2</text></>}
        {label ? <text x={(xa + xb) / 2} y={top - 20} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>{label}</text> : null}
      </g>
    </Svg>
  );
};
const Dot: React.FC<{x: number; y: number; o?: number; ghost?: boolean}> = ({x, y, o = 1, ghost}) => o > 0 ? (
  <div style={{position: 'absolute', left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 99, opacity: o, background: ghost ? 'transparent' : C.gold, border: `3px ${ghost ? 'dashed' : 'solid'} ${C.gold}`, boxShadow: ghost ? undefined : `0 0 16px ${C.gold}`}} />
) : null;

// ---------------------------------------------------------------- F25 Binary search: the contract
const JUMBLE = [4, 0, 6, 2, 7, 1, 5, 3]; // slot each sorted value starts in
export const F25: React.FC = () => {
  const S = useS();
  const BX = 260, BASE = 930, BW = 90, G = 34, KS = 9;
  const sort = S.ease('7.8s', 22);
  const dimB = S.on('29.9s') ? 1 - 0.35 * S.lin('29.9s', 10) : 1;
  const bx = (i: number) => BX + i * (BW + G);
  const glint = S.on('20.9s') ? S.lin('20.9s', 40) : -1;
  return (
    <>
      <H color={C.blue}>Binary search: the contract</H>
      <Contract x={100} y={240} w={1150} s={24} sig={SIG} req={[{t: REQ1}, {t: REQ2}]} ens={[{t: 'r < v.len(),'}, {t: 'k == v[r as int],'}]} topLabel="requires" botLabel="ensures" litBot="35.9s" />
      {S.on('16.3s') ? <Stamp x={1420} y={348} faces={['v[i]', 'v[j]']} s={22} o={S.lin('16.3s', 8)} scale={lerp(1.3, 1, S.ease('16.3s', 10))} /> : null}
      {S.on('16.3s') ? <Svg><line x1={1262} y1={330} x2={1300} y2={330} stroke={C.gold} strokeWidth={3} opacity={S.lin('16.3s', 8)} /></Svg> : null}
      {S.on('26.2s') ? <Stamp x={1600} y={420} faces={['v[?]']} s={22} o={S.lin('26.2s', 8)} scale={lerp(1.3, 1, S.ease('26.2s', 10))} /> : null}
      {S.on('26.2s') ? <Svg><line x1={1262} y1={402} x2={1550} y2={402} stroke={C.gold} strokeWidth={3} opacity={S.lin('26.2s', 8)} /></Svg> : null}
      {/* the bars */}
      {S.on('s1') ? <Bars x={BX} y={BASE} vals={V} bw={BW} gap={G} k={KS} o={S.lin('s1', 10) * dimB} bar={i => ({dx: (JUMBLE[i] - i) * (BW + G) * (1 - sort)})} /> : null}
      {glint >= 0 && glint < 1 ? <div style={{position: 'absolute', left: lerp(BX - 60, bx(8), glint), top: BASE + 50, width: 80, height: 6, borderRadius: 3, background: C.gold, opacity: 0.6 * Math.sin(glint * Math.PI), boxShadow: `0 0 16px ${C.gold}`}} /> : null}
      {S.on('33.5s') ? <><Dot x={bx(KW) + BW / 2} y={BASE + 58} o={S.lin('33.5s', 8)} /><Cap x={bx(KW) + BW / 2 + 24} y={BASE + 40} at="33.5s" s={26} c={C.gold}>witness</Cap></> : null}
      {S.on('39.7s') ? <Svg><Arrow x1={bx(KW) + BW / 2} y1={560} x2={bx(KW) + BW / 2} y2={BASE - K * KS - 44} at="39.7s" color={C.teal} w={5} /><text x={bx(KW) + BW / 2 + 16} y={590} fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.teal}>r</text></Svg> : null}
      <Illus x={BX + 8 * (BW + G) + 20} y={BASE - 40} at="s1" t="for example" />
    </>
  );
};

// ---------------------------------------------------------------- F26 Binary search: the loop
const LOOP = [
  'while i1 != i2',
  '    invariant',
  '        i2 < v.len(),',
  '        exists|i: int| i1 <= i <= i2 && k == v[i],',
  '        forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],',
  '    decreases i2 - i1,',
  '{',
  '    let ix = i1 + (i2 - i1) / 2;',
  '    if v[ix] < k { i1 = ix + 1; } else { i2 = ix; }',
  '}',
  'i1',
];
export const F26: React.FC = () => {
  const S = useS();
  const track = useTrack();
  const BX = 1150, BASE = 900, BW = 64, G = 20, KS = 9;
  const bx = (i: number) => BX + i * (BW + G);
  const a = track([[0, 0], ['26.1s', 4], ['29.0s', 5]], 8);
  const b = track([[0, 7], ['28.7s', 5]], 8);
  const ix = S.on('29.0s') ? 4 : S.on('28.7s') ? 5 : 3;
  const nudge = S.on('16.7s') ? Math.sin(Math.min(1, S.lin('16.7s', 24)) * Math.PI) * 40 : 0;
  const ride = S.ease('19.3s', 18);
  const top = 500;
  const l5 = pcXY(100, 240, 22, 5, 30);
  return (
    <>
      <H color={C.blue}>Binary search: the loop</H>
      <PCode x={100} y={240} w={995} s={22} lines={LOOP.map((t, i) => ({t, m: i < 6 && i > 0 ? 'p' as const : 'e' as const, gold: i === 3 ? [{a: 8, b: 50, at: '7.7s', c: C.teal}] : i === 4 && S.on('19.3s') ? [{a: 8, b: 69, at: '19.3s', c: C.teal}] : i === 7 && S.on('23.8s') ? [{a: 8, b: 31, at: '23.8s', c: C.text}] : undefined}))} />
      <Bars x={BX} y={BASE} vals={V} bw={BW} gap={G} k={KS} />
      {S.on('4.2s') ? <Calipers bx={BX} base={BASE} bw={BW} gap={G} a={a} b={b} top={top} o={S.lin('4.2s', 10)} shade={S.lin('7.7s', 10)} label={S.on('32.2s') ? 'i1' : undefined} /> : null}
      {S.on('7.7s') ? <Dot x={bx(KW) + BW / 2 + nudge} y={BASE + 60} /> : null}
      {S.on('23.8s') && !S.on('31.2s') ? <Svg><line x1={bx(ix) + BW / 2} y1={BASE - V[ix] * KS - 82} x2={bx(ix) + BW / 2} y2={BASE - V[ix] * KS - 42} stroke={C.text} strokeWidth={4} /><text x={bx(ix) + BW / 2} y={BASE - V[ix] * KS - 90} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.text}>ix</text></Svg> : null}
      {/* the sortedness tag, riding the crossbar */}
      {S.on('19.3s') ? <Stamp x={lerp(l5.x + 300, (bx(a) + bx(b) + BW) / 2, ride)} y={lerp(l5.y, top - 56, ride)} faces={['v[i]', 'v[j]']} s={20} o={S.lin('19.3s', 8)} /> : null}
      <Cap x={BX} y={BASE + 100} at="7.7s" out="31.2s" s={26} c={C.teal}>the witness stays inside</Cap>
      <Cap x={BX} y={BASE + 100} at="31.2s" s={26} c={C.gold}>nowhere to hide: it's i1</Cap>
      <PCode x={100} y={700} w={960} s={22} at="36.1s" lines={[{t: 'ensures k == v[r as int],', m: 'p', ok: '36.1s'}]} />
      <ResLine x={100} y={790} at="36.1s" v={3} e={0} />
      <Illus x={1590} y={150} at="4.2s" />
    </>
  );
};

// ---------------------------------------------------------------- F27 Your turn: the missing witness
const MAIN = [
  'fn main() {',
  '    let mut v: Vec<u64> = Vec::new();',
  '    v.push(0);',
  '    v.push(10);',
  '    v.push(20);',
  '    v.push(30);',
  '    v.push(40);',
  '    assert(v[3] == 30);',
  '    let r = binary_search(&v, 30);',
  '    assert(r == 3);',
  '}',
];
export const F27: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 240, s = 24, PW = 900;
  const PH = 12 + 11 * 36 + 12;
  const BX = 1100, BASE = 620, BW = 70, G = 26;
  const pushes = ['3.0s', '3.8s', '4.4s', '4.9s', '5.6s'];
  const taken = S.on('11.4s') && !S.on('35.6s');
  const duo = S.on('42.3s') && !S.on('44.5s');
  const sink = duo ? S.lin('42.3s', 30) : 0;
  const nothing = S.on('29.2s') && !S.on('s3');
  const pushLit = S.on('32.2s') && !S.on('34.1s') ? Math.sin(S.lin('32.2s', 40) * Math.PI) : 0;
  const CX = 1060, CY = 700;
  const slotX = 1640, slotY = 900;
  const code = (
    <PCode x={0} y={0} w={PW} s={s} lines={MAIN.map((t, i) => {
      if (i === 7) return {t, m: 'p' as const, o: taken ? 0 : 1 - 0.85 * sink, gold: [{a: 11, b: 15, at: '36.6s'}]};
      if (i === 8) return {t, m: 'e' as const, bad: '24.0s', vout: '40.4s', ok: '40.4s', u: [{a: 12, b: 33, at: '24.0s', out: '35.6s'}]};
      if (i === 5) return {t, m: 'e' as const, c: pushLit > 0 ? C.text : undefined, o: 1};
      return {t, m: i === 9 ? 'p' as const : 'e' as const};
    })} />
  );
  return (
    <>
      <H color={C.amber}>Your turn: the missing witness</H>
      <Fx x={PX} y={PY} w={PW} h={PH} effects={duo ? [duotone({darkColor: '#2a3140', lightColor: '#cfe1ff', threshold: 0.42})] : []}>{code}</Fx>
      {taken ? <Slot x={PX + 50} y={PY + 12 + 7 * 36 + 3} w={300} h={30} o={S.lin('11.4s', 10)} /> : null}
      {nothing ? MAIN.map((_, i) => <div key={i} style={{position: 'absolute', left: PX + PW - 40, top: PY + 12 + i * 36 + 12, width: 12, height: 12, borderRadius: 99, background: C.slate, opacity: 0.6 * S.lin('29.2s', 10, i)}} />) : null}
      <Cap x={PX + 520} y={PY + 12 + 5 * 36} at="32.2s" out="s3" s={24} c={C.dim}>a call, not v[·]</Cap>
      {/* the vector, a bar per push */}
      <Bars x={BX} y={BASE} vals={[0, 10, 20, 30, 40]} bw={BW} gap={G} k={6} bar={i => ({o: S.on(pushes[i]) ? S.lin(pushes[i], 8) : 0, h: Math.max(6, [0, 10, 20, 30, 40][i] * 6)})} />
      {S.on('6.5s') ? <div style={{position: 'absolute', left: BX, top: BASE - 300, opacity: S.lin('6.5s', 10), ...txt(26, 700, C.text, true)}}>search for 30</div> : null}
      {/* the callee's contract, small */}
      {S.on('12.8s') ? (
        <div style={{position: 'absolute', left: CX, top: CY, width: 760, opacity: S.lin('12.8s', 10), boxSizing: 'border-box', borderRadius: 12, background: '#f3efe6', border: `3px solid ${M.pf}`, padding: 8}}>
          <div style={{...txt(22, 700, '#2a2d35', true), padding: '2px 8px'}}>binary_search: requires</div>
          <div style={{background: '#16181d', borderRadius: 8, padding: '6px 10px', ...txt(22, 500, C.text, true), whiteSpace: 'pre'}}>
            <span style={{color: M.pf, fontWeight: 700}}>exists</span>|i: int| 0 &lt;= i &lt; v.len() &amp;&amp; k == v[i],
            {S.on('24.0s') ? <div style={{height: 4, width: 600, background: M.bad, borderRadius: 2, opacity: S.lin('24.0s', 8) * (1 - S.lin('35.6s', 8))}} /> : null}
            {S.on('24.0s') && !S.on('35.6s') ? <div style={{color: M.bad, fontWeight: 700}}>failed precondition</div> : null}
          </div>
        </div>
      ) : null}
      {S.on('12.8s') ? <Stamp x={1700} y={CY - 8} faces={['v[?]']} s={22} o={S.lin('12.8s', 10)} /> : null}
      {S.on('34.1s') ? <Slot x={slotX - 40} y={slotY - 40} w={80} h={80} o={S.lin('34.1s', 10)} c={C.gold} /> : null}
      <Cap x={slotX - 260} y={slotY - 20} at="34.1s" out="39.4s" s={26} c={C.dim}>no candidate</Cap>
      {S.on('39.4s') ? <Token x={slotX} y={lerp(slotY - 120, slotY, S.ease('39.4s', 10))} t="3" s={32} r={36} c={C.gold} /> : null}
      <Cap x={PX + 450} y={PH + PY + 30} w={900} center at="s1" out="s2" s={34} c={C.text} wt={700}>Without the assert, does the call verify?</Cap>
      <Ring x={1760} y={160} />
      <ErrBlock x={PX} y={PY + PH + 20} w={900} s={22} at="24.0s" out="35.6s" msg="precondition not satisfied" src="    let r = binary_search(&v, 30);" caret={[12, 21]} results={[2, 1]} />
      <ResLine x={PX} y={PY + PH + 30} at="40.4s" v={3} e={0} />
      <Cap x={PX} y={PY + PH + 80} at="42.3s" out="44.5s" s={28} c={C.blue}>what the running program sees</Cap>
      <Cap x={PX} y={PY + PH + 80} at="44.5s" s={28} c={C.gold}>for the proof: the witness</Cap>
      <Illus x={1590} y={960} at="42.3s" />
    </>
  );
};

// ---------------------------------------------------------------- F28 One lap, in gold
const COMBOS = [
  {t: 'ix <= ix ==> v[ix] <= v[ix]'},
  {t: 'ix <= i_witness ==> v[ix] <= v[i_witness]'},
  {t: 'i_witness <= ix ==> v[i_witness] <= v[ix]', key: true},
  {t: 'i_witness <= i_witness ==> v[i_witness] <= v[i_witness]'},
];
export const F28: React.FC = () => {
  const S = useS();
  const track = useTrack();
  const BX = 130, BASE = 620, BW = 60, G = 24, KS = 9, IX = 3;
  const bx = (i: number) => BX + i * (BW + G);
  const WY = BASE - K * KS;
  const water = S.on('4.2s') ? S.ease('4.2s', 20) : 0;
  const bright = S.on('62.5s') ? S.lin('62.5s', 10) : 0;
  const a = track([[0, 0], ['8.8s', IX + 1]], 10);
  const LY = 930;
  const goldOn = S.on('28.4s');
  const chips = S.ease('31.9s', 16), under = S.ease('38.2s', 16);
  const dead = S.on('40.8s');
  const ghostIn = S.on('56.3s') ? S.ease('56.3s', 18) : 0;
  const shrink = S.on('59.3s') ? S.ease('59.3s', 24) : 0;
  const gone = S.on('65.7s') ? S.lin('65.7s', 20) : 0;
  const s4 = S.on('s4');
  const gx = bx(1);
  const ghostH = lerp(K, V[IX], shrink) * KS;
  // chip positions: from the ledge cards up under the new invariant's stamp
  const cA = {x: lerp(lerp(180, 1110, chips), 1360, under), y: lerp(LY - 140, 520, chips)};
  const cB = {x: lerp(lerp(420, 1110, chips), 1560, under), y: lerp(LY - 140, 590, chips) - under * 70};
  return (
    <>
      <H color={C.gold}>One lap, in gold</H>
      <Bars x={BX} y={BASE} vals={V} bw={BW} gap={G} k={KS} bar={i => ({c: i === IX && S.on('6.4s') ? C.red : undefined})} o={s4 && S.on('75.4s') ? 1 : 1} />
      {water > 0 ? <Svg><line x1={BX - 30} y1={WY} x2={lerp(BX - 30, bx(8) + 20, water)} y2={WY} stroke={C.gold} strokeWidth={3 + 3 * bright} style={bright ? {filter: `drop-shadow(0 0 ${10 * bright}px ${C.gold})`} : undefined} /><text x={bx(8) + 26} y={WY + 8} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.gold} opacity={water}>k</text></Svg> : null}
      <Calipers bx={BX} base={BASE} bw={BW} gap={G} a={a} b={7} top={272} />
      <Svg><line x1={bx(IX) + BW / 2} y1={BASE - V[IX] * KS - 72} x2={bx(IX) + BW / 2} y2={BASE - V[IX] * KS - 40} stroke={C.text} strokeWidth={4} /><text x={bx(IX) + BW / 2} y={BASE - V[IX] * KS - 80} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.text}>ix</text></Svg>
      {S.on('17.0s') ? <Dot x={bx(KW) + BW / 2} y={BASE + 60} o={S.lin('17.0s', 8)} /> : null}
      {S.on('67.8s') ? <Cap x={bx(KW) - 20} y={BASE + 80} at="67.8s" s={26} c={C.gold}>past ix</Cap> : null}
      {/* the ghost witness, to the left of ix: its bar can't reach the waterline */}
      {ghostIn > 0 && gone < 1 ? (
        <>
          <div style={{position: 'absolute', left: gx, top: BASE - ghostH, width: BW, height: ghostH, opacity: (1 - gone) * 0.8, borderRadius: '8px 8px 2px 2px', border: `3px dashed ${C.gold}`, background: rgba(C.gold, 0.1)}} />
          <Dot x={lerp(bx(KW), gx, ghostIn) + BW / 2} y={BASE + 60} ghost o={1 - gone} />
          {S.on('65.7s') ? <Svg><g opacity={1 - gone}>{[0, 60, 120, 180, 240, 300].map(r => <line key={r} x1={gx + BW / 2} y1={BASE - ghostH - 10} x2={gx + BW / 2 + 22 * Math.cos(r * Math.PI / 180)} y2={BASE - ghostH - 10 + 22 * Math.sin(r * Math.PI / 180)} stroke={M.bad} strokeWidth={4} />)}</g></Svg> : null}
        </>
      ) : null}
      {/* what the solver knows: three facts on the ledge */}
      {S.on('15.1s') ? <Inst x={130} y={LY - 116} t="v[ix] < k" s={24} o={S.lin('15.1s', 10)} /> : null}
      {S.on('17.0s') ? <Inst x={330} y={LY - 116} t="i1 <= i_witness <= i2 && k == v[i_witness]" s={24} o={S.lin('17.0s', 10)} /> : null}
      {S.on('25.7s') ? <Inst x={130} y={LY - 58} t="forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j]" s={22} o={S.lin('25.7s', 10)} /> : null}
      {goldOn ? (
        <>
          <div style={{position: 'absolute', left: 130 + 17, top: LY - 116 + 11, padding: '0 2px', borderRadius: 5, background: '#22262f', boxShadow: `0 0 0 2px ${C.gold}`, ...txt(24, 700, C.gold, true), lineHeight: 1.3, opacity: S.lin('28.4s', 8)}}>v[ix]</div>
          <div style={{position: 'absolute', left: 330 + 17 + 30 * 14.4, top: LY - 116 + 11, padding: '0 2px', borderRadius: 5, background: '#22262f', boxShadow: `0 0 0 2px ${C.gold}`, ...txt(24, 700, C.gold, true), lineHeight: 1.3, opacity: S.lin('28.4s', 8)}}>v[i_witness]</div>
        </>
      ) : null}
      <Ledge x={100} y={LY} w={1000} o={S.lin('15.1s', 10)} />
      {/* the two gold chips */}
      {S.on('31.9s') ? (
        <>
          <div style={{position: 'absolute', left: cA.x, top: cA.y, padding: '6px 14px', borderRadius: 10, background: dead ? '#2a2d33' : '#1a1408', border: `3px solid ${dead ? C.slate : C.gold}`, ...txt(28, 700, dead ? C.slate : C.gold, true), opacity: s4 ? 0.3 : 1}}>v[ix]</div>
          <div style={{position: 'absolute', left: cB.x, top: cB.y, padding: '6px 14px', borderRadius: 10, background: '#1a1408', border: `3px solid ${C.gold}`, ...txt(28, 700, C.gold, true), opacity: s4 ? 0.3 : 1}}>v[i_witness]</div>
        </>
      ) : null}
      <Cap x={1360} y={590} at="40.8s" out="s4" s={24} c={C.slate} mono>ix + 1 &lt;= ix: false</Cap>
      <Cap x={1560} y={460} at="45.5s" out="s4" s={24} c={C.gold}>if i_witness &gt; ix</Cap>
      {/* the new invariant and its stamp */}
      <PCode x={1060} y={240} w={760} s={22} at="s2" lines={[{t: 'exists|i: int| ix + 1 <= i <= i2 && k == v[i]', m: 'p', ok: '73.4s', gold: [{a: 37, b: 41, at: 's2'}]}]} />
      {S.on('s2') && !S.on('s3') ? <Stamp x={1500} y={420} faces={['v[?]']} s={26} o={S.lin('s2', 10)} /> : null}
      {/* s3: four cards from the two-faced stamp */}
      {S.on('s3') && !s4 ? <Stamp x={1450} y={420} faces={['v[i]', 'v[j]']} s={26} o={S.lin('s3', 10)} /> : null}
      {COMBOS.map((c, n) => {
        if (!S.on('53.0s') || s4) return null;
        const p = S.ease('53.0s', 10, n * 4);
        const one = S.on('54.6s');
        const lift = c.key && one ? S.ease('54.6s', 12) : 0;
        return <Inst key={n} x={1060 + lift * 20} y={lerp(440, 650 + n * 58, p) - lift * 12} t={c.t} s={22} o={p * (one && !c.key ? 0.3 : 1)} c={c.key && one ? C.gold : C.line} />;
      })}
      {/* s4: the two stamps and the terms they met */}
      {s4 && S.on('75.4s') ? (
        <>
          <Stamp x={1600} y={720} faces={['v[?]']} s={26} o={S.lin('75.4s', 10)} />
          <Stamp x={1250} y={720} faces={['v[i]', 'v[j]']} s={26} o={S.lin('75.4s', 10)} />
        </>
      ) : null}
      <PCode x={1060} y={800} w={760} s={22} at="79.7s" lines={[{t: 'if v[ix] < k {', m: 'e', gold: [{a: 3, b: 8, at: '79.7s'}]}, {t: 'exists|i: int| i1 <= i <= i2 && k == v[i],', m: 'p', gold: [{a: 37, b: 41, at: '79.7s'}]}]} />
      {S.on('79.7s') ? (
        <Svg>
          <Arrow x1={1250} y1={724} x2={1060 + 48 + 5.5 * 13.2} y2={812} at="79.7s" color={C.gold} w={3} head={false} />
          <Arrow x1={1600} y1={724} x2={1060 + 48 + 39 * 13.2} y2={845} at="79.7s" d={6} color={C.gold} w={3} head={false} />
        </Svg>
      ) : null}
      <Cap x={1060} y={960} at="79.7s" s={26} c={C.text}>triggers that meet the terms the code already has</Cap>
      <Illus x={1590} y={150} at="4.2s" />
    </>
  );
};

// ---------------------------------------------------------------- F29 Push, or fix
const BAD = '    forall|i: int| 0 <= i < v.len() - 1 ==> #[trigger] v[i] <= v[i + 1],';
export const F29: React.FC = () => {
  const S = useS();
  const s = 22;
  const swapIn = S.on('5.8s') && !S.on('32.5s');
  const BX = 160, BASE = 880, BW = 70, G = 30, KS = 5;
  const bx = (i: number) => BX + i * (BW + G);
  const IXb = 1, IW = 6;
  const linkP = S.on('23.5s') ? Math.min(2, (S.f - S.at('23.5s')) / 30) : 0;
  const jump = S.ease('26.7s', 16);
  const defs = S.on('36.9s');
  const LN = (t: string, i: number) => ({t, m: 'p' as const, gold: defs && (i === 1 || i === 8) ? [{a: 4, b: t.length - 1, at: '36.9s', c: C.teal}] : undefined});
  const lines = [
    'requires',
    '    forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],',
    '    exists|i: int| 0 <= i < v.len() && k == v[i],',
    '…',
    'while i1 != i2',
    '    invariant',
    '        i2 < v.len(),',
    '        exists|i: int| i1 <= i <= i2 && k == v[i],',
    '    forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],',
  ].map((t, i) => {
    const l = LN(i === 8 ? '    ' + t : t, i);
    if ((i === 1 || i === 8) && S.on('1.9s') && !S.on('5.8s')) return {...l, gold: [{a: 4, b: l.t.length - 1, at: '1.9s', c: C.text}]};
    if ((i === 1 || i === 8) && swapIn) return {...l, t: i === 8 ? '    ' + BAD : BAD, gold: [{a: (i === 8 ? 8 : 4), b: (i === 8 ? 8 : 4) + 66, at: '5.8s', c: M.bad}]};
    if (i === 4) return {...l, m: 'e' as const, u: [{a: 0, b: 14, at: '10.6s', out: 's2'}]};
    return l;
  });
  const wrench = S.on('32.5s') ? S.lin('32.5s', 20) : 0;
  return (
    <>
      <H color={C.gold}>Push, or fix</H>
      <PCode x={100} y={240} w={1180} s={s} lines={lines} />
      {/* the tiny dominoes */}
      {S.on('9.4s') && !S.on('s2') ? Array.from({length: 14}, (_, k) => {
        const p = S.ease('9.4s', 8, k * 2);
        return <div key={k} style={{position: 'absolute', left: 120 + k * 40, top: 980, width: 16, height: 30, borderRadius: 3, background: '#e9e4d8', transform: `rotate(${80 * p}deg)`, transformOrigin: '100% 100%', opacity: 1 - S.lin('s2', 8)}} />;
      }) : null}
      <Machine x={1560} y={640} s={0.75} at="9.4s" out="s2" q={S.on('10.6s') ? M.bad : C.amber} busy={['9.4s', '10.6s']} />
      <ErrBlock x={100} y={640} w={1420} s={22} at="10.6s" out="s2" msg="while loop: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details" src="    while i1 != i2" caret={[4, 14]} results={[2, 1]} />
      {/* s2: two points far apart, a chain between them */}
      {S.on('s2') ? <Bars x={BX} y={BASE} vals={V} bw={BW} gap={G} k={KS} o={S.lin('s2', 10)} /> : null}
      {S.on('20.2s') ? <><Dot x={bx(IXb) + BW / 2} y={BASE + 56} /><Dot x={bx(IW) + BW / 2} y={BASE + 56} /><Cap x={bx(IXb) - 48} y={BASE + 38} at="20.2s" s={24} c={C.gold} mono>ix</Cap><Cap x={bx(IW) + BW + 6} y={BASE + 38} at="20.2s" s={24} c={C.gold} mono>i_witness</Cap></> : null}
      {S.on('23.1s') ? (
        <Svg>
          {Array.from({length: IW - IXb}, (_, k) => {
            const x = bx(IXb + k) + BW / 2;
            return <rect key={k} x={x + 8} y={BASE + 44} width={BW + G - 16} height={24} rx={12} fill="none" stroke={C.slate} strokeWidth={5} opacity={S.lin('23.1s', 6, k * 3)} />;
          })}
          {S.on('23.5s') ? <circle cx={bx(IXb) + BW / 2 + linkP * (BW + G)} cy={BASE + 56} r={12} fill={C.text} /> : null}
        </Svg>
      ) : null}
      <Cap x={BX} y={BASE + 90} at="24.8s" s={28} c={C.text}>one link at a time: induction</Cap>
      {S.on('26.7s') ? <Svg><path d={`M${bx(IXb) + BW / 2},${BASE - 190} Q${(bx(IXb) + bx(IW)) / 2 + BW / 2},${BASE - 330} ${bx(IW) + BW / 2},${BASE - 190}`} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="900" strokeDashoffset={900 * (1 - jump)} /><text x={(bx(IXb) + bx(IW)) / 2} y={BASE - 272} fontFamily="Figtree, sans-serif" fontSize={26} fontWeight={700} fill={C.teal}>the search jumps</text></Svg> : null}
      {/* s3: the car */}
      {S.on('30.2s') ? (
        <div style={{position: 'absolute', left: lerp(1700, 1420, S.ease('30.2s', 16)), top: 700, opacity: S.lin('30.2s', 8)}}>
          <svg width={260} height={140} style={{overflow: 'visible'}}>
            <path d="M20,90 L40,50 Q60,30 110,30 L170,30 Q200,30 215,60 L240,70 Q250,72 250,90 L250,100 L20,100 Z" fill="#3a4250" stroke={C.slate} strokeWidth={3} />
            <circle cx={70} cy={104} r={18} fill="#1c1f25" stroke={C.slate} strokeWidth={4} />
            <circle cx={200} cy={104} r={18} fill="#1c1f25" stroke={C.slate} strokeWidth={4} />
            <circle cx={-10 - 20 * S.lin('30.2s', 20)} cy={80} r={14 + 10 * S.lin('30.2s', 20)} fill={rgba(C.slate, 0.4 * (1 - S.lin('30.2s', 30)))} />
            {S.on('33.4s') ? <g opacity={1 - S.lin('33.4s', 24)}>{[0, 1].map(k => <g key={k}><line x1={-70} y1={50 + k * 30} x2={-20} y2={50 + k * 30} stroke={C.slate} strokeWidth={4} /><polygon points={`-20,${42 + k * 30} -6,${50 + k * 30} -20,${58 + k * 30}`} fill={C.slate} /></g>)}<line x1={-80} y1={95} x2={-10} y2={35} stroke={M.bad} strokeWidth={5} /></g> : null}
          </svg>
        </div>
      ) : null}
      {S.on('32.5s') && wrench < 1 ? (
        <svg width={90} height={90} style={{position: 'absolute', left: 1180, top: 250, overflow: 'visible', transform: `rotate(${wrench * 360}deg)`, opacity: 1 - S.lin('32.5s', 6, 16)}}>
          <rect x={38} y={30} width={14} height={56} rx={6} fill={C.slate} />
          <path d="M45,4 a22,22 0 1 0 0.1,0 Z M36,4 h18 v20 h-18 Z" fill={C.slate} fillRule="evenodd" />
        </svg>
      ) : null}
      <Cap x={1320} y={870} at="32.5s" s={28} c={C.text} w={500}>fix the car, don't push it</Cap>
      <Illus x={1590} y={150} at="20.2s" />
    </>
  );
};
