// Coercions, part one: changing type quietly; Pos where a Nat is wanted; chains of coercions (the rope).
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom} from '../lean';
import {Illus, Lab, Tick} from '../motifs';
import {InstanceTable} from '../instances';
import {useBaked} from '../gallery';
import {bakeRopes, HookG, LinkG, TagG, Hang, Hook} from '../rope';
import {lerp, cl01, smooth, mix, mono, settle, Adapter, ValCard, Slot, infoGeom, LILAC, LILAC3} from '../world';
import {JAVA_SKETCH, KOTLIN_SKETCH, FILEDUMPER, READFILE_T, RUN_OUT, EVAL_DROP, DROP_ERR, COE_CLASS, COE_POS, DROP_OUT, CHECK_DROP, DROP_CHECK_OUT,
  ONEINT, CIRCULAR, B_OUT} from '../code';

/** A card that tries a slot: it slides from x0 to the slot, bumps and backs off if it doesn't fit (bad), or goes in. */
const bumpX = (S: ReturnType<typeof useS>, at: string, x0: number, hit: number, d = 0) => {
  if (!S.on(at, d)) return x0;
  const t = (S.f - S.at(at, d)) / 30;
  if (t < 0.5) return lerp(x0, hit, smooth(t / 0.5));
  return lerp(hit, x0 + (hit - x0) * 0.55, settle((t - 0.5) / 0.9));
};

