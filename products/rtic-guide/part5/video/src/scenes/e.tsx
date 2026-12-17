// Chapter 7: inside the timekeeper (S0701–S0705).
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {W, ez, lin, lerp, clamp01, Title, Lab, Illus, Cap, TaskCard, Svg, TimeRule, TR, trX} from '../motifs';
import {V, fmtInt} from '../values';

// ---------------------------------------------------------------- S0701 A queue of wake-up times
const PAGE = {x: 180, y: 200, w: 780, h: 520};
const ROWY = (k: number) => PAGE.y + 130 + k * 78;
const R71: TR = {x: 180, y: 860, w: 1520, t0: 0, t1: 2000};
export const S0701: React.FC = () => {
  const S = useS();
  const arr = V.timer_queue.arrivals;                 // [[1000, blink], [1500, timeout], [1200, sensor]]
  const cues = ['a1', 'a2', 'a3'];
  const [c0, c1, c2] = V.timer_queue.compares;
  const set = ez(S, 'set', 16);
  const fireP = ez(S, 'fire', 20);
  const fired = S.on('fire', 20);
  const glowP = S.on('fire', 16) ? Math.sin(Math.PI * clamp01((S.f - S.at('fire', 16)) / 40)) : 0;
  const lift = ez(S, 'fire', 20, 50);
  const now = S.on('fire') ? lerp(600, c0, fireP) : S.on('set') ? 600 : 0;
  // rank of each entry among those present (sorted by time); after the fire, the first is gone
  const present = arr.map((_, i) => S.on(cues[i]));
  const rank = (i: number) => {
    let k = 0;
    arr.forEach(([w], j) => { if (j !== i && present[j] && w < arr[i][0]) k++; });
    return k;
  };
  const slide = ez(S, 'a3', 14, 6);
  const rowY = (i: number) => {
    let k = rank(i);
    if (i === 1 && S.on('a3')) k = lerp(1, 2, slide);
    if (i !== 0 && lift > 0) k -= lift;
    return ROWY(k);
  };
  const reg = !S.on('set') ? '' : lift > 0.5 ? String(c1) : String(c0);
  const Row: React.FC<{i: number}> = ({i}) => {
    const [w, who] = arr[i];
    return <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, color: '#2a2210', whiteSpace: 'pre'}}>{`${w} ms: ${who}`}</div>;
  };
  return (
    <>
      <Title>A queue of wake-up times</Title>
      <div style={{position: 'absolute', left: PAGE.x, top: PAGE.y, width: PAGE.w, height: PAGE.h, background: W.paper, borderRadius: 6, boxShadow: '0 18px 40px rgba(0,0,0,0.5)', opacity: ez(S, 'page', 14)}}>
        <div style={{position: 'absolute', left: 40, top: 30, fontFamily: FONT, fontSize: 30, fontWeight: 800, letterSpacing: 3, color: '#5a4520', textTransform: 'uppercase'}}>predicted events</div>
        {[0, 1, 2, 3, 4].map(k => <div key={k} style={{position: 'absolute', left: 30, right: 30, top: 120 + k * 78, height: 2, background: rgba('#5a4520', 0.25)}} />)}
      </div>
      {arr.map(([w], i) => {
        if (!present[i]) return null;
        const o = ez(S, cues[i], 12);
        const y = rowY(i);
        if (i === 0) {
          const strike = ez(S, 'fire', 10, 24);
          return (
            <div key={i} style={{position: 'absolute', left: PAGE.x + 10, top: y - 40 - 70 * lift, opacity: o * (1 - lift)}}>
              <Fx x={0} y={0} w={500} h={130} effects={glowP > 0 ? [glow({radius: 34, intensity: 2.2 * glowP, threshold: 0.3, color: '#ffb02e'})] : []}>
                <div style={{position: 'absolute', left: 30, top: 40, padding: '2px 10px', borderRadius: 6, background: glowP > 0 ? rgba('#ffb02e', glowP) : 'transparent'}}><Row i={0} /></div>
                <div style={{position: 'absolute', left: 36, top: 62, width: 330 * strike, height: 4, background: '#7a1f1f'}} />
              </Fx>
            </div>
          );
        }
        return <div key={i} style={{position: 'absolute', left: PAGE.x + 50, top: y, opacity: o, transform: `translateX(${(1 - o) * 20}px)`}}><Row i={i} /></div>;
      })}
      {/* the compare register, and the line from the top row */}
      <Svg>
        {set > 0 ? <line x1={PAGE.x + PAGE.w - 60} y1={ROWY(0) + 20} x2={lerp(PAGE.x + PAGE.w - 60, 1170, set)} y2={lerp(ROWY(0) + 20, 340, set)} stroke={W.amber} strokeWidth={3} opacity={1 - lift} /> : null}
        <TimeRule r={R71} minor={100} major={500} now={S.on('set') ? now : undefined} />
      </Svg>
      <div style={{position: 'absolute', left: 1170, top: 280, width: 300, opacity: ez(S, 'set', 12), borderRadius: 12, background: W.night, border: `3px solid ${W.brass}`, padding: '14px 20px'}}>
        <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, color: W.brassL}}>COMPARE REGISTER</div>
        <div style={{fontFamily: MONO, fontSize: 52, fontWeight: 800, color: W.amber}}>{reg}</div>
      </div>
      <Illus x={PAGE.x} y={PAGE.y + PAGE.h + 14} />
      <Cap x={1100} y={460} w={720} s={24} o={ez(S, 'page', 14, 10)}>timer queue: every pending wait, earliest first</Cap>
      <Cap x={1100} y={540} w={720} s={24} o={ez(S, 'page', 14, 60)}>the timer is set to fire at the first one</Cap>
      <Cap x={1100} y={620} w={720} s={24} o={ez(S, 'a1', 14)}><span style={{color: C.dim, fontStyle: 'italic'}}>illustration:</span> waits arrive at {arr.map(a => a[0]).join(', ')} ms</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Nothing to run out of
