// Chapters 0 to 2: cold open; behavior and implementation; procedures.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {ModuleBox, TokenChip, TOKENS, EXPR, Graft, DecisionCard, DECISIONS, Quote, Illus, shade, lerp, clamp01, PUB, PRIV, DATA, TOK, CALL, CLS} from '../motifs';

// ---------------------------------------------------------------- S0001 Natural units
type Chip = {v: boolean; sx: number; sy: number; g: number};
// v: a variable (square) or a procedure (rounded). sx, sy: scattered spot. g: its cluster.
const CHIPS: Chip[] = [
  {v: true, sx: 860, sy: 330, g: 0}, {v: true, sx: 1610, sy: 760, g: 0}, {v: false, sx: 1290, sy: 300, g: 0}, {v: false, sx: 960, sy: 800, g: 0},
  {v: true, sx: 1180, sy: 620, g: 1}, {v: false, sx: 1700, sy: 400, g: 1}, {v: false, sx: 820, sy: 640, g: 1},
  {v: true, sx: 1460, sy: 560, g: 2}, {v: true, sx: 1050, sy: 450, g: 2}, {v: false, sx: 1380, sy: 820, g: 2}, {v: false, sx: 1730, sy: 610, g: 2},
];
const CL3 = [{x: 820, y: 330, w: 330, h: 230}, {x: 1440, y: 330, w: 330, h: 230}, {x: 1120, y: 640, w: 330, h: 230}];
const clusterSpot = (i: number) => {
  const c = CHIPS[i];
  const mates = CHIPS.map((d, j) => ({d, j})).filter(o => o.d.g === c.g);
  const k = mates.findIndex(o => o.j === i);
  const r = CL3[c.g];
  return {x: r.x + 40 + (k % 2) * 140, y: r.y + 40 + Math.floor(k / 2) * 90};
};
export const S0001: React.FC = () => {
  const S = useS();
  const gather = S.ease('quote', 50, 30);
  const ring = S.ease('quote', 24, 80);
  const mind = S.ease('mind', 40);
  const BUB = {x: 1500, y: 250, w: 300, h: 120};
  return (
    <>
      <In at="quote" x={100} y={330} w={620}>
        <Quote x={0} y={0} w={620} who="Nygaard and Dahl" year="1981" s={40}>natural units of programming</Quote>
      </In>
      {CHIPS.map((c, i) => {
        const sp = clusterSpot(i);
        const t = gather * (1 - mind);
        const x = lerp(c.sx, sp.x, t), y = lerp(c.sy, sp.y, t);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: c.v ? 60 : 100, height: c.v ? 60 : 50, borderRadius: c.v ? 6 : 25,
            background: c.v ? rgba(DATA, 0.3) : rgba(CALL, 0.3), border: `3px solid ${c.v ? DATA : CALL}`, opacity: S.lin(0, 12, i * 2)}} />
        );
      })}
      {CL3.map((r, i) => {
        const x = lerp(r.x, BUB.x + 20 + i * 90, mind), y = lerp(r.y, BUB.y + 30, mind);
        const w = lerp(r.w, 70, mind), h = lerp(r.h, 56, mind);
        return ring > 0 ? (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: lerp(26, 14, mind),
            border: `${lerp(4, 3, mind)}px ${mind > 0.15 ? 'dashed' : 'solid'} ${rgba(C.text, 0.85)}`, opacity: ring}} />
        ) : null;
      })}
      {ring > 0 ? <In at="quote" d={100} out="mind" x={1000} y={930} w={600}><T s={30} w={800} c={C.text} center>natural units</T></In> : null}
      {mind > 0 ? (
        <>
          <div style={{position: 'absolute', left: BUB.x, top: BUB.y, width: BUB.w, height: BUB.h, borderRadius: 60, border: `3px solid ${rgba(C.dim, 0.8)}`, background: rgba(C.dim, 0.06), opacity: mind}} />
          <div style={{position: 'absolute', left: BUB.x + 20, top: BUB.y + BUB.h + 14, width: 28, height: 28, borderRadius: 14, border: `3px solid ${rgba(C.dim, 0.8)}`, opacity: mind}} />
          <div style={{position: 'absolute', left: BUB.x - 4, top: BUB.y + BUB.h + 50, width: 16, height: 16, borderRadius: 8, border: `3px solid ${rgba(C.dim, 0.8)}`, opacity: mind}} />
        </>
      ) : null}
      <Foot at="mind" d={30} y={930} s={34} c={C.dim}>With procedures alone: only in the programmer’s mind</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Hide the decision
