// Cold open, title, and "References that outlive their data".
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, FONT, H, In, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust, paintRustc} from '../rustkit';
import {Fx, Lab, Illus, Badge} from '../motifs';
import {R} from '../palette';
import {W, mono, Corridor, OnAir, Portable, Strip, Defs, useE} from '../world';
import {DANGLING, VALID, E_DANGLING, E_UNINIT, O_VALID} from '../code';

// ------------------------------------------------------------------ S0001 Pointing at something that's gone
export const S0001: React.FC = () => {
  const S = useS(); const e = useE();
  const back = S.on('arrow') ? S.ease('arrow', 52) : 0;
  const gone = e('gone', 26), note = 1 - e('wont', 34, 6);
  const z = 1.95 - 0.95 * back;                       // camera: close on the note, then pulled back to show the studio
  const cx = interpolate(back, [0, 1], [520, 960]), cy = interpolate(back, [0, 1], [430, 540]);
  const pulse = S.on('there') && !S.on('gone') ? 0.5 + 0.5 * Math.sin((S.f - S.at('there')) / 8) : 0;
  return (<>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${960 - cx * z}px,${540 - cy * z}px) scale(${z})`}}>
      <Corridor note={note} light={1 - gone} guest={1 - e('gone', 14)} nod={pulse} />
      <Svg>
        {back > 0 ? <g opacity={note}>
          {[[19, '#1a120c'], [10, C.orange]].map(([w, c], k) => {
            const p = e('arrow', 26, 24), L = 520;
            return <g key={k}><path d="M640,446 Q890,400 1124,494" fill="none" stroke={c as string} strokeWidth={w as number} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
              <polygon points="1156,508 1107,511 1123,470" fill={c as string} stroke={c as string} strokeWidth={k ? 2 : 11} strokeLinejoin="round" opacity={interpolate(p, [0.8, 1], [0, 1], CL)} /></g>;
          })}
        </g> : null}
      </Svg>
    </div>
    <Lab x={380} y={905} w={210} center s={34} c={C.orange} o={e('arrow', 14, 44) * note}><span style={{fontFamily: mono}}>&x</span><br /><span style={{fontSize: 26, color: C.text}}>the reference</span></Lab>
    <Lab x={1180} y={905} w={280} center s={34} c={C.gold} o={e('arrow', 14, 44) * (1 - gone)}><span style={{fontFamily: mono}}>x</span><br /><span style={{fontSize: 26, color: C.text}}>the value</span></Lab>
    <Lab x={1180} y={905} w={280} center s={30} c={C.red} o={e('gone', 18, 14)}>gone</Lab>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  // the lamp warms up: two flickers, then steady
  const t = S.f - S.at('title');
  const warm = interpolate(t, [2, 6, 9, 14, 18, 24, 44], [0, 0.35, 0.12, 0.5, 0.3, 0.75, 1], CL);
  const sub = "lifetimes: what 'a says, and what it doesn't";
  const n = Math.floor(sub.length * S.lin('sub', 46));
  const cut = sub.slice(0, n), k = cut.indexOf("'a");
  const tl = interpolate(t, [18, 50], [0, 1], CL);
  return (<>
    <OnAir cx={960} y={150} s={1.15} on={warm} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 530, textAlign: 'center', fontFamily: FONT, fontSize: 138, fontWeight: 800, letterSpacing: -2, color: '#fff3e4', opacity: tl, textShadow: `0 -10px 60px ${rgba('#ff4a3d', 0.55 * tl)}`}}>Long Enough to Borrow</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 600, color: C.dim, whiteSpace: 'pre'}}>
      {k < 0 ? cut : <>{cut.slice(0, k)}<span style={{fontFamily: mono, color: C.orange, fontWeight: 700}}>'a</span>{cut.slice(k + 2)}</>}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 Every reference has a lifetime
export const S0101: React.FC = () => {
  const S = useS(); const e = useE();
  const X = 520, Y = 330, s = 42, g = rustGeom(X, Y, s);
  // the radio is carried down the lines: 0 -> 6, then once more on "more"
  const pass = (k: string) => S.on(k) ? interpolate(S.f, [S.at(k), S.at(k) + 84], [0, 6], CL) : 0;
  const p1 = pass('run'), p2 = S.on('more') ? pass('more') : -1;
  const pos = p2 >= 0 ? p2 : p1;
  const level = interpolate(pos, [2.6, 3.1, 5.6, 6], [0, 1, 1, 0], CL);
  const seen = p2 >= 0 ? 6 : p1;
  const ry = g.lineY(pos) - 156;
  const tint = Math.max(0, Math.min(6, seen) - 2.5);
  const lab = interpolate(S.f, [S.at('run', 84), S.at('run', 96)], [0, 0.6], CL) * (1 - e('never', 30));
  const ghost = S.on('types') ? e('types', 16) * (1 - e('ty', 40, 20)) : 0;
  return (<>
    <H color={C.orange}>Every reference has a lifetime</H>
    <RustCard code={VALID} x={X} y={Y} s={s} w={660} at="code">
      {tint > 0 ? <div style={{position: 'absolute', left: 12, right: 12, top: g.lineTop(3) - Y, height: Math.min(3.0, tint) * g.lh, background: rgba(C.orange, 0.2), borderLeft: `6px solid ${C.orange}`, borderRadius: 6, mixBlendMode: 'screen'}} /> : null}
    </RustCard>
    <Portable x={100} y={ry} level={level} s={1.16} />
    <Svg><path d={`M456,${g.lineY(pos)} L${X - 14},${g.lineY(pos)}`} stroke={level > 0.2 ? C.orange : C.dim} strokeWidth={5} /><polygon points={`${X - 2},${g.lineY(pos)} ${X - 24},${g.lineY(pos) - 11} ${X - 24},${g.lineY(pos) + 11}`} fill={level > 0.2 ? C.orange : C.dim} /></Svg>
    <Lab x={X + 676} y={g.lineY(4) - 38} s={60} c={C.orange} mono o={lab}>'a</Lab>
    {ghost > 0 ? <div style={{position: 'absolute', left: X + 700, top: g.lineY(1) - 44, opacity: ghost}}><Badge t=": i32" s={34} /></div> : null}
    <Lab x={X + 866} y={g.lineY(1) - 34} s={26} c={C.dim} o={ghost}>a type, worked out for you</Lab>
    <Lab x={1290} y={g.lineY(3) - 24} w={540} s={38} c={C.text} o={e('run', 18, 60)} wt={600}><span style={{color: C.orange, fontWeight: 800}}>lifetime</span> =<br />where a reference is valid</Lab>
    <Lab x={1290} y={g.lineY(5) - 4} w={540} s={32} c={C.dim} o={e('never', 18)} wt={600}>usually worked out for you</Lab>
    <Lab x={160} y={908} w={1600} center s={40} c={C.text} o={e('more', 18)} wt={600}>written when references could be related in <span style={{color: C.gold, fontWeight: 800}}>more than one way</span></Lab>
  </>);
};

// ------------------------------------------------------------------ S0102 A dangling reference
/** A small tuned receiver window showing one cell of memory. */
const Receiver: React.FC<{x: number; y: number; dead: number; seed: number}> = ({x, y, dead, seed}) => {
  const w = 330, h = 190;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>
      <div style={{position: 'absolute', inset: -16, borderRadius: 24, background: `linear-gradient(180deg, ${W.woodL}, ${W.wood} 20%, ${W.woodD})`, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', inset: -5, borderRadius: 12, border: `4px solid ${W.brass}`, background: '#14161b'}} />
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, #4a3c1e, #1d1a14)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 110, fontWeight: 700, color: C.gold}}>5</div>
      {dead > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, opacity: Math.min(1, dead * 1.2)}}>
          <Fx w={w / 3 + 1} h={h / 3 + 1} effects={[noise({amount: 1, seed})]} style={{transform: 'scale(3)', transformOrigin: '0 0', imageRendering: 'pixelated'}}>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#8a8a88,#6f7072)'}} />
          </Fx>
        </div>
      ) : null}
    </div>
  );
};
export const S0102: React.FC = () => {
  const S = useS(); const e = useE();
  const X = 100, Y = 250, s = 33, g = rustGeom(X, Y, s);
  const dead = e('close', 22, 4);
  const MX = 800, MY = 534, ms = 21, mg = msgGeom(MX, MY, ms);
  const rx = 1560, ry = 350, cellX = 900, cellY = 250;
  const lit: [string, number, number][] = [['bor', 6, 5], ['drop', 8, 6], ['used', 11, 8]];
  return (<>
    <H color={C.red}>A dangling reference</H>
    <RustCard code={DANGLING} x={X} y={Y} s={s} w={640} at="job" d={8} hl={[
      {line: 3, at: 'inner', color: C.slate, from: 4, to: 5}, {line: 6, at: 'inner', color: C.slate, from: 4, to: 5}, {line: 4, at: 'inner', color: C.gold, from: 8, to: 18},
      {line: 6, at: 'close', color: C.red}, ...lit.map(([k, , l]) => ({line: l, at: k, color: C.red}))]} />
    <In at="inner" x={cellX} y={cellY} w={330} h={190} from="pop"><Receiver x={0} y={0} dead={dead} seed={Math.floor(S.f / 2) % 97} /></In>
    <Lab x={cellX} y={cellY + 210} w={330} center s={26} c={C.dim} o={e('inner', 14, 6)}><span style={{fontFamily: mono, color: C.text}}>x</span>{dead > 0.5 ? ', given back' : "'s place in memory"}</Lab>
    <Svg>{S.on('inner', 10) ? <>
      <path d={`M${rx},${ry} C${rx - 110},${ry + (dead > 0 ? 8 * Math.sin(S.f / 3) * dead : 0)} ${cellX + 450},${ry} ${cellX + 362},${ry}`} fill="none" stroke={dead > 0.5 ? C.red : C.orange} strokeWidth={6} strokeDasharray={dead > 0.5 ? '14 10' : undefined} opacity={e('inner', 16, 10)} />
      <polygon points={`${cellX + 348},${ry} ${cellX + 376},${ry - 14} ${cellX + 376},${ry + 14}`} fill={dead > 0.5 ? C.red : C.orange} opacity={e('inner', 16, 10)} /></> : null}</Svg>
    {S.on('inner', 8) ? <div style={{position: 'absolute', left: rx, top: ry - 56, width: 150, height: 112, borderRadius: 18, background: `linear-gradient(180deg,#3a3f4a,#1b1e25)`, border: `4px solid ${dead > 0.5 ? C.red : C.orange}`, opacity: e('inner', 14, 8), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 60, fontWeight: 700, color: C.text}}>r</div> : null}
    <Lab x={rx - 60} y={ry + 70} w={270} center s={26} c={C.red} o={e('still', 14)}>still points here</Lab>
    <CompilerMessage text={E_DANGLING} x={MX} y={MY} s={ms} w={1010} at="no" stagger={3} />
    <Illus x={1566} y={548} t="output trimmed" o={e('no', 12, 10)} />
    {lit.map(([k, i]) => S.on(k) ? <div key={k} style={{position: 'absolute', left: mg.colX(3) - 6, top: mg.lineTop(i) + 1, width: 880 * e(k, 12), height: mg.lh - 2, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), borderRadius: 8, boxSizing: 'border-box'}} /> : null)}
  </>);
};

