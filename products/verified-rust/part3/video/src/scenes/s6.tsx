// Scenes for section 6: Matching loops
import React from 'react';
import {C, M, MONO, H, Svg, Arrow, rgba, useS} from '../kit';
import {ErrBlock, Mark} from '../verus';
import {Illus} from '../fx';
import {PCode, pcXY, Stamp, Cells, Cap, Machine, ResLine, lerp, txt, useFade} from '../motifs';

// ---------------------------------------------------------------- F15 Two ways to say sorted
const ADJ = '        forall|i: int| 0 <= i < s.len() - 1 ==> s[i] <= s[i + 1],';
export const F15: React.FC = () => {
  const S = useS();
  const s = 22;
  const LY = 680, LX = 140, RX = 1020, CW = 120, G = 10;
  const cc = (x0: number, k: number) => x0 + k * (CW + G) + CW / 2;
  const sIR = pcXY(980, 240, s, 2, 30);
  return (
    <>
      <H color={C.gold}>Two ways to say sorted</H>
      {/* left: two indices */}
      <PCode x={100} y={240} w={840} s={s} at="s1" lines={[
        {t: 'forall|i: int, j: int|', m: 's'},
        {t: '    0 <= i <= j < s.len() ==> s[i] <= s[j]', m: 's', gold: [{a: 30, b: 34, at: '11.3s'}, {a: 38, b: 42, at: '11.3s'}]},
        {t: 'assert(s[2] <= s[4]);', m: 'p', ok: '18.4s', gold: [{a: 7, b: 11, at: '15.5s'}, {a: 15, b: 19, at: '16.6s'}]},
      ]} />
      {S.on('11.3s') ? <Stamp x={760} y={500} faces={['s[i]', 's[j]']} s={28} o={S.lin('11.3s', 10)} /> : null}
      {S.on('s1') ? <Cells x={LX} y={LY} n={5} cw={CW} gap={G} o={S.lin('s1', 10)} cell={i => ({bd: (i === 2 && S.on('15.5s')) || (i === 4 && S.on('16.6s')) ? C.gold : undefined, bg: (i === 2 && S.on('15.5s')) || (i === 4 && S.on('16.6s')) ? rgba(C.gold, 0.15) : undefined})} /> : null}
      {S.on('17.4s') ? (
        <Svg>
          <path d={`M${cc(LX, 2)},${LY - 6} Q${(cc(LX, 2) + cc(LX, 4)) / 2},${LY - 150} ${cc(LX, 4)},${LY - 6}`} fill="none" stroke={C.text} strokeWidth={5} strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('17.4s', 14))} />
        </Svg>
      ) : null}
      <Cap x={LX} y={LY + 112} at="17.4s" s={28} c={C.text}>one instance: a jump</Cap>
      {/* right: each element at most the next */}
      <PCode x={980} y={240} w={840} s={s} at="s2" lines={[
        {t: 'forall|i: int|', m: 's'},
        {t: '    0 <= i < s.len() - 1 ==> s[i] <= s[i + 1]', m: 's'},
      ]} />
      {S.on('s2') ? <Cells x={RX} y={LY} n={5} cw={CW} gap={G} o={S.lin('s2', 10)} /> : null}
      {S.on('22.3s') ? (
        <Svg>
          {[0, 1, 2, 3].map(k => {
            const p = S.ease('22.3s', 14, k * 22);
            return <path key={k} d={`M${cc(RX, k)},${LY - 6} Q${cc(RX, k) + (CW + G) / 2},${LY - 60} ${cc(RX, k + 1)},${LY - 6}`} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="200" strokeDashoffset={200 * (1 - p)} opacity={p > 0 ? 1 : 0} />;
          })}
        </Svg>
      ) : null}
      <Cap x={RX} y={LY + 112} at="25.8s" s={28} c={C.text}>neighbours only: hops</Cap>
      {S.on('27.3s') ? (
        <div style={{position: 'absolute', left: 100, top: 845, width: 1720, opacity: S.lin('27.3s', 10), boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '12px 18px', fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8'}}>
          <div><span style={{color: M.bad, fontWeight: 700}}>error</span><span style={{color: C.text, fontWeight: 700}}>: could not automatically infer triggers for this quantifier; use `#[trigger]`</span></div>
          <div style={{color: C.text, fontWeight: 700}}>       annotations to manually mark trigger terms instead</div>
          <div><span style={{color: C.blue}}>{'   | '}</span>{ADJ}</div>
          <div><span style={{color: C.blue}}>{'   | '}</span>{' '.repeat(8)}<span style={{color: M.bad, fontWeight: 700}}>{'^'.repeat(58)}</span></div>
        </div>
      ) : null}
      {S.on('32.2s') ? <div style={{position: 'absolute', left: sIR.x - 30, top: sIR.y - 46 + Math.sin(S.f / 6) * 5, opacity: S.lin('32.2s', 10), padding: '2px 10px', borderRadius: 8, background: '#1a1408', border: `2px solid ${C.gold}`, ...txt(24, 700, C.gold, true)}}>#[trigger]</div> : null}
      <Illus x={1590} y={150} at="17.4s" />
    </>
  );
};

// ---------------------------------------------------------------- F16 A trigger that feeds itself
const FORCED = 'forall|i: int| 0 <= i < s.len() - 1 ==> #[trigger] s[i] <= s[i + 1]';
const DOM = [
  {a: 2, at: '9.1s'}, {a: 3, at: '18.0s'}, {a: 4, at: '31.2s'}, {a: 5, at: '32.2s'}, {a: 6, at: '33.0s'},
];
const DW = 130, DH = 210, DX0 = 200, DSP = 180, BY = 960;
const Domino: React.FC<{a: number; x: number; rot: number; litB?: boolean; o?: number}> = ({a, x, rot, litB, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: BY - DH, width: DW, height: DH, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: '100% 100%', borderRadius: 12, background: 'linear-gradient(180deg, #f3efe6, #d9d3c5)', boxShadow: '0 10px 24px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4}}>
    <div style={txt(28, 700, '#2a2d35', true)}>s[{a}]</div>
    <div style={txt(28, 700, '#2a7a6f', true)}>&lt;=</div>
    <div style={{...txt(28, 700, litB ? '#1a1408' : '#2a2d35', true), background: litB ? C.gold : undefined, borderRadius: 6, padding: '0 6px'}}>s[{a + 1}]</div>
  </div>
);
export const F16: React.FC = () => {
  const S = useS();
  const s = 24;
  const HX = 1620, HY = 560;
  const aT = pcXY(100, 240, s, 2, 7);
  // where the stamp is: hovering, down on the assert's s[2], down on domino 1's s[3], then landing on each new domino
  const down1 = S.on('6.5s') ? S.ease('6.5s', 8) * (1 - S.ease('8.6s', 12)) : 0;
  const down2 = S.on('18.0s') ? S.ease('18.0s', 8) * (1 - S.ease('19.4s', 12)) : 0;
  const d1x = DX0 + DW / 2, d1y = BY - 40;
  const sx = lerp(lerp(HX, aT.x + 2 * aT.cw, down1), d1x, down2), sy = lerp(lerp(HY, aT.y + 8, down1), d1y, down2);
  const topple = (k: number) => S.on('34.6s') ? S.ease('34.6s', 10, k * 5) : 0;
  const shove = S.on('34.6s') ? S.ease('34.6s', 30, 22) : 0;
  return (
    <>
      <H color={C.gold}>A trigger that feeds itself</H>
      <PCode x={100} y={240} w={1300} s={s} lines={[
        {t: FORCED, m: 's', gold: [{a: 51, b: 55, at: 0}]},
        {t: 'assert(s[2] <= s[4]);', m: 'p', ok: '24.1s', gold: [{a: 7, b: 11, at: '6.5s'}]},
      ]} />
      <Cells x={100} y={400} n={10} cw={84} h={60} gap={8} cell={i => ({bd: (i === 3 && S.on('13.1s')) || (i === 4 && S.on('25.8s')) ? C.gold : undefined})} />
      {DOM.map((d, k) => {
        if (!S.on(d.at)) return null;
        const up = S.ease(d.at, 10);
        const rot = lerp(-90, 0, up) * 0 + 82 * topple(k);
        const lit = (k === 0 && S.on('13.1s')) || (k === 1 && S.on('25.8s')) || k >= 2;
        return <Domino key={k} a={d.a} x={DX0 + k * DSP + shove * 450} rot={rot} litB={lit} o={up} />;
      })}
      {S.on('22.7s') && !S.on('34.6s') ? (
        <>
          <Svg><path d={`M${DX0},${BY - DH - 20} v-14 H${DX0 + DSP + DW} v14`} fill="none" stroke={C.text} strokeWidth={4} opacity={S.lin('22.7s', 10)} /></Svg>
          <Cap x={DX0} y={BY - DH - 80} at="22.7s" s={28} c={C.text} mono>s[2] &lt;= s[3] &lt;= s[4]</Cap>
        </>
      ) : null}
      <Stamp x={sx} y={sy} faces={['s[?]']} s={30} vals={[down1 > 0.5 ? '2' : down2 > 0.5 ? '3' : null]} ink={Math.max(down1, down2)} />
      {/* the loop: from a fallen domino's new term to the stamp, and from the stamp to the next domino */}
      {S.on('40.9s') ? (
        <Svg>
          <Arrow x1={DX0 + 450 + 1 * DSP + 160} y1={BY - 60} x2={HX - 60} y2={HY + 20} at="40.9s" color={C.gold} w={5} bend={-80} dur={12} />
          <Arrow x1={HX + 60} y1={HY + 20} x2={1660} y2={BY - 160} at="40.9s" d={12} color={C.gold} w={5} bend={-60} dur={12} />
        </Svg>
      ) : null}
      <Cap x={HX - 200} y={HY + 130} at="43.4s" s={36} c={C.gold} wt={800}>matching loop</Cap>
      <Illus x={1590} y={150} at="9.1s" />
    </>
  );
};

// ---------------------------------------------------------------- F17 Out of hand
export const F17: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 520, RW = 1720;
  const back1 = S.ease('2.0s', 30), back2 = S.ease('9.3s', 36), ret = S.ease('28.7s', S.at('32.4s') - S.at('28.7s'));
  // cell pitch: 5 cells across 700 px; 100 cells across the width; then 2000 cells at 1.15 px
  let pitch = lerp(lerp(140, RW / 100, back1), 1.1, back2);
  pitch = lerp(pitch, 140, ret);
  const n = ret > 0.5 ? 5 : back2 > 0 ? 2000 : back1 > 0 ? 100 : 5;
  const front = S.on('13.6s') ? lerp(2, 1180, Math.min(1, (S.f - S.at('13.6s')) / (S.at('18.6s') - S.at('13.6s')))) : -1;
  const budget = S.on('13.6s') ? 1 - Math.min(1, (S.f - S.at('13.6s')) / (S.at('18.6s') - S.at('13.6s'))) : 1;
  const x = (i: number) => RX + i * pitch;
  const old = 'forall|i: int| 0 <= i < s.len() - 1 ==> #[trigger] s[i] <= s[i + 1]';
  const neu = 'forall|i: int, j: int| 0 <= i <= j < s.len() ==> s[i] <= s[j]';
  return (
    <>
      <H color={C.gold}>Out of hand</H>
      <PCode x={100} y={240} w={1300} s={24} lines={[
        {t: old, m: 's', out: '28.7s', gold: [{a: 51, b: 55, at: 0, out: '28.7s'}]},
        {t: neu, m: 's', at: '28.7s', row: 0},
      ]} h={86} />
      {/* the row */}
      <Svg>
        {pitch > 6 ? Array.from({length: Math.min(n, 100)}, (_, i) => {
          const w = pitch - Math.min(8, pitch * 0.15);
          return <rect key={i} x={x(i)} y={RY} width={w} height={70} rx={Math.min(8, w / 4)} fill={i === 90 && S.on('5.0s') && !S.on('9.3s') ? rgba(C.gold, 0.5) : C.panel2} stroke={C.line} strokeWidth={pitch > 20 ? 2 : 1} />;
        }) : (
          <>
            <rect x={RX} y={RY + 20} width={Math.min(2000 * pitch, 1700)} height={30} fill={C.panel2} />
            {Array.from({length: 40}, (_, k) => <line key={k} x1={RX + k * 50 * pitch} y1={RY + 14} x2={RX + k * 50 * pitch} y2={RY + 56} stroke={C.line} strokeWidth={2} />)}
          </>
        )}
        {pitch > 60 ? Array.from({length: 5}, (_, i) => <text key={i} x={x(i) + pitch / 2 - 4} y={RY + 104} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>s[{i}]</text>) : null}
        {S.on('5.0s') && !S.on('9.3s') ? <g><polygon points={`${x(90) + pitch / 2 - 12},${RY - 30} ${x(90) + pitch / 2 + 12},${RY - 30} ${x(90) + pitch / 2},${RY - 8}`} fill={C.gold} /><text x={x(90)} y={RY - 42} fontFamily={MONO} fontSize={26} fill={C.gold}>s[90]</text></g> : null}
        {S.on('12.1s') && !S.on('28.7s') ? <g opacity={S.lin('12.1s', 8)}><polygon points={`${x(1500) - 12},${RY - 30} ${x(1500) + 12},${RY - 30} ${x(1500)},${RY + 4}`} fill={C.gold} /><text x={x(1500) - 40} y={RY - 42} fontFamily={MONO} fontSize={26} fill={C.gold}>s[1500]</text></g> : null}
        {front >= 0 && !S.on('28.7s') ? (
          <g>
            <rect x={x(2)} y={RY + 16} width={Math.max(0, x(front) - x(2))} height={38} fill={rgba(C.text, 0.35)} />
            <rect x={x(front) - 4} y={RY + 4} width={8} height={62} fill={S.on('18.6s') ? M.bad : C.text} />
          </g>
        ) : null}
      </Svg>
      {S.on('9.3s') && !S.on('28.7s') ? <div style={{position: 'absolute', left: 1830, top: RY + 10, opacity: S.lin('9.3s', 10), ...txt(36, 800, C.dim)}}>→</div> : null}
      {/* the instance counter */}
      {S.on('5.8s') && !S.on('9.3s') ? (
        <div style={{position: 'absolute', left: RX, top: RY + 130, display: 'flex', alignItems: 'center', gap: 20, ...txt(36, 700, C.text)}}>
          <span style={{fontFamily: MONO}}>{Math.round(88 * S.lin('5.8s', S.at('7.9s') - S.at('5.8s')))}</span><span>instances</span>
        </div>
      ) : null}
      <Mark x={RX + 330} y={RY + 128} kind="ok" s={52} at="7.9s" out="9.3s" />
      <Cap x={RX} y={RY - 100} at="2.0s" out="9.3s" s={28} c={C.dim}>length 100: s[2] &lt;= s[90]</Cap>
      <Cap x={RX} y={RY - 100} at="9.3s" out="28.7s" s={28} c={C.dim}>length 2000: s[2] &lt;= s[1500]</Cap>
      <Machine x={1600} y={225} s={0.75} at="13.6s" out="28.7s" budget={budget} q={S.on('18.6s') ? M.bad : C.amber} busy={['13.6s', '18.6s']} />
      <ErrBlock x={100} y={690} w={1580} s={22} at="19.7s" out="28.7s" msg="function body check: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details" results={[1, 1]} />
      <Cap x={100} y={860} at="24.4s" s={36} c={C.text} wt={700}>an infinite loop, written in a trigger</Cap>
      <Illus x={1590} y={960} at="2.0s" />
    </>
  );
};
