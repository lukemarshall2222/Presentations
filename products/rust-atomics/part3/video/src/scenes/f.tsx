// S7 one order for everyone, S8 fences
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, SERIF, rgba, useS, TH, O, P, mix, cl01, seg, Sv, Tx, Draw, Room, Person, OCard, Mark, monoStack, paintO} from '../world';
import {Fx, Note, Illus} from '../series';
import * as code from '../code';

/** The one official register: numbered violet lines, pressed in and raised from the page. */
const Reg: React.FC<{x: number; y: number; w: number; h: number; title?: string}> = ({x, y, w, h, title = 'the one register'}) => <g>
  <rect x={x - 16} y={y - 12} width={w + 32} height={h + 30} rx={12} fill="#3b2a66" /><rect x={x} y={y} width={w} height={h} fill={P.paper} /><rect x={x} y={y} width={w} height={h} fill="url(#regshade)" />
  <defs><linearGradient id="regshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d5d28" stopOpacity="0.45" /><stop offset="0.06" stopColor="#7d5d28" stopOpacity="0" /></linearGradient></defs>
  <Tx x={x + w / 2} y={y + 46} s={34} f={SERIF} i w={700} c="#4b3590">{title}</Tx></g>;
const Plate: React.FC<{x: number; y: number; w: number; h?: number; n: string; t: string; p: number; fx?: boolean}> = ({x, y, w, h = 62, n, t, p, fx}) => p <= 0 ? null : (
  <Fx x={x} y={y} w={w} h={h} effects={fx ? [emboss({amount: 0.55 * p, size: 11, lineWidth: 4, depth: 0.6 * p, angle: 0, lightAngle: 135})] : []} style={{boxShadow: p > 0.6 ? '-3px -3px 5px rgba(255,255,255,0.55), 4px 5px 8px rgba(60,40,90,0.6)' : undefined, borderRadius: 8}}>
    <div style={{position: 'absolute', inset: 0, background: '#b39dff', borderRadius: 8}} />
    <div style={{position: 'absolute', left: 20, top: 0, height: h, lineHeight: `${h}px`, fontFamily: SERIF, fontSize: 38, fontWeight: 700, color: '#2b1a5e'}}>{n}</div>
    <div style={{position: 'absolute', left: 78, top: 0, height: h, lineHeight: `${h}px`, fontFamily: monoStack(MONO), fontSize: 33, fontWeight: 700, color: '#1d1145', whiteSpace: 'pre', background: '#b39dff', padding: '0 12px'}}>{t}</div>
  </Fx>
);

// ------------------------------------------------------------------ S7.1
const OPS: {r: number; i: number; t: string; o: 'rlx' | 'rel' | 'acq' | 'sc'; n?: number}[] = [
  {r: 0, i: 0, t: 'store', o: 'rel'}, {r: 0, i: 1, t: 'store', o: 'sc', n: 1}, {r: 0, i: 2, t: 'load', o: 'acq'}, {r: 0, i: 3, t: 'load', o: 'sc', n: 4},
  {r: 1, i: 0, t: 'load', o: 'sc', n: 2}, {r: 1, i: 1, t: 'add', o: 'rlx'}, {r: 1, i: 2, t: 'store', o: 'sc', n: 5},
  {r: 2, i: 0, t: 'add', o: 'rlx'}, {r: 2, i: 1, t: 'swap', o: 'sc', n: 3}, {r: 2, i: 2, t: 'store', o: 'rel'}];
const RX = [150, 330, 70], RY = [132, 262, 392], NM = ['A', 'B', 'C'];
export const S0701: React.FC = () => {
  const S = useS();
  const ox = (r: number, i: number) => RX[r] + 170 + i * 330, w = 260;
  const gx = 1060, gy = 560;
  return <>
    <Room lamp={[40, 24]} />
    <Sv>
      {NM.map((n, r) => { const p = S.ease('name', 18, 14 + r * 8), cnt = r === 0 ? 4 : 3, W = (120 + cnt * 330) * p; return p > 0 ? <g key={n}><rect x={RX[r] + 6} y={RY[r] + 10} width={W} height={92} fill="rgba(0,0,0,0.35)" /><rect x={RX[r]} y={RY[r]} width={W} height={92} fill={P.paper} />{[RX[r], RX[r] + W].map((x, k) => <g key={k}><rect x={x - 12} y={RY[r] - 14} width={24} height={120} rx={10} fill={P.wood} /><circle cx={x} cy={RY[r] - 16} r={10} fill={P.brass} /><circle cx={x} cy={RY[r] + 108} r={10} fill={P.brass} /></g>)}
        <Tx x={RX[r] + 76} y={RY[r] + 62} s={46} f={MONO} w={700} c={P.inkD}>{n}</Tx></g> : null; })}
      {S.on('every') ? <g opacity={S.lin('every', 12)}><Reg x={gx} y={gy} w={760} h={440} /></g> : null}
      {S.on('pair') ? <g opacity={S.lin('pair', 12)}><Draw d={`M${ox(0, 1) + 130},${RY[0] + 8} C${ox(0, 1) + 170},${RY[0] - 46} ${ox(0, 2) + 60},${RY[0] - 46} ${ox(0, 2) + 100},${RY[0] + 6}`} p={S.ease('pair', 16)} c={O.acq} w={7} /></g> : null}
    </Sv>
    {OPS.map((q, k) => { const p = S.sp('adds', q.r * 8 + q.i * 4); if (!S.on('adds', q.r * 8 + q.i * 4)) return null;
      const lit = q.o === 'sc' ? S.lin('every', 10) : 0, fly = q.n ? S.ease('single', 14, (q.n - 1) * 13) : 0, c = O[q.o];
      const x0 = ox(q.r, q.i), y0 = RY[q.r] + 15, x1 = gx + 30, y1 = gy + 66 + ((q.n ?? 1) - 1) * 72;
      return <React.Fragment key={k}>
        <div style={{position: 'absolute', left: x0, top: y0, width: w, height: 62, borderRadius: 10, background: fly > 0 ? 'transparent' : c, border: fly > 0 ? `3px dashed #8069c9` : 'none', boxSizing: 'border-box', color: fly > 0 ? '#5c469f' : '#16181d', textAlign: 'center', lineHeight: fly > 0 ? '56px' : '62px', fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, opacity: Math.min(1, p * 1.4), boxShadow: lit > 0 && fly === 0 ? `0 0 ${34 * lit}px ${rgba(c, 0.95)}` : undefined}}>{q.t}</div>
        {fly > 0 && fly < 1 ? <div style={{position: 'absolute', left: mix(x0, x1, fly), top: mix(y0, y1, fly), width: mix(w, 700, fly), height: 62, borderRadius: 10, background: c, color: '#16181d', textAlign: 'center', lineHeight: '62px', fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}}>{NM[q.r]}: {q.t}</div> : null}
        {q.n && fly >= 1 ? <Plate x={x1} y={y1} w={700} n={`${q.n}`} t={`${NM[q.r]}: ${q.t}`} p={S.ease('single', 10, (q.n - 1) * 13 + 14)} fx /> : null}
      </React.Fragment>; })}
    <div style={{position: 'absolute', left: 90, top: 590, width: 900, fontFamily: FONT, color: C.text}}>
      {S.on('name') ? <div style={{opacity: S.lin('name', 10)}}><div style={{fontFamily: MONO, fontSize: 100, fontWeight: 700, color: O.sc, lineHeight: 1.1}}>SeqCst</div><div style={{fontSize: 40, fontWeight: 600, color: P.ink}}>sequentially consistent</div></div> : null}
      {S.on('single') ? <div style={{marginTop: 36, fontSize: 36, fontWeight: 600, lineHeight: 1.4, opacity: S.lin('single', 12)}}>each variable still has its own roll;<br />the <span style={{color: O.sc, fontWeight: 800}}>violet</span> ones share a single order as well</div> : null}
      {S.on('pair') ? <div style={{marginTop: 22, fontSize: 32, fontWeight: 600, color: C.slate, opacity: S.lin('pair', 12, 20)}}>the others pair up, but stay out of the register</div> : null}
    </div>
  </>;
};

