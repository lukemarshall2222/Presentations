// Chapter 3 (first half): Toolkit B (catch nets), P3-Q1, P3-W1 (breadboard), P3-Q2, P3-W2 (logic probe).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {QScene, QStrip, Banner, Toolkit, Listing, Pane, paneLines, Illus, Lab, Why, q, md, ez, lin, clamp01, lerp, typeIn} from '../motifs';
import {V, LST} from '../values';

export const STRIP3 = ['A datatype for logical expressions, and a representation for an assignment', md('`eval E L`: the truth value of `E` under `L`'), md('`varsInExp`: the variables of an expression, each exactly once'), md('`isTaut`: true under every assignment; search with exceptions')];

// ================================================================ S0301 Toolkit B: catch nets under stacked stations
const Net: React.FC<{x: number; y: number; w: number; label: string; taut?: number; o?: number}> = ({x, y, w, label, taut = 0, o = 1}) => {
  const sag = lerp(46, 14, taut);
  const xs = Array.from({length: 7}, (_, i) => x + (i / 6) * w);
  return (
    <g opacity={o}>
      <path d={`M${x},${y} Q${x + w / 2},${y + sag * 2} ${x + w},${y}`} fill={rgba(C.steel, 0.08)} stroke={taut > 0.5 ? C.gold : C.steel} strokeWidth={3} />
      {xs.map((xx, i) => { const t = i / 6; const yy = y + 2 * sag * 2 * t * (1 - t); return <line key={i} x1={xx} y1={y} x2={xx} y2={yy} stroke={rgba(C.steel, 0.6)} strokeWidth={1.5} />; })}
      {[0.35, 0.7].map(k => <path key={k} d={`M${x},${y} Q${x + w / 2},${y + sag * 2 * k} ${x + w},${y}`} fill="none" stroke={rgba(C.steel, 0.5)} strokeWidth={1.5} />)}
      <rect x={x + w + 14} y={y - 4} width={label.length * 15 + 24} height={34} rx={8} fill="#1b2738" stroke={rgba(C.steel, 0.7)} strokeWidth={2} />
      <text x={x + w + 26} y={y + 20} fontFamily={MONO} fontWeight={700} fontSize={22} fill={C.text}>{label}</text>
    </g>
  );
};
const Station: React.FC<{x: number; y: number; t: React.ReactNode; lit?: number}> = ({x, y, t, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 64, borderRadius: 10, background: `linear-gradient(180deg, #4a596c, #2a3442)`, border: `2px solid ${lit > 0 ? C.gold : rgba(C.steel, 0.6)}`, boxShadow: lit > 0 ? `0 0 24px ${rgba(C.gold, 0.5 * lit)}` : '0 8px 20px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: lit > 0 ? C.gold : C.steelL, whiteSpace: 'nowrap'}}>{t}</div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const SX = 1290, Y = [250, 470, 690];
  const drop = ez(S, 'raise', 18);          // falls just clear of the top station
  const fall = ez(S, 'passes', 34);         // past the middle net, into the bottom one
  const py = S.on('passes') ? lerp(Y[0] + 120, Y[2] + 112, fall) : lerp(Y[0] + 20, Y[0] + 120, drop);
  const caught = clamp01((S.f - S.at('passes', 30)) / 10);
  const rows = [
    {at: 0, d: 14, k: md('`exception Fail`', C.violet), t: md('declares an exception; `exception Unbound of string` declares one that carries a value.')},
    {at: 'raise', k: md('`raise Fail`'), t: 'abandons whatever is being evaluated.'},
    {at: 'handle', k: md("`e handle Fail => e'`"), t: md("evaluates `e`; if `Fail` is raised inside it and not caught deeper down, the result is `e'` instead.")},
    {at: 'passes', k: 'The nearest handler wins:', t: 'a raised exception passes up through the calls in progress until a handler for it is found.'},
  ];
  const devO = lin(S, 0, 14, 24);
  return (
    <>
      <Toolkit title="Exceptions" rows={rows} w={1000} s={29} />
      <div style={{opacity: devO}}>
        <Station x={SX} y={Y[0]} t="innermost call" />
        <Station x={SX} y={Y[1]} t="… handle Unbound _ => …" />
        <Station x={SX} y={Y[2]} t="… handle Fail => e'" lit={caught} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} opacity={devO}>
        <Net x={SX + 10} y={Y[1] + 70} w={280} label="Unbound" taut={0} />
        <Net x={SX + 10} y={Y[2] + 70} w={280} label="Fail" taut={caught} />
        {S.on('raise') ? <g transform={`translate(${SX + 150},${py}) rotate(${fall * 200})`}>
          <rect x={-40} y={-22} width={80} height={44} rx={8} fill={rgba(C.red, 0.9)} stroke="#ffffff" strokeWidth={2} />
          <text y={8} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={22} fill="#ffffff">Fail</text>
        </g> : null}
      </svg>
      <Lab x={SX + 300} y={Y[1] + 120} s={21} c={C.dim} o={S.on('passes', 14) ? lin(S, 'passes', 10, 14) : 0}>no match: slack</Lab>
      <Lab x={SX} y={Y[2] + 200} s={22} c={C.gold} o={caught}>caught: this station's handler runs</Lab>
      <Illus x={SX} y={190} o={devO} t="stations and nets: illustration" />
    </>
  );
};

