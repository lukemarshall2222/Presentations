// Scenes for section 5: Clone and Copy
import React from 'react';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL, Ring} from '../kit';
import {monoStack} from '../palette';
import {rustGeom, TerminalCard} from '../rustkit';
import {Lab, useFade, Illus, Code, Under, Entry, Heap, HELLO, ptrAt, Mo, Tick, RustcCard, Rs, cellX} from '../motifs';

// ------------------------------------------------------------------ F17 clone: a real copy
export const F17: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 100, Y = 170, s = 32;
  const g = rustGeom(X, Y, s);
  const EX = 100, E1 = 460, E2 = 730;
  const HX = 620, cell = 80, gap = 10, H1 = 490, H2 = 760;
  const p1 = ptrAt(EX, E1), p2 = ptrAt(EX, E2);
  const t0 = S.at('9.28s'), step = (S.at('10.72s') - 12 - t0) / 4;
  const landed = HELLO.map((_, i) => S.f >= t0 + i * step + 12 ? 1 : 0);
  const okG = S.on('12s') ? S.ease('12s', 12) : 0;
  return (<>
    <Code x={X} y={Y} s={s} at="0.96s" code={'let s1 = String::from("hello");\nlet s2 = s1.clone();\n\nprintln!("s1 = {s1}, s2 = {s2}");'} hl={[{line: 1, at: '19.84s', from: 11, to: 19, color: C.gold}]} />
    <Under g={g} line={1} from={11} to={19} at="4.48s" c={C.gold} w={5} />
    <Entry x={EX} y={E1} name="s1" o={F('0.96s')} ok={okG} />
    <Heap x={HX} y={H1} chars={HELLO} cell={cell} gap={gap} o={F('0.96s')} />
    <Svg><Arrow x1={p1.x} y1={p1.y} x2={HX - 8} y2={H1 + cell / 2} at="0.96s" d={4} color={C.blue} w={5} /></Svg>
    {/* a second box packed byte by byte */}
    <Heap x={HX} y={H2} chars={HELLO.map((c, i) => landed[i] ? c : ' ')} cell={cell} gap={gap} o={F('7.2s')} />
    <Entry x={EX} y={E2} name="s2" o={F('7.92s')} ok={okG} />
    {S.on('7.92s') ? <Svg><Arrow x1={p2.x} y1={p2.y} x2={HX - 8} y2={H2 + cell / 2} at="7.92s" d={4} color={C.blue} w={5} /></Svg> : null}
    {HELLO.map((ch, i) => {
      const f0 = t0 + i * step;
      if (S.f < f0 || S.f >= f0 + 12) return null;
      const p = interpolate(S.f, [f0, f0 + 12], [0, 1], CL);
      return <div key={i} style={{position: 'absolute', left: cellX(HX, i, cell, gap), top: interpolate(p, [0, 1], [H1, H2]), width: cell, height: cell, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700, color: C.gold}}>{ch}</div>;
    })}
    <Lab x={HX + 5 * (cell + gap) + 10} y={H2 + 22} s={28} c={C.blue} wt={700} o={F('7.92s')}>a new allocation</Lab>
    <Lab x={HX + 5 * (cell + gap) + 10} y={H1 + 22} s={28} c={C.green} wt={700} o={okG}>both valid</Lab>
    <TerminalCard x={1240} y={470} w={580} at="13.2s" cmd="" title="output" s={30} lines={[{t: 's1 = hello, s2 = hello', at: '13.2s', d: 6}]} />
    {S.on('21.52s') ? <Svg><line x1={X + 680} y1={g.lineY(1)} x2={X + 730} y2={g.lineY(1)} stroke={C.dim} strokeWidth={3} opacity={F('21.52s')} /></Svg> : null}
    <Lab x={X + 745} y={g.lineY(1) - 22} s={34} c={C.text} wt={700} o={F('21.52s')}>work happens here</Lab>
    <Lab x={X + 745} y={g.lineY(1) + 24} s={34} c={C.gold} wt={700} o={F('25.68s')}>and it may be costly</Lab>
  </>);
};

