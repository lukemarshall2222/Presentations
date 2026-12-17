// "The shorter of the two", "What's related to what" and "Structs that hold references".
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, H, In, Svg, Ring, useS, rgba, rnd, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust, paintRustc} from '../rustkit';
import {Fx, Lab, Illus, Question, Tick, useGapDim} from '../motifs';
import {R} from '../palette';
import {W, mono, Monitor, Headphones, Speaker, Stander, Van, Reel, Hand, Defs, useE} from '../world';
import {INNER, OUTER, O_LONG, E_OUTER, LONGEST, LONGEST_SIG, FIRST_PARAM, LOCAL_REF, E_LOCAL, OWNED, EXCERPT, EXCERPT_USE, E_NOVEL} from '../code';

const S1 = C.gold, S2 = C.teal;

// ------------------------------------------------------------------ S0401 Where both are valid
export const S0401: React.FC = () => {
  const S = useS(); const e = useE();
  const X = 80, Y = 250, s = 30, g = rustGeom(X, Y, s);
  const bx = [1390, 1510], bw = 100;
  const top1 = g.lineTop(1), bot1 = g.lineTop(9) - 2, top2 = g.lineTop(4), bot2 = g.lineTop(8) - 4;
  const grow = e('call', 40, 8);
  const ex = e('both', 34, 6);
  const FX = 1370, FW = 260, fy = Math.round(top2) - 6, fh = Math.round(bot2 - top2) + 12;
  const band = (x: number, y0: number, y1: number, c: string, lit: number) => <div style={{position: 'absolute', left: x, top: y0, width: bw, height: Math.max(0, y1 - y0), borderRadius: 8, background: `linear-gradient(90deg, ${c}, ${c}cc)`, opacity: 0.34 + 0.2 * lit}}>
    {Array.from({length: Math.floor(Math.max(0, y1 - y0) / 18)}, (_, i) => <div key={i} style={{position: 'absolute', left: 12, right: 12, top: 8 + i * 18, height: 4, borderRadius: 2, background: '#16181d', opacity: 0.4}} />)}
  </div>;
  const l1 = e('s1', 14) , l2 = e('s2', 14);
  return (<>
    <H color={C.orange}>Where both are valid</H>
    <RustCard code={INNER} x={X} y={Y} s={s} w={1250} at={0} hl={[
      {line: 1, at: 's1', color: S1}, {line: 8, at: 's1', color: S1}, {line: 4, at: 's2', color: S2}, {line: 7, at: 's2', color: S2}, {line: 5, at: 'used', color: C.orange}, {line: 6, at: 'used', color: C.orange}]} />
    <Lab x={bx[0] - 20} y={Y - 12} w={bw + 40} center s={26} c={S1} mono o={grow}>string1</Lab>
    <Lab x={bx[1] - 10} y={top2 - 44} w={bw + 40} center s={26} c={S2} mono o={grow}>string2</Lab>
    {band(bx[0], top1, top1 + (bot1 - top1) * grow, S1, l1)}
    {band(bx[1], top2, top2 + (bot2 - top2) * grow, S2, l2)}
    {ex > 0 ? (
      <Fx x={FX} y={fy} w={FW} h={fh} effects={[exposure({stops: 1.7 * ex})]}>
        <div style={{position: 'absolute', left: bx[0] - FX, top: 6, width: bw, height: fh - 12, borderRadius: 4, background: '#a67c3d'}} />
        <div style={{position: 'absolute', left: bx[1] - FX, top: 6, width: bw, height: fh - 12, borderRadius: 4, background: '#3d8077'}} />
        {Array.from({length: Math.floor((fh - 24) / 18)}, (_, i) => [0, 1].map(k => <div key={`${i}${k}`} style={{position: 'absolute', left: bx[k] - FX + 12, width: bw - 24, top: 14 + i * 18, height: 4, borderRadius: 2, background: '#16181d', opacity: 0.4}} />))}
      </Fx>) : null}
    <Svg>{ex > 0 ? <g opacity={ex}>
      <path d={`M1640,${fy + 4} h22 v${fh - 8} h-22`} fill="none" stroke={C.orange} strokeWidth={6} strokeLinejoin="round" />
      {S.on('used') ? <g opacity={e('used', 14)}><path d={`M1340,${g.lineTop(6)} H1372`} stroke={C.orange} strokeWidth={6} /><rect x={bx[0] - 14} y={g.lineTop(5) + 4} width={bx[1] + bw - bx[0] + 28} height={g.lh * 2 - 8} rx={10} fill={rgba('#16181d', 0.82)} stroke={C.orange} strokeWidth={5} /><text x={(bx[0] + bx[1] + bw) / 2} y={g.lineTop(6) + 11} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={34} fill={C.text}>result</text></g> : null}
    </g> : null}</Svg>
    <Lab x={1684} y={(fy * 2 + fh) / 2 - 50} s={76} c={C.orange} mono o={ex}>'a</Lab>
    <Lab x={1100} y={760} w={720} center s={32} c={C.text} wt={600} o={e('smaller', 16)}>the smaller of the two lifetimes</Lab>
    <TerminalCard x={80} y={752} s={30} at="fine" lines={[O_LONG]} w={960} />
  </>);
};

