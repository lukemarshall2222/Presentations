// S3 fetch and modify.
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, rgba, useS, Ring} from '../kit';
import {Fx, Illus, Note, TH} from '../series';
import {RustCard, rustGeom} from '../rustkit';
import {A, M, G, Tx, Room, Board, Person, LOOK, Painting, Slip, Ribbons, mix, seg, cl, arc} from '../world';
import * as X from '../code';
void Painting;

/** A big open hand in a cuff, palm up, for the auctioneer's two hands. flip mirrors it. */
const Hand: React.FC<{x: number; y: number; flip?: boolean; s?: number; c?: string}> = ({x, y, flip, s = 1, c = LOOK.auct.c}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <path d="M-420,90 L-120,24 L-104,104 L-420,190 Z" fill={c} /><path d="M-140,20 L-92,10 L-72,108 L-120,118 Z" fill={A.cream} />
    <path d="M-90,14 C-40,-6 10,-2 70,-18 C92,-22 98,0 80,8 L30,24 L92,18 C112,16 116,38 96,42 L38,48 L88,50 C106,50 108,70 90,72 L30,72 L66,80 C82,84 80,102 62,100 C20,104 -40,112 -76,106 Z" fill={LOOK.auct.skin} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />
    <path d="M-70,16 C-50,-34 -20,-52 4,-46 C18,-42 14,-26 2,-22 C-14,-16 -22,4 -24,18 Z" fill={LOOK.auct.skin} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />
  </g>
);

