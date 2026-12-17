// Scenes for section 3: Test, set, clear, toggle (S3-1 … S3-4)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, StopRow, cellL, rowW, Ok, No, Piston, CodeCard, bitsOf, hex2} from '../motifs';

const Verbs: React.FC<{cur: number}> = ({cur}) => (
  <In at="0.32s" x={900} y={146} from="fade">
    <div style={{display: 'flex', gap: 14}}>
      {['test', 'set', 'clear', 'toggle'].map((v, i) => <Pill key={v} c={i === cur ? C.lilac : C.dim} s={30} style={{opacity: i === cur ? 1 : 0.6}}>{v}</Pill>)}
    </div>
  </In>
);

// S3-1: test and set; a perforated slider under the windchest
export const F10: React.FC = () => {
  const S = useS();
  const CS = 96, G = 14, NG = 28, RX = 420, RY = 300;
  const W = rowW(8, CS, G, NG);
  const kx = (i: number) => cellL(RX, 8, CS, G, NG, i) + CS / 2;
  const setP = S.ease('37.92s', 12);
  const reg = (i: number) => (i === 2 ? setP : (0xAA >> i) & 1);
  const slideIn = S.ease('10.04s', 30);
  const slideOut = S.ease('31.20s', 18);
  const holeX = lerp(kx(7) - 300, kx(3), slideIn);
  const SY = 440;
  const wind = S.ease('14.80s', 20);
  const pass = S.ease('19.68s', 16);
  const resO = 1 - slideOut;
  const RRY = 700;
  return (
    <>
      <H color={C.lilac} at="0.20s">Test and set</H>
      <Verbs cur={S.on('s3') ? 1 : 0} />
      <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={reg} o={S.lin('5.04s', 10)} hex={S.on('6.40s') ? (setP > 0.5 ? '0xAE' : '0xAA') : undefined} hexS={40} lab={() => 1} labS={24} />
      {/* the slider: solid but for one hole */}
      {S.on('10.04s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - slideOut, transform: `translateX(${-slideOut * 400}px)`}}>
          <Svg>
            <defs>
              <mask id="slot"><rect x={0} y={0} width={1920} height={1080} fill="white" /><rect x={holeX - 34} y={SY + 8} width={68} height={44} rx={10} fill="black" /></mask>
            </defs>
            <rect x={holeX - (kx(3) - RX) - 20} y={SY} width={W + 40} height={60} rx={12} fill={rgba(C.lilac, 0.55)} stroke={C.lilac} strokeWidth={3} mask="url(#slot)" />
            {/* gold wind from the result row up against the strip */}
            {Array.from({length: 8}, (_, i) => {
              const through = i === 3;
              const y0 = RRY - 12, yStop = SY + 64;
              const top = lerp(y0, through ? lerp(yStop, RY + CS + 4, pass) : yStop, wind);
              if (wind <= 0) return null;
              return (
                <g key={i}>
                  <line x1={kx(i)} y1={y0} x2={kx(i)} y2={top} stroke={rgba(C.gold, 0.85)} strokeWidth={8} strokeLinecap="round" strokeDasharray="14 10" strokeDashoffset={-S.f * 2} />
                  {!through || pass < 1 ? <path d={`M${kx(i) - 16},${top + 4} L${kx(i)},${top - 14} L${kx(i) + 16},${top + 4}`} stroke={C.gold} strokeWidth={5} fill="none" opacity={through && pass > 0 ? 1 - pass : 1} /> : null}
                </g>
              );
            })}
          </Svg>
          <Illus x={RX + W + 50} y={SY + 16} at="10.04s" t="illustration: an organ slider" />
          <Lb at="12.96s" x={RX - 300} y={SY + 8} s={34} c={C.lilac} mono>0000 1000</Lb>
          <Lb at="10.04s" x={RX - 300} y={SY - 30} s={24} c={C.dim} wt={700}>MASK</Lb>
        </div>
      ) : null}
      {/* the result row */}
      <div style={{position: 'absolute', inset: 0, opacity: resO}}>
        {S.on('17.76s') ? <StopRow x={RX} y={RRY} n={8} cs={CS} gap={G} ng={NG} d={(i) => (i === 3 ? pass : 0)} co={(i) => (i === 3 ? (pass > 0 ? 1 : 0.25) : 1)} o={S.lin('17.76s', 10)} /> : null}
        <Lb at="17.76s" x={RX - 300} y={RRY + 28} s={24} c={C.dim} wt={700}>RESULT</Lb>
        <In at="22.16s" x={RX + W + 30} y={RRY + 18} from="pop"><Pill c={C.lilac} s={40} mono>0x08</Pill></In>
        <In at="23.44s" x={RX + W + 200} y={RRY + 18} from="pop"><span style={{position: 'relative', display: 'inline-block'}}><Pill c={C.red} s={40} mono>1</Pill><span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 5, background: C.red, transform: 'rotate(-20deg)'}} /></span></In>
      </div>
      {/* code */}
      <CodeCard at="7.76s" x={100} y={860} w={720} s={32} lines={[{t: 'test = register & 0x08;', g: 'l'}, {t: 'register |= 0x04;', g: 'l', at: '34.16s'}]} />
      <CodeCard at="25.20s" x={900} y={860} w={360} s={32} lines={[{t: 'if (test)', g: 'b'}, {t: 'test == 1', g: 'b', at: '30.24s'}]} out="s3" />
      <In at="25.20s" x={1280} y={868} out="s3" from="pop"><Ok s={44} /></In>
      <In at="30.24s" x={1280} y={914} out="s3" from="pop"><No s={44} /></In>
      <Lb at="30.24s" x={1340} y={922} s={28} c={C.red} wt={700} out="s3">a bug: it's 0x08, not 1</Lb>
      {/* the other seven: unchanged */}
      {[0, 1, 3, 4, 5, 6, 7].map(i => <div key={i} style={{position: 'absolute', left: kx(i) - 14, top: RY - 54, opacity: S.lin('42.40s', 8)}}><Ok s={36} /></div>)}
      <Lb at="42.40s" x={RX + W + 30} y={RY - 50} s={30} c={C.green} wt={700}>unchanged</Lb>
    </>
  );
};

