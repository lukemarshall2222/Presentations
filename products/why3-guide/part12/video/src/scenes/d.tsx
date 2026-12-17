// Chapter 4: running WhyML yourself.
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, In, T, H, Svg, Ring, rgba, rnd, useS} from '../kit';
import {Fx, Illus, Code, W, B, Lb, MiniLadder, M, useBump, lerp, INK} from './_shared';
import {ARR, TALLY, CROWNS, REAL_SINGLE, REAL_DEFAULT} from '../model';

// ---------------------------------------------------------------- S0401 A gumball machine
const GUM = ['#ff6b7a', '#ffcf5c', '#5b9dff', '#4fb37a', '#b08cff', '#ff9d4d'];
// the globe's gumballs: rows packed to the width of the globe at their height
const BALLS: [number, number][] = [0, 1, 2, 3, 4, 5].flatMap(row => {
  const yy = 170 - row * 42, half = Math.sqrt(Math.max(0, 204 * 204 - (Math.abs(yy) + 16) ** 2)), n = Math.max(1, Math.floor((2 * half) / 46));
  return Array.from({length: n}, (_, c) => [(c - (n - 1) / 2) * 46, yy] as [number, number]);
});
export const S0401: React.FC = () => {
  const S = useS();
  const cmd = "$ why3 execute myfile.mlw --use=Mod1 'f 42'", cs = 34, cw = cs * 0.6, x0 = 100 + 28, y0 = 262;
  const under = (a: number, b: number, k: string, c: string, t: string, dx = 0) => {
    const p = S.ease(k, 12); if (p <= 0) return null;
    const x = x0 + a * cw, w = (b - a) * cw;
    return <React.Fragment key={k}><B x={x} y={y0 + 78} w={w * p} h={6} style={{background: c, borderRadius: 3}} /><Lb at={k} d={4} x={x + w / 2 - 160 + dx} y={y0 + 102} w={320} center s={30} c={c} wt={700}>{t}</Lb></React.Fragment>;
  };
  const run = Math.max(0, Math.min(S.f, S.at('done')) - S.at('call', 22));
  const coin = S.ease('call', 22), drop = S.sp('done', 2, {damping: 11}), pop = S.ease('done', 18, 22);
  const gx = 1500, gy = 470;
  return (
    <>
      <H color={W.proved}>why3 execute</H>
      <MiniLadder i={2} />
      <B x={100} y={y0}><Code lang="shell" code={cmd} size={cs} w={990} style={{paddingBottom: 30}} /></B>
      {under(15, 25, 'file', C.gold, 'file')}{under(26, 36, 'use', C.violet, 'module to use')}{under(37, 43, 'expr', C.teal, 'expression', 34)}
      <B x={100} y={420}><Code lang="plain" code={'why3 execute [options] <file> <expr>'} size={30} w={990} title="general form" /></B>
      <Svg>
        <path d={`M${gx - 150},${gy + 190} H${gx + 150} L${gx + 180},960 H${gx - 180} Z`} fill="#a8352f" stroke="#5f1a17" strokeWidth={6} strokeLinejoin="round" />
        <circle cx={gx} cy={gy} r={212} fill={rgba('#dfe9ff', 0.14)} stroke={rgba('#dfe9ff', 0.7)} strokeWidth={6} />
        {BALLS.map(([bx, yy], i) => {
          const amp = run > 0 && S.f < S.at('done', 10) ? 1 : 0;
          const j = amp * 15;
          return <circle key={i} cx={gx + bx + j * Math.sin(S.f / 3 + i * 2.1)} cy={gy + yy - 4 + j * Math.cos(S.f / 2.6 + i * 1.7)} r={21} fill={GUM[Math.floor(rnd('g' + i) * 6)]} stroke="rgba(0,0,0,0.3)" strokeWidth={2} />;
        })}
        <rect x={gx - 120} y={gy - 236} width={240} height={34} rx={14} fill="#a8352f" stroke="#5f1a17" strokeWidth={5} />
        <rect x={gx - 6} y={704} width={12} height={46} rx={4} fill="#1a0a09" />
        <g transform={`rotate(${run * 7} ${gx} 796)`}><circle cx={gx} cy={796} r={40} fill="#d8deed" stroke="#5f6d97" strokeWidth={5} /><rect x={gx - 52} y={787} width={104} height={18} rx={8} fill="#8a94ad" stroke="#5f6d97" strokeWidth={3} /></g>
        <rect x={gx - 66} y={862} width={132} height={74} rx={14} fill="#1a0a09" stroke="#5f1a17" strokeWidth={5} />
        {coin > 0 && coin < 1 ? <g transform={`translate(${lerp(1010, gx, coin)} ${lerp(600, 727, coin)}) scale(${coin > 0.86 ? (1 - coin) * 7 : 1} 1)`}><circle r={52} fill="#ffcf5c" stroke="#a87c18" strokeWidth={6} /><text textAnchor="middle" y={11} fontFamily={MONO} fontWeight={800} fontSize={30} fill={INK}>f 42</text></g> : null}
        {S.on('done') ? <g transform={`translate(${lerp(gx, 1150, S.ease('done', 22, 4))} ${lerp(880, 800, drop)})`} opacity={1 - pop}><circle r={38} fill="#f1f4ff" /><path d="M-38,0 A38,38 0 0 0 38,0 Z" fill={W.proved} /></g> : null}
      </Svg>
      <Illus x={1100} y={916} />
      {pop > 0 ? (
        <B x={100} y={640} w={990} style={{opacity: pop, transform: `scale(${0.85 + 0.15 * pop})`, transformOrigin: '100% 60%', background: rgba(W.proved, 0.12), border: `4px solid ${W.proved}`, borderRadius: 60, padding: '34px 60px'}}>
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>result: …</div>
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, marginTop: 18}}>globals: …</div>
          <div style={{fontSize: 30, color: C.dim, marginTop: 14}}>every global mutable variable the call changed</div>
        </B>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- the skittles (S0402 and S0403)
const SX = (i: number) => 1090 + i * 80, SB = 724, SH = (v: number) => (v ? 34 + v * 26 : 12);
const Skittles: React.FC<{show: number; tally?: number}> = ({show, tally = 0}) => {
  const pt = (i: number) => [SX(i), SB - SH(ARR[i]) - 44] as const;
  const n = Math.floor(tally), seen = Math.min(n, ARR.length);
  const k = CROWNS.filter(i => i < tally), ci = k.at(-1), prev = k.at(-2);
  const cp = ci === undefined ? 0 : Math.min(1, (tally - ci) * 1.2);
  return (
    <div style={{opacity: show, color: C.text}}>
      <Svg>
        <line x1={1040} y1={SB + 4} x2={1860} y2={SB + 4} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
        {ARR.map((v, i) => {
          const h = SH(v), x = SX(i), t = SB - h;
          return (
            <g key={i}>
              {v ? <path d={`M${x - 20},${SB} C${x - 34},${SB - h * 0.35} ${x - 26},${SB - h * 0.55} ${x - 13},${t + 30} C${x - 20},${t + 4} ${x - 10},${t} ${x},${t} C${x + 10},${t} ${x + 20},${t + 4} ${x + 13},${t + 30} C${x + 26},${SB - h * 0.55} ${x + 34},${SB - h * 0.35} ${x + 20},${SB} Z`} fill="#f3ead6" stroke="#8f7d56" strokeWidth={3} />
                : <ellipse cx={x} cy={SB - 5} rx={28} ry={8} fill="#f3ead6" stroke="#8f7d56" strokeWidth={3} />}
              {v >= 2 ? <rect x={x - 13} y={t + 27} width={26} height={8} fill="#c8453d" /> : null}
              <text x={x} y={SB + 48} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={i < tally ? C.gold : C.slate}>{v}</text>
            </g>
          );
        })}
        {tally > 0 ? <polyline points={ARR.map((_, i) => i).filter(i => i < seen).map(i => pt(i).join(',')).join(' ')} fill="none" stroke={rgba(W.proved, 0.75)} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" /> : null}
        {ARR.map((_, i) => i < seen ? <g key={'t' + i}><rect x={pt(i)[0] - 31} y={pt(i)[1] - 22} width={62} height={42} rx={10} fill={W.proved} /><text x={pt(i)[0]} y={pt(i)[1] + 11} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={32} fill={C.bg}>{TALLY[i]}</text></g> : null)}
        {ci !== undefined ? (() => {
          const to = [pt(ci)[0], pt(ci)[1] - 34], from = prev === undefined ? [to[0], to[1] - 60] : [pt(prev)[0], pt(prev)[1] - 34];
          const x = lerp(from[0], to[0], cp), y = lerp(from[1], to[1], cp) - (prev === undefined ? 0 : 70 * Math.sin(Math.PI * cp));
          return <path transform={`translate(${x} ${y})`} d="M-28,0 L-34,-36 L-14,-18 L0,-44 L14,-18 L34,-36 L28,0 Z" fill={C.gold} stroke="#8a6d1c" strokeWidth={3} strokeLinejoin="round" />;
        })() : null}
      </Svg>
    </div>
  );
};
const TEST = `let test () =
  let n = 10 in
  let a = make n 0 in
  a[0] <- 9; a[1] <- 5; a[2] <- 0; a[3] <- 2;  a[4] <- 7;
  a[5] <- 3; a[6] <- 2; a[7] <- 1; a[8] <- 10; a[9] <- 6;
  max_sum a n`;
const TestCode: React.FC<{hl?: number[]}> = ({hl}) => (
  <>
    <B x={70} y={250}><Code code={TEST} size={26} w={950} tag="copied from the source" hl={hl} /></B>
    <B x={70} y={574}><Code lang="shell" code={"$ why3 execute maxsum.mlw --use=MaxAndSum 'test ()'"} size={26} w={950} /></B>
  </>
);
export const S0402: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>What does test () print?</H>
      <TestCode hl={S.on('q') ? [] : S.on('fill', 110) ? [6] : S.on('fill') ? [4, 5] : S.on('code') ? [2, 3] : []} />
      <Lb at="intro" x={1040} y={252} w={820} center s={34} c={C.text}><M c={W.unknown}>max_sum a n</M> returns <b>(sum, max)</b></Lb>
      <Skittles show={S.lin('fill', 16)} />
      <Illus x={1600} y={140} at="fill" />
      <In at="q" x={1040} y={836} w={820} from="up"><div style={{textAlign: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.amber, border: `3px solid ${C.amber}`, borderRadius: 16, padding: '20px 0', whiteSpace: 'pre'}}>result: (int, int) = ( __ , __ )</div></In>
      <Ring x={545} y={780} />
    </>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const tally = S.lin('tally', 84, 6) * 10;
  return (
    <>
      <H color={W.proved}>Forty-five and ten</H>
      <TestCode />
      <Skittles show={1} tally={tally} />
      <Illus x={1600} y={140} />
      <Lb at="tally" d={92} x={1040} y={800} w={820} center s={34} c={C.text}><b style={{color: W.proved}}>sum 45</b>, <b style={{color: C.gold}}>max 10</b></Lb>
      <In at="out" x={70} y={694} from="up"><Code lang="plain" title="output" tag="example output" code={'result: (int, int) = (45, 10)\nglobals:'} size={36} w={950} hl={S.on('noprover') ? [] : S.on('glob') ? [2] : [1]} /></In>
      <Lb at="glob" d={6} x={330} y={822} s={28} c={C.dim} it>no global variable changed</Lb>
      <Lb at="noprover" x={70} y={924} w={1790} center s={38} c={W.proved} wt={800}>a quick check, before or after the proof: no prover needed</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0404 A lift bridge on the run's road
const Car: React.FC<{x: number; y: number; tag?: string}> = ({x, y, tag}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-56,-18 V-40 H-32 L-16,-66 H22 L38,-40 H56 V-18 Z" fill={C.teal} stroke="#10433e" strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-30} cy={-14} r={14} fill="#10182e" stroke={C.slate} strokeWidth={4} /><circle cx={30} cy={-14} r={14} fill="#10182e" stroke={C.slate} strokeWidth={4} />
    {tag ? <><rect x={-72} y={-112} width={144} height={38} rx={8} fill="#7f8aa6" /><text x={0} y={-84} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={27} fill={C.bg}>{tag}</text></> : null}
  </g>
);
const BX0 = 800, BX1 = 1010;
const Road: React.FC<{y: number; lift: number; car: number; tag?: string; o?: number}> = ({y, lift, car, tag, o = 1}) => (
  <Svg style={{opacity: o}}>
    <path d={`M${BX0},${y + 8} H${BX1} V${y + 50} H${BX0} Z`} fill={rgba(C.blue, 0.3)} />
    <rect x={80} y={y} width={BX0 - 80} height={26} fill="#4a5473" /><rect x={BX1} y={y} width={1380 - BX1} height={26} fill="#4a5473" />
    <g transform={`rotate(${-62 * lift} ${BX0} ${y + 10})`}><rect x={BX0} y={y} width={BX1 - BX0} height={22} fill="#b98a4e" stroke="#5d4326" strokeWidth={4} /></g>
    <rect x={BX0 - 22} y={y - 92} width={22} height={142} fill="#7f8aa6" stroke="#3f4a69" strokeWidth={4} />
    <Car x={car} y={y} tag={tag} />
  </Svg>
);
const Read: React.FC<{c: string; children?: React.ReactNode; w?: number}> = ({c, children, w = 340}) => (
  <div style={{width: w, height: 56, boxSizing: 'border-box', background: '#070b16', border: `4px solid ${c}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{children}</div>
);
export const S0404: React.FC = () => {
  const S = useS();
  const y1 = 408, y2 = 646, y3 = 884;
  const c1 = lerp(200, 1250, S.ease('true', 40, 20)), c2 = lerp(200, BX0 - 100, S.ease('false', 30, 10));
  const stat = S.lin('skip', 14) * (1 - S.lin('unless', 10));
  const c3 = lerp(lerp(lerp(200, BX0 - 100, S.ease('neither', 34, 10)), 1250, S.ease('skip', 40, 12)), BX0 - 100, S.ease('unless', 20));
  const rd = (k: string, y: number, verdict: string, c: string) => S.on(k) ? <B x={470} y={y - 152}><Read c={S.on(k, 14) ? c : C.slate}>{S.on(k, 14) ? `compute → ${verdict}` : 'compute …'}</Read></B> : null;
  return (
    <>
      <H color={C.blue}>Checking annotations as it runs</H>
      <Illus x={1600} y={140} />
      <Road y={y1} lift={0} car={c1} o={0.35 + 0.65 * S.lin('compute', 14)} /><Road y={y2} lift={S.ease('false', 18, 24)} car={c2} o={0.35 + 0.65 * S.lin('false', 10)} />
      <Road y={y3} lift={S.ease('unless', 20, 14)} car={c3} tag={S.on('skip', 30) && !S.on('unless') ? 'unchecked' : undefined} o={0.35 + 0.65 * S.lin('neither', 10)} />
      {S.on('compute') && !S.on('true') ? <B x={470} y={y1 - 152}><Read c={C.slate}>compute …</Read></B> : null}
      {rd('true', y1, 'true', W.proved)}{rd('false', y2, 'false', W.invalid)}
      {S.on('neither') ? <B x={110} y={y3 - 152}><Read c={S.on('neither', 14) ? W.unknown : C.slate}>{S.on('neither', 14) ? 'compute → ?' : 'compute …'}</Read></B> : null}
      {S.on('prover') ? (
        <Fx x={470} y={y3 - 152} w={340} h={56} effects={stat > 0.02 ? [whiteNoise({amount: 0.72 * stat, seed: Math.floor(S.f / 2) % 97})] : []}>
          <Read c={S.on('prover', 20) ? W.unknown : C.slate}>{S.on('prover', 20) ? 'rac-prover → ?' : 'rac-prover …'}</Read>
        </Fx>
      ) : null}
      <Lb at="true" d={40} x={1030} y={y1 - 146} s={30} c={W.proved} wt={800}>the run goes on</Lb>
      <Lb at="false" d={30} x={1030} y={y2 - 128} s={30} c={W.invalid} wt={800}>annotation violated:<br />execution stops</Lb>
      <Lb at="skip" d={4} out="unless" x={1030} y={y3 - 158} s={30} c={C.slate} wt={800}>skipped</Lb>
      <In at="unless" x={1030} y={y3 - 158} from="right">
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, color: C.text, fontFamily: MONO, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap'}}>
          <span style={{width: 78, height: 40, borderRadius: 20, background: W.unknown, position: 'relative', display: 'inline-block'}}><span style={{position: 'absolute', top: 4, left: lerp(4, 42, S.ease('unless', 12, 6)), width: 32, height: 32, borderRadius: 16, background: C.bg}} /></span>
          <span style={{color: W.unknown}}>--rac-fail-cannot-check</span>
        </div>
      </In>
      {/* the strip of options */}
      <In at="rac" x={1450} y={240} w={400} from="right">
        <div style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '18px 24px', color: C.text, fontFamily: FONT}}>
          <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: W.unknown}}>--rac</div>
          <div style={{fontSize: 28, color: C.slate, lineHeight: 1.4, margin: '8px 0 14px'}}>✓ assertions<br />✓ function contracts<br />✓ loop invariants</div>
          <div style={{fontSize: 28, color: C.dim, opacity: S.lin('tinv', 10), fontStyle: 'italic'}}>type invariants:<br />not checked yet</div>
        </div>
      </In>
      <In at="neither" x={1450} y={566} w={400} from="right">
        <div style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '18px 24px', fontFamily: MONO, fontSize: 28, lineHeight: 1.5, color: C.slate}}>
          {['--rac-prover', '--rac-timelimit', '--rac-memlimit', '--rac-steplimit', '--rac-try-negate'].map((t, i) => <div key={t} style={{color: i ? C.slate : W.unknown}}>{t}</div>)}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0405 A nutcracker on a real
export const S0405: React.FC = () => {
  const S = useS();
  const cx = 960, ly = 690;
  const gap = lerp(lerp(lerp(430, 260, S.ease('interval', 24, 4)), 92, S.ease('single', 26)), 3, S.ease('quad', 26));
  const jaw = (s: number) => {
    const x = cx + s * gap;
    return (
      <g key={s}>
        <path d={`M${cx + s * 26},404 C${cx + s * 250},400 ${x + s * 200},470 ${x + s * 110},${ly - 96}`} fill="none" stroke="#8a94ad" strokeWidth={34} strokeLinecap="round" />
        <path d={`M${x},${ly - 100} h${s * 150} q${s * 30},0 ${s * 30},30 v140 q0,30 ${-s * 30},30 h${-s * 150} Z`} fill="#b9c2d8" stroke="#5f6d97" strokeWidth={5} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={x} x2={x + s * 24} y1={ly - 70 + i * 35} y2={ly - 70 + i * 35} stroke="#5f6d97" strokeWidth={5} />)}
      </g>
    );
  };
  const Triple: React.FC<{k: string; x: number; v: string; t: string; c: string}> = ({k, x, v, t, c}) => (
    <In at={k} x={x} y={852} w={780} from="up"><div style={{border: `3px solid ${c}`, background: rgba(c, 0.12), borderRadius: 16, padding: '10px 24px', textAlign: 'center', color: C.text, fontFamily: FONT}}>
      <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{v}</span><span style={{fontSize: 30, marginLeft: 22}}>{t}</span></div></In>
  );
  return (
    <>
      <H color={C.violet}>Real numbers, as intervals</H>
      <Illus x={1600} y={140} />
      <Svg>
        <line x1={120} y1={ly} x2={1800} y2={ly} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
        {[-1, 1].map(jaw)}
        <circle cx={cx} cy={404} r={36} fill="#8a94ad" stroke="#5f6d97" strokeWidth={6} />
        <line x1={cx} y1={ly - 130} x2={cx} y2={ly + 126} stroke={C.gold} strokeWidth={5} />
      </Svg>
      <B x={cx - 100} y={ly - 196} w={200} style={{textAlign: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.gold}}>1/3</B>
      <Lb at="interval" d={10} x={cx - gap - 200 - 330} y={ly + 22} w={330} right s={32} c={C.slate} wt={700}>lower bound</Lb>
      <Lb at="interval" d={10} x={cx + gap + 200} y={ly + 22} s={32} c={C.slate} wt={700}>upper bound</Lb>
      <In at="three" x={80} y={250} from="left"><Code lang="plain" code={'--real=<emin>,<emax>,<prec>'} size={34} w={640} /></In>
      <Lb at="three" d={8} x={86} y={342} s={27} c={C.dim}>smallest exponent, largest exponent, precision in bits</Lb>
      <Lb at="mpfr" x={1330} y={268} s={34} c={C.teal} wt={800} style={{border: `3px solid ${C.teal}`, borderRadius: 14, padding: '10px 24px'}}>needs a Why3 built with MPFR</Lb>
      <Triple k="single" x={100} v={`--real=${REAL_SINGLE}`} t="single precision" c={C.blue} />
      <Triple k="quad" x={920} v={REAL_DEFAULT} t="quadruple (default)" c={C.violet} />
      <Lb at="quad" d={16} x={100} y={948} w={1720} center s={28} c={W.unknown} it>corrected: the default is quadruple precision (binary128), not x87 long double</Lb>
    </>
  );
};
