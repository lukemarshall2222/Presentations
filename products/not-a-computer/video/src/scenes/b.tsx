import React from 'react';
import {interpolate, Easing} from 'remotion';
import {lightTrail} from '@remotion/effects/light-trail';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, CL} from '../kit';
import {Foot} from '../lib';
import {P, lerp, Illus, Fx, Device, Chip, Panels, PANEL, PBox, clamp01} from '../motifs';

// ---------------------------------------------------------------- S0201 The cross-compiler
/** Animation S2-1: two panels and a gap; the build path draws box by box; the laptop cannot run the
    image; the image crosses the gap as a packet with the video's only light trail and fills Code space. */
export const S0201: React.FC = () => {
  const S = useS();
  const L = PANEL.L, R = PANEL.R;
  const bx = L.x + 90, bw = L.w - 180;
  const glyph = S.on('nope') && !S.on('load') && Math.floor((S.f - S.at('nope')) / 4) % 2 === 0;
  const travel = S.ease('load', 56, 4);
  const moving = S.on('load', 4) && travel < 1;
  const px = lerp(L.x + L.w - 40, R.x + 150, travel);
  const fill = S.ease('load', 40, 44);
  const csX = R.x + 110, csY = 610, csW = R.w - 220, csH = 220;
  return (
    <>
      <H color={P.sw}>The cross-compiler</H>
      <Panels at="panels" />
      <In at="panels" d={8} x={100} y={944} w={1720} out="build"><T s={30} w={700} c={C.dim} center>on a desktop, the compiler and the program share one machine</T></In>
      {/* the build path, left panel */}
      <PBox x={bx} y={340} w={bw} h={86} at="build" mono s={30} c={P.sw}>Source.c</PBox>
      <PBox x={bx} y={490} w={bw} h={86} at="build" d={16} s={30} c={P.sw}>Cross-compiler and linker</PBox>
      <PBox x={bx} y={640} w={bw} h={110} at="build" d={32} s={30} c={P.cu} sub={glyph ? <span style={{fontFamily: MONO, color: P.bad}}>⌁▒⍉⎍ ¤▓ ⌇⍰</span> : 'for a different processor'}>Image file</PBox>
      <Svg>
        <Arrow x1={L.x + L.w / 2} y1={430} x2={L.x + L.w / 2} y2={484} at="build" d={10} color={P.sw} w={4} />
        <Arrow x1={L.x + L.w / 2} y1={580} x2={L.x + L.w / 2} y2={634} at="build" d={26} color={P.sw} w={4} />
      </Svg>
      {/* the laptop tries */}
      {S.on('nope') ? (
        <div style={{position: 'absolute', left: bx, top: 790, width: bw, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('nope', 10) * (1 - 0.5 * S.lin('load', 10))}}>
          <div style={{width: 60, height: 60, borderRadius: 30, background: rgba(C.dim, 0.25), border: `3px solid ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, color: C.dim, fontFamily: FONT, fontWeight: 800}}>▶</div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 48, color: C.dim, transform: `scale(${0.6 + 0.4 * S.sp('nope', 6)})`}}>✗</div>
          <T s={30} w={700} c={C.dim}>not for this processor</T>
        </div>
      ) : null}
      {/* the target, right panel */}
      <In at="panels" d={10} x={R.x + R.w / 2 - 80} y={340} w={200} h={200} from="pop"><div style={{position: 'relative'}}><ChipAt /></div></In>
      <In at="panels" d={14} x={csX} y={csY} w={csW} h={csH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `3px dashed ${rgba(P.hw, 0.9)}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 100}%`, background: rgba(P.cu, 0.45)}} />
          {Array.from({length: 6}, (_, i) => <div key={i} style={{position: 'absolute', left: 20, right: 20, bottom: 14 + i * 34, height: 14, borderRadius: 4, background: rgba(P.cu, 0.9), opacity: fill * 6 > i + 0.5 ? 1 : 0}} />)}
        </div>
        <T s={30} w={800} c={P.you} center style={{position: 'absolute', left: 0, right: 0, top: -46}}>Code space</T>
      </In>
      {/* the copper wire and the packet with its light trail */}
      <Svg>
        <path d={`M${L.x + L.w - 40},695 C${L.x + L.w + 80},695 ${R.x - 80},720 ${csX + 40},720`} fill="none" stroke={P.cu} strokeWidth={5} strokeDasharray={S.on('load') ? undefined : '0 2000'} opacity={S.lin('load', 10)} />
      </Svg>
      {S.on('load') ? <div style={{position: 'absolute', left: L.x + L.w + 10, top: 640, opacity: S.lin('load', 10)}}><T s={24} w={700} c={P.cu}>load code to processor</T></div> : null}
      {moving ? (
        <Fx x={0} y={600} w={1920} h={200} effects={[lightTrail({direction: 180, distance: 340, intensity: 4, decay: 0.95, samples: 48, threshold: 0.1, color: '#ffb36b'})]}>
          <div style={{position: 'absolute', left: px - 28, top: 95 + 25 * clamp01((px - (L.x + L.w)) / (R.x - L.x - L.w)) - 22, width: 56, height: 44, borderRadius: 8, background: '#fff1e0', border: `4px solid ${P.cu}`, boxShadow: `0 0 30px ${P.cu}`}} />
        </Fx>
      ) : null}
      <In at="load" d={50} x={R.x} y={850} w={R.w}><T s={34} w={800} c={P.cu} center>built here, runs there</T></In>
      <In at="vendor" x={100} y={936} w={1720}>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 16}}>
          <T s={24} w={800} c={P.sw} style={{letterSpacing: 2, textTransform: 'uppercase'}}>cross-compiler</T>
          <T s={32} w={600}>from the chip's vendor, or the GNU tools, such as {<span style={{fontFamily: MONO, color: C.gold}}>GCC</span>}</T>
        </div>
      </In>
    </>
  );
};
const ChipAt: React.FC = () => <Chip x={20} y={20} s={140} pins={6} label="CPU" />;

// ---------------------------------------------------------------- S0202 Which languages
const DRAWERS: {t: string; miss: boolean}[] = [
  {t: '', miss: false}, {t: 'multiple inheritance', miss: true}, {t: '', miss: false},
  {t: 'exceptions', miss: true}, {t: '', miss: false}, {t: 'templates', miss: true},
];
/** Animation S2-2: three tabs on a code card; C++ opens into a cabinet whose three missing drawers close
    slat by slat behind the video's only venetian blinds. */
export const S0202: React.FC = () => {
  const S = useS();
  const tabs: {t: string; x: number; h: number; c: string; d: number}[] = [
    {t: 'C', x: 190, h: 420, c: P.sw, d: 0}, {t: 'C++', x: 430, h: 350, c: P.sw, d: 8}, {t: 'others', x: 670, h: 150, c: C.violet, d: 16},
  ];
  const base = 800, still = S.lin('still', 14);
  const CX = 1060, CY = 300, CW = 720, DH = 92;
  return (
    <>
      <H color={P.sw}>Which languages</H>
      {/* the code card the tabs stand on */}
      <In at="tabs" x={140} y={base} w={760} h={110} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`, padding: '16px 26px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, lineHeight: 1.5}}>int main(void) {'{'}<br />&nbsp;&nbsp;for (;;) {'{'} … {'}'}</div>
        </div>
      </In>
      {tabs.map((b, i) => {
        if (!S.on('tabs', b.d)) return null;
        const g = S.sp('tabs', b.d);
        const glow = i < 2 ? still : 0;
        return (
          <div key={b.t} style={{position: 'absolute', left: b.x, top: base - b.h * g, width: 200, height: b.h * g, borderRadius: '18px 18px 0 0', background: rgba(b.c, 0.18 + 0.12 * glow), border: `3px solid ${b.c}`, borderBottom: 'none', boxShadow: glow ? `0 0 ${30 * glow}px ${rgba(b.c, 0.6)}` : undefined, display: 'flex', justifyContent: 'center', paddingTop: 20, boxSizing: 'border-box', overflow: 'hidden'}}>
            <span style={{fontFamily: MONO, fontWeight: 700, fontSize: i === 2 ? 34 : 56, color: C.text}}>{b.t}</span>
          </div>
        );
      })}
      {/* others: growing */}
      <Svg><Arrow x1={770} y1={base - 175} x2={770} y2={base - 300} at="others" color={C.violet} w={6} /></Svg>
      <In at="others" d={6} x={660} y={base - 370} w={300}><T s={26} w={700} c={C.violet} center lh={1.2}>growing,<br />by the mid-2020s</T></In>
      <In at="still" x={140} y={262} w={560}><T s={32} w={800} c={P.sw}>still the most common: C and C++</T></In>
      {/* the cabinet behind C++ */}
      <Svg>
        <path d={`M530,${base - 360} C560,${CY - 10} 900,${CY + 40} ${CX - 10},${CY + 40}`} fill="none" stroke={rgba(P.sw, 0.7)} strokeWidth={4} strokeDasharray="10 10" opacity={S.lin('cabinet', 12)} />
      </Svg>
      <In at="cabinet" x={CX} y={CY - 52} w={CW}><T s={28} w={800} c={P.sw} center>an embedded C++ compiler</T></In>
      <In at="cabinet" d={4} x={CX} y={CY} w={CW} h={DRAWERS.length * (DH + 10) + 20} from="right">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: C.panel, border: `3px solid ${C.line}`}} />
        {DRAWERS.map((dr, i) => {
          const y = 14 + i * (DH + 10);
          const p = dr.miss ? S.lin('blinds', 26, 10 + 12 * Math.floor(i / 2)) : 0;
          const front = (
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#323a54', border: `2px solid ${rgba(C.dim, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', boxSizing: 'border-box'}}>
              <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.dim, textDecoration: 'line-through'}}>{dr.t}</span>
              <span style={{width: 70, height: 10, borderRadius: 5, background: rgba(C.dim, 0.7)}} />
            </div>
          );
          return (
            <div key={i} style={{position: 'absolute', left: 14, top: y, width: CW - 28, height: DH}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: rgba(P.sw, 0.14), border: `2px solid ${rgba(P.sw, 0.6)}`, display: 'flex', alignItems: 'center', padding: '0 28px', boxSizing: 'border-box', gap: 14}}>
                {dr.t ? <span style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.text}}>{dr.t}</span>
                  : [0, 1, 2, 3].map(k => <span key={k} style={{width: 90 + 30 * ((i + k) % 3), height: 12, borderRadius: 6, background: rgba(P.sw, 0.55)}} />)}
              </div>
              {p >= 1 ? front : p > 0 ? <Fx x={0} y={0} w={CW - 28} h={DH} effects={[venetianBlinds({progress: p, direction: 'horizontal', slats: 7})]}>{front}</Fx> : null}
            </div>
          );
        })}
      </In>
      <In at="blinds" d={40} x={CX} y={CY + DRAWERS.length * (DH + 10) + 40} w={CW}><T s={28} w={700} c={C.dim} center>commonly missing in embedded C++ compilers</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0301 Object-oriented design in any language
