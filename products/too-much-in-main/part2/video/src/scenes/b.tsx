// "Whose lines are they?".
import React from 'react';
import {C, FONT, H, Svg, Ring, Arrow, useS, rgba, Chip, rnd} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Lab, Illus, Question, Tick, useGapDim, useAfterGap} from '../motifs';
import {R} from '../palette';
import {Cuffs, DeskTop, Fig, Plate, Sheet2, Tx, mono, lerp, smooth, useUid, PAPER, INK, INK2} from '../world';
import {SIG, SIG_BOTH, E0106, E0106_HELP, CALLER, CALLER_CMD, CALLER_OUT, E0597_HEAD, E0597_BODY} from '../code';

const LINE = 'safe, fast, productive.';
/** Letters cut out of newspapers. */
const Cutout: React.FC<{t: string; x: number; y: number; s?: number; p?: number}> = ({t, x, y, s = 58, p = 1}) => (
  <g>{t.split('').map((ch, i) => {
    const q = Math.max(0, Math.min(1, p * t.length * 0.7 - i * 0.6)), bg = ['#2a2620', '#a33b34', '#efe7d2', '#33567f', '#d8b04f'][Math.floor(rnd('c' + t + i) * 5)], fg = bg === '#efe7d2' || bg === '#d8b04f' ? '#1c1a16' : '#f5efe0';
    const ser = rnd('f' + t + i) > 0.5;
    return q > 0 ? <g key={i} transform={`translate(${x + i * s * 0.88},${y}) rotate(${(rnd('r' + t + i) - 0.5) * 17}) scale(${1.5 - 0.5 * q})`} opacity={q}>
      <rect x={-s * 0.39} y={-s * 0.52} width={s * 0.78} height={s * 1.02} fill={bg} /><text x={0} y={s * 0.27} fontFamily={ser ? 'Georgia, serif' : FONT} fontWeight={800} fontSize={s * 0.8} fill={fg} textAnchor="middle">{ch}</text></g> : null;
  })}</g>
);

