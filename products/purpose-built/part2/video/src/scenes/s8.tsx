// Scenes for section 8: Delegation (S8-1, S8-2)
import React from 'react';
import {C, MONO, rgba, useS, Svg, In} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Bx, Flag, Place, LSvg, Org, ORG, ORG_E, Figure, Barline, txt, clamp01, lerp, polyD} from '../motifs';

// S8-1: a cut round the display branch, its crossings counted and described
const BRANCH = ['display', 'rendering', 'text', 'images', 'gen', 'lcd', 'back', 'flash', 'par', 'pwm', 'spi'];
const REST = ['main', 'sensor', 'logging', 'sensorK', 'loggingK', 'psn'];
const LOOP = [[395, 112], [640, 112], [640, 385], [1058, 385], [1058, 784], [-24, 784], [-24, 385], [395, 385]];
export const F23: React.FC = () => {
  const S = useS();
  const K = 0.8, X0 = 90, Y0 = 170;
  const g = (x: number, y: number, dx = 0) => [X0 + x * K + dx, Y0 + y * K];
  const loop = S.ease('13.52s', 24);
  const cross = S.ease('18.16s', 12);
  const slide = S.ease('23.04s', 24);
  const DX = 300 * slide;
  const strike = S.ease('9.60s', 14);
  const chores: [string, string][] = [['write my test code', '5.20s'], ['do my documentation', '6.48s'], ['fold my laundry', '7.96s']];
  // the crossing edges, drawn in frame coordinates so they stretch when the branch moves
  const md = ORG_E['main-display'];
  const mdPts = md.map((p, i) => g(p[0], p[1], i >= 2 ? DX : 0));
  const pf = ORG_E['psn-flash'];
  const pfPts = pf.map((p, i) => g(p[0], p[1], i >= 2 ? DX : 0));
  const crossC = cross > 0 ? C.gold : rgba(C.dim, 0.7);
  const fl = g(ORG.flash.x + ORG.flash.w, 595, DX);
  return (
    <>
      <Place x={X0} y={Y0} s={K}>
        <Org ids={REST} extra={['logging-psn']} look={{sensor: {o: 1 - slide}, sensorK: {o: 1 - slide}, loggingK: {o: 1 - slide}}} />
      </Place>
      <Place x={X0 + DX} y={Y0} s={K}>
        <Org ids={BRANCH} />
        <LSvg>
          {loop > 0 ? <path d={polyD(LOOP) + ' Z'} fill={rgba(C.teal, 0.04 * loop)} stroke={C.teal} strokeWidth={5} strokeDasharray="16 12" strokeLinejoin="round" opacity={loop} /> : null}
        </LSvg>
      </Place>
      <Svg>
        <path d={polyD(mdPts)} fill="none" stroke={crossC} strokeWidth={cross > 0 ? 6 : 3} strokeLinejoin="round" />
        <path d={polyD(pfPts)} fill="none" stroke={crossC} strokeWidth={cross > 0 ? 6 : 3} strokeLinejoin="round" />
        {S.on('2.00s') ? <Figure x={1690} y={800} s={1.3} o={S.ease('1.68s', 14)} /> : null}
        {strike > 0 ? <line x1={110} y1={936} x2={110 + 1320 * strike} y2={936} stroke={C.red} strokeWidth={6} strokeLinecap="round" /> : null}
      </Svg>
      <Lb at="1.68s" x={1590} y={816} w={200} s={28} c={C.slate} center>helper</Lb>
      {chores.map(([t, k], i) => {
        const p = S.on(k) ? clamp01((S.f - S.at(k)) / 22) : 0;
        return p > 0 ? <div key={t} style={{position: 'absolute', left: 110 + i * 460, top: 912, ...txt(34, 600, C.dim), opacity: 1}}>{t.slice(0, Math.ceil(t.length * p))}</div> : null;
      })}
      <Lb at="9.60s" x={110} y={964} s={28} c={C.red} wt={600}>drives good people away</Lb>
      <Lb at="13.52s" x={1240} y={200} s={32} c={C.teal}>hand off a whole branch</Lb>
      <In at="18.80s" x={1240} y={260}><Pill c={C.gold} s={32}>crossings: 2</Pill></In>
      <Lb at="20.72s" x={1240} y={336} s={28} c={C.text} wt={600}>Main tells it to draw</Lb>
      <Lb at="20.72s" d={10} x={1240} y={380} s={28} c={C.text} wt={600}>Logging reads the flash</Lb>
      <Illus x={1240} y={430} at="20.72s" t="for example" />
      <Lb at="23.04s" x={1560} y={490} s={44} c={C.green}>✓</Lb>
      <Flag x={fl[0] + 10} y={fl[1] + 40} at="27.28s" s={26}>semaphore</Flag>
    </>
  );
};

