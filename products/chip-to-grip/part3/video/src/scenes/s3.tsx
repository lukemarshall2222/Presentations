// Scenes for section 3: From text to a blinking light (S3-1 … S3-5)
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {pattern} from '@remotion/effects/pattern';
import {invert} from '@remotion/effects/invert';
import {C, MONO, rgba, useS, In, H, Svg, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {City, CityCrop, Lamps, CCard, ccGeo, Brace, R, Tx, txt, lerp, clamp01, bump, mix, Pill, Cap, Led, Resistor, Ground, Crystal, Battery, Laptop, HobbyBoard, boardPinX, along, Dots, cityPt, BLK} from '../motifs';

export const BLINK51 = [
  '// blink an LED on pin P1.0',
  '#include <reg51.h>',
  'sbit led = P1^0;',
  'void delay(unsigned int ms);',
  'void main(void) {',
  '  while (1) {',
  '    led = 0; delay(100);',
  '    led = 1; delay(100);',
  '  }',
  '}',
  'void delay(unsigned int ms) {',
  '  unsigned int i, j;',
  '  for (i = 0; i < ms; i++)',
  '    for (j = 0; j < 1275; j++);',
  '}',
];
const HEXREC = [':10000000C2907F64120017D2907F6412', ':10001000001780F07E007F00EF6005D3', ':00000001FF'];

// ================================================================ S3-1 From text to a running chip
export const F09: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const X = 1300, Y = 470, Z = 520, k = Z / 1000;
  const P = (lx: number, ly: number) => cityPt(X, Y, Z, lx, ly);
  // the archive rows, written by the programmer
  const w0 = S.at('23.92s'), w1 = S.at('26.00s');
  const rows = S.f < w0 ? 0 : clamp01((S.f - w0) / (w1 - w0));
  // power and the switch
  const offF = S.at('33.52s'), onF = S.at('34.08s');
  const off = S.f >= offF && S.f < onF;
  const pwr = e('27.60s', 10) * (off ? 0 : 1);
  const wave = S.on('30.08s') && !off;
  const ledOn = (() => {
    if (off) return 0;
    if (S.on('35.80s')) return Math.floor((S.f - S.at('35.80s')) / 15) % 2 === 0 ? 1 : 0;
    if (S.on('31.60s') && S.f < offF) return Math.floor((S.f - S.at('31.60s')) / 15) % 2 === 0 ? 1 : 0;
    return 0;
  })();
  const keep = e('36.96s', 10);
  const cityP = {lit: {cpu: 0.9 * pwr, ram: 0.7 * pwr, tim: 0.7 * pwr, flash: rows > 0 ? (off ? 0.2 : 0.8) : 0.15}, rows, rowsLit: off ? 0.3 : 1, flashEdge: keep > 0 ? mix(C.teal, C.green, keep) : C.teal, wall: 0.3 * pwr, hand: S.on('30.08s') && !off ? Math.floor((S.f - S.at('30.08s')) / 15) * 30 : 0};
  const fxOn = S.f >= w0 && S.f < w1 + 6;
  const ar = BLK.flash;
  const comp = e('13.16s', 40);
  const cable: [number, number][] = [[820, 520], [940, 520], [940, 690], [1000, 690]];
  const cable2: [number, number][] = [[1160, 690], [1240, 690], [1240, P(20, 500).y], [P(20, 500).x, P(20, 500).y]];
  const cab = e('21.12s', 16);
  const recTravel = S.f >= w0 && S.f < w1;
  const bytes = ['C2 90', '7F 64', '12 00', '17 D2', '90 7F', '64 12', '00 17', '80 F0', '7E 00', '7F 00'];
  return (
    <>
      <Svg>
        <City x={X} y={Y} size={Z} o={e('2.32s', 12)} {...cityP} />
        {S.on('4.24s') ? <Laptop x={100} y={170} w={720} h={430} o={S.lin('4.24s', 10)} /> : null}
        {/* the compiler slot */}
        {S.on('13.16s') ? (
          <g opacity={S.lin('13.16s', 8)}>
            <rect x={862} y={200} width={36} height={280} rx={8} fill={C.blue} />
            <rect x={872} y={214} width={16} height={252} rx={4} fill={C.bg} />
          </g>
        ) : null}
        {/* the programmer's cable */}
        {cab > 0 ? (
          <g opacity={cab}>
            <polyline points={cable.map(p => p.join(',')).join(' ')} fill="none" stroke="#8a93a6" strokeWidth={8} strokeLinejoin="round" />
            <polyline points={cable2.map(p => p.join(',')).join(' ')} fill="none" stroke="#8a93a6" strokeWidth={8} strokeLinejoin="round" />
            <rect x={1000} y={655} width={160} height={70} rx={10} fill="#2a303b" stroke={C.blue} strokeWidth={4} />
            {[0, 1, 2].map(i => <rect key={i} x={1020 + i * 44} y={676} width={30} height={28} rx={3} fill={rgba(C.blue, 0.4)} />)}
          </g>
        ) : null}
        {recTravel ? [0, 1, 2, 3].map(i => {
          const u = ((S.f - w0) / 24 + i / 4) % 1;
          const q = along([...cable, ...cable2], u);
          return <rect key={i} x={q.x - 16} y={q.y - 10} width={32} height={20} rx={4} fill={C.teal} />;
        }) : null}
        {/* power, the switch, the crystal and its wave, the LED */}
        {S.on('27.60s') ? (
          <g opacity={S.lin('27.60s', 10)}>
            <Battery x={1120} y={955} />
            <line x1={1134} y1={955} x2={1180} y2={955} stroke="#c9ced8" strokeWidth={5} />
            <circle cx={1184} cy={955} r={6} fill="#c9ced8" />
            <line x1={1184} y1={955} x2={off ? 1222 : 1230} y2={off ? 922 : 955} stroke={off ? C.red : '#c9ced8'} strokeWidth={6} strokeLinecap="round" />
            <circle cx={1234} cy={955} r={6} fill="#c9ced8" />
            <line x1={1234} y1={955} x2={P(20, 930).x} y2={955} stroke={mix('#4a5263', C.gold, pwr)} strokeWidth={5} />
            <Tx x={1208} y={1000} s={24} c={off ? C.red : C.green} w={800}>{off ? 'OFF' : 'ON'}</Tx>
          </g>
        ) : null}
        {S.on('28.24s') ? (
          <g opacity={S.lin('28.24s', 10)}>
            <Crystal x={1200} y={845} lit={wave ? 0.6 : 0} />
            <line x1={1250} y1={845} x2={P(20, 720).x} y2={845} stroke="#c9ced8" strokeWidth={5} />
          </g>
        ) : null}
        {wave ? (
          <g>
            <clipPath id="wv09"><rect x={1000} y={800} width={140} height={90} /></clipPath>
            <path clipPath="url(#wv09)" d={Array.from({length: 12}, (_, i) => { const x = 1000 + i * 30 - ((S.f - S.at('30.08s')) * 2) % 60; return `${i ? 'L' : 'M'}${x},${i % 2 ? 820 : 870} L${x + 30},${i % 2 ? 820 : 870}`; }).join(' ')} fill="none" stroke={C.blue} strokeWidth={4} />
          </g>
        ) : null}
        {S.on('31.60s') ? (
          <g opacity={S.lin('31.60s', 8)}>
            <line x1={1600} y1={455} x2={1600} y2={P(0, 20).y} stroke="#c9ced8" strokeWidth={5} />
            <Led x={1600} y={420} on={ledOn} s={0.8} />
          </g>
        ) : null}
      </Svg>
      {/* scanlines: the archive written row by row */}
      {fxOn ? (
        <Fx x={X + ar[0] * k} y={Y + ar[1] * k} w={ar[2] * k} h={ar[3] * k}
          effects={[scanlines({amount: 0.6, spacing: 5, thickness: 2, offset: (S.f - w0) * 1.5})]}>
          <CityCrop w={ar[2] * k} h={ar[3] * k} vb={ar} {...cityP} />
        </Fx>
      ) : null}
      {fxOn && rows < 1 ? <div style={{position: 'absolute', left: X + ar[0] * k - 6, top: Y + (82 + rows * 230) * k - 2, width: ar[2] * k + 12, height: 5, borderRadius: 3, background: '#e9fffb', boxShadow: `0 0 18px ${C.teal}`}} /> : null}
      {/* the C file, inside the laptop */}
      <CCard x={130} y={200} w={660} s={30} title={S.on('9.44s') ? 'IDE · blink.c' : 'blink.c'} at="0.96s" lines={BLINK51.slice(0, 4)} type={{at: '6.16s', dur: 80}} />
      {S.on('0.96s') && !S.on('4.24s') ? <Illus x={130} y={490} t="for example" at="0.96s" /> : null}
      {S.on('4.24s') ? <Illus x={130} y={490} t="for example" /> : null}
      {/* the words squeeze into the compiler slot */}
      {comp > 0 && comp < 1 ? (
        <div style={{position: 'absolute', left: lerp(160, 860, comp), top: 260, transformOrigin: 'left center', transform: `scaleX(${lerp(1, 0.06, comp)})`, opacity: 1 - comp, ...txt(26, 500, C.text, true), lineHeight: '38px', whiteSpace: 'pre'}}>
          {BLINK51.slice(0, 4).join('\n')}
        </div>
      ) : null}
      {S.on('13.16s') ? <div style={{position: 'absolute', left: 820, top: 160, width: 120, textAlign: 'center', ...txt(26, 700, C.blue), opacity: S.lin('13.16s', 8)}}>compiler</div> : null}
      {/* the column of bytes, then the HEX records */}
      {S.on('13.16s', 12) && !S.on('17.20s', 14) ? (
        <div style={{position: 'absolute', left: 960, top: 200, opacity: S.lin('13.16s', 8, 12) * (1 - (S.on('17.20s') ? S.lin('17.20s', 12) : 0))}}>
          {bytes.map((b, i) => <div key={i} style={{...txt(26, 700, C.text, true), lineHeight: '30px', opacity: clamp01((S.f - S.at('13.16s', 12)) / 3 - i)}}>{b}</div>)}
        </div>
      ) : null}
      <In at="15.28s" x={1090} y={240} from="fade" out="17.20s">
        <div style={{...txt(30, 700, C.dim)}}>machine code</div>
      </In>
      <In at="17.20s" x={960} y={190} w={820} from="left">
        <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, overflow: 'hidden'}}>
          <div style={{padding: '8px 22px', background: C.panel, borderBottom: `1px solid ${C.line}`, ...txt(24, 700, C.dim, true)}}>blink.hex</div>
          <div style={{padding: '12px 22px'}}>
            {HEXREC.map((r, i) => <div key={i} style={{...txt(27, 500, i === 2 ? C.dim : '#bff3ea', true), lineHeight: '40px', opacity: S.on('17.20s', i * 5) ? S.lin('17.20s', 8, i * 5) : 0}}>{r}</div>)}
          </div>
        </div>
      </In>
      {S.on('17.20s') ? <Illus x={1560} y={150} t="sketch, not real bytes" at="17.20s" /> : null}
      <In at="19.84s" x={960} y={400} from="fade">
        <div style={{...txt(30, 600, C.text), fontStyle: 'italic'}}>machine code, written as text</div>
      </In>
      <In at="21.12s" x={985} y={735} from="fade">
        <div style={{...txt(30, 800, '#9cc8ff')}}>programmer</div>
      </In>
      <In at="36.96s" x={940} y={530} w={340} from="right">
        <div style={{textAlign: 'right', ...txt(34, 800, C.green)}}>flash keeps it</div>
      </In>
    </>
  );
};

