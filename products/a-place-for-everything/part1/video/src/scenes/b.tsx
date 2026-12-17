// Part 1, chapters 4–5: paths, and opening up with pub.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, In, H, rgba, useS, Svg, Arrow, Ring, CL} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, CompilerMessage, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Pop, lerp, clamp01, monoStack} from '../ch7';
import {ModuleTree, TNode, treeLayout, Box} from '../moduletree';
import {R7_3, R7_5, R7_7, ERR_7_3_FIRST, ERR_7_5_FIRST, OUT_7_7} from '../code';

// the tree for the path scenes: Listing 7-3's modules plus eat_at_restaurant at the crate root
export const PATH_TREE: TNode[] = [
  {id: 'crate', kind: 'crate'},
  {id: 'front_of_house', kind: 'mod', parent: 'crate'},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house'},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting'},
  {id: 'eat_at_restaurant', kind: 'fn', parent: 'crate', pub: true},
];
const PT_OPTS = {x: 140, y: 470, colW: 400, rowH: 150, s: 30};
const ABS = ['crate', 'front_of_house', 'hosting', 'add_to_waitlist'];
const REL = ['front_of_house', 'hosting', 'add_to_waitlist'];

/** A line of code drawn inline with Rust colours. */
const CodeLine: React.FC<{t: string; s?: number}> = ({t, s = 28}) => (
  <span style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>{paintRust(t)}</span>
);
/** The relative route's first hop: from eat_at_restaurant up to its sibling front_of_house, same level. */
const SiblingHop: React.FC<{L: Record<string, Box>; from: string; to: string; at: string | number; d?: number; c: string}> = ({L, from, to, at, d = 0, c}) => {
  const S = useS();
  const p = S.ease(at, 14, d);
  if (p <= 0) return null;
  const a = L[from], b = L[to];
  const x = a.x - 34;
  const len = Math.abs(a.cy - b.cy) + 34;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={`M${a.x},${a.cy} H${x} V${b.cy} H${b.x}`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len * 1.6} ${len * 1.6}`} strokeDashoffset={len * 1.6 * (1 - p)} />
    </svg>
  );
};

// ---------------------------------------------------------------- 4 Paths
export const S0401: React.FC = () => {
  const S = useS();
  const L = treeLayout(PATH_TREE, PT_OPTS);
  // the camera rushes along the absolute route (zoomBlur), then eases back out
  const f0 = S.at('abscall'), f1 = f0 + 34, f2 = f1 + 22;
  const go = interpolate(S.f, [f0, f1], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const back = interpolate(S.f, [f1 + 6, f2], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const tgt = L.add_to_waitlist;
  const zoom = 1 + 0.55 * go * (1 - back);
  const ox = (tgt.cx - 960) * go * (1 - back) * 0.6, oy = (tgt.cy - 560) * go * (1 - back) * 0.6;
  const blurAmt = 46 * Math.sin(Math.PI * clamp01((S.f - f0) / (f1 - f0))) * (S.f < f1 ? 1 : 0);
  const segs = ['crate', '::front_of_house', '::hosting', '::add_to_waitlist'];
  const tree = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1000, transform: `translate(${-ox}px, ${-oy}px) scale(${zoom})`, transformOrigin: `${tgt.cx}px ${tgt.cy}px`}}>
      <ModuleTree nodes={PATH_TREE} opts={PT_OPTS}
        routes={[{ids: ABS, at: 'abscall', color: C.gold, step: 9}, {ids: REL, at: 'relcall', d: 14, color: C.blue, step: 11, w: 5}]} />
      <SiblingHop L={L} from="eat_at_restaurant" to="front_of_house" at="relcall" c={C.blue} />
      {segs.map((sg, i) => {
        const b = L[ABS[i]];
        if (!S.on('abscall', i * 9)) return null;
        return <div key={i} style={{position: 'absolute', left: b.x, top: b.y - 46, opacity: S.ease('abscall', 8, i * 9), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>{sg}</div>;
      })}
    </div>
  );
  return (
    <>
      <H color={C.blue}>Absolute and relative paths</H>
      <Pop at="abs" x={1180} y={290}><Lab x={0} y={0} s={28} c={C.gold} wt={800}>absolute: starts at <span style={{fontFamily: MONO}}>crate</span></Lab></Pop>
      <Pop at="rel" x={1180} y={336}><Lab x={0} y={0} s={28} c={C.blue} wt={800}>relative: starts where you stand</Lab></Pop>
      {blurAmt > 0.5 ? (
        <Fx x={0} y={0} w={1920} h={1000} effects={[zoomBlur({amount: blurAmt, center: [tgt.cx / 1920, tgt.cy / 1000], samples: 24})]}>{tree}</Fx>
      ) : tree}
      <In at="eat" x={1060} y={720} w={800} from="up">
        <div style={{background: R.code, borderRadius: 16, padding: '16px 24px', border: `2px solid ${rgba(C.violet, 0.4)}`}}>
          <div style={{opacity: S.on('abscall') ? 1 : 0.35}}><CodeLine t="crate::front_of_house::hosting::add_to_waitlist();" s={24} /></div>
          <div style={{opacity: S.on('relcall') ? 1 : 0.35, marginTop: 8}}><CodeLine t="front_of_house::hosting::add_to_waitlist();" s={24} /></div>
        </div>
      </In>
      <Pop at="shell" x={1060} y={880}>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.dim, lineHeight: '36px'}}>
          <div><span style={{color: C.gold}}>/</span>front_of_house/hosting/add_to_waitlist</div>
          <div>front_of_house/hosting/add_to_waitlist</div>
        </div>
      </Pop>
    </>
  );
};

/** The pause: if eat_at_restaurant moves into `dining`, which call breaks? */
const DINING: TNode[] = [
  {id: 'crate', kind: 'crate'},
  {id: 'front_of_house', kind: 'mod', parent: 'crate'},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house'},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting'},
  {id: 'dining', kind: 'mod', parent: 'crate', pub: true},
  {id: 'eat_at_restaurant', kind: 'fn', parent: 'dining', pub: true},
];
const CX_TREE: TNode[] = [
  {id: 'crate', kind: 'crate'},
  {id: 'customer_experience', kind: 'mod', parent: 'crate', pub: true},
  {id: 'front_of_house', kind: 'mod', parent: 'customer_experience'},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house'},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting'},
  {id: 'eat_at_restaurant', kind: 'fn', parent: 'customer_experience', pub: true},
];
export const S0402: React.FC = () => {
  const S = useS();
  const g = S.gaps[0];
  const ringEnd = g ? Math.round((g.at + 0.2 + g.d) * 30) : S.at('rel');
  const a = S.ease('rel', 14), b = S.ease('both', 14), c = S.ease('abs', 14, 30);
  // three states: original (question) → eat moved into dining → both moved into customer_experience → original
  const st = S.f < S.at('rel') ? 0 : S.f < S.at('both') ? 1 : S.f < S.at('abs', 40) ? 2 : 3;
  void ringEnd;
  const opts = {x: 120, y: 450, colW: 300, rowH: 110, s: 26};
  return (
    <>
      <H color={C.blue}>Which to choose</H>
      <Pop at="prefer" x={120} y={280}><Lab x={0} y={0} s={30} c={C.text} wt={600}>Prefer <span style={{color: C.gold}}>absolute</span> paths: definitions and calls tend to move independently.</Lab></Pop>
      {st === 0 ? <ModuleTree nodes={PATH_TREE} opts={opts} /> : null}
      {st === 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: a}}>
          <ModuleTree nodes={DINING} opts={opts} routes={[{ids: ABS, at: 'rel', d: 8, color: C.green, step: 8}]} />
          <Lab x={1000} y={810} s={26} c={C.red} wt={700}>no front_of_house inside dining</Lab>
        </div>
      ) : null}
      {st === 2 ? (
        <div style={{position: 'absolute', inset: 0, opacity: b}}>
          <ModuleTree nodes={CX_TREE} opts={opts} routes={[{ids: ['customer_experience', ...REL], at: 'both', d: 8, color: C.blue, step: 8, w: 6}]} />
        </div>
      ) : null}
      {st === 3 ? <div style={{position: 'absolute', inset: 0, opacity: c}}><ModuleTree nodes={PATH_TREE} opts={opts} /></div> : null}
      {/* the two calls, each with its status in the current state */}
      <In at="q" x={120} y={680} w={840} from="up">
        <div style={{background: R.code, borderRadius: 16, padding: '18px 24px', border: `2px solid ${rgba(C.violet, 0.4)}`}}>
          {[['crate::front_of_house::hosting::add_to_waitlist();', 'abs'], ['front_of_house::hosting::add_to_waitlist();', 'rel']].map(([t, k], i) => {
            const broken = (st === 1 && k === 'rel') || (st === 2 && k === 'abs');
            const ok = (st === 1 && k === 'abs') || (st === 2 && k === 'rel');
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: i ? 10 : 0}}>
                <CodeLine t={t} s={22} />
                {broken ? <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red}}>✗</span> : ok ? <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.green}}>✓</span> : null}
              </div>
            );
          })}
        </div>
      </In>
      <In at="q" x={120} y={350} w={1400} from="fade"><Lab x={0} y={0} s={32} c={C.gold} wt={800}>eat_at_restaurant moves into dining. Which call breaks?</Lab></In>
      <Ring x={1660} y={560} />
      <Pop at="rel" d={6} x={1000} y={700}><Lab x={0} y={0} s={28} c={C.text} wt={600}>The <span style={{color: C.blue}}>relative</span> one: its starting point moved.</Lab></Pop>
      <Pop at="abs" x={1000} y={750}><Lab x={0} y={0} s={28} c={C.text} wt={600}>Move both together: the <span style={{color: C.gold}}>absolute</span> one breaks.</Lab></Pop>
      {st === 3 ? <Lab x={120} y={880} s={36} c={C.gold} wt={800} o={c}>absolute by default</Lab> : null}
    </>
  );
};

export const S0403: React.FC = () => {
  const S = useS();
  const opts = {x: 100, y: 330, colW: 300, rowH: 120, s: 26};
  const L = treeLayout(PATH_TREE, opts);
  const h = L.hosting;
  const blinds = S.ease('private', 34);
  return (
    <>
      <H color={C.red}>The paths are right, and it still won't compile</H>
      <ModuleTree nodes={PATH_TREE} opts={opts} routes={[{ids: ['crate', 'front_of_house', 'hosting'], at: 0, color: C.gold, step: 1}, {ids: ['front_of_house', 'hosting'], at: 0, color: C.blue, step: 1, w: 5}]} />
      {/* slatted blinds roll down over hosting (venetianBlinds): privacy shutting a module from view */}
      {blinds > 0 ? (
        <Fx x={h.x - 18} y={h.y - 30} w={h.w + 36} h={h.h + 60} effects={[venetianBlinds({progress: blinds, direction: 'horizontal', slats: 7})]}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: `repeating-linear-gradient(180deg, #8a8f9a 0px, #8a8f9a 9px, #5e636d 9px, #5e636d 12px)`, border: `3px solid ${C.slate}`}} />
        </Fx>
      ) : null}
      <Pop at="private" d={30} x={h.x} y={h.y + h.h + 36}><Lab x={0} y={0} s={24} c={C.red} wt={800}>private</Lab></Pop>
      <TerminalCard x={1290} y={560} w={610} s={15} at="build" cmd="cargo build" cmdAt="build" lines={[{t: '   Compiling restaurant v0.1.0 (file:///projects/restaurant)', at: 'build', d: 18}]} />
      <CompilerMessage x={100} y={540} s={17} at="err" text={ERR_7_3_FIRST} />
      <Pop at="err" d={40} x={100} y={940}><Lab x={0} y={0} s={22} c={C.dim} wt={600}>…and the same error again for the relative path (line 12)</Lab></Pop>
    </>
  );
};