// S8-2: a double barline with one gap; only cue notes cross (callback S5-4's flag)
const wobble = (x: number, y: number, w: number, h: number, a: number) => {
  let d = '';
  const n = 28;
  for (let i = 0; i <= n; i++) {
    const t = i / n, ang = t * Math.PI * 2;
    const px = x + w / 2 + Math.cos(ang) * (w / 2 + a * Math.sin(ang * 7) * 8);
    const py = y + h / 2 + Math.sin(ang) * (h / 2 + a * Math.cos(ang * 5) * 8);
    d += `${i ? 'L' : 'M'}${px},${py} `;
  }
  return d + 'Z';
};
export const F24: React.FC = () => {
  const S = useS();
  const BX = 960, GY = 560, GH = 96;
  const wob = S.ease('2.48s', 14);
  const bar = S.ease('5.84s', 26);
  const gap = S.ease('8.40s', 14) * GH;
  const chips = S.on('9.84s') ? clamp01((S.f - S.at('9.84s')) / 40) : -1;
  const pass = S.ease('11.28s', 18);
  const fewer = S.ease('14.16s', 12);
  const store = S.ease('15.76s', 16), rim = S.ease('16.72s', 12);
  const moved = S.ease('12.32s', 26);
  const flash = S.ease('18.72s', 16);
  const helperOut = S.ease('22.96s', 16);
  const iface = S.ease('27.52s', 14);
  const owner = S.on('21.60s');
  return (
    <>
      {/* the helper's side */}
      <Svg>
        <path d={wobble(110, 200, 720, 330, wob)} fill={rgba(C.blue, 0.03)} stroke={rgba(C.dim, 0.6)} strokeWidth={3} strokeDasharray="12 8" />
        <g opacity={1 - helperOut}><Figure x={230} y={900} s={1.2} /></g>
        <line x1={560} y1={300} x2={560} y2={330} stroke={C.dim} strokeWidth={3} />
        <path d="M300,400 L300,380 L820,380 L820,400 M560,380 L560,370" fill="none" stroke={C.dim} strokeWidth={3} />
      </Svg>
      <Bx x={460} y={230} w={200} h={70} c={C.blue} s={30} rot={-1.5 * wob}>Display</Bx>
      <Bx x={460} y={320} w={200} h={50} c={C.blue} s={26} rot={1.2 * wob}>Rendering</Bx>
      {['Text and fonts', 'Images', 'LCD', 'Backlight'].map((t, i) => <Bx key={t} x={180 + i * 160} y={400} w={150} h={84} c={C.blue} s={24} rot={(i % 2 ? 1 : -1) * 1.5 * wob}>{t}</Bx>)}
      <Lb at="2.48s" x={330} y={940} w={600} s={28} c={C.dim} wt={600}>helper's code: assume it's a little wrong</Lb>
      {/* your side */}
      <Bx x={1500} y={220} w={240} h={70} c={C.blue} s={30}>Main</Bx>
      <Bx x={1500} y={330} w={240} h={70} c={C.blue} s={30}>Logging</Bx>
      <Bx x={1500} y={440} w={240} h={84} c={C.blue} s={26}>Print serial number</Bx>
      <Svg>
        <line x1={1620} y1={290} x2={1620} y2={330} stroke={C.dim} strokeWidth={3} />
        <line x1={1620} y1={400} x2={1620} y2={440} stroke={C.dim} strokeWidth={3} />
      </Svg>
      <Lb at="0.5s" x={1480} y={150} w={280} s={28} c={C.dim} wt={600} center>yours</Lb>
      {/* a box moved to one side, for example */}
      {S.on('12.32s') ? <div style={{position: 'absolute', left: lerp(1150, 600, moved), top: 720, width: 150, height: 60, borderRadius: 12, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.2), opacity: S.ease('12.32s', 8)}} /> : null}
      <Illus x={600} y={792} at="12.32s" t="for example" />
      {/* the double barline with one gap */}
      <Svg>
        <Barline x={BX} y1={180} y2={980} p={bar} gy={GY} gh={gap} c={C.dim} />
        {iface > 0 ? <rect x={BX - 14} y={GY - GH / 2 + 6} width={28} height={(GH - 12) * iface} rx={8} fill={C.teal} /> : null}
        {chips >= 0 ? <line x1={BX - 220} y1={GY} x2={1460} y2={GY} stroke={rgba(C.dim, 0.35)} strokeWidth={2} /> : null}
        {chips >= 0 ? Array.from({length: 8}, (_, i) => {
          const start = 1420 - i * 52;
          const crosses = i === 0 || i === 1;
          const stopX = crosses ? lerp(BX + 26, BX - 110 - i * 60, pass) : BX + 40 + (i - 2) * 52;
          const x = lerp(start, stopX, crosses ? Math.min(1, chips) : chips);
          const sc = crosses ? lerp(1, 0.6, pass) : 1;
          const gone = i === 1 ? fewer : 0;
          const inBuf = i === 0 ? store : 0;
          const fx = lerp(x, BX - 120, inBuf), fy = lerp(GY, GY, inBuf);
          const home = crosses ? 1 : 1 - S.ease('17.68s', 14);
          if (home <= 0) return null;
          return <rect key={i} opacity={home * (1 - gone)} x={fx - 18 * sc} y={fy - 18 * sc} width={36 * sc} height={36 * sc} rx={7} fill={rgba(C.lilac, 0.55)} stroke={C.lilac} strokeWidth={3} />;
        }) : null}
        {store > 0 ? <rect x={BX - 160} y={GY - 36} width={80} height={72} rx={10} fill={rgba(C.lilac, 0.12)} stroke={rim > 0 ? C.teal : C.lilac} strokeWidth={rim > 0 ? 5 : 3} opacity={store} /> : null}
      </Svg>
      <Lb at="5.84s" x={BX - 140} y={140} w={280} s={26} c={C.dim} wt={600} center>a wall, one gate</Lb>
      <Lb at="11.28s" x={BX - 460} y={GY + 56} w={420} s={28} c={C.lilac} right>the minimum that must cross</Lb>
      <Lb at="14.16s" x={BX - 460} y={GY + 100} w={420} s={26} c={C.dim} wt={600} right>moving a box can cut it down</Lb>
      <Lb at="16.72s" x={BX - 660} y={GY - 17} w={420} s={26} c={C.teal} wt={600} right>stored so it stays safe</Lb>
      {/* the flash, astride the border, with its owner flag */}
      {flash > 0 ? <Bx x={BX - 110} y={780} w={220} h={76} c={C.teal} o={flash} s={32}>Flash</Bx> : null}
      <Flag x={BX + 114} y={820} at="20.32s" s={26}>{owner ? 'semaphore' : <>owner: rendering | logging</>}</Flag>
      <Lb at="27.52s" x={BX + 40} y={GY - 30} s={30} c={C.teal}>a simple interface fits here</Lb>
    </>
  );
};
