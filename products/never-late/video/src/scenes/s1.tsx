// Scenes for section 1: Software that must not be late (S1-1 … S1-3)
import React from 'react';
import {C, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, Mark, Lane, Blk, Dl, Hull, range, lerp, clamp01, mix, txt} from '../motifs';

// ---------------------------------------------------------------- S1-1: one chip dropped into five housings
const HOUSE: [string, string][] = [['pacemakers', '20.40s'], ['insulin pumps', '21.36s'], ['brakes', '22.48s'], ['aircraft actuators', '23.32s'], ['railway signals', '24.84s']];
const HouseIcon: React.FC<{k: number; x: number; y: number; c: string}> = ({k, x, y, c}) => {
  const st = {fill: 'none', stroke: c, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  if (k === 0) return <g><rect x={x - 70} y={y - 60} width={140} height={120} rx={50} {...st} /><path d={`M${x + 70},${y - 20} q60,-10 70,-70`} {...st} /></g>;
  if (k === 1) return <g><rect x={x - 80} y={y - 50} width={140} height={100} rx={16} {...st} /><rect x={x - 60} y={y - 30} width={70} height={36} rx={6} {...st} /><path d={`M${x + 60},${y} q50,0 60,-60`} {...st} /></g>;
  if (k === 2) return <g><circle cx={x} cy={y} r={70} {...st} /><circle cx={x} cy={y} r={22} {...st} /><path d={`M${x + 30},${y - 74} a80,80 0 0 1 50,40`} {...st} strokeWidth={14} /></g>;
  if (k === 3) return <g><rect x={x - 90} y={y - 30} width={120} height={60} rx={12} {...st} /><line x1={x + 30} y1={y} x2={x + 100} y2={y} {...st} /><circle cx={x + 104} cy={y} r={10} {...st} /></g>;
  return <g><line x1={x} y1={y + 80} x2={x} y2={y - 10} {...st} /><rect x={x - 36} y={y - 90} width={72} height={110} rx={14} {...st} /><circle cx={x} cy={y - 60} r={14} {...st} /><circle cx={x} cy={y - 14} r={14} {...st} /></g>;
};
export const F03: React.FC = () => {
  const S = useS();
  const CX = 480, CY = 430, CS = 380;
  const shrink = S.ease('19.00s', 24);
  const lit = (k: string) => S.ease(k, 10);
  const hx = (i: number) => 260 + i * 350, hy = 840;
  // the token: from where the chip shrinks to, into each housing as it is named
  let tok: [number, number] = [CX, CY];
  let landed = -1;
  HOUSE.forEach(([, k], i) => { if (S.on(k)) landed = i; });
  if (landed >= 0) {
    const [, k] = HOUSE[landed];
    const p = S.ease(k, 12);
    const from: [number, number] = landed === 0 ? [CX, CY] : [hx(landed - 1), hy - 10];
    tok = [lerp(from[0], hx(landed), p), lerp(from[1], hy - 10, p) - Math.sin(Math.PI * p) * 120];
  }
  const blocks: [string, string, number, number, number, number][] = [
    ['core', '4.32s', -130, -130, 110, 110], ['flash', '4.88s', 0, -130, 130, 110], ['RAM', '6.48s', -130, 0, 110, 80],
  ];
  const parts: [string, string][] = [['timers', '8.52s'], ['serial', '9.28s'], ['pins', '10.32s']];
  return (
    <>
      <Svg>
        {S.on('0.16s') && shrink < 1 ? (
          <g opacity={S.lin('0.16s', 12) * (1 - shrink)} transform={`translate(${CX},${CY}) scale(${lerp(1, 0.15, shrink)})`}>
            <rect x={-CS / 2} y={-CS / 2} width={CS} height={CS} rx={24} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={5} />
            {range(0, 9).map(i => {
              const o = -CS / 2 + 30 + i * ((CS - 60) / 8);
              return <g key={i} stroke={C.slate} strokeWidth={6}>
                <line x1={o} y1={-CS / 2} x2={o} y2={-CS / 2 - 26} /><line x1={o} y1={CS / 2} x2={o} y2={CS / 2 + 26} />
                <line x1={-CS / 2} y1={o} x2={-CS / 2 - 26} y2={o} /><line x1={CS / 2} y1={o} x2={CS / 2 + 26} y2={o} />
              </g>;
            })}
            {blocks.map(([t, k, x, y, w, h]) => (
              <g key={t}>
                <rect x={x} y={y} width={w} height={h} rx={10} fill={rgba(C.slate, 0.08 + 0.3 * lit(k))} stroke={mix('#4a505c', C.text, lit(k))} strokeWidth={3} />
                <Tx x={x + w / 2} y={y + h / 2 + 10} s={28} c={mix(C.dim, C.text, lit(k))}>{t}</Tx>
              </g>
            ))}
            <rect x={-130} y={100} width={260} height={46} rx={10} fill={rgba(C.slate, 0.08 + 0.2 * lit('7.44s'))} stroke={mix('#4a505c', C.text, lit('7.44s'))} strokeWidth={3} />
            {parts.map(([t, k], i) => <Tx key={t} x={-86 + i * 86} y={132} s={24} c={mix(C.dim, C.text, lit(k))} w={600}>{t}</Tx>)}
          </g>
        ) : null}
        {/* the housings */}
        {HOUSE.map(([t, k], i) => {
          const on = S.ease(k, 10, 10);
          return S.on('19.00s') ? (
            <g key={t} opacity={S.lin('19.00s', 10, i * 3)}>
              <HouseIcon k={i} x={hx(i)} y={hy - 20} c={mix(C.hull, C.green, on)} />
              <Tx x={hx(i)} y={hy + 120} s={28} c={mix(C.dim, C.text, on)}>{t}</Tx>
            </g>
          ) : null;
        })}
        {landed >= 0 || shrink > 0 ? <rect x={tok[0] - 22} y={tok[1] - 22} width={44} height={44} rx={8} fill={C.slate} stroke={C.text} strokeWidth={2} opacity={shrink} /> : null}
      </Svg>
      <Lb at="0.16s" x={CX} w={400} center y={CY - CS / 2 - 90} s={30} c={C.slate} out="19.00s">a microcontroller</Lb>
      <Lb at="7.44s" x={CX} w={400} center y={CY + CS / 2 + 40} s={26} c={C.dim} out="19.00s">peripherals</Lb>
      <In at="11.44s" x={760} y={250} from="left" dim="19.00s">
        <span style={{display: 'inline-block', padding: '6px 18px', borderRadius: 10, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.15), ...txt(40, 800, C.slate, true)}}>Cortex-M4</span>
      </In>
      {([['tens of MHz', '13.44s'], ['no cache', '14.76s'], ['no operating system', '15.92s'], ['a few hundred KB', '17.36s']] as [string, string][]).map(([t, k], i) => (
        <Lb key={t} at={k} x={790} y={350 + i * 62} s={38} c={C.text} dim="19.00s">{t}</Lb>
      ))}
      <Illus x={1600} y={990} at="19.00s" />
    </>
  );
};

