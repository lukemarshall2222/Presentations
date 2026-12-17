// Chapters 4 and 5: brackets, pure update, function literals; old and at, the second pause, old that refers to nothing.
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {vibrance} from '@remotion/effects/vibrance';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, Ring, Arrow} from '../kit';
import {Lbl, Txt, Illus, ChipAt, Fx, Code, W, lerp, ReadingLine, RL, tokAt, tokXY, TOKS, LIT_IN, litF, LOOP_ROWS, type Tok} from './_shared';

const Box: React.FC<{c?: string; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({c = C.line, s = 40, children, style}) => (
  <div style={{display: 'inline-block', fontFamily: MONO, fontSize: s, color: C.text, padding: '6px 20px', borderRadius: 14, background: rgba(C.panel2, 0.95), border: `2.5px solid ${c}`, whiteSpace: 'pre', ...style}}>{children}</div>
);

// ---------------------------------------------------------------- S0401 Brackets mean what a library says
const Key: React.FC<{x: number; y: number; w: number; h: number; cap: string; legend?: string; lp?: number; children?: React.ReactNode}> = ({x, y, w, h, cap, legend, lp = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, color: C.text}}>
    <div style={{position: 'absolute', left: 0, top: 14, width: w, height: h - 14, borderRadius: 26, background: '#0d1226'}} />
    <div style={{position: 'absolute', left: 8, top: 0, width: w - 16, height: h - 22, borderRadius: 22, background: 'linear-gradient(180deg, #2a355e, #1b2444)', border: `2px solid ${C.line}`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>{cap}</div>
      {legend ? <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, opacity: lp, marginTop: 8}}>{legend}</div> : null}
      {children}
    </div>
  </div>
);
const Press: React.FC<{at: string; x: number; y: number; t: string}> = ({at, x, y, t}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const down = S.ease(at, 14), up = S.ease(at, 16, 22);
  return <div style={{position: 'absolute', left: x, top: y - 150 + 120 * down - 110 * up, opacity: 1 - up, padding: '10px 22px', borderRadius: 12, background: C.blue, color: C.bg, fontFamily: MONO, fontSize: 34, fontWeight: 700}}>{t}</div>;
};
export const S0401: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.gold}>Brackets mean what a library says</H>
      <In at="key" x={0} y={0} from="fade"><Key x={260} y={420} w={340} h={250} cap="[ ]" legend="get from array" lp={S.lin('arr', 10, 14)} /></In>
      <Press at="arr" x={340} y={400} t="array" />
      <Lbl at="arr" d={20} x={430} y={700} center s={44} mono>a[i]</Lbl>
      <Lbl at="arr" d={30} x={100} y={260} s={30} c={C.dim}>a library defines [ ] for its type: arrays, maps, sequences</Lbl>
      <In at="prime" x={0} y={0} from="fade"><Key x={760} y={420} w={360} h={250} cap="[ ]'" legend="get from sequence" lp={S.lin('prime', 10, 14)} /></In>
      <Press at="prime" x={860} y={400} t="seq" />
      <Lbl at="prime" d={20} x={940} y={700} center s={44} mono>s[i]'</Lbl>
      <Lbl at="prime" d={30} x={760} y={770} s={28} c={C.dim}>a prime tells two bracket meanings apart</Lbl>
      <In at="slice" x={0} y={0} from="pop">
        <Key x={1300} y={450} w={420} h={210} cap="a[i..j]">
          <div style={{display: 'flex', gap: 24, marginTop: 6, fontFamily: MONO, fontSize: 30, color: C.gold}}><span>a[i..]</span><span>a[..j]</span></div>
        </Key>
      </In>
      <Lbl at="slice" d={10} x={1510} y={700} center s={30} c={C.dim}>slices: two dots</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0402 In logic, an update makes a new value
