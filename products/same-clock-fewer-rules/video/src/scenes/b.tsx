// Same Clock, Fewer Rules, scenes 4-1 (the store with two jetties), 5-1 (the long jetty), 5-2 (the bar comes into
// focus: levels, pause 1), 6-1 (the carved lashing: emboss), 6-2 (the stained harbour log: speckle, pause 2).
//
// The ship in these five scenes: each untie scene opens on the ship at HERO size and unties its tie on {untie};
// the ship then shrinks into the bottom-right CORNER, where it stays (small, tags hidden, its open bands still showing
// how far the video has got) while the harbour takes the frame. The two pause scenes keep it in the corner, still.
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {emboss} from '@remotion/effects/emboss';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring, rnd, FrameCtx} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, ly, panelH, geo} from '../pat';
import {Ship, useShipGeom, PURE, REEFS, SAND, COPPER, COPPER_D, WOOD, shade} from '../ship';
import {Quay, Harbour, Store, jettyGeom, Jetty, Boom, Boat, Splash, Letter, Parcel, PLANK, PLANK_D} from '../harbour';

type K = string | number;
type P = {x: number; y: number};
const cl = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const bell = (p: number) => Math.max(0, Math.sin(Math.PI * cl(p)));
const sm = (u: number) => { const v = cl(u); return v * v * (3 - 2 * v); };
/** a point along a polyline, u 0..1 (equal time per leg) */
const along = (pts: P[], u: number): P => {
  if (u <= 0) return pts[0];
  if (u >= 1) return pts[pts.length - 1];
  const t = u * (pts.length - 1), i = Math.floor(t), r = t - i;
  return {x: mix(pts[i].x, pts[i + 1].x, r), y: mix(pts[i].y, pts[i + 1].y, r)};
};
const hexMix = (a: string, b: string, t: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(mix((A >> s) & 255, (B >> s) & 255, cl(t)));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};

// ---------------------------------------------------------------- the ship's two places
const HERO = {x: 1400, y: 860, scale: 0.78};
const CORNER = {x: 1730, y: 968, scale: 0.2};
/** Lifts a scene's panels so the corner ship has room under them. */
const Lift: React.FC<{dy: number; children?: React.ReactNode}> = ({dy, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${-dy}px)`}}>{children}</div>
);
const toward = (a: {x: number; y: number; scale: number}, b: {x: number; y: number; scale: number}, m: number) =>
  ({x: mix(a.x, b.x, m), y: mix(a.y, b.y, m), scale: mix(a.scale, b.scale, m)});

/** The frame the ambient motion (ripples, bob) should use: it stops for the countdown and resumes after. */
const useStill = () => {
  const S = useS();
  const g = S.gaps[0];
  if (!g) return S.f;
  const f0 = Math.round((g.at + 0.2) * S.fps) - 12, f1 = S.at('ans');
  return S.f < f0 ? S.f : S.f < f1 ? f0 : S.f - (f1 - f0);
};
const Still: React.FC<{f: number; children?: React.ReactNode}> = ({f, children}) => <FrameCtx.Provider value={f}>{children}</FrameCtx.Provider>;

/** "first rule lifted" + the rule's name, at the left while the tie comes off. */
const Lifted: React.FC<{nth: string; i: number; out: K; d?: number}> = ({nth, i, out, d = 0}) => {
  const S = useS();
  const o = S.lin('untie', 12, 4) * (1 - S.lin(out, 12, d));
  if (o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: 110, top: 400, opacity: o, transform: `translateY(${(1 - S.ease('untie', 18, 4)) * 20}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>{nth} rule lifted</div>
      <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: SAND, marginTop: 10, whiteSpace: 'nowrap'}}>{REEFS[i]}</div>
    </div>
  );
};

/** A plain SVG label. */
const Tx: React.FC<{x: number; y: number; c?: string; s?: number; w?: number; mono?: boolean; o?: number; a?: 'start' | 'middle' | 'end'; it?: boolean; children?: React.ReactNode}> =
  ({x, y, c = C.text, s = 22, w = 700, mono, o = 1, a = 'start', it, children}) =>
    o <= 0.001 ? null : <text x={x} y={y} textAnchor={a} fontFamily={mono ? MONO : FONT} fontSize={s} fontWeight={w} fontStyle={it ? 'italic' : undefined} fill={c} opacity={o}>{children}</text>;

/** A board with mono text (a barrier sign). */
const Sign: React.FC<{x: number; y: number; t: string; c?: string; o?: number; s?: number; glow?: number; tc?: string}> = ({x, y, t, c = C.gold, o = 1, s = 20, glow = 0, tc}) => {
  if (o <= 0.001) return null;
  const w = t.length * s * 0.6 + 24;
  return (
    <g opacity={o}>
      {glow > 0.01 ? <rect x={x - 6} y={y - 6} width={w + 12} height={s * 1.6 + 12} rx={10} fill="none" stroke={rgba(c, 0.6 * glow)} strokeWidth={5} /> : null}
      <rect x={x} y={y} width={w} height={s * 1.6} rx={6} fill="#14171c" stroke={c} strokeWidth={2} />
      <text x={x + 12} y={y + s * 1.13} fontFamily={MONO} fontSize={s} fontWeight={700} fill={tc ?? c}>{t}</text>
    </g>
  );
};

const Tick: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 44, c = C.green, p = 1}) => (
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s / 48})`} opacity={cl(p * 2)}>
      <circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} />
      <path d="M14 25 L21 32 L35 17" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl(p * 1.4 - 0.3)} />
    </g>
  )
);
const Cross: React.FC<{x: number; y: number; s?: number; c?: string; p?: number}> = ({x, y, s = 44, c = C.red, p = 1}) => (
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s / 48})`} opacity={cl(p * 2)}>
      <circle cx={24} cy={24} r={21} fill={rgba(c, 0.16)} stroke={c} strokeWidth={3} />
      <path d="M16 16 L32 32 M32 16 L16 32" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - cl(p * 1.4 - 0.3)} />
    </g>
  )
);

/** The corner ship (and its trip there from HERO on cue k). */
const shipAt = (S: ReturnType<typeof useS>, k: K | null, dur = 40) => {
  const m = k === null ? 1 : S.ease(k, dur);
  return {...toward(HERO, CORNER, m), m};
};

// ================================================================ 4-1 · the store with two jetties
const MAIL = [
  'protected type Mailbox',
  '  with Priority => 10',
  'is',
  '   entry Put (Item : in  Integer);',
  '   entry Get (Item : out Integer);',
  'private',
  '   Box   : Integer_Array (1 .. 8);',
  '   Count : Natural := 0;',
  'end Mailbox;',
  '',
  'protected body Mailbox is',
  '   entry Put (Item : in Integer)',
  '     when Count < 8 is ...',
  '   entry Get (Item : out Integer)',
  '     when Count > 0 is ...',
  'end Mailbox;',
].map(t => ({t}));
const FAMILY = ['type Channel is (Left, Right);', 'entry Wait (Channel);'].map(t => ({t}));