export const S0702: React.FC = () => {
  const S = useS();
  const items = [{who: 'sensor', w: V.timer_queue.order[1], x: 520}, {who: 'timeout', w: V.timer_queue.order[2], x: 900}, {who: 'blink', w: V.consts.third_wait, x: 1280}];
  const clip = ez(S, 'clip', 24);
  const thread = ez(S, 'thread', 30);
  const arrive = ez(S, 'room', 24);
  const ext = ez(S, 'room', 20, 24);
  const cs = ez(S, 'cs', 14);
  const HX = 240, HY = 470;
  const cardY = 420;
  const pt = (i: number): [number, number] => [items[i].x + 70, cardY + 70];
  return (
    <>
      <Title>Nothing to run out of</Title>
      {items.map((it, i) => {
        const o = i < 2 ? 1 : arrive;
        const dx = i < 2 ? 0 : (1 - arrive) * 300;
        const fromY = i < 2 ? lerp(700, 0, clip) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: it.x + dx, top: 260, opacity: o}}>
            <TaskCard x={0} y={0} name={it.who === 'blink' ? 'a new wait' : it.who} kind="sw" s={26} w={240} />
            <div style={{position: 'absolute', left: 40, top: 66 + fromY * 0.2, width: 160, height: 100, opacity: i < 2 ? clip : 1, background: W.paper, borderRadius: 4, boxShadow: '0 8px 20px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: '#2a2210', transform: `rotate(${i % 2 ? 2 : -2}deg)`}}>{it.w}</div>
            <div style={{position: 'absolute', left: 104, top: 54, width: 32, height: 22, borderRadius: 4, background: W.brass, border: `2px solid ${W.brassD}`, opacity: i < 2 ? clip : 1}} />
          </div>
        );
      })}
      <Svg>
        {thread > 0 ? (() => {
          const pts: [number, number][] = [[HX + 60, HY], pt(0), pt(1)];
          let d = `M ${pts[0][0]} ${pts[0][1]}`;
          for (let i = 1; i < pts.length; i++) d += ` Q ${(pts[i - 1][0] + pts[i][0]) / 2} ${HY + 120} ${pts[i][0]} ${pts[i][1]}`;
          const L = 1400;
          return <path d={d} fill="none" stroke={W.red} strokeWidth={3} strokeDasharray={`${L * thread} ${L}`} />;
        })() : null}
        {ext > 0 ? <path d={`M ${pt(1)[0]} ${pt(1)[1]} Q ${(pt(1)[0] + pt(2)[0]) / 2} ${HY + 120} ${pt(2)[0]} ${pt(2)[1]}`} fill="none" stroke={W.red} strokeWidth={3} strokeDasharray={`${500 * ext} 500`} /> : null}
      </Svg>
      {thread > 0 ? <div style={{position: 'absolute', left: HX - 20, top: HY - 22, opacity: thread, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.bg, background: W.amber, padding: '4px 14px', borderRadius: 8}}>head</div> : null}
      {cs > 0 ? <div style={{position: 'absolute', left: 1660, top: 190, opacity: cs, textAlign: 'center'}}>
        <svg width={130} height={60}><ellipse cx={65} cy={30} rx={56} ry={18} fill="none" stroke={W.brass} strokeWidth={8} /></svg>
        <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim, fontStyle: 'italic'}}>callback</div>
      </div> : null}
      <Illus x={100} y={640} />
      <Cap x={100} y={700} w={1720} s={26} o={ez(S, 'clip', 14, 10)}>each list entry lives inside the waiting future itself</Cap>
      <Cap x={100} y={780} w={1720} s={26} o={ez(S, 'room', 14)}>so the list never fills and never allocates</Cap>
      <Cap x={100} y={860} w={1720} s={26} o={cs}>a global critical section guards it, as with channels</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Any timer with a compare
