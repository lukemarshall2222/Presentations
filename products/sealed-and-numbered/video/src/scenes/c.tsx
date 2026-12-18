// A shape both sides know; did it arrive whole? (S0301 to S0405).
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS, In, Ring} from '../kit';
import {Illus, Fx} from '../fx';
import {V, n, hx} from '../values';
import {Defs, Sky, Water, Harbour, Office, Ship, Lamp, Crate, SigFlag, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Paper, Pane, Order, KnotCord, HexTag, M} from '../motifs';

// ================================================================ S0301 What goes on the wire
const FLAG_FILLS = ['#e8c547', '#2f6fb0', C.red, '#efe6d2'];
export const S0301: React.FC = () => {
  const S = useS();
  const T = V.tlv;
  const chars = T.chars as string[];
  const bytes = (T.tlv_hex as string).split(' ');
  const cnt = Math.floor(clamp01(since(S, 'json', 2) / 34) * chars.length + 0.001);
  const leave1 = S.ease('temp', 24), leave2 = (k: number) => S.ease(['type', 'len', 'val', 'val'][k], 22, k === 3 ? 10 : 0);
  const join = S.ease('four', 20, 24), cel = S.ease('four', 20, 56);
  const CX = 160, CW = 58;
  return <>
    <Svg>
      <Defs />
      {/* the harbour office, bottom left: the reading leaves from here twice */}
      <Office x={190} y={1010} s={0.62} />
      <rect x={0} y={1006} width={420} height={10} fill="#6b7886" />
      {S.on('temp') ? <g opacity={S.lin('temp', 10)}>
        <rect x={300} y={880} width={290} height={92} rx={10} fill="rgba(8,16,26,0.9)" stroke={C.teal} strokeWidth={2} />
        <text x={445} y={914} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={22} fill={C.dim}>water temperature</text>
        <text x={445} y={956} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.text}>23.25 °C</text>
      </g> : null}
      {/* first: a handwritten letter, its characters counted off */}
      {S.on('temp') ? <g transform={`translate(${lerp(107, 0, leave1)},${lerp(695, 0, leave1)}) scale(${lerp(0.2, 1, leave1)})`} opacity={clamp01(leave1 * 3)}>
        <rect x={CX - 40} y={400} width={chars.length * CW + 80} height={250} rx={8} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} filter="url(#wShadow)" />
        <text x={CX - 16} y={442} fontFamily={FONT} fontWeight={800} fontSize={22} fill="#8d7b56" letterSpacing={2}>READABLE TEXT</text>
        {chars.map((ch, i) => <g key={i}>
          <rect x={CX + i * CW} y={466} width={CW - 6} height={80} rx={5} fill={i < cnt ? rgba(C.brass, 0.25) : 'none'} stroke={i < cnt ? C.brass : 'none'} strokeWidth={2} />
          <text x={CX + i * CW + (CW - 6) / 2} y={524} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={50} fill={C.blueInk}>{ch}</text>
          {i < cnt ? <text x={CX + i * CW + (CW - 6) / 2} y={584} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#6b5c3e">{i + 1}</text> : null}
        </g>)}
        {cnt >= chars.length ? <text x={CX + chars.length * CW - 6} y={628} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={30} fill={C.ink}>{T.json_bytes} bytes</text> : null}
      </g> : null}
      {/* then: four signal flags run up a line strung between two masts */}
      <g opacity={S.lin('tlv', 14)}>
        <line x1={1060} y1={360} x2={1060} y2={1000} stroke="#9fb0bf" strokeWidth={6} />
        <line x1={1860} y1={360} x2={1860} y2={1000} stroke="#9fb0bf" strokeWidth={6} />
        <line x1={1060} y1={700} x2={1860} y2={700} stroke="#c9b48a" strokeWidth={3} />
      </g>
      {bytes.map((b, k) => {
        const p = leave2(k), x = lerp(1070, 1110 + k * 186, p), y = lerp(880, 712, p);
        if (!S.on(['type', 'len', 'val', 'val'][k], k === 3 ? 10 : 0)) return null;
        return <g key={k}>
          <SigFlag x={x} y={y} w={168} h={120} fill={FLAG_FILLS[k]} />
          <rect x={x + 30} y={y + 32} width={108} height={58} rx={6} fill={C.paper} />
          <text x={x + 84} y={y + 74} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={44} fill={C.ink}>{b}</text>
        </g>;
      })}
      {S.on('type', 22) ? <PaperLabel x={1194} y={890} t="type" size={26} o={S.lin('type', 10, 22)} /> : null}
      {S.on('len', 22) ? <PaperLabel x={1380} y={890} t="length" size={26} o={S.lin('len', 10, 22)} /> : null}
      {S.on('val', 34) ? <g opacity={S.lin('val', 10, 34)}>
        <path d="M 1490 872 L 1490 886 L 1846 886 L 1846 872" fill="none" stroke={C.paper} strokeWidth={3} />
        <PaperLabel x={1668} y={922} t="value" size={26} />
      </g> : null}
      {join > 0 ? <g opacity={join}>
        <rect x={1460} y={480} width={400} height={170} rx={12} fill="rgba(8,16,26,0.92)" stroke={C.brass} strokeWidth={2} />
        <text x={1660} y={540} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.text}>{T.fields.value_hex} → {T.fields.value}</text>
        {cel > 0 ? <text x={1660} y={616} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={48} fill={C.lamp} opacity={cel}>{T.fields.celsius} °C</text> : null}
      </g> : null}
    </Svg>
    <In at="four" x={1110} y={380} from="fade"><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.text, whiteSpace: 'nowrap'}}>{T.tlv_bytes} bytes: type, length, value<HexTag /></div></In>
    <div style={{position: 'absolute', left: 100, top: 272, display: 'flex', gap: 16}}>
      {([['text', 'readable text, like JSON'], ['packed', 'packed binary'], ['tlv', 'type, length, value']] as [string, string][]).map(([k, w]) =>
        S.on(k) ? <div key={k} style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.ink, background: C.paper, borderRadius: 10, padding: '6px 16px', whiteSpace: 'nowrap', opacity: S.lin(k, 10)}}>{w}</div> : null)}
    </div>
    <H at="t0" sub={S.on('ser') ? 'data serialization' : undefined}>What goes on the wire</H>
    <Illus x={1600} y={40} at="t0" t="for example" />
  </>;
};

