// Deriving: the lathe turns a type's profile into its derived instance; a long hand-written diff under flannel.
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {Lathe, Piece, PROFILES, notchAt} from '../lathe';
import {V3} from '../gallery';
import {Tx, lerp, cl01, smooth, mix, mono} from '../world';
import {SPIDER, DERIVE_TWO, EVAL_EQ3, EVAL_EQ4, TRUE_FALSE, DERIVE_TOSTRING, TOSTRING_ERR} from '../code';

const LX = {x: 892, y: 196, w: 948, h: 800};
const SLOT = (i: number): V3 => [-2.0 + i * 1.45, -0.13, -2.1];
const RACK_S = 0.42;
/** a piece on the lathe from frame a (profile, then turn), moved to rack slot `slot` at frame m */
const pieceAt = (S: ReturnType<typeof useS>, key: string, notches: Piece['notches'], a: number, m: number, slot: number): Piece => {
  const prof = interpolate(S.f, [a, a + 12], [0, 1], CL);
  const sweep = smooth(interpolate(S.f, [a + 12, a + 46], [0, 1], CL));
  const mv = smooth(interpolate(S.f, [m, m + 22], [0, 1], CL));
  const lift = Math.sin(Math.PI * mv) * 1.1;
  const to = SLOT(slot);
  return {key, notches, sweep, profile: prof * (1 - sweep) * 0.9 + prof * 0.1 * (1 - mv), pos: [lerp(0, to[0], mv), lerp(0, to[1], mv) + lift, lerp(0, to[2], mv)], upright: mv, scale: lerp(1, RACK_S, mv)};
};