// ---------------------------------------------------------------- 5 Opening up with pub
const VIS_TREE: TNode[] = [
  {id: 'crate', kind: 'crate'},
  {id: 'front_of_house', kind: 'mod', parent: 'crate'},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house'},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting'},
];
export const S0501: React.FC = () => {
  const S = useS();
  const opts = {x: 160, y: 520, colW: 380, rowH: 120, s: 30};
  const L = treeLayout(VIS_TREE, opts);
  const up = [['hosting', 'front_of_house'], ['front_of_house', 'crate']];
  const down = S.ease('parent', 18);
  const crate = L.crate, host = L.hosting;
  const stopX = lerp(crate.x + crate.w, host.x - 30, down);
  return (
    <>
      <H color={C.violet}>Children see up; parents can't see down</H>
      <Pop at="all" x={120} y={280}><Lab x={0} y={0} s={28} c={C.text} wt={600}>Every item is <span style={{color: C.red}}>private to its parent modules</span> by default.</Lab></Pop>
      <ModuleTree nodes={VIS_TREE} opts={opts} />
      <Svg>
        {up.map(([a, b], i) => {
          const A = L[a], B = L[b];
          return <Arrow key={i} x1={A.cx} y1={A.y - 6} x2={B.cx} y2={B.y - 6} at="child" d={i * 12} color={C.green} bend={70} w={6} />;
        })}
        {down > 0 ? (
          <g>
            <path d={`M${crate.cx},${crate.y + crate.h + 6} C${crate.cx},${crate.y + crate.h + 140} ${stopX - 120},${host.cy + 110} ${stopX},${host.cy + 60}`} fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" />
            {down >= 1 ? <line x1={stopX - 14} y1={host.cy + 46} x2={stopX + 14} y2={host.cy + 74} stroke={C.red} strokeWidth={7} strokeLinecap="round" /> : null}
          </g>
        ) : null}
      </Svg>
      {[0, 1].map(i => S.on('child', i * 12 + 14) ? (
        <div key={i} style={{position: 'absolute', left: (L[up[i][0]].cx + L[up[i][1]].cx) / 2 - 16, top: L[up[i][0]].y - 120, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.green, opacity: S.ease('child', 8, i * 12 + 14)}}>✓</div>
      ) : null)}
      <Pop at="parent" d={18} x={host.x - 140} y={host.cy + 84}><Lab x={0} y={0} s={24} c={C.red} wt={800}>private</Lab></Pop>
      {/* the back office: a manager's eye inside sees out; a customer outside sees a blank wall */}
      <In at="office" x={1240} y={660} w={560} h={260} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px solid ${C.slate}`, background: rgba(C.panel2, 0.9)}} />
        <div style={{position: 'absolute', left: 30, top: 20, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.slate, letterSpacing: 2, textTransform: 'uppercase'}}>back office</div>
        <svg width={560} height={300} style={{position: 'absolute', left: 0, top: 0}}>
          <g opacity={S.ease('managers', 12)}>
            <ellipse cx={140} cy={160} rx={46} ry={26} fill="none" stroke={C.green} strokeWidth={5} /><circle cx={140} cy={160} r={12} fill={C.green} />
            <line x1={192} y1={160} x2={330} y2={160} stroke={C.green} strokeWidth={4} strokeDasharray="10 8" />
          </g>
        </svg>
      </In>
      <Pop at="customers" x={1240} y={930}><Lab x={0} y={0} s={24} c={C.dim} wt={700}>customer outside: a blank wall</Lab></Pop>
      <Pop at="managers" x={1240} y={615}><Lab x={0} y={0} s={24} c={C.green} wt={700}>managers inside: see the whole restaurant</Lab></Pop>
      <Pop at="office" d={8} x={1680} y={930}><Illus rel /></Pop>
      <Pop at="wrap" x={120} y={950}><Lab x={0} y={0} s={30} c={C.gold} wt={800}>private to parents, visible to children</Lab></Pop>
    </>
  );
};

export const S0502: React.FC = () => {
  const S = useS();
  const opts = {x: 110, y: 600, colW: 245, rowH: 120, s: 26};
  const L = treeLayout(PATH_TREE, opts);
  const lift = S.ease('pub', 24, 8);
  const h = L.hosting;
  const nodes: TNode[] = PATH_TREE.map(n => n.id === 'hosting' ? {...n, pub: 'pub'} : n);
  return (
    <>
      <H color={C.violet}>Open the module</H>
      <RustCard x={1180} y={240} s={20} at="pub" title="src/lib.rs" code={R7_5} hl={[{line: 1, at: 'pub', from: 4, to: 7, color: C.violet}]} />
      <ModuleTree nodes={nodes} opts={opts} tags={[{id: 'add_to_waitlist', t: 'private', at: 'no', d: 30, c: C.red, side: 'b'}]} />
      {/* the blinds over hosting lift (a callback to the scene before; plain slats, no effect) */}
      {lift < 1 ? (
        <div style={{position: 'absolute', left: h.x - 18, top: h.y - 30, width: h.w + 36, height: (h.h + 60) * (1 - lift), overflow: 'hidden', borderRadius: 12,
          background: `repeating-linear-gradient(180deg, #8a8f9a 0px, #8a8f9a 9px, #5e636d 9px, #5e636d 12px)`, border: `3px solid ${C.slate}`}} />
      ) : null}
      <In at="q" x={110} y={290} w={1000} from="fade"><Lab x={0} y={0} s={34} c={C.gold} wt={800}>hosting is pub now. Will it compile?</Lab></In>
      <Ring x={600} y={450} />
      <CompilerMessage x={1180} y={735} s={14} at="no" text={ERR_7_5_FIRST} />
      <Pop at="doors" x={110} y={930}><Lab x={0} y={0} s={30} c={C.text} wt={700}>Opening the container doesn't open its contents.</Lab></Pop>
    </>
  );
};