// ================================================================ S0302 P3-Q1
export const S0302: React.FC = () => (
  <QScene k={3} card={1} cards={4} y={170} s={40} text={q('Logical expressions are built from propositional variables with `and`, `or` and `not`. For example, `and(or(p,q),not(p))`. Under the assignment p = F, q = T it is true. (1) Declare a datatype for these expressions, with variables as strings. (2) Describe a representation for an assignment of truth values to variables.')} />
);

// ================================================================ the breadboard (P3-W1, called back in P3-W2)
type BB = {chips?: number[]; wires?: number[]; bank?: number; p?: number; q?: number; qClip?: number; led?: number; lamps?: Record<string, string | null>};
const W_ = {
  p_or: 'M110,200 L170,200 L170,145 L220,145', p_not: 'M110,200 L170,200 L170,375 L220,375', q_or: 'M110,290 L190,290 L190,185 L220,185',
  or_and: 'M370,165 L405,165 L405,245 L440,245', not_and: 'M370,375 L405,375 L405,285 L440,285', and_led: 'M580,265 L622,265',
};
const CHIP = [{t: 'OR', x: 220, y: 120}, {t: 'NOT', x: 220, y: 330}, {t: 'AND', x: 440, y: 220}];
export const OUT = {OR: [370, 165], NOT: [370, 375], AND: [580, 265], Q: [220, 185]} as Record<string, [number, number]>;
export const Breadboard: React.FC<BB & {x: number; y: number; s?: number}> = ({x, y, s = 1, chips = [1, 1, 1], wires = [1, 1, 1, 1, 1, 1], bank = 1, p = 0, q = 1, qClip = 1, led = 0}) => {
  const wl = [W_.p_or, W_.p_not, W_.q_or, W_.or_and, W_.not_and, W_.and_led];
  const wc = [C.steelL, C.steelL, C.steelL, C.gold, C.gold, C.gold];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 680, height: 500, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <svg width={680} height={500} style={{overflow: 'visible'}}>
        <rect x={0} y={0} width={680} height={500} rx={18} fill="#e8e2d0" stroke="#b9b09a" strokeWidth={3} />
        {Array.from({length: 26 * 18}, (_, i) => <circle key={i} cx={22 + (i % 26) * 25.5} cy={22 + Math.floor(i / 26) * 27} r={2.6} fill="#b5ab92" />)}
        <rect x={34} y={40} width={10} height={420} rx={4} fill={rgba(C.red, 0.5)} /><rect x={54} y={40} width={10} height={420} rx={4} fill={rgba(C.blue, 0.5)} />
        {wl.map((d, i) => wires[i] > 0 && !(i === 2 && qClip < 1) ? <path key={i} d={d} fill="none" stroke={wc[i]} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - wires[i])} /> : null)}
        {wl.map((d, i) => wires[i] > 0 && !(i === 2 && qClip < 1) ? <path key={'k' + i} d={d} fill="none" stroke="#3a3326" strokeWidth={1.5} strokeDasharray="1000" strokeDashoffset={1000 * (1 - wires[i])} opacity={0.5} /> : null)}
        {CHIP.map((c, i) => chips[i] > 0 ? (
          <g key={c.t} opacity={clamp01(chips[i] * 1.5)} transform={`translate(${c.x},${c.y - (1 - chips[i]) * 40})`}>
            {[0, 1, 2, 3].map(k => <g key={k}><rect x={16 + k * 34} y={-8} width={10} height={10} fill="#9aa3ad" /><rect x={16 + k * 34} y={88} width={10} height={10} fill="#9aa3ad" /></g>)}
            <rect x={0} y={0} width={150} height={90} rx={6} fill="#20242b" stroke="#0d0f12" strokeWidth={2} />
            <circle cx={14} cy={45} r={6} fill="#3a404a" />
            <text x={78} y={56} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={30} fill="#e8edf3">{c.t}</text>
          </g>
        ) : null)}
        {/* the LED */}
        <circle cx={636} cy={265} r={14} fill={led > 0 ? C.green : '#3a3f37'} stroke="#20242b" strokeWidth={3} />
        {led > 0 ? <circle cx={636} cy={265} r={28} fill={rgba(C.green, 0.3 * led)} /> : null}
      </svg>
      {/* the DIP switch bank, clipped onto the input rail */}
      {bank > 0 ? (
        <div style={{position: 'absolute', left: 8, top: 160 - (1 - bank) * 50, width: 102, height: 180, opacity: clamp01(bank * 1.5), borderRadius: 8, background: '#b3262e', border: '2px solid #6d1218'}}>
          {[{n: 'p', v: p, y: 20}, {n: 'q', v: q, y: 110, o: qClip}].map(sw => (
            <div key={sw.n} style={{position: 'absolute', left: 10, top: sw.y + (sw.n === 'q' ? (1 - (qClip ?? 1)) * 80 : 0), width: 82, height: 60, opacity: sw.n === 'q' ? qClip : 1}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 34, height: 60, borderRadius: 4, background: '#f3f0e6'}}>
                <div style={{position: 'absolute', left: 4, top: lerp(34, 4, sw.v), width: 26, height: 22, borderRadius: 3, background: '#2a2f36'}} />
              </div>
              <div style={{position: 'absolute', left: 42, top: 2, fontFamily: MONO, fontSize: 26, fontWeight: 800, color: '#fff'}}>{sw.n}</div>
              <div style={{position: 'absolute', left: 42, top: 32, fontFamily: FONT, fontSize: 16, fontWeight: 800, color: '#ffd9d9'}}>{sw.v > 0.5 ? 'on' : 'off'}</div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

// ================================================================ S0303 P3-W1: the expression on a breadboard
export const S0303: React.FC = () => {
  const S = useS();
  const show = typeIn(S, LST.exp, 18, 80);
  const ch = [ez(S, 'chips', 14), ez(S, 'chips', 14, 14), ez(S, 'chips', 14, 28)];
  const wi = [ez(S, 'chips', 16, 46), ez(S, 'chips', 16, 46), ez(S, 'chips', 16, 46), ez(S, 'chips', 14, 56), ez(S, 'chips', 14, 56), ez(S, 'chips', 12, 66)];
  const bank = ez(S, 'pairs', 16);
  const sw = ez(S, 'tf', 12);
  const lst = '[("p", false), ("q", true)]';
  const n = Math.round(lst.length * lin(S, 'tf', 30, 6));
  return (
    <>
      <QStrip k={3} card={1} cards={4} text={STRIP3[0]} shrink />
      <Listing x={100} y={206} w={1040} s={21} code={LST.exp} show={show} />
      <Why x={100} y={530} w={1000} s={25} lines={[
        {at: 'chips', d: -40, t: 'One constructor per way of building an expression. The datatype is recursive, so expressions nest to any depth.'},
        {at: 'pairs', t: 'An assignment is a list of pairs. A function from names to booleans would also work, but a list is easy to build, print and extend.'},
      ]} />
      <Breadboard x={1170} y={230} s={0.95} chips={ch} wires={wi} bank={bank} p={lerp(0.5, 0, sw)} q={lerp(0.5, 1, sw)} />
      <Lab x={1170} y={730} s={30} mono wt={700} c={C.text} o={lin(S, 'tf', 8)}>{lst.slice(0, n)}</Lab>
      <Lab x={1170} y={780} s={22} c={C.dim} o={lin(S, 'tf', 10, 30)}>one pair per switch</Lab>
      <Illus x={1170} y={190} o={lin(S, 0, 12, 30)} t="breadboard: illustration" />
      <Banner at="tf" d={24}>One constructor per way to build an expression; the datatype is the grammar.</Banner>
    </>
  );
};

// ================================================================ S0304 P3-Q2
export const S0304: React.FC = () => (
  <QScene k={3} card={2} cards={4} y={220} s={50} text={q('Define `eval`, which takes an expression `E` and an assignment `L` and returns the truth value of `E` under `L`.')} />
);

// ================================================================ S0305 P3-W2: probing the board
export const S0305: React.FC = () => {
  const S = useS();
  const show = typeIn(S, LST.eval, 18, 70);
  const BX = 1120, BY = 250, BS = 1.0;
  const STEP = 16;
  // probe stops: (frame, target, colour), in evaluation order from the check's log
  const stops: {f: number; at: string; c: string | null}[] = [];
  V.p3.probeFT.log.forEach(([k, v], i) => stops.push({f: S.at('parts', 4 + i * STEP), at: k, c: v ? C.green : C.red}));
  // with p true: the probe re-touches NOT and AND (OR stays true)
  V.p3.probeTT.log.filter(([k]) => k !== 'OR').forEach(([k, v], i) => stops.push({f: S.at('pt', 14 + i * STEP), at: k, c: v ? C.green : C.red}));
  stops.push({f: S.at('out', 18), at: 'Q', c: null});
  const cur = stops.filter(s => S.f >= s.f).pop();
  const lamps: Record<string, string> = {};
  stops.forEach(s => { if (S.f >= s.f && s.c) lamps[s.at] = s.c; });
  const led = S.on('pt', 14 + STEP * 2) ? 0 : ez(S, 'prom', 10);
  const pUp = ez(S, 'pt', 10);
  const qOff = 1 - ez(S, 'out', 14);
  const [tx, ty] = cur ? OUT[cur.at] : [700, 520];
  const px = BX + tx * BS, py = BY + ty * BS;
  const probeO = lin(S, 'parts', 10);
  return (
    <>
      <QStrip k={3} card={2} cards={4} text={STRIP3[1]} shrink />
      <Listing x={100} y={206} w={940} s={22} code={LST.eval} show={show} />
      <Pane x={100} y={498} w={940} s={22} lines={paneLines(LST.pane_eval, ['prom', 'pt', 'out', 'out'], [0, 30, 0, 34])} />
      <Why x={100} y={700} w={940} s={24} lines={[
        {at: 'parts', t: 'One clause per constructor, each using ML\'s own operation.'},
        {at: 'out', d: 30, t: md('A variable the assignment doesn\'t mention raises `Unbound` with its name, here `"q"`.')},
      ]} />
      <Breadboard x={BX} y={BY} s={BS} bank={1} p={pUp} q={1} qClip={qOff} led={led} />
      <Lab x={BX} y={210} s={22} c={C.dim} o={lin(S, 0, 12, 20)}>the breadboard again: <span style={{fontFamily: MONO, color: C.text}}>e1</span></Lab>
      {/* lamp readings left at each chip output */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {Object.entries(lamps).map(([k, c]) => <circle key={k} cx={BX + OUT[k][0] * BS + 16} cy={BY + OUT[k][1] * BS - 22} r={9} fill={c} stroke="#0a1422" strokeWidth={2} />)}
        {probeO > 0 ? <g opacity={probeO} transform={`translate(${px},${py}) scale(0.72)`}>
          <line x1={0} y1={0} x2={60} y2={-150} stroke="#c9d6e6" strokeWidth={3} />
          <rect x={50} y={-330} width={34} height={190} rx={14} fill="#2a3442" stroke={C.steel} strokeWidth={2} transform="rotate(22 67 -235)" />
          <circle cx={0} cy={0} r={5} fill="#c9d6e6" />
          <circle cx={92} cy={-300} r={13} fill={cur && cur.c ? cur.c : '#3a3f37'} stroke="#0a1422" strokeWidth={3} />
        </g> : null}
      </svg>
      <Lab x={BX + 600} y={BY + 318} s={26} mono wt={800} c={led > 0 ? C.green : C.red} o={S.on('prom') ? 1 : 0}>{S.on('pt', 14 + STEP * 2) ? String(V.p3.evalTT) : String(V.p3.evalFT)}</Lab>
      {S.on('out', 22) ? <div style={{position: 'absolute', left: BX + 14, top: BY + 300, opacity: lin(S, 'out', 10, 22), padding: '4px 12px', borderRadius: 8, background: '#1b2738', border: `2px solid ${C.steelD}`, fontFamily: MONO, fontSize: 24, color: C.dim, fontStyle: 'italic'}}>Unbound "{V.p3.unbound}"</div> : null}
      <Illus x={BX + 450} y={210} o={probeO} t="logic probe: illustration" />
      <Banner at="out" d={40}>Evaluation follows the datatype: one clause per constructor.</Banner>
    </>
  );
};
