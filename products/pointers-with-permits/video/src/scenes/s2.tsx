// Scenes for section 2: The list (S2-1, S2-2, S2-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {Hall, Door, Room, HG, doorX, doorCX, WALLX, stdPosts, PLATES, VALS, ProverBox, Cap, txt, lerp, clamp01, bell, mo} from '../motifs';

export const F04: React.FC = () => {
  const S = useS();
  const pos = {x: 210, y: 330, k: 1.12};
  const doorP = (i: number) => S.ease('3.04s', 14, i * 6);
  const rooms: Room[] = PLATES.map((p, i) => ({
    plate: p, val: VALS[i], op: doorP(i), valOp: S.ease('5.52s', 10, i * 4),
    sign: i < 2 ? PLATES[i + 1] : 'null', signOp: i < 2 ? S.ease('6.64s', 10, i * 5) : S.ease('9.84s', 10),
    lift: i === 0 ? 16 * bell((S.f - S.at('19.04s')) / 24) : 0,
    glow: i === 2 && S.on('32.88s') ? C.gold : undefined, glowA: 0.5 + 0.5 * bell((S.f - S.at('32.88s')) / 22),
  }));
  const posts = stdPosts({op: S.lin('13.12s', 8), draw: S.ease('13.12s', 18)}, {op: S.lin('14.88s', 8), draw: S.ease('14.88s', 18)});
  const tilt = S.ease('26.80s', 26);
  const r1 = S.ease('28.48s', 20), r2 = S.ease('30.24s', 24);
  const red = S.lin('40.00s', 12);
  const ghost = S.on('18.28s') ? (0.35 + 0.65 * (Math.floor((S.f - S.at('18.28s')) / 3) % 2)) * (1 - S.lin('19.04s', 8, 6)) : 0;
  // routes in local units
  const meetX = doorCX(2), meetY = HG.FY + 14;
  const route1 = `M${118 + 55},${HG.FY + 70} L${meetX - 40},${HG.FY + 70} Q${meetX},${HG.FY + 70} ${meetX},${meetY}`;
  const route2 = `M${doorX(1) + HG.DW + 90},${HG.FY - HG.DH + 120} L${doorX(1) + HG.DW + 90},${HG.FY + 150} L${meetX - 40},${HG.FY + 150} Q${meetX},${HG.FY + 150} ${meetX},${meetY}`;
  const L = 2400;
  return (
    <>
      <H color={C.blue}>A queue with two ends</H>
      <div style={{position: 'absolute', inset: 0, perspective: 1800, perspectiveOrigin: '50% 30%'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: `50% ${pos.y + HG.FY * pos.k}px`, transform: `rotateX(${tilt * 46}deg)`}}>
          <Hall pos={pos} rooms={rooms} posts={posts} wall={S.ease('9.84s', 10)} floor={S.ease('3.04s', 10)}>
            {ghost > 0 ? <div style={{position: 'absolute', left: WALLX + 70, top: HG.FY - HG.DH, width: HG.DW, height: HG.DH, border: `3px dashed ${C.text}`, opacity: ghost, borderRadius: 4}} /> : null}
            {tilt > 0 ? (
              <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={HG.W} height={HG.Hh}>
                <path d={route1} fill="none" stroke={C.blue} strokeWidth={10} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - r1)} strokeLinecap="round" />
                <path d={route2} fill="none" stroke={C.blue} strokeWidth={10} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - r2)} strokeLinecap="round" opacity={0.85} />
                {red > 0 ? <path d={route1} fill="none" stroke={C.red} strokeWidth={3} opacity={red} /> : null}
                {red > 0 ? <path d={route2} fill="none" stroke={C.red} strokeWidth={3} opacity={red} /> : null}
              </svg>
            ) : null}
            {r1 > 0.5 ? <div style={{position: 'absolute', left: 300, top: HG.FY + 18, opacity: (r1 - 0.5) * 2, ...txt(30, 700, C.blue, true)}}>via last</div> : null}
            {r2 > 0.5 ? <div style={{position: 'absolute', left: doorX(1) + HG.DW - 200, top: HG.FY + 88, opacity: (r2 - 0.5) * 2, ...txt(30, 700, C.blue, true)}}>via #305's next</div> : null}
          </Hall>
        </div>
      </div>
      {S.on('3.04s') ? <Illus x={1540} y={140} t="illustration" at="3.04s" /> : null}
      {S.on('20.40s') && !S.on('26.80s') ? <Cap at="20.40s" y={900} out="26.80s">constant time at both ends</Cap> : null}
      {/* where the routes meet: computed in the frame */}
      {S.on('35.60s') ? (() => {
        // project the meet point roughly: the plane is tilted, so place the mark by measurement
        return (
          <>
            <div style={{position: 'absolute', left: 1218, top: 720, width: 64, height: 64, borderRadius: 32, background: rgba(C.red, 0.2), border: `4px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${S.sp('35.60s')})`, ...txt(40, 900, C.red)}}>✗</div>
            <Cap at="35.60s" d={6} y={960} c={C.text}>two ways in, one of them writing: <span style={{color: C.red}}>safe Rust says no</span></Cap>
          </>
        );
      })() : null}
    </>
  );
};

