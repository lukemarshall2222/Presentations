// S2: one message, no safety net
import React from 'react';
import {lightning} from '@remotion/effects/lightning';
import {C, FONT, MONO, HAND, rgba, useS, P, Park, Sv, Tx, mix, seg, ease, cl01, Vignette, Hand, Parcel, Leaves, DropSite, dropG, LampPost, PinAt, Padlock, Envelope, TH, BW, BH} from '../world';
import {Illus, Note, Fx, Lanes} from '../series';
import {RustCard, CompilerMessage} from '../rustkit';
import {Ring} from '../kit';
import * as code from '../code';

type K = string | number;
export const Head: React.FC<{x: number; y: number; at: K; d?: number; out?: K; s?: number; c?: string; children?: React.ReactNode}> = ({x, y, at, d = 0, out, s = 40, c = C.text, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d), o = out === undefined ? 1 : 1 - S.lin(out, 10);
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.6) * o, transform: `translateY(${(1 - p) * 24}px)`, fontFamily: FONT, fontSize: s, fontWeight: 800, color: c, whiteSpace: 'nowrap'}}>{children}</div>;
};

// ------------------------------------------------------------------ S0201 · the hollow and the pin
export const S0201: React.FC = () => {
  const S = useS();
  const X = 380, Y = 860 - 6 * BH, D = dropG(X, Y, 6, 6, 2, 2, 60);
  const zoom = 1 + 0.8 * S.ease('cell', 40);
  const out = S.ease('cell', 22);
  const wheel = S.ease('instead', 50, 6);
  const cx = D.cx, cy = D.cy;
  const sc = (x: number, y: number) => [cx + (x - cx) * zoom, cy + (y - cy) * zoom];
  const [px, py] = sc(D.pinX + 60, D.pinY);
  return <>
    <Park ground={860} dusk={0.15} />
    <Sv>
      <g transform={`translate(${cx},${cy}) scale(${zoom}) translate(${-cx},${-cy})`}>
        <DropSite x={X} y={Y} cols={6} rows={6} lc={2} lr={2} lampDx={60} id="d21" out={out} pinHover={S.lin('flag', 14)} lit={0.15} />
      </g>
      {/* the notice case from before, on a trolley, wheeled away */}
      {S.on('option') ? <g transform={`translate(${wheel * 900},0)`} opacity={S.lin('option', 12)}>
        <rect x={1420} y={560} width={360} height={230} rx={8} fill={P.wood} /><rect x={1436} y={576} width={328} height={198} fill="#1d2b33" />
        <Padlock x={1790} y={670} s={1.1} />
        <rect x={1400} y={800} width={400} height={18} rx={6} fill={P.ironLo} />
        {[1440, 1760].map(wx => <circle key={wx} cx={wx} cy={836} r={22} fill="#2a2d33" stroke={P.ironHi} strokeWidth={4} transform={`rotate(${wheel * 720} ${wx} 836)`} />)}
        <text x={1600} y={688} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>Mutex&lt;Option&lt;T&gt;&gt;</text>
        <line x1={1450} y1={678} x2={1750} y2={678} stroke={C.red} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('instead', 12, -4)} />
      </g> : null}
      {/* labels after the zoom */}
      {S.on('cell', 30) ? <g opacity={S.lin('cell', 12, 30)}>
        <path d={`M${cx},${cy - 50} V${cy - 120}`} stroke={C.teal} strokeWidth={4} />
        <rect x={cx - 150} y={cy - 196} width={300} height={74} rx={14} fill={C.bg} stroke={C.teal} strokeWidth={3} />
        <text x={cx} y={cy - 147} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.teal}>UnsafeCell</text>
      </g> : null}
      {S.on('flag', 6) ? <g opacity={S.lin('flag', 12, 6)}>
        <path d={`M${px},${py - 50} V${py - 120}`} stroke={C.gold} strokeWidth={4} />
        <rect x={px - 200} y={py - 196} width={400} height={74} rx={14} fill={C.bg} stroke={C.gold} strokeWidth={3} />
        <text x={px} y={py - 147} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.text}>ready: <tspan fill={C.teal}>AtomicBool</tspan></text>
      </g> : null}
    </Sv>
    <Head x={110} y={150} at="oneshot" out="cell" s={46}>one-shot channel</Head>
    <Head x={110} y={220} at="oneshot" out="cell" s={34} c={C.dim}>one message · one sender · one receiver</Head>
    <Head x={110} y={150} at="cell" d={40} s={40}><span style={{fontFamily: MONO, color: C.teal}}>UnsafeCell</span> + <span style={{fontFamily: MONO, color: C.teal}}>AtomicBool</span></Head>
    <Illus x={1600} y={972} t="illustration" />
  </>;
};

