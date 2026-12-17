// Scenes for section 2: A logging module (S2-1, S2-2, S2-3)
import React from 'react';
import {linearProgressivePixelate} from '@remotion/effects/linear-progressive-pixelate';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Pipe, Joint, Drop, Gauge, Laptop, Coupling, Stub, Scope, pulsePath, lerp, clamp01, mix} from '../motifs';

// a small blue module (SVG)
const Mod: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; label?: string; s?: number}> = ({x, y, w = 300, h = 62, o = 1, label, s = 28}) => o <= 0 ? null : (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={rgba(C.blue, 0.16)} stroke={C.blue} strokeWidth={3.5} />
    {label ? <text x={x + w / 2} y={y + h / 2 + s * 0.35} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={s} fontWeight={700}>{label}</text> : null}
  </g>
);

// S2-1: a manifold that gains branches while its outlet stays one size; the picture coarsens down the pipe
export const F06: React.FC = () => {
  const S = useS();
  const MX = 780, OY = 520;
  const two = [420, 620], more = [320, 520, 720];
  const dev = S.ease('0.84s', 16);
  const glass = S.ease('5.20s', 14);
  const inside = S.ease('10.88s', 14);
  const push = S.ease('13.76s', 18);
  const grow = S.ease('16.88s', 20);
  const crowd = S.ease('19.00s', 20);
  const cal = S.ease('20.92s', 16);
  const back = S.ease('24.40s', 24);
  const mTop = lerp(400, 300, grow), mBot = lerp(640, 740, grow);
  const outW = lerp(12, 5, back);
  // pixelate window
  const pxOn = S.on('26.72s') && !S.on('30.96s');
  const blk = Math.max(1, Math.min(56, lerp(1, 56, S.lin('26.72s', 30))));
  const strip = S.ease('26.32s', 14);
  const stripGone = S.ease('30.96s', 8);
  const blocks = S.ease('29.44s', 12);
  const SX = 860, SYY = 462, SW = 700, SH = 116;
  const mini = (k: number) => (
    <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, background: '#11151c'}}>
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} style={{position: 'absolute', left: 20 + i * 136, top: 14, width: 118, height: 88, borderRadius: 10, background: rgba(C.blue, 0.35), border: `3px solid ${C.blue}`}}>
          <div style={{position: 'absolute', left: 10, top: 12, width: 60, height: 10, borderRadius: 5, background: [C.gold, C.lilac, C.teal, C.gold, C.rose][i]}} />
          <div style={{position: 'absolute', left: 10, top: 34, width: 90, height: 10, borderRadius: 5, background: C.text}} />
          <div style={{position: 'absolute', left: 10, top: 56, width: 44, height: 18, borderRadius: 5, background: [C.lilac, C.teal, C.gold, C.rose, C.lilac][i]}} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 0, top: 0, width: k, height: 1}} />
    </div>
  );
  return (
    <>
      <H color={C.blue} at={0}>The pipe looks smaller</H>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.08 * back})`, transformOrigin: `60px ${OY}px`}}>
        <Svg>
          {/* the device and its modules */}
          <g opacity={dev}>
            <rect x={110} y={260} width={600} height={540} rx={26} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={4} />
            {two.map((y, i) => <Mod key={i} x={240} y={y - 31} />)}
          </g>
          {more.map((y, i) => <g key={i} transform={`translate(${(1 - S.ease('16.88s', 16, i * 4)) * -200},0)`}><Mod x={240} y={y - 31} o={S.ease('16.88s', 16, i * 4)} /></g>)}
          {/* sight glass in the left wall */}
          {glass > 0 ? <g opacity={glass}>
            <circle cx={110} cy={OY} r={58} fill={C.bg} stroke={C.slate} strokeWidth={6} />
            <circle cx={110} cy={OY} r={46} fill={rgba(C.blue, 0.08 + 0.12 * inside)} stroke={rgba(C.slate, 0.6)} strokeWidth={2} />
            {inside > 0 ? <g opacity={inside}>{[-22, 0, 22].map(dy => <rect key={dy} x={80} y={OY + dy - 8} width={60} height={16} rx={4} fill={rgba(C.blue, 0.5)} stroke={C.blue} strokeWidth={2} />)}</g> : null}
          </g> : null}
          {/* the manifold, branches, outlet */}
          {push > 0 ? <g opacity={push}>
            {[...two, ...(grow > 0 ? more : [])].map((y, i) => <Pipe key={i} d={`M540,${y} L${MX},${y}`} w={22} o={i < 2 ? 1 : grow} />)}
            <Pipe d={`M${MX},${mTop} L${MX},${mBot}`} w={40} />
            <Joint x={MX} y={mTop + 4} w={40} /><Joint x={MX} y={mBot - 4} w={40} />
            <path d={`M${MX + 20},${OY} L1520,${OY}`} stroke={C.copper} strokeWidth={outW} strokeLinecap="round" />
            {/* queued drops */}
            {Array.from({length: Math.round(lerp(2, 7, crowd))}, (_, i) => <Drop key={i} x={MX} y={mTop + 30 + i * ((mBot - mTop - 50) / 6)} s={0.55} />)}
          </g> : null}
          <Laptop x={1620} y={OY - 6} s={1.05} o={push} />
          {grow > 0 ? <g opacity={grow}>
            <Gauge x={MX} y={mTop - 44} r={32} v={lerp(0.15, 0.92, crowd)} band={[0.75, 1, C.red]} />
          </g> : null}
          {/* calipers on the outlet */}
          {cal > 0 ? <g opacity={cal * (1 - stripGone * 0)}>
            <rect x={1180} y={OY - 150} width={16} height={300} rx={4} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
            <path d={`M1196,${OY - lerp(110, 8, cal)} L1260,${OY - lerp(110, 8, cal)} M1196,${OY + lerp(110, 8, cal)} L1260,${OY + lerp(110, 8, cal)}`} stroke={C.slate} strokeWidth={6} />
          </g> : null}
        </Svg>
      </div>
      {/* the strip: the device's inside sent down the outlet, coarsening towards the laptop */}
      {strip > 0 && stripGone < 1 ? (
        <div style={{position: 'absolute', left: SX, top: SYY, width: SW, height: SH, transform: `translateX(${(1 - strip) * -200}px)`}}>
          <Fx x={0} y={0} w={SW} h={SH} effects={pxOn ? [linearProgressivePixelate({start: [0, 0.5], end: [1, 0.5], startBlockSize: 1, endBlockSize: blk})] : []}>
            {mini(0)}
          </Fx>
          {stripGone > 0 ? <div style={{position: 'absolute', inset: 0, background: C.bg, opacity: stripGone}} /> : null}
        </div>
      ) : null}
      {blocks > 0 ? <div style={{position: 'absolute', left: 1666, top: OY - 53, width: 158, height: 90, opacity: blocks, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(2, 1fr)'}}>
        {[C.blue, '#3b5f93', C.blue, '#5a6c8c', '#3b5f93', C.blue, '#6e7fa0', '#3b5f93'].map((c, i) => <div key={i} style={{background: c}} />)}
      </div> : null}
      <Lb at="5.20s" x={60} y={600} s={26} c={C.slate} out="13.76s">see inside</Lb>
      <Lb at="9.44s" x={160} y={830} s={28} c={C.blue}><span style={{padding: '8px 16px', border: `2.5px dashed ${C.blue}`, borderRadius: 10}}>next feature</span></Lb>
      <Lb at="13.76s" x={1550} y={OY + 80} s={26} c={C.copper} out="24.40s">serial port</Lb>
      <Lb at="20.92s" x={1120} y={OY - 210} s={28} c={C.slate} out="26.32s">same width as before</Lb>
      <Cap at="24.40s" x={110} y={900} s={38} c={C.text}>as the system gets bigger, the pipe looks smaller</Cap>
      <Lb at="26.32s" x={SX} y={OY + 82} s={26} c={C.dim} out="30.96s">a complete mind meld …</Lb>
      <Lb at="29.44s" x={1580} y={OY + 96} s={26} c={C.copper}>… a serial port</Lb>
      <Illus x={1600} y={250} t="illustration" at="5.20s" />
    </>
  );
};

// S2-2: the ghost of the on-time pulse train, and the drift between them
export const F07: React.FC = () => {
  const S = useS();
  const SX = 160, SY = 340, SW = 1600, SH = 400, LO = 300, HI = 120;
  const starts = [100, 400, 700, 1000, 1300], PW = 130;
  const train = S.ease('3.36s', 24);
  const ghost = S.ease('6.88s', 12);
  const stretch = S.ease('14.32s', 16) * 90;
  const late = S.ease('16.80s', 18) * 90;
  const back = S.ease('29.60s', 20);
  const st = stretch * (1 - back), lt = late * (1 - back);
  const real: [number, number][] = starts.map((a, i) => i === 0 ? [a, a + PW] : i === 1 ? [a, a + PW + st] : [a + lt, a + PW + lt]);
  const gapGlow = S.on('25.84s') ? 1 + 0.8 * clamp01(1 - Math.abs(S.f - S.at('25.84s') - 8) / 8) : 1;
  const logDrop = S.ease('9.44s', 16);
  const toggle = S.ease('21.68s', 14);
  const off = S.ease('29.60s', 10);
  return (
    <>
      <H color={C.gold} at={0}>Logging takes time</H>
      <Svg>
        <g opacity={S.ease('3.36s', 14)}>
          <Scope x={SX} y={SY} w={SW} h={SH} label="task">
            <clipPath id="f07c"><rect x={0} y={0} width={SW * train} height={SH} /></clipPath>
            {ghost > 0 ? <path d={pulsePath(starts.map(a => [a, a + PW] as [number, number]), 0, SW, LO, HI)} fill="none" stroke={rgba(C.gold, 0.35)} strokeWidth={10} opacity={ghost} strokeLinejoin="round" /> : null}
            {/* gold gaps between ghost and real edges */}
            {lt > 1 ? starts.slice(2).map((a, i) => <rect key={i} x={a} y={HI} width={lt} height={LO - HI} fill={rgba(C.gold, Math.min(0.9, 0.3 * gapGlow))} />) : null}
            {st > 1 ? <rect x={400 + PW} y={HI} width={st} height={LO - HI} fill={rgba(C.gold, Math.min(0.9, 0.3 * gapGlow))} /> : null}
            <path d={pulsePath(real, 0, SW, LO, HI)} fill="none" stroke={C.gold} strokeWidth={5} clipPath="url(#f07c)" strokeLinejoin="round" />
            {starts.map((a, i) => <line key={i} x1={a} y1={LO + 18} x2={a} y2={LO + 42} stroke={C.gold} strokeWidth={4} opacity={S.ease('5.04s', 8, i * 2)} />)}
          </Scope>
        </g>
        {/* the toggle */}
        {toggle > 0 ? <g opacity={toggle} transform="translate(1500,810)">
          <rect x={0} y={0} width={110} height={56} rx={28} fill={mix(rgba(C.blue, 0.5), rgba(C.slate, 0.2), off)} stroke={mix(C.blue, C.slate, off)} strokeWidth={3} />
          <circle cx={lerp(82, 28, off)} cy={28} r={21} fill={C.text} />
        </g> : null}
      </Svg>
      {logDrop > 0 ? <div style={{position: 'absolute', left: SX + 400 + 8, top: lerp(250, SY + HI + 20, logDrop), opacity: clamp01(logDrop * 2) * (1 - back), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.bg, background: C.blue, borderRadius: 8, padding: '4px 10px'}}>Log(…)</div> : null}
      <Lb at="6.88s" x={SX + 1300 + 20} y={SY + 50} s={28} c={rgba(C.gold, 0.8)} out="9.44s">on time</Lb>
      <Lb at="16.80s" x={SX + 1420} y={SY + 16} s={30} c={C.gold} out="29.60s">late</Lb>
      <Cap at="18.32s" x={SX} y={250} s={38} c={C.text}>logging can slow a processor down a lot</Cap>
      <Lb at="21.68s" x={1180} y={820} s={30} c={C.text}>logging {S.on('29.60s') ? 'off' : 'on'}</Lb>
      <Cap at="31.76s" x={SX} y={830} s={40} c={C.green}>the logging was part of the bug</Cap>
      <Illus x={SX} y={SY + SH + 16} t="illustration" at="3.36s" />
    </>
  );
};

// S2-3: three bays; everyone else's chatter as static on the shared line
export const F08: React.FC = () => {
  const S = useS();
  const BY = 240, BH = 720;
  const bays = [[100, '1'], [680, '2'], [1260, '3']] as const;
  // bay 1: pipes threaded on in turn
  const names: [string, string, boolean][] = [['8.80s', 'serial port', false], ['9.92s', 'debug packet, network', false], ['11.84s', 'RAM buffer, read over JTAG', false], ['15.04s', 'development kit only', true]];
  let cur = -1; names.forEach(([k], i) => { if (S.on(k)) cur = i; });
  // bay 2
  const subs = ['Comms', 'Display', 'System', 'Sensor', 'Firmware update'];
  const open = S.ease('21.68s', 10) * (1 - S.ease('23.12s', 8));
  const noiseOn = S.on('21.68s') && !S.on('23.12s');
  const nAmt = Math.min(0.9, Math.max(0, lerp(0, 0.9, S.lin('21.68s', 16))));
  const red = S.ease('24.44s', 14);
  const STX = 1000, STY = 300, STW = 220, STH = 520;
  return (
    <>
      <H color={C.teal} at={0}>Three requirements</H>
      <Svg>
        {bays.map(([x, n], i) => {
          const p = S.ease('3.04s', 16, i * 5);
          return p > 0 ? <g key={n} opacity={p}>
            <rect x={x} y={BY} width={560} height={BH} rx={22} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={3} />
            <circle cx={x + 40} cy={BY + 40} r={24} fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={3} />
            <Tx x={x + 40} y={BY + 50} s={28} c={C.teal}>{n}</Tx>
          </g> : null;
        })}
        {/* bay 1 */}
        <g opacity={S.ease('6.24s', 14)}>
          <Coupling x={380} y={370} s={0.72} w={150} spin={cur + S.lin(names[Math.max(0, cur)][0], 10)} />
        </g>
        {names.map(([k, , dash], i) => <Stub key={k} x={380} y={370 + 108} len={90} s={1} dash={dash} o={S.ease(k, 10)} slide={i < names.length - 1 ? S.ease(names[i + 1][0], 8) : 0} />)}
        {/* bay 2: taps and the shared readout strip */}
        {subs.map((n, i) => {
          const y = 330 + i * 100;
          const p = S.ease('18.64s', 12, i * 3);
          if (p <= 0) return null;
          const isD = n === 'Display';
          const lit = isD ? 1 : open;
          return (
            <g key={n} opacity={p}>
              <Pipe d={`M920,${y} L${STX},${y}`} w={16} bore={lit > 0.5 ? (isD ? C.blue : C.dim) : C.bg} />
              <g transform={`translate(910,${y})`}>
                <rect x={-14} y={-14} width={28} height={28} rx={5} fill={C.panel} stroke={C.slate} strokeWidth={3} />
                <line x1={0} y1={0} x2={0} y2={-26} stroke={C.slate} strokeWidth={4} transform={`rotate(${lerp(-90, 0, lit)})`} />
              </g>
              <text x={882} y={y + 9} textAnchor="end" fill={isD ? C.blue : C.text} fontFamily={FONT} fontSize={n.length > 10 ? 24 : 28} fontWeight={700}>{n}</text>
            </g>
          );
        })}
      </Svg>
      {/* the readout strip, its own small layer: whiteNoise while the four other taps are open */}
      {S.on('18.64s') ? <div style={{position: 'absolute', left: STX, top: STY, width: STW, height: STH, opacity: S.ease('18.64s', 12)}}>
        <Fx x={0} y={0} w={STW} h={STH} effects={noiseOn ? [whiteNoise({amount: nAmt, seed: Math.floor(S.f / 2)})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#0d1015', border: `2px solid ${C.line}`, borderRadius: 12}} />
        </Fx>
        {!noiseOn ? [0, 1, 2].map(i => (
          <div key={i} style={{position: 'absolute', left: 14, top: 40 + i * 70, ...{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue}}}>Display ▸ …</div>
        )) : null}
        {red > 0 ? <div style={{position: 'absolute', left: 14, top: 300, opacity: red, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.red}}>Sensor ▸ !!!</div> : null}
      </div> : null}
      {/* bay 1 list */}
      {names.map(([k, n, dash], i) => (
        <Lb key={k} at={k} x={140} y={620 + i * 64} s={28} c={i === cur ? C.text : C.dim}>
          <span style={{borderBottom: dash ? `2px dashed ${C.dim}` : undefined}}>{n}</span>
        </Lb>
      ))}
      <Cap at="15.04s" x={140} y={890} s={30} c={C.teal}>1 · any implementation underneath</Cap>
      <Cap at="24.44s" x={720} y={890} s={30} c={C.teal}>2 · per subsystem</Cap>
      <Illus x={1010} y={836} t="for example" at="18.64s" />
      <Bay3 />
    </>
  );
};

const Bay3: React.FC = () => {
  const S = useS();
  const X = 1380, Y0 = 790, Y1 = 360;
  const markY = (i: number) => lerp(Y0, Y1, i / 4);
  const sc = S.ease('27.60s', 16);
  const det = S.ease('29.84s', 16);
  const crit = S.ease('32.40s', 14);
  return (
    <>
      <Svg>
        {sc > 0 ? <g opacity={sc}>
          <line x1={X} y1={Y0 + 20} x2={X} y2={Y1 - 20} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map(i => <line key={i} x1={X - 22} y1={markY(i)} x2={X + 22} y2={markY(i)} stroke={i === 4 ? C.red : C.slate} strokeWidth={5} />)}
        </g> : null}
        {det > 0 ? [0, 1].map(i => <Drop key={i} x={lerp(1760, X + 50, det)} y={markY(i) - 4} s={0.6} o={det} />) : null}
        {crit > 0 ? <Drop x={lerp(1760, X + 50, crit)} y={markY(4) - 4} s={0.7} c={C.red} o={crit} /> : null}
      </Svg>
      <Lb at="27.60s" x={X - 90} y={Y0 - 16} s={24} c={C.dim}>low</Lb>
      <Lb at="27.60s" x={X - 94} y={Y1 - 16} s={24} c={C.red}>high</Lb>
      <Lb at="29.84s" d={10} x={X + 90} y={markY(1) - 16} s={26} c={C.blue}>Display details ✓ shown</Lb>
      <Lb at="32.40s" d={10} x={X + 90} y={markY(4) - 16} s={26} c={C.red}>critical, elsewhere ✓ shown</Lb>
      <Cap at="32.40s" x={1300} y={890} s={30} c={C.teal}>3 · by priority</Cap>
    </>
  );
};
