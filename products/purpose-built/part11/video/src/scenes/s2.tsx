// Scenes for section 2: Mask, set up, unmask (S2-1 … S2-5)
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, RegRow, regX, Code, Note, Chicken, lerp, clamp01, mix, txt, mo, Verdict} from '../motifs';

/** A timer block: slate body with a gold dial (fill 0..1) and its label. */
const TimerBlock: React.FC<{x: number; y: number; w?: number; h?: number; fill?: number; o?: number}> = ({x, y, w = 240, h = 170, fill = 0.7, o = 1}) => {
  const cx = x + w / 2, cy = y + h / 2 - 12, r = Math.min(w, h) * 0.3;
  const a = fill * 2 * Math.PI;
  const sector = fill >= 0.999 ? `M${cx - r},${cy} A${r},${r} 0 1 1 ${cx + r},${cy} A${r},${r} 0 1 1 ${cx - r},${cy} Z` : fill <= 0.001 ? '' : `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${fill > 0.5 ? 1 : 0} 1 ${cx + Math.sin(a) * r},${cy - Math.cos(a) * r} Z`;
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={16} fill={mix(C.bg, C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
      <circle cx={cx} cy={cy} r={r + 8} fill="none" stroke={C.gold} strokeWidth={4} />
      <path d={sector} fill={rgba(C.gold, 0.75)} />
      <text x={cx} y={y + h - 14} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28}>TIM2</text>
    </g>
  );
};

/** A switch on a horizontal path: two terminals and a lever; closed 0..1. */
const Switch: React.FC<{x1: number; x2: number; y: number; closed: number; c?: string; outline?: number}> = ({x1, x2, y, closed, c = C.copper, outline = 0}) => {
  const ang = lerp(-32, 0, closed) * Math.PI / 180;
  const L = x2 - x1;
  return (
    <g>
      {outline > 0 ? <rect x={x1 - 26} y={y - 70} width={L + 52} height={100} rx={14} fill="none" stroke={C.gold} strokeWidth={4} opacity={outline} /> : null}
      <line x1={x1} y1={y} x2={x1 + Math.cos(ang) * L} y2={y + Math.sin(ang) * L} stroke={c} strokeWidth={7} strokeLinecap="round" />
      <circle cx={x1} cy={y} r={10} fill={C.bg} stroke={c} strokeWidth={5} />
      <circle cx={x2} cy={y} r={10} fill={C.bg} stroke={c} strokeWidth={5} />
    </g>
  );
};