// ------------------------------------------------------------------ S0202 · two hollows to scale
export const S0202: React.FC = () => {
  const S = useS();
  const VW = 740, VH = 830, CH = 34, TOP = 150;
  const optIn = S.ease('option', 18), straw = S.lin('doubles', 30), muIn = S.ease('maybe', 18), pinLit = S.ease('maybe', 14, 40);
  const col = (x: number, n: number, kind: 'opt' | 'mu', p: number) => (
    <g opacity={p}>
      <rect x={x} y={TOP} width={150} height={n * CH} fill="#120d0a" />
      {Array.from({length: n}, (_, i) => <rect key={i} x={x} y={TOP + i * CH} width={150} height={CH} fill="none" stroke={rgba(P.mortar, 0.25)} strokeWidth={1.5} />)}
      {kind === 'opt' ? <>
        <path d={`M${x + 4},${TOP + 4} h142 l-12,${CH - 8} h-118 Z`} fill={C.gold} />
        <text x={x + 75} y={TOP + 25} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill={C.bg}>empty / full</text>
        {Array.from({length: 7}, (_, i) => <g key={'s' + i} opacity={seg(straw, i / 8, (i + 1) / 8)}>
          {Array.from({length: 9}, (_, j) => <path key={j} d={`M${x + 8 + j * 15},${TOP + (i + 1) * CH + 6} l${10 - (j % 3) * 7},${CH - 12}`} stroke="#c9a85a" strokeWidth={3} strokeLinecap="round" />)}
        </g>)}
      </> : null}
      <rect x={x} y={TOP + (kind === 'opt' ? 8 : 0) * CH} width={150} height={8 * CH} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="8 6" />
    </g>
  );
  return <>
    <RustCard code={code.ONESHOT_STRUCT} x={90} y={140} s={26} at={0} d={4}
      hl={[{line: 1, at: 'maybe', from: 13, to: 37, color: C.teal}, {line: 5, at: 'shared', color: C.violet}]} />
    <RustCard code={code.ONESHOT_NEW} x={90} y={460} s={26} at="maybe" d={50} />
    <Note x={90} y={780} w={940} at="doubles" s={30}>size of <span style={{fontFamily: MONO, fontStyle: 'normal', color: C.text}}>Option&lt;u64&gt;</span>: 16 bytes · <span style={{fontFamily: MONO, fontStyle: 'normal', color: C.text}}>MaybeUninit&lt;u64&gt;</span>: 8 bytes</Note>
    <Vignette x={1080} y={140} w={VW} h={VH} id="v22" ground={0.93} dusk={0.3}>
      {/* the wall in section, one byte per course */}
      {Array.from({length: 18}, (_, r) => Array.from({length: 6}, (_, c) => { const off = r % 2 ? 50 : 0, x0 = 30 + off + c * 100; return x0 + 96 > 590 ? null : <rect key={`${r}_${c}`} x={x0} y={TOP - 34 + r * CH + 2} width={96} height={CH - 4} rx={3} fill={(r + c) % 3 ? P.brick : P.brickLo} />; }))}
      {col(80, 16, 'opt', optIn)}
      {col(370, 8, 'mu', muIn)}
      <text x={155} y={100} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text} opacity={optIn}>Option&lt;u64&gt;</text>
      <text x={445} y={100} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.text} opacity={muIn}>MaybeUninit&lt;u64&gt;</text>
      <text x={155} y={TOP + 16 * CH + 50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.gold} opacity={S.lin('doubles', 12, 20)}>16 bytes</text>
      <text x={445} y={TOP + 8 * CH + 50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={C.gold} opacity={S.lin('maybe', 12, 20)}>8 bytes</text>
      <LampPost x={660} y={VH * 0.93} h={640} lit={0.3} pin={pinLit} pinHover={pinLit} pinY={420} id="v22lp" />
      {pinLit > 0.5 ? <circle cx={694} cy={VH * 0.93 - 420} r={40} fill={rgba(P.pin, 0.25 * pinLit)} /> : null}
    </Vignette>
  </>;
};

