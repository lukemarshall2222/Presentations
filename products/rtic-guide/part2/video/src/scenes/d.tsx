// Chapter 5: idle (S0501, S0502, S0503, S0504).
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {noiseDisplacement} from '@remotion/effects/noise-displacement';
import {C, MONO, useS, Svg, rgba, interpolate, CL} from '../kit';
import {H, SERIF, Fx, Illus, Lab, Note, M, Sheet, CodePanel, Console, BellBoard, Chair, Porter, Figure, clamp01, lerp} from '../motifs';
import {V, L} from '../values';

// ---------------------------------------------------------------- the cellar hall (local coordinates w × h)
type HallP = {w: number; h: number; sky?: string; porter?: {o?: number; dy?: number; head?: number; tap?: number}; board?: {flag: number; ring?: number; jump?: number}; meter?: number; chair?: boolean; extra?: React.ReactNode; id: string};
export const Hall: React.FC<HallP> = ({w, h, sky, porter, board, meter, chair = true, extra, id}) => {
  const floor = h - 120, cx = w / 2 + (board ? 60 : 0);
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2e2219" /><stop offset="1" stopColor="#1f1711" /></linearGradient></defs>
      <rect x={0} y={0} width={w} height={h} rx={10} fill={`url(#${id}-wall)`} />
      <rect x={0} y={floor} width={w} height={h - floor} fill="#2a1e15" />
      <line x1={0} y1={floor} x2={w} y2={floor} stroke={H.inkDim} strokeWidth={3} />
      {sky ? <g>
        <rect x={cx - 130} y={50} width={260} height={200} fill={sky} stroke="#5a4330" strokeWidth={10} />
        <line x1={cx} y1={50} x2={cx} y2={250} stroke="#5a4330" strokeWidth={6} /><line x1={cx - 130} y1={150} x2={cx + 130} y2={150} stroke="#5a4330" strokeWidth={6} />
      </g> : null}
      {board ? <BellBoard x={30} y={70} k={0.55} id={`${id}-bb`} wins={[{name: 'UART0', flag: board.flag, ring: board.ring ?? 0, jump: board.jump ?? 0}]} /> : null}
      {chair ? <Chair x={cx} y={floor - 80} k={1} /> : null}
      {porter && (porter.o ?? 1) > 0 ? <g transform={`translate(0,${porter.dy ?? 0})`}><Porter x={cx} y={floor - 80} k={1} headDrop={porter.head ?? 0} tap={porter.tap ?? 0} o={porter.o ?? 1} /></g> : null}
      {meter !== undefined ? <g>
        <rect x={cx + 150} y={floor - 300} width={34} height={240} rx={8} fill="#140e0a" stroke={H.brass} strokeWidth={3} />
        <rect x={cx + 156} y={floor - 66 - 228 * clamp01(meter)} width={22} height={228 * clamp01(meter)} rx={5} fill={meter > 0.5 ? '#e0574a' : '#d29922'} />
        <text x={cx + 167} y={floor - 30} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={22} fill={H.ink}>power</text>
      </g> : null}
      {extra}
    </svg>
  );
};

// ================================================================ S0501 The task that never returns: the porter's chair through days and nights
const SKY = ['#9cc4e4', '#e0905a', '#0b1428', '#e8b07a', '#9cc4e4'];
const HA = {x: 1060, y: 150, w: 760, h: 740};
export const S0501: React.FC = () => {
  const S = useS();
  const t = S.on('never') ? clamp01((S.f - S.at('never')) / 120) : 0;
  const ph = (t * 3) % 1;
  const skyCol = !S.on('never') || t >= 1 ? SKY[0] : mix(SKY, ph * 4);
  const day = Math.min(3, Math.floor(t * 3) + 1);
  const inf = S.lin('never', 14, 124);
  const sit = S.sp('sit', 0, {damping: 14});
  const tap = S.on('loop') ? (Math.floor((S.f - S.at('loop')) / 8) % 2) : 0;
  return (
    <>
      <CodePanel x={90} y={160} w={920} s={22} code={L.idle_body} o={S.lin('list', 10)} hl={[{at: 'never', a: 2, b: 2}, {at: 'loop', a: 7, b: 9}]} />
      <Note x={90} y={580} at="never" w={900} s={30}><M>-&gt; !</M> : never returns</Note>
      <Console x={90} y={660} w={760} s={24} cmd={V.commands.idle} lines={V.outputs.idle.map((l, i) => ({t: l, at: 'prints', d: i * 18}))} o={S.lin('prints', 10)} />
      <Sheet x={HA.x - 10} y={HA.y - 10} w={HA.w + 20} h={HA.h + 20} o={S.lin('list', 12)} />
      <div style={{position: 'absolute', left: HA.x, top: HA.y, width: HA.w, height: HA.h, opacity: S.lin('list', 12)}}>
        <Hall id="s51" w={HA.w} h={HA.h} sky={skyCol} porter={S.on('sit') ? {o: Math.min(1, sit * 1.5), dy: (1 - sit) * -50, tap} : undefined} />
      </div>
      {S.on('never') ? <Lab x={HA.x + HA.w / 2 + 160} y={HA.y + 150} s={30} c={H.ink} serif wt={700}>{inf > 0 ? <span>days: <span style={{opacity: inf}}>∞</span></span> : `days: ${day}`}</Lab> : null}
      <Illus at="list" />
    </>
  );
};
const hex = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
function mix(cols: string[], v: number) {
  const i = Math.min(cols.length - 2, Math.floor(v)), f = v - i;
  const a = hex(cols[i]), b = hex(cols[i + 1]);
  return `rgb(${a.map((x, k) => Math.round(lerp(x, b[k], f))).join(',')})`;
}

