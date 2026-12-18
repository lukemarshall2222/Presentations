// "Choosing the response": only the first line, a 404, one missing backslash, and saying only what differs.
import React from 'react';
import {blur} from '@remotion/effects/blur';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Browser, Token} from '../shop';
import {mono, lerp, cl01, smooth, path, Mark, CURL, INK, BRASS} from '../world';
import {REQ_CURL, VALIDATE_HEAD, VALIDATE_TRIM, CURL_EMPTY, NOT_FOUND_ELSE, CURL_404_HEAD, FORMAT_OK_FULL, FORMAT_MISSING_FULL, CURL_CUT_TAIL, IF_BRANCH, REFACTOR_ALL} from '../code';

/** A plain card ground (code or terminal colours) for scenes that lay their own lines out. */
const Ground: React.FC<{x: number; y: number; w: number; h: number; term?: boolean; title?: string; o?: number; border?: string}> = ({x, y, w, h, term, title, o = 1, border = C.violet}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: term ? R.term : R.code, border: `2px solid ${rgba(term ? C.slate : border, term ? 0.35 : 0.45)}`, borderTop: term ? undefined : `5px solid ${border}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
    {title ? <div style={{position: 'absolute', left: 32, top: 10, fontFamily: mono, fontSize: 22, color: C.dim}}>{title}</div> : null}
  </div>
);
/** One painted line of Rust at an absolute place. */
const RLine: React.FC<{t: string; x: number; y: number; s: number; o?: number; plain?: string}> = ({t, x, y, s, o = 1, plain}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.5, lineHeight: `${s * 1.5}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre', color: plain ?? R.ident, opacity: o}}>{plain ? t : paintRust(t)}</div>
);

