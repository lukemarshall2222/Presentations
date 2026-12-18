// S3 changing the value
import React from 'react';
import {C, FONT, MONO, rgba, useS, TH, F, Sv, Tx, FieldBg, lineOf, ordHl, Draw} from '../world';
import {Illus} from '../series';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Stage3D, useBaked, project, THREE, type V3} from '../lib3d';
import {SoftMesh, bakeDent} from '../soft';
import {Line3D} from '../field3d';
import * as code from '../code';

// ---------------------------------------------------------------- S3-1 frames that keep the bend (Rapier plastic vs elastic)
const CAM31: V3 = [0, 7.4, 5.6], LOOK31: V3 = [0, 0.4, 0.3];
const SailFlat: React.FC<{x: number}> = ({x}) => {
  const sh = React.useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 1.6); s.lineTo(2.0, 0); s.lineTo(0, -2.6); s.lineTo(-2.0, 0); s.closePath(); return s; }, []);
  return <group position={[x, 0.93, 0]} rotation={[-Math.PI / 2, 0, 0]}>
    <mesh receiveShadow><shapeGeometry args={[sh]} /><meshStandardMaterial color={F.kite} side={THREE.DoubleSide} roughness={0.7} /></mesh>
    <mesh position={[0, -0.5, 0.05]}><boxGeometry args={[0.07, 4.2, 0.07]} /><meshStandardMaterial color={F.spar} /></mesh>
  </group>;
};
export const S0301: React.FC = () => {
  const S = useS();
  const p1 = S.at('one', 10), p2 = S.at('dropped', 40), plasticFrom = S.at('dropped', 20);
  const total = Math.min(S.dur, p2 + 140);
  const B = useBaked(() => bakeDent(`${p1}-${p2}-${plasticFrom}`, [[p1], [p2]], total, [plasticFrom]));
  const k = Math.max(0, Math.min(S.f, total - 1));
  const twoLines = !S.on('dropped', 10);
  const lab = (x: number) => [x < 0 ? 300 : 1620, 200];
  const bentL = S.on('one', 80), bentR2 = S.on('dropped', 120);
  return <>
    <FieldBg hy={-10} id="s0301" />
    {B ? <Stage3D p={CAM31} look={LOOK31} fov={40} w={1920} h={570}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[30, 30]} /><meshStandardMaterial color="#2f4a2c" roughness={0.95} /></mesh>
      <SailFlat x={-2.6} /><SailFlat x={2.6} />
      <SoftMesh v={B.plastic[k]} i={B.i} c={F.spar} rough={0.5} />
      <SoftMesh v={B.elastic[k]} i={B.i} c={F.spar} rough={0.5} />
      {[-2.6, 2.6].map(x => <mesh key={x} position={[x, B.ball[k], 0]} castShadow><sphereGeometry args={[0.2, 20, 16]} /><meshStandardMaterial color={F.skin} /></mesh>)}
      {/* lines clipped on at each kite's bridle, running off towards the flyers */}
      <Line3D pts={[[-2.6, 1.0, 0.5], [-4.8, 0.2, 4.4]]} c={TH.A} w={3} />
      <Line3D pts={[[2.6, 1.0, 0.5], [1.6, 0.2, 4.4]]} c={TH.A} w={3} />
      {twoLines ? <Line3D pts={[[2.6, 1.0, 0.5], [4.6, 0.2, 4.4]]} c={TH.B} w={3} /> : null}
    </Stage3D> : null}
    <Sv>
      {(() => { const [x, y] = lab(-2.6); return <g><Tx x={x} y={y + 70} s={28} w={700}>one line: soft frame</Tx>{bentL ? <Tx x={x} y={y + 116} s={40} w={800} c={C.green} f={MONO}>Some</Tx> : null}</g>; })()}
      {(() => { const [x, y] = lab(2.6); return <g><Tx x={x} y={y + 70} s={28} w={700}>{twoLines ? 'two lines: springs back' : 'one line now'}</Tx>{S.on('one', 80) ? <Tx x={x} y={y + 116} s={40} w={800} c={bentR2 ? C.green : C.red} f={MONO}>{bentR2 ? 'Some' : 'None'}</Tx> : null}</g>; })()}
    </Sv>
    <RustCard code={code.GETMUT1} x={60} y={580} s={26} at="one" hl={[{line: lineOf(code.GETMUT1, '== 1'), at: 'one', from: 4, to: 47, color: C.gold, out: 'load'}, ...ordHl(code.GETMUT1, 'load', ['Relaxed']), ...ordHl(code.GETMUT1, 'fence', ['Acquire'])]} />
    <TerminalCard x={1220} y={620} s={26} w={640} at="two" cmd="" title="get_mut" lines={[{t: 'get_mut with one Arc:', c: C.green}, {t: '  Some, now [1, 2, 3, 4]', c: C.green}, {t: 'get_mut with two Arcs: None', c: C.green, at: 'two', d: 20}, {t: 'after the clone is dropped:', c: C.green, at: 'dropped', d: 40}, {t: '  Some', c: C.green, at: 'dropped', d: 44}]} />
    <Illus x={1220} y={572} t="output wrapped" at="two" />
  </>;
};

