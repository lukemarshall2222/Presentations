// Chapters 2–3: a full queue, the pause, the night log, the cloud cover; ends that go away (S0201–S0302).
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {noise} from '@remotion/effects/noise';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx} from '../fx';
import {W, ez, lin, win, lerp, clamp01, Title, Lab, Illus, Cap, Code, Console, TaskCard, LG, wpt, cradlePt, cradleT, canFly, Wire, Cradle, Canister, Launcher, Desk, Svg, Z} from '../motifs';
import {V, CODE, CON, errOf} from '../values';

// ---------------------------------------------------------------- S0201 Senders wait too
const G2: LG = {x0: 660, y0: 330, x1: 1300, y1: 282, cap: 1};
const LX = [250, 400, 550], LY = 450;
export const S0201: React.FC = () => {
  const S = useS();
  const g = G2;
  const shrink = ez(S, 'shrink', 16);
  // sender2 pulls at {full}; its collar snaps shut; sender3's locks 24 frames later
  const pull2 = ez(S, 'full', 8), lock2 = ez(S, 'full', 8, 8) * (1 - ez(S, 'until', 8, 22));
  const pull3 = ez(S, 'full', 8, 26), lock3 = ez(S, 'full', 8, 34);
  // {until}: the desk catches 1; at once sender2's collar opens and 2 runs up into the cradle
  const catch1 = ez(S, 'until', 18);
  const arm = S.on('until') ? Math.sin(Math.PI * clamp01((S.f - S.at('until')) / 30)) : 0;
  const run2 = ez(S, 'until', 30, 24);
  const t0 = cradleT(g, 0);
  const [c1x, c1y] = wpt(g, lerp(t0, 1, catch1));
  const [c2x, c2y] = run2 > 0 ? canFly(g, LX[1], LY - 60 * Z, t0, run2) : [LX[1], LY - 60 * Z];
  const pace = ez(S, 'pace', 20);
  return (
    <>
      <Title>Senders wait too</Title>
      <Svg>
        <Wire g={g} />
        <Cradle x={cradlePt(g, 0)[0]} y={cradlePt(g, 0)[1]} n={1} />
        <text x={(g.x0 + g.x1) / 2 - 60} y={g.y1 - 40} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={W.brassL}>
          <tspan opacity={1 - shrink} textDecoration="line-through">capacity {V.consts.capacity_s1}</tspan>
        </text>
        <text x={(g.x0 + g.x1) / 2 - 60} y={g.y1 - 40} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill={W.amber} opacity={shrink}>capacity {V.consts.capacity_s2}</text>
        <Desk g={g} arm={arm} />
        <Launcher g={g} x={LX[0]} y={LY} label="1" />
        <Launcher g={g} x={LX[1]} y={LY} label="2" pull={pull2} lock={lock2} />
        <Launcher g={g} x={LX[2]} y={LY} label="3" pull={pull3} lock={lock3} />
        {catch1 < 1 ? <Canister x={c1x} y={c1y} v={1} o={1 - lin(S, 'until', 6, 14)} /> : null}
        {S.on('full') ? <Canister x={c2x} y={c2y} v={2} /> : null}
        {S.on('full', 26) ? <Canister x={LX[2]} y={LY - 60 * Z} v={3} /> : null}
        {/* the pace marker: launches fall into step with the desk's catches */}
        {pace > 0 ? <g opacity={pace}>
          <text x={1060} y={512} fill={W.mint} fontFamily={FONT} fontSize={20} fontWeight={700}>launches</text>
          <text x={1060} y={552} fill={rgba(W.ink, 0.7)} fontFamily={FONT} fontSize={20} fontWeight={700}>catches</text>
          {[0, 1, 2, 3, 4].map(i => {
            const xc = 1180 + i * 110;
            const xl = lerp(1180 + i * 46, xc, pace);
            return <g key={i}><line x1={xl} y1={494} x2={xl} y2={516} stroke={W.mint} strokeWidth={4} /><line x1={xc} y1={534} x2={xc} y2={556} stroke={rgba(W.ink, 0.7)} strokeWidth={4} /></g>;
          })}
        </g> : null}
      </Svg>
      {[0, 1, 2].map(i => <TaskCard key={i} x={LX[i] - 62} y={540} name={`sender${i + 1}`} kind="sw" s={18} tag="await" tagO={i === 1 ? lock2 : i === 2 ? lock3 : 0} />)}
      <TaskCard x={1300} y={440} name="receiver" kind="sw" s={18} />
      <Illus x={1600} y={190} />
      <Code x={100} y={640} w={520} s={22} code={CODE.s2_capacity} hl={[{at: 'shrink', a: 1, b: 1}]} />
      <Code x={100} y={720} w={1100} s={22} code={CODE.s2_sender1} hl={[{at: 'full', a: 4, b: 4}, {at: 'until', a: 5, b: 5}]} />
      <Cap x={1260} y={760} w={560} o={ez(S, 'full', 14, 20)}>full: the sender waits; nothing is lost</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Pause: before the first receive
export const S0202: React.FC = () => {
  const S = useS();
  const o = ez(S, 'q', 12);
  return (
    <>
      <Title>Pause: before the first receive</Title>
      <div style={{position: 'absolute', left: 100, top: 210, width: 1400, opacity: o, fontFamily: FONT, fontSize: 46, fontWeight: 700, color: C.text, lineHeight: 1.25}}>
        Capacity one. Which lines print before the first <span style={{fontFamily: MONO, color: C.green, fontSize: 40}}>Receiver got</span>?
      </div>
      <div style={{position: 'absolute', left: 100, top: 360, opacity: o, display: 'flex', alignItems: 'center', gap: 14}}>
        <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginRight: 8}}>spawn order</span>
        {['receiver', 'sender1', 'sender2', 'sender3'].map((n, i) => <React.Fragment key={n}>{i ? <span style={{color: C.dim, fontSize: 26}}>→</span> : null}<TaskCard x={0} y={0} name={n} kind="sw" s={22} style={{position: 'relative'}} /></React.Fragment>)}
      </div>
      <Code x={100} y={470} w={1160} s={24} code={CODE.s2_sender1} o={o} />
      <Code x={100} y={730} w={520} s={24} code={CODE.s2_capacity} o={o} />
      <Ring x={1600} y={560} r={90} />
    </>
  );
};