// ------------------------------------------------------------------ S7.2
const Pole: React.FC<{x: number; y: number; up: number; c: string; s?: number; dir?: number}> = ({x, y, up, c, s = 1, dir = 1}) => <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}><line x1={0} y1={0} x2={0} y2={-330} stroke="#c9b48a" strokeWidth={10} strokeLinecap="round" /><circle cx={0} cy={-336} r={11} fill={P.brass} /><path d={`M4,${-230 - 92 * up} L${26 + 104 * up},${-230 - 92 * up} L${22 + 80 * up},${-200 - 92 * up} L${26 + 104 * up},${-168 - 92 * up} L4,${-168 - 92 * up} Z`} transform={up < 0.05 ? 'translate(0,60)' : undefined} fill={c} stroke="rgba(0,0,0,0.35)" strokeWidth={3} opacity={up < 0.02 ? 0 : 1} /></g>;
const Lens: React.FC<{x: number; y: number; up: boolean; c: string; o: number; id: string}> = ({x, y, up, c, o, id}) => o <= 0 ? null : <g opacity={o}><defs><clipPath id={id}><circle cx={x} cy={y} r={76} /></clipPath></defs><circle cx={x} cy={y} r={76} fill="#4d5c6c" /><g clipPath={`url(#${id})`}><Pole x={x - 18} y={y + 200} up={up ? 1 : 0} c={c} s={0.68} /></g><circle cx={x} cy={y} r={76} fill="none" stroke={P.brass} strokeWidth={12} /><Tx x={x} y={y - 96} s={29} w={800} c={up ? C.text : C.gold}>{up ? 'a flag!' : 'down'}</Tx></g>;
const Claim: React.FC<{side: -1 | 1; x: number; flag: number; lensUp: boolean | null; lo: number; sit?: boolean; id: string}> = ({side, x, flag, lensUp, lo, id}) => {
  const c = side < 0 ? TH.A : TH.B, oc = side < 0 ? TH.B : TH.A, d = -side;
  return <g><Pole x={960 + side * 690} y={650} up={flag} c={c} dir={d} /><Person x={x} y={660} s={0.95} c={c} hair={side < 0 ? '#573820' : '#22170e'} look={d as 1 | -1} arm={lo > 0 ? [x + d * 74, 418] : undefined} />
    {lo > 0 ? <g opacity={lo}><g transform={`translate(${x + d * 22},414) scale(${d},1)`}><rect x={0} y={-11} width={52} height={22} rx={4} fill="#8a6a2a" /><rect x={50} y={-14} width={44} height={28} rx={4} fill={P.brass} /></g></g> : null}
    {lensUp === null ? null : <Lens id={id} x={960 + side * 350} y={262} up={lensUp} c={oc} o={lo} />}</g>;
};
export const S0702: React.FC = () => {
  const S = useS();
  const rst = S.lin('rlx', 12), fin = S.ease('never', 16);
  const up = S.on('rlx') ? S.ease('rlx', 12, 4) : S.ease('raises', 14);
  const fwd = S.on('never') ? [1, 0] : S.on('rlx') ? [S.ease('rlx', 24, 34), S.ease('rlx', 24, 34)] : S.on('out') ? [1 - S.ease('out', 16), 0] : [S.ease('must', 22), 0];
  const lo = S.on('rlx') ? S.lin('rlx', 10, 16) : S.lin('checks', 12);
  // what each spyglass shows: null before looking
  const seesB = S.on('never') ? false : S.on('rlx') ? false : S.on('out') ? true : S.on('sc') ? false : null;
  const seesA = S.on('never') ? true : S.on('rlx') ? false : S.on('sc') ? true : null;
  const crash = S.on('rlx') && !S.on('never');
  const ax = mix(430, 780, fwd[0]), bx = mix(1490, 1140, fwd[1]);
  const rows: [string, string, string, string][] = [['Relaxed', '759,366 to 900,150', O.rlx, 'rlx'], ['Release / Acquire', '11,910 to 149,360', O.rel, 'ra'], ['SeqCst', '0', O.sc, 'never']];
  const reg = S.lin('sc', 12) * (1 - rst) + fin;
  // the cards name the ordering being talked about
  const [so, loo] = S.on('never') ? ['SeqCst', 'SeqCst'] : S.on('ra') ? ['Release', 'Acquire'] : S.on('rlx') ? ['Relaxed', 'Relaxed'] : ['SeqCst', 'SeqCst'];
  const ords = (t: string) => t.replace('store(true, SeqCst)', `store(true, ${so})`).replace('load(SeqCst)', `load(${loo})`);
  void seg;
  return <>
    <Room lamp={[50, 22]} floor={650} />
    <Sv>
      <defs><linearGradient id="regshade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d5d28" stopOpacity="0.45" /><stop offset="0.06" stopColor="#7d5d28" stopOpacity="0" /></linearGradient></defs>
      {/* the one chair: the string S */}
      <g><rect x={905} y={430} width={110} height={150} rx={14} fill="#7b2d27" stroke={P.brass} strokeWidth={6} /><rect x={890} y={560} width={140} height={32} rx={8} fill="#9a3a32" /><rect x={896} y={590} width={14} height={72} fill={P.woodL} /><rect x={1010} y={590} width={14} height={72} fill={P.woodL} /><Tx x={960} y={526} s={60} f={MONO} w={700} c="#ffe1b8">S</Tx></g>
      <Claim id="s0702a" side={-1} x={ax} flag={up} lensUp={seesB} lo={lo} />
      <Claim id="s0702b" side={1} x={bx} flag={S.on('rlx') ? up : S.ease('raises', 14, 12)} lensUp={seesA} lo={lo} />
      {crash ? <g opacity={S.lin('rlx', 10, 56)}><path d="M960,330 l18,42 l44,-14 l-20,40 l42,20 l-45,12 l12,44 l-38,-26 l-26,38 l-12,-44 l-45,8 l26,-36 l-34,-30 l46,-4 z" fill={C.red} /><Tx x={960} y={300} s={36} c={C.red} w={800}>both go in</Tx></g> : null}
      {reg > 0 ? <g opacity={reg}><rect x={742} y={118} width={436} height={152} rx={10} fill="#3b2a66" /><rect x={752} y={126} width={416} height={136} fill={P.paper} />{[['1', 'A: raise', TH.A], ['2', 'B: raise', TH.B]].map(([n, t, c], i) => <g key={n}><rect x={768} y={138 + i * 60} width={384} height={52} rx={7} fill="#b39dff" /><Tx x={796} y={175 + i * 60} s={34} f={SERIF} w={700} c="#2b1a5e">{n}</Tx><Tx x={836} y={175 + i * 60} s={31} a="start" f={MONO} w={700} c="#1d1145">{t}</Tx><circle cx={1122} cy={164 + i * 60} r={12} fill={c} stroke="#1d1145" strokeWidth={3} /></g>)}
        <Tx x={960} y={308} s={28} w={700} c={P.ink}>{S.on('must') ? 'so B, looking later, must see A’s flag' : 'one raise comes first'}</Tx></g> : null}
      {S.on('out') && !S.on('rlx') ? <Tx x={960} y={370} s={34} w={800} c={C.gold} o={S.lin('out', 10)}>or both see a flag, and nobody goes in</Tx> : null}
    </Sv>
    <OCard code={ords(code.FLAGS_A)} x={30} y={734} s={26} w={560} border={TH.A} hl={[{line: 1, at: 'raises', out: 'checks'}, {line: 2, at: 'checks', out: 'sc'}]} />
    <OCard code={ords(code.FLAGS_B)} x={1330} y={734} s={26} w={560} border={TH.B} hl={[{line: 1, at: 'raises', out: 'checks'}, {line: 2, at: 'checks', out: 'sc'}]} />
    {S.on('rlx') ? <div style={{position: 'absolute', left: 612, top: 734, width: 696, height: 270, borderRadius: 16, background: '#1b1e25', border: `2px solid ${C.line}`, opacity: S.lin('rlx', 10), fontFamily: FONT, color: C.text}}>
      <div style={{position: 'absolute', left: 24, top: 14, fontSize: 27, fontWeight: 700, color: C.slate}}>both saw “down”, per 2,000,000 tries</div>
      {rows.map(([n, v, c, at], i) => S.on(at) ? <div key={n} style={{position: 'absolute', left: 24, right: 24, top: 60 + i * 54, height: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: S.lin(at, 10), fontSize: 31, fontWeight: 700}}><span style={{color: c, fontFamily: MONO, fontSize: 28}}>{n}</span><span style={{fontFamily: MONO, fontSize: 29}}>{v}</span></div> : null)}
      <div style={{position: 'absolute', left: 24, right: 24, top: 226, fontSize: 24, fontStyle: 'italic', color: C.dim, whiteSpace: 'nowrap'}}>twenty runs each, measured on one ARM64 laptop</div></div> : null}
  </>;
};