const ARR = [4, 7, 1];
const Strip: React.FC<{x: number; y: number; vals: (number | string)[]; hi?: number; hp?: number; o?: number}> = ({x, y, vals, hi = -1, hp = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 8, opacity: o}}>
    {vals.map((v, i) => (
      <div key={i} style={{width: 120, height: 100, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700,
        color: C.text, background: i === hi ? rgba(C.gold, 0.15 + 0.3 * hp) : rgba(C.panel2, 0.95), border: `3px solid ${i === hi && hp > 0 ? C.gold : C.line}`}}>{v}</div>
    ))}
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const peel = S.ease('new', 26);
  const nine = S.ease('new', 12, 30);
  return (
    <>
      <H color={C.gold}>In logic, an update makes a new value</H>
      <Lbl at="strip" x={260} y={354} s={48} mono>a</Lbl>
      <In at="strip" x={340} y={330} from="fade"><Strip x={0} y={0} vals={ARR} /></In>
      {S.on('new') ? <>
        <div style={{position: 'absolute', left: 340 + 60 * peel, top: 330 + 170 * peel, transform: `rotate(${(1 - peel) * -4}deg)`, transformOrigin: '0 0', filter: `drop-shadow(0 ${16 * peel}px 18px rgba(0,0,0,0.5))`}}>
          <Strip x={0} y={0} vals={ARR.map((v, i) => (i === 1 && nine > 0.5 ? 9 : v))} hi={1} hp={nine} />
        </div>
        <Lbl at="new" d={36} x={830} y={520} s={44} mono c={C.gold}>{'a[1 <- 9]'}</Lbl>
        <Lbl at="new" d={44} x={830} y={576} s={28} c={C.dim}>a new collection, equal to a except at 1</Lbl>
        <Lbl at="new" d={44} x={790} y={358} s={28} c={C.dim}>a: unchanged</Lbl>
      </> : null}
      <In at="prog" x={340} y={720} from="up">
        <Box s={44} c={S.on('rej') ? W.invalid : C.line}>{'assert { a[1] <- 9 }'}</Box>
      </In>
      <Lbl at="prog" d={10} x={340} y={810} s={28} c={C.dim}>the in-place assignment: programs only</Lbl>
      <ChipAt at="rej" d={6} x={1000} y={730} kind="no" t="programs only" size={30} />
      <Illus x={1600} y={340} at="strip" />
    </>
  );
};

// ---------------------------------------------------------------- S0403 Function literals
const LIT = '[| 1 => "one"; 2 => "two"; _ => "many" |]';
const CHAIN = `fun x -> if x = 1 then "one"
         else if x = 2 then "two"
         else "many"`;
export const S0403: React.FC = () => {
  const S = useS();
  const ev = S.lin('means', 150, 4);
  const roll = (i: number) => S.ease('means', 18, 160 + i * 14);
  return (
    <>
      <H color={C.gold}>Function literals</H>
      <In at="lit" x={140} y={250} from="up"><Box s={44} c={C.gold}>{LIT}</Box></In>
      <Illus x={1520} y={262} at="lit" />
      {S.on('means') ? (
        <Fx x={140} y={360} w={980} h={230} effects={ev < 1 ? [evolve({progress: ev, direction: 'top', feather: 0.25})] : []}>
          <Code code={CHAIN} size={40} w={980} />
        </Fx>
      ) : null}
      {/* sample inputs roll through */}
      {LIT_IN.map((v, i) => {
        const p = roll(i);
        if (p <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 1220, top: 350 + i * 50, opacity: Math.min(1, p * 1.5), display: 'flex', alignItems: 'center', gap: 10, color: C.text}}>
            <span style={{fontFamily: MONO, fontSize: 36, color: W.num, minWidth: 44, textAlign: 'right'}}>{v}</span>
            <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>→</span>
            <span style={{fontFamily: MONO, fontSize: 32, color: W.str, transform: `translateX(${(1 - p) * -30}px)`}}>"{litF(v)}"</span>
          </div>
        );
      })}
      <In at="nodef" x={140} y={650} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20, color: C.text}}>
          <Box s={38}>[| 1 =&gt; "one"; <span style={{color: C.gold, textShadow: `0 0 16px ${C.gold}`}}>2 =&gt; "two"</span> |]</Box>
          <span style={{fontFamily: FONT, fontSize: 28, color: C.gold}}>last value = the default</span>
        </div>
      </In>
      <In at="list" x={140} y={770} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20, color: C.text}}>
          <Box s={38}>[| <K k={0} />"a"; <K k={1} />"b"; <K k={2} />"c" |]</Box>
          <span style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>keys 0, 1, 2 implied</span>
        </div>
      </In>
      <In at="empty" x={140} y={890} from="up"><Box s={38} c={W.invalid}>[| |]</Box></In>
      <ChipAt at="empty" d={10} x={360} y={896} kind="no" t="cannot be empty" size={28} />
    </>
  );
};
const K: React.FC<{k: number}> = ({k}) => <span style={{color: rgba(C.dim, 0.7), fontSize: 30}}>{k}=&gt;</span>;

