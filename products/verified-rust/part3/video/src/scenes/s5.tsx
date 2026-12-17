// Scenes for section 5: Two variables, several triggers
import React from 'react';
import {C, M, MONO, H, Svg, rgba, useS} from '../kit';
import {ErrBlock, Mark} from '../verus';
import {Illus} from '../fx';
import {PCode, pcXY, Stamp, Ledge, Inst, Cells, Cap, QBadge, lerp, txt, useFade} from '../motifs';

// ---------------------------------------------------------------- F12 Two variables, one trigger
const DIST = 'forall|i: int, j: int| 0 <= i < j < s.len() ==> s[i] != s[j]';
const SETS: [number, number][] = [[2, 2], [2, 4], [4, 2], [4, 4]];
const instD = ([i, j]: [number, number]) => `0 <= ${i} < ${j} < s.len() ==> s[${i}] != s[${j}]`;
export const F12: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const s = 26;
  const neq = pcXY(100, 240, s, 1, DIST.indexOf('!='));
  const split = S.ease('14.3s', 30);
  const SX = 1290, SY = 520;
  const tk = ['25.8s', '26.2s', '26.6s', '27.0s'];
  let cur = -1;
  tk.forEach((k, n) => { if (S.on(k)) cur = n; });
  const GX = 760, GY = 660, CW = 540, CH = 62;
  const cardPos = (n: number) => ({x: GX + (n % 2) * CW, y: GY + Math.floor(n / 2) * (CH + 16)});
  const rise = S.ease('34.4s', 16), land = S.ease('39.1s', 18);
  const LY = 990;
  return (
    <>
      <H color={C.gold}>Two variables, one trigger</H>
      <PCode x={100} y={240} w={1180} s={s} lines={[
        {t: DIST, m: 's', gold: [{a: DIST.indexOf('s[i]'), b: DIST.indexOf('s[i]') + 4, at: '14.3s'}, {a: DIST.lastIndexOf('s[j]'), b: DIST.lastIndexOf('s[j]') + 4, at: '14.3s'}]},
        {t: 'assert(s[4] != s[2]);', m: 'p', at: 's2', ok: '39.1s', gold: [{a: 7, b: 11, at: '20.6s'}, {a: 15, b: 19, at: '21.6s'}]},
      ]} />
      {S.on('8.9s') ? <Svg><line x1={neq.x - 4} y1={neq.y + neq.lh - 6} x2={neq.x + 2 * neq.cw + 4} y2={neq.y + 6} stroke={M.bad} strokeWidth={4} opacity={S.lin('8.9s', 8)} /></Svg> : null}
      <Cap x={neq.x - 40} y={360} at="8.9s" out="s2" s={26} c={M.bad}>not in a trigger</Cap>
      {/* the cell row with i before j */}
      <Cells x={100} y={460} n={5} cw={90} />
      {S.on('4.6s') ? [['i', 1], ['j', 3]].map(([n, k]) => (
        <div key={n as string} style={{position: 'absolute', left: 100 + (k as number) * 98 + 25, top: 410 - (1 - S.ease('4.6s', 12)) * 20, opacity: S.lin('4.6s', 10), width: 40, textAlign: 'center', ...txt(30, 800, C.teal, true)}}>{n}</div>
      )) : null}
      {/* the two-faced stamp and its wheels */}
      {S.on('14.3s') ? <Stamp x={SX} y={SY} faces={split < 0.5 ? ['s[?]'] : ['s[i]', 's[j]']} s={32} o={S.lin('14.3s', 10)} scale={split < 0.5 ? 1 : 0.9 + 0.1 * split} /> : null}
      {S.on('22.5s') ? [0, 1].map(w => {
        const v = cur < 0 ? null : SETS[cur][w];
        return (
          <div key={w} style={{position: 'absolute', left: SX - 150 + w * 210, top: SY + 14, width: 90, height: 96, opacity: S.lin('22.5s', 10), borderRadius: 12, background: '#111318', border: `3px solid ${C.slate}`, overflow: 'hidden'}}>
            {[2, 4].map((n, r) => <div key={n} style={{position: 'absolute', left: 0, right: 0, top: 8 + r * 44, textAlign: 'center', ...txt(32, 800, v === n ? C.text : C.line, true)}}>{n}</div>)}
          </div>
        );
      }) : null}
      {/* the 2×2 of printed cards */}
      {SETS.map((st, n) => {
        if (!S.on(tk[n])) return null;
        const p = S.ease(tk[n], 10);
        const c = cardPos(n);
        const good = n === 1;
        const flip = !good && S.on('33.0s') ? S.ease('33.0s', 12) : 0;
        const x = good ? lerp(lerp(c.x, c.x, rise), 120, land) : c.x;
        const y = good ? lerp(c.y - 30 * rise, LY - 56, land) : c.y;
        const back = flip > 0.5;
        const leftT = `${st[0]} < ${st[1]}`;
        return (
          <div key={n} style={{position: 'absolute', left: 0, top: 0, opacity: good ? 1 - 0.0 : 1 - 0.5 * S.lin('34.4s', 10)}}>
            {back ? (
              <div style={{position: 'absolute', left: c.x, top: c.y, width: 520, height: 50, borderRadius: 10, background: '#2a2d33', border: `2px solid ${C.line}`, transform: `scaleX(${2 * flip - 1})`}} />
            ) : (
              <div style={{position: 'absolute', left: 0, top: 0, transform: `scaleX(${1 - 2 * flip})`, transformOrigin: `${c.x + 260}px 0`}}>
                <Inst x={lerp(SX - 200, x, p)} y={lerp(SY, y, p)} t={instD(st)} s={22} o={p} />
                {!good && S.on('29.1s') ? <div style={{position: 'absolute', left: c.x + 12, top: c.y + 6, width: 20 * 13.2 + 8, boxSizing: 'border-box', textAlign: 'center', opacity: S.lin('29.1s', 8), padding: '2px 6px', borderRadius: 8, whiteSpace: 'pre', background: '#3a2226', border: `2px solid ${M.bad}`, ...txt(22, 700, M.bad, true)}}>{leftT}: false</div> : null}
              </div>
            )}
          </div>
        );
      })}
      <Ledge x={100} y={LY} w={900} o={S.lin('34.4s', 10)} />
      {S.on('40.1s') ? (
        <div style={{position: 'absolute', left: 1080, top: 860, display: 'flex', gap: 18, ...txt(30, 700, C.text)}}>
          {['2 terms', '2 faces', '4 instances', '1 used'].map((t, k) => (
            <span key={t} style={{opacity: S.lin('40.1s', 8, k * 10)}}>{t}{k < 3 ? <span style={{color: C.dim}}> ·</span> : null}</span>
          ))}
        </div>
      ) : null}
      <Illus x={1590} y={150} at="22.5s" />
    </>
  );
};

