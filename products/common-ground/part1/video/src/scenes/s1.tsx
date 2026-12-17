// Scenes for section 1: Names (S1-1 … S1-6)
import React from 'react';
import {C, H, useS, rgba, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, msgGeom} from '../rustkit';
import {Fx, Illus} from '../fx';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {Msg, Cap, Lab, Ins, ColBox, Tick, Cross, TentCard, Desk, QA, ChalkPath, chalk, lerp, clamp01, txt, CHALK, BRASS, WOOD} from '../motifs';
import {E0384, XPROG} from './s0';
import {MONO} from '../kit';
import {monoStack} from '../palette';

// ---------------------------------------------------------------- S1-1 Immutable by default
export const F03: React.FC = () => {
  const S = useS();
  const mv = S.ease('0.72s', 24);
  // from S0-1's layout to: the code as a slim strip on top, the message large beneath
  const cs = lerp(28, 24, mv), cx = 100, cy = lerp(260, 230, mv);
  const ms = lerp(24, 28, mv), mx = lerp(900, 100, mv), my = lerp(420, 530, mv);
  const cg = rustGeom(100, 230, 24), mg = msgGeom(100, 530, 28);
  const back = S.on('s4') ? S.ease('s4', 16) : 0;
  const blue = S.ease('4.88s', 22), red = S.ease('9.52s', 22);
  const bx = 72, rx = 50;
  const bluePath = `M${mg.colX(8)},${mg.lineY(3)} L${bx},${mg.lineY(3)} L${bx},${cg.lineY(1)} L${cg.colX(3)},${cg.lineY(1)}`;
  const redPath = `M${mg.colX(4)},${mg.lineY(5)} L${rx},${mg.lineY(5)} L${rx},${cg.lineY(3)} L${cg.colX(3)},${cg.lineY(3)}`;
  const link = S.ease('15.36s', 14);
  const hold = S.on('16.64s') ? Math.sin(Math.PI * clamp01((S.f - S.at('16.64s')) / 16)) : 0;
  const ghost = S.ease('20.08s', 16, 8);
  const fly = S.ease('20.08s', 14);
  // the why: two panels on the right
  const PX = 1230, PW = 590;
  const arrowP = S.ease('27.32s', 16, 6);
  const flick = S.on('28.96s') && S.f < S.at('28.96s') + 10 ? 0.15 : 1;
  const cut = S.ease('35.28s', 12);
  return (
    <>
      <H at={0} color={C.red}>Immutable by default</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.5 * back}}>
        <RustCard x={cx} y={cy} s={cs} at={0} code={XPROG}>
          <ColBox line={1} from={8} to={9} s={cs} c={C.blue} p={S.ease('4.88s', 10, 16)} />
          <ColBox line={3} from={4} to={9} s={cs} c={C.red} p={S.ease('9.52s', 10, 16)} />
          {S.on('20.08s') ? <Ins line={1} s={cs} w={40 * cs * 0.6 + 72} pre="    let " ins="mut " post="x = 5;" p={ghost} color={C.green} ghost /> : null}
        </RustCard>
        <TerminalCard x={900} y={260} s={24} w={922} at={0} out="0.72s" cmd="cargo run" lines={[]} />
        <Msg text={E0384} x={mx} y={my} s={ms} at={0} stagger={0}
          lit={[
            {line: 3, from: 8, to: 36, at: '6.00s', c: C.blue},
            {line: 6, from: 0, to: 44, at: '18.80s', c: C.green},
            {line: 7, from: 0, to: 18, at: '18.80s', c: C.green},
            {line: 8, from: 0, to: 11, at: '18.80s', c: C.green},
          ]} />
        {mv >= 1 ? (
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            {blue > 0 ? <path d={bluePath} fill="none" stroke={C.blue} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - blue} /> : null}
            {blue > 0.95 ? <polygon points={`0,0 -16,-9 -16,9`} fill={C.blue} transform={`translate(${cg.colX(3) + 4},${cg.lineY(1)})`} /> : null}
            {red > 0 ? <path d={redPath} fill="none" stroke={C.red} strokeWidth={4} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - red} /> : null}
            {red > 0.95 ? <polygon points={`0,0 -16,-9 -16,9`} fill={C.red} transform={`translate(${cg.colX(3) + 4},${cg.lineY(3)})`} /> : null}
            {/* chalk link: x is bound to 5 */}
            <ChalkPath d={`M${cg.colX(8.5 + 4 * ghost)},${cg.lineTop(1) + 4} Q${cg.colX(10.5 + 4 * ghost)},${cg.lineTop(1) - 16} ${cg.colX(12.5 + 4 * ghost)},${cg.lineTop(1) + 4}`} p={link} w={4 + 3 * hold} />
          </svg>
        ) : null}
        {fly > 0 ? <div style={{position: 'absolute', left: mg.colX(8) - 6, top: mg.lineTop(8) + 4, width: 3 * mg.cw + 12, height: mg.lh - 8, borderRadius: 6, boxShadow: `0 0 ${22 * Math.sin(Math.PI * fly)}px ${rgba(C.green, 0.9)}`, border: `2px solid ${rgba(C.green, Math.sin(Math.PI * fly))}`}} /> : null}
      </div>
      {/* why immutable is the default */}
      {S.on('23.44s') ? (
        <div style={{position: 'absolute', left: PX, top: 250, width: PW, height: 150, opacity: S.ease('23.44s', 12), borderRadius: 18, background: C.panel, border: `2.5px solid ${rgba(cut > 0 ? C.green : C.slate, 0.7)}`, display: 'flex', alignItems: 'center', padding: '0 30px', boxSizing: 'border-box'}}>
          <span style={txt(34, 600)}>this code assumes <span style={{fontFamily: monoStack(MONO), color: C.text}}>x</span> stays <span style={{fontFamily: monoStack(MONO), color: C.gold}}>5</span></span>
        </div>
      ) : null}
      <Tick x={PX + PW - 84} y={270} s={64} p={cut} />
      {S.on('27.32s') ? (
        <div style={{position: 'absolute', left: PX, top: 560, width: PW, height: 150, opacity: S.ease('27.32s', 12), borderRadius: 18, background: C.panel, border: `2.5px solid ${rgba(C.red, 0.6)}`, display: 'flex', alignItems: 'center', padding: '0 30px', boxSizing: 'border-box'}}>
          <span style={txt(34, 600)}>that code <span style={{color: C.red}}>sometimes</span> changes <span style={{fontFamily: monoStack(MONO)}}>x</span></span>
        </div>
      ) : null}
      {arrowP > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <g opacity={flick * (1 - 0.75 * cut)}>
            <line x1={PX + PW / 2} y1={560} x2={PX + PW / 2} y2={lerp(560, 412, arrowP)} stroke={C.red} strokeWidth={5} strokeDasharray="14 10" />
            {arrowP > 0.9 ? <polygon points={`${PX + PW / 2},404 ${PX + PW / 2 - 13},428 ${PX + PW / 2 + 13},428`} fill={C.red} /> : null}
          </g>
          {cut > 0 ? <g opacity={cut}>
            <line x1={PX + PW / 2 - 40} y1={498} x2={PX + PW / 2 + 40} y2={474} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
            <rect x={PX + PW / 2 - 8} y={470} width={16} height={34} fill={C.bg} />
          </g> : null}
        </svg>
      ) : null}
      <Cap at="31.04s" x={PX} y={760} w={PW} s={36} c={C.red} wt={700}>a bug that is hard to find later</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 mut