// ---------------------------------------------------------------- S3-2 two signs
const Sign: React.FC<{x: number; y: number; t: string; w: number; o?: number}> = ({x, y, t, w, o = 1}) => <g opacity={o}>
  <rect x={x - 6} y={y} width={12} height={110} fill={F.woodD} />
  <rect x={x - w / 2} y={y - 64} width={w} height={64} rx={8} fill={F.wood} stroke={F.woodD} strokeWidth={4} />
  <Tx x={x} y={y - 20} s={28} f={MONO} w={700} c="#fff4e0">{t}</Tx>
</g>;
const Gate: React.FC<{x: number; y: number; t: string; open?: number; ghost?: boolean; o?: number}> = ({x, y, t, open = 0, ghost, o = 1}) => <g opacity={o}>
  {ghost ? <rect x={x - 70} y={y - 120} width={140} height={120} fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={4} strokeDasharray="10 8" /> : <>
    <rect x={x - 80} y={y - 130} width={14} height={130} fill={F.woodD} /><rect x={x + 66} y={y - 130} width={14} height={130} fill={F.woodD} />
    <g transform={`translate(${x - 66},0) scale(${1 - 0.8 * open},1) translate(${-(x - 66)},0)`}>{[0, 1, 2].map(i => <rect key={i} x={x - 66} y={y - 112 + i * 38} width={132} height={14} fill={F.woodL} />)}</g></>}
  <Tx x={x} y={y + 40} s={28} f={MONO} w={700} c={ghost ? C.dim : C.text}>{t}</Tx>
</g>;
const KitBox: React.FC<{x: number; y: number; t: string; open?: number; c?: string}> = ({x, y, t, open = 0, c = '#3c4b5e'}) => <g>
  <rect x={x - 90} y={y - 70} width={180} height={70} rx={10} fill={c} stroke="#26303d" strokeWidth={4} />
  <g transform={`rotate(${-50 * open} ${x - 90} ${y - 70})`}><rect x={x - 94} y={y - 90} width={188} height={24} rx={8} fill="#4a5c73" stroke="#26303d" strokeWidth={4} /></g>
  {open > 0.3 ? <rect x={x - 70} y={y - 64} width={140} height={20} fill={rgba(C.gold, 0.6 * open)} /> : null}
  <Tx x={x} y={y - 22} s={26} f={MONO} w={700}>{t}</Tx>
</g>;
export const S0302: React.FC = () => {
  const S = useS();
  // the fork: the upper path to the Arc's own box, the lower one through Deref to the Mutex
  const up = S.ease('path', 40, 10), low = S.ease('dot', 60, 10), toM = S.ease('mutex', 40), toX = S.ease('fails', 30);
  return <>
    <FieldBg hy={300} id="s0302" />
    <Sv>
      <path d="M60,520 C260,520 300,510 380,500" stroke="#7d6a4c" strokeWidth={60} fill="none" strokeLinecap="round" />
      <path d="M380,500 C520,460 620,390 880,380 L1200,380" stroke="#7d6a4c" strokeWidth={50} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d="M380,500 C520,540 620,610 880,620 L1640,620" stroke="#7d6a4c" strokeWidth={50} fill="none" strokeLinecap="round" opacity={0.9} />
      <Draw d="M380,500 C520,460 620,390 880,380 L1200,380" p={up} c={C.gold} w={8} />
      <Draw d="M380,500 C520,540 620,610 880,620 L1500,620" p={S.on('dot') ? low * 0.45 + toM * 0.3 + toX * 0.25 : 0} c={C.blue} w={8} />
      <Sign x={600} y={360} t="Arc::get_mut(&mut a)" w={420} />
      <Sign x={600} y={680} t="a.get_mut()" w={240} o={S.lin('path', 10)} />
      <KitBox x={1280} y={400} t="Arc" open={S.ease('path', 20, 50)} />
      <Gate x={940} y={620} t="Deref" open={S.ease('dot', 20, 20)} />
      <KitBox x={1250} y={620} t="Mutex" c="#4b3c5e" />
      <Sign x={1250} y={480} t="get_mut" w={170} o={S.lin('mutex', 12, 10)} />
      <Gate x={1580} y={620} t="DerefMut" ghost o={S.lin('fails', 12)} />
    </Sv>
    <RustCard code={code.CALLS} x={60} y={130} s={26} at="path" hl={[{line: 0, at: 'path', from: 1, to: 22, color: C.gold}, {line: 1, at: 'dot', from: 1, to: 13, color: C.blue}]} />
    <CompilerMessage text={[code.E0596[0], code.E0596[3], code.E0596[4], ...wrapHelp(code.E0596[6])].join('\n')} x={200} y={770} at="fails" d={8} />
    <Illus x={200} y={720} t="output trimmed, wrapped" at="fails" />
    {S.on('after') ? <div style={{position: 'absolute', left: 1080, top: 130, width: 780, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.4, opacity: S.lin('after', 12)}}>
      sharing it again is ordered by whatever shares it: a mutex, a channel, spawning a thread</div> : null}
  </>;
};
/** rustc's one long help line, wrapped after its first comma so it fits; the words are unchanged. */
const wrapHelp = (l: string) => { const i = l.indexOf(', ') + 1; return [l.slice(0, i), '        ' + l.slice(i + 1)]; };
