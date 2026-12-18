// From words to code, and the harness (S0401 to S0506).
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {sphere} from '@remotion/effects/sphere';
import {mirror} from '@remotion/effects/mirror';
import {C, FONT, H, MONO, Ring, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {facets} from '../rock';
import {Emboss} from './c';
import {Bag, Biner, Bolt, Chalk, Code, Coin, Cross, Dots, P2, Pane, Plate, PlateH, Rope, Shelf, Strip, Tab, Tag5, Tick, Tin, Tx, clamp01, crv, curve, ez, io, lerp, lin, mix, pulse, since, steps, swing, win} from '../motifs';

// ================================================================ S0401 Tie each word to the crate
export const S0401: React.FC = () => {
  const S = useS();
  const rx = 1010, items: [string, number][] = [['fn balance(&self) -> nat', 420], ['fn withdraw(&mut self, amount: u64)', 590], ['fn deposit(&mut self, amount: u64)', 760]];
  const sway = Math.sin(S.f * 0.07) * 24, b1 = io(S, 'b1', 24, 2), b2 = io(S, 'b2', 24, 2), wr = io(S, 'wrong', 30, 4);
  const L1: P2 = [lerp(960 + sway, rx - 34, b1), lerp(540, 420, b1)], o2: P2 = [lerp(720 - sway, rx - 34, b2), lerp(700, 590, b2)], L2: P2 = [o2[0] - Math.sin(wr * Math.PI) * 150, lerp(o2[1], 760, wr)];
  const top1: P2 = [862, 292], top2: P2 = [430, 292];
  const cord = (a: P2, b: P2, taut: number, w: number) => crv([a, [lerp(a[0], b[0], 0.35) - (1 - taut) * 50, lerp(a[1], b[1], 0.45) + (1 - taut) * 50], [b[0] - w - 26, b[1] - 6 + (1 - taut) * 12], [b[0] - w, b[1]]]);
  const shift = wr * 150, route = curve([[200, 980], [240, 840], [190, 700], [260, 520], [210, 390]]);
  const gate = (k: string, d: number) => pulse(S, k, 16, d);
  return <>
    <H>Tie each word to the crate</H><Strip on={3} />
    <Pane x={100} y={222} at="t0" mono s={32}>IF excess_withdrawal THEN balance@post == balance@pre</Pane>
    <Svg>
      <g transform={`translate(${shift},0)`} opacity={lin(S, 'now', 16)}><Dots c={route} gap={27} r={8.5} /></g>
      {wr > 0 ? <Dots c={route} gap={27} r={8.5} o={0.16} /> : null}
      <Rope d={cord(top2, L2, b2, 330)} w={8} c="#c9b48a" /><Rope d={cord(top1, L1, b1, 170)} w={8} c="#c9b48a" />
      {items.map(([t, y], i) => <g key={i} opacity={lin(S, 'bind', 12, i * 5)}><circle cx={rx + 4} cy={y} r={23} fill="none" stroke={M.steelDk} strokeWidth={15} /><circle cx={rx + 4} cy={y} r={23} fill="none" stroke={M.steel} strokeWidth={9} /></g>)}
      <Biner x={L1[0] - 34} y={L1[1]} s={0.95} rot={-90} gate={gate('b1', 14)} o={lin(S, 'bind', 10)} /><Biner x={L2[0] - 34} y={L2[1]} s={0.95} rot={-90} gate={Math.max(gate('b2', 14), gate('wrong', 22))} o={lin(S, 'bind', 10)} />
    </Svg>
    {items.map(([t, y], i) => <Pane key={i} x={rx + 42} y={y - 38} at="bind" d={i * 5} mono s={30} c={(i === 0 && b1 > 0.9) || (i === 1 && b2 > 0.9 && wr < 0.1) ? C.green : i === 2 && wr > 0.9 ? C.red : C.line}>{t}</Pane>)}
    <div style={{position: 'absolute', left: L1[0] - 222, top: L1[1] - 23}}><Emboss t="balance" k="state" s={30} /></div>
    <div style={{position: 'absolute', left: L2[0] - 398, top: L2[1] - 23}}><Emboss t="excess_withdrawal" k="event" s={30} /></div>
    <Pane x={rx + 42} y={472} at="b1" d={20} s={28} c={C.green}>balance  →  <span style={{fontFamily: MONO}}>s.balance() as int</span></Pane>
    {S.on('wrong', 20) ? null : <Pane x={rx + 42} y={642} at="b2" d={20} s={28} c={C.green}>a call with <span style={{fontFamily: MONO, fontSize: 26}}>amount {'>'} self_.balance()</span></Pane>}
    <Pane x={460} y={908} at="risk" s={34} c={C.gold}>the riskiest step</Pane>
    <Pane x={800} y={908} at="wrong" d={30} s={34} c={C.red}>a perfect proof of something nobody asked</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0402 Let the verifier compare the drafts
const KA: P2[] = [[-430, 0], [-210, 14], [-50, 74], [96, 40], [84, -76], [-70, -84], [-104, 20], [30, 84], [210, 4], [430, 0]];
const KB: P2[] = [[-430, 0], [-230, -18], [-80, -92], [106, -74], [130, 56], [-26, 94], [-140, 6], [-16, -44], [200, 12], [430, 0]];
const KT: P2[] = [[-430, 0], [-190, 0], [-38, 12], [30, 12], [26, -26], [-26, -28], [-32, 10], [18, 30], [190, 0], [430, 0]];
const KL: P2[] = [[-430, 0], [-240, 10], [-60, 80], [84, 66], [124, -60], [-40, -100], [-120, 10], [20, 78], [200, 8], [430, 0]];
const KC: P2[] = [[-430, 0], [-190, 0], [-38, 14], [40, 8], [112, -86], [-30, -122], [-40, 6], [18, 32], [190, 0], [430, 0]];
const Knot: React.FC<{x: number; y: number; a: P2[]; b: P2[]; p: number; c?: string; tug?: number}> = ({x, y, a, b, p, c = M.rope, tug = 0}) => {
  const cv = curve(a.map((q, i) => [Math.round(lerp(q[0], b[i][0], p) + (i > 7 ? tug : i < 2 ? -tug : 0)), Math.round(lerp(q[1], b[i][1], p))] as P2));
  const cuts = [0, 0.36, 0.5, 0.64, 1];
  return <g transform={`translate(${x},${y})`}>{[0, 1, 2, 3].map(i => <Rope key={i} d={cv.d(cuts[i], Math.min(1, cuts[i + 1] + 0.005))} w={25} c={c} />)}</g>;
};
export const S0402: React.FC = () => {
  const S = useS();
  const Y = [370, 610, 830], KX = 1010;
  const pull = io(S, 'ab', 40, 22), cp = io(S, 'c', 40, 26), tug = S.on('ab', 22) && pull < 1 ? 12 : 0;
  const lab = ['amount > balance', '!(amount <= balance)', 'amount >= balance'];
  return <>
    <H>Let the verifier compare the drafts</H><Strip on={3} />
    <Svg>
      <g opacity={lin(S, 'ab', 12)}><Knot x={KX} y={Y[0]} a={KA} b={KT} p={pull} tug={tug} /><Knot x={KX} y={Y[1]} a={KB} b={KT} p={pull} tug={tug} /></g>
      <g opacity={lin(S, 'c', 12)}><Knot x={KX} y={Y[2]} a={KL} b={KC} p={cp} c="#d98b7c" tug={S.on('c', 26) && cp < 1 ? 12 : 0} /></g>
      {S.on('same') ? <g><Chalk d={`M 1470 ${Y[0]} C 1530 ${Y[0]} 1530 ${Y[1]} 1470 ${Y[1]}`} c={C.green} w={7} p={ez(S, 'same', 16)} /></g> : null}
      <Tab x={KX + 190} y={Y[2] - 92} a="start" t="amount == balance" mono s={28} c={C.red} line={C.red} o={lin(S, 'ex', 12)} />
      {S.on('ex') ? <circle cx={KX + 34} cy={Y[2] - 66} r={92} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="18 13" opacity={ez(S, 'ex', 12)} /> : null}
    </Svg>
    {lab.map((t, i) => <React.Fragment key={t}><Pane x={100} y={Y[i] - 36} at={i < 2 ? 'ab' : 'c'} d={i * 4 % 8} s={29}><b style={{color: i < 2 ? M.ropeHi : C.red, marginRight: 16}}>{'ABC'[i]}</b><span style={{fontFamily: MONO}}>{t}</span></Pane></React.Fragment>)}
    <Pane x={1545} y={452} at="same" d={10} s={32} c={C.green}>the same:<br />Verus proves it</Pane>
    <Pane x={1490} y={Y[2] - 40} at="ex" d={16} s={29} c={C.red} w={350}>A: fine<br />C: too much</Pane>
    <Pane x={100} y={930} at="stop" s={33} c={C.gold}>they differ: stop and ask a person</Pane>
    <Tag5 x={1690} y={150} at="t0" d={20} s={28} />
    <Illus x={1200} y={56} t="for example" />
  </>;
};

// ================================================================ S0403 A binding that never changes
export const S0403: React.FC = () => {
  const S = useS();
  const X = 560, Y = 640, rot = 360 * io(S, 'tell', 120, 4) - 18;
  return <>
    <H>A binding that never changes</H><Strip on={3} />
    <Svg>
      <ellipse cx={X + 14} cy={Y + 22} rx={300} ry={296} fill="#000" opacity={0.4} />
      {['N', 'E', 'S', 'W'].map((l, i) => { const a = i * Math.PI / 2; return <Tx key={l} x={X + Math.sin(a) * 345} y={Y - Math.cos(a) * 345 + 14} s={40} c={C.dim}>{l}</Tx>; })}
      <g transform={`translate(${X},${Y}) rotate(${rot})`}>
        <rect x={-26} y={-338} width={52} height={60} rx={12} fill={M.brassLo} /><circle cy={-340} r={26} fill="none" stroke={M.brass} strokeWidth={11} />
        <circle r={290} fill={M.brassLo} /><circle r={280} fill={M.brass} /><circle r={248} fill="#efe9db" stroke={M.brassLo} strokeWidth={5} />
        {Array.from({length: 72}, (_, i) => <line key={i} x1={0} y1={-240} x2={0} y2={i % 6 ? -226 : -208} stroke={M.ink} strokeWidth={i % 6 ? 2.5 : 5} transform={`rotate(${i * 5})`} />)}
        <path d="M 0 -190 L 26 0 L 0 22 L -26 0 Z" fill="#c9473b" transform="rotate(38)" /><path d="M 0 190 L 26 0 L 0 -22 L -26 0 Z" fill="#5b6672" transform="rotate(38)" /><circle r={15} fill={M.brass} stroke={M.brassLo} strokeWidth={4} />
        <path d="M -150 -150 Q -60 -210 60 -196" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.35} />
      </g>
      {S.on('why') ? <g transform={`translate(${X + 190},${Y - 250}) rotate(${12 + swing(S, 'why', 16, 4, 0.3)})`} opacity={lin(S, 'why', 8)}><path d="M -10 -20 Q 40 10 70 40" fill="none" stroke="#c9b48a" strokeWidth={6} /><path d="M 60 24 H 300 V 124 H 60 L 30 74 Z" fill={M.paper} stroke="#8b8266" strokeWidth={4} /><circle cx={62} cy={74} r={9} fill="#3a3f49" /><text x={185} y={94} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={M.ink}>why?</text></g> : null}
    </Svg>
    {S.on('tied') ? <div style={{position: 'absolute', left: 1080, top: 290, opacity: lin(S, 'tied', 12), display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT, fontSize: 38, fontWeight: 700}}><Emboss t="payment_in" k="event" s={36} />→<span style={{fontFamily: MONO, color: C.gold}}>true</span></div> : null}
    <Pane x={1080} y={390} w={740} at="tell" s={34}>points the same way, whatever you do</Pane>
    <Pane x={1080} y={530} w={740} at="ask" s={36}>always true? {S.on('fine') ? <b style={{color: M.ropeHi}}>yes: flagged</b> : null}</Pane>
    <Pane x={1080} y={622} w={740} at="ask" d={40} s={36}>always false? {S.on('fine') ? <b style={{color: C.green}}>no</b> : null}</Pane>
    <Pane x={1080} y={762} w={740} at="fine" d={26} s={32}>anyone may <b>try</b> to pay in, at any time</Pane>
    <Pane x={1080} y={852} w={740} at="why" s={34} c={C.gold}>allowed, but a reason is needed</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0501 Put the pieces together
export const harness = (claim: string) => `fn harness(account: &mut Account, amount: u64) -> (answer: Answer)
    requires
        old(account).wf(),
        amount > old(account).balance(),
    ensures
        ${claim},
{
    account.withdraw(amount)
}`;
export const CLAIM = 'final(account).balance() == old(account).balance()';
export const S0501: React.FC = () => {
  const S = useS();
  const part = [['t0', 24], ['asm', 0], ['asm', 10], ['asm', 24], ['cl', 0], ['cl', 12], ['call', 0], ['call', 8], ['call', 20]] as [string, number][];
  return <>
    <H>Put the pieces together</H><Strip on={4} />
    <Code x={760} y={300} w={1070} code={harness(CLAIM)} s={30} show={i => lin(S, part[i][0], 10, part[i][1])} hl={[{at: 'asm', until: 'call', a: 1, b: 3, c: '#7db4dc'}, {at: 'call', until: 'cl', a: 6, b: 8}, {at: 'cl', until: 'that', a: 4, b: 5, c: C.green}, {at: 'seal', a: 0, b: 5, c: M.brass}]} />
    <Svg>
      <Bolt x={380} y={262} s={1.5} /><Rope d="M 380 316 V 396" w={17} />
      <Bag x={380} y={404} s={2.3} straps={{legs: [ez(S, 'asm', 16, 8), ez(S, 'asm', 16, 24)], belt: ez(S, 'call', 18, 4), chest: ez(S, 'cl', 18, 4)}} seal={S.on('seal') ? S.sp('seal', 4) : 0} />
      <Tab x={580} y={756} a="start" t="requires" mono s={28} c="#8fc7e8" o={lin(S, 'asm', 10, 24) * (1 - lin(S, 'that', 10))} /><Tab x={580} y={692} a="start" t="the call" s={28} c={M.ropeHi} o={lin(S, 'call', 10, 10) * (1 - lin(S, 'that', 10))} /><Tab x={560} y={572} a="start" t="ensures" mono s={28} c={C.green} o={lin(S, 'cl', 10, 10) * (1 - lin(S, 'that', 10))} />
      {S.on('seal', 12) ? <Tab x={380} y={880} t="sealed: 7c19…" mono s={30} c={M.brassHi} line={M.brass} o={lin(S, 'seal', 10, 12)} /> : null}
    </Svg>
    {S.on('that') ? <Pane x={760} y={790} at="that" s={34} c={C.gold}>the requirement, turned into code</Pane> : null}
    <Pane x={760} y={882} at="seal" s={32} c={M.brass}>nothing may change these lines</Pane>
    <div style={{position: 'absolute', left: 1430, top: 258, fontFamily: FONT, fontSize: 25, color: C.dim, width: 400, textAlign: 'right'}}>names shortened</div>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0502 It can see only the contract
const BODY = `{
    if self.open && amount <= self.cents {
        self.cents -= amount;
        Answer::Paid
    } else {
        Answer::Refused
    }
}`;
const FACE = facets(-60, -60, 2040, 1200, 250, 'mist', M.rock, 0.16);
const Ledge2: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><polygon points="-110,8 -50,-18 60,-20 116,4 50,60 -56,54" fill={mix(M.rock, '#ffffff', 0.12)} /><polygon points="-110,8 -50,-18 60,-20 116,4 12,16" fill={mix(M.rock, '#ffffff', 0.34)} /></g>;
export const S0502: React.FC = () => {
  const S = useS();
  const rise = io(S, 'nev', 50, -16), y1 = lerp(1.1, -0.6, rise);
  const BB: P2[] = [[160, 910], [180, 720], [570, 520], [300, 370]], lab = ['still well-formed', 'open stays open', 'Paid if open and enough', 'Paid: minus the amount'];
  const climb = curve([[830, 1010], [840, 900], [760, 760], [640, 690], [580, 640], [BB[2][0], BB[2][1] + 58]]);
  const u = S.on('go') ? 0.34 * io(S, 'go', 40) + 0.66 * io(S, 'if', 60) : 0, at = climb.at(u);
  return <>
    <Fx w={1920} h={1080} effects={rise > 0 ? [linearProgressiveBlur({start: [0.5, 1.25], end: [0.5, y1], startBlur: 34 * Math.min(1, rise * 1.5), endBlur: 34 * Math.max(0, rise * 2 - 1)})] : []}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{FACE}<Ledge2 x={690} y={800} /><Ledge2 x={190} y={520} s={0.9} /><Ledge2 x={640} y={380} s={0.8} /></svg>
      <div style={{position: 'absolute', left: 1030, top: 420, width: 800, background: CODEBG, border: '2px solid #4a515d', borderRadius: 14, padding: '18px 26px', boxSizing: 'border-box'}}><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginBottom: 8}}>the code inside withdraw</div>{BODY.split('\n').map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 30, lineHeight: 1.5, whiteSpace: 'pre', color: C.text}}>{l}</div>)}</div>
    </Fx>
    <H>It can see only the contract</H><Strip on={4} />
    <Svg>
      {BB.map(([x, y], i) => <g key={i}><Bolt x={x} y={y} s={1.75} glow={S.on('con') && !S.on('nev') ? 0.7 : i === 2 && u >= 0.99 ? 0.8 : 0} /><Tab x={x + 66} y={y - 20} a="start" t={lab[i]} s={29} o={lin(S, 'con', 12, i * 6)} /></g>)}
      {S.on('go') ? <g opacity={lin(S, 'go', 10)}><Rope d={`M ${at[0] + 40} 1090 Q ${at[0] + 50} ${at[1] + 200} ${at[0]} ${at[1]}`} w={11} /><Bag x={at[0]} y={at[1]} s={0.92} rot={Math.sin(u * 30) * 5} /></g> : null}
    </Svg>
    <Pane x={950} y={896} w={880} at="if" d={10} s={32} c={C.gold}>if it's proved, it's proved <b>from the contract alone</b></Pane>
    <Illus x={1200} y={56} />
  </>;
};
const CODEBG = '#15171c';

