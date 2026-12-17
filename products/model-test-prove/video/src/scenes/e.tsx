// Chapter 6: The manifest (S0601, S0602, S0603).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {P, monoStack} from '../palette';
import {Illus, Lab, Json, JRow, Rail, Tabs, lerp} from '../motifs';
import {ZERO, DEF_ID_ILLUS, LOOP_PATHS, ENTRIES} from '../values';

// ================================================================ S0601 What Aeneas did
export const S0601: React.FC = () => {
  const S = useS();
  const rows: JRow[] = [
    {t: '{', at: 'emit'},
    {t: '"aeneas_version": "…",', at: 'keys', ind: 1},
    {t: '"charon_version": "…",', at: 'keys', d: 6, ind: 1},
    {t: '"crate": "tutorial",', at: 'keys', d: 12, ind: 1},
    {t: '"functions": [...],', at: 'lists', ind: 1},
    {t: '"types": [...],', at: 'lists', d: 6, ind: 1},
    {t: '"globals": [...],', at: 'lists', d: 12, ind: 1},
    {t: '"trait_decls": [...],', at: 'lists', d: 18, ind: 1},
    {t: '"trait_impls": [...]', at: 'lists', d: 24, ind: 1},
    {t: '}', at: 'emit'},
  ];
  // the join: an entry card and an .llbc card slide until their def_id rows share one guide line
  const slide = S.ease('llbc', 26, 6);
  const GY = 760;
  const jx = 940, lx0 = 1700, lx1 = 1240;
  return (
    <>
      <Tabs lit={3} />
      <H at={0}>What Aeneas did</H>
      <In at="emit" x={100} y={232}><span style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.text}}><span style={{color: C.dim}}>$ </span>aeneas -backend lean -emit-json …</span></In>
      <In at="emit" d={8} x={100} y={300}><Json x={0} y={0} w={680} rows={rows} s={25} /></In>
      <In at="what" x={840} y={300} w={760}><T s={28} w={600}>every Lean declaration, and where it came from in the Rust</T></In>
      <In at="keys" d={20} x={110} y={720}><Illus t="illustration: values" rel /></In>
      {S.on('defid') ? (
        <>
          <In at="defid" x={jx} y={GY - 54}>
            <div style={{width: 280, borderRadius: 12, background: P.panel, border: `2px solid ${rgba(C.blue, 0.6)}`, padding: '10px 16px', fontFamily: monoStack(MONO), fontSize: 22}}>
              <div style={{color: C.blue, fontSize: 18, fontWeight: 700}}>translation.json</div>
              <div style={{height: 34, lineHeight: '34px'}}><span style={{color: C.blue, fontWeight: 700}}>"def_id"</span><span style={{color: C.dim}}>: </span><span style={{color: C.amber, fontWeight: 700}}>{DEF_ID_ILLUS}</span></div>
            </div>
          </In>
          {S.on('llbc') ? (
            <div style={{position: 'absolute', left: lerp(lx0, lx1, slide), top: GY - 54 + (1 - slide) * 60, opacity: S.lin('llbc', 10)}}>
              <div style={{width: 280, borderRadius: 12, background: P.panel, border: `2px solid ${rgba(C.violet, 0.6)}`, padding: '10px 16px', fontFamily: monoStack(MONO), fontSize: 22}}>
                <div style={{color: C.violet, fontSize: 18, fontWeight: 700}}>tutorial.llbc</div>
                <div style={{height: 34, lineHeight: '34px'}}><span style={{color: C.violet, fontWeight: 700}}>FunDeclId</span> <span style={{color: C.amber, fontWeight: 700}}>{DEF_ID_ILLUS}</span></div>
              </div>
            </div>
          ) : null}
          {S.on('join') ? <div style={{position: 'absolute', left: jx - 30, top: GY - 2, width: (lx1 + 310 - jx + 60) * S.ease('join', 16), height: 4, borderRadius: 2, background: C.gold, boxShadow: `0 0 16px ${rgba(C.gold, 0.8)}`}} /> : null}
          <In at="join" d={10} x={jx} y={GY + 60}><T s={26} c={C.gold} w={700}>join on def_id</T></In>
          <In at="defid" d={10} x={jx} y={GY + 110}><Illus t="illustration: the id" rel /></In>
        </>
      ) : null}
      <Rail before={8} add={[{k: 'manifest', at: 'emit', d: 10, py: 440, px: 1040}]} />
    </>
  );
};