// ------------------------------------------------------------------ S7.3
export const S0703: React.FC = () => {
  const S = useS();
  const W = 92, V = 24, t = S.f - S.at('pattern'), back = S.ease('store', 26), pull = S.ease('store', 20, 26);
  // the shelf runs past the violet spine, then backs up until it is centred
  const run = 2500 * cl01(t / Math.max(24, S.at('store') - S.at('pattern'))), target = V * W + W / 2 - 960 + 0;
  const at0 = S.on('pattern') ? run : 0, off = S.on('store') ? mix(2500, target, back) : at0;
  const rowY = 168, H = 420;
  return <>
    <Room lamp={[50, 26]} />
    <Sv>
      <rect x={-60} y={130} width={2040} height={H + 60} fill="#160f09" /><rect x={-60} y={110} width={2040} height={30} fill={P.woodL} /><rect x={-60} y={rowY + H} width={2040} height={34} fill={P.woodL} /><rect x={-60} y={rowY + H + 30} width={2040} height={10} fill={P.woodD} />
      {Array.from({length: 60}, (_, i) => { const x = i * W - off; if (x < -120 || x > 1960 || i === V) return null; const h = H - 18 - ((i * 7) % 5) * 11, y = rowY + H - h; const shift = pull > 0 ? (i < V ? -1 : 1) * 0 : 0;
        return <g key={i} transform={`translate(${x + shift},${y})`}><rect x={3} y={0} width={W - 6} height={h} rx={6} fill="#37333a" /><rect x={3} y={0} width={(W - 6) / 2} height={h} rx={6} fill={O.rel} /><rect x={W / 2} y={0} width={(W - 6) / 2} height={h} rx={6} fill={O.acq} /><rect x={3} y={46} width={W - 6} height={10} fill="rgba(40,25,10,0.4)" /><rect x={3} y={h - 66} width={W - 6} height={10} fill="rgba(40,25,10,0.4)" /><rect x={W - 18} y={0} width={14} height={h} fill="rgba(0,0,0,0.18)" /></g>; })}
      {(() => { const x = V * W - off, h = H - 14; return <g transform={`translate(${x + W / 2},${rowY + H + pull * 210}) scale(${1 + pull * 0.34})`}><rect x={-W / 2 + 3} y={-h} width={W - 6} height={h} rx={6} fill={O.sc} /><rect x={-W / 2 + 3} y={-h} width={14} height={h} fill="rgba(255,255,255,0.22)" /><rect x={W / 2 - 17} y={-h} width={14} height={h} fill="rgba(0,0,0,0.2)" /><rect x={-W / 2 + 3} y={-h + 34} width={W - 6} height={9} fill={P.brass} /><rect x={-W / 2 + 3} y={-40} width={W - 6} height={9} fill={P.brass} /><Tx x={-h / 2 * 0 + 11} y={-h / 2 - 4} s={35} f={SERIF} i w={700} c="#20123f" rot={-90} o={pull}>store mine, load yours</Tx></g>; })()}
    </Sv>
    {S.on('store') ? <div style={{position: 'absolute', left: 60, top: 720, width: 800, textAlign: 'right', fontFamily: FONT, opacity: S.lin('store', 12, 34)}}><div style={{fontSize: 40, fontWeight: 600, color: P.ink}}>store mine, then load yours</div><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: O.sc}}>SeqCst</div></div> : null}
    {S.on('enough') ? <div style={{position: 'absolute', left: 1080, top: 720, width: 800, fontFamily: FONT, opacity: S.lin('enough', 12)}}><div style={{fontSize: 40, fontWeight: 600, color: P.ink}}>nearly everything else</div><div style={{fontFamily: MONO, fontSize: 54, fontWeight: 700}}><span style={{color: O.rel}}>Release</span> <span style={{color: C.dim}}>/</span> <span style={{color: O.acq}}>Acquire</span></div></div> : null}
  </>;
};

