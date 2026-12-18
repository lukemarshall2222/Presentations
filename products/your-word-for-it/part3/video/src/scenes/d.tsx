// "Types with no fixed size": a type with no size, traits too, Sized unless you say otherwise. (S0302 is in d2.tsx.)
import React from 'react';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, Svg, H, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus, Lab, Badge, Tick} from '../motifs';
import {PAPER, INK, BRASS, BRASS_D, STRC, TICKC, mono, lerp, smooth, dk, lt, wob, Tx, Pr, useUid, BoltTicket} from '../world';
import {STR_VARS, STR_MSG, SHOW_DYN, SHOW_DYN_SIG, SHOW_BARE_SIG, DYN_OUT, BARE_HEAD, GEN_SIZED, GEN_CALL, GEN_MSG_TRIM, GEN_UNSIZED, GEN_OUT, CLONE_HEAD} from '../code';

// ------------------------------------------------------------------ S0301 A type with no size
const BX = 32, BG = 5;                    // one byte: a 26 px square and a 4 px gap
const RY = 540;                           // the memory row
const VES = [{cx: 1350, bytes: 12, text: '"Hello there!"'}, {cx: 1680, bytes: 15, text: '"How\'s it going?"'}];
const VT = 214, VH = 360, VW = 150, PB = VH / 16;   // vessels: top, inner height (16 bytes), inner width, px per byte
/** A row of byte squares from x, n bytes long. */
const Bytes: React.FC<{x: number; n: number; c: string; fill?: number; dash?: boolean; o?: number}> = ({x, n, c, fill = 1, dash, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: Math.max(0, Math.round(n))}, (_, i) => <rect key={i} x={x + i * (BX + BG)} y={RY} width={BX} height={BX + 10} rx={4} fill={dash ? 'none' : rgba(c, 0.22 * fill)} stroke={c} strokeWidth={2} strokeDasharray={dash ? '5 4' : undefined} />)}
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const id = useUid();
  const cells = [{x: 100, n: 4, name: 'a: i32', v: '7'}, {x: 270, n: 4, name: 'b: i32', v: '42'}, {x: 440, n: 4, name: 'c: i32', v: '-3'}];
  const STRX = 610;
  const cellIn = (k: number) => S.on('mem') ? smooth(S.lin('mem', 14, k * 6)) : 0;
  const same = S.on('same') ? S.ease('same', 14) : 0;
  const strIn = S.on('str') ? S.ease('str', 14) : 0;
  const wobN = 4 + 6 * (0.5 + 0.5 * Math.sin((S.f - S.at('str')) * 0.12));      // the str cell can't decide its width
  // pouring: the level keeps changing while text is typed, then settles at 12, and the second at 15
  const pourA = S.on('typed') && !S.on('twelve', 6);
  const lvA = !S.on('typed') ? 0 : !S.on('twelve') ? 6 + 4 * Math.sin((S.f - S.at('typed')) * 0.09) + 2.5 * Math.sin((S.f - S.at('typed')) * 0.23) : lerp(6 + 4 * Math.sin((S.at('twelve') - S.at('typed')) * 0.09) + 2.5 * Math.sin((S.at('twelve') - S.at('typed')) * 0.23), 12, S.ease('twelve', 16));
  const pourB = S.on('twelve', 12) && !S.on('fifteen', 6);
  const lvB = !S.on('twelve', 12) ? 0 : !S.on('fifteen') ? 5 + 3.5 * Math.sin((S.f - S.at('twelve', 12)) * 0.13) + Math.min(4, (S.f - S.at('twelve', 12)) * 0.12) : lerp(5 + 3.5 * Math.sin((S.at('fifteen') - S.at('twelve', 12)) * 0.13) + Math.min(4, (S.at('fifteen') - S.at('twelve', 12)) * 0.12), 15, S.ease('fifteen', 16));
  const lv = [lvA, lvB], pour = [pourA, pourB];
  const vesIn = S.on('typed', -10) ? S.ease('typed', 16, -10) : 0;
  // offered to the str cell: neither fits
  const offer = (k: number) => S.on('cant', k * 14) ? smooth(S.lin('cant', 16, k * 14)) : 0;
  const bad = S.on('cant', 30) ? S.ease('cant', 10, 30) : 0;
  const fx0 = VES[0].cx - VW / 2 - 10, fw = VES[1].cx - VES[0].cx + VW + 20;
  const clip = VES.map(v => { const top = VT + VH - lv[VES.indexOf(v)] * PB; return `M${v.cx - VW / 2 - fx0},${top - VT} H${v.cx + VW / 2 - fx0} V${VH} H${v.cx - VW / 2 - fx0} Z`; }).join(' ');
  return (<>
    <H at="back" color={C.teal}>A type with no size</H>
    <RustCard code={STR_VARS} x={100} y={262} s={28} at="back" hl={[{line: 0, at: 'cant', from: 8, to: 11, color: C.red}, {line: 1, at: 'cant', from: 8, to: 11, color: C.red}]} />
    {/* memory: equal cells for equal types */}
    <Svg>
      {cells.map((c, k) => cellIn(k) > 0 ? <g key={k} opacity={cellIn(k)}>
        <Bytes x={c.x} n={c.n} c={C.teal} fill={same} />
        {/* the value sits on a solid chip, so the byte walls don't run through it */}
        {same > 0 ? <rect x={c.x + (c.n * (BX + BG) - BG) / 2 - (c.v.length * 15 + 22) / 2} y={RY + 5} width={c.v.length * 15 + 22} height={32} rx={7} fill={R.code} stroke={rgba(C.gold, 0.55)} strokeWidth={1.5} opacity={same} /> : null}
        {same > 0 ? <g opacity={same}><line x1={c.x} y1={RY + 50} x2={c.x + c.n * (BX + BG) - BG} y2={RY + 50} stroke={C.dim} strokeWidth={2} /><Tx x={c.x + (c.n * (BX + BG) - BG) / 2} y={RY + 76} s={20} c={C.dim}>4 bytes</Tx></g> : null}
      </g> : null)}
      {strIn > 0 ? <Bytes x={STRX} n={S.on('cant') ? 0 : wobN} c={C.gold} dash o={strIn * (1 - offer(0))} /> : null}
      {/* the two lengths offered to the str cell */}
      {[0, 1].map(k => offer(k) > 0 ? <g key={k} transform={`translate(0,${(1 - offer(k)) * -60 + k * 50})`} opacity={offer(k)}>
        <Bytes x={STRX} n={VES[k].bytes} c={bad > 0 ? C.red : C.gold} fill={0.6} />
      </g> : null)}
    </Svg>
    {cells.map((c, k) => <Lab key={k} x={c.x} y={RY - 40} s={22} mono c={R.ident} o={cellIn(k)}>{c.name}</Lab>)}
    {cells.map((c, k) => <Lab key={'v' + k} x={c.x} y={RY + 6} w={c.n * (BX + BG) - BG} center s={24} mono c={C.gold} o={same}>{c.v}</Lab>)}
    <Lab x={STRX} y={RY - 40} s={22} mono c={bad > 0 ? C.red : R.ident} o={strIn}>s1: str</Lab>
    <Lab x={100} y={RY + 96} s={26} c={C.dim} o={S.ease('most', 12) * (1 - S.lin('str', 10))}>most types: one fixed size</Lab>
    <Lab x={STRX + 130} y={RY - 40} s={22} c={C.gold} o={strIn * (1 - S.lin('cant', 8))}>? bytes</Lab>
    {/* the measuring vessels, filled with text as a liquid */}
    {vesIn > 0 ? <div style={{position: 'absolute', inset: 0, opacity: vesIn}}>
      <div style={{position: 'absolute', left: fx0, top: VT, width: fw, height: VH, clipPath: `path('${clip}')`}}>
        <Fx w={fw} h={VH} effects={[liquidContours({firstColor: STRC, secondColor: '#a8741f', spacing: 26, scale: 220, complexity: 0.4, smoothness: 0.8, seed: 11, offsetY: (S.f - S.at('typed')) * 0.6, phase: 3.23 + (S.f - S.at('typed')) * 0.035})]}>
          <div style={{position: 'absolute', inset: 0, background: STRC}} />
        </Fx>
      </div>
      <Svg>
        <defs><linearGradient id={id + 'g'} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity={0.22} /><stop offset="0.2" stopColor="#fff" stopOpacity={0.05} /><stop offset="0.8" stopColor="#fff" stopOpacity={0.02} /><stop offset="1" stopColor="#fff" stopOpacity={0.16} /></linearGradient></defs>
        {VES.map((v, k) => (
          <g key={k}>
            {/* stream while pouring */}
            {pour[k] ? <path d={`M${v.cx},${VT + 14} C${v.cx - 2},${VT + 60} ${v.cx + 6 * Math.sin(S.f * 0.4)},${VT + 200} ${v.cx},${VT + VH - lv[k] * PB}`} stroke={STRC} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.9} /> : null}
            {/* glass */}
            <rect x={v.cx - VW / 2} y={VT} width={VW} height={VH} fill={`url(#${id}g)`} stroke="#cfe3f0" strokeOpacity={0.7} strokeWidth={3} />
            <rect x={v.cx - VW / 2 - 18} y={VT + VH} width={VW + 36} height={16} rx={5} fill="#cfe3f0" opacity={0.35} />
            <path d={`M${v.cx - VW / 2 - 8},${VT} H${v.cx + VW / 2 + 8}`} stroke="#cfe3f0" strokeOpacity={0.7} strokeWidth={4} strokeLinecap="round" />
            {Array.from({length: 17}, (_, i) => <line key={i} x1={v.cx + VW / 2} y1={VT + VH - i * PB} x2={v.cx + VW / 2 - (i % 4 ? 10 : 22)} y2={VT + VH - i * PB} stroke="#cfe3f0" strokeOpacity={0.75} strokeWidth={2} />)}
            {[4, 8, 12, 16].map(i => <Tx key={i} x={v.cx + VW / 2 + 12} y={VT + VH - i * PB + 7} s={20} a="start" c={C.dim}>{String(i)}</Tx>)}
            {/* the spout it's poured from */}
            <path d={`M${v.cx - 50},${VT - 38} L${v.cx + 50},${VT - 38} L${v.cx + 11},${VT - 4} L${v.cx + 11},${VT + 14} L${v.cx - 11},${VT + 14} L${v.cx - 11},${VT - 4} Z`} fill={BRASS} stroke={BRASS_D} strokeWidth={2} />
            <path d={`M${v.cx - 44},${VT - 34} L${v.cx + 44},${VT - 34}`} stroke={lt(BRASS, 0.4)} strokeWidth={3} />
          </g>
        ))}
      </Svg>
      {VES.map((v, k) => <Lab key={k} x={v.cx - 160} y={VT + VH + 26} w={320} center s={24} mono c={R.str} o={k === 0 ? S.ease('typed', 12) : S.ease('twelve', 12, 12)}>{v.text}</Lab>)}
      {VES.map((v, k) => <Lab key={'b' + k} x={v.cx - 160} y={VT + VH + 62} w={320} center s={26} c={C.gold} o={S.ease(k ? 'fifteen' : 'twelve', 12, 12)}>{v.bytes} bytes</Lab>)}
      <Lab x={VES[0].cx - VW / 2 - 225} y={VT - 22} s={22} c={C.dim} o={S.ease('typed', 12) * (1 - S.lin('twelve', 12))}>what a user typed</Lab>
    </div> : null}
    {bad > 0 ? <Tick x={STRX + 15 * (BX + BG) + 12} y={RY + 40} at="cant" d={30} cross s={44} /> : null}
    {S.on('cant', 20) ? <CompilerMessage text={STR_MSG} x={100} y={706} s={22} at="cant" d={20} /> : null}
    <Illus x={100} y={930} t="output trimmed" o={S.ease('cant', 10, 26)} />
    <Lab x={356} y={928} s={28} c={C.teal} o={S.ease('dst', 14)}>str: a dynamically sized (unsized) type</Lab>
  </>);
};

