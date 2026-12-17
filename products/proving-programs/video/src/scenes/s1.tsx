// Scenes for section 1: The shared skeleton (S1-1, S1-2, S1-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Code, Machine, MPlate, Tx, Lb, Draw, lerp, clamp01, mix, bump, txt, FAM, lineY, codeGeo} from '../motifs';
import {SUM_TO, spanBox} from './s0';

// S1-1: five frames on the rail with nothing inside them
const STAGES = [{t: 'program', c: C.blue, k: '5.3s'}, {t: 'property', c: C.amber, k: '7.1s'}, {t: 'question', c: C.text, k: '9.4s'}, {t: 'engine', c: C.text, k: '11.2s'}, {t: 'verdict', c: C.text, k: '12.0s'}];
export const F03: React.FC = () => {
  const S = useS();
  const FW = 290, FH = 420, GAP = 67, FY = 330, X0 = 100;
  const fx = (i: number) => X0 + i * (FW + GAP);
  const track = S.ease('2.9s', 18);
  const rise = S.ease('13.9s', 18);
  return (
    <>
      <H color={C.slate} at="0.2s">Five stages every tool shares</H>
      <Svg>
        <line x1={X0} y1={FY + FH / 2} x2={X0 + (1720) * track} y2={FY + FH / 2} stroke={C.line} strokeWidth={4} />
        {STAGES.map((s, i) => {
          if (!S.on('3.3s', i * 3)) return null;
          const p = S.ease('3.3s', 12, i * 3);
          const trace = S.ease(S.at('17.5s') + Math.round(i * (S.at('18.6s') - S.at('17.5s')) / 4), 10);
          return (
            <g key={i} opacity={p}>
              <rect x={fx(i)} y={FY} width={FW} height={FH} rx={20} fill="#181b21" stroke={mix('#4a505c', s.c, S.lin(s.k, 10))} strokeWidth={4} />
              {trace > 0 ? <rect x={fx(i) + 22} y={FY + 80} width={FW - 44} height={FH - 104} rx={14} fill="none" stroke={rgba(C.dim, 0.9)} strokeWidth={3} strokeDasharray="12 9" opacity={trace} /> : null}
              {trace > 0 ? <Tx x={fx(i) + FW / 2} y={FY + FH / 2 + 50} s={120} c={rgba(C.dim, 0.55)} o={trace}>?</Tx> : null}
              {i < 4 ? <polygon points={`${fx(i) + FW + 18},${FY + FH / 2 - 12} ${fx(i) + FW + 44},${FY + FH / 2} ${fx(i) + FW + 18},${FY + FH / 2 + 12}`} fill={C.dim} /> : null}
            </g>
          );
        })}
        {/* the question: arrows from program and property meeting at its edge */}
        <Arrow x1={fx(0) + FW / 2} y1={FY + FH + 10} x2={fx(2) + FW / 2 - 40} y2={FY + FH + 14} at="9.4s" color={C.blue} w={4} bend={150} />
        <Arrow x1={fx(1) + FW / 2} y1={FY + FH + 10} x2={fx(2) + FW / 2 - 10} y2={FY + FH + 14} at="9.4s" d={4} color={C.amber} w={4} bend={70} />
        {/* the engine: a small grey machine with its eye, gone once the frames are hollow */}
        {S.on('11.2s') ? <Machine x={fx(3) + FW / 2} y={FY + FH / 2 + 60} s={0.75} c={C.slate} o={S.lin('11.2s', 10) * (1 - rise)} eye={1} /> : null}
      </Svg>
      {STAGES.map((s, i) => S.on(s.k) ? (
        <div key={i} style={{position: 'absolute', left: fx(i), width: FW, top: lerp(FY + FH / 2 - (i === 3 ? 120 : 24), FY + 22, rise), textAlign: 'center', opacity: S.lin(s.k, 10), ...txt(40, 800, s.c)}}>{s.t}</div>
      ) : null)}
    </>
  );
};

