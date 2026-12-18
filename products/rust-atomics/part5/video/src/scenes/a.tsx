// S0 cold open
import React, {useMemo} from 'react';
import {C, FONT, MONO, HAND, rgba, useS, P, Park, Sv, Tx, Wall, wallG, LampPost, PinAt, Hand, PaperNote, mix, seg, ease, cl01, HandLabel} from '../world';
import {Illus} from '../series';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Matter, bakeMatter, snapAt} from '../lib3d';
import * as code from '../code';

const {Bodies, Body, Composite} = Matter;
const SW = 150, SH = 44, GROUND = 790, OY = -70;
const fixed = (x: number, y: number, w: number, h: number, o: any = {}) => Bodies.rectangle(x, y, w, h, {isStatic: true, friction: 0.3, ...o});
/** Three hiding places, each baked on its own: 0 brick gap (keeps both), 1 bench leg (spits the second back out), 2 bird box (one slip only). */
const bakeCol = (kind: number, cx: number) => bakeMatter(150, (e) => {
  e.gravity.y = 1.4;
  const s1 = Bodies.rectangle(cx, 330 + OY, SW, SH, {restitution: 0.1, friction: 0.5}), s2 = Bodies.rectangle(cx + (kind === 2 ? 46 : 6), 330 + OY, SW, SH, {restitution: kind === 2 ? 0.45 : 0.1, friction: kind === 2 ? 0.02 : 0.5});
  if (kind === 1) Body.setInertia(s2, Infinity);
  const parts = [fixed(960, GROUND + 30, 2400, 60)];
  if (kind === 0) parts.push(fixed(cx - 95, 680 + OY, 20, 200), fixed(cx + 95, 680 + OY, 20, 200), fixed(cx, 770 + OY, 210, 20));
  if (kind === 1) parts.push(fixed(cx - 95, 700 + OY, 20, 220), fixed(cx + 95, 700 + OY, 20, 220), fixed(cx, 800 + OY, 210, 20), fixed(cx - 172, 623 + OY, 156, 46), fixed(cx + 172, 623 + OY, 156, 46));
  if (kind === 2) parts.push(fixed(cx - 160, 600 + OY, 160 - 2, 20, {friction: 0.02}), fixed(cx + 160, 600 + OY, 160 - 2, 20, {friction: 0.02}), fixed(cx, 645 + OY, 200, 20), fixed(cx - 84, 625 + OY, 10, 44), fixed(cx + 84, 625 + OY, 10, 44));
  Composite.add(e.world, [s1, ...parts]);
  let added = false;
  return {track: [s1, s2], each: (k) => {
    if (k === 22 && !added) { Composite.add(e.world, s2); added = true; if (kind === 2) Body.setVelocity(s2, {x: 2.5, y: 0}); }
    if (k < 22) Body.setPosition(s2, {x: cx + (kind === 2 ? 46 : 6), y: 330 + OY});
    if (kind === 2 && k === 21) Body.setStatic(s1, true);
    if (kind === 1 && k === 70) Body.setVelocity(s2, {x: -5.2, y: -22});
  }};
}, 6);
const COLS = [300, 900, 1520];

