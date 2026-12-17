// Scenes for section 1: Problem 1, dropping parentheses
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Tm, QCard, Strip, RuleMini, Ans, Plain, Note, ULine, txt, cw, gx, chars, useP, useFade, mo, lerp} from '../motifs';

type K = string | number;
const TA = '(λx. (((xz)y)(xx)))';
const TB = '((λx. (λy. (λz. (z((xy)z)))))(λu. u))';
const pairsOf = (t: string) => {
  const st: number[] = [], pr: [number, number][] = [];
  chars(t).forEach((c, i) => { if (c === '(') st.push(i); if (c === ')') pr.push([st.pop()!, i]); });
  return pr.sort((a, b) => a[0] - b[0]);
};

// ---------------------------------------------------------------- F03 Q: drop the parentheses
/** Parentheses drawn as thin curved matchsticks: pale wood, amber head. warm 0..1 lights a pair. */
const Matches: React.FC<{x: number; y: number; s: number; t: string; warm: (i: number) => number}> = ({x, y, s, t, warm}) => {
  const c0 = cw(s);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {chars(t).map((c, i) => {
        if (c !== '(' && c !== ')') return null;
        const cx = x + (i + 0.5) * c0, top = y + s * 0.16, bot = y + s * 1.14;
        const dir = c === '(' ? -1 : 1;
        const w = warm(i);
        const wood = w > 0 ? `rgb(${lerp(0xd9, 0xff, w)},${lerp(0xc2, 0xc8, w)},${lerp(0x9a, 0x70, w)})` : '#d9c29a';
        return (
          <g key={i}>
            {w > 0 ? <ellipse cx={cx} cy={(top + bot) / 2} rx={c0 * 0.5} ry={s * 0.6} fill={rgba(C.amber, 0.16 * w)} /> : null}
            <path d={`M${cx - dir * c0 * 0.12} ${bot} Q${cx + dir * c0 * 0.42} ${(top + bot) / 2} ${cx - dir * c0 * 0.12} ${top + 6}`} fill="none" stroke={wood} strokeWidth={5} strokeLinecap="round" />
            <circle cx={cx - dir * c0 * 0.12} cy={top + 4} r={6.5} fill={w > 0 ? '#ffd27a' : C.amber} stroke="#b3772a" strokeWidth={1.5} />
          </g>
        );
      })}
    </svg>
  );
};