// ------------------------------------------------------------------ S0103 Is r a null?
export const S0103: React.FC = () => {
  const S = useS(); const e = useE();
  const PX = 960, PY = 220, PW = 820, RH = 118;
  const val = e('value', 18, 6);
  const shake = S.on('cant') ? Math.sin((S.f - S.at('cant')) * 1.3) * 10 * interpolate(S.f, [S.at('cant', 16), S.at('cant', 40)], [1, 0], CL) : 0;
  const tune = e('cant', 18);
  const rows = [['18:00', 'The News'], ['18:30', 'to be announced'], ['19:30', 'Light Orchestra'], ['20:15', 'The Late Story']];
  const ty = PY + 168;
  return (<>
    <H color={C.teal}><span style={{fontFamily: mono, fontSize: 56}}>let r;</span>&nbsp; with no value</H>
    {/* code */}
    <div style={{position: 'absolute', left: 100, top: 300, width: 540, height: 190, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: e('let', 12)}}>
      <div style={{position: 'absolute', left: 36, top: 26, fontFamily: mono, fontSize: 46, whiteSpace: 'pre'}}>{paintRust('let r;')}</div>
      {val > 0 ? <div style={{position: 'absolute', left: 36, top: 100, fontFamily: mono, fontSize: 46, whiteSpace: 'pre', opacity: val, transform: `translateX(${(1 - val) * -30}px)`}}>{paintRust('r = &x;')}</div> : null}
    </div>
    <Lab x={100} y={520} s={34} c={C.text} o={e('null', 14)} wt={600}>a null? <span style={{color: C.red, fontWeight: 800, opacity: e('null', 10, 34)}}>No.</span></Lab>
    {/* the listings page */}
    <In at="let" d={4} x={PX} y={PY} w={PW} h={690} from="right">
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg,#f7f0dd,#e6dbbd)`, boxShadow: '0 24px 50px rgba(0,0,0,0.5)', borderRadius: 6}} />
      <div style={{position: 'absolute', left: PW / 2 - 1, top: 0, width: 2, height: 690, background: rgba('#8a7c58', 0.12)}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 26, borderBottom: `5px solid ${W.ink}`, height: 92, fontFamily: FONT, color: W.ink}}>
        <span style={{fontSize: 54, fontWeight: 800, letterSpacing: 1}}>This Evening</span><span style={{position: 'absolute', right: 0, bottom: 16, fontSize: 26, fontWeight: 600}}>programme listings</span>
      </div>
      {rows.map(([t, n], i) => {
        const me = i === 1;
        return (
          <div key={t} style={{position: 'absolute', left: 40, right: 40, top: 168 + i * RH - 24, height: RH, borderBottom: `2px solid ${rgba(W.ink, 0.25)}`, color: W.ink, fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 34}}>
            <span style={{fontSize: 34, fontWeight: 700, width: 110, opacity: me && val < 0.5 ? 0.4 : 1}}>{t}</span>
            {me ? <>
              <span style={{position: 'absolute', left: 144, fontSize: 38, fontStyle: 'italic', opacity: 0.45 * (1 - val)}}>{n}</span>
              <span style={{position: 'absolute', left: 144, fontSize: 42, fontWeight: 800, opacity: val, clipPath: `inset(0 ${(1 - val) * 100}% 0 0)`}}>The Evening Play</span>
            </> : <span style={{fontSize: 38, fontWeight: 600}}>{n}</span>}
          </div>
        );
      })}
      {S.on('name') ? <div style={{position: 'absolute', left: 30, right: 30, top: 168 + RH - 32, height: RH + 6, border: `5px solid ${val > 0.5 ? '#2f9e68' : '#8d7f5c'}`, borderRadius: 12, opacity: e('name', 14)}} /> : null}
      {S.on('name') ? <div style={{position: 'absolute', right: 50, top: 168 + RH - 2, width: 72, height: 62, borderRadius: 10, background: W.ink, color: W.cream, fontFamily: mono, fontSize: 40, fontWeight: 700, textAlign: 'center', lineHeight: '58px', transform: `scale(${S.sp('name')})`}}>r</div> : null}
    </In>
    {/* a listener's pointer, tuning to the slot */}
    {S.on('cant') ? (
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <Defs id="lis" />
        <g transform={`translate(${780 + shake * (1 - val)},${ty + RH + 35}) scale(${tune})`}>
          <circle r={64} fill="url(#lis-dark)" stroke={W.brass} strokeWidth={7} />
          {Array.from({length: 24}, (_, i) => <line key={i} x1={0} y1={-60} x2={0} y2={-50} stroke={W.cream} strokeWidth={3} transform={`rotate(${i * 15})`} />)}
          <g transform={`rotate(${90 + shake * 2 * (1 - val)})`}><circle r={40} fill="#2c3038" /><rect x={-5} y={-38} width={10} height={34} rx={4} fill={val > 0.5 ? C.green : C.red} /></g>
          <path d="M72,0 H172" stroke={val > 0.5 ? C.green : C.red} strokeWidth={7} strokeDasharray={val > 0.5 ? undefined : '10 12'} /><polygon points="192,0 166,-14 166,14" fill={val > 0.5 ? C.green : C.red} />
        </g>
      </svg>
    ) : null}
    {S.on('cant') ? (
      <div style={{position: 'absolute', left: 100, top: 770, opacity: e('cant', 12, 16) * (1 - 0.65 * val)}}>
        <div style={{width: 800, boxSizing: 'border-box', borderRadius: 14, background: R.term, border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `6px solid ${C.red}`, padding: '20px 26px', fontFamily: mono, fontSize: 25, lineHeight: 1.5}}>{paintRustc(E_UNINIT, 'error')}</div>
      </div>) : null}
    <Illus x={100} y={720} t="for example, output trimmed" o={e('cant', 12, 16) * (1 - 0.65 * val)} />
    <Lab x={100} y={580} w={560} s={34} c={C.green} o={e('find', 16)}>no null to find later</Lab>
  </>);
};