// ================================================================ S0502 Sleep between interrupts: the hall dims as the porter dozes
const HB2 = {x: 900, y: 150, w: 920, h: 760};
export const S0502: React.FC = () => {
  const S = useS();
  const f = S.f;
  const W = S.at('wfi'), K = S.at('wake'), A = S.at('again');
  const st = (a: number, d: number) => clamp01((f - a) / d);
  let stops = -2.5 * st(W, 30);
  if (f >= K) stops = -2.5 * (1 - st(K, 4));
  if (f >= A) stops = -2.5 * st(A + 6, 20);
  let head = st(W, 15);
  if (f >= K) head = 1 - st(K, 6);
  if (f >= A) head = st(A + 10, 14);
  const tap = f >= S.at('busy') && f < W ? Math.floor((f - S.at('busy')) / 8) % 2 : 0;
  let meter = 0.9 * st(S.at('busy'), 30);
  if (f >= W) meter = lerp(0.9, 0.06, st(W, 20));
  if (f >= K) meter = lerp(0.06, 0.45, st(K, 6));
  if (f >= A) meter = lerp(0.45, 0.06, st(A + 6, 16));
  const flag = f >= K ? st(K, 4) * (1 - st(A, 6)) : 0;
  const ring = f >= K && f < K + 24 ? Math.sin((f - K) * 1.4) * 16 * (1 - (f - K) / 24) : 0;
  return (
    <>
      <CodePanel x={90} y={190} w={760} s={24} code={L.sleeponexit} o={S.lin('sleeponexit', 10)} />
      <Note x={90} y={318} at="sleeponexit" d={10} w={760} s={28}>sleep-on-exit: back to sleep after each interrupt</Note>
      <CodePanel x={90} y={470} w={760} s={24} code={L.wfi} o={S.lin('wfi', 10)} />
      <Note x={90} y={598} at="wfi" d={10} w={760} s={28}><M>wfi</M>: wait for interrupt</Note>
      <Sheet x={HB2.x - 10} y={HB2.y - 10} w={HB2.w + 20} h={HB2.h + 20} o={S.lin('busy', 12)} />
      <Fx x={HB2.x} y={HB2.y} w={HB2.w} h={HB2.h} effects={[exposure({stops})]} style={{opacity: S.lin('busy', 12)}}>
        <Hall id="s52" w={HB2.w} h={HB2.h} porter={{head, tap}} meter={meter} board={{flag, ring, jump: ring ? 0.6 : 0}} />
      </Fx>
      <Illus at="busy" />
    </>
  );
};

// ================================================================ S0503 A debugger may lose sight: the spyhole breaks up
const SP = {cx: 1180, cy: 560, r: 300, rim: 40};
const SPW = 2 * SP.r;
export const S0503: React.FC = () => {
  const S = useS();
  const strength = 40 * S.ease('off', 36);
  return (
    <>
      <Note x={90} y={300} at="off" w={560} s={32}>on some chips, the debug unit is disabled during sleep</Note>
      <Note x={90} y={460} at="hw" w={560} s={32}>hardware-specific: check the chip's manual</Note>
      <Fx x={SP.cx - SP.r} y={SP.cy - SP.r} w={SPW} h={SPW} style={{opacity: S.lin('spy', 12)}}
        effects={strength > 0.2 ? [noiseDisplacement({center: [0.5, 0.5], radius: 0.47, strength, grainSize: 10, seed: 3})] : []}>
        <div style={{position: 'absolute', inset: 0, clipPath: `circle(${SP.r - 2}px at 50% 50%)`}}>
          <div style={{position: 'absolute', left: -60, top: -40, width: SPW + 120, height: SPW + 80}}>
            <Hall id="s53" w={SPW + 120} h={SPW + 80} porter={{head: 1}} board={{flag: 0}} />
          </div>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)'}} />
        </div>
      </Fx>
      <Svg>
        <g opacity={S.lin('spy', 12)}>
          <circle cx={SP.cx} cy={SP.cy} r={SP.r + SP.rim / 2} fill="none" stroke={H.brass} strokeWidth={SP.rim} />
          <circle cx={SP.cx} cy={SP.cy} r={SP.r + SP.rim} fill="none" stroke="#7a5c22" strokeWidth={4} />
          <circle cx={SP.cx} cy={SP.cy} r={SP.r} fill="none" stroke="#7a5c22" strokeWidth={4} />
          {S.on('hw') ? <g opacity={S.lin('hw', 12)} transform={`translate(${SP.cx + 200},${SP.cy + 250}) rotate(-38)`}>
            <rect x={-170} y={-24} width={340} height={48} rx={8} fill={H.brassL} stroke="#7a5c22" strokeWidth={2} />
            <text x={0} y={8} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={26} fill={H.enamelInk}>this chip, this configuration</text>
          </g> : null}
        </g>
      </Svg>
      <Lab x={SP.cx} y={SP.cy - SP.r - 110} s={34} c={H.brassL} serif wt={700} center o={S.lin('spy', 12)}>debugger</Lab>
      <Illus at="spy" />
    </>
  );
};

