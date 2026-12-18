// "Reading the request": a buffered reader, line by line; what curl and a browser send; the shape of a request.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {R} from '../palette';
import {RustCard, rustGeom} from '../rustkit';
import {Lab} from '../motifs';
import {mono, lerp, cl01, smooth, path, PAPER, INK, dk, lt, useUid} from '../world';
import {HANDLE_REQ, REQ_CURL, REQ_FIREFOX, REQ_TEST} from '../code';

// ------------------------------------------------------------------ S0301 Line by line
const CODE1 = {x: 1144, y: 188, s: 24};
const ST = [300, 700, 1090, 1490];                   // station centres: lines, map, take_while, collect
const STN = ['.lines()', '.map(… unwrap)', '.take_while(…)', '.collect()'];
const TRAY = {w: 380, y: 704, rowH: 38, pad: 12};
const LINES1 = ['GET / HTTP/1.1', 'Host: 127.0.0.1:7878', 'User-Agent: curl/8.7.1', 'Accept: */*', ''];
const TANK = {x: 90, y: 300, w: 240, h: 240};
const HEXF = 'GET / HTTP/1.1\r\nHost: 127.0.0.1:7878\r\nUser-Agent: curl/8.7.1\r\nAccept: */*\r\n\r\n';
const HEXS = [...HEXF].map(c => c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'));
const Strip: React.FC<{t: string; x: number; y: number; w: number; shell: number; crack: number; o?: number; lit?: number}> = ({t, x, y, w, shell, crack, o = 1, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 32, opacity: o}}>
    <div style={{position: 'absolute', left: 18, right: 18, top: 2, height: 28, background: t ? PAPER : rgba(PAPER, 0.35), borderRadius: 4, boxShadow: '0 3px 8px rgba(0,0,0,.35)', border: t ? undefined : `2px dashed ${rgba(PAPER, 0.7)}`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 8, top: 0, lineHeight: '28px', fontFamily: mono, fontSize: 21, color: INK, whiteSpace: 'pre'}}>{t}</div>
      {lit > 0 ? <div style={{position: 'absolute', inset: 0, borderRadius: 4, boxShadow: `0 0 0 3px ${rgba(C.gold, lit)}`}} /> : null}
    </div>
    {shell > 0 ? [0, 1].map(k => (
      <div key={k} style={{position: 'absolute', left: k ? w / 2 : 4, width: w / 2 - 4, top: -2, height: 36, border: `3px solid ${rgba(C.violet, shell)}`, borderRadius: k ? '0 16px 16px 0' : '16px 0 0 16px', [k ? 'borderLeft' : 'borderRight']: 'none',
        background: rgba(C.violet, 0.1 * shell), boxSizing: 'border-box', transform: `translate(${(k ? 1 : -1) * crack * 40}px, ${crack * crack * 160}px) rotate(${(k ? 1 : -1) * crack * 30}deg)`, opacity: 1 - crack}} />
    )) : null}
  </div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const g = rustGeom(CODE1.x, CODE1.y, CODE1.s, 'x');
  // the buffer fills in two gulps
  const gulp1 = S.ease('chunks', 22, 4), gulp2 = S.ease('chunks', 22, 40);
  const level = 0.46 * gulp1 + 0.42 * gulp2 - 0.6 * S.ease('split', 40);
  const pouring = (S.f >= S.at('chunks', 0) && S.f < S.at('chunks', 26)) || (S.f >= S.at('chunks', 36) && S.f < S.at('chunks', 62));
  // the tray goes station to station
  const st = path(S.f, [[S.at('unwrap', -2), 0], [S.at('unwrap', 24), 1], [S.at('until', -2), 1], [S.at('until', 24), 2]]);
  const trayX = lerp(ST[0], ST[2], st / 2) - TRAY.w / 2;
  const rowsIn = (k: number) => S.ease('split', 10, 6 + k * 12);
  const shell = S.ease('split', 10, 6) * (S.on('res') ? 1 : 0.85);
  const shellGlow = S.on('res') ? 0.5 + 0.5 * Math.sin(Math.PI * cl01(S.lin('res', 30))) : 0;
  const crack = (k: number) => cl01(S.lin('unwrap', 22, 26 + k * 4));
  const gate = S.ease('until', 12, 30);
  const go = S.ease('collect', 30);                     // the four lines move on into the vector
  const blade = (k: number) => { const t = S.f - S.at('split', 6 + k * 12); return t >= 0 && t < 12 ? Math.sin(Math.PI * t / 12) : 0; };
  const trayH = 5 * TRAY.rowH + 2 * TRAY.pad;
  const vecX = ST[3] - TRAY.w / 2;
  return (<>
    <H at="see" color={C.teal}>Line by line</H>
    <RustCard code={HANDLE_REQ} x={CODE1.x} y={CODE1.y} s={CODE1.s} at="see" title="src/main.rs" hl={[
      {line: 0, at: 'handle', from: 3, to: 20, out: 'buf'},
      {line: 1, at: 'buf', from: 21, to: 44, color: C.teal, out: 'split'},
      {line: 3, at: 'split', color: C.gold, out: 'unwrap'},
      {line: 4, at: 'unwrap', color: C.violet, out: 'until'},
      {line: 5, at: 'until', color: C.red, out: 'collect'},
      {line: 6, at: 'collect', color: C.teal, out: 'print'},
      {line: 8, at: 'print', color: C.blue},
    ]} />
    {/* the buffer: a tank, fed by the stream */}
    {S.on('buf') ? <Svg>
      <g opacity={S.ease('buf', 16)}>
        <path d={`M30,${TANK.y - 46} H${TANK.x + 70} V${TANK.y + 6}`} fill="none" stroke="#5a6372" strokeWidth={26} strokeLinejoin="round" />
        <path d={`M30,${TANK.y - 46} H${TANK.x + 70} V${TANK.y + 6}`} fill="none" stroke="#2b313b" strokeWidth={16} strokeLinejoin="round" />
        <rect x={TANK.x} y={TANK.y} width={TANK.w} height={TANK.h} rx={18} fill="#0f1a24" opacity={0.6} />
        {level > 0 ? <g>
          <clipPath id="tankClip"><rect x={TANK.x + 6} y={TANK.y + TANK.h - 6 - (TANK.h - 12) * level} width={TANK.w - 12} height={(TANK.h - 12) * level} rx={12} /></clipPath>
          <rect x={TANK.x + 6} y={TANK.y + TANK.h - 6 - (TANK.h - 12) * level} width={TANK.w - 12} height={(TANK.h - 12) * level} rx={12} fill={rgba(C.blue, 0.22)} />
          <g clipPath="url(#tankClip)">{Array.from({length: 11}, (_, r) => <text key={r} x={TANK.x + 14} y={TANK.y + TANK.h - 16 - r * 22} fontFamily={mono} fontSize={17} fill={C.blue} opacity={0.55}>{HEXS.slice(r * 9, r * 9 + 9).join(' ')}</text>)}</g>
        </g> : null}
        {pouring ? Array.from({length: 7}, (_, k) => { const t = ((S.f * 0.12 + k / 7) % 1); return <rect key={k} x={TANK.x + 62 + (k % 3) * 6} y={TANK.y + 10 + t * (TANK.h - 30) * (1 - level * 0.8)} width={14} height={14} rx={3} fill={C.blue} opacity={0.85} />; }) : null}
        <rect x={TANK.x} y={TANK.y} width={TANK.w} height={TANK.h} rx={18} fill="none" stroke="#8fb7d4" strokeOpacity={0.6} strokeWidth={4} />
        <rect x={TANK.x + 14} y={TANK.y + 14} width={10} height={TANK.h - 40} rx={5} fill="#fff" opacity={0.12} />
        {/* chute down to the line */}
        <rect x={TANK.x + 26} y={TANK.y + TANK.h} width={34} height={TRAY.y - TANK.y - TANK.h - 4} fill="#3a414e" />
      </g>
      <text x={TANK.x + 100} y={TANK.y - 38} fontFamily={mono} fontSize={24} fill={C.dim} opacity={S.ease('buf', 16)}>stream</text>
    </Svg> : null}
    {S.on('buf') ? <Lab x={TANK.x + TANK.w + 22} y={TANK.y + 40} s={28} c={C.teal} o={S.ease('buf', 16, 8)}>BufReader</Lab> : null}
    {S.on('chunks') ? <Lab x={TANK.x + TANK.w + 22} y={TANK.y + 80} s={26} c={C.dim} o={S.ease('chunks', 16)} wt={600}>reads in large chunks</Lab> : null}
    {/* the line: belt, stations */}
    {S.on('buf') ? <Svg>
      <g opacity={S.ease('buf', 16, 10)}>
        <rect x={70} y={TRAY.y + trayH + 6} width={1720} height={16} rx={8} fill="#3a414e" />
        {Array.from({length: 22}, (_, k) => <circle key={k} cx={100 + k * 80} cy={TRAY.y + trayH + 14} r={5} fill="#5a6372" />)}
        {ST.map((x, i) => <g key={i}>
          <rect x={x - TRAY.w / 2 - 6} y={TRAY.y - 14} width={TRAY.w + 12} height={trayH + 20} rx={14} fill="none" stroke={C.line} strokeWidth={2} strokeDasharray="8 8" />
        </g>)}
        {/* the gate at take_while */}
        <rect x={ST[2] + TRAY.w / 2 + 4} y={TRAY.y - 18} width={28} height={10} rx={3} fill="#5a6372" />
        {gate > 0 ? <rect x={ST[2] + TRAY.w / 2 + 10} y={lerp(TRAY.y - 8, TRAY.y + TRAY.pad + 4 * TRAY.rowH - 4, gate)} width={16} height={TRAY.rowH + 8} rx={4} fill={C.red} opacity={gate} /> : null}
      </g>
    </Svg> : null}
    {ST.map((x, i) => S.on('buf') ? <Lab key={i} x={x - 200} w={400} center mono y={TRAY.y - 50} s={24} c={i === 0 ? C.gold : i === 1 ? C.violet : i === 2 ? C.red : C.teal} wt={600} o={S.ease('buf', 16, 14 + i * 4)}>{STN[i]}</Lab> : null)}
    {/* the vector, at collect */}
    {S.on('collect') ? <div style={{position: 'absolute', left: vecX, top: TRAY.y - 4, width: TRAY.w, height: 4 * TRAY.rowH + 2 * TRAY.pad + 8, border: `3px solid ${rgba(C.teal, S.ease('collect', 14))}`, borderRadius: 12, background: rgba(C.teal, 0.06)}} /> : null}
    {S.on('collect', 30) ? <Lab x={vecX} y={TRAY.y + trayH + 40} s={24} mono c={C.teal} o={S.ease('collect', 12, 30)}>a Vec&lt;String&gt;</Lab> : null}
    {/* the tray and its lines */}
    {S.on('split') ? <>
      <div style={{position: 'absolute', left: trayX, top: TRAY.y, width: TRAY.w, height: trayH, borderRadius: 12, background: '#252a33', border: '2px solid #3d4452', boxShadow: '0 8px 18px rgba(0,0,0,.4)'}} />
      {LINES1.map((t, k) => {
        const p = rowsIn(k);
        if (p <= 0) return null;
        const last = k === 4;
        const x = last ? trayX : lerp(trayX, vecX, smooth(cl01((go - k * 0.08) / 0.7)));
        return <Strip key={k} t={t} x={x + 8} y={TRAY.y + TRAY.pad + k * TRAY.rowH + 4} w={TRAY.w - 16} shell={shell * (1 + 0 * shellGlow)} crack={crack(k)} o={p} lit={last && S.on('until') ? S.ease('until', 10, 26) : 0} />;
      })}
      {/* the blade cutting at each newline */}
      {LINES1.map((_, k) => { const b = blade(k); return b > 0 ? <div key={k} style={{position: 'absolute', left: trayX + TRAY.w - 18, top: TRAY.y + TRAY.pad + k * TRAY.rowH - 6 - (1 - b) * 20, width: 40, height: 8, background: '#d9dee8', borderRadius: 3, boxShadow: '0 0 10px #fff', opacity: b, transform: 'rotate(-12deg)'}} /> : null; })}
    </> : null}
    {S.on('res') ? <Lab x={trayX + 8} y={TRAY.y + trayH + 40} s={24} c={C.violet} o={S.ease('res', 12) * (1 - S.ease('unwrap', 12))}>each line comes as a Result</Lab> : null}
    {S.on('until', 34) ? <Lab x={ST[2] - TRAY.w / 2 + 8} y={TRAY.y + trayH + 40} s={24} c={C.red} o={S.ease('until', 12, 34)}>stop at the empty line</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 What curl sent
const RS = 22, RLH = RS * 1.5, RCW = RS * 0.6;
type Row = {t: string; row: number; o?: number; dx?: number; c?: string; lit?: number};
const OutCard: React.FC<{x: number; y: number; w: number; rows: number; title: string; list: Row[]; o?: number; dy?: number}> = ({x, y, w, rows, title, list, o = 1, dy = 0}) => (
  <div style={{position: 'absolute', left: x, top: y + dy, width: w, height: 46 + 44 + rows * RLH, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 46, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18}}>
      {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}
      <div style={{marginLeft: 14, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{title}</div>
    </div>
    {list.map((r, i) => (
      <React.Fragment key={i}>
        {r.lit ? <div style={{position: 'absolute', left: 14, right: 14, top: 46 + 22 + r.row * RLH, height: RLH, borderRadius: 6, background: rgba(r.c ?? C.gold, 0.16 * r.lit), borderLeft: `4px solid ${rgba(r.c ?? C.gold, r.lit)}`}} /> : null}
        <div style={{position: 'absolute', left: 32 + (r.dx ?? 0), top: 46 + 22 + r.row * RLH, height: RLH, lineHeight: `${RLH}px`, fontFamily: mono, fontSize: RS, whiteSpace: 'pre', color: R.termText, opacity: r.o ?? 1}}>{r.t}</div>
      </React.Fragment>
    ))}
  </div>
);
const CURL_L = REQ_CURL.split('\n'), TEST_L = REQ_TEST.split('\n'), FF_L = REQ_FIREFOX.split('\n');
const CARD_A = {x: 70, y: 236, w: 470}, CARD_B = {x: 580, y: 236, w: 1280};
const FF_COLS = Math.floor((CARD_B.w - 64) / RCW);
// the browser's lines, hard-wrapped at the card's width the way a terminal wraps them
const FF_ROWS: {t: string; src: number}[] = FF_L.flatMap((l, src) => { const out: {t: string; src: number}[] = []; for (let i = 0; i < l.length; i += FF_COLS) out.push({t: l.slice(i, i + FF_COLS), src}); return out; });
const ffRow = (src: number) => FF_ROWS.findIndex(r => r.src === src);
export const S0302: React.FC = () => {
  const S = useS();
  // curl's rows; on "replay" they spread to meet the browser's rows (Accept sits lower there), back on "test"
  const align = S.ease('replay', 24, 20) * (1 - S.ease('test', 16));
  const curlRow = (i: number) => i <= 3 ? i : lerp(i, i === 4 ? ffRow(4) : ffRow(4) + 1, align);
  const show = (i: number) => S.ease('run', 8, 8 + i * 5);
  const lit = (i: number) => {
    const k = ['', 'what', 'host', 'prog', 'acc'][i];
    const four = S.on('four') && i >= 1 && i <= 4 ? S.ease('four', 8, (i - 1) * 6) * (1 - S.ease('what', 8)) : 0;
    const head = S.on('headers') && i >= 2 && i <= 4 ? S.ease('headers', 10) * 0.6 * (1 - S.ease('more', 12)) : 0;
    const own = k && S.on(k) ? S.ease(k, 8) * (1 - S.ease(k, 12, 40)) : 0;
    const keep = i === 1 && S.on('what') ? S.ease('what', 8) * (1 - S.ease('headers', 10)) : 0;
    return Math.max(four, head, own, keep);
  };
  const ffO = (r: number) => S.ease('more', 6, r * 2);
  const partner = [2, 3, 4];
  const fan = S.ease('replay', 24, 34) * (1 - 0.0);
  const band = S.ease('replay', 18, 20) * (1 - S.ease('test', 14));
  const testIn = S.sp('test', 0, {damping: 18});
  const flip = S.ease('only', 14);
  const bRow = (src: number) => ffRow(src);
  return (<>
    <H at="run" color={C.teal}>What curl sent</H>
    <OutCard {...CARD_A} rows={lerp(6, 7, align)} title="server: curl's request" o={show(0)} list={CURL_L.map((t, i) => ({t, row: curlRow(i), o: show(i), lit: lit(i), c: i === 1 ? C.gold : C.teal}))} />
    {S.on('more') ? <OutCard {...CARD_B} rows={FF_ROWS.length} title="server: a browser's request, replayed" o={S.ease('more', 10)} list={FF_ROWS.map((r, k) => {
      const lone = r.src >= 5 && r.src <= 14;
      return {t: r.t, row: k, o: ffO(k) * (lone ? 1 - 0.45 * fan : 1), dx: lone ? 34 * fan : 0};
    })} /> : null}
    {/* matching headers: a band across both cards */}
    {band > 0 ? partner.map((src, k) => (
      <div key={k} style={{position: 'absolute', left: CARD_A.x - 8, width: CARD_B.x + CARD_B.w - CARD_A.x + 16, top: CARD_A.y + 46 + 22 + bRow(src) * RLH - 2, height: RLH + 4, borderRadius: 8, background: rgba(C.teal, 0.1 * band), border: `2px solid ${rgba(C.teal, 0.55 * band)}`, boxSizing: 'border-box'}} />
    )) : null}
    {S.on('replay', 34) ? <Lab x={CARD_B.x + CARD_B.w - 380} y={CARD_A.y + 46 + 22 + ffRow(5) * RLH + 4} s={24} c={C.dim} o={fan * (1 - S.ease('test', 14))} w={350} style={{textAlign: 'right'}}>ten more, no partner</Lab> : null}
    {/* a third request, for /test, lands on curl's */}
    {S.on('test') ? <OutCard x={CARD_A.x} y={CARD_A.y} dy={lerp(320, 52, testIn)} w={CARD_A.w} rows={6} title="server: curl /test" o={cl01(testIn * 1.5)} list={TEST_L.map((t, i) => ({t: i === 1 && flip < 0.5 ? CURL_L[1] : t, row: i, lit: i === 1 ? flip : 0, c: C.gold}))} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 Three parts and a line ending
const GR = {x: 90, y: 230};
const GRAMMAR: {w: string; k?: string}[][] = [
  [{w: 'Method', k: 'method'}, {w: ' '}, {w: 'Request-URI', k: 'path'}, {w: ' '}, {w: 'HTTP-Version', k: 'version'}, {w: ' '}, {w: 'CRLF', k: 'crlf'}],
  [{w: 'headers', k: 'headers'}, {w: ' '}, {w: 'CRLF', k: 'crlf'}],
  [{w: 'message-body', k: 'nobody'}],
];
const TYPED = ['GET / HTTP/1.1', 'Host: 127.0.0.1:7878', 'User-Agent: curl/8.7.1', 'Accept: */*', ''];
const TF = 34, TCW = TF * 0.6, TLH = 50;              // typed text size, advance, line pitch
const STRIKE = {x: 1060, y: 800};                       // where the type bar hits the paper
const MARGIN = 40;
type TwState = {col: number; line: number; typed: string[]; cr: boolean[]; lf: boolean[]; feed: number; ret: number};
export const S0303: React.FC = () => {
  const S = useS();
  // the typewriter's state, from the frame: type line 0, then return and feed on cue; the headers and the blank line run on their own
  const T0 = S.at('reqline', 6), CH = 3;                // frames per character
  const H0 = S.at('paper', 34), H1 = S.at('empty', -6);
  const per = (H1 - H0) / 3;
  const st = ((): {col: number; line: number; crs: number; lfs: number; typedN: number[]} => {
    const typedN = [0, 0, 0, 0, 0];
    typedN[0] = Math.min(TYPED[0].length, Math.max(0, Math.floor((S.f - T0) / CH)));
    let line = 0, crs = 0, lfs = 0, col = typedN[0];
    // line 0: CR on "carriage", LF on "paper"
    if (S.on('carriage')) { crs = 1; col = TYPED[0].length * (1 - S.ease('carriage', 18, 6)); }
    if (S.on('paper')) { lfs = 1; line = S.ease('paper', 12, 4); col = 0; }
    for (let k = 1; k <= 3; k++) {
      const a = H0 + (k - 1) * per, n = TYPED[k].length, ty = per * 0.55, tr = a + ty;
      if (S.f < a) break;
      typedN[k] = Math.min(n, Math.floor((S.f - a) / ty * n));
      col = typedN[k];
      if (S.f >= tr) { crs = k + 1; col = n * (1 - smooth((S.f - tr) / (per * 0.22))); }
      if (S.f >= tr + per * 0.25) { lfs = k + 1; line = k + smooth((S.f - tr - per * 0.25) / (per * 0.18)); col = 0; }
    }
    if (S.on('empty')) { crs = 5; lfs = 5; line = 4 + S.ease('empty', 12, 10); col = 0; }
    return {col, line, crs, lfs, typedN};
  })();
  const paperX = STRIKE.x - MARGIN - st.col * TCW;      // the carriage moves left as characters strike
  const paperY = STRIKE.y - st.line * TLH;              // and the paper moves up a line on each feed
  const twO = S.ease('reqline', 16, -10);
  const PW = 620, PTOP = 420;
  const mark = (on: boolean, x: number, y: number, t: string, k: number) => on ? <span key={k} style={{position: 'absolute', left: x, top: y, fontFamily: mono, fontSize: TF * 0.7, fontWeight: 700, color: C.gold, lineHeight: `${TLH}px`}}>{t}</span> : null;
  const hit = (S.f - T0) % CH === 0 && st.typedN[0] < TYPED[0].length && S.f >= T0;
  const getO = S.ease('get', 14) * (1 - S.ease('uri', 12)), uriO = S.ease('uri', 14) * (1 - S.ease('crlf', 12));
  return (<>
    <H at="text" color={C.teal}>Three parts and a line ending</H>
    {/* the grammar */}
    {S.on('text') ? <div style={{position: 'absolute', left: GR.x, top: GR.y, padding: '18px 26px', background: R.code, border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 16, opacity: S.ease('text', 14, 8)}}>
      {GRAMMAR.map((ln, i) => {
        const rowO = i === 0 ? S.ease('reqline', 12) : i === 1 ? S.ease('headers', 12) : S.ease('empty', 12);
        return <div key={i} style={{fontFamily: mono, fontSize: 30, lineHeight: '46px', whiteSpace: 'pre', opacity: 0.25 + 0.75 * rowO}}>
          {ln.map((w, j) => {
            const on = w.k && S.on(w.k) ? S.ease(w.k, 10) : 0;
            const col = w.k === 'method' ? C.violet : w.k === 'path' ? C.gold : w.k === 'version' ? C.teal : w.k === 'crlf' ? C.gold : w.k === 'nobody' ? C.red : C.text;
            const struck = w.k === 'nobody' && S.on('nobody');
            return <span key={j} style={{color: on > 0 ? col : C.text, textDecoration: struck ? 'line-through' : undefined, opacity: struck ? 0.6 : 1}}>{w.w}</span>;
          })}
        </div>;
      })}
    </div> : null}
    {S.on('reqline') ? <Lab x={GR.x + 760} y={GR.y + 22} s={26} c={C.dim} o={S.ease('reqline', 12, 10)}>← the request line</Lab> : null}
    {S.on('get') ? <Lab x={GR.x + 760} y={GR.y + 68} s={26} c={C.violet} o={getO}>GET: asking for something</Lab> : null}
    {S.on('uri') ? <Lab x={GR.x + 760} y={GR.y + 68} s={26} c={C.gold} o={uriO}>Request-URI: for us, the URL's path</Lab> : null}
    {S.on('crlf') ? <Lab x={GR.x + 760} y={GR.y + 68} s={26} c={C.gold} o={S.ease('crlf', 14)}>CRLF: carriage return, line feed{S.on('written') ? <span style={{fontFamily: mono, opacity: S.ease('written', 12)}}>{'  \\r\\n'}</span> : null}</Lab> : null}
    {S.on('nobody') ? <Lab x={GR.x + 760} y={GR.y + 114} s={26} c={C.red} o={S.ease('nobody', 14)}>a GET has none</Lab> : null}
    {/* the typewriter */}
    {twO > 0 ? <div style={{position: 'absolute', inset: 0, opacity: twO}}>
      {/* the paper table behind the sheet, riding with the carriage */}
      <div style={{position: 'absolute', left: paperX - 40, top: STRIKE.y - 150, width: PW + 80, height: 170, borderRadius: '30px 30px 0 0', background: 'linear-gradient(180deg, #26302d, #1a221f)', border: '3px solid #34413d', borderBottom: 'none'}} />
      {/* paper: clipped above the platen */}
      <div style={{position: 'absolute', left: 0, top: PTOP, width: 1920, height: STRIKE.y + 30 - PTOP, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: paperX, top: paperY - PTOP - 4 * TLH - 30, width: PW, height: 9 * TLH + 60, background: '#f4eedf', boxShadow: '0 10px 30px rgba(0,0,0,.5)', borderRadius: 3}}>
          {TYPED.map((t, k) => {
            const n = k === 0 ? st.typedN[0] : st.typedN[k];
            const y = 4 * TLH + 30 + k * TLH - TLH * 0.8;
            return <React.Fragment key={k}>
              <span style={{position: 'absolute', left: MARGIN, top: y, fontFamily: '"Courier New", Courier, monospace', fontSize: TF, fontWeight: 700, color: '#1f1d1a', lineHeight: `${TLH}px`, whiteSpace: 'pre', letterSpacing: TCW - TF * 0.6}}>{t.slice(0, n)}</span>
              {mark(st.crs > k, MARGIN + t.length * TCW + 6, y, '\\r', 0)}
              {mark(st.lfs > k, MARGIN + t.length * TCW + 6 + 2.2 * TCW, y, '\\n', 1)}
            </React.Fragment>;
          })}
          {/* the request line's three parts, underlined on the paper as they are named */}
          {([['method', 0, 3, C.violet], ['path', 4, 5, C.gold], ['version', 6, 14, C.teal]] as [string, number, number, string][]).map(([k, c0, c1, col]) => S.on(k) ? (
            <div key={k} style={{position: 'absolute', left: MARGIN + c0 * TCW, top: 4 * TLH + 30 - TLH * 0.8 + TLH * 0.86, width: (c1 - c0) * TCW * S.ease(k, 10), height: 5, borderRadius: 3, background: col}} />
          ) : null)}
        </div>
      </div>
      <Svg>
        {/* carriage: platen and its knobs, riding with the paper */}
        <g transform={`translate(${paperX - 60},0)`}>
          <rect x={0} y={STRIKE.y + 10} width={PW + 120} height={56} rx={28} fill="#2a2d33" />
          <rect x={0} y={STRIKE.y + 14} width={PW + 120} height={14} rx={7} fill="#4a4f59" />
          {Array.from({length: 14}, (_, k) => <rect key={k} x={60 + k * 46} y={STRIKE.y + 12} width={5} height={50} fill="#000" opacity={0.25} transform={`translate(${((st.line * 46) % 46)},0)`} />)}
          <circle cx={-14} cy={STRIKE.y + 38} r={30} fill="#3a3f48" stroke="#5a606b" strokeWidth={3} />
          <circle cx={PW + 134} cy={STRIKE.y + 38} r={30} fill="#3a3f48" stroke="#5a606b" strokeWidth={3} />
          {/* the return lever, at the left */}
          <path d={`M-14,${STRIKE.y + 8} l-40,-70 h-30`} stroke="#b9bfca" strokeWidth={10} strokeLinecap="round" fill="none" />
        </g>
        {/* the body, fixed */}
        <path d={`M560,${STRIKE.y + 70} L1560,${STRIKE.y + 70} L1640,${STRIKE.y + 190} L480,${STRIKE.y + 190} Z`} fill="#1f2a27" stroke="#3a4a45" strokeWidth={3} />
        <rect x={480} y={STRIKE.y + 186} width={1160} height={14} rx={6} fill="#141b19" />
        {Array.from({length: 3}, (_, r) => Array.from({length: 11 - r}, (_, k) => <circle key={`${r}-${k}`} cx={720 + r * 30 + k * 66} cy={STRIKE.y + 104 + r * 30} r={14} fill="#d9d2c0" stroke="#6b6558" strokeWidth={3} />))}
        {/* type bar and its guide at the strike point */}
        <path d={`M${STRIKE.x - 24},${STRIKE.y + 60} L${STRIKE.x + 24},${STRIKE.y + 60} L${STRIKE.x + 10},${STRIKE.y + 34} L${STRIKE.x - 10},${STRIKE.y + 34} Z`} fill="#6b707a" />
        <rect x={STRIKE.x - 3} y={hit ? STRIKE.y - 6 : STRIKE.y + 30} width={6} height={hit ? 40 : 30} rx={3} fill="#9aa0aa" />
      </Svg>
    </div> : null}
  </>);
};
