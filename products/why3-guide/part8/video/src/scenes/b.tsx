// Second half of chapter 1: S0106 to S0111 (fast_exp, the pause, the answer, the invariant, declared vs defined).
import React from 'react';
import {C, FONT, MONO, In, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {W, GoalChip, Illus, Lb, Txt, CodeBox, lineY, colX, H, SYM, ChipAt, lerp, FE_HEAD, FE_LOOP} from './_shared';
import {POW, EXPO, R_TURNS} from '../model';

/** A seven-segment readout: label, then the value in a lit display (ghost 8s behind). */
const Readout: React.FC<{x: number; y: number; label: string; value: string; color?: string; flash?: number; w?: number}> = ({x, y, label, value, color = '#ff6a5a', flash = 0, w = 250}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, color: C.text}}>
    <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.slate, marginBottom: 6}}>{label}</div>
    <div style={{position: 'relative', height: 86, borderRadius: 10, background: '#120a0a', border: `3px solid ${flash > 0 ? C.gold : '#3a2222'}`, boxShadow: `inset 0 0 18px rgba(0,0,0,0.8)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', right: 16, top: 8, fontFamily: MONO, fontSize: 54, fontWeight: 700, color: rgba(color, 0.08), letterSpacing: 4}}>{'8'.repeat(Math.max(3, value.length))}</div>
      <div style={{position: 'absolute', right: 16, top: 8, fontFamily: MONO, fontSize: 54, fontWeight: 700, color, letterSpacing: 4, textShadow: `0 0 12px ${rgba(color, 0.7)}`}}>{value}</div>
    </div>
  </div>
);
const RED = '#ff6a5a';

// ---------------------------------------------------------------- S0106 fast_exp: contract and state
export const S0106: React.FC = () => {
  const S = useS();
  const hl = S.on('r') ? [6] : S.on('q') ? [5] : S.on('p') ? [4] : S.on('ens') ? [3] : S.on('fe') ? [1, 2] : [];
  const y0 = 240;
  const ensY = lineY(y0, 28, 2) + 18;
  return (
    <>
      <H color={W.proved}>fast_exp: contract and state</H>
      <CodeBox x={100} y={y0} code={FE_HEAD} size={28} title="inside Exp" tag="copied from the source" hl={hl} />
      {/* the slow definition, as a margin card */}
      <In at="ens" d={4} x={1240} y={300} w={580} from="right">
        <div style={{border: `2px solid ${C.line}`, borderRadius: 14, background: W.code, padding: '12px 18px', color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontStyle: 'italic', marginBottom: 6}}>the definition from before</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>exp x 0 = one</div>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>exp x n = mul x (exp x (n-1))</div>
        </div>
      </In>
      <Svg>
        {S.on('spec') ? <path d={`M${colX(100, 28, 34)},${ensY} C1100,${ensY} 1120,380 1236,380`} fill="none" stroke={W.proved} strokeWidth={4}
          strokeDasharray="900" strokeDashoffset={900 * (1 - S.ease('spec', 18))} /> : null}
      </Svg>
      <Lb at="spec" d={14} x={1240} y={480} s={28} c={W.proved} wt={700}>the spec is the slow definition</Lb>
      <Lb at="spec" d={20} x={1240} y={524} s={26} c={C.dim} it>the code is the fast way to meet it</Lb>
      <In at="p" x={160} y={640} from="up"><Readout x={0} y={0} label="p" value="x" color={RED} /></In>
      <In at="q" x={560} y={640} from="up"><Readout x={0} y={0} label="q" value="n" color={RED} /></In>
      <In at="r" x={960} y={640} from="up"><Readout x={0} y={0} label="r" value="one" color={SYM.one} /></In>
      <Lb at="p" d={4} x={160} y={800} s={26} c={C.dim} it>let ref: three mutable variables</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0107 fast_exp: the loop (a carousel)
const CAR = {x: 1430, y: 600, rx: 300, ry: 95};
const SEATS = [
  {t: 'if mod q 2 = 1 then', t2: 'r <- mul r p'},
  {t: 'p <- mul p p', t2: ''},
  {t: 'q <- div q 2', t2: ''},
];
export const S0107: React.FC = () => {
  const S = useS();
  const y0 = 290;
  const hl = S.on('div') ? [5, 7] : S.on('inv') ? [2, 3] : S.on('var') ? [4] : S.on('half') ? [7] : S.on('sq') ? [6] : S.on('odd') ? [5] : S.on('loop') ? [1] : [];
  // one revolution: seat k at the front on its cue
  const th = interpolate(S.f, [S.at('odd', -24), S.at('odd', -2), S.at('sq', -22), S.at('sq'), S.at('half', -12), S.at('half', 2), S.at('half', 30), S.at('half', 64)], [-50, 0, 0, 120, 120, 240, 240, 360], {...CL});
  const r = S.on('odd', 4) ? '3' : '1', p = S.on('sq', 4) ? '9' : '3', q = S.on('half', 4) ? '6' : '13';
  const flash = (k: string) => (S.on(k, 4) && !S.on(k, 22) ? 1 : 0);
  const hdr = S.on('div') ? S.lin('div', 10) : 0;
  return (
    <>
      <H color={W.proved}>fast_exp: the loop</H>
      <div style={{position: 'absolute', left: 128, top: 244, fontFamily: MONO, fontSize: 26, color: hdr ? C.gold : C.dim, opacity: 0.45 + 0.55 * hdr, whiteSpace: 'pre'}}>
        {'use int.ComputerDivision'}<span style={{fontFamily: FONT, fontStyle: 'italic', fontSize: 24, color: C.dim}}>{'    ⋯ at the top of Exp'}</span>
      </div>
      <CodeBox x={100} y={y0} code={FE_LOOP} size={26} hl={hl} hlColor={S.on('div') ? C.gold : W.unknown} />
      <Svg>
        <g opacity={S.lin('loop', 12)}>
          <ellipse cx={CAR.x} cy={CAR.y + 30} rx={CAR.rx + 30} ry={CAR.ry + 22} fill={rgba(C.panel2, 0.8)} stroke={C.line} strokeWidth={3} />
          <line x1={CAR.x} y1={CAR.y + 30} x2={CAR.x} y2={CAR.y - 200} stroke={C.slate} strokeWidth={6} />
          <path d={`M${CAR.x - 200},${CAR.y - 200} L${CAR.x},${CAR.y - 270} L${CAR.x + 200},${CAR.y - 200} Z`} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3} />
          <text x={CAR.x} y={CAR.y - 214} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.text}>while q &gt; 0</text>
        </g>
      </Svg>
      {SEATS.map((s, k) => {
        const a = ((th + 90 - k * 120) * Math.PI) / 180; // angle 90° = front
        const sx = CAR.x + Math.cos(a) * CAR.rx, sy = CAR.y + Math.sin(a) * CAR.ry;
        const depth = (Math.sin(a) + 1) / 2; // 1 at the front
        const front = depth > 0.97;
        return <div key={k} style={{position: 'absolute', left: sx - 170, top: sy - 46, width: 340, zIndex: Math.round(depth * 10), opacity: S.lin('loop', 12) * (0.45 + 0.55 * depth),
          transform: `scale(${0.75 + 0.25 * depth})`, color: C.text}}>
          <div style={{borderRadius: 12, padding: '8px 14px', background: front ? rgba(C.gold, 0.2) : C.panel2, border: `2px solid ${front ? C.gold : C.line}`, textAlign: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{s.t}</div>
            {s.t2 ? <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{s.t2}</div> : null}
          </div>
        </div>;
      })}
      <Lb at="odd" d={-10} x={1180} y={830} s={26} c={C.dim} it>x = 3, n = 13: one turn</Lb>
      <In at="odd" d={-10} x={1100} y={880} from="fade"><div style={{display: 'flex', gap: 30}}>
        {[['r', r, flash('odd')], ['p', p, flash('sq')], ['q', q, flash('half')]].map(([l, v, f]) => (
          <div key={l as string} style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: (f as number) ? C.gold : RED, background: '#120a0a', border: `2px solid ${(f as number) ? C.gold : '#3a2222'}`, borderRadius: 8, padding: '4px 16px', textShadow: `0 0 10px ${rgba(RED, 0.6)}`}}>{l} {v}</div>
        ))}
      </div></In>
      <Lb at="var" d={6} x={1100} y={250} s={26} c={C.teal} it>variant: q halves every turn</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0108 Pause: thirteen
export const S0108: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <In at="q" x={160} y={300} from="fade">
        <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>x = 3, n = 13</div>
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, marginTop: 30}}>How many turns?</div>
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, marginTop: 14}}>On which turns does r change?</div>
      </In>
      <In at="q" x={160} y={640} from="fade">
        <div style={{position: 'relative', width: 1100, height: 160}}>
          <Readout x={0} y={0} label="p" value="3" color={RED} />
          <Readout x={330} y={0} label="q" value="13" color={RED} />
          <Readout x={660} y={0} label="r" value="1" color={RED} />
        </div>
      </In>
      <Ring x={1500} y={540} r={90} />
    </>
  );
};

// ---------------------------------------------------------------- S0109 Answer: thirteen in binary (a music box)
const MB = {x: 140, y: 420, w: 720, h: 200};
export const S0109: React.FC = () => {
  const S = useS();
  const cues = ['t1', 't2', 't3', 't4'];
  const bits = (13).toString(2).split('').reverse(); // turn 1 = rightmost bit
  // comb position: over position k (0 = rightmost) on cue tk
  let pos = -0.6;
  cues.forEach((c, k) => { if (S.on(c, -10)) pos = lerp(pos, k, S.ease(c, 10, -10)); });
  const colX = (k: number) => MB.x + MB.w - 110 - k * 165; // position k from the right
  const turnsShown = 1 + cues.filter(c => S.on(c)).length; // includes the start row
  const ROWY = 300, RH = 74;
  const cols = [{h: 'turn', x: 1000, w: 120}, {h: 'q', x: 1130, w: 90}, {h: 'p', x: 1230, w: 260}, {h: 'r', x: 1500, w: 280}];
  return (
    <>
      <H color={W.proved}>Thirteen in binary</H>
      {/* the music box */}
      <Svg>
        <g opacity={S.lin('four', 10)}>
          <rect x={MB.x - 30} y={MB.y - 40} width={MB.w + 60} height={MB.h + 120} rx={18} fill="#3a2a1c" stroke="#6b4c30" strokeWidth={4} />
          <rect x={MB.x} y={MB.y + 40} width={MB.w} height={MB.h - 40} rx={60} fill="url(#brass)" stroke="#c9a352" strokeWidth={3} />
          <defs><linearGradient id="brass" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8a6a2a" /><stop offset="0.5" stopColor="#e0c070" /><stop offset="1" stopColor="#7a5a20" /></linearGradient></defs>
          {bits.map((b, k) => (
            <g key={k}>
              {b === '1' ? <circle cx={colX(k)} cy={MB.y + 110} r={16} fill="#f4f0e0" stroke="#3a2a1c" strokeWidth={3} /> : <circle cx={colX(k)} cy={MB.y + 110} r={6} fill="#5a4a2a" />}
              <text x={colX(k)} y={MB.y + 240} textAnchor="middle" fontFamily={MONO} fontSize={40} fontWeight={700} fill={b === '1' ? W.proved : C.dim} opacity={S.lin('bin', 10)}>{b}</text>
              <text x={colX(k)} y={MB.y + 4} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={600} fill={C.dim}>{`turn ${k + 1}`}</text>
            </g>
          ))}
          {/* the comb */}
          {pos > -0.5 ? <g transform={`translate(${colX(pos)} ${MB.y + 60})`}>
            {[-24, -8, 8, 24].map((dx, i) => {
              const k = Math.round(pos), c = cues[k];
              const pl = bits[k] === '1' && S.on(c) && !S.on(c, 18) ? Math.sin((S.f - S.at(c)) * 1.6) * 6 : 0;
              return <line key={i} x1={dx} y1={-36} x2={dx + pl} y2={30} stroke="#d8dde8" strokeWidth={6} strokeLinecap="round" />;
            })}
          </g> : null}
        </g>
      </Svg>
      <Lb at="bin" d={8} x={MB.x - 20} y={MB.y + 290} s={30} c={C.text} wt={700}>13 = 1101 in binary, read from the right</Lb>
      <Lb at="r" d={4} x={MB.x - 20} y={MB.y + 340} s={28} c={W.proved} wt={700}>{`r changes on turns ${R_TURNS.join(', ')}`}</Lb>
      {/* the table */}
      {cols.map(c => <Txt key={c.h} x={c.x} y={ROWY - 56} s={30} c={C.slate} mono o={S.lin('four', 10)}>{c.h}</Txt>)}
      {POW.slice(0, turnsShown).map((s, k) => {
        const cue = k === 0 ? 'four' : cues[k - 1];
        const o = S.lin(cue, 10);
        const plucked = k > 0 && bits[k - 1] === '1';
        const pHl = S.on('p') ? S.lin('p', 10) : 0;
        const vals = [k === 0 ? 'start' : String(k), String(s.q), s.p.toLocaleString('en-US'), s.r.toLocaleString('en-US')];
        return <React.Fragment key={k}>
          {vals.map((v, i) => {
            const isR = i === 3, isP = i === 2;
            const bg = isR && plucked ? rgba(W.proved, 0.25) : isP && pHl ? rgba(C.blue, 0.2 * pHl) : 'transparent';
            return <div key={i} style={{position: 'absolute', left: cols[i].x - 10, top: ROWY + k * RH, width: cols[i].w, height: RH - 8, opacity: o, background: bg, borderRadius: 8,
              display: 'flex', alignItems: 'center', paddingLeft: 10, fontFamily: MONO, fontSize: i === 0 ? 26 : 30, fontWeight: 700, color: isR && plucked ? W.proved : C.text}}>{v}</div>;
          })}
        </React.Fragment>;
      })}
      <Lb at="p" d={6} x={1230} y={ROWY + 5 * RH + 10} s={26} c={C.blue} it>each p is the square of the one before</Lb>
      <Lb at="end" d={4} x={1500} y={ROWY + 5 * RH + 60} s={36} c={W.proved} wt={800}>= 3¹³</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0110 Why the invariant holds (matchsticks)
const Match: React.FC<{x: number; y: number; h?: number; rot?: number}> = ({x, y, h = 84, rot = 0}) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <rect x={x - 4} y={y} width={8} height={h} rx={2} fill="#e4c896" />
    <ellipse cx={x} cy={y} rx={6.5} ry={9} fill="#c8402e" />
  </g>
);
export const S0110: React.FC = () => {
  const S = useS();
  // untie[k]: the odd bundle moves to r's pile; merge[k]: the rest are tied in pairs (turn k + 1)
  const untie = [S.at('odd'), null, S.at('dbl', 78), S.at('zero')] as (number | null)[];
  const merge = [S.at('dbl'), S.at('dbl', 42), S.at('dbl', 102), S.at('zero', 18)];
  const rowAt = [S.at('start'), ...merge.map(m => m + 8)];
  const PILE = {x: 170, y: 470};
  const BUN = {x: 690, y: 500};
  const GAP = 14, GROUP = 26;
  // where stick j of bundle i sits when bundles are b thick
  const bx = (i: number, j: number, b: number) => BUN.x + i * (b * GAP + GROUP) + j * GAP;
  const px = (n: number) => PILE.x + 30 + n * 28;
  // walk all 13 sticks through the turns played so far
  let sticks = Array.from({length: 13}, (_, i) => ({pile: -1, i, j: 0, x: bx(i, 0, 1)}));
  let turn = 0, tied = 0;
  for (let k = 0; k < 4; k++) {
    const {a, b, q} = EXPO[k];
    const u = untie[k];
    const pu = u === null ? 0 : S.ease(u, 18), pm = S.ease(merge[k], 18);
    if (u !== null && pu > 0) sticks = sticks.map(s => (s.pile < 0 && s.i === q - 1 ? {...s, pile: a + s.j, x: lerp(s.x, px(a + s.j), pu)} : s));
    if (pm > 0) {
      sticks = sticks.map(s => {
        if (s.pile >= 0) return s;
        const i = Math.floor(s.i / 2), j = s.j + (s.i % 2) * b;
        return {...s, i, j, x: lerp(s.x, bx(i, j, 2 * b), pm)};
      });
      turn = k + 1; tied = pm;
    }
  }
  const st = EXPO[turn];
  const left = sticks.filter(s => s.pile < 0);
  const pileN = sticks.length - left.length;
  const nb = new Set(left.map(s => s.i)).size;
  return (
    <>
      <H color={C.gold}>Why the invariant holds</H>
      <Lb at="count" x={170} y={250} s={36} c={C.text} wt={700} style={{whiteSpace: 'pre'}}>{'r = '}<i>x</i><sup>a</sup>{',    p = '}<i>x</i><sup>b</sup></Lb>
      <Lb at="sum" x={170} y={320} s={38} c={C.gold} wt={800} mono>a + b·q = n</Lb>
      {S.on('start') ? <>
        <Txt x={PILE.x} y={PILE.y - 52} s={28} c={C.slate} o={S.lin('start', 10)}>{`r's pile: a = ${pileN}`}</Txt>
        <Txt x={BUN.x} y={PILE.y - 52} s={28} c={C.slate} o={S.lin('start', 10)}>{nb ? `${nb} ${nb === 1 ? 'bundle' : 'bundles'} of b = ${st.b}` : 'no bundles left: q = 0'}</Txt>
        <Svg>
          <g opacity={S.lin('start', 10)}>
            <rect x={PILE.x} y={PILE.y} width={424} height={180} rx={16} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} />
            {sticks.map((s, n) => <Match key={n} x={s.x} y={BUN.y} h={120} />)}
            {st.b > 1 ? Array.from({length: nb}, (_, i) => <rect key={i} x={bx(i, 0, st.b) - 8} y={BUN.y + 60} width={(st.b - 1) * GAP + 16} height={12} rx={4} fill={C.teal} opacity={tied} />) : null}
          </g>
        </Svg>
      </> : null}
      {/* running table */}
      {['a', 'b', 'q', 'a + b·q'].map((h, i) => <Txt key={h} x={1300 + i * 120} y={420} s={28} c={C.slate} mono o={S.lin('start', 10)}>{h}</Txt>)}
      {EXPO.filter((_, i) => S.f >= rowAt[i]).map((r, i) => (
        <React.Fragment key={i}>
          {[r.a, r.b, r.q, r.a + r.b * r.q].map((v, j) => <Txt key={j} x={1300 + j * 120} y={470 + i * 54} s={30} mono c={j === 3 ? W.proved : C.text} o={S.lin(rowAt[i], 10)}>{String(v)}</Txt>)}
        </React.Fragment>
      ))}
      <Lb at="zero" d={6} x={170} y={730} s={28} c={W.proved} wt={700}>q = 0: a = 13, so r = x¹³</Lb>
      <In at="two" x={170} y={800} from="up"><div style={{display: 'flex', gap: 24}}>
        <div style={{border: `2px solid ${SYM.mul}`, borderRadius: 12, padding: '8px 16px', background: rgba(SYM.mul, 0.1)}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>mul_assoc</div><div style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>regroup</div></div>
        <div style={{border: `2px solid ${SYM.one}`, borderRadius: 12, padding: '8px 16px', background: rgba(SYM.one, 0.1)}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>one_neutral</div><div style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>start from nothing</div></div>
      </div></In>
      <Lb at="any" x={800} y={830} s={32} c={W.proved} wt={800}>⇒ the proof works for any monoid</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0111 Declared and defined (a sign-writer's board)
export const S0111: React.FC = () => {
  const S = useS();
  const brush = (k: number) => S.ease('def', 26, k * 30);
  const hollow = [{t: 't', c: SYM.t, x: 300}, {t: 'one', c: SYM.one, x: 560}, {t: 'mul', c: SYM.mul, x: 930}];
  const solid = [{t: 'exp', x: 300, w: 270}, {t: 'fast_exp', x: 700, w: 720}];
  const by = 560;
  return (
    <>
      <H color={C.slate}>Declared and defined</H>
      <Svg>
        <defs>
          {solid.map((s, k) => <clipPath key={k} id={`brush${k}`}><rect x={s.x - 10} y={by - 120} width={(s.w + 20) * brush(k)} height={160} /></clipPath>)}
        </defs>
        <rect x={200} y={250} width={1520} height={420} rx={20} fill="#1c2a24" stroke="#5a4a32" strokeWidth={14} />
        {hollow.map(h => <text key={h.t} x={h.x} y={410} fontFamily={FONT} fontSize={130} fontWeight={800} fill="none" stroke={h.c} strokeWidth={4} opacity={S.lin('decl', 12)}>{h.t}</text>)}
        {solid.map((s, k) => <g key={s.t}>
          <text x={s.x} y={by + 20} fontFamily={MONO} fontSize={120} fontWeight={700} fill="none" stroke={rgba(C.text, 0.25)} strokeWidth={2} opacity={S.lin('decl', 12)}>{s.t}</text>
          <text x={s.x} y={by + 20} fontFamily={MONO} fontSize={120} fontWeight={700} fill={C.text} clipPath={`url(#brush${k})`}>{s.t}</text>
          {brush(k) > 0 && brush(k) < 1 ? <g transform={`translate(${s.x + s.w * brush(k)} ${by - 60}) rotate(30)`}>
            <rect x={-8} y={-110} width={16} height={100} rx={4} fill="#b88a52" /><rect x={-10} y={-14} width={20} height={34} rx={6} fill={C.text} />
          </g> : null}
        </g>)}
      </Svg>
      <Lb at="decl" d={10} x={1290} y={355} s={30} c={C.dim} it>declared: a name and a type</Lb>
      <Lb at="def" d={50} x={1300} y={530} s={30} c={C.text} it wt={700}>defined: a body</Lb>
      <ChipAt at="proved" x={300} y={720} name="exp_add" status="proved" size={30} />
      <ChipAt at="proved" d={10} x={640} y={720} name="exp_mul" status="proved" size={30} />
      <ChipAt at="proved" d={20} x={980} y={720} name="fast_exp" status="proved" size={30} />
      <Lb at="proved" d={30} x={300} y={820} s={32} c={W.proved} wt={700}>proved once, for every t, one and mul obeying the two axioms</Lb>
    </>
  );
};
