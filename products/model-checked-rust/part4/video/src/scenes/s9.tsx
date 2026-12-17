// Scenes for section 9: Coverage (S9-1 routing diagram, S9-2 coordinates on characters, S9-3 the cloud pulled back, S9-4 the grade).
import React from 'react';
import {lut} from '@remotion/effects/lut';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {CodeCard, Stamp, Mark, paintRust} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, Shell, Mono, Cloud, Transport, NumCode, ncGeom, COV, REGIONS, Note, mix, clamp01} from '../motifs';

const CODE = {x: 100, y: 140, w: 520, s: 24};
const EST = COV.slice(0, 23);
const HARN = COV.slice(24);
const G = ncGeom(CODE.x, CODE.y, CODE.s);

/** Underline spans of a region [l1, c1, l2, c2] (end column exclusive) on the code panel. */
const spans = (r: [number, number, number, number]) => {
  const out: {l: number; a: number; b: number}[] = [];
  for (let l = r[0]; l <= r[2]; l++) {
    const t = EST[l - 1] || '';
    const first = Math.max(1, t.search(/\S/) + 1);
    const a = l === r[0] ? r[1] : first;
    const b = l === r[2] ? r[3] : t.length + 1;
    if (b > a) out.push({l, a, b});
  }
  return out;
};
const Under: React.FC<{r: [number, number, number, number]; c: string; p?: number; glow?: number}> = ({r, c, p = 1, glow = 0}) => (
  <>
    {spans(r).map((q, i) => (
      <div key={i} style={{position: 'absolute', left: G.col(q.a), top: G.line(q.l) + G.lh - 7, width: (q.b - q.a) * G.cw * p, height: 4, borderRadius: 2, background: c, boxShadow: glow ? `0 0 ${10 * glow}px ${c}` : undefined}} />
    ))}
  </>
);
const regTxt = (r: number[], cov = true) => ` * ${r[0]}:${r[1]} - ${r[2]}:${r[3]} ${cov ? 'COVERED' : 'UNCOVERED'}`;