// ------------------------------------------------------------------ S0201 Instances by deriving
export const S0201: React.FC = () => {
  const S = useS();
  const two = S.at('two');
  const spider = pieceAt(S, 'spider', PROFILES.Spider, S.at('derive'), two, 0);
  const pos = pieceAt(S, 'pos', PROFILES.Pos, two + 16, two + 64, 1);
  const nel = pieceAt(S, 'nel', PROFILES.NonEmptyList, two + 70, two + 118, 2);
  const pieces: Piece[] = [spider];
  if (S.f >= two + 16) pieces.push(pos);
  if (S.f >= two + 70) pieces.push(nel);
  // on "you write Ord yourself": the spider's solid is set aside, and a carved piece takes its slot
  const ord = S.on('ord') ? smooth(S.lin('ord', 26)) : 0;
  const drop = S.on('ord', 14) ? smooth(S.lin('ord', 24, 14)) : 0;
  if (ord > 0) {
    const a = SLOT(3);
    spider.pos = [lerp(SLOT(0)[0], a[0], ord), SLOT(0)[1] + Math.sin(Math.PI * ord) * 1.2, a[2]];
    spider.o = 1 - 0.6 * ord;
  }
  if (drop > 0) pieces.push({key: 'carved', notches: PROFILES.Spider, sweep: 1, profile: 0, pos: [SLOT(0)[0], SLOT(0)[1] + (1 - drop) * 2.6, SLOT(0)[2]], upright: 1, scale: RACK_S, carved: true});
  const onLathe = (p: Piece, from: number, to: number) => S.f >= from && S.f < to;
  const labels: any[] = [];
  const nl = (p: Piece, from: number, to: number) => {
    if (!onLathe(p, from, to)) return;
    const o = interpolate(S.f, [from + 4, from + 14, to - 8, to], [0, 1, 1, 0], CL);
    p.notches.forEach((n, i) => labels.push({t: n.name, at: notchAt(p, i), dy: 26, c: C.teal, mono: true, o, s: 26}));
  };
  nl(spider, S.at('derive'), two);
  nl(pos, two + 16, two + 64);
  nl(nel, two + 70, two + 118);
  const typeLab = (t: string, slot: number, from: number) => labels.push({t, at: [SLOT(slot)[0], -1.02, -1.55] as V3, c: C.teal, mono: true, s: 22, o: interpolate(S.f, [from, from + 10], [0, 1], CL)});
  typeLab('Spider', 0, two + 20);
  typeLab('Pos', 1, two + 84);
  typeLab('NonEmptyList', 2, two + 138);
  if (S.on('five')) ['Inhabited', 'BEq', 'Repr', 'Hashable', 'Ord'].forEach((t, i) => labels.push({t, at: [-2.0 + i * 1.15, -1.3, 0.8] as V3, c: C.violet, s: 24, o: S.ease('five', 10, i * 5)}));
  if (drop > 0.6) labels.push({t: 'Ord, by hand', at: [SLOT(0)[0], 0.85, -2.1] as V3, c: C.orange, s: 22, o: S.ease('ord', 10, 30)});
  if (ord > 0.6) labels.push({t: 'derived Ord', at: [SLOT(3)[0], 0.85, -2.1] as V3, c: C.dim, s: 22, o: S.ease('ord', 10, 18)});
  const bed = S.sp('tedious');
  const g1 = leanGeom(80, 236, 28);
  return (<>
    <H at="tedious" color={C.violet}>Instances by deriving</H>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, bed * 1.4)}}>
      <Lathe {...LX} pieces={pieces} labels={labels} />
    </div>
    <Illus x={LX.x + LX.w - 170} y={LX.y + 8} t="illustration" o={bed} />
    <LeanCard x={80} y={236} w={800} s={28} lines={SPIDER.split('\n')} at="clause" hl={[{at: 'clause', a: 4, b: 4, c: C.violet, until: 'inst'}]} marks={[{at: 'repr', line: 4, a: 25, b: 29, c: C.gold}]} />
    <Lab x={80} y={478} s={24} c={C.dim} o={S.ease('clause', 12, 10)}>a new type: deriving at the end</Lab>
    <LeanCard x={80} y={530} w={800} s={26} lines={DERIVE_TWO.split('\n')} at="inst" />
    <Lab x={80} y={650} s={24} c={C.dim} o={S.ease('inst', 12, 10)}>a type that already exists: deriving instance</Lab>
    <LeanCard x={80} y={710} w={430} s={26} lines={[EVAL_EQ3, EVAL_EQ4]} at="two" d={20} />
    <Info x={530} y={710} w={350} s={26} at="two" d={30} lines={TRUE_FALSE.split('\n').map(t => ({t, c: C.gold}))} />
    <Illus x={80} y={830} t="for example" o={S.ease('clause', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0202 Kept up to date
const DIFF_LINES = 40;
export const S0202: React.FC = () => {
  const S = useS();
  // the spider's profile gains a third notch, and the solid regrows in one sweep
  const grow = S.on('change') ? 1 : 0;
  const notchIn = S.ease('keep', 14, 30);
  const re = S.on('change') ? smooth(S.lin('change', 36, 6)) : 0;
  const pieces: Piece[] = [{key: grow ? 'spider3' : 'spider', notches: grow ? PROFILES.Spider3 : PROFILES.Spider, sweep: grow ? re : 1, profile: grow ? 1 - re * 0.9 : 0.25 * notchIn, pos: [0, 0, 0], upright: 0, scale: 0.92}];
  if (grow && re < 1) pieces.push({key: 'old', notches: PROFILES.Spider, sweep: 1, profile: 0, pos: [0, 0, 0], upright: 0, scale: 0.92, o: 1 - re});
  const p0 = pieces[0];
  const labels = p0.notches.map((n, i) => ({t: n.name, at: notchAt(p0, i), dy: i % 2 ? 64 : 26, c: n.name === 'venomous' ? C.green : C.teal, mono: true, s: 24, o: n.name === 'venomous' ? S.ease('change', 10) : 1}));
  // the two diffs
  const lines = S.on('lines') ? S.lin('lines', 70) : 0;
  const scroll = lines * (DIFF_LINES * 28 + 16 - 476);
  const ask = S.on('ask');
  const marker = S.on('table') ? interpolate(S.f, [S.at('table', 6), S.at('table', 50)], [0, 5], CL) : -1;
  const GEN = ['BEq', 'Hashable', 'Repr', 'Ord', 'Inhabited'];
  const away = S.ease('ask', 14);
  const CH = {x: 90, y: 850, w: 250, gap: 16};
  return (<>
    <H at="keep" color={C.violet}>Kept up to date</H>
    {away < 1 ? <div style={{opacity: 1 - away}}>
      <Lathe x={90} y={190} w={820} h={440} pieces={pieces} labels={labels} cam={[0.1, 1.5, 5.4]} look={[0, -0.25, 0]} fov={36} />
      <Lab x={110} y={600} s={24} c={C.dim}>structure Spider, derived</Lab>
    </div> : null}
    {/* the derived version's diff: one line */}
    {S.on('lines') ? <div style={{position: 'absolute', left: 90, top: 660, width: 820, opacity: S.ease('lines', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>with deriving: the diff, 1 line</div>
      <div style={{fontFamily: mono, fontSize: 24, whiteSpace: 'pre', color: C.green, background: rgba(C.green, 0.1), borderLeft: `4px solid ${C.green}`, padding: '6px 12px', borderRadius: 6}}>+   venomous : Bool</div>
    </div> : null}
    {/* the hand-written version's diff: forty near-identical green lines, woven together by flannel */}
    {S.on('lines') ? <div style={{position: 'absolute', left: 980, top: 236, width: 840, opacity: S.ease('lines', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 8}}>written by hand: the diff, {DIFF_LINES} lines</div>
      <div style={{position: 'relative', width: 840, height: 476}}>
        <Fx w={840} h={476} effects={[flannel({amount: 0.3 * S.ease('lines', 30, 10), size: 84, softness: 0.3, baseColor: '#1f4a35', stripeColor: '#0f2219'})]}>
          <div style={{position: 'absolute', inset: 0, background: '#111318', borderRadius: 12, overflow: 'hidden', border: `2px solid ${C.line}`}}>
            <div style={{transform: `translateY(${-scroll}px)`, padding: '8px 0'}}>
              {Array.from({length: DIFF_LINES}, (_, i) => {
                const k = i % 4;
                const t = ['+   | Spider.mk n l v, Spider.mk n2 l2 v2 =>', '+     n == n2 && l == l2 && v == v2', '+   mixHash (hash n) (mixHash (hash l)', '+     (hash v))'][k];
                return <div key={i} style={{fontFamily: mono, fontSize: 22, lineHeight: '28px', whiteSpace: 'pre', color: C.green, background: rgba(C.green, 0.08), paddingLeft: 12}}>{t}</div>;
              })}
            </div>
          </div>
        </Fx>
      </div>
      <div style={{marginTop: 8, display: 'flex', justifyContent: 'flex-end'}}><span style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>sketch</span></div>
    </div> : null}
    {/* deriving ToString: no handler */}
    <LeanCard x={90} y={236} w={820} s={26} lines={[DERIVE_TOSTRING]} at="ask" d={6} marks={[{at: 'msg', line: 1, a: 18, b: 26, wave: true}]} />
    <Nope x={90} y={340} w={820} s={26} at="msg" msg={TOSTRING_ERR.replace(' implemented', '\nimplemented').split('\n')} />
    {/* the table of code generators, and no ToString in it */}
    {S.on('table') ? <>
      <Lab x={CH.x} y={CH.y - 50} s={24} c={C.dim} o={S.ease('table', 10)}>code generators for deriving</Lab>
      <Illus x={CH.x + 1580} y={CH.y - 48} t="illustration" o={S.ease('table', 10)} />
      {[...GEN, 'ToString'].map((t, i) => {
        const miss = i === GEN.length;
        const x = CH.x + i * (CH.w + CH.gap);
        const reached = marker >= i;
        const o = miss ? interpolate(marker, [GEN.length - 0.3, GEN.length], [0, 1], CL) : S.ease('table', 10, i * 2);
        return <div key={t} style={{position: 'absolute', left: x, top: CH.y, width: CH.w, height: 64, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: o,
          background: miss ? rgba(C.red, 0.1) : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: miss ? `2.5px dashed ${C.red}` : `2px solid ${reached ? C.violet : C.line}`}}>
          <span style={{fontFamily: mono, fontSize: 26, fontWeight: 700, color: miss ? C.red : C.violet}}>{t}</span>
          {miss ? <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.red}}>none</span> : null}
        </div>;
      })}
      {marker >= 0 ? <svg style={{position: 'absolute', left: CH.x + CH.w / 2 - 12 + Math.min(marker, GEN.length) * (CH.w + CH.gap), top: CH.y - 30, overflow: 'visible'}} width={24} height={20}><polygon points="0,0 24,0 12,18" fill={C.gold} /></svg> : null}
    </> : null}
  </>);
};
