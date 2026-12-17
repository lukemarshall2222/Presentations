// Scenes for section 3: Naming and matching (S3-1 … S3-9)
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {lightTrail} from '@remotion/effects/light-trail';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {LeanCard, Info, Nope} from '../lean';
import {Fx, Illus} from '../fx';
import {Glyphs, Bed, G, Sort, Stick, sortLayout, lineW, CordBlock, Ladder, Cap, Lit, L, Mark, tok, txt, lerp, clamp01, bump, useE} from '../motifs';

const UNZIP0 = ['def unzip : List (α × β) → List α × List β', '  | [] => ([], [])', '  | (x, y) :: xys =>'];

/** The naive unzip's call tree: levels 0..n-1, level L has 2^L nodes. show(L) is the reveal of level L (0..1). */
const Tree: React.FC<{cx: number; y: number; w: number; dy: number; show: (L: number) => number; levels: number; o?: number; c?: string}> = ({cx, y, w, dy, show, levels, o = 1, c = C.blue}) => {
  const R = [22, 19, 16, 13, 9];
  const pos = (L: number, i: number) => ({x: cx - w / 2 + (i + 0.5) * (w / 2 ** L), y: y + L * dy});
  return (
    <g opacity={o}>
      {Array.from({length: levels}, (_, L) => {
        const p = show(L);
        if (p <= 0) return null;
        return (
          <g key={L} opacity={p}>
            {Array.from({length: 2 ** L}, (_, i) => {
              const a = pos(L, i);
              const par = L > 0 ? pos(L - 1, Math.floor(i / 2)) : null;
              return (
                <g key={i}>
                  {par ? <line x1={par.x} y1={par.y} x2={lerp(par.x, a.x, p)} y2={lerp(par.y, a.y, p)} stroke={rgba(c, 0.6)} strokeWidth={2.5} /> : null}
                  <circle cx={a.x} cy={a.y} r={R[L] * p} fill={rgba(c, 0.35)} stroke={c} strokeWidth={3} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

// ================================================================ S3-1 Two calls where one will do
export const F15: React.FC = () => {
  const S = useS();
  const e = useE();
  const CX = 100, CY = 240, cs = 30;
  const TX = 900, TY = 520, TW = 1180, DY = 92;
  const lv = ['20.96s', '22.40s', '23.84s', '29.20s'];
  const show = (L: number) => (L === 0 ? e('19.84s', 10) : e(lv[L - 1], 14));
  const t1 = tok(CX, CY, cs, 4, 11, 20), t2 = tok(CX, CY, cs, 4, 33, 42);
  const lines = e('19.84s', 14);
  // starburst window 30.72 – 32.80 s
  const b0 = S.at('30.72s'), b1 = S.at('32.80s');
  const burst = S.f >= b0 && S.f <= b1;
  const env = burst ? Math.min(clamp01((S.f - b0) / 10), clamp01((b1 - S.f) / 14)) : 0;
  const cnt = S.on('30.72s') ? Math.round(lerp(31, 2047, clamp01((S.f - b0) / (b1 - b0 - 12)) ** 2)) : 0;
  const treeO = 1 - 0.75 * (S.on('30.72s') ? clamp01((S.f - b0) / 12) : 0);
  const total = S.on('30.72s') ? `10 pairs: ${cnt} calls` : S.on('29.20s') ? '4 pairs: 31 calls' : S.on('26.24s') ? '3 pairs: 15 calls' : '';
  const g11 = e('34.92s', 14);
  return (
    <>
      <H color={C.violet} at="0.30s">Two calls where one will do</H>
      <LeanCard x={CX} y={CY} w={940} s={cs} at="2.96s" lines={[...UNZIP0, '    (x :: (unzip xys).fst, y :: (unzip xys).snd)']}
        marks={[{at: '10.72s', line: 4, a: 5, b: 9, c: C.gold}, {at: '12.96s', line: 4, a: 27, b: 31, c: C.gold}]} />
      <Lit x={CX} y={CY} s={cs} n={4} a={11} b={20} at="18.24s" c={C.red} />
      <Lit x={CX} y={CY} s={cs} n={4} a={33} b={42} at="18.24s" c={C.red} />
      <In at="2.96s" x={1100} y={CY + 10} w={720} from="fade" out="s1"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}>a list of pairs ⇒ a pair of lists</div></In>
      <In at="18.24s" x={1100} y={CY + 10} w={720} from="fade"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}>the rest of the list is unzipped <span style={{color: C.red}}>twice</span>, once for each half</div></In>
      <Svg>
        {lines > 0 ? [t1, t2].map((t, i) => <path key={i} d={`M${t.x + t.w / 2},${t.y + t.h} Q${t.x + t.w / 2},${TY - 40} ${TX},${TY - 24}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="600" strokeDashoffset={600 * (1 - lines)} opacity={1 - e('20.96s', 12) * 0.7} />) : null}
        <Tree cx={TX} y={TY} w={TW} dy={DY} show={show} levels={5} o={treeO} />
      </Svg>
      {/* level labels */}
      {['3 pairs', '2', '1', '0'].map((t, L) => {
        const k = L === 0 ? '23.84s' : '23.84s';
        return S.on(k) ? <div key={L} style={{position: 'absolute', left: 120, top: TY + L * DY - 20, width: 160, textAlign: 'right', opacity: S.lin(k, 10, L * 3) * treeO, ...txt(30, 700, C.dim)}}>{t}</div> : null;
      })}
      {['1', '2', '4', '8', '16'].map((t, L) => {
        const k = L < 4 ? '23.84s' : '29.20s';
        return S.on(k) ? <div key={L} style={{position: 'absolute', left: 1530, top: TY + L * DY - 20, opacity: S.lin(k, 10, L < 4 ? L * 3 : 0) * treeO, ...txt(32, 800, C.red, true)}}>{t}</div> : null;
      })}
      {/* the starburst, from the root */}
      {burst ? (
        <Fx x={0} y={TY} w={1920} h={1080 - TY} effects={[starburst({rays: 28, colors: ['#ff6b6b', '#16181d'], rotation: clamp01((S.f - b0) / (b1 - b0)) * 60, smoothness: 0.1, origin: [TX / 1920, 0]})]}
          style={{opacity: 0.6 * env, WebkitMaskImage: `radial-gradient(ellipse 760px 480px at ${TX}px 0px, black 10%, transparent 100%)`, maskImage: `radial-gradient(ellipse 760px 480px at ${TX}px 0px, black 10%, transparent 100%)`}}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {total ? <div style={{position: 'absolute', left: 120, top: 965 - 20, ...txt(44, 800, C.red)}}>{total}</div> : null}
      {g11 > 0 ? (
        <div style={{position: 'absolute', left: 1000, top: 945, display: 'flex', alignItems: 'center', gap: 10, opacity: g11}}>
          {Array.from({length: 11}, (_, i) => <div key={i} style={{width: 30, height: 30, borderRadius: 99, background: rgba(C.green, 0.35), border: `3px solid ${C.green}`, opacity: clamp01(g11 * 11 - i)}} />)}
          <span style={{marginLeft: 16, ...txt(40, 800, C.green)}}>needed: 11</span>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S3-2 Name it once, with let
export const F16: React.FC = () => {
  const S = useS();
  const e = useE();
  const CX = 100, CY = 240, cs = 30;
  const LET = [...UNZIP0, '    let unzipped : List α × List β := unzip xys', '    (x :: unzipped.fst, y :: unzipped.snd)'];
  const BX = 1180, BYb = 250;
  const ink = e('11.12s', 10);
  const fst = tok(CX, CY, cs, 5, 10, 22), snd = tok(CX, CY, cs, 5, 29, 41);
  const imp = (k: number, t: {x: number; y: number; w: number; h: number}) => {
    const p = e('12.00s', 16, k * 4);
    if (p <= 0 || p >= 1) return null;
    const x = lerp(BX + 120, t.x, p), y = lerp(BYb + 60, t.y, p) - 80 * bump(p);
    return <div key={k} style={{position: 'absolute', left: x, top: y, width: 150, height: 44, borderRadius: 4, background: rgba(C.text, 0.85), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, '#1b1d22', true)}}>unzip xys</div>;
  };
  const p2o = 1 - e('s3', 12);
  const flash = S.on('15.84s') ? bump(S.lin('15.84s', 30)) : 0;
  const rule = e('25.20s', 16);
  const LY = 610, ls = 32;
  return (
    <>
      <H color={C.violet} at="0.30s">Name it once, with let</H>
      <LeanCard x={CX} y={CY} w={960} s={cs} at="1.20s" lines={LET} hl={[{at: '2.72s', a: 4, b: 4, c: C.green}]} />
      <Lit x={CX} y={CY} s={cs} n={5} a={10} b={22} at="12.00s" d={0} c={C.green} />
      <Lit x={CX} y={CY} s={cs} n={5} a={29} b={41} at="12.00s" c={C.green} />
      {/* standing type: one locked block, inked once, printed twice */}
      <In at="7.20s" x={BX} y={BYb} w={560} from="up">
        <div style={{position: 'relative', width: 400, height: 150, borderRadius: 12, background: ink > 0 ? `linear-gradient(180deg, ${rgba('#0b0c10', 0.9 * ink)}, ${rgba('#2a2f3a', 1)})` : '#2a2f3a', border: `3px solid ${C.slate}`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: -40, ...txt(30, 700, C.green, true)}}>unzipped</div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, C.text, true)}}>unzip xys</div>
          {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: i % 2 ? 'auto' : -14, right: i % 2 ? -14 : 'auto', top: i < 2 ? 20 : 100, width: 14, height: 30, background: C.orange, opacity: 0.7, borderRadius: 3}} />)}
        </div>
      </In>
      {S.on('7.20s') ? <Illus x={BX + 420} y={BYb + 10} at="7.20s" /> : null}
      {imp(0, fst)}{imp(1, snd)}
      <Cap at="12.32s" x={BX} y={BYb + 190} w={640} left c={C.green} s={36}>set once, printed twice</Cap>
      {/* four calls, not fifteen */}
      {p2o > 0 && S.on('14.72s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: p2o}}>
          {flash > 0 ? <Svg><Tree cx={700} y={600} w={1000} dy={70} show={() => 1} levels={4} o={0.3 * flash} c={C.red} /></Svg> : null}
          {['3 pairs', '2', '1', '0'].map((t, i) => (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: 200 + i * 260, top: 640, width: 170, height: 76, borderRadius: 38, background: rgba(C.blue, 0.25), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('14.72s', 8, i * 4), ...txt(32, 700, C.text)}}>{t}</div>
              {i < 3 ? <div style={{position: 'absolute', left: 380 + i * 260, top: 652, opacity: S.lin('14.72s', 8, i * 4 + 2), ...txt(40, 700, C.dim)}}>→</div> : null}
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: 1260, top: 650, opacity: S.lin('14.72s', 8, 14), ...txt(42, 800, C.blue)}}>4 calls, not 15</div>
          <div style={{position: 'absolute', left: 100, top: 800, width: 1720, textAlign: 'center', opacity: e('18.80s', 10), ...txt(40, 700, C.text), fontStyle: 'italic'}}>naming a value is also saving it</div>
        </div>
      ) : null}
      {/* layout */}
      <LeanCard x={CX} y={LY} w={900} s={ls} at="23.60s" lines={['let unzipped := unzip xys', '(x :: unzipped.fst, y :: unzipped.snd)']} />
      {rule > 0 ? <Svg><line x1={CX + 2 + ls * 0.8 - 2} y1={LY + 8} x2={CX + 2 + ls * 0.8 - 2} y2={LY + 8 + (2 * ls * 1.45 + 10) * rule} stroke={C.gold} strokeWidth={4} strokeDasharray="10 6" /></Svg> : null}
      <In at="25.20s" x={CX + 940} y={LY + 30} w={800} from="fade"><div style={{...txt(32, 600, C.dim), whiteSpace: 'normal'}}>the next line starts no further right than <span style={{fontFamily: MONO, color: C.violet}}>let</span></div></In>
      <LeanCard x={CX} y={LY + 190} w={950} s={ls} at="30.40s" lines={['let u := unzip xys; (x :: u.fst, y :: u.snd)']} />
      <Lit x={CX} y={LY + 190} s={ls} n={1} a={18} b={19} at="30.40s" c={C.gold} />
      <In at="30.40s" x={CX + 990} y={LY + 210} w={700} from="fade"><div style={txt(32, 600, C.dim)}>on one line: a semicolon</div></In>
    </>
  );
};

// ================================================================ S3-3 let with a pattern
export const F17: React.FC = () => {
  const S = useS();
  const e = useE();
  const BX = 100, BY = 250, s = 38, cw = s * 0.6, lh = s * 1.45, PX = BX + 30, PY = BY + 18;
  const fold = e('8.56s', 18);
  const accG = S.on('7.16s') && !S.on('8.56s') ? S.lin('7.16s', 8) : 0;
  const g: G[] = [
    {t: 'let', a: [0, 0]},
    {t: 'unzipped', a: [0, 4], o: 1 - fold},
    {t: '(xs, ys)', a: [0, 4], o: fold},
    {t: ':', a: [0, 13]},
    {t: 'List α × List β', a: [0, 15], glow: S.on('4.16s') && !S.on('s1') ? S.lin('4.16s', 8) : 0, gc: C.teal},
    {t: ':= unzip xys', a: [0, 31]},
    {t: '(x ::', a: [1, 0]},
    {t: 'unzipped.fst', a: [1, 6], o: 1 - fold, glow: accG},
    {t: 'xs', a: [1, 6], o: fold, glow: S.on('11.28s') ? S.lin('11.28s', 8) : 0},
    {t: ', y ::', a: [1, 18], b: [1, 8], p: fold},
    {t: 'unzipped.snd', a: [1, 25], o: 1 - fold, glow: accG},
    {t: 'ys', a: [1, 15], o: fold, glow: S.on('12.24s') ? S.lin('12.24s', 8) : 0},
    {t: ')', a: [1, 37], b: [1, 17], p: fold},
  ];
  const xsGl = S.on('11.28s') ? S.lin('11.28s', 8) : 0, ysGl = S.on('12.24s') ? S.lin('12.24s', 8) : 0;
  g[2] = {...g[2], glow: Math.max(xsGl, ysGl) * 0.6};
  const p2 = S.on('s2') ? S.lin('s2', 10) * (1 - e('s3', 12)) : 0;
  const GY = 560;
  const pairs = [['1', '"a"', '14.00s'], ['2', '"b"', '14.72s'], ['3', '"c"', '15.44s']];
  return (
    <>
      <H color={C.violet} at="0.30s">let with a pattern</H>
      <In at="1.88s" x={0} y={0} from="up">
        <Bed x={BX} y={BY} w={1110} h={2 * lh + 36} />
        <Glyphs x={PX} y={PY} s={s} g={g} />
      </In>
      <In at="8.56s" x={1260} y={BY + 20} w={560} from="fade" out="s2"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}>one name and two accessor calls ⇒ one pair pattern</div></In>
      {p2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <LeanCard x={BX} y={420} w={840} s={32} lines={['#eval unzip [(1, "a"), (2, "b"), (3, "c")]']} />
          {[0, 1].map(k => <div key={k} style={{position: 'absolute', left: 100 + k * 560, top: GY, width: 500, height: 120, borderRadius: 10, background: rgba(C.slate, 0.12), border: `3px solid ${C.slate}`, borderTop: 'none'}}>
            <div style={{position: 'absolute', left: 12, top: -36, ...txt(26, 700, C.dim)}}>{k ? 'letters' : 'numbers'}</div>
          </div>)}
          {pairs.map((pr, i) => {
            const p = e(pr[2], 16);
            if (!S.on(pr[2])) return null;
            const sx = 100 + 2 + 32 * 0.8 + (13 + i * 10) * 32 * 0.6, sy = 420 + 20;
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: lerp(sx, 130 + i * 150, p), top: lerp(sy, GY + 30, p) - 60 * bump(p), ...txt(44, 700, C.gold, true)}}>{pr[0]}</div>
                <div style={{position: 'absolute', left: lerp(sx + 60, 690 + i * 150, p), top: lerp(sy, GY + 30, p) - 60 * bump(p), ...txt(44, 700, C.gold, true)}}>{pr[1]}</div>
              </React.Fragment>
            );
          })}
          <Info x={1240} y={560} w={580} s={32} at="16.88s" lines={['([1, 2, 3], ["a", "b", "c"])']} />
          <Illus x={100} y={710} />
        </div>
      ) : null}
      {/* one constructor, or two */}
      <In at="24.16s" x={100} y={450} w={820} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{padding: '16px 24px', borderRadius: 14, border: `3px dashed ${C.violet}`, ...txt(40, 700, C.violet, true)}}>Prod.mk <span style={{color: C.dim}}>▢ ▢</span></div>
          <div style={{padding: '12px 18px', borderRadius: 14, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), ...txt(34, 700, C.green, true)}}>(xs, ys)</div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 30}}><Mark s={56} /><span style={{...txt(34, 600, C.text), whiteSpace: 'normal'}}>a pair: one constructor, one pattern covers it</span></div>
      </In>
      <In at="28.32s" x={1000} y={450} w={820} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{padding: '16px 24px', borderRadius: 14, border: `3px dashed ${C.violet}`, ...txt(40, 700, C.violet, true)}}>[]</div>
          <div style={{position: 'relative', padding: '16px 24px', borderRadius: 14, border: `3px dashed ${C.violet}`, ...txt(40, 700, C.violet, true)}}>:: <span style={{color: C.dim}}>▢ ▢</span>
            <div style={{position: 'absolute', inset: -8, borderRadius: 16, border: `3px solid ${C.red}`, background: rgba(C.red, 0.08)}} />
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 30}}><Mark ok={false} s={56} /><span style={{...txt(34, 600, C.text), whiteSpace: 'normal'}}>a list: one pattern can't cover it</span></div>
      </In>
    </>
  );
};

// ================================================================ S3-4 let rec: a helper that calls itself
export const F18: React.FC = () => {
  const S = useS();
  const e = useE();
  const CX = 100, CY = 240, cs = 30;
  const REV = ['def reverse (xs : List α) : List α :=', '  let rec helper : List α → List α → List α', '    | [], soFar => soFar', '    | y :: ys, soFar => helper ys (y :: soFar)', '  helper xs []'];
  // the input line and the copy spike
  const IX = 1130, IY = 300, SW = 96, SH = 116;
  const SPX = 1600, SPB = 860;
  const land = ['20.40s', '22.16s', '24.16s'];
  const hop = (i: number) => e(land[i], 20);
  const from = (i: number) => ({x: IX + 20 + i * (SW + 10), y: IY});
  const to = (k: number) => ({x: SPX - SW / 2, y: SPB - 40 - (k + 1) * (SH - 30)});
  const at3 = (i: number, p: number) => {
    const a = from(i), b = to(i);
    return {x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p) - 160 * bump(p)};
  };
  // which entry is in the air
  const moving = [0, 1, 2].find(i => hop(i) > 0 && hop(i) < 1);
  const fx0 = S.at('20.40s'), fx1 = S.at('25.00s');
  const fxOn = S.f >= fx0 && S.f <= fx1 && moving !== undefined;
  let dir = 180;
  if (moving !== undefined) {
    const p = hop(moving);
    const a = at3(moving, p), b = at3(moving, Math.min(1, p + 0.04));
    dir = Math.atan2(a.y - b.y, a.x - b.x) * 180 / Math.PI;
  }
  const rungs = [
    {t: L({t: 'helper [1, 2, 3] []', s: 34}), at: 's1'},
    {t: L({t: 'helper [2, 3] [1]', s: 34}), at: '20.40s'},
    {t: L({t: 'helper [3] [2, 1]', s: 34}), at: '22.16s'},
    {t: L({t: 'helper [] [3, 2, 1]', s: 34}), at: '24.16s'},
    {t: L({t: '[3, 2, 1]', s: 34}), at: '28.00s'},
  ];
  // the thread, s3
  const h1 = tok(CX, CY, cs, 4, 24, 30), h0 = tok(CX, CY, cs, 2, 10, 16);
  const thr = e('31.68s', 16);
  const slack = e('32.80s', 10) * (1 - e('34.16s', 10));
  const recT = tok(CX, CY, cs, 2, 6, 9);
  const FXX = 1050, FXY = 240, FXW = 800, FXH = 680;
  return (
    <>
      <H color={C.violet} at="0.30s">let rec: a helper that calls itself</H>
      <LeanCard x={CX} y={CY} w={880} s={cs} at="6.32s" lines={REV} />
      <Lit x={CX} y={CY} s={cs} n={2} a={2} b={9} at="6.32s" out="9.28s" c={C.violet} />
      {[[2, 10, 16], [4, 24, 30], [5, 2, 8]].map(([n, a, b], i) => <Lit key={i} x={CX} y={CY} s={cs} n={n} a={a} b={b} at="9.28s" out="14.56s" c={C.blue} />)}
      <Ladder x={CX} y={570} s={34} gap={1.55} rungs={rungs} />
      {/* input sorts and spike */}
      <In at="14.56s" x={0} y={0} from="fade">
        <Stick x={IX} y={IY - 4} w={3 * (SW + 10) + 30} h={SH + 22} />
        <div style={{position: 'absolute', left: IX, top: IY + SH + 30, ...txt(28, 700, C.dim)}}>{S.on('25.76s') ? 'input: empty' : 'input'}</div>
        <div style={{position: 'absolute', left: SPX - 90, top: SPB, width: 180, height: 18, borderRadius: 6, background: C.slate}} />
        <div style={{position: 'absolute', left: SPX - 4, top: SPB - 380, width: 8, height: 380, borderRadius: 4, background: '#c8cfdc'}} />
        <div style={{position: 'absolute', left: SPX - 90, top: SPB + 30, width: 180, textAlign: 'center', ...txt(30, 700, C.text, true)}}>soFar</div>
      </In>
      {S.on('14.56s') ? <Illus x={SPX - 150} y={SPB + 84} at="14.56s" t="copy spike: illustration" /> : null}
      {['1', '2', '3'].map((c, i) => {
        if (!S.on('14.56s')) return null;
        const p = hop(i);
        if (p > 0 && p < 1) return null; // in the air: drawn on the trail layer
        const q = p >= 1 ? to(i) : from(i);
        const read = S.on('28.00s') ? bump(S.lin('28.00s', 16, (2 - i) * 6)) : 0;
        return <Sort key={i} x={q.x} y={q.y} w={SW} h={SH} ch={c} o={S.lin('14.56s', 10)} glow={read} gc={C.gold} />;
      })}
      <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={fxOn ? [lightTrail({direction: dir, distance: 300, intensity: 4, decay: 0.92, samples: 40, threshold: 0.15, color: C.gold})] : []}>
        {moving !== undefined ? (() => { const q = at3(moving, hop(moving)); return <Sort x={q.x - FXX} y={q.y - FXY} w={SW} h={SH} ch={String(moving + 1)} glow={0.6} gc={C.gold} />; })() : null}
      </Fx>
      {/* the thread from the call back to the name */}
      {thr > 0 ? (
        <Svg>
          <path d={`M${h1.x + h1.w / 2},${h1.y + h1.h - 4} C${h1.x + h1.w / 2 + 80},${h1.y + 120 + 120 * slack} ${h0.x + h0.w + 200},${h0.y - 60 + 140 * slack} ${h0.x + h0.w / 2},${h0.y + 4}`}
            fill="none" stroke={slack > 0.5 ? C.red : C.violet} strokeWidth={4} strokeDasharray="900" strokeDashoffset={900 * (1 - thr)} />
        </Svg>
      ) : null}
      {slack > 0 ? <div style={{position: 'absolute', left: recT.x - 4, top: recT.y + 4, width: recT.w + 8, height: recT.h - 8, borderRadius: 6, background: rgba('#111318', 0.8 * slack), border: `2px dashed ${rgba(C.violet, slack)}`}} /> : null}
      <In at="31.68s" x={CX} y={CY + 5 * cs * 1.45 + 40} w={880} from="fade"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>without <span style={{fontFamily: MONO, color: C.violet}}>rec</span>, <span style={{fontFamily: MONO, color: C.blue}}>helper</span> couldn't refer to itself</div></In>
    </>
  );
};

// ================================================================ S3-5 Match two things at once
export const F19: React.FC = () => {
  const S = useS();
  const e = useE();
  const DROP = ['def drop (n : Nat) (xs : List α) : List α :=', '  match n, xs with', '  | Nat.zero, ys => ys', '  | _, [] => []', '  | Nat.succ n , y :: ys => drop n ys'];
  const PAIR = ['def sameLength (xs : List α) (ys : List β) : Bool :=', '  match (xs, ys) with', '  | ([], []) => true', "  | (x :: xs', y :: ys') => sameLength xs' ys'", '  | _ => false'];
  const COMMA = ['def sameLength (xs : List α) (ys : List β) : Bool :=', '  match xs, ys with', '  | [], [] => true', "  | x :: xs', y :: ys' => sameLength xs' ys'", '  | _, _ => false'];
  const LX = 100, RX = 1000, CY = 250, cs = 25, W = 820;
  const parcel = e('17.92s', 14);
  const pT = tok(LX, CY, cs, 2, 8, 16);
  const xpT = tok(LX, CY, cs, 4, 10, 13);
  const th = e('25.52s', 20);
  const thRose = e('29.36s', 10);
  const g1 = e('34.80s', 16);
  const xsT = tok(RX, CY, cs, 2, 8, 10), ysT = tok(RX, CY, cs, 2, 12, 14);
  const firsts = [tok(RX, CY, cs, 3, 4, 6), tok(RX, CY, cs, 4, 4, 12), tok(RX, CY, cs, 5, 4, 5)];
  const seconds = [tok(RX, CY, cs, 3, 8, 10), tok(RX, CY, cs, 4, 14, 22), tok(RX, CY, cs, 5, 7, 8)];
  const shrink = (k: number) => (S.on('38.36s', k * 14) ? 1 : 0) + (S.on('38.36s', k * 14 + 7) ? 0 : 0);
  const lost = S.on('38.36s', 14) ? 2 : S.on('38.36s') ? 1 : 0;
  return (
    <>
      <H color={C.violet} at="0.30s">Match two things at once</H>
      <LeanCard x={LX} y={CY} w={1000} s={34} at="3.84s" out="15.60s" lines={DROP} hl={[{at: '3.84s', a: 2, b: 2, c: C.violet}]} />
      {[[3, 12], [4, 5], [5, 15]].map(([n, c], i) => <Lit key={i} x={LX} y={CY} s={34} n={n} a={c} b={c + 1} at="5.04s" out="15.60s" c={C.violet} />)}
      <In at="3.84s" x={1160} y={CY + 20} w={660} from="fade" out="15.60s"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}>several values, separated by commas; the patterns the same way</div></In>
      {/* the pair version, in its parcel */}
      <LeanCard x={LX} y={CY} w={W} s={cs} at="16.08s" lines={PAIR} />
      {parcel > 0 ? (
        <div style={{position: 'absolute', left: pT.x - 8, top: pT.y + 2 - (1 - parcel) * 30, width: pT.w + 16, height: pT.h - 4, opacity: parcel, borderRadius: 6, background: 'linear-gradient(135deg, #8a6240, #6e4b2f)', border: '2px solid #a57a52'}}>
          <div style={{position: 'absolute', left: '50%', top: -4, bottom: -4, width: 3, background: '#e8dcc0'}} />
          <div style={{position: 'absolute', top: '50%', left: -4, right: -4, height: 3, background: '#e8dcc0'}} />
        </div>
      ) : null}
      <Nope x={LX} y={CY + 230} w={W} s={25} at="20.48s" msg={['fail to show termination for sameLength', '…', 'Could not find a decreasing measure.']} plain={<span>Lean can't show that it finishes</span>} />
      {th > 0 ? (
        <Svg>
          <path d={`M${xpT.x + xpT.w / 2},${xpT.y + 6} C${xpT.x + 40},${xpT.y - 30} ${pT.x + 90},${pT.y + 70} ${pT.x + pT.w * 0.3},${pT.y + pT.h - 6}`} fill="none" stroke={thRose > 0 ? C.red : C.gold} strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - th)} opacity={1 - 0.7 * thRose} />
        </Svg>
      ) : null}
      <Cap at="29.36s" x={LX} y={CY + 520} w={W} left c={C.red} s={32}>inside a pair, the link to xs is hidden</Cap>
      {S.on('16.08s') ? <Illus x={LX} y={CY + 580} at="17.92s" t="parcel: illustration" /> : null}
      {/* the comma version */}
      <LeanCard x={RX} y={CY} w={W} s={cs} at="31.76s" lines={COMMA} />
      {g1 > 0 ? [xsT, ...firsts].map((t, i) => <div key={'a' + i} style={{position: 'absolute', left: t.x - 3, top: t.y + 3, width: t.w + 6, height: t.h - 6, borderRadius: 5, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.12), opacity: S.lin('34.80s', 8, i * 3)}} />) : null}
      {g1 > 0 ? [ysT, ...seconds].map((t, i) => <div key={'b' + i} style={{position: 'absolute', left: t.x - 3, top: t.y + 3, width: t.w + 6, height: t.h - 6, borderRadius: 5, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.12), opacity: S.lin('34.80s', 8, 10 + i * 3)}} />) : null}
      <In at="34.80s" x={RX} y={CY + 210} w={W} from="fade"><div style={txt(28, 600, C.dim)}>each value keeps its own pattern: <span style={{color: C.green, fontFamily: MONO}}>xs</span> first, <span style={{color: C.teal, fontFamily: MONO}}>ys</span> second</div></In>
      {S.on('38.36s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('38.36s', 6)}}>
          {[{lab: 'xs', ch: ['1', '2', '3']}, {lab: 'ys', ch: ['a', 'b', 'c']}].map((r, k) => (
            <div key={k}>
              <div style={{position: 'absolute', left: RX + k * 420, top: CY + 320, ...txt(32, 700, k ? C.teal : C.green, true)}}>{r.lab}</div>
              <Stick x={RX + 60 + k * 420} y={CY + 286} w={3 * 86 + 30} h={112} />
              {r.ch.map((c, i) => <Sort key={i} x={RX + 80 + k * 420 + i * 86} y={CY + 290} w={78} h={94} ch={c} o={i < lost ? 0.12 : 1} dash={i < lost} />)}
            </div>
          ))}
        </div>
      ) : null}
      <In at="39.48s" x={RX} y={CY + 450} w={W} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mark s={56} /><span style={txt(32, 700, C.green)}>accepted: Lean sees each list shrink</span></div></In>
    </>
  );
};

// ================================================================ S3-6 Numbers in patterns
const HALVE = ['def halve : Nat → Nat', '  | 0 => 0', '  | 1 => 0', '  | n + 2 => halve n + 1'];
export const F20: React.FC = () => {
  const S = useS();
  const e = useE();
  const cs = 30;
  const w1 = e('17.04s', 18), w2 = e('19.20s', 24);
  const tags = S.on('23.12s') ? 2 : 0;
  const glow = S.on('33.28s') ? S.lin('33.28s', 10) : 0;
  return (
    <>
      <H color={C.violet} at="0.30s">Numbers in patterns</H>
      <In at="0.30s" x={100} y={250} w={1700} from="fade" out="7.12s"><div style={txt(38, 600, C.dim)}>numbers can be matched with numerals and <span style={{fontFamily: MONO, color: C.text}}>+</span>, as lists are with square brackets</div></In>
      <LeanCard x={100} y={240} w={680} s={cs} at="7.12s" lines={['def even (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => not (even k)']} />
      <Lit x={100} y={240} s={cs} n={3} a={4} b={12} at="9.20s" c={C.violet} />
      <Lit x={100} y={240} s={cs} n={4} a={4} b={12} at="9.20s" c={C.violet} />
      <LeanCard x={100} y={480} w={680} s={cs} at="12.88s" lines={['def even : Nat → Bool', '  | 0 => true', '  | n + 1 => not (even n)']} />
      <Lit x={100} y={480} s={cs} n={2} a={4} b={5} at="12.88s" c={C.gold} />
      <Lit x={100} y={480} s={cs} n={3} a={4} b={9} at="12.88s" c={C.gold} />
      <LeanCard x={100} y={680} w={680} s={cs} at="24.72s" lines={HALVE} hl={[{at: '29.44s', a: 2, b: 3, c: C.gold}, {at: '33.28s', a: 4, b: 4, c: C.gold}]} />
      {/* page cord, one turn per successor */}
      <Svg>
        {S.on('14.96s') ? <CordBlock x={1150} y={430} turns={w1} label={w1 > 0.5 ? 'n + 1' : undefined} tags={tags ? 1 : 0} o={S.lin('14.96s', 10)} w={140} h={140} /> : null}
        {S.on('19.20s') ? <CordBlock x={1530} y={430} turns={2 * w2} label="n + 2" tags={tags} o={S.lin('19.20s', 10)} w={140} h={140} glow={glow} /> : null}
      </Svg>
      {S.on('14.96s') ? <Illus x={1080} y={600} at="14.96s" t="page cord: illustration" /> : null}
      <In at="17.04s" x={1000} y={680} w={820} from="fade"><div style={{...txt(32, 600, C.dim), whiteSpace: 'normal'}}><span style={{fontFamily: MONO, color: C.text}}>n + 1</span>: one successor wrapped round <span style={{fontFamily: MONO, color: C.gold}}>n</span>; <span style={{fontFamily: MONO, color: C.text}}>n + 2</span>: two</div></In>
      <In at="23.12s" x={1000} y={760} w={820} from="fade"><div style={{...txt(32, 600, C.dim), whiteSpace: 'normal'}}>Lean turns the notation back into successors</div></In>
      <In at="34.20s" x={1000} y={860} w={820} from="up"><div style={txt(34, 700, C.text)}><L t="halve n + 1" s={34} /> <span style={{color: C.dim}}>means</span> <L t="(halve n) + 1" s={34} /></div></In>
    </>
  );
};

// ================================================================ S3-7 Your turn: halve 5 (pause beat)
export const F21: React.FC = () => {
  const S = useS();
  const e = useE();
  const q = S.on('s1') ? S.ease('s1', 14, 7) : 0;
  const qOut = e('s2', 12, 4);
  const LX = 820, LY = 270;
  const rungs = [
    {t: <span style={{padding: '2px 8px', borderRadius: 8, background: rgba(C.gold, 0.2 * e('s2', 10)), boxShadow: `0 0 ${20 * e('s2', 10)}px ${rgba(C.gold, 0.5)}`}}>{L({t: 'halve 5', s: 44})}</span>, at: 's2'},
    {t: L({t: 'halve 3 + 1', s: 44}), at: '12.36s'},
    {t: L({t: '(halve 1 + 1) + 1', s: 44}), at: '17.68s'},
    {t: L({t: '(0 + 1) + 1', s: 44}), at: '21.48s'},
    {t: <span style={{display: 'inline-flex', alignItems: 'center', gap: 20}}>{L({t: '2', s: 44})}{S.on('23.72s') ? <Mark s={48} /> : null}</span>, at: '23.72s'},
  ];
  const slug = (k: number, key: string) => {
    if (!S.on(key)) return null;
    const p = S.ease(key, 16);
    const st = e('23.72s', 14);
    return <div key={k} style={{position: 'absolute', left: lerp(LX + 300, 1560, p), top: lerp(LY + (k + 1) * 70, 420 + k * 76, p) + st * (k ? -38 : 38) * 0, opacity: 1 - st, padding: '6px 18px', borderRadius: 8, background: rgba(C.gold, 0.22), border: `2.5px solid ${C.gold}`, ...txt(36, 800, C.gold, true)}}>+1</div>;
  };
  const merged = e('23.72s', 14);
  const par = e('31.00s', 12);
  return (
    <>
      <H color={C.gold} at="0.20s">Your turn: halve 5</H>
      <LeanCard x={100} y={270} w={600} s={30} at="0.44s" lines={HALVE} />
      {q > 0 && qOut < 1 ? (
        <div style={{position: 'absolute', left: 760, top: 360, width: 900, textAlign: 'center', opacity: Math.min(1, q * 1.5) * (1 - qOut), transform: `scale(${0.9 + 0.1 * q})`}}>
          <L t="#eval halve 5" s={84} />
          <div style={{...txt(48, 800, C.gold), marginTop: 26}}>Your turn.</div>
          <div style={{...txt(32, 600, C.dim), marginTop: 10, opacity: e('3.76s', 10)}}>what is halve of five?</div>
        </div>
      ) : null}
      <Ring x={1760} y={190} />
      {S.on('s2') ? <Ladder x={LX - 60} y={LY} s={44} gap={1.6} w={900} rungs={rungs} /> : null}
      {slug(0, '12.36s')}{slug(1, '17.68s')}
      {merged > 0 ? <div style={{position: 'absolute', left: 1560, top: 450, opacity: merged, padding: '10px 26px', borderRadius: 10, background: rgba(C.gold, 0.25), border: `3px solid ${C.gold}`, ...txt(48, 800, C.gold, true)}}>2</div> : null}
      {S.on('12.36s') ? <Illus x={1480} y={620} at="12.36s" t="margin slugs: illustration" /> : null}
      <In at="24.44s" x={LX - 60} y={720} w={1000} from="up">
        <div style={{...txt(48, 700, C.text, true), display: 'flex', alignItems: 'center'}}>
          <span style={{color: C.gold, opacity: par, width: 29 * par, overflow: 'hidden', display: 'inline-block'}}>(</span>{L({t: 'halve n', s: 48})}<span style={{color: C.gold, opacity: par, width: 29 * par, overflow: 'hidden', display: 'inline-block'}}>)</span>{L({t: ' + 1', s: 48})}
        </div>
      </In>
      <Cap at="31.00s" x={LX - 60} y={820} w={1000} left c={C.dim} s={36}>a function call binds more tightly than +</Cap>
    </>
  );
};

// ================================================================ S3-8 Keep the number on the right
export const F22: React.FC = () => {
  const S = useS();
  const e = useE();
  const cs = 32;
  const un1 = e('22.96s', 16), un2 = e('22.96s', 16, 18);
  const shake = S.on('28.40s') ? S.lin('28.40s', 18) : 0;
  return (
    <>
      <H color={C.red} at="0.30s">Keep the number on the right</H>
      <LeanCard x={100} y={250} w={640} s={cs} at="2.04s" lines={['def halve : Nat → Nat', '  | 0 => 0', '  | 1 => 0', '  | 2 + n => halve n + 1']} />
      <Lit x={100} y={250} s={cs} n={4} a={4} b={9} at="3.96s" c={C.red} />
      <In at="2.04s" x={100} y={510} w={640} from="fade"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>addition is commutative, so why not <span style={{fontFamily: MONO, color: C.text}}>2 + n</span>?</div></In>
      <Nope x={800} y={250} w={1020} s={25} at="6.48s" msg={['Invalid pattern(s): `n` is an explicit pattern variable,', 'but it only occurs in positions that are inaccessible', 'to pattern matching:', '.(Nat.add 2 n)']} />
      {S.on('10.88s') ? <div style={{position: 'absolute', left: 800 + 2.5 + 25 * 0.7 - 6, top: 250 + 2.5 + 10 + 28 + 6 + 3 * 36.25 - 1, width: 14 * 15 + 12, height: 38, borderRadius: 6, border: `3px dotted ${C.gold}`, opacity: S.lin('10.88s', 8)}} /> : null}
      {/* unwinding the cord */}
      <Svg>
        {S.on('16.80s') ? <CordBlock x={420} y={720} turns={2 - un1 - un2} label={un2 >= 1 ? 'n' : 'n + 2'} o={S.lin('16.80s', 10)} w={150} h={150} /> : null}
        {S.on('26.28s') ? <CordBlock x={1300} y={720} turns={0} sealed inner="Nat.add 2 n" label="2 + n" o={S.lin('26.28s', 10)} w={260} h={150} shake={shake} /> : null}
      </Svg>
      {S.on('20.40s') && !S.on('22.96s') ? <div style={{position: 'absolute', left: 420 + 50, top: 820, width: 40, height: 44, borderRadius: 8, border: `3px solid ${C.gold}`, opacity: S.lin('20.40s', 8)}} /> : null}
      {S.on('16.80s') ? <Illus x={300} y={900} at="16.80s" t="page cord: illustration" /> : null}
      <In at="16.80s" x={620} y={600} w={400} from="fade"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>the <span style={{fontFamily: MONO, color: C.text}}>+</span> in a pattern writes successors; the literal on the right counts them</div></In>
      <In at="24.80s" x={620} y={760} w={420} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 14}}><Mark s={48} /><span style={{...txt(30, 700, C.green), whiteSpace: 'normal'}}>Lean peels two successors and finds n</span></div></In>
      <In at="28.40s" x={1480} y={690} w={360} from="pop"><div style={{display: 'flex', alignItems: 'center', gap: 14}}><Mark ok={false} s={48} /><span style={{...txt(30, 700, C.red), whiteSpace: 'normal'}}>nothing to peel</span></div></In>
      <In at="28.40s" x={100} y={950} w={1720} from="up"><div style={{textAlign: 'center', padding: '10px 0', borderRadius: 12, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.6)}`, ...txt(34, 700, C.text)}}>in a pattern, the number goes on the right: <span style={{fontFamily: MONO, color: C.gold}}>n + 2</span></div></In>
    </>
  );
};

// ================================================================ S3-9 if let: when one constructor matters
export const F23: React.FC = () => {
  const S = useS();
  const e = useE();
  const IX = 100, IY = 260, is = 32;
  const MX = 820, MY = 250, ms = 27;
  const v0 = S.at('12.08s'), v1 = S.at('14.88s');
  const vOn = S.f >= v0 && S.f <= v1;
  const vc = Math.min(clamp01((S.f - v0) / 18), clamp01((v1 - S.f) / 14));
  const st = tok(IX, IY, is, 3, 4, 30);
  const arc = e('17.28s', 20);
  const us = tok(MX, MY, ms, 4, 4, 5);
  const others = [2, 4, 5].map(n => tok(IX, IY, is, n, 4, 14));
  return (
    <Fx x={0} y={0} w={1920} h={1080} effects={vOn && vc > 0.001 ? [vignette({amount: clamp01(0.95 * vc), radius: clamp01(lerp(0.75, 0.1, vc)), feather: clamp01(lerp(0.35, 0.2, vc)), roundness: 1, center: [(st.x + 220) / 1920, (st.y + st.h / 2) / 1080]})] : []}>
      <H color={C.violet} at="0.30s">if let: when one constructor matters</H>
      <LeanCard x={IX} y={IY} w={640} s={is} at="3.36s" lines={['inductive Inline : Type where', '  | lineBreak', '  | string : String → Inline', '  | emph : Inline → Inline', '  | strong : Inline → Inline']} />
      {[[2, 4, 13, '6.32s'], [3, 4, 10, '7.44s'], [4, 4, 8, '8.88s'], [5, 4, 10, '9.84s']].map(([n, a, b, k], i) => <Lit key={i} x={IX} y={IY} s={is} n={n as number} a={a as number} b={b as number} at={k as string} out="11.52s" c={C.violet} />)}
      <Lit x={IX} y={IY} s={is} n={3} a={4} b={10} at="11.52s" c={C.green} />
      <LeanCard x={MX} y={MY} w={1000} s={ms} at="14.88s" lines={['def Inline.string? (inline : Inline) : Option String :=', '  match inline with', '  | Inline.string s => some s', '  | _ => none']}
        marks={[{at: '26.28s', line: 3, a: 18, b: 19, c: C.gold}, {at: '26.28s', line: 3, a: 28, b: 29, c: C.gold}]} />
      <Lit x={MX} y={MY} s={ms} n={4} a={4} b={13} at="17.28s" out="s2" c={C.slate} />
      {arc > 0 ? (
        <Svg>
          {others.map((t, i) => <path key={i} d={`M${us.x},${us.y + us.h / 2} C${us.x - 200},${us.y + 160} ${IX + 760},${t.y + t.h / 2 + 30} ${IX + 646},${t.y + t.h / 2}`} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 7" opacity={arc * (1 - 0.6 * e('s2', 10))} />)}
        </Svg>
      ) : null}
      <LeanCard x={MX} y={MY + 230} w={1000} s={ms} at="19.84s" lines={['def Inline.string? (inline : Inline) : Option String :=', '  if let Inline.string s := inline then', '    some s', '  else none']}
        marks={[{at: '26.28s', line: 2, a: 23, b: 24, c: C.gold}, {at: '26.28s', line: 3, a: 9, b: 10, c: C.gold}]} />
      <Lit x={MX} y={MY + 230} s={ms} n={4} a={2} b={11} at="28.88s" c={C.violet} />
      <Cap at="33.52s" x={MX} y={MY + 450} w={1000} left c={C.violet} s={36}>a pattern let, with an else</Cap>
      <LeanCard x={IX} y={620} w={640} s={27} at="37.04s" lines={['#eval (Inline.string "hi").string?', {t: '#eval Inline.lineBreak.string?', at: '39.32s'}]} />
      <Info x={IX} y={760} w={400} s={30} at="37.04s" lines={['some "hi"', {t: 'none', at: '39.32s'}]} />
    </Fx>
  );
};
