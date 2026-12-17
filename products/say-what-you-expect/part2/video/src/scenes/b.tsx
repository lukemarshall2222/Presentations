// All at once (2, 3); What gets printed.
import React from 'react';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, termGeom} from '../rustkit';
import {Lab, Illus, Val, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {Defs, StageFront, Person, MicStand, Strip, Gobo, Ribbon, Headphones, Cable, Beam, Plug, Tx, MONOF, dedent, mix} from '../world';
import {Verdict} from '../verdict';
import {WRITES_ONE, WRITES_TWO, CLASH_FAIL, ONE_FAILED, TWO_OK, PRINTS_FN, PRINTS_HEAD, PRINTS_FAIL, PRINTS_SUCC} from '../code';
import {Cmd} from './a';
import {whiteNoise} from '@remotion/effects/white-noise';
import {regionBlur} from '@remotion/effects/region-blur';

/** The headline steps aside for a pause question and comes back after the ring. */
export const PauseHead: React.FC<{children: React.ReactNode; color?: string}> = ({children, color}) => {
  const S = useS();
  const after = useAfterGap();
  return <div style={{opacity: Math.max(1 - S.lin('q', 8, -4), after)}}><H color={color}>{children}</H></div>;
};

// ------------------------------------------------------------------ S0202 One file, two tests (pause)
export const S0202: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.45);
  const FY = 880, mx = 960;
  const l1 = S.sp('ans', 4) * (S.on('ans', 4) ? 1 : 0) * (1 - 0.7 * S.ease('wrote', 14)) + 0.7 * S.ease('found', 14);
  const l2 = S.on('wrote', 12) ? S.sp('wrote', 12) * (1 - 0.8 * S.ease('found', 16)) : 0;
  const ask1 = S.on('one') ? interpolate(S.f, [S.at('one'), S.at('one', 12), S.at('one', 34), S.at('one', 48)], [0, 1, 1, 0], CL) : 0;
  const ask2 = S.on('two') ? interpolate(S.f, [S.at('two'), S.at('two', 12), S.at('two', 34), S.at('two', 48)], [0, 1, 1, 0], CL) : 0;
  const N0 = S.at('wrote', 44), nz = interpolate(S.f, [N0, N0 + 5, N0 + 17, N0 + 24], [0, 1, 1, 0], CL);
  const word = S.f >= N0 + 11 ? 'two' : S.on('ans', 26) ? 'one' : '';
  const fly = (k: string, d: number, w: string, sx: number) => { // a word on its way: mouth, mic, down into the file
    if (!S.on(k, d)) return null;
    const p = S.lin(k, 22, d);
    if (p >= 1) return null;
    const x = p < 0.4 ? mix(sx, mx, p / 0.4) : mx, y = p < 0.4 ? mix(540, 560, p / 0.4) : mix(560, 930, (p - 0.4) / 0.6);
    return <div style={{position: 'absolute', left: x - 50, top: y - 25, width: 100, textAlign: 'center'}}><Val t={w} s={30} style={{background: '#33291a'}} /></div>;
  };
  return (<>
    <PauseHead>One file, two tests</PauseHead>
    <Illus x={1690} y={176} t="for example" o={S.ease('tests', 10) * (1 - S.lin('q', 8))} />
    <RustCard x={60} y={216} s={22} at="tests" code={dedent(WRITES_ONE)} hl={[{line: 2, at: 'write', d: 30, from: 31, to: 48, color: C.gold}, {line: 3, at: 'one', from: 4, to: 28, color: C.blue}]} />
    <RustCard x={956} y={216} s={22} at="tests" d={6} code={dedent(WRITES_TWO)} hl={[{line: 2, at: 'write', d: 30, from: 31, to: 48, color: C.gold}, {line: 3, at: 'two', from: 4, to: 28, color: C.blue}]} />
    <div style={{opacity: S.ease('write', 14) * dim}}>
      <Svg>
        <Defs />
        <StageFront x={60} y={446} w={1800} h={554} fl={190} dark={0.15}>
          <Beam x1={960} y1={446} x2={960} y2={FY} w1={60} w2={640} o={0.4} />
          <Person x={760 + 30 * Math.max(l1, ask1)} y={FY} s={0.95} c={C.blue} hair="#3a2a20" lean={13 * Math.max(l1, ask1)} nod={6 * Math.max(l1, ask1)} lh={[-58, -190]} rh={[60 + 34 * Math.max(l1, ask1), -230 - 50 * Math.max(l1, ask1)]} rb={mix(-1, 1, Math.max(l1, ask1))} />
          <Person x={1160 - 30 * Math.max(l2, ask2)} y={FY} s={0.95} c={C.orange} skin="#8a5a3c" hair="#14100e" lean={-13 * Math.max(l2, ask2)} nod={-6 * Math.max(l2, ask2)} rh={[58, -190]} lh={[-60 - 34 * Math.max(l2, ask2), -230 - 50 * Math.max(l2, ask2)]} lb={mix(1, -1, Math.max(l2, ask2))} />
          <MicStand x={mx} y={FY} h={322} />
        </StageFront>
      </Svg>
      <Lab x={540} y={912} w={200} center s={26} c={C.blue} mono>writes_one</Lab>
      <Lab x={1180} y={912} w={200} center s={26} c={C.orange} mono>writes_two</Lab>
    </div>
    {fly('one', 8, 'one', 800)}{fly('two', 8, 'two', 1120)}{fly('ans', 6, 'one', 800)}{fly('wrote', 24, 'two', 1120)}
    {/* the file */}
    {S.on('write') ? <div style={{opacity: S.ease('write', 14, 4) * dim}}>
      <Fx x={760} y={902} w={400} h={80} effects={nz > 0 ? [whiteNoise({amount: 0.85 * nz, seed: Math.floor(S.f / 2)})] : []}>
        <div style={{position: 'absolute', inset: 0, background: '#efe9da', borderRadius: 4, display: 'flex', alignItems: 'center', fontFamily: MONOF, color: '#23252b'}}>
          <div style={{position: 'absolute', left: 14, top: 8, fontSize: 20, fontWeight: 500, color: '#6a6353'}}>test-output.txt</div>
          <div style={{position: 'absolute', left: 14, right: 14, top: 30, fontSize: 36, fontWeight: 700, textAlign: 'center'}}>{word}</div>
        </div>
      </Fx>
    </div> : null}
    <Question at="q" x={100} y={102} w={1480}>Each test passes on its own. What happens when you run them together?</Question>
    <Ring x={1600} y={640} />
    <TerminalCard x={76} y={486} s={21} at="found" cmd="" title="the failing test" lines={[{t: ONE_FAILED, c: C.red}, ...CLASH_FAIL.map((t, i) => ({t, at: 'found', d: [12, 52, 22][i], c: i === 0 ? undefined : C.gold}))]} />
    <Verdict x={76 + termW(ONE_FAILED, 21)} y={termGeom(76, 486, 21).lineY(0)} v="FAILED" at="found" d={6} s={0.62} />
    <TerminalCard x={1330} y={486} s={21} at="found" d={8} cmd="" title="the other one" lines={[{t: TWO_OK, c: C.green}]} />
    <Verdict x={1330 + termW(TWO_OK, 21)} y={termGeom(1330, 486, 21).lineY(0)} v="ok" at="found" d={16} s={0.62} />
    {S.on('code') ? <div style={{position: 'absolute', left: 1330, top: 640, width: 480, opacity: S.ease('code', 12), fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.3}}>The code is fine.<br /><span style={{opacity: S.ease('time', 12), color: C.gold}}>The timing isn't, and it changes from run to run.</span></div> : null}
  </>);
};
/** A TerminalCard's width when it's fitted to one line. */
export const termW = (t: string, s: number) => Math.round(t.length * s * 0.6 + 72);