// ------------------------------------------------------------------ S0402 One line lower (pause)
const STRS = ['"long string is long"', '"xyz"'];
export const S0402: React.FC = () => {
  const S = useS(); const e = useE();
  const X = 80, Y = 250, s = 30, lh = s * 1.5, g = rustGeom(X, Y, s);
  const d = e('decl', 22), m = S.on('move') ? S.sp('move', 0, {damping: 17, stiffness: 90}) : 0;
  const msg = e('msg', 16);
  const off = e('brace', 34, 6);
  const L = OUTER.split('\n'), I = INNER.split('\n');
  const row = (t: string, r: number, col: number, o = 1, key: React.Key = t) => <div key={key} style={{position: 'absolute', left: g.colX(0) + col * s * 0.6 - X, top: 22 + r * lh, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: o}}>{paintRust(t)}</div>;
  const mg = msgGeom(X, Y, 22);
  const MX = 1476, MW = 344, MH = 168, m1 = 272, m2 = 556;
  const srcY = g.lineY(7) * (1 - msg) + mg.lineY(9) * msg, srcX = (g.colX(L[7].length) + 22) * (1 - msg) + 1398 * msg;
  const reach = e('both', 26);
  return (<>
    <H color={C.red}>One line lower</H>
    <div style={{position: 'absolute', left: X, top: Y, width: 1220, height: 44 + 9 * lh + 4, opacity: 1 - msg}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
      {S.on('brace') ? <div style={{position: 'absolute', left: 10, right: 10, top: 22 + 6 * lh, height: lh, background: rgba(C.red, 0.2), borderLeft: `5px solid ${C.red}`, borderRadius: 6, opacity: e('brace', 12)}} /> : null}
      {S.on('both') ? <div style={{position: 'absolute', left: 10, right: 10, top: 22 + 7 * lh, height: lh, background: rgba(C.orange, 0.16), borderLeft: `5px solid ${C.orange}`, borderRadius: 6, opacity: e('both', 12)}} /> : null}
      {row(I[0], 0, 0)}{row(I[1], 1, 0)}{row(L[3], 3, 0)}{row(I[4], 4, 0)}
      {d > 0 ? row(L[2], 2, 0, d) : null}
      {row('let ', 5, 8, 1 - d)}{row(L[5].trim(), 5, 12 - 4 * d)}
      {/* the println! line slides down past the closing brace, which moves up */}
      {row(L[6], 7 - m, 0)}{row(L[7].trim(), 6 + m, 8 - 4 * m + Math.sin(m * Math.PI) * 2)}{row('}', 8, 0, 1, 'end')}
    </div>
    <Question at="q" y={775} w={1180}><span style={{fontFamily: mono, color: S1}}>string1</span> is the longer one, and it's still alive. Does this compile?</Question>
    <Ring x={1600} y={500} r={84} />
    {S.on('no') ? <>
      {[0, 1].map(i => (
        <In key={i} at="no" d={i * 6} x={MX} y={i ? m2 : m1} w={MW} h={MH} from="right">
          <Monitor x={0} y={0} w={MW} h={MH} border={i ? (off > 0.5 ? C.red : W.metalD) : C.green}>
            {i === 0 ? <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 35%, #5a4724, #221c12)'}}><Scr t={STRS[0]} c={S1} n="string1" s={26} /></div>
              : <Fx w={MW} h={MH} effects={[tvSignalOff({amount: off})]}><div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 35%, #24524c, #101c1b)'}}><Scr t={STRS[1]} c={S2} n="string2" s={34} /></div></Fx>}
          </Monitor>
        </In>))}
      <Svg>{[m1, m2].map((y, i) => {
        const bad = i === 1 && off > 0.5, ty = y + MH / 2;
        return <g key={i} opacity={reach * (i === 1 && bad ? 0.9 : 1)}><path d={`M${srcX},${srcY} H1426 V${ty} H${MX - 26}`} fill="none" stroke={bad ? C.red : i ? S2 : C.green} strokeWidth={6} strokeDasharray={bad ? '13 11' : undefined} strokeLinejoin="round" />{bad ? <g transform={`translate(${MX - 44},${ty})`}><path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke={C.red} strokeWidth={7} strokeLinecap="round" /></g> : <polygon points={`${MX - 18},${ty} ${MX - 42},${ty - 13} ${MX - 42},${ty + 13}`} fill={i ? S2 : C.green} />}</g>;
      })}<circle cx={srcX} cy={srcY} r={9} fill={C.orange} opacity={reach} /></Svg>
      <Lab x={MX - 16} y={m1 + MH + 44} w={MW + 32} center s={24} c={C.green} o={e('both', 14)}>string1: still on the air</Lab>
      <Lab x={MX - 16} y={m2 + MH + 44} w={MW + 32} center s={24} c={C.red} o={e('brace', 14, 20)}>string2: ended at the brace</Lab>
    </> : null}
    <Lab x={X} y={790} w={1220} center s={38} c={C.red} o={e('no', 14, 6) * (1 - msg)}>no: <span style={{fontFamily: mono}}>string2</span> does not live long enough</Lab>
    <CompilerMessage text={E_OUTER} x={X} y={Y} s={22} w={1316} at="msg" d={6} />
    <Illus x={X + 1316 - 244} y={Y + 16} t="output trimmed" o={e('msg', 12, 14)} />
    <Lab x={X} y={790} w={1270} center s={34} c={C.text} wt={600} o={e('msg', 16, 44)}>borrowed on line 6, dropped on line 7, still used on line 8</Lab>
  </>);
};
const Scr: React.FC<{t: string; c: string; n: string; s: number}> = ({t, c, n, s}) => <>
  <div style={{position: 'absolute', left: 16, top: 10, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.text}}>{n}</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 72, textAlign: 'center', fontFamily: mono, fontSize: s, fontWeight: 700, color: c}}>{t}</div></>;

