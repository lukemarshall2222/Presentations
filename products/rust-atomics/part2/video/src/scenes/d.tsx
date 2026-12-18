// S4 compare and exchange, and S5 the recap.
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {hue} from '@remotion/effects/hue';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, rgba, useS, Ring} from '../kit';
import {Fx, Illus, Note, TH} from '../series';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {A, M, G, Tx, Room, Board, Person, LOOK, Painting, Easel, Slip, Gavel, Ribbons, mix, seg, cl, arc} from '../world';
import {Paddle, Desk} from './c';
import * as X from '../code';

// S4-1: look, same?, replace: three loose cards, then sealed into one
const STEP: [string, string][] = [['look', "what's there?"], ['same?', 'is it 40?'], ['replace', 'make it 45']];
export const S0401: React.FC = () => {
  const S = useS();
  const B0 = {x: 1160, y: 180};
  const seal = S.ease('seal', 16, -4), gap = mix(70, 6, seal);
  const ok = S.on('ok', 8), er = S.on('err', -2);
  const v = er ? '50' : ok ? '45' : '40';
  const cw = 300, tot = cw * 3 + gap * 2, x0 = 900 - tot / 2, cy = 640;
  const cardsOn = S.on('look', -10);
  const riv = (k: 'look' | 'rival', d: number, gx: number, blocked: boolean) => { const p = S.lin(k, 30, d); if (p <= 0 || p >= 1) return null; const y = blocked ? (p < 0.45 ? mix(440, 588, p / 0.45) : mix(588, 700, (p - 0.45) / 0.55)) : mix(440, 980, p), x = blocked && p > 0.45 ? gx + (p - 0.45) * 1300 : gx; return <Slip key={k + d} x={x - 60} y={y - 30} w={120} h={60} s={34} bg={C.red} c="#fff" rot={blocked && p > 0.45 ? (p - 0.45) * 120 : 0} o={Math.min(1, p * 6, (1 - p) * 5)}>bid</Slip>; };
  return (
    <>
      <Room id="41" floor={930} lamp={[1100, 420]} />
      {S.on('cx') ? <RustCard code={X.CX_SIG} x={100} y={130} s={30} at="cx" hl={[{line: 2, at: 'exp', out: 'ok'}, {line: 3, at: 'put', out: 'ok'}, {line: 6, at: 'ok', color: C.green, out: 'err'}, {line: 6, at: 'err', color: C.red}]} /> : null}
      <Board x={B0.x} y={B0.y} w={440} h={260} name="the price" v={v} s={160} cords c={er ? C.red : ok ? C.green : A.cream} glow={ok && !er ? 1 - S.lin('ok', 24, 8) : 0} />
      {/* the bid itself */}
      {!cardsOn ? <>
        <G><Person {...LOOK.A} x={1000} y={1000} s={1.45} f={1} l={[-40, -118]} r={[mix(50, 66, S.ease('bid', 14)), mix(-120, -280, S.ease('bid', 14))]} front={S.on('bid') ? <Paddle x={72} y={-334} n="45" s={0.8} /> : undefined} /></G>
        <div style={{position: 'absolute', left: 1180, top: 560, width: 480, opacity: S.lin('bid', 10), background: A.paper, color: A.ink, borderRadius: 24, padding: '22px 30px', boxSizing: 'border-box', fontFamily: FONT, fontSize: 40, fontWeight: 700, lineHeight: 1.25}}>If it's still at <b style={{color: A.redD}}>40</b>, I'll make it <b style={{color: '#1e5c53'}}>45</b>.</div>
        {ok ? <Tx x={1190} y={760} s={50} b={800} mono c={er ? C.red : C.green} o={S.lin(er ? 'err' : 'ok', 10, 8)}>{er ? 'Err(50)' : 'Ok(40)'}</Tx> : null}
        {ok ? <Tx x={1426} y={770} s={36} b={600} c={C.dim} o={S.lin(er ? 'err' : 'ok', 10, 12)}>{er ? "what's really there" : 'what was there'}</Tx> : null}
      </> : null}
      {/* three cards, loose and then wrapped */}
      {cardsOn ? <>
        <div style={{opacity: S.lin('look', 10, -10)}}>
          <Fx x={x0 - 34} y={cy - 50} w={tot + 68} h={300} effects={seal > 0.15 ? [shrinkwrap({amount: 0.9 * seal, displacement: 2.2 * seal, highlightIntensity: 0.55 * seal, wrinkleDensity: 0.5, edgeTension: 0.8 * seal, seed: 4})] : []}>
            {seal > 0.15 ? <div style={{position: 'absolute', left: 14, right: 14, top: 22, bottom: 22, borderRadius: 18, background: rgba('#9fc3c9', 0.3 * seal), border: `3px solid ${rgba('#e4f5f7', 0.6 * seal)}`}} /> : null}
            {STEP.map(([t, u], i) => <div key={t} style={{position: 'absolute', left: 34 + i * (cw + gap), top: 50, width: cw, height: 200, borderRadius: 14, background: `linear-gradient(170deg, ${A.paper}, ${A.paperD})`, boxShadow: '0 10px 22px rgba(0,0,0,0.4)', textAlign: 'center', color: A.ink, boxSizing: 'border-box', paddingTop: 36}}><div style={{fontFamily: FONT, fontSize: 56, fontWeight: 800, color: [A.redD, '#5b3d86', '#1e5c53'][i]}}>{t}</div><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, marginTop: 10}}>{u}</div></div>)}
          </Fx>
        </div>
        {riv('look', 10, x0 + cw + gap / 2, false)}{riv('look', 26, x0 + cw * 2 + gap * 1.5, false)}{riv('rival', 0, 900 + cw / 2, true)}
        <Tx x={x0 - 34} y={900} w={tot + 68} center s={42} b={800} c={A.brassL} o={S.lin('seal', 12, 4)}>one operation</Tx>
      </> : null}
      <Tx x={100} y={520} s={28} b={600} c={C.dim} o={S.lin('cx', 12, 10)}>two orderings: one for success, one for failure</Tx>
      <Illus x={1440} y={480} />
      <Ribbons on={2} />
    </>
  );
};