// ------------------------------------------------------------------ S0203 Two ways out
export const S0203: React.FC = () => {
  const S = useS();
  const FY = 750, a = S.on('both') ? S.sp('both') : 0;
  const t1 = S.lin('flag', 46, 8), t2 = S.lin('flag', 46, 62);
  const solo1 = S.on('flag', 4) && t1 < 1 ? 1 : 0, solo2 = S.on('flag', 58) && t2 < 1 ? 1 : 0;
  const off1 = S.lin('flag', 8, 56) * (1 - S.lin('flag', 8, 110)), off2 = S.lin('flag', 8, 2) * (1 - S.lin('flag', 8, 56));
  const second = S.on('own') ? S.sp('own', 6, {damping: 13}) : 0;
  const px = 740; // pixels per second on the time bars
  const bar = (x: number, t: string, sec: number, p: number, c: string) => p <= 0 ? null : (
    <div style={{position: 'absolute', left: x, top: 916, width: 840}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 30, width: sec * px * p, borderRadius: 15, background: c}} />
      <div style={{position: 'absolute', left: 0, top: 38, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, whiteSpace: 'pre', opacity: p}}><span style={{fontFamily: MONOF, color: c, fontWeight: 700}}>finished in {t}</span></div>
    </div>);
  return (<>
    <H at="two">Two ways out</H>
    <Lab x={60} y={226} s={34} c={C.green} o={S.ease('own', 10)}>a file each: still all at once</Lab>
    <div style={{opacity: S.ease('two', 14)}}>
      <Svg>
        <Defs />
        <StageFront x={60} y={286} w={840} h={600} fl={230} dark={0.15}>
          <Beam x1={270} y1={286} x2={270} y2={FY} w1={50} w2={380} o={0.4 + 0.2 * a} /><Beam x1={690} y1={286} x2={690} y2={FY} w1={50} w2={380} o={(0.4 + 0.2 * a) * second} />
          <Person x={180} y={FY} s={0.9} c={C.blue} hair="#3a2a20" lean={12 * a} nod={5 * a} lh={[-58, -190]} rh={[60 + 34 * a, -230 - 50 * a]} rb={mix(-1, 1, a)} />
          <Person x={mix(470, 790, second)} y={FY} s={0.9} c={C.orange} skin="#8a5a3c" hair="#14100e" lean={-12 * a} nod={-5 * a} rh={[58, -190]} lh={[-60 - 34 * a, -230 - 50 * a]} lb={mix(1, -1, a)} />
          <MicStand x={318} y={FY} h={316} />
          {second > 0 ? <g transform={`translate(0,${(1 - second) * -180})`} opacity={Math.min(1, second * 2)}><MicStand x={650} y={FY} h={316} /></g> : null}
        </StageFront>
        {[[84, '#efe9da', 1], [496, '#efe9da', second]].map(([x, c, o], i) => <g key={i} opacity={o as number}><rect x={x as number} y={792} width={300} height={62} rx={4} fill={c as string} /><Tx x={(x as number) + 150} y={831} s={24} mono c="#23252b">{i === 0 && !S.on('own', 8) ? 'test-output.txt' : `test-output-${i + 1}.txt`}</Tx></g>)}
      </Svg>
      <Verdict x={384} y={823} v="ok" at="both" d={14} s={0.8} /><Verdict x={796} y={823} v="ok" at="both" d={14} s={0.8} />
    </div>
    {S.on('serial') ? <>
      <Lab x={1000} y={226} s={34} c={C.gold} o={S.ease('serial', 10)}>one at a time</Lab>
      <div style={{opacity: S.ease('flag', 10)}}><Cmd x={1000} y={286} w={830} s={35} t={<>cargo test <b style={{color: C.gold}}>--</b> --test-threads=1</>} /></div>
      <Svg>
        <g transform={`translate(0,${(1 - S.sp('serial')) * 80})`} opacity={S.ease('serial', 12)}>
          <Strip x={1120} y={386} s={0.9} name="writes_one" nameS={32} seed={1} soloBtn solo={solo1} level={t1} off={off1} done={t1 >= 1} />
          <Strip x={1460} y={386} s={0.9} name="writes_two" nameS={32} seed={2} soloBtn solo={solo2} level={t2} off={off2} done={t2 >= 1} />
        </g>
      </Svg>
    </> : null}
    {bar(60, '0.61s', 0.61, S.ease('longer', 16), C.green)}{bar(1000, '1.01s', 1.01, S.ease('longer', 24, 8), C.gold)}
    <Lab x={1520} y={956} s={22} c={C.dim} wt={600} o={S.ease('longer', 12, 20)}>yours will differ</Lab>
  </>);
};