// ------------------------------------------------------------------ S0403 You can see it. The compiler can't.
export const S0403: React.FC = () => {
  const S = useS(); const e = useE();
  const dark = e('doesnt', 40), sig = e('sig', 30), tick = e('both', 14);
  const FX0 = 60, FY = 216, FW = 1800, FH = 690, s = 30, lh = 45;
  const main = OUTER.split('\n'), fn = LONGEST.split('\n');
  const sy = 10 + 10 * lh; // the signature's row, inside the box
  const ln = (t: string, r: number, o = 1) => <div key={r} style={{position: 'absolute', left: 60, top: 22 + r * lh, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: o}}>{paintRust(t)}</div>;
  const sx = FX0 + 60, z = 1 + 0.24 * sig, sgw = LONGEST_SIG.length * s * 0.6;
  const chip = (t: string, r: number, c: string, col: number) => { const p = S.on('see') ? S.sp('see', r === 1 ? 4 : 12) : 0; return p > 0 ? <React.Fragment key={r}>
    <div style={{position: 'absolute', left: 60 + col * s * 0.6 + 18, top: 22 + (r + 0.5) * lh - 2, width: (1430 - 78 - col * s * 0.6) * Math.min(1, p), height: 5, background: rgba(c, 0.7)}} />
    <div style={{position: 'absolute', left: 1440, top: 22 + r * lh - 12, width: 300, height: 68, borderRadius: 34, background: rgba(c, 0.18), border: `3px solid ${c}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '60px', fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c, opacity: Math.min(1, p * 1.5)}}>{t}</div></React.Fragment> : null; };
  return (<>
    <H color={C.orange}>You can see it. The compiler can't.</H>
    <Fx x={FX0} y={FY} w={FW} h={FH} effects={[vignette({amount: 0.94 * dark, radius: 0.0, feather: 0.26, roundness: 1, center: [0.36, (22 + 10.5 * lh) / FH], color: '#0c0e12'})]}>
      <div style={{position: 'absolute', inset: 4, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxSizing: 'border-box'}} />
      {main.map((t, i) => ln(t, i))}
      {fn.slice(1).map((t, i) => ln(t, 11 + i))}
      {chip('19 characters', 1, S1, main[1].length)}{chip('3 characters', 4, S2, main[4].length)}
    </Fx>
    {/* the signature stays bright, outside the effect, and comes forward */}
    <div style={{position: 'absolute', left: sx + 170 * sig, top: FY + 22 + 10 * lh - 20 * sig, transformOrigin: '0 50%', transform: `scale(${z})`}}>
      <div style={{position: 'absolute', left: -20, top: -9, width: sgw + 40, height: lh + 18, borderRadius: 12, background: R.code, border: `3px solid ${C.orange}`, boxSizing: 'border-box', opacity: sig, boxShadow: `0 0 ${50 * sig}px ${rgba(C.orange, 0.35)}`}} />
      {[11, 19, 31, 43].map((c, i) => i === 0 ? null : <div key={c} style={{position: 'absolute', left: (c - 0.15) * s * 0.6, top: 0, width: 2.3 * s * 0.6, height: lh, borderRadius: 8, background: rgba(C.orange, 0.45), opacity: interpolate(tick, [0.15 * i, 0.4 + 0.15 * i], [0, 1], CL)}} />)}
      <div style={{position: 'relative', height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', fontWeight: 500}}>{paintRust(LONGEST_SIG)}</div>
    </div>
    <Lab x={60} y={920} w={1800} center s={36} c={C.text} wt={600} o={e('look', 16) * (1 - e('doesnt', 10))}>{S.on('see') ? 'a person can see this is safe' : 'result must refer to string1, and string1 is still there'}</Lab>
    <Lab x={60} y={920} w={1800} center s={36} c={C.text} wt={600} o={e('both', 16) * (1 - e('ref', 10))}>valid only as long as both arguments are</Lab>
    <Lab x={60} y={920} w={1800} center s={36} c={C.red} o={e('ref', 16, 4)}>refused: it might be wrong</Lab>
  </>);
};

// ------------------------------------------------------------------ S0501 Always the first (pause)
export const S0501: React.FC = () => {
  const S = useS(); const e = useE();
  const FXY = [100, 236] as const, s = 34, g = rustGeom(FXY[0], FXY[1], s);
  const toMain = e('main', 18), back = e('yes', 20), deskO = Math.max(1 - toMain, back) * e('dep', 16);
  const route = e('first', 28), yr = e('y', 24);
  const dead = e('yes', 18, 10);             // string2's light goes out
  const beat = S.on('first') ? Math.abs(Math.sin(S.f / 5)) : 0;
  const DY = 520;
  const ch = (x: number, n: string, c: string, lit: number, i: number) => <g key={n} transform={`translate(${x},${DY + 70})`}>
    <rect width={210} height={356} rx={14} fill="#2c313c" stroke="#14161b" strokeWidth={4} /><rect x={14} y={14} width={182} height={58} rx={8} fill={W.cream} /><text x={105} y={55} textAnchor="middle" fontFamily={mono} fontSize={38} fontWeight={700} fill={W.ink}>{n}</text>
    <circle cx={52} cy={122} r={21} fill="#14161b" /><circle cx={52} cy={122} r={17} fill={c} opacity={0.12 + 0.88 * lit} />{lit > 0 ? <circle cx={52} cy={122} r={36} fill={c} opacity={0.22 * lit} /> : null}
    {Array.from({length: 8}, (_, k) => <rect key={k} x={26} y={300 - k * 18} width={52} height={12} rx={3} fill={k > 5 ? C.red : c} opacity={lit * (k / 8 < 0.45 + 0.4 * Math.abs(Math.sin(S.f / 6 + i + k * 0.2)) ? 1 : 0.12) + 0.08} />)}
    <rect x={137} y={104} width={10} height={206} rx={5} fill="#0f1115" /><rect x={112} y={140 + i * 70} width={60} height={30} rx={6} fill={W.metalL} stroke="#14161b" strokeWidth={3} /><line x1={112} x2={172} y1={155 + i * 70} y2={155 + i * 70} stroke="#14161b" strokeWidth={3} />
    <text x={105} y={342} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={lit > 0.5 ? c : C.dim} opacity={back}>{i ? 'string2' : 'string1'}</text>
  </g>;
  const wav = (cx: number, cy: number, o: number, c: string) => [0, 1, 2].map(k => { const t = ((S.f / 26 + k / 3) % 1); return <path key={k} d={`M${cx + 20 + t * 70},${cy - 30 - t * 60} q${30 + t * 18},${30 + t * 60} 0,${60 + t * 120}`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" opacity={o * (1 - t)} />; });
  return (<>
    <H color={C.orange}>Always the first</H>
    <RustCard code={FIRST_PARAM} x={FXY[0]} y={FXY[1]} s={s} at="dep" hl={[
      {line: 1, at: 'first', color: S1, from: 4, to: 5}, {line: 0, at: 'first', from: 15, to: 25, color: S1}, {line: 0, at: 'first', from: 39, to: 46, color: S1}, {line: 0, at: 'y', from: 27, to: 34, color: C.slate}, {line: 0, at: 'diff', color: C.orange}]} />
    {deskO > 0 ? <div style={{position: 'absolute', inset: 0, opacity: deskO}}>
      <Svg>
        <Defs id="dsk" />
        <path d={`M140,${DY + 40} H1780 L1850,${DY + 450} H70 Z`} fill="url(#dsk-wood)" stroke="#22150c" strokeWidth={4} /><path d={`M70,${DY + 450} H1850 V${DY + 470} H70 Z`} fill="#22150c" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${150},${DY + 90 + i * 56} H1770`} stroke="#000" strokeWidth={2} opacity={0.14} />)}
        {ch(190, 'x', S1, 1, 0)}{ch(440, 'y', S2, 1 - dead, 1)}
        <Speaker x={1400} y={DY + 80} s={1.08} beat={route * beat} id="dskspk" />
        <Headphones x={850} y={DY + 226} s={1.1} />
        {/* x goes to the output; y only to the headphones */}
        <path d={`M295,${DY + 70} C295,${DY - 30} 1000,${DY + 20} 1120,${DY + 90} S1290,${DY + 210} 1396,${DY + 230}`} fill="none" stroke={S1} strokeWidth={11} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - route)} />
        <path d={`M650,${DY + 330} C740,${DY + 440} 800,${DY + 420} 872,${DY + 368}`} fill="none" stroke={S2} strokeWidth={9} strokeLinecap="round" strokeDasharray={340} strokeDashoffset={340 * (1 - yr)} opacity={1 - 0.6 * dead} />
        {wav(1660, DY + 240, route, S1)}{wav(1170, DY + 350, 0.6 * yr * (1 - dead), S2)}
      </Svg>
      <Lab x={1400} y={DY + 412} w={248} center s={26} c={W.cream} o={route}>on the air</Lab>
      <Lab x={850} y={DY + 170} w={330} center s={26} c={W.cream} o={yr}>{dead > 0.5 ? 'silent' : 'heard, not broadcast'}</Lab>
    </div> : null}
    <RustCard code={OUTER} x={100} y={492} s={22} w={900} at="main" d={8} out="yes" hl={[{line: 7, at: 'main', d: 30, color: C.orange}]} />
    <Question at="q" x={1060} y={520} w={720}>The same <span style={{fontFamily: mono, color: C.blue}}>main</span>. Does it compile now?</Question>
    <Ring x={1420} y={770} r={84} />
    <TerminalCard x={1200} y={236} s={22} w={630} at="still" lines={[O_LONG]} />
    <Lab x={1204} y={404} s={28} c={C.text} wt={600} o={e('same', 14)}>the calling code: <span style={{color: C.green, fontWeight: 800}}>the same</span></Lab>
    <Lab x={1204} y={446} s={28} c={C.text} wt={600} o={e('diff', 14)}>the contract: <span style={{color: C.orange, fontWeight: 800}}>different</span></Lab>
    <Lab x={1204} y={250} s={44} c={C.green} o={e('yes', 12) * (1 - e('still', 6))}>Yes</Lab>
    {void g}
  </>);
};