// ---------------------------------------------------------------- F13 Writing it, and getting it wrong
const W1 = 'forall|i: int, j: int| 0 <= i < j < s.len() ==> #[trigger] is_distinct(s[i], s[j]),';
const W2 = 'forall|i: int, j: int| 0 <= i < j < s.len() ==> #[trigger] s[i] != #[trigger] s[j],';
const W3 = 'forall|i: int, j: int| #![trigger s[i], s[j]] 0 <= i < j < s.len() ==> s[i] != s[j],';
export const F13: React.FC = () => {
  const S = useS();
  const s = 22;
  const merge = S.ease('13.8s', 20);
  const SX = 1560, SY = 560;
  const drop = S.on('15.2s') ? S.lin('15.2s', 24) : 0;
  const strike = pcXY(100, 240, s, 2, 48);
  const CX = 200, CY = 760, CWd = 100;
  const pinI = S.on('25.8s') ? (S.f - S.at('25.8s')) / 22 : 0;
  const iCell = Math.floor(pinI) % 5;
  return (
    <>
      <H color={C.gold}>Writing it, and getting it wrong</H>
      <PCode x={100} y={240} w={1180} s={s} lines={[
        {t: W1, m: 's', at: '2.7s', tw: true, ok: '13.8s', gold: [{a: 59, b: 82, at: '4.4s'}]},
        {t: W2, m: 's', at: '5.4s', tw: true, ok: '13.8s', vout: '15.2s', bad: '17.1s', gold: [{a: 59, b: 63, at: '7.4s', out: '15.2s'}, {a: 78, b: 82, at: '7.4s'}]},
        {t: W3, m: 's', at: '11.0s', tw: true, ok: '13.8s', gold: [{a: 34, b: 44, at: '12.8s'}]},
      ]} />
      {S.on('15.2s') ? <Svg><line x1={strike.x - 4} y1={strike.y + strike.lh / 2} x2={strike.x + lerp(0, 10 * strike.cw + 4, S.ease('15.2s', 10))} y2={strike.y + strike.lh / 2} stroke={M.bad} strokeWidth={4} /></Svg> : null}
      {/* three spellings sliding onto one stamp */}
      {S.on('13.8s') && merge < 1 ? [[1, 59, 'is_distinct(s[i], s[j])'], [2, 59, 's[i] … s[j]'], [3, 34, 's[i], s[j]']].map(([ln, col, t]) => {
        const p = pcXY(100, 240, s, ln as number, col as number);
        return <div key={ln as number} style={{position: 'absolute', left: lerp(p.x, SX - 120, merge), top: lerp(p.y, SY - 50, merge), opacity: 1 - merge, ...txt(s, 700, C.gold, true), whiteSpace: 'pre'}}>{t}</div>;
      }) : null}
      {S.on('14.6s') ? <Stamp x={SX} y={SY} faces={drop > 0 ? ['s[j]'] : ['s[i]', 's[j]']} s={30} o={S.lin('14.6s', 10)} /> : null}
      {drop > 0 && drop < 1 ? <div style={{position: 'absolute', left: SX - 160 - drop * 60, top: SY - 60 + drop * drop * 600, transform: `rotate(${-drop * 120}deg)`, opacity: 1 - drop, padding: '6px 12px', borderRadius: 6, background: '#1a1408', border: `3px solid ${C.gold}`, ...txt(30, 700, C.gold, true)}}>s[i]</div> : null}
      <Cap x={SX - 160} y={SY + 20} at="13.8s" out="15.2s" s={26} c={C.dim}>three spellings, one trigger</Cap>
      <ErrBlock x={100} y={400} w={1200} s={22} at="17.1s" msg="trigger does not cover variable i" src="        forall|i: int, j: int| 0 <= i < j < s.len() ==> s[i] != #[trigger] s[j]," caret={[8, 71]} />
      {/* s3: pushpins on a cork strip */}
      {S.on('s3') ? (
        <>
          <div style={{position: 'absolute', left: CX - 40, top: CY - 30, width: 5 * (CWd + 8) + 72, height: 150, borderRadius: 14, opacity: S.lin('s3', 10), background: 'repeating-linear-gradient(45deg, #6b4f33, #6b4f33 6px, #5f4529 6px, #5f4529 12px)', border: '3px solid #4a3620'}} />
          <Cells x={CX} y={CY} n={5} cw={CWd} o={S.lin('s3', 10)} cell={i => ({bg: '#2a2d35', bd: i === 3 && S.on('21.9s') ? C.teal : undefined})} />
        </>
      ) : null}
      {S.on('21.9s') ? (
        <Svg>
          {(() => { const x = CX + 3 * (CWd + 8) + CWd / 2, y = CY + 20 - (1 - S.ease('21.9s', 10)) * 80; return (
            <g><line x1={x} y1={y} x2={x} y2={y + 26} stroke={C.text} strokeWidth={4} /><circle cx={x} cy={y - 8} r={18} fill={C.teal} /><text x={x} y={y - 1} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.bg}>j</text></g>
          ); })()}
        </Svg>
      ) : null}
      {S.on('23.2s') ? (
        <Svg>
          {(() => {
            const ph = S.on('25.8s') ? pinI - Math.floor(pinI) : 0;
            const x = S.on('25.8s') ? CX + lerp(iCell, (iCell + 1) % 5, Math.min(1, ph * 1.4)) * (CWd + 8) + CWd / 2 : CX + 0.5 * CWd + 2 * (CWd + 8);
            const y = CY - 70 + Math.sin(S.f / 6) * 6;
            return <g opacity={S.lin('23.2s', 10)}><line x1={x} y1={y} x2={x} y2={y + 26} stroke={C.text} strokeWidth={4} /><circle cx={x} cy={y - 8} r={18} fill={C.gold} /><text x={x} y={y - 1} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.bg}>i</text></g>;
          })()}
        </Svg>
      ) : null}
      {S.on('29.3s') ? [0, 1, 2, 3, 4].map(k => <QBadge key={k} x={CX + k * (CWd + 8) + CWd / 2} y={CY + 140} s={40} o={S.lin('29.3s', 8, k * 2)} c={C.slate} />) : null}
      <Cap x={CX + 5 * (CWd + 8) + 70} y={CY + 10} at="21.9s" s={28} c={C.teal}>s[j] fixes j</Cap>
      <Cap x={CX + 5 * (CWd + 8) + 70} y={CY + 56} at="23.2s" s={28} c={C.text}>nothing fixes i: which i to try?</Cap>
      <Illus x={1590} y={150} at="s3" />
    </>
  );
};

