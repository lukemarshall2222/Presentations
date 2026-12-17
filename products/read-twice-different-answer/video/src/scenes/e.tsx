// Chapter 4, proof: 8-1 (where proof thins out), 8-2 (inside the protected body). Chapter 5, close: 9-1 (the watershed).
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap, ly, geo, panelH} from '../pat';
import {Basin, Channel, Field, Parch, Lbl, TagChip, Tick, Cross, SWAP_SHORT, ACC_A, ACC_B, mix, clamp01, DYE, lines} from '../valley';
import {Figure} from './b';
import {V1} from './a';

// ---------------------------------------------------------------- 8-1 · where proof thins out
const SX = 100, SY = 190, SW = 760, SS = 26;
export const S0401: React.FC = () => {
  const S = useS();
  const g = geo(SS, true);
  const top = SY + g.th + g.pt;
  const lineMid = (i: number) => top + i * g.lh + g.lh / 2;
  const band = S.on('cant') ? S.ease('cant', 36) : 0;
  const BXp = SX + SW + 26, BW = 40;
  const yTop = top, yBreak = top + 9 * g.lh - 6, yEnd = top + 11 * g.lh;
  const yNow = mix(yTop, yEnd, band);
  const dots = S.on('cant') ? clamp01((yNow - yBreak) / (yEnd - yBreak)) : 0;
  const postY = SY + panelH(SS, SWAP_SHORT.length, true) + 30;
  const verdict = S.on('cant') ? S.lin('cant', 12, 40) : 0;
  const HB = {x: BXp - 10, y: yBreak, w: BW + 20, h: yEnd - yBreak + 40};
  return (
    <>
      <Title at="rte">What can still be proved</Title>
      <Src x={SX} y={SY} w={SW} s={SS} title="a swap through a shared variable" lines={SWAP_SHORT} at="rte"
        hl={[{at: 'swap', a: 8, b: 10, c: C.violet, until: 'tasks'}]} />
      <In at="rte" d={10} x={SX + SW - 230} y={SY - 12} from="pop">
        <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 10, background: '#16211b', border: `2px solid ${C.green}`, color: C.text}}>
          <Tick size={30} /><span style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.green}}>no run-time errors</span>
        </div>
      </In>
      {/* the band of certainty: solid above Y := T, breaking into dots below it */}
      {band > 0.01 ? (
        <>
          <div style={{position: 'absolute', left: BXp, top: yTop, width: BW, height: Math.max(0, Math.min(yNow, yBreak + 2) - yTop), borderRadius: '10px 10px 0 0', background: rgba(C.green, 0.85)}} />
          {dots > 0.01 ? (
            <Fx x={HB.x} y={HB.y} w={HB.w} h={HB.h} effects={[halftoneLinearGradient({firstStopDotSize: 13, secondStopDotSize: 0, firstStopPosition: [0.5, 0.02], secondStopPosition: [0.5, 0.85], gridSize: 12, colorMode: 'source'} as any)]}>
              <div style={{position: 'relative', width: HB.w, height: HB.h}}>
                <div style={{position: 'absolute', left: 10, top: 0, width: BW, height: (yNow - yBreak), background: rgba(C.green, 0.95)}} />
              </div>
            </Fx>
          ) : null}
        </>
      ) : null}
      <Lbl at="cant" d={30} x={BXp + BW + 16} y={lineMid(9) - 16} c={C.red} s={22} out="tasks">another task's water</Lbl>
      {/* the drafted postconditions (for example) */}
      <In at="rte" d={20} x={SX} y={postY} w={SW} from="up">
        <div style={{boxSizing: 'border-box', padding: '12px 22px', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 17, fontWeight: 700, color: C.dim, marginBottom: 4}}>drafted postconditions · for example</div>
          {[{t: '--# post X = Y~;', ok: true}, {t: '--# post Y = X~;', ok: false}].map((p, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, color: C.text}}>
              <span style={{position: 'relative', fontFamily: MONO, fontSize: 26, lineHeight: 1.55, fontWeight: 700, color: verdict > 0.5 ? (p.ok ? C.green : C.red) : C.violet}}>
                {p.t}
                {!p.ok && verdict > 0.5 ? <span style={{position: 'absolute', left: 0, top: '50%', width: '100%', height: 3, background: C.red}} /> : null}
              </span>
              {verdict > 0.5 ? (p.ok ? <Tick size={34} /> : <Cross size={34} />) : null}
              {verdict > 0.5 ? <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>{p.ok ? 'X: provable' : 'Y: came through T'}</span> : null}
            </div>
          ))}
        </div>
      </In>
      {/* an exception in a task stops only that task */}
      <Svg>
        <g opacity={S.lin('rte', 12, 30)}>
          <Field x={1180} y={250} w={340} h={200} kind="task" label="a task" />
          <Figure x={1350} y={410} c={S.on('rte', 60) ? C.red : C.blue} o={1 - 0.6 * S.lin('rte', 20, 60)} />
        </g>
      </Svg>
      <Lbl at="rte" d={50} x={1180} y={480} w={640} c={C.dim} s={22}>an exception in a task stops only that task, silently</Lbl>
      {/* tasks carry no proof annotations */}
      <In at="tasks" x={1180} y={620} w={640} from="up">
        <div style={{boxSizing: 'border-box', padding: '14px 22px', borderRadius: 14, background: '#111318', border: `2px solid ${rgba(C.blue, 0.6)}`, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.5, color: '#d6a8e8'}}>task type T</div>
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 24, lineHeight: 1.5, color: C.red, display: 'inline-block'}}>--# post …<span style={{position: 'absolute', left: 0, top: '50%', width: '100%', height: 3, background: C.red}} /></div>
          <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim, marginTop: 6}}>nothing calls a task; it never returns</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · inside the protected body
