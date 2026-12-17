// Chapter 2, the command: 5-1 (shape, then fire), 6-1 (what a pattern selects), 6-2 (three trays).
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Title} from '../pat';
import {Rail, R, G, File, Folder, mix, clamp01, bell} from '../kte';

// ---------------------------------------------------------------- 5-1 · shape, then fire
/** A shaped Coma piece: a small vase with a tag under it. */
const Pot: React.FC<{x: number; y: number; c?: string; o?: number; sc?: number; tag?: string; tagC?: string}> = ({x, y, c = C.slate, o = 1, sc = 1, tag, tagC = C.dim}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 100, opacity: o, transform: `scale(${sc})`, transformOrigin: '50% 100%', color: C.text}}>
    <svg width={100} height={108} viewBox="0 0 80 86" style={{display: 'block'}}>
      <path d="M28 4 H52 L50 14 C70 26 74 52 62 70 C56 80 24 80 18 70 C6 52 10 26 30 14 Z" fill={rgba(c, 0.35)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
      <path d="M22 44 C34 48 46 48 58 44" fill="none" stroke={rgba(c, 0.9)} strokeWidth={2} />
    </svg>
    {tag ? <div style={{position: 'absolute', left: -50, width: 200, top: -34, textAlign: 'center', fontFamily: MONO, fontSize: 21, fontWeight: 700, color: tagC, whiteSpace: 'nowrap'}}>{tag}</div> : null}
  </div>
);
const WX = 420, WY = 640;          // wheel head centre
const SHELF = {x: 760, y: 640, w: 450};
const KX = 1330, KY = 360, KW = 300, KH = 320; // kiln body
const slot = (i: number) => ({x: SHELF.x + 30 + i * 140, y: SHELF.y - 108});
const ON_WHEEL = {x: WX - 50, y: WY - 26 - 108};
const IN_KILN = {x: KX + KW / 2 - 50, y: KY + KH - 28 - 108};
const OUT = {x: 1700, y: KY + KH - 108};
const lerpP = (a: {x: number; y: number}, b: {x: number; y: number}, t: number) => ({x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) - Math.sin(Math.PI * t) * 60});