const STAMPS: [string, number, number, number][] = [['encapsulation', 300, 560, -6], ['modularity', 820, 600, 4], ['data abstraction', 1210, 550, -3]];
/** The living room, in world units; the camera pulls out of the remote's chip to this. */
const ROOM = {w: 1920, h: 700, chip: {x: 612, y: 520}};
const Room: React.FC<{f: number; obj: number}> = ({f, obj}) => {
  const {chip} = ROOM;
  return (
    <g>
      {/* room */}
      <rect x={0} y={0} width={1920} height={700} fill="#101834" />
      <line x1={0} y1={600} x2={1920} y2={600} stroke={rgba(P.hw, 0.6)} strokeWidth={4} />
      <rect x={1080} y={210} width={500} height={290} rx={14} fill="#0b0f1d" stroke={P.you} strokeWidth={6} />
      <rect x={1100} y={230} width={460} height={250} rx={6} fill={rgba(C.blue, 0.25 + 0.1 * Math.sin(f / 9))} />
      <rect x={1300} y={500} width={60} height={60} fill={P.hwFill} /><rect x={1220} y={560} width={220} height={16} rx={6} fill={P.hwFill} />
      <path d="M180,600 V430 Q180,400 210,400 H460 Q490,400 490,430 V600" fill={rgba(C.violet, 0.15)} stroke={rgba(C.violet, 0.6)} strokeWidth={4} />
      <line x1={1760} y1={600} x2={1760} y2={300} stroke={rgba(P.hw, 0.7)} strokeWidth={5} /><path d="M1710,300 L1810,300 L1785,240 L1735,240 Z" fill={rgba(C.gold, 0.4)} stroke={C.gold} strokeWidth={4} />
      {/* the remote: casing, board, chip, modules */}
      <rect x={chip.x - 32} y={chip.y - 70} width={64} height={170} rx={22} fill="#1b2240" stroke={P.you} strokeWidth={4} vectorEffect="non-scaling-stroke" />
      {[0, 1, 2].map(i => <circle key={i} cx={chip.x} cy={chip.y + 40 + i * 18} r={5} fill={rgba(P.you, 0.5)} />)}
      <rect x={chip.x - 24} y={chip.y - 22} width={48} height={50} rx={4} fill="#1d3a33" stroke={P.hw} strokeWidth={3} vectorEffect="non-scaling-stroke" />
      {[-14, -6, 6, 14].map(dx => <line key={dx} x1={chip.x + dx} y1={chip.y + 8} x2={chip.x + dx} y2={chip.y + 26} stroke={P.cu} strokeWidth={0.8} />)}
      <rect x={chip.x - 8} y={chip.y - 8} width={16} height={16} rx={1} fill={P.hwFill} stroke={P.hw} strokeWidth={0.5} />
      {[['core', -7.2, -7.2], ['timer', 0.4, -7.2], ['IR out', -7.2, 0.4], ['keys', 0.4, 0.4]].map(([t, dx, dy]) => (
        <g key={t as string}>
          <rect x={chip.x + (dx as number)} y={chip.y + (dy as number)} width={6.8} height={6.8} rx={0.4} fill={rgba(P.sw, 0.25)} stroke={P.sw} strokeWidth={0.25} />
          <text x={chip.x + (dx as number) + 3.4} y={chip.y + (dy as number) + 4.3} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={1.3}>{t}</text>
        </g>
      ))}
      {/* the object box and its interface */}
      <rect x={chip.x - 56} y={chip.y - 94} width={112} height={218} rx={18} fill="none" stroke={P.sw} strokeWidth={5} opacity={obj} />
      <line x1={chip.x + 56} y1={chip.y - 20} x2={1080} y2={360} stroke={P.ifc} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-f * 2} opacity={obj} />
      <circle cx={chip.x + 56} cy={chip.y - 20} r={11} fill={P.ifc} opacity={obj} />
      <text x={chip.x} y={chip.y - 110} textAnchor="middle" fill={P.sw} fontFamily={FONT} fontWeight={800} fontSize={34} opacity={obj}>one object</text>
      <text x={850} y={400} textAnchor="middle" fill={P.ifc} fontFamily={FONT} fontWeight={700} fontSize={28} opacity={obj}>one interface</text>
    </g>
  );
};
const Vignette: React.FC<{kind: 'factory' | 'car'; f: number}> = ({kind, f}) => (
  <svg width={540} height={420} viewBox="0 0 540 420" style={{position: 'absolute', inset: 0}}>
    <rect x={0} y={0} width={540} height={420} fill="#101834" />
    {kind === 'factory' ? (
      <g>
        <line x1={20} y1={330} x2={520} y2={330} stroke={P.hw} strokeWidth={10} />
        {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={((f * 2 + i * 90) % 540) - 20} y={298} width={50} height={30} rx={4} fill={rgba(C.gold, 0.5)} />)}
        <line x1={50} y1={110} x2={490} y2={110} stroke={P.ifc} strokeWidth={5} />
        {[0, 1, 2, 3].map(i => (
          <g key={i}>
            <line x1={90 + i * 120} y1={110} x2={90 + i * 120} y2={150} stroke={P.ifc} strokeWidth={4} />
            <rect x={55 + i * 120} y={150} width={70} height={90} rx={8} fill={P.hwFill} stroke={P.hw} strokeWidth={3} />
            <circle cx={90 + i * 120} cy={175} r={7} fill={(Math.floor(f / 10) + i) % 2 ? P.ok : rgba(P.ok, 0.3)} />
            <rect x={45 + i * 120} y={140} width={90} height={110} rx={12} fill="none" stroke={P.sw} strokeWidth={3} />
          </g>
        ))}
        <text x={270} y={90} textAnchor="middle" fill={P.ifc} fontFamily={FONT} fontWeight={700} fontSize={22}>one bus</text>
      </g>
    ) : (
      <g>
        <line x1={20} y1={372} x2={520} y2={372} stroke={rgba(P.hw, 0.6)} strokeWidth={4} />
        <path d="M402,290 C330,250 260,250 200,250" fill="none" stroke={P.ifc} strokeWidth={4} strokeDasharray="10 8" />
        <rect x={150} y={232} width={50} height={36} rx={6} fill={P.hwFill} stroke={P.hw} strokeWidth={3} />
      </g>
    )}
  </svg>
);
/** Animation S3-1: three stamps press onto a C card; then the video's only long camera move outward,
    from the modules inside a remote's chip to a living room (perceptual-scale zoom); two cut-ins. */
