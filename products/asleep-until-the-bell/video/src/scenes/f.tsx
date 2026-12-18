// Switch it off (S0401 to S0404).
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS, In} from '../kit';
import {Fx, Illus} from '../fx';
import {V} from '../values';
import {Ground, Hut, CommandHut, Smoke} from '../station';
import {Pane, B, clamp01, ez, lerp, li, since, smooth, mix} from '../motifs';

// ================================================================ S0401 A closed hut
const MEMX = 1010, CONX = 1480, CMDX = 400, BASE1 = 840;
/** A wooden crate, centred at (x, y). */
const Crate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-26} y={-22} width={52} height={44} fill="#a8794c" stroke="#5d3b26" strokeWidth={3} />
    <path d="M -26 -22 L 26 22 M 26 -22 L -26 22" stroke="#5d3b26" strokeWidth={3} />
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  // the crane swings the crates from the memory hut to the command hut
  const lift = ez(S, 'memory', 14), swing = ez(S, 'memory', 46, 12), lower = ez(S, 'memory', 14, 58);
  const CRX = 760, CRY = 270, BOOM = 470;
  const ang = lerp(0, Math.PI, swing);                       // 0: over the memory hut (right); pi: over the command hut (left)
  const tipX = CRX + BOOM * Math.cos(ang), tipY = CRY - 40 * Math.sin(ang);
  const crateY = lerp(BASE1 - 22, 400, lift) + lower * (BASE1 - 22 - 400);   // crates' y under the hook
  const unclip = ez(S, 'down', 16);
  const wipe = smooth(clamp01((S.f - S.at('down', 14)) / 40));
  const memLight = 1 - li(S, 'down', 10);
  // the converter hut: barred in reset, a pilot flame stays lit; unbarred, it restarts slowly
  const barred = S.on('reset') && !S.on('wake');
  const bar = li(S, 'reset', 12) * (1 - li(S, 'wake', 10));
  const restart = clamp01((S.f - S.at('wake', 10)) / 75);
  const convLight = S.on('reset') ? (restart >= 1 ? li(S, 'wake', 12, 85) : 0) : 0.9;
  const memHut = (light: number) => <Hut x={MEMX} y={BASE1} w={300} h={180} light={light} sign="MEMORY" seed="mem1" smoke={light * 0.5} />;
  // grey band grows from the window outwards: up to the roof and down to the base
  const wy = BASE1 - 180 + 180 * 0.22 + 30, top = lerp(wy, BASE1 - 180 - 130, wipe), bot = lerp(wy, BASE1 + 20, wipe);
  return <>
    <H>Shut the rooms you're not using</H>
    <Svg>
      <Ground y0={800} seed="s41" />
      {/* supply line on poles along the top of the huts */}
      {[180, 700, 1240, 1720].map(px => <g key={px}><rect x={px - 6} y={520} width={12} height={300} fill="#5d3b26" /><rect x={px - 30} y={526} width={60} height={8} fill="#5d3b26" /></g>)}
      <path d="M 180 530 L 700 540 L 1240 530 L 1720 540" stroke="#3b4656" strokeWidth={4} fill="none" />
      <path d={`M 300 536 Q 330 580 ${CMDX + 60} 610`} stroke="#3b4656" strokeWidth={4} fill="none" />
      <path d={`M ${CONX - 40} 534 Q ${CONX - 20} 600 ${CONX + 20} 640`} stroke="#3b4656" strokeWidth={4} fill="none" />
      {/* the memory hut's drop line: clipped on, then unclipped and hanging loose */}
      <path d={`M ${MEMX + 60} 650 Q ${MEMX + 90} ${lerp(590, 700, unclip)} ${lerp(MEMX + 130, MEMX + 120, unclip)} ${lerp(535, 720, unclip)}`} stroke="#3b4656" strokeWidth={4} fill="none" />
      <rect x={lerp(MEMX + 122, MEMX + 112, unclip)} y={lerp(527, 712, unclip)} width={16} height={12} rx={3} fill={C.amber} />
      <CommandHut x={CMDX} y={BASE1} w={380} awake={1} seed="c41" />
    </Svg>
    {/* the memory hut; once its line is unclipped a grey band spreads over it (grayscale) */}
    <Svg>{memHut(memLight)}</Svg>
    {S.on('down', 14) ? <Fx x={820} y={420} w={380} h={460} effects={[grayscale({amount: 1})]}>
      <svg width={380} height={460} style={{position: 'absolute', left: 0, top: 0}}>
        <clipPath id="greyband"><rect x={-10} y={top - 420} width={400} height={Math.max(0, bot - top)} /></clipPath>
        <g clipPath="url(#greyband)"><g transform="translate(-820,-420)">{memHut(memLight)}</g></g>
      </svg>
    </Fx> : null}
    <Svg>
      {/* the crane */}
      <rect x={CRX - 12} y={CRY} width={24} height={BASE1 - CRY} fill="#6a4329" />
      {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={CRX - 12} x2={CRX + 12} y1={CRY + 40 + i * 80} y2={CRY + 80 + i * 80} stroke="#4a2e1c" strokeWidth={3} />)}
      <line x1={CRX} y1={CRY} x2={tipX} y2={tipY} stroke="#7b5034" strokeWidth={14} strokeLinecap="round" />
      <circle cx={CRX} cy={CRY} r={12} fill="#3b2a1f" />
      <line x1={tipX} y1={tipY} x2={tipX} y2={crateY - 60} stroke="#20262e" strokeWidth={3} />
      <g>{[-50, 0, 50].map((dx, i) => <Crate key={i} x={tipX + dx} y={crateY} s={0.95} />)}
        <path d={`M ${tipX - 70} ${crateY - 22} L ${tipX} ${crateY - 60} L ${tipX + 70} ${crateY - 22}`} stroke="#20262e" strokeWidth={2.5} fill="none" /></g>
      {/* the converter hut with its door bar and restart bar */}
      <Hut x={CONX} y={BASE1} w={290} h={176} light={convLight} ember={barred ? 0.25 : 0} sign="CONVERTER" signS={20} seed="cv1" smoke={convLight * 0.5} />
      {bar > 0 ? <g opacity={bar}><rect x={CONX + 290 * 0.18 - 52} y={BASE1 - 70} width={104} height={14} rx={4} fill="#3b2416" stroke="#20140c" strokeWidth={2} />
        <text x={CONX + 290 * 0.18} y={BASE1 - 84} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={C.snow} stroke="#0f1a2b" strokeWidth={4} paintOrder="stroke">reset</text>
        {/* the pilot flame */}
        <path d={`M ${CONX - 80} ${BASE1 - 116} q -6 -12 0 -24 q 6 12 0 24 Z`} fill={C.ember} /></g> : null}
      {S.on('wake', 6) ? <g opacity={li(S, 'wake', 10, 6) * (1 - li(S, 'adc', 14, 40))}>
        <rect x={CONX - 130} y={490} width={260} height={26} rx={8} fill="#1a2536" stroke="#5b6f8c" strokeWidth={2} />
        <rect x={CONX - 126} y={494} width={252 * restart} height={18} rx={6} fill={C.amber} />
        <text x={CONX} y={478} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.amber}>restarting</text>
      </g> : null}
    </Svg>
    <Pane at="nopower" x={100} y={220} s={28} nowrap><B c={C.off}>no power</B>: no current</Pane>
    <Pane at="reset" x={100} y={290} s={28} nowrap>held in reset: nearly none <span style={{color: C.dim}}>(check the datasheet)</span></Pane>
    <Pane at="catch" x={100} y={360} s={28} nowrap>coming back costs <B>time</B> and <B>energy</B></Pane>
    <Pane at="adc" x={1060} y={220} s={26} c={C.dim} nowrap>converter: slow back, but a heavy user</Pane>
    <Pane at="weigh" x={1060} y={290} s={26} c={C.dim} nowrap>weigh it in the spreadsheet</Pane>
    <Illus x={100} y={960} t="illustration" />
  </>;
};

