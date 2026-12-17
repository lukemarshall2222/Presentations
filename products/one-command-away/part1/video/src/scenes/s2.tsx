// Scenes for section 2: A first program with rustc (S2-1 … S2-6)
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, rgba, useS, H, Svg, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus} from '../fx';
import {Lab, Panel, Tick, Shell, Icon, txt, lerp, clamp01, MS, mo, kindC} from '../motifs';

const HELLO = `fn main() {\n    println!("Hello, world!");\n}`;

// ---------------------------------------------------------------- S2-1 A file called main.rs
/** The folder view stepping into each folder: one level at a time, the old level zooming past. */
const Level: React.FC<{p: number; o: number; children: React.ReactNode}> = ({p, o, children}) => (
  <div style={{position: 'absolute', inset: 0, opacity: o, transform: `scale(${p})`, transformOrigin: '50% 45%'}}>{children}</div>
);
const BigItem: React.FC<{k: 'dir' | 'file'; name: React.ReactNode; o?: number; y?: number}> = ({k, name, o = 1, y = 0}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 160 + y, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: o}}>
    <Icon k={k} s={110} />
    <div style={txt(44, 700, kindC(k), true)}>{name}</div>
  </div>
);
export const F07: React.FC = () => {
  const S = useS();
  const VX = 880, VY = 250, VW = 940, VH = 540;
  const push1 = S.on('4.88s') ? S.ease('4.88s', 16) : 0;
  const push2 = S.on('7.04s') ? S.ease('7.04s', 16) : 0;
  const lvl = push2 > 0 ? 2 : push1 > 0 ? 1 : 0;
  const glow = S.on('8.80s') ? S.ease('8.80s', 10) : 0;
  const us = (t: string) => t.split('').map((ch, i) => ch === '_' ? <span key={i} style={{color: glow > 0 ? C.gold : undefined, textShadow: glow > 0 ? `0 0 ${14 * glow}px ${C.gold}` : undefined}}>_</span> : ch);
  const path = lvl === 0 ? '~' : lvl === 1 ? '~/projects' : '~/projects/hello_world';
  const rsU = S.on('17.28s') ? S.ease('17.28s', 10) : 0;
  // the underscore prying two words apart
  const pry = S.on('26.08s') ? S.ease('26.08s', 16) : 0;
  const green = S.on('26.08s', 12) ? S.lin('26.08s', 8, 12) : 0;
  const tileC = green > 0.5 ? C.green : C.slate;
  return (
    <>
      <H color={C.orange} at="0.00s">A file called {mo('main.rs', C.orange)}</H>
      <Shell x={100} y={250} w={700} s={34} at="2.48s" rows={[
        {t: 'mkdir ~/projects', at: '4.16s', cmd: true, dur: 16},
        {t: 'cd ~/projects', at: '4.88s', cmd: true, dur: 16},
        {t: 'mkdir hello_world', at: '6.00s', cmd: true, dur: 16},
        {t: 'cd hello_world', at: '7.04s', cmd: true, dur: 16},
      ]} />
      {S.on('2.48s') ? (
        <div style={{position: 'absolute', left: VX, top: VY, width: VW, height: VH, borderRadius: 18, border: `2.5px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.06), overflow: 'hidden', opacity: S.ease('2.48s', 12)}}>
          <div style={{position: 'absolute', left: 24, top: 16, ...txt(28, 700, C.slate, true)}}>{us(path)}/</div>
          {/* level 0: home, with projects/ */}
          {push1 < 1 ? <Level p={1 + 2.2 * push1} o={1 - push1}>{S.on('4.16s') ? <BigItem k="dir" name="projects/" o={S.ease('4.16s', 10)} /> : null}</Level> : null}
          {/* level 1: inside projects/ */}
          {push1 > 0 && push2 < 1 ? <Level p={(0.6 + 0.4 * push1) * (1 + 2.2 * push2)} o={push1 * (1 - push2)}>{S.on('6.00s') ? <BigItem k="dir" name={us('hello_world/')} o={S.ease('6.00s', 10)} /> : null}</Level> : null}
          {/* level 2: inside hello_world/ */}
          {push2 > 0 ? <Level p={0.6 + 0.4 * push2} o={push2}>
            {!S.on('15.28s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', ...txt(32, 500, C.dim), fontStyle: 'italic'}}>(empty)</div> : null}
            {S.on('15.28s') ? (
              <div style={{position: 'absolute', left: 0, right: 0, top: 160 + (1 - S.sp('15.28s', 0, {damping: 11})) * -120, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: S.lin('15.28s', 6)}}>
                <Icon k="file" s={110} />
                <div style={{...txt(48, 700, C.orange, true), position: 'relative'}}>main<span style={{borderBottom: `5px solid ${rgba(C.gold, rsU)}`, color: rsU > 0 ? C.gold : C.orange}}>.rs</span></div>
              </div>
            ) : null}
          </Level> : null}
        </div>
      ) : null}
      <Lab at="13.64s" x={VX} y={196} s={30} c={C.slate} mono wt={700}>projects/ › {us('hello_world/')}</Lab>
      <Lab at="19.72s" x={VX} y={VY + VH + 20} s={34} c={C.text}>{mo('.rs', C.gold)}: every Rust source file</Lab>
      {/* the underscore tile */}
      {S.on('25.12s') ? (
        <div style={{position: 'absolute', left: 100, top: 640, height: 104, padding: '0 34px', display: 'flex', alignItems: 'center', borderRadius: 18, border: `3px solid ${tileC}`, background: rgba(tileC, 0.12), opacity: S.ease('25.12s', 10), ...txt(54, 700, green > 0.5 ? C.green : C.text, true)}}>
          <span>hello</span>
          <span style={{display: 'inline-block', width: 32.4 * pry, overflow: 'visible', color: C.gold, transform: `translateY(${(1 - pry) * -60}px)`, opacity: pry}}>_</span>
          <span>world.rs</span>
          {green > 0 ? <span style={{marginLeft: 20, fontFamily: FONT, fontWeight: 900, color: C.green, opacity: green}}>✓</span> : null}
        </div>
      ) : null}
      {S.on('31.36s') ? (
        <div style={{position: 'absolute', left: 100, top: 790, height: 84, padding: '0 34px', display: 'flex', alignItems: 'center', gap: 20, borderRadius: 18, border: `2.5px solid ${rgba(C.red, 0.5)}`, opacity: 0.75 * S.ease('31.36s', 10), ...txt(40, 600, C.dim, true)}}>
          <span style={{textDecoration: `line-through ${C.red} 4px`}}>helloworld.rs</span>
          <span style={{fontFamily: FONT, fontWeight: 900, color: C.red}}>✗</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Compile, then run
const Stove: React.FC<{x: number; y: number; lit: number}> = ({x, y, lit}) => (
  <svg width={360} height={240} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
    {/* flame ring */}
    {lit > 0 ? Array.from({length: 14}, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const fx = 180 + Math.cos(a) * 92, fy = 92 + Math.sin(a) * 26;
      const h = 30 * lit * (0.8 + 0.2 * Math.sin(i * 2.3));
      return <path key={i} d={`M${fx - 8},${fy} Q${fx},${fy - h * 1.4} ${fx + 8},${fy} Z`} fill={rgba('#7fb8ff', 0.85)} stroke={C.blue} strokeWidth={2} />;
    }) : null}
    <ellipse cx={180} cy={96} rx={100} ry={30} fill="none" stroke={lit > 0 ? C.blue : C.slate} strokeWidth={5} />
    <ellipse cx={180} cy={96} rx={60} ry={16} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
    {/* three legs */}
    <path d="M100,112 L70,220 M260,112 L290,220 M180,126 L180,232" stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
  </svg>
);
export const F08: React.FC = () => {
  const S = useS();
  const s = 34, W = 684;
  const mv = S.on('3.92s') ? S.ease('3.92s', 22) : 0;
  const cx = lerp((1920 - W) / 2, 100, mv), cy = lerp(330, 250, mv);
  const typeDur = S.at('2.40s') - S.at('0.00s');
  const slide = S.on('14.40s') ? S.ease('14.40s', 20) : 0;
  const lit = S.on('22.56s') ? S.ease('22.56s', 6) : 0;
  const FXX = 100, FXY = 590, FXW = 684, FXH = 250;
  const cursorOn = S.on('11.84s') && !S.on('12.96s') && Math.floor((S.f - S.at('11.84s')) / 12) % 2 === 0;
  const extBox = S.on('16.40s') ? S.ease('16.40s', 8) * (1 - (S.on('17.44s') ? S.ease('17.44s', 14) : 0)) : 0;
  return (
    <>
      <H color={C.orange} at="0.00s">Compile, then run</H>
      <RustCard x={cx} y={cy} s={s} at="0.00s" title="main.rs" border={C.orange} code={HELLO} type="0.00s" typeDur={typeDur} />
      <Shell x={900} y={250} w={920} s={30} at="6.40s" rows={[
        {t: 'rustc main.rs', at: '6.40s', cmd: true, dur: 20},
        {t: 'ls', at: '12.96s', cmd: true},
        {t: 'main  main.rs', at: '16.40s'},
        {t: './main', at: '20.88s', cmd: true, dur: 14},
        {t: 'Hello, world!', at: '22.56s', c: C.green},
      ]}>
        {cursorOn ? <div style={{position: 'absolute', left: 32, top: 46 + 22 + 45 + 6, width: 18, height: 33, background: rgba(C.text, 0.8)}} /> : null}
      </Shell>
      <Lab at="11.84s" out="12.96s" x={1500} y={322} s={28} c={C.dim} style={{fontStyle: 'italic'}}>(prints nothing)</Lab>
      {/* folder view: main.rs, and the executable sliding out beside it */}
      {S.on('12.96s') ? (
        <div style={{position: 'absolute', left: FXX, top: FXY, width: FXW, height: FXH, borderRadius: 18, border: `2.5px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.06), opacity: S.ease('12.96s', 12)}}>
          <div style={{position: 'absolute', left: 24, top: 14, ...txt(26, 700, C.slate, true)}}>hello_world/</div>
          {slide > 0 ? (
            <div style={{position: 'absolute', left: lerp(60, 330, slide), top: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 200}}>
              <Icon k="exe" s={80} />
              <div style={{position: 'relative', ...txt(38, 700, C.gold, true), opacity: S.on('16.40s') ? S.lin('16.40s', 8) : 0}}>main
                {extBox > 0 ? <div style={{position: 'absolute', left: '100%', top: 2, marginLeft: 6, width: 70, height: 40, border: `2.5px dashed ${rgba(C.slate, 0.8)}`, borderRadius: 6, opacity: extBox}} /> : null}
              </div>
            </div>
          ) : null}
          <div style={{position: 'absolute', left: 60, top: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 200, background: 'transparent'}}>
            <Icon k="file" s={80} />
            <div style={txt(38, 700, C.orange, true)}>main.rs</div>
          </div>
        </div>
      ) : null}
      <Lab at="19.12s" x={FXX + 330} y={FXY + FXH - 52} w={200} center s={30} c={C.gold} wt={700}>the executable</Lab>
      {S.on('21.60s') ? <div style={{opacity: S.ease('21.60s', 10)}}><Stove x={1100} y={620} lit={lit} /></div> : null}
      <Illus at="21.60s" d={6} x={1040} y={600} />
      <Tick at="26.00s" x={1480} y={700} s={52} label="written and run" />
      <Panel at="27.28s" x={100} y={880} w={1720} h={110} c={C.slate} pad="0">
        <div style={{position: 'absolute', left: 30, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 46}}>
          <span style={{...txt(26, 800, C.slate), letterSpacing: 2.5, textTransform: 'uppercase'}}>Windows</span>
          <Lab at="30.00s" x={0} y={0} s={34} c={C.gold} mono wt={700} style={{position: 'relative'}}>main.exe</Lab>
          <Lab at="32.00s" x={0} y={0} s={34} c={C.text} style={{position: 'relative'}}>{mo('main.pdb', C.slate)} <span style={{color: C.dim}}>debugging information</span></Lab>
          <Lab at="36.16s" x={0} y={0} s={34} c={C.text} style={{position: 'relative'}}><span style={{color: C.dim}}>run it with</span> {mo('.\\main', C.text)}</Lab>
        </div>
      </Panel>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 The shape of a program
export const F09: React.FC = () => {
  const S = useS();
  const X = 160, Y = 300, s = 56;
  const g = rustGeom(X, Y, s, 'main.rs');
  const run = S.on('7.92s') ? S.ease('7.92s', 24) : 0;
  const flash = S.on('11.84s') ? Math.sin(Math.PI * S.lin('11.84s', 14)) : 0;
  const brace = S.on('17.52s') ? S.ease('17.52s', 10) : 0;
  const body = S.on('17.92s') ? S.ease('17.92s', 16) : 0;
  const pulse = S.on('22.80s') ? Math.sin(Math.PI * S.lin('22.80s', 16)) : 0;
  const gx = (c: number) => g.colX(c);
  const RX = 1300;
  const top0 = g.lineTop(0), lh = g.lh;
  const bx = gx(0) - 14, bw = gx(30) + 14 - bx, by = g.lineTop(1) - 6, bh = lh + 12;
  return (
    <>
      <H color={C.orange} at="0.00s">The shape of a program</H>
      <RustCard x={X} y={Y} s={s} at="0.32s" title="main.rs" border={C.orange} code={HELLO} hl={[
        {line: 0, at: '1.36s', from: 0, to: 2, color: C.violet},
        {line: 0, at: '1.80s', from: 3, to: 7, color: C.blue},
      ]} />
      <Svg>
        {/* the run entering at main */}
        {S.on('7.20s') ? <polygon points={`${X - 58},${g.lineY(0) - 20} ${X - 58},${g.lineY(0) + 20} ${X - 24},${g.lineY(0)}`} fill={C.green} opacity={S.ease('7.20s', 8)} /> : null}
        {run > 0 ? <path d={`M${X - 40},${g.lineY(0) + 24} V${g.lineY(2)} H${gx(0) - 8}`} fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - run)} /> : null}
        {/* () */}
        {S.on('10.40s') ? <rect x={gx(7) - 4} y={top0 + 4} width={gx(9) - gx(7) + 8} height={lh - 8} rx={8} fill={rgba(C.teal, 0.25 * flash)} stroke={C.teal} strokeWidth={4} opacity={S.ease('10.40s', 8)} /> : null}
        {/* nothing follows: the gap between ) and { */}
        {S.on('13.92s') ? <path d={`M${gx(9)},${top0 + lh + 2} v8 h${gx(10) - gx(9)} v-8`} fill="none" stroke={C.dim} strokeWidth={4} opacity={S.ease('13.92s', 8)} /> : null}
        {/* braces and the body they hold */}
        {brace > 0 ? <>
          <rect x={gx(10) - 4} y={top0 + 4} width={gx(11) - gx(10) + 8} height={lh - 8} rx={8} fill={rgba(C.gold, 0.2 + 0.25 * pulse)} stroke={C.gold} strokeWidth={4} opacity={brace} transform={pulse ? `translate(${gx(10.5)},${top0 + lh / 2}) scale(${1 + 0.25 * pulse}) translate(${-gx(10.5)},${-(top0 + lh / 2)})` : undefined} />
          <rect x={gx(0) - 4} y={g.lineTop(2) + 4} width={gx(1) - gx(0) + 8} height={lh - 8} rx={8} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={4} opacity={brace} />
        </> : null}
        {body > 0 ? <rect x={bx} y={by} width={bw} height={bh} rx={14} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray={2 * (bw + bh)} strokeDashoffset={2 * (bw + bh) * (1 - body)} /> : null}
        {/* one-space gauge */}
        {S.on('26.32s') ? <path d={`M${gx(9)},${top0 - 2} v-12 h${gx(10) - gx(9)} v12`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('26.32s', 8)} /> : null}
      </Svg>
      <Lab at="26.32s" d={3} x={gx(9.5) - 100} y={top0 - 52} w={200} center s={26} c={C.gold} wt={700}>1 space</Lab>
      <Illus at="7.20s" x={X} y={Y + 360} />
      <Lab at="7.92s" x={RX} y={310} s={34} c={C.text} wt={700} wrap w={560}>{mo('main', C.blue)}: the first code to run</Lab>
      <Lab at="11.84s" x={RX} y={400} s={34} c={C.teal} wt={700}>{mo('()')} no parameters</Lab>
      <Lab at="15.12s" x={RX} y={460} s={32} c={C.dim} wrap w={560}>nothing follows: returns nothing</Lab>
      <Lab at="19.40s" x={RX} y={550} s={34} c={C.gold} wt={700} wrap w={560}>the body: curly brackets required</Lab>
      <Panel at="30.08s" x={X} y={760} w={1080} h={180} c={C.blue}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}><span style={txt(40, 700, C.blue, true)}>rustfmt</span><span style={txt(34, 600, C.text)}>formats code in the standard style</span></div>
        <Lab at="31.20s" x={28} y={90} s={32} c={C.dim}>it came with the compiler</Lab>
      </Panel>
    </>
  );
};

