// Scenes for section 5: The system tick (S5-1 … S5-4)
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Draw, Wheel, Stopwatch, Code, lerp, clamp01, mix, txt, mo, Verdict, useClicks} from '../motifs';

// S5-1: one millisecond's pulse tiled into a train, stepping the wheel
export const F13: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const SX = 100, SY = 190, SW = 900, SH = 210, WIN = 100, W0 = 400; // scope and its one-ms window (local x 400..500)
  const tileOn = S.on('5.76s') && !S.on('5.76s', 45);
  const train = S.on('5.76s', 45);
  // spacing: 100 px per ms; packs tight on "44,100" and relaxes; halves on "faster"
  const pack = S.on('13.16s') ? Math.sin(clamp01(S.lin('13.16s', 40)) * Math.PI) : 0;
  const fast = S.ease('31.08s', 16);
  const sp = WIN * (1 - 0.72 * pack) * (1 - 0.5 * fast);
  const step = clicks(['7.76s', '8.72s', '9.68s']);
  const counter = 1040 + Math.round(step);
  const allLit = S.ease('17.24s', 12);
  const pulse = (cx: number, k: number) => <path key={k} d={`M${cx - 50},170 L${cx - 14},170 L${cx - 14},50 L${cx + 14},50 L${cx + 14},170 L${cx + 50},170`} fill="none" stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />;
  const WC = [1480, 380], WR = 220;
  // rose blips from the scope to the booth, doubling on "overhead."
  const blipOn = S.on('7.76s') && !S.on('7.76s', 66) || S.on('31.08s');
  const per = S.on('33.24s') ? 12 : 24;
  return (
    <>
      <Svg>
        {S.on('1.20s') ? <g opacity={S.ease('1.20s', 14)}><Wheel cx={WC[0]} cy={WC[1]} R={WR} step={step} counter={S.on('7.76s') ? counter : ''} cars={Array.from({length: 12}, () => ({c: allLit > 0.5 ? C.gold : C.slate, fill: 0.22 + 0.3 * allLit}))} /></g> : null}
        {S.on('2.24s') ? <rect x={SX} y={SY} width={SW} height={SH} rx={14} fill={rgba(C.gold, 0.05)} stroke={rgba(C.gold, 0.55)} strokeWidth={3} opacity={S.ease('2.24s', 12)} /> : null}
        {train ? (
          <g transform={`translate(${SX},${SY})`}>
            <clipPath id="scopeclip"><rect x={4} y={0} width={SW - 8} height={SH} /></clipPath>
            <g clipPath="url(#scopeclip)">{Array.from({length: 40}, (_, i) => pulse(W0 + WIN / 2 + (i - 20) * sp, i))}</g>
          </g>
        ) : null}
        {blipOn ? Array.from({length: 3}, (_, i) => {
          const t = ((S.f / per) + i / 3) % 1;
          const x = lerp(SX + SW + 10, WC[0] - WR - 20, t), y = lerp(SY + 110, WC[1], t);
          return <circle key={i} cx={x} cy={y} r={8} fill={C.rose} opacity={0.9} />;
        }) : null}
      </Svg>
      {/* the one-millisecond window, tiled across the scope */}
      {S.on('2.24s') && !train ? (
        <Fx x={SX} y={SY} w={SW} h={SH} effects={tileOn ? [tile({horizontal: true, vertical: false})] : []}>
          <svg width={SW} height={SH} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('2.24s', 12)}}>
            <rect x={W0 + 1} y={10} width={WIN - 2} height={SH - 20} fill="rgba(255,191,94,0.06)" stroke="rgba(255,191,94,0.4)" strokeWidth={2} />
            {pulse(W0 + WIN / 2, 0)}
          </svg>
        </Fx>
      ) : null}
      <Lb at="2.24s" d={6} x={SX + W0 - 10} y={SY + SH + 8} s={26} c={C.gold} wt={700} out="5.76s">1 ms</Lb>
      <Lb at="2.24s" x={SX} y={SY - 44} s={28} c={C.gold} wt={700}>timer interrupt</Lb>
      <Lb at="7.76s" x={WC[0] + 40} y={WC[1] + WR + 200} s={28} c={C.lilac} mono>gSystemTicks</Lb>
      <Illus x={1130} y={700} t="illustration" at="1.20s" />
      <Illus x={WC[0] - 220} y={WC[1] + WR + 206} t="for example" at="8.72s" />
      {/* three tags hop into cars */}
      {[['delays', -0.33], ['timeouts', 0], ['schedules', 0.33]].map(([t, a]: any, i) => {
        const ang = -Math.PI / 2 + a * 2;
        const x = WC[0] + Math.cos(ang) * (WR + 70), y = WC[1] + Math.sin(ang) * (WR + 60);
        return <In key={i} at="19.28s" d={i * 5} x={x - 90} y={y - 24} w={180} from="pop"><div style={{textAlign: 'center'}}><Pill c={C.gold} s={26}>{t}</Pill></div></In>;
      })}
      <Lb at="11.68s" x={1100} y={900} w={720} s={26} c={C.dim} wt={600} wrap>needn't be 1 ms: an audio system might tick at 44,100 Hz</Lb>
      {/* DelayMs */}
      <Lb at="24.96s" x={110} y={478} s={54} c={C.gold} wt={800}>≈</Lb>
      <Code x={170} y={470} w={640} s={32} at="22.88s" lines={[{t: 'void DelayMs(tTime delay);', at: '22.88s'}]} />
      {/* error bars: 1 ms with a tick's fuzz; 100 ms with the same fuzz, a sliver */}
      <Svg>
        {S.on('26.72s') ? (
          <g opacity={S.ease('26.72s', 10)}>
            <defs><linearGradient id="fz" x1="0" x2="1"><stop offset="0" stopColor={C.gold} stopOpacity={0.85} /><stop offset="1" stopColor={C.gold} stopOpacity={0} /></linearGradient></defs>
            <rect x={300} y={630} width={300} height={36} rx={6} fill={rgba(C.gold, 0.85)} />
            <rect x={300} y={630} width={300} height={36} rx={6} fill="url(#fz)" transform="translate(300,0)" />
            <text x={110} y={660} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>1 ms</text>
          </g>
        ) : null}
        {S.on('28.88s') ? (
          <g opacity={S.ease('28.88s', 10)}>
            <rect x={300} y={720} width={600} height={36} rx={6} fill={rgba(C.gold, 0.85)} />
            <rect x={900} y={720} width={6} height={36} fill="url(#fz)" />
            <text x={110} y={750} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>100 ms</text>
          </g>
        ) : null}
      </Svg>
      <Lb at="26.72s" d={8} x={920} y={630} s={26} c={C.dim} wt={600}>± a tick: poor</Lb>
      <Lb at="28.88s" d={8} x={920} y={720} s={26} c={C.dim} wt={600}>fine</Lb>
      <Lb at="35.28s" x={300} y={830} s={34} c={C.gold}>fenceposts</Lb>
      <Lb at="36.36s" x={600} y={830} s={34} c={C.gold}>jitter</Lb>
    </>
  );
};

