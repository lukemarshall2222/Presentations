// Scenes for section 4: Spec arithmetic
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS, rnd} from '../kit';
import {CodeCard, Results, Mark, paintRust} from '../verus';
import {Ill, Lbl, IntLine, Ruler, mkScale, lerp, clamp01, LineGlow, lineTop, ColBox, Question} from '../motifs';
import {Ring} from '../kit';

const box = (c: string, extra: React.CSSProperties = {}): React.CSSProperties => ({borderRadius: 12, border: `2px solid ${c}`, background: rgba(c, 0.12), padding: '8px 16px', fontFamily: MONO, fontSize: 26, color: C.text, ...extra});

// ---------------------------------------------------------------- F15 Integers without limits
export const F15: React.FC = () => {
  const S = useS();
  const tilt = S.ease('6.2s', 26) * (1 - S.ease('s1', 22));
  const HY = 620, a = 2.4;
  const X = (v: number) => { const flat = 960 + v * a; const u = (v * a) / 260; const per = 960 + 860 * u / (1 + Math.abs(u)); return lerp(flat, per, tilt); };
  const lineP = S.ease('4.8s', 20);
  const nat = S.ease('9.1s', 24);
  const rul = (k: string) => S.ease('12.1s', 16, k === 'i8' ? 0 : k === 'u8' ? 6 : 12);
  const u8lit = S.on('17.7s') ? 1 : 0;
  const slideP = S.ease('22.1s', 22);
  const frame = S.ease('33.6s', 14);
  const ticks = tilt > 0.05 ? Array.from({length: 81}, (_, i) => (i - 40) * 16) : [-256, -192, -128, -64, 0, 64, 128, 192, 256, 320];
  return (
    <>
      <H color={C.violet}>Integers without limits</H>
      {S.on('4.8s') ? (
        <div style={{position: 'absolute', left: 0, top: 240, width: 1920, height: HY - 240, opacity: lineP * 0.9, background: `linear-gradient(180deg, ${rgba('#2a2550', 0.0)}, ${rgba('#3a2f6a', 0.55)} 70%, ${rgba('#d08a6a', 0.35)})`}} />
      ) : null}
      {S.on('4.8s') ? (
        <Svg>
          <line x1={960 - 960 * lineP} y1={HY} x2={960 + 960 * lineP} y2={HY} stroke={C.text} strokeWidth={4} />
          {ticks.map(v => { const x = X(v); if (x < 0 || x > 1920) return null; const near = Math.abs(v) <= 320; return (
            <g key={v} opacity={lineP}>
              <line x1={x} y1={HY - 10} x2={x} y2={HY + 10} stroke={C.text} strokeWidth={tilt > 0.05 ? 2 : 3} />
              {tilt < 0.05 && near ? <text x={x} y={HY + 40} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{v < 0 ? '−' + -v : v}</text> : null}
            </g>); })}
          {nat > 0 ? <rect x={X(0)} y={HY - 8} width={(1920 - X(0)) * nat} height={16} rx={8} fill={M.sp} /> : null}
          {(['u64', 'u8', 'i8'] as const).map((k, i) => {
            const p = rul(k); if (!S.on('12.1s')) return null;
            const [lo, hi, c] = k === 'i8' ? [-128, 127, C.blue] : k === 'u8' ? [0, 255, C.blue] : [0, 360, C.slate];
            const y = 580 - i * 50 - (1 - p) * 60;
            return <g key={k} opacity={p}><Ruler a={X(lo)} b={k === 'u64' ? 1900 : X(hi)} y={y} h={26} c={c} lit={k === 'u8' ? u8lit : 0} /><text x={X(lo) - 14} y={y + 9} fill={c} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="end">{k}</text></g>;
          })}
          {frame > 0 ? <g opacity={frame}><rect x={760} y={470} width={400} height={230} rx={8} fill="none" stroke={C.amber} strokeWidth={8} /><text x={960} y={460} fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={28} textAnchor="middle">64 bits</text></g> : null}
        </Svg>
      ) : null}
      <Lbl x={100} y={250} s={30} c={C.text} w={700} at="3.8s"><span style={{fontFamily: MONO, color: M.sp}}>int</span>: every integer, no limit</Lbl>
      <Lbl x={100} y={300} s={30} c={C.text} w={700} at="s1"><span style={{fontFamily: MONO, color: M.sp}}>nat</span>: the integers from zero up</Lbl>
      <Ill x={1640} y={250} at="4.8s" />
      <Lbl x={1600} y={500} s={24} c={C.dim} at="12.1s">u64 not to scale</Lbl>
      <Lbl x={X(255) + 14} y={470} s={26} c={C.blue} w={700} at="17.7s" out="s3">0 … 255</Lbl>
      {/* test_u8: the fact comes from the type */}
      <CodeCard at="s3" x={100} y={700} w={640} s={28} gut lines={[{t: 'fn test_u8(u: u8) {', m: 'e'}, {t: '    assert(0 <= u < 256);', m: 'p'}, {t: '}', m: 'e'}]} />
      {S.on('22.1s') && !S.on('33.6s', 10) ? <div style={{opacity: 1 - S.lin('33.6s', 10), position: 'absolute', left: lerp(100 + 31 + 11 * 16.8, X(0), slideP), top: lerp(lineTop(700, 28, 2), 418, slideP), width: lerp(220, X(256) - X(0), slideP), boxSizing: 'border-box', ...box(M.sp, {fontSize: 26, padding: '2px 8px', display: 'flex', justifyContent: 'space-between'})}}><span>0 &lt;=</span><span>u</span><span>&lt; 256</span></div> : null}
      <Mark at="22.1s" d={14} x={700} y={lineTop(700, 28, 2) - 6} s={44} />
      <Lbl x={X(260) + 10} y={420} s={24} c={M.sp} at="22.1s" d={14} out="33.6s">from the type</Lbl>
      <In at="30.4s" x={1500} y={HY + 60} w={200}><div style={box(M.sp, {fontSize: 24, padding: '2px 10px', display: 'inline-block'})}>len: nat</div></In>
      {/* s4: ghost only */}
      <CodeCard at="34.6s" x={900} y={720} w={560} s={28} gut lines={[{t: 'let i = u as int;', m: 'e'}]} marks={[{at: '37.0s', line: 1, a: 8, b: 16, wave: true}]} />
      <In at="37.0s" x={100} y={880} w={1720}>
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '10px 16px', fontFamily: MONO, fontSize: 24, color: C.text}}>
          <span style={{color: M.bad, fontWeight: 700}}>error</span>: The Verus types 'nat' and 'int' can only be used in ghost code (e.g., in a 'spec' or 'proof' function, …)
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F16 Two kinds of +
export const F16: React.FC = () => {
  const S = useS();
  const k = 1.1, BOT = 640;
  const pour1 = S.ease('8.0s', 10), pour2 = S.ease('8.5s', 16);
  const lvl = 200 * pour1 + 100 * pour2;
  const leftLvl = Math.min(lvl, 255);
  const spill = Math.max(0, lvl - 255);
  const red = S.on('15.1s');
  const rise = S.ease('18.2s', 40);
  const rLvl = 300 * rise;
  const widen = S.ease('21.6s', 16);
  const open = S.ease('24.6s', 18);
  const halvesO = 1 - S.lin('27.6s', 12);
  return (
    <>
      <H color={C.violet}>Two kinds of +</H>
      {halvesO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: halvesO}}>
          <Lbl x={100} y={240} s={28} c={M.ex} w={700} at="s1">ordinary code: <span style={{fontFamily: MONO}}>x + y</span> is a u8</Lbl>
          <Lbl x={1020} y={240} s={28} c={M.sp} w={700} at="s2">ghost code: <span style={{fontFamily: MONO}}>x + y</span> is an int</Lbl>
          <div style={{position: 'absolute', left: 960, top: 240, width: 2, height: 760, background: C.line}} />
          <Svg>
            {S.on('s1') ? <g opacity={S.lin('s1', 10)}>
              <path d={`M330,${BOT - 255 * k - 10} L330,${BOT} L590,${BOT} L590,${BOT - 255 * k - 10}`} fill="none" stroke={M.ex} strokeWidth={8} />
              <rect x={318} y={BOT - 255 * k - 16} width={284} height={10} fill={M.ex} />
              <rect x={336} y={BOT - leftLvl * k} width={248} height={leftLvl * k} fill={rgba(red ? M.bad : M.ex, 0.5)} />
              {spill > 0 ? <path d={`M590,${BOT - 255 * k - 12} q40,10 50,${40 + spill * 2} q4,60 -10,${120 + spill}`} fill="none" stroke={red ? M.bad : M.ex} strokeWidth={14} strokeLinecap="round" opacity={0.85} /> : null}
              <text x={300} y={BOT + 6} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">0</text>
              <text x={300} y={BOT - 255 * k + 6} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">255</text>
            </g> : null}
            {S.on('s2') ? <g opacity={S.lin('s2', 10)}>
              <defs><linearGradient id="fadeTop" x1="0" y1="1" x2="0" y2="0"><stop offset="0.6" stopColor={M.sp} stopOpacity={1} /><stop offset="1" stopColor={M.sp} stopOpacity={1 - open} /></linearGradient></defs>
              <line x1={1330 - 40 * widen} y1={BOT} x2={1330 - 40 * widen} y2={BOT - 400} stroke="url(#fadeTop)" strokeWidth={6} />
              <line x1={1590 + 40 * widen} y1={BOT} x2={1590 + 40 * widen} y2={BOT - 400} stroke="url(#fadeTop)" strokeWidth={6} />
              <line x1={1330 - 40 * widen} y1={BOT} x2={1590 + 40 * widen} y2={BOT} stroke={M.sp} strokeWidth={6} />
              <rect x={1336 - 40 * widen} y={BOT - rLvl * k} width={248 + 80 * widen} height={rLvl * k} fill={rgba(M.sp, 0.45)} />
              <text x={1270} y={BOT + 6} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">0</text>
              <text x={1270} y={BOT - 255 * k + 6} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">255</text>
              {rise > 0.9 ? <text x={1270} y={BOT - 300 * k + 6} fill={M.sp} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="end">300</text> : null}
            </g> : null}
          </Svg>
          <Lbl x={640} y={BOT - 255 * k - 60} s={24} c={C.dim} at="8.0s">200 + 100 (for example)</Lbl>
          <Lbl x={1640} y={300} s={24} c={M.sp} at="24.6s">no upper end</Lbl>
          <Ill x={100} y={290} at="s1" />
          <CodeCard at="s1" x={100} y={680} w={820} s={24} gut lines={[{t: 'fn test_sum(x: u8, y: u8) {', m: 'e'}, {t: '    let sum1: u8 = x + y;', m: 'e'}, {t: '}', m: 'e'}]} marks={[{at: '15.1s', line: 2, a: 19, b: 24, wave: true}]} />
          <Lbl x={100} y={820} s={26} c={M.bad} mono at="15.1s">possible arithmetic underflow/overflow</Lbl>
          <CodeCard at="s2" x={1000} y={680} w={820} s={24} gut lines={[{t: 'fn test_sum2(x: u8, y: u8) {', m: 'e'}, {t: '    assert({', m: 'p'}, {t: '        let sum2: int = x + y;', m: 'p'}, {t: '        0 <= sum2 < 511', m: 'p'}, {t: '    });', m: 'p'}, {t: '}', m: 'e'}]} />
        </div>
      ) : null}
      <Lbl x={960} y={360} s={56} c={M.sp} w={800} center width={1920} at="28.2s">In specs, arithmetic is mathematics.</Lbl>
      <In at="29.9s" x={560} y={520} w={800} from="pop">
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 48, color: C.text}}>
          {paintRust('ensures x8 == ', 'e')}<span style={{color: M.sp, fontWeight: 700, textShadow: S.on('29.9s', 10) ? `0 0 18px ${M.sp}` : undefined}}>8 * x1</span>
          {S.on('34.7s') ? <span style={{...box(M.sp, {fontSize: 30, padding: '2px 10px', marginLeft: 16}), opacity: S.lin('34.7s', 6)}}>: int</span> : null}
        </div>
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 28, color: C.dim, marginTop: 16}}>octuple's ensures can't overflow</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F17 Your turn: a requires about overflow
export const F17: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const rev = S.on('25.3s');
  const sq = S.ease('28.6s', 18);
  const cut = S.ease('31.6s', 20);
  const fade = S.lin('36.5s', 10);
  const QX = 1140, QY = 300, QS = 600;
  const tag = (line: number, t: string, c: string, x: number) => <div style={{position: 'absolute', left: x, top: lineTop(Y, s, line) + 3, ...box(c, {fontSize: 26, padding: '0 10px'}), opacity: S.lin('13.7s', 8)}}>{t}</div>;
  return (
    <>
      <H color={C.amber}>Your turn: a requires about overflow</H>
      <CodeCard x={X} y={Y} w={820} s={s} gut lines={[
        {t: 'fn test_sum3(x: u8, y: u8)', m: 'e'}, {t: '    requires', m: 's'}, {t: '        x + y < 256,', m: 's'},
        {t: '{', m: 'e'}, {t: '    let sum1: u8 = x + y;', m: 'e'}, {t: '}', m: 'e'},
      ]} />
      <ColBox x={X} y={Y} s={s} line={3} a={8} b={13} at="1.7s" gut c={rev ? M.sp : C.amber} />
      <ColBox x={X} y={Y} s={s} line={5} a={19} b={24} at="7.1s" gut c={rev ? M.ex : C.amber} />
      {S.on('13.7s') ? tag(3, rev ? ': int' : ': ?', rev ? M.sp : C.slate, X + 520) : null}
      {S.on('13.7s') ? tag(5, rev ? ': u8' : ': ?', rev ? M.ex : C.slate, X + 600) : null}
      <Mark at="20.6s" x={X + 740} y={lineTop(Y, s, 1) - 4} s={48} />
      <In at="20.6s" x={X} y={Y + 330} w={820}><Results v={1} e={0} s={28} /></In>
      <Lbl x={X} y={Y + 390} s={28} c={M.sp} width={820} at="24.0s">ghost code: an int, can't overflow</Lbl>
      <Question at="14.6s" out="20.6s">The x + y in requires adds two u8s too. Does this verify?</Question>
      <Ring x={1760} y={160} />
      {/* the square of u8 pairs (illustration) */}
      {S.on('28.6s') ? (
        <Svg style={{opacity: sq}}>
          <rect x={QX} y={QY} width={QS} height={QS} fill="none" stroke={C.dim} strokeWidth={3} />
          {cut > 0 ? <polygon points={`${QX},${QY + QS} ${QX + QS},${QY + QS} ${QX},${QY}`} fill={rgba(M.ok, 0.35 * cut)} /> : null}
          {cut > 0 ? <polygon points={`${QX},${QY} ${QX + QS},${QY} ${QX + QS},${QY + QS}`} fill={rgba(M.bad, 0.35 * cut * (1 - fade))} /> : null}
          {cut > 0 ? <line x1={QX} y1={QY} x2={QX + QS * cut} y2={QY + QS * cut} stroke={C.text} strokeWidth={4} /> : null}
          <text x={QX + QS / 2} y={QY + QS + 44} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">x: 0 … 255</text>
          <text x={QX - 20} y={QY + QS / 2} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">y</text>
          <text x={QX - 20} y={QY + QS / 2 + 30} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">0 … 255</text>
        </Svg>
      ) : null}
      <Lbl x={QX + 30} y={QY + QS - 70} s={26} c={M.ok} w={700} at="31.6s">requires holds</Lbl>
      <Lbl x={QX + QS - 260} y={QY + 30} s={26} c={M.bad} w={700} at="31.6s" out="36.5s">u8 sum would overflow</Lbl>
      <Lbl x={QX + QS - 300} y={QY + 30} s={26} c={C.dim} w={700} at="36.5s">excluded by the contract</Lbl>
      <Lbl x={QX + QS / 2 - 40} y={QY + QS / 2 - 50} s={24} c={C.text} w={700} at="31.6s">x + y = 256</Lbl>
      <Ill x={QX} y={QY - 40} at="28.6s" />
    </>
  );
};

