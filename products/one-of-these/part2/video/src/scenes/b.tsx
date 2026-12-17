// Chapters 2–4: patterns that bind, matching Option, matches are exhaustive.
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, H, In, Ring, rgba, useS} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {R} from '../palette';
import {Track, trackGeom, Rolling, Fx, Illus, Lab, lerp, rollPos} from '../track';
import {US_STATE, QUARTER_ARM, PLUS_ONE, PLUS_ONE_BROKEN, E0004} from '../code';
import {COIN_LINES, COIN_CENTS, PLUS_ONE_LINE} from '../values';

// ---------------------------------------------------------------- S0201 a quarter with a state on it
export const S0201: React.FC = () => {
  const S = useS();
  const g = trackGeom(110, 330, 1700, [{w: 100}, {w: 100}, {w: 100}, {w: 120}], 40);
  const q = g.holes[3];
  const dropF = S.at('binds') + 50 + 12;
  const lift = S.f >= dropF ? Math.min(1, (S.f - dropF) / 18) : 0;
  const ax = 900, ay = 470, s = 26;
  const geo = rustGeom(ax, ay, s);
  const tx = geo.colX(14), ty = geo.lineTop(0) - 48;
  return (
    <>
      <H at="story">A quarter with a state on it</H>
      <In at="story" d={10} x={1300} y={150} from="right"><Lab x={0} y={0} s={24} c={C.dim}>US state quarters, 1999–2008: one design per state</Lab></In>
      <Track g={g} at="story" s={22} holes={[
        {label: 'Coin::Penny', val: String(COIN_CENTS[0])}, {label: 'Coin::Nickel', val: String(COIN_CENTS[1])},
        {label: 'Coin::Dime', val: String(COIN_CENTS[2])}, {label: 'Coin::Quarter(state)', val: String(COIN_CENTS[3]), lit: 'binds'},
      ]} />
      <Rolling g={g} at="binds" dur={50} hole={3} face="Alaska" s={14} r={40} />
      <RustCard x={90} y={470} s={18} at="variant" code={US_STATE} hl={[{line: 11, at: 'variant', color: C.teal}]} />
      <RustCard x={ax} y={ay} s={s} at="binds" code={QUARTER_ARM} hl={[{line: 0, at: 'binds', d: 50, color: C.gold, from: 14, to: 19}]} />
      {/* the state's name lifts off the coin's face into the binding */}
      {lift > 0 ? (
        <div style={{position: 'absolute', left: lerp(q.cx - 40, tx, lift), top: lerp(g.yAt(q.cx) + 90, ty, lift), fontFamily: MONO, fontSize: 28, color: R.type, background: R.code, border: `2px solid ${rgba(C.gold, 0.7)}`, borderRadius: 10, padding: '4px 12px', whiteSpace: 'nowrap'}}>
          <span style={{color: R.ident}}>state</span> = <span style={{color: R.type}}>UsState::Alaska</span>
        </div>
      ) : null}
      <TerminalCard x={900} y={680} w={720} at="prints" cmd="" title="Output" lines={[{t: COIN_LINES[1], at: 'prints', d: 6}]} />
      <In at="total" x={900} y={880}>
        <span style={{fontFamily: MONO, fontSize: 34, color: C.text}}>{COIN_CENTS.join(' + ')} = <b style={{color: R.val}}>{COIN_LINES[2].split(' = ')[1]}</b></span>
      </In>
      <In at="total" d={6} x={1340} y={888}><Illus t="one of each coin, as run" /></In>
    </>
  );
};

// ---------------------------------------------------------------- S0301 plus_one
const POS = [{w: 130}, {w: 150}];
export const S0301: React.FC = () => {
  const S = useS();
  const cx = 90, cy = 260, s = 30;
  const geo = rustGeom(cx, cy, s);
  const line3 = PLUS_ONE.split('\n')[3];
  const iCol = line3.indexOf('i + 1');
  const g = trackGeom(820, 640, 980, POS, 40, 160);
  const lift = S.on('bind') ? S.ease('bind', 22, 10) : 0;
  const give = S.ease('give', 22);
  const hx = g.holes[1].cx, hy = g.yAt(hx);
  return (
    <>
      <H at="fn"><span style={{fontFamily: MONO}}>plus_one</span></H>
      <RustCard x={cx} y={cy} s={s} at="fn" code={PLUS_ONE} hl={[{line: 2, at: 'roll', d: 20, color: C.dim}, {line: 3, at: 'bind', color: C.gold}]} />
      <Track g={g} at="fn" d={10} s={28} holes={[{label: 'None', val: 'None'}, {label: 'Some(i)', lit: 'bind'}]} />
      <Rolling g={g} at="roll" dur={46} hole={1} face="Some(5)" s={15} r={46} />
      {S.on('bind') ? <Lab x={hx - 60} y={hy + 96} s={30} mono c={C.text} o={S.ease('bind', 10)}>i = <span style={{color: R.val}}>5</span></Lab> : null}
      {/* the 5 lifts into the i of i + 1 */}
      {lift > 0 ? (
        <div style={{position: 'absolute', left: lerp(hx, geo.colX(iCol), lift), top: lerp(hy + 90, geo.lineTop(3), lift), fontFamily: MONO, fontSize: 30, lineHeight: '45px', fontWeight: 700, color: R.val, background: lift >= 1 ? R.code : undefined}}>5</div>
      ) : null}
      {S.on('give') ? (
        <div style={{position: 'absolute', left: hx - 80, top: lerp(hy + 140, hy + 230, give), fontFamily: MONO, fontSize: 40, fontWeight: 700, color: R.type, opacity: give}}>Some(<span style={{color: R.val}}>6</span>)</div>
      ) : null}
      <TerminalCard x={90} y={620} w={560} at="give" d={10} cmd="" title="Output" lines={[{t: 'Some(6)', at: 'give', d: 16}]} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 pause: which arm?
export const S0302: React.FC = () => {
  const S = useS();
  const g = trackGeom(420, 640, 1080, POS, 40, 160);
  return (
    <>
      <In at="ask" x={0} y={250} w={1920}>
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 700, color: C.text}}>
          <span style={{fontFamily: MONO, color: R.fn}}>plus_one</span><span style={{fontFamily: MONO}}>(<span style={{color: R.type}}>None</span>)</span>: which arm runs,
          <br />and are the later arms compared?
        </div>
      </In>
      <Ring x={960} y={560} />
      <Track g={g} at="answer" s={28} holes={[{label: 'None', val: 'None', lit: 'answer'}, {label: 'Some(i)', val: 'Some(i + 1)', tag: 'not compared', tagAt: 'answer'}]} />
      {S.on('answer') ? <Rolling g={g} at="answer" d={4} dur={22} hole={0} face="None" s={16} r={44} /> : null}
      <TerminalCard x={660} y={880} w={600} at="answer" d={20} cmd="" title="Output" lines={[{t: PLUS_ONE_LINE, at: 'answer', d: 26}]} />
    </>
  );
};

