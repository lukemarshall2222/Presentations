// The D3 course rescale (S0402, S0403, S0802): the course is a list of points, drawn through two fixed linear scales onto a
// map grid. Mapping a function over the points moves every control; the scales never change, so a scaled course is drawn
// bigger and a collapsed one folds onto the diagonal. The legs, circles and numbers are the shared Course drawing.
import React from 'react';
// @ts-ignore d3 has no types in this project
import * as d3 from 'd3';
import {C, FONT, MONO, rgba} from './kit';
import {Course, MAP} from './course';
import {COURSE_OUT, COURSE_BAD_OUT} from './code';

export type P2 = [number, number];
/** The points Lean printed, read from the outputs (expected/p4_course.txt). */
const readPts = (t: string): P2[] => Array.from(t.matchAll(/x := ([\d.]+), y := ([\d.]+)/g)).map(m => [parseFloat(m[1]), parseFloat(m[2])]);
export const SCALED: P2[] = readPts(COURSE_OUT);
export const COLLAPSED: P2[] = readPts(COURSE_BAD_OUT);
export const ORIGINAL: P2[] = [[0, 0], [3, 1], [5, 4], [2, 6], [0, 3]];

export const MAPBOX = {x: 1236, y: 252, w: 600, h: 744};
const U = 64, X0 = MAPBOX.x + 56, Y0 = MAPBOX.y + MAPBOX.h - 50;
export const sx = d3.scaleLinear().domain([0, 8]).range([X0, X0 + 8 * U]);
export const sy = d3.scaleLinear().domain([0, 9.5]).range([Y0, Y0 - 9.5 * U]);
const line = d3.line().x((p: P2) => sx(p[0])).y((p: P2) => sy(p[1]));
export const mixPts = (a: P2[], b: P2[], t: number): P2[] => a.map((p, i) => [p[0] + (b[i][0] - p[0]) * t, p[1] + (b[i][1] - p[1]) * t]);
const fmt = (v: number) => (Math.abs(v - Math.round(v)) < 0.01 ? String(Math.round(v)) : v.toFixed(1));

export type CourseMapProps = {
  pts: P2[]; ghost?: P2[]; ghostO?: number; draw?: number; o?: number; diag?: number;
  lift?: {i: number; p: number}[];      // controls lifted off the map as whole points (0..1 each)
  coords?: number;                       // show each control's coordinates
  extra?: React.ReactNode; finish?: P2 | null; finishP?: number;
};
/** The map sheet with its grid and the course through the fixed scales. Put inside the kit's <Svg>. */
export const CourseMap: React.FC<CourseMapProps> = ({pts, ghost, ghostO = 0.35, draw = 1, o = 1, diag = 0, lift = [], coords = 0, extra, finish, finishP = 0}) => {
  const all = finish ? [...pts, finish] : pts;
  const ctrls = all.map(([x, y]) => ({x: sx(x), y: sy(y)}));
  const shown = finish ? (pts.length * 2 - 1 + finishP * 2) / (all.length * 2 - 1) : draw;
  return (
    <g opacity={o}>
      <Course x={MAPBOX.x} y={MAPBOX.y} w={MAPBOX.w} h={MAPBOX.h} ctrls={[]} terrain={false} />
      {/* the map grid: one line per unit of each fixed scale */}
      {d3.range(0, 9).map((v: number) => <g key={'x' + v}><line x1={sx(v)} y1={sy(0)} x2={sx(v)} y2={sy(9.5)} stroke={MAP.north} strokeWidth={v === 0 ? 2 : 1} opacity={v === 0 ? 0.55 : 0.28} /><text x={sx(v)} y={sy(0) + 30} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={MAP.ink} opacity={0.6}>{v}</text></g>)}
      {d3.range(0, 10).map((v: number) => <g key={'y' + v}><line x1={sx(0)} y1={sy(v)} x2={sx(8)} y2={sy(v)} stroke={MAP.north} strokeWidth={v === 0 ? 2 : 1} opacity={v === 0 ? 0.55 : 0.28} /><text x={sx(0) - 14} y={sy(v) + 7} textAnchor="end" fontFamily={MONO} fontSize={20} fill={MAP.ink} opacity={0.6}>{v}</text></g>)}
      {diag > 0 ? <path d={line([[0, 0], [8, 8]])} fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.6 * diag} /> : null}
      {ghost && ghostO > 0 ? <path d={line(ghost)} fill="none" stroke={MAP.mag} strokeWidth={3} strokeDasharray="6 7" opacity={ghostO} /> : null}
      <Course x={0} y={0} w={1920} h={1080} ctrls={ctrls} sheet={false} r={22} numS={24} draw={shown} finish={!!finish} />
      {/* whole points lifted off the map */}
      {lift.map(({i, p}) => {
        if (p <= 0) return null;
        const [x, y] = [sx(pts[i][0]), sy(pts[i][1])], up = 26 * Math.sin(Math.min(1, p) * Math.PI / 2);
        return (
          <g key={i} opacity={Math.min(1, p * 3)}>
            <ellipse cx={x + 6} cy={y + 8} rx={40} ry={14} fill="#000" opacity={0.18} />
            <g transform={`translate(${x},${y - up})`}>
              <circle r={36} fill="#ffffff" stroke={C.blue} strokeWidth={4} />
              <circle r={22} fill="none" stroke={MAP.mag} strokeWidth={4} />
              <circle r={3} fill={MAP.mag} />
            </g>
          </g>
        );
      })}
      {coords > 0 ? pts.map((p, i) => {
        // keep each label inside the sheet: flip left near the right edge, above near the bottom
        const w = (fmt(p[0]).length + fmt(p[1]).length + 4) * 12.6 + 12;
        const lx = p[0] > 5.5 ? sx(p[0]) - 18 - w : sx(p[0]) + 18;
        const ly = p[1] < 0.8 ? sy(p[1]) - 50 : sy(p[1]) + 14;
        return (
          <g key={'c' + i} opacity={coords}>
            <rect x={lx} y={ly} width={w} height={30} rx={7} fill={rgba('#ffffff', 0.92)} stroke={C.gold} strokeWidth={1.5} />
            <text x={lx + 6} y={ly + 22} fontFamily={MONO} fontSize={21} fontWeight={700} fill="#8a5a00" style={{whiteSpace: 'pre'}}>{`(${fmt(p[0])}, ${fmt(p[1])})`}</text>
          </g>
        );
      }) : null}
      {extra}
    </g>
  );
};
export {FONT};
