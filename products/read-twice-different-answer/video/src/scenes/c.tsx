// Chapter 2, shared variables: 3-1 (basin or weir), 4-1 (pause: is Swap's annotation right? the shared basin moves),
// 5-1 (pause: why is this sequence illegal? rings on the water).
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap, ly, geo} from '../pat';
import {Basin, Channel, Field, Weir, Sluice, Drop, Lbl, TagChip, Cross, Tick, SWAP_SHORT, SWAP_FIXED_GLOBAL, SWAP_FIXED_DERIVES, P_OPS, SEQ, SEQ_ONCE, mix, clamp01, bell, DYE, lines} from '../valley';

// ---------------------------------------------------------------- 3-1 · basin or weir
export const S0201: React.FC = () => {
  const S = useS();
  const flowIn = S.on('comm') ? S.ease('comm', 22, 10) : 0;
  const flowOut = S.on('comm') ? S.ease('comm', 22, 34) : 0;
  const dye = S.on('comm') ? S.lin('comm', 10, 28) : 0;
  const turns = S.on('turns') ? S.f - S.at('turns') : 0;
  const spill = S.on('weir') ? (S.f - S.at('weir')) / 120 : 0;
  const pourA = S.on('turns') ? bell((turns % 60) / 30) * (turns % 120 < 60 ? 1 : 0) : 0;
  const pourB = S.on('turns') ? bell(((turns - 60) % 60) / 30) * ((turns - 60) % 120 < 60 && turns > 60 ? 1 : 0) : 0;
  const backX = S.on('back') ? S.lin('back', 10) * (1 - S.lin('back', 14, 40)) : 0;
  return (
    <>
      <Title at="two">Shared, or only connected to the outside</Title>
      <Svg>
        {/* left: a shared basin between two fields */}
        <g opacity={S.lin('two', 14)}>
          <Field x={120} y={420} w={300} h={320} kind="task" label="task 1" />
          <Field x={560} y={420} w={300} h={320} kind="task" label="task 2" />
          <Channel pts={[[270, 600], [380, 560], [436, 560]]} flow={{c: DYE.blue, p: flowIn}} />
          <Channel pts={[[584, 560], [640, 560], [710, 600]]} flow={{c: DYE.blue, p: flowOut}} />
          <Basin x={510} y={560} rx={74} ry={30} shared dye={DYE.blue} dyeO={dye} />
          <Basin x={270} y={640} rx={54} ry={22} />
          <Basin x={710} y={640} rx={54} ry={22} dye={DYE.blue} dyeO={clamp01(flowOut * 1.4 - 0.4)} />
        </g>
        {/* right: a weir at the valley's edge, spilling to the river */}
        <g opacity={S.lin('weir', 14)}>
          <Field x={1000} y={330} w={300} h={220} kind="task" label="task 3" />
          <Field x={1000} y={680} w={300} h={220} kind="task" label="task 4" />
          <Channel pts={[[1240, 440], [1330, 480], [1400, 540]]} flow={{c: DYE.blue, p: pourA}} />
          <Channel pts={[[1240, 790], [1330, 700], [1400, 600]]} flow={{c: DYE.amber, p: pourB}} />
          <Weir x={1440} y={570} spill={spill} />
          {backX > 0.01 ? (
            <g opacity={backX}>
              <path d="M1420,610 C1380,700 1330,760 1270,800" fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="8 9" />
            </g>
          ) : null}
        </g>
      </Svg>
      {backX > 0.01 ? <div style={{position: 'absolute', left: 1300, top: 668, opacity: backX, color: C.text}}><Cross size={52} /></div> : null}
      <Lbl at="comm" d={40} x={120} y={790} w={740} c={C.teal} s={28} center>communicating: protected, without a mode</Lbl>
      <Lbl at="weir" d={8} x={1490} y={470} c={C.teal} s={24} mono>own protected out Port</Lbl>
      <Lbl at="turns" d={10} x={1000} y={232} c={C.teal} s={28}>a port: each writes in turn, nothing comes back</Lbl>
      <Cap at="meaning" y={960} s={30} c={C.text}>From here on, a shared variable means a communicating one.</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · every read is a new input
const SX = 100, SY = 200, SW = 760, SS = 26;
const BX = 1110, TX = 1430, YX = 1750, BY = 600;
export const S0202: React.FC = () => {
  const S = useS();
  const g = geo(SS, true);
  const walk = S.on('walk') ? S.f - S.at('walk') : -1;
  const st = [0, 30, 62];   // the three lines, in turn
  const pX = walk >= 0 ? clamp01((walk - st[0]) / 22) : 0;
  const pY = walk >= 0 ? clamp01((walk - st[1]) / 22) : 0;
  const pT = walk >= 0 ? clamp01((walk - st[2]) / 22) : 0;
  const open = S.on('ans') ? S.ease('ans', 18, 20) : 0;
  const pour = S.on('ans') ? S.ease('ans', 30, 34) : 0;
  const ripple = S.on('ans') ? bell(S.lin('ans', 70, 40)) : 0;
  const greenT = S.on('ans') ? S.lin('ans', 20, 46) : 0;
  const pT2 = S.on('ans') ? S.ease('ans', 24, 100) : 0;
  const fixed = S.on('fix');
  const lns = SWAP_SHORT.map((l, i) => i === 1 && fixed ? {...l, t: SWAP_FIXED_GLOBAL} : i === 2 && fixed ? {...l, t: SWAP_FIXED_DERIVES} : l);
  const hl = [
    {at: 'walk', a: 8, b: 8, c: C.blue, until: 'walk'},
    {at: 'fix', a: 2, b: 3, c: C.violet, until: 'rule'},
  ];
  const walkHl = walk >= 0 && !S.on('q') ? (walk < st[1] ? 8 : walk < st[2] ? 9 : 10) : 0;
  const lineTop = (i: number) => g.th + g.pt + i * g.lh;
  // the shared basin T, drawn alone so the wave can move its surface
  const TB = {x: TX - 140, y: BY - 90, w: 280, h: 170};
  const tBasin = (
    <svg width={TB.w} height={TB.h} viewBox={`${TB.x} ${TB.y} ${TB.w} ${TB.h}`} style={{position: 'absolute', left: 0, top: 0}}>
      <Basin x={TX} y={BY} rx={90} ry={34} shared dye={greenT > 0 ? DYE.green : DYE.blue} dyeO={greenT > 0 ? Math.max(greenT, 1 - greenT * 0.0) : pX} />
    </svg>
  );
  return (
    <>
      <Title at="code">Every read is a new input</Title>
      <Src x={SX} y={SY} w={SW} s={SS} title="a swap through a shared variable" lines={lns} at="code" hl={hl}>
        {walkHl ? <div style={{position: 'absolute', left: 0, top: lineTop(walkHl - 1), width: '100%', height: g.lh, background: rgba(C.blue, 0.16), color: C.text}} /> : null}
      </Src>
      <Lbl at="fix" d={6} x={SX} y={SY + g.th + g.pt * 2 + SWAP_SHORT.length * g.lh + 16} c={C.violet} s={22}>corrected annotation, as given</Lbl>
      <Svg>
        {/* the neighbouring field, with its sluice into T */}
        <Field x={TX - 200} y={250} w={400} h={150} kind="task" label="another task" o={S.lin('code', 14)} />
        <Channel pts={[[TX, 360], [TX, 430], [TX, 520]]} flow={{c: DYE.green, p: pour}} o={S.lin('code', 14)} />
        <g opacity={S.lin('code', 14)}><Sluice x={TX} y={420} open={open} /></g>
        {/* X → T, Y → X (below), T → Y */}
        <Channel pts={[[BX + 70, BY], [1260, BY - 20], [TX - 96, BY]]} flow={{c: DYE.blue, p: pX}} o={S.lin('code', 14)} />
        <Channel pts={[[YX - 40, BY + 40], [1600, BY + 170], [1260, BY + 170], [BX + 40, BY + 40]]} flow={{c: DYE.amber, p: pY}} o={S.lin('code', 14)} />
        <Channel pts={[[TX + 96, BY], [1600, BY - 20], [YX - 70, BY]]} flow={pT2 > 0 ? {c: DYE.green, p: pT2} : {c: DYE.blue, p: pT}} o={S.lin('code', 14)} />
        <Basin x={BX} y={BY} rx={66} ry={28} label="X" o={S.lin('code', 14)} dye={DYE.amber} dyeO={clamp01(pY * 1.5 - 0.5)} />
        <Basin x={YX} y={BY} rx={66} ry={28} label="Y" o={S.lin('code', 14)} dye={pT2 > 0 ? DYE.green : DYE.blue} dyeO={pT2 > 0 ? clamp01(pT2 * 1.5 - 0.5) : clamp01(pT * 1.5 - 0.5)} />
        <text x={TX} y={BY + 72} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.teal} opacity={S.lin('code', 14)}>T</text>
        {S.on('rule') ? (
          <g opacity={S.lin('rule', 12)}>
            <path d={`M${TX + 30},${BY - 120} q0,-30 30,-30 h30`} fill="none" stroke={C.teal} strokeWidth={8} strokeLinecap="round" />
            <circle cx={TX + 30} cy={BY - 92 + ((S.f - S.at('rule')) % 20) * 2} r={6} fill={rgba('#9fe3d8', 0.8)} />
          </g>
        ) : null}
      </Svg>
      {/* T itself: the wave moves its surface while the other task pours in */}
      <div style={{position: 'absolute', left: TB.x, top: TB.y, width: TB.w, height: TB.h, opacity: S.lin('code', 14), color: C.text}}>
        {ripple > 0.01 ? (
          <Fx w={TB.w} h={TB.h} effects={[wave({amplitude: 6 * ripple, wavelength: 60, phase: S.f / 3, direction: 'horizontal'})]}>{tBasin}</Fx>
        ) : <div style={{position: 'relative', width: TB.w, height: TB.h}}>{tBasin}</div>}
      </div>
      <Countdown x={1430} y={880} r={60} />
      <Cap at="q" y={930} s={30} out="ans">Is that annotation right?</Cap>
      <Lbl at="ans" d={50} x={1580} y={330} c={C.green} s={24} out="rule">writes T in between</Lbl>
      <Cap at="rule" d={6} y={940} s={30} c={C.text}>Every read of a shared variable is a fresh input.</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 5-1 · write it once
const PX = 1400, PY = 560;
const DROPS = [{v: '10', d: 0}, {v: '20', d: 70}, {v: '30', d: 140}];
const FIELDS = [{x: 1110, y: 250, label: 'task A'}, {x: 1640, y: 250, label: 'task B'}, {x: 1330, y: 850, label: 'task C'}];
export const S0203: React.FC = () => {
  const S = useS();
  const t = S.on('ans') ? S.f - S.at('ans', 6) : -1;
  // each drop: falls (12 f), then its disc of rings spreads (56 f)
  const discs = DROPS.map(D => {
    const u = t - D.d;
    if (u < 12) return null;
    return {r: (u - 12) * 7.5, o: 1 - clamp01((u - 12 - 40) / 26)};
  });
  const shown = DROPS.reduce((v, D, i) => (t - D.d >= 12 ? D.v : v), '');
  const anyDisc = discs.some(d => d && d.o > 0.01);
  const RB = {x: 920, y: 160, w: 960, h: 800};
  const once = S.on('once');
  const oneDrop = once ? S.lin('once', 16, 30) : 0;
  return (
    <>
      <Title at="code">Write it once</Title>
      <Src x={100} y={190} w={830} s={22} title="three operations on a shared variable P" lines={P_OPS} at="code"
        hl={[{at: 'code', a: 1, b: 3, c: C.violet, until: 'modify'}, {at: 'modify', a: 5, b: 7, c: C.violet, until: 'get'}, {at: 'get', a: 9, b: 11, c: C.violet, until: 'seq'}]} />
      <Src x={100} y={650} w={420} s={24} title="a sequence" lines={SEQ.map((l, i) => i === 2 || i === 3 ? {...l, c: '#ff9b9b'} : l)} at="seq" />
      {once ? <Src x={560} y={650} w={360} s={24} title="for example" lines={SEQ_ONCE.map(l => ({...l, t: l.t.replace(/\s+-- for example$/, '')}))} at="once"
        hl={[{at: 'once', a: 4, b: 4, c: C.green}]} /> : null}
      {/* the shared basin P from above, with three fields round it */}
      <Svg>
        {FIELDS.map((F, i) => <Field key={i} x={F.x - 110} y={F.y - 70} w={220} h={140} kind="task" label={F.label} o={0.55 * S.lin('code', 14)} />)}
        <circle cx={PX} cy={PY} r={150} fill="#596170" stroke="#7a808c" strokeWidth={3} opacity={S.lin('code', 14)} />
        <circle cx={PX} cy={PY} r={140} fill={rgba(C.teal, 0.22)} stroke={C.teal} strokeWidth={5} opacity={S.lin('code', 14)} />
        <circle cx={PX} cy={PY} r={130} fill="#27455a" opacity={S.lin('code', 14)} />
        {DROPS.map((D, i) => <Drop key={i} x={PX} y0={PY - 300} y1={PY} p={t >= D.d ? clamp01((t - D.d) / 12) : 0} c={C.teal} r={14} />)}
        <Drop x={PX} y0={PY - 300} y1={PY} p={oneDrop > 0 && oneDrop < 1 ? oneDrop : 0} c={C.green} r={14} />
      </Svg>
      {/* each pure write spreads rings across the valley: rings painted only inside the spreading discs */}
      {anyDisc ? (
        <Fx x={RB.x} y={RB.y} w={RB.w} h={RB.h} effects={[rings({colors: ['#e6fffa', 'rgba(0,0,0,0)'], center: [(PX - RB.x) / RB.w, (PY - RB.y) / RB.h], thickness: 2.4, gap: 5, offset: -(S.f % 34) * 1.0, maskToSourceAlpha: true})]}>
          <div style={{position: 'relative', width: RB.w, height: RB.h}}>
            {discs.map((d, i) => d && d.o > 0.01 ? (
              <div key={i} style={{position: 'absolute', left: PX - RB.x - d.r, top: PY - RB.y - d.r, width: 2 * d.r, height: 2 * d.r, borderRadius: '50%', opacity: d.o, background: 'radial-gradient(circle, rgba(94,196,182,0) 0%, rgba(94,196,182,0) 52%, rgba(94,196,182,0.9) 80%, rgba(94,196,182,0) 100%)'}} />
            ) : null)}
          </div>
        </Fx>
      ) : null}
      {/* the value in P, and who saw it */}
      {t >= 12 && !once ? <div style={{position: 'absolute', left: PX - 80, top: PY - 34, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 54, fontWeight: 800, color: C.text}}>{shown}</div> : null}
      {once && oneDrop >= 1 ? <div style={{position: 'absolute', left: PX - 80, top: PY - 34, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 800, color: C.green}}>V</div> : null}
      {DROPS.slice(0, 2).map((D, i) => {
        const u = t - D.d - 34;
        if (u < 0 || once) return null;
        const F = FIELDS[i];
        return <div key={i} style={{position: 'absolute', left: F.x - 110, top: F.y + 80, width: 220, textAlign: 'center', opacity: clamp01(u / 10), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red}}>saw {D.v}</div>;
      })}
      <Countdown x={1700} y={860} r={60} />
      <Cap at="q" x={100} y={960} w={820} s={26} out="ans">The first three would only be "ineffective" in ordinary SPARK. Why illegal here?</Cap>
      <Lbl at="once" d={20} x={560} y={920} c={C.green} s={24} out="time">one blind write: compute locally, write once</Lbl>
      {S.on('time') ? (
        <div style={{position: 'absolute', left: 1700, top: 820, opacity: S.lin('time', 12) * (1 - 0.65 * S.lin('time', 30, 40)), color: C.text}}>
          <svg width={120} height={120}><circle cx={60} cy={60} r={52} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={5} /><line x1={60} y1={60} x2={60} y2={22} stroke={C.slate} strokeWidth={5} strokeLinecap="round" /><line x1={60} y1={60} x2={88} y2={66} stroke={C.slate} strokeWidth={5} strokeLinecap="round" /></svg>
        </div>
      ) : null}
      <Lbl at="time" d={10} x={1240} y={980} c={C.slate} s={26}>delays change when, never what</Lbl>
    </>
  );
};
