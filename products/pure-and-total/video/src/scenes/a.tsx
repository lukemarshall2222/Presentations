// Chapter 0, cold open: slides 1-1 (sealed into a name) and 1-2 (title).
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Src, geo, ly, paint, Tag, mix, clamp01} from '../pat';

// three contracts that repeat one formula (for example)
const FORM = (v: string) => `forall<i: Int> 0 <= i && i < ${v}.len() ==> ${v}[i]@ == 1`;
export const CONTRACTS = [
  {title: 'count.rs · for example', head: '#[requires(', v: 'v@', tail: ')]', sig: 'fn count(v: &Vec<i32>) -> usize'},
  {title: 'ones.rs · for example', head: '#[ensures(', v: 'result@', tail: ')]', sig: 'fn ones(n: usize) -> Vec<i32>'},
  {title: 'fill.rs · for example', head: '#[invariant(', v: 'out@', tail: ')]', sig: 'while out.len() < n { out.push(1); }'},
];
const PX = 80, PW = 960, PS = 20, PY = [220, 370, 520];
const PACK = {x: 1310, y: 250, w: 420, h: 96};

/** The three contract panels; short[i] swaps contract i's long formula for the named call. */
export const Contracts: React.FC<{short?: boolean[]; at?: any; dim?: number; amber?: number}> = ({short = [false, false, false], at = 0, dim = 0, amber = 0}) => {
  const S = useS();
  const g = geo(PS, true);
  return (
    <>
      {CONTRACTS.map((c, i) => {
        const line = short[i] ? `${c.head}all_ones(${c.v})${c.tail}` : `${c.head}${FORM(c.v)}${c.tail}`;
        return (
          <React.Fragment key={i}>
            <Src x={PX} y={PY[i]} w={PW} s={PS} title={c.title} at={at} d={i * 6} dimAll={dim} lines={[{t: line, spec: true}, {t: c.sig}]} />
            {!short[i] && amber > 0 && S.on(at, i * 6) ? (
              <div style={{position: 'absolute', left: PX + g.padL + c.head.length * g.cw - 4, top: PY[i] + ly(PS, 0), width: FORM(c.v).length * g.cw + 8, height: g.lh, borderRadius: 6, background: rgba(C.amber, 0.22 * amber), border: `2px solid ${rgba(C.amber, 0.8 * amber)}`, opacity: 1 - dim}} />
            ) : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- 1-1 · sealed into a name
export const S0001: React.FC = () => {
  const S = useS();
  const g = geo(PS, true);
  // the three formulas slide together (0..1), then the packet is sealed (wrap 0..1)
  const gather = S.ease('seal', 30);
  const wrap = S.lin('seal', 26, 30);
  // the packet flies to each contract in turn; arrival k at frames fly + 16k + 14
  const arr = [0, 1, 2].map(k => S.ease('fly', 14, k * 16));
  const short = arr.map(a => a >= 1);
  const allArrived = short.every(Boolean);
  const cx = PACK.x + PACK.w / 2, cy = PACK.y + PACK.h / 2;
  return (
    <>
      <Contracts short={short} at="three" amber={S.lin('three', 14, 20)} />
      {/* the three formula slugs travel to the packet */}
      {S.on('seal') && wrap < 0.35 ? CONTRACTS.map((c, i) => {
        const x0 = PX + g.padL + c.head.length * g.cw, y0 = PY[i] + ly(PS, 0);
        const sx = mix(x0, cx - 210, gather), sy = mix(y0, cy - g.lh / 2, gather);
        const sc = mix(1, 0.62, gather);
        return (
          <div key={i} style={{position: 'absolute', left: sx, top: sy, transform: `scale(${sc})`, transformOrigin: '0 50%', fontFamily: MONO, fontSize: PS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: C.text, background: rgba(C.amber, 0.2), border: `2px solid ${C.amber}`, borderRadius: 6, padding: '0 6px', opacity: 1 - clamp01((wrap - 0.1) / 0.25)}}>{paint(FORM(c.v), i)}</div>
        );
      }) : null}
      {/* the sealed packet, labelled with the new name */}
      {S.on('seal', 30) && !allArrived ? (
        <Fx x={PACK.x - 20} y={PACK.y - 20} w={PACK.w + 40} h={PACK.h + 40} effects={wrap > 0.01 ? [shrinkwrap({amount: 0.85 * wrap, displacement: 4, highlightIntensity: 0.8, wrinkleDensity: 0.55, edgeTension: 0.6, seed: 7})] : []}
          style={{opacity: S.lin('seal', 10, 30) * (1 - clamp01(arr[2] * 1.2 - 0.2))}}>
          <div style={{position: 'absolute', left: 20, top: 20, width: PACK.w, height: PACK.h, borderRadius: 18, background: `linear-gradient(180deg, ${rgba(C.amber, 0.35)}, ${rgba(C.amber, 0.18)})`, border: `3px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>{paint('all_ones(s)', 'p')}</div>
        </Fx>
      ) : null}
      {/* copies fly to each contract's line */}
      {[0, 1, 2].map(k => {
        const a = arr[k];
        if (a <= 0 || a >= 1) return null;
        const c = CONTRACTS[k];
        const tx = PX + g.padL + c.head.length * g.cw, ty = PY[k] + ly(PS, 0);
        return (
          <div key={k} style={{position: 'absolute', left: mix(PACK.x + 40, tx, a), top: mix(PACK.y + 30, ty, a), transform: `scale(${mix(1, 0.55, a)})`, transformOrigin: '0 0', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text, background: rgba(C.amber, 0.3), border: `2px solid ${C.amber}`, borderRadius: 10, padding: '2px 12px', whiteSpace: 'nowrap'}}>{paint(`all_ones(${c.v})`, 'f' + k)}</div>
        );
      })}
      {/* the logic function itself, on its lilac card */}
      <Src x={1090} y={600} w={790} s={PS} wash title="all_ones" at="card" lines={[
        {t: '#[logic]'}, {t: 'fn all_ones(s: Seq<i32>) -> bool {'}, {t: '    pearlite! {'},
        {t: '        forall<i: Int> i >= 0 && i < s.len() ==> s[i]@ == 1'}, {t: '    }'}, {t: '}'},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
const STOPS = ['what they are', 'when recursion ends', 'who sees the body', 'lemmas and laws'];
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <Contracts short={[true, true, true]} at={0} dim={0.8} />
      <In at="title" x={160} y={330} w={1600} from="up">
        <div style={{padding: '34px 46px', borderRadius: 26, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.violet, 0.8)}`, width: 'fit-content'}}>
          <T s={110} w={800} lh={1.02}>Pure and Total</T>
          <T s={38} w={600} c={C.dim} style={{marginTop: 14}}>Logic functions in Creusot</T>
        </div>
      </In>
      {STOPS.map((t, i) => (
        <React.Fragment key={i}>
          <Tag label="" x={170 + i * 400} y={690} at="stops" d={i * 7} />
          <In at="stops" d={i * 7 + 4} x={170 + i * 400} y={750} w={360} from="up"><T s={30} w={700}>{t}</T></In>
        </React.Fragment>
      ))}
    </>
  );
};