const BOXN = ['StackManager', 'Scanner', 'Buffer'];
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <In at="parnas" x={100} y={250} w={760}>
        <Quote x={0} y={0} w={760} who="D. L. Parnas" year="1972" s={32}>
          We propose instead that one begins with a list of difficult design decisions or design decisions which are likely to change. Each module is then designed to hide such a decision from the others.
        </Quote>
      </In>
      {S.on('parnas', 150) ? <Illus x={1500} y={250} /> : null}
      {BOXN.map((n, i) => {
        const cover = S.ease('cards', 24, 40 + i * 14);
        return S.on('cards') ? (
          <div key={i} style={{opacity: S.lin('cards', 12)}}>
            <ModuleBox x={940 + i * 300} y={540} w={290} name={n} s={22} ph={170} vh={110} cover={cover} />
          </div>
        ) : null;
      })}
      {DECISIONS.map((t, i) => {
        const appear = S.at('parnas', 150 + i * 40);
        if (!S.on(appear)) return null;
        const typed = Math.round(t.length * S.lin(appear, 26));
        const slide = S.ease('cards', 26, i * 14);
        const cover = S.ease('cards', 24, 40 + i * 14);
        const x = 960 + i * 300, y = lerp(310, 600, slide);
        // the box's shaded cover slides down over the card: clip it from the top as the cover passes
        const top = cover > 0 ? 582 + 280 * cover : 0;
        return (
          <div key={i} style={{position: 'absolute', inset: 0, zIndex: 5, clipPath: `inset(${top}px 0 0 0)`}}>
            <DecisionCard x={x} y={y} w={260} t={t.slice(0, typed)} rot={lerp(i - 1, 0, slide) * 2} />
          </div>
        );
      })}
      <In at="boxes" x={940} y={900} w={880}><T s={30} w={700} c={C.text} center>a module matches a decision, not a step of the processing</T></In>
      <In at="route" x={100} y={960} w={760} from="left">
        <T s={34} w={800} c={C.gold}>procedures → modules → classes</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Outside and inside
