// When the type depends on the value (JSON serializers); use with care (the faded rope, halftoneLinearGradient).
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom} from '../lean';
import {Illus, Lab, Fx} from '../motifs';
import {LinkG, TagG, HookG} from '../rope';
import {lerp, cl01, smooth, mix, mono, settle, Adapter, ValCard, Slot, LILAC, LILAC3} from '../world';
import {JSON_T, SERIALIZER, STR, COEFUN_SER, BUILD, EVAL_BUILD, JSON_OUT, LAST_SPIDER, LAST_OUT, LAST_SPIDER_NOANN, NOANN_ERR, EVAL_FIELD, FIELD_ERR} from '../code';

const bumpX = (S: ReturnType<typeof useS>, at: string, x0: number, hit: number, d = 0) => {
  if (!S.on(at, d)) return x0;
  const t = (S.f - S.at(at, d)) / 30;
  if (t < 0.5) return lerp(x0, hit, smooth(t / 0.5));
  return lerp(hit, x0 + (hit - x0) * 0.55, settle((t - 0.5) / 0.9));
};

// ------------------------------------------------------------------ S0604 When the type depends on the value
const MX = 1330, MY = 680, MW = 400, MH = 80;
export const S0604: React.FC = () => {
  const S = useS();
  const ph2 = S.on('build') ? S.ease('build', 14) : 0;
  // two serializers go into the instance's function; two different function types come out
  const ins = [0, 1].map(i => (S.on('value', 10 + i * 34) ? cl01((S.f - S.at('value', 10 + i * 34)) / 30) : 0));
  const outs = [
    {name: 'Str', t: 'String → JSON', sk: false},
    {name: 'Num', t: 'Float → JSON', sk: true},
  ];
  const bl = BUILD.split('\n');
  const rec = bl[5].indexOf('R record');
  const fr = S.on('rec') ? S.ease('rec', 16) : 0;
  const recIn = S.on('rec', 20) ? smooth(S.lin('rec', 22, 20)) : 0;
  const recOut = S.on('rec', 44) ? smooth(S.lin('rec', 18, 44)) : 0;
  return (<>
    <H color={C.violet}>When the type depends on the value</H>
    <LeanCard x={1270} y={222} w={570} s={22} at="json" lines={JSON_T.split('\n')} />
    <div style={{opacity: 1 - ph2}}>
      <LeanCard x={90} y={230} w={880} s={22} at="ser" lines={SERIALIZER.split('\n')} />
      <LeanCard x={90} y={366} w={880} s={22} at="str" lines={STR.split('\n')} />
    </div>
    <LeanCard x={90} y={540} w={880} s={22} at="inst" lines={COEFUN_SER.split('\n')} marks={[{at: 'inst', line: 1, a: COEFUN_SER.indexOf('(fun'), b: COEFUN_SER.indexOf(') where') + 1, c: C.blue}]} />
    {S.on('build') ? <LeanCard x={90} y={230} w={880} s={22} at="build" lines={bl} marks={[{at: 'rec', line: 6, a: rec, b: rec + 8, c: C.blue}]} /> : null}
    <LeanCard x={90} y={650} w={1080} s={22} at="pass" lines={[EVAL_BUILD]} />
    <Info x={90} y={736} w={900} s={22} at="out" lines={JSON_OUT.split('\n').map((t, i) => ({t, at: S.at('out', i * 6)}))} />
    <Svg>
      {/* the instance's function: a serializer in, its own function type out */}
      {S.on('value') ? <g opacity={S.ease('value', 12) * (1 - ph2)}>
        <rect x={MX} y={MY} width={MW} height={MH} rx={16} fill={mix(C.panel, C.blue, 0.12)} stroke={C.blue} strokeWidth={2.5} />
        <text x={MX + MW / 2} y={MY + 50} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.blue}>fun s =&gt; s.Contents → JSON</text>
        {outs.map((o, i) => {
          const p = ins[i];
          if (p <= 0) return null;
          const cx = lerp(1180, MX + MW / 2, cl01(p * 1.8)), inO = cl01(2.2 - p * 2.6);
          const oy = MY + MH + 50 + i * 54, oo = cl01(p * 2.4 - 1.4);
          return (
            <g key={i}>
              <g opacity={inO} transform={`translate(${cx},${MY + MH / 2})`}>
                <rect x={-54} y={-28} width={108} height={56} rx={12} fill={mix(C.panel2, C.gold, 0.16)} stroke={C.gold} strokeWidth={2.5} />
                <text x={0} y={9} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={C.gold}>{o.name}</text>
              </g>
              <g opacity={oo}>
                <text x={MX + MW / 2} y={oy} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={700} fill={C.teal}>{o.t}</text>
                <text x={MX + MW / 2 - 140} y={oy} textAnchor="end" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.dim}>{o.name}:</text>
              </g>
            </g>
          );
        })}
      </g> : null}
      {/* R gets a function frame shaped by its own contents, and the record goes in */}
      {fr > 0 ? <g opacity={fr}>
        <rect x={1360 - 30 * fr} y={860 - 20 * fr} width={170 + 60 * fr} height={100 + 40 * fr} rx={22} fill="none" stroke={C.blue} strokeWidth={4} />
        <text x={1445} y={830 - 20 * fr} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.blue}>String → JSON</text>
        <rect x={1360} y={860} width={170} height={100} rx={16} fill={mix(C.panel2, C.gold, 0.16)} stroke={C.gold} strokeWidth={2.5} />
        <text x={1445} y={922} textAnchor="middle" fontFamily={mono} fontSize={34} fontWeight={800} fill={C.gold}>R</text>
        {recIn < 1 ? <g opacity={1 - recIn} transform={`translate(${lerp(1720, 1460, recIn)},${lerp(780, 910, recIn)})`}>
          <rect x={-150} y={-24} width={300} height={48} rx={10} fill={mix(C.panel2, C.gold, 0.12)} stroke={C.gold} strokeWidth={2} />
          <text x={0} y={8} textAnchor="middle" fontFamily={mono} fontSize={20} fontWeight={700} fill={C.gold}>"Programming is fun!"</text>
        </g> : null}
        {recOut > 0 ? <text x={lerp(1560, 1600, recOut)} y={922} fontFamily={mono} fontSize={22} fontWeight={700} fill={C.teal} opacity={recOut}>JSON</text> : null}
      </g> : null}
    </Svg>
    {S.on('value', 44) ? <Illus x={1180} y={MY - 44} t="Num: sketch" o={S.ease('value', 12, 44) * (1 - ph2)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0605 Use with care
// the rope from S0503, at rest, drawn small: hook, Pos → Nat, Nat → Int, the Int tag
const ROPE = {x: 1580, y: 400};
export const S0605: React.FC = () => {
  const S = useS();
  const SX = 1650, SY = 470;
  const demoO = (S.on('works') ? S.ease('works', 12) : 0) * (1 - (S.on('debug') ? S.ease('debug', 12) : 0));
  const off = S.on('off');
  const ad = S.on('works', 10) && !off ? S.lin('works', 16, 10) : 0;
  const go = S.on('works', 30) && !off ? smooth(S.lin('works', 20, 30)) : 0;
  const fit = S.on('works', 48) && !off ? S.ease('works', 12, 48) : 0;
  const bad = off ? interpolate(S.f, [S.at('off', 18), S.at('off', 22), S.at('off', 50)], [0, 1, 0.5], CL) : 0;
  const cx = off ? bumpX(S, 'off', 1260, 1390, 4) : lerp(1260, SX, go);
  const ropeO = S.on('debug') ? S.ease('debug', 16) : 0;
  const ht = S.on('debug', 10) ? S.ease('debug', 40, 10) : 0;
  const fl = S.on('dot', 20) ? S.ease('dot', 12, 20) : 0;
  const L1 = LAST_SPIDER.split('\n');
  return (<>
    <H color={C.violet}>Use with care</H>
    {S.on('care') ? <Lab x={90} y={226} s={28} c={C.text} wt={700} o={S.ease('care', 12)}>the code reads like its subject</Lab> : null}
    {S.on('calls') ? <div style={{position: 'absolute', left: 560, top: 222, display: 'flex', gap: 14, opacity: S.ease('calls', 12)}}>
      {['Pos.toNat', 'some', '↑'].map((t, i) => (
        <div key={i} style={{position: 'relative', fontFamily: mono, fontSize: 24, fontWeight: 700, color: LILAC3, border: `2px solid ${LILAC}`, borderRadius: 9, padding: '2px 12px', background: rgba(LILAC, 0.12)}}>
          {t}<div style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 3, background: C.red, transform: `scaleX(${S.ease('calls', 10, 10 + i * 5)})`, transformOrigin: 'left'}} />
        </div>
      ))}
    </div> : null}
    {S.on('limits') ? <Lab x={1000} y={226} s={28} c={C.red} wt={700} o={S.ease('limits', 12)}>but there are limits</Lab> : null}
    {S.on('noout') ? <Lab x={1000} y={270} w={840} s={24} c={C.dim} wt={600} o={S.ease('noout', 12)}>no out-params in the coercion classes: every type must already be known</Lab> : null}
    <LeanCard x={90} y={330} w={780} s={26} at="works" lines={L1} marks={[{at: S.at('works', 10), line: 2, a: L1[1].indexOf('idahoSpiders'), b: L1[1].length, c: LILAC}]} />
    <Info x={90} y={450} w={440} s={26} at="works" d={50} lines={[LAST_OUT]} />
    <LeanCard x={90} y={566} w={780} s={26} at="off" lines={LAST_SPIDER_NOANN.split('\n')} />
    <Nope x={90} y={684} w={620} s={22} at="off" d={30} msg={NOANN_ERR.split('\n')} />
    {S.on('off', 30) ? <Illus x={730} y={694} t="output trimmed" o={S.ease('off', 12, 30)} /> : null}
    {S.on('orig') ? <Lab x={1000} y={600} w={840} s={24} c={C.text} wt={600} o={S.ease('orig', 12) * (1 - (S.on('debug') ? S.ease('debug', 10) : 0))}>no coercion was tried, so the error is the original one</Lab> : null}
    <Svg>
      {demoO > 0 ? <g opacity={demoO}>
        <Slot x={SX} y={SY} w={330} h={150} type={off ? 'List ?m.3' : 'List String'} fs={26} c={C.teal} bad={bad} lit={fit} full={go} />
        <text x={SX} y={SY - 96} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={600} fill={C.dim}>{off ? 'expected: a list of what?' : 'expected: List String'}</text>
        <ValCard x={cx} y={SY} t="idahoSpiders" s={26} w={240} type={ad >= 1 && !off ? 'List String' : 'NonEmptyList String'} />
        {!off ? <Adapter x={cx} y={SY - 26} p={ad} /> : null}
      </g> : null}
    </Svg>
    {/* the rope from before, an error passed down its links: the further down, the harder to read */}
    {ropeO > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: ropeO * (1 - 0.6 * fl)}}>
      <Fx x={ROPE.x - 170} y={ROPE.y - 90} w={420} h={470} effects={[halftoneLinearGradient({colorMode: 'source', gridSize: 5, firstStopDotSize: 9, secondStopDotSize: lerp(9, 2.2, ht), firstStopPosition: [0.5, 0.36], secondStopPosition: [0.5, 1]})]}>
        <svg width={420} height={470}>
          <g transform={`translate(${-(ROPE.x - 170)},${-(ROPE.y - 90)})`}>
            <rect x={ROPE.x - 140} y={ROPE.y - 30} width={280} height={14} rx={5} fill="#4a505c" />
            <g transform="translate(0,6)"><HookG x={ROPE.x} y={ROPE.y - 2} label="Pos" /></g>
            <LinkG e={[ROPE.x, ROPE.y + 10, ROPE.x, ROPE.y + 150]} label="Pos → Nat" />
            <LinkG e={[ROPE.x, ROPE.y + 150, ROPE.x, ROPE.y + 290]} label="Nat → Int" />
            <TagG e={[ROPE.x, ROPE.y + 290, ROPE.x, ROPE.y + 354]} label="Int" />
          </g>
        </svg>
      </Fx>
    </div> : null}
    {ropeO > 0 ? <Lab x={1000} y={460} w={340} s={24} c={C.dim} wt={600} o={ropeO * (1 - 0.6 * fl)}>a chain: an error at its far end is hard to read</Lab> : null}
    <LeanCard x={1000} y={730} w={500} s={24} at="dot" lines={[{t: EVAL_FIELD}]} border={fl > 0 ? C.red : C.line} />
    <Nope x={1000} y={812} w={840} s={22} at="dot" d={20} msg={FIELD_ERR.split('\n')} />
    {S.on('dot', 20) ? <Illus x={1660} y={770} t="output trimmed" o={fl} /> : null}
  </>);
};