export const S0703: React.FC = () => {
  const S = useS();
  const BX = 140, BY = 190, BW = 1220, BH = 440;
  const spec = [
    {name: 'SysTick', note: 'fixed tick rate, simple, some overhead, only while the core runs', ovf: false},
    {name: 'RP2040 timer', note: 'long waits without interrupts', ovf: true},
    {name: 'nRF52 RTC', note: 'the RTC and ordinary timers', ovf: true},
  ];
  const sx = (i: number) => BX + 40 + i * 290;
  const cmp = (i: number) => ez(S, 'cmp', 12, i * 12);
  const ovf = ez(S, 'ovf', 14);
  const core = ez(S, 'core', 14);
  const longP = ez(S, 'long', 20);
  const run = (i: number) => (i === 0 && S.on('core') ? S.at('core') : S.f);
  return (
    <>
      <Title>Any timer with a compare</Title>
      <Svg>
        <rect x={BX} y={BY} width={BW} height={BH} rx={14} fill={W.woodD} stroke={W.wood} strokeWidth={8} />
        <rect x={BX + 16} y={BY + 16} width={BW - 32} height={BH - 32} rx={8} fill={rgba(W.night, 0.9)} />
        <line x1={BX + 40} y1={BY + 30} x2={BX + 300} y2={BY + 30} stroke={rgba('#ffffff', 0.25)} strokeWidth={4} strokeLinecap="round" />
        {spec.map((s, i) => {
          const x = sx(i), y = BY + 70;
          const tick = (run(i) * 2) % 24;
          return (
            <g key={i}>
              <circle cx={x + 120} cy={y - 18} r={7} fill={W.red} />
              <rect x={x} y={y} width={240} height={200} rx={10} fill="#1d2633" stroke={rgba(W.wire, 0.7)} strokeWidth={2} />
              {[...Array(7)].map((_, k) => <rect key={k} x={x - 10} y={y + 20 + k * 25} width={10} height={8} fill={W.wire} />)}
              {[...Array(7)].map((_, k) => <rect key={k} x={x + 240} y={y + 20 + k * 25} width={10} height={8} fill={W.wire} />)}
              {/* the count strip */}
              <rect x={x + 20} y={y + 30} width={200} height={34} rx={4} fill={W.night} />
              {i === 1 && longP > 0 ? <path d={`M ${x + 26} ${y + 58} Q ${x + 120} ${y + 58 - 60 * longP} ${x + 214} ${y + 58}`} fill="none" stroke={W.amber} strokeWidth={3} opacity={longP} /> : null}
              {!(i === 1 && longP > 0) ? [...Array(9)].map((_, k) => <line key={k} x1={x + 26 + ((k * 24 + tick) % 190)} y1={y + 36} x2={x + 26 + ((k * 24 + tick) % 190)} y2={y + 58} stroke={W.brassL} strokeWidth={2} />) : null}
              {/* the compare register */}
              <rect x={x + 20} y={y + 90} width={120} height={40} rx={4} fill={W.brassD} />
              <text x={x + 80} y={y + 117} textAnchor="middle" fill={W.paper} fontFamily={MONO} fontSize={17} fontWeight={700}>CMP</text>
              {cmp(i) > 0 ? <ellipse cx={x + 80} cy={y + 110} rx={78 * cmp(i)} ry={34 * cmp(i)} fill="none" stroke={W.amber} strokeWidth={4} /> : null}
              {s.ovf ? <><rect x={x + 160} y={y + 90} width={62} height={40} rx={4} fill={rgba(W.wire, 0.35)} />
                <text x={x + 191} y={y + 117} textAnchor="middle" fill={W.paper} fontFamily={MONO} fontSize={15} fontWeight={700}>OVF</text>
                {ovf > 0 ? <ellipse cx={x + 191} cy={y + 110} rx={44} ry={32} fill="none" stroke={W.amber} strokeWidth={3} strokeDasharray="6 5" opacity={ovf} /> : null}</> : null}
              {i === 0 && core > 0 ? <path d={`M ${x + 214} ${y + 150} a 22 22 0 1 0 22 26 a 17 17 0 1 1 -22 -26 Z`} fill={W.paper} opacity={core} /> : null}
              <text x={x + 120} y={y + 240} textAnchor="middle" fill={W.paper} fontFamily={FONT} fontStyle="italic" fontSize={28} fontWeight={700}>{s.name}</text>
            </g>
          );
        })}
        {/* the empty fourth pin */}
        <circle cx={sx(3) + 90} cy={BY + 52} r={7} fill={W.red} />
        <rect x={sx(3)} y={BY + 70} width={180} height={200} rx={10} fill="none" stroke={rgba(W.wire, 0.35)} strokeWidth={2} strokeDasharray="6 6" />
        {S.on('flag') ? <g opacity={ez(S, 'flag', 12)}><line x1={sx(3) + 90} y1={BY + 52} x2={sx(3) + 90} y2={BY + 120} stroke={W.wire} strokeWidth={3} /><path d={`M ${sx(3) + 90} ${BY + 64} l 64 14 l -64 14 Z`} fill={W.amber} /><text x={sx(3) + 90} y={BY + 160} textAnchor="middle" fill={W.amber} fontFamily={MONO} fontSize={22} fontWeight={700}>feature</text></g> : null}
      </Svg>
      {spec.map((s, i) => <div key={i} style={{position: 'absolute', left: sx(i) - 10, top: BY + 340, width: 260, fontFamily: FONT, fontSize: 21, fontWeight: 600, color: rgba(W.ink, 0.85), textAlign: 'center', lineHeight: 1.3, opacity: ez(S, ['core', 'long', 'long'][i], 12, i === 2 ? 40 : 0)}}>{s.note}</div>)}
      {S.on('crate') ? <div style={{position: 'absolute', left: 1440, top: 300, width: 320, height: 260, opacity: ez(S, 'crate', 14), border: `3px solid ${rgba(W.glass, 0.7)}`, borderRadius: 12, background: rgba(W.glass, 0.06), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 18, boxSizing: 'border-box'}}>
        <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: W.glass}}>your crate</span>
      </div> : null}
      <Illus x={BX} y={BY + BH + 12} />
      <Cap x={100} y={810} w={1000} s={23} o={ez(S, 'cmp', 14)}>to drive scheduling, a timer needs a compare match (and, optionally, an overflow interrupt) · implement the <span style={{fontFamily: MONO, color: C.ty}}>Monotonic</span> trait</Cap>
      <Cap x={1140} y={810} w={680} s={23} o={ez(S, 'flag', 14)}>new ones: in the main repository behind a feature flag, or in your own crate</Cap>
    </>
  );
};

