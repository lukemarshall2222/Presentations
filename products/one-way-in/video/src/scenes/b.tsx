// Chapters 2 and 3: a first invariant; one way in, one way out.
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {P, Code, codeY, kw, nm, as_, Token, Pin, Chips, INPUT, runUniq, stepAt, Fx, Illus, VarBox, lerp, clamp01, Diamond, FBox, Dot, FPath, along, CLine} from '../motifs';
import {UNIQ_LINES, IN0, USTEPS} from './a';

// ---------------------------------------------------------------- S0201 Runs
export const S0201: React.FC = () => {
  const S = useS();
  const runs = Math.floor(S.lin('runs', 40) * 5 + 0.001);
  // the first run plays slowly, the rest fast
  const firstEnd = USTEPS.findIndex(st => st.line === 4) + 1;
  const h0 = S.at('head');
  const slow = 22, fast = 7;
  const idx = S.f < h0 ? -1 : (S.f - h0) < firstEnd * slow ? Math.floor((S.f - h0) / slow) : Math.min(USTEPS.length - 1, firstEnd + Math.floor((S.f - h0 - firstEnd * slow) / fast));
  const st = idx >= 0 ? USTEPS[idx] : null;
  const last = st ? st.pos - 1 : -1;
  const over = st && st.line === 3 && st.next !== st.x ? last : -1;
  const cell = 96, x0 = 360;
  return (
    <>
      <H color={C.teal}>Runs</H>
      <In at="chips" x={0} y={0} w={1920} h={1080} from="fade">
        <Chips x={x0} y={330} vals={[...INPUT, 0]} cell={cell} runs={runs} s={44} hi={{...(last >= 0 ? {[last]: P.ctl} : {}), ...(over >= 0 ? {[over]: C.red} : {})}} dim={i => (i === 9 ? 0.5 : 1)} />
        <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 160, top: 352, letterSpacing: 2, textTransform: 'uppercase'}}>input</T>
      </In>
      {last >= 0 ? <div style={{position: 'absolute', left: x0 + last * cell + 30, top: 270, fontFamily: FONT, fontSize: 40, color: P.ctl}}>▼</div> : null}
      {over >= 0 ? <T s={26} w={800} c={C.red} style={{position: 'absolute', left: x0 + over * cell - 20, top: 440, whiteSpace: 'nowrap'}}>one too far</T> : null}
      <In at="head" x={160} y={560} w={1600}>
        <div style={{display: 'flex', gap: 40, fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.text}}>
          <span>read <i>x</i></span><span style={{color: C.dim}}>→</span><span>write <i>x</i></span><span style={{color: C.dim}}>→</span><span>skip its duplicates</span>
        </div>
      </In>
      {st ? (
        <>
          <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 160, top: 700, letterSpacing: 2, textTransform: 'uppercase'}}>output</T>
          <Chips x={x0} y={680} vals={st.out} cell={cell} s={44} />
        </>
      ) : null}
      <Foot at="rest" y={900} s={32} c={C.text}>Only by reading one too far do we know a run has ended. That element starts the next run.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Start from the invariant