// ---------------------------------------------------------------- the night log (S0203, S0204)
const LOG_X = 100, LOG_Y = 200, ROW = 62;
const isRecv = (l: string) => l.startsWith('Receiver');
/** The ruled log: one row per printed line, senders' lines in a mint hand on the left, the receiver's in grey on the right. */
const Log: React.FC<{lines: string[]; shown: (i: number) => number; notes?: {row: number; t: string; o: number; side: 'l' | 'r'}[]; under?: number; brace?: number; w?: number}> = ({lines, shown, notes = [], under = 0, brace = 0, w = 1060}) => {
  const colR = LOG_X + w * 0.55;
  return (
    <>
      <Svg>
        <rect x={LOG_X} y={LOG_Y} width={w} height={ROW * lines.length + 110} rx={10} fill={W.night} stroke={rgba(W.brass, 0.5)} strokeWidth={2} />
        <line x1={colR - 20} y1={LOG_Y + 20} x2={colR - 20} y2={LOG_Y + ROW * lines.length + 90} stroke={rgba(W.red, 0.4)} strokeWidth={2} />
        {lines.map((_, i) => <line key={i} x1={LOG_X + 20} y1={LOG_Y + 90 + (i + 1) * ROW} x2={LOG_X + w - 20} y2={LOG_Y + 90 + (i + 1) * ROW} stroke={rgba(W.wire, 0.22)} strokeWidth={1.5} />)}
        {under > 0 ? <line x1={LOG_X + 30} y1={LOG_Y + 96 + 4 * ROW} x2={LOG_X + 30 + (colR - LOG_X - 70) * under} y2={LOG_Y + 96 + 4 * ROW} stroke={W.amber} strokeWidth={4} /> : null}
        {brace > 0 ? (() => {
          const rows = lines.map((l, i) => (isRecv(l) ? i : -1)).filter(i => i >= 0);
          const y0 = LOG_Y + 90 + rows[0] * ROW + 10, y1 = LOG_Y + 90 + (rows[rows.length - 1] + 1) * ROW - 10, x = LOG_X + w - 30;
          return <path d={`M ${x - 12} ${y0} Q ${x} ${y0} ${x} ${y0 + 20} L ${x} ${(y0 + y1) / 2 - 12} Q ${x} ${(y0 + y1) / 2} ${x + 12} ${(y0 + y1) / 2} Q ${x} ${(y0 + y1) / 2} ${x} ${(y0 + y1) / 2 + 12} L ${x} ${y1 - 20} Q ${x} ${y1} ${x - 12} ${y1}`} fill="none" stroke={W.green} strokeWidth={4} opacity={brace} />;
        })() : null}
      </Svg>
      <Lab x={LOG_X + 30} y={LOG_Y + 30} s={24} c={W.mint} wt={800} style={{letterSpacing: 2}}>SENDERS</Lab>
      <Lab x={colR} y={LOG_Y + 30} s={24} c={rgba(W.ink, 0.65)} wt={800} style={{letterSpacing: 2}}>RECEIVER</Lab>
      {lines.map((l, i) => {
        const p = shown(i);
        if (p <= 0) return null;
        const r = isRecv(l);
        const txt = l.slice(0, Math.round(l.length * clamp01(p * 1.2)));
        return <Lab key={i} x={r ? colR : LOG_X + 30} y={LOG_Y + 90 + i * ROW + 14} s={28} c={r ? '#c3cad3' : W.mint} wt={600} style={{fontStyle: 'italic'}}>{txt}</Lab>;
      })}
      {notes.map((n, i) => n.o > 0 ? <Lab key={i} x={n.side === 'r' ? colR + 250 : LOG_X + 370} y={LOG_Y + 90 + n.row * ROW + 18} s={20} c={W.amber} wt={700} o={n.o} style={{fontStyle: 'italic'}}>{n.t}</Lab> : null)}
    </>
  );
};

