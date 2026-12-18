// Flash, continued: the notebook, the worn patch, the basket, the power cut (S0405 to S0408).
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {M} from '../palette';
import {V, n0} from '../values';
import {Bobbin, Lab, Lines, MillPlan, P2, Plank, Slip, Spool, Tag, Term, Tx, Weave, clamp01, ez, io, lerp, lin, mix, pulse, shade, since, win} from '../motifs';

// ================================================================ S0405 A list, not a place
export const S0405: React.FC = () => {
  const S = useS();
  const K = V.kv, rowH = 74;
  const PA = {x: 120, y: 250, w: 620}, PB = {x: 830, y: 250, w: 620};
  const book = io(S, 'kv', 22);
  // when each entry is written: four by {kv}, boots 42 at {add}, the rest before {rd}
  const when = (i: number): [string, number] => i < 4 ? ['kv', 4 + i * 7] : i === 4 ? ['add', 0] : ['x1', 18 + (i - 5) * 16];
  const wrote = (i: number) => { const [k, d] = when(i); return ez(S, k, 12, d); };
  const crossed = (i: number) => { const j = K.deadAt[i]; if (j === null) return 0; if (i === 2) return ez(S, 'x1', 12); const [k, d] = when(j); return ez(S, k, 12, d + 8); };
  const move = (n: number) => io(S, 'cp', 26, n * 9);
  const wipe = io(S, 'er', 34);
  const Page: React.FC<{p: typeof PA; title: string; o?: number}> = ({p, title, o = 1}) => <g opacity={o}><rect x={p.x + 8} y={p.y + 10} width={p.w} height={690} rx={10} fill="rgba(0,0,0,0.4)" /><rect x={p.x} y={p.y} width={p.w} height={690} rx={10} fill={M.linen} /><path d={Array.from({length: 8}, (_, i) => `M ${p.x + 30} ${p.y + 74 + (i + 1) * rowH - 4} H ${p.x + p.w - 24}`).join('')} stroke="#cfc0a0" strokeWidth={3} /><path d={`M ${p.x + 78} ${p.y} V ${p.y + 690}`} stroke={rgba(M.red, 0.45)} strokeWidth={3} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={p.x + 24} cy={p.y + 46 + i * 75} r={10} fill={M.dusk} />)}<Tx x={p.x + 104} y={p.y + 50} a="start" s={28} c={M.inkDim}>{title}</Tx></g>;
  const entry = (k: string, v: string, x: number, y: number, o: number, cut: number, hot: number, key: React.Key) => <g key={key} opacity={o}>{hot > 0 ? <rect x={x - 12} y={y - 44} width={510} height={60} rx={8} fill={M.gold} opacity={0.55 * hot} /> : null}<text x={x} y={y} fontFamily={FONT} fontSize={34} fontWeight={700} fill={cut > 0.5 ? M.inkDim : M.ink}>{k}</text><text x={x + 270} y={y} fontFamily={MONO} fontSize={34} fontWeight={800} fill={cut > 0.5 ? M.inkDim : '#7a4b0c'}>{v}</text>{cut > 0 ? <path d={`M ${x - 8} ${y - 10} L ${x - 8 + 500 * cut} ${y - 14}`} stroke={M.red} strokeWidth={6} strokeLinecap="round" /> : null}</g>;
  const ry = (p: {y: number}, i: number) => p.y + 74 + i * rowH + 54;
  const read = win(S, 'rd', 'cp', 10);
  const boxes = [['serial number', K.writes[0][1], 'sn'], ['cause', K.writes[3][1], 'why'], ['boots', K.writes[2][1], 'cnt']];
  const wiped = ez(S, 'fix', 16, 12);
  return <>
    <H>A list, not a place</H>
    <Svg>
      {/* three fixed places in one sector */}
      {book < 1 ? <g opacity={1 - book}>
        <rect x={120} y={270} width={1060} height={420} rx={14} fill={M.woodLo} stroke={M.wood} strokeWidth={10} />
        {boxes.map(([k, v, cue], i) => { const x = 155 + i * 340, q = ez(S, cue, 14), redo = i === 2 ? ez(S, 'fix', 10) : 0; return <g key={k}><rect x={x} y={310} width={310} height={340} rx={8} fill="#1d1510" />{q > 0 ? <g opacity={q} transform={`translate(0,${(1 - q) * -40})`}><rect x={x + 24} y={380} width={262} height={200} rx={8} fill={mix(M.linen, '#ffffff', wiped)} stroke={redo > 0 ? M.goldHi : 'none'} strokeWidth={8} /><g opacity={1 - wiped}><text x={x + 155} y={446} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={700} fill={M.inkDim}>{k}</text><text x={x + 155} y={514} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={800} fill={M.ink}>{v}</text></g></g> : null}</g>; })}
        {S.on('fix') ? <path d="M 110 260 H 1190 V 700 H 110 Z" fill="none" stroke={M.red} strokeWidth={10} strokeDasharray="22 12" opacity={ez(S, 'fix', 12)} /> : null}
      </g> : null}
      {book > 0 ? <g opacity={book}>
        <Page p={PA} title="sector A" /><Page p={PB} title="sector B" />
        {K.writes.map(([k, v], i) => { const live = K.live.indexOf(i), mv = live >= 0 ? move(live) : 0, hot = live >= 0 && S.on('cp') && mv <= 0 ? 0.6 : k === 'boots' && v === '43' ? read : 0; return <g key={i}>{entry(k, v, PA.x + 104, ry(PA, i), wrote(i) * (1 - (live >= 0 ? 0.75 * mv : 0)), crossed(i), hot, 'a')}
          </g>; })}
        {K.live.map((i, n) => { const mv = move(n); if (mv <= 0) return null; const [k, v] = K.writes[i], x = lerp(PA.x, PB.x, mv) + 104, y = lerp(ry(PA, i), ry(PB, n), mv) - Math.sin(mv * Math.PI) * 30; return <g key={'m' + i}>{mv < 1 ? <rect x={x - 20} y={y - 48} width={520} height={68} rx={6} fill="#fff8e8" stroke={M.gold} strokeWidth={4} /> : null}{entry(k, v, x, y, 1, 0, 0, 'b')}</g>; })}
        {wipe > 0 ? <g><clipPath id="wipe405"><rect x={PA.x} y={PA.y + 60} width={PA.w * wipe} height={626} /></clipPath><g clipPath="url(#wipe405)"><Page p={PA} title="sector A" /></g>{wipe < 1 ? <g transform={`translate(${PA.x + PA.w * wipe},${PA.y + 90})`}><rect x={-16} y={0} width={34} height={570} rx={12} fill={M.ironHi} stroke={M.ironLo} strokeWidth={4} /></g> : null}</g> : null}
        {wipe >= 1 ? <Tx x={PA.x + 350} y={PA.y + 390} s={34} c={M.inkDim}>blank, ready for its turn</Tx> : null}
      </g> : null}
    </Svg>
    <Lab x={120} y={716} s={31} wt={700} o={ez(S, 'sn', 12) * (1 - book)}>serial number · last boot · cause · boot count</Lab>
    <Lab x={120} y={772} s={30} c={C.red} wt={700} o={ez(S, 'fix', 12, 10) * (1 - book)}>change one, and the whole sector is erased</Lab>
    <Lab x={1500} y={260} w={340} s={31} wt={700} o={ez(S, 'kv', 14)}><span style={{color: C.gold, fontWeight: 800}}>key-value store</span></Lab>
    <Lab x={1500} y={320} w={340} s={30} o={ez(S, 'kv', 14, 6)}>key → newest value</Lab>
    {S.on('rd') ? <Lab x={1500} y={420} w={340} s={34} mono wt={800} c={C.gold} o={ez(S, 'rd', 12)}>boots → 43</Lab> : null}
    <Lab x={1500} y={520} w={340} s={30} o={ez(S, 'cp', 14)}>two sectors, taking turns</Lab>
    {S.on('own') ? <svg width={340} height={120} style={{position: 'absolute', left: 1500, top: 660, overflow: 'visible', opacity: ez(S, 'own', 10)}}><g transform={`rotate(-5, 160, 50) scale(${lerp(1.4, 1, ez(S, 'own', 10))})`}><rect x={0} y={0} width={320} height={96} rx={12} fill="none" stroke={C.teal} strokeWidth={6} /><Tx x={160} y={42} s={28} c={C.teal}>supplied, not written</Tx><Tx x={160} y={78} s={26} c={C.teal}>emulated EEPROM</Tx></g></svg> : null}
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} /><Illus x={1440} y={170} t="for example" />
  </>;
};