// ---------------------------------------------------------------- S1-2: a fan of interleavings with only a sliver lit
export const F04: React.FC = () => {
  const S = useS();
  const up = S.ease('12.88s', 20);
  const slide = S.ease('6.08s', 22);
  const OX = 200, OY = 960;
  const fan = S.ease('17.20s', 24), thick = S.ease('18.32s', 20);
  const N = 60;
  const ang = (i: number) => lerp(-0.3, 0.02, i / (N - 1));
  const lamp = S.ease('19.36s', 14);
  const bug = S.ease('21.28s', 10);
  const frame1 = S.ease('28.60s', 18), frame2 = S.ease('29.28s', 18);
  const BUG = 4;
  const ray = (a: number, L = 1560) => [OX + Math.cos(a) * L, OY + Math.sin(a) * L];
  return (
    <>
      {/* the two ways to fail, the definition: everything above the fan slides up on {fan} */}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-150 * up}px) scale(${lerp(1, 0.7, up)})`, transformOrigin: '960px 140px', opacity: 1 - 0.3 * up}}>
        <In at="3.40s" x={120} y={300} w={400} h={130} from="pop">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.red}`, background: rgba(C.red, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, ...txt(40, 800, C.red)}}>✗ wrong value</div>
        </In>
        <In at="5.04s" x={620 + 560 * slide} y={300} w={400} h={130} from="pop">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.green)}}>right value</div>
        </In>
        <Svg>{S.on('5.04s') ? <g opacity={S.lin('5.04s', 10)}><polygon points="1140,262 1120,232 1160,232" fill={C.amber} /><line x1={1140} y1={262} x2={1140} y2={450} stroke={C.amber} strokeWidth={3} strokeDasharray="6 5" /></g> : null}</Svg>
        <Lb at="6.08s" x={1200} y={450} s={36} c={C.red}>too late</Lb>
        <Lb at="7.36s" x={1180} y={230} s={36} c={C.amber}>hard real-time</Lb>
        <Svg>
          {S.on('10.04s') ? range(0, 9).map(i => (
            <g key={i} opacity={S.lin('10.04s', 8, i * 2)}>
              <rect x={120 + i * 190} y={540} width={120} height={50} rx={8} fill={rgba(C.sky, 0.75)} />
              <polygon points={`${180 + i * 190},${630} ${166 + i * 190},${606} ${194 + i * 190},${606}`} fill={C.amber} />
            </g>
          )) : null}
        </Svg>
        <Lb at="10.04s" x={120} y={650} s={34} c={C.dim}>every piece of work has a deadline</Lb>
        <Lb at="12.00s" x={820} y={650} s={36} c={C.text}>missing it is a <span style={{color: C.red}}>failure</span></Lb>
      </div>
      {/* the fan */}
      <Svg>
        {fan > 0 ? (
          <g>
            {thick > 0 ? <path d={`M${OX},${OY} L${ray(ang(0))[0]},${ray(ang(0))[1]} L${ray(ang(N - 1))[0]},${ray(ang(N - 1))[1]} Z`} fill={rgba(C.hull, 0.16 * thick)} /> : null}
            {range(0, N).map(i => {
              const [x, y] = ray(ang(i), 1560 * clamp01(fan * 1.4 - i / N * 0.4));
              const isBug = i === BUG;
              return <line key={i} x1={OX} y1={OY} x2={x} y2={y} stroke={isBug && bug > 0 ? mix(C.hull, C.red, bug) : rgba(C.hull, 0.35 + 0.3 * thick)} strokeWidth={isBug && bug > 0 ? 4 : 1.5} />;
            })}
            {lamp > 0 ? (() => {
              const a = ang(N - 9), b = ang(N - 6);
              const [x1, y1] = ray(a), [x2, y2] = ray(b);
              return <path d={`M${OX},${OY} L${x1},${y1} L${x2},${y2} Z`} fill={rgba(C.slate, 0.55 * lamp)} stroke={C.slate} strokeWidth={2} opacity={lamp} />;
            })() : null}
          </g>
        ) : null}
        {/* the argument's frame round the fan: first the lit part, then over the bug as well */}
        {frame1 > 0 ? (() => {
          const yTop = lerp(ray(ang(N - 10))[1] - 30, ray(ang(0))[1] - 30, frame2);
          return <rect x={OX - 40} y={yTop} width={1640} height={OY + 40 - yTop} rx={22} fill="none" stroke={C.green} strokeWidth={4} opacity={frame1} strokeDasharray="14 8" />;
        })() : null}
      </Svg>
      {S.on('17.20s') ? <div style={{position: 'absolute', left: 1680, top: 680, opacity: S.lin('17.20s', 10)}}><span style={{...txt(20, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>sketch</span></div> : null}
      <Lb at="17.20s" x={1700} y={620} s={28} c={C.dim}>interleavings</Lb>
      <Lb at="19.36s" x={1640} y={OY - 30} s={30} c={C.slate}>a week of tests</Lb>
      <Lb at="21.28s" x={1620} y={OY - 1560 * 0.29 - 4} s={30} c={C.red}>the bug</Lb>
      <In at="23.84s" x={560} y={395} from="down"><span style={{display: 'inline-block', padding: '6px 16px', borderRadius: 10, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.14), ...txt(30, 700, C.slate)}}>DO-178C · aircraft</span></In>
      <In at="24.80s" x={920} y={395} from="down"><span style={{display: 'inline-block', padding: '6px 16px', borderRadius: 10, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.14), ...txt(30, 700, C.slate)}}>IEC 62304 · medical devices</span></In>
      <Lb at="28.60s" x={OX - 10} y={lerp(833, 481, S.ease('29.28s', 18))} s={30} c={C.green}>an argument that…</Lb>
      <Lb at="29.28s" x={OX - 10} y={523} s={30} c={C.green}>…the worst case meets every deadline</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S1-3: hull thickness for importance; one wall in memory, one cut in time
export const F05: React.FC = () => {
  const S = useS();
  const away = S.ease('20.96s', 26);
  const thick = 3 * S.ease('7.44s', 50);
  const wall = S.ease('14.72s', 10);
  const strip = S.ease('15.68s', 14);
  const tx = (t: number) => 300 + t * 70; // strip axis: 0..12 time units
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '120px 230px', transform: `scale(${lerp(1, 0.6, away)})`}}>
        <Svg>
          {S.on('0.32s') ? (
            <g opacity={S.lin('0.32s', 12)}>
              <rect x={150} y={230} width={1060} height={420} rx={28} fill="none" stroke={C.slate} strokeWidth={5} />
              {range(0, 14).map(i => <line key={i} x1={210 + i * 70} y1={230} x2={210 + i * 70} y2={206} stroke={C.slate} strokeWidth={6} />)}
              {range(0, 14).map(i => <line key={'b' + i} x1={210 + i * 70} y1={650} x2={210 + i * 70} y2={674} stroke={C.slate} strokeWidth={6} />)}
            </g>
          ) : null}
          <Hull x={230} y={300} w={400} h={260} c={C.sky} o={S.lin('4.00s', 10)} thick={thick} fill={0.12} />
          <Hull x={740} y={300} w={400} h={260} c={C.sand} o={S.lin('6.08s', 10)} fill={0.12} />
          {/* the wall between them */}
          {wall > 0 ? <rect x={671} y={290} width={30} height={280} rx={8} fill={rgba(C.hull, 0.3 + 0.5 * wall)} stroke={C.hull} strokeWidth={3} /> : null}
          {/* the bug */}
          {S.on('11.60s') ? <g opacity={S.lin('11.60s', 8)} transform="translate(1060,500)">
            <ellipse rx={18} ry={22} fill={C.red} />{[-10, 0, 10].map(dy => <path key={dy} d={`M-30,${dy} L30,${dy}`} stroke={C.red} strokeWidth={4} />)}
          </g> : null}
          {/* the time strip */}
          {strip > 0 ? (
            <g opacity={strip}>
              <Lane x0={tx(0)} x1={tx(12)} y={790} label="brake" c={C.sky} s={26} />
              <Lane x0={tx(0)} x1={tx(12)} y={880} label="logger" c={C.sand} s={26} />
              <Blk x1={tx(0.3)} x2={tx(2.3)} y={790} c={C.sky} />
              <Blk x1={tx(6.3)} x2={tx(8.3)} y={790} c={C.sky} />
              <Blk x1={tx(2.5)} x2={tx(5.6)} y={880} c={C.sand} />
              <Blk x1={tx(5.6)} x2={tx(10)} y={880} c={C.sand} ghost o={0.6} />
              <line x1={tx(5.6)} y1={820} x2={tx(5.6)} y2={890} stroke={C.red} strokeWidth={5} />
            </g>
          ) : null}
        </Svg>
        <Lb at="4.00s" x={250} y={320} s={30} c={C.sky}>brake logic</Lb>
        <Lb at="4.00s" x={250} y={362} s={26} c={C.dim}>level A</Lb>
        <Lb at="6.08s" x={760} y={320} s={30} c={C.sand}>diagnostic logger</Lb>
        <Lb at="6.08s" x={760} y={362} s={26} c={C.dim}>level E</Lb>
        <Illus x={1000} y={590} at="6.08s" />
        <Lb at="9.72s" x={1260} y={330} out="20.96s" s={34} c={C.text} mono>A … E</Lb>
        <Lb at="9.72s" x={1260} y={390} out="20.96s" s={30} c={C.dim} wrap w={540}>more important ⇒ more to assure</Lb>
        <Lb at="14.72s" x={600} y={150} s={30} c={C.hull}>{S.on('18.64s') ? 'spatial' : 'memory'}</Lb>
        <Lb at="15.68s" x={tx(5.6) + 20} y={900} s={30} c={C.red}>{S.on('19.84s') ? 'temporal' : 'time'}</Lb>
        <Lb at="18.64s" x={1260} y={760} out="20.96s" s={40} c={C.text} wt={800}>robust partitioning</Lb>
        <Lb at="18.64s" x={1260} y={820} out="20.96s" s={30} c={C.dim}>spatial · temporal</Lb>
      </div>
      {/* IronOxide */}
      <In at="20.96s" x={1000} y={260} from="right"><div style={{...txt(96, 800, C.copper)}}>IronOxide</div></In>
      {([['a kernel', '22.08s'], ['code generators', '23.68s'], ['a verification toolchain', '25.28s']] as [string, string][]).map(([t, k], i) => (
        <In key={t} at={k} x={1000} y={420 + i * 96} from="left"><span style={{display: 'inline-block', padding: '10px 24px', borderRadius: 14, border: `3px solid ${C.copper}`, background: rgba(C.copper, 0.12), ...txt(40, 700, C.text)}}>{t}</span></In>
      ))}
      <In at="29.04s" x={1000} y={760} from="up"><div style={{...txt(34, 700, C.text)}}>Rust · Cortex-M4 · crate prefix <span style={{...txt(34, 700, C.copper, true)}}>rsk</span></div></In>
    </>
  );
};
