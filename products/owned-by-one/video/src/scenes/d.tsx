// Chapter 3, flags and Atomics: 6-1 (a ribbon on the gatepost), 7-1 (the nest box; pause: X < X).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Illus} from '../fx';
import {Src, Title} from '../pat';
import {Gatepost, Reader, NestBox, Bird, Field, Lbl, Pill, Tick, Cross, DATAREADY_OWN, PROCESS_BODY, MYINT, flight, mix, clamp01, smooth} from '../dovecote';

// ---------------------------------------------------------------- 6-1 · tied, untied
export const S0301: React.FC = () => {
  const S = useS();
  const G = 960, PX = 1180;
  // the flag goes up (tied), the reader walks through, the flag drops back (untied)
  const tieIn = S.ease('up', 16);
  const walk = S.on('up') ? clamp01((S.f - S.at('up', 18)) / 50) : 0;
  const untie = S.on('up') ? S.ease('up', 16, 74) : 0;
  const tied = tieIn * (1 - untie);
  const rx = mix(1420, 880, smooth(walk));
  // properties that try to clip on and fall away
  const tags: [string, string][] = [['priority', C.gold], ['protects', C.teal], ['interrupt', C.orange]];
  // the record box that drifts in and is waved off
  const rec = S.on('lib') ? clamp01((S.f - S.at('lib')) / 60) : 0;
  const recX = mix(640, 920, Math.min(1, rec * 1.6)) - 260 * Math.max(0, rec - 0.62) / 0.38;
  return (
    <>
      <Title at="flag">A ribbon on the gatepost</Title>
      <Src x={100} y={210} w={900} s={26} title="a suspension object" lines={DATAREADY_OWN} at="flag" />
      <Svg>
        <Field ground={G} x0={600} />
        <Gatepost x={PX} ground={G} tied={tied} label="DataReady" />
        {S.on('wait') ? <Reader x={rx} ground={G} step={walk > 0 && walk < 1 ? walk * 4 : 0} o={S.lin('wait', 12)} /> : null}
        {/* a record with a ribbon inside, waved off */}
        {S.on('lib') && rec < 1 ? (
          <g opacity={rec < 0.62 ? 1 : 1 - (rec - 0.62) / 0.38}>
            <rect x={recX} y={760} width={170} height={110} rx={10} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
            <text x={recX + 85} y={752} textAnchor="middle" fontFamily={MONO} fontSize={20} fill={C.red}>record</text>
            <rect x={recX + 70} y={790} width={30} height={12} rx={3} fill={C.teal} />
            <path d={`M${recX + 80},${800} q-6,30 -10,44 M${recX + 90},${800} q6,30 10,44`} stroke={C.teal} strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        ) : null}
      </Svg>
      {/* nothing else: priority, protects, interrupt fall away */}
      {S.on('none') ? tags.map(([t, c], i) => {
        const st = S.at('none') + 18 + i * 16;
        const u = clamp01((S.f - st) / 26);
        const fall = clamp01((S.f - st - 26) / 24);
        if (S.f < st) return null;
        return (
          <div key={t} style={{position: 'absolute', left: PX + 50, top: mix(560, 690, u) + 120 * fall, opacity: (1 - fall) * clamp01(u * 3), transform: `rotate(${fall * 40}deg)`}}>
            <div style={{padding: '4px 12px', borderRadius: 8, background: rgba(c, 0.14), border: `2px solid ${c}`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: c, textDecoration: u >= 1 ? 'line-through' : undefined, textDecorationColor: C.red}}>{t}</div>
          </div>
        );
      }) : null}
      <Lbl at="none" d={80} x={PX + 60} y={700} c={C.teal} s={24} out="false">protected, suspendable, nothing else</Lbl>
      <Lbl at="false" d={4} x={PX + 60} y={700} c={C.slate} s={26} out="up">False at start</Lbl>
      <Lbl at="lib" d={30} x={600} y={900} c={C.red} s={24} out="wait">library level only</Lbl>
      <Src x={1060} y={210} w={800} s={18} title="a task that waits on it" lines={PROCESS_BODY} at="wait" d={6}
        hl={[{at: 'wait', a: 6, b: 6, c: C.teal}]} />
      <Lbl at="up" d={20} x={PX + 60} y={700} c={C.green} s={26} out={S.at('up', 74)}>True: the task runs</Lbl>
      <Lbl at="up" d={86} x={PX + 60} y={700} c={C.slate} s={26}>back to False as it goes</Lbl>
      {void FONT}{void T}{void In}
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · the nest box
export const S0302: React.FC = () => {
  const S = useS();
  const G = 960, NX = 1520, NY = 620;
  const seat: [number, number] = [NX - 2, NY - 24];
  // one bird in, out; then the next: never both at once
  const t = S.on('nest') ? S.f - S.at('nest') : -1;
  const birdA = t < 0 ? null : t < 30 ? flight(t / 30, [1980, 300], seat, 80) : t < 70 ? {x: seat[0], y: seat[1], flap: 0, dir: -1} : t < 100 ? flight((t - 70) / 30, seat, [1980, 260], 60) : null;
  const birdB = t < 100 ? null : t < 130 ? flight((t - 100) / 30, [1980, 340], seat, 80) : {x: seat[0], y: seat[1], flap: 0, dir: -1};
  // the answer: read 3, swap to 7, read 7
  const ta = S.on('ans') ? S.f - S.at('ans') : -1;
  const read1 = ta >= 10, swap = ta >= 40, read2 = ta >= 70, verdict = ta >= 90;
  const val = !S.on('ans') ? '3' : swap ? '7' : '3';
  const swapFly = ta >= 26 && ta < 46 ? flight((ta - 26) / 20, [1980, 320], seat, 60) : null;
  const legal = S.on('legal');
  return (
    <>
      <Title at="code">One value, whole</Title>
      <Src x={100} y={200} w={900} s={24} title="an Atomic variable" lines={MYINT} at="code"
        hl={[{at: 'code', a: 5, b: 5, c: C.gold, until: 'prot'}, {at: 'prot', a: 7, b: 7, c: C.green, until: 'q'}]} />
      {S.on('prot') ? <Pill x={640} y={252} c={C.teal} s={20} o={S.lin('prot', 10)}>declared protected</Pill> : null}
      <Svg>
        <Field ground={G} x0={1080} />
        <NestBox x={NX} y={NY} ground={G} label="State" />
        {birdA ? <Bird x={birdA.x} y={birdA.y} s={0.95} dir={birdA.dir} flap={birdA.flap} /> : null}
        {birdB && !S.on('ans', 26) ? <Bird x={birdB.x} y={birdB.y} s={0.95} dir={birdB.dir} flap={birdB.flap} /> : null}
        {swapFly ? <Bird x={swapFly.x} y={swapFly.y} s={0.95} dir={swapFly.dir} flap={swapFly.flap} /> : null}
        {S.on('ans', 46) ? <Bird x={seat[0]} y={seat[1]} s={0.95} dir={-1} /> : null}
      </Svg>
      <Lbl at="nest" d={36} x={NX - 160} y={NY + 60} c={C.text} s={26}>one step, whole</Lbl>
      {/* the value badge beside the box, during the pause and answer */}
      {S.on('q') ? (
        <div style={{position: 'absolute', left: NX + 80, top: NY - 150, width: 64, height: 64, borderRadius: 99, background: rgba(C.gold, 0.18), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.gold, opacity: S.lin('q', 10) * (1 - S.lin('legal', 12))}}>{val}</div>
      ) : null}
      {/* the allowed types */}
      <In at="types" x={100} y={570} w={420} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <Tick size={40} />
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text}}>type MyInt is range …</div>
        </div>
      </In>
      <In at="types" d={20} x={500} y={570} w={600} from="up" out="q">
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <Cross size={40} />
          <div style={{fontFamily: MONO, fontSize: 19, fontWeight: 700, color: C.red}}>type Pair is record F, G : Integer; end record;</div>
        </div>
        <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.red, marginTop: 6, marginLeft: 52}}>two fields: use a protected object</div>
      </In>
      {S.on('types') && !S.on('q') ? <Illus x={552} y={680} at="types" d={30} t="for example" /> : null}
      {/* the pause: X < X */}
      {S.on('q') && !legal ? (
        <In at="q" x={100} y={700} w={900} from="up">
          <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 800, color: C.text, letterSpacing: 2}}>
            <span style={{color: read1 ? C.gold : C.text}}>{read1 ? '3' : 'X'}</span>{' < '}<span style={{color: read2 ? C.gold : C.text}}>{read2 ? '7' : 'X'}</span>
            {verdict ? <span style={{color: C.red, fontSize: 48}}>{'  →  True'}</span> : null}
          </div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim, marginTop: 8}}>{read1 ? 'two reads, and another task in between' : 'X is Atomic, shared by two tasks'}</div>
        </In>
      ) : null}
      {S.on('q') && !legal ? <Illus x={100} y={660} t="for example" /> : null}
      <Countdown x={1120} y={780} r={60} />
      {legal ? (
        <In at="legal" x={100} y={700} w={900} from="up">
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.green}}>Y := X;<span style={{marginLeft: 50}}>return X;</span></div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, marginTop: 10}}>one read per statement</div>
        </In>
      ) : null}
      {legal ? <Illus x={100} y={660} t="for example" /> : null}
      {void T}{void smooth}
    </>
  );
};