export const S0301: React.FC = () => {
  const S = useS();
  const sh = shipAt(S, 'one');
  const tagO = 1 - S.lin('one', 14);
  const pan = S.ease('one', 44);
  const panY = (1 - pan) * 700;
  // the harbour
  const getJ = jettyGeom({x: 1390, y: 560, dir: 1, posts: 2, gap: 120});
  const putJ = jettyGeom({x: 1150, y: 560, dir: -1, posts: 2, gap: 120});
  const W = S.at('waits');
  // stock: fills on "when the box is full"; one taken by Get, one put back by Put
  const filled = 8 * S.ease('drop', 22, 160) - S.lin(W, 8, 104) + S.lin(W, 8, 150);
  const getUp = cl(filled * 4); // Count > 0
  const putUpRaw = S.ease(W, 14, 116) * (1 - S.ease(W, 14, 196));
  const putBoomO = S.lin('two', 14, 24);
  const ramp = mix(0.35, 2, S.ease('two', 34));
  // Put boat A: arrives with a letter, the letter drops, it leaves
  const aIn = S.ease('drop', 60, 110), aOut = S.ease('drop', 40, 252);
  const aPos = aOut > 0 ? along([{x: 1098, y: putJ.berth(0).y}, putJ.out], aOut) : along([putJ.out, {x: 1098, y: putJ.berth(0).y}], aIn);
  const dropU = S.lin('drop', 26, 200);
  // Put boat B: comes in with a letter, waits behind the boom, then goes in when there is room
  const bIn = S.ease(W, 34, 0), bGo = S.ease(W, 26, 126), bOut = S.ease(W, 40, 160);
  const bGate = {x: putJ.gate.x - 46, y: putJ.gate.y};
  const bPos = bOut > 0 ? along([bGate, {x: bGate.x - 20, y: putJ.chBot + 40}, {x: 760, y: putJ.chBot + 60}], bOut) : bGo > 0 ? along([putJ.berth(0), bGate], bGo) : along([putJ.out, putJ.berth(0)], bIn);
  // Get boat C: comes in (the boom is up: there is mail), takes a letter, leaves
  const cIn = S.ease(W, 32, 72), cOut = S.ease(W, 36, 114);
  const cGate = {x: getJ.gate.x + 46, y: getJ.gate.y};
  const cPos = cOut > 0 ? along([cGate, getJ.out], cOut) : along([getJ.out, getJ.berth(1), cGate], cIn);
  // the entry family
  const famP = S.ease('family', 26, 30);
  const fam = [jettyGeom({x: 1390, y: 790, dir: 1, posts: 1, gap: 100, w: 26, ch: 46}), jettyGeom({x: 1390, y: 890, dir: 1, posts: 1, gap: 100, w: 26, ch: 46})];
  const capPut = S.lin('drop', 12, 20) * (1 - S.lin('two', 10));
  const capEntry = S.lin('two', 12, 30) * (1 - S.lin(W, 10, 138));
  const bars = S.lin(W, 12, 140);
  return (
    <>
      <Lifted nth="First" i={0} out="one" />
      <Svg>
        <Ship {...sh} open={0} untie={{i: 0, at: 'untie', d: 6}} tags={tagO} rigTags={tagO} bob={mix(1, 0.4, sh.m)} />
        <g transform={`translate(0 ${panY - 150})`} opacity={cl(pan * 3)}>
          <Harbour x1={680} y1={340} x2={1840} y2={960} />
          <Quay x1={1150} y1={340} x2={1390} y2={960} />
          <Store x={1300} y={640} w={180} h={150} prio="10" name="Mailbox" slots={8} filled={filled} door={bell(S.lin(W, 14, 98)) + bell(S.lin(W, 14, 146))} />
          <Jetty x={getJ.x} y={getJ.y} dir={1} posts={2} gap={120} label="Get" />
          <Boom x={getJ.mouth.x} y={getJ.mouth.y} dir={1} up={getUp} />
          <Jetty x={putJ.x} y={putJ.y} dir={-1} posts={2} gap={120} upto={ramp} label="Put" o={S.lin('drop', 14, 6)} />
          <Boom x={putJ.mouth.x} y={putJ.mouth.y} dir={-1} up={putUpRaw} o={putBoomO} />
          {/* captions under the jetties */}
          <Tx x={1400} y={720} c={C.teal} s={22} o={S.lin('one', 12, 316) * (1 - bars)}>entry: a caller may wait</Tx>
          <Tx x={1140} y={720} a="end" c={C.dim} s={22} o={capPut}>plain procedure: no waiting</Tx>
          <Tx x={1140} y={720} a="end" c={C.teal} s={22} o={capEntry}>entry: a caller may wait</Tx>
          <Tx x={1140} y={720} a="end" c={C.gold} s={22} mono o={bars}>when Count &lt; 8</Tx>
          <Tx x={1400} y={720} c={C.gold} s={22} mono o={bars}>when Count &gt; 0</Tx>
          {/* Put boat A and its letter */}
          {S.on('drop', 110) && aOut < 1 ? <Boat x={aPos.x} y={aPos.y} dir={1} cargo={dropU > 0 ? undefined : 'letter'} /> : null}
          {dropU > 0 && dropU < 1 ? <Letter x={1100 - 90 * dropU} y={putJ.berth(0).y - 20 * Math.sin(Math.PI * dropU) + 50 * dropU * dropU} s={0.72} o={1 - cl((dropU - 0.7) / 0.3)} /> : null}
          <Splash x={1010} y={putJ.berth(0).y + 50} p={S.lin('drop', 30, 222)} />
          <Tx x={940} y={putJ.berth(0).y + 58} a="end" c={C.dim} s={24} it o={S.lin('drop', 12, 226) * (1 - S.lin('two', 10))}>dropped</Tx>
          {/* Put boat B, Get boat C */}
          {S.on(W) && bOut < 1 ? <Boat o={1 - cl((bOut - 0.75) / 0.25)} x={bPos.x} y={bPos.y} dir={1} cargo={S.on(W, 152) ? undefined : 'letter'} tie={bGo <= 0 && bIn >= 1 ? putJ.post(0) : undefined} /> : null}
          {S.on(W, 72) && cOut < 1 ? <Boat x={cPos.x} y={cPos.y} dir={-1} cargo={S.on(W, 106) ? 'letter' : undefined} /> : null}
          {/* the entry family: two tiny jetties from one dock */}
          {famP > 0 ? fam.map((g, k) => (
            <g key={k} opacity={cl(famP * 2 - k * 0.4)}>
              <Jetty x={g.x} y={g.y} dir={1} posts={1} gap={100} w={26} ch={46} upto={cl(famP * 1.6 - k * 0.5)} />
              <Tx x={g.end + 16} y={g.y + 7} c={C.teal} s={22} mono>{k === 0 ? 'Wait (Left)' : 'Wait (Right)'}</Tx>
            </g>
          )) : null}
        </g>
      </Svg>
      <Lift dy={150}>
      <In at="one" d={14} x={110} y={420} w={500} from="up" out="two">
        <T s={28} w={600} c={C.dim}>Under Ravenscar</T>
        <T s={38} w={800} c={C.text} lh={1.2} style={{marginTop: 8}}>one entry per protected object</T>
      </In>
      <Src x={100} y={336} w={540} s={21} title="a protected type with two entries" lines={MAIL} at="two" from="left"
        hl={[{at: 'two', a: 4, b: 5}, {at: W, a: 12, b: 13}, {at: S.at(W, 72), a: 14, b: 15}, {at: S.at(W, 138), a: 12, b: 15}]} />
      <Illus x={100} y={936} t="for example" at="two" d={10} />
      <Src x={690} y={770} w={430} s={20} title="an entry family" lines={FAMILY} at="family" from="up" />
      <Illus x={690} y={892} t="for example" at="family" d={10} />
      </Lift>
    </>
  );
};

