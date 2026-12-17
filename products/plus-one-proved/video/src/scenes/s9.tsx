// Scenes for section 9: Outro (S9-1, S9-2)
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Rack, RACK_W, slotX, SLOT, camera, Tick, Bench, txt, lerp, clamp01, bell} from '../motifs';

// ---------------------------------------------------------------- S9-1 · The loop
export const F21: React.FC = () => {
  const S = useS();
  const CX = 960, CY = 590, R = 240;
  const pt = (deg: number) => [CX + R * Math.cos(deg * Math.PI / 180), CY + R * Math.sin(deg * Math.PI / 180)];
  const arc = (a0: number, a1: number, p: number, key: string, c: string) => {
    if (p <= 0) return null;
    const a = a0 + (a1 - a0) * p;
    const [x0, y0] = pt(a0), [x1, y1] = pt(a);
    return <path key={key} d={`M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />;
  };
  const st = [{a: -90, k: '1.84s'}, {a: 0, k: 's1'}, {a: 90, k: 's2'}, {a: 180, k: '11.76s'}];
  const [bx, by] = pt(90);
  const tickP = S.ease('6.16s', 12);
  return (
    <>
      <H color={C.green}>The loop</H>
      <Illus x={1600} y={150} at="1.04s" />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {S.on('1.04s') ? <circle cx={CX} cy={CY} r={R} fill="none" stroke={rgba(C.dim, 0.35)} strokeWidth={3} strokeDasharray={`${2 * Math.PI * R * S.ease('1.04s', 20)} ${2 * Math.PI * R}`} transform={`rotate(-90 ${CX} ${CY})`} /> : null}
        {arc(-90, 0, S.ease('s1', 16), 'a1', C.teal)}
        {arc(0, 90, S.ease('s2', 16), 'a2', C.teal)}
        {arc(90, 180, S.ease('7.68s', 18), 'a3', C.amber)}
        {arc(180, 270, S.ease('15.24s', 14), 'a4', C.teal)}
        {st.map((s, i) => { const [x, y] = pt(s.a); return S.on('1.04s', 6) ? <circle key={i} cx={x} cy={y} r={S.on(s.k) ? 18 : 10} fill={S.on(s.k) ? C.teal : C.bg} stroke={C.teal} strokeWidth={4} opacity={S.lin('1.04s', 10, 6)} /> : null; })}
        {S.on('6.16s') ? <path d={`M${bx + 20},${by + 6} Q${bx + 120},${by + 40} ${bx + 120 + 90 * tickP},${by + 30}`} fill="none" stroke={C.green} strokeWidth={5} strokeLinecap="round" opacity={tickP} /> : null}
      </svg>
      {/* 1 · hypothesis */}
      {S.on('1.84s') ? (
        <div style={{position: 'absolute', left: CX - 400, top: CY - R - 130, width: 800, textAlign: 'center', opacity: S.lin('1.84s', 10)}}>
          <div style={{...txt(24, 800, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>hypothesis</div>
          <div style={{...txt(38, 600, C.text), display: 'inline-flex', alignItems: 'center', gap: 16}}>write a contract
            {S.on('2.16s') ? <span style={{display: 'inline-block', width: 70, height: 36, borderRadius: 6, background: rgba(C.violet, 0.3), border: `2.5px solid ${C.violet}`, opacity: S.lin('2.16s', 8)}} /> : null}
          </div>
        </div>
      ) : null}
      {/* 2 · experiment */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: CX + R + 50, top: CY - 70, opacity: S.lin('s1', 10)}}>
          <div style={{...txt(24, 800, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>experiment</div>
          <div style={{...txt(38, 600, C.text, true)}}>cargo creusot</div>
          <div style={{position: 'relative', marginTop: 12, width: 120, height: 66, borderRadius: 12, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `2.5px solid ${C.slate}`}}>
            <div style={{position: 'absolute', left: 12, top: 12, width: 60, height: 30, borderRadius: 4, background: '#0d1013'}} />
            <div style={{position: 'absolute', left: 84, top: 14, width: 14, height: 14, borderRadius: 7, background: C.green}} />
          </div>
        </div>
      ) : null}
      {/* 3 · result */}
      {S.on('s2') ? <div style={{position: 'absolute', left: CX - 200, top: CY + R + 30, width: 400, textAlign: 'center', opacity: S.lin('s2', 10), ...txt(24, 800, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>result</div> : null}
      {S.on('6.16s', 8) ? <div style={{position: 'absolute', left: bx + 230, top: by + 30, opacity: S.lin('6.16s', 8, 8)}}><Tick x={0} y={0} s={60} p={S.sp('6.16s', 8)} /></div> : null}
      {S.on('6.96s') ? <div style={{position: 'absolute', left: bx + 280, top: by + 12, opacity: S.lin('6.96s', 8), ...txt(36, 700, C.green)}}>done</div> : null}
      {S.on('8.64s') ? (() => { const [x, y] = pt(135); return (
        <div style={{position: 'absolute', left: x - 640, width: 600, top: y + 20, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 14}}>
          <div style={{opacity: S.lin('8.64s', 8)}}><Chip mono color={C.amber} size={30}>-i</Chip></div>
          <svg width={60} height={60} style={{opacity: S.lin('9.76s', 8)}}><circle cx={30} cy={30} r={26} fill="#050608" stroke={C.slate} strokeWidth={5} /><circle cx={30} cy={30} r={11} fill={rgba(C.blue, 0.5)} /></svg>
          <div style={{...txt(28, 600, C.dim), opacity: S.lin('9.76s', 8)}}>look at the stuck goal</div>
        </div>
      ); })() : null}
      {/* 4 · revise */}
      {S.on('11.76s') ? (
        <div style={{position: 'absolute', left: CX - R - 470, top: CY - 70, width: 420, textAlign: 'right', opacity: S.lin('11.76s', 10)}}>
          <div style={{...txt(24, 800, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>revise</div>
          <div style={{...txt(38, 600, C.text)}}>fix whichever is wrong</div>
          <div style={{marginTop: 10, display: 'flex', justifyContent: 'flex-end', gap: 14}}>
            <Chip color={C.blue} size={28} solid={S.on('13.36s') && !S.on('14.00s')}>the code</Chip>
            <Chip color={C.violet} size={28} solid={S.on('14.00s') && !S.on('15.24s')}>the contract</Chip>
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S9-2 · What a tick means (starburst)
export const F22: React.FC = () => {
  const S = useS();
  const RY = 800;
  const PB = 1800 / RACK_W;
  const cam = camera(S, {tx: (1920 - RACK_W * PB) / 2, s: PB}, [{at: '11.60s', dur: 28, tx: (1920 - RACK_W * 0.6) / 2, s: 0.6}]);
  const shrink = S.ease('1.84s', 18);
  const rackIn = S.lin('1.84s', 14);
  const glow2 = S.on('4.64s') ? S.lin('4.64s', 8) * (1 - S.lin('5.76s', 10)) : 0;
  const apart = S.ease('13.04s', 18);
  const vx = cam.tx + cam.s * (slotX(SLOT.two) - 260 * apart), vy = RY + cam.s * (-50 + 150 * apart);
  const rays = S.on('14.00s') ? S.lin('14.00s', 36) : 0;
  const raysOn = S.on('14.00s') && rays < 1;
  const settle = S.lin('15.04s', 14);
  return (
    <>
      <Bench y={900} />
      {/* the tick */}
      {S.on('1.12s') ? (
        <div style={{position: 'absolute', left: lerp(960, 960, shrink), top: lerp(520, 190, shrink)}}>
          <Tick x={0} y={0} s={lerp(200, 90, shrink)} p={S.sp('1.12s')} />
        </div>
      ) : null}
      {/* the rack as the opening left it */}
      {rackIn > 0 ? (
        <Rack y={RY} tx={cam.tx} s={cam.s} o={rackIn} st={{
          tested: 1, tag3: 1, tagOk: 1, testedO: S.on('5.76s') ? 1 - 0.5 * S.lin('5.76s', 10) * (1 - apart) : 1, testedApart: apart,
          greys: [1, 1, 1], maxRed: 0.3, faint: 1, faintTicks: 1, solid: S.ease('8.72s', 12),
          fence: 1, fenceGlow: S.on('7.12s') ? S.lin('7.12s', 10) : 0,
        }} />
      ) : null}
      {glow2 > 0 ? <div style={{position: 'absolute', left: vx - 50, top: vy - 70, width: 100, height: 140, borderRadius: 50, boxShadow: `0 0 40px ${rgba(C.blue, 0.8 * glow2)}`, border: `3px solid ${rgba(C.blue, glow2)}`}} /> : null}
      {S.on('5.32s') && !S.on('6.64s') ? <div style={{position: 'absolute', left: vx - 200, top: vy - 150, width: 400, textAlign: 'center', opacity: S.lin('5.32s', 8) * (1 - S.lin('6.40s', 6)), ...txt(30, 600, C.blue), fontStyle: 'italic'}}>the input you tried</div> : null}
      {S.on('8.72s') ? <div style={{position: 'absolute', left: 0, top: 560, width: 1920, textAlign: 'center', opacity: S.lin('8.72s', 10) * (1 - S.lin('s2', 10)), ...txt(40, 600, C.green)}}>every <span style={{fontFamily: MONO}}>a</span> the precondition allows</div> : null}
      {S.on('13.04s') ? <div style={{position: 'absolute', left: vx - 30, top: vy + 80, opacity: S.lin('13.04s', 8, 12), padding: '2px 12px', borderRadius: 8, background: '#efe9de', transform: 'rotate(-3deg)', ...txt(28, 700, '#2b2620')}}>a sample</div> : null}
      {/* the title, with rays once */}
      {raysOn ? (
        <Fx x={460} y={180} w={1000} h={440} effects={[starburst({rays: 28, colors: ['#ffbf5e', '#16181d'], rotation: (S.f * 0.5) % 360, smoothness: 0.35, origin: [0.5, 0.5]})]}
          style={{opacity: 0.7 * bell(rays) + 0.15 * settle, mixBlendMode: 'screen', WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 20%, transparent 75%)', maskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 20%, transparent 75%)'}}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {S.on('15.04s') ? <div style={{position: 'absolute', left: 460, top: 180, width: 1000, height: 440, opacity: 0.9 * settle, background: `radial-gradient(ellipse 45% 40% at 50% 50%, ${rgba(C.gold, 0.16)}, transparent 75%)`}} /> : null}
      {S.on('14.00s') ? <div style={{position: 'absolute', left: 0, top: 340 + (1 - S.sp('14.00s')) * 30, width: 1920, textAlign: 'center', opacity: S.lin('14.00s', 8), ...txt(120, 800, C.text), textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>Plus One, Proved</div> : null}
    </>
  );
};