// ------------------------------------------------------------------ S0303 Traits too
const TK = [{x: 1000, v: '5', ty: 'i32'}, {x: 1420, v: '"five"', ty: '&str'}];
const TY = 300, TW = 380, TH = 140;
export const S0303: React.FC = () => {
  const S = useS();
  const tIn = S.on('ptr') ? S.sp('ptr', 0, {damping: 13}) : 0;
  const flip = S.on('amp') ? smooth(S.lin('amp', 18)) : 0;
  const fall = S.on('bare', 24) ? S.lin('bare', 30, 24) : 0;
  const glowA = S.on('addr') && !S.on('meth') ? S.ease('addr', 8) : 0, glowM = S.on('meth') && !S.on('today') ? S.ease('meth', 8) : 0;
  // rubbing out "dyn " from the signature
  const sig = SHOW_DYN_SIG, k = sig.indexOf('dyn '), pre = sig.slice(0, k), post = sig.slice(k + 4);
  if (pre + post !== SHOW_BARE_SIG) throw new Error('S0303: rubbing out dyn must give SHOW_BARE_SIG');
  const rub = S.on('bare') ? smooth(S.lin('bare', 22)) : 0;
  const s = 30, cw = s * 0.6;
  return (<>
    <H at="met" color={C.teal}>Traits too</H>
    {S.on('dyn') ? <div style={{position: 'absolute', left: 100, top: 196, opacity: S.ease('dyn', 10)}}><Badge t="dyn Trait" color={C.violet} s={30} /></div> : null}
    <Lab x={330} y={202} s={26} c={C.dim} o={S.ease('some', 12)}>a value of some type that has the trait</Lab>
    {S.on('dyn') && !S.on('bare') ? <RustCard code={SHOW_DYN} x={100} y={262} s={s} at="dyn" d={8} hl={[{line: 0, at: 'amp', from: 14, to: 26, color: C.teal}, {line: 0, at: 'today', from: 15, to: 18, color: C.gold}]} /> : null}
    {/* after: the signature with dyn rubbed out */}
    {S.on('bare') ? <div style={{position: 'absolute', left: 100, top: 262, width: (sig.length) * cw + 72, height: 3 * s * 1.5 + 44, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.red, 0.5)}`, borderTop: `5px solid ${C.red}`}}>
      <div style={{position: 'absolute', left: 32, top: 22, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, whiteSpace: 'pre', color: R.ident, display: 'flex'}}>
        <span><Pr t={pre} /></span>
        <span style={{display: 'inline-block', width: 4 * cw * (1 - rub), overflow: 'hidden', opacity: 1 - rub, position: 'relative'}}><Pr t="dyn " /><span style={{position: 'absolute', left: 0, top: '45%', width: `${Math.min(1, rub * 3) * 100}%`, height: 4, background: C.red}} /></span>
        <span><Pr t={post} /></span>
      </div>
      <div style={{position: 'absolute', left: 32, top: 22 + s * 1.5, fontFamily: mono, fontSize: s, lineHeight: `${s * 1.5}px`, whiteSpace: 'pre', opacity: 0.5}}><Pr t={SHOW_DYN.split('\n')[1]} />{'\n'}<Pr t={SHOW_DYN.split('\n')[2]} /></div>
    </div> : null}
    {/* two values, each hung from a ticket */}
    {TK.map((t, i) => {
      const vIn = S.on('some', i * 10) ? S.sp('some', i * 10, {damping: 12}) : 0;
      const drop = fall * fall * 440, rot = fall * (i ? 9 : -8);
      const cx = t.x + TW / 2;
      return (
        <React.Fragment key={i}>
          {tIn > 0 ? <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${fall * (i ? 60 : -60)}px,${drop}px) rotate(${rot}deg)`, transformOrigin: `${cx}px ${TY}px`, opacity: Math.min(1, tIn * 2)}}>
            <BoltTicket x={t.x} y={TY - (1 - tIn) * 80} w={TW} h={TH} flip={flip} vals={[undefined, undefined]} sizes={S.on('sixteen') && i === 0 ? S.ease('sixteen', 12) : 0} />
            {fall <= 0 ? <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><line x1={cx} y1={TY + TH} x2={cx} y2={560} stroke={BRASS_D} strokeWidth={3} /></svg> : null}
          </div> : null}
          {(glowA > 0 || glowM > 0) && i === 0 ? <div style={{position: 'absolute', left: t.x + (glowM > 0 ? TW / 2 : 0) - 4, top: TY - 4, width: TW / 2 + 8, height: TH + 8, borderRadius: 12, border: `4px solid ${glowM > 0 ? C.violet : C.teal}`, opacity: Math.max(glowA, glowM)}} /> : null}
          {vIn > 0 ? <div style={{position: 'absolute', left: cx - 90, top: 560 + (1 - vIn) * 40, width: 180, height: 90, opacity: Math.min(1, vIn * 2), transform: `rotate(${wob(S.f, S.at('bare', 24), 6, 0.7, 0.06)}deg)`, transformOrigin: '90px 0px'}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: PAPER, border: `2px solid ${dk(PAPER, 0.3)}`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: i ? '#2e6b3a' : '#8a5a00'}}>{t.v}</div>
          </div> : null}
          <Lab x={cx - 90} y={668} w={180} center s={22} mono c={C.dim} o={S.ease('some', 10, 20 + i * 10) * (1 - S.lin('ptr', 10))}>{t.ty}</Lab>
        </React.Fragment>
      );
    })}
    {S.on('sixteen') ? <TerminalCard x={100} y={500} s={24} at="sixteen" cmdAt={S.at('sixteen', 2)} lines={DYN_OUT.split('\n').map((t, i) => ({t, at: 'sixteen', d: 14 + i * 6}))} /> : null}
    <Illus x={100} y={460} t="for example" o={S.ease('dyn', 10, 8)} />
    {S.on('msg') ? <CompilerMessage text={BARE_HEAD} x={100} y={800} s={26} at="msg" /> : null}
    <Illus x={100} y={760} t="output trimmed" o={S.ease('msg', 10)} />
  </>);
};

