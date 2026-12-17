// Chapters 9, 10 and 11: the prototype is not the product; before main(); close.
import React from 'react';
import {rainFall} from '@remotion/effects/rain-fall';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {Trail, CameraMotionBlur} from '@remotion/motion-blur';
import {random} from 'remotion';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Foot} from '../lib';
import {P, Fx, Illus, DeviceRow, ROW_X, BoardIcon, Panels, PBox, PANEL, Tanks, Scope, Probe, Mark, lerp, clamp01} from '../motifs';

// ================================================================ S0901 "It already works"
const CHECK = ['firmware updates?', 'sleep to save power?', 'watchdog?', 'room for future fixes?', 'build many, not one?', 'safety, odd commands, corner cases, broken hardware?'];
/** Animation S9-1: a maker board on a desk, LED blinking; a receipt printer prints the forgotten
    tasks on a strip that keeps coming, curls over the desk's edge and piles on the floor. */
export const S0901: React.FC = () => {
  const S = useS();
  const blink = S.on('desk', 20) ? (Math.floor((S.f - S.at('desk')) / 14) % 2 === 0 ? 1 : 0.2) : 0.2;
  // the strip: lines arrive one by one from {print}; the last one, and the pile, on {pile}
  const n = S.on('pile') ? 6 : Math.min(5, Math.floor(S.lin('print', Math.max(30, S.at('pile') - S.at('print') - 10)) * 5.999));
  const shown = S.on('print') ? n + (S.on('pile') ? 0 : 1) : 0;
  const LH = 74, top = 352;
  const stripLen = S.on('print') ? lerp(0, 6 * LH + 30, clamp01((S.f - S.at('print')) / Math.max(30, S.at('pile', 30) - S.at('print')))) : 0;
  const pile = S.ease('pile', 40, 20);
  const stamp = S.sp('pile', 60);
  return (
    <>
      <H color={P.sw}>"It already works"</H>
      {/* desk */}
      <In at="desk" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 80, top: 760, width: 1120, height: 26, borderRadius: 8, background: '#6b5440', boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 130, top: 786, width: 22, height: 150, background: '#55432f'}} />
        <div style={{position: 'absolute', left: 1120, top: 786, width: 22, height: 150, background: '#55432f'}} />
        <BoardIcon x={170} y={540} w={330} h={210} label="MCU" />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {/* loose jumper wires to an LED and a button */}
          <path d="M470,580 C560,520 600,540 660,600" fill="none" stroke="#e05a5a" strokeWidth={6} strokeLinecap="round" />
          <path d="M470,620 C560,640 600,700 660,690" fill="none" stroke="#5aa0e0" strokeWidth={6} strokeLinecap="round" />
          <path d="M470,700 C540,760 620,760 700,740" fill="none" stroke="#e0c25a" strokeWidth={6} strokeLinecap="round" />
          <circle cx={680} cy={600} r={22} fill={rgba(P.ok, blink)} stroke={P.ok} strokeWidth={4} style={{filter: blink > 0.5 ? `drop-shadow(0 0 14px ${P.ok})` : undefined}} />
          <rect x={662} y={672} width={40} height={40} rx={6} fill={P.hwFill} stroke={P.hw} strokeWidth={3} /><circle cx={682} cy={692} r={10} fill={P.hw} />
          <text x={714} y={608} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={600}>LED</text>
          <text x={714} y={700} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={600}>button</text>
        </svg>
      </In>
      <Mark x={560} y={460} at="desk" d={24} s={72} />
      <In at="desk" d={34} x={770} y={430} w={300} from="pop">
        <div style={{transform: 'rotate(-5deg)', background: '#f3df6c', color: '#3a3110', fontFamily: FONT, fontWeight: 800, fontSize: 30, padding: '22px 20px', borderRadius: 4, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', textAlign: 'center'}}>just need<br />to ship it</div>
      </In>
      <Illus x={170} y={860} t="maker board: illustration" at="desk" />
      {/* receipt printer and strip */}
      <In at="print" x={1260} y={250} w={520} h={110} from="down">
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#3b4566', border: `3px solid ${P.hw}`, boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 50, right: 50, bottom: 18, height: 10, borderRadius: 5, background: '#0b1020'}} />
          <div style={{position: 'absolute', right: 26, top: 22, width: 16, height: 16, borderRadius: 8, background: P.ok}} />
        </div>
      </In>
      {S.on('print') ? (
        <div style={{position: 'absolute', left: 1320, top: top - 4, width: 400, height: Math.min(stripLen, 1060 - top - 120), overflow: 'hidden', background: '#f6f3ea', boxShadow: '0 12px 30px rgba(0,0,0,0.45)', borderRadius: '0 0 6px 6px'}}>
          {CHECK.slice(0, shown).map((t, i) => (
            <div key={i} style={{position: 'absolute', left: 22, top: 20 + i * LH, width: 360, display: 'flex', gap: 14, alignItems: 'flex-start'}}>
              <div style={{width: 28, height: 28, flexShrink: 0, border: '3px solid #59607a', borderRadius: 4, marginTop: 2}} />
              <div style={{fontFamily: MONO, fontSize: i === 5 ? 19 : 23, color: '#1a2140', fontWeight: 700, lineHeight: 1.2}}>{t}</div>
            </div>
          ))}
        </div>
      ) : null}
      {/* the pile on the floor */}
      {pile > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: pile}}>
          {[0, 1, 2, 3, 4].map(i => (
            <path key={i} d={`M${1300 + i * 14},${942 - i * 9 * pile} q100,-${24 * pile} 200,0 t200,0`} fill="none" stroke="#e8e3d6" strokeWidth={16} strokeLinecap="round" opacity={0.9 - i * 0.1} />
          ))}
        </svg>
      ) : null}
      {S.on('pile', 60) ? (
        <div style={{position: 'absolute', left: 180, top: 260, width: 860, whiteSpace: 'nowrap', transform: `rotate(-4deg) scale(${0.6 + 0.4 * stamp})`, opacity: Math.min(1, stamp * 1.6), fontFamily: FONT, fontWeight: 800, fontSize: 48, color: P.bad, border: `6px solid ${P.bad}`, borderRadius: 14, padding: '10px 18px', textAlign: 'center', background: rgba('#0a0f1f', 0.86)}}>the prototype is not the product</div>
      ) : null}
    </>
  );
};

