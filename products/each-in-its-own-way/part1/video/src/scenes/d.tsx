// "Trait objects".
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {AppWindow, Baton, Control, Folder, Hall, INK, INK2, Ln, PAPER, Player, Stand, Tx, mono, mix, lerp, smooth, cl01, path, BTN, TXT, SEL, DESKY} from '../world';
import {DRAW, SCREEN, RUN, E0277_SIZE, SZ_BUTTON, SZ_DOT, SZ_DYN} from '../code';

// ------------------------------------------------------------------ S0401 If you know them all, use an enum
export const S0401: React.FC = () => {
  const S = useS();
  const pg = S.on('enum') ? S.sp('enum', 0, {damping: 17}) : 0, FY = 880;
  const seat = (k: string, d: number, home: number, start: number) => { const u = interpolate(S.f, [S.at(k, d), S.at(k, d + 50)], [0, 1], CL), s = smooth(S.lin(k, 14, d + 52)); return {x: lerp(start, home, u), walk: u < 1 ? S.f / 4 : undefined, sit: s}; };
  const p1 = seat('ofthat', 6, 1030, 2060), p2 = seat('ofthat', 34, 1350, 2180);
  const n1 = interpolate(S.f, [S.at('img', -30), S.at('img', 24)], [2060, 1546], CL), n2 = interpolate(S.f, [S.at('drop', -24), S.at('drop', 26)], [2100, 1726], CL);
  const shut = S.ease('add', 12), beat = S.on('cant') ? S.ease('cant', 14) : 0;
  return (<>
    <Hall floor={640} front={1140} light={0.75} edge={false} pools={[{x: 1040, y: 900, r: 190, o: 0.2 + 0.7 * p1.sit}, {x: 1360, y: 900, r: 190, o: 0.2 + 0.7 * p2.sit}]} />
    <H at="back" color={C.teal}>If you know them all</H>
    <Svg>
      {pg < 0.6 ? <g opacity={1 - cl01(pg * 2)} transform={`translate(${-pg * 80},0)`}><AppWindow x={150} y={290} w={560} h={430}><g transform="translate(-150,-290)"><Control kind="Button" x={280} y={440} w={300} /><Control kind="TextField" x={280} y={570} w={300} f={S.f} /></g></AppWindow></g> : null}
      {pg > 0 ? <g transform={`translate(${130 - (1 - pg) * 700},262) rotate(${(1 - pg) * -12})`}>
        <rect x={10} y={14} width={640} height={560} fill="#000" opacity={0.35} rx={6} /><rect width={640} height={560} rx={6} fill={PAPER} /><path d="M18,18 h604 v524 h-604 Z" fill="none" stroke={INK2} strokeWidth={3} /><path d="M28,28 h584 v504 h-584 Z" fill="none" stroke={INK2} strokeWidth={1.5} />
        <Tx x={320} y={92} s={30} c={INK2} i>the programme</Tx>
        <text x={62} y={180} fontFamily={mono} fontSize={42} fontWeight={700} fill={INK}><tspan fill="#6b4fc0">enum</tspan><tspan fill="#1d7f72"> Control</tspan> {'{'}</text>
        <text x={112} y={262} fontFamily={mono} fontSize={36} fontWeight={700} fill={INK}>Button(Button),</text><text x={112} y={342} fontFamily={mono} fontSize={36} fontWeight={700} fill={INK}>TextField(TextField),</text>
        {p1.sit > 0.5 ? <path d="M64,250 l12,14 l22,-30" stroke="#1f8a4c" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}{p2.sit > 0.5 ? <path d="M64,330 l12,14 l22,-30" stroke="#1f8a4c" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
        {beat > 0 ? <g opacity={beat}><rect x={62} y={374} width={516} height={56} rx={6} fill="none" stroke={INK2} strokeWidth={3} strokeDasharray="10 9" opacity={1 - shut} /></g> : null}
        <text x={62} y={lerp(486, 404, shut)} fontFamily={mono} fontSize={42} fontWeight={700} fill={INK}>{'}'}</text>
        {shut > 0 ? <path d={`M40,366 H${40 + 560 * shut}`} stroke="#b3352d" strokeWidth={9} strokeLinecap="round" /> : null}
      </g> : null}
      {/* the places, then the players */}
      <Stand x={856} y={FY + 16} s={0.72} c={BTN} lamp={p1.sit} /><Stand x={1204} y={FY + 16} s={0.72} c={TXT} lamp={p2.sit} />
      {S.on('ofthat', 4) ? <><Player x={p1.x} y={FY} s={1.02} c={BTN} inst={p1.sit > 0.3 ? 'cello' : 'none'} sit={p1.sit} walk={p1.walk} play={p1.sit ? S.f / 12 : 0} /><Player x={p2.x} y={FY} s={1.02} c={TXT} inst={p2.sit > 0.3 ? 'flute' : 'none'} sit={p2.sit} walk={p2.walk} bun hair="#7a4a2a" /></> : null}
      {S.on('img', -30) ? <Player x={n1} y={FY + 40} s={1.02} c={C.teal} sit={0} walk={S.f < S.at('img', 24) ? S.f / 4 : undefined} hair="#4a2f22" /> : null}
      {S.on('drop', -24) ? <Player x={n2} y={FY + 40} s={1.02} c={SEL} sit={0} walk={S.f < S.at('drop', 26) ? S.f / 4 : undefined} hair="#1d1a1c" /> : null}
    </Svg>
    {S.on('vec') ? <Lab x={150} y={740} w={560} center s={32} c={C.text} o={S.ease('vec', 12) * (1 - cl01(pg * 2))}>a Vec holds values of one type</Lab> : null}
    {S.on('good') ? <Lab x={945} y={930} w={500} center s={34} c={C.green} o={S.ease('good', 12) * (1 - S.lin('cant', 12))}>a fixed set: a good answer</Lab> : null}
    {S.on('ofthat') ? <Ln x={1200} y={330} center t="Vec<Control>" s={56} o={S.ease('ofthat', 14)} /> : null}
    {S.on('img', 14) ? <Lab x={n1 - 110} y={454} w={220} center s={32} c={C.teal} o={S.lin('img', 10, 14)}>Image</Lab> : null}
    {S.on('drop', 16) ? <Lab x={n2 - 110} y={454} w={220} center s={32} c={SEL} o={S.lin('drop', 10, 16)}>SelectBox</Lab> : null}
    {S.on('add') ? <Lab x={130} y={836} w={640} center s={34} c="#ff9a92" o={S.ease('add', 12, 6)}>no line for anyone else</Lab> : null}
    <Illus x={100} y={960} />
  </>);
};

// ------------------------------------------------------------------ S0402 One thing in common
const CARDS: {t: string; c: string; f: string[]}[] = [{t: 'Button', c: BTN, f: ['width: u32', 'height: u32', 'label: String']}, {t: 'TextField', c: TXT, f: ['placeholder: String', 'cursor: usize', 'limit: u32']}, {t: 'SelectBox', c: SEL, f: ['options: Vec<String>', 'open: bool', 'chosen: usize']}];
export const S0402: React.FC = () => {
  const S = useS();
  const j = smooth(S.lin('one', 40, 4)), blur = cl01(j * 1.6 - 0.6), lift = smooth(S.lin('write', 34, 2)), cls = S.on('parent') ? S.ease('parent', 16) * (1 - S.lin('write', 12, -4)) : 0, ds = S.ease('desc', 26);
  const CW = 470, CY = 400, hx = [110, 725, 1340], sx = 500 - CW / 2, gy = CY + 356;
  const TX = 960, TY = 420, g = rustGeom(TX, TY, 46);
  const typed = S.on('trait');
  return (<>
    <H at="what" color={C.teal}>One thing in common</H>
    {CARDS.map((k, i) => { const x = lerp(hx[i], sx + (i - 1) * 7, j), o = S.ease('what', 14, i * 9); return (
      <div key={k.t} style={{position: 'absolute', left: x, top: CY + (i - 1) * 6 * j, width: CW, height: 440, borderRadius: 20, background: i === 0 || j < 0.98 ? '#1d2129' : 'transparent', border: `4px solid ${k.c}`, boxSizing: 'border-box', opacity: o, transform: `translateY(${(1 - o) * 60}px)`, boxShadow: j < 0.9 ? '0 16px 36px rgba(0,0,0,.4)' : undefined}}>
        <div style={{position: 'absolute', left: 30, top: 20, fontFamily: mono, fontSize: 38, fontWeight: 700, color: k.c, opacity: 1 - blur}}>{k.t}</div>
        {k.f.map((t, n) => <div key={t} style={{position: 'absolute', left: 30 + (i - 1) * 10 * blur, top: 96 + n * 62 + (i - 1) * 9 * blur, fontFamily: mono, fontSize: 32, color: mix('#f3efe6', '#8d93a0', blur), whiteSpace: 'pre', filter: blur > 0 ? `blur(${blur * 5}px)` : undefined, opacity: lerp(1, 0.5, blur)}}>{t}</div>)}
        <div style={{position: 'absolute', left: 24, right: 24, top: 336, height: 72, borderRadius: 12, background: rgba(C.blue, 0.1 + 0.12 * S.lin('one', 10)), opacity: (j > 0.98 && i ? 0 : 1) * (1 - lift)}} />
      </div>); })}
    {/* the shared line: one per card until they meet */}
    {CARDS.map((k, i) => { if (j >= 1 && i) return null; const x0 = lerp(hx[i], sx, j) + 50, x = lerp(x0, g.colX(4), lift), y = lerp(gy, g.lineY(1) - 36, lift), o = S.ease('what', 14, i * 9 + 6); return <Ln key={k.t} x={x} y={y - (lift > 0 ? Math.sin(Math.PI * lift) * 70 : 0)} t="fn draw(&self);" s={lerp(34, 46, lift)} o={o} w={lift > 0.5 ? 400 : 700} style={{lineHeight: lift > 0 ? `${lerp(44, 69, lift)}px` : '44px'}} />; })}
    {/* what a language with classes would do */}
    {cls > 0 ? <Svg><g opacity={cls}>
      {[930, 1270, 1610].map((x, i) => { const L = 420; return <g key={x}><path d={`M1270,430 C1270,540 ${x},500 ${x},${610}`} stroke={C.slate} strokeWidth={6} fill="none" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - ds)} /><g opacity={cl01(ds * 2 - 0.8)}><rect x={x - 140} y={610} width={280} height={90} rx={14} fill="#23262f" stroke={CARDS[i].c} strokeWidth={4} /><Tx x={x} y={667} s={32} m c={CARDS[i].c}>{CARDS[i].t}</Tx></g></g>; })}
      <rect x={1050} y={300} width={440} height={136} rx={16} fill="#23262f" stroke={C.slate} strokeWidth={4} /><Tx x={1270} y={352} s={34} c={C.text}>a parent class</Tx><Tx x={1270} y={404} s={34} m c={C.blue}>draw()</Tx>
    </g></Svg> : null}
    {cls > 0 ? <Lab x={930} y={740} w={680} center s={30} o={cls}>how a language with classes does it</Lab> : null}
    {typed || lift > 0.9 ? <RustCard x={TX} y={TY} s={46} w={700} code={DRAW} at="trait" d={-14} lineAt={['trait', 1e6, 'trait']} border={C.teal} /> : null}
    {lift > 0.9 ? <Ln x={g.colX(4)} y={g.lineTop(1)} t="fn draw(&self);" s={46} w={400} style={{lineHeight: '69px'}} /> : null}
    {S.on('not') ? ['how wide?', 'what label?', 'draw how?'].map((t, i) => { const p = S.ease('not', 12, i * 16), st = S.lin('not', 10, i * 16 + 14); return <div key={t} style={{position: 'absolute', left: TX + i * 240, top: 730, width: 220, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.dim, opacity: p * (1 - 0.35 * st)}}>{t}<div style={{position: 'absolute', left: 8, top: 22, height: 5, width: 204 * st, background: C.slate, borderRadius: 3}} /></div>; }) : null}
    {S.on('not', 40) ? <Lab x={TX} y={792} w={700} center s={32} c={C.teal} o={S.ease('not', 12, 40)}>not the trait's business</Lab> : null}
    <Illus x={100} y={960} o={1 - S.lin('write', 10)} />
  </>);
};