// ================================================================ S0602 A function entry
const flagRow = (reducible: number) => (
  <span style={{fontFamily: monoStack(MONO), fontSize: 20}}>
    {['is_opaque', 'can_fail', 'can_diverge', 'is_rec', 'reducible'].map((f, i) => (
      <span key={f} style={{display: 'inline-block', marginRight: 10, marginTop: 4, padding: '1px 8px', borderRadius: 7, border: `2px solid ${i === 4 && reducible > 0 ? rgba(C.green, 0.4 + 0.6 * reducible) : rgba(C.dim, 0.5)}`, color: i === 4 && reducible > 0 ? C.green : C.dim, fontWeight: 700}}>
        {i === 4 && reducible > 0 ? '☑ ' : '☐ '}{f}
      </span>
    ))}
  </span>
);
export const S0602: React.FC = () => {
  const S = useS();
  const [a, b] = ZERO.lines, [la, lb] = ZERO.loopLines;
  const zr: JRow[] = [
    {t: '{', at: 'entry'},
    {t: `"def_id": ${DEF_ID_ILLUS},`, at: 'entry', ind: 1, hl: 'share', c: C.amber},
    {t: `"lean_name": "${ZERO.fn}",`, at: 'entry', d: 4, ind: 1},
    {t: '"lean_file": "Tutorial.lean",', at: 'entry', d: 8, ind: 1},
    {t: '"rust_name": "tutorial::zero",', at: 'entry', d: 12, ind: 1},
    {t: '"is_local": true,', at: 'local', ind: 1},
    {t: `"source": {"file": "src/lib.rs",`, at: 'local', d: 6, ind: 1},
    {t: `"begin_line": ${a}, "end_line": ${b}},`, at: 'local', d: 6, ind: 5},
    {t: '}', at: 'entry'},
  ];
  const lr: JRow[] = [
    {t: '{', at: 'loop'},
    {t: `"def_id": ${DEF_ID_ILLUS},`, at: 'loop', ind: 1, hl: 'share', c: C.amber},
    {t: `"lean_name": "${ZERO.loop}",`, at: 'loop', d: 4, ind: 1},
    {t: `"source": {"file": "src/lib.rs",`, at: 'zloop', ind: 1},
    {t: `"begin_line": ${la}, "end_line": ${lb}},`, at: 'zloop', ind: 5},
    {t: `"loop": {"id": 0, "pos": [${ZERO.pos.join(', ')}], "is_body": …},`, at: 'pair', ind: 1, hl: 'pair', c: C.violet},
    {t: `"parent_lean_name": "${ZERO.fn}"`, at: 'pair', ind: 1, hl: 'pair', c: C.violet},
    {t: '}', at: 'loop'},
  ];
  // a ruler of src/lib.rs lines with the two nested brackets
  const RL = 156, RH2 = 172, RX0 = 140, RW = 1380, RY = 880;
  const rx = (n: number) => RX0 + ((n - RL) / (RH2 - RL)) * RW;
  const br = (lo: number, hi: number, y: number, c: string, p: number) => (
    <div style={{position: 'absolute', left: rx(lo), top: y, width: (rx(hi) - rx(lo)) * p, height: 22, borderTop: `4px solid ${c}`, borderLeft: `4px solid ${c}`, borderRight: p > 0.98 ? `4px solid ${c}` : undefined}} />
  );
  return (
    <>
      <Tabs lit={3} />
      <H at={0}>A function entry</H>
      <In at="entry" x={100} y={232} from="fade"><Json x={0} y={0} w={760} rows={zr} s={20} title="functions[ … ]" /></In>
      {S.on('flags') ? <In at="flags" x={100} y={560} w={760}>{flagRow(S.lin('zero', 10, 30))}</In> : null}
      {S.on('loop') ? <In at="loop" x={0} y={0} from="fade"><Json x={880} y={232} w={720} rows={lr} s={20} title="functions[ … ] (a loop)" edge={C.violet} /></In> : null}
      {/* loop and parent_lean_name: a short bar joins them, they always come as a pair */}
      {S.on('pair', 6) ? <div style={{position: 'absolute', left: 880 + 6, top: 232 + 32 + 8 + 28.4 * 5 + 4, width: 6, height: 28.4 * 2 - 8, borderRadius: 3, background: C.violet, opacity: S.lin('pair', 8, 6)}} /> : null}
      {/* the two def_id rows are lit; a short amber link joins them across the gap */}
      {S.on('share') ? <div style={{position: 'absolute', left: 852, top: 232 + 32 + 8 + 28.4 + 12, width: 36 * S.ease('share', 12), height: 5, borderRadius: 3, background: C.amber, boxShadow: `0 0 12px ${rgba(C.amber, 0.8)}`}} /> : null}
      <In at="share" d={14} x={880} y={500}><T s={24} w={700} c={C.amber}>same def_id: one Rust function</T></In>
      {/* src/lib.rs: the function's lines, and the loop's inside them */}
      {S.on('zero') ? (
        <>
          <Lab x={RX0} y={RY - 70} c={C.dim} s={22}>src/lib.rs</Lab>
          <div style={{position: 'absolute', left: RX0, top: RY + 40, width: RW, height: 3, background: rgba(C.line, 1)}} />
          {Array.from({length: RH2 - RL + 1}, (_, i) => RL + i).map(n => (
            <div key={n} style={{position: 'absolute', left: rx(n) - 20, top: RY + 50, width: 40, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 18, color: n >= a && n <= b ? C.text : C.dim}}>{n}</div>
          ))}
          {br(a, b, RY - 30, C.blue, S.ease('zero', 18))}
          <Lab x={rx(a)} y={RY - 60} c={C.blue} s={20} mono>tutorial.zero</Lab>
          {S.on('zloop') ? br(la, lb, RY, C.violet, S.ease('zloop', 18)) : null}
          {S.on('zloop', 10) ? <Lab x={rx(lb) + 12} y={RY - 4} c={C.violet} s={20} mono>zero_loop · pos [0]</Lab> : null}
        </>
      ) : null}
      <In at="entry" d={20} x={1300} y={500}><Illus t="illustration: ids, file" rel /></In>
      <Rail before={9} add={[{k: 'loop', at: 'loop', d: 8, py: 640, px: 1060}]} />
    </>
  );
};