// ------------------------------------------------------------------ S8.1
const OpBox: React.FC<{x: number; y: number; w: number; t: string; c: string; h?: number; o?: number; s?: number}> = ({x, y, w, t, c, h = 72, o = 1, s = 32}) => o <= 0 ? null : <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 12, background: '#23272f', border: `3px solid ${c}`, borderLeft: `14px solid ${c}`, textAlign: 'center', lineHeight: `${h - 6}px`, fontFamily: monoStack(MONO), fontSize: s, color: C.text, opacity: o, boxShadow: '0 10px 22px rgba(0,0,0,0.4)', whiteSpace: 'pre'}}>{paintO(t)}</div>;
const Blind: React.FC<{x: number; y: number; w: number; h: number; p: number; c: string; t: string}> = ({x, y, w, h, p, c, t}) => p <= 0 ? null : <>
  <div style={{position: 'absolute', left: x - 16, top: y - 14, width: w + 32, height: 18, borderRadius: 8, background: c}} />
  <Fx x={x} y={y} w={w} h={h} effects={[venetianBlinds({progress: p, direction: 'horizontal', slats: 6})]}><div style={{position: 'absolute', inset: 0, background: `repeating-linear-gradient(180deg, ${c} 0 ${h / 6 - 5}px, rgba(0,0,0,0.55) ${h / 6 - 5}px ${h / 6}px)`}} /><div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 30, textAlign: 'center'}}><span style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: '#16181d', background: c, padding: '4px 22px', borderRadius: 8, lineHeight: '60px'}}>{t}</span></div></Fx></>;
