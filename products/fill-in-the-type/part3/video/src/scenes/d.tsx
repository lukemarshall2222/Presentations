// "When you don't have to write them" and "Lifetimes in methods".
import React from 'react';
import {C, FONT, H, In, Svg, Ring, useS, rgba, rnd, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom, paintRust, paintRustc} from '../rustkit';
import {Lab, Illus, Question, useGapDim} from '../motifs';
import {R} from '../palette';
import {W, mono, Monitor, Mic, Defs, useE} from '../world';
import {FW0, FW1, FW2, SIG3A, SIG3B, SIG3C, LONGEST_BARE_SIG, RULE_ONE, E_MISSING, LEVEL, E_IMPL, ANNOUNCE, O_ATT, O_ISH} from '../code';

// ------------------------------------------------------------------ S0701 Where the rules came from
const NOTES = [{l: "<'a>", x: 640, y: 372}, {l: "&'a", x: 960, y: 336}, {l: "&'a", x: 1280, y: 300}];
export const S0701: React.FC = () => {
  const S = useS(); const e = useE();
  const s = 46;
  const sigs = [FW2, SIG3A, SIG3B, SIG3C];
  const kept = S.on('kept') ? S.f - S.at('kept') : -1, step = Math.max(30, (S.on('kept') ? S.at('built') - S.at('kept') : 120) / 3);
  const built = S.on('built') ? S.lin('built', 40, 4) : 0, fly = built * built * (3 - 2 * built);
  const PX = 560, PY = 660, PW = 800, PH = 290, BX = 960, BY = 812;
  const lit = S.on('leave') ? e('leave', 10, 26) : 0;
  const line = (t: string, x: number, o: number, key: React.Key) => o > 0.01 ? <div key={key} style={{position: 'absolute', left: 960 - t.length * s * 0.3 + x, top: 486, height: 84, opacity: o}}>
    <div style={{position: 'absolute', left: -34, top: 0, width: t.length * s * 0.6 + 68, height: 88, borderRadius: 16, background: R.code, border: `2px solid ${rgba(C.violet, 0.5)}`, boxShadow: '0 14px 34px rgba(0,0,0,0.45)', boxSizing: 'border-box'}} />
    <div style={{position: 'relative', fontFamily: mono, fontSize: s, lineHeight: '86px', whiteSpace: 'pre'}}>{paintRust(t)}</div></div> : null;
  const w2 = e('before', 22);
  // which signature is passing on "kept"
  const idx = kept < 0 ? 0 : Math.min(3, Math.floor(kept / step) + 1), tt = kept < 0 ? 1 : Math.min(1, (kept - (idx - 1) * step) / 16), es = 1 - Math.pow(1 - tt, 3);
  const leave = S.on('leave') ? S.sp('leave', 0, {damping: 18, stiffness: 80}) : 0;
  return (<>
    <H color={C.orange}>{S.on('name') ? 'The lifetime elision rules' : 'A pattern everyone kept writing'}</H>
    {/* the stave */}
    <Svg>
      <g opacity={e('before', 16) * (1 - e('built', 30, 20))}>
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={420} x2={420 + 1080 * e('before', 30)} y1={276 + i * 34} y2={276 + i * 34} stroke={C.slate} strokeWidth={3} opacity={0.7} />)}
      </g>
      {NOTES.map((n, i) => {
        if (!S.on('before', 18 + i * 9)) return null;
        const p = S.sp('before', 18 + i * 9, {damping: 11, stiffness: 160});
        const again = kept >= 0 && built <= 0 ? Math.max(0, 1 - Math.abs(((kept % step) - 14 - i * 5) / 6)) : 0;
        const k = Math.min(1, Math.max(0, fly * 1.25 - i * 0.12)), x = n.x + (BX + (i - 1) * 46 - n.x) * k, y = n.y - (1 - p) * 120 - again * 16 + (BY - 4 - i * 14 + 14 - n.y) * k, z = 1 - 0.48 * k;
        return <g key={i} transform={`translate(${x},${y}) scale(${z})`} opacity={Math.min(1, p * 1.4)}>
          <line x1={25} y1={-6} x2={25} y2={-98} stroke={C.orange} strokeWidth={7} strokeLinecap="round" /><ellipse rx={29} ry={21} fill={C.orange} transform="rotate(-20)" />
          {k < 0.4 ? <text x={54} y={-58} fontFamily={mono} fontWeight={700} fontSize={36} fill={C.orange} opacity={1 - k * 2.5}>{n.l}</text> : null}
        </g>;
      })}
    </Svg>
    {/* signatures */}
    {kept < 0 ? <>{line(FW0, 0, (1 - w2) * e('sig', 14), 'a')}{line(FW2, 0, w2, 'b')}</> : built <= 0 || !S.on('name') ? <>
      {line(sigs[idx - 1], -1500 * es, (1 - es) * 1, 'o')}{line(sigs[idx], 1500 * (1 - es), es * (1 - e('built', 14, 20)), 'n')}</> : null}
    <Illus x={1500} y={600} o={kept >= 0 ? e('kept', 12) * (1 - e('built', 12)) : 0} />
    {S.on('leave') ? line(FW0, 1500 * (1 - leave), Math.min(1, leave * 1.3), 'z') : null}
    <Lab x={420} y={310} w={1080} center s={46} c={C.text} wt={700} o={e('name', 16, 6)}><span style={{color: C.orange}}>elision</span> = leaving out</Lab>
    <Lab x={420} y={386} w={1080} center s={32} c={C.dim} wt={600} o={e('cases', 16)}>cases the compiler checks for, not rules for you to follow</Lab>
    {/* the compiler's panel with its button */}
    {S.on('sig') ? <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: e('sig', 16, 8)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: 'linear-gradient(180deg,#3b414d,#22262f)', border: `4px solid ${W.metalD}`, boxShadow: '0 22px 48px rgba(0,0,0,0.5)', boxSizing: 'border-box'}} />
      {[[22, 22], [PW - 40, 22], [22, PH - 40], [PW - 40, PH - 40]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 18, borderRadius: 9, background: `radial-gradient(circle at 35% 35%, ${W.metalL}, ${W.metalD})`}} />)}
      <div style={{position: 'absolute', left: 60, top: 26, fontFamily: FONT, fontSize: 30, fontWeight: 800, letterSpacing: 4, color: C.dim}}>THE COMPILER</div>
      <div style={{position: 'absolute', left: BX - PX - 130, top: 92, width: 260, height: 124, borderRadius: 22, background: '#14161b', border: `4px solid ${lit > 0.5 ? C.orange : W.metalD}`, boxSizing: 'border-box', boxShadow: lit > 0 ? `0 0 ${60 * lit}px ${rgba(C.orange, 0.6)}, inset 0 0 40px ${rgba(C.orange, 0.5 * lit)}` : undefined}} />
      {[-1, 1].map(k => <div key={k} style={{position: 'absolute', left: BX - PX + k * 260 - 70, top: 116, width: 140, height: 80, borderRadius: 18, border: `3px dashed ${rgba(C.dim, 0.7)}`, boxSizing: 'border-box', opacity: e('more', 16), textAlign: 'center', lineHeight: '72px', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.dim}}>+</div>)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: lit > 0.5 ? C.orange : C.dim, opacity: e('built', 14, 30)}}>{lit > 0.5 ? 'filled in for you' : 'the same three marks, built in'}</div>
    </div> : null}
    {/* the notes sit on the button: redraw them above the panel */}
    {fly > 0 ? <Svg>{NOTES.map((n, i) => { const k = Math.min(1, Math.max(0, fly * 1.25 - i * 0.12)), x = n.x + (BX + (i - 1) * 46 - n.x) * k, y = n.y + (BY + 10 - i * 14 - n.y) * k, z = 1 - 0.48 * k; return <g key={i} transform={`translate(${x},${y}) scale(${z})`}><line x1={25} y1={-6} x2={25} y2={-98} stroke={lit > 0.5 ? '#ffc79c' : C.orange} strokeWidth={7} strokeLinecap="round" /><ellipse rx={29} ry={21} fill={lit > 0.5 ? '#ffc79c' : C.orange} transform="rotate(-20)" /></g>; })}</Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 Three rules
export const S0702: React.FC = () => {
  const S = useS(); const e = useE();
  const RX = 780, sg = rustGeom(RX, 236, 38);
  const ang = -66 + 44 * 0 + 44 * e('r2', 12) + 44 * e('r3', 12) + 44 * e('none', 14) + (S.on('r1') ? 0 : -0);
  const pos0 = interpolate(S.on('r1') ? S.ease('r1', 12) : 0, [0, 1], [-96, -66]);
  const rot = (S.on('r2') ? ang : pos0);
  const ask = S.on('ask') ? 0.65 + 0.35 * Math.sin((S.f - S.at('ask')) / 7) : S.on('none') ? 0.4 * e('none', 16, 10) : 0;
  const KX = 388, KY = 560, KR = 128;
  const rules = [
    {k: 'r1', t: <>every reference in gets its own</>, d: <>{paintRust("x: &'a str")}<span style={{color: C.dim}}>, </span><span style={{color: R.ident}}>y: &amp;</span><span style={{color: C.slate, fontWeight: 700}}>'b</span><span style={{color: R.type}}> str</span></>},
    {k: 'r2', t: <>exactly one in: it goes to every output</>, d: <>{paintRust("&'a")}<span style={{color: C.dim}}>  ⇒  </span>{paintRust("-> &'a")}</>},
    {k: 'r3', t: <>a <span style={{fontFamily: mono, fontSize: '0.9em'}}>&self</span>: its lifetime goes to every output</>, d: <>{paintRust("&self")}<span style={{color: C.dim}}>,  </span>{paintRust('&mut self')}<span style={{color: C.dim}}>  ⇒  </span>{paintRust('-> &')}</>},
  ];
  return (<>
    <H color={C.orange}>Three rules</H>
    <RustCard code={LONGEST_BARE_SIG} x={RX} y={236} s={38} at="in" hl={[{line: 0, at: 'in', d: 8, from: 14, to: 18, color: C.blue}, {line: 0, at: 'in', d: 14, from: 23, to: 27, color: C.blue}, {line: 0, at: 'outl', from: 32, to: 36, color: C.green}]} />
    <Lab x={sg.colX(14)} y={348} s={30} c={C.blue} o={e('in', 14, 14)}>input lifetimes</Lab>
    <Lab x={sg.colX(31)} y={348} s={30} c={C.green} o={e('outl', 14)}>output lifetimes</Lab>
    {/* the wireless set with its band switch */}
    <In at="in" x={90} y={236} w={600} h={720} from="left">
      <svg width={600} height={720} viewBox="90 236 600 720" style={{overflow: 'visible'}}>
        <Defs id="ws" />
        <ellipse cx={390} cy={962} rx={310} ry={14} fill="#000" opacity={0.4} />
        <path d="M94,948 V330 Q94,240 190,240 H590 Q686,240 686,330 V948 Z" fill="url(#ws-wood)" stroke="#22150c" strokeWidth={5} />
        <path d="M126,396 V346 Q126,276 196,276 H584 Q654,276 654,346 V396 Z" fill="#2a2118" stroke={W.brass} strokeWidth={4} />
        {Array.from({length: 25}, (_, i) => <line key={i} x1={146 + i * 20.4} x2={146 + i * 20.4} y1={290} y2={392} stroke="#c9a871" strokeWidth={4} opacity={0.45} />)}
        <rect x={126} y={420} width={528} height={490} rx={18} fill="url(#ws-cream)" stroke="#8f8260" strokeWidth={4} />
        {/* positions round the switch */}
        {[-66, -22, 22].map((a, i) => { const on = S.on(['r1', 'r2', 'r3'][i]); const r = KR + 48, x = KX + r * Math.sin(a / 57.3), y = KY + 90 - r * Math.cos(a / 57.3); return <g key={i}><circle cx={x} cy={y} r={32} fill={on ? C.orange : '#d8c9a3'} stroke="#6a5a36" strokeWidth={4} /><text x={x} y={y + 13} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={W.ink}>{i + 1}</text></g>; })}
        {(() => { const a = 66, r = KR + 48, x = KX + r * Math.sin(a / 57.3), y = KY + 90 - r * Math.cos(a / 57.3); return <g>{ask > 0 ? <circle cx={x} cy={y} r={62} fill={C.red} opacity={0.3 * ask} /> : null}<circle cx={x} cy={y} r={30} fill="#4a1a1a" stroke="#6a5a36" strokeWidth={5} /><circle cx={x} cy={y} r={24} fill={C.red} opacity={0.15 + 0.85 * ask} /><ellipse cx={x - 8} cy={y - 9} rx={8} ry={5} fill="#fff" opacity={0.5} /><text x={x} y={y + 66} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={S.on('none') ? '#b5302a' : '#8f8260'}>ask</text></g>; })()}
        <g transform={`translate(${KX},${KY + 90}) rotate(${rot})`}><circle r={KR} fill="#1e2128" stroke={W.brassD} strokeWidth={5} />{Array.from({length: 30}, (_, i) => <rect key={i} x={-4} y={-KR + 3} width={8} height={18} fill="#3a3f4a" transform={`rotate(${i * 12})`} />)}<circle r={KR * 0.72} fill="url(#ws-dark)" /><path d={`M0,${-KR * 0.98} L14,${-KR * 0.5} H-14 Z`} fill={C.orange} /></g>
        <text x={KX} y={880} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} letterSpacing={5} fill="#7a6b47">RULE</text>
      </svg>
    </In>
    {rules.map((r, i) => {
      const on = S.on(r.k), p = on ? S.sp(r.k, 5) : 0;
      return (
        <div key={i} style={{position: 'absolute', left: RX, top: 424 + i * 160, width: 1030, height: 142, boxSizing: 'border-box', borderRadius: 18, background: on ? rgba(C.orange, 0.11) : rgba(C.slate, 0.05), border: `3px solid ${on ? rgba(C.orange, 0.8) : rgba(C.slate, 0.25)}`, opacity: e('outl', 16, i * 5)}}>
          <div style={{position: 'absolute', left: 24, top: 26, width: 72, height: 84, borderRadius: 14, background: on ? C.orange : rgba(C.slate, 0.2), color: C.bg, fontFamily: FONT, fontSize: 54, fontWeight: 800, textAlign: 'center', lineHeight: '84px'}}>{i + 1}</div>
          <div style={{position: 'absolute', left: 126, top: 20, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, opacity: p, transform: `translateX(${(1 - p) * 30}px)`, whiteSpace: 'nowrap'}}>{r.t}</div>
          <div style={{position: 'absolute', left: 126, top: 78, fontFamily: mono, fontSize: 30, whiteSpace: 'pre', opacity: i === 2 ? (S.on('rs') ? p : p * 0.9) : p}}>{r.d}</div>
        </div>);
    })}
    <Lab x={RX} y={916} w={1030} center s={32} c={C.red} o={e('ask', 14)}>still no lifetime? It asks you.</Lab>
  </>);
};

// ------------------------------------------------------------------ S0703 first_word, worked through
export const S0703: React.FC = () => {
  const S = useS(); const e = useE();
  const s = 42, X = 200, Y = 232, g = rustGeom(X, Y, s);
  const MXc = 960, TOP = 600, GND = 972;
  const t1 = S.on('r1') ? S.lin('r1', 44, 34) : 0, t2 = S.on('out') ? S.lin('out', 40) : 0;
  const sendO = t2 > 0 ? 1 : 0;
  const sig = (x0: number, x1: number, t: number, key: string) => t > 0 && t < 1 ? <g key={key} transform={`translate(${x0 + (x1 - x0) * t},${TOP + 26 - Math.sin(t * Math.PI) * 26})`}><circle r={42} fill={C.orange} opacity={0.25} /><circle r={32} fill={C.orange} /><text y={12} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill={C.bg}>'a</text></g> : null;
  const rings = (cx: number, on: boolean, dir: number) => on ? [0, 1, 2].map(k => { const t = (S.f / 34 + k / 3) % 1; const r = 46 + t * 90; return <path key={k} d={`M${cx + dir * r * 0.62},${TOP + 26 - r * 0.78} A${r},${r} 0 0 ${dir > 0 ? 1 : 0} ${cx + dir * r * 0.62},${TOP + 26 + r * 0.78}`} fill="none" stroke={C.orange} strokeWidth={6} opacity={(1 - t) * 0.8} strokeLinecap="round" />; }) : null;
  const post = (x: number, t: string, lit: number, lab: string) => <div style={{position: 'absolute', left: x - 190, top: 700, width: 380, height: 170, borderRadius: 20, background: 'linear-gradient(180deg,#343a46,#20242c)', border: `4px solid ${lit > 0.5 ? C.orange : W.metalD}`, boxSizing: 'border-box', boxShadow: lit > 0 ? `0 0 ${50 * lit}px ${rgba(C.orange, 0.45)}` : '0 14px 30px rgba(0,0,0,0.4)', textAlign: 'center', opacity: e('have', 16)}}>
    <div style={{fontFamily: mono, fontSize: 46, fontWeight: 700, marginTop: 28, whiteSpace: 'pre'}}>{paintRust(t)}</div><div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 6}}>{lab}</div></div>;
  const la = e('r1', 12, 10), lo = t2 >= 1 ? 1 : 0;
  return (<>
    <H color={C.orange}>Be the compiler</H>
    <RustCard code={[FW0, FW1, FW2].join('\n')} x={X} y={Y} s={s} w={1250} at="have" lineAt={['have', 'r1', 'out']} hl={[{line: 1, at: 'r1', d: 10, from: 13, to: 17, color: C.orange}, {line: 1, at: 'r1', d: 10, from: 21, to: 24, color: C.orange}, {line: 2, at: 'out', d: 14, from: 33, to: 36, color: C.orange}]} />
    {[['as written', 'have', C.dim], ['after rule one', 'r1', C.orange], ['after rule two', 'out', C.orange]].map(([t, k, c], i) => <Lab key={t} x={1480} y={g.lineY(i) - 20} s={32} c={c} o={e(k, 14, 8)}>{t}</Lab>)}
    <Svg>
      <Defs id="rep" />
      <g opacity={e('be', 18)}>
        <path d={`M200,${GND} Q960,${GND - 60} 1720,${GND} Z`} fill="#26302b" />
        {/* the repeater mast */}
        <path d={`M${MXc - 78},${GND - 22} L${MXc - 12},${TOP} H${MXc + 12} L${MXc + 78},${GND - 22}`} fill="none" stroke={W.metal} strokeWidth={9} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map(i => { const a = i / 5, b = (i + 1) / 5; const xa = 12 + 66 * a, xb = 12 + 66 * b, ya = TOP + (GND - 22 - TOP) * a, yb = TOP + (GND - 22 - TOP) * b; return <path key={i} d={`M${MXc - xa},${ya} L${MXc + xb},${yb} M${MXc + xa},${ya} L${MXc - xb},${yb} M${MXc - xb},${yb} H${MXc + xb}`} stroke={W.metalD} strokeWidth={6} />; })}
        <rect x={MXc - 7} y={TOP - 60} width={14} height={66} fill={W.metalL} /><circle cx={MXc} cy={TOP - 66} r={11} fill={C.red} opacity={0.5 + 0.5 * Math.abs(Math.sin(S.f / 14))} />
        {[-1, 1].map(k => <g key={k} transform={`translate(${MXc + k * 30},${TOP + 26}) scale(${k},1)`}><path d="M0,-40 Q40,0 0,40 Z" fill="url(#rep-metal)" stroke="#14161b" strokeWidth={3} transform="rotate(0)" /><path d="M10,0 H36" stroke={W.metalL} strokeWidth={5} /><circle cx={38} cy={0} r={6} fill={C.orange} /></g>)}
      </g>
      {sig(480, MXc - 70, t1, 'in')}{sig(MXc + 70, 1440, t2, 'out')}
      {rings(MXc, S.on('r2') && sendO < 1, 1)}{rings(MXc, t1 >= 1 && !S.on('r2'), -1)}{t2 >= 1 && !S.on('done') ? rings(MXc, true, 1) : null}
    </Svg>
    {post(420, la > 0.5 ? "s: &'a str" : 's: &str', la, 'the one input')}
    {post(1500, lo ? "-> &'a str" : '-> &str', lo, 'the output')}
    <Lab x={1060} y={760} w={230} center s={28} c={C.orange} o={e('r2', 14) * 0 + e('r2', 14)}>the same one, sent on</Lab>
    <Lab x={640} y={760} w={210} center s={28} c={C.dim} o={e('r1', 14, 20)}>one signal in</Lab>
  </>);
};