// ================================================================ S3-2 C on a diet
const TILE = 300;
/** One grey city block with its roads, the source tile of the endless grid. */
const GreyBlock: React.FC = () => (
  <svg width={TILE} height={TILE} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={0} width={TILE} height={TILE} fill="#2b313c" />
    <rect x={22} y={22} width={TILE - 44} height={TILE - 44} rx={14} fill="#3c4350" />
    {[0, 1, 2, 3].map(i => <rect key={i} x={46 + (i % 2) * 112} y={46 + Math.floor(i / 2) * 112} width={96} height={96} rx={8} fill="#596172" />)}
  </svg>
);
export const F10: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const tab = S.on('s4') ? -1 : S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('5.20s') ? 0 : -1;
  // s1: the grid without end
  const g0 = S.at('11.76s'), g1 = S.at('13.36s', 30);
  const gridOn = S.f >= g0 && S.f < g1 + 12;
  const spread = S.f < g0 ? 0 : clamp01((S.f - g0) / 24);
  const back = S.f < g0 ? 0 : clamp01((S.f - g0) / (g1 - g0));
  const gridO = 1 - clamp01((S.f - g1) / 12);
  const scale = Math.max(0.05, lerp(0.55, 0.22, back));
  const grow = e('13.36s', 20, 36);
  const B = {x: lerp(560, 380, grow), y: lerp(560, 420, grow), w: lerp(150, 440, grow)};
  const swell = S.on('15.36s') ? bump(S.lin('15.36s', 24)) : 0;
  const zones = e('18.52s', 14);
  const s1O = e('10.08s', 10) * (1 - (S.on('s2') ? S.lin('s2', 10) : 0));
  // s2
  const s2O = e('s2', 10) * (1 - (S.on('s3') ? S.lin('s3', 10) : 0));
  const bit0 = e('27.60s', 8);
  const wire = e('29.92s', 10);
  // s3
  const s3O = e('s3', 10) * (1 - (S.on('s4') ? S.lin('s4', 10) : 0));
  const slide = e('33.20s', 40);
  const fail = S.on('38.72s') ? S.lin('38.72s', 6) : 0;
  const shake = S.on('38.72s') ? Math.sin((S.f - S.at('38.72s')) * 1.6) * 10 * (1 - S.lin('38.72s', 16)) : 0;
  const lineX = lerp(330, 1350, slide) + shake, lineY = lerp(610, 512, slide) - 60 * bump(slide);
  // s4
  const bars = [{t: 'char', n: 8, at: '40.36s'}, {t: 'int', n: 16, at: '43.84s'}, {t: 'float', n: 32, at: '40.36s'}, {t: 'bit', n: 1, at: '48.24s'}];
  return (
    <>
      <H at="1.36s" color={C.blue}>embedded C</H>
      <In at="4.16s" x={136} y={208} from="fade"><div style={{...txt(34, 500, C.dim)}}>ordinary C, on a diet</div></In>
      {['tiny memory', 'direct hardware', 'tied to its chip'].map((t, i) => (
        <In key={i} at="5.20s" d={i * 4} x={760 + i * 360} y={140} from="down">
          <div style={{padding: '10px 22px', borderRadius: 12, background: tab === i ? C.blue : C.panel2, border: `2px solid ${tab === i ? C.blue : C.line}`, ...txt(28, 800, tab === i ? C.bg : C.dim)}}>{i + 1} · {t}</div>
        </In>
      ))}
      {/* s1: one 2 KB block beside a grid without end */}
      {gridOn ? (
        <Fx x={0} y={0} w={1920} h={1080} style={{opacity: gridO, WebkitMaskImage: `radial-gradient(circle at ${B.x + B.w / 2}px ${B.y + B.w / 2}px, black ${spread * 2300}px, transparent ${spread * 2300 + 200}px)`, maskImage: `radial-gradient(circle at ${B.x + B.w / 2}px ${B.y + B.w / 2}px, black ${spread * 2300}px, transparent ${spread * 2300 + 200}px)`}}
          effects={[pattern({scale, cropRight: 1920 - TILE, cropBottom: 1080 - TILE, offsetU: 0.013 * back, offsetV: 0.02 * back})]}>
          <GreyBlock />
        </Fx>
      ) : null}
      {s1O > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s1O}}>
          <div style={{position: 'absolute', left: B.x - 14, top: B.y - 14, width: B.w + 28, height: B.w + 28, borderRadius: 18, background: C.bg}} />
          <div style={{position: 'absolute', left: B.x, top: B.y, width: B.w, height: B.w, borderRadius: 14, background: rgba(C.blue, 0.25), border: `5px solid ${swell > 0.5 ? C.red : C.blue}`, boxShadow: swell > 0.3 ? `0 0 30px ${rgba(C.red, swell)}` : undefined, boxSizing: 'border-box'}}>
            {S.on('15.36s') && zones < 0.5 ? <div style={{position: 'absolute', left: '50%', top: '50%', width: lerp(120, B.w + 30, swell), height: lerp(120, B.w + 30, swell), transform: 'translate(-50%,-50%)', border: `4px dashed ${swell > 0.6 ? C.red : '#cfe3ff'}`, borderRadius: 10, opacity: 1 - zones * 2}} /> : null}
            {zones > 0 ? (
              <div style={{position: 'absolute', inset: 14, display: 'flex', flexDirection: 'column', gap: 14, opacity: zones}}>
                <div style={{flex: 3, borderRadius: 10, border: `3px solid #cfe3ff`, background: rgba(C.blue, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>char buf[16]</div>
                <div style={{flex: 2, display: 'flex', gap: 14}}>
                  <div style={{flex: 1, borderRadius: 10, border: `3px solid #cfe3ff`, background: rgba(C.blue, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text, true)}}>int count</div>
                </div>
              </div>
            ) : null}
          </div>
          <div style={{position: 'absolute', left: B.x, top: B.y + B.w + 14, width: Math.max(B.w, 300), ...txt(34, 800, '#9cc8ff')}}>chip: 2 KB</div>
          {S.on('11.76s') && !S.on('13.36s', 42) ? <div style={{position: 'absolute', left: 1160, top: 520, padding: '10px 24px', borderRadius: 12, background: rgba('#11141a', 0.92), border: `2px solid ${R.grey}`, ...txt(40, 800, '#e7e9ee'), opacity: S.lin('11.76s', 10) * (1 - (S.on('13.36s', 30) ? S.lin('13.36s', 10, 30) : 0))}}>laptop: 16 GB</div> : null}
          {S.on('10.08s') && !S.on('13.36s', 30) ? <div style={{position: 'absolute', left: B.x, top: B.y + B.w + 64}}><Illus x={0} y={0} t="for example" /></div> : null}
          {zones > 0 ? <div style={{position: 'absolute', left: 900, top: 600, opacity: zones, ...txt(40, 700, C.text)}}>everything sized up front</div> : null}
          {zones > 0 ? <div style={{position: 'absolute', left: 900, top: 660, opacity: zones}}><Illus x={0} y={0} t="for example" /></div> : null}
        </div>
      ) : null}
      {/* s2: a pin is a bit in a register */}
      {s2O > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s2O}}>
          <CCard x={120} y={420} w={420} s={40} at="20.88s" lines={['P1 = 0x01;']} />
          <Svg>
            {S.on('22.64s') ? <Lamps x0={760} y={560} step={125} r={42} lit={i => (i === 7 ? bit0 : 0)} labels={['P1.7', 'P1.6', 'P1.5', 'P1.4', 'P1.3', 'P1.2', 'P1.1', 'P1.0']} ls={26} o={S.lin('22.64s', 10)} lc={i => (i === 7 && bit0 > 0 ? '#cfe3ff' : C.dim)} /> : null}
            {S.on('26.24s') ? <path d={`M700,${500 - 20 * S.ease('26.24s', 12)} V470 H1695 V${500 - 20 * S.ease('26.24s', 12)}`} fill="none" stroke={C.blue} strokeWidth={4} opacity={S.lin('26.24s', 10)} /> : null}
            {S.on('29.92s') ? (
              <g opacity={wire}>
                <rect x={700} y={820} width={1000} height={130} rx={14} fill="#232833" stroke={C.blue} strokeWidth={4} />
                <line x1={1635} y1={640} x2={1635} y2={820} stroke={C.gold} strokeWidth={7} />
                <Tx x={1600} y={905} s={30} c="#dbe9ff" w={800}>chip</Tx>
              </g>
            ) : null}
          </Svg>
          <In at="26.24s" x={700} y={412} from="fade"><div style={{...txt(32, 800, C.blue)}}>register P1</div></In>
          <In at="29.92s" x={1660} y={700} from="left"><div style={{...txt(34, 800, C.gold)}}>high</div></In>
        </div>
      ) : null}
      {/* s3: tied to its chip */}
      {s3O > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s3O}}>
          {[{x: 200, nm: '8051', slot: 'P1'}, {x: 1100, nm: 'PIC', slot: 'PORTB'}].map((c, i) => (
            <In key={i} at="31.76s" d={i * 6} x={c.x} y={420} w={620} from="up">
              <div style={{boxSizing: 'border-box', height: 380, borderRadius: 22, background: C.panel2, border: `4px solid ${i === 1 && fail > 0 ? C.red : C.blue}`, padding: '20px 30px', position: 'relative'}}>
                <div style={{...txt(48, 800, C.text)}}>{c.nm}</div>
                <div style={{position: 'absolute', left: 30, right: 30, top: 160, height: 90, borderRadius: 12, border: `3px dashed ${C.dim}`, display: 'flex', alignItems: 'center', paddingLeft: 24, ...txt(28, 700, C.dim)}}>
                  register <span style={{fontFamily: MONO, color: '#ffd08a', marginLeft: 14}}>{c.slot}</span>
                </div>
              </div>
            </In>
          ))}
          {S.on('31.76s') ? (
            <div style={{position: 'absolute', left: lineX - 100, top: lineY - 6, opacity: S.lin('31.76s', 10, 10), padding: '10px 24px', borderRadius: 12, background: '#111318', border: `3px solid ${fail > 0 ? C.red : C.blue}`, ...txt(36, 700, C.text, true)}}>
              <span style={{color: '#ffd08a'}}>P1</span> = <span style={{color: '#f2a97b'}}>0x01</span>;
            </div>
          ) : null}
          <In at="38.72s" x={1100} y={830} w={620} from="up"><div style={{textAlign: 'center', ...txt(36, 800, C.red)}}><span style={{fontFamily: MONO}}>P1</span> doesn't exist here</div></In>
        </div>
      ) : null}
      {/* s4: number sizes */}
      {S.on('40.36s') ? (
        <In at="40.36s" x={140} y={330} w={1640} from="up">
          <div style={{boxSizing: 'border-box', height: 600, borderRadius: 22, background: C.panel2, border: `2px solid ${C.line}`, padding: '24px 40px', position: 'relative'}}>
            <div style={{...txt(38, 800, C.text)}}>on a small 8-bit chip</div>
            {bars.map((b, i) => {
              const hl = b.t === 'int' ? e('43.84s', 8) : b.t === 'bit' ? e('48.24s', 8) : 0;
              const cnt = b.t === 'int' ? e('45.04s', 8) : b.t === 'bit' ? e('48.24s', 8) : 1;
              return (
                <div key={i} style={{position: 'absolute', left: 40, top: 110 + i * 116, display: 'flex', alignItems: 'center', gap: 20}}>
                  <div style={{width: 120, ...txt(36, 700, hl > 0 ? C.text : '#d6a8e8', true)}}>{b.t}</div>
                  <div style={{display: 'flex', gap: 4}}>
                    {Array.from({length: b.n}, (_, j) => <div key={j} style={{width: 34, height: 58, borderRadius: 5, background: hl > 0 ? mix('#3a4150', C.blue, hl) : '#3a4150', border: `2px solid ${hl > 0 ? '#cfe3ff' : '#5a6274'}`, boxSizing: 'border-box'}} />)}
                  </div>
                  <div style={{...txt(32, 700, hl > 0 ? C.blue : C.dim), opacity: cnt}}>{b.n} {b.n === 1 ? 'bit' : 'bits'}</div>
                </div>
              );
            })}
          </div>
        </In>
      ) : null}
    </>
  );
};