export const S0801: React.FC = () => {
  const S = useS();
  const a = S.ease('split', 26, 6), b = S.ease('split2', 26, 6), pr = S.on('before') ? Math.abs(Math.sin((S.f - S.at('before')) / 9)) * Math.exp(-(S.f - S.at('before')) / 45) : 0, pl = S.on('after') ? Math.abs(Math.sin((S.f - S.at('after')) / 9)) * Math.exp(-(S.f - S.at('after')) / 45) : 0;
  const L = 130, R = 1030, w = 760;
  const l0 = S.lin('apart', 10), mk = (t: string, word: string, col: string, p: number) => { const [x, y] = t.split(word); return <>{paintO(x)}<span style={{fontWeight: 700, color: p > 0.5 ? O.rlx : col}}>{p > 0.5 ? 'Relaxed' : word}</span>{paintO(y)}</>; };
  const gold = (x: number, y0: number, y1: number, p: number, c: string) => p > 0 && p < 1 ? <g>{Array.from({length: 9}, (_, i) => { const q = cl01(p * 1.5 - i * 0.05); return q > 0 && q < 1 ? <circle key={i} cx={x + (i - 4) * 22 * (1 - q * 0.2)} cy={mix(y0, y1, q)} r={11 - i * 0.5} fill={c} /> : null; })}</g> : null;
  return <>
    <Sv><line x1={960} x2={960} y1={130} y2={930} stroke={C.line} strokeWidth={3} /></Sv>
    {/* release: the fence stands before the store */}
    <OpBox x={L + 90} y={130 + pr * 18} w={w - 180} t="earlier work" c={C.slate} o={l0} /><OpBox x={L + 90} y={216 + pr * 26} w={w - 180} t="store to DATA" c={C.slate} o={l0} />
    <Blind x={L} y={326} w={w} h={190} p={a} c={O.rel} t="fence(Release)" />
    {S.on('split', -10) || S.on('apart') ? <div style={{position: 'absolute', left: L + 60, top: 560, width: w - 120, height: 96, borderRadius: 14, boxSizing: 'border-box', background: '#23272f', border: `4px solid ${a > 0.5 ? O.rlx : O.rel}`, textAlign: 'center', lineHeight: '88px', fontFamily: monoStack(MONO), fontSize: 42, opacity: l0, color: C.text}}>{mk(code.REL_ONE, 'Release', O.rel, a)}</div> : null}
    {/* acquire: the fence stands after the load */}
    <div style={{position: 'absolute', left: R + 60, top: 130, width: w - 120, height: 96, borderRadius: 14, boxSizing: 'border-box', background: '#23272f', border: `4px solid ${b > 0.5 ? O.rlx : O.acq}`, textAlign: 'center', lineHeight: '88px', fontFamily: monoStack(MONO), fontSize: 42, opacity: l0, color: C.text}}>{mk(code.ACQ_ONE, 'Acquire', O.acq, b)}</div>
    <Blind x={R} y={284} w={w} h={190} p={b} c={O.acq} t="fence(Acquire)" />
    <OpBox x={R + 90} y={504 - pl * 18} w={w - 180} t="load DATA" c={C.slate} o={l0} /><OpBox x={R + 90} y={590 - pl * 26} w={w - 180} t="later work" c={C.slate} o={l0} />
    <Sv>{gold(L + 560, 560, 340, seg(S.ease('split', 24), 0, 1), O.rel)}{gold(R + 520, 226, 300, seg(S.ease('split2', 24), 0, 1), O.acq)}</Sv>
    <OCard code={code.REL_TWO} x={L + 110} y={764} s={36} w={540} at="split" border={O.rel} title="store, split" hl={[{line: 0, at: 'before', c: O.rel}]} />
    <OCard code={code.ACQ_TWO} x={R + 110} y={764} s={36} w={540} at="split2" border={O.acq} title="load, split" hl={[{line: 1, at: 'after', c: O.acq}]} />
    {[['before', L, 'the fence goes before', O.rel], ['after', R, 'the fence goes after', O.acq]].map(([k, x, t, c]) => S.on(k as string) ? <div key={k as string} style={{position: 'absolute', left: x as number, top: 690, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: c as string, opacity: S.lin(k as string, 10)}}>{t}</div> : null)}
    <Note x={0} y={966} w={1920} center at="cost" s={30}>it may cost an extra instruction</Note>
  </>;
};

