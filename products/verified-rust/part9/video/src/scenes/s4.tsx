// Scenes for section 4: Arithmetic, bits and casts
import React from 'react';
import {C, M, FONT, MONO, H, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Z3, paintRust} from '../verus';
import {Illus} from '../fx';
import {Corner, Lb, Err, Cap, IntLine, Seg, Tick, Bead, BVSlot, CodeRow, lerp, clamp01} from '../motifs';

/** A type chip; open: an int with no bound (frame open at both ends). */
const TChip: React.FC<{t: string; c?: string; open?: boolean}> = ({t, c = C.blue, open}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: c, padding: '4px 16px', borderRadius: open ? 0 : 10, border: `3px solid ${c}`, borderLeftStyle: open ? 'dashed' : 'solid', borderRightStyle: open ? 'dashed' : 'solid', borderLeftColor: open ? 'transparent' : c, borderRightColor: open ? 'transparent' : c, background: rgba(c, 0.1), whiteSpace: 'nowrap'}}>{open ? `… ${t} …` : t}</span>
);
const Op: React.FC<{t: string}> = ({t}) => <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, margin: '0 14px'}}>{t}</span>;
const Row: React.FC<{y: number; at: string; a: string; op: string; b: string; r: string; rc?: string; open?: boolean; out?: string; ac?: string}> = ({y, at, a, op, b, r, rc = C.blue, open, out, ac = C.blue}) => (
  <In at={at} out={out} x={220} y={y} from="left">
    <div style={{display: 'flex', alignItems: 'center'}}>
      <TChip t={a} c={ac} /><Op t={op} /><TChip t={b} c={ac} /><span style={{fontFamily: FONT, fontSize: 34, color: C.dim, margin: '0 22px'}}>→</span><TChip t={r} c={rc} open={open} />
    </div>
  </In>
);

