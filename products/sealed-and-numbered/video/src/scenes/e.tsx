// New charts for the fleet (S0601 to S0606).
import React, {useMemo} from 'react';
import * as d3 from 'd3';
import {C, FONT, MONO, HAND, H, Svg, rgba, rnd, useS, In} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {Defs, Sky, Water, Ship, Raider, Bell, PaperLabel, worldT, lerp, clamp01, smooth, since} from '../world';
import {Pane, Order, KnotCord, WaxSeal, Cutaway, HarbourChart, Panel, PANEL_X} from '../motifs';

/** The rewind mark shown while a scene runs backwards. */
const RewindMark: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => o > 0 ? <g opacity={o} transform={`translate(${x},${y})`}>
  <path d="M 0 0 l -40 30 l 40 30 Z M 50 0 l -40 30 l 40 30 Z" fill={C.text} />
</g> : null;

/** The green impression card (the public key): laid over a seal, its ridges fit (or not). Origin at the seal's centre. */
export const ImpressionCard: React.FC<{x: number; y: number; s?: number; p: number; fit?: boolean | null; copy?: boolean}> = ({x, y, s = 1, p, fit = null, copy}) => {
  if (p <= 0) return null;
  const dy = -140 * (1 - smooth(p));
  return <g transform={`translate(${x},${y + dy * s}) scale(${s})`} opacity={clamp01(p * 2)}>
    {fit !== null && p >= 1 ? <circle r={70} fill={rgba(fit ? C.green : C.red, 0.28)} /> : null}
    <rect x={-56} y={-56} width={112} height={112} rx={12} fill={rgba(copy ? '#2f6b4a' : C.green, 0.55)} stroke={copy ? '#141414' : '#1f6b3c'} strokeWidth={copy ? 5 : 3} />
    <g stroke="#e8fff0" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.95}>
      <path d="M 0 -16 L 0 15 M -11 -7 L 11 -7 M -14 4 Q -11 16 0 15 Q 11 16 14 4" /><circle cx={0} cy={-19} r={3.6} />
    </g>
    {fit !== null && p >= 1 ? (fit
      ? <path d="M 30 -46 l 10 11 l 20 -22" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
      : <path d="M 32 -54 l 24 24 m 0 -24 l -24 24" stroke="#fff" strokeWidth={6} strokeLinecap="round" />) : null}
  </g>;
};

// ================================================================ S0601 You can't replace the deck you're standing on
export const S0601: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const CX = 1100, CY = 720, CS = 0.78;
  const rw = S.ease('split', 22, -26);                  // the rewind
  const lower = S.ease('copy', 30, 10) * (1 - rw);      // the new plank comes down over the deck
  const lift = S.ease('overwrite', 24, 6) * (1 - rw);   // the old plank lifts
  const pour = clamp01(since(S, 'overwrite', 20) / 60) * (1 - rw);
  const v15: Panel[] = Array.from({length: 6}, () => ({v: 'v1.5'}));
  return <>
    <Svg>
      <Defs />
      <Sky h={CY} />
      <Water h={CY} t={t} />
      <Cutaway x={CX} y={CY} s={CS} t={t} panels={v15} boot={S.ease('boot', 20)} labels={S.on('boot')}
        chest={S.on('spare') ? 1 : 0} chestDrop={S.ease('spare', 34)} chestCharts={S.ease('only', 24, -10)} gap={pour} gapX={-430} gapW={80}>
        {/* the old plank, lifted out of the deck */}
        {lift > 0 ? <g transform={`translate(0,${-100 * lift})`}><rect x={-470} y={-182} width={80} height={14} rx={2} fill="#7a5a3a" stroke="#0b1118" strokeWidth={2} /></g> : null}
        {/* the new plank, lowered on a line */}
        {lower > 0 ? <g transform={`translate(0,${lerp(-380, 0, lower)})`} opacity={clamp01(lower * 3)}>
          <line x1={-430} y1={-600} x2={-430} y2={-250} stroke="#8a97a3" strokeWidth={3} />
          <rect x={-476} y={-250} width={92} height={16} rx={2} fill="#c7a46a" stroke="#0b1118" strokeWidth={2} />
          <text x={-430} y={-262} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.lamp}>new code</text>
        </g> : null}
      </Cutaway>
      <RewindMark x={1700} y={300} o={rw > 0 && rw < 1 ? Math.sin(Math.PI * rw) : 0} />
    </Svg>
    <Pane at="copy" x={100} y={250} s={30}><b style={{color: C.lamp}}>1</b> new code → device</Pane>
    <Pane at="split" x={100} y={316} s={30}><b style={{color: C.lamp}}>2</b> split: bootloader + application</Pane>
    <Pane at="spare" x={100} y={382} s={30}><b style={{color: C.lamp}}>3</b> add spare flash to stage the new code</Pane>
    <H at="t0">You can't replace the deck you're standing on</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0602 The bootloader's rounds
