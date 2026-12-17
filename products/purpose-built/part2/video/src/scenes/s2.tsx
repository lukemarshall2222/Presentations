// Scenes for section 2: Build it, or take it apart (S2-1, S2-2)
import React from 'react';
import {scale} from '@remotion/effects/scale';
import {paper} from '@remotion/effects/paper';
import {C, rgba, useS, Svg, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, Device, ChipIcon, txt, clamp01, lerp, win} from '../motifs';

const SH = {x: 140, y: 190, w: 1640, h: 760}; // the manuscript sheet (full frame)
const STAR = [960, 560];
const starPath = (cx: number, cy: number, r: number) => Array.from({length: 10}, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
  return `${i ? 'L' : 'M'}${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`;
}).join(' ') + ' Z';

// S2-1: the blank page scaled out around a small goal; a device broken like a chord into an arpeggio
export const F04: React.FC = () => {
  const S = useS();
  const sheet = S.ease('0.48s', 18);
  // scale effect window 12.48 .. 14.6 s: out to 3.4, hold on "huge.", back by 14.6
  const e0 = S.at('12.48s'), e1 = S.at('13.68s'), e2 = S.at('14.10s'), e3 = S.at('14.60s');
  const k = S.f < e0 || S.f > e3 ? 0 : S.f < e1 ? (S.f - e0) / (e1 - e0) : S.f < e2 ? 1 : 1 - (S.f - e2) / (e3 - e2);
  const sc = Math.max(1, 1 + 2.4 * k * k * (3 - 2 * k));
  const fxOn = S.f >= e0 && S.f <= e3;
  // after the effect, the sheet eases back to the left third
  const back = S.ease('14.60s', 20);
  const LS = lerp(1, 0.46, back), LX = lerp(0, 40, back), LY = lerp(0, 250, back);
  const mv = (x: number, y: number) => [LX + x * LS, LY + y * LS];
  const lines = S.ease('9.52s', 16);
  // decomposition
  const dev = S.ease('16.16s', 16);
  const brk = S.ease('20.48s', 12), arp = S.at('21.04s'), set = S.ease('22.48s', 18);
  const same = S.ease('32.20s', 24);
  const CX = 1440, CY = 520;
  const chord = [0, 1, 2, 3, 4].map(i => [CX - 75, CY + 120 - i * 62]);
  const arpeg = [0, 1, 2, 3, 4].map(i => [1110 + i * 130, 700 - i * 80]);
  const diag = [[1365, 360], [1215, 470], [1515, 470], [1215, 580], [1515, 580]];
  const slide = 70 * same;
  const bpos = (i: number) => {
    const a = clamp01((S.f - arp - i * 4) / 10);
    const x0 = lerp(chord[i][0], arpeg[i][0], a), y0 = lerp(chord[i][1], arpeg[i][1], a);
    return [lerp(x0, diag[i][0], set) - slide, lerp(y0, diag[i][1], set)];
  };
  const goalBoxes = [[680, 430], [1080, 640]];
  const gb = (i: number) => S.ease(i ? '11.44s' : '10.80s', 12);
  const [sx, sy] = mv(STAR[0], STAR[1]);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${LX + slide * back * 0}px, ${LY}px) scale(${LS})`}}>
        <Fx x={0} y={0} w={1920} h={1080} effects={fxOn ? [scale({scale: sc})] : []}>
          <div style={{position: 'absolute', left: SH.x, top: SH.y, width: SH.w, height: SH.h, opacity: sheet, borderRadius: 10, background: '#20242c', border: `3px solid ${rgba(C.dim, 0.35)}`}}>
            <svg width={SH.w} height={SH.h} style={{position: 'absolute', left: 0, top: 0}}>
              {[0, 1, 2, 3, 4, 5].map(st => [0, 1, 2, 3, 4].map(l => <line key={st + '-' + l} x1={50} x2={SH.w - 50} y1={60 + st * 122 + l * 13} y2={60 + st * 122 + l * 13} stroke={rgba(C.dim, 0.28)} strokeWidth={2} />))}
            </svg>
          </div>
        </Fx>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', transform: `translateX(${slide / LS * back}px)`}}>
          {goalBoxes.map(([x, y], i) => (
            <g key={i}>
              <Draw d={`M${STAR[0]},${STAR[1]} L${x + 70},${y + 30}`} p={clamp01(lines * 1.6 - i * 0.5)} c={C.blue} w={3} len={500} />
              {gb(i) > 0 ? <rect x={x} y={y} width={140} height={60} rx={10} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} opacity={gb(i)} transform={`translate(${x + 70},${y + 30}) scale(${0.7 + 0.3 * gb(i)}) translate(${-x - 70},${-y - 30})`} /> : null}
            </g>
          ))}
          {S.on('6.72s') ? <path d={starPath(STAR[0], STAR[1], 30)} fill={C.gold} opacity={S.ease('6.72s', 12)} /> : null}
          {same > 0 ? <rect x={620} y={400} width={620} height={330} rx={70} fill="none" stroke={C.dim} strokeWidth={4 / LS} strokeDasharray="14 12" opacity={same} /> : null}
        </svg>
      </div>
      <Lb at="3.36s" x={lerp(SH.x + 30, LX + (SH.x + 20) * LS, back)} y={lerp(SH.y + 20, LY + SH.y * LS - 56, back)} s={40} c={C.text}>composition</Lb>
      {S.on('6.72s') ? <div style={{position: 'absolute', left: sx + slide * back - 60, top: sy + lerp(40, 26, back), width: 120, textAlign: 'center', ...txt(lerp(32, 28, back), 700, C.gold), opacity: S.ease('6.72s', 12) * (fxOn ? 1 - k : 1)}}>goal</div> : null}
      {/* decomposition, after the sheet has moved */}
      {dev > 0 ? (
        <>
          <Svg>
            {brk < 1 ? <Device x={CX} y={CY} s={0.9} o={dev * (1 - brk)} pic={1} line={1} /> : null}
            {set > 0 ? [[0, 1], [0, 2], [1, 3], [2, 4], [1, 2]].map(([a, b], i) => {
              const [ax, ay] = bpos(a), [bx, by] = bpos(b);
              return <line key={i} x1={ax + 75} y1={ay + 28} x2={bx + 75} y2={by + 28} stroke={rgba(C.blue, 0.7)} strokeWidth={3} opacity={set} />;
            }) : null}
            {same > 0 ? <rect x={1150 - slide} y={334} width={590} height={314} rx={70} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="14 12" opacity={same} /> : null}
          </Svg>
          {brk > 0 ? [0, 1, 2, 3, 4].map(i => {
            const [x, y] = bpos(i);
            return <div key={i} style={{position: 'absolute', left: x, top: y, width: 150, height: 56, borderRadius: 10, background: rgba(C.blue, 0.25), border: `4px solid ${C.blue}`, opacity: brk, boxSizing: 'border-box'}} />;
          }) : null}
          <Lb at="16.16s" x={1180} y={230} w={560} s={40} c={C.text} center>decomposition</Lb>
        </>
      ) : null}
      <In at="26.72s" x={1110} y={760} w={700}><div style={{display: 'flex', gap: 16, justifyContent: 'center'}}>
        <Pill c={C.dim} s={28}>close deadline</Pill>
        {S.on('27.92s') ? <Pill c={C.dim} s={28} style={{opacity: S.ease('27.92s', 10)}}>lots of code</Pill> : null}
        {S.on('29.32s') ? <Pill c={C.dim} s={28} style={{opacity: S.ease('29.32s', 10)}}>little documentation</Pill> : null}
      </div></In>
      <Lb at="32.20s" x={0} y={880} w={1920} s={36} c={C.text} center>either way: the same sketches</Lb>
      <Illus x={1660} y={940} at="32.20s" />
    </>
  );
};

// S2-2: a sketch on plain paper; a player's part beside the full score; a condensed score unfolding
const wob = (x: number, y: number, w: number, h: number, a: number, seed: number) => {
  const j = (i: number) => a * Math.sin(seed * 3.1 + i * 1.7) * 6;
  return `M${x + j(1)},${y + j(2)} Q${x + w / 2 + j(3)},${y - j(4)} ${x + w + j(5)},${y + j(6)} Q${x + w + j(7) * 1.2},${y + h / 2} ${x + w + j(8)},${y + h + j(9)} Q${x + w / 2 + j(10)},${y + h + j(11)} ${x + j(12)},${y + h + j(13)} Q${x - j(14)},${y + h / 2} ${x + j(1)},${y + j(2)} Z`;
};
export const F05: React.FC = () => {
  const S = useS();
  const sk = S.ease('0.96s', 26);
  const rough = S.ease('6.80s', 14);
  const clear = S.ease('28.32s', 14);
  // paper window 9.36 .. 14.4 s
  const pa = win(S.f, S.at('9.36s'), S.at('9.36s') + 15, S.at('13.90s'), S.at('14.40s'));
  const pOn = pa > 0;
  const wrong = S.ease('12.00s', 10), again = S.ease('13.68s', 14);
  const local = S.ease('16.16s', 16), glob = S.ease('18.00s', 18), fits = S.ease('20.88s', 14);
  const fold = S.ease('23.60s', 18), expand = S.ease('25.44s', 22);
  const up = S.ease('29.36s', 20), td = S.ease('32.24s', 20);
  // full score: 7 rows of boxes
  const GX = 960, GY = 200, GW = 470, RH = 96;
  const rows = [3, 4, 2, 4, 3, 3, 2];
  const rowY = (r: number) => {
    // rows 3..5 fold into row 3 on "bundle"
    if (r >= 3 && r <= 5) return GY + 40 + 3 * RH + (r - 3) * RH * (1 - fold);
    if (r === 6) return GY + 40 + lerp(6, 4, fold) * RH;
    return GY + 40 + r * RH;
  };
  const sheetO = 1 - clear;
  return (
    <>
      {/* the sketch on its sheet */}
      {sheetO > 0 ? (
        <Fx x={100} y={200} w={720} h={430} effects={pOn ? [paper({amount: clamp01(pa * 0.9), colorFront: '#4a515f', colorBack: '#2c313b', roughness: 0.5, fiber: 0.35, crumples: 0.15, folds: 0.2, foldCount: 3, drops: 0.1, contrast: 0.3, scale: 0.6, seed: 6})] : []} style={{opacity: sk > 0 ? Math.min(1, sk * 2) * sheetO : 0}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#262b35', border: `3px solid ${rgba(C.dim, 0.4)}`}}>
            <svg width={720} height={430} style={{position: 'absolute', left: 0, top: 0}}>
              <Draw d={wob(70, 70, 170, 90, rough, 1)} p={sk} c={rgba(C.text, 0.8)} w={4} len={800} />
              <Draw d={wob(300, 70, 170, 90, rough, 2)} p={sk} c={rgba(C.text, 0.8)} w={4} len={800} o={1 - 0.6 * wrong} />
              <Draw d={wob(180, 260, 200, 90, rough, 3)} p={sk} c={rgba(C.text, 0.8)} w={4} len={800} />
              <Draw d={`M155,160 L240,260 M385,160 L320,260`} p={sk} c={rgba(C.text, 0.6)} w={3} len={500} />
              {wrong > 0 ? <path d="M310,80 L460,150 M460,80 L310,150" stroke={C.red} strokeWidth={6} strokeLinecap="round" strokeDasharray="200 200" strokeDashoffset={200 * (1 - wrong)} /> : null}
              <Draw d={wob(500, 50, 200, 120, rough, 4)} p={again} c={rgba(C.text, 0.85)} w={4} len={900} />
              <Draw d={`M470,110 L500,110`} p={again} c={rgba(C.text, 0.6)} w={3} len={60} />
            </svg>
          </div>
        </Fx>
      ) : null}
      <Svg style={{opacity: sheetO}}>
        {S.on('5.44s') ? <g opacity={S.ease('5.44s', 12)}>
          <line x1={40} y1={415} x2={92} y2={415} stroke={C.gold} strokeWidth={4} strokeDasharray="8 8" />
          <path d="M80,405 L94,415 L80,425" fill="none" stroke={C.gold} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Lb at="0.96s" x={100} y={650} w={720} s={34} c={C.text} center out="28.32s">a sketch, not documentation</Lb>
      <Lb at="5.44s" x={100} y={700} w={720} s={28} c={C.gold} center wt={600} out="28.32s">looked at from one side</Lb>
      <Lb at="9.36s" x={100} y={748} w={720} s={28} c={C.dim} center wt={600} out="28.32s">pencil and paper are fine</Lb>
      {/* local: one player's part */}
      {local > 0 && sheetO > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 830, width: 720, height: 96, opacity: local * sheetO, transform: `translateX(${(1 - local) * 40}px)`, borderRadius: 10, background: rgba(C.panel2, 0.9), border: `3px solid ${rgba(C.dim, 0.5)}`}}>
          <svg width={720} height={96} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={20} y1={48} x2={700} y2={48} stroke={rgba(C.dim, 0.4)} strokeWidth={2} />
            {[0, 1, 2, 3].map(i => <rect key={i} x={40 + i * 170} y={22} width={130} height={52} rx={8} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={3} />)}
          </svg>
        </div>
      ) : null}
      <Lb at="16.16s" x={100} y={936} w={720} s={28} c={C.blue} center out="28.32s">local: your piece</Lb>
      {/* global: the full score */}
      {glob > 0 && sheetO > 0 ? (
        <div style={{position: 'absolute', left: GX, top: GY, width: GW, height: 780, opacity: glob * sheetO, transform: `translateY(${(1 - glob) * 30}px)`, borderRadius: 12, background: rgba(C.panel2, 0.9), border: `3px solid ${rgba(C.dim, 0.5)}`}}>
          <svg width={GW} height={780} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {rows.map((n, r) => {
              const y = rowY(r) - GY;
              const ghost = r >= 4 && r <= 5 ? 1 - fold : 1;
              return (
                <g key={r} opacity={ghost}>
                  <line x1={18} y1={y + 26} x2={GW - 18} y2={y + 26} stroke={rgba(C.dim, 0.35)} strokeWidth={2} />
                  {Array.from({length: r === 2 ? 4 : n}, (_, i) => <rect key={i} x={30 + i * 106} y={y + 4} width={84} height={44} rx={7} fill={rgba(r === 2 ? C.blue : C.slate, 0.2)} stroke={r === 2 ? C.blue : C.slate} strokeWidth={3} />)}
                </g>
              );
            })}
            {fits > 0 ? <rect x={14} y={rowY(2) - GY - 8} width={GW - 28} height={68} rx={10} fill="none" stroke={C.gold} strokeWidth={5} opacity={fits} /> : null}
            {fold > 0.6 ? <g opacity={clamp01((fold - 0.6) * 3) * (1 - 0.4 * expand)}>
              <circle cx={GW - 34} cy={rowY(3) - GY + 26} r={22} fill={C.bg} stroke={C.gold} strokeWidth={4} />
              <text x={GW - 34} y={rowY(3) - GY + 37} textAnchor="middle" fill={C.gold} fontSize={32} fontWeight={800} fontFamily="sans-serif">+</text>
            </g> : null}
          </svg>
        </div>
      ) : null}
      <Lb at="18.00s" x={GX} y={GY - 56} w={GW} s={28} c={C.text} center out="28.32s">global: the whole product</Lb>
      {/* the bundle unfolds onto its own sheet */}
      {expand > 0 && sheetO > 0 ? (
        <div style={{position: 'absolute', left: 1480, top: 420, width: 360, height: 330, opacity: expand * sheetO, transform: `scale(${0.6 + 0.4 * expand})`, transformOrigin: '0 30%', borderRadius: 12, background: rgba(C.panel2, 0.9), border: `3px solid ${rgba(C.gold, 0.6)}`}}>
          <svg width={360} height={330} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2].map(r => (
              <g key={r} opacity={clamp01(expand * 3 - r)}>
                <line x1={16} y1={70 + r * 96} x2={344} y2={70 + r * 96} stroke={rgba(C.dim, 0.35)} strokeWidth={2} />
                {Array.from({length: [4, 3, 3][r]}, (_, i) => <rect key={i} x={24 + i * 82} y={48 + r * 96} width={66} height={44} rx={7} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />)}
              </g>
            ))}
          </svg>
        </div>
      ) : null}
      {expand > 0 && sheetO > 0 ? <Svg style={{opacity: sheetO}}><Draw d={`M${GX + GW - 10},${rowY(3) + 26} C${GX + GW + 40},${rowY(3) + 26} 1440,560 1480,560`} p={expand} c={C.gold} w={3} dash="8 8" /></Svg> : null}
      <Lb at="21.84s" x={1480} y={300} w={380} s={28} c={C.gold} wt={600} out="28.32s" wrap>too busy? bundle boxes, expand them on their own sheet</Lb>
      {/* s4: start from the hardware */}
      {clear > 0 ? (
        <Svg>
          <g opacity={clear}>
            <ChipIcon x={960} y={850} w={260} h={120} dash fill={0.06} />
            <text x={960} y={872} textAnchor="middle" fill={C.gold} fontSize={64} fontWeight={800} fontFamily="sans-serif">?</text>
          </g>
          {up > 0 ? <g>
            <line x1={960} y1={770} x2={960} y2={770 - 420 * up} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
            <path d={`M940,${790 - 420 * up} L960,${770 - 420 * up} L980,${790 - 420 * up}`} fill="none" stroke={C.text} strokeWidth={6} strokeLinecap="round" opacity={up} />
          </g> : null}
          {td > 0 ? <g opacity={0.5}>
            <line x1={1300} y1={230} x2={1300} y2={230 + 360 * td} stroke={C.dim} strokeWidth={5} strokeDasharray="12 10" />
            <path d={`M1282,${212 + 360 * td} L1300,${230 + 360 * td} L1318,${212 + 360 * td}`} fill="none" stroke={C.dim} strokeWidth={5} opacity={td} />
          </g> : null}
        </Svg>
      ) : null}
      <Lb at="29.36s" x={990} y={420} s={36} c={C.text}>work up</Lb>
      <Lb at="32.24s" x={1330} y={380} s={30} c={C.dim} wt={600}>top-down works too</Lb>
      <Lb at="37.84s" x={560} y={940} w={800} s={32} c={C.slate} center>some processor that does what you need</Lb>
    </>
  );
};
