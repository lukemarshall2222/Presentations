// Clippy: close enough for the compiler (pause), then what Clippy sees.
import React from 'react';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, H, Ring, Svg, useS, rgba, interpolate, CL} from '../kit';
import {CompilerMessage, TerminalCard, msgGeom, ADV, LH} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab, Question, useAfterGap} from '../motifs';
import {Code, codeX, codeY, mono, lerp, cl01, smooth} from '../world';
import {CLIPPY_SRC, CLIPPY_OK_SRC, CLIPPY_ERR, AREA_1, AREA_2, COMPILING_PI, CHECKING_PI, FIN_TRIM} from '../code';

const CX = 90, CY = 205, CS = 25.5;     // the program card, the same in both scenes
const LIT = {line: 1, col: 12, len: 6}; // 3.1415
const litX = (cx = CX, s = CS) => codeX(cx, s, [], LIT.line, LIT.col);
const litY = (cy = CY, s = CS) => codeY(cy, s, LIT.line, 'src/main.rs');

/** A prompt row drawn inside a terminal: a green $ and a command. */
const Prompt: React.FC<{s: number; row: number; cmd: string; o?: number}> = ({s, row, cmd, o = 1}) => (
  <div style={{position: 'absolute', left: 32, top: 46 + 22 + row * s * LH, height: s * LH, lineHeight: `${s * LH}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: R.termText, opacity: o}}>
    <span style={{color: C.green}}>$ </span>{cmd}
  </div>
);

/** The circle of radius 8 on a unit grid, drawn to scale. */
const Circle: React.FC<{cx: number; cy: number; u: number; n?: number; draw?: number; rad?: number; fill?: number; edge?: number; num?: React.ReactNode; numS?: number; o?: number}> = ({cx, cy, u, n = 10, draw = 1, rad = 1, fill = 0, edge = 0, num, numS = 52, o = 1}) => {
  const r = 8 * u, G = n * u;
  const circ = 2 * Math.PI * r;
  const lines: React.ReactNode[] = [];
  for (let k = -n; k <= n; k++) {
    const a = k === 0 ? 0.32 : k % 4 === 0 ? 0.16 : 0.08;
    const g = cl01(draw * 2.2 - (k + n) / (2 * n));
    lines.push(<line key={'v' + k} x1={cx + k * u} y1={cy - G} x2={cx + k * u} y2={cy - G + 2 * G * g} stroke={rgba(C.slate, a * 2)} strokeWidth={k === 0 ? 2 : 1} />);
    lines.push(<line key={'h' + k} x1={cx - G} y1={cy + k * u} x2={cx - G + 2 * G * g} y2={cy + k * u} stroke={rgba(C.slate, a * 2)} strokeWidth={k === 0 ? 2 : 1} />);
  }
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Svg>
        <defs>
          <radialGradient id="areaFill"><stop offset="0" stopColor={rgba(C.gold, 0.5)} /><stop offset="1" stopColor={rgba(C.gold, 0.32)} /></radialGradient>
        </defs>
        {lines}
        {fill > 0 ? <circle cx={cx} cy={cy} r={r * fill} fill="url(#areaFill)" /> : null}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={fill > 0.98 ? C.gold : C.teal} strokeWidth={4} strokeDasharray={`${circ * cl01(draw * 1.6 - 0.4)} ${circ}`} transform={`rotate(-90 ${cx} ${cy})`} />
        {edge > 0 ? <circle cx={cx} cy={cy} r={r + 1.5} fill="none" stroke="#fff3c4" strokeWidth={1.5} opacity={edge} /> : null}
        {rad > 0 ? <>
          <line x1={cx} y1={cy} x2={cx + r * rad} y2={cy} stroke={C.text} strokeWidth={3} />
          <circle cx={cx} cy={cy} r={5} fill={C.text} />
        </> : null}
      </Svg>
      {rad > 0 ? <Lab x={cx + r / 2 - 60} y={cy - 46} w={120} center s={Math.max(22, u * 0.9)} c={C.text} o={cl01(rad * 2 - 1)} mono>r = 8</Lab> : null}
      {num ? <div style={{position: 'absolute', left: cx - r, width: 2 * r, top: cy + 14, textAlign: 'center', fontFamily: mono, fontSize: numS, fontWeight: 700, color: '#fff3c4', textShadow: '0 2px 10px rgba(0,0,0,0.6)'}}>{num}</div> : null}
    </div>
  );
};

/** The Clippy intro: the compiler's question, then Clippy's collection of lints. */
const LintFan: React.FC<{x: number; y: number; open: number}> = ({x, y, open}) => (
  <>
    {Array.from({length: 7}, (_, i) => {
      const a = (i - 3) * 13 * open;
      return (
        <div key={i} style={{position: 'absolute', left: x - 60, top: y - 170, width: 120, height: 160, transformOrigin: '50% 150%', transform: `rotate(${a}deg)`, borderRadius: 12, background: '#232a36', border: `2px solid ${rgba(C.amber, 0.7)}`, boxShadow: '0 6px 16px rgba(0,0,0,0.45)'}}>
          {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 16, top: 52 + k * 20, width: [80, 60, 74, 50][k], height: 6, borderRadius: 3, background: rgba(C.slate, 0.5)}} />)}
          <svg style={{position: 'absolute', left: 14, top: 12}} width={32} height={32}><circle cx={13} cy={13} r={9} fill="none" stroke={C.amber} strokeWidth={3} /><line x1={20} y1={20} x2={29} y2={29} stroke={C.amber} strokeWidth={4} strokeLinecap="round" /></svg>
          <div style={{position: 'absolute', right: 14, top: 14, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.amber}}>lint</div>
        </div>
      );
    })}
  </>
);

// ------------------------------------------------------------------ S0301 Close enough for the compiler?
export const S0301: React.FC = () => {
  const S = useS();
  const intro = 1 - S.lin('circle', 12);
  const gate = (d: number) => S.sp('lints', d);
  const fan = S.sp('coll', 0, {damping: 14});
  const ccx = 1440, ccy = 560, u = 30;
  const draw = S.lin('circle', 40, 6);
  const rad = S.ease('circle', 16, 40);
  const after = useAfterGap();
  const fill = smooth(S.lin('area', 26, 6));
  const card = S.sp('circle', 0);
  return (<>
    <H at="lints">Clippy</H>
    {intro > 0 ? <div style={{position: 'absolute', inset: 0, opacity: intro}}>
      <div style={{position: 'absolute', left: 140, top: 300, width: 620, height: 460, borderRadius: 22, background: '#1a1f29', border: `2px solid ${rgba(C.blue, 0.5)}`, opacity: cl01(gate(0) * 1.5), transform: `translateY(${(1 - gate(0)) * 30}px)`}}>
        <Lab x={40} y={36} s={40} c={C.blue}>the compiler</Lab>
        <Lab x={40} y={104} s={32} c={C.text} wt={600}>is it valid Rust?</Lab>
        <div style={{position: 'absolute', left: 250, top: 200, fontFamily: FONT, fontSize: 150, fontWeight: 900, color: C.green, transform: `scale(${S.sp('lints', 40)})`, lineHeight: 1}}>✓</div>
      </div>
      <div style={{position: 'absolute', left: 900, top: 300, width: 880, height: 460, borderRadius: 22, background: '#1a1f29', border: `2px solid ${rgba(C.amber, 0.55)}`, opacity: cl01(S.sp('lints', 100) * 1.5), transform: `translateY(${(1 - S.sp('lints', 100)) * 30}px)`}}>
        <Lab x={40} y={36} s={40} c={C.amber}>Clippy</Lab>
        {S.on('coll') ? <LintFan x={440} y={330} open={fan} /> : null}
        <Lab x={300} y={44} s={28} c={C.text} wt={600} o={S.ease('coll', 14, 8)}>a collection of lints</Lab>
        <Lab x={40} y={360} s={28} c={C.text} wt={600} o={S.ease('mist', 12, 22)}>common mistakes</Lab>
        <Lab x={500} y={360} s={28} c={C.text} wt={600} o={S.ease('mist', 12, 118)}>code that could be better</Lab>
      </div>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        <path d={`M770,530 L${lerp(770, 880, S.ease('lints', 14, 110))},530`} stroke={C.text} strokeWidth={5} />
        {S.on('lints', 120) ? <path d="M866,516 L884,530 L866,544" fill="none" stroke={C.text} strokeWidth={5} strokeLinejoin="round" /> : null}
      </svg>
      <Lab x={900} y={790} s={28} c={C.green} o={S.ease('mist', 12, 150)}>comes with Rust, like cargo and rustfmt</Lab>
    </div> : null}
    {S.on('circle') ? <>
      <Circle cx={ccx} cy={ccy} u={u} draw={draw} rad={rad} fill={fill} num={S.on('area', 6) ? <span style={{opacity: S.ease('area', 10, 10)}}>201.056</span> : null} />
      <Code code={CLIPPY_SRC} x={CX} y={CY} s={CS} title="src/main.rs" o={cl01(card * 1.5)} style={{transform: `translateY(${(1 - card) * 30}px)`}}
        tok={(i, t) => i === 1 && t.t === '3.1415' && S.on('pi') ? {background: S.on('num') ? rgba(C.slate, 0.4 * S.ease('num', 10)) : rgba(C.gold, 0.22 * S.ease('pi', 10)), borderRadius: 4} : undefined} />
      <Lab x={codeX(CX, CS, [], 1, 20)} y={litY() + 4} s={26} c={C.dim} o={S.ease('num', 12, 6)}>{'←'} just a number</Lab>
    </> : null}
    <Question at="ask" x={CX} y={560} w={760}>Does <span style={{fontFamily: mono}}>cargo build</span> accept it?</Question>
    <Ring x={990} y={640} r={60} />
    {S.on('yes') ? <TerminalCard x={CX} y={540} w={970} s={24} at="yes" cmd="cargo build" rows={5}
      lines={[{t: COMPILING_PI, at: 'yes', d: 16}, {t: FIN_TRIM, at: 'yes', d: 28}]}>
      {S.on('area', -6) ? <Prompt s={24} row={3} cmd="cargo run -q" o={S.ease('area', 6, -6)} /> : null}
      {S.on('area', 6) ? <div style={{position: 'absolute', left: 32, top: 46 + 22 + 4 * 36, height: 36, lineHeight: '36px', fontFamily: mono, fontSize: 24, whiteSpace: 'pre', color: R.termText, opacity: S.ease('area', 6, 6)}}>{AREA_1}</div> : null}
      {S.on('yes', 28) ? <div style={{position: 'absolute', left: 22, top: 46 + 22 + 2 * 36 - 2, width: 922, height: 40, borderRadius: 6, border: `2px solid ${rgba(C.green, 0.7 * S.ease('yes', 10, 28))}`}} /> : null}
    </TerminalCard> : null}
    {S.on('yes') ? <Illus x={CX + 970 - 190} y={820} t="output trimmed" o={after} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 What Clippy sees
const PI_TAIL = '9265358979…';
const SRC_TAIL = CLIPPY_SRC.replace('3.1415;', '3.1415' + PI_TAIL + ';');
const ERR = CLIPPY_ERR.split('\n');
const MS = 22.5;
export const S0302: React.FC = () => {
  const S = useS();
  // the circle moves from its S0301 place to a small one, top right
  const mv = smooth(S.lin(0, 22));
  const ccx = lerp(1440, 1420, mv), ccy = lerp(560, 345, mv), u = lerp(30, 15, mv);
  // the message: its caret sits right under the literal (caret centre = literal centre)
  const litC = litX() + 3 * CS * ADV;
  const mx = litC - (msgGeom(0, 0, MS).colX(16) + 3 * MS * ADV);
  const ty = 520, g = msgGeom(mx, ty + 46 + MS * LH, MS);
  const vin = smooth(S.lin('approx', 30));
  const vout = smooth(S.lin('swap', 24));
  const v = vin * (1 - vout);
  const tail = smooth(S.lin('precise', 30, 4)) * (1 - S.lin('swap', 8));
  const sw = S.lin('swap', 16, 8); // the line changes at the middle
  const deny = S.ease('deny', 14);
  const quiet = S.on('quiet');
  const numP = S.lin('long', 36, 4);
  const NUM2 = '201.06192982974676';
  const num = S.on('long', 4) ? NUM2.slice(0, Math.max(7, Math.round(7 + (NUM2.length - 7) * numP))) : '201.056';
  // the vignette's centre on the literal, in the Fx box's UV space
  const FXX = CX, FXY = CY, FXW = 929, FXH = 46 + 44 + 5 * CS * LH;
  const tailC = codeX(CX, CS, [], 1, 18) + PI_TAIL.length * CS * ADV * 0.5;
  const pre = smooth(S.lin('precise', 30, 4));
  const lc: [number, number] = [(lerp(litC, (litX() + tailC) / 2, pre) - FXX) / FXW, (litY() + CS * LH / 2 - FXY) / FXH];
  const code = sw < 0.5 ? SRC_TAIL : CLIPPY_OK_SRC;
  const ins = sw < 0.5 ? [{line: 1, col: 18, len: PI_TAIL.length, p: tail, show: tail * 0.55, color: C.dim}] : [];
  return (<>
    <H at="clippy">What Clippy sees</H>
    <Circle cx={ccx} cy={ccy} u={u} n={9} rad={0} fill={1} edge={S.ease('long', 20, 40)} />
    <Lab x={1575} y={270} s={24} c={C.dim} o={mv}>area</Lab>
    <div style={{position: 'absolute', left: 1575, top: 304, fontFamily: mono, fontSize: 25, fontWeight: 700, color: '#fff3c4', opacity: mv, whiteSpace: 'pre'}}>{num}</div>
    <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={[vignette({amount: 0.94 * v, radius: lerp(1, lerp(0.05, 0.13, pre), v), feather: lerp(0.35, 0.12, v), roundness: 1, center: lc, color: '#090a0d'})]}>
      <Code code={code} x={0} y={0} w={929} s={CS} title="src/main.rs" ins={ins}
        lineO={i => i === 1 ? Math.abs(1 - 2 * sw) : 1}
        tok={(i, t) => i === 1 && sw >= 0.5 && /PI|consts|f64|std/.test(t.t) ? {color: C.teal} : undefined} />
    </Fx>
    {tail > 0 ? <div style={{position: 'absolute', left: codeX(CX, CS, [], 1, 18) - 1.5, top: litY() + 4, width: 3, height: CS * LH - 8, background: C.gold, opacity: tail}} /> : null}
    {tail > 0 ? <Lab x={codeX(CX, CS, [], 1, 18) - 70} y={litY() - CS * LH + 6} s={24} c={C.gold} o={tail}>cut off here</Lab> : null}
    {/* cargo clippy: the error; later, clean */}
    {!quiet ? <TerminalCard x={mx} y={ty} w={1840 - mx} s={MS} at="clippy" cmd="cargo clippy" rows={ERR.length + 1} lines={[]} style={{opacity: 1 - 0.7 * S.lin('swap', 12, 10)}}>
      <CompilerMessage text={CLIPPY_ERR} x={0} y={46 + 22 + MS * LH - 22} s={MS} at="approx" d={-6} stagger={2} card={false} />
    </TerminalCard> : null}
    {!quiet && S.on('deny') ? <>
      <div style={{position: 'absolute', left: g.colX(10) - 6, top: g.lineTop(8) - 2, width: 34 * MS * ADV + 12, height: MS * LH + 4, borderRadius: 8, border: `3px solid ${rgba(C.red, deny * (1 - S.lin('swap', 12, 10)))}`}} />
      <Lab x={g.colX(60)} y={g.lineTop(8) - 1} s={28} c={C.red} o={deny * (1 - S.lin('swap', 12, 10))}>stops the build</Lab>
    </> : null}
    {quiet ? <TerminalCard x={mx} y={ty} w={1840 - mx} s={MS} at="quiet" cmd="cargo clippy" rows={5}
      lines={[{t: CHECKING_PI, at: 'quiet', d: 18}, {t: FIN_TRIM, at: 'quiet', d: 26}]}>
      {S.on('long', -8) ? <Prompt s={MS} row={3} cmd="cargo run -q" o={S.ease('long', 6, -8)} /> : null}
      {S.on('long', 4) ? <div style={{position: 'absolute', left: 32, top: 46 + 22 + 4 * MS * LH, height: MS * LH, lineHeight: `${MS * LH}px`, fontFamily: mono, fontSize: MS, whiteSpace: 'pre', color: R.termText}}>{AREA_2.slice(0, AREA_1.length - 7) + num}</div> : null}
    </TerminalCard> : null}
    {quiet ? <Lab x={mx + 10} y={ty + 46 + 44 + 5 * MS * LH + 6} s={28} c={C.green} o={S.ease('quiet', 12, 34)}>{'✓'} Clippy has nothing to say</Lab> : null}
    {quiet ? <Illus x={1840 - 190} y={ty + 46 + 44 + 5 * MS * LH + 10} t="output trimmed" o={S.ease('quiet', 10, 30)} /> : null}
  </>);
};
void interpolate; void CL; void AREA_1;
