// "Cold open" and "What a pattern is".
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, FONT, H, useS, rgba} from '../kit';
import {RustCard} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Template, Tile, tplGeom, sockAt, seat, Part} from '../template';
import {lerp, cl01, smooth, path, mono, Ball, Glove, Bench} from '../world';
import {EX_PATTERNS, LET_X5, FOR_LINE, FN_FOO, ARM_SOME} from '../code';
import {paintRust} from '../rustkit';
import {R} from '../palette';

// ------------------------------------------------------------------ S0001 Four lines you've already written
/** The four lines, each split into what comes before its pattern, the pattern, and what comes after. */
export const FOUR: {pre: string; pat: string; post: string; kw: string; cue: string}[] = [
  {pre: 'let ', pat: 'x', post: ' = 5;', kw: 'let', cue: 'let'},
  {pre: 'for ', pat: '(index, value)', post: ' in v.iter().enumerate() {', kw: 'for', cue: 'for'},
  {pre: 'fn foo(', pat: 'x', post: ': i32) {', kw: 'fn', cue: 'fn'},
  {pre: '', pat: 'Some(i)', post: ' => Some(i + 1),', kw: '=>', cue: 'arm'},
];
void [LET_X5, FOR_LINE, FN_FOO, ARM_SOME]; // the four lines, as compiled (code.ts)
export const FourLines: React.FC<{x: number; y: number; s: number; typeAt?: string; dimP: number; lift: number; box: number; pulse?: number; fill?: (number | null)[]; fillC?: string[]; o?: number; kwHi?: (i: number) => number; card?: boolean}> =
  ({x, y, s, typeAt, dimP, lift, box, pulse = 0, fill = [], fillC = [], o = 1, kwHi, card = true}) => {
  const S = useS();
  const lh = s * 1.95, cwid = s * 0.6;
  const total = FOUR.reduce((a, l) => a + (l.pre + l.pat + l.post).length, 0);
  const shown = typeAt === undefined ? Infinity : Math.floor(S.lin(typeAt, 120) * total);
  let used = 0;
  const W = 46 * cwid + 80, Hh = 4 * lh + 50;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: Hh, opacity: o}}>
      {card ? <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} /> : null}
      {FOUR.map((l, i) => {
        const full = l.pre + l.pat + l.post;
        const n = Math.max(0, Math.min(full.length, shown - used)); used += full.length;
        if (n <= 0) return null;
        const pre = l.pre.slice(0, n), pat = l.pat.slice(0, Math.max(0, n - l.pre.length)), post = l.post.slice(0, Math.max(0, n - l.pre.length - l.pat.length));
        const top = 25 + i * lh;
        const kx = l.kw === '=>' ? (l.pre + l.pat).length + 1 : l.pre.indexOf(l.kw);
        const k = kwHi ? kwHi(i) : 0;
        const px = 40 + l.pre.length * cwid, pw = l.pat.length * cwid;
        const f = fill[i] ?? 0, fc = fillC[i] ?? C.text;
        return (
          <React.Fragment key={i}>
            {k > 0 ? <div style={{position: 'absolute', left: 40 + kx * cwid - 8, top: top + 6, width: l.kw.length * cwid + 16, height: lh - 12, borderRadius: 10, background: rgba(C.violet, 0.3 * k), boxShadow: `0 0 ${24 * k}px ${rgba(C.violet, 0.6 * k)}`}} /> : null}
            <div style={{position: 'absolute', left: 40, top, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', opacity: 1 - 0.78 * dimP}}>
              {paintRust(pre)}<span style={{visibility: 'hidden'}}>{pat}</span>{paintRust(post)}
            </div>
            {pat ? <div style={{position: 'absolute', left: px - 5, top: top + 8 - lift, width: pw + 10, height: lh - 16, borderRadius: 10,
              border: box > 0 ? `3px solid ${rgba(f > 0 ? fc : C.text, box * (0.85 + 0.15 * pulse))}` : undefined,
              background: f > 0 ? rgba(fc === C.text ? '#ffffff' : fc, 0.92 * f) : rgba('#ffffff', 0.04 * box),
              boxShadow: box > 0 ? `0 ${6 * box}px ${14 * box}px rgba(0,0,0,0.45)${pulse > 0 ? `, 0 0 ${30 * pulse}px ${rgba(C.text, 0.55 * pulse)}` : ''}` : undefined}} /> : null}
            <div style={{position: 'absolute', left: px, top: top - lift, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', fontWeight: 700}}>
              {f > 0.5 ? <span style={{color: fc === C.text ? '#16181d' : '#f3efe6'}}>{pat}</span> : paintRust(pat)}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
export const S0001: React.FC = () => {
  const S = useS();
  const cues = ['let', 'for', 'fn', 'arm'];
  const kwHi = (i: number) => S.on(cues[i]) ? S.ease(cues[i], 8) * (1 - S.lin(cues[i], 24, 40)) : 0;
  const dimP = S.ease('same', 18), lift = 10 * S.ease('same', 18, 10), box = S.ease('same', 16, 12);
  const pulse = S.on('stop') ? Math.sin(Math.PI * cl01((S.f - S.at('stop')) / 22)) : 0;
  const see = 0.2 * S.ease('see', 14);   // "once you can see the patterns": the four outlines turn gold
  const labels = ['a let', 'a for loop', 'a parameter', 'a match arm'];
  return (<>
    <FourLines x={200} y={300} s={44} typeAt="lines" dimP={dimP} lift={lift} box={box} pulse={pulse} kwHi={kwHi} fill={[0, 1, 2, 3].map(() => see)} fillC={[C.gold, C.gold, C.gold, C.gold]} />
    {labels.map((l, i) => S.on(cues[i]) ? <Lab key={l} x={1530} y={300 + 25 + i * 44 * 1.95 + 24} s={30} c={C.dim} o={S.ease(cues[i], 10) * (1 - 0.6 * dimP)}>{l}</Lab> : null)}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  // the ball turns on the bench until its maker's stamp faces us
  const th = lerp(-78, 0, smooth(S.lin(0, 34))) + 3 * Math.sin(S.f / 40) * (1 - S.lin('title', 30));
  const gl = S.ease('title', 30, 22);        // the glove comes up under the ball
  const close = S.ease('sub', 26, -18);       // and closes round it
  const by = 460 - 20 * gl;
  return (<>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(1000px 640px at 50% 44%, rgba(255,214,150,0.12), transparent 70%)`}} />
    <Bench o={1 - gl} y={712 + 140 * gl} />
    <Glove cx={960} cy={by} R={250} up={gl} close={close} />
    <Ball cx={960} cy={by} R={250} theta={th} stamp={['Every Let', 'Is a Pattern']} shadow={1 - gl} />
    <Glove cx={960} cy={by} R={250} up={gl} close={close} front />
    <Lab x={0} w={1920} center y={930} s={46} wt={600} c="#f3dfc0" o={S.ease('sub', 22)}>where patterns go, and which ones may fail</Lab>
  </>);
};

// ------------------------------------------------------------------ S0101 A shape with names in it
const P1: Part[] = ['(', {name: 'a'}, ', ', {lit: '3'}, ')'];
const KINDS = ['literals', 'destructured tuples, structs, enums, arrays', 'variables', 'wildcards'];
export const S0101: React.FC = () => {
  const S = useS();
  const g = tplGeom(P1), s = 1.4, PX = 1130, PY = 430;
  const bev = S.ease('shape', 36, 8);
  const [ax, ay] = sockAt(g, PX, PY, s, 0), [bx, by] = sockAt(g, PX, PY, s, 1);
  // the pair (7, 3) comes down: 3 into the engraved 3, 7 into the open socket a
  const f0 = S.at('compares', 6);
  const t3 = seat(S.f, f0 + 8, [bx, 230], [bx, by], 18, s), t7 = seat(S.f, f0 + 12, [ax, 230], [ax, ay], 18, s);
  const hover = S.f < f0 + 8 ? lerp(-60, 0, smooth((S.f - f0) / 8)) : 0;
  const litA = S.ease('bound', 12);
  // if not: the plate is cleared, and (7, 4) comes down and rests on top without seating, tilts, slides off
  const n0 = S.at('ifnot');
  const clear = S.ease('ifnot', 14);
  const down = smooth((S.f - n0 - 4) / 14);
  const restY = by - 34 * s;            // resting on the plate's face, not in the socket
  const tilt = smooth((S.f - n0 - 18) / 8), slide = Math.pow(cl01((S.f - n0 - 24) / 16), 1.6);
  const pairX = (x: number) => x + slide * 420, pairY = (y: number) => lerp(230, y, down) + slide * 150;
  const showPair2 = S.on('ifnot', 4);
  return (<>
    <H at="shape">A shape with names in it</H>
    {KINDS.map((k, i) => {
      const cue = ['exact', 'apart', 'vars', 'wild'][i];
      if (!S.on(cue)) return null;
      const p = S.sp(cue);
      return <div key={k} style={{position: 'absolute', left: 110, top: 262 + i * 62, display: 'flex', alignItems: 'center', gap: 18, opacity: cl01(p * 1.6), transform: `translateX(${(1 - p) * -30}px)`}}>
        <div style={{width: 16, height: 16, borderRadius: 4, background: C.gold, transform: 'rotate(45deg)'}} />
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text}}>{k}</div>
      </div>;
    })}
    <RustCard code={EX_PATTERNS.join('\n')} x={110} y={560} s={34} w={520} at="x" lineAt={[undefined, 'pair', 'some']} />
    {S.on('x') ? <Illus x={110} y={830} t="for example" o={S.lin('x', 10)} /> : null}
    {/* the plate: floor, then the plate itself on its own layer so bevelAlpha can raise its edges and rims */}
    <div style={{position: 'absolute', inset: 0, opacity: S.ease(0, 14)}}>
      <Template parts={P1} x={PX} y={PY} s={s} layer="floor" />
      <Fx x={PX - 40} y={PY - 40} w={g.w * s + 80} h={g.h * s + 80} effects={[bevelAlpha({edgeThickness: 2 + 20 * bev, lightAngle: -60, lightIntensity: 0.15 + 0.7 * bev})]}>
        <Template parts={P1} x={40} y={40} s={s} layer="plate" shade={0} />
      </Fx>
      <Template parts={P1} x={PX} y={PY} s={s} layer="marks" lit={{0: litA * (1 - clear)}} />
    </div>
    {/* (7, 3) */}
    {S.on('compares') && clear < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - clear, transform: `translateY(${-clear * 120}px)`}}>
      {S.f < f0 + 8 ? <div style={{position: 'absolute', left: ax - 20, top: 230 + hover - 6, width: bx - ax + 40, height: 12, borderRadius: 6, background: rgba(C.gold, 0.5)}} /> : null}
      <Tile x={t3.x} y={t3.y + (S.f < f0 + 8 ? hover : 0)} v="3" s={s} lift={t3.lift} sx={t3.sx} sy={t3.sy} />
      <Tile x={t7.x} y={t7.y + (S.f < f0 + 8 ? hover : 0)} v="7" s={s} lift={t7.lift} sx={t7.sx} sy={t7.sy} />
    </div> : null}
    {S.on('bound') ? <Lab x={PX + g.w * s + 40} y={PY + 70} s={46} mono c={C.gold} o={litA * (1 - clear)}>a = 7</Lab> : null}
    {/* (7, 4): the 4 meets the engraved 3 and won't go in */}
    {showPair2 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - cl01((S.f - n0 - 34) / 10), transform: `rotate(${tilt * 9}deg)`, transformOrigin: `${pairX(bx)}px ${pairY(restY) + 40}px`}}>
      <div style={{position: 'absolute', left: pairX(ax) - 20, top: pairY(restY) - 6, width: bx - ax + 40, height: 12, borderRadius: 6, background: rgba(C.gold, 0.5)}} />
      <Tile x={pairX(ax)} y={pairY(restY)} v="7" s={s} lift={0.7} />
      <Tile x={pairX(bx)} y={pairY(restY)} v="4" s={s} lift={0.7} />
    </div> : null}
    {S.on('ifnot', 16) ? <Lab x={bx - 120} y={PY + g.h * s + 92} w={240} center s={30} c={C.red} o={S.lin('ifnot', 10, 16) * (1 - S.lin('ifnot', 10, 38))}>doesn't fit</Lab> : null}
  </>);
};
