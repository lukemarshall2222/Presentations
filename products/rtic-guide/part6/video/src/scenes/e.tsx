// Chapter 6: From version one to version two (S0601, S0602, S0603, S0604).
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {getLength, getPointAtLength} from '@remotion/paths';
import {interpolateColors} from 'remotion';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {P, Fx, Src, CodePane, TaskChip, Badge, lerp, clamp01} from '../terminal';
import {V} from '../values';

// ================================================================ S0601 Four compartments
const CUBES = [
  {cue: 's1', t: `stable Rust ${V.rust_stable}`, line: `1 · stable Rust ≥ ${V.rust_stable} (v2.1.0)`},
  {cue: 's2', t: 'monotonics', line: '2 · monotonics → rtic-time, rtic-monotonics'},
  {cue: 's3', t: 'async tasks', line: '3 · software tasks: async'},
  {cue: 's4', t: 'rtic-sync', line: '4 · rtic-sync'},
];
export const S0601: React.FC = () => {
  const S = useS();
  const HX = 820, HY = 380, HW = 960, HH = 400;
  const half = S.ease('s4', 26, 50);
  return (
    <>
      <H at={0} color={P.v2}>Four compartments</H>
      {/* the holdall */}
      <In at="bag" x={HX} y={HY} w={HW} h={HH + 60} from="up">
        <svg width={HW} height={HH + 60} style={{position: 'absolute'}}>
          <path d={`M40,80 Q40,40 90,40 L${HW - 90},40 Q${HW - 40},40 ${HW - 40},80 L${HW - 20},${HH} Q${HW - 20},${HH + 30} ${HW - 60},${HH + 30} L60,${HH + 30} Q20,${HH + 30} 20,${HH} Z`} fill="#2b2f36" stroke="#4a515a" strokeWidth={5} />
          <path d={`M300,40 Q${HW / 2},-60 ${HW - 300},40`} fill="none" stroke="#4a515a" strokeWidth={16} strokeLinecap="round" />
          <rect x={60} y={70} width={HW - 120} height={HH - 60} rx={20} fill="#1a1d22" />
          <line x1={60} y1={58} x2={60 + (HW - 120) * half} y2={58} stroke="#c9ced4" strokeWidth={8} strokeDasharray="4 4" />
        </svg>
        <div style={{position: 'absolute', right: -30, top: 90, transform: 'rotate(8deg)', background: P.paper, borderRadius: 8, padding: '8px 16px', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: P.ink, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>v1 → v2</div>
      </In>
      {CUBES.map((c, i) => {
        const col = interpolateColors(i / 3, [0, 1], [P.v1, P.v2]);
        const zip = S.ease(c.cue, 16, 4);
        const fly = S.ease(c.cue, 30, 24);
        const sx = 120 + (i % 2) * 300, sy = 330 + Math.floor(i / 2) * 270;
        const tx = HX + 80 + i * 205, ty = HY + 100;
        const x = lerp(sx, tx, fly), y = lerp(sy, ty, fly) - Math.sin(fly * Math.PI) * 120;
        return <In key={i} at="bag" d={6 + i * 5} x={x} y={y} w={190} h={210} from="pop">
          <div style={{position: 'relative', width: 190, height: 210, borderRadius: 22, background: col, border: '4px solid rgba(255,255,255,0.3)', boxShadow: '0 12px 24px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 12, top: 14, height: 6, width: 166 * zip, background: '#f1ece0', borderRadius: 3}} />
            <div style={{position: 'absolute', left: 14, top: 8, width: 18, height: 18, borderRadius: 9, background: '#f1ece0', transform: `translateX(${148 * zip}px)`}} />
            <div style={{position: 'absolute', left: 0, top: 40, width: 190, textAlign: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 800, color: 'rgba(13,17,23,0.55)'}}>{i + 1}</div>
            {zip > 0.5 ? <div style={{position: 'absolute', left: 10, right: 10, bottom: 18, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 900, color: '#0d1117', background: 'rgba(241,236,224,0.85)', borderRadius: 8, padding: '4px 4px'}}>{c.t}</div> : null}
          </div>
        </In>;
      })}
      <div style={{position: 'absolute', left: 120, top: 860, width: 1700, display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 6}}>
        {CUBES.map(c => <div key={c.cue} style={{opacity: S.on(c.cue) ? S.lin(c.cue, 10) : 0, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>{c.line}</div>)}
      </div>
      <Src at="bag" d={20}>Migrating from v1.0.x to v2.0.0</Src>
    </>
  );
};

// ================================================================ S0602 Spawned later, or waiting
export const S0602: React.FC = () => {
  const S = useS();
  const t = S.on('gone') ? (S.f - S.at('gone', 4)) / 30 : 0;
  const FX = 460, FY = 250, FW = 1000, FH = 540;
  const glassFx = [shatter({time: Math.max(0, t), pattern: 'bricks', center: [0.5, 0.45], origin: [0.5, 0.45], strength: 5, gravity: 6, repetitions: 9, seed: 3, rotationSpeed: 0.4})];
  const gone = t > 3.2;
  const btn = (k: string) => S.on(k) ? 1 : 0;
  return (
    <>
      <H at={0} color={P.v2}>Spawned later, or waiting</H>
      {/* behind the glass: the self-service panel */}
      <div style={{position: 'absolute', left: FX + 30, top: FY + 30, width: FW - 60, height: FH - 60, borderRadius: 16, background: 'linear-gradient(180deg, #1f6f74, #154e52)', boxShadow: 'inset 0 0 0 4px #5fd3da'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 36, display: 'flex', justifyContent: 'center', gap: 30}}>
          {['rtic-time', 'rtic-monotonics'].map(n => <div key={n} style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: '#0d2a2c', background: '#bff3f5', borderRadius: 10, padding: '8px 20px', opacity: S.on('crates') ? 1 : 0.4}}>{n}</div>)}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', gap: 70}}>
          {[['delay', 'delay'], ['delay_until', 'until']].map(([n, k]) => <div key={n} style={{width: 330, height: 150, borderRadius: 75, background: btn(k) ? P.v2 : '#123a3d', border: `6px solid ${btn(k) ? '#e8feff' : '#2f6a6e'}`, boxShadow: btn(k) ? `0 0 40px ${P.v2}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: btn(k) ? '#0d2a2c' : '#7fb6b9'}}>{n}</div>)}
        </div>
      </div>
      {/* the glass, on its own layer, so the pieces don't take the panel with them */}
      {!gone ? <Fx x={FX + 30} y={FY + 30} w={FW - 60} h={FH - 60} effects={S.on('gone') ? glassFx : []}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(58,48,70,0.97), rgba(40,34,52,0.97))'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.14), transparent 35%, transparent 70%, rgba(255,255,255,0.08))'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 30, fontStyle: 'italic', color: '#d9c38a', letterSpacing: 4}}>TICKETS · SERVICES</div>
        {['#[monotonic]', 'spawn_after', 'spawn_at'].map((w, i) => <div key={w} style={{position: 'absolute', left: 0, right: 0, top: 150 + i * 90, textAlign: 'center', fontFamily: MONO, fontSize: 56, fontWeight: 800, color: '#e8c25a', textShadow: '0 2px 0 #8a6a12, 0 0 18px rgba(232,194,90,0.35)'}}>{w}</div>)}
      </Fx> : null}
      {/* the mauve frame */}
      <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, borderRadius: 22, border: `30px solid ${P.v1}`, boxSizing: 'border-box', boxShadow: '0 24px 60px rgba(0,0,0,0.6), inset 0 0 0 4px rgba(0,0,0,0.25)'}} />
      <div style={{position: 'absolute', left: FX + FW / 2 - 60, top: FY - 18, background: gone ? P.v2 : '#5a4656', color: gone ? '#0d2a2c' : '#f1e6ee', fontFamily: FONT, fontWeight: 900, fontSize: 24, borderRadius: 8, padding: '4px 16px'}}>{gone ? 'v2' : 'v1'}</div>
      <div style={{position: 'absolute', left: 120, top: 830, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.5}}>
        <div><span style={{color: P.v1}}>v1:</span> <span style={{fontFamily: MONO}}>#[monotonic], spawn_after, spawn_at</span></div>
        {S.on('crates') ? <div style={{opacity: S.lin('crates', 10)}}><span style={{color: P.v2}}>v2:</span> <span style={{fontFamily: MONO}}>rtic-time + rtic-monotonics, delay, delay_until</span></div> : null}
      </div>
      <Src at="win" d={20} x={1300} y={984}>Migrating: rtic-monotonics</Src>
    </>
  );
};

// ================================================================ S0603 A loop that never leaves
const ROAD = 'M 300 820 L 780 820 Q 900 820 900 700 L 900 420 Q 900 300 780 300 L 260 300 Q 140 300 140 420 L 140 700 Q 140 820 260 820 Z';
const RL = getLength(ROAD);
const STOP = 40 / RL; // the stop sits a little past the path's start
export const S0603: React.FC = () => {
  const S = useS();
  const lap = (k: string, d = 0, dur = 90) => interpolate(S.f, [S.at(k, d), S.at(k, d) + dur], [0, 1], {...CL, easing: (x: number) => x * x * (3 - 2 * x)});
  const lap1 = Math.min(90, S.at('wait') - S.at('loop') - 4);
  const lap2 = Math.max(40, Math.min(90, S.at('lock') - S.at('got') - 14));
  let u = 0;
  if (S.on('loop')) u = lap('loop', 0, lap1);
  if (S.on('got', 10)) u = lap('got', 10, lap2);
  if (S.on('lock', 6)) u = lap('lock', 6, 100);
  const driving = (S.on('loop') && !S.on('wait')) || (S.on('got', 10) && u < 1) || (S.on('lock', 6) && u < 1);
  const pos = getPointAtLength(ROAD, ((STOP + u) % 1) * RL);
  const next = getPointAtLength(ROAD, ((STOP + u + 0.002) % 1) * RL);
  const ang = Math.atan2(next.y - pos.y, next.x - pos.x) * 180 / Math.PI;
  const parcel = S.on('wait', 30) && !S.on('got', 8);
  const lightOn = driving || (S.on('got') && !S.on('lock', 112));
  const badge = S.on('lock', 6) && u < 1;
  const handed = S.on('lock', 106);
  const others = S.on('wait') && !S.on('got') ? (S.f - S.at('wait')) : -1;
  const hl = [{at: 'loop', a: 3, b: 3}, {at: 'wait', a: 4, b: 4}, {at: 'got', a: 5, b: 5}, {at: 'lock', d: 106, a: 4, b: 4}];
  return (
    <>
      <H at={0} color={P.v2}>A loop that never leaves</H>
      <In at="bus" x={0} y={0} w={1920} h={1080} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <path d={ROAD} fill="none" stroke="#2c333b" strokeWidth={70} strokeLinejoin="round" />
          <path d={ROAD} fill="none" stroke="#e7e2d0" strokeWidth={3} strokeDasharray="22 22" opacity={0.5} />
          <line x1={110} y1={240} x2={960} y2={240} stroke="#232a31" strokeWidth={30} />
          {others >= 0 ? [0, 1].map(k => { const x = 110 + ((others * 6 + k * 420) % 850); return <g key={k}><rect x={x} y={226} width={46} height={28} rx={8} fill={k ? P.C : P.B} /><text x={x + 23} y={247} textAnchor="middle" fill="#0d1117" fontFamily={FONT} fontWeight={900} fontSize={18}>{k ? 'C' : 'B'}</text></g>; }) : null}
          {/* the stop */}
          <rect x={300} y={862} width={250} height={46} rx={10} fill="#1f2a36" stroke={P.v2} strokeWidth={3} />
          <text x={425} y={894} textAnchor="middle" fill={P.v2} fontFamily={MONO} fontWeight={800} fontSize={24}>recv().await</text>
          <line x1={340} y1={862} x2={340} y2={845} stroke={P.v2} strokeWidth={4} />
          {parcel ? <rect x={480} y={800 - (1 - clamp01((S.f - S.at('wait', 30)) / 12)) * 60} width={34} height={30} rx={4} fill="#c8955a" stroke="#6b4a22" strokeWidth={2} /> : null}
          {/* the bus */}
          <g transform={`translate(${pos.x},${pos.y}) rotate(${ang})`}>
            <rect x={-62} y={-26} width={124} height={52} rx={14} fill={P.v2} stroke="#e8feff" strokeWidth={3} />
            {[-36, -12, 12].map(x => <rect key={x} x={x} y={-18} width={18} height={14} rx={3} fill="#0d2a2c" />)}
            <rect x={-20} y={-6} width={40} height={12} rx={6} fill={lightOn ? '#fff6c8' : '#46585a'} />
          </g>
        </svg>
        {badge ? <div style={{position: 'absolute', left: pos.x - 22, top: pos.y - 70}}><Badge s={0.65} /></div> : null}
        {handed ? <div style={{position: 'absolute', left: 560, top: 880 - 20 * S.lin('lock', 12, 106), opacity: 1 - S.lin('lock', 20, 130)}}><Badge s={0.65} /></div> : null}
        {S.on('wait', 6) && !S.on('got') ? <div style={{position: 'absolute', left: pos.x - 60, top: pos.y - 90, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.dim}}>waiting</div> : null}
        {others >= 0 ? <div style={{position: 'absolute', left: 980, top: 226, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.dim}}>others run</div> : null}
      </In>
      <CodePane x={960} y={300} w={900} s={17} lines={V.listings.run_forever} title="a task that runs forever" hl={hl} edge={P.v2} />
      <In at="bus" d={30} x={960} y={560} w={900} from="fade">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>no return needed, <span style={{color: P.v2}}>if the loop awaits</span></div>
      </In>
      <Src at="bus" d={20}>Migrating: software tasks must now be async</Src>
    </>
  );
};

// ================================================================ S0604 Taking turns and passing things
export const S0604: React.FC = () => {
  const S = useS();
  // the photo booth: one at a time; the queue never pushes
  const period = 66, LAST = 1;
  const t0 = S.at('arb', 10);
  const tt = Math.max(0, S.f - t0);
  const cyc = S.on('arb', 10) ? Math.min(LAST, Math.floor(tt / period)) : -1;
  const ph = cyc < 0 ? 0 : cyc === LAST ? Math.min(0.55, (tt - LAST * period) / period) : (tt % period) / period;
  const queue = ['A', 'B', 'C'];
  const BX = 380, BY = 360;
  const curtain = ph > 0.25 && ph < 0.7 ? 1 : 0;
  // the left-luggage counter
  const ch = S.on('chan') ? S.f - S.at('chan', 6) : -1;
  const nn = S.on('non') ? S.f - S.at('non', 6) : -1;
  return (
    <>
      <H at={0} color={P.v2}>Taking turns and passing things</H>
      <In at="both" x={140} y={250} w={800} from="up">
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: P.v2}}>Arbiter</div>
      </In>
      <In at="both" d={8} x={1040} y={250} w={800} from="up">
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: P.v2}}>Channel</div>
      </In>
      {/* booth */}
      <In at="both" x={0} y={0} w={1920} h={1080} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <rect x={BX} y={BY} width={300} height={420} rx={12} fill="#2b3440" stroke="#59636d" strokeWidth={4} />
          <rect x={BX} y={BY} width={300} height={60} rx={12} fill="#3b4655" />
          <text x={BX + 150} y={BY + 42} textAnchor="middle" fill="#f6d36b" fontFamily={FONT} fontWeight={900} fontSize={28}>PHOTOS</text>
          <rect x={BX + 30} y={BY + 80} width={170} height={300} fill="#141a20" />
          <rect x={BX + 30} y={BY + 80} width={170 * (curtain ? 1 : 0.22)} height={300} fill="#8a2f3c" />
          <rect x={BX + 230} y={BY + 200} width={50} height={8} fill="#0b0f13" />
          {cyc >= 0 && ph > 0.6 ? <rect x={BX + 238} y={BY + 208} width={34} height={Math.min(90, (ph - 0.6) * 500)} fill="#f1ece0" stroke="#59636d" /> : null}
        </svg>
        {queue.map((q, j) => {
          let left = 0, top = 840, o = 1;
          if (j > cyc) {
            const entered = cyc + 1, e = cyc < 0 ? 1 : clamp01(ph / 0.2);
            const slot = lerp(j - Math.max(0, entered - 1), j - entered, e);
            left = 300 - slot * 95;
          } else if (j === cyc && ph < 0.75) {
            const p = clamp01(ph / 0.15);
            left = lerp(300, BX + 70, p); top = lerp(840, BY + 210, p); o = curtain ? 0 : 1;
          } else if (j === cyc) {
            const p = clamp01((ph - 0.75) / 0.2);
            left = lerp(BX + 70, BX + 420, p); top = lerp(BY + 210, 840, p); o = 1 - clamp01((ph - 0.9) / 0.1);
          } else o = 0;
          return <div key={q} style={{position: 'absolute', left, top, opacity: o}}><TaskChip t={q} s={1.3} /></div>;
        })}
        {/* counter */}
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <rect x={1100} y={360} width={620} height={200} fill="#2b3440" stroke="#59636d" strokeWidth={4} />
          <rect x={1130} y={390} width={560} height={14} fill="#59636d" />
          <rect x={1080} y={560} width={660} height={40} fill="#4a3a2e" />
          <text x={1410} y={470} textAnchor="middle" fill="#cfd6dd" fontFamily={FONT} fontWeight={800} fontSize={28}>LEFT LUGGAGE</text>
        </svg>
        {(() => {
          const out: React.ReactNode[] = [];
          if (ch >= 0) {
            const bIn = clamp01(ch / 20), handed = ch > 26, aIn = clamp01((ch - 50) / 20), coll = ch > 76;
            out.push(<div key="b" style={{position: 'absolute', left: lerp(1000, 1180, bIn) - (handed ? clamp01((ch - 30) / 20) * 200 : 0), top: 640}}><TaskChip t="B" s={1.3} /></div>);
            if (!coll) out.push(<div key="p" style={{position: 'absolute', left: handed ? 1420 : lerp(1040, 1220, bIn), top: handed ? 506 : 610, width: 40, height: 34, borderRadius: 4, background: '#c8955a', border: '2px solid #6b4a22'}} />);
            if (handed) out.push(<div key="tag" style={{position: 'absolute', left: lerp(1180, 1000, clamp01((ch - 30) / 20)) + 70, top: 630, fontFamily: MONO, fontSize: 18, fontWeight: 800, color: P.ink, background: P.paper, borderRadius: 4, padding: '1px 6px', opacity: coll ? 0 : 1}}>#7</div>);
            if (ch > 50) out.push(<div key="a" style={{position: 'absolute', left: lerp(1820, 1460, aIn) + (coll ? clamp01((ch - 80) / 20) * 300 : 0), top: 640}}><TaskChip t="A" s={1.3} />{aIn > 0.9 && !coll ? <span style={{position: 'absolute', left: -50, top: -10, fontFamily: MONO, fontSize: 18, fontWeight: 800, color: P.ink, background: P.paper, borderRadius: 4, padding: '1px 6px'}}>#7</span> : null}{coll ? <div style={{position: 'absolute', left: 74, top: 8, width: 40, height: 34, borderRadius: 4, background: '#c8955a', border: '2px solid #6b4a22'}} /> : null}</div>);
          }
          if (nn >= 0) {
            const gIn = clamp01(nn / 20), handed = nn > 24;
            out.push(<div key="g" style={{position: 'absolute', left: lerp(1000, 1240, gIn), top: 740}}>
              <div style={{width: 70, height: 46, borderRadius: 23, background: '#6c7780', border: '2px solid rgba(255,255,255,0.35)'}} />
              <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 800, color: C.dim, marginTop: 4}}>non-async</div>
            </div>);
            out.push(<div key="gp" style={{position: 'absolute', left: handed ? 1560 : lerp(1080, 1320, gIn), top: handed ? 506 : 720, width: 40, height: 34, borderRadius: 4, background: '#a8b59a', border: '2px solid #4a5a3a'}} />);
          }
          return out;
        })()}
      </In>
      <div style={{position: 'absolute', left: 140, top: 935, width: 1700, display: 'flex', justifyContent: 'space-between'}}>
        <div style={{opacity: S.on('arb') ? S.lin('arb', 10) : 0, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>Arbiter: await access, <span style={{color: P.v2}}>no lock</span></div>
        <div style={{opacity: S.on('chan') ? S.lin('chan', 10) : 0, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>Channel: task → task {S.on('non') ? <span style={{color: P.v2}}>(async and non-async)</span> : null}</div>
      </div>
      <Src at="both" d={20} y={1000}>Migrating: using rtic-sync</Src>
    </>
  );
};
