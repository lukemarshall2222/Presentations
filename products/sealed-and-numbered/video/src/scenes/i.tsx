// The shipyard (S1001 and S1002).
import React from 'react';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS} from '../kit';
import {Illus} from '../fx';
import {V, n} from '../values';
import {Defs, Sky, Water, Ship, Tug, Lamp, Blocks, Crane, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Pane} from '../motifs';
import {Pulses} from './a';

/** A hull seen bow-on, on its slipway; origin at the keel. fit 0..1 raises its deckhouse and mast. */
const HullFront: React.FC<{x: number; y: number; s?: number; fit?: number; o?: number}> = ({x, y, s = 1, fit = 1, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    {fit > 0 ? <g>
      <rect x={-28} y={-84 - 56 * smooth(fit)} width={56} height={56 * smooth(fit)} rx={3} fill="url(#wHouse)" stroke="#0b1118" strokeWidth={2.5} />
      {fit > 0.6 ? <line x1={0} y1={-140} x2={0} y2={-140 - 60 * clamp01((fit - 0.6) / 0.4)} stroke="#9fb0bf" strokeWidth={4} /> : null}
      {fit > 0.4 ? [-16, 4].map(wx => <rect key={wx} x={wx} y={-122} width={12} height={10} rx={2} fill={C.lamp} opacity={0.7 * clamp01((fit - 0.4) / 0.3)} />) : null}
    </g> : null}
    <path d="M -62 -84 L 62 -84 Q 58 -34 0 0 Q -58 -34 -62 -84 Z" fill="url(#wHull)" stroke="#0b1118" strokeWidth={3} strokeLinejoin="round" />
    <path d="M -62 -84 L 62 -84" stroke={C.brass} strokeWidth={3} />
    <path d="M -50 -40 Q 0 -22 50 -40" fill="none" stroke="#7a3340" strokeWidth={5} opacity={0.7} />
  </g>
);

// ================================================================ S1001 The slipway
const SLIP = (i: number) => 330 + i * 150;
const KEEL = 612, WL = 866;
const ClockFace: React.FC<{x: number; y: number; r: number; h: number; dim?: boolean}> = ({x, y, r, h, dim}) => {
  const a = (h % 12) / 12 * 2 * Math.PI;
  return <g opacity={dim ? 0.75 : 1}>
    <circle cx={x} cy={y} r={r + 6} fill="url(#wBrass)" stroke="#3b2c10" strokeWidth={2} />
    <circle cx={x} cy={y} r={r} fill={C.paper} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={x + Math.sin(i / 6 * Math.PI) * r * 0.78} y1={y - Math.cos(i / 6 * Math.PI) * r * 0.78} x2={x + Math.sin(i / 6 * Math.PI) * r * 0.92} y2={y - Math.cos(i / 6 * Math.PI) * r * 0.92} stroke={C.ink} strokeWidth={i % 3 ? 2 : 4} />)}
    <line x1={x} y1={y} x2={x + Math.sin(a) * r * 0.72} y2={y - Math.cos(a) * r * 0.72} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
    <circle cx={x} cy={y} r={5} fill={C.ink} />
  </g>;
};
export const S1001: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const f = S.f;
  const FA = V.factory, Y = V.yard;
  const red = Y.fail[0] as number;
  const fit = (i: number) => clamp01((f - S.at('cm', 20) - i * 6) / 40);
  const lampOf = (i: number): 'off' | 'lamp' | 'green' | 'red' => !S.on('test', 6) ? 'off' : f < S.at('green', i * 3) ? 'lamp' : i === red ? 'red' : 'green';
  const slide = (i: number) => i === red ? S.ease('debug', 30, 30) : S.ease('debug', 34, i * 3);
  const tow = S.ease('debug', 60, 70);
  const away = (i: number) => i === red ? 0 : S.ease('debug', 40, 44 + i * 2);
  const batch2 = S.lin('several', 16);
  // the clocks: the lone slipway runs from "ten" to the end, the yard's eight from "eight", at the same rate
  const lone0 = S.at('ten', 6), lone1 = Math.max(lone0 + 60, Math.round(S.dur) - 16);
  const rate = FA.single_h / (lone1 - lone0);
  const loneH = clamp01((f - lone0) / (lone1 - lone0)) * FA.single_h;
  const yard0 = S.at('eight', 4);
  const yardH = Math.min(FA.eight_h, Math.max(0, (f - yard0) * rate));
  return <>
    <Svg>
      <Defs />
      <Sky h={WL} />
      <Water h={WL} t={t} />
      {/* the yard floor and the slips */}
      <path d={`M 200 ${KEEL} L 1520 ${KEEL} L 1560 ${WL} L 160 ${WL} Z`} fill="#3a4552" stroke="#0b1118" strokeWidth={2} />
      {Array.from({length: Y.slips}, (_, i) => <g key={i}>
        <line x1={SLIP(i) - 34} y1={KEEL} x2={SLIP(i) - 60} y2={WL + 10} stroke="#8a97a3" strokeWidth={5} />
        <line x1={SLIP(i) + 34} y1={KEEL} x2={SLIP(i) + 60} y2={WL + 10} stroke="#8a97a3" strokeWidth={5} />
        {Array.from({length: 6}, (_, k) => { const u = k / 5; return <line key={k} x1={SLIP(i) - 34 - 26 * u} y1={lerp(KEEL, WL, u)} x2={SLIP(i) + 34 + 26 * u} y2={lerp(KEEL, WL, u)} stroke="#5d6b78" strokeWidth={3} />; })}
      </g>)}
      {/* the lone slipway behind, one hull at a time */}
      {S.on('ten') ? <g opacity={0.85 * S.lin('ten', 14)}>
        <path d="M 1600 420 L 1860 420 L 1870 500 L 1590 500 Z" fill="#2c3642" />
        <HullFront x={1700} y={470} s={0.45} />
        <ClockFace x={1800} y={330} r={40} h={loneH} dim />
        <text x={1800} y={404} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.text}>{loneH.toFixed(1)} h</text>
      </g> : null}
      {/* the gantry, one lamp over each slip */}
      <rect x={220} y={300} width={1260} height={22} fill="#4d5a66" stroke="#0b1118" strokeWidth={2} />
      {[230, 1450].map(gx => <rect key={gx} x={gx} y={300} width={20} height={KEEL - 300} fill="#4d5a66" stroke="#0b1118" strokeWidth={2} />)}
      {Array.from({length: Y.slips}, (_, i) => <g key={i}>
        <line x1={SLIP(i)} y1={322} x2={SLIP(i)} y2={350} stroke="#8a97a3" strokeWidth={3} />
        <Lamp x={SLIP(i)} y={360} r={13} kind={lampOf(i)} glow={1.3} />
      </g>)}
      {/* this batch: fitted out, tested, launched; the red one towed to a side berth */}
      {Array.from({length: Y.slips}, (_, i) => {
        const sl = slide(i), aw = away(i);
        if (aw >= 1) return null;
        let x = SLIP(i), y = lerp(KEEL, WL + 24, sl), s = lerp(1, 1.15, sl);
        if (i === red) { x = lerp(SLIP(i), 1820, tow); }
        return <g key={i}>
          <HullFront x={x} y={y + 60 * aw} s={s * (1 + 0.3 * aw)} fit={fit(i)} o={1 - aw} />
        </g>;
      })}
      {/* the tug that tows the red hull */}
      {S.on('debug', 60) && tow < 1 ? <Tug x={lerp(SLIP(red), 1820, tow) + 140} y={WL + 22} s={0.8} /> : null}
      {tow >= 1 ? <g><rect x={1720} y={WL - 6} width={200} height={14} fill="#6b7886" /><HullFront x={1820} y={WL + 24} s={1.15} /></g> : null}
      {/* the next batch */}
      {batch2 > 0 ? Array.from({length: Y.slips}, (_, i) => <HullFront key={'b' + i} x={SLIP(i)} y={KEEL} fit={1} o={batch2} />) : null}
      {/* water in front of the launched hulls */}
      <rect x={0} y={WL + 4} width={1920} height={1030 - WL} fill={rgba('#1d4f72', 0.45)} />
      {/* the yard clock beside the gantry */}
      {S.on('eight') ? <g opacity={S.lin('eight', 10)}>
        <ClockFace x={1640} y={640} r={70} h={yardH} />
        <text x={1640} y={752} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>{yardH.toFixed(1)} h</text>
      </g> : null}
    </Svg>
    <Pane at="cm" x={100} y={240} s={28}>contract manufacturer: <b>pass or fail</b>, nothing in between</Pane>
    <Pane at="several" x={100} y={966} s={26}>program in multiples: <span style={{opacity: S.lin('ten', 10)}}>{n(FA.boards)} boards × {FA.seconds_each} s: </span>
      <span style={{opacity: S.lin('h111', 10)}}>one at a time, {FA.single_h} h; </span><span style={{opacity: S.lin('eight', 10)}}>eight at a time, {FA.eight_h} h</span></Pane>
    <Illus x={1300} y={976} at="ten" t="for example" />
    <H at="t0">Green light or red</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S1002 Through the lock gate