// ================================================================ S0302 Number every order
const Book: React.FC<{x: number; y: number; v: number; lit?: number; dim?: number; color: string}> = ({x, y, v, lit = 0, dim = 0, color}) => (
  <g transform={`translate(${x},${y})`} opacity={1 - 0.55 * dim}>
    {lit > 0 ? <rect x={-50} y={-10} width={100} height={270} rx={10} fill={rgba(C.lamp, 0.35 * Math.min(1, lit))} /> : null}
    <rect x={-40} y={0} width={80} height={250} rx={5} fill={color} stroke="#0b1118" strokeWidth={3} />
    <rect x={-40} y={30} width={80} height={10} fill={C.brass} opacity={0.8} /><rect x={-40} y={210} width={80} height={10} fill={C.brass} opacity={0.8} />
    <text x={0} y={140} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={C.paper}>v{v}</text>
  </g>
);
/** The codebook opened flat on the table; origin at its spine's top. */
const OpenBook: React.FC<{x: number; y: number; v: number; o: number}> = ({x, y, v, o}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    <path d="M -120 20 Q -60 0 0 20 Q 60 0 120 20 L 120 170 Q 60 150 0 170 Q -60 150 -120 170 Z" fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2.5} />
    <line x1={0} y1={20} x2={0} y2={170} stroke="#8d8574" strokeWidth={2} />
    {[0, 1, 2, 3].map(k => <g key={k}><line x1={-100} y1={56 + k * 28} x2={-20} y2={56 + k * 28} stroke={C.ink} strokeWidth={3} opacity={0.45} /><line x1={20} y1={56 + k * 28} x2={100} y2={56 + k * 28} stroke={C.ink} strokeWidth={3} opacity={0.45} /></g>)}
    <rect x={-34} y={-30} width={68} height={40} rx={8} fill={C.lamp} />
    <text x={0} y={2} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.ink}>v{v}</text>
  </g>
);
const BOOK_C = ['#6b3a2e', '#2f5b7a', '#3f6b46'];
const HB_X = (i: number) => 200 + i * 130, SB_X = (i: number) => 1330 + i * 130;
export const S0302: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const VR = V.versions;
  const hb = VR.harbour as number[], sb = VR.ship as number[];
  const pairOn = (v: number) => sb.includes(v) ? S.ease('agree', 16, (v - 1) * 16) : 0;
  const open = S.ease('settle', 20, 6);
  const ink = S.lin('settle', 10, 14);
  return <>
    <Svg>
      <Defs />
      <Water h={300} y1={1030} t={t} />
      {/* the harbour office's room, left; the ship's cabin, right: open-topped so the light can cross */}
      {[[90, 'harbour office', 110], [1200, "ship's cabin", 1220]].map(([x0, name, tx]) => <g key={name as string}>
        <rect x={x0 as number} y={320} width={630} height={560} rx={18} fill="#22313f" stroke="#0b1118" strokeWidth={4} />
        <rect x={(x0 as number) + 30} y={650} width={570} height={18} fill="#5b4126" />
        <rect x={(x0 as number) + 30} y={850} width={570} height={14} fill="#4a3520" />
        <text x={tx as number} y={830} fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.dim}>{name}</text>
      </g>)}
      {hb.map((v, i) => <Book key={'h' + v} x={HB_X(i)} y={400} v={v} color={BOOK_C[i]}
        lit={S.lin('h', 10, i * 6) * (1 - S.lin('agree', 10)) + pairOn(v)} dim={!sb.includes(v) ? S.lin('settle', 12) : 0} />)}
      {sb.map((v, i) => <Book key={'s' + v} x={SB_X(i)} y={400} v={v} color={BOOK_C[i]}
        lit={S.lin('s', 10, i * 6) * (1 - S.lin('agree', 10)) + pairOn(v)} />)}
      {/* the highest pair is taken down and opened on both sides */}
      {open > 0 ? <><OpenBook x={560} y={lerp(570, 706, open)} v={VR.both} o={open} /><OpenBook x={1690} y={lerp(570, 706, open)} v={VR.both} o={open} /></> : null}
      {/* matching spines light in pairs across the water */}
      {sb.map(v => {
        const q = pairOn(v); if (q <= 0) return null;
        const x1 = HB_X(v - 1), x2 = SB_X(v - 1), c = 150 + (v - 1) * 40;
        return <path key={v} d={`M ${x1} 396 Q ${(x1 + x2) / 2} ${c} ${x2} 396`} fill="none" stroke={C.lamp} strokeWidth={4} pathLength={1000} opacity={(0.9 - 0.5 * open) * clamp01(q * 1.5)} style={{strokeDasharray: `${q * 1000} 1000`}} />;
      })}
      {/* the order sent next, with its version inked on the corner */}
      {S.on('ver') ? <Order x={965} y={560} w={300} h={190} version={ink > 0 ? `v${VR.both}` : undefined} lines={['position', 'course']} size={30} o={S.lin('ver', 10)} /> : null}
      {ink > 0 && ink < 1 ? <circle cx={965 + 150 - 70 + 40} cy={560 - 95 + 40} r={40 + 20 * ink} fill="none" stroke={C.lamp} strokeWidth={4} opacity={1 - ink} /> : null}
    </Svg>
    <Paper at="h" x={130} y={900} s={28}>harbour: {hb.map(v => `v${v}`).join(', ')}</Paper>
    <Paper at="s" x={1240} y={900} s={28}>ship: {sb.map(v => `v${v}`).join(', ')}</Paper>
    <Pane at="settle" d={10} x={790} y={900} s={32} border={C.green}>both speak: <b style={{color: C.lamp}}>v{VR.both}</b></Pane>
    <H at="t0">Number every order</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0401 The water changes things
