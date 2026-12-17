// Chapter 1: use makes a shortcut (S0101 to S0104).
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {R, monoStack} from '../palette';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, msgGeom} from '../rustkit';
import {Illus, Lab, lerp} from '../fx';
import {R711, R713, R715, R716, B714, E0433, W_UNUSED, E0252} from '../ch7';

const Code1: React.FC<{t: string; s?: number; o?: number; style?: React.CSSProperties}> = ({t, s = 28, o = 1, style}) => (
  <div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: o, ...style}}>{paintRust(t)}</div>
);
const check = (c = C.green) => <span style={{color: c, fontWeight: 800}}>✓</span>;

// ================================================================ S0101 A shortcut, like a symbolic link
export const S0101: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 28, title = 'src/lib.rs';
  const g = rustGeom(X, Y, s, title);
  // use line is line 6; the call is line 9 (0-based)
  const useY = g.lineY(6), callY = g.lineY(9);
  const hUse = (g.colX(27) + g.colX(34)) / 2, hCall = (g.colX(4) + g.colX(11)) / 2;
  const segs = [{a: 11, b: 25, t: 'front_of_house: visible from the root'}, {a: 27, b: 34, t: 'hosting: pub'}];
  return (
    <>
      <H at={0}>A shortcut, like a symbolic link</H>
      <RustCard code={R711} x={X} y={Y} s={s} title={title} at="use" hl={[{line: 6, at: 'use', out: 'call'}, {line: 9, at: 'call', color: C.blue}]} />
      {S.on('call') ? (
        <Svg><Arrow x1={g.colX(31) + 10} y1={callY} x2={g.colX(35) + 10} y2={useY} at="call" d={8} color={C.blue} w={4} bend={-70} /></Svg>
      ) : null}
      {/* the file-system picture: a symbolic link whose short name points at a long path */}
      <TerminalCard x={900} y={300} w={920} s={26} at="link" cmd="ls -l src" title="Terminal" lines={[
        {t: 'drwxr-xr-x  front_of_house/', at: 'link', d: 22},
        {t: 'lrwxr-xr-x  hosting -> front_of_house/hosting', at: 'link', d: 34},
      ]} />
      {S.on('link', 40) ? (() => {
        // arrow from the link's short name to its long target, on the terminal's third row
        const ty = 300 + 46 + 22 + 2.5 * 26 * 1.5;
        const x0 = 900 + 32 + 12 * 26 * 0.6, x1 = x0 + 7 * 26 * 0.6, x2 = 900 + 32 + 23 * 26 * 0.6;
        return <Svg><Arrow x1={(x0 + x1) / 2} y1={ty + 22} x2={x2 + 120} y2={ty + 26} at="link" d={40} color={C.gold} w={4} bend={36} /></Svg>;
      })() : null}
      <In at="link" d={44} x={900} y={560} from="fade"><Illus rel t="illustration: a file-system symbolic link" /></In>
      {/* privacy is still checked along the target path, segment by segment */}
      {segs.map((sg, k) => S.on('priv', k * 14) ? (
        <React.Fragment key={k}>
          <div style={{position: 'absolute', left: g.colX(sg.a) - 4, top: useY + s * 0.62, width: (g.colX(sg.b) - g.colX(sg.a)) * S.ease('priv', 12, k * 14) + 8, height: 5, borderRadius: 3, background: C.green}} />
          <Lab x={900} y={650 + k * 48} c={C.green} s={28} o={S.lin('priv', 10, k * 14)}>{check()} <span style={{fontFamily: monoStack(MONO)}}>{sg.t.split(':')[0]}</span><span style={{color: C.dim, fontWeight: 600}}>:{sg.t.split(':')[1]}</span></Lab>
        </React.Fragment>
      ) : null)}
      <In at="priv" d={34} x={900} y={760} from="fade"><T s={30} w={600} c={C.dim}>a path brought in with <span style={{fontFamily: monoStack(MONO), color: R.kw}}>use</span> is privacy-checked like any other</T></In>
    </>
  );
};