const MUTPROG = XPROG.replace('let x = 5;', 'let mut x = 5;');
export const F04: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 240, CS = 30;
  const g = rustGeom(CX, CY, CS);
  const back = S.ease('13.12s', 30);
  const cam = lerp(1.06, 1, back);
  const pulse = S.on('14.56s') ? Math.sin(Math.PI * clamp01((S.f - S.at('14.56s')) / 18)) : 0;
  // exercise book
  const BX = 100, BY = 610, BW = 792, BH = 330;
  const lineY = BY + 170;
  const w5 = S.lin('3.36s', 10);
  const rub = S.lin('4.16s', 12);
  const w6 = S.lin('4.16s', 10, 12);
  const eraserX = BX + 220 + rub * 140;
  const pen = S.ease('10.56s', 14);
  const dots = S.ease('17.28s', 20);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${cam})`, transformOrigin: '30% 55%'}}>
      <H at={0} color={C.green}><span style={{fontFamily: monoStack(MONO)}}>mut</span></H>
      <RustCard x={CX} y={CY} s={CS} at={0} code={MUTPROG}>
        <ColBox line={1} from={8} to={11} s={CS} c={C.green} p={1} fill={0.18 + 0.25 * pulse} />
      </RustCard>
      <TerminalCard x={1000} y={CY} s={30} w={820} at="1.76s" lines={[{t: 'The value of x is: 5', at: '3.36s'}, {t: 'The value of x is: 6', at: '4.16s'}]} />
      {/* the exercise book: x written in pencil */}
      {S.on('2.80s') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, opacity: S.ease('2.80s', 12)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: BW / 2 - 4, height: BH, borderRadius: '16px 4px 4px 16px', background: '#ece6d6'}} />
          <div style={{position: 'absolute', left: BW / 2 + 4, top: 0, width: BW / 2 - 4, height: BH, borderRadius: '4px 16px 16px 4px', background: '#ece6d6'}} />
          <div style={{position: 'absolute', left: BW / 2 - 4, top: 0, width: 8, height: BH, background: '#b9b2a0'}} />
          {[70, 120, 170, 220, 270].map(y => <div key={y} style={{position: 'absolute', left: 20, right: 20, top: y, height: 2, background: 'rgba(106,169,255,0.35)'}} />)}
          <div style={{position: 'absolute', left: 70, top: 20, width: 2, height: BH - 40, background: 'rgba(255,107,107,0.4)'}} />
        </div>
      ) : null}
      {S.on('2.80s') ? <>
        <Lab x={BX + 90} y={lineY - 62} s={52} mono c={'#2b2f38'} wt={700} o={S.ease('2.80s', 12)}>x</Lab>
        <Lab x={BX + 230} y={lineY - 66} s={58} c={'#5a5f6b'} wt={600} o={w5 * (1 - rub)} style={{fontFamily: 'cursive'}}>5</Lab>
        <Lab x={BX + 230} y={lineY - 66} s={58} c={'#5a5f6b'} wt={600} o={w6} style={{fontFamily: 'cursive'}}>6</Lab>
        {rub > 0 && rub < 1 ? <div style={{position: 'absolute', left: eraserX, top: lineY - 70, width: 70, height: 46, borderRadius: 8, background: '#e9a3a8', border: '2px solid #b86a72', transform: 'rotate(-12deg)'}} /> : null}
        {rub > 0 && rub < 1 ? <div style={{position: 'absolute', left: BX + 214, top: lineY - 60, width: (eraserX - BX - 200) * 1, height: 60, background: 'rgba(236,230,214,0.5)'}} /> : null}
      </> : null}
      <Illus x={BX + BW - 170} y={BY + BH + 12} at="2.80s" />
      {/* the pencil by the heading, green like mut */}
      {pen > 0 ? (
        <svg style={{position: 'absolute', left: BX + 128, top: lineY - 78, overflow: 'visible', opacity: pen, transform: `scale(${1 + 0.18 * pulse})`}} width={70} height={70}>
          <g transform="rotate(45 35 35)">
            <rect x={28} y={0} width={14} height={50} rx={2} fill={C.green} />
            <polygon points="28,50 42,50 35,66" fill="#e8d4b0" />
            <polygon points="33,61 37,61 35,66" fill="#333" />
          </g>
        </svg>
      ) : null}
      {/* a change expected further down */}
      {dots > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <path d={`M${CX + 22},${g.lineY(1)} C${CX - 60},${g.lineY(1)} ${CX - 60},${g.lineY(3)} ${CX + 14},${g.lineY(3)}`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="3 9" strokeLinecap="round" opacity={dots} />
          {dots > 0.9 ? <polygon points={`${CX + 22},${g.lineY(3)} ${CX + 8},${g.lineY(3) - 9} ${CX + 8},${g.lineY(3) + 9}`} fill={C.green} /> : null}
        </svg>
      ) : null}
      <Cap at="17.28s" x={930} y={500} s={34} c={C.green} wt={700}>expect a change further down</Cap>
    </div>
  );
};

// ---------------------------------------------------------------- S1-3 Constants
const CONST = 'const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;';
const E0435 = `error[E0435]: attempt to use a non-constant value in a constant
 --> src/main.rs:6:22
