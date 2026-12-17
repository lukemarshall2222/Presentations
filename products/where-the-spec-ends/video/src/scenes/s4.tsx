// Scenes for section 4: The Capability Representation
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, Chip, rnd} from '../kit';
import {Illus} from '../fx';
import {Defs, Cap, Lbl, Sheet, Legend, STag, CheckRing, hatch, stip, txt, lerp, clamp01, mix, smooth, FC} from '../motifs';
import type {LRow} from '../motifs';

const ico = (d: React.ReactNode, c: string) => <svg width={40} height={34} viewBox="0 0 40 34" style={{display: 'inline-block'}}><g fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">{d}</g></svg>;
const FLAG = (c: string) => ico(<><line x1={8} y1={4} x2={8} y2={32} /><path d="M8,5 L32,10 L8,17" fill={rgba(c, 0.4)} /></>, c);
const ARROW = (c: string) => ico(<><line x1={4} y1={17} x2={32} y2={17} /><path d="M24,9 L33,17 L24,25" /></>, c);
const GEAR = (c: string) => ico(<><circle cx={20} cy={17} r={7} /><path d="M20,3 v5 M20,26 v5 M6,17 h5 M29,17 h5 M10,7 l3,3 M27,24 l3,3 M10,27 l3,-3 M27,10 l3,-3" /></>, c);
const TERRAIN = (c: string) => ico(<path d="M2,30 L13,12 L20,22 L27,8 L38,30 Z" fill={rgba(c, 0.3)} />, c);
const CAM = (c: string) => ico(<><rect x={4} y={9} width={32} height={20} rx={4} /><circle cx={20} cy={19} r={6} /><path d="M13,9 l3,-5 h8 l3,5" /></>, c);
const GRIP = (c: string) => ico(<><path d="M20,2 v8 M8,10 h24 M8,10 v18 M32,10 v18" /></>, c);
const sp = (t: React.ReactNode, k: 'hatch' | 'stip', p = 1) => <span style={{position: 'relative', display: 'inline-block', padding: '0 4px', borderRadius: 4}}><span style={{position: 'absolute', inset: 0, borderRadius: 4, opacity: p, ...(k === 'hatch' ? hatch(1) : stip(1))}} /><span style={{position: 'relative'}}>{t}</span></span>;

// ---------------------------------------------------------------- F14 · Four facets
export const F14: React.FC = () => {
  const S = useS();
  const slots = S.on('4.16s') ? S.lin('4.16s', 12) : 0;
  const rows: LRow[] = [
    {f: 'T', at: 's1', icon: FLAG(C.violet), lines: [{t: 'goals', at: '11.92s'}, {t: 'outcome when it goes right', at: '14.64s'}, {t: '… and when it fails', at: '15.84s'}, {t: 'measures', at: '16.68s'}, {t: 'when it may be used', at: '19.20s'}]},
    {f: 'A', at: 's2', icon: ARROW(C.blue), edge: S.on('25.76s') ? S.lin('25.76s', 10) : 0, lines: [{t: 'how the task gets done', at: '22.72s'}, {t: 'where the robot decides', at: '25.76s', c: C.amber, fill: 'stip', fillP: 0.6}]},
    {f: 'P', at: 's3', icon: GEAR(C.slate), lines: [{t: <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>{CAM(C.slate)}color images</span>, at: '31.92s'}, {t: <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}>{GRIP(C.slate)}gripper</span>, at: '33.52s'}]},
    {f: 'E', at: 's4', icon: TERRAIN(C.amber), lines: [{t: 'flat ground', at: '37.92s'}, {t: 'deep water', at: '38.96s'}, {t: 'simulated / real', at: '40.56s'}, {t: 'must touch', at: '42.80s'}, {t: "mustn't", at: '43.60s'}, {t: 'used up along the way', at: '44.96s'}]},
  ];
  return (
    <>
      <H color={C.gold} at={0}>Four facets</H>
      <Legend x={140} y={250} w={1640} at="2.56s" title="Capability Representation" rows={rows.map(r => ({...r, o: lerp(0.35, 1, slots)}))} s={38} gap={44} pad={30} flow />
      <Illus x={1600} y={206} at="2.56s" />
    </>
  );
};