// ================================================================ 5-1 · the long jetty
export const S0302: React.FC = () => {
  const S = useS();
  const sh = shipAt(S, 'err');
  const tagO = 1 - S.lin('err', 14);
  const pan = S.ease('err', 44);
  const panY = (1 - pan) * 700;
  const J = jettyGeom({x: 500, y: 560, dir: 1, posts: 5, gap: 150});
  const by = J.berth(0).y;
  const upto = mix(1, 5, S.ease('queue', 54));
  const Q = S.at('queue'), O = S.at('order'), Tk = S.at('task');
  const num = S.on(Q);
  // boat 1: tied from the start; served first on {order}
  const s1 = S.ease(O, 20, 24), l1 = S.ease(O, 70, 52);
  const gate = {x: J.gate.x + 46, y: by};
  const p1 = l1 > 0 ? along([gate, {x: 610, y: 700}, {x: 760, y: 830}, {x: 1750, y: 870}], l1) : along([J.berth(0), gate], s1);
  // boat 2: the rejected second caller, which becomes second in the queue under Jorvik
  const a2 = S.ease('err', 50, 132);
  const wait2 = {x: 700, y: by};
  const moveUp = S.ease(O, 30, 58);
  const q2 = S.ease(Q, 30, 20);
  let p2 = along([{x: 1600, y: by}, wait2], a2);
  if (q2 > 0) p2 = along([wait2, J.berth(1)], q2);
  if (moveUp > 0) p2 = along([J.berth(1), J.berth(0)], moveUp);
  // boats 3..5 glide in
  const pk = (k: number) => {
    const a = S.ease(Q, 44, 62 + 22 * (k - 3));
    let p = along([{x: 1760, y: by}, J.berth(k - 1)], a);
    if (moveUp > 0) p = along([J.berth(k - 1), J.berth(k - 2)], moveUp);
    return {p, a};
  };
  const boom = S.ease(O, 14, 14) * (1 - S.ease(O, 14, 96));
  const stock = S.lin(O, 8, 8) - S.lin(O, 8, 46);
  const xFlare = S.sp('err', 176, {damping: 11, stiffness: 160});
  const xO = 1 - S.lin(Q, 10);
  // the task that tries to grow an entry of its own: boat 4 (third in line after the move-up)
  const b4 = pk(4).p;
  const grow = S.ease(Tk, 30, 50), strike = S.ease(Tk, 14, 146), gone = S.lin(Tk, 26, 196);
  return (
    <>
      <Lifted nth="Second" i={1} out="err" />
      <Svg>
        <Ship {...sh} open={1} untie={{i: 1, at: 'untie', d: 6}} tags={tagO} rigTags={tagO} bob={mix(1, 0.4, sh.m)} />
        <g transform={`translate(0 ${panY - 100})`} opacity={cl(pan * 3)}>
          <Harbour x1={200} y1={340} x2={1840} y2={900} seed={2} />
          <Quay x1={240} y1={340} x2={500} y2={900} />
          <Store x={380} y={620} w={200} h={150} prio="10" name="Mailbox" slots={8} filled={stock} door={bell(S.lin(O, 14, 40))} />
          <Jetty x={J.x} y={J.y} dir={1} posts={5} gap={150} upto={upto} label="Get" />
          <Boom x={J.mouth.x} y={J.mouth.y} dir={1} up={boom} />
          {/* boat 1 */}
          {l1 < 1 ? <Boat o={1 - cl((l1 - 0.8) / 0.2)} x={p1.x} y={p1.y} dir={-1} n={num ? 1 : undefined} cargo={S.on(O, 46) ? 'parcel' : undefined} tie={s1 <= 0 ? J.post(0) : undefined} /> : null}
          {/* boat 2 */}
          {S.on('err', 132) ? <Boat x={p2.x} y={p2.y} dir={-1} n={num ? 2 : undefined} tie={q2 >= 1 && moveUp <= 0 ? J.post(1) : moveUp >= 1 ? J.post(0) : undefined} /> : null}
          {[3, 4, 5].map(k => {
            const {p, a} = pk(k);
            if (a <= 0) return null;
            const tied = a >= 1 && (moveUp <= 0 || moveUp >= 1);
            return <Boat key={k} x={p.x} y={p.y} dir={-1} n={k} tie={tied ? J.post(moveUp >= 1 ? k - 2 : k - 1) : undefined} />;
          })}
          {/* the second caller is an error under Ravenscar */}
          {S.on('err', 176) && xO > 0 ? (
            <g opacity={xO}>
              <g transform={`translate(${wait2.x} ${by - 74}) scale(${0.6 + 0.4 * xFlare})`}>
                <circle r={26} fill={rgba(C.red, 0.18)} stroke={C.red} strokeWidth={3} />
                <path d="M-10,-10 L10,10 M10,-10 L-10,10" stroke={C.red} strokeWidth={5} strokeLinecap="round" />
              </g>
              <Tx x={wait2.x} y={J.chBot + 50} a="middle" c={C.red} s={26}>error: a second caller</Tx>
              <Tx x={wait2.x} y={J.chBot + 90} a="middle" c={C.dim} s={24} w={600} o={S.lin('err', 12, 262)}>so, in practice, one task per entry</Tx>
            </g>
          ) : null}
          <Tx x={870} y={J.chBot + 56} a="middle" c={C.teal} s={26} o={S.lin(Q, 12, 70) * (1 - S.lin(Tk, 10))}>callers queue up</Tx>
          <Tx x={870} y={J.chBot + 96} a="middle" c={C.dim} s={24} w={600} o={S.lin(O, 12, 30) * (1 - S.lin(Tk, 10))}>served in the order they arrived</Tx>
          {/* a task with an entry of its own: not allowed */}
          {grow > 0 && gone < 1 ? (
            <g opacity={1 - gone}>
              {/* a tiny jetty off the boat's side, with its own bollard and name board */}
              {Array.from({length: 5}, (_, k) => cl(grow * 5 - k) > 0 ? (
                <rect key={k} x={b4.x - 14} y={b4.y + 17 + k * 11} width={28} height={9.5} rx={2} fill={PLANK} stroke={PLANK_D} strokeWidth={1} opacity={cl(grow * 5 - k)} />
              ) : null)}
              <g opacity={cl(grow * 2 - 1)}>
                <circle cx={b4.x + 24} cy={b4.y + 58} r={6} fill="#3b4048" stroke="#9aa3b5" strokeWidth={1.8} />
                <rect x={b4.x + 34} y={b4.y + 36} width={74} height={26} rx={5} fill="#14171c" stroke={C.blue} strokeWidth={1.8} />
                <text x={b4.x + 71} y={b4.y + 55} textAnchor="middle" fontFamily={MONO} fontSize={16} fontWeight={700} fill={C.blue}>entry</text>
              </g>
              {strike > 0 ? <line x1={b4.x - 30} y1={b4.y + 82} x2={mix(b4.x - 30, b4.x + 112, strike)} y2={mix(b4.y + 82, b4.y + 18, strike)} stroke={C.red} strokeWidth={5} strokeLinecap="round" /> : null}
            </g>
          ) : null}
          <Tx x={b4.x + 30} y={J.chBot + 120} a="middle" c={C.red} s={26} o={S.lin(Tk, 12, 150)}>task entries: still not allowed</Tx>
          <Tx x={b4.x + 30} y={J.chBot + 158} a="middle" c={C.dim} s={24} w={600} o={S.lin(Tk, 12, 204)}>all waiting happens at protected objects</Tx>
        </g>
      </Svg>
    </>
  );
};

