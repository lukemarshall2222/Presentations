// "No inheritance".
import React from 'react';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, H, In, Svg, useS, rgba} from '../kit';
import {RustCard} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Drum, Hall, Ideas, INK, INK2, Pane, PAPER, PAPER2, Player, Sheet, SKIN, Staff, Tx, mono, mix, dk, lt, lerp, smooth, cl01, path, BTN, TXT, SEL} from '../world';
import {SUMMARY, SUM_ART, SUM_POST, SUM_OUT1, SUM_OUT2} from '../code';

// ------------------------------------------------------------------ S0301 The one that's missing
const TW = 1800, TH = 800;
const Plate: React.FC<{x: number; y: number; w: number; h: number; t: string; c: string}> = ({x, y, w, h, t, c}) => (
  <g><rect x={x + 6} y={y + 9} width={w} height={h} rx={16} fill="#000" opacity={0.25} /><rect x={x} y={y} width={w} height={h} rx={16} fill="#fbf5e6" stroke={c} strokeWidth={6} /><path d={`M${x + 3},${y + 66} V${y + 18} a15,15 0 0 1 15,-15 H${x + w - 18} a15,15 0 0 1 15,15 V${y + 66} Z`} fill={c} /><Tx x={x + w / 2} y={y + 48} s={38} m c="#fff">{t}</Tx></g>
);
const LeafChip: React.FC<{x: number; y: number; t: string; c: string; o?: number}> = ({x, y, t, c, o = 1}) => <g opacity={o} transform={`translate(${x},${y})`}><rect x={-112} y={-27} width={224} height={54} rx={27} fill={c} /><Tx x={0} y={11} s={30} m c="#fff">{t}</Tx></g>;
export const S0301: React.FC = () => {
  const S = useS();
  const kids = S.ease('child', 22), burn = S.lin('burn', 54, -2);
  const chips = [{t: 'x, y', c: '#a66b12'}, {t: 'draw()', c: '#2f66b3'}];
  const trunk = (tx: number, p: number) => { const L = 720; return <path d={`M900,300 C900,420 ${tx},360 ${tx},${470}`} fill="none" stroke="#7a5433" strokeWidth={34} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />; };
  const along = (tx: number, q: number): [number, number] => { const u = 1 - q; const P = [[900, 270], [900, 420], [tx, 360], [tx, 590]]; return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * q * P[1][k] + 3 * u * q * q * P[2][k] + q * q * q * P[3][k]) as [number, number]; };
  const cleared = S.on('noway');
  return (<>
    <H at="inh" color={C.red}>Inheritance</H>
    {cleared ? <Ideas x={150} y={390} s={1.45} v={[1, 1, S.on('no') ? S.sp('no') : 0]} o={S.ease('noway', 16)} /> : null}
    {S.on('macro') ? <div style={{opacity: 1 - S.lin('two', 10, -4)}}><In at="macro" x={960} y={640} w={860} from="right"><div style={{background: C.panel, border: `2px dashed ${C.slate}`, borderRadius: 18, padding: '22px 30px', fontFamily: FONT, fontSize: 35, fontWeight: 600, color: C.text, lineHeight: 1.3}}>a macro could copy the fields and methods in<div style={{fontSize: 30, color: C.dim}}>and that's the nearest thing to it</div></div></In></div> : null}
    {S.on('two') ? [['1', 'reuse code', 880, 400, 'two', 0], ['2', "use one type in another's place", 980, 590, 'two', 20]].map(([n, t, x, y, at, d]) => (
      <In key={n as string} at={at as string} d={d as number} x={x as number} y={y as number} from="right"><div style={{display: 'flex', alignItems: 'center', gap: 26}}><div style={{width: 86, height: 86, borderRadius: 43, background: S.on('each', +(n as string) * 10 - 10) ? C.green : C.gold, color: C.bg, fontFamily: FONT, fontSize: 52, fontWeight: 800, textAlign: 'center', lineHeight: '86px'}}>{n}</div><div style={{fontFamily: FONT, fontSize: 46, fontWeight: 700, color: C.text}}>{t}</div></div></In>)) : null}
    {S.on('each') ? <Lab x={992} y={504} s={32} c={C.green} o={S.ease('each', 12)}>Rust has something for this</Lab> : null}
    {S.on('each', 10) ? <Lab x={1092} y={694} s={32} c={C.green} o={S.ease('each', 12, 10)}>and for this</Lab> : null}
    {burn < 1 ? <Fx x={60} y={210} w={TW} h={TH} effects={[filmBurn({progress: burn, center: [0.5, 0.43], seed: 7})]}>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 42%, #f6eed9, ${PAPER2})`, borderRadius: 6}} />
      <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={18} y={18} width={TW - 36} height={TH - 36} fill="none" stroke={INK2} strokeWidth={3} opacity={0.5} />
        {trunk(430, kids)}{trunk(1370, kids)}
        {kids > 0.5 ? [[620, 372, -20], [700, 400, 30], [1120, 404, 200], [1200, 372, 160], [520, 420, 10], [1290, 428, 170]].map(([x, y, a], i) => <path key={i} d="M0,0 q22,-26 56,-10 q-20,26 -56,10 Z" fill="#6f9a5b" transform={`translate(${x},${y}) rotate(${a}) scale(${cl01(kids * 2 - 1)})`} />) : null}
        <Plate x={650} y={70} w={500} h={240} t="Component" c="#7a5433" />
        {chips.map((c, i) => <LeafChip key={i} x={780 + i * 240} y={220} t={c.t} c={c.c} />)}
        {[430, 1370].map((tx, k) => kids > 0.4 ? <g key={tx} opacity={cl01(kids * 2 - 0.8)}><Plate x={tx - 250} y={470} w={500} h={260} t={k ? 'Image' : 'Button'} c={k ? '#5d7a3e' : '#2f66b3'} /><LeafChip x={tx} y={574} t={k ? 'pixels' : 'label'} c="#6d6350" /></g> : null)}
        {S.on('data') ? [430, 1370].map(tx => chips.map((c, i) => { const q = smooth(S.lin('data', 34, i * 34)); if (q <= 0) return null; const [x, y] = along(tx, q); return <LeafChip key={`${tx}${i}`} x={lerp(x + (i ? 120 : -120) * (1 - q), tx + (i ? 120 : -120), q)} y={lerp(y, 668, q)} t={c.t} c={c.c} />; })) : null}
        <Tx x={1130} y={48} s={24} c={INK2} a="end" o={0}>{''}</Tx>
      </svg>
    </Fx> : null}
    {burn <= 0 ? <Illus x={1660} y={184} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Reason one, reason two
/** A stand whose desk is only a wire frame: bare, you read what's behind it. */
const WireStand: React.FC<{x: number; y: number; lit?: number; name: string; c: string; children?: React.ReactNode}> = ({x, y, lit = 0, name, c, children}) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={2} rx={96} ry={13} fill="#000" opacity={0.4} /><path d="M0,-40 L-78,0 M0,-40 L78,0" stroke="#1f232b" strokeWidth={12} strokeLinecap="round" /><rect x={-7} y={-190} width={14} height={154} fill="#4b5466" /><rect x={-7} y={-190} width={5} height={154} fill="#78839a" />
    {children}
    <rect x={-184} y={-402} width={368} height={206} rx={8} fill="none" stroke={mix('#78839a', c, 0.35 + 0.65 * lit)} strokeWidth={10} /><rect x={-196} y={-204} width={392} height={18} rx={6} fill={mix('#5a6478', c, 0.35 + 0.5 * lit)} />
    <rect x={-92} y={-176} width={184} height={50} rx={10} fill="#15171c" stroke={c} strokeWidth={3} /><Tx x={0} y={-142} s={28} m c={C.teal}>{name}</Tx>
  </g>
);
const Token: React.FC<{x: number; y: number; c: string; t: string; tooth?: boolean; rot?: number; r?: number; o?: number}> = ({x, y, c, t, tooth = true, rot = 0, r = 92, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}><g transform={`rotate(${rot})`}><circle r={r} cx={4} cy={8} fill="#000" opacity={0.35} />{tooth ? <path d={`M-17,${-r + 6} L-13,${-r - 22} H13 L17,${-r + 6} Z`} fill={c} /> : null}<circle r={r} fill={c} /><circle r={r - 12} fill="none" stroke="#000" strokeOpacity={0.22} strokeWidth={4} /><path d={`M${-r * 0.7},${-r * 0.5} A${r * 0.86},${r * 0.86} 0 0 1 0,${-r * 0.86}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={6} fill="none" strokeLinecap="round" />{tooth ? null : <circle cx={0} cy={-r + 24} r={5} fill="#000" opacity={0.35} />}</g><Tx x={0} y={9} s={t.length > 8 ? 27 : 31} m c="#14161b">{t}</Tx></g>
);
export const S0302: React.FC = () => {
  const S = useS();
  const out = smooth(S.lin('second', 20, -6));
  const page = S.on('def') ? S.sp('def', 4, {damping: 16}) : 0, own = S.on('own') ? S.sp('own', 0, {damping: 17}) : 0;
  const dr = path(S.f, [[S.at('fields', -34), 0], [S.at('fields', -2), 1], [S.at('fields', 6), 0.93], [S.at('fields', 12), 1], [S.at('fields', 34), 0.55]]), fall = S.lin('fields', 22, 12);
  // the second half: the signature and its socket
  const t0 = S.at('more2', 0), KN = [['Button', BTN], ['TextField', TXT], ['SelectBox', SEL]] as [string, string][];
  const per = 40, SX = 960, SY = 640;
  const pos = (i: number): [number, number, number] => { // each comes up, sits, and moves on to its place in the row
    const a = t0 + i * per, home = [560, 960, 1360][i];
    const u = smooth((S.f - a) / 16), v = i < 2 ? smooth((S.f - a - per + 4) / 16) : smooth((S.f - S.at('bound', -26)) / 16);
    const row: [number, number] = [[330, 560, 1590][i], 800];
    return [lerp(lerp(home, SX, u), row[0], v), lerp(lerp(1260, SY, u), row[1], v), u > 0.9 && v < 0.3 ? 1 : 0];
  };
  const P = KN.map((_, i) => pos(i));
  const sit = P.findIndex(p => p[2] === 1), tc = sit >= 0 ? KN[sit][1] : C.teal;
  const notch = S.ease('bound', 12), str = path(S.f, [[S.at('bound', 2), 0], [S.at('bound', 14), 1], [S.at('bound', 26), 1], [S.at('bound', 34), 2]]), srot = 360 * smooth(S.lin('bound', 14, 14));
  const sigO = S.ease('poly', 14, 30), bo = S.ease('bound', 12);
  return (<>
    {S.on('second') ? null : <H at="first" color={C.green}>Reason one: write it once</H>}
    {S.on('second') ? <H at="second" color={C.green}>Reason two: one in another's place</H> : null}
    {out < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateX(${-out * 160}px)`}}>
      {S.on('def') ? <RustCard x={100} y={236} w={740} s={24} at="def" code={SUMMARY} hl={[{line: 2, at: 'def', d: 20, out: 'post', color: C.gold}]} /> : null}
      {S.on('art') ? <RustCard x={100} y={480} w={740} s={24} at="art" code={SUM_ART} border={C.blue} /> : null}
      {S.on('post') ? <RustCard x={100} y={580} w={740} s={24} at="post" code={SUM_POST} border={C.gold} hl={[{line: 2, at: 'own', color: C.gold}]} /> : null}
      <Pane x={866} y={236} w={974} h={724} bg="#1a181c">
        <Hall floor={760} front={1100} light={0.85} edge={false} pools={[{x: 1110, y: 880, r: 230, o: 0.5}, {x: 1562, y: 880, r: 230, o: 0.5}]} />
        <Svg>
          {/* the shared rack and its page */}
          <path d="M904,300 V830 M1786,300 V830" stroke="#5b4030" strokeWidth={22} strokeLinecap="round" /><path d="M874,832 h60 M1756,832 h60" stroke="#3a281d" strokeWidth={18} strokeLinecap="round" /><rect x={886} y={300} width={918} height={20} rx={8} fill="#8a6344" /><rect x={886} y={716} width={918} height={22} rx={8} fill="#8a6344" />
          {page > 0 ? <g transform={`translate(0,${(1 - page) * -560})`}><rect x={934} y={330} width={830} height={386} fill="#000" opacity={0.3} /><rect x={926} y={322} width={830} height={390} rx={3} fill={PAPER} /><Tx x={1341} y={380} s={34} c={INK2}>the trait's own summarize</Tx><path d="M1341,410 V690" stroke={INK2} strokeWidth={2} opacity={0.4} strokeDasharray="8 8" />
            {[1120, 1562].map((x, i) => <g key={x}><Tx x={x} y={570} s={40} m c={i === 0 && S.on('more') ? '#17602f' : INK}>(Read more...)</Tx></g>)}</g> : null}
          <WireStand x={1120} y={880} name="Article" c={BTN} lit={Math.max(S.lin('art', 10), S.lin('free', 10) * 0.6, S.lin('sev', 10) * 0.5)} />
          <WireStand x={1562} y={880} name="Post" c={TXT} lit={Math.max(S.lin('post', 10), S.lin('free', 10) * 0.6, S.lin('sev', 10, 6) * 0.5)}>
            {own > 0 ? <g transform={`translate(0,${-299 + (1 - own) * -420}) rotate(${(1 - own) * 9})`}><rect x={-176} y={-96} width={352} height={196} rx={3} fill="#fff7dc" stroke="#c9a14e" strokeWidth={3} /><Tx x={0} y={-30} s={25} c="#8a6a24" w={600} i>my own:</Tx><Tx x={0} y={28} s={33} m c="#17602f">a post by ferris</Tx><path d="M-120,56 q60,10 120,0 t120,0" stroke="#8a6a24" strokeWidth={3} fill="none" /></g> : null}
          </WireStand>
          {/* a drum is offered to the rack */}
          {S.on('fields', -34) ? <g transform={`rotate(${fall * -9},1341,900)`}><Drum x={1341} y={lerp(1140, 610, dr)} s={0.3} /></g> : null}
        </Svg>
        {S.on('fields') ? <div style={{position: 'absolute', left: 1166, top: 892, width: 350, textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: '#fff', background: dk(C.red, 0.35), borderRadius: 12, padding: '8px 18px', opacity: S.ease('fields', 12, 4)}}>no place for fields</span></div> : null}
      </Pane>
      <Illus x={1660} y={184} t="for example" />
      {S.on('more') ? <div style={{position: 'absolute', left: 100, top: 836, fontFamily: mono, fontSize: 26, color: C.text, background: '#101216', border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 14, padding: '12px 30px', whiteSpace: 'pre', width: 740, boxSizing: 'border-box', height: 76, lineHeight: '48px', opacity: S.ease('more', 10)}}><span style={{color: C.dim, fontFamily: FONT, fontSize: 22}}>prints  </span>{SUM_OUT1}   {S.on('own', 18) ? <span style={{opacity: S.lin('own', 8, 18)}}>{SUM_OUT2}</span> : null}</div> : null}
    </div> : null}
    {/* reason two */}
    {S.on('poly') ? <><Lab x={100} y={252} s={40} c={C.gold} o={S.ease('poly', 14)}>polymorphism: <span style={{color: C.text, fontWeight: 600}}>code that works with several types</span></Lab>
      {S.on('gen') ? <Lab x={100} y={310} s={28} c={C.dim} o={S.ease('gen', 14)}>with generics, its long name is bounded parametric polymorphism</Lab> : null}</> : null}
    {S.on('poly', 30) ? <div style={{position: 'absolute', left: 0, width: 1920, top: 396, textAlign: 'center', fontFamily: mono, fontSize: 70, fontWeight: 700, whiteSpace: 'pre', opacity: sigO, color: C.text}}><span style={{color: C.violet}}>fn </span><span style={{color: C.blue}}>show</span>&lt;<span style={{color: tc}}>T</span><span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', width: 252 * bo, textAlign: 'left', color: C.teal}}><span style={{color: C.text}}>: </span>Draw</span>&gt;(item: &amp;<span style={{color: tc}}>T</span>)</div> : null}
    {S.on('poly', 30) ? <Svg>
      <g opacity={sigO}>
        <circle cx={SX} cy={SY} r={112} fill="#101216" stroke={tc} strokeWidth={12} />
        {notch > 0 ? <g opacity={notch}><rect x={SX - 24} y={SY - 112 - 30} width={48} height={44} fill="#101216" stroke={tc} strokeWidth={8} /><rect x={SX - 28} y={SY - 108} width={56} height={14} fill="#101216" /></g> : null}
        <Tx x={SX + 190} y={SY - 70} s={34} a="start" c={C.dim}>the place for T</Tx><path d={`M${SX + 180},${SY - 80} Q${SX + 140},${SY - 84} ${SX + 112},${SY - 56}`} stroke={C.dim} strokeWidth={3} fill="none" />
        {notch > 0 ? <Tx x={SX - 150} y={SY - 112} s={38} m a="end" c={C.teal} o={notch}>: Draw</Tx> : null}{notch > 0 ? <path d={`M${SX - 140},${SY - 122} H${SX - 34}`} stroke={C.teal} strokeWidth={4} opacity={notch} /> : null}
      </g>
      {S.on('more2') ? KN.map(([t, c], i) => <Token key={t} x={P[i][0]} y={P[i][1]} c={c} t={t} />) : null}
      {S.on('bound', 2) ? <Token x={str <= 1 ? lerp(1700, SX, str) : lerp(SX, 1290, str - 1)} y={str <= 1 ? lerp(1180, SY, str) : lerp(SY, 870, str - 1)} c="#7d8698" t="String" tooth={false} rot={srot} r={86} /> : null}
      {S.on('bound', 28) ? <path d="M1370,800 l36,36 m0,-36 l-36,36" stroke={C.red} strokeWidth={9} strokeLinecap="round" opacity={S.lin('bound', 8, 28)} /> : null}
    </Svg> : null}
    {S.on('poly', 30) ? <Illus x={100} y={960} o={sigO} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 Why leave it out?
/** The flute's own line: a ribbon of notes that bobs as it's played, ending at len (0..1). */
const Tune: React.FC<{len: number; f: number; from?: number; c?: string}> = ({len, f, from = 0, c = C.gold}) => {
  const pt = (t: number): [number, number] => [1350 - t * 1130, 332 - 46 * Math.sin(t * 9 + f / 14) * (0.4 + t) + t * 10];
  const N = 70, d = Array.from({length: N + 1}, (_, i) => from + (len - from) * i / N).map((t, i) => `${i ? 'L' : 'M'}${pt(t)[0]},${pt(t)[1]}`).join(' ');
  return len > from + 0.005 ? <g><path d={d} stroke={c} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />{Array.from({length: 13}, (_, i) => (i + 0.5) / 13).filter(t => t < len && t > from).map((t, i) => { const [x, y] = pt(t); return <g key={i}><ellipse cx={x} cy={y} rx={17} ry={12} transform={`rotate(-20,${x},${y})`} fill={c} /><line x1={x + 15} x2={x + 15} y1={y} y2={y - 58} stroke={c} strokeWidth={5} />{i % 3 === 0 ? <path d={`M${x + 15},${y - 58} q20,10 14,32`} stroke={c} strokeWidth={5} fill="none" /> : null}</g>; })}</g> : null;
};
export const S0304: React.FC = () => {
  const S = useS();
  const read = path(S.f, [[S.at('all', 10), 0], [S.at('hard', 0), 0.32], [S.at('nothing', 6), 0.78], [1e5, 0.78]]);
  const stopAt = S.at('nothing', 6), playing = S.f < stopAt;
  const lift = smooth(S.lin('less', 22)), card = S.on('less', 20) ? S.sp('less', 20, {damping: 14}) : 0;
  const tune1 = S.f < S.at('less') ? cl01((Math.min(S.f, stopAt) - S.at('all', 10)) / (stopAt - S.at('all', 10))) * 0.8 : 0, tune2 = S.ease('can', 30, 0);
  const copyIn = S.on('why', 8) ? S.sp('why', 8, {damping: 18}) : 0;
  const ex = path(S.f, [[S.at('one', -4), 0], [S.at('one', 20), 1], [S.at('one', 26), 0.9], [S.at('one', 32), 1], [S.at('one', 44), 1], [S.at('one', 72), 0]]);
  // the long part: three staves, read left to right, top to bottom
  const row = Math.min(2, Math.floor(read * 3)), rx = (read * 3 - row) * 880;
  const PX = 220, PY = 440, pw = 960, ph = 400;
  return (<>
    <Hall floor={800} front={1200} light={0.7} edge={false} pools={[{x: 700, y: 930, r: 420, o: 0.45}, {x: 1530, y: 960, r: 280, o: 0.7}]} />
    <H at="why" color={C.red}>Why leave it out?</H>
    <Svg>
      <Tune len={S.on('less') ? tune2 : tune1} f={playing || S.on('less') ? S.f : stopAt} c={playing || S.on('less') ? C.gold : '#8a7a58'} />
      {/* the stand, its wide desk, the long part */}
      <path d="M700,850 V980 M700,960 L610,1010 M700,960 L790,1010" stroke="#2a2f39" strokeWidth={18} strokeLinecap="round" /><rect x={300} y={834} width={800} height={26} rx={8} fill="#4b5466" /><rect x={300} y={834} width={800} height={6} rx={3} fill="#8891a3" />
      {ex > 0 ? <g transform={`translate(${lerp(-560, 120, ex)},${lerp(470, 560, ex)}) rotate(${-8 + (1 - ex) * -10})`}><g transform="translate(150,90)"><Sheet w={420} h={250} staves={2} seed="other" gap={8} c="#d9cfe9" /></g></g> : null}
      <g opacity={(1 - lift) * cl01(copyIn * 1.5)} transform={`translate(0,${(1 - copyIn) * -240 - lift * 420}) rotate(${lift * -5},700,600)`}>
        <rect x={PX + 8} y={PY + 10} width={pw} height={ph} fill="#000" opacity={0.35} /><rect x={PX} y={PY} width={pw} height={ph} rx={3} fill={PAPER} /><Tx x={PX + 30} y={PY + 42} s={30} c={INK2} a="start" i>violin</Tx>
        <path d={`M${PX + pw / 3},${PY} v${ph} M${PX + 2 * pw / 3},${PY} v${ph}`} stroke="#000" strokeOpacity={0.09} strokeWidth={4} />
        {S.on('all', 10) && S.f < S.at('less') ? <rect x={PX + 34 + rx - 46} y={PY + 64 + row * 112} width={92} height={96} rx={12} fill={playing ? '#ffcf5a' : '#ff8a7a'} opacity={0.6} /> : null}
        {[0, 1, 2].map(i => <g key={i} transform={`translate(${PX + 40},${PY + 88 + i * 112})`}><Staff w={pw - 80} gap={11} seed={'v' + i} n={17} /></g>)}
        {/* the marking no flute can follow */}
        <g transform={`translate(${PX + 40 + 290},${PY + 280})`}><Tx x={0} y={10} s={34} c="#a02c25" a="start" i w={800}>pizz.</Tx></g>
      </g>
      {S.on('nothing') && lift < 1 ? <g opacity={S.ease('nothing', 12, 6) * (1 - lift)} transform="translate(790,930)">
        <rect x={60} y={-46} width={350} height={116} rx={18} fill="#1b1e25" stroke={C.red} strokeWidth={4} />
        {/* a finger plucking a string */}
        <path d={`M84,40 Q${170},${40 + 26 * Math.abs(Math.sin((S.f - S.at('nothing')) / 5)) * Math.exp(-(S.f - S.at('nothing')) / 40)} 244,40`} stroke="#e9e2d2" strokeWidth={4} fill="none" /><path d="M150,-30 C176,-34 190,-12 186,12 C184,30 176,44 166,44 C158,44 158,30 160,18 C160,4 152,-4 138,-6 Z" fill={SKIN} stroke={dk(SKIN, 0.3)} strokeWidth={2} /><path d="M166,40 c8,0 12,-8 14,-18 c-8,-4 -14,0 -16,8 Z" fill={lt(SKIN, 0.45)} />
        <Tx x={330} y={10} s={26} c={C.text}>pluck</Tx><Tx x={330} y={44} s={26} c={C.text}>the string</Tx>
      </g> : null}
      {card > 0 ? <g transform={`translate(700,${lerp(420, 700, card)})`} opacity={cl01(card * 1.5)}><rect x={-342} y={-92} width={700} height={236} rx={10} fill="#000" opacity={0.3} /><rect x={-350} y={-102} width={700} height={236} rx={10} fill={PAPER} stroke={C.teal} strokeWidth={8} /><Tx x={0} y={34} s={52} c={INK} w={800}>can you play this tune?</Tx></g> : null}
      <Player x={1560} y={1000} s={1.72} c={TXT} inst="flute" sit={0} hair="#7a4a2a" flip bun lean={playing || S.on('can') ? Math.sin(S.f / 12) * 2 : 0} />
    </Svg>
    {S.on('all') ? <Lab x={930} y={186} s={34} c={C.text} o={S.ease('all', 14) * (1 - lift)} style={{background: rgba(C.bg, 0.8), borderRadius: 12, padding: '6px 18px'}}>everything from its parent, whether it fits or not</Lab> : null}
    {S.on('one') && S.f < S.at('less') ? <Lab x={100} y={900} w={420} s={32} c="#cdbdf0" o={S.ease('one', 12)} style={{background: rgba(C.bg, 0.85), borderRadius: 12, padding: '6px 18px'}}>a second parent?<br />not in every language</Lab> : null}
    {S.on('can') ? <Lab x={1010} y={184} s={40} c={C.teal} o={S.ease('can', 14)} style={{background: rgba(C.bg, 0.8), borderRadius: 12, padding: '6px 18px'}}>not what you are: what can you do?</Lab> : null}
    <Illus x={100} y={960} o={S.on('one') && S.f < S.at('less') ? 0 : 1} />
  </>);
};