// ---------------------------------------------------------------- the counter dial (S0704, S0705)
const FULL = 2 ** V.race.bits;
/** angle (radians) of a count: zero at three o'clock, increasing clockwise, so the lower counts sweep the lower half */
const ang = (c: number) => (c / FULL) * 2 * Math.PI;
const Dial: React.FC<{cx: number; cy: number; r: number; hand: number; shade?: number; lit?: number; halfMark?: number; label?: string}> = ({cx, cy, r, hand, shade = 0, lit = 0, halfMark = 0, label}) => {
  const a = ang(hand);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={W.night} stroke={W.brass} strokeWidth={6} />
      {shade > 0 ? <g opacity={shade}>
        <path d={`M ${cx} ${cy} L ${cx + r - 6} ${cy} A ${r - 6} ${r - 6} 0 0 1 ${cx - r + 6} ${cy} Z`} fill={rgba(W.steel, 0.45)} />
        <path d={`M ${cx} ${cy} L ${cx - r + 6} ${cy} A ${r - 6} ${r - 6} 0 0 1 ${cx + r - 6} ${cy} Z`} fill={rgba(W.amber, 0.25 + 0.4 * lit)} stroke={lit > 0 ? W.amber : 'none'} strokeWidth={4 * lit} />
      </g> : null}
      {[...Array(16)].map((_, k) => { const t = (k / 16) * 2 * Math.PI; return <line key={k} x1={cx + (r - 14) * Math.cos(t)} y1={cy + (r - 14) * Math.sin(t)} x2={cx + (r - 4) * Math.cos(t)} y2={cy + (r - 4) * Math.sin(t)} stroke={W.brassL} strokeWidth={2} />; })}
      <text x={cx + r + 14} y={cy + 8} fill={W.brassL} fontFamily={MONO} fontSize={22} fontWeight={700}>0</text>
      {halfMark > 0 ? <g opacity={halfMark}><line x1={cx - r - 4} y1={cy} x2={cx - r + 26} y2={cy} stroke={W.amber} strokeWidth={6} /><text x={cx - r - 14} y={cy + 8} textAnchor="end" fill={W.amber} fontFamily={MONO} fontSize={22} fontWeight={700}>half</text></g> : null}
      <line x1={cx} y1={cy} x2={cx + (r - 24) * Math.cos(a)} y2={cy + (r - 24) * Math.sin(a)} stroke={W.ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={10} fill={W.brass} />
      {label ? <text x={cx} y={cy + r + 44} textAnchor="middle" fill={W.ink} fontFamily={MONO} fontSize={24} fontWeight={700}>{label}</text> : null}
    </g>
  );
};