const AS = 20;
const Tank: React.FC<{x: number; y: number; w?: number; h?: number; level: number; ghost?: number; ghostO?: number; label: string; val: string; mark?: string; markLevel?: number}> =
  ({x, y, w = 260, h = 170, level, ghost, ghostO = 0, label, val, mark, markLevel}) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, color: C.text}}>
      <div style={{position: 'relative', width: w, height: h, borderRadius: '10px 10px 40px 40px / 10px 10px 30px 30px', border: `4px solid ${C.teal}`, background: '#1b2a33', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${level * 100}%`, background: 'linear-gradient(180deg, #3b6680, #27455a)'}} />
        {ghost !== undefined ? <div style={{position: 'absolute', left: 0, bottom: `${ghost * 100}%`, width: '100%', borderTop: `3px dashed ${rgba(C.text, 0.7)}`, opacity: ghostO}} /> : null}
        {mark && markLevel !== undefined ? <div style={{position: 'absolute', left: 0, bottom: `${markLevel * 100}%`, width: '100%', borderTop: `3px solid ${C.gold}`}} /> : null}
        <div style={{position: 'absolute', left: 0, top: 10, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text}}>{val}</div>
      </div>
      {mark && markLevel !== undefined ? <div style={{position: 'absolute', left: w + 10, top: h * (1 - markLevel) - 14, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.gold}}>{mark}</div> : null}
      {ghost !== undefined && ghostO > 0 ? <div style={{position: 'absolute', left: w + 10, top: h * (1 - ghost) - 14, fontFamily: FONT, fontSize: 19, fontWeight: 700, color: C.dim, opacity: ghostO}}>old value</div> : null}
      <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, textAlign: 'center', marginTop: 10}}>{label}</div>
    </div>
  );
export const S0402: React.FC = () => {
  const S = useS();
  const g = geo(AS, true);
  const fence = S.on('fields') ? S.ease('fields', 40) : 0;
  const clr = S.on('clear') ? S.ease('clear', 26, 10) : 0;
  const inc = S.on('incby') ? S.ease('incby', 26, 10) : 0;
  const cc = clr <= 0 ? 0.55 : inc > 0 ? mix(0.12, 0.3, inc) : mix(0.55, 0.12, clr);
  const sd = clr <= 0 ? 0.4 : inc > 0 ? mix(0.62, 0.82, inc) : mix(0.4, 0.62, clr);
  const AX = 100, AY = 180, AW = 820, BX = 980, BY = 180, BW = 840;
  const aTop = (i: number) => AY + g.th + g.pt + i * g.lh;
  const bTop = (i: number) => BY + g.th + g.pt + i * g.lh;
  // where the `~` marks are in IncBy's post lines (lines 4 and 5): measured from the monospace grid
  const tildes = [{i: 4, col: 33}, {i: 5, col: 41}];
  const P = 2 * (AW + BW + 60) + 2 * 900;
  return (
    <>
      <Title at="code">Inside the protected body</Title>
      <Src x={AX} y={AY} w={AW} s={AS} title="a protected body with postconditions" lines={ACC_A} at="code"
        hl={[{at: 'clear', a: 11, b: 19, c: C.green, until: 'incby'}]} />
      <Src x={BX} y={BY} w={BW} s={AS} title="… continued" lines={ACC_B} at="code" d={6}
        hl={[{at: 'incby', a: 1, b: 11, c: C.green, until: 'overflow'}]}>
        {S.on('incby', 20) ? tildes.map((T_, k) => (
          <div key={k} style={{position: 'absolute', left: g.padL + T_.col * g.cw, top: g.th + g.pt + T_.i * g.lh + g.lh - 6, width: g.cw * 1.1, height: 3, background: C.gold, opacity: S.lin('incby', 10, 20 + k * 6)}} />
        )) : null}
      </Src>
      <Lbl at="incby" d={34} x={1500} y={BY + 425} c={C.gold} s={22}>~ : the old value of</Lbl>
      {S.on('clear', 30) ? <div style={{position: 'absolute', left: AX + AW - 60, top: aTop(13) - 4, color: C.text}}><Tick size={34} /></div> : null}
      {S.on('incby', 34) ? <div style={{position: 'absolute', left: BX + BW - 60, top: bTop(4) + 6, color: C.text}}><Tick size={34} /></div> : null}
      {/* the fence: the protected body closes round its fields */}
      {fence > 0.01 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={70} y={172} width={1780} height={868} rx={28} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray={`${P} ${P}`} strokeDashoffset={P * (1 - fence)} />
        </svg>
      ) : null}
      <Lbl at="fields" d={30} x={1000} y={640} c={C.teal} s={24}>no other task can reach in here</Lbl>
      {S.on('fields') ? (
        <>
          <Tank x={1040} y={700} level={cc} label="CallCount" val={clr <= 0 ? '' : inc > 0 ? '1' : '0'} ghost={inc > 0 ? 0.12 : undefined} ghostO={inc} />
          <Tank x={1440} y={700} level={sd} label="TheStoredData" val={inc > 0 ? '+ X' : ''} mark={clr > 0.5 && inc <= 0 ? 'InitVal' : undefined} markLevel={0.62} ghost={inc > 0 ? 0.62 : undefined} ghostO={inc} />
        </>
      ) : null}
      <Lbl at="overflow" x={AX} y={AY + panelH(AS, ACC_A.length, true) + 24} w={840} c={C.dim} s={22} weight={600}>as written, the overflow checks on IncBy need a precondition</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · the watershed
const RECAP: [string, string][] = [
  ['the main program', 'names the packages; states the whole flow'],
  ['shared', 'communicating: protected, without a mode'],
  ['every read is new', 'an input wherever you read it'],
  ['write once', 'one blind write per sequence'],
  ['the whole program', 'every task and handler, joined and checked'],
  ['from sequential', 'copy the annotation, then grow'],
  ['proof', 'run-time checks; nothing about shared state'],
];
export const S0501: React.FC = () => {
  const S = useS();
  const t = S.on('recap') ? S.f - S.at('recap') : 0;
  const spread = S.on('recap') ? clamp01((t - 40) / 160) : 0;
  const ox = 760, oy = 70, sc = 0.5;
  const dim = 1 - 0.6 * S.lin('title', 16);
  return (
    <>
      {RECAP.map(([k, v], i) => (
        <In key={k} at="recap" d={i * 22} x={100} y={150 + i * 84} w={820} from="left" dim="title">
          <div style={{display: 'flex', gap: 22, alignItems: 'baseline', color: C.text}}>
            <div style={{width: 270, fontFamily: FONT, fontSize: 25, fontWeight: 800, color: C.gold}}>{k}</div>
            <div style={{flex: 1, fontFamily: FONT, fontSize: 23, fontWeight: 600, color: C.text}}>{v}</div>
          </div>
        </In>
      ))}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: dim}}>
        <Svg>
          <g transform={`translate(${ox + 200} ${oy + 260}) scale(${sc})`}>
            {V1.fields.map((F, i) => <Field key={i} {...F} />)}
            {V1.chans.map((p, i) => <Channel key={i} pts={p} flow={{c: [DYE.blue, C.violet, DYE.green][i], p: clamp01(spread * 1.6 - i * 0.2)}} />)}
            {V1.basins.map(([x, y], i) => <Basin key={i} x={x} y={y} rx={64} ry={26} dye={[DYE.blue, C.violet, DYE.green][i]} dyeO={clamp01(spread * 2)} />)}
            <Basin x={V1.shared[0]} y={V1.shared[1]} rx={118} ry={44} shared dye={C.violet} dyeO={clamp01(spread * 1.6 - 0.5)} />
          </g>
        </Svg>
        <Parch x={1130} y={170} w={620} title="the whole program's map" s={22}
          lines={[{t: '--# global in out …;'}, {t: '--# derives …'}].map((l, i) => ({...l, c: spread > 0.5 + i * 0.25 ? '#1e6b52' : undefined}))} />
      </div>
      <Cap at="line" y={960} s={30} c={C.text} out="title">Every look at shared state is new, and the whole program is checked at once.</Cap>
      <In at="title" x={360} y={360} w={1200} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.94), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={88} w={800} lh={1.02} center>Read Twice, Different Answer</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Flow analysis in RavenSPARK</T>
        </div>
      </In>
    </>
  );
};