export const S0503: React.FC = () => {
  const S = useS();
  const opts = {x: 110, y: 470, colW: 245, rowH: 150, s: 26};
  const nodes: TNode[] = PATH_TREE.map(n => n.id === 'hosting' ? {...n, pub: true} : n.id === 'add_to_waitlist' ? {...n, pub: 'pubfn'} : n);
  const segs = [{t: 'crate', why: 'root', k: 'root'}, {t: '::front_of_house', why: 'sibling', k: 'sibling'}, {t: '::hosting', why: 'pub', k: 'hosting'}, {t: '::add_to_waitlist', why: 'pub', k: 'fn'}];
  return (
    <>
      <H color={C.green}>Open the function too</H>
      <RustCard x={1180} y={250} s={20} at="pubfn" title="src/lib.rs" code={R7_7} hl={[{line: 2, at: 'pubfn', from: 8, to: 11, color: C.violet}]} />
      <TerminalCard x={1180} y={750} w={700} s={16} at="pubfn" d={20} cmd="cargo build" lines={OUT_7_7.split('\n')} />
      <ModuleTree nodes={nodes} opts={opts} />
      {/* the absolute path checked one segment at a time, with its reason */}
      <div style={{position: 'absolute', left: 110, top: 830, display: 'flex', gap: 0}}>
        {segs.map((sg, i) => {
          const on = S.on(sg.k);
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', opacity: S.on('walk') ? 1 : 0}}>
              <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: on ? C.green : C.dim, borderBottom: `4px solid ${on ? C.green : 'transparent'}`, padding: '0 2px'}}>{sg.t}</span>
              <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.green, opacity: on ? S.ease(sg.k, 8) : 0, marginTop: 6, paddingLeft: 4}}>{sg.why}</span>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 110 + 'crate'.length * 26 * 0.6 + 4, top: 920, display: 'flex', opacity: S.ease('same', 10)}}>
        {segs.slice(1).map((sg, i) => (
          <span key={i} style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.green, borderBottom: `4px solid ${C.green}`, padding: '0 2px'}}>{i === 0 ? sg.t.slice(2) : sg.t}</span>
        ))}
        <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.blue, marginLeft: 16, alignSelf: 'center'}}>relative: starts at front_of_house</span>
      </div>
    </>
  );
};

