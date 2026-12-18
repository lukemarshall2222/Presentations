// "Cold open": what a server does, and the title.
import React from 'react';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {paintRust} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Browser, browserGeom, Token, ShopFront, FRONT, Interior, Station} from '../shop';
import {mono, lerp, cl01, smooth, path, PAPER, INK} from '../world';
import {R} from '../palette';
import {REQ_CURL, CURL_HTML, REFACTOR_ALL} from '../code';

// ------------------------------------------------------------------ S0001 What a server does
const BX = 100, BY = 270, BW = 760, BH = 540;
const BOX = {x: 1440, y: 400, w: 360, h: 290};
const GX0 = BX + BW, GX1 = BOX.x;                        // the gap between the browser and the server box
const CARD = {x: 900, y: 186, w: 950, h: 808};
const TS = 24, CW = TS * 0.6;                             // tape font size and character width
const TY_REQ = 458, TY_RES = 588;                         // the two tapes' tops
const unq = (l: string) => l.trim().replace(/^"/, '').replace(/",?$/, '');
const REQ = REQ_CURL.split('\n').slice(1, -1).map(unq);
const RESP = CURL_HTML.split('\n').map(l => l.trim());
type Seg = {t: string; x: number; w: number};
const layTape = (ls: string[]) => {
  const segs: Seg[] = []; let x = 14;
  ls.forEach(t => { const w = Math.max(1, t.length) * CW; segs.push({t, x, w}); x += w + CW * 2.4; });
  return {segs, W: x + 6};
};
const REQ_T = layTape([...REQ, '']), RESP_T = layTape(RESP);
const Tape: React.FC<{segs: Seg[]; W: number; left: number; y: number; sweep?: number; gone?: number[]; o?: number}> = ({segs, W, left, y, sweep = -1, gone = [], o = 1}) => (
  <div style={{position: 'absolute', left, top: y, width: W, height: 46, background: PAPER, borderRadius: 4, boxShadow: '0 8px 18px rgba(0,0,0,.45)', borderTop: '2px solid #fffaf0', borderBottom: '2px solid #c9bea5', overflow: 'hidden', opacity: o}}>
    {segs.map((s, i) => (
      <React.Fragment key={i}>
        {gone.includes(i) ? null : <div style={{position: 'absolute', left: s.x, top: 6, fontFamily: mono, fontSize: TS, color: INK, whiteSpace: 'pre', lineHeight: '30px'}}>{s.t}</div>}
        <div style={{position: 'absolute', left: s.x + s.w + CW * 0.6, top: 6, fontFamily: mono, fontSize: TS, color: '#b0883a', lineHeight: '30px'}}>↵</div>
      </React.Fragment>
    ))}
    {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: sweep * (W + 300) - 300, top: 0, width: 300, height: 46, background: `linear-gradient(90deg, transparent, ${rgba(C.gold, 0.6)}, transparent)`}} /> : null}
  </div>
);
const segI = (t: string) => RESP_T.segs.findIndex(s => s.t === t);
const SERIF = '"Times New Roman", Times, serif';
export const S0001: React.FC = () => {
  const S = useS();
  const g = browserGeom(BX, BY, BW, BH);
  const url = '127.0.0.1:7878';
  const typed = S.on('type') ? url.length * S.lin('type', 30, 6) : 0;
  // request tape: out of the window's right edge, across the gap and into the box, until its first line shows
  const rqLeft = lerp(GX0 - REQ_T.W, GX0 + 8, S.ease('req', 54));
  // response tape: out of the box, across, and into the window, until its last line has left the box
  const RES_DUR = 120;
  const rsAt = (f: number) => lerp(GX1, GX1 - RESP_T.W - 8, smooth((f - S.at('back')) / RES_DUR));
  const rsLeft = S.on('back') ? rsAt(S.f) : GX1;
  // the frame each segment's left end reaches the window's edge
  const cross = (i: number) => { const sx = RESP_T.segs[i].x; for (let f = S.at('back'); f < S.at('back') + RES_DUR; f++) if (rsAt(f) + sx <= GX0) return f; return S.at('back') + RES_DUR; };
  const LIFT = [
    {i: segI('HTTP/1.1 200 OK'), to: [GX0 + 22, TY_RES + 66], fs: TS, font: mono, wt: 700, txt: 'HTTP/1.1 200 OK', c: C.green},
    {i: segI('<title>Hello!</title>'), to: [g.tab.x + 26, g.tab.y - 15], fs: 22, font: FONT, wt: 600, txt: 'Hello!', c: C.text},
    {i: segI('<h1>Hello!</h1>'), to: [g.page.x + 24, g.page.y + 34], fs: 60, font: SERIF, wt: 700, txt: 'Hello!', c: '#000'},
    {i: segI('<p>Hi from Rust</p>'), to: [g.page.x + 24, g.page.y + 121], fs: 30, font: SERIF, wt: 400, txt: 'Hi from Rust', c: '#000'},
  ].map(L => ({...L, f0: cross(L.i)}));
  const FL = 22;   // flight length
  const done = (k: number) => S.f >= LIFT[k].f0 + FL;
  const gone = LIFT.filter(L => S.f >= L.f0).map(L => L.i);
  // the server box opens into a code card, scrolls all 37 lines, goes back to the top, and closes again
  const open = S.ease('forty', 18) * (1 - S.ease('crates', 16));
  const rect = {x: lerp(BOX.x, CARD.x, open), y: lerp(BOX.y, CARD.y, open), w: lerp(BOX.w, CARD.w, open), h: lerp(BOX.h, CARD.h, open)};
  const LINES = REFACTOR_ALL.split('\n'), LHs = 30, vis = Math.floor((CARD.h - 74) / LHs);
  const maxScroll = (LINES.length - vis) * LHs;
  const down = path(S.f, [[S.at('forty', 16), 0], [S.at('forty', 56), maxScroll]]);
  const scroll = down * (1 - S.ease('std', 14));
  const count = Math.min(LINES.length, Math.round(vis + down / LHs));
  const stdHl = S.ease('std', 10, 10) * (1 - S.lin('crates', 8));
  const srv = S.ease('server', 12);
  const sweep = S.on('every') ? S.lin('every', 40) : -1;
  const q = S.sp('why', 0, {damping: 16});
  const tapesO = 1 - open;
  return (<>
    <Browser x={BX} y={BY} w={BW} h={BH} url={url} typed={typed} tab={done(1) ? 'Hello!' : S.f >= LIFT[1].f0 ? ' ' : 'New Tab'} page="blank">
      {done(2) ? <div style={{position: 'absolute', left: 24, top: 34, fontFamily: SERIF, fontSize: 60, fontWeight: 700, color: '#000', lineHeight: 1.15, whiteSpace: 'pre'}}>Hello!</div> : null}
      {done(3) ? <div style={{position: 'absolute', left: 24, top: 121, fontFamily: SERIF, fontSize: 30, color: '#000', lineHeight: 1.3, whiteSpace: 'pre'}}>Hi from Rust</div> : null}
    </Browser>
    {/* tapes, clipped to the gap */}
    <div style={{position: 'absolute', left: GX0, top: TY_REQ - 20, width: GX1 - GX0, height: 200, overflow: 'hidden', opacity: tapesO}}>
      <div style={{position: 'absolute', left: -GX0, top: -(TY_REQ - 20), width: 1920, height: 1080}}>
        {S.on('req') ? <Tape {...REQ_T} left={rqLeft} y={TY_REQ} sweep={sweep} /> : null}
        {S.on('back') ? <Tape {...RESP_T} left={rsLeft} y={TY_RES} sweep={sweep} gone={gone} /> : null}
      </div>
    </div>
    {S.on('req', 20) ? <Lab x={GX0 + 26} y={TY_REQ - 46} s={24} c={C.dim} o={S.ease('req', 12, 20) * tapesO}>request →</Lab> : null}
    {S.on('back', 30) ? <Lab x={GX1 - 170} y={TY_RES - 46} s={24} c={C.dim} o={S.ease('back', 12, 30) * tapesO}>← response</Lab> : null}
    {/* what the browser does with the lines it reads: the status line drops under the tape, the tags become the page */}
    {LIFT.map((L, k) => {
      const e = smooth((S.f - L.f0) / FL);
      if (S.f < L.f0 || (k > 0 && e >= 1)) return null;
      const seg = RESP_T.segs[L.i];
      const x = lerp(GX0, L.to[0], e), y = lerp(TY_RES + 8, L.to[1], e) - (k > 0 ? Math.sin(Math.PI * e) * 70 : 0);
      if (k === 0) return <div key={k} style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: TS, fontWeight: 700, color: lerp(0, 1, e) > 0.5 ? C.green : INK, background: e < 1 ? rgba(PAPER, 1 - e) : 'transparent', border: `2px solid ${rgba(C.green, e)}`, borderRadius: 8, padding: '1px 8px', whiteSpace: 'pre', opacity: tapesO}}>{seg.t}</div>;
      return <React.Fragment key={k}>
        <div style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: TS, color: INK, background: PAPER, padding: '1px 6px', borderRadius: 4, opacity: 1 - cl01(e * 2.2), whiteSpace: 'pre'}}>{seg.t}</div>
        <div style={{position: 'absolute', left: x, top: y, fontFamily: L.font, fontSize: lerp(TS, L.fs, e), fontWeight: L.wt, color: L.c, lineHeight: 1.15, opacity: cl01(e * 2.2 - 0.6), whiteSpace: 'pre'}}>{L.txt}</div>
      </React.Fragment>;
    })}
    {/* the server: a plain box that opens into the program */}
    <div style={{position: 'absolute', left: rect.x, top: rect.y, width: rect.w, height: rect.h, borderRadius: 20, background: open > 0.02 ? R.code : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(srv > 0 ? C.green : C.slate, 0.5 + 0.4 * srv)}`, boxShadow: '0 20px 50px rgba(0,0,0,.5)', overflow: 'hidden'}}>
      {open < 0.5 ? <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 1 - open * 2}}>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>{srv > 0.5 ? 'web server' : 'server'}</div>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 8, opacity: srv}}>a program</div>
      </div> : null}
      {open > 0.6 ? <div style={{position: 'absolute', left: 0, top: 58, right: 0, bottom: 16, overflow: 'hidden', opacity: cl01((open - 0.6) * 3)}}>
        <div style={{position: 'absolute', left: 0, top: -scroll, width: '100%'}}>
          {stdHl > 0 ? <div style={{position: 'absolute', left: 8, top: 0, width: 520, height: 5 * LHs, background: rgba(C.gold, 0.14 * stdHl), borderLeft: `5px solid ${rgba(C.gold, stdHl)}`, borderRadius: 6}} /> : null}
          {LINES.map((l, i) => <div key={i} style={{position: 'absolute', left: 0, top: i * LHs, height: LHs, lineHeight: `${LHs}px`, fontFamily: mono, fontSize: 20, whiteSpace: 'pre'}}>
            <span style={{display: 'inline-block', width: 52, textAlign: 'right', color: C.dim, opacity: 0.7, marginRight: 18}}>{i + 1}</span>{paintRust(l)}</div>)}
          {stdHl > 0 ? <div style={{position: 'absolute', left: 580, top: 2 * LHs - 6, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, opacity: stdHl, whiteSpace: 'nowrap'}}>← the standard library only</div> : null}
        </div>
      </div> : null}
      {open > 0.6 ? <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: cl01((open - 0.6) * 3)}}>src/main.rs</div> : null}
      {open > 0.6 ? <div style={{position: 'absolute', right: 20, top: 12, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '1px 12px', opacity: cl01((open - 0.6) * 3)}}>{count} lines</div> : null}
    </div>
    {/* the requests that will have to wait their turn */}
    {S.on('why') ? <Svg>
      {(['sleep', 'root', 'other', 'root'] as const).map((k, i) => <Token key={i} x={lerp(1990 + i * 60, BOX.x + 52 + i * 86, q)} y={776} r={34} kind={k} o={cl01(q * 2)} />)}
    </Svg> : null}
    {S.on('why', 10) ? <Lab x={BOX.x + 6} y={826} s={24} c={C.dim} o={S.ease('why', 12, 10)}>waiting their turn</Lab> : null}
    <Illus x={BX} y={BY + BH + 20} />
  </>);
};

// ------------------------------------------------------------------ S0002 Title
// The shop at night through its window: one chair under one lamp; the title in gilt on the glass.
const TS2 = 1.6, TX = 960 - (FRONT.win.x + FRONT.win.w / 2) * TS2, TY = 560 - (FRONT.win.y + FRONT.win.h / 2) * TS2;
const Gilt: React.FC<{text: string; x: number; y: number; s: number; p: number; shine: number}> = ({text, x, y, s, p, shine}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: s, fontWeight: 800, letterSpacing: 1, lineHeight: 1.05, whiteSpace: 'pre',
    color: 'transparent', backgroundImage: `linear-gradient(100deg, #8a5a14 0%, #f7d58a ${20 + shine * 60}%, #fff3cf ${24 + shine * 60}%, #c8902c ${30 + shine * 60}%, #7a4e10 100%)`, backgroundClip: 'text', WebkitBackgroundClip: 'text',
    filter: 'drop-shadow(0 3px 0 rgba(40,22,4,.85))', clipPath: `inset(0 ${100 - p * 100}% 0 0)`}}>{text}</div>
);
export const S0002: React.FC = () => {
  const S = useS();
  const flick = S.on('lamp') ? (S.f - S.at('lamp') < 10 ? [0.1, 0.5, 0.2, 0.7, 0.4, 0.8, 0.8, 0.9, 1, 1][Math.max(0, S.f - S.at('lamp'))] : 1) : 0;
  const lamp = 0.12 + 0.88 * flick * S.ease('lamp', 36);
  const yaw = lerp(1.25, 0.16, S.ease('title', 80, 4));
  const t = S.ease('title', 30), sub = S.ease('sub', 24), shine = S.lin('title', 60, 20);
  const W = FRONT.win;
  const inside = (
    <g>
      <Interior x={W.x - 40} y={W.y - 40} w={W.w + 80} h={W.h + 80} base={W.y + W.h - 150} light={0.25 + 0.55 * lamp} />
      <Station x={W.x + 735} y={W.y + W.h - 22} s={0.82} lamp={lamp} wall={170} ceil={700} yaw={yaw} dark={0.55 * (1 - lamp)} />
    </g>
  );
  return (<>
    <Svg><ShopFront x={TX} y={TY} s={TS2} light={0.16} glow={0.5 * lamp} inside={inside} glass={0.8} /></Svg>
    {/* gilt lettering on the glass */}
    <Gilt text={'One Request\nat a Time'} x={TX + (W.x + 50) * TS2} y={TY + (W.y + 70) * TS2} s={112} p={t} shine={shine} />
    <div style={{position: 'absolute', left: TX + (W.x + 54) * TS2, top: TY + (W.y + 70) * TS2 + 262, fontFamily: FONT, fontSize: 40, fontWeight: 600, fontStyle: 'italic', color: '#f2d79c', opacity: sub, textShadow: '0 2px 0 rgba(40,22,4,.8)'}}>a web server, from the bytes up</div>
  </>);
};