const BX = {x: 720, y: 330, w: 480, h: 440};
export const S0101: React.FC = () => {
  const S = useS();
  const dimLine = (y: number, w: number, k: number) => <div key={k} style={{position: 'absolute', left: BX.x + 50, top: y, width: w, height: 16, borderRadius: 8, background: rgba(C.slate, 0.22)}} />;
  const tick = (x: number, y: number, at: string, v = false) => S.on(at, 12) ? (
    <div style={{position: 'absolute', left: x - (v ? 18 : 5), top: y - (v ? 5 : 18), width: v ? 36 : 10, height: v ? 10 : 36, borderRadius: 4, background: C.gold, opacity: S.lin(at, 8, 12)}} />
  ) : null;
  const lab = (x: number, y: number, at: string, t: string, w = 260, right = false) => (
    <In at={at} x={x} y={y} w={w}><T s={28} w={700} c={C.gold} style={{textAlign: right ? 'right' : 'left'}}>{t}</T></In>
  );
  const impl = S.ease('impl', 18);
  return (
    <>
      <H color={C.teal}>Outside and inside</H>
      <In at="box" x={BX.x} y={BX.y} w={BX.w} h={BX.h} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 24, border: `8px solid ${C.teal}`, background: '#0d1328'}} />
      </In>
      {S.on('box') ? [400, 440, 500, 540, 600, 640, 700].map((y, k) => dimLine(y, [300, 220, 340, 180, 280, 240, 200][k], k)) : null}
      <In at="behav" x={BX.x} y={BX.y - 64} w={BX.w}><T s={30} w={800} c={C.teal} center>behavior: what crosses the border</T></In>
      <Svg>
        <Arrow x1={380} y1={440} x2={BX.x - 6} y2={440} at="p1" color={C.gold} w={6} />
        <Arrow x1={BX.x + BX.w + 6} y1={440} x2={1540} y2={440} at="p1" d={10} color={C.gold} w={6} />
        <Arrow x1={380} y1={580} x2={BX.x - 6} y2={580} at="p2" color={C.gold} w={6} />
        <Arrow x1={BX.x + BX.w + 6} y1={580} x2={1540} y2={580} at="p2" d={8} color={C.gold} w={6} />
        <Arrow x1={BX.x + BX.w / 2} y1={BX.y + BX.h + 6} x2={BX.x + BX.w / 2} y2={880} at="p3" color={C.gold} w={6} />
      </Svg>
      {lab(380, 390, 'p1', 'parameters')}
      {lab(1280, 390, 'p1', 'result', 260, true)}
      {lab(380, 530, 'p2', 'input')}
      {lab(1280, 530, 'p2', 'output', 260, true)}
      <In at="p3" d={8} x={BX.x + BX.w / 2 - 90} y={890} w={180} h={70}>
        <div style={{width: '100%', height: '100%', borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>
          count = {S.on('p3', 18) ? 4 : 3}
        </div>
      </In>
      {lab(BX.x + BX.w / 2 + 110, 900, 'p3', 'a variable it changes', 360)}
      {tick(BX.x, 440, 'p1')}{tick(BX.x + BX.w, 440, 'p1')}{tick(BX.x, 580, 'p2')}{tick(BX.x + BX.w, 580, 'p2')}{tick(BX.x + BX.w / 2, BX.y + BX.h, 'p3', true)}
      {S.on('impl') ? (
        <>
          <div style={{position: 'absolute', left: BX.x + 50, top: 700, width: 200, height: 16, borderRadius: 8, background: rgba(C.slate, 0.55 * impl + 0.22)}} />
          <Svg><Arrow x1={260} y1={760} x2={lerp(260, BX.x - 10, impl)} y2={760} at="impl" color={C.red} w={6} head={false} /></Svg>
          {impl >= 1 ? <div style={{position: 'absolute', left: BX.x - 40, top: 734, fontFamily: FONT, fontSize: 46, fontWeight: 900, color: C.red}}>✕</div> : null}
          <In at="impl" d={14} x={100} y={800} w={560}><T s={28} w={700} c={C.slate}>implementation: reachable only from inside</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 Three constructs
export const S0102: React.FC = () => {
  const S = useS();
  const sortIn = S.sp('proc', 50);
  const br = S.ease('mod', 24, 10);
  const btn = (t: string, k: number, extra?: React.CSSProperties) => (
    <div key={k} style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 78, height: 64, padding: '0 14px', marginRight: 12, borderRadius: 10, background: '#1b2444', border: `2px solid ${rgba(C.slate, 0.6)}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, ...extra}}>{t}</div>
  );
  const AX = 1290, AW = 500, AY = 470;
  const objs = [{a: 0.02, b: 0.3}, {a: 0.08, b: 0.75}, {a: 0.25, b: 0.55}, {a: 0.4, b: 1.2}, {a: 0.6, b: 0.9}];
  const cp = S.lin('cls', Math.max(60, S.dur - S.at('cls')));
  return (
    <>
      {/* procedures: a toolbar of built-ins gains a button */}
      <In at="proc" x={100} y={290} w={560}>
        <div style={{display: 'flex', alignItems: 'center', padding: 16, borderRadius: 16, background: rgba(C.panel, 0.9), border: `2px solid ${C.line}`}}>
          {btn('+', 0)}{btn(':=', 1)}{btn('read', 2)}
          {S.on('proc', 50) ? btn('sort', 3, {border: `3px solid ${C.blue}`, color: C.blue, transform: `scale(${0.6 + 0.4 * sortIn})`, opacity: Math.min(1, sortIn * 1.5)}) : null}
        </div>
      </In>
      {S.on('proc', 50) ? <Illus x={470} y={385} /> : null}
      <In at="proc" d={20} x={100} y={440} w={560}><T s={30} w={800} c={C.blue}>Procedures</T><T s={24} w={500} c={C.dim}>extend the built-in operators and actions</T></In>
      {/* modules: a bracket closes round declarations */}
      <In at="mod" x={720} y={270} w={440} h={160}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}}>
          {[260, 320, 200, 300, 240].map((w, i) => <div key={i} style={{position: 'absolute', left: 50, top: 16 + i * 27, width: w, height: 12, borderRadius: 6, background: i >= 1 && i <= 3 ? rgba(C.teal, 0.55) : rgba(C.slate, 0.3)}} />)}
          <div style={{position: 'absolute', left: 30 - (1 - br) * 20, top: 40, width: 14, height: 80, border: `4px solid ${C.teal}`, borderRight: 'none', borderRadius: '6px 0 0 6px', opacity: br}} />
          <div style={{position: 'absolute', left: 384 + (1 - br) * 20, top: 40, width: 14, height: 80, border: `4px solid ${C.teal}`, borderLeft: 'none', borderRadius: '0 6px 6px 0', opacity: br}} />
        </div>
      </In>
      <In at="mod" d={20} x={720} y={440} w={460}><T s={30} w={800} c={C.teal}>Modules</T><T s={24} w={500} c={C.dim}>group declarations in the program text</T></In>
      {/* classes: objects come and go along a time axis */}
      <In at="cls" x={AX} y={290} w={AW}><T s={28} w={700} c={CLS} style={{fontFamily: MONO}}>class Stack</T></In>
      {S.on('cls') ? (
        <>
          <Svg><Arrow x1={AX} y1={AY} x2={AX + AW} y2={AY} at="cls" color={C.dim} w={4} /></Svg>
          <div style={{position: 'absolute', left: AX + AW - 60, top: AY + 10, fontFamily: FONT, fontSize: 22, color: C.dim}}>time</div>
          {objs.map((o, i) => {
            const alive = cp >= o.a && cp <= o.b;
            return <div key={i} style={{position: 'absolute', left: AX + 20 + i * 92, top: AY - 100 + (i % 2) * 30, width: 54, height: 54, borderRadius: 27, background: rgba(CLS, 0.35), border: `3px solid ${CLS}`, opacity: alive ? 1 : cp > o.b ? 0.12 : 0, transform: `scale(${alive ? 1 : 0.6})`}} />;
          })}
        </>
      ) : null}
      <In at="cls" d={20} x={AX} y={500} w={AW}><T s={30} w={800} c={CLS}>Classes</T><T s={24} w={500} c={C.dim}>new types; objects created and destroyed at run time</T></In>
      {/* working together */}
      <In at="together" x={100} y={620} w={1720}><T s={28} w={600} c={C.dim}>{'→ '}<span style={{color: C.blue}}>procedures</span> implement the operations of a <span style={{color: C.teal}}>module</span> or a <span style={{color: CLS}}>class</span></T></In>
      <In at="together" d={40} x={100} y={672} w={1720}><T s={28} w={600} c={C.dim}>{'→ '}<span style={{color: C.teal}}>modules</span> can partition a program that uses <span style={{color: CLS}}>classes</span></T></In>
      {/* the examples: Pascal units, and C++ as a graft */}
      <In at="graft" x={360} y={820} w={420} h={110}>
        <div style={{height: '100%', borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800}}>Pascal + <span style={{fontFamily: MONO, color: C.teal, marginLeft: 12}}>unit</span></div>
      </In>
      {S.on('graft') ? <Graft x={960} y={640} g={S.ease('graft', 40, 12)} scale={0.95} /> : null}
      <In at="graft" d={50} x={1240} y={840} w={600}><T s={34} w={800} c={C.text}>C++</T><T s={24} w={500} c={C.dim}>C, with the class construct of Simula 67 grafted on</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0201 Design with procedures
const PROG = ['read(ch);', 'while ch = \' \' do read(ch);', 'first := ch;', 'read(ch);', 'while ch = \' \' do read(ch);', 'second := ch;'];
const DUP = [0, 1, 3, 4];
export const S0201: React.FC = () => {
  const S = useS();
  const fold = S.ease('fold', 26);
  const open = S.ease('reopen', 22);
  const dup = S.lin('dup', 10);
  const LX = 160, LY = 300, LW = 1000, LH = 54, s = 32;
  // after folding: the procedure line on top, then the program with one-line calls
  const after = ['skipblanks;', 'first := ch;', 'skipblanks;', 'second := ch;'];
  const body2 = ['begin', '  repeat read(ch) until ch <> \' \'', 'end;'];
  const gut = (y: number, ch: string, c = C.dim) => <div style={{position: 'absolute', left: LX + 14, top: y, fontFamily: MONO, fontSize: 30, color: c}}>{ch}</div>;
  const line = (y: number, t: string, o: number, bg?: string, c: string = C.text, k?: React.Key) => (
    <div key={k} style={{position: 'absolute', left: LX + 70, top: y, width: LW - 100, height: LH, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: s, color: c, opacity: o, background: bg, borderRadius: 6, paddingLeft: 10, whiteSpace: 'pre'}}>{t}</div>
  );
  const kw = (t: string) => t; // plain: keywords stay readable without colouring tricks
  return (
    <>
      <H color={C.blue}>Design with procedures</H>
      <In at="listing" x={LX} y={LY - 20} w={LW} h={520}>
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`}}>
          <div style={{position: 'absolute', left: 60, top: 0, bottom: 0, width: 2, background: rgba(C.line, 0.9)}} />
        </div>
      </In>
      {S.on('listing') ? <Illus x={LX + LW - 170} y={LY - 70} /> : null}
      {/* before folding */}
      {fold < 1 && S.on('listing') ? PROG.map((t, i) => line(LY + i * LH, kw(t), Math.max(0, 1 - 2.5 * fold) * S.lin('listing', 10, 4 + i * 3), DUP.includes(i) ? rgba(C.gold, 0.18 * dup) : undefined, C.text, i)) : null}
      {/* after folding */}
      {fold > 0 ? (
        <>
          {gut(LY + 4, open > 0.5 ? '▾' : '▸', C.blue)}
          {line(LY, 'procedure skipblanks;' + (open > 0.5 ? '' : '  …'), fold, rgba(C.blue, 0.12), C.blue, 'p')}
          {open > 0 ? body2.map((t, i) => line(LY + (i + 1) * LH, t, open, rgba(C.green, 0.08), C.text, 'b' + i)) : null}
          {after.map((t, i) => line(LY + (1.6 + i + open * 3) * LH, t, fold, t === 'skipblanks;' ? rgba(C.gold, 0.12) : undefined, t === 'skipblanks;' ? C.gold : C.text, 'a' + i))}
        </>
      ) : null}
      {/* captions on the right */}
      <In at="listing" d={30} x={1220} y={320} w={600}><T s={28} w={800} c={C.blue}>behavior</T><T s={26} w={500} c={C.dim}>a procedure for what it does</T></In>
      <In at="dup" x={1220} y={450} w={600}><T s={26} w={600} c={C.gold}>duplicated code: another candidate</T></In>
      <In at="fold" x={1220} y={560} w={600}><T s={28} w={800} c={C.blue}>implementation</T><T s={26} w={500} c={C.dim}>the details, folded into the body</T></In>
      <In at="reopen" d={14} x={1220} y={700} w={600}><T s={26} w={600} c={C.green}>body rewritten: a different loop</T><T s={26} w={600} c={C.gold}>the calls are untouched</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0202 An expression evaluator
const SW = 78; // width of one piece of type
export const S0202: React.FC = () => {
  const S = useS();
  const X0 = (1920 - EXPR.length * SW) / 2, Y0 = 300;
  const scanDur = Math.min(200, S.at('parse') - S.at('scan') - 20);
  const per = scanDur / TOKENS.length;
  const slit = S.lin('scan', scanDur);
  const span = S.at('floor') - S.at('parse');
  const c1 = S.ease('parse', 20, Math.round(span * 0.45)), c2 = S.ease('parse', 20, Math.round(span * 0.78));
  const floor = S.ease('floor', 30);
  const CHX = (i: number) => 120 + i * 214; // chip row
  const tokOf = (ci: number) => TOKENS.findIndex(t => ci >= t.i && ci < t.i + t.n);
  const upper = 1 - floor;
  // tree layout
  const TX = 960, TY = 600;
  const node = (x: number, y: number, t: string, c: string, o: number, big = false) => (
    <div style={{position: 'absolute', left: x - 60, top: y - 34, width: 120, height: 68, borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: big ? 44 : t.length === 1 && !/\d/.test(t) ? 46 : 32, fontWeight: 700, color: C.text, opacity: o}}>{t}</div>
  );
  const treeO = S.lin('parse', 14) * upper;
  return (
    <>
      {/* the characters, as loose type */}
      {S.on('chars') && upper > 0 ? EXPR.split('').map((ch, i) => {
        const ti = tokOf(i);
        const fused = S.on('scan', Math.round(per * (ti + 0.6)));
        return (
          <div key={i} style={{position: 'absolute', left: X0 + i * SW + 4, top: Y0, width: SW - 8, height: 96, borderRadius: 6, background: fused ? rgba(TOK, 0.12) : '#1b2444', border: `2px solid ${fused ? rgba(TOK, 0.6) : rgba(C.slate, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text, opacity: S.lin('chars', 10, i * 2) * upper * (S.on('parse') ? 0.45 : 1)}}>{ch}</div>
        );
      }) : null}
      {/* slugs: a frame binding each token's characters */}
      {S.on('scan') && upper > 0 ? TOKENS.map((t, k) => S.on('scan', Math.round(per * (k + 0.6))) ? (
        <div key={k} style={{position: 'absolute', left: X0 + t.i * SW - 2, top: Y0 - 6, width: t.n * SW + 4, height: 108, borderRadius: 10, border: `4px solid ${TOK}`, opacity: S.lin('scan', 6, Math.round(per * (k + 0.6))) * upper * (S.on('parse') ? 0.45 : 1)}} />
      ) : null) : null}
      {/* the scanner's reading slit */}
      {S.on('scan') && slit < 1 ? (
        <div style={{position: 'absolute', left: X0 + slit * EXPR.length * SW - 10, top: Y0 - 26, width: 20, height: 150, borderRadius: 10, background: rgba(C.teal, 0.35), border: `3px solid ${C.teal}`}} />
      ) : null}
      <In at="scan" x={X0} y={Y0 - 70} w={600} out="parse"><T s={26} w={800} c={C.teal}>scanning: characters → tokens</T></In>
      {/* the token chips drop to a second row */}
      {upper > 0 ? TOKENS.map((t, k) => {
        const at = Math.round(per * (k + 0.6)) + 6;
        if (!S.on('scan', at)) return null;
        const p = S.sp('scan', at);
        const sx = X0 + t.i * SW, ex = CHX(k);
        return <TokenChip key={k} x={lerp(sx, ex, p)} y={lerp(Y0, 450, p)} k={t.k} v={t.v} s={26} o={upper * (S.on('parse') ? 1 - 0.55 * S.lin('parse', 12) : 1)} />;
      }) : null}
      {/* parsing: the shape the parser sees, then the values */}
      {S.on('parse') && upper > 0 ? (
        <>
          <In at="parse" x={100} y={560} w={600}><T s={26} w={800} c={C.blue}>parsing: structure → value</T></In>
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: treeO}}>
            {c2 < 1 ? <line x1={TX} y1={TY} x2={TX - 200} y2={TY + 130} stroke={C.line} strokeWidth={5} /> : null}
            {c2 < 1 ? <line x1={TX} y1={TY} x2={TX + 200} y2={TY + 130} stroke={C.line} strokeWidth={5} /> : null}
            {c1 < 1 ? <line x1={TX - 200} y1={TY + 130} x2={TX - 330} y2={TY + 260} stroke={C.line} strokeWidth={5} opacity={1 - c1} /> : null}
            {c1 < 1 ? <line x1={TX - 200} y1={TY + 130} x2={TX - 70} y2={TY + 260} stroke={C.line} strokeWidth={5} opacity={1 - c1} /> : null}
          </svg>
          {c2 < 1 ? node(TX, TY, '×', C.blue, treeO * (1 - c2)) : null}
          {c2 < 1 ? node(TX + 200, TY + 130, '2', TOK, treeO * (1 - c2)) : null}
          {c1 < 1 ? node(TX - 200, TY + 130, '−', C.blue, treeO * (1 - c1)) : null}
          {c1 < 1 ? node(lerp(TX - 330, TX - 200, c1), lerp(TY + 260, TY + 130, c1), '512', TOK, treeO * (1 - c1)) : null}
          {c1 < 1 ? node(lerp(TX - 70, TX - 200, c1), lerp(TY + 260, TY + 130, c1), '487', TOK, treeO * (1 - c1)) : null}
          {c1 > 0 && c2 < 1 ? node(lerp(TX - 200, TX, c2), lerp(TY + 130, TY, c2), '25', C.gold, treeO * c1 * (1 - c2)) : null}
          {c2 > 0 ? node(TX, TY, '50', C.green, treeO * c2, true) : null}
        </>
      ) : null}
      {/* the floor: scan and expr, with the data lying between them */}
      {floor > 0 ? (
        <>
          <div style={{position: 'absolute', left: 260, top: 420, width: 400, height: 150, opacity: floor, borderRadius: 20, border: `3px solid ${CALL}`, background: rgba(CALL, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700}}>scan<div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontWeight: 500}}>forms the next token</div></div>
          <div style={{position: 'absolute', left: 1260, top: 420, width: 400, height: 150, opacity: floor, borderRadius: 20, border: `3px solid ${CALL}`, background: rgba(CALL, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700}}>expr<div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontWeight: 500}}>parses and evaluates</div></div>
          <div style={{position: 'absolute', left: 160, top: 800, width: 1600, height: 6, borderRadius: 3, background: C.line, opacity: floor}} />
          {EXPR.split('').map((ch, i) => (
            <div key={i} style={{position: 'absolute', left: 560 + i * 56 + (i % 3) * 6, top: 732 + (i % 2) * 4, width: 48, height: 64, borderRadius: 5, background: '#1b2444', border: `2px solid ${rgba(C.slate, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text, opacity: floor, transform: `rotate(${((i * 37) % 11) - 5}deg)`}}>{ch}</div>
          ))}
          {TOKENS.slice(0, 5).map((t, k) => <TokenChip key={k} x={[140, 280, 430, 1300, 1480][k]} y={[728, 712, 730, 712, 728][k]} k={t.k} v={t.v} s={22} o={floor} />)}
          <Foot at="floor" d={40} y={850} s={34} c={C.gold}>the data is out in the open</Foot>
        </>
      ) : null}
    </>
  );
};
