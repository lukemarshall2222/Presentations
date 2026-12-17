// Scenes for section 5: Writing derivations down
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tm, Cap, Flags, txt, lerp, tw, CW} from '../motifs';

const J = [
  'y : α → β, z : α ⊢ y : α → β',
  'y : α → β, z : α ⊢ z : α',
  'y : α → β, z : α ⊢ yz : β',
  'y : α → β ⊢ λz : α. yz : α → β',
  '⊢ λy : α → β. λz : α. yz : (α → β) → α → β',
];
const NOTES = ['(var)', '(var)', '(appl) on (1), (2)', '(abst) on (3)', '(abst) on (4)'];

// ---------------------------------------------------------------- F18 Tree to list
export const F18: React.FC = () => {
  const S = useS();
  const s = 28, LX = 250, RY0 = 300, RH = 90;
  const ry = (i: number) => RY0 + i * RH;
  const spread = S.on('2.2s') ? S.ease('2.2s', 24) : 0;
  const tree = [
    {cx: lerp(600, -260, spread), y: 380}, {cx: lerp(1320, 2180, spread), y: 380},
    {cx: 960, y: 470}, {cx: 960, y: 560}, {cx: 960, y: 650},
  ];
  const fall = (i: number) => S.on('5.8s') ? S.ease('5.8s', 22, i * 6) : 0;
  // the ruling: drawn across the frame on "list", gone after "lines"
  const draw = S.on('5.8s') ? S.ease('5.8s', 30) : 0;
  const rulOut = S.on('11.0s') ? S.lin('11.0s', 12) : 0;
  const rule = draw * (1 - rulOut);
  const swap = S.on('15.1s') ? S.ease('15.1s', 18) : 0;
  const rowOf = (i: number) => i === 0 ? lerp(0, 1, swap) : i === 1 ? lerp(1, 0, swap) : i;
  const treeO = 1 - (S.on('list') ? S.lin('list', 10) : 0);
  const bars = [
    {x1: lerp(330, -600, spread), x2: lerp(1590, 2500, spread), y: 445}, {x1: 660, x2: 1260, y: 535}, {x1: 560, x2: 1360, y: 625},
  ];
  return (
    <>
      <H color={C.text}>Tree to list</H>
      {/* the ruled page: the lines effect, masked to a dark sheet that grows left to right */}
      {rule > 0.001 ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={[lines({colors: ['#4a5a78', '#4a5a78'], thickness: 3, gap: RH - 3, direction: 'horizontal', offset: 0, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', left: 100, top: RY0 + 44, width: 1720 * draw, height: RH * 5 - 40, background: C.bg, opacity: 1 - rulOut}} />
        </Fx>
      ) : null}
      {/* the tree, spreading */}
      {treeO > 0 ? (
        <div style={{opacity: treeO}}>
          <Svg>{bars.map((b, i) => <line key={i} x1={b.x1} y1={b.y} x2={b.x2} y2={b.y} stroke={C.text} strokeWidth={3} />)}</Svg>
          <Cap x={960} w={900} center y={760} at="2.2s" s={30} c={C.dim}>a larger derivation spreads wider</Cap>
        </div>
      ) : null}
      {J.map((t, i) => {
        const f = fall(i);
        const x = lerp(tree[i].cx - tw(t, s) / 2, LX, f);
        const y = lerp(tree[i].y, ry(rowOf(i)), f);
        return <Tm key={i} t={t} s={s} x={x} y={y} />;
      })}
      {[0, 1, 2, 3, 4].map(i => S.on('7.6s') || S.on('5.8s', 22 + i * 6) ? (
        <div key={'n' + i} style={{position: 'absolute', left: 140, top: ry(i), opacity: S.lin('5.8s', 10, 22 + i * 6), ...txt(30, 700, C.dim, true)}}>({i + 1})</div>
      ) : null)}
      {NOTES.map((n, i) => S.on('8.6s') ? (
        <div key={'m' + i} style={{position: 'absolute', left: 1320, top: ry(rowOf(i)), opacity: S.lin('8.6s', 8, i * 4), ...txt(28, 600, C.dim, true)}}>{n}</div>
      ) : null)}
      {/* each line after the lines it uses */}
      {S.on('18.1s') ? (
        <Svg>
          {[[0, 2], [1, 2], [2, 3], [3, 4]].map(([a, b], k) => (
            <Arrow key={k} x1={215} y1={ry(a) + 22} x2={215} y2={ry(b) + 12} at="18.1s" d={k * 4} color={C.amber} w={3} bend={30 + (b - a) * 25} />
          ))}
        </Svg>
      ) : null}
      <Cap x={250} y={ry(5) + 10} at="19.1s" s={30} c={C.text}>each line after the lines it uses: a strict partial order</Cap>
      <Illus x={1600} y={960} at="5.8s" />
    </>
  );
};

// ---------------------------------------------------------------- F19 Flags
export const F19: React.FC = () => {
  const S = useS();
  const s = 30, LH = 76, Y0 = 280, CX = 760; // the ⊢ column of the list
  const ctx = ['y : α → β, z : α', 'y : α → β, z : α', 'y : α → β, z : α', 'y : α → β', ''];
  const rest = ['⊢ y : α → β', '⊢ z : α', '⊢ yz : β', '⊢ λz : α. yz : α → β', '⊢ λy : α → β. λz : α. yz : (α → β) → α → β'];
  const dimC = S.on('2.4s') ? S.lin('2.4s', 10) : 0;
  const blink = (i: number) => {
    let b = 0;
    for (const k of ['3.7s', '4.3s']) if (S.on(k, i * 3) && S.f - S.at(k, i * 3) < 6) b = 1;
    return b;
  };
  const stack = S.on('7.7s') ? S.ease('7.7s', 16) : 0;
  const fold = S.on('8.6s') ? S.ease('8.6s', 14) : 0;
  const listO = 1 - fold;
  const close = S.on('22.0s') ? S.ease('22.0s', 16) : 0;
  const varO = 1 - (S.on('20.6s') ? S.lin('20.6s', 12) : 0);
  const r = (n: number) => n - 2 * close; // rows after the two (var) lines go
  const dis = S.on('14.2s') ? Math.min(1, S.lin('14.2s', 10)) : 0;
  const read = S.on('25.7s') ? S.lin('25.7s', 50) : 0;
  return (
    <>
      <H color={C.slate}>Flags</H>
      {/* the five-line list, contexts on the left */}
      {listO > 0 ? (
        <div style={{opacity: listO}}>
          {ctx.map((c, i) => c ? (
            <Tm key={'c' + i} t={c} s={s} x={lerp(CX - 20 - tw(c, s), 110, stack)} y={lerp(Y0 + i * LH, Y0, stack)} c={dimC > 0 ? (blink(i) ? C.text : C.dim) : undefined} o={1 - 0.3 * stack} />
          ) : null)}
          {rest.map((t, i) => <Tm key={'r' + i} t={t} s={s} x={CX} y={Y0 + i * LH} />)}
        </div>
      ) : null}
      {/* flag notation */}
      {fold > 0 ? (
        <div style={{opacity: fold}}>
          <Flags x={140} y={Y0} s={s} lh={LH} ind={56}
            flags={[
              {t: 'y : α → β', row: 0, end: r(6), d: 0, at: '8.6s', pat: '9.8s'},
              {t: 'z : α', row: 1, end: r(5), d: 1, at: '8.6s', pat: '9.8s'},
            ]}
            lines={[
              {t: 'y : α → β', row: 2, d: 2, o: varO, at: '8.6s'},
              {t: 'z : α', row: 3, d: 2, o: varO, at: '8.6s'},
              {t: 'yz : β', row: r(4), d: 2, at: '8.6s'},
              {t: 'λz : α. yz : α → β', row: r(5), d: 1, at: '8.6s', glow: dis, c: C.blue},
              {t: 'λy : α → β. λz : α. yz : (α → β) → α → β', row: r(6), d: 0, at: '8.6s'},
            ]} />
        </div>
      ) : null}
      <Cap x={1100} y={Y0 + 10} at="9.8s" s={28} c={C.dim} out="17.44s">a pole runs beside the lines that may use it</Cap>
      <Cap x={1100} y={Y0 + 70} at="16.5s" s={28} c={C.blue} out="17.44s">discharged: the pole ends</Cap>
      {read > 0 ? <div style={{position: 'absolute', left: 120, top: Y0 + 2 * LH - 8 + read * 3 * LH, width: 1100, height: 3, background: C.amber, opacity: 0.8 * (read < 1 ? 1 : 0.6)}} /> : null}
      <Cap x={1100} y={860} at="24.2s" s={34} c={C.text} wt={700}>from here on, flags</Cap>
      <Cap x={1100} y={910} at="25.7s" s={28} c={C.dim}>read top to bottom, like a proof in a textbook</Cap>
    </>
  );
};
void CW; void rgba;
