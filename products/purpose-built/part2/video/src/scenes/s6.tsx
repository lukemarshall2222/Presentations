// Scenes for section 6: The layering diagram (S6-1 .. S6-4)
import React from 'react';
import {C, rgba, useS, Svg, In, H, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Place, LSvg, Lay, LAY, LAY_Y, txt, clamp01, lerp} from '../motifs';

const FULL = ['spi', 'par', 'pwm', 'flash', 'lcd', 'back', 'sn', 'text', 'images', 'gen', 'logging'];

// S6-1: a box too short for its users, stretched to catch them
export const F16: React.FC = () => {
  const S = useS();
  const sheet = S.ease('1.44s', 16);
  const marks = S.ease('7.28s', 24);
  const stretch = S.sp('27.84s', 0, {damping: 9, stiffness: 90, mass: 0.8});
  const level = S.ease('28.88s', 14);
  const fw = lerp(LAY.spi.w, LAY.flash.w, S.on('27.84s') ? stretch : 0);
  const tilt = (r: number, dy: number) => ({rot: r * (1 - level), y: LAY.text.y + dy * (1 - level)});
  const drop = S.ease('37.76s', 16);
  const at = {spi: '12.24s', par: '13.76s', pwm: '15.20s', flash: '17.20s', sn: '21.28s', text: '22.40s', images: '23.44s', lcd: '30.00s', back: '32.80s', gen: '35.44s', logging: '39.20s'};
  return (
    <>
      <H color={C.teal} at="1.44s">layering diagram</H>
      <Svg>
        <g opacity={sheet}>
          <line x1={90} y1={300} x2={90} y2={920} stroke={rgba(C.dim, 0.6)} strokeWidth={3} />
          {Array.from({length: 12}, (_, i) => {
            const y = 910 - i * 52, len = 12 + i * 3.4;
            return <line key={i} x1={90} y1={y} x2={90 + len} y2={y} stroke={clamp01(marks * 12 - i) > 0 ? C.gold : rgba(C.dim, 0.6)} strokeWidth={3} opacity={0.5 + 0.5 * clamp01(marks * 12 - i)} />;
          })}
        </g>
      </Svg>
      <Lb at="1.44s" x={60} y={244} s={28} c={C.gold}>size = how hard</Lb>
      <Lay ids={FULL} at={at} floorAt="9.52s" look={{flash: {w: fw}, text: tilt(6, 8), images: tilt(14, 26)}}>
        <LSvg>
          {drop > 0 ? <g opacity={drop}>
            <line x1={995} y1={LAY_Y.C + LAY_Y.H + 6} x2={995} y2={LAY_Y.C + LAY_Y.H + 6 + 110 * drop} stroke={C.dim} strokeWidth={4} strokeDasharray="10 9" />
            <circle cx={995} cy={LAY_Y.C + LAY_Y.H + 128} r={9} fill="none" stroke={C.dim} strokeWidth={3} opacity={drop} />
          </g> : null}
        </LSvg>
      </Lay>
      <Lb at="9.52s" x={1640} y={LAY_Y.floor - 42} s={26} c={C.slate} wt={600}>off the processor</Lb>
      <Lb at="37.76s" x={880} y={LAY_Y.A + 26} w={230} s={24} c={C.dim} wt={600} center wrap>uses nothing below</Lb>
    </>
  );
};

