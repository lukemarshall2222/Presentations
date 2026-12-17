// Chapters 3 and 4: No single solver; In competition; Checks proved away; Faster than the original (S0302, S0303, S0401, S0402).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Lab, Src, Illus, Hallmarks, GradeStrip, lerp, clamp01} from '../motifs';
import {FLOAT, FLOAT_CVC4_PCT, FLOAT_ALT_PCT, EMBENCH, NACL} from '../values';

// ================================================================ S0302 No single solver
const Key: React.FC<{c: string; t: string}> = ({c, t}) => (
  <svg width={190} height={60} style={{overflow: 'visible'}}>
    <circle cx={26} cy={30} r={22} fill="none" stroke={c} strokeWidth={8} />
    <rect x={46} y={26} width={120} height={9} rx={3} fill={c} />
    <rect x={136} y={34} width={9} height={18} fill={c} /><rect x={154} y={34} width={9} height={13} fill={c} />
    <text x={96} y={14} textAnchor="middle" fill={c} fontFamily={MONO} fontWeight={700} fontSize={20}>{t}</text>
  </svg>
);
export const S0302: React.FC = () => {
  const S = useS();
  const cols = 24, cell = 14;
  const colA = {x: 560, n: FLOAT.rte, lit: FLOAT.rteCvc4}, colB = {x: 1060, n: FLOAT.lem, lit: FLOAT.lemAlt};
  const TOP = 400;
  const rowsA = Math.ceil(colA.n / cols);
  const grid = (c: typeof colA, litN: number, col: string) => (
    <svg width={cols * cell} height={Math.ceil(c.n / cols) * cell} style={{position: 'absolute', left: c.x, top: TOP}}>
      {Array.from({length: c.n}, (_, i) => <rect key={i} x={(i % cols) * cell + 1.5} y={Math.floor(i / cols) * cell + 1.5} width={cell - 3} height={cell - 3} rx={2} fill={i < litN ? col : rgba(C.line, 0.8)} />)}
    </svg>
  );
  // CVC4: in the tall lock, turns fully, lights 470; then tries the short lock and turns only partway
  const cvcIn = S.ease('cvc', 14), cvcTurn = S.ease('cvc', 12, 14), cvcLit = Math.round(colA.lit * S.ease('cvc', 34, 24));
  const cvcMove = S.ease('cvc', 16, 62), cvcTry = S.ease('cvc', 10, 80) * (1 - S.ease('cvc', 10, 96));
  const altIn = S.ease('alt', 14), altTurn = S.ease('alt', 12, 14), altLit = Math.round(colB.lit * S.ease('alt', 24, 24));
  const ring = S.ease('ring', 22);
  const lockX = (c: typeof colA) => c.x + (cols * cell) / 2;
  const LOCKY = TOP - 70;
  const keyPos = (which: 'cvc' | 'alt') => {
    if (which === 'cvc') {
      const tx = lerp(lockX(colA), lockX(colB), cvcMove) - 170, ty = LOCKY - 10;
      return {x: lerp(lerp(140, tx, cvcIn), 780, ring), y: lerp(lerp(ty, ty, cvcIn), 780, ring), r: (cvcTurn * (1 - cvcMove) * 75 + cvcTry * 28) * (1 - ring)};
    }
    const tx = lockX(colB) - 170, ty = LOCKY - 10;
    return {x: lerp(lerp(1500, tx, altIn), 960, ring), y: lerp(lerp(ty + 120, ty, altIn), 780, ring), r: altTurn * 75 * (1 - ring)};
  };
  const ck = keyPos('cvc'), ak = keyPos('alt');
  return (
    <>
      <H at={0} sub="floating-point code: different solvers for different goals">No single solver</H>
      <In at="two" x={560} y={250} w={800}><T s={34} w={800} center c={C.text}>{FLOAT.total} VCs</T></In>
      {S.on('two') ? (
        <div style={{opacity: S.lin('two', 12)}}>
          {grid(colA, S.on('cvc') ? cvcLit : 0, C.teal)}
          {grid(colB, S.on('alt') ? altLit : 0, C.violet)}
          {[colA, colB].map((c, i) => (
            <div key={i} style={{position: 'absolute', left: lockX(c) - 26, top: LOCKY, width: 52, height: 44, borderRadius: 8, background: C.panel2, border: `3px solid ${C.slate}`}}>
              <div style={{position: 'absolute', left: 8, top: -26, width: 30, height: 30, borderRadius: '15px 15px 0 0', border: `5px solid ${C.slate}`, borderBottom: 'none'}} />
              <div style={{position: 'absolute', left: 21, top: 12, width: 8, height: 16, borderRadius: 4, background: C.bg}} />
            </div>
          ))}
          <Lab x={140} y={TOP + 10} w={380} right s={30} c={C.text}>runtime checks</Lab>
          <Lab x={140} y={TOP + 50} w={380} right s={30} c={C.dim} mono>{colA.n}</Lab>
          <Lab x={colB.x + cols * cell + 40} y={TOP + 10} s={30} c={C.text}>lemmas and contracts</Lab>
          <Lab x={colB.x + cols * cell + 40} y={TOP + 50} s={30} c={C.dim} mono>{colB.n}</Lab>
        </div>
      ) : null}
      <Lab x={140} y={TOP + 110} w={380} right s={30} c={C.teal} o={S.lin('cvc', 10, 50)}>CVC4: {colA.lit} · {FLOAT_CVC4_PCT}%</Lab>
      <Lab x={colB.x + cols * cell + 40} y={TOP + 110} s={30} c={C.violet} o={S.lin('alt', 10, 40)}>Alt-Ergo: {colB.lit} · {FLOAT_ALT_PCT}%</Lab>
      {/* the keys */}
      {S.on('cvc') ? <div style={{position: 'absolute', left: ck.x, top: ck.y, transform: `perspective(600px) rotateX(${ck.r}deg)`, transformOrigin: '50% 30px', opacity: S.lin('cvc', 8)}}><Key c={C.teal} t="CVC4" /></div> : null}
      {S.on('alt') ? <div style={{position: 'absolute', left: ak.x, top: ak.y, transform: `perspective(600px) rotateX(${ak.r}deg)`, transformOrigin: '50% 30px', opacity: S.lin('alt', 8)}}><Key c={C.violet} t="Alt-Ergo" /></div> : null}
      {S.on('ring') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: ring}}>
          <circle cx={960} cy={760} r={46} fill="none" stroke={C.brass} strokeWidth={7} />
        </svg>
      ) : null}
      <Lab x={560} y={870} w={800} center s={28} c={C.brass} o={S.lin('ring', 12, 16)}>run several solvers; take whichever succeeds</Lab>
      <Src at="two">Dross & Kanig, Making Proofs of Floating-Point Programs Accessible to Regular Developers</Src>
    </>
  );
};
void rowsA_unused;
function rowsA_unused() { return 0; }

