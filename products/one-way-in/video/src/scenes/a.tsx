// Chapters 0 and 1: cold open; programs are not computations.
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {P, Code, codeY, kw, nm, Token, Chips, INPUT, runUniq, runGoto, stepAt, Fx, Illus, Who, VarBox, lerp, CLine} from '../motifs';

// ---------------------------------------------------------------- the two programs
export const GOTO_LINES: CLine[] = [
  {t: <>    {nm('read')}(x);</>},
  {t: <>{'2: '}{kw('if')} x = 0 {kw('then goto')} 8;</>},
  {t: <>    {nm('writeln')}(x);</>},
  {t: <>{'4: '}{nm('read')}(next);</>},
  {t: <>    {kw('if')} next = x {kw('then goto')} 4;</>},
  {t: <>    x := next;</>},
  {t: <>    {kw('goto')} 2;</>},
  {t: <>{'8: '};</>},
];
export const UNIQ_LINES: CLine[] = [
  {t: <>{nm('read')}(x);</>},
  {t: <>{kw('while')} x ≠ 0 {kw('do begin')}</>},
  {t: <>{nm('writeln')}(x);</>, ind: 1},
  {t: <>{kw('repeat')}{' '}{nm('read')}(next) {kw('until')} next ≠ x;</>, ind: 1},
  {t: <>x := next</>, ind: 1},
  {t: <>{kw('end')}</>},
];
export const IN0 = [...INPUT, 0];
export const GSTEPS = runGoto(IN0);
export const USTEPS = runUniq(IN0);

// ---------------------------------------------------------------- S0001 The same job, twice
const LX = 110, RX = 1050, PY = 290, LH = 50, PW = 760;
export const S0001: React.FC = () => {
  const S = useS();
  const t0 = S.at('run', 10), t1 = S.at('out', -10);
  const gi = stepAt(S.f, t0, (t1 - t0) / GSTEPS.length, GSTEPS.length);
  const ui = stepAt(S.f, t0, (t1 - t0) / USTEPS.length, USTEPS.length);
  const g = gi >= 0 ? GSTEPS[gi] : null, u = ui >= 0 ? USTEPS[ui] : null;
  // jumps taken so far, grouped by arc
  const taken: Record<string, number> = {};
  GSTEPS.slice(0, gi + 1).forEach(st => { if (st.jump) { const k = st.jump.join('>'); taken[k] = (taken[k] || 0) + 1; } });
  const arcX = LX + PW + 16;
  const showL = S.on('two'), lit = S.on('left'), rlit = S.on('right');
  return (
    <>
      <In at="two" x={0} y={0} w={1920} h={1080} from="fade">
        <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 660, top: 128, letterSpacing: 2, textTransform: 'uppercase'}}>input</T>
        <Chips x={790} y={110} vals={IN0} cell={66} s={32} dim={i => (g && i < g.pos ? 0.3 : 1)} />
        <Code x={LX} y={PY} w={PW} lines={GOTO_LINES} lh={LH} s={30} active={g ? g.line : -1} title="with go-to" color={lit ? C.red : C.slate} />
        <Code x={RX} y={PY} w={PW} lines={UNIQ_LINES} lh={LH} s={30} active={u ? u.line : -1} title="structured" color={rlit ? C.green : C.slate} />
      </In>
      {showL ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {Object.entries(taken).map(([k, n], j) => {
            const [a, b] = k.split('>').map(Number);
            const ya = codeY(PY, a, LH, true), yb = codeY(PY, b, LH, true);
            const bulge = 50 + 26 * j;
            return <path key={k} d={`M${arcX},${ya} C${arcX + bulge},${ya} ${arcX + bulge},${yb} ${arcX + 6},${yb}`} fill="none" stroke={rgba(C.red, 0.85)} strokeWidth={2 + 1.6 * n} />;
          })}
          {rlit ? <path d={`M${RX + PW + 16},${codeY(PY, 4, LH, true)} C${RX + PW + 60},${codeY(PY, 4, LH, true)} ${RX + PW + 60},${codeY(PY, 1, LH, true)} ${RX + PW + 22},${codeY(PY, 1, LH, true)}`} fill="none" stroke={rgba(C.green, 0.85)} strokeWidth={5} opacity={S.lin('right', 14)} /> : null}
        </svg>
      ) : null}
      {g ? <Token x={LX - 26} y={codeY(PY, g.line, LH, true)} /> : null}
      {u ? <Token x={RX - 26} y={codeY(PY, u.line, LH, true)} /> : null}
      {g ? <Chips x={LX} y={790} vals={g.out} cell={70} s={34} /> : null}
      {u ? <Chips x={RX} y={790} vals={u.out} cell={70} s={34} /> : null}
      <In at="run" x={LX} y={750} w={300}><T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>output</T></In>
      <In at="run" x={RX} y={750} w={300}><T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>output</T></In>
      <Foot at="out" d={10} y={920} s={32} c={C.text}>Same input, same output. Only one of them can be read top to bottom.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Progress through the text
