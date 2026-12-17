// Scenes for section 2: Timer pieces (S2-1, S2-2, S2-3, S2-4)
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Board, Reg, Scope, pwm, Lb, Tx, Draw, Pill, Header, Footnote, lerp, clamp01, mix, txt, usePulse, TIMBER, WATER} from '../motifs';

const Cell: React.FC<{x: number; y: number; w: number; h: number; t?: string; c?: string; on?: number; o?: number; fs?: number; ghost?: boolean}> = ({x, y, w, h, t, c = C.lilac, on = 0, o = 1, fs = 34, ghost}) => (
  <g opacity={o}>
    <rect x={x + 3} y={y} width={w - 6} height={h} rx={10} fill={rgba(c, 0.1 + 0.55 * on)} stroke={rgba(c, ghost ? 0.4 : 0.9)} strokeWidth={2.5} strokeDasharray={ghost ? '7 6' : undefined} />
    {t ? <text x={x + w / 2} y={y + h / 2 + fs * 0.36} fill={on > 0.5 ? C.bg : (ghost ? rgba(c, 0.8) : C.text)} fontFamily="JetBrains Mono" fontSize={fs} fontWeight={700} textAnchor="middle">{t}</text> : null}
  </g>
);

// S2-1: a comparator gate under every counter cell answering no, no, no, yes
export const F05: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const X0 = 420, P1 = 110, P2 = 220;
  const panel = S.ease('2.40s', 20);
  const l1 = S.ease('3.12s', 26);
  const tick = S.on('4.28s') ? 1 : 0;
  const l2 = S.ease('12.24s', 26);
  const pairs = S.on('14.40s') && !S.on('s2', 10) ? Math.floor((S.f - S.at('14.40s')) / 5) % 2 : -1;
  const cellsAt = ['18.40s', '19.28s', '20.16s', '21.00s', '22.04s', '22.04s'];
  const gateAt = ['31.28s', '32.00s', '32.80s', '33.60s'];
  const gates = S.ease('28.24s', 16);
  const spark = S.lin('35.60s', 20);
  const Y1 = 300, Y2 = 410, Y3 = 500, Y4 = 640, YG = 790;
  const cx = (k: number) => X0 + k * P2;
  const keeps = S.ease('37.68s', 12), resets = S.ease('39.04s', 14);
  return (
    <>
      <H color={C.lilac} at="0.30s">Prescaler, counter, compare</H>
      <Header />
      <Svg>
        <Scope x={100} y={250} w={1720} h={670} o={panel} />
        {/* lane 1: system clock */}
        <Draw d={pwm(X0, X0 + 12 * P1, Y1, Y1 + 50, P1, 0.5)} p={l1} c={C.gold} w={5} />
        {pairs >= 0 ? Array.from({length: 6}, (_, k) => <rect key={k} x={X0 + k * P2 + 2} y={Y1 - 12} width={P2 - 4} height={74} rx={8} fill={rgba(C.gold, k % 2 === pairs ? 0.18 : 0.04)} />) : null}
        {tick && !S.on('s1') ? <circle cx={X0 + ((S.f - S.at('4.28s')) * 6) % (12 * P1)} cy={Y1 - 20} r={8} fill={C.gold} /> : null}
        {/* lane 2: prescaled clock with guides */}
        <Draw d={pwm(X0, X0 + 6 * P2, Y2, Y2 + 50, P2, 0.5)} p={l2} c={C.gold} w={5} />
        {l2 > 0 ? Array.from({length: 6}, (_, k) => <line key={k} x1={cx(k)} y1={Y1 + 56} x2={cx(k)} y2={Y2 - 4} stroke={rgba(C.gold, 0.5)} strokeWidth={2} strokeDasharray="5 6" opacity={l2} />) : null}
        {/* lane 3: counter */}
        {cellsAt.map((k, i) => S.on(k) ? <Cell key={i} x={cx(i)} y={Y3} w={P2} h={70} t={String(i)} on={pulse(k, 14) + (i === 3 && S.on('33.60s') ? 0.4 : 0) + (i >= 4 ? keeps * 0.5 : 0)} o={S.ease(k, 8, i === 5 ? 6 : 0)} /> : null)}
        {/* lane 4: compare gates */}
        {gates > 0 ? [0, 1, 2, 3, 4, 5].map(i => {
          const ans = i < 4 && S.on(gateAt[i]) ? (i === 3 ? '=' : '≠') : '=?';
          const g = i === 3 && S.on('33.60s');
          return (
            <g key={i} opacity={gates * (i > 3 ? 0.35 : 1)}>
              <line x1={cx(i) + P2 / 2} y1={Y3 + 72} x2={cx(i) + P2 / 2} y2={Y4} stroke={rgba(C.lilac, 0.5)} strokeWidth={2} />
              <path d={`M${cx(i) + 40},${Y4} L${cx(i) + P2 - 40},${Y4} L${cx(i) + P2 / 2 + 30},${Y4 + 64} L${cx(i) + P2 / 2 - 30},${Y4 + 64} Z`} fill={rgba(g ? C.green : C.lilac, g ? 0.35 + 0.4 * pulse('33.60s', 20) : 0.1)} stroke={g ? C.green : C.lilac} strokeWidth={3} />
              <text x={cx(i) + P2 / 2} y={Y4 + 42} fill={g ? C.text : C.text} fontFamily="JetBrains Mono" fontSize={32} fontWeight={700} textAnchor="middle">{ans}</text>
              <line x1={cx(i) + P2 / 2} y1={Y4 + 64} x2={cx(i) + P2 / 2} y2={Y4 + 92} stroke={rgba(C.lilac, 0.4)} strokeWidth={2} />
            </g>
          );
        }) : null}
        {gates > 0 ? <path d={`M380,${Y4 + 106} L${cx(5) + P2 / 2},${Y4 + 106}`} stroke={rgba(C.lilac, 0.4)} strokeWidth={2} opacity={gates} /> : null}
        {spark > 0 && spark < 1 ? <circle cx={cx(3) + P2 / 2 + spark * 160} cy={Y4 + 32 - spark * 120} r={14 * (1 - spark * 0.5)} fill={C.gold} /> : null}
        {/* ghost row: reset on match */}
        {resets > 0 ? [0, 1, 2, 3, 0, 1].map((v, i) => <Cell key={i} x={cx(i)} y={YG} w={P2} h={60} t={String(v)} ghost o={resets * (i >= 4 ? 1 : 0.5)} fs={30} />) : null}
      </Svg>
      <Lb at="3.12s" x={130} y={Y1 + 6} s={28} c={C.gold}>system clock</Lb>
      <In at="5.36s" x={130} y={Y2 - 4} w={240} from="left"><Pill c={C.lilac} s={30} mono>÷ 2</Pill><span style={{...txt(24, 600, C.dim), marginLeft: 12}}>prescaler</span></In>
      <Lb at="16.00s" x={130} y={Y3 + 18} s={28} c={C.lilac}>counter</Lb>
      <In at="22.96s" x={130} y={Y4 + 4} w={260} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={txt(28, 600, C.lilac)}>compare</span>
          <span style={{...txt(34, 700, C.text, true), border: `3px solid ${C.lilac}`, borderRadius: 10, padding: '2px 14px', background: rgba(C.lilac, 0.15), minWidth: 30, display: 'inline-block', textAlign: 'center'}}>{S.on('25.84s') ? '3' : ' '}</span>
        </div>
      </In>
      <Lb at="35.60s" x={cx(4) + 10} y={Y4 - 70} s={34} c={C.gold} wt={800}>match</Lb>
      <Lb at="39.04s" x={130} y={YG + 12} s={26} c={C.dim}>or reset</Lb>
      <Lb at="39.04s" d={6} x={1650} y={860} s={30} c={C.text} it align="right" w={900}>depends on how you set it up</Lb>
    </>
  );
};