// ================================================================ S0402 Dampers on the stovepipes
const PIPES = V.pins.pipes as string[];
const PX0 = 300, PDX = 184, ROOF = 600, PTOP = 360;
/** A short label on a dark pill, centred at (x, y). */
const Tag: React.FC<{x: number; y: number; c?: string; o?: number; children: string}> = ({x, y, c = C.snow, o = 1, children}) => {
  const w = children.length * 12.5 + 24;
  return <g opacity={o}><rect x={x - w / 2} y={y - 22} width={w} height={32} rx={8} fill="rgba(8,15,27,0.85)" /><text x={x} y={y + 2} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill={c}>{children}</text></g>;
};
/** One stovepipe with its damper. close 0..1 turns the damper shut; cap 0..1 drops a cap on; plume 0..1. */
const Pipe: React.FC<{x: number; close: number; cap?: number; plume: number; uneven?: number; has?: number; f: number; seed: string}> = ({x, close, cap = 0, plume, uneven = 0, has = 1, f, seed}) => {
  const a = lerp(90, 0, close);                                 // damper angle: 90 open (edge on), 0 shut
  return <g>
    <rect x={x - 22} y={PTOP} width={44} height={ROOF - PTOP + 20} fill="#2a3038" />
    <rect x={x - 28} y={PTOP - 10} width={56} height={14} rx={3} fill="#3b434d" />
    {has > 0 ? <g opacity={has} transform={`translate(0,${(1 - has) * -60})`}>
      <ellipse cx={x} cy={PTOP + 80} rx={22} ry={Math.max(2, 22 * Math.cos(a * Math.PI / 180) * 0.4)} fill="#8a96a6" stroke="#c9d5e3" strokeWidth={2} />
      <line x1={x + 22} x2={x + 22 + 30 * Math.cos((90 - a) * Math.PI / 180)} y1={PTOP + 80} y2={PTOP + 80 - 30 * Math.sin((90 - a) * Math.PI / 180)} stroke="#c9d5e3" strokeWidth={5} strokeLinecap="round" />
    </g> : null}
    {cap > 0 ? <g transform={`translate(0,${(1 - cap) * -50})`} opacity={cap}><rect x={x - 34} y={PTOP - 30} width={68} height={18} rx={4} fill="#7d8794" /><rect x={x - 5} y={PTOP - 14} width={10} height={8} fill="#7d8794" /></g> : null}
    <Smoke x={x} y={PTOP - 14} amount={plume} f={f} s={0.85} seed={seed} uneven={uneven} />
  </g>;
};
export const S0402: React.FC = () => {
  const S = useS();
  const f = S.f;
  const st = (i: number) => {
    const kind = PIPES[i];
    if (kind === 'pull-down') { const c = ez(S, 'down', 14, i * 8); return {close: c, plume: 0.9 * (1 - c), cap: 0, label: 'pull-down', lo: c}; }
    if (kind === 'output low') { const c = ez(S, 'low', 16, (i - 3) * 8); return {close: 0, plume: 0.9 * (1 - c), cap: c, label: 'output low', lo: c}; }
    if (kind === 'pull-up') { const c = ez(S, 'up', 16); return {close: 0.85 * c, plume: 0.9 - 0.65 * c, cap: 0, label: 'pull-up', lo: c}; }
    return {close: 0, plume: 0.9, cap: 0, label: '', lo: 0};
  };
  // the fighting pipe: two springs pull opposite ways until one is unhooked
  const fightI = PIPES.indexOf('fighting'), floatI = PIPES.indexOf('floating');
  const unhookAt = Math.min(S.at('allday', 36), S.at('float', -12));
  const unhook = ez(S, unhookAt, 14), fShut = ez(S, unhookAt, 16, 10);
  const springs = li(S, 'fight', 12);
  const fx = PX0 + fightI * PDX, flx = PX0 + floatI * PDX;
  // the floating pipe: no damper, puffs unevenly, until one is fitted
  const fit = ez(S, 'drift', 18, 30), flShut = ez(S, 'drift', 14, 50);
  const spring = (x1: number, y1: number, x2: number, y2: number, o: number) => {
    const nC = 9, pts: string[] = [];
    for (let k = 0; k <= nC * 2; k++) { const t = k / (nC * 2), px = lerp(x1, x2, t), py = lerp(y1, y2, t); const off = k === 0 || k === nC * 2 ? 0 : (k % 2 ? 8 : -8); pts.push(`${px + off},${py}`); }
    return <polyline points={pts.join(' ')} fill="none" stroke="#c9d5e3" strokeWidth={3} opacity={o} />;
  };
  return <>
    <H>The spare pins</H>
    <Svg>
      <Ground y0={860} seed="s42" />
      {/* the long hut, side on */}
      <rect x={200} y={ROOF + 20} width={1500} height={260} fill={C.timber} />
      {Array.from({length: 13}, (_, i) => <line key={i} x1={200} x2={1700} y1={ROOF + 20 + 19 * (i + 1)} y2={ROOF + 20 + 19 * (i + 1)} stroke="#6a4329" strokeWidth={2} />)}
      <polygon points={`180,${ROOF + 30} 1720,${ROOF + 30} 1660,${ROOF - 20} 240,${ROOF - 20}`} fill="#3d2b22" />
      <path d={`M 176 ${ROOF + 28} L 240 ${ROOF - 24} L 1660 ${ROOF - 24} L 1724 ${ROOF + 28}`} fill="none" stroke={C.snow} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect x={300 + i * 230} y={ROOF + 110} width={80} height={80} fill="#ffcf7a" opacity={0.85} /><rect x={294 + i * 230} y={ROOF + 104} width={92} height={92} fill="none" stroke="#b98a62" strokeWidth={6} /></g>)}
      {PIPES.map((k, i) => {
        const x = PX0 + i * PDX;
        if (i === fightI) return <g key={i}><Pipe x={x} close={fShut} plume={0.9 * (1 - fShut)} f={f} seed={'p' + i} />
          {springs > 0 ? <g>
            <circle cx={x + 60} cy={PTOP - 50} r={7} fill="#c9d5e3" opacity={springs} />
            {spring(x + 50, PTOP + 72, x + 60, PTOP - 44, springs)}
            <g transform={`translate(${unhook * 50},${unhook * -40}) rotate(${unhook * 50}, ${x + 50}, ${PTOP + 90})`} opacity={springs * (1 - unhook)}>{spring(x + 50, PTOP + 90, x + 60, ROOF - 26, 1)}<circle cx={x + 60} cy={ROOF - 26} r={7} fill="#c9d5e3" /></g>
            <Tag x={x - 100} y={PTOP - 40} c={C.dim} o={springs}>inside: up</Tag>
            <Tag x={x - 106} y={ROOF - 40} c={C.dim} o={springs * (1 - unhook)}>board: down</Tag>
          </g> : null}</g>;
        if (i === floatI) return <Pipe key={i} x={x} close={flShut} has={fit} plume={S.on('float') ? 0.95 * (1 - flShut) : 0.9} uneven={S.on('float') && !S.on('drift', 50) ? 1 : 0} f={f} seed={'p' + i} />;
        const s = st(i);
        return <g key={i}><Pipe x={x} close={s.close} cap={s.cap} plume={s.plume} f={f} seed={'p' + i} />
          {s.lo > 0 ? <Tag x={x} y={ROOF + 66} o={s.lo}>{s.label}</Tag> : null}</g>;
      })}
      {S.on('float') ? <Tag x={flx} y={ROOF + 66} c={C.red} o={li(S, 'float', 10)}>floating</Tag> : null}
      {S.on('fight') ? <Tag x={fx} y={ROOF + 66} c={C.red} o={li(S, 'fight', 10)}>fighting</Tag> : null}
    </Svg>
    <Pane at="down" x={100} y={900} s={28} nowrap><B>best:</B> input with pull-down<span style={{opacity: li(S, 'low', 10)}}> → output low</span><span style={{opacity: li(S, 'up', 10)}}> → input with pull-up</span></Pane>
    <Pane at="fight" x={100} y={966} s={26} nowrap><B c={C.red}>✗</B> fighting a resistor on the board<span style={{opacity: li(S, 'float', 10)}}> · <B c={C.red}>✗</B> a floating input</span></Pane>
    <Pane at="forty" x={1180} y={900} s={26} c={C.dim} nowrap>one pin: almost nothing · forty add up</Pane>
    <Illus x={100} y={220} t="illustration" />
  </>;
};

