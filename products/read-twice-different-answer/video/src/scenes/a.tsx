// Chapter 0, cold open: 1-1 (the valley; write a value, read back another; the title).
import React from 'react';
import {C, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Basin, Channel, Field, Drop, Parch, Lbl, mix, clamp01, DYE} from '../valley';

/** The three-field valley of the cold open (reused, smaller, by the thumbnail). */
export const V1 = {
  fields: [{x: 160, y: 610, w: 460, h: 290}, {x: 730, y: 610, w: 460, h: 290}, {x: 1300, y: 610, w: 460, h: 290}],
  basins: [[390, 770], [960, 770], [1530, 770]] as [number, number][],
  shared: [960, 470] as [number, number],
  chans: [
    [[390, 742], [520, 600], [700, 500], [842, 474]],
    [[960, 742], [960, 640], [960, 520]],
    [[1530, 742], [1400, 600], [1220, 500], [1078, 474]],
  ] as [number, number][][],
};

export const S0001: React.FC = () => {
  const S = useS();
  const draw = S.ease('valley', 40, 4);
  const chanDraw = S.ease('valley', 30, 30);
  // write: a blue drop runs down the left channel into the shared basin
  const wFlow = S.on('write') ? S.ease('write', 30, 10) : 0;
  const blue = S.on('write') ? S.lin('write', 14, 36) : 0;
  // read: the right field pours green in, and the left field draws green back out
  const gIn = S.on('read') ? S.ease('read', 24, 4) : 0;
  const green = S.on('read') ? S.lin('read', 14, 20) : 0;
  const back = S.on('read') ? S.ease('read', 28, 30) : 0;
  const lift = S.ease('title', 26);
  const shimmer = 0.5 + 0.5 * Math.sin(S.f / 9);
  const [sx, sy] = V1.shared;
  const leftBack = [...V1.chans[0]].reverse() as [number, number][];
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${mix(0, 90, lift)}px) scale(${mix(1, 0.86, lift)})`, transformOrigin: '50% 100%'}}>
        <Svg>
          {V1.fields.map((F, i) => <Field key={i} {...F} draw={clamp01(draw * 1.5 - i * 0.2)} o={clamp01(draw * 2 - i * 0.25)} />)}
          {V1.chans.map((p, i) => (
            <Channel key={i} pts={p} draw={chanDraw}
              flow={i === 0 ? (back > 0 ? null : {c: DYE.blue, p: wFlow}) : i === 2 ? {c: DYE.green, p: gIn} : null} />
          ))}
          {back > 0 ? <Channel pts={leftBack} draw={1} flow={{c: DYE.green, p: back}} /> : null}
          {V1.basins.map(([x, y], i) => <Basin key={i} x={x} y={y} rx={64} ry={26} o={clamp01(draw * 2 - 0.3)} dye={i === 0 ? DYE.green : undefined} dyeO={i === 0 ? clamp01(back * 1.3 - 0.4) : 0} />)}
          <Basin x={sx} y={sy} rx={118} ry={44} shared o={clamp01(draw * 2 - 0.5)} dye={green > 0 ? DYE.green : DYE.blue} dyeO={green > 0 ? green : blue} label="shared" />
          {/* a faint, slow shimmer on the shared water */}
          <ellipse cx={sx + 20 * Math.sin(S.f / 23)} cy={sy - 6} rx={60} ry={8} fill={rgba('#ffffff', 0.08 + 0.08 * shimmer)} opacity={clamp01(draw * 2 - 0.5)} />
          <Drop x={sx - 60} y0={sy - 160} y1={sy - 10} p={S.on('write') ? S.lin('write', 18, 0) : 0} c={DYE.blue} />
        </Svg>
      </div>
      <Lbl at="write" d={26} x={130} y={500} c={C.blue} s={28} out="rav">wrote blue</Lbl>
      <Lbl at="read" d={44} x={130} y={540} c={C.red} s={28} out="rav">read back: green</Lbl>
      <In at="rav" x={100} y={160} w={880} from="fade" out="title">
        <T s={30} w={700} c={C.text}>Ravenscar: a fixed set of tasks, sharing only through protected objects</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 10}}>RavenSPARK: annotations a checker reads before the program runs</T>
        <T s={22} w={600} c={rgba(C.violet, 0.95)} style={{marginTop: 10}}>the older SPARK style: annotations written as <span style={{fontFamily: MONO}}>--#</span> comments</T>
      </In>
      {S.on('ann') ? (
        <Parch x={1100} y={150} w={720} o={S.lin('ann', 12) * (1 - S.lin('title', 10))} title="flow, in SPARK's words"
          lines={[{t: '--# global in out P.State;', at: 'ann'}, {t: '--# derives P.State from P.State;', at: 'ann'}]} s={25} />
      ) : null}
      <Lbl at="ann" d={14} x={1100} y={330} c={C.dim} s={22} out="title">global: what it touches · derives: which outputs come from which inputs</Lbl>
      <In at="title" x={360} y={110} w={1200} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={92} w={800} lh={1.02} center>Read Twice, Different Answer</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Flow analysis in RavenSPARK</T>
        </div>
      </In>
    </>
  );
};