export const F05: React.FC = () => {
  const S = useS();
  const pos = {x: 150, y: 540, k: 1};
  const s = 28, lh = s * 1.45;
  // Link card at (100, 230), List card at (760, 230)
  const LX = 760, LY = 236, TX = 100;
  const ly = (y0: number, l: number) => y0 + 2 + s * 0.5 + l * lh + lh / 2;
  // retract sweep on "null." 13.60: signs 0,1,2 then posts
  const sweep = (i: number) => {
    const a = S.at('13.60s') + i * 7;
    return bell((S.f - a) / 14);
  };
  const endR = S.ease('15.84s', 10);
  const fade = 1 - S.ease('17.20s', 16);
  const both = S.ease('18.12s', 10);
  const rooms: Room[] = PLATES.map((p, i) => ({
    plate: p, val: VALS[i], sign: i < 2 ? PLATES[i + 1] : 'null',
    retract: i === 2 ? Math.max(sweep(i), endR) : sweep(i), op: fade,
    signLit: (i === 0 && S.on('5.20s') && !S.on('s1')) ? 1 : 0,
  }));
  const posts = stdPosts({retract: Math.max(sweep(3), both), lit: S.on('9.28s') && !S.on('s1') ? 1 : 0}, {retract: Math.max(sweep(4), both), lit: S.on('10.00s') && !S.on('s1') ? 1 : 0});
  const lead = (k: string, x1: number, y1: number, x2: number, y2: number) => {
    const p = S.ease(k, 16);
    if (p <= 0) return null;
    const dm = 1 - 0.6 * S.lin('s1', 10);
    return (
      <g opacity={dm}>
        <line x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.gold} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
        <circle cx={x1} cy={y1} r={6} fill={C.gold} />
        {p > 0.95 ? <circle cx={x2} cy={y2} r={7} fill={C.gold} /> : null}
      </g>
    );
  };
  const px = (lx: number) => pos.x + lx * pos.k, py = (lyv: number) => pos.y + lyv * pos.k;
  return (
    <>
      <H color={C.blue}>Two structs</H>
      <CodeCard x={LX} y={LY} w={600} s={s} gut lines={[
        {t: 'struct Link<T> {', m: 'c'}, {t: '    value: T,', m: 'c'}, {t: '    next: *const Link<T>,', m: 'c'}, {t: '}', m: 'c'},
      ]} hl={[{at: '3.44s', a: 2, b: 2, until: '5.20s'}, {at: '5.20s', a: 3, b: 3, until: '7.0s'}]} />
      <CodeCard x={TX} y={LY} w={600} s={s} gut d={6} lines={[
        {t: 'pub struct List<T> {', m: 'c'}, {t: '    first: *const Link<T>,', m: 'c'}, {t: '    last: *const Link<T>,', m: 'c'}, {t: '}', m: 'c'},
      ]} hl={[{at: '9.28s', a: 2, b: 2, until: '10.00s'}, {at: '10.00s', a: 3, b: 3, until: '11.6s'}]} />
      <Hall pos={pos} rooms={rooms} posts={posts} wall={fade * (1 - endR * 0.0)} />
      <Illus x={1560} y={140} t="illustration" />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {lead('3.44s', LX + 120, ly(LY, 1) + 12, px(doorCX(0)), py(HG.FY - HG.DH + 70))}
        {lead('5.20s', LX + 120, ly(LY, 2) + 12, px(doorX(0) + HG.DW + 80), py(HG.FY - HG.DH + 60))}
        {lead('9.28s', TX + 300, ly(LY, 1) + 12, px(55), py(196))}
        {lead('10.00s', TX + 280, ly(LY, 2) + 12, px(173), py(266))}
      </svg>
      {S.on('s1') ? <div style={{position: 'absolute', left: 1400, top: 260, opacity: S.lin('s1', 10), ...txt(30, 600, C.dim), whiteSpace: 'normal', width: 420}}>any of these can be <span style={{color: C.slate, fontFamily: MONO}}>null</span></div> : null}
      {S.on('15.84s') ? <div style={{position: 'absolute', left: 1400, top: 312, opacity: S.lin('15.84s', 10), ...txt(28, 600, C.text)}}>null <span style={{fontFamily: MONO, color: C.blue}}>next</span>: end of the chain</div> : null}
      {S.on('17.20s') ? <div style={{position: 'absolute', left: 1400, top: 360, opacity: S.lin('17.20s', 10), ...txt(28, 600, C.text)}}>empty list: <span style={{fontFamily: MONO, color: C.blue}}>first</span>, <span style={{fontFamily: MONO, color: C.blue}}>last</span> null</div> : null}
      <Cap at="21.76s" x={100} w={1200} y={486} left c={C.dim} s={32}>all the data there is at run time</Cap>
    </>
  );
};