// ================================================================ S3-3 The shape of a program
export const F11: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const CX = 80, CY = 170, CS = 30;
  const g = ccGeo(CY, CS);
  const BX = 850;
  // the marker round the roundabout: stops top, right, bottom, left
  const RC = {x: 1500, y: 600, r: 170};
  const stops = [{t: 'led = 0', a: -90, line: 7}, {t: 'delay', a: 0, line: 7}, {t: 'led = 1', a: 90, line: 8}, {t: 'delay', a: 180, line: 8}];
  const visits: (string | number)[] = ['32.24s', '33.68s', '34.96s', '35.68s', '36.48s', S.at('36.48s', 18)];
  let ang = -150, stopIdx = -1;
  if (S.on('32.24s')) {
    for (let i = 0; i < visits.length; i++) {
      if (S.on(visits[i])) {
        const target = -90 + i * 90;
        const prev = i === 0 ? -150 : -90 + (i - 1) * 90;
        ang = lerp(prev, target, S.ease(visits[i], 10));
        stopIdx = i % 4;
      }
    }
  }
  const hl = [
    {at: '7.08s', a: 1, b: 2}, {at: '13.20s', a: 3, b: 4}, {at: '23.28s', a: 5, b: 10},
    ...visits.map((v, i) => ({at: v, a: stops[i % 4].line, b: stops[i % 4].line})),
    {at: '38.04s', a: 11, b: 15},
  ];
  const marks = visits.map((v, i) => ({at: v, line: stops[i % 4].line, a: i % 2 === 0 ? 4 : 13, b: i % 2 === 0 ? 12 : 24, out: visits[i + 1] ?? '38.04s'}));
  const inc = S.on('9.28s') ? (S.on('11.60s') ? 1 - S.ease('11.60s', 10) : S.ease('9.28s', 12)) : 0;
  const s2O = e('15.84s', 10) * (1 - (S.on('s3') ? S.lin('s3', 10) : 0));
  const ring = e('26.64s', 18);
  const exit = e('28.48s', 12);
  const side = e('39.84s', 14);
  const mk = {x: RC.x + RC.r * Math.cos(ang * Math.PI / 180), y: RC.y + RC.r * Math.sin(ang * Math.PI / 180)};
  const count = S.on('41.44s') ? Math.floor((S.f - S.at('41.44s')) * 1.4) : 0;
  return (
    <>
      <CCard x={CX} y={CY} w={740} s={CS} at="0.40s" lines={BLINK51} hl={hl} marks={[{at: '15.84s', line: 3, a: 11, b: 15, out: 's3'}, ...marks]} />
      <Brace x={BX} y0={g.top(0)} y1={g.top(2)} at="7.08s" dim="s2" label="comment + register names" lw={330} />
      <Brace x={BX} y0={g.top(2)} y1={g.top(4)} at="13.20s" dim="s3" label="globals" />
      <Brace x={BX} y0={g.top(4)} y1={g.top(10)} at="23.28s" dim="s4" label="main" />
      <Brace x={BX} y0={g.top(10)} y1={g.top(15)} at="38.04s" label="a subprogram" />
      {/* the LED */}
      <Svg>
        {S.on('4.72s') ? <g opacity={S.lin('4.72s', 10) * (1 - ring)}><Led x={1700} y={230} on={0.6} rot={90} s={0.9} /><Tx x={1700} y={330} s={28} c={C.dim}>LED</Tx></g> : null}
      </Svg>
      {/* the include list */}
      {inc > 0 ? (
        <div style={{position: 'absolute', left: 1240, top: 190, width: 300, transformOrigin: 'top', transform: `scaleY(${inc})`, opacity: Math.min(1, inc * 2), borderRadius: 14, background: C.panel2, border: `2px solid ${C.teal}`, padding: '14px 24px', boxSizing: 'border-box'}}>
          <div style={{...txt(24, 700, C.teal)}}>reg51.h brings in</div>
          {['P0', 'P1', 'P2', 'P3', 'TMOD', '…'].map((n, i) => <div key={i} style={{...txt(30, 700, '#ffd08a', true), lineHeight: '40px'}}>{n}</div>)}
        </div>
      ) : null}
      {/* the mini register strip and the pin */}
      {s2O > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: s2O}}>
          <Svg>
            <Lamps x0={1240} y={480} step={70} r={25} lit={i => (i === 7 ? e('16.24s', 8) : 0)} labels={['P1.7', 'P1.6', 'P1.5', 'P1.4', 'P1.3', 'P1.2', 'P1.1', 'P1.0']} ls={24} />
            {S.on('20.88s') ? (
              <g opacity={S.lin('20.88s', 10)}>
                <rect x={1300} y={720} width={440} height={130} rx={14} fill="#232833" stroke={C.blue} strokeWidth={4} />
                <rect x={1720} y={700} width={20} height={24} fill={C.gold} />
                <line x1={1730} y1={545} x2={1730} y2={lerp(545, 700, S.ease('20.88s', 14))} stroke={C.gold} strokeWidth={6} />
                <Tx x={1500} y={800} s={30} c="#dbe9ff" w={800}>8051</Tx>
                <Tx x={1700} y={690} s={26} c={C.gold} mono a="end">P1.0</Tx>
              </g>
            ) : null}
          </Svg>
          {S.on('16.24s') ? <div style={{position: 'absolute', left: 1700, top: 560, padding: '4px 14px', borderRadius: 8, background: C.blue, ...txt(28, 800, C.bg, true), transform: `translateY(${(1 - S.sp('16.24s')) * -20}px)`}}>led</div> : null}
        </div>
      ) : null}
      {/* while (1): a roundabout with no exit */}
      {ring > 0 ? (
        <Svg>
          <g opacity={ring}>
            {exit > 0 ? (
              <g opacity={exit}>
                <rect x={RC.x + RC.r * 0.62} y={RC.y + RC.r * 0.62} width={210} height={56} fill={R.road} transform={`rotate(45 ${RC.x + RC.r * 0.62} ${RC.y + RC.r * 0.62}) translate(0,-28)`} />
                <line x1={RC.x + RC.r * 0.62 + 40} y1={RC.y + RC.r * 0.62 + 40} x2={RC.x + RC.r * 0.62 + 150} y2={RC.y + RC.r * 0.62 + 150} stroke="#c9ced8" strokeWidth={3} strokeDasharray="12 10" />
                <g transform={`rotate(-45 ${RC.x + 222} ${RC.y + 222})`}>
                  <rect x={RC.x + 222 - 46} y={RC.y + 222 - 8} width={92} height={16} rx={8} fill="#f3efe6" />
                  {[0, 1, 2].map(i => <rect key={i} x={RC.x + 222 - 40 + i * 30} y={RC.y + 222 - 8} width={15} height={16} fill={C.red} />)}
                </g>
                <Tx x={RC.x + 236} y={RC.y + 330} s={26} c={C.red} w={800} a="start">no exit</Tx>
              </g>
            ) : null}
            <circle cx={RC.x} cy={RC.y} r={RC.r} fill="none" stroke={R.road} strokeWidth={48} strokeDasharray={`${2 * Math.PI * RC.r * ring} 9999`} transform={`rotate(-90 ${RC.x} ${RC.y})`} />
            <circle cx={RC.x} cy={RC.y} r={RC.r - 60} fill={rgba(C.blue, 0.08)} stroke={rgba(C.blue, 0.4)} strokeWidth={3} />
            <Tx x={RC.x} y={RC.y + 12} s={30} c={C.dim} mono>while (1)</Tx>
            {side > 0 ? <line x1={RC.x + RC.r + 20} y1={RC.y} x2={RC.x + RC.r + 20 + 120 * side} y2={RC.y} stroke={R.road} strokeWidth={36} /> : null}
            {stops.map((s, i) => {
              const sx = RC.x + RC.r * Math.cos(s.a * Math.PI / 180), sy = RC.y + RC.r * Math.sin(s.a * Math.PI / 180);
              return <circle key={i} cx={sx} cy={sy} r={14} fill={stopIdx === i ? C.gold : '#5a6274'} />;
            })}
            {S.on('32.24s') ? <circle cx={mk.x} cy={mk.y} r={20} fill={C.blue} stroke="#ffffff" strokeWidth={4} /> : null}
          </g>
        </Svg>
      ) : null}
      {ring > 0 ? stops.map((s, i) => {
        const lx = RC.x + (RC.r + 62) * Math.cos(s.a * Math.PI / 180), ly = RC.y + (RC.r + 52) * Math.sin(s.a * Math.PI / 180);
        const isRight = i === 1;
        return <div key={i} style={{position: 'absolute', left: lx - 90 + (isRight ? 20 : 0), top: ly - 22 - (isRight ? 46 : 0), width: 180, textAlign: 'center', opacity: ring, ...txt(28, 700, stopIdx === i ? C.gold : C.text, true)}}>{s.t}</div>;
      }) : null}
      {side > 0 ? <div style={{position: 'absolute', left: RC.x + RC.r + 30, top: RC.y + 28, opacity: side, padding: '6px 14px', borderRadius: 10, background: '#111318', border: `2px solid ${C.blue}`, ...txt(32, 700, C.blue, true)}}>{count > 0 || S.on('41.44s') ? `${count}…` : '0'}</div> : null}
      {ring > 0 ? <Illus x={RC.x - 90} y={RC.y + RC.r + 120} at="26.64s" /> : null}
    </>
  );
};

