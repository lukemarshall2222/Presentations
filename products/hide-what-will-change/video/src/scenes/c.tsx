// Chapter 5: information hiding.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {Foot} from '../lib';
import {BufferStrip, BUF, BufState, ModuleBox, TokenChip, Illus, Quote, shade, lerp, clamp01, PUB, PRIV, DATA, TOK, CALL} from '../motifs';

// ---------------------------------------------------------------- shared helpers (this file)
/** Plays buffer states at given frames; marks slide between states. */
const useBuf = (steps: {f: number; i: number}[]) => {
  const S = useS();
  let k = 0;
  steps.forEach((s, j) => { if (S.f >= s.f) k = j; });
  const cur = BUF[steps[k].i];
  const prev = k > 0 ? BUF[steps[k - 1].i] : cur;
  const p = k > 0 ? interpolate(S.f, [steps[k].f, steps[k].f + 10], [0, 1], CL) : 1;
  // the rear mark wraps from cell 2 to 0 by sliding off the right end and in from the left
  const slide = (a: number, b: number) => (b < a ? (p < 0.5 ? lerp(a, 3, p * 2) : lerp(-1, b, (p - 0.5) * 2)) : lerp(a, b, p));
  return {st: cur, front: slide(prev.front, cur.front), rear: slide(prev.rear, cur.rear), k};
};
const OpLog: React.FC<{x: number; y: number; ops: {t: string; f: number; c?: string}[]; s?: number}> = ({x, y, ops, s = 30}) => {
  const S = useS();
  let active = -1;
  ops.forEach((o, i) => { if (S.f >= o.f) active = i; });
  return (
    <>
      {ops.map((o, i) => S.f >= o.f ? (
        <div key={i} style={{position: 'absolute', left: x, top: y + i * (s * 1.7), fontFamily: MONO, fontSize: s, fontWeight: 700, color: i === active ? (o.c || C.gold) : C.dim, opacity: Math.min(1, (S.f - o.f) / 8)}}>{o.t}</div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- S0501 What versus how
const PRIMES = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
export const S0501: React.FC = () => {
  const S = useS();
  const fl = S.ease('floors', 30);
  const wl = S.ease('wall', 24);
  const swap = S.ease('wall', 40, 75);
  const RX = 560, RW = 1260, cw = RW / 12;
  const AX = 110, AY = 780, acw = 64;           // array floor
  const LX = 1010, LY = 720;                    // linked floor
  // after the swap the linked floor slides into the middle and the array floor slides out
  const arrX = AX - swap * 700, arrO = 1 - swap;
  const lnkX = LX - swap * 445;
  return (
    <>
      <H color={C.gold}>What versus how</H>
      <In at="primes" x={RX} y={250} w={RW} from="fade"><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>abstract: one sequence</T></In>
      {PRIMES.map((p, i) => {
        const bob = Math.sin(S.f / 22 + i * 0.7) * 5;
        return S.on('primes', i * 2) ? (
          <div key={i} style={{position: 'absolute', left: RX + i * cw, top: 296 + bob, width: cw, textAlign: 'center', fontFamily: MONO, fontSize: 42, fontWeight: 700, color: DATA, opacity: S.sp('primes', i * 2)}}>{p}</div>
        ) : null;
      })}
      <In at="wall" d={10} x={100} y={262} w={400} h={110} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(CALL, 0.6)}`, background: rgba(CALL, 0.1), padding: '14px 20px'}}>
          <T s={26} w={800} c={CALL}>rest of the program</T>
          <T s={24} w={600} c={C.dim} mono>uses 7, 11, 13, …</T>
        </div>
      </In>
      {S.on('wall', 90) ? <In at="wall" d={90} x={100} y={384} w={400} from="fade"><T s={26} w={800} c={C.green}>unchanged ✓</T></In> : null}
      {/* light beams */}
      <Svg>
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.gold} stopOpacity={0.22} /><stop offset="1" stopColor={C.gold} stopOpacity={0.02} /></linearGradient>
        </defs>
        {fl > 0 ? (
          <>
            <polygon points={`${RX + 40},360 ${RX + RW / 2 - 40},360 ${arrX + 12 * acw},${AY - 10} ${arrX},${AY - 10}`} fill="url(#beam)" opacity={fl * arrO * (1 - wl * 0.6)} />
            <polygon points={`${RX + RW / 2 + 40},360 ${RX + RW - 40},360 ${lnkX + 800},${LY - 20} ${lnkX},${LY - 20}`} fill="url(#beam)" opacity={fl * (1 - wl * 0.6)} />
          </>
        ) : null}
      </Svg>
      {/* array floor */}
      {fl > 0 ? (
        <div style={{position: 'absolute', left: arrX, top: AY, opacity: fl * arrO}}>
          <div style={{position: 'absolute', left: 0, top: -50, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.slate, whiteSpace: 'nowrap'}}>an array</div>
          {PRIMES.map((p, i) => (
            <div key={i} style={{position: 'absolute', left: i * acw, top: 0, width: acw, height: acw + 6, boxSizing: 'border-box', border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: interpolate(fl, [0.5, 1], [0, 1], CL) > 0.5 ? DATA : rgba(DATA, 0.3)}}>{p}</div>
          ))}
          <div style={{position: 'absolute', left: -10, top: acw + 18, width: 12 * acw + 20, height: 14, borderRadius: 7, background: rgba(C.slate, 0.25)}} />
        </div>
      ) : null}
      {/* linked floor: two rows of six */}
      {fl > 0 ? (
        <div style={{position: 'absolute', left: lnkX, top: LY, opacity: fl}}>
          <div style={{position: 'absolute', left: 0, top: -50, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.slate, whiteSpace: 'nowrap'}}>linked cells</div>
          {PRIMES.map((p, i) => {
            const r = Math.floor(i / 6), c = r ? 5 - (i % 6) : i % 6;
            return (
              <div key={i} style={{position: 'absolute', left: c * 132, top: r * 120, width: 76, height: 58, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: DATA}}>{p}</div>
            );
          })}
          <svg width={820} height={260} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <defs><marker id="lk" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={C.teal} /></marker></defs>
            {[0, 1, 2, 3, 4].map(c => <line key={'a' + c} x1={c * 132 + 80} y1={29} x2={c * 132 + 126} y2={29} stroke={C.teal} strokeWidth={4} markerEnd="url(#lk)" />)}
            <path d={`M${5 * 132 + 78},29 C${5 * 132 + 130},29 ${5 * 132 + 130},149 ${5 * 132 + 80},149`} fill="none" stroke={C.teal} strokeWidth={4} markerEnd="url(#lk)" />
            {[5, 4, 3, 2, 1].map(c => <line key={'b' + c} x1={c * 132 - 4} y1={149} x2={(c - 1) * 132 + 82} y2={149} stroke={C.teal} strokeWidth={4} markerEnd="url(#lk)" />)}
          </svg>
          <div style={{position: 'absolute', left: -10, top: 196, width: 800, height: 14, borderRadius: 7, background: rgba(C.slate, 0.25)}} />
        </div>
      ) : null}
      {/* the wall: implementation hiding */}
      {wl > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 530, width: 1720 * wl, height: 40, borderRadius: 8, background: `${shade(2)}, #1c2445`, border: `2px solid ${rgba(C.slate, 0.8)}`, boxSizing: 'border-box', overflow: 'hidden'}}>
          <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.text, padding: '4px 18px', whiteSpace: 'nowrap'}}>implementation hiding · scope rules</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 A bounded buffer
export const S0502: React.FC = () => {
  const S = useS();
  const fA = S.at('put', 45), fB = S.at('put', 85), fG = S.at('get', 24);
  const b = useBuf([{f: 0, i: 0}, {f: fA, i: 1}, {f: fB, i: 2}, {f: fG, i: 3}]);
  const curl = S.on('curl') ? interpolate(S.f, [S.at('curl', 20), S.at('curl', 50), S.at('curl', 140), S.at('curl', 170)], [0, 1, 1, 0], CL) : 0;
  // public queue: oldest on the left (leaves left), newest enters on the right
  const q = S.f >= fG ? ['b'] : S.f >= fB ? ['a', 'b'] : S.f >= fA ? ['a'] : [];
  const lift = S.f >= fG ? interpolate(S.f, [fG, fG + 30], [0, 1], CL) : 0;
  const QX = 520, QY = 300, qc = 110;
  const BX = 600, BY = 640;
  return (
    <>
      <H color={C.gold}>A bounded buffer</H>
      <In at="rows" x={100} y={QY + 22} w={380}><T s={26} w={800} c={C.teal} style={{letterSpacing: 2, textTransform: 'uppercase'}}>public view</T><T s={26} w={500} c={C.dim}>a queue</T></In>
      <In at="rows" x={QX} y={QY} w={qc * 4 + 160} h={qc}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderTop: `3px solid ${rgba(C.teal, 0.7)}`, borderBottom: `3px solid ${rgba(C.teal, 0.7)}`}}>
          <div style={{position: 'absolute', left: -2, top: qc / 2 - 20, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>← out</div>
          <div style={{position: 'absolute', right: -2, top: qc / 2 - 20, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>← in</div>
        </div>
      </In>
      {S.on('rows') ? q.map((v, i) => (
        <div key={v} style={{position: 'absolute', left: QX + 100 + i * qc, top: QY + 14, width: qc - 28, height: qc - 28, borderRadius: 14, background: rgba(DATA, 0.18), border: `2.5px solid ${DATA}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: DATA}}>{v}</div>
      )) : null}
      {/* a lifted out of both rows by get() */}
      {lift > 0 && lift < 1 ? (
        <>
          <div style={{position: 'absolute', left: QX + 100, top: QY + 14 - lift * 90, width: qc - 28, height: qc - 28, borderRadius: 14, border: `2.5px solid ${DATA}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: DATA, opacity: 1 - lift}}>a</div>
          <div style={{position: 'absolute', left: BX, top: BY - lift * 90, width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 63, fontWeight: 700, color: DATA, opacity: 1 - lift}}>a</div>
        </>
      ) : null}
      <In at="rows" d={10} x={100} y={BY + 40} w={420}><T s={26} w={800} c={PRIV} style={{letterSpacing: 2, textTransform: 'uppercase'}}>private view</T><T s={26} w={500} c={C.dim}>3 cells, front and rear</T></In>
      <In at="rows" d={10} x={0} y={0} from="fade"><BufferStrip x={BX} y={BY} st={b.st} front={b.front} rear={b.rear} curl={curl} /></In>
      <OpLog x={1350} y={300} ops={[{t: 'put(a)', f: fA}, {t: 'put(b)', f: fB}, {t: 'get()  → a', f: fG, c: C.teal}]} s={34} />
      {S.on('curl', 40) ? (
        <>
          <Svg><Arrow x1={BX + 440} y1={BY - 130} x2={BX + 10} y2={BY - 130} bend={-50} at="curl" d={40} color={C.violet} w={5} dur={24} /></Svg>
          <In at="curl" d={50} x={BX + 480} y={BY - 200} w={320} from="fade"><T s={30} w={800} c={C.violet}>wraps around</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0503 Data invariants (pause)
export const S0503: React.FC = () => {
  const S = useS();
  // before the question: put(a), put(b), each time control goes inside the buffer and comes out
  const o1 = S.at('water', 150), o2 = S.at('water', 300);
  const inside = (o: number) => interpolate(S.f, [o, o + 8, o + 40, o + 52], [0, 1, 1, 0], CL);
  const ins = Math.max(inside(o1), inside(o2));
  const pre = useBuf([{f: 0, i: 0}, {f: o1 + 20, i: 1}, {f: o2 + 20, i: 2}]);
  // the answer plays the four operations on an empty strip
  const a0 = S.at('ans');
  const ans = useBuf([{f: 0, i: 0}, {f: a0 + 6, i: 1}, {f: a0 + 24, i: 2}, {f: a0 + 42, i: 3}, {f: a0 + 60, i: 4}]);
  const showQ = S.on('q');
  const b = showQ ? (S.on('ans') ? ans : {st: BUF[0], front: 0, rear: 0, k: 0}) : pre;
  const BX = 180, BY = 360;
  const wm = (1 - 0.85 * ins) * (1 - S.lin('q', 12));
  const opName = S.f >= o2 - 4 && S.f < o2 + 52 ? 'put(b)' : 'put(a)';
  return (
    <>
      <H color={C.gold}>Data invariants</H>
      <In at="water" x={0} y={0} from="fade"><BufferStrip x={BX} y={BY} st={b.st} front={b.front} rear={b.rear} /></In>
      {/* control inside the object */}
      {ins > 0 && !showQ ? (
        <div style={{position: 'absolute', left: BX - 20, top: BY - 100, width: 490, height: 350, borderRadius: 20, border: `3px solid ${rgba(C.gold, ins)}`, background: rgba(C.gold, 0.05 * ins)}}>
          <div style={{position: 'absolute', right: -190, top: 140, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, opacity: ins}}>{opName} ▸</div>
        </div>
      ) : null}
      {S.on('water') && wm > 0.01 ? (
        <div style={{position: 'absolute', left: 140, top: 640, width: 1640, opacity: wm}}>
          {['empty:  front = rear', 'full:   the cell after rear is front', 'between front and rear: in order of arrival'].map((t, i) => (
            <div key={i} style={{fontFamily: MONO, fontSize: 36, fontWeight: 700, color: rgba(C.teal, 0.55), lineHeight: 1.5, whiteSpace: 'pre', opacity: S.sp('water', 20 + i * 12)}}>{t}</div>
          ))}
          <div style={{position: 'absolute', right: 40, top: 0, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: rgba(C.teal, 0.7)}}>holds whenever control is outside</div>
        </div>
      ) : null}
      <In at="principle" out="q" x={760} y={330} w={1060} h={150}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.green, 0.6)}`, background: rgba(C.green, 0.08), padding: '22px 30px', display: 'flex', alignItems: 'center'}}>
          <T s={40} w={800} c={C.green}>Design an object around a data invariant.</T>
        </div>
      </In>
      {/* the question */}
      <In at="q" x={760} y={290} w={1060}>
        <div style={{boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.amber, 0.6)}`, background: rgba(C.amber, 0.07), padding: '24px 32px'}}>
          <T s={30} w={700} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Try it · 3 cells</T>
          <T s={38} w={700} mono style={{marginTop: 12}}>put(a) put(b) get() put(c)</T>
          <T s={36} w={700} style={{marginTop: 12}}>Can the buffer take another element?</T>
        </div>
      </In>
      <Ring x={1290} y={690} />
      {S.on('ans', 75) ? (
        <>
          <Svg><Arrow x1={BX + 75} y1={BY + 240} x2={BX + 225} y2={BY + 240} bend={50} at="ans" d={75} color={C.red} w={6} dur={16} /></Svg>
          <In at="ans" d={90} x={760} y={600} w={1060}>
            <T s={44} w={800} c={C.red}>No: full.</T>
            <T s={30} w={600} c={C.text} style={{marginTop: 8}}>It holds b c; rear has wrapped to the leftmost cell, and the cell after rear is front.</T>
            <T s={30} w={600} c={C.dim} style={{marginTop: 8}}>Three cells hold at most two elements.</T>
          </In>
        </>
      ) : null}
      {S.on('ans') ? <OpLog x={BX} y={BY + 300} ops={[{t: 'put(a)', f: a0 + 6}, {t: 'put(b)', f: a0 + 24}, {t: 'get()', f: a0 + 42}, {t: 'put(c)', f: a0 + 60}].map((o, i) => ({...o, t: o.t}))} s={26} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0504 Initialization and visible data
const Hand: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, zIndex: 6, display: 'flex', alignItems: 'center', gap: 8}}>
    <svg width={70} height={40}><path d="M66,20 L14,20 M28,6 L12,20 L28,34" stroke={C.red} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red, whiteSpace: 'nowrap'}}>Parser: <span style={{fontFamily: MONO}}>lookahead := plus</span></div>
  </div>
);
export const S0504: React.FC = () => {
  const S = useS();
  // zone 1: a new object's private cells, static until an init sweep at creation
  const sweep = S.ease('init', 40, 70);
  const Z1 = 100, Z2 = 700, Z3 = 1330;
  const reach = S.ease('thread', 50, 120);
  const snapP = S.lin('snap', 20);
  const hatch = S.ease('hatch', 30, 20);
  const vMove = S.ease('hatch', 30);
  const board = S.ease('board', 20);
  return (
    <>
      <H color={C.gold}>Initialization and visible data</H>
      {/* ---- zone 1 */}
      <In at="init" x={Z1} y={270} w={540}><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a new object</T></In>
      <In at="init" x={Z1} y={320} w={520} h={430}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2.5px solid ${rgba(PUB, 0.8)}`, background: `${shade()}, #0c1226`, padding: 26}}>
          {['front', 'rear'].map((nm, i) => {
            const done = sweep > (i + 0.6) / 2;
            const noise = '#%?&@$'[(Math.floor(S.f / 3) + i * 3) % 6];
            return (
              <div key={nm} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: i ? 24 : 10}}>
                <div style={{width: 130, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.slate}}>{nm}</div>
                <div style={{width: 120, height: 90, borderRadius: 10, border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: done ? DATA : rgba(C.slate, 0.7), background: done ? rgba(DATA, 0.12) : `repeating-linear-gradient(${(S.f * 37 + i * 50) % 180}deg, rgba(255,255,255,0.06) 0 2px, transparent 2px 5px)`}}>{done ? '0' : noise}</div>
              </div>
            );
          })}
          {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: Z1 - Z1 + 20 + sweep * 460, top: 20, width: 8, height: 390, background: C.gold, boxShadow: `0 0 18px ${C.gold}`}} /> : null}
        </div>
      </In>
      {S.on('init', 70) ? <In at="init" d={110} x={Z1} y={770} w={520}><T s={28} w={700} c={C.green}>init runs at creation, before any call</T></In> : null}

      {/* ---- zone 2: lookahead is public */}
      <In at="thread" x={Z2} y={270} w={560}><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>public variables</T></In>
      <In at="thread" x={0} y={0} from="fade">
        <ModuleBox x={Z2} y={320} w={500} name="Scanner" pub={['scan', 'lookahead', 'lookvalue']} priv={['ch', 'tok']} s={28} />
      </In>
      {S.on('thread') ? (
        <>
          <div style={{position: 'absolute', left: Z2 + 140, top: 880}}><TokenChip x={0} y={0} k="number" s={26} /></div>
          <Illus x={Z2 + 300} y={895} />
          <div style={{position: 'absolute', left: Z2, top: 848, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>next token in the input</div>
        </>
      ) : null}
      <Svg>
        {S.on('thread', 20) ? (snapP < 1 ? (
          <path d={`M${Z2 + 240},${452} C${Z2 + 470},${560} ${Z2 + 470},${800} ${Z2 + 220},${880}`} fill="none" stroke={snapP > 0 ? C.red : C.gold} strokeWidth={4} strokeDasharray="1600" strokeDashoffset={1600 * (1 - S.ease('thread', 30, 20))} opacity={1} />
        ) : (
          <>
            <path d={`M${Z2 + 240},452 C${Z2 + 400},520 ${Z2 + 430},${600 + 40 * snapP} ${Z2 + 420},${660 + 60 * snapP}`} fill="none" stroke={C.red} strokeWidth={4} opacity={0.8} />
            <path d={`M${Z2 + 400},${760 + 40 * snapP} C${Z2 + 450},800 ${Z2 + 380},860 ${Z2 + 220},880`} fill="none" stroke={C.red} strokeWidth={4} opacity={0.8} />
          </>
        )) : null}
      </Svg>
      {S.on('thread', 20) && !S.on('snap') ? <In at="thread" d={30} x={Z2 + 515} y={500} w={130} from="fade"><T s={22} w={700} c={C.gold}>is the next token</T></In> : null}
      {S.on('thread', 120) ? <Hand x={lerp(Z2 + 620, Z2 + 290, reach)} y={432} o={1 - S.lin('hatch', 10)} /> : null}
      {S.on('snap') ? <In at="snap" x={Z2} y={960} w={560} from="fade"><T s={26} w={800} c={C.red}>parser wrote it: no longer the next token</T></In> : null}

      {/* ---- zone 3: v behind getv / setv */}
      {S.on('hatch') ? (
        <>
          <In at="hatch" x={Z3} y={270} w={500}><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>hide it instead</T></In>
          <In at="hatch" x={0} y={0} from="fade"><ModuleBox x={Z3} y={320} w={490} name="M" pub={[]} priv={[]} ph={170} vh={240} s={28} /></In>
          <div style={{position: 'absolute', left: Z3 + 40, top: lerp(420, 620, vMove), fontFamily: MONO, fontSize: 40, fontWeight: 700, color: DATA}}>v</div>
          {[{t: 'getv()', x: Z3 + 30}, {t: 'setv(a)', x: Z3 + 260}].map((h, i) => (
            <div key={i} style={{position: 'absolute', zIndex: 6, left: h.x, top: 545 - 30 * hatch, width: 200, height: 60 * hatch, overflow: 'hidden', borderRadius: 8, background: rgba(C.teal, 0.18), border: `2.5px solid ${rgba(C.teal, hatch)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.teal}}>{h.t}</div>
          ))}
          {board > 0 ? [0, 1, 2].map(k => (
            <div key={k} style={{position: 'absolute', zIndex: 7, left: Z3 + 245, top: 505 + k * 26, width: 230, height: 20, borderRadius: 3, background: '#8a6a44', border: '1.5px solid #5a4428', transform: `rotate(${k === 1 ? -6 : 5}deg) translateX(${(1 - board) * 300}px)`, opacity: board}} />
          )) : null}
          {S.on('board', 10) ? <In at="board" d={10} x={Z3} y={820} w={500}><T s={34} w={800} c={C.teal}>read-only</T></In> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0505 Hiding is not design
const TILE_A = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]];
const TILE_B = [[1, 0], [0, 1], [2, 1], [0, 0], [2, 0], [1, 1]];
const TILE_C = [[0, 0], [2, 1], [1, 1], [2, 0], [0, 1], [1, 0]];
export const S0505: React.FC = () => {
  const S = useS();
  const span = Math.max(60, S.at('bar') - S.at('peg'));
  const r1 = S.ease('peg', 30, span * 0.35), r2 = S.ease('peg', 30, span * 0.7);
  const pry = S.ease('bar', 30, 20);
  const BX = 120, BY = 280, BW = 960, BH = 600;
  const pos = (i: number) => {
    const a = TILE_A[i] || TILE_B[i], b = TILE_B[i], c = TILE_C[i];
    const gx = lerp(lerp(a[0], b[0], r1), c[0], r2), gy = lerp(lerp(a[1], b[1], r1), c[1], r2);
    return {x: BX + 60 + gx * 300, y: BY + 70 + gy * 260};
  };
  return (
    <>
      <H color={C.gold}>Hiding is not design</H>
      <In at="peg" x={BX} y={BY} w={BW} h={BH} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 16, background: `radial-gradient(${rgba('#000000', 0.55)} 4px, transparent 5px) 0 0 / 40px 40px, #6b5537`, border: '6px solid #4a3a25', boxSizing: 'border-box'}} />
      </In>
      {[0, 1, 2, 3, 4, 5].map(i => {
        if (i === 5 && r1 <= 0) return null;
        const p = pos(i);
        const open = i === 2 ? pry : 0;
        const lifted = Math.sin(Math.PI * Math.min(1, Math.max(r1 * (1 - r2), r2 > 0 && r2 < 1 ? 1 : 0))) * 8;
        return S.on('peg', i * 4) ? (
          <div key={i} style={{position: 'absolute', left: p.x, top: p.y - lifted, width: 240, height: 180, opacity: i === 5 ? r1 : S.sp('peg', i * 4)}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 240, height: 180, borderRadius: 14, background: '#0c1226', border: `2.5px solid ${rgba(C.teal, 0.85)}`, boxShadow: '0 12px 22px rgba(0,0,0,0.5)'}}>
              <div style={{position: 'absolute', left: 20, top: 70, fontFamily: MONO, fontSize: 24, color: C.slate, opacity: open}}>decisions…</div>
            </div>
            <div style={{position: 'absolute', left: 0, top: 0, width: 240, height: 180, borderRadius: 14, background: `${shade(2.2)}, #141b33`, border: `2.5px solid ${rgba(C.teal, 0.85)}`, boxSizing: 'border-box', transformOrigin: '50% 0%', transform: `perspective(700px) rotateX(${open * 70}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim}}>MODULE</div>
          </div>
        ) : null;
      })}
      {S.on('peg', span * 0.35) ? <In at="peg" d={span * 0.35} x={BX} y={BY + BH + 24} w={BW}><T s={28} w={700} c={C.dim}>Rearranged as the program grows; every lid stays shut.</T></In> : null}
      {/* crowbar */}
      {S.on('bar') ? (() => {
        const p = pos(2);
        return (
          <div style={{position: 'absolute', zIndex: 4, left: p.x + 120, top: p.y + 6, width: 300, height: 30, transformOrigin: '0% 50%', transform: `rotate(${lerp(-10, -32, pry)}deg)`, opacity: S.lin('bar', 10)}}>
            <div style={{width: 300, height: 18, marginTop: 6, borderRadius: 9, background: 'linear-gradient(180deg,#d65c5c,#8e2f2f)'}} />
            <div style={{position: 'absolute', left: 90, top: -34, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red}}>speed</div>
          </div>
        );
      })() : null}
      <In at="rules" x={1160} y={290} w={660}>
        <T s={24} w={800} c={C.gold} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Two rules of optimization</T>
        <T s={24} w={700} c={C.dim} style={{marginTop: 4}}>M. A. Jackson · 1975</T>
      </In>
      <In at="rules" d={10} x={1160} y={400} w={660} h={150}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, background: '#f4ecd6', color: '#2a2418', padding: '26px 30px', boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#8a2f2f'}}>Rule 1</div>
          <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800}}>Don’t do it.</div>
        </div>
      </In>
      <In at="yet" x={1160} y={590} w={660} h={150}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, background: '#f4ecd6', color: '#2a2418', padding: '26px 30px', boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#8a2f2f'}}>Rule 2</div>
          <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800}}>Don’t do it <span style={{position: 'relative'}}>yet<span style={{position: 'absolute', left: 0, bottom: -4, height: 6, width: `${100 * S.ease('yet', 16, 18)}%`, background: C.red, borderRadius: 3}} /></span>.</div>
        </div>
      </In>
    </>
  );
};