// S4-2: the telephone bidder goes round the loop
export const S0402: React.FC = () => {
  const S = useS();
  const s0 = 26, g = rustGeom(100, 130, s0);
  // attempts: value heard, value wanted; two answers come back changed, the third lands
  const t = {l: S.at('load', 4), n: S.at('new'), c: S.at('cx'), a1: S.at('told'), a2: S.at('again', 8), n2: S.at('again', 26), w: S.at('every')};
  const cur = S.f >= t.n2 ? '15' : S.f >= t.a1 ? '14' : '12';
  const want = S.f >= t.n2 ? '16' : S.f >= t.a1 ? '15' : '13';
  const won = S.f >= t.w;
  const board = won ? '16' : S.f >= t.a2 - 4 ? '15' : S.f >= t.c - 6 ? '14' : '12';
  const loopP = S.ease('told', 26), loop2 = S.ease('again', 22, 4);
  const xr = 1150, yb = g.lineY(6), yt = g.lineY(3);
  const line = S.f >= t.w ? 5 : S.f >= t.a2 && S.f < t.n2 ? 6 : S.f >= t.a1 && S.f < t.a1 + 24 ? 6 : S.f >= t.c && S.f < t.a1 ? 4 : S.f >= t.n ? 3 : 1;
  const pad = (txt: string, y: number, c: string, b = 700) => <text x={0} y={y} textAnchor="middle" fontFamily={M} fontWeight={b} fontSize={44} fill={c}>{txt}</text>;
  return (
    <>
      <Room id="42" floor={960} lamp={[1330, 420]} />
      <RustCard code={X.INC} x={100} y={130} s={s0} w={1090}>
        <div style={{position: 'absolute', left: 10, top: 22 + line * s0 * 1.5, width: 1070, height: s0 * 1.5, borderRadius: 6, background: rgba(line === 6 ? C.red : line === 5 ? C.green : C.gold, 0.16), borderLeft: `5px solid ${line === 6 ? C.red : line === 5 ? C.green : C.gold}`, boxSizing: 'border-box', opacity: S.on('load') ? 1 : 0}} /></RustCard>
      {/* the loop, drawn along the code's own lines */}
      <G>{[loopP, loop2].map((p, i) => p > 0 ? <g key={i}><path d={`M${g.colX(37)},${yb} H${xr + 40 - 0} Q${xr + 62},${yb} ${xr + 62},${yb - 22} V${yt + 22} Q${xr + 62},${yt} ${xr + 40},${yt} H${g.colX(32)}`} fill="none" stroke={C.gold} strokeWidth={i ? 10 : 6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={i ? 1 : 0.8} />{p > 0.95 ? <path d={`M${g.colX(32) - 6},${yt} l22,-13 v26 z`} fill={C.gold} /> : null}</g> : null)}</G>
      <Board x={1300} y={210} w={400} h={240} name="a" v={board} s={140} cords c={won ? C.green : A.cream} glow={won ? 1 - S.lin('every', 24) : 0} />
      <G>
        {/* side desk with telephone and notepad */}
        <Person {...LOOK.A} x={1250} y={960} s={1.5} f={1} look={S.f >= t.n && S.f < t.c ? 0.9 : 0.2} l={[14, -262]} r={[92, -150]} front={<g transform="translate(16,-268) rotate(-20)"><path d="M-4,-30 q-14,30 0,62" stroke="#15181c" strokeWidth={13} fill="none" strokeLinecap="round" /></g>} />
        <rect x={1150} y={800} width={590} height={30} rx={8} fill={A.woodL} /><rect x={1172} y={830} width={546} height={180} fill={A.wood} />
        <g transform="translate(1655,800)"><path d="M-62,0 Q-58,-52 0,-54 Q58,-52 62,0 Z" fill="#15181c" /><circle cx={0} cy={-26} r={19} fill="#2b3036" stroke={A.brass} strokeWidth={4} /><path d="M-62,-6 C-120,50 -220,20 -300,-30 S-420,-130 -386,-196" stroke="#15181c" strokeWidth={7} fill="none" opacity={0.9} /></g>
        <g transform="translate(1460,690)"><rect x={-86} y={-82} width={172} height={188} rx={6} fill={A.paper} stroke={A.paperD} strokeWidth={5} /><rect x={-86} y={-82} width={172} height={24} fill={A.redD} />
          {S.on('load', 4) ? pad(cur, -4, A.ink) : null}{S.on('new') ? <><line x1={-50} x2={50} y1={16} y2={16} stroke={A.inkSoft} strokeWidth={4} />{pad(want, 68, '#1e5c53', 800)}</> : null}</g>
      </G>
      {S.on('cx') && !won ? <div style={{position: 'absolute', left: 1290, top: 500, width: 400, opacity: S.lin('cx', 8), background: A.paper, color: A.ink, borderRadius: 18, padding: '10px 18px', boxSizing: 'border-box', textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700}}>if it's still {cur}, make it {want}</div> : null}
      {[['told', 0, '14'], ['again', 8, '15']].map(([k, d, v]) => { const p = S.lin(k as any, 16, d as number); if (p <= 0 || p >= 1) return null; const [x, y] = arc(1430, 420, 1350, 640, p, 10); return <Slip key={k as string} x={x} y={y} w={110} h={76} s={44} bg={C.red} c="#fff">{v}</Slip>; })}
      {S.on('meas') ? <div style={{opacity: S.lin('meas', 12)}}>
        <Tx x={100} y={682} s={42} b={800}>400,000 increments, 4 threads</Tx>
        <div style={{position: 'absolute', left: 100, top: 752, width: 860 * S.ease('meas', 26), height: 44, borderRadius: 9, background: C.teal}} /><div style={{position: 'absolute', left: 100, top: 808, width: 86 * S.ease('meas', 26, 14), height: 44, borderRadius: 9, background: C.red}} />
        <Tx x={206} y={808} s={34} b={700} c={C.red}>about 40,000 retries</Tx>
        <Tx x={560} y={808} s={34} b={800} c={C.green} o={S.lin('exact', 10)}>total: 400,000</Tx>
      </div> : null}
      <Note x={100} y={872} w={860} at="meas" d={16} s={25}>37,421 to 43,612 retries over four runs on one ARM64 laptop</Note>
      <Tx x={100} y={590} s={36} b={700} c={A.brassL} o={S.lin('every', 12)}>swap in any sum, and it's any operation</Tx>
      <Ribbons on={2} />
    </>
  );
};

// S4-3: a painting shifts through hue and back while the bidder looks at the notepad
export const S0403: React.FC = () => {
  const S = useS();
  const out = S.ease('b', 34, -8), bk = S.ease('back', 34), deg = out * 170 + bk * 190, state = S.on('back', 18) ? 'A' : S.on('b', 10) ? 'B' : 'A';
  const up = S.ease('finds', 14, -4), rep = S.lin('fine', 12), tr = S.ease('aba', 16);
  return (
    <>
      <Room id="43" floor={880} lamp={[1150, 420]} />
      <G><Easel x={1150} y={970} s={1.75} /></G>
      <G><Painting id="43" x={820} y={170} w={650} h={464} v={0} /></G>
      <Fx x={855} y={205} w={580} h={394} effects={deg > 0.5 && deg < 359.5 ? [hue({degrees: deg})] : []}><svg width={580} height={394} viewBox="35 35 580 394"><Painting id="43i" x={0} y={0} w={650} h={464} v={0} /></svg></Fx>
      <Board x={1050} y={696} w={200} h={140} name="value" v={state} s={88} c={state === 'A' ? A.cream : '#f09bd0'} />
      <G><Person {...LOOK.A} x={520} y={1000} s={1.75} f={1} look={1 - up * 1.1 + 0.25 * Math.sin(Math.PI * S.lin('finds', 16, 14))} l={[8, -150]} r={[62, -150]} front={<g transform="translate(40,-160)"><rect x={-34} y={-22} width={78} height={52} rx={5} fill={A.paper} stroke={A.inkSoft} strokeWidth={3} transform="rotate(-12)" /><text x={4} y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={32} fill={A.ink} transform="rotate(-12)">A</text></g>} /></G>
      {up > 0.2 ? <div style={{position: 'absolute', left: 130, top: 392, width: 560, opacity: S.lin('finds', 10), textAlign: 'center'}}><span style={{display: 'inline-block', background: A.paper, color: A.ink, borderRadius: 22, padding: '14px 28px', fontFamily: FONT, fontSize: 40, fontWeight: 700}}>still A. Go ahead.</span></div> : null}
      <Tx x={100} y={140} s={64} b={800} mono c={A.brassL} o={S.lin('a', 10)}><>A<span style={{opacity: S.lin('b', 10)}}>{' → '}<span style={{color: '#f09bd0'}}>B</span></span><span style={{opacity: S.lin('back', 10)}}>{' → '}A</span></></Tx>
      <Tx x={104} y={236} s={34} b={700} mono c={C.green} o={S.lin('finds', 12, 10)}>A to B to A: Ok(8)</Tx>
      {/* for us only: the middle state, replayed */}
      {rep > 0 ? <div style={{position: 'absolute', left: 1440, top: 690, opacity: rep}}><div style={{position: 'absolute', left: -7, top: -7, width: 258, height: 192, background: A.brass, borderRadius: 4}} /><div style={{position: 'relative'}}><svg width={244} height={178} viewBox="18 13 208 152" style={{filter: 'hue-rotate(170deg)', outline: 'none'}}><Painting id="43b" x={0} y={0} w={244} h={178} v={0} /></svg><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center', marginTop: 10}}>it was B here</div></div></div> : null}
      {tr > 0 ? <Tx x={102} y={292} s={56} b={800} c={C.red} o={tr}>the ABA problem</Tx> : null}
      <Illus x={1500} y={960} />
      <Ribbons on={2} />
    </>
  );
};

// S4-4: the same instructions, until the branch after the store
const AsmCard: React.FC<{code: string; x: number; y: number; w: number; s: number; title: string; border: string; p: number; hot: number; hp: number}> = ({code, x, y, w, s, title, border, p, hot, hp}) => {
  const L = code.split('\n'), shown = Math.floor(code.length * p); let used = 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, background: '#1b1e25', border: `2px solid ${rgba(border, 0.5)}`, borderTop: `6px solid ${border}`, borderRadius: 18, boxSizing: 'border-box', padding: '14px 0 18px', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
    <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: border, padding: '0 28px 8px'}}>{title}</div>
    {L.map((l, i) => { const n = Math.max(0, Math.min(l.length, shown - used)); used += l.length + 1; const lab = /^\S/.test(l), m = /^(\s+)(\S+)(.*)$/.exec(l.slice(0, n)); return <div key={i} style={{fontFamily: M, fontSize: s, lineHeight: `${s * 1.36}px`, height: s * 1.36, whiteSpace: 'pre', padding: '0 28px', color: lab ? A.brassL : C.text, background: i === hot ? rgba(border, 0.28 * hp) : undefined}}>{lab || !m ? l.slice(0, n) : <>{m[1]}<span style={{color: C.blue, fontWeight: 700}}>{m[2]}</span>{m[3]}</>}</div>; })}
  </div>;
};
export const S0404: React.FC = () => {
  const S = useS();
  const p = S.lin('asm', 60), lp = S.ease('loop', 22), fp = S.ease('fail', 22), nest = S.ease('already', 26), use = S.ease('use', 14), st = S.ease('strong', 14);
  const s = 28, lh = s * 1.36, top = 190 + 14 + 45;                  // first code line's top (card border 6, title 45)
  const yl = (i: number) => top + 6 + (i + 0.5) * lh;
  const lx = 140, rx = 960, w = 600;
  const SL = X.ASM_S.split('\n'), WL = X.ASM_W.split('\n');
  const sHot = SL.findIndex(l => l.includes('cbnz')), sTo = SL.findIndex(l => l.startsWith('LBB0_1')), wHot = WL.findIndex(l => l.includes('cbnz')), wTo = WL.findIndex(l => l.startsWith('LBB1_4'));
  return (
    <>
      <Room id="44" floor={990} lamp={[900, 420]} />
      <AsmCard code={X.ASM_S} x={lx + 40} y={184} w={w} s={s} title="compare_exchange" border={C.teal} p={p} hot={sHot} hp={lp} />
      <AsmCard code={X.ASM_W} x={rx + 40} y={184} w={w} s={s} title="compare_exchange_weak" border={A.cx} p={p} hot={wHot} hp={fp} />
      <G>
        {lp > 0 ? <g><path d={`M${lx + 480},${yl(sHot)} H${lx + 630} Q${lx + 690},${yl(sHot)} ${lx + 690},${yl(sHot) - 50} V${yl(sTo) + 50} Q${lx + 690},${yl(sTo)} ${lx + 630},${yl(sTo)} H${lx + 230}`} fill="none" stroke={C.gold} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lp} />{lp > 0.95 ? <path d={`M${lx + 210},${yl(sTo)} l30,-17 v34 z`} fill={C.gold} /> : null}</g> : null}
        {fp > 0 ? <g><path d={`M${rx + 480},${yl(wHot)} H${rx + 630} Q${rx + 690},${yl(wHot)} ${rx + 690},${yl(wHot) + 50} V${yl(wTo) - 40} Q${rx + 690},${yl(wTo)} ${rx + 630},${yl(wTo)} H${rx + 230}`} fill="none" stroke={C.red} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - fp} />{fp > 0.95 ? <path d={`M${rx + 210},${yl(wTo)} l30,-17 v34 z`} fill={C.red} /> : null}</g> : null}
        {/* the outline of the loop we already had, round the strong version */}
        {nest > 0 ? <path d={`M${mix(lx, rx, use) + 20},150 H${mix(lx, rx, use) + 735} V${mix(850, 922, use)} H${mix(lx, rx, use) + 20} Z`} fill="none" stroke={C.gold} strokeWidth={7} strokeDasharray="18 13" opacity={nest} /> : null}
      </G>
      {nest > 0 ? <Tx x={mix(lx, rx, use) + 250} y={128} w={440} right s={30} b={800} c={C.gold} o={nest} style={{textShadow: '0 0 12px #0e1613, 0 0 12px #0e1613'}}><span style={{background: '#14201b', padding: '0 12px'}}>your own loop</span></Tx> : null}
      {use > 0 ? <div style={{position: 'absolute', left: rx + 46, top: 126, opacity: use, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.bg, background: A.cx, borderRadius: 12, padding: '4px 20px'}}>in a loop: use this</div> : null}
      {st > 0 ? <div style={{position: 'absolute', left: lx + 46, top: 126, opacity: st, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.bg, background: C.teal, borderRadius: 12, padding: '4px 20px'}}>no loop: use this</div> : null}
      <Note x={rx + 40} y={930} w={740} at="asm" d={50} s={25}>{"the basic ARM64 target; newer ARM chips have one cas instruction, and there both compile to the same code"}</Note>
      <Ribbons on={2} />
    </>
  );
};