// ================================================================ S0406 It wears out
const Brush: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`}><path d={Array.from({length: 15}, (_, i) => `M ${-66 + i * 9.4} 0 l ${i % 2 ? 3 : -3} 34`).join('')} stroke={M.linenLo} strokeWidth={6} /><rect x={-78} y={-34} width={156} height={38} rx={14} fill={M.woodHi} stroke={M.woodLo} strokeWidth={5} /><rect x={-44} y={-54} width={88} height={24} rx={11} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /></g>;
export const S0406: React.FC = () => {
  const S = useS();
  const W = V.wear, cell = 17, cols = 50, rows = 37, X = 120, Y = 250;
  const px = X + 18 * cell, py = Y + 10 * cell, pc = 16;                  // the rubbed patch, 16 × 16 stitches
  const run = clamp01((S.f - S.at('rub')) / (S.at('tm') - S.at('rub') + 14));
  const wear = Math.pow(run, 1.5);
  const spread = S.on('sp'), sp = spread ? clamp01(since(S, 'sp') / 150) : 0;
  const worn = (r: number, c: number) => { const d = Math.hypot(r - 7.5, c - 7.5) / 8; return clamp01((1.05 - d) * 1.9) * wear; };
  const base = (r: number, c: number, fade = 0) => mix((r + c) % 2 ? '#3d8f8a' : M.teal, '#78939a', fade);
  // after the cue {sp} the cloth is a fresh one, brushed everywhere a little
  const N = 24, bi = Math.floor(since(S, 'sp') / 6) % N;
  const brush: P2 = spread ? [X + 80 + (bi % 6) * 138, Y + 70 + Math.floor(bi / 6) * 160] : [px + pc * cell / 2 + Math.sin(since(S, 'rub') * 0.55) * 70, py + pc * cell / 2 - 26];
  const brushing = (S.on('rub') && S.f < S.at('stk') - 10) || spread;
  const amt = wear * 0.4 * (1 - ez(S, 'w', 16, 14));
  const bits = (S.on('w') ? W.w : W.u).split('');
  const hrs = spread ? 1 : run, mins = Math.round(hrs * (W.h * 60 + W.m));
  const tot = spread ? Math.round(W.h * 60 + W.m + since(S, 'sp') * 4) : mins;
  return <>
    <H>It wears out</H>
    <Svg>
      <rect x={X - 12} y={Y - 12} width={cols * cell + 24} height={rows * cell + 24} rx={6} fill={M.woodLo} stroke={M.wood} strokeWidth={8} />
      <Weave x={X} y={Y} rows={rows} cols={cols} cell={cell} back="#151a24" color={(r, c) => !spread && r >= 10 && r < 26 && c >= 18 && c < 34 && wear > 0.001 ? null : base(r, c, sp * 0.35)} />
    </Svg>
    {!spread && wear > 0.001 ? <Fx x={px} y={py} w={pc * cell} h={pc * cell} effects={amt > 0.01 ? [fractalNoise({amount: amt, scale: 30, complexity: 5, contrast: 1.5, brightness: -0.05, evolution: wear * 60, seed: 5})] : []}>
      <svg width={pc * cell} height={pc * cell}><rect width={pc * cell} height={pc * cell} fill="#151a24" />
        {/* the weft thins away and the warp shows */}
        {Array.from({length: pc}, (_, c) => <path key={'v' + c} d={`M ${(c + 0.5) * cell} 0 V ${pc * cell}`} stroke="#7c715c" strokeWidth={lerp(0, 4.5, wear)} />)}
        {Array.from({length: pc}, (_, r) => Array.from({length: pc}, (_, c) => { const w = worn(r, c), gone = w > 0.62 + 0.3 * rnd(`g${r}-${c}`); if (gone) return null; const h = (r + c) % 2 === 0, cx = (c + 0.5) * cell, cy = (r + 0.5) * cell, t = cell * 0.8 * (1 - 0.66 * w); return <path key={`${r}-${c}`} d={h ? `M ${cx - cell * 0.28} ${cy} h ${cell * 0.56}` : `M ${cx} ${cy - cell * 0.28} v ${cell * 0.56}`} stroke={mix(shade(base(r, c), h ? 0 : -0.16), '#b6ab93', w * 0.7)} strokeWidth={t} strokeLinecap="round" />; }))}
        {Array.from({length: pc}, (_, r) => Array.from({length: pc}, (_, c) => { const w = worn(r, c); if (w > 0.45) return null; const h = (r + c) % 2 === 0, cx = (c + 0.5) * cell, cy = (r + 0.5) * cell; return <path key={`s${r}-${c}`} d={h ? `M ${cx - cell * 0.28} ${cy - 2.7} h ${cell * 0.56}` : `M ${cx - 2.7} ${cy - cell * 0.28} v ${cell * 0.56}`} stroke={shade(base(r, c), h ? 0.28 : 0.1)} strokeWidth={3.2} strokeLinecap="round" opacity={1 - w * 2} />; }))}
      </svg>
    </Fx> : null}
    <Svg>
      {!spread && S.on('rub') ? <rect x={px} y={py} width={pc * cell} height={pc * cell} fill="none" stroke={M.goldHi} strokeWidth={5} strokeDasharray="14 10" /> : null}
      {brushing ? <Brush x={brush[0]} y={brush[1]} s={1.1} /> : null}
      {/* the clock */}
      <g transform="translate(1190,400)"><circle r={122} fill={M.linen} stroke={M.iron} strokeWidth={12} />{Array.from({length: 12}, (_, i) => <rect key={i} x={-3} y={-110} width={6} height={i % 3 ? 12 : 22} fill={M.ink} transform={`rotate(${i * 30})`} />)}<rect x={-6} y={-64} width={12} height={70} rx={5} fill={M.ink} transform={`rotate(${tot / 60 * 30})`} /><rect x={-4} y={-92} width={8} height={98} rx={4} fill={M.brick} transform={`rotate(${tot * 6})`} /><circle r={9} fill={M.gold} /></g>
      <Tx x={1190} y={578} s={44} mono c={spread ? C.text : C.gold}>{`${Math.floor(tot / 60)}:${String(tot % 60).padStart(2, '0')}`}</Tx>
      {/* eight bits: one of them sticks */}
      {S.on('stk') && !spread ? <g opacity={ez(S, 'stk', 12)}>{bits.map((b, i) => { const st = i === W.bit, x = 1380 + i * 56 + (i > 3 ? 18 : 0); return <g key={i}><rect x={x} y={680} width={50} height={64} rx={8} fill={b === '1' ? M.gold : C.panel} stroke={st && S.on('stk', 20) ? C.red : C.line} strokeWidth={st && S.on('stk', 20) ? 7 : 3} /><Tx x={x + 25} y={724} s={34} mono c={b === '1' ? M.ink : C.dim}>{b}</Tx></g>; })}
        <Tx x={1104} y={730} a="start" s={44} mono c={S.on('w') ? C.red : C.gold}>{S.on('w') ? '0x57 = W' : '0x55 = U'}</Tx></g> : null}
    </Svg>
    <Lab x={1370} y={258} w={470} s={31} wt={700} o={ez(S, 'wo', 14)}>{`about ${n0(W.life)} erase-and-writes`}</Lab>
    <Lab x={1370} y={356} w={460} s={31} wt={700} o={ez(S, 'tm', 14) * (spread ? 0.4 : 1)}>once a second, in one place:<br /><span style={{color: C.red, fontSize: 40, fontWeight: 800}}>{`${W.h} h ${W.m} min`}</span></Lab>
    <Lab x={1104} y={626} s={29} c={C.text} o={ez(S, 'stk', 12) * (spread ? 0 : 1)}>{S.on('w') ? 'you read back' : 'you write'}</Lab>
    <Term x={1104} y={640} at="wl" word="wear levelling" def="spread the writes over every sector" s={29} />
    <Lab x={1104} y={748} s={29} c={C.teal} o={ez(S, 'wl', 12, 30)}>{`for example, over ${W.sectors} sectors: about ${W.each} each`}</Lab>
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0407 Waiting for the eraser
export const S0407: React.FC = () => {
  const S = useS();
  const E = V.erase;
  const t0 = S.at('ms'), t1 = S.at('f5', 14), p = clamp01((S.f - t0) / (t1 - t0));
  const n = Math.round(E.samples * p);
  const shown = 91, caught = Math.round(shown * p);
  const slot = (i: number): P2 => { const row = Math.floor(i / 13), k = i % 13; return [836 + k * 33 + (row % 2) * 16 + (rnd('o' + i) - 0.5) * 8, 894 - row * 37 + (rnd('oo' + i) - 0.5) * 6]; };
  const flying = p > 0 && p < 1 ? [0, 1, 2, 3].map(i => ((S.f - t0) / 22 + i * 0.25) % 1) : [];
  const drop = (u: number): P2 => [lerp(690, 1030, u), 470 + 420 * u * u - 110 * Math.sin(u * Math.PI)];
  const tick = S.on('ro', 40), count = tick ? 0 : E.rollover;
  const bubbles = p > 0 && p < 1;
  return <>
    <H>Waiting for the eraser</H>
    <Svg>
      {/* the vat, busy bleaching */}
      <path d="M 130 620 H 560 L 530 930 H 160 Z" fill={M.ironLo} stroke={M.ironDk} strokeWidth={8} /><path d="M 140 648 H 552 L 546 700 H 146 Z" fill={mix('#5f3c3a', '#e9e5da', p)} /><path d="M 128 620 H 562" stroke={M.ironHi} strokeWidth={10} />
      {bubbles ? Array.from({length: 12}, (_, i) => { const u = ((S.f * 0.03 + rnd('bb' + i)) % 1); return <circle key={i} cx={170 + rnd('bx' + i) * 350} cy={694 - u * 60} r={5 + 8 * rnd('br' + i)} fill="none" stroke="#f6f3ea" strokeWidth={3} opacity={1 - u} />; }) : null}
      <Tx x={345} y={828} s={32} c={C.text}>one sector</Tx><Tx x={345} y={868} s={28} c={C.dim}>{p >= 1 ? 'erased' : S.on('er') ? 'erasing' : 'full'}</Tx>
      <g opacity={ez(S, 'er', 12)}><rect x={150} y={520} width={390} height={46} rx={10} fill={C.panel} stroke={C.line} strokeWidth={4} /><rect x={154} y={524} width={382 * p} height={38} rx={8} fill={M.gold} /><Tx x={345} y={500} s={34} c={C.gold}>{`${E.ms} ms`}</Tx></g>
      {/* the spinner that never stops */}
      <g><rect x={600} y={400} width={120} height={130} rx={12} fill={M.iron} stroke={M.ironDk} strokeWidth={6} /><circle cx={660} cy={455} r={38} fill="none" stroke={M.ironHi} strokeWidth={9} /><path d="M 660 455 V 420 M 660 455 L 690 474 M 660 455 L 630 474" stroke={M.ironHi} strokeWidth={7} transform={`rotate(${S.on('rt') || p > 0 ? S.f * 14 : 0}, 660, 455)`} /><path d="M 600 530 L 590 930 M 720 530 L 735 930" stroke={M.ironLo} strokeWidth={12} /></g>
      {flying.map((u, i) => { const [x, y] = drop(u); return <Spool key={i} x={x} y={y} s={0.62} rot={u * 300} c={M.gold} />; })}
      {Array.from({length: caught}, (_, i) => { const [x, y] = slot(i); return <Spool key={i} x={x} y={y} s={0.46} c={M.gold} rot={(rnd('r' + i) - 0.5) * 60} />; })}
      {/* the basket */}
      <path d="M 790 660 H 1276 L 1240 930 H 826 Z" fill="rgba(138,97,66,0.28)" stroke={M.wood} strokeWidth={9} />
      <path d={Array.from({length: 5}, (_, r) => `M ${796 + r * 7} ${700 + r * 50} H ${1270 - r * 7}`).join('') + Array.from({length: 11}, (_, c) => `M ${832 + c * 40} 662 L ${852 + c * 36.5} 928`).join('')} stroke={rgba(M.woodHi, 0.5)} strokeWidth={5} fill="none" />
      <Plank x={110} y={930} w={1250} h={22} />
      <Tx x={1033} y={576} s={88} mono c={p >= 1 ? C.red : C.gold}>{n}</Tx>
      {/* one bobbin in ten carries a tag */}
      {S.on('md') ? Array.from({length: 9}, (_, i) => { const [x, y] = slot(i * 10 + 4); const q = ez(S, 'md', 10, i * 3); return <g key={i} opacity={q}><Tag x={x + 4} y={y - 46 - (1 - q) * 30} t="time" s={17} rot={-12 + 24 * rnd('t' + i)} /></g>; }) : null}
      {/* the count that runs out */}
      {S.on('ro', -60) ? <g opacity={ez(S, 'ro', 14, -60)} transform={`translate(1600,${650 + pulse(S, 'ro', 12, 12) * 10})`}><Tag x={0} y={0} t={`${n0(count)} ms`} mono s={30} w={440} bg={tick ? '#f3b9c1' : M.linen} /></g> : null}
    </Svg>
    <Slip x={1330} y={246} w={510} at="rt" s={26} lines={[{t: `${n0(E.rate)} samples a second`, at: 'rt', d: 4}, {t: `× ${E.ms} ms`, at: 'rt', d: 18}, {t: `= ${E.samples} samples to hold`, at: 'f5', big: true, rule: true}, {t: `metadata: +${E.meta}%`, at: 'ten', big: true}]} />
    <Term x={1330} y={450} at="md" word="metadata" def="data about your data, such as when it was taken" w={510} s={26} />
    <Lab x={1600} y={700} center s={27} c={C.red} o={ez(S, 'ro', 12, 46)}>{`after ${E.days} days, back to zero`}</Lab>
    <Lab x={1600} y={762} center s={28} c={C.teal} o={ez(S, 'rtc', 12)}>a real clock chip, in universal time</Lab>
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};

// ================================================================ S0408 The power will fail
export const S0408: React.FC = () => {
  const S = useS();
  const J = V.journal, vat = J.redo[0];
  const dark = ez(S, 'out', 5, 12) * (1 - ez(S, 'aft', 26, 20) * 0) ;
  const matchOn = ez(S, 'li', 14);
  // lights come back for the second half, once the unfinished vat has been emptied again
  const back = io(S, 'cs', 24);
  const D = dark * (1 - back);
  const bleach = S.on('out') ? 0.5 + 0.5 * io(S, 'gap', 40, 40) : 0.5 * io(S, 't0', 60, 10);
  const doneAgain = ez(S, 'gap', 14, 84);
  const mx = 690, my = 560, fl = 1 + 0.05 * Math.sin(S.f * 0.9) + 0.03 * Math.sin(S.f * 0.37);
  const board = {x: 830, y: 250};
  const lines: [string, number, boolean][] = J.log.map(([a, n]) => [a, n, true]);
  return <>
    <H>The power will fail</H>
    <Svg>
      <defs><linearGradient id="lamp408" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={M.lamp} stopOpacity={0.26} /><stop offset="1" stopColor={M.lamp} stopOpacity={0} /></linearGradient></defs>
      <rect x={100} y={236} width={1340} height={740} rx={10} fill="#33292d" />
      {Array.from({length: 46}, (_, i) => <rect key={i} x={116 + rnd('q' + i) * 1220} y={250 + Math.floor(rnd('w' + i) * 16) * 42} width={78} height={30} rx={3} fill={M.wallLine} />)}
      {[385, 720, 1180].map(x => <g key={x}><path d={`M ${x} 236 v 40`} stroke={M.ironLo} strokeWidth={6} /><path d={`M ${x - 36} 300 Q ${x} 256 ${x + 36} 300 Z`} fill={M.ironLo} /><circle cx={x} cy={304} r={15} fill={D > 0.5 ? '#2c3038' : M.lamp} />{D < 1 ? <path d={`M ${x - 60} 306 L ${x - 260} 930 H ${x + 260} L ${x + 60} 306 Z`} fill="url(#lamp408)" opacity={1 - D} /> : null}</g>)}
      <rect x={100} y={930} width={1340} height={46} fill={M.floor} />
      {/* vat 12 with its door tag */}
      <path d="M 170 560 H 600 L 566 930 H 204 Z" fill={M.ironLo} stroke={M.ironDk} strokeWidth={8} /><path d="M 182 590 H 590 L 582 660 H 190 Z" fill={mix('#5f3c3a', '#ece8dd', bleach)} /><path d="M 168 560 H 602" stroke={M.ironHi} strokeWidth={10} />
      <Tx x={385} y={860} s={64} c={C.text}>{vat}</Tx>
      <g><path d="M 385 590 V 700" stroke={M.linenLo} strokeWidth={4} /><Tag x={385} y={730} t={doneAgain > 0.5 ? `done ${vat}` : `erasing ${vat}`} s={30} rot={-3} bg={doneAgain > 0.5 ? M.tealHi : M.linen} /></g>
      {/* the list on the wall */}
      <rect x={board.x} y={board.y + 60} width={384} height={420} rx={8} fill="#232b28" stroke={M.wood} strokeWidth={12} />
      {lines.map(([a, n], i) => <Tx key={i} x={board.x + 46} y={board.y + 140 + i * 78} a="start" s={44} mono c="#e8e6dc">{`${a} ${n}`}</Tx>)}
      {S.on('gap') && doneAgain < 0.5 ? <rect x={board.x + 36} y={board.y + 326} width={288} height={66} rx={10} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="14 10" opacity={ez(S, 'gap', 12)} /> : null}
      {doneAgain > 0 ? <Tx x={board.x + 46} y={board.y + 140 + 3 * 78} a="start" s={44} mono c={M.tealHi} o={doneAgain}>{`done ${vat}`}</Tx> : null}
    </Svg>
    {/* darkness, and one match */}
    {D > 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><defs><radialGradient id="match408" gradientUnits="userSpaceOnUse" cx={mx} cy={my} r={620 * fl}><stop offset="0" stopColor="#07080c" stopOpacity={lerp(0.96, 0.0, matchOn)} /><stop offset="0.5" stopColor="#07080c" stopOpacity={lerp(0.96, 0.25, matchOn)} /><stop offset="1" stopColor="#07080c" stopOpacity={0.96} /></radialGradient></defs>
      <rect x={94} y={230} width={1352} height={752} rx={12} fill="url(#match408)" opacity={D} />
      {matchOn > 0 ? <g opacity={matchOn * D} transform={`translate(${mx},${my})`}><radialGradient id="glow408"><stop offset="0" stopColor="#ffb84d" stopOpacity={0.3} /><stop offset="1" stopColor="#ffb84d" stopOpacity={0} /></radialGradient><circle r={190 * fl} fill="url(#glow408)" /><path d="M 0 30 L -26 250" stroke={M.woodHi} strokeWidth={11} strokeLinecap="round" /><circle cx={1} cy={28} r={10} fill="#3a1c14" /><path d={`M 0 ${-46 * fl} Q 30 0 16 24 Q 0 40 -16 24 Q -28 2 0 ${-46 * fl} Z`} fill="#ffb84d" /><path d={`M 0 ${-16 * fl} Q 13 8 7 22 Q 0 30 -7 22 Q -12 8 0 ${-16 * fl} Z`} fill="#fff1c4" /></g> : null}
    </svg> : null}
    <Lines x={1480} y={250} w={370} s={28} step={94} items={[{at: 'bef', t: `write “erasing ${vat}”`}, {at: 'bef', d: 34, t: 'erase'}, {at: 'aft', t: `write “done ${vat}”`}, {at: 'gap', t: 'at start-up: any “erasing” with no “done”?', c: C.red}]} />
    <Lab x={1480} y={668} w={370} s={28} wt={800} c={C.teal} o={ez(S, 'cs', 12)}>checksum each block</Lab>
    {S.on('cs') ? <svg width={360} height={120} style={{position: 'absolute', left: 1480, top: 716, overflow: 'visible', opacity: ez(S, 'cs', 12)}}>{[0, 1, 2, 3].map(i => { const bad = i === 2, off = bad ? ez(S, 'bad', 20) : 0; return <g key={i} transform={`translate(${i * 86},${off * 26}) rotate(${off * 16}, 38, 38)`} opacity={1 - off * 0.55}><rect width={76} height={76} rx={8} fill={bad && S.on('bad') ? mix(M.linen, M.red, 0.6) : M.linen} /><path d="M 12 18 h 52 M 12 32 h 40 M 12 46 h 48" stroke={M.inkDim} strokeWidth={5} /><rect x={10} y={56} width={56} height={12} rx={4} fill={bad ? M.red : M.teal} /></g>; })}</svg> : null}
    {S.on('sm') ? <div style={{position: 'absolute', left: 860, top: 762, width: 560, display: 'flex', gap: 22, opacity: ez(S, 'sm', 12)}}><div style={{flex: 1, background: rgba(C.bg, 0.92), borderRadius: 10, padding: '12px 16px', fontFamily: FONT, fontSize: 26, fontWeight: 700, lineHeight: 1.3}}>small blocks:<br /><span style={{color: C.teal}}>lose less</span></div><div style={{flex: 1, background: rgba(C.bg, 0.92), borderRadius: 10, padding: '12px 16px', fontFamily: FONT, fontSize: 26, fontWeight: 700, lineHeight: 1.3}}>big blocks:<br /><span style={{color: C.gold}}>less time</span></div></div> : null}
    <MillPlan lit="flash" />
    <Illus x={1640} y={170} />
  </>;
};
void Bobbin; void lin; void shade;