// ---------------------------------------------------------------- S0203 Answer: the full trace
const DONE = CON['async-channel-done'];
const TRACE = DONE.slice(1);
export const S0203: React.FC = () => {
  const S = useS();
  // row -> the cue it's written on (the first four together on {four})
  const when: [string, number][] = [['four', 0], ['four', 10], ['four', 20], ['four', 30], ['g1', 0], ['s2d', 0], ['g2', 0], ['s3d', 0], ['g3', 0]];
  const shown = (i: number) => lin(S, when[i][0], 14, when[i][1]);
  const n = TRACE.reduce((a, _, i) => a + (S.on(when[i][0], when[i][1]) ? 1 : 0), 0);
  return (
    <>
      <Title>Answer: the full trace</Title>
      <Log lines={TRACE} shown={shown} under={ez(S, 'four', 16, 44)} brace={ez(S, 'all', 16)}
        notes={[{row: 0, t: 'queue empty: wait', o: ez(S, 'r0', 12), side: 'r'}, {row: 2, t: 'full: wait', o: ez(S, 's23', 12), side: 'l'}, {row: 3, t: 'full: wait', o: ez(S, 's23', 12, 6), side: 'l'}, {row: 4, t: 'a place frees', o: ez(S, 'g1', 12, 8), side: 'r'}]} />
      <Illus x={100} y={886} />
      <Console x={1200} y={200} w={640} lines={DONE} n={n} s={20} />
    </>
  );
};