// ================================================================ S3-4 The blink, bit by bit
const PIN0 = {x: 1450, y: 600};
/** The register strip, its wires to the chip, and the LED circuit (global coordinates). */
const Blink51: React.FC<{bit0: number; wires: number; circ: number; supply: number; led: number; dots: number; busy: number; ringed?: boolean}> = ({bit0, wires, circ, supply, led, dots, busy}) => (
  <g>
    <Lamps x0={750} y={250} step={100} r={34} lit={i => (i === 7 ? bit0 : 0)} labels={['P1.7', 'P1.6', 'P1.5', 'P1.4', 'P1.3', 'P1.2', 'P1.1', 'P1.0']} ls={24} lc={i => (i === 7 ? '#cfe3ff' : C.dim)} />
    {wires > 0 ? (
      <g opacity={wires}>
        {Array.from({length: 8}, (_, i) => <line key={i} x1={750 + i * 100} y1={322} x2={750 + i * 100} y2={lerp(322, 585, wires)} stroke={i === 7 ? mix('#5a6274', C.blue, bit0) : '#5a6274'} strokeWidth={4} />)}
        <rect x={690} y={600} width={820} height={120} rx={14} fill={mix('#232833', '#2c4772', busy)} stroke={C.blue} strokeWidth={4} />
        {busy > 0 ? <rect x={690} y={600} width={820} height={120} rx={14} fill="none" stroke={rgba(C.blue, 0.5 * busy)} strokeWidth={22} /> : null}
        {Array.from({length: 8}, (_, i) => <rect key={'p' + i} x={750 + i * 100 - 9} y={585} width={18} height={16} fill="#8a93a6" />)}
        <Tx x={900} y={672} s={34} c="#dbe9ff" w={800}>8051</Tx>
      </g>
    ) : null}
    {circ > 0 ? (
      <g opacity={circ}>
        <line x1={1640} y1={200} x2={1780} y2={200} stroke={mix('#8a93a6', C.gold, supply)} strokeWidth={6} />
        <line x1={1710} y1={200} x2={1710} y2={225} stroke="#c9ced8" strokeWidth={5} />
        <Resistor x={1710} y={225} len={110} vertical />
        <line x1={1710} y1={335} x2={1710} y2={372} stroke="#c9ced8" strokeWidth={5} />
        <Led x={1710} y={400} on={led} rot={90} s={0.85} />
        <line x1={1710} y1={424} x2={1710} y2={560} stroke="#c9ced8" strokeWidth={5} />
        <line x1={1710} y1={560} x2={lerp(1710, PIN0.x, circ)} y2={560} stroke="#c9ced8" strokeWidth={5} />
        {circ > 0.95 ? <circle cx={PIN0.x} cy={560} r={8} fill="#c9ced8" /> : null}
        {dots > 0 ? <Dots pts={[[1710, 200], [1710, 560], [PIN0.x, 560], [PIN0.x, 600]]} phase={dots} n={14} c={C.gold} r={7} /> : null}
      </g>
    ) : null}
  </g>
);
export const F12: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const bit0 = S.on('25.04s') ? e('25.04s', 6) : S.on('17.04s') ? 1 - e('17.04s', 6) : e('0.48s', 8);
  const lit = S.on('21.52s') && !S.on('26.72s') ? 1 : 0;
  const led = S.on('26.72s') ? 1 - e('26.72s', 6) : e('21.52s', 8);
  const flow = S.on('19.84s') && !S.on('25.04s');
  const dots = flow ? ((S.f - S.at('19.84s')) / 40) % 1 + 0.0001 : 0;
  const pinV = S.on('25.04s') ? '5 V' : S.on('18.72s') ? '0 V' : null;
  const busy = e('45.20s', 12);
  const st = {bit0, wires: e('5.20s', 18), circ: e('7.68s', 22), supply: e('8.88s', 8), led: led * (lit || S.on('26.72s') ? 1 : 1), dots, busy};
  // invert: active low, for under a second, on the ringed pair only
  const RG = {x: 1395, y: 185, w: 400, h: 290};
  const i0 = S.at('13.44s'), i1 = S.at('s1', -4);
  const invOn = S.f >= i0 && S.f < i1;
  const amt = invOn ? clamp01(Math.min((S.f - i0) / 4, (i1 - S.f) / 4)) : 0;
  const ring = S.on('12.24s') && !S.on('s1', 6) ? S.ease('12.24s', 10) : 0;
  const ticks = S.on('32.08s') ? clamp01(S.lin('32.08s', 140)) : 0;
  const full = e('36.96s', 12);
  const fill = Math.max(ticks * 0.85, full);
  const stack = e('40.80s', 20);
  return (
    <>
      <CCard x={80} y={330} w={560} s={32} at="0.48s" lines={['while (1) {', '  led = 0; delay(100);', '  led = 1; delay(100);', '}']}
        hl={[{at: '15.36s', a: 2, b: 2}, {at: '23.60s', a: 3, b: 3, until: '30.48s'}, {at: '30.48s', a: 3, b: 3, c: C.gold}]}
        marks={[{at: '15.36s', line: 2, a: 2, b: 10, out: '23.60s'}, {at: '23.60s', line: 3, a: 2, b: 10, out: '30.48s'}, {at: '30.48s', line: 3, a: 11, b: 21}]} />
      <Svg>
        <g opacity={S.on('0.48s') ? S.lin('0.48s', 10) : 0}><Blink51 {...st} /></g>
        {S.on('1.36s') ? <path d={`M710,${200 - 16 * S.ease('1.36s', 12)} V184 H1490 V${200 - 16 * S.ease('1.36s', 12)}`} fill="none" stroke={C.blue} strokeWidth={4} opacity={S.lin('1.36s', 10)} /> : null}
        {ring > 0 ? <rect x={RG.x} y={RG.y} width={RG.w} height={RG.h} rx={30} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" opacity={ring} /> : null}
      </Svg>
      <In at="1.36s" x={710} y={128} from="fade"><div style={{...txt(30, 800, C.blue)}}>port 1: a register</div></In>
      <In at="8.88s" x={1630} y={142} from="fade"><div style={{...txt(30, 800, C.gold, true)}}>+5 V</div></In>
      {pinV ? <div style={{position: 'absolute', left: 1530, top: 574, padding: '2px 12px', borderRadius: 8, background: '#111318', ...txt(28, 800, pinV === '0 V' ? '#9cc8ff' : C.gold, true)}}>{pinV}</div> : null}
      {invOn ? (
        <Fx x={RG.x} y={RG.y} w={RG.w} h={RG.h} style={{borderRadius: 30, overflow: 'hidden'}} effects={amt > 0 ? [invert({amount: amt})] : []}>
          <svg width={RG.w} height={RG.h} viewBox={`${RG.x} ${RG.y} ${RG.w} ${RG.h}`} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={RG.x} y={RG.y} width={RG.w} height={RG.h} fill={C.bg} />
            <Blink51 {...st} />
          </svg>
        </Fx>
      ) : null}
      <In at="13.44s" x={1395} y={482} w={400} from="fade" out="s1"><div style={{textAlign: 'center', ...txt(34, 800, C.gold)}}>0 lights it</div></In>
      <Cap at="29.36s" y={770} out="s3" c={C.text}>writing a bit is switching a wire</Cap>
      {/* the delay: counting to 1275, a hundred times */}
      {S.on('30.48s') ? (
        <In at="30.48s" x={80} y={770} w={1760} from="up">
          <div style={{boxSizing: 'border-box', height: 225, borderRadius: 18, background: C.panel2, border: `2px solid ${C.line}`, position: 'relative'}}>
            <div style={{position: 'absolute', left: 30, top: 18, ...txt(30, 500, C.text, true)}}>
              <span style={{color: '#d6a8e8'}}>for</span> (j = <span style={{color: '#f2a97b'}}>0</span>; j &lt; <span style={{color: '#f2a97b'}}>1275</span>; j++);
            </div>
            {S.on('35.60s') ? <div style={{position: 'absolute', left: 150, top: 150, opacity: S.lin('35.60s', 8), ...txt(28, 700, '#cfe3ff', true)}}>11.0592 MHz</div> : null}
            {S.on('38.96s') ? <div style={{position: 'absolute', left: 1080, top: 104, opacity: S.lin('38.96s', 8), ...txt(32, 800, C.blue, true)}}>≈ 1 ms</div> : null}
            {S.on('36.96s') ? <div style={{position: 'absolute', left: 1080, top: 150, opacity: full, ...txt(28, 700, C.text, true)}}>1275</div> : null}
            {S.on('40.80s') ? <div style={{position: 'absolute', left: 1290, top: 18, opacity: stack, ...txt(30, 800, C.green, true)}}>delay(100) ≈ 0.1 s</div> : null}
          </div>
        </In>
      ) : null}
      {S.on('30.48s') ? (
        <Svg>
          {S.on('35.60s') ? <g opacity={S.lin('35.60s', 8)}><Crystal x={200} y={895} /></g> : null}
          {S.on('32.08s') ? (
            <g opacity={S.lin('32.08s', 6)}>
              <rect x={300} y={880} width={760} height={30} rx={6} fill="#1a1e26" stroke="#5a6274" strokeWidth={2} />
              <rect x={300} y={880} width={760 * fill} height={30} rx={6} fill={rgba(C.blue, 0.35)} />
              {Array.from({length: Math.floor(fill * 64)}, (_, i) => <line key={i} x1={304 + i * 11.8} y1={884} x2={304 + i * 11.8} y2={906} stroke="#cfe3ff" strokeWidth={2} />)}
            </g>
          ) : null}
          {stack > 0 ? Array.from({length: 100}, (_, i) => {
            const y = lerp(895, 838 + i * 1.5, stack);
            return <rect key={i} x={lerp(300, 1300, stack)} y={y} width={lerp(760, 500, stack)} height={1.1} fill={rgba(C.blue, 0.9)} opacity={i < 100 * stack ? 1 : 0} />;
          }) : null}
        </Svg>
      ) : null}
      <In at="45.20s" x={1080} y={640} from="fade"><div style={{...txt(30, 800, '#dbe9ff')}}>busy, counting</div></In>
    </>
  );
};

