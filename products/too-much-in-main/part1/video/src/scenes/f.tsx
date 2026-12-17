// "Into a library" and the close.
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, Tick} from '../motifs';
import {W, lerp, Drummer, Ringmaster, Strongman, Unicyclist, Fig, walk} from '../troupe';
import {Defs, Floor, Board, Tent, Txt, Bearer} from '../world';
import {Drum, PantoHorse} from '../animals';
import {M} from '../bits';
import {LIB, USE_SEARCH, RUN_FINAL, CONFIG_MAIN, CMD_FROG, NOT_IMPL, MAIN_FINAL, cmd} from '../code';
import {starburst} from '@remotion/effects/starburst';

// ------------------------------------------------------------------ S0701 search gets its own file
export const S0701: React.FC = () => {
  const S = useS();
  const gy = 962, tx = 1420;
  const pull = S.on('pub') ? S.lin('pub', 24, 4) : 0, open = S.on('pub') ? S.ease('pub', 26, 26) : 0;
  const tentP = S.ease('last', 22);
  const vis = [{k: 'v1', t: 'our program', x: 880, suit: W.red}, {k: 'v2', t: 'a test', x: 560, suit: W.teal}, {k: 'v3', t: "someone else's program", x: 230, suit: W.violet}] as const;
  return (<>
    <H at="last" color={C.blue}><M c={C.blue}>search</M> gets its own file</H>
    <RustCard x={60} y={225} s={25} at="file" title="src/lib.rs" code={LIB}
      hl={[{line: 0, at: 'takes', out: 'ret', from: 18, to: 48, color: C.gold}, {line: 0, at: 'ret', out: 'tick', from: 53, to: 65, color: C.teal}, {line: 0, at: 'tick', out: 'un', from: 14, to: 16, color: C.orange}, {line: 0, at: 'tick', out: 'un', from: 42, to: 44, color: C.orange}, {line: 0, at: 'tick', out: 'un', from: 58, to: 60, color: C.orange}, {line: 1, at: 'un', from: 4, to: 21, color: C.red}, {line: 0, at: 'pub', from: 0, to: 3, color: C.green}]} />
    {S.on('takes') && !S.on('tick') ? <Lab x={66} y={462} s={32} c={C.text} o={S.ease('takes', 12)}>the word and the text in{S.on('ret') ? <span style={{opacity: S.ease('ret', 12)}}>, the matching lines out</span> : null}</Lab> : null}
    {S.on('tick') && !S.on('un') ? <Lab x={66} y={462} s={32} c={C.orange} o={S.ease('tick', 12)}>the lines are slices of <M>contents</M>, not copies</Lab> : null}
    {S.on('un') && !S.on('pub') ? <Lab x={66} y={462} s={32} c={C.red} o={S.ease('un', 12)}>not written yet, and it says so</Lab> : null}
    {S.on('pub') ? <Lab x={66} y={462} s={32} c={C.green} o={S.ease('pub', 12)}>public: part of the library's API</Lab> : null}
    <Svg><Defs />
      <g opacity={tentP}><Floor y={gy} />
        <Tent id="lib7" x={tx} y={gy} w={740} h={520} c1={W.navy} sign="src/lib.rs" signS={32} dw={340} dh={232} open={open} lit={open} lace={1 - pull}
          inside={<g><rect x={-74} y={-34} width={148} height={34} rx={4} fill={W.red} /><rect x={-80} y={-40} width={160} height={10} rx={4} fill={W.gold} /><Board x={0} y={-92} w={176} h={58} t="search" s={36} bg="#20242d" fg={C.blue} rim={C.blue} /></g>} />
        {/* the lace, pulled out and dropping */}
        {pull > 0 && pull < 1 ? <path d={`M${tx},${gy - 30} q${40 + pull * 60},${-20 + pull * 40} ${70 + pull * 90},${30 - pull * 6}`} fill="none" stroke={W.redD} strokeWidth={7} strokeLinecap="round" /> : null}
        {vis.map(v => { if (!S.on(v.k)) return null; const p = S.ease(v.k, 40), x = lerp(v.x - 620, v.x, p); return <Bearer key={v.k} x={x} y={gy} t={v.t} s={1.12} ts={v.k === 'v3' ? 23 : 28} suit={v.suit} color={C.green} ph={p < 0.985 ? x / 22 : undefined} o={Math.min(1, p * 3)} />; })}
      </g>
    </Svg>
    <Illus x={1690} y={136} o={S.ease('last', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0702 Call it
export const S0702: React.FC = () => {
  const S = useS();
  const gy = 962, dx = 1205, tx = 1588;
  const roll = S.on('roll') && !S.on('panic', 16) ? S.ease('roll', 10) : 0, enter = S.on('build') ? S.ease('build', 26) : 0;
  const hit = (q: number) => roll * Math.sin(S.f * 2.1 + q) * 14, gone = S.on('gone') ? S.lin('gone', 26, 40) : 0;
  const X2 = 930, gg = rustGeom(X2, 225, 22);
  const old = CONFIG_MAIN.split('\n').slice(2).join('\n');
  return (<>
    <H at="use" color={C.blue}>Call it</H>
    <RustCard x={60} y={225} s={25} w={824} at="use" code={USE_SEARCH} border={C.green} />
    <RustCard x={60} y={326} s={22} w={824} at="loop" title="src/main.rs" code={RUN_FINAL} hl={[{line: 3, at: 'loop', d: 8, color: C.green}, {line: 4, at: 'loop', d: 16, color: C.green}, {line: 5, at: 'loop', d: 24, color: C.green}]} />
    {S.on('gone') ? <div style={{opacity: 1 - 0.55 * gone}}><RustCard x={X2} y={225} s={22} at="gone" code={old} border={C.red} />
      <Svg>{[0, 1].map(i => { const p = Math.max(0, Math.min(1, gone * 2 - i)); return <line key={i} x1={gg.colX(3.5)} y1={gg.lineY(i)} x2={lerp(gg.colX(3.5), gg.colX(i ? 45 : 48), p)} y2={gg.lineY(i)} stroke={C.red} strokeWidth={4} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />; })}</Svg></div> : null}
    <TerminalCard x={60} y={738} s={21} at="build" title={S.on('panic') ? 'Terminal' : 'Terminal · it builds'} cmdAt="roll" cmd={cmd(CMD_FROG)} w={1042} lines={NOT_IMPL.split('\n').map((t, i) => ({t, at: 'panic' as const, d: 14 + i * 5, c: i === 1 ? C.gold : undefined}))} />
    {S.on('panic') ? <Illus x={870} y={746} t="thread id varies" o={S.ease('panic', 12, 14)} /> : null}
    <Svg><Defs />
      <g opacity={enter}><Floor y={gy} x0={1120} x1={1860} />
        <Tent id="lib72" x={tx} y={gy} w={400} h={480} c1={W.navy} sign="src/lib.rs" signS={27} dw={236} dh={216} open={1} lit={1} />
        <g transform={`translate(${(1 - enter) * -60},0)`}><Drummer x={dx} y={gy} s={1.36} lean={3} hands={{L: [-18 + hit(0) * 0.5, -120 + hit(0)], R: [42 + hit(2) * 0.5, -120 + hit(2.6)]}} elbow={{L: 1, R: -1}} />
          {[[-18, 0, 12], [42, 2.6, -14]].map(([hx, q, d], i) => { const a = hit(q), sx = dx + (hx + a * 0.5) * 1.36, sy = gy + (-120 + a) * 1.36; return <g key={i}>{roll > 0.2 ? [-9, 9].map(o => <line key={o} x1={sx} y1={sy} x2={sx + d * 1.6} y2={sy + 52 + a * 0.6 + o} stroke={W.cream} strokeWidth={7} strokeLinecap="round" opacity={0.28} />) : null}<line x1={sx} y1={sy} x2={sx + d * 1.6} y2={sy + 50 + a * 0.4} stroke="#d9b27c" strokeWidth={8} strokeLinecap="round" /><circle cx={sx + d * 1.6} cy={sy + 52 + a * 0.4} r={7} fill="#efdcb8" /></g>; })}
          <Drum x={dx + 14} y={gy} s={0.82} shake={roll * Math.sin(S.f * 1.9) * 1.6} /></g>
        {roll > 0 ? [0, 1, 2].map(i => { const k = (S.f / 18 + i / 3) % 1; return <path key={i} d={`M${dx + 100 + k * 46},${gy - 150 - k * 26} q${16 + k * 10},${26 + k * 26} 0,${52 + k * 52}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" opacity={(1 - k) * roll} />; }) : null}
      </g>
    </Svg>
    {S.on('place') ? <Lab x={tx - 130} y={gy - 150} w={260} center s={28} c="#f2e5c8" o={S.ease('place', 14)}>a place<br />for a search</Lab> : null}
    <Illus x={1690} y={136} o={enter} />
    {void Fig}{void In}{void interpolate}{void CL}
  </>);
};

// ------------------------------------------------------------------ S0703 What's left in main
export const S0703: React.FC = () => {
  const S = useS();
  const gy = 905, st = S.on('job') ? S.ease('job', 30) : 0;
  const come = (k: string, x0: number, x1: number, d = 0) => { const p = S.on(k, d) ? S.ease(k, 50, d) : 0; return {x: lerp(x0, x1, p), mv: p > 0.01 && p < 0.985, p}; };
  const rm = come('main', 2080, 1004, 10), hs = come('b', 2300, 1192), sm = come('c', 2100, 1458), tn = come('search', 1695, 1695);
  const tentP = S.on('d') ? S.sp('d', 10, {damping: 14}) : 0;
  const names = [['job', 'main', 1004, C.gold], ['cfg', 'Config::build', 1208, C.teal], ['run', 'run', 1458, C.blue], ['search', 'search', 1695, C.blue]] as const;
  const bow = S.on('job') ? Math.sin(S.lin('job', 50, 26) * Math.PI) : 0;
  const probs = ['one job each', 'settings grouped', 'errors say why', 'one place for errors'];
  const lh: [string, number[], string][] = [['a', [1], C.gold], ['b', [3], C.teal], ['c', [8], C.blue], ['d', [4, 5, 9, 10], C.orange]];
  const BW = 980, BH = 715;
  return (<>
    <H at="main" color={C.gold}>What's left in <M c={C.gold}>main</M></H>
    {/* rays behind the line-up */}
    {st > 0 ? <div style={{position: 'absolute', left: 890, top: 190, width: BW, height: BH, opacity: 1, transform: `scale(${0.6 + 0.4 * st})`, transformOrigin: '50% 100%', WebkitMaskImage: `radial-gradient(ellipse at 50% 68%, rgba(0,0,0,${0.9 * st}) 0%, rgba(0,0,0,${0.75 * st}) 42%, transparent 70%)`, maskImage: `radial-gradient(ellipse at 50% 68%, rgba(0,0,0,${0.9 * st}) 0%, rgba(0,0,0,${0.75 * st}) 42%, transparent 70%)`}}>
      <Fx x={0} y={0} w={BW} h={BH} effects={[starburst({rays: 18, colors: ['#6b4a1c', '#2b1f14'], rotation: (S.f * 0.12) % 360, smoothness: 0.15, origin: [0.5, 0.68]})]}><div style={{position: 'absolute', inset: 0, background: '#2b1f14'}} /></Fx></div> : null}
    <RustCard x={60} y={222} s={22} at="main" title="src/main.rs" code={MAIN_FINAL} hl={lh.flatMap(([k, ls, c]) => ls.map((l, i) => ({line: l, at: k, d: i * 4, color: c})))} />
    <Svg><Defs /><g opacity={S.ease('main', 14)}><Floor y={gy} x0={920} spot={[1390, 460]} /></g>
      {tentP > 0 ? <Tent id="lib73" x={tn.x} y={gy} w={500} h={500} s={0.5 * Math.min(1.02, tentP)} c1={W.navy} open={1} lit={1} dw={270} dh={222} /> : null}
      {rm.p > 0 ? <Ringmaster x={rm.x} y={gy} s={0.95} flip={rm.mv} feet={rm.mv ? walk(-rm.x / 24, 26, 14) : undefined} knee={rm.mv ? {L: -1, R: -1} : undefined} lean={bow * 30} hands={rm.mv ? undefined : {L: [-58 + bow * 30, -190 + bow * 70], R: [40, -96 + bow * 10]}} elbow={{L: 1, R: -1}} /> : null}
      {hs.p > 0 ? <PantoHorse x={hs.x} y={gy} s={0.5} ph={hs.mv ? -hs.x / 22 : undefined} lab={false} /> : null}
      {sm.p > 0 ? <Strongman x={sm.x} y={gy} s={0.95} feet={sm.mv ? walk(-sm.x / 24, 26, 14) : undefined} knee={sm.mv ? {L: -1, R: -1} : undefined} flip={sm.mv} lean={bow * 26} hands={sm.mv ? undefined : {L: {e: [-74 + bow * 30, -184 + bow * 14], h: [-56 + bow * 30, -226 + bow * 20]}, R: {e: [74 + bow * 30, -184 + bow * 14], h: [56 + bow * 30, -226 + bow * 20]}}} /> : null}
      {names.map(([k, t, x, c], i) => S.on(k) ? <g key={t} transform={`translate(0,${(1 - S.sp(k, i === 0 ? 6 : 0)) * -30})`} opacity={S.ease(k, 10)}><Board x={x} y={520} w={t.length * 15.6 + 34} h={46} t={t} s={26} bg="#20242d" fg={c} rim={c} /></g> : null)}
    </Svg>
    {S.on('ticks') ? probs.map((t, i) => { const p = S.on('ticks', i * 9) ? S.ease('ticks', 12, i * 9) : 0; return <React.Fragment key={t}><Tick x={70 + (i % 2) * 400} y={808 + Math.floor(i / 2) * 64} at="ticks" d={i * 9} s={40} /><Lab x={126 + (i % 2) * 400} y={812 + Math.floor(i / 2) * 64} s={30} c={C.text} o={p}>{t}</Lab></React.Fragment>; }) : null}
    <Illus x={1690} y={136} o={S.ease('main', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0801 One job each
export const S0801: React.FC = () => {
  const S = useS();
  const gy = 968;
  const pts = [['p1', <>keep <M c={C.gold}>main</M> small</>, C.gold], ['p2', 'gather the settings in a struct', C.teal], ['p3', <>return errors as <M c={C.teal}>Result</M></>, C.orange], ['p4', 'put the logic in a library', C.blue]] as const;
  // one steady ride, left to right and out
  const x = lerp(-160, 2080, Math.min(1, S.f / (S.at('end') + 92)));
  const e = S.on('end') ? S.ease('end', 34) : 0;
  return (<>
    {pts.map(([k, t, c], i) => (
      <In key={k} at={k} x={150} y={190 + i * 96} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 34}}>
        <div style={{width: 62, height: 62, borderRadius: 31, background: rgba(c, 0.16), border: `3px solid ${c}`, boxSizing: 'border-box', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c, textAlign: 'center', lineHeight: '56px'}}>{i + 1}</div>
        <div style={{fontFamily: FONT, fontSize: 50, fontWeight: 700, color: C.text, lineHeight: '62px', height: 62}}>{t}</div></div></In>
    ))}
    {S.on('small') ? <Lab x={1190} y={300} w={600} s={40} c={C.dim} o={S.ease('small', 14)}>in small steps,<br />while it's still small</Lab> : null}
    <Svg><Defs /><g opacity={S.ease('p0', 14)}><Floor y={gy} x0={0} x1={1920} /></g><ellipse cx={x} cy={gy + 3} rx={58} ry={8} fill="#000" opacity={0.4} /><Unicyclist x={x} y={gy} s={1.22} roll={x / 71} wob={Math.sin(S.f / 13) * 1.6} f={S.f} /></Svg>
    {e > 0 ? <div style={{position: 'absolute', left: 150, top: gy - 108, fontFamily: FONT, fontSize: 62, fontWeight: 800, color: C.text, whiteSpace: 'nowrap', clipPath: `inset(-10% ${(1 - e) * 100}% -20% 0)`}}>Keep <M c={C.gold}>main</M> small enough to check by reading.</div> : null}
    {void Txt}
  </>);
};