// ================================================================ 5-2 · the bar comes into focus (levels; pause 1)
const CAP = [
  'protected type P is',
  '   entry A (Item : Integer)',
  '      with Max_Entry_Queue_Length => 2;',
  '   entry B (Item : Integer)',
  '      with Max_Entry_Queue_Length => 4;',
  'private',
  '   ...',
  'end P;',
].map(t => ({t}));
const CS = 24, CX = 100, CY = 336;
const BAR = {x: 1160, y: 700, w: 660, h: 40};

/** The worst-case bar's face: a bright core, a quick drop to mid grey, then a long grey haze (all opaque). */
const BarFace: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: BAR.w, height: BAR.h, borderRadius: 8,
    background: 'linear-gradient(90deg, #ebebeb 0%, #ebebeb 18%, #8a8a8a 24%, #6e6e6e 36%, #3e3e3e 68%, #1e1e1e 92%, #141414 100%)'}} />
);

export const S0303: React.FC = () => {
  const S = useS();
  const still = useStill();
  const J = jettyGeom({x: 1150, y: 520, dir: 1, posts: 6, gap: 110});
  const by = J.berth(0).y;
  const T0 = S.at('tight', 208);
  const cut = S.ease(T0, 30);
  const upto = mix(6, 2, cut);
  // boats: any number might be ahead of you
  const boats = Array.from({length: 6}, (_, k) => {
    const a = S.ease('worst', 44, 80 + 16 * k);
    const away = k >= 2 ? S.ease(T0, 30, (k - 2) * 4) : 0;
    const p = along([{x: 1990, y: by}, J.berth(k)], a);
    return {p: {x: p.x + 260 * away, y: p.y + 40 * away}, a, o: (k === 5 ? 0.5 : 1) * (1 - away)};
  });
  // the third caller (pause beat)
  const Qf = S.at('q');
  const th = S.ease(Qf, 60, 110);
  const thAns = S.ease('ans', 26);
  const waitAt = {x: 1600, y: by}, endAt = {x: J.post(1).x + 120, y: by};
  const p3 = thAns > 0 ? along([waitAt, endAt], thAns) : along([{x: 1990, y: by}, waitAt], th);
  const tagDrop = S.sp('ans', 70, {damping: 10, stiffness: 150});
  // levels: the washed-out range crushed to a sharp edge
  const lv = S.ease(T0, 26);
  const bp = cl(mix(0, 0.44, lv)), wp = cl(mix(1, 0.452, lv));
  const barDraw = S.ease('worst', 40, 248);
  const g = geo(CS, true);
  const lineY = (i: number) => CY + ly(CS, i) + g.lh / 2;
  const hlA = S.lin('aspect', 10, 128);
  const digit = S.lin('tight', 10, 272);
  return (
    <>
      <Svg>
        <Still f={still}>
          <Ship {...CORNER} open={2} tags={0} rigTags={0} bob={0.4} />
          <Harbour x1={1000} y1={340} x2={1840} y2={830} seed={4} />
        </Still>
        <Quay x1={1000} y1={340} x2={1150} y2={830} />
        <Store x={1075} y={500} w={120} h={110} name="P" />
        <Jetty x={J.x} y={J.y} dir={1} posts={6} gap={110} upto={upto} label="A" />
        <Boom x={J.mouth.x} y={J.mouth.y} dir={1} up={0} />
        {boats.map((b, k) => b.a > 0 && b.o > 0.01 ? (
          <Boat key={k} x={b.p.x} y={b.p.y} dir={-1} n={k + 1} o={b.o} tie={b.a >= 1 && k < 2 ? J.post(k) : undefined} />
        ) : null)}
        <Tx x={1820} y={J.chBot + 46} a="end" c={C.dim} s={22} w={600} it o={S.lin('worst', 12, 170) * (1 - cut)}>how many ahead of you?</Tx>
        {S.on(Qf, 110) ? <Boat x={p3.x} y={p3.y} dir={-1} n={3} /> : null}
        {/* the source's spellings, struck out beside the standard's */}
        {[{i: 2, t: 'Max_Queue_Length'}, {i: 4, t: 'pragma … (X)'}].map(({i, t}) => {
          const o = 0.75 * S.lin('aspect', 14, 140 + i * 4);
          return o > 0 ? (
            <g key={i} opacity={o}>
              <Tx x={762} y={lineY(i) + 7} c={C.red} s={20} mono>{t}</Tx>
              <line x1={758} y1={lineY(i)} x2={766 + t.length * 12} y2={lineY(i)} stroke={C.red} strokeWidth={2.5} />
            </g>
          ) : null;
        })}
        {/* the WCET bar's frame and labels */}
        {barDraw > 0 ? <rect x={BAR.x - 4} y={BAR.y - 4} width={BAR.w + 8} height={BAR.h + 8} rx={10} fill="none" stroke={C.line} strokeWidth={2} opacity={barDraw} /> : null}
        <Tx x={BAR.x} y={BAR.y - 16} c={C.slate} s={22} o={S.lin('worst', 12, 256)}>WCET, for example</Tx>
        <Tx x={BAR.x} y={BAR.y + BAR.h + 42} c={C.text} s={26} o={S.lin(T0, 12, 24)}>bounded: two ahead of you at most</Tx>
        {/* Program_Error at the call */}
        {S.on('ans', 70) ? (
          <g transform={`translate(${endAt.x + 50} ${by - 72 - 50 * (1 - tagDrop)})`} opacity={cl(tagDrop * 2)}>
            <path d="M-60,30 L-94,58" stroke={C.red} strokeWidth={2} />
            <rect x={-92} y={-4} width={184} height={34} rx={7} fill={rgba(C.red, 0.18)} stroke={C.red} strokeWidth={2.4} />
            <text x={0} y={20} textAnchor="middle" fontFamily={MONO} fontSize={20} fontWeight={700} fill={C.red}>Program_Error</text>
          </g>
        ) : null}
        <Tx x={endAt.x + 60} y={by + 8} c={C.red} s={24} o={S.lin('ans', 12, 122)}>at the call</Tx>
      </Svg>
      {barDraw > 0 ? (
        <div style={{position: 'absolute', left: BAR.x, top: BAR.y, width: BAR.w * barDraw, height: BAR.h, overflow: 'hidden'}}>
          <Fx x={0} y={0} w={BAR.w} h={BAR.h} effects={[levels({blackPoint: bp, whitePoint: wp})]}>
            <BarFace />
          </Fx>
        </div>
      ) : null}
      <Src x={CX} y={CY} w={640} s={CS} title="capping each entry's queue" lines={CAP} at="aspect" from="left">
        {hlA > 0 ? [2, 4].map(i => (
          <div key={i} style={{position: 'absolute', left: 0, top: ly(CS, i), width: '100%', height: g.lh, background: rgba(C.gold, 0.14 * hlA), borderLeft: `5px solid ${rgba(C.gold, hlA)}`}} />
        )) : null}
        {digit > 0 ? [2, 4].map(i => (
          <div key={'d' + i} style={{position: 'absolute', left: g.padL + 37 * g.cw - 5, top: ly(CS, i) + 3, width: g.cw + 10, height: g.lh - 6, borderRadius: 6, border: `2.5px solid ${rgba(C.gold, digit)}`}} />
        )) : null}
      </Src>
      <Illus x={CX} y={CY + panelH(CS, CAP.length) + 12} t="corrected" at="aspect" d={10} />
      <In at="worst" d={6} x={110} y={420} w={560} from="up" out="aspect">
        <T s={28} w={600} c={C.dim}>Any number of callers</T>
        <T s={38} w={800} c={C.text} lh={1.2} style={{marginTop: 8}}>how long might the last one wait?</T>
      </In>
      <In at="q" x={100} y={790} w={800} from="up" out="ans">
        <T s={30} w={700} c={C.text} lh={1.3}>An entry allows at most two queued callers. Two are waiting, and a third task calls it. What happens?</T>
      </In>
      <In at="ans" d={20} x={100} y={790} w={800} from="up">
        <T s={30} w={700} c={C.text} lh={1.3}>The third call raises <span style={{fontFamily: MONO, color: C.red}}>Program_Error</span> at once.</T>
        <T s={28} w={600} c={C.dim} lh={1.3} style={{marginTop: 8}}>The cap isn't a hint: it's enforced.</T>
      </In>
      <Ring x={1760} y={190} />
    </>
  );
};