// ================================================================ S0503 Start from a state that can happen
const sil = (open: boolean) => open ? 'M -172 8 V -190 L -158 -300 H 158 L 172 -190 V -142 H 222 V -34 H 172 V 8 Z' : 'M -176 8 V -212 H -46 Q 0 -240 46 -212 H 176 V -142 H 222 V -34 H 172 V 8 Z';
export const S0503: React.FC = () => {
  const S = useS();
  const s = 1.02, holes: P2[] = [[620, 790], [1180, 790]];
  const ops: [string, string, number, number, number][] = [['n', 'new', 1, 0, 0], ['d', 'deposit', 1, 9, 0], ['w', 'withdraw', 1, 4, 0], ['c', 'close', 0, 0, 1]];
  const jam = S.on('fail'), jt = since(S, 'fail', 22), jx = jam && jt > 0 ? 14 * Math.sin(jt * 0.9) * Math.exp(-jt / 16) : 0;
  return <>
    <H>Start from a state that can happen</H><Strip on={4} />
    <Pane x={100} y={222} at="mean" s={34} c={C.gold}><span style={{fontFamily: MONO, color: M.ropeHi}}>wf</span>: a closed account is empty</Pane>
    <Svg>
      <g opacity={lin(S, 'mean', 14)}><rect x={318} y={352} width={1200} height={500} rx={20} fill="#000" opacity={0.35} transform="translate(10,14)" />
        <path d={`M 338 352 H 1498 Q 1518 352 1518 372 V 832 Q 1518 852 1498 852 H 338 Q 318 852 318 832 V 372 Q 318 352 338 352 Z`} fill={M.steelLo} stroke={M.steelHi} strokeWidth={4} />
        {Array.from({length: 22}, (_, i) => <path key={i} d={`M ${340 + i * 54} 366 l 24 470`} stroke="#fff" strokeWidth={2} opacity={0.05} />)}
        {holes.map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${s * 1.04})`}><path d={sil(i === 0)} fill="#14171b" stroke={jam && i === 1 && jt > 0 ? C.red : M.steelDk} strokeWidth={6} strokeLinejoin="round" /></g>)}
        <Tx x={holes[0][0]} y={402 + 30} s={32} c={M.ink}>open</Tx><Tx x={holes[1][0]} y={402 + 30} s={32} c={M.ink}>closed, empty</Tx></g>
      {ops.map(([k, n, lid, co, h], i) => { if (!S.on(k) || jam) return null; const nx = ops[i + 1]?.[0], leave = nx ? lin(S, nx, 10, -10) : 0, u = io(S, k, 16); return leave >= 1 ? null : <g key={k} opacity={1 - leave}><Tin x={lerp(holes[h][0], holes[h][0], u)} y={lerp(1010, holes[h][1], u)} s={lerp(1.2, s, u)} lid={lid} coins={co} op={n} o={Math.min(1, u * 2)} />{pulse(S, k, 20, 16) > 0 ? <g transform={`translate(${holes[h][0]},${holes[h][1]}) scale(${s * 1.04})`}><path d={sil(h === 0)} fill="none" stroke={C.green} strokeWidth={12} strokeLinejoin="round" opacity={pulse(S, k, 20, 16)} /></g> : null}</g>; })}
      {jam ? <g transform={`translate(${holes[1][0] + jx},${lerp(1010, 822, io(S, 'fail', 18))}) rotate(-3)`}><Tin x={0} y={0} s={1.06} lid={0} coins={0} /><Coin x={-120} y={-232} r={36} /><g transform="rotate(5) translate(6,-38)"><path d="M -178 -216 H 178 Q 182 -188 176 -180 H -176 Q -182 -188 -178 -216 Z" fill={M.tinHi} stroke="#24343f" strokeWidth={4} /></g></g> : null}
      {jam ? <Tab x={1640} y={640} t="a coin inside" s={27} c={C.red} line={C.red} o={lin(S, 'fail', 12, 16)} /> : null}
    </Svg>
    <div style={{position: 'absolute', left: 100, right: 100, top: 905, display: 'flex', gap: 20}}>{ops.map(([k, n], i) => <div key={k} style={{opacity: 0.35 * lin(S, 'four', 10, i * 5) + 0.65 * lin(S, k, 10, 14), border: `2.5px solid ${S.on(k, 14) ? C.green : C.line}`, borderRadius: 12, background: '#15171c', padding: '10px 24px', fontFamily: MONO, fontWeight: 700, fontSize: 33}}>{n} <span style={{color: C.green, opacity: lin(S, k, 8, 16)}}>✓</span></div>)}</div>
    <Pane x={1130} y={905} at="fail" d={14} s={30} c={C.red}>one fails: nothing that relies on it counts</Pane>
    <Illus x={S.on('fail') ? 1080 : 1200} y={56} t={S.on('fail') ? 'illustration · for example' : 'illustration'} />
  </>;
};

// ================================================================ S0504 Pause: a promise nobody can keep
export const S0504: React.FC = () => {
  const S = useS();
  const d = io(S, 'twin', 40), sw = swing(S, 'twin', 5, 38, 0.18);
  return <>
    <H>A promise nobody can keep</H><Strip on={4} />
    <Svg>
      <clipPath id="belowbar"><rect x={1000} y={176} width={920} height={900} /></clipPath><rect x={1130} y={150} width={680} height={28} rx={8} fill={M.steelLo} stroke={M.steelDk} strokeWidth={4} /><g clipPath="url(#belowbar)">
      <Rope d="M 1290 160 V 330" w={15} /><Bag x={1290} y={336} s={1.75} tag="unchanged" tagC={C.green} />
      {d > 0 ? <g transform={`rotate(${sw},1640,160)`}><Rope d={`M 1640 -400 V ${lerp(-380, 330, d)}`} w={15} /><Bag x={1640} y={lerp(-380, 336, d)} s={1.75} tag={S.on('false') ? 'false' : undefined} tagC={M.grey} face={lin(S, 'false', 10)} /></g> : null}</g>
      <Tab x={1290} y={755} t="the harness" s={28} o={lin(S, 't0', 10, 10)} /><Tab x={1640} y={755} t="its twin" s={28} o={lin(S, 'twin', 10, 30)} />
    </Svg>
    <Code x={100} y={252} w={1030} code={harness(S.on('false') ? 'false' : CLAIM)} s={27} at="twin" hl={[{at: 'false', a: 5, c: C.red}]} />
    <Pane x={100} y={790} at="sup" d={10} s={40} c={C.gold}>what if Verus accepts the twin?</Pane>
    <Ring x={960} y={850} />
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0505 Answer: the assumptions were impossible
const MOON = (() => { const c: React.ReactElement[] = []; for (let i = 0; i < 46; i++) { const r = 8 + 30 * Math.pow(rnd('mr' + i), 2), x = rnd('mx' + i) * 440, y = 60 + rnd('my' + i) * 320; c.push(<g key={i}><circle cx={x} cy={y} r={r} fill="#b9b6ac" /><path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x} ${y - r}`} fill="none" stroke="#8f8c84" strokeWidth={r * 0.2} /></g>); } return c; })();
const SKY = facets(-60, 590, 2040, 620, 210, 'crag', M.rock, 0.16);
export const S0505: React.FC = () => {
  const S = useS();
  const back = io(S, 'first', 34, -4), a = io(S, 'any', 80) * (1 - back), b = io(S, 'real', 80) * (1 - back), re = io(S, 'acc', 70, 4);
  const mx = 1500, my = 360, fa = curve([[560, 520], [760, 420], [1080, 220], [1380, 190]]), fb = curve([[860, 520], [1000, 430], [1240, 300], [1440, 250]]);
  const A0: P2 = [560, 470], B0: P2 = [900, 470], gnd = back;
  const pa = fa.at(re > 0 ? re : a), pb = fb.at(b), sl = S.on('fail') ? swing(S, 'fail', 4, 0, 0.2) : 0;
  const onRock = back > 0.5 && !S.on('acc'), grey = S.on('worth') && !S.on('first');
  const hold = (x: number, real: boolean) => real ? <g><path d={`M ${x - 100} 742 L ${x - 60} 712 H ${x + 70} L ${x + 104} 742 Z`} fill={M.rockHi} /></g> : <g opacity={0.9}><path d={`M ${x - 90} 742 L ${x - 60} 712 H ${x + 70} L ${x + 94} 742 Z`} fill={rgba(C.bg, 0.6)} stroke={C.red} strokeWidth={5} strokeDasharray="16 11" /></g>;
  return <>
    <Svg><rect width={1920} height={1080} fill="#10141d" />{Array.from({length: 90}, (_, i) => <circle key={i} cx={rnd('qx' + i) * 1920} cy={rnd('qy' + i) * 720} r={1.3 + 1.8 * rnd('qr' + i)} fill="#fff" opacity={0.25 + 0.5 * rnd('qo' + i)} />)}<circle cx={mx} cy={my} r={240} fill="#cfd8e6" opacity={0.07} /></Svg>
    <Fx x={mx - 220} y={my - 220} w={440} h={440} effects={[sphere({radius: 168, rotationY: 18 + S.f * 0.08, rotationX: -14, shading: 0.75, render: 'front'})]}><svg width={440} height={440}><rect width={440} height={440} fill="#d3cfc4" />{MOON}</svg></Fx>
    <Svg>
      <clipPath id="crag"><path d="M -20 900 L 130 850 L 420 872 L 640 840 L 980 868 L 1250 845 L 1600 880 L 1940 850 V 1100 H -20 Z" /></clipPath><g clipPath="url(#crag)">{SKY}</g>
      <g opacity={lin(S, 'fail', 12) * (1 - lin(S, 'acc', 10))}>{hold(A0[0], true)}<path d={`M ${A0[0] - 60} 742 L ${A0[0] - 90} 862 H ${A0[0] + 110} L ${A0[0] + 80} 742 Z`} fill={mix(M.rock, '#000000', 0.1)} /></g>
      <g opacity={(1 - lin(S, 'fail', 10)) + lin(S, 'acc', 10)}>{hold(A0[0], false)}</g>{b < 1 && !S.on('first') ? hold(B0[0], false) : null}
      {a > 0.02 || re > 0.02 ? <Dots c={fa} p={re > 0 ? re : a} gap={30} r={5} /> : null}{b > 0.02 ? <Dots c={fb} p={b} gap={30} r={5} /> : null}
      {S.on('fail') && !S.on('acc') ? <Rope d="M 470 1080 C 420 980 700 960 640 900 S 420 850 480 800 S 620 760 566 476" w={11} /> : null}
      <Bag x={a > 0.01 || re > 0.01 ? pa[0] : A0[0]} y={a > 0.01 || re > 0.01 ? pa[1] - 30 : A0[1] + 54} s={lerp(1.12, 0.62, re > 0 ? re : a)} rot={(re > 0 ? re : a) * 20 + sl} tag="false" tagC={M.grey} />
      {!S.on('first', 20) ? <Bag x={b > 0.01 ? pb[0] : B0[0]} y={b > 0.01 ? pb[1] - 10 : B0[1] + 54} s={lerp(1.12, 0.62, b)} rot={b * -16} tag="unchanged" tagC={grey ? M.grey : C.green} o={1 - lin(S, 'first', 14)} /> : null}
      <Tick x={A0[0] + 170} y={640} s={60} p={S.on('acc') ? 0 : ez(S, 'fail', 12, 18)} />
    </Svg>
    <H>The assumptions were impossible</H><Strip on={4} />
    {S.on('worth') && !S.on('first') ? <Pane x={100} y={930} at="worth" s={34} c={M.grey}>both “proved”, and both worth nothing</Pane> : null}
    <Pane x={100} y={222} at="first" s={34}>the twin runs <b style={{color: M.ropeHi}}>first</b></Pane>
    <Pane x={760} y={930} at="fail" d={8} s={34} c={C.green}>twin fails, as it should → carry on</Pane>
    <Pane x={1380} y={930} at="acc" d={8} s={34} c={M.grey}>twin verifies → <b>Vacuous</b></Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0506 The other twin claims the opposite
const FACE2 = facets(-60, -60, 2040, 1200, 240, 'far', M.rock, 0.15);
export const S0506: React.FC = () => {
  const S = useS();
  const f = io(S, 'opp', 46, -4), pos = lerp(1, 0.5, f);
  const route = curve([[820, 1010], [700, 880], [560, 720], [470, 560], [330, 420], [250, 330]]), bare = 0.6;
  const climb = S.on('nei') ? bare * io(S, 'nei', 64, 2) : 0, p = route.at(climb), q: P2 = [1920 - p[0], p[1]], stop = S.on('our') ? Math.sin(since(S, 'our') * 0.35) * 6 * Math.exp(-since(S, 'our') / 18) : 0, bp = route.at(0.74);
  return <>
    <Fx w={1920} h={1080} effects={f > 0 ? [mirror({direction: 'horizontal', position: pos})] : []}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{FACE2}<path d="M 130 620 l 60 90 l -20 130 M 900 380 l -50 110 l 20 90" stroke="#23262d" strokeWidth={7} fill="none" /><Dots c={route} gap={28} r={8.5} /><circle cx={250} cy={330} r={34} fill="none" stroke={M.steel} strokeWidth={12} />
        <Bolt x={700} y={880} s={1.5} /><Bolt x={520} y={660} s={1.5} /></svg>
    </Fx>
    <H>The far side</H><Strip on={4} />
    <Svg>
      {f > 0.05 ? <path d={`M ${1920 * pos} 0 V 1080`} stroke="#fff" strokeWidth={4} opacity={0.5 * (1 - lin(S, 'pv', 20))} /> : null}
      <Tab x={330} y={258} t="the balance is unchanged" s={30} c={C.green} line={C.green} o={lin(S, 't0', 12, 8)} /><Tab x={1590} y={258} t="the balance is changed" s={30} c={C.red} line={C.red} o={lin(S, 'opp', 12, 34)} />
      {S.on('nei') ? <g opacity={lin(S, 'nei', 10)}><Rope d={`M 820 1090 Q ${p[0] + 120} ${p[1] + 130} ${p[0]} ${p[1]}`} w={11} /><Rope d={`M 1100 1090 Q ${q[0] - 120} ${q[1] + 130} ${q[0]} ${q[1]}`} w={11} /><Bag x={p[0]} y={p[1]} s={0.95} rot={stop} /><Bag x={q[0]} y={q[1]} s={0.95} rot={-stop} />
        {S.on('our') ? [bp, [1920 - bp[0], bp[1]] as P2].map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={82} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="20 14" opacity={ez(S, 'our', 12)} />) : null}</g> : null}
    </Svg>
    {S.on('opp') ? <Pane x={430} y={330} w={1060} at="opp" d={30} mono s={27} center>ensures <b style={{color: C.red}}>!</b>(final(account).balance() == old(account).balance())</Pane> : null}
    <Pane x={620} y={440} w={680} at="pv" d={6} s={34} center c={C.red} o={1 - 0.6 * lin(S, 'nei', 14)}>this one verifies → <b style={{color: C.red}}>Contradicted</b></Pane>
    <Pane x={620} y={546} w={680} at="dec" s={34} center c={C.gold}>neither: the contract hasn't decided</Pane>
    <Illus x={1200} y={56} />
  </>;
};