// S3-1: one hand sets the board, the other hands back the old number; then the family as a hand of cards
const CARDS: [string, string, string, string][] = [['fetch_sub', '−', 'fam', '#8fd3c8'], ['fetch_and', 'and', 'bits', '#b39dff'], ['fetch_or', 'or', 'bits', '#b39dff'], ['fetch_nand', 'nand', 'bits', '#b39dff'], ['fetch_xor', 'xor', 'bits', '#b39dff'], ['fetch_max', 'max', 'mm', '#ffbf5e'], ['fetch_min', 'min', 'mm', '#ffbf5e'], ['swap', 'swap', 'swap', '#e08a5b']];
export const S0301: React.FC = () => {
  const S = useS();
  const now = S.ease('now', 18), set = S.on('now', 9), fam = S.ease('fam', 18);
  // three cards are played on the board
  const plays: [string, number, string, string, string][] = [['bits', 2, '1100', '1110', 'or 1010'], ['mm', 5, '40', '45', 'max 45'], ['swap', 7, '45', '7', 'swap 7']];
  let pi = -1; plays.forEach((p, i) => { if (S.on(p[0], 14)) pi = i; });
  const pl = pi >= 0 ? plays[pi] : null, pp = pl ? S.ease(pl[0], 16, 24) : 0, pset = pl ? S.on(pl[0], 32) : false;
  const bv = pl ? (pset ? pl[3] : pl[2]) : set ? '123' : '100';
  const by = mix(390, 290, fam);
  return (
    <>
      <Room id="31" floor={930} lamp={[960, 480]} />
      <div style={{opacity: 1 - seg(fam, 0, 0.5)}}><RustCard code={X.FETCH} x={100} y={130} s={34} at="fa" hl={[{line: 0, at: 'hundred', out: 'now', color: C.slate}, {line: 1, at: 'now', color: A.brass}]} /></div>
      <Board x={740} y={by} w={440} h={260} name="a" v={bv} s={bv.length > 3 ? 120 : 150} glow={pl ? pp * (1 - S.lin(pl[0], 30, 40)) : now * (1 - S.lin('now', 30, 24))} />
      {/* the two hands move on the same frames */}
      <G o={1 - seg(fam, 0, 0.6)}>
        {S.on('hundred') ? <><Hand x={mix(480, 640, Math.sin(Math.PI * Math.min(0.5, now)) )} y={mix(560, 520, now)} s={1.05} /><Hand x={mix(1420, 1480, now)} y={mix(520, 640, now)} s={1.05} flip /></> : null}
      </G>
      {S.on('hundred') && fam < 0.6 ? <div style={{opacity: 1 - seg(fam, 0, 0.5)}}>
        {now < 0.5 ? <Slip x={500 + now * 260} y={470 - now * 60} w={180} h={96} s={54} bg={A.brassL}>+ 23</Slip> : null}
        {now > 0.5 ? <Slip x={mix(1060, 1330, seg(now, 0.5, 1))} y={mix(480, 560, seg(now, 0.5, 1))} w={190} h={110} s={64}>100</Slip> : null}
        <Tx x={1180} y={800} w={500} center s={36} b={700} c={A.brassL} o={S.lin('now', 12, 16)}>b = 100, the old value</Tx>
        <Tx x={760} y={690} w={400} center s={38} b={700} c={A.cream} o={S.lin('now', 12, 16)}>a = 123</Tx>
      </div> : null}
      {/* what each played card hands down */}
      {pl ? <>
        <Tx x={420} y={by + 80} w={300} right s={46} b={800} mono c={CARDS[pl[1]][3]} o={cl(pp * 2)}>{pl[4]}</Tx>
        {pset ? <Slip x={1230} y={mix(by + 60, by + 90, pp)} w={210} h={104} s={54} rot={4 + 20 * S.lin('ignore', 16)} o={S.lin(pl[0], 8, 32) * (1 - 0.8 * S.lin('ignore', 16))} style={{marginTop: 60 * S.lin('ignore', 16)}}>{pl[2]}</Slip> : null}
        {pset ? <Tx x={1462} y={by + 116} s={32} b={600} c={C.dim} o={S.lin(pl[0], 8, 36) * (1 - 0.7 * S.lin('ignore', 16))}>the old value</Tx> : null}
      </> : null}
      {/* a fanned hand of cards */}
      {CARDS.map(([n, g, k, c], i) => {
        const p = S.sp(k as any, (i % 4) * 4); if (!S.on(k as any, (i % 4) * 4)) return null;
        const t = i - 3.5, played = pl && pl[1] === i;
        return <div key={n} style={{position: 'absolute', left: 960 + t * 182 - 105, top: 636 + t * t * 5 - (played ? 46 : 0) + (1 - p) * 200, width: 210, height: 290, transform: `rotate(${t * 3.4}deg)`, transformOrigin: '50% 140%', borderRadius: 16, background: `linear-gradient(170deg, #fbf6ea, ${A.paper})`, border: `4px solid ${c}`, boxShadow: '0 12px 28px rgba(0,0,0,0.5)', color: A.ink, boxSizing: 'border-box', padding: '20px 0', textAlign: 'center'}}>
          <div style={{fontFamily: M, fontSize: 27, fontWeight: 700}}>{n}</div><div style={{fontFamily: FONT, fontSize: 62, fontWeight: 800, color: '#3b3226', marginTop: 56}}>{g}</div></div>;
      })}
      <Illus x={100} y={134} at="bits" />
      <Ribbons on={1} />
    </>
  );
};

