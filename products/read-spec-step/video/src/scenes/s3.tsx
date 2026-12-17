// Scenes for section 3: Result: checked execution (S3-1 the fingerpost, S3-2 the stile, S3-3 tape across two arms)
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {P} from '../palette';
import {Fingerpost, armTip, Lbl, VChip, LeanLine, Walker, txt, lerp, clamp01, mix, useF, MONOF, TAN} from '../motifs';

// ================================================================ S3-1 Three outcomes
export const F12: React.FC = () => {
  const {S, fi} = useF();
  const PX = 840, GY = 910;
  const sw = (k: string) => (S.on(k) ? S.ease(k, 16) : 0);
  const arms = {
    ok: {show: sw('8.00s'), color: fi('10.00s', 10), label: fi('10.00s', 10)},
    fail: {show: sw('8.00s'), color: fi('12.00s', 10), label: fi('12.00s', 10)},
    div: {show: sw('8.00s'), color: fi('14.08s', 10), label: fi('14.08s', 10)},
  };
  const okT = armTip(PX, GY, 1, 'ok'), failT = armTip(PX, GY, 1, 'fail'), divT = armTip(PX, GY, 1, 'div');
  const tags = [['19.68s', 'integerOverflow'], ['20.64s', 'arrayOutOfBounds'], ['22.00s', 'divisionByZero'], ['23.88s', 'assertionFailure'], ['25.28s', 'panic']];
  const curl = S.on('27.84s') ? S.ease('27.84s', 40) : 0;
  const cx = divT.x + 190, cy = divT.y + 90;
  // the div path: out from the tip, round a loop that thins
  const loopPts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const ang = -Math.PI / 2 + t * Math.PI * 3.2;
    const r = 80 * (1 - 0.55 * t);
    loopPts.push(`${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`);
  }
  return (
    <>
      <H color={C.green} at="0.00s">Three outcomes</H>
      <Illus x={100} y={960} t="illustration" at="2.48s" />
      <Svg>
        {S.on('2.48s') ? <g opacity={fi('2.48s', 12)}>
          <Fingerpost id="f12" x={PX} y={GY} arms={arms} plate={S.on('6.00s') ? 'Result' : undefined} plateO={fi('6.00s', 10)} plateGlow={fi('32.24s', 14)} />
        </g> : null}
        {/* ok: the path goes on */}
        <path d={`M${okT.x + 10},${okT.y} C${okT.x + 150},${okT.y - 10} ${okT.x + 300},${okT.y - 60} ${okT.x + 520},${okT.y - 70}`} fill="none" stroke={C.green} strokeWidth={5} strokeDasharray="14 10" opacity={fi('10.00s', 12, 6)} />
        {/* fail: strings for the tags */}
        {tags.map(([k], i) => <line key={i} x1={failT.x - 236} y1={i ? failT.y + 70 + (i - 1) * 58 + 24 : failT.y + 20} x2={failT.x - 236} y2={failT.y + 70 + i * 58 + 24} stroke={rgba(C.red, 0.6)} strokeWidth={2.5} opacity={fi(k, 8)} />)}
        {/* div: the path that never comes out */}
        {curl > 0 ? (
          <g>
            <path d={`M${divT.x + 6},${divT.y} Q${cx - 40},${divT.y - 10} ${cx},${cy - 80}`} fill="none" stroke={C.dim} strokeWidth={5} />
            <polyline points={loopPts.slice(0, Math.max(2, Math.round(60 * curl))).join(' ')} fill="none" stroke={C.dim} strokeWidth={5} strokeLinecap="round" strokeDasharray="1 0" opacity={0.9} />
            {[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={cx + (i - 2) * 50} cy={cy + 10 + (i % 2) * 20} rx={90} ry={40} fill={rgba('#c8d0ea', 0.07 * curl)} />)}
          </g>
        ) : null}
      </Svg>
      {tags.map(([k, t], i) => (
        <In key={i} at={k} x={failT.x - 220} y={failT.y + 70 + i * 58} from="down">
          <div style={{display: 'inline-block', padding: '4px 14px', borderRadius: 10, border: `2px solid ${C.red}`, background: rgba(C.red, 0.12), ...txt(28, 700, C.red, true)}}>{t}</div>
        </In>
      ))}
      <Lbl x={okT.x + 300} y={okT.y - 120} s={28} c={C.green} italic o={fi('10.00s', 10, 10)}>the path goes on</Lbl>
      <Lbl x={cx + 120} y={cy - 20} s={30} c={C.dim} italic o={fi('30.00s', 12)}>runs forever</Lbl>
      <In at="2.48s" x={PX + 40} y={GY - 82} w={210} h={70} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>f args</div>
      </In>
      <Lbl x={1500} y={930} center width={760} s={34} c={C.text} w={700} o={fi('35.68s', 12)}>every possible failure is in the type</Lbl>
    </>
  );
};