export const S0401: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const CK = V.checksum;
  const buf = CK.buf as number[], bad = CK.corrupt as number[];
  const a0 = S.at('six', 10), a1 = Math.max(a0 + 1, S.at('s62', -8));
  const u = smooth(clamp01((S.f - a0) / (a1 - a0)));
  const swell = Math.sin(Math.PI * clamp01(u * 1.04));
  const ox = lerp(560, 1260, u), oy = 640 + Math.sin(u * 9) * 22 * swell;
  const changed = S.on('way', 12);
  const OW = 560, OH = 200, DX = 90;
  const fxX = 160, fxY = 400, fxW = 1500, fxH = 460;
  // the order, bent by the swell: its outline is a sine-warped sheet and its digits bob
  const sheet = () => {
    let top = '', bot = '';
    for (let k = 0; k <= 20; k++) {
      const x = -OW / 2 + (OW * k) / 20, b = Math.sin(k * 0.55 + t / 6) * 12 * swell;
      top += `${k ? 'L' : 'M'} ${x.toFixed(1)} ${(-OH / 2 + b).toFixed(1)} `;
      bot = `L ${x.toFixed(1)} ${(OH / 2 + b).toFixed(1)} ` + bot;
    }
    return top + bot + 'Z';
  };
  const orderSvg = (
    <svg width={fxW} height={fxH} style={{position: 'absolute', left: 0, top: 0}}>
      <Defs />
      <g transform={`translate(${ox - fxX},${oy - fxY}) rotate(${Math.sin(u * 7) * 3 * swell})`}>
        <path d={sheet()} transform="translate(6,10)" fill="#000" opacity={0.35} />
        <path d={sheet()} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
        {buf.map((b, i) => {
          const v = i === 3 && changed ? bad[i] : b;
          const x = -OW / 2 + 55 + i * DX;
          const dy = Math.sin((x + OW / 2) / OW * 11 + t / 6) * 12 * swell;
          return <text key={i} x={x} y={20 + dy} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={56} fill={C.ink}>{v}</text>;
        })}
      </g>
    </svg>
  );
  const wash = u > 0 && u < 1;
  return <>
    <Svg>
      <Defs />
      <Sky h={560} />
      <Water h={560} t={t * (1 - 0.8 * clamp01((u - 0.9) / 0.1))} calm={0.8 * clamp01((u - 0.85) / 0.15)} />
      <Harbour x={330} y={820} s={0.72} breakwater={false} />
      <Ship x={1740} y={840} s={0.85} t={t} />
    </Svg>
    {S.on('six') ? <div style={{position: 'absolute', left: fxX, top: fxY, width: fxW, height: fxH, opacity: S.lin('six', 10)}}>{orderSvg}</div> : null}
    {/* waves: the open water washes over the order while it crosses, and only then */}
    {wash ? <Fx x={fxX} y={fxY} w={fxW} h={fxH} effects={[waves({colors: ['rgba(47,143,138,0)', 'rgba(60,127,174,0.42)', 'rgba(160,215,240,0.3)'], direction: 'horizontal', thickness: 20, gap: 8, amplitude: 4 + 16 * swell, wavelength: 170, phase: (t * 9) % 360, angle: 4, maskToSourceAlpha: true} as any)]}>
      {orderSvg}
    </Fx> : null}
    {S.on('s62') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><circle cx={ox - OW / 2 + 55 + 3 * DX} cy={oy + 2} r={58 * S.sp('s62')} fill="none" stroke={C.red} strokeWidth={7} /></svg> : null}
    <In at="six" x={100} y={250} from="up"><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text, whiteSpace: 'nowrap', background: 'rgba(8,16,26,0.86)', borderRadius: 12, padding: '8px 20px'}}>
      {buf.join(' ')}{S.on('looks') ? <span style={{color: C.dim}}>{'  →  '}<span style={{color: C.text}}>{bad.join(' ')}</span></span> : null}
    </div></In>
    <H at="t0">The water changes things</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0402 Add it up