const FN = {d1: [330, 390], d2: [330, 575], copy: [330, 745], restart: [330, 880], run: [790, 575]} as Record<string, [number, number]>;
const Diamond: React.FC<{x: number; y: number; w: number; h: number; t: string; o: number; hi?: number}> = ({x, y, w, h, t, o, hi = 0}) => o > 0 ? <g opacity={o}>
  <path d={`M ${x - w / 2} ${y} L ${x} ${y - h / 2} L ${x + w / 2} ${y} L ${x} ${y + h / 2} Z`} fill="#15263a" />
  <path d={`M ${x - w / 2} ${y} L ${x} ${y - h / 2} L ${x + w / 2} ${y} L ${x} ${y + h / 2} Z`} fill={hi ? rgba(C.lamp, 0.25 * hi) : 'none'} stroke={hi ? C.lamp : C.dim} strokeWidth={3} />
  <text x={x} y={y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>{t}</text>
</g> : null;
const Box: React.FC<{x: number; y: number; w: number; t: string; o: number; hi?: number}> = ({x, y, w, t, o, hi = 0}) => o > 0 ? <g opacity={o}>
  <rect x={x - w / 2} y={y - 34} width={w} height={68} rx={10} fill="#15263a" />
  <rect x={x - w / 2} y={y - 34} width={w} height={68} rx={10} fill={hi ? rgba(C.lamp, 0.25 * hi) : 'none'} stroke={hi ? C.lamp : C.dim} strokeWidth={3} />
  <text x={x} y={y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>{t}</text>
</g> : null;
const Edge: React.FC<{d: string; o: number; label?: string; lx?: number; ly?: number}> = ({d, o, label, lx = 0, ly = 0}) => o > 0 ? <g opacity={o}>
  <path d={d} fill="none" stroke={C.dim} strokeWidth={3} markerEnd="url(#fArrow)" />
  {label ? <text x={lx} y={ly} fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.dim}>{label}</text> : null}
</g> : null;
export const S0602: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const B = V.boots;
  const o = (k: string, d = 0) => S.lin(k, 12, d);
  // boot 1: yes, yes, copy, restart; boot 2: yes, not newer, run
  const b1 = clamp01((S.f - S.at('restart', 14)) / 40), b2 = clamp01((S.f - S.at('match', 16)) / 34);
  const path1 = `M ${FN.d1[0]} ${FN.d1[1]} L ${FN.d2[0]} ${FN.d2[1]} L ${FN.copy[0]} ${FN.copy[1]} L ${FN.restart[0]} ${FN.restart[1]}`;
  const path2 = `M ${FN.d1[0]} ${FN.d1[1]} L ${FN.d2[0]} ${FN.d2[1]} L ${FN.run[0]} ${FN.run[1]}`;
  const inBoot2 = S.on('match', 4);
  const hiOf = (node: string) => {
    if (!inBoot2 && b1 > 0) { const at = {d1: 0, d2: 0.33, copy: 0.62, restart: 0.95}[node]; return at !== undefined && b1 >= at ? 1 : 0; }
    if (inBoot2 && b2 > 0) { const at = {d1: 0, d2: 0.42, run: 0.97}[node]; return at !== undefined && b2 >= at ? 1 : 0; }
    return 0;
  };
  // v1.7 rises from the chest into the chart room while boot 1 copies
  const cp = (i: number) => clamp01((S.f - S.at('restart', 34) - i * 4) / 12);
  const panels: Panel[] = Array.from({length: 6}, (_, i) => cp(i) > 0 ? {v: 'v1.7', dy: 380 * (1 - smooth(cp(i)))} : {v: 'v1.5'});
  const ring1 = clamp01(since(S, 'restart', 6) / 24);
  const ring2 = S.on('match') ? (since(S, 'match') < 18 ? since(S, 'match') / 18 : clamp01((since(S, 'match') - 18) / 18)) : 0;
  const sail = smooth(clamp01((S.f - S.at('match', 52)) / 50)) * 90;
  return <>
    <Svg>
      <Defs />
      <defs><marker id="fArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill={C.dim} /></marker></defs>
      <Water h={800} t={t} />
      {/* the flowchart, drawn plain; the gold path runs under the nodes */}
      <Edge d={`M 330 455 L 330 522`} o={o('q2')} label="yes" lx={344} ly={496} />
      <Edge d={`M 540 390 L 790 390 L 790 538`} o={o('no')} label="no" lx={640} ly={376} />
      <Edge d={`M 455 575 L 686 575`} o={o('no')} label="no" lx={540} ly={561} />
      <Edge d={`M 330 630 L 330 709`} o={o('copy')} label="yes" lx={344} ly={676} />
      <Edge d={`M 330 779 L 330 844`} o={o('restart')} />
      <Edge d={`M 200 880 L 110 880 L 110 390 L 118 390`} o={o('restart')} />
      {/* the gold path of each boot */}
      {b1 > 0 && !inBoot2 ? <path d={path1} fill="none" stroke={C.lamp} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${b1} 1`} opacity={0.85} /> : null}
      {b2 > 0 ? <path d={path2} fill="none" stroke={C.lamp} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${b2} 1`} opacity={0.85} /> : null}
      {b2 > 0.45 ? <PaperLabel x={570} y={620} t="not newer" size={22} color={C.ink} bg={C.lamp} /> : null}
      <Diamond x={FN.d1[0]} y={FN.d1[1]} w={420} h={130} t="code in spare flash?" o={o('q1')} hi={hiOf('d1')} />
      <Diamond x={FN.d2[0]} y={FN.d2[1]} w={250} h={110} t="newer?" o={o('q2')} hi={hiOf('d2')} />
      <Box x={FN.run[0]} y={FN.run[1]} w={200} t="run" o={o('no')} hi={hiOf('run')} />
      <Box x={FN.copy[0]} y={FN.copy[1]} w={260} t="copy it in" o={o('copy')} hi={hiOf('copy')} />
      <Box x={FN.restart[0]} y={FN.restart[1]} w={260} t="restart" o={o('restart')} hi={hiOf('restart')} />
      {/* the ship, its bell */}
      <Cutaway x={1480} y={800} s={0.58} t={t} panels={panels} boot={1} chest={1} chestDrop={1} chestCharts={cp(5) >= 1 ? 0 : 1} chestLabel={`spare flash: ${B.waiting}`} sail={sail} />
      <Bell x={1170} y={300} s={1.2} ring={S.on('restart', 6) && !S.on('match') ? ring1 : ring2} />
      {S.on('restart', 6) ? <PaperLabel x={1170} y={450} t={inBoot2 ? 'boot 2' : 'boot 1'} size={28} bg={C.lamp} /> : null}
    </Svg>
    <Pane at="two" x={100} y={950} s={28}><span style={{fontFamily: MONO}}>{B.running}</span> running, <span style={{fontFamily: MONO}}>{B.waiting}</span> waiting: boot 1 copies, boot 2 runs</Pane>
    <H at="t0">The bootloader's rounds</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0603 Signed and sealed