// ------------------------------------------------------------------ S8.2
const Wall: React.FC<{x: number; c: string; p: number}> = ({x, c, p}) => <g>{Array.from({length: 13}, (_, r) => r / 13 < p ? <g key={r}>{[0, 1].map(k => <rect key={k} x={x + (r % 2 ? -8 : 0) + k * 46} y={996 - r * 56} width={44} height={52} rx={9} fill={(r + k) % 3 ? '#7c7a78' : '#93908b'} stroke="#4c4a48" strokeWidth={3} />)}</g> : null)}<rect x={x - 10} y={1052 - 13 * 56 - 22} width={112} height={18} rx={8} fill={c} opacity={p} /></g>;
export const S0802: React.FC = () => {
  const S = useS();
  const wy = [470, 640, 810], names = ['A', 'B', 'C'], lx = 640, rx = 1280;
  const br = S.ease('one', 34, 12), cross = S.on('whole');
  const flow = S.f / 14;
  return <>
    <Sv>
      <rect x={-60} y={300} width={2040} height={840} fill="#17324a" />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M640,${340 + i * 66} q40,${-14 * Math.sin(flow + i)} 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0`} fill="none" stroke="#3f7298" strokeWidth={5} opacity={0.5} />)}
      <path d={`M-60,300 L650,300 C630,480 672,700 640,1140 L-60,1140 Z`} fill="#3d5237" /><path d={`M1980,300 L1270,300 C1300,480 1250,700 1285,1140 L1980,1140 Z`} fill="#3d5237" />
      <path d="M650,300 C630,480 672,700 640,1140" fill="none" stroke="#6d5a38" strokeWidth={16} /><path d="M1270,300 C1300,480 1250,700 1285,1140" fill="none" stroke="#6d5a38" strokeWidth={16} />
      <Wall x={526} c={O.rel} p={S.ease('fence', 26)} /><Wall x={1318} c={O.acq} p={S.ease('loads', 26, 24)} />
      {/* three ropes are thrown; two fall short; one catches */}
      {names.map((n, i) => { const t = S.ease('stores', 26, i * 12); if (t <= 0) return null; const hit = i === 1, res = S.on('one') ? S.ease('one', 14) : 0, fall = hit ? 0 : S.ease('loads', 30, i * 8);
        const ex = hit ? mix(lx, res > 0 ? mix(1150, rx + 40, res) : 1150, t) : mix(lx, 1010 + i * 40, t), ey = wy[i] - Math.sin(Math.PI * t) * 90 + (hit ? (1 - res) * 0 : fall * 64);
        return <g key={n}><path d={`M${lx - 30},${wy[i]} Q${(lx + ex) / 2},${wy[i] + (hit ? mix(50, 14, res) : 40 + fall * 60)} ${ex},${ey}`} fill="none" stroke={hit && res > 0.5 ? C.gold : '#cbb27e'} strokeWidth={hit && res > 0.5 ? 11 : 8} strokeLinecap="round" strokeDasharray="16 7" opacity={fall > 0.6 ? 0.55 : 1} />
          <circle cx={ex} cy={ey} r={17} fill={hit && res > 0.5 ? C.gold : '#e6d3a5'} opacity={fall > 0.6 ? 0.6 : 1} />{fall > 0.2 ? <ellipse cx={ex} cy={ey + 10} rx={46 * fall} ry={10 * fall} fill="none" stroke="#9cc6e6" strokeWidth={4} /> : null}
          <rect x={668} y={wy[i] - 114} width={252} height={48} rx={10} fill="rgba(16,24,34,0.85)" /><Tx x={794} y={wy[i] - 80} s={29} f={MONO} w={700} c={C.text}>{`${n}: store ${i + 1}`}</Tx></g>; })}
      {S.on('loads') ? names.map((n, i) => <g key={'r' + n} opacity={S.lin('loads', 10, i * 8)}><rect x={1020} y={wy[i] - 114} width={236} height={48} rx={10} fill="rgba(16,24,34,0.85)" /><Tx x={1138} y={wy[i] - 80} s={29} f={MONO} w={700} c={i === 1 && S.on('one') ? C.gold : C.text}>{i === 1 && S.on('one') ? `load ${n}: 2` : S.on('one') ? `load ${n}: 0` : `load ${n}`}</Tx></g>) : null}
      {br > 0 ? <g><rect x={lx - 20} y={wy[1] - 20} width={(rx - lx + 60) * br} height={58} fill="#8a6443" stroke="#4b3220" strokeWidth={5} />{Array.from({length: 22}, (_, i) => i / 22 < br ? <rect key={i} x={lx - 14 + i * 32} y={wy[1] - 20} width={5} height={58} fill="#4b3220" /> : null)}<line x1={lx - 20} x2={lx - 20 + (rx - lx + 60) * br} y1={wy[1] - 46} y2={wy[1] - 46} stroke={C.gold} strokeWidth={8} /></g> : null}
      {/* everything from behind the first wall can cross */}
      {[0, 1, 2].map(i => { const q = cross ? S.ease('whole', 56, 6 + i * 20) : 0, c = ['#d8c08a', '#c98a5c', '#9db6d9'][i], hx = 130 + i * 130, tx = 1500 + (2 - i) * 130, x = mix(hx, tx, q), y = mix(960, 1000, q) - Math.sin(Math.PI * cl01(q)) ** 0.5 * (960 - wy[1] - 10) * (q > 0 && q < 1 ? 1 : 0); return <g key={i} opacity={S.lin('fence', 10)}><rect x={x - 48} y={y - 78} width={96} height={72} rx={8} fill={c} stroke="#2a1d10" strokeWidth={4} /><Tx x={x} y={y - 30} s={30} f={MONO} w={700} c="#2a1d10">{['x', 'y', 'z'][i]}</Tx></g>; })}
      {S.on('three') ? <g opacity={S.lin('three', 12)}><rect x={630} y={920} width={660} height={84} rx={16} fill="#1b1e25" stroke={C.gold} strokeWidth={4} /><Tx x={960} y={974} s={34} w={700}>one pair of fences, not three pairs</Tx></g> : null}
    </Sv>
    <OCard code={code.F3_A} x={40} y={76 + 44} s={32} w={520} border={TH.A} title="one thread" tc={TH.A} hl={[{line: 0, at: 'fence', out: 'stores', c: O.rel}, {line: 0, at: 'whole', c: O.rel}]} lineAt={[0, 'stores', 'stores', 'stores']} />
    <OCard code={code.F3_B} x={1400} y={120} s={32} w={480} border={TH.B} title="the other" tc={TH.B} at="loads" hl={[{line: 1, at: 'one'}, {line: 3, at: 'whole', c: O.acq}]} />
    {S.on('tied') ? <div style={{position: 'absolute', left: 600, top: 130, width: 760, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, opacity: S.lin('tied', 12)}}>{S.on('one') ? <>any <span style={{color: C.gold}}>one</span> is enough</> : 'a fence isn’t tied to one variable'}</div> : null}
    {S.on('whole') ? <div style={{position: 'absolute', left: 600, top: 190, width: 760, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.slate, opacity: S.lin('whole', 12)}}>all before the first fence, then all after the second</div> : null}
  </>;
};

// ------------------------------------------------------------------ S8.3
const Glove: React.FC<{x: number; y: number; s?: number; flip?: boolean; on?: boolean}> = ({x, y, s = 1, flip, on = true}) => <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}><path d="M-34,92 L-38,8 C-44,-8 -66,-18 -62,-36 C-54,-48 -36,-30 -28,-20 L-30,-70 C-28,-84 -12,-84 -10,-70 L-8,-84 C-4,-96 10,-94 12,-80 L14,-70 C18,-82 32,-78 32,-66 L34,8 L32,92 Z" fill={on ? '#f6f3ea' : P.skin} stroke={on ? '#a9a391' : '#a8764f'} strokeWidth={4} strokeLinejoin="round" /><path d="M-10,-66 L-9,-18 M12,-66 L12,-18" stroke={on ? '#a9a391' : '#a8764f'} strokeWidth={3} />{on ? <path d="M-36,66 L33,66" stroke="#a9a391" strokeWidth={4} /> : null}</g>;
export const S0803: React.FC = () => {
  const S = useS();
  const ph2 = S.lin('scale', 10), ph1 = 1 - ph2, don = S.ease('fence', 18);
  const sw = cl01((S.f - S.at('reads')) / Math.max(30, S.at('single') - S.at('reads') - 20)), g2 = S.ease('single', 16), just = S.f - S.at('just');
  const hx = (i: number) => 112 + i * 172, ready = (i: number) => i < 7;
  const handX = S.on('just') ? hx(Math.min(6, Math.floor(cl01(just / 70) * 7))) + 76 : mix(hx(0) + 76, hx(9) + 76, sw);
  const nullP = S.on('null') ? S.lin('null', 10) : 0;
  return <>
    <Room lamp={[50, 20]} floor={880} o={1} />
    {ph1 > 0 ? <div style={{opacity: ph1}}>
      <OCard code={code.COND} x={70} y={190} s={34} w={1060} border={C.violet} hl={[{line: 0, at: 'relaxed', out: 'null'}, {line: 2, at: 'null', out: 'fence'}, {line: 4, at: 'fence', c: O.acq}, {line: 5, at: S.at('fence', 30)}]} />
      <Sv>
        <rect x={1200} y={700} width={660} height={40} rx={8} fill={P.woodL} /><rect x={1230} y={740} width={600} height={160} fill={P.wood} />
        <g opacity={S.lin('relaxed', 10)}><rect x={1250} y={420} width={560} height={130} rx={12} fill="#a0764f" stroke={P.woodD} strokeWidth={6} /><rect x={1430} y={370 } width={200} height={90} rx={6} fill={P.paperHi} /><Tx x={1530} y={430} s={44} f={MONO} w={700} c={P.inkD}>{S.on('fence') ? 'ptr' : S.on('null') ? 'null' : '?'}</Tx><rect x={1250} y={450} width={560} height={100} rx={12} fill="#8a6443" /><Tx x={1530} y={514} s={40} f={MONO} w={700} c={P.ink}>PTR</Tx></g>
        {/* the gloves stay folded unless the pointer is there */}
        {don < 1 ? <g opacity={1 - don}><rect x={1440} y={664} width={180} height={34} rx={14} fill="#f6f3ea" stroke="#a9a391" strokeWidth={4} /><line x1={1530} x2={1530} y1={666} y2={696} stroke="#a9a391" strokeWidth={4} /></g> : null}
        {don > 0 ? <><Glove x={1440} y={mix(760, 630, don)} s={1.05} /><Glove x={1620} y={mix(760, 630, don)} s={1.05} flip /></> : null}
        <Tx x={1530} y={320} s={36} w={700} c={nullP && !S.on('fence') ? C.green : O.acq} o={S.on('fence') ? don : nullP}>{S.on('fence') ? 'one fence, then follow it' : 'done: nothing to pay'}</Tx>
      </Sv></div> : null}
    {ph2 > 0 ? <div style={{opacity: ph2}}><Sv>
      <rect x={80} y={140} width={1760} height={290} rx={14} fill={P.wood} stroke={P.woodD} strokeWidth={8} />
      {Array.from({length: 10}, (_, i) => { const up = ready(i), seen = sw > (i - 0.1) / 9 && S.on('reads'), lift = S.on('just') && up ? cl01((just - i * 10) / 18) : 0;
        return <g key={i}><rect x={hx(i)} y={166} width={152} height={236} rx={8} fill="#150d07" />
          {up ? <g transform={`translate(0,${-0 - lift * 0}) `}><rect x={hx(i) + 30} y={214 + 0 - lift * 34} width={92} height={120 } rx={4} fill={P.paperHi} /><Tx x={hx(i) + 76} y={290 - lift * 34} s={36} f={MONO} w={700} c={P.inkD}>{i * i}</Tx></g> : <><rect x={hx(i) + 4} y={170} width={144} height={178} fill={P.woodL} />{[0, 1, 2, 3].map(k => <line key={k} x1={hx(i) + 4} x2={hx(i) + 148} y1={206 + k * 40} y2={206 + k * 40} stroke={P.woodD} strokeWidth={4} />)}</>}
          {up ? <rect x={hx(i) + 4} y={170} width={144} height={22} fill={P.woodL} /> : null}
          <Tx x={hx(i) + 76} y={388} s={30} f={MONO} w={700} c={seen ? (up ? C.gold : C.dim) : P.ink}>{i}</Tx>{seen ? <circle cx={hx(i) + 128} cy={378} r={9} fill={up ? C.gold : C.dim} /> : null}</g>; })}
      {S.on('reads') ? (g2 < 1 && !S.on('just') ? <g><g opacity={1 - g2}><Glove x={handX} y={500} s={0.9} on={false} /></g>{g2 > 0 ? <Glove x={handX} y={500 + (1 - g2) * 40} s={0.9} /> : null}</g> : <Glove x={handX} y={S.on('just') ? 420 : 500} s={0.9} />) : null}
      {S.on('single') ? <Tx x={1180} y={610} s={34} w={800} a="start" c={O.acq} o={S.lin('single', 10) * 0}>gloves on, once</Tx> : null}
    </Sv>
      <OCard code={code.TEN} x={60} y={590} s={26} w={1250} border={C.violet} hl={[{line: 0, at: 'reads', out: 'single', c: '#dfe5f2'}, {line: 2, at: 'single', out: 'just', c: O.acq}, {line: 5, at: 'just'}]} dim={[]} />
      <div style={{position: 'absolute', left: 1340, top: 590, width: 520, height: 387, boxSizing: 'border-box', borderRadius: 16, background: '#101216', border: `2px solid ${rgba(C.slate, 0.35)}`, padding: '16px 28px', fontFamily: MONO, fontSize: 29, lineHeight: '46px', color: '#e6e2d8', opacity: S.lin('just', 10)}}>{code.TEN_OUT.map((l, i) => <div key={i} style={{opacity: cl01((just - i * 10) / 8)}}>{l}</div>)}<div style={{position: 'absolute', right: 22, top: 20, width: 200, textAlign: 'right', fontFamily: FONT, fontSize: 25, lineHeight: '32px', fontStyle: 'italic', color: C.dim}}>a real run, with three slow threads</div></div>
    </div> : null}
  </>;
};

// ------------------------------------------------------------------ S8.4
export const S0804: React.FC = () => {
  const S = useS();
  const g = S.lin('compiler', 12), push = S.ease('ignores', 30, 4), press = S.ease('fence', 16, 4), fl = S.lin('flags', 12), swing = S.ease('ignores', 16);
  const cart = S.on('ignores') ? mix(840, 1190, push) : mix(480, 840, S.ease('compiler', 30, 60));
  const guard = (y: number, c: string, t: string, hold: boolean, hx: number, hy: number) => <g><Person x={1010} y={y} s={y > 900 ? 0.74 : 0.9} c={c} hair="#2c1d12" look={-1} arm={hold ? [hx, hy] : undefined} /><Tx x={1110} y={y - 120} s={38} a="start" w={800} c={c}>{t}</Tx><Tx x={1110} y={y - 74} s={32} a="start" w={600} c={hold ? C.text : C.red}>{hold ? 'holds' : 'lets go'}</Tx></g>;
  return <>
    {g < 1 ? <div style={{opacity: 1 - g}}><Room lamp={[50, 24]} />
      <Sv><g><Reg x={420} y={160} w={1080} h={230} title="the one register of SeqCst" /></g></Sv>
      <Plate x={470} y={mix(440, 246, press)} w={980} h={80} n="6" t="fence(SeqCst)" p={Math.max(0.01, press)} />
      {S.on('around') ? <>{[['A.store(true, Relaxed)', 100], ['B.load(Relaxed)', 1320]].map(([t, x], i) => <div key={i} style={{position: 'absolute', left: x as number, top: 446, width: 500, height: 76, boxSizing: 'border-box', borderRadius: 12, background: '#23272f', border: `4px dashed ${O.rlx}`, textAlign: 'center', lineHeight: '68px', fontFamily: monoStack(MONO), fontSize: 32, color: C.text, opacity: S.lin('around', 10, i * 6)}}>{paintO(t as string)}</div>)}
        <div style={{position: 'absolute', left: 600, top: 462, width: 720, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: O.rlx, opacity: S.lin('around', 10, 10)}}>these stay off the page</div></> : null}
      {S.on('flags') ? <div style={{opacity: fl}}><OCard code={code.FLAGS_FENCE} x={250} y={620} s={34} w={640} at="flags" border={O.sc} hl={[{line: 1, at: 'flags', c: O.sc}]} />
        <div style={{position: 'absolute', left: 960, top: 650, width: 760, fontFamily: FONT}}><div style={{fontSize: 38, fontWeight: 700, color: C.text}}>both saw “down”:</div><div style={{fontFamily: MONO, fontSize: 90, fontWeight: 700, color: C.green, lineHeight: 1.2}}>0</div><div style={{fontSize: 32, fontWeight: 600, color: C.slate}}>of 40,000,000 tries on one ARM64 laptop</div></div></div> : null}
    </div> : null}
    {g > 0 ? <div style={{opacity: g}}><Room lamp={[50, 30]} />
      <Sv>
        {/* a corridor, one gate, two guards, one rope */}
        <rect x={-60} y={430} width={2040} height={360} fill="#4b3623" /><rect x={-60} y={430} width={2040} height={12} fill={P.woodL} /><rect x={-60} y={780} width={2040} height={12} fill={P.woodL} />{Array.from({length: 12}, (_, i) => <line key={i} x1={i * 170} x2={i * 170 - 50} y1={442} y2={780} stroke="rgba(0,0,0,0.25)" strokeWidth={3} />)}
        <rect x={940} y={370} width={26} height={64} fill={P.brass} /><rect x={940} y={788} width={26} height={64} fill={P.brass} />
        {guard(392, '#c9b7ff', 'compiler', true, 953, 430)}
        {guard(1034, '#f0b28c', 'processor', !S.on('ignores'), 953, 790)}
        <path d={S.on('ignores') ? `M953,434 C${953 + 140 * swing},${mix(620, 520, swing)} ${953 + 170 * swing},${mix(700, 560, swing)} ${953 + 190 * swing},${mix(788, 640, swing)}` : 'M953,434 C930,560 930,670 953,788'} fill="none" stroke="#d8b25a" strokeWidth={16} strokeLinecap="round" strokeDasharray="20 6" />
        {/* the cart of operations */}
        <g transform={`translate(${cart},${mix(640, 700, push)})`}><rect x={-230} y={-70} width={220} height={110} rx={10} fill="#7b5a3a" stroke="#3d2917" strokeWidth={6} />{['store', 'load'].map((t, i) => <g key={t}><rect x={-218 + i * 102} y={-122} width={94} height={56} rx={6} fill="#23272f" stroke={O.rlx} strokeWidth={4} /><Tx x={-171 + i * 102} y={-86} s={26} f={MONO} w={700}>{t}</Tx></g>)}<circle cx={-180} cy={52} r={30} fill="#2a1c10" stroke="#a7835a" strokeWidth={7} /><circle cx={-60} cy={52} r={30} fill="#2a1c10" stroke="#a7835a" strokeWidth={7} /></g>
      </Sv>
      <div style={{position: 'absolute', left: 100, top: 150, fontFamily: monoStack(MONO), fontSize: 50, fontWeight: 600, color: C.text}}>{paintO(code.CFENCE)}</div>
      <div style={{position: 'absolute', left: 100, top: 226, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.slate, lineHeight: 1.35}}>compiler: held<br />processor: <span style={{color: C.red, opacity: S.lin('ignores', 10)}}>not held</span></div>
      {S.on('interrupt') ? <div style={{position: 'absolute', left: 100, top: 860, width: 780, fontFamily: FONT, fontSize: 36, fontWeight: 700, lineHeight: 1.3, color: C.gold, opacity: S.lin('interrupt', 12)}}>useful for an interrupt handler<br />on the same core</div> : null}
    </div> : null}
  </>;
};
void Draw; void Mark; void Illus;