export const S0201: React.FC = () => {
  const S = useS();
  const w = (k: string, a: number, b: number) => S.on(k) ? clamp01((S.f - S.at(k) - a) / (b - a)) : 0;
  // piece 1: wheel → shelf → kiln → out, green
  const p1 = {toWheel: w('wheel', 6, 24), spin: w('wheel', 24, 56), toShelf: w('wheel', 60, 80), toKiln: w('wheel', 84, 104), fire: w('wheel', 104, 140), out: w('wheel', 140, 160)};
  // piece 2: wheel → shelf, kiln stays dark
  const p2 = {toWheel: w('coma', 4, 22), spin: w('coma', 22, 52), toShelf: w('coma', 54, 74)};
  // the old piece: shelf → kiln
  const p3 = {stale: w('prove', 0, 12), toKiln: w('prove', 24, 48), fire: w('prove', 48, 80)};
  const spinning = (p1.spin > 0 && p1.spin < 1) || (p2.spin > 0 && p2.spin < 1);
  const glow = Math.max(bell(p1.fire), 0.8 * bell(p3.fire));
  const piece = (pp: {toWheel: number; spin: number; toShelf: number}, sl: number, name: string, extra?: {toKiln: number; fire: number; out: number}) => {
    if (pp.toWheel <= 0) return null;
    const file = pp.spin < 0.5;
    let pos = lerpP({x: 150, y: 520}, ON_WHEEL, pp.toWheel);
    if (pp.toShelf > 0) pos = lerpP(ON_WHEEL, slot(sl), pp.toShelf);
    let c: string = C.slate;
    if (extra && extra.toKiln > 0) pos = lerpP(slot(sl), IN_KILN, extra.toKiln);
    if (extra && extra.out > 0) pos = lerpP(IN_KILN, OUT, extra.out);
    if (extra && extra.fire > 0.5) c = C.green;
    const hidden = extra && extra.toKiln >= 1 && extra.out <= 0;
    if (file) return <File x={pos.x} y={pos.y + 30} name="lib.rs" c={C.blue} o={1 - pp.spin * 2} s={26} />;
    return <Pot x={pos.x} y={pos.y} c={c} sc={0.5 + 0.5 * clamp01(pp.spin * 1.4)} o={hidden ? 0 : 1} tag={pp.toShelf > 0.9 || (extra && extra.out > 0) ? name : undefined} tagC={c === C.green ? C.green : C.dim} />;
  };
  const staleC = p3.stale > 0.5 ? C.orange : C.dim;
  const p3pos = p3.toKiln > 0 ? lerpP(slot(2), IN_KILN, p3.toKiln) : slot(2);
  return (
    <>
      <Title at="rail">One command, two stages</Title>
      <Svg>
        {/* the wheel */}
        <path d={`M${WX - 90},${WY + 130} L${WX - 60},${WY + 20} L${WX + 60},${WY + 20} L${WX + 90},${WY + 130} Z`} fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={3} />
        <ellipse cx={WX} cy={WY} rx={150} ry={34} fill={rgba(C.slate, 0.3)} stroke={C.text} strokeWidth={3} />
        {Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2 + (spinning ? S.f * 0.35 : 0);
          return <circle key={i} cx={WX + Math.cos(a) * 128} cy={WY + Math.sin(a) * 26} r={4} fill={Math.sin(a) > 0 ? C.text : rgba(C.text, 0.35)} />;
        })}
        {/* the shelf */}
        <rect x={SHELF.x} y={SHELF.y} width={SHELF.w} height={14} rx={4} fill={rgba(C.gold, 0.5)} stroke={C.gold} strokeWidth={2} />
        <line x1={SHELF.x + 30} y1={SHELF.y + 14} x2={SHELF.x + 30} y2={SHELF.y + 60} stroke={C.gold} strokeWidth={3} />
        <line x1={SHELF.x + SHELF.w - 30} y1={SHELF.y + 14} x2={SHELF.x + SHELF.w - 30} y2={SHELF.y + 60} stroke={C.gold} strokeWidth={3} />
        {/* the kiln */}
        <path d={`M${KX},${KY + KH} V${KY + 90} Q${KX},${KY} ${KX + KW / 2},${KY} Q${KX + KW},${KY} ${KX + KW},${KY + 90} V${KY + KH} Z`} fill={rgba('#8a5a44', 0.35)} stroke={C.orange} strokeWidth={3} />
        <rect x={KX + KW / 2 - 20} y={KY - 60} width={40} height={64} fill={rgba('#8a5a44', 0.35)} stroke={C.orange} strokeWidth={3} />
        <rect x={KX + 60} y={KY + 130} width={KW - 120} height={KH - 150} rx={12} fill={glow > 0.01 ? rgba('#ff8a3d', 0.25 + 0.55 * glow) : '#0b0c10'} stroke={C.orange} strokeWidth={2} />
        {glow > 0.01 ? <rect x={KX + 60} y={KY + 130} width={KW - 120} height={KH - 150} rx={12} fill="none" stroke={rgba('#ffd08a', glow)} strokeWidth={8} /> : null}
      </Svg>
      <In at="rail" d={10} x={WX - 200} y={WY + 150} w={400} from="fade"><T s={28} w={800} center>Rust → Coma</T></In>
      <In at="rail" d={14} x={SHELF.x} y={SHELF.y + 70} w={SHELF.w} from="fade"><T s={26} w={700} c={C.gold} center><span style={{fontFamily: MONO}}>verif/</span></T></In>
      <In at="rail" d={18} x={KX - 60} y={KY + KH + 20} w={KW + 120} from="fade"><T s={28} w={800} center>provers</T></In>
      {/* the old piece, on the shelf from the start */}
      {p3.toKiln < 1 ? <Pot x={p3pos.x} y={p3pos.y} c={staleC === C.orange ? C.orange : C.slate} o={0.8} tag="built 10:15" tagC={staleC} /> : null}
      {piece(p1, 0, 'foo.coma', p1)}
      {piece(p2, 1, 'bar.coma')}
      {S.on('wheel', 160) ? <div style={{position: 'absolute', left: OUT.x - 20, top: OUT.y + 116, width: 140, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.green}}>proved</div> : null}
      {/* --only=coma: stop after the first stage */}
      <In at="coma" d={40} x={1240} y={790} w={600} from="fade" out="prove"><T s={26} w={700} c={C.blue} center>no provers run: the kiln stays cold</T></In>
      {/* --only=prove: fire what's on the shelf */}
      <In at="prove" x={160} y={380} from="fade"><File x={0} y={0} name="lib.rs · edited 10:42" c={C.blue} s={24} /></In>
      <In at="prove" d={50} x={660} y={800} w={700} from="up">
        <T s={28} w={800} c={C.orange} center>“your Coma files may be out of date!”</T>
      </In>
      <Rail headAt="rail" items={[
        {t: '--only=coma', c: G.run, at: 'coma', d: 10, out: 'prove'},
        {t: '--only=coma|prove', c: G.run, at: 'prove', d: 6},
        {t: '--erasure-check', c: G.run, at: 'erasure', d: 4, sub: (
          <div style={{display: 'flex', gap: 6, fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.dim}}>
            {['no', 'warn', 'error'].map(k => <span key={k} style={{padding: '1px 9px', borderRadius: 6, background: k === 'warn' ? rgba(C.amber, 0.3) : 'transparent', border: `1.5px solid ${k === 'warn' ? C.amber : C.line}`, color: k === 'warn' ? C.amber : C.dim}}>{k}</span>)}
          </div>
        )},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · what a pattern selects
type Row = {d: number; name: string; id?: string};
const TREE: Row[] = [
  {d: 0, name: 'verif/'}, {d: 1, name: 'a/'}, {d: 2, name: 'b.coma', id: 'ab'}, {d: 2, name: 'c.coma', id: 'ac'},
  {d: 1, name: 'm/'}, {d: 2, name: 'x/'}, {d: 3, name: 'f.coma', id: 'mxf'}, {d: 3, name: 'g.coma', id: 'mxg'},
  {d: 2, name: 'y/'}, {d: 3, name: 'f.coma', id: 'myf'},
  {d: 1, name: 'name/'}, {d: 2, name: 'f.coma', id: 'nf'}, {d: 2, name: 'g.coma', id: 'ng'},
];
const TX = 150, TY = 190, ROW = 50, TILE = 22;
const FB = {x: 120, y: 170, w: 420, h: 680}; // the pattern layer's box, over the whole tree
const SETS: [string, string[]][] = [['m', ['mxf', 'myf']], ['name', ['nf', 'ng']], ['path', ['ab']]];
/** One tile of the fill: a diagonal gold stripe, which pattern() repeats. */
const Stripe: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h}}>
    <svg width={TILE} height={TILE} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={TILE} height={TILE} fill={rgba(C.gold, 0.12)} />
      <path d={`M-2,${TILE + 2} L${TILE + 2},-2`} stroke={rgba(C.gold, 0.6)} strokeWidth={3} />
    </svg>
  </div>
);
export const S0202: React.FC = () => {
  const S = useS();
  const cur = SETS.filter(([k]) => S.on(k)).pop();
  const curK = cur ? cur[0] : null;
  const fillO = curK ? S.lin(curK, 12, 8) : 0;
  return (
    <>
      <Title at="tree">Choosing what to prove</Title>
      <Illus x={TX + 300} y={TY + 6} t="for example" at="tree" />
      {cur && fillO > 0.01 ? (() => {
        const rects = TREE.map((r, i) => (r.id && cur[1].includes(r.id) ? `<rect x='${TX + r.d * 46 - 12 - FB.x}' y='${TY + i * ROW - 6 - FB.y}' width='226' height='44' rx='8' fill='white'/>` : '')).join('');
        const mask = `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${FB.w}' height='${FB.h}'>${rects}</svg>`)}")`;
        return (
          <Fx x={FB.x} y={FB.y} w={FB.w} h={FB.h} style={{opacity: fillO, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: '100% 100%', maskSize: '100% 100%'}} effects={[pattern({scale: 1, cropRight: FB.w - TILE, cropBottom: FB.h - TILE})]}>
            <Stripe w={FB.w} h={FB.h} />
          </Fx>
        );
      })() : null}
      {TREE.map((r, i) => {
        const x = TX + r.d * 46, y = TY + i * ROW;
        const hit = !!(cur && r.id && cur[1].includes(r.id));
        return (
          <In key={i} at="tree" d={i * 2} x={0} y={0} from="fade">
            {hit ? <div style={{position: 'absolute', left: x - 12, top: y - 6, width: 226, height: 44, boxSizing: 'border-box', borderRadius: 8, border: `2.5px solid ${rgba(C.gold, fillO)}`}} /> : null}
            {r.id ? <File x={x} y={y} name={r.name} c={C.blue} s={24} dim={!!cur && !hit} /> : <Folder x={x} y={y} name={r.name} s={24} />}
          </In>
        );
      })}
      <In at="tree" d={20} x={900} y={240} w={900} from="fade" out="m">
        <T s={32} w={700}>No pattern: every Coma file in the selected packages.</T>
      </In>
      {SETS.map(([k], i) => {
        const txt = ['m/*/f', 'name::*', 'verif/a/b.coma'][i];
        const why = [<>f, in any module directly under m<br /><span style={{color: C.dim}}><span style={{fontFamily: MONO, color: C.gold}}>*</span> stands for one segment</span></>,
          <>everything under name</>, <>a whole path: exactly one file</>][i];
        const next = SETS[i + 1]?.[0];
        return (
          <In key={k} at={k} x={900} y={240} w={900} from="up" out={next}>
            <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.gold}}>{txt}</div>
            <T s={32} w={700} style={{marginTop: 14}}>{why}</T>
          </In>
        );
      })}
      <In at="name" d={30} x={900} y={520} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '14px 24px', borderRadius: 14, border: `2px solid ${C.line}`, background: C.panel, color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.gold}}>::</span>
          <T s={30} w={700}>means the same as</T>
          <span style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.gold}}>/</span>
        </div>
      </In>
      <Rail items={[R.only, R.erasure,
        {t: 'm/*/f', c: G.sel, at: 'm', d: 2, out: 'name'},
        {t: 'name::*', c: G.sel, at: 'name', d: 2, out: 'path'},
        {t: 'verif/a/b.coma', c: G.sel, at: 'path', d: 2},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- 6-2 · three trays
type Opt = {f: string; what: string; px: number; py: number};
const TRAYS: {k: string; name: string; c: string; opts: Opt[]}[] = [
  {k: 'see', name: 'see it', c: C.teal, opts: [
    {f: '-i', what: 'Why3 IDE when a goal fails', px: 230, py: 240},
    {f: '--ide-always', what: 'IDE on one file, always', px: 900, py: 330},
    {f: '--why3session', what: 'write the IDE’s session files', px: 1460, py: 230},
  ]},
  {k: 'recheck', name: 'check again', c: C.teal, opts: [
    {f: '--replay', what: 'check existing proofs only', px: 560, py: 330},
    {f: '--no-cache', what: 'ignore cached results', px: 1240, py: 360},
  ]},
  {k: 'tune', name: 'tune the run', c: C.teal, opts: [
    {f: '-j N', what: 'provers at once', px: 640, py: 230},
    {f: '--why3find-arg ARG', what: 'pass an argument through', px: 160, py: 370},
    {f: '--dry-run-why3find', what: 'print the command, don’t run it', px: 1080, py: 220},
  ]},
];
const TRX = [110, 690, 1270], TRY = 520, TRW = 540, TRH = 360;
export const S0203: React.FC = () => {
  const S = useS();
  return (
    <>
      <Title at="trays">The other options</Title>
      {TRAYS.map((tr, ti) => (
        <In key={tr.k} at="trays" d={ti * 6} x={TRX[ti]} y={TRY} w={TRW} h={TRH} from="up">
          <div style={{position: 'relative', width: TRW, height: TRH, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(tr.c, S.on(tr.k) ? 0.9 : 0.45)}`, borderTop: 'none', background: `linear-gradient(180deg, transparent, ${rgba(tr.c, 0.1)})`, color: C.text}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: S.on(tr.k) ? tr.c : C.dim}}>{tr.name}</div>
          </div>
        </In>
      ))}
      {TRAYS.flatMap((tr, ti) => tr.opts.map((o, oi) => {
        const drop = S.on(tr.k) ? S.ease(tr.k, 24, oi * 6) : 0;
        const tx = TRX[ti] + 26, ty = TRY + 22 + oi * 92;
        const x = mix(o.px, tx, drop), y = mix(o.py, ty, drop);
        return (
          <In key={o.f} at="trays" d={4 + ti * 3 + oi * 2} x={x} y={y} from="pop">
            <div style={{fontFamily: MONO, fontSize: 25, fontWeight: 700, color: drop > 0.5 ? tr.c : C.text, padding: '4px 12px', borderRadius: 8, background: rgba(drop > 0.5 ? tr.c : C.slate, 0.14), border: `2px solid ${rgba(drop > 0.5 ? tr.c : C.slate, 0.7)}`, whiteSpace: 'nowrap', display: 'inline-block'}}>{o.f}</div>
            {drop > 0.6 ? <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim, marginTop: 4, whiteSpace: 'nowrap', opacity: S.lin(tr.k, 10, 20 + oi * 6)}}>{o.what}</div> : null}
          </In>
        );
      }))}
      <Rail items={[R.only, R.erasure, R.pattern,
        {...R.i, at: 'see', d: 34}, {...R.replay, at: 'recheck', d: 30}, {...R.j, at: 'tune', d: 34}]} />
    </>
  );
};
