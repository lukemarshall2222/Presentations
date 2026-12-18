// Cold open and the two kinds of promise (S0001, S0002, S0101 to S0105).
import React from 'react';
import {C, FONT, H, MONO, Ring, Svg, rgba, rnd, useS} from '../kit';
import {Illus} from '../fx';
import {M} from '../palette';
import {V} from '../values';
import {AT, BARE, COL, FULL, FOOT, Face, LOW, ROUTES, TOP, WH, WW, Wall, between, scr, tf, view} from '../wall';
import {Bag, Biner, Bolt, Chalk, Code, Coin, Cross, Dots, P2, Pane, Plate, Req, Rope, Shelf, Tab, Tag5, Tick, Tin, Tx, clamp01, crv, curve, ears, ez, io, lerp, lin, mix, pulse, since, steps, swing, win} from '../motifs';

// ================================================================ S0001 "It's verified"
/** The first bolt: one of the withdraw clauses, with "verified" engraved round its collar. Also in S1102. */
export const Engraved: React.FC<{o: number}> = ({o}) => { const [x, y] = AT.W3; return o <= 0 ? null : <g transform={`translate(${x},${y}) scale(1.6)`} opacity={o}>
  <circle r={30} fill={mix(M.steel, '#000000', 0.12)} stroke={M.steelDk} strokeWidth={1.6} /><circle r={28} fill="none" stroke={M.steelHi} strokeWidth={0.8} opacity={0.7} />
  <path id="eng" d="M -21.6 0 A 21.6 21.6 0 1 1 21.6 0 A 21.6 21.6 0 1 1 -21.6 0" fill="none" />
  <text fontFamily={FONT} fontWeight={800} fontSize={8.2} letterSpacing={0.6} fill={M.ink}><textPath href="#eng" startOffset="3%">verified ✓</textPath><textPath href="#eng" startOffset="53%">verified ✓</textPath></text>
  <polygon points={Array.from({length: 6}, (_, i) => { const t = (i * 60 + 30) * Math.PI / 180; return `${Math.cos(t) * 16},${Math.sin(t) * 16}`; }).join(' ')} fill={mix(M.steel, '#ffffff', 0.2)} stroke={M.steelDk} strokeWidth={1.2} />
  <circle r={7} fill={mix(M.steel, '#000000', 0.3)} stroke={M.steelHi} strokeWidth={0.8} />
</g>; };
export const S0001: React.FC = () => {
  const S = useS();
  const z = io(S, 'ask', 80, 6), v = between(view(1058, 1392, 5.6, 1310, 520), FULL, z);
  const tug = S.on('tug') ? (S.on('ask') ? 1 - ez(S, 'ask', 10) : 0.75 + 0.25 * Math.sin(since(S, 'tug') * 0.5) * Math.exp(-since(S, 'tug') / 40)) : 0.15;
  const sheet = io(S, 'eng', 40), o = lin(S, 'eng', 14);
  const eye: P2 = [AT.W3[0], AT.W3[1] + 52];
  const title = ez(S, 'cov', 22);
  return <>
    <Svg>
      <g transform={tf(v)}>
        <Face dim={0.5 * title} />
        <Wall chalk={() => 0} bs={lerp(1.6, 2.1, z)} bolt={() => ({o: 1 - 0.55 * title})} />
        <Engraved o={1 - clamp01(z * 1.6 - 0.6)} />
        {z < 0.5 ? <g opacity={1 - z * 2}>
          <Biner x={eye[0]} y={eye[1] - 2} s={0.62} rot={lerp(8, 0, tug)} c="#d5dce3" />
          <Rope d={crv([[eye[0], eye[1] + 40], [eye[0] + lerp(26, 0, tug), eye[1] + 90], [eye[0] + lerp(10, 0, tug), eye[1] + 190]])} w={lerp(10, 8.4, tug)} />
          {S.on('tug') ? [0, 1, 2, 3].map(i => { const t = clamp01(since(S, 'tug', i * 5) / 20); return t > 0 && t < 1 ? <path key={i} d={`M ${eye[0] - 34 - i * 4} ${eye[1] + 70 + i * 16 + t * 12} l -12 8 M ${eye[0] + 34 + i * 4} ${eye[1] + 70 + i * 16 + t * 12} l 12 8`} stroke={M.ropeHi} strokeWidth={3} strokeLinecap="round" opacity={1 - t} /> : null; }) : null}
        </g> : null}
        <g transform={`translate(0,${-260 * (1 - sheet)}) `} opacity={o * (1 - 0.62 * title)}>
          {Object.entries(ROUTES).map(([id, c]) => <Dots key={id} c={c} gap={44} r={11} seed={id} />)}
        </g>
      </g>
      {title > 0 ? <Dots c={curve([[300, 655], [700, 628], [1200, 640], [1640, 606]])} p={title} gap={24} r={6.5} /> : null}
    </Svg>
    {!S.on('eng') ? <Pane x={96} y={904} at="t0" d={8} mono s={34} o={1 - lin(S, 'eng', 8, -10)}><span style={{color: C.dim}}>verification results:: </span><span style={{color: C.green}}>4 verified, 0 errors</span></Pane> : null}
    <Pane x={1090} y={904} at="ask" d={18} s={34} c={C.gold} o={1 - lin(S, 'eng', 8, -10)}>…does it do what was asked?</Pane>
    {S.on('con') && !S.on('cov') ? <Pane x={96} y={904} at="eng" d={4} s={30} o={1 - lin(S, 'cov', 8, -8)}><b style={{color: M.steel}}>bolts</b>: what the contracts promise <span style={{color: C.dim}}>   |   </span> <b>chalk</b>: what people asked for</Pane> : null}
    <Illus x={1680} y={56} />
    {title > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 152, letterSpacing: -3, color: M.chalk, opacity: title, transform: `translateX(${(1 - title) * -60}px) rotate(-1deg)`, textShadow: '0 6px 30px rgba(0,0,0,0.75)'}}>Nobody Promised That</div> : null}
  </>;
};