// ================================================================ 6-1 · the carved lashing (emboss)
const TILES: {t: string; mono?: boolean; d: number}[] = [
  {t: 'own scalar data', d: 116}, {t: 'discriminants', d: 188}, {t: 'literals, named numbers', d: 221},
  {t: '= /= < <= > >=', mono: true, d: 284}, {t: 'and or xor not', mono: true, d: 314}, {t: 'and then, or else', mono: true, d: 359},
  {t: 'in', mono: true, d: 407}, {t: 'if … then … else', mono: true, d: 449}, {t: "'Count", mono: true, d: 500},
];
const PANEL = {x: 950, y: 352, tw: 270, th: 62, gap: 14, pad: 22, head: 52};
const tileXY = (i: number) => ({x: PANEL.x + PANEL.pad + (i % 3) * (PANEL.tw + PANEL.gap), y: PANEL.y + PANEL.head + Math.floor(i / 3) * (PANEL.th + PANEL.gap)});
const ROUTINE = [
  'entry Get_Routine (R : out Request)',
  '  when Stored > 0',
  "       and Get_Urgent'Count = 0 is ...",
].map(t => ({t}));
/** The close-up on the tag: its centre at (TAGC.x, TAGC.y), scale CLOSE_S. */
const CLOSE_S = 1.7, TAGC = {x: 760, y: 520};
const CLOSE = {x: TAGC.x + (330 + 87) * CLOSE_S, y: TAGC.y + 437 * CLOSE_S, scale: CLOSE_S};

const Hand: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-4} y={-40} width={9} height={30} rx={4.5} fill="#e8d2b8" stroke="#a88f74" strokeWidth={1.5} />
    <rect x={-14} y={-14} width={30} height={30} rx={9} fill="#e8d2b8" stroke="#a88f74" strokeWidth={1.5} />
    {[0, 1, 2].map(k => <line key={k} x1={-8 + k * 8} y1={-12} x2={-8 + k * 8} y2={-4} stroke="#a88f74" strokeWidth={1.4} />)}
  </g>
);

/** The tag's word, letters raised from the wood (same layout as the motif's PureTagFace), for the emboss pass. */
const Carved: React.FC<{w: number; h: number; carve: number}> = ({w, h, carve}) => {
  const n = Math.round(PURE.length * cl(carve));
  return (
    <div style={{position: 'absolute', left: -9, top: 0, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: MONO, fontWeight: 700, fontSize: h * 0.53, letterSpacing: 0.5, color: '#5a3f28', whiteSpace: 'pre'}}>
      <span style={{color: '#5a3f28', textShadow: `-1px -1px 0 ${rgba('#f6e4c4', 0.55)}, 1.5px 1.5px 0 ${rgba('#22160c', 0.75)}`}}>{PURE.slice(0, n)}</span>
      <span style={{color: 'transparent'}}>{PURE.slice(n)}</span>
    </div>
  );
};

