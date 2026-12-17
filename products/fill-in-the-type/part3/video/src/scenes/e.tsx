// "The whole program", "All three at once" and the close.
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRust, paintRustc} from '../rustkit';
import {Fx, Lab, Illus} from '../motifs';
import {R} from '../palette';
import {W, mono, Corridor, OnAir, Strip, Defs, useE} from '../world';
import {wrapAt} from './b';
import {STATIC, H_STATIC, H_OWNED, MAKE, ALL3, O_ALL3, VALID, LONGEST_SIG} from '../code';

// ------------------------------------------------------------------ S0901 The whole program
export const S0901: React.FC = () => {
  const S = useS(); const e = useE();
  const CX = 90, CW = 1740, CY = 520, CH = 124;
  const run = e('whole', 46);
  const X = 100, Y = 236, s = 38, g = rustGeom(X, Y, s);
  const set = S.on('stored') ? S.sp('stored', 0, {damping: 15, stiffness: 90}) : 0;
  const sug = e('sug', 12), fix = e('fix', 16);
  // shorter programmes, coming and going above the carrier
  const prog = [{l: "'a", c: C.orange, a: 0.1, b: 0.36, t0: 20, t1: 190}, {l: "'b", c: C.slate, a: 0.44, b: 0.62, t0: 60, t1: 230}, {l: "'a", c: C.orange, a: 0.68, b: 0.93, t0: 110, t1: 280}];
  const str = '"I have a static lifetime."', sw = str.length * 0.6;
  const from = [g.colX(22), g.lineY(0)], to = [CX + CW / 2 - (sw * 38) / 2, CY + CH / 2];
  return (<>
    <H color={C.orange}><span style={{fontFamily: mono, color: C.orange, fontSize: 56}}>'static</span>: the whole run</H>
    <RustCard code={STATIC} x={X} y={Y} s={s} at="name" hl={[{line: 0, at: 'name', d: 12, from: 8, to: 15, color: C.orange}, {line: 0, at: 'lit', from: 22, to: 49, color: C.gold}]} />
    {S.on('whole') ? <>
      {prog.map((p, i) => {
        const t = S.f - S.at('whole') - p.t0, w = (p.b - p.a) * CW;
        const inn = interpolate(t, [0, 34], [0, 1], CL), out = interpolate(t, [p.t1 - p.t0, p.t1 - p.t0 + 30], [0, 1], CL);
        return inn > 0 && out < 1 ? <div key={i} style={{position: 'absolute', left: CX + p.a * CW + w * out, top: CY - 100, width: w * (inn - out), height: 66, borderRadius: 10, background: `linear-gradient(180deg, ${p.c}, ${rgba(p.c, 0.75)})`, overflow: 'hidden', textAlign: 'center', lineHeight: '62px', fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.bg}}>{p.l}</div> : null;
      })}
      <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH}}>
        <Fx w={CW} h={CH} effects={[waves({colors: [C.orange, '#8a4f2c'], direction: 'vertical', thickness: 15, gap: 0, amplitude: 13, wavelength: 124, offset: -S.f * 1.6, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: CW * run, height: CH, background: '#14161b'}} />
        </Fx>
      </div>
      <Svg>
        <path d={`M${CX},${CY + CH + 26} H${CX + CW * run}`} stroke={C.text} strokeWidth={5} /><path d={`M${CX},${CY + CH + 12} v28`} stroke={C.text} strokeWidth={5} />
        <path d={`M${CX + CW},${CY + CH + 12} v28`} stroke={C.text} strokeWidth={5} opacity={interpolate(run, [0.9, 1], [0, 1], CL)} />
      </Svg>
      <Lab x={CX} y={CY + CH + 44} s={28} c={C.text}>start</Lab><Lab x={CX + CW - 80} y={CY + CH + 44} w={80} style={{textAlign: 'right'}} s={28} c={C.text} o={interpolate(run, [0.9, 1], [0, 1], CL)}>end</Lab>
      <Lab x={CX + 200} y={CY + CH + 44} w={CW - 400} center s={28} c={C.dim} o={e('whole', 16, 30)}>one run of the program</Lab>
    </> : null}
    {set > 0 ? <div style={{position: 'absolute', left: from[0] + (to[0] - from[0]) * set - 26, top: from[1] + (to[1] - from[1]) * set - 37, height: 74, lineHeight: '68px', padding: '0 26px', borderRadius: 14, background: '#1d1a12', border: `3px solid ${C.gold}`, fontFamily: mono, fontSize: 38, fontWeight: 700, color: R.str, whiteSpace: 'pre', boxShadow: '0 14px 30px rgba(0,0,0,0.5)', boxSizing: 'border-box'}}>{str}</div> : null}
    {sug > 0 ? <>
      <RustCard code={MAKE} x={90} y={762} s={22} at="sug" w={684} />
      <Illus x={90} y={956} t="for example" o={sug} />
      <Illus x={800} y={974} t="output trimmed" o={e('think', 12, 10)} />
      {[[H_STATIC, 'sug', 14, 762, 1 - 0.68 * e('think', 18)], [H_OWNED, 'think', 8, 898, 0.6 + 0.4 * fix]].map(([t, k, d, y, o], i) => S.on(k as string, d as number) ? (
        <div key={i} style={{position: 'absolute', left: 800, top: y as number, width: 1030, boxSizing: 'border-box', opacity: e(k as string, 12, d as number) * (o as number), borderRadius: 14, background: R.term, border: `${i && fix > 0.5 ? 4 : 2}px solid ${i && fix > 0.5 ? C.green : rgba(C.slate, 0.4)}`, padding: i ? '16px 24px' : '14px 24px', fontFamily: mono, fontSize: 24, lineHeight: 1.45, whiteSpace: 'pre'}}>
          {wrapAt(t as string, 70, 6).split('\n').map((l, j) => <div key={j}>{j === 0 ? paintRustc(l, 'error') : l}</div>)}
        </div>) : null)}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S1001 Type, bound and lifetime
export const S1001: React.FC = () => {
  const S = useS(); const e = useE();
  const X = 100, Y = 232, s = 31;
  const g = rustGeom(X, Y, s);
  const bands = [{k: 'life', l: "'a", c: C.orange, t: 'a lifetime'}, {k: 'type', l: 'T', c: C.teal, t: 'a type'}, {k: 'bound', l: 'Display', c: C.gold, t: 'a promise'}];
  const EX = 1000, EY = 232, EW = 820, EH = 480;
  return (<>
    <H color={C.teal}>Everything in one signature</H>
    <RustCard code={ALL3} x={X} y={Y} s={s} w={850} at="all" hl={[
      {line: 0, at: 'life', from: 32, to: 34, color: C.orange}, {line: 1, at: 'life', d: 5, from: 8, to: 10, color: C.orange}, {line: 2, at: 'life', d: 10, from: 8, to: 10, color: C.orange}, {line: 4, at: 'life', d: 15, from: 6, to: 8, color: C.orange},
      {line: 0, at: 'type', from: 36, to: 37, color: C.teal}, {line: 3, at: 'type', d: 6, from: 9, to: 10, color: C.teal}, {line: 6, at: 'type', d: 12, from: 4, to: 5, color: C.teal},
      {line: 5, at: 'bound', color: C.gold, from: 0, to: 5}, {line: 6, at: 'bound', d: 4, color: C.gold, from: 7, to: 14}, {line: 8, at: 'bound', d: 10, color: C.gold, from: 28, to: 33}]} />
    {S.on('list') ? <div style={{position: 'absolute', left: g.colX(31) - 2, top: g.lineTop(0) - 2, width: g.cw * 7 + 4, height: g.lh + 4, border: `4px solid ${C.text}`, borderRadius: 10, boxSizing: 'border-box', opacity: e('list', 12), boxShadow: `0 0 ${34 * e('list', 20)}px ${rgba(C.text, 0.55)}`}} /> : null}
    {/* a three-band equalizer */}
    <In at="all" d={8} x={EX} y={EY} w={EW} h={EH} from="right">
      <svg width={EW} height={EH} style={{overflow: 'visible'}}>
        <Defs id="eq" />
        <rect width={EW} height={EH} rx={22} fill="url(#eq-dark)" stroke={W.metalD} strokeWidth={5} /><rect x={0} y={0} width={26} height={EH} rx={12} fill="url(#eq-wood)" /><rect x={EW - 26} y={0} width={26} height={EH} rx={12} fill="url(#eq-wood)" />
        {bands.map((b, i) => {
          const p = S.on(b.k) ? S.sp(b.k, 0, {damping: 13, stiffness: 90}) : 0, cx = 160 + i * 250, t0 = 56, t1 = 356, y = t1 - (t1 - t0 - 10) * p;
          return <g key={i}>
            <rect x={cx - 7} y={t0 - 10} width={14} height={t1 - t0 + 30} rx={7} fill="#08090c" />{Array.from({length: 11}, (_, k) => <line key={k} x1={cx - 48} x2={cx - 26} y1={t0 + k * 30} y2={t0 + k * 30} stroke={W.metalD} strokeWidth={3} />)}
            {Array.from({length: 11}, (_, k) => { const on = t1 - k * 30 >= y - 4; const wob = S.on('call') ? 0.75 + 0.25 * Math.sin(S.f / 5 + k + i * 2) : 1; return <rect key={k} x={cx + 50} y={t1 - k * 30 - 10} width={46} height={20} rx={4} fill={b.c} opacity={on && p > 0.05 ? wob : 0.1} />; })}
            <rect x={cx - 42} y={y - 22} width={84} height={46} rx={9} fill="url(#eq-metal)" stroke="#14161b" strokeWidth={4} /><rect x={cx - 42} y={y - 2} width={84} height={6} fill={b.c} />
            <text x={cx + 24} y={420} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={38} fill={b.c} opacity={0.35 + 0.65 * Math.min(1, p)}>{b.l}</text><text x={cx + 24} y={456} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={25} fill={C.dim} opacity={Math.min(1, p)}>{b.t}</text>
          </g>; })}
      </svg>
    </In>
    <TerminalCard x={EX} y={752} s={30} w={EW} at="call" lines={[{t: O_ALL3[0], at: 'call', d: 34}, {t: O_ALL3[1], at: 'give', d: 8}]} />
    <Illus x={EX + 620} y={806} t="for example" o={e('call', 12, 10)} />
    <Lab x={X} y={856} w={850} center s={32} c={C.text} wt={600} o={e('list', 14)}>declared in the same list: both are generic parameters</Lab>
  </>);
};

// ------------------------------------------------------------------ S1101 Close
export const S1101: React.FC = () => {
  const S = useS(); const e = useE();
  const X = 420, Y = 270, s = 44, g = rustGeom(X, Y, s);
  const a = e('some', 18) * (1 - e('which', 12)), b = e('which', 16, 8) * (1 - e('check', 14)), c = e('check', 22, 6) * (1 - e('end', 20)), end = e('end', 24, 8);
  const ss = 52, sw = LONGEST_SIG.length * ss * 0.6, sx = 960 - sw / 2, sy = 470, col = (n: number) => sx + n * ss * 0.6;
  const arr = e('which', 34, 16), mark = e('last', 22);
  const pulse = S.on('usual') ? 0.5 + 0.5 * Math.sin((S.f - S.at('usual')) / 9) : 0;
  const L = 900;
  return (<>
    {/* 1: the two strips, short inside long */}
    {a > 0 ? <div style={{position: 'absolute', inset: 0, opacity: a}}>
      <RustCard code={VALID} x={X} y={Y} s={s} w={700} at={0} />
      <Strip x={1180} y0={g.lineTop(3)} y1={g.lineTop(3) + (g.lineTop(6) - g.lineTop(3)) * e('some', 30, 10)} w={130} color={C.orange} label="'a" />
      <Strip x={1340} y0={g.lineTop(1)} y1={g.lineTop(1) + (g.lineTop(7) - 4 - g.lineTop(1)) * e('some', 34)} w={130} color={C.slate} label="'b" labelAt={44} />
      <div style={{position: 'absolute', left: 1172, top: g.lineTop(3) - 8, width: 146, height: g.lh * 3 + 16, border: `4px solid ${C.green}`, borderRadius: 14, opacity: pulse * 0.9, boxSizing: 'border-box'}} />
      <Lab x={1180} y={g.lineTop(0) - 10} w={130} center s={30} mono c={C.dim}>r</Lab><Lab x={1340} y={g.lineTop(0) - 10} w={130} center s={30} mono c={C.dim}>x</Lab>
      <Lab x={420} y={840} w={1080} center s={38} c={C.text} wt={600} o={e('some', 16, 40)}>never longer than its data</Lab>
    </div> : null}
    {/* 2: the arrow back from the return, sharp to its end */}
    {b > 0 ? <div style={{position: 'absolute', inset: 0, opacity: b}}>
      <div style={{position: 'absolute', left: sx - 40, top: sy - 22, width: sw + 80, height: 124, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.5)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box'}} />
      {[18, 30, 42].map((k, i) => <div key={k} style={{position: 'absolute', left: col(k) - 5, top: sy + 2, width: 3 * ss * 0.6 + 10, height: 76, borderRadius: 10, background: rgba(C.orange, 0.3), opacity: i === 2 ? e('which', 12, 10) : interpolate(arr, [0.8, 1], [0, 1], CL)}} />)}
      <div style={{position: 'absolute', left: sx, top: sy, height: 80, lineHeight: '80px', fontFamily: mono, fontSize: ss, fontWeight: 500, whiteSpace: 'pre'}}>{paintRust(LONGEST_SIG)}</div>
      <Svg>
        {[19.5, 31.5].map((k, i) => <g key={k}><path d={`M${col(43.5)},${sy - 34} C${col(42)},${sy - 190 + i * 70} ${col(k + 2)},${sy - 190 + i * 70} ${col(k)},${sy - 58}`} fill="none" stroke={C.orange} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - arr)} /><polygon points={`${col(k) - 6},${sy - 28} ${col(k) - 24},${sy - 68} ${col(k) + 20},${sy - 60}`} fill={C.orange} opacity={interpolate(arr, [0.85, 1], [0, 1], CL)} /></g>)}
        {/* the mark on the frequency scale */}
        {mark > 0 ? <g opacity={mark}>
          <rect x={360} y={690} width={1200} height={120} rx={14} fill="#f0dfb2" stroke={W.brass} strokeWidth={6} />{Array.from({length: 57}, (_, i) => <line key={i} x1={400 + i * 20} x2={400 + i * 20} y1={796} y2={i % 10 === 0 ? 752 : 772} stroke={W.ink} strokeWidth={i % 10 === 0 ? 4 : 2} opacity={0.75} />)}
          <rect x={880} y={696} width={160} height={108} fill="#e0702c" opacity={0.85} /><text x={960} y={770} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={58} fill="#fff3e0">'a</text></g> : null}
      </Svg>
      <Lab x={360} y={850} w={1200} center s={36} c={C.text} wt={600} o={mark}>a description: nothing lasts any longer</Lab>
    </div> : null}
    {/* 3: the corridor, with the guest still in the studio */}
    {c > 0 ? <div style={{position: 'absolute', inset: 0, opacity: c}}>
      <Corridor note={1} light={1} guest={1} id="cor2" noteGlow={e('gone', 14)} nod={S.on('gone') ? 0.5 + 0.5 * Math.sin((S.f - S.at('gone')) / 8) : 0} />
      <Svg>{[[19, '#1a120c'], [10, C.green]].map(([w, col2], k) => { const p = e('check', 26, 24), LL = 520; return <g key={k}><path d="M640,446 Q890,400 1124,494" fill="none" stroke={col2 as string} strokeWidth={w as number} strokeLinecap="round" strokeDasharray={`${LL} ${LL}`} strokeDashoffset={LL * (1 - p)} /><polygon points="1156,508 1107,511 1123,470" fill={col2 as string} stroke={col2 as string} strokeWidth={k ? 2 : 11} strokeLinejoin="round" opacity={interpolate(p, [0.8, 1], [0, 1], CL)} /></g>; })}</Svg>
    </div> : null}
    {/* 4: the sign goes quietly dark over the end line */}
    {end > 0 ? <div style={{position: 'absolute', inset: 0}}>
      <div style={{opacity: end}}><OnAir cx={960} y={190} s={0.95} on={1 - (S.on('dep') ? S.ease('dep', 60, 30) : 0)} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: FONT, fontSize: 76, fontWeight: 800, color: C.text, opacity: end}}><span style={{fontFamily: mono, color: C.orange}}>'a</span> doesn't make it last.</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 672, textAlign: 'center', fontFamily: FONT, fontSize: 76, fontWeight: 800, color: C.text, opacity: e('dep', 18)}}>It says what it <span style={{color: C.orange}}>depends on</span>.</div>
    </div> : null}
  </>);
};
