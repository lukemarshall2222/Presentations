// Scenes for section 9: What verification buys: trust (S9-1 … S9-4)
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {starburst} from '@remotion/effects/starburst';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Sub, Fig, Bot, Log, lerp, clamp01, mix, txt, Draw} from '../motifs';

// S9-1: a long-exposure frame of circumstances brightening with watching (exposure)
const CIRC = ['calm', 'current', 'murk', 'storm', 'night', 'cold', 'deep', 'ice', 'shallow', 'kelp', 'wreck', 'silt'];
export const F27: React.FC = () => {
  const S = useS();
  const shrink = S.ease('s1', 18);
  const FX = 360, FY = 290, TW = 300, TH = 190;
  const FW = TW * 4, FH = TH * 3;
  const fail = (i: number) => i % 4 === 3;
  const w0 = S.at('6.92s'), w1 = S.at('11.92s');
  const dotT = (i: number) => w0 + ((w1 - w0) * i) / 11;
  const landed = Array.from({length: 12}, (_, i) => clamp01((S.f - dotT(i)) / 6));
  const seen = landed.reduce((a, b) => a + b, 0) / 12;
  const stops = -4 * (1 - seen);
  const fxOn = S.f >= w0 - 2 && S.f <= w1 + 8 && stops < -0.001;
  const open = S.ease('s1', 16);
  const known = S.ease('24.32s', 12);
  return (
    <>
      {/* the word trust, large, then a heading */}
      {S.on('2.96s') ? (
        <div style={{position: 'absolute', left: lerp(960 - 260, 100, shrink), top: lerp(380, 128, shrink), ...txt(lerp(170, 62, shrink), 800, C.green), opacity: S.ease('2.96s', 10), lineHeight: 1.08}}>trust</div>
      ) : null}
      {open > 0 ? (
        <div style={{position: 'absolute', left: FX - 10, top: FY - 10, width: FW + 20, height: FH + 20, borderRadius: 14, background: '#05070d', border: `3px solid ${C.line}`, opacity: open}}>
          <Fx x={10} y={10} w={FW} h={FH} effects={fxOn ? [exposure({stops: Math.max(-5, Math.min(0, stops))})] : []}>
            <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
              {CIRC.map((t, i) => {
                const c = i % 4, r = Math.floor(i / 4), x = c * TW, y = r * TH;
                const base = S.f < w0 ? 0.12 : 1; // before watching, the frame is almost black
                return (
                  <g key={t} opacity={base}>
                    <rect x={x + 3} y={y + 3} width={TW - 6} height={TH - 6} fill={['#1c2b52', '#1a3350', '#2a2c33', '#262a40', '#0f1430', '#1d3a52', '#101c3d', '#2c3a50', '#24456a', '#1b3a34', '#2b2a36', '#3a3428'][i]} />
                    <line x1={x + 3} y1={y + TH - 40} x2={x + TW - 3} y2={y + TH - 40} stroke="#4a5170" strokeWidth={3} />
                    <Sub x={x + TW / 2} y={y + TH / 2 + 6} s={0.9} c={fail(i) ? C.red : C.blue} r={fail(i) ? 28 : 0} />
                    {fail(i) ? <text x={x + TW / 2 + 70} y={y + TH / 2 - 20} fill={C.red} fontSize={34} fontWeight={800} fontFamily="sans-serif">✗</text> : null}
                    <text x={x + 14} y={y + 34} fill="#e6eaff" fontSize={26} fontWeight={700} fontFamily="Figtree, sans-serif">{t}</text>
                  </g>
                );
              })}
            </svg>
          </Fx>
        </div>
      ) : null}
      {/* the watching dots, outside the exposure layer */}
      <Svg>
        {landed.map((p, i) => p > 0 ? <circle key={i} cx={FX + (i % 4) * TW + TW - 26} cy={FY + Math.floor(i / 4) * TH + 26 - 30 * (1 - p)} r={10} fill={C.teal} opacity={p * (1 - 0.6 * S.ease('s2', 12))} /> : null)}
        {S.on('13.44s') ? <path d={`M${FX},${FY + FH + 16} L${FX},${FY + FH + 32} L${FX + 3 * TW - 10},${FY + FH + 32} L${FX + 3 * TW - 10},${FY + FH + 16}`} fill="none" stroke={C.green} strokeWidth={5} opacity={S.ease('13.44s', 12)} /> : null}
        {S.on('16.67s') ? <path d={`M${FX + 3 * TW + 10},${FY + FH + 16} L${FX + 3 * TW + 10},${FY + FH + 32} L${FX + FW},${FY + FH + 32} L${FX + FW},${FY + FH + 16}`} fill="none" stroke={C.red} strokeWidth={5} opacity={S.ease('16.67s', 12)} /> : null}
        {known > 0 ? [3, 7, 11].map(i => <g key={i} opacity={known}><rect x={FX + 3 * TW + 16} y={FY + Math.floor(i / 4) * TH + TH - 38} width={94} height={34} rx={8} fill={rgba(C.text, 0.15)} stroke={C.text} strokeWidth={2} /><text x={FX + 3 * TW + 63} y={FY + Math.floor(i / 4) * TH + TH - 13} textAnchor="middle" fill={C.text} fontSize={24} fontWeight={700} fontFamily="Figtree, sans-serif">known</text></g>) : null}
      </Svg>
      {open > 0 ? <div style={{position: 'absolute', left: FX + FW + 24, top: FY, opacity: open}}><Illus x={0} y={0} t="for example" /></div> : null}
      <Lb at="13.44s" x={FX} y={FY + FH + 40} w={3 * TW} s={34} c={C.green} center>{S.on('26.24s') ? 'justified trust' : 'trust'}</Lb>
      <Lb at="16.67s" x={FX + 3 * TW - 60} y={FY + FH + 40} w={TW + 120} s={34} c={C.red} center>{S.on('28.68s') ? 'justified distrust' : 'distrust'}</Lb>
      <Lb at="20.84s" x={0} y={FY + FH + 100} w={1920} s={34} c={C.slate} center it>it doesn't need to be perfect</Lb>
      <Lb at="6.92s" x={FX + FW + 24} y={FY + 60} s={28} c={C.teal} wt={600} out="s2">watching</Lb>
    </>
  );
};

