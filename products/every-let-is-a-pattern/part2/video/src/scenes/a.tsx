// "Cold open".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {paintRust} from '../rustkit';
import {Illus} from '../motifs';
import {Template, tplGeom, sockAt, Tile, tileW, seat, type Part} from '../template';
import {Book, Pen, CodeLines, INK, WOOD, WOOD_D, cl01, lerp, smooth, path, mono, colX, rowY} from '../world';
import {P_LET, MSG_LET, SHORT_LET} from '../code';

// ------------------------------------------------------------------ S0002 Title: written across a scorebook's columns
const BX = 140, BY = 150, BW = 1640, BH = 780;
const COLS: [string, number][] = [['over', 330], ['bowler', 380], ['runs', 420], ['extras', 330]];
const TX0 = 90, TY0 = 66, HEAD = 26 * 2.1, ROWS = [62, 62, 214, 62, 62];
const colMid = (i: number) => TX0 + COLS.slice(0, i).reduce((a, c) => a + c[1], 0) + COLS[i][1] / 2;
const rowTop = (i: number) => TY0 + HEAD + ROWS.slice(0, i).reduce((a, b) => a + b, 0);
// the title row's words, and the earlier rows' small entries (a scorer's marks: over, balls, runs, extras)
const WORDS = ['Take', 'It', 'Apart', '—'];
const MARKS = [['1', '•  •  1  •  4  •', '5', '–'], ['2', '•  2  •  •  1  W', '3', '1']];
const TS = 132, WW = (w: string) => w.length * TS * 0.56;

export const Table: React.FC<{light?: number}> = ({light = 1}) => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${WOOD} 0%, #5a3b26 55%, ${WOOD_D} 100%)`, opacity: light}}>
    {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * 124 + 40, height: 3, background: 'rgba(0,0,0,0.22)'}} />)}
    {Array.from({length: 26}, (_, i) => <div key={'g' + i} style={{position: 'absolute', left: ((i * 397) % 1900), top: (i * 131) % 1060, width: 180 + (i * 53) % 220, height: 2, background: 'rgba(255,220,180,0.06)', borderRadius: 2}} />)}
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, rgba(255,226,170,0.16), transparent 62%), radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)'}} />
  </div>
);