// ================================================================ S3-5 The same blink, friendlier
const ARD = ['void setup() {', '  pinMode(LED_BUILTIN, OUTPUT);', '}', 'void loop() {', '  digitalWrite(LED_BUILTIN, HIGH);', '  delay(1000);', '  digitalWrite(LED_BUILTIN, LOW);', '  delay(1000);', '}'];
export const F13: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const BD = {x: 1060, y: 420, w: 740, h: 380};
  const px = boardPinX(BD.x, BD.w, 13);
  const pinLit = e('11.84s', 8);
  const high = (S.on('16.56s') && !S.on('24.64s')) || S.on('28.64s'); // back on the HIGH line from 28.64 s
  const led = S.on('28.64s') ? e('28.64s', 8) : S.on('24.64s') ? 1 - e('24.64s', 6) : e('21.36s', 8);
  const circ = e('19.76s', 20);
  const cg = ccGeo(180, 30);
  // the 1000 ms bar, in real time
  const bar = S.on('25.68s') ? clamp01(S.lin('25.68s', 30)) : S.on('24.64s') ? 1 - e('24.64s', 6) * 0 : S.on('22.40s') ? clamp01(S.lin('22.40s', 30)) : 0;
  const emptied = S.on('25.68s') ? clamp01(S.lin('25.68s', 30)) : bar;
  const plate = e('28.64s', 16);
  const hinge = e('29.36s', 18);
  const pb5 = e('31.68s', 8);
  const CY2 = 340;
  return (
    <>
      <CCard x={80} y={180} w={720} s={30} at="7.64s" lines={ARD}
        hl={[{at: '8.96s', a: 1, b: 3}, {at: '13.92s', a: 4, b: 9}, {at: '16.56s', a: 5, b: 5}, {at: '22.40s', a: 6, b: 6}, {at: '24.64s', a: 7, b: 7}, {at: '25.68s', a: 8, b: 8}, {at: '28.64s', a: 5, b: 5}]} />
      <Pill at="9.84s" x={820} y={cg.mid(0) - 24} c={C.gold} s={26}>runs once</Pill>
      {/* forever: a circular arrow beside loop() */}
      {S.on('13.92s') ? (
        <Svg>
          <g opacity={S.lin('13.92s', 10)}>
            <path d={`M840,${cg.top(4)} A70,${(cg.top(8) - cg.top(4)) / 2} 0 1 1 840,${cg.top(8)}`} fill="none" stroke={C.blue} strokeWidth={6} strokeDasharray={1200} strokeDashoffset={1200 * (1 - S.ease('13.92s', 20))} />
            <polygon points={`830,${cg.top(8)} 852,${cg.top(8) - 13} 852,${cg.top(8) + 13}`} fill={C.blue} opacity={S.lin('13.92s', 6, 14)} />
          </g>
        </Svg>
      ) : null}
      <In at="13.92s" x={925} y={(cg.top(4) + cg.top(8)) / 2 - 22} from="fade" d={10}><div style={{...txt(30, 800, C.blue)}}>forever</div></In>
      <Svg>
        {S.on('0.24s') ? (
          <g opacity={S.lin('0.24s', 10)}>
            <HobbyBoard x={BD.x} y={BD.y} w={BD.w} h={BD.h} litPin={13} lit={pinLit} />
            <rect x={1250} y={560} width={370} height={150} rx={10} fill={mix('#2a2f3a', rgba(C.blue, 0.4), e('3.36s', 10))} stroke={mix('#8a93a6', C.blue, e('3.36s', 10))} strokeWidth={4} />
            <Tx x={1435} y={648} s={32} c={mix('#8a93a6', '#dbe9ff', e('3.36s', 10))} mono w={700}>{S.on('3.36s') ? 'ATmega328P' : ''}</Tx>
            {pinLit > 0 ? <Tx x={px} y={478} s={26} c={C.blue} w={800} o={pinLit}>13</Tx> : null}
          </g>
        ) : null}
        {/* output: the first stretch of wire out of pin 13 */}
        {S.on('13.04s') ? (
          <g>
            <line x1={px} y1={BD.y + 18} x2={px} y2={lerp(BD.y + 18, CY2 + 12, S.ease('13.04s', 12))} stroke={high ? C.gold : mix('#c9ced8', '#9cc8ff', 0.5)} strokeWidth={6} />
            {!S.on('19.76s') ? <polygon points={`${px},${CY2 - 6} ${px - 13},${CY2 + 18} ${px + 13},${CY2 + 18}`} fill="#9cc8ff" opacity={S.lin('13.04s', 6, 8)} /> : null}
          </g>
        ) : null}
        {circ > 0 ? (
          <g opacity={circ}>
            <line x1={px} y1={CY2} x2={1270} y2={CY2} stroke={high ? C.gold : '#c9ced8'} strokeWidth={5} />
            <Resistor x={1270} y={CY2} len={120} />
            <line x1={1390} y1={CY2} x2={1450} y2={CY2} stroke="#c9ced8" strokeWidth={5} />
            <Led x={1478} y={CY2} on={led} rot={0} s={0.85} />
            <line x1={1503} y1={CY2} x2={1660} y2={CY2} stroke="#c9ced8" strokeWidth={5} />
            <line x1={1660} y1={CY2} x2={1660} y2={CY2 + 30} stroke="#c9ced8" strokeWidth={5} />
            <Ground x={1660} y={CY2 + 30} />
          </g>
        ) : null}
        {/* the thread from PB5 to pin 13 */}
        {pb5 > 0 ? <path d={`M340,800 C700,800 ${px - 100},${BD.y + 140} ${px},${BD.y + 40}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray={1600} strokeDashoffset={1600 * (1 - pb5)} /> : null}
      </Svg>
      <In at="13.04s" x={px - 160} y={CY2 + 40} from="fade" out="19.76s"><div style={{...txt(28, 800, '#9cc8ff')}}>output</div></In>
      {S.on('17.04s') ? <div style={{position: 'absolute', left: px + 14, top: CY2 + 22, opacity: S.lin('17.04s', 8), padding: '2px 10px', borderRadius: 8, background: '#111318', ...txt(28, 800, S.on('24.64s') && !S.on('28.64s') ? '#9cc8ff' : C.gold, true)}}>{S.on('24.64s') && !S.on('28.64s') ? '0 V' : '5 V'}</div> : null}
      <In at="0.24s" x={BD.x} y={BD.y + BD.h + 12} from="fade"><div style={{...txt(30, 700, C.dim)}}>hobby board</div></In>
      {/* the 1000 ms bar */}
      {S.on('22.40s') ? (
        <div style={{position: 'absolute', left: 1180, top: 880, width: 620, opacity: S.lin('22.40s', 6)}}>
          <div style={{height: 26, borderRadius: 8, background: '#1a1e26', border: '2px solid #5a6274', overflow: 'hidden'}}>
            <div style={{width: `${(S.on('25.68s') ? emptied : bar) * 100}%`, height: '100%', background: C.blue}} />
          </div>
          <div style={{marginTop: 8, ...txt(28, 700, C.text, true)}}>1000 ms</div>
        </div>
      ) : null}
      {/* the street-name plate, lifted off PORTB bit 5 */}
      {S.on('29.36s') ? (
        <Svg>
          <g opacity={S.lin('29.36s', 10, 6)}>
            <Lamps x0={160} y={800} step={90} r={30} lit={i => (i === 2 ? pb5 : 0)} labels={['PB7', 'PB6', 'PB5', 'PB4', 'PB3', 'PB2', 'PB1', 'PB0']} ls={24} lc={i => (i === 2 && pb5 > 0 ? '#cfe3ff' : C.dim)} />
            <Tx x={100} y={740} s={28} c={C.gold} mono a="start">PORTB</Tx>
          </g>
        </Svg>
      ) : null}
      {plate > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 700, width: 760, perspective: 900}}>
          <div style={{transformOrigin: 'top center', transform: `translateY(${(1 - plate) * -60}px) rotateX(${-86 * hinge}deg)`, opacity: Math.min(1, plate * 2) * (1 - hinge)}}>
            <div style={{boxSizing: 'border-box', height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 22px', borderRadius: 12, background: '#1d5a43', border: '4px solid #e7f5ee', ...txt(30, 700, '#ffffff', true), textAlign: 'center'}}>digitalWrite(LED_BUILTIN, HIGH)</div>
          </div>
        </div>
      ) : null}
      <Cap at="33.12s" x={100} y={900} w={900} left it={false} c={C.text} s={36}>pin 13 = bit 5 of <span style={{fontFamily: MONO, color: C.gold}}>PORTB</span></Cap>
      {S.on('28.64s') ? <Illus x={850} y={885} at="28.64s" /> : null}
    </>
  );
};