6 |     const BAD: i32 = f;
  |                      ^ non-constant value`;
const TABS = [
  {t: <>never <span style={{fontFamily: monoStack(MONO)}}>mut</span></>, w: 190, at: '16.72s'},
  {t: 'type written out', w: 270, at: '20.00s'},
  {t: 'any scope', w: 200, at: '22.08s'},
  {t: 'a constant expression', w: 340, at: '28.64s'},
];
export const F05: React.FC = () => {
  const S = useS();
  const s = 36, cw = s * 0.6;
  const PX = 360, PY = 330, PW = 1200, PH = 150;
  const tx = PX + (PW - CONST.length * cw) / 2, ty = PY + PH / 2;
  const plaque = S.ease('s1', 16);
  // bevelAlpha cuts the letters, 13.44–15.52 s
  const f0 = S.at('s1'), f1 = S.at('15.52s');
  const bevOn = S.f >= f0 && S.f < f1;
  const cutP = interpolate(S.f, [f0, f0 + 40], [0, 1], CL);
  const fadeEnd = interpolate(S.f, [f1 - 10, f1], [1, 0], CL);
  const css = interpolate(S.f, [f1 - 10, f1], [0, 1], CL);
  // camera: pull back to the floor plan, then return
  const pull = S.ease('23.44s', 30) * (1 - S.ease('33.84s', 24));
  const sc = lerp(1, 0.84, pull);
  const nameLit = S.ease('41.60s', 14);
  const under = S.ease('42.88s', 12);
  const ten = S.ease('48.00s', 12) * (1 - S.ease('50.12s', 14));
  const glow = S.on('51.84s') ? Math.sin(Math.PI * clamp01((S.f - S.at('51.84s')) / 24)) : 0;
  const unds = [...CONST].map((ch, i) => ch === '_' ? i : -1).filter(i => i >= 0);
  const plaqueBody = (
    <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2c27a" /><stop offset="0.5" stopColor={BRASS} /><stop offset="1" stopColor="#a8873f" />
        </linearGradient>
        <mask id="engrave">
          <rect width={PW} height={PH} fill="white" />
          <text x={tx - PX} y={PH / 2 + s * 0.36} fill="black" fontFamily={MONO} fontSize={s} fontWeight={700} xmlSpace="preserve" style={{whiteSpace: 'pre'}}>{CONST}</text>
        </mask>
      </defs>
      <rect width={PW} height={PH} rx={20} fill="url(#brass)" mask="url(#engrave)" />
      {[[22, 22], [PW - 22, 22], [22, PH - 22], [PW - 22, PH - 22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#8a6d2e" />)}
    </svg>
  );
  return (
    <>
      <H at={0} color={C.violet}>Constants</H>
      <RustCard x={395} y={PY + 20} s={s} at="4.00s" out="s1" code={CONST}>
        <ColBox line={0} from={0} to={5} s={s} c={C.violet} p={S.ease('4.00s', 12)} />
        <ColBox line={0} from={28} to={33} s={s} c={C.teal} p={S.ease('9.12s', 12)} />
        <ColBox line={0} from={36} to={47} s={s} c={C.gold} p={S.ease('10.48s', 12)} />
      </RustCard>
      {/* floor plan, seen when the camera pulls back */}
      {pull > 0.01 ? (
        <div style={{position: 'absolute', inset: 0, opacity: clamp01(pull * 1.4)}}>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            <rect x={120} y={230} width={1680} height={760} rx={10} fill="none" stroke={C.slate} strokeWidth={6} />
            <path d="M160,980 L160,600 L420,600 M560,600 L900,600 L900,980" fill="none" stroke={C.slate} strokeWidth={6} />
            <path d="M1020,980 L1020,600 L1280,600 M1420,600 L1760,600 L1760,980" fill="none" stroke={C.slate} strokeWidth={6} />
          </svg>
          <Lab x={160} y={760} w={740} center s={44} mono c={C.blue} wt={700}>fn main</Lab>
          <Lab x={1020} y={760} w={740} center s={44} mono c={C.blue} wt={700}>fn other</Lab>
          <Lab x={150} y={250} w={330} s={28} c={C.dim} wt={600}>the corridor: outside every function</Lab>
          <Illus x={1600} y={940} />
        </div>
      ) : null}
      {/* plaque and tabs, under one camera */}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: '960px 240px'}}>
        {plaque > 0 ? (
          <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: plaque, transform: `translateY(${(1 - plaque) * -20}px)`}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: '#4e3b18', boxShadow: `0 18px 44px rgba(0,0,0,0.5), 0 0 ${40 * glow}px ${rgba(C.gold, 0.8 * glow)}`}} />
            {/* name lit, underscores brighten (in the recess) */}
            <div style={{position: 'absolute', left: tx - PX + 6 * cw, top: PH / 2 - s * 0.7, width: 22 * cw, height: s * 1.4, background: rgba('#fff4cc', 0.95 * nameLit), borderRadius: 8}} />
            {unds.map(i => <div key={i} style={{position: 'absolute', left: tx - PX + i * cw, top: PH / 2 - s * 0.7, width: cw, height: s * 1.4, background: rgba('#fff2c4', under)}} />)}
            <Fx w={PW} h={PH} effects={bevOn ? [bevelAlpha({edgeThickness: Math.max(0, Math.min(200, 6 * cutP)), lightAngle: -60, lightColor: '#fff3d0', lightIntensity: clamp01(0.75 * cutP * fadeEnd + 0.0001)})] : []}
              style={{filter: css > 0 ? `drop-shadow(0 ${2 * css}px 0 rgba(0,0,0,${0.55 * css})) drop-shadow(0 ${-1.5 * css}px 0 rgba(255,240,200,${0.35 * css}))` : undefined}}>
              {plaqueBody}
            </Fx>
          </div>
        ) : null}
        <Illus x={PX + PW - 170} y={PY - 44} at="s1" />
        {(() => {
          let x = PX;
          return TABS.map((tb, i) => {
            const left = x; x += tb.w + 30;
            if (!S.on(tb.at)) return null;
            const p = S.sp(tb.at, 0, {damping: 11});
            return (
              <div key={i} style={{position: 'absolute', left, top: PY + PH + 40, width: tb.w, height: 76, opacity: Math.min(1, p * 1.5), transform: `rotate(${(1 - p) * 8}deg)`, transformOrigin: '50% -30px'}}>
                <div style={{position: 'absolute', left: tb.w / 2 - 1, top: -40, width: 2, height: 40, background: '#a8873f'}} />
                <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: `linear-gradient(180deg, #dcbc74, ${BRASS})`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, '#3f2f10'), textShadow: '0 1px 0 rgba(255,240,200,0.5)'}}>{tb.t}</div>
              </div>
            );
          });
        })()}
      </div>
      {/* the failing constant */}
      <RustCard x={160} y={700} s={30} at="33.84s" code={'let f = 3;\nconst BAD: i32 = f;'}>
        <div style={{position: 'absolute', left: 32 + 17 * 18 - 4, top: 22 + 45 + 4, width: 26, height: 37, background: '#1b1e25'}} />
        <div style={{position: 'absolute', left: 32 + 17 * 18, top: 22 + 45, height: 45, lineHeight: '45px', ...chalk(32, 700), fontFamily: monoStack(MONO)}}>f</div>
      </RustCard>
      <Msg text={E0435} x={640} y={700} s={24} at="35.76s" draw={[{line: 3, at: '36.56s', dur: 10}]} />
      <Lab x={1590} y={PY + PH / 2 - 24} s={36} mono c={C.dim} o={ten}>10800</Lab>
      <Cap at="50.12s" x={160} y={930} s={36} wt={600}><span style={{fontFamily: monoStack(MONO), color: C.gold}}>60 * 60 * 3</span> says what 10,800 means</Cap>
      <Cap at="51.84s" x={1100} y={930} s={36} c={C.gold} wt={700}>one place to change it</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-4 Shadowing