// ------------------------------------------------------------------ F18 Copy: values that live on the stack
const TChip: React.FC<{t: React.ReactNode; x: number; y: number; c?: string; o?: number}> = ({t, x, y, c = C.teal, o = 1}) => (
  o <= 0 ? null :
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '6px 18px', borderRadius: 12, background: rgba(c, 0.14), border: `2.5px solid ${c}`, fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{t}</div>
);
const Part: React.FC<{t: string; c: string; open: number; u?: number}> = ({t, c, open, u = 0}) => (
  <span style={{display: 'inline-block', padding: `0 ${4 + 10 * open}px`, margin: `0 ${6 * open}px`, borderRadius: 8, border: `${open > 0 ? 2.5 : 0}px solid ${c}`, background: rgba(c, 0.15 * open), color: c === C.slate ? C.text : c, position: 'relative'}}>
    {t}
    {u > 0 ? <span style={{position: 'absolute', left: 4, right: 4, bottom: -8, height: 4, background: C.red, transform: `scaleX(${u})`, transformOrigin: 'left'}} /> : null}
  </span>
);
export const F18: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 100, Y = 160, s = 34;
  const g = rustGeom(X, Y, s);
  const conv = S.ease('16.08s', 14);
  // destinations
  const GX = 100, RX = 1000, DY = 770, DW = 820, DH = 230;
  const SX = 860, SY = 672;
  const fall = (k: string, tx: number, ty: number, d = 8) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 16, d);
    return {x: interpolate(p, [0, 1], [SX, tx]), y: interpolate(p, [0, 1], [SY, ty]), o: S.lin(k, 6)};
  };
  const chips: [string, string, number, number][] = [['u32', '29.04s', GX + 30, DY + 80], ['i64', '29.04s', GX + 150, DY + 80], ['bool', '30.24s', GX + 270, DY + 80], ['f64', '32.64s', GX + 410, DY + 80], ['char', '33.84s', GX + 530, DY + 80]];
  const t1Drop = S.on('39.12s') ? S.ease('39.12s', 16, 10) : 0;
  const t2Drop = S.on('45s') ? S.ease('45s', 14) : 0;
  const t1Open = S.on('34.72s') ? S.ease('34.72s', 12) * (1 - t1Drop) : 0;
  const t2Open = S.on('41.44s') ? S.ease('41.44s', 12) * (1 - t2Drop) : 0;
  return (<>
    <Code x={X} y={Y} s={s} at="1.28s" code={'let x = 5;\nlet y = x;\nprintln!("x = {x}, y = {y}");'} />
    <TerminalCard x={1060} y={170} w={420} at="4.8s" cmd="" title="output" s={32} lines={['x = 5, y = 5']} />
    {S.on('6.24s') ? <Svg><line x1={X + 300} y1={g.lineY(1)} x2={X + 360} y2={g.lineY(1)} stroke={C.dim} strokeWidth={3} opacity={F('6.24s')} /></Svg> : null}
    <Lab x={X + 372} y={g.lineY(1) - 22} s={32} c={C.dim} wt={700} o={F('6.24s')}>no clone</Lab>
    <Lab x={X + 530} y={g.lineY(1) - 40} s={64} c={C.gold} wt={800} o={F('7.28s')}>?</Lab>
    {/* deep = shallow */}
    <Lab x={100} y={440 + 34 * conv} s={46} c={C.violet} wt={800} o={F('15.6s') * (1 - conv)}>deep</Lab>
    <Lab x={100} y={510 - 34 * conv} s={46} c={C.blue} wt={800} o={F('15.6s') * (1 - conv)}>shallow</Lab>
    <Lab x={100} y={444} w={600} s={40} c={C.text} wt={800} o={conv}><span style={{color: C.violet}}>deep</span> = <span style={{color: C.blue}}>shallow</span><div style={{fontSize: 32, fontWeight: 600, color: C.dim, marginTop: 6}}>the same thing here</div></Lab>
    {S.on('19.2s') ? <div style={{position: 'absolute', left: 760, top: 410, width: 1060, height: 210, opacity: F('19.2s'), borderRadius: 18, padding: '20px 32px', boxSizing: 'border-box', background: rgba(C.teal, 0.08), border: `2.5px solid ${rgba(C.teal, 0.7)}`, borderTop: `6px solid ${C.teal}`}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 50, fontWeight: 700, color: C.teal}}>Copy</div>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, marginTop: 8, opacity: F('22.6s')}}>assigning copies the value <span style={{color: C.green, opacity: F('25.12s')}}>and the original stays valid</span></div>
    </div> : null}
    {/* two destinations */}
    {S.on('s2') ? <>
      {[[GX, C.green, 'carried by hand: copied'], [RX, C.red, 'packed and handed over: moved']].map(([x, c, t]) => <div key={t as string} style={{position: 'absolute', left: x as number, top: DY, width: DW, height: DH, opacity: F('s2'), borderRadius: 18, background: rgba(c as string, 0.06), border: `2.5px dashed ${rgba(c as string, 0.7)}`}}>
        <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c as string}}>{t}</div>
      </div>)}
      <Illus x={RX + DW - 170} y={DY - 44} at="s2" />
    </> : null}
    {chips.map(([t, k, tx, ty]) => { const c = fall(k, tx, ty); return c ? <TChip key={t} t={t} x={c.x} y={c.y} c={C.green} o={c.o} /> : null; })}
    {S.on('34.72s') ? <div style={{position: 'absolute', left: interpolate(t1Drop, [0, 1], [SX - 80, GX + 30]), top: interpolate(t1Drop, [0, 1], [SY, DY + 150]), opacity: S.lin('34.72s', 6),
      padding: '6px 14px', borderRadius: 12, background: rgba(S.on('39.12s') ? C.green : C.slate, 0.14), border: `2.5px solid ${S.on('39.12s') ? C.green : C.slate}`, fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
      (<Part t="i32" c={S.on('39.12s') ? C.green : C.slate} open={t1Open} />, <Part t="i32" c={S.on('39.12s') ? C.green : C.slate} open={t1Open} />)
    </div> : null}
    {S.on('41.44s') ? <div style={{position: 'absolute', left: interpolate(t2Drop, [0, 1], [SX - 80, RX + 30]), top: interpolate(t2Drop, [0, 1], [SY, DY + 80]), opacity: S.lin('41.44s', 6),
      padding: '6px 14px', borderRadius: 12, background: rgba(S.on('45s') ? C.red : C.slate, 0.14), border: `2.5px solid ${S.on('45s') ? C.red : C.slate}`, fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
      (<Part t="i32" c={C.green} open={t2Open} />, <Part t="String" c={S.on('42.96s') ? C.red : C.slate} open={t2Open} />)
    </div> : null}
    <Lab x={RX + 30} y={DY + 160} s={30} c={C.red} wt={700} o={S.on('45s') ? S.ease('45s', 10, 6) : 0}>one part is not <Mo c={C.teal}>Copy</Mo></Lab>
  </>);
};

// ------------------------------------------------------------------ F19 Your turn: which ones still work?
const ROWS: {t: string; at: string; copy: boolean; cap: React.ReactNode; capAt: string}[] = [
  {t: 'a: i32', at: '9.36s', copy: true, cap: <Mo c={C.teal}>Copy</Mo>, capAt: '25.4s'},
  {t: 'a: (f64, char)', at: '11.12s', copy: true, cap: <>all parts are <Mo c={C.teal}>Copy</Mo></>, capAt: '27.64s'},
  {t: 'a: String', at: '14.4s', copy: false, cap: 'moved', capAt: '29.52s'},
  {t: 'a: (i32, String)', at: '15.92s', copy: false, cap: 'moved', capAt: '31s'},
];
export const F19: React.FC = () => {
  const S = useS();
  const F = useFade();
  const CX = 100, CY = 170, CW = 1500, CH = 830;
  const RY = (i: number) => CY + 270 + i * 106;
  const AX = 760, BX = 1000, BW = 150, BH = 76;
  const label = 'borrow of moved value';
  const typed = S.on('37.4s') ? Math.round(label.length * S.lin('37.4s', Math.max(6, S.at('40.12s') - S.at('37.4s')))) : 0;
  return (<>
    {S.on('0.24s') ? <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, opacity: F('0.24s'), borderRadius: 22, background: rgba(C.gold, 0.06), border: `2.5px solid ${rgba(C.gold, 0.65)}`, borderTop: `6px solid ${C.gold}`}}>
      <div style={{position: 'absolute', left: 40, top: 26, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.gold}}>Your turn</div>
    </div> : null}
    <Lab x={CX + 40} y={CY + 92} s={38} o={F('1.2s')}><Rs t="let b = a;   // then use a" /></Lab>
    <Lab x={CX + 40} y={CY + 160} s={40} c={C.text} wt={700} o={F('7.92s')}>For which type of <Mo c={C.text}>a</Mo> does it still compile?</Lab>
    {ROWS.map((r, i) => {
      const o = F(r.at);
      const playK = r.copy ? '22.92s' : r.capAt;
      const p = S.on(playK) ? S.ease(playK, 10) : 0;
      const y = RY(i);
      const u = i === 3 && S.on('33.72s') ? S.ease('33.72s', 10) : 0;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: CX + 60, top: y + 12, opacity: o, fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
          <Rs t={r.t} />
          {u > 0 ? <div style={{position: 'absolute', left: 9 * 24, top: 54, width: 6 * 24 * u, height: 5, background: C.red, borderRadius: 3}} /> : null}
        </div>
        {S.on('s1') ? <>
          {[AX, BX].map((x, k) => <div key={k} style={{position: 'absolute', left: x, top: y, width: BW, height: BH, opacity: F('s1'), borderRadius: 12, border: `2.5px solid ${rgba(C.gold, 0.7)}`, background: rgba(C.gold, 0.06)}}>
            <div style={{position: 'absolute', left: 10, top: 4, fontFamily: monoStack(MONO), fontSize: 24, color: C.dim}}>{k ? 'b' : 'a'}</div>
          </div>)}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: F('s1')}}>
            <line x1={AX + BW + 10} y1={y + BH / 2} x2={BX - 18} y2={y + BH / 2} stroke={C.dim} strokeWidth={3} />
            <polygon points={`${BX - 8},${y + BH / 2} ${BX - 22},${y + BH / 2 - 8} ${BX - 22},${y + BH / 2 + 8}`} fill={C.dim} />
          </svg>
          {/* the value: stays in a (copy) or leaves it (move) */}
          {(r.copy || p < 1) ? <div style={{position: 'absolute', left: AX + 54 + (r.copy ? 0 : p * (BX - AX)), top: y + 22, width: 52, height: 36, borderRadius: 8, background: C.gold, opacity: F('s1')}} /> : null}
          {p > 0 ? <div style={{position: 'absolute', left: (r.copy ? AX + 54 + p * (BX - AX) : BX + 54), top: y + 22 - (r.copy ? Math.sin(Math.PI * p) * 30 : 0), width: 52, height: 36, borderRadius: 8, background: C.gold}} /> : null}
          {!r.copy && p >= 1 ? <div style={{position: 'absolute', left: AX + 50, top: y + 18, width: 60, height: 44, borderRadius: 8, border: `2.5px dashed ${C.red}`}} /> : null}
          {p >= 1 ? <Tick x={BX + BW + 40} y={y + 12} at={playK} d={6} cross={!r.copy} s={50} /> : null}
          <Lab x={BX + BW + 110} y={y + 18} s={32} c={r.copy ? C.green : C.red} wt={700} o={S.on(r.capAt) ? S.ease(r.capAt, 10, r.copy ? 0 : 8) : 0}>{r.cap}</Lab>
        </> : null}
      </React.Fragment>;
    })}
    {S.on('s1') ? <Illus x={AX} y={RY(0) - 52} at="s1" /> : null}
    <Lab x={CX + 60} y={RY(4) + 10} s={32} c={C.red} wt={700} o={F('33.72s')}>one non-<Mo c={C.teal}>Copy</Mo> part is enough</Lab>
    {typed > 0 ? <Lab x={BX - 240} y={RY(4) + 10} s={32} mono c={C.red} wt={700}>{label.slice(0, typed)}</Lab> : null}
    <Ring x={1760} y={190} />
  </>);
};