// ================================================================ S0403 A light in an empty hut
const DX = 1300, CX3 = 420, B3 = 840, LY = 690;
export const S0403: React.FC = () => {
  const S = useS();
  const high = li(S, 'high', 12) * (1 - li(S, 'low', 12));
  const creep = clamp01((S.f - S.at('creep')) / 50);
  const glow = clamp01((S.f - S.at('side')) / 24) * (1 - li(S, 'low', 14, 6));
  const crack = clamp01((S.f - S.at('damage')) / 40);
  const lineC = mix('#59636f', C.ember, high);
  const x0 = CX3 + 190, x1 = DX - 175;
  return <>
    <H>Don't feed a sleeping chip</H>
    <Svg>
      <Ground y0={800} seed="s43" />
      <CommandHut x={CX3} y={B3} w={380} awake={1} seed="c43" />
      <Hut x={DX} y={B3} w={340} h={210} light={glow * 0.32} sign="SWITCHED OFF" signS={20} seed="off3" crack={crack} pipe={false} glow={false} />
      {/* one signal line between them */}
      <path d={`M ${x0} ${LY} H ${x1}`} stroke={lineC} strokeWidth={8} />
      {high > 0 ? <text x={(x0 + x1) / 2} y={LY - 22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ember} opacity={high}>high</text> : null}
      {S.on('low', 6) ? <text x={(x0 + x1) / 2} y={LY - 22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.dim} opacity={li(S, 'low', 10, 6)}>low</text> : null}
      {/* current creeping along it and in through the flap */}
      {S.on('creep') && high > 0.05 ? Array.from({length: 9}, (_, i) => {
        const ph = ((S.f - S.at('creep')) * 0.012 + i / 9) % 1;
        const x = lerp(x0, x1 + 30, ph);
        return x < lerp(x0, x1 + 30, creep) + 1 ? <circle key={i} cx={x} cy={LY} r={6} fill={C.amber} opacity={high} /> : null;
      }) : null}
      {/* the one-way flap in the wall, drawn as a diode */}
      <g transform={`translate(${x1 - 8},${LY})`}>
        <rect x={-30} y={-30} width={60} height={60} rx={6} fill="#1c2e48" stroke="#9aa7b6" strokeWidth={2} />
        <polygon points="-14,-16 -14,16 12,0" fill={mix('#9aa7b6', C.amber, high * creep)} />
        <line x1={14} x2={14} y1={-16} y2={16} stroke={mix('#9aa7b6', C.amber, high * creep)} strokeWidth={4} />
      </g>
    </Svg>
    <Pane at="off" x={1120} y={300} s={28} nowrap><B c={C.off}>chip switched off</B></Pane>
    <Pane at="high" x={100} y={230} s={28} nowrap>its input held <B c={C.ember}>high</B><span style={{opacity: li(S, 'creep', 10)}}> → protection diode</span></Pane>
    <Pane at="side" x={100} y={300} s={28} nowrap>→ powered from the side<span style={{opacity: li(S, 'damage', 10)}}>, <B c={C.red}>may be damaged</B></span></Pane>
    <Pane at="low" x={100} y={370} s={28} nowrap>drive those lines <B c={C.ice}>low</B></Pane>
    <Pane at="never" x={100} y={440} s={26} c={C.dim} nowrap>never high, and not pulled up</Pane>
    <Illus x={1500} y={960} t="illustration" />
  </>;
};