/** The harbour's red signet (the private key); origin at the face of its seal. */
const Signet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-10} y={-120} width={20} height={80} rx={6} fill="#5b2a22" stroke="#0b1118" strokeWidth={2} />
    <circle cx={0} cy={-128} r={18} fill="#7a3328" stroke="#0b1118" strokeWidth={2} />
    <path d="M -30 -40 L 30 -40 L 26 0 L -26 0 Z" fill={C.red} stroke="#0b1118" strokeWidth={3} />
  </g>
);
export const S0603: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const Hh = V.hash;
  // the order on the office desk, then across the water to the ship
  const OX0 = 470, OY0 = 640, OX1 = 1470, OY1 = 560;
  const go = smooth(clamp01((S.f - S.at('image', 50)) / Math.max(30, S.at('again', -8) - S.at('image', 50))));
  const ox = lerp(OX0, OX1, go), oy = lerp(OY0, OY1, go) - Math.sin(Math.PI * go) * 120;
  const os = 1;
  // the signet: out of the safe, pressed, and back
  const out = S.ease('sign', 18), back = S.ease('never', 18);
  const press = S.on('sign', 18) && !S.on('never') ? Math.sin(clamp01((S.f - S.at('sign', 18)) / 14) * Math.PI) : 0;
  const sx = lerp(645, OX0, out * (1 - back)), sy = lerp(515, OY0 + 12 + press * 22, out * (1 - back));
  const door = S.ease('never', 14, 18);
  const cardP = S.ease('check', 18), cpyP = S.ease('cant', 16, 10);
  return <>
    <Svg>
      <Defs />
      <Sky h={640} x0={720} />
      <Water h={640} x0={720} y1={880} t={t} />
      <Ship x={1560} y={850} s={1.05} t={t} />
      {S.on('cant') ? <Raider x={lerp(2100, 1810, S.ease('cant', 24))} y={858} s={0.7} /> : null}
      {/* the harbour office, inside */}
      <rect x={90} y={300} width={630} height={580} fill="#22313f" stroke="#0b1118" strokeWidth={4} />
      <rect x={130} y={700} width={560} height={20} fill="#5b4126" />
      <rect x={150} y={720} width={18} height={150} fill="#4a3520" /><rect x={652} y={720} width={18} height={150} fill="#4a3520" />
      {/* the chart roll, and its knot cord */}
      <g transform="translate(140,610)">
        <rect x={0} y={0} width={150} height={70} rx={35} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} />
        <text x={70} y={46} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={26} fill={C.blueInk}>image</text>
      </g>
      {S.on('hash') ? <KnotCord x={150} y={560} hex={Hh.a} show={8} s={0.44} gap={88} labels={false} o={S.lin('hash', 14)} /> : null}
      {/* the safe; the signet; the safe door over it */}
      <g transform="translate(590,380)">
        <rect x={0} y={0} width={110} height={150} rx={6} fill="#4a5866" stroke="#0b1118" strokeWidth={3} />
        <rect x={10} y={10} width={90} height={130} rx={4} fill="#1a2430" />
      </g>
      <Signet x={sx} y={sy} s={0.9} />
      <g transform={`translate(600,390) scale(${lerp(0.12, 1, door)},1)`}><rect x={0} y={0} width={90} height={130} rx={4} fill="#5f6f7e" stroke="#0b1118" strokeWidth={2} /><circle cx={60} cy={65} r={14} fill="none" stroke="#2a333d" strokeWidth={4} /></g>
      {S.on('sign') && !S.on('never', 18) ? <PaperLabel x={sx + 110} y={sy - 90} t="private key" size={24} color="#fff" bg={C.red} /> : null}
      {/* the order (the bundle) */}
      <Order x={ox} y={oy} w={300} h={190} s={os} seal={S.on('sign', 25) ? 1 : 0} lines={[]} flap={false}>
        {S.on('header') ? <g opacity={S.lin('header', 12)}>
          <rect x={-150} y={-95} width={300} height={44} fill={rgba(C.brass, 0.35)} />
          <text x={-136} y={-64} fontFamily={FONT} fontWeight={700} fontSize={22} fill={C.ink}>version · hash · signature</text>
        </g> : null}
        {S.on('image') ? <g opacity={S.lin('image', 12)}>
          {Array.from({length: 10}, (_, k) => <rect key={k} x={-132 + (k % 5) * 52} y={-36 + Math.floor(k / 5) * 34} width={44} height={26} rx={3} fill={k % 3 ? '#2b2f3a' : '#3f4656'} />)}
        </g> : null}
      </Order>
      {/* on the ship: the hash worked out again, the impression card laid over the seal */}
      {S.on('again') ? <KnotCord x={1330} y={430} hex={Hh.a} show={8} s={0.44} gap={88} labels={false} o={S.lin('again', 14)} /> : null}
      <ImpressionCard x={ox} y={oy + (95 - 42) * os} s={0.62} p={cardP} fit={S.on('check', 30) ? true : null} />
      {cardP > 0.5 ? <PaperLabel x={ox + 150} y={oy + 130} t="public key" size={24} color="#fff" bg="#1f6b3c" /> : null}
      {/* the raider's copy of the card can't make a seal: a smudge */}
      {S.on('cant', 10) ? <g>
        {S.on('cant', 20) ? <WaxSeal x={1700} y={480} r={30} p={1} state="smudge" /> : <circle cx={1700} cy={480} r={26} fill="#9a4a4f" stroke="#5a0f16" strokeWidth={2} />}
        <g transform={`translate(0,${-120 * S.ease('cant', 16, 28)})`} opacity={1 - S.lin('cant', 12, 34)}><ImpressionCard x={1700} y={480} s={0.6} p={Math.min(1, cpyP * 2)} copy /></g>
        {cpyP >= 1 ? <PaperLabel x={1700} y={410} t="a copy can't seal" size={24} color="#fff" bg={C.red} /> : null}
      </g> : null}
    </Svg>
    <Pane at="hash" x={100} y={900} s={26}>
      <span>image → hash</span>{S.on('sign') ? <span> → sign with the <b style={{color: C.red}}>private key</b></span> : null}
      {S.on('header') ? <span> → bundle: header (version, hash, signature)</span> : null}{S.on('image') ? <span> + image, usually encrypted</span> : null}
    </Pane>
    <Pane at="image" d={50} x={100} y={960} s={26}>
      <span>→ over the air →</span>{S.on('again') ? <span> device: hash it again</span> : null}{S.on('check') ? <span>, check the signature with the <b style={{color: C.green}}>public key</b></span> : null}
    </Pane>
    <Pane at="only" x={100} y={250} s={28}>only your code runs on your hardware</Pane>
    <Pane at="nobody" x={760} y={250} s={28}>nobody reads your code</Pane>
    <H at="t0">Signed and sealed</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0604 Check before you copy