export const S0002: React.FC = () => {
  const S = useS();
  const t0 = S.at('title', -2), sub0 = S.at('sub', 2);
  // each word: [start, end] frames of its stroke
  const span = WORDS.map((w, i) => { const a = t0 + i * 13; return [a, a + (i === 3 ? 7 : 6 + w.length * 2)]; });
  const wordP = (i: number) => cl01((S.f - span[i][0]) / (span[i][1] - span[i][0]));
  const subText = 'destructuring, ignoring, guards and bindings';
  const subW = subText.length * 46 * 0.5, subX = (BW - subW) / 2, subY = 690;
  const subP = cl01((S.f - sub0) / 46);
  // the nib: on the line while writing, lifted (and moving) between words
  const baseY = rowTop(2) + ROWS[2] * 0.72;
  const wordX = (i: number) => colMid(i) - WWd(i) / 2;
  function WWd(i: number) { return i === 3 ? 120 : WW(WORDS[i]); }
  let nx = wordX(0) - 60, ny = baseY - 140, lift = 1;
  for (let i = 0; i < 4; i++) {
    if (S.f >= span[i][0] && S.f < span[i][1]) { const p = wordP(i); nx = wordX(i) + p * WWd(i); ny = baseY - 34 - 30 * Math.abs(Math.sin((S.f - span[i][0]) * 1.1)); lift = 0; }
    else if (i < 3 && S.f >= span[i][1] && S.f < span[i + 1][0]) { const p = smooth((S.f - span[i][1]) / (span[i + 1][0] - span[i][1])); nx = lerp(wordX(i) + WWd(i), wordX(i + 1), p); ny = baseY - 40 - 50 * Math.sin(p * Math.PI); lift = Math.sin(p * Math.PI); }
  }
  if (S.f >= span[3][1]) {
    if (S.f < sub0) { const p = smooth((S.f - span[3][1]) / Math.max(1, sub0 - span[3][1])); nx = lerp(wordX(3) + 120, subX, p); ny = lerp(baseY - 40, subY - 18, p) - 60 * Math.sin(p * Math.PI); lift = Math.sin(p * Math.PI); }
    else if (subP < 1) { nx = subX + subP * subW; ny = subY - 14 - 12 * Math.abs(Math.sin((S.f - sub0) * 1.3)); lift = 0; }
    else { const p = smooth((S.f - sub0 - 46) / 18); nx = subX + subW + 40 * p; ny = subY - 14 - 30 * p; lift = p; }
  }
  const arrive = smooth(S.lin(0, 18));
  const uid = React.useId().replace(/[^a-z0-9]/gi, '');
  return (<>
    <Table />
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - arrive) * 30}px)`, opacity: arrive}}>
      <Book x={BX} y={BY} w={BW} h={BH} cols={COLS} tableX={TX0} tableY={TY0} rows={ROWS} headS={26}>
        {MARKS.map((r, ri) => r.map((m, ci) => <text key={ri + '-' + ci} x={colMid(ci)} y={rowTop(ri) + 44} textAnchor="middle" fontFamily={FONT} fontStyle="italic" fontWeight={600} fontSize={32} fill="#3a4157" opacity={0.85}>{m}</text>))}
        {WORDS.map((w, i) => {
          const p = wordP(i); if (p <= 0) return null;
          const x = wordX(i);
          return (
            <g key={w}>
              <clipPath id={uid + 'tw' + i}><rect x={x - 10} y={rowTop(2)} width={(WWd(i) + 30) * p} height={ROWS[2]} /></clipPath>
              <text x={i === 3 ? x : colMid(i)} y={baseY} textAnchor={i === 3 ? 'start' : 'middle'} clipPath={`url(#${uid}tw${i})`} fontFamily={FONT} fontStyle="italic" fontWeight={800} fontSize={i === 3 ? 90 : TS} fill={INK} letterSpacing={-2}>{w}</text>
            </g>);
        })}
        {subP > 0 ? <>
          <clipPath id={uid + "tsub"}><rect x={subX - 6} y={subY - 60} width={(subW + 20) * subP} height={90} /></clipPath>
          <text x={subX} y={subY} clipPath={`url(#${uid}tsub)`} fontFamily={FONT} fontStyle="italic" fontWeight={600} fontSize={46} fill="#30405f">{subText}</text>
        </> : null}
        {S.f >= t0 - 14 ? <Pen x={nx} y={ny - 10 * lift} a={-4} s={1.05} o={cl01((S.f - t0 + 14) / 10)} /> : null}
      </Book>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0001 Getting the pieces out
