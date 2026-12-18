// Editions: every six weeks (a strip of releases), every three years or so (a mosaic resolves into a volume), the edition key.
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {pixelate} from '@remotion/effects/pixelate';
import {C, FONT, H, Svg, useS, rgba, rnd} from '../kit';
import {Fx, Illus, Lab} from '../motifs';
import {Volume, Plank, Bookmark, bookmarkTop, BOOKMARK_L, Toml, tomlY, shelfGeom, shelfWidth, ED, mono, lerp, cl01, smooth, path, mix, wrap} from '../world';
import {CARGO_NEW_TOML, NO_EDITION_WARN} from '../code';

// ------------------------------------------------------------------ S0501 Every six weeks
const P = 200, TW = 160, TH = 104, LAST = 21; // tag i is release 1.(10+i); 1.31 is i = 21
const ver = (i: number) => `1.${10 + i}`;
/** One release tag: the version and one short line. */
const Tag: React.FC<{x: number; y: number; i: number; o?: number; hl?: number}> = ({x, y, i, o = 1, hl = 0}) => (
  <div style={{position: 'absolute', left: x - TW / 2, top: y, width: TW, height: TH, borderRadius: 12, background: '#222936', border: `2px solid ${rgba(mix(C.slate, C.blue, hl), 0.6 + 0.4 * hl)}`, boxShadow: '0 8px 18px rgba(0,0,0,0.4)', opacity: o}}>
    <div style={{position: 'absolute', left: 14, top: 10, width: 14, height: 14, borderRadius: 7, border: `3px solid ${rgba(C.slate, 0.8)}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.text}}>{ver(i)}</div>
    <div style={{position: 'absolute', left: 30, top: 74, width: 40 + 60 * rnd('tag' + i), height: 7, borderRadius: 4, background: rgba(C.blue, 0.6)}} />
  </div>
);
/** How far the strip has moved, in tags: still, up to speed on "six", steady, then slowing on "hard" to stop with 1.31 centred. */
const useStrip = () => {
  const S = useS();
  const a = S.at('six'), h = S.at('hard'), R = 15, D = 60;
  const v0 = LAST / (R / 2 + (h - a - R) + D / 2);
  const f = S.f;
  let s: number;
  if (f < a) s = 0;
  else if (f < a + R) s = v0 * (f - a) ** 2 / (2 * R);
  else if (f < h) s = v0 * R / 2 + v0 * (f - a - R);
  else if (f < h + D) { const t = f - h; s = v0 * R / 2 + v0 * (h - a - R) + v0 * (t - t * t / (2 * D)); }
  else s = LAST;
  return {s: Math.min(s, LAST), stop: h + D};
};
const MASK = (w: number, e: number, pad: number) => `linear-gradient(90deg, transparent ${pad}px, #000 ${pad + e}px, #000 ${w - pad - e}px, transparent ${w - pad}px)`;
export const S0501: React.FC = () => {
  const S = useS();
  const {s, stop} = useStrip();
  const n = Math.floor(s), fr = s - n;
  // the strip is drawn wider than the frame, so the band uvTranslate leaves empty is always off screen
  const FW = 2200, FX0 = -140, CXF = 960 - FX0;
  const bx = S.ease('six', 14, 20) * (1 - S.lin('add', 10));
  const add = S.ease('add', 20, 4) * (1 - S.lin(stop, 10));
  const held = S.ease(stop, 14);
  // the other languages: a few big releases, drifting slowly
  const big = S.on('other') ? S.ease('other', 16) : 0;
  const q = path(S.f, [[S.at('other'), 0], [S.at('hard', 60), 1.35]]);
  return (<>
    <H at="now">Every six weeks</H>
    <Lab x={100} y={266} s={30} c={C.text} o={S.ease('six', 12)}>Rust: a release every six weeks</Lab>
    <Lab x={1240} y={270} s={26} c={C.teal} o={S.ease('smaller', 12)}>smaller changes, more often</Lab>
    <div style={{position: 'absolute', left: FX0, top: 320, width: FW, height: TH + 36, WebkitMaskImage: MASK(FW, 200, 200), maskImage: MASK(FW, 200, 200)}}>
      <Fx x={0} y={0} w={FW} h={TH + 36} effects={[uvTranslate({u: -fr * P / FW, v: 0})]}>
        {Array.from({length: 14}, (_, j) => n - 6 + j).filter(i => i >= -10 && i <= LAST).map(i => <Tag key={i} x={CXF + (i - n) * P} y={16} i={i} hl={i === LAST ? held : 0} />)}
      </Fx>
    </div>
    {/* six weeks between neighbours */}
    {bx > 0 ? <Svg><path d={`M960,${460 + 8} v14 H1160 v-14`} stroke={C.slate} strokeWidth={3} fill="none" opacity={bx} /></Svg> : null}
    <Lab x={960} y={488} w={200} center s={24} c={C.dim} o={bx}>six weeks</Lab>
    {/* all those small changes add up */}
    {add > 0 ? <Svg><path d={`M${960 - 760 * add},468 v14 H${960 + 760 * add} v-14`} stroke={C.blue} strokeWidth={3} fill="none" opacity={add} /></Svg> : null}
    <Lab x={660} y={490} w={600} center s={26} c={C.blue} o={add}>small changes add up</Lab>
    {/* held side by side, two neighbours look almost the same */}
    {held > 0 ? <div style={{position: 'absolute', left: 960 - P - TW / 2 - 16, top: 320, width: P + TW + 32, height: TH + 36, borderRadius: 16, border: `3px dashed ${rgba(C.text, 0.7 * held)}`}} /> : null}
    <Lab x={660} y={476} w={600} center s={26} c={C.text} o={held}>side by side: almost the same</Lab>
    {/* the other languages */}
    <Lab x={100} y={626} s={30} c={C.text} o={big}>other languages: bigger releases, less often</Lab>
    <div style={{position: 'absolute', left: 60, top: 680, width: 1800, height: 220, opacity: big, WebkitMaskImage: MASK(1800, 160, 0), maskImage: MASK(1800, 160, 0)}}>
      {[0, 1, 2, 3].map(k => {
        const x = 900 + (k - 1 - q) * 640;
        return (
          <div key={k} style={{position: 'absolute', left: x - 240, top: 20, width: 480, height: 170, borderRadius: 16, background: '#232633', border: `2px solid ${rgba(C.violet, 0.6)}`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>
            <div style={{position: 'absolute', left: 30, top: 22, fontFamily: mono, fontSize: 52, fontWeight: 700, color: C.text}}>v{k + 2}</div>
            {[0, 1, 2, 3, 4].map(r => <div key={r} style={{position: 'absolute', left: 170, top: 30 + r * 24, width: 120 + 160 * rnd(`big${k}${r}`), height: 8, borderRadius: 4, background: rgba(C.violet, 0.55)}} />)}
          </div>
        );
      })}
    </div>
    <Illus x={1660} y={910} t="illustration" o={S.ease('six', 10, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0502 Every three years or so
const VX = 620, VY = 920, VW = 240, VH = 560, TILE = 40, COLS = VW / TILE, ROWS = VH / TILE;
const FXX = 560, FXY = 320, FXW = 360, FXH = 640;
const tileColour = (k: number) => mix(mix(C.slate, C.blue, rnd('tc' + k)), '#1d2230', 0.25 * rnd('td' + k));
export const S0502: React.FC = () => {
  const S = useS();
  const g = S.at('gathers'), pk = S.at('pkg');
  // block size: up to 96 as the tiles settle, down step by step on "a clear package"
  const UP = [8, 24, 48, 96], DOWN = [96, 64, 40, 24, 12, 6, 1];
  let bs = 1;
  if (S.f >= g - 24 && S.f < pk) bs = UP[Math.min(3, Math.floor((S.f - (g - 24)) / 6))];
  else if (S.f >= pk) { const i = Math.floor((S.f - pk) / 9); bs = i < DOWN.length ? DOWN[i] : 1; }
  const vol = smooth(S.lin('gathers', 16, 4)); // the volume replaces the tiles while the blocks hide it
  const tiles = Array.from({length: COLS * ROWS}, (_, k) => {
    const st = 4 + k * 0.7, t = smooth(S.lin('so', 30, st));
    // where it starts: one of the strip's tags (1.31 centred, older to the left), then tags off to the left
    const i = LAST - k, sx = 960 + (i - LAST) * P, sy = 336;
    const tx = VX + (k % COLS) * TILE, ty = VY - VH + Math.floor(k / COLS) * TILE;
    return {k, i, t, x: lerp(sx - TW / 2, tx, t), y: lerp(sy, ty, t), w: lerp(TW, TILE, t), h: lerp(TH, TILE, t)};
  });
  const drawTile = (tl: typeof tiles[number], ox: number, oy: number) => (
    <div key={tl.k} style={{position: 'absolute', left: tl.x - ox, top: tl.y - oy, width: tl.w, height: tl.h, borderRadius: lerp(12, 3, tl.t), background: mix('#222936', tileColour(tl.k), tl.t), border: `${lerp(2, 1, tl.t)}px solid ${rgba(C.slate, 0.6 * (1 - tl.t) + 0.25)}`, overflow: 'hidden'}}>
      {tl.t < 0.6 && tl.i >= -10 ? <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.text, opacity: 1 - tl.t / 0.6}}>{ver(tl.i)}</div> : null}
    </div>
  );
  const write = (cue: string) => cl01(S.lin(cue, 26, 4));
  const fan = S.ease('diff', 20);
  const LINES: [string, string, string, string][] = [['users', 'people who use Rust', 'one package', C.blue], ['non', 'people who don\'t', 'worth another look', C.teal], ['makers', 'the project', 'a rallying point', C.gold]];
  const tag = S.sp('ships', 0, {damping: 9});
  return (<>
    <H at="so">Every three years or so</H>
    <Lab x={100} y={226} s={30} c={C.text} o={S.ease('so', 12, 10)}>an edition: every three years or so</Lab>
    {/* tiles still flying sit outside the pixelated box; landed ones inside it */}
    {vol < 1 ? tiles.filter(tl => tl.t < 1).map(tl => drawTile(tl, 0, 0)) : null}
    {S.on('pkg', 30) ? <Svg><Plank x={VX - 50} y={VY} w={VW + 100} s={0.9} /></Svg> : null}
    <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={bs > 1 ? [pixelate({blockSize: bs})] : []}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - vol}}>{tiles.filter(tl => tl.t >= 1).map(tl => drawTile(tl, FXX, FXY))}</div>
      {vol > 0 ? <svg width={FXW} height={FXH} style={{position: 'absolute', inset: 0, opacity: vol}}><Volume x={VX - FXX} y={VY - FXY} w={VW} h={VH} year={2018} /></svg> : null}
    </Fx>
    {/* it ships in an ordinary release */}
    {S.on('ships') ? <>
      <Svg><path d={`M${VX + 30},${VY - VH + 30} Q${VX - 60},${VY - VH + 40} ${VX - 150 + 10 * Math.sin(S.f / 9) * (1 - tag)},${VY - VH + 150}`} stroke={C.dim} strokeWidth={2.5} fill="none" opacity={cl01(tag * 2)} /></Svg>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `rotate(${(1 - tag) * 14}deg)`, transformOrigin: `${VX - 150}px ${VY - VH + 150}px`}}>
        <Tag x={VX - 150} y={VY - VH + 150} i={LAST} o={cl01(tag * 2)} hl={1} />
      </div>
      <Lab x={VX - 300} y={VY - VH + 270} w={300} center s={24} c={C.dim} o={S.ease('ships', 12, 16)}>shipped in an ordinary<br />six-week release</Lab>
    </> : null}
    {/* three groups, three meanings */}
    <Svg>
      {LINES.map((_, i) => { const y = 470 + i * 150; return <path key={i} d={`M${VX + VW + 20},${VY - VH / 2} C${VX + VW + 120},${VY - VH / 2} ${1000},${y} ${1060},${y}`} stroke={rgba(C.slate, 0.7)} strokeWidth={2.5} fill="none" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - cl01(fan * 1.4 - i * 0.2)} />; })}
    </Svg>
    {LINES.map(([cue, who, what, c], i) => {
      const p = write(cue), y = 470 + i * 150;
      return (
        <div key={cue} style={{position: 'absolute', left: 1080, top: y - 50, width: 760, clipPath: `inset(0 ${100 - p * 100}% 0 0)`}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: c}}>{who}</div>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, marginTop: 4}}>{what}</div>
        </div>
      );
    })}
  </>);
};