// S3-2: clear; the mask's fill pours out of one cell into the other seven
export const F11: React.FC = () => {
  const S = useS();
  const CS = 96, G = 14, NG = 28, RX = 420, RY = 300;
  const W = rowW(8, CS, G, NG);
  const kx = (i: number) => cellL(RX, 8, CS, G, NG, i) + CS / 2;
  const order = [2, 4, 1, 5, 0, 6, 7];
  const drain = S.ease('9.12s', 14);
  const fillI = (i: number) => {
    const k = order.indexOf(i);
    return S.ease(`${(9.40 + k * 0.36).toFixed(2)}s`, 8);
  };
  const mask = (i: number) => (i === 3 ? (S.on('9.12s') ? 1 - drain : 1) : (S.on('9.12s') ? fillI(i) : 0));
  const rise = S.ease('15.60s', 16);
  const MY = lerp(560, 440, rise);
  const clr = S.ease('20.32s', 12);
  const reg = (i: number) => (i === 3 ? 1 - clr : (0xAA >> i) & 1);
  const stream = S.ease('9.12s', 86);
  return (
    <>
      <H color={C.lilac} at="0.20s">Clear</H>
      <Verbs cur={2} />
      <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={reg} o={S.lin('2.24s', 10)} hex={S.on('22.72s') ? '0xA2' : '0xAA'} hexS={40} lab={() => 1} labS={24} />
      <StopRow x={RX} y={MY} n={8} cs={CS} gap={G} ng={NG} d={mask} o={S.lin('6.32s', 10)} hex={S.on('13.36s') ? '0xF7' : S.on('6.32s') ? '0x08' : undefined} hexS={40} />
      <Lb at="6.32s" x={RX - 280} y={MY + 30} s={24} c={C.dim} wt={700}>MASK</Lb>
      <Svg>
        {/* the stream along the row's floor, out of bit 3 */}
        {S.on('9.12s') && rise < 1 ? (
          <g opacity={1 - S.lin('12.40s', 10)}>
            <line x1={kx(3) - (kx(3) - kx(7)) * stream} y1={MY + CS + 10} x2={kx(3) + (kx(0) - kx(3)) * stream} y2={MY + CS + 10} stroke={C.lilac} strokeWidth={8} strokeLinecap="round" />
          </g>
        ) : null}
        {/* AND: seven columns pass, bit 3 stopped */}
        {S.on('18.20s') ? [0, 1, 2, 4, 5, 6, 7].map(i => <line key={i} x1={kx(i)} y1={MY - 4} x2={kx(i)} y2={RY + CS + 6} stroke={C.green} strokeWidth={5} opacity={S.lin('18.20s', 8) * (1 - S.lin('22.72s', 10))} />) : null}
      </Svg>
      <Lb at="12.00s" x={RX} y={MY + CS + 36} s={36} c={C.lilac} mono out="15.60s">~0x08 = 1111 0111</Lb>
      <Lb at="14.72s" x={RX + 440} y={MY + CS + 40} s={30} c={C.dim} wt={700} out="15.60s">(8 bits)</Lb>
      <Lb at="15.60s" x={RX - 130} y={RY + 92} s={44} c={C.text} mono>&amp;=</Lb>
      <CodeCard at="2.24s" x={420} y={790} w={600} s={40} lines={[{t: 'register &= ~0x08;', g: 'l'}]} />
      <Lb at="25.92s" x={1080} y={790} s={36} c={C.text}>1. flip the mask <span style={{fontFamily: MONO, color: C.lilac}}>(~)</span></Lb>
      <Lb at="28.08s" x={1080} y={850} s={36} c={C.text}>2. then AND <span style={{fontFamily: MONO, color: C.lilac}}>(&amp;=)</span></Lb>
      <Lb at="23.92s" x={420} y={910} s={32} c={C.gold} wt={700}>the one people get wrong</Lb>
    </>
  );
};