// S1-2: a state travelling through {P} C {Q}; tags pinned where they hold; two machines
const TAGS = [
  {k: 'pre', at: 'pre', t: 'precondition: true on entry', line: 0, ty: 0},
  {k: 'inv', at: '17.8s', t: 'loop invariant: true on every pass', line: 3, ty: 2},
  {k: 'asrt', at: '21.0s', t: 'assertion: true at one line', line: 3, ty: 3.6},
  {k: 'post', at: '24.0s', t: 'postcondition: true on return', line: 4, ty: 5.2},
];
export const F04: React.FC = () => {
  const S = useS();
  const shrink = S.ease('11.9s', 22);
  // the triple: big across the middle, then small at the top edge
  const tx = lerp(960, 1420, shrink), ty = lerp(470, 178, shrink), ts = lerp(1, 0.5, shrink);
  const litP = S.ease('6.9s', 10), litQ = S.ease('10.2s', 10);
  const dx = S.on('10.2s') ? 290 : S.on('8.2s') ? lerp(-290, 290, S.lin('8.2s', S.at('10.2s') - S.at('8.2s'))) : -290;
  const CX = 90, CY = 500, CS = 28;
  const ly = (i: number) => lineY(CY, CS, i);
  const TX = 860;
  return (
    <>
      <H color={C.slate} at="2.4s">A tiny vocabulary</H>
      {S.on('3.8s') ? (
        <div style={{position: 'absolute', left: tx - 400, top: ty - 70, width: 800, height: 140, transform: `scale(${ts})`, transformOrigin: 'center center'}}>
          {[{t: '{P}', c: C.amber, k: '3.8s', x: 110, lit: litP}, {t: 'C', c: C.blue, k: '4.6s', x: 400, lit: 0}, {t: '{Q}', c: C.amber, k: '5.3s', x: 690, lit: litQ}].map((p, i) => S.on(p.k) ? (
            <div key={i} style={{position: 'absolute', left: p.x - 130, width: 260, top: 0, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin(p.k, 8), borderRadius: 24, background: rgba(p.c, 0.06 + 0.18 * p.lit), border: `3px solid ${rgba(p.c, 0.35 + 0.65 * p.lit)}`}}>
              <span style={{...txt(96, 700, p.c, true)}}>{p.t}</span>
            </div>
          ) : null)}
          {S.on('6.9s') && shrink < 1 ? <div style={{position: 'absolute', left: 400 + dx - 14, top: 56, width: 28, height: 28, borderRadius: 14, background: C.text, opacity: S.lin('6.9s', 6) * (1 - shrink)}} /> : null}
        </div>
      ) : null}
      {S.on('3.8s') && shrink < 0.5 ? <Lb at="6.9s" x={460} y={600} w={1000} center s={34} c={C.dim} wt={600} out="11.9s">if P holds before C runs, then Q holds after</Lb> : null}
      {/* the sum_to card and the four property tags */}
      <In at="14.2s" x={0} y={0}>
        <Code x={CX} y={CY} w={700} s={CS} lines={SUM_TO} border={rgba(C.blue, 0.6)} />
      </In>
      <Svg>
        {S.on('inv') ? (() => { const b = spanBox(CX, CY, CS, 3, 4, 11); return <rect x={b.x - 4} y={b.y - 4} width={b.w + 8} height={b.h + 8} rx={14} fill="none" stroke={C.amber} strokeWidth={4} opacity={S.lin('17.8s', 8)} />; })() : null}
        {S.on('pre') ? <circle cx={CX + 26 * CS * 0.6 + CS * 0.8 + 6} cy={ly(0)} r={7} fill={C.amber} opacity={S.lin('pre', 8)} /> : null}
        {S.on('24.0s') ? <circle cx={CX + 4 * CS * 0.6 + CS * 0.8 + 26} cy={ly(4)} r={7} fill={C.amber} opacity={S.lin('24.0s', 8)} /> : null}
        {S.on('21.0s') ? (() => { const b = spanBox(CX, CY, CS, 3, 26, 6); return <g opacity={S.lin('21.0s', 8)}><rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill={rgba(C.amber, 0.2)} stroke={C.amber} strokeWidth={3} /><circle cx={b.x + b.w / 2} cy={b.y - 10} r={8} fill={C.amber} /></g>; })() : null}
        {TAGS.map((t, i) => {
          if (!S.on(t.at)) return null;
          const p = S.ease(t.at, 12);
          const y = CY + 10 + t.ty * 62;
          const src = [CX + 704, ly(t.line) + (t.k === 'inv' ? -8 : t.k === 'asrt' ? 8 : 0)];
          const tgt = [TX - 10, y + 24];
          return <g key={i} opacity={p}>
            <path d={`M${src[0]},${src[1]} C${(src[0] + tgt[0]) / 2 + 40},${src[1]} ${(src[0] + tgt[0]) / 2},${tgt[1]} ${tgt[0]},${tgt[1]}`} fill="none" stroke={rgba(C.amber, 0.8)} strokeWidth={2.5} />
            <circle cx={src[0]} cy={src[1]} r={5} fill={C.amber} />
          </g>;
        })}
      </Svg>
      {TAGS.map((t, i) => S.on(t.at) ? (
        <In key={i} at={t.at} x={TX} y={CY + 10 + t.ty * 62} from="left">
          <div style={{...txt(28, 700, C.amber), background: rgba(C.amber, 0.1), border: `2px solid ${rgba(C.amber, 0.7)}`, borderRadius: 10, padding: '4px 14px'}}>{t.t}</div>
        </In>
      ) : null)}
      {/* two engines */}
      <Svg>
        <Machine x={1560} y={500} c={C.slate} o={S.lin('27.0s', 10)} label={S.on('29.2s') ? 'SAT' : undefined} ls={32} />
        <Machine x={1560} y={840} c={C.slate} o={S.lin('27.0s', 10, 4)} label={S.on('32.6s') ? 'SMT' : undefined} ls={32} />
        {S.on('29.2s') ? <g opacity={S.lin('29.2s', 8)}>{'0110'.split('').map((b, i) => <Tx key={i} x={1515 + i * 30} y={410} s={28} c={C.text} mono>{b}</Tx>)}</g> : null}
        {[{t: 'n : Int', k: '34.5s', x: 1420}, {t: 'a[i]', k: '35.4s', x: 1500}, {t: 'f(x)', k: '35.9s', x: 1580}].map((c, i) => {
          if (!S.on(c.k)) return null;
          const p = S.ease(c.k, 14);
          const y = lerp(680, 770, p);
          return <g key={i} opacity={1 - clamp01((p - 0.7) / 0.3)}>
            <rect x={c.x - 6 + (1600 - c.x - 40) * p * 0.6} y={y - 28} width={c.t.length * 17 + 20} height={38} rx={8} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={2} />
            <Tx x={c.x + 4 + (1600 - c.x - 40) * p * 0.6} y={y} s={26} c={C.text} mono a="start">{c.t}</Tx>
          </g>;
        })}
      </Svg>
      <Lb at="30.7s" x={1660} y={500} s={26} c={C.dim} wt={600}>true-or-false{'\n'}</Lb>
      <Lb at="30.7s" x={1660} y={532} s={26} c={C.dim} wt={600}>puzzles</Lb>
      {S.on('32.6s') ? <Lb at="34.5s" x={1660} y={846} s={26} c={C.dim} wt={600}>integers,</Lb> : null}
      {S.on('32.6s') ? <Lb at="35.4s" x={1660} y={878} s={26} c={C.dim} wt={600}>arrays,</Lb> : null}
      {S.on('32.6s') ? <Lb at="35.9s" x={1660} y={910} s={26} c={C.dim} wt={600}>functions</Lb> : null}
      {S.on('41.4s') ? (() => {
        const st = S.ease('43.9s', 16);
        return (
          <div style={{position: 'absolute', left: 1330, width: 500, top: lerp(600, 680, st), textAlign: 'center', opacity: S.lin('41.4s', 10)}}>
            <div style={{...txt(26, 800, C.dv), display: 'inline-block', background: rgba(C.dv, 0.12), border: `2px solid ${C.dv}`, borderRadius: 10, padding: '4px 14px'}}>deductive verifiers: Verus, Creusot</div>
            {st > 0 ? <div style={{...txt(24, 600, C.dim), marginTop: 6, opacity: st}}>built on automated theorem provers</div> : null}
          </div>
        );
      })() : null}
    </>
  );
};