export const S0504: React.FC = () => {
  const S = useS();
  const plat = S.ease('api', 20);
  const cx = 1180, cy = 560, r = 300;
  const rim = ['hello', 'add_to_waitlist', 'Breakfast', 'Appetizer', 'eat_at_restaurant'];
  const mid = ['helper', 'seasonal_fruit'];
  return (
    <>
      <H color={C.teal}>A public API, and a binary that uses it</H>
      {/* the library as a round platter: pub items on the rim, private ones in the middle */}
      <div style={{position: 'absolute', left: cx - r, top: cy - r * 0.62, width: 2 * r, height: 2 * r * 0.62, opacity: plat, transform: `scale(${0.9 + 0.1 * plat})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: rgba(C.panel2, 0.95), border: `6px solid ${rgba(C.teal, 0.7)}`, boxShadow: '0 22px 50px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: '18%', top: '18%', width: '64%', height: '64%', borderRadius: '50%', border: `2px dashed ${rgba(C.slate, 0.4)}`}} />
      </div>
      {rim.map((t, i) => {
        const a = -Math.PI / 2 + (i / rim.length) * Math.PI * 2;
        const x = cx + Math.cos(a) * r * 0.92, y = cy + Math.sin(a) * r * 0.57;
        return <div key={t} style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: plat, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.bg, background: C.teal, borderRadius: 8, padding: '3px 10px', whiteSpace: 'nowrap'}}>{t}</div>;
      })}
      {mid.map((t, i) => (
        <div key={t} style={{position: 'absolute', left: cx - 80 + i * 40, top: cy - 30 + i * 46, opacity: plat * 0.5, fontFamily: MONO, fontSize: 20, fontWeight: 600, color: C.dim, border: `1.5px dashed ${C.dim}`, borderRadius: 8, padding: '2px 8px'}}>{t}</div>
      ))}
      <Pop at="api" d={14} x={cx + r - 40} y={cy + r * 0.62 + 10}><Illus rel /></Pop>
      <Pop at="contract" x={120} y={290}><Lab x={0} y={0} s={28} c={C.text} wt={600}>Public items: a <span style={{color: C.teal}}>contract</span> with the library's users.</Lab></Pop>
      {/* the binary's arrows: every one lands on the rim; one aimed at the middle stops at the edge */}
      <RustCard x={140} y={560} s={24} at="pattern" title="src/main.rs" code={'fn main() {\n    println!("{}", my_project::hello());\n}'} hl={[{line: 1, at: 'name', from: 19, to: 36, color: C.teal}]} />
      <Svg>
        <Arrow x1={760} y1={640} x2={cx - 40} y2={cy - r * 0.57 + 24} at="outside" color={C.teal} bend={-40} />
        <Arrow x1={760} y1={680} x2={cx - r * 0.85} y2={cy + 40} at="outside" d={6} color={C.teal} bend={20} />
        {S.on('outside', 12) ? (() => { const p = S.ease('outside', 14, 12); const fade = 1 - S.lin('outside', 10, 30); const ex = lerp(760, cx - r * 0.78, p); const ey = lerp(720, cy + 20, p); return <line x1={760} y1={720} x2={ex} y2={ey} stroke={C.red} strokeWidth={5} strokeLinecap="round" strokeDasharray="12 10" opacity={fade} />; })() : null}
      </Svg>
      <TerminalCard x={140} y={780} w={860} s={20} at="author" cmd="cargo run --bin my-project" lines={[
        {t: '   Compiling my-project v0.1.0 (file:///projects/my-project)', at: 'author', d: 26},
        {t: '    Finished `dev` profile [unoptimized + debuginfo] target(s)', at: 'author', d: 30},
        {t: '     Running `target/debug/my-project`', at: 'author', d: 34},
        {t: 'hello from the library', at: 'author', d: 40, c: C.text}]} />
      <Pop at="name" d={10} x={140} y={515}><Illus t="for example" rel /></Pop>
      <Pop at="name" d={14} x={330} y={520}><Lab x={0} y={0} s={20} c={C.dim} wt={600}>my-project in the package; my_project in code</Lab></Pop>
    </>
  );
};
