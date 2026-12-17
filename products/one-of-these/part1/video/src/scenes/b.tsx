// Part 1, "Defining an enum": the struct attempt, data in variants, shapes per variant (pause), the std version.
import React from 'react';
import {duotone} from '@remotion/effects/duotone';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {Fx, Lab, Badge, Val, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {R, monoStack} from '../palette';

// ------------------------------------------------------------------ S0103 First try: a struct around it
const FieldTable: React.FC<{dark?: boolean}> = () => {
  const cell = (t: string, kind: boolean, c: string) => (
    <div style={{width: kind ? 200 : 360, height: 78, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700,
      color: kind ? '#d9dce3' : '#2a2d33', background: kind ? '#2c313c' : '#c9ccd3', borderRadius: 10}}>{c === 'h' ? <span style={{fontFamily: FONT, fontSize: 26, color: kind ? '#aab0bd' : '#4a4f5a', letterSpacing: 2, textTransform: 'uppercase'}}>{t}</span> : t}</div>
  );
  return (
    <div style={{position: 'absolute', left: 20, top: 20, display: 'grid', gridTemplateColumns: '200px 360px', gap: 12}}>
      {cell('kind', true, 'h')}{cell('address', false, 'h')}
      {cell('V4', true, '')}{cell('"127.0.0.1"', false, '')}
      {cell('V6', true, '')}{cell('"::1"', false, '')}
    </div>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const X = 110, Y = 270, s = 27;
  const code = `struct IpAddr {\n    kind: IpAddrKind,\n    address: String,\n}\n\nlet home = IpAddr {\n    kind: IpAddrKind::V4,\n    address: String::from("127.0.0.1"),\n};\n\nlet loopback = IpAddr {\n    kind: IpAddrKind::V6,\n    address: String::from("::1"),\n};`;
  const TX = 1110, TY = 330, TW = 620, TH = 300;
  const two = S.ease('two', 18);
  const brk = S.f - S.at('knows');
  const flick = S.on('knows') ? (brk < 14 ? (Math.floor(brk / 3) % 2 ? 0.25 : 1) : 1) : 1;
  const gapPx = S.on('knows') ? interpolate(brk, [14, 26], [0, 46], CL) : 0;
  const rowY = TY + 20 + 2 * 90 + 39;
  return (<>
    <H at="struct" color={C.violet}>First try: a struct around it</H>
    <RustCard x={X} y={Y} s={s} at="struct" lineAt={['struct', 'fields', 'fields', 'fields', 'home', 'home', 'home', 'home', 'home', 'loop', 'loop', 'loop', 'loop', 'loop']} code={code} />
    {S.on('home') ? <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, opacity: S.ease('home', 14)}}>
      <FieldTable />
      {!S.on('loop') ? <div style={{position: 'absolute', left: 0, top: 200, width: TW, height: 100, background: C.bg}} /> : null}
    </div> : null}
    {S.on('two') ? <Fx x={TX} y={TY} w={TW} h={TH} effects={[duotone({darkColor: '#1f5f58', lightColor: '#ffcf7a', threshold: 0.45})]} style={{opacity: two}}>
      <FieldTable />
    </Fx> : null}
    {S.on('two') ? <>
      <Lab x={TX + 20} y={TY + TH + 14} s={28} c={C.dim} o={two}>two fields, tied together</Lab>
      <Svg>
        <line x1={TX + 222} y1={rowY} x2={TX + 222 + 18 - gapPx / 2} y2={rowY} stroke={C.gold} strokeWidth={4} strokeDasharray="6 6" opacity={two * flick} />
        <line x1={TX + 252 + gapPx / 2} y1={rowY} x2={TX + 270} y2={rowY} stroke={C.gold} strokeWidth={4} strokeDasharray="6 6" opacity={two * flick} />
      </Svg>
    </> : null}
    {S.on('knows') ? <Lab x={TX + 20} y={TY + TH + 60} s={28} c={C.gold} o={S.ease('knows', 12, 20)}>the address doesn't know its kind</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0104 Data inside the variant
export const S0104: React.FC = () => {
  const S = useS();
  const X = 110, Y = 300, s = 34;
  const g = rustGeom(X, Y, s);
  const code = `enum IpAddr {\n    V4(String),\n    V6(String),\n}\n\nlet home = IpAddr::V4(String::from("127.0.0.1"));\nlet loopback = IpAddr::V6(String::from("::1"));`;
  const drop = S.sp('drop', 4, {damping: 13});
  const ghost = 1 - S.lin('enum', 10);
  // the function sign
  const FX = 1260, FY = 360, FW = 400, FH = 120;
  const sig = S.ease('sig', 26);
  return (<>
    <H at="drop" color={C.violet}>Data inside the variant</H>
    {S.on('drop') && ghost > 0 ? <div style={{position: 'absolute', left: X, top: Y, opacity: 0.4 * ghost * (1 - S.lin('drop', 14, 10))}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 30, color: C.dim, whiteSpace: 'pre', lineHeight: 1.5}}>{'struct IpAddr {\n    kind: IpAddrKind,\n    address: String,\n}'}</div>
    </div> : null}
    {S.on('drop') ? <div style={{position: 'absolute', left: X + 520, top: interpolate(drop, [0, 1], [Y - 220, Y + 52]), opacity: 1 - S.lin('enum', 12)}}><Val t={'"127.0.0.1"'} s={34} /></div> : null}
    <RustCard x={X} y={Y} s={s} at="enum" lineAt={['enum', 'enum', 'enum', 'enum', 'build', 'build', 'build']} code={code} hl={[{line: 1, at: 'enum', from: 6, to: 14, color: C.gold}]} />
    {S.on('fn') ? <>
      <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), opacity: S.ease('fn', 14),
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO)}}>
        <div style={{fontSize: 38, color: C.blue, fontWeight: 700}}>IpAddr::V4</div>
        <div style={{fontSize: 26, color: C.dim}}><span style={{color: C.teal}}>String</span> → <span style={{color: C.teal}}>IpAddr</span></div>
      </div>
      <Svg>
        <Arrow x1={g.colX(22)} y1={g.lineTop(5)} x2={FX} y2={FY + FH / 2} at="fn" d={4} color={C.blue} bend={-40} w={4} />
      </Svg>
    </> : null}
    {S.on('sig') ? <>
      <div style={{position: 'absolute', left: interpolate(sig, [0, 0.45], [FX - 330, FX - 30], CL), top: FY + FH + 70, opacity: interpolate(sig, [0, 0.1, 0.45, 0.55], [0, 1, 1, 0], CL)}}><Val t={'"127.0.0.1"'} s={30} /></div>
      <div style={{position: 'absolute', left: interpolate(sig, [0.5, 1], [FX + 60, FX + 20], CL), top: FY + FH + 70, opacity: interpolate(sig, [0.5, 0.6], [0, 1], CL)}}><Val t={'V4("127.0.0.1")'} color={C.teal} s={32} /></div>
      <div style={{position: 'absolute', left: FX + 20, top: FY + FH + 150, opacity: interpolate(sig, [0.75, 1], [0, 1], CL)}}><Val t={'V6("::1")'} color={C.teal} s={32} /></div>
      <Lab x={FX + 20} y={FY + FH + 240} s={26} c={C.dim} o={interpolate(sig, [0.8, 1], [0, 1], CL)}>a constructor, for free</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0105 Each variant its own shape (pause)
export const S0105: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const X = 110, Y = 290, s = 32;
  const code = `enum IpAddr {\n    V4(u8, u8, u8, u8),\n    V6(String),\n}\n\nlet home = IpAddr::V4(127, 0, 0, 1);\nlet loopback = IpAddr::V6(String::from("::1"));`;
  const PX = 1180, PY = 330;
  const pack = S.ease('pack', 30);
  const gap = interpolate(pack, [0, 1], [26, 6]);
  const cells = [127, 0, 0, 1];
  return (<>
    <H at="shape" color={C.violet}>Each variant its own shape</H>
    <div style={{opacity: dim}}>
      <RustCard x={X} y={Y} s={s} at="shape" code={code} hl={[{line: 1, at: 'four', from: 7, to: 22, color: C.gold}, {line: 2, at: 'six', from: 7, to: 13, color: C.gold}]} />
      {S.on('four') ? <Lab x={PX} y={PY - 50} s={28} c={C.teal} mono>V4</Lab> : null}
      {S.on('four') ? <Fx x={PX - 20} y={PY - 20} w={600} h={170} effects={[shrinkwrap({amount: 0.85 * pack, displacement: 4, highlightIntensity: 0.6, wrinkleDensity: 0.4, seed: 3})]}>
        <div style={{position: 'absolute', left: 20, top: 20, display: 'flex', gap, padding: interpolate(pack, [0, 1], [0, 14]), borderRadius: 26, background: pack > 0 ? rgba(C.teal, 0.12 * pack) : undefined}}>
          {cells.map((v, k) => <div key={k} style={{opacity: S.ease('four', 10, k * 5)}}><Val t={String(v)} s={40} style={{width: 92, textAlign: 'center', boxSizing: 'border-box'}} /></div>)}
        </div>
      </Fx> : null}
      {S.on('pack') ? <Lab x={PX} y={PY + 150} s={26} c={C.dim} o={pack}>four u8s, one variant</Lab> : null}
      {S.on('six') ? <>
        <Lab x={PX} y={PY + 220} s={28} c={C.teal} mono o={S.ease('six', 12)}>V6</Lab>
        <div style={{position: 'absolute', left: PX, top: PY + 268, opacity: S.ease('six', 12)}}><Val t={'"::1"'} color="#e8d48a" s={40} style={{borderRadius: 40, padding: '10px 40px'}} /></div>
        <Lab x={PX + 230} y={PY + 285} s={26} c={C.dim} o={S.ease('six', 12)}>one String</Lab>
      </> : null}
    </div>
    <Question at="q">Could one <span style={{color: C.violet, fontFamily: monoStack(MONO)}}>struct</span> hold V4 as four <span style={{color: C.teal, fontFamily: monoStack(MONO)}}>u8</span>s and V6 as one <span style={{color: C.teal, fontFamily: monoStack(MONO)}}>String</span>?</Question>
    <Ring x={1700} y={850} />
    {after > 0 ? <div style={{position: 'absolute', left: PX - 20, top: PY + 380, opacity: after}}>
      <svg width={640} height={170} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 600 20 H 20 V 150 H 600" fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="12 9" />
        <line x1={600} y1={20} x2={600} y2={58} stroke={C.red} strokeWidth={4} /><line x1={600} y1={112} x2={600} y2={150} stroke={C.red} strokeWidth={4} />
      </svg>
      <Lab x={44} y={38} s={28} c={C.violet} mono>struct {'{ fields }'}</Lab>
      <Lab x={44} y={90} s={26} c={C.red}>one set of fields: can't fit both shapes</Lab>
    </div> : null}
    <TerminalCard x={110} y={760} at="print" lines={['V4(127, 0, 0, 1) V6("::1")']} />
  </>);
};

