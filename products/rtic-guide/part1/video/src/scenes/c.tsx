// Chapter 3: Two rules for starting (S0301-S0303).
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {C, FONT, MONO, H, rgba, useS, Svg, interpolate, CL} from '../kit';
import {Fx, Lab, Def, Pool, BenchTop, RuleCard, lerp, clamp01, track, MATH} from '../bench';
import {PRIO} from '../palette';
import {V, VECTOR_FIELDS, HW_RULE, SRP_RULE, PAIRS} from '../values';

// ================================================================ S0301 What an interrupt vector holds: a magic lantern
const SCREEN = {x: 720, y: 250, w: 1060, h: 440};
export const S0301: React.FC = () => {
  const S = useS();
  const keys = ['fn', 'pr', 'en', 'pe'];
  const on = S.ease('lantern', 18);
  const flick = S.on('req', 6) && S.f < S.at('req', 18) ? (Math.floor((S.f - S.at('req', 6)) / 3) % 2 ? 0.15 : 1) : 1;
  const cw = (SCREEN.w - 180) / 4;
  return (
    <>
      <Pool x={700} y={600} r={640} />
      <BenchTop y={860} />
      <H at={0}>What an interrupt vector holds</H>
      {/* the pale screen */}
      <div style={{position: 'absolute', left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, background: '#e9e3d3', opacity: on, borderRadius: 6, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
      <Svg>
        {/* the beam from the lantern's lens to the screen */}
        <path d={`M 470 640 L ${SCREEN.x} ${SCREEN.y + 30} L ${SCREEN.x} ${SCREEN.y + SCREEN.h - 30} L 470 690 Z`} fill={rgba(C.light, 0.13 * on)} />
        <g opacity={on}>
          <rect x={200} y={560} width={220} height={240} rx={14} fill="#7d6228" stroke={C.brass} strokeWidth={4} />
          <rect x={240} y={510} width={60} height={52} fill="#5c481c" stroke={C.brass} strokeWidth={3} />
          <path d="M 230 510 L 310 510 L 290 476 L 250 476 Z" fill="#5c481c" stroke={C.brass} strokeWidth={3} />
          <rect x={420} y={630} width={60} height={70} rx={6} fill="#5c481c" stroke={C.brass} strokeWidth={3} />
          <circle cx={480} cy={665} r={26} fill={rgba(C.light, 0.7)} stroke={C.brass} strokeWidth={3} />
          <rect x={330} y={570} width={70} height={14} fill="#1a1208" />
          <circle cx={310} cy={690} r={30} fill={rgba(C.light, 0.4)} />
        </g>
        {/* glass slides pushed into the slot, one per field */}
        {keys.map((k, i) => {
          if (!S.on(k)) return null;
          const p = S.ease(k, 16);
          const gone = S.lin(k, 10, 26);
          return <rect key={k} x={335} y={lerp(470, 572, p)} width={60} height={46} fill={rgba(C.glass, 0.5)} stroke={C.glass} strokeWidth={2} opacity={1 - gone} />;
        })}
      </Svg>
      {/* the projected row */}
      <div style={{position: 'absolute', left: SCREEN.x + 40, top: SCREEN.y + 60, opacity: on, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#5a3612'}}>v[i]</div>
      {keys.map((k, i) => {
        if (!S.on(k)) return null;
        const o = S.lin(k, 10, 10) * (i === 3 ? flick : 1);
        const x = SCREEN.x + 150 + i * cw;
        const [name, word] = VECTOR_FIELDS[i];
        return <div key={k} style={{position: 'absolute', left: x, top: SCREEN.y + 150, width: cw - 16, opacity: o, filter: 'blur(0.7px)', textAlign: 'center'}}>
          <div style={{border: `3px solid ${rgba(C.copper, 0.9)}`, background: rgba('#f6c98a', 0.35), padding: '22px 4px', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#7a3f12'}}>{name.replace('v[i]', '')}</div>
          <div style={{marginTop: 14, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: '#6b4a2a', fontStyle: 'italic'}}>{word}</div>
        </div>;
      })}
      <Def at="lantern" d={20} out="req" term="interrupt vector" y={900} x={100}>one entry in the table the hardware reads to start an interrupt</Def>
      <Def at="req" d={10} term="pending" y={900} x={100}>requested, and not yet run</Def>
    </>
  );
};

// ================================================================ S0302 The hardware's rule: a sorting board
const BD = {x: 150, y: 240, w: 920, h: 640};
const GATES = [{y: 420, t: 'pending?'}, {y: 560, t: 'enabled?'}, {y: 700, t: 'priority > BASEPRI?'}];
const BX = [260, 365, 470, 575, 680];
export const S0302: React.FC = () => {
  const S = useS();
  const B = V.board;
  const startY = 300;
  // each ball's path, cue by cue; the fate of each comes from check.py (board.out)
  const paths: Record<number, [string, number, number, number][]> = {};
  B.balls.forEach((b, i) => {
    const x = BX[i];
    const why = B.out[String(b.p)];
    const m: [string, number, number, number][] = [['g1', 0, x, GATES[0].y - 34]];
    if (why === 'pending') { m.push(['g1', 16, BD.x + 40, 840]); paths[b.p] = m; return; }
    m.push(['g2', 0, x, GATES[1].y - 34]);
    if (why === 'enabled') { m.push(['g2', 16, BD.x + BD.w - 40, 840]); paths[b.p] = m; return; }
    m.push(['g3', 0, x, GATES[2].y - 34]);
    if (why === 'basepri') { m.push(['g3', 12, x, GATES[2].y - 90]); m.push(['g3', 26, BD.x + 40, 790]); paths[b.p] = m; return; }
    m.push(['g4', 0, x, 830]);
    if (b.p === B.winner) m.push(['g4', 22, x, 770]);
    paths[b.p] = m;
  });
  const bar = S.ease('g3', 14);
  const win = S.lin('g4', 10, 26);
  const shown = [Math.max(S.lin('g1', 10), 0), S.lin('g4', 10)];
  const line1 = <span>
    <span style={{opacity: S.lin('g1', 10)}}>pending</span>
    <span style={{opacity: S.lin('g2', 10)}}> ∧ enabled</span>
    <span style={{opacity: S.lin('g3', 10)}}> ∧ priority &gt; BASEPRI</span>
  </span>;
  return (
    <>
      <Pool x={610} y={560} r={600} />
      <H at={0}>The hardware's rule</H>
      <Svg>
        <rect x={BD.x} y={BD.y} width={BD.w} height={BD.h} rx={16} fill="#6b4a2c" stroke="#9a6c42" strokeWidth={5} />
        {Array.from({length: 7}, (_, r) => Array.from({length: 12}, (_, c) => <circle key={r * 20 + c} cx={BD.x + 50 + c * 75 + (r % 2) * 36} cy={BD.y + 40 + r * 24} r={3} fill="#c8a24a" opacity={0.6} />))}
        {/* gutters */}
        <rect x={BD.x + 14} y={BD.y + 120} width={54} height={BD.h - 140} rx={10} fill="#4a301a" />
        <rect x={BD.x + BD.w - 68} y={BD.y + 120} width={54} height={BD.h - 140} rx={10} fill="#4a301a" />
        {GATES.map((g, i) => <g key={i}>
          <line x1={BD.x + 80} x2={BD.x + BD.w - 80} y1={g.y} y2={g.y} stroke={i === 2 ? '#8a7a5a' : '#d8c7a0'} strokeWidth={4} strokeDasharray={i === 2 ? '0' : '14 10'} />
        </g>)}
        {/* the brass bar at the third gate, set at BASEPRI = 2 */}
        <rect x={BD.x + 80} y={GATES[2].y - 7} width={(BD.w - 160) * bar} height={14} rx={7} fill={C.brass} />
        <text x={BD.x + 90} y={GATES[2].y + 34} fontFamily={MONO} fontSize={22} fontWeight={700} fill={C.brass} opacity={bar}>BASEPRI = {B.basepri}</text>
        {/* the tray */}
        <rect x={BD.x + 90} y={850} width={BD.w - 180} height={22} rx={6} fill="#3a2614" stroke="#9a6c42" strokeWidth={3} />
        {B.balls.map((b, i) => {
          if (!S.on('board', i * 5)) return null;
          const enter = S.ease('board', 14, i * 5);
          const [x, y] = track(S, [BX[i], startY], paths[b.p] as any, 16);
          const yy = S.on('g1') ? y : lerp(BD.y - 20, startY, enter);
          const lit = b.p === B.winner ? win : 0;
          return <g key={i} opacity={Math.min(1, enter * 2)}>
            {b.p === B.winner && win > 0 ? <path d={`M ${x - 10} 850 L ${x + 10} ${yy + 30} M ${x + 10} 850 L ${x - 10} ${yy + 30}`} stroke="#c0c8d2" strokeWidth={3} opacity={win} /> : null}
            {lit > 0 ? <circle cx={x} cy={yy} r={44} fill={rgba(C.light, 0.35 * lit)} /> : null}
            <circle cx={x} cy={yy} r={30} fill={lit > 0.5 ? '#f0a45c' : C.copper} stroke="#e7a467" strokeWidth={3} />
            <text x={x} y={yy + 11} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill="#1a1208">{b.p}</text>
          </g>;
        })}
      </Svg>
      {GATES.map((g, i) => <Lab key={i} x={BD.x + BD.w - 84} y={g.y - 40} s={23} c="#f1e6cc" right w={250} wt={700}>{g.t}</Lab>)}
      <RuleCard x={1140} y={300} w={680} title="the hardware's rule" c={C.copper} lines={[line1, HW_RULE[1]]} shown={shown} s={30} />
      {S.on('filter') ? <div style={{position: 'absolute', left: 1140, top: 470, width: 680, opacity: S.lin('filter', 12), fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.ink}}>
        line 1 is a <span style={{color: C.copper, fontWeight: 800}}>filter</span>: what lets RTIC decide which tasks may start</div> : null}
      <Def at="g3" d={10} term="BASEPRI" y={560} x={1140}>the base-priority register: a level to stay above</Def>
    </>
  );
};

// ================================================================ S0303 The policy's rule, side by side: acetates
// columns, so each policy clause lands on its hardware partner when the sheets are in register
const COLS = [{x: 0, hw: 'pending', pol: 'requested'}, {x: 210, hw: '∧ enabled', pol: ''}, {x: 440, hw: '∧ priority >', pol: '∧ priority >'}, {x: 700, hw: 'BASEPRI', pol: 'Π'}];
const ST = {x: 430, y: 330, w: 1060, h: 460};
export const S0303: React.FC = () => {
  const S = useS();
  const show = S.ease('sheet', 18);
  const down = S.ease('lay', 24);
  const reg = S.ease('align', 30);
  const dx = lerp(lerp(300, 60, down), 0, reg), dy = lerp(lerp(-120, 30, down), 0, reg), rot = lerp(lerp(-9, 6, down), 0, reg);
  const burstF = S.f - S.at('burst');
  const burst = burstF >= 0 && burstF < 40 ? interpolate(burstF, [0, 8, 40], [0, 1, 0], CL) : 0;
  const band = S.lin('align', 14, 26);
  const txt = (s: string, c: string) => <span style={{color: c}}>{s.replace('Π', '')}{s.includes('Π') ? <i style={{fontFamily: MATH}}>Π</i> : null}</span>;
  const row = (y: number, key: 'hw' | 'pol', c: string) => COLS.map((col, i) => <div key={key + i} style={{position: 'absolute', left: 74 + col.x, top: y, fontFamily: MONO, fontSize: 32, fontWeight: 700, whiteSpace: 'nowrap'}}>{txt(col[key], c)}</div>);
  return (
    <>
      <Pool x={960} y={560} r={700} />
      <BenchTop y={880} />
      <H at={0}>The policy's rule, side by side</H>
      {/* the projector: light box and head */}
      <div style={{position: 'absolute', left: ST.x - 30, top: ST.y - 30, width: ST.w + 60, height: ST.h + 60, borderRadius: 18, background: '#2a2f36', border: '3px solid #4a515b'}} />
      <div style={{position: 'absolute', left: ST.x, top: ST.y, width: ST.w, height: ST.h, background: 'radial-gradient(circle at 50% 50%, #fbf3dc, #e3d6b4)'}} />
      <div style={{position: 'absolute', left: ST.x + ST.w + 30, top: 220, width: 40, height: 380, background: '#3a3f47', borderRadius: 8}} />
      <div style={{position: 'absolute', left: ST.x + ST.w - 120, top: 190, width: 220, height: 70, background: '#3a3f47', borderRadius: 12}} />
      {/* starburst: its own layer behind the sheets' light, masked to a soft circle; blooms once on "no coincidence" */}
      {burst > 0 ? <div style={{position: 'absolute', left: ST.x, top: ST.y, width: ST.w, height: ST.h, opacity: burst, WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 62%)', maskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 62%)'}}>
        <Fx w={ST.w} h={ST.h} effects={[starburst({rays: 24, colors: [C.brass, '#e3d6b4'], smoothness: 0.6, origin: [0.5, 0.5], rotation: burstF * 0.6})]}><div style={{width: ST.w, height: ST.h}} /></Fx>
      </div> : null}
      {/* the hardware's acetate, on the glass */}
      <div style={{position: 'absolute', left: ST.x + 20, top: ST.y + 30, width: ST.w - 40, height: ST.h - 60, background: rgba('#ffffff', 0.12), border: `2px solid ${rgba('#8b949e', 0.5)}`}}>
        <div style={{position: 'absolute', left: 20, top: 28, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.copper}}>1.</div>
        {row(28, 'hw', C.copper)}
        <div style={{position: 'absolute', left: 20, top: 210, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.copper}}>2.</div>
        <div style={{position: 'absolute', left: 74, top: 210, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.copper}}>{HW_RULE[1]}</div>
        {/* where the inks combine: a darker band over each matched pair */}
        {band > 0 ? [[0, 190], [440, 230], [700, 190]].map(([x, w], i) => <div key={i} style={{position: 'absolute', left: 52 + x, top: 20, width: w, height: 104, background: rgba('#5a3612', 0.16 * band), borderRadius: 6}} />) : null}
        {band > 0 ? <div style={{position: 'absolute', left: 52, top: 202, width: 560, height: 104, background: rgba('#5a3612', 0.16 * band), borderRadius: 6}} /> : null}
        <div style={{position: 'absolute', right: 20, top: 8, fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: C.copper}}>HARDWARE</div>
      </div>
      {/* the policy's acetate, brought down over it */}
      {show > 0 ? <div style={{position: 'absolute', left: ST.x + 20 + dx, top: ST.y + 30 + dy, width: ST.w - 40, height: ST.h - 60, opacity: show, transform: `rotate(${rot}deg)`, background: rgba('#fff6d8', 0.14), border: `2px solid ${rgba(C.brass, 0.7)}`}}>
        {row(80, 'pol', '#8a6a12')}
        <div style={{position: 'absolute', left: 74, top: 262, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#8a6a12'}}>{SRP_RULE[1]}</div>
        <div style={{position: 'absolute', right: 20, bottom: 8, fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: '#8a6a12'}}>POLICY</div>
      </div> : null}
      {/* the pairings, and the clause with no partner */}
      <Lab x={ST.x} y={ST.y + ST.h + 46} s={30} c={C.ink} o={S.lin('burst', 14, 30)}>{PAIRS[0]}    ·    BASEPRI ↔ <i style={{fontFamily: MATH}}>Π</i></Lab>
      <Lab x={ST.x + ST.w} y={ST.y + ST.h + 46} w={520} right s={26} c={C.copper} o={S.lin('burst', 14, 50)} wt={600}><b>enabled</b>: the extra filter RTIC can use</Lab>
      <Def at="sheet" d={10} term="system ceiling Π" y={236}>the highest ceiling among resources held now (more in a moment)</Def>
    </>
  );
};
void PRIO; void track; void clamp01;