// ------------------------------------------------------------------ F20 Copy and drop do not mix
const E0184 = `error[E0184]: the trait \`Copy\` cannot be implemented for this type;
                the type has a destructor
2 | struct Handle(u32);
  |        ^^^^^^ \`Copy\` not allowed on types with destructors`;
export const F20: React.FC = () => {
  const S = useS();
  const F = useFade();
  const X = 100, Y = 250, s = 32;
  const g = rustGeom(X, Y, s);
  const fan = S.ease('21.68s', 22);
  const BXc = 1330, BYc = 540;
  const spots = [[980, 330], [1330, 300], [1680, 330]];
  const point = S.ease('23.4s', 14);
  return (<>
    <H at="1.2s" color={C.teal}>Copy and drop do not mix</H>
    <Code x={X} y={Y} s={s} at="8.24s" code={'#[derive(Clone, Copy)]\nstruct Handle(u32);\n\nimpl Drop for Handle {\n    fn drop(&mut self) {}\n}'} />
    <Under g={g} line={0} from={16} to={20} at="9.68s" c={C.gold} w={5} />
    <Under g={g} line={3} from={0} to={9} at="9.68s" c={C.gold} w={5} />
    <RustcCard text={E0184} x={X} y={650} s={27} at="11.32s" lineAt={['12.88s', '12.88s', '18.96s', '18.96s']} />
    {/* copies that each carry the clean-up */}
    {S.on('21.68s') ? <>
      {S.on('23.4s') ? <div style={{position: 'absolute', left: BXc - 70, top: BYc - 10, width: 140, height: 80, borderRadius: 12, opacity: F('23.4s'), background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, color: C.dim}}>resource</div> : null}
      {spots.map(([tx, ty], i) => {
        const x = interpolate(fan, [0, 1], [BXc, tx]), y = interpolate(fan, [0, 1], [300, ty]);
        return <React.Fragment key={i}>
          <div style={{position: 'absolute', left: x - 90, top: y - 32, width: 180, textAlign: 'center', opacity: i === 1 ? 1 : fan, padding: '8px 0', borderRadius: 12, background: rgba(C.teal, 0.14), border: `2.5px solid ${C.teal}`, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.teal}}>Handle</div>
          <div style={{position: 'absolute', left: x - 44, top: y + 42, width: 88, textAlign: 'center', opacity: fan, borderRadius: 8, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, fontFamily: monoStack(MONO), fontSize: 26, color: C.gold}}>drop</div>
        </React.Fragment>;
      })}
      <Svg>
        {spots.map(([tx, ty], i) => <g key={i}>
          {point > 0 ? <line x1={tx} y1={ty + 82} x2={interpolate(point, [0, 1], [tx, BXc + (i - 1) * 40])} y2={interpolate(point, [0, 1], [ty + 100, BYc - 14])} stroke={rgba(C.gold, 0.7)} strokeWidth={3} strokeDasharray="6 6" /> : null}
          <Arrow x1={tx + (i - 1) * 40} y1={ty + 110} x2={BXc + (i - 1) * 46} y2={BYc - 12} at="25.28s" d={i * 3} color={C.red} w={5} />
        </g>)}
      </Svg>
      <Lab x={BXc + 100} y={BYc - 20} s={80} c={C.red} wt={900} o={F('25.28s')}>?</Lab>
      <Illus x={1560} y={BYc + 60} at="21.68s" />
    </> : null}
  </>);
};
void Entry; void Heap; void cellX; void Arrow;
