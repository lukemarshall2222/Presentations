// "Raw pointers".
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, CompilerMessage, TerminalCard, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim} from '../motifs';
import {RAW_MAKE, RAW_ARB, RAW_DEREF, RAW_DEREF_OUT, E0133_DEREF, RAW_WRITE, RAW_WRITE_OUT, E0502_HEAD} from '../code';
import {Fence, Yard, Tx, Cell, PtrArrow, OutLine, AMBER, AMBER_L, CREAM, INK, INK2, STEEL, mix, lerp, cl01, smooth, mono, path, dk, lt} from '../world';
import {MsgLine} from './b';

// ------------------------------------------------------------------ S0301 A pointer with the promises taken out
const TAGS = [['the only one', 'that changes it'], ['points at', 'something real'], ['never', 'null'], ['cleans up', "(a box's promise)"]];
const TX = [330, 545, 760, 975], AY = 430, TY = 500, FLOOR = 930;
const LINES = ['may share its target', 'may be invalid', 'may be null', 'cleans nothing up'];
/** A paper tag on a string, hanging from (x, top); its body's top-left corner at (x - 95, y). */
const Tag: React.FC<{x: number; y: number; t: string[]; rot?: number; o?: number; faint?: boolean; string?: number; top?: number}> = ({x, y, t, rot = 0, o = 1, faint, string = 1, top = AY}) => (
  <g opacity={o}>
    {string > 0 ? <path d={`M${x},${top + 8} Q${x - 6},${(top + y) / 2} ${x},${y + 14}`} stroke="#d9cfb4" strokeWidth={2.5} fill="none" opacity={string} /> : null}
    <g transform={`rotate(${rot} ${x} ${y + 14})`}>
      <path d={`M${x - 95},${y + 18} L${x - 75},${y} H${x + 95} V${y + 100} H${x - 95} Z`} fill={faint ? '#cfc6ae' : CREAM} stroke={dk(CREAM, 0.25)} strokeWidth={2} opacity={faint ? 0.75 : 1} />
      <circle cx={x - 74} cy={y + 20} r={7} fill="#1b1d22" stroke={dk(CREAM, 0.3)} strokeWidth={2} />
      {t.map((l, i) => <text key={i} x={x + 8} y={y + 48 + i * 30} fontFamily={FONT} fontSize={i === 1 && faint ? 20 : 24} fontWeight={700} fill={faint ? INK2 : INK} textAnchor="middle">{l}</text>)}
    </g>
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const cues = ['t1', 't2', 't3', 't4'];
  const amber = S.ease('t4', 16, 14), twin = S.on('t4', 22) ? S.sp('t4', 22, {damping: 14}) : 0;
  const col = mix(C.blue, C.gold, amber);
  const star = interpolate(S.f, [S.at('star'), S.at('star', 8), S.at('star', 40)], [0, 1, 0.35], CL);
  const arrIn = S.ease('ref', 22);
  return (<>
    <H at="first" color={C.gold}>A pointer with the promises taken out</H>
    <Svg>
      <line x1={120} y1={FLOOR + 22} x2={1220} y2={FLOOR + 22} stroke="#2c3039" strokeWidth={3} />
      {/* the target */}
      <g opacity={arrIn}><rect x={1104} y={350} width={130} height={330} rx={18} fill="#22262e" stroke={rgba(C.teal, 0.6)} strokeWidth={4} /><Tx x={1169} y={530} s={64} m c={C.teal}>T</Tx></g>
      <PtrArrow x1={210} y1={AY} x2={1094} y2={AY} p={arrIn} c={col} w={11} />
      {twin > 0 ? <PtrArrow x1={210} y1={600} x2={1094} y2={600} p={twin} c={C.gold} w={11} /> : null}
      {TAGS.map((t, i) => {
        const c = cues[i], snip = S.on(c) ? S.f - S.at(c) : -1;
        const fall = snip < 4 ? 0 : smooth(cl01((snip - 4) / 16)), bounce = snip > 20 ? Math.abs(Math.sin((snip - 20) / 4)) * 18 * Math.exp(-(snip - 20) / 8) : 0;
        const y = lerp(TY, FLOOR - 100, fall) - bounce, rot = lerp(0, [-14, 9, -6, 16][i], fall);
        const scis = snip >= 0 && snip < 10 ? 1 - snip / 10 : 0;
        return <g key={i} opacity={arrIn}>
          <Tag x={TX[i]} y={y} t={t} rot={rot} faint={i === 3} string={snip < 2 ? 1 : 0} />
          {snip >= 2 ? <path d={`M${TX[i]},${AY + 8} v${10 - 8 * fall}`} stroke="#d9cfb4" strokeWidth={2.5} /> : null}
          {scis > 0 ? <g transform={`translate(${TX[i] + 18},${AY + 30})`} opacity={scis}><path d={`M0,0 L-34,${-10 + 10 * (1 - scis)} M0,0 L-34,${10 - 10 * (1 - scis)}`} stroke={C.text} strokeWidth={4} strokeLinecap="round" /><circle cx={8} cy={-6} r={7} fill="none" stroke={C.text} strokeWidth={3} /><circle cx={8} cy={6} r={7} fill="none" stroke={C.text} strokeWidth={3} /></g> : null}
        </g>;
      })}
    </Svg>
    {/* the pointer's own label, rewritten when the last promise falls */}
    <div style={{position: 'absolute', left: 230, top: AY - 74, fontFamily: mono, fontSize: 36, fontWeight: 700, color: col, opacity: arrIn}}>{amber > 0.5 ? '*const T' : '&T'}</div>
    {twin > 0 ? <div style={{position: 'absolute', left: 230, top: 600 - 74, fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.gold, opacity: cl01(twin * 1.5)}}>*mut T</div> : null}
    {amber > 0.5 ? null : <Lab x={480} y={AY - 66} s={26} c={C.blue} o={arrIn * (1 - amber)}>a reference</Lab>}
    <div style={{position: 'absolute', left: 1330, top: 240, display: 'flex', flexDirection: 'column', gap: 18}}>
      {[['const', 'const'], ['mut', 'mut']].map(([cue, w]) => S.on(cue) ? <div key={cue} style={{opacity: S.ease(cue, 14), transform: `translateX(${(1 - S.ease(cue, 14)) * 30}px)`, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.teal, background: rgba(C.teal, 0.1), border: `2.5px solid ${rgba(C.teal, 0.7)}`, borderRadius: 12, padding: '4px 18px'}}>
          <span style={{color: mix(C.teal, C.gold, star), display: 'inline-block', transform: `scale(${1 + 0.45 * star})`}}>*</span><span style={{color: C.violet}}>{w}</span> T</div>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>{cue === 'const' ? "can't change its target" : 'can'}</div>
      </div> : null)}
    </div>
    {LINES.map((l, i) => S.on(cues[i], 8) ? <div key={i} style={{position: 'absolute', left: 1330, top: 470 + i * 66, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.gold, opacity: S.ease(cues[i], 12, 8), transform: `translateX(${(1 - S.ease(cues[i], 12, 8)) * 24}px)`}}>{l}</div> : null)}
  </>);
};