export const S0604: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  const CX = 1250, CY = 760, CS = 0.7;
  // the forged chest: checked, tipped over the side; then a good chest, unrolled panel by panel
  const second = S.on('old', 50);
  const tip = second ? 0 : S.ease('erase', 30);
  const chestOn = second ? 1 : 1 - clamp01((S.f - S.at('erase', 30)) / 12);
  const drop = second ? S.ease('old', 30, 50) : 1;
  const cardP = second ? S.ease('decrypt', 18) : S.ease('checks', 18, 8) * (1 - S.lin('erase', 8));
  const fit = second ? (S.on('decrypt', 22) ? true : null) : (S.on('checks', 30) ? false : null);
  const lay = (i: number) => clamp01((S.f - S.at('decrypt', 34) - i * 18) / 16);
  const panels: Panel[] = Array.from({length: V.secure.panels}, (_, i) => lay(i) > 0 ? {v: 'v1.7', dy: 380 * (1 - smooth(lay(i))), cipher: 1 - clamp01((lay(i) - 0.6) / 0.4)} : {v: 'v1.5'});
  const ring = S.on('old') ? clamp01(since(S, 'old') / 24) : 0;
  const sail = smooth(clamp01((S.f - S.at('old', 10)) / 40)) * 40 * (1 - S.lin('old', 20, 50));
  const steps: [string, string | number, number, React.ReactNode][] = [
    ['t0', 'adds', 0, <>code in spare flash?</>],
    ['adds', 0, 10, <>same version: run</>],
    ['checks', 0, 0, <>hash and signature good? <span style={{color: C.red}}>if not: erase it, restart</span></>],
    ['decrypt', 0, 0, <>newer: decrypt and program, piece by piece</>],
    ['decrypt', 0, 150, <>restart</>],
  ];
  return <>
    <Svg>
      <Defs />
      <Sky h={CY} x0={0} />
      <Water h={CY} t={t} />
      <Cutaway x={CX} y={CY} s={CS} t={t} panels={panels} boot={1} chest={chestOn} chestDrop={drop} chestTip={tip}
        chestSeal={second ? 'ok' : 'smudge'} chestCharts={second ? 1 - clamp01((S.f - S.at('decrypt', 34)) / (V.secure.panels * 18)) : 1} chestLabel="spare flash" shutter={S.ease('crp', 30)} sail={sail}>
        <ImpressionCard x={0} y={10 - 300 * (1 - drop)} p={cardP} fit={fit} s={0.62} />
      </Cutaway>
      <Bell x={1760} y={250} s={1} ring={ring} />
      {S.on('crp', 30) ? <PaperLabel x={CX - 100 * CS} y={CY - 300 * CS} t="read protection" size={26} color="#fff" bg="#3b434c" /> : null}
    </Svg>
    {steps.map(([cue, , d, txt], i) => <Pane key={i} at={cue} d={i === 0 ? 6 : d} x={100} y={250 + i * 64} s={28}><b style={{color: C.lamp}}>{i + 1}</b> {txt}</Pane>)}
    <Pane at="crp" x={100} y={940} s={28} border={C.brass}>code-read protection: the debugger can't read the chip</Pane>
    <H at="t0">Check before you copy</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0605 One key per ship