// ================================================================ S0504 Idle or priority-zero tasks, not both
const HD = {x: 160, y: 290, w: 1600, h: 650};
export const S0504: React.FC = () => {
  const S = useS();
  const walkIn = S.ease('wait', 60, 6);
  const sweep = S.on('never') ? clamp01((S.f - S.at('never')) / 70) : 0;
  const fade = lerp(1, 0.35, sweep);
  const split = S.ease('choose', 24);
  const ang = sweep * 720;
  const cx = HD.w / 2;
  const PW = 760;
  return (
    <>
      <Note x={160} y={150} at="never" w={1600} s={30}><M>idle</M> runs at priority {V.priority.idle} and never returns</Note>
      <Note x={160} y={210} at="choose" w={1600} s={30}>so: <M>idle</M> <b>or</b> priority-{V.priority.idle} software tasks</Note>
      {split < 1 ? <div style={{opacity: (1 - split) * S.lin('wait', 12)}}>
        <Sheet x={HD.x} y={HD.y} w={HD.w} h={HD.h} />
        <div style={{position: 'absolute', left: HD.x, top: HD.y, width: HD.w, height: HD.h}}>
          <Hall id="s54" w={HD.w} h={HD.h} porter={{}} extra={<g>
            <circle cx={cx} cy={120} r={70} fill="#e8dec6" stroke={H.brass} strokeWidth={6} />
            {Array.from({length: 12}, (_, i) => <line key={i} x1={cx + 58 * Math.sin(i * Math.PI / 6)} y1={120 - 58 * Math.cos(i * Math.PI / 6)} x2={cx + 66 * Math.sin(i * Math.PI / 6)} y2={120 - 66 * Math.cos(i * Math.PI / 6)} stroke="#3a2a1a" strokeWidth={3} />)}
            <line x1={cx} y1={120} x2={cx + 52 * Math.sin(ang * Math.PI / 180)} y2={120 - 52 * Math.cos(ang * Math.PI / 180)} stroke="#3a2a1a" strokeWidth={5} strokeLinecap="round" />
            <Figure x={lerp(HD.w + 80, cx + 230, walkIn)} y={HD.h - 120} k={1} c={H.sw} walk={walkIn < 1 ? S.f / 16 : 0} o={fade} />
            <text x={cx + 230} y={HD.h - 330} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={26} fill={H.sw} opacity={S.lin('wait', 12, 60) * fade}>priority 0 software task</text>
          </g>} />
        </div>
      </div> : null}
      {split > 0 ? <>
        {[0, 1].map(side => (
          <div key={side} style={{position: 'absolute', left: HD.x + side * (PW + 80) + (side ? 1 : -1) * (1 - split) * 60, top: HD.y, width: PW, height: HD.h, opacity: split}}>
            <Sheet x={0} y={0} w={PW} h={HD.h} />
            <svg width={PW} height={HD.h} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={0} y1={HD.h - 120} x2={PW} y2={HD.h - 120} stroke={H.inkDim} strokeWidth={3} />
              <Chair x={PW / 2} y={HD.h - 200} />
              <Porter x={PW / 2} y={HD.h - 200} c={side ? H.sw : H.idle} />
              <text x={PW / 2} y={70} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={side ? H.sw : H.idle}>{side ? 'async tasks at priority 0' : 'idle'}</text>
            </svg>
          </div>
        ))}
        <Lab x={960} y={HD.y + HD.h / 2 - 40} s={64} c={H.brassL} serif wt={700} center o={S.lin('choose', 12, 16)}>or</Lab>
      </> : null}
      <Illus at="wait" />
    </>
  );
};
void C; void rgba; void interpolate; void CL;