// ================================================================ S0002 One requirement at a time
const FlowStrip: React.FC = () => {
  const S = useS();
  const box = (t: React.ReactNode, k: string, d: number, c: string, mono?: boolean) => <div style={{opacity: lin(S, k, 12, d), fontFamily: mono ? MONO : FONT, fontSize: 32, fontWeight: 700, color: mono ? C.bg : C.text, background: mono ? C.gold : rgba('#15171c', 0.95), border: `2.5px solid ${c}`, borderRadius: 12, padding: '12px 26px', whiteSpace: 'nowrap'}}>{t}</div>;
  const ar = (k: string, d: number) => <svg width={70} height={30}><path d="M 4 15 H 60 M 48 4 L 62 15 L 48 26" fill="none" stroke={C.text} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={lin(S, k, 10, d)} /></svg>;
  return <div style={{position: 'absolute', left: 0, right: 0, top: 936, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16}}>
    {box('requirements + verified crate', 'in', 0, M.steel)}{ar('in', 14)}{box('evc', 'in', 20, M.ropeHi, true)}{ar('one', 4)}{box('a verdict and its evidence, for each requirement', 'one', 10, M.steel)}
  </div>;
};
export const S0002: React.FC = () => {
  const S = useS();
  const v = LOW;
  const shake = S.on('t0') && !S.on('in', 10) ? Math.sin(S.f * 0.5) * 26 * Math.exp(-Math.max(0, S.f - 30) / 40) : 0;
  const fade = 1 - 0.35 * lin(S, 'one', 20);
  return <>
    <Svg>
      <g transform={tf(v)}>
        <Face dim={0.12} />
        <g transform={`translate(${shake},${-Math.abs(shake) * 0.8}) skewX(${shake * 0.08})`}><Wall bs={0} dot={1.7} chalkO={() => fade} /></g>
        <Wall chalk={() => 0} rope={i => ez(S, 'in', 22, 18 + i * 5)} plate={i => lin(S, 'in', 8, 14 + i * 5)} plateRot={i => swing(S, 'in', 16, 14 + i * 5, 0.28)} />
        {S.on('one') ? Object.values(ROUTES).map((_, i) => { const p = pulse(S, 'one', 26, i * 9); return p > 0 ? <rect key={i} x={COL(i) - 205} y={TOP - 292} width={410} height={204} rx={26} fill="none" stroke={M.ropeHi} strokeWidth={14} opacity={p} /> : null; }) : null}
      </g>
    </Svg>
    <H>One requirement at a time</H>
    <FlowStrip />
    {S.on('part') ? <div style={{position: 'absolute', left: 980, top: 122, opacity: ez(S, 'part', 14), display: 'flex', alignItems: 'center', gap: 16, background: rgba('#15171c', 0.94), border: `2px solid ${C.line}`, borderRadius: 14, padding: '12px 20px', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>chalk outline = not running yet{['planned', 'built, not connected'].map(w => <span key={w} style={{border: `3px dashed ${M.chalk}`, borderRadius: 9, padding: '4px 12px', fontSize: 24}}>{w}</span>)}</div> : null}
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0101 What a contract is
export const S0101: React.FC = () => {
  const S = useS();
  const X = 1330, YL = 330, YR = 690, YC = 1000;
  const req = ez(S, 'req', 18), ens = ez(S, 'ens', 18);
  const peb = [0, 1, 2].map(i => clamp01(since(S, 'few', 4 + i * 11) / 34));
  const fallY = (t: number) => t < 0.2 ? lerp(YL - 60, YL, t / 0.2) : lerp(YL, YC - 46, Math.pow((t - 0.2) / 0.8, 1.5));
  const pour = S.on('all'), T = since(S, 'all'), tip = ez(S, 'all', 16), heap = clamp01((T - 18) / 70);
  const grains = pour ? Array.from({length: 420}, (_, i) => {
    const t0 = 8 + i * 0.22 + rnd('g' + i) * 8, t = (T - t0) / 30;
    const loop = t > 1 ? (t % 1.0) : t; if (t <= 0) return null;
    const y = loop < 0.22 ? lerp(YL - 130, YL - 6, loop / 0.22) : lerp(YL - 6, YC - 40 - 50 * heap, Math.pow((loop - 0.22) / 0.78, 1.35));
    const sp = loop < 0.22 ? lerp(120, 34, loop / 0.22) : lerp(34, 26, loop);
    return <circle key={i} cx={X + (rnd('gx' + i) - 0.5) * 2 * sp + (loop < 0.22 ? lerp(-60, 0, loop / 0.22) : 0)} cy={y} r={4 + 3 * rnd('gr' + i)} fill={mix('#d9b36a', '#fff1c9', rnd('gc' + i))} />;
  }) : null;
  return <>
    <H>What a contract is</H>
    <Svg>
      {/* the groove: the function's body, cut into the rock */}
      <rect x={X - 330} y={YL} width={660} height={YC - YL + 10} fill={M.rock} /><path d={`M ${X - 330} ${YL} l 90 120 l -90 160 l 120 190 l -120 210 V ${YL} Z M ${X + 330} ${YL} l -110 160 l 110 150 l -80 200 l 80 170 Z`} fill={mix(M.rock, '#000000', 0.16)} />
      <path d={`M ${X - 110} ${YL} Q ${X - 46} ${YL + 30} ${X - 44} ${YL + 90} V ${YC - 130} H ${X + 44} V ${YL + 90} Q ${X + 46} ${YL + 30} ${X + 110} ${YL} Z`} fill="#16181c" />
      <path d={`M ${X - 110} ${YL} Q ${X - 46} ${YL + 30} ${X - 44} ${YL + 90} V ${YC - 130}`} fill="none" stroke={M.rockHi} strokeWidth={5} />
      <Tx x={X + 190} y={(YL + YR) / 2 + 60} s={30} c={M.chalk} mono o={lin(S, 'con', 12)}>fn</Tx><Tx x={X + 190} y={(YL + YR) / 2 + 96} s={26} c={C.dim} o={lin(S, 'con', 12)}>the code</Tx>
      {grains}
      {peb.map((t, i) => t > 0 && t < 1 ? <g key={i}><ellipse cx={X + (i - 1) * 8} cy={fallY(t)} rx={19} ry={16} fill={['#a9b4c0', '#8f9cab', '#c0c8d0'][i]} stroke="#4b5561" strokeWidth={3} /></g> : null)}
      {/* requires: the ledge everything starts from */}
      <g opacity={req} transform={`translate(0,${(1 - req) * -30})`}><path d={`M ${X - 430} ${YL} H ${X - 104} M ${X + 104} ${YL} H ${X + 430}`} stroke={M.steel} strokeWidth={18} strokeLinecap="round" /><Tab x={X - 440} y={YL} a="end" t="requires" mono s={34} c={M.ropeHi} line={M.rope} /></g>
      {/* ensures: the ring */}
      <g opacity={ens} transform={`translate(0,${(1 - ens) * 30})`}><path d={`M ${X - 74} ${YR} A 74 22 0 0 0 ${X + 74} ${YR}`} fill="none" stroke={M.steelLo} strokeWidth={15} /><path d={`M ${X - 74} ${YR} A 74 22 0 0 1 ${X + 74} ${YR}`} fill="none" stroke={M.steelHi} strokeWidth={9} opacity={0.35} /><path d={`M ${X - 340} ${YR} H ${X - 80}`} stroke={M.steelLo} strokeWidth={12} strokeLinecap="round" /><Tab x={X - 440} y={YR} a="end" t="ensures" mono s={34} c={M.ropeHi} line={M.rope} /><Tick x={X + 124} y={YR} s={50} p={ez(S, 'prove', 14)} /></g>
      {/* the cup */}
      {S.on('few', 40) || heap > 0 ? <g>{[0, 1, 2].map(i => peb[i] >= 1 ? <ellipse key={i} cx={X - 44 + i * 44} cy={YC - 22} rx={21} ry={17} fill={['#a9b4c0', '#8f9cab', '#c0c8d0'][i]} stroke="#4b5561" strokeWidth={3} /> : null)}</g> : null}
      {heap > 0 ? <path d={`M ${X - 104} ${YC - 6} Q ${X - 60} ${YC - 30 - 60 * heap} ${X} ${YC - 34 - 76 * heap} Q ${X + 60} ${YC - 30 - 60 * heap} ${X + 104} ${YC - 6} Z`} fill="#dcb871" /> : null}
      <path d={`M ${X - 126} ${YC - 92} Q ${X - 116} ${YC + 8} ${X - 84} ${YC + 10} H ${X + 84} Q ${X + 116} ${YC + 8} ${X + 126} ${YC - 92}`} fill={rgba(M.steel, 0.16)} stroke={M.steel} strokeWidth={9} strokeLinecap="round" />
      {/* the bucket */}
      {pour ? <g transform={`translate(${X - 175 + (1 - tip) * -160},${YL - 120}) rotate(${tip * 62}) scale(0.9)`}><path d="M -66 -60 L 66 -60 L 50 70 L -50 70 Z" fill={M.tin} stroke="#24343f" strokeWidth={5} strokeLinejoin="round" /><ellipse cx={0} cy={-60} rx={66} ry={14} fill="#d9b36a" stroke="#24343f" strokeWidth={4} /></g> : null}
    </Svg>
    <div style={{position: 'absolute', left: 100, top: 400, width: 640}}>
      {([['req', 'requires', 'true before the call'], ['ens', 'ensures', 'true after it'], ['all', 'all', 'for every input']] as const).map(([k, w, t], i) => S.on(k) ? <div key={k} style={{position: 'absolute', left: 0, top: i * 130, opacity: ez(S, k, 14), transform: `translateX(${(1 - ez(S, k, 18)) * -40}px)`, width: 560}}><div style={{fontFamily: MONO, fontWeight: 800, fontSize: 42, color: M.ropeHi}}>{w}</div><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text}}>{t}</div></div> : null)}
    </div>
    <Pane x={1500} y={880} at="few" d={10} s={34} o={1 - lin(S, 'all', 8)}>a test: <b>3</b> inputs</Pane>
    <Pane x={1500} y={880} at="all" d={14} s={34} c={C.green}>a proof: <b style={{color: C.green}}>all</b> of them</Pane>
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0102 A bank account
export const WITHDRAW = `pub fn withdraw(&mut self, amount: u64) -> (answer: Answer)
    requires
        old(self).wf(),
    ensures
        final(self).wf(),
        final(self).is_open() == old(self).is_open(),
        answer is Paid <==> old(self).is_open() && amount <= old(self).balance(),
        answer is Paid ==> final(self).balance() == old(self).balance() - amount,`;
export const S0102: React.FC = () => {
  const S = useS();
  const BX = [190, 470, 780, 1120], by = 750;
  const when: [string, number][] = [['c12', 4], ['c12', 24], ['c3', 6], ['c4', 6]];
  const lab = ['still well-formed', 'open stays open', 'Paid if open and enough', 'Paid: minus the amount'];
  const pay = io(S, 'c4', 34, 14), coins = 10 - 4 * pay;
  return <>
    <H>A bank account</H>
    <Code x={100} y={222} w={1330} code={WITHDRAW} s={26} at="code" hl={[{at: 'old', until: 'fin', a: 2}, {at: 'fin', until: 'c12', a: 4, b: 5}, {at: 'c12', a: 4, b: 5}, {at: 'c3', a: 6}, {at: 'c4', a: 7}, {at: 'ok', a: 4, b: 7, c: C.green}]} />
    <Pane x={1470} y={250} at="old" s={32}><span style={{fontFamily: MONO, color: M.ropeHi}}>old</span> = before the call</Pane>
    <Pane x={1470} y={340} at="fin" s={32}><span style={{fontFamily: MONO, color: M.ropeHi}}>final</span> = after it</Pane>
    <Svg>
      <Shelf x={1400} y={960} w={440} h={56} seed="tin" />
      <Tin x={1620} y={958} s={1.12} coins={coins} crank={pay * 3} op="withdraw" flag={S.on('c3') ? 'Paid' : undefined} flagC={M.ok} />
      {[0, 1, 2, 3].map(i => { const u = clamp01(since(S, 'c4', 16 + i * 8) / 26); return u > 0 && u < 1 ? <Coin key={i} x={1500 - 130 * u} y={790 - 190 * u + 330 * u * u} r={27} o={1 - clamp01(u * 4 - 3)} /> : null; })}
      {BX.map((x, i) => <g key={i}><Bolt x={x + 50} y={by} s={1.7} drive={lin(S, when[i][0], 20, when[i][1])} glow={pulse(S, 'ok', 30, i * 5)} /><Tab x={x + 50} y={by + 148} t={lab[i]} s={25} o={lin(S, when[i][0], 10, when[i][1] + 14)} /><Tick x={x + 110} y={by - 44} s={40} p={ez(S, 'ok', 12, i * 5)} /></g>)}
    </Svg>
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0103 And a requirement
export const S0103: React.FC = () => {
  const S = useS();
  const A: P2 = [420, 900], B: P2 = [1270, 520];
  const st = ez(S, 'if', 26), pl = S.on('then'), T = since(S, 'then', 8), amp = pl ? 46 * Math.sin(T * 1.3) * Math.exp(-T / 9) : 0;
  const mid: P2 = [(A[0] + B[0]) / 2 - amp * 0.47, (A[1] + B[1]) / 2 - amp * 0.88], end: P2 = [lerp(A[0], B[0], st), lerp(A[1], B[1], st)];
  const gone = lin(S, 'then', 16, 34), line = curve([A, B]);
  const t = V.ears.R3;
  return <>
    <H>And a requirement</H>
    <Req x={100} y={222} w={1720} t={t} at="t0" d={26} s={35} />
    <Svg>
      <Shelf x={A[0] - 190} y={A[1] + 22} w={380} h={60} seed="if" />
      <g opacity={lin(S, 'if', 10)}><circle cx={A[0]} cy={A[1]} r={17} fill={M.steelLo} stroke={M.steelDk} strokeWidth={4} /></g>
      {gone < 1 ? <g opacity={1 - gone}><path d={st < 1 ? `M ${A[0]} ${A[1]} L ${end[0]} ${end[1]}` : `M ${A[0]} ${A[1]} Q ${mid[0] * 2 - (A[0] + B[0]) / 2} ${mid[1] * 2 - (A[1] + B[1]) / 2} ${B[0]} ${B[1]}`} fill="none" stroke={M.chalk} strokeWidth={5} opacity={st > 0 ? 0.9 : 0} /></g> : null}
      {pl && T < 30 ? Array.from({length: 46}, (_, i) => { const u = rnd('p' + i), q = line.at(u), r = T * (1.2 + 2.4 * rnd('q' + i)); return <circle key={i} cx={q[0] + (rnd('a' + i) - 0.5) * r * 2.4} cy={q[1] + (rnd('b' + i) - 0.3) * r * 1.6} r={3 + 3 * rnd('c' + i)} fill={M.chalk} opacity={0.6 * (1 - T / 30)} />; }) : null}
      <Dots c={line} p={pl ? lin(S, 'then', 10, 8) : 0} gap={30} r={9.5} />
      <g opacity={st}><circle cx={B[0]} cy={B[1]} r={32} fill="none" stroke={M.steelDk} strokeWidth={17} /><circle cx={B[0]} cy={B[1]} r={32} fill="none" stroke={M.steel} strokeWidth={11} /></g>
      <Tab x={A[0]} y={A[1] - 66} t="IF" s={34} c={M.ropeHi} line={M.rope} o={lin(S, 'if', 12)} /><Tab x={A[0] + 210} y={A[1] + 4} a="start" t="you ask for more than the balance" s={30} o={lin(S, 'if', 12, 14)} />
      <Tab x={B[0]} y={B[1] - 76} t="THEN" s={34} c={M.ropeHi} line={M.rope} o={lin(S, 'then', 12)} /><Tab x={B[0] + 60} y={B[1]} a="start" t="the balance is unchanged" s={30} o={lin(S, 'then', 12, 10)} />
      <g opacity={lin(S, 'sense', 14)} transform={`translate(0,${(1 - ez(S, 'sense', 18)) * 40})`}><Shelf x={1330} y={960} w={460} h={56} seed="t2" /><Tin x={1560} y={958} s={1.05} coins={10} flag={S.on('none', 14) ? 'Refused' : undefined} flagC="#f0c9a0" op="withdraw" /></g>
    </Svg>
    <Illus x={1680} y={56} />
  </>;
};

// ================================================================ S0104 Pause: is it guaranteed?
export const Slates: React.FC<{gap: number; oL?: number; oR?: number}> = ({gap, oL = 1, oR = 1}) => {
  const tile = (x: number, o: number, head: string, sub: string, body: React.ReactNode) => <div style={{position: 'absolute', left: x, top: 290, width: 850, height: 420, boxSizing: 'border-box', opacity: o, background: 'linear-gradient(160deg, #3b414b, #23272e)', border: `3px solid ${M.pale}`, borderRadius: 6, padding: '26px 34px', boxShadow: '0 24px 50px rgba(0,0,0,0.5)'}}><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: M.ropeHi}}>{head}<span style={{color: C.dim, fontWeight: 600, fontSize: 30}}>{sub}</span></div><div style={{marginTop: 24}}>{body}</div></div>;
  const code = (s: string) => <div style={{fontFamily: MONO, fontSize: 29, fontWeight: 600, lineHeight: 1.48, whiteSpace: 'pre', color: C.text}}>{s}</div>;
  return <>
    {tile(960 - gap / 2 - 850, oL, 'the contract', '   what\'s promised', <>{code('answer is Paid <==>\n  old(self).is_open() &&\n  amount <= old(self).balance(),')}<div style={{height: 16}} />{code('answer is Paid ==> final(self).balance()\n  == old(self).balance() - amount,')}</>)}
    {tile(960 + gap / 2, oR, 'the requirement', '   what\'s wanted', <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 600, lineHeight: 1.42, color: M.chalk}}>{ears(V.ears.R3)}</div>)}
  </>;
};
export const S0104: React.FC = () => {
  const S = useS();
  const l = ez(S, 'l', 22), r = ez(S, 'r', 22), shut = io(S, 'q', 26, -6);
  return <>
    <H>Is it guaranteed?</H>
    <Slates gap={lerp(70, 8, shut)} oL={l} oR={r} />
    {shut >= 1 ? <div style={{position: 'absolute', left: 957, top: 296, width: 6, height: 408, background: M.ropeHi, opacity: 0.75}} /> : null}
    <Pane x={780} y={770} w={360} at="q" d={8} s={40} c={C.gold} center>guaranteed?</Pane>
    <Ring x={1400} y={850} />
  </>;
};