// ================================================================ S0404 Stop the clock in one room
const ROOMS = ['core', 'timer', 'UART', 'SPI 1', 'SPI 2', 'converter'];
const RX0 = 150, RY0 = 250, RW = 380, RH = 330;
export const S0404: React.FC = () => {
  const S = useS();
  const spi = ROOMS.indexOf('SPI 2');
  const tFreeze = S.at('clock', 10), tOff = S.at('off', 10);
  const look = li(S, 'spi', 12);
  return <>
    <H>Inside the processor</H>
    <Svg>
      <rect x={RX0 - 20} y={RY0 - 20} width={RW * 3 + 40} height={RH * 2 + 40} rx={18} fill="#1c2e48" stroke="#5b6f8c" strokeWidth={4} />
      {ROOMS.map((r, i) => {
        const x = RX0 + (i % 3) * RW, y = RY0 + Math.floor(i / 3) * RH;
        const me = i === spi;
        const frozen = me && S.f >= tFreeze;
        const tt = frozen ? tFreeze : S.f;
        const warm = me ? (S.f < tFreeze ? 1 : S.f < tOff ? lerp(1, 0.18, clamp01((S.f - tFreeze) / 14)) : lerp(0.18, 0, clamp01((S.f - tOff) / 12))) : 1;
        const dark = me ? clamp01((S.f - tOff) / 12) : 0;
        const cx = x + RW / 2, cy = y + 150, rr = 56;
        const sec = (tt / 30) * 2 * Math.PI / 4 + rnd('r' + i) * 6, mn = sec / 12;
        return <g key={r}>
          <defs><radialGradient id={'rg' + i}><stop offset="0" stopColor="#ffcf7a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffcf7a" stopOpacity={0} /></radialGradient></defs>
          <rect x={x + 8} y={y + 8} width={RW - 16} height={RH - 16} rx={10} fill={mix('#2a2320', '#0b1220', dark)} />
          <ellipse cx={cx} cy={y + RH * 0.6} rx={RW * 0.48} ry={RH * 0.45} fill={`url(#rg${i})`} opacity={warm} />
          <text x={x + 26} y={y + 50} fontFamily={FONT} fontWeight={800} fontSize={30} fill={mix(C.snow, C.off, dark)}>{r}</text>
          <circle cx={cx} cy={cy} r={rr} fill={mix('#e9e2d2', '#4a5260', dark)} stroke="#5d3b26" strokeWidth={6} />
          {Array.from({length: 12}, (_, k) => <line key={k} x1={cx + (rr - 6) * Math.sin(k * Math.PI / 6)} y1={cy - (rr - 6) * Math.cos(k * Math.PI / 6)} x2={cx + (rr - 14) * Math.sin(k * Math.PI / 6)} y2={cy - (rr - 14) * Math.cos(k * Math.PI / 6)} stroke={C.ink} strokeWidth={2} />)}
          <line x1={cx} y1={cy} x2={cx + 30 * Math.sin(mn)} y2={cy - 30 * Math.cos(mn)} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={cx + 44 * Math.sin(sec)} y2={cy - 44 * Math.cos(sec)} stroke={C.red} strokeWidth={3} strokeLinecap="round" />
          {me && look > 0 ? <rect x={x + 4} y={y + 4} width={RW - 8} height={RH - 8} rx={12} fill="none" stroke={C.amber} strokeWidth={5} opacity={look} /> : null}
          {me && S.on('clock', 10) ? <text x={cx} y={y + 268} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={S.on('off', 10) ? C.off : C.amber} opacity={li(S, 'clock', 10, 10)}>{S.on('off', 10) ? 'off' : 'clock stopped'}</text> : null}
        </g>;
      })}
      {/* room walls */}
      {[1, 2].map(k => <line key={k} x1={RX0 + k * RW} x2={RX0 + k * RW} y1={RY0} y2={RY0 + RH * 2} stroke="#5b6f8c" strokeWidth={6} />)}
      <line x1={RX0} x2={RX0 + RW * 3} y1={RY0 + RH} y2={RY0 + RH} stroke="#5b6f8c" strokeWidth={6} />
    </Svg>
    <Pane at="spi" x={1340} y={250} s={28} w={400}>using that second <B>SPI</B> port?</Pane>
    <Pane at="clock" x={1340} y={400} s={28} w={400}>block's clock stopped: <B>still good</B></Pane>
    <Pane at="off" x={1340} y={520} s={28} w={400}>block powered off: <B c={C.ice}>best</B></Pane>
    <Pane at="manual" x={1340} y={640} s={26} w={400} c={C.dim}>the manual says which you get</Pane>
  </>;
};
