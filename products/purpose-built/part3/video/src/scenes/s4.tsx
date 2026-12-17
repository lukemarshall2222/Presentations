// Scenes for section 4: Versions (S4-1, S4-2)
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Pipe, Laptop, McuBoard, PINS, CodeCard, lerp, clamp01, mix, WATER} from '../motifs';

// S4-1: a cascade of overflow basins: boot print, query, fixed address
export const F13: React.FC = () => {
  const S = useS();
  const BX = 400, BY = 400;
  const tx: [number, number] = [BX + PINS.TX[0], BY + PINS.TX[1]];
  const labels: [string, string][] = [['8.32s', 'USB'], ['9.20s', 'WiFi'], ['10.24s', 'UART'], ['11.44s', 'some other bus']];
  let lab = ''; labels.forEach(([k, l]) => { if (S.on(k)) lab = l; });
  const basins = [[180, 650], [720, 760], [1260, 870]] as const;
  const BW = 460, BD = 110;
  const f1 = S.ease('13.24s', 20), sp1 = S.ease('15.00s', 16), sp2 = S.ease('18.16s', 16);
  const dash1 = S.on('15.00s'), dash2 = S.on('18.16s');
  const basin = (i: number, fill: number, dashed: boolean) => {
    const [x, y] = basins[i];
    const p = S.ease('12.40s', 14, i * 4);
    if (p <= 0) return null;
    return (
      <g key={i} opacity={p * (dashed ? 0.55 : 1)}>
        {fill > 0 ? <path d={`M${x + 6 + 8 * (1 - fill)},${y + BD - BD * fill} L${x + BW - 6 - 8 * (1 - fill)},${y + BD - BD * fill} L${x + BW - 24},${y + BD - 4} L${x + 24},${y + BD - 4} Z`} fill={WATER} /> : null}
        <path d={`M${x},${y} L${x + 24},${y + BD} L${x + BW - 24},${y + BD} L${x + BW},${y}`} fill="none" stroke={C.slate} strokeWidth={5} strokeLinejoin="round" strokeDasharray={dashed ? '14 10' : undefined} />
      </g>
    );
  };
  return (
    <>
      <H color={C.lilac} at={0}>Version your code: where to find it</H>
      <Svg>
        <g opacity={S.ease('2.24s', 14)}><McuBoard x={BX} y={BY} label=" " /></g>
        {S.on('2.24s') ? <g opacity={S.ease('2.24s', 14, 4)}>
          <rect x={BX - 62} y={BY - 26} width={124} height={50} rx={8} fill={rgba(C.lilac, 0.25)} stroke={C.lilac} strokeWidth={3} />
          <Tx x={BX} y={BY + 10} s={28} c={C.lilac} mono>1.3.45</Tx>
        </g> : null}
        {S.on('3.28s') && !S.on('12.40s') ? <Tx x={BX} y={BY - 130} s={56} c={C.gold} o={S.ease('3.28s', 10) * (1 - S.ease('12.40s', 8))}>?</Tx> : null}
        <Draw d={`M${tx[0]},${tx[1]} L1420,${tx[1]}`} p={S.ease('5.92s', 20)} c={C.copper} w={14} len={900} />
        <Laptop x={1610} y={tx[1] + 10} s={1.65} o={S.ease('5.92s', 14, 10)} />
        {/* the flow: from the board down into basin 1, spilling on */}
        {f1 > 0 ? <Draw d={`M${BX},${BY + 110} L${BX},${basins[0][1] + 60}`} p={f1} c={rgba(C.blue, 0.6)} w={10} len={300} /> : null}
        {sp1 > 0 ? <Draw d={`M${180 + BW},650 C${180 + BW + 50},650 ${740},700 ${760},${760 + 50}`} p={sp1} c={rgba(C.blue, 0.6)} w={10} len={300} /> : null}
        {sp2 > 0 ? <Draw d={`M${720 + BW},760 C${720 + BW + 50},760 ${1280},810 ${1300},${870 + 50}`} p={sp2} c={rgba(C.blue, 0.6)} w={10} len={300} /> : null}
        {basin(0, f1, dash1)}
        {basin(1, sp1, dash2)}
        {basin(2, sp2, false)}
        {/* basin 3's picture: a flash strip, version.o pinned at a fixed address, a probe */}
        {sp2 > 0 ? <g opacity={sp2}>
          <rect x={1300} y={900} width={380} height={40} rx={4} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
          {Array.from({length: 9}, (_, i) => <line key={i} x1={1300 + (i + 1) * 38} y1={900} x2={1300 + (i + 1) * 38} y2={940} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />)}
        </g> : null}
        {S.on('20.64s') ? (() => {
          const pin = S.ease('22.28s', 14);
          const x = lerp(1340, 1490, pin);
          return <g opacity={S.ease('20.64s', 10)}>
            {pin > 0 ? <path d={`M1490,${960} l14,0 l-7,-14 z M1497,946 L1497,942`} fill={C.gold} stroke={C.gold} strokeWidth={3} opacity={pin} /> : null}
            <rect x={x} y={902} width={150} height={36} rx={5} fill={rgba(C.lilac, 0.4)} stroke={C.lilac} strokeWidth={3} />
            <Tx x={x + 75} y={928} s={22} c={C.text} mono>version.o</Tx>
          </g>;
        })() : null}
        {S.on('23.92s') ? <g opacity={S.ease('23.92s', 10)}>
          <path d={`M1820,700 L${lerp(1820, 1620, S.ease('23.92s', 12))},880`} stroke={C.gold} strokeWidth={4} />
          <circle cx={lerp(1820, 1620, S.ease('23.92s', 12))} cy={884} r={7} fill={C.gold} />
        </g> : null}
      </Svg>
      <Lb at="5.92s" x={760} y={tx[1] - 66} w={500} s={34} c={C.copper} center>{lab || 'main path'}</Lb>
      {/* terminal text on the laptop */}
      <div style={{position: 'absolute', left: 1610 - 112, top: tx[1] + 10 - 66, width: 224, height: 128, padding: '8px 10px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.green, lineHeight: 1.4}}>
        {S.on('13.24s') ? <div style={{opacity: S.ease('13.24s', 8)}}>firmware 1.3.45</div> : null}
        {S.on('15.80s') ? <div style={{opacity: S.ease('15.80s', 8), color: C.text}}>&gt; version?</div> : null}
        {S.on('15.80s') ? <div style={{opacity: S.ease('15.80s', 8, 10)}}>1.3.45</div> : null}
      </div>
      <Lb at="12.40s" x={200} y={790} s={30} c={C.text}>best: print it at boot</Lb>
      <Lb at="12.40s" d={4} x={740} y={900} s={30} c={C.text}>if not: answer when asked</Lb>
      <Lb at="12.40s" d={8} x={1290} y={800} s={30} c={C.text}>if not: fixed address</Lb>
      <Lb at="22.28s" x={1640} y={952} s={24} c={C.gold}>fixed address</Lb>
      <Lb at="23.92s" x={1740} y={650} s={26} c={C.gold}>debugger</Lb>
      <Lb at="23.92s" d={12} x={1420} y={724} s={26} c={C.lilac} mono>reads 1.3.45</Lb>
      <Illus x={100} y={250} t="for example" at="2.24s" />
      <Illus x={100} y={980} t="illustration" at="12.40s" />
    </>
  );
};

// S4-2: three fields sized by bytes; the factory's version cast into the EEPROM's collar
export const F14: React.FC = () => {
  const S = useS();
  const FY = 250, FH = 120;
  const fields: [string, number, number, string, string][] = [['major', 100, 300, '2.12s', '11.84s'], ['minor', 420, 300, '2.84s', '12.96s'], ['build', 740, 600, '3.56s', '14.00s']];
  const vals = [['9.52s', '1'], ['10.00s', '3'], ['10.48s', '45']];
  const t0 = S.at('17.20s'), t1 = S.at('18.96s'), t2 = S.at('22.24s'), fr = Math.min(S.f, t2);
  const build = fr < t0 ? 45 : 45 + Math.floor((Math.min(fr, t1) - t0) / 12 + (fr > t1 ? (fr - t1) / 3 : 0));
  const range = S.ease('22.24s', 30);
  // EEPROM row
  const ROWY = 760;
  const embAmt = S.on('33.60s') && !S.on('36.96s') ? clamp01(Math.min(S.lin('33.60s', 24), 1 - S.lin('36.96s', 30, -30))) * 0.85 : 0;
  const cast = S.ease('33.60s', 20);
  const probe = S.ease('35.12s', 14);
  const match = S.ease('36.96s', 18);
  const two = S.ease('38.80s', 18);
  const collar = (x: number, v: string, o: number, fx: boolean) => (
    <div style={{position: 'absolute', left: x, top: ROWY - 90, width: 180, height: 180, opacity: o}}>
      <Fx x={0} y={0} w={180} h={180} effects={fx && embAmt > 0 ? [emboss({amount: embAmt, size: 22, lineWidth: 5, depth: 0.8, lightAngle: 135})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#2f6b64', border: `4px solid ${C.teal}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 58, textAlign: 'center', fontFamily: FONT, fontSize: 44, fontWeight: 800, color: '#9aa0a6', textShadow: '-2px -2px 0 #d8dde2, 2px 2px 0 #20262b', opacity: fx ? cast : 1}}>{v}</div>
      </Fx>
    </div>
  );
  return (
    <>
      <H color={C.lilac} at={0}>Major, minor, build; and every part</H>
      {fields.map(([n, x, w, k, g], i) => {
        const glow = S.on(g) ? clamp01(1 - Math.abs(S.f - S.at(g) - 8) / 10) : 0;
        const v = i === 2 ? (S.on(vals[2][0]) ? String(build) : '') : S.on(vals[i][0]) ? vals[i][1] : '';
        return (
          <In key={n} at={k} x={x} y={FY} w={w} h={FH}>
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12 + 0.3 * glow), boxShadow: glow > 0 ? `0 0 30px ${rgba(C.lilac, 0.6 * glow)}` : undefined, position: 'relative'}}>
              <div style={{position: 'absolute', left: 16, top: 8, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.lilac}}>{n}</div>
              <div style={{position: 'absolute', right: 22, bottom: 6, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>{v}</div>
            </div>
          </In>
        );
      })}
      <Lb at="5.68s" x={100} y={FY + FH + 14} s={26} c={C.dim} mono>1 byte · 0–255</Lb>
      <Lb at="5.68s" x={420} y={FY + FH + 14} s={26} c={C.dim} mono>1 byte · 0–255</Lb>
      <Lb at="7.84s" x={740} y={FY + FH + 14} s={26} c={C.dim} mono>2 bytes · 0–65,535</Lb>
      <Svg>
        {range > 0 ? <g>
          <rect x={740} y={440} width={600} height={14} rx={7} fill="none" stroke={C.line} strokeWidth={2} />
          <rect x={742} y={442} width={596 * range} height={10} rx={5} fill={C.lilac} />
        </g> : null}
        {/* firmware, its pipe, the EEPROM */}
        {S.on('29.28s') ? <g opacity={S.ease('29.28s', 14)}>
          <rect x={120} y={ROWY - 64} width={300} height={128} rx={14} fill={rgba(C.blue, 0.16)} stroke={C.blue} strokeWidth={4} />
          <Tx x={270} y={ROWY + 11} s={32}>firmware</Tx>
          <Pipe d={`M420,${ROWY} L${lerp(600, 700, match)},${ROWY}`} w={34} />
          <rect x={880} y={ROWY - 70} width={340} height={140} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
          {Array.from({length: 6}, (_, i) => <g key={i}><line x1={910 + i * 55} y1={ROWY - 70} x2={910 + i * 55} y2={ROWY - 86} stroke={C.copper} strokeWidth={4} /><line x1={910 + i * 55} y1={ROWY + 70} x2={910 + i * 55} y2={ROWY + 86} stroke={C.copper} strokeWidth={4} /></g>)}
          <Tx x={1050} y={ROWY + 12} s={32}>EEPROM</Tx>
        </g> : null}
        {probe > 0 ? <path d={`M300,${ROWY - 64} C300,${ROWY - 170} 790,${ROWY - 190} 790,${ROWY - 96}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="10 8" opacity={probe * (1 - S.ease('38.80s', 10))} /> : null}
        {two > 0 ? <g opacity={two * (1 - 0.5 * S.ease('38.80s', 14, 18))} transform={`translate(${(1 - two) * 300},0)`}>
          <rect x={1520} y={ROWY - 70} width={300} height={140} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
          <Tx x={1670} y={ROWY + 12} s={30}>EEPROM</Tx>
        </g> : null}
      </Svg>
      {S.on('29.28s') ? <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${-match * 0}px)`}}>{collar(700, S.on('33.60s') ? 'v 1.0' : '', S.ease('29.28s', 14), true)}</div> : null}
      {two > 0 ? <div style={{position: 'absolute', left: (1 - two) * 300, top: 0}}>{collar(1340, 'v 0.9', two * (1 - 0.5 * S.ease('38.80s', 14, 18)), false)}</div> : null}
      <CodeCard x={100} y={500} w={860} s={27} gutter={C.teal} at="25.40s" lines={[{t: 'void LogVersion(struct sFirmwareVersion *v);'}]} />
      <Lb at="20.32s" x={1380} y={FY + 40} s={34} c={C.text}>numbers are cheap</Lb>
      <Lb at="22.24s" x={1356} y={428} s={28} c={C.lilac} mono>65,535</Lb>
      <Lb at="35.12s" x={460} y={ROWY - 200} s={26} c={C.teal} out="38.80s">reads the collar</Lb>
      <Lb at="36.96s" x={140} y={ROWY - 116} s={26} c={C.blue} mono>expects v 1.0</Lb>
      <Lb at="36.96s" d={10} x={720} y={ROWY + 104} s={30} c={C.green}>✓ uses it</Lb>
      <Lb at="38.80s" d={14} x={1360} y={ROWY + 104} s={30} c={C.dim}>✗ leaves it alone</Lb>
      <Cap at="43.32s" x={100} y={950} s={36} c={C.text}>check that the pieces fit</Cap>
      <Illus x={700} y={ROWY - 140} t="for example" at="33.60s" />
      <Illus x={1660} y={980} t="illustration" at="29.28s" />
    </>
  );
};