const LINE_COL = [C.slate, C.gold, C.blue, C.teal, C.violet, C.slate];
export const S0002: React.FC = () => {
  const S = useS();
  const n = USTEPS.length;
  const k = S.on('fan') ? Math.min(n, 1 + Math.floor((S.f - S.at('fan')) / 5)) : 0;
  const tx = (i: number) => 920 + (i % 22) * 40, ty = (i: number) => 330 + Math.floor(i / 22) * 70;
  const cur = k > 0 ? USTEPS[k - 1].line : -1;
  return (
    <>
      <H color={C.gold}>Progress through the text</H>
      <In at="quote" x={100} y={250} w={1720}>
        <T s={32} w={500} lh={1.35} style={{fontStyle: 'italic'}}>“…programs so well structured that the intellectual effort needed to understand them is proportional to program length.”</T>
      </In>
      <Who x={100} y={350} at="quote" d={10}>Edsger Dijkstra, 1972</Who>
      <In at="fan" x={0} y={0} w={1920} h={1080} from="fade">
        <Code x={100} y={430} w={720} lines={UNIQ_LINES.map((l, i) => ({...l, t: <><span style={{display: 'inline-block', width: 14, height: 14, borderRadius: 4, background: LINE_COL[i], marginRight: 14}} />{l.t}</>}))} lh={50} s={28} active={cur} />
        <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 920, top: 400, letterSpacing: 2, textTransform: 'uppercase'}}>the computation, action by action</T>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {USTEPS.slice(0, k).map((st, i) => (
            <line key={i} x1={820} y1={codeY(430, st.line, 50)} x2={tx(i) - 2} y2={ty(i) + 120} stroke={rgba(LINE_COL[st.line], i === k - 1 ? 0.9 : 0.12)} strokeWidth={i === k - 1 ? 3 : 1.5} />
          ))}
        </svg>
        {USTEPS.slice(0, k).map((st, i) => <div key={i} style={{position: 'absolute', left: tx(i), top: ty(i) + 110, width: 26, height: 22, borderRadius: 6, background: LINE_COL[st.line], opacity: i === k - 1 ? 1 : 0.75}} />)}
      </In>
      {['one way in, one way out', 'invariants'].map((t, i) => (
        <In key={t} at="ideas" d={i * 20} x={300 + i * 700} y={880} w={620} from="down">
          <div style={{textAlign: 'center', padding: '14px 0', borderRadius: '16px 16px 6px 6px', background: rgba(i ? P.inv : P.ctl, 0.2), border: `3px solid ${i ? P.inv : P.ctl}`, fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.text}}>{t}</div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Values change
export const S0101: React.FC = () => {
  const S = useS();
  const col = S.ease('assign', 20, 20);
  const slide = S.ease('forget', 22);
  const dis = S.lin('forget', 30);
  const arr = S.on('array');
  const drop = S.ease('array', 20, 40);
  const rd = S.ease('read', 26, 10);
  const xv = S.on('read', 36) ? '9' : null;
  return (
    <>
      <H color={C.blue}>Values change</H>
      <In at="box" x={0} y={0} w={1920} h={1080} from="fade">
        <VarBox x={220} y={330} name="x" v="" w={160} />
        <Illus x={220} y={470} />
      </In>
      {/* old value: dissolves when the new one arrives */}
      {S.on('box') && !S.on('read', 36) ? (
        <Fx x={220} y={366} w={160} h={90} effects={dis > 0 && dis < 1 ? [pixelDissolve({progress: dis, columns: 14, rows: 8, seed: 3, feather: 0.2})] : []}>
          {dis < 1 ? <div style={{width: 160, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.text}}>7</div> : null}
        </Fx>
      ) : null}
      {S.on('forget') && !S.on('read', 36) ? <div style={{position: 'absolute', left: lerp(760, 220, slide), top: 366, width: 160, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.text}}>5</div> : null}
      {xv ? <div style={{position: 'absolute', left: 220, top: 366, width: 160, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.text}}>{xv}</div> : null}
      <In at="assign" x={560} y={366} w={700}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 52, color: C.text, whiteSpace: 'pre'}}>
          x := {S.on('forget', 22) ? <span style={{color: C.dim}}>2 + 3</span> : col < 0.5 ? <span style={{opacity: 1 - col * 2}}>2 + 3</span> : <span style={{color: C.blue, opacity: S.on('forget') ? 1 - slide : 1}}>5</span>}
        </div>
      </In>
      <In at="forget" d={20} x={560} y={460} w={700}><T s={30} w={700} c={C.dim}>the old value is forgotten</T></In>
      {arr ? (
        <In at="array" x={0} y={0} w={1920} h={1080} from="fade">
          <T s={26} w={700} c={C.dim} style={{position: 'absolute', left: 220, top: 600, fontStyle: 'italic'}}>A[1..5]</T>
          {[0, 0, 0, 0, 0].map((v, i) => (
            <div key={i} style={{position: 'absolute', left: 220 + i * 110, top: 640, width: 96, height: 80, borderRadius: 12, border: `3px solid ${P.val}`, background: rgba(P.val, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text}}>{i === 2 && drop >= 1 ? 5 : v}</div>
          ))}
          {[1, 2, 3, 4, 5].map(i => <T key={i} s={22} w={600} c={C.dim} center style={{position: 'absolute', left: 220 + (i - 1) * 110, top: 726, width: 96}}>{i}</T>)}
          <div style={{position: 'absolute', left: 220 + 2 * 110 + 30, top: 770, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: P.ctl}}>↑ i</div>
          {drop > 0 && drop < 1 ? <div style={{position: 'absolute', left: 220 + 2 * 110, top: lerp(560, 640, drop), width: 96, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.blue}}>5</div> : null}
          <div style={{position: 'absolute', left: 860, top: 650, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text}}>A[i] := x</div>
        </In>
      ) : null}
      <In at="read" x={1300} y={330} w={500}>
        <T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>input</T>
        <div style={{display: 'flex', gap: 10}}>
          {['9', '4', '…'].map((v, i) => <div key={i} style={{width: 70, height: 70, borderRadius: 12, border: `2.5px solid ${P.val}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text, opacity: i === 0 && rd > 0.2 ? 0.2 : 1}}>{v}</div>)}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text, marginTop: 24}}>{nm('read')}(x)</div>
      </In>
      {rd > 0 && rd < 1 ? <div style={{position: 'absolute', left: lerp(1300, 220, rd), top: lerp(372, 366, rd), width: 160, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 48, color: C.blue}}>9</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 A short text, a long computation
export const S0102: React.FC = () => {
  const S = useS();
  const burst = S.on('unspool') ? Math.sin(Math.PI * S.lin('unspool', 18)) : 0;
  const acts = ['writeln(1, 1)', 'writeln(2, 4)', 'writeln(3, 9)'];
  const grow = S.on('while') ? (S.f - S.at('while', 20)) * 9 : 0;
  return (
    <>
      <H color={C.blue}>A short text, a long computation</H>
      <In at="line" x={0} y={0} w={1920} h={1080} from="fade">
        <Fx x={100} y={240} w={1720} h={420} effects={burst > 0.02 ? [zoomBlur({amount: 0.35 * burst, center: [0.3, 0.12]})] : []}>
          <div style={{position: 'absolute', left: 30, top: 20, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text, whiteSpace: 'pre'}}>{kw('for')} i {kw('from')} 1 {kw('to')} 3 {kw('do')}{' '}{nm('writeln')}(i, i*i)</div>
          {acts.map((a, i) => S.on('unspool', 6 + i * 8) ? (
            <div key={i} style={{position: 'absolute', left: 90, top: lerp(20, 110 + i * 80, S.ease('unspool', 16, 6 + i * 8)), fontFamily: MONO, fontWeight: 700, fontSize: 38, color: C.blue, opacity: S.lin('unspool', 8, 6 + i * 8)}}>{a}</div>
          ) : null)}
          {S.on('unspool', 30) ? (
            <div style={{position: 'absolute', left: 1200, top: 110, width: 420, padding: '14px 22px', borderRadius: 14, background: '#070b16', border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 32, color: '#cfe8d6', lineHeight: 1.5}}>
              {['1 1', '2 4', '3 9'].map((l, i) => <div key={i} style={{opacity: S.on('unspool', 34 + i * 8) ? 1 : 0}}>{l}</div>)}
            </div>
          ) : null}
        </Fx>
        <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: 1300, top: 200}}>output</T>
      </In>
      <In at="while" x={130} y={690} w={1700}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text, whiteSpace: 'pre'}}>{kw('while')} there is input {kw('do')} something</div>
      </In>
      {S.on('while', 20) ? (
        <div style={{position: 'absolute', left: 130, top: 780, height: 40, width: Math.min(1500, grow), borderRadius: 8, background: `repeating-linear-gradient(90deg, ${rgba(C.blue, 0.55)} 0 30px, transparent 30px 40px)`}}>
          <div style={{position: 'absolute', right: -16, top: -4, width: 0, height: 48, borderRight: `4px dashed ${C.dim}`}} />
          <T s={24} w={700} c={C.dim} style={{position: 'absolute', left: 0, top: 54, whiteSpace: 'nowrap'}}>length unknown until it runs</T>
        </div>
      ) : null}
      <Foot at="gap" y={930} s={32} c={C.text}>The static text is not the dynamic computation.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Two principles
const Piece: React.FC<{x: number; title: string; body: string; c: string; tab: 'out' | 'in'}> = ({x, title, body, c, tab}) => (
  <div style={{position: 'absolute', left: x, top: 330, width: 640, height: 340}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${c}`, padding: '28px 34px', boxSizing: 'border-box'}}>
      <T s={40} w={800} c={c}>{title}</T>
      <T s={30} w={500} lh={1.35} style={{marginTop: 14}}>{body}</T>
    </div>
    {tab === 'out'
      ? <div style={{position: 'absolute', right: -48, top: 130, width: 90, height: 90, borderRadius: 90, background: C.panel, border: `3px solid ${c}`, clipPath: 'inset(0 0 0 48%)'}} />
      : <div style={{position: 'absolute', left: -45, top: 130, width: 90, height: 90, borderRadius: 90, background: C.bg, border: `3px solid ${c}`, clipPath: 'inset(0 0 0 50%)'}} />}
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const k = S.ease('lock', 30);
  // the pieces approach, overshoot a little as if to clash, then seat
  const gap = S.on('lock') ? lerp(260, 0, k) + 30 * Math.sin(Math.PI * k) * (1 - k) : 260;
  return (
    <>
      <H color={C.gold}>Two principles</H>
      <In at="cards" x={0} y={0} w={1920} h={1080} from="fade">
        <Piece x={320 - gap / 2} title="Structured programming" body="The structure of the text should help us understand what the program does." c={C.green} tab="out" />
        <Piece x={960 + gap / 2} title="Efficiency" body="Let the machine underneath be used directly and efficiently." c={C.amber} tab="in" />
      </In>
      <In at="lock" d={30} x={100} y={740} w={1720}><T s={36} w={800} c={C.text} center>They don't fight: structured programs can be just as fast, and are easier to tune.</T></In>
    </>
  );
};
