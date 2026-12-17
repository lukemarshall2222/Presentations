// Chapters 0 and 1: Cold open (S0001) and Abstractions (S0101–S0104).
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, In, H, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Session, Exchange, Reply, exReplyAt, TypeChip, Fx, Mono, Cap, Illus, Question, paintML, lerp, clamp01, ERRC, TYC, VALC, KWC, showReal} from '../motifs';
import {Frame, SigCard, TypeRow, rowY, frameH, ROWH, LINTEL, SIGC, STRC, Listing, Zoom} from '../mod5';
import {PROGRAMS} from '../programs';
import {runAll, rowsOf, ex, val0, same, Pill} from './common';

// ---------------------------------------------------------------- S0001 A view that still leaks
const s01 = runAll(new Session(), PROGRAMS.sig1);
const E01_bind = ex(s01, 'structure S : SIG = struct type t = int val x = fn x => x end;');
const R01 = rowsOf(s01, 'S');               // the view: type t = int, x : int -> int
const E01_a = ex(s01, 'S.x(3);');
const E01_b = ex(s01, 'S.x(3) : S.t;');
const ZK = 1.3, FX = 100, FY = 222, FW = 560;   // in zoomed space
export const S0001: React.FC = () => {
  const S = useS();
  void E01_bind;
  const slide = S.ease('match', 26);
  const cx = lerp(660, FX, slide);
  const onFrame = slide >= 1;
  const burn = S.lin('burn', 48);
  const look = S.lin('look', 10) * (1 - S.lin('run', 10));
  const r0y = rowY(FY, 0);
  return (
    <>
      <H>A view that still leaks</H>
      <Zoom k={ZK}>
        <Frame x={FX} y={FY} w={FW} name="S" rows={R01} at="frame" />
        <Cap x={FX} y={FY + frameH(2) + 14} w={560} s={21} o={S.lin('frame', 10, 12)}>a structure: an environment with a name; <span style={{fontFamily: MONO, color: C.text}}>S.x</span> from outside</Cap>
        <SigCard x={cx} y={FY} w={FW} name="SIG" specs={['type t', 'val x : t -> t']} at="card" bg="#0f1730"
          lineStyle={i => i === 0 ? (onFrame ? {opacity: 0} : {textShadow: look ? `0 0 ${18 * look}px ${rgba(SIGC, look)}` : undefined}) : undefined} />
        {S.on('card') && !S.on('match') ? <Cap x={660} y={FY + frameH(2) + 14} w={500} s={21} o={S.lin('card', 10)}>a signature: its type</Cap> : null}
        {S.on('match') ? <Cap x={FX} y={FY - 36} w={500} s={21} c={SIGC} o={S.lin('match', 10, 20)}>matched: the view</Cap> : null}
        {/* the leak: the card's `type t` row burns from its centre, and the frame's `type t = int` shows through */}
        {onFrame ? (
          <>
            <div style={{position: 'absolute', left: FX + 18, top: r0y}}><TypeRow name="t" def={R01[0].def} w={FW - 36} /></div>
            <Fx x={FX + 14} y={r0y - 4} w={FW - 28} h={ROWH + 8} effects={burn > 0 ? [filmBurn({progress: 0.08 + 0.9 * burn, center: [0.5, 0.5], seed: 7})] : []}>
              <div style={{position: 'absolute', inset: 0, background: '#0f1730', display: 'flex', alignItems: 'center', paddingLeft: 12, fontFamily: MONO, fontSize: 27, whiteSpace: 'pre', boxShadow: look ? `inset 0 0 ${24 * look}px ${rgba(SIGC, 0.8 * look)}` : undefined}}>{paintML('type t', C.text)}</div>
            </Fx>
          </>
        ) : null}
      </Zoom>
      <Exchange x={980} y={600} e={E01_a} at="run" s={44} />
      <Exchange x={980} y={750} e={E01_b} at="run" d={34} s={44} />
      {S.on('burn') ? <Cap x={980} y={900} w={800} s={34} c={C.amber} wt={800} o={S.lin('burn', 12, 30)}>everyone can see that S.t is int</Cap> : null}
      {['hiding', 'functors', 'a whole program', 'streams'].map((t, i) => (
        <In key={t} at="today" d={i * 22} x={130 + [0, 165, 350, 625][i]} y={680} w={320} from="up"><Pill s={28} c={i === 0 ? C.amber : C.text}>{t}</Pill></In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Hide everything else
const s11 = runAll(new Session(), PROGRAMS.sig1);
const R11_inside = rowsOf(runAll(new Session(), PROGRAMS.sig1 + ';; structure S = struct type t = int val x = fn x => x end'), 'S');
runAll(s11, 'structure S :> SIG = struct type t = int val x = fn x => x end');
const R11_out = rowsOf(s11, 'S');            // type t (abstract), x : S.t -> S.t
const E11 = ex(s11, 'S.x(3);');
const Y11 = 290;                              // zoomed space
export const S0101: React.FC = () => {
  const S = useS();
  const g = S.ease('colon', 40, 10);       // the panel paints down over the frame's insides
  const gt = S.sp('colon');
  const H11 = frameH(2);
  const meet = S.ease('err', 22, 40), red = S.lin('err', 8, 62);
  const pw = 560 - 24, ph = H11 - LINTEL - 10;
  return (
    <>
      <H>Hide everything else</H>
      <In at="frame" x={130} y={262} w={1700} from="fade">
        <div style={{fontFamily: MONO, fontSize: 36, whiteSpace: 'pre'}}>
          {paintML('structure S :')}
          <span style={{display: 'inline-block', color: C.amber, fontWeight: 800, transform: `scale(${gt})`, width: 22 * gt}}>{'>'}</span>
          {paintML(' SIG = struct type t = int val x = fn x => x end')}
        </div>
      </In>
      <Zoom k={1.3}>
        <Frame x={100} y={Y11} w={560} name="S" rows={R11_inside} at="frame" d={6} />
        {g > 0 ? (
          <>
            <Fx x={112} y={Y11 + LINTEL + 4} w={pw} h={ph} effects={[linearGradient({start: [0.5, 0], end: [0.5, 1], startColor: '#04060d', endColor: '#56617f'})]}>
              <div style={{position: 'absolute', left: 0, top: 0, width: pw, height: ph * g, background: '#ffffff', borderRadius: '0 0 12px 12px'}} />
            </Fx>
            {R11_out.map((r, i) => (
              <Mono key={r.id} x={130} y={rowY(Y11, i) + 10} s={27} c={C.text} o={S.lin('colon', 10, 34 + i * 6)}>
                {r.kind === 'type' ? <><span style={{color: KWC}}>type </span>{r.name}</> : <>{r.name}<span style={{color: C.dim}}> : </span><span style={{color: TYC}}>{r.type}</span></>}
              </Mono>
            ))}
            <Cap x={100} y={Y11 + H11 + 12} w={560} s={22} c={C.amber} o={S.lin('colon', 10, 50)}>S.t is a new, abstract type: what it is bound to is painted over</Cap>
          </>
        ) : null}
      </Zoom>
      <Exchange x={1000} y={390} e={E11} at="err" s={36} />
      {/* 3 : int and the slot S.t meet and turn red */}
      {S.on('err', 36) ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('err', 8, 36)}}>
          <div style={{position: 'absolute', left: 1440, top: 680, width: 180, height: 70, borderRadius: 12, border: `3px dashed ${red ? ERRC : TYC}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: red ? ERRC : TYC}}>S.t</div>
          <div style={{position: 'absolute', left: lerp(1000, 1290, meet), top: 690, display: 'flex', alignItems: 'center', gap: 10}}>
            <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: VALC}}>3</span><TypeChip t="int" s={38} c={red ? ERRC : TYC} />
          </div>
          <Cap x={1000} y={780} w={640} s={26} o={red}>x wants an S.t, and 3 is an int</Cap>
        </div>
      ) : null}
      <In at="note" x={130} y={930} w={1600} from="up">
        <div style={{display: 'flex', gap: 70, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}>
          <span><span style={{fontFamily: MONO, color: C.amber, fontWeight: 800}}>:</span>  transparent ascription</span>
          <span><span style={{fontFamily: MONO, color: C.amber, fontWeight: 800}}>:&gt;</span>  opaque ascription: it hides</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Abstract types, two ways
const s12a = new Session();
s12a.run(PROGRAMS.abstype);
const LEFT_EXPORTS = [`type ${s12a.get('empty_set').type}`, `val empty_set : ${s12a.get('empty_set').type}`, `val union : ${s12a.get('union').type}`];
const s12b = runAll(new Session(), PROGRAMS.setAbs);
// the abstraction's exports, as seen inside its signature (the engine names its type Set.set outside)
const RIGHT_EXPORTS = rowsOf(s12b, 'Set', {values: false}).map(r => r.kind === 'type' ? `type 'a ${r.name.replace(/^'a /, '')}` : `val ${r.name} : ${r.type!.replace(/Set\./g, '')}`);
LEFT_EXPORTS.forEach((l, i) => same(l, RIGHT_EXPORTS[i], 'abstype and abstraction export the same'));
const E12a = ex(s12b, 'Set.set;');
const E12b = ex(s12b, 'Set.empty_set;');
const L12 = `abstype 'a set = set of 'a list
with
  val empty_set = set([])
  fun union(set(l1), set(l2)) = set(l1@l2)
end`;
const R12 = `signature SET = sig
  type 'a set
  val empty_set : 'a set
  val union : 'a set * 'a set -> 'a set
end
structure Set :> SET = struct
  datatype 'a set = set of 'a list …
end`;
const Silhouette: React.FC<{lines: string[]; x: number; y: number; w: number; o?: number; outline?: string}> = ({lines, x, y, w, o = 1, outline}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    {lines.map((l, i) => (
      <div key={i} style={{boxSizing: 'border-box', height: 54, marginBottom: 10, borderRadius: 12, background: '#05070f', border: `2px solid ${outline ?? rgba(C.dim, 0.35)}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontSize: 25, color: rgba(C.text, 0.82), whiteSpace: 'pre'}}>{l}</div>
    ))}
  </div>
);
export const S0102: React.FC = () => {
  const S = useS();
  const slide = S.ease('lies', 30);
  const dark = S.lin('dark', 10);
  const fit = S.lin('lies', 10, 30);
  return (
    <>
      <H>Abstract types, two ways</H>
      <Cap x={100} y={238} w={800} s={24} o={S.lin('left', 10)}>the core language: abstype</Cap>
      <Listing x={100} y={276} w={820} code={L12} s={26} at="left" />
      <Cap x={1000} y={238} w={800} s={24} o={S.lin('right', 10)}>an abstraction: sealed with :&gt;</Cap>
      <Listing x={1000} y={276} w={820} code={R12} s={24} at="right" />
      {/* the hidden constructor: a dark panel over the datatype line */}
      {S.on('right') ? (
        <div style={{position: 'absolute', left: 1006, top: 276 + 12 + 6 * 34, width: 700, height: 34, borderRadius: 6, background: rgba('#05070f', 0.78 * S.lin('right', 10, 12)), boxShadow: dark ? `0 0 ${22 * dark}px ${rgba(C.amber, 0.7 * dark)}` : undefined}}>
          {S.on('dark') ? <div style={{position: 'absolute', left: 0, top: 86, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber, opacity: dark, whiteSpace: 'nowrap'}}>the constructor set: hidden behind :&gt;</div> : null}
        </div>
      ) : null}
      <In at="hidden" x={100} y={592} w={600} from="fade"><Cap x={0} y={0} w={600} s={24}>what gets out</Cap></In>
      {S.on('hidden') ? <Silhouette lines={LEFT_EXPORTS} x={100} y={630} w={820} o={S.lin('hidden', 12)} outline={fit ? rgba(C.green, 0.4 + 0.5 * fit) : undefined} /> : null}
      {S.on('right') ? <Silhouette lines={RIGHT_EXPORTS} x={lerp(1000, 100, slide)} y={630} w={820} o={S.lin('right', 12, 20) * (slide > 0 ? 0.92 : 1)} outline={fit ? rgba(C.green, 0.4 + 0.5 * fit) : undefined} /> : null}
      {S.on('lies') ? <Cap x={100} y={834} w={820} s={28} c={C.green} wt={800} o={fit}>edge for edge: the same three exports</Cap> : null}
      <Exchange x={1000} y={640} e={E12a} at="dark" s={30} />
      <Exchange x={1000} y={760} e={E12b} at="dark" d={40} s={30} />
    </>
  );
};