// ================================================================ S0902 Why a custom board
const Thermo: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const lvl = 0.5 + 0.42 * Math.sin(t / 6);
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={40} height={90}>
      <rect x={12} y={4} width={16} height={64} rx={8} fill="none" stroke={C.text} strokeWidth={3} />
      <rect x={16} y={8 + 56 * (1 - lvl)} width={8} height={56 * lvl + 8} fill={lvl > 0.5 ? P.bad : C.blue} />
      <circle cx={20} cy={76} r={12} fill={lvl > 0.5 ? P.bad : C.blue} stroke={C.text} strokeWidth={3} />
    </svg>
  );
};
const Rocket: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={50} height={90}>
    <path d="M25,4 Q42,24 40,62 L10,62 Q8,24 25,4 Z" fill={rgba(C.text, 0.15)} stroke={C.text} strokeWidth={3} />
    <circle cx={25} cy={30} r={6} fill={C.blue} />
    <path d="M10,48 L2,70 L12,64 M40,48 L48,70 L38,64" fill="none" stroke={C.text} strokeWidth={3} />
    <path d="M16,64 Q25,88 34,64" fill={C.gold} />
  </svg>
);
/** Animation S9-2: the maker board takes the reasons one by one (a wire snaps, a price tag swells,
    a battery drains, an enclosure does not fit, rain falls on it); a custom board slides in. */
export const S0902: React.FC = () => {
  const S = useS();
  const snap = S.on('snap') ? S.sp('snap', 0, {damping: 6, stiffness: 160}) : 0;
  const price = 1 + 0.5 * S.ease('price', 18);
  const batt = 1 - 0.88 * S.ease('batt', 30);
  const fit = S.ease('fit', 24);
  const rainOn = S.on('rain') && !S.on('rain', 75);
  const rainT = (S.f - S.at('rain')) / 30;
  const rows: [string, string, string][] = [['snap', 'too delicate', ''], ['price', 'too expensive', ''], ['batt', 'too power-hungry', ''], ['fit', 'wrong size or shape', ''], ['rain', 'the environment', 'heat and cold, water, space']];
  const BX = 150, BY = 360, BW = 470, BH = 300;
  return (
    <>
      <H color={P.hw}>Why a custom board</H>
      <In at="hits" x={0} y={0} w={1920} h={1080} from="fade">
        <Fx x={BX - 40} y={BY - 60} w={BW + 80} h={BH + 120} effects={rainOn ? [rainFall({time: Math.min(10, rainT), drops: 2500, seed: 7, appearance: 'soft-solid', color: '#9ecbff', opacity: 0.9})] : []}>
          <BoardIcon x={40} y={60} w={BW} h={BH} label="MCU" />
          {/* the fragile jumper wire, snapping into two halves */}
          <svg width={BW + 80} height={BH + 120} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <g transform={`rotate(${snap * 28} ${BW - 20} 110)`}><path d={`M${BW - 20},110 C${BW + 20},70 ${BW + 30},70 ${BW + (snap ? 30 : 60)},${snap ? 74 : 90}`} fill="none" stroke="#e05a5a" strokeWidth={7} strokeLinecap="round" /></g>
            {snap > 0 ? <g transform={`rotate(${-snap * 22} ${BW + 70} 150)`}><path d={`M${BW + 44},96 C${BW + 60},120 ${BW + 66},140 ${BW + 70},150`} fill="none" stroke="#e05a5a" strokeWidth={7} strokeLinecap="round" /></g>
              : <path d={`M${BW + 60},90 C${BW + 66},120 ${BW + 68},140 ${BW + 70},150`} fill="none" stroke="#e05a5a" strokeWidth={7} strokeLinecap="round" />}
          </svg>
        </Fx>
        {/* the enclosure it doesn't fit */}
        {fit > 0 ? (
          <div style={{position: 'absolute', left: BX + 60, top: lerp(BY - 260, BY + 30, fit), width: BW - 150, height: BH - 90, border: `5px dashed ${P.you}`, borderRadius: 30, opacity: Math.min(1, fit * 2)}}>
            <T s={22} w={700} c={P.you} style={{position: 'absolute', left: 14, top: -20, background: C.bg, padding: '2px 10px', borderRadius: 8, whiteSpace: 'nowrap'}}>the product's enclosure</T>
          </div>
        ) : null}
        <Mark x={BX + BW - 40} y={BY + BH - 60} ok={false} at="fit" d={24} s={70} />
        <Illus x={BX} y={BY + BH + 36} t="maker board: illustration" />
      </In>
      {/* the reasons, one row each */}
      {rows.map(([cue, label, sub], i) => {
        const y = 290 + i * 118;
        return (
          <In key={cue} at={cue} x={760} y={y} w={560} h={100} from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 24, height: '100%'}}>
              <div style={{position: 'relative', width: 120, height: 96, flexShrink: 0}}>
                {cue === 'snap' ? <svg width={120} height={96}><path d="M8,60 C30,20 50,20 56,44" fill="none" stroke="#e05a5a" strokeWidth={7} strokeLinecap="round" /><path d={`M${66 + snap * 6},${50 + snap * 10} C80,70 96,76 112,60`} fill="none" stroke="#e05a5a" strokeWidth={7} strokeLinecap="round" /></svg> : null}
                {cue === 'price' ? <svg width={120} height={96} style={{overflow: 'visible'}}><g transform={`translate(60 48) scale(${price}) translate(-60 -48)`}><path d="M24,26 H86 L106,48 L86,70 H24 Z" fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={4} /><circle cx={38} cy={48} r={6} fill={C.gold} /><text x={68} y={57} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26}>$$$</text></g></svg> : null}
                {cue === 'batt' ? <svg width={120} height={96}><rect x={14} y={24} width={84} height={48} rx={8} fill="none" stroke={C.text} strokeWidth={4} /><rect x={100} y={38} width={8} height={20} rx={2} fill={C.text} /><rect x={20} y={30} width={72 * batt} height={36} rx={4} fill={batt < 0.3 ? P.bad : P.ok} /></svg> : null}
                {cue === 'fit' ? <svg width={120} height={96}><rect x={30} y={22} width={60} height={52} rx={10} fill="none" stroke={P.you} strokeWidth={4} strokeDasharray="8 6" /><rect x={14} y={34} width={92} height={36} rx={6} fill={rgba(P.bad, 0.25)} stroke={P.bad} strokeWidth={3} /></svg> : null}
                {cue === 'rain' ? <><Thermo x={6} y={2} t={S.f} /><Rocket x={62} y={2} /></> : null}
              </div>
              <div>
                <T s={36} w={800} c={P.bad}>{label}</T>
                {sub ? <T s={24} w={500} c={C.dim}>{sub}</T> : null}
              </div>
            </div>
          </In>
        );
      })}
      {/* the custom board */}
      <In at="custom" x={1330} y={400} w={520} h={360} from="right">
        <svg width={400} height={260} style={{position: 'absolute', left: 100, top: 0, overflow: 'visible'}}>
          <rect x={0} y={0} width={320} height={220} rx={20} fill="#1d2f3f" stroke={P.hw} strokeWidth={4} />
          {[40, 80, 140, 180].map((y, i) => <path key={i} d={`M24,${y} H90 L110,${110 + (i - 1.5) * 14} H122`} fill="none" stroke={P.cu} strokeWidth={4} />)}
          {[70, 150].map((y, i) => <path key={'r' + i} d={`M198,${y} H290`} fill="none" stroke={P.cu} strokeWidth={4} />)}
          <rect x={122} y={70} width={76} height={76} rx={8} fill={P.hwFill} stroke={P.hw} strokeWidth={4} />
          <text x={160} y={115} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={18}>MCU</text>
        </svg>
        <T s={30} w={800} c={P.ok} center style={{position: 'absolute', left: 0, right: 0, top: 240, whiteSpace: 'nowrap'}}>a board made for the product</T>
        <Illus x={120} y={296} t="custom board: illustration" />
      </In>
    </>
  );
};