// ================================================================ S0102 Only in its own scope (pause)
export const S0102: React.FC = () => {
  const S = useS();
  // the crate root as a region, with mod customer as a smaller region inside it
  const RX = 100, RY = 250, RW = 860, RH = 470;
  const CX = 150, CY = 450, CW = 760, CH = 230;
  const s = 26;
  const moved = S.ease('fix', 26) * (1 - S.ease('super', 22));  // the use line moves into customer, then back
  const useY0 = RY + 110, useY1 = CY + 60;
  const useY = lerp(useY0, useY1, moved);
  const useX = lerp(RX + 40, CX + 40, moved);
  const callSuper = S.on('super', 18);
  const reachRoot = 1 - moved, reachCust = moved;
  const msgOut = 'fix';
  return (
    <>
      <H at={0}>Only in its own scope</H>
      {/* root region */}
      <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: RH, borderRadius: 26, border: `3px solid ${rgba(C.slate, 0.7)}`, background: rgba(C.slate, 0.05)}}>
        <Lab x={24} y={14} s={24} c={C.slate}>crate root · src/lib.rs</Lab>
        <Code1 t="mod front_of_house { … }" s={s} o={0.55} style={{position: 'absolute', left: 40, top: 56}} />
      </div>
      {/* the use line's reach: the root, minus customer (or, after the fix, customer only) */}
      <div style={{position: 'absolute', left: RX + 6, top: RY + 6, width: RW - 12, height: RH - 12, borderRadius: 22, background: rgba(C.gold, 0.07 * reachRoot * S.lin('scope', 14)), clipPath: S.on('move') ? `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 ${CY - RY - 6}px, ${CX - RX - 6}px ${CY - RY - 6}px, ${CX - RX - 6}px ${CY - RY - 6 + CH}px, ${CX - RX - 6 + CW}px ${CY - RY - 6 + CH}px, ${CX - RX - 6 + CW}px ${CY - RY - 6}px, 0 ${CY - RY - 6}px)` : undefined}} />
      {/* customer region */}
      <In at="move" x={CX} y={CY} from="pop">
        <div style={{position: 'relative', width: CW, height: CH, borderRadius: 20, border: `3px solid ${rgba(C.teal, 0.85)}`, background: rgba(C.gold, 0.08 * reachCust) }}>
          <Lab x={20} y={10} s={22} c={C.teal}><span style={{fontFamily: monoStack(MONO)}}>mod customer</span></Lab>
          <Code1 t="pub fn eat_at_restaurant() {" s={s} style={{position: 'absolute', left: 28, top: 110 - 6}} />
          <Code1 t={callSuper ? '    super::hosting::add_to_waitlist();' : '    hosting::add_to_waitlist();'} s={s} style={{position: 'absolute', left: 28, top: 148 - 6}} />
          <Code1 t="}" s={s} style={{position: 'absolute', left: 28, top: 186 - 6}} />
        </div>
      </In>
      {/* the use line itself */}
      {S.on('scope') ? <Code1 t="use crate::front_of_house::hosting;" s={s} style={{position: 'absolute', left: useX, top: useY, opacity: S.lin('scope', 10), padding: '2px 10px', borderRadius: 8, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.5)}`}} /> : null}
      {/* question (the ring counts down; nothing else moves) */}
      <In at="q" x={1010} y={270} w={820} from="fade">
        <T s={40} w={700} lh={1.25}>Does <span style={{fontFamily: monoStack(MONO), color: R.fn}}>hosting::add_to_waitlist()</span> still compile?</T>
      </In>
      <Ring x={1420} y={520} />
      {/* after the ring: a probe from the call looks around customer and finds nothing */}
      {S.on('no') && !S.on(msgOut) ? (
        <Svg><circle cx={CX + 28 + 4 * s * 0.6 + 50} cy={CY + 148 + 12} r={18 + 60 * S.ease('no', 20)} fill="none" stroke={rgba(C.red, 0.8 * (1 - S.ease('no', 20)))} strokeWidth={4} /></Svg>
      ) : null}
      <CompilerMessage text={E0433.split('\n').slice(0, 5).join('\n')} x={100} y={750} s={21} at="no" d={10} out={msgOut} />
      <CompilerMessage text={W_UNUSED.split('\n').slice(0, 5).join('\n')} x={1010} y={420} s={21} at="warn" out={msgOut} />
      {/* fixes */}
      {S.on('fix') ? <Lab x={100} y={760} s={30} c={C.green} o={S.lin('fix', 10, 20) * (1 - S.lin('super', 8))}>{check()} use line moved into <span style={{fontFamily: monoStack(MONO)}}>customer</span>: compiles</Lab> : null}
      {S.on('super', 18) ? <Lab x={100} y={760} s={30} c={C.green} o={S.lin('super', 10, 18)}>{check()} <span style={{fontFamily: monoStack(MONO)}}>super::hosting</span> from <span style={{fontFamily: monoStack(MONO)}}>customer</span>: compiles</Lab> : null}
    </>
  );
};

// ================================================================ S0103 The idiomatic shortcut
export const S0103: React.FC = () => {
  const S = useS();
  const s = 24;
  const L713 = R713.split('\n'), L711 = R711.split('\n');
  const Panel: React.FC<{x: number; at: string; use: string; call: string; tag: React.ReactNode; tagC: string}> = ({x, at, use, call, tag, tagC}) => (
    <In at={at} x={x} y={260} from="up">
      <div style={{position: 'relative', width: 840, height: 250, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.4)}`, borderTop: `5px solid ${C.violet}`}}>
        <Lab x={30} y={14} s={22} c={C.dim} mono>src/lib.rs</Lab>
        <Code1 t={use} s={s} style={{position: 'absolute', left: 30, top: 70}} />
        <Code1 t={call} s={s} style={{position: 'absolute', left: 30, top: 160}} />
        <div style={{position: 'absolute', left: 30 + 4 * s * 0.6, top: 116, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: tagC, opacity: S.lin(at, 10, 16)}}>{tag}</div>
      </div>
    </In>
  );
  return (
    <>
      <H at={0}>The idiomatic shortcut</H>
      <Panel x={100} at="fn" use={L713[6]} call={L713[9]} tagC={C.dim} tag={<span style={{fontSize: 34}}>? <span style={{fontSize: 20, fontWeight: 600}}>defined here?</span></span>} />
      <Panel x={980} at="parent" use={L711[6]} call={L711[9]} tagC={C.teal} tag={<span style={{border: `2px solid ${C.teal}`, borderRadius: 8, padding: '0 8px'}}>from hosting</span>} />
      <In at="fn" d={12} x={100} y={520}><Lab x={0} y={0} s={24} c={C.dim} style={{position: 'relative'}}>compiles, not idiomatic</Lab></In>
      <In at="parent" d={12} x={980} y={520}><Lab x={0} y={0} s={24} c={C.green} style={{position: 'relative'}}>{check()} idiomatic for functions: bring in the parent</Lab></In>
      <RustCard code={B714} x={100} y={600} s={26} title="src/main.rs" at="types" hl={[{line: 0, at: 'types', d: 10, from: 4, to: 29, color: C.teal}]} />
      <In at="types" d={14} x={980} y={640}><Lab x={0} y={0} s={28} c={C.teal} style={{position: 'relative'}}>structs, enums, other items: the full path</Lab></In>
      <In at="conv" x={980} y={720} from="pop">
        <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold, border: `3px dashed ${rgba(C.gold, 0.7)}`, borderRadius: 14, padding: '8px 20px'}}>an idiom, not a rule</div>
      </In>
    </>
  );
};