const CX = 100, CY = 330, CLH = 56;
export const S0202: React.FC = () => {
  const S = useS();
  const per = 9;
  const i = stepAt(S.f, S.at('hits'), per, USTEPS.length);
  const st = i >= 0 ? USTEPS[i] : null;
  const hits = USTEPS.slice(0, i + 1).filter(s => s.line === 2).length;
  const atPin = st && st.line === 2;
  const pinX = 820, pinY = codeY(CY, 2, CLH);
  const xi = st && st.x !== null ? st.pos - 1 : -1;
  const dotX = (k: number) => 1030 + k * 150;
  void dotX;
  const second = S.on('next');
  return (
    <>
      <H color={C.teal}>Start from the invariant</H>
      <In at="code" x={0} y={0} w={1920} h={1080} from="fade">
        <Code x={CX} y={CY} w={700} lines={UNIQ_LINES} lh={CLH} s={30} active={st ? st.line : -1} />
      </In>
      {st ? <Token x={CX - 26} y={codeY(CY, st.line, CLH)} /> : null}
      {S.on('pin') ? <Pin x={pinX} y={pinY} t={<>here, x is the first element of a run</>} flash={atPin ? 1 : 0} s={Math.min(1, S.sp('pin'))} /> : null}
      {second ? <Pin x={pinX} y={codeY(CY, 3, CLH) + 26} t={<>here, we have read one too many</>} flash={0} s={Math.min(1, S.sp('next'))} /> : null}
      {S.on('hits') ? (
        <>
          <Chips x={1000} y={730} vals={IN0} cell={76} s={34} hi={xi >= 0 ? {[xi]: atPin ? C.green : P.ctl} : {}} />
          <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 1000, top: 695, letterSpacing: 2, textTransform: 'uppercase'}}>input · x highlighted</T>
          <T s={30} w={800} c={C.green} style={{position: 'absolute', left: 1000, top: 630}}>pin reached: {hits} {hits === 1 ? 'time' : 'times'}, true every time</T>
        </>
      ) : null}
      {S.on('fan') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2, 3, 4].map(k => <line key={k} x1={pinX + 4} y1={pinY + 4} x2={dotX(k)} y2={880} stroke={rgba(C.teal, 0.6)} strokeWidth={2.5} opacity={S.lin('fan', 10, k * 5)} />)}
            <line x1={980} y1={880} x2={1700} y2={880} stroke={C.line} strokeWidth={4} />
          </svg>
          {[0, 1, 2, 3, 4].map(k => <div key={k} style={{position: 'absolute', left: dotX(k) - 12, top: 868, width: 24, height: 24, borderRadius: 24, background: C.green, opacity: S.lin('fan', 10, k * 5)}} />)}
          <T s={28} w={700} c={C.text} style={{position: 'absolute', left: 980, top: 910}}>one point in the text · five moments in the computation</T>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0301 What "evident" means