// ------------------------------------------------------------------ S0501 Only the first line
const T1 = {x: 70, y: 236, w: 560, s: 26};
const REQ_ROWS = REQ_CURL.split('\n');
const PK = {x: 1300, y: 236, w: 540};
const HS = 28;                                            // code size on this slide
export const S0501: React.FC = () => {
  const S = useS();
  const bl = S.ease('first', 24);
  const inO = S.ease('look', 12);
  const LHt = T1.s * 1.5;
  const row = (i: number) => 46 + 22 + i * LHt;
  // Some(Ok("GET / HTTP/1.1")): the shells open in turn, and the string drops into request_line
  const pkO = S.ease('two', 14);
  const someOpen = S.ease('opt', 20, 30), okOpen = S.ease('res', 20, 30), drop = S.ease('res', 26, 56);
  const box = {x: PK.x + 60, y: PK.y + 220, w: 420, h: 64};
  const strX = lerp(PK.x + 120, box.x + 30, drop), strY = lerp(PK.y + 92, box.y + 10, drop);
  const shell = (open: number, c: string, name: string, note: string, x: number, y: number, w: number, h: number, fs: number) => (
    <div style={{position: 'absolute', left: x - 8 * open, top: y - 8 * open, width: w + 16 * open, height: h + 16 * open, borderRadius: 22, border: `3px solid ${rgba(c, 1 - open)}`, background: rgba(c, 0.07 * (1 - open))}}>
      <div style={{position: 'absolute', left: 18, top: 6, fontFamily: mono, fontSize: fs, fontWeight: 700, color: c, opacity: 1 - open}}>{name}</div>
      <div style={{position: 'absolute', right: 18, top: 10, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: c, opacity: 1 - open}}>{note}</div>
    </div>
  );
  return (<>
    <H at="look" color={C.gold}>Only the first line</H>
    {/* the request as the server printed it; the lines below the first go out of focus */}
    <div style={{position: 'absolute', left: T1.x, top: T1.y, width: T1.w, height: row(6) + 22, opacity: inO}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 46, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18}}>
        {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}
        <div style={{marginLeft: 14, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>server: curl's request</div>
      </div>
      {S.on('first', 6) ? <div style={{position: 'absolute', left: 18, right: 18, top: row(1) - 1, height: LHt + 2, borderRadius: 6, background: rgba(C.gold, 0.12 * S.ease('first', 10, 6)), border: `2px solid ${rgba(C.gold, S.ease('first', 10, 6))}`}} /> : null}
      {[0, 1, 5].map(i => <RLine key={i} t={REQ_ROWS[i]} x={32} y={row(i)} s={T1.s} plain={R.termText} />)}
    </div>
    <Fx x={T1.x + 10} y={T1.y + row(2) - 6} w={T1.w - 20} h={3 * LHt + 12} effects={[blur({radius: 7 * bl})]} style={{opacity: inO}}>
      <div style={{position: 'absolute', inset: 0, background: R.term}} />
      {REQ_ROWS.slice(2, 5).map((t, i) => <RLine key={i} t={t} x={22} y={6 + i * LHt} s={T1.s} plain={R.termText} />)}
    </Fx>
    {S.on('first', 20) ? <Lab x={T1.x} y={T1.y + row(6) + 40} s={26} c={C.dim} o={S.ease('first', 12, 20)}>still there; nobody reads them</Lab> : null}
    {/* the new first lines of handle_connection */}
    <RustCard code={VALIDATE_HEAD} x={680} y={236} s={HS} at="first" d={20} hl={[
      {line: 2, at: 'next', color: C.blue, out: 'opt'},
      {line: 3, at: 'opt', color: C.violet, out: 'exact'},
      {line: 4, at: 'res', color: C.teal, out: 'exact'},
    ]} />
    {/* the line as it comes out of the iterator, in its two shells */}
    {S.on('two') ? <div style={{opacity: pkO}}>
      {shell(someOpen, C.violet, 'Some(', 'there might be no line', PK.x, PK.y, PK.w, 170, 28)}
      {shell(okOpen, C.teal, 'Ok(', 'the read might fail', PK.x + 30, PK.y + 54, PK.w - 60, 100, 26)}
    </div> : null}
    {S.on('res', 40) ? <div style={{position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, opacity: S.ease('res', 14, 40)}}>
      <div style={{position: 'absolute', left: 0, top: -34, height: 34, padding: '0 12px', borderRadius: '8px 8px 0 0', background: rgba(C.gold, 0.9), fontFamily: mono, fontSize: 22, fontWeight: 700, lineHeight: '34px', color: C.bg}}>request_line</div>
      <div style={{position: 'absolute', inset: 0, borderRadius: '0 10px 10px 10px', border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.06)}} />
    </div> : null}
    {S.on('two') ? <div style={{position: 'absolute', left: strX, top: strY, height: 44, lineHeight: '44px', fontFamily: mono, fontSize: 30, fontWeight: 700, color: R.str, whiteSpace: 'pre', opacity: pkO}}>"GET / HTTP/1.1"</div> : null}
    {/* exactly the request line for / gets the page; anything else, for now, nothing */}
    <RustCard code={VALIDATE_TRIM} x={680} y={530} s={HS} at="exact" hl={[
      {line: 0, at: 'exact', from: 3, to: 35, color: C.gold, out: 'send'},
      {line: 1, at: 'send', color: C.green, out: 'nothing'},
      {line: 2, at: 'nothing', color: C.slate},
      {line: 3, at: 'nothing', color: C.slate},
    ]} />
    {S.on('exact', 10) ? <Illus x={1380} y={542} t="trimmed" o={S.ease('exact', 10, 10)} /> : null}
    <TerminalCard x={680} y={816} w={760} s={24} at="nothing" d={10} cmdAt="nothing" cmd={CURL('/something-else')} title="curl" rows={2} lines={[{t: CURL_EMPTY, at: 'empty', c: C.red}]} />
  </>);
};

