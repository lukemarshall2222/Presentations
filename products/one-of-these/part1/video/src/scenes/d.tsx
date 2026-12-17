// Part 1: "Option: something or nothing" and the close.
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {magnify} from '@remotion/effects/magnify';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Fx, Lab, Badge, Val, Illus, Tick, FoundLabel, Question, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';

const OPT = `enum Option<T> {\n    None,\n    Some(T),\n}`;

/** A lost-property shelf space: empty, or holding an item; with a found-item label under it. */
const Shelf: React.FC<{full: boolean; label: React.ReactNode; s?: number}> = ({full, label, s = 1}) => (
  <div style={{position: 'relative', width: 360 * s, height: 300 * s}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 200 * s, borderRadius: 14, border: `3px solid ${rgba(C.slate, 0.55)}`, borderBottom: `8px solid #8a7550`, background: rgba(C.slate, 0.05)}} />
    {full ? <div style={{position: 'absolute', left: 110 * s, top: 70 * s, width: 140 * s, height: 122 * s, borderRadius: 18 * s, background: 'linear-gradient(180deg, #c9a46a, #9c7a45)', boxShadow: '0 8px 20px rgba(0,0,0,0.4)'}} /> : null}
    <div style={{position: 'absolute', left: 30 * s, top: 218 * s}}>
      <FoundLabel w={300 * s} h={72 * s}><div style={{fontFamily: monoStack(MONO), fontSize: 30 * s, fontWeight: 700, color: '#244a46', whiteSpace: 'pre'}}>{label}</div></FoundLabel>
    </div>
  </div>
);

// ------------------------------------------------------------------ S0302 Option<T>
export const S0302: React.FC = () => {
  const S = useS();
  const X = 110, Y = 300, s = 44;
  const pre = 1 - S.ease('prelude', 18);
  const P = ({t}: {t: string}) => <><span style={{opacity: pre, display: 'inline-block', width: `${pre * 8}ch`, overflow: 'hidden', verticalAlign: 'bottom', transition: 'none'}}>Option::</span>{t}</>;
  return (<>
    <H at="def" color={C.teal}>Option: something or nothing</H>
    <RustCard x={X} y={Y} s={s} at="def" code={OPT} hl={[{line: 1, at: 'none', out: 'some', color: C.gold}, {line: 2, at: 'some', out: 'prelude', color: C.gold}, {line: 0, at: 't', from: 11, to: 14, color: C.gold}]} />
    {S.on('def') ? <div style={{position: 'absolute', left: 1010, top: 300, opacity: S.ease('none', 14)}}><Badge t="Option<T>" s={38} /></div> : null}
    {S.on('none') ? <div style={{position: 'absolute', left: 980, top: 400, opacity: S.ease('none', 14)}}><Shelf full={false} label={<P t="None" />} /></div> : null}
    {S.on('some') ? <div style={{position: 'absolute', left: 1400, top: 400, opacity: S.ease('some', 14)}}><Shelf full label={<P t="Some(…)" />} /></div> : null}
    {S.on('t') ? <Lab x={X} y={Y + 4 * s * 1.5 + 90} s={32} c={C.text} o={S.ease('t', 14)} w={760}><span style={{color: C.gold, fontFamily: monoStack(MONO)}}>T</span>: whatever type goes inside <span style={{fontFamily: monoStack(MONO), color: C.teal}}>Some</span></Lab> : null}
    <Illus x={980} y={740} t="illustration" o={S.on('none') ? 0.8 : 0} />
  </>);
};

