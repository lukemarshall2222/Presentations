// Scenes for section 2: Families of types
import React from 'react';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tx, Cap, Pan, Wire, Shelf, Grid, Parch, lerp, txt, useFade, CW, tw, clamp01} from '../motifs';

// ---------------------------------------------------------------- F06: a sieve on the number line
const RAILX = [470, 760, 1050, 1340, 1630];
const SetCard: React.FC<{x: number; y: number; n: string; set: string; o?: number; ghost?: boolean; sub?: number}> = ({x, y, n, set, o = 1, ghost, sub = 0}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: 260, height: 140, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: ghost ? 'transparent' : `linear-gradient(180deg, ${rgba(C.lilac, 0.22)}, ${rgba(C.lilac, 0.08)})`, border: `2.5px ${ghost ? 'dashed' : 'solid'} ${rgba(C.lilac, ghost ? 0.5 : 0.95)}`}} />
    <Tx x={130} y={14} t={n} s={42} c={C.lilac} w={700} center />
    {set ? <Tx x={130} y={80} t={set} s={28} c={C.paper} center /> : null}
    {sub > 0 ? <div style={{position: 'absolute', right: 12, top: 10, opacity: sub, ...txt(24, 700, C.dim, true)}}>{n.slice(2)}</div> : null}
  </div>
) : null;

export const F06: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const n = S.on('7.2s') ? 2 : S.on('fan') ? 1 : S.on('zero') ? 0 : -1;
  const lit = (i: number) => n < 0 ? false : n === 0 ? i === 0 : i % n === 0;
  const litK = n === 2 ? '7.2s' : n === 1 ? 'fan' : 'zero';
  const toRail = S.on('9.04s') ? S.ease('9.04s', 22) : 0;
  const sets = [['S 0', '{0}', '3.84s'], ['S 1', 'nat', '5.6s'], ['S 2', '{0, 2, 4, …}', '8.08s']];
  const liftX = [160, 560, 960];
  const takes = S.on('16.04s') ? S.ease('16.04s', 16) : 0;
  const rets = S.on('16.96s') ? S.ease('16.96s', 20) : 0;
  const subs = S.on('25.44s') ? S.ease('25.44s', 16) : 0;
  return (
    <>
      <H color={C.lilac}>A type for every number</H>
      {/* the number line */}
      <Svg>
        <line x1={140} y1={330} x2={1380} y2={330} stroke={C.line} strokeWidth={3} />
        {Array.from({length: 21}, (_, i) => {
          const x = 160 + i * 60;
          const on = lit(i);
          const p = on ? S.lin(litK, 8, Math.min(i, 10)) : 0;
          return (
            <g key={i}>
              <circle cx={x} cy={330} r={on ? 13 : 9} fill={on ? rgba(C.paper, 0.4 + 0.6 * p) : '#3c424e'} stroke={on ? C.paper : '#5a6170'} strokeWidth={2} />
              {on && p > 0 ? <circle cx={x} cy={330} r={22} fill="none" stroke={rgba(C.lilac, 0.6 * p)} strokeWidth={2} /> : null}
              <text x={x} y={378} textAnchor="middle" fill={C.dim} fontFamily="JetBrains Mono" fontSize={24}>{i}</text>
            </g>
          );
        })}
      </Svg>
      <Cap x={140} y={250} at="0.4s" s={32} c={C.dim} wt={700}>multiples of n</Cap>
      <Pan x={1480} y={290} w={300} h={84} c={rgba(C.paper, 0.4)} o={fade('0.4s')} />
      <Tx x={1630} y={302} t={`n = ${n < 0 ? '?' : n}`} s={44} c={C.paper} w={700} center o={fade('0.4s')} />
      {/* the cards: lift off the line, then fan out on the rail */}
      {sets.map(([nm, st, k], i) => {
        if (!S.on(k)) return null;
        const up = S.ease(k, 16);
        const x = lerp(liftX[i], RAILX[i], toRail), y = lerp(lerp(360, 440, up), 640, toRail);
        return <SetCard key={i} x={x} y={y} n={nm} set={st} o={S.lin(k, 10)} sub={subs} />;
      })}
      {S.on('9.04s') ? <>
        <div style={{position: 'absolute', left: 440, top: 810, width: 1460 * toRail, height: 4, borderRadius: 2, background: C.slate}} />
        {RAILX.map((x, i) => (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x + 128, top: 800, width: 4, height: 24, background: C.slate, opacity: toRail}} />
            <Tx x={lerp(x + 130, x + 232, subs)} y={lerp(830, 646, subs)} t={String(i)} s={lerp(30, 24, subs)} c={C.slate} w={700} center o={toRail * (i < 3 ? 1 - subs : 1)} />
          </React.Fragment>
        ))}
      </> : null}
      <SetCard x={RAILX[3]} y={640} n="S 3" set="" ghost o={fade('11.04s') * 0.8} />
      <SetCard x={RAILX[4]} y={640} n="S 4  …" set="" ghost o={fade('11.04s', undefined, 16) * 0.5} />
      {/* the function */}
      <Tx x={100} y={450} t="{b|λn : nat.} S n" s={40} c={C.lilac} o={fade('type')} />
      {takes > 0 ? <Tx x={lerp(40, 100 + 1 * CW * 40, takes)} y={lerp(530, 450, takes)} t="3" s={40} c={C.paper} w={700} o={1 - S.lin('16.96s', 8)} /> : null}
      {rets > 0 && rets < 1 ? <div style={{position: 'absolute', left: lerp(330, RAILX[3], rets), top: lerp(450, 640, rets), width: 80, height: 50, borderRadius: 10, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.2), opacity: 1 - rets * 0.6}} /> : null}
      <Cap x={100} y={510} at="16.04s" s={28} c={C.dim}>a term in, a type out</Cap>
      <div style={{position: 'absolute', left: 100, top: 560, opacity: fade('19.28s'), ...txt(26, 600, C.dim)}}>its type</div>
      <Tx x={100} y={590} t="nat → {r|∗}" s={40} c={C.lilac} o={fade('19.28s')} />
      <Cap x={470} y={880} at="23.76s" s={40} c={C.lilac} wt={700}>a family of types</Cap>
      <Cap x={900} y={880} at="25.44s" s={40} c={C.dim} wt={700}>· an indexed type</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F07: vectors