// ------------------------------------------------------------------ S0501 Changing type, quietly
export const S0501: React.FC = () => {
  const S = useS();
  const p1 = 1 - S.ease('used', 10);
  // other languages (sketches): a byte widened into an int; a non-null value into a nullable slot
  const jb = S.on('byte', 8) ? smooth(S.lin('byte', 28, 8)) : 0;
  const jw = S.on('byte', 40) ? smooth(S.lin('byte', 14, 40)) : 0;
  const kb = S.on('kotlin', 8) ? smooth(S.lin('kotlin', 28, 8)) : 0;
  // Lean's demo: a card that doesn't fit, then an adapter, then it fits
  const SX = 1650, SY = 480;
  const bad = S.on('when', 14) ? interpolate(S.f, [S.at('when', 14), S.at('when', 18), S.at('when', 40)], [0, 1, 0], CL) : 0;
  const ad = S.on('tries') ? S.lin('tries', 16) : 0;
  const go = S.on('tries', 22) ? smooth(S.lin('tries', 22, 22)) : 0;
  const cx0 = bumpX(S, 'when', 1130, 1446);
  const cx = lerp(cx0, SX, go);
  const fit = S.on('tries', 44) ? S.ease('tries', 12, 44) : 0;
  // phase two: the program; f is a String, and readFile wants a FilePath
  const g = leanGeom(90, 220, 26);
  const L = FILEDUMPER.split('\n');
  const fcol = L[7].lastIndexOf('f)');
  const ad2 = S.on('coerce', 6) ? S.lin('coerce', 16, 6) : 0;
  const go2 = S.on('coerce', 28) ? smooth(S.lin('coerce', 22, 28)) : 0;
  const fit2 = S.on('coerce', 50) ? S.ease('coerce', 12, 50) : 0;
  const fx = lerp(1290, 1640, go2);
  const RO = RUN_OUT.split('\n');
  return (<>
    <H color={C.violet}>Changing type, quietly</H>
    {/* other languages */}
    <div style={{opacity: p1}}>
      <LeanCard x={90} y={230} w={560} s={28} plain at="byte" lines={JAVA_SKETCH.split('\n').map(t => ({t, c: C.dim}))} border="#4a505c" />
      <LeanCard x={90} y={430} w={560} s={28} plain at="kotlin" lines={KOTLIN_SKETCH.split('\n').map(t => ({t, c: C.dim}))} border="#4a505c" />
      <Illus x={90} y={570} t="sketch" o={S.ease('byte', 12)} />
      {S.on('lean') ? <Lab x={1000} y={214} s={36} c={C.text} wt={800} o={S.ease('lean', 12)}>Lean: coercions</Lab> : null}
      {S.on('tries', 30) ? <Lab x={1000} y={720} s={28} c={C.dim} wt={600} o={S.ease('tries', 12, 30)}>tried before any error is reported</Lab> : null}
      {S.on('add') ? <Lab x={1000} y={770} s={28} c={LILAC3} wt={700} o={S.ease('add', 12)}>and you can add your own, with instances</Lab> : null}
    </div>
    <Svg>
      <g opacity={p1}>
        {S.on('byte') ? <g opacity={S.ease('byte', 12)}>
          <Slot x={840} y={282} w={170} h={84} type="int" c={C.slate} lit={jw} full={jb} fs={28} />
          <g transform={`translate(${lerp(700, 840, jb)},282)`}>
            <rect x={-(38 + 35 * jw)} y={-30} width={76 + 70 * jw} height={60} rx={10} fill={mix(C.panel2, C.slate, 0.25)} stroke={C.slate} strokeWidth={2.5} />
            <text x={0} y={11} textAnchor="middle" fontFamily={mono} fontSize={30} fontWeight={700} fill={C.text}>7</text>
          </g>
          <text x={840} y={364} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim} opacity={jw}>a byte, widened to an int</text>
        </g> : null}
        {S.on('kotlin') ? <g opacity={S.ease('kotlin', 12)}>
          <Slot x={840} y={482} w={190} h={84} type="String?" c={C.slate} lit={S.on('kotlin', 36) ? S.ease('kotlin', 10, 36) : 0} full={kb} fs={28} />
          <g transform={`translate(${lerp(700, 840, kb)},482)`}>
            <rect x={-72} y={-30} width={144} height={60} rx={10} fill={mix(C.panel2, C.slate, 0.25)} stroke={C.slate} strokeWidth={2.5} />
            <text x={0} y={10} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={C.text}>"Ada"</text>
          </g>
          <text x={840} y={564} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim} opacity={S.on('kotlin', 36) ? S.ease('kotlin', 10, 36) : 0}>non-null where nullable is expected</text>
        </g> : null}
        {/* Lean: a mismatch, an adapter, a fit */}
        {S.on('when') ? <g opacity={S.ease('when', 12)}>
           <Slot x={SX} y={SY} w={250} h={170} type="β" c={C.teal} bad={bad} lit={fit} full={go} fs={40} />
          <text x={SX} y={SY - 92} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim} dy={-20}>the type expected here</text>
          <ValCard x={cx} y={SY} t="x" type={ad >= 1 ? 'β' : 'α'} s={46} w={150} />
          <Adapter x={cx} y={SY - 44} p={ad} s={1.4} w={80} />
        </g> : null}
      </g>
      {/* phase two: f, a String, adapted into readFile's FilePath slot */}
      {S.on('coerce') ? <g opacity={S.ease('coerce', 12)}>
        <Slot x={1640} y={540} w={280} h={170} type="FilePath" c={C.teal} lit={fit2} full={go2} fs={34} />
        <text x={1640} y={426} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim}>what readFile wants</text>
        <ValCard x={fx} y={540} t="f" type={ad2 >= 1 ? 'FilePath' : 'String'} s={46} w={150} />
        <Adapter x={fx} y={540 - 44} p={ad2} s={1.4} w={80} />
      </g> : null}
    </Svg>
    {/* phase two: the program and its run */}
    <LeanCard x={90} y={220} w={1000} s={26} at="used" d={12} lines={L.map((t, i) => ({t, at: S.at('used', 14 + i * 5), dim: i === 6 ? 'coerce' : undefined}))}
      marks={[{at: 'coerce', line: 8, a: fcol, b: fcol + 1, c: C.teal}]} />
    {S.on('coerce') ? <Lab x={g.col(L[7].length + 2)} y={g.line(8) + 4} s={24} c={LILAC3} mono o={S.ease('coerce', 12)}>String → FilePath</Lab> : null}
    <LeanCard x={1140} y={220} w={700} s={24} at="path" lines={[READFILE_T]} marks={[{at: 'path', line: 1, a: READFILE_T.indexOf('System'), b: READFILE_T.indexOf(' →'), c: C.teal}]} />
    <Info x={90} y={600} w={760} s={26} title="run" at="run" lines={RO.map((t, i) => ({t, at: S.at('run', 4 + i * 8), c: i === 0 ? C.dim : C.text}))} />
  </>);
};