export const S0401: React.FC = () => {
  const S = useS();
  const L = S.at('list'), Cn = S.at('count'), U = S.at('urgent'), Sm = S.at('simple'), Cv = S.at('carve');
  // the ship: HERO for the untie and {simple}; close-up on its tag for {carve}; then the corner
  const inC = S.ease(Cv, 30), outC = S.ease(L, 40);
  const pos = outC > 0 ? toward(CLOSE, CORNER, outC) : toward(HERO, CLOSE, inC);
  const props = {...pos, open: 2, untie: {i: 2, at: 'untie', d: 6}, pure: {at: Cv, d: 26, dur: 36}, bob: (1 - inC) * 1 + outC * 0.4,
    tags: 1 - outC, rigTags: (1 - S.lin(Cv, 8)) * (1 - outC)};
  const g = useShipGeom(props);
  const tag = g.tag(2);
  const carve = S.lin(Cv, 34, 62);
  const relief = S.ease(Cv, 30, 66);
  const fxOn = S.on(Cv, 62) && outC <= 0;
  // the harbour: present on the left for {simple}, gone for the close-up, back from {list}
  const hO = S.lin(Sm, 14, 6) * (1 - S.lin(Cv, 12)) + S.lin(L, 16, 24);
  const J = jettyGeom({x: 370, y: 560, dir: 1, posts: 3, gap: 110});
  const UJ = jettyGeom({x: 370, y: 820, dir: 1, posts: 1, gap: 110});
  // {simple}: one Boolean, flipped by hand each time the count changes
  const cnt1 = S.lin(Sm, 8, 222) - S.lin(Sm, 8, 326);
  const lampOn = S.lin(Sm, 4, 244) - S.lin(Sm, 4, 344);
  const hand = (d: number) => bell(S.lin(Sm, 24, d));
  const handO = S.lin(Sm, 10, 200) * (1 - S.lin(Sm, 10, 380));
  const handDy = -18 * (hand(232) + hand(332));
  const simpleO = 1 - S.lin(L, 14);
  // {count}: Count goes 0 -> 1, the boom lifts; {urgent}: the urgent boat makes the routine boom drop again
  const stock = S.lin(Cn, 8, 58);
  const uIn = S.ease(U, 34, 14), uGo = S.ease(U, 34, 92);
  const uGate = {x: UJ.gate.x + 46, y: UJ.gate.y};
  const uPos = uGo > 0 ? along([UJ.berth(0), uGate, {x: uGate.x + 30, y: 940}, {x: 860, y: 945}], uGo) : along([UJ.out, UJ.berth(0)], uIn);
  const boomUp = lampOn * simpleO + S.ease(Cn, 14, 66) * (1 - S.ease(U, 12, 40)) + S.ease(U, 14, 132);
  const uBoom = S.ease(U, 12, 84);
  const signT = S.on(U) ? "when Stored > 0 and Get_Urgent'Count = 0" : S.on(Cn, 30) ? 'when Count > 0' : 'when Not_Empty';
  const signO = S.lin(Sm, 12, 20) * hO;
  const signGlow = bell(S.lin(Cn, 24, 30)) + bell(S.lin(U, 24, 0));
  const panelO = S.lin(L, 16, 30);
  const signEnd = 400 + signT.length * (signT.length > 30 ? 18 : 20) * 0.6 + 24;
  return (
    <>
      <Lifted nth="Third" i={2} out="simple" d={20} />
      <Svg>
        {/* the harbour (left) */}
        <g opacity={hO} transform="translate(0 -110)">
          <Harbour x1={110} y1={360} x2={900} y2={970} seed={6} />
          <Quay x1={110} y1={360} x2={370} y2={970} />
          <Store x={240} y={600} w={180} h={140} slots={8} filled={cnt1 * simpleO + stock} door={bell(S.lin(Sm, 12, 214)) + bell(S.lin(Sm, 12, 318)) + bell(S.lin(Cn, 12, 50))} />
          <Jetty x={J.x} y={J.y} dir={1} posts={3} gap={110} label={S.on(U) ? 'Get_Routine' : 'Get'} />
          <Boom x={J.mouth.x} y={J.mouth.y} dir={1} up={boomUp} />
          <Sign x={400} y={420} t={signT} o={signO} glow={signGlow} s={signT.length > 30 ? 18 : 20} />
          {/* lamp, switch and wire: one Boolean, kept by hand */}
          <g opacity={S.lin(Sm, 12, 90) * simpleO}>
            <path d={`M196,720 L196,680 L330,680 L330,600 L${J.mouth.x},${J.mouth.y + 4}`} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="7 5" />
            <circle cx={196} cy={744} r={24} fill={lampOn > 0.5 ? rgba(C.gold, 0.85) : '#2a2e36'} stroke={C.gold} strokeWidth={2.5} />
            {lampOn > 0.5 ? <circle cx={196} cy={744} r={36} fill={rgba(C.gold, 0.18)} /> : null}
            <Tx x={196} y={800} a="middle" c={C.gold} s={20} mono>Not_Empty</Tx>
            <rect x={270} y={728} width={48} height={28} rx={14} fill="#2a2e36" stroke={C.slate} strokeWidth={2} />
            <circle cx={lampOn > 0.5 ? 304 : 284} cy={742} r={10} fill={C.slate} />
            <Hand x={294} y={712 + handDy} o={handO} />
            <Tx x={124} y={860} c={C.text} s={24}>one Boolean, kept by hand</Tx>
          </g>
          {/* {urgent}: a second jetty for urgent requests */}
          {S.on(U, 6) ? (
            <g opacity={S.lin(U, 12, 6)}>
              <Jetty x={UJ.x} y={UJ.y} dir={1} posts={1} gap={110} upto={mix(0.2, 1, S.ease(U, 20, 6))} label="Get_Urgent" />
              <Boom x={UJ.mouth.x} y={UJ.mouth.y} dir={1} up={uBoom} />
            </g>
          ) : null}
          {S.on(U, 14) && uGo < 1 ? <Boat x={uPos.x} y={uPos.y} dir={-1} tie={uIn >= 1 && uGo <= 0 ? UJ.post(0) : undefined} o={1 - cl((uGo - 0.8) / 0.2)} /> : null}
          {[0, 1, 2].map(k => {
            const a = S.ease(U, 40, 20 + 10 * k);
            if (a <= 0) return null;
            const p = along([{x: 870, y: J.berth(0).y}, J.berth(k)], a);
            return <Boat key={k} x={p.x} y={p.y} dir={-1} tie={a >= 1 ? J.post(k) : undefined} o={cl(a * 3)} />;
          })}
        </g>
        {/* the tile panel: what a barrier may contain */}
        {panelO > 0 ? (
          <g opacity={panelO} transform="translate(0 -110)">
            <rect x={PANEL.x} y={PANEL.y} width={PANEL.pad * 2 + 3 * PANEL.tw + 2 * PANEL.gap} height={PANEL.head + 3 * PANEL.th + 2 * PANEL.gap + PANEL.pad} rx={14}
              fill="#3a2c20" stroke={WOOD} strokeWidth={3} />
            <Tx x={PANEL.x + PANEL.pad} y={PANEL.y + 36} c={SAND} s={26}>what a barrier may contain</Tx>
            {TILES.map((t, i) => {
              const p = S.sp(L, t.d - 4, {damping: 13, stiffness: 150});
              if (!S.on(L, t.d - 4)) return null;
              const {x, y} = tileXY(i);
              const pull = (i === 0 || i === 2 || i === 3) ? S.ease(Cn, 22, 4) * (1 - S.ease(Cn, 20, 60)) : 0;
              return (
                <g key={i} transform={`translate(0 ${-(1 - p) * 24})`} opacity={cl(p * 1.6) * (1 - 0.5 * pull)}>
                  <rect x={x} y={y} width={PANEL.tw} height={PANEL.th} rx={8} fill={shade(WOOD, -0.25)} stroke={COPPER} strokeWidth={2.4} />
                  <rect x={x + 3} y={y + 3} width={PANEL.tw - 6} height={PANEL.th / 2 - 3} rx={6} fill={rgba('#f3e2c4', 0.08)} />
                  <text x={x + PANEL.tw / 2} y={y + PANEL.th / 2 + 8} textAnchor="middle" fontFamily={t.mono ? MONO : FONT} fontSize={t.mono ? 22 : 23} fontWeight={700} fill="#f3e2c4">{t.t}</text>
                </g>
              );
            })}
            {/* three tiles fly to the boom and become its barrier */}
            {S.on(Cn, 4) && !S.on(Cn, 30) ? [{i: 0, t: 'Count'}, {i: 3, t: '>'}, {i: 2, t: '0'}].map(({i, t}, k) => {
              const u = S.ease(Cn, 26, 4);
              const from = tileXY(i);
              const to = {x: 400 + 12 + (5 + [0, 6, 8][k]) * 12, y: 420};
              const x = mix(from.x + PANEL.tw / 2, to.x, u), y = mix(from.y + PANEL.th / 2, to.y + 16, u);
              return <Tx key={k} x={x} y={y + 7} a="start" c={COPPER} s={mix(22, 20, u)} mono>{t}</Tx>;
            }) : null}
          </g>
        ) : null}
        {/* the ship; its close-up fades out above the progress bar instead of running off the frame */}
        <defs>
          <linearGradient id="b61fade" x1="0" y1="0" x2="0" y2="1080" gradientUnits="userSpaceOnUse">
            <stop offset={mix(880 / 1080, 0.999, cl(outC * 3))} stopColor="#fff" /><stop offset={mix(985 / 1080, 1, cl(outC * 3))} stopColor="#000" />
          </linearGradient>
          <mask id="b61mask" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><rect x={0} y={0} width={1920} height={1080} fill="url(#b61fade)" /></mask>
        </defs>
        <g mask="url(#b61mask)"><Ship {...props} pureLabel={outC > 0 ? 1 : 0} /></g>
        {/* the panel takes the place of the hand-kept wire */}
        <path d={`M${signEnd},437 C${signEnd + 60},437 ${PANEL.x - 60},${PANEL.y + 40} ${PANEL.x},${PANEL.y + 40}`} fill="none" stroke={COPPER} strokeWidth={2.5} strokeDasharray="8 6"
          opacity={S.lin(L, 14, 40) * hO} transform="translate(0 -110)" />
      </Svg>
      {/* Pure_Barriers carved into the copper tag */}
      {fxOn ? (
        <Fx x={tag.x} y={tag.y} w={tag.w} h={tag.h} effects={[emboss({amount: cl(0.8 * relief), size: 4, lineWidth: 1.4, depth: cl(0.7 * relief), lightAngle: 150})]}>
          <Carved w={tag.w} h={tag.h} carve={carve} />
        </Fx>
      ) : null}
      <In at={Cv} d={88} x={100} y={TAGC.y - 20} w={420} from="fade" out={L}>
        <T s={30} w={700} c={COPPER} style={{textAlign: 'right'}}>the one rule Jorvik adds</T>
      </In>
      <Lift dy={110}>
      <In at={U} x={960} y={720} w={880} from="up">
        <Src x={0} y={0} w={560} s={20} title="serve routine requests only while no urgent one waits" lines={ROUTINE} static_ />
      </In>
      <Illus x={960} y={870} t="for example" at={U} d={10} />
      <In at={U} d={20} x={1160} y={872} w={680} from="fade">
        <T s={20} w={500} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>Stored</span>: the store's own count of requests</T>
      </In>
      </Lift>
    </>
  );
};

