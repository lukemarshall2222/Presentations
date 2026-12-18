import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {TH, Fx, Illus, Lanes} from '../series';
import {brightness} from '@remotion/effects/brightness';
import {H_, mix, seg, lerp, lp, Tx, Guy, Zzz, Hand, Room, Door, Bolt, Cap, Kettle, Shelf, House, Carton, Blanket, Mug, Dial, Shoes, Window, KTable, useUid} from '../world';
import * as K from '../code';

const Mn: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em'}}>{children}</span>;
const Ball: React.FC<{x: number; y: number; t: string; r?: number; c?: string; o?: number}> = ({x, y, t, r = 34, c = C.gold, o = 1}) => <g opacity={o}><circle cx={x} cy={y + 3} r={r} fill="#000" opacity={0.3} /><circle cx={x} cy={y} r={r} fill={c} /><path d={`M${x - r * 0.6},${y - r * 0.45} a${r * 0.75},${r * 0.75} 0 0 1 ${r * 0.8},${-r * 0.35}`} stroke="#fff" strokeWidth={5} opacity={0.45} fill="none" strokeLinecap="round" /><Tx x={x} y={y} s={r * 1.1} mono c={C.bg}>{t}</Tx></g>;

// ------------------------------------------------------------------ S0801: park
export const S0801: React.FC = () => {
  const S = useS(); const X = 1000, Y = 235, RW = 415, RH = 600, fy = Y + RH - 80, shy = Y + 330, sx = X + RW + 10;
  // one demonstration on the definition, then the loop once more on "second"
  const dark = S.f < S.at('unpark', 10) ? S.ease('park', 22) : S.f < S.at('here', 50) ? 1 - S.ease('unpark', 18, 10) : S.f < S.at('second', 30) ? S.ease('here', 22, 50) : 1 - S.ease('second', 16, 30);
  const bal = (k: string, d: number, n: string) => { const p = S.ease(k, 18, d - 22), q = S.ease(k, 20, d + 26); return S.on(k, d - 22) && q < 1 ? <Ball key={k} x={lerp(lerp(X + RW + 190, sx, p), X + 250, q)} y={lerp(lerp(fy - 130, shy - 36, p), fy - 130, q)} t={n} o={1 - seg(q, 0.8, 1)} /> : null; };
  const knock = (k: string, d: number) => S.on(k, d - 4) && S.f < S.at(k, d + 16);
  const kn = knock('unpark', 6) || knock('second', 28), cpu = (1 - dark) * 0.75;
  return (
    <>
      <H>Park, and be woken</H>
      {S.on('here') ? <><RustCard code={K.PARK_C} x={100} y={235} s={26} w={872} at="here" border={TH.A} hl={[{line: 6, at: 'here', d: 40, color: TH.A}]} />
        <RustCard code={K.PARK_P} x={100} y={655} s={27} w={872} at="second" d={-20} border={TH.B} hl={[{line: 2, at: 'second'}, {line: 3, at: 'second', d: 24, color: TH.B}]} /></> : null}
      <In at="happen" x={100} y={270} w={860} out="here"><T s={46} w={800} lh={1.2}>A lock waits for the lock to be free.</T><T s={46} w={800} c={C.gold} lh={1.2} style={{marginTop: 14}}>It can't wait for something to happen.</T></In>
      <In at="keep" x={100} y={510} w={860} out="parking"><T s={38} c={C.red}>lock, look, unlock. lock, look, unlock…</T></In>
      <In at="park" x={100} y={510} w={860} out="here"><T s={46} w={700} mono c={TH.A}>thread::park()</T><T s={34} c={C.dim}>sleep, using no processor time</T></In>
      <In at="unpark" x={100} y={650} w={860} out="here"><T s={46} w={700} mono c={TH.B}>t.thread().unpark()</T><T s={34} c={C.dim}>wake that thread</T></In>
      <Fx x={X} y={Y} w={RW} h={RH} effects={dark > 0.01 ? [brightness({amount: -0.3 * dark})] : []}>
        <svg width={RW} height={RH} viewBox={`${X} ${Y} ${RW} ${RH}`} style={{position: 'absolute', left: 0, top: 0}}>
          <Room id="s81a" x={X} y={Y} w={RW} h={RH} floor={80} lx={0.4} r={0}><Window x={X + 60} y={Y + 60} w={110} h={140} /><rect x={X + 40} y={fy + 6} width={200} height={46} rx={14} fill="#6b4c52" />
            <Guy x={X + 220} y={fy + 50} who="A" s={1.2} sit={dark} eyes={1 - dark} headTilt={dark * 14} look={dark > 0.5 ? 0 : 0.8} hl={dark > 0.5 ? [-32, -46] : [-44, -74]} hr={dark > 0.5 ? [32, -46] : S.on('keep') && !S.on('park') ? [64 + 8 * Math.sin(S.f / 3), -150] : [44, -74]} /></Room>
        </svg>
      </Fx>
      <Svg>
        <Room id="s81b" x={X + RW + 20} y={Y} w={RW} h={RH} floor={80} lx={0.6} r={0} wall="#40506a"><Window x={X + RW + 240} y={Y + 60} w={110} h={140} />
          <Guy x={X + RW + 210} y={fy + 50} who="B" s={1.2} look={-0.8} hl={kn ? [-84 - 10 * Math.abs(Math.sin(S.f / 2)), -150] : [-44, -74]} /></Room>
        <rect x={X + RW - 2} y={Y} width={24} height={RH} fill={H_.brickD} /><rect x={sx - 70} y={shy - 90} width={140} height={110} fill="#0d1015" stroke={H_.skirt} strokeWidth={8} /><rect x={sx - 84} y={shy} width={168} height={16} rx={4} fill={H_.woodL} />
        <rect x={sx - 62} y={shy + 34} width={124} height={44} rx={8} fill={H_.paper} /><Tx x={sx} y={shy + 56} s={28} mono c={H_.ink}>queue</Tx>
        {bal('unpark', 6, '3')}{bal('second', 28, '4')}
        {kn ? <path d={`M${sx + 30},${shy + 110} l22,-22 M${sx + 24},${shy + 134} l32,0 M${sx + 30},${shy + 158} l22,22`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
        {dark > 0.8 ? <Zzz x={X + 262} y={fy - 150} t={S.f} s={1.2} /> : null}
        {/* processor meters */}
        {[[X, TH.A, cpu], [X + RW + 20, TH.B, 0.22]].map(([x, c, v], i) => <g key={i}><Tx x={(x as number) + 4} y={Y + RH + 40} a="start" s={28} c={C.dim}>processor</Tx><rect x={(x as number) + 150} y={Y + RH + 24} width={255} height={32} rx={10} fill="#12161d" stroke={rgba(C.slate, 0.4)} strokeWidth={2} /><rect x={(x as number) + 154} y={Y + RH + 28} width={247 * (v as number)} height={24} rx={7} fill={c as string} /></g>)}
        <Tx x={X + 4} y={Y + RH + 96} a="start" s={32} c={TH.A}>takes items</Tx><Tx x={X + RW + 24} y={Y + RH + 96} a="start" s={32} c={TH.B}>adds items</Tx>
      </Svg>
    </>
  );
};

// ------------------------------------------------------------------ S0802: a note under the door
export const S0802: React.FC = () => {
  const S = useS(); const X = 720, Y = 235, W = 480, HH = 770, fy = Y + HH - 150;
  const steps: [number, string, string, number][] = [[0, 'lock the queue', 'sees', -14], [0, 'look: empty', 'sees', 4], [0, 'unlock', 'unlocks', 0], [1, 'lock the queue', 'adds', -12], [1, 'add an item', 'adds', 2], [1, 'unlock', 'unpark', -22], [1, 'unpark()', 'unpark', 0], [0, 'park()', 'next', 0]];
  const kn = S.on('unpark', 4) && S.f < S.at('unpark', 34), note = S.ease('saved', 22), pick = S.ease('next', 20, 6), used = S.ease('next', 16, 34);
  const nx = X + W / 2;
  return (
    <>
      <H>The knock before you're asleep</H>
      <In at={0} x={100} y={235} w={570}><T s={40} w={800} c={TH.A}>consumer</T></In><In at={0} d={4} x={1250} y={235} w={600}><T s={40} w={800} c={TH.B}>producer</T></In>
      {steps.map(([lane, t, at, d], i) => { const on = S.on(at, d), c = lane ? TH.B : TH.A, next = steps[i + 1], cur = on && (!next || !S.on(next[2], next[3])); const p = S.ease(at, 12, d); return (
        <div key={i} style={{position: 'absolute', left: lane ? 1250 : 100, top: 300 + i * 88, width: 560, height: 72, boxSizing: 'border-box', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', fontFamily: FONT, background: on ? rgba(c, cur ? 0.32 : 0.12) : rgba(C.line, 0.12), border: `3px solid ${on ? rgba(c, cur ? 1 : 0.45) : rgba(C.line, 0.6)}`, transform: `scale(${1 + 0.04 * Math.sin(Math.PI * Math.min(1, p))})`}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: on ? c : C.dim}}>{i + 1}</span><span style={{fontSize: 34, fontWeight: 700, color: on ? C.text : rgba(C.dim, 0.5)}}>{t}</span></div>); })}
      <Svg>
        <Room id="s82" x={X} y={Y} w={W} h={HH} floor={150} lx={0.5}>
          <rect x={X} y={Y} width={W / 2} height={HH} fill={TH.A} opacity={0.05} /><rect x={X + W / 2} y={Y} width={W / 2} height={HH} fill={TH.B} opacity={0.07} />
          {/* a door seen edge on, between the two rooms */}
          <rect x={nx - 15} y={Y} width={30} height={HH - 590} fill={H_.brickD} /><rect x={nx - 26} y={fy - 440} width={52} height={14} fill={H_.cream} /><rect x={nx - 11} y={fy - 426} width={22} height={392} fill="#4c6b62" /><rect x={nx - 11} y={fy - 426} width={7} height={392} fill="#7fa395" /><circle cx={nx + 20} cy={fy - 220} r={10} fill={H_.brass} /><circle cx={nx - 20} cy={fy - 220} r={10} fill={H_.brass} />
          <Guy x={X + 112} y={fy + 84} who="A" s={1.5} look={pick > 0 ? 0.6 : S.on('next', -20) && pick <= 0 ? -0.7 : 0.2} hr={pick > 0.2 ? [58, lerp(-40, -150, pick)] : [44, -74]} hl={S.on('next', -16) && pick <= 0 ? [-60, -190] : [-44, -74]} tilt={pick > 0 && pick < 0.6 ? 16 * Math.sin(pick * 5) : 0} />
          <rect x={X + 20} y={fy - 300} width={38} height={54} rx={6} fill={H_.cream} /><rect x={X + 33} y={fy - 284} width={12} height={22} rx={3} fill="#b7ab90" />
          <Guy x={X + W - 112} y={fy + 84} who="B" s={1.5} look={-0.8} hl={kn ? [-80 - 12 * Math.abs(Math.sin(S.f / 2.4)), -160] : note > 0 && note < 0.7 ? [-56, -40] : [-44, -74]} tilt={note > 0 && note < 0.7 ? -14 * Math.sin(note * 4.4) : 0} />
          {kn ? <path d={`M${nx + 44},${fy - 130} l20,-22 M${nx + 40},${fy - 106} l32,0 M${nx + 44},${fy - 82} l20,22`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null}
          {S.on('lost') && note <= 0 ? <Tx x={X + 120} y={fy - 340} s={70} c={C.dim}>?</Tx> : null}
          {note > 0 && used < 1 ? <g opacity={1 - used} transform={pick > 0 ? `translate(${lerp(nx - 66, X + 196, pick)},${lerp(fy + 92, fy - 150, pick)})` : `translate(${lerp(nx + 90, nx - 66, note)},${fy + lerp(40, 92, note)})`}><path d={pick > 0.3 ? 'M-38,-26 h76 v52 h-76 z' : 'M-44,-10 h88 l8,24 h-104 z'} fill={H_.paper} /><Tx x={0} y={pick > 0.3 ? 0 : 3} s={24} c={H_.ink}>wake</Tx></g> : null}
        </Room>
      </Svg>
      <In at="saved" x={1250} y={950} w={600}><T s={34} w={800} c={C.gold}>the request is saved</T></In>
      <In at="next" d={34} x={100} y={848} w={570}><T s={36} w={800} c={C.green}>park() returns at once</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0803: one note, four doors
export const S0803: React.FC = () => {
  const S = useS(); const wide = S.on('several'), X = 820, Y = 235, W = 1030, HH = 770, fy = Y + HH - 170;
  const n1 = S.ease('dont', 22, 18), n2 = S.ease('twice', 22), merge = S.ease('twice', 14, 20), use = S.ease('next', 20, 4), dark = S.ease('after', 20), spur = S.on('noreason') ? Math.sin(Math.PI * S.lin('noreason', 60)) : 0, d = Math.max(0, dark - spur);
  const look = S.on('who') ? 0 : Math.sin((S.f - S.at('several')) / 16), ox = X + 620;
  const note = (x: number, y: number, o = 1) => <g transform={`translate(${x},${y})`} opacity={o}><path d="M-54,-12 h108 l10,30 h-128 z" fill={H_.paper} stroke="#b7ab90" strokeWidth={2.5} /><Tx x={0} y={4} s={26} c={H_.ink}>wake</Tx></g>;
  return (
    <>
      <H>Where parking runs out</H>
      {wide ? null : <>
        <TerminalCard x={100} y={250} w={660} s={34} cmd="" at="dont" rows={2} lines={[{t: K.TOKEN[0], at: 'next', d: 10, c: C.green}, {t: K.TOKEN[1], at: 'after', d: 10, c: C.red}]} />
        <In at="dont" x={100} y={480} w={660}><T s={44} w={800} lh={1.2}>Requests don't add up.</T></In>
        <In at="noreason" x={100} y={580} w={660}><T s={44} w={800} c={C.gold} lh={1.2}>park can return for no reason: a spurious wake-up.</T></In>
        <In at="looks" x={100} y={730} w={680}><RustCardInline /></In></>}
      <Svg>
        {!wide ? <Room id="s83" x={X} y={Y} w={W} h={HH} floor={170} lx={0.35} lamp={1 - 0.8 * d}>
          <Window x={X + 120} y={Y + 80} w={150} h={180} />
          <Door x={ox} y={fy - 470} w={240} h={470} c="#4c6b62" hinge="r" /><rect x={ox - 20} y={fy + 20} width={280} height={90} rx={10} fill="#5b4a3a" /><rect x={ox - 10} y={fy + 28} width={260} height={74} rx={8} fill="none" stroke="#8a7357" strokeWidth={4} strokeDasharray="10 8" />
          {n1 > 0 && use < 1 ? <g opacity={1 - seg(use, 0.7, 1)} transform={`translate(${lerp(0, -230, use)},${-Math.sin(use * 1.6) * 90})`}>{note(ox + 120, lerp(fy - 6, fy + 62, n1), n1)}{n2 > 0 && merge < 1 ? note(ox + lerp(190, 120, merge), lerp(fy - 6, lerp(fy + 44, fy + 62, merge), n2), n2) : null}</g> : null}
          <Guy x={X + 330} y={fy + 110} who="A" s={1.45} sit={d} eyes={1 - d} headTilt={14 * d} look={d > 0.5 ? 0 : 0.8} hr={d > 0.5 ? [32, -46] : use > 0.2 && use < 1 ? [66, -120] : [44, -74]} hl={d > 0.5 ? [-32, -46] : [-44, -74]} mouth={spur > 0.4 ? 'flat' : 'smile'} />
          <rect x={X} y={Y} width={W} height={HH} fill="#05070b" opacity={0.6 * d} />
          {d > 0.8 ? <Zzz x={X + 390} y={fy - 110} t={S.f} s={1.4} /> : null}{spur > 0.4 ? <Tx x={X + 470} y={fy - 250} s={90} c={C.gold}>?</Tx> : null}
          {merge > 0.6 && use < 0.2 ? <Cap x={ox + 120} y={fy + 138} t="still one note" n={14} s={30} c={C.gold} /> : null}
        </Room> : <Room id="s83b" x={100} y={Y} w={1750} h={HH} floor={170} lx={0.5}>
          {[0, 1, 2, 3].map(i => <g key={i}><Door x={210 + i * 420} y={fy - 440} w={230} h={440} c="#4c6b62" /><rect x={285 + i * 420} y={fy - 516} width={80} height={46} rx={8} fill={H_.paper} /><Tx x={325 + i * 420} y={fy - 493} s={34} c={H_.ink}>?</Tx><Zzz x={360 + i * 420} y={fy - 300} t={S.f + i * 17} s={1.1} /></g>)}
          <Guy x={lerp(1960, 975, S.ease('several', 34))} y={fy + 140} who="B" s={1.5} look={look} walk={S.ease('several', 34) < 0.98 ? S.ease('several', 34) * 6 : 0} hl={[-30, -112]} hr={[30, -112]} mouth="flat" />
          {S.ease('several', 34) > 0.97 ? <g transform={`translate(975,${fy + 140 - 168 + 10})`}><rect x={-120} y={-48} width={240} height={100} rx={8} fill={H_.paper} /><Tx x={-50} y={-20} s={28} c={H_.ink}>wake:</Tx><path d="M-94,24 h188" stroke={C.red} strokeWidth={5} strokeDasharray="12 9" /></g> : null}
        </Room>}
      </Svg>
      {wide ? <In at="who" x={100} y={255} w={1750}><T s={44} w={800} c={C.gold} center style={{textShadow: '0 2px 14px #000'}}>who is waiting, and for what?</T></In> : null}
    </>
  );
};
const RustCardInline: React.FC = () => <T s={34} c={C.dim} lh={1.3}>So the loop looks at the queue first, and parks only if it's empty.</T>;

// ------------------------------------------------------------------ S0804: the kettle
export const S0804: React.FC = () => {
  const S = useS(); const X = 980, Y = 235, W = 870, HH = 770, fy = Y + HH - 130, kx = X + 660, ky = Y + 400;
  const w1 = S.ease('one', 12, 14), all = S.ease('all', 12, 14), steam = S.on('all') ? Math.min(1, S.lin('all', 6)) * (1 - S.lin('all', 12, 84)) : S.on('one') ? S.lin('one', 5) * (1 - S.lin('one', 8, 22)) : 0;
  const demo = S.on('wake') && !S.on('notempty') ? S.ease('wake', 12) : 0;
  const xs = [X + 130, X + 320, X + 510], who: ('A' | 'C' | 'D')[] = ['A', 'C', 'D'], cs = [TH.A, TH.C, TH.D];
  return (
    <>
      <H>Condition variables</H>
      <RustCard code={K.CV_C} x={100} y={235} s={30} w={845} at="cv" border={TH.A} hl={[{line: 5, at: 'wait', out: 'notempty'}, {line: 2, at: 'notempty', out: 'one'}]} />
      <RustCard code={K.CV_P} x={100} y={720} s={29} w={845} at="notempty" border={TH.B} hl={[{line: 2, at: 'one', out: 'all', color: TH.B}]} />
      <Svg>
        <Room id="s84" x={X} y={Y} w={W} h={HH} floor={130} lx={0.6}>
          <rect x={kx - 150} y={ky} width={300} height={fy - ky + 20} fill="#4d5560" /><rect x={kx - 158} y={ky - 4} width={316} height={18} rx={5} fill="#79818d" /><rect x={kx - 116} y={ky + 60} width={232} height={110} rx={10} fill="#20252d" /><rect x={kx - 100} y={ky + 32} width={200} height={12} rx={6} fill="#a3a9b6" />
          {S.on('cv') ? <g opacity={S.lin('cv', 10)}><Kettle x={kx} y={ky - 18} s={0.95} label="not_empty" steam={steam} t={S.f} /></g> : null}
          <Shelf x={X + 60} y={Y + 190} w={330} />{S.on('one', -22) ? <Ball x={X + 120} y={lerp(Y + 60, Y + 154, S.ease('one', 12, -22))} t="3" r={36} /> : null}{S.on('all', -26) ? [0, 1, 2].map(i => <Ball key={i} x={X + 210 + i * 76} y={lerp(Y + 60, Y + 154, S.ease('all', 12, -26 + i * 3))} t={String(4 + i)} r={34} />) : null}
          {S.on('wait') ? xs.map((x, i) => {
            // one mutex: each thread locks it, then gives it up and sleeps on the same frame, one after another
            const lockAt = S.at('takes', [-34, 6, 44][i]), napAt = i === 2 ? S.at('step') : S.at('takes', [0, 38][i]), holds = S.f >= lockAt && S.f < napAt;
            const awake = i === 0 ? Math.max(w1, demo) : 0, up = Math.max(awake, all), z = (S.f >= napAt ? 1 : 0) * (1 - up);
            return <g key={i}><Guy x={x} y={fy + 58} who={who[i]} s={1.18} sit={z} eyes={1 - z} headTilt={z * 12} look={all > 0.5 ? 0.6 : z > 0.5 ? 0 : 0.5} hl={z > 0.5 ? [-32, -46] : [-44, -74]} hr={z > 0.5 ? [32, -46] : holds ? [60, -116] : (i === 0 && (awake > 0.6)) ? [60, -116] : [44, -74]} o={S.lin('wait', 10, i * 5)} />
              {z > 0.8 ? <Zzz x={x + 40} y={fy - 136} t={S.f + i * 20} s={1} /> : null}
              {S.f >= lockAt ? <Bolt x={x - 62} y={fy + 94} w={34} s={0.85} c={cs[i]} p={holds ? 1 : i === 0 ? Math.max(awake, 0) : 0} /> : null}</g>;
          }) : null}
          {S.on('step') && !S.on('wake') ? <g opacity={S.lin('step', 6)}><path d={`M${X + 60},${fy - 210} v-26 h520 v26`} stroke={C.gold} strokeWidth={6} fill="none" /><rect x={X + 190} y={fy - 268} width={260} height={56} rx={12} fill={C.gold} /><Tx x={X + 320} y={fy - 240} s={32} c={C.bg}>one step</Tx></g> : null}
          {S.on('one', 6) && !S.on('all') ? <Cap x={X + 320} y={fy - 286} t="notify_one()" n={12} mono s={36} c={C.gold} /> : null}{S.on('all', 4) ? <Cap x={X + 320} y={fy - 286} t="notify_all()" n={12} mono s={36} c={C.gold} /> : null}
        </Room>
      </Svg>
      <In at="step" x={100} y={720} w={845} out="notempty"><T s={40} w={800}>unlock and sleep, <span style={{color: C.gold}}>in one step</span></T><T s={34} c={C.dim} style={{marginTop: 8}}>no gap for a notification to fall into</T></In>
      <In at="wake" x={100} y={850} w={845} out="notempty"><T s={38} w={700} c={C.green}>awake: locked again, guard back in hand</T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0805: as many as you like
export const S0805: React.FC = () => {
  const S = useS(); const lx = 100, ly = 235, lw = 1060, rh = 96, t1 = 11;
  const px = (t: number) => lx + 190 + (t / t1) * (lw - 190), cols = [TH.A, TH.C, '#7fc4e8'], rowsIn = S.ease('consumers', 20);
  const it = (i: number) => S.ease('items', 12, i * 7), sum = Array.from({length: 10}, (_, i) => (it(i) > 0.9 ? i : 0)).reduce((a, b) => a + b, 0);
  const X = 1200, Y = 235, W = 650, HH = 770, fy = Y + HH - 120, ky = Y + 330, two = S.ease('empty', 20), lamp = S.ease('limit', 14, 16), hd = S.ease('different', 14);
  return (
    <>
      <H>As many as you like</H>
      <Svg>
        <Tx x={lx + 166} y={ly + rh / 2} a="end" s={32} c={TH.B}>producer</Tx><path d={`M${px(0)},${ly + rh / 2} H${px(t1)}`} stroke={C.line} strokeWidth={4} />
        {Array.from({length: 10}, (_, i) => <g key={i}><rect x={px(i + 0.3)} y={ly + rh / 2 - 26} width={62} height={52} rx={10} fill={TH.B} /></g>)}
        {[0, 1, 2].map(r => { const p = S.ease('consumers', 16, r * 12), y = ly + 130 + r * rh + (1 - p) * 120; return p > 0 ? <g key={r} opacity={p}><Tx x={lx + 166} y={y + rh / 2} a="end" s={30} c={cols[r]}>{`consumer ${r + 1}`}</Tx><path d={`M${px(0)},${y + rh / 2} H${px(t1)}`} stroke={C.line} strokeWidth={4} /></g> : null; })}
        {Array.from({length: 10}, (_, i) => { const r = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0][i], p = it(i), y0 = ly + rh / 2, y1 = ly + 130 + r * rh + rh / 2; const x = px(i + 0.3) + 31; return S.on('items', i * 7 - 8) || p > 0 ? <g key={i}><path d={`M${x},${y0 + 28} V${lerp(y0 + 28, y1 - 28, p)}`} stroke={rgba(cols[r], 0.5)} strokeWidth={3} strokeDasharray="5 7" /><Ball x={x} y={lerp(y0, y1, p)} t={String(i)} r={26} c={p > 0.9 ? cols[r] : C.gold} /></g> : null; })}
        {S.on('items', 10) ? <g opacity={S.lin('items', 10, 10)}><rect x={lx + 190} y={ly + 130 + 3 * rh + 16} width={lw - 190} height={74} rx={16} fill="#12161d" stroke={C.green} strokeWidth={3} /><Tx x={lx + 190 + (lw - 190) / 2} y={ly + 130 + 3 * rh + 54} s={42} mono c={C.green}>{sum === 45 ? K.SUM : `sum: ${sum}`}</Tx></g> : null}
        <Room id="s85" x={X} y={Y} w={W} h={HH} floor={120} lx={0.5} lamp={1}>
          <rect x={X + 50} y={ky} width={550} height={150} fill="#4d5560" /><rect x={X + 42} y={ky - 4} width={566} height={18} rx={5} fill="#79818d" /><rect x={X + 90} y={ky + 48} width={200} height={80} rx={8} fill="#20252d" /><rect x={X + 360} y={ky + 48} width={200} height={80} rx={8} fill="#20252d" />
          <Kettle x={X + 200} y={ky - 18} s={0.78} steam={S.on('different') && !S.on('empty') ? 0.8 * hd : 0} t={S.f} />
          {two > 0 ? <g opacity={two} transform={`translate(0,${-(1 - two) * 60})`}><Kettle x={X + 480} y={ky - 18} s={0.6} c="#4f7c9d" steam={0.7 * S.lin('empty', 8, 18) * (1 - S.lin('empty', 12, 60))} t={S.f + 9} /></g> : null}
          <Guy x={X + 150} y={fy + 90} who="A" s={1.02} look={S.on('different') && !S.on('empty') ? 0.1 : 0.3} headTilt={S.on('different') && !S.on('empty') ? -6 : 0} /><Guy x={X + 320} y={fy + 90} who="B" s={1.02} look={two > 0.6 ? 0.9 : -0.2} headTilt={two > 0.6 ? 8 : 0} />
          <Tx x={X + 190} y={ky + 88} s={30} mono c="#f5c9c4">not_empty</Tx>{two > 0 ? <Tx x={X + 460} y={ky + 88} s={30} mono c="#bfe0f5" o={two}>empty</Tx> : null}
          {/* a sleeper with a lamp on a timer */}
          <Guy x={X + 495} y={fy + 90} who="C" s={1.02} sit={1 - lamp} eyes={lamp} headTilt={(1 - lamp) * 12} hl={lamp < 0.5 ? [-32, -46] : [-44, -74]} hr={lamp < 0.5 ? [32, -46] : [44, -74]} />{lamp < 0.2 ? <Zzz x={X + 530} y={fy - 80} t={S.f} /> : null}
          {S.on('limit', -6) ? <g opacity={S.lin('limit', 10, -6)}><rect x={X + 566} y={fy - 6} width={74} height={80} rx={5} fill={H_.wood} /><rect x={X + 566} y={fy - 6} width={74} height={9} fill={H_.woodL} /><path d={`M${X + 603},${fy - 8} v-40`} stroke={H_.brass} strokeWidth={8} /><path d={`M${X + 570},${fy - 44} l16,-52 h34 l16,52 z`} fill={lamp > 0.5 ? H_.lamp : '#8c8573'} />{lamp > 0.5 ? <circle cx={X + 603} cy={fy - 66} r={110} fill={H_.lamp} opacity={0.16} /> : null}</g> : null}
        </Room>
      </Svg>
      <In at="different" x={100} y={770} w={1060}><T s={38} w={800}>one condition variable per condition</T></In>
      <In at="single" x={100} y={830} w={1060}><T s={38} w={800} c={C.gold}>each one with a single mutex</T></In>
      <In at="limit" x={100} y={895} w={1060}><T s={38} w={700} c={C.dim}>or give up waiting: <Mn c={C.blue}>park_timeout</Mn>, <Mn c={C.blue}>wait_timeout</Mn></T></In>
    </>
  );
};

// ------------------------------------------------------------------ S0901: the house, room by room
export const S0901: React.FC = () => {
  const S = useS(); const off = S.ease('compile', 20, 14), L = (k: string) => S.ease(k, 16) * (1 - off);
  const X = 960, Y = 440, W = 800, HH = 480, leave = S.ease('race', 40, 0), id = useUid('s91');
  const rows: [string, string, string, string, string][] = [['move', 'only one thread needs it', 'move', C.violet, ''], ['lend', 'the threads end soon', 'thread::scope', C.gold, ''], ['count', "nobody knows who's last", 'Arc', C.teal, ''], ['changes', 'it changes', 'Mutex / RwLock', C.red, ''], ['waiting', 'wait for a change', 'Condvar', C.blue, '']];
  return (
    <>
      <H>Choose how to share</H>
      {rows.map(([k, a, b, c], i) => (
        <In key={k} at={k} x={100} y={235 + i * 98} w={800} h={84} from="left"><div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, background: rgba(c, 0.1), border: `2px solid ${rgba(c, 0.6)}`, borderLeft: `10px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', fontFamily: FONT}}><span style={{fontSize: 34, fontWeight: 600}}>{a}</span><span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: c}}>{b}</span></div></In>))}
      <TerminalCard x={100} y={738} w={800} s={25} cmd="" at="race" rows={5} stagger={4} lines={K.RUN_A} style={{transform: 'none'}} title="with join" />
      <Svg>
        <defs><clipPath id={`${id}c`}><rect x={930} y={225} width={920} height={790} rx={26} /></clipPath><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#121a2b" /><stop offset="1" stopColor="#2a3754" /></linearGradient></defs>
        <g clipPath={`url(#${id}c)`}><rect x={930} y={225} width={920} height={790} fill={`url(#${id}s)`} /><circle cx={1770} cy={300} r={24} fill="#e8e3cf" opacity={0.85} /><rect x={930} y={920} width={920} height={100} fill="#2a3b2d" />
          <House id="s91" x={X + 30} y={Y} w={W} h={HH} rooms={[
            {x: 0, y: 0, w: 262, h: 232, lit: L('move'), wall: '#5a4a40', el: <g opacity={0.25 + 0.75 * L('move')}><Guy x={130} y={222} who="A" s={0.72} /><Carton x={130} y={176} w={150} h={64} label="numbers" s={24} /></g>},
            {x: 272, y: 0, w: 256, h: 232, lit: L('count'), wall: '#3d5a5c', el: <g opacity={0.25 + 0.75 * L('count')}><Shelf x={34} y={180} w={188} /><Mug x={120} y={180} s={0.56} brushes={[{c: TH.A}, {c: TH.B}]} /></g>},
            {x: 538, y: 0, w: 262, h: 232, lit: L('changes'), wall: '#4b5f6b', el: <g opacity={0.25 + 0.75 * L('changes')}><Door x={80} y={40} w={104} h={180} c="#5d7f8c" handle={false}><Dial x={78} y={92} r={17} p={L('changes')} /></Door></g>},
            {x: 0, y: 242, w: 330, h: 238, lit: L('lend'), wall: '#4b5a52', el: <g opacity={0.25 + 0.75 * L('lend')}><Blanket id="s91b" x={20} y={176} w={230} d={46} /><Carton x={150} y={214} w={96} h={52} label="" /></g>},
            {x: 340, y: 242, w: 210, h: 238, lit: 0.55 * (1 - off), wall: '#46535c', el: <><Door x={60} y={50} w={96} h={172} c="#35695a" open={Math.sin(Math.PI * leave)} inside="#1c2740" />{leave < 0.35 ? <Shoes x={40} y={220} c={TH.main} s={0.42} /> : null}</>},
            {x: 560, y: 242, w: 240, h: 238, lit: L('waiting'), wall: '#5a5240', el: <g opacity={0.25 + 0.75 * L('waiting')}><rect x={50} y={150} width={150} height={74} fill="#4d5560" /><rect x={44} y={146} width={162} height={9} rx={3} fill="#79818d" /><Kettle x={130} y={140} s={0.46} steam={0.7 * L('waiting')} t={S.f} /></g>},
          ]} />
          {S.on('so') && leave < 0.98 ? <Guy x={lerp(X + 30 + 470, X + 30 + 450, leave)} y={Y + HH - 14} who="main" s={0.72} shoes={leave > 0.35} o={(1 - seg(leave, 0.8, 1)) * S.lin('so', 10)} look={-0.3} /> : null}
        </g>
      </Svg>
      <In at="choose" x={930} y={966} w={920}><T s={32} w={700} c={C.gold} center style={{textShadow: '0 2px 12px #000'}}>choose well, and let go of your locks</T></In>
    </>
  );
};
void Lanes; void Illus; void Hand; void KTable; void Window; void lp; void mix; void interpolate; void CL; void rowsNever;
function rowsNever() { return null; }