// S2-1: a pulse into a handler still being built, then a gate shut first
export const F04: React.FC = () => {
  const S = useS();
  const LY = 600, X0 = 350, X1 = 1150, GX = 700;
  const rew = S.on('s3');
  const lineOn = S.ease('2.64s', 16);
  const dimL = S.ease('9.28s', 12) * (1 - S.ease('13.16s', 10));
  const roseL = rew ? 0.35 : 1 - 0.75 * dimL;
  const gateShut = S.ease('21.44s', 8);
  // pulse: leaves on "fire", half-way by "halfway", creeps, hits on "ready."
  const fF = S.at('14.76s'), fH = S.at('15.04s', 6), fR = S.at('18.00s');
  const pp = S.f < fF ? -1 : S.f < fH ? lerp(0, 0.5, (S.f - fF) / (fH - fF)) : S.f < fR - 8 ? lerp(0.5, 0.86, (S.f - fH) / (fR - 8 - fH)) : Math.min(1, lerp(0.86, 1, (S.f - fR + 8) / 8));
  const showPulse = pp >= 0 && !rew;
  const crash = rew ? 0 : S.ease('19.12s', 22);
  const built = (i: number) => i < 3 ? S.ease('11.52s', 8, i * 8) : S.ease('22.24s', 8, (i - 3) * 6);
  const cardO = S.ease('11.52s', 10);
  const back = S.ease('s3', 12);
  return (
    <>
      <H color={C.blue} at="0.00s">Turn it off first</H>
      <Note at="0.00s" x={100} y={250} s={28}>fault exceptions: set up for you</Note>
      <Svg>
        {S.on('2.64s') ? <TimerBlock x={110} y={LY - 85} o={lineOn} fill={0.6} /> : null}
        {S.on('2.64s') ? <line x1={X0} y1={LY} x2={X0 + (X1 - X0) * lineOn} y2={LY} stroke={C.rose} strokeWidth={7} strokeDasharray="18 12" opacity={roseL} /> : null}
        {/* the processor side */}
        <g opacity={lineOn}>
          <rect x={X1} y={380} width={600} height={470} rx={22} fill={mix(C.bg, C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
          <text x={X1 + 300} y={420} textAnchor="middle" fill={C.slate} fontFamily="Figtree" fontWeight={700} fontSize={28}>processor</text>
        </g>
        {/* the gate */}
        {S.on('8.40s') ? (
          <g opacity={S.ease('8.40s', 10)}>
            <rect x={GX - 9} y={LY - 96} width={18} height={36} rx={4} fill={C.slate} />
            <rect x={GX - 9} y={LY + 60} width={18} height={36} rx={4} fill={C.slate} />
            <text x={GX} y={LY + 130} textAnchor="middle" fill={C.slate} fontFamily="Figtree" fontWeight={700} fontSize={26} opacity={1 - S.ease('21.44s', 8)}>gate</text>
            <g transform={`rotate(${lerp(-90, 0, gateShut)} ${GX} ${LY - 60})`}>
              <rect x={GX - 7} y={LY - 60} width={14} height={120} rx={5} fill={mix(C.bg, C.slate, 0.5)} stroke={C.slate} strokeWidth={3} />
            </g>
          </g>
        ) : null}
        {showPulse ? <circle cx={lerp(X0, X1 + 70, pp)} cy={LY} r={18} fill={C.rose} /> : null}
        {showPulse ? <circle cx={lerp(X0, X1 + 70, pp)} cy={LY} r={32} fill={rgba(C.rose, 0.25)} /> : null}
      </Svg>
      <Note at="3.84s" x={430} y={470} s={28} c={C.rose}>peripheral interrupts: you configure them</Note>
      <Lb at="9.28s" x={380} y={LY + 30} s={28} c={C.dim} wt={600} out="13.16s">off at power-up</Lb>
      {/* the handler card, being built */}
      {S.on('11.52s') ? (
        <div style={{position: 'absolute', left: X1 + 50, top: 450, width: 500, height: 370, opacity: cardO}}>
          <div style={{...txt(28, 800, C.rose), marginBottom: 12}}>handler</div>
          {Array.from({length: 6}, (_, i) => {
            const b = built(i);
            const fall = i >= 3 ? crash : 0;
            const fade = i >= 3 && rew ? back : 1;
            const w = [400, 320, 360, 280, 380, 300][i];
            return (
              <div key={i} style={{position: 'relative', height: 34, width: w, marginBottom: 14, borderRadius: 8, border: `3px ${b > 0.5 ? 'solid' : 'dashed'} ${b > 0.5 ? C.blue : rgba(C.dim, 0.7)}`, background: rgba(C.blue, 0.25 * b), transform: `translateY(${fall * (60 + i * 40)}px) rotate(${fall * (i % 2 ? 14 : -11)}deg)`, opacity: (1 - fall) * fade, boxSizing: 'border-box'}} />
            );
          })}
        </div>
      ) : null}
      {crash > 0 ? <div style={{position: 'absolute', left: X1 + 140, top: 870, opacity: crash}}><Verdict ok={false} s={40}>crash</Verdict></div> : null}
      <Lb at="21.44s" x={GX - 120} y={LY + 106} s={32} c={C.gold}>step 1: disable</Lb>
    </>
  );
};

// S2-2: the address computed and laid out along a memory tape
const AX = (off: number) => 250 + (off - 0x100) * 9; // offsets from 0xE000E000 to x on the tape
export const F05: React.FC = () => {
  const S = useS();
  const TY = 770, TH = 60;
  const apart = S.ease('7.76s', 14);
  const tape = S.ease('1.44s', 24);
  const pin1 = S.ease('22.32s', 18);
  const pin2 = S.ease('48.96s', 18);
  const iser = S.ease('33.24s', 22), res = S.ease('36.24s', 20), icer = S.ease('39.92s', 12);
  const join = S.ease('41.68s', 20);
  const nameDrop = S.ease('54.56s', 24);
  const piece = (t: string, c: string, k = 0) => <span style={{...txt(40, 700, c, true), display: 'inline-block', marginRight: k * 40 * apart}}>{t}</span>;
  const br = (x1: number, x2: number, y: number, o: number) => <path d={`M${x1},${y} L${x1},${y + 16} L${x2},${y + 16} L${x2},${y}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={o} />;
  return (
    <>
      {/* the line, then taken apart */}
      <In at="4.08s" x={480} y={130} w={960} from="down">
        <div style={{textAlign: 'center', borderLeft: `8px solid ${C.lilac}`, background: '#0f1218', border: `2px solid ${C.line}`, borderRadius: 14, padding: '10px 20px'}}>
          {piece('NVIC', C.text, 1)}{piece('->ICER[0]', C.text, 1)}{piece(' = (1<<28);', C.text)}
        </div>
      </In>
      <In at="8.80s" x={80} y={240} w={1340} from="down">
        <div style={{transformOrigin: 'top', transform: `scaleY(${S.ease('8.80s', 14)})`}}>
          <Code x={0} y={0} w={1340} s={24} gutter={C.teal} at="8.80s" o={1 - 0.35 * S.ease('30.72s', 12)} lines={[
            {t: ['#define SCS_BASE   ', {s: '(0xE000E000UL)', hl: '12.64s', hc: C.gold}, '                 /*!< System Control Space Base Addr */']},
            {t: ['#define NVIC_BASE  (SCS_BASE ', {s: '+ 0x0100UL', hl: '18.52s', hc: C.gold}, ')          /*!< NVIC Base Address */']},
            {t: ['#define NVIC       ', {s: '((NVIC_Type *) NVIC_BASE)', hl: '28.04s', hc: C.teal}, '      /*!< NVIC configuration struct */']},
          ]} />
        </div>
      </In>
      <Code x={520} y={410} w={1300} s={24} gutter={C.lilac} at="30.72s" lines={[
        {t: 'typedef struct {'},
        {t: ['  __IO uint32_t ', {s: 'ISER[8]', hl: '33.24s', hc: C.lilac, hlOut: '36.24s'}, ';        /*!< Offset: 0x000 Interrupt Set Enable Register */']},
        {t: ['       uint32_t ', {s: 'RESERVED0[24]', hl: '36.24s', hc: C.slate, hlOut: '39.92s'}, ';']},
        {t: ['  __IO uint32_t ', {s: 'ICER[8]', hl: '39.92s', hc: C.lilac, hlOut: '41.68s'}, ';        /*!< ', {s: 'Offset: 0x080', u: '45.12s'}, ' Interrupt Clear Enable Register */']},
        {t: '  …'},
        {t: '} NVIC_Type;'},
      ]} />
      <Note at="57.44s" x={110} y={470} w={380} s={28}>no header? write this struct yourself from the manual</Note>
      <Svg>
        {/* the memory tape */}
        {tape > 0 ? (
          <g opacity={tape}>
            <rect x={100} y={TY} width={1720 * tape} height={TH} rx={8} fill={rgba(C.lilac, 0.06)} stroke={rgba(C.lilac, 0.6)} strokeWidth={2.5} />
            {Array.from({length: 13}, (_, i) => <line key={i} x1={AX(0xd0 + i * 0x10)} y1={TY + TH} x2={AX(0xd0 + i * 0x10)} y2={TY + TH - 14} stroke={rgba(C.lilac, 0.5)} strokeWidth={2} opacity={AX(0xd0 + i * 0x10) < 100 + 1720 * tape ? 1 : 0} />)}
          </g>
        ) : null}
        {/* ISER words, the reserved block, the first ICER word */}
        {Array.from({length: 8}, (_, i) => clamp01(iser * 8 - i) > 0 ? <rect key={i} x={AX(0x100 + i * 4) + 1} y={TY + 4} width={34} height={TH - 8} rx={4} fill={rgba(C.lilac, 0.55)} stroke={C.lilac} strokeWidth={2} opacity={clamp01(iser * 8 - i)} /> : null)}
        {res > 0 ? <rect x={AX(0x120) + 2} y={TY + 4} width={(AX(0x180) - AX(0x120) - 4) * res} height={TH - 8} rx={4} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2} /> : null}
        {icer > 0 ? <rect x={AX(0x180) + 1} y={TY + 4} width={34} height={TH - 8} rx={4} fill={rgba(C.lilac, 0.55)} stroke={C.lilac} strokeWidth={3} opacity={icer} /> : null}
        {icer > 0 ? Array.from({length: 7}, (_, i) => <rect key={i} x={AX(0x184 + i * 4) + 1} y={TY + 4} width={34} height={TH - 8} rx={4} fill="none" stroke={rgba(C.lilac, 0.4)} strokeWidth={2} strokeDasharray="5 4" opacity={icer} />) : null}
        {S.on('33.24s') ? <text x={AX(0x110)} y={TY + 40} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={24} opacity={iser}>ISER[0..7]</text> : null}
        {S.on('36.24s') ? <text x={(AX(0x120) + AX(0x180)) / 2} y={TY + 40} textAnchor="middle" fill={C.slate} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={res}>RESERVED0[24]</text> : null}
        {/* brackets and their sum */}
        {br(AX(0x100), AX(0x120), TY + TH + 12, S.ease('34.84s', 10) * (1 - join))}
        {br(AX(0x120), AX(0x180), TY + TH + 12, S.ease('38.00s', 10) * (1 - join))}
        {br(AX(0x100), AX(0x180), TY + TH + 12, join)}
        {S.on('34.84s') ? <text x={lerp((AX(0x100) + AX(0x120)) / 2, 760, join)} y={TY + TH + 64} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={S.ease('34.84s', 10) * (1 - join)}>0x20</text> : null}
        {S.on('38.00s') ? <text x={lerp((AX(0x120) + AX(0x180)) / 2, 900, join)} y={TY + TH + 64} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={S.ease('38.00s', 10) * (1 - join)}>0x60</text> : null}
        {join > 0 ? <text x={(AX(0x100) + AX(0x180)) / 2} y={TY + TH + 64} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={join}>0x20 + 0x60 = 0x80</text> : null}
        {/* the pins */}
        {pin1 > 0 ? (
          <g opacity={Math.min(1, pin1 * 2)} transform={`translate(0,${(1 - pin1) * -280})`}>
            <line x1={AX(0x100)} y1={TY - 40} x2={AX(0x100)} y2={TY + TH} stroke={C.gold} strokeWidth={4} />
            <circle cx={AX(0x100)} cy={TY - 40} r={8} fill={C.gold} />
            <text x={AX(0x100) - 14} y={TY - 52} textAnchor="start" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>0xE000E100</text>
          </g>
        ) : null}
        {pin2 > 0 ? (
          <g opacity={Math.min(1, pin2 * 2)} transform={`translate(0,${(1 - pin2) * -200})`}>
            <line x1={AX(0x180)} y1={TY - 40} x2={AX(0x180)} y2={TY + TH} stroke={C.gold} strokeWidth={4} />
            <circle cx={AX(0x180)} cy={TY - 40} r={8} fill={C.gold} />
            <text x={AX(0x180) - 14} y={TY - 52} textAnchor="start" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>0xE000E180</text>
          </g>
        ) : null}
        {/* the cast: a teal arrow from the name NVIC to the first pin */}
        <Draw d={`M${476},${175} C${30},${175} ${30},${720} ${AX(0x100) - 20},${TY - 46}`} p={S.ease('28.04s', 20)} c={C.teal} w={4} len={900} dash={undefined} o={1 - 0.6 * S.ease('30.72s', 12)} />
      </Svg>
      {/* the name over its pin */}
      {S.on('54.56s') ? (
        <div style={{position: 'absolute', left: lerp(560, AX(0x180) + 200, nameDrop), top: lerp(150, TY - 94, nameDrop), ...txt(30, 800, C.teal, true), opacity: Math.min(1, nameDrop * 2)}}>NVIC-&gt;ICER[0]</div>
      ) : null}
    </>
  );
};

// S2-3: one bit walked from 0 to 2 and on to its true place, 28; a tarp over the masked gate
export const F06: React.FC = () => {
  const S = useS();
  const RX = 330, IY = 300, CY = 470, CW = 40;
  const nib = S.ease('29.36s', 16);
  const dropIn = S.ease('12.68s', 12);
  const liftOut = S.ease('15.68s', 10);
  const in28 = S.on('12.68s', 6) && !S.on('15.68s', 4);
  // the walking 1: bit 0 → 2 on "tempting" … "two,"; 2 → 28 on "shift"
  const w1 = S.ease('17.16s', S.at('18.24s') - S.at('17.16s'));
  const w2 = S.ease('27.28s', 40);
  const walkBit = S.on('27.28s') ? lerp(2, 28, w2) : lerp(0, 2, w1);
  const walking = S.on('17.16s');
  const settled = S.on('27.28s', 40);
  const icSet = (in28 || settled) ? [28] : [];
  const zeros: Record<number, string> = {};
  for (let b = 0; b < 32; b++) if (b !== 28 && S.on('33.76s', b * 0.9)) zeros[b] = '0';
  if (settled || in28) zeros[28] = '1';
  const bx = (b: number) => regX(RX, Math.max(0, Math.min(31, b)), 32, CW, nib);
  const fracX = (b: number) => { const lo = Math.floor(b), hi = Math.ceil(b); return lerp(bx(lo), bx(hi), b - lo); };
  const hoverX = bx(28);
  const tarpOn = S.on('14.56s') && !S.on('14.56s', 62);
  const tarp = S.ease('14.56s', 10);
  const cover = S.ease('14.56s', 14, 56);
  const hexes = ['1', '0', '0', '0', '0', '0', '0', '0'];
  return (
    <>
      <Svg>
        <RegRow x={RX} y={IY} cw={CW} set={[5, 11]} hi={S.on('36.32s') ? [5, 11] : []} hiC={C.gold} nums={[0, 5, 11, 31]} o={S.ease('3.40s', 14)} nibble={nib} />
        <RegRow x={RX} y={CY} cw={CW} set={icSet} vals={zeros} hi={icSet} nums={[0, 2, 28, 31]} o={S.ease('5.60s', 14)} nibble={nib} />
        {nib > 0 ? hexes.map((h, i) => <text key={i} x={bx(31 - i * 4) + (4 * (CW + 3)) / 2 - 2} y={CY + 118} textAnchor="middle" fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={34} opacity={nib}>{h}</text>) : null}
      </Svg>
      <Lb at="3.40s" x={60} y={IY + 6} w={250} s={32} c={C.lilac} right mono>ISER[0]</Lb>
      <Lb at="3.40s" x={60} y={IY + 48} w={250} s={24} c={C.dim} wt={600} right>write 1 to enable</Lb>
      <Lb at="5.60s" x={60} y={CY + 6} w={250} s={32} c={C.lilac} right mono>ICER[0]</Lb>
      <Lb at="5.60s" x={60} y={CY + 48} w={250} s={24} c={C.dim} wt={600} right>write 1 to disable</Lb>
      <Illus x={RX + 1130} y={IY - 50} t="for example" at="3.40s" />
      {/* the hovering 1, dropped into bit 28 */}
      {S.on('7.76s') && !S.on('15.68s', 10) ? (
        <div style={{position: 'absolute', left: hoverX, top: lerp(CY - 74, CY + 2, dropIn) - liftOut * 76, width: CW, textAlign: 'center', ...txt(40, 800, C.lilac, true), opacity: S.ease('7.76s', 8) * (1 - (in28 ? 1 : 0)) + (S.on('15.68s') ? 1 - S.ease('15.68s', 8, 4) : 0)}}>1</div>
      ) : null}
      <Lb at="10.88s" x={hoverX + 60} y={CY - 76} s={34} c={C.lilac} out="15.68s">masking</Lb>
      {/* the walking 1 */}
      {walking && !settled ? (
        <div style={{position: 'absolute', left: fracX(walkBit), top: CY + 2, width: CW, height: 54, borderRadius: 6, background: C.lilac, textAlign: 'center', ...txt(34, 800, C.bg, true), lineHeight: '54px'}}>1</div>
      ) : null}
      {S.on('27.28s') && !S.on('33.48s') ? <div style={{position: 'absolute', left: fracX(walkBit) - 10, top: CY - 64, ...txt(30, 800, C.gold, true)}}>{Math.round(walkBit)}</div> : null}
      {/* the vector-table strip */}
      <In at="21.68s" x={RX} y={170} w={720} from="down">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={txt(26, 700, C.dim)}>vector table</span>
          <span style={{...txt(30, 700, S.on('25.92s') ? C.rose : C.dim, true), border: `3px solid ${S.on('25.92s') ? C.rose : C.line}`, borderRadius: 10, padding: '4px 14px', background: rgba(C.rose, S.on('25.92s') ? 0.12 : 0)}}>TIM2_IRQHandler,  // 28</span>
        </div>
      </In>
      {/* the code line: (1<<2), struck, then (1<<28) */}
      {S.on('18.24s') ? (
        <div style={{position: 'absolute', left: RX, top: 790, ...txt(36, 700, C.text, true), opacity: S.on('29.36s') ? 1 : 0.55 * S.ease('18.24s', 10) + 0.2}}>
          {S.on('29.36s') ? <span>NVIC-&gt;ICER[0] = (1&lt;&lt;<span style={{color: C.gold}}>28</span>);</span> : <span>NVIC-&gt;ICER[0] = (1&lt;&lt;<span style={{position: 'relative'}}>2{S.on('25.92s') ? <span style={{position: 'absolute', left: -4, top: '50%', width: 30, height: 5, background: C.red}} /> : null}</span>);</span>}
        </div>
      ) : null}
      <Note at="25.92s" x={RX} y={862} s={28}>timer 2 is interrupt 28</Note>
      <Lb at="29.36s" x={RX} y={CY + 150} s={36} c={C.lilac} mono>ICER[0] = 0x10000000</Lb>
      {/* board inset: timer 2's gate, then the tarp */}
      <In at="11.92s" x={1290} y={720} w={530} h={270} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.92)}} />
        <svg width={530} height={270} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={80} cy={140} r={44} fill={rgba(C.gold, 0.1)} stroke={C.gold} strokeWidth={4} />
          <text x={80} y={222} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24}>TIM2</text>
          <line x1={124} y1={140} x2={500} y2={140} stroke={C.rose} strokeWidth={6} />
          <rect x={290} y={92} width={16} height={96} rx={5} fill={rgba(C.rose, 0.35)} stroke={C.rose} strokeWidth={3} />
          <rect x={330} y={92} width={16} height={96} rx={5} fill={rgba(C.rose, 0.35)} stroke={C.rose} strokeWidth={3} />
          <text x={318} y={60} textAnchor="middle" fill={C.rose} fontFamily="Figtree" fontWeight={700} fontSize={24}>gate</text>
        </svg>
        {S.on('14.56s') ? (
          <div style={{position: 'absolute', left: 238, top: lerp(-60, 70, tarp), width: 160, height: 150}}>
            <Fx x={0} y={0} w={160} h={150} effects={tarpOn ? [flannel({amount: 0.85, size: 48, softness: 0.2, baseColor: '#7d6bb5', stripeColor: '#16181d'})] : []}>
              <div style={{position: 'absolute', inset: 0, background: '#8a78c4', borderRadius: '18px 18px 8px 8px', clipPath: 'polygon(6% 0, 94% 0, 100% 100%, 82% 92%, 64% 100%, 46% 92%, 28% 100%, 10% 92%, 0 100%)'}} />
            </Fx>
            <div style={{position: 'absolute', inset: 0, background: '#8a78c4', opacity: cover, borderRadius: '18px 18px 8px 8px', clipPath: 'polygon(6% 0, 94% 0, 100% 100%, 82% 92%, 64% 100%, 46% 92%, 28% 100%, 10% 92%, 0 100%)'}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', ...txt(28, 800, C.bg), opacity: cover}}>masked</div>
          </div>
        ) : null}
      </In>
    </>
  );
};

// S2-4: two switches in series, each from a different part of the manual
export const F07: React.FC = () => {
  const S = useS();
  const PY = 470, A = [640, 760], B = [1100, 1220];
  const path = S.ease('2.56s', 24);
  const aC = S.ease('11.12s', 8);
  const climb = S.ease('15.44s', 40);
  const pp = S.on('19.20s') ? clamp01(S.lin('19.20s', 40)) : -1;
  const px = pp < 0 ? 0 : pp < 0.5 ? lerp(380, A[1], pp * 2) : lerp(A[1], B[0] - 18, (pp - 0.5) * 2);
  const outl = S.ease('27.52s', 10);
  const tab = (k: string) => S.ease(k, 18);
  return (
    <>
      <Svg>
        {S.on('0.80s') ? <TimerBlock x={130} y={PY - 90} o={S.ease('0.80s', 12)} fill={0.6} /> : null}
        <g opacity={path}>
          <line x1={370} y1={PY} x2={A[0]} y2={PY} stroke={C.copper} strokeWidth={7} />
          <line x1={A[1]} y1={PY} x2={B[0]} y2={PY} stroke={C.copper} strokeWidth={7} />
          <line x1={B[1]} y1={PY} x2={1500} y2={PY} stroke={C.copper} strokeWidth={7} />
          <Switch x1={A[0]} x2={A[1]} y={PY} closed={aC} outline={outl} />
          <Switch x1={B[0]} x2={B[1]} y={PY} closed={0} outline={outl} />
          <rect x={1500} y={PY - 110} width={300} height={220} rx={18} fill={mix(C.bg, C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
          <text x={1650} y={PY + 10} textAnchor="middle" fill={C.slate} fontFamily="Figtree" fontWeight={700} fontSize={32}>processor</text>
          <text x={A[0] + 60} y={PY + 64} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>A</text>
          <text x={B[0] + 60} y={PY + 64} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>B</text>
        </g>
        {/* single shot: a small gold trace by the timer climbs once and holds */}
        {S.on('15.44s') ? (
          <g>
            <rect x={130} y={240} width={240} height={110} rx={10} fill={rgba(C.gold, 0.06)} stroke={rgba(C.gold, 0.5)} strokeWidth={2} />
            <path d={`M145,335 L${145 + 120 * Math.min(1, climb * 1.6)},${335 - 70 * Math.min(1, climb * 1.6)}${climb > 0.62 ? ` L${145 + 120 + 95 * clamp01((climb - 0.62) / 0.38)},265` : ''}`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />
          </g>
        ) : null}
        {pp >= 0 ? <g><circle cx={px} cy={PY} r={30} fill={rgba(C.rose, 0.25)} /><circle cx={px} cy={PY} r={16} fill={C.rose} /></g> : null}
      </Svg>
      <Lb at="17.92s" x={110} y={190} s={26} c={C.gold} wt={700}>count once, then stop</Lb>
      <Lb at="6.08s" x={A[0] - 40} y={PY - 110} s={30} c={C.lilac} mono>TIM2-&gt;DIER</Lb>
      <Lb at="12.72s" x={A[0] - 70} y={PY + 90} s={28} c={C.text}>switch 1: the peripheral</Lb>
      <Lb at="22.48s" x={B[0] - 90} y={PY + 90} s={28} c={C.text}>switch 2: the interrupt controller</Lb>
      <Lb at="22.48s" d={6} x={B[0] - 90} y={PY + 132} s={26} c={C.lilac} wt={600}>{mo('NVIC->ISER[0]', C.lilac)}, bit 28</Lb>
      {/* manual tabs drop from the top edge */}
      {S.on('26.56s') ? [[A, 'peripheral pages', 0], [B, 'interrupt pages', 4]].map(([sw, t, d]: any, k) => (
        <div key={k} style={{position: 'absolute', left: sw[0] + 60 - 130, top: lerp(-80, 150, S.ease('26.56s', 18, d)), width: 260, height: 64, borderRadius: '0 0 14px 14px', border: `3px solid ${C.gold}`, borderTop: 'none', background: rgba(C.slate, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text)}}>{t}</div>
      )) : null}
      {S.on('26.56s') ? <Svg>{[A, B].map((sw, k) => <line key={k} x1={sw[0] + 60} y1={150 + 64} x2={sw[0] + 60} y2={PY - 150} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={tab('26.56s')} />)}</Svg> : null}
      {/* code and DIER */}
      <Code x={100} y={700} w={1230} s={27} gutter={C.lilac} at="8.08s" lines={[
        {t: 'TIM2->DIER |= 0x01;               // interrupt definition reg, on update', at: '8.08s'},
        {t: 'TIM2->CR1  |= TIM_OPMODE_SINGLE;  // stop incrementing after it expires', at: '14.36s'},
      ]} />
      <Svg>
        <RegRow x={1420} y={716} bits={8} cw={44} set={S.on('8.08s', 10) ? [0] : []} hi={S.on('8.08s', 10) ? [0] : []} vals={{0: S.on('8.08s', 10) ? '1' : '0'}} nums={[0, 7]} o={S.ease('8.08s', 12)} />
      </Svg>
      <Lb at="8.08s" x={1420} y={660} s={26} c={C.lilac} mono>DIER</Lb>
    </>
  );
};

// S2-5: pause — the timer expires, masked; a pulse that stops at the open switch
export const F08: React.FC = () => {
  const S = useS();
  const PY = 560, A = [520, 620], B = [900, 1000];
  // the count: climbs on "counting." to just under the limit by "expires"; touches it on "No."
  const c1 = lerp(0, 0.93, S.ease('3.72s', S.at('8.88s') - S.at('3.72s')));
  const touch = S.ease('s2', 8);
  const restart = S.on('31.16s');
  const c2 = S.ease('31.16s', S.at('33.48s') - S.at('31.16s'), 6);
  const count = restart ? lerp(0, 1, c2) : lerp(c1, 1, touch);
  const p1 = S.on('s2') && !restart ? clamp01(S.lin('s2', 24, 6)) : -1;
  const p2 = S.on('33.48s') ? clamp01(S.lin('33.48s', 26)) : -1;
  const unmask = S.ease('28.44s', 14);
  const bC = S.ease('28.44s', 8, 10);
  const pulseX = (p: number, toEnd: boolean) => toEnd ? lerp(360, 1300, p) : lerp(360, B[0] - 18, p);
  const isrLit = S.ease('33.48s', 8, 26);
  const grain = S.lin('33.48s', 40, 30);
  const coverPulse = S.on('19.32s') ? Math.sin(clamp01(S.lin('19.32s', 18)) * Math.PI) : 0;
  return (
    <>
      <Svg>
        <TimerBlock x={120} y={PY - 80} w={240} h={160} fill={count} />
        {/* the scope above the timer */}
        <g opacity={S.ease('3.72s', 10)}>
          <rect x={110} y={300} width={300} height={140} rx={12} fill={rgba(C.gold, 0.06)} stroke={rgba(C.gold, 0.5)} strokeWidth={2} />
          <line x1={124} y1={330} x2={396} y2={330} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" />
          <path d={`M130,425 L${130 + 250 * count},${425 - 95 * count}`} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
          <circle cx={130 + 250 * count} cy={425 - 95 * count} r={7} fill={C.gold} />
        </g>
        <line x1={360} y1={PY} x2={A[0]} y2={PY} stroke={C.copper} strokeWidth={7} />
        <line x1={A[1]} y1={PY} x2={B[0]} y2={PY} stroke={C.copper} strokeWidth={7} />
        <line x1={B[1]} y1={PY} x2={1180} y2={PY} stroke={C.copper} strokeWidth={7} />
        <Switch x1={A[0]} x2={A[1]} y={PY} closed={S.ease('2.29s', 8)} />
        <Switch x1={B[0]} x2={B[1]} y={PY} closed={bC} />
        <text x={A[0] + 50} y={PY + 60} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>A</text>
        <text x={B[0] + 50} y={PY + 60} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>B</text>
        {p1 >= 0 ? <g><circle cx={pulseX(p1, false)} cy={PY} r={30} fill={rgba(C.rose, 0.25)} /><circle cx={pulseX(p1, false)} cy={PY} r={16} fill={C.rose} /></g> : null}
        {p2 >= 0 && p2 < 1 ? <g><circle cx={pulseX(p2, true)} cy={PY} r={30} fill={rgba(C.rose, 0.25)} /><circle cx={pulseX(p2, true)} cy={PY} r={16} fill={C.rose} /></g> : null}
        {/* the board inset: processor with the ISR card, feeder and chicken */}
        <rect x={1180} y={420} width={620} height={330} rx={20} fill={rgba(C.panel, 0.9)} stroke={C.slate} strokeWidth={3} />
        <rect x={1210} y={455} width={330} height={76} rx={12} fill={mix('#0f1218', rgba(C.rose, 0.4), isrLit)} stroke={mix(C.line, C.rose, isrLit)} strokeWidth={4} />
        <text x={1375} y={503} textAnchor="middle" fill={mix(C.dim, C.text, isrLit)} fontFamily={MONO} fontWeight={700} fontSize={26}>TIM2_IRQHandler</text>
        <path d="M1600,480 L1700,480 L1680,600 L1620,600 Z" fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
        <line x1={1620} y1={600} x2={1620 + 56 * Math.cos(S.ease('33.48s', 8, 30) * 1.3)} y2={600 + 56 * Math.sin(S.ease('33.48s', 8, 30) * 1.3)} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
        {grain > 0 ? Array.from({length: 12}, (_, i) => { const t = clamp01(grain * 1.5 - ((i * 37) % 11) / 18); return t > 0 ? <circle key={i} cx={1632 + ((i * 53) % 34)} cy={612 + t * 100} r={5} fill={C.gold} /> : null; }) : null}
        <Chicken x={1740} y={680} s={0.9} />
      </Svg>
      {/* B's masked cover */}
      {!S.on('28.44s', 14) ? (
        <div style={{position: 'absolute', left: B[0] - 20 + unmask * 160, top: PY - 70, width: 140, height: 100, borderRadius: 12, background: '#8a78c4', opacity: (1 - unmask) * (0.92 + 0.08 * coverPulse), transform: `scale(${1 + 0.08 * coverPulse})`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, C.bg)}}>masked</div>
      ) : null}
      {/* the question (upper left) */}
      <In at="11.28s" x={100} y={140} w={1450}>
        <div style={txt(42, 700, C.text)}>The timer expires now. Does {mo('TIM2_IRQHandler', C.rose)} run?</div>
      </In>
      <Ring x={1760} y={190} />
      {S.on('20.36s') && !S.on('33.48s', 26) ? <div style={{position: 'absolute', left: 1220, top: 690, opacity: S.ease('20.36s', 10)}}><Verdict ok={false} s={32}>not called</Verdict></div> : null}
      <Lb at="21.80s" x={1560} y={760} s={26} c={C.dim} wt={600} out="33.48s">hatch stays shut</Lb>
      {/* the last two lines */}
      <Code x={100} y={770} w={1010} s={27} gutter={C.lilac} at="24.12s" lines={[
        {t: 'NVIC->ISER[0] = (1<<28);       // enable timer 2 interrupt', at: '26.20s'},
        {t: 'TIM2->CR1    |= TIM_CR1_CEN;  // start the timer counting', at: '30.04s'},
      ]} />
      <Svg>
        <RegRow x={1190} y={830} bits={32} cw={16} set={S.on('26.20s', 10) ? [28] : []} hi={S.on('26.20s', 10) ? [28] : []} nums={[28]} o={S.ease('26.20s', 10)} numS={22} />
      </Svg>
      <Lb at="26.20s" x={1190} y={784} s={26} c={C.lilac} mono>ISER[0]</Lb>
      {/* mask ⇒ configure ⇒ unmask ⇒ start */}
      <div style={{position: 'absolute', left: 100, top: 950, width: 1720, display: 'flex', justifyContent: 'center', gap: 18}}>
        {[['35.60s', 'mask'], ['36.60s', '⇒ configure'], ['37.00s', '⇒ unmask'], ['37.96s', '⇒ start']].map(([k, t]) => (
          <span key={k} style={{...txt(38, 800, C.gold), opacity: S.on(k) ? Math.min(1, S.sp(k) * 1.6) : 0}}>{t}</span>
        ))}
      </div>
    </>
  );
};