// ------------------------------------------------------------------ S0303 Different T, different type (pause)
export const S0303: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const X = 110, Y = 290, s = 36;
  const g = rustGeom(X, Y, s);
  const ann = S.ease('why', 20);
  const third = after > 0 ? `let absent_number: Option<i32> = None;` : `let absent_number = None;`;
  const BX = 1250;
  return (<>
    <H at="five" color={C.teal}>Different T, different type</H>
    <div style={{opacity: dim}}>
      <RustCard x={X} y={Y} s={s} at="five" w={1000} lineAt={['five', 'char', 'absent', 'absent']} code={`let some_number = Some(5);\nlet some_char = Some('e');\n\n${third}`}
        hl={after > 0 ? [{line: 3, at: 'why', from: 17, to: 30, color: C.gold}] : []} />
      {S.on('five') ? <div style={{position: 'absolute', left: BX, top: g.lineTop(0), opacity: S.ease('five', 12)}}><Badge t="Option<i32>" s={34} /></div> : null}
      {S.on('char') ? <Fx x={BX - 10} y={g.lineTop(1) - 10} w={420} h={80} effects={[hue({degrees: 150 * S.ease('char', 26, 10)})]}>
        <div style={{position: 'absolute', left: 10, top: 10}}><Badge t="Option<char>" s={34} /></div>
      </Fx> : null}
      {S.on('char') ? <Lab x={BX + 300} y={g.lineTop(1) + 8} s={26} c={C.dim} o={S.ease('char', 12, 30)}>a different type</Lab> : null}
      {S.on('absent') ? <div style={{position: 'absolute', left: BX, top: g.lineTop(3), opacity: S.ease('absent', 12)}}><Badge t={ann > 0.5 ? 'Option<i32>' : 'Option<?>'} s={34} color={ann > 0.5 ? C.teal : C.slate} /></div> : null}
    </div>
    <Question at="q">The type of <span style={{fontFamily: monoStack(MONO), color: C.teal}}>Some('e')</span>? And why does the <span style={{fontFamily: monoStack(MONO), color: C.teal}}>None</span> need an annotation?</Question>
    <Ring x={1700} y={850} />
    {S.on('why') ? <TerminalCard x={X} y={800} at="why" d={24} lines={["Some(5) Some('e') None"]} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 Option<i8> is not an i8 (pause)
const E0277 = `error[E0277]: cannot add \`Option<i8>\` to \`i8\`
 --> src/main.rs:5:17
  |
5 |     let sum = x + y;
  |                 ^ no implementation for \`i8 + Option<i8>\`
  |
  = help: the trait \`Add<Option<i8>>\` is not implemented for \`i8\`
help: the following other types implement trait \`Add<Rhs>\`
…`;
export const S0304: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const X = 110, Y = 270, s = 34;
  const MX = 110, MY = 565, ms = 26;
  const mg = msgGeom(MX, MY, ms);
  const lens = S.ease('caret', 18) * (1 - S.lin('more', 14, 20));
  // magnify centre: the caret and its label on line 4, columns 17..60, in the Fx box
  const FXX = MX - 20, FXY = MY - 20, FW = 1720, FH = 420;
  const cxN = (mg.colX(21) - FXX) / FW, cyN = (mg.lineY(4) - FXY) / FH;
  return (<>
    <H at="code" color={C.red}>Option&lt;i8&gt; is not an i8</H>
    <div style={{opacity: dim}}>
      <RustCard x={X} y={Y} s={s} at="code" code={`let x: i8 = 5;\nlet y: Option<i8> = Some(5);\n\nlet sum = x + y;`} hl={after > 0 ? [{line: 3, at: 'no', from: 12, to: 13, color: C.red}] : []} />
    </div>
    <Question at="q" y={760}>Does <span style={{fontFamily: monoStack(MONO), color: C.text}}>x + y</span> compile?</Question>
    <Ring x={1700} y={850} />
    {S.on('no') ? <Fx x={FXX} y={FXY} w={FW} h={FH} effects={lens > 0.01 ? [magnify({center: [cxN, cyN], magnification: 100 + 40 * lens, size: 95, feather: 10, shape: 'circle'})] : []}>
      <CompilerMessage x={MX - FXX} y={MY - FXY} s={ms} at="no" faded={[7, 8]} text={E0277} />
    </Fx> : null}
    {S.on('more') ? <Lab x={MX + 8} y={MY + 9 * ms * 1.5 + 60} s={24} c={C.dim} o={S.ease('more', 14)}>faded: today's rustc adds this help, and more</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0305 Handle the "nothing" first
export const S0305: React.FC = () => {
  const S = useS();
  const LX = 260, RX = 1080, TOP = 330, PLUS = 820;
  const lane = (x: number, label: React.ReactNode, c: string, o: number) => (
    <div style={{position: 'absolute', left: x, top: TOP, width: 560, height: 560, borderRadius: 24, border: `3px solid ${rgba(c, 0.45)}`, background: rgba(c, 0.04), opacity: o}}>
      <div style={{position: 'absolute', left: 24, top: -26, background: C.bg, padding: '0 12px'}}>{label}</div>
    </div>
  );
  const flowL = (S.f - S.at('sure')) / 30;
  const yL = (k: number) => TOP + 40 + (((flowL * 120) + k * 170) % 380);
  const stopR = S.ease('opt', 22);
  const open = S.ease('two', 22);
  const some = S.ease('two', 28, 14);
  const none = S.ease('none', 18);
  return (<>
    <H at="must" color={C.teal}>Handle the "nothing" first</H>
    {S.on('sure') ? <>
      {lane(LX, <Badge t="i8" s={30} />, C.gold, S.ease('sure', 12))}
      {[0, 1].map(k => <div key={k} style={{position: 'absolute', left: LX + 230, top: yL(k), opacity: S.ease('sure', 12)}}><Val t="5" s={40} /></div>)}
      <div style={{position: 'absolute', left: LX + 210, top: TOP + 470, fontFamily: monoStack(MONO), fontSize: 56, color: C.text, opacity: S.ease('sure', 12)}}>+</div>
      <Lab x={LX} y={TOP + 590} s={28} c={C.dim} o={S.ease('sure', 12)}>always there: use it</Lab>
    </> : null}
    {S.on('opt') ? <>
      {lane(RX, <Badge t="Option<i8>" s={30} />, C.teal, S.ease('opt', 12))}
      <div style={{position: 'absolute', left: RX + 200, top: interpolate(stopR, [0, 1], [TOP + 40, TOP + 160]), opacity: S.ease('opt', 12)}}><Val t="Some(5)" color={C.teal} s={36} /></div>
      <div style={{position: 'absolute', left: RX + 60, top: TOP + 250, width: 440, height: 6, borderRadius: 3, background: C.gold, opacity: stopR}} />
    </> : null}
    {S.on('two') ? <Svg>
      <path d={`M ${RX + 280} ${TOP + 260} C ${RX + 280} ${TOP + 330}, ${RX + 140} ${TOP + 330}, ${RX + 140} ${TOP + 400}`} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray="300" strokeDashoffset={300 * (1 - open)} />
      <path d={`M ${RX + 280} ${TOP + 260} C ${RX + 280} ${TOP + 330}, ${RX + 420} ${TOP + 330}, ${RX + 420} ${TOP + 400}`} fill="none" stroke={C.slate} strokeWidth={6} strokeDasharray="300" strokeDashoffset={300 * (1 - open)} />
    </Svg> : null}
    {S.on('two') ? <>
      <Lab x={RX + 60} y={TOP + 410} s={28} c={C.green} mono o={open}>Some(n)</Lab>
      <div style={{position: 'absolute', left: RX + 70, top: interpolate(some, [0, 1], [TOP + 300, TOP + 455]), opacity: some}}><Val t="5" s={30} /></div>
      <Lab x={RX + 60} y={TOP + 525} s={24} c={C.dim} o={some}>an i8: on to the +</Lab>
    </> : null}
    {S.on('none') ? <>
      <Lab x={RX + 370} y={TOP + 410} s={28} c={C.slate} mono o={none}>None</Lab>
      <div style={{position: 'absolute', left: RX + 340, top: TOP + 460, width: 190, height: 70, borderRadius: 12, border: `2px dashed ${rgba(C.slate, 0.7)}`, opacity: none, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, color: C.dim}}>its own code</div>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0401 Close
export const S0401: React.FC = () => {
  const S = useS();
  const rule = S.ease('compiler', 26);
  return (<>
    {S.on('enum') ? <div style={{position: 'absolute', left: 150, top: 230, opacity: S.ease('enum', 14), transform: 'scale(0.8)', transformOrigin: 'left top'}}>
      <Lab x={0} y={0} s={30} c={C.teal} mono style={{position: 'relative', marginBottom: 14}}>V4</Lab>
      <div style={{display: 'flex', gap: 6, padding: 14, borderRadius: 26, background: rgba(C.teal, 0.12), border: `2px solid ${rgba(C.teal, 0.4)}`}}>{[127, 0, 0, 1].map((v, k) => <Val key={k} t={String(v)} s={36} style={{width: 84, textAlign: 'center', boxSizing: 'border-box'}} />)}</div>
    </div> : null}
    {S.on('enum') ? <div style={{position: 'absolute', left: 720, top: 230, width: 460, height: 300, borderRadius: 22, border: `3px solid ${rgba(C.teal, 0.6)}`, opacity: S.ease('enum', 14, 8)}}>
      <div style={{position: 'absolute', left: 20, top: -24, background: C.bg, padding: '0 12px'}}><Badge t="Message" s={28} /></div>
      {['Quit  ( )', 'Move  x, y', 'Write  "hello"', 'ChangeColor  r, g, b'].map((t, k) => <Lab key={k} x={30} y={46 + k * 58} s={28} c={C.text} mono>{t}</Lab>)}
    </div> : null}
    {S.on('option') ? <div style={{position: 'absolute', left: 1260, top: 200, display: 'flex', gap: 20, opacity: S.ease('option', 14), transform: 'scale(0.7)', transformOrigin: 'left top'}}>
      <Shelf full={false} label="None" /><Shelf full label="Some(…)" />
    </div> : null}
    {S.on('compiler') ? <div style={{position: 'absolute', left: 150, top: 600, width: 1620 * rule, height: 6, borderRadius: 3, background: C.green}} /> : null}
    {S.on('end') ? <div style={{position: 'absolute', left: 150, top: 680, width: 1620, fontFamily: FONT, fontSize: 52, fontWeight: 800, color: C.text, lineHeight: 1.25, opacity: S.ease('end', 16)}}>
      One of a few things, each with its own data, and <span style={{color: C.teal}}>maybe</span> spelled as a type.
    </div> : null}
  </>);
};