export const S0001: React.FC = () => {
  const S = useS();
  const B = useMemo(() => COLS.map((cx, i) => bakeCol(i, cx)), []);
  const cues = ['first', 'second2', 'third'];
  const codes = [code.COL1, code.COL2S, code.COL3S];
  const oy = OY;
  return <>
    <Park ground={GROUND} dusk={1.1} />
    {COLS.map((cx, i) => { const w = i === 0 ? 520 : 360; return <RustCard key={i} code={codes[i]} x={cx - w / 2} y={128} w={w} s={28} at={cues[i]} d={-14} border={[C.red, C.gold, C.green][i]} />; })}
    <Illus x={100} y={972} t="message shortened" at="first" d={-14} />
    <Sv>
      {/* 1: a wall with a gap behind a loose brick, opened at the top */}
      <g>
        <Wall x={COLS[0] - 224} y={580 + oy} cols={4} rows={6} lc={9} lr={9} id="w0" noLoose />
        <rect x={COLS[0] - 85} y={548 + oy} width={170} height={212} fill="#120d0a" />
        <rect x={COLS[0] - 85} y={548 + oy} width={170} height={212} fill="url(#w0hol)" opacity={0.6} />
        {/* a faint crack in the mortar beside the gap */}
        <path d={`M${COLS[0] + 92},${600 + oy} l26,22 l-8,24 l30,30 l-6,26 M${COLS[0] - 92},${640 + oy} l-30,18 l6,26 l-26,20`} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - S.ease('anything', 24))} stroke="#2d2620" strokeWidth={4} fill="none" />
      </g>
      {/* 2: a stone bench whose middle pedestal is hollow */}
      <g>
        <rect x={COLS[1] - 250} y={600 + oy} width={500} height={46} rx={8} fill="#8e8a82" /><rect x={COLS[1] - 250} y={600 + oy} width={500} height={10} rx={5} fill="#b2ada3" />
        <rect x={COLS[1] - 110} y={646 + oy} width={220} height={GROUND - 646 - oy} fill="#76726a" /><rect x={COLS[1] - 110} y={646 + oy} width={18} height={GROUND - 646 - oy} fill="#8e8a82" />
        <rect x={COLS[1] - 85} y={600 + oy} width={170} height={210} fill="#141110" />
      </g>
      {/* 3: a bird box on a post with a one-slip slot in its flat roof */}
      <g>
        <rect x={COLS[2] - 12} y={640 + oy} width={24} height={GROUND - 640 - oy} fill={P.woodLo} />
        <rect x={COLS[2] - 120} y={610 + oy} width={240} height={150} rx={6} fill={P.wood} /><circle cx={COLS[2]} cy={690 + oy} r={26} fill="#1a120c" />
        <rect x={COLS[2] - 240} y={590 + oy} width={480} height={22} rx={4} fill={P.woodHi} />
        <rect x={COLS[2] - 79} y={590 + oy} width={158} height={46} fill="#1a120c" />
      </g>
      {B.map((bake, i) => {
        if (!S.on(cues[i], -14)) return null;
        const k = S.f - S.at(cues[i]);
        const sn = snapAt(bake, k);
        return sn.map((b, j) => {
          if (j === 1 && k < 22) return null;
          const ejected = i === 1 && j === 1 && k > 70;
          return <g key={`${i}${j}`} transform={`translate(${b.x},${b.y}) rotate(${(b.a * 180) / Math.PI})`}>
            <rect x={-SW / 2} y={-SH / 2} width={SW} height={SH} rx={4} fill={P.paper} stroke={P.paperLo} strokeWidth={2} />
            <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill="#3a2c1c">send(…)</text>
            {ejected ? <rect x={-SW / 2 - 6} y={-5} width={(SW + 12) * seg(k, 84, 96)} height={10} fill={C.red} opacity={0.85} /> : null}
          </g>;
        });
      })}
      {/* fates */}
      <g opacity={S.lin('anything', 12)}>
        <text x={COLS[0]} y={500 + oy} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill={rgba('#c4cad6', 0.6)}>?</text>
        <Tx x={COLS[0]} y={870} s={40} w={800} c={C.red}>undefined behaviour</Tx>
      </g>
    </Sv>
    <TerminalCard x={COLS[1] - 310} y={796} s={28} at="second2" d={58} cmd="" title="output" lines={[{t: code.PANIC_SEND, c: C.red}]} />
    <CompilerMessage text={code.E0382_1} x={1170} y={934} s={26} at="third" d={52} />
  </>;
};

// S0002: the drop is loaded. Wall drawn at 1.7x; lamp post at the right.
const K = 1.7, WX = 120, WY = 430;
export const S0002: React.FC = () => {
  const S = useS();
  const lit = S.lin(0, 24, 4);
  const g = wallG(WX / K, WY / K, 5, 8, 3, 2);
  const out = 1 - S.ease('see', 18);            // brick starts out, goes back on "see"
  const noteIn = S.ease('one', 26);              // the note slides into the hollow
  const pin = S.ease('check', 14);
  const hx = g.hx * K, hy = g.hy * K, hw = g.hw * K, hh = g.hh * K;
  const handGo = seg(S.f, S.at('one') - 6, S.at('see') + 10);
  const handX = mix(hx + hw + 640, hx + hw * 0.7, ease(seg(handGo, 0, 0.55))) + ease(seg(handGo, 0.7, 1)) * 700;
  const lampX = 1700;
  const stripW = 860 * ease(S.lin('see', 18, 10));
  return <>
    <Park ground={930} dusk={1.25} lamps={[lampX]} />
    <Sv>
      <g transform={`scale(${K})`}>
        <Wall x={g.x} y={g.y} cols={5} rows={8} lc={3} lr={2} out={out} id="w2" inside={<PaperNote x={g.hx + g.hw / 2 + (1 - noteIn) * 260} y={g.hy + g.hh / 2} w={g.hw * 0.9} h={g.hh * 0.62} />} />
      </g>
      {/* the note's edge, left in the mortar line, carries the title */}
      {stripW > 0 ? <g>
        <rect x={hx - 120} y={hy + hh + 6} width={stripW} height={150} rx={4} fill={P.paper} />
        <rect x={hx - 120} y={hy + hh + 6} width={stripW} height={14} fill={P.paperLo} opacity={0.6} />
        <clipPath id="ttlclip"><rect x={hx - 120} y={hy + hh} width={stripW} height={170} /></clipPath>
        <text clipPath="url(#ttlclip)" x={hx - 70} y={hy + hh + 122} fontFamily={FONT} fontWeight={800} fontSize={110} fill="#2a2016">Send It Once</text>
      </g> : null}
      <LampPost x={lampX} y={930} h={660} lit={lit} pin={pin} pinHover={S.lin('see', 10, 14)} pinY={330} id="lp2" />
      {/* the pin's paper flag */}
      {pin > 0.9 ? <g opacity={S.lin('check', 10, 12)}>
        <path d={`M${lampX + 30},${600} L${lampX - 10},${540}`} stroke={P.steel} strokeWidth={4} />
        <rect x={lampX - 370} y={474} width={360} height={66} rx={6} fill={P.paper} />
        <text x={lampX - 190} y={517} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill="#2a2016">building channels in Rust</text>
      </g> : null}
      {handGo > 0 && handGo < 1 ? <Hand x={handX} y={hy + hh / 2} ang={180} kind="glove" s={1.3} /> : null}
    </Sv>
    <Illus x={1660} y={1000 - 40} t="illustration" />
  </>;
};
