// "Make it pass".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, Chip, In, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Lab, Illus, Fx, Tick} from '../motifs';
import {ClipBack, ClipFront, Fig, MugWall, Portrait, StripG, Strip, Tx, mono, lerp, smooth, PAPER, INK} from '../world';
import {PoemCard} from '../poem';
import {LINES_FN, E0308_HEAD, E0308_BODY, CONTAINS_IF, SEARCH_FN, T_OK, T_OK_RESULT, FROG_CMD, FROG_OUT, BODY_CMD, BODY_OUT, MONO_CMD} from '../code';
import {scanlines} from '@remotion/effects/scanlines';
import {magnify} from '@remotion/effects/magnify';

const L3 = ['Rust:', 'safe, fast, productive.', 'Pick three.'];

// ------------------------------------------------------------------ S0301 Line by line
const Reel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x},${y}) rotate(${a})`}><circle r={r} fill="#2a2f3b" stroke="#6d7588" strokeWidth={6} /><circle r={r * 0.62} fill="#141820" />
    {[0, 120, 240].map(k => <path key={k} transform={`rotate(${k})`} d={`M-9,0 L-13,${-r + 6} L13,${-r + 6} L9,0 Z`} fill="#6d7588" />)}<circle r={r * 0.2} fill="#c9ced9" /></g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const s = 22, Y = 486, g = rustGeom(60, Y, s, 'src/lib.rs');
  const steps: [string, string, number, string][] = [['1', 'take one line at a time', 0, 'line'], ['2', 'does it contain the query? keep it', 0, 'keep'], ['3', 'if not, do nothing', 64, 'keep'], ['4', 'at the end, return what you kept', 0, 'end']];
  // the scan: one pass per line, and the reel turns with it
  const scan = interpolate(S.f, [S.at('line', -6), S.at('line', 100)], [0, 1], CL), sc = Math.max(0, Math.min(1, (S.f - S.at('line', -6)) / 8)) * interpolate(S.f, [S.at('line', 96), S.at('line', 116)], [1, 0], CL);
  const apart = [0, 1, 2].map(i => smooth((scan * 3.2 - i) * 1.3 - 0.15));
  const iter = S.on('iter') ? (S.f - S.at('iter')) / 22 : -1; // which strip the iterator is handing over
  const turn = scan * 520 + (iter >= 0 ? Math.min(iter, 3.2) * 120 : 0);
  const SW = 640, SH = 400, SX = 1140, SY = 262;
  const eg = msgGeom(60, 782, 21);
  const ERR = [...E0308_HEAD.split('\n'), '  …', ...E0308_BODY.split('\n')].join('\n');
  return (<>
    <H at="now" color={C.green}>Line by line</H>
    {steps.map(([n, t, d, k]) => S.on(k, d) ? <In key={n} at={k} d={d} x={100} y={222 + (+n - 1) * 60} from="left"><div style={{display: 'flex', gap: 18, alignItems: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text}}><span style={{fontFamily: mono, fontWeight: 700, fontSize: 24, color: C.bg, background: C.green, width: 40, height: 40, borderRadius: 20, textAlign: 'center', lineHeight: '40px'}}>{n}</span>{t}</div></In> : null)}
    <RustCard x={60} y={Y} s={s} at="lines" title="src/lib.rs" code={LINES_FN} hl={[{line: 1, at: 'lines', d: 12, from: 16, to: 32, color: C.gold}]} />
    {S.on('wont') ? <CompilerMessage text={ERR} x={60} y={782} s={21} w={900} at="wont"><div style={{position: 'absolute', left: eg.colX(33) - 66, top: eg.lineTop(4) - 782 + 1, width: 11 * eg.cw + 8, height: eg.lh - 3, borderRadius: 6, border: `3px solid ${C.red}`, opacity: S.ease('nothing', 10)}} /></CompilerMessage> : null}
    {S.on('wont') ? <Lab x={794} y={794} s={20} o={S.ease('wont', 12, 10)}>output trimmed</Lab> : null}
    <Svg>
      <g opacity={S.ease('now', 14)} transform={`translate(0,${(1 - S.ease('now', 20)) * 40})`}>
        {/* the reader */}
        <path d="M1094,206 L1826,206 L1856,740 L1064,740 Z" fill="#2c3340" /><path d="M1094,206 L1826,206 L1818,232 L1102,232 Z" fill="#454e60" />
        <rect x={SX - 26} y={SY - 22} width={SW + 52} height={SH + 44} rx={22} fill="#12151c" />
        <path d="M1040,740 L1880,740 L1880,884 L1040,884 Z" fill="#39414f" /><path d="M1040,740 L1880,740 L1880,754 L1040,754 Z" fill="#525c70" /><rect x={1028} y={884} width={872} height={26} rx={6} fill="#222731" />
        <path d="M1180,812 C1300,742 1620,742 1740,812" fill="none" stroke="#b98f3e" strokeWidth={7} opacity={0.7} />
        <Reel x={1160} y={816} r={60} a={turn} /><Reel x={1760} y={816} r={60} a={turn} />
        <rect x={1392} y={792} width={136} height={60} rx={8} fill="#12151c" /><rect x={1406} y={806} width={108} height={32} rx={4} fill="#ffdf9a" opacity={0.85} />
      </g>
    </Svg>
    <div style={{opacity: S.on('now', 8) ? 1 : 0}}>
      <Fx x={SX} y={SY} w={SW} h={SH} effects={sc > 0.02 ? [scanlines({amount: 0.6 * sc, spacing: 9, thickness: 4, offset: S.f * 2.2})] : []}>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, #cfe0cf, #93ac9a)', borderRadius: 14}} />
        {/* the band that reads */}
        {sc > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 30 + scan * 330 - 30, height: 64, background: `rgba(255,255,235,${0.5 * sc})`}} /> : null}
        {L3.map((t, i) => {
          const p = apart[i], out = iter >= i ? smooth(Math.min(1, iter - i)) : 0;
          return <div key={i} style={{position: 'absolute', left: lerp(44, 26, p) + out * 34, top: lerp(128 + i * 48, 44 + i * 116, p), width: 560, height: 78, boxSizing: 'border-box', background: `rgba(246,240,222,${p})`, boxShadow: p > 0.2 ? `0 ${8 * p}px 18px rgba(0,0,0,${0.35 * p})` : undefined, border: out > 0 ? `4px solid ${C.gold}` : '4px solid transparent',
            fontFamily: mono, fontSize: 34, fontWeight: 600, color: INK, lineHeight: '70px', paddingLeft: 18, whiteSpace: 'pre'}}>{t}</div>;
        })}
      </Fx>
    </div>
    {S.on('iter') ? <Lab x={1040} y={930} w={840} center s={28} c={C.gold} o={S.ease('iter', 12)}>an iterator: one line after another</Lab> : null}
    {void g}
  </>);
};

// ------------------------------------------------------------------ S0302 Does it contain the word?
export const S0302: React.FC = () => {
  const S = useS();
  const g = rustGeom(60, 240, 27, undefined);
  // lens path in the strips' own box
  const BX = 700, BY = 214, BW = 1160, BH = 760, TS = 60, cw = TS * 0.6, TX = 130, YY = [150, 380, 610];
  const dx = TX + 17 * cw; // the middle of "duct" in "safe, fast, productive."
  const k: [number, number, number][] = [[S.at('card', 10), 60, YY[0]], [S.at('contains', -6), TX + 5 * cw, YY[0]], [S.at('contains', 8), TX + 5 * cw, YY[0]], [S.at('contains', 30), TX, YY[1]], [S.at('any', 16), TX + 22 * cw, YY[1]],
    [S.at('any', 30), TX + 22 * cw, YY[1]], [S.at('any', 46), TX, YY[2]], [S.at('mid', -14), TX + 10 * cw, YY[2]], [S.at('mid', 10), dx, YY[1]], [1e5, dx, YY[1]]];
  let i = 0; while (i < k.length - 2 && S.f >= k[i + 1][0]) i++;
  const q = smooth((S.f - k[i][0]) / Math.max(1, k[i + 1][0] - k[i][0]));
  const lx = lerp(k[i][1], k[i + 1][1], q), ly = lerp(k[i][2], k[i + 1][2], q);
  const big = S.ease('mid', 24, 6), r = lerp(104, 152, big);
  const dim = S.ease('one', 14), lensIn = S.ease('card', 14, 4);
  return (<>
    <H at="card" color={C.green}>Does it contain the word?</H>
    <RustCard x={60} y={240} s={27} at="contains" code={CONTAINS_IF} hl={[{line: 0, at: 'contains', d: 8, from: 8, to: 23, color: C.gold}]} />
    {S.on('any') ? <In at="any" x={60} y={450} w={560} from="left"><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.4}}><span style={{fontFamily: mono, color: C.gold}}>true</span> if the query appears<br />anywhere in the line</div></In> : null}
    <In at="card" d={10} x={60} y={700} w={520} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 22}}><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>the query</span><span style={{fontFamily: mono, fontSize: 46, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 12, padding: '4px 22px'}}>duct</span></div></In>
    <Fx x={BX} y={BY} w={BW} h={BH} effects={[magnify({center: [lx / BW, ly / BH], size: r, magnification: lerp(128, 205, big), feather: 0})]}>
      {L3.map((t, n) => (
        <div key={n} style={{position: 'absolute', left: 60, top: YY[n] - 64, width: 1040, height: 128, background: `linear-gradient(180deg, ${PAPER}, #e2d7bb)`, opacity: n === 1 ? 1 : 1 - 0.72 * dim, boxSizing: 'border-box', paddingLeft: TX - 60, fontFamily: mono, fontSize: TS, fontWeight: 600, color: INK, lineHeight: '126px', whiteSpace: 'pre'}}>
          {n === 1 ? <>safe, fast, pro<span style={{color: big > 0.1 ? '#a86a00' : INK, background: `rgba(255,191,94,${0.55 * big})`}}>duct</span>ive.</> : t}</div>
      ))}
    </Fx>
    <Svg>
      <g transform={`translate(${BX + lx},${BY + ly})`} opacity={lensIn}>
        <g transform="rotate(38)"><rect x={r + 2} y={-15} width={40} height={30} fill="#8c93a3" /><rect x={r + 36} y={-21} width={200} height={42} rx={18} fill="#3b2a20" /><rect x={r + 36} y={-21} width={200} height={14} rx={7} fill="#6b4d39" /></g>
        <circle r={r + 8} fill="none" stroke="#c9a45c" strokeWidth={17} /><circle r={r + 15} fill="none" stroke="#8a6a30" strokeWidth={4} /><circle r={r} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={5} />
        <path d={`M${-r * 0.72},${-r * 0.38} A${r * 0.82},${r * 0.82} 0 0 1 ${-r * 0.2},${-r * 0.79}`} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={9} strokeLinecap="round" />
      </g>
    </Svg>
    {S.on('one') ? <In at="one" x={60} y={580} from="pop"><Chip color={C.green} size={30}>one line has it</Chip></In> : null}
    {void g}
  </>);
};

