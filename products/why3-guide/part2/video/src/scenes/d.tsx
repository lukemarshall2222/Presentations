// Chapter 2, first half: the task, the module, the contract, the code, the pause (S0201-S0205).
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, In, T, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {W, Code, Fx, Illus} from '../series';
import {Lbl, codeGeo, MonoAt, Cup, Cells, cellX, lerp, clamp01} from './_m';
import {MS_A, MS_TRACE, MS_SUM, MS_MAX, MS_CAP} from '../model';

// ---------------------------------------------------------------- S0201 The task
const U = 40, BASE = 840;
const BX = (k: number) => 220 + k * 110;
const CX = (k: number) => 1000 + k * 175;
export const S0201: React.FC = () => {
  const S = useS();
  const pour = S.ease('pour', 60, 4);
  const melt = S.ease('pour', 30, 0);
  const poured = pour * MS_SUM;
  return (
    <>
      <H color={C.blue}>Sum and maximum</H>
      <Lbl at={0} x={190} y={430} s={40} mono c={C.blue} wt={700}>a</Lbl>
      <Lbl at={0} x={260} y={436} s={32} mono c={C.dim}>N = 4</Lbl>
      <Svg>
        {MS_A.map((v, k) => (
          <g key={k} opacity={1 - 0.6 * melt}>
            <rect x={BX(k)} y={BASE - v * U} width={80} height={v * U} rx={8} fill={rgba(C.blue, 0.75 * (1 - melt))} stroke={rgba(C.blue, 0.8)} strokeWidth={3} strokeDasharray={melt > 0 ? '8 6' : undefined} />
            <text x={BX(k) + 40} y={BASE - v * U - 14} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={32}>{v}</text>
          </g>
        ))}
        <line x1={190} y1={BASE} x2={660} y2={BASE} stroke={C.line} strokeWidth={4} />
        {S.on('max') ? <rect x={BX(1) - 12} y={BASE - 7 * U - 60} width={104} height={7 * U + 72} rx={16} fill="none" stroke={C.gold} strokeWidth={5} opacity={S.lin('max', 10) * (1 - melt)} /> : null}
        {S.on('atmost') ? [0, 1, 2, 3].map(k => (
          <g key={k} opacity={S.lin('atmost', 10, k * 4)}>
            <Cup x={CX(k)} base={BASE} w={130} h={MS_MAX * U} fill={clamp01((poured - k * MS_MAX) / MS_MAX) * MS_MAX * U} label={`${MS_MAX}`} />
          </g>
        )) : null}
        {S.on('pour', 4) && pour < 1 ? <path d={`M${BX(1) + 40},${BASE - 40} Q800,${420} ${CX(Math.min(3, Math.floor(poured / MS_MAX))) + 65},${BASE - MS_MAX * U - 20}`} fill="none" stroke={rgba(C.teal, 0.6)} strokeWidth={10} strokeLinecap="round" opacity={S.lin('pour', 8, 4)} /> : null}
      </Svg>
      <Lbl at="max" d={40} x={150} y={900} w={600} s={26} c={C.dim}>given: N ≥ 0, every element ≥ 0</Lbl>
      <Lbl at="atmost" x={1000} y={300} w={700} s={44} c={C.text} wt={800}>sum ≤ N × max</Lbl>
      <Lbl at="ntimes" d={10} x={1000} y={370} w={700} s={26} c={C.dim}>N cups, each as tall as the max</Lbl>
      <Lbl at="pour" d={66} x={1000} y={900} w={700} s={32} c={W.proved} wt={700}>{`${MS_SUM} ≤ 4 × ${MS_MAX} = ${MS_CAP}: no spill`}</Lbl>
      <Illus x={1600} y={260} />
    </>
  );
};

// ---------------------------------------------------------------- S0202 A module and its imports
const MOD = `module MaxAndSum
  use int.Int
  use ref.Ref
  use array.Array

  let max_sum (a: array int) (n: int) : (int, int) = ...`;