// ------------------------------------------------------------------ S0302 Making one is safe
export const S0302: React.FC = () => {
  const S = useS();
  const NX = 1210, NY = 420, NW = 170;
  const a1 = S.ease('c', 22, 4), a2 = S.ease('m', 22, 4), five = interpolate(S.f, [S.at('five'), S.at('five', 6), S.at('five', 18)], [0, 1, 0], CL);
  const fence = S.ease('none', 24), valid = S.ease('valid', 14), just = S.ease('just', 16);
  return (<>
    {/* the fence, far behind and out of focus: these lines are outside it */}
    {fence > 0 ? <div style={{position: 'absolute', inset: 0, opacity: 0.4 * fence, filter: 'blur(5px)'}}><Svg><Fence x0={620} x1={1900} ground={400} h={170} mesh={0.55} tint={AMBER} step={160} cell={14} gate={{cx: 1280, w: 90}} /></Svg></div> : null}
    <H at="safe" color={C.green}>Making one is safe</H>
    <RustCard code={RAW_MAKE} x={110} y={262} s={32} border={C.blue} hl={[{line: 2, at: 'c', color: C.gold, from: 9, to: 23}, {line: 3, at: 'm', color: C.gold, from: 9, to: 21}]} />
    {fence > 0 ? <div style={{position: 'absolute', left: 110, top: 540, opacity: fence, display: 'flex', alignItems: 'center', gap: 14}}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.green}}>✓</div><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>no <span style={{fontFamily: mono, color: C.violet}}>unsafe</span> here</div></div> : null}
    <Svg>
      <g transform={`translate(${NX + NW / 2},${NY + NW / 2}) scale(${1 + 0.12 * five}) translate(${-NX - NW / 2},${-NY - NW / 2})`}><Cell x={NX} y={NY} w={NW} h={NW} v={5} vs={96} label="num" /></g>
      {S.on('c') ? <g><Cell x={760} y={720} w={130} h={100} o={S.ease('c', 10)} /><PtrArrow x1={825} y1={770} x2={NX - 6} y2={NY + NW / 2 + 20} p={a1} bend={-60} c={C.gold} /></g> : null}
      {S.on('m') ? <g><Cell x={1640} y={720} w={130} h={100} o={S.ease('m', 10)} /><PtrArrow x1={1705} y1={770} x2={NX + NW + 6} y2={NY + NW / 2 + 20} p={a2} bend={60} c={C.gold} /></g> : null}
    </Svg>
    {S.on('c', 10) ? <Lab x={712} y={838} s={28} mono c={C.gold} o={S.ease('c', 12, 10)}>r1: *const i32</Lab> : null}
    {S.on('m', 10) ? <Lab x={1600} y={838} s={28} mono c={C.gold} o={S.ease('m', 12, 10)}>r2: *mut i32</Lab> : null}
    {valid > 0 ? <div style={{position: 'absolute', left: NX - 40, top: NY + NW + 56, width: NW + 80, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.green, opacity: valid}}>✓ valid</div> : null}
    {just > 0 ? <Lab x={0} w={1920} center y={940} s={30} c={C.dim} o={just}>…but the type doesn't promise it</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Any number at all (noise)
const SC = {x0: 114, w: 130, g: 12, y: 690, h: 120, n: 12, hit: 8};
const sx = (i: number) => SC.x0 + i * (SC.w + SC.g);
export const S0303: React.FC = () => {
  const S = useS();
  const strip = S.ease('one', 20, 6);
  const typed = Math.floor(8 * S.lin('num', 16));
  const bend = S.ease('as', 22, 6), drop = S.on('what') ? S.sp('what', 0, {damping: 10, stiffness: 160}) : 0;
  const tx = sx(SC.hit) + SC.w / 2;
  const noiseOn = S.on('data');
  const ghost = S.on('leave') && !S.on('seg') ? 0.35 + 0.25 * Math.cos((S.f - S.at('leave')) / 3) : 1;
  const crash = interpolate(S.f, [S.at('seg'), S.at('seg', 4), S.at('seg', 26)], [0, 1, 0], CL);
  const ub = S.ease('ub', 18);
  return (<>
    <H at="one" color={C.red}>Any number at all</H>
    <RustCard code={RAW_ARB} x={110} y={250} s={32} border={C.blue} hl={[{line: 1, at: 'as', color: C.violet, from: 16, to: 18}]} />
    <Svg>
      {Array.from({length: SC.n}, (_, i) => <g key={i} opacity={strip}>
        <rect x={sx(i)} y={SC.y} width={SC.w} height={SC.h} rx={10} fill="#1d2026" stroke={i === SC.hit && crash > 0 ? mix('#4a4f5a', C.red, crash) : '#4a4f5a'} strokeWidth={i === SC.hit ? 4 + 4 * crash : 3} />
        <text x={sx(i) + SC.w / 2} y={SC.y + SC.h + 34} fontFamily={mono} fontSize={22} fill={i === SC.hit && bend > 0 ? C.gold : C.dim} textAnchor="middle">{'0x' + (0x012345 + (i - SC.hit) * 4).toString(16).padStart(6, '0')}</text>
      </g>)}
      {/* the number, bent into an arrow by `as` */}
      {bend > 0 ? <g opacity={ghost}><path d={`M${960},${505} C${960},${560} ${tx},${520} ${tx},${lerp(560, 640, drop)}`} fill="none" stroke={C.gold} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${700 * bend} 700`} strokeOpacity={1} />
        {bend > 0.85 ? <polygon points={`${tx},${lerp(560, 640, drop) + 34} ${tx - 22},${lerp(560, 640, drop)} ${tx + 22},${lerp(560, 640, drop)}`} fill={C.gold} /> : null}</g> : null}
    </Svg>
    {S.on('num') ? <div style={{position: 'absolute', left: 960, top: 410, transform: `translateX(-50%) scaleX(${1 - 0.8 * bend})`, transformOrigin: '50% 100%', fontFamily: mono, fontSize: 68, fontWeight: 700, color: C.gold, opacity: 1 - bend, whiteSpace: 'pre'}}>{'0x012345'.slice(0, typed)}</div> : null}
    {S.on('as') ? <div style={{position: 'absolute', left: 1170, top: 470, fontFamily: mono, fontSize: 54, fontWeight: 700, color: C.violet, opacity: S.ease('as', 10) * (1 - 0.6 * S.lin('what', 12))}}>as</div> : null}
    {/* grain at a quarter size, scaled up so each grain reads as a speck, not a pixel */}
    {noiseOn ? <div style={{position: 'absolute', left: sx(SC.hit) + 6, top: SC.y + 6, width: (SC.w - 12) / 3, height: (SC.h - 12) / 3, transform: 'scale(3)', transformOrigin: '0 0', imageRendering: 'pixelated', opacity: S.ease('data', 8)}}>
      <Fx w={(SC.w - 12) / 3} h={(SC.h - 12) / 3} effects={[noise({amount: 1, seed: S.f % 997, premultiply: false})]}><div style={{position: 'absolute', inset: 0, background: '#80868f'}} /></Fx>
    </div> : null}
    {noiseOn ? <Lab x={tx + 40} y={SC.y - 70} s={26} c={C.dim} o={S.ease('data', 12, 6)}>data? nothing?</Lab> : null}
    <div style={{position: 'absolute', left: 0, width: 1920, top: 900, textAlign: 'center', opacity: ub, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text}}><span style={{color: C.red}}>undefined behaviour:</span> no promise about what happens</div>
  </>);
};

// ------------------------------------------------------------------ S0304 Reading needs the block
const FY = {g: 650, h: 300, cx: 1310, w: 210};
/** A pointer token: a gold arrow drawn about (0,0), pointing along angle a (radians). */
const Token: React.FC<{x: number; y: number; a: number; name: string; carry?: boolean; o?: number}> = ({x, y, a, name, carry, o = 1}) => (
  <g opacity={o}>
    <g transform={`translate(${x},${y}) rotate(${a * 180 / Math.PI})`}><path d="M-40,0 H16" stroke={C.gold} strokeWidth={10} strokeLinecap="round" /><polygon points="42,0 10,-18 10,18" fill={C.gold} /><circle cx={-40} cy={0} r={10} fill={C.gold} /></g>
    {carry ? <text x={x + 36} y={y - 22} fontFamily={mono} fontSize={40} fontWeight={700} fill={C.gold}>5</text> : null}
    <text x={x + 26} y={y + 44} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.gold}>{name}</text>
  </g>
);
export const S0304: React.FC = () => {
  const S = useS();
  const open = S.ease('inside', 16) * (1 - S.ease('leave', 12));
  const solid = S.ease('leave', 16);
  const cell = {x: FY.cx - 70, y: FY.g - FY.h + 40, w: 140, h: 120};
  const home = [[1010, 712], [1560, 712]];
  const touch = [FY.cx, cell.y + cell.h + 34];
  // each read: out from its spot, through the gate, touch the cell, back out with a 5 (t: 0..1 over 40 frames)
  const trip = (d: number) => S.on('inside', 16 + d) ? cl01((S.f - S.at('inside', 16 + d)) / 40) : -1;
  const tg = termGeom(100, 668, 28);
  const tokens = [0, 1].map(k => {
    const t = trip(k * 22), [hx, hy] = home[k];
    let x = hx, y = hy, a = -Math.PI / 2;
    if (t >= 0 && t < 1) {
      const out = t < 0.45, u = out ? smooth(t / 0.45) : smooth((t - 0.45) / 0.55);
      x = out ? lerp(hx, touch[0], u) : lerp(touch[0], hx, u); y = out ? lerp(hy, touch[1], u) : lerp(touch[1], hy, u);
      a = Math.atan2(touch[1] - hy, touch[0] - hx);
    }
    return {x, y, a, carry: t >= 0.45 && t < 1, k};
  });
  // the gold 5 that each one brings back drops onto its terminal line
  const fly = (k: number) => {
    const f0 = S.at('inside', 16 + k * 22 + 40); if (S.f < f0) return null;
    const t = cl01((S.f - f0) / 18); if (t >= 1) return null;
    const [hx, hy] = home[k];
    const x = lerp(hx + 36, tg.colX(k ? 7 : 7) + 8, smooth(t)), y = lerp(hy - 22, tg.lineY(k + 1) + 12, smooth(t)) - Math.sin(t * Math.PI) * 110;
    return <text key={k} x={x} y={y} fontFamily={mono} fontSize={40} fontWeight={700} fill={C.gold}>5</text>;
  };
  // the third try, after the block is gone: r1 heads for the gate and meets the wire
  const bump = S.on('leave', 12) ? (() => { const t = cl01((S.f - S.at('leave', 12)) / 32); return t < 0.4 ? smooth(t / 0.4) : 1 - 0.85 * smooth((t - 0.4) / 0.6); })() : 0;
  const spark = interpolate(S.f, [S.at('leave', 24), S.at('leave', 27), S.at('leave', 38)], [0, 1, 0], CL);
  const hit = [FY.cx - 10, FY.g - 40];
  return (<>
    <H at="make" color={C.gold}>Reading needs the block</H>
    <RustCard code={RAW_DEREF} x={100} y={236} s={26} border={C.blue} hl={[{line: 5, at: 'inside', color: C.violet, from: 0, to: 8}, {line: 6, at: 'inside', d: 34, color: C.gold, from: 26, to: 29}, {line: 7, at: 'inside', d: 56, color: C.gold, from: 26, to: 29}, {line: 8, at: 'inside', color: C.violet, from: 0, to: 1}]} dimLines={[{lines: [5, 8], at: 'leave'}]} />
    <TerminalCard x={100} y={668} w={560} s={28} at="inside" lines={[{t: RAW_DEREF_OUT[0], at: 'inside', d: 16 + 40 + 16}, {t: RAW_DEREF_OUT[1], at: 'inside', d: 16 + 62 + 16}]} />
    <Svg>
      {/* the yard behind the fence, the cell inside it */}
      <rect x={760} y={FY.g - FY.h - 10} width={1100} height={FY.h + 10} rx={10} fill={rgba(AMBER, 0.12)} />
      <Cell x={cell.x} y={cell.y} w={cell.w} h={cell.h} v={5} vs={64} />
            <ellipse cx={FY.cx} cy={FY.g + 4} rx={560} ry={18} fill="#000" opacity={0.25} />
      <Fence x0={760} x1={1860} ground={FY.g} h={FY.h} gate={{cx: FY.cx, w: FY.w, open, solid}} mesh={0.5} tint={STEEL} step={220} cell={20} />
      <Tx x={FY.cx} y={cell.y - 12} s={24} m c={C.dim}>num</Tx>
      {tokens.map(({x, y, a, carry, k}) => bump > 0 && k === 0 ? null : <Token key={k} x={x} y={y} a={a} carry={carry} name={k ? 'r2' : 'r1'} />)}
      {fly(0)}{fly(1)}
      {bump > 0 ? <Token x={lerp(home[0][0], hit[0], bump)} y={lerp(home[0][1], hit[1], bump)} a={Math.atan2(hit[1] - home[0][1], hit[0] - home[0][0])} name="r1" /> : null}
      {spark > 0 ? <g transform={`translate(${hit[0] + 20},${hit[1] - 12})`} opacity={spark}>{[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={Math.cos(i * 0.9) * 10} y1={Math.sin(i * 0.9) * 10} x2={Math.cos(i * 0.9) * 40 * (0.5 + spark)} y2={Math.sin(i * 0.9) * 40 * (0.5 + spark)} stroke={C.red} strokeWidth={4} strokeLinecap="round" />)}</g> : null}
    </Svg>
    <CompilerMessage text={E0133_DEREF} x={760} y={786} s={22} at="msg" />
    {S.on('msg') ? <Illus x={1660} y={748} t="output trimmed" o={S.ease('msg', 10)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0305 Two pointers, one number (pause)
export const S0305: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const CX = 790, CY = 430, CW = 170, MY = CY + CW / 2;
  const raw = S.ease('raw', 22);
  const press = S.on('six') ? interpolate(S.f, [S.at('six'), S.at('six', 6), S.at('six', 14)], [0, 1, 0], CL) : 0;
  const val = S.on('six', 5) ? 6 : 5;
  const lift = S.on('six', 18) ? cl01((S.f - S.at('six', 18)) / 22) : -1;
  const tug = lift >= 0 && lift < 1 ? Math.sin(lift * Math.PI) : 0;
  const thr = S.ease('threads', 14);
  // both writers press together, again and again; the digit can't settle
  const beat = S.on('threads', 14) ? (S.f - S.at('threads', 14)) % 24 : -1;
  const both = beat >= 0 ? interpolate(beat, [0, 5, 12], [0, 1, 0], CL) : 0;
  const blur = beat >= 0;
  return (<>
    <H at="refs" color={C.gold}>Two pointers, one number</H>
    <div style={{opacity: dim}}>
      <MsgLine t={E0502_HEAD} x={100} y={226} at="refs" s={22} />
      {S.on('refs') ? <Illus x={100} y={294} t="for example" o={S.ease('refs', 10)} /> : null}
      {S.on('wouldnt') ? <Lab x={300} y={290} s={28} c={C.red} o={S.ease('wouldnt', 12)}>✗ two references: no</Lab> : null}
      {S.on('raw', 14) ? <Lab x={680} y={290} s={28} c={C.green} o={S.ease('raw', 12, 14)}>✓ two raw pointers: it compiles</Lab> : null}
    </div>
    <RustCard code={RAW_WRITE} x={1250} y={380} s={28} at="raw" d={6} border={C.violet} hl={[{line: 1, at: 'set', color: C.gold, from: 4, to: 12}, {line: 2, at: 'print', color: C.gold, from: 4, to: 31}]} />
    {S.on('raw', 6) ? <Illus x={1250} y={610} t="for example" o={S.ease('raw', 10, 6)} /> : null}
    <Svg>
      <g transform={`translate(${CX + CW / 2},${MY}) scale(${1 - 0.06 * Math.max(press, both)}) translate(${-CX - CW / 2},${-MY})`}>
        <Cell x={CX} y={CY} w={CW} h={CW} v={blur ? undefined : val} vs={100} />
        {blur ? [5, 6, 7].map((v, i) => <text key={i} x={CX + CW / 2 + (i - 1) * 9 * (0.4 + both)} y={MY + 36} fontFamily={mono} fontSize={100} fontWeight={700} fill={C.gold} textAnchor="middle" opacity={i === 1 ? 0.35 + 0.3 * (1 - both) : 0.3 + 0.2 * both}>{v === 7 ? 6 : v}</text>) : null}
      </g>
      <Tx x={CX + CW / 2} y={CY + CW + 34} s={24} m c={C.dim}>num</Tx>
      <PtrArrow x1={300} y1={MY} x2={CX - 8 - 14 * tug} y2={MY} p={raw} c={C.gold} w={10} />
      <PtrArrow x1={1180} y1={MY} x2={CX + CW + 8 - 14 * Math.max(press, both)} y2={MY} p={raw} c={C.gold} w={10} />
      {thr > 0 ? <PtrArrow x1={1180} y1={MY + 170} x2={CX + CW + 6 - 14 * both} y2={MY + 44} p={thr} c={C.gold} w={10} o={0.45} /> : null}
      {lift >= 0 && lift < 1 ? <text x={lerp(CX - 30, 380, smooth(lift))} y={MY - 26 - 40 * Math.sin(lift * Math.PI)} fontFamily={mono} fontSize={48} fontWeight={700} fill={C.gold} textAnchor="middle">6</text> : null}
    </Svg>
    <Lab x={250} y={MY - 84} s={34} mono c={C.gold} o={raw}>r1</Lab>
    <Lab x={1150} y={MY - 84} s={34} mono c={C.gold} o={raw}>r2</Lab>
    {S.on('same') ? <Lab x={CX - 60} y={CY + CW + 62} w={CW + 120} center s={28} c={C.text} o={S.ease('same', 12)}>one place</Lab> : null}
    {thr > 0 ? <Lab x={1110} y={MY + 196} s={30} c={C.red} o={S.ease('threads', 14, 10)}>two threads at once: a data race</Lab> : null}
    {S.on('six', 26) ? <OutLine x={300} y={800} t={RAW_WRITE_OUT} s={34} o={S.ease('six', 10, 26)} /> : null}
    <Question at="ask" y={780} w={1060} x={180}>Inside <span style={{fontFamily: mono, color: C.violet}}>unsafe</span>: <span style={{fontFamily: mono}}>*r2 = 6;</span> then print <span style={{fontFamily: mono}}>*r1</span>. What prints?</Question>
    <Ring x={1500} y={850} />
  </>);
};