export const S0301: React.FC = () => {
  const S = useS();
  const pullEnd = Math.min(S.at('pull', 160), S.at('factory', -20));
  const Z = interpolate(S.f, [S.at('pull', 6), pullEnd], [38, 1], {...CL, easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'});
  const t = (1 / Z - 1 / 38) / (1 - 1 / 38);
  const cx = lerp(ROOM.chip.x, ROOM.w / 2, t), cy = lerp(ROOM.chip.y, ROOM.h / 2, t);
  const VW = 1920, VH = 700;
  const card = S.ease('factory', 26);
  const vb = `${lerp(cx - VW / 2 / Z, 420, card)} ${cy - VH / 2 / Z} ${lerp(VW / Z, 1200, card)} ${VH / Z}`;
  const obj = S.on('pull') ? clamp01((S.f - pullEnd + 4) / 16) : 0;
  const box = {x: lerp(0, 110, card), y: lerp(250, 330, card), w: lerp(1920, 540, card), h: lerp(700, 420, card)};
  const showCode = !S.on('pull', 14);
  return (
    <>
      <H color={P.sw}>Object-oriented design in any language</H>
      {showCode ? (
        <div style={{opacity: 1 - S.lin('pull', 14)}}>
          <In at="stamps" x={210} y={300} w={1500} h={420} from="fade">
            <div style={{width: '100%', height: '100%', borderRadius: 20, background: C.panel, border: `2px solid ${C.line}`, padding: '28px 40px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 30, lineHeight: 1.55, color: C.dim}}>
              <span style={{color: C.violet}}>static</span> uint16_t level;<br />
              <span style={{color: C.violet}}>void</span> <span style={{color: C.text}}>heater_set</span>(uint16_t want) {'{'} level = want; {'}'}<br />
              uint16_t <span style={{color: C.text}}>heater_get</span>(<span style={{color: C.violet}}>void</span>) {'{'} <span style={{color: C.violet}}>return</span> level; {'}'}<br />
              <span style={{color: rgba(C.dim, 0.7)}}>/* heater.c: plain C */</span>
            </div>
          </In>
          {STAMPS.map(([s, x, y, r], i) => {
            const d = 14 + i * 26;
            if (!S.on('stamps', d)) return null;
            const p = S.ease('stamps', 10, d);
            return (
              <div key={s} style={{position: 'absolute', left: x, top: y, transform: `rotate(${r}deg) scale(${lerp(1.8, 1, p)})`, opacity: p, padding: '12px 26px', borderRadius: 12, border: `5px solid ${P.sw}`, background: rgba(P.sw, 0.16), fontFamily: FONT, fontWeight: 800, fontSize: 40, color: P.sw, letterSpacing: 1, textTransform: 'uppercase'}}>{s}</div>
            );
          })}
          <In at="ribbon" x={210} y={760} w={1500} h={90}>
            <div style={{height: '100%', borderRadius: 45, background: rgba(P.sw, 0.9), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.bg, letterSpacing: 2}}>robust · maintainable · flexible</div>
          </In>
        </div>
      ) : null}
      {S.on('pull') ? (
        <div style={{position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, opacity: S.lin('pull', 10), borderRadius: 20 * card, overflow: 'hidden', border: card > 0 ? `2px solid ${rgba(P.sw, card)}` : undefined}}>
          <svg width="100%" height="100%" viewBox={vb} preserveAspectRatio="xMidYMid meet" style={{background: '#101834'}}><Room f={S.f} obj={obj} /></svg>
        </div>
      ) : null}
      <Illus x={1660} y={262} t="illustration" at="pull" />
      <In at="factory" d={10} x={690} y={330} w={540} h={420} from="fade"><div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', border: `2px solid ${P.sw}`}}><Vignette kind="factory" f={S.f} /></div></In>
      <In at="car" x={1270} y={330} w={540} h={420} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', border: `2px solid ${P.sw}`}}>
          <Vignette kind="car" f={S.f} />
          <div style={{position: 'absolute', left: 60, top: 100, transform: 'scale(1.9)', transformOrigin: '0 0'}}><Device kind="car" x={0} y={0} /></div>
          <div style={{position: 'absolute', left: 422, top: 270, width: 40, height: 40, borderRadius: 8, background: C.gold, boxShadow: `0 0 18px ${C.gold}`}} />
          <div style={{position: 'absolute', left: 408, top: 256, width: 68, height: 68, borderRadius: 14, border: `3px solid ${P.sw}`}} />
          <div style={{position: 'absolute', left: 340, top: 60, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.gold}}>airbag sensor</div>
        </div>
      </In>
      {[['living room', 110, 'pull'], ['factory floor', 690, 'factory'], ['car', 1270, 'car']].map(([t, x, at]) => (
        <In key={t as string} at={at as string} d={at === 'pull' ? 0 : 10} x={x as number} y={765} w={540}>
          {at === 'pull' && card < 0.5 ? null : <T s={30} w={700} c={C.dim} center>{t}</T>}
        </In>
      ))}
      <Foot at="factory" d={30} c={P.sw} y={850} s={34}>from outside, a whole device is one object</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0302 But not by the rulebook
const WEIGHTS: [string, number, string][] = [['cost', 200, C.gold], ['power', 255, P.ok], ['timing', 310, P.time], ['memory', 20, C.teal], ['size', 75, C.violet], ['schedule', 135, P.res]];
/** Animation S3-2: a rule card; the design node pulled by six springy weights; the card tears (the
    video's only tear); a balance settles under the node. */
export const S0302: React.FC = () => {
  const S = useS();
  const NX = 1260, NY = 460, RX = 330, RY = 175;
  // each weight's pull is a lightly damped spring; the node's offset is their sum
  const pulls = WEIGHTS.map((_, i) => S.sp('pull', 8 + i * 9, {damping: 5, stiffness: 90, mass: 0.8}));
  let ox = 0, oy = 0;
  WEIGHTS.forEach(([, a], i) => {
    const r = a * Math.PI / 180;
    const k = [1.4, 0.7, 1.1, 0.9, 0.6, 1.3][i];
    ox += Math.cos(r) * 26 * k * pulls[i];
    oy += Math.sin(r) * 26 * k * pulls[i];
  });
  const cardPull = S.on('pull') ? S.sp('pull', 64, {damping: 6, stiffness: 80}) : 0;
  const tp = S.on('tear') ? Math.min(1.05, S.lin('tear', 30) * 1.05) : 0;
  const bal = S.on('balance') ? S.sp('balance', 4, {damping: 6, stiffness: 50}) : 0;
  const tilt = 14 * (1 - bal);
  const card = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#f4f1e6', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', padding: '30px 34px', boxSizing: 'border-box', borderLeft: `14px solid ${P.sw}`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: '#7a7563'}}>THE RULEBOOK · RULE 1</div>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: '#1a2140', marginTop: 18}}>Always follow every object-oriented principle.</div>
    </div>
  );
  return (
    <>
      <H color={P.sw}>But not by the rulebook</H>
      <In at="rule" x={130} y={330} w={560} h={360} from="left">
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${cardPull * 30}px) rotate(${cardPull * 2}deg)`}}>
          <Fx x={-100} y={-70} w={760} h={500} effects={tp > 0 ? [tear({progress: tp, angle: 0, rotation: 10, jaggedness: 22})] : []}><div style={{position: 'absolute', left: 100, top: 70, width: 560, height: 360}}>{card}</div></Fx>
        </div>
      </In>
      <Illus x={130} y={710} t="illustration" at="rule" d={10} />
      <In at="tear" d={24} x={130} y={760} w={560}><T s={32} w={800} c={P.bad} center>no single rule survives</T></In>
      {/* springs and weights */}
      {S.on('pull') ? (
        <Svg>
          {WEIGHTS.map(([t, a, c], i) => {
            const r = a * Math.PI / 180;
            const wx = NX + Math.cos(r) * RX, wy = NY + Math.sin(r) * RY;
            const o = S.lin('pull', 10, 8 + i * 9);
            const nx = NX + ox, ny = NY + oy;
            // a zigzag spring from node to weight
            const n = 10, segs: string[] = [];
            for (let k = 0; k <= n; k++) {
              const u = k / n, bx = lerp(nx, wx, u), by = lerp(ny, wy, u);
              const px = -(wy - ny), py = wx - nx, len = Math.hypot(px, py) || 1;
              const z = k === 0 || k === n ? 0 : (k % 2 ? 9 : -9);
              segs.push(`${k ? 'L' : 'M'}${bx + px / len * z},${by + py / len * z}`);
            }
            return (
              <g key={t} opacity={o}>
                <path d={segs.join(' ')} fill="none" stroke={rgba(c, 0.8)} strokeWidth={3} />
                <circle cx={wx} cy={wy} r={40} fill={C.bg} /><circle cx={wx} cy={wy} r={40} fill={rgba(c, 0.25)} stroke={c} strokeWidth={4} />
                <text x={wx} y={wy + (Math.sin(r) < -0.3 ? -54 : 70)} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={30}>{t}</text>
              </g>
            );
          })}
          {/* the card is pulled too */}
          <path d={`M${690 + cardPull * 30},${510} L${NX + ox - 60},${NY + oy}`} fill="none" stroke={rgba(P.sw, 0.6)} strokeWidth={3} strokeDasharray="8 8" opacity={cardPull * (1 - S.lin('tear', 20, 20))} />
        </Svg>
      ) : null}
      <In at="rule" d={6} x={NX + ox - 70} y={NY + oy - 70} w={140} h={140} from="pop">
        <div style={{width: '100%', height: '100%', borderRadius: 70, background: rgba(P.sw, 0.3), border: `5px solid ${P.sw}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.text}}>design</div>
      </In>
      {/* the balance */}
      {S.on('balance') ? (
        <div style={{opacity: S.lin('balance', 12)}}>
          <Svg>
            <line x1={NX} y1={NY + oy + 70} x2={NX} y2={760} stroke={P.hw} strokeWidth={6} />
            <polygon points={`${NX - 40},860 ${NX + 40},860 ${NX},770`} fill={P.hwFill} stroke={P.hw} strokeWidth={4} />
            <g transform={`rotate(${tilt} ${NX} 770)`}>
              <line x1={NX - 300} y1={770} x2={NX + 300} y2={770} stroke={P.hw} strokeWidth={8} strokeLinecap="round" />
              {[-1, 1].map(s => (
                <g key={s} transform={`rotate(${-tilt} ${NX + s * 300} 770)`}>
                  <line x1={NX + s * 300} y1={770} x2={NX + s * 300 - 70} y2={840} stroke={rgba(P.hw, 0.8)} strokeWidth={3} />
                  <line x1={NX + s * 300} y1={770} x2={NX + s * 300 + 70} y2={840} stroke={rgba(P.hw, 0.8)} strokeWidth={3} />
                  <path d={`M${NX + s * 300 - 90},840 Q${NX + s * 300},880 ${NX + s * 300 + 90},840 Z`} fill={rgba(s < 0 ? P.sw : P.hw, 0.35)} stroke={s < 0 ? P.sw : P.hw} strokeWidth={4} />
                  <text x={NX + s * 300} y={910} textAnchor="middle" fill={s < 0 ? P.sw : P.you} fontFamily={FONT} fontWeight={800} fontSize={26}>{s < 0 ? 'software design goals' : 'system design goals'}</text>
                </g>
              ))}
            </g>
          </Svg>
        </div>
      ) : null}
      <In at="balance" d={30} x={130} y={830} w={560}><T s={30} w={700} c={C.dim} center>recognize the trade-offs, then balance</T></In>
      <Foot at="concepts" y={950} s={36}>concepts over language</Foot>
    </>
  );
};
void FONT; void Device;