const D = {ex: 960, en: 270, e: 400, s1x: 760, s2x: 1160, sy: 570, jy: 690, ox: 960, oy: 760};
const PATH_T = `M${D.ex},${D.en} L${D.ex},${D.e} L${D.s1x},${D.e} L${D.s1x},${D.jy} L${D.ox},${D.jy} L${D.ox},${D.oy}`;
const PATH_F = `M${D.ex},${D.en} L${D.ex},${D.e} L${D.s2x},${D.e} L${D.s2x},${D.jy} L${D.ox},${D.jy} L${D.ox},${D.oy}`;
export const IfDiagram: React.FC<{p?: number}> = ({p = 1}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: p}}>
      <FPath d={`M${D.ex},${D.en} L${D.ex},${D.e - 56}`} />
      <FPath d={`M${D.ex - 40},${D.e} L${D.s1x},${D.e} L${D.s1x},${D.sy - 32}`} />
      <FPath d={`M${D.ex + 40},${D.e} L${D.s2x},${D.e} L${D.s2x},${D.sy - 32}`} />
      <FPath d={`M${D.s1x},${D.sy + 32} L${D.s1x},${D.jy} L${D.ox - 4},${D.jy}`} head={false} />
      <FPath d={`M${D.s2x},${D.sy + 32} L${D.s2x},${D.jy} L${D.ox + 4},${D.jy}`} head={false} />
      <FPath d={`M${D.ox},${D.jy} L${D.ox},${D.oy - 8}`} />
      <text x={D.s1x + 20} y={D.e - 14} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>true</text>
      <text x={D.s2x - 80} y={D.e - 14} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>false</text>
    </svg>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: p}}>
      <Dot x={D.ex} y={D.en} /><Dot x={D.ox} y={D.oy} />
      <Diamond x={D.ex} y={D.e} t="E" />
      <FBox x={D.s1x} y={D.sy} t="S₁" /><FBox x={D.s2x} y={D.sy} t="S₂" />
    </div>
  </>
);
export const S0301: React.FC = () => {
  const S = useS();
  const ut = S.lin('true', 60), uf = S.lin('false', 60);
  const tk = S.on('false') ? along(PATH_F, uf) : along(PATH_T, ut);
  const moving = (S.on('true') && ut < 1) || (S.on('false') && uf < 1);
  const fence = S.ease('fence', 24);
  const bounce = S.on('fence', 30) ? Math.min(1, (S.f - S.at('fence', 30)) / 24) : 0;
  const ax = bounce < 0.5 ? lerp(420, 618, bounce * 2) : lerp(618, 520, (bounce - 0.5) * 2);
  return (
    <>
      <H color={P.ctl} sub="single entry, single exit">What “evident” means</H>
      <In at="diagram" x={0} y={0} w={1920} h={1080} from="fade"><IfDiagram /></In>
      <In at="diagram" x={1360} y={440} w={520}><T s={30} w={700} c={C.dim} style={{fontFamily: MONO}}>{kw('if')} E {kw('then')} S₁ {kw('else')} S₂</T></In>
      {S.on('true') ? (
        <Fx w={1920} h={1080} effects={moving ? [lightTrail({direction: S.on('false') ? 0 : 0, distance: 60, intensity: 1.2, decay: 0.85, color: C.gold})] : []}>
          <Token x={tk.x} y={tk.y} s={1.2} />
        </Fx>
      ) : null}
      {fence > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${D.ex - 30},235 L620,235 L620,800 L${D.ex - 30},800 M${D.ex + 30},800 L1300,800 L1300,235 L${D.ex + 30},235`} fill="none" stroke={rgba(C.text, 0.8)} strokeWidth={4} strokeDasharray="14 8" opacity={fence} />
          <text x={D.ex} y={226} textAnchor="middle" fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={24} opacity={fence}>one way in</text>
          <text x={D.ex} y={834} textAnchor="middle" fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={24} opacity={fence}>one way out</text>
          {bounce > 0 ? <><line x1={300} y1={D.sy} x2={ax} y2={D.sy} stroke={C.red} strokeWidth={5} /><polygon points={`${ax},${D.sy - 12} ${ax + 22},${D.sy} ${ax},${D.sy + 12}`} fill={C.red} />{bounce >= 0.5 ? <text x={560} y={D.sy - 30} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={40}>✗</text> : null}</> : null}
        </svg>
      ) : null}
      <Foot at="fence" d={40} y={900} s={30}>Every Pascal statement has this shape, except the go-to.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Sequence and grouping
export const S0302: React.FC = () => {
  const S = useS();
  const t1 = S.at('swap', 30), t2 = S.at('swap', 70), t3 = S.at('swap', 110);
  const v = {x: S.f >= t2 + 14 ? 8 : 3, y: S.f >= t3 + 14 ? 3 : 8, temp: S.f >= t1 + 14 ? 3 : null};
  const fly = (t: number, from: number, to: number, val: number) => {
    const p = clamp01((S.f - t) / 14);
    if (p <= 0 || p >= 1) return null;
    return <div style={{position: 'absolute', left: lerp(from, to, p) + 50, top: 360 - 60 * Math.sin(Math.PI * p), fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.blue}}>{val}</div>;
  };
  const step = S.f >= t3 ? 2 : S.f >= t2 ? 1 : S.f >= t1 ? 0 : -1;
  const clamp = S.ease('clamp', 26);
  const tiles = ['temp := x', 'x := y', 'y := temp'];
  const emp = S.ease('empty', 20);
  const BX = {x: 360, y: 760, temp: 1160};
  return (
    <>
      <H color={C.blue}>Sequence and grouping</H>
      <In at="swap" x={0} y={0} w={1920} h={1080} from="fade">
        <VarBox x={BX.x} y={300} name="x" v={v.x} w={160} />
        <VarBox x={BX.y} y={300} name="y" v={v.y} w={160} />
        <VarBox x={BX.temp} y={300} name="temp" v={v.temp ?? ''} w={160} />
        <Illus x={1400} y={340} />
      </In>
      {fly(t1, BX.x, BX.temp, 3)}{fly(t2, BX.y, BX.x, 8)}{fly(t3, BX.temp, BX.y, 3)}
      {S.on('swap') ? tiles.map((t, i) => {
        const x0 = 330 + i * 400, x1 = 560 + i * 280;
        return (
          <div key={i} style={{position: 'absolute', left: lerp(x0, x1, clamp), top: 560, width: lerp(360, 260, clamp), height: 80, borderRadius: 14, background: rgba(i === step ? P.ctl : C.slate, 0.16), border: `3px solid ${i === step ? P.ctl : rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text}}>{t}</div>
        );
      }) : null}
      {clamp > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(160, 400, clamp), top: 545, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: P.kw, opacity: clamp}}>begin</div>
          <div style={{position: 'absolute', left: lerp(1560, 1420, clamp), top: 545, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: P.kw, opacity: clamp}}>end</div>
          <div style={{position: 'absolute', left: 380, top: 530, width: 1140, height: 140, borderRadius: 22, border: `3px solid ${rgba(C.green, clamp)}`}} />
          <T s={28} w={700} c={C.green} style={{position: 'absolute', left: 380, top: 680, opacity: clamp}}>one compound statement: it fits wherever a statement fits</T>
        </>
      ) : null}
      {S.on('empty') ? (
        <div style={{position: 'absolute', left: 760, top: 780, display: 'flex', alignItems: 'center', gap: lerp(160, 18, emp), fontFamily: MONO, fontWeight: 800, fontSize: 40, color: P.kw, padding: '10px 20px', borderRadius: 16, border: `3px solid ${rgba(C.green, emp)}`}}>
          <span>begin</span><span>end</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 / S0304 the leap-year chute
type Gate = {t: string; m: number; yes: string};
const RULE: Gate[] = [{t: 'mod 400 = 0', m: 400, yes: 'leap'}, {t: 'mod 100 = 0', m: 100, yes: 'not leap'}, {t: 'mod 4 = 0', m: 4, yes: 'leap'}];
const WRONG: Gate[] = [{t: 'mod 4 = 0', m: 4, yes: 'leap'}, {t: 'mod 100 = 0', m: 100, yes: 'not leap'}, {t: 'mod 400 = 0', m: 400, yes: 'leap'}];
const GX = 1180, GY = [370, 510, 650], TOP = 250, BIN = 790;
/** Where a ball dropped at time t (frames since drop) is, and where it lands. */
const ballPos = (gates: Gate[], year: number, t: number) => {
  const k = gates.findIndex(g => year % g.m === 0);
  const stopY = k >= 0 ? GY[k] : BIN;
  const fall = 9 * (k >= 0 ? k + 1 : 4);
  if (t < fall) return {x: GX, y: lerp(TOP, stopY, t / fall), done: false, bin: k};
  const side = clamp01((t - fall) / 10);
  return {x: k >= 0 ? lerp(GX, GX + 300, side) : GX, y: stopY, done: side >= 1, bin: k};
};
const Chute: React.FC<{gates: Gate[]; o?: number}> = ({gates, o = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <div style={{position: 'absolute', left: GX - 50, top: TOP - 30, width: 100, height: BIN - TOP + 60, borderLeft: `4px solid ${C.slate}`, borderRight: `4px solid ${C.slate}`, borderRadius: '0 0 20px 20px'}} />
    {gates.map((g, i) => (
      <React.Fragment key={g.t + i}>
        <div style={{position: 'absolute', left: GX - 50, top: GY[i] + 36, width: 100, height: 6, background: P.ctl}} />
        <T s={28} w={800} style={{position: 'absolute', left: GX - 330, top: GY[i] + 16, width: 260, textAlign: 'right', fontFamily: MONO}}>{g.t}?</T>
        <div style={{position: 'absolute', left: GX + 230, top: GY[i] - 34, width: 170, height: 72, borderRadius: '0 0 16px 16px', border: `3px solid ${g.yes === 'leap' ? C.green : C.slate}`, borderTop: 'none', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, boxSizing: 'border-box'}}>
          <T s={22} w={800} c={g.yes === 'leap' ? C.green : C.slate}>{g.yes}</T>
        </div>
      </React.Fragment>
    ))}
    <T s={22} w={800} c={C.slate} center style={{position: 'absolute', left: GX - 80, top: BIN + 40, width: 160}}>not leap</T>
  </div>
);
const Ball: React.FC<{x: number; y: number; t: string; c?: string}> = ({x, y, t, c = C.blue}) => (
  <div style={{position: 'absolute', left: x - 50, top: y - 30, width: 100, height: 60, borderRadius: 30, background: `radial-gradient(circle at 35% 30%, ${rgba('#ffffff', 0.5)}, ${c})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.bg, boxShadow: '0 8px 16px rgba(0,0,0,0.5)'}}>{t}</div>
);
const NESTED: CLine[] = [
  {t: <>{kw('if')} c₁ {kw('then')}</>},
  {t: <>{kw('if')} c₂ {kw('then')}</>, ind: 1},
  {t: <>{kw('if')} c₃ {kw('then')} S₁</>, ind: 2},
  {t: <>{kw('else')} S₂</>, ind: 2},
  {t: <>{kw('else')} S₃</>, ind: 1},
  {t: <>{kw('else')} S₄</>},
];
const FLAT: CLine[] = [
  {t: <>{kw('if')} year mod 400 = 0 {kw('then')} leap := true</>},
  {t: <>{kw('else if')} year mod 100 = 0 {kw('then')} leap := false</>},
  {t: <>{kw('else if')} year mod 4 = 0 {kw('then')} leap := true</>},
  {t: <>{kw('else')} leap := false</>},
];
export const S0303: React.FC = () => {
  const S = useS();
  const flat = S.ease('flat', 24);
  const ch = S.on('chute');
  const t = S.f - S.at('drop', 10);
  const b = ballPos(RULE, 1756, t);
  return (
    <>
      <H color={P.ctl}>Conditionals</H>
      <In at="nest" x={0} y={0} w={1920} h={1080} from="fade" out="chute">
        <Code x={160} y={290} w={600} lines={NESTED} lh={50} s={30} title="nested in then parts" o={1 - 0.6 * flat} />
        {flat > 0 ? <T s={60} w={800} c={C.dim} style={{position: 'absolute', left: 800, top: 400, opacity: flat}}>→</T> : null}
        {flat > 0 ? <Code x={900} y={290} w={880} lines={FLAT} lh={50} s={28} title="chained: else if" o={flat} color={C.green} /> : null}
      </In>
      {ch ? (
        <>
          <Code x={100} y={290} w={760} lines={FLAT} lh={50} s={24} title="the leap-year rule (Gregorian)" color={C.green} />
          <Chute gates={RULE} o={S.lin('chute', 12)} />
          <Ball x={S.on('drop', 10) ? b.x : GX} y={S.on('drop', 10) ? b.y : TOP - 60} t="1756" />
        </>
      ) : null}
      {S.on('drop', 60) ? <T s={30} w={800} c={C.green} style={{position: 'absolute', left: 100, top: 600}}>1756: caught by the third test, a leap year</T> : null}
    </>
  );
};
export const S0304: React.FC = () => {
  const S = useS();
  const sw = S.on('swap');
  const gates = sw ? WRONG : RULE;
  const b2000 = ballPos(RULE, 2000, S.f - S.at('a2000', 6));
  const b1900 = ballPos(RULE, 1900, S.f - S.at('a1900', 6));
  const bw = ballPos(WRONG, 1900, S.f - S.at('swap', 40));
  const swapT = S.ease('swap', 30);
  return (
    <>
      <H color={C.amber}>Leap or not?</H>
      <In at="q" x={100} y={300} w={760}>
        <T s={30} w={700} lh={1.5}>Divisible by 400: <b style={{color: C.green}}>leap</b>.<br />Else by 100: <b>not leap</b>.<br />Else by 4: <b style={{color: C.green}}>leap</b>.<br />Else: <b>not leap</b>.</T>
      </In>
      <Ring x={480} y={720} />
      <In at="q" x={0} y={0} w={1920} h={1080} from="fade">
        <Chute gates={gates} o={sw ? Math.max(0.2, Math.abs(1 - 2 * swapT)) : 1} />
      </In>
      {!sw ? (
        <>
          <Ball x={S.on('a2000', 6) ? b2000.x : GX - 60} y={S.on('a2000', 6) ? b2000.y : TOP - 70} t="2000" c={C.blue} />
          <Ball x={S.on('a1900', 6) ? b1900.x : GX + 60} y={S.on('a1900', 6) ? b1900.y : TOP - 70} t="1900" c={C.violet} />
        </>
      ) : (
        <>
          {S.on('swap', 40) ? <Ball x={bw.x} y={bw.y} t="1900" c={C.violet} /> : <Ball x={GX + 60} y={TOP - 70} t="1900" c={C.violet} />}
          {bw.done ? <T s={64} w={800} c={C.red} style={{position: 'absolute', left: GX + 420, top: GY[0] - 50}}>✗</T> : null}
        </>
      )}
      {S.on('a2000', 40) && !sw ? <T s={28} w={800} c={C.green} style={{position: 'absolute', left: 100, top: 560}}>2000 ÷ 400 ✓ → leap</T> : null}
      {S.on('a1900', 40) && !sw ? <T s={28} w={800} c={C.text} style={{position: 'absolute', left: 100, top: 610}}>1900 ÷ 100 ✓ (not ÷ 400) → not leap</T> : null}
      <Foot at="swap" d={50} y={930} s={32}>The order of the tests is the rule.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0305 While and repeat
const Track: React.FC<{cx: number; label: string; check: 'entry' | 'end'; laps: number; token: {x: number; y: number} | null}> = ({cx, label, check, laps, token}) => {
  const cy = 470, r = 140;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={rgba(C.slate, 0.6)} strokeWidth={10} />
        <line x1={cx - r - 200} y1={cy} x2={cx - r} y2={cy} stroke={rgba(C.slate, 0.6)} strokeWidth={10} />
        <line x1={check === 'entry' ? cx - r - 110 : cx - r} y1={cy} x2={check === 'entry' ? cx - r - 110 : cx - r} y2={cy + 200} stroke={rgba(C.slate, 0.6)} strokeWidth={10} />
        {check === 'entry'
          ? <rect x={cx - r - 90} y={cy - 40} width={14} height={80} rx={6} fill={P.ctl} />
          : <rect x={cx + r * Math.cos(Math.PI * 0.82) - 40} y={cy + r * Math.sin(Math.PI * 0.82) - 7} width={80} height={14} rx={6} fill={P.ctl} transform={`rotate(${0.82 * 180 - 90} ${cx + r * Math.cos(Math.PI * 0.82)} ${cy + r * Math.sin(Math.PI * 0.82)})`} />}
      </svg>
      <T s={30} w={800} c={C.text} center style={{position: 'absolute', left: cx - 200, top: 240, width: 400}}>{label}</T>
      <T s={24} w={700} c={P.ctl} center style={{position: 'absolute', left: cx - 200, top: 280, width: 400}}>{check === 'entry' ? 'test at the entrance' : 'test at the end of the lap'}</T>
      <T s={28} w={800} c={C.green} center style={{position: 'absolute', left: cx - 100, top: cy - 20, width: 200}}>laps: {laps}</T>
      {token ? <Token x={token.x} y={token.y} s={1.2} /> : null}
    </>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  const r = 140, cy = 470;
  const u = S.lin('zero', 70);
  // while: come in from the left, hit the test at the entrance, drop out
  const wx = 560, rx = 1360;
  const wTok = S.on('zero') ? (u < 0.4 ? {x: lerp(wx - r - 200, wx - r - 110, u / 0.4), y: cy} : {x: wx - r - 110, y: lerp(cy, cy + 200, (u - 0.4) / 0.6)}) : null;
  // repeat: come in, go round once, then the test, then drop out
  const rTok = S.on('zero') ? (u < 0.2 ? {x: lerp(rx - r - 200, rx - r, u / 0.2), y: cy} : u < 0.8 ? {x: rx + r * Math.cos(Math.PI + 2 * Math.PI * (u - 0.2) / 0.6), y: cy + r * Math.sin(Math.PI + 2 * Math.PI * (u - 0.2) / 0.6)} : {x: rx - r, y: lerp(cy, cy + 200, (u - 0.8) / 0.2)}) : null;
  const prog = S.on('prog');
  const per = Math.max(3, Math.min(7, (S.dur - S.at('run', 10) - 24) / USTEPS.length));
  const i = stepAt(S.f, S.at('run', 10), per, USTEPS.length);
  const st = i >= 0 ? USTEPS[i] : null;
  return (
    <>
      <H color={P.ctl}>While and repeat</H>
      <In at="tracks" x={0} y={0} w={1920} h={1080} from="fade" out="prog">
        <Track cx={wx} label="while E do S" check="entry" laps={0} token={wTok} />
        <Track cx={rx} label="repeat S until E" check="end" laps={S.on('zero') && u > 0.8 ? 1 : 0} token={rTok} />
        {S.on('zero') ? <T s={26} w={700} c={C.dim} center style={{position: 'absolute', left: 0, right: 0, top: 720}}>condition already settled: while runs zero times, repeat runs once</T> : null}
      </In>
      <In at="eq" x={160} y={790} w={1600} out="prog">
        <T s={30} w={700} mono>{kw('repeat')} S {kw('until')} E  =  S; {kw('while not')} E {kw('do')} S</T>
        <T s={30} w={700} mono style={{marginTop: 8}}>{kw('while')} E {kw('do')} S  =  {kw('if')} E {kw('then repeat')} S {kw('until not')} E</T>
      </In>
      {prog ? (
        <>
          <Code x={160} y={300} w={820} lines={UNIQ_LINES} lh={56} s={30} active={st ? st.line : -1} title="the complete program" />
          {st ? <Token x={134} y={codeY(300, st.line, 56, true)} /> : null}
          <div style={{position: 'absolute', left: 1100, top: 300, width: 600, padding: '18px 26px', borderRadius: 18, background: '#070b16', border: `2px solid ${C.line}`}}>
            <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>watch</T>
            <div style={{display: 'flex', gap: 60, marginTop: 10, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>
              <span>x = <span style={{color: C.blue}}>{st?.x ?? '–'}</span></span>
              <span>next = <span style={{color: C.blue}}>{st?.next ?? '–'}</span></span>
            </div>
          </div>
          <Chips x={160} y={780} vals={IN0} cell={70} s={32} dim={k => (st && k < st.pos ? 0.3 : 1)} />
          <T s={22} w={800} c={C.dim} style={{position: 'absolute', left: 160, top: 745, letterSpacing: 2, textTransform: 'uppercase'}}>input</T>
          {st ? <Chips x={1100} y={780} vals={st.out} cell={70} s={32} /> : null}
          <T s={22} w={800} c={C.dim} style={{position: 'absolute', left: 1100, top: 745, letterSpacing: 2, textTransform: 'uppercase'}}>output</T>
        </>
      ) : null}
    </>
  );
};
void runUniq; void as_; void Fx;