// ---------------------------------------------------------------- F18 Casts and division
export const F18: React.FC = () => {
  const S = useS();
  const sx = mkScale(160, 840, 0, 300);
  const drop = S.ease('2.9s', 12);
  const smear = S.ease('3.7s', 16);
  const v257x = lerp(sx(257) + 20, sx(200), drop);
  const tagP = S.ease('22.6s', 24);
  const sx3 = mkScale(200, 800, -5, 0);
  return (
    <>
      <H color={C.violet}>Casts and division</H>
      {/* the cast */}
      {S.on('s1') ? (
        <Svg style={{opacity: S.lin('s1', 10)}}>
          <IntLine x={160} y={380} w={840} min={0} max={300} ticks={[0, 255]} arrows={false} />
          <Ruler a={sx(0)} b={sx(255)} y={380} h={30} c={C.blue} label="u8" />
          {smear > 0 ? Array.from({length: 60}, (_, i) => <rect key={i} x={sx(i * 4.25)} y={366} width={sx(4.25) - sx(0) - 1} height={28} fill={M.sp} opacity={smear * (0.25 + 0.5 * rnd('s' + i + Math.floor(S.f / 3)))} />) : null}
          {smear < 1 ? <g opacity={1 - smear}><circle cx={v257x} cy={380 - 40 * (1 - drop)} r={14} fill={C.amber} /><text x={v257x} y={340 - 40 * (1 - drop)} fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">257</text></g> : null}
        </Svg>
      ) : null}
      <Lbl x={160} y={440} s={26} c={M.sp} at="3.7s">some value of the target type: Verus won't say which</Lbl>
      <CodeCard at="s1" x={1080} y={250} w={740} s={26} gut lines={[{t: 'let v: u16 = 257;', m: 'e'}, {t: 'let u: u8 = v as u8;', m: 'e'}, {t: 'assert(u == v); // fails', m: 'p'}]} />
      <Mark at="12.6s" x={1760} y={lineTop(250, 26, 3) - 6} s={44} kind="bad" />
      <In at="12.6s" x={1080} y={430} w={740}>
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '10px 16px', fontFamily: MONO, fontSize: 22, lineHeight: 1.4}}>
          {S.on('13.7s') ? <div style={{color: C.dim, opacity: S.lin('13.7s', 8)}}>note: recommendation not met: value may be out of range of the target type (…)</div> : null}
          <div style={{color: C.text}}><span style={{color: M.bad, fontWeight: 700}}>error</span>: assertion failed</div>
        </div>
      </In>
      {/* division by zero */}
      <CodeCard at="s2" x={100} y={600} w={560} s={26} gut lines={[{t: 'let y = x / 0;', m: 'e'}]} />
      <Mark at="18.1s" x={590} y={606} s={44} kind="bad" />
      <Lbl x={100} y={680} s={24} c={M.bad} mono at="18.1s">possible division by zero</Lbl>
      {S.on('19.8s') ? (
        <Svg style={{opacity: S.lin('19.8s', 10)}}>
          <IntLine x={800} y={680} w={1000} min={0} max={1} arrows />
          <text x={800} y={630} fill={M.sp} fontFamily={FONT} fontWeight={700} fontSize={26}>ghost code: some integer nobody can name</text>
        </Svg>
      ) : null}
      {S.on('22.6s') ? <div style={{position: 'absolute', left: lerp(1600, 1220, tagP), top: lerp(560, 652, tagP), ...box(M.sp, {fontSize: 26, padding: '2px 12px'}), transform: `rotate(${lerp(-12, 4, tagP)}deg)`}}>x / 0</div> : null}
      {/* rounding */}
      {S.on('s3') ? (
        <Svg style={{opacity: S.lin('s3', 10)}}>
          <IntLine x={200} y={880} w={800} min={-5} max={0} ticks={[-5, -4, -3, -2, -1, 0]} arrows={false} />
          <line x1={sx3(-3.5)} y1={850} x2={sx3(-3.5)} y2={910} stroke={C.amber} strokeWidth={4} strokeDasharray="5 5" />
          <text x={sx3(-3.5)} y={836} fill={C.amber} fontFamily={MONO} fontSize={24} textAnchor="middle">−3.5</text>
          <Arrow at="28.8s" x1={sx3(-3.5)} y1={870} x2={sx3(-4) + 6} y2={870} color={M.sp} w={6} bend={-26} />
          <Arrow at="33.2s" x1={sx3(-3.5)} y1={870} x2={sx3(-3) - 6} y2={870} color={M.ex} w={6} bend={26} />
        </Svg>
      ) : null}
      <Lbl x={200} y={760} s={26} c={C.text} w={700} at="s3">−7 / 2</Lbl>
      <Ill x={330} y={762} at="s3" />
      <In at="28.8s" x={1080} y={800} w={760}><div style={box(M.sp, {display: 'inline-block'})}>ghost: −4, remainder 1</div></In>
      <In at="33.2s" x={1080} y={880} w={760}><div style={box(M.ex, {display: 'inline-block'})}>Rust: −3, remainder −1</div></In>
    </>
  );
};