// ------------------------------------------------------------------ S0403 Box<dyn Draw>
export const S0403: React.FC = () => {
  const S = useS();
  const grow = S.on('type') ? smooth(S.lin('type', 24)) : 0, fold = smooth(S.lin('all', 34)), st = smooth(S.lin('obj', 30, 6));
  const lit = (k: string, next?: string) => S.ease(k, 10) * (next ? 1 - 0.0 * S.lin(next, 8) : 1);
  const cur = S.on('all') ? 'all' : S.on('box') ? 'box' : S.on('dyn') ? 'dyn' : S.on('draw') ? 'draw' : '';
  const sz = 150, cw = sz * 0.6, x0 = 960 - 6.5 * cw;
  const seg = [{t: 'Box', col: 0, n: 3, k: 'box', c: C.teal, m: 'a pointer to it'}, {t: 'dyn', col: 4, n: 3, k: 'dyn', c: C.violet, m: 'some type, not known yet'}, {t: 'Draw', col: 8, n: 4, k: 'draw', c: C.teal, m: 'can draw'}];
  const bright = (k: string) => (cur === '' || cur === 'all' ? 1 : cur === k ? 1 : 0.28);
  // the code card: large and alone, then small at the top, then back for the end state
  const cs = 38, small = grow * (1 - st);
  const FX = lerp(960, 1390, st), FY = lerp(500, 884 + DESKY * 1.5, st), FS = lerp(1.7, 0.98, st);
  const tr = (d: number) => S.lin('ref', 10, d), asRef = tr(0) * (1 - tr(34));
  const vx = 960;
  return (<>
    <H at="now" color={C.teal}>The list's type</H>
    <div style={{opacity: cl01(1 - small * 1.6)}}><RustCard x={lerp(330, 100, st)} y={lerp(360, 360, st)} s={lerp(cs, 32, st)} code={SCREEN} at="now" d={4} hl={[{line: 1, at: 'type', from: 24, to: 37, color: C.gold}]} /></div>
    {grow > 0 && fold < 1 ? <div style={{position: 'absolute', inset: 0, opacity: cl01(grow * 1.5) * (1 - cl01(fold * 1.8 - 0.8)), transform: `translate(${0}px,${lerp(120, 0, grow) + fold * 60}px) scale(${lerp(0.4, 1, grow) * lerp(1, 0.28, fold)})`, transformOrigin: `${vx}px 490px`}}>
      <div style={{position: 'absolute', left: x0, top: 400, fontFamily: mono, fontSize: sz, fontWeight: 700, whiteSpace: 'pre', lineHeight: '190px', color: C.text}}>
        {seg.map((s, i) => <React.Fragment key={s.t}><span style={{color: s.c, opacity: bright(s.k)}}>{s.t}</span><span style={{opacity: cur === '' || cur === 'all' ? 1 : 0.28}}>{['<', ' ', '>'][i]}</span></React.Fragment>)}
      </div>
      {seg.map((s, i) => S.on(s.k) ? <div key={s.k} style={{position: 'absolute', left: x0 + s.col * cw - 190, width: s.n * cw + 380, top: 630 + [0, 96, 0][i] , textAlign: 'center', opacity: lit(s.k) * (cur === s.k || cur === 'all' ? 1 : 0.75) * (1 - fold), transform: `translateY(${(1 - lit(s.k)) * 26}px)`}}>
        <div style={{position: 'absolute', left: '50%', top: -(46 + [0, 96, 0][i]), width: 5, height: 40 + [0, 96, 0][i], background: s.c, opacity: 0.6}} /><span style={{fontFamily: FONT, fontSize: 44, fontWeight: 700, color: s.c}}>{s.m}</span></div> : null)}
      {S.on('wont') ? <Lab x={x0 + 5.5 * cw - 400} y={790} w={800} center s={32} o={S.ease('wont', 12) * (1 - S.lin('box', 8))}>dyn: short for dynamic</Lab> : null}
    </div> : null}
    {st > 0 ? <div style={{opacity: st}}><Svg><ellipse cx={1390} cy={900} rx={280} ry={50} fill="#ffd9a0" opacity={0.12} /><Stand x={1390} y={884} s={1.5} w={270} lamp={0.5} /></Svg></div> : null}
    {fold > 0.25 ? <Svg><Folder x={FX} y={FY} s={FS * lerp(0.6, 1, cl01(fold * 1.5 - 0.5))} o={cl01(fold * 2 - 0.5)} plain={1} sway={Math.sin(S.f / 16) * 6} label={asRef > 0.5 ? '&dyn Draw' : 'Box<dyn Draw>'}>{asRef > 0 && asRef < 1 ? <rect x={-98} y={-32} width={230} height={62} rx={6} fill="#fff" opacity={0.6 * (1 - Math.abs(asRef * 2 - 1))} /> : null}</Folder></Svg> : null}
    {S.on('some') ? <Lab x={460} y={860} w={1000} center s={40} c={C.text} o={S.ease('some', 12) * (1 - S.lin('obj', 8))}>a pointer to something that can draw</Lab> : null}
    {S.on('obj') ? <Lab x={1090} y={336} w={600} center s={56} c={C.gold} o={S.ease('obj', 14, 20)}>a trait object</Lab> : null}
    {S.on('ptr', -4) ? <Lab x={132} y={620} s={36} c={C.text} o={S.ease('ptr', 12, -4)}>always behind a pointer:</Lab> : null}
    {S.on('ptr') ? <Ln x={132} y={690} t="Box<dyn Draw>" s={44} o={S.ease('ptr', 10)} bg /> : null}{S.on('ref') ? <Ln x={540} y={690} t="&dyn Draw" s={44} o={S.ease('ref', 10)} bg /> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 The loop
export const S0404: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 230, 28), XS = [430, 960, 1490];
  // the downbeat travels along the row
  const bt = (k: string) => path(S.f, [[S.at(k, -14), -0.6], [S.at(k, 6), 0], [S.at(k, 18), 0], [S.at(k, 34), 1], [S.at(k, 46), 1], [S.at(k, 62), 2], [S.at(k, 74), 2], [S.at(k, 96), 3.2]]);
  const hit = (k: string, i: number, d: number) => interpolate(S.f, [S.at(k, d + i * 28), S.at(k, d + 5 + i * 28), S.at(k, d + 24 + i * 28)], [0, 1, 0], CL);
  const b = bt('call'), showB = S.on('call', -14) && S.f < S.at('call', 100);
  const dip = [0, 1, 2].reduce((m, i) => Math.max(m, hit('call', i, 2)), 0);
  const all = interpolate(S.f, [S.at('told', 2), S.at('told', 8), S.at('told', 28)], [0, 1, 0], CL);
  const come = S.ease('go', 20);
  const strike = (t: string, at: string, d: number, x: number, w: number, y: number) => S.on(at, d) ? <div style={{position: 'absolute', left: x, top: y, width: w, height: 70, lineHeight: '66px', textAlign: 'center', fontFamily: t.length > 6 ? FONT : mono, fontSize: 34, fontWeight: 700, color: C.dim, border: `2px dashed ${C.slate}`, borderRadius: 14, boxSizing: 'border-box', opacity: S.ease(at, 10, d)}}>{t}<div style={{position: 'absolute', left: 14, top: 32, height: 6, borderRadius: 3, width: (w - 32) * S.lin(at, 10, d + 10), background: C.red}} /></div> : null;
  return (<>
    <Hall floor={760} front={930} light={0.6} pools={XS.map((x, i) => ({x, y: 900, r: 210, o: 0.4 + 0.6 * hit('call', i, 2)}))} />
    <H at="here" color={C.teal}>The loop</H>
    <RustCard x={100} y={230} s={28} w={900} code={RUN} at="here" d={6} hl={[{line: 2, at: 'go', out: 'call', color: C.violet}, {line: 3, at: 'call', color: C.gold, from: 12, to: 29}]} />
    <Lab x={1060} y={250} s={34} c={C.text} o={S.ease('ask', 12)}>What the loop never asks</Lab>
    {strike('what kind are you?', 'ask', 8, 1060, 380, 314)}{strike('if', 'noif', 0, 1060, 120, 408)}{strike('match', 'noif', 16, 1200, 170, 408)}{strike('known types', 'noif', 40, 1390, 260, 408)}
    {S.on('all') ? <Lab x={1060} y={508} s={34} c={C.gold} o={S.ease('all', 12)}>All it knows: something is there.</Lab> : null}
    <div style={{opacity: come}}>
      <Fx x={180} y={590} w={1560} h={330} effects={[pixelate({blockSize: 46})]}>
        <svg width={1560} height={330} viewBox="180 590 1560 330" style={{position: 'absolute', left: 0, top: 0}}>
          {([['cello', BTN], ['horn', SEL], ['flute', TXT]] as const).map(([inst, c], i) => { const p = Math.max(hit('call', i, 2), all); return <g key={inst} transform={`translate(${XS[i]},905) scale(${1 + 0.06 * p}) translate(${-XS[i]},-905)`}><Player x={XS[i]} y={905} s={0.95} c={mix(c, '#ffffff', 0.35 * p)} inst={inst} /></g>; })}
        </svg>
      </Fx>
    </div>
    {XS.map((x, i) => { const p = Math.max(hit('call', i, 2), all); return <div key={x} style={{position: 'absolute', left: x - 130, top: 934, width: 260, textAlign: 'center', fontFamily: mono, fontSize: 46 + 6 * p, fontWeight: 700, color: mix(C.blue, '#ffffff', 0.5 * p), opacity: S.ease('call', 10, i * 28), lineHeight: '62px'}}>draw()</div>; })}
    {showB ? <Svg><Baton x={lerp(XS[0], XS[1], b) - 190} y={790 + 26 * dip} s={0.66} arm={760} rot={-66 + 34 * dip} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 Why a pointer?
const U = 36; // px for 4 bytes
const Slab: React.FC<{x: number; y: number; n: number; c: string; t: string; h?: number}> = ({x, y, n, c, t, h = 120}) => (
  <g transform={`translate(${x},${y})`}><rect x={5} y={-h + 8} width={n * U} height={h - 8} rx={6} fill="#000" opacity={0.35} /><rect x={1} y={-h} width={n * U - 2} height={h} rx={6} fill={c} /><rect x={1} y={-h} width={n * U - 2} height={14} rx={6} fill="#fff" opacity={0.28} />{Array.from({length: n - 1}, (_, i) => <line key={i} x1={(i + 1) * U} x2={(i + 1) * U} y1={-h + 14} y2={0} stroke="#000" strokeOpacity={0.16} strokeWidth={2} />)}{n > 3 ? <Tx x={n * U / 2} y={-h / 2 + 12} s={34} m c="#14161b">{t}</Tx> : null}</g>
);
export const S0405: React.FC = () => {
  const S = useS();
  const X = 160, SH = 560, FL = 900, NDIV = 44;
  const d1 = S.on('btn') ? S.sp('btn', 0, {damping: 14}) : 0, d2 = S.on('dot') ? S.sp('dot', 0, {damping: 14}) : 0;
  const drop = smooth(S.lin('same', 34, 6)), f1 = S.on('same', 40) ? S.sp('same', 40, {damping: 16}) : 0, f2 = S.on('same', 52) ? S.sp('same', 52, {damping: 16}) : 0;
  const up = (t: number) => Math.sin(Math.PI * t) * 130;
  const bx = lerp(X, 330, drop), by = lerp(SH, FL, drop) - up(drop), dx = lerp(X + 8 * U, 1010, drop), dy = lerp(SH, FL, drop) - up(drop) * 0.7;
  const rul = path(S.f, [[S.at('side', 4), 0], [S.at('side', 24), 0], [S.at('each', 0), 1], [S.at('each', 26), 1], [S.at('each', 48), 2]]);
  const rO = S.lin('side', 10) * (1 - S.lin('leave', 10, -8)), RL = 8 * U, landed = S.on('each', 46);
  const msgO = S.on('leave') ? 1 - S.lin('same', 10, -4) : 0, sx = S.ease('sixteen', 14);
  const intro = 1 - S.lin('btn', 12, -6);
  return (<>
    <H at="why" color={C.teal}>Why a pointer?</H>
    {/* before anything is set down: the two sizes, side by side */}
    <Svg>
      {/* the shelf */}
      <rect x={X - 40} y={SH} width={NDIV * U + 80} height={26} rx={6} fill="#8a6344" /><rect x={X - 40} y={SH + 20} width={NDIV * U + 80} height={16} rx={6} fill="#4a3323" /><path d={`M${X},${SH + 36} l0,60 l60,-60 Z M${X + NDIV * U},${SH + 36} l0,60 l-60,-60 Z`} fill="#4a3323" />
      {Array.from({length: NDIV + 1}, (_, i) => <line key={i} x1={X + i * U} x2={X + i * U} y1={SH} y2={SH + (i % 8 ? 10 : 22)} stroke="#2a1a10" strokeWidth={i % 8 ? 2 : 4} />)}
      {/* the floor */}
      <rect x={60} y={FL} width={1800} height={18} rx={4} fill="#3a404d" opacity={drop} />
      {intro > 0 ? <g opacity={intro * S.ease('arent', 12)}><rect x={620} y={330} width={288} height={100} rx={8} fill={rgba(BTN, 0.25)} stroke={BTN} strokeWidth={4} strokeDasharray="12 9" /><rect x={1010} y={330} width={36} height={100} rx={6} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={4} strokeDasharray="8 6" /><Tx x={960} y={392} s={40}>≠</Tx></g> : null}
      {d1 > 0 ? <g transform={`translate(0,${(1 - d1) * -240})`} opacity={cl01(d1 * 1.6)}><Slab x={bx} y={by} n={8} c={BTN} t="Button" /></g> : null}
      {d2 > 0 ? <g transform={`translate(0,${(1 - d2) * -240})`} opacity={cl01(d2 * 1.6)}><Slab x={dx} y={dy} n={1} c={C.teal} t="" /></g> : null}
      {/* the ruler, 32 bytes long, tries each place in turn */}
      {rO > 0 ? <g opacity={rO} transform={`translate(${X + rul * RL},${SH - 190 - Math.abs(Math.sin(Math.PI * rul)) * 34})`}><rect x={0} y={0} width={RL} height={46} rx={4} fill="#f1d58a" stroke="#8a6a24" strokeWidth={3} />{Array.from({length: 9}, (_, i) => <line key={i} x1={i * U} x2={i * U} y1={46} y2={i % 4 ? 32 : 22} stroke="#5a4312" strokeWidth={3} />)}<Tx x={RL / 2} y={30} s={25} c="#3a2a08">32 bytes</Tx>{rul > 0.02 ? <path d={`M0,46 V${186 + Math.abs(Math.sin(Math.PI * rul)) * 34}`} stroke="#f1d58a" strokeWidth={4} strokeDasharray="9 7" /> : null}</g> : null}
      {landed && rO > 0 ? <g opacity={rO}><Tx x={X + 2 * RL} y={SH + 100} s={34} a="start" c={C.red}>nothing starts here</Tx><path d={`M${X + 2 * RL - 14},${SH + 88} Q${X + 2 * RL - 44},${SH + 80} ${X + 2 * RL - 6},${SH + 42}`} stroke={C.red} strokeWidth={4} fill="none" /></g> : null}
      {/* two folders of one size, a ribbon from each down to its block */}
      {f1 > 0 ? <g opacity={cl01(f1 * 1.6)}><path d={`M${X + 22},${SH + 4} C${X + 22},${SH + 190} 474,${SH + 90} 474,${FL - 122}`} stroke={C.gold} strokeWidth={9} fill="none" strokeDasharray="1400 1400" strokeDashoffset={1400 * (1 - S.lin('same', 24, 46))} /></g> : null}
      {f2 > 0 ? <g opacity={cl01(f2 * 1.6)}><path d={`M${X + 166},${SH + 4} C${X + 166},${SH + 150} 1028,${SH + 20} 1028,${FL - 122}`} stroke={C.gold} strokeWidth={9} fill="none" strokeDasharray="1400 1400" strokeDashoffset={1400 * (1 - S.lin('same', 24, 58))} /></g> : null}
      {[f1, f2].map((p, i) => p > 0 ? <g key={i} transform={`translate(${X + i * 144},${SH - 112 - (1 - p) * 200})`} opacity={cl01(p * 1.6)}><rect x={5} y={7} width={138} height={107} rx={5} fill="#000" opacity={0.35} /><rect x={2} y={0} width={140} height={112} rx={6} fill="#4c5d78" /><rect x={2} y={0} width={30} height={112} rx={6} fill="#2c374a" /><path d="M142,24 v-18 a6,6 0 0 0 -6,-6 h-18 Z M142,88 v18 a6,6 0 0 1 -6,6 h-18 Z" fill="#d8a94c" /><rect x={40} y={34} width={94} height={44} rx={5} fill={PAPER} /><Tx x={87} y={63} s={22} m c={INK}>dyn</Tx></g> : null)}
      {sx > 0 ? <g opacity={sx}>{[0, 1].map(i => <g key={i}><path d={`M${X + i * 144 + 6},${SH - 128} v-18 h132 v18`} stroke={C.gold} strokeWidth={5} fill="none" /><Tx x={X + i * 144 + 72} y={SH - 160} s={34} c={C.gold}>16</Tx></g>)}</g> : null}
    </Svg>
    {S.on('btn') ? <Lab x={X} y={SH - 128 - 46} s={30} c={BTN} mono o={S.lin('btn', 10, 10) * (1 - S.lin('side', 8, -6))}>{SZ_BUTTON}</Lab> : null}
    {S.on('dot') ? <Lab x={X + 8 * U + 60} y={SH - 90} s={30} c={C.teal} mono o={S.lin('dot', 10, 10) * (1 - S.lin('same', 8))}>{SZ_DOT}</Lab> : null}
    {S.on('side', 6) ? <Lab x={900} y={262} s={42} c={C.text} o={rO}>Where does the next one start?</Lab> : null}
    {msgO > 0 ? <div style={{opacity: msgO}}><CompilerMessage text={E0277_SIZE} x={160} y={680} s={22} at="leave" d={4} /><Illus x={160} y={904} t="output trimmed" o={S.ease('leave', 10, 16)} /></div> : null}
    {S.on('sixteen') ? <Lab x={X + 340} y={SH - 170} s={40} c={C.gold} mono o={sx}>{SZ_DYN}</Lab> : null}
    {S.on('same', 40) ? <><Lab x={642} y={FL - 80} s={30} c={BTN} mono o={S.lin('same', 10, 44)}>{SZ_BUTTON}</Lab><Lab x={1068} y={FL - 80} s={30} c={C.teal} mono o={S.lin('same', 10, 44)}>{SZ_DOT}</Lab></> : null}
    <Lab x={160} y={956} s={26} o={S.ease('btn', 12)}>for example, on a 64-bit machine; drawn to scale, 4 bytes a mark</Lab>
  </>);
};