// ------------------------------------------------------------------ S0304 Sized, unless you say otherwise
const SS = 40, SCW = SS * 0.6;            // the big signature
export const S0304: React.FC = () => {
  const S = useS();
  // GEN_SIZED = "fn generic<T>(t: &T) {"; the bound sits right after the T in <T>
  const tAt = GEN_SIZED.indexOf('<T>') + 2;
  const a = GEN_SIZED.slice(0, tAt), b = GEN_SIZED.slice(tAt);
  if (a + ': ?Sized' + b !== GEN_UNSIZED) throw new Error('S0304: GEN_UNSIZED must be GEN_SIZED with ": ?Sized" after T');
  const quiet = S.on('quiet') ? S.ease('quiet', 20) : 0;
  const red = S.on('refuse', 30) ? S.ease('refuse', 10, 30) : 0;
  const qm = S.on('qm') ? smooth(S.lin('qm', 18)) : 0;
  const boundW = (qm > 0.5 ? ': ?Sized' : ': Sized').length * SCW * quiet;
  const boundC = qm > 0.5 ? C.teal : red > 0 ? C.red : C.slate;
  const X0 = 100, Y0 = 290;
  // things passing through T, with their sizes
  const pass = [{t: '5', cue: 'num', out: 0, c: C.gold}, {t: '"hello"', cue: 'text', out: 1, c: R.str}, {t: '"How\'s it going?"', cue: 'text', d: 22, out: 2, c: R.str}];
  const tx = X0 + 24 + tAt * SCW - SCW / 2;
  const sizedTypes = ['i32', 'bool', 'char', '[u8; 4]'];
  return (<>
    <H at="track" color={C.teal}>Sized, unless you say otherwise</H>
    {/* types of known size get the trait automatically */}
    <div style={{position: 'absolute', left: 100, top: 204, display: 'flex', gap: 18, alignItems: 'center', opacity: S.ease('auto', 12) * (1 - S.lin('ours', 12)) }}>
      {sizedTypes.map((t, i) => <div key={t} style={{opacity: S.ease('auto', 10, i * 5)}}><Badge t={`${t}: Sized`} color={C.teal} s={30} /></div>)}
    </div>
    {S.on('track') ? <div style={{position: 'absolute', left: 100, top: 196, opacity: S.ease('track', 10) * (1 - S.lin('auto', 8))}}><Badge t="trait Sized" color={C.violet} s={28} /></div> : null}
    {/* drawn before the signature card, so anything crossing it passes behind the card, not over its code */}
    {/* the call that's refused */}
    {S.on('ours') ? <RustCard code={GEN_CALL} x={100} y={460} s={28} at="ours" hl={[{line: 0, at: 'refuse', from: 8, to: 15, color: C.red, out: 'qm'}]} /> : null}
    <Illus x={484} y={490} t="for example" o={S.ease('ours', 10)} />
    {S.on('refuse') && !S.on('qm', 12) ? (() => { const p = smooth(S.lin('refuse', 26)); return <div style={{position: 'absolute', left: lerp(100 + 32 + 8 * 16.8, tx - 60, p), top: lerp(460 + 22, Y0 - 50, p) - Math.sin(p * Math.PI) * 60, opacity: 1 - S.lin('qm', 10)}}><Badge t={'"hello"'} color={red > 0 ? C.red : R.str} s={26} /></div>; })() : null}
    {/* after the fix: a number and two texts pass through */}
    {pass.map((p, i) => {
      if (!S.on(p.cue, p.d ?? 0)) return null;
      const q = smooth(S.lin(p.cue, 22, p.d ?? 0));
      return <div key={i} style={{position: 'absolute', left: lerp(1500, tx - 40, q), top: lerp(470, Y0 - 50, smooth(S.lin(p.cue, 10, p.d ?? 0))) + (q >= 1 ? -Math.min(1, (S.f - S.at(p.cue, (p.d ?? 0) + 22)) / 10) * 40 : 0), opacity: q < 1 ? 1 : 1 - Math.min(1, (S.f - S.at(p.cue, (p.d ?? 0) + 22)) / 10)}}><Badge t={p.t} color={p.c} s={26} /></div>;
    })}
    {/* the signature, with the bound the compiler reads into it */}
    <div style={{position: 'absolute', left: X0, top: Y0, padding: '20px 24px', borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, opacity: S.ease('quiet', 12, -60), fontFamily: mono, fontSize: SS, whiteSpace: 'pre', color: R.ident, display: 'flex', boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      <span><Pr t={a} /></span>
      <span style={{display: 'inline-block', width: boundW, overflow: 'hidden', color: boundC, opacity: quiet * (qm > 0 && qm < 1 ? Math.abs(qm - 0.5) * 2 : 1), fontStyle: qm > 0.5 ? 'normal' : 'italic'}}>{qm > 0.5 ? ': ?Sized' : ': Sized'}</span>
      <span><Pr t={b} /></span>
      {S.on('ptr') ? <span style={{position: 'absolute', left: 24 + (a.length + (qm > 0.5 ? 8 : 0) + b.indexOf('&')) * SCW - 4, top: 14, width: 2 * SCW + 8, height: SS * 1.5, borderRadius: 8, border: `3px solid ${C.gold}`, opacity: S.ease('ptr', 10)}} /> : null}
    </div>
    <Lab x={X0} y={Y0 + 110} s={24} c={C.dim} o={quiet * (1 - S.lin('qm', 10))}>as the compiler reads it</Lab>
    <Lab x={X0} y={Y0 + 110} s={26} c={C.teal} o={S.ease('may', 12)}>T may or may not be sized: so only behind a pointer</Lab>
    <Lab x={760} y={488} s={26} c={C.red} o={S.ease('strq', 12) * (1 - S.lin('qm', 10))}>T would be str, and str isn't Sized</Lab>
    {S.on('refuse', 40) ? <div style={{opacity: 1 - S.lin('qm', 12, 30)}}><CompilerMessage text={GEN_MSG_TRIM} x={100} y={612} s={22} at="refuse" d={40} faded={S.on('sugg') ? [0, 1, 2] : []} /></div> : null}
    <Illus x={100} y={566} t="output trimmed" o={S.ease('refuse', 10, 40) * (1 - S.lin('qm', 12, 30))} />
    {S.on('num') ? <TerminalCard x={100} y={600} s={26} at="num" cmdAt={S.at('num', -14)} rows={4} lines={GEN_OUT.split('\n').map((t, i) => ({t, at: pass[i].cue, d: (pass[i].d ?? 0) + 24}))} /> : null}
    {S.on('only') ? <CompilerMessage text={CLONE_HEAD} x={760} y={880} s={22} at="only" /> : null}
    <Illus x={760} y={840} t="for example" o={S.ease('only', 10)} />
  </>);
};
