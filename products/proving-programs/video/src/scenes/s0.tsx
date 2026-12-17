// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {C, FONT, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Code, Door, Gear, NumLine, Tx, Lb, Draw, Mark, lerp, clamp01, mix, bump, txt, FAM, codeGeo, lineY, brace} from '../motifs';

export const SUM_TO = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0;', '    let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s', '}'];
/** A box round characters [col, col+len) of line i of a code card at (x, y) in size s. */
export const spanBox = (x: number, y: number, s: number, i: number, col: number, len: number) => {
  const g = codeGeo(s);
  return {x: x + s * 0.8 + col * s * 0.6 - 6, y: y + g.pad + g.lh * i + 4, w: len * s * 0.6 + 12, h: g.lh - 8};
};
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// S0-1: the pull-back that turns six tests into six specks
const TESTS = ['sum_to(0) = 0', 'sum_to(1) = 1', 'sum_to(2) = 3', 'sum_to(3) = 6', 'sum_to(4) = 10', 'sum_to(5) = 15'];
export const F01: React.FC = () => {
  const S = useS();
  const CX = 130, CY = 300, CS = 36;
  const type = S.lin('0.1s', S.at('type') - S.at('0.1s'));
  const pull = S.ease('10.0s', 54);
  const LX = 170, LY = 760, LW = 1580;
  const sc = lerp(1, 0.03, pull);
  const b1 = spanBox(CX, CY, CS, 3, 26, 6), b2 = spanBox(CX, CY, CS, 3, 4, 11);
  const hl1 = S.ease('2.2s', 10), hl2 = S.ease('3.9s', 10);
  const rowF = (i: number) => S.at('7.2s') + Math.round(i * (S.at('8.6s') - S.at('7.2s')) / 5);
  const cnt = S.ease('11.8s', 50);
  const rest = S.ease('16.0s', 20);
  return (
    <>
      {/* everything that gets pulled back into six specks */}
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${LX}px ${LY}px`, transform: `scale(${sc})`, opacity: 1 - clamp01((pull - 0.75) * 4)}}>
        <Code x={CX} y={CY} w={900} s={CS} lines={SUM_TO} border={rgba(C.blue, 0.7)}
          ln={i => ({show: clamp01(type * 6 - i), c: C.text})} />
        <div style={{position: 'absolute', left: b1.x, top: b1.y, width: b1.w, height: b1.h, borderRadius: 8, background: rgba(C.blue, 0.22 * hl1), border: `2.5px solid ${rgba(C.blue, hl1)}`}} />
        <div style={{position: 'absolute', left: b2.x, top: b2.y, width: b2.w, height: b2.h, borderRadius: 8, background: rgba(C.blue, 0.22 * hl2), border: `2.5px solid ${rgba(C.blue, hl2)}`}} />
        <In at="5.2s" x={1075} y={330} from="pop"><div style={{...txt(220, 800, C.amber), lineHeight: 1}}>?</div></In>
        {TESTS.map((t, i) => {
          if (!S.on(rowF(i))) return null;
          const p = S.sp(rowF(i));
          const ok = S.ease(rowF(i), 8, 6);
          return (
            <div key={i} style={{position: 'absolute', left: 1270, top: 330 + i * 84 + (1 - p) * -30, width: 520, height: 60, opacity: clamp01(p * 1.6), display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{...txt(38, 500, C.text, true)}}>{t}</div>
              <svg width={44} height={44}><Mark x={22} y={24} ok s={1.1} o={ok} /></svg>
            </div>
          );
        })}
      </div>
      <Svg>
        <NumLine x={LX} y={LY} w={LW} p={S.ease('10.0s', 30)} col={mix('#4a505c', '#2e333c', rest)} es={30} />
        {/* six specks at the far left */}
        {pull > 0.7 ? Array.from({length: 6}, (_, i) => <circle key={i} cx={LX + 2 + i * 7} cy={LY} r={6} fill={C.green} opacity={clamp01((pull - 0.7) * 4)} />) : null}
        {S.on('15.0s') ? <g opacity={S.lin('15.0s', 10)}>
          <path d={brace(LX - 8, LX + 46, LY - 30, 16, false)} fill="none" stroke={C.green} strokeWidth={3} />
          <Tx x={LX + 20} y={LY - 70} s={32} c={C.green}>6 tested</Tx>
        </g> : null}
        {rest > 0 ? <rect x={LX + 60} y={LY - 14} width={(LW - 60) * rest} height={28} rx={14} fill={rgba(C.dim, 0.13)} /> : null}
        {S.on('18.2s') ? <g opacity={S.lin('18.2s', 12)}>
          <line x1={LX + 70} y1={LY - 56} x2={LX + LW} y2={LY - 56} stroke={C.dim} strokeWidth={3} strokeDasharray="12 10" />
          <Tx x={LX + 70 + (LW - 70) / 2} y={LY - 76} s={36} c={C.dim} it>untested</Tx>
        </g> : null}
      </Svg>
      {S.on('11.8s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 860, textAlign: 'center', opacity: S.lin('11.8s', 8)}}>
          <span style={{...txt(52, 700, C.text)}}>2<sup style={{fontSize: 30}}>32</sup> = </span><span style={{...txt(52, 700, C.text, true)}}>{fmt(4294967296 * cnt)}</span>
          <span style={{...txt(40, 600, C.dim), marginLeft: 18}}>inputs</span>
        </div>
      ) : null}
    </>
  );
};

// S0-2: three safe doors, each fitted with its own lock
export const DOORS = [{x: 260, kind: 'dial' as const, f: FAM.mc}, {x: 780, kind: 'lever' as const, f: FAM.dv}, {x: 1300, kind: 'key' as const, f: FAM.pa}];
/** What sits behind each door: the dial's wheel pack, a lever train, the screw of a filing jig. */
export const Behind: React.FC<{i: number; w: number; h: number; rot: number}> = ({i, w, h, rot}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    {i === 0 ? <>
      {[0, 1, 2].map(k => <Gear key={k} cx={w - 70} cy={h * 0.3 + k * 110} r={52} teeth={14} rot={rot * (k % 2 ? -1 : 1) + k * 7} />)}
    </> : i === 1 ? <>
      <Gear cx={w - 80} cy={h * 0.36} r={60} teeth={10} rot={rot} />
      <Gear cx={w - 50} cy={h * 0.6} r={36} teeth={8} rot={-rot * 1.6} />
      {[0, 1, 2].map(k => <rect key={k} x={w - 140} y={h * 0.72 + k * 26} width={120} height={14} rx={5} fill="#30353d" stroke={C.steel} strokeWidth={2} />)}
    </> : <>
      <rect x={w - 70} y={h * 0.2} width={22} height={h * 0.6} fill="#30353d" stroke={C.steel} strokeWidth={2} />
      {Array.from({length: 18}, (_, k) => <line key={k} x1={w - 76} y1={h * 0.2 + k * (h * 0.6 / 18) + (rot / 30) * (h * 0.6 / 18)} x2={w - 42} y2={h * 0.2 + k * (h * 0.6 / 18) + 10 + (rot / 30) * (h * 0.6 / 18)} stroke={C.steel} strokeWidth={2.5} />)}
      <Gear cx={w - 59} cy={h * 0.16} r={34} teeth={8} rot={rot} />
    </>}
  </svg>
);
export const F02: React.FC = () => {
  const S = useS();
  const DW = 360, DH = 540, DY = 230;
  const keys = ['5.8s', '9.3s', '12.3s'];
  const open = 34 * S.ease('14.0s', 22);
  const gearRot = 30 * S.ease('16.2s', 14);
  return (
    <>
      {DOORS.map((d, i) => {
        const inP = S.sp('1.7s', i * 4);
        const lock = S.ease(keys[i], 14);
        const spin = i === 0 ? 360 * S.ease('5.8s', 36) : 0;
        if (!S.on('1.7s', i * 4)) return null;
        const fw = Math.round(DW * 0.07);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: clamp01(inP * 1.5), transform: `translateY(${(1 - inP) * 40}px)`}}>
            <Door x={d.x} y={DY} w={DW} h={DH} kind={d.kind} lock={lock} spin={spin} open={open} tag={d.f.t} tagC={d.f.c} tagP={S.lin(keys[i], 12, 4)}
              behind={<Behind i={i} w={DW - 2 * fw} h={DH - 2 * fw} rot={gearRot} />} />
          </div>
        );
      })}
      <Illus x={1560} y={190} at="1.7s" />
      <Svg>
        <NumLine x={460} y={930} w={1000} p={S.ease('4.4s', 20)} col="#3d434e" es={24} pts={60} />
      </Svg>
      <Sequence from={S.at('14.0s')}><Audio src={staticFile('sfx/door.mp3')} volume={0.5} /></Sequence>
    </>
  );
};