// ================================================================ 6-2 · the stained harbour log (speckle; pause 2)
const PAPER = '#e7dfcb', INK = '#4a4234', RULE = '#b8ad95';
const LogPage: React.FC<{w: number; h: number; title?: string}> = ({w, h, title}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, background: PAPER, borderRadius: 4}}>
    {title ? <div style={{position: 'absolute', left: 14, top: 8, fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 2, color: INK}}>{title}</div> : null}
    {Array.from({length: Math.floor((h - 44) / 22)}, (_, k) => (
      <div key={k} style={{position: 'absolute', left: 12, right: 12, top: 40 + k * 22, height: 1.5, background: RULE}} />
    ))}
    <div style={{position: 'absolute', left: 46, top: 36, bottom: 6, width: 1.5, background: rgba(C.red, 0.35)}} />
  </div>
);
/** one scatter of specks per barrier evaluation, seeded by the evaluation number */
const scatter = (n: number) => speckle({density: cl(0.07 + 0.08 * rnd(`ev-d-${n}`)), size: Math.min(50, 7 + 9 * rnd(`ev-s-${n}`)), randomness: 1});
const Stained: React.FC<{x: number; y: number; w: number; h: number; n: number; stain: number; title?: string; o?: number}> = ({x, y, w, h, n, stain, title, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxShadow: '0 12px 30px rgba(0,0,0,0.45)', borderRadius: 4}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 4, background: hexMix(PAPER, C.red, stain)}} />
    <Fx x={0} y={0} w={w} h={h} effects={Array.from({length: n}, (_, k) => scatter(k + 1))}>
      <LogPage w={w} h={h} title={title} />
    </Fx>
  </div>
);
const EVENTS = [92, 118, 132, 170, 196, 228, 246, 290];
const CARDS = [
  {k: '(a)', t: 'when Count > 0 and then not Closed', ok: true},
  {k: '(b)', t: 'when Is_Empty (Box) = False', ok: false},
  {k: '(c)', t: 'when Count in 1 .. 8', ok: true},
];
const CARD_Y = [664, 764, 884];