// ---------------------------------------------------------------- S0204 No promised order
export const S0204: React.FC = () => {
  const S = useS();
  const cloud = ez(S, 'cloud', 40);
  const evo = (S.f - S.at('cloud')) * 1.6;
  const lw = 1060, sc = 0.72;
  const recvRows = TRACE.map((l, i) => (isRecv(l) ? i : -1)).filter(i => i >= 0);
  const prom = ez(S, 'promise', 16), full = ez(S, 'full', 16);
  return (
    <>
      <Title>No promised order</Title>
      {/* the log, shrunk to the left, under a slow cloud layer */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: `${LOG_X}px ${LOG_Y + 10}px`}}>
        <Fx x={LOG_X} y={LOG_Y} w={lw} h={ROW * TRACE.length + 110} effects={cloud > 0 ? [fractalNoise({amount: 0.34 * cloud, scale: 260, complexity: 5, evolution: evo, contrast: 1.3, brightness: -0.05, seed: 7, fractalType: 'basic'})] : []}>
          <div style={{position: 'absolute', left: -LOG_X, top: -LOG_Y, width: 1920, height: 1080}}>
            <Log lines={TRACE} shown={() => 1} brace={1} w={lw} />
          </div>
        </Fx>
        {/* what stays sharp: the receiver's 1, 2, 3 in a clear band */}
        {prom > 0 ? <div style={{position: 'absolute', left: LOG_X + lw * 0.55 - 14, top: LOG_Y + 90 + recvRows[0] * ROW, width: lw * 0.45 - 6, height: (recvRows[2] - recvRows[0] + 1) * ROW, opacity: prom, border: `3px solid ${W.green}`, borderRadius: 10, background: rgba(W.night, 0.0)}}>
          {recvRows.map((r, k) => <div key={k} style={{position: 'absolute', left: 14, top: (r - recvRows[0]) * ROW + 6, padding: '2px 8px', borderRadius: 6, background: W.night, fontFamily: FONT, fontStyle: 'italic', fontSize: 28, fontWeight: 600, color: '#c3cad3'}}>{TRACE[r]}</div>)}
        </div> : null}
      </div>
      <Illus x={110} y={812} o={cloud} />
      {full > 0 ? <div style={{position: 'absolute', left: 1240, top: 640, opacity: full, display: 'flex', alignItems: 'center', gap: 18}}>
        <svg width={70} height={70}><rect x={18} y={10} width={34} height={44} rx={6} fill={W.brass} stroke={W.brassD} strokeWidth={3} /><line x1={18} y1={32} x2={52} y2={32} stroke={W.brassD} strokeWidth={3} /><line x1={35} y1={0} x2={35} y2={70} stroke={W.paperD} strokeWidth={4} /></svg>
        <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: W.brassL}}>full: sender waits</span>
      </div> : null}
      {prom > 0 ? <div style={{position: 'absolute', left: 1240, top: 560, opacity: prom, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: W.green}}>one channel: in the order they went in</div> : null}
      <Cap x={1000} y={220} w={820} o={ez(S, 'cloud', 14)}>Tasks at the same priority run asynchronously to each other: no strict order can be assumed.</Cap>
      <Cap x={1000} y={360} w={820} o={ez(S, 'cloud', 14, 40)}>This order is the current implementation's.</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0301 No senders left