// ------------------------------------------------------------------ S0106 The standard library's version
const Folded: React.FC<{name: string}> = ({name}) => (
  <div style={{position: 'relative', width: 380, height: 118, borderRadius: 14, background: R.code, border: `2px solid ${rgba(C.violet, 0.5)}`, overflow: 'hidden', boxShadow: '0 12px 28px rgba(0,0,0,0.4)'}}>
    <div style={{position: 'absolute', left: 22, top: 14, fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre', lineHeight: 1.5, color: R.ident}}>
      <span style={{color: C.violet}}>struct</span> <span style={{color: C.teal}}>{name}</span> {'{'}{'\n'}<span style={{color: C.dim}}>    --snip--</span>{'\n'}{'}'}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 58, height: 2, background: rgba(C.dim, 0.45)}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 59, height: 60, background: 'linear-gradient(180deg, rgba(0,0,0,0.28), transparent)'}} />
  </div>
);
export const S0106: React.FC = () => {
  const S = useS();
  const X = 110, Y = 300, s = 40;
  const g = rustGeom(X, Y, s);
  const code = `enum IpAddr {\n    V4(Ipv4Addr),\n    V6(Ipv6Addr),\n}`;
  const right = X + 16 * s * 0.6 + 72;
  const slot = S.sp('structs', 4, {damping: 16});
  const CX = (k: number) => interpolate(slot, [0, 1], [1460, 1000]);
  const CY = (k: number) => 280 + k * 190;
  const en = S.ease('enum', 12) * (1 - S.lin('clash', 12));
  return (<>
    <H at="std" color={C.violet}>The standard library's version</H>
    <RustCard x={X} y={Y} s={s} at="std" code={code} hl={[{line: 1, at: 'structs', d: 16, from: 7, to: 15, color: C.teal}, {line: 2, at: 'structs', d: 16, from: 7, to: 15, color: C.teal}]} />
    {S.on('std') ? [0, 1].map(k => (
      <div key={k} style={{position: 'absolute', left: S.on('structs') ? CX(k) : 1460, top: CY(k), opacity: S.ease('std', 14, 8 + k * 6)}}><Folded name={k ? 'Ipv6Addr' : 'Ipv4Addr'} /></div>
    )) : null}
    {S.on('structs') ? <Svg>
      <Arrow x1={g.colX(15) + 8} y1={g.lineY(1)} x2={1000 - 12} y2={CY(0) + 59} at="structs" d={14} color={C.teal} w={4} bend={-20} />
      <Arrow x1={g.colX(15) + 8} y1={g.lineY(2)} x2={1000 - 12} y2={CY(1) + 59} at="structs" d={20} color={C.teal} w={4} bend={20} />
    </Svg> : null}
    {S.on('any') ? <Lab x={X} y={g.lineTop(4) + 40} s={34} c={C.text} o={S.ease('any', 14)} w={860}>a variant can hold anything: strings, numbers, structs …</Lab> : null}
    {S.on('enum') ? <div style={{position: 'absolute', left: X, top: g.lineTop(4) + 110, opacity: en}}><Badge t="V9(AnotherEnum)" s={30} /></div> : null}
    {S.on('enum') ? <Illus x={X + 360} y={g.lineTop(4) + 120} t="for example" o={en} /> : null}
    {S.on('clash') ? <div style={{position: 'absolute', left: X, top: 800, opacity: S.ease('clash', 14), display: 'flex', flexDirection: 'column', gap: 26}}>
      <div style={{display: 'flex', gap: 24, alignItems: 'center'}}><Badge t="IpAddr" s={34} /><Lab x={0} y={0} s={28} c={C.dim} style={{position: 'relative'}}>ours: in scope</Lab></div>
      <div style={{display: 'flex', gap: 24, alignItems: 'center', opacity: 0.5}}><Badge t="IpAddr" s={34} color={C.slate} /><Lab x={0} y={0} s={28} c={C.dim} style={{position: 'relative'}}>the standard library's: not brought into scope</Lab></div>
    </div> : null}
  </>);
};