// ================================================================ S0105 Answer: no
const LedgeBit: React.FC<{o?: number; crumble?: number}> = ({o = 1, crumble = 0}) => { const [x, y] = BARE; return <g opacity={o}>
  {crumble <= 0 ? <g><polygon points={`${x - 92},${y + 8} ${x - 40},${y - 16} ${x + 50},${y - 18} ${x + 96},${y + 4} ${x + 40},${y + 50} ${x - 46},${y + 46}`} fill={mix(M.rock, '#ffffff', 0.13)} /><polygon points={`${x - 92},${y + 8} ${x - 40},${y - 16} ${x + 50},${y - 18} ${x + 96},${y + 4} ${x + 10},${y + 14}`} fill={mix(M.rock, '#ffffff', 0.3)} /></g>
    : crumble < 1 ? Array.from({length: 12}, (_, i) => { const a = (i % 4 - 1.5) * 46, b = Math.floor(i / 4) * 20 - 8, t = crumble; return <polygon key={i} points="-22,-8 4,-16 24,-2 10,14 -16,12" fill={mix(M.rock, '#ffffff', 0.12 + 0.18 * rnd('k' + i))} transform={`translate(${x + a + (rnd('kx' + i) - 0.5) * 160 * t},${y + b + 520 * t * t * (0.7 + 0.5 * rnd('ky' + i))}) rotate(${(rnd('kr' + i) - 0.5) * 400 * t})`} opacity={1 - clamp01(t * 3 - 2)} />; }) : null}
</g>; };
export const S0105: React.FC = () => {
  const S = useS();
  const v = view(1010, 1130, 1.12, 1330, 590);
  const w3 = AT.W3, w4 = AT.W4;
  const b: P2 = [steps(S, 1010, [['paid', w3[0]], ['paid', w4[0], 34], ['ref', w3[0]], ['ref', BARE[0], 16]], 22), steps(S, 1800, [['paid', w3[1]], ['paid', w4[1], 34], ['ref', w3[1]], ['ref', BARE[1], 16]], 22)];
  const lift = lin(S, 'thr', 24), hit = S.on('chg', 34) ? clamp01(since(S, 'chg', 34) / 34) : 0;
  const tap = S.on('chg') && hit < 0.1 ? Math.abs(Math.sin(since(S, 'chg') * 0.3)) : 0;
  const r = 250, paid = curve([w3, [960, 1230], w4]), c3 = ROUTES.R3;
  return <>
    <Svg>
      <g transform={tf(v)}>
        <Face />
        <Dots c={c3} gap={30} r={8} seed="R3" /><Dots c={paid} gap={30} r={8} seed="pd" />
        <LedgeBit crumble={hit} />
        {['W1', 'W2', 'W3', 'W4'].map((id, i) => <Bolt key={id} x={AT[id][0]} y={AT[id][1]} s={1.7} glow={id === 'W3' || id === 'W4' ? (S.on('paid', id === 'W4' ? 34 : 10) && !S.on('ref') ? 0.8 : 0) : 0} />)}
        {S.on('chg') && hit < 0.35 ? <g transform={`translate(${BARE[0] + 118 - tap * 12},${BARE[1] - 56 + tap * 8}) rotate(-38)`} opacity={lin(S, 'chg', 8)}><rect x={0} y={-13} width={150} height={26} rx={7} fill={M.steel} stroke={M.steelDk} strokeWidth={3} /><polygon points="2,-13 -32,0 2,13" fill={M.steelHi} stroke={M.steelDk} strokeWidth={3} /><rect x={148} y={-19} width={26} height={38} rx={6} fill={M.steelLo} stroke={M.steelDk} strokeWidth={3} /></g> : null}
        <defs><radialGradient id="beam"><stop offset="0" stopColor="#000" /><stop offset="0.62" stopColor="#000" stopOpacity={0.95} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
          <mask id="dark"><rect x={-2400} y={-600} width={WW + 4200} height={WH + 1300} fill="#fff" /><circle cx={b[0]} cy={b[1]} r={r} fill="url(#beam)" /></mask></defs>
        <rect x={-2400} y={-600} width={WW + 4200} height={WH + 1300} fill="#0d0f12" opacity={0.86 * (1 - 0.75 * lift)} mask="url(#dark)" />
        <circle cx={b[0]} cy={b[1]} r={r} fill="#ffdf9a" opacity={0.1 * (1 - lift)} />
      </g>
      {(() => { const q = (p: P2) => scr(v, p); return <>
        <Tab x={q(w4)[0] - 74} y={q(w4)[1] - 10} a="end" t="Paid" s={34} c={C.green} line={C.green} o={lin(S, 'paid', 10, 34)} />
        {S.on('ref', 16) ? <circle cx={q(BARE)[0]} cy={q(BARE)[1]} r={165} fill="none" stroke={C.red} strokeWidth={7} strokeDasharray="22 16" opacity={ez(S, 'ref', 14, 16)} /> : null}
        <Tab x={q(BARE)[0] + 20} y={q(BARE)[1] - 205} t="Refused" s={34} c={C.red} line={C.red} o={lin(S, 'ref', 10, 16)} />
        <Tab x={q(BARE)[0]} y={q(BARE)[1] + 100} t="the code" s={28} c={M.chalk} o={lin(S, 'code', 10) * (1 - clamp01(hit * 3))} />
        {['W1', 'W2', 'W3', 'W4'].map((id, i) => <Tick key={id} x={q(AT[id])[0] + 60} y={q(AT[id])[1] - 30} s={44} p={ez(S, 'thr', 12, 14 + i * 4)} />)}
      </>; })()}
    </Svg>
    <H>No</H>
    <div style={{position: 'absolute', left: 100, top: 330, width: 560}}>
      <Pane x={0} y={0} w={570} at="paid" d={10} s={38} c={C.green}><b style={{color: C.green}}>Paid</b>: balance − amount</Pane>
      <Pane x={0} y={100} w={570} at="ref" d={16} s={38} c={C.red}><b style={{color: C.red}}>Refused</b>: {S.on('none') ? <b>nothing</b> : '…'}</Pane>
    </div>
    <Pane x={100} y={580} w={570} at="code" s={34}>the code does it</Pane>
    <Pane x={100} y={668} w={570} at="nob" s={34} c={C.gold}>the contract doesn't say so</Pane>
    <Pane x={100} y={880} w={570} at="thr" d={8} mono s={30}><span style={{color: C.green}}>4 verified, 0 errors</span></Pane>
    <Illus x={1680} y={56} />
  </>;
};