// ------------------------------------------------------------------ S0502 Pos where a Nat is wanted
export const S0502: React.FC = () => {
  const S = useS();
  const SX = 900, SY = 410;
  const ready = S.on('again');
  const bad = S.on('two', 14) && !ready ? interpolate(S.f, [S.at('two', 14), S.at('two', 18), S.at('msg', 30)], [0, 1, 0.6], CL) : 0;
  const x1 = bumpX(S, 'two', 620, 740);
  const back = ready ? S.ease('again', 12) : 0;
  const ad = S.on('again', 14) ? S.lin('again', 16, 14) : 0;
  const go = S.on('again', 34) ? smooth(S.lin('again', 18, 34)) : 0;
  const cx = ready ? lerp(lerp(x1, 620, back), SX, go) : x1;
  const fit = S.on('again', 52) ? S.ease('again', 12, 52) : 0;
  const dropP = S.on('again', 56) ? smooth(S.lin('again', 20, 56)) : 0;
  const ig = infoGeom(90, 780, 26);
  const cg = DROP_CHECK_OUT.indexOf('Pos.toNat');
  const un = S.on('call') ? S.ease('call', 14) : 0;
  return (<>
    <H color={C.violet}>Pos where a Nat is wanted</H>
    <LeanCard x={90} y={220} w={820} s={28} at="drop" lines={[EVAL_DROP]} />
    <Svg>
      {S.on('drop') ? <g opacity={S.ease('drop', 12)}>
        {[1, 2, 3, 4].map((v, i) => {
          const gone = i < 2 ? dropP : 0;
          const x = 100 + i * 112 - (i >= 2 ? dropP * 224 : 0);
          return (
            <g key={i} transform={`translate(${x},${SY + gone * 60})`} opacity={1 - gone}>
              <rect x={0} y={-40} width={96} height={80} rx={14} fill={mix(C.panel2, C.gold, 0.12)} stroke={C.gold} strokeWidth={2.5} />
              <text x={48} y={14} textAnchor="middle" fontFamily={mono} fontSize={40} fontWeight={700} fill={C.gold}>{v}</text>
            </g>
          );
        })}
        <Slot x={SX} y={SY} w={170} h={150} type="Nat" c={C.teal} bad={bad} lit={fit} full={go} fs={32} />
        <text x={SX} y={SY - 76} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim} dy={-20} opacity={1 - ad}>how many to drop</text>
      </g> : null}
      {S.on('two') ? <g opacity={S.ease('two', 10)}>
        <ValCard x={cx} y={SY} t="2" type={ad >= 1 ? 'Nat' : 'Pos'} s={40} w={100} />
        <Adapter x={cx} y={SY - 38} p={ad} s={1.2} w={70} label="Pos.toNat" />
      </g> : null}
      {/* hash-check: the adapter, written out */}
      {un > 0 ? <g opacity={un}>
        <rect x={ig.col(cg)} y={ig.under(1)} width={(9 * ig.cw) * un} height={4} rx={2} fill={LILAC} />
        <text x={ig.col(cg)} y={ig.under(1) + 66} fontFamily={FONT} fontSize={24} fontWeight={700} fill={LILAC3}>the adapter, written out</text>
      </g> : null}
    </Svg>
    <Nope x={90} y={530} w={640} s={24} at="msg" out="again" msg={DROP_ERR.split('\n')} />
    {S.on('msg') && !S.on('again', 10) ? <Illus x={750} y={540} t="output trimmed" o={S.ease('msg', 12) * (1 - S.ease('again', 10))} /> : null}
    {S.on('method') ? <Lab x={90} y={830} w={820} s={26} c={C.dim} wt={600} o={S.ease('method', 12) * (1 - S.ease('again', 10))}>drop is a plain function, not a method of a class: there is no instance to give it</Lab> : null}
    <Info x={90} y={530} w={300} s={28} at="again" d={66} lines={[DROP_OUT]} />
    <LeanCard x={1000} y={220} w={840} s={26} at="coe" lines={COE_CLASS.split('\n')} />
    <LeanCard x={1000} y={346} w={840} s={26} at="inst" lines={COE_POS.split('\n')} />
    <InstanceTable x={1000} y={490} s={24} at="coe" rows={[
      {id: 'sf', cls: 'Coe', args: ['String', 'System.FilePath'], impl: 'library', faint: true},
      {id: 'pn', cls: 'Coe', args: ['Pos', 'Nat'], impl: 'toNat', at: 'inst'},
    ]} lookups={[{at: S.at('again', 2), to: 'pn'}]} />
    <LeanCard x={90} y={684} w={820} s={26} at="check" lines={[CHECK_DROP]} />
    <Info x={90} y={780} w={820} s={26} at="check" d={18} lines={[DROP_CHECK_OUT]} />
  </>);
};