/** A flat cargo barge, side view, deck at y; crates sit on it. */
export const Barge: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g>
    <path d={`M ${x0} ${y} L ${x1} ${y} L ${x1 + 60} ${y - 26} Q ${x1 + 40} ${y + 60} ${x1 - 20} ${y + 90} L ${x0 + 20} ${y + 90} Q ${x0 - 20} ${y + 60} ${x0} ${y} Z`} fill="url(#wHull)" stroke="#0b1118" strokeWidth={3} />
    <line x1={x0} y1={y} x2={x1} y2={y} stroke={C.brass} strokeWidth={3} />
    <path d={`M ${x0 + 10} ${y + 70} L ${x1 - 10} ${y + 70}`} stroke="#7a3340" strokeWidth={8} opacity={0.6} />
  </g>
);
/** The brass tally wheel: 256 notches; the value at the top pointer is `v`. lit 0 shows it dark and blank. */
export const TallyWheel: React.FC<{x: number; y: number; r: number; v: number; lit?: number; ring?: string; label?: string}> = ({x, y, r, v, lit = 1, ring, label}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r + 16} fill={lit ? 'url(#wBrass)' : '#4a4436'} stroke="#3b2c10" strokeWidth={4} />
    <g transform={`rotate(${-v * 360 / 256})`}>
      <circle r={r} fill={lit ? C.paper : '#3a3a36'} stroke="#8d7b56" strokeWidth={2} />
      {Array.from({length: 256}, (_, i) => <line key={i} x1={0} y1={-r} x2={0} y2={-r + (i % 16 === 0 ? 26 : i % 4 === 0 ? 14 : 8)} stroke={lit ? C.ink : '#5a5a54'} strokeWidth={i % 16 === 0 ? 3 : 1.2} transform={`rotate(${i * 360 / 256})`} />)}
      {r >= 150 ? [0, 64, 128, 192].map(k => <text key={k} x={0} y={-r + 56} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={lit ? '#6b5c3e' : '#5a5a54'} transform={`rotate(${k * 360 / 256})`}>{k}</text>) : null}
    </g>
    <path d={`M -14 ${-r - 30} L 14 ${-r - 30} L 0 ${-r + 4} Z`} fill={lit ? C.red : '#5a5a54'} stroke="#0b1118" strokeWidth={2} />
    <circle r={r * 0.42} fill={lit ? '#2a2015' : '#2a2a28'} stroke={ring || '#3b2c10'} strokeWidth={ring ? 7 : 3} />
    {lit ? <text x={0} y={r * 0.11} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={r * 0.32} fill={C.lamp}>{Math.round(v) % 256}</text> : null}
    {label ? <text x={0} y={r + 58} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>{label}</text> : null}
  </g>
);
export const CRATE_X = (i: number) => 230 + i * 118;
export const S0402: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const CK = V.checksum;
  const buf = CK.buf as number[], bad = CK.corrupt as number[];
  const run = CK.running as number[], runBad = CK.running_corrupt as number[];
  // crates swung aboard one at a time between "checksum" and "three hundred"; the wheel turns by each weight
  const kIn = clamp01((S.f - S.at('cs')) / Math.max(1, S.at('s300') - S.at('cs'))) * buf.length;
  const replay = S.on('s62');
  const kRe = clamp01(since(S, 's62') / 40) * buf.length;
  const k = replay ? kRe : kIn;
  const R = replay ? runBad : run;
  const i0 = Math.floor(k), fr = smooth(k - i0);
  const v = k <= 0 ? 0 : i0 >= buf.length ? R[buf.length - 1] : lerp(i0 > 0 ? R[i0 - 1] : 0, R[i0], fr);
  const done = k >= buf.length;
  const ok = done && !replay, red = done && replay;
  return <>
    <Svg>
      <Defs />
      <Water h={760} t={t} />
      <Barge x0={150} x1={930} y={760} />
      {buf.map((b, i) => {
        if (!replay && kIn <= i) return null;
        const w = replay && i === 3 ? bad[i] : b;
        const p = replay ? 1 : clamp01(kIn - i);
        const y = lerp(470, 718, smooth(p));
        return <g key={i}>
          {p < 1 ? <line x1={CRATE_X(i)} y1={420} x2={CRATE_X(i)} y2={y - 41} stroke="#8a97a3" strokeWidth={3} /> : null}
          <Crate x={CRATE_X(i)} y={y} w={104} h={82} label={w} ring={replay && i === 3 && S.on('s62', 10) ? C.red : undefined} />
        </g>;
      })}
      <TallyWheel x={1180} y={540} r={190} v={v} ring={ok ? C.green : red ? C.red : undefined} label="tally wheel, 256 notches" />
      {/* the manifest */}
      <g transform="translate(1500,300)">
        <rect x={0} y={0} width={340} height={250} rx={8} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} filter="url(#wShadow)" />
        <text x={170} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.ink} letterSpacing={3}>MANIFEST</text>
        <line x1={24} y1={62} x2={316} y2={62} stroke="#8d8574" strokeWidth={2} />
        <text x={30} y={110} fontFamily={HAND} fontWeight={700} fontSize={34} fill={C.blueInk}>crates: {buf.length}</text>
        <rect x={20} y={136} width={300} height={56} rx={6} fill={ok ? rgba(C.green, 0.3) : red ? rgba(C.red, 0.3) : 'none'} />
        <text x={30} y={176} fontFamily={HAND} fontWeight={700} fontSize={38} fill={C.blueInk}>total: {CK.cs8}</text>
        {ok ? <path d="M 270 166 l 12 12 l 22 -26" stroke={C.green} strokeWidth={6} fill="none" /> : null}
        {red ? <path d="M 272 150 l 30 30 m 0 -30 l -30 30" stroke={C.red} strokeWidth={6} /> : null}
      </g>
    </Svg>
    <Pane at="s300" x={100} y={250} s={32}><span style={{fontFamily: MONO}}>{buf.join(' + ')} = <b>{CK.sum}</b></span></Pane>
    <Pane at="wrap" x={100} y={322} s={32}>in 8 bits: <span style={{fontFamily: MONO}}>{CK.sum} − 256 = <b style={{color: C.lamp}}>{CK.cs8}</b></span></Pane>
    <Pane at="caught" x={1500} y={580} s={28} border={C.red}>with 62: <b style={{fontFamily: MONO}}>{CK.cs8_corrupt}</b>, caught</Pane>
    <Pane at="other" x={100} y={900} s={28}>also {CK.cs8}: <span style={{fontFamily: MONO}}>{'{'}{CK.also44[0].join(', ')}{'}'}, {'{'}{CK.also44[1].join(', ')}{'}'}</span></Pane>
    <Pane at="one256" x={1000} y={900} s={28}>random damage passes: 1 in 256</Pane>
    <H at="t0">Add it up</H>
  </>;
};