const MG = codeGeo(100, 260, 28, true);
const RAIL_Y = 720;
const TAGS = [
  {at: 'int', t: 'int.Int', l: <>integer arithmetic</>, x: 200},
  {at: 'ref', t: 'ref.Ref', l: <>type <b style={{fontFamily: MONO}}>ref 'a</b>: a mutable cell</>, x: 760},
  {at: 'array', t: 'array.Array', l: <>type <b style={{fontFamily: MONO}}>array 'a</b>: indexing <b style={{fontFamily: MONO}}>a[i]</b>, <b style={{fontFamily: MONO}}>length</b></>, x: 1320},
];
export const S0202: React.FC = () => {
  const S = useS();
  const hl = S.on('redundant') ? [6] : S.on('let') ? [6] : S.on('array') ? [4] : S.on('ref') ? [3] : S.on('int') ? [2] : [];
  return (
    <>
      <H color={C.blue}>A module and its imports</H>
      <Code code={MOD} size={28} title="max_sum.mlw" hl={hl} hlColor={S.on('redundant') ? C.amber : C.teal} w={1100} style={{position: 'absolute', left: 100, top: 260}} />
      <In at="redundant" x={MG.colX(30)} y={MG.lineY(6) + 64} w={640}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 3, height: 34, background: C.amber}} />
          <T s={28} c={C.amber} w={700}><span style={{fontFamily: MONO}}>n</span> = length a, kept to match the task</T>
        </div>
      </In>
      <div style={{position: 'absolute', left: 100, top: RAIL_Y, width: 1720, height: 16, borderRadius: 8, background: `linear-gradient(180deg, ${C.slate}, ${C.line})`, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 100, top: RAIL_Y - 46, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>module MaxAndSum</div>
      {TAGS.map(tg => {
        if (!S.on(tg.at)) return null;
        const p = S.sp(tg.at, 0, {damping: 10});
        const u = S.ease(tg.at, 16, 14);
        return (
          <div key={tg.at} style={{position: 'absolute', left: tg.x, top: RAIL_Y - 20, transform: `translateY(${(1 - p) * -180}px)`, opacity: Math.min(1, p * 2)}}>
            <div style={{width: 30, height: 30, marginLeft: 30, borderRadius: '50%', border: `6px solid ${C.gold}`, boxSizing: 'border-box'}} />
            <div style={{marginTop: -4, padding: '8px 20px', borderRadius: 12, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 30, fontWeight: 700, display: 'inline-block'}}>{tg.t}</div>
            <div style={{marginTop: 10, width: 420, padding: '12px 18px', borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 26, color: C.text,
              transform: `scaleY(${u})`, transformOrigin: '50% 0', opacity: u}}>{tg.l}</div>
          </div>
        );
      })}
      <Lbl at="let" x={1240} y={MG.lineY(6) - 4} w={560} s={26} c={C.teal}>a function: <span style={{fontFamily: MONO}}>let</span>, two arguments, a pair back</Lbl>
      <Illus x={1606} y={RAIL_Y - 56} at="int" />
    </>
  );
};

// ---------------------------------------------------------------- S0203 The contract
const ZW = '​';
const CONTRACT = `let max_sum (a: array int) (n: int) : (int, int)
  requires { n = length a }
  requires { forall i. 0 <= i < n -> a[i] >= 0 }
${ZW}
= ... expression ...`;
const KS = 28;
const KG = codeGeo(100, 260, KS);
const kw = (t: string, c = W.kw) => <span style={{color: c, fontWeight: 700}}>{t}</span>;
export const S0203: React.FC = () => {
  const S = useS();
  const m = S.ease('brief', 26);
  const fall = S.ease('brief', 18);
  const col = (c: number) => KG.colX(c);
  const y4 = KG.lineY(4);
  const sleeve = S.ease('pre', 24);
  const hl = S.on('brief') ? [4] : S.on('ens') ? [4] : S.on('bounds') ? [2] : [];
  return (
    <>
      <H color={C.blue}>The contract</H>
      <Code code={CONTRACT} size={KS} hl={hl} hlColor={C.teal} w={1060} style={{position: 'absolute', left: 100, top: 260}} />
      {/* line 4: the ensures clause, which re-forms into the returns clause */}
      <MonoAt x={col(0)} y={y4} s={KS} o={1 - m}>{'  '}{kw('ensures', W.spec)}{'  { '}</MonoAt>
      <MonoAt x={col(0)} y={y4} s={KS} o={m}>{'  '}{kw('returns', W.spec)}{' { '}</MonoAt>
      <MonoAt x={col(13)} y={y4 + fall * 60} s={KS} o={1 - fall}>{kw('let')}{' (sum, max) = '}{kw('result')}{' '}{kw('in')}</MonoAt>
      <MonoAt x={col(12)} y={y4} s={KS} o={S.lin('brief', 12, 12)}>{'sum, max ->'}</MonoAt>
      <MonoAt x={lerp(col(40), col(24), m)} y={y4} s={KS}>{'sum <= n * max }'}</MonoAt>
      {/* the sleeve */}
      {S.on('pre') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('pre', 10)}}>
          <div style={{position: 'absolute', left: 960 - 800 * sleeve, top: 630, width: 1600 * sleeve, height: 210, borderRadius: 105, background: `linear-gradient(180deg, ${rgba(C.slate, 0.22)}, ${rgba(C.slate, 0.08)})`, border: `3px solid ${rgba(C.slate, 0.6)}`}} />
          <div style={{position: 'absolute', left: 760, top: 650, width: 400, height: 170, borderRadius: 18, background: '#3a4060', border: `3px solid ${C.slate}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: C.text}}>... expression ...</div>
            <div style={{marginTop: 14, fontFamily: MONO, fontSize: 26, color: C.gold, border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 8, padding: '0 10px'}}>a[i]</div>
          </div>
          {[{x: 200, k: 'requires', ls: ['n = length a', 'every a[i] ≥ 0'], at: 'pre'}, {x: 1220, k: 'ensures', ls: ['sum ≤ n × max'], at: 'ens'}].map(cf => (
            <div key={cf.k} style={{position: 'absolute', left: cf.x, top: 640, width: 500, height: 190, borderRadius: 26, background: rgba(W.spec, S.on(cf.at) ? 0.18 : 0.06), border: `3px solid ${rgba(W.spec, S.on(cf.at) ? 0.9 : 0.4)}`,
              padding: '18px 26px', boxSizing: 'border-box', color: C.text, transform: `scaleX(${sleeve})`, transformOrigin: cf.x < 960 ? '100% 50%' : '0 50%'}}>
              <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: W.spec}}>{cf.k}</div>
              {cf.ls.map(l => <div key={l} style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, marginTop: 6}}>{l}</div>)}
            </div>
          ))}
        </div>
      ) : null}
      <Svg>
        {S.on('bounds') ? <path d="M404,722 C470,900 860,900 960,792" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 9" opacity={0.75 * S.lin('bounds', 12)} /> : null}
      </Svg>
      <Lbl at="bounds" d={8} x={560} y={884} w={400} s={24} c={C.gold}>bounds checks need it</Lbl>
      <Lbl at="pre" d={20} x={100} y={940} w={1720} s={28} c={C.dim} center>a Hoare triple: precondition · program · postcondition</Lbl>
      <Illus x={1606} y={578} at="pre" />
    </>
  );
};

// ---------------------------------------------------------------- S0204 The code
const BODY = `= let sum = ref 0 in
  let max = ref 0 in
  for i = 0 to n - 1 do
    if !max < a[i] then max := a[i];
    sum := !sum + a[i]
  done;
  !sum, !max`;
const AX = 1000, AY = 360, AS = 130, AG = 16;
const ax = cellX(AX, AS, AG);
export const S0204: React.FC = () => {
  const S = useS();
  const t0 = S.at('loop'), len = (S.at('bang') - t0) / 4.4;
  const stepE = (k: number) => interpolate(S.f, [t0 + (k + 0.4) * len, t0 + (k + 0.4) * len + 14], [0, 1], CL);
  const i = [0, 1, 2, 3].reduce((a, k) => a + stepE(k), 0);
  const done = Math.floor(i + 1e-6);
  const [, sum, max] = MS_TRACE[done];
  const caretX = AX + AS / 2 + i * (AS + AG);
  const inLoop = S.on('loop') && !S.on('bang');
  const hl = S.on('result') ? [7] : S.on('colon') ? [4, 5] : S.on('bang') ? [4, 5, 7] : inLoop ? [3, 4, 5] : [1, 2];
  const tintU = (i * (AS + AG)) / (4 * (AS + AG));
  const pulse = (k: string) => S.on(k) ? Math.sin(Math.PI * S.lin(k, 18)) : 0;
  const box = (x: number, name: string, v: number, c: string) => (
    <div style={{position: 'absolute', left: x, top: 640, width: 230, height: 140, borderRadius: 16, background: C.panel2, border: `3px solid ${c}`, color: C.text}}>
      <div style={{position: 'absolute', left: 16, top: 8, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: c}}>{name}</div>
      <div style={{position: 'absolute', left: 0, width: 230, top: 44, textAlign: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>{v}</div>
      <div style={{position: 'absolute', right: -20, top: -24, padding: '0 10px', borderRadius: 10, background: C.gold, color: C.bg, fontFamily: MONO, fontSize: 32, fontWeight: 700, opacity: pulse('bang'), transform: `scale(${0.8 + 0.4 * pulse('bang')})`}}>!</div>
      <div style={{position: 'absolute', right: -20, bottom: -24, padding: '0 10px', borderRadius: 10, background: C.teal, color: C.bg, fontFamily: MONO, fontSize: 32, fontWeight: 700, opacity: pulse('colon'), transform: `scale(${0.8 + 0.4 * pulse('colon')})`}}>:=</div>
    </div>
  );
  return (
    <>
      <H color={C.blue}>The code</H>
      <Code code={BODY} size={28} hl={hl} hlColor={C.teal} w={760} style={{position: 'absolute', left: 100, top: 320}} />
      <Fx x={AX - 10} y={AY - 50} w={4 * (AS + AG) + 4} h={AS + 60} effects={[linearGradientTint({start: [Math.max(0, tintU - 0.07), 0.5], end: [tintU + 0.012, 0.5], startColor: W.proved, endColor: '#ffffff', amount: 0.8})]}>
        <Cells x={10} y={50} vals={MS_A.map(() => '')} idx={false} size={AS} gap={AG} c={C.slate} s={56} cellStyle={() => ({background: '#d9deef', border: '3px solid #ffffff'})} />
      </Fx>
      <Cells x={AX} y={AY} vals={MS_A} size={AS} gap={AG} c={C.slate} s={56} cellStyle={() => ({background: 'transparent', border: '3px solid transparent', color: '#141a33'})} />
      <div style={{position: 'absolute', left: AX - 80, top: AY + 34, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.blue}}>a</div>
      {S.on('loop') && done < 4 ? (
        <div style={{position: 'absolute', left: caretX - 22, top: AY + AS + 14, opacity: S.lin('loop', 10), textAlign: 'center', width: 44}}>
          <div style={{width: 0, height: 0, margin: '0 auto', borderLeft: '18px solid transparent', borderRight: '18px solid transparent', borderBottom: `26px solid ${W.proved}`}} />
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: W.proved}}>i</div>
        </div>
      ) : null}
      {box(AX, 'sum', sum, C.gold)}
      {box(AX + 300, 'max', max, C.teal)}
      {S.on('result') ? (
        <div style={{position: 'absolute', left: AX, top: lerp(700, 850, S.ease('result', 20)), width: 530, textAlign: 'center', fontFamily: MONO, fontSize: 60, fontWeight: 700, color: W.proved, opacity: S.lin('result', 12)}}>{`(${MS_SUM}, ${MS_MAX})`}</div>
      ) : null}
      <Illus x={AX + 600} y={AY - 90} at="loop" />
    </>
  );
};

// ---------------------------------------------------------------- S0205 Pause: what stays true?
const SLOT = `for i = 0 to n - 1 do
  invariant { ? }
  if !max < a[i] then max := a[i];
  sum := !sum + a[i]
done;`;
const PG = codeGeo(140, 320, 34);
export const S0205: React.FC = () => {
  const S = useS();
  const labs = [['start', 'true at the start'], ['kept', 'kept each round'], ['end', 'strong enough at the end']];
  return (
    <>
      <H color={C.blue}>What stays true?</H>
      <Code code={SLOT} size={34} hl={S.on('inv') ? [2] : []} hlColor={C.amber} w={900} style={{position: 'absolute', left: 140, top: 320}} />
      {S.on('inv') ? <div style={{position: 'absolute', left: PG.colX(2) - 8, top: PG.lineY(2) - 4, width: PG.cw * 15 + 16, height: PG.lh + 8, borderRadius: 10, border: `3px solid ${C.amber}`,
        boxShadow: `0 0 26px ${rgba(C.amber, 0.7)}`, opacity: S.lin('inv', 12)}} /> : null}
      <Svg>
        {labs.map(([k], j) => S.on(k) ? <path key={k} d={`M${PG.colX(17) + 10},${PG.lineY(2) + 24} L1046,${PG.lineY(2) + 24} C${1110},${PG.lineY(2) + 24} ${1090},${410 + j * 110} ${1164},${410 + j * 110}`} fill="none" stroke={rgba(C.amber, 0.6)} strokeWidth={3} opacity={S.lin(k, 10)} /> : null)}
      </Svg>
      {labs.map(([k, t], j) => (
        <In key={k} at={k} x={1170} y={380 + j * 110} w={460}>
          <div style={{padding: '8px 18px', borderRadius: 12, background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.6)}`, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>{t}</div>
        </In>
      ))}
      <In at="q" x={140} y={680} w={1000}>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.35}}>
          Which fact about <span style={{fontFamily: MONO, color: C.gold}}>sum</span>, <span style={{fontFamily: MONO, color: C.gold}}>i</span> and <span style={{fontFamily: MONO, color: C.gold}}>max</span> gives <b>sum ≤ n × max</b> when the loop ends?
        </div>
      </In>
      <Illus x={140} y={280} t="placeholder: illustration" at="inv" />
      <Ring x={1650} y={800} />
    </>
  );
};
