// Scenes for section 7: From bags to code
import React from 'react';
import {C, FONT, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Code, geo, Mark, Lab, Cap, Y22, FTITLE, txt, clamp01, lerp, mix, bump, MONOF, paintFstar, paintRs, PathDraw, Timeline, Bag, FWD, BACK, PAPER, INK} from '../motifs';

// ---------------------------------------------------------------- S7-1 · Writing code while walking forward
const W1 = 'i <-- choose_fwd i32 true 0 0;';
const W2 = 'z <-- i32_add i 1;';
const W3 = '(x0, y0) <-- choose_back i32 true 0 0 z;';
export const F23: React.FC = () => {
  const S = useS();
  const x1 = 160, x2 = 1760, ty = 300, xa = 560, xb = 1360;
  const CX = 360, CY = 560, cs = 34;
  const g = geo(CX, CY, cs);
  // the walker
  let wx = x1 + 20;
  if (S.on('3.04s')) wx = lerp(x1 + 20, xa, S.ease('3.04s', S.at('9.92s') - S.at('3.04s')));
  if (S.on('s2')) wx = lerp(xa, 900, S.ease('s2', 40));
  if (S.on('s3')) wx = lerp(900, xb - 40, S.ease('s3', 30));
  const typed = (k: string, t: string) => S.on(k) ? t.slice(0, Math.round(t.length * S.lin(k, 22))) : '';
  const l1 = typed('11.68s', W1), l2 = typed('17.04s', W2), l3 = typed('21.44s', W3);
  const caretLine = S.on('21.44s') ? 3 : S.on('17.04s') ? 2 : 1;
  const caretCol = caretLine === 3 ? l3.length : caretLine === 2 ? l2.length : l1.length;
  const blink = Math.floor(S.f / 12) % 2 === 0;
  const unzip = S.on('19.68s') ? S.ease('19.68s', 16) : 0;
  const lazy = S.on('27.52s') ? S.ease('27.52s', 26) : 0;
  return (
    <>
      <H at="0.2s" color={FWD}>Writing code while walking forward</H>
      <Timeline x1={x1} x2={x2} y={ty} xa={xa} xb={xb} p={S.ease('0.40s', 22)} endL="'a ends" />
      <Lab x={xb - 150} w={300} center y={ty - 118} s={26} c={C.dim} o={S.lin('0.40s', 12, 10)} mono>assert!(x == 1)</Lab>
      <In at="0.40s" d={8} x={0} y={0} from="up">
        <Code x={CX} y={CY} w={1200} s={cs} lang="fstar" title={FTITLE} chip={<Y22 />} lines={[{t: l1, c: undefined}, l2, l3, '']} />
      </In>
      {/* line colours: forward blue, backward magenta */}
      {l1 ? <Mark g={g} line={1} a={0} b={l1.length} c={FWD} kind="hl" o={0.8} /> : null}
      {l3 ? <Mark g={g} line={3} a={0} b={l3.length} c={BACK} kind="hl" o={0.8} /> : null}
      {S.on('12.84s') ? <Mark g={g} line={1} a={0} b={1} c={FWD} kind="under" o={S.lin('12.84s', 8)} /> : null}
      {S.on('23.04s') ? <Mark g={g} line={3} a={W3.indexOf('true')} b={W3.indexOf('true') + 8} c={C.amber} kind="under" o={S.lin('23.04s', 8)} /> : null}
      {S.on('25.52s') ? <Mark g={g} line={3} a={W3.length - 2} b={W3.length - 1} c={BACK} kind="under" o={S.lin('25.52s', 8)} /> : null}
      {S.on('6.88s') && blink ? <div style={{position: 'absolute', left: g.col(caretCol) + 2, top: g.line(caretLine) + 6, width: 4, height: g.lh - 12, background: C.text}} /> : null}
      {/* the walker on the track */}
      {S.on('3.04s') ? (
        <svg style={{position: 'absolute', left: wx - 18, top: ty - 64, overflow: 'visible', opacity: S.lin('3.04s', 8)}} width={36} height={44}>
          <path d="M18,40 L4,14 A16,16 0 1 1 32,14 Z" fill={C.gold} stroke="#7a5a10" strokeWidth={2} />
          <circle cx={18} cy={12} r={6} fill="#3a2a08" />
        </svg>
      ) : null}
      {S.on('3.04s') ? <Lab x={wx - 100} w={200} center y={ty - 112} s={24} c={C.gold} o={S.lin('3.04s', 8) * (1 - S.lin('9.92s', 8))}>walking once</Lab> : null}
      {/* a bag drops onto the track at the call */}
      {S.on('9.92s') ? (
        <div style={{position: 'absolute', left: 0, top: (1 - S.sp('9.92s', 0, {damping: 12})) * -80, opacity: S.lin('9.92s', 6)}}>
          <svg style={{position: 'absolute', left: xa + 87, top: ty + 14}} width={6} height={30}><line x1={3} y1={0} x2={3} y2={30} stroke="#c9d1e8" strokeWidth={4} /></svg>
          <Bag x={xa + 90} y={ty + 64} w={130} h={110} label="A(ρ)" open={unzip} />
        </div>
      ) : null}
      {S.on('27.52s') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <line x1={xa + 160} y1={ty + 100} x2={lerp(xa + 160, xb, lazy)} y2={ty + 100} stroke={BACK} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" />
            <circle cx={lerp(xa + 160, xb, lazy)} cy={ty + 100} r={9} fill={BACK} />
          </svg>
          <Lab x={(xa + xb) / 2 - 200} w={400} center y={ty + 116} s={28} c={BACK} o={S.lin('27.52s', 10, 10)} italic>opened only when needed</Lab>
        </>
      ) : null}
      {S.on('0.40s') ? <Illus x={1640} y={ty + 110} at="0.40s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S7-2 · Types, matches, and the callee's side
const ROWS: {k: string; full: string; off: [number, number][]; keep: string}[] = [
  {k: '2.44s', full: '&mut T', off: [[0, 5]], keep: 'T'},
  {k: '5.44s', full: '&T', off: [[0, 1]], keep: 'T'},
  {k: '8.32s', full: 'Box<T>', off: [[0, 4], [5, 6]], keep: 'T'},
];
const SLIDE: Record<number, string> = {0: '3.76s', 1: '6.20s', 2: '9.00s'};
export const F24: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 250, rh = 76, ts = 40, cw = ts * 0.6;
  const PILE = 580;
  const fold = S.on('13.04s') ? S.ease('13.04s', 18, 10) : 0;
  const N1 = {x: 1040, y: 240};
  const SY = 620;
  const retIn = S.on('27.12s') ? S.ease('27.12s', 18) : 0;
  const drop = S.on('31.04s') ? S.ease('31.04s', 14) : 0;
  const yLit = S.on('34.20s') ? S.lin('34.20s', 10) : 0;
  const close = S.on('35.56s') ? S.ease('35.56s', 16) : 0;
  const dup = S.on('43.04s') ? S.ease('43.04s', 20) : 0;
  return (
    <>
      <H at="0.2s" color={C.violet}>Types, matches, and the callee's side</H>
      {/* the table of wrappers */}
      <In at="1.12s" x={TX} y={TY} w={760} h={rh * 3 + 20} from="fade">
        <div style={{width: 760, height: rh * 3 + 20, borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.35)}`}} />
        <div style={{position: 'absolute', left: PILE - 30, top: 10, width: 2, height: rh * 3, background: rgba(C.line, 0.9)}} />
        <Lab x={PILE - 10} y={-38} s={24} c={C.dim}>set aside</Lab>
      </In>
      {ROWS.map((r, i) => {
        if (!S.on(r.k)) return null;
        const sl = S.ease(SLIDE[i], 18);
        const y = TY + 18 + i * rh;
        return (
          <div key={i} style={{opacity: S.lin(r.k, 8)}}>
            {/* the wrapper pieces, sliding off onto the pile */}
            {r.off.map(([a, b], j) => (
              <div key={j} style={{position: 'absolute', left: lerp(TX + 270 + a * cw, PILE + 10 + j * (4 * cw + 10), sl), top: y, fontFamily: MONOF, fontSize: ts, whiteSpace: 'pre', color: C.orange, fontWeight: 700, opacity: 1 - 0.55 * sl}}>{r.full.slice(a, b)}</div>
            ))}
            {/* what stays: T */}
            <div style={{position: 'absolute', left: TX + 30, top: y, fontFamily: MONOF, fontSize: ts, fontWeight: 700, whiteSpace: 'pre', opacity: 0.5 + 0.5 * (1 - sl)}}>{paintRs(r.full)}</div>
            <div style={{position: 'absolute', left: TX + 196, top: y + 2, ...txt(32, 700, C.dim)}}>⇒</div>
            <div style={{position: 'absolute', left: TX + 270 + r.full.indexOf('T') * cw - sl * r.full.indexOf('T') * cw, top: y, fontFamily: MONOF, fontSize: ts, fontWeight: 700, color: mix(C.orange, C.slate, sl)}}>T</div>
          </div>
        );
      })}
      {/* s1: a match on a known constructor produces none */}
      {S.on('13.04s') ? (
        <div style={{position: 'absolute', left: N1.x, top: N1.y, opacity: S.lin('13.04s', 10)}}>
          <div style={{position: 'absolute', left: 0, top: 0, ...txt(30, 800, C.violet, true), padding: '6px 18px', borderRadius: 10, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12), opacity: 1 - fold}}>match</div>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={400} height={200}>
            <line x1={60} y1={50} x2={lerp(20, 60, fold)} y2={lerp(110, 50, fold)} stroke={C.slate} strokeWidth={4} opacity={1 - fold} />
            <line x1={60} y1={50} x2={lerp(160, 60, fold * 0)} y2={110} stroke={C.green} strokeWidth={4} opacity={1 - fold} />
          </svg>
          <div style={{position: 'absolute', left: lerp(-20, 0, fold), top: lerp(112, 0, fold), ...txt(26, 700, C.slate), border: `2px solid ${C.slate}`, borderRadius: 8, padding: '2px 12px', opacity: 1 - fold, transform: `scale(${1 - 0.5 * fold})`}}>other arm</div>
          <div style={{position: 'absolute', left: lerp(130, 0, fold), top: lerp(112, 4, fold), ...txt(26, 800, C.green), border: `2px solid ${C.green}`, borderRadius: 8, padding: '2px 12px', background: rgba(C.green, 0.12)}}>the known arm</div>
          <Lab x={240} y={lerp(116, 8, fold)} s={26} c={C.text} o={fold}>constructor known: no match</Lab>
        </div>
      ) : null}
      {S.on('15.92s') ? (
        <div style={{position: 'absolute', left: N1.x, top: 330, opacity: S.lin('15.92s', 10)}}>
          <Lab x={0} y={0} s={26} c={C.text}>value unknown: a real match</Lab>
          <div style={{position: 'absolute', left: 0, top: 44, padding: '10px 20px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.violet, 0.45)}`, fontFamily: MONOF, fontSize: 30, whiteSpace: 'pre', lineHeight: 1.4}}>
            {['match l with', '| ListNil -> …', '| ListCons x tl -> …'].map((t, i) => <div key={i} style={{position: 'relative'}}>{paintFstar(t)}
              {i === 2 && S.on('18.88s') ? <div style={{position: 'absolute', left: 11 * 18 - 4, top: 2, width: 4 * 18 + 8, height: 38, borderRadius: 8, background: rgba(C.gold, 0.25), border: `2px solid ${C.gold}`, opacity: S.lin('18.88s', 8)}} /> : null}
            </div>)}
          </div>
          {S.on('18.88s') ? <Lab x={0} y={192} s={24} c={C.gold} o={S.lin('18.88s', 10)}>fresh names as pattern variables</Lab> : null}
        </div>
      ) : null}
      {/* s2: the backward function, run from the callee's side */}
      {S.on('21.36s') ? (
        <div style={{position: 'absolute', left: 100, top: SY, width: 1720, height: 150, borderRadius: 18, background: rgba(BACK, 0.06), border: `2px solid ${rgba(BACK, 0.4)}`, opacity: S.lin('21.36s', 12)}}>
          <div style={{position: 'absolute', left: 30, top: 20, ...txt(26, 700, C.dim)}}>choose, true branch, run from the callee's side</div>
          <div style={{position: 'absolute', left: 30, top: 66, fontFamily: MONOF, fontSize: 30, whiteSpace: 'pre', opacity: 0.8}}>{paintRs('if b { return x; } …')}</div>
          {close < 1 ? ['x', 'y'].map((n, i) => (
            <div key={n} style={{position: 'absolute', left: lerp(780 + i * 240, 900 + i * 90, close), top: 42, width: 200, height: 84, borderRadius: 14, border: `3px solid ${i ? mix(C.slate, C.text, yLit) : (drop > 0 ? BACK : C.slate)}`, background: i ? rgba(C.slate, 0.1 + 0.15 * yLit) : rgba(BACK, 0.12 * drop), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: 1 - close}}>
              <span style={{...txt(26, 700, C.dim, true)}}>{n}:</span>
              <span style={{...txt(32, 800, i ? mix(C.slate, C.text, yLit) : BACK, true)}}>{i ? 'y' : drop > 0.5 ? 'ret' : ''}</span>
            </div>
          )) : null}
          {retIn > 0 && drop < 0.5 ? <div style={{position: 'absolute', left: lerp(1700, 1500, retIn) - drop * 600, top: 50 + drop * 20, ...txt(34, 800, BACK, true), padding: '6px 18px', borderRadius: 12, border: `3px solid ${BACK}`, background: rgba(BACK, 0.14), opacity: 1 - drop * 2}}>ret</div> : null}
          {yLit > 0 && close < 1 ? <Lab x={1270} y={104} s={24} c={C.dim} o={yLit * (1 - close)}>unchanged</Lab> : null}
          {close > 0 ? <div style={{position: 'absolute', left: 900, top: 46, fontFamily: MONOF, fontSize: 44, fontWeight: 700, color: BACK, whiteSpace: 'pre', opacity: close}}>Return (ret, y)</div> : null}
        </div>
      ) : null}
      {/* s3: 2022, copied branches */}
      <In at="39.36s" x={100} y={812} from="fade"><Y22 s={26} /></In>
      {S.on('43.04s') ? (
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <div style={{position: 'absolute', left: 520, top: 806, ...txt(30, 800, C.violet, true), padding: '2px 16px', borderRadius: 10, border: `2px solid ${C.violet}`}}>if</div>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <line x1={545} y1={852} x2={lerp(545, 380, dup)} y2={lerp(852, 900, dup)} stroke={C.slate} strokeWidth={3} />
            <line x1={565} y1={852} x2={lerp(565, 760, dup)} y2={lerp(852, 900, dup)} stroke={C.slate} strokeWidth={3} />
          </svg>
          {[0, 1].map(i => (
            <div key={i} style={{position: 'absolute', left: lerp(410, i ? 640 : 200, dup), top: lerp(870, 904, dup), width: 300, height: 56, borderRadius: 10, background: '#1b2444', border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text), opacity: i ? Math.min(1, dup * 2) : 1}}>code after the <span style={{fontFamily: MONOF, marginLeft: 8}}>if</span></div>
          ))}
          <Lab x={100} y={980} s={24} c={C.dim} o={dup}>copied into each branch</Lab>
        </div>
      ) : null}
      {S.on('45.76s') ? <Svg><PathDraw d="M502,932 Q570,960 638,932" p={S.ease('45.76s', 14)} c={C.slate} w={3} dash="8 8" /></Svg> : null}
      {S.on('45.76s') ? <Lab x={530} y={962} s={30} c={C.text} o={S.lin('45.76s', 10, 6)} italic>later</Lab> : null}
    </>
  );
};