// ------------------------------------------------------------------ S0201 Borrowed from whom?
export const S0201: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.08), after = useAfterGap();
  const s = 27, cw = s * 0.6;
  const drop = smooth(S.lin('sig', 24, 70)); // the lifetimes leave the signature
  const parts: [string, boolean][] = [];
  SIG.split(/(<'a>|'a )/).forEach(t => t && parts.push([t, /'a/.test(t)]));
  const ms = 25, MX = 222, MY = 440, mg = msgGeom(MX, MY, ms);
  const col = (line: number, t: string, n = 0) => { const L = E0106.split('\n')[line]; let i = -1; for (let k = 0; k <= n; k++) i = L.indexOf(t, i + 1); return i; };
  const front = 1 - after;
  // after the ring: the page, the cut line, the note
  const pg = after > 0 ? S.sp('ans', -4, {damping: 17}) : 0;
  const lift = smooth(S.lin('pieces', 34, -6)), glue = S.on('pieces', 30) ? S.sp('pieces', 30) : 0;
  const fw = LINE.length * 22.8 + 34;
  const ox = 208, oy = 470, nx = 1120, ny = 568;
  const px = lerp(ox, nx, lift), py = lerp(oy, ny, lift) - Math.sin(lift * Math.PI) * 150;
  const cut = `M0,5 L${fw * 0.3},0 L${fw * 0.62},6 L${fw},2 L${fw - 5},70 L${fw * 0.55},66 L${fw * 0.2},72 L4,67 Z`;
  const nt = S.ease('pieces', 18, -14);
  return (<>
    {after > 0 ? <DeskTop o={after} lx={1000} ly={500} /> : null}
    {front > 0 ? <div style={{position: 'absolute', inset: 0, opacity: front}}>
      <div style={{opacity: dim}}><H at="sig" color={C.orange}>Whose lines are they?</H></div>
      <div style={{position: 'absolute', left: 222, top: 262, width: 1230, height: 108, opacity: S.ease('sig', 10) * dim}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`}} />
        <div style={{position: 'absolute', left: 36, top: 32, fontFamily: mono, fontSize: s, lineHeight: '46px', whiteSpace: 'pre', display: 'flex'}}>
          {parts.map(([t, life], i) => life
            ? <span key={i} style={{display: 'inline-block', width: t.length * cw * (1 - smooth(S.lin('sig', 16, 88))), height: 46, color: R.life, fontWeight: 700}}><span style={{position: 'absolute', transform: `translateY(${drop * 60}px) rotate(${drop * 25}deg)`, opacity: 1 - drop}}>{t}</span></span>
            : <span key={i}>{paintRust(t)}</span>)}
        </div>
      </div>
      <div style={{opacity: dim}}>
        <CompilerMessage text={E0106} x={MX} y={MY} s={ms} at="err" stagger={4} />
        <Lab x={MX + 4} y={MY + 252} s={21} o={S.ease('err', 12, 24)}>output trimmed</Lab>
        <Svg>
          {S.on('borrowed') ? <rect x={mg.colX(col(3, 'Vec<')) - 6} y={mg.lineTop(3) + 2} width={9 * mg.cw + 12} height={mg.lh - 4} rx={7} fill={rgba(C.teal, 0.14)} stroke={C.teal} strokeWidth={3} opacity={S.ease('borrowed', 12)} /> : null}
          {[0, 1].map(k => { const t = ['query', 'contents'][k]; const p = S.on('which', k * 8) ? S.sp('which', k * 8) : 0; return p > 0 ? <rect key={k} x={mg.colX(col(3, t)) - 6} y={mg.lineTop(3) + 2} width={(t.length + 6) * mg.cw + 12} height={mg.lh - 4} rx={7} fill="none" stroke={C.gold} strokeWidth={3.5} opacity={Math.min(1, p)} /> : null; })}
        </Svg>
      </div>
      <Question at="q" y={770} w={1220} x={222}>
        <span style={{fontFamily: mono}}>search</span> takes a <span style={{fontFamily: mono, color: C.gold}}>query</span> and <span style={{fontFamily: mono, color: C.gold}}>contents</span>, and returns some lines.<br />Which of the two do the results borrow from?
      </Question>
      <Ring x={1620} y={840} />
    </div> : null}
    {after > 0 ? <Svg>
      <g transform={`translate(0,${(1 - pg) * -60})`} opacity={Math.min(1, pg * 1.4)}>
        <Sheet2 x={130} y={196} w={740} h={470} rot={-1.4}>
          <rect x={0} y={0} width={740} height={70} fill="#33567f" opacity={0.16} /><Tx x={40} y={48} s={36} c="#2f5c8f" m a="start">contents</Tx>
          <Tx x={95} y={176} s={38} c={INK} m a="start" w={600}>Rust:</Tx>
          <Tx x={95} y={428} s={38} c={INK} m a="start" w={600}>Pick three.</Tx>
          {/* the hole the line leaves, then the line itself */}
          {lift > 0 ? <g transform="translate(78,274)"><path d={cut} fill="#231a14" /><path d={cut} fill="none" stroke="#a99c7c" strokeWidth={3} /><path d={`M0,5 L${fw * 0.3},0 L${fw * 0.62},6 L${fw},2 L${fw},12 L${fw * 0.62},16 L${fw * 0.3},10 L0,15 Z`} fill="#000" opacity={0.5} /></g> : <Tx x={95} y={322} s={38} c={INK} m a="start" w={600}>{LINE}</Tx>}
        </Sheet2>
        <Sheet2 x={210} y={748} w={420} h={186} rot={1.6}>
          <rect x={0} y={0} width={420} height={58} fill="#8c5a1e" opacity={0.16} /><Tx x={32} y={42} s={32} c="#8c5a1e" m a="start">query</Tx>
          <Tx x={42} y={130} s={38} c={INK} m a="start" w={600}>duct</Tx>
        </Sheet2>
        {S.on('nothing') ? <g><rect x={196} y={736} width={448} height={212} rx={14} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.ease('nothing', 14)} transform="rotate(1.6,420,840)" /></g> : null}
      </g>
      {nt > 0 ? <g transform={`translate(${(1 - nt) * 160},0)`} opacity={nt}>
        <Sheet2 x={1020} y={300} w={760} h={420} rot={2} c="#e9e2d0"><path d="M0,140 L760,132 M0,280 L760,286" stroke="#c9bfa6" strokeWidth={3} />
        </Sheet2>
        <g transform="rotate(2,1400,510)"><Cutout t="the" x={1150} y={392} p={S.lin('pieces', 22, 2)} /><Cutout t="results" x={1336} y={396} s={62} p={S.lin('pieces', 30, 8)} /></g>
      </g> : null}
      {lift > 0 ? <g transform={`translate(${px},${py}) rotate(${lerp(-1.4, -2.4, lift)}) scale(${1 + 0.12 * Math.sin(lift * Math.PI)})`}>
        <path d={cut} transform={`translate(${6 + 16 * Math.sin(lift * Math.PI)},${8 + 26 * Math.sin(lift * Math.PI)})`} fill="#000" opacity={0.35} /><path d={cut} fill={PAPER} stroke="#b5a988" strokeWidth={1.5} />
        <Tx x={17} y={48} s={38} c={INK} m a="start" w={600}>{LINE}</Tx>
        {glue > 0 ? [[14, -8], [fw - 60, -6]].map(([tx, ty], i) => <rect key={i} x={tx} y={ty} width={64} height={24} fill="#e8dfae" opacity={0.75 * Math.min(1, glue)} transform={`rotate(${i ? 18 : -14},${tx + 32},${ty + 12})`} />) : null}
      </g> : null}
    </Svg> : null}
    {S.on('pieces', 40) ? <Lab x={1020} y={776} w={760} center s={32} c={C.text} o={S.ease('pieces', 14, 40)}>cut from <span style={{fontFamily: mono, color: C.blue}}>contents</span></Lab> : null}
    {S.on('nothing') ? <Lab x={680} y={820} s={32} c={C.gold} o={S.ease('nothing', 14)}>nothing missing here</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Say so, with 'a
export const S0202: React.FC = () => {
  const S = useS();
  const s = 28, X = 330, Y = 236, g = rustGeom(X, Y, s);
  const ia = [...SIG.matchAll(/'a/g)].map(m => m.index!);
  const shut = S.ease('same', 10, 34), bring = smooth(S.lin('same', 30, 2));
  // on "as long as", contents moves and the result has to go along
  const step = smooth(S.lin('as', 24, 0)) - smooth(S.lin('as', 24, 34));
  const stepping = S.on('as') && !S.on('as', 58);
  const off = smooth(S.lin('free', 54)), gone = S.on('free') && !S.on('free', 54);
  const gy = 925, fs = 1.1;
  const xc = 960 + step * 90, xr = 1380 + step * 90, xq = lerp(540, 250, off);
  const hc: [number, number] = [lerp(76, 122, bring), lerp(-142, -196, bring)], hr: [number, number] = [lerp(-76, -122, bring), lerp(-142, -196, bring)];
  const ca: [number, number] = [xc + (hc[0] - 14) * fs, gy + (hc[1]) * fs], cb: [number, number] = [xr + (hr[0] + 14) * fs, gy + hr[1] * fs];
  const guess = S.ease('guess', 16, 10) * (1 - S.lin('many', 12));
  const ref = S.on('ref');
  return (<>
    <H at="sig" color={C.orange}>Say so in the signature</H>
    <RustCard x={X} y={Y} s={s} at="sig" code={SIG} w={1262}
      hl={[{line: 0, at: 'same', d: 8, from: ia[1], to: ia[1] + 2, color: C.orange}, {line: 0, at: 'same', d: 22, from: ia[2], to: ia[2] + 2, color: C.orange}, {line: 0, at: 'free', from: SIG.indexOf('query'), to: SIG.indexOf('query') + 11, color: C.gold, out: 'guess'}]} />
    <Svg>
      <path d="M-60,925 H1980 V1140 H-60 Z" fill="#1b1e26" /><path d="M-60,925 H1980" stroke="#3a4050" strokeWidth={4} />
      {/* signature to people */}
      {S.on('same', 10) ? <>
        <Arrow x1={g.colX(ia[1] + 1)} y1={g.lineTop(1) + 8} x2={xc + 4} y2={gy - 418 * fs} at="same" d={10} color={C.orange} w={4} />
        <Arrow x1={g.colX(ia[2] + 1)} y1={g.lineTop(1) + 8} x2={xr} y2={gy - 418 * fs} at="same" d={24} color={C.orange} w={4} />
      </> : null}
      <Fig x={xq} y={gy} s={fs} color="#8a6a3a" hat="flat" hatColor="#5f4a2a" flip={gone} walk={gone ? S.f * 0.3 : undefined}><g transform={gone ? 'scale(-1,1)' : undefined}><Plate t="query" c={C.gold} /></g></Fig>
      <Fig x={xc} y={gy} s={fs} color="#3f5c86" hat="fedora" walk={stepping ? S.f * 0.3 : undefined} hr={hc}><Plate t="contents" c={C.blue} w={184} /></Fig>
      <Fig x={xr} y={gy} s={fs} color="#4a5a5c" hat="bowler" walk={stepping ? S.f * 0.3 + 0.4 : undefined} hl={hr}><Plate t="results" c={C.teal} w={176} /></Fig>
      {S.on('same', 4) ? <Cuffs a={ca} b={cb} ca={shut} cb={S.ease('same', 10, 44)} o={S.ease('same', 12, 4)} sag={lerp(60, 30, shut)} /> : null}
      {/* the wrong guess */}
      {guess > 0 ? <g opacity={guess}><path d={`M${xq + 110},${gy - 250} C${xq + 330},${gy - 620} ${xr - 300},${gy - 660} ${xr - 20},${gy - 450}`} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="18 14" />
      </g> : null}
    </Svg>
    {guess > 0 ? <div style={{position: 'absolute', left: 470, top: 575, opacity: guess}}><Chip color={C.red} size={27} style={{background: '#2a1a1f'}}>tied to the wrong one</Chip></div> : null}
    {S.on('free', 40) && !S.on('guess') ? <Lab x={60} y={370} w={400} center s={30} c={C.gold} o={S.ease('free', 12, 40)}>free to go</Lab> : null}
    {ref ? <>
      <Lab x={xc - 250} y={948} w={500} center s={30} c={C.blue} o={S.ease('ref', 12, 14)}>the data</Lab>
      <Lab x={xr - 250} y={948} w={500} center s={30} c={C.teal} o={S.ease('ref', 12)}>references into it</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 The suggestion that goes too far
export const S0203: React.FC = () => {
  const S = useS();
  const s = 22, SX = 60, SY = 214, sg = rustGeom(SX, SY, s);
  const CX = 60, CY = 318, hg = msgGeom(0, 0, 21.5);
  const ia = [...SIG_BOTH.matchAll(/'a/g)].map(m => m.index!);
  const strike = S.ease('dont', 14), swap = S.lin('ours', 12);
  const gy = 900, fs = 0.86;
  // the shutter: comes down on "goes away", jams on the cuffed query, shuts once it has left
  const jam = S.on('away') ? S.ease('away', 40) : 0, openCuff = S.ease('ours', 10, 6), leave = smooth(S.lin('ours', 44, 20)), shut = smooth(S.lin('ours', 24, 58));
  const bounce = S.on('away', 38) && !S.on('ours') ? Math.abs(Math.sin((S.f - S.at('away', 38)) / 4)) * 14 * Math.exp(-(S.f - S.at('away', 38)) / 14) : 0;
  const top = 268, hTop = gy - 418 * fs; // just over the hat
  const sh = lerp(lerp(top + 46, hTop - 6, jam) - bounce, gy - 2, shut);
  const DX0 = 1560, DX1 = 1836;
  const pull = S.on('away', 30) && !S.on('ours') ? Math.sin((S.f - S.at('away', 30)) / 5) * 7 * Math.exp(-(S.f - S.at('away', 30)) / 40) : 0;
  const xc = 1128, xr = 1342, xq = lerp(1702, 2080, leave) + pull, duck = Math.sin(Math.min(1, leave * 1.5) * Math.PI) * 12;
  const ha: [number, number] = [xr + 106 * fs, gy - 150 * fs], hb: [number, number] = [xq - 92 * fs, gy - 150 * fs];
  const id = useUid();
  const ERR = [E0597_HEAD.split('\n').slice(0, 2).join('\n'), '   …', ...E0597_BODY.split('\n')].join('\n');
  return (<>
    <H at="fix" color={C.gold}>The suggestion goes too far</H>
    {/* the suggestion as rustc prints it, struck out; then kept above the caller */}
    {!S.on('caller', 8) ? <CompilerMessage text={E0106_HELP} x={60} y={330} s={21.5} at="fix" d={6} out="caller" w={1020}>
      <div style={{position: 'absolute', left: hg.colX(4), top: hg.lineY(2) - 3, width: (SIG_BOTH.length * hg.cw) * strike, height: 6, borderRadius: 3, background: C.gold}} />
      {[ia[1], ia[2], ia[3]].map((a, k) => <div key={k} style={{position: 'absolute', left: hg.colX(a + 4) - 5, top: hg.lineTop(2) + 2, width: 2 * hg.cw + 10, height: hg.lh - 4, borderRadius: 6, border: `3px solid ${C.orange}`, opacity: S.ease('fix', 12, 40 + k * 14)}} />)}
      <div style={{position: 'absolute', left: hg.colX(SIG_BOTH.indexOf('query') + 4) - 4, top: hg.lineTop(2) + 34, width: 14 * hg.cw + 8, height: 5, borderRadius: 3, background: C.gold, opacity: S.ease('too', 12)}} />
    </CompilerMessage> : null}
    {!S.on('caller', 8) ? <Lab x={910} y={344} s={20} o={S.ease('fix', 12, 20) * (1 - S.lin('caller', 8))}>output trimmed</Lab> : null}
    <div style={{opacity: 1 - swap}}>
      {S.on('caller') ? <><RustCard x={SX} y={SY} s={s} at="caller" code={SIG_BOTH} w={1010} border={C.gold} />
        <div style={{position: 'absolute', left: sg.colX(0) - 8, top: sg.lineY(0) - 3, width: SIG_BOTH.length * sg.cw + 16, height: 6, borderRadius: 3, background: C.gold, opacity: S.ease('caller', 10)}} /></> : null}
    </div>
    {S.on('ours') ? <RustCard x={SX} y={SY} s={s} at="ours" code={SIG} w={1010} border={C.green} hl={[{line: 0, at: 'ours', from: SIG.indexOf("'a str"), to: SIG.indexOf("'a str") + 2, color: C.orange}, {line: 0, at: 'ours', from: SIG.lastIndexOf("'a"), to: SIG.lastIndexOf("'a") + 2, color: C.orange}]} /> : null}
    <RustCard x={CX} y={CY} s={s} at="caller" title="src/main.rs" code={CALLER} w={930}
      hl={[{line: 4, at: 'away', color: C.gold}, {line: 6, at: 'away', d: 14, color: C.gold}]} dimLines={[]} />
    <Illus x={CX + 742} y={CY + 10} t="for example" o={S.on('caller') ? S.ease('caller', 12) : 0} />
    {S.on('refused') ? <CompilerMessage text={ERR} x={60} y={722} s={20} w={966} at="refused" d={-4} out="ours" stagger={5} /> : null}
    {S.on('refused') && !S.on('ours', 8) ? <Lab x={836} y={736} s={20} o={S.ease('refused', 12, 20)}>output trimmed</Lab> : null}
    {S.on('ours', 10) ? <TerminalCard x={60} y={736} s={26} w={930} at="ours" d={10} cmd={CALLER_CMD} lines={[{t: CALLER_OUT, at: 'runs', d: 6, c: C.green}]} /> : null}
    <Svg>
      <clipPath id={id}><rect x={1010} y={180} width={910} height={860} /></clipPath>
      <g clipPath={`url(#${id})`} opacity={S.ease('fix', 16, 10)}>
        {/* the shop front: the inner block */}
        <rect x={1500} y={232} width={420} height={gy - 232} fill="#5b4038" />
        {Array.from({length: 15}, (_, r) => Array.from({length: 7}, (_, c) => <rect key={`${r}-${c}`} x={1500 + c * 70 - (r % 2 ? 35 : 0)} y={236 + r * 44} width={66} height={40} fill={rnd(`b${r}${c}`) > 0.5 ? '#654840' : '#573c35'} />))}
        <rect x={DX0} y={top} width={DX1 - DX0} height={gy - top} fill="#13161d" /><path d={`M${DX0},${gy} L${DX0},${top + 60} L${DX1},${top + 60} L${DX1},${gy} Z`} fill="#ffd48a" opacity={0.13 * (1 - shut)} />
      </g>
      <linearGradient id={id + 'f'}><stop offset="0" stopColor="#22262f" stopOpacity={0} /><stop offset="0.16" stopColor="#22262f" /></linearGradient><rect x={1000} y={gy} width={990} height={240} fill={`url(#${id}f)`} opacity={S.ease('fix', 16, 10)} />
      <g opacity={S.ease('fix', 16, 10)}>
        {leave < 1 ? <g transform={`translate(0,${duck})`}><Fig x={xq} y={gy} s={fs} color="#8a6a3a" hat="flat" hatColor="#5f4a2a" lean={pull * 0.6 + (leave > 0 && leave < 1 ? 8 : 0)} walk={leave > 0 ? S.f * 0.34 : undefined} hl={S.on('too') ? [-96, -150] : undefined}><Plate t="query" c={C.gold} /></Fig></g> : null}
        {/* the shutter */}
        <g><rect x={DX0} y={top + 40} width={DX1 - DX0} height={Math.max(0, sh - top - 40)} fill="#79808f" />
          {Array.from({length: Math.max(0, Math.floor((sh - top - 40) / 24))}, (_, i) => <rect key={i} x={DX0} y={sh - 24 * (i + 1)} width={DX1 - DX0} height={4} fill="#555c6a" />)}
          <rect x={DX0 - 4} y={sh - 14} width={DX1 - DX0 + 8} height={16} rx={4} fill="#a4abba" />
          <rect x={DX0 - 22} y={top - 6} width={DX1 - DX0 + 44} height={54} rx={6} fill="#353b48" /><Tx x={(DX0 + DX1) / 2} y={top + 30} s={27} c={C.text} m>{'}  the block ends'}</Tx></g>
        <Fig x={xc} y={gy} s={fs} color="#3f5c86" hat="fedora" hr={[92, -150]}><Plate t="contents" c={C.blue} w={160} s={28} /></Fig>
        <Fig x={xr} y={gy} s={fs} color="#4a5a5c" hat="bowler" hl={[-92, -150]} hr={S.on('too') ? [112, -150] : undefined} lean={pull * 0.3}><Plate t="results" c={C.teal} w={150} s={28} /></Fig>
        <Cuffs a={[xc + 84 * fs, gy - 150 * fs]} b={[xr - 84 * fs, gy - 150 * fs]} sag={8} r={17} />
        {S.on('too') && leave < 0.12 ? <Cuffs a={ha} b={[hb[0], hb[1] + duck]} ca={S.ease('too', 10, 8)} cb={S.ease('too', 10, 14) * (1 - openCuff)} sag={lerp(40, 16, jam)} color={'#ffbf5e'} o={1 - leave * 8} r={19} /> : null}
      </g>
    </Svg>
    {S.on('know') ? <Lab x={1040} y={934} w={820} center s={29} c={C.text} o={S.ease('know', 14)}>the compiler only knows what the signature says</Lab> : null}
    {S.on('runs') ? <Tick x={936} y={740} at="runs" d={8} s={40} /> : null}
  </>);
};
void INK2;
