// Chapters 0 to 3: cold open; a language of quilts; expressions; functions and names.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {QuiltView, Piece, Q, qa, qb, turn, sew, unturn, pile, qSize, Tree, Listing, Illus, lerp, clamp01, ARCS, BANDS, DOT, SEAM, Quilt} from '../motifs';

// ---------------------------------------------------------------- helpers
type SS = ReturnType<typeof useS>;
/** A frame a fraction of the way from cue a to cue b ('END' = end of scene). */
const btw = (S: SS, a: string | number, b: string | number, fr: number) => {
  const fa = S.at(a), fb = b === 'END' ? S.dur - 12 : S.at(b);
  return Math.round(fa + (fb - fa) * fr);
};
const pr = (S: SS, f0: number, dur = 15) => interpolate(S.f, [f0, f0 + dur], [0, 1], CL);
const ez = (S: SS, f0: number, dur = 20) => {
  const t = pr(S, f0, dur);
  return 1 - Math.pow(1 - t, 3);
};
/** Fade/pop wrapper driven by a frame. */
const At: React.FC<{f: number; x: number; y: number; w?: number; h?: number; out?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({f, x, y, w, h, out, children, style}) => {
  const S = useS();
  if (S.f < f) return null;
  const s = S.sp(f);
  const o = Math.min(1, s * 1.6) * (out === undefined ? 1 : 1 - pr(S, out, 10));
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `translateY(${(1 - s) * 24}px)`, ...style}}>{children}</div>;
};
/** A woven name label sewn into a corner: cream tape with a stitched border. stitch (0..1) draws the stitches. */
const WovenLabel: React.FC<{x: number; y: number; t: string; stitch?: number; o?: number; s?: number}> = ({x, y, t, stitch = 1, o = 1, s = 26}) => {
  const w = Math.max(60, t.length * s * 0.62 + 34), h = s * 1.55;
  const per = 2 * (w + h);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 4, background: '#f4ecd6', boxShadow: '0 4px 10px rgba(0,0,0,0.45)'}} />
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={4} y={4} width={w - 8} height={h - 8} fill="none" stroke="#b0412e" strokeWidth={2.5} strokeDasharray="6 5" style={{strokeDashoffset: 0}} opacity={stitch} />
        <rect x={4} y={4} width={w - 8} height={h - 8} fill="none" stroke="#f4ecd6" strokeWidth={4} strokeDasharray={`${per} ${per}`} strokeDashoffset={-per * stitch} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: s, color: '#2a2418'}}>{t}</div>
    </div>
  );
};
const Cap: React.FC<{x: number; y: number; w?: number; c?: string; s?: number; center?: boolean; children?: React.ReactNode}> = ({x, y, w = 600, c = C.text, s = 30, center, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}><T s={s} w={700} c={c} center={center}>{children}</T></div>
);
const MonoT: React.FC<{x: number; y: number; s?: number; c?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, s = 30, c = C.text, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'pre', ...style}}>{children}</div>
);

