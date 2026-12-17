// Chapter 4: Toolkit B, how mixed is a group? (S2-1).
import React from 'react';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, rgba, useS, H} from '../kit';
import {Fx, Illus} from '../fx';
import {GaugeFace, Needle, Beads, ez, lin, clamp01, lerp} from '../motifs';

const Row: React.FC<{y: number; o: number; n: number; children?: React.ReactNode}> = ({y, o, n, children}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: 100, top: y, width: 900, opacity: o, transform: `translateX(${(1 - o) * -30}px)`, boxSizing: 'border-box', padding: '18px 26px 18px 70px', borderRadius: 18, background: rgba(C.panel2, 0.85), border: `2px solid ${rgba(C.slate, 0.35)}`, borderLeft: `7px solid ${C.teal}`}}>
    <div style={{position: 'absolute', left: 24, top: 18, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal}}>{n}</div>
    <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 500, color: C.text, lineHeight: 1.35}}>{children}</div>
  </div>
);
const H2 = (p: number) => (p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)));

export const S0401: React.FC = () => {
  const S = useS();
  const G = {cx: 1430, cy: 560, r: 250};
  const FX = {x: G.cx - 300, y: G.cy - 290, w: 600, h: 330};
  // radialWipe: the face sweeps open from "pure" round to "half and half"
  const w0 = S.at('ent'), w1 = S.at('ent', 60);
  const inWipe = S.f >= w0 && S.f < w1;
  const prog = inWipe ? Math.round(1e4 * 0.5 * (1 - S.ease('ent', 50))) / 1e4 : 0;
  const face = S.on('ent') ? 1 : 0;
  // needle: 0 on "pure", 1 on "half and half", 0.811, 0.918
  const steps: [string, number][] = [['zero', 0], ['half', 1], ['one4', 0.811], ['two6', 0.918]];
  let v = 0;
  steps.forEach(([k, val], i) => { if (S.on(k)) { const prev = i === 0 ? 0 : steps[i - 1][1]; v = lerp(prev, val, S.sp(k, 0, {damping: 12, stiffness: 90})); } });
  const needle = ez(S, 'zero', 10);
  const beads = S.on('two6') ? 'bbrrrr' : S.on('one4') ? 'rbbb' : S.on('half') ? 'bbrr' : 'bbbb';
  const reading = S.on('two6') ? '0.918' : S.on('one4') ? '0.811' : S.on('half') ? '1' : '0';
  const split = ez(S, 'bigger', 22);
  // the shape of the curve, drawn as the needle visits each value
  const CH = {x: 1200, y: 770, w: 460, h: 150};
  const cx = (p: number) => CH.x + p * CH.w, cy = (e: number) => CH.y + CH.h - e * CH.h;
  const visits: [string, number][] = [['zero', 0], ['half', 0.5], ['one4', 0.25], ['two6', 1 / 3]];
  const drawn = ez(S, 'half', 60);
  const curve = Array.from({length: 61}, (_, i) => i / 60).filter(p => p <= drawn).map(p => `${cx(p)},${cy(H2(p))}`).join(' ');
  return (
    <>
      <H at={0} sub="Toolkit B">How mixed is a group?</H>
      <Row y={290} n={1} o={lin(S, 'pure', 14)}>A group is <b style={{color: C.blue}}>pure</b> when every member has the same label, and <b style={{color: C.text}}>mixed</b> when it doesn't.</Row>
      <Row y={450} n={2} o={lin(S, 'ent', 14)}><b style={{color: C.teal}}>Entropy</b> measures how mixed it is: <b style={{fontFamily: MONO}}>0</b> for pure, <b style={{fontFamily: MONO}}>1</b> for half and half (with two labels).</Row>
      <Row y={610} n={3} o={lin(S, 'between', 14)}>Other mixes fall in between: 1 in 4 is <b style={{fontFamily: MONO, color: C.teal}}>0.811</b>; 2 in 6 is <b style={{fontFamily: MONO, color: C.teal}}>0.918</b>.</Row>
      <Row y={770} n={4} o={lin(S, 'bigger', 14)}>A split is good when the groups it makes are <b>purer</b>. Average their entropies, weighting each group by its size.</Row>
      {/* the dial */}
      {face ? (
        <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={inWipe ? [radialWipe({progress: prog, startAngle: 92, center: [0.5, 290 / 330], direction: 'counterclockwise', feather: 10})] : []}>
          <svg width={FX.w} height={FX.h} style={{position: 'absolute', left: 0, top: 0}}>
            <GaugeFace cx={300} cy={290} r={G.r} labels={false} />
          </svg>
        </Fx>
      ) : null}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {face ? <g opacity={lin(S, 'ent', 12, 20)}>
          <text x={G.cx - G.r} y={G.cy + 40} fill={C.teal} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">0</text>
          <text x={G.cx + G.r} y={G.cy + 40} fill={C.teal} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">1</text>
          <text x={G.cx - G.r} y={G.cy + 74} fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={600} textAnchor="middle">pure</text>
          <text x={G.cx + G.r} y={G.cy + 74} fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={600} textAnchor="middle">half and half</text>
        </g> : null}
        {needle > 0 ? <g opacity={needle}><Needle cx={G.cx} cy={G.cy} r={G.r} v={clamp01(v)} /></g> : null}
        {needle > 0 ? <text x={G.cx} y={G.cy - 90} fill={C.teal} fontFamily={MONO} fontSize={44} fontWeight={700} textAnchor="middle" opacity={needle}>{reading}</text> : null}
        {/* the curve's shape */}
        {drawn > 0 ? <g>
          <line x1={CH.x} y1={CH.y + CH.h} x2={CH.x + CH.w} y2={CH.y + CH.h} stroke={rgba(C.dim, 0.5)} strokeWidth={2} />
          <polyline points={curve} fill="none" stroke={rgba(C.teal, 0.6)} strokeWidth={3} />
          {visits.map(([k, p], i) => (S.on(k) ? <circle key={i} cx={cx(p)} cy={cy(H2(p))} r={7} fill={C.teal} /> : null))}
          <text x={CH.x} y={CH.y + CH.h + 30} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={600}>all one label</text>
          <text x={CH.x + CH.w / 2} y={CH.y + CH.h + 30} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={600} textAnchor="middle">half and half</text>
        </g> : null}
      </svg>
      {drawn > 0 ? <Illus x={CH.x + CH.w - 250} y={CH.y + CH.h + 44} t="shape: illustration" /> : null}
      {/* beads */}
      {needle > 0 && split < 1 ? <Beads x={G.cx - (beads.length * 52) / 2} y={G.cy + 110} beads={beads} r={20} gap={12} o={needle * (1 - split)} /> : null}
      {split > 0 ? <>
        <Beads x={G.cx - 290} y={G.cy + 106} beads="bbbbrr" r={23} gap={10} o={split} />
        <Beads x={G.cx + 110} y={G.cy + 116} beads="rr" r={14} gap={8} o={split} />
        <div style={{position: 'absolute', left: G.cx - 290, top: G.cy + 162, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: split}}>bigger group: counts more</div>
        <div style={{position: 'absolute', left: G.cx + 110, top: G.cy + 162, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: split}}>smaller group</div>
      </> : null}
    </>
  );
};
