// Scenes for section 0: Cold open
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, M, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {CodeCard, Term, ErrBlock, Results, Mark, Z3} from '../verus';
import {Fx, Illus} from '../fx';
import {Hd, Ill, Lbl, IntLine, Ruler, mkScale, lerp, clamp01, op} from '../motifs';

// ---------------------------------------------------------------- F01 It passes its test
const LX = 200, LW = 1500, LMIN = -150, LMAX = 175, LY = 830;
const sx1 = mkScale(LX, LW, LMIN, LMAX);
/** The wrap texture for the cylinder: the i8 line from −128 to 128 across its whole width. */
const TW = 1256, TH = 260;
const Wrap: React.FC<{v: number; dotC: string}> = ({v, dotC}) => {
  const tx = (u: number) => ((u + 128) / 256) * TW;
  const w = ((v + 128) % 256 + 256) % 256 - 128;
  return (
    <svg width={TW} height={TH} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={TH / 2 - 16} width={TW} height={32} fill={rgba(C.blue, 0.35)} />
      <line x1={0} y1={TH / 2} x2={TW} y2={TH / 2} stroke={C.blue} strokeWidth={5} />
      {[-128, -96, -64, 0, 64, 127].map(t => (
        <g key={t}>
          <line x1={tx(t)} y1={TH / 2 - 22} x2={tx(t)} y2={TH / 2 + 22} stroke={C.text} strokeWidth={4} />
          <text x={Math.min(TW - 40, Math.max(40, tx(t)))} y={TH / 2 + 62} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30} textAnchor="middle">{t < 0 ? '−' + -t : t}</text>
        </g>
      ))}
      <circle cx={tx(w)} cy={TH / 2} r={18} fill={dotC} />
    </svg>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const pulse = (k: number) => S.at('6.0s', k * 7);
  // the 20 dot's result: runs to 127, then (release build) wraps round to −96
  const run = S.ease('16.3s', 48);
  const wrapP = S.ease('21.0s', 36);
  const v20 = S.on('21.0s') ? 127 + 33 * wrapP : 20 + 107 * run;
  const cylOn = S.on('21.0s', -2) && !S.on('23.0s', 6);
  const cylO = S.lin('21.0s', 8, -2) * (1 - S.lin('23.0s', 8));
  const flatO = 1 - cylO;
  const red = S.on('s3');
  const haze = S.ease('28.8s', 20);
  const resX = S.on('21.0s') ? sx1(-96) : sx1(v20);
  return (
    <>
      <H color={C.slate}>It passes its test</H>
      <CodeCard x={100} y={250} w={780} s={34} plain title="octuple.rs" lines={['fn octuple(x1: i8) -> i8 {', '    let x2 = x1 + x1;', '    let x4 = x2 + x2;', '    x4 + x4', '}']}
        hl={[{at: pulse(0), a: 2, b: 2, c: C.slate, until: 's1'}, {at: pulse(1), a: 3, b: 3, c: C.slate, until: 's1'}, {at: pulse(2), a: 4, b: 4, c: C.slate, until: 's1'}]} />
      {[0, 1, 2].map(i => <Lbl key={i} x={760} y={386 + i * 49} s={30} c={C.text} w={700} mono at={pulse(i)} out="s1">×2</Lbl>)}
      <CodeCard at="s1" x={960} y={250} w={860} s={30} plain title="test" lines={['#[test]', 'fn eight_times_ten() {', '    assert_eq!(octuple(10), 80);', '}']} />
      <Term at="s1" d={10} x={960} y={520} w={860} s={26} rows={[{t: 'cargo test', cmd: true, at: S.at('s1', 14)}, {t: 'test eight_times_ten ... ok', at: '11.5s', c: M.ok}]} />
      {/* the i8 line (recurring element 4) */}
      {S.on('11.5s') ? (
        <Svg style={{opacity: S.lin('11.5s', 14) * flatO}}>
          <IntLine x={LX} y={LY} w={LW} min={LMIN} max={LMAX} ticks={[-128, -96, 0, 10, 20, 80, 127, 160].filter(t => (t !== 20 || S.on('s2')) && (t !== -96 || S.on('22.2s')) && (t !== 160 || S.on('16.3s')))} label="i8" />
          <Ruler a={sx1(-128)} b={sx1(127)} y={LY} h={24} c={C.blue} />
          {haze > 0 ? <g opacity={haze}>
            {Array.from({length: 120}, (_, i) => -128 + i * 2.13).filter(v => Math.abs(v - 10) > 4 && Math.abs(v - 20) > 4).map(v => <circle key={v} cx={sx1(v)} cy={LY + ((v * 7) % 13) - 6} r={5} fill={rgba(C.slate, 0.55)} />)}
            <text x={sx1(-70)} y={LY - 46} fill={C.slate} fontFamily={FONT} fontWeight={700} fontSize={30} textAnchor="middle">untested</text>
          </g> : null}
          {/* 10: one input, tried */}
          <path d={`M${sx1(10)},${LY - 14} Q${(sx1(10) + sx1(80)) / 2},${LY - 110} ${sx1(80)},${LY - 16}`} fill="none" stroke={M.ok} strokeWidth={4} strokeDasharray="6 8" opacity={S.lin('11.5s', 14, 8)} />
          <circle cx={sx1(10)} cy={LY} r={14} fill={M.ok} />
          <circle cx={sx1(80)} cy={LY} r={10} fill="none" stroke={M.ok} strokeWidth={4} opacity={S.lin('11.5s', 14, 8)} />
          {/* 20, and where its result goes */}
          {S.on('s2') ? <>
            <circle cx={sx1(20)} cy={LY} r={14} fill={red ? M.bad : C.amber} />
            {S.on('16.3s') ? <line x1={sx1(127)} y1={LY - 50} x2={sx1(127)} y2={LY + 20} stroke={S.on('17.9s') ? M.bad : C.dim} strokeWidth={5} /> : null}
            {S.on('16.3s') && !S.on('21.0s') ? <circle cx={resX} cy={LY - 30} r={14} fill={C.amber} /> : null}
            {S.on('16.3s') ? <circle cx={sx1(160)} cy={LY} r={10} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="4 4" /> : null}
            {S.on('22.2s') ? <circle cx={sx1(-96)} cy={LY - 30} r={14} fill={red ? M.bad : C.amber} /> : null}
            {S.on('24.3s') ? <circle cx={sx1(127)} cy={LY} r={14} fill={red ? M.bad : C.amber} /> : null}
          </> : null}
        </Svg>
      ) : null}
      <Lbl x={sx1(10) - 250} y={LY - 110} s={26} c={M.ok} at="11.5s" d={10} out="21.0s">one input, tried</Lbl>
      <Lbl x={sx1(127) - 260} y={LY - 120} s={28} c={M.bad} w={700} at="17.9s" out="21.0s">8 × 20 = 160 &gt; 127</Lbl>
      <Lbl x={sx1(-96) - 60} y={LY - 120} s={28} c={red ? M.bad : C.amber} w={700} at="22.2s">release build: −96</Lbl>
      <Lbl x={sx1(127) - 420} y={LY + 70} s={26} c={M.bad} mono at="24.3s">attempt to add with overflow</Lbl>
      <Lbl x={sx1(127) - 220} y={LY + 106} s={24} c={C.dim} at="24.3s" d={6}>debug build: panics</Lbl>
      {/* the wrap: the line bent round a cylinder so 127 meets −128 at the back */}
      {cylOn ? (
        <Fx x={(sx1(-128) + sx1(127)) / 2 - TW / 2} y={LY - TH / 2} w={TW} h={TH} style={{opacity: cylO, transform: 'translateY(50px) scale(1.45)'}}
          effects={[cylinder({radius: TW / (2 * Math.PI), rotation: lerp(0, -135, wrapP), rotationX: 26, shading: 0.45, render: 'both'})]}>
          <Wrap v={v20} dotC={C.amber} />
        </Fx>
      ) : null}
      {cylOn ? <Lbl x={sx1(-128) + 40} y={LY - 230} s={26} c={C.dim} at="21.0s">127 meets −128 at the back</Lbl> : null}
      <Lbl x={100} y={950} s={34} c={C.text} w={700} at="s3">Passes its test. Has a bug the test never tried.</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F02 Checked for every input
const Y1 = 440, Y2 = 800, BX = 200, BW = 1520, BMIN = -140, BMAX = 140;
const sx2 = mkScale(BX, BW, BMIN, BMAX);
const INPUTS = Array.from({length: 32}, (_, i) => i - 16);

export const F02: React.FC = () => {
  const S = useS();
  const g = S.on('1.8s');
  const fly = S.ease('3.8s', 24);
  const allP = S.lin('24.9s', S.at('26.6s') - S.at('24.9s'));
  const hop = S.ease('23.7s', 14);
  const trailOn = S.on('24.9s') && !S.on('26.6s', 20);
  const band = S.ease('26.6s', 12);
  const bandOut = S.lin('32.8s', 12);
  const dotsO = S.lin('21.8s', 10) * (1 - bandOut);
  const Dots: React.FC = () => (
    <svg width={1920} height={560} style={{position: 'absolute', left: 0, top: 0}}>
      {INPUTS.map((v, i) => {
        const appear = S.lin('21.8s', 6, i * 0.6);
        let y = Y1, x = sx2(v);
        if (v === 3 && S.on('23.7s')) y = lerp(Y1, Y1 + 120, hop);
        if (S.on('24.9s')) { const p = clamp01(allP); y = lerp(v === 3 ? Y1 + 120 : Y1, Y2, p); x = lerp(sx2(v), sx2(8 * v), p); }
        return <circle key={v} cx={x} cy={y - 380} r={9} fill={v === 3 && S.on('23.7s') && !S.on('24.9s') ? C.amber : C.violet} opacity={appear} />;
      })}
    </svg>
  );
  return (
    <>
      <Hd out="32.8s">Checked for every input</Hd>
      <CodeCard x={100} y={250} w={860} s={32} gut out="s3" lines={[
        {t: 'verus! {', at: '1.8s'},
        {t: 'fn octuple(x1: i8) -> i8', m: g ? 'e' : ''},
        {t: '    requires -16 <= x1 < 16,', m: 's', at: '14.0s'},
        {t: '{', m: g ? 'e' : ''},
        {t: '    let x2 = x1 + x1;', m: g ? 'e' : ''},
        {t: '    let x4 = x2 + x2;', m: g ? 'e' : ''},
        {t: '    x4 + x4', m: g ? 'e' : ''},
        {t: '}', m: g ? 'e' : ''},
        {t: '} // verus!', at: '1.8s'},
      ]} marks={[
        {at: '9.1s', line: 5, a: 13, b: 20, wave: true, out: '19.6s'},
        {at: S.at('9.1s', 5), line: 6, a: 13, b: 20, wave: true, out: '19.6s'},
        {at: '9.4s', line: 7, a: 4, b: 11, wave: true, out: '19.6s'},
      ]} />
      {/* a copy of the function goes into the solver (recurring element 1) */}
      <Z3 at="3.8s" d={-12} x={1500} y={250} s={0.9} out="s3" busy={['3.8s', '9.1s']} />
      {S.on('3.8s') && fly < 1 ? (
        <div style={{position: 'absolute', left: lerp(300, 1560, fly), top: lerp(420, 236, fly), width: 300, padding: '10px 14px', borderRadius: 10, background: '#111318', border: `2px solid ${C.blue}`, transform: `scale(${lerp(1, 0.35, fly)})`, transformOrigin: '0 0', opacity: 1 - fly * 0.6, fontFamily: MONO, fontSize: 24, color: C.text}}>fn octuple(…)</div>
      ) : null}
      <In at="s1" out="s2" x={1010} y={300} w={300}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '12px 26px', borderRadius: 12, border: `2px solid ${C.line}`, background: C.panel, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>▶ run</div>
        <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 10}}>never pressed</div>
      </In>
      <Ill x={1010} y={460} at="s1" out="s2" />
      {!S.on('s2') ? null : null}
      <ErrBlock at="9.4s" out="19.6s" x={100} y={740} w={1000} msg="possible arithmetic underflow/overflow" src="    let x2 = x1 + x1;" caret={[13, 7]}
        extra={[{t: '… and under x2 + x2 and x4 + x4', c: C.dim}]} results={[1, 1]} />
      <Mark at="19.6s" out="s3" x={890} y={306} s={50} kind="ok" />
      <In at="19.6s" out="s3" x={100} y={760} w={1000}><Results v={2} e={0} s={28} /></In>
      {/* every allowed input, at once */}
      {S.on('s3') ? (
        <Svg style={{opacity: S.lin('s3', 12) * (1 - bandOut)}}>
          <IntLine x={BX} y={Y1} w={BW} min={BMIN} max={BMAX} ticks={[-128, -16, 15, 127]} label="x1" labelC={C.violet} />
          <IntLine x={BX} y={Y2} w={BW} min={BMIN} max={BMAX} ticks={[-128, 0, 127]} label="8 × x1" labelC={C.violet} />
          <Ruler a={sx2(-128)} b={sx2(127)} y={Y1} h={14} c={C.blue} o={0.6} />
          <Ruler a={sx2(-128)} b={sx2(127)} y={Y2} h={14} c={C.blue} o={0.6} />
          {band > 0 ? <rect x={sx2(-128)} y={Y2 - 22} width={(sx2(120) - sx2(-128)) * band} height={44} rx={10} fill={rgba(M.ok, 0.35)} stroke={M.ok} strokeWidth={3} /> : null}
        </Svg>
      ) : null}
      <Lbl x={sx2(-16) - 40} y={Y1 - 80} s={28} c={C.violet} w={700} at="21.8s" out="32.8s">32 allowed inputs: −16 … 15</Lbl>
      <Lbl x={sx2(3) + 24} y={Y1 + 100} s={26} c={C.amber} at="23.7s" out="24.9s">one by one?</Lbl>
      <Ill x={sx2(3) + 24} y={Y1 + 140} at="23.7s" out="24.9s" />
      <Lbl x={sx2(-128)} y={Y2 + 70} s={30} c={M.ok} w={700} at="26.6s" out="32.8s">every one lands in −128 … 120: inside i8</Lbl>
      {S.on('21.8s') && !S.on('32.8s', 12) ? (
        <Fx x={0} y={380} w={1920} h={560} style={{opacity: dotsO}} effects={trailOn ? [lightTrail({direction: 90, distance: 140 * Math.sin(Math.PI * clamp01(allP)) + 10, intensity: 1.6, decay: 0.93, samples: 40, color: C.violet})] : []}>
          <Dots />
        </Fx>
      ) : null}
      {/* the title */}
      <In at="33.6s" x={0} y={380} w={1920} from="pop">
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 112, fontWeight: 800, color: C.text}}>Three Kinds of Code</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 30, marginTop: 30}}>
          {[M.ex, M.sp, M.pf].map((c, i) => <div key={i} style={{width: 150 * S.ease('33.6s', 16, 6 + i * 5), height: 14, borderRadius: 7, background: c}} />)}
        </div>
      </In>
    </>
  );
};
