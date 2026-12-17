// Scenes for section 1: What an embedded system is (S1-1 … S1-6)
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Fx} from '../fx';
import {R, txt, lerp, clamp01, mix, smooth, Cap, Notes, Pill, Tx, ChipG, Loop, loopGeo, loopTok, loopRingPath, Washer, Microwave, Tick, cPaint, bitOf} from '../motifs';

// ------------------------------------------------------------------ S1-1 · the kettle
const KCODE = ['while (1) {', '  if (button_pressed()) heater_on();', '  if (temp_c() >= 100)  heater_off();', '}'];
export const F03: React.FC = () => {
  const S = useS();
  const lift = (S.on('6.04s') ? S.ease('6.04s', 18) : 0) * (S.on('20.96s') ? 1 - S.ease('20.96s', 8) : 1);
  const click = S.on('20.96s') ? Math.max(0, 1 - S.lin('20.96s', 12, 6)) * (S.on('20.96s', 6) ? 1 : 0) : 0;
  const JY = -110 * lift; // the jug's lift
  const codeO = S.on('14.60s') ? S.lin('14.60s', 12) : 0;
  const recode = S.on('17.76s') ? S.lin('17.76s', 34) : 0; // characters re-code left to right
  const pour = S.on('19.36s') ? S.ease('19.36s', 22) : 0; // the bits pour down into the chip
  const fill = S.on('19.36s') ? S.lin('19.36s', 34, 8) : 0;
  const maxLen = Math.max(...KCODE.map(l => l.length));
  const tagsIn = S.on('24.56s') ? S.lin('24.56s', 12) : 0;
  const tagsBack = S.on('24.56s', 12) ? S.ease('24.56s', 16, 12) : 0;
  const rightDim = S.on('20.96s') ? 1 - S.lin('20.96s', 14) : 1;
  return (
    <>
      <H color={C.blue} at="0.36s">Embedded system</H>
      <Notes items={[{t: 'illustration', at: '2.92s'}, {t: 'for example', at: '14.60s'}]} />
      <Tx x={1000} y={250} at="4.00s" s={34} w={600} c={C.text} style={{fontStyle: 'italic'}}>a computer built into a machine,</Tx>
      <Tx x={1000} y={296} at="4.00s" s={34} w={600} c={C.text} style={{fontStyle: 'italic'}}>for one specific job</Tx>
      <Svg>
        {/* the base: hardware */}
        <g opacity={S.lin('2.92s', 12)} transform={`translate(${click * 3 * Math.sin(S.f)},0)`}>
          <rect x={190} y={800} width={680} height={120} rx={18} fill={rgba(R.paper, 0.07)} stroke={R.paper} strokeWidth={4} />
          {/* heating element on the base's top */}
          <path d={Array.from({length: 13}, (_, i) => `${i ? 'L' : 'M'}${250 + i * 44},${i % 2 ? 812 : 822}`).join(' ')} fill="none" stroke={S.on('10.40s') ? R.act : rgba(R.paper, 0.5)} strokeWidth={4} />
          {/* the switch */}
          <rect x={818} y={846} width={34} height={46} rx={8} fill={S.on('10.40s') ? rgba(R.read, 0.4) : 'none'} stroke={R.paper} strokeWidth={3} />
          <ChipG x={400} y={868} w={84} h={54} pins={3} lit={S.on('8.80s') ? 0.7 : 0} />
          {S.on('9.52s') ? (
            <g opacity={S.lin('9.52s', 10)}>
              <rect x={500} y={852} width={190} height={34} rx={6} fill={C.bg} stroke={R.decide} strokeWidth={3} />
              <rect x={504} y={856} width={182 * fill} height={26} rx={4} fill={rgba(R.decide, 0.75)} />
              <text x={595} y={910} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>memory</text>
            </g>
          ) : null}
          {S.on('10.40s') ? (
            <g stroke={R.decide} strokeWidth={3} fill="none" opacity={0.9}>
              <path d={`M442,856 L470,830 L${lerp(470, 560, S.ease('10.40s', 14))},830`} />
              <path d={`M442,880 L${lerp(442, 800, S.ease('10.40s', 18))},880 L${lerp(442, 818, S.ease('10.40s', 18))},870`} />
            </g>
          ) : null}
          <text x={190} y={960} fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={24} opacity={S.on('8.80s') ? 1 : 0}>processor</text>
        </g>
        {/* the contact */}
        <rect x={510} y={790} width={40} height={12} rx={3} fill={pour > 0 && fill < 1 ? R.decide : R.paper} opacity={S.lin('2.92s', 12)} />
        {/* the jug: software */}
        <g opacity={S.lin('2.92s', 12)} transform={`translate(0,${JY})`}>
          <path d="M240,430 Q240,410 262,410 L798,410 Q820,410 820,430 L820,770 Q820,788 802,788 L258,788 Q240,788 240,770 Z" fill={rgba(R.paper, 0.06)} stroke={R.paper} strokeWidth={4} />
          <path d="M240,470 L176,430 L184,418 L240,440" fill="none" stroke={R.paper} strokeWidth={4} strokeLinejoin="round" />
          <path d="M820,460 Q900,470 900,560 L900,680 Q900,740 820,750" fill="none" stroke={R.paper} strokeWidth={8} strokeLinecap="round" />
          <rect x={460} y={386} width={140} height={24} rx={10} fill={rgba(R.paper, 0.2)} stroke={R.paper} strokeWidth={3} />
        </g>
        {/* bits pouring through the contact */}
        {pour > 0 && fill < 1 ? Array.from({length: 8}, (_, i) => {
          const u = (S.f / 6 + i / 8) % 1;
          const x = lerp(530, 595, u), y = lerp(796, 868, u);
          return <text key={i} x={x} y={y} fill={R.decide} fontFamily={MONO} fontWeight={700} fontSize={22} textAnchor="middle">{i % 2 ? '1' : '0'}</text>;
        }) : null}
      </Svg>
      {/* the program, then its bits, inside the jug */}
      {codeO > 0 && pour < 1 ? (
        <div style={{position: 'absolute', left: 268, top: 470 + JY + pour * 220, opacity: codeO * (1 - pour), transform: `scale(${1 - 0.8 * pour})`, transformOrigin: '262px 280px'}}>
          {KCODE.map((ln, l) => (
            <div key={l} style={{...txt(24, 500, C.text, true), lineHeight: 1.5}}>
              {recode <= 0 ? cPaint(ln) : ln.split('').map((ch, i) => {
                const done = i / maxLen < recode;
                return <span key={i} style={{color: done ? R.decide : C.text}}>{done && ch !== ' ' ? bitOf(l, i) : ch}</span>;
              })}
            </div>
          ))}
        </div>
      ) : null}
      {recode > 0 && pour < 1 ? <Tx x={268} y={640 + JY} at="17.76s" out="19.36s" s={26} w={700} c={R.decide}>machine code (illustration)</Tx> : null}
      {/* hardware and software, named */}
      <div style={{opacity: rightDim}}>
        <Tx x={1000} y={420} at="6.04s" s={40} w={800} c={R.decide}>software</Tx>
        <Tx x={1000} y={476} at="14.60s" s={30} w={500} c={C.text}>a program, written in C</Tx>
        <Tx x={1000} y={518} at="17.76s" s={30} w={500} c={C.text}>⇒ compiled into machine code</Tx>
        <Tx x={1000} y={560} at="19.36s" s={30} w={500} c={C.text}>⇒ loaded onto the chip</Tx>
        <Tx x={1000} y={680} at="6.04s" s={40} w={800} c={R.paper}>hardware</Tx>
        <Tx x={1000} y={736} at="8.80s" s={30} w={500} c={C.text}>a processor</Tx>
        <Tx x={1000} y={778} at="9.52s" s={30} w={500} c={C.text}>with memory</Tx>
        <Tx x={1000} y={820} at="10.40s" s={30} w={500} c={C.text}>and connections to the outside world</Tx>
      </div>
      {/* one job; the others bounce off */}
      <Pill x={530} y={600} at="23.28s" c={C.green} s={36} solid>boil water</Pill>
      {S.on('24.56s') ? ['toast', 'wash', 'play music'].map((t, i) => {
        const x0 = 1500 + i * 60, xin = 860, y = 520 + i * 90;
        const x = lerp(lerp(x0, xin, tagsIn), x0 - 180, tagsBack);
        return <div key={t} style={{position: 'absolute', left: x, top: y, opacity: 1 - 0.5 * tagsBack, transform: `rotate(${(tagsBack - 0.5) * 10 * (i - 1)}deg)`, ...txt(30, 700, R.dim), padding: '6px 18px', borderRadius: 999, border: `2px solid ${rgba(R.dim, 0.7)}`, background: C.bg}}>{t}</div>;
      }) : null}
    </>
  );
};