// S4-5: the height bar in front of the desk
export const S0405: React.FC = () => {
  const S = useS();
  const go = S.ease('cx', 44, -20), stop = S.ease('cant', 30), meth = S.ease('method', 16);
  const passed = S.on('cx', 14);
  const gx = 1200;
  return (
    <>
      <Room id="45" floor={830} lamp={[1300, 420]} />
      <div style={{opacity: 1 - meth, display: meth < 1 ? undefined : 'none'}}><RustCard code={X.ID_CAS} x={100} y={130} s={26} at={0} hl={[{line: 2, at: 'load', out: 'check'}, {line: 4, at: 'check', out: 'cx'}, {line: 5, at: 'cx', out: 'cant', color: A.cx}]} /></div>
      {S.on('method') ? <><RustCard code={X.ID_UPD} x={100} y={130} s={31} at="method" hl={[{line: 2, at: 'method', d: 8, from: 12, to: 24}]} /><Tx x={104} y={428} s={36} b={700} c={C.teal} o={S.lin('try', 12)}><><span style={{fontFamily: M}}>try_update</span> on the newest compilers</></Tx></> : null}
      <Board x={1440} y={230} w={290} h={196} name="NEXT_ID" v={passed ? '1000' : '999'} s={100} cords c={stop > 0.3 ? C.green : A.cream} />
      <G>
        <Person {...LOOK.auct} x={1480} y={860} s={1.15} f={-1} l={[-60, -150]} r={[60, -140]} /><Desk x={1500} y={720} w={420} />
        <Paddle x={1570} y={650} n={passed ? '1000' : '999'} s={0.85} />
        {/* the caller with 999 goes under; 1000 and the rest are stopped */}
        <Person {...LOOK.B} x={mix(900, 1330, go)} y={985} s={1.0} f={1} walk={go > 0 && go < 0.98 ? S.f / 4 : undefined} r={[40, -130]} tag="999" o={S.lin('load', 10)} />
        {S.on('cant', -12) ? [0, 1, 2, 3, 4].map(i => { const q = S.ease('cant', 26, -12 + i * 12), k = [LOOK.A, LOOK.C, LOOK.D, LOOK.main, LOOK.clerk][i]; return <Person key={i} {...k} x={mix(-120, 950 - i * 185, q)} y={i % 2 ? 1004 : 988} s={i === 0 ? 1.2 : 1.05} f={1} walk={q < 0.98 ? S.f / 4 : undefined} tag={i === 0 ? '1000' : undefined} r={i === 0 ? [mix(50, 70, q), mix(-120, -210, q)] : undefined} />; }) : null}
        {/* the gate with its bar */}
        <rect x={gx - 10} y={560} width={20} height={440} rx={8} fill={A.brass} /><ellipse cx={gx} cy={1002} rx={52} ry={11} fill={A.brassD} /><circle cx={gx} cy={552} r={18} fill={A.brassL} />
        <g transform={`rotate(${-4 * Math.sin(Math.PI * S.lin('cant', 10, 22))},${gx},640)`}><rect x={gx - 190} y={626} width={200} height={26} rx={10} fill={A.red} />{[0, 1, 2, 3].map(i => <rect key={i} x={gx - 180 + i * 48} y={626} width={22} height={26} fill={A.paper} />)}</g>
        <rect x={gx - 140} y={568} width={124} height={46} rx={9} fill={A.ink} stroke={A.brass} strokeWidth={4} /><text x={gx - 78} y={602} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={32} fill={A.brassL}>1000</text>
      </G>
      <div style={{position: 'absolute', left: 100, top: meth > 0 ? 520 : 618, opacity: S.lin('cant', 12, 20), fontFamily: M, fontSize: 27, fontWeight: 700, color: C.green, background: '#101216', borderRadius: 12, padding: '10px 20px'}}>after 1000 ids and 2 panics the counter is 1000</div>
      <Ribbons on={2} />
    </>
  );
};