const SHADOW = `fn main() {
    let x = 5;
    let x = x + 1;
    {
        let x = x * 2;
        println!("inner scope: {x}");
    }
    println!("x is: {x}");
}`;
export const F06: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 240, CS = 30;
  const g = rustGeom(CX, CY, CS);
  const DX = 1000, DW = 760, DTOP = 700;
  const ccx = DX + DW / 2;
  const c1 = S.sp('9.76s'), c2 = S.sp('13.92s'), c3 = S.sp('19.76s');
  const dim1 = S.ease('15.60s', 14);
  const table = S.ease('17.04s', 20);
  const bel = S.ease('23.76s', 12);
  const lift = S.ease('26.08s', 16);
  // radialProgressiveBlur on the desk layer, centred on the 12 card, 22.16–26.08 s
  const b0 = S.at('22.16s'), b1 = S.at('26.08s');
  const blurOn = S.f >= b0 && S.f < b1 + 10;
  const blurAmt = interpolate(S.f, [b0, b0 + 10, b1, b1 + 10], [0, 1, 1, 0], CL);
  const FX = 960, FY = 420, FW = 860, FH = 580;
  const brk = S.ease('17.04s', 14);
  const deskLayer = (
    <>
      <Desk x={DX - FX} y={DTOP - FY} w={DW} h={230} o={S.ease('6.68s', 12)} />
      <TentCard cx={ccx - FX} by={DTOP + 8 - FY - (1 - c1) * 40} o={S.on('9.76s') ? Math.min(1, c1 * 1.5) : 0} dim={dim1}>x = 5</TentCard>
      <TentCard cx={ccx - FX} by={DTOP + 28 - FY - (1 - c2) * 40} o={S.on('13.92s') ? Math.min(1, c2 * 1.5) : 0}>x = 6</TentCard>
      {table > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: FW, height: FH, opacity: 1 - lift, transform: `translateY(${-lift * 120}px)`}}>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={FW} height={FH}>
            <path d={`M${ccx - FX - 230},${830 - FY} h460 v22 h-460 z M${ccx - FX - 210},${852 - FY} v120 M${ccx - FX + 210},${852 - FY} v120`} fill="none" stroke={rgba(C.teal, 0.6 + 0.4 * bel)} strokeWidth={3 + 2 * bel} strokeDasharray="12 8" pathLength={1000} strokeDashoffset={0} opacity={table} />
          </svg>
          <div style={{position: 'absolute', left: ccx - FX + 250, top: 832 - FY, ...txt(28, 700, C.teal), opacity: table}}>inner block</div>
          <TentCard cx={ccx - FX} by={838 - FY - (1 - c3) * 40} o={S.on('19.76s') ? Math.min(1, c3 * 1.5) : 0} edge={C.teal}>x = 12</TentCard>
        </div>
      ) : null}
    </>
  );
  return (
    <>
      <H at={0} color={C.blue}>Shadowing</H>
      <RustCard x={CX} y={CY} s={CS} at="0.84s" code={SHADOW}
        hl={[{line: 1, at: '9.76s', out: '13.92s', color: C.gold}, {line: 2, at: '13.92s', out: '19.76s', color: C.gold}, {line: 4, at: '19.76s', out: '26.08s', color: C.teal}, {line: 2, at: '26.08s', color: C.gold}]}>
        {[1, 2].map(l => <ColBox key={l} line={l} from={4} to={9} s={CS} c={C.violet} p={S.ease('2.48s', 12)} under />)}
        <ColBox line={4} from={8} to={13} s={CS} c={C.violet} p={S.ease('2.48s', 12)} under />
      </RustCard>
      {brk > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <path d={`M${CX + 750},${g.lineTop(3) + 6} h18 V${g.lineTop(7) - 6} h-18`} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - brk} opacity={1 - 0.6 * lift} />
        </svg>
      ) : null}
      <Fx x={FX} y={FY} w={FW} h={FH} effects={blurOn ? [radialProgressiveBlur({center: [(ccx - FX) / FW, (760 - FY) / FH], width: 0.62, height: 0.75, start: 0.3, startBlur: 0, endBlur: Math.max(0, Math.min(200, 9 * blurAmt))})] : []}>
        {deskLayer}
      </Fx>
      <Illus x={DX + DW - 170} y={FY - 10} at="6.68s" />
      <TerminalCard x={CX} y={718} s={28} w={738} at="30.08s" cmdAt="29.50s" lines={[{t: 'inner scope: 12', at: '30.48s'}, {t: 'x is: 6', at: '31.52s'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S1-5 Your turn: what does it print?
const Q15 = `let x = 2;
let x = x * 3;
{
    let x = x + 1;
}
println!("{x}");`;
export const F07: React.FC = () => {
  const S = useS();
  const QX = 100, QY = 250, CX = 150, CY = 320, CS = 36;
  const g = rustGeom(CX, CY, CS);
  const ans = S.ease('s1', 16);
  const seven = S.ease('18.67s', 12);
  const sweep = S.ease('21.71s', 20);
  const sevenX = CX + 32 + 20 * CS * 0.6;
  const dY = lerp(g.lineTop(2) - 60, g.lineTop(4) + 20, sweep);
  const wiped = clamp01((dY + 70 - g.lineTop(3)) / 40);
  return (
    <>
      <H at="0.32s" color={C.gold}>Your turn: what does it print?</H>
      <QA x={QX} y={QY} w={960} h={500} c={C.gold} p={S.ease('0.32s', 14)} />
      <RustCard x={CX} y={CY} s={CS} w={600} at="0.32s" code={Q15} lineAt={['1.84s', '4.96s', '6.96s', '8.48s', '6.96s', '9.92s']} />
      <Cap at="9.92s" x={1110} y={300} w={520} s={50} wt={800}>What does the last line print?</Cap>
      <Ring x={1760} y={190} />
      {/* the answer */}
      <QA x={1110} y={500} w={710} h={250} c={C.green} p={ans} label="answer">
        <div style={{position: 'absolute', left: 40, top: 54, ...txt(150, 800, C.green, true), lineHeight: 1}}>6</div>
      </QA>
      <div style={{position: 'absolute', left: CX + 620, top: g.lineTop(0) + 18, ...chalk(40, 600), opacity: S.ease('16.23s', 12)}}>2 × 3 = 6</div>
      <Illus x={CX + 620} y={g.lineTop(0) - 24} t="worked by hand" at="16.23s" />
      <div style={{position: 'absolute', left: sevenX, top: g.lineTop(3) + 2, ...chalk(46, 700), opacity: seven * (1 - wiped)}}>7</div>
      {sweep > 0 && sweep < 1 ? (
        <div style={{position: 'absolute', left: sevenX - 30, top: dY, width: 130, height: 70}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 130, height: 48, borderRadius: 10, background: WOOD}} />
          <div style={{position: 'absolute', left: 0, bottom: 0, width: 130, height: 22, borderRadius: '0 0 10px 10px', background: '#c9c4b6'}} />
        </div>
      ) : null}
      <Cap at="22.59s" x={100} y={800} w={1720} s={36} wt={600}>the <span style={{color: C.gold}}>7</span> lived only inside the braces  ·  <span style={{color: C.green}}>checked: the program prints 6</span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-6 Shadowing is not mut
const E0308 = `error[E0308]: mismatched types
 --> src/main.rs:3:14
2 |     let mut spaces = "   ";
  |                      ----- expected due to this value
3 |     spaces = spaces.len();
  |              ^^^^^^^^^^^^ expected \`&str\`, found \`usize\``;
/** A cubby hole: an open wooden box whose opening is shaped for its type. */
const Cubby: React.FC<{x: number; y: number; w: number; h: number; ow: number; oh: number; label: string; o?: number; dim?: number; children?: React.ReactNode}> = ({x, y, w, h, ow, oh, label, o = 1, dim = 0, children}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h + 60, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 10, background: WOOD, border: '3px solid #5e4630', boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: (w - ow) / 2, top: (h - oh) / 2, width: ow, height: oh, borderRadius: 8, background: '#1a1612', boxShadow: 'inset 0 8px 16px rgba(0,0,0,0.7)'}} />
    {children}
    <div style={{position: 'absolute', left: -40, width: w + 80, top: h + 10, textAlign: 'center', ...txt(28, 700, C.teal, true), opacity: 1 - 0.65 * dim}}>{label}</div>
  </div>
);
const Dots: React.FC<{cx: number; cy: number; o: number}> = ({cx, cy, o}) => (
  <>{[-1, 0, 1].map(k => <div key={k} style={{position: 'absolute', left: cx + k * 46 - 13, top: cy - 13, width: 26, height: 26, borderRadius: 13, background: C.gold, opacity: o}} />)}</>
);
const Three: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 90, height: 90, borderRadius: 12, background: rgba(C.gold, 0.18), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, ...txt(56, 800, C.gold, true)}}>3</div>
);
export const F08: React.FC = () => {
  const S = useS();
  const cub = S.ease('10.56s', 14);
  const dotsIn = S.ease('12.32s', 16);
  const threeIn = S.ease('14.88s', 16);
  const shadowed = S.ease('20.96s', 14);
  const right = S.ease('22.64s', 14);
  const slide = S.ease('24.80s', 22);
  const bump = S.on('24.80s') ? Math.sin(clamp01((S.f - S.at('24.80s') - 20) / 14) * Math.PI * 3) * (1 - clamp01((S.f - S.at('24.80s') - 20) / 14)) : 0;
  const AX = 100, BX = 460, KY = 450, KH = 170;
  const RX = 950, RCY = 430;
  return (
    <>
      <H at={0} color={C.violet}>Shadowing is not <span style={{fontFamily: monoStack(MONO)}}>mut</span></H>
      <RustCard x={100} y={250} s={30} at={0} code={'let spaces = "   ";\nlet spaces = spaces.len();'}>
        <ColBox line={0} from={0} to={3} s={30} c={C.violet} p={S.ease('6.24s', 12)} />
        <ColBox line={1} from={0} to={3} s={30} c={C.violet} p={S.ease('6.24s', 12)} />
      </RustCard>
      <Cubby x={AX} y={KY} w={300} h={KH} ow={250} oh={70} label="spaces: &str" o={cub} dim={shadowed}>
        <Dots cx={150} cy={lerp(-80, KH / 2, dotsIn)} o={dotsIn} />
      </Cubby>
      <Cubby x={BX} y={KY} w={200} h={KH} ow={120} oh={120} label="spaces: usize" o={cub}>
        {threeIn > 0 ? <Three x={55} y={lerp(-120, (KH - 90) / 2, threeIn)} o={threeIn} /> : null}
      </Cubby>
      <Illus x={AX} y={KY - 44} at="10.56s" />
      <Tick x={100} y={720} s={54} p={shadowed} />
      <Cap at="20.96s" x={170} y={724} s={34} c={C.green} wt={700}>two variables, two types</Cap>
      {/* with mut: one variable, one type */}
      <RustCard x={RX} y={250} s={30} at="22.64s" code={'let mut spaces = "   ";\nspaces = spaces.len();'} />
      <Cubby x={RX} y={RCY} w={300} h={150} ow={250} oh={64} label="spaces: &str" o={right}>
        <Dots cx={150} cy={75} o={1} />
      </Cubby>
      {S.on('24.80s') ? <Three x={lerp(RX + 760, RX + 310, slide) + bump * 12} y={RCY + 30} /> : null}
      <Msg text={E0308} x={RX} y={690} s={24} at="28.56s" lineAt={[undefined, undefined, undefined, '30.16s']}
        lit={[{line: 3, from: 22, to: 53, at: '30.16s', c: C.blue}]}
        draw={[{line: 5, at: '31.92s', dur: 16}]} />
      <Cross x={RX + 790} y={706} s={54} p={S.ease('28.56s', 14, 4)} />
    </>
  );
};
