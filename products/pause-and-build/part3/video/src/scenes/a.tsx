// Chapters 0–1: intro, Toolkit A (four ways to pass a parameter), Problem 1 (one fragment, four results).
import React from 'react';
import {interpolate} from 'remotion';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, rgba, useS, CL} from '../kit';
import {L, QScene, QStrip, Answer, Takeaway, Toolkit, Listing, Cell, Lab, Mono, Illus, Fx, codeX, codeY, ez, lerp, clamp01, typedN} from '../series';
import {Car, Track, Icon, IconTag, MINK, Method} from '../motifs';
import {FRAG_RESULTS} from '../model.mjs';

export const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c}}>{t}</span>;
const METHODS: Method[] = ['value', 'reference', 'value-result', 'name'];

// ================================================================ S0001 intro: the four-step strip as four stations
export const S0001: React.FC = () => {
  const S = useS();
  const title = 'Pause and Build', sub = 'Follow the Links';
  const n1 = typedN(S, title.length, S.at('title'), S.at('title', 22));
  const n2 = typedN(S, sub.length, S.at('title', 18), S.at('title', 40));
  const trackY = 840, signs = [330, 730, 1130, 1530];
  const trackP = ez(S, 'title', 40, 20);
  // the car comes in from the right, passes "In plain words" and stops at "Answer"
  const cp = S.on('build') ? ez(S, 'build', 50) : 0;
  const carX0 = 1960, carX1 = signs[2] - 105;
  const carXx = lerp(carX0, carX1, cp);
  const passed = carXx + 105 <= signs[3];
  const lit = [S.on('pause'), S.on('quiet'), S.on('build', 30), S.on('build') && passed];
  const litAt = ['pause', 'quiet', 'build', 'build'];
  const words = ['Question', '4 s', 'Answer', 'In plain words'];
  return (
    <>
      <Mono x={150} y={170} s={120} c={C.text} style={{fontFamily: FONT, fontWeight: 800}}>{title.slice(0, n1)}</Mono>
      <Mono x={156} y={330} s={64} c={C.copper} style={{fontFamily: FONT, fontWeight: 700}}>{sub.slice(0, n2)}</Mono>
      <Track y={trackY} x1={110} x2={1810} p={trackP} />
      {signs.map((sx, i) => {
        const o = clamp01((trackP * 1700 + 110 - sx + 160) / 160);
        const on = lit[i];
        const lp = on ? (i === 3 ? 1 : S.lin(litAt[i], 10, i === 2 ? 30 : 0)) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: sx - 160, top: 470, width: 320, height: trackY - 470, opacity: o}}>
            <div style={{position: 'absolute', left: 152, top: 90, width: 16, height: trackY - 470 - 90, background: rgba(C.steel, 0.6)}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: 320, height: 96, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${on ? C.copper : rgba(C.steel, 0.7)}`, background: on ? rgba(C.copper, 0.16) : C.panel, boxShadow: on ? `0 0 ${24 * lp}px ${rgba(C.copper, 0.5)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
              <div style={{opacity: lp, display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT, fontWeight: 800, fontSize: i === 3 ? 36 : 42, color: i === 1 ? C.amber : C.text}}>
                {i === 1 ? <svg width={40} height={40}><circle cx={20} cy={20} r={15} fill="none" stroke={C.amber} strokeWidth={6} /></svg> : null}{words[i]}
              </div>
            </div>
          </div>
        );
      })}
      {cp > 0 ? <Car id="M" label=" " bare x={carXx} y={trackY - 26 - 150} /> : null}
      <Illus x={110} y={trackY + 40} t="track, stations and car: illustration" o={trackP} />
    </>
  );
};