// ================================================================ S3-2 do, and the arrow that can stop
export const F13: React.FC = () => {
  const {S, fi, fo} = useF();
  const PX0 = 100, PY0 = 300, s = 36, cw = s * 0.6, TX = PX0 + 40;
  const LY = [380, 530, 640];
  const L = ['def sum_three (a b c : U32) : Result U32 := do', '  let ab ← a + b', '  ab + c'];
  const col = (n: number) => TX + n * cw;
  const SX = col(9.5), SY = LY[1] - 34; // the stile, standing over ←
  // token 1 (s1): to the stile, through, named, on to line 3
  const a1 = S.on('9.80s') ? S.ease('9.80s', 40) : 0;
  const a2 = S.on('13.76s') ? S.ease('13.76s', 24) : 0;
  const t1x = a2 > 0 ? lerp(col(16) + 30, col(4), a2) : lerp(col(1), col(16) + 30, a1);
  const t1y = a2 > 0 ? lerp(SY + 4, LY[2] - 20, a2) : SY + 4 - Math.max(0, 1 - Math.abs((t1x - SX) / 40)) * 22;
  const t1o = fi('9.80s', 8) * fo('s2', 10);
  // token 2: stopped at the stile, out by the red arm
  const FPX = 640, FPY = 1000, FSC = 0.42;
  const failT = armTip(FPX, FPY, FSC, 'fail');
  const b1 = S.on('21.44s') ? S.ease('21.44s', Math.round((24.64 - 21.44) * 30)) : 0;
  const b2 = S.on('24.64s') ? S.ease('24.64s', 34, 6) : 0;
  let t2x = lerp(col(1), SX - 30, b1), t2y = SY + 4;
  if (b2 > 0) {
    if (b2 < 0.5) { const u = b2 / 0.5; t2x = lerp(SX - 30, FPX, u); t2y = lerp(SY + 4, failT.y, u); }
    else { const u = (b2 - 0.5) / 0.5; t2x = lerp(FPX, failT.x - 40, u); t2y = failT.y; }
  }
  const shut = fi('24.64s', 8);
  const line3Dim = S.on('16.96s') ? 1 - 0.7 * S.lin('16.96s', 12) : 1;
  // turbulentDisplace on line 2, about 1.2 s from "overflows."
  const tw = S.on('24.64s') ? clamp01(S.lin('24.64s', 36)) : 0;
  const twAmt = Math.sin(Math.PI * tw) * 26;
  const twOn = S.on('24.64s') && tw < 1 && twAmt > 0.05;
  return (
    <>
      <H color={C.green} at="0.00s">do, and the arrow that can stop</H>
      <In at="2.64s" x={PX0} y={PY0} w={1100} h={400} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.violet, 0.5)}`, borderLeft: `8px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
          <div style={{height: 52, display: 'flex', alignItems: 'center', padding: '0 24px', borderBottom: `1px solid ${rgba(C.line, 0.9)}`, ...txt(27, 700, C.dim)}}>Lean · example</div>
        </div>
      </In>
      {S.on('2.64s') ? (
        <div style={{opacity: fi('2.64s', 10)}}>
          <LeanLine x={TX} y={LY[0] - 4} t={L[0]} s={s} spans={S.on('4.80s') ? [{l: 0, a: 15, b: 20, c: mix(P.code, C.gold, fi('4.80s', 8))}] : []} />
          <Fx x={TX - 20} y={LY[1] - 10} w={760} h={70} effects={twOn ? [turbulentDisplace({displacement: 'turbulent', amount: Math.max(-200, Math.min(200, twAmt)), size: 40, complexity: 2, evolution: (S.f - S.at('24.64s')) * 14, seed: 3, pinning: 'none'})] : []}>
            <LeanLine x={20} y={6} t={L[1]} s={s} spans={S.on('24.64s') ? [{l: 1, a: 2, b: L[1].length, c: mix(P.code, C.red, shut)}] : []} />
          </Fx>
          <LeanLine x={TX} y={LY[2] - 4} t={L[2]} s={s} o={line3Dim} />
        </div>
      ) : null}
      {/* the stile over ← */}
      {S.on('7.92s') ? (
        <Svg>
          <g transform={`translate(${SX},${SY}) scale(${S.sp('7.92s')})`} opacity={fi('7.92s', 8)}>
            <line x1={-26} y1={-34} x2={-26} y2={30} stroke={TAN} strokeWidth={6} strokeLinecap="round" />
            <line x1={26} y1={-34} x2={26} y2={30} stroke={TAN} strokeWidth={6} strokeLinecap="round" />
            <line x1={-40} y1={6} x2={40} y2={6} stroke={TAN} strokeWidth={6} strokeLinecap="round" />
            {shut > 0 ? <g opacity={shut}><line x1={-30} y1={-30} x2={30} y2={26} stroke={C.red} strokeWidth={7} strokeLinecap="round" /><line x1={30} y1={-30} x2={-30} y2={26} stroke={C.red} strokeWidth={7} strokeLinecap="round" /></g> : null}
          </g>
          {t1o > 0 && !S.on('12.72s') ? <g opacity={t1o}><Walker x={t1x} y={t1y - 30} r={13} /></g> : null}
          {S.on('21.44s') ? <g opacity={fi('21.44s', 8) * fo('26.40s', 10)}><circle cx={t2x} cy={t2y - 30} r={13} fill={b2 > 0.5 ? C.red : '#ffffff'} stroke={C.bg} strokeWidth={3} /></g> : null}
          {S.on('24.64s') ? <g opacity={fi('24.64s', 10)}>
            <Fingerpost id="f13" x={FPX} y={FPY} sc={FSC} arms={{ok: {color: 0.4, label: 0}, fail: {glow: fi('25.20s', 10), label: 0}, div: {color: 0.4, label: 0}}} />
          </g> : null}
        </Svg>
      ) : null}
      {t1o > 0 && S.on('12.72s') ? <VChip x={t1x} y={t1y - 30} c={C.gold} s={28} o={t1o} solid>ab</VChip> : null}
      <Lbl x={PX0 + 1130} y={LY[2] - 6} s={30} c={C.dim} italic o={fi('16.96s', 10) * fo('20.56s', 8)}>skipped if line 2 fails</Lbl>
      {/* example values */}
      <Lbl x={1260} y={300} s={34} mono c={C.amber} w={700} o={fi('20.56s', 10)}>a = 4,000,000,000</Lbl>
      <Lbl x={1260} y={356} s={34} mono c={C.amber} w={700} o={fi('21.44s', 10)}>b = 500,000,000</Lbl>
      <Illus x={1260} y={420} t="for example" at="20.56s" />
      <Lbl x={1260} y={490} s={30} mono c={C.red} w={700} o={fi('24.64s', 10)}>a + b = 4,500,000,000</Lbl>
      <Lbl x={1260} y={536} s={30} mono c={C.slate} w={600} o={fi('24.64s', 10, 6)}>U32.max = 4,294,967,295</Lbl>
      <Lbl x={failT.x - 60} y={failT.y - 26} s={30} mono c={C.red} w={700} o={fi('25.20s', 10)} style={{transform: 'translateX(-100%)'}}>fail integerOverflow</Lbl>
      <Lbl x={PX0 + 1130} y={LY[2] - 6} s={30} c={C.dim} italic o={fi('26.64s', 10)}>never runs</Lbl>
    </>
  );
};

