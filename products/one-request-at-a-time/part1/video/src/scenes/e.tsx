// "Writing a response": nineteen bytes, a real page, and the same page for every path.
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim} from '../motifs';
import {Browser, browserGeom} from '../shop';
import {mono, lerp, cl01, smooth, Mark, CURL} from '../world';
import {OK_RESPONSE, OK_WRITE, OK_BYTES, HTML_LINES, HELLO_HTML, CURL_HTML, CURL_ELSE_HEAD, HTML_FN, WARN_TRIM} from '../code';

/** A grammar card: rows of words, each word lit on its own cue. */
type GW = {w: string; k?: string; c?: string};
const Grammar: React.FC<{x: number; y: number; rows: GW[][]; rowAt: (string | undefined)[]; strike?: string}> = ({x, y, rows, rowAt, strike}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: x, top: y, padding: '18px 26px', background: R.code, border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 16}}>
      {rows.map((ln, i) => {
        const ra = rowAt[i];
        const rowO = ra ? S.ease(ra, 12) : 1;
        return <div key={i} style={{fontFamily: mono, fontSize: 30, lineHeight: '46px', whiteSpace: 'pre', opacity: 0.25 + 0.75 * rowO}}>
          {ln.map((w, j) => {
            const on = w.k && S.on(w.k) ? S.ease(w.k, 10) : 0;
            const struck = strike && w.k === strike && S.on(strike);
            return <span key={j} style={{color: on > 0 ? (w.c ?? C.gold) : C.text, textDecoration: struck ? 'line-through' : undefined}}>{w.w}</span>;
          })}
        </div>;
      })}
    </div>
  );
};