// ------------------------------------------------------------------ S0303 Keep the matches
export const S0303: React.FC = () => {
  const S = useS();
  const s = 23, X = 60, Y = 226;
  const into = smooth(S.lin('push', 20, -4)), snap = S.on('push', 16) ? S.sp('push', 16, {damping: 9, stiffness: 260}) : 0, fall = S.lin('push', 30, 26);
  const open = 1 - Math.min(1.08, snap), away = smooth(S.lin('return', 34));
  const cx = 1500, cy = lerp(400, 776, away), w = 480;
  const inP = S.ease('empty', 16);
  const jolt = snap > 0 && S.f < S.at('push', 30) ? Math.sin((S.f - S.at('push', 16)) * 1.4) * 5 * Math.exp(-(S.f - S.at('push', 16)) / 5) : 0;
  const sx = [1120, 1120, 1120], sy = [640, 730, 820];
  return (<>
    <H at="card" color={C.green}>Keep the matches</H>
    <RustCard x={X} y={Y} s={s} at="card" title="src/lib.rs" code={SEARCH_FN}
      hl={[{line: 1, at: 'empty', color: C.gold}, {line: 5, at: 'push', color: C.gold}, {line: 9, at: 'return', color: C.gold}]} />
    <Svg>
      {/* where the results go back to */}
      <g opacity={S.ease('return', 14, -8)}><rect x={1210} y={706} width={580} height={236} rx={16} fill={rgba(C.teal, 0.07)} stroke={C.teal} strokeWidth={4} strokeDasharray="14 12" /><Tx x={1500} y={984} s={28} c={C.teal}>back to whoever called</Tx></g>
      {inP > 0 ? <g opacity={inP} transform={`translate(${jolt},${(1 - inP) * -60})`}>
        <ClipBack x={cx} y={cy} s={1.15} />
        <StripG x={lerp(sx[1], cx - w / 2, into)} y={lerp(sy[1], cy + 26, into)} w={w} h={64} s={30} t={L3[1]} rot={lerp(-1.5, 0, into)} o={S.ease('card', 12, 18)} />
        <ClipFront x={cx} y={cy} s={1.15} open={open} label="results" />
      </g> : <StripG x={sx[1]} y={sy[1]} w={w} h={64} s={30} t={L3[1]} rot={-1.5} o={S.ease('card', 12, 18)} />}
      {[0, 2].map(n => fall < 1 ? <StripG key={n} x={sx[n] + (n ? 40 : 10) * fall} y={sy[n] + fall * fall * 560} w={w} h={64} s={30} t={L3[n]} rot={(n ? 1 : 1.5) + fall * (n ? 26 : -22)} o={S.ease('card', 12, 12 + n * 6) * (1 - fall)} /> : null)}
    </Svg>
    {S.on('push', 24) && !S.on('return') ? <Lab x={1260} y={560} w={480} center s={28} c={C.gold} o={S.ease('push', 12, 24)}>one match, kept</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 Green
export const S0304: React.FC = () => {
  const S = useS();
  const K = 1.12, WX = 1330, WY = 226;
  const walk = S.ease('run', 26, 4), slide = smooth(S.lin('match', 34));
  const px = lerp(830, WX + 30 * K, slide), py = lerp(WY + 40, WY + 60 * K, slide);
  const hit = S.on('match', 34) ? S.sp('match', 34) : 0;
  return (<>
    <H at="run" color={C.green}>Green</H>
    <TerminalCard x={60} y={250} s={26} w={710} at="run" cmd="cargo test" rows={5} lines={[{t: T_OK, at: 'ok', c: C.green}, {t: '', at: 'ok'}, {t: T_OK_RESULT, at: 'ok', d: 10}]} />
    <Lab x={606} y={262} s={20} o={S.ease('ok', 12)}>output trimmed</Lab>
    <Svg style={{transform: `translateX(${-230 * smooth(S.lin('three', 34))}px)`}}>
      <MugWall x={WX} y={WY} s={K} stand={walk} />
      <Portrait x={px} y={py} s={K} o={lerp(1, 0.55, slide)} />
      {hit > 0 ? <rect x={WX + 30 * K} y={WY + 60 * K} width={380 * K} height={480 * K} fill="none" stroke={C.green} strokeWidth={7} opacity={Math.min(1, hit)} /> : null}
      <Tx x={830 + 190 * K} y={WY + 22} s={26} c={C.dim} o={1 - S.lin('match', 10)}>what we described</Tx>
      <Tx x={WX + 220 * K} y={WY + 560 * K + 42} s={28} c={hit ? C.green : C.dim}>{hit ? 'described and found: the same' : 'what search found'}</Tx>
    </Svg>
    {S.on('three') ? <In at="three" x={60} y={570} from="left"><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, lineHeight: 1.5}}><span style={{fontFamily: mono, color: C.bg, background: C.blue, borderRadius: 20, padding: '3px 14px', marginRight: 16, fontWeight: 700}}>3</span>refactor, if you want to</div></In> : null}
    {S.on('tell') ? <In at="tell" x={60} y={656} from="left"><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim, lineHeight: 1.45}}>still green: you broke nothing<br />red again: the test tells you</div></In> : null}
  </>);
};