export const F03: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const s = 46;
  const ax = 120, ay = 190, bx = 120, by = 330;
  const pa = pairsOf(TA), pb = pairsOf(TB);
  const ka = (k: number) => S.on('3.04s', k * 5);
  const kb = (k: number) => S.on('3.04s', 25 + k * 4);
  const warmA = (i: number) => { const k = pa.findIndex(p => p[0] === i || p[1] === i); return k >= 0 && ka(k) ? S.lin('3.04s', 4, k * 5) : 0; };
  const warmB = (i: number) => { const k = pb.findIndex(p => p[0] === i || p[1] === i); return k >= 0 && kb(k) ? S.lin('3.04s', 4, 25 + k * 4) : 0; };
  const na = pa.filter((_, k) => ka(k)).length, nb = pb.filter((_, k) => kb(k)).length;
  const terms = fade('1.52s');
  const mergeU = P('7.92s', 14);
  return (
    <>
      <QCard k={1} h={600}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>Remove as many parentheses as the conventions allow, and merge the lambdas.</div>
        <div style={{opacity: terms}}>
          <div style={{position: 'absolute', left: 40, top: ay + 8, ...txt(34, 700, C.slate)}}>(a)</div>
          <div style={{position: 'absolute', left: 40, top: by + 8, ...txt(34, 700, C.slate)}}>(b)</div>
          <Tm x={ax} y={ay} s={s} t={TA} st={(i, c) => (c === '(' || c === ')' ? {hide: true} : undefined)} />
          <Matches x={ax} y={ay} s={s} t={TA} warm={warmA} />
          <Tm x={bx} y={by} s={s} t={TB} st={(i, c) => (c === '(' || c === ')' ? {hide: true} : undefined)} />
          <Matches x={bx} y={by} s={s} t={TB} warm={warmB} />
          {[[2, 5], [7, 10], [12, 15]].map(([a, b], k) => <ULine key={k} x={bx} y={by + 4} s={s} a={a} b={b} p={mergeU} c={rgba(C.blue, 0.8)} dash />)}
        </div>
        {S.on('3.04s') ? (
          <>
            <div style={{position: 'absolute', left: ax + 20 * cw(s) + 40, top: ay + 12, ...txt(32, 700, C.amber), opacity: S.lin('3.04s', 6)}}>(a) {na} pair{na === 1 ? '' : 's'}</div>
            <div style={{position: 'absolute', left: bx + 37 * cw(s) + 40, top: by + 12, ...txt(32, 700, C.amber), opacity: S.lin('3.04s', 6, 25)}}>{nb ? `(b) ${nb} pair${nb === 1 ? '' : 's'}` : ''}</div>
          </>
        ) : null}
        <Note x={40} y={480} at="5.20s" s={36} c={C.amber} it>Take away as many as you can.</Note>
        <Illus x={1170} y={536} at="1.52s" />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F04 W: drop the parentheses
type Grp = {ids: number[]; tint?: K; gone: K; key?: boolean};
const KEY = '#ff00ff';
/** Per-glyph state for a term whose brackets are tinted and keyed out (and other glyphs faded), closing the gaps. */
const useDrops = (groups: Grp[], s: number) => {
  const S = useS();
  const c0 = cw(s);
  const grpOf = (i: number) => groups.find(g => g.ids.includes(i));
  const closeP = (g: Grp) => (S.on(g.gone) ? S.ease(g.gone, 12, 6) : 0);
  const dx = (i: number) => -c0 * groups.reduce((m, g) => m + g.ids.filter(j => j < i).length * closeP(g), 0);
  const state = (i: number): 'plain' | 'tint' | 'keyed' | 'gone' | 'fade' => {
    const g = grpOf(i);
    if (!g) return 'plain';
    if (g.key === false) return S.on(g.gone) ? 'fade' : 'plain';
    if (S.on(g.gone)) return S.on(g.gone, 14) ? 'gone' : 'keyed';
    if (g.tint !== undefined && S.on(g.tint)) return 'tint';
    return 'plain';
  };
  const fxOn = groups.some(g => g.key !== false && S.on(g.gone) && !S.on(g.gone, 14));
  const fadeO = (i: number) => { const g = grpOf(i)!; return 1 - S.lin(g.gone, 8); };
  return {dx, state, fxOn, fadeO};
};

export const F04: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const sa = 56, sb = 46;
  const AX = 450, AY = 250, BX = 450, BY = 560;
  const FX = 400, FY = 220, FW = 1420, FH = 470;
  const ga: Grp[] = [
    {ids: [0, 18, 5, 17], tint: '1.84s', gone: '2.88s'},
    {ids: [7, 10], tint: '4.24s', gone: '8.56s'},
    {ids: [6, 12], tint: '5.28s', gone: '8.56s'},
  ];
  const gb: Grp[] = [
    {ids: [0, 36], tint: 'b1', gone: '13.60s'},
    {ids: [19, 22], tint: '14.40s', gone: '15.84s'},
    {ids: [6, 27, 11, 26, 16, 25], tint: '19.04s', gone: '19.84s'},
    {ids: [4, 5, 7, 9, 10, 12], gone: '20.16s', key: false},
  ];
  const A = useDrops(ga, sa), B = useDrops(gb, sb);
  const showB = S.on('b1');
  const fxOn = A.fxOn || B.fxOn;
  const letters = (D: ReturnType<typeof useDrops>) => (i: number, c: string) => {
    const st = D.state(i);
    if (st === 'tint' || st === 'keyed' || st === 'gone') return {hide: true};
    if (st === 'fade') return {dx: D.dx(i), o: D.fadeO(i)};
    return {dx: D.dx(i)};
  };
  const brackets = (D: ReturnType<typeof useDrops>) => (i: number, c: string) => {
    const st = D.state(i);
    if (st === 'tint' || st === 'keyed') return {dx: D.dx(i), c: KEY, w: 700};
    return {hide: true};
  };
  const tintP = (k: K) => (S.on(k) ? S.lin(k, 6) : 0);
  // the pair around the function holds; the λ's reach if it were gone
  const hold = S.on('23.12s') ? Math.sin(Math.PI * Math.min(1, S.lin('23.12s', 30))) : 0;
  const reach = S.on('24.80s') ? (S.f < S.at('24.80s', 22) ? S.ease('24.80s', 18) : 1 - S.ease('24.80s', 14, 22)) : 0;
  const c0b = cw(sb);
  // final (b) layout: '(λxyz. z(xyz))(λu. u)': function pair at final cells 0 and 13, argument from 14 to 20
  return (
    <>
      <Strip k={1}>Drop the parentheses, merge the lambdas: {mo('(a)', C.slate)} and {mo('(b)', C.slate)}</Strip>
      <RuleMini glow={[{row: 0, at: '4.24s', dur: 60}, {row: 0, at: '19.84s', dur: 40}]} />
      <div style={{position: 'absolute', left: AX - 70, top: AY + 10, ...txt(36, 700, C.slate)}}>(a)</div>
      <Tm x={AX} y={AY} s={sa} t={TA} st={letters(A)} />
      {showB ? (
        <>
          <div style={{position: 'absolute', left: BX - 70, top: BY + 6, ...txt(36, 700, C.slate), opacity: S.lin('b1', 10)}}>(b)</div>
          <div style={{opacity: S.lin('b1', 10)}}>
            <Tm x={BX} y={BY} s={sb} t={TB} st={letters(B)} />
          </div>
        </>
      ) : null}
      {/* the key colour layer: only the tinted brackets live here, and color-key removes them */}
      <Fx x={FX} y={FY} w={FW} h={FH} effects={fxOn ? [colorKey({keyColor: KEY, similarity: 0.42, smoothness: 0.08, spillSuppression: 0})] : []}>
        <Tm x={AX - FX} y={AY - FY} s={sa} t={TA} st={brackets(A)} />
        {showB ? <Tm x={BX - FX} y={BY - FY} s={sb} t={TB} st={brackets(B)} /> : null}
      </Fx>
      <Note x={AX + 20 * cw(sa)} y={AY + 16} at="1.84s" out="2.88s" c={KEY} s={30}>can go</Note>
      {/* argument tags */}
      {S.on('10.72s') ? (
        <>
          <div style={{position: 'absolute', left: AX + 13 * cw(sa) + A.dx(13), top: AY + sa * 1.3 + 6, width: 4 * cw(sa), height: 12, borderBottom: `3px solid ${C.dim}`, borderLeft: `3px solid ${C.dim}`, borderRight: `3px solid ${C.dim}`, opacity: S.lin('10.72s', 10)}} />
          <Note x={AX + 13 * cw(sa) + A.dx(13) - 6} y={AY + sa * 1.3 + 24} at="10.72s" s={26}>argument</Note>
        </>
      ) : null}
      <Ans x={AX} y={400} at="12.24s" s={40}>λx. xzy(xx)</Ans>
      {S.on('18.12s') ? (
        <>
          <div style={{position: 'absolute', left: BX + 18 * c0b + B.dx(18), top: BY + sb * 1.3 + 6, width: 7 * c0b + (B.dx(24) - B.dx(18)), height: 12, borderBottom: `3px solid ${C.dim}`, borderLeft: `3px solid ${C.dim}`, borderRight: `3px solid ${C.dim}`, opacity: S.lin('18.12s', 10)}} />
          <Note x={BX + 18 * c0b + B.dx(18)} y={BY + sb * 1.3 + 24} at="18.12s" s={26}>argument</Note>
        </>
      ) : null}
      {/* the function's pair holds */}
      {hold > 0 ? (
        <>
          {[1, 28].map(i => <div key={i} style={{position: 'absolute', left: BX + i * c0b + B.dx(i) - 4, top: BY + 2, width: c0b + 8, height: sb * 1.26, borderRadius: 8, border: `3px solid ${rgba(C.green, hold)}`, background: rgba(C.green, 0.15 * hold)}} />)}
        </>
      ) : null}
      {reach > 0 ? (
        <>
          <div style={{position: 'absolute', left: BX + 2 * c0b + B.dx(2), top: BY - 12, width: (36 - 2) * c0b * reach + (B.dx(36) - B.dx(2)) * reach, height: 0, borderTop: `4px dashed ${C.red}`, opacity: Math.min(1, reach * 2)}} />
          <Note x={BX + 22 * c0b + B.dx(22)} y={BY - 58} at="24.80s" out="25.90s" c={C.red} s={26}>the body would swallow it</Note>
        </>
      ) : null}
      <Ans x={BX} y={720} at="25.44s" s={40}>(λxyz. z(xyz))(λu. u)</Ans>
      <Plain>A parenthesis can go only if the conventions would put it back.</Plain>
      {S.on('1.84s') && !S.on('25.44s') ? <Illus x={1560} y={214} t="key tint: illustration" /> : null}
    </>
  );
};