// S4-6: two random keys, one lock
const KeyShape: React.FC<{c: string; teeth: number[]; cut: number; gid: string}> = ({c, teeth, cut, gid}) => {
  let d = 'M150,78 H470'; teeth.forEach((h, i) => { const x = 470 - i * 46; d += ` V${mix(118, 92 + h * 9, cut)} H${x - 46}`; }); d += ' V122 H150 Z';
  return <svg width={520} height={200} viewBox="0 0 520 200"><defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.55} /><stop offset="0.4" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.3} /></linearGradient></defs>
    {[c, `url(#${gid})`].map((f, i) => <g key={i} fill={f}><path d={d} /><path fillRule="evenodd" d="M90,24 a76,76 0 1 0 0.1,0 Z M90,66 a34,34 0 1 1 -0.1,0 Z" /></g>)}</svg>;
};
const EXC = X.KEY_CAS.split('\n').slice(4, 9).map(l => l.slice(8)).join('\n');
export const S0406: React.FC = () => {
  const S = useS();
  const born = S.ease('two', 14), fizz = 1 - S.ease('two', 26, 20), twoP = S.ease('two', 16), fly = S.ease('only', 60, 8);
  const inn = S.ease('stored', 20), turn = S.ease('stored', 12, 20), rej = S.ease('fails', 18), copy = S.ease('fails', 30, 30), thr = S.ease('thrown', 22);
  const T1 = [0, 3, 1, 4, 2], T2 = [4, 1, 3, 0, 4];
  const lockX = 1420, lockY = 590;
  const Key = ({x, y, c, t, n, o, rot = 0, id, k = 0.62, ky = 1}: {x: number; y: number; c: string; t: number[]; n: string; o: number; rot?: number; id: string; k?: number; ky?: number}) => o <= 0.002 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: 520, height: 200, transform: `scale(${k},${k * ky}) rotate(${rot}deg)`, transformOrigin: '50% 50%'}}>
      <Fx w={520} h={200} style={{opacity: o}} effects={fizz > 0.01 && !S.on('only') ? [whiteNoise({amount: 0.85 * fizz, seed: Math.floor(S.f / 2) + t[0]})] : []}><KeyShape c={c} teeth={t} cut={1 - fizz} gid={id} /></Fx>
      {fizz < 0.2 && n ? <div style={{position: 'absolute', left: 0, right: 0, top: 192, textAlign: 'center', fontFamily: M, fontSize: 48, fontWeight: 700, color: c, opacity: o * (1 - fizz)}}>{n}</div> : null}
    </div>);
  // hover positions during the countdown: mid-air, A a little ahead
  const ax = mix(mix(420, 800, fly), lockX - 318, inn), ay = mix(mix(360, 400, fly), lockY - 100, inn);
  const bx = mix(mix(420, 720, fly), mix(lockX - 500, 960, thr), rej), bY = mix(mix(528, 575, fly), mix(lockY - 100, 815, thr), rej);
  return (
    <>
      <Room id="46" floor={900} lamp={[1400, 480]} />
      <RustCard code={X.KEY_CAS} x={100} y={130} s={26} out="two" hl={[{line: 4, at: 'key'}]} />
      <RustCard code={EXC} x={100} y={130} s={28} at="two" hl={[{line: 1, at: 'only', out: 'fails', color: A.cx}, {line: 3, at: 'fails', color: C.red, out: 'strong'}, {line: 1, at: 'strong', color: A.cx}]} />
      {S.on('just') ? <div style={{opacity: S.lin('just', 10) * (S.on('only') ? 1 - 0.0 * S.lin('only', 10) : 1), position: 'absolute', left: 100, top: 726, fontFamily: M, fontSize: 28, fontWeight: 700, lineHeight: 1.7, whiteSpace: 'pre', color: C.text}}>
        <div><span style={{display: 'inline-block', width: 310}}>{paintRust('store')}</span><span style={{color: C.red}}>[1111, 2222, 2222]</span></div>
        <div style={{opacity: S.lin('stored', 10)}}><span style={{display: 'inline-block', width: 310}}>{paintRust('compare_exchange')}</span><span style={{color: C.green}}>[1111, 1111, 1111]</span></div></div> : null}
      <Note x={100} y={828} w={900} at="just" s={25}>two callers at once, then one later; the keys are made-up numbers</Note>
      {/* the lock */}
      <G>
        <path d={`M${lockX - 40},${lockY - 150} V${lockY - 260} a105,105 0 0 1 210,0 V${lockY - 150}`} fill="none" stroke="#aeb7c2" strokeWidth={42} /><path d={`M${lockX - 52},${lockY - 150} V${lockY - 260} a117,117 0 0 1 117,-117`} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={8} />
        <rect x={lockX - 110} y={lockY - 160} width={350} height={320} rx={34} fill={A.brass} /><rect x={lockX - 110} y={lockY - 160} width={350} height={320} rx={34} fill="none" stroke={A.brassD} strokeWidth={10} /><rect x={lockX - 84} y={lockY - 134} width={298} height={70} rx={16} fill="#fff" opacity={0.16} />
        <text x={lockX + 65} y={lockY + 128} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={56} fill={A.ink}>{inn > 0.9 ? '1111' : '0'}</text><text x={lockX + 65} y={lockY - 84} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={40} fill={A.ink}>KEY</text>
        <circle cx={lockX + 65} cy={lockY} r={42} fill={A.ink} /><rect x={lockX + 55} y={lockY - 10} width={20} height={58} fill={A.ink} />
        {/* discard tray */}
        {S.on('thrown', -20) ? <g opacity={S.lin('thrown', 10, -20)}><path d="M1060,930 H1580 L1550,1000 H1090 Z" fill={A.wood} /><rect x={1050} y={918} width={540} height={18} rx={7} fill={A.woodL} /><text x={1465} y={980} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={36} fill={A.paper}>discard</text></g> : null}
      </G>
      <Key id="k1" x={ax} y={ay} c={TH.A} t={T1} n={inn > 0.1 ? '' : '1111'} o={born} k={0.62} ky={1 - 0.55 * Math.sin(Math.PI * turn)} />
      <Key id="k2" x={bx} y={bY} c={TH.B} t={T2} n={thr > 0.3 ? '' : '2222'} o={twoP} rot={thr * 24} />
      {copy > 0 ? <Key id="k3" x={mix(lockX - 318, 420, copy)} y={mix(lockY - 100, 470, copy)} c={TH.A} t={T1} n="1111" o={cl(copy * 2)} k={0.55} /> : null}
      <Tx x={560} y={440} w={300} s={40} b={700} mono c={C.red} o={S.lin('fails', 12, 50)}>Err(1111)</Tx>
      <Tx x={100} y={884} s={36} b={700} c={A.cx} o={S.lin('strong', 12)}>no loop here, so not the weak version</Tx>
      <Ring x={1690} y={860} r={62} />
      <Ribbons on={2} />
    </>
  );
};