// ------------------------------------------------------------------ S0503 Chains of coercions (Rapier rope)
const BEAM = 360;
const HOOKS: Hook[] = [{id: 'pos', x: 1000, y: BEAM + 24}, {id: 'unit', x: 1290, y: BEAM + 24}];
const HX = {pos: 1000, unit: 1290, a: 1530, b: 1740};
export const S0503: React.FC = () => {
  const S = useS();
  const N = S.dur + 2;
  const hangs: Hang[] = [
    {rope: 'pos', id: 'pn', f: S.at('one', 4), kind: 'link', tilt: 0.55},
    {rope: 'pos', id: 'ni', f: S.at('links', 2), kind: 'link', tilt: -0.45},
    {rope: 'pos', id: 'int', f: S.at('links', 14), kind: 'tag', tilt: 0.3},
    {rope: 'unit', id: 'ua', f: S.at('path', 2), kind: 'link', tilt: 0.5},
    {rope: 'unit', id: 'ab', f: S.at('path', 16), kind: 'link', tilt: -0.4},
    {rope: 'unit', id: 'bt', f: S.at('path', 28), kind: 'tag', tilt: 0.3},
  ];
  const key = 'S0503:' + hangs.map(h => h.f).join(',') + ':' + N;
  const B = useBaked(key, () => bakeRopes(HOOKS, hangs, N));
  const at = (id: string) => (B ? B[id][Math.max(0, Math.min(N - 1, S.f))] : null);
  const o2 = S.on('circles') ? S.ease('circles', 14) : 0;
  const arc = (x1: number, x2: number, up: number, c: string, p: number, label: string, ly: number) => {
    const mx = (x1 + x2) / 2, y0 = BEAM - 70;
    const d = `M${x1},${y0} Q${mx},${y0 - up} ${x2},${y0}`;
    const my = y0 - up / 2, lw = label.length * 12.6 + 20;
    return (
      <g opacity={p}>
        <path d={d} fill="none" stroke={c} strokeWidth={4} strokeDasharray={`${1000 * p} 1000`} />
        <path d={`M${x2},${y0} l${x2 > x1 ? -14 : 14},-12 M${x2},${y0} l${x2 > x1 ? -3 : 3},-18`} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={p >= 1 ? 1 : 0} />
        <g opacity={cl01(p * 2 - 1)}>
          <rect x={mx - lw / 2} y={my - 16} width={lw} height={32} rx={8} fill={mix(C.bg, c, 0.16)} stroke={c} strokeWidth={1.8} />
          <text x={mx} y={my + 7} textAnchor="middle" fontFamily={mono} fontSize={21} fontWeight={700} fill={LILAC3}>{label}</text>
        </g>
      </g>
    );
  };
  const pathLit = S.on('path') ? S.ease('path', 12) : 0;
  return (<>
    <H color={C.violet}>Chains of coercions</H>
    <LeanCard x={90} y={220} w={720} s={24} at="chain" lines={[ONEINT]} />
    <Tick x={760} y={256} at="links" d={24} s={34} />
    <LeanCard x={90} y={320} w={720} s={21} at="two" lines={CIRCULAR.split('\n').map((t, i) => ({t, at: i < 12 ? undefined : i < 15 ? 'unit' : 'path'}))} />
    <Info x={90} y={890} w={300} s={26} at="gives" lines={[B_OUT]} />
    <Svg>
      {/* the beam */}
      {S.on('chain') ? <g opacity={S.ease('chain', 12)}>
        <rect x={900} y={BEAM - 10} width={940} height={20} rx={6} fill="#4a505c" stroke="#2c3038" strokeWidth={2} />
        <rect x={900} y={BEAM - 10} width={940} height={5} rx={3} fill="#fff" opacity={0.12} />
        <g transform={`translate(0,34)`}><HookG x={HX.pos} y={BEAM} label="Pos" /></g>
      </g> : null}
      {/* the loop: A and B, a link each way; Unit has a link to A */}
      {o2 > 0 ? <g opacity={o2}>
        <g transform={`translate(0,34)`}>
          <HookG x={HX.unit} y={BEAM} label="Unit" o={S.on('unit') ? S.ease('unit', 12) : 0} />
          <HookG x={HX.a} y={BEAM} label="A" />
          <HookG x={HX.b} y={BEAM} label="B" />
        </g>
        {arc(HX.a + 30, HX.b - 30, 90, LILAC, S.on('two') ? S.lin('two', 16) : 0, 'A → B', BEAM - 116)}
        {arc(HX.b - 30, HX.a + 30, -36, LILAC, S.on('two', 8) ? S.lin('two', 16, 8) : 0, 'B → A', BEAM - 4)}
        {arc(HX.unit + 30, HX.a - 30, 90, LILAC, S.on('unit') ? S.lin('unit', 16) : 0, 'Unit → A', BEAM - 108)}
      </g> : null}
      {/* the ropes */}
      {at('pn') ? <LinkG e={at('pn')!} label="Pos → Nat" /> : null}
      {at('ni') ? <LinkG e={at('ni')!} label="Nat → Int" /> : null}
      {at('int') ? <TagG e={at('int')!} label="Int" /> : null}
      {at('ua') ? <LinkG e={at('ua')!} label="Unit → A" lit={pathLit} /> : null}
      {at('ab') ? <LinkG e={at('ab')!} label="A → B" lit={pathLit} /> : null}
      {at('bt') ? <TagG e={at('bt')!} label="B" /> : null}
    </Svg>
    <InstanceTable x={1440} y={706} s={22} at="lib" rows={[
      {id: 'ni', cls: 'Coe', args: ['Nat', 'Int'], impl: 'library', faint: true},
      {id: 'pn', cls: 'Coe', args: ['Pos', 'Nat'], impl: 'toNat'},
      {id: 'ab', cls: 'Coe', args: ['A', 'B'], impl: 'B.b', at: 'two'},
      {id: 'ba', cls: 'Coe', args: ['B', 'A'], impl: 'A.a', at: S.at('two', 8)},
      {id: 'ua', cls: 'Coe', args: ['Unit', 'A'], impl: 'A.a', at: 'unit'},
    ]} lookups={[{at: S.at('one', 2), to: 'pn'}, {at: S.at('links', 0), to: 'ni'}, {at: S.at('path', 0), to: 'ua'}, {at: S.at('path', 14), to: 'ab'}]} />
    {S.on('gives') ? <Lab x={1540} y={470} w={300} s={24} c={C.dim} wt={600} o={S.ease('gives', 12)}>stops at B: no way round again</Lab> : null}
  </>);
};