// ------------------------------------------------------------------ S0203 · parcel first, then the pin (thread lanes)
export const S0203: React.FC = () => {
  const S = useS();
  const VW = 840, VH = 430, X = 110, Y = 352 - 5 * BH, D = dropG(X, Y, 4, 5, 1, 2, 130);
  const pIn = S.ease('send', 20, 4), pinIn = S.ease('store', 12, 6);
  const handX = S.f < S.at('store') ? mix(D.cx + 330, D.cx + 140, S.ease('send', 12)) : mix(D.pinX + 360, D.pinX + 170, S.ease('store', 10));
  const handY = S.f < S.at('store') ? D.cy : D.pinY;
  const handO = S.lin('send', 8, -6) * (1 - S.lin('store', 8, 26));
  const glance = S.lin('acquire', 10) * (1 - S.lin('whole', 10, 40));
  const thread = S.ease('whole', 18, 4);
  return <>
    <RustCard code={code.SEND_UNSAFE} x={90} y={140} s={30} at={0} d={4}
      hl={[{line: 2, at: 'send', color: C.gold, out: 'store'}, {line: 3, at: 'store', color: C.gold, out: 'twice'}, {line: 0, at: 'twice', color: C.red}, {line: 1, at: 'unsafe', from: 4, to: 10, color: C.red}]} />
    <Vignette x={980} y={140} w={VW} h={VH} id="v23" ground={0.82} dusk={0.4}>
      <DropSite x={X} y={Y} cols={4} rows={5} lc={1} lr={2} lampDx={130} lampH={330} id="d23" pin={pinIn} pinHover={S.lin('store', 6)}
        inside={pIn > 0 ? <Parcel x={D.cx + (1 - pIn) * 140} y={D.cy} w={D.hw - 10} h={D.hh - 10} /> : null} />
      {pinIn > 0.95 ? <circle cx={D.pinX} cy={D.pinY} r={26} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - S.lin('store', 14, 12)} /> : null}
      {handO > 0 ? <Hand x={handX} y={handY} ang={180} kind="glove" s={0.45} o={handO} /> : null}
      {/* main's glance from across the path, tinted acquire green */}
      {glance > 0 ? <path d={`M${VW - 30},${60} Q${D.pinX + 120},${20} ${D.pinX + 20},${D.pinY - 14}`} stroke={C.green} strokeWidth={5} strokeDasharray="12 9" fill="none" opacity={glance} /> : null}
      {thread > 0 ? <><path d={`M${D.pinX},${D.pinY} L${D.cx + 50},${D.cy}`} stroke={C.green} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - thread} fill="none" />
        <rect x={D.hx - 6} y={D.hy - 6} width={D.hw + 12} height={D.hh + 12} rx={6} fill="none" stroke={C.green} strokeWidth={4} opacity={thread} /></> : null}
    </Vignette>
    <Lanes x={90} y={610} w={1730} rowH={92} t1={10} at={0} rows={[{t: 'sender', c: TH.A}, {t: 'main', c: TH.main}]} bars={[
      {row: 0, a: 0.2, b: 3.2, at: 'send', t: 'write the message'},
      {row: 0, a: 3.4, b: 5.4, at: 'release', c: C.gold, t: 'store true · Release'},
      {row: 1, a: 5.8, b: 8.4, at: 'acquire', c: C.green, t: 'load true · Acquire'},
    ]} />
    <Illus x={90} y={826} t="edition 2024 warns: give the body its own unsafe { }" at="unsafe" d={30} />
    <CompilerMessage text={code.WARN_E0133} x={90} y={880} s={26} at="unsafe" d={36} />
  </>;
};