// ------------------------------------------------------------------ S0401 Nineteen bytes
const G1: GW[][] = [
  [{w: 'HTTP-Version', k: 'ver', c: C.teal}, {w: ' '}, {w: 'Status-Code', k: 'code', c: C.green}, {w: ' '}, {w: 'Reason-Phrase', k: 'reason', c: C.gold}, {w: ' '}, {w: 'CRLF', k: 'status', c: C.gold}],
  [{w: 'headers', k: 'rest', c: C.blue}, {w: ' '}, {w: 'CRLF', k: 'rest', c: C.gold}],
  [{w: 'message-body', k: 'rest', c: C.blue}],
];
const CHIPS = [...'HTTP/1.1 200 OK', '\\r', '\\n', '\\r', '\\n'];
const B1 = {x: 1290, y: 300, w: 560, h: 420};
const CH1 = {x: 90, y: 640, w: 54, gap: 6};
const chipX = (i: number) => CH1.x + i * (CH1.w + CH1.gap);
export const S0401: React.FC = () => {
  const S = useS();
  const g = browserGeom(B1.x, B1.y, B1.w, B1.h);
  const big = S.ease('smallest', 16, 30);                 // the string set large
  const lift = (i: number) => S.ease('nineteen', 14, i * 2); // its characters lift into chips
  const count = (i: number) => S.on('nineteen', 30 + i * 3) ? S.ease('nineteen', 6, 30 + i * 3) : 0;
  const send = (i: number) => smooth(cl01((S.f - S.at('write', 16) - i * 1.2) / 26));
  const loading = S.on('load') && !S.on('blank');
  const wipe = S.ease('blank', 24);
  const page = S.on('blank') ? 'blank' : S.on('load') ? 'blank' : 'error';
  // the big string: one span per character, so each chip rises from its own letter
  const BS = 50, BCW = BS * 0.6, BIG = {x: 90, y: 620};
  const bigText = 'HTTP/1.1 200 OK\\r\\n\\r\\n';
  const srcX = (i: number) => BIG.x + (i < 15 ? i : 15 + (i - 15) * 2) * BCW;
  return (<>
    <H at="same" color={C.green}>Nineteen bytes</H>
    <div style={{opacity: S.ease('same', 14, 8)}}><Grammar x={90} y={230} rows={G1} rowAt={['status', 'rest', 'rest']} /></div>
    {S.on('ok') ? <Lab x={960} y={252} s={28} c={C.green} o={S.ease('ok', 14)}>200: success</Lab> : null}
    <RustCard code={`${OK_RESPONSE}\n${OK_WRITE}`} x={90} y={450} s={28} at="smallest" lineAt={[undefined, 'write']} hl={[
      {line: 0, at: 'smallest', from: 15, to: 40, color: C.gold, out: 'write'},
      {line: 1, at: 'write', from: 7, to: 16, color: C.blue, out: 'asb'},
      {line: 1, at: 'asb', from: 17, to: 36, color: C.teal, out: 'load'},
      {line: 1, at: 'asb', d: 40, from: 37, to: 46, color: C.red, out: 'load'},
    ]} />
    {/* the string, large; then its 19 bytes as chips */}
    {S.on('smallest', 30) && !S.on('nineteen', 30) ? <div style={{position: 'absolute', left: BIG.x, top: BIG.y + (1 - big) * 20, fontFamily: mono, fontSize: BS, fontWeight: 700, whiteSpace: 'pre', opacity: big * (1 - S.ease('nineteen', 10, 18)), color: C.gold}}>{bigText}</div> : null}
    {S.on('nineteen') ? CHIPS.map((ch, i) => {
      const l = lift(i), sd = send(i);
      if (sd >= 1) return null;
      const x0 = lerp(srcX(i), chipX(i), l), y0 = lerp(BIG.y + 6, CH1.y, l) - Math.sin(Math.PI * l) * 26;
      const tx = g.page.x + 60 + (i % 10) * 46, ty = g.page.y + 80 + Math.floor(i / 10) * 50;
      const x = lerp(x0, tx, sd), y = lerp(y0, ty, sd) + Math.sin(Math.PI * sd) * 50;
      const crlf = i >= 15;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: CH1.w, height: 58, borderRadius: 10, background: crlf ? rgba(C.gold, 0.2) : '#2a303a', border: `2.5px solid ${crlf ? C.gold : '#4a5262'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: crlf ? 24 : 30, fontWeight: 700, color: crlf ? C.gold : C.text, opacity: (S.on('nineteen', 18) ? 1 : l) * (1 - sd * sd), transform: `scale(${1 - 0.45 * sd})`}}>{ch === ' ' ? '␣' : ch}</div>;
    }) : null}
    {CHIPS.map((_, i) => { const c = count(i) * (1 - S.ease('write', 12, 10)); return c > 0 ? <div key={i} style={{position: 'absolute', left: chipX(i), top: CH1.y + 66, width: CH1.w, textAlign: 'center', fontFamily: mono, fontSize: 22, color: i === 18 ? C.gold : C.dim, fontWeight: i === 18 ? 700 : 400, opacity: c}}>{i + 1}</div> : null; })}
    {/* the browser */}
    {S.on('write') ? <div style={{opacity: S.ease('write', 12)}}>
      <Browser x={B1.x} y={B1.y} w={B1.w} h={B1.h} url="127.0.0.1:7878" tab="127.0.0.1:7878" page={page} error="The connection was reset." loading={loading ? (S.f - S.at('load')) * 14 : undefined} />
      <Illus x={B1.x} y={B1.y + B1.h + 16} />
    </div> : null}
    {/* a blank page: the squares that mean "nothing here" */}
    {wipe > 0 ? <Fx x={g.page.x + 2} y={g.page.y} w={g.page.w - 4} h={g.page.h - 2} effects={[checkerboard({colors: ['#ffffff', '#d2d2d2'], cellSize: 40, maskToSourceAlpha: true})]}>
      <div style={{position: 'absolute', left: 0, top: 0, width: (g.page.w - 4) * wipe, height: g.page.h - 2, background: '#fff', borderRadius: '0 0 14px 14px'}} />
    </Fx> : null}
    {S.on('blank', 14) ? <>
      <div style={{position: 'absolute', left: B1.x + 200, top: B1.y + B1.h + 14, fontFamily: mono, fontSize: 24, fontWeight: 700, color: C.green, border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 8, padding: '2px 10px', opacity: S.ease('blank', 12, 14)}}>200 OK</div>
      <Lab x={B1.x} y={B1.y + B1.h + 70} s={24} c={C.dim} o={S.ease('blank', 12, 22)}>the 19 bytes that came back:</Lab>
      <div style={{position: 'absolute', left: B1.x, top: B1.y + B1.h + 104, fontFamily: mono, fontSize: 26, color: C.text, opacity: S.ease('blank', 12, 28)}}>{OK_BYTES}</div>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 A real page
const TREE = [{t: 'hello/', d: 0, k: 'dir'}, {t: 'Cargo.toml', d: 1}, {t: 'src/', d: 1, k: 'dir'}, {t: 'main.rs', d: 2}, {t: 'hello.html', d: 1, k: 'new'}];
const B2 = {x: 1250, y: 236, w: 600, h: 400};
const METER = {x: 1250, y: 690, w: 600};
const HC = {x: 500, y: 236, s: 20};
const CODE2 = {x: 70, y: 236, s: 24};
export const S0402: React.FC = () => {
  const S = useS();
  const g = browserGeom(B2.x, B2.y, B2.w, B2.h);
  const treeO = S.ease('send', 14, 6) * (1 - S.ease('reads', 16));
  const newRow = S.sp('file');
  const pour = S.ease('reads', 30, 10);                  // the file's text pours into `contents`
  const cg = rustGeom(CODE2.x, CODE2.y, CODE2.s);
  const cx = cg.colX(4), cy = cg.lineY(1);
  const fill = S.on('run') ? smooth(cl01((S.f - S.at('run', 20)) / 60)) : 0;
  const bytes = Math.round(176 * fill);
  const meterO = S.ease('cl', 16);
  const settle = S.ease('run', 30, 50);
  const lp = cl01((S.f - S.at('run', 16)) / 90);
  const termAt = S.at('run', 24);
  const tg = termGeom(70, 236, 22);
  return (<>
    <H at="send" color={C.green}>A real page</H>
    {/* the project folder */}
    {treeO > 0 ? <div style={{position: 'absolute', left: 90, top: 250, opacity: treeO}}>
      {TREE.map((r, i) => {
        const isNew = r.k === 'new';
        if (isNew && !S.on('file')) return null;
        return <div key={i} style={{position: 'absolute', left: r.d * 36 + (isNew ? (1 - newRow) * 60 : 0), top: i * 50, opacity: isNew ? newRow : 1, display: 'flex', alignItems: 'center', gap: 12, fontFamily: mono, fontSize: 28, color: isNew ? C.gold : r.k === 'dir' ? C.blue : C.text, fontWeight: isNew ? 700 : 400, whiteSpace: 'pre'}}>
          <span style={{display: 'inline-block', width: 22, height: r.k === 'dir' ? 16 : 24, borderRadius: 3, background: r.k === 'dir' ? rgba(C.blue, 0.6) : isNew ? rgba(C.gold, 0.6) : rgba(C.text, 0.35)}} />{r.t}
        </div>;
      })}
      {S.on('beside') ? <svg width={400} height={260} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d={`M14,30 V${4 * 50 + 22} M14,${2 * 50 + 22} H32 M14,${4 * 50 + 22} H32`} stroke={C.teal} strokeWidth={3} fill="none" opacity={S.ease('beside', 14)} />
      </svg> : null}
    </div> : null}
    {S.on('beside') && treeO > 0 ? <Lab x={90} y={520} s={26} c={C.teal} o={S.ease('beside', 14, 8) * treeO}>beside src/, not inside it</Lab> : null}
    {/* hello.html, then poured into `contents` */}
    {S.on('html') && pour < 1 ? <div style={{position: 'absolute', left: lerp(HC.x, cx, pour), top: lerp(HC.y, cy - 10, pour), transformOrigin: '0 0', transform: `scale(${lerp(1, 0.06, pour)})`, opacity: S.ease('html', 12) * (1 - pour * pour)}}>
      <RustCard code={HELLO_HTML} x={0} y={0} s={HC.s} title="hello.html" border={C.gold} />
    </div> : null}
    {/* the new lines of handle_connection */}
    <RustCard code={HTML_LINES} x={CODE2.x} y={CODE2.y} s={CODE2.s} at="reads" out={S.at('run', 18)} lineAt={[undefined, undefined, 'cl', undefined, 'cl', 'cl', 'cl', 'cl', 'cl']} hl={[
      {line: 1, at: 'reads', d: 30, from: 4, to: 12, color: C.gold, out: 'cl'},
      {line: 6, at: 'cl', d: 8, from: 5, to: 30, color: C.teal},
    ]} />
    {/* the browser and its meter */}
    <Browser x={B2.x} y={B2.y} w={B2.w} h={B2.h} url="127.0.0.1:7878" tab={settle > 0.5 ? 'Hello!' : '127.0.0.1:7878'} page={settle > 0 ? 'hello' : 'checker'} pageO={settle} style={{opacity: S.ease('send', 14)}} />
    {settle > 0 && settle < 1 ? <div style={{position: 'absolute', left: g.page.x, top: g.page.y, width: g.page.w, height: g.page.h, background: '#fff', opacity: 1 - settle, borderRadius: '0 0 14px 14px', backgroundImage: 'conic-gradient(#cfcfcf 25%, #ffffff 0 50%, #cfcfcf 0 75%, #ffffff 0)', backgroundSize: '40px 40px', WebkitMaskImage: `linear-gradient(90deg, transparent ${settle * 100 - 30}%, black ${settle * 100 + 10}%)`, maskImage: `linear-gradient(90deg, transparent ${settle * 100 - 30}%, black ${settle * 100 + 10}%)`}} /> : null}
    {/* warm light spilling in from the page's left edge */}
    {lp > 0 && lp < 1 ? <Fx x={g.page.x} y={g.page.y} w={g.page.w} h={g.page.h - 2} style={{opacity: 0.8 * Math.pow(Math.sin(Math.PI * lp), 0.6), WebkitMaskImage: 'radial-gradient(ellipse 90% 95% at 0% 50%, black 15%, transparent 85%)', maskImage: 'radial-gradient(ellipse 90% 95% at 0% 50%, black 15%, transparent 85%)'}} effects={[lightLeak({seed: 4, hueShift: 10, progress: lerp(0.15, 0.85, lp)})]}>
      <div style={{position: 'absolute', inset: 0, background: '#000'}} />
    </Fx> : null}
    {meterO > 0 ? <div style={{position: 'absolute', left: METER.x, top: METER.y, width: METER.w, opacity: meterO}}>
      <div style={{fontFamily: mono, fontSize: 26, color: C.text, marginBottom: 10}}><span style={{color: C.teal}}>Content-Length:</span> <span style={{color: C.gold, fontWeight: 700}}>176</span><span style={{color: C.dim, fontSize: 22, marginLeft: 26}}>{S.on('run') ? `${bytes} of 176 bytes` : ''}</span></div>
      <div style={{position: 'relative', height: 40, borderRadius: 10, background: '#20242c', border: '2px solid #3a404d', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: `linear-gradient(90deg, ${rgba(C.gold, 0.55)}, ${C.gold})`}} />
        {Array.from({length: 11}, (_, k) => <div key={k} style={{position: 'absolute', left: `${(k * 16 / 176) * 100}%`, top: 26, width: 2, height: 12, background: rgba(C.text, 0.4)}} />)}
      </div>
      <div style={{position: 'absolute', right: -4, top: 30, width: 6, height: 60, borderRadius: 3, background: C.gold}} />
    </div> : null}
    {S.on('how') ? <Lab x={METER.x} y={METER.y + 104} s={24} c={C.dim} o={S.ease('how', 14)}>how much the client should read</Lab> : null}
    {/* curl shows all of it */}
    <TerminalCard x={70} y={236} w={560} s={22} at={termAt} cmdAt={termAt} cmd={CURL('/')} title="curl" lines={CURL_HTML.split('\n')} stagger={2}>
      {S.on('status') ? <Mark x={22} y={tg.lineTop(1) - 236 - 2} w={15 * 13.2 + 20} h={tg.lh + 4} p={S.ease('status', 10)} c={C.green} /> : null}
      {S.on('len') ? <Mark x={22 + 16 * 13.2} y={tg.lineTop(2) - 236 - 2} w={3 * 13.2 + 20} h={tg.lh + 4} p={S.ease('len', 10)} c={C.gold} /> : null}
      {S.on('empty') ? <Mark x={22} y={tg.lineTop(3) - 236 - 2} w={516} h={tg.lh + 4} p={S.ease('empty', 10)} c={C.teal} /> : null}
    </TerminalCard>
    {S.on('empty') ? <Lab x={660} y={tg.lineTop(3) - 4} s={24} c={C.teal} o={S.ease('empty', 12)}>← the empty line</Lab> : null}
    {S.on('empty', 16) ? <Lab x={660} y={tg.lineTop(9)} s={24} c={C.dim} o={S.ease('empty', 12, 16)}>← the file</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Asking for something else (pause beat)
const B3 = {x: 960, y: 236, w: 890, h: 400};
const FN = {x: 70, y: 236, s: 20};
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const fg = rustGeom(FN.x, FN.y, FN.s, 'x');
  const url = '127.0.0.1:7878/something-else';
  const typed = S.on('path') ? url.length * S.lin('path', 30) : 14;
  const same = S.on('same');
  const chip = S.ease('never', 30, 16);                   // the request flies into handle_connection
  const thread = S.ease('never', 24, 48);                 // a line from `stream` to `http_request`
  const nothing = S.ease('everyone', 30);                 // and from there to nothing
  const endY = fg.lineY(19) + 6;
  return (<>
    <div style={{opacity: dim}}><H at="ask" color={C.green}>Asking for something else</H></div>
    <TerminalCard x={70} y={236} w={840} s={22} at="ask" cmdAt="ask" cmd={CURL('/something-else')} title="curl" rows={3} out="never" lines={CURL_ELSE_HEAD.split('\n').map(t => ({t, at: 'same', d: 4}))} />
    {S.on('same', 10) && !S.on('never') ? <Illus x={70} y={440} t="output trimmed" o={S.ease('same', 10, 10) * (1 - S.lin('never', 8))} /> : null}
    <Browser x={B3.x} y={B3.y} w={B3.w} h={B3.h} url={url} typed={typed} tab={same ? 'Hello!' : '127.0.0.1:7878/something-else'} page={same ? 'hello' : 'blank'} pageO={S.ease('same', 12)} style={{opacity: S.ease('ask', 14)}} />
    {/* the request goes in, reaches http_request, and goes nowhere */}
    <RustCard code={HTML_FN} x={FN.x} y={FN.y} s={FN.s} at="never" title="src/main.rs" dimLines={[{lines: [1, ...Array.from({length: 16}, (_, k) => k + 3)], at: S.at('never', 50)}]} hl={[
      {line: 0, at: 'never', d: 40, from: 21, to: 42, color: C.gold},
      {line: 2, at: 'never', d: 66, from: 8, to: 20, color: C.gold},
    ]} />
    {S.on('never', 16) && chip < 1 ? <div style={{position: 'absolute', left: lerp(B3.x + 200, fg.colX(21), chip), top: lerp(B3.y + 70, fg.lineTop(0), chip), fontFamily: mono, fontSize: lerp(24, 18, chip), fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: '2px 10px', whiteSpace: 'pre', opacity: 1 - chip * chip}}>GET /something-else HTTP/1.1</div> : null}
    {thread > 0 ? <Svg>
      <path d={`M${fg.colX(28)},${fg.lineTop(1) + 1} H${fg.colX(2)} V${fg.lineY(2)} H${fg.colX(7.6)}`} fill="none" stroke={C.gold} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - thread} />
      {nothing > 0 ? <g>
        <path d={`M${fg.colX(2)},${fg.lineY(2) + 4} H${FN.x + 14} V${lerp(fg.lineY(2) + 6, endY, nothing)}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 8" opacity={0.8} />
        <circle cx={FN.x + 14} cy={endY} r={9} fill="none" stroke={C.gold} strokeWidth={3} opacity={cl01(nothing * 3 - 2)} />
        <path d={`M${FN.x + 7},${endY + 7} L${FN.x + 21},${endY - 7}`} stroke={C.gold} strokeWidth={3} opacity={cl01(nothing * 3 - 2)} />
      </g> : null}
    </Svg> : null}
    {/* the compiler noticed */}
    <CompilerMessage text={WARN_TRIM} x={B3.x} y={680} s={22} at="compiler" />
    {S.on('compiler', 10) ? <Illus x={B3.x} y={680 + 44 + 5 * 33 + 14} t="output trimmed" o={S.ease('compiler', 10, 10)} /> : null}
    {S.on('unused') ? <Mark x={B3.x + 32 + 26 * 13.2 - 6} y={680 + 22 - 2} w={14 * 13.2 + 12} h={33 + 4} p={S.ease('unused', 10)} c={C.gold} /> : null}
    <Question at="q">What comes back?</Question>
    <Ring x={1680} y={840} />
  </>);
};
