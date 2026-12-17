// Scenes for section 4 (F23) and the outro (F24)
import React from 'react';
import {C, MONO, FONT, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {D, E8, Lb, Unit, colY, Wires, Shelf, Spine, Tile, txt, lerp, clamp01, smooth} from '../motifs';

// ---------------------------------------------------------------- F23 A made-up task
const AEN = {i: 220, h: 420, o: 620, cy: 420};
const WN = {i: 1110, h: 1310, o: 1510, cy: 420};
const SHELF = {x: 1060, y: 900, w: 760};
const VOL = [{x: 1300, c: '#2a6a74', t: 'the code'}, {x: 1390, c: '#2a6a74', t: 'the word vectors'}];
const Tag: React.FC<{x: number; y: number; fill: number; o?: number}> = ({x, y, fill, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <svg width={220} height={70} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M8,35 L36,8 H212 V62 H36 Z" fill={rgba(C.gold, 0.85 * fill)} stroke={C.gold} strokeWidth={3} strokeDasharray={fill > 0.5 ? undefined : '8 6'} />
    </svg>
    <div style={{position: 'absolute', left: 52, top: 12, opacity: fill, transform: `rotate(-4deg)`, whiteSpace: 'nowrap', ...txt(32, 700, C.bg), fontStyle: 'italic'}}>made up</div>
  </div>
);
export const F23: React.FC = () => {
  const S = useS();
  const slot = S.lin('3.92s', 10), made = S.lin('5.84s', 10);
  const tgtA = S.lin('6.56s', 10), tgtW = S.lin('8.40s', 10);
  const off = S.ease('11.68s', 26);
  const shelve = S.ease('13.28s', 30);
  const shelfIn = S.lin('13.28s', 12);
  const col = (x: number, n: number, cy: number, gap: number) => colY(n, cy, gap).map(y => [x, y] as [number, number]);
  // output layers slide down onto the trolley
  const trolley = {x: 180, y: 860};
  const outShift = (x0: number, y0: number, k: number): [number, number] => [lerp(x0, trolley.x + 120 + k * 220, off), lerp(y0, trolley.y - 70, off)];
  // hidden layers rise and become volumes on the shelf
  const hid = (x0: number, y0: number, w0: number, h0: number, v: number) => {
    const vx = VOL[v].x, vw = 70, vh = 300;
    return {x: lerp(x0, vx, shelve), y: lerp(y0, SHELF.y - vh, shelve), w: lerp(w0, vw, shelve), h: lerp(h0, vh, shelve)};
  };
  const hA = hid(AEN.h - 40, AEN.cy - 70, 80, 140, 0), hW = hid(WN.h - 40, WN.cy - 120, 80, 240, 1);
  const [aox, aoy] = outShift(AEN.o, AEN.cy, 0), [wox, woy] = outShift(WN.o, WN.cy, 1);
  return (
    <>
      <H color={C.cyan}>A made-up task</H>
      <Lb x={AEN.h} y={236} s={28} w={800} c={C.text} center>autoencoder</Lb>
      <Lb x={WN.h} y={236} s={28} w={800} c={C.text} center>word network</Lb>
      <Svg>
        <g opacity={1 - 0.85 * shelve}>
          <Wires a={col(AEN.i, 7, AEN.cy, 36)} b={[[AEN.h, AEN.cy - 30], [AEN.h, AEN.cy + 30]]} c={C.violet} o={0.25} />
          <Wires a={col(WN.i, 9, WN.cy, 30)} b={col(WN.h, 4, WN.cy, 52)} c={C.violet} o={0.25} />
          {col(AEN.i, 7, AEN.cy, 36).map(([x, y], i) => <Unit key={i} x={x} y={y} r={13} c={tgtA > 0 ? C.gold : C.blue} fill={0.2 + 0.5 * tgtA} />)}
          {col(WN.i, 9, WN.cy, 30).map(([x, y], i) => <rect key={i} x={x - 14} y={y - 12} width={28} height={24} rx={4} fill={i === 3 ? C.gold : rgba(C.blue, 0.2)} stroke={i === 3 ? C.gold : C.blue} strokeWidth={1.5} />)}
        </g>
        {/* output layers (they go to the trolley) */}
        <g opacity={1 - 0.3 * off}>
          {off < 0.02 ? <Wires a={[[AEN.h, AEN.cy - 30], [AEN.h, AEN.cy + 30]]} b={col(AEN.o, 7, AEN.cy, 36)} c={C.violet} o={0.25} /> : null}
          {off < 0.02 ? <Wires a={col(WN.h, 4, WN.cy, 52)} b={col(WN.o, 9, WN.cy, 30)} c={C.violet} o={0.25} /> : null}
          {col(aox, 7, aoy, lerp(36, 14, off)).map(([x, y], i) => <Unit key={i} x={x} y={y} r={lerp(13, 7, off)} c={C.violet} />)}
          {col(wox, 9, woy, lerp(30, 12, off)).map(([x, y], i) => <Unit key={i} x={x} y={y} r={lerp(13, 6, off)} c={C.violet} />)}
        </g>
        {/* the returns trolley */}
        {S.on('11.68s') ? (
          <g opacity={S.lin('11.68s', 10)}>
            <rect x={trolley.x} y={trolley.y} width={480} height={26} rx={6} fill={C.slate} />
            <line x1={trolley.x + 480} y1={trolley.y + 13} x2={trolley.x + 540} y2={trolley.y - 70} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
            <circle cx={trolley.x + 60} cy={trolley.y + 56} r={22} fill="none" stroke={C.slate} strokeWidth={6} />
            <circle cx={trolley.x + 420} cy={trolley.y + 56} r={22} fill="none" stroke={C.slate} strokeWidth={6} />
          </g>
        ) : null}
      </Svg>
      {/* the targets */}
      <Lb x={AEN.o + 40} y={AEN.cy - 20} at="6.56s" s={26} w={700} c={C.gold} o={1 - off}>target: its own input</Lb>
      {S.on('8.40s') ? <Tile x={WN.o + 150} y={WN.cy} w="clash" s={28} kind="ctx" lit={tgtW} o={tgtW * (1 - off)} /> : null}
      <Lb x={WN.o + 80} y={WN.cy + 40} at="8.40s" s={24} w={600} c={C.dim} o={1 - off}>a neighbour word</Lb>
      {slot > 0 ? <Tag x={AEN.h - 110} y={620} fill={made} o={slot * (1 - off)} /> : null}
      {slot > 0 ? <Tag x={WN.h - 110} y={620} fill={made} o={slot * (1 - off)} /> : null}
      <Lb x={AEN.h} y={700} at="3.92s" out="11.68s" s={24} w={600} c={C.dim} center>labels?</Lb>
      <Lb x={WN.h} y={700} at="3.92s" out="11.68s" s={24} w={600} c={C.dim} center>labels?</Lb>
      <Lb x={trolley.x + 240} y={trolley.y + 92} at="11.68s" s={28} w={700} c={C.slate} center>not needed</Lb>
      {/* the hidden layers, rising to the shelf */}
      {[hA, hW].map((h, i) => (
        <div key={i} style={{position: 'absolute', left: h.x, top: h.y, width: h.w, height: h.h, borderRadius: lerp(16, 6, shelve), background: shelve > 0 ? `linear-gradient(90deg, #1f4d55, ${VOL[i].c} 40%, #1f4d55)` : rgba(C.cyan, 0.2), border: `3px solid ${C.cyan}`, boxSizing: 'border-box', boxShadow: shelve > 0 ? '0 10px 24px rgba(0,0,0,0.5)' : undefined}}>
          {shelve > 0.8 ? <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%) rotate(-90deg)', whiteSpace: 'nowrap', opacity: S.lin('13.28s', 10, 24), ...txt(26, 800, '#dff7fa')}}>{VOL[i].t}</div> : null}
          {shelve < 0.3 ? <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', alignItems: 'center', opacity: 1 - shelve * 3}}>{Array.from({length: i ? 4 : 2}, (_, k) => <div key={k} style={{width: 34, height: 34, borderRadius: i ? 17 : 6, background: rgba(C.cyan, 0.5), border: `2px solid ${C.cyan}`}} />)}</div> : null}
        </div>
      ))}
      {shelfIn > 0 ? <Shelf x={SHELF.x} y={SHELF.y} w={SHELF.w} o={shelfIn} /> : null}
      {shelfIn > 0 ? <Spine x={1160} y={SHELF.y} w={110} h={350} c="#3d3353" t="What the Middle Learns" s={28} o={shelfIn} /> : null}
      <Lb x={SHELF.x + SHELF.w / 2} y={SHELF.y + 50} at="16.88s" s={30} w={700} c={C.cyan} center>the representation is what we keep</Lb>
      <Illus x={1580} y={196} t="illustration" at="3.92s" />
    </>
  );
};

// ---------------------------------------------------------------- F24 What the middle learns
const SH = {x: 220, y: 940, w: 1480};
const CARDS = [
  {x: 110, at: '3.84s', c: '#7a5a1f', t: 'size and time: choose on validation', spine: 780},
  {x: 690, at: '10.04s', c: '#245e68', t: 'a learned space where the task gets easy', spine: 880},
  {x: 1270, at: '16.96s', c: '#2a4c86', t: 'learned without labels', spine: 980},
];
const CW = 540, CHH = 300, CY = 130;
const Thumb: React.FC<{k: number}> = ({k}) => {
  if (k === 0) {
    const ep: number[] = E8.ep;
    const X = (e: number) => 30 + (e / 20000) * 480, Y = (v: number) => 260 - ((Math.log10(v) + 2.301) / 3) * 230;
    return (
      <svg width={CW} height={CHH}>
        <path d={ep.map((e, i) => `${i ? 'L' : 'M'}${X(e).toFixed(1)},${Y(E8.tr[i]).toFixed(1)}`).join(' ')} fill="none" stroke={C.blue} strokeWidth={3.5} />
        <path d={ep.map((e, i) => `${i ? 'L' : 'M'}${X(e).toFixed(1)},${Y(E8.va[i]).toFixed(1)}`).join(' ')} fill="none" stroke={C.gold} strokeWidth={3.5} />
        <circle cx={X(600)} cy={Y(0.208)} r={9} fill={C.green} stroke={C.bg} strokeWidth={2} />
      </svg>
    );
  }
  if (k === 1) {
    const s = (a: number, b: number) => [150 + a * 240, 250 - b * 200];
    const [ax, ay] = s(0, 0), [bx, by] = s(1, 0), [cx, cy] = s(0, 1);
    return (
      <svg width={CW} height={CHH}>
        <rect x={120} y={20} width={300} height={260} rx={10} fill="none" stroke={rgba(C.cyan, 0.5)} strokeWidth={2} />
        <line x1={s(-0.1, 0.6)[0]} y1={s(-0.1, 0.6)[1]} x2={s(0.6, -0.1)[0]} y2={s(0.6, -0.1)[1]} stroke={C.violet} strokeWidth={4} />
        <circle cx={ax} cy={ay} r={20} fill={C.bg} stroke={C.green} strokeWidth={4} /><circle cx={ax} cy={ay} r={12} fill="none" stroke={C.green} strokeWidth={3} />
        <circle cx={bx} cy={by} r={13} fill={C.green} /><circle cx={cx} cy={cy} r={13} fill={C.green} />
      </svg>
    );
  }
  const W = D.w2v;
  return (
    <svg width={CW} height={CHH}>
      {W.P.map((p: number[], i: number) => <circle key={i} cx={270 + p[0] * 150} cy={150 - p[1] * 160} r={10} fill={i % 2 ? C.gold : C.blue} />)}
      <rect x={20} y={40} width={140} height={220} rx={50} fill="none" stroke={C.blue} strokeWidth={2.5} strokeDasharray="9 7" />
      <rect x={380} y={40} width={140} height={220} rx={50} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="9 7" />
    </svg>
  );
};
export const F24: React.FC = () => {
  const S = useS();
  const back = S.ease('21.20s', 20);
  const fwd = S.ease('21.20s', 26, 6);
  const title = S.ease('22.72s', 22);
  return (
    <>
      <Shelf x={SH.x} y={SH.y} w={SH.w} o={1 - 0.6 * title} />
      {/* the title spine and the two volumes */}
      <Spine x={lerp(300, 905, fwd)} y={lerp(SH.y, SH.y - 120 * fwd, fwd)} w={110} h={400} c="#3d3353" t="What the Middle Learns" s={30} o={1 - title} style={{zIndex: 2}} />
      <Spine x={430} y={SH.y} w={70} h={330} c="#2a6a74" t="the code" s={26} tc="#dff7fa" o={1 - 0.6 * title} />
      <Spine x={510} y={SH.y} w={70} h={330} c="#2a6a74" t="the word vectors" s={26} tc="#dff7fa" o={1 - 0.6 * title} />
      {CARDS.map((c, i) => {
        const open = S.ease(c.at, 22);
        const pulled = S.on(c.at) ? Math.sin(Math.PI * clamp01(S.lin(c.at, 10))) : 0;
        const shut = back;
        const p = open * (1 - shut);
        const sx = c.spine + 40, sy = SH.y - 150;
        return (
          <React.Fragment key={i}>
            <Spine x={c.spine} y={SH.y - pulled * 30} w={80} h={300} c={c.c} t={['size and time', 'hidden space', 'no labels'][i]} s={28} tc="#f1ead8" o={1 - 0.6 * title} />
            {open > 0 && p > 0.01 ? (
              <div style={{position: 'absolute', left: lerp(sx, c.x, p), top: lerp(sy, CY, p), width: CW, height: CHH + 90, transformOrigin: '0 0', transform: `scale(${lerp(0.1, 1, p)})`, opacity: Math.min(1, p * 1.5), zIndex: 3}}>
                <div style={{position: 'absolute', inset: 0, height: CHH, borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${c.c}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', overflow: 'hidden'}}><Thumb k={i} /></div>
                <div style={{position: 'absolute', left: 0, top: CHH + 16, width: CW, textAlign: 'center', ...txt(30, 700, C.text)}}>{c.t}</div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
          <div style={{...txt(104, 800, C.text)}}>What the Middle Learns</div>
          <div style={{...txt(52, 700, C.gold), marginTop: 18}}>a representation</div>
        </div>
      ) : null}
    </>
  );
};