// S3-2: brass tokens dropping whole into one glass column
export const S0302: React.FC = () => {
  const S = useS();
  const f0 = S.at('add'), f1 = S.at('total', 10), n = Math.round(100 * cl((S.f - f0) / (f1 - f0)));
  const cx = 1230, top = 190, bot = 850, per = 10, th = (bot - top - 20) / 10;
  const wipe = S.on('wipe') && !S.on('add'), w = S.lin('wipe', 50);
  const mv = S.ease('move', 14), rf = S.ease('ref', 16), sh = S.ease('shared', 16);
  const P = [{...LOOK.main, c: '#c9a36a'}, LOOK.A, LOOK.B, LOOK.C], px = [860, 1010, 1450, 1600], HC = ['#c9a36a', TH.A, TH.B, TH.C];
  const g1 = rustGeom(100, 130, 30);
  void g1;
  return (
    <>
      <Room id="32" floor={900} lamp={[1230, 480]} />
      <RustCard code={X.FOUR_REF} x={100} y={130} s={30} hl={[{line: 0, at: 'ref', from: 15, to: 36}]} />
      <RustCard code={X.FOUR_SPAWN} x={100} y={236} s={30} at="four" hl={[{line: 1, at: 'move', from: 12, to: 16, out: 'ref'}, {line: 0, at: 'move', d: 14, from: 4, to: 5, out: 'shared'}]} />
      <RustCard code={X.FOUR_ADD} x={100} y={388} s={30} at="add" hl={[{line: 0, at: 'add', out: 'total'}]} />
      {wipe ? <><Tx x={100} y={410} s={34} b={700} mono c={C.red} o={S.lin('wipe', 10)}>num_done.store(i + 1, Relaxed)</Tx><Tx x={100} y={462} s={32} b={600} c={C.dim} o={S.lin('wipe', 10, 16)}>each thread's count replaces the others'</Tx></> : null}
      {/* the column */}
      <G>
        <rect x={cx - 130} y={bot} width={260} height={56} rx={10} fill={A.wood} /><rect x={cx - 150} y={bot + 40} width={300} height={24} rx={10} fill={A.woodL} />
        {Array.from({length: n}, (_, i) => { const row = Math.floor(i / per), k = i % per; return <g key={i}><rect x={cx - 92} y={bot - 10 - row * th - (k + 1) * (th / per) + 1} width={184} height={th / per - 1.4} rx={3} fill={HC[(i * 7 + row) % 4]} /></g>; })}
        <rect x={cx - 104} y={top - 20} width={208} height={bot - top + 24} rx={18} fill="#dfeef0" fillOpacity={0.07} stroke="#cfe3e6" strokeOpacity={0.75} strokeWidth={6} /><rect x={cx - 84} y={top} width={14} height={bot - top - 30} rx={7} fill="#fff" opacity={0.16} />
        {[0, 25, 50, 75, 100].map(v => <g key={v}><line x1={cx + 112} x2={cx + 136} y1={bot - 10 - (v / 100) * (bot - top - 20)} y2={bot - 10 - (v / 100) * (bot - top - 20)} stroke={A.brass} strokeWidth={5} /><text x={cx + 146} y={bot + 1 - (v / 100) * (bot - top - 20)} fontFamily={M} fontSize={30} fontWeight={700} fill={A.brassL}>{v}</text></g>)}
        {/* falling tokens */}
        {S.on('add') && n < 100 ? HC.map((c, i) => { const q = ((S.f / 13 + i * 0.27) % 1); const [x, y] = arc(px[i] + (i < 2 ? 70 : -70), 700, cx, top + 6, q, 120); return <rect key={i} x={x - 26} y={y - 8} width={52} height={16} rx={6} fill={c} stroke={A.brassL} strokeWidth={3} />; }) : null}
        {P.map((k, i) => { const p = S.ease('four', 14, i * 5), left = i < 2, reach = S.on('add') ? 1 : 0; return <g key={i} opacity={p}>
          {sh > 0 ? <path d={`M${px[i] + (left ? 64 : -64) * 1.15},${820 - 0} Q${(px[i] + cx) / 2},${930} ${cx + (left ? -70 : 70) * sh - 0},${984}`} stroke={HC[i]} strokeWidth={6} fill="none" strokeDasharray="12 9" opacity={sh} /> : null}
          <Person {...k} x={px[i]} y={965 + (i % 3 ? 14 : 0)} s={1.1} f={left ? 1 : -1} apron={mv > 0.1 ? String(i) : ' '} r={left ? [mix(50, 76, reach), mix(-130, -226, reach * (0.6 + 0.4 * Math.sin(S.f / 5 + i)))] : undefined} l={!left ? [mix(-50, -76, reach), mix(-130, -226, reach * (0.6 + 0.4 * Math.sin(S.f / 5 + i)))] : undefined} /></g>; })}
      </G>
      {wipe ? <Board x={cx - 85} y={430} w={170} h={130} name="" v={['1', '7', '2', '4', '3', '2'][Math.min(5, Math.floor(w * 6))]} s={70} c={C.red} /> : null}
      {/* one brass plate */}
      {rf > 0 ? <div style={{position: 'absolute', left: cx - 150, top: 960, width: 300, height: 56, opacity: rf, background: `linear-gradient(180deg, ${A.brassL}, ${A.brass})`, borderRadius: 10, color: A.ink, fontFamily: M, fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.5)'}}>num_done</div> : null}
      <Tx x={100} y={560} s={150} b={800} mono c={n === 100 ? C.green : A.brassL} o={S.on('add') ? 1 : 0}>{n}</Tx>
      <Tx x={104} y={740} s={36} b={600} c={C.dim} o={S.lin('order', 12)}>{'in any order,\nthe total is right'}</Tx>
      <Tx x={104} y={860} s={34} b={700} c={A.brassL} o={mv}>{'t: one copy each'}</Tx>
      <Tx x={104} y={908} s={34} b={700} c={A.brassL} o={sh}>{'num_done: one counter, shared'}</Tx>
      <Ribbons on={1} />
    </>
  );
};

// S3-3: the press photograph catches three boards mid-change
export const S0303: React.FC = () => {
  const S = useS();
  const mx = S.ease('mutex', 24);
  // done 59 → 60, total and longest one step behind when the shutter fires
  const c1 = S.on('click', -12), c2 = S.on('click', 12), c3 = S.on('click', 24);
  const fl = S.on('click') ? Math.max(0, 1 - (S.f - S.at('click')) / 10) : 0;
  const ph = S.ease('click', 22, 12), wr = S.ease('wrong', 14);
  const B: [string, string, string, boolean][] = [['num_done', c1 ? '60' : '59', '', c1], ['total_time', c2 ? '1586' : '1559', 'ms', c2], ['max_time', c3 ? '31' : '31', 'ms', c3]];
  const at = [0, 'tot', 'max'] as any[];
  const bx = (i: number) => mix(660 + i * 360, 690 + i * 330, mx), by = 150 + 0;
  return (
    <>
      <Room id="33" floor={930} lamp={[1100, 380]} />
      <RustCard code={X.FOUR_STATS} x={100} y={560} s={28} at={0} hl={[{line: 0, at: 0, out: 'tot'}, {line: 1, at: 'tot', out: 'max'}, {line: 2, at: 'max', out: 'three'}]} />
      {/* the frame with a hinge */}
      {mx > 0 ? <div style={{position: 'absolute', left: 640, top: 110, width: 1050, height: 400, borderRadius: 18, opacity: mx, border: `20px solid ${A.woodL}`, background: rgba(A.woodD, 0.75), boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', transform: `perspective(1800px) rotateY(${(1 - S.ease('mutex', 34)) * 46}deg)`, transformOrigin: 'left'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: M, fontSize: 40, fontWeight: 700, color: C.teal}}>one Mutex, one update</div></div> : null}
      {B.map(([n, v, u, hot], i) => <Board key={n} x={bx(i)} y={by} w={300} h={196} name={n} v={<>{v}<span style={{fontSize: 34, marginLeft: 8, color: C.dim}}>{u}</span></>} s={78} c={hot ? A.brassL : A.cream} o={i === 0 ? 1 : S.lin(at[i], 12)} glow={i === 0 && c1 ? 1 - S.lin('click', 20) : 0} nameS={28} />)}
      {/* main, with the press camera */}
      <G><Person {...LOOK.main} x={1010} y={1004} s={1.1} f={0} l={[-22, -262]} r={[26, -262]} o={S.lin('three', 10)} tag="main"
        front={<g transform="translate(0,-268)"><rect x={-40} y={-26} width={80} height={56} rx={7} fill="#16181d" stroke={A.brass} strokeWidth={4} /><circle cx={0} cy={4} r={21} fill="#3a4350" stroke={A.brassD} strokeWidth={4} /><circle cx={0} cy={4} r={10} fill="#8fb5c9" /><circle cx={58} cy={-30} r={21} fill={fl > 0 ? '#fff' : '#c7ccd4'} stroke={A.brassD} strokeWidth={4} /><path d="M40,-10 L54,-16" stroke={A.brassD} strokeWidth={6} /></g>} /></G>
      {fl > 0 ? <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 56% 62%, rgba(255,255,255,${0.85 * fl}), rgba(255,255,255,0) 60%)`}} /> : null}
      {/* the print */}
      {S.on('click', 12) ? <div style={{position: 'absolute', left: 1200, top: mix(640, 560, ph), width: 480, height: 400, background: '#f4f1e8', borderRadius: 6, boxShadow: '0 18px 40px rgba(0,0,0,0.55)', transform: `rotate(${mix(0, 3, ph)}deg)`, opacity: cl(ph * 3)}}>
        <div style={{position: 'absolute', left: 24, top: 24, right: 24, height: 250, background: '#232c28', opacity: 1, overflow: 'hidden', fontFamily: M, fontWeight: 700, color: '#e9e4d6'}}>
          <div style={{opacity: ph, padding: '18px 26px', fontSize: 38, lineHeight: '70px', whiteSpace: 'pre'}}><div>done     <span style={{color: A.brassL}}>60  new</span></div><div>total  <span style={{color: '#f0a09a'}}>1559  old</span></div><div>peak     31</div></div></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 284, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 800, color: A.redD, opacity: wr}}>1559 / 60 = 25.98 ms</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 334, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: A.inkSoft, opacity: wr}}>too low: it should be 26.43 ms</div></div> : null}
      <Illus x={1500} y={964} at="click" d={20} />
      <div style={{position: 'absolute', left: 100, top: 760, opacity: S.lin(0, 12, 10), fontFamily: M, fontSize: 27, color: '#e6e2d8', background: '#101216', border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 12, padding: '14px 22px', whiteSpace: 'pre', lineHeight: 1.5}}>{'Working.. 60/100 done,\n  26.427016ms average, 31.138ms peak'}</div>
      <Ribbons on={1} />
    </>
  );
};

// S3-4: bidding paddles, each with its own number
const Paddle: React.FC<{x: number; y: number; n: number | string; s?: number; rot?: number; c?: string}> = ({x, y, n, s = 1, rot = 0, c = A.paper}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-9} y={30} width={18} height={76} rx={8} fill={A.woodL} /><rect x={-52} y={-50} width={104} height={92} rx={20} fill={c} stroke={A.brassD} strokeWidth={6} /><text x={0} y={18} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={String(n).length > 2 ? 40 : 60} fill={A.ink}>{n}</text></g>
);
const Desk: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 520}) => <g><rect x={x - w / 2} y={y} width={w} height={34} rx={8} fill={A.woodL} /><rect x={x - w / 2 + 22} y={y + 34} width={w - 44} height={170} fill={A.wood} /><rect x={x - w / 2 + 50} y={y + 60} width={w - 100} height={112} rx={8} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={6} /></g>;
export const S0304: React.FC = () => {
  const S = useS();
  // paddle i leaves the desk at t[i]
  const t = [S.at('zero', 4), S.at('one', 4), S.at('one', 34), S.at('one', 58), S.at('same', 4), S.at('same', 4)];
  const given = t.filter(x => S.f >= x).length;
  const spots = [[250, 985], [500, 1000], [760, 985], [1010, 1000], [1560, 1000], [1700, 985]], looks = [LOOK.main, LOOK.A, LOOK.B, LOOK.D, LOOK.C, LOOK.clerk];
  return (
    <>
      <Room id="34" floor={830} lamp={[1250, 420]} />
      <RustCard code={X.ID1} x={100} y={130} s={32} hl={[{line: 1, at: 'keep', out: 'zero'}, {line: 2, at: 'zero'}]} />
      <G>
        <Person {...LOOK.auct} x={1290} y={860} s={1.2} f={0} l={[-60, -134]} r={[mix(60, 92, Math.max(0, ...t.map(x => Math.max(0, 1 - Math.abs(S.f - x) / 10)))), -150]} />
        <Desk x={1290} y={720} w={560} />
      </G>
      <Board x={1440} y={250} w={270} h={190} name="NEXT_ID" v={given} s={110} cords glow={Math.max(0, ...t.map(x => S.f >= x ? 1 - (S.f - x) / 18 : 0))} />
      <G>
        {t.map((x, i) => { if (S.f < x - 22) return null; const inn = cl((S.f - x + 22) / 22), p = cl((S.f - x) / 26), e = 1 - (1 - p) ** 2; const dx = i === 4 ? 1080 : i === 5 ? 1510 : 1100; const X0 = mix(i === 5 ? 2000 : 760, dx, inn), X1 = mix(X0, spots[i][0], e), yy = mix(940, spots[i][1], e), right = spots[i][0] > 1290;
          return <g key={i} opacity={cl(inn * 2)}><Person {...looks[i]} x={X1} y={yy} s={1.05} f={p > 0 && p < 1 ? (spots[i][0] > dx ? 1 : -1) : right ? -1 : 1} walk={p > 0 && p < 1 ? S.f / 4 : undefined} r={p > 0 ? [52, -238] : [70, -190]} front={p > 0 ? <Paddle x={56} y={-292} n={i} s={0.86} /> : undefined} /></g>; })}
      </G>
      <Tx x={100} y={400} s={40} b={700} c={A.brassL} o={S.lin('same', 12, 20)}>six callers, six different numbers</Tx>
      <Tx x={1440} y={476} w={270} center s={28} b={600} c={C.dim} o={S.lin('one', 12, 10)}>always the next one</Tx>
      <Ribbons on={1} />
    </>
  );
};

// S3-5: wrapping round, then the assert that comes too late
export const S0305: React.FC = () => {
  const S = useS();
  const lim = S.ease('limit', 16);
  const step = S.ease('wrap', 16) + S.ease('wrap', 16, 34);                        // 4294967294 → …95 → 0
  const strip = ['4294967294', '4294967295', '0', '1', '2', '3'];
  const rowH = 140, H = 560, box = rowH * 6;
  const cnt = S.on('more', 22) ? 1002 : S.on('more', 8) ? 1001 : Math.round(mix(0, 1000, S.lin('thou', 26)));
  const cloth = S.on('more', 26) ? mix(0, 1, S.ease('more', 14, 26)) * (1 - S.ease('ans', 14)) : 0;
  const bx = 1060, by = 300;
  return (
    <>
      <Room id="35" floor={900} lamp={[1230, 440]} />
      {lim < 1 ? <div style={{opacity: 1 - lim}}>
        <Tx x={100} y={200} s={46} b={800}>u32</Tx><Tx x={100} y={262} s={38} b={600} c={C.dim}>{'0 to 4,294,967,295'}</Tx>
        <Tx x={100} y={420} s={40} b={700} c={A.brassL} o={S.lin('wrap', 12, 34)}>{'one more, and it is 0\nno panic, no warning'}</Tx>
        <Tx x={100} y={560} s={40} b={700} c={C.red} o={S.lin('secs', 12)}>about four billion: seconds of work</Tx>
        {/* the number strip, scrolled by the effect with the wrap built in */}
        <div style={{position: 'absolute', left: 900, top: 160, width: 720, height: 600, borderRadius: 18, background: `linear-gradient(145deg, ${A.brassL}, ${A.brass} 35%, ${A.brassD} 75%, ${A.brass})`, boxShadow: '0 22px 50px rgba(0,0,0,0.55)'}} />
        <div style={{position: 'absolute', left: 920, top: 180, width: 680, height: H, overflow: 'hidden', background: A.greenD}}>
          <Fx w={680} h={box} effects={step > 0 && step < 2 ? [uvTranslate({u: 0, v: -step / 6})] : []}>
            {strip.map((t, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: (i - (step >= 2 ? 2 : 0)) * rowH, height: rowH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: M, fontSize: 92, fontWeight: 700, color: t === '0' ? C.red : A.cream, background: A.greenD, borderBottom: `3px solid ${rgba(A.brass, 0.35)}`, boxSizing: 'border-box'}}>{t}</div>)}
          </Fx></div>
        <G><rect x={908} y={176} width={704} height={rowH + 8} rx={8} fill="none" stroke={A.brassL} strokeWidth={8} /><path d={`M1640,${180 + rowH / 2} l44,-24 v48 z`} fill={A.brassL} /></G>
        <Tx x={1500} y={790} s={30} b={700} mono c={C.dim} right w={110}> </Tx>
      </div> : null}
      {lim > 0 ? <div style={{opacity: lim}}>
        <RustCard code={X.ID2} x={100} y={130} s={28} hl={[{line: 4, at: 'limit', out: 'ans', d: 6}, {line: 3, at: 'ans', color: C.gold}, {line: 4, at: 'after', color: C.red}]} />
        <Board x={bx} y={by + 90} w={560} h={330} name="NEXT_ID" v={cnt.toLocaleString('en-US')} s={150} c={S.on('ans') ? C.red : A.cream} />
        {/* the cloth: still while the ring runs */}
        {cloth > 0 ? <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(0,${(S.on('ans') ? 1 : -1) * (1 - cloth) * 460})`} opacity={cl(cloth * 2)}><path d={`M${bx - 24},${by + 70} H${bx + 584} C${bx + 604},${by + 260} ${bx + 590},${by + 400} ${bx + 612},${by + 456} q-38,22 -76,0 q-38,24 -76,2 q-38,22 -78,-2 q-40,24 -78,2 q-38,22 -76,-2 q-40,24 -78,0 q-38,24 -78,2 q-38,20 -74,-2 C${bx - 34},${by + 380} ${bx - 40},${by + 220} ${bx - 24},${by + 70} Z`} fill={A.redD} />
          {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${bx + 40 + i * 80},${by + 74} q${i % 2 ? 14 : -14},190 0,382`} stroke="#000" strokeOpacity={0.22} strokeWidth={16} fill="none" />)}<rect x={bx - 30} y={by + 62} width={620} height={18} rx={9} fill={A.brass} /></g></svg> : null}
        <G>
          {/* the two refused callers walk off with red slips */}
          {S.on('more') ? [0, 1].map(i => { const stop = Math.min(S.f, S.at('more', 40)) , q = cl((stop - S.at('more', i * 14)) / 22), q2 = S.ease('ans', 60), x = mix(960, 620 + i * 210, q) - q2 * 60; return q > 0 ? <g key={i} opacity={cl(q * 3)}><Person {...[LOOK.A, LOOK.B][i]} x={x} y={1000} s={1.08} f={-1} walk={(stop + q2 * 40) / 4.4} l={[-56, -150]} r={[40, -118]} front={<g transform="translate(-62,-158) rotate(-8)"><rect x={-40} y={-26} width={80} height={48} rx={5} fill={A.redL} /><path d="M-14,-14 L14,10 M14,-14 L-14,10" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>} /></g> : null; }) : null}
        </G>
        <Tx x={1080} y={790} w={520} center s={36} b={700} c={A.brassL} o={S.lin('ans', 10) }>1,000 ids, 2 panics</Tx>
        <Tx x={100} y={480} s={36} b={700} c={C.red} o={S.lin('after', 12)}>{'the add has already happened'}</Tx>
        <Tx x={100} y={536} s={34} b={600} c={C.dim} o={S.lin('four', 12)}>{'4,294,966,296 panics later: 0 again'}</Tx>
      </div> : null}
      <Ring x={280} y={690} r={84} />
      <Ribbons on={1} />
    </>
  );
};

// S3-6: shutter, paddle handed back, house full
export const S0306: React.FC = () => {
  const S = useS();
  const k = S.on('dont', -6) ? 2 : S.on('sub', -6) ? 1 : 0;
  const keyAt = (['abort', 'sub', 'dont'] as const)[k];
  const a = S.sp(keyAt, -6), shut = cl((S.f - S.at('abort', 10)) / 12) ** 2, back = S.ease('sub', 22, 30), sign = S.ease('dont', 18, 6);
  const name = ['1. abort', '2. add, then take it off again', '3. don\'t add if it would go too far'][k];
  return (
    <>
      <Room id="36" floor={830} lamp={[1230, 440]} />
      <Tx x={100} y={130} s={50} b={800} c={k === 2 ? C.green : A.brassL} o={cl(a * 1.5)}>{name}</Tx>
      {k === 0 ? <RustCard code={X.ID_ABORT} x={100} y={220} s={26} at="abort" hl={[{line: 4, at: 'abort', d: 10, color: C.red}]} /> : k === 1 ? <RustCard code={X.ID_SUB} x={100} y={220} s={26} at="sub" hl={[{line: 4, at: 'sub', d: 20}]} /> : (
        <div style={{position: 'absolute', left: 100, top: 240, opacity: cl(a * 1.4)}}>
          {['look at the value', 'too far? stop here', 'otherwise, add one'].map((t, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, marginBottom: 26, fontFamily: FONT, fontSize: 40, fontWeight: 700, opacity: S.lin('dont', 10, 8 + i * 12)}}><span style={{width: 60, height: 60, borderRadius: 30, background: A.brass, color: A.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: M, fontSize: 34}}>{i + 1}</span>{t}</div>)}
          <div style={{marginTop: 34, border: `4px dashed ${C.teal}`, borderRadius: 16, padding: '18px 28px', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.teal, opacity: S.lin('new', 10), width: 560, boxSizing: 'border-box'}}>all in one operation: ?</div>
        </div>)}
      <G>
        <Person {...LOOK.auct} x={1300} y={860} s={1.2} f={0} l={[-60, -134]} r={[60, -140]} /><Desk x={1300} y={720} w={620} />
        {k === 1 ? <><Person {...LOOK.A} x={940} y={985} s={1.2} f={1} r={[mix(60, 74, back), mix(-240, -200, back)]} front={back < 0.9 ? <Paddle x={mix(64, 110, back)} y={mix(-290, -250, back)} n="1000" s={0.95} /> : undefined} />{back >= 0.9 ? <Paddle x={1120} y={660} n="1000" s={0.95} rot={-14} /> : null}</> : null}
        {k === 2 ? <><Person {...LOOK.B} x={820} y={1000} s={1.2} f={1} l={[-20, -120]} r={[56, -126]} /><Person {...LOOK.C} x={960} y={985} s={1.2} f={1} l={[-20, -120]} r={[56, -126]} />
          <g transform={`translate(1110,690)`}><rect x={-8} y={60} width={16} height={280} fill={A.brass} /><ellipse cx={0} cy={342} rx={60} ry={12} fill={A.brassD} /><g transform={`scale(${Math.abs(Math.cos(Math.PI * sign)) * 0.98 + 0.02},1)`}><rect x={-120} y={-70} width={240} height={140} rx={14} fill={sign > 0.5 ? A.red : A.paper} stroke={A.brass} strokeWidth={8} /><text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={sign > 0.5 ? '#fff' : A.ink}>{sign > 0.5 ? 'HOUSE' : 'OPEN'}</text><text x={0} y={44} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#fff">{sign > 0.5 ? 'FULL' : ''}</text></g></g></> : null}
      </G>
      <Board x={1400} y={230} w={300} h={200} name="NEXT_ID" v={k === 0 ? '1001' : k === 1 ? (S.on('sub', 46) ? '1000' : '1001') : '1000'} s={100} cords c={k === 1 && S.on('sub', 46) ? C.green : A.cream} />
      {/* the steel shutter */}
      {k === 0 && shut > 0 ? <div style={{position: 'absolute', left: 966, top: 0, width: 766, height: 1080, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: mix(-1010, -30, shut), width: 766, height: 1010, background: 'repeating-linear-gradient(180deg,#8b949e 0 10px,#59626c 10px 34px,#3d454d 34px 44px)', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: '#2c3238'}} /><div style={{position: 'absolute', left: 183, top: 470, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: 50, fontWeight: 800, color: '#fff', background: '#2c3238', borderRadius: 12, padding: '14px 0', opacity: shut >= 1 ? 1 : 0}}>process over</div></div></div> : null}
      <Illus x={1540} y={960} />
      <Ribbons on={1} />
    </>
  );
};
export {Paddle, Desk};
void Note; void seg;