// ================================================================ S0104 Two Results (pause)
export const S0104: React.FC = () => {
  const S = useS();
  // the scope's one slot for the name Result; the second card jams against the first and shakes
  const SLX = 1180, SLY = 270, CW = 300, CH = 100;
  const toSlot = S.ease('err', 18);
  const after = S.on('parents');
  const cards = [{stamp: 'std::fmt', c: C.teal}, {stamp: 'std::io', c: C.blue}];
  const asTyped = S.on('as') ? Math.min(8, Math.floor(8 * S.lin('as', 18, 8))) : 0;
  const label = (i: number) => !after ? 'Result' : i === 0 ? 'fmt::Result' : !S.on('as') ? 'io::Result' : ('IoResult'.slice(0, Math.max(1, asTyped)));
  const pos = (i: number) => {
    if (after) return {x: i === 0 ? 1000 : 1400, y: 270};
    const x0 = 700, y0 = 260 + i * 130;
    const x1 = i === 0 ? SLX + 10 : SLX + CW + 24, y1 = SLY + 10;
    return {x: lerp(x0, x1, toSlot), y: lerp(y0, y1, toSlot)};
  };
  const m = msgGeom(100, 480, 22);
  return (
    <>
      <H at={0}>Two Results</H>
      <RustCard code={'use std::fmt::Result;\nuse std::io::Result;'} x={100} y={260} s={32} title="src/lib.rs" at={0} out="parents" />
      {/* the slot */}
      <div style={{position: 'absolute', left: SLX, top: SLY, width: CW + 20, height: CH + 20, borderRadius: 16, border: `3px dashed ${rgba(C.slate, 0.7)}`, opacity: S.lin('rule', 10) * (1 - S.lin('parents', 10))}} />
      <Lab x={SLX} y={SLY + CH + 34} s={24} c={C.slate} o={S.lin('rule', 10) * (1 - S.lin('parents', 10))}>one scope, one name: <span style={{fontFamily: monoStack(MONO)}}>Result</span></Lab>
      {cards.map((c, i) => {
        const p = pos(i);
        const jammed = i === 1 && S.on('err', 14) && !after;
        const shake = jammed ? Math.sin(S.f * 1.9) * 7 * (1 - S.lin('err', 24, 14)) : 0;
        const ok = after && (i === 0 || !S.on('as') || S.on('as', 28));
        return S.on('rule') ? (
          <div key={i} style={{position: 'absolute', left: p.x + shake, top: p.y, width: CW, height: CH, borderRadius: 14, background: rgba(c.c, 0.12), border: `3px solid ${jammed ? C.red : c.c}`, opacity: S.lin('rule', 10, 6 + i * 6)}}>
            <div style={{position: 'absolute', left: 16, top: 8, fontFamily: monoStack(MONO), fontSize: 20, color: C.dim}}>{c.stamp}</div>
            <div style={{position: 'absolute', left: 16, top: 38, fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 700, color: R.type}}>{label(i)}</div>
            {ok ? <div style={{position: 'absolute', right: 14, top: 8, fontSize: 32}}>{check()}</div> : null}
          </div>
        ) : null;
      })}
      {S.on('q') && !S.on('err') ? (
        <In at="q" x={100} y={480} w={1000} from="fade">
          <T s={44} w={700} lh={1.25}>Both <span style={{fontFamily: monoStack(MONO), color: R.kw}}>use</span> lines in one file: what happens?</T>
        </In>
      ) : null}
      <Ring x={1500} y={640} />
      <CompilerMessage text={E0252} x={100} y={480} s={22} at="err" d={14} out="parents" />
      {/* the compiler's own suggestion, boxed */}
      {S.on('hint') && !S.on('parents') ? (
        <div style={{position: 'absolute', left: m.colX(0) - 14, top: m.lineTop(9) - 4, width: m.colX(72) - m.colX(0) + 28, height: m.lh * 4 + 8, borderRadius: 10, border: `3px solid ${C.green}`, opacity: S.lin('hint', 10)}} />
      ) : null}
      {/* the two answers, compiling */}
      <RustCard code={R715.split('\n').slice(0, 2).join('\n') + '\n\nfn function1() -> fmt::Result { … }\nfn function2() -> io::Result<()> { … }'} x={100} y={470} s={26} title="keep the parent modules · compiles" at="parents" d={6} border={C.green} />
      <RustCard code={R716.split('\n').slice(0, 2).join('\n') + '\n\nfn function2() -> IoResult<()> { … }'} x={1000} y={470} s={26} title="rename with as · compiles" at="as" d={20} border={C.green} />
    </>
  );
};
