// Scenes for section 2: From datasheets to a board (S2-1 braid, S2-2 schematic, S2-3 drawing to desk, S2-4 the pad)
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Board, DevKit, Chip, Paper, Lines, Draw, Tick, Cross, Tx, Cursor, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';

// ================================================================ S2-1 Two teams, one timeline
const SHEET = (x: number, y: number, n: number, p: number, label: string) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const a = (i - (n - 1) / 2) * 14 * p;
      return (
        <g key={i} transform={`translate(${x},${y + 60}) rotate(${a}) translate(0,-60)`} opacity={clamp01(p * 2)}>
          <rect x={-46} y={-60} width={92} height={120} rx={6} fill={PAPER} stroke={INK2} strokeWidth={2} />
          {[0, 1, 2, 3, 4].map(j => <line key={j} x1={-32} y1={-38 + j * 18} x2={28 - (j % 2) * 16} y2={-38 + j * 18} stroke={rgba(INK, 0.3)} strokeWidth={5} />)}
        </g>
      );
    })}
    <Tx x={x} y={y + 108} s={26} c={C.dim} o={p}>{label}</Tx>
  </g>
);
export const F07: React.FC = () => {
  const S = useS();
  const Y = 600, X0 = 100, X1 = 1820;
  const draw = S.ease('0.88s', 50);
  const thick = S.ease('26.88s', 16);
  const strand = (sg: number, upto: number) => {
    const pts: string[] = [];
    for (let x = X0; x <= lerp(X0, X1, upto); x += 8) pts.push(`${pts.length ? 'L' : 'M'}${x},${Y + sg * 20 * Math.sin((x - X0) / 55)}`);
    return pts.join(' ');
  };
  const fan1 = S.ease('4.60s', 16), fan2 = S.ease('5.28s', 16);
  const parts = [[300, 'processor'], [430, ''], [560, 'least understood']] as [number, string][];
  const drop = S.ease('6.52s', 18);
  const kit = S.sp('9.88s', 0, {damping: 13});
  const risky = [S.ease('13.24s', 12), 0, S.ease('14.08s', 12)];
  const sch = S.ease('16.96s', 30);
  const weeks = S.ease('18.72s', 24);
  const hunt = S.on('21.63s') ? S.lin('21.63s', S.at('25.80s') - S.at('21.63s')) : 0;
  const filt = ['22.96s', '23.88s', '24.52s', '25.16s'].filter(k => S.on(k)).length;
  const beads: [string, string, string][] = [['s5', 'compiler + debugger', 'cc'], ['s6', 'debug output', '>_'], ['s7', 'try the peripherals', 'I/O'], ['s8', 'algorithm sandbox', 'f(x)']];
  return (
    <>
      <H color={C.slate} at="0.30s">Two teams, one timeline</H>
      <Svg>
        {/* datasheets and reference designs above the slate strand */}
        {fan1 > 0 ? SHEET(250, 270, 4, fan1, 'datasheets') : null}
        {fan2 > 0 ? SHEET(520, 270, 3, fan2, 'reference designs') : null}
        {/* the three parts hooked on */}
        {drop > 0 ? parts.map(([x], i) => {
          const y = lerp(330, 515, drop);
          return (
            <g key={i}>
              <line x1={x} y1={y + 30} x2={x} y2={Y} stroke={C.slate} strokeWidth={3} opacity={drop} />
              {risky[i] > 0 ? <rect x={x - 46} y={y - 46} width={92} height={92} rx={14} fill={rgba(C.gold, 0.2 * risky[i])} stroke={C.gold} strokeWidth={4} opacity={risky[i]} /> : null}
              <Chip x={x} y={y} w={56} h={56} pins={3} o={clamp01(drop * 2)} />
            </g>
          );
        }) : null}
        {/* you in the room */}
        {S.on('8.48s') ? <Draw d={`M${600},${Y} C${640},${470} ${520},${430} ${440},${470}`} p={S.ease('8.48s', 16)} c={C.blue} w={4} len={500} /> : null}
        {/* dev kit on the blue strand, tied to the risky parts */}
        {S.on('9.88s') ? (
          <g transform={`translate(0,${(1 - kit) * 40})`} opacity={clamp01(kit * 2)}>
            <line x1={430} y1={Y} x2={430} y2={720} stroke={C.blue} strokeWidth={3} />
            <DevKit x={430} y={770} s={1.1} />
          </g>
        ) : null}
        {risky[0] > 0 ? <Draw d={`M300,560 C260,660 330,740 360,760`} p={risky[0]} c={C.gold} w={3} len={400} /> : null}
        {risky[2] > 0 ? <Draw d={`M560,560 C600,660 530,740 500,760`} p={risky[2]} c={C.gold} w={3} len={400} /> : null}
        {/* the schematic */}
        {sch > 0 ? (
          <g opacity={clamp01(sch * 2)}>
            <rect x={840} y={250} width={400} height={270} rx={10} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={3} />
            <Draw d="M880,300 L960,300 L960,380 L1060,380 M1060,340 L1060,420 L1160,420 L1160,320 L1210,320 M900,460 L1000,460 L1000,380 M1110,470 L1200,470" p={sch} c={C.slate} w={3} len={1600} />
            <rect x={1040} y={350} width={60} height={60} rx={6} fill="none" stroke={C.slate} strokeWidth={3} opacity={sch} />
            <line x1={840} y1={Y + 40} x2={lerp(1240, 1500, weeks)} y2={Y + 40} stroke={C.slate} strokeWidth={4} opacity={weeks} />
          </g>
        ) : null}
        {/* hunting: a grid of candidate parts */}
        {S.on('21.63s') ? (
          <g opacity={S.ease('21.63s', 10)}>
            {Array.from({length: 10}, (_, i) => {
              const gx = 1340 + (i % 5) * 92, gy = 290 + Math.floor(i / 5) * 100;
              const out = i % 3 === (filt % 3) && filt > 0 && i > filt * 2;
              return <Chip key={i} x={gx} y={gy} w={46} h={46} pins={2} o={i < 10 - filt * 2 ? 1 : 0.25} c={out ? C.slate : C.slate} />;
            })}
            <Cursor x={lerp(1330, 1740, (Math.sin(hunt * Math.PI * 5) + 1) / 2)} y={lerp(300, 400, hunt)} s={0.9} />
          </g>
        ) : null}
        {/* the braid */}
        <path d={strand(1, draw)} fill="none" stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
        <path d={strand(-1, draw)} fill="none" stroke={C.blue} strokeWidth={8 + 6 * thick} strokeLinecap="round" />
        {/* beads */}
        {beads.map(([k, , g], i) => {
          const p = S.sp(k, 0, {damping: 12});
          if (!S.on(k)) return null;
          const x = 860 + i * 260;
          return (
            <g key={k} opacity={clamp01(p * 2)} transform={`translate(${x},${Y}) scale(${0.6 + 0.4 * p})`}>
              <circle r={40} fill={mix(C.bg, C.blue, 0.35)} stroke={C.blue} strokeWidth={5} />
              <Tx x={0} y={10} s={26} c={C.text} mono>{g}</Tx>
            </g>
          );
        })}
      </Svg>
      <Lb at="2.52s" x={1600} y={Y - 80} w={220} s={28} c={C.slate} right out="16.20s">hardware team</Lb>
      <Lb at="2.52s" x={1600} y={Y + 40} w={220} s={28} c={C.blue} right out="16.20s">software team</Lb>
      <Lb at="13.24s" x={170} y={410} s={26} c={C.gold}>riskiest</Lb>
      <Lb at="9.88s" d={4} x={330} y={840} w={200} s={26} c={C.slate} center>dev kit</Lb>
      <Lb at="18.72s" x={1260} y={Y + 52} s={26} c={C.slate} out="21.63s">weeks</Lb>
      <Lb at="16.96s" x={840} y={204} s={26} c={C.slate}>schematic</Lb>
      {S.on('21.63s') ? (
        <div style={{position: 'absolute', left: 1300, top: 470, width: 520, display: 'flex', gap: 10, flexWrap: 'wrap'}}>
          {['function', 'price', 'size', 'temperature'].slice(0, filt).map(t => <Pill key={t} c={C.gold} s={24}>{t}</Pill>)}
        </div>
      ) : null}
      {beads.map(([k, t], i) => <Lb key={k} at={k} d={4} x={860 + i * 260 - 125} y={Y + 60} w={250} s={27} c={C.blue} center wrap>{t}</Lb>)}
    </>
  );
};