// ---------------------------------------------------------------- S0401 the forgotten None
export const S0401: React.FC = () => {
  const S = useS();
  const g = trackGeom(860, 330, 900, [{w: 150}], 40, 220);
  const mx = 90, my = 560, ms = 21;
  const msg = E0004.slice(0, 9).join('\n');
  const geo = msgGeom(0, 0, ms);
  const W = Math.round(Math.max(...E0004.slice(0, 9).map(l => l.length)) * ms * 0.6 + 2 * 32 + 8);
  const Hh = 2 * 22 + 9 * ms * 1.5;
  const caretX = geo.colX(28), caretY = geo.lineY(4);
  const iris = S.ease('which', 30);
  const radius = lerp(1400, 270, iris);
  return (
    <>
      <H at="drop">The forgotten <span style={{fontFamily: MONO}}>None</span></H>
      <RustCard x={90} y={250} s={26} at="drop" code={PLUS_ONE_BROKEN} />
      <Track g={g} at="drop" s={28} holes={[{label: 'Some(i)', val: 'Some(i + 1)'}]} />
      <Rolling g={g} at="drop" d={10} dur={50} hole={-1} face="None" s={16} r={44} />
      <CompilerMessage text={msg} x={mx} y={my} s={ms} at="error" faded={[6, 7, 8]} />
      {/* a dark cover closes in from the edges onto the caret and its label (irisWipe cuts the hole) */}
      {S.on('which') ? (
        <Fx x={mx} y={my} w={W} h={Hh} effects={[irisWipe({center: [caretX / W, caretY / Hh], points: 64, outerRadius: radius, feather: 90})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'rgba(16,18,22,0.86)'}} />
        </Fx>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 the fix it suggests
const FIXED = `fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        Some(i) => Some(i + 1),
        None => todo!(),
    }
}`;
export const S0402: React.FC = () => {
  const S = useS();
  const g = trackGeom(860, 330, 900, [{w: 150}, {w: 150}], 40, 200);
  const help = E0004.slice(9).join('\n');
  const hx = 90, hy = 600, hs = 18;
  const hgeo = msgGeom(hx, hy, hs);
  const cgeo = rustGeom(90, 250, 26);
  const lift = S.ease('adding', 22);
  return (
    <>
      <H at="help">The fix it suggests</H>
      <RustCard x={90} y={250} s={26} at="help" code={FIXED} lineAt={[undefined, undefined, undefined, 'adding', undefined, undefined]} hl={[{line: 3, at: 'adding', d: 18, color: C.green}]} />
      <CompilerMessage text={help} x={hx} y={hy} s={hs} at="help" d={6} stagger={4} />
      {/* the suggested arm lifts out of the help text into the code */}
      {S.on('adding') && lift < 1 ? (
        <div style={{position: 'absolute', left: lerp(hgeo.colX(4), cgeo.colX(0), lift), top: lerp(hgeo.lineTop(3), cgeo.lineTop(3), lift), fontFamily: MONO, fontSize: lerp(hs, 26, lift), whiteSpace: 'pre', color: R.type, opacity: 1 - lift * 0.3}}>
          {'            None => todo!(),'}
        </div>
      ) : null}
      <Track g={g} at="help" s={28} endTick="every" holes={[{label: 'Some(i)', val: 'Some(i + 1)'}, {label: 'None', val: 'todo!()', grow: 'adding'}]} />
      <Rolling g={g} at="every" dur={40} hole={1} face="None" s={16} r={44} />
      <In at="billion" x={860} y={540}><Lab x={0} y={0} s={28} c={C.text} wt={600}>every possibility covered: <span style={{color: C.green}}>no value that isn't there gets used</span></Lab></In>
    </>
  );
};
