// The wide wall: one drawing, 4,200 x 2,000 units, with ten routes and the twelve clause bolts of the account's contract.
// S0.1, S0.2, S1.5, S6.2, S6.4, S6.7 to S6.9, S8.3, S9.2 and S11.2 all look at this wall through view().
import React from 'react';
import {rgba} from './kit';
import {M} from './palette';
import {Bag, Bell, Bolt, Curve, Dots, P2, Plate, Rope, SHORT, Tab, VCOL, curve, lerp} from './motifs';
import {IDS, V} from './values';
import {facets} from './rock';

export const WW = 4200, WH = 2000;
export const COL = (i: number) => 210 + 420 * i;
export const TOP = 330, FOOT = 1850;
/** Where each clause is bolted. The four withdraw clauses sit between routes 2 and 4. */
export const AT: Record<string, P2> = {
  W1: [940, 1640], W2: [1185, 1600], W3: [1050, 1370], W4: [850, 1110], D1: [1960, 1540], D2: [2290, 1180], S1: [2730, 1180],
  N1: [3050, 1600], N2: [3260, 1500], N3: [3150, 960], C1: [3890, 1500], C2: [4010, 1080],
};
export const BARE: P2 = [1170, 960];      // the stretch of route 3 that no clause covers
export const FIXED: P2 = BARE;            // and where the repair's bolt goes
const R = (i: number, ...mid: P2[]): Curve => curve([[COL(i), FOOT], ...mid, [COL(i), TOP]]);
/** The ten routes; the ones that turn on a clause run over its bolt (values.json, routes). */
export const ROUTES: Record<string, Curve> = {
  R1: R(0, [250, 1450], [170, 1000], [235, 650]), R2: R(1, [760, 1620], [1010, 1400], AT.W4, [690, 700]), R3: R(2, [1010, 1640], AT.W3, BARE, [1085, 640]),
  R4: R(3, [1380, 1600], [1090, 1395], [1330, 960], [1490, 640]), R5: R(4, [1850, 1450], [1950, 1000], [1860, 650]), R6: R(5, [2350, 1500], AT.D2, [2270, 700]),
  R7: R(6, [2690, 1500], AT.S1, [2770, 720]), R8: R(7, [3180, 1400], AT.N3, [3120, 620]), R9: R(8, [3620, 1450], [3520, 1000], [3600, 640]), R10: R(9, [3960, 1500], AT.C2, [3950, 660]),
};
const ROCK = facets(-2400, -600, WW + 4200, WH + 1300, 330, 'wall', M.rock, 0.12);
const CRACKS = ['M 320 300 l 60 140 l -30 120 l 90 170', 'M 1600 1250 l -50 130 l 60 90 l -30 160', 'M 2480 420 l 50 160 l -40 90 l 70 200', 'M 3380 1180 l 40 140 l -70 120', 'M 560 1180 l 50 130 l -60 150'];

export type View = {k: number; cx: number; cy: number; sx: number; sy: number};
export const view = (cx: number, cy: number, k: number, sx = 960, sy = 560): View => ({k, cx, cy, sx, sy});
/** the whole wall, with room above for a headline (or not) */
export const FULL = view(WW / 2, 1010, 0.452, 960, 566);
export const LOW = view(WW / 2, 900, 0.385, 960, 556);
export const between = (a: View, b: View, t: number): View => { const k = Math.exp(lerp(Math.log(a.k), Math.log(b.k), t)); const u = a.k === b.k ? t : (1 / k - 1 / a.k) / (1 / b.k - 1 / a.k); return {k, cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u), sx: lerp(a.sx, b.sx, t), sy: lerp(a.sy, b.sy, t)}; };
export const tf = (v: View) => `translate(${v.sx - v.cx * v.k},${v.sy - v.cy * v.k}) scale(${v.k})`;
export const scr = (v: View, p: P2): P2 => [v.sx + (p[0] - v.cx) * v.k, v.sy + (p[1] - v.cy) * v.k];

