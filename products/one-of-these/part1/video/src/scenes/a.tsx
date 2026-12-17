// Part 1: cold open, title, and the first two slides of "Defining an enum".
import React from 'react';
import {C, FONT, MONO, H, In, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Lab, Badge, Val, Tick, FoundLabel} from '../motifs';
import {monoStack} from '../palette';

// ------------------------------------------------------------------ S0001 Either, never both
export const S0001: React.FC = () => {
  const S = useS();
  const SX = 560, SY = 400, SW = 800, SH = 180, cx = SX + SW / 2, cy = SY + SH / 2;
  // positions of the two addresses over time (centre x), driven by cues
  const inA = S.sp('v4');
  const pushed = S.ease('v6', 16);
  const nv = S.f - S.at('never');
  const meet = interpolate(nv, [0, 10], [0, 1], CL);
  const apart = S.sp('never', 11, {damping: 9, stiffness: 160});
  const fan = S.ease('enum', 22);
  let ax = cx, bx = cx + 900, ay = SY - 240 + 240 * inA, by = cy - 33;
  if (S.on('v6')) { bx = interpolate(pushed, [0, 1], [cx + 900, cx]); ax = interpolate(pushed, [0, 1], [cx, 230]); ay = cy - 33; }
  if (S.on('never')) {
    ax = interpolate(meet, [0, 1], [230, cx - 150]) - apart * 420; bx = interpolate(meet, [0, 1], [cx, cx + 150]) + apart * 420;
  }
  if (S.on('enum')) { ax = interpolate(fan, [0, 1], [cx - 570, cx - 240]); bx = interpolate(fan, [0, 1], [cx + 570, cx + 240]); ay = by = interpolate(fan, [0, 1], [cy - 33, SY + SH + 90]); }
  const slotLit = S.on('enum') ? fan : 0;
  return (<>
    <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, borderRadius: 26, border: `4px dashed ${rgba(slotLit ? C.teal : C.slate, 0.7)}`, background: rgba(C.teal, 0.05 + 0.08 * slotLit)}} />
    <Lab x={SX} y={SY - 56} c={C.dim} s={26} o={1 - slotLit}>one address</Lab>
    {S.on('enum') ? <div style={{position: 'absolute', left: cx - 200, top: SY - 92, width: 400, textAlign: 'center', opacity: fan, transform: `translateY(${(1 - fan) * 20}px)`}}><Badge t="IpAddrKind" s={44} /></div> : null}
    {S.on('v4') ? <div style={{position: 'absolute', left: ax - 170, top: ay, width: 340, textAlign: 'center', opacity: S.on('v6') && !S.on('never') ? 1 - 0.45 * pushed : 1}}><Val t="127.0.0.1" s={52} /></div> : null}
    {S.on('v6') ? <div style={{position: 'absolute', left: bx - 120, top: by, width: 240, textAlign: 'center'}}><Val t="::1" s={52} /></div> : null}
    {S.on('enum') ? <>
      <Lab x={cx - 240 - 100} y={SY + SH + 190} w={200} center c={C.teal} s={36} mono o={fan}>V4</Lab>
      <Lab x={cx + 240 - 100} y={SY + SH + 190} w={200} center c={C.teal} s={36} mono o={fan}>V6</Lab>
    </> : null}
    <Lab x={160} y={880} s={30} c={C.dim} o={S.on('struct') ? S.ease('struct', 14) * (1 - 0.6 * fan) : 0}><span style={{color: C.violet, fontFamily: monoStack(MONO)}}>struct</span>  this and that, all at once</Lab>
    <Lab x={160} y={930} s={30} c={C.text} o={fan}><span style={{color: C.violet, fontFamily: monoStack(MONO)}}>enum</span>  exactly one of these</Lab>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const t = Math.max(0, S.f - S.at('title'));
  const drop = S.sp('title', 0, {damping: 12, stiffness: 90});
  const swing = 16 * Math.exp(-t / 22) * Math.cos(t / 6.5);
  const sub = 'Enums, and Option in place of null';
  const n = Math.floor(sub.length * S.lin('sub', 34));
  const typed = sub.slice(0, n);
  const parts = typed.split('Option');
  return (<>
    <div style={{position: 'absolute', left: 960, top: -40, width: 0, height: 0, transform: `translateY(${(1 - drop) * -420}px) rotate(${swing}deg)`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', left: -2, top: 0, width: 4, height: 300, background: '#b8a57a'}} />
      <FoundLabel w={880} h={250} style={{position: 'absolute', left: -440, top: 290}}>
        <div style={{fontSize: 108, fontWeight: 800, letterSpacing: -1}}>One of These</div>
      </FoundLabel>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: FONT, fontSize: 48, fontWeight: 600, color: C.dim, whiteSpace: 'pre'}}>
      {parts[0]}{parts.length > 1 ? <><span style={{fontFamily: monoStack(MONO), color: C.teal}}>Option</span>{parts[1]}</> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 List the possibilities
export const S0101: React.FC = () => {
  const S = useS();
  const X = 160, Y = 330, s = 52;
  const g = rustGeom(X, Y, s);
  const right = X + 17 * s * 0.6 + 64 + 8;
  const br = S.ease('variant', 16);
  const lift = S.ease('type', 22);
  const BX = 1300, BY = 330;
  return (<>
    <H at="code" color={C.violet}>Defining an enum</H>
    <RustCard x={X} y={Y} s={s} at="code" lineAt={['code', 'v4', 'v6', 'v6']} code={`enum IpAddrKind {\n    V4,\n    V6,\n}`} />
    {S.on('variant') ? <Svg>
      <path d={`M${right + 30},${g.lineTop(1) + 6} h22 V${g.lineTop(3) - 6} h-22`} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round"
        strokeDasharray="700" strokeDashoffset={700 * (1 - br)} />
    </Svg> : null}
    <Lab x={right + 80} y={g.lineY(1) + 10} c={C.teal} s={38} o={br}>exactly one</Lab>
    {S.on('type') ? <>
      <div style={{position: 'absolute', left: interpolate(lift, [0, 1], [g.colX(5), BX]), top: interpolate(lift, [0, 1], [g.lineTop(0), BY]), opacity: lift < 0.98 ? 1 : 0, fontFamily: monoStack(MONO), fontSize: interpolate(lift, [0, 1], [s, 46]), color: C.teal, whiteSpace: 'pre'}}>IpAddrKind</div>
      <div style={{position: 'absolute', left: BX - 14, top: BY - 10, opacity: interpolate(lift, [0.9, 1], [0, 1], CL), transform: `scale(${interpolate(lift, [0.9, 1], [1.25, 1], CL)})`, transformOrigin: 'left center'}}><Badge t="IpAddrKind" s={46} /></div>
      <Lab x={BX - 10} y={BY + 84} s={30} c={C.dim} o={interpolate(lift, [0.9, 1], [0, 1], CL)}>a type, like any other</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Values, and one type for both
export const S0102: React.FC = () => {
  const S = useS();
  const X = 130, Y = 280, s = 38;
  const g = rustGeom(X, Y, s);
  const code = `let four = IpAddrKind::V4;\nlet six = IpAddrKind::V6;\n\nfn route(ip_kind: IpAddrKind) {}\n\nroute(IpAddrKind::V4);\nroute(IpAddrKind::V6);`;
  // the faded enum card at the edge, and the :: path to its V4 row
  const EX = 1340, EY = 300, es = 32;
  const eg = rustGeom(EX, EY, es);
  const ns = S.ease('ns', 16);
  // the parameter opening and the two variants fitting it
  const OX = 1290, OY = 690, OW = 330, OH = 92;
  const v4 = S.sp('fn', 14), v6 = S.sp('fn', 40);
  const fit4 = interpolate(S.f, [S.at('fn', 26), S.at('fn', 34)], [0, 1], CL), out4 = interpolate(S.f, [S.at('fn', 36), S.at('fn', 46)], [0, 1], CL);
  const fit6 = interpolate(S.f, [S.at('fn', 54), S.at('fn', 62)], [0, 1], CL);
  return (<>
    <H at="let" color={C.violet}>Values, and one type for both</H>
    <RustCard x={X} y={Y} s={s} at="let" lineAt={['let', 'let', 'let', 'fn', 'fn', 'calls', 'calls']} code={code}
      hl={[{line: 0, at: 'ns', from: 21, to: 23, color: C.gold}, {line: 1, at: 'ns', from: 20, to: 22, color: C.gold}]} />
    {S.on('ns') ? <>
      <RustCard x={EX} y={EY} s={es} at="ns" code={`enum IpAddrKind {\n    V4,\n    V6,\n}`} style={{opacity: 0.55}} />
      <Svg><Arrow x1={g.colX(22)} y1={g.lineTop(0) + 4} x2={eg.colX(4) - 14} y2={eg.lineY(1)} at="ns" d={6} color={C.gold} bend={-90} w={4} /></Svg>
      <Lab x={g.colX(17)} y={Y - 44} s={26} c={C.gold} o={ns}>namespaced</Lab>
    </> : null}
    {S.on('same') ? <>
      <div style={{position: 'absolute', left: g.colX(27) + 10, top: g.lineTop(0) + 4, opacity: S.ease('same', 12)}}><Badge t="IpAddrKind" s={24} /></div>
      <div style={{position: 'absolute', left: g.colX(27) + 10, top: g.lineTop(1) + 4, opacity: S.ease('same', 12, 6)}}><Badge t="IpAddrKind" s={24} /></div>
    </> : null}
    {S.on('fn') ? <>
      <Lab x={OX} y={OY - 52} s={26} c={C.dim} mono>ip_kind: IpAddrKind</Lab>
      <div style={{position: 'absolute', left: OX, top: OY, width: OW, height: OH, borderRadius: 14, border: `4px dashed ${rgba(C.teal, 0.85)}`, background: rgba(C.teal, 0.06 + 0.12 * Math.max(fit4 * (1 - out4), fit6)), boxShadow: Math.max(fit4 * (1 - out4), fit6) > 0.5 ? `0 0 26px ${rgba(C.green, 0.5)}` : undefined}} />
      <div style={{position: 'absolute', left: OX + OW / 2 - 70, top: interpolate(v4, [0, 1], [OY + 260, OY + 16]) - out4 * 0 , opacity: (1 - out4) * Math.min(1, v4 * 2), transform: `translateX(${out4 * -260}px)`}}><Val t="V4" color={C.teal} s={40} /></div>
      {S.f >= S.at('fn', 40) ? <div style={{position: 'absolute', left: OX + OW / 2 - 70, top: interpolate(v6, [0, 1], [OY + 260, OY + 16]), opacity: Math.min(1, v6 * 2)}}><Val t="V6" color={C.teal} s={40} /></div> : null}
    </> : null}
    <Tick x={g.colX(23)} y={g.lineTop(5) + 6} at="calls" d={6} s={40} />
    <Tick x={g.colX(23)} y={g.lineTop(6) + 6} at="calls" d={16} s={40} />
  </>);
};
