// Coercions, part two: option without some (rings); only on a mismatch (pause); only some lists (the bevelled key).
import React from 'react';
import {rings} from '@remotion/effects/rings';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, FONT, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom} from '../lean';
import {Illus, Lab, Tick, Question, Fx, useGapDim} from '../motifs';
import {InstanceTable} from '../instances';
import {lerp, cl01, smooth, mix, mono, settle, dk, lt, Adapter, ValCard, Slot, infoGeom, LILAC, LILAC2, LILAC3} from '../world';
import {LAST_Q, PERHAPS, PERHAPS_OUT, PERHAPS_NAT, OFNAT_ERR, FIX1, FIX2, FIX_OUT, COE_NEL, COEDEP_NEL, SOMEBIRDS, NOBIRDS, NOBIRDS_ERR} from '../code';

const bumpX = (S: ReturnType<typeof useS>, at: string, x0: number, hit: number, d = 0) => {
  if (!S.on(at, d)) return x0;
  const t = (S.f - S.at(at, d)) / 30;
  if (t < 0.5) return lerp(x0, hit, smooth(t / 0.5));
  return lerp(hit, x0 + (hit - x0) * 0.55, settle((t - 0.5) / 0.9));
};

// ------------------------------------------------------------------ S0504 Option, without some
// the rings: one per some. rings() repeats with period SP * (number of colours); with ten colours the period is longer than
// the box, so each colour is one ring. Colours 4, 5, 6 (radii R0, R0 + SP, R0 + 2 SP) fade in as Lean adds each some; the rest
// are transparent, so exactly as many rings show as somes have been added.
const RC = {x: 1400, y: 610}, R0 = 222, SP = 56, TH = 20, BOX = 760;
export const S0504: React.FC = () => {
  const S = useS();
  const g = leanGeom(90, 420, 28);
  const L = LAST_Q.split('\n');
  const xcol = L[2].lastIndexOf('x');
  const ad = S.on('x', 6) ? S.lin('x', 16, 6) : 0;
  const k = S.on('three') ? 3 * smooth(S.lin('three', 48)) : 0;   // somes added so far (continuous)
  const ringCols = Array.from({length: 10}, (_, j) => (j >= 4 && j <= 6 ? rgba(j === 5 ? LILAC3 : LILAC, smooth(cl01(k - (j - 4)))) : 'rgba(0,0,0,0)'));
  const strO = S.on('str') ? S.ease('str', 14) : 0;
  const ig = infoGeom(90, 780, 26);
  const somes = [...PERHAPS_OUT.matchAll(/some/g)].map(m => m.index!);
  const rep = S.on('reply') ? S.ease('reply', 14) : 0;
  return (<>
    <H color={C.violet}>Option, without some</H>
    <InstanceTable x={90} y={222} s={26} at="opt" rows={[{id: 'opt', cls: 'Coe', args: ['α', '(Option α)'], impl: 'some', lit: [{at: S.at('opt', 14), until: 'leave'}]}]} />
    {S.on('like') ? <Lab x={90} y={350} w={820} s={26} c={C.dim} wt={600} o={S.ease('like', 12)}>much like a nullable type: you can leave out the some</Lab> : null}
    <LeanCard x={90} y={420} w={820} s={28} at="leave" lines={L} hl={[{at: 'x', a: 3, b: 3, c: LILAC, until: 'str'}]} />
    {S.on('puts') ? <Lab x={g.col(L[2].length + 2)} y={g.line(3) + 4} s={26} c={LILAC3} o={S.ease('puts', 12) * (1 - (S.on('str') ? S.ease('str', 12) * 0.5 : 0))}>Lean adds the some</Lab> : null}
    <LeanCard x={90} y={660} w={890} s={22} at="str" lines={PERHAPS.split('\n')} />
    <Info x={90} y={780} w={820} s={26} at="reply" lines={[PERHAPS_OUT]} />
    <Svg>
      <Adapter x={g.col(xcol + 0.5)} y={g.line(3) + 14} p={ad} s={0.6} w={44} />
      {rep > 0 ? somes.map((a, i) => <rect key={i} x={ig.col(a)} y={ig.under(1)} width={4 * ig.cw * rep} height={4} rx={2} fill={LILAC} />) : null}
    </Svg>
    {/* the string, alone, in its rings */}
    {S.on('three') ? <Fx x={RC.x - BOX / 2} y={RC.y - BOX / 2} w={BOX} h={BOX}
      effects={[rings({colors: ringCols, center: [0.5, 0.5], thickness: TH, gap: SP - TH, offset: 4 * SP - (R0 - TH / 2)})]}>
      <svg width={BOX} height={BOX} />
    </Fx> : null}
    <Svg>
      {strO > 0 ? <g opacity={strO} transform={`translate(${RC.x},${RC.y})`}>
        <rect x={-210} y={-34} width={420} height={68} rx={14} fill={mix(C.panel2, C.gold, 0.14)} stroke={C.gold} strokeWidth={2.5} />
        <text x={0} y={10} textAnchor="middle" fontFamily={mono} fontSize={27} fontWeight={700} fill={C.gold}>"Please don't tell me"</text>
        <text x={0} y={66} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.teal}>String</text>
      </g> : null}
      {[0, 1, 2].map(i => {
        const p = cl01(k - i);
        if (p <= 0) return null;
        const r = R0 + i * SP, a = (-62 + i * 22) * Math.PI / 180;
        const x = RC.x + Math.cos(a) * r, y = RC.y + Math.sin(a) * r;
        return (
          <g key={i} opacity={smooth(p)}>
            <rect x={x + 10} y={y - 16} width={96} height={32} rx={8} fill={mix(C.bg, LILAC, 0.25)} stroke={LILAC} strokeWidth={1.8} />
            <text x={x + 58} y={y + 7} textAnchor="middle" fontFamily={mono} fontSize={21} fontWeight={700} fill={LILAC3}>Option</text>
          </g>
        );
      })}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0505 Only on a mismatch (pause beat)
export const S0505: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const g = leanGeom(90, 230, 22);
  const P = PERHAPS_NAT.split('\n');
  const n392 = P[1].indexOf('392');
  const SX = 1600, SY = 820;
  const bad = S.on('nat', 14) ? interpolate(S.f, [S.at('nat', 14), S.at('nat', 18), S.at('nat', 44)], [0, 1, 0], CL) : 0;
  const cx0 = bumpX(S, 'nat', 1160, 1300);
  const ads = [0, 1, 2].map(i => (S.on('nat', 40 + i * 10) ? S.lin('nat', 14, 40 + i * 10) : 0));
  const go = S.on('nat', 80) ? smooth(S.lin('nat', 22, 80)) : 0;
  const cx = lerp(cx0, SX, go);
  const fit = S.on('nat', 100) ? S.ease('nat', 12, 100) : 0;
  const up = FIX2.split('\n')[1].indexOf('↑');
  return (<>
    <H color={C.violet}>Only on a mismatch</H>
    <div style={{opacity: dim}}>
      {S.on('fire') ? <Lab x={1000} y={236} w={820} s={28} c={C.dim} wt={600} o={S.ease('fire', 12) * (1 - (S.on('cls') ? S.ease('cls', 10) : 0))}>a coercion is tried only when the type found isn't the type expected</Lab> : null}
    </div>
    <LeanCard x={90} y={230} w={900} s={22} at="q" lines={P} />
    <Question at="q" x={90} y={460} w={1000}>Three hundred ninety-two as an option of an option of an option of a Nat: will Lean add the three somes?</Question>
    <Ring x={1200} y={500} r={60} />
    <Nope x={90} y={360} w={900} s={24} at="wont" msg={OFNAT_ERR.split('\n')} />
    {S.on('wont') ? <Illus x={760} y={430} t="output trimmed" o={S.ease('wont', 12)} /> : null}
    <InstanceTable x={1000} y={236} s={22} at="cls" rows={[
      {id: 'nat', cls: 'OfNat', args: ['Nat', 'n'], impl: 'library', faint: true},
      {id: 'opt', cls: 'Coe', args: ['α', '(Option α)'], impl: 'some', faint: true},
      {id: 'miss', cls: 'OfNat', args: ['(Option (Option (Option Nat)))', '392'], miss: true, note: 'none'},
    ]} lookups={[{at: 'read', to: 'miss'}]} />
    {S.on('missing') ? <Lab x={1000} y={460} w={820} s={28} c={C.text} wt={700} o={S.ease('missing', 12)}>a missing instance, not a type mismatch: so no adapter</Lab> : null}
    <LeanCard x={90} y={510} w={900} s={22} at="nat" lines={FIX1.split('\n')} />
    <LeanCard x={90} y={622} w={900} s={22} at="up" lines={FIX2.split('\n')} marks={[{at: 'up', line: 2, a: up, b: up + 1, c: LILAC}]} />
    <Info x={90} y={752} w={460} s={26} at="up" d={30} lines={[FIX_OUT]} />
    {S.on('asks') ? <Lab x={580} y={770} w={420} s={24} c={LILAC3} wt={700} o={S.ease('asks', 12)}>↑ asks for a coercion, and says so</Lab> : null}
    <Svg>
      {S.on('nat') ? <g opacity={S.ease('nat', 12)}>
        <Slot x={SX} y={SY} w={420} h={170} type="Option (Option (Option Nat))" fs={22} c={C.teal} bad={bad} lit={fit} full={go} />
        <text x={SX} y={SY - 100} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim}>the type expected</text>
        <ValCard x={cx} y={SY} t="392" type="Nat" s={44} w={190} />
        {ads.map((p, i) => <Adapter key={i} x={cx - 56 + i * 56} y={SY - 42} p={p} s={0.9} w={50} />)}
        {ads[2] >= 1 ? <text x={cx} y={SY - 96} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={LILAC3} opacity={1 - go}>some, some, some</text> : null}
      </g> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0506 Only some lists (bevelled key)
// The key: a plate with the pattern x :: xs cut through it, a head socket and a tail channel. A value fits if it fills it.
const KEY = {x: 1130, y: 660, w: 640, h: 210};
const HEAD = {x: 70, y: 50, w: 170, h: 110};
const TAIL = {x: 240, y: 80, w: 320, h: 50};
const holeD = (inset = 0) => {
  const hx = KEY.x + HEAD.x + inset, hy = KEY.y + HEAD.y + inset, hw = HEAD.w - inset * 2, hh = HEAD.h - inset * 2;
  const tx = KEY.x + TAIL.x - inset - 1, ty = KEY.y + TAIL.y + inset, tw = TAIL.w + 1, th = TAIL.h - inset * 2;
  return `M${hx},${hy} h${hw} V${ty} h${tw} v${th} h${-tw} V${hy + hh} h${-hw} Z`;
};
/** A list piece: with a head and a tail it has the key's shape; the empty list is a flat strip. dx/dy offset from the key. */
const Piece: React.FC<{dx: number; dy: number; empty?: boolean; o?: number; c?: string; sc?: number}> = ({dx, dy, empty, o = 1, c = C.gold, sc = 1}) => {
  const fill = mix(C.panel2, c, 0.25);
  if (empty) {
    const x = KEY.x + TAIL.x - 150, y = KEY.y + TAIL.y + 4;
    return (
      <g opacity={o} transform={`translate(${dx},${dy})`}>
        <rect x={x + 4} y={y + 8} width={TAIL.w + 150 - 8} height={TAIL.h - 8} rx={8} fill="#000" opacity={0.35} />
        <rect x={x} y={y} width={TAIL.w + 150 - 8} height={TAIL.h - 8} rx={8} fill={fill} stroke={c} strokeWidth={2.5} />
        <text x={x + (TAIL.w + 142) / 2} y={y + 29} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={c}>[]</text>
      </g>
    );
  }
  const cx = KEY.x + HEAD.x, cy = KEY.y + HEAD.y;
  return (
    <g opacity={o} transform={`translate(${dx + cx},${dy + cy}) scale(${sc}) translate(${-cx},${-cy})`}>
      <path d={holeD(5)} fill="#000" opacity={0.35} transform="translate(5,8)" />
      <path d={holeD(5)} fill={fill} stroke={c} strokeWidth={2.5} strokeLinejoin="round" />
      <text x={KEY.x + HEAD.x + HEAD.w / 2} y={KEY.y + HEAD.y + HEAD.h / 2 + 8} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={c}>"Sparrow"</text>
      <text x={KEY.x + TAIL.x + TAIL.w / 2} y={KEY.y + TAIL.y + TAIL.h / 2 + 7} textAnchor="middle" fontFamily={mono} fontSize={20} fontWeight={700} fill={c}>["Duck", "Swan"]</text>
    </g>
  );
};
export const S0506: React.FC = () => {
  const S = useS();
  const reg = (S.on('sense') ? S.ease('sense', 16) : 0) * (1 - (S.on('value') ? S.ease('value', 16) : 0));
  const yes = (S.on('yes') ? S.ease('yes', 16) : 0) * reg;
  const no = (S.on('no') ? S.ease('no', 16) : 0) * reg;
  const keyO = S.on('shape') ? S.ease('shape', 16) : 0;
  const bev = S.on('shape') ? S.ease('shape', 24, 6) : 0;
  // the bird list drops into the key, then parks to the side
  const drop = S.on('birds') ? smooth(S.lin('birds', 18)) : 0;
  const ok = S.on('birds', 18) ? S.ease('birds', 10, 18) : 0;
  const park = S.on('birds', 48) ? smooth(S.lin('birds', 24, 48)) : 0;
  const bx = lerp(0, 40, park), by = lerp(-190, 0, drop) + lerp(0, -330, park), bs = lerp(1, 0.8, park);
  // the empty list drops in and leaves the head socket empty
  const ed = S.on('nob') ? smooth(S.lin('nob', 14)) : 0;
  const eBad = S.on('nob', 14) ? S.ease('nob', 8, 14) : 0;
  const eUp = S.on('nob', 26) ? smooth(S.lin('nob', 14, 26)) : 0;
  const ey = lerp(-200, 0, ed) - eUp * 140;
  const g1 = leanGeom(90, 366, 24);
  const dep = COEDEP_NEL.split('\n')[0];
  return (<>
    <H color={C.violet}>Only some lists</H>
    {/* Nat inside Int */}
    <Svg>
      <g opacity={reg}>
        <ellipse cx={1420} cy={390} rx={400} ry={150} fill={rgba(C.teal, 0.07)} stroke={C.teal} strokeWidth={2.5} />
        <ellipse cx={1580} cy={400} rx={200} ry={100} fill={rgba(C.gold, 0.08)} stroke={C.gold} strokeWidth={2.5} />
        <text x={1060} y={300} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.teal}>Int</text>
        <text x={1540} y={340} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.gold}>Nat</text>
        <text x={1110} y={412} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.text}>-2  -1</text>
        <text x={1460} y={420} fontFamily={mono} fontSize={30} fontWeight={700} fill={C.text}>0  1  2  …</text>
      </g>
      {yes > 0 ? <g opacity={yes}>
        <path d={`M1700,370 Q1720,250 1600,262`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray={`${300 * yes} 300`} />
        <path d="M1600,262 l14,-10 M1600,262 l14,10" stroke={C.green} strokeWidth={4} strokeLinecap="round" opacity={yes >= 1 ? 1 : 0} />
        <text x={1460} y={238} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.green}>Nat → Int: yes</text>
      </g> : null}
      {no > 0 ? <g opacity={no}>
        <path d={`M1130,440 Q1260,520 1400,450`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray={`${330 * no} 330`} />
        <path d="M1400,450 l-16,-2 M1400,450 l-8,13" stroke={C.red} strokeWidth={4} strokeLinecap="round" opacity={no >= 1 ? 1 : 0} />
        <text x={1180} y={578} fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.red}>Int → Nat: no, -2 has nowhere to go</text>
      </g> : null}
    </Svg>
    <LeanCard x={90} y={222} w={860} s={24} at="lib" lines={COE_NEL.split('\n')} />
    {S.on('lib', 10) ? <Lab x={90} y={360} s={24} c={C.dim} wt={600} o={S.ease('lib', 12, 10) * (1 - (S.on('value') ? S.ease('value', 10) : 0))}>every non-empty list is a list: the whole list library opens up</Lab> : null}
    {S.on('but') ? <Lab x={90} y={400} s={24} c={C.red} wt={600} o={S.ease('but', 12) * (1 - (S.on('value') ? S.ease('value', 10) : 0))}>no Coe the other way: the empty list has no head</Lab> : null}
    <LeanCard x={90} y={366} w={900} s={24} at="value" lines={COEDEP_NEL.split('\n')} marks={[{at: 'value', line: 1, a: dep.indexOf('(x :: xs)'), b: dep.indexOf('(x :: xs)') + 9, c: LILAC}]} />
    {S.on('ofnat') ? <Lab x={90} y={g1.line(3) + 14} s={24} c={LILAC3} wt={600} o={S.ease('ofnat', 12)}>the value itself is a parameter, as with OfNat's number</Lab> : null}
    <LeanCard x={90} y={530} w={960} s={21} at="birds" lines={[SOMEBIRDS]} />
    <Tick x={1010} y={560} at="birds" d={20} s={30} />
    <LeanCard x={90} y={608} w={960} s={21} at="nob" lines={[NOBIRDS]} />
    <Nope x={90} y={690} w={640} s={22} at="nob" d={24} msg={NOBIRDS_ERR.split('\n')} />
    {S.on('nob', 24) ? <Illus x={750} y={700} t="output trimmed" o={S.ease('nob', 12, 24)} /> : null}
    {/* the key */}
    {keyO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: keyO}}>
      <Fx x={KEY.x - 20} y={KEY.y - 20} w={KEY.w + 40} h={KEY.h + 40} effects={[bevelAlpha({edgeThickness: 14 * bev, lightAngle: -50, lightColor: '#ffffff', lightIntensity: 0.65 * bev})]}>
        <svg width={KEY.w + 40} height={KEY.h + 40}>
          <g transform={`translate(${-KEY.x + 20},${-KEY.y + 20})`}>
            <path fillRule="evenodd" fill={mix(LILAC2, '#5b6270', 0.45)}
              d={`M${KEY.x + 24},${KEY.y} h${KEY.w - 48} a24,24 0 0,1 24,24 v${KEY.h - 48} a24,24 0 0,1 -24,24 h${-(KEY.w - 48)} a24,24 0 0,1 -24,-24 v${-(KEY.h - 48)} a24,24 0 0,1 24,-24 Z ${holeD(0)}`} />
          </g>
        </svg>
      </Fx>
    </div> : null}
    <Svg>
      {keyO > 0 ? <g opacity={keyO}>
        <text x={KEY.x + KEY.w / 2} y={KEY.y + KEY.h + 44} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={LILAC3}>x :: xs</text>
        <text x={KEY.x + HEAD.x + HEAD.w / 2} y={KEY.y + HEAD.y - 14} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.text}>head</text>
        <text x={KEY.x + TAIL.x + TAIL.w / 2} y={KEY.y + TAIL.y - 14} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.text}>tail</text>
        {eBad > 0 && eUp < 1 ? <rect x={KEY.x + HEAD.x + 4} y={KEY.y + HEAD.y + 4} width={HEAD.w - 8} height={HEAD.h - 8} rx={6} fill={rgba(C.red, 0.2)} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={eBad * (1 - eUp)} /> : null}
        {eBad > 0 ? <text x={KEY.x + HEAD.x + HEAD.w / 2} y={KEY.y + KEY.h + 44} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.red} opacity={eBad}>no head</text> : null}
      </g> : null}
      {S.on('birds') ? <g>
        <Piece dx={bx} dy={by} sc={bs} c={ok > 0 && park < 1 ? mix(C.gold, C.green, ok * (1 - park)) : C.gold} />
        {park > 0 ? <text x={KEY.x + HEAD.x + 40} y={KEY.y + HEAD.y - 330 + 130} fontFamily={mono} fontSize={24} fontWeight={700} fill={C.green} opacity={park}>accepted: NonEmptyList String</text> : null}
      </g> : null}
      {S.on('nob') ? <Piece dx={0} dy={ey} empty c={eBad > 0 ? mix(C.gold, C.red, eBad) : C.gold} /> : null}
    </Svg>
  </>);
};