// S3-3: toggle; a reversible piston wired to bit 3
const LONG = [
  'test = register & bit;',
  'if (test) {                    // bit is set, need to clear it',
  '    register = register & ~bit;',
  '} else {                       // bit is not set, need to set it',
  '    register = register | bit;',
  '}',
];
export const F12: React.FC = () => {
  const S = useS();
  const CS = 90, G = 12, NG = 26, RX = 540, RY = 250;
  const W = rowW(8, CS, G, NG);
  const kx = (i: number) => cellL(RX, 8, CS, G, NG, i) + CS / 2;
  const shrink = S.ease('12.32s', 22);
  const p1 = S.lin('17.84s', 4) * (1 - S.lin('17.84s', 6, 8));
  const p2 = S.lin('22.56s', 4) * (1 - S.lin('22.56s', 6, 8));
  const b3 = S.on('23.68s') ? S.ease('23.68s', 10) : 1 - S.ease('21.36s', 10);
  const reg = (i: number) => (i === 3 ? b3 : (0xAA >> i) & 1);
  const pulse = S.lin('26.72s', 6) * (1 - S.lin('26.72s', 12, 10));
  const glow = S.ease('32.40s', 8);
  const side = S.ease('28.24s', 18);
  const hl = (k: number) => {
    if (S.on('7.52s')) return k === 4 ? 1 : 0;
    if (S.on('6.76s')) return k === 2 ? 1 : 0;
    if (S.on('4.64s')) return k === 0 ? 1 : 0;
    return 0;
  };
  // card placement: large, then a corner, then side by side
  const cx = lerp(160, 130, shrink), cy = lerp(440, 740, shrink), cs = lerp(1, 0.8, shrink);
  const PX = kx(3), PY = 520;
  return (
    <>
      <H color={C.lilac} at="0.20s">Toggle</H>
      <Verbs cur={3} />
      <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={reg} co={() => 1} lit={(i) => (i !== 3 ? pulse : 0)} o={S.lin('0.40s', 10)} hex={b3 > 0.5 ? '0xAA' : '0xA2'} hexS={40} />
      {pulse > 0 ? [0, 1, 2, 4, 5, 6, 7].map(i => <div key={i} style={{position: 'absolute', left: kx(i) - CS / 2 - 4, top: RY - 4, width: CS + 8, height: CS + 8, borderRadius: 18, border: `4px solid ${C.green}`, opacity: pulse}} />) : null}
      <div style={{position: 'absolute', left: cx, top: cy, transform: `scale(${cs})`, transformOrigin: '0 0', width: 1300}}>
        <CodeCard at="3.64s" x={0} y={0} w={1300} s={30} lines={LONG.map((t, k) => ({t, g: 'l' as const, hl: hl(k)}))} />
        {/* the branch fork */}
        {S.on('6.08s') && shrink < 1 ? (
          <svg width={1500} height={400} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 1 - shrink}}>
            <path d="M1310,80 C1380,80 1380,124 1320,124" stroke={hl(2) ? C.gold : C.dim} strokeWidth={4} fill="none" opacity={S.lin('6.08s', 8)} />
            <path d="M1310,80 C1440,80 1440,212 1320,212" stroke={hl(4) ? C.gold : C.dim} strokeWidth={4} fill="none" opacity={S.lin('6.08s', 8)} />
          </svg>
        ) : null}
      </div>
      {S.on('9.92s') ? (
        <div style={{position: 'absolute', left: cx - 70 * cs, top: cy, opacity: S.lin('9.92s', 8)}}>
          <div style={{position: 'absolute', left: 30 * cs, top: 10, width: 14, height: 280 * cs, borderLeft: `4px solid ${C.gold}`, borderTop: `4px solid ${C.gold}`, borderBottom: `4px solid ${C.gold}`}} />
          <div style={{position: 'absolute', left: -20, top: 280 * cs / 2 - 20, transform: 'rotate(-90deg)', ...txt(26, 700, C.gold)}}>5 lines</div>
        </div>
      ) : null}
      {/* the piston */}
      {S.on('12.32s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('12.32s', 10)}}>
          <Svg>
            <line x1={PX} y1={PY - 56} x2={PX} y2={RY + CS + 10} stroke={glow > 0 ? mix(C.lilac, C.gold, glow) : C.lilac} strokeWidth={glow > 0 ? 7 : 4} />
            <Piston x={PX} y={PY + 10} r={66} pressed={Math.max(p1, p2)} label="^= 0x08" ls={24} glow={glow} />
          </Svg>
          <Illus x={PX + 100} y={PY - 6} t="illustration: a reversible piston, on then off" />
        </div>
      ) : null}
      <CodeCard at="14.08s" x={1240} y={760} w={560} s={36} lines={[{t: 'register ^= 0x08;', g: 'l'}]} />
      <Lb at="28.24s" x={1240} y={690} s={40} c={C.gold} wt={800}>5 → 1</Lb>
      <Lb at="28.24s" x={1240} y={870} s={30} c={C.text} wt={600}>XOR flips exactly the bits in the mask</Lb>
    </>
  );
};

