// "Cold open", "Pointers" and "Box".
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, Val} from '../motifs';
import {Slot, Block, Line, slotDot, port, OWN, REF} from '../memory';
import {Room, Lamp, Duck, Hand, WRing, Cord, WBox, AddressLabel, WoodBlock, Tray, Pin, Plaque, Tx, ded, lerp, smooth, cl, wob, mono, dk, lt, OAK, OAK_D, OAK_L, PAPER, INK, CREAM, BRASS, BRASS_D, BENCH, SHELF, STORE, T1} from '../world';
import {LIST_DIRECT, E0072_LINE, LET_REF, BOX5, OUT_BOX5, OUT_MOVE, OUT_TRAIT} from '../code';

// ------------------------------------------------------------------ S0001 A list that can't be built
export const S0001: React.FC = () => {
  const S = useS();
  const CX = 1180, CY = 96, s = 34, g = rustGeom(CX, CY, s);
  const t1 = smooth(S.lin('num', 44, -8)), x1 = lerp(-330, 500, t1), op = smooth(S.lin('another', 16, 2));
  const A = S.at('another');
  // the second duck: carried in, offered twice, put down
  const key = (ks: [number, number][]) => interpolate(S.f, ks.map(k => k[0]), ks.map(k => k[1]), CL);
  const x2 = key([[A + 10, 2200], [A + 52, 1130], [A + 72, 800], [A + 80, 822], [A + 92, 794], [A + 100, 822], [A + 130, 1090], [A + 150, 1120]]);
  const y2 = key([[A + 10, 640], [A + 52, 690], [A + 72, 752], [A + 80, 748], [A + 92, 754], [A + 100, 746], [A + 130, 752], [A + 150, 806]]);
  const held = 1 - smooth(S.lin('another', 16, 152)), lamp = S.ease(0, 24);
  return (<>
    <Room light={0.5 + 0.8 * lamp} lx={560} ly={180} tools={[[0, 110, 250], [4, 190, 250], [1, 830, 250], [2, 920, 250]]} bench={BENCH} />
    <Svg><Lamp x={520} y={190} on={lamp} /></Svg>
    <RustCard x={CX} y={CY} s={s} at={0} code={LIST_DIRECT} border="#b98a5a" hl={[
      {line: 2, at: 'empty', out: 'num', from: 4, to: 7}, {line: 1, at: 'num', out: 'wont', from: 9, to: 12}, {line: 1, at: 'another', out: 'wont', from: 14, to: 18}, {line: 1, at: 'fix', from: 14, to: 18, color: C.green}]} />
    <Svg>
      <Pin x={CX + 22} y={CY + 24} /><Pin x={CX + 462} y={CY + 24} />
      <Duck x={x1} y={806} s={1.25} n="1" roll={x1 - 500} hatch open={op} />
      {S.f > A + 8 ? <>
        <Duck x={x2} y={y2} s={1.25} hatch tilt={held > 0.5 ? -3 * smooth((A + 130 - S.f) / 40) : 0} />
        {held > 0 ? <Hand x={x2 + 34 + (1 - held) * 700} y={y2 - 188 - (1 - held) * 60} rot={-6} s={0.9} /> : null}
      </> : null}
    </Svg>
    <CompilerMessage x={930} y={372} s={25} at="inf" d={-14} text={E0072_LINE} />
    {S.on('fix') ? <div style={{position: 'absolute', left: 1400, top: 560, opacity: S.ease('fix', 12), transform: `translateY(${(1 - S.sp('fix')) * 20}px)`, display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
      <span style={{width: 120, height: 48, border: `3px dashed ${C.green}`, borderRadius: 10}} />one short word</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const rows = ['More Than', 'an Address'];
  let k = 0;
  return (<>
    <Room light={1.1} lx={960} ly={420} bench={1200} />
    <Svg>
      <path d="M420,-20 L420,190 M1500,-20 L1500,190" stroke="#0e0b0a" strokeWidth={14} /><path d="M420,-20 L420,190 M1500,-20 L1500,190" stroke="#8b929e" strokeWidth={8} strokeDasharray="22 10" />
      <WoodBlock x={210} y={190} w={1490} h={690} d={34} c="#8a5a30" />
      <rect x={236} y={216} width={1438} height={638} fill="none" stroke={dk('#8a5a30', 0.35)} strokeWidth={6} rx={8} />
      {[[262, 242], [1648, 242], [262, 828], [1648, 828]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={10} fill={BRASS_D} />)}
    </Svg>
    {rows.map((r, j) => (
      <div key={j} style={{position: 'absolute', left: 210, width: 1490, top: 232 + j * 232, textAlign: 'center', fontFamily: FONT, fontSize: 232, fontWeight: 800, letterSpacing: 2, lineHeight: '232px', whiteSpace: 'pre'}}>
        {r.split('').map((ch, i) => {
          if (ch === ' ') return <span key={i}> </span>;
          const t = S.f - 2 - (k++) * 3.1, fall = cl(t / 9), b = t > 9 ? Math.abs(Math.sin((t - 9) / 10 * Math.PI)) * 34 * Math.exp(-(t - 9) / 7) : 0;
          const yy = (1 - fall * fall) * -760 - b;
          return <span key={i} style={{position: 'relative', display: 'inline-block'}}>
            <span style={{color: '#3d2612', textShadow: '0 -3px 0 #2a180a, 0 3px 0 #a87544'}}>{ch}</span>
            {t > 0 ? <span style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${yy}px) rotate(${(1 - fall) * (i % 2 ? 14 : -14)}deg)`, color: ['#f1c65a', '#f3e3bd'][j], textShadow: `0 2px 0 ${dk(['#f1c65a', '#f3e3bd'][j], 0.3)}, 0 6px 0 ${dk(['#f1c65a', '#f3e3bd'][j], 0.5)}, 0 ${10 - yy * 0.02}px 12px rgba(0,0,0,.5)`}}>{ch}</span> : null}
          </span>;
        })}
      </div>))}
    <div style={{position: 'absolute', left: 210, width: 1490, top: 736, textAlign: 'center', fontFamily: FONT, fontSize: 56, fontWeight: 600, color: '#f4efe2', clipPath: `inset(-20px ${100 - 100 * S.lin('sub', 54)}% -20px 0)`, textShadow: '0 0 6px rgba(255,255,255,.35)'}}>boxes, and pointers you can see through</div>
  </>);
};

// ------------------------------------------------------------------ S0101 An address and nothing else
export const S0101: React.FC = () => {
  const S = useS();
  const y = {x: 330, y: 610, w: 250, h: 170}, x = {x: 1270, y: 610, w: 250, h: 170};
  const yd = slotDot(y), xd = slotDot(x), put = smooth(S.lin('holds', 22, -10)), run = S.ease('holds', 34, 12), tug = S.f - S.at('points', 2), thin = smooth(S.lin('nothing', 26, 4));
  const pull = tug >= 0 && tug < 60 ? Math.sin(cl(tug / 12) * Math.PI) : 0, rock = wob(tug - 8, 13, 13) * (tug >= 8 ? 1 : 0);
  const rx = lerp(-60, yd[0], put) - 34 * pull, ry = lerp(470, yd[1], put), hand = smooth(S.lin('holds', 18, 14)), sag = lerp(64, 4, Math.max(pull, smooth(S.lin('points', 10)), thin));
  const end: [number, number] = [lerp(rx, x.x + 60, run), lerp(ry, xd[1], run)];
  const grab = S.ease('points', 8, -10) * (1 - S.ease('points', 12, 20));
  return (<>
    <Room lx={920} tools={[[0, 150, 290], [2, 1640, 280], [1, 1740, 280]]} />
    <H>An address, and nothing else</H>
    <RustCard x={770} y={290} s={40} at="ref" code={ded(LET_REF)} type="ref" typeDur={16} hl={[{line: 0, at: 'ref', d: 14, from: 8, to: 9, color: C.blue}]} />
    <Svg>
      <Tray {...x} o={S.ease(0, 14, 4)} /><Tx x={xd[0]} y={x.y - 30} s={54} m o={S.ease(0, 14, 4)}>x</Tx><Slot {...x} s={54} lit={S.ease('place', 10) * (1 - S.lin('ref', 12))} p={S.sp(0, 4)} />
      <g transform={`rotate(${rock * 13},${xd[0]},${xd[1] + 62})`} opacity={S.ease(0, 14, 12)}><Tx x={xd[0]} y={xd[1] + 46} s={126} c={C.gold} m w={800}>5</Tx></g>
      <Tray {...y} o={S.ease(0, 14, 10)} /><Tx x={yd[0]} y={y.y - 30} s={54} m o={S.ease(0, 14, 10)}>y</Tx><Slot {...y} s={54} p={S.sp(0, 10)} ptr={thin > 0.6} />
      {run > 0 && thin < 1 ? <Cord a={[rx + 28, ry]} b={end} sag={sag * Math.sin(Math.min(1, run) * Math.PI / 2)} o={1 - thin} w={7} /> : null}
      <g opacity={(1 - thin) * (S.on('holds', -10) ? 1 : 0)}><WRing x={rx} y={ry} r={34} w={15} /></g>
      {S.on('holds', -10) && hand < 1 ? <Hand x={rx - 22 - hand * 700} y={ry - 18 - hand * 120} rot={-20} flip s={0.85} /> : null}
      {grab > 0 ? <Hand x={rx - 36} y={ry + 4 - (1 - grab) * 160} rot={-20} flip s={0.8} o={Math.min(1, grab * 2)} /> : null}
      <Line from={yd} to={port(x, 'l')} kind="ref" o={thin} />
    </Svg>
    <In at="borrows" x={620} y={560} w={600} style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.blue}}>borrows</span></In>
    <In at="nothing" d={18} x={560} y={732} w={720} style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>thin line, open dot: a reference</span></In>
  </>);
};

// ------------------------------------------------------------------ S0102 A struct around an address
export const S0102: React.FC = () => {
  const S = useS();
  const BX = 230, BY = 712, k = 1.32, lx = 65, ly = 112, tip = smooth(S.lin('struct', 30)), face = S.ease('struct', 18, 26), sides = smooth(S.lin('struct', 34, 42));
  const cx = BX + k * (lx + 115), cy = BY + k * (-250 + ly + 52 + (lx + 115) * T1), FW = 460, FH = 320;
  const v = {x: 1330, y: 640, w: 190, h: 140}, from: [number, number] = [BX + k * 445, BY - 30], drop = S.sp(0, 4);
  const done = tip >= 1 && S.f > S.at('struct', 30), fit: [number, number] = [S.sp('deref'), S.sp('drop')].map((p, i) => S.on(i ? 'drop' : 'deref') ? p : 0) as any;
  const note = (at: string, y0: number, a: string, b: string) => (
    <In at={at} d={8} x={1040} y={y0} w={800}><div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}><span style={{fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.teal, width: 130}}>{a}</span>{b}</div></In>);
  return (<>
    <Room lx={700} tools={[[3, 1760, 300]]} />
    <H color={C.teal}>A struct around an address</H>
    <Svg>
      <Tray {...v} o={S.ease('smart', 14, 8)} /><Slot {...v} val="5" s={66} p={S.sp('smart', 8)} />
      {face > 0 ? <WBox x={BX} y={BY} s={k} sides={sides} front={face} fit={fit} label={done ? <g transform={`translate(${lx},${ly})`}><AddressLabel /></g> : null} /> : null}
      <Line from={[lerp(cx + 150, from[0], Math.max(0, sides)), lerp(cy, from[1], sides)]} to={port(v, 'l')} kind="ref" kind2="own" k={smooth(S.lin('owns', 20))} b={S.ease('smart', 24, 22)} />
    </Svg>
    {done ? null : <Fx x={Math.round(cx - FW / 2)} y={Math.round(cy - FH / 2 + (1 - drop) * 30)} w={FW} h={FH} effects={tip > 0 ? [skew({x: 0, y: -10 * tip})] : []}>
      <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(${FW / 2 + (cx - FW / 2 - Math.round(cx - FW / 2))},${FH / 2}) scale(${k}) translate(-115,-52)`}><AddressLabel /></g></svg></Fx>}
    <Lab x={930} y={588} w={360} center s={34} c={REF} o={S.ease('borrows', 12) * (1 - S.lin('owns', 8))}>only borrows</Lab>
    <Lab x={930} y={588} w={360} center s={34} c={OWN} o={S.ease('owns', 12, 4)}>usually owns</Lab>
    {note('deref', 300, 'Deref', 'use it like a reference')}{note('drop', 366, 'Drop', 'what happens when it goes away')}
  </>);
};

// ------------------------------------------------------------------ S0201 One value on the heap
export const S0201: React.FC = () => {
  const S = useS();
  const X = 100, Y = 232, s = 30, g = rustGeom(X, Y, s);
  const open = smooth(S.lin('simple', 44, 6)), b = {x: 560, y: 672, w: 190, h: 112}, B = {x: 1400, y: 524, w: 170, h: 112, cells: [{t: '5'}]};
  const fly = smooth(S.lin('puts', 30)), fx = lerp(g.colX(21.5), B.x + B.w / 2, fly), fy = lerp(g.lineY(1), B.y + B.h / 2, fly) - Math.sin(fly * Math.PI) * 90;
  const reel = smooth(S.lin('clean', 26)), wipe = S.ease('clean', 16, 24);
  return (<>
    <Room store={open} labels={S.ease('simple', 16, 40)} lx={560} />
    <H color={C.teal}>The simplest one is the box</H>
    <RustCard x={X} y={Y} s={s} at={0} code={BOX5} hl={[{line: 1, at: 'simple', d: 30, from: 12, to: 23, out: 'stays'}, {line: 2, at: 'print', from: 4, to: 24, out: 'end'}, {line: 3, at: 'end', from: 0, to: 1}]} />
    <TerminalCard x={640} y={Y} s={26} at="print" d={-34} w={320} lines={[{t: OUT_BOX5, at: 'print', d: 6, c: C.text}]} cmdAt={S.at('print', -30)} />
    <Svg>
      <Tray {...b} /><Slot {...b} name="b" s={46} ptr={wipe < 0.5} nameColor={wipe > 0.5 ? C.dim : C.text} lit={S.ease('stays', 10) * (1 - S.lin('print', 12))} litColor={OWN} />
      {fly >= 1 ? <Block {...B} s={54} ghost={wipe} /> : null}
      {S.on('puts') && fly < 1 ? <g transform={`translate(${fx},${fy})`}><rect x={-lerp(16, 85, fly)} y={-lerp(22, 56, fly)} width={2 * lerp(16, 85, fly)} height={2 * lerp(22, 56, fly)} rx={14} fill="#2b3240" stroke="#7b88a3" strokeWidth={3} opacity={fly} /><Tx x={0} y={lerp(11, 19, fly)} s={lerp(30, 54, fly)} c={C.gold} m>5</Tx></g> : null}
      <Line from={slotDot(b)} to={port(B, 'l')} b={S.ease('stays', 26, -2)} a={reel} />
      {reel > 0 && reel < 1 ? <WRing x={lerp(slotDot(b)[0], B.x, reel)} y={lerp(slotDot(b)[1], B.y + 56, reel)} r={16} w={8} c={OWN} /> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0202 When to use one
const SB = 690; // the long shelf's board
export const S0202: React.FC = () => {
  const S = useS();
  const pan = smooth(S.lin('three', 36, -14)), home = smooth(S.lin('better', 34, 22)), b = {x: 560, y: 672, w: 190, h: 112};
  const px = [80, 670, 1260], W = 560, on = [S.ease('size', 12), S.ease('lot', 12), S.ease('what', 12)];
  const open = S.lin('size', 130, 6) * 13, seg = 118;
  const val = [lerp(1485, b.x + 95, home), lerp(580, b.y + 56, home) - Math.sin(home * Math.PI) * 110];
  const toys: [string, number][] = [['5', 0], ['five', 1], ['5.5', 2]];
  return (<>
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${-pan * 1980}px)`}}>
      {pan < 1 ? <><Room store={1} labels={1} lx={560} /><Svg>
        <Tray {...b} /><Slot {...b} s={46} />
        <g transform={`translate(${val[0]},${val[1]})`}><rect x={-60} y={-46} width={120} height={92} rx={12} fill="#2b3240" stroke="#7b88a3" strokeWidth={3} opacity={1 - home} /><Tx x={0} y={20} s={56} c={C.gold} m>5</Tx></g>
        {home < 1 || S.f < S.at('better', 70) ? <Hand x={val[0] + 40} y={val[1] - 30 - S.ease('better', 16, 56) * 500} rot={-58} s={0.85} /> : null}
      </Svg></> : null}
    </div>
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - pan) * 1980}px)`}}>
      <svg style={{position: 'absolute', left: -60, top: -60}} width={2040} height={1200} viewBox="-60 -60 2040 1200">
        <rect x={-60} y={-60} width={2040} height={1200} fill="#1a2231" />
        {Array.from({length: 13}, (_, i) => <rect key={i} x={-60 + i * 160} y={-60} width={157} height={1200} fill={i % 2 ? '#1e2737' : '#1c2433'} />)}
        <rect x={-60} y={226} width={2040} height={14} fill="#6f4f33" />
        {px.map((x, i) => <rect key={i} x={x - 15} y={240} width={W} height={SB - 240} fill="#ffdfa0" opacity={0.1 * on[i]} />)}
        {[65, 640, 1230, 1835].map((x, i) => <rect key={x} x={x - 10} y={240} width={20} height={640} fill="#5d4128" />)}
        <rect x={-60} y={SB} width={2040} height={14} fill="#b98a5a" /><rect x={-60} y={SB + 14} width={2040} height={30} fill="#85603c" /><rect x={-60} y={SB + 44} width={2040} height={26} fill="#000" opacity={0.3} />
        <Plaque x={1740} y={160} t="heap" />
        {/* 1: a folding rule that goes on past the end of its place */}
        {on[0] > 0 ? <g>
          {(() => { let x = 560, y = SB - 22; const out: React.ReactNode[] = [];
            const n = Math.floor(open), part = open - n;
            for (let i = 0; i <= Math.min(12, n); i++) {
              const a = i < n ? 180 + (i % 2 ? 24 : -24) + 22 : 180 + ((i % 2 ? 24 : -24) + 22) * part + (1 - part) * 176;
              const ex = x + seg * Math.cos(a * Math.PI / 180), ey = y + seg * Math.sin(a * Math.PI / 180);
              out.push(<g key={i} transform={`translate(${x},${y}) rotate(${a})`}><rect x={-10} y={-15} width={seg + 20} height={30} rx={14} fill={i % 2 ? '#e3b552' : '#f0c766'} stroke="#8f6a22" strokeWidth={2.5} />{Array.from({length: 11}, (_, q) => <path key={q} d={`M${6 + q * (seg - 12) / 10},-15 v${q % 5 ? 9 : 16}`} stroke="#5f4414" strokeWidth={2.5} />)}<circle r={6} fill="#8f6a22" /></g>);
              x = ex; y = ey;
            }
            return out; })()}
        </g> : null}
        {/* 2: a stack of planks */}
        {Array.from({length: 13}, (_, i) => { const t = S.sp('lot', i * 3, {damping: 17}), q = S.on('lot', i * 3); const x = 735 + 26 * rnd('pl' + i), w = 400 + 24 * rnd('pw' + i), y = SB - 32 * (i + 1); return q ? <g key={i} transform={`translate(0,${(1 - t) * -260})`} opacity={cl(t * 2)}><rect x={x} y={y} width={w} height={30} rx={3} fill={['#b47d48', '#a26e3c', '#c08a54'][i % 3]} /><rect x={x} y={y} width={w} height={5} rx={2} fill="#fff" opacity={0.18} /><rect x={x} y={y + 25} width={w} height={5} fill="#000" opacity={0.22} /><ellipse cx={x + w - 12} cy={y + 15} rx={7} ry={10} fill="#8a5a2c" /></g> : null; })}
        {/* 3: three unlike toys, one tag */}
        {toys.map(([t, i]) => { const p = S.on('what', i * 7) ? S.sp('what', i * 7) : 0, x = 1345 + i * 190, tg = S.on('can', i * 5) ? S.sp('can', i * 5) : 0; return p > 0 ? <g key={t} transform={`translate(${x},${SB + (1 - p) * -120})`} opacity={cl(p * 2)}>
          {i === 0 ? <WoodBlock x={-62} y={-124} w={112} h={124} d={18} c="#b5503f"><Tx x={56} y={86} s={74} c={CREAM} m>5</Tx></WoodBlock> : null}
          {i === 1 ? <g><rect x={-7} y={-60} width={14} height={60} fill={OAK_D} /><rect x={-48} y={-12} width={96} height={12} rx={5} fill={OAK_D} /><path d="M-88,-190 h150 l26,46 l-26,46 h-150 Z" fill="#4f8f7f" /><path d="M-88,-190 h150 l5,9 h-155 Z" fill="#fff" opacity={0.25} /><Tx x={-10} y={-130} s={46} c={CREAM} m>five</Tx></g> : null}
          {i === 2 ? <g><circle cx={0} cy={-76} r={76} fill="#4a76b8" /><path d="M-60,-112 A76,76 0 0 1 10,-151" stroke="#9fc0ee" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-70,-48 A76,76 0 0 0 70,-48 Z" fill="#000" opacity={0.2} /><Tx x={0} y={-60} s={50} c={CREAM} m>5.5</Tx></g> : null}
          {tg > 0 ? <g transform={`translate(0,${[-196, -262, -220][i]}) rotate(${(1 - tg) * 40})`}><path d={`M0,-26 V${240 - SB + [196, 262, 220][i]}`} stroke={PAPER} strokeWidth={2.5} opacity={0.6} /><rect x={-72} y={-26} width={144} height={50} rx={8} fill={PAPER} /><Tx x={0} y={9} s={28} c="#1f6f63" m>Display</Tx></g> : null}
        </g> : null; })}
      </svg>
      <H color={C.teal}>Three usual reasons</H>
      {['size not known', 'a lot of data', 'any type that can do this'].map((t, i) => <Lab key={t} x={px[i]} y={776} w={530} center s={36} c={C.text} o={on[i]}>{t}</Lab>)}
      {S.on('can') ? <div style={{opacity: S.ease('can', 12)}}>
        <div style={{position: 'absolute', left: 1250, top: 826, width: 570, textAlign: 'center', fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.teal}}>Vec&lt;Box&lt;dyn Display&gt;&gt;</div>
        <div style={{position: 'absolute', left: 1330, top: 872, width: 410, boxSizing: 'border-box', background: '#101216', border: `2px solid ${rgba(C.slate, 0.4)}`, borderRadius: 12, padding: '8px 150px', whiteSpace: 'pre', lineHeight: '34px', fontFamily: mono, fontSize: 27, color: '#e6e2d8'}}>{OUT_TRAIT}</div>
        <Illus x={1066} y={900} t="for example" /></div> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0203 Moving a lot of data
export const S0203: React.FC = () => {
  const S = useS();
  const drag = smooth(S.lin('move', 150, 4)), up = smooth(S.lin('box', 30, -4)), hop = smooth(S.lin('moving', 30));
  const BW = 300, BH = 280, bx0 = 150, bx1 = 1120, bx = lerp(lerp(bx0, bx1, drag), 1330, up), k = lerp(1, 0.86, up), by = lerp(BENCH + 8 - BH, SHELF - BH * 0.86, up);
  const jit = drag > 0 && drag < 1 ? Math.sin(S.f * 1.3) * 1.6 : 0, sh = (1 - up) * S.ease(0, 20, 6);
  const a = {x: 330, y: 678, w: 170, h: 106}, b = {x: 670, y: 678, w: 170, h: 106}, st = up, BB = {x: 1330, y: SHELF - BH * 0.86, w: BW * 0.86, h: BH * 0.86};
  const da = slotDot(a), db = slotDot(b), end: [number, number] = [lerp(da[0], db[0], hop), da[1] - Math.sin(hop * Math.PI) * 150];
  const O = OUT_MOVE.split('\n'), n = Math.round(100000 * drag);
  return (<>
    <Room store={smooth(S.lin('box', 26, -14))} labels={S.ease('box', 16, 14)} lx={120} ly={420} light={1.1} />
    <H color={C.teal}>Moving a lot of data</H>
    {up < 1 ? <Svg>
      {[bx0, bx1].map((x, i) => <g key={x} opacity={1 - up}><rect x={x - 14} y={BENCH + 2} width={BW + 60} height={26} rx={6} fill="#5b3a1e" /><rect x={x} y={BENCH + 8 - BH} width={BW} height={BH} fill="none" stroke={CREAM} strokeWidth={3} strokeDasharray="12 10" opacity={i ? 0.5 * (1 - drag) : 0.5 * smooth(drag * 4)} /></g>)}
    </Svg> : null}
    {sh > 0.02 ? <Fx w={1920} h={1080} effects={[longShadows({length: lerp(1250, 360, drag) * sh, angle: lerp(3, 14, drag), color: '#050302', opacity: 0.55 * sh})]}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><rect x={bx} y={by + jit} width={BW * k + 18} height={BH * k} fill={OAK} /></svg></Fx> : null}
    <Svg>
      <g transform={`translate(${bx},${by + jit}) scale(${k})`}><WoodBlock x={0} y={0} w={BW} h={BH} d={44}><Tx x={BW / 2} y={BH / 2 + 22} s={62} c="#2b190c" m w={800}>100000</Tx></WoodBlock></g>
      {drag > 0 && drag < 1 ? <Hand x={bx + BW + 26} y={by + 150} rot={-8} s={1} /> : null}
      {st > 0 ? <g opacity={st}><Tray {...a} /><Tray {...b} /><Slot {...a} ptr={hop <= 0} /><Slot {...b} ptr={hop >= 1} />
        <Line from={end} to={port(BB, 'l', 0.6)} b={S.ease('box', 20, 16)} />
        {S.on('moving', -14) && S.f < S.at('moving', 46) ? <Hand x={end[0] - 6} y={end[1] - 14 - (1 - S.ease('moving', 12, -14)) * 200 - S.ease('moving', 14, 32) * 300} rot={-40} s={0.8} /> : null}
      </g> : null}
      {S.on('stays') ? <rect x={BB.x - 12} y={BB.y - 44} width={BB.w + 66} height={BB.h + 56} rx={14} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.ease('stays', 10)} /> : null}
    </Svg>
    <TerminalCard x={100} y={226} s={24} at="hundred" d={-30} lines={[{t: O[0], at: 'hundred', d: 12}, {t: O[1], at: 'eight', c: C.text}, {t: O[2], at: 'stays', c: C.text}]} cmdAt={S.at('hundred', -24)} rows={4} />
    <Illus x={606} y={426} t="for example" o={S.ease('hundred', 12)} />
    {drag > 0 && up <= 0 ? <Lab x={bx1 - 80} y={BENCH + 38} w={BW + 160} center s={30} c={C.text} mono>{n} bytes</Lab> : null}
    {S.on('eight') ? <Lab x={b.x - 60} y={b.y - 66} w={b.w + 120} center s={34} c={C.teal} mono o={S.ease('eight', 10)}>8 bytes</Lab> : null}
  </>);
};