// ================================================================ S2-2 What you take from the schematic
const PPINS = 8;
const SchemSheet: React.FC<{scan: number}> = ({scan}) => (
  <svg width={1100} height={760} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={0} width={1100} height={760} rx={14} fill="#1b1f27" stroke={C.line} strokeWidth={3} />
    {/* parts and nets around the processor */}
    {[[120, 140], [120, 300], [120, 460], [120, 620], [960, 140], [960, 620], [820, 680], [300, 690]].map(([x, y], i) => (
      <g key={i}>
        {i % 3 === 0 ? <path d={`M${x - 40},${y} l15,0 l6,-12 l12,24 l12,-24 l12,24 l6,-12 l15,0`} fill="none" stroke={C.slate} strokeWidth={3} />
          : i % 3 === 1 ? <g><line x1={x - 40} y1={y} x2={x - 6} y2={y} stroke={C.slate} strokeWidth={3} /><line x1={x - 6} y1={y - 18} x2={x - 6} y2={y + 18} stroke={C.slate} strokeWidth={4} /><line x1={x + 6} y1={y - 18} x2={x + 6} y2={y + 18} stroke={C.slate} strokeWidth={4} /><line x1={x + 6} y1={y} x2={x + 40} y2={y} stroke={C.slate} strokeWidth={3} /></g>
          : <rect x={x - 40} y={y - 26} width={80} height={52} rx={4} fill="none" stroke={C.slate} strokeWidth={3} />}
      </g>
    ))}
    <path d="M160,140 L330,140 L330,240 L430,240 M160,300 L430,300 M160,460 L330,460 L330,380 L430,380 M160,620 L380,620 L380,480 L430,480 M920,140 L760,140 L760,240 L670,240 M920,620 L760,620 L760,480 L670,480 M300,650 L300,560 M820,640 L820,560" fill="none" stroke={C.copper} strokeWidth={3} opacity={0.8} />
    <rect x={40} y={40} width={1020} height={680} fill="none" stroke={rgba(C.slate, 0.25)} strokeWidth={2} strokeDasharray="6 8" />
    {scan > 0 && scan < 1 ? <line x1={0} y1={760 * scan} x2={1100} y2={760 * scan} stroke={C.gold} strokeWidth={4} /> : null}
  </svg>
);
export const F08: React.FC = () => {
  const S = useS();
  const SX = 100, SY = 230, SW = 1100, SH = 760;
  const PX = SX + 550, PY = SY + 360; // processor centre
  const blurR = 12 * S.ease('9.60s', 15) * (1 - S.ease('13.60s', 15));
  const scan = S.on('6.92s') ? S.lin('6.92s', 22) : 0;
  const every = S.on('12.24s') ? S.lin('12.24s', 14) : 0;
  const move = S.ease('27.60s', 14);
  const pa6 = S.on('29.12s');
  const tbl = S.ease('16.00s', 16);
  const hdr = S.ease('22.80s', 14);
  const pinY = (i: number) => PY - 130 + i * (260 / (PPINS - 1));
  const ledPin = lerp(2, 3, move);
  return (
    <>
      <H color={C.teal} at="0.30s">What you take from the schematic</H>
      <In at="1.92s" x={SX} y={SY} w={SW} h={SH} from="fade">
        <Fx w={SW} h={SH} effects={blurR > 0.3 ? [lensBlur({radius: Math.max(0, blurR), samples: 96})] : []}>
          <SchemSheet scan={scan} />
        </Fx>
        {S.on('4.24s') ? <div style={{position: 'absolute', right: 0, top: 0, width: 110, height: 110, background: `linear-gradient(225deg, ${C.bg} 50%, ${PAPER} 50%)`, borderTopRightRadius: 14, opacity: S.ease('4.24s', 10)}}>
          <div style={{position: 'absolute', left: 14, bottom: 14, ...txt(26, 800, INK)}}>PDF</div>
        </div> : null}
      </In>
      {/* the processor symbol, on its own sharp layer */}
      <Svg>
        {S.on('1.92s') ? (
          <g opacity={S.ease('1.92s', 14)}>
            <rect x={PX - 110} y={PY - 160} width={220} height={320} rx={10} fill="#1b1f27" stroke={C.slate} strokeWidth={5} />
            <Tx x={PX} y={PY + 10} s={28} c={C.slate}>processor</Tx>
            {Array.from({length: PPINS}, (_, i) => {
              const lit = every > 0 && every < 1 && Math.floor(every * PPINS) === i;
              return (
                <g key={i}>
                  <line x1={PX - 140} y1={pinY(i)} x2={PX - 110} y2={pinY(i)} stroke={lit ? C.gold : C.copper} strokeWidth={lit ? 7 : 4} />
                  <line x1={PX + 110} y1={pinY(i)} x2={PX + 140} y2={pinY(i)} stroke={lit ? C.gold : C.copper} strokeWidth={lit ? 7 : 4} />
                </g>
              );
            })}
            {/* the LED's net on the right side, moved one pin along on "moves" */}
            <path d={`M${PX + 140},${pinY(ledPin)} L${PX + 230},${pinY(ledPin)} L${PX + 230},${PY - 240}`} fill="none" stroke={move > 0 && move < 1 ? C.gold : C.copper} strokeWidth={4} />
            <path d={`M${PX + 210},${PY - 240} L${PX + 250},${PY - 240} L${PX + 230},${PY - 270} Z`} fill="none" stroke={C.slate} strokeWidth={3} />
            <Tx x={PX + 172} y={pinY(ledPin) - 10} s={22} c={C.gold} mono w={700} o={S.ease('9.60s', 10)}>{move > 0.5 ? 'PA6' : 'PA5'}</Tx>
            <Tx x={PX + 300} y={PY - 245} s={24} c={C.slate} a="start" o={S.ease('9.60s', 10)}>LED</Tx>
          </g>
        ) : null}
        {/* lines from the four users to STATUS_LED */}
        {S.on('25.84s') ? [0, 1, 2, 3].map(i => <Arrow key={i} x1={1290 + i * 140} y1={760} x2={1460} y2={hdr > 0 ? 506 : 0} at="25.84s" d={i * 3} color={rgba(C.blue, 0.8)} w={3} dur={12} head={false} />) : null}
      </Svg>
      {/* the I/O map table, then the header card */}
      {tbl > 0 ? (
        <div style={{position: 'absolute', left: lerp(PX + 150, 1260, tbl), top: 300, width: 580, opacity: tbl * (1 - hdr), transform: `scale(${lerp(0.5, 1, tbl)})`, transformOrigin: 'left top'}}>
          <div style={{background: C.panel2, border: `2px solid ${C.line}`, borderRadius: 14, overflow: 'hidden'}}>
            <div style={{display: 'flex', padding: '12px 20px', borderBottom: `2px solid ${C.line}`}}>
              <span style={{...txt(26, 800, C.dim), width: 160}}>pin</span><span style={txt(26, 800, C.dim)}>what’s connected</span>
            </div>
            {[['PA5', 'status LED'], ['PB6', 'sensor clock']].map(([a, b], i) => (
              <div key={a} style={{display: 'flex', padding: '12px 20px', opacity: S.ease('17.28s', 10, i * 6)}}>
                <span style={{...txt(30, 700, C.gold, true), width: 160}}>{a}</span><span style={txt(30, 600, C.text)}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <Lb at="13.60s" d={10} x={1260} y={250} s={30} c={C.teal} out="21.28s">I/O map</Lb>
      <Illus x={1660} y={470} t="example" at="20.08s" />
      {hdr > 0 ? (
        <div style={{position: 'absolute', left: 1240, top: 300, width: 620, opacity: hdr}}>
          <div style={{background: '#0d1328', border: `2px solid ${rgba(C.teal, 0.7)}`, borderTop: `6px solid ${C.teal}`, borderRadius: 14, overflow: 'hidden'}}>
            <div style={{...txt(24, 700, C.teal, true), padding: '10px 22px', borderBottom: `1px solid ${C.line}`}}>io_map.h</div>
            <div style={{padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 10}}>
              <div style={txt(28, 500, C.text, true)}><span style={{color: C.lilac}}>#define</span> <span style={{color: C.text}}>STATUS_LED</span>  <span style={{color: pa6 ? C.gold : C.text, background: pa6 ? rgba(C.gold, 0.15 * (1 - S.ease('29.12s', 30, 20))) : undefined}}>{pa6 ? 'PA6' : 'PA5'}</span></div>
              <div style={txt(28, 500, C.text, true)}><span style={{color: C.lilac}}>#define</span> SENSOR_CLK  PB6</div>
            </div>
          </div>
        </div>
      ) : null}
      <Illus x={1240} y={500} t="for example" at="22.80s" d={8} />
      {[0, 1, 2, 3].map(i => (
        <In key={i} at="25.84s" d={i * 3} x={1230 + i * 140} y={760} w={120} h={80}>
          <div style={{height: '100%', borderRadius: 10, background: '#0d1328', border: `2px solid ${C.blue}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8, padding: '0 14px'}}>
            {[60, 80, 40].map((w, j) => <div key={j} style={{height: 6, width: `${w}%`, borderRadius: 3, background: j === 1 ? C.blue : rgba(C.text, 0.3)}} />)}
          </div>
        </In>
      ))}
      <Lb at="25.84s" d={12} x={1230} y={860} s={26} c={C.blue}>code that uses STATUS_LED</Lb>
      <Lb at="29.12s" d={6} x={1230} y={910} s={28} c={C.gold}>one line changed</Lb>
    </>
  );
};

// ================================================================ S2-3 From drawing to desk
type Part = {id: string; x: number; y: number; w: number; h: number; t: string};
const PARTS: Part[] = [
  {id: 'U1', x: 350, y: 220, w: 150, h: 150, t: 'microcontroller'}, {id: 'R1', x: 130, y: 100, w: 90, h: 40, t: 'resistor'},
  {id: 'C1', x: 130, y: 330, w: 60, h: 70, t: 'capacitor'}, {id: 'D1', x: 570, y: 100, w: 60, h: 60, t: 'LED'}, {id: 'J1', x: 590, y: 340, w: 80, h: 110, t: 'connector'},
];
const NETS: [string, string][] = [
  ['M175,120 C240,120 260,190 275,190', 'M175,120 L230,120 L230,190 L275,190'],
  ['M160,330 C220,300 240,250 275,250', 'M160,330 L160,250 L275,250'],
  ['M425,180 C480,140 520,110 540,110', 'M425,180 L490,180 L490,110 L540,110'],
  ['M425,260 C500,280 530,330 550,340', 'M425,260 L520,260 L520,340 L550,340'],
  ['M350,295 C360,360 450,400 550,380', 'M350,295 L350,380 L550,380'],
];
export const F09: React.FC = () => {
  const S = useS();
  const DX = 410, DY = 300, DW = 720, DH = 480; // the drawing's box
  const steps = ['schematic', 'BOM', 'layout', 'fab', 'kitting', 'assembly', 'PCBA'];
  const stepAt = ['0.40s', '8.80s', '16.24s', '21.44s', '24.96s', '32.16s', '34.56s'];
  const cur = stepAt.filter(k => S.on(k)).length - 1;
  const glow = S.on('5.60s') ? bump(S.lin('5.60s', 40)) : 0;
  const which = S.ease('7.04s', 12);
  const bom = S.ease('8.80s', 20);
  const exact = S.ease('11.44s', 14);
  const ds = S.ease('13.84s', 12);
  const trace = S.ease('19.72s', 20);
  const pcb = S.ease('22.24s', 20);
  const gather = S.ease('25.52s', 22);
  const late = S.on('31.30s') ? S.ease('31.30s', 14) : 0;
  const freeze = S.on('30.72s') && !S.on('31.30s');
  const fly = S.ease('33.52s', 18);
  const bev = S.ease('34.56s', S.at('39.76s') - S.at('34.56s'));
  const tilt = S.ease('39.28s', 12);
  const TX = 1300, TY = 790; // the tray
  const slot = (i: number) => [TX + 40 + i * 98, TY + 50];
  const partAt = (p: Part, i: number) => {
    // where a part's body sits: on the drawing, in the tray, then on its pads
    const home = [DX + p.x, DY + p.y];
    const tray = slot(i);
    if (!S.on('25.52s')) return {x: home[0], y: home[1], o: 0};
    const inTray = i === 3 ? late : gather;
    const xy = fly > 0 ? [lerp(tray[0], home[0], fly), lerp(tray[1], home[1], fly) - 120 * bump(fly)] : tray;
    return {x: xy[0], y: xy[1], o: clamp01(inTray * 2)};
  };
  const symS = lerp(1, 0.45, trace);
  const fxOn = bev > 0.01;
  return (
    <>
      <H color={C.slate} at="0.30s">From drawing to desk</H>
      {/* the drawing, changed in place */}
      <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH, transform: `perspective(1400px) rotateX(${12 * tilt}deg) rotateZ(${-2 * tilt}deg)`, transformOrigin: '50% 60%'}}>
        <Fx w={DW} h={DH} effects={fxOn ? [bevelAlpha({edgeThickness: Math.min(200, Math.max(0, 16 * bev)), lightAngle: -45, lightIntensity: Math.min(1, 0.85 * bev)})] : []}>
          <svg width={DW} height={DH} style={{position: 'absolute', left: 0, top: 0}}>
            {pcb > 0 ? <rect x={30} y={30} width={DW - 60} height={DH - 60} rx={22} fill={mix(C.bg, '#2f7a52', pcb)} stroke="#5fd99a" strokeWidth={3} opacity={pcb} /> : null}
            {NETS.map(([a, b], i) => (
              <g key={i}>
                <path d={a} fill="none" stroke={glow > 0 ? mix(C.slate, C.gold, glow) : C.slate} strokeWidth={4 + 3 * glow} opacity={1 - trace} />
                {trace > 0 ? <Draw d={b} p={trace} c={C.copper} w={7} len={500} cap="butt" /> : null}
              </g>
            ))}
            {PARTS.map((p, i) => {
              const w = p.w * symS, h = p.h * symS;
              return (
                <g key={p.id}>
                  {/* the symbol, then the pad */}
                  <rect x={p.x - w / 2} y={p.y - h / 2} width={w} height={h} rx={trace > 0.5 ? 3 : 8} fill={trace > 0.5 ? rgba(C.copper, 0.6) : which > 0 ? 'none' : rgba(C.slate, 0.2)} stroke={trace > 0.5 ? C.copper : C.slate} strokeWidth={3} strokeDasharray={which > 0 && trace < 0.5 ? '8 6' : undefined} />
                  {which > 0 && exact < 1 ? <text x={p.x} y={p.y + 14} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={800} fontSize={40} opacity={which * (1 - exact)}>?</text> : null}
                </g>
              );
            })}
            {/* the parts' bodies, once on the board */}
            {fly >= 1 ? PARTS.map(p => <rect key={p.id} x={p.x - p.w * 0.42} y={p.y - p.h * 0.42} width={p.w * 0.84} height={p.h * 0.84} rx={6} fill={mix(C.bg, C.slate, 0.55)} stroke={C.slate} strokeWidth={3} />) : null}
          </svg>
        </Fx>
      </div>
      {/* designator tags tied to BOM lines */}
      {exact > 0 && trace < 0.5 ? PARTS.map(p => <div key={p.id} style={{position: 'absolute', left: DX + p.x - 30, top: DY + p.y - 20, width: 60, textAlign: 'center', opacity: exact * (1 - trace * 2), ...txt(28, 800, C.gold, true)}}>{p.id}</div>) : null}
      {/* the BOM */}
      {bom > 0 ? (
        <Paper x={1300} y={240} w={520} h={lerp(60, 470, bom)} style={{overflow: 'hidden'}} pad="18px 24px">
          <div style={{...txt(28, 800, INK), marginBottom: 12}}>bill of materials (BOM)</div>
          {PARTS.map((p, i) => (
            <div key={p.id} style={{display: 'flex', alignItems: 'center', gap: 14, height: 62, borderTop: `1.5px solid ${rgba(INK, 0.15)}`}}>
              <span style={{...txt(28, 700, INK, true), width: 56}}>{p.id}</span>
              <span style={{...txt(28, 600, INK), flex: 1}}>{p.t}</span>
              {ds > 0 ? <span style={{display: 'inline-block', width: 30, height: 38, borderRadius: 3, background: '#fff', border: `2px solid ${INK2}`, opacity: ds, boxShadow: `inset 0 -20px 0 -14px ${rgba(INK, 0.2)}`}} /> : null}
              {gather > 0 ? <span style={{...txt(30, 800, C.green), opacity: i === 3 ? late : gather, width: 30}}>✓</span> : null}
            </div>
          ))}
        </Paper>
      ) : null}
      {/* the tray */}
      {gather > 0 ? (
        <div style={{position: 'absolute', left: TX, top: TY, width: 520, height: 100, borderRadius: 14, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08), opacity: clamp01(gather * 2)}}>
          {PARTS.map((p, i) => <div key={i} style={{position: 'absolute', left: 14 + i * 98, top: 12, width: 82, height: 76, borderRadius: 10, border: `2px dashed ${rgba(C.slate, 0.5)}`}} />)}
        </div>
      ) : null}
      <Svg>
        {PARTS.map((p, i) => {
          const q = partAt(p, i);
          if (q.o <= 0 || fly >= 1) return null;
          return <rect key={p.id} x={q.x - 30} y={q.y - 26} width={60} height={52} rx={8} fill={mix(C.bg, C.slate, 0.55)} stroke={C.slate} strokeWidth={3} opacity={q.o} />;
        })}
      </Svg>
      {S.on('29.12s') && late < 1 ? (
        <Paper x={slot(3)[0] - 70} y={TY - 96} w={240} h={84} rot={-4} pad="10px 14px" style={{opacity: S.ease('29.12s', 10) * (1 - late)}}>
          <div style={txt(26, 800, INK)}>owing:</div>
          <div style={txt(24, 600, INK)}>long lead time</div>
        </Paper>
      ) : null}
      <Illus x={TX + 300} y={TY + 112} t="illustration" at="29.12s" />
      {/* the step row */}
      <div style={{position: 'absolute', left: 100, top: 930, width: 1720, display: 'flex', justifyContent: 'center', gap: 14, opacity: S.ease('0.40s', 12)}}>
        {steps.map((t, i) => {
          const on = i === cur;
          const col = freeze && i === 4 ? C.red : on ? C.gold : i < cur ? C.dim : rgba(C.dim, 0.55);
          return <span key={t} style={{...txt(30, on ? 800 : 600, col), padding: '6px 16px', borderRadius: 12, border: `2.5px solid ${on ? col : 'transparent'}`, background: on ? rgba(col, 0.12) : undefined}}>{t}{i < steps.length - 1 ? '' : ''}</span>;
        })}
      </div>
      <Lb at="5.60s" x={DX} y={DY - 60} s={28} c={C.gold} out="8.80s">connections</Lb>
      <Lb at="22.24s" x={DX} y={DY + DH + 10} s={28} c={C.green} out="34.56s">printed circuit board (PCB)</Lb>
      <Lb at="34.56s" x={DX} y={DY + DH + 20} s={34} c={C.text}>printed circuit board assembly (PCBA)</Lb>
    </>
  );
};

// ================================================================ S2-4 Your job while the belt runs
export const F10: React.FC = () => {
  const S = useS();
  const PX = 200, PY = 250, PW = 620, PH = 660;
  const items: [string, string][] = [['LED', '6.08s'], ['button', '8.00s'], ['flash', '8.72s'], ['sensor', '9.52s'], ['motor', '10.40s']];
  const reorder = S.ease('15.60s', 22);
  const order0 = [0, 1, 2, 3, 4], order1 = [3, 4, 0, 1, 2];
  const urgent = S.ease('13.68s', 12);
  const kit = S.sp('16.80s', 0, {damping: 13});
  const arrive = S.sp('18.40s', 0, {damping: 14});
  const needle = S.on('20.56s') ? (S.on('22.64s') ? lerp(1.0, 0.72, S.ease('22.64s', 14)) : S.ease('20.56s', 14) * 1.0) : 0;
  const slide = S.ease('24.48s', 18);
  const go = S.ease('25.20s', 12);
  const BX = lerp(1450, 1250, slide), BY = lerp(500, 720, slide);
  const LH = 92;
  return (
    <>
      <H color={C.blue} at="0.30s">Your job while the belt runs</H>
      <In at="2.48s" x={PX} y={PY} w={PW} h={PH}>
        <Paper w={PW} h={PH} pad="28px 36px" style={{position: 'relative'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, borderBottom: `3px solid ${INK}`, paddingBottom: 10}}>
            <span style={txt(54, 900, INK)}>Rx</span><span style={txt(34, 800, INK)}>bring-up tests</span>
          </div>
          {items.map(([t, at], i) => {
            const slotI = lerp(order0.indexOf(i), order1.indexOf(i), reorder);
            const top = 120 + slotI * LH;
            const isUrg = i >= 3;
            const lift = isUrg ? bump(reorder) * 18 : 0;
            const first = i === 3;
            return S.on(at) ? (
              <div key={t} style={{position: 'absolute', left: 36, right: 36, top: top - lift, height: LH - 14, display: 'flex', alignItems: 'center', gap: 18, opacity: S.ease(at, 10),
                borderBottom: `1.5px solid ${rgba(INK, 0.2)}`, background: first && go > 0 ? rgba(C.blue, 0.18 * go) : undefined, borderRadius: 8}}>
                <span style={txt(26, 700, INK2, true)}>{i === 3 ? '' : ''}</span>
                <span style={txt(40, 700, INK)}>{t}</span>
                {isUrg && urgent > 0 ? <span style={{...txt(26, 800, C.red), border: `3px solid ${C.red}`, borderRadius: 8, padding: '0 10px', opacity: urgent, transform: `rotate(-6deg) scale(${lerp(1.4, 1, urgent)})`}}>urgent</span> : null}
                {first && S.on('16.80s') ? <span style={{...txt(40, 900, C.green), marginLeft: 'auto', opacity: S.ease('16.80s', 10, 8)}}>✓</span> : null}
                
              </div>
            ) : null;
          })}
        </Paper>
      </In>
      <Illus x={PX} y={PY + PH + 16} t="illustration" at="2.48s" d={6} />
      <Illus x={PX + 200} y={PY + PH + 16} t="urgent marks: for example" at="13.68s" />
      <Svg>
        {S.on('16.80s') ? <DevKit x={1250} y={380} s={1.2} o={clamp01(kit * 2)} blink={S.on('16.80s', 8) ? 1 : 0} /> : null}
        {S.on('18.40s') ? (
          <g opacity={clamp01(arrive * 2)} transform={`translate(${(1 - arrive) * 300},0)`}>
            <Board x={BX} y={BY} s={0.62} />
          </g>
        ) : null}
        {/* the power meter */}
        {S.on('18.40s') ? (
          <g transform={`translate(1450,830)`} opacity={clamp01(arrive * 2) * (1 - slide)}>
            <path d="M-130,0 A130,130 0 0 1 130,0" fill="none" stroke={C.line} strokeWidth={18} />
            <path d={`M${-130 * Math.cos(0.55)},${-130 * Math.sin(0.55)} A130,130 0 0 1 ${130 * Math.cos(0.95)},${-130 * Math.sin(0.95)}`} fill="none" stroke={rgba(C.green, 0.7)} strokeWidth={18} />
            {(() => { const a = Math.PI - needle * Math.PI * 0.62; return <line x1={0} y1={0} x2={115 * Math.cos(a)} y2={-115 * Math.sin(a)} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />; })()}
            <circle r={10} fill={C.slate} />
          </g>
        ) : null}
      </Svg>
      <Lb at="16.80s" x={1170} y={460} w={160} s={26} c={C.slate} center>dev kit</Lb>
      <Lb at="25.20s" x={PX + PW + 24} y={PY + 140} s={32} c={C.blue}>bring-up starts</Lb>
      <Lb at="22.64s" x={1250} y={870} w={400} s={28} c={C.green} center out="24.48s">power OK (hardware engineer)</Lb>
    </>
  );
};