// ------------------------------------------------------------------ S0502 Made in here
/** The recording: a small tape box with the text on its label. */
const TapeBox: React.FC<{x: number; y: number; s?: number; o?: number; name?: string}> = ({x, y, s = 1, o = 1, name = 'result'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <rect width={232} height={88} rx={8} fill="#c9772e" stroke="#4a2710" strokeWidth={4} /><rect x={78} y={10} width={144} height={68} rx={4} fill={W.cream} />
    <circle cx={40} cy={44} r={28} fill="#23272f" stroke={W.metalL} strokeWidth={4} /><circle cx={40} cy={44} r={8} fill={W.metalL} />
    <text x={150} y={40} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={25} fill={W.ink}>{name}</text><text x={150} y={64} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={15} fill="#5b4f38">really long string</text>
  </g>
);
export const S0502: React.FC = () => {
  const S = useS(); const e = useE();
  const GY = 965;
  const goneP = S.on('ends') ? S.lin('ends', 44, 8) : 0, go = goneP * goneP * (3 - 2 * goneP);
  // "return the String itself": the same scene again, with the tape handed over before the van leaves
  const back = e('own', 26), hand = e('own', 28, 30), leave2 = S.on('caller') ? S.lin('caller', 44, 16) ** 2 : 0;
  const vx = 430 - 1500 * go + 1500 * back * (go > 0.99 ? 1 : 0) - 1500 * leave2;
  const aboard = S.on('own') ? 1 - Math.min(1, hand * 8) : 1;
  const tx = interpolate(hand, [0, 1], [430 + 274, 1056]), ty = interpolate(hand, [0, 1], [GY - 206, GY - 226]) - Math.sin(hand * Math.PI) * 70;
  const slip = e('made', 18) * (1 - e('own', 12)), a = e('fix', 26);
  const shake = S.on('dont') ? Math.sin((S.f - S.at('dont')) * 1.2) * 7 * interpolate(S.f, [S.at('dont'), S.at('dont', 22)], [1, 0], CL) : 0;
  return (<>
    <H color={C.red}>Made in here</H>
    <RustCard code={LOCAL_REF} x={100} y={232} s={34} at="from" out="cant" hl={[{line: 0, at: 'from', from: 36, to: 43, color: C.orange}, {line: 1, at: 'made', color: C.gold}, {line: 3, at: 'ends', color: C.red}]} />
    <CompilerMessage text={E_LOCAL} x={100} y={232} s={23} at="cant" d={8} out="own" />
    <Illus x={1215} y={244} t="output trimmed" o={e('cant', 12, 14) * (1 - e('own', 8))} />
    <RustCard code={OWNED} x={100} y={232} s={34} at="own" d={8} hl={[{line: 0, at: 'own', d: 20, from: 34, to: 40, color: C.green}, {line: 2, at: 'own', d: 26, color: C.green, from: 4, to: 10}]} />
    <Illus x={1300} y={244} t="for example" o={e('own', 12, 14)} />
    {/* the event's car park */}
    <div style={{position: 'absolute', left: 0, top: 560, width: 1920, height: 470, opacity: e('made', 16)}}>
      <svg width={1920} height={470} viewBox="0 560 1920 470" style={{overflow: 'visible'}}>
        <Defs id="ob" />
        <rect x={-60} y={GY - 10} width={2040} height={72} fill="#2a2d34" /><rect x={-60} y={GY - 14} width={2040} height={6} fill="#4a505c" />
        {/* the event: a striped marquee, far right */}
        <g transform={`translate(1450,${GY - 12})`}><path d="M0,-150 L190,-270 L380,-150 Z" fill="#8f4a3a" /><path d="M76,-198 L190,-270 L150,-150 H70 Z M304,-198 L190,-270 L230,-150 H310 Z" fill="#d5c8a8" opacity={0.75} /><path d="M8,-150 H372 V0 H8 Z" fill="#5b3a30" />{[0, 1, 2, 3].map(i => <rect key={i} x={30 + i * 92} y={-150} width={46} height={150} fill="#d5c8a8" opacity={0.28} />)}<path d="M150,0 V-96 Q190,-126 230,-96 V0 Z" fill="#1b1411" /><path d="M190,-270 V-304 L222,-294 L190,-284" fill={C.gold} stroke={W.metal} strokeWidth={4} /></g>
        {/* the parking bay */}
        <path d={`M400,${GY + 34} H1010`} stroke={W.cream} strokeWidth={6} opacity={0.65} strokeDasharray="40 18" />
        <text x={705} y={GY + 20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} letterSpacing={6} fill={W.cream} opacity={0.75}>BAY 4</text>
        <Van x={vx} y={GY} roll={-(go * (1 - back) + leave2) * 900} hatch={aboard > 0 ? <TapeBox x={274} y={-206} o={aboard} /> : null} />
        <Stander x={1352} y={GY} s={0.98} />
        {slip > 0 ? <g opacity={slip} transform={`translate(${1030 + shake},${GY - 268}) rotate(-4)`}>
          <rect width={224} height={132} fill="#f7ecc4" stroke="#8d7f5c" strokeWidth={2} /><text x={112} y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={25} fill={W.ink}>result is in</text><text x={112} y={72} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={W.ink}>the van, bay 4</text>
        </g> : null}
        {slip > 0 ? <g opacity={slip * interpolate(go, [0, 0.2], [0.6, 1], CL)}><path d={`M1100,${GY - 130} C1096,${GY - 90} 1070,${GY - 62} 1026,${GY - 50}`} fill="none" stroke={go > 0.5 ? C.red : C.orange} strokeWidth={6} strokeDasharray="14 10" /><polygon points={`996,${GY - 44} 1024,${GY - 64} 1026,${GY - 34}`} fill={go > 0.5 ? C.red : C.orange} /></g> : null}
        {hand > 0.01 ? <TapeBox x={tx} y={ty} s={interpolate(hand, [0, 1], [1, 0.92])} /> : null}
      </svg>
      {a > 0 && slip > 0 ? <div style={{position: 'absolute', left: 1122 + shake, top: GY - 560 - 200, opacity: slip}}><Hand s={62} p={a} /></div> : null}
    </div>
    <Lab x={380} y={800} w={570} center s={30} c={C.red} o={e('ends', 14, 44) * (1 - e('own', 8))}>gone, and the slip still points here</Lab>
    <Lab x={1032} y={690} w={280} center s={28} c={C.green} o={e('caller', 14, 20)}>the caller owns it</Lab>
  </>);
};

// ------------------------------------------------------------------ S0601 An excerpt
export const S0601: React.FC = () => {
  const S = useS(); const e = useE();
  const TY = 700, TH = 150, X0 = 250, X1 = 1670;
  const txt = 'Call me Ishmael. Some years ago...', cw = (X1 - X0 - 60) / txt.length, tx = X0 + 30;
  const inX = tx - 6, outX = tx + 15 * cw + 4;
  const novel = e('novel', 40), marks = S.on('part') ? S.sp('part', 4, {damping: 14, stiffness: 110}) : 0;
  const away = e('ok', 22, 14) * (1 - e('dropn', 14));
  const pull = S.on('dropn') ? S.lin('dropn', 40, 14) ** 2 : 0;
  const play = S.on('part') ? (S.f - S.at('part')) : 0;
  const px = interpolate(S.on('ok') ? S.f - S.at('ok') : 0, [0, 110], [outX + 10, X1 - 20], CL);
  const sp = msgGeom(0, 0, 10); void sp;
  return (<>
    <H color={C.teal}>A struct that holds a reference</H>
    <RustCard code={EXCERPT} x={100} y={236} s={36} at="struct" hl={[{line: 0, at: 'decl', from: 23, to: 27, color: C.orange}, {line: 1, at: 'decl', d: 14, from: 10, to: 13, color: C.orange}]} />
    <RustCard code={EXCERPT_USE} x={980} y={236} s={36} at="novel" w={720} hl={[{line: 1, at: 'part', from: 8, to: 28, color: C.gold}]} />
    <Lab x={110} y={464} w={1700} s={32} c={C.text} wt={600} o={e('means', 16) * (1 - e('part', 10))}>an <span style={{fontFamily: mono, color: C.teal}}>ImportantExcerpt</span> can't outlive the text its <span style={{fontFamily: mono}}>part</span> refers to</Lab>
    {novel > 0 ? <>
      <Svg>
        {/* the deck and its two reels */}
        <rect x={60} y={TY - 40} width={1800} height={TH + 84} rx={26} fill="#22262f" stroke={W.metalD} strokeWidth={4} opacity={novel} />
        <g opacity={novel}><Reel cx={148} cy={TY + TH / 2} r={92} turn={-play * 1.6 - pull * 900} full={0.75 * (1 - pull) + 0.02} /><Reel cx={1772} cy={TY + TH / 2} r={92} turn={-play * 1.6 - pull * 900} full={0.35 + 0.6 * pull} /></g>
        <rect x={X0 - 6} y={TY} width={X1 - X0 + 12} height={TH} rx={6} fill="#101217" opacity={novel} />
      </Svg>
      <div style={{position: 'absolute', left: X0, top: TY, width: (X1 - X0) * novel, height: TH, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: X1 - X0, height: TH, transform: `translateX(${pull * (X1 - X0 + 40)}px)`, background: 'linear-gradient(180deg,#8a5a36,#5f3b22)', borderRadius: 4}}>
          <svg width={X1 - X0} height={TH} style={{position: 'absolute', inset: 0}}>{Array.from({length: 142}, (_, i) => { const ci = Math.floor((i * 10 - 30) / cw), ch = txt[ci] ?? ' '; const h = /[A-Za-z]/.test(ch) ? 16 + 52 * rnd('nov' + i) : 4; return <rect key={i} x={i * 10 + 2} y={98 - h / 2 + 8} width={6} height={h} rx={3} fill="#f0d9b0" opacity={0.8} />; })}</svg>
          {txt.split('').map((ch, i) => <span key={i} style={{position: 'absolute', left: 30 + i * cw, top: 8, width: cw, textAlign: 'center', fontFamily: mono, fontSize: 36, fontWeight: 700, color: W.cream}}>{ch}</span>)}
        </div>
        {S.on('ok') && pull <= 0 ? <div style={{position: 'absolute', left: px - X0, top: 0, width: 5, height: TH, background: C.green}} /> : null}
      </div>
      <Lab x={1380} y={TY + TH + 56} w={290} style={{textAlign: 'right'}} s={28} c={C.gold} mono o={novel * (1 - e('dropn', 14))}>novel</Lab>
    </> : null}
    {/* the in and out markers, and the struct that holds them */}
    {marks > 0 ? <>
      <Svg>
        {[[inX - (1 - marks) * 120, 1], [outX + (1 - marks) * 120, -1]].map(([x, k], i) => <g key={i} opacity={Math.min(1, marks * 1.4)}>
          <path d={`M${x},${TY - 22} V${TY + TH + 22}`} stroke={C.orange} strokeWidth={9} strokeLinecap="round" /><path d={`M${x},${TY - 22} h${26 * k} M${x},${TY + TH + 22} h${26 * k}`} stroke={C.orange} strokeWidth={9} strokeLinecap="round" />
          <path d={`M${x},${TY - 26} C${x},${TY - 90} ${(inX + outX) / 2 + (i ? 90 : -90)},${TY - 60} ${(inX + outX) / 2 + (i ? 90 : -90)},${TY - 116}`} fill="none" stroke={C.orange} strokeWidth={5} opacity={1 - away} />
        </g>)}
      </Svg>
      <Lab x={inX - 30} y={TY + TH + 52} s={26} c={C.orange} o={marks}>in</Lab><Lab x={outX - 22} y={TY + TH + 52} s={26} c={C.orange} o={marks}>out</Lab>
      <div style={{position: 'absolute', left: (inX + outX) / 2 - 220, top: TY - 218 - away * 40, width: 440, height: 102, borderRadius: 14, background: '#22343a', border: `3px solid ${C.teal}`, opacity: Math.min(1, marks * 1.5) * (1 - 0.86 * away), textAlign: 'center', boxSizing: 'border-box', boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
        <div style={{fontFamily: mono, fontSize: 29, fontWeight: 700, color: C.teal, marginTop: 10}}>ImportantExcerpt</div><div style={{fontFamily: mono, fontSize: 26, color: C.text}}>part: <span style={{color: C.orange}}>in … out</span></div>
      </div>
      <Lab x={982} y={520} w={760} s={30} c={C.green} o={e('ok', 14) * (1 - e('dropn', 10))}>the excerpt is put away; the novel runs on</Lab>
      <Lab x={982} y={508} s={27} c={C.red} o={e('dropn', 14, 40) * (1 - 0)}>nothing left between the markers</Lab>
    </> : null}
    {S.on('err') ? <div style={{position: 'absolute', left: 980, top: 566, opacity: e('err', 12), borderRadius: 12, background: R.term, border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `6px solid ${C.red}`, padding: '12px 22px', fontFamily: mono, fontSize: 27, whiteSpace: 'pre'}}>{paintRustc(E_NOVEL, 'error')}</div> : null}
    <Illus x={1420} y={506} t="for example, output trimmed" o={e('err', 12)} />
  </>);
};
void Tick; void useGapDim;