// S5-1: the three ribbons unroll; the million fills to the top
export const S0501: React.FC = () => {
  const S = useS();
  const R: [string, string, string, string, string][] = [['msg', 'a message', 'one writes, others read', 'load  store', A.ls], ['many', 'many writers', 'all updating one value', 'fetch_add  fetch_max  swap', A.fm], ['dep', 'only if', "depends on what's there", 'compare_exchange', A.cx]];
  const mil = S.ease('line', 70), full = S.f >= S.at('line', 62), gv = S.at('mil', 10), dn = cl((S.f - gv + 7) / 7) ** 2, done = S.f >= gv;
  const Y0 = 130, rh = 138;
  return (
    <>
      <Room id="51" floor={960} lamp={[960, 420]} />
      {R.map(([k, t, u, ops, c], i) => { const p = S.ease(k, 24); const y = Y0 + i * rh; return <React.Fragment key={k}>
        <div style={{position: 'absolute', left: mix(1780, 100, p), top: y, width: mix(40, 1720, p), height: 118, background: c, borderRadius: 6, boxShadow: '0 12px 26px rgba(0,0,0,0.4)', overflow: 'hidden', opacity: p > 0 ? 1 : 0, color: '#1c1713'}}>
          <div style={{position: 'absolute', left: 36, top: 16, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 44, fontWeight: 800, opacity: seg(p, 0.6, 1)}}>{t}</div><div style={{position: 'absolute', left: 36, top: 70, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 28, fontWeight: 600, opacity: 0.8 * seg(p, 0.6, 1)}}>{u}</div>
          <div style={{position: 'absolute', left: 620, top: 34, whiteSpace: 'pre', fontFamily: M, fontSize: 40, fontWeight: 700, opacity: seg(p, 0.6, 1)}}>{ops}</div></div>
        {p <= 0 ? <G><path d={`M${1744 + i * 52},-20 V90 l20,-18 l20,18 V-20 Z`} fill={c} /></G> : null}
      </React.Fragment>; })}
      <div style={{position: 'absolute', left: 100, top: Y0 + 3 * rh + 4, width: 1720 * S.ease('twov', 16), height: 5, background: A.brass}} />
      <Tx x={136} y={Y0 + 3 * rh + 28} s={44} b={800} o={S.lin('twov', 12)}>two values together</Tx><Tx x={720} y={Y0 + 3 * rh + 30} s={40} b={700} mono c={C.teal} o={S.lin('twov', 12, 8)}>Mutex</Tx>
      {S.on('line') ? <div style={{opacity: S.lin('line', 10)}}>
        {/* the ticket is whole again, with the one changed line */}
        <div style={{position: 'absolute', left: 100, top: 668, width: 780, height: 100, background: `linear-gradient(175deg, ${A.paper}, ${A.paperD})`, borderRadius: 10, boxShadow: '0 12px 26px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: A.ink, fontFamily: M, fontSize: 34, fontWeight: 700}}>counter.fetch_add(1, Relaxed);</div>
        <Tx x={980} y={690} w={840} right s={52} b={800} mono c={A.brassL}>1,000,000</Tx>
        <div style={{position: 'absolute', left: 100, top: 796, width: 1720, height: 92, borderRadius: 14, border: `4px dashed ${rgba(A.brassL, 0.8)}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 108, top: 804, width: 1704 * mil, height: 76, borderRadius: 9, background: `linear-gradient(180deg, ${C.green}, #2f8f5c)`}} />
        <Tx x={140} y={812} s={48} b={800} mono c="#fff">{Math.round(1e6 * mil).toLocaleString('en-US')}</Tx>
      </div> : null}
      <G>
        {S.on('mil', -14) ? <g opacity={S.lin('mil', 8, -14)}><rect x={1330} y={1000} width={180} height={22} rx={8} fill={A.woodL} /><g transform="translate(1640,940)"><Gavel x={0} y={0} a={mix(46, 0, dn)} s={0.66} /></g></g> : null}
      </G>
      {void full}{void done}
    </>
  );
};