// ------------------------------------------------------------------ S0204 · a hand that doesn't look
export const S0204: React.FC = () => {
  const S = useS();
  const VW = 820, VH = 760, X = 90, Y = 600 - 7 * BH, D = dropG(X, Y, 5, 7, 2, 3, 120);
  // two reaches: on "receive" the parcel is there and comes out with the hand; on "believes" the hollow is empty
  const reach = (k: K) => { const a = S.ease(k, 16), b = S.ease(k, 18, 24); return a - b; };
  const r1 = reach('receive'), r2 = reach('believes');
  const took = S.on('receive', 16);
  const hx1 = D.cx + 20 + (1 - r1) * 360, hx2 = D.cx + 20 + (1 - r2) * 360;
  const ghost = S.on('believes', 16);
  return <>
    <RustCard code={code.IS_READY_ACQ} x={90} y={140} s={30} at={0} d={4} hl={[{line: 1, at: 'isready', color: C.green}]} />
    <RustCard code={code.RECV_UNSAFE} x={90} y={360} s={30} at="receive" d={-10}
      hl={[{line: 3, at: 'receive', color: C.gold, out: 'unsafe'}, {line: 2, at: 'unsafe', from: 4, to: 10, color: C.red}, {line: 0, at: 'unsafe', d: 20, color: C.red}, {line: 1, at: 'unsafe', d: 20, color: C.red}]} />
    <Vignette x={1000} y={140} w={VW} h={VH} id="v24" ground={0.79} dusk={0.5}>
      <DropSite x={X} y={Y} cols={5} rows={7} lc={2} lr={3} lampDx={120} lampH={520} id="d24" pin={1}
        inside={!took ? <Parcel x={D.cx} y={D.cy} w={D.hw - 10} h={D.hh - 10} /> : null} />
      {r1 > 0 ? <Hand x={hx1} y={D.cy} ang={180} kind="bare" s={0.45} holding={took ? <Parcel x={-30} y={0} w={D.hw - 10} h={D.hh - 10} /> : null} /> : null}
      {r2 > 0 ? <Hand x={hx2} y={D.cy} ang={180} kind="bare" s={0.45} holding={ghost ? <Parcel x={-30} y={0} w={D.hw - 10} h={D.hh - 10} ghost /> : null} /> : null}
      {/* what each hand came out with */}
      {S.on('receive', 40) ? <g opacity={S.lin('receive', 12, 40)}><Parcel x={200} y={D.ground + 70} w={110} h={46} /><text x={200} y={D.ground + 140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>first reach</text></g> : null}
      {S.on('believes', 42) ? <g opacity={S.lin('believes', 12, 42)}><Parcel x={460} y={D.ground + 70} w={110} h={46} ghost />
        <text x={460} y={D.ground + 80} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.red} transform={`rotate(-12 460 ${D.ground + 70})`}>ASSUMED</text>
        <text x={460} y={D.ground + 140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.text}>second reach</text></g> : null}
    </Vignette>
    <Head x={90} y={700} at="right" s={34} c={C.green}>hold it right: is_ready() says true, then receive() once</Head>
    <Head x={90} y={770} at="many" s={34} c={C.red}>and many ways to hold it wrong</Head>
  </>;
};

