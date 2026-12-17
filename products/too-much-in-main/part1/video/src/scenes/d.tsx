// "Too few arguments".
import React from 'react';
import {C, FONT, H, In, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Lab, Illus, Val, Fx, Question, useGapDim} from '../motifs';
import {W, lerp, mix2, Fig, Plain, Clown} from '../troupe';
import {Defs, Floor, Board, Txt} from '../world';
import {Elephant, CircusTub, Cannon, muzzle} from '../animals';
import {M} from '../bits';
import {CMD_RUN, PANIC3, CLONE1, LEN_FN, LEN_PANIC, BUILD_FN, NEW_CALL, BUILD_MAIN, PROBLEM, cmd} from '../code';
import {whiteBalance} from '@remotion/effects/white-balance';

// ------------------------------------------------------------------ S0501 No arguments (pause)
export const S0501: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0);
  const X = 60, Y = 225, s = 25, tg = termGeom(X, Y, s), gy = 962, tub = 118;
  const out = S.on('msg') ? S.ease('msg', 34, 20) : 0, CX = 1090, CY = 560, cs = 27, cg = rustGeom(CX, CY, cs, 'x');
  const L = PANIC3.split('\n'), tx = 520, c0 = L[0].indexOf('25:21');
  return (<>
    <div style={{opacity: dim}}><H at="tidy" color={C.red}>No arguments</H></div>
    <TerminalCard x={X} y={Y} s={s} w={1260} at="tidy" cmd={cmd(CMD_RUN)} cmdAt="q" rows={S.on('ans') ? 4 : 1} lines={S.on('ans') ? L.map((t, i) => ({t, at: 'ans' as const, d: i * 6, c: i === 1 ? C.red : undefined})) : []} />
    <Question at="q" y={520} w={1180} x={200}>You run the program with no arguments at all.<br />What does the user see?</Question>
    <Ring x={1560} y={590} />
    {S.on('ans') ? <Lab x={1345} y={268} w={500} s={22} c={C.dim} wt={600} o={S.ease('ans', 12)}>Cargo's own lines left out.<br />Thread id: yours will differ.</Lab> : null}
    {S.on('msg') ? <div style={{position: 'absolute', left: tg.colX(0) - 8, top: tg.lineTop(2) + 1, width: 52 * tg.cw + 16, height: tg.lh - 2, borderRadius: 8, background: rgba(C.red, 0.16), opacity: S.ease('msg', 12)}} /> : null}
    <Svg><Defs />
      {S.on('ans') ? <g opacity={S.ease('ans', 14)}><Floor y={gy} x1={1000} spot={[tx, 320]} />
        <CircusTub x={tx - 70} y={gy} n="0" w={360} h={tub} />
        <CircusTub x={tx + 300} y={gy} n="1" w={230} h={tub} ghost o={S.on('msg') ? S.ease('msg', 14) : 0} />
        <g transform={`translate(0,${(1 - S.sp('ans', 2, {damping: 14})) * 30})`}><Elephant x={tx - 66} y={gy - tub - 6} s={0.84} out={out} f={S.f} /></g></g> : null}
    </Svg>
    {S.on('why') ? <>
      <RustCard x={CX} y={CY} s={cs} at="why" title="src/main.rs · line 25" code={CLONE1} hl={[{line: 0, at: 'why', d: 12, from: 20, to: 27, color: C.red}]} />
      <div style={{position: 'absolute', left: tg.colX(c0) - 5, top: tg.lineTop(1) + 1, width: 5 * tg.cw + 10, height: tg.lh - 2, border: `3px solid ${C.gold}`, borderRadius: 8, boxSizing: 'border-box', opacity: S.ease('why', 12, 12)}} />
      {(() => { const p = S.ease('why', 26, 18), y0 = tg.lineY(1), xr = 1288, yb = 524, xt = cg.colX(23.5), yt = cg.lineTop(0) - 4; const len = (xr - tg.colX(c0 + 5)) + (yb - y0) + Math.abs(xr - xt) + (yt - yb);
        return <Svg><path d={`M${tg.colX(c0 + 5) + 8},${y0} L${xr},${y0} L${xr},${yb} L${xt},${yb} L${xt},${yt - 14}`} fill="none" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />{p > 0.95 ? <polygon points={`${xt},${yt} ${xt - 10},${yt - 18} ${xt + 10},${yt - 18}`} fill={C.gold} /> : null}</Svg>; })()}
      <Lab x={CX} y={CY + 150} w={760} s={30} c={C.text} o={S.ease('why', 12, 30)}><M>args</M> holds one value, at index 0</Lab>
    </> : null}
    {S.on('prog') ? <Lab x={CX} y={CY + 214} w={760} s={34} c={C.red} o={S.ease('prog', 12)}>a message for a programmer,<br />not for a user</Lab> : null}
    {S.on('ans') ? <Illus x={70} y={540} o={S.ease('ans', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Check first
export const S0502: React.FC = () => {
  const S = useS();
  const gy = 900, px = [1270, 1495, 1720], fs = 1.28, H0 = 180 * fs;
  const ghost = S.on('code') ? S.ease('code', 18, 14) : 0, stop = S.on('len') ? S.ease('len', 16, 20) : 0, up = 1 - 0.75 * stop;
  const still = S.on('still') ? S.lin('still', 14, 10) : 0;
  const dash = (x: number, y: number, o: number, k: string, t?: string) => <g key={k} opacity={o} fill="none" stroke={C.slate} strokeWidth={3.5} strokeDasharray="10 9" strokeLinecap="round">
    <circle cx={x} cy={y - 216 * fs} r={22 * fs} /><path d={`M${x - 27 * fs},${y - 174 * fs} Q${x},${y - 196 * fs} ${x + 27 * fs},${y - 174 * fs} L${x + 20 * fs},${y - 100 * fs} L${x + 24 * fs},${y} L${x + 4 * fs},${y} L${x},${y - 88 * fs} L${x - 4 * fs},${y} L${x - 24 * fs},${y} L${x - 20 * fs},${y - 100 * fs} Z`} />
    {t ? <Txt x={x} y={y - 136 * fs} s={26} m c={C.slate}>{t}</Txt> : null}</g>;
  const L = LEN_PANIC.split('\n');
  const step = S.ease('code', 40);
  return (<>
    <H at="code" color={C.gold}>Check first</H>
    <RustCard x={60} y={225} s={24} at="code" title="src/main.rs" code={LEN_FN}
      hl={[{line: 1, at: 'code', d: 20, color: C.gold}, {line: 2, at: 'len', color: C.red}, {line: 3, at: 'len', color: C.gold}, {line: 5, at: 'rely', color: C.green}, {line: 6, at: 'rely', d: 8, color: C.green}]} />
    <TerminalCard x={60} y={700} s={22} at="better" cmd={cmd(CMD_RUN)} lines={[{t: L[0], at: 'better', d: 30}, {t: L[1], at: 'better', d: 36}, {t: L[2], at: 'better', d: 42}]}>
      {still > 0 ? <><div style={{position: 'absolute', left: 24, top: 46 + 22 + 33, width: 1060, height: 33, background: rgba('#101216', 0.62 * still)}} /><div style={{position: 'absolute', left: 24, top: 46 + 22 + 99, width: 1060, height: 33, background: rgba('#101216', 0.62 * still)}} /></> : null}
    </TerminalCard>
    {S.on('better') ? <div style={{position: 'absolute', left: 84, top: 700 + 46 + 22 + 66, width: 290, height: 33, borderRadius: 7, boxSizing: 'border-box', border: `3px solid ${C.green}`, opacity: S.ease('better', 10, 40)}} /> : null}
    <Svg><Defs />
      <g opacity={S.ease('code', 14)}><Floor y={gy} x0={1180} spot={[1500, 330]} />
        {[[1382, 0.8], [1608, 0.8]].map(([x, o], i) => dash(x, gy - H0, ghost * up * o * 0.6, 'm' + i))}{dash(1495, gy - 2 * H0, ghost * up * 0.45, 'top')}
        {dash(px[1], gy, ghost, 'b1', '1')}{dash(px[2], gy, ghost, 'b2', '2')}
        <Clown x={lerp(2050, px[0], step)} y={gy} s={fs} tint={W.teal} hands={{L: [-52, -152], R: [52, -152]}} elbow={{L: 1, R: -1}} />
      </g>
    </Svg>
    {step > 0.95 ? <Lab x={px[0] - 110} y={gy + 14} w={220} center s={28} c={C.gold} mono o={S.lin('code', 10, 34)}>args[0]</Lab> : null}
    {S.on('len') ? <Lab x={1390} y={gy + 8} w={420} center s={54} c={C.red} mono o={S.ease('len', 12)}>{'1 < 3'}</Lab> : null}
    {S.on('rely') ? <div style={{position: 'absolute', left: 800, top: 500, width: 330, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.green, lineHeight: 1.35, opacity: S.ease('rely', 12, 10)}}>past the check,<br />three are there</div> : null}
    {S.on('mistake') ? <Lab x={60} y={932} w={1120} s={30} c={C.text} o={S.ease('mistake', 12)}>a panic is for a mistake <span style={{color: C.red}}>in the program</span>, not in how it's used</Lab> : null}
    <Illus x={1690} y={136} o={S.ease('code', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0503 Return the problem instead
export const S0503: React.FC = () => {
  const S = useS();
  const gy = 962, cs = 0.95, ax = 190, bx = 1150;
  const tOk = S.on('ok', 34) ? S.f - S.at('ok', 34) : -1, tErr = S.on('err', 34) ? S.f - S.at('err', 34) : -1;
  const mA = muzzle(ax, gy, cs), mB = muzzle(bx, gy, cs), fly = Math.max(0, Math.min(1, tOk / 34));
  const land: [number, number] = [830, gy], cp = mix2(mA, land, fly), cy = cp[1] - Math.sin(fly * Math.PI) * 56 + (1 - fly) * 60;
  const kick = (t: number) => t < 0 ? 0 : Math.exp(-t / 7) * Math.cos(t / 4);
  const flag = tErr >= 0 ? S.sp('err', 36, {damping: 9, stiffness: 140}) : 0;
  const load = (k: 'ok' | 'err', x: number, vals: string[]) => vals.map((v, i) => { const p = S.on(k, -14 + i * 8) ? S.ease(k, 24, -14 + i * 8) : 0; if (p <= 0 || p >= 1) return null; const m = muzzle(x, gy, cs);
    return <Board key={i} x={lerp(x - 160 + i * 130, m[0] - 20, p)} y={lerp(gy - 340, m[1] + 10, p)} w={v.length * 15 + 24} h={40} t={v} s={24} bg="#20242d" fg={C.gold} rim={C.gold} o={interpolate(p, [0, 0.15, 0.85, 1], [0, 1, 1, 0], CL)} />; });
  const lab = S.on('name') ? 'build' : 'new';
  return (<>
    <H at="ret" color={C.green}>Return the problem instead</H>
    <RustCard x={60} y={222} s={22} at="ret" title="src/main.rs" code={BUILD_FN}
      hl={[{line: 0, at: 'ret', d: 16, from: 33, to: 61, color: C.teal}, {line: 0, at: 'name', from: 7, to: 12, color: C.gold}, {line: 8, at: 'ok', from: 8, to: 39, color: C.green}, {line: 2, at: 'err', from: 12, to: 48, color: C.red}, {line: 2, at: 'lit', from: 23, to: 46, color: C.gold}, {line: 0, at: 'static', from: 48, to: 60, color: C.orange}]} />
    {S.on('lit') ? <Lab x={1010} y={236} w={840} s={32} c={C.gold} o={S.ease('lit', 12)}>a string literal, written into the program</Lab> : null}
    {S.on('static') ? <Lab x={1010} y={290} w={840} s={32} c={C.orange} o={S.ease('static', 12)}><M>'static</M>: it lasts as long as the program</Lab> : null}
    {S.on('main') ? <>
      <RustCard x={1010} y={384} s={26} w={830} at="main" title="src/main.rs · in main" code={NEW_CALL} border={C.red} hl={[{line: 0, at: 'main', from: 25, to: 28, color: C.red}]} />
      <Lab x={1014} y={532} s={28} c={C.red} o={S.ease('main', 12, 14)}>won't compile yet: there's no <M>new</M> any more</Lab></> : null}
    <Svg><Defs />
      <g opacity={S.on('name') ? S.ease('name', 16) : 0}>
        <Floor y={gy} />
        {load('ok', ax, ['args[0]', 'args[1]', 'args[2]'])}
        {tOk >= 0 ? <g transform={fly < 1 ? `rotate(${lerp(-40, 360, fly)} ${cp[0]} ${cy - 90})` : undefined}><Fig x={cp[0]} y={fly < 1 ? cy : gy} s={0.98} suit={C.green} legs={W.navy} hands={fly < 1 ? {L: [-70, -190], R: [70, -190]} : {L: [-62, -232], R: [62, -232]}} elbow={{L: -1, R: 1}}
          hat={<><path d="M-23,2 C-25,-28 25,-28 23,2 L23,-4 Q0,-12 -23,-4 Z" fill={W.gold} /><path d="M-23,0 Q-24,14 -16,20 M23,0 Q24,14 16,20" stroke={W.goldD} strokeWidth={4} fill="none" /></>} deco={<g transform="translate(0,-38)"><rect x={-34} y={-14} width={68} height={28} rx={5} fill="#20242d" stroke={C.teal} strokeWidth={2} /><Txt x={0} y={6} s={17} m c={C.teal}>Config</Txt></g>} /></g> : null}
        <Cannon x={ax} y={gy} s={cs} t={lab} boom={tOk < 0 ? 0 : tOk / 26} kick={kick(tOk)} />
        {S.on('err', -14) ? <g opacity={S.ease('err', 14, -14)}>
          {load('err', bx, ['args[0]'])}
          <Cannon x={bx} y={gy} s={cs} t="build" boom={tErr < 0 ? 0 : Math.min(1, tErr / 14)} puff={false} kick={kick(tErr) * 0.4}
            barrel={flag > 0 ? <g transform={`scale(${flag},1)`}><rect x={-30} y={-4} width={150} height={8} rx={4} fill="url(#gWood)" /></g> : null} />
          {flag > 0 ? (() => { const px = mB[0] + Math.cos(-34 * Math.PI / 180) * 100 * flag, py = mB[1] + Math.sin(-34 * Math.PI / 180) * 100 * flag, w = 410 * Math.min(1.05, flag), wv = Math.sin(S.f / 9) * 5;
            return <g transform={`translate(${px},${py})`}><path d={`M0,-30 Q${w * 0.25},${-42 + wv} ${w * 0.5},${-30} T${w},-30 L${w - 20},0 L${w},30 Q${w * 0.75},${18 + wv} ${w * 0.5},30 T0,30 Z`} fill={W.canvas} stroke={C.red} strokeWidth={5} />{flag > 0.8 ? <Txt x={w / 2 - 8} y={9} s={26} m c={W.ink}>not enough arguments</Txt> : null}</g>; })() : null}
        </g> : null}
      </g>
    </Svg>
    {tOk > 34 ? <Lab x={640} y={668} w={380} center s={36} c={C.green} mono o={Math.min(1, (tOk - 34) / 10)}>Ok(Config)</Lab> : null}
    {tErr > 14 ? <Lab x={1420} y={806} w={400} center s={36} c={C.red} mono o={Math.min(1, (tErr - 14) / 10)}>Err(…)</Lab> : null}
    <Illus x={1690} y={136} o={S.on('name') ? S.ease('name', 12) : 0} />
  </>);
};

// ------------------------------------------------------------------ S0504 A message for people
export const S0504: React.FC = () => {
  const S = useS();
  const X = 60, Y = 225, s = 26, g = rustGeom(X, Y, s, 'x');
  const TX = 60, TY = 640, ts = 24, TW = 1180, TH = 260, L = LEN_PANIC.split('\n');
  const warm = S.on('people') ? S.ease('people', 34) : 0, run = S.on('run') ? S.ease('run', 14, 44) : 0;
  const temp = lerp(-0.85, 0.7, warm), gone = S.on('people') ? S.lin('people', 12) : 0, up = S.on('people') ? S.ease('people', 22, 10) : 0;
  const plate = S.on('exit') ? S.sp('exit', 8) : 0, dock = S.on('run') ? S.ease('run', 26, 62) : 0;
  const px = lerp(g.colX(34), TX + 46 + PROBLEM.length * ts * 0.6 + 30, dock), py0 = g.lineTop(2) + 4, py1 = TY + 68 + 36 * (4 - 3 * up) + 1, py = lerp(py0, py1, dock);
  const row = (i: number) => 46 + 22 + i * 36;
  const line = (t: string, i: number, o: number, c: string = '#e6e2d8') => o > 0 ? <div key={t} style={{position: 'absolute', left: 32, top: row(i), height: 36, lineHeight: '36px', fontFamily: '"JetBrains Mono", JetBrainsMono, monospace', fontSize: ts, whiteSpace: 'pre', color: c, opacity: o}}>{t}</div> : null;
  const lane = (k: 'ok' | 'err', y: number, children: React.ReactNode) => S.on(k) ? <div style={{position: 'absolute', left: 1200, top: y, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease(k, 12), transform: `translateX(${(1 - S.ease(k, 16)) * -26}px)`}}>{children}</div> : null;
  const arr = <span style={{fontFamily: FONT, fontSize: 38, color: C.dim}}>→</span>;
  return (<>
    <H at="code" color={C.orange}>A message for people</H>
    <RustCard x={X} y={Y} s={s} at="code" title="src/main.rs · in main" code={BUILD_MAIN}
      hl={[{line: 0, at: 'code', d: 40, out: 'err', from: 38, to: 52, color: C.blue}, {line: 0, at: 'pass', from: 53, to: 58, color: C.red}, {line: 1, at: 'print', from: 8, to: 53, color: C.gold}, {line: 2, at: 'print', d: 40, from: 8, to: 25, color: C.gold}]} />
    {S.on('err') ? <div style={{position: 'absolute', left: g.colX(53) - 6, top: g.lineTop(0) - 2, width: 7 * g.cw + 12, height: g.lh + 2, border: `3px solid ${C.orange}`, borderRadius: 8, boxSizing: 'border-box', opacity: S.ease('err', 12, 30)}} /> : null}
    {lane('ok', 252, <><Val t="Ok(config)" color={C.green} s={32} />{arr}<Val t="config" color={C.teal} s={32} /></>)}
    {lane('err', 350, <><Val t={S.on('pass') ? <>Err(<span style={{opacity: 0.35}}>err</span>)</> : 'Err(err)'} color={C.red} s={32} />{arr}<Val t={<>|{S.on('pass') ? <span style={{color: C.red}}>err</span> : '   '}| {'{ … }'}</>} color={C.orange} s={32} /></>)}
    {S.on('err') ? <Lab x={1204} y={430} w={640} s={28} c={C.orange} o={S.ease('err', 12, 40)}>a closure: a small function written inline</Lab> : null}
    {/* the terminal, cold, then warmed */}
    <div style={{opacity: 1}}><Lab x={TX + 4} y={TY - 44} s={26} c={C.dim} o={S.ease('code', 12, 10)}>{S.on('run') ? 'now' : 'what the user sees today'}</Lab></div>
    {S.on('code', 10) ? <Fx x={TX - 10} y={TY - 10} w={TW + 20} h={TH + 30} effects={[whiteBalance({temperature: temp, tint: 0})]}>
      <div style={{position: 'absolute', left: 10, top: 10, width: TW, height: lerp(TH, 168, up), borderRadius: 16, background: 'linear-gradient(180deg,#3b3937,#2c2a29)', border: `2px solid ${rgba(C.slate, 0.5)}`, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 46, borderBottom: `1px solid ${rgba(C.slate, 0.3)}`}}>{[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{position: 'absolute', left: 18 + k * 24, top: 16, width: 14, height: 14, borderRadius: 7, background: c}} />)}<div style={{position: 'absolute', left: 104, top: 10, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>Terminal</div></div>
        {line('$ ' + cmd(CMD_RUN), 0, 1)}
        {L.map((t, i) => line(t, i + 1, (1 - gone) * (1 - 0.35 * run)))}
        {line(PROBLEM, 4 - 3 * up, run, '#ffffff')}
      </div>
    </Fx> : null}
    {plate > 0 ? <div style={{position: 'absolute', left: px, top: py, transform: `scale(${plate})`, transformOrigin: '0 50%', fontFamily: FONT, fontSize: 23, fontWeight: 800, color: C.bg, background: C.orange, borderRadius: 9, padding: '0 13px', lineHeight: '34px', whiteSpace: 'nowrap'}}>exit status 1</div> : null}
    {S.on('status') ? <div style={{position: 'absolute', left: 1330, top: 680, fontFamily: FONT, fontSize: 32, fontWeight: 700, lineHeight: 1.75}}>
      <div style={{color: C.green, opacity: S.ease('status', 12, 14)}}><M>0</M>  all went well</div><div style={{color: C.orange, opacity: S.ease('status', 12)}}>anything else: it didn't</div></div> : null}
    {S.on('people') ? <Lab x={TX + 4} y={836} s={40} c={C.gold} o={S.ease('people', 14, 10)}>one line, for people</Lab> : null}
    <Lab x={TX + 760} y={TY - 40} w={420} s={21} c={C.dim} wt={600} o={S.ease('code', 12, 10)} style={{textAlign: 'right'}}>Cargo's own lines left out</Lab>
    {void Plain}{void In}
  </>);
};