/** The rock alone. */
export const Face: React.FC<{dim?: number}> = ({dim = 0}) => <g>{ROCK}{CRACKS.map((d, i) => <path key={i} d={d} fill="none" stroke="#1c1f25" strokeWidth={7} strokeLinejoin="round" opacity={0.55} />)}{dim > 0 ? <rect x={-2400} y={-600} width={WW + 4200} height={WH + 1300} fill="#14161a" opacity={dim} /> : null}</g>;

export type WallProps = {
  bs?: number; bolt?: (id: string) => Partial<React.ComponentProps<typeof Bolt>>; only?: string[];
  chalk?: (i: number) => number; chalkO?: (i: number) => number; dot?: number;
  rope?: (i: number) => number; sag?: (i: number) => number; plate?: (i: number) => number; verdict?: (i: number) => number; vs?: Record<string, string>;
  plateRot?: (i: number) => number; plateY?: (i: number) => number; ps?: number; labels?: Record<string, string>; ls?: number; feet?: boolean;
  bag?: (i: number) => number | null; bell?: (i: number) => [number, number] | null; children?: React.ReactNode; under?: React.ReactNode;
};
/** Everything on the rock. Each prop takes a route's index (0 to 9) and returns how far it has got, 0 to 1. */
export const Wall: React.FC<WallProps> = ({bs = 2.1, bolt = () => ({}), only, chalk = () => 1, chalkO = () => 1, dot = 1.7, rope, sag = () => 0, plate, verdict = () => 0, vs = V.account_tool, plateRot = () => 0, plateY = () => 0, ps = 46, labels = {}, ls = 44, bag, bell, children, under}) => {
  const show = (id: string) => !only || only.includes(id);
  return <g>
    {under}
    {IDS.map((id, i) => show(id) && chalk(i) > 0 ? <Dots key={id} c={ROUTES[id]} p={chalk(i)} gap={26 * dot} r={6.4 * dot} seed={id} o={chalkO(i)} /> : null)}
    {Object.entries(AT).map(([id, [x, y]]) => <Bolt key={id} x={x} y={y} s={bs} {...bolt(id)} />)}
    {rope ? IDS.map((id, i) => { const p = rope(i); if (p <= 0 || !show(id)) return null; const x = COL(i) + 46, y1 = lerp(TOP - 60, FOOT - 20, p), g = sag(i); return <Rope key={id} w={15} d={`M ${COL(i)} ${TOP - 80} Q ${x} ${TOP - 60} ${x} ${TOP} C ${x + g * 130} ${lerp(TOP, y1, 0.3)} ${x - g * 110} ${lerp(TOP, y1, 0.62)} ${x} ${y1 + g * 60}`} />; }) : null}
    {Object.entries(labels).map(([id, t]) => <Tab key={id} x={AT[id][0] + 62 * bs / 1.6} y={AT[id][1]} a="start" t={t} s={ls} mono />)}
    {bag ? IDS.map((id, i) => { const u = bag(i); if (u === null || !show(id)) return null; const [x, y] = ROUTES[id].at(u); return <g key={id}><Rope d={`M ${COL(i)} ${TOP - 60} L ${x} ${y}`} w={13} /><Bag x={x} y={y} s={0.95} /></g>; }) : null}
    {bell ? IDS.map((id, i) => { const b = bell(i); return b && show(id) ? <Bell key={id} x={COL(i)} y={TOP - 40} s={1.25} ring={b[0]} waves={b[1]} /> : null; }) : null}
    {plate ? IDS.map((id, i) => { const p = plate(i); if (p <= 0 || !show(id)) return null; const v = vs[id]; return <Plate key={id} x={COL(i)} y={TOP - 190 + plateY(i)} w={382} h={176} t={SHORT[v]} c={VCOL(v)} p={verdict(i)} num={id.slice(1)} s={verdict(i) >= 0.5 ? ps : 74} rot={plateRot(i)} o={p} />; }) : null}
    {children}
  </g>;
};
export const shadeUnder = (o: number) => rgba('#14161a', o);