// ------------------------------------------------------------------ S0305 On the real file
const HX = (i: number) => 96 + i * 206 + (i > 3 ? 80 : 0), HW = 198, GY = 966;
const House: React.FC<{i: number; lit: number}> = ({i, lit}) => {
  const x = HX(i), br = ['#6a4a40', '#5d4a55', '#54566a', '#6b5544'][i % 4];
  const win = (wx: number, wy: number, w: number, h: number, on: number) => <g><rect x={wx} y={wy} width={w} height={h} fill="#10141c" stroke="#d6cdb8" strokeWidth={5} /><rect x={wx + 2} y={wy + 2} width={w - 4} height={h - 4} fill="#ffd983" opacity={on} /><path d={`M${wx + w / 2},${wy} v${h} M${wx},${wy + h / 2} h${w}`} stroke="#d6cdb8" strokeWidth={3.5} /></g>;
  return (
    <g>
      {lit > 0 ? <circle cx={x + 62} cy={732} r={120} fill="#ffd983" opacity={0.14 * lit} /> : null}
      <path d={`M${x - 4},676 L${x + 18},632 L${x + HW - 18},632 L${x + HW + 4},676 Z`} fill="#2f3440" /><rect x={x + 22} y={602} width={30} height={44} fill="#4c3a35" /><rect x={x + 18} y={598} width={38} height={9} fill="#6c544c" />
      <rect x={x} y={676} width={HW} height={GY - 676} fill={br} />
      {Array.from({length: 9}, (_, r) => <path key={r} d={`M${x},${700 + r * 31} h${HW}`} stroke="#000" strokeOpacity={0.14} strokeWidth={3} />)}
      {win(x + 26, 698, 72, 76, lit)}{win(x + 122, 698, 52, 76, 0)}
      {win(x + 112, 830, 66, 84, 0)}
      <rect x={x + 26} y={822} width={62} height={GY - 822} fill={['#274a5c', '#5c2b2b', '#2c4d3a', '#4b3a63'][i % 4]} stroke="#d6cdb8" strokeWidth={4} /><circle cx={x + 78} cy={896} r={4} fill="#d9b25e" /><Tx x={x + 57} y={860} s={24} c="#e9dfc8" m>{i + 1}</Tx>
      <rect x={x + 18} y={GY - 8} width={78} height={10} fill="#8c8f99" />
    </g>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  // each query is one officer's round, as [frame, x] knots
  const rounds = [
    {t: 'frog', hits: [5], K: [[S.at('frog', -26), -60], [S.at('frogout'), HX(5) + 40], [S.at('frogout', 12), HX(5) + 60], [S.at('body', 18), 2000]], end: S.at('body', 4)},
    {t: 'body', hits: [0, 1, 4], K: [[S.at('body', -2), -60], [S.at('n1'), HX(0) + 70], [S.at('n2'), HX(1) + 90], [S.at('n3'), HX(4) + 60], [S.at('mono', 26), 2000]], end: S.at('mono', 6)},
    {t: 'monomorphization', hits: [], K: [[S.at('mono', 4), -110], [S.at('none', 44), 1780], [1e5, 1780]], end: 1e6},
  ];
  const litAt: [number, string, number][] = [[5, 'frogout', 0], [0, 'n1', 1], [1, 'n2', 1], [4, 'n3', 1]];
  const lit = Array.from({length: 8}, (_, h) => litAt.reduce((m, [hh, cue, r]) => hh === h && S.on(cue) && S.f < rounds[r].end ? Math.max(m, S.ease(cue, 6) * interpolate(S.f, [rounds[r].end - 8, rounds[r].end], [1, 0], CL)) : m, 0));
  const PL = [0, 1, 2, 3, 5, 6, 7, 8];
  const bo = BODY_OUT.split('\n'), outs: [string, string, number][] = [['frogout', FROG_OUT, 5], ['n1', bo[0], 0], ['n2', bo[1], 1], ['n3', bo[2], 4]];
  return (<>
    <H at="poem" color={C.green}>On the real file</H>
    <PoemCard x={60} y={204} s={21} at="poem" hl={[{line: 6, at: 'frogout', from: 19, to: 23, color: C.green}, {line: 0, at: 'n1', from: 6, to: 10}, {line: 1, at: 'n2', from: 10, to: 14}, {line: 5, at: 'n3', from: 21, to: 25}]} />
    <TerminalCard x={690} y={214} s={22} w={1170} at="poem" d={12} cmd="" rows={8} lines={[{t: '$ ' + FROG_CMD, at: 'frog', c: C.green}, {t: FROG_OUT, at: 'frogout', d: 16}, {t: '$ ' + BODY_CMD, at: 'body', c: C.green}, {t: bo[0], at: 'n1', d: 12}, {t: bo[1], at: 'n2', d: 12}, {t: bo[2], at: 'n3', d: 12}, {t: '$ ' + MONO_CMD, at: 'mono', c: C.green}]} />
    <Lab x={1590} y={226} s={20} o={S.ease('poem', 12, 20)}>Cargo's own lines not shown</Lab>
    <Svg>
      <g opacity={S.ease('poem', 18, 6)}>
        <rect x={-60} y={GY} width={2040} height={180} fill="#2a2e38" /><rect x={-60} y={GY} width={2040} height={8} fill="#565c6b" />
        {Array.from({length: 8}, (_, i) => <House key={i} i={i} lit={lit[i]} />)}
        {PL.map((l, i) => void l)}
        {/* each answer comes out of its window and goes up to the report */}
        {outs.map(([cue, t, h], i) => { const p = S.lin(cue, 18, 2); if (p <= 0 || p >= 1) return null; const w = t.length * 12 + 34; return <StripG key={i} x={Math.max(60, Math.min(1840 - w, lerp(HX(h) + 62 - w / 2, 760, smooth(p) * 0.6)))} y={lerp(736, 604, smooth(p))} w={w} h={40} s={20} t={t} o={1 - Math.max(0, p - 0.75) * 4} rot={-4} />; })}
        {rounds.map(r => {
          if (S.f < r.K[0][0]) return null;
          let i = 0; while (i < r.K.length - 2 && S.f >= r.K[i + 1][0]) i++;
          const x = interpolate(S.f, [r.K[i][0], r.K[i + 1][0]], [r.K[i][1], r.K[i + 1][1]], CL);
          if (x > 1990) return null;
          const still = r.K[i][1] === r.K[i + 1][1] || Math.abs(r.K[i + 1][1] - r.K[i][1]) < 30, w = r.t.length * 15.6 + 28;
          return <g key={r.t}><Fig x={x} y={GY + 34} s={0.52} color="#2c3f66" hat="helmet" hatColor="#1c2a48" walk={still ? undefined : x / 34} hr={[66, -236]}><path d="M66,-200 L66,-420" stroke="#8a6a44" strokeWidth={9} strokeLinecap="round" /></Fig>
            <g transform={`translate(${Math.min(x + 34 - w / 2, 1850 - w)},${GY - 206})`}><rect x={0} y={-24} width={w} height={44} rx={4} fill={PAPER} stroke={INK} strokeWidth={2} /><Tx x={w / 2} y={7} s={26} c="#8c5a1e" m>{r.t}</Tx></g></g>;
        })}
      </g>
    </Svg>
    {S.on('none') ? <Lab x={1340} y={480} s={26} c={C.dim} o={S.ease('none', 12)}>nothing printed</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0306 All at once
export const S0306: React.FC = () => {
  const S = useS();
  const fill = interpolate(S.f, [S.at('collect'), S.at('seeing', -4)], [0, 1], CL), pr = S.ease('seeing', 16);
  const door = S.ease('seeing', 16, -2), out = smooth(S.lin('seeing', 26, 8));
  const nS = Math.floor(fill * 7.2), write = S.on('seeing', 24);
  const TX0 = 120, TW = 1660, sw = 1330;
  const RX = [170, 360, 560, 770, 960];
  return (<>
    <H at="know" color={C.gold}>All at once</H>
    <Illus x={560} y={150} o={S.ease('know', 12)} />
    <Svg>
      {/* the timeline */}
      <g opacity={S.ease('collect', 12)}>
        <rect x={TX0} y={228} width={TW} height={58} rx={10} fill="#1b1e25" stroke={C.line} strokeWidth={2} />
        {Array.from({length: 7}, (_, i) => { const p = Math.max(0, Math.min(1, fill * 7 - i)); return p > 0 ? <g key={i}><rect x={TX0 + 4 + i * (sw / 7)} y={232} width={(sw / 7 - 6) * p} height={50} rx={6} fill={rgba(C.blue, 0.4)} />{p > 0.75 ? <Tx x={TX0 + i * (sw / 7) + sw / 14} y={266} s={25} c={C.text}>search</Tx> : null}</g> : null; })}
        {pr > 0 ? <g><rect x={TX0 + sw + 2} y={232} width={(TW - sw - 8) * pr} height={50} rx={6} fill={rgba(C.green, 0.5)} /><Tx x={TX0 + sw + (TW - sw) / 2} y={266} s={25} c={C.text} o={pr}>print everything</Tx></g> : null}
      </g>
      {/* the station */}
      <g opacity={S.ease('know', 16, 4)}>
        <rect x={1090} y={352} width={800} height={580} fill="#4a5060" /><rect x={1070} y={334} width={840} height={28} fill="#666e82" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M1090,${400 + i * 48} H1890`} stroke="#000" strokeOpacity={0.16} strokeWidth={3} />)}
        {/* the lit room, seen through its window */}
        <rect x={1130} y={410} width={380} height={330} fill="#f0d9a0" stroke="#2c313d" strokeWidth={12} /><rect x={1136} y={416} width={368} height={318} fill="#caa765" opacity={0.4} />
        <g transform="translate(1320,520)"><ClipBack x={0} y={0} s={0.78} />
          {Array.from({length: out > 0.15 ? 0 : nS}, (_, i) => <g key={i}><rect x={-104 + (i % 3) * 5} y={-6 + i * 22} width={206} height={30} fill={i % 2 ? '#e2d7bb' : PAPER} stroke="#b5a988" strokeWidth={1.5} /><path d={`M${-88 + (i % 3) * 5},${9 + i * 22} h${120 + (i % 4) * 14}`} stroke={INK} strokeWidth={4} opacity={0.55} /></g>)}
          <ClipFront x={0} y={0} s={0.78} open={0} label="results" /></g>
        {/* the door, its lamp and steps */}
        <rect x={1590} y={486} width={220} height={380} fill="#20242d" /><rect x={1602} y={498} width={196} height={368} fill="#f6dca0" opacity={0.95 * door} />
        {out > 0 ? <Fig x={1700} y={866} s={0.84} color="#2c3f66" hat="cap" hatColor="#1c2a48" hl={[-112, -230]} /> : null}
        <g transform={`translate(1602,0) scale(${1 - 0.84 * door},1)`}><rect x={0} y={498} width={196} height={368} fill="#2f5570" /><rect x={22} y={524} width={152} height={130} fill="none" stroke="#1d3a4f" strokeWidth={7} /><rect x={22} y={690} width={152} height={146} fill="none" stroke="#1d3a4f" strokeWidth={7} /><circle cx={172} cy={676} r={8} fill="#d9b25e" /></g>
        <circle cx={1700} cy={436} r={30} fill="#4f86c9" /><circle cx={1700} cy={436} r={56} fill="#4f86c9" opacity={0.18} /><path d="M1700,390 v18" stroke="#1c2230" strokeWidth={8} />
        {[0, 1, 2].map(i => <rect key={i} x={1540 - i * 34} y={866 + i * 30} width={320 + i * 34} height={32} fill={['#8a90a0', '#767c8c', '#646a79'][i]} />)}
        <rect x={-60} y={954} width={2040} height={190} fill="#262a34" /><rect x={-60} y={950} width={2040} height={8} fill="#565c6b" />
        {/* reporters */}
        {RX.map((x, i) => {
          const c = ['#7a5a3c', '#5c6478', '#6d4b5a', '#4d6a5c', '#66603f'][i], a = write ? Math.sin(S.f / 2.2 + i * 1.7) * 7 : 0, tap = !write && i === 3 && S.on('large') ? Math.sin(S.f / 5) * 3 : 0;
          return <Fig key={i} x={x} y={968} s={1.02} color={c} hat={(['fedora', 'flat', 'bun', 'fedora', 'bowler'] as const)[i]} hl={[-20, -178]} hr={write ? [34 + a, -186 - Math.abs(a) * 0.5] : [60, -150]} lean={tap}>
            <g transform="translate(-6,-186) rotate(-8)"><rect x={-34} y={-32} width={66} height={56} rx={3} fill={PAPER} stroke="#8a7a55" strokeWidth={2.5} /><rect x={-34} y={-36} width={66} height={9} fill="#5a4a38" />{write ? <path d={`M-24,-14 h${34} M-24,-2 h${42} M-24,10 h${26}`} stroke={INK} strokeWidth={3.5} strokeDasharray={60} strokeDashoffset={60 * (1 - S.lin('seeing', 24, 24 + i * 3))} /> : null}</g>
            <g transform={`translate(${write ? 34 + a : 60},${write ? -186 - Math.abs(a) * 0.5 : -150}) rotate(24)`}><rect x={-4} y={-30} width={8} height={40} fill="#d8a23c" /><path d="M-4,10 L4,10 L0,20 Z" fill={INK} /></g></Fig>;
        })}
        {/* every strip comes out at once */}
        {out > 0 ? RX.map((x, i) => { const p = smooth((out * 1.5 - i * 0.1)); const ex = x + 40; return p < 1 ? <StripG key={i} x={lerp(1560, ex, p)} y={lerp(680, 760, p) - Math.sin(p * Math.PI) * 120} w={170} h={34} s={18} t="" rot={-18 * Math.sin(p * 6)} /> : null; }) : null}
      </g>
    </Svg>
    {S.on('large') && !S.on('seeing') ? <Lab x={120} y={470} w={900} center s={34} c={C.gold} o={S.ease('large', 12)}>nothing on the screen yet</Lab> : null}
  </>);
};
void Strip; void Tick; void rgba;