// ---------------------------------------------------------------- S0103 Which is more flexible?
const BANDS = ['top level', 'inside a structure', 'inside a let', 'inside a function body'];
const MX = 780, MY = 640;
export const S0103: React.FC = () => {
  const S = useS();
  const abs = S.on('abstype') && !S.on('seal');
  const seal = S.on('seal');
  const hold = (k: string) => S.sp(k);
  const settle = S.ease('settle', 28);
  const sx = lerp(1450, MX - 100, settle), sy = lerp(330, MY - 293, settle);
  return (
    <>
      <H>Which is more flexible?</H>
      {BANDS.map((b, i) => {
        const w = 1000 - i * 230, h = 600 - i * 135;
        const ok = abs ? true : seal ? i < 2 : null;
        const lit = abs ? S.lin('abstype', 10, 10 + i * 4) : seal ? S.lin('seal', 10, 10 + i * 4) : 0;
        const col = ok === null ? C.line : ok ? C.green : C.slate;
        return (
          <In key={b} at="map" d={i * 6} x={MX - w / 2} y={MY - h / 2} w={w} h={h} from="fade">
            <div style={{position: 'absolute', inset: 0, borderRadius: 30, border: `3px solid ${rgba(col, ok === null ? 0.9 : 0.35 + 0.6 * lit)}`, background: ok ? rgba(C.green, 0.08 * lit) : rgba(C.panel, 0.5)}} />
            <div style={{position: 'absolute', left: 26, top: 14, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: ok ? C.green : ok === false ? C.dim : C.text}}>{b}</div>
          </In>
        );
      })}
      <In at="map" d={20} x={MX + 380} y={MY + 312} w={200} from="fade"><Illus x={0} y={0} /></In>
      {S.on('abstype') && !S.on('seal') ? (
        <div style={{position: 'absolute', left: 1450, top: 330, opacity: Math.min(1, hold('abstype') * 1.5), transform: `translateY(${(1 - hold('abstype')) * -40}px)`}}>
          <TypeChip t="abstype" s={40} c={C.violet} />
          <Cap x={0} y={70} w={360} s={24} c={C.green}>anywhere a declaration can go</Cap>
        </div>
      ) : null}
      {S.on('seal') ? (
        <div style={{position: 'absolute', left: sx, top: sy, opacity: Math.min(1, hold('seal') * 1.5), transform: `translateY(${(1 - hold('seal')) * -40}px)`}}>
          <TypeChip t="structure S :> SIG" s={36} c={C.amber} />
          {!S.on('settle') ? <Cap x={0} y={66} w={380} s={24} c={C.green}>top level, or inside a structure</Cap> : null}
        </div>
      ) : null}
      <In at="settle" d={20} x={1320} y={760} w={500} from="up"><Cap x={0} y={0} w={440} s={26} c={C.text}>today: <span style={{fontFamily: MONO, color: C.amber}}>:&gt;</span> is the usual way; <span style={{fontFamily: MONO, color: C.violet}}>abstype</span> remains</Cap></In>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Complex numbers behind a signature
const s14 = runAll(new Session(), PROGRAMS.complex);
runAll(s14, 'val z1 = Rect.rectangular {real=1.0, imag=2.0};; val z2 = Rect.rectangular {real=3.0, imag=4.0}');
const parts = (e: string): [number, number] => {
  const v = val0(ex(s14, `(Rect.real_part(${e}), Rect.imag_part(${e}));`)).value;
  const m = /^\((.*),(.*)\)$/.exec(v)!;
  return [parseFloat(m[1].replace('~', '-')), parseFloat(m[2].replace('~', '-'))];
};
const Z1 = parts('z1'), Z2 = parts('z2'), ZP = parts('Rect.plus(z1, z2)'), ZT = parts('Rect.times(z1, z2)'), ZD = parts('Rect.divide(z1, z2)');
const E14_zero = ex(s14, 'Rect.divide(z1, Rect.rectangular {real=0.0, imag=0.0});');
const Q14 = ['Rect.rect(1.0, 2.0)', 'Rect.real_part(Rect.rectangular {real=1.0, imag=2.0})', 'Rect.eq(Rect.rectangular {real=1.0, imag=2.0}, (1.0, 2.0))'];
const A14 = Q14.map(q => ex(s14, q + ';'));
same(A14[1].lines[0].k === 'val' ? 'ok' : 'no', 'ok', '(b) type-checks');
// the drawn rotations must land exactly where the engine's times and divide put the point
const rot0 = (z: [number, number], th: number, k: number): [number, number] => { const r = Math.hypot(z[0], z[1]) * k, a = Math.atan2(z[1], z[0]) + th; return [r * Math.cos(a), r * Math.sin(a)]; };
{ const a2 = Math.atan2(Z2[1], Z2[0]), l2 = Math.hypot(Z2[0], Z2[1]); const t = rot0(Z1, a2, l2), d = rot0(Z1, -a2, 1 / l2);
  if (Math.hypot(t[0] - ZT[0], t[1] - ZT[1]) > 1e-9 || Math.hypot(d[0] - ZD[0], d[1] - ZD[1]) > 1e-9) throw new Error('times/divide geometry'); }
const DEG = (Math.atan2(Z2[1], Z2[0]) * 180 / Math.PI).toFixed(1), LEN = String(Math.hypot(Z2[0], Z2[1]));
const cstr = ([a, b]: [number, number]) => `${showReal(a).replace('~', '−').replace(/\.0$/, '')} ${b < 0 ? '−' : '+'} ${showReal(Math.abs(b)).replace(/\.0$/, '')}i`;
const L14 = PROGRAMS.complex.split(';;')[0].trim();
const OX = 1390, OY = 850, U = 48;
const P = ([a, b]: [number, number]) => [OX + a * U, OY - b * U];
const ang = ([a, b]: [number, number]) => Math.atan2(b, a), len = ([a, b]: [number, number]) => Math.hypot(a, b);
const Vec: React.FC<{z: [number, number]; from?: [number, number]; c: string; p?: number; label?: string; lx?: number; ly?: number}> = ({z, from = [0, 0], c, p = 1, label, lx = 12, ly = -12}) => {
  const [x0, y0] = P(from), [x1, y1] = P([from[0] + z[0] * p, from[1] + z[1] * p]);
  const a = Math.atan2(y1 - y0, x1 - x0);
  return (
    <g>
      <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={6} strokeLinecap="round" />
      {len(z) * p > 0.05 ? <polygon points="0,0 -20,-10 -20,10" fill={c} transform={`translate(${x1},${y1}) rotate(${a * 180 / Math.PI})`} /> : null}
      {label ? <text x={x1 + lx} y={y1 + ly} fill={c} fontFamily={MONO} fontSize={26} fontWeight={700}>{label}</text> : null}
    </g>
  );
};
export const S0104: React.FC = () => {
  const S = useS();
  const qOn = S.on('question');
  const fadeQ = 1 - S.lin('question', 10);
  const pl = S.ease('plus', 26);
  const tm = S.ease('times', 34);
  const dv = S.ease('divide', 34);
  // times: z1 turns by z2's angle and stretches by its length; divide: turns back and shrinks instead
  const rot = (z: [number, number], th: number, k: number): [number, number] => { const r = len(z) * k, a = ang(z) + th; return [r * Math.cos(a), r * Math.sin(a)]; };
  const zT = rot(Z1, ang(Z2) * tm, lerp(1, len(Z2), tm));
  const zD = rot(Z1, -ang(Z2) * dv, lerp(1, 1 / len(Z2), dv));
  same((ang(Z2) * 180 / Math.PI).toFixed(1), '53.1', 'angle of 3+4i');
  const R = A14.map((e, i) => exReplyAt(S, {e, at: 'answer', d: i * 24, typed: true}));
  return (
    <>
      <H>Complex numbers, behind a signature</H>
      <Listing x={90} y={250} w={830} code={L14} s={23} at="sig" o={fadeQ} hl={[{at: 'plane', a: 2, b: 2, c: C.amber}]} />
      {!qOn || fadeQ > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: fadeQ}}>
          <In at="plane" x={990} y={248} w={860} from="fade"><Cap x={0} y={0} w={820} s={26}>Rect stores <span style={{fontFamily: MONO, color: C.text}}>rect of real * real</span>, sealed with <span style={{fontFamily: MONO, color: C.amber}}>:&gt;</span></Cap></In>
          {S.on('plane') ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('plane', 12)}}>
              <line x1={OX - 300} y1={OY} x2={OX + 330} y2={OY} stroke={C.line} strokeWidth={3} />
              <line x1={OX} y1={OY + 40} x2={OX} y2={OY - 560} stroke={C.line} strokeWidth={3} />
              {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map(k => <line key={'x' + k} x1={OX + k * U} y1={OY - 6} x2={OX + k * U} y2={OY + 6} stroke={C.dim} strokeWidth={2} />)}
              {[2, 4, 6, 8, 10].map(k => <g key={'y' + k}><line x1={OX - 6} y1={OY - k * U} x2={OX + 6} y2={OY - k * U} stroke={C.dim} strokeWidth={2} /><text x={OX - 14} y={OY - k * U + 8} fill={C.dim} fontFamily={MONO} fontSize={20} textAnchor="end">{k}i</text></g>)}
              {[-4, -2, 2, 4].map(k => <text key={'l' + k} x={OX + k * U} y={OY + 34} fill={C.dim} fontFamily={MONO} fontSize={20} textAnchor="middle">{k}</text>)}
              {/* z1 is redrawn by times and divide; the plus construction stays */}
              {!S.on('times') ? <Vec z={Z1} c={C.gold} label={cstr(Z1)} lx={-150} ly={-6} /> : null}
              <Vec z={Z2} c={C.teal} label={!S.on('plus') ? cstr(Z2) : undefined} />
              {pl > 0 ? <Vec z={Z2} from={Z1} c={C.teal} p={pl} /> : null}
              {pl >= 1 ? <Vec z={ZP} c={C.violet} label={cstr(ZP)} /> : null}
              {S.on('times') && !S.on('divide') ? <Vec z={zT} c={C.gold} label={tm >= 1 ? cstr(ZT) : undefined} lx={-90} ly={-14} /> : null}
              {S.on('divide') ? <><Vec z={ZT} c={rgba(C.gold, 0.45)} label={cstr(ZT)} lx={-90} ly={-14} /><Vec z={zD} c={C.gold} label={dv >= 1 ? cstr(ZD) : undefined} lx={30} ly={64} /></> : null}
              {S.on('zero') ? <g opacity={S.lin('zero', 10)}><circle cx={OX} cy={OY} r={9} fill={ERRC} /><text x={OX - 250} y={OY + 112} fill={ERRC} fontFamily={MONO} fontSize={30} fontWeight={800}>uncaught exception {(E14_zero.lines[0] as any).text.replace('uncaught exception ', '')}</text></g> : null}
            </svg>
          ) : null}
          <In at="times" x={990} y={296} w={600} from="fade"><Cap x={0} y={0} w={520} s={24} o={1 - S.lin('divide', 8)}>turn by {DEG}°, stretch by {LEN}</Cap></In>
          <In at="divide" x={990} y={296} w={600} from="fade"><Cap x={0} y={0} w={520} s={24}>turn back by {DEG}°, shrink by {LEN}</Cap></In>
        </div>
      ) : null}
      {qOn ? (
        <Question x={130} y={260} w={1360} o={S.lin('question', 10, 6)} k="Pause and try · which type-check outside Rect?">
          {Q14.map((q, i) => (
            <div key={i} style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.4, marginTop: i ? 22 : 0, whiteSpace: 'pre'}}>
              <span style={{color: C.amber, fontWeight: 800}}>({'abc'[i]}) </span>{paintML(q)}
              {S.on('answer', i * 24) ? (
                <div style={{fontSize: 24, marginLeft: 52, marginTop: 4}}><Reply lines={A14[i].lines} R={R[i]} s={24} /></div>
              ) : null}
            </div>
          ))}
        </Question>
      ) : null}
      <Ring x={1700} y={330} />
    </>
  );
};
