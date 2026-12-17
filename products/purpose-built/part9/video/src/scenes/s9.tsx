// Scenes for section 9: Outro (S9-1 … S9-2)
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Board, bpt, Scope, sqEdges, pwm, Lb, Tx, Pill, Sluice, History, Led, lerp, clamp01, mix, txt, usePulse, useT} from '../motifs';
import {Corner} from './s4';
import {GearTrain} from './s3';

// ---------------------------------------------------------------- S9-1
const FS = 24, LH = 36;
const CODE = [
  ['void IOWaitForRegChange(', 'unsigned int* reg, unsigned int bitmask){'],
  ['  unsigned int orig = *reg & bitmask;'],
  ['  while (orig == ', '(*reg & bitmask)', ') { /* do nothing */ ; }'],
  ['}'],
];

// S9-1: the read lifted out of the loop, and a jammed frame burning
export const F30: React.FC = () => {
  const S = useS();
  const t = useT();
  const pulse = usePulse();
  // the loop panel (inside the Fx): local coordinates
  const FX = {x: 60, y: 180, w: 1260, h: 330};
  const CX = 20, CY = 20;
  const lineY = (i: number) => CY + 20 + LH * i + LH / 2; // centre of line i, local
  const AR = {x: 1170, y: lineY(2)};
  const arrowO = S.ease('3.44s', 10) * (1 - S.ease('36.13s', 10));
  const spinFast = S.on('28.69s') && !S.on('32.69s') ? 2.4 : 1;
  const ang = t * 220 * spinFast;
  const lifted = S.ease('26.53s', 16) * (1 - S.ease('32.69s', 16));
  const filled = S.on('27.81s') && !S.on('32.69s');
  const volP = clamp01((S.f - S.at('32.69s')) / 14);
  const vol = 'volatile '.slice(0, Math.round(volP * 9));
  const bitHigh = S.on('17.33s');
  const exited = S.ease('36.13s', 10);
  // filmBurn: 29.57 → 30.40 s up to 0.6, cut back by 30.61 s
  const b0 = S.at('29.57s'), b1 = S.at('30.40s'), b2 = S.at('s4');
  const burnOn = S.f >= b0 && S.f < b2;
  const burn = burnOn ? (S.f <= b1 ? 0.6 * (S.f - b0) / Math.max(1, b1 - b0) : 0.6 * (1 - (S.f - b1) / Math.max(1, b2 - b1))) : 0;
  const read = S.on('26.53s') && !S.on('32.69s') ? C.slate : C.text;
  // register row
  const RX = 1360, RY = 220, RW = 56;
  const W8 = 3; // the watched bit's cell
  // scope
  const SC = {x: 80, y: 560, w: 1100, h: 200};
  const edgeX = SC.x + 560;
  const sweep = S.on('15.65s') ? clamp01((S.f - S.at('15.65s')) / (S.at('17.33s') - S.at('15.65s') + 1)) : 0;
  return (
    <>
      <H color={C.lilac} at="0.10s">A question worth answering</H>
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={burnOn ? [filmBurn({progress: Math.max(0, Math.min(0.6, burn)), center: [AR.x / FX.w, AR.y / FX.h], seed: 9301})] : []}>
        <In at="0.40s" x={CX} y={CY} w={1110}>
          <div style={{boxSizing: 'border-box', width: 1110, borderRadius: 16, background: '#121725', border: `2px solid ${rgba(C.blue, 0.55)}`, borderTop: `6px solid ${C.blue}`, padding: '14px 0'}}>
            {CODE.map((parts, i) => (
              <div key={i} style={{display: 'flex', height: LH, alignItems: 'center'}}>
                <div style={{width: 8, alignSelf: 'stretch', background: i === 1 || i === 2 ? C.lilac : rgba(C.blue, 0.5), marginRight: 16}} />
                <div style={{...txt(FS, 500, C.text, true), whiteSpace: 'pre'}}>
                  {i === 0 ? <>{parts[0]}<span style={{color: C.lilac}}>{vol}</span>{parts[1]}</> : null}
                  {i === 1 || i === 3 ? parts[0] : null}
                  {i === 2 ? <>{parts[0]}<span style={{color: read, opacity: 1 - 0.55 * lifted}}>{parts[1]}</span>{parts[2]}</> : null}
                </div>
              </div>
            ))}
          </div>
        </In>
        <svg width={FX.w} height={FX.h} style={{position: 'absolute', left: 0, top: 0}}>
          {arrowO > 0 ? <g opacity={arrowO} transform={`rotate(${ang} ${AR.x} ${AR.y})`}>
            <path d={`M${AR.x + 34},${AR.y} A34,34 0 1 1 ${AR.x},${AR.y - 34}`} fill="none" stroke={C.gold} strokeWidth={5} />
            <path d={`M${AR.x - 10},${AR.y - 44} L${AR.x + 6},${AR.y - 34} L${AR.x - 10},${AR.y - 22} Z`} fill={C.gold} />
          </g> : null}
          {lifted > 0 ? <g opacity={lifted} transform={`translate(0 ${(1 - lifted) * -80})`}>
            <rect x={600} y={236} width={440} height={56} rx={12} fill={rgba(C.lilac, 0.16)} stroke={C.lilac} strokeWidth={3} strokeDasharray={filled ? undefined : '8 6'} />
            <text x={622} y={273} fill={C.lilac} fontFamily="JetBrains Mono" fontSize={24} fontWeight={600}>copy: *reg & bitmask</text>
            {filled ? <text x={1012} y={273} fill={C.gold} fontFamily="JetBrains Mono" fontSize={26} fontWeight={800} textAnchor="end">0</text> : null}
            <line x1={820} y1={236} x2={820} y2={lineY(2) + 16} stroke={rgba(C.lilac, 0.7)} strokeWidth={3} strokeDasharray="5 5" />
          </g> : null}
        </svg>
      </Fx>
      <Svg>
        {/* register row with the watched bit */}
        {S.on('4.96s') ? <g opacity={S.ease('4.96s', 12)}>
          {Array.from({length: 8}, (_, i) => {
            const on = i === W8 && bitHigh;
            return <g key={i}>
              <rect x={RX + i * RW} y={RY} width={RW - 6} height={RW - 6} rx={8} fill={on ? rgba(C.gold, 0.35) : '#1a1f2a'} stroke={i === W8 ? C.lilac : C.line} strokeWidth={i === W8 ? 4 : 2} />
              <text x={RX + i * RW + (RW - 6) / 2} y={RY + 35} fill={on ? C.gold : C.dim} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700} textAnchor="middle">{on ? 1 : 0}</text>
            </g>;
          })}
        </g> : null}
        {/* the scope under the card */}
        {S.on('15.65s') ? <g opacity={S.ease('15.65s', 12)}>
          <Scope x={SC.x} y={SC.y} w={SC.w} h={SC.h} />
          <path d={bitHigh ? `M${SC.x + 20},${SC.y + 150} L${edgeX},${SC.y + 150} L${edgeX},${SC.y + 50} L${SC.x + SC.w - 20},${SC.y + 50}` : `M${SC.x + 20},${SC.y + 150} L${lerp(SC.x + 20, edgeX, sweep)},${SC.y + 150}`} fill="none" stroke={C.gold} strokeWidth={5} />
          {bitHigh ? <circle cx={edgeX} cy={SC.y + 100} r={18 + 30 * (1 - pulse('17.33s', 20))} fill="none" stroke={C.gold} strokeWidth={3} opacity={pulse('17.33s', 20)} /> : null}
        </g> : null}
      </Svg>
      <Lb at="4.96s" x={RX} y={RY - 46} s={24} c={C.lilac}>*reg, the watched bit</Lb>
      <Lb at="8.93s" out="13.01s" from="up" x={1360} y={340} s={28} c={C.dim} it>no comment</Lb>
      <Lb at="10.61s" out="13.01s" from="up" x={1360} y={396} s={28} c={C.dim} it>no timeout</Lb>
      <Lb at="15.65s" x={SC.x + 20} y={SC.y + 8} s={24} c={C.dim}>watched bit on the scope</Lb>
      <Lb at="19.05s" out="36.13s" x={SC.x + SC.w - 20} y={SC.y + 8} s={24} c={C.rose} align="right" w={500}>never returns</Lb>
      <In at="21.65s" x={1360} y={560} w={420}><Pill c={C.slate} s={28}>optimisations on</Pill></In>
      <In at="26.53s" x={1360} y={420} w={420}>
        <div style={{display: 'inline-block', padding: '12px 22px', borderRadius: 12, background: '#262b35', border: `3px solid ${C.slate}`, ...txt(28, 700, C.text)}}>compiler</div>
      </In>
      <Lb at="26.53s" out="32.69s" x={1560} y={432} s={24} c={C.dim}>reads it once</Lb>
      <Lb at="36.13s" x={1360} y={660} s={30} c={C.green}>✓ reads the new bit, returns</Lb>
      <In at="38.13s" x={120} y={830} w={1680}>
        <div style={{textAlign: 'center', ...txt(34, 600, C.text)}}><span style={{...txt(34, 700, C.lilac, true)}}>volatile</span>: this can change behind your back; read it every time</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S9-2
const LINES: {k: string; e: string; c: string; t: string}[] = [
  {k: '3.36s', e: '8.96s', c: C.gold, t: 'A timer divides a clock: interrupt frequency = clock ÷ (prescaler × compare)'},
  {k: '11.04s', e: '15.20s', c: C.lilac, t: 'Registers have sizes. Factor when you can, search when you can\'t, and use a bigger timer when nothing fits'},
  {k: '18.00s', e: '23.40s', c: C.gold, t: 'PWM: one compare sets the period, another sets the duty cycle, and the hardware does the switching'},
  {k: '26.40s', e: '31.00s', c: C.blue, t: 'Before shipping, prune the prototype into version control, and keep what\'s cheap and likely to matter'},
];

// S9-2: the mill reassembled from the video's pieces
export const F31: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const B = {x: 300, y: 300, s: 0.8};
  const dimAll = S.ease('31.84s', 14);
  const RX = 960, RW = 880, R0 = 170, RH = 166;
  const gate = S.on('24.16s') ? (Math.floor((S.f - S.at('24.16s')) / 8) % 2 === 0 ? 1 : 0) : 0;
  const scopeO = S.ease('33.44s', 8);
  // the scope at the end: an even 8 Hz square wave, edges on ticks; the LED follows a sweep cursor
  const SC = {x: 60, y: 660, w: 620, h: 250};
  const per = 8; // frames per half-cycle of the cursor (shown slowed so every blink is even)
  const k = S.on('33.44s') ? Math.floor((S.f - S.at('33.44s')) / per) : 0;
  const ledOn = S.on('33.44s') ? (k % 2 === 0 ? 1 : 0) : 0;
  const curX = S.on('33.44s') ? SC.x + 20 + ((S.f - S.at('33.44s')) / (per * 2)) * ((SC.w - 40) / 8) : SC.x;
  return (
    <>
      <Svg>
        <g opacity={S.ease('0.80s', 14)}>
          <Board x={B.x} y={B.y} s={B.s} btnShow={0} timer={1} timerHi={pulse('3.36s', 30)} led={ledOn} />
        </g>
        {/* the gear train docks beside the timer block */}
        {S.on('3.36s') ? <g opacity={S.ease('3.36s', 16) * (1 - 0.5 * dimAll)}>
          <GearTrain t={S.f / 30 * (1 - 0.6 * dimAll)} k={0.28} dx={lerp(260, 90, S.ease('3.36s', 18))} dy={330} />
        </g> : null}
        {/* the sluice gate beats under the LED */}
        {S.on('18.00s') ? <g opacity={S.ease('18.00s', 14) * (1 - 0.5 * dimAll)} transform="translate(530 590) scale(0.42)">
          <Sluice x={0} y={0} open={gate} />
        </g> : null}
        {/* row 3 icon: a tiny sawtooth with A and B */}
        {S.on('18.00s') ? <g opacity={S.ease('18.00s', 14) * (1 - 0.5 * dimAll)}>
          {[0, 1, 2].map(i => <path key={i} d={`M${770 + i * 56},${R0 + 2 * RH + 128} L${826 + i * 56},${R0 + 2 * RH + 48} L${826 + i * 56},${R0 + 2 * RH + 128}`} fill="none" stroke={C.gold} strokeWidth={3} />)}
          {S.on('20.40s') ? <line x1={764} y1={R0 + 2 * RH + 48} x2={940} y2={R0 + 2 * RH + 48} stroke={C.lilac} strokeWidth={3} opacity={S.ease('20.40s', 10)} /> : null}
          {S.on('22.08s') ? <line x1={764} y1={R0 + 2 * RH + 80} x2={940} y2={R0 + 2 * RH + 80} stroke={C.lilac} strokeWidth={3} strokeDasharray="6 5" opacity={S.ease('22.08s', 10)} /> : null}
        </g> : null}
        {/* the history line with the prototype tag */}
        {S.on('26.40s') ? <History x={RX} y={990} w={RW} dots={[1040, 1200, 1360, 1520, 1700]} p={S.ease('26.40s', 18)} o={1 - 0.5 * dimAll} tagAt={1520} tag={S.ease('26.40s', 18)} glint={pulse('27.68s', 24)} /> : null}
        {/* the scope at the end */}
        {scopeO > 0 ? <g opacity={scopeO}>
          <Scope x={SC.x} y={SC.y} w={SC.w} h={SC.h} />
          <path d={pwm(SC.x + 20, SC.x + SC.w - 20, SC.y + 80, SC.y + 180, (SC.w - 40) / 8, 0.5)} fill="none" stroke={C.blue} strokeWidth={4} />
          {Array.from({length: 17}, (_, i) => <line key={i} x1={SC.x + 20 + i * (SC.w - 40) / 16} y1={SC.y + 196} x2={SC.x + 20 + i * (SC.w - 40) / 16} y2={SC.y + 212} stroke={C.gold} strokeWidth={3} />)}
          <line x1={Math.min(curX, SC.x + SC.w - 20)} y1={SC.y + 60} x2={Math.min(curX, SC.x + SC.w - 20)} y2={SC.y + 200} stroke={rgba(C.text, 0.6)} strokeWidth={2} />
        </g> : null}
      </Svg>
      {/* the corner flowchart, lighting its exits */}
      <Svg>
        {S.on('11.04s') ? <Corner t={S.f} o={S.ease('11.04s', 14) * (1 - scopeO)} lit={{d1: S.ease('12.16s', 10), d2: S.ease('13.60s', 10), bf: S.ease('13.60s', 10), x: S.ease('15.52s', 10)}} water={{e0: S.ease('12.16s', 10), e1y: S.ease('12.16s', 10)}} /> : null}
      </Svg>
      {/* four colour chips, filling with the four lines */}
      {LINES.map((L, i) => {
        const p = clamp01((S.f - S.at(L.k)) / Math.max(1, S.at(L.e) - S.at(L.k)));
        const n = Math.round(p * L.t.length);
        return (
          <div key={i} style={{position: 'absolute', left: RX, top: R0 + i * RH, width: RW, height: RH - 22, boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(L.c, 0.6)}`, borderLeft: `10px solid ${L.c}`, background: rgba(L.c, 0.07), padding: '16px 24px', opacity: S.ease('0.80s', 12, i * 4) * (1 - 0.6 * dimAll)}}>
            <div style={{...txt(31, 600, C.text), whiteSpace: 'normal', lineHeight: 1.3}}>
              {L.t.slice(0, n)}<span style={{color: 'rgba(0,0,0,0)'}}>{L.t.slice(n)}</span>
            </div>
          </div>
        );
      })}
      {/* row 4 icon: the pin-map header with its V1 tab */}
      <In at="26.40s" x={790} y={R0 + 3 * RH + 34} w={140}>
        <div style={{position: 'relative', opacity: 1 - 0.5 * dimAll}}>
          <div style={{display: 'flex', gap: 4, marginLeft: 16}}>{['V1', 'V2'].map((v, i) => <span key={v} style={{...txt(20, 700, C.bg, true), background: i === 0 ? mix(C.teal, C.gold, S.ease('29.68s', 10)) : C.teal, borderRadius: '6px 6px 0 0', padding: '1px 8px', boxShadow: i === 0 && S.on('29.68s') ? `0 0 16px ${rgba(C.gold, 0.8)}` : undefined}}>{v}</span>)}</div>
          <div style={{width: 120, height: 70, borderRadius: 8, border: `3px solid ${C.teal}`, background: '#16222a'}} />
        </div>
      </In>
      <Lb at="33.44s" x={SC.x + 20} y={SC.y + 10} s={24} c={C.blue} mono>LED · 8 Hz, every edge on its tick</Lb>
      <Lb at="34.24s" x={960} y={60} s={40} c={C.gold} wt={800} align="center" w={1200}>Divide by 200,000</Lb>
    </>
  );
};