export const F07: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const triples = ['⟨4, 1, 7⟩', '⟨0, 0, 0⟩', '⟨2, 9, 5⟩', '⟨3, 3, 8⟩'];
  // timeline
  const TL = 990, TR = 1800, TY = 760;
  const mk = [TL + 40, 1390, TR - 50];
  const head = S.on('18.24s') ? S.ease('18.24s', 24) : 0;
  const stop = S.on('20s') ? S.lin('20s', 10) : 0;
  return (
    <>
      <H color={C.lilac}>Vectors</H>
      <Shelf x={100} y={250} w={820} s={34} items={[{t: 'V : {v|nat → }{r|∗}', p: S.ease(4, 14)}]} />
      <Tx x={100} y={370} t="{b|λn : nat.} V n : nat → {r|∗}" s={40} c={C.lilac} o={fade('2s')} />
      <Cap x={100} y={440} at="5.76s" s={32} c={C.dim} wt={700}>another family</Cap>
      {/* V 0 and V 3 */}
      {S.on('8.48s') ? <>
        <Pan x={100} y={520} w={300} h={210} c={C.lilac} fill={rgba(C.lilac, 0.1)} o={S.lin('8.48s', 12)} />
        <Tx x={250} y={536} t="V 0" s={44} c={C.lilac} w={700} center o={S.lin('8.48s', 12)} />
        <Tx x={250} y={624} t="⟨⟩" s={44} c={C.paper} center o={S.lin('8.48s', 12, 8)} />
        <Cap x={100} y={744} at="8.48s" d={8} s={28} c={C.dim}>only the empty vector</Cap>
      </> : null}
      {S.on('11.36s') ? <>
        <Pan x={440} y={520} w={420} h={400} c={C.lilac} fill={rgba(C.lilac, 0.1)} o={S.lin('11.36s', 12)} />
        <Tx x={650} y={536} t="V 3" s={44} c={C.lilac} w={700} center o={S.lin('11.36s', 12)} />
        {triples.map((t, i) => <Tx key={i} x={650} y={610 + i * 66 + (1 - S.ease('11.36s', 10, 4 + i * 5)) * -30} t={t} s={36} c={C.paper} center o={S.on('11.36s', 4 + i * 5) ? S.lin('11.36s', 8, 4 + i * 5) : 0} />)}
        <Illus x={440} y={934} t="for example" at="11.36s" d={6} />
      </> : null}
      {/* the timeline: the check comes before the run */}
      {S.on('promise') ? <>
        <Svg>
          <line x1={TL} y1={TY} x2={TR} y2={TY} stroke={C.line} strokeWidth={5} strokeLinecap="round" opacity={S.lin('promise', 12)} />
          {mk.map((x, i) => <circle key={i} cx={x} cy={TY} r={13} fill={i === 2 ? '#3a404d' : C.panel2} stroke={i === 2 ? '#5a6170' : C.paper} strokeWidth={3} opacity={S.lin('promise', 10, 4 + i * 4)} />)}
        </Svg>
        {['write', 'type check', 'run'].map((t, i) => <div key={i} style={{position: 'absolute', left: mk[i] - 120, width: 240, top: TY + 26, textAlign: 'center', opacity: S.lin('promise', 10, 4 + i * 4), ...txt(32, 700, i === 2 ? '#7d8390' : C.text)}}>{t}</div>)}
      </> : null}
      {S.on('15.44s') ? <>
        <Tx x={1390} y={480} t="V 3" s={44} c={C.lilac} w={700} center o={S.lin('15.44s', 10)} />
        <div style={{position: 'absolute', left: 1390 - 30, top: 548, width: 4, height: TY - 560, background: rgba(C.lilac, 0.5), opacity: S.lin('15.44s', 10)}} />
        {[0, 1, 2].map(i => {
          const tick = S.on('16.36s', i * 4) ? S.lin('16.36s', 6, i * 4) : 0;
          return (
            <div key={i} style={{position: 'absolute', left: 1300 + i * 66 + 40, top: 560, width: 54, height: 54, borderRadius: 10, border: `2.5px solid ${tick > 0 ? C.green : rgba(C.paper, 0.6)}`, opacity: S.lin('15.44s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.green)}}>{tick > 0 ? <span style={{opacity: tick}}>✓</span> : ''}</div>
          );
        })}
        <Cap x={1000} y={420} at="15.44s" s={28} c={C.dim}>promised result type</Cap>
        <Illus x={1000} y={470} t="for example" at="15.44s" />
      </> : null}
      {head > 0 ? (() => {
        const x = lerp(mk[0], mk[1] - 40, head);
        const red = clamp01((head - 0.9) * 10);
        return (
          <>
            <div style={{position: 'absolute', left: x - 50, top: TY - 92, width: 100, height: 56, borderRadius: 12, border: `3px solid ${red > 0 ? C.red : C.paper}`, background: rgba(red > 0 ? C.red : C.paper, 0.12)}}>
              <Tx x={50} y={6} t="⟨⟩" s={34} c={red > 0 ? C.red : C.paper} center />
            </div>
            <div style={{position: 'absolute', left: x - 2, top: TY - 36, width: 4, height: 54, background: red > 0 ? C.red : C.amber, borderRadius: 2}} />
          </>
        );
      })() : null}
      <Cap x={1000} y={880} at="18.24s" d={8} s={30} c={C.red} wt={700}>a call with ⟨⟩ stops at the type check</Cap>
      <Cap x={1000} y={930} at="20s" s={30} c={C.text}>caught before the program runs</Cap>
      {stop > 0 ? <div style={{position: 'absolute', left: mk[2] - 60, top: TY - 70, opacity: stop, ...txt(26, 600, '#7d8390')}}>never reached</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F08: a blank affidavit form
const Form: React.FC<{x: number; y: number; w: number; h: number; fillV?: string | null; title?: number; o?: number; outline?: boolean; nCoral?: number; children?: React.ReactNode}> = ({x, y, w, h, fillV, title = 0, o = 1, nCoral = 0, children}) => o > 0 ? (
  <Parch x={x} y={y} w={w} h={h} o={o}>
    <div style={{position: 'absolute', left: 24, top: 16, opacity: title, ...txt(32, 700, C.lilac, true)}}>P n</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', ...txt(22, 700, rgba(C.parch, 0.7)), letterSpacing: 3}}>STATEMENT</div>
    <div style={{position: 'absolute', left: 40, top: h / 2 - 10, display: 'flex', alignItems: 'flex-end', gap: 18}}>
      <div style={{width: 110, height: 60, borderBottom: `3px solid ${C.parch}`, position: 'relative'}}>
        {nCoral > 0 && !fillV ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 2, textAlign: 'center', opacity: nCoral, ...txt(48, 700, C.coral, true)}}>n</div> : null}
        {fillV ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 2, textAlign: 'center', ...txt(48, 700, C.paper, true)}}>{fillV}</div> : null}
      </div>
      <div style={{...txt(48, 600, C.parch), paddingBottom: 4}}>is prime</div>
    </div>
    {children}
  </Parch>
) : null;

export const F08: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const away = S.on('pred') ? S.lin('pred', 12) : 0;
  const drop3 = S.on('three') ? S.ease('three', 14) : 0;
  const drop4 = S.on('four') ? S.ease('four', 14) : 0;
  const P = S.on('21.52s') ? S.ease('21.52s', 18) : 0;
  return (
    <>
      <H color={C.parch}>Statements about a number</H>
      {S.on('1.36s') ? (
        <div style={{position: 'absolute', left: (1 - S.ease('1.36s', 18)) * -200, top: 0, opacity: S.lin('1.36s', 12)}}>
          <Form x={120} y={290} w={600} h={260} title={fade('4.64s')} nCoral={fade('4.64s')} />
        </div>
      ) : null}
      <Tx x={120} y={590} t="{b|λn : nat.} P n : nat → {r|∗}" s={40} c={C.lilac} o={fade('7.84s')} />
      {/* 3 */}
      {S.on('three') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away}}>
          <Form x={800} y={290} w={480} h={260} fillV={S.on('10.64s') ? '3' : null} title={1} o={S.lin('three', 10)}>
            {S.on('12.08s') ? <div style={{position: 'absolute', right: -14, top: -14, padding: '4px 16px', borderRadius: 8, background: C.green, transform: `rotate(6deg) scale(${0.7 + 0.3 * S.ease('12.08s', 10)})`, ...txt(30, 800, C.bg)}}>true</div> : null}
          </Form>
          {!S.on('10.64s') ? <Tx x={800 + 40 + 55} y={lerp(200, 290 + 130 - 40, drop3)} t="3" s={48} c={C.paper} w={700} center /> : null}
        </div>
      ) : null}
      {/* 4 */}
      {S.on('four') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away}}>
          <Form x={1340} y={290} w={480} h={260} fillV={S.on('14.16s') ? '4' : null} title={1} o={S.lin('four', 10)}>
            {S.on('15.6s') ? <div style={{position: 'absolute', right: -14, top: -14, padding: '4px 16px', borderRadius: 8, background: C.red, transform: `rotate(6deg) scale(${0.7 + 0.3 * S.ease('15.6s', 10)})`, ...txt(30, 800, C.bg)}}>false</div> : null}
          </Form>
          {!S.on('14.16s') ? <Tx x={1340 + 40 + 55} y={lerp(200, 290 + 130 - 40, drop4)} t="4" s={48} c={C.paper} w={700} center /> : null}
        </div>
      ) : null}
      <Cap x={120} y={690} at="20s" s={40} c={C.parch} wt={700}>predicate: a value in, a statement out</Cap>
      {P > 0 ? (
        <div style={{position: 'absolute', left: 1180, top: 620, opacity: P, display: 'flex', alignItems: 'baseline'}}>
          <span style={{...txt(170, 800, C.blue, true)}}>λ</span>
          <span style={{...txt(170, 800, 'transparent', true), WebkitTextStroke: `5px ${C.parch}`, color: rgba(C.parch, 0.15)}}>P</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F09: a term rises through the floor
export const F09: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const FY = 600;
  const TX = 160, TY = 470, TS = 52, cw = CW * TS;
  const t1 = '({b|λn : nat.} {v|S n})';
  const nX = TX + 13.5 * cw; // the n of S n
  const rise = S.on('7.44s') ? S.ease('7.44s', 22) : 0;
  const res = S.on('8.08s') ? S.lin('8.08s', 10) : 0;
  const morph = S.on('12.32s') ? S.ease('12.32s', 16) : 0;
  const shrink = S.on('19.28s') ? S.ease('19.28s', 24) : 0;
  // grid geometry
  const GX = 1150, GY = 640, GW = 300, GH = 160;
  const bY = GY + 50 + GH;
  const fill = S.on('17.6s') ? S.lin('17.6s', 14) : 0;
  return (
    <>
      <H color={C.coral}>Feeding computes</H>
      {/* the floor between terms and types */}
      <div style={{position: 'absolute', left: lerp(80, GX + 174, shrink), top: lerp(FY, bY - 2, shrink), width: lerp(1760, 2 * GW - 8, shrink), height: 0, borderTop: `3px dashed ${rgba(C.paper, 0.45)}`, opacity: 1 - 0.8 * shrink}} />
      <div style={{position: 'absolute', left: 90, top: FY - 50, opacity: 1 - shrink, ...txt(28, 700, C.lilac)}}>types</div>
      <div style={{position: 'absolute', left: 90, top: FY + 14, opacity: 1 - shrink, ...txt(28, 700, C.paper)}}>terms</div>
      <Tx x={TX + 120} y={TY} t={t1} s={TS} c={C.paper} />
      {S.on('6s') ? <Tx x={TX + 120 + 15 * cw + rise * 0} y={lerp(FY + 70 + (1 - S.ease('6s', 12)) * 40, FY + 70, 1)} t="3" s={TS} c={C.paper} w={700} o={1 - rise} /> : null}
      <Svg>
        <Wire x1={TX + 120 + 15.5 * cw} y1={FY + 70} x2={nX + 120} y2={TY + TS * 1.2} h={-30} p={rise > 0 ? Math.min(1, rise * 2) : 0} tok="3" tp={rise > 0.3 ? (rise - 0.3) / 0.7 : 0} ts={30} o={1 - res} />
      </Svg>
      {res > 0 ? <Tx x={TX + 120 + 17 * cw} y={TY} t="{a|→β}  {v|S 3}" s={TS} o={res} /> : null}
      {/* P: a plain morph */}
      {S.on('p') ? <>
        <Tx x={TX + 120} y={300} t="({b|λn : nat.} {v|P n}) 3" s={TS} c={C.paper} o={S.lin('p', 12) * (1 - morph)} />
        <Tx x={TX + 120} y={300} t="{a|→β}  {v|P 3}" s={TS} o={morph} />
        <Cap x={TX + 120 + 9 * cw} y={308} at="14.24s" s={40} c={C.parch} wt={700}>the statement: 3 is prime</Cap>
      </> : null}
      <Grid x={GX} y={GY} cw={GW} ch={GH} tl={1} coral={fade('grid')} fill={fill} label={fade('19.28s')} s={26} o={fade('grid')} />
    </>
  );
};