// ---------------------------------------------------------------- S9-1 · A green that may not mean much
const OUTS = [1, 3, 4, 5, 7, 9];
export const F22: React.FC = () => {
  const S = useS();
  const needle = S.on('0.80s') ? S.ease('0.80s', 12) * (1 - 0.6 * S.lin('0.80s', 20, 40)) : 0;
  const flow = S.on('23.28s') ? S.ease('23.28s', 30) : 0;
  const grow = S.on('27.20s') ? S.ease('27.20s', 16) : 0;
  const IN = {x: 760, y: 680};
  const BR = [{y: 560, t: 'x < 256'}, {y: 680, t: 'x < 1024'}, {y: 800, t: 'else'}];
  const OX = 1360, OY = (i: number) => 520 + i * 58;
  const pulse = S.on('29.76s') ? Math.sin(Math.PI * S.lin('29.76s', 20)) : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 1572, top: 40}}><Transport x={0} y={0} sc={0.5} m={needle} /></div>
      <NumCode {...CODE} lines={EST} mode={() => C.blue} hl={[{line: 2, at: '5.00s', until: '10.80s'}, {line: 12, at: '10.80s', until: '13.56s'}, {line: 2, at: '19.96s', c: C.green}]} />
      <Note at="10.80s" x={630} y={G.line(12) - 2} c={C.dim} s={22}>was a panic</Note>
      <CodeCard x={700} y={150} w={600} s={26} gut title="verify_success" lines={HARN.map((t, i) => ({t, m: 'h' as const}))} hl={[{at: '13.56s', a: 5, b: 5, c: C.gold, until: '18.64s'}, {at: '18.64s', a: 7, b: 7, c: C.text}]} />
      <div style={{position: 'absolute', left: 1330, top: 330, transform: `scale(${1 + 0.06 * pulse})`, transformOrigin: 'left center'}}><Stamp x={0} y={0} ok at="19.96s" s={28} /></div>

      {/* the function as a routing diagram */}
      {S.on('s2') ? <Illus x={1660} y={600} /> : null}
      <Svg style={{opacity: S.on('s2') ? S.lin('s2', 12) : 0}}>
        {BR.map((b, bi) => (
          <g key={bi}>
            <path d={`M${IN.x},${IN.y} C${IN.x + 120},${IN.y} ${1000 - 120},${b.y} 1000,${b.y}`} fill="none" stroke={flow > 0 ? C.violet : C.slate} strokeWidth={6} opacity={0.4 + 0.6 * flow} />
            {[0, 1].map(k => {
              const oi = bi * 2 + k;
              return <path key={k} d={`M1000,${b.y} C1150,${b.y} ${OX - 150},${OY(oi)} ${OX - 26},${OY(oi)}`} fill="none" stroke={flow > 0 ? C.violet : C.slate} strokeWidth={5} opacity={0.4 + 0.6 * flow} />;
            })}
            <text x={1012} y={b.y - 14} fill={C.dim} fontFamily={MONO} fontSize={22}>{b.t}</text>
          </g>
        ))}
        {grow > 0 ? <path d={`M1000,${BR[2].y} C1150,${BR[2].y} ${OX - 150},${OY(6) + 20} ${mix(1000, OX - 26, grow)},${OY(6) + 20}`} fill="none" stroke={C.slate} strokeWidth={5} strokeDasharray="12 10" /> : null}
        <circle cx={IN.x} cy={IN.y} r={18} fill={flow > 0 ? C.violet : C.slate} />
        {OUTS.map((o, i) => (
          <g key={o}>
            <circle cx={OX} cy={OY(i)} r={24} fill={flow > 0.6 ? rgba(C.violet, 0.35) : '#1f232b'} stroke={flow > 0.6 ? C.violet : C.slate} strokeWidth={4} />
            <text x={OX} y={OY(i) + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26}>{o}</text>
          </g>
        ))}
        {grow >= 1 ? <circle cx={OX} cy={OY(6) + 20} r={24} fill="#1f232b" stroke={C.slate} strokeWidth={4} strokeDasharray="6 6" /> : null}
      </Svg>
      {S.on('s2') ? <div style={{position: 'absolute', left: IN.x - 60, top: IN.y + 26, fontFamily: MONO, fontSize: 22, color: C.violet, opacity: S.lin('s2', 12)}}>x: input</div> : null}
      {S.on('23.28s') ? <div style={{position: 'absolute', left: OX + 40, top: OY(0) - 18, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.violet, opacity: S.lin('23.28s', 10, 20)}}>all six reached</div> : null}
      {grow >= 1 ? <div style={{position: 'absolute', left: OX + 40, top: OY(6) + 2, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>a new branch, for example</div> : null}
      <Mark x={OX - 27} y={OY(6) - 7} s={54} kind="q" at="31.68s" />
      <Shell x={700} y={918} s={24} at="34.16s" parts={[{t: 'cargo kani --coverage ', at: '34.16s'}, {t: '-Z source-coverage', at: '34.16s', d: 18, c: C.orange, lock: true}, {t: ' --harness ', at: '34.16s', d: 34}, {t: 'verify_success', at: '34.16s', d: 42, ul: '40.56s', hc: C.teal}]} />
    </>
  );
};

