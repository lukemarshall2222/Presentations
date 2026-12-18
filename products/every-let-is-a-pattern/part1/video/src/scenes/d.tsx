// "Where patterns go": while let, for loops, parameters.
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, H, useS, rgba} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Template, Tile, tplGeom, sockAt, seat, Part, PLATE_H, TAG_H} from '../template';
import {lerp, cl01, smooth, path, mono, L, Ln, Ground, Above, LEATHER} from '../world';
import {WHILE_LET, WHILE_LET_OUT, RECV_ERR, FOR_ENUM, FOR_ENUM_OUT, FN_FOO, PRINT_COORD, PRINT_COORD_CALL, PRINT_COORD_OUT, CLOSURE, CLOSURE_OUT} from '../code';

const chip = (c: string): React.CSSProperties => ({background: rgba(C.bg, 0.82), padding: '2px 12px', borderRadius: 8, border: `1.5px solid ${rgba(c, 0.5)}`});

// ------------------------------------------------------------------ S0206 while let
const OKV: Part[] = ['Ok(', {name: 'value'}, ')'];
const GX = 880, GY = 196, GW = 970, GH = 720, PY = 556, P0 = 990, P1 = 1450;
export const S0206: React.FC = () => {
  const S = useS();
  const g = rustGeom(130, 200, 26);
  // the keeper holds the template Ok(value) at the far end of the pitch
  const ps = 0.6, gp = tplGeom(OKV), PLX = 1490, PLY = PY - PLATE_H * ps / 2;
  const [vx, vy] = sockAt(gp, PLX, PLY, ps, 0);
  // three balls, bowled on "one", "Ok" and "body"; each lands in the socket as a tile, and is printed
  const starts = [S.at('one', 4), S.at('ok', -8), S.at('body', 4)];
  const FL = 30;
  const balls = starts.map((a, i) => {
    const t = cl01((S.f - a) / FL);
    const hop = t < 0.6 ? Math.sin(Math.PI * t / 0.6) : 0.3 * Math.sin(Math.PI * (t - 0.6) / 0.4);
    return {i, a, t, on: S.f >= a && S.f < a + FL, x: lerp(P0 + 10, vx, t), y: lerp(PY, vy, t) - 30 * hop, r: (17 + 7 * hop) * (t > 0.85 ? 1 - (t - 0.85) * 3 : 1), land: a + FL};
  });
  const shown = (b: typeof balls[0]) => S.f >= b.land && S.f < b.land + 30;
  const rainT = Math.max(0, (S.f - S.at('dropped')) / 30) * 0.85;
  const rainIn = S.ease('dropped', 30);
  const covers = S.ease('dropped', 50, 20);
  const walk = S.ease('dropped', 60, 4);
  // Err(RecvError): a flat card that slides along the covers to the gloves, won't fit, and drops aside
  const e0 = S.at('err', 6);
  const ex = path(S.f, [[e0, P0 + 20], [e0 + 30, PLX - 150], [e0 + 40, PLX - 140]]);
  const etilt = smooth((S.f - e0 - 36) / 14), efall = Math.pow(cl01((S.f - e0 - 46) / 18), 2);
  const loopShut = S.ease('ends', 16);
  const bowlArm = balls.reduce((a, b) => Math.max(a, S.f >= b.a - 10 && S.f < b.a + 4 ? Math.sin(Math.PI * (S.f - b.a + 10) / 14) : 0), 0);
  const ground = (
    <div style={{position: 'absolute', left: -GX, top: -GY, width: 1920, height: 1080}}>
      <Ground x={GX} y={GY} w={GW} h={GH} py={PY} p0={P0} p1={P1} covers={covers} wet={rainIn} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {/* the bowler (tx), who walks off when the thread finishes, and the keeper (rx) */}
        <Above x={lerp(948, 930, walk)} y={lerp(PY, PY + 290, walk)} facing={lerp(0, 100, walk)} cap="#7a1f1f" arm={bowlArm} o={1 - cl01(walk * 1.6 - 0.6)} />
        <Above x={1732} y={PY} facing={180} cap="#1f4f8a" />
        {/* the keeper's gloves on the plate's ends */}
        {[PLX + 4, PLX + gp.w * ps - 4].map((cx, k) => <ellipse key={k} cx={cx} cy={PY} rx={15} ry={22} fill="#efe8d8" stroke="#8f846e" strokeWidth={2.5} />)}
      </svg>
      <Template parts={OKV} x={PLX} y={PLY} s={ps} lit={{0: balls.some(shown) ? 1 : 0}} glow={{0: S.on('ok') ? S.ease('ok', 8) * (1 - S.lin('ok', 12, 30)) : 0}} />
      {balls.map(b => {
        if (!shown(b)) return null;
        const t = seat(S.f, b.land, [vx, vy - 8], [vx, vy], 6, ps);
        return <Tile key={b.i} x={t.x} y={t.y} lift={t.lift} sx={t.sx} sy={t.sy} v={String(b.i + 1)} s={ps} o={1 - cl01((S.f - b.land - 22) / 8)} />;
      })}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {balls.map(b => b.on ? <g key={b.i}>
          <ellipse cx={b.x + 8} cy={lerp(PY, vy, b.t) + 10} rx={15} ry={6} fill="#000" opacity={0.3} />
          <circle cx={b.x} cy={b.y} r={b.r} fill={LEATHER} stroke="#5a0d0b" strokeWidth={2} />
          <ellipse cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.35} rx={b.r * 0.35} ry={b.r * 0.22} fill="#fff" opacity={0.25} />
          <path d={`M${b.x - b.r * 0.15},${b.y - b.r} q${b.r * 0.45},${b.r} 0,${b.r * 2}`} stroke="#f1e6d0" strokeWidth={2} fill="none" strokeDasharray="2 3" />
        </g> : null)}
      </svg>
    </div>
  );
  return (<>
    <H at="loop">while let</H>
    <RustCard code={WHILE_LET} x={130} y={200} s={26} at="loop" hl={[{line: 7, at: 'again', color: C.violet, from: 0, to: 33}, {line: 8, at: 'body', color: C.gold, out: 'dropped', from: 4, to: 23}]} />
    {/* the loop as a returning arrow in the margin; a bar shuts it when the loop ends */}
    {S.on('again') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('again', 12)}}>
      <path d={`M${124},${g.lineY(9)} H${100} V${g.lineY(7)} H${118}`} fill="none" stroke={loopShut > 0.5 ? C.slate : C.violet} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${128},${g.lineY(7)} l-12,-8 v16 Z`} fill={loopShut > 0.5 ? C.slate : C.violet} />
      {loopShut > 0 ? <path d={`M${88},${g.lineY(8)} H${112}`} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={loopShut} /> : null}
    </svg> : null}
    {S.on('ends') ? <Lab x={g.colX(3)} y={g.lineTop(9) + 4} s={26} c={C.slate} o={loopShut}>the loop ends</Lab> : null}
    <TerminalCard x={130} y={700} s={28} w={420} at="one" lines={L(WHILE_LET_OUT).map((t, i) => ({t, at: balls[i].land + 4}))} />
    {/* the ground; rain falls on it once the sender is gone */}
    {S.on('loop') ? <div style={{position: 'absolute', inset: 0, opacity: S.ease('loop', 16, 6)}}>
      <Fx x={GX} y={GY} w={GW} h={GH} style={{clipPath: 'inset(0 round 180px)'}} effects={S.on('dropped') ? [rainFall({time: Math.min(10, rainT), drops: 2600, size: 1.8, speed: 2600, wind: 140, opacity: 0.85 * rainIn, color: '#a9c3e6', appearance: 'soft-solid', seed: 7})] : []}>{ground}</Fx>
    </div> : null}
    {/* labels */}
    {S.on('one') ? <Lab x={928} y={PY - 104} s={28} mono c={C.text} o={S.ease('one', 10) * (1 - walk)} style={chip(C.text)}>tx</Lab> : null}
    {S.on('other') ? <Lab x={1712} y={PY - 104} s={28} mono c={C.text} o={S.ease('other', 10)} style={chip(C.text)}>rx</Lab> : null}
    {S.on('chan') ? <Lab x={P0 + 120} w={P1 - P0 - 240} center y={PY - 112} s={26} c={C.text} o={S.ease('chan', 12) * (1 - S.lin('dropped', 10))} style={chip(C.dim)}>the channel</Lab> : null}
    {S.on('sender') && !S.on('dropped', 10) ? <Lab x={1040} y={PY + 110} s={26} c={C.gold} o={S.ease('sender', 12) * (1 - S.lin('dropped', 10))} style={chip(C.gold)}>a sender exists</Lab> : null}
    {S.on('dropped', 20) ? <Lab x={1040} y={PY + 110} s={26} c={C.red} o={S.lin('dropped', 12, 20)} style={chip(C.red)}>sender dropped</Lab> : null}
    {/* Err(RecvError): a flat card, not a ball */}
    {S.on('err', 6) ? <div style={{position: 'absolute', left: ex - 130, top: PY - 28 + efall * 200, width: 260, height: 56, borderRadius: 10, background: '#2a1f24', border: `3px solid ${C.red}`, transform: `rotate(${etilt * 14 + efall * 26}deg)`, opacity: 1 - efall,
      lineHeight: '50px', textAlign: 'center', fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.red, boxShadow: '0 10px 20px rgba(0,0,0,0.5)'}}>{RECV_ERR}</div> : null}
    {S.on('err', 6) ? <Illus x={GX + 40} y={GY + GH + 14} t="for example: what recv returns" o={S.lin('err', 10, 6)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0207 for loops
const IV: Part[] = ['(', {name: 'index'}, ', ', {name: 'value'}, ')'];
const ITEMS = ["'a'", "'b'", "'c'"];
export const S0207: React.FC = () => {
  const S = useS();
  const ts = 1, gp = tplGeom(IV), PLX = 1110, PLY = 520;
  const RX = 1260, RY = 330, DX = 210, TS = 0.9;
  const [ix, iy] = sockAt(gp, PLX, PLY, ts, 0), [vx, vy] = sockAt(gp, PLX, PLY, ts, 1);
  // enumerate stamps 0, 1, 2 onto the items, making pairs
  const e0 = S.at('enum', 4);
  const hit = (i: number) => e0 + 8 + i * 12;
  const stamped = (i: number) => S.f >= hit(i);
  const stampX = path(S.f, [[e0 - 4, RX - 230], [e0 + 4, RX - 50], [e0 + 16, RX - 50 + DX], [e0 + 28, RX - 50 + 2 * DX], [e0 + 46, RX + 2 * DX + 150]]);
  const press = Math.max(...[0, 1, 2].map(i => { const t = S.f - (hit(i) - 4); return t > 0 && t < 8 ? Math.sin(Math.PI * t / 8) : 0; }));
  const stampO = S.on('enum', -4) ? 1 - S.lin('enum', 10, 52) : 0;
  // pairs come one at a time: fly over, crack open, seat; the second and third go faster
  const sp = S.at('splits'), pb = S.at('pb');
  const plan = [{a: sp, fly: 22, crack: 8, seat: 14, gone: pb - 10}, {a: pb, fly: 14, crack: 5, seat: 10, gone: pb + 36}, {a: pb + 40, fly: 14, crack: 5, seat: 10, gone: 99999}];
  const seatedAt = (p: typeof plan[0]) => p.a + p.fly + p.crack + p.seat;
  const printAt = [pb - 40, seatedAt(plan[1]) + 2, seatedAt(plan[2]) + 2];
  const pcx = (i: number) => RX + i * DX - 7;
  return (<>
    <H at="after">for loops</H>
    <RustCard code={FOR_ENUM} x={110} y={200} s={32} at="after" hl={[{line: 2, at: 'after', color: C.gold, from: 4, to: 18}]} />
    {S.on('plain') && !S.on('apart', 12) ? <>
      <Ln x={1150} y={214} t="for item in v.iter() {" s={30} bg o={S.ease('plain', 10) * (1 - S.lin('apart', 10))} />
      <Illus x={1150} y={282} t="for example" o={S.lin('plain', 10) * (1 - S.lin('apart', 10))} />
    </> : null}
    {/* v: three items, which become pairs */}
    {S.on('apart') ? <Lab x={RX - 190} y={RY - 22} s={32} mono c={C.dim} o={S.ease('apart', 10) * (1 - S.lin(plan[2].a, 10))}>v</Lab> : null}
    {S.on('apart') ? ITEMS.map((v, i) => {
      if (S.f >= plan[i].a) return null;
      const x = RX + i * DX, o = S.ease('apart', 10, i * 4);
      const sh = S.ease('enum', 10, hit(i) - S.at('enum'));
      const caseO = S.lin('pair', 10, i * 3);
      return <React.Fragment key={i}>
        {caseO > 0 ? <div style={{position: 'absolute', left: pcx(i) - 98, top: RY - 46, width: 196, height: 92, borderRadius: 22, border: `3px solid ${rgba(C.text, 0.55)}`, background: rgba('#ffffff', 0.05), opacity: caseO}} /> : null}
        {stamped(i) ? <Tile x={pcx(i) - 43} y={RY - 18 * (1 - sh)} v={String(i)} s={TS} lift={1 - sh} o={sh} /> : null}
        <Tile x={lerp(x, pcx(i) + 43, sh)} y={RY} v={v} s={TS} o={o} />
      </React.Fragment>;
    }) : null}
    {S.on('pair') ? <Lab x={RX - 100} w={2 * DX + 200} center y={RY + 70} s={28} mono c={C.text} o={S.ease('pair', 10) * (1 - S.lin('splits', 10))}>(index, item)</Lab> : null}
    {stampO > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: stampO}}>
      <g transform={`translate(${stampX},${RY - 112 + 40 * press})`}>
        <rect x={-11} y={-64} width={22} height={46} rx={9} fill="#6b4a2e" />
        <circle cx={0} cy={-70} r={15} fill="#8a6344" />
        <rect x={-36} y={-22} width={72} height={30} rx={6} fill="#2c313c" stroke="#5b6372" strokeWidth={2} />
        <rect x={-32} y={6} width={64} height={8} rx={3} fill={C.gold} />
      </g>
    </svg> : null}
    {/* the plate */}
    {S.on('pattern') ? <Template parts={IV} x={PLX} y={PLY} s={ts} o={S.ease('pattern', 12)} lit={Object.fromEntries([0, 1].map(k => [k, plan.some(p => S.f >= seatedAt(p) && S.f < p.gone) ? 1 : 0]))} /> : null}
    {plan.map((p, i) => {
      if (S.f < p.a || S.f >= p.gone + 8) return null;
      const t = cl01((S.f - p.a) / p.fly);
      const mx = (ix + vx) / 2, my = PLY - 50;
      const cx = lerp(pcx(i), mx, smooth(t)), cy = lerp(RY, my, smooth(t)) - Math.sin(Math.PI * t) * 50;
      const crack = cl01((S.f - p.a - p.fly) / p.crack);
      const s0 = p.a + p.fly + p.crack;
      const ti = seat(S.f, s0, [cx - 43 - 24 * crack, cy], [ix, iy], p.seat, ts);
      const tv = seat(S.f, s0, [cx + 43 + 24 * crack, cy], [vx, vy], p.seat, ts);
      const up = S.f >= p.gone ? (S.f - p.gone) * 7 : 0, o = 1 - cl01((S.f - p.gone) / 8);
      return <React.Fragment key={i}>
        {crack < 1 ? <>
          <div style={{position: 'absolute', left: cx - 98 - 30 * crack, top: cy - 46, width: 98, height: 92, borderRadius: '22px 0 0 22px', border: `3px solid ${rgba(C.text, 0.55)}`, borderRight: 'none', opacity: 1 - crack, transform: `rotate(${-20 * crack}deg)`}} />
          <div style={{position: 'absolute', left: cx + 30 * crack, top: cy - 46, width: 98, height: 92, borderRadius: '0 22px 22px 0', border: `3px solid ${rgba(C.text, 0.55)}`, borderLeft: 'none', opacity: 1 - crack, transform: `rotate(${20 * crack}deg)`}} />
        </> : null}
        <Tile x={ti.x} y={ti.y - up} v={String(i)} s={TS} lift={ti.lift} sx={ti.sx} sy={ti.sy} o={o} />
        <Tile x={tv.x} y={tv.y - up} v={ITEMS[i]} s={TS} lift={tv.lift} sx={tv.sx} sy={tv.sy} o={o} />
      </React.Fragment>;
    })}
    {S.on('first') ? <Lab x={PLX + 30} y={PLY + PLATE_H + TAG_H + 36} s={32} mono c={C.gold} o={S.ease('first', 10) * (1 - S.lin('pb', 8, -10))} style={{whiteSpace: 'pre'}}>{"index = 0\nvalue = 'a'"}</Lab> : null}
    <TerminalCard x={110} y={560} s={30} w={600} at="splits" lines={L(FOR_ENUM_OUT).map((t, i) => ({t, at: printAt[i]}))} />
  </>);
};

// ------------------------------------------------------------------ S0208 Function parameters
const REF: Part[] = ['&(', {name: 'x'}, ', ', {name: 'y'}, ')'];
export const S0208: React.FC = () => {
  const S = useS();
  const fs = 1.05, gp = tplGeom(REF), FX = 1330, FY = 300;
  const [xx, xy] = sockAt(gp, FX, FY, fs, 0), [yx, yy] = sockAt(gp, FX, FY, fs, 1);
  const frameW = gp.w * fs + 60, frameH = (PLATE_H + TAG_H + 14) * fs + 40;
  // closures: the frame shrinks into the bars of |&(x, y)|
  const cg = rustGeom(110, 720, 26);
  const shrink = S.ease('clos', 26, 6);
  const tgt = {x: cg.colX(39) - 4, y: cg.lineTop(1) - 1, w: 9 * cg.cw + 8, h: cg.lh + 2};
  const fx = lerp(FX - 30, tgt.x, shrink), fy = lerp(FY - 20, tgt.y, shrink), fw = lerp(frameW, tgt.w, shrink), fh = lerp(frameH, tgt.h, shrink);
  // &(3, 5): a pair in a thin shell, which is peeled off at the frame
  // it slides out of &point to wait beside the call, then flies to hang over the sockets
  const pa = S.at('pass', 4), xi = S.at('xis');
  const pg = rustGeom(110, 540, 30);
  const out = smooth((S.f - pa) / 12), fly = smooth((S.f - xi + 30) / 22);
  const waitX = 900, waitY = pg.lineY(1) + 8, homeX = (xx + yx) / 2, homeY = xy - 34;
  const pcx = fly > 0 ? lerp(waitX, homeX, fly) : lerp(pg.colX(21), waitX, out), pcy = fly > 0 ? lerp(waitY, homeY, fly) : waitY;
  const pscale = lerp(0.6, 1, out);
  const half = (yx - xx) / 2;
  const peel = S.ease('xis', 16);
  const t3 = seat(S.f, xi + 10, [pcx - half, pcy], [xx, xy], 14, fs), t5 = seat(S.f, xi + 14, [pcx + half, pcy], [yx, yy], 14, fs);
  const plateO = S.ease('amp', 12) * (1 - S.lin('clos', 10));
  const flash = S.on('too') ? Math.sin(Math.PI * cl01((S.f - S.at('too')) / 16)) : 0;
  return (<>
    <H at="params">Function parameters</H>
    <RustCard code={FN_FOO} x={110} y={200} s={36} at="params" hl={[{line: 0, at: 'foo', color: C.gold, from: 7, to: 8}]} />
    {S.on('foo', 12) ? <Lab x={560} y={226} s={30} c={C.gold} o={S.ease('foo', 10, 12)}>← the x is a pattern</Lab> : null}
    <RustCard code={PRINT_COORD} x={110} y={340} s={30} at="pc" hl={[{line: 0, at: 'amp', color: C.teal, from: 21, to: 28}]} />
    <RustCard code={PRINT_COORD_CALL} x={110} y={540} s={30} at="pass" hl={[{line: 1, at: 'pass', d: 4, color: C.gold, from: 18, to: 24}]} />
    <RustCard code={CLOSURE} x={110} y={720} s={26} at="clos" />
    {/* the parameter as a frame the value passes through: the outer frame is the &, the sockets the x and y */}
    {S.on('amp') ? <>
      <div style={{position: 'absolute', left: fx, top: fy, width: fw, height: fh, borderRadius: lerp(28, 8, shrink), border: `${lerp(8, 3, shrink)}px solid ${C.teal}`, background: rgba(C.teal, 0.06 * (1 - shrink)),
        boxShadow: `0 16px 40px rgba(0,0,0,${0.45 * (1 - shrink)}), 0 0 ${24 * flash}px ${rgba(C.teal, 0.9 * flash)}`, opacity: S.ease('amp', 12)}} />
      {shrink < 0.5 ? <Lab x={FX - 30} y={FY - 20 + frameH + 10} s={26} c={C.teal} o={S.ease('amp', 12) * (1 - shrink * 2)}>the outer frame matches the &amp;</Lab> : null}
      <Template parts={REF} x={FX} y={FY} s={fs} o={plateO} lit={{0: t3.done * (1 - S.lin('clos', 10)), 1: t5.done * (1 - S.lin('clos', 10))}} />
    </> : null}
    {S.on('pass', 4) && !S.on('clos', 10) ? <div style={{position: 'absolute', inset: 0, opacity: (1 - S.lin('clos', 10)) * S.lin('pass', 6, 4), transform: `scale(${pscale})`, transformOrigin: `${pcx}px ${pcy}px`}}>
      {peel < 1 ? <>
        <div style={{position: 'absolute', left: pcx - half - 92 - 50 * peel, top: pcy - 50, width: half + 92, height: 100, borderRadius: '30px 0 0 30px', border: `3px solid ${rgba(C.text, 0.75)}`, borderRight: 'none', background: rgba('#ffffff', 0.07),
          transform: `rotate(${-28 * peel}deg)`, transformOrigin: '100% 0', opacity: 1 - peel}} />
        <div style={{position: 'absolute', left: pcx + 50 * peel, top: pcy - 50, width: half + 66, height: 100, borderRadius: '0 30px 30px 0', border: `3px solid ${rgba(C.text, 0.75)}`, borderLeft: 'none', background: rgba('#ffffff', 0.07),
          transform: `rotate(${28 * peel}deg)`, transformOrigin: '0 0', opacity: 1 - peel}} />
        <div style={{position: 'absolute', left: pcx - half - 80 - 50 * peel, top: pcy - 22, fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.teal, opacity: 1 - peel}}>&amp;</div>
      </> : null}
      <Tile x={t3.x} y={t3.y} v="3" s={fs} lift={t3.lift} sx={t3.sx} sy={t3.sy} />
      <Tile x={t5.x} y={t5.y} v="5" s={fs} lift={t5.lift} sx={t5.sx} sy={t5.sy} />
    </div> : null}
    <TerminalCard x={1290} y={630} s={26} w={540} at="loc" d={-24} lines={[{t: PRINT_COORD_OUT, at: 'loc', d: 4}]} />
    {/* closures */}
    {S.on('clos') ? <Illus x={110} y={720 + 44 + 3 * 39 + 12} t="for example" o={S.lin('clos', 10)} /> : null}
    <TerminalCard x={1290} y={810} s={26} w={540} at="clos" d={20} lines={[{t: CLOSURE_OUT, at: 'clos', d: 64}]} />
  </>);
};