// A value written as its own text, its numbers as small gold tiles, with a frame round each layer.
type Tok = {t: string} | {tile: string} | {gap: number};
const VS = 48, VCW = VS * 0.6, TS0 = 0.72;
const layout = (x0: number, toks: Tok[]) => {
  let x = x0; const at: {x: number; w: number; tok: Tok}[] = [];
  toks.forEach(k => { const w = 't' in k ? k.t.length * VCW : 'tile' in k ? tileW(k.tile) * TS0 + 10 : k.gap; at.push({x, w, tok: k}); x += w; });
  return {at, end: x};
};
const ValueLine: React.FC<{x0: number; y: number; toks: Tok[]; o?: number; hide?: Record<string, number>}> = ({x0, y, toks, o = 1}) => {
  const L = layout(x0, toks);
  return <>{L.at.map((a, i) => 't' in a.tok ? <div key={i} style={{position: 'absolute', left: a.x, top: y - VS * 0.75, height: VS * 1.5, lineHeight: `${VS * 1.5}px`, fontFamily: mono, fontSize: VS, fontWeight: 600, whiteSpace: 'pre', opacity: o}}>{paintRust(a.tok.t)}</div> : null)}</>;
};
const P_VAL = P_LET.slice(P_LET.indexOf('Point'), -1);                 // Point { x: 0, y: 7 }
const M_VAL = MSG_LET.slice(MSG_LET.indexOf('Message'), -1);           // Message::ChangeColor(Color::Hsv(0, 160, 255))
const PX = 170, PY = 290;
const P_TOKS: Tok[] = [{t: 'Point { x: '}, {tile: '0'}, {t: ', y: '}, {tile: '7'}, {t: ' }'}];
const G = 20, MY = 830;
const M_TOKS: Tok[] = [{t: 'Message::ChangeColor('}, {gap: G}, {t: 'Color::Hsv('}, {gap: G}, {tile: '0'}, {t: ', '}, {tile: '160'}, {t: ', '}, {tile: '255'}, {gap: G}, {t: ')'}, {gap: G}, {t: ')'}];
const TPL: Part[] = ['Point { ', {name: 'x'}, ', ', {name: 'y'}, ' }'];
const TX = 170, TY = 440, TSC = 1;
export const S0001: React.FC = () => {
  const S = useS();
  if (P_TOKS.map(k => 't' in k ? k.t : 'tile' in k ? k.tile : '').join('') !== P_VAL || M_TOKS.map(k => 't' in k ? k.t : 'tile' in k ? k.tile : '').join('') !== M_VAL) throw new Error('S0001 values drifted from code.ts');
  const MX = Math.round(960 - layout(0, M_TOKS).end / 2);
  const P = layout(PX, P_TOKS), M = layout(MX, M_TOKS);
  const tileAt = (L: ReturnType<typeof layout>, v: string, n = 0) => L.at.filter(a => 'tile' in a.tok && a.tok.tile === v)[n];
  // frames: [from token, to token, half-height, colour, cue delay]
  const mFrames: [number, number, number, string][] = [[0, 12, 78, C.teal], [2, 10, 59, C.violet], [4, 8, 40, C.gold]];
  const frameRect = (L: ReturnType<typeof layout>, a: number, b: number, hh: number) => {
    const x0 = a === 0 ? L.at[0].x - 26 : L.at[a - 1].x + L.at[a - 1].w / 2, x1 = b === L.at.length - 1 ? L.at[b].x + L.at[b].w + 26 : L.at[b + 1].x + L.at[b + 1].w / 2;
    return {x: x0, w: x1 - x0, hh};
  };
  const ptO = S.ease('pt', 14), msgO = S.ease('msg', 12);
  const built = (i: number) => S.on('built') ? Math.max(0, Math.sin(cl01((S.f - S.at('built', i * 12)) / 22) * Math.PI)) : 0;
  // the template slides up under the point, then the two numbers drop into its sockets
  const up = smooth(S.lin('out', 22));
  const g = tplGeom(TPL);
  const ty = lerp(1120, TY, up);
  const drops = ['0', '7'].map((v, i) => {
    const a = tileAt(P, v); const from: [number, number] = [a.x + a.w / 2, PY];
    const to = sockAt(g, TX, TY, TSC, i);
    const f0 = S.at('out', 24 + i * 8);
    const lift = smooth(cl01((S.f - f0 + 8) / 8));
    const st = seat(S.f, f0, [from[0], from[1] - 40 * lift], to, 18, TSC);
    return {v, st, f0, lift, sc: S.f < f0 ? TS0 + 0.05 * lift : lerp(TS0, TSC, cl01((S.f - f0) / 18))};
  });
  const lit = Object.fromEntries(drops.map((d, i) => [i, d.st.done]));
  const use = S.on('use') ? 0.35 + 0.65 * Math.max(0, Math.sin(cl01((S.f - S.at('use')) / 24) * Math.PI)) : 0;
  const glow = Object.fromEntries(drops.map((_, i) => [i, use * (1 - S.lin('check', 12))]));
  const chk = S.ease('check', 12);
  const ign = S.ease('ignore', 16);
  const dimOf = (v: string) => v === '160' ? 0.35 * ign : 0.75 * ign;
  const cardO = S.ease('pat', 12);
  const shape = S.ease('shape', 12) * (1 - S.lin('bind', 10)), bind = S.ease('bind', 12);
  const tagPulse = S.on('bind') ? Math.max(0, Math.sin(cl01((S.f - S.at('bind', 6)) / 22) * Math.PI)) : 0;
  const CX = 940, CY = 476, CS = 40;
  return (<>
    <H at="pt">Getting the pieces out</H>
    {/* the point, in its one frame */}
    <Svg>
      {(() => { const r = frameRect(P, 0, P.at.length - 1, 52); const len = 2 * (r.w + 2 * r.hh); return <rect x={r.x} y={PY - r.hh} width={r.w} height={2 * r.hh} rx={18} fill={rgba(C.teal, 0.05)} stroke={C.teal} strokeWidth={3} strokeDasharray={`${len * ptO} ${len}`} opacity={0.9} />; })()}
      {mFrames.map(([a, b, hh, col], i) => { const r = frameRect(M, a, b, hh); const p = S.ease('msg', 14, 6 + i * 8), len = 2 * (r.w + 2 * hh), bl = built(2 - i);
        return p > 0 ? <rect key={i} x={r.x} y={MY - hh} width={r.w} height={2 * hh} rx={14 + i * 2} fill={rgba(col, 0.04 + 0.12 * bl)} stroke={col} strokeWidth={3 + 3 * bl} strokeDasharray={`${len * p} ${len}`} opacity={0.85} /> : null; })}
      {chk > 0 ? (() => { const a = tileAt(M, '160'), cx = a.x + a.w / 2, y0 = MY + 78 + 12; return <g opacity={chk * (1 - 0.4 * ign)}>
        <path d={`M${cx},${y0} V${y0 + 18}`} stroke={C.teal} strokeWidth={3} />
        <circle cx={cx} cy={y0 + 42} r={24} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={3} />
        <path d={`M${cx - 11},${y0 + 42} l7,8 l14,-16`} fill="none" stroke={C.teal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${40 * chk} 40`} />
      </g>; })() : null}
    </Svg>
    <ValueLine x0={PX} y={PY} toks={P_TOKS} o={ptO} />
    <ValueLine x0={MX} y={MY} toks={M_TOKS} o={msgO} />
    {['0', '160', '255'].map((v, i) => { const a = tileAt(M, v); return <Tile key={'m' + v} x={a.x + a.w / 2} y={MY} v={v} s={TS0} o={S.ease('msg', 10, 30 + i * 4)} dim={dimOf(v)} />; })}
    <Illus x={M.end - 150} y={MY + 104} o={ign} />
    {/* the template for Point { x, y } */}
    {up > 0 ? <Template parts={TPL} x={TX} y={ty} s={TSC} lit={lit} glow={glow} /> : null}
    {tagPulse > 0 ? drops.map((_, i) => { const [cx] = sockAt(g, TX, TY, TSC, i); return <div key={'tp' + i} style={{position: 'absolute', left: cx - 50, top: TY + (148 + 10) * TSC - 6, width: 100, height: 56, borderRadius: 14, border: `3px solid ${C.gold}`, opacity: tagPulse * 0.9, boxShadow: `0 0 18px ${rgba(C.gold, 0.6)}`}} />; }) : null}
    {drops.map(d => <Tile key={'p' + d.v} x={d.st.x} y={d.st.y} v={d.v} s={d.sc} lift={S.f < d.f0 ? d.lift : d.st.lift} sx={d.st.sx} sy={d.st.sy} o={ptO} />)}
    {/* the pattern as code */}
    <CodeLines x={CX} y={CY} s={CS} lines={[SHORT_LET]} o={cardO} boxes={[{line: 0, from: 4, to: 18, o: shape, color: C.teal}, {line: 0, from: 12, to: 13, o: bind, color: C.gold}, {line: 0, from: 15, to: 16, o: bind, color: C.gold}]} />
    {shape > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, pointerEvents: 'none'}}><rect x={TX - 10} y={TY - 10} width={g.w * TSC + 20} height={148 * TSC + 20} rx={28} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="10 8" opacity={shape} /></svg> : null}
  </>);
};