// ---------------------------------------------------------------- F15 · Trees you stop early
export const F15: React.FC = () => {
  const S = useS();
  const tree = S.on('1.76s') ? S.lin('1.76s', 14) : 0;
  const br = S.on('5.32s') ? S.ease('5.32s', 14) : 0;
  const dimArm = S.on('7.84s') ? S.lin('7.84s', 10) : 0, dimBody = S.on('8.72s') ? S.lin('8.72s', 10) : 0;
  const grasp = S.on('9.76s') ? S.ease('9.76s', 12) : 0;
  const fan = S.on('10.96s') ? S.ease('10.96s', 18) : 0;
  const merge = S.on('18.40s') ? S.ease('18.40s', 16) : 0;
  // the stake: at grasp, then the root, then back to grasp
  const toRoot = S.on('19.84s') ? smooth(S.lin('19.84s', 16)) * (1 - (S.on('25.52s') ? smooth(S.lin('25.52s', 16)) : 0)) : 0;
  const stakeIn = S.on('13.12s') ? S.ease('13.12s', 10) : 0;
  const R = {x: 960, y: 330}, G = {x: 960, y: 630};
  const stake = {x: lerp(G.x, R.x, toRoot) + 115, y: lerp(G.y, R.y, toRoot)};
  const drive = Math.sin(Math.PI * clamp01(toRoot > 0 && toRoot < 1 ? toRoot : 0)) * 40;
  const brk = S.on('15.92s') ? S.ease('15.92s', 14) : 0;
  const any = S.on('21.52s') ? S.ease('21.52s', 14) * (1 - (S.on('25.52s') ? S.ease('25.52s', 14) : 0)) : 0;
  const bx = lerp(560, 330, any), by = lerp(745, 270, any), bw = lerp(800, 1260, any), bh = lerp(135, 610, any);
  const fillH = S.on('29.08s') ? S.lin('29.08s', 8) : 0, fillS = S.on('30.16s') ? S.lin('30.16s', 8) : 0;
  const chips = S.on('33.68s') ? S.sp('33.68s') : 0;
  const BR = [{x: 560, t: 'arm', d: dimArm}, {x: 960, t: 'gripper-centred', d: 0}, {x: 1360, t: 'whole body', d: dimBody}];
  const LV = Array.from({length: 8}, (_, i) => ({x: 640 + i * (640 / 7), t: i === 0 ? 'pinch' : i === 1 ? 'wrap' : ''}));
  return (
    <>
      <Legend x={100} y={120} w={340} s={24} gap={8} pad={16} at={0} o={1 - 0.85 * any} rows={[{f: 'T', o: 0.4}, {f: 'A', lit: tree}, {f: 'P', o: 0.4}, {f: 'E', o: 0.4}]} />
      {tree > 0 ? (
        <Svg>
          <Defs />
          <path d={`M400,${170 + 2 * 46} C600,${262} 800,${R.y - 40} ${R.x - 90},${R.y}`} fill="none" stroke={rgba(C.blue, 0.5)} strokeWidth={3} strokeDasharray="6 6" opacity={tree} />
          {br > 0 ? BR.map((b, i) => <line key={i} x1={R.x} y1={R.y + 34} x2={lerp(R.x, b.x, br)} y2={lerp(R.y + 34, 450, br)} stroke={rgba(C.blue, 1 - 0.7 * b.d)} strokeWidth={4} />) : null}
          {grasp > 0 ? <line x1={960} y1={486} x2={960} y2={lerp(486, G.y - 30, grasp)} stroke={C.blue} strokeWidth={4} /> : null}
          {fan > 0 && merge < 1 ? LV.map((l, i) => <line key={i} x1={960} y1={G.y + 30} x2={lerp(960, l.x, fan)} y2={lerp(G.y + 30, 790, fan)} stroke={rgba(C.blue, 0.7 * (1 - merge))} strokeWidth={3} />) : null}
          {fan > 0 && merge < 1 ? LV.map((l, i) => <circle key={i} cx={lerp(960, l.x, fan)} cy={800} r={14} fill={C.panel2} stroke={C.blue} strokeWidth={3} opacity={1 - merge} />) : null}
          {merge > 0 ? (
            <g opacity={merge}>
              <line x1={960} y1={G.y + 30} x2={960} y2={772} stroke={C.blue} strokeWidth={4} />
              <rect x={lerp(940, 620, merge)} y={772} width={lerp(40, 680, merge)} height={56} rx={28} fill={fillS > 0 ? 'url(#wse-stip)' : fillH > 0 ? 'url(#wse-hatch)' : rgba(C.blue, 0.18)} stroke={fillS > 0 ? C.amber : fillH > 0 ? C.violet : C.blue} strokeWidth={3.5} />
            </g>
          ) : null}
          {brk > 0 ? <rect x={bx} y={by} width={bw} height={bh} rx={28} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" opacity={brk} /> : null}
          {stakeIn > 0 ? (
            <g transform={`translate(${stake.x},${stake.y - 70 * (1 - stakeIn) - drive})`} opacity={stakeIn}>
              <polygon points="-9,-80 9,-80 9,10 0,30 -9,10" fill={C.gold} stroke={C.bg} strokeWidth={2} />
              <rect x={-14} y={-92} width={28} height={14} rx={3} fill={C.gold} />
              <path d="M9,-70 L44,-60 L9,-48" fill={rgba(C.gold, 0.7)} />
            </g>
          ) : null}
        </Svg>
      ) : null}
      {tree > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: tree}}>
          <div style={{position: 'absolute', left: R.x - 90, top: R.y - 34, width: 180, height: 68, borderRadius: 34, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text, true)}}>action</div>
          {br > 0 ? BR.map((b, i) => (
            <div key={i} style={{position: 'absolute', left: b.x - 150, top: 450, width: 300, height: 64, borderRadius: 14, opacity: br * (1 - 0.6 * b.d), background: i === 1 ? rgba(C.blue, 0.28) : C.panel2, border: `3px solid ${i === 1 ? C.blue : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text)}}>{b.t}</div>
          )) : null}
          {grasp > 0 ? <div style={{position: 'absolute', left: G.x - 90, top: G.y - 30, width: 180, height: 60, borderRadius: 14, opacity: grasp, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text, true)}}>grasp</div> : null}
          {fan > 0 && merge < 1 ? LV.map((l, i) => l.t ? <div key={i} style={{position: 'absolute', left: l.x, top: 826, transform: 'translateX(-50%)', opacity: fan * (1 - merge), ...txt(26, 600, C.dim, true)}}>{l.t}</div> : null) : null}
          {fan > 0 && merge < 1 ? <div style={{position: 'absolute', left: 1330, top: 784, opacity: fan * (1 - merge), ...txt(30, 700, C.dim)}}>…</div> : null}
        </div>
      ) : null}
      {fan > 0 && merge < 1 ? <Illus x={1380} y={830} t="for example" at="10.96s" /> : null}
      <Lbl at="15.92s" x={1380} y={772} s={32} c={C.gold} out="21.52s">some grasp</Lbl>
      <Lbl at="25.52s" d={10} x={1380} y={772} s={32} c={C.gold}>some grasp</Lbl>
      <Lbl at="21.52s" x={1610} y={280} s={36} c={C.gold} out="25.52s">anything</Lbl>
      <Lbl at="29.08s" x={960} y={782} s={28} c={C.text} anchor="c" out="30.16s"><span style={{background: rgba(C.bg, 0.85), padding: '0 10px', borderRadius: 6}}>abstraction: all must work</span></Lbl>
      <Lbl at="30.16s" x={960} y={782} s={28} c={C.text} anchor="c" out="33.68s"><span style={{background: rgba(C.bg, 0.85), padding: '0 10px', borderRadius: 6}}>uncertainty: any will do</span></Lbl>
      {chips > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 900, width: 1920, display: 'flex', justifyContent: 'center', gap: 40, opacity: Math.min(1, chips * 1.6), transform: `translateY(${(1 - chips) * 30}px)`}}>
          {[['hatch', C.violet, 'abstraction: all must work'], ['stip', C.amber, 'uncertainty: any will do']].map(([k, c, t]) => (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 22px', borderRadius: 14, border: `2.5px solid ${c}`, background: C.panel}}>
              <div style={{width: 60, height: 36, borderRadius: 6, border: `2px solid ${c}`, ...(k === 'hatch' ? hatch(1) : stip(1))}} />
              <span style={txt(32, 700, C.text)}>{t}</span>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F16 · Abstraction vs uncertainty (pause 2)
const TILES = [{t: 'concrete parking garage', k: '15.04s', pat: 'concrete'}, {t: 'carpeted office', k: '16.32s', pat: 'carpet'}, {t: 'tiled kitchen', k: '17.52s', pat: 'tiles'}];
const tileBg = (p: string): React.CSSProperties => p === 'concrete' ? {background: '#3a4058', backgroundImage: `radial-gradient(${rgba('#ffffff', 0.12)} 1.5px, transparent 2px)`, backgroundSize: '18px 22px'}
  : p === 'carpet' ? {background: '#3b3157', backgroundImage: `repeating-linear-gradient(0deg, ${rgba('#ffffff', 0.06)} 0 2px, transparent 2px 6px)`}
  : {background: '#2d3d55', backgroundImage: `linear-gradient(${rgba('#ffffff', 0.25)} 2px, transparent 2px), linear-gradient(90deg, ${rgba('#ffffff', 0.25)} 2px, transparent 2px)`, backgroundSize: '50px 50px'};
export const F16: React.FC = () => {
  const S = useS();
  const hatchP = S.on('10.24s') ? S.lin('10.24s', 10) : 0;
  const toStip = S.on('23.36s') ? S.lin('23.36s', 10) * (1 - (S.on('s3') ? S.lin('s3', 10) : 0)) : 0;
  const faceDown = S.on('23.36s') ? S.ease('23.36s', 18) * (1 - (S.on('s3') ? S.ease('s3', 18) : 0)) : 0;
  const lift = S.on('24.96s') ? S.sp('24.96s') * (1 - (S.on('s3') ? S.lin('s3', 10) : 0)) : 0;
  const strike = S.on('35.64s') ? S.ease('35.64s', 30) : 0;
  const gone = S.on('38.24s') ? S.lin('38.24s', 10) : 0;
  const s4 = S.on('s4') ? 1 : 0;
  const tileDim = s4 ? 1 - 0.7 * S.lin('s4', 12) : 1;
  const TY = 480, TW = 420, TH = 250, TX = [190, 750, 1310];
  const rug = S.on('7.12s') ? S.lin('7.12s', 10) : 0;
  const rugX = S.on('8.20s') ? S.ease('8.20s', 16) : 0;
  // the plane through every angle
  const stand = S.on('s4') ? S.ease('s4', 26) : 0;
  const sweep = S.on('49.04s') ? clamp01((S.f - S.at('49.04s')) / (S.at('53.96s') - S.at('49.04s'))) : 0;
  const ang = stand < 1 ? lerp(84, 0, stand) : lerp(0, -84, smooth(sweep));
  const ghosts = Array.from({length: 13}, (_, i) => 84 - i * 14).filter(a => S.on('49.04s') && a >= ang - 0.01 && a <= 0 + 84);
  const spread = S.on('53.96s') ? S.lin('53.96s', 14) : 0;
  const entry = (
    <span>a flat surface<span style={{opacity: 1 - gone, display: gone >= 1 ? 'none' : undefined}}>, <span style={{position: 'relative'}}>perpendicular to gravity{strike > 0 ? <span style={{position: 'absolute', left: 0, top: '52%', height: 4, width: `${strike * 100}%`, background: C.red}} /> : null}</span></span></span>
  );
  const fillLine = (S.on('s3') ? 'hatch' : toStip > 0.5 ? 'stip' : 'hatch') as 'hatch' | 'stip';
  const rows: LRow[] = [{f: 'E', lines: [{t: entry, at: '4.00s', fill: fillLine, fillP: S.on('s3') ? 1 : toStip > 0.5 ? 1 : hatchP}]}];
  if (S.on('30.00s')) rows.push({f: 'A', at: '30.00s', lines: [{t: 'where the autonomy chooses', fill: 'stip', c: C.text}]});
  return (
    <>
      <H color={C.amber} at={0}>Abstraction vs uncertainty</H>
      <Legend x={100} y={240} w={1000} at="2.00s" rows={rows} s={30} gap={12} pad={20} />
      {rug > 0 ? (
        <div style={{position: 'absolute', left: 1180, top: 250, width: 300, height: 120, opacity: rug, borderRadius: 10, overflow: 'hidden', border: `2px solid ${C.slate}`}}>
          <svg width={300} height={120}><path d="M0,120 L30,60 L60,90 L100,30 L140,80 L180,40 L220,95 L260,50 L300,85 L300,120 Z" fill={rgba(C.slate, 0.35)} stroke={C.slate} strokeWidth={3} />
            <line x1={10} y1={10} x2={10 + 280 * rugX} y2={10 + 100 * rugX} stroke={C.red} strokeWidth={7} strokeLinecap="round" /></svg>
          <div style={{position: 'absolute', left: 12, top: 8, ...txt(24, 700, C.text)}}>rugged terrain</div>
        </div>
      ) : null}
      {rug > 0 ? <Lbl at="8.96s" x={1500} y={290} s={30} c={C.red} italic>out</Lbl> : null}
      {/* floor tiles */}
      {TILES.map((t, i) => {
        if (!S.on(t.k)) return null;
        const a = S.sp(t.k);
        const up = i === 1 ? lift : 0;
        return (
          <div key={i} style={{position: 'absolute', left: TX[i], top: TY - 50 * up, width: TW, height: TH, perspective: 1000, opacity: Math.min(1, a * 1.6) * tileDim}}>
            <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${180 * faceDown}deg)`}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 12, backfaceVisibility: 'hidden', border: `3px solid ${C.slate}`, ...tileBg(t.pat)}}>
                <div style={{position: 'absolute', inset: 0, borderRadius: 10, ...hatch(1), opacity: hatchP * 0.9}} />
                <div style={{position: 'absolute', left: 0, right: 0, bottom: -52, textAlign: 'center', ...txt(28, 700, C.text)}}>{t.t}</div>
              </div>
              <div style={{position: 'absolute', inset: 0, borderRadius: 12, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', border: `3px solid ${C.amber}`, ...stip(1), background: undefined, backgroundColor: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(60, 800, C.amber)}}>?</div>
            </div>
          </div>
        );
      })}
      <Svg>
        {TILES.map((_, i) => {
          const p = S.on('20.00s', i * 3) ? S.ease('20.00s', 12, i * 3) : 0;
          const lit = S.on('21.24s', i * 10) ? 1 : 0;
          return p > 0 && faceDown < 0.5 && !S.on('s3') ? <CheckRing key={i} x={TX[i] + TW - 30} y={TY + 30} r={30} p={p} tick={lit} w={lit ? 7 : 4} /> : null;
        })}
        {S.on('27.80s') && !S.on('s3') ? <rect x={TX[0] - 30} y={TY - 80} width={TX[2] + TW - TX[0] + 60} height={TH + 110} rx={40} fill="none" stroke={C.teal} strokeWidth={6} pathLength={1} strokeDasharray={`${S.ease('27.80s', 18)} 1`} /> : null}
      </Svg>
      <Lbl at="21.24s" d={20} x={960} y={TY + TH + 70} s={32} c={C.teal} anchor="c" italic out="23.36s">each must be shown</Lbl>
      <Lbl at="24.96s" x={960} y={TY + TH + 70} s={32} c={C.amber} anchor="c" italic out="27.80s">which one? not known in advance</Lbl>
      <Lbl at="27.80s" x={960} y={TY + TH + 70} s={32} c={C.teal} anchor="c" italic out="s3">any is fine</Lbl>
      {S.on('15.04s') ? <Illus x={TX[2] + TW - 200} y={TY - 44} at="15.04s" /> : null}
      <Cap at="41.92s" d={-14} y={900} s={38} c={C.text} out="s4">As an abstraction, what must the robot handle now?</Cap>
      {/* the plane through every angle */}
      {s4 ? (
        <div style={{position: 'absolute', left: 660, top: 470, width: 600, height: 300, perspective: 1100, perspectiveOrigin: '50% 30%'}}>
          {ghosts.map((a, i) => (
            <div key={i} style={{position: 'absolute', inset: 0, transformOrigin: '50% 100%', transform: `rotateX(${a}deg)`, borderRadius: 6, border: `2px solid ${rgba(C.violet, 0.5)}`, background: rgba(C.violet, 0.05), ...(spread > 0 ? {...hatch(spread * 0.6)} : {})}} />
          ))}
          <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 100%', transform: `rotateX(${ang}deg)`, borderRadius: 6, border: `4px solid ${C.violet}`, ...hatch(1)}} />
        </div>
      ) : null}
      {s4 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><line x1={560} y1={770} x2={1360} y2={770} stroke={C.slate} strokeWidth={5} opacity={S.lin('s4', 10)} /></svg> : null}
      <Lbl at="s4" d={6} x={140} y={600} s={36} c={C.text} w={700}><span style={{background: rgba(C.bg, 0.88), padding: '2px 12px', borderRadius: 6}}>walls, as well as floors</span></Lbl>
      <Lbl at="49.04s" x={1320} y={520} s={34} c={C.violet} italic>any angle</Lbl>
      <Cap at="53.96s" y={880} s={38} c={C.gold} italic={false}>three words widened the job enormously</Cap>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- spacecraft arm (S4-4; recalled in S5-5, S6-3)
export const Spacecraft: React.FC<{x: number; y: number; s?: number; wig?: number; mark?: number; o?: number}> = ({x, y, s = 1, wig = 0, mark = 1, o = 1}) => {
  const a1 = -30 + wig * 6, a2 = 50 - wig * 8;
  const j1 = {x: 220, y: 40};
  const j2 = {x: j1.x + 150 * Math.cos((a1 * Math.PI) / 180), y: j1.y + 150 * Math.sin((a1 * Math.PI) / 180)};
  const tip = {x: j2.x + 130 * Math.cos(((a1 + a2) * Math.PI) / 180), y: j2.y + 130 * Math.sin(((a1 + a2) * Math.PI) / 180)};
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
      <rect x={-200} y={40} width={420} height={180} rx={20} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
      <rect x={-380} y={100} width={170} height={60} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} />
      {[0, 1, 2].map(i => <line key={i} x1={-380 + 57 * (i + 1)} y1={100} x2={-380 + 57 * (i + 1)} y2={160} stroke={C.slate} strokeWidth={2} />)}
      <line x1={-210} y1={130} x2={-200} y2={130} stroke={C.slate} strokeWidth={4} />
      <line x1={j1.x} y1={j1.y} x2={j2.x} y2={j2.y} stroke={C.slate} strokeWidth={14} strokeLinecap="round" />
      <line x1={j2.x} y1={j2.y} x2={tip.x} y2={tip.y} stroke={C.slate} strokeWidth={11} strokeLinecap="round" />
      <path d={`M${tip.x},${tip.y} l12,-14 M${tip.x},${tip.y} l18,6`} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
      <circle cx={j1.x} cy={j1.y} r={14} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
      <circle cx={j2.x} cy={j2.y} r={18} fill={mark ? rgba(C.gold, 0.35 * mark) : C.panel2} stroke={mark ? C.gold : C.slate} strokeWidth={5} />
    </g>
  );
};
export const armJoint = (x: number, y: number, s = 1) => {
  const a1 = -30;
  return {x: x + s * (220 + 150 * Math.cos((a1 * Math.PI) / 180)), y: y + s * (40 + 150 * Math.sin((a1 * Math.PI) / 180))};
};