// S1-3: three frosted cabinet panes clearing one at a time
export const F05: React.FC = () => {
  const S = useS();
  const COLS = [{f: FAM.mc, x: 140, k: '6.1s', cap: 'inside the code'}, {f: FAM.dv, x: 740, k: '10.2s', cap: "at the function's edges"}, {f: FAM.pa, x: 1340, k: '13.6s', cap: 'as a type'}];
  const PW = 440, PH = 330, PY = 290;
  return (
    <>
      {COLS.map((c, i) => {
        const clear = S.ease(c.k, 18);
        const pane = S.ease('3.8s', 14, i * 3);
        return (
          <React.Fragment key={i}>
            <Lb at="0.6s" d={i * 3} x={c.x} y={200} w={PW} center s={36} c={c.f.c}>{c.f.n}</Lb>
            {pane > 0 ? (
              <div style={{position: 'absolute', left: c.x, top: PY, width: PW, height: PH, opacity: pane, transform: `translateY(${(1 - pane) * 30}px)`, borderRadius: 18, border: `3px solid ${C.walnut}`, background: '#121419', overflow: 'hidden'}}>
                <svg width={PW} height={PH} style={{position: 'absolute', inset: 0, filter: `blur(${(1 - clear) * 10}px)`}}>
                  {i === 0 ? <g>
                    <rect x={90} y={50} width={260} height={230} rx={14} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={4} />
                    {[0, 1, 2, 3, 4].map(k => <rect key={k} x={115} y={78 + k * 40} width={k === 3 ? 180 : 150 + (k % 2) * 40} height={14} rx={7} fill={k === 3 ? C.amber : rgba(C.blue, 0.7)} />)}
                  </g> : i === 1 ? <g>
                    <rect x={110} y={70} width={220} height={190} rx={14} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={4} />
                    {[0, 1, 2, 3].map(k => <rect key={k} x={135} y={104 + k * 38} width={130 + (k % 2) * 40} height={14} rx={7} fill={rgba(C.blue, 0.7)} />)}
                    <path d="M95,50 L95,34 L345,34 L345,50" fill="none" stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
                    <path d="M95,280 L95,296 L345,296 L345,280" fill="none" stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
                  </g> : <g>
                    <path d="M80,50 L360,50 L360,150 L390,150 L390,200 L360,200 L360,290 L80,290 Z" fill="none" stroke={C.amber} strokeWidth={5} strokeDasharray="0" />
                    <path d="M96,66 L344,66 L344,162 L370,162 L370,188 L344,188 L344,274 L96,274 Z" fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
                    {[0, 1, 2, 3].map(k => <rect key={k} x={120} y={96 + k * 40} width={130 + (k % 2) * 40} height={14} rx={7} fill={rgba(C.blue, 0.7)} />)}
                  </g>}
                </svg>
                {/* the frosted glass */}
                <div style={{position: 'absolute', inset: 0, background: rgba('#c9d2dc', 0.22 * (1 - clear))}} />
              </div>
            ) : null}
            <Lb at={c.k} x={c.x} y={PY + PH + 18} w={PW} center s={32} c={C.text}>{c.cap}</Lb>
          </React.Fragment>
        );
      })}
      <Illus x={1600} y={140} at="3.8s" />
      <Svg>
        {COLS.map((c, i) => <line key={i} x1={c.x + PW / 2} y1={PY + PH + 76} x2={c.x + PW / 2} y2={PY + PH + 76 + 110 * S.ease('15.7s', 24, i * 3)} stroke={c.f.c} strokeWidth={3} opacity={S.on('15.7s') ? 0.9 : 0} />)}
      </Svg>
      {COLS.map((c, i) => <MPlate key={i} x={c.x + PW / 2 - 150} y={810} w={300} n={`#${i + 1}`} kind="none" c={c.f.c} o={S.ease('18.5s', 12, i * 2)} />)}
    </>
  );
};