// ================================================================ S0303 In competition
export const S0303: React.FC = () => {
  const S = useS();
  const open = S.ease('vf', 20);
  const ink = (k: string, d = 0) => S.ease(k, 30, d);
  const T0 = 260, T1 = 1700, Y = 830;
  const yx = (y: number) => T0 + ((y - 2012) / (2018 - 2012)) * (T1 - T0);
  return (
    <>
      <H at={0} sub="head-to-head contests are rare">In competition</H>
      {/* the programme sheet unfolds from the top */}
      <div style={{position: 'absolute', left: 260, top: 280, width: 1100, height: 330, transformOrigin: '50% 0', transform: `scaleY(${0.05 + 0.95 * open})`, opacity: S.lin('vf', 8),
        borderRadius: 14, background: 'linear-gradient(180deg, #2a2620, #1d1b17)', border: `2px solid ${rgba(C.brass, 0.6)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 40, top: 26, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.brass, letterSpacing: 2}}>VERIFYTHIS 2012 · RESULTS</div>
        <div style={{position: 'absolute', left: 40, right: 40, top: 92, height: 2, background: rgba(C.brass, 0.4)}} />
        {[{k: 'vf', d: 16, a: 'best team', b: 'VeriFast'}, {k: 'gp', d: 0, a: 'distinguished user-assistance', b: 'GNATprove (Moy)', note: 'proof combined with runtime assertion checking'}].map((r, i) => (
          <div key={i} style={{position: 'absolute', left: 40, top: 120 + i * 100, width: 1020, height: 90}}>
            {i === 1 ? <div style={{position: 'absolute', left: -40, top: 4, width: 26, height: 56, background: C.brass, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)', opacity: ink(r.k, r.d)}} /> : null}
            <div style={{clipPath: `inset(0 ${100 - 100 * ink(r.k, r.d)}% 0 0)`, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
              <span style={{color: C.dim, fontWeight: 600}}>{r.a}:</span> {r.b}
            </div>
            {r.note ? <div style={{clipPath: `inset(0 ${100 - 100 * ink(r.k, r.d + 14)}% 0 0)`, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 4}}>{r.note}</div> : null}
          </div>
        ))}
      </div>
      {/* the timeline after 2012, with one loose tag at 2017 */}
      {S.on('after') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={T0} y1={Y} x2={lerp(T0, T1, S.ease('after', 26))} y2={Y} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
            {[2012, 2013, 2014, 2015, 2016, 2017, 2018].map(y => S.ease('after', 26) * (T1 - T0) + T0 >= yx(y) ? (
              <g key={y}><line x1={yx(y)} y1={Y - 12} x2={yx(y)} y2={Y + 12} stroke={C.slate} strokeWidth={3} />
                <text x={yx(y)} y={Y + 46} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{y}</text></g>) : null)}
            {S.on('after', 26) ? <line x1={yx(2017)} y1={Y} x2={yx(2017)} y2={Y - 80 * S.ease('after', 12, 26)} stroke={C.dim} strokeWidth={2} strokeDasharray="4 4" /> : null}
          </svg>
          {S.on('after', 30) ? (
            <div style={{position: 'absolute', left: yx(2017) - 170, top: Y - 160, width: 340, opacity: S.lin('after', 12, 30), transform: `rotate(${-4 + 4 * S.ease('after', 20, 30)}deg)`, transformOrigin: '50% 0'}}>
              <div style={{position: 'relative', borderRadius: '10px 10px 10px 10px', border: `2px dashed ${rgba(C.dim, 0.8)}`, background: C.panel, padding: '12px 18px', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, textAlign: 'center'}}>
                write-up, after the event
                <div style={{fontSize: 19, color: C.dim, fontWeight: 600, marginTop: 4}}>a SPARK solution to the 2017 sorting challenge</div>
              </div>
            </div>
          ) : null}
          <div style={{position: 'absolute', left: yx(2012) - 10, top: Y - 10, width: 20, height: 20, borderRadius: 10, background: C.brass}} />
        </>
      ) : null}
      <Src at="vf">VerifyThis 2012 archive · Moy, VerifyThis Challenge in SPARK (AdaCore blog, 2017)</Src>
    </>
  );
};

// ================================================================ S0401 Checks proved away
export const S0401: React.FC = () => {
  const S = useS();
  const TW = 128, TG = 12, TX = 110, TY = 260;
  const tx = (i: number) => TX + i * (TW + TG);
  const CY = 740, PX = 5; // the C line and pixels per percent
  const silverIdx = EMBENCH.map((e, i) => e.g === 'Silver' ? i : -1).filter(i => i >= 0);
  const bronzeIdx = EMBENCH.map((e, i) => e.g === 'Bronze' ? i : -1).filter(i => i >= 0);
  const grade = (i: number) => {
    const si = silverIdx.indexOf(i), bi = bronzeIdx.indexOf(i);
    if (si >= 0) return S.on('silver', si * 5) ? {p: S.ease('silver', 10, si * 5), c: C.silver, t: 'Silver'} : null;
    return S.on('bronze', bi * 5) ? {p: S.ease('bronze', 10, bi * 5), c: C.bronze, t: 'Bronze'} : null;
  };
  const band = S.ease('band', 18);
  return (
    <>
      <H at={0} sub="EMBENCH, eleven embedded benchmarks, ported to SPARK">Checks proved away</H>
      <div style={{position: 'absolute', left: 1200, top: 128, opacity: S.lin('port', 10, 20)}}><Hallmarks st={[true, false, true]} at="port" d={20} size={44} ls={14} short gap={10} cap="an AdaCore study" /></div>
      {EMBENCH.map((e, i) => {
        const g = grade(i);
        return (
          <In key={i} at="port" d={i * 2} x={tx(i)} y={TY} w={TW} h={120} from="pop">
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `2px solid ${g ? g.c : C.line}`, background: g ? `linear-gradient(160deg, ${rgba('#ffffff', 0.35 * g.p)}, ${rgba(g.c, 0.85 * g.p)} 50%, ${rgba(g.c, 0.5 * g.p)})` : C.panel}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: MONO, fontSize: e.t.length > 9 ? 16 : 19, fontWeight: 700, color: g && g.p > 0.5 ? '#16140f' : C.text}}>{e.t}</div>
            {g ? <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#16140f', opacity: g.p}}>{g.t}</div> : null}
          </In>
        );
      })}
      {S.on('silver') ? <GradeStrip x={1000} y={396} w={640} h={44} desc={false} s={0.7} lit={[undefined, 'bronze', 'silver', undefined, undefined]} dark={[0, 3, 4]} ring={2} ringAt="silver" /> : null}
      <Lab x={TX} y={406} s={22} c={C.dim} wt={600} o={S.lin('bronze', 10, 20)}>non-linear arithmetic and floating point blocked further proof</Lab>
      {/* the gauge corridor around C */}
      {S.on('band') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={TX} y={CY - 10 * PX * band} width={tx(10) + TW - TX} height={20 * PX * band} fill={rgba(C.green, 0.12)} stroke={rgba(C.green, 0.55)} strokeWidth={2} strokeDasharray="8 6" />
            <line x1={TX} y1={CY} x2={lerp(TX, tx(10) + TW, band)} y2={CY} stroke={C.blue} strokeWidth={4} />
            {EMBENCH.map((e, i) => {
              const d = S.ease(e.t === 'nbody' ? 'nbody' : 'band', 16, e.t === 'nbody' ? 0 : 14 + i * 3);
              if (d <= 0) return null;
              const y = lerp(CY - 260, CY - e.v * PX, d);
              const out = Math.abs(e.v) > 10;
              return <g key={i}>
                <line x1={tx(i) + TW / 2} y1={CY} x2={tx(i) + TW / 2} y2={y} stroke={rgba(C.slate, 0.4)} strokeWidth={2} opacity={d} />
                <circle cx={tx(i) + TW / 2} cy={y} r={11} fill={out ? (e.v > 0 ? C.amber : C.teal) : C.brass} opacity={d} />
              </g>;
            })}
          </svg>
          <Lab x={TX - 60} y={CY - 16} s={24} c={C.blue}>C</Lab>
          <Lab x={tx(10) + TW + 14} y={CY - 10 * PX - 16} s={22} c={C.green} mono o={band}>+10%</Lab>
          <Lab x={tx(10) + TW + 14} y={CY + 10 * PX - 14} s={22} c={C.green} mono o={band}>−10%</Lab>
          <Lab x={tx(10) + TW + 14} y={CY - 140} s={20} c={C.dim} o={band}>↑ slower</Lab>
          <Lab x={tx(10) + TW + 14} y={CY + 110} s={20} c={C.dim} o={band}>↓ faster</Lab>
          <Lab x={tx(5) + TW / 2 + 16} y={CY - EMBENCH[5].v * PX - 34} s={20} c={C.amber} mono o={S.lin('band', 10, 50)}>+10.9%</Lab>
          <Lab x={tx(10) + TW / 2 - 140} y={CY - EMBENCH[10].v * PX - 14} s={22} c={C.amber} mono o={S.lin('nbody', 10, 10)}>+38.8%</Lab>
          <Lab x={TX} y={CY + 150} s={26} c={C.text} o={S.lin('band', 10, 40)}>7 of 11 within ±10% of C</Lab>
        </>
      ) : null}
      {/* the C original with its bug */}
      {S.on('bug') ? (
        <div style={{position: 'absolute', left: 1700, top: 420, width: 170, opacity: S.lin('bug', 10)}}>
          <div style={{height: 90, borderRadius: 12, border: `2px dashed ${C.blue}`, background: rgba(C.blue, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.blue}}>minver (C)</div>
          <svg width={60} height={90} style={{position: 'absolute', left: 120, top: -70 + 20 * (1 - S.ease('bug', 14))}}>
            <line x1={6} y1={4} x2={6} y2={86} stroke={C.text} strokeWidth={4} />
            <path d="M8,6 L52,18 L8,32 Z" fill={C.red} />
          </svg>
          <div style={{marginTop: 8, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.red, textAlign: 'center'}}>functional bug found</div>
        </div>
      ) : null}
      <Src at="port">Georgiou, Butcher & Moy, Security-Hardening Software Libraries with Ada and SPARK (AdaCore, 2021) · ~35 working days</Src>
    </>
  );
};

// ================================================================ S0402 Faster than the original
const ASM_C = ['mov   rax, [rdi]', 'add   rax, [rsi]', 'adc   rdx, 0', 'mov   [rcx], rax', 'shr   rax, 26', 'and   eax, 0x3ffffff', 'mov   [rcx+8], eax', 'ret'];
const ASM_S = ['mov   rax, [rdi]', 'add   rax, [rsi]', 'adc   rdx, 0', 'mov   [rcx], rax', 'shr   rax, 26', 'and   eax, 0x3ffffff', 'mov   [rcx+8], rax', 'ret'];
const Seals: React.FC<{n: number; c: string; x: number; y: number; size?: number}> = ({n, c, x, y, size = 38}) => (
  <>
    {Array.from({length: Math.ceil(n)}, (_, i) => {
      const part = Math.min(1, n - i);
      return <div key={i} style={{position: 'absolute', left: x + i * (size + 6), top: y, width: size * part, height: size, overflow: 'hidden'}}>
        <div style={{width: size, height: size, borderRadius: size / 2, background: `radial-gradient(circle at 35% 35%, ${rgba('#ffffff', 0.4)}, ${c} 60%)`, border: `2px solid ${rgba('#ffffff', 0.3)}`, boxSizing: 'border-box'}} />
      </div>;
    })}
  </>
);
export const S0402: React.FC = () => {
  const S = useS();
  const sealsP = S.ease('nacl', 50, 10);
  const rev = S.ease('revised', 30, 6);
  const RX = 100, RY = 260, RH = 220, LX = 330;
  const merge = S.ease('asm', 30, 14);
  return (
    <>
      <H at={0} sub="Ed25519 signing, in the same time">Faster than the original</H>
      {NACL.map((r, i) => {
        const y = RY + i * RH;
        const tweet = 2 * sealsP, spark = 2 * r.tweet * sealsP, revised = ((2 * r.tweet) / r.revised) * rev;
        return (
          <In key={i} at="nacl" d={i * 6} x={0} y={0} w={1920} h={1080} from="fade">
            <Lab x={RX} y={y + 8} s={30} c={C.text} mono>{r.lvl}</Lab>
            <Lab x={RX + 80} y={y + 6} w={140} right s={20} c={C.blue}>TweetNaCl</Lab>
            <Seals n={tweet} c={C.blue} x={LX} y={y} />
            {S.on('revised') ? <><Lab x={RX + 80} y={y + 54} w={140} right s={20} c={C.slate} o={rev}>revised C</Lab><Seals n={revised} c={C.slate} x={LX} y={y + 48} /></> : null}
            <Lab x={RX + 80} y={y + 102} w={140} right s={20} c={C.brass}>SPARKNaCl</Lab>
            <Seals n={spark} c={C.brass} x={LX} y={y + 96} />
            <Lab x={LX + 340} y={y + 150} s={26} c={C.brass} mono o={S.lin('nacl', 10, 56)}>{r.tweet}× <span style={{color: C.dim, fontFamily: FONT, fontSize: 20}}>vs TweetNaCl</span></Lab>
            {S.on('revised') ? <Lab x={LX + 340 + 280} y={y + 150} s={26} c={C.slate} mono o={S.lin('revised', 10, 30)}>{r.revised}× <span style={{color: C.dim, fontFamily: FONT, fontSize: 20}}>vs revised C</span></Lab> : null}
          </In>
        );
      })}
      <Lab x={RX} y={RY + 3 * RH - 10} s={22} c={C.dim} wt={600} o={S.lin('nacl', 10, 60)}>proof fully automatic · no C figures at -O3 or -Os</Lab>
      {/* assembly: two columns slide together until they overlap */}
      {S.on('asm') ? (
        <div style={{position: 'absolute', left: 1130, top: 270, width: 700, height: 520, opacity: S.lin('asm', 10)}}>
          {[{t: 'from C', a: ASM_C, c: C.blue, x0: 0}, {t: 'from SPARK', a: ASM_S, c: C.brass, x0: 340}].map((col, j) => {
            const x = lerp(col.x0, 170, merge);
            return (
              <div key={j} style={{position: 'absolute', left: x, top: 0, width: 340}}>
                <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: col.c, opacity: 1 - 0.7 * merge, marginLeft: j * 140 * merge}}>{col.t}</div>
                {col.a.map((ln, i) => {
                  const same = ASM_C[i] === ASM_S[i];
                  const colr = same ? (merge > 0.6 ? C.text : col.c) : col.c;
                  return <div key={i} style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.7, whiteSpace: 'pre', color: colr, opacity: same && j === 1 ? 1 - 0.85 * merge : 1, transform: !same ? `translateY(${(j ? 1 : -1) * 13 * merge}px)` : undefined}}>{ln}</div>;
                })}
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 170, top: 400, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, opacity: S.lin('asm', 10, 40)}}>almost identical</div>
          <div style={{position: 'absolute', left: 170, top: 448}}><Illus rel t="illustration: invented instructions" o={S.lin('asm', 10, 20)} /></div>
        </div>
      ) : null}
      {/* mini cards: INDEPENDENT blank on both */}
      {S.on('asm') ? (
        <div style={{position: 'absolute', left: 1300, top: 756, display: 'flex', gap: 24, opacity: S.lin('asm', 10, 50)}}>
          {[{t: 'SPARKNaCl', st: [true, false, true]}, {t: 'NVIDIA report', st: [false, false, true]}].map((m, i) => (
            <div key={i} style={{borderRadius: 12, border: `2px solid ${rgba(C.brass, 0.5)}`, background: C.panel, padding: '8px 12px'}}>
              <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 4}}>{m.t}</div>
              <Hallmarks st={m.st as any} size={30} short ls={13} gap={4} />
            </div>
          ))}
        </div>
      ) : null}
      <Src at="nacl">Chapman, SPARKNaCl (FOSDEM 2022), timings per optimization level · AdaCore & NVIDIA case study</Src>
    </>
  );
};
void Svg; void Arrow; void clamp01;