// ================================================================ S0101 Toolkit A: four ways to pass a parameter
export const S0101: React.FC = () => {
  const S = useS();
  const cy = 220, ix = 1250, a1 = 1450, a2 = 1650, cw = 150, chh = 84;
  const xx = a1, xy = 470;
  const storeP = S.on('kit') ? ez(S, 'kit', 20, 6) : 0;
  const show = (k: string, until?: string) => (S.on(k) ? S.lin(k, 10) : 0) * (until && S.on(until) ? 1 - S.lin(until, 10) : 1);
  // value: a cast pressed from a[1]
  const vO = show('copied', 'ref'), vP = S.on('copied') ? ez(S, 'copied', 26) : 0;
  // reference: a soldered lead
  const rO = show('own', 'vr'), rP = S.on('own') ? ez(S, 'own', 22) : 0;
  // value-result: an addressed envelope, posted on "out"
  const eO = show('remember', 'name'), eP = S.on('out') ? ez(S, 'out', 26) : 0;
  // name: a fishing line, cast on "use"
  const nO = show('text');
  const hk1 = S.on('use') ? ez(S, 'use', 16) : 0, hk2 = S.on('use') ? ez(S, 'use', 16, 26) : 0;
  const hook = {x: lerp(lerp(1720, ix + cw / 2, hk1), a1 + cw / 2, hk2), y: lerp(lerp(680, cy + chh + 8, hk1), cy + chh + 8, hk2)};
  const fl = {x: 1720, y: 580};
  const readI = S.on('use', 14) && !S.on('use', 30), readA = S.on('use', 40);
  const iconAt: Record<Method, string> = {value: 'copied', reference: 'own', 'value-result': 'remember', name: 'text'};
  return (
    <>
      <Toolkit title="four ways to pass a parameter" w={950} s={27} rows={[
        {at: 'formal', k: 'Formal and actual:', t: <>in {m('procedure p(x)')}, {m('x')} is the formal; in the call {m('p(a[i])')}, {m('a[i]')} is the actual.</>},
        {at: 'value', k: 'By value:', t: <>the actual's value is copied into a fresh local cell. Changing {m('x')} changes only that copy.</>},
        {at: 'ref', k: 'By reference:', t: <>{m('x')} names the actual's cell, the one it denotes when the call is made. Changing {m('x')} changes that cell.</>},
        {at: 'vr', k: 'By value-result:', t: <>copy in as by value, and remember the actual's location, <i>computed at the call</i>. On return, copy the formal's final value out to that location.</>},
        {at: 'name', k: 'By name:', t: <>{m('x')} stands for the actual's text, {m('a[i]')}, evaluated again in the caller's environment every time {m('x')} is used.</>},
      ]} />
      <div style={{opacity: storeP}}>
        <Cell x={ix} y={cy} w={cw} h={chh} label="i" v={<span style={{color: readI ? C.violet : C.text}}>1</span>} color={readI ? C.violet : C.slate} />
        <Cell x={a1} y={cy} w={cw} h={chh} label="a[1]" v={eP > 0.85 ? <span style={{color: C.green}}>10</span> : '10'} color={readA ? C.violet : eP > 0.85 ? C.green : C.slate} />
        <Cell x={a2} y={cy} w={cw} h={chh} label="a[2]" v="20" />
      </div>
      {/* value: the cast */}
      {vO > 0 ? <div style={{opacity: vO}}>
        <div style={{position: 'absolute', left: lerp(a1, xx, vP), top: lerp(cy, xy, vP), width: cw, height: chh, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(160deg, #d9dde8, #9aa3bb)`, border: `3px solid ${C.slate}`, boxShadow: 'inset -6px -8px 0 rgba(0,0,0,0.18), 0 10px 22px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: '#2a2f45'}}>10</div>
        <Lab x={xx} y={xy + chh + 12} w={cw} center s={28} c={C.slate} style={{fontFamily: MONO}}>x</Lab>
        <Lab x={xx + cw + 24} y={xy + 22} s={24} c={C.slate} o={vP}>a cast: a copy</Lab>
      </div> : null}
      {/* reference: the lead */}
      {rO > 0 ? <div style={{opacity: rO}}>
        <Cell x={xx} y={xy} w={cw} h={chh} color={C.blue} v="" label="x" />
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <path d={`M${xx + cw},${xy + chh / 2} C${xx + cw + 120},${xy + 20} ${xx + cw + 120},${cy + chh + 40} ${xx + cw - 20},${cy + chh}`} fill="none" stroke={C.blue} strokeWidth={7} strokeLinecap="round" strokeDasharray="420 420" strokeDashoffset={420 * (1 - rP)} />
          {rP > 0.95 ? <><circle cx={xx + cw - 20} cy={cy + chh} r={9} fill={C.gold} /><circle cx={xx + cw - 20} cy={cy + chh} r={22 * S.lin('own', 14, 20)} fill="none" stroke={rgba(C.gold, 1 - S.lin('own', 14, 20))} strokeWidth={4} /></> : null}
        </svg>
        <Lab x={xx + cw + 130} y={xy - 40} s={24} c={C.blue} o={rP}>a soldered lead</Lab>
      </div> : null}
      {/* value-result: copy + envelope */}
      {eO > 0 ? <div style={{opacity: eO}}>
        <Cell x={xx} y={xy} w={cw} h={chh} color={C.green} v="10" label="x" />
        <div style={{position: 'absolute', left: lerp(xx + cw + 40, a1 + 20, eP), top: lerp(xy + 4, cy + 10, eP), transform: `scale(${1 - 0.6 * eP})`, transformOrigin: '0 0', opacity: eP > 0.97 ? 0 : 1}}>
          <Icon kind="value-result" sz={96} />
        </div>
        <Lab x={xx + cw + 160} y={xy + 26} s={24} c={C.green} o={1 - eP}>addressed to a[1]</Lab>
      </div> : null}
      {/* name: the fishing line */}
      {nO > 0 ? <div style={{opacity: nO}}>
        <Cell x={xx} y={xy} w={cw} h={chh} color={C.violet} v="" dotted label="x" />
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <path d={`M${xx + cw},${xy + 10} Q${xx + cw + 60},${xy - 40} ${fl.x},${fl.y - 22}`} fill="none" stroke={C.violet} strokeWidth={4} />
          <path d={`M${fl.x},${fl.y + 22} Q${(fl.x + hook.x) / 2 + 30},${(fl.y + hook.y) / 2 + 40} ${hook.x},${hook.y}`} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="6 5" />
          <path d={`M${hook.x},${hook.y} l0,14 q0,12 -10,8`} fill="none" stroke={C.violet} strokeWidth={4} strokeLinecap="round" />
        </svg>
        <div style={{position: 'absolute', left: fl.x - 44, top: fl.y - 22, width: 88, height: 44, borderRadius: 22, background: rgba(C.violet, 0.3), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>a[i]</div>
        <Lab x={1560} y={720} s={24} c={C.violet} o={1}>a line with its text</Lab>
        {readI ? <Lab x={ix} y={cy - 44} w={cw} center s={24} c={C.violet}>i reads 1</Lab> : null}
      </div> : null}
      {/* the icons, kept for the part */}
      {METHODS.map((k, i) => <IconTag key={k} kind={k} x={1150} y={420 + i * 118} sz={56} o={S.on(iconAt[k]) ? S.lin(iconAt[k], 12, 20) : 0} />)}
      <Illus x={1250} y={880} t="cast, lead, envelope, line: illustration" o={storeP} />
    </>
  );
};

// ================================================================ S0102 Problem 1 question
const segM = (t: string, kind: Method, at: string) => ({t, c: MINK[kind], at, b: true, after: <span style={{marginLeft: 8, marginRight: 4}}><Icon kind={kind} sz={44} /></span>});
export const S0102: React.FC = () => (
  <QScene k={1} n={3} s={44} text={[
    'Give a single program fragment that produces a different result under each of ',
    segM('call-by-value', 'value', 'v'), ', ', segM('call-by-reference', 'reference', 'r'), ', ',
    segM('call-by-value-result', 'value-result', 'vr'), ' and ', segM('call-by-name', 'name', 'n'),
    '. Explain how the fragment shows the differences.',
  ]} />
);

// ================================================================ S0103 W1: what the fragment needs — railway points
const FRAG = `var i : integer;
    a : array [1..2] of integer;

procedure p(x : integer);
begin  i := 2;  a[1] := 5;  x := x + 1  end;

begin  i := 1;  a[1] := 10;  a[2] := 20;
       p(a[i])  end`;
export const S0103: React.FC = () => {
  const S = useS();
  const mainY = 690, endX = 940;
  const sw = [{x: 330, y: 330, c: C.gold, k: 'asg', t: 'assigns to x'}, {x: 520, y: 450, c: C.green, k: 'direct', t: 'changes a[1] directly'}, {x: 710, y: 570, c: C.teal, k: 'movei', t: 'moves i before x'}];
  // which siding each token ends in: value → 0, value-result → 1, reference → 2, name → main
  const route: Record<Method, number> = {value: 0, 'value-result': 1, reference: 2, name: 3};
  const order: Method[] = ['value', 'value-result', 'reference', 'name'];
  const thrown = sw.map(s0 => (S.on(s0.k) ? ez(S, s0.k, 30) : 0));
  const tokenPos = (k: Method, qi: number) => {
    const r = route[k];
    // waiting in the queue on the main line
    const start = {x: 290 - qi * 60, y: mainY};
    const go = r < 3 ? thrown[r] : thrown[2];
    if (go <= 0) {
      // shuffle forward as tokens ahead leave
      return start;
    }
    const pts = r < 3 ? [start, {x: sw[r].x, y: mainY}, {x: sw[r].x + 110, y: sw[r].y}, {x: endX, y: sw[r].y}] : [start, {x: endX, y: mainY}];
    // walk the polyline
    const segs = pts.slice(1).map((p2, j) => Math.hypot(p2.x - pts[j].x, p2.y - pts[j].y));
    let dist = go * segs.reduce((a, b) => a + b, 0);
    for (let j = 0; j < segs.length; j++) {
      if (dist <= segs[j]) { const t = dist / segs[j]; return {x: lerp(pts[j].x, pts[j + 1].x, t), y: lerp(pts[j].y, pts[j + 1].y, t)}; }
      dist -= segs[j];
    }
    return pts[pts.length - 1];
  };
  const codeP = S.on('frag') ? 1 : 0;
  const cx = 1040, cyy = 236, cs = 26;
  const ul = S.on('frag') ? ez(S, 'frag', 18, 50) : 0;
  const under = [{ln: 5, c0: 28, n: 10, c: C.gold}, {ln: 5, c0: 16, n: 9, c: C.green}, {ln: 5, c0: 7, n: 6, c: C.teal}, {ln: 8, c0: 7, n: 7, c: C.teal}];
  return (
    <>
      <QStrip k={1} n={3} shrink text={<>One fragment, four different results: value, reference, value-result, name</>} />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <line x1={110} y1={mainY + 24} x2={endX + 40} y2={mainY + 24} stroke={C.steel} strokeWidth={5} />
        {sw.map((s0, i) => (
          <g key={i}>
            <path d={`M${s0.x},${mainY + 24} L${s0.x + 110},${s0.y + 24} L${endX + 40},${s0.y + 24}`} fill="none" stroke={thrown[i] > 0 ? s0.c : rgba(C.steel, 0.6)} strokeWidth={5} />
            <line x1={s0.x - 4} y1={mainY + 24} x2={s0.x + 46 * Math.cos(-0.5 * thrown[i])} y2={mainY + 24 - 46 * Math.sin(0.5 * thrown[i])} stroke={s0.c} strokeWidth={9} strokeLinecap="round" />
          </g>
        ))}
      </svg>
      {sw.map((s0, i) => (
        <div key={i} style={{position: 'absolute', left: s0.x - 30, top: mainY + 46, width: 170, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, color: s0.c}}>{i + 1}</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: thrown[i] > 0 ? s0.c : C.dim, lineHeight: 1.15}}>{s0.t}</div>
        </div>
      ))}
      {order.map((k, qi) => { const p2 = tokenPos(k, qi); return <div key={k} style={{position: 'absolute', left: p2.x - 28, top: p2.y - 40}}><Icon kind={k} sz={56} /></div>; })}
      {order.map((k, qi) => {
        const done = (route[k] < 3 ? thrown[route[k]] : thrown[2]) > 0.98;
        const yy = route[k] < 3 ? sw[route[k]].y : mainY;
        return done ? <Lab key={k + qi} x={endX - 150} y={yy - 70} s={24} c={MINK[k]} weight={800}>{k}</Lab> : null;
      })}
      <Illus x={110} y={250} t="railway points: illustration" />
      <Listing x={cx} y={cyy} w={780} s={cs} lang="pascal" code={FRAG} o={codeP} show={i => (S.f - S.at('frag', i * 4)) / 12} />
      {ul > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {under.map((u, i) => <line key={i} x1={codeX(cx, cs, u.c0)} y1={codeY(cyy, cs, u.ln) + cs * 0.62} x2={codeX(cx, cs, u.c0) + u.n * cs * 0.6 * ul} y2={codeY(cyy, cs, u.ln) + cs * 0.62} stroke={u.c} strokeWidth={5} strokeLinecap="round" />)}
      </svg> : null}
      <Lab x={cx} y={cyy + 430} s={26} c={C.dim} o={ul} w={780}>Underlines: <span style={{color: C.gold}}>1</span> assign to the formal · <span style={{color: C.green}}>2</span> change a[1] directly · <span style={{color: C.teal}}>3</span> move i, then use a[i]</Lab>
    </>
  );
};

// ================================================================ S0104 W2: the four runs — four flip scoreboards
type Flip = {at: string; v: number; d?: number};
const FlipNum: React.FC<{x: number; y: number; v0: number; flips: Flip[]; c?: string; bold?: boolean}> = ({x, y, v0, flips, c = C.text, bold}) => {
  const S = useS();
  let v = v0, prev = v0, t = 1;
  flips.forEach(fl => { if (S.on(fl.at, fl.d || 0)) { prev = v; v = fl.v; t = S.lin(fl.at, 12, fl.d || 0); } });
  const shown = t < 0.5 ? prev : v;
  const sy = Math.abs(Math.cos(Math.PI * t));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 120, height: 80, borderRadius: 10, background: '#0b1022', border: `2px solid ${rgba(C.line, 1)}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 39, height: 2, background: rgba('#000000', 0.7), zIndex: 2}} />
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: bold ? 800 : 700, color: c, transform: `scaleY(${sy})`}}>{shown}</div>
    </div>
  );
};
export const S0104: React.FC = () => {
  const S = useS();
  const bx = (k: number) => 500 + k * 330, by = 240, bw = 300, bh = 330;
  const final = S.on('four');
  const flips: Record<Method, {a1: Flip[]; a2: Flip[]}> = {
    value: {a1: [{at: 'five', v: 5}], a2: []},
    reference: {a1: [{at: 'five', v: 5}, {at: 'six', v: 6, d: 18}], a2: []},
    'value-result': {a1: [{at: 'five', v: 5}, {at: 'out', v: 11, d: 22}], a2: []},
    name: {a1: [{at: 'five', v: 5}], a2: [{at: 'tw1', v: 21}]},
  };
  const xLine: Record<Method, React.ReactNode> = {
    value: <>x = {S.on('five', 20) ? '11' : '10'}{S.on('ref') ? <span style={{color: C.red}}> dropped</span> : null}</>,
    reference: <>x is a[1]</>,
    'value-result': <>x = {S.on('five', 20) ? '11' : '10'}</>,
    name: <>x means a[i]</>,
  };
  const what: Record<Method, string> = {value: 'x was a copy', reference: 'x was a[1] itself', 'value-result': '11 copied out over 5', name: 'a[i] used when i was 2'};
  // the copy-out: the envelope posts itself, the board flips under an amber wash
  const envP = S.on('out') ? ez(S, 'out', 22) : 0;
  const wash = S.on('out') ? interpolate(S.f, [S.at('out', 16), S.at('out', 26), S.at('out', 60)], [0, 0.55, 0], CL) : 0;
  const board = (k: Method, i: number, rel = false) => {
    const x0 = rel ? 0 : bx(i), y0 = rel ? 0 : by;
    const r = FRAG_RESULTS[k];
    return (
      <div style={{position: 'absolute', left: x0, top: y0, width: bw, height: bh, boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${rgba(MINK[k], 0.8)}`, color: C.text}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px 0'}}>
          <Icon kind={k} sz={48} />
          <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase', color: MINK[k]}}>{k}</div>
        </div>
        <Mono x={26} y={104} s={30} c={C.dim}>a[1]</Mono>
        <FlipNum x={140} y={88} v0={10} flips={flips[k].a1} bold={final} c={final ? C.gold : C.text} />
        <Mono x={26} y={196} s={30} c={C.dim}>a[2]</Mono>
        <FlipNum x={140} y={180} v0={20} flips={flips[k].a2} bold={final} c={final ? C.gold : C.text} />
        <Mono x={26} y={278} s={25} c={C.dim} weight={600} o={final ? 1 - S.lin('four', 10) : 1}>{xLine[k]}</Mono>
        {final ? <Mono x={26} y={272} s={32} c={C.gold} o={S.lin('four', 10, 8)}>{`(${r[0]}, ${r[1]})`}</Mono> : null}
      </div>
    );
  };
  return (
    <>
      <QStrip k={1} n={3} text={<>One fragment, four different results: value, reference, value-result, name</>} />
      <Listing x={100} y={240} w={350} s={30} lang="pascal" title="procedure body" code={'i := 2;\na[1] := 5;\nx := x + 1\nreturn'}
        hl={[{at: 'val', a: 1, b: 1}, {at: 'five', a: 2, b: 2}, {at: 'six', a: 3, b: 3}, {at: 'out', a: 4, b: 4}, {at: 'tw1', a: 3, b: 3, c: C.violet}, {at: 'four', a: 4, b: 4}]} />
      {METHODS.map((k, i) => k === 'value-result' ? null : <React.Fragment key={k}>{board(k, i)}</React.Fragment>)}
      <Fx x={bx(2)} y={by} w={bw} h={bh} effects={wash > 0.01 ? [tint({color: C.amber, amount: wash})] : []}>{board('value-result', 2, true)}</Fx>
      {envP > 0 && envP < 0.98 ? <div style={{position: 'absolute', left: lerp(bx(2) + 200, bx(2) + 150, envP), top: lerp(by + 360, by + 100, envP), transform: `scale(${1 - 0.5 * envP})`}}><Icon kind="value-result" sz={72} /></div> : null}
      {METHODS.map((k, i) => <Lab key={k} x={bx(i)} y={by + bh + 14} w={bw} center s={25} c={MINK[k]} o={final ? S.lin('four', 12, 4 + i * 4) : 0}>{what[k]}</Lab>)}
      <Answer x={500} y={680} w={1320} at="four" d={22} s={34}>(5, 20) · (6, 20) · (11, 20) · (5, 21)<span style={{color: C.dim, fontSize: 26, fontWeight: 600}}>   i ends as 2 in all four</span></Answer>
      <Takeaway at="tw" d={4} s={26}>Value copies a value; reference shares the cell; value-result copies in and back out to where the actual was; name looks the actual up again at every use.</Takeaway>
      <Illus x={100} y={600} t="scoreboards: illustration" />
    </>
  );
};