const G3: LG = {x0: 560, y0: 330, x1: 1380, y1: 280, cap: 1};
export const S0301: React.FC = () => {
  const S = useS();
  const g = G3;
  const drop = ez(S, 'drop', 18);
  const blank = ez(S, 'drop', 30, 20);
  const fall = S.on('err') ? clamp01((S.f - S.at('err')) / 10) : 0;
  const shut = ez(S, 'shut', 20);
  const out = CON['async-channel-no-sender'];
  return (
    <>
      <Title>No senders left</Title>
      <Svg>
        <Wire g={g} />
        <Cradle x={cradlePt(g, 0)[0]} y={cradlePt(g, 0)[1]} n={1} />
        <Desk g={g} arm={fall} />
        <Launcher g={g} x={420} y={450} label="_s" mount={1 - drop} blank={blank} />
        {drop > 0 && drop < 1 ? <g opacity={1 - drop} transform={`translate(0,${-90 * drop})`}><Launcher g={g} x={420} y={450} feeder={false} /></g> : null}
        {shut > 0 ? <g opacity={shut} transform={`translate(${g.x1 - 78},${g.y1 + 30 - 18 * (1 - shut)}) rotate(-4)`}>
          <rect x={-70} y={0} width={140} height={44} rx={4} fill={W.paper} stroke={W.brassD} strokeWidth={2} />
          <text x={0} y={30} textAnchor="middle" fill="#2a2210" fontFamily={FONT} fontStyle="italic" fontSize={24} fontWeight={700}>no senders</text>
        </g> : null}
      </Svg>
      <TaskCard x={330} y={520} name="init" kind="init" o={1 - ez(S, 'drop', 14)} />
      <TaskCard x={1340} y={470} name="receiver" kind="sw" o={1 - ez(S, 'shut', 14, 20)} tag="await" tagO={1 - fall} />
      {S.on('err') ? <div style={{position: 'absolute', left: 1450, top: 380, opacity: ez(S, 'err', 10, 6), transform: 'rotate(3deg)', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.red, background: W.paper, padding: '4px 14px', borderRadius: 3}}>{errOf(CON['async-channel-no-sender'][1])}</div> : null}
      <Illus x={1600} y={190} />
      <Code x={100} y={620} w={860} s={22} code={CODE.s3_init} hl={[{at: 'drop', a: 2, b: 2}]} />
      <Code x={100} y={840} w={1000} s={21} code={CODE.s3_recv} />
      <Console x={1040} y={640} w={780} lines={out} n={S.on('err') ? lin(S, 'err', 8, 6) : 0} s={22} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 No receiver: the value comes back
const G4: LG = {x0: 560, y0: 330, x1: 1500, y1: 270, cap: 1, t0: 0.5, t1: 0.5};
/** The scene's line, drawn on a night panel so the static layer can repeat its right half exactly. */
const Line4: React.FC<{u: number; back: number; pull: number}> = ({u, back, pull}) => {
  const g = G4;
  const L = {x: 420, y: 450};
  const t = lerp(0.95, 0, back);
  const [cx, cy] = back > 0 ? wpt(g, t) : u > 0 ? canFly(g, L.x, L.y - 60 * Z, 0.95, u) : [L.x, L.y - 60 * Z];
  const home = back >= 1;
  return (
    <Svg>
      <rect x={180} y={190} width={1560} height={380} rx={16} fill={W.night} />
      <Wire g={g} />
      <Desk g={g} empty noArm />
      <Launcher g={g} x={L.x} y={L.y} label="sender1" pull={pull} />
      <Canister x={home ? L.x : cx} y={home ? L.y - 60 * Z : cy} v={1} />
    </Svg>
  );
};
export const S0302: React.FC = () => {
  const S = useS();
  const pull = S.on('send') ? Math.sin(Math.PI * clamp01((S.f - S.at('send')) / 14)) : 0;
  const u = ez(S, 'send', 50, 8);
  const back = ez(S, 'value', 30);
  const stat = clamp01((u - 0.55) / 0.4) * (1 - ez(S, 'value', 20, 20));
  const out = CON['async-channel-no-receiver'];
  const line = out[1];
  const [pre] = line.split('Err(');
  const err = errOf(line), vAt = err.lastIndexOf('(') + 1;   // the value handed back sits inside the innermost parentheses
  const errO = ez(S, 'value', 12, 6);
  return (
    <>
      <Title>No receiver: the value comes back</Title>
      <Line4 u={u} back={back} pull={pull} />
      {stat > 0.001 ? (
        <Fx x={960} y={190} w={780} h={380} effects={[noise({amount: 0.3 * stat, seed: Math.floor(S.f / 2)})]}>
          <div style={{position: 'absolute', left: -960, top: -190, width: 1920, height: 1080}}><Line4 u={u} back={back} pull={pull} /></div>
        </Fx>
      ) : null}
      <Illus x={1580} y={200} />
      <Code x={100} y={620} w={860} s={22} code={CODE.s3b_init} hl={[{at: 0, a: 1, b: 1}]} />
      <Code x={100} y={760} w={1060} s={22} code={CODE.s3b_send} />
      <Console x={1040} y={620} w={780} lines={[out[0], line]} n={0} s={22} />
      {S.on('send', 60) ? <div style={{position: 'absolute', left: 1059, top: 660, fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: C.green, opacity: lin(S, 'send', 8, 60)}}>
        {pre}<span style={{color: C.red}}>{err.slice(0, vAt)}<span style={{color: errO > 0.5 ? W.brass : C.red, fontWeight: 800, background: rgba(W.brass, 0.25 * errO), borderRadius: 4}}>{err.slice(vAt, vAt + 1)}</span>{err.slice(vAt + 1)}</span>
      </div> : null}
      {errO > 0 ? <Svg><path d={`M ${1059 + (pre.length + vAt + 0.5) * 13.2} ${662} Q ${700} ${560} ${420 + 0} ${450 - 60 * Z + 44}`} fill="none" stroke={rgba(W.brass, 0.8)} strokeWidth={2} strokeDasharray={`${1400 * errO} 1400`} /></Svg> : null}
    </>
  );
};