export const F06: React.FC = () => {
  const S = useS();
  const s = 24;
  const PBX = 80, PBY = 300, PFY = 590, W = 990;
  const right = 1 - S.lin('s3', 12);
  // trusted
  const tr = S.ease('29.12s', 12);
  const del = S.ease('35.36s', 16);
  const bend = 1 - S.ease('38.00s', 20);
  const arrows = S.ease('31.44s', 20);
  // push_back devices (right, top)
  const boxIn = S.sp('8.16s');
  const raw = S.ease('11.68s', 16);
  const rep = S.on('15.80s');
  // pop_front devices (right, bottom)
  const wrap = S.ease('19.12s', 16);
  const out = S.ease('22.08s', 18);
  const freed = S.ease('24.88s', 18);
  const trustedTag = (x: number, y: number) => tr > 0 ? (
    <div style={{position: 'absolute', left: x, top: y - 18 * del, opacity: tr * (1 - del), ...txt(26, 700, C.orange, true)}}>
      #[trusted]
      <div style={{position: 'absolute', left: -4, right: -4, top: '50%', height: 3, background: C.orange, transformOrigin: 'left', transform: `scaleX(${S.ease('35.36s', 8)})`}} />
    </div>
  ) : null;
  const arrow = (y0: number, k: number) => {
    if (arrows <= 0) return null;
    const x0 = PBX + W + 10, ix = 1478, iy = 580;
    // bent: around the prover (over or under), ending past it
    const ey = lerp(iy, k ? 940 : 250, bend), ex = lerp(ix, 1860, bend);
    const c1x = lerp(x0 + 160, x0 + 200, bend), c1y = lerp(y0, y0, bend);
    const c2x = lerp(ix - 140, 1480, bend), c2y = lerp(iy, k ? 920 : 270, bend);
    const col = bend > 0.5 ? C.orange : C.slate;
    const L = 1600;
    return (
      <g>
        <path d={`M${x0},${y0} C${c1x},${c1y} ${c2x},${c2y} ${ex},${ey}`} fill="none" stroke={col} strokeWidth={5} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - arrows)} strokeLinecap="round" />
      </g>
    );
  };
  const k = 0.9;
  return (
    <>
      <H color={C.red}>Three risky operations</H>
      <div style={{position: 'absolute', left: PBX + 560, top: 258, ...txt(26, 600, C.dim), fontStyle: 'italic'}}>as first written</div>
      {trustedTag(PBX + 10, PBY - 40)}
      {trustedTag(PBX + 10, PFY - 40)}
      <CodeCard x={PBX} y={PBY} w={W} s={s} gut title="push_back" lines={[
        {t: 'let link_ptr = Box::into_raw(link);', m: 'c'},
        {t: 'let link_last = unsafe { &mut *(self.last as *mut Link<T>) };', m: 'c'},
      ]} marks={[{at: '4.80s', line: 1, a: 15, b: 29}, {at: '4.80s', line: 2, a: 25, b: 31}]} hl={[{at: 's1', a: 1, b: 1, until: '13.20s'}, {at: '13.20s', a: 2, b: 2, c: C.red, until: 's2'}]} />
      <CodeCard x={PBX} y={PFY} w={W} s={s} gut title="pop_front" d={4} lines={[
        {t: 'let link = *unsafe { Box::from_raw(self.first as *mut Link<T>) };', m: 'c'},
      ]} marks={[{at: '4.80s', line: 1, a: 20, b: 34}]} hl={[{at: 's2', a: 1, b: 1, until: 's3'}]} />
      {S.on('4.80s') && !S.on('s3') ? <div style={{position: 'absolute', left: PBX, top: 760, opacity: S.lin('4.80s', 10) * right, ...txt(28, 600, C.red)}}>three operations the compiler can't check</div> : null}
      {/* right: push_back */}
      <div style={{opacity: right}}>
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: 1120, top: 250, width: 720, height: 300}}>
            {/* the old last room */}
            <div style={{position: 'absolute', left: 0, top: 300 - HG.FY * k, width: 1, height: 1, transform: `scale(${k})`, transformOrigin: '0 0'}}>
              <Door r={{x: 0, plate: '#118', val: '4', sign: rep ? '#407' : null, signFlip: rep ? clamp01(1 - (S.f - S.at('15.80s')) / 10) : 0, signLit: S.on('13.20s') && !S.on('s2') ? 1 : 0}} />
            </div>
            {/* the new link in its Box */}
            {S.on('8.16s') ? (
              <div style={{position: 'absolute', left: 470, top: 70, width: 220, height: 200, opacity: Math.min(1, boxIn * 1.5)}}>
                <div style={{position: 'absolute', inset: -22 - 30 * raw, borderRadius: 26, border: `10px solid ${rgba(C.blue, 0.55)}`, background: rgba(C.blue, 0.08), opacity: 1 - raw, boxSizing: 'border-box'}} />
                {raw < 1 ? <div style={{position: 'absolute', left: -12, top: -60, opacity: 1 - raw, ...txt(26, 700, C.blue, true)}}>Box</div> : null}
                <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#2a2d35', border: `2px solid ${C.line}`, opacity: 1 - raw, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
                  <div style={{...txt(26, 700, C.text, true)}}>Link</div>
                  <div style={{...txt(24, 500, C.dim, true)}}>value</div>
                  <div style={{...txt(24, 500, C.dim, true)}}>next: null</div>
                </div>
                {raw > 0 ? (
                  <div style={{position: 'absolute', left: 48, top: 76, width: 124, height: 46, borderRadius: 10, background: rgba(C.blue, 0.2), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: raw}}>
                    <span style={{...txt(30, 700, C.text, true)}}>#407</span>
                  </div>
                ) : null}
                {raw > 0.5 ? <div style={{position: 'absolute', left: -20, top: 140, width: 260, textAlign: 'center', opacity: (raw - 0.5) * 2, ...txt(24, 600, C.dim), fontStyle: 'italic', whiteSpace: 'normal'}}>an address, no owner</div> : null}
              </div>
            ) : null}
          </div>
        ) : null}
        {/* deref arrow from self.last to the old last door */}
        {S.on('13.20s') && !S.on('s2') ? (
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <path d={`M${PBX + 2 + s * 1.1 + 32 * s * 0.6 + 60},${PBY + 92} C${1000},${PBY + 140} ${1080},${420} ${1150},${430}`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('13.20s', 10)} />
          </svg>
        ) : null}
        {/* pop_front */}
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: 1180, top: 600, width: 600, height: 400, opacity: S.lin('s2', 10)}}>
            <div style={{position: 'absolute', left: 0, top: 360 - HG.FY * k, width: 1, height: 1, transform: `scale(${k})`, transformOrigin: '0 0', opacity: 1 - freed * 0.0}}>
              <Door r={{x: 0, plate: '#212', val: out > 0 ? undefined : '3', grey: freed, op: 1 - 0.75 * freed, dashed: freed > 0.5}} />
            </div>
            {/* padding wraps the plate */}
            <div style={{position: 'absolute', left: k * (HG.DW / 2 - 62) - 18, top: 360 - k * HG.FY + k * (HG.FY - HG.DH - 58) - 18, width: 124 * k + 36, height: 46 * k + 36, borderRadius: 18, border: `9px solid ${rgba(C.blue, 0.55)}`, opacity: wrap * (1 - freed), transform: `scale(${1.6 - 0.6 * wrap})`}} />
            {wrap > 0 ? <div style={{position: 'absolute', left: k * (HG.DW / 2 - 62) + 140, top: 360 - k * HG.FY + k * (HG.FY - HG.DH - 58) - 6, opacity: wrap * (1 - freed), ...txt(26, 700, C.blue, true)}}>Box</div> : null}
            {/* the link slides out */}
            {out > 0 ? (
              <div style={{position: 'absolute', left: 30 + 260 * out, top: 150, width: 200, height: 110, borderRadius: 12, background: '#2a2d35', border: `2px solid ${C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, out * 2)}}>
                <div style={{...txt(26, 700, C.text, true)}}>Link</div>
                <div style={{...txt(24, 500, C.dim, true)}}>value: 3</div>
              </div>
            ) : null}
            {freed > 0 ? <div style={{position: 'absolute', left: -10, top: 372, opacity: freed, ...txt(26, 600, C.slate), fontStyle: 'italic'}}>memory freed</div> : null}
          </div>
        ) : null}
      </div>
      {/* s3: the prover and #[trusted] */}
      {S.on('s3') ? <ProverBox x={1500} y={480} w={280} h={200} op={S.lin('s3', 12)} glow={S.lin('38.00s', 12, 12) * 0.6} /> : null}
      {S.on('31.44s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          {arrow(PBY + 60, 0)}
          {arrow(PFY + 50, 1)}
        </svg>
      ) : null}
      {S.on('31.44s') ? <div style={{position: 'absolute', left: 1180, top: 300, opacity: S.lin('31.44s', 12) * bend, ...txt(28, 700, C.orange), fontStyle: 'italic'}}>taken on faith</div> : null}
      {S.on('38.00s') ? <div style={{position: 'absolute', left: 1460, top: 720, width: 360, textAlign: 'center', opacity: S.lin('38.00s', 12, 10), ...txt(28, 700, C.slate)}}>the proof has to go through</div> : null}
    </>
  );
};