// ---------------------------------------------------------------- S9-2 · Reading the coverage report
export const F23: React.FC = () => {
  const S = useS();
  const RX = 700, R0 = 320, RH = 33;
  const guideL = S.on('16.04s') ? 20 : 5, guideC = S.on('17.04s') ? 21 : S.on('16.04s') ? 20 : 12;
  const hG = S.on('9.44s') ? S.ease('9.44s', 12) : 0, vG = S.on('9.84s') ? S.ease('9.84s', 12) : 0;
  const lift = S.on('15.12s') ? S.ease('15.12s', 12) : 0;
  const nine = S.on('20.40s') ? S.lin('20.40s', 8) : 0;
  const glow = S.on('23.12s') ? Math.sin(Math.PI * S.lin('23.12s', 36)) : 0;
  const gy = G.line(guideL) + G.lh / 2;
  return (
    <>
      <NumCode {...CODE} lines={EST} mode={() => C.blue} lineNode={(l, t) => l === 20 && nine > 0 ? <>{paintRust(t.slice(0, 19), 'a')}<span style={{background: rgba(C.gold, 0.5 * nine), color: C.text, fontWeight: 800}}>9</span>{paintRust(t.slice(20), 'b')}</> : paintRust(t || ' ', 'l' + l)} />
      {/* column numbers along the top */}
      {S.on('s2') ? [1, 5, 10, 15, 20, 25].map(c => <div key={c} style={{position: 'absolute', left: G.col(c), top: CODE.y - 30, width: G.cw, textAlign: 'center', fontFamily: MONO, fontSize: 20, color: C.dim, opacity: S.lin('s2', 10)}}>{c}</div>) : null}
      {/* the guides */}
      {hG > 0 ? <div style={{position: 'absolute', left: CODE.x + 6, top: gy - 1, width: (G.col(guideC) - CODE.x - 6) * hG, height: 3, background: C.gold, opacity: 0.85}} /> : null}
      {vG > 0 ? <div style={{position: 'absolute', left: G.col(guideC) - 1, top: CODE.y - 4, width: 3, height: (gy - CODE.y + 4) * vG, background: C.gold, opacity: 0.85}} /> : null}
      {S.on('16.04s') ? <div style={{position: 'absolute', left: G.col(20) - 1, top: CODE.y - 4, width: 3, height: gy - CODE.y + 4, background: rgba(C.gold, 0.5)}} /> : null}
      {/* covered spans underlined */}
      {REGIONS.map((r, i) => S.on('12.56s', i * 3) ? <Under key={i} r={r} c={C.green} p={S.ease('12.56s', 8, i * 3)} glow={glow} /> : null)}

      {/* the report */}
      {S.on('0.40s') ? <><Mono x={RX} y={140} s={22} c={C.green} w={700}> ** 0 of 2 failed</Mono><Mono x={RX} y={172} s={22} c={C.green} w={700}>VERIFICATION:- SUCCESSFUL</Mono></> : null}
      {S.on('2.64s') ? <Mono x={RX} y={226} s={26} c={C.text} w={700} style={{opacity: S.lin('2.64s', 8)}}>Source-based code coverage results:</Mono> : null}
      {S.on('5.68s') ? <Mono x={RX} y={R0 - 40} s={24} c={C.blue} w={700} style={{opacity: S.lin('5.68s', 8)}}>src/lib.rs (estimate_size)</Mono> : null}
      {REGIONS.map((r, i) => {
        if (!S.on('4.32s', i * 2)) return null;
        const isIt = i === 10;
        return <Mono key={i} x={RX + (isIt ? 30 * lift : 0)} y={R0 + i * RH} s={24} c="#c9ced8" style={{opacity: S.lin('4.32s', 6, i * 2), background: isIt ? rgba(C.gold, 0.2 * lift) : undefined, transform: isIt ? `scale(${1 + 0.15 * lift})` : undefined, transformOrigin: 'left center', borderRadius: 6}}>{regTxt(r).replace(' COVERED', ' ')}<span style={{color: C.green, fontWeight: 700}}>COVERED</span></Mono>;
      })}
      {S.on('5.68s') ? <Mono x={RX} y={R0 + 12 * RH + 14} s={24} c={C.teal} w={700} style={{opacity: S.lin('5.68s', 8)}}>src/lib.rs (verify_success)</Mono> : null}
      {S.on('5.68s') ? <Mono x={RX} y={R0 + 13 * RH + 18} s={24} c="#c9ced8" style={{opacity: S.lin('5.68s', 8)}}> * 27:1 - 32:2 <span style={{color: C.green, fontWeight: 700}}>COVERED</span></Mono> : null}
      {S.on('20.40s') ? <div style={{position: 'absolute', left: RX + 470, top: R0 + 10 * RH - 4, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold, opacity: nine}}>⇒ the 9 in return 9;</div> : null}
      {S.on('26.24s') ? <Mono x={RX} y={R0 + 15 * RH + 20} s={22} c={C.dim} style={{opacity: S.lin('26.24s', 8)}}>[info] Coverage results saved to …/target/kani/…/kanicov_…</Mono> : null}
      {S.on('s2') ? <Illus x={RX} y={930} t="illustration: guides and underlines" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S9-3 · Pause: narrow the assumption
export const F24: React.FC = () => {
  const S = useS();
  const from = '4096', to = '2048';
  const ks = [0, 1, 2, 3].map(k => S.on('2.96s', k * 5));
  const num = from.split('').map((c, k) => ks[k] ? to[k] : c).join('');
  const edge = S.on('2.96s') ? mix(1, 0.5, S.ease('2.96s', 26)) : 1;
  const NL = {x: 200, y: 660, w: 1300};
  const lit = S.on('0.56s') ? S.lin('0.56s', 8) : 0;
  return (
    <>
      <In at={0} x={100} y={150} w={1000} from="fade">
        <div style={{boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: '14px 0'}}>
          {HARN.map((t, i) => (
            <div key={i} style={{position: 'relative', height: 46, display: 'flex', alignItems: 'center', paddingLeft: 40, background: i === 4 ? rgba(C.gold, 0.16 * lit) : undefined}}>
              <div style={{position: 'absolute', left: 12, top: 7, width: 7, height: 32, borderRadius: 3, background: C.teal}} />
              <span style={{fontFamily: MONO, fontSize: 32, whiteSpace: 'pre', color: C.text}}>{i === 4 ? <>{paintRust('    kani::assume(x < ', 'a')}<span style={{color: '#f2c38b', fontWeight: 700}}>{num}</span>);</> : paintRust(t, 'h' + i)}</span>
            </div>
          ))}
        </div>
      </In>
      <Ring x={1760} y={160} />
      {/* the cloud on its number line */}
      {S.on('s1') ? (
        <>
          <Svg style={{opacity: S.lin('s1', 10)}}>
            <Cloud x={NL.x} y={NL.y - 110} w={NL.w * edge} h={90} n={120} seed="nar" r={6} drift={false} />
            <line x1={NL.x} y1={NL.y} x2={NL.x + NL.w} y2={NL.y} stroke={C.line} strokeWidth={5} />
            <line x1={NL.x + NL.w * edge} y1={NL.y - 120} x2={NL.x + NL.w * edge} y2={NL.y + 12} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
            <text x={NL.x} y={NL.y + 44} fill={C.dim} fontFamily={MONO} fontSize={28}>0</text>
            <text x={NL.x + NL.w * edge} y={NL.y + 44} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={30} textAnchor="middle">{num}</text>
            {edge < 1 ? <text x={NL.x + NL.w} y={NL.y + 44} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">4096</text> : null}
          </Svg>
          <Illus x={NL.x + NL.w + 40} y={NL.y - 20} />
        </>
      ) : null}
      <In at="8.16s" x={100} y={780} w={1400} from="fade">
        <div style={{display: 'inline-block', padding: '16px 28px', borderRadius: 16, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.1)}}>
          <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text}}>Will verification still pass?</div>
          <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text, marginTop: 6, opacity: S.on('9.44s') ? S.lin('9.44s', 8) : 0}}>Which region won't be reached?</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S9-4 · Same green, one region dark