// S5-2: queue-rail posts planted along 100 m
export const F14: React.FC = () => {
  const S = useS();
  const X0 = 200, M = 14, LY = 700; // 14 px per metre
  const X = (m: number) => X0 + m * M;
  const toTicks = S.ease('14.00s', 18);
  const plant = (i: number) => S.ease('7.20s', 8, i * 5);
  const eleven = S.ease('12.32s', 10);
  const count = S.on('12.32s') ? 11 : S.on('7.20s') ? Math.min(10, 1 + Math.floor((S.f - S.at('7.20s')) / 5)) : null;
  const red = S.on('9.68s') && !S.on('12.32s');
  const ph = lerp(110, 34, toTicks);
  const gaps = S.ease('17.04s', 14);
  const brk = S.ease('19.44s', 14);
  const extra = S.ease('20.96s', 10);
  return (
    <>
      <H color={C.gold} at="0.00s">Fenceposts</H>
      <Svg>
        {S.on('1.84s') ? <line x1={X(0)} y1={LY} x2={X(0) + 1400 * S.ease('1.84s', 20)} y2={LY} stroke={mix(C.slate, C.gold, toTicks)} strokeWidth={8} strokeLinecap="round" /> : null}
        {gaps > 0 ? Array.from({length: 10}, (_, i) => <rect key={i} x={X(i * 10) + 6} y={LY - 30} width={140 - 12} height={24} rx={4} fill={rgba(C.gold, 0.3 * gaps)} />) : null}
        {S.on('4.64s') ? <g opacity={S.ease('4.64s', 10) * (1 - toTicks)}><path d={`M${X(0)},${LY + 40} L${X(0)},${LY + 54} L${X(10)},${LY + 54} L${X(10)},${LY + 40}`} stroke={C.dim} strokeWidth={3} fill="none" /><text x={X(5)} y={LY + 92} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={26}>10 m</text></g> : null}
        {Array.from({length: 11}, (_, i) => {
          const p = i < 10 ? plant(i) : eleven;
          if (p <= 0) return null;
          const x = X(i * 10);
          const lit = i === 10 ? 0 : 0;
          return (
            <g key={i} opacity={Math.min(1, p * 1.5)} transform={`translate(0,${(1 - p) * -40})`}>
              <rect x={x - 8} y={LY - ph} width={16} height={ph} rx={4} fill={C.gold} />
              <text x={x} y={LY - ph - 16} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={1 - toTicks}>{i + 1}</text>
              {lit ? null : null}
            </g>
          );
        })}
        {red ? <g><rect x={X(100) - 14} y={LY - 120} width={28} height={120} rx={6} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="8 6" /></g> : null}
        {brk > 0 ? <path d={`M${X(20)},${LY + 30} L${X(20)},${LY + 50} L${X(20) + (X(70) - X(20)) * brk},${LY + 50}${brk > 0.98 ? ` L${X(70)},${LY + 30}` : ''}`} stroke={C.blue} strokeWidth={4} fill="none" /> : null}
        {extra > 0 ? <g opacity={extra}><rect x={X(80) - 12} y={LY - 48} width={24} height={52} rx={5} fill={C.green} /><circle cx={X(80)} cy={LY - 22} r={30} fill={rgba(C.green, 0.25)} /></g> : null}
      </Svg>
      <Lb at="1.84s" x={X(0) - 40} y={LY + 30} s={28} c={C.dim} wt={600} out="14.00s">0 m</Lb>
      <Lb at="1.84s" x={X(100) - 50} y={LY + 30} s={28} c={C.dim} wt={600} out="14.00s">100 m</Lb>
      <Lb at="1.84s" d={10} x={X(0)} y={LY + 120} s={26} c={C.dim} wt={600} out="14.00s">the queue rail to the wheel's platform</Lb>
      <Illus x={X(0) + 520} y={LY + 124} at="1.84s" />
      {S.on('6.16s') && !S.on('7.20s') ? <div style={{position: 'absolute', left: X(50) - 30, top: LY - 200, ...txt(110, 800, C.gold)}}>?</div> : null}
      {count !== null ? (
        <div style={{position: 'absolute', left: 1360, top: 300, display: 'flex', alignItems: 'baseline', gap: 18}}>
          <span style={txt(110, 800, red ? C.red : count === 11 ? C.green : C.text, true)}>{count}</span>
          <span style={txt(34, 700, C.dim)}>posts</span>
        </div>
      ) : null}
      {S.on('12.32s') ? <div style={{position: 'absolute', left: 1360, top: 450, opacity: S.ease('12.32s', 10)}}><Verdict ok s={34}>10 gaps, 11 posts</Verdict></div> : null}
      <Lb at="16.32s" x={X(0)} y={LY - 200} s={34} c={C.gold}>ticks = posts</Lb>
      <Lb at="17.04s" x={X(0) + 330} y={LY - 200} s={34} c={C.gold}>milliseconds = gaps</Lb>
      <Lb at="19.44s" x={X(20)} y={LY + 64} s={28} c={C.blue}>a whole delay</Lb>
      <Lb at="20.96s" x={X(80) - 60} y={LY + 64} s={28} c={C.green}>one more tick</Lb>
    </>
  );
};