// S2-2: the clock ticks numbering themselves 1 … 8 under a match-to-match bracket (pause)
export const F06: React.FC = () => {
  const S = useS();
  const X0 = 380, CWd = 180, P = 90;
  const YB = 590, YC = 610, YK = 730;
  const cellsAt = ['3.92s', '4.72s', '5.44s', '6.36s'];
  const lit = ['25.88s', '26.52s', '27.08s', '28.04s'];
  const nums = S.ease('29.48s', 20);
  const lane = S.ease('1.44s', 18);
  return (
    <>
      <H color={C.lilac} at="0.30s">Pause: ticks between matches</H>
      <Ring x={1760} y={190} />
      <Svg>
        <Scope x={100} y={560} w={1720} h={340} o={lane} />
        {/* counter cells */}
        {[0, 1, 2, 3].map(i => S.on(cellsAt[i]) ? <Cell key={i} x={X0 + i * CWd} y={YC} w={CWd} h={70} t={String(i)} on={S.on(lit[i]) ? 0.9 : 0} o={S.ease(cellsAt[i], 8)} /> : null)}
        {S.on('7.04s') ? <Cell x={X0 + 4 * CWd} y={YC} w={CWd} h={70} t={S.on('22.04s') ? '0' : '?'} c={S.on('22.04s') ? C.lilac : C.gold} o={S.ease('7.04s', 8)} /> : null}
        {S.on('22.04s', 8) ? <Cell x={X0 + 5 * CWd} y={YC} w={CWd} h={70} t="1" o={S.ease('22.04s', 8, 8)} /> : null}
        {/* system clock */}
        {lane > 0 ? <g opacity={lane}><Draw d={pwm(X0, X0 + 12 * P, YK, YK + 44, P, 0.5)} p={1} c={C.gold} w={4} /></g> : null}
        {/* bracket from match to match */}
        {S.on('25.32s') ? <g opacity={S.ease('25.32s', 12)}>
          <path d={`M${X0 + 4},${YB} L${X0 + 4},${YB - 16} L${X0 + 4 * CWd - 4},${YB - 16} L${X0 + 4 * CWd - 4},${YB}`} stroke={C.gold} strokeWidth={5} fill="none" />
        </g> : null}
        {nums > 0 ? Array.from({length: 8}, (_, k) => <text key={k} x={X0 + k * P + P / 2} y={YK + 88} fill={C.gold} fontFamily="JetBrains Mono" fontSize={30} fontWeight={700} textAnchor="middle" opacity={clamp01(nums * 8 - k)}>{k + 1}</text>) : null}
      </Svg>
      <Lb at="1.44s" x={130} y={YC + 4} s={26} c={C.lilac} w={240} wrap>counter, reset on match</Lb>
      <Lb at="1.44s" x={130} y={YK + 4} s={26} c={C.gold}>system clock</Lb>
      {/* the question */}
      <In at="7.84s" x={200} y={250} w={1220}>
        <div style={{boxSizing: 'border-box', padding: '24px 32px', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.gold, 0.6)}`, borderTop: `6px solid ${C.gold}`}}>
          <div style={{...txt(36, 700, C.lilac, true), marginBottom: 10}}>Prescaler 2 · compare 3 · reset on match.</div>
          <div style={{...txt(36, 600, C.text), whiteSpace: 'normal', opacity: S.ease('9.60s', 14)}}>How many system-clock ticks from one match to the next?</div>
        </div>
      </In>
      <Lb at="20.20s" x={1460} y={290} s={40} c={C.dim} mono><span style={{color: C.dim, textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 4}}>2 × 3 = 6</span></Lb>
      <Lb at="21.08s" x={1620} y={330} s={150} c={C.gold} wt={800} mono from="pop" align="center" w={300}>8</Lb>
      <Lb at="31.16s" x={960} y={920} s={36} c={C.gold} it align="center" w={1400}>counting from zero adds one</Lb>
    </>
  );
};

// S2-3: an 8-bit counter strip wrapped round a waterwheel drum, 255 beside 0 (cylinder)
const DW = 1600, DH = 510; // drum texture: 256 cells round (x), along the axle (y)
const DrumTex: React.FC = () => {
  const cw = DW / 256;
  const special: Record<number, number> = {253: 40, 254: 115, 255: 190, 0: 320, 1: 395, 2: 470};
  return (
    <svg width={DW} height={DH} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={DW} height={DH} fill="#1b1830" />
      {Array.from({length: 256}, (_, i) => <rect key={i} x={i * cw} y={0} width={cw - 1} height={DH} fill={i === 255 ? '#8a6a2a' : (i % 2 ? '#3d3466' : '#4a4080')} />)}
      {Array.from({length: 256}, (_, i) => {
        const yy = special[i] ?? (i % 16 === 0 ? 255 : -1);
        if (yy < 0) return null;
        const x = i * cw + cw / 2;
        return <text key={'t' + i} x={0} y={0} transform={`translate(${x} ${yy}) rotate(-90)`} fill={i === 255 ? '#ffbf5e' : '#f3efe6'} fontFamily="JetBrains Mono" fontSize={30} fontWeight={700} textAnchor="middle" dominantBaseline="middle">{i}</text>;
      })}
    </svg>
  );
};
export const F07: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const s2 = S.on('s2');
  const s0o = 1 - S.ease('s2', 14);
  // drum rotation: cell c at the front at rotation 360*((c+0.5)/256-0.5)
  const rotFor = (c: number) => 360 * ((c + 0.5) / 256 - 0.5);
  const c = S.f < S.at('35.20s') ? lerp(196, 255, S.ease('32.72s', S.at('35.20s') - S.at('32.72s'))) : lerp(255, 256, S.ease('39.12s', 18));
  const fxOn = S.on('32.72s') && !S.on('40.50s');
  const drumIn = S.ease('32.72s', 14);
  const flat = S.ease('40.50s', 14);
  const turns = S.on('39.12s', 10) ? 1 : 0;
  const DX = 160, DY = 300; // drum layer placement
  return (
    <>
      <H color={C.lilac} at="0.30s">Counting from zero adds one</H>
      <Header />
      <div style={{position: 'absolute', inset: 0, opacity: s0o}}>
        <Svg>
          {S.on('5.28s') ? ['0', '1', '2', '…', 'N−1', 'N'].map((t, i) => <Cell key={i} x={160 + i * 120} y={290} w={120} h={86} t={t} fs={t.length > 2 ? 30 : 36} o={S.ease('5.28s', 10, i * 2)} />) : null}
          {S.on('6.72s') ? <path d="M166,276 L166,258 L874,258 L874,276" stroke={C.gold} strokeWidth={5} fill="none" opacity={S.ease('6.72s', 12)} /> : null}
          {S.on('12.00s') ? <path d="M166,596 L166,580 L614,580 L614,596" stroke={C.gold} strokeWidth={5} fill="none" opacity={S.ease('12.00s', 12)} /> : null}
        </Svg>
        <Lb at="6.72s" x={1000} y={248} s={32} c={C.gold}>N + 1 steps</Lb>
        <Lb at="10.72s" x={160} y={410} s={40} c={C.text} mono>compare 3 ⇒ divides by 4</Lb>
        <Lb at="12.00s" x={640} y={566} s={28} c={C.gold}>N + 1, too</Lb>
        {/* the two boxes, divide-by tags and register cells */}
        <In at="12.00s" x={160} y={610} w={460}><div style={{boxSizing: 'border-box', padding: '16px 22px', borderRadius: 16, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12), display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={txt(34, 700, C.text)}>prescaler</span><span style={txt(34, 700, C.gold, true)}>{S.on('24.36s') ? '÷ 1,000' : '÷ ?'}</span></div></In>
        <In at="12.00s" d={6} x={840} y={610} w={460}><div style={{boxSizing: 'border-box', padding: '16px 22px', borderRadius: 16, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12), display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={txt(34, 700, C.text)}>compare</span><span style={txt(34, 700, C.gold, true)}>÷ 4</span></div></In>
        <Lb at="17.92s" x={1340} y={616} s={34} c={C.gold} wt={700}>← divide-by amounts</Lb>
        <In at="22.00s" x={160} y={740} w={460}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={txt(28, 600, C.dim)}>register</span><span style={{...txt(36, 700, C.text, true), border: `3px solid ${C.lilac}`, borderRadius: 10, padding: '4px 16px', background: rgba(C.lilac, 0.3), minWidth: 90, textAlign: 'center', display: 'inline-block', overflow: 'hidden', height: 48}}><span style={{display: 'inline-block', transform: `translateY(${(1 - S.ease('25.60s', 12)) * 48}px)`, color: C.text}}>{S.on('25.60s') ? '999' : ''}</span></span></div></In>
        <In at="22.00s" d={6} x={840} y={740} w={460}><div style={{display: 'flex', alignItems: 'center', gap: 14}}><span style={txt(28, 600, C.dim)}>register</span><span style={{...txt(36, 700, C.text, true), border: `3px solid ${C.lilac}`, borderRadius: 10, padding: '4px 16px', background: rgba(C.lilac, 0.3), minWidth: 90, textAlign: 'center', display: 'inline-block'}}>3</span></div></In>
        <Lb at="22.00s" d={10} x={1340} y={750} s={34} c={C.lilac} mono>register = divide-by − 1</Lb>
        <In at="27.92s" x={160} y={850} w={1300}><Pill c={C.slate} s={30}>check your manual: not every chip counts from zero</Pill></In>
      </div>
      {/* the waterwheel drum */}
      {s2 ? (
        <>
          <Svg>
            <g opacity={drumIn * (1 - flat)}>
              <rect x={DX + DW / 2 - DH / 2 - 40} y={DY - 20} width={20} height={DH + 40} rx={6} fill={TIMBER} />
              <rect x={DX + DW / 2 + DH / 2 + 20} y={DY - 20} width={20} height={DH + 40} rx={6} fill={TIMBER} />
              <line x1={DX + DW / 2 - DH / 2 - 80} y1={DY + DH / 2} x2={DX + DW / 2 - DH / 2 - 20} y2={DY + DH / 2} stroke={rgba(TIMBER, 0.9)} strokeWidth={14} />
              <line x1={DX + DW / 2 + DH / 2 + 20} y1={DY + DH / 2} x2={DX + DW / 2 + DH / 2 + 80} y2={DY + DH / 2} stroke={rgba(TIMBER, 0.9)} strokeWidth={14} />
              <path d={`M${DX + DW / 2 - DH / 2 - 60},${DY + DH + 40} L${DX + DW / 2 + DH / 2 + 60},${DY + DH + 40}`} stroke={WATER} strokeWidth={12} strokeDasharray="30 14" strokeDashoffset={-S.f * 3} />
            </g>
          </Svg>
          <div style={{position: 'absolute', left: DX, top: DY, opacity: drumIn * (1 - flat)}}>
            <Fx x={0} y={0} w={DW} h={DH} effects={fxOn ? [cylinder({radius: DW / (2 * Math.PI), rotation: rotFor(c), rotationZ: 90, shading: 0.45, render: 'front'})] : []}>
              {fxOn ? <DrumTex /> : null}
            </Fx>
          </div>
          <Svg>
            {S.on('35.20s') && !S.on('40.50s') ? <g opacity={S.ease('35.20s', 10) * (1 - S.ease('39.12s', 10))}>
              <path d={`M${DX + DW / 2 + DH / 2 + 50},${DY + DH / 2} L${DX + DW / 2 + DH / 2 + 90},${DY + DH / 2}`} stroke={C.gold} strokeWidth={5} />
            </g> : null}
          </Svg>
          <Lb at="35.20s" out="39.12s" x={DX + DW / 2 + DH / 2 + 100} y={DY + 232} s={32} c={C.gold} wt={700}>implied match</Lb>
          <In at="39.12s" x={DX + DW / 2 + DH / 2 + 100} y={DY + 200} w={330} out="40.50s">
            <div style={{...txt(28, 600, C.dim)}}>turns</div>
            <div style={{...txt(64, 700, C.gold, true), transform: `scale(${1 + 0.3 * pulse('39.12s', 14, 10)})`, transformOrigin: 'left center'}}>{turns}</div>
            <div style={{...txt(30, 700, C.text), whiteSpace: 'normal'}}>1 turn = 256 counts</div>
          </In>
          {S.on('32.72s') && !S.on('40.50s') ? <Illus x={DX + DW / 2 - DH / 2 - 40} y={DY - 70} /> : null}
          {/* unrolled back to a flat strip */}
          {flat > 0 ? <div style={{position: 'absolute', left: 260, top: 520, opacity: flat * (1 - 0.0)}}>
            <svg width={1400} height={160}>
              {['0', '1', '2', '…', '253', '254', '255'].map((t, i) => <Cell key={i} x={i * 190} y={20} w={190} h={80} t={t} c={t === '255' ? C.gold : C.lilac} />)}
            </svg>
            <div style={{...txt(30, 600, C.dim), marginTop: 6, textAlign: 'center', width: 1330}}>overflow: an implied match at 255, so it divides by 256</div>
          </div> : null}
        </>
      ) : null}
      <Footnote o={S.ease('41.92s', 16)} hi2={S.ease('44.64s', 10) * (1 - S.ease('45.84s', 14))} />
    </>
  );
};

// S2-4: the timer block opened into a register cabinet; a rotary selector for the action
const ROWS = ['COUNTER', 'COMPARE', 'ACTION', 'CLOCK', 'PRESCALER', 'CONTROL', 'INTERRUPT'];
const SPELL = [['TCNT', 'CNT', 'TMR'], ['OCR', 'CCR', 'PR'], ['TCCR', 'CCMR', 'TxCON'], ['CKS', 'CLKSEL', 'TSSEL'], ['PSC', 'PS', 'TxPS'], ['CR1', 'TCR', 'TEN'], ['TIMSK', 'DIER', 'TxIE']];
export const F08: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const CX = 560, CY = 230, RW = 820, RH = 92;
  const open = S.ease('1.04s', 22);
  const ry = (i: number) => CY + 34 + i * RH;
  const lightAt = ['6.16s', '8.56s', '13.04s', '23.60s', '26.48s', '28.44s', '30.40s'];
  const flick = S.on('3.76s') && !S.on('4.72s') ? Math.floor((S.f - S.at('3.76s')) / 5) % 3 : -1;
  const counting = (S.on('6.16s') && !S.on('12.88s')) || S.on('29.28s');
  const cnt = !counting ? (S.on('6.16s') ? 0 : 0) : Math.floor((S.f - S.at(S.on('29.28s') ? '29.28s' : '6.16s')) / 4) % 256;
  // rotary selector
  const pos = S.on('20.56s') ? 3 : S.on('19.20s') ? 2 : S.on('17.56s') ? 1 : S.on('16.56s') ? 0 : -1;
  const ang = pos < 0 ? -90 : [-150, -110, -70, -30][pos];
  const selIn = S.ease('13.04s', 16);
  const dark = S.ease('22.64s', 14);
  const ledFlip = S.on('20.56s') ? Math.floor((S.f - S.at('20.56s')) / 12) % 2 : 0;
  const s5 = S.ease('s5', 16);
  const KX = 1480, KY = ry(2) + 30;
  return (
    <>
      <H color={C.lilac} at="0.30s">What a timer is made of</H>
      <Header />
      <Svg>
        {/* the board, small, at the left; its timer block opens into the cabinet */}
        <Board x={260} y={430} s={0.62} timer={1} timerHi={open * (1 - S.ease('2.20s', 20))} led={ledFlip} pinLbl={false} />
        <path d={`M${260 + 10 * 0.62},${430 + 30 * 0.62} L${CX},${CY} M${260 + 10 * 0.62},${430 + 140 * 0.62} L${CX},${CY + 680 * open}`} stroke={rgba(C.slate, 0.45)} strokeWidth={2} strokeDasharray="6 6" opacity={open} />
        <rect x={CX} y={CY} width={RW} height={680 * open} rx={22} fill="#22262f" stroke={C.slate} strokeWidth={4} opacity={open} />
        {/* the pin wire for "drive" */}
        {S.on('20.56s') ? <Draw d={`M${CX},${ry(2) + 28} L470,${ry(2) + 28} L470,${430 - 60 * 0.62} L${260 + 340 * 0.62 + 18},${430 - 60 * 0.62}`} p={S.ease('20.56s', 18)} c={C.copper} w={4} /> : null}
        {/* the selector */}
        {selIn > 0 ? <g opacity={selIn * (1 - s5)}>
          <circle cx={KX} cy={KY} r={46} fill="#2c323d" stroke={C.slate} strokeWidth={4} />
          <line x1={KX} y1={KY} x2={KX + Math.cos(ang * Math.PI / 180) * 38} y2={KY + Math.sin(ang * Math.PI / 180) * 38} stroke={C.text} strokeWidth={7} strokeLinecap="round" />
          {[-150, -110, -70, -30].map((a, i) => <circle key={i} cx={KX + Math.cos(a * Math.PI / 180) * 62} cy={KY + Math.sin(a * Math.PI / 180) * 62} r={7} fill={pos === i ? [C.rose, C.gold, C.gold, C.copper][i] : C.line} />)}
          <line x1={CX + RW} y1={KY} x2={KX - 46} y2={KY} stroke={C.slate} strokeWidth={3} />
        </g> : null}
        {S.on('15.04s') ? (() => { const p = S.lin('15.04s', 14); return p < 1 ? <circle cx={lerp(CX + 160, CX + RW, p)} cy={lerp(ry(1) + 28, KY, p)} r={10} fill={C.gold} /> : null; })() : null}
        {/* the code card goes dark; the LED still flips */}
        <g opacity={1 - s5}>
          <rect x={110} y={720} width={340} height={150} rx={16} fill={mix('#121725', '#0b0d12', dark)} stroke={rgba(C.blue, 0.6 * (1 - dark) + 0.15)} strokeWidth={3} />
          {[0, 1, 2].map(k => <rect key={k} x={140} y={752 + k * 36} width={[220, 260, 180][k]} height={14} rx={7} fill={rgba(C.blue, 0.5 * (1 - dark) + 0.08)} />)}
        </g>
      </Svg>
      <Lb at="0.30s" x={110} y={880} s={26} c={C.blue} dim="22.64s">your code</Lb>
      <Lb at="22.64s" x={110} y={920} s={26} c={C.copper} wt={600}>no code running</Lb>
      <Illus x={110} y={270} />
      {/* register rows */}
      {ROWS.map((r, i) => {
        const on = S.on(lightAt[i]);
        const name = flick >= 0 ? SPELL[i][(flick + i) % 3] : S.on('4.72s') ? r : '';
        const lit = on ? 1 : 0;
        return (
          <div key={r} style={{position: 'absolute', left: CX + 20, top: ry(i), width: RW - 40, height: 60, opacity: open, display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 230, ...txt(26, 700, on ? C.lilac : C.dim, true)}}>{name}</div>
            <svg width={520} height={60}>
              {(i === 6 ? [0, 1, 2] : Array.from({length: 8}, (_, k) => k)).map(k => {
                let v = 0;
                if (i === 0) v = Math.floor(cnt / 2 ** (7 - k)) % 2;
                if (i === 5 && k === 7) v = S.on('29.28s') ? 1 : 0;
                if (i === 6) v = S.on(['31.44s', '32.36s', '33.04s'][k]) ? 1 : 0;
                return <rect key={k} x={k * 62 + 2} y={4} width={56} height={52} rx={8} fill={rgba(C.lilac, v ? 0.75 : 0.06 + 0.08 * lit)} stroke={rgba(C.lilac, 0.35 + 0.55 * lit)} strokeWidth={2.5} />;
              })}
              {i === 4 && S.on('27.12s') ? <text x={260} y={42} fill={C.gold} fontFamily="JetBrains Mono" fontSize={36} fontWeight={700} textAnchor="middle">÷</text> : null}
            </svg>
          </div>
        );
      })}
      {/* compare: two more rows fan out behind */}
      {S.on('11.60s') ? [1, 2].map(k => <div key={k} style={{position: 'absolute', left: CX + 270 + k * 14, top: ry(1) - k * 10, width: 500, height: 52, borderRadius: 8, border: `2px solid ${rgba(C.lilac, 0.4)}`, opacity: S.ease('11.60s', 12, k * 4) * (1 - s5), zIndex: -1}} />) : null}
      {/* descriptions, outside the cabinet */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - s5}}>
        <Lb at="6.16s" x={CX + RW + 30} y={ry(0) + 12} s={28} c={C.text}>ticks so far</Lb>
        <Lb at="8.56s" x={CX + RW + 30} y={ry(1) + 12} s={28} c={C.text}>the target</Lb>
        <Lb at="16.56s" x={KX + 70} y={KY - 110} s={26} c={C.rose} wt={pos === 0 ? 800 : 500}>interrupt</Lb>
        <Lb at="17.56s" x={KX + 70} y={KY - 72} s={26} c={C.gold} wt={pos === 1 ? 800 : 500}>stop / keep counting</Lb>
        <Lb at="19.20s" x={KX + 70} y={KY - 34} s={26} c={C.gold} wt={pos === 2 ? 800 : 500}>reload</Lb>
        <Lb at="20.56s" x={KX + 70} y={KY + 4} s={26} c={C.copper} wt={pos === 3 ? 800 : 500}>pin: high / low / toggle</Lb>
        <In at="23.60s" x={CX + RW + 30} y={ry(3) + 4} w={420}><Pill c={C.slate} s={26}>system</Pill> <span style={txt(26, 600, C.dim)}>/</span> <Pill c={C.slate} s={26}>peripheral</Pill></In>
        <Lb at="29.28s" x={CX + RW + 30} y={ry(5) + 12} s={28} c={C.text}>start</Lb>
        <Lb at="31.44s" x={CX + RW + 30} y={ry(6) + 12} s={28} c={C.text}>enable · clear · report</Lb>
      </div>
      {/* s5: sample code with the datasheet open */}
      <In at="37.28s" x={1420} y={290} w={400} from="right">
        <div style={{boxSizing: 'border-box', borderRadius: 16, background: '#121725', border: `2px solid ${rgba(C.blue, 0.6)}`, borderTop: `6px solid ${C.blue}`, padding: '14px 18px 18px'}}>
          <div style={{...txt(24, 700, C.blue), marginBottom: 10}}>vendor sample code</div>
          {[200, 300, 250, 330, 180, 280].map((w, k) => <div key={k} style={{width: w, height: 14, borderRadius: 7, background: k === 3 ? C.gold : rgba(C.blue, 0.45), marginBottom: 14}} />)}
        </div>
      </In>
      <In at="38.32s" x={1460} y={640} w={360} from="right">
        <div style={{boxSizing: 'border-box', borderRadius: 10, background: '#d9dbe0', padding: '14px 18px', height: 260}}>
          <div style={{...txt(22, 800, '#2a2f3a'), marginBottom: 10}}>datasheet</div>
          {[280, 300, 240, 310, 260, 200, 290].map((w, k) => <div key={k} style={{width: w, height: 10, borderRadius: 5, background: '#9aa0ab', marginBottom: 14}} />)}
        </div>
      </In>
      <Svg>
        {S.on('38.32s') ? <Draw d={`M1420,${290 + 52 + 3 * 28 + 7} L${CX + RW + 20},${290 + 52 + 3 * 28 + 7} L${CX + RW},${ry(1) + 30}`} p={S.ease('38.32s', 16, 6)} c={C.gold} w={3} /> : null}
      </Svg>
    </>
  );
};