// S6-2: the web of links inside a stretched box
const SPAN = [
  {k: '7.68s', x0: 400}, {k: '9.40s', x0: 400}, {k: '10.08s', x1: 1110}, {k: '11.44s', x1: 1350}, {k: '12.32s', x1: 1590},
];
const LEGS = [515, 755, 995, 1240, 1480]; // one stroke down to each box it touches
export const F17: React.FC = () => {
  const S = useS();
  const hover = S.ease('0.48s', 14);
  const sit = S.ease('2.40s', 14);
  let x0 = 650, x1 = 860;
  SPAN.forEach(s => { const p = S.ease(s.k, 14); if (s.x0 !== undefined) x0 = lerp(x0, s.x0, p); if (s.x1 !== undefined) x1 = lerp(x1, s.x1, p); });
  const big = S.ease('19.60s', 12);
  const legs = S.ease('23.60s', 14);
  const web0 = S.at('24.24s'), web1 = S.at('25.28s');
  const large = S.ease('28.56s', 16), split = S.ease('30.24s', 16);
  const y0 = lerp(380, LAY_Y.D, sit) - 120 * large, y1 = LAY_Y.D + LAY_Y.H;
  const pairs: [number, number][] = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
  const easy = S.ease('5.84s', 12) * (1 - S.ease('6.80s', 10));
  return (
    <>
      <H color={C.blue} at="0.48s">Rendering</H>
      <Lay ids={FULL} />
      {hover > 0 ? (
        <div style={{position: 'absolute', left: x0, top: y0, width: x1 - x0, height: y1 - y0, opacity: hover}}>
          {[0, 1].map(h => (
            <div key={h} style={{position: 'absolute', left: h === 0 ? 0 : (x1 - x0) / 2 + 4 * split, top: 0, width: split > 0 ? (x1 - x0) / 2 - 4 * split : x1 - x0, height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `${3 + 4 * big}px solid ${C.blue}`, background: `linear-gradient(180deg, ${rgba(C.blue, 0.3)}, ${rgba(C.blue, 0.14)}), ${C.bg}`, display: h === 1 && split <= 0 ? 'none' : undefined, transform: `translateX(${(h === 0 ? -4 : 0) * split}px)`}} />
          ))}
          <div style={{position: 'absolute', left: split > 0 ? 24 : 0, right: split > 0 ? undefined : 0, top: 8, textAlign: split > 0 ? 'left' : 'center', ...txt(30, 700, C.text)}}>Rendering</div>
          {easy > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', opacity: easy, ...txt(26, 700, C.gold)}}>flash → screen</div> : null}
          <svg width={Math.max(1, x1 - x0)} height={y1 - y0} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {easy > 0 ? <line x1={30} y1={(y1 - y0) - 26} x2={(x1 - x0) - 30} y2={(y1 - y0) - 26} stroke={C.gold} strokeWidth={4} opacity={easy} /> : null}
            {legs > 0 ? LEGS.map((lx, i) => <line key={i} x1={lx - x0} y1={(y1 - y0) - 8} x2={lx - x0} y2={(y1 - y0) - 8 - 34 * legs} stroke={C.gold} strokeWidth={4} />) : null}
            {S.f >= web0 ? pairs.map(([a, b], k) => {
              const p = clamp01((S.f - web0 - k * ((web1 - web0) / 10)) / 6);
              const ya = (y1 - y0) - 42, yb = ya;
              const xa = LEGS[a] - x0, xb = LEGS[b] - x0;
              const h = 14 + (b - a) * 9 + 30 * large;
              return p > 0 ? <path key={k} d={`M${xa},${ya} C${xa},${ya - h} ${xb},${yb - h} ${xb},${yb}`} fill="none" stroke={rgba(C.gold, 0.8)} strokeWidth={2.5} strokeDasharray="600 600" strokeDashoffset={600 * (1 - p)} /> : null;
            }) : null}
            {split > 0 ? <line x1={(x1 - x0) / 2} y1={-10} x2={(x1 - x0) / 2} y2={(y1 - y0) + 10} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={split} /> : null}
          </svg>
        </div>
      ) : null}
      <Lb at="19.60s" x={1300} y={140} w={520} s={32} c={C.text} wrap>touched by many: big, and big means complicated</Lb>
      <Lb at="24.24s" x={1300} y={236} w={520} s={30} c={C.gold} wt={600} wrap>each job simple; coordinating them isn't</Lb>
      <Illus x={100} y={290} at="24.24s" />
      <Lb at="28.56s" x={100} y={236} w={600} s={28} c={C.dim} wt={600}>on a real project: a large module, then two</Lb>
    </>
  );
};

// S6-3: boxes folding up into the box above; SPI starting to fold and swinging back (pause 2)
export const F18: React.FC = () => {
  const S = useS();
  const K = 0.82, PX0 = 40, PY0 = 150;
  const full = S.ease('0.56s', 16);
  const tagP = S.on('12.02s'), tagW = S.on('15.38s'), tagS = S.on('21.30s');
  const fP = S.ease('14.10s', 22), fW = S.ease('17.62s', 22);
  const mod = S.ease('20.62s', 14);
  const sSwing = S.on('21.30s') ? (S.on('23.78s') ? 1 - S.ease('23.78s', 20) : S.ease('21.30s', 20) * 0.35) : 0;
  const flap = (p: number) => ({transform: `perspective(900px) rotateX(${180 * p}deg)`, transformOrigin: '50% 0', opacity: p > 0.5 ? 0 : 1});
  const look: Record<string, any> = {
    par: {style: flap(fP)}, pwm: {style: flap(fW)},
    spi: {style: {transform: `perspective(900px) rotateX(${180 * sSwing}deg)`, transformOrigin: '50% 0'}},
    lcd: {h: lerp(LAY.lcd.h, LAY.lcd.h + 14 + LAY_Y.H, mod)}, back: {h: lerp(LAY.back.h, LAY.back.h + 14 + LAY_Y.H, mod)},
  };
  return (
    <>
      <Place x={PX0} y={PY0} s={K} o={full}>
        <Lay ids={[...FULL, 'rendering']} look={look}>
          {/* the folded flaps, lying inside the lower edge of the box above */}
          {fP > 0.5 ? <div style={{position: 'absolute', left: LAY.lcd.x + 6, top: LAY.lcd.y + LAY.lcd.h - 40 + (LAY_Y.H + 14) * mod, width: LAY.lcd.w - 12, height: 34, borderRadius: 8, background: rgba(C.teal, 0.45), border: `2px solid ${C.teal}`, opacity: clamp01((fP - 0.5) * 3)}} /> : null}
          {fW > 0.5 ? <div style={{position: 'absolute', left: LAY.back.x + 6, top: LAY.back.y + LAY.back.h - 40 + (LAY_Y.H + 14) * mod, width: LAY.back.w - 12, height: 34, borderRadius: 8, background: rgba(C.teal, 0.45), border: `2px solid ${C.teal}`, opacity: clamp01((fW - 0.5) * 3)}} /> : null}
          {mod > 0 ? [LAY.lcd, LAY.back].map((b, i) => <div key={i} style={{position: 'absolute', left: b.x + b.w - 46, top: b.y + 8, ...txt(34, 800, C.green), opacity: mod}}>✓</div>) : null}
          {tagP ? <div style={{position: 'absolute', left: LAY.par.x + LAY.par.w / 2 + 12, top: LAY.par.y + LAY.par.h + 30, opacity: S.ease('12.02s', 10) * (1 - fP)}}><Pill c={C.gold} s={28}>1 user</Pill></div> : null}
          {tagW ? <div style={{position: 'absolute', left: LAY.pwm.x + LAY.pwm.w / 2 + 12, top: LAY.pwm.y + LAY.pwm.h + 30, opacity: S.ease('15.38s', 10) * (1 - fW)}}><Pill c={C.gold} s={28}>1 user</Pill></div> : null}
          {tagS ? <div style={{position: 'absolute', left: LAY.spi.x + LAY.spi.w / 2 + 12, top: LAY.spi.y + LAY.spi.h + 30, opacity: S.ease('21.30s', 10)}}><Pill c={C.gold} s={28}>1 user</Pill></div> : null}
        </Lay>
      </Place>
      <In at="2.56s" x={1400} y={560} w={450} out={S.at('11.62s', 30)}>
        <div style={{background: rgba(C.amber, 0.08), border: `2.5px solid ${rgba(C.amber, 0.7)}`, borderRadius: 16, padding: '18px 22px', ...txt(32, 700, C.text), whiteSpace: 'normal'}}>Which low-level boxes have exactly one user, and could fold into the box above?</div>
      </In>
      <Lb at="20.62s" x={1400} y={560} w={450} s={32} c={C.green} wrap>each pair becomes one module</Lb>
      <Lb at="23.78s" x={1400} y={660} w={450} s={32} c={C.teal} wrap>SPI: keep it</Lb>
      <Lb at="27.10s" x={1400} y={720} w={450} s={28} c={C.dim} wt={600} wrap>the flash chip may change</Lb>
      <Lb at="29.54s" x={1400} y={770} w={450} s={28} c={C.dim} wt={600} wrap>other chips on the same bus would share it</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// S6-4: two contact prints that match; the number copied up once (callback S5-3's traces)
export const F19: React.FC = () => {
  const S = useS();
  const lvl = S.ease('1.04s', 30);
  const liftT = S.ease('2.56s', 12), liftI = S.ease('3.68s', 12);
  const prints = S.ease('4.72s', 16) * (1 - S.ease('10.56s', 14));
  const topL = S.ease('6.08s', 12), botL = S.ease('7.36s', 12), match = S.ease('8.72s', 20);
  const sev = S.ease('11.04s', 12);
  const cut = S.ease('14.08s', 14);
  const three = S.on('15.84s') ? Math.sin(clamp01((S.f - S.at('15.84s')) / 20) * Math.PI) : 0;
  const traces = S.on('17.12s') ? Math.sin(clamp01((S.f - S.at('17.12s')) / 28) * Math.PI) : 0;
  const own = S.ease('19.52s', 18);
  const once = S.ease('22.16s', 16), dimS = S.ease('22.56s', 16, 10);
  const itself = S.ease('24.96s', 14);
  const lit = sev * (1 - own * 0.6);
  const look: Record<string, any> = {
    text: {y: LAY.text.y - 16 * liftT * (1 - sev), lit: lit},
    images: {y: LAY.images.y - 16 * liftI * (1 - sev), lit: lit},
    sn: {lit: lit},
    flash: {lit: lit, x: lerp(LAY.flash.x, 400, own), w: lerp(LAY.flash.w, 460, own)},
    logging: once > 0 ? {style: {justifyContent: 'flex-start', paddingTop: 10}} : {},
  };
  const PR = (x: number, w: number) => Array.from({length: Math.floor(w / 22)}, (_, i) => x + 11 + i * 22);
  const tY = 300;
  return (
    <>
      <Lay ids={[...FULL, 'rendering']} look={look}>
        <LSvg>
          {lvl > 0 && lvl < 1 ? <line x1={100} y1={LAY_Y.C + LAY_Y.H / 2} x2={100 + 1560 * lvl} y2={LAY_Y.C + LAY_Y.H / 2} stroke={rgba(C.gold, 0.6)} strokeWidth={3} strokeDasharray="12 10" opacity={1 - lvl} /> : null}
          {cut > 0 ? <line x1={390} y1={LAY_Y.B - 16} x2={390} y2={LAY_Y.B + LAY_Y.H + 16} stroke={C.text} strokeWidth={4} strokeDasharray="10 8" opacity={cut * (1 - own)} /> : null}
          {three > 0 ? [350, 600, 830].map(x => <circle key={x} cx={x} cy={LAY_Y.B} r={10 + 8 * three} fill={rgba(C.gold, 0.5 * three)} stroke={C.gold} strokeWidth={3} opacity={three} />) : null}
          {traces > 0 ? <g opacity={traces}>
            <path d={`M600,${LAY_Y.B + 20} L600,${LAY_Y.D + 40} M830,${LAY_Y.B + 20} L830,${LAY_Y.D + 40}`} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
            <path d={`M350,${LAY_Y.B + 20} L350,${LAY_Y.D + 40}`} stroke={C.blue} strokeWidth={8} strokeLinecap="round" opacity={1 - itself} />
          </g> : null}
        </LSvg>
        {own > 0 ? <div style={{position: 'absolute', left: 160, top: LAY_Y.B + 20, width: 220, height: LAY_Y.H - 40, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.teal}`, background: `${rgba(C.teal, 0.35)}`, opacity: own * (1 - 0.5 * dimS), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text)}}>SN flash driver</div> : null}
        {once > 0 ? <div style={{position: 'absolute', left: 230, top: lerp(LAY_Y.B + 10, LAY_Y.D + 58, once), width: 80, height: 34, borderRadius: 8, background: rgba(C.lilac, 0.6), border: `2px solid ${C.lilac}`, ...txt(22, 800, C.text, true), textAlign: 'center', lineHeight: '30px'}}>SN</div> : null}
      </Lay>
      {/* contact prints */}
      {prints > 0 ? (
        <Svg>
          <g opacity={prints}>
            {[{x: LAY.text.x, w: LAY.text.w, dx: (LAY.images.x - LAY.text.x) * match}, {x: LAY.images.x, w: LAY.images.w, dx: 0}].map((p, k) => (
              <g key={k} transform={`translate(${p.dx},0)`}>
                {PR(0, Math.min(p.w, 200)).map(x => <g key={x}>
                  <line x1={p.x + x} y1={tY} x2={p.x + x} y2={tY + 18} stroke={topL > 0 ? C.blue : C.dim} strokeWidth={4} opacity={0.6 + 0.4 * topL} />
                  <line x1={p.x + x} y1={tY + 60} x2={p.x + x} y2={tY + 78} stroke={botL > 0 ? C.teal : C.dim} strokeWidth={4} opacity={0.6 + 0.4 * botL} />
                </g>)}
              </g>
            ))}
          </g>
        </Svg>
      ) : null}
      {prints > 0 ? <>
        <div style={{position: 'absolute', left: 900, top: tY - 10, opacity: prints * topL, ...txt(26, 700, C.blue)}}>top: Rendering</div>
        <div style={{position: 'absolute', left: 900, top: tY + 52, opacity: prints * botL, ...txt(26, 700, C.teal)}}>bottom: the flash</div>
        <div style={{position: 'absolute', left: 1180, top: tY + 20, opacity: prints * match, ...txt(32, 800, C.gold)}}>same above, same below: one module?</div>
      </> : null}
      <Lb at="11.04s" x={1000} y={260} s={32} c={C.text} out="19.52s">the flash: three users, two bosses</Lb>
      <Lb at="19.52s" x={100} y={250} s={32} c={C.teal}>give the serial number its own small flash driver</Lb>
      <Lb at="22.56s" x={100} y={310} s={30} c={C.lilac}>read once, at start-up</Lb>
      <Lb at="24.96s" x={100} y={360} s={28} c={C.dim} wt={600}>the display keeps the flash to itself</Lb>
      <In at="29.92s" x={1060} y={300} w={760}><div style={{...txt(36, 800, C.green), textAlign: 'right'}}>a good design saves time and money</div></In>
    </>
  );
};