// ------------------------------------------------------------------ S0104 Comparing the two
export const S0104: React.FC = () => {
  const S = useS(); const e = useE();
  const X = 100, Y = 262, s = 38, lh = s * 1.5, g = rustGeom(X, Y, s);
  const m = e('out', 34);
  const mid = (a: number, b: number) => a + (b - a) * m;
  // each line of the first program moves to its place in the second (row, indent in spaces)
  const L: {t: string; r: [number, number]; c: [number, number]; o: [number, number]}[] = [
    {t: 'fn main() {', r: [0, 0], c: [0, 0], o: [1, 1]},
    {t: 'let r;', r: [1, 3], c: [4, 4], o: [1, 0]},
    {t: '{', r: [3, 2.4], c: [4, 4], o: [1, 0]},
    {t: 'let x = 5;', r: [4, 1], c: [8, 4], o: [1, 1]},
    {t: 'r = &x;', r: [5, 3], c: [8, 8], o: [1, 1]},
    {t: '}', r: [6, 3.6], c: [4, 4], o: [1, 0]},
    {t: 'println!("r: {r}");', r: [8, 5], c: [4, 4], o: [1, 1]},
    {t: '}', r: [9, 6], c: [0, 0], o: [1, 1]},
  ];
  const rows = mid(10, 7), H0 = 44 + rows * lh;
  const top = (r: number) => Y + 22 + r * lh;
  const a0 = mid(top(1), top(3)), a1 = mid(top(10) - 4, top(6));
  const b0 = mid(top(4), top(1)), b1 = mid(top(7), top(7) - 4);
  const ga = e('a', 24), gb = e('b', 24);
  const bad = e('short', 16, 10) * (1 - e('out', 10));
  const ok = e('longer', 16);
  return (<>
    <H color={C.orange}>The borrow checker compares scopes</H>
    <div style={{position: 'absolute', left: X, top: Y, width: 700, height: H0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: e('bc', 12)}} />
    {L.map((l, i) => {
      const o = l.o[0] + (l.o[1] - l.o[0]) * m;
      return o > 0.01 ? <div key={i} style={{position: 'absolute', left: g.colX(0) + mid(l.c[0], l.c[1]) * s * 0.6, top: top(mid(l.r[0], l.r[1])), height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: o * e('bc', 12)}}>{paintRust(l.t)}</div> : null;
    })}
    {m > 0.6 ? <div style={{position: 'absolute', left: g.colX(4), top: top(3), height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: interpolate(m, [0.7, 1], [0, 1], CL)}}>{paintRust('let ')}</div> : null}
    <Strip x={840} y0={a0} y1={a0 + (a1 - a0) * ga} color={C.orange} label="'a" hatch={[top(7), top(10) - 4]} hatchO={bad} labelAt={40} />
    <Strip x={960} y0={b0} y1={b0 + (b1 - b0) * gb} color={C.slate} label="'b" labelAt={40} />
    <Lab x={840} y={Y - 44} s={28} c={C.dim} w={92} center o={ga} mono>r</Lab>
    <Lab x={960} y={Y - 44} s={28} c={C.dim} w={92} center o={gb} mono>x</Lab>
    <Lab x={1110} y={top(7) + 22} w={520} s={30} c={C.red} o={bad}>nothing to broadcast: <span style={{fontFamily: mono}}>x</span> is gone</Lab>
    <Svg>{bad > 0 ? <path d={`M1096,${top(7) + 42} H942`} stroke={C.red} strokeWidth={5} opacity={bad} /> : null}{bad > 0 ? <polygon points={`936,${top(7) + 42} 960,${top(7) + 30} 960,${top(7) + 54}`} fill={C.red} opacity={bad} /> : null}</Svg>
    <In at="a" x={1110} y={290} w={740} from="right"><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600}}><span style={{fontFamily: mono, color: C.orange, fontWeight: 700}}>'a</span>&nbsp; how long <span style={{fontFamily: mono}}>r</span>, the reference, lasts</div></In>
    <In at="b" x={1110} y={352} w={740} from="right"><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600}}><span style={{fontFamily: mono, color: C.slate, fontWeight: 700}}>'b</span>&nbsp; how long <span style={{fontFamily: mono}}>x</span>, the data, lives</div></In>
    {/* the verdict */}
    {S.on('short') ? <div style={{position: 'absolute', left: 1110, top: 470, opacity: e('short', 12, 40) * (1 - m), fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.red, border: `4px solid ${C.red}`, borderRadius: 14, padding: '8px 26px'}}>rejected</div> : null}
    {S.on('longer') ? <div style={{position: 'absolute', left: 1110, top: 470, opacity: ok, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.green, border: `4px solid ${C.green}`, borderRadius: 14, padding: '8px 26px'}}>always valid</div> : null}
    <TerminalCard x={1110} y={640} s={34} w={560} at="prints" lines={[O_VALID]} />
  </>);
};