// ---------------------------------------------------------------- S2-4 The line that does the work
const MSG_E0423 = "error[E0423]: expected function, found macro `println`\n --> main.rs:2:5\n2 |     println(\"Hello, world!\");\n  |     ^^^^^^^ not a function\nhelp: use `!` to invoke the macro";
export const F10: React.FC = () => {
  const S = useS();
  const X = 200, Y = 300, s = 60;
  const g = rustGeom(X, Y, s);
  const lift = S.on('29.36s') ? S.ease('29.36s', 14) * (1 - (S.on('37.80s') ? S.ease('37.80s', 12) : 0)) : 0;
  const out = S.on('29.36s') && !(S.on('37.80s') && S.ease('37.80s', 12) >= 1);
  const pulse = S.on('13.76s') ? Math.sin(Math.PI * S.lin('13.76s', 14)) : 0;
  const bars = S.on('10.88s') ? (S.on('11.28s') ? 1 - S.ease('11.28s', 12) : S.ease('10.88s', 12)) : 0;
  const MX = 200, MY = 620, ms = 32;
  const mg = msgGeom(MX, MY, ms);
  const caret = S.on('33.20s') ? S.ease('33.20s', 20) : 0;
  const help = S.on('36.80s') ? S.ease('36.80s', 10) : 0;
  const RX = 1330;
  return (
    <>
      <H color={C.orange} at="0.00s">The line that does the work</H>
      <RustCard x={X} y={280} s={52} at="0.24s" out="0.96s" code={HELLO} />
      <RustCard x={X} y={Y} s={s} at="0.96s" d={4} code={'println!("Hello, world!");'} hl={[
        {line: 0, at: '5.12s', from: 7, to: 8, color: C.blue},
        {line: 0, at: '17.04s', from: 9, to: 24, color: C.gold},
        {line: 0, at: '22.24s', from: 25, to: 26, color: C.teal},
      ]}>
        {out ? <div style={{position: 'absolute', left: 32 + 7 * s * 0.6 - 2, top: 22, width: s * 0.6 + 4, height: s * 1.5, background: R.code}} /> : null}
      </RustCard>
      {out ? <div style={{position: 'absolute', left: g.colX(7), top: g.lineTop(0) - 92 * lift, height: s * 1.5, lineHeight: `${s * 1.5}px`, ...txt(s, 500, C.blue, true)}}>!</div> : null}
      <Svg>
        {pulse > 0 ? <circle cx={g.colX(7.5)} cy={g.lineY(0)} r={30 + 16 * pulse} fill="none" stroke={C.blue} strokeWidth={4} opacity={pulse} /> : null}
        {S.on('17.04s') ? <line x1={g.colX(9)} y1={g.lineTop(1) + 4} x2={lerp(g.colX(9), g.colX(24), S.ease('17.04s', 12))} y2={g.lineTop(1) + 4} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
      </Svg>
      {/* the code a macro writes (illustration): grey bars unfolding from println! and folding back */}
      {bars > 0 ? <div style={{position: 'absolute', left: g.colX(0), top: g.lineTop(1) + 16, width: 330, height: 200 * bars, overflow: 'hidden', borderLeft: `3px solid ${rgba(C.blue, 0.6)}`}}>
        {[260, 200, 290, 170].map((w, k) => <div key={k} style={{position: 'absolute', left: 18 + (k % 2) * 24, top: 14 + k * 44, width: w, height: 18, borderRadius: 9, background: rgba(C.slate, 0.55)}} />)}
      </div> : null}
      {bars > 0 ? <Illus x={g.colX(0) + 350} y={g.lineTop(1) + 30} /> : null}
      <Lab at="6.92s" x={RX} y={300} s={34} c={C.blue} wt={700}>a macro, not a function</Lab>
      <Lab at="19.44s" x={RX} y={370} s={34} c={C.gold} wt={700}>the argument</Lab>
      <Lab at="24.48s" x={RX} y={440} s={34} c={C.teal} wt={700}>the expression ends here</Lab>
      <Lab at="26.96s" x={RX} y={494} s={30} c={C.dim}>most lines end this way</Lab>
      <CompilerMessage x={MX} y={MY} s={ms} at="31.84s" stagger={2} text={MSG_E0423}>
        {/* the headline lights; the caret row draws left to right; help waits for its word */}
        {S.on('33.20s') ? <div style={{position: 'absolute', left: 20, top: 22, width: mg.colX(55) - MX - 8, height: ms * 1.5, borderRadius: 6, background: rgba(C.red, 0.14 * S.ease('33.20s', 8))}} /> : null}
        <div style={{position: 'absolute', left: mg.colX(0) - MX + caret * (mg.colX(32) - mg.colX(0)), top: 22 + 3 * ms * 1.5, width: (1 - caret) * (mg.colX(32) - mg.colX(0)) + 4, height: ms * 1.5, background: R.term}} />
        {help < 1 ? <div style={{position: 'absolute', left: mg.colX(0) - MX - 4, top: 22 + 4 * ms * 1.5, width: mg.colX(34) - mg.colX(0) + 8, height: ms * 1.5, background: R.term, opacity: 1 - help}} /> : null}
        {help > 0 ? <div style={{position: 'absolute', left: 20, top: 22 + 4 * ms * 1.5, width: mg.colX(34) - MX - 8, height: ms * 1.5, borderRadius: 6, background: rgba(C.teal, 0.16 * help)}} /> : null}
      </CompilerMessage>
      <Tick at="38.80s" x={X + 26 * s * 0.6 + 86} y={g.lineTop(0) + 10} s={64} />
    </>
  );
};

// ---------------------------------------------------------------- S2-5 Pause: drop the semicolon
export const F11: React.FC = () => {
  const S = useS();
  const X = 140, Y = 290, s = 36;
  const g = rustGeom(X, Y, s);
  const fall = S.on('1.92s') ? S.lin('1.92s', 22) : 0;
  const semY = g.lineTop(1) - 40 * Math.sin(Math.PI * Math.min(1, fall * 2)) * (fall < 0.5 ? 1 : 0) + (fall > 0.5 ? (fall - 0.5) * 2 * 160 : 0);
  const SX = 1130, SY = 280, SW = 720, SH = 700;
  const t0 = S.at('22.35s'), t1 = S.at('23.40s');
  const shOn = S.f >= t0 && S.f < t1;
  const time = Math.max(0, (S.f - t0) / 30);
  const g2 = rustGeom(X, 720, 32);
  const caret = S.on('25.39s') ? S.ease('25.39s', 10) : 0;
  return (
    <>
      <H color={C.gold} at="0.00s">Your turn: drop the semicolon</H>
      <Panel at="0.64s" x={100} y={250} w={1000} h={430} c={C.gold} pad="0" />
      <RustCard x={X} y={Y} s={s} at="0.64s" d={4} border={C.orange} code={HELLO}>
        {S.on('1.92s') ? <div style={{position: 'absolute', left: 32 + 29 * s * 0.6 - 2, top: 22 + s * 1.5, width: s * 0.6 + 4, height: s * 1.5, background: R.code}} /> : null}
      </RustCard>
      {S.on('1.92s') && fall < 1 ? <div style={{position: 'absolute', left: g.colX(29), top: semY, height: s * 1.5, lineHeight: `${s * 1.5}px`, opacity: 1 - Math.max(0, fall - 0.6) * 2.5, ...txt(s, 500, R.punct, true)}}>;</div> : null}
      <Lab at="5.12s" x={X} y={530} s={42} c={C.gold} wt={800}>Does it still compile?</Lab>
      <Ring x={1760} y={190} />
      {/* after the pause: it does */}
      {S.on('17.55s') ? <div style={{position: 'absolute', left: g.colX(29.6), top: g.lineTop(1) + 4, width: s * 0.6 * 1.8, height: s * 1.5 - 8, border: `3px dashed ${C.slate}`, borderRadius: 8, opacity: S.ease('17.55s', 8)}} /> : null}
      <Lab at="17.55s" d={4} x={X} y={600} s={30} c={C.dim}>nothing comes after it</Lab>
      {S.on('10.27s') && S.f < t1 ? (
        <Fx x={SX} y={SY} w={SW} h={SH} effects={shOn ? [shatter({time, pattern: 'glass', repetitions: 9, gravity: 6, strength: 3, center: [0.3, 0.12], origin: [0.3, 0.12], radius: 0.5, rotationSpeed: 0.6, seed: 3})] : []}>
          <Tick at="10.27s" x={10} y={10} s={60} label="yes" />
          <TerminalCard x={10} y={100} s={32} at="11.47s" cmd="" lines={[{t: 'Hello, world!', c: C.green}]} />
        </Fx>
      ) : null}
      <RustCard x={X} y={720} s={32} at="19.67s" border={C.orange} code={`fn main() {\n    println!("Hello, world!")\n    println!("Bye");\n}`} />
      <CompilerMessage x={1120} y={380} s={30} at="23.83s" text={'error: expected `;`, found `println`'} />
      <Svg>
        {caret > 0 ? <g opacity={caret}>
          <text x={g2.colX(29)} y={g2.lineY(1) + 12} fill={C.red} fontFamily={MS} fontWeight={700} fontSize={36}>^</text>
          <rect x={g2.colX(4) - 4} y={g2.lineTop(2) + 4} width={g2.colX(11) - g2.colX(4) + 8} height={g2.lh - 8} rx={8} fill="none" stroke={C.red} strokeWidth={3} />
          <path d={`M${g2.colX(29.5)},${g2.lineY(1) + 18} Q${g2.colX(22)},${g2.lineTop(2) - 2} ${g2.colX(11) + 6},${g2.lineTop(2) + 10}`} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="6 6" />
        </g> : null}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- S2-6 Compiled ahead of time
const Laptop: React.FC<{x: number; y: number; label: string; o?: number; children?: React.ReactNode}> = ({x, y, label, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 520, height: 300, opacity: o}}>
    <svg width={520} height={260} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={60} y={6} width={400} height={210} rx={14} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={4} />
      <path d="M30,226 H490 L512,250 H8 Z" fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', ...txt(28, 600, C.dim)}}>{label}</div>
    <div style={{position: 'absolute', left: 60, top: 6, width: 400, height: 210}}>{children}</div>
  </div>
);
export const F12: React.FC = () => {
  const S = useS();
  const e = (k: string, n = 14, d = 0) => (S.on(k, d) ? S.ease(k, n, d) : 0);
  const fly = e('7.28s', 24);
  const tent = e('7.28s', 14, 20);
  const merge = e('16.88s', 18);
  const posts = e('17.60s', 16);
  const files = [{t: '.rb', at: '13.56s'}, {t: '.py', at: '14.16s'}, {t: '.js', at: '14.72s'}];
  const LX = 1240, LY1 = 230, LY2 = 560;
  // tarp: slack (sagging) until the posts rise
  const tarp = (w: number) => {
    const cx = 200, base = 190, top = lerp(170, 50, posts);
    return `M${cx - w},${base} Q${cx - w / 2},${lerp(base + 10, top + 30, posts)} ${cx},${top} Q${cx + w / 2},${lerp(base + 10, top + 30, posts)} ${cx + w},${base}`;
  };
  return (
    <>
      <H color={C.orange} at="0.00s">Compiled ahead of time</H>
      {/* row: main.rs -> rustc -> main */}
      {S.on('5.44s') ? (
        <div style={{position: 'absolute', left: 100, top: 250, display: 'flex', alignItems: 'center', gap: 18, opacity: e('5.44s', 12)}}>
          <span style={txt(40, 700, C.orange, true)}>main.rs</span><span style={txt(36, 700, C.dim)}>→</span>
          <span style={txt(40, 700, C.blue, true)}>rustc</span><span style={txt(36, 700, C.dim)}>→</span>
          <span style={{...txt(40, 700, C.gold, true), opacity: fly > 0 ? 0.3 : 1}}>main</span>
        </div>
      ) : null}
      {fly > 0 && tent < 1 ? <div style={{position: 'absolute', left: lerp(560, LX + 230, fly), top: lerp(250, LY1 + 70, fly) - Math.sin(Math.PI * fly) * 80, ...txt(40, 700, C.gold, true), opacity: 1 - tent}}>main</div> : null}
      {[{t: 'rustc main.rs', n: '1'}, {t: './main', n: '2'}].map((c, i) => (
        <Lab key={i} at="2.40s" d={i * 4} x={100 + i * 420} y={360} s={34} c={C.blue} mono wt={700}>
          <span style={{padding: '6px 18px', borderRadius: 999, border: `2.5px solid ${rgba(C.blue, 0.7)}`, background: rgba(C.blue, 0.12)}}>{c.t}</span>
          {S.on('3.20s') ? <span style={{marginLeft: 14, ...txt(30, 700, C.dim), opacity: S.lin('3.20s', 8)}}>{c.n}</span> : null}
        </Lab>
      ))}
      {S.on('7.28s') ? <Laptop x={LX} y={LY1} label="no Rust installed" o={e('7.28s', 10)}>
        {tent > 0 ? <svg width={400} height={210} style={{opacity: tent}}>
          <path d={`M110,${190} Q200,${190 - 170 * tent} 290,190 Z`} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M200,${190 - 150 * tent} L170,190 M200,${190 - 150 * tent} L230,190`} stroke={rgba(C.gold, 0.6)} strokeWidth={3} />
          <text x={300} y={130} fill={C.gold} fontFamily={MS} fontWeight={700} fontSize={32}>main</text>
        </svg> : null}
      </Laptop> : null}
      <Tick at="11.68s" x={LX + 470} y={LY1 + 120} s={48} label="it runs" />
      <Illus at="7.28s" d={8} x={LX - 170} y={LY1 + 4} />
      {/* scripts need the language installed */}
      {files.map((f, i) => S.on(f.at) && merge < 1 ? (
        <div key={i} style={{position: 'absolute', left: lerp(100 + i * 170, LX + 230, merge), top: lerp(600, LY2 + 90, merge), opacity: S.ease(f.at, 10) * (1 - merge), ...txt(40, 700, C.orange, true), padding: '6px 18px', borderRadius: 12, border: `2.5px solid ${rgba(C.orange, 0.7)}`, background: rgba(C.orange, 0.1)}}>{f.t}</div>
      ) : null)}
      {S.on('16.88s') ? <Laptop x={LX} y={LY2} label="the other machine" o={e('16.88s', 10)}>
        <svg width={400} height={210}>
          <path d={tarp(130)} fill={rgba(C.orange, 0.12)} stroke={C.orange} strokeWidth={4} opacity={merge} />
          {posts > 0 ? <g opacity={posts}>
            <line x1={200} y1={190} x2={200} y2={lerp(190, 50, posts)} stroke={C.teal} strokeWidth={5} />
            <line x1={120} y1={190} x2={120} y2={lerp(190, 110, posts)} stroke={C.teal} strokeWidth={5} />
          </g> : null}
        </svg>
      </Laptop> : null}
      <Lab at="17.60s" d={6} x={LX - 330} y={LY2 + 120} w={340} right s={28} c={C.teal} wt={700}>the language, installed</Lab>
      <Lab at="19.60s" x={100} y={700} s={32} c={C.dim} wrap w={900}>but one command runs it from source</Lab>
      <Panel at="24.28s" x={100} y={880} w={1720} h={110} c={C.gold} pad="0">
        <div style={{position: 'absolute', left: 30, top: 0, bottom: 0, display: 'flex', alignItems: 'center', gap: 50}}>
          <span style={{...txt(26, 800, C.gold), letterSpacing: 2.5, textTransform: 'uppercase'}}>a trade-off</span>
          <Lab at="27.20s" x={0} y={0} s={36} c={C.text} wt={700} style={{position: 'relative'}}>two steps for you</Lab>
          <Lab at="28.56s" x={0} y={0} s={36} c={C.text} wt={700} style={{position: 'relative'}}>nothing extra for them</Lab>
        </div>
      </Panel>
    </>
  );
};
