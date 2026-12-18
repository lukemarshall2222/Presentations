// "Unsafe functions, wrapped", first half: a function with a contract, split at mut, the plain attempt.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, CompilerMessage, paintRustc, rustGeom, msgGeom} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {DANGEROUS, E0133_DANGEROUS, FN_BODY, WARN_FN_HEAD, WARN_FN_NOTE, SPLIT_USE, SPLIT_USE_OUT, SPLIT_SAFE, E0499} from '../code';
import {Fence, Permit, Tx, OutLine, AMBER, AMBER_L, CREAM, CREAM_D, INK, INK2, STEEL, STEEL_D, STEEL_L, BRASS, mix, lerp, cl01, smooth, path, mono, dk, lt} from '../world';
import {MsgLine} from './b';

// ------------------------------------------------------------------ shared: the sealed function card
/** A cream function card with a red wax seal. seal: -1 on its left edge (facing callers), +1 on its right. */
export const FnCard: React.FC<{x: number; y: number; name: string; w?: number; h?: number; seal?: number; glow?: number; o?: number}> = ({x, y, name, w = 250, h = 150, seal = 1, glow = 0, o = 1}) => {
  const sx = lerp(x + 22, x + w - 22, (seal + 1) / 2), sy = y + h - 30;
  return (
    <g opacity={o}>
      {glow > 0 ? <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx={18} fill="none" stroke={AMBER_L} strokeWidth={6} opacity={glow * 0.8} /> : null}
      <rect x={x + 5} y={y + 8} width={w} height={h} rx={10} fill="#000" opacity={0.35} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill={CREAM} stroke={CREAM_D} strokeWidth={3} />
      <text x={x + 24} y={y + 42} fontFamily={mono} fontSize={24} fontWeight={700} fill="#5b3fa8">unsafe fn</text>
      <text x={x + 24} y={y + 82} fontFamily={mono} fontSize={30} fontWeight={700} fill="#2a5aa8">{name}</text>
      {[0, 1].map(i => <rect key={i} x={x + 24} y={y + 100 + i * 14} width={[120, 84][i]} height={6} rx={3} fill={INK2} opacity={0.5} />)}
      <g transform={`translate(${sx},${sy})`}>
        <path d="M-10,18 l-8,22 M10,18 l8,22" stroke="#a5262b" strokeWidth={9} strokeLinecap="round" />
        <circle r={26} fill="#a5262b" /><circle r={18} fill="none" stroke="#e05a5a" strokeWidth={3} /><path d="M-8,0 h16 M0,-8 v16" stroke="#e05a5a" strokeWidth={3} />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ S0401 A function with a contract
const GY = {g: 640, h: 300, cx: 1060, w: 200};
export const S0401: React.FC = () => {
  const S = useS();
  const gl = GY.cx - GY.w / 2;
  // the call: arrives at the gate, bumps, waits; goes through after the permit is clipped on
  const arrive = S.ease('call', 30);
  const bump = interpolate(S.f, [S.at('call', 26), S.at('call', 31), S.at('call', 40)], [0, 1, 0], CL);
  const through = S.on('keep', 40) ? smooth(cl01((S.f - S.at('keep', 40)) / 36)) : 0;
  const cx0 = path(S.f, [[S.at('call'), 640], [S.at('call', 30), 950]]);
  const tokX = through > 0 ? (through < 0.4 ? lerp(950, GY.cx, through / 0.4) : lerp(GY.cx, 1318, (through - 0.4) / 0.6)) : cx0 + 10 * bump;
  const tokY = through > 0 ? (through < 0.4 ? 600 : lerp(600, 440, (through - 0.4) / 0.6)) : 600;
  const open = S.ease('keep', 16, 30);
  // the permit: raised at the gate, printed, signed, then clipped to the left gatepost
  const raise = S.sp('says', 0, {damping: 16});
  const clip = S.ease('keep', 18, 22);
  const px = lerp(GY.cx - 170, gl - 210, clip), py = lerp(lerp(460, 320, raise), 380, clip), ps = lerp(1, 0.55, clip);
  const sealOut = S.ease('inside', 22);
  const glow = through >= 1 ? 0.6 + 0.4 * Math.sin((S.f - S.at('keep', 76)) / 5) * Math.exp(-(S.f - S.at('keep', 76)) / 40) : 0;
  const g = rustGeom(100, 716, 26);
  const fenceDraw = S.ease('own', 24);
  return (<>
    <H at="second" color={C.gold}>A function with a contract</H>
    <RustCard code={DANGEROUS} x={100} y={220} s={26} at="looks" border={C.violet} lineAt={[undefined, undefined, 'call', 'says', 'call', 'says']} hl={[{line: 0, at: 'front', color: C.violet, from: 0, to: 6}, {line: 4, at: 'call', color: C.red, from: 8, to: 20, out: 'says'}]} />
    <Svg>
      <rect x={640} y={GY.g - GY.h - 6} width={1220} height={GY.h + 6} rx={10} fill={rgba(AMBER, 0.12)} />
      <FnCard x={1434} y={GY.g - GY.h + 50} w={236} name="dangerous" seal={lerp(1, -1, sealOut)} glow={Math.max(glow, interpolate(S.f, [S.at('front'), S.at('front', 8), S.at('front', 34)], [0, 1, 0], CL))} />
      <ellipse cx={1250} cy={GY.g + 4} rx={640} ry={16} fill="#000" opacity={0.25} />
      <Fence x0={640} x1={1860} ground={GY.g} h={GY.h} gate={{cx: GY.cx, w: GY.w, open}} mesh={0.38} tint={STEEL} step={260} cell={22} />
      {S.on('says') ? <Permit x={px} y={py} s={ps} w={340} o={Math.min(1, raise * 1.5)} title="PERMIT TO WORK" lines={S.on('read') ? ['requirements:', 'see the documentation'] : []} sig={S.lin('keep', 20)} signer="the caller" clip={clip > 0.6} /> : null}
      {S.on('call') ? <g transform={`translate(${tokX},${tokY})`} opacity={S.ease('call', 10)}>
        <rect x={-106} y={-26} width={212} height={52} rx={26} fill="#1c1f26" stroke={C.gold} strokeWidth={3} />
        <text x={0} y={9} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.gold} textAnchor="middle">dangerous()</text>
      </g> : null}
    </Svg>
    {S.on('req') ? <Lab x={1260} y={226} s={28} c={C.text} o={S.ease('req', 14)}>requirements the compiler can't check</Lab> : null}
    {S.on('caller') ? <Lab x={1260} y={268} s={28} c={AMBER_L} o={S.ease('caller', 14)}>the caller must meet them</Lab> : null}
    <CompilerMessage text={E0133_DANGEROUS} x={100} y={716} s={22} at="msg" out="inside" />
    {S.on('msg') && !S.on('inside', 8) ? <Illus x={1490} y={724} t="output trimmed" o={S.ease('msg', 10) * (1 - S.lin('inside', 8))} /> : null}
    {/* inside an unsafe function: the body is safe by default */}
    <RustCard code={FN_BODY} x={100} y={716} s={26} at="inside" d={6} border={C.violet} />
    {fenceDraw > 0 ? <Svg><Fence x0={g.colX(3) - 6} x1={g.colX(7) + 6} ground={g.lineTop(1) + g.lh + 4} h={g.lh + 8} draw={fenceDraw} mesh={0.45} tint={AMBER} step={36} cell={9} barbed={false} /></Svg> : null}
    {fenceDraw > 0 ? <Lab x={g.colX(8) + 4} y={g.lineTop(1) + 4} s={26} c={AMBER_L} o={fenceDraw}>needs its own block</Lab> : null}
    {S.on('inside', 10) ? <Lab x={1434} y={GY.g + 22} s={26} c={C.dim} o={S.ease('inside', 12, 10)}>the seal faces callers</Lab> : null}
    <MsgLine t={WARN_FN_HEAD} x={100} y={892} at="warns" s={22} />
    {S.on('warns', 14) ? <Lab x={100} y={954} s={22} mono c={C.text} o={S.ease('warns', 12, 14)}><span style={{color: '#7fb4ff', fontWeight: 700}}>note</span>{WARN_FN_NOTE.slice(4)}</Lab> : null}
    {S.on('warns') ? <><Illus x={1224} y={900} t="for example" o={S.ease('warns', 10)} /><Illus x={1424} y={900} t="output trimmed" o={S.ease('warns', 10)} /></> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 One slice, two halves
const TW = 140, TG = 16, TX0 = 860, TY = 414, RY = 560;
const tileX = (i: number) => TX0 + i * (TW + TG);
export const S0402: React.FC = () => {
  const S = useS();
  const rule = S.ease('sam', 20);
  const one = S.ease('one', 16);
  const caretX = path(S.f, [[S.at('idx'), TX0 - 30], [S.at('idx', 34), tileX(3) - TG / 2]]);
  const caretO = S.ease('idx', 10);
  const lift = S.on('both') ? S.sp('both', 0, {damping: 13}) : 0;
  const before = S.ease('before', 14), from = S.ease('from', 14);
  const res = S.ease('res', 14);
  const cut = S.ease('both', 12);
  return (<>
    <H at="now" color={C.blue}>One slice, two halves</H>
    <RustCard code={SPLIT_USE} x={100} y={220} s={26} at="now" d={4} border={C.blue} hl={[{line: 4, at: 'sam', color: C.blue, from: 15, to: 27}, {line: 4, at: 'idx', color: C.gold, from: 28, to: 29}, {line: 6, at: 'res', color: C.blue}, {line: 7, at: 'res', color: C.teal}]} />
    <Svg>
      {/* the draughtsman's rule */}
      <g opacity={rule}>
        <rect x={TX0 - 50} y={RY} width={6 * (TW + TG) + 84} height={60} rx={6} fill="#c9ad7a" stroke="#8a6c3c" strokeWidth={3} />
        <rect x={TX0 - 50} y={RY} width={6 * (TW + TG) + 84} height={10} rx={4} fill="#e3cc9c" />
        {Array.from({length: 49}, (_, k) => <line key={k} x1={TX0 - 32 + k * 20} y1={RY + 60} x2={TX0 - 32 + k * 20} y2={RY + 60 - (k % 5 === 0 ? 24 : 12)} stroke="#5a4626" strokeWidth={2} />)}
      </g>
      {Array.from({length: 6}, (_, i) => {
        const left = i < 3, up = lift * 34, col = lift > 0.02 ? mix(C.gold, left ? C.blue : C.teal, cl01(lift * 1.4)) : C.gold;
        const hi = (left ? before : from) * (1 - cut);
        const dx = (left ? -1 : 1) * 14 * lift;
        return <g key={i} opacity={rule} transform={`translate(${dx},${-up})`}>
          <rect x={tileX(i) + 4} y={TY + 8} width={TW} height={TW} rx={14} fill="#000" opacity={0.3} />
          <rect x={tileX(i)} y={TY} width={TW} height={TW} rx={14} fill={mix('#22262e', left ? C.blue : C.teal, 0.12 * hi)} stroke={rgba(col, 0.6 + 0.4 * hi)} strokeWidth={4} />
          <text x={tileX(i) + TW / 2} y={TY + TW / 2 + 26} fontFamily={mono} fontSize={72} fontWeight={700} fill={col} textAnchor="middle">{i + 1}</text>
        </g>;
      })}
      {/* one slice: a single bracket over all six */}
      {one > 0 && cut < 1 ? <g opacity={one * (1 - cut)}><path d={`M${tileX(0)},${TY - 20} v-18 H${tileX(5) + TW} v18`} fill="none" stroke={C.text} strokeWidth={4} /></g> : null}
      {/* two pieces, each with its own handle */}
      {cut > 0 ? [0, 1].map(k => {
        const x0 = tileX(k * 3) + (k ? 14 : -14) * lift, x1 = tileX(k * 3 + 2) + TW + (k ? 14 : -14) * lift, y = TY - 34 * lift - 22, c = k ? C.teal : C.blue;
        return <g key={k} opacity={cut}><path d={`M${x0 + 20},${y} v-26 H${x1 - 20} v26`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" /></g>;
      }) : null}
      {/* the caret, the index */}
      {caretO > 0 ? <g transform={`translate(${caretX},${RY + 66})`} opacity={caretO}><polygon points="0,0 -18,30 18,30" fill={C.gold} /><text x={0} y={64} fontFamily={mono} fontSize={32} fontWeight={700} fill={C.gold} textAnchor="middle">3</text></g> : null}
    </Svg>
    {one > 0 && cut < 1 ? <Lab x={tileX(0)} w={6 * (TW + TG) - TG} center y={TY - 92} s={28} mono c={C.text} o={one * (1 - cut)}>one &amp;mut [i32]</Lab> : null}
    {before > 0 ? <Lab x={tileX(0)} w={3 * (TW + TG) - TG} center y={RY + 140} s={28} c={C.blue} o={before}>before the index</Lab> : null}
    {from > 0 ? <Lab x={tileX(3)} w={3 * (TW + TG) - TG} center y={RY + 140} s={28} c={C.teal} o={from}>from the index on</Lab> : null}
    {cut > 0 ? <><Lab x={tileX(0) - 14} w={3 * (TW + TG) - TG} center y={TY - 34 * lift - 96} s={30} mono c={C.blue} o={cut}>a</Lab><Lab x={tileX(3) + 14} w={3 * (TW + TG) - TG} center y={TY - 34 * lift - 96} s={30} mono c={C.teal} o={cut}>b</Lab></> : null}
    {res > 0 ? <OutLine x={TX0 - 50} y={800} t={SPLIT_USE_OUT} s={32} o={res} /> : null}
    {res > 0 ? <Illus x={TX0 + 560} y={812} t="for example" o={res} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 The plain attempt
const SH = {x: 1350, y: 236, w: 490, h: 330};
/** The slice as a flat hanging sheet: pinned along its top, six numbers printed across it. */
export const Sheet: React.FC<{x: number; y: number; w: number; h: number; sway?: number; seam?: number; o?: number}> = ({x, y, w, h, sway = 0, seam = 0, o = 1}) => {
  const hem = (k: number) => y + h + Math.sin(k * 1.3 + sway) * 6;
  const d = `M${x},${y} H${x + w} L${x + w + 4 * Math.sin(sway)},${hem(4)} Q${x + w * 0.75},${hem(3) + 8} ${x + w / 2},${hem(2)} T${x + 4 * Math.sin(sway)},${hem(0)} Z`;
  return (
    <g opacity={o}>
      <path d={d} fill="#000" opacity={0.3} transform="translate(8,10)" />
      <path d={d} fill="#e9e1cb" stroke="#bfb293" strokeWidth={2} />
      {Array.from({length: 5}, (_, k) => <line key={k} x1={x + (k + 1) * w / 6} y1={y + 6} x2={x + (k + 1) * w / 6} y2={y + h - 14} stroke="#cdbf9c" strokeWidth={2} strokeDasharray="6 6" />)}
      {Array.from({length: 6}, (_, k) => <text key={k} x={x + (k + 0.5) * w / 6} y={y + h * 0.56} fontFamily={mono} fontSize={56} fontWeight={700} fill={INK} textAnchor="middle">{k + 1}</text>)}
      {seam > 0 ? <path d={`M${x + 6},${y + h * 0.82} H${x + 6 + (w - 12) * seam}`} stroke={C.red} strokeWidth={6} strokeDasharray="14 6" /> : null}
      {/* the rod and its pins */}
      <rect x={x - 30} y={y - 16} width={w + 60} height={16} rx={8} fill={STEEL} /><rect x={x - 30} y={y - 16} width={w + 60} height={5} rx={3} fill={STEEL_L} opacity={0.7} />
      {Array.from({length: 7}, (_, k) => <circle key={k} cx={x + k * w / 6} cy={y + 4} r={6} fill={BRASS} stroke={dk(BRASS, 0.4)} strokeWidth={2} />)}
    </g>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const sheet = S.ease('plain', 20, 6);
  const pins = [S.ease('two', 16), S.ease('two', 16, 10)];
  const seam = S.ease('cant', 22);
  const g = rustGeom(100, 196, 22);
  const help = E0499.split('\n').slice(-1)[0];
  const body = E0499.split('\n').slice(0, -1).join('\n') + '\n\u200b'; // a blank last row the help line types into
  const mg = msgGeom(100, 486, 22);
  const hn = S.on('sug') ? Math.floor(help.length * S.lin('sug', 30)) : 0;
  const sugU = S.ease('sug', 14, 30);
  const sway = S.f / 22;
  const labelY = SH.y + SH.h + 44;
  const hemX = [SH.x + SH.w * 0.24, SH.x + SH.w * 0.76];
  return (<>
    <H at="plain" color={C.red}>The plain attempt</H>
    <RustCard code={SPLIT_SAFE} x={100} y={196} s={22} at="plain" border={C.blue} hl={[{line: 3, at: 'check', color: C.gold}, {line: 5, at: 'ret', color: C.blue}]} />
    <Svg>
      <Sheet x={SH.x} y={SH.y} w={SH.w} h={SH.h} sway={sway} seam={seam} o={sheet} />
      {/* two hem labels, both pinned into the one sheet */}
      {[0, 1].map(k => pins[k] > 0 ? <g key={k} opacity={pins[k]}>
        <line x1={hemX[k]} y1={SH.y + SH.h - 8} x2={hemX[k]} y2={labelY - 6 + (1 - pins[k]) * 30} stroke="#d9cfb4" strokeWidth={2.5} />
        <circle cx={hemX[k]} cy={SH.y + SH.h - 10} r={7} fill={BRASS} stroke={dk(BRASS, 0.4)} strokeWidth={2} />
      </g> : null)}
      {/* the second underline, on the code card */}
      {seam > 0 ? <line x1={g.colX(30)} y1={g.lineTop(5) + g.lh - 2} x2={lerp(g.colX(30), g.colX(36), seam)} y2={g.lineTop(5) + g.lh - 2} stroke={C.red} strokeWidth={4} strokeLinecap="round" /> : null}
    </Svg>
    {[0, 1].map(k => pins[k] > 0 ? <div key={k} style={{position: 'absolute', left: hemX[k] - 120, top: labelY + (1 - pins[k]) * 30, width: 240, textAlign: 'center', opacity: pins[k], fontFamily: mono, fontSize: 22, fontWeight: 700, color: C.text, background: '#1c1f26', border: `2px solid ${rgba(k ? C.teal : C.blue, 0.8)}`, borderRadius: 8, padding: '6px 0'}}>{k ? '&mut values[mid..]' : '&mut values[..mid]'}</div> : null)}
    {seam > 0 ? <Lab x={SH.x - 10} w={SH.w + 20} center y={labelY + 66} s={30} c={C.red} o={seam}>one sheet, borrowed twice</Lab> : null}
    <CompilerMessage text={body} x={100} y={486} s={22} w={Math.round(help.length * 22 * 0.6 + 72)} at="msg" stagger={2} />
    {hn > 0 ? <div style={{position: 'absolute', left: mg.colX(0), top: mg.lineTop(13), height: mg.lh, lineHeight: `${mg.lh}px`, fontFamily: mono, fontSize: 22, whiteSpace: 'pre'}}>{paintRustc(help.slice(0, hn), 'error')}</div> : null}
    {sugU > 0 ? <div style={{position: 'absolute', left: mg.colX(15), top: mg.lineTop(13) + mg.lh - 4, width: (mg.colX(38) - mg.colX(15)) * sugU, height: 3, background: C.gold, borderRadius: 2}} /> : null}
  </>);
};