// S3-4: pause. Three lines on 0xAA; a sequencer stepping through three registrations
export const F13: React.FC = () => {
  const S = useS();
  const CS = 96, G = 14, NG = 28, RX = 520, RY = 300;
  const W = rowW(8, CS, G, NG);
  const kx = (i: number) => cellL(RX, 8, CS, G, NG, i) + CS / 2;
  const b2 = S.ease('22.59s', 10), b3 = 1 - S.ease('28.11s', 10), b0 = S.ease('33.71s', 10);
  const reg = (i: number) => (i === 2 ? b2 : i === 3 ? b3 : i === 0 ? b0 : (0xAA >> i) & 1);
  const hex = S.on('36.75s') ? '0xA7' : S.on('30.11s') ? '0xA6' : S.on('24.51s') ? '0xAE' : '0xAA';
  const step = S.on('33.71s') ? 3 : S.on('28.11s') ? 2 : S.on('22.59s') ? 1 : 0;
  const lineHL = (k: number) => (step === k + 1 ? 1 : 0);
  const pulses: [number, string][] = [[7, '40.67s'], [6, '41.39s'], [5, '41.99s'], [4, '42.55s'], [1, '42.99s']];
  return (
    <>
      <H color={C.lilac} at="0.20s">Pause: three lines on 0xAA</H>
      <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={reg} o={S.lin('3.12s', 10)} hex={hex} hexS={44} hexC={step === 3 ? C.gold : C.lilac} lab={() => 1} labS={24}
        lit={(i) => { const p = pulses.find(q => q[0] === i); return p ? S.lin(p[1], 5) * (1 - S.lin(p[1], 10, 8)) : 0; }} />
      {pulses.map(([i, k]) => <div key={i} style={{position: 'absolute', left: kx(i) - CS / 2, top: RY + CS + 46, width: CS, height: 6, borderRadius: 3, background: C.green, opacity: S.lin(k, 6)}} />)}
      <Lb at="43.55s" x={RX} y={RY + CS + 64} w={W} s={34} c={C.green} wt={800} center>bits 7, 6, 5, 4 and 1: never moved</Lb>
      {/* the sequencer window */}
      <In at="15.92s" x={RX - 190} y={RY} w={140} h={CS} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid #c9ced6`, background: '#1b1f27', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(64, 800, C.gold, true)}}>{step}</div>
      </In>
      <Illus x={RX - 190} y={RY - 44} at="15.92s" t="illustration: a sequencer" />
      <CodeCard at="4.40s" x={RX} y={560} w={720} s={36} lines={[
        {t: 'register |= 0x04;', g: 'l', hl: lineHL(0)},
        {t: 'register &= ~0x08;', g: 'l', at: '7.60s', hl: lineHL(1)},
        {t: 'register ^= 0x01;', g: 'l', at: '11.20s', hl: lineHL(2)},
      ]} />
      <Lb at="4.40s" x={RX + 750} y={578} s={30} c={C.dim} wt={600}>set</Lb>
      <Lb at="7.60s" x={RX + 750} y={630} s={30} c={C.dim} wt={600}>clear</Lb>
      <Lb at="11.20s" x={RX + 750} y={682} s={30} c={C.dim} wt={600}>toggle</Lb>
      <Lb at="15.92s" x={RX} y={830} s={44} c={C.text} wt={700} out="s2">What does it hold at the end?</Lb>
      <Lb at="24.51s" x={RX} y={830} s={34} c={C.lilac} wt={700} mono>0xAA → 0xAE{S.on('30.11s') ? ' → 0xA6' : ''}{S.on('36.75s') ? ' → 0xA7' : ''}</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};