// ---------------------------------------------------------------- F17 · move-motor
export const F17: React.FC = () => {
  const S = useS();
  const AX = 1460, AY = 300;
  const J = armJoint(AX, AY, 0.8);
  const wig = S.on('22.72s') && !S.on('s2') ? Math.sin((S.f - S.at('22.72s')) / 5) * clamp01(S.lin('22.72s', 10)) * (1 - clamp01(S.lin('25.6s', 20))) : 0;
  const jobs = [{k: '10.64s', t: 'checkout'}, {k: '15.76s', t: 'calibration'}, {k: '21.12s', t: 'avoidance'}];
  const BX = 140, BW = 800, BY = 880;
  const band = S.on('45.36s') ? S.ease('45.36s', 16) : 0;
  const cert = S.on('51.92s') ? S.sp('51.92s') : 0;
  const tickEnd = S.on('51.92s') ? S.at('51.92s') : S.f;
  const nTicks = S.on('48.08s') ? Math.max(0, Math.floor((tickEnd - S.at('48.08s')) / 4)) : 0;
  const pSt = S.on('37.36s') ? S.lin('37.36s', 10) : 0;
  const rows: LRow[] = [
    {f: 'T', at: '39.12s', lines: [{t: sp('(:)', 'stip')}], side: S.on('39.12s') ? <div style={{...txt(24, 600, C.amber), fontStyle: 'italic', marginTop: 4, opacity: S.lin('39.12s', 10, 8)}}>open until the job is known</div> : null},
    {f: 'A', at: '29.28s', lines: [{t: 'motion (self, rel. to own frame)'}]},
    {f: 'P', at: '33.76s', lines: [{t: <>motor, sensor {sp('(:)', 'stip', pSt)}</>}]},
    {f: 'E', at: 's3', lines: [{t: <span style={{display: 'inline-flex', alignItems: 'center', gap: 14}}>temperature (T_L &lt; temperature &lt; T_H){S.on('46.56s') ? <STag v="all" s={22} o={S.lin('46.56s', 10)} /> : null}</span>}]},
  ];
  return (
    <>
      <In at="4.32s" x={100} y={130} from="left"><Chip color={C.blue} size={44} mono>move-motor</Chip></In>
      <Lbl at="6.00s" x={520} y={146} s={30} c={C.dim}>on a robot arm mounted on a spacecraft</Lbl>
      {S.on('6.00s') ? <Svg><Spacecraft x={AX} y={AY} s={0.8} wig={wig} mark={S.lin('6.00s', 10, 10)} o={S.lin('6.00s', 10)} /></Svg> : null}
      {S.on('6.00s') ? <Illus x={AX + 100} y={AY + 200} at="6.00s" /> : null}
      <Svg>{jobs.map((j, i) => S.on(j.k) ? <line key={i} x1={J.x} y1={J.y} x2={1160 + i * 220} y2={640} stroke={rgba(C.gold, 0.7)} strokeWidth={2.5} opacity={S.lin(j.k, 10)} /> : null)}</Svg>
      {jobs.map((j, i) => <In key={i} at={j.k} x={1160 + i * 220 - 100} y={640} w={200} from="down"><div style={{textAlign: 'center'}}><Chip color={C.violet} size={28}>{j.t}</Chip></div></In>)}
      <Lbl at="22.72s" x={1380} y={720} s={28} c={C.dim} italic anchor="c">called over and over, clear of the hull</Lbl>
      <Legend x={100} y={240} w={980} at="s2" title={<span style={{fontFamily: MONO, textTransform: 'none'}}>move-motor</span>} rows={rows} s={30} gap={14} pad={22} />
      {band > 0 ? (
        <Svg>
          <rect x={BX} y={BY} width={BW * band} height={40} rx={8} fill={rgba(C.amber, 0.2)} stroke={C.amber} strokeWidth={3} />
          <line x1={BX} y1={BY - 14} x2={BX} y2={BY + 54} stroke={C.amber} strokeWidth={4} />
          {band > 0.95 ? <line x1={BX + BW} y1={BY - 14} x2={BX + BW} y2={BY + 54} stroke={C.amber} strokeWidth={4} /> : null}
          <text x={BX} y={BY + 100} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={28}>T_L</text>
          {band > 0.95 ? <text x={BX + BW} y={BY + 100} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontSize={28}>T_H</text> : null}
          {Array.from({length: Math.min(nTicks, 160)}, (_, i) => <line key={i} x1={BX + 8 + i * 5} y1={BY + 8} x2={BX + 8 + i * 5} y2={BY + 32} stroke={C.teal} strokeWidth={2} />)}
        </Svg>
      ) : null}
      {cert > 0 ? (
        <div style={{position: 'absolute', left: BX - 10, top: BY - 40 - (1 - cert) * 60, width: BW + 20, height: 110, opacity: Math.min(1, cert * 1.6), borderRadius: 10, background: C.panel2, border: `3px solid ${C.slate}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxSizing: 'border-box'}}>
          <svg width={56} height={56}><circle cx={28} cy={24} r={18} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={3} /><path d="M18,38 l-4,16 l14,-6 l14,6 l-4,-16" fill={C.gold} /></svg>
          <span style={txt(32, 700, C.text)}>the manufacturer's certification</span>
        </div>
      ) : null}
      {cert > 0 ? <Illus x={BX + BW + 30} y={BY + 20} at="51.92s" /> : null}
      <Lbl at="48.08s" x={BX + BW + 30} y={BY - 4} s={28} c={C.teal} w={600} out="51.92s">a test at every degree?</Lbl>
      <Lbl at="46.56s" x={1160} y={820} s={30} c={C.teal} w={700}>all: every temperature in the range</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F18 · Three success tags
const Tray: React.FC<{x: number; y: number; n: number; label?: string; o?: number}> = ({x, y, n, label, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 110, opacity: o}}>
    <svg width={300} height={110} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: n}, (_, i) => {
        const cx = n <= 6 ? 150 + (i - (n - 1) / 2) * 34 : 30 + rnd('tx' + i) * 240, cy = n <= 6 ? 60 : 80 - rnd('ty' + i) * 50 * (1 - Math.abs(rnd('tx' + i) - 0.5) * 1.4);
        return <rect key={i} x={cx - 10} y={cy - 10} width={20} height={20} rx={4} fill={C.teal} opacity={0.9} />;
      })}
      <path d="M10,40 L30,96 L270,96 L290,40" fill="none" stroke={C.slate} strokeWidth={5} strokeLinejoin="round" />
    </svg>
    {label ? <div style={{position: 'absolute', left: 0, right: 0, top: 118, textAlign: 'center', ...txt(30, 700, C.text)}}>{label}</div> : null}
  </div>
);
export const F18: React.FC = () => {
  const S = useS();
  const PX = 520, PY = 640, PR = 260;
  const s2 = S.on('s2'), s3 = S.on('s3');
  const protO = s3 ? 1 - S.lin('35.52s', 12) : 1;
  const plot = S.on('35.52s') ? S.lin('35.52s', 12, 6) : 0;
  // needle angles (degrees from the left end of the protractor)
  let needle = 40;
  if (S.on('9.12s')) needle = 40;
  if (S.on('10.48s')) needle = lerp(40, 120, S.ease('10.48s', 18));
  if (s2) needle = lerp(120, 60, S.ease('s2', 14));
  const wedge = 132;
  const trials = S.on('31.44s') ? Math.min(5, 1 + Math.floor((S.f - S.at('31.44s')) / 12)) : 0;
  if (trials > 0) needle = wedge + ((S.f - S.at('31.44s')) % 12 < 8 ? (rnd('n' + trials) - 0.5) * 5 : 0);
  const tag = s3 && S.on('41.20s') ? 'range' : s2 && S.on('27.92s') ? 'accuracy' : !s2 && S.on('15.60s') ? 'any' : undefined;
  const tline = s3 ? 'follow speed + direction' : s2 ? 'start, end · within tolerance' : 'start = any · end = any';
  const side = S.on('47.60s') ? smooth(S.lin('47.60s', 20)) : 0;
  const T1x = lerp(s2 ? lerp(PX - 150, 40, S.ease('s2', 16)) : PX - 150, 460, side);
  const T2x = lerp(s3 ? lerp(PX - 150, 500, S.ease('s3', 16)) : PX - 150, 810, side);
  const T3x = lerp(PX - 150 + 520, 1160, side);
  const n3 = S.on('43.76s') ? Math.min(40, Math.floor((S.f - S.at('43.76s')) / 2)) : 0;
  const tiles = S.on('43.76s') ? S.ease('43.76s', 30) : 0;
  const pa = (a: number, r = PR) => ({x: PX - Math.cos((a * Math.PI) / 180) * r, y: PY - Math.sin((a * Math.PI) / 180) * r});
  const arc = (a0: number, a1: number, r: number) => { const p = pa(a0, r), q = pa(a1, r); return `M${p.x},${p.y} A${r},${r} 0 0,1 ${q.x},${q.y}`; };
  const wave = (ph: number, amp: number, x0: number, w: number, y0: number) => Array.from({length: 41}, (_, i) => `${i ? 'L' : 'M'}${x0 + (i * w) / 40},${y0 + amp * Math.sin(i / 4 + ph) + amp * 0.4 * Math.sin(i / 1.7)}`).join(' ');
  return (
    <>
      <H color={C.teal} at={0}>Three success tags</H>
      <Legend x={1060} y={240} w={780} at={0} title={<span style={{fontFamily: MONO, textTransform: 'none'}}>move-motor</span>} s={30} gap={10} pad={20}
        rows={[{f: 'T', lit: S.on('2.32s') ? S.lin('2.32s', 10) : 0, lines: [{t: tline}], side: S.on('4.80s') ? <div style={{marginTop: 8, opacity: S.lin('4.80s', 10)}}><STag v={tag} s={26} lit={tag ? 1 : 0} /></div> : null},
          {f: 'A', o: 0.4, lines: [{t: 'motion (self, rel. to own frame)'}]}, {f: 'P', o: 0.4}, {f: 'E', o: 0.4}]} />
      <Lbl at="2.32s" x={1060} y={760} s={30} c={C.dim} w={760} out="47.60s">the success tag: how success will be judged</Lbl>
      {S.on('s1') && protO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s1', 10) * protO}}>
          <Svg>
            <path d={`${arc(0, 180, PR)} Z`} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={4} />
            {Array.from({length: 19}, (_, i) => { const a = pa(i * 10, PR), b = pa(i * 10, PR - (i % 3 ? 16 : 30)); return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.slate} strokeWidth={2.5} />; })}
            {S.on('13.76s') && !s2 ? <path d={arc(40, 120, PR * 0.55)} fill="none" stroke={C.teal} strokeWidth={6} opacity={S.lin('13.76s', 10)} /> : null}
            {s2 && S.on('22.56s') ? (() => { const a = pa(60, PR + 8), b = pa(60, PR - 40); return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.violet} strokeWidth={7} />; })() : null}
            {s2 && S.on('23.84s') ? <path d={`M${PX},${PY} L${pa(wedge - 4).x},${pa(wedge - 4).y} A${PR},${PR} 0 0,1 ${pa(wedge + 4).x},${pa(wedge + 4).y} Z`} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3} opacity={S.lin('23.84s', 8)} /> : null}
            <line x1={PX} y1={PY} x2={pa(needle, PR - 20).x} y2={pa(needle, PR - 20).y} stroke={C.blue} strokeWidth={7} strokeLinecap="round" />
            <circle cx={PX} cy={PY} r={14} fill={C.blue} />
          </Svg>
          <Lbl at="13.76s" x={PX - 140} y={PY - PR - 60} s={28} c={C.teal} italic out="s2">far enough to notice</Lbl>
          <Lbl at="22.56s" x={pa(60, PR + 60).x - 60} y={pa(60, PR + 60).y - 20} s={28} c={C.violet}>start</Lbl>
          <Lbl at="25.44s" x={pa(wedge, PR + 40).x + 10} y={pa(wedge, PR + 40).y - 40} s={28} c={C.teal}>tolerance</Lbl>
          <Illus x={PX + PR - 160} y={PY + 20} at="s1" />
        </div>
      ) : null}
      {plot > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: plot}}>
          <Svg>
            {Array.from({length: tiles > 0 ? 6 : 1}, (_, k) => {
              const sc = lerp(1, 0.42, tiles);
              const col = k % 3, row = Math.floor(k / 3);
              const ox = tiles > 0 ? lerp(160, 140 + col * 300, tiles) : 160, oy = tiles > 0 ? lerp(300, 300 + row * 160, tiles) : 300;
              if (k > 0 && tiles <= 0) return null;
              return (
                <g key={k} transform={`translate(${ox},${oy}) scale(${sc})`} opacity={k === 0 ? 1 : tiles}>
                  <rect x={0} y={0} width={700} height={340} rx={10} fill={C.panel2} stroke={C.line} strokeWidth={3} />
                  <path d={wave(k * 1.3, 60, 30, 640, 170)} fill="none" stroke={C.teal} strokeWidth={5} opacity={S.lin('37.12s', 10)} />
                  <path d={wave(k * 1.3 - 0.4, 60, 30, 640, 180)} fill="none" stroke={C.blue} strokeWidth={4} opacity={S.lin('37.12s', 10, 8)} />
                </g>
              );
            })}
          </Svg>
          <Lbl at="37.12s" x={180} y={660} s={28} c={C.teal} out="43.76s">command</Lbl>
          <Lbl at="37.12s" d={8} x={360} y={660} s={28} c={C.blue} out="43.76s">motor follows</Lbl>
          <Illus x={700} y={256} at="35.52s" />
        </div>
      ) : null}
      {/* evidence trays */}
      {S.on('s1') ? <Tray x={T1x} y={780} n={S.on('18.48s') ? 1 : 0} o={S.lin('s1', 10)} label={side > 0.5 ? 'one' : undefined} /> : null}
      {s2 ? <Tray x={T2x} y={780} n={trials} o={S.lin('s2', 10, 8)} label={side > 0.5 ? 'several' : undefined} /> : null}
      {s3 ? <Tray x={T3x} y={780} n={n3} o={S.lin('s3', 10, 8)} label={side > 0.5 ? 'a heap' : undefined} /> : null}
      <Cap at="52.64s" y={720} s={36} c={C.text} italic={false}>same motor · three specifications</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F19 · Which can stand in?
const TS = [
  {n: 'checkout', line: <>start = {sp('any', 'stip')} · end = {sp('any', 'stip')}</>, x: 110, ly: 70, tx: 0},
  {n: 'calibration', line: <>start, end · within tolerance</>, x: 700, ly: 150, tx: 190},
  {n: 'avoidance', line: <>follow speed + direction</>, x: 1290, ly: 230, tx: 370},
];
export const F19: React.FC = () => {
  const S = useS();
  const W = 540, Hh = 340, Y = 320;
  const liftCal = S.on('6.24s') ? S.ease('6.24s', 14) : 0;
  const overCal = S.on('8.72s') ? S.ease('8.72s', 20) : 0;
  const swap = S.on('14.80s') ? S.ease('14.80s', 16) : 0;
  const liftAv = S.on('21.52s') ? S.ease('21.52s', 14) : 0;
  const overAv = S.on('25.68s') ? S.ease('25.68s', 18) * (1 - (S.on('27.84s') ? S.ease('27.84s', 20) : 0)) : 0;
  const apart = S.on('27.84s') ? S.ease('27.84s', 20) : 0;
  const ox = 110; // stacked position (checkout's place)
  const pos = [
    {x: lerp(lerp(110, ox, overCal), 110, apart), y: Y, z: swap > 0.5 ? 3 : 1, lift: 0},
    {x: lerp(lerp(700, ox, overCal), 700, apart), y: Y - 30 * liftCal * (1 - overCal), z: swap > 0.5 ? 1 : 3, lift: liftCal},
    {x: lerp(1290, ox + 30, overAv), y: Y - 30 * liftAv * (1 - apart) + 18 * overAv, z: 5, lift: liftAv * (1 - apart)},
  ];
  const rotAv = 4 * overAv;
  const green = S.on('8.72s') && !S.on('14.80s') ? S.lin('8.72s', 10, 18) : 0;
  const red = S.on('18.92s') && !S.on('s3') ? S.lin('18.92s', 10) : 0;
  const marks = (k: number) => [[18, 18], [W - 18, 18], [18, Hh - 18], [W - 18, Hh - 18]].map(([mx, my], i) => {
    const col = k < 2 && green > 0 ? C.green : k < 2 && red > 0 && i === 3 ? C.red : C.dim;
    return (
      <g key={i}>
        <circle cx={mx} cy={my} r={10} fill="none" stroke={col} strokeWidth={2.5} /><line x1={mx - 16} y1={my} x2={mx + 16} y2={my} stroke={col} strokeWidth={2} /><line x1={mx} y1={my - 16} x2={mx} y2={my + 16} stroke={col} strokeWidth={2} />
        {k === 1 && green > 0 ? <circle cx={mx} cy={my} r={20} fill="none" stroke={C.green} strokeWidth={4} opacity={green} /> : null}
        {k === 0 && red > 0 && i === 3 ? <circle cx={mx} cy={my} r={20} fill="none" stroke={C.red} strokeWidth={4} opacity={red} /> : null}
      </g>
    );
  });
  const order = [0, 1, 2].sort((a, b) => pos[a].z - pos[b].z);
  return (
    <>
      <H color={C.green} at={0}>Which can stand in?</H>
      {S.on('3.00s') ? order.map(k => {
        const t = TS[k], p = pos[k];
        const timeGrid = k === 2 && S.on('24.16s') ? S.lin('24.16s', 10) : 0;
        return (
          <div key={k} style={{position: 'absolute', left: p.x, top: p.y, width: W, height: Hh, opacity: S.lin('3.00s', 10, k * 4), transform: `rotate(${k === 2 ? rotAv : 0}deg)`, borderRadius: 8, background: rgba(C.panel2, 0.55), border: `2px solid ${rgba('#c8d2f0', 0.45)}`, boxShadow: p.lift ? `0 ${20 * p.lift}px 40px rgba(0,0,0,0.5)` : undefined, backdropFilter: undefined}}>
            {timeGrid > 0 ? <div style={{position: 'absolute', inset: 0, opacity: timeGrid * 0.8, backgroundImage: `linear-gradient(90deg, ${rgba(C.blue, 0.35)} 2px, transparent 2px)`, backgroundSize: '40px 100%'}} /> : null}
            <svg width={W} height={Hh} style={{position: 'absolute', left: 0, top: 0}}>{marks(k)}</svg>
            <div style={{position: 'absolute', left: t.tx, top: -46, padding: '4px 16px', borderRadius: '8px 8px 0 0', background: rgba(C.violet, 0.2), border: `2px solid ${rgba(C.violet, 0.6)}`, borderBottom: 'none', ...txt(28, 800, C.text)}}>{t.n}</div>
            <div style={{position: 'absolute', left: 22, top: t.ly, display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{width: 46, height: 46, borderRadius: 8, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.3), ...txt(26, 800, C.text, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>T</div>
              <span style={txt(25, 500, C.text, true)}>{t.line}</span>
            </div>
            {timeGrid > 0 ? <div style={{position: 'absolute', right: 40, bottom: 40, ...txt(26, 700, C.blue), opacity: timeGrid}}>time →</div> : null}
          </div>
        );
      }) : null}
      {S.on('3.00s') ? <Illus x={1100} y={226} at="3.00s" /> : null}
      <Cap at="13.36s" x={700} w={560} y={420} s={34} c={C.green} left out="14.80s">calibration can do<br />checkout's job</Cap>
      <Cap at="18.92s" x={700} w={560} y={420} s={34} c={C.red} left out="s3">moving proves nothing<br />about the angle</Cap>
      <Lbl at="14.80s" x={700} y={340} s={28} c={C.dim} out="s3">checkout over calibration</Lbl>
      <Lbl at="8.72s" x={700} y={340} s={28} c={C.dim} out="14.80s">calibration over checkout</Lbl>
      <Lbl at="25.68s" x={700} y={560} s={32} c={C.amber} italic out="27.84s">no register marks meet</Lbl>
      {S.on('29.56s') ? (
        <div style={{position: 'absolute', left: 110, top: 760, width: 1700, opacity: S.lin('29.56s', 10)}}>
          <div style={{height: 70, borderRadius: 12, background: rgba(C.slate, 0.15), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text)}}>one motor</div>
          <svg width={1700} height={60} style={{position: 'absolute', left: 0, top: -60}}>{[260, 850, 1440].map(x => <line key={x} x1={x} y1={0} x2={x} y2={60} stroke={C.slate} strokeWidth={3} strokeDasharray="6 6" />)}</svg>
        </div>
      ) : null}
      <Cap at="30.96s" y={880} s={38} c={C.text} italic={false}>same hardware, not the same capability</Cap>
    </>
  );
};