// ---------------------------------------------------------------- F19 Spec operators
const Q: React.FC<{x: number; y: number; at: string; title: string; children?: React.ReactNode}> = ({x, y, at, title, children}) => (
  <In at={at} x={x} y={y} w={840} h={360}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6)}} />
    <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 24, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: C.dim}}>{title}</div>
    {children}
  </In>
);
export const F19: React.FC = () => {
  const S = useS();
  const zip = S.ease('6.7s', 20);
  const cw = 32 * 0.6;
  const seg = (t: string, gone: boolean, k: string) => <span key={k} style={{display: 'inline-block', overflow: 'hidden', whiteSpace: 'pre', verticalAlign: 'top', maxWidth: gone ? t.length * cw * (1 - zip) : t.length * cw, opacity: gone ? 1 - zip : 1}}>{paintRust(t, k)}</span>;
  const under = (k: number, a: number, b: number) => S.on('13.8s', k * 8) ? <div key={k} style={{position: 'absolute', left: 24 + a * cw, top: 150 + k * 12, width: (b - a) * cw * S.ease('13.8s', 8, k * 8), height: 5, borderRadius: 3, background: [C.amber, M.pf, M.sp][k]}} /> : null;
  const brk = S.ease('31.2s', 16);
  const flash = S.on('33.6s') && !S.on('33.6s', 24) ? 1 : 0;
  const rows = [['a ==> b', '(a ==> b)'], ['c', 'c'], ['d <==> e && f', '(d <==> (e && f))']];
  const seat = S.ease('37.2s', 16);
  const two = S.on('27.4s');
  const truth = [['true', 'true', 'true'], ['true', 'false', 'false'], ['false', 'true', 'true'], ['false', 'false', 'true']];
  return (
    <>
      <H color={C.violet}>Spec operators</H>
      <Q x={100} y={240} at="s1" title="chained comparisons">
        <div style={{position: 'absolute', left: 24, top: 90, fontFamily: MONO, fontSize: 32, color: C.text, whiteSpace: 'pre'}}>
          {seg('0 <= i', false, 'a')}{seg(' && i', true, 'b')}{seg(' <= j', false, 'c')}{seg(' && j', true, 'd')}{seg(' < len', false, 'e')}
        </div>
        {zip > 0.99 ? [under(0, 0, 6), under(1, 5, 11), under(2, 10, 17)] : null}
        <Lbl x={24} y={230} s={26} c={C.dim} at="13.0s">means all three, joined by and</Lbl>
      </Q>
      <Q x={980} y={240} at="s2" title="implies">
        <div style={{position: 'absolute', left: 24, top: 70, fontFamily: MONO, fontSize: 40, color: C.text}}>a <span style={{color: M.pf, fontWeight: 700, opacity: S.lin('21.8s', 8)}}>{two ? '<==>' : '==>'}</span> b</div>
        <div style={{position: 'absolute', left: 340, top: 64, fontFamily: MONO, fontSize: 24}}>
          <div style={{display: 'flex', color: C.dim}}><span style={{width: 100}}>a</span><span style={{width: 100}}>b</span><span>a ==&gt; b</span></div>
          {truth.map((r, i) => <div key={i} style={{display: 'flex', color: C.text, background: i === 1 && S.on('23.2s') ? rgba(M.bad, 0.3) : undefined, borderRadius: 6, marginTop: 4}}><span style={{width: 100}}>{r[0]}</span><span style={{width: 100}}>{r[1]}</span><span style={{color: r[2] === 'false' ? M.bad : M.ok}}>{r[2]}</span></div>)}
        </div>
        <Lbl x={24} y={150} s={26} c={C.dim} width={300} at="21.0s">if a, then b</Lbl>
        <Lbl x={24} y={270} s={26} c={M.pf} width={300} at="27.4s">&lt;==&gt;: both ways</Lbl>
      </Q>
      <Q x={100} y={630} at="s3" title="triple-and">
        <div style={{position: 'absolute', left: 24, top: 70, fontFamily: MONO, fontSize: 28, color: C.text, opacity: 1 - brk, whiteSpace: 'pre'}}>{paintRust('(a ==> b) && c && (d <==> (e && f))', 'o')}</div>
        {brk > 0 ? rows.map(([t, b], i) => (
          <div key={i} style={{position: 'absolute', left: 24, top: lerp(70, 120 + i * 50, brk), opacity: brk, fontFamily: MONO, fontSize: 28, color: C.text, whiteSpace: 'pre'}}>
            {paintRust('&&& ', 'p' + i)}{flash ? <span style={{color: C.amber, fontWeight: 700}}>{b}</span> : paintRust(t, 'r' + i)}
          </div>
        )) : null}
      </Q>
      <Q x={980} y={630} at="s4" title="matches">
        <div style={{position: 'absolute', left: 24, top: 70, fontFamily: MONO, fontSize: 24, color: C.text, whiteSpace: 'pre'}}>
          {paintRust('x matches Some(x) ==> r matches Some(r) && ', 'm')}
          <span style={{background: S.on('41.6s') ? rgba(C.amber, 0.35) : undefined, borderRadius: 4}}>{paintRust('r <= x', 'n')}</span>
        </div>
        <div style={{position: 'absolute', left: 24, top: 150, width: 260, height: 90, borderRadius: 16, border: `3px dashed ${M.sp}`, fontFamily: MONO, fontSize: 30, color: M.sp, display: 'flex', alignItems: 'center', paddingLeft: 20, boxSizing: 'border-box'}}>Some(_)</div>
        {S.on('37.2s') ? <div style={{position: 'absolute', left: lerp(520, 120, seat), top: lerp(250, 170, seat), ...box(C.amber, {fontSize: 30, padding: '2px 12px'})}}>{seat > 0.95 ? '7' : 'Some(7)'}</div> : null}
        <Lbl x={320} y={180} s={24} c={C.dim} at="37.2s">Some(7): for example</Lbl>
      </Q>
    </>
  );
};