export const S0402: React.FC = () => {
  const S = useS();
  const still = useStill();
  const Of = S.at('often'), Cl = S.at('clean'), Q = S.at('q'), A = S.at('ans');
  const J = jettyGeom({x: 700, y: 540, dir: 1, posts: 2, gap: 120});
  // evaluations so far, each after a protected action (a flash at the store's door)
  const n = EVENTS.filter(d => S.on(Of, d + 6)).length;
  const door = EVENTS.reduce((a, d) => a + bell(S.lin(Of, 10, d - 4)), 0);
  const check = EVENTS.reduce((a, d) => a + bell(S.lin(Of, 12, d + 4)), 0);
  const stain = 1 - S.ease(Cl, 20);
  const pagesO = S.lin(Of, 12, 440) * (1 - S.lin(Cl, 12));
  const tagsO = 1 - S.lin(Q, 10);
  const signT = S.on('why', 40) ? 'when Next_Ready' : 'when Count > 0';
  const signX = 740, signY = 432;
  const call = (k: number) => S.lin(A, 10, k === 0 ? 0 : k === 2 ? 10 : 243);
  return (
    <>
      <Svg>
        <Still f={still}>
          <Ship {...CORNER} open={3} pure={1} pureLabel={1} tags={0} rigTags={0} bob={0.4} />
          <Harbour x1={700} y1={360} x2={1600} y2={970} seed={8} />
        </Still>
        <Quay x1={110} y1={360} x2={700} y2={970} />
        <Store x={300} y={600} w={200} h={150} name="Mailbox" slots={8} filled={3} door={door} />
        <Jetty x={J.x} y={J.y} dir={1} posts={2} gap={120} label="Get" />
        <Boom x={J.mouth.x} y={J.mouth.y} dir={1} up={0} />
        <Sign x={signX} y={signY} t={signT} glow={check} o={1 - 0.55 * S.lin(Q, 12)} />
        {/* the callout: Next_Ready also writes to the log */}
        <g opacity={S.lin('why', 12, 52) * (1 - S.lin(Cl, 12))}>
          <path d={`M${signX - 4},${signY + 16} C${signX - 110},${signY + 16} 610,560 590,672`} fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray="7 6" />
          <Tx x={signX + 440} y={signY + 24} c={C.red} s={22}>a function that also writes to the log</Tx>
        </g>
        {/* three tags hang from the boom */}
        {['no side effects', 'no exceptions', 'no recursion'].map((t, k) => {
          const d = [0, 15, 57][k];
          if (!S.on(Cl, d + 4) || tagsO <= 0) return null;
          const p = S.sp(Cl, d + 4, {damping: 9, stiffness: 120});
          const x = 790, y = 664 + k * 56;
          return (
            <g key={k} opacity={cl(p * 2) * tagsO}>
              <path d={`M${J.mouth.x},${J.mouth.y + 80} Q${J.mouth.x},${y + 20} ${x},${y + 20 - 30 * (1 - p)}`} fill="none" stroke={C.green} strokeWidth={1.8} opacity={0.7} />
              <g transform={`translate(0 ${-30 * (1 - p)})`}>
                <rect x={x} y={y} width={210} height={40} rx={8} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={2.2} />
                <text x={x + 105} y={y + 27} textAnchor="middle" fontFamily={FONT} fontSize={22} fontWeight={700} fill={C.green}>{t}</text>
              </g>
            </g>
          );
        })}
        <Tx x={1240} y={940} a="middle" c={C.text} s={26} o={S.lin(Of, 12, 470) * (1 - S.lin(Cl, 12))}>the same program, three different logs</Tx>
        <Tx x={420} y={668} c={C.dim} s={20} w={700}>HARBOUR LOG</Tx>
        {/* the pause: three barriers under the boom */}
        {CARDS.map((c, k) => {
          const p = S.ease(Q, 18, 8 + 8 * k);
          if (p <= 0) return null;
          const y = CARD_Y[k], w = c.t.length * 15 + 110;
          const v = call(k);
          return (
            <g key={k} opacity={cl(p * 1.5)} transform={`translate(${(1 - p) * 40} 0)`}>
              <rect x={760} y={y} width={w} height={58} rx={10} fill={C.panel} stroke={v > 0 ? (c.ok ? C.green : C.red) : C.line} strokeWidth={2.4} />
              <text x={782} y={y + 38} fontFamily={FONT} fontSize={24} fontWeight={800} fill={C.dim}>{c.k}</text>
              <text x={830} y={y + 38} fontFamily={MONO} fontSize={25} fontWeight={700} fill={C.text}>{c.t}</text>
              {c.ok ? <Tick x={760 + w + 16} y={y + 5} s={48} p={v} /> : <Cross x={760 + w + 16} y={y + 5} s={48} p={v} />}
              {!c.ok && v > 0 ? <line x1={830 + 5 * 15} y1={y + 46} x2={830 + 5 * 15 + mix(0, 14 * 15, S.ease(A, 16, 250))} y2={y + 46} stroke={C.red} strokeWidth={3} /> : null}
            </g>
          );
        })}
        <Tx x={830} y={CARD_Y[1] + 92} c={C.green} s={24} mono o={0.85 * S.lin(A, 14, 393)}>when Count &gt; 0</Tx>
      </Svg>
      {/* the log on the quay: specks after each evaluation */}
      <Stained x={420} y={680} w={250} h={230} n={stain > 0.01 ? n : 0} stain={stain} />
      <Illus x={signX + 220} y={signY + 1} t="for example" at="why" d={46} />
      {/* three runs, three logs */}
      {pagesO > 0 ? [5, 11, 2].map((m, k) => (
        <div key={k}>
          <Stained x={910 + k * 228} y={640} w={205} h={220} n={m} stain={1} o={pagesO * S.lin(Of, 12, 440 + 14 * k)} />
          <div style={{position: 'absolute', left: 910 + k * 228, top: 868, width: 205, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, opacity: pagesO * S.lin(Of, 12, 440 + 14 * k)}}>after {m} checks</div>
        </div>
      )) : null}
      <In at={Q} x={900} y={580} w={720} from="up" out={A}>
        <T s={28} w={700} c={C.text}>Which of these barriers are allowed under Jorvik?</T>
      </In>
      <Ring x={1760} y={190} />
    </>
  );
};