// ================================================================ S3-3 massert, and the job of a spec
export const F14: React.FC = () => {
  const {S, fi, fo} = useF();
  const PX = 1420, GY = 950, sc = 0.72;
  const failT = armTip(PX, GY, sc, 'fail'), divT = armTip(PX, GY, sc, 'div'), okT = armTip(PX, GY, sc, 'ok');
  const pre = fi('24.32s', 12);
  return (
    <>
      <H color={C.green} at="0.00s">massert, and the job of a spec</H>
      <In at="1.92s" x={120} y={260} w={900} from="up">
        <div style={{position: 'relative', display: 'inline-block', padding: '14px 30px', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.violet, 0.5)}`, borderLeft: `8px solid ${C.violet}`}}>
          <LeanLine x={30} y={14} t="massert (x = 1#i32)" s={52} />
          <div style={{visibility: 'hidden', fontFamily: MONOF, fontSize: 52, lineHeight: 1.3, whiteSpace: 'pre'}}>massert (x = 1#i32)</div>
        </div>
      </In>
      <Lbl x={150} y={400} s={36} mono c={C.green} w={700} o={fi('3.44s', 10)}>true ⇒ ok ()</Lbl>
      <Lbl x={150} y={456} s={36} mono c={C.red} w={700} o={fi('6.08s', 10)}>false ⇒ fail<span style={{opacity: fi('8.52s', 10)}}> assertionFailure</span></Lbl>
      {/* the job of a spec */}
      <In at="s1" x={120} y={600} w={900}>
        <div style={{...txt(34, 800, C.gold)}}>the job of a specification</div>
        <div style={{...txt(30, 600, C.text), marginTop: 14, opacity: fi('14.88s', 10)}}>for the inputs you allow:</div>
        <div style={{...txt(30, 600, C.text), marginTop: 10, opacity: fi('15.84s', 10)}}>· the <span style={{color: C.red, fontFamily: MONOF}}>fail</span> exit is never taken</div>
        <div style={{...txt(30, 600, C.text), marginTop: 10, opacity: fi('16.96s', 10)}}>· the <span style={{color: C.dim, fontFamily: MONOF}}>div</span> exit is never taken</div>
        <div style={{...txt(30, 600, C.text), marginTop: 10, opacity: fi('21.28s', 10)}}>· say what comes out of the <span style={{color: C.green, fontFamily: MONOF}}>ok</span> exit</div>
      </In>
      <Svg>
        {S.on('s1') ? <g opacity={fi('s1', 12)}>
          <Fingerpost id="f14" x={PX} y={GY} sc={sc} arms={{ok: {}, fail: {tape: S.on('15.84s') ? S.ease('15.84s', 14) : 0}, div: {tape: S.on('16.96s') ? S.ease('16.96s', 14) : 0}}} />
        </g> : null}
        {/* the trailhead board */}
        {S.on('14.88s') ? <g opacity={fi('14.88s', 10)}>
          <line x1={PX - 330} y1={GY} x2={PX - 330} y2={GY - 90} stroke={TAN} strokeWidth={6} />
          <line x1={PX - 90} y1={GY} x2={PX - 90} y2={GY - 90} stroke={TAN} strokeWidth={6} />
          <rect x={PX - 380} y={GY - 160} width={340} height={84} rx={10} fill="#2a2418" stroke={TAN} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Lbl x={PX - 210} y={GY - 140} center width={330} s={30} c={TAN} w={700} o={fi('14.88s', 10) * (1 - pre)}>inputs you allow</Lbl>
      <Lbl x={PX - 210} y={GY - 140} center width={330} s={32} c={C.gold} w={800} o={pre}>preconditions</Lbl>
      <Lbl x={okT.x - 40} y={okT.y - 86} center width={300} s={28} c={C.gold} w={700} o={fi('21.28s', 10)}>
        <span style={{display: 'inline-block', padding: '2px 14px', border: `2px dashed ${C.gold}`, borderRadius: 8}}>what comes out</span>
      </Lbl>
      <Lbl x={failT.x + 10} y={failT.y + 40} s={26} c={C.amber} w={700} italic o={fi('26.08s', 10)}>ruled out</Lbl>
      <Lbl x={divT.x - 130} y={divT.y + 40} s={26} c={C.amber} w={700} italic o={fi('26.08s', 10, 4)}>ruled out</Lbl>
    </>
  );
};