// ================================================================ S0903 What a custom board changes
const LAYERS = ['framework', 'libraries', 'runtime', 'board support'];
/** Animation S9-3: the built-in programmer section cracks off; the two panels return with an external
    probe reaching inside the code; framework layers squash into one thin HAL bar; then the gains. */
export const S0903: React.FC = () => {
  const S = useS();
  const crack = S.ease('lose', 26, 22);
  const away = 1 - S.lin('probe', 14);
  const sq = S.ease('hal', 30, 14);
  const L = PANEL.L, R = PANEL.R;
  return (
    <>
      <H color={P.ifc}>What a custom board changes</H>
      {/* phase 1: the maker board loses its programmer section */}
      {away > 0 ? (
        <In at="lose" x={0} y={0} w={1920} h={1080} from="fade" style={{opacity: away}}>
          <div style={{position: 'absolute', left: 560, top: 300, width: 800, height: 90, borderRadius: 16, border: `3px solid ${rgba(P.sw, 0.7)}`, background: rgba(P.sw, 0.1), opacity: 1 - S.lin('lose', 30, 30)}}>
            <T s={30} w={700} c={P.sw} center style={{lineHeight: '84px'}}>simplified environment</T>
          </div>
          <BoardIcon x={760} y={460} w={560} h={300} label="MCU" />
          <div style={{position: 'absolute', left: 560, top: 460, width: 200, height: 300, transformOrigin: '100% 100%', transform: `translate(${-crack * 60}px, ${crack * crack * 260}px) rotate(${-crack * 24}deg)`, opacity: 1 - clamp01((crack - 0.7) / 0.3)}}>
            <div style={{width: '100%', height: '100%', borderRadius: '14px 0 0 14px', background: '#1d3a33', border: `3px solid ${P.hw}`, borderRight: 'none', boxSizing: 'border-box', position: 'relative'}}>
              <div style={{position: 'absolute', left: 50, top: 100, width: 80, height: 80, borderRadius: 8, background: P.hwFill, border: `3px solid ${P.hw}`}} />
              <T s={22} w={700} c={P.hw} center style={{position: 'absolute', left: 0, right: 0, top: 200}}>programmer</T>
              <div style={{position: 'absolute', left: 20, top: 20, width: 40, height: 26, borderRadius: 4, background: '#9aa3bd'}} />
            </div>
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={760} y1={470} x2={760} y2={750} stroke={P.cu} strokeWidth={4} strokeDasharray="6 10" opacity={1 - crack} />
          </svg>
          <Illus x={760} y={790} t="snap-off programmer: some development boards" />
        </In>
      ) : null}
      {/* phase 2: the two panels and an external probe */}
      {S.on('probe') ? (
        <>
          <Panels at="probe" />
          <PBox at="probe" d={10} x={L.x + 60} y={L.y + 90} w={L.w - 120} h={130} c={P.you} sub="variables · steps · breakpoints">cross-debugger</PBox>
          <PBox at="probe" d={16} x={L.x + 60} y={L.y + 250} w={L.w - 120} h={90} c={P.you} s={24}>beyond printf: inside the code</PBox>
          <Svg><Arrow x1={L.x + L.w - 10} y1={L.y + 155} x2={R.x + 10} y2={R.y + 155} at="probe" d={20} color={P.ifc} w={9} /><Arrow x1={R.x + 10} y1={R.y + 175} x2={L.x + L.w - 10} y2={L.y + 175} at="probe" d={20} color={P.ifc} w={9} /></Svg>
          <In at="probe" d={26} x={900} y={L.y + 125} w={130} from="pop"><Probe x={0} y={0} s={1} /></In>
          {/* the layers under the code, inside the processor panel */}
          <In at="probe" d={12} x={R.x + 50} y={R.y + 90} w={R.w - 100} h={64}>
            <div style={{height: '100%', borderRadius: 12, background: rgba(P.sw, 0.25), border: `2.5px solid ${P.sw}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={28} w={800} c={C.text}>your code</T></div>
          </In>
          {S.on('hal') ? LAYERS.map((t, i) => {
            const y0 = R.y + 170 + i * 62, y1 = R.y + 170;
            return (
              <div key={t} style={{position: 'absolute', left: R.x + 50, top: lerp(y0, y1, sq), width: R.w - 100 - 150, height: lerp(54, 10, sq), borderRadius: 10, background: rgba(P.hw, 0.25), border: `2px solid ${P.hw}`, overflow: 'hidden', opacity: 1 - sq * 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <T s={24} w={700} c={C.dim}>{t}</T>
              </div>
            );
          }) : null}
          {sq > 0.6 ? (
            <div style={{position: 'absolute', left: R.x + 50, top: R.y + 166, width: R.w - 100 - 150, height: 56, borderRadius: 10, background: rgba(P.ifc, 0.3), border: `3px solid ${P.ifc}`, opacity: (sq - 0.6) / 0.4, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <T s={22} w={800} c={C.text}>vendor HAL + traditional compiler</T>
            </div>
          ) : null}
          {S.on('hal') ? (
            <div style={{position: 'absolute', left: R.x + R.w - 180, top: R.y + 166, width: 130}}>
              <T s={20} w={700} c={C.dim} center>code size</T>
              <div style={{width: 60, height: 160, margin: '6px auto 0', borderRadius: 8, border: `2px solid ${C.dim}`, position: 'relative'}}>
                <div style={{position: 'absolute', left: 4, right: 4, bottom: 4, height: lerp(150, 70, sq), borderRadius: 6, background: P.res}} />
              </div>
              <T s={20} w={700} c={P.ok} center style={{marginTop: 6, opacity: sq}}>smaller, often faster</T>
            </div>
          ) : null}
          {/* the gains */}
          <PBox at="gain" x={R.x + 50} y={R.y + 450} w={R.w - 100} h={60} c={P.time} s={24}>nothing in between: deterministic, real-time</PBox>
          <PBox at="gain" d={14} x={R.x + 50} y={R.y + 524} w={250} h={60} c={P.ifc} s={24}>RTOS (optional)</PBox>
          <PBox at="gain" d={24} x={R.x + 330} y={R.y + 524} w={R.w - 380} h={60} c={P.you} s={22}>library licence: readable</PBox>
          <Illus x={L.x} y={L.y + L.h + 10} t="layers: illustration" at="hal" />
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0904 The chasm
const DOTS = Array.from({length: 1500}, (_, i) => ({u: random('du' + i), v: random('dv' + i)}));
/** Animation S9-4: a board on a desk at a cliff edge; a plain of a million dots across a gap;
    a dolly zoom deepens the chasm; the five gauges squeeze over the far side. */
export const S0904: React.FC = () => {
  const S = useS();
  const z = S.ease('zoom', 70);
  // dolly zoom: the far side recedes towards its vanishing point while the near cliff and desk hold
  const farScale = lerp(1, 0.42, z);
    const sq = S.ease('squeeze', 40, 10);
  return (
    <>
      <H color={P.res}>The chasm</H>
      <In at="cliff" x={0} y={0} w={1920} h={1080} from="fade">
        {/* the chasm itself: darkness under both edges */}
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id="chasm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141c34" /><stop offset="0.5" stopColor="#05070f" /><stop offset="1" stopColor="#000000" /></linearGradient>
          </defs>
          <rect x={600} y={610} width={1320} height={470} fill="url(#chasm)" />
          {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={720 + i * 6} y1={660 + i * 70} x2={760 + i * 6} y2={690 + i * 70} stroke={rgba(P.hw, 0.18)} strokeWidth={3} />)}
        </svg>
        {/* far side: a plain of dots that recedes (dolly zoom) */}
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${farScale})`, transformOrigin: '1420px 560px'}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <path d="M1010,600 L3600,600 L3600,2600 L1010,2600 Z" fill="#17203a" />
            <path d="M1010,600 L990,2600 L1010,2600 Z" fill="#0d1428" />
            <path d="M1010,600 L3600,600 M1010,600 L990,2600" stroke={rgba(P.you, 0.4)} strokeWidth={3} fill="none" />
            {DOTS.map((d, i) => {
              const yy = 620 + Math.pow(d.v, 1.3) * 1400, xx = 1040 + d.u * 2400;
              return <circle key={i} cx={xx} cy={yy} r={2.5 + d.v * 6} fill={rgba(P.you, 0.35 + d.v * 0.5)} />;
            })}
          </svg>
        </div>
        <T s={32} w={800} c={P.you} style={{position: 'absolute', left: 1320, top: 548}}>a million, in the field</T>
        {/* near cliff */}
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <path d="M0,620 L700,620 L760,1080 L0,1080 Z" fill="#202a47" stroke={rgba(P.you, 0.35)} strokeWidth={3} />
        </svg>
        {/* the desk with one board */}
        <div style={{position: 'absolute', left: 180, top: 560, width: 420, height: 22, borderRadius: 6, background: '#6b5440'}} />
        <div style={{position: 'absolute', left: 210, top: 582, width: 16, height: 40, background: '#55432f'}} />
        <div style={{position: 'absolute', left: 554, top: 582, width: 16, height: 40, background: '#55432f'}} />
        <BoardIcon x={300} y={440} w={180} h={116} label="MCU" />
        <T s={28} w={700} c={C.dim} style={{position: 'absolute', left: 200, top: 650}}>one, on your desk</T>
      </In>
      <Illus x={100} y={980} t="illustration" at="cliff" />
      <In at="banner" x={110} y={300} w={600} from="pop">
        <div style={{transform: 'rotate(-3deg)', background: rgba(P.ok, 0.15), border: `3px solid ${P.ok}`, borderRadius: 12, padding: '12px 18px'}}>
          <T s={30} w={800} c={P.ok} center>worked once, in perfect conditions</T>
        </div>
      </In>
      {S.on('squeeze') ? (
        <>
          <Tanks x={1290} y={236} scale={0.4} level={[0.62, 0.62, 0.62, 0.62, 0.62].map(v => lerp(v, 0.34, sq))} cap={[0.7, 0.7, 0.7, 0.7, 0.7].map(v => lerp(v, 0.38, sq))} labels={false} o={S.lin('squeeze', 12)} slosh={[sq * (1 - sq) * 3, sq * (1 - sq) * 3, sq * (1 - sq) * 3, sq * (1 - sq) * 3, sq * (1 - sq) * 3]} />
          <In at="squeeze" d={8} x={1220} y={408} w={560}><T s={30} w={800} c={P.res} center>smaller · faster · cheaper</T></In>
          <In at="squeeze" d={40} x={1220} y={450} w={560}><T s={26} w={700} c={C.text} center>now the constraints begin</T></In>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S1001 Hello world, twice
type CL_ = {k: string; a: number | null; b: number | null; t: string; tb?: string; ind?: [number, number]};
/** The two versions as keyed lines: a = row in the bare program, b = row in the second version. */
const CODE: CL_[] = [
  {k: 'inc', a: 0, b: 0, t: '#include <stdio.h>'},
  {k: 'blank', a: 1, b: 1, t: ''},
  {k: 'main', a: 2, b: 2, t: 'int main(void) {', tb: 'int main(int argc, char *argv[]) {'},
  {k: 'if', a: null, b: 3, t: '    if (argc > 1) {'},
  {k: 'ps', a: null, b: 4, t: '        printf("Hello, %s!\\n", argv[1]);'},
  {k: 'else', a: null, b: 5, t: '    } else {'},
  {k: 'pw', a: 3, b: 6, t: '    printf("Hello, world!\\n");', tb: '        printf("Hello, world!\\n");'},
  {k: 'close', a: null, b: 7, t: '    }'},
  {k: 'ret', a: 4, b: 8, t: '    return 0;'},
  {k: 'end', a: 5, b: 9, t: '}'},
];
const paintC = (s: string) => {
  const out: React.ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*")|(#include)|\b(int|char|void|if|else|return)\b|(<stdio\.h>)/g;
  let last = 0; let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    out.push(s.slice(last, m.index));
    const col = m[1] ? C.gold : m[2] || m[4] ? C.violet : C.blue;
    out.push(<span key={m.index} style={{color: col}}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(s.slice(last));
  return out;
};
/** Animation S10-1: the bare program; the second version arrives as a code morph (unchanged lines
    stay, the printf line slides down, the if branch opens around it); the terminal runs both. */
export const S1001: React.FC = () => {
  const S = useS();
  const mp = S.ease('morph', 36);
  const RH = 46, X0 = 140, Y0 = 300, FS = 28;
  const term = S.on('run2') ? 4 : S.on('run', 20) ? 2 : 0;
  return (
    <>
      <H color={P.sw}>Hello world, twice</H>
      <In at="code" x={X0 - 30} y={Y0 - 30} w={1000} h={RH * 10 + 60}>
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      </In>
      {S.on('code') ? CODE.map(l => {
        const ya = l.a === null ? null : Y0 + l.a * RH, yb = l.b === null ? null : Y0 + l.b * RH;
        const y = ya === null ? yb! : yb === null ? ya : lerp(ya, yb, mp);
        const o = l.a === null ? clamp01((mp - 0.45) / 0.55) : S.lin('code', 12);
        const dx = l.a === null ? (1 - clamp01((mp - 0.45) / 0.55)) * 30 : 0;
        const base = {position: 'absolute' as const, left: X0 + dx, top: y, fontFamily: MONO, fontSize: FS, lineHeight: `${RH}px`, whiteSpace: 'pre' as const, color: C.text};
        if (l.tb) {
          const sw = clamp01((mp - 0.3) / 0.4);
          return (
            <React.Fragment key={l.k}>
              <div style={{...base, opacity: o * (1 - sw)}}>{paintC(l.t)}</div>
              <div style={{...base, opacity: o * sw}}>{paintC(l.tb)}</div>
            </React.Fragment>
          );
        }
        return <div key={l.k} style={{...base, opacity: o}}>{paintC(l.t)}</div>;
      }) : null}
      {/* the terminal */}
      <In at="run" x={1200} y={300} w={600} h={300}>
        <div style={{width: '100%', height: '100%', borderRadius: 16, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '18px 24px', boxSizing: 'border-box'}}>
          <T s={20} w={700} c={C.dim} mono>terminal</T>
          {[['$ ./hello', C.dim], ['Hello, world!', '#cfe8d6'], ['$ ./hello there', C.dim], ['Hello, there!', '#cfe8d6']].slice(0, term).map(([t, c], i) => (
            <div key={i} style={{fontFamily: MONO, fontSize: 30, color: c, marginTop: 10}}>{t}</div>
          ))}
        </div>
      </In>
      {['the right header', 'command-line arguments', 'fix what the compiler reports'].map((t, i) => (
        <In key={t} at="checks" d={i * 14} x={1200} y={640 + i * 70} w={620} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.ok}}>✓</span>
            <T s={30} w={700}>{t}</T>
          </div>
        </In>
      ))}
    </>
  );
};

// ================================================================ S1002 Before main() (pause beat 3)
const BAND = {x: 120, y: 300, w: 1260, h: 380};
/** Animation S10-2: the card shrinks to `int main(...) {`; the band before it is full of fog
    (fractalNoise); countdown ring; on the answer the fog starts to thin from the right. */
export const S1002: React.FC = () => {
  const S = useS();
  const clear = S.ease('clear', 50);
  const t = S.f / 30;
  return (
    <>
      <H color={P.sw}>Before <span style={{fontFamily: MONO}}>main()</span></H>
      <Ring x={1700} y={200} />
      <In at="q" x={BAND.x} y={BAND.y} w={BAND.w} h={BAND.h} from="fade">
        <Fx w={BAND.w} h={BAND.h} effects={[fractalNoise({amount: 1, fractalType: 'turbulent-smooth', brightness: -0.08, contrast: 0.9, complexity: 5, scale: 280, evolution: t * 40, offsetX: t * 24, seed: 3})]}>
          <div style={{position: 'absolute', inset: 0, background: '#9aa6c8'}} />
        </Fx>
        <div style={{position: 'absolute', inset: 0, background: '#7d8fd0', mixBlendMode: 'multiply'}} />
        {/* the fog thins from main backwards: the band clears right to left */}
        {clear > 0 ? <div style={{position: 'absolute', inset: 0, background: `linear-gradient(to left, ${C.bg} ${clear * 55}%, ${rgba(C.bg, 0)} ${clear * 55 + 22}%)`}} /> : null}
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `2px dashed ${rgba(C.dim, 0.6)}`, boxShadow: `0 0 0 10px ${C.bg} inset`}} />
        <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 20, top: -40, letterSpacing: 3, textTransform: 'uppercase'}}>before main</T>
      </In>
      <In at="q" x={1410} y={BAND.y + BAND.h / 2 - 45} w={420} h={90} from="right">
        <div style={{height: '100%', borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`, display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: MONO, fontSize: 32, color: C.text}}>
          <span style={{color: C.blue}}>int</span>&nbsp;main(...) {'{'}
        </div>
      </In>
      <In at="q" d={10} x={BAND.x} y={720} w={BAND.w}><T s={44} w={800} c={C.text} center>What has to happen first?</T></In>
      <Illus x={BAND.x} y={BAND.y + BAND.h + 100} t="fog: the unknown" at="q" />
      {S.on('clear') ? (
        <In at="clear" x={BAND.x + BAND.w - 560} y={BAND.y + 150} w={520}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.dim, textDecoration: `line-through ${P.bad} 5px`}}>"the program just runs"</span>
            <span style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, color: P.bad}}>✗</span>
          </div>
        </In>
      ) : null}
    </>
  );
};

// ================================================================ S1003 What runs first
const STARTUP = [
  {t: 'set up the stack', by: 'compiler'},
  {t: 'give variables their values', by: 'compiler'},
  {t: 'exception vectors (interrupts)', by: 'init'},
  {t: 'critical peripherals', by: 'init'},
  {t: 'C++ constructors', by: 'compiler'},
];
const VEC = ['reset vector', 'exception vectors', 'interrupt vectors', '…'];
const MAIN_X = 1690, START_X = 1170, VEC_X = 440, DOT_Y = 880;
/** The execution dot, rewinding from main to the startup code and back to the vector table. */
const RewindDot: React.FC = () => {
  const S = useS();
  const a = interpolate(S.f, [S.at('rewind'), S.at('startup', -6)], [MAIN_X, START_X], {...CL});
  const x = S.f < S.at('vector', -40) ? a : interpolate(S.f, [S.at('vector', -40), S.at('vector', -4)], [START_X, VEC_X], {...CL});
  return <div style={{position: 'absolute', left: x - 16, top: DOT_Y - 16, width: 32, height: 32, borderRadius: 32, background: P.time, boxShadow: `0 0 22px ${P.time}`}} />;
};
/** Animation S10-3: a gold execution dot runs backwards from main, leaving <Trail> ghosts; it stops at
    the startup code (five unnumbered jobs, tagged compiler / your init code) and then at the vector table. */
export const S1003: React.FC = () => {
  const S = useS();
  const vec = S.ease('vector', 18);
  return (
    <>
      <H color={P.sw}>What runs first</H>
      {/* the timeline */}
      <In at="rewind" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 160, top: DOT_Y - 3, width: 1600, height: 6, borderRadius: 3, background: rgba(P.time, 0.35)}} />
        <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 160, top: DOT_Y + 18}}>← earlier</T>
        <div style={{position: 'absolute', left: 1580, top: 380, width: 220, height: 84, borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, color: C.text}}>main()</div>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={MAIN_X} y1={466} x2={MAIN_X} y2={DOT_Y - 20} stroke={rgba(C.slate, 0.5)} strokeWidth={3} strokeDasharray="6 8" /></svg>
      </In>
      {S.on('rewind') ? <Trail layers={6} lagInFrames={2} trailOpacity={0.5}><RewindDot /></Trail> : null}
      {/* startup code */}
      <In at="startup" x={880} y={280} w={600} h={410} from="pop">
        <div style={{width: '100%', height: '100%', borderRadius: 20, border: `3px solid ${P.sw}`, background: rgba(P.sw, 0.1), padding: '18px 22px', boxSizing: 'border-box'}}>
          <T s={30} w={800} c={C.text}>startup code <span style={{fontFamily: MONO, fontSize: 26, color: C.dim}}>start / cstart</span></T>
          {STARTUP.map((j, i) => (
            <div key={j.t} style={{marginTop: 14, opacity: S.lin('startup', 10, 10 + i * 8), display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '10px 14px', borderRadius: 12, background: rgba(P.sw, 0.16), border: `2px solid ${rgba(P.sw, 0.7)}`}}>
              <T s={25} w={700}>{j.t}</T>
              {S.on('tags', i * 6) ? <span style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, whiteSpace: 'nowrap', color: C.bg, background: j.by === 'compiler' ? '#7fb4ff' : P.ifc, borderRadius: 8, padding: '3px 10px', opacity: S.lin('tags', 8, i * 6)}}>{j.by === 'compiler' ? 'by the compiler' : 'in your init code'}</span> : null}
            </div>
          ))}
        </div>
      </In>
      <Illus x={880} y={706} t="which job is whose: for example" at="tags" />
      {/* the vector table */}
      <In at="vector" x={200} y={300} w={520} h={340} from="left">
        <div style={{width: '100%', height: '100%', borderRadius: 20, border: `3px solid ${P.reg}`, background: rgba(P.reg, 0.08), padding: '16px 20px', boxSizing: 'border-box'}}>
          <T s={30} w={800} c={P.reg}>vector table</T>
          {VEC.map((v, i) => (
            <div key={i} style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 14, padding: '8px 12px', borderRadius: 10, background: i === 0 ? rgba(P.bad, 0.18 + 0.2 * vec) : rgba(P.reg, 0.1), border: `2px solid ${i === 0 ? P.bad : rgba(P.reg, 0.5)}`, boxShadow: i === 0 ? `0 0 ${20 * vec}px ${rgba(P.bad, 0.6)}` : undefined}}>
              <T s={24} w={700} c={i === 0 ? C.text : C.dim}>{v}</T>
            </div>
          ))}
        </div>
      </In>
      <Svg><Arrow x1={720} y1={376} x2={874} y2={360} at="vector" d={20} color={P.bad} w={6} /></Svg>
      <Illus x={200} y={656} t="vector table: illustration" at="vector" />
      <Foot at="vector" d={50} s={30} c={C.text}>set-up beyond the source, on any platform</Foot>
    </>
  );
};

// ================================================================ S1004 Not running one microsecond after the switch
/** The switch lever, rotating fast on {flip}. */
const Lever: React.FC = () => {
  const S = useS();
  const p = interpolate(S.f, [S.at('flip', 4), S.at('flip', 9)], [0, 1], {...CL});
  return (
    <svg width={200} height={200} style={{position: 'absolute', left: 120, top: 430, overflow: 'visible'}}>
      <rect x={40} y={60} width={120} height={110} rx={18} fill={P.hwFill} stroke={P.hw} strokeWidth={4} />
      <g transform={`rotate(${lerp(-38, 38, p)} 100 120)`}>
        <rect x={88} y={30} width={24} height={92} rx={10} fill={p > 0.5 ? P.ok : P.hw} />
      </g>
      <text x={100} y={200} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>{p > 0.5 ? 'ON' : 'OFF'}</text>
    </svg>
  );
};
const jitterWave = (w: number, lo: number, hi: number, f: number, settle: number) => {
  // a clock that starts ragged (seeded jitter) and settles into a clean square wave
  let d = `M0,${lo}`; let x = 0; let i = 0; let level = lo;
  while (x < w) {
    const k = x / w;
    const amp = Math.max(0, 1 - k / Math.max(0.05, settle));
    const half = 20 + (random('cw' + i) - 0.5) * 34 * amp;
    const top = hi + random('ch' + i) * 90 * amp;
    level = level === lo ? top : lo;
    d += ` V${level} H${Math.min(w, x + half)}`;
    x += half; i++;
  }
  void f;
  return d;
};
/** Animation S10-4: the switch flips (lever under <CameraMotionBlur>); a stopwatch reads 1 µs; three
    gold stretches build between the switch and the vector table: rails, clock, reset delay. */
export const S1004: React.FC = () => {
  const S = useS();
  const rails = S.ease('rails', 50), clk = S.ease('clock', 40), rst = S.ease('reset', 40);
  const SW = 380, SH = 230, SY = 330;
  const xs = [400, 830, 1260];
  return (
    <>
      <H color={P.time}>One microsecond later?</H>
      {S.on('flip') ? <CameraMotionBlur shutterAngle={220} samples={8}><Lever /></CameraMotionBlur> : <Lever />}
      <In at="flip" d={14} x={110} y={300} w={240} from="pop">
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <svg width={64} height={70}><circle cx={32} cy={40} r={26} fill="none" stroke={C.text} strokeWidth={4} /><rect x={26} y={4} width={12} height={8} fill={C.text} /><line x1={32} y1={40} x2={32} y2={22} stroke={P.time} strokeWidth={4} strokeLinecap="round" /></svg>
          <T s={36} w={800} c={P.time} mono>1 µs</T><T s={36} w={800} c={C.dim}>?</T>
        </div>
      </In>
      {/* the timeline from the switch to the vector table */}
      <In at="flip" d={20} x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 330, top: 700, width: 1300, height: 6, borderRadius: 3, background: rgba(P.time, 0.35)}} />
        <div style={{position: 'absolute', left: 1630, top: 650, width: 200, height: 100, borderRadius: 14, border: `3px solid ${P.reg}`, background: rgba(P.reg, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}><T s={22} w={700} c={P.reg} lh={1.2}>vector table → startup → main</T></div>
        <div style={{position: 'absolute', left: 330, top: 684, width: 4, height: 38, background: P.time}} />
        <T s={22} w={800} c={P.time} style={{position: 'absolute', left: 290, top: 730}}>1 µs</T>
      </In>
      <In at="reset" d={40} x={260} y={770} w={300}><T s={30} w={800} c={P.bad}>not yet</T></In>
      {/* 1: rails coming up in order */}
      <In at="rails" x={xs[0]} y={SY} w={SW} h={SH + 120}>
        <Scope x={0} y={0} w={SW} h={SH} title="supply rails">
          {[0, 1].map(i => {
            const st = 40 + i * 110, ramp = 70;
            const p = clamp01((rails * (SW - 20) - st) / ramp);
            const hiY = 60 + i * 50, loY = SH - 30;
            const endX = Math.min(SW - 10, Math.max(st, rails * (SW - 20)));
            return <path key={i} d={`M10,${loY} H${st} L${st + ramp * p},${lerp(loY, hiY, p)} ${endX > st + ramp ? `H${endX}` : ''}`} fill="none" stroke={i ? '#ffe39a' : P.time} strokeWidth={4} />;
          })}
        </Scope>
        <T s={26} w={800} c={P.time} center style={{position: 'absolute', left: 0, right: 0, top: SH + 12}}>power sequencing, ramp-up</T>
        <div style={{position: 'absolute', left: 0, top: 364, width: SW * rails, height: 14, borderRadius: 7, background: P.time}} />
      </In>
      {/* 2: clock settling */}
      <In at="clock" x={xs[1]} y={SY} w={SW} h={SH + 120}>
        <Scope x={0} y={0} w={SW} h={SH} title="clock">
          <clipPath id="clkclip"><rect x={0} y={0} width={SW * clk} height={SH} /></clipPath>
          <path d={jitterWave(SW, SH - 50, 70, S.f, 0.65)} fill="none" stroke={P.time} strokeWidth={4} clipPath="url(#clkclip)" />
        </Scope>
        <T s={26} w={800} c={P.time} center style={{position: 'absolute', left: 0, right: 0, top: SH + 12}}>clock stabilization</T>
        <div style={{position: 'absolute', left: 0, top: 364, width: SW * clk, height: 14, borderRadius: 7, background: P.time}} />
      </In>
      {/* 3: reset delay */}
      <In at="reset" x={xs[2]} y={SY} w={SW} h={SH + 120}>
        <Scope x={0} y={0} w={SW} h={SH} title="reset">
          <path d={`M10,${SH - 50} H${10 + (SW - 90) * rst}${rst > 0.98 ? ` V70 H${SW - 10}` : ''}`} fill="none" stroke={P.time} strokeWidth={4} />
          {rst > 0.98 ? <text x={SW - 70} y={58} fill={P.ok} fontFamily={FONT} fontWeight={700} fontSize={20} textAnchor="middle">run</text> : null}
        </Scope>
        <T s={26} w={800} c={P.time} center style={{position: 'absolute', left: 0, right: 0, top: SH + 12}}>reset delay</T>
        <div style={{position: 'absolute', left: 0, top: 364, width: SW * rst, height: 14, borderRadius: 7, background: P.time}} />
      </In>
      <Illus x={xs[1]} y={SY - 46} t="traces: illustration" at="clock" />
      <Foot at="line" y={880} s={38} c={C.text}>Every embedded program starts long before its first line.</Foot>
    </>
  );
};

// ================================================================ S1101 The device row, again
const JOBS = ['heat food', 'run the engine', 'hold orbit', 'track the whale', 'watch the heart', 'change the channel'];
const ROW_Y = 270;
const RecapIcon: React.FC<{k: number}> = ({k}) => (
  <svg width={90} height={60} style={{overflow: 'visible'}}>
    {k === 0 ? <g><rect x={6} y={10} width={78} height={44} rx={8} fill="none" stroke={P.you} strokeWidth={3} /><rect x={36} y={22} width={18} height={18} rx={3} fill={P.hwFill} stroke={P.cu} strokeWidth={3} /></g> : null}
    {k === 1 ? <g><rect x={2} y={8} width={34} height={46} rx={6} fill="none" stroke={P.you} strokeWidth={3} /><rect x={54} y={8} width={34} height={46} rx={6} fill={rgba(P.hwFill, 0.8)} stroke={P.hw} strokeWidth={3} /><line x1={38} y1={31} x2={52} y2={31} stroke={P.ifc} strokeWidth={4} /></g> : null}
    {k === 2 ? <g>{[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={4 + i * 17} y={10} width={12} height={44} rx={3} fill="none" stroke={rgba('#dfe6ff', 0.7)} strokeWidth={2} /><rect x={5 + i * 17} y={34} width={10} height={19} fill={P.res} /></g>)}</g> : null}
    {k === 3 ? <g><rect x={14} y={4} width={62} height={34} rx={6} fill={rgba(P.sw, 0.3)} stroke={P.sw} strokeWidth={3} /><rect x={8} y={44} width={74} height={8} rx={4} fill={P.ifc} /></g> : null}
  </svg>
);
const RECAP = [
  'Purpose-built: cut-down hardware; software that may be deterministic, real-time, fault-tolerant or quick to stop.',
  'Built on one machine, run and debugged on another, where watching changes the timing.',
  'Five resources always short; a factory, a field, and a job that keeps changing.',
  'Modules behind interfaces; test early, comment, optimize last.',
];
/** Animation S11-1: the device row returns under the x-ray pass (duotone callback), each chip labelled
    with its one job; four recap lines; the one-line answer; an iris closes on the whale's tag. */
export const S1101: React.FC = () => {
  const S = useS();
  const sweep = S.lin('xray', Math.max(60, S.at('r1') - S.at('xray') + 20));
  const barX = S.on('xray') && sweep < 1 ? lerp(-320, 1940, sweep) : -999;
  // the iris closes in the last 11 frames, after the storyboard's end still (dur - 12)
  const i0 = S.dur - 11, i1 = S.dur - 1;
  const iris = interpolate(S.f, [i0, i1], [2300, 0], {...CL, easing: (t: number) => t * t});
  const tagX = ROW_X[3] + 127, tagY = ROW_Y + 35;
  return (
    <div style={{position: 'absolute', inset: 0, clipPath: S.f > i0 ? `circle(${iris}px at ${tagX}px ${tagY}px)` : undefined}}>
      <In at="xray" x={0} y={0} w={1920} h={1080} from="fade">
        <DeviceRow y={ROW_Y} barX={barX} barW={300} blink={S.f} jobs={JOBS} />
      </In>
      {JOBS.map((j, i) => {
        const passed = S.on('xray') && (sweep >= 1 || barX > ROW_X[i] + 60);
        if (!passed) return null;
        return <div key={j} style={{position: 'absolute', left: ROW_X[i] - 20, width: 260, top: ROW_Y + 222, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: P.cu}}>{j}</div>;
      })}
      <Illus x={1700} y={ROW_Y + 258} t="illustration" at="xray" />
      {RECAP.map((t, i) => (
        <In key={i} at={`r${i + 1}`} x={150} y={560 + i * 76} w={1620} h={66} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 22, height: '100%'}}>
            <RecapIcon k={i} />
            <T s={28} w={i === 3 ? 700 : 600} c={C.text}>{t}{i === 3 ? <span style={{color: P.bad}}> The prototype is not the product.</span> : null}</T>
          </div>
        </In>
      ))}
      <Foot at="end" y={880} s={42} c={P.ok}>Built for one job, it has to be designed to survive the next one.</Foot>
    </div>
  );
};