// S5-3: pause — five ticks from half-way; a stopwatch started between two ticks
export const F15: React.FC = () => {
  const S = useS();
  const LY = 520, TX = (n: number) => 200 + (n - 1) * 150; // tick n
  const CALLX = TX(3.5), MS = 150; // 1 ms = 150 px from the call
  const drop = S.ease('7.24s', 14);
  const callX = lerp(TX(5.5), CALLX, drop);
  const counted = S.on('s2') ? Math.min(5, 1 + Math.floor((S.f - S.at('s2')) / 6)) + (S.on('24.27s') ? 1 : 0) : 0;
  const sw = S.on('s2') ? clamp01((S.f - S.at('s2')) / 60) : 0;
  return (
    <>
      <Svg>
        <g opacity={S.ease('0.56s', 14)}>
          <line x1={120} y1={LY} x2={1800} y2={LY} stroke={C.gold} strokeWidth={5} />
          {Array.from({length: 11}, (_, i) => (
            <g key={i}>
              <line x1={TX(i + 1)} y1={LY - 26} x2={TX(i + 1)} y2={LY + 26} stroke={C.gold} strokeWidth={6} />
              <text x={TX(i + 1)} y={LY - 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{i + 1}</text>
            </g>
          ))}
        </g>
        {/* the first short gap, lit */}
        {S.on('19.03s') ? <rect x={CALLX} y={LY - 16} width={TX(4) - CALLX} height={32} rx={6} fill={rgba(C.gold, 0.45)} opacity={S.ease('19.03s', 10)} /> : null}
        {/* the call arrow */}
        {S.on('3.60s') ? (
          <g opacity={S.ease('3.60s', 10)}>
            <line x1={callX} y1={LY - 170 + drop * 60} x2={callX} y2={LY - 66 + drop * 30} stroke={C.blue} strokeWidth={6} />
            <path d={`M${callX - 14},${LY - 78 + drop * 30} L${callX + 14},${LY - 78 + drop * 30} L${callX},${LY - 54 + drop * 30} Z`} fill={C.blue} />
          </g>
        ) : null}
        {/* brackets on the ms axis */}
        {S.on('22.51s') ? (
          <g opacity={S.ease('22.51s', 10)}>
            <path d={`M${CALLX + 4.5 * MS},${LY + 150} L${CALLX + 4.5 * MS},${LY + 166} L${CALLX + 5 * MS},${LY + 166} L${CALLX + 5 * MS},${LY + 150}`} stroke={C.red} strokeWidth={5} fill="none" />
          </g>
        ) : null}
        {S.on('26.91s') ? <path d={`M${CALLX},${LY + 210} L${CALLX},${LY + 226} L${CALLX + 5.5 * MS},${LY + 226} L${CALLX + 5.5 * MS},${LY + 210}`} stroke={C.green} strokeWidth={5} fill="none" opacity={S.ease('26.91s', 10)} /> : null}
        {S.on('22.51s') ? <line x1={CALLX + 5 * MS} y1={LY + 40} x2={CALLX + 5 * MS} y2={LY + 250} stroke={C.dim} strokeWidth={3} strokeDasharray="6 6" opacity={S.ease('22.51s', 10)} /> : null}
        {S.on('s2') ? <Stopwatch x={CALLX - 150} y={LY - 110} a={sw * 1.2} s={1.1} /> : null}
      </Svg>
      <Lb at="6.64s" x={callX - 110} y={LY - 236 + drop * 60} s={30} c={C.blue} mono>DelayMs(5)</Lb>
      {S.on('9.04s') ? <div style={{position: 'absolute', left: 1150, top: 300, ...txt(32, 700, C.text), opacity: S.ease('9.04s', 10)}}>ticks counted: <span style={txt(36, 800, C.gold, true)}>{counted} / {S.on('24.27s') ? 6 : 5}</span></div> : null}
      <In at="12.16s" x={100} y={140} w={1450}><div style={txt(42, 700, C.text)}>It counts 5 ticks. How long does it really wait?</div></In>
      <Ring x={1760} y={190} />
      {/* counts and real times under ticks 4–9 */}
      {Array.from({length: 6}, (_, i) => {
        const k = i < 5 ? (i === 4 ? '17.47s' : null) : '24.27s';
        const on = i < 5 ? counted > i : S.on('24.27s');
        if (!on) return null;
        void k;
        return (
          <div key={i} style={{position: 'absolute', left: TX(4 + i) - 60, top: LY + 40, width: 120, textAlign: 'center'}}>
            <div style={txt(34, 800, i === 5 ? C.green : C.gold, true)}>{i + 1}</div>
            <div style={txt(24, 600, C.dim, true)}>{['0.5', '1.5', '2.5', '3.5', '4.5', '5.5'][i]} ms</div>
          </div>
        );
      })}
      {S.on('19.03s') ? <div style={{position: 'absolute', left: CALLX - 10, top: LY + 40, ...txt(24, 700, C.gold, true), opacity: S.ease('19.03s', 10)}}>0.5</div> : null}
      {S.on('22.51s') ? <div style={{position: 'absolute', left: CALLX + 5.1 * MS, top: LY + 136, opacity: S.ease('22.51s', 10)}}><Verdict ok={false} s={30}>short by 0.5 ms</Verdict></div> : null}
      {S.on('26.91s') ? <div style={{position: 'absolute', left: CALLX + 5.6 * MS, top: LY + 196, opacity: S.ease('26.91s', 10)}}><Verdict ok s={30}>at least 5</Verdict></div> : null}
      <Lb at="22.51s" x={CALLX + 5 * MS - 40} y={LY + 254} s={24} c={C.dim} wt={600}>5 ms</Lb>
      <Lb at="28.27s" x={100} y={850} s={36} c={C.text} mono>n ticks ⇒ between n − 1 and n ms</Lb>
      <Lb at="33.71s" x={100} y={910} s={36} c={C.green} mono>n + 1 ticks ⇒ at least n ms</Lb>
    </>
  );
};

// S5-4: two range bars on a millisecond ruler
export const F16: React.FC = () => {
  const S = useS();
  const X0 = 300, W = 1400, RY = 380;
  const resc = S.ease('20.64s', 24);
  const maxMs = lerp(2, 100, resc);
  const X = (ms: number) => X0 + (ms / maxMs) * W;
  const L1 = 520, L2 = 680;
  const b1 = S.ease('4.96s', 26), b1h = S.ease('7.28s', 14);
  const b1L = lerp(1, lerp(0.4, 0.004, b1h), b1);
  const b2s = S.ease('10.88s', 10), b2r = S.ease('12.64s', 20), b2c = S.ease('13.60s', 10);
  const b2R = lerp(1, lerp(1.85, 1.996, b2c), b2r);
  return (
    <>
      <H color={C.gold} at="0.00s">Pick your side</H>
      <Svg>
        {S.on('0.88s') ? (
          <g opacity={S.ease('0.88s', 12)}>
            <line x1={X0} y1={RY} x2={X0 + W} y2={RY} stroke={C.gold} strokeWidth={5} />
            {[0, 1, 2].map(v => <g key={v} opacity={1 - resc}><line x1={X(v)} y1={RY - 18} x2={X(v)} y2={RY + 18} stroke={C.gold} strokeWidth={5} /><text x={X(v)} y={RY - 30} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>{v === 0 ? '0' : `${v} ms`}</text></g>)}
            {[0, 50, 100].map(v => <g key={v} opacity={resc}><line x1={X(v)} y1={RY - 18} x2={X(v)} y2={RY + 18} stroke={C.gold} strokeWidth={5} /><text x={X(v)} y={RY - 30} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30}>{v === 0 ? '0' : `${v} ms`}</text></g>)}
          </g>
        ) : null}
        {S.on('2.84s') ? [L1, L2].map((y, i) => <rect key={i} x={X0} y={y - 30} width={W} height={60} rx={12} fill={rgba(C.slate, 0.06)} stroke={rgba(C.slate, 0.35)} strokeWidth={2} strokeDasharray="10 8" opacity={S.ease('2.84s', 12, i * 4)} />) : null}
        {S.on('4.96s') ? <rect x={X(b1L)} y={L1 - 22} width={Math.max(2, X(1) - X(b1L))} height={44} rx={10} fill={rgba(C.gold, 0.8)} /> : null}
        {S.on('10.88s') ? <rect x={X(1)} y={L2 - 22} width={Math.max(2, (X(b2R) - X(1)) * b2s)} height={44} rx={10} fill={rgba(C.gold, 0.8)} /> : null}
      </Svg>
      <Lb at="4.00s" x={90} y={L1 - 22} s={34} c={C.text}>count 1</Lb>
      <Lb at="9.92s" x={90} y={L2 - 22} s={34} c={C.text}>count 2</Lb>
      <Lb at="7.28s" x={X0} y={L1 + 36} s={26} c={C.dim} wt={600} out="20.64s">never more than 1 ms; as little as one processor cycle</Lb>
      <Lb at="13.60s" x={X0 + 700} y={L2 + 36} s={26} c={C.dim} wt={600} out="20.64s">at least 1 ms; up to 2 ms, less a cycle</Lb>
      <Code x={X0} y={790} w={760} s={30} at="18.48s" lines={[{t: 'DelayMs(1); // waits 1 to 2 ms', at: '18.48s'}]} />
      <Illus x={X0 + 790} y={810} t="for example" at="18.48s" />
      <Lb at="20.64s" d={14} x={X0 + 260} y={L1 - 22} s={34} c={C.gold}>hardly matters</Lb>
    </>
  );
};