// ================================================================ S0403 Pause: does the sum see a swap?
export const S0403: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const CK = V.checksum;
  const buf = CK.buf as number[], sw = CK.swapped as number[];
  const p = S.ease('swap', 36);
  const lift = Math.sin(p * Math.PI);
  return <>
    <Svg>
      <Defs />
      <Water h={760} t={t} />
      <Barge x0={150} x1={930} y={760} />
      {buf.map((b, i) => {
        let x = CRATE_X(i), y = 718;
        if (i === 3) { x = lerp(CRATE_X(3), CRATE_X(4), p); y -= lift * 160; }
        if (i === 4) { x = lerp(CRATE_X(4), CRATE_X(3), p); y -= lift * 100; }
        return <Crate key={i} x={x} y={y} w={104} h={82} label={b} />;
      })}
      <TallyWheel x={1180} y={540} r={190} v={0} lit={0} label="tally wheel" />
    </Svg>
    <Pane at="swap" x={100} y={250} s={36}><span style={{fontFamily: MONO}}>{buf.join(' ')} → {sw.join(' ')}</span></Pane>
    <Pane at="q" x={100} y={330} s={34} border={C.brass}>checksum still {CK.cs8}?</Pane>
    <Ring x={1680} y={830} r={78} />
    <H at="t0">Pause: does the sum see a swap?</H>
  </>;
};

