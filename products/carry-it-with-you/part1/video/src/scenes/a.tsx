// "Cold open" and "A function you pass along".
import React from 'react';
import {C, FONT, H, In, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {R} from '../palette';
import {Lab, Fx, Badge, Question, useGapDim} from '../motifs';
import {W, Sea, Surface, Boat, Tray, Shirt, Diver, Hose, Clip, Splash, Bubbles, Kelp, Rock, Tx, Ln, Tile, diverPt, onBoat, BACK, DECK, SIT, STAND, lerp, smooth, mono, mix, Tag, HL} from '../world';
import {Drum, Panel} from '../props';
import {SHOP, E0434, PREF, MS_SIG, GIVE, CALLED, CALLED_OUT} from '../code';
import {outline} from '@remotion/effects/outline';

// ------------------------------------------------------------------ S0001 It can't see out
export const S0001: React.FC = () => {
  const S = useS();
  const wl = 372, b = {x: 478, y: wl, s: 0.84, rock: 0.5 * Math.sin(S.f / 26)};
  const drop = smooth(S.lin('only', 52)), fall = interpolate(S.f, [S.at('only', 52), S.at('only', 60), S.at('only', 68)], [0, -5, 0], CL);
  const dx = 560, bed = 938, dy = lerp(430, bed - 4, drop) + fall, dh = 296;
  const reach = S.ease('cant', 26), st = onBoat(b, 300, 0);
  const cx = 905, cy = 150, cs = 22.5, g = rustGeom(cx, cy, cs, 'x');
  const mx = 905, my = 630, ms = 22, mg = msgGeom(mx, my, ms), hl = E0434.split('\n')[6], c0 = hl.indexOf('`|');
  const form = S.ease('form', 12);
  const codeY = dy - dh * 0.69 - 4;
  return (<>
    <Svg><Sea y={wl} f={S.f} bed={bed} /><Kelp x={150} y={960} f={S.f} h={210} /><Rock x={250} y={968} s={0.7} /><Kelp x={1830} y={1010} f={S.f} h={150} />
      <Boat {...b} name="main" f={S.f} nameX={40}><Tray x={300} y={DECK} w={196} h={60} s={1.05} label="store" ls={34}><Shirt x={0} y={-76} s={0.72} c={W.shirtB} /></Tray>
        <g opacity={S.ease('fn', 14)}><rect x={22} y={-266} width={13} height={170} rx={4} fill={W.steel} /><path d="M28,-206 L70,-256" stroke={W.steelD} strokeWidth={9} /><rect x={18} y={-272} width={88} height={13} rx={5} fill={W.steelL} /><circle cx={98} cy={-254} r={10} fill={W.steelD} /></g></Boat>
      <Surface y={wl} f={S.f} />
      {S.on('only') ? <>
        <path d={`M${dx},${wl - 250 * b.s} L${dx},${dy - dh - 40}`} fill="none" stroke="#d8c9a4" strokeWidth={5} opacity={Math.min(1, S.lin('only', 8)) * (1 - S.lin('only', 14, 60))} />
        <Splash x={dx} y={wl} p={S.lin('only', 30, 6)} s={1.7} />
        <Drum x={dx} y={dy} h={dh} label="fn first_shirt()" ls={27} code="store.shirts[0].clone()" cs={25} o={S.lin('only', 8)} />
        <Bubbles x={dx} y={dy - dh - 30} f={S.f - S.at('only', 12)} n={10} top={wl + 8} />
      </> : null}
      {reach > 0 ? <g>
        <path d={`M${dx - 126},${codeY - 1} L${dx - 126},${lerp(codeY, dy - dh + 26, reach)}`} stroke={C.red} strokeWidth={6} strokeDasharray="3 13" strokeLinecap="round" fill="none" />
        {reach > 0.95 ? <path d={`M${dx - 152},${dy - dh + 21} L${dx - 100},${dy - dh + 21}`} stroke={C.red} strokeWidth={9} strokeLinecap="round" /> : null}
        <rect x={st[0] - 66} y={st[1] - 148} width={132} height={70} rx={14} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.ease('cant', 16, 24)} />
      </g> : null}
    </Svg>
    <RustCard x={cx} y={cy} s={cs} code={SHOP} title="src/main.rs" at="shop" d={4}
      hl={[HL(SHOP, 1, 'shop', C.blue, 'fn', 22), HL(SHOP, 3, 'fn', C.gold, 'err'), HL(SHOP, 4, 'fn', C.gold, 'err', 4), HL(SHOP, 5, 'fn', C.gold, 'err', 8), {line: 4, at: 'err', color: C.red, from: 8, to: 13}, {line: 1, at: 'cant', d: 24, from: 8, to: 13, color: C.gold}]} />
    {S.on('err') ? <Lab x={g.colX(33)} y={g.lineTop(4) + 1} s={23} c={C.red} o={S.ease('err', 10)}>doesn't compile</Lab> : null}
    {S.on('help') ? <><CompilerMessage text={E0434} x={mx} y={my} s={ms} at="help" stagger={2} />
      <div style={{position: 'absolute', left: mx + 12, top: mg.lineTop(0) - 4, width: 838, height: mg.lh * 6 + 4, background: R.term, opacity: 0.72 * form}} />
      <div style={{position: 'absolute', left: mg.colX(c0) - 5, top: mg.lineTop(6) - 1, width: 12 * mg.cw + 10, height: mg.lh + 2, boxSizing: 'border-box', border: `3px solid ${C.gold}`, borderRadius: 8, background: rgba(C.gold, 0.14), opacity: form}} />
      <Tag x={mx} y={932} t="output trimmed" o={S.ease('help', 12, 20)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const wl = 735, t0 = S.at('carry', 2), u = (S.f - t0);
  const hit = t0 + 22, ra = S.f - t0 - 8;
  const rock = ra > 0 ? 2.1 * Math.exp(-ra / 30) * Math.sin(ra / 7.5) : 0;
  const b = {x: 672, y: wl, s: 1.36, rock};
  const roll = interpolate(u, [0, 24, 70], [0, 1, 1.5], CL), dn = interpolate(u, [4, 22, 80], [0, 1, 2.6], CL);
  const p0 = onBoat({...b, rock: 0}, 604, -118);
  const d = {x: p0[0] + 148 * smooth(roll), y: p0[1] - 34 * Math.sin(Math.min(1, roll) * Math.PI) + 190 * Math.pow(dn, 1.35), s: 1.24, rot: -90 - 128 * roll, flip: true};
  const gone = interpolate(u, [26, 62], [0, 1], CL);
  const on = u > 0;
  return (<>
    <Svg><Sea y={wl} f={S.f} rays={0.7} /></Svg>
    <Svg>
      {on ? <Diver {...d} legs={SIT} foot={-90} o={1 - gone} hl={diverPt(d, [184, 24])} hr={diverPt(d, [166, 30])} /> : null}
      <Boat {...b} aft={636} f={S.f} hullText={<text x={110} y={-21} fontFamily={FONT} fontWeight={800} fontSize={84} fill="#26303f" textAnchor="middle" letterSpacing={-0.5} opacity={S.ease('title', 18)}>Carry It With You</text>}>
        {on ? null : <Diver x={604} y={-118} s={0.91} rot={-90} flip legs={SIT} foot={-90} hl={[583, -286]} hr={[578, -268]} bend={[1, 1]} />}
      </Boat>
      <Surface y={wl} f={S.f} a={5 + 5 * Math.exp(-Math.max(0, S.f - hit) / 40) * (S.f > hit ? 1 : 0)} />
      <Splash x={p0[0] + 170} y={wl} p={interpolate(S.f, [hit, hit + 34], [0, 1], CL)} s={1.5} />
      {S.f > hit + 6 ? <Bubbles x={p0[0] + 160} y={wl + 210} f={S.f - hit - 6} n={12} top={wl + 8} s={1.1} /> : null}
    </Svg>
    <Lab x={0} y={846} w={1920} center s={64} wt={700} c="#d6f2f3" o={S.ease('sub', 22)} style={{letterSpacing: 3, transform: `translateY(${5 * Math.sin(S.f / 22)}px)`}}>closures in Rust</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 A shirt for the winner
const WinCard: React.FC<{y: number; n: string; v: string; at: string; gold: number; children?: React.ReactNode}> = ({y, n, v, at, gold, children}) => {
  const S = useS(); if (!S.on(at)) return null; const p = S.sp(at);
  return <div style={{position: 'absolute', left: 100, top: y, width: 690, height: 262, transform: `translate(${(1 - p) * -760}px,${(1 - p) * 60}px) rotate(${(1 - p) * -11}deg)`, borderRadius: 20, background: 'linear-gradient(160deg,#f6efdf,#ddd2b8)', boxShadow: '0 18px 40px rgba(0,0,0,.5)'}}>
    <div style={{position: 'absolute', left: 30, top: 24, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: '#7a6f58'}}>{n}</div>
    <div style={{position: 'absolute', left: 30, top: 74, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#7a6f58'}}>favourite colour</div>
    <div style={{position: 'absolute', left: 30, top: 116, fontFamily: mono, fontSize: 44, fontWeight: 700, color: '#1f6f66', background: 'rgba(31,111,102,.12)', border: `4px solid ${mix('#1f6f66', '#d98a12', gold)}`, borderRadius: 14, padding: '10px 22px', boxShadow: gold ? `0 0 ${26 * gold}px rgba(255,190,90,${gold})` : undefined}}>{v}</div>
    <div style={{position: 'absolute', right: 26, top: 22, width: 250, height: 218, borderRadius: 14, border: '3px dashed #a99c7c', boxSizing: 'border-box'}} />
    {children}
  </div>;
};
export const S0101: React.FC = () => {
  const S = useS();
  const rx = 1010, bar1 = 262, bar2 = 560, m = S.ease('most', 34), up = 0.82;
  const X0 = [1150, 1385, 1620], yh = (bar: number) => bar + 160 * up;
  const pos = [[lerp(X0[0], 1150, m), yh(bar1)], [lerp(X0[1], 1268, m), lerp(yh(bar1), yh(bar2), m)], [lerp(X0[2], 1385, m), yh(bar1)]] as const;
  const r = smooth(S.lin('red', 30)), bl = smooth(S.lin('most', 32, 40)), sh = [645, 378], sh2 = [645, 684];
  const sway = (i: number) => 2.2 * Math.sin(S.f / 19 + i * 1.3) * Math.exp(-S.f / 120) + (i === 1 ? -7 * Math.sin(m * Math.PI) : 5 * Math.sin(m * Math.PI) * (i - 1));
  const cnt = S.ease('most', 14, 30), ms = S.ease('ms', 14);
  const sig = MS_SIG.replace(/ \{$/, ''), pref = PREF.replace(/,$/, '');
  return (<>
    <H at="rail" color={C.gold}>A shirt for the winner</H>
    <Svg>
      <ellipse cx={1400} cy={858} rx={430} ry={22} fill="#000" opacity={0.35} />
      {/* the rail */}
      {[rx, 1780].map(x => <g key={x}><rect x={x - 8} y={bar1 - 26} width={16} height={bar2 + 312 - bar1} rx={7} fill={W.steel} /><rect x={x - 8} y={bar1 - 26} width={5} height={bar2 + 312 - bar1} rx={2} fill={W.steelL} /><rect x={x - 62} y={842} width={124} height={16} rx={8} fill={W.steelD} /><circle cx={x - 46} cy={864} r={11} fill="#20262f" /><circle cx={x + 46} cy={864} r={11} fill="#20262f" /></g>)}
      <rect x={rx - 4} y={bar1 - 7} width={778} height={13} rx={6} fill={W.steelL} /><rect x={rx - 4} y={bar2 - 7} width={778} height={13} rx={6} fill={W.steelL} opacity={0.25 + 0.75 * m} />
      {[W.shirtB, W.shirtR, W.shirtB].map((c, i) => <Shirt key={i} x={pos[i][0]} y={pos[i][1]} s={up * S.sp('rail', 6 + i * 6)} c={c} rot={sway(i)} hanger />)}
      {cnt > 0 ? <>{[[bar1, '2', W.shirtB], [bar2, '1', W.shirtR]].map(([y, t, c], i) => <g key={i} opacity={cnt}><rect x={1570} y={(y as number) + 96} width={130} height={100} rx={18} fill={rgba(c as string, 0.18)} stroke={ms && !i ? C.gold : c as string} strokeWidth={i ? 4 : 4 + 3 * ms} /><Tx x={1635} y={(y as number) + 168} s={64} m c={lt(c as string)}>{t}</Tx></g>)}</> : null}
    </Svg>
    <WinCard y={246} n="winner 1" v="Some(Red)" at="fav" gold={S.ease('opt', 14)} />
    <WinCard y={552} n="winner 2" v="None" at="not" gold={S.ease('opt', 14, 14)} />
    <Svg>
      {r > 0 ? <Shirt x={lerp(X0[1], sh[0], r)} y={lerp(yh(bar1), sh[1] + 8, r) + 70 * Math.sin(r * Math.PI)} s={lerp(up, 0.86, r)} c={W.shirtR} rot={-14 * Math.sin(r * Math.PI)} /> : null}
      {bl > 0 ? <Shirt x={lerp(1150, sh2[0], bl)} y={lerp(yh(bar1), sh2[1] + 8, bl)} s={lerp(up, 0.86, bl)} c={W.shirtB} rot={-12 * Math.sin(bl * Math.PI)} /> : null}
    </Svg>
    <In at="opt" x={100} y={888}><Ln x={0} y={0} s={32} t={pref} style={{position: 'relative'}} /></In>
    <In at="ms" x={1010} y={888}><Ln x={0} y={0} s={32} t={sig} style={{position: 'relative'}} /></In>
  </>);
};
const lt = (c: string) => mix(c, '#ffffff', 0.45);

// ------------------------------------------------------------------ S0102 Hand over the code
export const S0102: React.FC = () => {
  const S = useS();
  const s = 50, cw = s * 0.6, x0 = 112, y0 = 326, i0 = GIVE.indexOf('||'), pre = GIVE.slice(0, i0), body = ' self.most_stocked()';
  const open = S.ease('pipes', 14) * (1 - S.ease('zero', 14)), lift = S.ease('code', 16), gap = open * 1.5 * cw, bw = (body.length + 2) * cw + gap;
  const fxW = 22 * cw + 1.5 * cw + 90, side = 24 * lift, fxX = x0 + i0 * cw - 40 + Math.round(side), on = S.on('code'), ew = 9 * lift;
  const clo = (<div style={{fontFamily: mono, fontSize: s, lineHeight: '84px', whiteSpace: 'pre', fontWeight: 600}}><span style={{color: '#fff'}}>|</span><span style={{display: 'inline-block', width: gap, textAlign: 'center', color: C.gold, overflow: 'hidden', verticalAlign: 'top', opacity: open}}>x</span><span style={{color: '#fff'}}>|</span><span>{<Ln x={0} y={0} s={s} t={body} w={600} style={{position: 'static', display: 'inline', lineHeight: '84px'}} />}</span></div>);
  const row = (y: number, at: string, val: string, mid: React.ReactNode, res: string, c: string, rd: number) => S.on(at) ? <>
    <In at={at} x={300} y={y} from="left"><Badge t={val} s={38} /></In>
    <Svg><Arrow x1={300 + val.length * 23 + 70} y1={y + 32} x2={1250} y2={y + 32} at={at} d={8} dur={22} color={c} /></Svg>
    {mid}
    <In at={at} d={rd} x={1290} y={y - 34} from="pop"><svg width={150} height={140} viewBox="-115 -120 230 240"><Shirt x={0} y={0} c={res === 'Red' ? W.shirtR : W.shirtB} /></svg></In>
    <In at={at} d={rd} x={1450} y={y + 4} from="fade"><Lab x={0} y={0} s={36} c={C.text} style={{position: 'relative'}}>{res === 'Red' ? 'the value inside' : 'what the code returns'}</Lab></In>
  </> : null;
  const lab = (c0: number, c1: number, t: string, k: string, col: string, d = 0, sub?: string) => { const sh = c0 >= i0 ? side : 0, a = x0 + c0 * cw + sh, b = x0 + c1 * cw + sh; return <div style={{opacity: S.ease(k, 12, d)}}><Svg><path d={`M${a},${y0 + 136} l0,14 L${b},${y0 + 150} l0,-14`} fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" /></Svg>
    <Lab x={(a + b) / 2 - 200} y={y0 + 158} w={400} center s={34} c={col}>{t}{sub ? <div style={{fontSize: 24, color: C.dim, fontWeight: 600}}>{sub}</div> : null}</Lab></div>; };
  return (<>
    <H at="line" color={C.violet}>Hand over the code</H>
    <In at="line" x={70} y={y0 - 34} w={1780} h={152}><div style={{position: 'absolute', inset: 0, borderRadius: 20, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,.45)'}} /></In>
    <Ln x={x0} y={y0} s={s} t={pre} w={600} o={S.ease('line', 12, 6)} style={{lineHeight: '84px'}} />
    {on ? null : <Ln x={x0 + i0 * cw} y={y0} s={s} t="|| self.most_stocked()" w={600} o={S.ease('line', 12, 6)} style={{lineHeight: '84px'}} />}
    <Ln x={x0 + (GIVE.length - 1) * cw + gap + 2 * side} y={y0} s={s} t=")" w={600} o={S.ease('line', 12, 6)} style={{lineHeight: '84px'}} />
    {S.on('uoe') ? <div style={{position: 'absolute', left: x0 + GIVE.indexOf('unwrap') * cw - 4, top: y0 + 72, width: (14 * cw + 8) * S.ease('uoe', 16), height: 5, borderRadius: 3, background: C.blue}} /> : null}
    {on ? <Fx x={fxX} y={y0 - 50} w={fxW} h={184} effects={[outline({width: Math.max(0, Math.round(ew)), color: C.gold, opacity: lift})]}>
      <div style={{position: 'absolute', left: 28, top: 50 - 14 * lift, width: bw + 24, height: 84, borderRadius: 14, background: mix('#1b1e25', '#322c4c', lift)}} />
      <div style={{position: 'absolute', left: 40, top: 50 - 14 * lift}}>{clo}</div>
    </Fx> : null}
    {row(640, 'some', 'Some(Red)', null, 'Red', C.teal, 24)}
    {row(812, 'none', 'None', S.on('code') ? <In at="code" x={640} y={808} from="down"><div style={{fontFamily: mono, fontSize: 32, fontWeight: 600, background: '#322c4c', border: `4px solid ${C.gold}`, borderRadius: 14, padding: '9px 20px', whiteSpace: 'pre', color: C.text}}>|| …</div></In> : null, 'Blue', C.gold, 84)}
    {open > 0.02 ? <Tag x={x0 + i0 * cw - 10} y={y0 - 74} t="for example" o={open} /> : null}
    {lab(16, 30, 'method', 'name', C.blue)}
    {lab(i0, i0 + 2 + open * 1.5, 'pipes', 'name', C.text, 14)}
    {lab(i0 + 3.4 + open * 1.5, i0 + 22 + open * 1.5, 'body', 'name', C.violet, 28)}
  </>);
};

// ------------------------------------------------------------------ S0103 How many counts? (pause)
const Slate: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-48} y={-36} width={96} height={72} rx={8} fill={W.steelD} /><rect x={-41} y={-29} width={82} height={58} rx={4} fill="#f2efe6" /><Tx x={0} y={-4} s={24} m c="#2a2a30">|| {'{'}</Tx><path d="M-26,8 L24,8 M-26,18 L10,18" stroke="#7a7a80" strokeWidth={3.5} /></g>
);
/** The stern of a boat, at the left of a panel 640 x 350; waterline 250. The rail's end is at x = 372. */
const Stern: React.FC<{f: number; rock?: number}> = ({f, rock = 0}) => <Boat x={-120} y={250} s={1} aft={430} f={f} rock={rock} />;
export const S0103: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0), after = S.on('once');
  const X = 60, Y = 218, s = 26, PX = 1210, PW = 650, PH = 360;
  const pop = S.ease('first', 26), sec = S.f - S.at('second');
  // the second diver: rolls in, then up again with "blue"
  const go = interpolate(sec, [14, 36], [0, 1], CL), up = interpolate(sec, [74, 104], [0, 1], CL), sunk = go > 0 && up < 1;
  const seat = {x: 284, y: 142, s: 0.64, flip: true};
  const dA = {...seat, rot: -90};
  const dB = up > 0 ? {...seat, x: lerp(420, 284, smooth(up)), y: lerp(340, 142, smooth(up)) - 40 * Math.sin(up * Math.PI), rot: lerp(-60, -90, up)} : {...seat, x: lerp(284, 420, smooth(go)), y: 142 - 24 * Math.sin(go * Math.PI) + 200 * Math.pow(go, 1.6), rot: -90 - 150 * go};
  const hold = (d: {x: number; y: number}) => ({hl: [d.x - 58, d.y - 56] as [number, number], hr: [d.x - 54, d.y - 44] as [number, number]});
  const pic = (y: number, children: React.ReactNode) => <Panel x={PX} y={y} w={PW} h={PH} o={S.ease('once', 14)}>{children}</Panel>;
  const val = (x: number, y: number, t: string, o = 1) => <g opacity={o}><Tile x={x} y={y} t={t} w={t.length * 22 + 30} /></g>;
  return (<>
    <div style={{opacity: dim}}><H at="when" color={C.gold}>When does it run?</H></div>
    <RustCard x={X} y={Y} s={s} at="print" d={-14} code={CALLED} hl={[HL(CALLED, 2, 'print', C.gold, 'one', 4), HL(CALLED, 6, 'one', C.teal, 'two'), HL(CALLED, 7, 'two', C.teal, 'q'), HL(CALLED, 6, 'first', C.teal, 'second'), HL(CALLED, 7, 'second', C.gold, 'hand'), {line: 1, at: 'hand', color: C.violet, from: 23, to: 27}]} />
    <Question at="q" y={700} w={1000} x={110}>How many times does it print<br /><span style={{fontFamily: mono, color: R.str}}>counting shirts...</span> ?</Question>
    <Ring x={1500} y={480} />
    {after ? <>
      <TerminalCard x={X} y={690} s={30} w={620} at="once" cmd="" rows={3} lines={CALLED_OUT.split('\n').map((t, i) => ({t, at: i ? 'second' : 'first', d: [20, 46, 108][i], c: i === 1 ? C.gold : undefined}))} />
      <In at="once" x={740} y={742} from="pop"><div style={{fontFamily: FONT, fontSize: 92, fontWeight: 800, color: C.gold, lineHeight: 1}}>once</div></In>
      {S.on('hand') ? <In at="hand" x={740} y={850} w={400} from="up"><Lab x={0} y={0} w={400} s={30} c={C.text} style={{position: 'relative'}}>instructions, for later,<br />or for never</Lab></In> : null}
      <>
        {pic(150, <><Sea y={250} f={S.f} a={4} rays={0.7} /><Diver {...dA} legs={SIT} foot={-90} {...hold(dA)} /><Slate x={dA.x - 84} y={dA.y - 62} rot={-8} /><Stern f={S.f} rock={0.4 * Math.sin(S.f / 22)} /><Surface y={250} f={S.f} a={4} />
          <rect x={412} y={30} width={206} height={60} rx={12} fill="#12202b" stroke={C.teal} strokeWidth={3.5} /><Tx x={515} y={72} s={30} m c={C.teal}>Some( )</Tx>
          {val(lerp(530, 530, pop), lerp(88, 168, pop), '"red"', pop)}
          <Tx x={515} y={330} s={28} c={'#d6f2f3'} o={S.ease('stay', 12)}>never goes in</Tx></>)}
        {pic(566, <><Sea y={250} f={S.f} a={4} rays={0.7} /><g opacity={go > 0 && up < 1 ? 1 : 0}>{sunk ? <Bubbles x={430} y={340} f={sec - 20} n={8} top={254} /> : null}</g>{sunk && go < 1 || up > 0 && up < 1 ? <Diver {...dB} legs={SIT} foot={-90} o={1} /> : null}
          {go === 0 || up >= 1 ? <><Diver {...dA} legs={SIT} foot={-90} {...hold(dA)} />{go === 0 ? <Slate x={dA.x - 84} y={dA.y - 62} rot={-8} /> : <g>{val(dA.x - 88, dA.y - 34, '"blue"')}</g>}</> : null}
          <Stern f={S.f} rock={0.4 * Math.sin(S.f / 20) + (go > 0 ? 1.4 * Math.exp(-Math.max(0, sec - 20) / 22) * Math.sin(sec / 6) : 0)} />
          <Surface y={250} f={S.f} a={4} /><Splash x={430} y={250} p={interpolate(sec, [28, 54], [0, 1], CL)} s={0.8} />
          <rect x={412} y={30} width={206} height={60} rx={12} fill="#12202b" stroke={C.teal} strokeWidth={3.5} /><Tx x={515} y={72} s={30} m c={C.teal}>None</Tx>
          <Tx x={515} y={330} s={28} c="#d6f2f3" o={S.ease('second', 12, 106)}>in, and back</Tx></>)}
      </>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0104 It remembers `self`
const Workshop: React.FC<{x: number; y: number; o?: number; children?: React.ReactNode}> = ({x, y, o = 1, children}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {/* 560 wide, floor at 0, open towards us and on its left */}
    <rect x={0} y={-300} width={560} height={300} fill="#2a2f3a" /><rect x={0} y={-300} width={560} height={300} fill="#000" opacity={0.15} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={i * 66 + 16} x2={i * 66 + 16} y1={-300} y2={0} stroke="#1c212a" strokeWidth={3} />)}
    <rect x={300} y={-232} width={216} height={10} rx={4} fill={W.wood} />{[322, 366, 410, 454, 494].map((q, i) => <g key={q}>{i % 2 ? <><rect x={q - 5} y={-222} width={10} height={42} rx={4} fill={W.steel} /><circle cx={q} cy={-172} r={13} fill="none" stroke={W.steel} strokeWidth={7} /></> : <><rect x={q - 6} y={-222} width={12} height={34} rx={4} fill={W.band} /><rect x={q - 3} y={-190} width={6} height={32} fill={W.steelL} /></>}</g>)}
    <rect x={290} y={-104} width={240} height={17} rx={4} fill={W.woodL} /><rect x={304} y={-88} width={18} height={88} fill={W.wood} /><rect x={498} y={-88} width={18} height={88} fill={W.wood} />
    <path d="M430,-104 l0,-26 l66,0 l0,10 l-40,0 l0,16 Z M486,-140 l12,0 l0,12 l-12,0 Z" fill={W.steelD} /><rect x={340} y={-122} width={56} height={18} rx={3} fill="#6b7686" />
    {children}
    <rect x={-8} y={0} width={580} height={22} rx={5} fill="#5a6472" /><rect x={540} y={-300} width={26} height={300} fill="#6f7a89" /><path d="M-34,-296 L600,-296 L566,-344 L0,-344 Z" fill={W.steelD} /><rect x={-34} y={-300} width={634} height={14} rx={5} fill="#7b8797" />
  </g>
);
export const S0104: React.FC = () => {
  const S = useS();
  const wl = 372, b = {x: 1195, y: wl, s: 0.8, rock: 0.5 * Math.sin(S.f / 25)}, WX = 1260, WY = 968;
  const took = S.ease('took', 18), go = smooth(S.lin('took', 74, 16)), clip = onBoat(b, 334, -172);
  // the diver: at the tray, down, round and into the workshop
  const K: [number, number, number, number][] = [[0, 1250, 560, -14], [0.42, 1180, 620, 44], [0.8, 1240, 824, 8], [1, 1420, 848, -90]];
  let i = 0; while (i < 2 && go > K[i + 1][0]) i++;
  const q = smooth((go - K[i][0]) / (K[i + 1][0] - K[i][0])), P = [1, 2, 3].map(j => lerp(K[i][j], K[i + 1][j], q));
  const stand = go > 0.8 ? smooth((go - 0.8) / 0.2) : 0;
  const d = {x: P[0], y: P[1] + (stand ? 0 : 5 * Math.sin(S.f / 14)), s: lerp(1.05, 0.7, go), rot: P[2]};
  const legs = stand > 0.5 ? STAND : undefined;
  const i0 = GIVE.indexOf('self');
  return (<>
    <Svg><Sea y={wl} f={S.f} bed={964} /><Kelp x={1905} y={990} f={S.f} h={240} /><Kelp x={120} y={1000} f={S.f} h={150} /><Rock x={800} y={990} s={0.6} />
      <Boat {...b} name="giveaway" nameS={42} nameX={60} f={S.f}><Tray x={258} y={DECK} w={200} h={66} label="self" ls={36} s={1.12 + 0.05 * Math.sin(Math.min(1, S.ease('how', 24)) * Math.PI)}><Shirt x={-52} y={-78} s={0.56} /><Shirt x={4} y={-78} s={0.56} c={W.shirtR} /><Shirt x={54} y={-78} s={0.56} /></Tray></Boat>
      <Surface y={wl} f={S.f} />
      {S.on('uoe') ? <g opacity={S.ease('uoe', 14)} transform={`translate(0,${(1 - S.ease('uoe', 20)) * 60})`}><Workshop x={WX} y={WY}>
        {S.on('never') ? <g opacity={S.ease('never', 12)}><path d="M190,-284 l0,18 M128,-234 L190,-266 L252,-234 Z" fill="none" stroke={W.steelL} strokeWidth={5} strokeLinejoin="round" opacity={1 - stand} /><Tx x={190} y={-196} s={24} c={C.dim} o={1 - stand}>no shirts here</Tx></g> : null}
      </Workshop><rect x={WX + 110} y={WY - 338} width={14 * 21 + 36} height={46} rx={7} fill="#f1e8d3" /><Tx x={WX + 110 + (14 * 21 + 36) / 2} y={WY - 303} s={34} m c="#23272f">unwrap_or_else</Tx></g> : null}
      {S.on('how') ? <>
        {took > 0 ? <Hose a={[clip[0], clip[1] + 16]} b={diverPt(d, BACK)} p={took} slack={lerp(40, 130, go)} side={go > 0.5 ? 1 : 1} /> : null}
        {took > 0 ? <Clip x={clip[0]} y={clip[1]} s={1.1 * S.sp('took')} /> : null}
        <g opacity={S.ease('how', 14)}><Diver {...d} kick={stand ? undefined : S.f / 5} legs={legs} foot={stand > 0.5 ? -90 : 0} hr={stand > 0.5 ? [d.x + 78, d.y - 18] : go === 0 ? [clip[0] - 8, 440] : undefined} hl={stand > 0.5 ? [d.x + 88, d.y - 34] : undefined} /></g>
        <Bubbles x={d.x + (stand ? 50 : 150)} y={d.y - (stand ? 120 : 30)} f={S.f} n={6} top={wl + 8} s={0.8} />
      </> : null}
      {S.on('fn') ? <g opacity={S.ease('fn', 12)} transform={`translate(0,${(1 - S.sp('fn')) * -70})`}><Drum x={330} y={960} s={0.62} label="fn" ls={46} /></g> : null}
    </Svg>
    <H at="inside" color={C.blue}>It remembers <span style={{fontFamily: mono, color: C.violet}}>self</span></H>
    <RustCard x={60} y={440} s={25} at="inside" d={4} code={GIVE} hl={[{line: 0, at: 'inside', d: 18, from: i0, to: i0 + 4, color: C.gold}]} />
    {S.on('cap') ? <In at="cap" x={64} y={566}><Lab x={0} y={0} w={800} s={38} c={C.text} style={{position: 'relative'}}><span style={{color: C.blue}}>Capturing:</span> a closure takes hold of<br />what it uses from around it</Lab></In> : null}
    {S.on('fn') ? <Lab x={500} y={846} w={460} s={30} c={C.text} o={S.ease('fn', 12, 8)}>an ordinary function:<br />sealed, no hose</Lab> : null}
  </>);
};