// ------------------------------------------------------------------ S0704 longest, worked through
export const S0704: React.FC = () => {
  const S = useS(); const e = useE();
  const s = 42, ab = e('ab', 16);
  const X = 160, Y = 236;
  const g = rustGeom(X, Y, s);
  const rules: [string, React.ReactNode, React.ReactNode, string, number][] = [
    ['r1', 'each input gets its own', <>{paintRust("x: &'a")}<span style={{color: R.ident}}>, y: &amp;</span><span style={{color: C.slate, fontWeight: 700}}>'b</span></>, 'ok', 0],
    ['r2', 'needs exactly one input', 'there are two', 'no', 46],
    ['r3', <>needs a <span style={{fontFamily: mono}}>&self</span></>, 'a function, not a method', 'no', 30],
  ];
  const card = S.on('none') ? S.sp('none', 8, {damping: 16, stiffness: 100}) : 0;
  return (<>
    <H color={C.red}><span style={{fontFamily: mono, fontSize: 56}}>longest</span>, worked through</H>
    <div style={{opacity: 1 - ab}}><RustCard code={LONGEST_BARE_SIG} x={X} y={Y} s={s} w={1600} at="now" /></div>
    {ab > 0 ? <div style={{position: 'absolute', inset: 0, opacity: ab}}><RustCard code={RULE_ONE} x={X} y={Y} s={s} w={1600} at="ab" style={{transform: undefined}} hl={[{line: 0, at: 'ab', from: 11, to: 13, color: C.orange}, {line: 0, at: 'ab', from: 22, to: 29, color: C.orange}, {line: 0, at: 'ab', d: 14, from: 15, to: 17, color: C.slate}, {line: 0, at: 'ab', d: 14, from: 34, to: 41, color: C.slate}, {line: 0, at: 'none', from: 46, to: 50, color: C.red}]}>
      {/* 'b in slate: drawn over the card's own orange */}
      {[15, 35].map(c => <div key={c} style={{position: 'absolute', left: g.colX(c) - X, top: g.lineTop(0) - Y, height: g.lh, lineHeight: `${g.lh}px`, fontFamily: mono, fontSize: s, background: `linear-gradient(${rgba(C.slate, 0.16)}, ${rgba(C.slate, 0.16)}), #1b1e25`, color: C.slate, width: g.cw * 2}}>'b</div>)}
    </RustCard></div> : null}
    {rules.map(([k, t, why, kind, d], i) => {
      const off = kind === 'no' ? e(k, 16, d) : 0, on = S.on(k), p = e(k, 16);
      const col = kind === 'ok' ? C.orange : C.slate;
      return (
        <div key={i} style={{position: 'absolute', left: 160, top: 396 + i * 158, width: 820, height: 138, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${on ? rgba(off > 0.5 ? C.slate : C.orange, off > 0.5 ? 0.35 : 0.85) : rgba(C.slate, 0.25)}`, background: on && off < 0.5 ? rgba(C.orange, 0.1) : rgba(C.slate, 0.05)}}>
          <div style={{position: 'absolute', left: 22, top: 26, width: 70, height: 80, borderRadius: 14, background: on && off < 0.5 ? C.orange : rgba(C.slate, 0.28), color: C.bg, fontFamily: FONT, fontSize: 50, fontWeight: 800, textAlign: 'center', lineHeight: '80px'}}>{i + 1}</div>
          <div style={{position: 'absolute', left: 122, top: 18, fontFamily: FONT, fontSize: 35, fontWeight: 700, color: C.text, opacity: (0.35 + 0.65 * p) * (1 - 0.6 * off), textDecoration: off > 0.5 ? 'line-through' : undefined, textDecorationThickness: 4, whiteSpace: 'nowrap'}}>{t}</div>
          <div style={{position: 'absolute', left: 122, top: 72, fontFamily: kind === 'ok' ? mono : FONT, fontSize: 31, fontWeight: 600, color: kind === 'ok' ? col : C.red, opacity: kind === 'ok' ? e('ab', 14) : off, whiteSpace: 'pre'}}>{why}</div>
        </div>);
    })}
    {/* the return slot, as a small screen */}
    <In at="now" d={8} x={1110} y={418} w={630} h={360} from="right">
      <Monitor x={0} y={0} w={630} h={360} border={card > 0 ? C.red : W.metalD}>
        <div style={{position: 'absolute', inset: 0, background: '#0c0d11', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 24, top: 18, fontFamily: mono, fontSize: 32, opacity: 1 - card}}>{paintRust('-> &str')}</div>
          {card > 0 ? <svg width={630} height={360} style={{position: 'absolute', inset: 0, opacity: Math.min(1, card * 1.4)}}>
            <rect width={630} height={360} fill="#e9dfc4" /><rect x={16} y={16} width={598} height={328} fill="none" stroke="#2f4a52" strokeWidth={5} /><rect x={26} y={26} width={578} height={308} fill="none" stroke="#c9772e" strokeWidth={2.5} />
            {/* a bell, rung while there's nothing to send */}
            <g transform={`translate(315,60) rotate(${8 * Math.sin((S.f - S.at('none')) / 6)})`}><path d="M0,0 C44,4 48,52 54,92 Q60,108 74,114 H-74 Q-60,108 -54,92 C-48,52 -44,4 0,0 Z" fill="#c9772e" stroke="#6b3a12" strokeWidth={4} /><path d="M-30,30 C-36,54 -36,80 -42,96" stroke="#fff" strokeOpacity={0.4} strokeWidth={7} fill="none" strokeLinecap="round" /><circle cy={124} r={13} fill="#6b3a12" /><circle cy={-6} r={9} fill="none" stroke="#6b3a12" strokeWidth={6} /></g>
            {[0, 1, 2].map(k => <React.Fragment key={k}><path d={`M${416 + k * 26},${92 - k * 12} q${16 + k * 4},${36 + k * 10} 0,${72 + k * 22}`} fill="none" stroke="#2f4a52" strokeWidth={5} strokeLinecap="round" opacity={0.75 - k * 0.2} /><path d={`M${214 - k * 26},${92 - k * 12} q${-16 - k * 4},${36 + k * 10} 0,${72 + k * 22}`} fill="none" stroke="#2f4a52" strokeWidth={5} strokeLinecap="round" opacity={0.75 - k * 0.2} /></React.Fragment>)}
            <text x={315} y={254} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} letterSpacing={12} fill="#2f4a52">INTERVAL</text><text x={315} y={302} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={28} fill="#5b4f38">no lifetime to send</text>
          </svg> : null}
        </div>
      </Monitor>
    </In>
    <Lab x={1110} y={824} w={630} center s={28} c={C.dim} o={e('now', 14, 12)}>the output's lifetime</Lab>
    {S.on('err') ? <div style={{position: 'absolute', left: 160, top: 900, opacity: e('err', 12), borderRadius: 12, background: R.term, border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `6px solid ${C.red}`, padding: '14px 26px', fontFamily: mono, fontSize: 34, whiteSpace: 'pre'}}>{paintRustc(E_MISSING, 'error')}</div> : null}
    <Illus x={1110} y={918} t="output trimmed" o={e('err', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0801 Part of the type's name
export const S0801: React.FC = () => {
  const S = useS(); const e = useE();
  const name = "ImportantExcerpt<'a>", s = 68, cw = s * 0.6;
  const DX = 480, DY = 694, DW = 960, DH = 128;
  // the name scrolls in from the right, and settles
  const scr = interpolate(S.f, [S.at('impl'), S.at('impl', 70)], [DW, (DW - name.length * cw) / 2], CL);
  const back = S.on('num') ? S.lin('num', 16) : 0;
  const cut = S.on('cut') ? S.sp('cut', 0, {damping: 18, stiffness: 120}) * (1 - back) : 0;
  const bad = cut > 0.4, num = e('num', 18, 10);
  const led = bad ? C.red : '#9fe3c8';
  return (<>
    <H color={C.orange}>Part of the type's name</H>
    <RustCard code={LEVEL} x={100} y={236} s={36} w={760} at={0} hl={[{line: 0, at: 'decl', from: 4, to: 8, color: C.orange}, {line: 0, at: 'decl', d: 24, from: 25, to: 29, color: C.orange}, {line: 1, at: 'num', from: 23, to: 26, color: C.teal}, {line: 2, at: 'num', color: C.gold, from: 8, to: 9}, {line: 1, at: 'rest', from: 13, to: 18, color: C.slate}]} />
    <Lab x={920} y={262} s={32} c={C.text} wt={600} o={e('decl', 14)}>declared after <span style={{fontFamily: mono, color: C.violet}}>impl</span>, used after the name</Lab>
    <Lab x={920} y={322} s={32} c={C.text} wt={600} o={e('part', 14)}>the lifetime is <span style={{color: C.orange, fontWeight: 800}}>part of the type</span></Lab>
    {S.on('cut') ? <div style={{position: 'absolute', left: 920, top: 400, opacity: e('cut', 12, 10) * (1 - back), borderRadius: 12, background: R.term, border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `6px solid ${C.red}`, padding: '12px 20px', fontFamily: mono, fontSize: 23, whiteSpace: 'pre'}}>{paintRustc(E_IMPL, 'error')}</div> : null}
    <Illus x={920} y={478} t="for example, output trimmed" o={e('cut', 12, 10) * (1 - back)} />
    <Lab x={920} y={476} s={30} c={C.text} wt={600} o={e('rest', 14)}>rule one takes care of <span style={{fontFamily: mono}}>&self</span></Lab>
    {/* the dashboard */}
    <svg width={1920} height={460} viewBox="0 590 1920 460" style={{position: 'absolute', left: 0, top: 590, overflow: 'visible'}}>
      <Defs id="car" />
      <path d="M60,640 Q960,566 1860,640 V980 Q960,1010 60,980 Z" fill="#23262e" stroke="#14161b" strokeWidth={5} /><path d="M60,640 Q960,566 1860,640 V662 Q960,588 60,662 Z" fill="#3a3f4a" />
      <rect x={250} y={652} width={1420} height={306} rx={26} fill="url(#car-dark)" stroke={W.metal} strokeWidth={5} />
      {[[360, 0], [1560, 1]].map(([cx, k]) => <g key={cx} transform={`translate(${cx},${800})`}><circle r={76} fill="#101216" stroke={W.metal} strokeWidth={5} />{Array.from({length: 28}, (_, i) => <rect key={i} x={-3} y={-70} width={6} height={12} fill="#596172" transform={`rotate(${i * 360 / 28})`} />)}<circle r={50} fill="url(#car-metal)" /><rect x={-4} y={-46} width={8} height={26} rx={4} fill="#14161b" transform={`rotate(${k ? S.f * 0.9 * (S.f < S.at('impl', 70) ? 1 : 0) + (S.f >= S.at('impl', 70) ? 60 : 0) : 30})`} /></g>)}
      <rect x={DX - 12} y={DY - 12} width={DW + 24} height={DH + 24} rx={12} fill="#08090c" stroke={W.metalD} strokeWidth={4} />
      {Array.from({length: 6}, (_, i) => <g key={i}><rect x={DX + 10 + i * 160} y={862} width={140} height={62} rx={10} fill="#3a3f4a" stroke="#14161b" strokeWidth={3} /><rect x={DX + 10 + i * 160} y={862} width={140} height={10} rx={5} fill="#fff" opacity={0.12} /><text x={DX + 80 + i * 160} y={905} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={W.cream} opacity={0.75}>{i + 1}</text></g>)}
    </svg>
    <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH, overflow: 'hidden', borderRadius: 6, background: bad ? '#2c0d0f' : '#0e1c18'}}>
      <div style={{position: 'absolute', left: scr, top: 0, lineHeight: `${DH}px`, fontFamily: mono, fontSize: s, fontWeight: 700, color: led, whiteSpace: 'pre', textShadow: `0 0 22px ${rgba(bad ? C.red : C.teal, 0.6)}`, opacity: 1}}>{name.slice(0, 16)}
        <span style={{display: 'inline-block', color: C.orange, transform: `translate(${cut * 40}px,${cut * 130}px) rotate(${cut * 14}deg)`, opacity: 1 - cut}}>{name.slice(16)}</span></div>
      <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent 0 4px, rgba(0,0,0,0.22) 4px 6px)'}} />
    </div>
    <div style={{position: 'absolute', left: 1586, top: 672, width: 76, height: 0}} />
    {num > 0 ? <In at="num" d={10} x={1690} y={700} w={150} h={150} from="pop"><div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1d1a12', border: `4px solid ${C.gold}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '140px', fontFamily: mono, fontSize: 92, fontWeight: 700, color: C.gold}}>3</div></In> : null}
    <Lab x={1690} y={858} w={150} center s={24} c={C.dim} o={num}>no <span style={{fontFamily: mono}}>'a</span> in it</Lab>
  </>);
};

// ------------------------------------------------------------------ S0802 Whose lifetime? (pause)
export const S0802: React.FC = () => {
  const S = useS(); const e = useE();
  const dim = useGapDim(0);
  const X = 100, Y = 236, s = 33;
  const ans = S.on('selfs');
  const inQ = S.on('q') && !ans ? 1 - e('q', 14) : 1;      // the bars leave for the question
  const bars = ans ? e('selfs', 14) : e('two', 16) * inQ;
  const speak = ans ? e('selfs', 14, 20) * (1 - e('over', 16)) : 0;
  const duck = ans ? interpolate(speak, [0, 1], [1, 0.34], CL) : 1;
  const done = S.on('over') ? e('over', 16) : 0;
  const BX = 560, BW = 900, n = 45;
  const join = e('goes', 24);
  const bar = (y: number, lev: number, c: string, seed: string, dead: number) => <g>
    <rect x={BX} y={y} width={BW} height={96} rx={14} fill="#101216" stroke={rgba(c, 0.55)} strokeWidth={3} />
    {Array.from({length: n}, (_, i) => { const h = 8 + 70 * (0.35 + 0.65 * Math.abs(Math.sin(i * 0.7 + S.f / 7 + rnd(seed + i) * 5))) * lev; return <rect key={i} x={BX + 16 + i * 19.4} y={y + 48 - (dead > 0.98 ? 2 : h / 2)} width={11} height={dead > 0.98 ? 4 : h} rx={4} fill={c} opacity={dead > 0.98 ? 0.4 : 0.9} />; })}
  </g>;
  const y1 = 530, y2 = 654;
  return (<>
    <H color={C.orange}>Whose lifetime?</H>
    <RustCard code={ANNOUNCE} x={X} y={Y} s={s} at="one" hl={[{line: 0, at: 'two', from: 28, to: 33, color: C.orange}, {line: 0, at: 'two', d: 8, from: 35, to: 53, color: C.slate}, {line: 0, at: 'two', d: 16, from: 58, to: 62, color: C.gold}]} />
    <div style={{opacity: bars * (ans ? 1 : dim)}}>
      <Svg>
        <Defs id="lv" />
        {bar(y1, ans ? duck : 0.75, C.orange, 'se', 0)}
        {bar(y2, ans ? speak : 0.6, C.slate, 'an', ans && speak < 0.02 ? 1 : 0)}
        {ans ? <Mic id="lv" x={146} y={y2 + 40} s={1.05} rot={18} /> : null}
        {ans && speak > 0.1 ? [0, 1].map(k => { const t = (S.f / 22 + k / 2) % 1; return <path key={k} d={`M${186 + t * 26},${y2 + 22 - t * 14} q${14},${20 + t * 14} 0,${40 + t * 28}`} fill="none" stroke={C.slate} strokeWidth={5} opacity={(1 - t) * speak} strokeLinecap="round" />; }) : null}
        {join > 0 ? <><path d={`M${BX + BW + 6},${y1 + 48} H1556`} stroke={C.orange} strokeWidth={10} strokeDasharray={120} strokeDashoffset={120 * (1 - join)} /><polygon points={`1580,${y1 + 48} 1546,${y1 + 30} 1546,${y1 + 66}`} fill={C.orange} opacity={interpolate(join, [0.7, 1], [0, 1], CL)} /></> : null}
      </Svg>
      <Lab x={ans ? 240 : 100} y={y1 + 24} w={ans ? 300 : 440} style={{textAlign: 'right'}} s={36} c={C.orange} mono>self</Lab>
      <Lab x={ans ? 240 : 100} y={y2 + 24} w={ans ? 300 : 440} style={{textAlign: 'right'}} s={36} c={C.slate} mono>announcement</Lab>
      {ans ? <div style={{position: 'absolute', left: 1590, top: y1 - 2, width: 220, height: 100, borderRadius: 16, boxSizing: 'border-box', border: `4px solid ${join > 0.8 ? C.orange : C.dim}`, background: join > 0.8 ? rgba(C.orange, 0.16) : '#14161b', textAlign: 'center', lineHeight: '90px', fontFamily: mono, fontSize: 38, fontWeight: 700}}>{paintRust('-> &str')}</div> : null}
      {ans ? <Lab x={1490} y={y2 + 28} w={340} center s={28} c={C.dim} o={done}>over, and gone</Lab> : null}
    </div>
    <Question at="q" x={480} y={540} w={960}>It compiles. Whose lifetime does the result get?</Question>
    <Ring x={960} y={800} r={88} />
    {ans ? <TerminalCard x={560} y={786} s={26} w={700} at="selfs" d={10} lines={[{t: O_ATT, at: 'three'}, {t: O_ISH, at: 'over', d: 16}]} /> : null}
    <Illus x={1290} y={794} t="for example" o={e('selfs', 14, 12)} />
    <Lab x={100} y={806} w={420} s={30} c={C.text} wt={600} o={e('three', 14)}>rule three: <span style={{fontFamily: mono, color: C.orange}}>&self</span>'s lifetime goes to the output</Lab>
  </>);
};