const KEY = 'M 0 0 m -34 0 a 34 34 0 1 0 68 0 a 34 34 0 1 0 -68 0 M -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0 M 34 -8 L 190 -8 L 190 26 L 172 26 L 172 8 L 150 8 L 150 30 L 130 30 L 130 8 L 34 8 Z';
const Key: React.FC<{x: number; y: number; s?: number; a?: number; fill?: string; edge?: string; o?: number}> = ({x, y, s = 1, a = 90, fill = 'url(#wBrass)', edge = '#3b2c10', o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d={KEY} fill={fill} stroke={edge} strokeWidth={4 / Math.max(0.3, s)} fillRule="evenodd" />
  </g>
);
const HOOK_W = 112, HOOK_H = 112, FR = {x: 640, y: 290, w: 790, h: 590}, FOCUS: [number, number] = [1035, 585];
export const S0605: React.FC = () => {
  const S = useS();
  const t = worldT(S);
  // phase 1: one key for the whole fleet; phase 2 (from "its own key"): a board of numbered hooks
  const p2 = S.on('own');
  const copy1 = clamp01((S.f - S.at('t0', 22)) / 26);
  const copy2 = clamp01((S.f - S.at('safe', 6)) / 26);
  const z = p2 ? Math.exp(lerp(0, Math.log(0.07), smooth(clamp01((S.f - S.at('millions', -4)) / 76)))) : 1;
  const allRed = !p2 && S.on('t0', 50);
  const lamps = allRed ? ['red'] : p2 ? (S.on('safe', 34) ? ['green', 'green', 'green', 'red', 'green', 'green', 'green'] : ['green']) : ['lamp'];
  const leak: [number, number] = [FOCUS[0] + 2 * HOOK_W, FOCUS[1] - 1 * HOOK_H];
  const window = (k: number) => ({x: lerp(k === 1 ? 1035 : leak[0], 330, smooth(k === 1 ? copy1 : copy2)), y: lerp(k === 1 ? 560 : leak[1], 470, smooth(k === 1 ? copy1 : copy2))});
  return <>
    <Svg>
      <Defs />
      <defs>
        <pattern id="hooks" patternUnits="userSpaceOnUse" width={HOOK_W} height={HOOK_H} x={FOCUS[0] - HOOK_W / 2} y={FOCUS[1] - HOOK_H / 2}>
          <rect width={HOOK_W} height={HOOK_H} fill="#3a2c1e" />
          <circle cx={HOOK_W / 2} cy={12} r={5} fill="#8a97a3" />
          <circle cx={HOOK_W / 2} cy={26} r={10} fill="none" stroke="#c9a13b" strokeWidth={5} />
          <path d={`M ${HOOK_W / 2 - 4} 36 L ${HOOK_W / 2 + 4} 36 L ${HOOK_W / 2 + 4} 72 L ${HOOK_W / 2 - 4} 72 Z`} fill="#c9a13b" />
          <rect x={HOOK_W / 2 + 4} y={60} width={10} height={6} fill="#c9a13b" />
        </pattern>
      </defs>
      {/* the office wall, and its window on the sea */}
      <rect x={0} y={0} width={1920} height={1080} fill="#24303b" />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 170} y1={0} x2={i * 170} y2={1080} stroke="#1d2731" strokeWidth={4} />)}
      <g>
        <rect x={110} y={300} width={430} height={330} fill="#0e1b2a" stroke="#5b4126" strokeWidth={14} />
        <Water h={470} x0={117} x1={533} y1={623} t={t} n={8} />
        <Raider x={330} y={520} s={0.62} />
        <line x1={325} y1={300} x2={325} y2={630} stroke="#5b4126" strokeWidth={8} />
      </g>
      <defs><clipPath id="boardFrame"><rect x={FR.x} y={FR.y} width={FR.w} height={FR.h} /></clipPath></defs>
      <rect x={FR.x - 12} y={FR.y - 12} width={FR.w + 24} height={FR.h + 24} rx={6} fill="#5b4126" stroke="#0b1118" strokeWidth={3} />
      <rect x={FR.x} y={FR.y} width={FR.w} height={FR.h} fill="#2b2118" />
      {/* phase 1: one big key */}
      {!p2 ? <g>
        <circle cx={1035} cy={370} r={12} fill="#8a97a3" />
        <Key x={1035} y={404} s={1.6} />
        {copy1 > 0 && copy1 < 1 ? <Key x={window(1).x} y={window(1).y} s={lerp(1.6, 0.5, copy1)} fill="#141414" edge={C.red} /> : null}
      </g> : null}
      {/* phase 2: a board of numbered hooks, then the camera pulls back */}
      {p2 ? <g clipPath="url(#boardFrame)"><g transform={`translate(${FOCUS[0]},${FOCUS[1]}) scale(${z}) translate(${-FOCUS[0]},${-FOCUS[1]})`} opacity={S.lin('own', 14)}>
        <rect x={FOCUS[0] - 500 * HOOK_W} y={FOCUS[1] - 500 * HOOK_H} width={1000 * HOOK_W} height={1000 * HOOK_H} fill="url(#hooks)" />
        {z > 0.2 ? Array.from({length: 11 * 7}, (_, k) => {
          const c = (k % 11) - 5, r = Math.floor(k / 11) - 3, x = FOCUS[0] + c * HOOK_W, y = FOCUS[1] + r * HOOK_H;
          const num = 1000 * (r + 500) + (c + 500) + 1;
          return <text key={k} x={x} y={y + 46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={C.paper} opacity={clamp01((z - 0.2) / 0.3)}>{num}</text>;
        }) : null}
        {/* the copied key leaves an empty hook, marked red */}
        {S.on('safe', 6) ? <rect x={leak[0] - HOOK_W / 2} y={leak[1] - HOOK_H / 2} width={HOOK_W} height={HOOK_H} fill="#3a2c1e" stroke={C.red} strokeWidth={4 / Math.max(z, 0.02)} /> : null}
      </g></g> : null}
      {p2 && S.on('safe', 6) ? <circle cx={FOCUS[0] + (leak[0] - FOCUS[0]) * z} cy={FOCUS[1] + (leak[1] - FOCUS[1]) * z} r={Math.max(9, 60 * z)} fill="none" stroke={C.red} strokeWidth={5} /> : null}
      {p2 && copy2 > 0 && copy2 < 1 ? <Key x={window(2).x} y={window(2).y} s={0.42} fill="#141414" edge={C.red} /> : null}
      <HarbourChart hi="fleet" lamps={lamps as any} />
    </Svg>
    <Pane at="t0" d={8} x={100} y={250} s={28} out="own">one key for all: one leak opens every ship</Pane>
    <Pane at="own" x={100} y={250} s={28}>one key each: one leak opens one</Pane>
    <Pane at="keep" x={100} y={680} s={28} w={440} nowrap={false}>a serial number and its key, kept for the product's life</Pane>
    {S.on('millions', 60) ? <Illus x={1460} y={690} t="a million, for example" /> : null}
    <H at="t0">One key per ship</H>
    <Illus x={1600} y={40} at="t0" />
  </>;
};