// ------------------------------------------------------------------ S0301 Captured
const TX = 828, TY = 226, ts = 21, tg = termGeom(TX, TY, ts), TW = 1032;
export const S0301: React.FC = () => {
  const S = useS();
  const land = S.at('line', 30);
  const q = S.lin('line', 30);
  const cue = (f: number) => ({at: f});
  const E = S.at('eight');
  const lines = [...PRINTS_HEAD.map((t, i) => ({t, ...cue(E + 22 + i * 3), c: i === 1 ? C.red : i === 2 ? C.green : undefined})),
    ...PRINTS_FAIL.map((t, i) => ({t, ...cue(i < 3 ? E + 36 + i * 3 : i === 3 ? land : land + 8 + i * 3), c: i === 3 ? C.gold : undefined}))];
  const sx = 439, sy = 690, ex = tg.colX(0) - 8, ey = tg.lineTop(8) - 2;
  const fx = (1 - q) * (1 - q) * sx + 2 * (1 - q) * q * 600 + q * q * ex, fy = (1 - q) * (1 - q) * sy + 2 * (1 - q) * q * 380 + q * q * ey;
  const printed4 = S.on('calls', 40), printed8 = S.on('calls', 58);
  const b = S.ease('nowhere', 20);
  return (<>
    <H at="fn">Captured</H>
    <RustCard x={60} y={226} s={24} at="fn" code={PRINTS_FN} hl={[{line: 1, at: 'fn', d: 36, from: 4, to: 36, color: C.gold}]} />
    <div style={{opacity: S.ease('calls', 14)}}>
      <Svg>
        <Defs />
        <StageFront x={60} y={440} w={756} h={560} fl={120} dark={0.1}>
          <Beam x1={215} y1={440} x2={215} y2={960} w1={40} w2={300} o={0.35} /><Beam x1={560} y1={440} x2={560} y2={960} w1={40} w2={300} o={0.35} />
          <Person x={215} y={950} s={0.94} c={C.teal} hat="#33506b" lh={[-50, -230]} rh={[50, -230]} />
          <Person x={560} y={950} s={0.94} c={C.violet} skin="#8a5a3c" hair="#14100e" lh={[-50, -230]} rh={[50, -230]} />
          <Gobo x={80} y={596} w={270} h={374} win={190} name="this_test_will_pass" /><Gobo x={425} y={596} w={270} h={374} win={190} name="this_test_will_fail" />
        </StageFront>
      </Svg>
      <div style={{position: 'absolute', left: 115, width: 200, top: 462, textAlign: 'center'}}><Val t="4" s={34} style={{background: '#33291a'}} /></div>
      <div style={{position: 'absolute', left: 460, width: 200, top: 462, textAlign: 'center'}}><Val t="8" s={34} style={{background: '#33291a'}} /></div>
    </div>
    {printed4 ? <Fx x={84} y={600} w={262} h={182} effects={b > 0 ? [regionBlur({topLeft: [0.0, 0.36], bottomRight: [1, 0.88], blurRadius: 16 * b, feather: 12})] : []}>
      <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - 100 * S.lin('calls', 10, 40)}% 0 0)`}}><Ribbon x={10} y={90}>I got the value 4</Ribbon></div>
    </Fx> : null}
    <TerminalCard x={TX} y={TY} w={TW} s={ts} at="eight" cmd="cargo test" rows={14} lines={lines as any}>
      {S.f >= land ? <div style={{position: 'absolute', left: 22, top: tg.lineTop(8) - TY, width: 300, height: tg.lh, background: rgba(C.gold, 0.16), borderRadius: 6, opacity: interpolate(S.f, [land, land + 8], [0, 1], CL)}} /> : null}
    </TerminalCard>
    {printed8 && q < 1 ? <div style={{position: 'absolute', inset: 0, clipPath: q > 0 ? undefined : `inset(0 ${1920 - 439 - 242 * S.lin('calls', 10, 58)}px 0 0)`}}><Ribbon x={fx} y={fy} s={mix(22, ts, q)}>I got the value 8</Ribbon></div> : null}
    <Illus x={TX + TW - 226} y={TY + 8} t="output trimmed" o={S.ease('eight', 10, 10)} />
    <Lab x={TX} y={778} s={20} c={C.dim} wt={600} o={S.f >= land ? interpolate(S.f, [land + 10, land + 24], [0, 1], CL) : 0}>the number in parentheses is the thread's id: yours will differ</Lab>
    <Verdict x={699} y={865} v="FAILED" at="eight" d={30} s={0.62} /><Verdict x={354} y={865} v="ok" at="four" d={8} s={0.62} />
    {S.on('cap') ? <div style={{position: 'absolute', left: TX, top: 850, width: 980, opacity: S.ease('cap', 14), fontFamily: FONT, fontSize: 36, fontWeight: 700, lineHeight: 1.35}}>What a passing test prints is <span style={{color: C.gold}}>captured</span>.<br /><span style={{color: C.dim, opacity: S.ease('cap', 14, 60)}}>A failing test's output goes in the report.</span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 --show-output
export const S0302: React.FC = () => {
  const S = useS();
  const plug = S.on('ask') ? S.sp('ask', 4, {damping: 16, stiffness: 100}) : 0;
  const clear = S.ease('ask', 16, 22);
  const F = S.at('flag');
  const gap = S.ease('succ', 16);
  const fail = PRINTS_FAIL.slice(0, 4);
  const lead = 'M352,692 C430,692 430,880 560,880 S700,860 716,772';
  const wr = S.lin('line', 26);
  return (<>
    <H at="ask">Show it anyway</H>
    <Svg>
      <Defs />
      <StageFront x={60} y={236} w={756} h={764} fl={170} dark={0.1}>
        <Beam x1={215} y1={236} x2={215} y2={940} w1={40} w2={320} o={0.4} />
        <Person x={215} y={940} s={1.14} c={C.teal} hat="#33506b" lh={[-50, -230]} rh={[50, -230]} />
        <Gobo x={80} y={556} w={270} h={400} win={220} name="this_test_will_pass" />
      </StageFront>
      <Cable d={lead} len={640} p={S.ease('ask', 20, 2)} c="#3f4653" lit={0.5 * S.ease('ask', 10, 26)} sc={C.gold} w={11} />
      <g opacity={S.ease('ask', 8)}><Plug x={352} y={692} r={-90} s={0.5 + 0.001 * plug} /></g>
      <g transform={`translate(0,${(1 - plug) * -120})`} opacity={S.ease('ask', 8)}><Headphones x={614} y={640} s={1.02} /></g>
      {wr > 0 ? <g>
        <path id="lead-text" d="M370,742 C420,760 424,920 560,922 S744,900 764,800" fill="none" />
        <clipPath id="lead-clip"><rect x={340} y={660} width={440 * wr} height={330} /></clipPath>
        <g clipPath="url(#lead-clip)"><text fontFamily={MONOF} fontSize={31} fontWeight={700} fill={C.gold} dy={12}><textPath href="#lead-text" startOffset="140">I got the value 4</textPath></text></g>
      </g> : null}
    </Svg>
    <div style={{filter: clear < 1 ? `blur(${9 * (1 - clear)}px)` : undefined}}><Ribbon x={94} y={664}>I got the value 4</Ribbon></div>
    <Verdict x={354} y={857} v="ok" at="ask" d={0} s={0.62} />
    <TerminalCard x={TX} y={236} w={TW} s={26} at="ask" d={4} cmd="cargo test -- --show-output" cmdAt="flag" rows={14} lines={[]}>
      {[...PRINTS_HEAD].map((t, i) => <TLine key={i} i={i + 1} t={t} from={F + 52 + i * 3} c={i === 1 ? C.red : i === 2 ? C.green : undefined} />)}
      {fail.map((t, i) => <TLine key={'f' + i} i={i + 5 + 5 * gap} t={t} from={F + 62 + i * 3} />)}
      {gap > 0.6 ? <div style={{position: 'absolute', left: 12, right: 12, top: S2(5) - 4, height: 4 * 39 + 8, borderRadius: 8, background: rgba(C.gold, 0.1), borderLeft: `5px solid ${C.gold}`, opacity: (gap - 0.6) * 2.5}} /> : null}
      {PRINTS_SUCC.map((t, i) => <TLine key={'s' + i} i={i + 5} t={t} from={i === 3 ? S.at('line') : S.at('succ', 14 + i * 4)} c={i === 3 ? C.gold : undefined} b={i === 3} />)}
    </TerminalCard>
    <Illus x={TX + TW - 226} y={244} t="output trimmed" o={S.ease('flag', 10, 50)} />
  </>);
  function S2(i: number) { return 46 + 22 + i * 39; }
};
/** One more line inside a TerminalCard of font size 26, on a row that may move. */
const TLine: React.FC<{i: number; t: string; from: number; c?: string; b?: boolean}> = ({i, t, from, c = '#e6e2d8', b}) => {
  const S = useS();
  if (S.f < from) return null;
  return <div style={{position: 'absolute', left: 32, top: 68 + i * 39, height: 39, lineHeight: '39px', fontFamily: MONOF, fontSize: 26, fontWeight: b ? 700 : 400, whiteSpace: 'pre', color: c, opacity: interpolate(S.f, [from, from + 6], [0, 1], CL)}}>{t}</div>;
};