// the grade: every green (hue ~95°–160°) to its own grey; amber, lilac, blue, teal and red kept
const makeGreyLut = () => {
  const N = 33;
  const lines = ['TITLE "greens to grey"', `LUT_3D_SIZE ${N}`, ''];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const c = [r / (N - 1), g / (N - 1), b / (N - 1)];
    const mx = Math.max(...c), mn = Math.min(...c), d = mx - mn;
    let hue = 0;
    if (d > 1e-6) {
      if (mx === c[0]) hue = 60 * (((c[1] - c[2]) / d) % 6);
      else if (mx === c[1]) hue = 60 * ((c[2] - c[0]) / d + 2);
      else hue = 60 * ((c[0] - c[1]) / d + 4);
    }
    if (hue < 0) hue += 360;
    const sat = mx > 0 ? d / mx : 0;
    const hw = hue >= 95 && hue <= 158 ? 1 : hue > 158 && hue < 166 ? (166 - hue) / 8 : hue > 85 && hue < 95 ? (hue - 85) / 10 : 0;
    const w = hw * clamp01((sat - 0.08) / 0.12);
    const y = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
    const out = c.map(v => v + (y - v) * w);
    lines.push(out.map(v => clamp01(v).toFixed(4)).join(' '));
  }
  return lines.join('\n');
};
const GREY_LUT = makeGreyLut();
const F25Body: React.FC<{dimmed: number}> = ({dimmed}) => {
  const S = useS();
  const RX = 700, R0 = 320, RH = 34;
  const ch = S.on('6.88s') ? S.lin('6.88s', 8) : 0;
  const pastLine = S.on('16.08s') ? S.ease('16.08s', 20) : 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - 0.55 * dimmed}}>
      <NumCode {...CODE} lines={EST} mode={() => C.blue} lineNode={(l, t) => l === 20 && ch > 0.5 ? <>{paintRust(t.slice(0, 19), 'a')}<span style={{color: C.amber, fontWeight: 800}}>9</span>{paintRust(t.slice(20), 'b')}</> : paintRust(t || ' ', 'l' + l)} />
      {REGIONS.map((r, i) => <Under key={i} r={r} c={i === 10 && ch > 0.5 ? C.amber : C.green} />)}
      <Stamp x={RX} y={140} ok at="1.20s" s={28} />
      {S.on('3.92s') ? <Mono x={RX} y={230} s={23} c={C.text} w={700} style={{opacity: S.lin('3.92s', 8)}}>Complete - 1 successfully verified harnesses, 0 failures, 1 total.</Mono> : null}
      {S.on('s2') ? REGIONS.map((r, i) => {
        const unc = i === 10 && ch > 0;
        return <Mono key={i} x={RX} y={R0 + i * RH} s={24} c="#c9ced8" style={{opacity: S.lin('s2', 8), background: unc ? rgba(C.amber, 0.16 * ch) : undefined, borderRadius: 6}}>{regTxt(r, !unc).replace(unc ? ' UNCOVERED' : ' COVERED', ' ')}<span style={{color: unc ? C.amber : C.green, fontWeight: 700}}>{unc ? 'UNCOVERED' : 'COVERED'}</span></Mono>;
      }) : null}
      {/* the cloud stops at 2048 */}
      {S.on('s3') ? (
        <Svg style={{opacity: S.lin('s3', 10)}}>
          <Cloud x={RX} y={790} w={520} h={70} n={70} seed="c25" r={5} drift={false} />
          <line x1={RX} y1={880} x2={RX + 1040} y2={880} stroke={C.line} strokeWidth={4} />
          <line x1={RX + 520} y1={780} x2={RX + 520} y2={890} stroke={C.gold} strokeWidth={5} />
          <text x={RX} y={920} fill={C.dim} fontFamily={MONO} fontSize={24}>0</text>
          <text x={RX + 520} y={920} fill={C.gold} fontFamily={MONO} fontSize={24} fontWeight={700} textAnchor="middle">2048</text>
          <text x={RX + 1040} y={920} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">4096</text>
          {pastLine > 0 ? <line x1={RX + 520} y1={780} x2={mix(RX + 520, G.col(14), pastLine)} y2={mix(780, G.line(19) + G.lh, pastLine)} stroke={C.slate} strokeWidth={3} strokeDasharray="4 8" /> : null}
          {pastLine > 0 ? <rect x={G.col(9) - 6} y={G.line(18) + 2} width={G.cw * 14} height={G.lh * 3 - 4} rx={8} fill="none" stroke={rgba(C.slate, 0.8 * pastLine)} strokeWidth={3} strokeDasharray="8 6" /> : null}
        </Svg>
      ) : null}
      {S.on('s3') ? <Illus x={RX + 600} y={940} /> : null}
    </div>
  );
};
export const F25: React.FC = () => {
  const S = useS();
  const gIn = S.on('11.28s') ? S.ease('11.28s', 14) : 0;
  const gOut = S.on('19.48s') ? S.ease('19.48s', 30) : 0;
  const grade = gIn * (1 - gOut);
  const dimmed = S.on('23.08s') ? S.lin('23.08s', 14) : 0;
  const q = S.on('11.28s') ? S.lin('11.28s', 10) : 0;
  return (
    <>
      <F25Body dimmed={dimmed} />
      {grade > 0.001 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: grade}}>
          <Fx x={0} y={0} w={1920} h={1080} effects={[lut({content: GREY_LUT})]}>
            <div style={{position: 'absolute', inset: 0, background: C.bg}} />
            <F25Body dimmed={dimmed} />
          </Fx>
        </div>
      ) : null}
      {q > 0 ? <div style={{position: 'absolute', left: G.col(20) - 13, top: G.line(20) - 40, opacity: q}}><Mark x={0} y={0} s={40} kind="q" at="11.28s" /></div> : null}
    </>
  );
};
void T; void Cap;