// ---------------------------------------------------------------- S0001 Computing with expressions
const EXPRS = ['2', 'x', 'log n', '2 + 3', 'if x > y then x else y'];
const NOTES = ['a constant', 'a variable', 'log applied to n', '+ applied to 2 and 3', 'the larger of x and y'];
export const S0001: React.FC = () => {
  const S = useS();
  const pure = S.at('pure'), snip = S.at('snip');
  const lift = ez(S, pure, 30); // hoop content moves up and shrinks
  const HX = lerp(960, 330, lift), HY = lerp(560, 560, lift), R = lerp(340, 170, lift);
  const emb = (i: number) => btw(S, 'hoop', 'pure', 0.06 + i * 0.18);
  return (
    <>
      <H color={C.gold}>Computing with expressions</H>
      {/* the hoop */}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={HX} cy={HY} r={R} fill="#e9e0c8" stroke="#b98a52" strokeWidth={22} />
        <circle cx={HX} cy={HY} r={R - 14} fill="none" stroke="#8f6636" strokeWidth={4} />
        <rect x={HX - 26} y={HY - R - 40} width={52} height={34} rx={8} fill="#b98a52" />
      </svg>
      {EXPRS.map((e, i) => {
        const f0 = emb(i);
        if (S.f < f0) return null;
        const n = Math.min(e.length, Math.floor((S.f - f0) / 3) + 1);
        const scale = lerp(1, 0.55, lift);
        const y = HY + (i - 2) * 82 * scale - 30 * scale;
        return (
          <div key={i} style={{position: 'absolute', left: HX - 300, top: y, width: 600, textAlign: 'center', transform: `scale(${scale})`, transformOrigin: '50% 50%', opacity: 1 - 0.75 * lift}}>
            <span style={{fontFamily: MONO, fontSize: i === 4 ? 32 : 46, fontWeight: 800, color: '#7a2b20', letterSpacing: i === 4 ? 1 : 3, borderBottom: '3px dashed #b0412e', paddingBottom: 2, whiteSpace: 'pre'}}>{e.slice(0, n)}</span>
          </div>
        );
      })}
      {(() => {
        let k = -1; EXPRS.forEach((_, i) => { if (S.f >= emb(i) + 20) k = i; });
        return k >= 0 && lift < 0.05 ? <div style={{position: 'absolute', left: 560, top: 920, width: 800, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}><span style={{fontFamily: MONO, color: C.text}}>{EXPRS[k]}</span> · {NOTES[k]}</div> : null;
      })()}
      {/* the principle: values travel up threads into + */}
      {S.on('pure') ? (() => {
        const p = S.ease('pure', 24, 20);
        const up = pr(S, pure + 60, 50);
        const PX = 1060, PY = 520;
        return (
          <div style={{opacity: p}}>
            <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M${PX - 180},${PY + 200} Q${PX - 120},${PY + 80} ${PX - 20},${PY + 30}`} fill="none" stroke="#b0412e" strokeWidth={3} strokeDasharray="8 6" />
              <path d={`M${PX + 180},${PY + 200} Q${PX + 120},${PY + 80} ${PX + 20},${PY + 30}`} fill="none" stroke="#b0412e" strokeWidth={3} strokeDasharray="8 6" />
              <circle cx={lerp(PX - 180, PX - 24, up)} cy={lerp(PY + 200, PY + 30, up)} r={10} fill={C.gold} />
              <circle cx={lerp(PX + 180, PX + 24, up)} cy={lerp(PY + 200, PY + 30, up)} r={10} fill={C.gold} />
            </svg>
            <MonoT x={PX - 20} y={PY - 30} s={52}>+</MonoT>
            <MonoT x={PX - 200} y={PY + 210} s={44}>a</MonoT>
            <MonoT x={PX + 168} y={PY + 210} s={44}>b</MonoT>
            <div style={{position: 'absolute', left: PX - 450, top: PY + 280, width: 900, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>the value of <span style={{fontFamily: MONO, color: C.text}}>a + b</span> depends only on the values of <span style={{fontFamily: MONO, color: C.text}}>a</span> and <span style={{fontFamily: MONO, color: C.text}}>b</span></div>
          </div>
        );
      })() : null}
      {/* x := 5 tries to reach in; snipped */}
      {S.on('snip') ? (() => {
        const draw = S.ease('snip', 30, 6);
        const cut = snip + 70;
        const drop = pr(S, cut + 6, 30);
        const sc = pr(S, cut - 14, 18);
        return (
          <>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${drop * 30}px, ${drop * 260}px) rotate(${drop * 14}deg)`, transformOrigin: '1420px 520px', opacity: 1 - drop}}>
              <Svg><Arrow x1={1560} y1={330} x2={1100} y2={500} at={'snip'} d={6} color={C.red} w={5} bend={-90} dur={30} /></Svg>
              {draw > 0.3 ? <MonoT x={1520} y={270} s={38} c={C.red}>x := 5</MonoT> : null}
            </div>
            {S.f >= cut - 14 && S.f < cut + 26 ? <div style={{position: 'absolute', left: 1330, top: 360, fontSize: 70, opacity: Math.min(1, sc * 2) * (1 - pr(S, cut + 14, 10)), transform: `rotate(${-20 + sc * 30}deg)`}}>✂</div> : null}
            {S.f >= cut + 20 ? <At f={cut + 20} x={1060 - 500} y={900} w={1000}><T s={36} w={800} c={C.red} center>side effect: ruled out</T></At> : null}
          </>
        );
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002 Simple and powerful
type Tok = {t: string; x: number; y: number};
const VALS: Tok[] = [{t: '42', x: 520, y: 380}, {t: '"red"', x: 820, y: 470}, {t: '[1, 2, 3]', x: 1170, y: 380}, {t: '(1, "one")', x: 690, y: 640}];
const EXPS: Tok[] = [{t: 'x + 1', x: 420, y: 260}, {t: 'hd colours', x: 880, y: 260}, {t: 'len xs', x: 1300, y: 260}];
const LINKS: [number, number][] = [[0, 0], [1, 1], [2, 2]]; // value 3 (the pair) loses its thread
const Chip2: React.FC<{x: number; y: number; t: string; c?: string; o?: number; style?: React.CSSProperties}> = ({x, y, t, c = C.blue, o = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: o, padding: '8px 18px', borderRadius: 999, background: rgba(c, 0.16), border: `2.5px solid ${rgba(c, 0.85)}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', ...style}}>{t}</div>
);
export const S0002: React.FC = () => {
  const S = useS();
  const lint = S.at('lint'), first = S.at('first');
  const cutF = lint + 8;
  const roll = interpolate(S.f, [lint + 50, lint + 130], [0, 1], CL);
  const RX = lerp(300, 1500, roll);
  const lifted = RX > VALS[3].x - 40;
  const tableOut = pr(S, first - 10, 14);
  const fstep = (i: number) => btw(S, 'first', 'ml', 0.12 + i * 0.28);
  return (
    <>
      <H color={C.green}>Simple, and powerful</H>
      <div style={{opacity: 1 - tableOut}}>
        <div style={{position: 'absolute', left: 280, top: 210, width: 1360, height: 560, borderRadius: 26, background: 'linear-gradient(180deg,#5a4630,#4a3a26)', boxShadow: 'inset 0 0 0 6px #6b5537, 0 20px 50px rgba(0,0,0,0.5)'}} />
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {LINKS.map(([e, v], i) => <line key={i} x1={EXPS[e].x} y1={EXPS[e].y + 24} x2={VALS[v].x} y2={VALS[v].y - 24} stroke="#e9dcc0" strokeWidth={3} strokeDasharray="7 5" />)}
          {/* the pair's thread, cut at lint */}
          <line x1={EXPS[1].x + 40} y1={EXPS[1].y + 24} x2={lerp(EXPS[1].x + 40, VALS[3].x, S.f < cutF ? 1 : 0.45)} y2={lerp(EXPS[1].y + 24, VALS[3].y - 24, S.f < cutF ? 1 : 0.45)} stroke="#e9dcc0" strokeWidth={3} strokeDasharray="7 5" />
        </svg>
        {EXPS.map((e, i) => <Chip2 key={i} x={e.x} y={e.y} t={e.t} c={C.violet} />)}
        {VALS.map((v, i) => {
          if (i === 3) {
            const gone = lifted ? pr(S, lint + 90, 30) : 0;
            return <Chip2 key={i} x={v.x} y={v.y - gone * 40} t={v.t} c={S.f >= cutF ? '#8592b8' : C.gold} o={(S.f >= cutF ? 0.6 : 1) * (1 - gone)} />;
          }
          return <Chip2 key={i} x={v.x} y={v.y} t={v.t} c={C.gold} />;
        })}
        {S.f >= cutF && S.f < lint + 90 ? <div style={{position: 'absolute', left: VALS[3].x + 110, top: VALS[3].y - 20, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>unreachable</div> : null}
        {/* the lint roller */}
        {S.f >= lint + 40 && roll < 1 ? (
          <div style={{position: 'absolute', left: RX - 70, top: 560, width: 140, height: 220}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 140, height: 90, borderRadius: 18, background: 'repeating-linear-gradient(0deg,#f2efe6 0 8px,#e3dfd2 8px 10px)', boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}} />
            <div style={{position: 'absolute', left: 62, top: 88, width: 16, height: 60, background: '#c9c4b6'}} />
            <div style={{position: 'absolute', left: 52, top: 140, width: 36, height: 80, borderRadius: 10, background: '#3b6fd8'}} />
          </div>
        ) : null}
        {S.f >= lint + 60 ? <At f={lint + 60} x={280} y={800} w={1360}><T s={34} w={800} c={C.green} center>garbage collection: storage nothing can reach is reclaimed</T></At> : null}
      </div>
      {/* first-class: the function token in three places */}
      {S.on('first') ? (
        <>
          {[0, 1, 2].map(i => {
            const f0 = fstep(i);
            if (S.f < f0) return null;
            const s = S.sp(f0);
            const X = 300 + i * 470;
            const box = (lab: string, body: React.ReactNode) => (
              <div style={{position: 'absolute', left: X, top: 360, width: 420, height: 300, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 30}px)`, borderRadius: 20, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.06)}}>
                <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.teal, letterSpacing: 2, textTransform: 'uppercase'}}>{lab}</div>
                {body}
              </div>
            );
            const tok = <span style={{display: 'inline-block', padding: '4px 14px', borderRadius: 10, background: C.gold, color: C.bg, fontFamily: MONO, fontWeight: 800}}>turn</span>;
            if (i === 0) return <React.Fragment key={i}>{box('the value of an expression', <div style={{position: 'absolute', left: 24, top: 90, fontFamily: MONO, fontSize: 26, color: C.text, lineHeight: 1.6}}>if clockwise<br />then {tok}<br />else unturn</div>)}</React.Fragment>;
            if (i === 1) return <React.Fragment key={i}>{box('passed as an argument', <div style={{position: 'absolute', left: 24, top: 110, fontFamily: MONO, fontSize: 28, color: C.text}}>twice({tok}, a)</div>)}</React.Fragment>;
            return <React.Fragment key={i}>{box('put in a data structure', <div style={{position: 'absolute', left: 24, top: 110, fontFamily: MONO, fontSize: 28, color: C.text}}>[{tok}, unturn]</div>)}</React.Fragment>;
          })}
          {S.f >= fstep(0) ? <Illus x={300} y={680} /> : null}
          {S.f >= fstep(2) + 20 ? <At f={fstep(2) + 20} x={300} y={760} w={1360}><T s={40} w={800} c={C.gold} center>first-class</T></At> : null}
        </>
      ) : null}
      {S.on('ml') ? <At f={S.at('ml')} x={300} y={860} w={1360}><T s={30} w={700} c={C.dim} center>working language: <span style={{color: C.text}}>Standard ML</span> · the ideas apply to any language of expressions</T></At> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Values first
export const S0101: React.FC = () => {
  const S = useS();
  const weave = 1 - pr(S, S.at('dot') + 30, 40);
  const pin = S.sp('pieces', 10);
  const dotP = S.on('dot') ? 0.5 + 0.5 * Math.sin((S.f - S.at('dot')) / 6) : 0;
  const PS = 230;
  return (
    <>
      <H color={C.gold} sub="a little language whose only values are quilts">Little Quilt</H>
      {[{q: Q.a, x: 330, lab: 'arcs'}, {q: Q.b, x: 660, lab: 'bands'}].map((p, i) => (
        <div key={i} style={{opacity: Math.min(1, S.sp('pieces', 10 + i * 12) * 1.5)}}>
          <QuiltView x={p.x} y={400} q={p.q} s={PS} weave={weave} />
          <div style={{position: 'absolute', left: p.x, top: 400 + PS + 18, width: PS, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: i ? BANDS : ARCS}}>{p.lab}</div>
          {S.on('dot') ? <div style={{position: 'absolute', left: p.x + PS - 26, top: 400 - 26, width: 52, height: 52, borderRadius: 26, border: `4px solid ${rgba(DOT, 0.4 + 0.6 * dotP)}`, transform: `scale(${1 + 0.3 * dotP})`}} /> : null}
        </div>
      ))}
      {S.on('dot') ? <At f={S.at('dot')} x={330} y={330} w={560}><T s={28} w={700} c={DOT} center>the dot starts in the north-east corner</T></At> : null}
      <div style={{position: 'absolute', left: 330, top: 720, width: 560, opacity: pin}}><T s={26} w={600} c={C.dim} center>a height, a width and a texture: pictured without any language</T></div>
      {S.on('made') ? (
        <div style={{opacity: Math.min(1, S.sp('made') * 1.5)}}>
          <QuiltView x={1260} y={300} q={Q.big} s={80} />
          <div style={{position: 'absolute', left: 1080, top: 300 + 4 * 80 + 20, width: 520, textAlign: 'center'}}><T s={30} w={700} c={C.text} center>made from just these two</T></div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 Two operations
const DIRN = ['ne', 'se', 'sw', 'nw', 'ne'];
export const S0102: React.FC = () => {
  const S = useS();
  // turn: four quarter turns between turn and sew
  const steps = [0, 1, 2, 3].map(i => btw(S, 'turn', 'sew', 0.1 + i * 0.2));
  let rot = 0, k = 0;
  steps.forEach((f0, i) => { const t = ez(S, f0, 16); rot += 90 * t; if (t >= 1) k = i + 1; });
  // sew
  const sewF = S.at('sew');
  const slide = ez(S, sewF, 22);
  const stitch = pr(S, sewF + 24, 30);
  const badF = btw(S, 'sew', 'rules', 0.62);
  const bad = pr(S, badF + 20, 26);
  const PS = 120;
  const rulesF = (i: number) => btw(S, 'rules', 'nothing', i * 0.3);
  const close = S.ease('nothing', 30, 4);
  return (
    <>
      <H color={C.gold}>Two operations</H>
      {/* turn */}
      <Cap x={120} y={270} w={400} c={C.gold}>turn · 90° clockwise</Cap>
      <Piece x={210} y={350} s={PS * 1.4} sq={['arcs', 'ne']} rot={rot} />
      <div style={{position: 'absolute', left: 120, top: 545, width: 560, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: DOT, whiteSpace: 'nowrap'}}>dot: {DIRN.slice(0, k + 1).join(' → ')}</div>
      {/* sew */}
      {S.on('sew') ? (
        <>
          <Cap x={120} y={640} w={500} c={C.teal}>sew · to the right, equal heights</Cap>
          <QuiltView x={150 + slide * 0} y={720} q={Q.a} s={PS} />
          <QuiltView x={lerp(150 + PS + 80, 150 + PS, slide)} y={720} q={Q.b} s={PS} />
          <svg style={{position: 'absolute', left: 150 + PS - 4, top: 720, overflow: 'visible'}} width={8} height={PS}>
            <line x1={4} y1={0} x2={4} y2={PS * stitch} stroke={SEAM} strokeWidth={4} strokeDasharray="10 7" />
          </svg>
          {/* short beside tall */}
          {S.f >= badF ? (
            <div style={{opacity: Math.min(1, S.sp(badF) * 1.4)}}>
              <QuiltView x={560} y={720 + 10} q={Q.a} s={PS * 0.8} />
              <QuiltView x={560 + PS * 0.8} y={720 + 10} q={Q.fig84} s={PS * 0.8} />
              <svg style={{position: 'absolute', left: 560 + PS * 0.8 - 4, top: 730, overflow: 'visible'}} width={8} height={PS * 1.6}>
                <line x1={4} y1={0} x2={4} y2={PS * 0.8 * bad} stroke={C.red} strokeWidth={4} strokeDasharray="10 7" />
              </svg>
              {bad >= 1 ? <div style={{position: 'absolute', left: 560 + PS * 1.8, top: 760, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red}}>✗ heights differ</div> : null}
            </div>
          ) : null}
        </>
      ) : null}
      {/* rules */}
      {S.on('rules') ? (
        <div style={{position: 'absolute', left: 1060, top: 280, width: 760, height: 640}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `3px solid ${rgba(C.gold, 0.9 * close)}`, boxShadow: close ? `0 0 0 ${8 * close}px ${rgba(C.gold, 0.12)}` : undefined}} />
          {[
            {t: 'a primitive piece', q: Q.a},
            {t: 'a quilt, turned', q: turn(qa)},
            {t: 'two quilts of equal height, sewn', q: Q.sab},
            {t: 'nothing else is a quilt', q: null as Quilt | null},
          ].map((r, i) => {
            const f0 = i < 3 ? rulesF(i) : S.at('nothing');
            if (S.f < f0) return null;
            return (
              <At key={i} f={f0} x={30} y={30 + i * 150} w={700}>
                <div style={{display: 'flex', alignItems: 'center', gap: 24, height: 120}}>
                  <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.gold, width: 40}}>{i + 1}</div>
                  <div style={{position: 'relative', width: 200, height: 100}}>{r.q ? <QuiltView x={0} y={0} q={r.q} s={90} /> : null}</div>
                  <T s={30} w={700}>{r.t}</T>
                </div>
              </At>
            );
          })}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0201 Names, then expressions
const Needle: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={140} height={60} style={{position: 'absolute', left: x, top: y}}>
    <line x1={10} y1={50} x2={130} y2={10} stroke="#d9dde8" strokeWidth={5} strokeLinecap="round" />
    <ellipse cx={118} cy={14} rx={7} ry={3.5} fill={C.bg} transform="rotate(-18 118 14)" />
  </svg>
);
const TurnIcon: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={80} height={80} style={{position: 'absolute', left: x, top: y}} viewBox="0 0 80 80">
    <path d="M18,40 A22,22 0 1 1 40,62" fill="none" stroke={C.gold} strokeWidth={6} />
    <polygon points="30,56 44,62 34,72" fill={C.gold} />
  </svg>
);
const GRAM: {t: string; q: Quilt}[] = [
  {t: 'expression ::= a', q: qa},
  {t: '             | b', q: qb},
  {t: '             | turn( expression )', q: turn(qb)},
  {t: '             | sew( expression , expression )', q: Q.sab},
];
export const S0201: React.FC = () => {
  const S = useS();
  const lab = (i: number) => btw(S, 'labels', 'grammar', 0.08 + i * 0.12);
  const tools = btw(S, 'labels', 'grammar', 0.5);
  const g = (i: number) => btw(S, 'grammar', 'END', 0.05 + i * 0.2);
  return (
    <>
      <H color={C.gold}>Names, then expressions</H>
      {[{q: Q.a, x: 200, t: 'a'}, {q: Q.b, x: 420, t: 'b'}].map((p, i) => (
        <React.Fragment key={i}>
          <QuiltView x={p.x} y={300} q={p.q} s={170} />
          {S.f >= lab(i) ? <WovenLabel x={p.x + 8} y={300 + 170 - 52} t={p.t} stitch={pr(S, lab(i), 24)} s={28} /> : null}
        </React.Fragment>
      ))}
      {S.f >= tools ? (
        <div style={{opacity: Math.min(1, S.sp(tools) * 1.5)}}>
          <TurnIcon x={700} y={310} />
          <WovenLabel x={692} y={400} t="turn" stitch={pr(S, tools, 24)} s={26} />
          <Needle x={860} y={320} />
          <WovenLabel x={884} y={400} t="sew" stitch={pr(S, tools + 8, 24)} s={26} />
        </div>
      ) : null}
      {S.f >= lab(0) + 30 ? <At f={lab(0) + 30} x={200} y={510} w={900}><T s={28} w={600} c={C.dim}>like words in a language, constants are where it starts</T></At> : null}
      {S.on('grammar') ? (
        <div style={{position: 'absolute', left: 200, top: 600}}>
          {GRAM.map((r, i) => {
            if (S.f < g(i)) return null;
            const s = S.sp(g(i));
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: i * 100, opacity: Math.min(1, s * 1.5), display: 'flex', alignItems: 'center', gap: 40}}>
                <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'pre', width: 980}}>{r.t}</div>
                <div style={{position: 'relative', width: 180, height: 80}}><QuiltView x={0} y={0} q={r.q} s={80} /></div>
              </div>
            );
          })}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 What a quilt expression denotes (pause)
const ROWS: {n: number; e: string; q: Quilt}[] = [
  {n: 1, e: 'b', q: qb}, {n: 2, e: 'turn(b)', q: turn(qb)}, {n: 3, e: 'turn(turn(b))', q: turn(turn(qb))},
  {n: 4, e: 'a', q: qa}, {n: 5, e: 'sew(turn(turn(b)), a)', q: Q.fig83},
];
export const S0202: React.FC = () => {
  const S = useS();
  const treeF = S.at('tree');
  const nodeF = (i: number) => btw(S, 'tree', 'table', 0.04 + i * 0.2);
  // node positions (bottom up): 1 b, 2 turn, 3 turn, 4 a, 5 sew
  const P = {s: {x: 470, y: 590}, t2: {x: 330, y: 710}, t1: {x: 330, y: 830}, b: {x: 330, y: 950}, a: {x: 620, y: 710}};
  const show = (id: string) => {
    const idx = {b: 0, t1: 1, t2: 2, a: 3, s: 4}[id as 'b'] ?? 0;
    return S.f >= nodeF(idx) ? Math.min(1, S.sp(nodeF(idx)) * 1.3) : 0;
  };
  // quilt shown beside each node; turn nodes animate the rotation of the quilt handed up
  const qBeside = (id: string, q: Quilt, from: Quilt | null, x: number, y: number, idx: number) => {
    const f0 = nodeF(idx);
    if (S.f < f0) return null;
    const t = ez(S, f0 + 6, 18);
    if (from && from.length === 1 && from[0].length === 1) {
      const base = ({ne: 0, se: 90, sw: 180, nw: 270} as any)[from[0][0][1]];
      return <Piece key={id} x={x} y={y} s={62} sq={from[0][0]} rot={base + 90 * t} />;
    }
    return <div key={id} style={{opacity: Math.min(1, S.sp(f0) * 1.4)}}><QuiltView x={x} y={y} q={q} s={62} /></div>;
  };
  const tableF = S.at('table');
  const trows = (i: number) => btw(S, 'table', 'END', 0.04 + i * 0.16);
  return (
    <>
      <H color={C.gold}>What a quilt expression denotes</H>
      <In at="meaning" x={100} y={250} w={1700}><T s={32} w={600} c={C.dim}>the meaning of an expression is the quilt it denotes, built from the quilts its subexpressions denote</T></In>
      {S.on('q') ? (
        <div style={{position: 'absolute', left: 100, top: 330, width: 860, opacity: Math.min(1, S.sp('q') * 1.5) * (1 - 0.4 * pr(S, treeF, 12)), boxSizing: 'border-box', padding: '20px 28px', borderRadius: 18, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.6)}`}}>
          <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>try it</T>
          <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 800, color: C.text, marginTop: 6}}>sew(turn(turn(b)), a)</div>
          <T s={28} w={600} style={{marginTop: 6}}>What quilt is it?</T>
        </div>
      ) : null}
      <Ring x={1500} y={560} />
      {S.on('tree') ? (
        <>
          <Tree w={150} nodes={[
            {id: 's', label: '5 sew', x: P.s.x, y: P.s.y, kids: ['t2', 'a'], c: C.teal},
            {id: 't2', label: '3 turn', x: P.t2.x, y: P.t2.y, kids: ['t1'], c: C.gold},
            {id: 't1', label: '2 turn', x: P.t1.x, y: P.t1.y, kids: ['b'], c: C.gold},
            {id: 'b', label: '1 b', x: P.b.x, y: P.b.y},
            {id: 'a', label: '4 a', x: P.a.x, y: P.a.y},
          ]} show={show} />
          {qBeside('b', qb, null, P.b.x + 90, P.b.y - 31, 0)}
          {qBeside('t1', turn(qb), qb, P.t1.x + 90, P.t1.y - 31, 1)}
          {qBeside('t2', turn(turn(qb)), turn(qb), P.t2.x + 90, P.t2.y - 31, 2)}
          {qBeside('a', qa, null, P.a.x + 90, P.a.y - 31, 3)}
          {qBeside('s', Q.fig83, null, P.s.x + 90, P.s.y - 31, 4)}
        </>
      ) : null}
      {S.on('table') ? (
        <div style={{position: 'absolute', left: 1000, top: 540, width: 820}}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.dim, letterSpacing: 2, textTransform: 'uppercase', paddingBottom: 8, borderBottom: `2px solid ${C.line}`, opacity: S.sp('table')}}>
            <div style={{width: 90}}>no.</div><div style={{width: 470}}>expression</div><div>quilt</div>
          </div>
          {ROWS.map((r, i) => {
            if (S.f < trows(i)) return null;
            return (
              <div key={i} style={{position: 'relative', height: 82, display: 'flex', alignItems: 'center', opacity: Math.min(1, S.sp(trows(i)) * 1.5), borderBottom: `1px solid ${rgba(C.line, 0.6)}`}}>
                <div style={{width: 90, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.gold}}>{r.n}</div>
                <div style={{width: 470, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{r.e}</div>
                <div style={{position: 'relative', width: 140, height: 62}}><QuiltView x={0} y={0} q={r.q} s={62} /></div>
              </div>
            );
          })}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0301 User-defined functions
/** A comic-strip panel holding a quilt (or two). */
const Panel: React.FC<{x: number; y: number; w: number; h: number; n: number; cap: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, n, cap, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.text}`, background: '#121a33', boxShadow: '6px 6px 0 rgba(0,0,0,0.5)'}}>
    <div style={{position: 'absolute', left: 8, top: 4, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.gold}}>{n}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim}}>{cap}</div>
    {children}
  </div>
);
const strip = (x: Quilt, y: Quilt) => [
  {q: [x, y], cap: 'x  y'}, {q: [turn(x), turn(y)], cap: 'turned'},
  {q: [sew(turn(y), turn(x))], cap: 'sew(turn(y), turn(x))'}, {q: [pile(x, y)], cap: 'unturned: x on top'},
];
const StripRow: React.FC<{y0: number; frames: number[]; x: Quilt; yq: Quilt; s: number}> = ({y0, frames, x, yq, s}) => {
  const S = useS();
  const W = 380, Hh = 250;
  return (
    <>
      {strip(x, yq).map((p, i) => {
        if (S.f < frames[i]) return null;
        const o = Math.min(1, S.sp(frames[i]) * 1.5);
        const qs = p.q;
        const tot = qs.reduce((a, q) => a + qSize(q, s).w, 0) + (qs.length - 1) * 30;
        let cx = 100 + i * (W + 40) + (W - tot) / 2;
        return (
          <Panel key={i} x={100 + i * (W + 40)} y={y0} w={W} h={Hh} n={i + 1} cap={p.cap} o={o}>
            {qs.map((q, j) => {
              const sz = qSize(q, s);
              const el = <QuiltView key={j} x={cx - (100 + i * (W + 40))} y={(Hh - 40 - sz.h) / 2 + 6} q={q} s={s} />;
              cx += sz.w + 30;
              return el;
            })}
          </Panel>
        );
      })}
    </>
  );
};
export const S0301: React.FC = () => {
  const S = useS();
  const q = [0, 1, 2].map(i => btw(S, 'unturn', 'pile', 0.18 + i * 0.12));
  let rot = 0;
  q.forEach(f0 => { rot += 90 * ez(S, f0, 10); });
  const fold = btw(S, 'unturn', 'pile', 0.6);
  const folded = S.f >= fold;
  const up = 1 - pr(S, S.at('pile') - 6, 12);
  const fr1 = [0, 1, 2, 3].map(i => btw(S, 'pile', 'example', 0.12 + i * 0.2));
  const fr2 = [0, 1, 2, 3].map(i => btw(S, 'example', 'END', 0.08 + i * 0.18));
  return (
    <>
      <H color={C.gold}>User-defined functions</H>
      {up > 0 ? (
        <div style={{opacity: up}}>
          <Listing x={100} y={280} w={980} s={30} code={'fun unturn(x) = turn(turn(turn(x)))'} />
          <Piece x={300} y={470} s={200} sq={['bands', 'ne']} rot={folded ? 270 : rot} />
          <MonoT x={300} y={690} s={30} c={C.dim}>b</MonoT>
          {!folded ? <div style={{position: 'absolute', left: 560, top: 540, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold}}>{['', 'turn', 'turn, turn', 'turn, turn, turn'][q.filter(f0 => S.f >= f0 + 10).length]}</div> : null}
          {folded ? (
            <div style={{opacity: Math.min(1, S.sp(fold) * 1.5)}}>
              <svg width={200} height={200} viewBox="0 0 100 100" style={{position: 'absolute', left: 560, top: 470}}>
                <path d="M78,50 A28,28 0 1 0 50,78" fill="none" stroke={C.gold} strokeWidth={5} />
                <polygon points="58,72 46,80 56,88" fill={C.gold} transform="rotate(-20 52 80)" />
              </svg>
              <MonoT x={590} y={680} s={34} c={C.gold}>unturn</MonoT>
              <QuiltView x={860} y={470} q={Q.ub} s={200} label="unturn(b)" />
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on('pile') ? (
        <>
          <In at="pile" d={0} x={100} y={250} w={1700}><Listing x={0} y={0} w={1120} s={28} code={'fun pile(x, y) = unturn(sew(turn(y), turn(x)))'} /></In>
          <StripRow y0={350} frames={fr1} x={qa} yq={qb} s={70} />
          {S.f >= fr1[0] ? <Illus x={1250} y={266} t="x = a, y = b, for example" /> : null}
        </>
      ) : null}
      {S.on('example') ? (
        <>
          <In at="example" x={100} y={640} w={1500}><T s={30} w={700} c={C.gold} style={{fontFamily: MONO}}>pile(unturn(b), turn(b))</T></In>
          <StripRow y0={700} frames={fr2} x={Q.ub} yq={Q.tb} s={64} />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0302 Local declarations and names for values
export const S0302: React.FC = () => {
  const S = useS();
  const names = S.at('names'), ren = S.at('rename');
  const unpick = pr(S, ren + 10, 24);
  const resew = pr(S, ren + 40, 24);
  const renamed = S.f >= ren + 34;
  const n1 = renamed ? 'p1' : 'bnw', n2 = renamed ? 'p2' : 'bse';
  const code = `let val ${n1} = unturn(b)\n    val ${n2} = turn(b)\nin\n    pile(${n1}, ${n2})\nend`;
  const glow = S.ease('let', 24, 30);
  return (
    <>
      <H color={C.gold}>Local declarations, names for values</H>
      <In at="let" x={100} y={260} w={1700}><T s={30} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>let</span> declarations <span style={{fontFamily: MONO, color: C.text}}>in</span> expression <span style={{fontFamily: MONO, color: C.text}}>end</span>: the names are local to that one expression</T></In>
      <In at="let" d={10} x={100} y={350} w={760}>
        <div style={{position: 'relative'}}>
          <div style={{position: 'absolute', left: -10, top: 112, width: 740, height: 150, borderRadius: 18, background: rgba(C.teal, 0.12 * glow), border: `2px solid ${rgba(C.teal, 0.6 * glow)}`}} />
          <Listing x={0} y={0} w={720} s={34} code={code} style={{background: 'transparent', boxShadow: 'none', border: 'none'}} />
        </div>
      </In>
      {S.on('let') ? <At f={S.at('let', 40)} x={100} y={720} w={760}><div style={{fontFamily: MONO, fontSize: 30, color: '#5a6690'}}>{n1}   <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>← outside: not visible</span></div></At> : null}
      {S.on('names') ? (
        <div style={{opacity: Math.min(1, S.sp('names') * 1.5)}}>
          <QuiltView x={1000} y={340} q={Q.ub} s={150} />
          <QuiltView x={1000} y={560} q={Q.tb} s={150} />
          {[{y: 340, t: n1, dot: 'dot north-west'}, {y: 560, t: n2, dot: 'dot south-east'}].map((l, i) => (
            <React.Fragment key={i}>
              <WovenLabel x={1006} y={l.y + 150 - 48} t={l.t} stitch={renamed ? resew : (S.f >= ren ? 1 - unpick : pr(S, names + 10 + i * 10, 24))} o={S.f >= ren && !renamed ? 1 - unpick : 1} s={26} />
              {!renamed ? <div style={{position: 'absolute', left: 1170, top: l.y + 56, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: DOT, opacity: S.sp(names + 20 + i * 10)}}>{l.dot}</div> : null}
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: 1400, top: 450, fontFamily: MONO, fontSize: 34, color: C.dim}}>→</div>
          <QuiltView x={1480} y={370} q={Q.fig84} s={150} label="pile(…)" />
        </div>
      ) : null}
      {renamed ? (
        <>
          <Illus x={1000} y={850} />
          <At f={ren + 60} x={1000} y={900} w={800}><T s={30} w={700} c={C.green}>other names, the same quilt ✓</T></At>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 A bigger quilt
const BIG = `let
  fun unturn(x) = turn(turn(turn(x)))
  fun pile(x, y) = unturn(sew(turn(y), turn(x)))
  val aa = pile(a, turn(turn(a)))
  val bb = pile(unturn(b), turn(b))
  val p  = sew(bb, aa)
  val q  = sew(aa, bb)
in
  pile(p, q)
end`;
export const S0303: React.FC = () => {
  const S = useS();
  const step = (i: number) => btw(S, 'wall', 'plates', 0.05 + i * 0.13); // lines 2..9
  const lineOf = [2, 3, 4, 5, 6, 7, 9];
  const hl = lineOf.map((ln, i) => ({at: step(i), a: ln, b: ln}));
  const WX = 1080, WY = 270, s = 54;
  const on = (i: number) => S.f >= step(i) + 8;
  const fade = (i: number) => Math.min(1, S.sp(step(i) + 8) * 1.4);
  const plates = ['Quilt-ML', 'Quilt-Haskell', 'Quilt-Scheme'];
  const pi = S.on('plates') ? Math.min(2, Math.floor((S.f - S.at('plates')) / 75)) : -1;
  return (
    <>
      <H color={C.gold}>A bigger quilt</H>
      <Listing x={100} y={270} w={880} s={27} code={BIG} hl={hl} />
      {/* the design wall */}
      <div style={{position: 'absolute', left: WX, top: WY, width: 740, height: 660, borderRadius: 14, background: 'repeating-linear-gradient(0deg,#56615a 0 3px,#5d6862 3px 6px)', boxShadow: 'inset 0 0 0 8px #3f4842, 0 18px 40px rgba(0,0,0,0.45)'}} />
      {on(2) ? <div style={{opacity: fade(2)}}><QuiltView x={WX + 50} y={WY + 50} q={Q.aa} s={s} label="aa" /></div> : null}
      {on(3) ? <div style={{opacity: fade(3)}}><QuiltView x={WX + 160} y={WY + 50} q={Q.bb} s={s} label="bb" /></div> : null}
      {on(4) ? <div style={{opacity: fade(4)}}><QuiltView x={WX + 50} y={WY + 250} q={Q.p} s={s} label="p" /></div> : null}
      {on(5) ? <div style={{opacity: fade(5)}}><QuiltView x={WX + 50} y={WY + 440} q={Q.q} s={s} label="q" /></div> : null}
      {on(6) ? (
        <div style={{opacity: fade(6), transform: `scale(${lerp(0.9, 1, ez(S, step(6) + 8, 20))})`, transformOrigin: `${WX + 480}px ${WY + 330}px`}}>
          <QuiltView x={WX + 400} y={WY + 80} q={Q.big} s={110} label="pile(p, q)" />
        </div>
      ) : null}
      {pi >= 0 ? (
        <div style={{position: 'absolute', left: WX + 170, top: WY - 6, width: 400, height: 56, borderRadius: 10, background: '#d9c79a', boxShadow: '0 6px 14px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: '#2a2418', transform: `rotateX(${(1 - pr(S, S.at('plates') + pi * 75, 12)) * 90}deg)`}}>{plates[pi]}</div>
      ) : null}
      {S.on('plates') ? <At f={S.at('plates', 20)} x={100} y={940} w={1720}><T s={28} w={700} c={C.dim} center>two values, two operations, names for functions and values: the whole language</T></At> : null}
    </>
  );
};
