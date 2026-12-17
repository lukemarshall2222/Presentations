// Scenes for section 6: Drawing the line
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Cap, Lbl, Legend, STag, Grid, Coin, GoldLine, RoverTop, CheckRing, FC, txt, lerp, clamp01, mix, smooth, hatch, stip} from '../motifs';
import type {GCol, GRow} from '../motifs';
import {Spacecraft} from './s4';

const CHAIN = ['move-arm-motor', 'move-gripper-motor', 'pan-tilt-move', 'camera-data', 'comms-out-check', 'Exit'];
const CoinDot: React.FC<{o?: number}> = ({o = 1}) => <span style={{display: 'inline-block', width: 26, height: 26, borderRadius: 13, background: C.violet, border: `4px solid ${C.gold}`, marginRight: 10, verticalAlign: 'middle', opacity: o}} />;

// ---------------------------------------------------------------- F26 · Verify it once
export const F26: React.FC = () => {
  const S = useS();
  const away = (S.on('s1') ? smooth(S.lin('s1', 14)) : 0) * (1 - (S.on('32.96s') ? smooth(S.lin('32.96s', 16, 6)) : 0));
  const tblS = 1 - 0.42 * away;
  const flip = (i: number) => S.on('5.72s', i * 4) ? S.lin('5.72s', 8, i * 4) : 0;
  const back = S.on('32.96s', 14);
  const rows: GRow[] = CHAIN.map((b, i) => {
    const f = flip(i);
    const name = back && i < 2 ? 'move-X-motor' : b;
    return {cells: [<span style={{display: 'inline-block', transform: `scaleY(${Math.abs(Math.cos(Math.PI * f))})`}}>{f > 0.5 && i < 5 ? <CoinDot /> : null}<span style={{color: i === 5 ? C.green : C.blue}}>{name}</span></span>, i < 5 ? CHAIN[i + 1] : '', i < 5 ? 'fault-response' : ''], c: C.blue, lit: back && i < 2 ? S.lin('32.96s', 10, 14) : 0, litC: C.gold};
  });
  const cols: GCol[] = [{w: 600, t: 'behavior', c: C.text}, {w: 520, t: 'on success', c: C.green}, {w: 520, t: 'on failure', c: C.red}];
  const lift = S.on('7.20s') ? S.sp('7.20s') : 0, lift2 = S.on('7.68s') ? S.sp('7.68s') : 0;
  const fuse = S.on('23.04s') ? smooth(S.lin('23.04s', 22)) : 0;
  const drop = S.on('32.96s') ? smooth(S.lin('32.96s', 20)) : 0;
  const CY = 700;
  const ax = lerp(640, 960, fuse), gx = lerp(1280, 960, fuse);
  const blanks = S.on('20.68s') ? S.lin('20.68s', 10) : 0;
  const lines = [{k: '9.92s', t: 'same model of motor'}, {k: '11.84s', t: 'same inputs'}, {k: '13.36s', t: 'same control equation'}];
  const slots = [{k: '15.44s', a: 'Arm', g: 'Gripper', x: 'X'}, {k: '16.72s', a: 'Start-Pose_a', g: 'Start-Pose_g', x: 'Start-Pose_x'}, {k: '17.76s', a: 't_a', g: 't_g', x: 't_x'}];
  const cnt = S.on('30.88s') ? S.lin('30.88s', 12) : 0;
  const ghost = S.on('27.44s') ? S.ease('27.44s', 20) : 0;
  const coinO = (1 - drop);
  return (
    <>
      <H color={C.green} at={0}>Verify it once</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${tblS})`, transformOrigin: '960px 240px', opacity: 1 - 0.6 * away}}>
        <Grid x={140} y={240} cols={cols} rows={rows} rowH={54} headH={50} s={28} at="3.60s" title={null} />
      </div>
      {/* the two coins, lifted out */}
      {lift > 0 && fuse < 1 ? <Coin x={ax} y={lerp(300, CY, lift)} r={130} name="move-arm-motor" rot={180} o={Math.min(1, lift * 1.6) * (1 - fuse)} /> : null}
      {lift2 > 0 && fuse < 1 ? <Coin x={gx} y={lerp(350, CY, lift2)} r={130} name="move-gripper-motor" rot={180} o={Math.min(1, lift2 * 1.6) * (1 - fuse)} /> : null}
      {fuse > 0 ? <Coin x={lerp(960, 172, drop)} y={lerp(CY, 317, drop)} r={Math.round(lerp(130, 14, drop))} name="move-X-motor" rot={180} o={Math.min(1, fuse * 1.5) * coinO} scale={0.8 + 0.2 * fuse} /> : null}
      {fuse < 1 ? (
        <Svg>
          {lines.map((l, i) => S.on(l.k) ? (
            <g key={i} opacity={S.lin(l.k, 10) * (1 - fuse)}>
              <line x1={780} y1={CY - 80 + i * 80} x2={lerp(780, 1140, S.ease(l.k, 12))} y2={CY - 80 + i * 80} stroke={C.green} strokeWidth={4} />
              <CheckRing x={960} y={CY - 80 + i * 80} r={14} c={C.green} p={S.ease(l.k, 12, 8)} w={4} />
            </g>
          ) : null)}
        </Svg>
      ) : null}
      {lines.map((l, i) => <Lbl key={i} at={l.k} x={960} y={CY - 126 + i * 80} s={24} c={C.green} anchor="c" o={1 - fuse}>{l.t}</Lbl>)}
      {slots.map((sl, i) => {
        if (!S.on(sl.k)) return null;
        const o = S.lin(sl.k, 10) * (1 - drop);
        const box = (t: string, x: number, right: boolean) => (
          <div style={{position: 'absolute', left: x, top: CY - 100 + i * 74, transform: right ? undefined : 'translateX(-100%)', padding: '4px 14px', borderRadius: 8, border: `2.5px ${blanks > 0.5 ? 'dashed' : 'solid'} ${C.amber}`, background: rgba(C.amber, 0.1), opacity: o, ...txt(28, 700, C.text, true)}}>{t}</div>
        );
        return (
          <React.Fragment key={i}>
            {fuse < 1 ? box(blanks > 0.5 ? sl.x : sl.a, ax - 150, false) : null}
            {box(blanks > 0.5 ? sl.x : sl.g, gx + 150, true)}
          </React.Fragment>
        );
      })}
      {/* its table: the arm's outline ghosts over it */}
      {S.on('27.44s') && drop < 1 ? (
        <div style={{position: 'absolute', left: 180, top: 500, width: 340, height: 230, opacity: S.lin('27.44s', 10) * (1 - drop)}}>
          <div style={{position: 'absolute', left: 0, top: -40, ...txt(24, 700, C.blue, true)}}>move-X-motor's table</div>
          {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 0, top: i * 58, width: 340, height: 50, borderRadius: 6, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.08)}} />)}
          {[0, 1, 2, 3].map(i => <div key={'g' + i} style={{position: 'absolute', left: lerp(-120, 0, ghost), top: i * 58, width: 340, height: 50, borderRadius: 6, border: `3px dashed ${ghost >= 1 ? C.green : C.dim}`}} />)}
          <div style={{position: 'absolute', left: 0, top: 240, ...txt(26, 600, ghost >= 1 ? C.green : C.dim)}}>the arm's table: same structure</div>
        </div>
      ) : null}
      {S.on('30.88s') ? (
        <div style={{position: 'absolute', left: 760, top: 846, width: 400, textAlign: 'center', opacity: cnt}}>
          <div style={{...txt(52, 800, C.text, true)}}>2 → {S.on('30.88s', 10) ? <span style={{color: C.green}}>1</span> : '2'}</div>
          <div style={{...txt(28, 600, C.dim)}}>to verify</div>
        </div>
      ) : null}
      {S.on('34.56s') ? <Coin x={1500} y={850} r={80} name="pan-tilt-move" rot={180} o={S.lin('34.56s', 10)} /> : null}
      {S.on('34.56s') ? (
        <div style={{position: 'absolute', left: 1600, top: 810, opacity: S.lin('34.56s', 10, 8)}}>
          <svg width={200} height={60}><polygon points="10,10 40,10 50,30 40,50 10,50" fill="none" stroke={C.amber} strokeWidth={3} /><circle cx={90} cy={30} r={20} fill="none" stroke={C.amber} strokeWidth={3} /><polygon points="130,50 150,10 170,50" fill="none" stroke={C.amber} strokeWidth={3} /></svg>
          <div style={{...txt(24, 600, C.amber)}}>different inputs</div>
        </div>
      ) : null}
      <Cap at="42.24s" y={960} s={34} c={C.green}>matching specifications finds the parts to reuse</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F27 · Here be specification (glow)
export const F27: React.FC = () => {
  const S = useS();
  const LX = 960, LY1 = 180, LY2 = 1010;
  const lineP = S.on('1.92s') ? S.ease('1.92s', 18) : 0;
  const glowOn = S.on('32.08s');
  const g = glowOn ? clamp01(S.lin('32.08s', 12)) : 0;
  const tLit = S.on('10.28s') ? S.lin('10.28s', 8) : 0, eLit = S.on('11.44s') ? S.lin('11.44s', 8) : 0, sLit = S.on('12.72s') ? S.lin('12.72s', 8) : 0;
  const ink = S.on('17.28s') ? S.ease('17.28s', 30) : 0;
  const inkBlue = S.on('23.44s') ? S.lin('23.44s', 8) : 0;
  const retract = S.on('23.44s') ? S.ease('23.44s', 20, 14) : 0;
  const inkP = ink * (1 - retract);
  const slideH = S.on('28.16s') ? S.ease('28.16s', 20) : 0, slideS = S.on('29.28s') ? S.ease('29.28s', 20) : 0;
  const cols: GCol[] = [{w: 220, t: 'outputs', c: C.text}, {w: 170, t: 'Cond', sub: true}, {w: 230, t: 'Beh', sub: true}, {w: 170, t: 'New State'}];
  const rows: GRow[] = [
    {cells: ['B1', '', inkP > 0.95 && retract < 0.5 ? <span style={{color: mix(C.violet, C.blue, inkBlue), fontSize: 24}}>B1 runs when …</span> : '', '']},
    {cells: ['B5', '', '', '']}, {cells: ['Exit', '', '', '']},
  ];
  const ink0 = {x: 862, y: 400}, ink1 = {x: 1020 + 220 + 170 + 6, y: 420 + 56 + 37};
  const arc = (y: number, w: number) => `M${LX - 40 - w},${y} Q${LX - 40 - w / 2},${y - 60} ${LX - 40},${y}`;
  return (
    <>
      <H color={C.gold} at={0}>Here be specification</H>
      {/* the line (glow from "here" to the end) */}
      <Fx x={LX - 60} y={LY1 - 20} w={120} h={LY2 - LY1 + 40} effects={glowOn && g > 0.001 ? [glow({radius: Math.max(1, 6 + 22 * g), intensity: Math.max(0, 1.8 * g), threshold: 0.1, color: C.gold})] : []}>
        <svg width={120} height={LY2 - LY1 + 40} style={{position: 'absolute', left: 0, top: 0}}>
          <GoldLine x={60} y1={20} y2={LY2 - LY1 + 20} p={lineP} w={glowOn ? 6 + 2 * g : 6} />
          {g > 0 ? <line x1={60} y1={20} x2={60} y2={LY2 - LY1 + 20} stroke={C.gold} strokeWidth={3} opacity={g} /> : null}
        </svg>
      </Fx>
      {/* left: the legend, lettered "here be specification" */}
      <Legend x={140} y={330} w={720} at="s1" s={32} gap={18} pad={24} rows={[
        {f: 'T', lit: tLit, lines: [{t: "what's wanted", lit: tLit}], side: <div style={{marginTop: 8}}><STag v="how it'll be judged" s={24} lit={sLit} /></div>},
        {f: 'A', lines: [{t: '(:) the robot decides', fill: 'stip'}]},
        {f: 'P', lines: [{t: 'motor, sensor'}]},
        {f: 'E', lit: eLit, lines: [{t: 'where it must work', fill: 'hatch', lit: eLit}]},
      ]} />
      <Svg>
        <defs><path id="hb-spec" d={arc(300, 640)} /><path id="hb-des" d={`M${LX + 60},300 Q${LX + 440},240 ${LX + 820},300`} /></defs>
        {S.on('6.96s') ? <text fill={C.violet} fontFamily={FONT} fontStyle="italic" fontWeight={700} fontSize={44} letterSpacing={6} opacity={S.lin('6.96s', 12)}><textPath href="#hb-spec" startOffset="50%" textAnchor="middle">here be specification</textPath></text> : null}
        {S.on('14.72s') ? <text fill={C.blue} fontFamily={FONT} fontStyle="italic" fontWeight={700} fontSize={44} letterSpacing={6} opacity={S.lin('14.72s', 12)}><textPath href="#hb-des" startOffset="50%" textAnchor="middle">here be design</textPath></text> : null}
      </Svg>
      {/* right: the table */}
      {S.on('s2') ? <div style={{opacity: S.lin('s2', 10)}}><Grid x={1020} y={420} cols={cols} rows={rows} rowH={74} headH={56} s={28} /></div> : null}
      {/* the ink that reaches across the line */}
      {inkP > 0 ? (
        <Svg>
          <path d={`M${ink0.x},${ink0.y} C${ink0.x + 240},${ink0.y - 60} ${ink1.x - 20},${ink1.y - 160} ${ink1.x},${ink1.y}`} fill="none" stroke={mix(C.violet, C.blue, inkBlue)} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${inkP} 1`} />
        </Svg>
      ) : null}
      <Lbl at="23.44s" x={1020} y={760} s={30} c={C.blue} italic w={800} out="s3">the representation has started designing</Lbl>
      {/* the stopping points slide to the line */}
      {slideH > 0 ? <div style={{position: 'absolute', left: lerp(300, LX - 300, slideH), top: 820, width: 300, height: 56, borderRadius: 8, border: `2.5px solid ${C.violet}`, ...hatch(1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text)}}><span style={{background: rgba(C.bg, 0.85), padding: '0 8px', borderRadius: 4}}>abstraction</span></div> : null}
      {slideS > 0 ? <div style={{position: 'absolute', left: lerp(300, LX - 300, slideS), top: 890, width: 300, height: 56, borderRadius: 8, border: `2.5px solid ${C.amber}`, ...stip(1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text)}}><span style={{background: rgba(C.bg, 0.85), padding: '0 8px', borderRadius: 4}}>uncertainty</span></div> : null}
      {S.on('33.60s') ? <Svg><RoverTop x={LX + 70} y={880} s={1.1} c={C.blue} o={S.lin('33.60s', 8)} /></Svg> : null}
      <Lbl at="33.60s" x={LX + 120} y={862} s={30} c={C.blue} italic w={700}>from here on, the robot decides</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F28 · What verification gets
