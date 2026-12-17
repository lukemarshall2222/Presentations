// Scenes for section 2: Comparing (S2-1 … S2-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {R, monoStack} from '../palette';
import {Illus} from '../fx';
import {Lab, Cap, Rs, Val, Tick, RingBox, Meter, NEEDLE, Fork, txt, lerp, clamp01, mix} from '../motifs';

export const MATCH = `match guess.cmp(&secret_number) {
    Ordering::Less => println!("Too small!"),
    Ordering::Greater => println!("Too big!"),
    Ordering::Equal => println!("You win!"),
}`;
const ML = MATCH.split('\n');

/** Needle angle driven by a list of [key, angle] steps (spring between them). */
const useNeedle = (steps: [string, number][], start = NEEDLE.rest) => {
  const S = useS();
  let a = start, prev = start;
  for (const [k, ang] of steps) { a += (ang - prev) * S.sp(k, 0, {damping: 11, stiffness: 120}); prev = ang; }
  return a;
};

// ---------------------------------------------------------------- S2-1 Ordering: three answers
export const F07: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const EX = 1080, EY = 236, EW = 740;
  const slots = [{k: '12.80s', t: 'Less', c: C.blue}, {k: '13.52s', t: 'Greater', c: C.gold}, {k: '14.40s', t: 'Equal', c: C.green}];
  const outl = S.ease('11.92s', 12);
  const MCX = 1450, MCY = 962, MR = 280;
  let ang = useNeedle([['25.12s', NEEDLE.less], ['27.12s', NEEDLE.greater], ['28.72s', NEEDLE.equal]]);
  if (S.on('23.56s') && !S.on('25.12s')) ang += 9 * Math.sin((S.f - S.at('23.56s')) / 3) * Math.exp(-(S.f - S.at('23.56s')) / 18);
  const lit = S.on('28.72s') ? 1 : S.on('27.12s') ? 2 : S.on('25.12s') ? 0 : -1;
  return (
    <>
      <H at="0.0s" color={C.violet}>Ordering: three answers</H>
      <RustCard x={X} y={Y} s={s} at="2.56s" lineAt={[undefined, undefined, '19.68s']} code={'use std::cmp::Ordering;\n\nguess.cmp(&secret_number)'}
        hl={[{line: 0, at: '3.84s', from: 14, to: 22, color: C.teal}, {line: 2, at: '19.68s', d: 6, from: 0, to: 25, color: C.violet}]} />
      <RingBox x={g.colX(10) - 4} y={g.lineTop(2) + 2} w={g.cw + 8} h={g.lh - 4} at="21.72s" color={C.gold} />
      {/* enum Ordering, three slots */}
      <In at="7.28s" x={EX} y={EY} w={EW} h={230} from="right">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), padding: '20px 26px'}}>
          <div style={{...txt(36, 700, C.text, true)}}><Rs t="enum Ordering" /></div>
          <div style={{display: 'flex', gap: 18, marginTop: 22}}>
            {slots.map((sl, i) => {
              const p = S.ease(sl.k, 10);
              return (
                <div key={i} style={{width: 210, height: 86, boxSizing: 'border-box', borderRadius: 14, border: `2.5px ${p > 0 ? 'solid' : 'dashed'} ${mix(rgba(C.dim, 0.35 + 0.5 * outl), C.teal, p)}`, background: rgba(C.teal, 0.12 * p), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <span style={{...txt(36, 700, C.teal, true), opacity: p, transform: `translateY(${(1 - p) * 12}px)`}}>{sl.t}</span>
                </div>
              );
            })}
          </div>
        </div>
      </In>
      <Cap at="7.28s" d={6} x={EX + 4} y={EY + 240} s={26} c={C.dim}>an enum: one of a fixed set of variants</Cap>
      {/* the meter */}
      {S.on('16.64s') ? <div style={{opacity: S.ease('16.64s', 14)}}>
        <Meter cx={MCX} cy={MCY} r={MR} ang={ang} lit={lit} needleC={S.on('23.56s') ? C.text : C.dim} />
        <Illus x={1110} y={940} t="illustration" />
      </div> : null}
      <In at="18.24s" x={960} y={858} from="pop"><Val t="cmp" color={C.blue} s={38} /></In>
      <Svg><Arrow x1={g.colX(25) + 14} y1={g.lineY(2)} x2={1080} y2={850} at="19.68s" d={4} color={C.violet} w={4} bend={-90} dur={18} /></Svg>
      <Cap at="25.12s" x={100} y={560} s={38} c={C.blue}>smaller ⇒ <span style={{fontFamily: MONO, fontStyle: 'normal'}}>Less</span></Cap>
      <Cap at="27.12s" x={100} y={630} s={38} c={C.gold}>bigger ⇒ <span style={{fontFamily: MONO, fontStyle: 'normal'}}>Greater</span></Cap>
      <Cap at="28.72s" x={100} y={700} s={38} c={C.green}>the same ⇒ <span style={{fontFamily: MONO, fontStyle: 'normal'}}>Equal</span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 match: one arm per answer
export const F08: React.FC = () => {
  const S = useS();
  const X = 240, Y = 250, s = 32;
  const g = rustGeom(X, Y, s);
  const W = 955;
  const outs = [{k: '12.80s', t: 'Too small!'}, {k: '14.48s', t: 'Too big!'}, {k: '16.32s', t: 'You win!'}];
  const LX = X + W + 30;
  const chk = ['Less', 'Greater', 'Equal'];
  const CKX = X + W + 18;
  return (
    <>
      <H at="0.0s" color={C.violet}>match: one arm per answer</H>
      <RustCard x={X} y={Y} s={s} at="2.08s" code={MATCH}
        hl={[
          {line: 1, at: '4.08s', color: C.slate, out: '5.96s'}, {line: 2, at: '4.08s', color: C.slate, d: 3}, {line: 3, at: '4.08s', color: C.slate, d: 6},
          {line: 1, at: '5.96s', from: 4, to: 18, color: C.gold}, {line: 1, at: '7.60s', from: 22, to: 43, color: C.blue},
        ]} />
      <RingBox x={g.colX(19) - 4} y={g.lineTop(1) + 2} w={2 * g.cw + 8} h={g.lh - 4} at="6.56s" color={C.text} />
      {/* the arm's anatomy, labelled at the right */}
      <Cap at="5.96s" out="12.80s" x={LX} y={g.lineTop(0) + 4} s={32} c={C.gold}>pattern</Cap>
      <Cap at="6.56s" out="12.80s" x={LX} y={g.lineTop(1) + 4} s={32} c={C.text}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>=&gt;</span> arrow</Cap>
      <Cap at="7.60s" out="12.80s" x={LX} y={g.lineTop(2) + 4} s={32} c={C.blue}>code to run</Cap>
      {S.on('7.60s') ? <>
        <Svg>
          <path d={`M${X - 14},${g.lineTop(1) + 4} h-14 v${g.lh - 8} h14`} fill="none" stroke={C.dim} strokeWidth={3} opacity={S.ease('7.60s', 10)} />
        </Svg>
        <Lab x={60} y={g.lineTop(1) + 8} s={28} c={C.dim} o={S.ease('7.60s', 10)} it>one arm</Lab>
      </> : null}
      {/* what each arm prints */}
      {outs.map((o, i) => (
        <In key={i} at={o.k} out="25.36s" x={LX} y={g.lineTop(i + 1) - 2} from="left">
          <div style={{padding: '4px 18px', borderRadius: 10, background: R.term, border: `2px solid ${rgba(C.slate, 0.4)}`, ...txt(30, 500, R.termText, true)}}>{o.t}</div>
        </In>
      ))}
      {/* the rules */}
      <In at="s2" x={X} y={590} w={W} h={200} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, border: `2.5px solid ${rgba(C.green, 0.7)}`, background: rgba(C.green, 0.07), padding: '20px 30px'}}>
          {[{k: '19.52s', t: 'checked in order, top to bottom'}, {k: '20.64s', t: 'the first arm that matches runs'}, {k: '22.88s', t: 'then the whole match is done'}].map((r, i) => (
            <div key={i} style={{...txt(34, 600, C.text), marginBottom: 10, opacity: S.ease(r.k, 10), transform: `translateX(${(1 - S.ease(r.k, 12)) * -20}px)`}}><span style={{color: C.green}}>{i + 1}.</span> {r.t}</div>
          ))}
        </div>
      </In>
      {/* the compiler's checklist */}
      {S.on('25.36s') ? <div style={{opacity: S.ease('25.36s', 12)}}>
        <div style={{position: 'absolute', left: CKX, top: g.lineTop(1) - 70, width: 300, height: 3 * g.lh + 110, borderRadius: 12, background: '#e9e4d6', boxShadow: '0 12px 26px rgba(0,0,0,0.4)'}}>
          <div style={{position: 'absolute', left: 100, top: -18, width: 100, height: 34, borderRadius: 8, background: C.slate}} />
          <div style={{position: 'absolute', left: 24, top: 22, ...txt(24, 700, '#3a3f4a')}}>variants</div>
          {chk.map((n, i) => (
            <div key={i} style={{position: 'absolute', left: 60, top: 70 + i * g.lh, height: g.lh, display: 'flex', alignItems: 'center', ...txt(32, 700, '#1f6b5f', true)}}>{n}</div>
          ))}
        </div>
        <Svg>
          {chk.map((n, i) => {
            const y = g.lineY(i + 1);
            const x1 = CKX + 54, x0 = g.colX(ML[i + 1].length) + 10;
            const p = S.ease('25.36s', 12, 8 + i * 6);
            return <line key={i} x1={x1} y1={g.lineTop(1) - 70 + 70 + (i + 0.5) * g.lh} x2={lerp(x1, x0, p)} y2={lerp(g.lineTop(1) + (i + 0.5) * g.lh, y, p)} stroke={C.green} strokeWidth={3} opacity={p > 0 ? 1 : 0} />;
          })}
        </Svg>
        {chk.map((n, i) => <Tick key={i} x={CKX + 14} y={g.lineTop(1) + i * g.lh + 4} at="25.36s" d={20 + i * 6} s={36} />)}
        <Illus x={CKX + 60} y={g.lineTop(1) + 3 * g.lh + 50} t="illustration" />
      </div> : null}
      <Tick x={CKX + 10} y={g.lineTop(1) + 3 * g.lh + 100} at="28.00s" s={50} />
      <Cap at="28.00s" d={4} x={CKX + 70} y={g.lineTop(1) + 3 * g.lh + 104} w={480} s={30} c={C.green}>every variant must have an arm</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 One guess, walked through
export const F09: React.FC = () => {
  const S = useS();
  const X = 900, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const MCX = 340, MCY = 800, MR = 180;
  const ang = useNeedle([['7.84s', 52]]);
  // the Greater pill: out of the meter, to the Less arm, down to the Greater arm
  const out = S.ease('7.84s', 14, 4);
  const up = S.ease('9.00s', 22);
  const down = S.ease('12.48s', 14);
  const seat = S.ease('14.08s', 10);
  const PW = 190;
  const p0 = {x: MCX - PW / 2, y: MCY + 40}, p1 = {x: X - PW - 30, y: g.lineTop(1) + 4}, p2 = {x: X - PW - 30, y: g.lineTop(2) + 4};
  const px = S.on('12.48s') ? lerp(p1.x, p2.x, down) + seat * 14 : lerp(p0.x, p1.x, up);
  const py = S.on('12.48s') ? lerp(p1.y, p2.y, down) : lerp(p0.y, p1.y, up);
  const eqDim = S.ease('18.88s', 12);
  return (
    <>
      <H at="0.0s" color={C.violet}>One guess, walked through</H>
      <In at="2.96s" x={100} y={262} w={190} h={120} from="pop">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(64, 800, C.gold, true)}}>50</div>
      </In>
      <Lab x={100} y={392} s={28} mono c={C.text} o={S.ease('2.96s', 12)}>guess</Lab>
      <In at="4.56s" x={340} y={262} w={190} h={120} from="pop">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(64, 800, C.text, true)}}>38</div>
        <Fork x={150} y={-42} sc={0.2} />
      </In>
      <Lab x={340} y={392} s={28} mono c={C.text} o={S.ease('4.56s', 12)}>secret_number</Lab>
      <RustCard x={X} y={Y} s={s} at="1.00s" code={MATCH}
        hl={[{line: 1, at: '11.72s', color: C.red}, {line: 2, at: '14.08s', color: C.green}]} />
      {eqDim > 0 ? <div style={{position: 'absolute', left: X + 8, top: g.lineTop(3), width: 880, height: g.lh, background: rgba(R.code, 0.7 * eqDim)}} /> : null}
      {S.on('6.16s') ? <div style={{opacity: S.ease('6.16s', 12)}}>
        <Meter cx={MCX} cy={MCY} r={MR} ang={ang} subs={false} lit={S.on('7.84s') ? 2 : -1} />
        <Illus x={MCX - 80} y={MCY + 120} t="illustration" />
      </div> : null}
      {S.on('7.84s') ? (
        <div style={{position: 'absolute', left: px, top: py, width: PW, opacity: clamp01(out * 2)}}>
          <div style={{boxSizing: 'border-box', width: PW, textAlign: 'center', padding: '4px 0', borderRadius: 999, background: seat > 0 ? mix(C.gold, C.green, seat) : C.gold, ...txt(32, 800, C.bg, true)}}>Greater</div>
        </div>
      ) : null}
      <Tick x={X - PW - 84} y={g.lineTop(1) + 4} at="11.72s" cross s={40} />
      <Tick x={X - PW - 84} y={g.lineTop(2) + 4} at="14.08s" s={40} />
      <Cap at="11.72s" x={X} y={540} s={32} c={C.red}>✗ Less: no match, skip</Cap>
      <Cap at="14.08s" x={X} y={590} s={32} c={C.green}>✓ Greater: match, run it</Cap>
      <Cap at="18.88s" x={X} y={640} s={32} c={C.dim}>Equal: never checked</Cap>
      <TerminalCard x={X} y={710} s={30} at="16.40s" cmd="" title="output" w={420} rows={1} lines={[{t: 'Too big!', at: '17.60s'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-4 It doesn't compile
const E308 = `error[E0308]: mismatched types
  --> src/main.rs:23:21
23 |     match guess.cmp(&secret_number) {
   |                 --- ^^^^^^^^^^^^^^ expected \`&String\`, found \`&{integer}\`
   |                 |
   |                 arguments to this method are incorrect
note: method defined here`;
const EL = E308.split('\n');
export const F10: React.FC = () => {
  const S = useS();
  const MX = 100, MY = 236, ms = 26;
  const m = msgGeom(MX, MY, ms);
  const dash = EL[3].indexOf('---'), car = EL[3].indexOf('^'), exp = EL[3].indexOf('expected'), fnd = EL[3].indexOf('found');
  const rev = S.ease('4.08s', 16);
  const revX = lerp(m.colX(dash), m.colX(exp), rev);
  const l3mask = !S.on('4.08s') ? m.colX(dash) : rev < 1 ? revX : !S.on('5.36s') ? m.colX(exp) : !S.on('6.24s') ? m.colX(fnd) : null;
  const l45mask = !S.on('4.08s') ? m.colX(dash) : rev < 1 ? revX : null;
  const W = Math.round(Math.max(...EL.map(l => l.length)) * ms * 0.6 + 2 * 32 + 8);
  const C1 = {x: 100, y: 590, w: 700}, C2 = {x: 980, y: 590, w: 660};
  const tr1 = S.ease('14.08s', 18), tr2 = S.ease('18.08s', 18);
  const GY = 830;
  return (
    <>
      <H at="0.0s" color={C.red}>It doesn't compile</H>
      <Lab x={MX + W + 24} y={MY + 10} s={26} c={C.dim} o={S.ease('1.28s', 10)}>cargo build · trimmed</Lab>
      <CompilerMessage x={MX} y={MY} s={ms} at="1.28s" text={E308}>
        {S.on('2.48s') ? <div style={{position: 'absolute', left: 8, top: m.lineTop(0) - MY, width: W - 16, height: m.lh, borderRadius: 6, background: rgba(C.red, 0.16 * S.ease('2.48s', 10))}} /> : null}
        {l3mask !== null ? <div style={{position: 'absolute', left: l3mask - MX, top: m.lineTop(3) - MY, width: W - (l3mask - MX) - 4, height: m.lh, background: R.term}} /> : null}
        {l45mask !== null ? <div style={{position: 'absolute', left: l45mask - MX, top: m.lineTop(4) - MY, width: W - (l45mask - MX) - 4, height: 2 * m.lh, background: R.term}} /> : null}
        {S.on('5.36s') ? <div style={{position: 'absolute', left: m.colX(exp) - MX - 4, top: m.lineTop(3) - MY + 2, width: (m.colX(fnd) - m.colX(exp)), height: m.lh - 4, borderRadius: 6, background: rgba(C.teal, 0.18 * S.ease('5.36s', 8))}} /> : null}
        {S.on('6.24s') ? <div style={{position: 'absolute', left: m.colX(fnd) - MX - 4, top: m.lineTop(3) - MY + 2, width: (m.colX(EL[3].length) - m.colX(fnd)) + 8, height: m.lh - 4, borderRadius: 6, background: rgba(C.gold, 0.18 * S.ease('6.24s', 8))}} /> : null}
      </CompilerMessage>
      {/* where each type came from */}
      {[C1, C2].map((c, i) => (
        <In key={i} at="11.84s" d={i * 4} x={c.x} y={c.y} w={c.w} h={104} from="up">
          <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 16, border: `3px solid ${i ? C.gold : C.teal}`, background: rgba(i ? C.gold : C.teal, 0.1), display: 'flex', alignItems: 'center', paddingLeft: 30, ...txt(36, 700, C.text, true)}}>
            {i === 0 ? <span style={{opacity: S.ease('14.08s', 10)}}>guess: <span style={{color: C.teal}}>String</span></span>
              : <span style={{opacity: S.ease('18.08s', 10)}}>secret_number: <span style={{color: C.gold}}>{'{integer}'}</span></span>}
          </div>
        </In>
      ))}
      <Svg>
        {tr1 > 0 ? <path d={`M${C1.x + 60},${C1.y + 104} L${C1.x + 60},${lerp(C1.y + 104, GY - 6, tr1)}`} stroke={C.teal} strokeWidth={3} fill="none" /> : null}
        {S.on('16.88s') ? <circle cx={C1.x + 60} cy={GY - 6} r={9 + 4 * Math.sin(Math.PI * S.lin('16.88s', 14))} fill={C.teal} /> : null}
        {tr2 > 0 ? <path d={`M${C2.x + 60},${C2.y + 104} L${C2.x + 60},${lerp(C2.y + 104, GY - 6, tr2)}`} stroke={C.gold} strokeWidth={3} fill="none" /> : null}
      </Svg>
      <Lab x={C1.x + 30} y={GY + 6} s={30} mono o={0.6 * S.ease('14.08s', 14, 8)}><Rs t="let mut guess = String::new();" /></Lab>
      <Cap at="16.88s" x={C1.x + 30} y={GY + 58} s={28} c={C.teal}>made by String::new: text</Cap>
      <Lab x={C2.x + 30} y={GY + 6} s={30} mono o={0.6 * S.ease('18.08s', 14, 8)}><Rs t="gen_range(1..=100)" /></Lab>
      {S.on('21.88s') ? <>
        <div style={{position: 'absolute', left: 1478, top: C2.y + 104, width: 2, height: 22, background: C.dim, opacity: S.ease('21.88s', 10)}} />
        <In at="21.88s" x={1440} y={C2.y + 124} from="down"><Val t="i32" color={C.dim} s={30} /></In>
      </> : null}
      <Cap at="21.88s" d={6} x={1380} y={C2.y + 190} s={26} c={C.dim}>unless something says otherwise</Cap>
      <Cap at="24.00s" x={1380} y={C2.y + 226} s={26} c={C.dim}>signed, 32 bits</Cap>
      <In at="26.64s" x={C1.x + C1.w + 40} y={C1.y + 10} from="pop"><div style={{...txt(80, 800, C.red), lineHeight: 1}}>≠</div></In>
      <Cap at="30.48s" x={100} y={952} s={36} c={C.gold}>text has to become a number first</Cap>
    </>
  );
};