// ------------------------------------------------------------------ S0502 Not found
// The if and the else as two drawers of one cabinet, seen from the side: each drawer slides out to the right.
const CAB = {x: 90, w: 300, top: 220, bot: 960, reach: 380};
const DB = [450, 820];                                   // each drawer box's top; boxes are 120 tall
const CARD = {w: 200, h: 180};
/** A file card standing in a drawer: back (a plain pattern) or face (a tiny page), with a folder tab for its name. */
const FileCard: React.FC<{x: number; y: number; name: string; h1: string; p: string; flip: number; o?: number; ring?: number}> = ({x, y, name, h1, p, flip, o = 1, ring = 0}) => {
  const face = flip > 0.5, sx = Math.max(0.02, Math.abs(Math.cos(flip * Math.PI)));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: CARD.w, height: CARD.h, opacity: o, transform: `scaleX(${sx})`}}>
      <div style={{position: 'absolute', left: 0, top: -34, height: 34, padding: '0 12px', borderRadius: '8px 8px 0 0', background: face ? '#e9e3d3' : '#566175', fontFamily: mono, fontSize: 21, fontWeight: 700, lineHeight: '34px', color: face ? INK : '#c9d0dc', whiteSpace: 'nowrap'}}>{face ? name : '?'}</div>
      <div style={{position: 'absolute', inset: 0, borderRadius: '0 10px 10px 10px', background: face ? '#fff' : '#3c4656', border: `3px solid ${face ? '#c9c2b0' : '#566175'}`, boxShadow: ring > 0 ? `0 0 0 ${4 * ring}px ${rgba(C.gold, 0.85)}, 0 6px 16px rgba(0,0,0,.45)` : '0 6px 16px rgba(0,0,0,.45)', overflow: 'hidden'}}>
        {face ? <>
          <div style={{position: 'absolute', left: 12, top: 4, fontFamily: '"Times New Roman", serif', fontSize: 36, fontWeight: 700, color: '#000'}}>{h1}</div>
          <div style={{position: 'absolute', left: 12, right: 10, top: 52, fontFamily: '"Times New Roman", serif', fontSize: 21, color: '#000', lineHeight: 1.15}}>{p}</div>
        </> : <div style={{position: 'absolute', inset: 10, borderRadius: 6, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,.07) 0 8px, transparent 8px 16px)'}} />}
      </div>
    </div>
  );
};
const DrawerBack: React.FC<{k: number; open: number}> = ({k, open}) => {
  const dx = CAB.reach * open, x0 = CAB.x + CAB.w, y = DB[k];
  return open <= 0 ? null : <Svg>
    <rect x={x0} y={y} width={dx} height={120} fill="#33241a" stroke="#241910" strokeWidth={2} />
    <rect x={x0} y={y + 112} width={dx} height={8} fill="#4a3322" />
  </Svg>;
};
const DrawerFront: React.FC<{k: number; open: number}> = ({k, open}) => {
  const dx = CAB.reach * open, x0 = CAB.x + CAB.w, y = DB[k];
  return <Svg>
    {open > 0 ? <rect x={x0} y={y + 70} width={dx} height={50} fill="#6b4a33" stroke="#3a2a1d" strokeWidth={2} /> : null}
    <rect x={x0 + dx - 4} y={y - 14} width={22} height={148} rx={4} fill="#7a5539" stroke="#3a2a1d" strokeWidth={3} />
    <rect x={x0 + dx + 18} y={y + 46} width={16} height={46} rx={6} fill={BRASS} />
  </Svg>;
};
export const S0502: React.FC = () => {
  const S = useS();
  const cabO = S.ease('other', 14);
  const open0 = S.ease('other', 22, 12), open1 = S.ease('four', 22, 4);
  const tok0 = S.ease('other', 26, 30), tok1 = S.ease('four', 26, 20);
  const flip0 = S.ease('other', 16, 58), flip1 = S.ease('oops', 18);
  const place1 = S.ease('file', 22);
  const ring = S.on('still') ? Math.sin(Math.PI * S.lin('still', 26)) : 0;
  const cardX = (open: number) => CAB.x + CAB.w + CAB.reach * open - CAB.reach + 30;
  const tokX = (open: number, t: number) => lerp(1000, CAB.x + CAB.w + CAB.reach * open - 60, t);
  const plates = [['request_line ==', '"GET / HTTP/1.1"'], ['else']];
  return (<>
    <H at="other" color={C.gold}>Not found</H>
    {/* drawers behind, then what stands in them, then their near walls and fronts, then the cabinet's side */}
    <DrawerBack k={0} open={open0} /><DrawerBack k={1} open={open1} />
    {open0 > 0.4 ? <FileCard x={cardX(open0)} y={DB[0] + 100 - CARD.h} name="hello.html" h1="Hello!" p="Hi from Rust" flip={flip0} ring={ring} /> : null}
    {place1 > 0 ? <FileCard x={cardX(open1)} y={DB[1] + 100 - CARD.h - (1 - place1) * 90} name="404.html" h1="Oops!" p="Sorry, I don't know what you're asking for." flip={flip1} o={place1} ring={ring} /> : null}
    <Svg>
      {tok0 > 0 ? <Token x={tokX(open0, tok0)} y={DB[0] + 40} r={36} kind="root" o={cl01(tok0 * 3)} /> : null}
      {tok1 > 0 ? <Token x={tokX(open1, tok1)} y={DB[1] + 40} r={36} kind="other" o={cl01(tok1 * 3)} /> : null}
    </Svg>
    {tok0 > 0.9 ? <Lab x={tokX(open0, 1) - 60} y={DB[0] - 52} w={120} center s={24} mono c={C.text} o={cl01((tok0 - 0.9) * 10)}>/</Lab> : null}
    {tok1 > 0.9 ? <Lab x={tokX(open1, 1) - 60} y={DB[1] - 52} w={120} center s={24} mono c={C.text} o={cl01((tok1 - 0.9) * 10)}>/foo</Lab> : null}
    <DrawerFront k={0} open={open0} /><DrawerFront k={1} open={open1} />
    <Svg>
      <g opacity={cabO}>
        <rect x={CAB.x} y={CAB.top} width={CAB.w} height={CAB.bot - CAB.top} rx={10} fill="#5a3e2b" stroke="#2e1f14" strokeWidth={4} />
        <rect x={CAB.x - 12} y={CAB.top - 14} width={CAB.w + 24} height={20} rx={5} fill="#6b4a33" stroke="#2e1f14" strokeWidth={3} />
        {DB.map(y => <line key={y} x1={CAB.x + 16} x2={CAB.x + CAB.w - 4} y1={y + 136} y2={y + 136} stroke="#3a2a1d" strokeWidth={3} />)}
        {plates.map((pl, k) => {
          const y0 = k ? 650 : 270, h = pl.length * 30 + 24;
          return <g key={k}>
            <rect x={CAB.x + 24} y={y0} width={CAB.w - 48} height={h} rx={5} fill="#efe7d4" stroke={BRASS} strokeWidth={3} />
            {pl.map((t, i) => <text key={i} x={CAB.x + CAB.w / 2} y={y0 + 34 + i * 30} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={INK}>{t}</text>)}
          </g>;
        })}
      </g>
    </Svg>
    {/* the else branch, then what /foo gets */}
    <RustCard code={NOT_FOUND_ELSE} x={800} y={236} s={22} at="four" out="foo" hl={[
      {line: 1, at: 'four', d: 8, from: 22, to: 46, color: C.red},
      {line: 8, at: 'body', from: 9, to: 19, color: C.blue},
      {line: 2, at: 'file', from: 38, to: 48, color: C.gold},
    ]} />
    <TerminalCard x={800} y={236} w={640} s={22} at="foo" d={4} cmdAt="foo" cmd={CURL('/foo')} title="curl" rows={3} lines={CURL_404_HEAD.split('\n').map((t, i) => ({t, at: 'foo', d: 56 + i * 4}))} />
    {S.on('foo', 64) ? <Illus x={800} y={236 + 46 + 44 + 99 + 12} t="output trimmed" o={S.ease('foo', 10, 64)} /> : null}
    {S.on('foo', 30) ? <div style={{opacity: S.ease('foo', 14, 30)}}>
      <Browser x={1000} y={540} w={850} h={400} url="127.0.0.1:7878/foo" tab="Hello!" page="oops" />
    </div> : null}
    {S.on('foo', 44) ? <div style={{position: 'absolute', left: 1290, top: 482, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.red, border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 8, padding: '0 10px', opacity: S.ease('foo', 12, 44)}}>404 NOT FOUND</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 One missing backslash
const FS = 32, FCW = FS * 0.6, FLH = FS * 1.5;
const FK = {x: 70, y: 236};
const FOK = FORMAT_OK_FULL.split('\n'), FMISS = FORMAT_MISSING_FULL.split('\n');
const STRIP = {x: 120, y: 610, cell: 7};
const N_PAGE = 206, N_PUSH = 14;
/** Scissors, pivot at (0,0), blades pointing down; shut 0 open .. 1 closed. */
const Scissors: React.FC<{x: number; y: number; shut: number; o?: number}> = ({x, y, shut, o = 1}) => {
  const a = 16 * (1 - shut);
  const blade = 'M-5,0 L0,78 L6,0 Z';
  const handle = <g><path d="M0,0 L0,-26" stroke="#c9ced8" strokeWidth={6} /><ellipse cx={0} cy={-44} rx={14} ry={19} fill="none" stroke="#c94f4f" strokeWidth={7} /></g>;
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <g transform={`rotate(${-a})`}><path d={blade} fill="#dfe3ea" stroke="#9aa1ad" strokeWidth={1.5} /><g transform="rotate(14)">{handle}</g></g>
    <g transform={`rotate(${a})`}><path d={blade} fill="#cfd4dc" stroke="#9aa1ad" strokeWidth={1.5} /><g transform="rotate(-14)">{handle}</g></g>
    <circle r={5} fill="#7d8594" />
  </g>;
};
export const S0503: React.FC = () => {
  const S = useS();
  const g = rustGeom(FK.x, FK.y, FS);
  const W = 48 * FCW + 64 + 8;
  const lift = S.ease('leave', 20, 6);                    // the second backslash lifts away
  const dots = S.ease('thirteen', 24);
  const bsl = (r: number) => ({x: g.colX(FOK[r].length - 1), y: g.lineTop(r)});
  const stripO = S.ease('counts', 16);
  const push = S.ease('counts', 30, 40);                  // the 14 bytes at the front push the page right
  const cut = S.ease('never', 14);
  const fall = S.ease('never', 30, 12);
  const cx = (i: number) => STRIP.x + i * STRIP.cell;
  const rulerEnd = cx(N_PAGE);
  const lab = FK.x + W + 30;
  return (<>
    <H at="trap" color={C.red}>One missing backslash</H>
    <Ground x={FK.x} y={FK.y} w={W} h={44 + 5 * FLH} o={S.ease('trap', 12)} />
    {FOK.map((t, r) => {
      const missing = r === 2 && lift > 0;
      return <React.Fragment key={r}>
        <RLine t={missing ? FMISS[r] : t} x={g.colX(0)} y={g.lineTop(r)} s={FS} o={S.ease('trap', 12)} />
        {missing ? <div style={{position: 'absolute', left: bsl(2).x, top: bsl(2).y - lift * 70, fontFamily: mono, fontSize: FS, lineHeight: `${FLH}px`, color: C.gold, opacity: 1 - lift, fontWeight: 700}}>\</div> : null}
      </React.Fragment>;
    })}
    {/* one string over three lines */}
    {S.on('one') ? <div style={{position: 'absolute', left: g.colX(12) - 8, top: g.lineTop(1) - 2, width: 35 * FCW, height: 3 * FLH + 4, borderRadius: 10, border: `2.5px solid ${rgba(C.gold, 0.6 * S.ease('one', 12) * (1 - S.ease('each', 12)))}`}} /> : null}
    {S.on('each') ? [1, 2].map(r => <Mark key={r} x={bsl(r).x - 4} y={bsl(r).y} w={FCW + 8} h={FLH} p={S.ease('each', 10, (r - 1) * 8) * (r === 2 ? 1 - lift : 1)} c={C.gold} />) : null}
    {/* a backslash at a line's end: skip the break and the spaces after it (the leading spaces of the next line) */}
    {S.on('skip') ? [2, 3].map(r => {
      const p = S.ease('skip', 16, (r - 2) * 8) * (r === 3 ? 1 - S.ease('leave', 10) : 1) * (1 - S.ease('counts', 12));
      return <React.Fragment key={r}>
        <div style={{position: 'absolute', left: g.colX(0) - 4, top: g.lineTop(r) + 5, width: (13 * FCW + 6) * cl01(p * 1.4), height: FLH - 10, borderRadius: 6, opacity: p, background: `repeating-linear-gradient(135deg, ${rgba(C.teal, 0.28)} 0 6px, transparent 6px 12px)`, border: `2px solid ${rgba(C.teal, 0.7)}`}} />
        <div style={{position: 'absolute', left: bsl(r - 1).x + FCW + 6, top: bsl(r - 1).y, fontFamily: mono, fontSize: FS, lineHeight: `${FLH}px`, color: C.teal, opacity: p, textDecoration: 'line-through'}}>↵</div>
      </React.Fragment>;
    }) : null}
    {S.on('skip') ? <Lab x={lab} y={g.lineTop(1) + 8} s={26} c={C.teal} o={S.ease('skip', 12, 10) * (1 - S.ease('leave', 12))}>skipped: the line break and the spaces</Lab> : null}
    {/* now the break and the thirteen spaces belong to the string */}
    {dots > 0 ? <>
      <div style={{position: 'absolute', left: bsl(2).x + 6, top: bsl(2).y, fontFamily: mono, fontSize: FS, lineHeight: `${FLH}px`, color: C.gold, fontWeight: 700, opacity: dots}}>↵</div>
      {Array.from({length: 13}, (_, i) => <div key={i} style={{position: 'absolute', left: g.colX(i), width: FCW, textAlign: 'center', top: g.lineTop(3), fontFamily: mono, fontSize: FS, lineHeight: `${FLH}px`, fontWeight: 700, color: C.gold, opacity: cl01(dots * 2 - i / 13) * 0.8}}>·</div>)}
      <Lab x={lab} y={g.lineTop(3) + 8} s={26} c={C.gold} o={dots}>now in the string: a line break and 13 spaces</Lab>
    </> : null}
    {/* the body as a strip of bytes, and Content-Length's ruler */}
    {stripO > 0 ? <Svg>
      <g opacity={stripO}>
        {Array.from({length: N_PAGE + N_PUSH}, (_, i) => {
          const isPush = i < N_PUSH;
          if (isPush && push <= 0) return null;
          const idx = isPush ? i : i - N_PUSH;              // page byte index
          const x = isPush ? cx(i) : cx(idx + N_PUSH * push);
          const tail = !isPush && idx + N_PUSH >= N_PAGE;     // the bytes the ruler doesn't reach
          const y = STRIP.y + (tail ? fall * fall * 150 : 0);
          return <rect key={i} x={x + (tail ? fall * (idx - 192) * 3 : 0)} y={y} width={STRIP.cell - 1.5} height={34} rx={1.5} fill={isPush ? C.gold : tail && S.on('reads') ? C.red : '#d9d2c0'} opacity={(isPush ? push : 1) * (tail ? 1 - fall : 1)} />;
        })}
        {/* ruler */}
        <rect x={STRIP.x} y={STRIP.y + 48} width={N_PAGE * STRIP.cell} height={6} fill={C.teal} />
        {[0, 50, 100, 150, 206].map(n => <g key={n}><rect x={cx(n) - 1.5} y={STRIP.y + 42} width={3} height={18} fill={C.teal} /><text x={cx(n)} y={STRIP.y + 86} textAnchor="middle" fontFamily={mono} fontSize={22} fill={C.teal}>{n}</text></g>)}
        {/* scissors close at the ruler's end */}
        {cut > 0 ? <Scissors x={rulerEnd} y={STRIP.y - 34} shut={cut} o={cl01(cut * 3)} /> : null}
      </g>
    </Svg> : null}
    {stripO > 0 ? <Lab x={STRIP.x} y={STRIP.y - 46} s={24} c={C.dim} o={stripO}>the body, byte by byte; <span style={{color: C.teal}}>Content-Length: 206</span> counts only the file</Lab> : null}
    {S.on('reads') ? <div style={{position: 'absolute', left: rulerEnd + 40, top: STRIP.y + 60, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.red, opacity: S.ease('reads', 12), whiteSpace: 'pre'}}>{'body>↵</html>↵'}</div> : null}
    {/* curl's copy, cut in the middle of a tag */}
    <TerminalCard x={70} y={726} w={940} s={22} at="reads" d={10} cmdAt={S.at('reads', 20)} cmd={CURL('/foo')} title="curl" rows={5} lines={['…', ...CURL_CUT_TAIL.split('\n')].map((t, i) => ({t, at: 'never', d: 20 + i * 4}))}>
      {S.on('ends') ? <Mark x={32 + 2 * 13.2 - 4} y={46 + 22 + 4 * 33 - 2} w={2 * 13.2 + 8} h={37} p={S.ease('ends', 10)} c={C.red} /> : null}
    </TerminalCard>
    {S.on('never', 40) ? <Illus x={1030} y={740} t="output trimmed" o={S.ease('never', 10, 40)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Say only what differs
const BS = 22, BCW = BS * 0.6, BLH = BS * 1.5;
const deind = (t: string, n: number) => t.split('\n').map(l => l.slice(Math.min(n, l.length - l.trimStart().length)));
const L_LINES = deind(IF_BRANCH, 4).slice(1);           // the if branch's body
const R_LINES = deind(NOT_FOUND_ELSE, 4).slice(1, 12);  // the else branch's body
const ALL = REFACTOR_ALL.split('\n');
const FINAL = ALL.slice(20, 36).map(l => l.slice(4));    // let (status_line, filename) = … down to write_all
const PANE = {L: 70, R: 960, y: 300};
const FIN = {x: 400, y: 236};
const TOK = [{line: 0, col: 18, L: '"HTTP/1.1 200 OK"', R: '"HTTP/1.1 404 NOT FOUND"'}, {line: 1, col: 34, L: '"hello.html"', R: '"404.html"'}];
const blank = (t: string, col: number, len: number) => t.slice(0, col) + ' '.repeat(len) + t.slice(col + len);
export const S0504: React.FC = () => {
  const S = useS();
  const px = (side: 'L' | 'R', c: number) => PANE[side] + 32 + c * BCW;
  const py = (r: number) => PANE.y + 22 + r * BLH;
  const fx = (c: number) => FIN.x + 32 + c * BCW;
  const fy = (r: number) => FIN.y + 22 + r * BLH;
  const ov = path(S.f, [[S.at('rep', 24), 0], [S.at('rep', 48), 1], [S.at('rep', 70), 1], [S.at('rep', 92), 0]]);
  const dim = S.ease('rep', 16, 50);
  const give = S.ease('give', 34);
  const pat = S.ease('apart', 24);
  const fly = S.ease('pattern', 30);
  const whole = S.ease('whole', 22);
  const W = 57 * BCW + 72, Hh = 44 + 11 * BLH;
  const rOff = (PANE.L - PANE.R) * ov;                       // the else pane slides over the if pane and back
  const lit = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 10, d) * (1 - S.ease(k, 12, 50 + d)) : 0;
  const share = (r: number) => r === 1 || r === 10 ? S.ease('reads', 12) * (1 - S.ease('two', 10)) : 0;
  const both = S.ease('two', 12) * (1 - S.ease('give', 10));
  const phaseA = 1 - give, gO = 1 - whole;
  return (<>
    <H at="rep" color={C.gold}>Say only what differs</H>
    {/* phase A: the two branches side by side */}
    {phaseA > 0 ? <>
      <Ground x={PANE.L} y={PANE.y} w={W} h={Hh} o={phaseA} />
      <Ground x={PANE.R + rOff} y={PANE.y} w={W} h={Hh} o={phaseA * (1 - 0.9 * ov)} />
      <Lab x={PANE.L} y={PANE.y - 44} mono s={24} c={C.text} wt={500} o={phaseA}>if request_line == "GET / HTTP/1.1" {'{'}</Lab>
      <Lab x={PANE.R} y={PANE.y - 44} mono s={24} c={C.text} wt={500} o={phaseA}>{'} else {'}</Lab>
      {[0, 1].map(r => [PANE.L, PANE.R + rOff].map((x, k) => share(r === 0 ? 1 : 10) > 0 ? <div key={`${r}${k}`} style={{position: 'absolute', left: x + 14, top: py(r === 0 ? 1 : 10), width: W - 28, height: BLH, borderRadius: 6, background: rgba(C.blue, 0.16 * share(r === 0 ? 1 : 10))}} /> : null))}
    </> : null}
    {give > 0 ? <Ground x={FIN.x} y={FIN.y} w={70 * BCW + 72} h={44 + 16 * BLH} o={give * gO} /> : null}
    {/* the lines: shared ones dim, then drop beneath and merge; the two tokens of each pane fly into a pair */}
    {L_LINES.map((t, r) => {
      if (r === 0) return <RLine key={r} t={blank(t, 18, 17)} x={px('L', 0)} y={py(0)} s={BS} o={(1 - dim * 0.65) * phaseA} />;
      const x = lerp(px('L', 0), fx(0), give), y = lerp(py(r), fy(r + 5), give);
      const t2 = r === 1 ? FINAL[6] : t;
      return <React.Fragment key={r}>
        <RLine t={r === 1 ? blank(t, 34, 12) : t} x={x} y={y} s={BS} o={(1 - dim * 0.65 * (1 - give)) * (r === 1 ? 1 - give : 1) * gO} />
        {r === 1 ? <RLine t={t2} x={x} y={y} s={BS} o={give * gO} /> : null}
      </React.Fragment>;
    })}
    {R_LINES.map((t, r) => {
      const x = lerp(px('R', 0) + rOff, fx(0), give), y = lerp(py(r), r === 0 ? fy(3) : fy(r + 5), give);
      const tt = r === 0 ? blank(t, 18, 24) : r === 1 ? blank(t, 34, 10) : t;
      return <RLine key={r} t={tt} x={x} y={y} s={BS} o={(1 - dim * 0.65) * (1 - give) * (r === 0 ? 1 : 1)} />;
    })}
    {/* the four bright tokens */}
    {TOK.map((tk, i) => (['L', 'R'] as const).map(side => {
      const row = side === 'L' ? 1 : 3;
      const col = i === 0 ? 5 : side === 'L' ? 24 : 31;
      const x = lerp(px(side, tk.col) + (side === 'R' ? rOff : 0), fx(col), give), y = lerp(py(tk.line), fy(row), give);
      const k = i === 0 ? 'sl' : 'fn';
      const hl = Math.max(lit(k, side === 'L' ? 0 : 6), both * 0.45);
      return <div key={`${i}${side}`} style={{position: 'absolute', left: x, top: y, height: BLH, lineHeight: `${BLH}px`, fontFamily: mono, fontSize: BS, whiteSpace: 'pre', color: R.str, opacity: gO, background: hl > 0 ? rgba(C.gold, 0.22 * hl) : undefined, borderRadius: 6, boxShadow: hl > 0 ? `0 0 0 2px ${rgba(C.gold, hl)}` : undefined}}>{tk[side]}</div>;
    }))}
    {/* phase C: the if/else gives back a pair; a pattern takes it apart */}
    {give > 0 ? <>
      <RLine t={' '.repeat(30) + FINAL[0].slice(30)} x={fx(0)} y={fy(0)} s={BS} o={give * gO} />
      {[1, 3].map(r => <RLine key={r} t={FINAL[r].replace(/"[^"]*"/g, m => ' '.repeat(m.length))} x={fx(0)} y={fy(r)} s={BS} o={S.ease('give', 14, 20) * gO} />)}
      {[2, 4].map(r => <RLine key={r} t={FINAL[r]} x={fx(0)} y={fy(r)} s={BS} o={S.ease('give', 14, 14) * gO} />)}
      {pat > 0 ? <div style={{position: 'absolute', left: fx(0), top: fy(0), height: BLH, overflow: 'hidden', width: 30 * BCW * pat}}><RLine t={FINAL[0].slice(0, 30)} x={0} y={0} s={BS} /></div> : null}
      {/* the chosen pair's halves fly into the two names */}
      {fly > 0 && fly < 1 ? [[5, 5, 17], [24, 18, 26]].map(([c0, c1, len], k) => (
        <div key={k} style={{position: 'absolute', left: lerp(fx(c0), fx(c1), smooth(fly)), top: lerp(fy(1), fy(0), smooth(fly)) - Math.sin(Math.PI * fly) * 40, fontFamily: mono, fontSize: BS, color: C.gold, whiteSpace: 'pre', opacity: Math.sin(Math.PI * fly), fontWeight: 700}}>{k ? '"hello.html"' : '"HTTP/1.1 200 OK"'}</div>
      )) : null}
      {S.on('pattern', 26) ? [[5, 11], [18, 8]].map(([c, n], k) => <Mark key={k} x={fx(c) - 4} y={fy(0)} w={n * BCW + 8} h={BLH} p={S.ease('pattern', 10, 26) * (1 - S.ease('once', 12))} c={C.gold} />) : null}
      {S.on('once') ? <div style={{position: 'absolute', left: FIN.x + 14, top: fy(6) - 2, width: 70 * BCW + 44, height: 10 * BLH + 4, borderRadius: 8, background: rgba(C.blue, 0.1 * S.ease('once', 12) * (1 - S.ease('place', 12)))}} /> : null}
      {S.on('place') ? [1, 3].map(r => <Mark key={r} x={fx(4) - 4} y={fy(r)} w={(FINAL[r].length - 4) * BCW + 8} h={BLH} p={S.ease('place', 10) * (1 - S.ease('whole', 10))} c={C.gold} fill={0.08} />) : null}
      {S.on('plain') ? <Lab x={FIN.x + 70 * BCW + 72 + 24} y={fy(2) - 2} s={26} c={C.gold} o={S.ease('plain', 12) * gO}>← the whole difference</Lab> : null}
    </> : null}
    {/* the whole server */}
    {whole > 0 ? <>
      <RustCard code={ALL.slice(16).join('\n')} x={70} y={236} s={22} at="whole" border={C.gold}>
        <div style={{position: 'absolute', right: 18, top: 16, fontFamily: mono, fontSize: 22, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '1px 12px', opacity: S.ease('whole', 12, 14)}}>37 lines in all</div>
      </RustCard>
    </> : null}
    {S.on('slash') ? <div style={{opacity: S.ease('slash', 14)}}><Browser x={1130} y={236} w={720} h={330} url="127.0.0.1:7878" tab="Hello!" page="hello" /></div> : null}
    {S.on('else') ? <div style={{opacity: S.ease('else', 14)}}><Browser x={1130} y={610} w={720} h={330} url="127.0.0.1:7878/foo" tab="Hello!" page="oops" /></div> : null}
    {S.on('else', 16) ? <div style={{position: 'absolute', left: 1130, top: 952, fontFamily: mono, fontSize: 22, fontWeight: 700, color: C.red, opacity: S.ease('else', 12, 16)}}>404 NOT FOUND</div> : null}
  </>);
};