const Note: React.FC<{x: number; y: number; w: number; h: number; n: number; at: string; t?: string; children?: React.ReactNode}> = ({x, y, w, h, n, at, t, children}) => {
  const S = useS();
  const on = S.on(at);
  if (!S.on('1.52s')) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: S.lin('1.52s', 10)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: on ? C.panel2 : 'transparent', border: `2px ${on ? 'solid' : 'dashed'} ${on ? C.line : rgba(C.dim, 0.4)}`, opacity: on ? 0.4 + 0.6 * S.lin(at, 8) : 1}} />
      <div style={{position: 'absolute', left: -14, top: -14, width: 38, height: 38, borderRadius: 19, background: on ? C.teal : C.panel2, border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, on ? C.bg : C.teal, true)}}>{n}</div>
      {on && t ? <div style={{position: 'absolute', left: 34, top: 18, opacity: S.lin(at, 8), ...txt(30, 800, C.teal)}}>{t}</div> : null}
      {on ? children : null}
    </div>
  );
};
const SAMPLE = [['B1', 'low', 'move', 'S1'], ['B2', 'mid', 'move', 'S1'], ['B3', 'high', 'stop', 'S2']];
const HEAD = ['output', 'range', 'Beh', 'state'];
export const F28: React.FC = () => {
  const S = useS();
  const TX = 780, TY = 400, CW = [130, 130, 130, 120], RH = 52, HH = 46;
  const tW = CW.reduce((a, b) => a + b, 0);
  const cx = (k: number) => TX + CW.slice(0, k).reduce((a, b) => a + b, 0);
  const rowY = (r: number) => TY + HH + 4 + r * (RH + 4);
  const ruler = S.on('18.20s') ? clamp01(S.lin('18.20s', 40)) : 0;
  const scan = S.on('21.56s') ? S.ease('21.56s', 60) : 0;
  const arcP = S.on('33.76s') ? S.ease('33.76s', 24) : 0;
  const ride = S.on('40.48s') ? smooth(S.lin('40.48s', 45)) : 0;
  const A0 = {x: 486, y: 684}, A1 = {x: 820, y: -20}, A2 = {x: 1460, y: 270};
  // the table and legend ride from their place into the box
  const c0 = {x: TX + tW / 2, y: TY + 150}, c1 = {x: 1320, y: 150}, c2 = {x: 1640, y: 270};
  const rq = (t: number) => ({x: (1 - t) ** 2 * c0.x + 2 * t * (1 - t) * c1.x + t * t * c2.x, y: (1 - t) ** 2 * c0.y + 2 * t * (1 - t) * c1.y + t * t * c2.y});
  const rp = rq(ride);
  const rsc = lerp(1, 0.12, ride), rfade = ride > 0.75 ? 1 - (ride - 0.75) * 4 : 1;
  const und = S.on('27.44s') ? S.lin('27.44s', 10) : 0;
  const rep = (r: number, k: number) => (k === 2 || k === 3) && r < 2;
  return (
    <>
      <H color={C.teal} at={0}>What verification gets</H>
      {S.on('1.52s') && rfade > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('1.52s', 10) * rfade, transform: `translate(${rp.x - c0.x}px, ${rp.y - c0.y}px) scale(${rsc})`, transformOrigin: `${c0.x}px ${c0.y}px`}}>
          {/* the legend, small, beside the table */}
          {['T', 'A', 'P', 'E'].map((f, i) => (
            <div key={f} style={{position: 'absolute', left: TX - 60, top: TY + 50 + i * 52, width: 44, height: 44, borderRadius: 6, background: rgba(FC[f], 0.3), border: `2.5px solid ${FC[f]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, C.text, true)}}>{f}</div>
          ))}
          {/* the table, small, in the centre */}
          <div style={{position: 'absolute', left: TX, top: TY, width: tW, height: HH, background: rgba(C.line, 0.6), borderRadius: 6, display: 'flex'}}>
            {HEAD.map((t, i) => <div key={i} style={{width: CW[i], display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.dim)}}>{t}</div>)}
          </div>
          {SAMPLE.map((row, r) => (
            <div key={r} style={{position: 'absolute', left: TX, top: rowY(r), width: tW, height: RH, display: 'flex', borderRadius: 6, background: C.panel, border: `1.5px solid ${C.line}`, boxSizing: 'border-box'}}>
              {row.map((v, k) => (
                <div key={k} style={{width: CW[k], display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <span style={{...txt(24, k === 0 ? 700 : 500, k === 0 ? C.blue : C.text, true), borderBottom: rep(r, k) && und > 0 ? `3px solid ${rgba(C.dim, und)}` : '3px solid transparent'}}>{v}</span>
                </div>
              ))}
            </div>
          ))}
          {S.on('29.72s') ? [0, 1].map(r => <div key={r} style={{position: 'absolute', left: TX + tW + 10, top: rowY(r) + 8, opacity: S.lin('29.72s', 8, r * 4), ...txt(30, 800, C.gold)}}>✓</div>) : null}
          {S.on('24.88s') ? <div style={{position: 'absolute', left: TX, top: rowY(3), width: tW, height: RH, borderRadius: 6, boxSizing: 'border-box', border: `3px dashed ${C.red}`, background: rgba(C.red, 0.06), display: 'flex', alignItems: 'center', opacity: S.lin('24.88s', 8)}}><span style={{marginLeft: CW[0], width: CW[1], textAlign: 'center', ...txt(24, 700, C.red, true)}}>outside?</span></div> : null}
          {scan > 0 && !S.on('27.44s') ? <div style={{position: 'absolute', left: cx(1) + 8, top: lerp(rowY(0), rowY(3) - 4, scan) - 3, width: CW[1] - 16, height: 6, borderRadius: 3, background: C.teal}} /> : null}
        </div>
      ) : null}
      {ride < 0.02 ? <Illus x={TX + tW - 180} y={TY - 46} at="1.52s" t="for example" /> : null}
      {/* note 1: testable */}
      <Note x={100} y={240} w={540} h={240} n={1} at="4.48s" t="testable">
        {S.on('6.24s') ? <div style={{position: 'absolute', left: 30, top: 76, display: 'flex', gap: 10}}>{['any', 'accuracy', 'range'].map((v, i) => <span key={i} style={{opacity: S.on('6.24s', i * 4) ? S.lin('6.24s', 8, i * 4) : 0}}><Chip color={C.teal} size={24} mono>{v}</Chip></span>)}</div> : null}
        {S.on('9.52s') ? <div style={{position: 'absolute', left: 30, top: 140, display: 'flex', gap: 20, opacity: S.lin('9.52s', 10)}}>
          {[1, 4, 14].map((n, i) => (
            <div key={i} style={{width: 150, textAlign: 'center'}}>
              <svg width={150} height={50}>{Array.from({length: n}, (_, k) => <rect key={k} x={n === 1 ? 68 : n === 4 ? 30 + k * 24 : 14 + (k % 7) * 18} y={n === 14 ? (k < 7 ? 28 : 12) : 26} width={14} height={14} rx={3} fill={C.teal} />)}<path d="M4,14 L16,46 L134,46 L146,14" fill="none" stroke={C.slate} strokeWidth={3} /></svg>
              <div style={{...txt(24, 600, C.text)}}>{['one', 'several', 'a heap'][i]}</div>
            </div>
          ))}
        </div> : null}
      </Note>
      {/* note 2: quick structural checks */}
      <Note x={560} y={730} w={800} h={260} n={2} at="13.68s" t="quick structural checks">
        <div style={{position: 'absolute', left: 30, top: 92, ...txt(24, 700, C.slate)}}>platform</div>
        <div style={{position: 'absolute', left: 160, top: 76, width: 600, height: 64, borderRadius: 8, background: rgba(C.slate, 0.16), border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
          {HEAD.map((p, i) => { const m = clamp01((ruler - (i + 0.5) / 4) * 6); return <div key={i} style={{width: 120, height: 40, borderRadius: 6, border: `2px solid ${C.slate}`, boxShadow: m > 0 ? `0 0 0 ${4 * m}px ${C.bg}, 0 0 0 ${8 * m}px ${C.green}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text)}}>{p}</div>; })}
        </div>
        <svg width={800} height={260} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {ruler > 0 ? <rect x={160} y={152} width={600 * ruler} height={14} rx={4} fill={rgba(C.gold, 0.75)} /> : null}
        </svg>
        {ruler > 0 ? <div style={{position: 'absolute', left: 160, top: 184, opacity: clamp01(ruler * 3), ...txt(24, 600, C.dim)}}>a glance along the rows and columns</div> : null}
      </Note>
      {/* note 3: gaps a tool can find; redundancy */}
      <Note x={1340} y={420} w={480} h={290} n={3} at="21.56s" t="gaps a tool can find">
        {S.on('24.88s') ? <div style={{position: 'absolute', left: 34, top: 70, width: 420, whiteSpace: 'normal', opacity: S.lin('24.88s', 8), ...txt(24, 600, C.red)}}>a range with no row for outside it</div> : null}
        {S.on('29.72s') ? <div style={{position: 'absolute', left: 34, top: 140, opacity: S.lin('29.72s', 8), ...txt(26, 700, C.gold)}}>✓ checked by hand</div> : null}
        {S.on('31.04s') ? <div style={{position: 'absolute', left: 34, top: 192, width: 400, boxSizing: 'border-box', padding: '6px 14px', borderRadius: 8, border: `2px solid ${C.slate}`, whiteSpace: 'normal', opacity: 1 - 0.6 * S.lin('31.04s', 12, 10), ...txt(24, 600, C.slate)}}>interpreting software <span style={{color: C.dim}}>· not needed</span></div> : null}
      </Note>
      {/* note 4: a bridge to formal tools */}
      {S.on('33.76s') ? (
        <Svg>
          <Spacecraft x={250} y={680} s={0.5} mark={0} o={S.lin('33.76s', 10)} />
          <path d={`M${A0.x},${A0.y} Q${A1.x},${A1.y} ${A2.x},${A2.y}`} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${arcP} 2`} />
        </Svg>
      ) : null}
      <Note x={1460} y={200} w={360} h={140} n={4} at="33.76s">
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 16, boxSizing: 'border-box', opacity: S.on('33.76s') ? S.lin('33.76s', 10, 10) : 0, ...txt(30, 700, C.text), whiteSpace: 'normal'}}>formal verification tools</div>
      </Note>
      <Lbl at="33.76s" d={10} x={100} y={890} s={30} c={C.teal} italic>a structured bridge</Lbl>
      <Illus x={100} y={600} at="33.76s" />
    </>
  );
};
