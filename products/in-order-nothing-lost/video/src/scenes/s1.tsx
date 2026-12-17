// Scenes for section 1: Gnome sort (S1-1 the code and the hat, S1-2 the run on 3, 1, 2 with the trail of n)
import React from 'react';
import {C, MONO, rgba, useS, H, Svg} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {Shelf, Hat, PAPER, hv, slotX, track, runSwaps, lerp, txt, Trail, TrailAxes, Txt} from '../motifs';

const GNOME = [
  'pub fn gnome_sort(v: &mut [usize]) {',
  '    let mut n = 0;',
  '    while n < v.len() {',
  '        if n == 0 || v[n - 1] <= v[n] {',
  '            n += 1;',
  '        } else {',
  '            v.swap(n - 1, n);',
  '            n -= 1;',
  '        }',
  '    }',
  '}',
];

// ---------------------------------------------------------------- S1-1
export const F03: React.FC = () => {
  const S = useS();
  const X0 = 1040, Y = 800, W = 110, G = 34;
  const vals = [1, 3, 4, 2, 5];
  const morph = S.ease('11.44s', 26);
  const sw = runSwaps(S, 5, [{k: '24.40s', a: 2, b: 3}], 20, 170);
  const hat = track(S, 0, [['15.68s', 2], ['20.72s', 3], ['25.68s', 2]], 16);
  const showHat = S.on('3.12s');
  const lit = (id: number) => {
    if (S.on('15.68s') && !S.on('s2') && (id === 1 || id === 2)) return C.blue;
    if (S.on('s2') && (id === 2 || id === 3)) return C.gold;
    return undefined;
  };
  const items = vals.map((v, i) => ({v, s: sw.pos[i], lift: sw.lift[i], c: lit(i), glow: lit(i) ? 0.8 : 0, o: morph >= 1 ? 1 : 0}));
  // pot outlines morphing into volumes (8-point polygons)
  const potPts = (w: number, h: number) => [[0, 0], [w, 0], [w, 22], [w - 8, 22], [w - 20, h], [20, h], [8, 22], [0, 22]];
  const volPts = (w: number, h: number) => [[0, 0], [w, 0], [w, 10], [w, 10], [w, h], [0, h], [0, 10], [0, 10]];
  const br = S.ease('26.40s', 14);
  return (
    <>
      <H color={C.blue}>Gnome sort</H>
      <CodeCard x={100} y={250} w={860} s={29} gut at="9.92s" lines={GNOME.map(t => ({t, m: 'c' as const}))}
        hl={[{at: 's1', a: 4, b: 4, c: C.blue}, {at: '20.72s', a: 5, b: 5, c: C.blue}, {at: 's2', a: 6, b: 9, c: C.gold}, {at: '24.40s', a: 7, b: 7, c: C.gold}, {at: '25.68s', a: 8, b: 8, c: C.gold}]}
        marks={[{at: '11.44s', line: 1, a: 21, b: 33, c: C.gold, out: 's1'}, {at: '14.48s', line: 4, a: 11, b: 17, c: C.gold, out: '15.68s'}]} />
      {/* the voice's pots, outlines only, turning into the shelf */}
      {S.on('3.12s') && morph < 1 ? (
        <Svg>
          {vals.map((v, i) => {
            const h = lerp(110, hv(v), morph);
            const a = potPts(W, 110), b = volPts(W, hv(v));
            const pts = a.map((p, j) => [lerp(p[0], b[j][0], morph), lerp(p[1] * (h / 110), b[j][1], morph)]);
            const x = slotX(X0, i, W, G), y = Y - h;
            return <polygon key={i} points={pts.map(p => `${x + p[0]},${y + p[1]}`).join(' ')} fill={rgba(PAPER, 0.08 + 0.2 * morph)} stroke={rgba(PAPER, 0.75)} strokeWidth={3} strokeLinejoin="round" opacity={S.lin('3.12s', 12)} />;
          })}
          <line x1={X0} y1={Y + 2} x2={X0 + 5 * (W + G) + G} y2={Y + 2} stroke={rgba(PAPER, 0.4 + 0.4 * morph)} strokeWidth={4} />
        </Svg>
      ) : null}
      {S.on('3.12s') && morph < 0.2 ? <Illus x={X0 + 10} y={Y + 40} t="illustration: flower pots" /> : null}
      <Shelf x={X0} y={Y} w={W} gap={G} items={items} plank={morph >= 1} />
      {showHat ? <Hat x={slotX(X0, hat, W, G) + W / 2} y={Y - hv(5) - 120 - Math.sin(Math.PI * (hat % 1)) * 34} o={S.lin('3.12s', 10)} tag={S.on('6.32s')} /> : null}
      {/* the bracket from the swapped volume to the one before it */}
      {br > 0 ? (
        <Svg>
          <path d={`M${slotX(X0, 1, W, G) + 14},${Y + 40} L${slotX(X0, 1, W, G) + 14},${Y + 58} L${slotX(X0, 2, W, G) + W - 14},${Y + 58} L${slotX(X0, 2, W, G) + W - 14},${Y + 40}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={br} />
          <text x={slotX(X0, 1, W, G) + W + G / 2} y={Y + 98} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28} opacity={br}>check again</text>
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-2
export const F04: React.FC = () => {
  const S = useS();
  const X0 = 640, Y = 520, W = 120, G = 40;
  const sw = runSwaps(S, 3, [{k: '11.28s', a: 0, b: 1}, {k: '22.00s', a: 1, b: 2}], 18, 150);
  const hat = track(S, 0, [['6.40s', 1], ['12.56s', 0], ['14.96s', 1], ['18.72s', 2], ['23.12s', 1], ['25.52s', 2], ['28.16s', 3]], 14);
  const shown = track(S, 1, [['6.40s', 2], ['12.56s', 3], ['14.96s', 4], ['18.72s', 5], ['23.12s', 6], ['25.52s', 7], ['28.16s', 8]], 14);
  const lit = (id: number) => {
    if (S.on('7.84s') && !S.on('12.56s') && (id === 0 || id === 1)) return C.gold;
    if (S.on('s2') && !S.on('23.12s') && (id === 0 || id === 2)) return C.gold;
    return undefined;
  };
  const rise = (id: number) => S.ease('34.84s', 12, [1, 2, 0][id] * 6);
  const vals = [3, 1, 2];
  const items = vals.map((v, i) => ({v, s: sw.pos[i], lift: sw.lift[i] + rise(i) * 0, c: lit(i) ?? (rise(i) > 0 ? C.green : undefined), glow: lit(i) ? 0.8 : rise(i)}));
  const PX = 560, PY = 650, PW = 840, PH = 270;
  const ap = S.lin('0.88s', 12);
  return (
    <>
      <H color={C.blue}>A run on 3, 1, 2</H>
      {S.on('0.88s') ? (
        <div style={{opacity: ap}}>
          <Shelf x={X0} y={Y} w={W} gap={G} items={items} empty={3} slots={4} hat={hat} />
        </div>
      ) : null}
      <Txt x={slotX(X0, 3, W, G) - 40} y={Y + 28} at="30.48s" s={30} w={700} c={C.gold} mono>n == v.len()</Txt>
      {S.on('29.12s') ? (
        <div style={{position: 'absolute', left: 1400, top: 330, opacity: S.lin('29.12s', 10) * (1 - 0.6 * S.lin('32.16s', 10)), padding: '10px 22px', borderRadius: 12, background: '#111318', border: `2px solid ${C.blue}`, ...txt(30, 500, C.text, true)}}>
          <span style={{color: '#d6a8e8'}}>while</span> n &lt; v.len()
        </div>
      ) : null}
      {S.on('32.16s') ? <Txt x={1400} y={400} at="32.16s" s={28} w={600} c={C.dim} italic>condition false: the loop ends</Txt> : null}
      {S.on('0.88s') ? (
        <Svg>
          <TrailAxes x={PX} y={PY} w={PW} h={PH} o={ap} />
          <Trail x={PX} y={PY} w={PW} h={PH} vals={[0, 1, 0, 1, 2, 1, 2, 3]} shown={shown} labels />
        </Svg>
      ) : null}
    </>
  );
};