// ================================================================ S0404 Answer: no. Use a CRC.
const CR_X = (i: number) => 175 + i * 104;
export const S0404: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const CK = V.checksum;
  const runs: {bytes: number[]; steps: number[]; cue: string; res: string; ring: number[]}[] = [
    {bytes: CK.buf, steps: CK.crc_steps, cue: 'crc', res: CK.crc8, ring: []},
    {bytes: CK.swapped, steps: CK.crc_steps_swapped, cue: 'swapc', res: CK.crc8_swapped, ring: [3, 4]},
    {bytes: CK.cancel, steps: CK.crc_steps_cancel, cue: 'cancel', res: CK.crc8_cancel, ring: [2, 3]},
  ];
  // each run: unwind to 0 for UN frames, then wind the six crates on in order
  const UN = 10;
  const st = [S.at('crc', 12), S.at('swapc'), S.at('cancel')];
  const en = [S.at('order', 6), Math.min(S.at('swapc') + 52, S.at('cancel') - 4), Math.min(S.at('cancel') + 60, S.at('bursts') - 2)];
  const ph = S.f >= st[2] ? 2 : S.f >= st[1] ? 1 : S.f >= st[0] ? 0 : -1;
  let state = 0, kw = -1, shown = 0;
  if (ph >= 0) {
    const R = runs[ph], prevEnd = ph > 0 ? parseInt(runs[ph - 1].res, 16) : 0;
    const local = S.f - st[ph], wind0 = ph > 0 ? UN : 0, span = Math.max(12, en[ph] - st[ph] - wind0);
    if (local < wind0) state = lerp(prevEnd, 0, smooth(local / wind0));
    else {
      kw = clamp01((local - wind0) / span) * R.bytes.length;
      const i0 = Math.floor(kw), fr = smooth(kw - i0);
      // forward turn for each crate: from the last state to the next, always clockwise
      const cum = [0]; R.steps.forEach((v, i) => cum.push(cum[i] + (((v - (i ? R.steps[i - 1] : 0)) % 256) + 256) % 256));
      state = i0 >= R.bytes.length ? cum[R.bytes.length] : lerp(cum[i0], cum[i0 + 1], fr);
      shown = i0 > 0 ? R.steps[Math.min(i0, R.bytes.length) - 1] : 0;
    }
    if (kw < 0) shown = S.f - st[ph] < UN / 2 ? prevEnd : 0;
  }
  const doneOf = (p: number) => S.f >= en[p];
  // what stands on deck: the swap first, then the cancelling pair, then each order the capstan winds
  const deck = ph >= 0 ? runs[ph].bytes : S.on('five') ? CK.cancel : CK.swapped;
  const ringIdx = ph >= 0 ? runs[ph].ring : S.on('five') ? [2, 3] : [3, 4];
  const cur = kw >= 0 && kw < deck.length ? Math.floor(kw) : -1;
  const capO = S.ease('crc', 16);
  const CAPX = 1000, CAPY = 520;
  return <>
    <Svg>
      <Defs />
      <Water h={800} t={t} />
      <Barge x0={110} x1={760} y={800} />
      {deck.map((b, i) => {
        const lift = i === cur ? Math.sin(Math.PI * (kw - cur)) * 40 : 0;
        const wound = kw >= 0 && i < kw - 0.999;
        return <Crate key={i} x={CR_X(i)} y={760 - lift} w={92} h={76} label={b} tint={wound ? '#a3814f' : undefined} ring={ringIdx.includes(i) ? C.brass : undefined} />;
      })}
      {/* the rope from the capstan to the crate being wound on */}
      {cur >= 0 ? <path d={`M ${CAPX - 160} ${CAPY + 120} Q ${(CAPX - 160 + CR_X(cur)) / 2} ${CAPY + 220} ${CR_X(cur)} ${760 - 38 - Math.sin(Math.PI * (kw - cur)) * 40}`} fill="none" stroke="#c9b48a" strokeWidth={5} /> : null}
      {/* the capstan: each crate turns the drum by an amount that depends on where it already stands */}
      {capO > 0 ? <g transform={`translate(${CAPX},${CAPY})`} opacity={capO}>
        <circle r={210} fill="url(#wBrass)" stroke="#3b2c10" strokeWidth={4} />
        <g transform={`rotate(${-state * 360 / 256})`}>
          <circle r={188} fill="#2a2015" />
          {Array.from({length: 16}, (_, i) => <g key={i} transform={`rotate(${i * 22.5})`}><rect x={-8} y={-188} width={16} height={50} rx={4} fill="#8a6a2c" /><text x={0} y={-112} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.lamp}>{hx(i * 16)}</text></g>)}
          <circle r={74} fill="url(#wBrass)" stroke="#3b2c10" strokeWidth={3} />
        </g>
        <path d="M -16 -238 L 16 -238 L 0 -198 Z" fill={C.red} stroke="#0b1118" strokeWidth={2} />
        <rect x={-74} y={-28} width={148} height={56} rx={8} fill="#0b1118" />
        <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill={C.lamp}>0x{hx(shown)}</text>
        <text x={0} y={262} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.dim}>capstan: CRC-8</text>
      </g> : null}
      {/* the old tally wheel beside it stays calm on 44 */}
      <TallyWheel x={1620} y={500} r={130} v={CK.cs8} label="the sum" />
    </Svg>
    <Pane at="inv" x={1450} y={720} s={28}>swapped: <b style={{fontFamily: MONO}}>{CK.cs8}</b></Pane>
    <Pane at="five" x={1450} y={790} s={28}>+5 here, −5 there: <b style={{fontFamily: MONO}}>{CK.cs8}</b></Pane>
    <In at="crc" d={10} x={100} y={250} from="up"><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, background: 'rgba(8,16,26,0.86)', borderRadius: 12, padding: '8px 20px', whiteSpace: 'nowrap'}}>
      CRC-8 (polynomial <M>0x07</M>):{runs.map((r, p) => doneOf(p) ? <span key={p} style={{marginLeft: 12}}>{p ? '→ ' : ''}<b style={{fontFamily: MONO, color: p ? C.green : C.lamp}}>{r.res}</b>{p ? <span style={{color: C.dim}}> {p === 1 ? '(swap)' : '(±5)'}</span> : null}</span> : null)}
    </div></In>
    <Pane at="bursts" x={100} y={935} s={28} border={C.green}>all {n(CK.bursts_tested)} bursts of up to 8 bits: caught</Pane>
    <H at="t0">Answer: no. Use a CRC.</H>
  </>;
};