const LOCK = 900, WL2 = 720;
const BASIN = [1430, 1280, 1130];
const BOARD = {x: 1570, y: 350, cols: 6, rows: 4, p: 44};
const hook = (k: number): [number, number] => [BOARD.x + 24 + (k % BOARD.cols) * BOARD.p, BOARD.y + 26 + Math.floor(k / BOARD.cols) * BOARD.p];
const HOOKS = [8, 3, 14];
export const S1002: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const f = S.f;
  const starts = [S.at('prov', 6), S.at('yourself', 6), S.at('costs', 6)];
  const TRIP = 90;
  const gate = Math.max(...starts.map(s0 => clamp01((f - s0 + 10) / 20) * (1 - clamp01((f - s0 - 74) / 16))));
  const hullX = (i: number) => {
    const u = smooth(clamp01((f - starts[i]) / TRIP));
    return lerp(380 - i * 140, BASIN[i], u);
  };
  const box = (i: number) => clamp01((f - starts[i] - TRIP - 6) / 16);
  const keyIn = (i: number) => clamp01((f - starts[i] - TRIP - 26) / 14);
  const thread = (i: number) => clamp01((f - starts[i] - TRIP - 44) / 26);
  const cloud = clamp01((f - S.at('prov', TRIP + 76)) / 20);
  const onb = S.ease('onb', 40), pen = clamp01((f - S.at('onb', 44)) / 20);
  const floor = S.lin('floor', 20);
  const noise = clamp01((f - S.at('noisy', -6)) / 40);
  const yardHulls = Array.from({length: V.yard_noise.hulls as number}, (_, k) => [70 + (k % 10) * 44 + (Math.floor(k / 10) % 2) * 20, 470 + Math.floor(k / 10) * 34] as [number, number]);
  return <>
    <Svg>
      <Defs />
      <Sky h={WL2} />
      <Water h={WL2} t={t} />
      {/* the cloud the devices report to */}
      <g transform="translate(1250,330)" opacity={0.85}>
        {[[-60, 6, 46], [-10, -14, 58], [50, 4, 48], [0, 22, 50]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#d6dde3" />)}
      </g>
      {/* the contract yard */}
      <rect x={0} y={600} width={560} height={WL2 - 600} fill="#3a4552" />
      <Blocks x={0} y={688} w={560} h={32} bw={56} bh={16} seed="yd" />
      <g opacity={0.9}>
        <rect x={40} y={380} width={480} height={18} fill="#4d5a66" />
        {[50, 490].map(gx => <rect key={gx} x={gx} y={380} width={16} height={220} fill="#4d5a66" />)}
      </g>
      <text x={280} y={368} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill={C.dim} letterSpacing={2}>CONTRACT YARD</text>
      {floor > 0 ? yardHulls.map(([x, y], k) => <g key={k} opacity={floor}>
        <path d={`M ${x - 18} ${y} L ${x + 18} ${y} L ${x + 12} ${y + 12} L ${x - 12} ${y + 12} Z`} fill="#36536f" stroke="#0b1118" strokeWidth={1.5} />
        <rect x={x - 6} y={y - 10} width={12} height={10} fill="#c9bfa8" />
      </g>) : null}
      {/* the lock: the gate leaf swings open against the far wall */}
      <rect x={LOCK - 12} y={636} width={24} height={WL2 - 636} fill="#5f6f7e" stroke="#0b1118" strokeWidth={2} />
      <g>
        <rect x={LOCK + 12} y={644} width={12 + 120 * gate} height={96} fill="#6b4c2c" stroke="#2a1d10" strokeWidth={2.5} />
        {Array.from({length: 4}, (_, k) => <line key={k} x1={LOCK + 12} y1={660 + k * 22} x2={LOCK + 24 + 120 * gate} y2={660 + k * 22} stroke="#4a3520" strokeWidth={2} />)}
      </g>
      {/* your basin, your office and its key board */}
      <rect x={1540} y={600} width={380} height={WL2 - 600} fill="#3a4552" />
      <Blocks x={1540} y={688} w={380} h={32} bw={56} bh={16} seed="ob" />
      <rect x={1540} y={290} width={350} height={310} fill="#3c4856" stroke="#0b1118" strokeWidth={3} />
      <path d="M 1524 292 L 1715 230 L 1906 292 Z" fill="#2a333d" stroke="#0b1118" strokeWidth={3} />
      <rect x={BOARD.x - 10} y={BOARD.y - 10} width={BOARD.cols * BOARD.p + 20} height={BOARD.rows * BOARD.p + 20} fill="#5b4126" stroke="#0b1118" strokeWidth={2} />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.cols * BOARD.p} height={BOARD.rows * BOARD.p} fill="#2b2118" />
      {Array.from({length: BOARD.cols * BOARD.rows}, (_, k) => {
        const [hx, hy] = hook(k);
        const taken = HOOKS.findIndex(h => h === k);
        return <g key={k}>
          <circle cx={hx} cy={hy - 8} r={3} fill="#8a97a3" />
          <circle cx={hx} cy={hy} r={6} fill="none" stroke={C.brass} strokeWidth={3} />
          <rect x={hx - 2} y={hy + 5} width={4} height={14} fill={C.brass} />
          {taken >= 0 && thread(taken) >= 1 ? <circle cx={hx} cy={hy + 4} r={13} fill="none" stroke={C.red} strokeWidth={3} /> : null}
        </g>;
      })}
      <text x={1715} y={BOARD.y + BOARD.rows * BOARD.p + 52} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.text}>key board</text>
      {/* the onboarding quay, nearer */}
      <rect x={1610} y={812} width={260} height={16} fill="#6b7886" />
      {[1630, 1700, 1770, 1840].map(px => <rect key={px} x={px} y={828} width={10} height={60} fill="#4d5a66" />)}
      {/* the new hulls */}
      {[0, 1, 2].map(i => {
        if (!S.on(starts[i] - 4)) return <Ship key={i} x={380 - i * 140} y={WL2} s={0.42} t={t} reflect={false} />;
        const atOnb = i === 0 ? onb : 0;
        const x = lerp(hullX(i), 1740, atOnb), y = lerp(WL2, 812, atOnb), s = lerp(0.42, 0.5, atOnb);
        return <g key={i}>
          <Ship x={x} y={y} s={s} t={t} reflect={false}>
            {/* the locked box, lowered on deck, with its own key */}
            {box(i) > 0 ? <g transform={`translate(70,${-50 - 120 * (1 - smooth(box(i)))})`}>
              {box(i) < 1 ? <line x1={0} y1={-20} x2={0} y2={-300} stroke="#8a97a3" strokeWidth={3} /> : null}
              <rect x={-24} y={-20} width={48} height={34} rx={4} fill="#5b4126" stroke="#2a1d10" strokeWidth={3} />
              <rect x={-8} y={-10} width={16} height={14} rx={2} fill="url(#wBrass)" />
              {keyIn(i) > 0 ? <g transform={`translate(${lerp(-90, -6, smooth(keyIn(i)))},-4)`}><circle cx={-10} cy={0} r={7} fill="none" stroke={C.brass} strokeWidth={4} /><rect x={-3} y={-2} width={14} height={4} fill={C.brass} /></g> : null}
            </g> : null}
            {/* the owner's pennant, run up the mast */}
            {i === 0 && pen > 0 ? <path d={`M -6 ${lerp(-100, -200, pen)} l 46 10 l -46 10 Z`} fill={C.teal} stroke="#0b1118" strokeWidth={2} /> : null}
          </Ship>
          {thread(i) > 0 && !(i === 0 && onb > 0) ? (() => {
            const bx = x + 70 * s, by = y - 50 * s - 10;
            const [hx, hy] = hook(HOOKS[i]);
            return <path d={`M ${bx} ${by} C ${bx + 60} ${by - 200}, ${hx - 140} ${hy + 40}, ${hx} ${hy + 4}`} fill="none" stroke={C.red} strokeWidth={2.5} pathLength={1} strokeDasharray={`${thread(i)} 1`} />;
          })() : null}
        </g>;
      })}
      {/* hull 1 reports to the cloud */}
      {cloud > 0 && onb <= 0 ? <g opacity={cloud}>
        <line x1={BASIN[0] - 2.5} y1={WL2 - 92} x2={1230} y2={390} stroke={C.lamp} strokeWidth={2} strokeDasharray="4 8" />
        <Pulses x1={BASIN[0] - 2.5} y1={WL2 - 92} x2={1230} y2={390} f0={S.at('prov', TRIP + 80)} f={f} step={6} speed={14} />
      </g> : null}
      {pen >= 1 ? <PaperLabel x={1810} y={650} t="onboarding" size={24} color="#fff" bg={C.teal} /> : null}
      {/* forty hulls sound their foghorns: the rings overlap into a wall */}
      {/* the radios' noise fills the shed, and stays under its sign and inside the frame */}
      <defs><clipPath id="yardShed"><rect x={20} y={400} width={530} height={300} /></clipPath></defs>
      {noise > 0 ? <g clipPath="url(#yardShed)">
        {yardHulls.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={10 + 60 * noise} fill={rgba(C.red, 0.1)} stroke={C.red} strokeWidth={2} opacity={0.75} />)}
      </g> : null}
    </Svg>
    <Pane at="prov" x={100} y={240} s={28} out="onb">provisioning: keys in, cloud connection set up</Pane>
    <Pane at="onb" x={100} y={240} s={28} out="floor">onboarding: the customer links it to their account</Pane>
    <Pane at="floor" x={100} y={240} s={28}>a whole floor of radios on at once: interference</Pane>
    <H at="t0">Keys at your own dock</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};