// ------------------------------------------------------------------ S0205 · three strikes (lightning)
const CARDS = ['send twice', 'send from two threads at once', 'receive twice', 'send, never receive'];
const Mini: React.FC<{i: number; leaves: number}> = ({i, leaves}) => {
  const X = 60, Y = 40, D = dropG(X, Y, 2, 4, 0, 1, 40);
  return (
    <svg viewBox="0 0 400 230" width={400} height={230} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={400} height={230} fill="#2a3a4e" /><rect x={0} y={224} width={400} height={6} fill={P.grass} />
      <rect x={0} y={Y + 4 * BH} width={400} height={230 - Y - 4 * BH} fill={P.grass} />
      <DropSite x={X} y={Y} cols={2} rows={4} lc={0} lr={1} lampDx={40} lampH={190} id={'m' + i} pin={1}
        inside={<Parcel x={D.cx} y={D.cy} w={D.hw - 10} h={D.hh - 10} o={i === 2 ? 0.5 : 1} />} />
      {i === 0 ? <><Hand x={D.cx + 40} y={D.cy} ang={180} kind="glove" s={0.3} /><text x={330} y={70} fontFamily={FONT} fontWeight={800} fontSize={30} fill={TH.A}>×2</text></> : null}
      {i === 1 ? <><Hand x={D.cx + 40} y={D.cy - 8} ang={200} kind="glove" s={0.3} /><Hand x={D.cx + 40} y={D.cy + 12} ang={160} kind="slate" s={0.3} /></> : null}
      {i === 2 ? <><Hand x={D.cx + 40} y={D.cy - 8} ang={200} kind="bare" s={0.3} /><Hand x={D.cx + 40} y={D.cy + 12} ang={160} kind="bare" s={0.3} /></> : null}
      {i === 3 ? <Leaves x={D.cx} y={D.cy + 30} p={leaves} n={6} seed="lv4" /> : null}
    </svg>
  );
};
export const S0205: React.FC = () => {
  const S = useS();
  const W = 400, H = 380, Y = 190;
  const xs = [100, 540, 980, 1420];
  const ats = ['c1', 'c2', 'c3', 'c4'];
  const strike = (i: number) => S.at('really', i * 16);
  return <>
    {xs.map((x, i) => {
      if (!S.on(ats[i], -4)) return null;
      const p = S.sp(ats[i], -4);
      const t0 = strike(i), live = i < 3 && S.f >= t0 && S.f < t0 + 12, hit = i < 3 && S.f >= t0;
      const scorch = i < 3 ? seg(S.f, t0 + 4, t0 + 16) : 0;
      return <Fx key={i} x={x} y={Y} w={W} h={H} style={{opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 30}px)`}}
        effects={live ? [lightning({lightningType: 'strike', origin: [0.5, 0], direction: [0.42 + 0.06 * i, 0.55], conductivityState: 10 + i * 7 + (S.f - t0), coreRadius: 4, glowRadius: 40, glowColor: '#9fc4ff', coreColor: '#ffffff', seed: 3 + i})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', background: C.panel, border: `2px solid ${rgba(C.line, 1)}`}}>
          <Mini i={i} leaves={i === 3 ? S.lin('answer', 70, 8) : 0} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 244, textAlign: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 700, lineHeight: 1.1, color: C.text, padding: '0 14px'}}>{CARDS[i]}</div>
          {scorch > 0 ? <div style={{position: 'absolute', inset: 0, opacity: scorch * 0.75, background: 'radial-gradient(ellipse at 50% 35%, rgba(10,6,4,0.85) 0%, rgba(40,20,10,0.55) 45%, rgba(0,0,0,0.15) 80%)'}} /> : null}
          {hit ? <div style={{position: 'absolute', left: 0, right: 0, top: 316, textAlign: 'center', opacity: scorch}}><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red, border: `2px solid ${C.red}`, borderRadius: 10, padding: '4px 12px', background: 'rgba(20,10,10,0.8)'}}>can be undefined behaviour</span></div> : null}
          {i === 3 && S.on('answer', 6) ? <div style={{position: 'absolute', left: 0, right: 0, top: 316, textAlign: 'center', opacity: S.lin('answer', 10, 6)}}><span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.green, border: `2px solid ${C.green}`, borderRadius: 10, padding: '4px 12px'}}>leak (safe)</span></div> : null}
        </div>
      </Fx>;
    })}
    <Head x={100} y={620} at="c4" d={36} out="laptop" s={40}>Three can cause undefined behaviour. Which can't?</Head>
    {S.on('laptop', -6) ? <div style={{position: 'absolute', left: 100, top: 720, width: 1300, opacity: S.lin('laptop', 12, -6), fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
      receive twice with a <span style={{fontFamily: MONO, color: C.teal}}>String</span>: the second <span style={{fontFamily: MONO, color: C.blue}}>drop</span> crashed the program, 200 of 200 runs</div> : null}
    <Note x={100} y={790} w={1300} at="laptop" s={28}>measured on one ARM64 laptop; undefined behaviour can do anything</Note>
    <Ring x={1700} y={800} />
    <Illus x={100} y={972} t="illustration" />
  </>;
};