// ---------------------------------------------------------------- F11 What type comes out
export const F11: React.FC = () => {
  const S = useS();
  const push = S.on('17.2s') ? Math.sin(clamp01((S.f - S.at('17.2s')) / 18) * Math.PI) : 0;
  const m4 = S.on('s2') && !S.on('s3');
  const drop = S.ease('25.4s', 18), lift = S.ease('30.2s', 18);
  const LX0 = 260, LX1 = 1500, Y4 = 520, z = 880;
  // the 256-beat bar
  const BX0 = 300, BW = 1024, BY = 420;
  const count = S.on('35.6s') ? (S.f >= S.at('35.6s') + 6 ? 0 : 255) : S.on('34.8s') ? 255 : null;
  const beatX = count === 0 ? BX0 + BW + 40 : BX0 + (255 / 256) * BW;
  return (
    <>
      <H color={C.gold}>What type comes out</H>
      <Row y={240} at="1.3s" a="u8" op="+" b="u8" r="int" rc={C.violet} open out="s2" />
      <Row y={315} at="5.5s" a="nat" op="*" b="nat" r="nat" rc={C.violet} ac={C.violet} out="s2" />
      <Row y={390} at="7.6s" a="u8" op="/" b="u8" r="u8" out="s2" />
      <Row y={465} at="10.1s" a="u8" op="%" b="u8" r="u8" out="s2" />
      <Row y={560} at="12.1s" a="i8" op="/" b="i8" r="int" rc={C.violet} open out="s2" />
      <Lb x={220} y={210} s={24} c={C.dim} out="s2">in a spec</Lb>
      {S.on('17.2s') && !S.on('s2') ? (
        <>
          <div style={{position: 'absolute', left: 1080 - 30 * push, top: 560, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet, borderTop: `3px solid ${C.violet}`, borderBottom: `3px solid ${C.violet}`, padding: '4px 16px'}}>… int …</div>
          <div style={{position: 'absolute', left: 1300, top: 556, width: 90, height: 54, borderRadius: 8, border: `3px solid ${C.blue}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.blue, textAlign: 'center', lineHeight: '48px'}}>i8</div>
        </>
      ) : null}
      <CodeRow x={220} y={650} t="let d: i8 = x / y;" at="17.2s" out="s2" />
      <Err x={220} y={730} s={24} at="17.2s" d={10} out="s2" head="error[E0308]" msg="mismatched types" rows={[{t: 'expected `i8`, found `int`', k: 'plain'}]} />
      {/* marker 4 */}
      {m4 ? (
        <>
          <Lb x={260} y={250} s={38} mono at="s2"><span>{paintRust("(c as u32 - '0' as u32) as u32", 'm4')}</span></Lb>
          <div style={{position: 'absolute', left: 260 + 22.8, top: 306, width: 21 * 22.8, height: 8, borderRadius: 4, background: C.violet, opacity: S.lin('s2', 10, 10)}} />
          <div style={{position: 'absolute', left: 260 + 24 * 22.8, top: 306, width: 6 * 22.8, height: 8, borderRadius: 4, background: C.blue, opacity: S.lin('s2', 10, 16)}} />
          <Lb x={260} y={326} s={24} c={C.violet} at="s2" d={10}>inner subtraction: an int</Lb>
          <Lb x={260 + 24 * 22.8} y={326} s={24} c={C.blue} at="s2" d={16}>outer cast: u32</Lb>
          <Svg>
            <g opacity={S.lin('25.4s', 10)}>
              <IntLine x0={LX0} x1={LX1} y={Y4} />
              <Seg a={z} b={LX1} y={Y4 + 40} c={C.blue} />
              <text x={LX1 - 60} y={Y4 + 80} fill={C.blue} fontFamily={MONO} fontSize={24} fontWeight={700}>u32</text>
              <Tick x={z} y={Y4} t="0" />
              {S.on('25.4s') ? <Bead x={lerp(z - 200, z + 260, lift)} y={lift > 0 ? lerp(Y4, Y4 + 40, lift) : lerp(Y4 - 160, Y4, drop)} c={lift > 0.5 ? C.blue : C.violet} /> : null}
            </g>
          </Svg>
          <Lb x={z - 330} y={Y4 + 70} s={24} c={C.violet} at="25.4s" d={10} out="30.2s">could be negative</Lb>
          <Lb x={z + 120} y={Y4 + 110} s={24} c={C.blue} at="30.2s" d={10}>the outer cast promises a u32</Lb>
        </>
      ) : null}
      {/* wrapping: one bar of 256 beats */}
      {S.on('s3') ? (
        <>
          <Lb x={BX0} y={250} s={30} mono at="s3"><span>{paintRust('add  sub  mul', 'w')}</span><span style={{color: C.dim, fontFamily: FONT}}>   stay in their type and wrap</span></Lb>
          <Svg>
            <g opacity={S.lin('31.7s', 12)}>
              {Array.from({length: 64}, (_, i) => <line key={i} x1={BX0 + i * (BW / 64)} y1={BY - (i % 4 === 0 ? 26 : 14)} x2={BX0 + i * (BW / 64)} y2={BY + (i % 4 === 0 ? 26 : 14)} stroke={rgba(C.blue, 0.8)} strokeWidth={i % 4 === 0 ? 3 : 2} />)}
              <line x1={BX0} y1={BY} x2={BX0 + BW + 120} y2={BY} stroke={C.line} strokeWidth={3} />
              <line x1={BX0 + BW + 10} y1={BY - 50} x2={BX0 + BW + 10} y2={BY + 50} stroke={C.text} strokeWidth={6} />
              <line x1={BX0 + BW + 40} y1={BY - 26} x2={BX0 + BW + 40} y2={BY + 26} stroke={C.dim} strokeWidth={3} />
              <text x={BX0} y={BY + 62} fill={C.dim} fontFamily={MONO} fontSize={24}>0</text>
              <text x={BX0 + BW - 40} y={BY + 62} fill={C.dim} fontFamily={MONO} fontSize={24}>255</text>
              <text x={BX0 + BW + 60} y={BY + 62} fill={C.dim} fontFamily={FONT} fontSize={24}>next bar</text>
              {count !== null ? <Bead x={beatX} y={BY - 52} c={C.gold} t={String(count)} /> : null}
            </g>
          </Svg>
          <Illus x={BX0} y={BY + 84} t="u8 as one bar of 256 beats: illustration" at="31.7s" />
          <CodeRow x={BX0} y={610} t="add(3u8, 4u8) == 7u8" at="36.6s" markAt="36.6s" ok />
          <CodeRow x={BX0} y={690} t="add(255u8, 1u8) == 0u8" at="36.6s" d={8} markAt="37.2s" ok={S.on('38.4s')} note={S.on('38.4s') ? 'by (bit_vector)' : 'default solver'} />
          <Z3 x={1320} y={560} s={0.8} at="36.6s" busy={['36.6s', '37.2s']} />
          <BVSlot x={1320} y={790} lit={S.lin('38.0s', 10)} />
          <Lb x={1320} y={870} s={24} c={C.green} at="38.4s">5 verified, 1 errors (the default-solver one)</Lb>
        </>
      ) : null}
      <Corner blink={4} at="s2" />
    </>
  );
};

// ---------------------------------------------------------------- F12 Bits
const MK = 8, MW = 110, SX0 = 420, SY = 540;
const Actor: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg style={{position: 'absolute', left: x - 30, top: y - 110, overflow: 'visible', opacity: o}} width={60} height={110}>
    <circle cx={30} cy={18} r={15} fill="none" stroke={C.gold} strokeWidth={4} />
    <path d="M30,33 V72 M12,50 H48 M30,72 L16,106 M30,72 L44,106" stroke={C.gold} strokeWidth={4} fill="none" />
    <text x={30} y={24} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={18} fontWeight={700}>1</text>
  </svg>
);
export const F12: React.FC = () => {
  const S = useS();
  const beats = interpolate(S.f, [S.at('16.9s'), S.at('16.9s') + 90], [0, 8], CL);
  const pos = Math.floor(beats) + clamp01((beats % 1) * 2.5);
  const st = S.on('s1');
  const ex = S.on('s2');
  const hold = ex ? clamp01((S.f - S.at('s2')) / 12) : 0;
  const exPos = ex ? Math.min(0.4, hold * 0.4) : 0;
  const ap = ex ? exPos : Math.min(8, pos);
  const ax = SX0 + (MK - 1) * MW + MW / 2 - ap * MW;
  const wing = S.on('28.2s') ? Math.sin(clamp01((S.f - S.at('28.2s')) / 50) * Math.PI) : 0;
  const nM = MK + 8 * wing;
  const bits = ex ? '00000001' : '00000000'.split('').map((_, i) => (7 - i === Math.round(Math.min(8, pos)) ? '1' : '0')).join('');
  return (
    <>
      <H color={C.gold}>Bits</H>
      <CodeRow x={160} y={250} t="assert(x & 0 == 0);   // x: u8" at={0} markAt="9.0s" ok={S.on('12.5s')} note={S.on('12.5s') ? 'by (bit_vector)' : 'default solver'} />
      <Z3 x={1120} y={226} s={0.62} busy={['0.3s', '2.3s']} verdict={{at: '9.0s', kind: 'bad'}} />
      <BVSlot x={1300} y={250} lit={S.lin('10.2s', 10)} />
      {S.on('10.2s') ? <div style={{position: 'absolute', left: 1530, top: 256, opacity: S.lin('12.5s', 8)}}><span style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.green}}>✓</span></div> : null}
      <Lb x={1120} y={200} s={24} c={C.dim} at="2.3s" out="9.0s">goes quiet</Lb>
      {st ? (
        <>
          <div style={{position: 'absolute', left: SX0 - wing * 8 * MW, top: SY, width: nM * MW, height: 26, borderRadius: 6, background: ex && !S.on('s3') ? rgba(C.blue, 0.5) : '#6b5f45', border: `2px solid ${ex && !S.on('s3') ? C.blue : '#8a7d5f'}`, opacity: S.lin('s1', 10)}} />
          <Svg>
            {Array.from({length: Math.round(nM)}, (_, i) => <rect key={i} x={SX0 - wing * 8 * MW + i * MW + MW / 2 - 30} y={SY - 8} width={60} height={8} fill={C.text} opacity={0.8 * S.lin('s1', 10)} />)}
            <rect x={SX0 - 120} y={SY - 200} width={100} height={230} fill={rgba('#000', 0.5)} opacity={S.lin('s1', 10)} />
            <rect x={SX0 + MK * MW + 20} y={SY - 200} width={100} height={230} fill={rgba('#000', 0.5)} opacity={S.lin('s1', 10)} />
            {ex && !S.on('s3') ? <circle cx={SX0 - 70} cy={SY - 170} r={22} fill={C.red} opacity={hold} /> : null}
          </Svg>
          <Lb x={SX0 - 120} y={SY + 40} s={24} c={C.dim}>wings</Lb>
          {!S.on('s3') && ap < 7.6 ? <Actor x={ax} y={SY - 8} o={ap > 7 ? 1 - (ap - 7) / 0.6 : 1} /> : null}
          <Lb x={SX0} y={SY + 50} s={34} mono c={C.gold} out="s3">{bits.split('').map((b, i) => <span key={i} style={{display: 'inline-block', width: MW, textAlign: 'center'}}>{b}</span>)}</Lb>
          <CodeRow x={160} y={680} t="(1u8 << 8u8) == 0u8" at="20.2s" markAt="20.2s" ok note="by (bit_vector): no widening" out="s2" />
          <CodeRow x={160} y={680} t="x << 8u8      // running code, x: u8" at="s2" out="s3" d={20} />
          <Err x={900} y={680} s={24} at="s2" d={20} out="s3" msg="possible bit shift underflow/overflow" />
          <Illus x={SX0 + 560} y={SY + 100} t="eight marks: illustration" />
        </>
      ) : null}
      {S.on('s3') ? (
        <>
          <Lb x={420} y={640} s={34} mono at="28.2s"><span style={{color: C.dim}}>-1  </span><span style={{color: C.text}}>…1111 1111</span></Lb>
          <Lb x={420} y={690} s={34} mono at="28.2s" d={6}><span style={{color: C.dim}}> 5  </span><span style={{color: C.text}}>…0000 0101</span></Lb>
          <Lb x={420} y={750} s={34} mono at="28.2s" d={14}><span style={{color: C.gold}}> &amp;  …0000 0101   = 5</span></Lb>
          <CodeRow x={1060} y={700} t="(-1i8) & 5i8 == 5i8" at="28.2s" markAt="29.5s" ok note="by (bit_vector)" />
          <Lb x={1060} y={776} s={30} c={C.gold} w={800} at="30.5s">width-independent</Lb>
          <Cap at="31.3s" y={870} c={C.gold}>For bits, ask the bit-vector solver.</Cap>
        </>
      ) : null}
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F13 Casts
const LANES = ['to int', 'to nat', 'to char', 'to u8'];
const LY0 = 270, LSTEP = 130, GX = 660;
const FaceDown: React.FC<{x: number; y: number; t: string; back?: string; o?: number}> = ({x, y, t, back, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y - 40, width: 150, height: 80, borderRadius: 10, opacity: o, background: 'repeating-linear-gradient(45deg, #3a404d 0 10px, #2b303a 10px 20px)', border: `3px solid ${C.amber}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.amber, textAlign: 'center', lineHeight: '74px'}}>{back ?? t}</div>
);
export const F13: React.FC = () => {
  const S = useS();
  const travel = (k: string, d = 0) => S.ease(k, 24, d);
  const ly = (i: number) => LY0 + i * LSTEP;
  const cut = S.ease('22.4s', 10);
  const mute = S.on('35.0s') ? S.lin('35.0s', 10, 10) : 0;
  return (
    <>
      <H color={C.gold}>Casts</H>
      <Svg>
        {LANES.map((l, i) => (
          <g key={l}>
            <line x1={200} y1={ly(i)} x2={1000} y2={ly(i)} stroke={C.line} strokeWidth={50} strokeLinecap="round" opacity={0.5} />
          </g>
        ))}
        <rect x={GX - 30} y={LY0 - 60} width={60} height={3 * LSTEP + 120} rx={14} fill="#262a33" stroke={C.gold} strokeWidth={4} />
      </Svg>
      <Lb x={GX - 22} y={LY0 - 104} s={34} mono c={C.gold}>as</Lb>
      {LANES.map((l, i) => <Lb key={l} x={1020} y={ly(i) - 18} s={26} c={C.dim}>{l}</Lb>)}
      {/* lane 1: exact */}
      {S.on('5.3s') ? <Lb x={lerp(240, 820, travel('5.3s'))} y={ly(0) - 22} s={34} mono c={C.text}>-3</Lb> : null}
      <Lb x={1140} y={ly(0) - 18} s={26} c={C.green} at="5.3s" d={24}>always exact</Lb>
      {/* lane 2: negative to nat */}
      {S.on('s1') ? (travel('s1') < 0.55 ? <Lb x={lerp(240, 820, travel('s1'))} y={ly(1) - 22} s={34} mono c={C.text}>-1</Lb> : <FaceDown x={lerp(240, 820, travel('s1'))} y={ly(1)} t="nat" back={S.on('12.6s') ? '≥ 0  ?' : 'nat'} />) : null}
      <Lb x={1140} y={ly(1) - 18} s={26} c={C.amber} at="13.8s">some nat, unspecified</Lb>
      {/* lane 3: out-of-range char */}
      {S.on('s2') ? (travel('s2') < 0.55 ? <Lb x={lerp(200, 800, travel('s2'))} y={ly(2) - 22} s={30} mono c={C.text}>0xD800</Lb> : <FaceDown x={lerp(200, 800, travel('s2'))} y={ly(2)} t="char ?" />) : null}
      <Lb x={1140} y={ly(2) - 18} s={26} c={C.amber} at="s2" d={24}>unspecified too</Lb>
      {/* lane 4: truncation */}
      {S.on('s3') && !S.on('32.1s') ? (
        <>
          <div style={{position: 'absolute', left: 240, top: ly(3) - 24, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>
            <span style={{display: 'inline-block', transform: `translateY(${cut * 90}px) rotate(${cut * 40}deg)`, opacity: 1 - cut, color: C.red}}>1</span>
            <span> 0010 1100</span>
            {S.on('24.2s') ? <span style={{color: C.green}}>  = 44</span> : null}
          </div>
          {S.on('21.2s') ? <div style={{position: 'absolute', left: 272, top: ly(3) - 50 + (1 - S.ease('21.2s', 10)) * -40, width: 6, height: 100, background: C.text, opacity: 1 - S.lin('24.2s', 10)}} /> : null}
          <Lb x={240} y={ly(3) - 80} s={26} mono c={C.dim} at="s3" out="21.2s">300 in binary</Lb>
        </>
      ) : null}
      {S.on('32.1s') ? <Lb x={lerp(240, 820, travel('32.1s'))} y={ly(3) - 22} s={34} mono c={C.green}>200</Lb> : null}
      <Lb x={1140} y={ly(3) - 18} s={26} c={C.text} at="21.2s" out="32.1s">truncates: the low 8 bits</Lb>
      <Lb x={1140} y={ly(3) - 18} s={26} c={C.green} at="32.1s">inside the range: exact</Lb>
      <Illus x={200} y={ly(3) + 50} t="lanes, cards, blade: illustration" at="s1" />
      {/* the solver and the note */}
      {S.on('26.6s') ? (
        <>
          <CodeRow x={1000} y={ly(3) + 50} t="assert((300u16 as u8) == 44);" at="26.6s" markAt="26.6s" ok={false} />
          <div style={{position: 'absolute', left: 260, top: 868, width: 1560, opacity: (1 - 0.7 * mute) * S.lin('26.6s', 10), fontFamily: MONO, fontSize: 22, lineHeight: 1.4, color: C.dim, background: '#0b0c10', border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 14px', boxSizing: 'border-box'}}>
            <span style={{color: C.text, fontWeight: 700}}>note</span>: recommendation not met: value may be out of range of the target type<br />(use `#[verifier::truncate]` on the cast to silence this warning)
          </div>
          {S.on('35.0s') ? (
            <div style={{position: 'absolute', left: 1740, top: 820, width: 70, height: 36, borderRadius: 18, background: mute > 0.5 ? C.slate : C.line, border: `2px solid ${C.text}`}}>
              <div style={{position: 'absolute', left: lerp(4, 38, mute), top: 3, width: 26, height: 26, borderRadius: 13, background: C.text}} />
            </div>
          ) : null}
        </>
      ) : null}
      <Lb x={1000} y={ly(3) + 120} s={26} mono at="35.0s"><span style={{color: C.dim}}>{'#[verifier::truncate]'}</span><span style={{color: C.red, fontFamily: FONT, fontWeight: 800}}>   still ✗: it proves nothing</span></Lb>
      <Z3 x={1530} y={230} s={0.6} at="26.6s" verdict={{at: '26.9s', kind: S.on('29.8s') ? 'ok' : 'bad'}} />
      {S.on('26.6s') ? <BVSlot x={1530} y={420} lit={S.lin('29.8s', 10) * (1 - S.lin('32.1s', 10))} /> : null}
      <Corner />
    </>
  );
};