// ---------------------------------------------------------------- F14 More parts, or more triggers
/** One switch: two terminals and a lever, open (lever up) to closed (flat). */
const Sw: React.FC<{x: number; y: number; p: number; label: string; hl?: boolean; gap?: number}> = ({x, y, p, label, hl, gap = 0}) => {
  const ang = lerp(-32, 0, p);
  const col = hl ? C.gold : C.slate;
  return (
    <g>
      <circle cx={x} cy={y} r={7} fill={col} />
      <circle cx={x + 90} cy={y} r={7} fill={col} stroke={gap ? M.bad : 'none'} strokeWidth={gap ? 4 : 0} />
      <line x1={x} y1={y} x2={x + 88 * Math.cos(ang * Math.PI / 180)} y2={y + 88 * Math.sin(ang * Math.PI / 180)} stroke={col} strokeWidth={6} strokeLinecap="round" />
      <text x={x + 45} y={y - 50} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.gold}>{label}</text>
    </g>
  );
};
const Lamp: React.FC<{x: number; y: number; on: number}> = ({x, y, on}) => (
  <g>
    <circle cx={x} cy={y} r={30} fill={on ? rgba(C.gold, 0.3 + 0.6 * on) : '#262a33'} stroke={on ? C.gold : C.slate} strokeWidth={4} style={on ? {filter: `drop-shadow(0 0 ${18 * on}px ${C.gold})`} : undefined} />
    <text x={x} y={y + 62} textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize={24} fontWeight={700} fill={C.dim}>instance</text>
  </g>
);
export const F14: React.FC = () => {
  const S = useS();
  const s = 22;
  const WY = 560;
  const allHL = S.on('9.4s');
  const cl = (k: string) => (S.on(k) ? S.ease(k, 8) : 0);
  const lampL = cl('20.6s');
  // right side
  const RY1 = 500, RY2 = 640, RL = 1760, RLY = 570;
  const lift = S.on('33.0s') ? S.ease('33.0s', 18) : 0;
  const lampR = cl('29.4s') * (1 - lift);
  const gapPulse = S.on('36.3s') ? 1 : 0;
  return (
    <>
      <H color={C.gold}>More parts, or more triggers</H>
      <Svg><line x1={960} y1={250} x2={960} y2={990} stroke={C.line} strokeWidth={2} /></Svg>
      {/* left: one trigger, three parts, in series */}
      <PCode x={100} y={250} w={820} s={s} at="s1" lines={[
        {t: '#![trigger s[i], s[j], is_even(i)]', m: 's', gold: [{a: 11, b: 34, at: '9.4s'}]},
        {t: 'assert(is_even(2));', m: 'p', at: 's2', tw: true, gold: [{a: 7, b: 17, at: '20.6s'}]},
        {t: 'assert(s[4] != s[2]);', m: 'p', bad: '16.4s', vout: '21.8s', ok: '21.8s', gold: [{a: 7, b: 11, at: '10.1s'}, {a: 15, b: 19, at: '10.1s'}]},
      ]} />
      {S.on('s1') ? (
        <Svg>
          <g opacity={S.lin('s1', 10)}>
            <path d={`M120,${WY} H220 M310,${WY} H400 M490,${WY} H580 M670,${WY} H830`} stroke={allHL ? C.gold : C.slate} strokeWidth={allHL ? 5 : 4} fill="none" />
            <Sw x={220} y={WY} p={cl('10.1s')} label="s[i]" hl={allHL} />
            <Sw x={400} y={WY} p={cl('10.1s')} label="s[j]" hl={allHL} />
            <Sw x={580} y={WY} p={lampL} label="is_even(i)" hl={allHL} />
            <Lamp x={860} y={WY} on={lampL} />
          </g>
        </Svg>
      ) : null}
      <Cap x={120} y={WY + 100} at="11.5s" out="s2" s={26} c={C.dim}>nothing mentions is_even</Cap>
      {/* right: two triggers, in parallel */}
      <PCode x={1000} y={250} w={820} s={s} at="s3" lines={[
        {t: '#![trigger a[i], b[j]]', m: 's', gold: [{a: 11, b: 21, at: '25.5s'}]},
        {t: '#![trigger a[i], c[j]]', m: 's', out: '33.0s', gold: [{a: 11, b: 21, at: '25.5s'}]},
        {t: 'assert(a[2] != c[4]);', m: 'p', ok: '31.9s', vout: '33.0s', bad: '36.3s', gold: [{a: 7, b: 11, at: '28.3s'}, {a: 15, b: 19, at: '29.4s', out: '33.0s'}]},
      ]} />
      {S.on('s3') ? (
        <Svg>
          <g opacity={S.lin('s3', 10)}>
            {(() => {
              const hl = S.on('25.5s');
              const wc = hl ? C.gold : C.slate;
              return (
                <>
                  <path d={`M1020,${RLY} H1060 V${RY1} H1100 M1190,${RY1} H1300 M1390,${RY1} H1680 V${RLY} H${RL - 30}`} stroke={wc} strokeWidth={5} fill="none" />
                  <Sw x={1100} y={RY1} p={cl('28.3s')} label="a[i]" hl={hl} />
                  <Sw x={1300} y={RY1} p={0} label="b[j]" hl={hl} gap={gapPulse} />
                  <g transform={`translate(0, ${lift * 260})`} opacity={1 - lift}>
                    <path d={`M1060,${RLY} V${RY2} H1100 M1190,${RY2} H1300 M1390,${RY2} H1680 V${RLY}`} stroke={wc} strokeWidth={5} fill="none" />
                    <Sw x={1100} y={RY2} p={cl('28.3s')} label="a[i]" hl={hl} />
                    <Sw x={1300} y={RY2} p={cl('29.4s')} label="c[j]" hl={hl} />
                  </g>
                  <Lamp x={RL} y={RLY} on={lampR} />
                </>
              );
            })()}
          </g>
        </Svg>
      ) : null}
      <Cap x={1020} y={RY2 + 90} at="36.3s" s={26} c={C.dim}>nothing mentions b</Cap>
      <Cap x={120} y={800} at="39.6s" s={32} c={C.text} wt={700}>more parts: fewer instances</Cap>
      <Cap x={1020} y={800} at="42.1s" s={32} c={C.text} wt={700}>more triggers: more instances</Cap>
      {S.on('46.6s') ? <div style={{position: 'absolute', left: 1020, top: 900, opacity: S.lin('46.6s', 8), padding: '8px 22px', borderRadius: 999, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.14), ...txt(30, 700, C.teal, true)}}>--triggers</div> : null}
      <Illus x={1590} y={150} at="s1" />
    </>
  );
};