// ================================================================ S0405 A fingerprint
export const S0405: React.FC = () => {
  const S = useS();
  const Hh = V.hash;
  const retie = S.on('change') ? clamp01(since(S, 'change', 8) / 40) : 0;
  const bits = Hh.diff_bits as number[];
  const lit = S.on('half') ? clamp01(since(S, 'half') / 40) : 0;
  const bitOf = (hex: string, i: number) => (parseInt(hex[i >> 2], 16) >> (3 - (i & 3))) & 1;
  const ver = retie >= 0.5 ? '8' : '7';
  return <>
    <Svg>
      <Defs />
      {/* the chart roll the cord is tied for */}
      <g transform="translate(120,470)">
        <rect x={0} y={-50} width={220} height={100} rx={50} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
        <ellipse cx={220} cy={0} rx={18} ry={50} fill="#d8ccb0" stroke="#8d8574" strokeWidth={2} />
        <text x={104} y={12} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill={C.blueInk}>charts v1.<tspan fill={retie >= 0.5 ? C.red : C.blueInk}>{ver}</tspan></text>
      </g>
      <KnotCord x={420} y={470} hex={Hh.a} to={Hh.b} retie={retie} gap={88} diffColor={C.red} o={S.ease('digest', 20)} />
      {/* 256 bit-cells */}
      <g transform="translate(176,700)" opacity={S.ease('change', 20, 40)}>
        {Array.from({length: 256}, (_, i) => {
          const c = i % 64, r = Math.floor(i / 64), on = bits.includes(i) && lit * bits.length > bits.indexOf(i);
          return <rect key={i} x={c * 24.5} y={r * 30} width={21} height={26} rx={3} fill={on ? C.red : bitOf(retie >= 0.5 ? Hh.b_full : Hh.a_full, i) ? '#4a6078' : '#22344a'} stroke="#0b1118" strokeWidth={1} />;
        })}
      </g>
    </Svg>
    <Pane at="digest" x={100} y={250} s={30}><span style={{fontFamily: MONO}}>SHA-256("charts v1.7") = <b style={{color: C.lamp}}>{Hh.a}…</b></span></Pane>
    <Pane at="change" d={30} x={100} y={318} s={30}><span style={{fontFamily: MONO}}>SHA-256("charts v1.8") = <b style={{color: C.red}}>{Hh.b}…</b></span></Pane>
    <Pane at="half" x={176} y={840} s={30}><b style={{color: C.red}}>{Hh.bits_differ}</b> of {Hh.of} bits differ</Pane>
    <In at="finger" x={1330} y={840} from="fade"><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>a fingerprint, not an alarm</div></In>
    {S.on('match') ? <Pane at="match" x={1330} y={900} s={28} border={C.red}>digests don't match: something changed</Pane> : null}
    <H at="t0">A fingerprint</H>
  </>;
};