// ------------------------------------------------------------------ S0503 The edition key
const SS = 1.15, SHX = 100, SHY = 850;
const VOLS = shelfGeom(SHX, SHY, SS);
const TOML = CARGO_NEW_TOML.split('\n'), EL = 3, TX = 1190, TY = 330, TS = 30;
const WARN = wrap(NO_EDITION_WARN, 46).split('\n');
export const S0503: React.FC = () => {
  const S = useS();
  const k = S.at('key'), m = S.at('missing');
  const v24 = VOLS[3], v15 = VOLS[0];
  // the bookmark: lifted off the card, carried and turned upright over 2024, slid in; later out, along, into 2015
  const fly = smooth(S.lin('key', 28, 12));
  const depth = path(S.f, [[k + 40, 0], [k + 56, 1], [m + 8, 1], [m + 24, 0], [m + 62, 0], [m + 78, 1]]);
  const cx = path(S.f, [[m + 24, v24.cx], [m + 62, v15.cx]]);
  const vol = S.f < m + 40 ? v24 : v15;
  const top = bookmarkTop({...vol, cx}, depth, SS);
  const L = BOOKMARK_L * SS;
  // the line on the card: its centre, where the slip starts flat
  const lx = TX + 32 + 8 * TS * 0.6, ly = tomlY(TY, TS, EL) + TS * 0.75;
  const fx = lerp(lx, cx, fly), fy = lerp(ly, top + L / 2, fly), rot = lerp(-90, 0, fly);
  const inShelf = S.on('key', 40);
  const del = S.lin('missing', 14);
  const gone = smooth(S.lin('missing', 16, 14));
  const text = S.f < m + 20 ? 'edition = "2024"' : 'no edition key';
  const slip = S.on('key', 10) ? (
    <g transform={`translate(${fx - cx},${fy - (top + L / 2)}) rotate(${rot} ${cx} ${top + L / 2})`}>
      <Bookmark cx={cx} top={top} s={SS} text={text} color={S.f < m + 20 ? C.gold : C.slate} />
    </g>
  ) : null;
  const glow = (i: number) => (S.on('list', i * 18) ? Math.max(0.25, 1 - S.lin('list', 30, i * 18 + 10)) : 0) * (S.on('key', 56) ? 0 : 1);
  const tagIn = S.sp('warns', 0, {damping: 8});
  const btop = bookmarkTop(v15, 1, SS);
  const TGX = 380, TGY = 226;
  return (<>
    <H at="four">The edition key</H>
    <Svg>
      <Plank x={SHX} y={SHY} w={shelfWidth(SS)} s={SS} />
      {inShelf ? slip : null}
      {VOLS.map((v, i) => <Volume key={v.year} x={v.x} y={v.y} w={v.w} h={v.h} year={v.year} glow={Math.max(glow(i), i === 3 ? S.ease('def', 14, 40) : 0, i === 0 ? S.ease('uses', 14) * (1 - S.lin('warns', 20)) : 0)} />)}
      {!inShelf ? slip : null}
    </Svg>
    <Toml lines={TOML} x={TX} y={TY} w={560} s={TS} o={S.ease('key', 12, -10)} lineStyle={i => i === EL ? {opacity: (S.on('key', 10) && !S.on('key', 40) ? 0.35 : 1) * (1 - gone), background: S.on('key') ? rgba(C.gold, 0.18 * S.ease('key', 8) * (1 - gone)) : undefined, textDecoration: del > 0 ? 'line-through' : undefined, textDecorationColor: C.red, textDecorationThickness: 3} : i > EL ? {transform: `translateY(${-gone * TS * 1.5}px)`} : undefined} />
    <Lab x={TX} y={TY + 46 + 44 + 6 * TS * 1.5 + 16} s={26} c={C.dim} o={S.ease('new', 12) * (1 - S.lin('missing', 10))}><span style={{fontFamily: mono, color: C.text}}>cargo new</span> writes the newest</Lab>
    <Lab x={TX} y={TY + 46 + 44 + 6 * TS * 1.5 + 16} s={26} c={C.red} o={S.ease('missing', 12, 6)}>key missing</Lab>
    <Lab x={TX} y={TY + 46 + 44 + 6 * TS * 1.5 + 64} w={560} s={28} c={C.text} o={S.ease('uses', 14, 10)}>no key: Rust uses 2015,<br />for backward compatibility</Lab>
    {/* the warning, a tag on a string from the bookmark */}
    {S.on('warns') ? <>
      <Svg><path d={`M${v15.cx + 6},${btop + 14} Q${(v15.cx + TGX) / 2},${btop - 30} ${TGX + 10},${TGY + 40}`} stroke={C.dim} strokeWidth={2.5} fill="none" opacity={cl01(tagIn * 2)} /></Svg>
      <div style={{position: 'absolute', left: TGX, top: TGY, padding: '14px 22px 14px 40px', borderRadius: '10px 18px 18px 10px', background: '#2c2118', border: `3px solid ${C.orange}`, boxShadow: '0 12px 26px rgba(0,0,0,0.5)', transformOrigin: `10px 40px`, transform: `rotate(${(1 - tagIn) * -10}deg)`, opacity: cl01(tagIn * 2), fontFamily: mono, fontSize: 22, lineHeight: '32px', whiteSpace: 'pre', color: C.text}}>
        <div style={{position: 'absolute', left: 12, top: 32, width: 14, height: 14, borderRadius: 7, border: `3px solid ${C.dim}`}} />
        {WARN.map((l, i) => <div key={i}>{l.split(/(`2015`|`2024`|warning)/).map((p, j) => <span key={j} style={{color: p === 'warning' ? C.orange : undefined, fontWeight: p === 'warning' ? 700 : undefined, background: p === '`2015`' ? rgba(C.slate, 0.5 * S.ease('def', 10)) : p === '`2024`' ? rgba(C.gold, 0.35 * S.ease('def', 10, 40)) : undefined, borderRadius: 4}}>{p}</span>)}</div>)}
      </div>
    </> : null}
  </>);
};