// ---------------------------------------------------------------- S0501 old and at
const PAN = [{x: 160, t: 'on entry', v: 5}, {x: 760, t: 'at label L', v: 5}, {x: 1360, t: 'now', v: 6}];
const PW = 400, PY = 290, PH = 230;
const Panel: React.FC<{i: number}> = ({i}) => (
  <div style={{position: 'relative', width: PW, height: PH, borderRadius: 20, overflow: 'hidden', background: 'linear-gradient(135deg, #18b6a6, #6d4dff)', color: '#ffffff'}}>
    <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#ffffff'}}>{PAN[i].t}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontFamily: MONO, fontSize: 80, fontWeight: 700, color: '#ffffff'}}>x = {PAN[i].v}</div>
  </div>
);
const LBX = 1180, LBY = 800;
const PC = 'ensures { !x = old !x + 1 }', PFS = 44, PCW = PFS * 0.6, PX = 960 - (PC.length * PCW) / 2, PCY = 700;
export const S0501: React.FC = () => {
  const S = useS();
  const vib = S.ease('entry', 30);
  const xOld = PX + (PC.indexOf('old') + 3) * PCW, xNow = PX + (PC.indexOf('!x') + 1) * PCW;
  return (
    <>
      <H color={C.green}>old and at</H>
      <In at="panels" x={PAN[0].x} y={PY} from="fade">
        <Fx w={PW} h={PH} effects={S.on('entry') ? [vibrance({amount: -vib})] : []} style={{opacity: 1 - 0.35 * vib}}><Panel i={0} /></Fx>
      </In>
      <In at="panels" d={6} x={PAN[2].x} y={PY} from="fade"><Panel i={2} /></In>
      <In at="label" x={PAN[1].x} y={PY} from="pop">
        <div style={{filter: 'saturate(0.55)', opacity: 0.85}}><Panel i={1} /></div>
        <svg width={80} height={110} style={{position: 'absolute', left: PW - 90, top: -60, overflow: 'visible'}}>
          <line x1={10} y1={10} x2={10} y2={100} stroke="#fff" strokeWidth={5} />
          <polygon points="12,10 70,26 12,44" fill={C.gold} />
          <text x={26} y={36} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.bg}>L</text>
        </svg>
      </In>
      <In at="thread" x={PX} y={PCY} from="up"><T mono s={PFS} style={{whiteSpace: 'pre'}}>{PC}</T></In>
      <Illus x={PX - 240} y={PCY + 10} at="thread" />
      <Svg>
        <Arrow at="thread" d={8} x1={xOld} y1={PCY - 6} x2={PAN[0].x + PW / 2} y2={PY + PH + 10} color={C.slate} bend={60} dur={20} />
        <Arrow at="thread" d={20} x1={xNow} y1={PCY - 6} x2={PAN[2].x + PW / 2 - 60} y2={PY + PH + 10} color={C.teal} bend={-60} dur={20} />
        <Arrow at="label" d={30} x1={LBX + 17.5 * 24} y1={LBY - 6} x2={PAN[1].x + PW - 20} y2={PY + PH + 8} color={C.gold} bend={20} dur={18} />
      </Svg>
      <Lbl at="label" d={20} x={LBX} y={LBY} s={40} mono><span style={{color: W.kw}}>label</span> L <span style={{color: W.kw}}>in</span> …   t <span style={{color: W.kw}}>at</span> L</Lbl>
      {S.on('tighter') ? (
        <div style={{position: 'absolute', left: PX, top: 860, fontFamily: MONO, fontSize: 44, color: C.text, whiteSpace: 'pre', opacity: S.lin('tighter', 10)}}>
          <span style={{padding: '2px 8px', borderRadius: 12, border: `3px solid ${rgba(C.gold, S.ease('tighter', 14, 16))}`}}><span style={{color: W.kw}}>old</span> i</span> &gt; j
          <span style={{fontFamily: FONT, fontSize: 28, color: C.dim}}>{'   old binds tighter than >'}</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 / S0503 old inside a loop
const F1 = `let f (x: ref int) : unit
= x := 5;
  for i = 0 to 2 do
    invariant { !x = old !x + 5 + i }
    x := !x + 1
  done`;
const F2 = `let f (x: ref int) : unit
= x := 5;
  label L in
  for i = 0 to 2 do
    invariant { !x = (!x at L) + i }
    x := !x + 1
  done`;
const CF = 34, CX0 = 130, CY0 = 250, CLH = CF * 1.38;
const lineY = (k: number) => CY0 + 2 + 18 + CF * 0.72 * 1.25 + 10 + (k - 0.5) * CLH; // centre of 1-based line k
const colX = (c: number) => CX0 + 2 + 26 + c * CF * 0.6;
const Answers: React.FC<{ok?: number}> = ({ok = 0}) => (
  <div style={{position: 'absolute', left: 1180, top: 340, display: 'flex', gap: 30}}>
    {[0, 5].map(v => (
      <div key={v} style={{width: 170, height: 130, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: MONO, fontSize: 72, fontWeight: 700, color: C.text,
        background: rgba(C.panel2, 0.95), border: `3px solid ${v === 0 && ok > 0.5 ? W.proved : C.line}`}}>
        {v}{v === 0 && ok > 0.5 ? <span style={{fontFamily: FONT, fontSize: 44, color: W.proved}}>✓</span> : null}
      </div>
    ))}
  </div>
);
const Note: React.FC = () => <Txt x={1180} y={270} s={32} c={C.dim}>x = 0 when f is called</Txt>;
export const S0502: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: old inside a loop</H>
    <In at="q" from="fade" x={0} y={0}>
      <div style={{position: 'absolute', left: CX0, top: CY0}}><Code code={F1} size={CF} hl={[4]} tag="illustration" w={940} /></div>
      <Note />
      <Answers />
      <Txt x={1180} y={500} s={30} c={C.text}>old !x : which value?</Txt>
    </In>
    <Ring x={1460} y={760} />
  </>
);
export const S0503: React.FC = () => {
  const S = useS();
  const swap = S.on('lab');
  const look = S.ease('look', 40, 6) * (1 - S.lin('lab', 10));
  const oc = F1.split('\n')[3].indexOf('old');
  const lx = colX(oc + 1.5);
  const y4 = lineY(4) - 18, y1 = lineY(1);
  const ya = y4 - (y4 - y1) * look;
  const atc = F2.split('\n')[4].indexOf('at L');
  const lx2 = colX(atc + 1);
  const look2 = S.ease('lab', 26, 30);
  const y5 = lineY(5) - 18, y3 = lineY(3);
  return (
    <>
      <H color={C.amber}>Answer: old means the function's entry</H>
      <div style={{position: 'absolute', left: CX0, top: CY0}}>
        <Code code={swap ? F2 : F1} size={CF} hl={swap ? [3, 5] : [4]} hlColor={swap ? C.gold : W.unknown} tag="illustration" w={940} />
      </div>
      <Note />
      <Answers ok={S.ease('zero', 10)} />
      <Svg>
        {look > 0 ? <path d={`M${lx},${y4} L${lx},${ya}`} stroke={C.teal} strokeWidth={5} strokeDasharray="10 10" strokeLinecap="round" /> : null}
        {look > 0 && look >= 0.999 ? <circle cx={lx} cy={y1} r={9} fill={C.teal} /> : null}
        {swap ? <path d={`M${lx2},${y5} L${lx2},${y5 - (y5 - y3) * look2}`} stroke={C.gold} strokeWidth={5} strokeDasharray="10 10" strokeLinecap="round" /> : null}
      </Svg>
      {!swap && S.on('look', 20) ? <Txt x={colX(22)} y={lineY(3) - 18} s={26} c={C.dim} o={S.lin('look', 10, 20) * (1 - 0.5 * S.lin('look', 10, 40))} style={{textDecoration: 'line-through'}}>← loop starts here</Txt> : null}
      {!swap && S.on('look', 46) ? <Txt x={colX(27)} y={lineY(1) - 18} s={28} c={C.teal} o={S.lin('look', 10, 46)}>← function entry: x = 0</Txt> : null}
      {swap && S.on('lab', 50) ? <Txt x={colX(14)} y={lineY(3) - 18} s={28} c={C.gold} o={S.lin('lab', 10, 50)}>← x = 5 here</Txt> : null}
      {/* the tally */}
      {S.on('tally') ? (
        <div style={{position: 'absolute', left: 1180, top: 540, color: C.text, opacity: S.lin('tally', 10)}}>
          <div style={{display: 'flex', gap: 20, fontFamily: FONT, fontSize: 26, color: C.dim, marginBottom: 6}}><span style={{width: 90}}>i</span><span style={{width: 90}}>!x</span><span>0 + 5 + i</span></div>
          {LOOP_ROWS.map((r, k) => (
            <div key={k} style={{display: 'flex', gap: 20, alignItems: 'center', fontFamily: MONO, fontSize: 34, height: 52, opacity: S.lin('tally', 8, 30 + k * 16)}}>
              <span style={{width: 90}}>{r.i}</span><span style={{width: 90}}>{r.x}</span><span style={{width: 150}}>{0 + 5 + r.i}</span>
              <span style={{fontFamily: FONT, color: W.proved, fontWeight: 800}}>✓</span>
              {k === 3 ? <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>loop ends</span> : null}
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0504 When old refers to nothing
const OL = 'let x = ref 0 in assert { old !x = !x }';
const OFS = 40, OCW = OFS * 0.6, OX = 160, OY = 270;
const ZOOM = {x0: 497, y0: 600, s0: 0.55, s1: 1.35};
export const S0504: React.FC = () => {
  const S = useS();
  const ign = S.ease('ign', 30);
  const oc = OL.indexOf('old');
  const textX = OX + 2 + 26 + oc * OCW, textY = OY + 2 + 18;
  // the callback: the reading line slides down, then zooms to old a[result]
  const z = S.ease('mix', 30, 24);
  const fo = tokAt(3, 'old'), fx = tokXY(fo).x + 5 * RL.cw, fy = 3 * RL.lh + RL.lh / 2;
  const sc = lerp(ZOOM.s0, ZOOM.s1, z);
  const lx = lerp(ZOOM.x0, 960 - fx * ZOOM.s1, z), ly = lerp(ZOOM.y0, 760 - fy * ZOOM.s1, z);
  const past = tokAt(3, 'a', 1), pres = tokAt(3, 'result', 1);
  const green = new Set([tokAt(3, 'old').i, past.i, tokAt(3, '[', 1).i, pres.i, tokAt(3, ']', 1).i]);
  const gp = S.lin('mix', 12, 60);
  return (
    <>
      <H color={C.green}>When old refers to nothing</H>
      <In at="warn" x={OX} y={OY} from="up">
        <div style={{position: 'relative'}}>
          <Code code={OL.replace('old', '   ')} size={OFS} w={1000} />
        </div>
      </In>
      {S.on('warn') ? (
        <Fx x={textX - 6} y={textY - 2} w={3 * OCW + 12} h={OFS * 1.38 + 4} effects={S.on('ign') ? [contrast({amount: 1 - ign})] : []} style={{opacity: 1 - 0.6 * ign}}>
          <div style={{position: 'absolute', left: 6, top: 2, fontFamily: MONO, fontSize: OFS, lineHeight: 1.38, fontWeight: 700, color: W.kw}}>old</div>
        </Fx>
      ) : null}
      <Illus x={1200} y={OY + 16} t="copied from the source" at="warn" />
      <ChipAt at="warn" d={30} x={OX} y={OY + 100} kind="warn" t="this `at'/`old' operator is never used" size={26} />
      <Lbl at="proves" x={OX} y={OY + 170} s={40} mono>!x = !x   <span style={{color: C.dim}}>⇒</span>   <span style={{color: W.proved}}>0 = 0</span></Lbl>
      <ChipAt at="proves" d={16} x={OX + 600} y={OY + 172} kind="ok" t="proved" size={28} />
      <Lbl at="same" x={1060} y={OY + 176} s={28} c={C.dim}>same warning: a term that could never change</Lbl>
      {/* the reading line, called back */}
      {S.on('mix') ? (
        <div style={{position: 'absolute', left: 100, top: 560, width: 1720, height: 330, overflow: 'hidden', borderRadius: 20, border: `2px solid ${C.line}`, background: rgba(C.bg, 0.5),
          opacity: S.lin('mix', 12), transform: `translateY(${(1 - S.ease('mix', 20)) * 60}px)`}}>
          <ReadingLine x={lx - 100} y={ly - 560} scale={sc} showEq={false}
            under={(t: Tok) => (green.has(t.i) && gp > 0.5 ? W.proved : W.unknown)}
            tokO={(t: Tok) => (t.i === past.i ? 1 - 0.55 * gp : t.line === 3 ? 1 : 1 - 0.85 * z)} />
        </div>
      ) : null}
      <Lbl at="mix" d={64} x={960 - fx * ZOOM.s1 + (tokXY(past).x + RL.cw) * ZOOM.s1 - 112} y={812} s={28} c={C.slate} style={{background: rgba(C.bg, 0.9), padding: '0 6px', borderRadius: 6}}>the past ↑</Lbl>
      <Lbl at="mix" d={72} x={960 - fx * ZOOM.s1 + tokXY(pres).x * ZOOM.s1 + 10} y={812} s={28} c={C.text} style={{background: rgba(C.bg, 0.9), padding: '0 6px', borderRadius: 6}}>↑ the present</Lbl>
      <Lbl at="mix" d={80} x={1440} y={580} s={28} c={W.proved}>no warning</Lbl>
      <Lbl at="bump" x={100} y={910} s={26} c={C.dim}>by the binding order, <span style={{fontFamily: MONO, color: C.text}}>old a[result] + 1</span> groups as <span style={{fontFamily: MONO, color: C.text}}>old (a[result] + 1)</span>: the same value, since 1 never changes</Lbl>
    </>
  );
};