// ================================================================ S0606 Several cargoes
type StowNode = {name: string; label?: string; value?: number; children?: StowNode[]; key?: string};
const stowTree = (side: 'program' | 'spare'): StowNode => ({
  name: side === 'program' ? 'program flash' : 'spare flash',
  children: (V.stow[side] as [string, string, boolean][]).map(([nm, ver, hdr]) => ({
    name: ver ? `${nm} ${ver}` : nm, key: nm,
    children: hdr ? [{name: 'header', value: 0.42}, {name: 'body', value: 0.58}] : [{name: 'body', value: 1}],
  })),
});
const ICW = 260, BAND = 112, GAPB = 12;
export const S0606: React.FC = () => {
  const S = useS();
  // D3 partition icicles: one image is ICW wide in both plans; three bands, top to bottom
  const plans = useMemo(() => (['program', 'spare'] as const).map(side => {
    const root = d3.hierarchy<StowNode>(stowTree(side)).sum(d => d.value ?? 0);
    const nImg = root.children!.length;
    d3.partition<StowNode>().size([nImg * ICW, 3 * (BAND + GAPB)]).padding(0)(root);
    return {side, root: root as d3.HierarchyRectangularNode<StowNode>, w: nImg * ICW};
  }), []);
  const X0 = {program: 110, spare: 1040}, Y0 = 410;
  const band = (k: number, side: string) => k === 0 ? S.ease('t0', 18, 10) : k === 1 ? S.ease(side === 'program' ? 'prog' : 'spare', 18) : S.ease('hdr', 18);
  // the next boot: header pairs compared, then only the runtime moves across
  const cmp = S.ease('boot', 16);
  // the scene ends about 2 s after "loads": lift, carry, drop and push out inside 44 frames
  const lift = S.ease('loads', 12), across = S.ease('loads', 18, 8), drop = S.ease('loads', 10, 26);
  const pushOut = S.ease('loads', 16, 24);
  const moving = 'runtime';
  const blockOf = (side: string, n: d3.HierarchyRectangularNode<StowNode>) => {
    // the image a node belongs to (depth 1 ancestor)
    const img = n.depth === 1 ? n : n.depth === 2 ? n.parent! : null;
    return img ? (img.data.key ?? null) : null;
  };
  const offs = (side: string, key: string | null): [number, number, number] => {
    if (key !== moving) return [0, 0, 1];
    if (side === 'spare') {
      const dx = X0.program - X0.spare;
      return [dx * across, -150 * lift + 150 * drop, 1];
    }
    return [0, 260 * pushOut, 1 - pushOut];
  };
  return <>
    <Svg>
      <Defs />
      {plans.map(({side, root, w}) => {
        const x0 = X0[side], ttl = side === 'program' ? 'stowage plan: program flash' : 'stowage plan: spare flash';
        return <g key={side}>
          <rect x={x0 - 26} y={Y0 - 80} width={w + 52} height={3 * (BAND + GAPB) + 110} rx={10} fill="url(#wPaper)" stroke="#8d8574" strokeWidth={2} filter="url(#wShadow)" />
          <text x={x0} y={Y0 - 32} fontFamily={FONT} fontWeight={800} fontSize={26} fill="#6b5c3e" letterSpacing={1}>{ttl}</text>
          {root.descendants().map((n, i) => {
            const k = n.depth, o = band(k, side);
            if (o <= 0) return null;
            if (side === 'spare' && n.data.key === moving && k >= 1 && S.on('loads')) return null; // drawn on top, below
            const [dx, dy, oo] = offs(side, blockOf(side, n));
            const isHdr = n.data.name === 'header';
            const cmpCol = side && isHdr && cmp > 0 ? (n.parent!.data.key === 'OS' ? C.green : C.red) : null;
            const fill = k === 0 ? '#2f4f6a' : k === 1 ? (n.data.key === 'runtime' ? (side === 'spare' ? '#2f6f9a' : '#8a6a3a') : n.data.key === 'OS' ? '#5f6f7e' : '#5a4a6a') : isHdr ? '#c9a13b' : '#d9cfb6';
            return <g key={i} transform={`translate(${dx},${dy})`} opacity={o * oo}>
              <rect x={x0 + n.x0 + 2} y={Y0 + n.y0 + 2} width={n.x1 - n.x0 - 4} height={BAND - 4} rx={6} fill={fill} stroke={cmpCol || '#0b1118'} strokeWidth={cmpCol ? 6 * cmp : 2} />
              <text x={x0 + (n.x0 + n.x1) / 2} y={Y0 + n.y0 + BAND / 2 + 9} textAnchor="middle" fontFamily={k === 1 ? MONO : FONT} fontWeight={700} fontSize={k === 0 ? 28 : k === 1 ? 26 : 22} fill={k === 2 && !isHdr ? C.ink : k === 2 ? '#2a2015' : C.paper}>{n.data.name}</text>
            </g>;
          })}
        </g>;
      })}
      {/* the runtime v1.7 block, lifted out and dropped into the program plan */}
      {S.on('loads') ? (() => {
        const {root} = plans[1];
        const nodes = root.descendants().filter(n => n.data.key === moving || (n.depth === 2 && n.parent!.data.key === moving));
        const [dx, dy] = offs('spare', moving);
        return <g transform={`translate(${dx},${dy})`}>{nodes.map((n, i) => {
          const k = n.depth, isHdr = n.data.name === 'header';
          return <g key={i}>
            <rect x={X0.spare + n.x0 + 2} y={Y0 + n.y0 + 2} width={n.x1 - n.x0 - 4} height={BAND - 4} rx={6} fill={k === 1 ? '#2f6f9a' : isHdr ? '#c9a13b' : '#d9cfb6'} stroke="#0b1118" strokeWidth={2} filter="url(#wShadow)" />
            <text x={X0.spare + (n.x0 + n.x1) / 2} y={Y0 + n.y0 + BAND / 2 + 9} textAnchor="middle" fontFamily={k === 1 ? MONO : FONT} fontWeight={700} fontSize={k === 1 ? 26 : 22} fill={k === 2 ? '#2a2015' : C.paper}>{n.data.name}</text>
          </g>;
        })}</g>;
      })() : null}
      {/* the comparison marks between the plans */}
      {cmp > 0 ? <g opacity={cmp * (1 - S.lin('loads', 10, 30))}>
        <PaperLabel x={960} y={Y0 + 3 * (BAND + GAPB) + 84} t="OS headers: equal" size={26} color="#fff" bg={C.green} />
        <PaperLabel x={960} y={Y0 + 3 * (BAND + GAPB) + 134} t="runtime headers: differ" size={26} color="#fff" bg={C.red} />
      </g> : null}
    </Svg>
    <Pane at="hdr" x={100} y={250} s={28}>each image with a header: version, hash, signature</Pane>
    <Illus x={1600} y={40} at="t0" t="not to scale" />
    <H at="t0">Several cargoes</H>
  </>;
};