// ---------------------------------------------------------------- S0704 Counters wrap
export const S0704: React.FC = () => {
  const S = useS();
  const PER = Math.max(30, Math.floor((S.dur - S.at('dial')) / 9));   // frames per wrap of the 16-bit dial (about nine wraps)
  const t = S.on('dial') ? S.f - S.at('dial') : 0;
  const wraps = Math.floor(t / PER);
  const hand = ((t % PER) / PER) * FULL;
  const shown = wraps;
  const D = {cx: 560, cy: 470, r: 130};
  const RG = 520;                                       // the rings layer: a square around the dial
  const pitch = 18;                                     // ring thickness + gap
  const discR = D.r + 6 + shown * pitch;
  const b32 = ez(S, 'b32', 16);
  const join = ez(S, 'join', 24);
  return (
    <>
      <Title>Counters wrap</Title>
      {shown > 0 ? (
        <Fx x={D.cx - RG / 2 - 120} y={D.cy - RG / 2 - 120} w={RG + 240} h={RG + 240} effects={[rings({colors: [rgba(W.amber, 0.55), rgba(W.brass, 0.12)], thickness: pitch / 2, gap: pitch / 2, offset: D.r + 6, center: [0.5, 0.5], maskToSourceAlpha: true})]}>
          <svg width={RG + 240} height={RG + 240}><circle cx={(RG + 240) / 2} cy={(RG + 240) / 2} r={discR} fill="#fff" /></svg>
        </Fx>
      ) : null}
      <Svg>
        <Dial cx={D.cx} cy={D.cy} r={D.r} hand={hand} />
        {b32 > 0 ? <g opacity={b32}><Dial cx={1300} cy={D.cy} r={D.r} hand={((S.f - S.at('b32')) / 30 / (V.wraps['32bit_min'] * 60)) * FULL} /></g> : null}
      </Svg>
      <Lab x={D.cx + 330} y={260} s={30} c={W.amber} mono wt={800} o={S.on('dial') ? 1 - join : 0}>{`wraps: ${wraps}`}</Lab>
      <Lab x={1300} y={D.cy + 330} s={24} c={W.brassL} center o={b32}>32-bit: {V.wraps['32bit_min']} min per ring</Lab>
      <Lab x={D.cx} y={D.cy + 330} s={24} c={W.brassL} center o={ez(S, 'dial', 12, 20)}>16-bit: {V.wraps['16bit_ms']} ms per ring</Lab>
      {join > 0 ? <div style={{position: 'absolute', left: lerp(D.cx + 330, 820, join), top: 230, opacity: join, fontFamily: MONO, fontSize: 36, fontWeight: 800, color: W.amber, background: W.night, border: `2px solid ${W.brass}`, borderRadius: 10, padding: '8px 18px'}}>wraps × {fmtInt(FULL)} + count</div> : null}
      <Illus x={100} y={180} />
      <Cap x={100} y={840} w={1000} s={25} o={ez(S, 'dial', 14, 30)}>at 1 MHz: 16-bit: wraps every {V.wraps['16bit_ms']} ms · 32-bit: every {V.wraps['32bit_min']} minutes</Cap>
      <Cap x={1140} y={840} w={680} s={25} o={ez(S, 'join', 14)}>so the software counts overflows too</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0705 Reading across the wrap
const R75: TR = {x: 860, y: 760, w: 900, t0: 180000, t1: 280000};
export const S0705: React.FC = () => {
  const S = useS();
  const {true_us, overflows_read, counter_read, naive_us, error_us, half_periods_read, fixed_us} = V.race;
  const D = {cx: 430, cy: 520, r: 190};
  // the hand stands just before zero on {w3}, crosses zero, and reads 6 on {c6}
  const before = FULL - 4;
  const cross = ez(S, 'w3', 26, 16);
  const hand = S.on('w3') ? (before + cross * 10) % FULL : before - 3000;
  const early = ez(S, 'early', 20);
  const half = ez(S, 'half', 16);
  const which = ez(S, 'which', 16);
  const fix = ez(S, 'which', 20, 40);
  const slip = (txt: React.ReactNode, x: number, y: number, o: number, c: string = '#2a2210') => o > 0 ? (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: c, background: W.paper, padding: '6px 16px', borderRadius: 4, boxShadow: '0 6px 16px rgba(0,0,0,0.4)', whiteSpace: 'nowrap'}}>{txt}</div>
  ) : null;
  return (
    <>
      <Title>Reading across the wrap</Title>
      <Svg>
        <Dial cx={D.cx} cy={D.cy} r={D.r} hand={hand} shade={1} lit={which} halfMark={half} />
        <TimeRule r={R75} minor={10000} major={20000} now={true_us} unit="µs" fmt={v => fmtInt(v)} o={ez(S, 'early', 14)} />
        {fix > 0 ? <circle cx={trX(R75, fixed_us)} cy={R75.y + 10} r={10} fill={W.green} opacity={fix} /> : null}
        {early > 0 ? <g opacity={early * (1 - fix)}>
          <path d={`M ${trX(R75, true_us)} ${R75.y - 70} Q ${(trX(R75, true_us) + trX(R75, naive_us)) / 2} ${R75.y - 170} ${lerp(trX(R75, true_us), trX(R75, naive_us), early)} ${R75.y - 10}`} fill="none" stroke={W.red} strokeWidth={4} />
          <circle cx={trX(R75, naive_us)} cy={R75.y + 10} r={9} fill={W.red} opacity={early >= 1 ? 1 - fix : 0} />
          <text x={(trX(R75, true_us) + trX(R75, naive_us)) / 2} y={R75.y - 160} textAnchor="middle" fill={W.red} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={1 - fix}>−{fmtInt(error_us)} µs</text>
        </g> : null}
      </Svg>
      <Lab x={D.cx - 160} y={D.cy + D.r + 24} s={20} c={W.steel} wt={700}>0 – {fmtInt(FULL / 2 - 1)}</Lab>
      <Lab x={D.cx - 160} y={D.cy - D.r - 54} s={20} c={W.amber} wt={700}>{fmtInt(FULL / 2)} – {fmtInt(FULL - 1)}{which > 0 ? '  ← expected' : ''}</Lab>
      {slip(half > 0.5 ? `half periods: ${half_periods_read}` : `wraps: ${overflows_read}`, 760, 220, ez(S, 'w3', 10) * (1 - early * (1 - half) * 0.0))}
      {slip(`counter: ${counter_read}`, 760, 310, ez(S, 'c6', 10))}
      {early > 0 ? <div style={{position: 'absolute', left: 1180, top: 230, opacity: early, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: fix > 0.5 ? W.green : W.red}}>
        {fix > 0.5 ? `${fmtInt(fixed_us)} µs` : `${overflows_read} × ${fmtInt(FULL)} + ${counter_read} = ${fmtInt(naive_us)} µs`}
      </div> : null}
      {early > 0 ? <div style={{position: 'absolute', left: 1180, top: 290, opacity: early * (1 - fix), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: W.red}}>one whole wrap too early · true: {fmtInt(true_us)} µs</div> : null}
      {fix > 0 ? <div style={{position: 'absolute', left: 1180, top: 290, opacity: fix, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: W.green}}>count half periods instead: {half_periods_read} → {fmtInt(fixed_us)} µs</div> : null}
      {which > 0 ? <div style={{position: 'absolute', left: 760, top: 410, width: 900, opacity: which, fontFamily: FONT, fontSize: 25, fontWeight: 600, color: rgba(W.ink, 0.9), lineHeight: 1.35}}>{half_periods_read} is odd: the counter should be in the upper half. It reads {counter_read}, in the lower half: it wrapped in between, so add a wrap.</div> : null}
      <Illus x={100} y={210} t={`illustration: ${V.race.bits}-bit counter, 1 MHz`} />
    </>
  );
};