// ---------------------------------------------------------------- F20 Two kinds of ==
export const F20: React.FC = () => {
  const S = useS();
  const lid = S.ease('5.5s', 16);
  const swap = S.ease('28.4s', 16);
  const spark = S.on('13.4s') && !S.on('13.4s', 20) ? S.lin('13.4s', 20) : 0;
  return (
    <>
      <H color={C.violet}>Two kinds of ==</H>
      <CodeCard x={100} y={250} w={820} s={24} gut lines={[
        {t: 'fn equal2<A: Eq>(x: A, y: A) {', m: 'e'},
        {t: '    let eq1 = x == y; // means x.eq(y)', m: 'e'},
        {t: '    let eq2 = y == x; // means y.eq(x)', m: 'e'},
        {t: '    assert(eq1 ==> eq2); // assertion failed', m: 'p'},
        {t: '}', m: 'e'},
      ]} />
      <Mark at="21.1s" x={850} y={lineTop(250, 24, 4) - 8} s={44} kind="bad" />
      {/* the lid */}
      <In at="s1" x={100} y={500} w={820}>
        <div style={{position: 'relative', height: 260, fontFamily: MONO, fontSize: 44, color: C.text}}>
          <span style={{position: 'absolute', left: 20, top: 10}}>x</span>
          <span style={{position: 'absolute', left: 80, top: 10, color: M.ex, fontWeight: 700, transformOrigin: '0% 100%', transform: `rotate(${-70 * lid}deg)`, display: 'inline-block'}}>==</span>
          <span style={{position: 'absolute', left: 180, top: 10}}>y</span>
          {lid > 0 ? <span style={{position: 'absolute', left: 60, top: 10 + 80 * lid, opacity: lid, color: M.ex}}>x.eq(y)</span> : null}
          {S.on('11.0s') ? <div style={{position: 'absolute', left: 300, top: 70, width: 160, height: 90, borderRadius: 10, background: '#000', border: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 24, color: C.dim, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('11.0s', 8)}}>eq body?</div> : null}
          {spark > 0 ? <div style={{position: 'absolute', left: 460 + 80 * spark, top: 60 - 60 * spark, width: 16, height: 16, borderRadius: 8, background: C.amber, boxShadow: `0 0 16px ${C.amber}`, opacity: 1 - spark}} /> : null}
          {S.on('14.7s') ? <div style={{position: 'absolute', left: 500, top: 70, fontSize: 26, lineHeight: 1.6, opacity: S.lin('14.7s', 8)}}>
            <div>x.eq(y) → <span style={{color: M.ok}}>true</span></div>
            <div>y.eq(x) → <span style={{color: M.bad}}>false</span></div>
          </div> : null}
        </div>
      </In>
      <Lbl x={600} y={680} s={24} c={C.dim} at="14.7s">for example</Lbl>
      <Lbl x={120} y={770} s={26} c={C.dim} at="11.0s" width={760}>eq is whatever someone wrote</Lbl>
      {/* ghost == */}
      <Lbl x={1000} y={250} s={28} c={M.sp} w={700} at="s2">in ghost code: mathematical equality</Lbl>
      <In at="s2" x={1000} y={320} w={820}>
        <div style={{position: 'relative', height: 120, fontFamily: MONO, fontSize: 56, color: C.text}}>
          <span style={{position: 'absolute', left: lerp(80, 360, swap), top: 10}}>x</span>
          <span style={{position: 'absolute', left: 200, top: 10, color: M.sp, fontWeight: 700}}>==</span>
          <span style={{position: 'absolute', left: lerp(360, 80, swap), top: 10}}>y</span>
          {S.on('28.4s', 16) ? <div style={{position: 'absolute', left: 480, top: 20}}><Mark at={S.at('28.4s', 16)} x={0} y={0} s={56} label="no change" /></div> : null}
        </div>
      </In>
      <In at="29.4s" x={1000} y={460} w={820}><div style={{fontFamily: MONO, fontSize: 36, color: C.text}}>{paintRust('x == y, y == z ⇒ x == z', 't')}</div></In>
      <Lbl x={1000} y={530} s={26} c={C.dim} at="27.4s">same value · symmetric · transitive</Lbl>
      {/* what gets compared */}
      {S.on('s3') ? (
        <>
          <In at="31.7s" x={1000} y={620} w={260}><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>integers: by value</div><div style={{fontFamily: MONO, fontSize: 36, color: C.text, marginTop: 10}}>7 == 7</div></In>
          <In at="33.8s" x={1290} y={620} w={260}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>structs: field by field</div>
            {['a', 'b'].map((f, i) => <div key={f} style={{display: 'flex', gap: 10, marginTop: 8, fontFamily: MONO, fontSize: 24, color: C.text}}><span style={box(M.sp, {fontSize: 24, padding: '0 8px'})}>{f}: 1</span><span style={{color: M.sp}}>=</span><span style={box(M.sp, {fontSize: 24, padding: '0 8px'})}>{f}: 1</span></div>)}
          </In>
          <In at="37.3s" x={1580} y={620} w={260}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>references: targets</div>
            <svg width={260} height={130}>
              <circle cx={30} cy={40} r={8} fill={C.text} /><circle cx={30} cy={100} r={8} fill={C.text} />
              <path d="M38,40 L150,60" stroke={M.sp} strokeWidth={3} /><path d="M38,100 L150,90" stroke={M.sp} strokeWidth={3} />
              <rect x={150} y={50} width={60} height={50} rx={8} fill={rgba(M.sp, 0.25)} stroke={M.sp} strokeWidth={3} />
              <text x={180} y={84} fill={C.text} fontFamily={MONO} fontSize={24} textAnchor="middle">5</text>
            </svg>
          </In>
          <Ill x={1000} y={830} at="s3" />
        </>
      ) : null}
    </>
  );
};