// ================================================================ S0603 Pause: how many entries?
export const S0603: React.FC = () => {
  const S = useS();
  const g = S.gaps[0];
  const ringEnd = g ? Math.round((g.at + 0.2 + g.d) * S.fps) + 10 : 0;
  const after = S.f > ringEnd;
  if (ENTRIES !== 4) throw new Error('S0603 entries');
  // a function box holding two loop boxes; the first holds a nested one. The camera steps into each in turn.
  const FX = 140, FY = 470, FW = 820, FH = 380;
  const boxes = [
    {pos: LOOP_PATHS[0], k: 'p0', x: FX + 40, y: FY + 70, w: 400, h: 270, c: C.violet},
    {pos: LOOP_PATHS[1], k: 'p01', x: FX + 200, y: FY + 140, w: 200, h: 150, c: C.teal},
    {pos: LOOP_PATHS[2], k: 'p1', x: FX + 480, y: FY + 70, w: 290, h: 270, c: C.violet},
  ];
  const cur = boxes.findIndex((bx, i) => S.on(bx.k) && !(i + 1 < boxes.length && S.on(boxes[i + 1].k)));
  const zoom = cur >= 0 && !S.on('path', 20) ? 1 + 0.08 * S.ease(boxes[cur].k, 14) : 1;
  const focus = cur >= 0 ? boxes[cur] : null;
  const ox = focus ? focus.x + focus.w / 2 : FX + FW / 2, oy = focus ? focus.y + focus.h / 2 : FY + FH / 2;
  const rows = [{pos: null as number[] | null, k: 'fn'}, ...LOOP_PATHS.map((p, i) => ({pos: p, k: ['p0', 'p01', 'p1'][i]}))];
  return (
    <>
      <Tabs lit={3} />
      <In at="q" x={100} y={170} w={1380}>
        <div style={{borderRadius: 22, border: `3px solid ${rgba(C.amber, 0.8)}`, background: rgba(C.amber, 0.08), padding: '26px 34px'}}>
          <T s={30} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>How many entries?</T>
          <T s={38} w={700} style={{marginTop: 12}}>A Rust function has two top-level loops, and the first contains a nested loop. How many entries, and which positions?</T>
        </div>
      </In>
      <Ring x={1460} y={640} />
      {after ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${zoom})`, transformOrigin: `${ox}px ${oy}px`}}>
            <In at="four" x={FX} y={FY} from="fade">
              <div style={{width: FW, height: FH, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.06)}}>
                <div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.blue, padding: '10px 18px'}}>fn f</div>
              </div>
            </In>
            {boxes.map(bx => S.on('four', 8) ? (
              <div key={bx.k} style={{position: 'absolute', left: bx.x, top: bx.y, width: bx.w, height: bx.h, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${bx.c}`, background: rgba(bx.c, 0.07), opacity: S.lin('four', 10, 8)}}>
                <div style={{position: 'absolute', left: 12, top: 6, fontFamily: monoStack(MONO), fontSize: 20, fontWeight: 700, color: bx.c}}>loop</div>
                {S.on(bx.k) ? <div style={{position: 'absolute', right: 10, bottom: 6, fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 800, color: C.gold, opacity: S.lin(bx.k, 10)}}>[{bx.pos.join(', ')}]</div> : null}
              </div>
            ) : null)}
          </div>
          {/* four entry rows, one def_id */}
          {rows.map((r, i) => (
            <In key={i} at={i === 0 ? 'fn' : r.k} x={1020} y={490 + i * 70}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700}}>
                <span style={{color: C.amber, border: `2px solid ${rgba(C.amber, 0.7)}`, borderRadius: 8, padding: '2px 10px'}}>def_id {DEF_ID_ILLUS}</span>
                <span style={{color: C.text}}>{i === 0 ? 'the function' : `loop, pos [${r.pos!.join(', ')}]`}</span>
              </div>
            </In>
          ))}
          <In at="path" x={1020} y={790} w={560}><T s={24} c={C.dim} w={600}>a position is a path: which top-level loop, then which loop inside it</T></In>
          <In at="builtin" x={140} y={900} w={1450}><div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.text}}><span style={{color: C.blue}}>impl_trait_is_builtin</span><span style={{color: C.dim}}>  ⇔  </span>no matching <span style={{color: C.blue}}>trait_decls</span> entry</div></In>
          <In at="trait" x={140} y={860}><T s={22} c={C.dim} w={600}>trait implementations also name the trait they implement</T></In>
        </>
      ) : null}
      <Rail before={10} />
    </>
  );
};