// S9-2: one dive log filling every user's blank page (starburst)
export const F28: React.FC = () => {
  const S = useS();
  const CX = 960, CY = 600, RX = 650, RY = 320;
  const users = Array.from({length: 8}, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 8;
    return {x: CX + RX * Math.cos(a), y: CY + RY * Math.sin(a)};
  });
  const slowFill = S.lin('3.12s', 140);
  const fadePages = S.ease('s2', 14);
  const logIn = S.ease('8.96s', 14);
  const closed = S.ease('12.80s', 12) * (1 - S.ease('17.20s', 12));
  const b0 = S.at('17.20s'), b1 = S.at('19.20s');
  const burstOn = S.f >= b0 && S.f <= b1;
  const bo = burstOn ? Math.min(clamp01((S.f - b0) / 8), clamp01((b1 - S.f) / 10)) : 0;
  const copy = S.ease('17.20s', 20, 6);
  const LW = 380, LH = 300;
  return (
    <>
      <H color={C.teal} at="0.30s">The shortcut</H>
      {/* the burst, its own layer behind everything */}
      {burstOn ? (
        <Fx x={0} y={0} w={1920} h={1080} style={{opacity: 0.28 * bo, WebkitMaskImage: 'radial-gradient(ellipse 52% 48% at 50% 56%, black 30%, transparent 100%)', maskImage: 'radial-gradient(ellipse 52% 48% at 50% 56%, black 30%, transparent 100%)'}}
          effects={[starburst({rays: 16, colors: ['#3fd6c6', '#0a0f1f'], rotation: clamp01((S.f - b0) / (b1 - b0)) * 20, smoothness: 0.3, origin: [0.5, CY / 1080]})]}>
          <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        </Fx>
      ) : null}
      <Svg>
        {users.map((u, i) => {
          const o = S.ease('1.84s', 12, i * 2);
          return (
            <g key={i} opacity={o}>
              {burstOn ? <line x1={CX} y1={CY} x2={u.x} y2={u.y} stroke={C.teal} strokeWidth={3} opacity={0.7 * bo} /> : null}
              <Fig x={u.x - 70} y={u.y + 10} s={0.9} />
              {S.on('4.32s') && !S.on('s2', 14) ? (
                <g opacity={S.ease('4.32s', 10) * (1 - fadePages)}>
                  <circle cx={u.x - 70} cy={u.y - 70} r={16} fill="none" stroke={C.slate} strokeWidth={2.5} />
                  <line x1={u.x - 70} y1={u.y - 70} x2={u.x - 70 + 11 * Math.cos(S.f / 20)} y2={u.y - 70 + 11 * Math.sin(S.f / 20)} stroke={C.slate} strokeWidth={2.5} />
                </g>
              ) : null}
            </g>
          );
        })}
      </Svg>
      {users.map((u, i) => {
        const o = S.ease('1.84s', 12, i * 2);
        const pageO = lerp(lerp(1, 0.35, fadePages), 1, copy);
        const hand = clamp01(slowFill * 2 - (i % 3) * 0.1);
        return (
          <div key={i} style={{position: 'absolute', left: u.x - 30, top: u.y - 56, width: 210, height: 112, borderRadius: 8, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.teal, 0.5)}`, opacity: o * pageO, padding: '8px 12px', boxSizing: 'border-box'}}>
            {copy > 0 ? (
              <>
                <div style={{height: 8, width: `${80 * copy}%`, borderRadius: 4, background: rgba(C.teal, 0.6), marginBottom: 8}} />
                {S.on('18.96s') ? <div style={{...txt(24, 700, C.green)}}>when to rely</div> : null}
                {S.on('19.84s') ? <div style={{...txt(24, 700, C.red)}}>when not to</div> : null}
              </>
            ) : (
              <>
                {[0.9, 0.7, 0.8].map((w, k) => <div key={k} style={{height: 8, width: `${w * 100 * clamp01(hand * 3 - k)}%`, borderRadius: 4, background: rgba(C.slate, 0.55), marginTop: k ? 12 : 4}} />)}
              </>
            )}
          </div>
        );
      })}
      <Lb at="1.84s" x={CX - 200} y={CY - 30} w={400} s={30} c={C.slate} center wt={600} out="8.96s">every user, on their own</Lb>
      <Lb at="5.15s" x={CX - 200} y={CY + 20} w={400} s={28} c={C.dim} center wt={600} out="8.96s">the same entries, eight times</Lb>
      {/* the one dive log */}
      {logIn > 0 ? (
        <Log x={CX - LW / 2} y={CY - LH / 2} w={LW} h={LH} s={28} rowH={52} o={logIn} closed={closed} entries={['test', 'proof', 'simulation', 'field trial'].map((t, i) => ({t, p: S.lin('10.80s', 6, i * 4)}))} />
      ) : null}
      <Lb at="8.96s" x={CX - 200} y={CY + LH / 2 + 16} w={400} s={30} c={C.teal} center>gathered once</Lb>
      <Svg>
        {S.on('14.32s') ? <g opacity={S.ease('14.32s', 12)}><Sub x={CX + LW / 2 + 110} y={CY - 40} s={0.9} /></g> : null}
      </Svg>
      <In at="14.32s" x={CX + LW / 2 + 40} y={CY + 10} from="pop"><Pill c={C.teal} s={26}>trustworthy</Pill></In>
    </>
  );
};

// S9-3: a survey sweep painting the space green, red and amber
export const F29: React.FC = () => {
  const S = useS();
  const RX0 = 400, RY0 = 300, RW = 1100, RH = 560;
  const open = S.ease('3.92s', 18);
  const sweep = S.on('s3') ? 0.7 + 0.3 * S.ease('s3', S.at('13.96s') - S.at('s3') + 6)
    : S.on('s2') ? 0.4 + 0.3 * S.ease('s2', S.at('11.44s') - S.at('s2') + 6)
    : S.on('s1') ? 0.4 * S.ease('s1', S.at('8.72s') - S.at('s1') + 6) : 0;
  const vx = RX0 + RW * sweep;
  const shrink = S.ease('s4', 24);
  const wave = (y: number, x0: number, a: number) => x0 + a * Math.sin(y / 70);
  const ys = Array.from({length: 15}, (_, k) => RY0 + (RH * k) / 14);
  const gEdge = ys.map(y => `${wave(y, RX0 + 440, 40)},${y}`);
  const rEdge = ys.map(y => `${wave(y, RX0 + 770, 34)},${y}`);
  const green = `M${RX0},${RY0} L${gEdge.join(' L')} L${RX0},${RY0 + RH} Z`;
  const red = `M${gEdge.join(' L')} L${[...rEdge].reverse().join(' L')} Z`;
  const amber = `M${rEdge.join(' L')} L${RX0 + RW},${RY0 + RH} L${RX0 + RW},${RY0} Z`;
  const fanOn = S.on('s1') && !S.on('s3', 50);
  const LGX = 900, LGY = 470;
  return (
    <>
      <H color={C.green} at="0.30s">The trust map</H>
      {/* yes / no */}
      {S.on('2.32s') ? (
        <div style={{position: 'absolute', left: lerp(860, 100, open), top: lerp(500, 250, open), opacity: S.ease('2.32s', 10) * (1 - shrink), display: 'flex', gap: 14, alignItems: 'center', padding: '12px 20px', borderRadius: 14, border: `3px solid ${C.line}`, background: C.panel}}>
          <div style={{width: 30, height: 30, borderRadius: 15, background: C.green}} /><span style={{...txt(30, 700, C.text)}}>yes / no</span><div style={{width: 30, height: 30, borderRadius: 15, background: C.red}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${RX0}px ${RY0}px`, transform: `translate(${-260 * shrink}px, ${-20 * shrink}px) scale(${lerp(1, 0.6, shrink)})`}}>
        <Svg>
          {open > 0 ? (
            <g opacity={open}>
              <rect x={RX0} y={RY0} width={RW} height={RH} rx={8} fill="#070a16" stroke={C.line} strokeWidth={4} />
              <clipPath id="swept"><rect x={RX0} y={RY0} width={Math.max(0, vx - RX0)} height={RH} /></clipPath>
              <g clipPath="url(#swept)">
                <path d={green} fill={rgba(C.green, 0.4)} />
                <path d={red} fill={rgba(C.red, 0.4)} />
                <path d={amber} fill={rgba(C.amber, 0.4)} />
                {Array.from({length: 22}, (_, k) => <line key={k} x1={RX0 + k * 50} y1={RY0} x2={RX0 + k * 50} y2={RY0 + RH} stroke="#070a16" strokeWidth={2} opacity={0.5} />)}
              </g>
              {/* the survey vehicle and its sonar fan */}
              {S.on('s1') ? (
                <g>
                  {fanOn ? <path d={`M${vx},${RY0 - 10} L${vx - 40},${RY0 + RH} L${vx + 40},${RY0 + RH} Z`} fill={rgba(C.teal, 0.18)} stroke={rgba(C.teal, 0.5)} strokeWidth={2} /> : null}
                  <Sub x={vx} y={RY0 - 34} s={0.7} />
                </g>
              ) : null}
            </g>
          ) : null}
        </Svg>
        {open > 0 ? <>
          <div style={{position: 'absolute', left: RX0 + RW / 2 + 20, top: RY0 + RH + 14, width: 300, textAlign: 'left', ...txt(30, 600, C.dim), opacity: open * (1 - shrink)}}>conditions →</div>
          <div style={{position: 'absolute', left: RX0 - 150, top: RY0 + RH / 2 - 20, width: 130, textAlign: 'right', ...txt(30, 600, C.dim), opacity: open * (1 - shrink)}}>task ↑</div>
          <div style={{position: 'absolute', left: RX0, top: RY0 + RH + 14, ...txt(30, 700, C.text), opacity: open * (1 - shrink)}}>the space it works in</div>
        </> : null}
        <Lb at="8.72s" x={RX0 + 130} y={RY0 + 240} s={44} c={C.text} wt={800}>trust it</Lb>
        <Lb at="11.44s" x={RX0 + 560} y={RY0 + 240} s={44} c={C.text} wt={800}>don't</Lb>
        <Lb at="13.96s" x={RX0 + 800} y={RY0 + 90} s={40} c={C.text} wt={800}>it depends</Lb>
      </div>
      {S.on('17.36s') ? (
        <div style={{position: 'absolute', left: RX0 + RW - 230, top: RY0 + 300, opacity: S.ease('17.36s', 10) * (1 - shrink)}}>
          <Pill c={C.slate} s={28}>user</Pill>
          <svg width={60} height={40} style={{verticalAlign: 'middle', marginLeft: 10}}><path d="M6,34 A24,24 0 0 1 54,34" fill="none" stroke={C.slate} strokeWidth={4} /><line x1={30} y1={34} x2={42} y2={16} stroke={C.slate} strokeWidth={4} /></svg>
        </div>
      ) : null}
      <Lb at="17.36s" x={RX0 + RW + 16} y={RY0 + 370} w={380} s={28} c={C.slate} wt={600} wrap out="s4">how willing to trust it?</Lb>
      {open > 0 ? <div style={{position: 'absolute', left: RX0 + RW - 150, top: RY0 + RH + 18, opacity: open * (1 - shrink)}}><Illus x={0} y={0} /></div> : null}
      {/* folding every flaw back */}
      {S.on('s4') ? (
        <>
          <Lb at="19.12s" x={LGX} y={LGY - 100} s={32} c={C.slate} wt={700}>airlines and space agencies</Lb>
          <Log x={LGX} y={LGY} w={440} h={300} s={30} rowH={60} o={S.ease('s4', 14) * (1 - 0.0)} title="dive log" entries={[
            {t: S.on('26.32s') ? 'lesson: design flaw' : 'design flaw', p: S.ease('24.24s', 10), c: S.on('26.32s') ? C.teal : C.red, mark: S.on('26.32s') ? '' : '✗', mc: C.red},
            {t: S.on('26.32s', 6) ? 'lesson: incident' : 'incident', p: S.ease('25.12s', 10), c: S.on('26.32s', 6) ? C.teal : C.red, mark: S.on('26.32s', 6) ? '' : '✗', mc: C.red},
          ]} />
          <Svg>
            {S.on('27.52s') ? <path d={`M${LGX + 440},${LGY + 150} C${LGX + 600},${LGY + 150} ${LGX + 560},${LGY + 280} ${LGX + 670},${LGY + 280}`} fill="none" stroke={C.teal} strokeWidth={5} strokeDasharray="1200 1200" strokeDashoffset={1200 * (1 - S.ease('27.52s', 20))} /> : null}
            {S.on('27.52s', 12) ? <rect x={LGX + 680} y={LGY + 180} width={250} height={200} rx={16} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="14 10" opacity={S.ease('27.52s', 12, 12)} /> : null}
          </Svg>
          <Lb at="27.52s" d={12} x={LGX + 680} y={LGY + 400} w={250} s={30} c={C.blue} center>the next design</Lb>
        </>
      ) : null}
    </>
  );
};

// S9-4: hull rings thickening with the depth of trust needed
export const F30: React.FC = () => {
  const S = useS();
  const SX = 240, ST = 260, SB = 980;
  const scale = S.ease('1.60s', 22);
  const items = [
    {k: '3.76s', y: 360, x: 620, w: 4, wk: 0},
    {k: '5.20s', y: 560, x: 960, w: 12, wk: 0},
    {k: '7.12s', y: 820, x: 1340, w: 14, wk: 1},
  ];
  const thick = S.ease('9.28s', 20);
  const join = S.ease('15.92s', 18);
  const R = 110;
  return (
    <>
      <H color={C.green} at="0.30s">How much trust?</H>
      <Svg>
        <g opacity={scale}>
          <line x1={SX} y1={ST} x2={SX} y2={ST + (SB - ST) * scale} stroke={C.slate} strokeWidth={5} />
          {Array.from({length: 13}, (_, k) => {
            const y = ST + ((SB - ST) * k) / 12;
            return y <= ST + (SB - ST) * scale ? <line key={k} x1={SX} y1={y} x2={SX + (k % 3 === 0 ? 34 : 18)} y2={y} stroke={C.slate} strokeWidth={3} /> : null;
          })}
          <rect x={SX - 160} y={ST - 6} width={150} height={(SB - ST) * scale + 12} fill={rgba(C.blue, 0.05)} />
        </g>
        {items.map((it, i) => {
          const o = S.ease(it.k, 14);
          if (o <= 0) return null;
          const w = it.w + (it.wk ? 22 * thick : 0);
          return (
            <g key={i} opacity={o}>
              <circle cx={it.x} cy={it.y} r={R} fill="none" stroke={C.teal} strokeWidth={w} />
              {join > 0 ? <line x1={it.x - R - w / 2} y1={it.y} x2={lerp(it.x - R - w / 2, SX + 40, join)} y2={it.y} stroke={rgba(C.teal, 0.7)} strokeWidth={2.5} strokeDasharray="6 6" /> : null}
              {i === 0 ? <g transform={`translate(${it.x},${it.y}) rotate(-35)`}><rect x={-60} y={-9} width={95} height={18} rx={6} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} /><path d="M35,-20 a22,22 0 1 1 0,40 l0,-12 l12,0 l0,-16 l-12,0 Z" fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} /></g> : null}
              {i === 1 ? <g><rect x={it.x - 64} y={it.y - 48} width={128} height={96} rx={8} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} /><rect x={it.x - 64} y={it.y - 48} width={128} height={18} fill={rgba(C.slate, 0.4)} />{[0, 1, 2, 3].map(k => <line key={k} x1={it.x - 48} y1={it.y - 14 + k * 14} x2={it.x + 48 - (k % 2) * 20} y2={it.y - 14 + k * 14} stroke={C.slate} strokeWidth={3} />)}</g> : null}
              {i === 2 ? <Bot x={it.x} y={it.y + 16} s={1.3} box /> : null}
            </g>
          );
        })}
        {S.on('19.72s') ? <g opacity={S.ease('19.72s', 10)}><line x1={SX - 30} y1={700} x2={SX + 50} y2={700} stroke={C.violet} strokeWidth={8} strokeLinecap="round" /></g> : null}
      </Svg>
      <Lb at="1.60s" x={SX - 150} y={ST - 50} s={26} c={C.dim} wt={600}>shallow</Lb>
      <Lb at="1.60s" x={SX - 150} y={SB + 6} s={26} c={C.dim} wt={600}>deep</Lb>
      <Lb at="3.76s" x={620 + R + 30} y={340} s={32} c={C.text}>a wrench</Lb>
      <Lb at="5.20s" x={960 + R + 30} y={540} s={32} c={C.text}>a word processor</Lb>
      <Lb at="7.12s" x={1340 + R + 40} y={770} s={32} c={C.text}>a delivery robot</Lb>
      <In at="9.28s" x={1340 + R + 40} y={820} from="pop"><Pill c={C.amber} s={28}><span style={{fontFamily: MONO}}>30</span> minutes or less</Pill></In>
      <Lb at="12.48s" x={1300} y={300} s={36} c={C.teal}>ring walls: proof</Lb>
      <In at="13.52s" x={SX - 110} y={(ST + SB) / 2 + 110} from="left"><div style={{transform: 'rotate(-90deg)', transformOrigin: '0 0', ...txt(32, 800, C.text)}}>trust needed</div></In>
      <Lb at="19.72s" x={SX + 70} y={680} s={30} c={C.violet}>trust allowed</Lb>
      <div style={{position: 'absolute', left: 1640, top: 960}}><Illus x={0} y={0} at="1.60s" /></div>
    </>
  );
};