// ------------------------------------------------------------------ S1-2 · the kitchen
const SEASON = ['#5fd99a', '#e8c35a', null, '#5fd99a'];
export const F04: React.FC = () => {
  const S = useS();
  // one day passes on "tomorrow", then years of seasons from "whole" until "difference."
  const day = S.on('10.60s') ? S.lin('10.60s', 36) : 0;
  const night = Math.sin(Math.PI * day);
  const yrsOn = S.on('21.36s') && !S.on('23.28s');
  const yrs = S.on('21.36s') ? Math.min(S.f, S.at('23.28s')) - S.at('21.36s') : -1; // frames into the years
  const season = yrs >= 0 ? Math.floor(yrs / 5) % 4 : 0;
  const leaf = SEASON[season];
  const sky = mix('#3d6f9c', '#0c1424', night);
  // the laptop: three windows, jostling, a fourth installs; every season its screen changes
  const win = (k: string) => (S.on(k) ? S.sp(k) : 0);
  const jostle = S.on('9.60s') ? Math.sin(S.lin('9.60s', 30) * Math.PI * 3) : 0;
  const newer = yrs >= 0 && Math.floor(yrs / 5) >= 4; // once, a newer laptop replaces it
  const variant = yrs >= 0 ? Math.floor(yrs / 5) % 3 : -1;
  // the microwave's one program
  const steps = ['read the keypad', 'heat', 'count down', 'beep'];
  const stepK = ['15.68s', '16.96s', '17.56s', '18.48s'];
  const loopClosed = S.on('18.48s', 10);
  const runStep = S.on('21.36s') ? Math.floor((S.f - S.at('21.36s')) / 5) % 4 : -1;
  const cnt = S.on('17.56s') ? Math.max(0, 3 - Math.floor((S.f - S.at('17.56s')) / 8)) : 3;
  const disp = S.on('17.56s') ? `0:0${cnt}` : S.on('13.28s') ? 'ON' : '';
  const heat = S.on('16.96s') ? Math.min(S.lin('16.96s', 8), S.on('18.48s') ? 1 - S.lin('18.48s', 8) : 1) : 0;
  const band = S.on('28.00s') ? S.ease('28.00s', 22) : 0;
  const SX = [1270, 1590], SY = [818, 918];
  const pos = [[SX[0], SY[0]], [SX[1], SY[0]], [SX[1], SY[1]], [SX[0], SY[1]]];
  return (
    <>
      <H color={C.blue} at="0.10s">A laptop versus a microwave</H>
      <Notes items={[{t: 'illustration', at: '1.20s'}]} />
      <Svg>
        <g opacity={S.lin('1.20s', 14)}>
          {/* window with a tree */}
          <rect x={760} y={250} width={400} height={290} rx={10} fill={sky} stroke={R.paper} strokeWidth={5} />
          {night > 0.3 ? <circle cx={1080} cy={300} r={18} fill="#f3efe6" opacity={(night - 0.3) * 1.4} /> : <circle cx={820} cy={300} r={22} fill={R.gold} opacity={1 - night * 2} />}
          <rect x={950} y={420} width={20} height={120} fill="#6b5a48" />
          {leaf ? <circle cx={960} cy={400} r={78} fill={rgba(leaf, 0.85)} /> : <g stroke="#6b5a48" strokeWidth={6}><line x1={960} y1={430} x2={910} y2={360} /><line x1={960} y1={420} x2={1010} y2={350} /><line x1={960} y1={430} x2={960} y2={340} /></g>}
          <line x1={960} y1={250} x2={960} y2={540} stroke={R.paper} strokeWidth={4} />
          <line x1={760} y1={395} x2={1160} y2={395} stroke={R.paper} strokeWidth={4} />
          {/* table and counter */}
          <line x1={130} y1={770} x2={780} y2={770} stroke={R.paper} strokeWidth={6} strokeLinecap="round" />
          <line x1={180} y1={770} x2={180} y2={1000} stroke={R.paper} strokeWidth={5} /><line x1={730} y1={770} x2={730} y2={1000} stroke={R.paper} strokeWidth={5} />
          <rect x={1170} y={770} width={650} height={240} fill={rgba(R.paper, 0.04)} stroke={rgba(R.paper, 0.5)} strokeWidth={3} />
          <line x1={1160} y1={770} x2={1830} y2={770} stroke={R.paper} strokeWidth={6} strokeLinecap="round" />
          {/* the laptop */}
          <g opacity={newer ? 0 : 1}>
            <rect x={240} y={470} width={420} height={280} rx={14} fill="#0e1014" stroke={R.paper} strokeWidth={4} />
            <path d="M200,768 L700,768 L680,750 L220,750 Z" fill={rgba(R.paper, 0.2)} stroke={R.paper} strokeWidth={3} />
          </g>
          {newer ? (
            <g>
              <rect x={232} y={456} width={436} height={294} rx={8} fill="#0e1014" stroke={C.text} strokeWidth={3} />
              <path d="M196,768 L704,768 L690,756 L210,756 Z" fill={rgba(C.text, 0.25)} stroke={C.text} strokeWidth={2} />
            </g>
          ) : null}
        </g>
      </Svg>
      {/* app windows on the laptop screen */}
      <div style={{position: 'absolute', left: 256, top: 486, width: 388, height: 248, overflow: 'hidden', borderRadius: 8}}>
        {yrs < 0 || yrsOn ? null : null}
        {(variant < 0 ? [
          {k: '6.00s', t: 'video', x: 14, y: 18, c: R.act},
          {k: '7.12s', t: 'document', x: 120, y: 60, c: R.paper},
          {k: '8.56s', t: 'browser', x: 60, y: 104, c: R.decide},
        ] : [
          [{t: 'game', c: R.act}, {t: 'chat', c: R.decide}],
          [{t: 'music', c: R.read}, {t: 'maps', c: C.green}, {t: 'mail', c: R.paper}],
          [{t: 'photos', c: R.act}, {t: 'code', c: R.decide}],
        ][variant].map((w: any, i: number) => ({...w, k: 0, x: 20 + i * 90, y: 20 + i * 50}))).map((w: any, i: number) => {
          const p = variant < 0 ? win(w.k) : 1;
          if (p <= 0) return null;
          const jx = variant < 0 ? jostle * 30 * (i - 1) : 0, jy = variant < 0 ? -Math.abs(jostle) * 12 * (i === 1 ? 1 : 0) : 0;
          return (
            <div key={w.t} style={{position: 'absolute', left: w.x + jx, top: w.y + jy, width: 200, height: 124, zIndex: variant < 0 && jostle > 0.3 && i === 0 ? 5 : i, borderRadius: 8, background: '#1b1f27', border: `2px solid ${w.c}`, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`}}>
              <div style={{height: 22, background: rgba(w.c, 0.35), borderRadius: '6px 6px 0 0', paddingLeft: 8, ...txt(16, 700, C.text)}}>{w.t}</div>
              {w.t === 'video' ? <div style={{position: 'absolute', left: 82, top: 50, width: 0, height: 0, borderLeft: `30px solid ${w.c}`, borderTop: '18px solid transparent', borderBottom: '18px solid transparent'}} /> : null}
              {w.t === 'document' ? [0, 1, 2, 3].map(r => <div key={r} style={{position: 'absolute', left: 14, top: 36 + r * 18, width: 150 - r * 20, height: 6, borderRadius: 3, background: rgba(R.paper, 0.6)}} />) : null}
              {w.t === 'browser' ? <div style={{position: 'absolute', left: 12, top: 32, width: 172, height: 16, borderRadius: 8, border: `2px solid ${rgba(R.decide, 0.7)}`}} /> : null}
            </div>
          );
        })}
        {S.on('12.16s') && variant < 0 ? (
          <div style={{position: 'absolute', left: 180, top: 150, width: 190, height: 80, borderRadius: 8, background: '#1b1f27', border: `2px dashed ${C.green}`, opacity: S.lin('12.16s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.green)}}>+ new app</div>
        ) : null}
      </div>
      {/* the laptop's tag */}
      <Tx x={455} y={800} at="3.20s" out="25.76s" center s={32} w={700} c={R.slate} width={600}>general-purpose</Tx>
      <Tx x={455} y={800} at="25.76s" center s={32} w={700} c={R.slate} width={640}>general-purpose: for anything</Tx>
      {/* the microwave and its loop */}
      <Svg>
        <g opacity={S.lin('1.20s', 14)}>
          <Microwave x={1270} y={508} k={1} disp={disp} heat={heat} keys={S.on('15.68s') && !S.on('16.96s') ? 1 : 0} dispC={C.green} />
        </g>
        {loopClosed ? (
          <g opacity={S.lin('18.48s', 10, 10)} stroke={rgba(C.text, 0.5)} strokeWidth={3} fill="none">
            <path d={`M${SX[0] + 150},${SY[0] + 22} L${SX[1] - 90},${SY[0] + 22}`} />
            <path d={`M${SX[1] + 40},${SY[0] + 46} L${SX[1] + 40},${SY[1] - 2}`} />
            <path d={`M${SX[1] - 110},${SY[1] + 22} L${SX[0] + 90},${SY[1] + 22}`} />
            <path d={`M${SX[0] - 40},${SY[1] - 2} L${SX[0] - 40},${SY[0] + 46}`} />
          </g>
        ) : null}
        {band > 0 ? <rect x={1150} y={460} width={680} height={540} rx={30} fill="none" stroke={R.gold} strokeWidth={8} strokeDasharray={`${2440 * band} 2440`} /> : null}
      </Svg>
      <Tx x={1270} y={470} at="13.28s" out="28.00s" s={28} w={700} c={C.green}>one program</Tx>
      {steps.map((t, i) => {
        const [x, y] = pos[i];
        const hot = runStep === i && !S.on('23.28s');
        return <Pill key={t} x={x} y={y} at={stepK[i]} c={hot ? C.green : R.paper} s={28} solid={hot}>{t}</Pill>;
      })}
      <Tx x={1490} y={410} at="28.00s" center s={34} w={800} c={R.gold} width={700}>embedded: married to its job</Tx>
    </>
  );
};

// ------------------------------------------------------------------ S1-3 · the Loop, and glow
export const F05: React.FC = () => {
  const S = useS();
  const CX = 800, CY = 540, K = 1.25, DWX = 1.3;
  const g = loopGeo(CX, CY, K, DWX);
  const drawn = S.on('2.64s') ? S.ease('2.64s', 18) : 0;
  const lit: [number, number, number] = [
    S.on('3.52s') ? S.lin('3.52s', 10) * (S.on('8.16s') ? 1 - 0.5 * S.lin('8.16s', 10) : 1) : 0,
    S.on('8.16s') ? S.lin('8.16s', 10) * (S.on('13.92s') ? 1 - 0.5 * S.lin('13.92s', 10) : 1) : 0,
    S.on('13.92s') ? S.lin('13.92s', 10) * (S.on('18.64s') ? 1 - 0.5 * S.lin('18.64s', 10) : 1) : 0,
  ];
  // the token: one slow lap from "Then", then faster and faster from "thousands" until it blurs
  const fT = S.at('18.64s'), fK = S.at('20.16s'), fC = S.at('22.72s');
  let laps = -1;
  if (S.f >= fT) {
    if (S.f < fK) laps = (S.f - fT) / (fK - fT) * 0.98;
    else { const u = S.f - fK; laps = 0.98 + u * 0.03 + u * u * 0.0045; }
  }
  const speed = S.f >= fK ? 0.03 + 2 * 0.0045 * (S.f - fK) : 0.02; // laps per frame
  const ring = S.f >= fK ? clamp01((speed - 0.08) / 0.18) : 0; // the laps blur into a ring
  const ringOut = S.on('26.00s') ? S.lin('26.00s', 14) : 0;
  const tokVisible = laps >= 0 && ring < 0.95;
  const fxOn = S.on('22.72s') && !S.on('26.00s');
  const gl = fxOn ? Math.min(S.lin('22.72s', 8), 1 - S.lin('25.20s', 24)) : 0;
  // which box the slow token is in
  const lapBox = laps >= 0 && laps < 1 ? (laps < 1 / 3 ? 0 : laps < 2 / 3 ? 1 : 2) : -1;
  const flash = (i: number) => (lapBox === i ? 0.6 : 0);
  const tick = S.on('18.64s') ? (S.on('18.64s', 14) ? 1 : S.lin('18.64s', 6)) : 0;
  const pulse = S.on('22.72s') ? S.lin('22.72s', 12) : 0;
  const lab = (x: number, y: number, t: string, c: string, o: number) => <text x={x} y={y} textAnchor="middle" fill={mix(R.dim, C.text, o)} fontFamily={FONT} fontWeight={800} fontSize={38}>{t}</text>;

  return (
    <>
      <H color={C.blue} at="0.10s">The embedded loop</H>
      <Notes items={[{t: 'illustration', at: '2.64s'}, {t: 'for example', at: '5.92s'}]} />
      {/* the ring the laps blur into; glow on the ring only */}
      {ring > 0 && ringOut < 1 ? (
        <Fx x={0} y={250} w={1700} h={720} effects={fxOn && gl > 0.001 ? [glow({radius: 10 + 26 * gl, intensity: Math.max(0, 2.2 * gl), threshold: 0.2, color: '#ffffff'})] : []}>
          <svg width={1700} height={720} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={loopRingPath(g)} transform="translate(0,-250)" fill="none" stroke={mix(C.text, '#ffffff', gl)} strokeWidth={12} strokeLinejoin="round" opacity={ring * (1 - ringOut)} />
          </svg>
        </Fx>
      ) : null}
      <Svg>
        <Loop cx={CX} cy={CY} k={K} dwx={DWX} o={drawn} labels={[null, null, null] as any} mem={false} lit={[Math.max(lit[0], flash(0)), Math.max(lit[1], flash(1)), Math.max(lit[2], flash(2))]}
          ret={S.on('18.64s') ? S.ease('18.64s', 14) : 0} clockTick={tick} />
        {drawn > 0 ? (
          <g opacity={drawn}>
            {lab(g.r.x, g.r.y - g.bh / 2 + 46, 'read', R.read, lit[0])}
            {lab(g.d.x, g.d.y - g.dh / 2 + 46, 'decide', R.decide, lit[1])}
            {lab(g.a.x, g.a.y - g.bh / 2 + 46, 'act', R.act, lit[2])}
          </g>
        ) : null}
        {/* read: the inputs */}
        {S.on('4.96s') ? <g opacity={S.lin('4.96s', 8)}><circle cx={g.r.x - 110} cy={g.r.y + 32} r={22} fill={rgba(R.read, 0.3)} stroke={R.read} strokeWidth={4} /><circle cx={g.r.x - 110} cy={g.r.y + 32} r={10} fill={R.read} /></g> : null}
        {S.on('5.92s') ? <text x={g.r.x + 6} y={g.r.y + 42} textAnchor="middle" fill={R.read} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={S.lin('5.92s', 8)}>19.0 °C</text> : null}
        {S.on('6.88s') ? <g opacity={S.lin('6.88s', 8)} transform={`translate(${g.r.x + 122},${g.r.y + 32})`}><rect x={-14} y={-22} width={28} height={36} rx={6} fill="none" stroke={R.read} strokeWidth={4} /><path d="M-24,-30 q-10,22 0,44 M24,-30 q10,22 0,44" fill="none" stroke={R.read} strokeWidth={3} /></g> : null}
        {/* decide: chip, rule, memory */}
        {S.on('9.56s') ? <ChipG x={g.d.x - 200} y={g.d.y + 6} w={62} h={46} pins={3} o={S.lin('9.56s', 8)} lit={0.6} /> : null}
        {S.on('10.40s') ? <text x={g.d.x + 40} y={g.d.y + 16} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={600} fontSize={27} opacity={S.lin('10.40s', 8)}><tspan fill={R.decide} fontWeight={700}>if</tspan> (t {'<'} <tspan fill={R.read}>20.0</tspan>) heat();</text> : null}
        {S.on('11.36s') ? (
          <g opacity={S.lin('11.36s', 8)}>
            <rect x={g.d.x - g.dw / 2 + 22} y={g.d.y + 40} width={(g.dw - 44) * 0.5 - 6} height={30} rx={6} fill={rgba(R.decide, S.on('12.24s') ? 0.5 : 0.25)} stroke={R.decide} strokeWidth={2} />
            <rect x={g.d.x + 6 - 2} y={g.d.y + 40} width={(g.dw - 44) * 0.5 - 6} height={30} rx={6} fill={rgba(R.decide, S.on('12.88s') ? 0.5 : 0.25)} stroke={R.decide} strokeWidth={2} />
            {S.on('12.24s') ? <text x={g.d.x - g.dw / 4 + 8} y={g.d.y + 63} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={22}>code</text> : null}
            {S.on('12.88s') ? <text x={g.d.x + g.dw / 4 - 8} y={g.d.y + 63} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={22}>data: 19.0</text> : null}
          </g>
        ) : null}
        {/* act: the outputs */}
        {S.on('16.24s') ? <g opacity={S.lin('16.24s', 8)} transform={`translate(${g.a.x - 112},${g.a.y + 32})`}><circle r={24} fill="none" stroke={R.act} strokeWidth={4} /><g transform={`rotate(${S.f * 12})`}><line x1={-16} y1={0} x2={16} y2={0} stroke={R.act} strokeWidth={4} /><line x1={0} y1={-16} x2={0} y2={16} stroke={R.act} strokeWidth={4} /></g></g> : null}
        {S.on('16.96s') ? <g opacity={S.lin('16.96s', 8)} transform={`translate(${g.a.x},${g.a.y + 30})`}><circle cy={-6} r={18} fill={rgba(R.act, 0.5)} stroke={R.act} strokeWidth={4} /><rect x={-9} y={12} width={18} height={12} fill={R.act} /></g> : null}
        {S.on('17.80s') ? <g opacity={S.lin('17.80s', 8)} transform={`translate(${g.a.x + 112},${g.a.y + 32})`}><rect x={-30} y={-22} width={60} height={42} rx={6} fill="#0b0d10" stroke={R.act} strokeWidth={4} /><text y={8} textAnchor="middle" fill={R.act} fontFamily={MONO} fontSize={20} fontWeight={700}>20</text></g> : null}
        {/* the clock's pulse train */}
        {pulse > 0 ? <path d={Array.from({length: 14}, (_, i) => `${i ? 'L' : 'M'}${g.clock.x + 48 + i * 8},${i % 2 ? g.clock.y - 14 : g.clock.y + 14} L${g.clock.x + 56 + i * 8},${i % 2 ? g.clock.y - 14 : g.clock.y + 14}`).join(' ')} fill="none" stroke={R.decide} strokeWidth={3} opacity={pulse} /> : null}
        {/* the token's trail while it speeds up */}
        {tokVisible ? Array.from({length: Math.round(1 + 10 * clamp01(speed / 0.1))}, (_, i) => {
          const p = loopTok(g, laps - i * Math.min(0.03, speed * 0.6));
          return <circle key={i} cx={p.x} cy={p.y} r={16 - i} fill={C.text} opacity={i === 0 ? 1 : 0.5 * (1 - i / 12)} />;
        }) : null}
      </Svg>
      {/* the four words, round the ring */}
      <Tx x={g.r.x} y={g.r.y - g.bh / 2 - 62} at="23.60s" center s={40} w={800} c={R.read} width={300}>read</Tx>
      <Tx x={g.d.x} y={g.d.y - 155} at="24.28s" center s={40} w={800} c={R.decide} width={300}>decide</Tx>
      <Tx x={g.a.x} y={g.a.y - g.bh / 2 - 62} at="25.28s" center s={40} w={800} c={R.act} width={300}>act</Tx>
      <Tx x={g.ctrl.x} y={890} at="26.00s" center s={40} w={800} c={C.text} width={300}>repeat</Tx>
      {/* the household example */}
      <Svg>
        <g opacity={S.lin('2.64s', 14)}>
          <line x1={1520} y1={260} x2={1520} y2={860} stroke={rgba(R.paper, 0.3)} strokeWidth={3} />
          <rect x={1590} y={300} width={170} height={130} rx={18} fill={rgba(R.paper, 0.07)} stroke={R.paper} strokeWidth={4} />
          <text x={1675} y={378} textAnchor="middle" fill={S.on('5.92s') ? R.read : R.paper} fontFamily={MONO} fontWeight={700} fontSize={32}>19.0°</text>
          <rect x={1560} y={640} width={230} height={150} rx={12} fill={rgba(R.paper, 0.07)} stroke={R.paper} strokeWidth={4} />
          {Array.from({length: 6}, (_, i) => <line key={i} x1={1590 + i * 34} y1={655} x2={1590 + i * 34} y2={775} stroke={rgba(R.paper, 0.6)} strokeWidth={6} strokeLinecap="round" />)}
          {S.on('16.24s') ? [0, 1, 2].map(i => {
            const u = ((S.f - S.at('16.24s')) / 40 + i / 3) % 1;
            return <path key={i} d={`M${1610 + i * 60},${620 - u * 90} q-12,-18 0,-36 q12,-18 0,-36`} fill="none" stroke={R.act} strokeWidth={4} strokeLinecap="round" opacity={(1 - u) * S.lin('16.24s', 10)} />;
          }) : null}
          <text x={1675} y={840} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>thermostat, radiator</text>
        </g>
      </Svg>
      <Cap at="27.16s" y={952} c={C.green} s={36}>a robot is built around this loop</Cap>
    </>
  );
};


// ------------------------------------------------------------------ S1-4 · inside the box
export const F06: React.FC = () => {
  const S = useS();
  const slide = S.on('0.48s') ? S.ease('0.48s', 26) : 0;
  const BX = 380, BY = 270, BW = 1160, BH = 620;
  const conn = S.on('17.84s') ? S.lin('17.84s', 10) : 0;
  const wire = (k: string, d = 16) => (S.on(k) ? S.ease(k, d) : 0);
  const plate = S.on('10.16s') ? 'digital signal processor' : S.on('8.00s') ? 'microprocessor' : S.on('6.84s') ? 'microcontroller' : '';
  const plateKey = S.on('10.16s') ? '10.16s' : S.on('8.00s') ? '8.00s' : '6.84s';
  const count = S.on('35.64s') ? Math.min(8, Math.floor((S.f - S.at('35.64s')) / 8)) : 0;
  const drumTurn = S.on('38.00s') ? S.ease('38.00s', 18) : 0;
  const ext = (on: boolean, x: number, y: number, label: string, icon: React.ReactNode, lit: number) => on ? (
    <g opacity={0.3 + 0.7 * lit}>
      {icon}
      <text x={x} y={y + 62} textAnchor="middle" fill={lit > 0.5 ? C.text : R.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>{label}</text>
    </g>
  ) : null;
  return (
    <>
      <H color={C.blue} at="0.10s">Inside the box</H>
      <Notes items={[{t: 'illustration', at: '0.48s'}]} />
      <Svg>
        {/* the machine stays behind as a faint outline */}
        <Washer x={720} y={240} k={1.6} o={0.5 - 0.35 * slide} />
        {/* the board on its tray */}
        <g transform={`translate(${lerp(400, 0, slide)},${lerp(-120, 0, slide)}) scale(${lerp(0.3, 1, slide)})`} style={{transformOrigin: `${BX + BW / 2}px ${BY + BH / 2}px`}}>
          <rect x={BX} y={BY} width={BW} height={BH} rx={22} fill="#13211c" stroke={rgba(C.green, 0.6)} strokeWidth={4} />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${BX + 60 + i * 120},${BY + 20} l0,${60 + (i % 3) * 30} l40,40`} fill="none" stroke={rgba(C.green, 0.18)} strokeWidth={4} />)}
          {/* edge connectors */}
          {[0, 1, 2, 3, 4, 5].map(i => <rect key={'l' + i} x={BX - 10} y={BY + 120 + i * 60} width={26} height={34} rx={4} fill={mix(rgba(R.paper, 0.4), R.read, conn)} />)}
          {[0, 1, 2, 3].map(i => <rect key={'r' + i} x={BX + BW - 16} y={BY + 130 + i * 70} width={26} height={34} rx={4} fill={mix(rgba(R.paper, 0.4), R.read, conn)} />)}
          {/* CPU */}
          <ChipG x={800} y={510} w={220} h={160} pins={6} label={S.on('3.36s') ? 'CPU' : undefined} ls={52} lit={S.on('3.36s') ? 0.6 : 0} />
          {S.on('12.64s') ? Array.from({length: 6}, (_, i) => {
            const u = ((S.f - S.at('12.64s')) / 24 + i / 6) % 1;
            return <rect key={i} x={lerp(640, 960, u)} y={462 + (i % 3) * 8} width={18} height={6} rx={3} fill={R.read} opacity={Math.sin(Math.PI * u)} />;
          }) : null}
          {/* memory */}
          <g opacity={S.on('14.08s') ? 1 : 0.55}>
            <rect x={1050} y={410} width={300} height={150} rx={10} fill={S.on('14.08s') ? rgba(R.decide, 0.2) : '#1d2a3c'} stroke={R.decide} strokeWidth={3} />
            {S.on('15.36s') ? <line x1={1205} y1={420} x2={1205} y2={550} stroke={R.decide} strokeWidth={3} /> : null}
            {S.on('14.08s') && !S.on('15.36s') ? <text x={1200} y={496} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={32}>memory</text> : null}
            {S.on('15.36s') ? <text x={1128} y={496} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>program</text> : null}
            {S.on('16.16s') ? <text x={1278} y={496} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>data</text> : null}
          </g>
          {/* power supply and timer + crystal: the support crew */}
          <g opacity={S.on('29.04s') ? 0.4 + 0.6 * S.lin('29.04s', 10) : 0.3}>
            <rect x={470} y={720} width={260} height={120} rx={10} fill={S.on('30.04s') ? rgba(R.slate, 0.25) : '#1b2522'} stroke={R.slate} strokeWidth={3} />
            {S.on('29.04s') ? <text x={600} y={790} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>power supply</text> : null}
            <rect x={1000} y={720} width={200} height={120} rx={10} fill={S.on('32.48s') ? rgba(R.decide, 0.2) : '#1b2522'} stroke={R.decide} strokeWidth={3} />
            {S.on('32.48s') ? <text x={1100} y={768} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>timer</text> : null}
            {S.on('35.64s') ? <text x={1100} y={816} textAnchor="middle" fill={count >= 8 ? C.green : R.read} fontFamily={MONO} fontWeight={700} fontSize={30}>{count} / 8</text> : null}
            <rect x={1250} y={752} width={70} height={46} rx={20} fill={S.on('33.68s') ? rgba(R.paper, 0.3) : '#1b2522'} stroke={R.paper} strokeWidth={3} />
          </g>
        </g>
        {S.on('2.48s') && !S.on('3.36s') ? null : null}
        {/* the outside world, left: other devices */}
        {S.on('20.72s') ? (
          <g fill="none" strokeWidth={4} strokeLinecap="round">
            <path d={`M${BX},${BY + 137} L${lerp(BX, 250, wire('21.84s'))},${BY + 137}`} stroke={R.read} />
            <path d={`M${BX},${BY + 377} L${lerp(BX, 250, wire('22.80s'))},${BY + 377}`} stroke={R.read} />
          </g>
        ) : null}
        {ext(S.on('21.84s'), 190, 407, 'USB', <g><rect x={150} y={382} width={80} height={46} rx={8} fill="none" stroke={R.paper} strokeWidth={4} /><rect x={170} y={396} width={40} height={18} rx={3} fill={R.paper} /></g>, wire('21.84s'))}
        {ext(S.on('22.80s'), 190, 647, 'radio', <g stroke={R.paper} strokeWidth={4} fill="none"><line x1={190} y1={667} x2={190} y2={610} /><path d="M166,612 q24,-24 48,0 M152,600 q38,-40 76,0" /></g>, wire('22.80s'))}
        {/* the outside world, right: the front panel, for people */}
        {S.on('24.84s') ? (
          <g fill="none" strokeWidth={4} strokeLinecap="round" stroke={R.read}>
            <path d={`M${BX + BW},${BY + 147} L${lerp(BX + BW, 1640, wire('25.60s'))},${BY + 147}`} />
            <path d={`M${BX + BW},${BY + 217} L${lerp(BX + BW, 1640, wire('26.36s'))},${BY + 217}`} />
            <path d={`M${BX + BW},${BY + 287} L${lerp(BX + BW, 1640, wire('26.84s', 10))},${BY + 287}`} />
          </g>
        ) : null}
        {S.on('24.84s') ? (
          <g>
            <rect x={1640} y={360} width={190} height={300} rx={16} fill={rgba(R.paper, 0.06)} stroke={R.paper} strokeWidth={3} />
            <text x={1735} y={700} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>front panel</text>
            <g opacity={0.35 + 0.65 * wire('25.60s')}>{[0, 1, 2].map(i => <rect key={i} x={1670 + i * 46} y={398} width={36} height={36} rx={8} fill={wire('25.60s') > 0.9 ? rgba(R.read, 0.6) : 'none'} stroke={R.paper} strokeWidth={3} />)}<text x={1806} y={378} textAnchor="end" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={22}>keys</text></g>
            <g opacity={0.35 + 0.65 * wire('26.36s')}>{[0, 1, 2].map(i => <circle key={i} cx={1688 + i * 46} cy={488} r={14} fill={wire('26.36s') > 0.9 ? [C.green, R.read, R.act][i] : 'none'} stroke={R.paper} strokeWidth={3} />)}<text x={1806} y={530} textAnchor="end" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={22}>lights</text></g>
            <g opacity={0.35 + 0.65 * wire('26.84s', 10)}><rect x={1662} y={552} width={146} height={50} rx={6} fill="#0b0d10" stroke={R.paper} strokeWidth={3} />{wire('26.84s', 10) > 0.9 ? <text x={1735} y={587} textAnchor="middle" fill={C.green} fontFamily={MONO} fontWeight={700} fontSize={26}>1:05</text> : null}<text x={1806} y={630} textAnchor="end" fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={22}>display</text></g>
          </g>
        ) : null}
        {/* mains in, steady out */}
        {S.on('30.04s') ? (
          <g fill="none" strokeWidth={4}>
            <path d={Array.from({length: 26}, (_, i) => `${i ? 'L' : 'M'}${130 + i * 13.5},${BY + 520 + Math.sin(i * 1.3 + S.f * 0.4) * 14}`).join(' ')} stroke={R.read} opacity={S.lin('30.04s', 8)} />
            <text x={130} y={BY + 586} fill={R.dim} stroke="none" fontFamily={FONT} fontWeight={600} fontSize={24} opacity={S.lin('30.04s', 8)}>mains</text>
            {S.on('31.60s') ? <path d={`M600,720 L600,${lerp(720, 560, S.ease('31.60s', 10))} L${lerp(600, 664, S.ease('31.60s', 14))},${lerp(720, 560, S.ease('31.60s', 10))}`} stroke={C.green} /> : null}
          </g>
        ) : null}
        {/* the crystal's fine, even wave */}
        {S.on('33.68s') ? <path d={Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'}${1250 + i * 4},${BY + 575 + Math.sin(i * 1.6 + S.f) * 8}`).join(' ')} fill="none" stroke={R.paper} strokeWidth={2.5} opacity={S.lin('33.68s', 8)} /> : null}
        {/* the drum motor: waits on the timer, then turns once */}
        {S.on('36.48s') ? (
          <g opacity={S.lin('36.48s', 8)}>
            <path d={`M1200,${BY + 520} L1600,${BY + 520} L1600,${BY + 600}`} fill="none" stroke={count >= 8 ? C.green : R.read} strokeWidth={4} strokeDasharray={count >= 8 ? undefined : '10 8'} />
            <g transform={`rotate(${drumTurn * 360} 1600 ${BY + 660})`}>
              <circle cx={1600} cy={BY + 660} r={52} fill={rgba(R.act, 0.15)} stroke={R.act} strokeWidth={4} />
              {[0, 120, 240].map(a => <line key={a} x1={1600} y1={BY + 660} x2={1600 + 40 * Math.cos(a * Math.PI / 180)} y2={BY + 660 + 40 * Math.sin(a * Math.PI / 180)} stroke={R.act} strokeWidth={4} />)}
            </g>
            <text x={1680} y={BY + 670} fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={24}>drum motor</text>
            {!S.on('38.00s') ? <text x={1420} y={BY + 506} fill={R.read} fontFamily={FONT} fontWeight={700} fontSize={24}>wait…</text> : null}
          </g>
        ) : null}
      </Svg>
      {/* the CPU's name plate */}
      {plate ? (
        <div style={{position: 'absolute', left: 800 - 300, top: 632, width: 600, textAlign: 'center', opacity: S.lin(plateKey, 8)}}>
          <span style={{...txt(30, 700, C.text), background: rgba(R.decide, 0.25), border: `2px solid ${R.decide}`, borderRadius: 10, padding: '4px 16px'}}>{plate}</span>
        </div>
      ) : null}
      <Tx x={800} y={688} at="12.64s" center s={26} w={600} c={R.dim} width={600}>runs the instructions</Tx>
      <Tx x={BX - 6} y={BY - 52} at="17.84s" s={28} w={700} c={R.read}>input and output ports</Tx>
    </>
  );
};

// ------------------------------------------------------------------ S1-5 · memory and the off switch
const FLASH = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1];
const RAMP = [0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1];
const Grid: React.FC<{x: number; y: number; bits: number[]; c: string; blank?: number; o?: number; bright?: number}> = ({x, y, bits, c, blank = 0, o = 1, bright = 0}) => (
  <g opacity={o}>
    {bits.map((b, i) => {
      const gone = (i * 37) % 32 < blank * 32;
      return <rect key={i} x={x + (i % 8) * 66} y={y + Math.floor(i / 8) * 66} width={58} height={58} rx={6} fill={b && !gone ? rgba(c, 0.6 + 0.4 * bright) : 'none'} stroke={rgba(c, 0.5)} strokeWidth={2} />;
    })}
  </g>
);
export const F07: React.FC = () => {
  const S = useS();
  const A = S.on('19.36s') ? 1 - S.lin('19.36s', 12) : 1; // part A: the power cut
  const dark = S.on('4.00s') ? S.lin('4.00s', 6) * (S.on('16.24s') ? 1 - S.lin('16.24s', 6) : 1) : 0;
  const blank = S.on('5.60s') ? S.lin('5.60s', S.at('7.76s') - S.at('5.60s')) : 0;
  const blink = S.on('16.24s') ? (Math.floor((S.f - S.at('16.24s')) / 12) % 2 === 0 ? 1 : 0.15) : 1;
  const disp = S.on('16.24s') ? '12:00' : '7:42';
  const B = S.on('19.36s') ? S.lin('19.36s', 12, 6) : 0;
  const Bshrink = S.on('38.08s') ? S.ease('38.08s', 20) : 0;
  // SRAM: a bit runs round the ring and holds; it flips in an instant
  const ringU = S.on('23.84s') ? (S.f - S.at('23.84s')) / 30 : 0;
  const bitV = S.on('25.36s') ? 0 : 1;
  // DRAM: fill, leak, refresh
  const tD = (S.f - S.at('29.36s'));
  let level = 0;
  if (S.on('29.36s')) level = S.ease('29.36s', 16);
  if (S.on('31.84s')) level = 1 - 0.45 * S.lin('31.84s', 40);
  const refT = S.on('33.28s') ? S.f - S.at('33.28s') : -1;
  if (refT >= 0) level = 1 - 0.45 * ((refT % 24) / 24);
  void tD;
  const four = S.on('36.16s') ? S.ease('36.16s', 16) : 0;
  const settle = S.on('36.92s') ? S.ease('36.92s', 12) : 0;
  const door = S.on('38.08s') ? S.lin('38.08s', 12) : 0;
  const mark = (k: string, d = 14) => (S.on(k) ? S.ease(k, d) : 0);
  const SR = {x: 150, y: 280}, DR = {x: 1000, y: 280};
  return (
    <>
      <H color={C.blue} at="0.10s">Memory and the off switch</H>
      <Notes items={[{t: 'for example', at: '1.12s', out: '19.36s'}, {t: 'simplified', at: '21.52s'}, {t: 'illustration', at: '36.16s'}]} />
      {/* ---- part A */}
      {A > 0 ? (
        <>
          <Svg>
            <g opacity={A * S.lin('1.12s', 12)}>
              <Grid x={110} y={330} bits={FLASH} c={R.decide} bright={S.on('12.60s') ? S.lin('12.60s', 10) : 0} />
              <Grid x={680} y={330} bits={RAMP} c={R.paper} blank={blank} />
              <text x={110} y={308} fill={R.decide} fontFamily={FONT} fontWeight={800} fontSize={34}>flash</text>
              <text x={680} y={308} fill={R.paper} fontFamily={FONT} fontWeight={800} fontSize={34}>RAM</text>
            </g>
            {/* the kitchen corner: ceiling lamp and the microwave */}
            <g opacity={A}>
              <line x1={1560} y1={240} x2={1560} y2={290} stroke={R.paper} strokeWidth={3} />
              <path d="M1520,290 L1600,290 L1580,320 L1540,320 Z" fill={dark > 0.5 ? 'none' : R.gold} stroke={R.paper} strokeWidth={3} />
              <path d="M1540,322 L1400,500 L1720,500 L1580,322 Z" fill={rgba(R.gold, 0.12 * (1 - dark))} />
              <Microwave x={1316} y={500} k={1.1} disp={disp} dispO={dark > 0.5 ? 0 : blink} dispC={C.green} keys={S.on('16.24s') ? (Math.floor((S.f - S.at('16.24s')) / 10) % 2) : 0} />
              <rect x={1270} y={230} width={570} height={570} fill={rgba('#000', 0.62 * dark)} />
            </g>
          </Svg>
          <div style={{opacity: A}}>
            <Tx x={680} y={616} at="7.76s" s={32} w={700} c={R.paper}>volatile: forgets</Tx>
            <Tx x={110} y={616} at="12.60s" s={32} w={700} c={R.decide}>non-volatile: keeps</Tx>
            <Pill x={370} y={680} at="14.40s" c={R.decide} s={30} solid>program</Pill>
            <Tx x={1558} y={812} at="16.24s" center s={28} w={600} c={R.dim} width={600}>the clock forgot; the keypad works</Tx>
            <Pill x={1558} y={862} at="18.00s" c={C.green} s={30}>program: still there</Pill>
            <Tx x={1558} y={812} at="4.64s" out="16.24s" center s={28} w={600} c={R.dim} width={600}>power off</Tx>
          </div>
        </>
      ) : null}
      {/* ---- part B: the two flavours of RAM */}
      {B > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: B * (1 - 0.45 * Bshrink), transform: `translate(${-30 * Bshrink}px, ${60 * Bshrink}px) scale(${1 - 0.42 * Bshrink})`, transformOrigin: '100px 280px'}}>
          <div style={{position: 'absolute', left: SR.x, top: SR.y, ...txt(38, 800, R.paper)}}>static RAM</div>
          <div style={{position: 'absolute', left: DR.x, top: DR.y, ...txt(38, 800, R.paper)}}>dynamic RAM</div>
          <Svg>
            {S.on('21.52s') ? (
              <g opacity={S.lin('21.52s', 10)}>
                {/* two inverters in a ring */}
                <g stroke={R.decide} strokeWidth={4} fill="none">
                  <path d="M380,420 L380,500 L450,460 Z" fill={rgba(R.decide, 0.15)} /><circle cx={458} cy={460} r={8} />
                  <path d="M560,620 L560,540 L490,580 Z" fill={rgba(R.decide, 0.15)} /><circle cx={482} cy={580} r={8} />
                  <path d="M466,460 L640,460 L640,580 L568,580" /><path d="M474,580 L300,580 L300,460 L380,460" />
                </g>
                {S.on('23.84s') ? (() => {
                  const u = ringU % 1; const per = 2 * 340 + 2 * 120; const d = u * per;
                  let x, y;
                  if (d < 340) { x = 300 + d; y = 460; } else if (d < 460) { x = 640; y = 460 + (d - 340); } else if (d < 800) { x = 640 - (d - 460); y = 580; } else { x = 300; y = 580 - (d - 800); }
                  return <g><circle cx={x} cy={y} r={18} fill={bitV ? R.read : R.slate} /><text x={x} y={y + 8} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={22}>{bitV}</text></g>;
                })() : null}
                <text x={700} y={470} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>bit = {S.on('23.84s') ? bitV : '·'}</text>
                {S.on('25.36s') ? <text x={700} y={516} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={28} opacity={S.lin('25.36s', 4)}>fast</text> : null}
                {S.on('26.24s') ? (
                  <g opacity={S.lin('26.24s', 10)}>
                    <rect x={270} y={390} width={400} height={260} rx={14} fill="none" stroke={R.slate} strokeWidth={3} strokeDasharray="12 8" />
                    {Array.from({length: 6}, (_, i) => <rect key={i} x={284 + i * 64} y={664} width={48} height={34} rx={6} fill={rgba(R.slate, 0.3)} stroke={R.slate} strokeWidth={2} />)}
                    <text x={270} y={740} fill={R.slate} fontFamily={FONT} fontWeight={700} fontSize={28}>six transistors: bulky</text>
                  </g>
                ) : null}
                {four > 0 ? [0, 1, 2, 3].map(i => (
                  <g key={i} opacity={four} transform={`translate(${290 + (i % 2) * 190 + (1 - settle) * (i % 2 ? 20 : -20)},${410 + Math.floor(i / 2) * 120})`}>
                    <rect x={0} y={0} width={170} height={104} rx={10} fill={rgba(R.decide, 0.12)} stroke={R.decide} strokeWidth={2.5} />
                    <line x1={30} y1={30} x2={70} y2={30} stroke={R.decide} strokeWidth={4} /><line x1={50} y1={30} x2={50} y2={60} stroke={R.decide} strokeWidth={4} />
                    <line x1={100} y1={44} x2={140} y2={44} stroke={R.decide} strokeWidth={4} /><line x1={100} y1={58} x2={140} y2={58} stroke={R.decide} strokeWidth={4} />
                  </g>
                )) : null}
              </g>
            ) : null}
            {S.on('27.48s') ? (
              <g opacity={S.lin('27.48s', 10)}>
                {/* one transistor and a capacitor */}
                <g stroke={R.decide} strokeWidth={4} fill="none">
                  <line x1={1060} y1={470} x2={1180} y2={470} /><line x1={1180} y1={440} x2={1180} y2={500} /><line x1={1196} y1={440} x2={1196} y2={500} />
                  <line x1={1196} y1={470} x2={1300} y2={470} /><line x1={1188} y1={400} x2={1188} y2={440} />
                  <line x1={1300} y1={470} x2={1300} y2={520} />
                </g>
                <rect x={1260} y={520} width={80} height={130} rx={8} fill="none" stroke={R.decide} strokeWidth={4} />
                <rect x={1264} y={646 - 122 * level} width={72} height={122 * level} rx={4} fill={rgba(R.read, 0.75)} />
                <text x={1360} y={600} fill={C.text} fontFamily={FONT} fontWeight={600} fontSize={26}>capacitor: charge</text>
                {S.on('31.84s') && !S.on('33.28s') ? [0, 1, 2].map(i => <circle key={i} cx={1300 + (i - 1) * 20} cy={660 + ((S.f / 3 + i * 7) % 24)} r={4} fill={R.read} />) : null}
                {/* the level over time: a sawtooth */}
                {S.on('31.84s') ? (() => {
                  const x0 = 1060, y0 = 720, W = 700;
                  const n = Math.max(1, Math.min(W, (S.f - S.at('31.84s')) * 6));
                  const pts: string[] = [];
                  for (let i = 0; i <= n; i += 4) {
                    const fr = S.at('31.84s') + i / 6;
                    let lv = 1 - 0.45 * clamp01((fr - S.at('31.84s')) / 40);
                    if (fr >= S.at('33.28s')) lv = 1 - 0.45 * (((fr - S.at('33.28s')) % 24) / 24);
                    pts.push(`${x0 + i},${y0 + 110 - 100 * lv}`);
                  }
                  return <g><line x1={x0} y1={y0 + 112} x2={x0 + W} y2={y0 + 112} stroke={R.dim} strokeWidth={2} /><polyline points={pts.join(' ')} fill="none" stroke={R.read} strokeWidth={4} /><text x={x0} y={y0 + 150} fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>charge over time</text></g>;
                })() : null}
                {S.on('33.28s') ? <text x={1360} y={640} fill={R.read} fontFamily={FONT} fontWeight={700} fontSize={26}>refreshed, again and again</text> : null}
              </g>
            ) : null}
          </Svg>
          <Tx x={DR.x} y={920} at="33.84s" s={32} w={700} c={C.text}>slower, but cheaper and denser</Tx>
          <Tx x={SR.x} y={920} at="26.24s" s={32} w={700} c={C.text}>fast, but bulky</Tx>
        </div>
      ) : null}
      {/* ---- part C: the non-volatile family, as height marks on a door frame */}
      {door > 0 ? (
        <div style={{opacity: door}}>
          <Svg>
            <g stroke={R.paper} strokeWidth={6} fill="none"><path d="M1150,1000 L1150,250 L1300,250 L1300,1000" /></g>
            <line x1={1150} y1={300} x2={1150} y2={1000} stroke={rgba(R.paper, 0.4)} strokeWidth={22} />
            {[['40.24s', 880], ['44.64s', 760], ['46.24s', 640], ['47.44s', 520]].map(([k, y]) => S.on(k as string) ? <line key={k as string} x1={1132} y1={y as number} x2={lerp(1132, 1210, mark(k as string))} y2={y as number} stroke={C.text} strokeWidth={5} strokeLinecap="round" /> : null)}
            {S.on('44.64s') ? <rect x={1070} y={743} width={34} height={34} rx={6} fill={rgba(R.act, 0.35 + 0.5 * Math.abs(Math.sin(S.f / 8)))} stroke={R.act} strokeWidth={3} /> : null}
          </Svg>
          <Tx x={1330} y={858} at="40.24s" s={30} w={700} c={C.text}>ROM: fixed at the {S.on('42.32s') ? 'factory' : '…'}</Tx>
          <Tx x={1330} y={738} at="44.64s" s={30} w={700} c={C.text} style={{marginLeft: 0}}>EPROM: erased with UV light</Tx>
          <Tx x={1330} y={618} at="46.24s" s={30} w={700} c={C.text}>EEPROM: erased electrically</Tx>
          <Tx x={1330} y={496} at="47.44s" s={34} w={800} c={R.decide}>flash</Tx>
          <Tx x={1440} y={502} at="49.20s" s={28} w={600} c={R.dim}>today</Tx>
        </div>
      ) : null}
    </>
  );
};

// ------------------------------------------------------------------ S1-6 · the software layers, and shrinkwrap
export const F08: React.FC = () => {
  const S = useS();
  const X = 160, W = 700;
  const wrapOn = S.on('4.88s') && !S.on('7.84s');
  const wrapAmt = wrapOn ? Math.min(S.lin('4.88s', 10), 1 - S.lin('7.30s', S.at('7.84s') - S.at('7.30s'))) : 0;
  const cut = S.on('7.30s') ? S.lin('7.30s', S.at('7.84s') - S.at('7.30s')) : 0;
  const swap = S.on('9.96s') ? S.ease('9.96s', 16) : 0;
  const fw = S.on('2.64s') ? S.sp('2.64s') : 0;
  const rtos = S.on('12.00s') ? S.sp('12.00s') : 0;
  const prog = S.on('21.20s') ? S.sp('21.20s') : 0;
  const seat = S.on('24.24s') ? S.ease('24.24s', 8) : 0;
  const notch = S.on('23.76s') ? S.lin('23.76s', 10) : 0;
  const pulse = S.on('35.28s') ? Math.sin(Math.PI * S.lin('35.28s', 14)) : 0;
  const lamp = S.on('6.84s') ? 1 : 0;
  const tl = S.on('17.60s') ? (S.on('20.16s') ? 1 - S.lin('20.16s', 10) : 1) * S.lin('17.60s', 8) : 0;
  const slot = S.on('18.08s') ? S.ease('18.08s', 16) : 0;
  const ide = S.on('27.84s') ? S.sp('27.84s') : 0;
  const tab = S.on('33.44s') ? 2 : S.on('30.72s') ? 1 : S.on('28.96s') ? 0 : -1;
  const step = S.on('34.24s') ? Math.min(3, Math.floor((S.f - S.at('34.24s')) / 8)) : -1;
  // the notch profile shared by the hardware's top and the program's underside
  const notchPath = (x: number, y: number, depth: number) => {
    const pts = [`M${x},${y}`]; const n = 7; const w = W / n;
    for (let i = 0; i < n; i++) { const a = x + i * w; pts.push(`L${a + w * 0.3},${y}`, `L${a + w * 0.3},${y + (i % 2 ? depth : -depth * 0.0) + (i % 3 === 0 ? depth : 0)}`, `L${a + w * 0.7},${y + (i % 3 === 0 ? depth : 0) + (i % 2 ? depth : 0)}`, `L${a + w * 0.7},${y}`, `L${a + w},${y}`); }
    return pts.join(' ');
  };
  const layer = (y: number, h: number, c: string, label: string, o: number, dashed = false, extra?: React.ReactNode) => (
    <div style={{position: 'absolute', left: X, top: y, width: W, height: h, opacity: o, borderRadius: 14, boxSizing: 'border-box', background: dashed ? rgba(c, 0.08) : rgba(c, 0.3), border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, display: 'flex', alignItems: 'center', paddingLeft: 26, ...txt(34, 800, C.text)}}>{label}{extra}</div>
  );
  return (
    <>
      <H color={C.blue} at="0.10s">The software layers</H>
      <Notes items={[{t: 'illustration', at: '4.88s'}, {t: 'for example', at: '9.96s'}]} />
      {/* hardware */}
      <In at="1.28s" x={X} y={850} w={W} h={100}>
        <div style={{width: W, height: 100, borderRadius: 14, background: rgba(R.slate, 0.25), border: `3px solid ${R.slate}`, display: 'flex', alignItems: 'center', paddingLeft: 26, boxSizing: 'border-box', ...txt(34, 800, C.text)}}>hardware
          <div style={{position: 'absolute', right: 30, top: 36, width: 26, height: 26, borderRadius: 13, background: lamp ? C.green : '#2a2e36', boxShadow: lamp ? `0 0 18px ${C.green}` : undefined}} />
        </div>
      </In>
      {/* firmware, sealed in shrink-wrap as it ships; the wrap is cut on "modern" */}
      {fw > 0 ? (
        <Fx x={X - 20} y={740 - (1 - fw) * 40} w={W + 40} h={110} effects={wrapOn && wrapAmt > 0.001 ? [shrinkwrap({amount: clamp01(wrapAmt), displacement: 6, highlightIntensity: 0.9, wrinkleDensity: 0.55, edgeTension: 0.5, seed: 4})] : []}>
          <div style={{position: 'absolute', left: 20, top: 10, width: W, height: 90, opacity: Math.min(1, fw * 1.5) * (1 - swap), transform: `translateX(${-swap * 60}px)`, borderRadius: 14, boxSizing: 'border-box', background: rgba(R.decide, 0.3), border: `3px solid ${R.decide}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', ...txt(34, 800, C.text)}}>
            firmware <span style={{...txt(28, 700, R.decide, true)}}>v1.0</span>
          </div>
          {wrapOn ? <div style={{position: 'absolute', left: 6, top: 0, width: W + 28, height: 110, borderRadius: 20, background: 'rgba(230,236,245,0.16)', border: '2px solid rgba(230,236,245,0.5)', opacity: wrapAmt}} /> : null}
        </Fx>
      ) : null}
      {cut > 0 && cut < 1 ? <div style={{position: 'absolute', left: X - 14, top: 742, width: (W + 28) * cut, height: 4, background: C.text, boxShadow: `0 0 10px ${C.text}`}} /> : null}
      {S.on('7.84s') && !S.on('9.00s') ? <div style={{position: 'absolute', left: X - 14, top: 740 + 120 * S.lin('7.84s', 18), width: W + 28, height: 110, borderRadius: 20, background: 'rgba(230,236,245,0.12)', border: '2px solid rgba(230,236,245,0.4)', opacity: 1 - S.lin('7.84s', 18)}} /> : null}
      {swap > 0 ? (
        <div style={{position: 'absolute', left: X + (1 - swap) * 260, top: 750, width: W, height: 90, opacity: swap, borderRadius: 14, boxSizing: 'border-box', background: rgba(R.decide, 0.3), border: `3px solid ${R.decide}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', ...txt(34, 800, C.text)}}>
          firmware <span style={{...txt(28, 700, C.green, true)}}>v1.1</span>
        </div>
      ) : null}
      {/* RTOS, optional */}
      {rtos > 0 ? layer(650 - (1 - rtos) * 30, 90, R.decide, 'RTOS', Math.min(1, rtos * 1.5), true, <span style={{...txt(26, 600, R.dim), marginLeft: 18}}>(optional)</span>) : null}
      {/* the program for this one machine */}
      {prog > 0 ? (
        <div style={{position: 'absolute', left: X, top: 520 - (1 - prog) * 40 + 12 * seat, width: W, height: 110, opacity: Math.min(1, prog * 1.5)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: mix(rgba(R.decide, 0.55), rgba(R.decide, 0.95), pulse), border: `3px solid ${R.decide}`, boxShadow: pulse > 0 ? `0 0 ${30 * pulse}px ${R.decide}` : undefined, display: 'flex', alignItems: 'center', paddingLeft: 26, boxSizing: 'border-box', ...txt(34, 800, C.text)}}>the program</div>
          {S.on('22.08s') ? (
            <svg width={120} height={100} style={{position: 'absolute', right: 30, top: 6, opacity: S.lin('22.08s', 10)}}>
              <rect x={20} y={8} width={76} height={88} rx={8} fill="none" stroke={C.text} strokeWidth={3} />
              <line x1={20} y1={26} x2={96} y2={26} stroke={C.text} strokeWidth={2} />
              <circle cx={58} cy={62} r={24} fill="none" stroke={C.text} strokeWidth={3} />
            </svg>
          ) : null}
        </div>
      ) : null}
      <Svg>
        {notch > 0 ? (
          <g opacity={notch * (1 - (S.on('25.00s') ? S.lin('25.00s', 12) : 0))}>
            <path d={notchPath(X, 850, 14)} fill="none" stroke={R.geo} strokeWidth={4} />
            <path d={notchPath(X, 630 + 12 * seat, 14)} fill="none" stroke={R.geo} strokeWidth={4} />
            
          </g>
        ) : null}
      </Svg>
      <Tx x={X} y={470} at="23.76s" out="27.84s" s={30} w={700} c={R.geo}>written for its exact hardware</Tx>
      {/* RTOS: every task before its deadline */}
      {tl > 0 ? (
        <div style={{position: 'absolute', left: 980, top: 300, width: 820, height: 400, opacity: tl}}>
          <div style={{...txt(32, 800, R.decide)}}>every task before its deadline</div>
          <svg width={820} height={340} style={{position: 'absolute', left: 0, top: 60}}>
            <line x1={20} y1={300} x2={800} y2={300} stroke={R.dim} strokeWidth={3} />
            {[{a0: 0.1, a1: 0.42, d: 0.52, c: R.read}, {a0: 0.2, a1: 0.38, d: 0.72, c: R.act}, {a0: 0.05, a1: 0.3, d: 0.95, c: C.green}].map((t, i) => {
              const len = t.a1 - t.a0;
              const startSorted = [0.04, 0.38, 0.58][i];
              const s0 = lerp(t.a0, startSorted, slot);
              const x = (v: number) => 20 + v * 780;
              const y = 40 + i * 86;
              return (
                <g key={i}>
                  <rect x={x(s0)} y={y} width={len * 780} height={50} rx={8} fill={rgba(t.c, 0.7)} />
                  <text x={x(s0) + 14} y={y + 35} fill={C.bg} fontFamily={FONT} fontWeight={800} fontSize={24}>task {i + 1}</text>
                  <line x1={x(t.d)} y1={y - 12} x2={x(t.d)} y2={y + 62} stroke={R.bad} strokeWidth={4} />
                  <path d={`M${x(t.d)},${y - 12} l24,8 l-24,8 Z`} fill={R.bad} />
                  {S.on('19.12s') ? <Tick x={x(t.d) + 40} y={y + 26} s={30} o={S.lin('19.12s', 8)} /> : null}
                </g>
              );
            })}
          </svg>
        </div>
      ) : null}
      {/* the IDE */}
      {ide > 0 ? (
        <div style={{position: 'absolute', left: 980, top: 290 + (1 - ide) * 30, width: 830, height: 640, opacity: Math.min(1, ide * 1.5), borderRadius: 18, background: '#0e1220', border: `2px solid ${rgba(R.slate, 0.6)}`, overflow: 'hidden'}}>
          <div style={{display: 'flex', borderBottom: `2px solid ${rgba(R.slate, 0.4)}`}}>
            {['editor', 'compiler', 'debugger'].map((t, i) => (
              <div key={t} style={{padding: '12px 26px', ...txt(28, 700, tab === i ? C.text : R.dim), background: tab === i ? rgba(R.decide, 0.25) : 'transparent', borderRight: `2px solid ${rgba(R.slate, 0.3)}`}}>{t}</div>
            ))}
          </div>
          <div style={{position: 'absolute', left: 30, top: 90, ...txt(22, 600, R.dim)}}>integrated development environment</div>
          {tab >= 0 ? <div style={{position: 'absolute', left: 30, top: 140, ...txt(28, 500, C.text, true)}}>{cPaint('if (door_closed()) drum_on();')}</div> : null}
          {tab >= 1 ? <div style={{position: 'absolute', left: 30, top: 196, ...txt(28, 700, R.read, true), opacity: S.lin('30.72s', 10)}}>⇒ 3A 7F 02 C4 1B 90 E8 05</div> : null}
          {tab >= 2 ? (
            <div style={{position: 'absolute', left: 30, top: 270, width: 770}}>
              {['while (1) {', '  t = temp_c();', '  if (t < 40) heater_on();', '}'].map((ln, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', height: 48, background: step === i ? rgba(R.read, 0.18) : 'transparent', borderLeft: `6px solid ${step === i ? R.read : 'transparent'}`, paddingLeft: 14}}>
                  <span style={{...txt(28, 500, C.text, true)}}>{cPaint(ln)}</span>
                </div>
              ))}
              <div style={{marginTop: 24, ...txt(28, 700, C.text, true)}}>t = <span style={{color: R.read}}>{step >= 1 ? (step >= 3 ? 39 : 38) : '?'}</span></div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
};
