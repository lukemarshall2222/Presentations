// Chapters 6 to 8: exceptions (the fire alarm), Little Quilt built in ML, close.
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {QuiltView, Piece, Listing, Fx, Illus, Quilt, Square, turn, sew, pile, qa, qb, Q2, showLines, ENCODE, mlText, qSize, lerp, clamp01, ARCS, BANDS} from '../motifs';

type S_ = ReturnType<typeof useS>;
type Kk = string | number;
/** A frame a fraction f of the way from cue a to cue b ('END' = end of the scene). */
const btw = (S: S_, a: Kk | 'END', b: Kk | 'END', f: number) => {
  const A = a === 'END' ? S.dur - 20 : S.at(a), B = b === 'END' ? S.dur - 20 : S.at(b);
  return Math.round(A + (B - A) * f);
};
const ramp = (S: S_, fr: number, len = 14) => interpolate(S.f, [fr, fr + len], [0, 1], CL);
const Show: React.FC<{S: S_; at: number; x: number; y: number; w?: number; children?: React.ReactNode; from?: number}> = ({S, at, x, y, w, children}) => {
  const p = ramp(S, at, 12);
  if (p <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${(1 - p) * 18}px)`}}>{children}</div>;
};
const Cap: React.FC<{c?: string; s?: number; children?: React.ReactNode}> = ({c = C.text, s = 28, children}) => (
  <div style={{fontFamily: FONT, fontSize: s, fontWeight: 700, color: c, lineHeight: 1.3}}>{children}</div>
);
const Mono: React.FC<{c?: string; s?: number; children?: React.ReactNode}> = ({c = C.text, s = 28, children}) => (
  <span style={{fontFamily: MONO, fontSize: s, fontWeight: 600, color: c, whiteSpace: 'pre'}}>{children}</span>
);

// ---------------------------------------------------------------- the fire alarm (recurring through S6, callback in S7.2)
const RED = '#e8484f';
const Alarm: React.FC<{x: number; y: number; label: string; pulled?: number; ringing?: boolean; f: number; s?: number; o?: number}> = ({x, y, label, pulled = 0, ringing, f, s = 1, o = 1}) => {
  const wob = ringing ? Math.sin(f * 1.6) * 9 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 180 * s, height: 320 * s, opacity: o, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      {/* bell */}
      <svg width={180} height={110} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <g transform={`rotate(${wob} 90 20)`}>
          <path d="M60,80 Q60,30 90,26 Q120,30 120,80 L128,90 L52,90 Z" fill={ringing ? '#ffcf5c' : '#7d6a3a'} stroke="#2a2418" strokeWidth={3} />
          <circle cx={90} cy={96} r={7} fill={ringing ? '#ffcf5c' : '#7d6a3a'} />
        </g>
        {ringing ? [0, 1, 2].map(i => (
          <g key={i} opacity={0.5 + 0.5 * Math.sin(f * 0.4 + i)}>
            <path d={`M${36 - i * 12},${40 + i * 6} Q${28 - i * 12},60 ${36 - i * 12},${80 - i * 6}`} stroke="#ffcf5c" strokeWidth={4} fill="none" />
            <path d={`M${144 + i * 12},${40 + i * 6} Q${152 + i * 12},60 ${144 + i * 12},${80 - i * 6}`} stroke="#ffcf5c" strokeWidth={4} fill="none" />
          </g>
        )) : null}
      </svg>
      {/* pull station */}
      <div style={{position: 'absolute', left: 20, top: 120, width: 140, height: 150, borderRadius: 14, background: RED, border: '3px solid #8f1d24', boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 20, letterSpacing: 2, color: '#fff'}}>ALARM</div>
        <div style={{position: 'absolute', left: 30, top: 52 + pulled * 46, width: 80, height: 30, borderRadius: 6, background: '#fff', border: '2px solid #8f1d24', fontFamily: FONT, fontWeight: 900, fontSize: 18, color: RED, textAlign: 'center', lineHeight: '28px'}}>PULL</div>
      </div>
      <div style={{position: 'absolute', left: -20, right: -20, top: 282, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text}}>{label}</div>
    </div>
  );
};
/** A fire warden: a figure with an armband naming the one exception it answers. */
const Warden: React.FC<{x: number; y: number; band: string; step?: number; o?: number; s?: number; c?: string}> = ({x, y, band, step = 0, o = 1, s = 1, c = C.teal}) => (
  <div style={{position: 'absolute', left: x + step * 40, top: y, width: 140, height: 220, opacity: o, transform: `scale(${s})`, transformOrigin: '0 0'}}>
    <svg width={140} height={220} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={70} cy={40} r={28} fill="#e9d6b8" stroke="#2a2418" strokeWidth={3} />
      <path d="M34,72 Q70,58 106,72 L116,180 L24,180 Z" fill={rgba(c, 0.85)} stroke="#2a2418" strokeWidth={3} />
      <rect x={16} y={96} width={108} height={30} rx={6} fill="#fff4c2" stroke="#2a2418" strokeWidth={2} />
    </svg>
    <div style={{position: 'absolute', left: 16, width: 108, top: 98, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 21, color: '#2a2418'}}>{band}</div>
    <div style={{position: 'absolute', left: -30, right: -30, top: 188, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim}}>handler</div>
  </div>
);

// ---------------------------------------------------------------- S0601 Raising
export const S0601: React.FC = () => {
  const S = useS();
  const pullHd = btw(S, 'alarm', 'member', 0.32);
  const pHd = ramp(S, pullHd, 10);
  const lisp = btw(S, 'alarm', 'member', 0.62);
  const declare = btw(S, 'member', 'END', 0.08);
  const mem1 = btw(S, 'member', 'END', 0.42);
  const mem2 = btw(S, 'member', 'END', 0.78);
  const pNo = ramp(S, mem2 + 8, 10);
  const memberOn = S.on('member');
  return (
    <>
      <H color={RED}>Raising</H>
      <In at="alarm" d={6} x={100} y={290} w={760}>
        <Listing x={0} y={0} w={760} s={30} code={'hd [];\n> uncaught exception Hd'} />
      </In>
      <Show S={S} at={lisp} x={100} y={460} w={760}>
        <Cap s={26} c={C.dim}>For such cases, Lisp programs often return the empty list, and C programs often return 0.</Cap>
        <div style={{height: 10}} />
        <Cap s={28} c={C.gold}>ML makes the failure explicit.</Cap>
      </Show>
      {memberOn ? (
        <In at="member" x={100} y={620} w={860}>
          <Listing x={0} y={0} w={860} s={24} code={`exception Nomatch;\nfun member(a, x) =\n  if null(x) then raise Nomatch\n  else if a = hd(x) then x\n  else member(a, tl(x));`} />
        </In>
      ) : null}
      <Show S={S} at={mem1} x={1010} y={640} w={820}>
        <Listing x={0} y={0} w={820} s={24} code={'member(3, [1,2,3,1,2,3]);\n> val it = [3,1,2,3] : int list'} />
      </Show>
      <Show S={S} at={mem2} x={1010} y={790} w={820}>
        <Listing x={0} y={0} w={820} s={24} code={'member(4, []);\n> uncaught exception Nomatch'} />
      </Show>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: memberOn ? 0.35 + 0.65 * (1 - ramp(S, S.at('member'), 12)) : 1}}>
        <Alarm x={1080} y={250} label="Hd" pulled={pHd} ringing={S.f >= pullHd + 6 && !memberOn} f={S.f} s={0.95} />
      </div>
      {S.on(declare) ? <Alarm x={1440} y={250} label="Nomatch" pulled={pNo} ringing={S.f >= mem2 + 14} f={S.f} s={0.95} o={ramp(S, declare, 12)} /> : null}
      {S.f >= pullHd + 6 && !memberOn ? <Show S={S} at={pullHd + 6} x={1000} y={570} w={420}><Cap c={RED} s={26}>uncaught exception Hd</Cap></Show> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 Handling (pause)
export const S0602: React.FC = () => {
  const S = useS();
  const r1 = btw(S, 'warden', 'q', 0.42);
  const r2 = btw(S, 'warden', 'q', 0.62);
  const ans = S.at('ans');
  const qOn = S.on('q');
  const fadeTop = qOn ? 1 - ramp(S, S.at('q'), 10) : 1;
  const ansOn = S.on('ans');
  return (
    <>
      <H color={RED}>Handling</H>
      <div style={{position: 'absolute', inset: 0, opacity: fadeTop}}>
        {fadeTop > 0 ? (
          <>
            <In at="warden" d={4} x={100} y={280} w={1100}>
              <div style={{padding: '18px 26px', borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`}}>
                <Mono s={30}>expression <span style={{color: C.violet}}>handle</span> name =&gt; expression2</Mono>
                <div style={{marginTop: 10}}><Cap s={24} c={C.dim}>like the first expression, unless <i>name</i> is raised while it is evaluated; then expression2 gives the result</Cap></div>
              </div>
            </In>
            <Warden x={1380} y={300} band="Oops" step={S.f >= r2 + 10 && S.f < (S.at('q')) ? ramp(S, r2 + 10, 10) : 0} />
            <Show S={S} at={r1} x={100} y={500} w={1100}>
              <Listing x={0} y={0} w={760} s={28} code={'2+3 handle Oops => 0;\n> val it = 5 : int'} />
              <div style={{position: 'absolute', left: 790, top: 30}}><Cap s={26} c={C.dim}>no alarm: the handler is ignored</Cap></div>
            </Show>
            <Show S={S} at={r2} x={100} y={660} w={1100}>
              <Listing x={0} y={0} w={760} s={28} code={'(raise Oops) handle Oops => 0;\n> val it = 0 : int'} />
              <div style={{position: 'absolute', left: 790, top: 30}}><Cap s={26} c={C.green}>the Oops warden answers</Cap></div>
            </Show>
            {S.on(r2) ? <Alarm x={1600} y={480} label="Oops" pulled={ramp(S, r2, 8)} ringing={S.f >= r2 + 6 && S.f < r2 + 22} f={S.f} s={0.85} /> : null}
          </>
        ) : null}
      </div>
      {qOn ? (
        <>
          <In at="q" x={100} y={300} w={1000}>
            <div style={{padding: '20px 28px', borderRadius: 16, background: rgba(C.amber, 0.08), border: `2px solid ${rgba(C.amber, 0.6)}`}}>
              <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, letterSpacing: 2, color: C.amber}}>TRY IT</div>
              <div style={{marginTop: 8}}><Mono s={32}>(raise Other) handle Oops =&gt; 0;</Mono></div>
              <div style={{marginTop: 10}}><Cap s={28}>What happens?</Cap></div>
            </div>
          </In>
          <Ring x={1500} y={420} />
        </>
      ) : null}
      {ansOn ? (
        <>
          <Alarm x={1280} y={520} label="Other" pulled={ramp(S, ans, 8)} ringing={S.f >= ans + 6} f={S.f} s={0.85} />
          <Warden x={1560} y={600} band="Oops" o={ramp(S, ans, 10)} s={0.9} />
          <Show S={S} at={ans + 18} x={100} y={560} w={1100}>
            <Listing x={0} y={0} w={900} s={28} code={'(raise Other) handle Oops => 0;\n> uncaught exception Other'} />
            <div style={{marginTop: 22}}><Cap s={28} c={C.gold}>A handler for Oops has no effect on other exceptions.</Cap></div>
          </Show>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0603 Handlers along the call chain
const Floor: React.FC<{x: number; y: number; w: number; name: string; note: string; lit: number; c?: string}> = ({x, y, w, name, note, lit, c = C.blue}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 120, boxSizing: 'border-box', border: `3px solid ${rgba(c, 0.8)}`, background: lit > 0 ? rgba('#ffcf5c', 0.06 + 0.22 * lit) : '#101833', borderRadius: 10}}>
    <div style={{position: 'absolute', left: 18, top: 14}}><Mono s={36} c={C.text}>{name}</Mono></div>
    <div style={{position: 'absolute', left: 18, top: 70}}><Cap s={22} c={C.dim}>{note}</Cap></div>
    {lit > 0 ? <div style={{position: 'absolute', right: 16, top: 16, width: 34, height: 34, borderRadius: 17, background: '#ffcf5c', opacity: lit, boxShadow: '0 0 18px #ffcf5c'}} /> : null}
  </div>
);
export const S0603: React.FC = () => {
  const S = useS();
  // the call chain f -> g -> h, the alarm at h rings floor by floor upward
  const pull = btw(S, 'floors', 'sub', 0.35);
  const ringAt = (k: number) => pull + 10 + k * 18; // h, g, f
  const lit = (k: number) => (S.f >= ringAt(k) ? 1 : 0) * (S.on('sub') ? 0.4 : 1);
  const caught = ringAt(2) + 10;
  const subOn = S.on('sub');
  const sPull = btw(S, 'sub', 'fetch', 0.45);
  const fetchOn = S.on('fetch');
  const pats = [btw(S, 'fetch', 'END', 0.3), btw(S, 'fetch', 'END', 0.5), btw(S, 'fetch', 'END', 0.7)];
  const dimLeft = subOn ? 0.35 : 1;
  return (
    <>
      <H color={RED}>Handlers along the call chain</H>
      <div style={{position: 'absolute', inset: 0, opacity: dimLeft}}>
        <In at="floors" d={4} x={0} y={0}>
          <Floor x={140} y={280} w={560} name="f" note="calls g · has a handler" lit={lit(2)} />
          <Floor x={140} y={410} w={560} name="g" note="calls h" lit={lit(1)} />
          <Floor x={140} y={540} w={560} name="h" note="raises" lit={lit(0)} />
        </In>
        {S.on('floors') ? <Alarm x={520} y={548} label="" pulled={ramp(S, pull, 8)} ringing={S.f >= pull + 6 && S.f < caught + 10} f={S.f} s={0.34} /> : null}
        <Warden x={560} y={260} band="E" s={0.55} o={ramp(S, S.at('floors') + 10, 10)} />
        <Show S={S} at={caught} x={140} y={690} w={600}>
          <Cap s={26} c={C.green}>Handlers are sought along h, g, f: the first one found catches it.</Cap>
        </Show>
      </div>
      {subOn && ramp(S, S.at('fetch'), 8) < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - ramp(S, S.at('fetch'), 8)}}>
        <In at="sub" x={800} y={270} w={1020}>
          <Listing x={0} y={0} w={1020} s={23} code={`exception Neg;\nfun s(m,n) : int =\n  if m >= n then m-n else raise Neg;\nfun subtract(m,n) = s(m,n) handle Neg => 0;\nsubtract(5,3);\n> val it = 2 : int\nsubtract(5,15);\n> val it = 0 : int`} hl={[{at: sPull, a: 7, b: 8, c: C.green, until: 'fetch'}]} />
        </In>
        </div>
      ) : null}
      {subOn ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: fetchOn ? 0.35 : 1}}>
          <Floor x={800} y={690} w={420} name="subtract" note="handle Neg => 0" lit={S.f >= sPull + 26 ? 1 : 0} c={C.teal} />
          <Floor x={800} y={820} w={420} name="s(5,15)" note="raise Neg" lit={S.f >= sPull + 8 ? 1 : 0} c={C.teal} />
          {S.on(sPull) ? <Alarm x={1250} y={760} label="Neg" pulled={ramp(S, sPull, 8)} ringing={S.f >= sPull + 6 && S.f < sPull + 30} f={S.f} s={0.6} /> : null}
          <Show S={S} at={sPull + 30} x={1480} y={780} w={340}><Cap s={30} c={C.green}>result: 0</Cap></Show>
        </div>
      ) : null}
      {fetchOn ? (
        <>
          <In at="fetch" x={800} y={270} w={1020}>
            <div style={{background: C.bg, borderRadius: 18}}>
              <Listing x={0} y={0} w={1020} s={23} code={`fun fetch(a, nil) = raise Notfound\n  | fetch(a, pat::rest) =\n      match(a, pat) handle Nomatch => fetch(a, rest)`} />
            </div>
          </In>
          {['pattern 1', 'pattern 2', 'pattern 3'].map((p, i) => {
            const o = ramp(S, pats[i], 10);
            const ok = i === 2;
            return o > 0 ? (
              <div key={i} style={{position: 'absolute', left: 820 + i * 330, top: 470, width: 300, opacity: o, padding: '16px 18px', boxSizing: 'border-box', borderRadius: 14, background: '#101833', border: `2.5px solid ${ok ? C.green : RED}`}}>
                <Mono s={26}>{p}</Mono>
                <div style={{marginTop: 8}}><Cap s={22} c={ok ? C.green : RED}>{ok ? 'match succeeds ✓' : 'Nomatch → try the rest'}</Cap></div>
              </div>
            ) : null;
          })}
          <Show S={S} at={pats[0]} x={1590} y={420}><Illus x={0} y={0} /></Show>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0701 Quilts as types
export const S0701: React.FC = () => {
  const S = useS();
  const tStart = btw(S, 'pieces', 'types', 0.45), sStart = btw(S, 'pieces', 'types', 0.7);
  const rot = interpolate(S.f, [tStart, tStart + 18], [0, 90], CL);
  const typesOn = S.on('types');
  const piecesO = typesOn ? 1 - 0.6 * ramp(S, S.at('types'), 12) : 1;
  const box = (k: number) => ramp(S, btw(S, 'types', 'END', 0.08 + k * 0.17), 12);
  const slot = btw(S, 'types', 'END', 0.78);
  const B = [{t: 'quilt = row list', c: C.violet}, {t: 'row = square list', c: C.blue}, {t: 'square = texture * direction', c: C.teal}];
  return (
    <>
      <H color={C.gold}>A little language, built in ML</H>
      <div style={{position: 'absolute', inset: 0, opacity: piecesO}}>
        <In at="pieces" d={4} x={130} y={290}><Piece x={0} y={0} s={150} sq={['arcs', 'ne']} /><div style={{position: 'absolute', left: 0, width: 150, top: 160, textAlign: 'center'}}><Mono s={30}>a</Mono></div></In>
        <In at="pieces" d={10} x={330} y={290}><Piece x={0} y={0} s={150} sq={['bands', 'ne']} /><div style={{position: 'absolute', left: 0, width: 150, top: 160, textAlign: 'center'}}><Mono s={30}>b</Mono></div></In>
        <Show S={S} at={btw(S, 'pieces', 'types', 0.2)} x={130} y={520} w={760}><Cap s={24} c={C.dim}>arcs and bands, each with a dot in its north-east corner</Cap></Show>
        {S.on(tStart) ? (
          <div style={{position: 'absolute', left: 640, top: 290, opacity: ramp(S, tStart, 8)}}>
            <Piece x={0} y={0} s={150} sq={['arcs', 'ne']} rot={rot} />
            <div style={{position: 'absolute', left: -20, width: 190, top: 160, textAlign: 'center'}}><Mono s={26} c={C.gold}>turn a</Mono></div>
          </div>
        ) : null}
        {S.on(sStart) ? (
          <div style={{position: 'absolute', left: 860, top: 290, opacity: ramp(S, sStart, 8)}}>
            <QuiltView x={0} y={0} q={sew(qa, qb)} s={150} />
            <div style={{position: 'absolute', left: 0, width: 300, top: 160, textAlign: 'center'}}><Mono s={26} c={C.gold}>sew(a, b)</Mono></div>
          </div>
        ) : null}
        <Show S={S} at={btw(S, 'pieces', 'types', 0.85)} x={1220} y={300} w={600}>
          <Cap s={28}>ML needs only four definitions:</Cap>
          <div style={{marginTop: 10}}><Mono s={32} c={C.gold}>a · b · sew · turn</Mono></div>
        </Show>
      </div>
      {typesOn ? (
        <>
          {B.map((b, k) => {
            const o = box(k);
            const pad = 38 * k;
            return o > 0 ? (
              <div key={k} style={{position: 'absolute', left: 120 + pad, top: 590 + pad, width: 880 - 2 * pad, height: 410 - 2 * pad, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${b.c}`, background: rgba(b.c, 0.05), opacity: o}}>
                <div style={{position: 'absolute', left: 16, top: 6}}><Mono s={24} c={b.c}>{b.t}</Mono></div>
              </div>
            ) : null;
          })}
          {box(3) > 0 ? (
            <div style={{position: 'absolute', left: 240, top: 716, width: 640, height: 164, boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${C.gold}`, opacity: box(3)}}>
              <div style={{position: 'absolute', left: 16, top: 6}}><Mono s={24} c={C.gold}>(texture, direction)</Mono></div>
              {S.on(slot) ? (
                <div style={{position: 'absolute', left: 30, top: 50, opacity: ramp(S, slot, 10), transform: `translateY(${(1 - ramp(S, slot, 14)) * -60}px)`}}>
                  <QuiltView x={0} y={0} q={qa} s={90} />
                  <div style={{position: 'absolute', left: 110, top: 26, whiteSpace: 'nowrap'}}><Mono s={28} c={C.text}>(arcs, ne)  =  a</Mono></div>
                </div>
              ) : null}
            </div>
          ) : null}
          <In at="types" d={6} x={1060} y={590} w={760}>
            <Listing x={0} y={0} w={760} s={22} code={`datatype texture = arcs | bands;\ndatatype direction = ne | se | sw | nw;\ntype square = texture * direction;\ntype row = square list;\ntype quilt = row list;\nval a = [[(arcs, ne)]];\nval b = [[(bands, ne)]];`} />
          </In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 sew
const L2: Quilt = [[['arcs', 'ne'], ['arcs', 'sw']], [['bands', 'sw'], ['arcs', 'ne']]];
const R2: Quilt = [[['arcs', 'sw'], ['arcs', 'se']], [['arcs', 'nw'], ['bands', 'se']]];
export const S0702: React.FC = () => {
  const S = useS();
  const s = 100;
  const row = (k: number) => btw(S, 'hook', 'fail', 0.3 + k * 0.22);
  const joined = btw(S, 'hook', 'fail', 0.82);
  const res = sew(L2, R2);
  const failOn = S.on('fail');
  const dim = failOn ? 0.3 : 1;
  const tall = pile(qa, qb); // 2 rows
  const hook2 = btw(S, 'fail', 'END', 0.35);
  return (
    <>
      <H color={C.gold}>sew</H>
      <In at="hook" d={4} x={1080} y={270} w={760}>
        <Listing x={0} y={0} w={760} s={23} code={`fun sew([], []) : quilt = []\n  | sew(r::x, s::y) = (r@s) :: sew(x, y)\n  | sew(_) = raise fail;`} hl={[{at: row(0), a: 2, b: 2, c: C.gold, until: 'fail'}]} />
      </In>
      <div style={{position: 'absolute', inset: 0, opacity: dim}}>
        {[0, 1].map(k => {
          const p = interpolate(S.f, [row(k), row(k) + 16], [0, 1], CL);
          const y = 300 + k * s;
          return (
            <React.Fragment key={k}>
              <In at="hook" d={6} x={0} y={0}>
                <QuiltView x={120 + p * 60} y={y} q={[L2[k]]} s={s} />
                <QuiltView x={520 - p * 140} y={y} q={[R2[k]]} s={s} />
              </In>
              {p > 0.85 ? <div style={{position: 'absolute', left: 365, top: y + s / 2 - 22, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold, background: C.bg, padding: '2px 8px', borderRadius: 8, border: `2px solid ${C.gold}`}}>r@s</div> : null}
            </React.Fragment>
          );
        })}
        <Show S={S} at={btw(S, 'hook', 'fail', 0.12)} x={120} y={520} w={900}>
          <Mono s={21} c={C.dim}>{mlText(L2)}</Mono><br /><Mono s={21} c={C.dim}>{mlText(R2)}</Mono>
        </Show>
        <Show S={S} at={joined} x={120} y={610} w={900}>
          <Cap s={24} c={C.green}>sew of the two, row by row:</Cap>
          <div style={{marginTop: 6}}><Mono s={21} c={C.text}>{mlText(res)}</Mono></div>
        </Show>
      </div>
      {failOn ? (
        <>
          <In at="fail" x={0} y={0}>
            <QuiltView x={140} y={720} q={tall} s={90} label="pile(a, b): 2 rows" />
            <QuiltView x={440 + (S.f >= hook2 ? 0 : 0)} y={720} q={qa} s={90} label="a: 1 row" />
          </In>
          <Show S={S} at={btw(S, 'fail', 'END', 0.15)} x={140} y={680} w={600}><Cap s={22} c={C.dim}>different heights</Cap></Show>
          {S.on(hook2) ? (
            <>
              <div style={{position: 'absolute', left: 250, top: 852, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: RED}}>row 2 → nothing to hook</div>
              <Alarm x={760} y={690} label="fail" pulled={ramp(S, hook2 + 6, 8)} ringing={S.f >= hook2 + 12} f={S.f} s={0.85} />
              <Show S={S} at={hook2 + 14} x={940} y={820} w={500}><Mono s={30} c={RED}>raise fail</Mono></Show>
            </>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0703 turn
const X: Quilt = [
  [['arcs', 'ne'], ['arcs', 'ne'], ['bands', 'ne'], ['bands', 'ne']],
  [['bands', 'ne'], ['arcs', 'ne'], ['arcs', 'ne'], ['bands', 'ne']],
  [['bands', 'ne'], ['bands', 'ne'], ['arcs', 'ne'], ['arcs', 'ne']],
];
export const S0703: React.FC = () => {
  const S = useS();
  const s = 90, X0 = 120, Y0 = 300;
  const T = turn(X);
  const st = [0.12, 0.32, 0.52, 0.74].map(f => btw(S, 'column', 'rest', f));
  const lift = interpolate(S.f, [st[0], st[0] + 16], [0, 1], CL);
  const spin = interpolate(S.f, [st[1], st[1] + 18], [0, 90], CL);
  const lay = interpolate(S.f, [st[2], st[2] + 24], [0, 1], CL);
  const restOn = S.on('rest');
  const rowAt = (k: number) => btw(S, 'rest', 'END', 0.12 + k * 0.17);
  const RX = 1000, RY = 330;
  const col = X.map(r => r[0]);
  return (
    <>
      <H color={C.gold}>turn</H>
      <In at="column" d={4} x={0} y={0}>
        {X.map((r, i) => r.map((sq, j) => j === 0 && lift > 0 ? null : <Piece key={i + '_' + j} x={X0 + j * s} y={Y0 + i * s} s={s} sq={sq} o={restOn && j > 0 ? 1 : restOn ? 0.15 : 1} />))}
        <div style={{position: 'absolute', left: X0, top: Y0 + 3 * s + 12}}><Mono s={24} c={C.dim}>x : 3 rows × 4</Mono></div>
      </In>
      {/* the left column, lifted, spun, reversed and laid down */}
      {lift > 0 && !restOn ? col.map((sq, i) => {
        const cx = X0 - 30 * lift, cy = Y0 + i * s;
        const tx = RX + (2 - i) * s, ty = RY;
        const x = lerp(cx, tx, lay), y = lerp(cy, ty, lay);
        return <Piece key={i} x={x} y={y} s={s} sq={sq} rot={spin} />;
      }) : null}
      <div style={{position: 'absolute', left: 120, top: 640}}>
        <Show S={S} at={st[0]} x={0} y={0} w={800}><Mono s={26} c={C.gold}>map hd x</Mono><span style={{marginLeft: 14}}><Cap s={22} c={C.dim}>{'' }</Cap></span></Show>
        <Show S={S} at={st[0] + 6} x={0} y={36} w={800}><Mono s={22} c={C.dim}>{'[' + col.map(q => `(${q[0]},${q[1]})`).join(', ') + ']'}</Mono></Show>
        <Show S={S} at={st[1]} x={0} y={80} w={800}><Mono s={26} c={C.gold}>map (turnsq o hd) x</Mono><Cap s={22} c={C.dim}>clockwise: ne → se → sw → nw → ne</Cap></Show>
        <Show S={S} at={st[2]} x={0} y={160} w={800}><Mono s={26} c={C.gold}>rev (map (turnsq o hd) x)</Mono></Show>
        <Show S={S} at={st[2] + 20} x={0} y={198} w={800}><Mono s={22} c={C.green}>{'[' + T[0].map(q => `(${q[0]},${q[1]})`).join(', ') + ']'}</Mono></Show>
      </div>
      <Show S={S} at={st[3]} x={120} y={900} w={1700}>
        <Listing x={0} y={0} w={1300} s={26} code={'turn x = rev (map (turnsq o hd) x) :: turn (map tl x)'} />
      </Show>
      <Show S={S} at={st[2]} x={RX} y={RY - 50} w={500}><Cap s={24} c={C.dim}>top row of turn x</Cap></Show>
      {restOn ? (
        <>
          <Show S={S} at={S.at('rest')} x={X0} y={Y0 - 44} w={600}><Cap s={24} c={C.teal}>map tl x: the rest, turned the same way</Cap></Show>
          {T.map((r, k) => {
            const o = k === 0 ? 1 : ramp(S, rowAt(k), 10);
            return <div key={k} style={{opacity: o}}><QuiltView x={RX} y={RY + k * s} q={[r]} s={s} /></div>;
          })}
          <Show S={S} at={rowAt(3) + 16} x={RX + 300} y={RY + 4 * s - 60} w={520}>
            <Cap s={24} c={C.green}>turn x: 4 rows × 3 ✓</Cap>
            <Cap s={22} c={C.dim}>stops at emptyquilt</Cap>
          </Show>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0704 Showing quilts
const AIDA = `repeating-linear-gradient(0deg, rgba(120,110,90,0.25) 0 1px, transparent 1px 10px), repeating-linear-gradient(90deg, rgba(120,110,90,0.25) 0 1px, transparent 1px 10px), #f3ecda`;
const Stitch: React.FC<{text: string; s?: number}> = ({text, s = 26}) => (
  <div style={{display: 'inline-block', padding: '4px 8px', borderRadius: 6, background: AIDA, border: '2px solid #c8b78f'}}>
    <span style={{fontFamily: MONO, fontSize: s, fontWeight: 800, color: '#a3302f', whiteSpace: 'pre', letterSpacing: 2}}>{text}</span>
  </div>
);
export const S0704: React.FC = () => {
  const S = useS();
  const keys = Object.keys(ENCODE);
  const enc = (k: number) => ramp(S, btw(S, 'stitch', 'quilts', 0.05 + k * 0.04), 10);
  const code = btw(S, 'stitch', 'quilts', 0.5);
  const qOn = S.on('quilts');
  const topO = qOn ? 1 - ramp(S, S.at('quilts'), 12) : 1;
  const effOn = qOn;
  const l1 = showLines(Q2.quilt1), l2 = showLines(Q2.quilt2);
  const s2 = btw(S, 'quilts', 'END', 0.35);
  return (
    <>
      <H color={C.gold}>Showing quilts</H>
      <div style={{position: 'absolute', inset: 0, opacity: topO}}>
        {topO > 0 ? keys.map((k, i) => {
          const [tex, dir] = k.split(',') as [Square[0], Square[1]];
          const col = i % 4, rw = Math.floor(i / 4);
          const x = 110 + col * 270, y = 290 + rw * 200;
          return (
            <div key={k} style={{position: 'absolute', left: x, top: y, opacity: enc(i)}}>
              <Piece x={0} y={0} s={80} sq={[tex, dir]} />
              <div style={{position: 'absolute', left: 96, top: 0}}><Stitch text={ENCODE[k][0]} /></div>
              <div style={{position: 'absolute', left: 96, top: 44}}><Stitch text={ENCODE[k][1]} /></div>
              <div style={{position: 'absolute', left: 0, top: 92, whiteSpace: 'nowrap'}}><Mono s={22} c={C.dim}>{`(${tex}, ${dir})`}</Mono></div>
            </div>
          );
        }) : null}
        <Show S={S} at={code} x={110} y={720} w={1700}>
          <Listing x={0} y={0} w={1700} s={22} code={`fun cat x = reduce op^ x "";\nfun showrow r = let val e = map encode r\n                in print (cat (map first e) ^ "\\n"); print (cat (map second e) ^ "\\n") end;\nfun show (x:quilt) = map showrow x;`} />
        </Show>
      </div>
      {qOn ? (
        <>
          <In at="quilts" x={0} y={0}>
            <QuiltView x={110} y={300} q={Q2.quilt1} s={76} />
            <div style={{position: 'absolute', left: 110, top: 258}}><Mono s={22} c={C.dim}>quilt1 · three copies of a slice</Mono></div>
          </In>
          <Fx x={660} y={290} w={440} h={330} effects={effOn ? [colorCorrection({tint: -1, temperature: -0.2, whites: -0.5, highlights: -0.4, saturation: 1.6, contrast: 1.1})] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#11130f', borderRadius: 14, border: '2px solid #3a4a3a'}} />
            <div style={{position: 'absolute', left: 20, top: 16, fontFamily: MONO, fontSize: 22, color: '#d8d8d8'}}>- show quilt1;</div>
            <pre style={{position: 'absolute', left: 20, top: 52, margin: 0, fontFamily: MONO, fontSize: 30, lineHeight: 1.1, color: '#c4c4bc', fontWeight: 700}}>{l1.join('\n')}</pre>
          </Fx>
          {S.on(s2) ? (
            <>
              <div style={{opacity: ramp(S, s2, 12)}}>
                <QuiltView x={110} y={690} q={Q2.quilt2} s={76} />
                <div style={{position: 'absolute', left: 110, top: 648}}><Mono s={22} c={C.dim}>quilt2 · an octagon</Mono></div>
              </div>
              <div style={{opacity: ramp(S, s2 + 6, 12)}}>
                <Fx x={660} y={680} w={440} h={330} effects={[colorCorrection({tint: -1, temperature: -0.2, whites: -0.5, highlights: -0.4, saturation: 1.6, contrast: 1.1})]}>
                  <div style={{position: 'absolute', inset: 0, background: '#11130f', borderRadius: 14, border: '2px solid #3a4a3a'}} />
                  <div style={{position: 'absolute', left: 20, top: 16, fontFamily: MONO, fontSize: 22, color: '#d8d8d8'}}>- show quilt2;</div>
                  <pre style={{position: 'absolute', left: 20, top: 52, margin: 0, fontFamily: MONO, fontSize: 30, lineHeight: 1.1, color: '#c4c4bc', fontWeight: 700}}>{l2.join('\n')}</pre>
                </Fx>
              </div>
            </>
          ) : null}
          <Show S={S} at={btw(S, 'quilts', 'END', 0.7)} x={1220} y={560} w={600}>
            <Cap s={30} c={C.green}>Text and picture match, square for square.</Cap>
            <div style={{marginTop: 10}}><Cap s={24} c={C.dim}>Each square prints as two 3-character strings; each row as two lines.</Cap></div>
          </Show>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0801 Where it came from (scrapbook)
const Corner: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, borderLeft: '22px solid transparent', borderBottom: '22px solid #2a2418', transform: `rotate(${r}deg)`, opacity: 0.75}} />
);
const Pasted: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg) translateY(${(1 - o) * 20}px)`}}>
    <div style={{position: 'absolute', inset: 0, background: '#fbf6e9', boxShadow: '0 6px 14px rgba(0,0,0,0.35)', borderRadius: 4, padding: '20px 24px', boxSizing: 'border-box', color: '#2a2418', fontFamily: FONT}}>{children}</div>
    <Corner x={-6} y={-6} r={180} /><Corner x={w - 16} y={-6} r={270} /><Corner x={-6} y={h - 16} r={90} /><Corner x={w - 16} y={h - 16} r={0} />
  </div>
);
const MQ = 'No solution [for erasure of abandoned list structure] was apparent at the time, but the idea of complicating the elegant definition of differentiation with explicit erasure was unattractive.';
export const S0801: React.FC = () => {
  const S = useS();
  const i1 = btw(S, 'scrap', 'END', 0.0), n1 = btw(S, 'scrap', 'END', 0.08);
  const i2 = btw(S, 'scrap', 'END', 0.3), i3 = btw(S, 'scrap', 'END', 0.5);
  const q0 = btw(S, 'scrap', 'END', 0.62), q1 = btw(S, 'scrap', 'END', 0.97);
  const nq = Math.round(interpolate(S.f, [q0, q1], [0, MQ.length], CL));
  return (
    <>
      <H color={C.gold}>Where it came from</H>
      <div style={{position: 'absolute', left: 100, top: 260, width: 1720, height: 760, borderRadius: 10, background: '#3b3226', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)'}} />
      <Pasted x={170} y={310} w={620} h={250} rot={-2} o={ramp(S, i1 + 6, 14)}>
        <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#7a5c2e'}}>1990</div>
        <div style={{fontSize: 32, fontWeight: 800, marginTop: 6}}>Milner, Tofte and Harper</div>
        <div style={{fontSize: 26, marginTop: 8}}>the definition of Standard ML</div>
      </Pasted>
      {S.on(n1) ? <div style={{position: 'absolute', left: 190, top: 590, width: 600, opacity: ramp(S, n1 + 20, 12), fontFamily: FONT, fontStyle: 'italic', fontSize: 26, fontWeight: 600, color: '#f4ecd6'}}>built for machine-assisted proof, so types matter</div> : null}
      <Pasted x={170} y={700} w={620} h={240} rot={1.5} o={ramp(S, i3, 14)}>
        <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#7a5c2e'}}>1941</div>
        <div style={{fontSize: 32, fontWeight: 800, marginTop: 6}}>Church</div>
        <div style={{fontSize: 26, marginTop: 8}}>lambda notation, for anonymous functions</div>
      </Pasted>
      <Pasted x={880} y={320} w={880} h={620} rot={0.8} o={ramp(S, i2, 14)}>
        <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2, color: '#7a5c2e'}}>1981</div>
        <div style={{fontSize: 32, fontWeight: 800, marginTop: 6}}>McCarthy</div>
        <div style={{fontSize: 24, marginTop: 8, color: '#4a3f2e'}}>differentiation shaped Lisp: recursion with conditionals, a version of map, lambda notation, garbage collection</div>
        <div style={{fontSize: 30, marginTop: 26, fontFamily: 'Georgia, serif', lineHeight: 1.35}}>{nq > 0 ? '“' + MQ.slice(0, nq) + (nq >= MQ.length ? '”' : '') : ''}</div>
      </Pasted>
    </>
  );
};

// ---------------------------------------------------------------- S0802 The thread (callback to the caterpillar)
const Caterpillar: React.FC<{x: number; y: number; vals: (number | string)[]; s?: number; t: number; o?: number}> = ({x, y, vals, s = 90, t, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    {vals.map((v, i) => {
      const bob = Math.sin(t * 0.25 - i * 0.9) * 8;
      return (
        <div key={i} style={{position: 'absolute', left: (vals.length - i) * (s * 0.82), top: bob, width: s, height: s, borderRadius: s / 2, background: 'radial-gradient(circle at 35% 30%, #9ff0b4, #3fae66)', border: '3px solid #1f5b35', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: s * 0.38, color: '#0d2a18'}}>{v}</div>
      );
    })}
    {/* head */}
    <div style={{position: 'absolute', left: (vals.length + 1) * (s * 0.82), top: Math.sin(t * 0.25 + 0.9) * 8 - 6, width: s * 1.05, height: s * 1.05, borderRadius: s, background: 'radial-gradient(circle at 35% 30%, #b8f7c9, #4cc27a)', border: '3px solid #1f5b35'}}>
      <div style={{position: 'absolute', left: s * 0.52, top: s * 0.28, width: 14, height: 14, borderRadius: 7, background: '#111'}} />
      <div style={{position: 'absolute', left: s * 0.74, top: s * 0.28, width: 14, height: 14, borderRadius: 7, background: '#111'}} />
      <div style={{position: 'absolute', left: s * 0.5, top: -26, width: 3, height: 30, background: '#1f5b35', transform: 'rotate(-20deg)'}} />
      <div style={{position: 'absolute', left: s * 0.78, top: -26, width: 3, height: 30, background: '#1f5b35', transform: 'rotate(20deg)'}} />
    </div>
  </div>
);
export const S0802: React.FC = () => {
  const S = useS();
  const crawl = interpolate(S.f, [S.at('caterpillar'), btw(S, 'caterpillar', 'title', 0.55)], [-600, 260], CL);
  const morph = ramp(S, btw(S, 'caterpillar', 'title', 0.6), 22);
  const lines = ['data by its shape · functions by cases', 'functions as values · types worked out', 'failures made explicit'];
  const lineAt = (k: number) => btw(S, 'caterpillar', 'title', 0.1 + k * 0.22);
  const titleP = S.sp('title');
  const qs = qSize(Q2.quilt2, 66);
  return (
    <>
      {morph < 1 ? <Caterpillar x={crawl} y={360} vals={[4, 3, 2, 1]} t={S.f} o={1 - morph} /> : null}
      {morph > 0 ? (
        <div style={{opacity: morph}}>
          {Q2.quilt2.map((r, k) => (
            <div key={k} style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - morph) * (k - 1.5) * -40}px)`}}>
              <QuiltView x={300} y={250 + k * 66} q={[r]} s={66} />
            </div>
          ))}
          <div style={{position: 'absolute', left: 300, top: 250 + qs.h + 10}}><Mono s={22} c={C.dim}>quilt2: four rows</Mono></div>
        </div>
      ) : null}
      {lines.map((l, k) => (
        <Show key={k} S={S} at={lineAt(k)} x={1000} y={300 + k * 70} w={860}><Cap s={34}>{l}</Cap></Show>
      ))}
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: Math.min(1, titleP * 1.5), transform: `translateY(${(1 - titleP) * 30}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 96, fontWeight: 900, color: C.text}}>Typed and <span style={{color: C.gold}}>Sewn</span></div>
        </div>
      ) : null}
    </>
  );
};
