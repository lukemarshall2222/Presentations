// Part 1: "Message: four shapes, one type", and the first slide of "Option".
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Fx, Lab, Badge, Val, Illus, Tick, FoundLabel} from '../motifs';
import {R, monoStack} from '../palette';

const MSG = `enum Message {\n    Quit,\n    Move {x: i32, y: i32},\n    Write(String),\n    ChangeColor(i32, i32, i32),\n}`;

// ------------------------------------------------------------------ S0201 Four variants, four shapes
export const S0201: React.FC = () => {
  const S = useS();
  const X = 110, Y = 290, s = 36;
  const g = rustGeom(X, Y, s);
  const PX = 1080, PW = 700;
  const row = (k: number) => g.lineTop(k + 1);
  const pic = (cue: string, k: number, node: React.ReactNode) => S.on(cue) ? <div style={{position: 'absolute', left: PX + 40, top: row(k) - 8, height: g.lh + 16, display: 'flex', alignItems: 'center', opacity: S.ease(cue, 12), transform: `translateX(${(1 - S.ease(cue, 12)) * 24}px)`}}>{node}</div> : null;
  // three numbers mixing into one colour (for example)
  const mix = '#5ec4b6';
  return (<>
    <H at="msg" color={C.violet}>Message: four shapes, one type</H>
    <RustCard x={X} y={Y} s={s} at="msg" code={MSG} hl={[{line: 1, at: 'quit'}, {line: 2, at: 'move'}, {line: 3, at: 'write'}, {line: 4, at: 'color'}].map((h, k, a) => ({...h, out: a[k + 1]?.at, color: C.gold}))} />
    {S.on('msg') ? <div style={{position: 'absolute', left: PX, top: g.lineTop(1) - 40, width: PW, height: 4 * g.lh + 70, borderRadius: 22, border: `3px solid ${rgba(C.teal, 0.6)}`, opacity: S.ease('msg', 14, 10)}}>
      <div style={{position: 'absolute', left: 20, top: -24, background: C.bg, padding: '0 12px'}}><Badge t="Message" s={30} /></div>
    </div> : null}
    {pic('quit', 0, <><div style={{fontFamily: monoStack(MONO), fontSize: 38, color: C.dim}}>( )</div><Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative', marginLeft: 24}}>nothing</Lab></>)}
    {pic('move', 1, <><svg width={150} height={g.lh + 16}><line x1={10} y1={g.lh + 6} x2={140} y2={g.lh + 6} stroke={C.slate} strokeWidth={2} /><line x1={10} y1={g.lh + 6} x2={10} y2={4} stroke={C.slate} strokeWidth={2} /><circle cx={96} cy={18} r={8} fill={C.gold} /></svg><Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative', marginLeft: 14}}>x, y: a point</Lab><Illus x={PW - 260} y={4} t="for example" o={0.8} /></>)}
    {pic('write', 2, <><div style={{fontFamily: monoStack(MONO), fontSize: 32, color: '#e8d48a'}}>"hello"</div><Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative', marginLeft: 24}}>a line of text</Lab></>)}
    {pic('color', 3, <><div style={{fontFamily: monoStack(MONO), fontSize: 30, color: C.gold}}>94, 196, 182</div><div style={{width: 40, height: 40, borderRadius: 20, background: mix, marginLeft: 20, transform: `scale(${S.ease('color', 16, 10)})`}} /><Illus x={PW - 260} y={4} t="for example" o={0.8} /></>)}
  </>);
};

// ------------------------------------------------------------------ S0202 Four structs, or one enum
const STRUCTS = ['struct QuitMessage; // unit struct', 'struct MoveMessage {\n    x: i32,\n    y: i32,\n}', 'struct WriteMessage(String); // tuple struct', 'struct ChangeColorMessage(i32, i32, i32); // tuple struct'];
export const S0202: React.FC = () => {
  const S = useS();
  const ref = S.ease('four', 22) * (1 - S.lin('four', 16, 34));
  const real = S.ease('four', 18, 30);
  const s = 24, LHs = s * 1.5;
  const EX = 90, EY = 330;
  const SX = 960;
  const lines = STRUCTS.map(c => c.split('\n'));
  const HH = lines.map(l => l.length * LHs + 44);
  const W = lines.map(l => Math.max(...l.map(x => x.length)) * s * 0.6 + 72);
  const sy: number[] = []; let yy = 280; for (const h of HH) { sy.push(yy); yy += h + 16; }
  const names = ['QuitMessage', 'MoveMessage', 'WriteMessage', 'ChangeColorMessage'];
  return (<>
    <H at="four" color={C.violet}>Four structs, or one enum</H>
    <RustCard x={EX} y={EY} s={30} at="four" code={MSG} />
    {S.on('four') && ref > 0.01 ? <Fx x={0} y={250} w={1920} h={520} effects={[mirror({direction: 'horizontal', position: 0.5})]} style={{opacity: ref}}>
      <div style={{position: 'absolute', left: EX, top: EY - 250, fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre', lineHeight: 1.5, color: R.ident, padding: '22px 32px'}}>{MSG.split('\n').map((l, k) => <div key={k}>{l}</div>)}</div>
    </Fx> : null}
    {STRUCTS.map((c, k) => S.on('four', 30 + k * 4) ? (
      <RustCard key={k} x={SX} y={sy[k]} s={s} at="four" d={30 + k * 4} code={c} style={{opacity: real}} />
    ) : null)}
    {S.on('types') ? <>
      {names.map((n, k) => <div key={k} style={{position: 'absolute', left: SX + W[k] - 20, top: sy[k] - 16, transform: 'translateX(-100%)', opacity: S.ease('types', 10, k * 5)}}><Badge t={n} s={18} /></div>)}
      <div style={{position: 'absolute', left: EX, top: EY + 6 * 45 + 70, opacity: S.ease('types', 12)}}><Badge t="Message" s={30} /></div>
      <Lab x={EX + 200} y={EY + 6 * 45 + 76} s={26} c={C.dim} o={S.ease('types', 12)}>one type</Lab>
      <Lab x={SX} y={yy + 4} s={26} c={C.dim} o={S.ease('types', 12, 20)}>four types</Lab>
    </> : null}
    {S.on('fn') ? <>
      <Lab x={SX} y={yy + 60} s={26} c={C.dim} o={S.ease('fn', 12)}>one parameter type: which one?</Lab>
      {[1, 2, 3].map(k => <Tick key={k} x={SX - 52} y={sy[k] + 18} at="fn" d={14 + k * 10} cross s={34} />)}
      <Tick x={SX - 52} y={sy[0] + 18} at="fn" d={6} s={34} />
    </> : null}
    {S.on('one') ? <>
      <Lab x={EX} y={EY + 6 * 45 + 140} s={26} c={C.dim} o={S.ease('one', 12)}>one parameter type: <span style={{fontFamily: monoStack(MONO), color: C.teal}}>Message</span>, all four</Lab>
      {[0, 1, 2, 3].map(k => <Tick key={k} x={EX - 52} y={EY + 22 + (k + 1) * 45} at="one" d={6 + k * 5} s={30} />)}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 Methods on an enum
export const S0203: React.FC = () => {
  const S = useS();
  const X = 110, Y = 300, s = 34;
  const g = rustGeom(X, Y, s);
  const code = `impl Message {\n    fn call(&self) {\n        // method body would be defined here\n    }\n}\n\nlet m = Message::Write(String::from("hello"));\nm.call();`;
  return (<>
    <H at="impl" color={C.violet}>Methods on an enum</H>
    <RustCard x={X} y={Y} s={s} at="impl" lineAt={['impl', 'impl', 'impl', 'impl', 'impl', 'm', 'm', 'call']} code={code}
      hl={[{line: 6, at: 'self', from: 8, to: 46, color: C.gold}]} />
    {S.on('self') ? <Svg><Arrow x1={g.colX(14)} y1={g.lineTop(1) + 4} x2={g.colX(8)} y2={g.lineTop(6) + 8} at="self" d={2} color={C.gold} bend={140} w={4} /></Svg> : null}
    {S.on('self') ? <Lab x={g.colX(16)} y={g.lineTop(1) - 44} s={26} c={C.gold} o={S.ease('self', 12)}>self is this value</Lab> : null}
    {S.on('run') ? <>
      <TerminalCard x={1180} y={640} at="run" lines={['called on Write("hello")']} />
      <div style={{position: 'absolute', left: 1180, top: 590, opacity: S.ease('run', 12)}}><Illus x={0} y={0} t="for example: a body that prints self" /></div>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0301 The billion-dollar mistake
export const S0301: React.FC = () => {
  const S = useS();
  const q = [
    {cue: 'hoare', t: '“I call it my billion-dollar mistake.”'},
    {cue: 'easy', t: '“… simply because it was so easy to implement.”'},
    {cue: 'errors', t: '“… innumerable errors, vulnerabilities, and system crashes …”'},
  ];
  // the null box handed to an addition, then shattered
  const BX = 1180, BY = 640;
  const hand = S.ease('use', 24);
  const t = Math.max(0, (S.f - S.at('crash')) / 30);
  const settle = S.on('crash') ? 1 - 0.55 * S.lin('crash', 50, 40) : 1;
  const box = (
    <div style={{position: 'absolute', left: 60 + hand * 170, top: 80, width: 200, height: 110, borderRadius: 16, border: `3px solid ${C.slate}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 42, color: C.red, fontWeight: 700}}>null</div>
  );
  return (<>
    <H at="null" color={C.red}>The billion-dollar mistake</H>
    {S.on('hoare') ? <div style={{position: 'absolute', left: 110, top: 300, opacity: S.ease('hoare', 14), transform: `rotate(-1.5deg)`}}>
      <FoundLabel w={980} h={360}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {q.map(l => <div key={l.cue} style={{fontSize: 34, fontWeight: 600, fontStyle: 'italic', opacity: S.on(l.cue) ? S.ease(l.cue, 14) : 0, lineHeight: 1.25}}>{l.t}</div>)}
          <div style={{fontSize: 26, fontWeight: 700, color: '#6b5a36', marginTop: 6}}>Tony Hoare, 2009</div>
        </div>
      </FoundLabel>
      <div style={{position: 'absolute', left: 0, top: 380}}><Illus x={0} y={0} t="illustration" /></div>
    </div> : null}
    {S.on('real') ? <Lab x={110} y={760} s={32} c={C.text} o={S.ease('real', 14)} w={900}>The trouble: null hides inside every type.</Lab> : null}
    {S.on('use') ? <>
      <div style={{position: 'absolute', left: BX + 470, top: BY + 105, fontFamily: monoStack(MONO), fontSize: 48, color: C.text, opacity: S.ease('use', 12)}}>+ 1</div>
      <Fx x={BX} y={BY - 60} w={640} h={420} effects={S.on('crash') ? [shatter({time: Math.min(t, 1.6), pattern: 'glass', repetitions: 9, center: [0.45, 0.45], origin: [0.45, 0.45], strength: 4, gravity: 3, seed: 7})] : []} style={{opacity: settle}}>
        {box}
      </Fx>
    </> : null}
  </>);
};
