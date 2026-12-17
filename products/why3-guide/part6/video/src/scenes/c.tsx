// Chapters 4 and 5: who runs first; loops.
import React from 'react';
import {scale} from '@remotion/effects/scale';
import {rainFall} from '@remotion/effects/rain-fall';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, interpolate, CL, Ring, Card} from '../kit';
import {Fx, Illus, Code, W, Lb, Note, ChipAt, GoalChip, lerp, clamp01, Strike} from './_shared';
import {TICK_RL, TICK_RESULT, TICK_LR, F_ARGS, RAIN, TOTALS, BREAK_TRACE} from '../model';

// ---------------------------------------------------------------- S0401 / S0402 tick () - tick ()
const TICK_CODE = 'let ref counter = 0\nlet tick () = counter <- counter + 1; counter\n...\ntick () - tick ()';
const PLACE_L = 700, PLACE_R = 1220, PLACE_Y = 600;
const Place: React.FC<{x: number; y: number; label: string; v?: number; o?: number}> = ({x, y, label, v, o = 1}) => (
  <div style={{position: 'absolute', left: x - 140, top: y - 70, width: 280, textAlign: 'center', opacity: o, color: C.text}}>
    <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>{label}</div>
    <div style={{margin: '10px auto 0', width: 86, height: 86, borderRadius: 43, border: `4px ${v === undefined ? 'dashed' : 'solid'} ${v === undefined ? C.line : C.gold}`,
      background: v === undefined ? 'transparent' : rgba(C.gold, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 46, fontWeight: 700, color: C.text}}>{v ?? ''}</div>
  </div>
);
const Readout: React.FC<{v: number; x?: number; y?: number}> = ({v, x = 1480, y = 300}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: 36, color: C.text, background: '#060a14', border: `3px solid ${C.teal}`, borderRadius: 12, padding: '10px 22px', whiteSpace: 'nowrap'}}>
    counter <span style={{color: C.teal, fontWeight: 700}}>{v}</span>
  </div>
);
export const S0401: React.FC = () => (
  <>
    <H color={C.amber}>Pause: what is the result?</H>
    <In at="q" x={200} y={250} w={1000}><Code size={32} code={TICK_CODE} tag="illustration" hl={[4]} hlColor={C.amber} /></In>
    <In at="q" d={6} x={0} y={0} from="fade"><Readout v={0} /></In>
    <In at="q" d={10} x={0} y={0} from="fade">
      <Place x={PLACE_L} y={PLACE_Y + 110} label="tick ()" />
      <div style={{position: 'absolute', left: 940, top: PLACE_Y + 50, fontFamily: MONO, fontSize: 56, color: C.text}}>-</div>
      <Place x={PLACE_R} y={PLACE_Y + 110} label="tick ()" />
    </In>
    <Ring x={1700} y={640} />
  </>
);
const Rake: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x},${y})`}>
    <line x1={20} y1={0} x2={420} y2={-300} stroke="#b88a52" strokeWidth={14} strokeLinecap="round" />
    <rect x={-10} y={-50} width={26} height={100} rx={8} fill="#ece4d2" stroke="#2a1c0e" strokeWidth={3} />
  </g>
);
export const S0402: React.FC = () => {
  const S = useS();
  // the rake deals the right place first, then the left
  const r1 = S.ease('right', 22), r2 = S.ease('left', 22);
  const deal = (t: number, tx: number, ty: number) => [lerp(960, tx, t), lerp(440, ty, t)];
  const [c1x, c1y] = deal(r1, PLACE_R, PLACE_Y + 30), [c2x, c2y] = deal(r2, PLACE_L, PLACE_Y + 30);
  const rk = S.on('left') ? [c2x + 60, c2y] : [c1x + 60, c1y];
  const cnt = S.on('left', 12) ? 2 : S.on('right', 12) ? 1 : 0;
  const calls = S.ease('calls', 16);
  const q1 = S.ease('calls', 20, 26), q2 = S.ease('calls', 20, 56);
  return (
    <>
      <H color={C.amber}>Dealt from the right</H>
      <In at="one" x={160} y={246}>
        <div style={{fontFamily: MONO, fontSize: 44, color: C.text}}>tick () - tick () <span style={{color: C.gold, fontWeight: 700, opacity: S.lin('one', 10, 6)}}>= {TICK_RESULT}</span></div>
      </In>
      <In at="one" x={0} y={0} from="fade"><Readout v={S.on('calls', 20) ? (q2 > 0.5 ? 2 : q1 > 0.5 ? 1 : 0) : cnt} y={240} /></In>
      {/* the felt */}
      <div style={{position: 'absolute', left: 200, top: 380, width: 1520, height: 430, borderRadius: 200, background: 'radial-gradient(ellipse at 50% 40%, #1f6b46, #0f3d27)', border: '10px solid #5a3a1e', opacity: S.lin('one', 12) * (1 - 0.75 * calls)}} />
      <div style={{opacity: 1 - 0.75 * calls}}>
        <Lb at="rl" x={760} y={400} w={400} center s={26} c={rgba('#ffffff', 0.7)} wt={800}>dealer</Lb>
        <Place x={PLACE_L} y={PLACE_Y} label="tick ()" v={r2 > 0.98 ? TICK_RL[0] : undefined} o={S.lin('one', 10)} />
        <div style={{position: 'absolute', left: 940, top: PLACE_Y - 60, fontFamily: MONO, fontSize: 56, color: C.text, opacity: S.lin('one', 10)}}>-</div>
        <Place x={PLACE_R} y={PLACE_Y} label="tick ()" v={r1 > 0.98 ? TICK_RL[1] : undefined} o={S.lin('one', 10)} />
        <Svg>
          {S.on('right') && r1 < 0.98 ? <g><circle cx={c1x} cy={c1y} r={40} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={4} /><text x={c1x} y={c1y + 15} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={42} fill={C.text}>{TICK_RL[1]}</text></g> : null}
          {S.on('left') && r2 < 0.98 ? <g><circle cx={c2x} cy={c2y} r={40} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={4} /><text x={c2x} y={c2y + 15} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={42} fill={C.text}>{TICK_RL[0]}</text></g> : null}
          {S.on('rl') && !S.on('res', 10) ? <Rake x={rk[0]} y={rk[1]} /> : null}
          <Arrow at="rl" d={4} x1={1300} y1={460} x2={680} y2={460} color={C.gold} w={4} bend={-30} out="res" />
        </Svg>
        <Lb at="rl" d={8} x={1300} y={420} s={26} c={C.gold} wt={800} out="res">right to left</Lb>
        <Lb at="res" x={620} y={710} s={40} mono c={C.text} wt={700}>{`${TICK_RL[0]} - ${TICK_RL[1]} = ${TICK_RESULT}`}</Lb>
        <ChipAt at="res" d={8} x={920} y={712} status="proved" size={28} />
        {S.on('ltr') ? <div style={{position: 'absolute', left: 1100, top: 712, opacity: 0.55 * S.lin('ltr', 10), color: C.text}}>
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 36, color: C.dim}}>{`left to right: 1 - 2 = ${TICK_LR}`}<Strike p={S.ease('ltr', 14, 20)} /></div>
        </div> : null}
      </div>
      {/* ordinary calls */}
      {S.on('calls') ? (
        <div style={{position: 'absolute', left: 360, top: 830, opacity: calls, display: 'flex', alignItems: 'center', gap: 22, color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: 40, color: C.text}}>f (tick ()) (tick ())</span>
          <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>receives</span>
          {[F_ARGS[0], F_ARGS[1]].map((v, i) => {
            const shown = i === 1 ? q1 : q2;
            return <div key={i} style={{width: 74, height: 74, borderRadius: 37, border: `4px solid ${shown > 0.5 ? C.gold : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, transform: `scale(${0.8 + 0.2 * shown})`}}>{shown > 0.5 ? v : ''}</div>;
          })}
          <span style={{fontFamily: FONT, fontSize: 28, color: C.dim, opacity: q2}}>first, second</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 Lazy from the left
const Spot: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <div style={{position: 'absolute', left: x - 260, top: y - 110, width: 520, height: 220, borderRadius: '50%', background: `radial-gradient(ellipse at center, ${rgba('#fff6d8', 0.42 * o)}, ${rgba('#fff6d8', 0.12 * o)} 55%, transparent 72%)`}} />
);
const LazyRow: React.FC<{k: string; y: number; l: string; op: string; r: string; val: string; goes: boolean; note?: string}> = ({k, y, l, op, r, val, goes, note}) => {
  const S = useS();
  const lx = 520, rx = 1180;
  const o1 = S.lin(k, 10);
  const move = goes ? S.ease(k, 22, 40) : 0;
  const out = goes ? 0 : S.lin(k, 6, 44);
  const sx = lerp(lx, rx, move);
  const so = o1 * (1 - out);
  return (
    <>
      {S.on(k) ? <Spot x={sx} y={y + 32} o={so} /> : null}
      <div style={{position: 'absolute', left: 140, top: y, width: 1640, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, opacity: S.lin(k, 8), color: C.text}}>
        <span style={{fontFamily: MONO, fontSize: 40, color: rgba('#ffffff', 0.4 + 0.6 * o1), width: 560, textAlign: 'center'}}>{l}</span>
        <span style={{fontFamily: MONO, fontSize: 48, fontWeight: 700, color: W.unknown}}>{op}</span>
        <span style={{fontFamily: MONO, fontSize: 40, color: goes ? rgba('#ffffff', 0.35 + 0.65 * move) : rgba('#ffffff', 0.25), width: 560, textAlign: 'center'}}>{r}</span>
      </div>
      <Lb at={k} d={22} x={lx - 60} y={y + 62} s={28} c={val === 'true' ? W.proved : W.invalid} wt={800}>{val}</Lb>
      {note ? <Lb at={k} d={50} x={rx - 230} y={y + 62} s={26} c={C.dim} wt={600} it>{note}</Lb> : null}
    </>
  );
};
export const S0403: React.FC = () => (
  <>
    <H color={W.unknown}>Lazy from the left</H>
    <Lb at="two" x={140} y={240} s={26} c={C.dim} wt={700}>i &lt; length a, so the spotlight moves on</Lb>
    <LazyRow k="two" y={290} l="i < length a" op="&&" r="a[i] = 0" val="true" goes />
    <Lb at="andf" x={140} y={470} s={26} c={C.dim} wt={700}>i = length a</Lb>
    <LazyRow k="andf" y={520} l="i < length a" op="&&" r="a[i] = 0" val="false" goes={false} note="never evaluated: no out-of-bounds access" />
    <Lb at="ort" x={140} y={700} s={26} c={C.dim} wt={700}>i = length a</Lb>
    <LazyRow k="ort" y={750} l="i >= length a" op="||" r="a[i] <> 0" val="true" goes={false} note="never evaluated" />
    <Illus x={1640} y={240} at="two" d={6} />
    <Lb at="safe" x={0} y={940} w={1920} center s={32} c={C.gold} wt={800}><span style={{fontFamily: MONO}}>&amp;&amp;</span>, <span style={{fontFamily: MONO}}>||</span>: left to right, lazily · everything else: right to left</Lb>
  </>
);

// ---------------------------------------------------------------- S0501 Toolkit: the for loop
const VOLS = ['n1', 'n1+1', '…', 'n', 'n+1', '…', 'n2'];
const VW = 116, VG = 14, VX = 210, VY = 520, VH = 190;
export const S0501: React.FC = () => {
  const S = useS();
  const rev = S.ease('down', 26);
  const vx = (i: number) => VX + lerp(i, VOLS.length - 1 - i, rev) * (VW + VG);
  const fin = S.ease('next', 24, 6);
  const fx = lerp(vx(3) + VW / 2, vx(4) + VW / 2, fin);
  const be = S.lin('end', 10);
  return (
    <>
      <In at="recap" x={100} y={210} w={1720} h={790} from="fade">
        <Card color={C.teal} pad={0} style={{width: 1720, height: 790}} />
      </In>
      <Lb at="recap" x={140} y={236} s={34} c={C.teal} wt={800}>Toolkit: the for loop</Lb>
      <In at="recap" d={6} x={140} y={296} w={1040}><Code size={28} code={'for v = e1 to e2 do invariant { i } e3 done'} /></In>
      <Lb at="once" d={20} x={140} y={384} s={26} c={C.dim} wt={600}>v: int, can't be changed · e3: unit · n1 &gt; n2: the body never runs</Lb>
      {VOLS.map((n, i) => {
        const lit = i === 0 ? S.lin('start', 10) : 0;
        return (
          <In key={i} at="recap" d={8 + i * 2} x={0} y={0} from="fade">
            <div style={{position: 'absolute', left: vx(i), top: VY, width: VW, height: VH, borderRadius: '8px 8px 2px 2px', background: n === '…' ? 'transparent' : `linear-gradient(90deg, #3d4f86, #5068a8 40%, #3d4f86)`,
              border: n === '…' ? 'none' : `3px solid ${lit > 0 ? W.proved : '#26325a'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text}}>
              <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{n}</span>
            </div>
          </In>
        );
      })}
      <div style={{position: 'absolute', left: VX - 20, top: VY + VH, width: (VW + VG) * 8 + 40, height: 18, background: '#6a4a2a', borderRadius: 4, opacity: S.lin('recap', 10)}} />
      {/* the bookend, n2+1 */}
      <div style={{position: 'absolute', left: VX + 7 * (VW + VG), top: VY + 30, width: 96, height: VH - 30, borderRadius: '30px 8px 2px 2px', background: be > 0 ? rgba(W.proved, 0.3 + 0.4 * be) : '#2a2f40', border: `3px solid ${be > 0 ? W.proved : '#505870'}`, opacity: S.lin('recap', 10, 20) * (1 - rev), display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text}}>
        <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>n2+1</span>
      </div>
      <Lb at="once" x={VX} y={VY - 50} s={28} mono c={C.gold} wt={700} out="down">e1 ⇒ n1</Lb>
      <Lb at="once" d={8} x={VX + 6 * (VW + VG) - 40} y={VY - 50} s={28} mono c={C.gold} wt={700} out="down">e2 ⇒ n2</Lb>
      {/* the finger: from n to n+1 */}
      {S.on('next') && !S.on('end', 10) ? <div style={{position: 'absolute', left: fx - 18, top: VY + VH + 24, width: 36, height: 56, borderRadius: '18px 18px 12px 12px', background: '#e8b48e', border: '3px solid #7a4a2a', opacity: S.lin('next', 8)}} /> : null}
      {/* obligations */}
      <In at="start" d={4} x={1260} y={430}><GoalChip name="i[v <- n1]" status="proved" size={26} /></In>
      <Lb at="start" d={4} x={1260} y={484} s={24} c={C.dim} wt={500}>holds at the start</Lb>
      <In at="next" d={4} x={1260} y={540}><GoalChip name="i[v <- n] ⇒ i[v <- n+1]" status="proved" size={24} /></In>
      <Lb at="next" d={4} x={1260} y={590} s={24} c={C.dim} wt={500}>after one run of e3</Lb>
      <In at="end" d={4} x={1260} y={640}><div style={{fontFamily: MONO, fontSize: 26, color: W.proved, border: `2px solid ${W.proved}`, borderRadius: 10, padding: '4px 12px'}}>after the loop: i[v &lt;- n2+1]</div></In>
      {/* edge cases */}
      <In at="edge1" x={160} y={790} w={560}>
        <div style={{border: `2px solid ${C.line}`, borderRadius: 14, padding: '12px 18px', background: rgba(C.panel, 0.8), color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>n1 = n2+1: <span style={{color: C.dim}}>no volumes, bookend alone</span></div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 8}}>
            <GoalChip name="i[v <- n2+1]" status="unknown" size={24} />
            <span style={{fontFamily: FONT, fontSize: 24, color: W.unknown}}>exit fact must be proved</span>
          </div>
        </div>
      </In>
      <In at="edge2" x={760} y={790} w={460}>
        <div style={{border: `2px dashed ${C.line}`, borderRadius: 14, padding: '12px 18px', background: rgba(C.panel, 0.4), color: C.text, opacity: 0.8}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.dim}}>n1 &gt; n2+1: empty shelf</div>
          <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginTop: 8}}>no VC at all</div>
        </div>
      </In>
      <Lb at="down" d={10} x={1260} y={720} s={28} c={C.text} wt={700}><span style={{fontFamily: MONO, color: W.kw}}>downto</span>: n1 down to n2</Lb>
      <In at="range" x={1260} y={790} w={520}>
        <div style={{fontFamily: FONT, fontSize: 26, color: C.text, border: `2px solid ${C.violet}`, borderRadius: 10, padding: '8px 14px', background: rgba(C.violet, 0.12)}}>v may be an integer range type</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 One line, unfolded
const DESUGAR = `let it = S.create e1 in
try
  while true do
    invariant/variant...
    let p = S.next it in
    e2
  done
with S.Done -> ()`;
export const S0502: React.FC = () => {
  const S = useS();
  const u = S.ease('unfold', 34);
  const sc = lerp(0.22, 1, u);
  const hl = S.on('done') ? [8] : S.on('bind') ? [5, 6] : S.on('next') ? [5] : S.on('forever') ? [3] : S.on('create') ? [1] : [];
  const SX = 470, SY = 250, SW = 980, SH = 520;
  return (
    <>
      <H color={C.violet}>One line, unfolded</H>
      {/* the folded square */}
      {!S.on('unfold', 14) ? (
        <In at="fold" x={660} y={330} w={600} h={420} from="pop">
          <div style={{position: 'relative', width: 600, height: 420, background: '#f0d6e4', borderRadius: 6, boxShadow: '0 20px 40px rgba(0,0,0,0.5)', opacity: 1 - S.lin('unfold', 12), color: '#1d1a14', overflow: 'hidden'}}>
            <div style={{position: 'absolute', right: 0, top: 0, width: 0, height: 0, borderTop: '120px solid #0a0f1f', borderLeft: '120px solid #d9b3c8'}} />
            <div style={{position: 'absolute', left: 300, top: 0, width: 2, height: 420, background: rgba('#7a3a5a', 0.25)}} />
            <div style={{position: 'absolute', left: 0, top: 210, width: 600, height: 2, background: rgba('#7a3a5a', 0.25)}} />
            <div style={{position: 'absolute', left: 34, top: 130, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#3a1a2a', lineHeight: 1.45, whiteSpace: 'pre'}}>{'for p in e1 with S do\n  invariant/variant...\n  e2\ndone'}</div>
          </div>
        </In>
      ) : null}
      {/* the unfolded sheet, grown with the scale effect */}
      {S.on('unfold') ? (
        <Fx x={SX} y={SY} w={SW} h={SH} effects={u < 0.999 ? [scale({scale: sc})] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, background: '#f6e6ee', borderRadius: 6, color: '#1d1a14'}}>
            {[1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: (SW / 4) * i, top: 0, width: 2, height: SH, background: rgba('#7a3a5a', 0.18)}} />)}
            <div style={{position: 'absolute', left: 0, top: SH / 2, width: SW, height: 2, background: rgba('#7a3a5a', 0.18)}} />
            <div style={{position: 'absolute', left: 50, top: 46, width: 880}}>
              <Code size={30} code={DESUGAR} hl={hl} hlColor={C.violet} tag="copied from the source" />
            </div>
          </div>
        </Fx>
      ) : null}
      {[['create', 'create', 'makes the iterator'], ['next', 'next', 'gives the next element'], ['Done', 'Done', 'an exception: nothing left']].map(([k, t, sub], i) => (
        <In key={k} at="three" d={i * 10} x={1490} y={300 + i * 150} from="right">
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.bg, background: C.violet, borderRadius: '10px 10px 10px 0', padding: '6px 18px', display: 'inline-block'}}>{t}</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 4}}>{sub}</div>
        </In>
      ))}
      <Lb at="create" d={10} x={SX} y={SY + SH + 30} s={28} c={C.text} wt={600}>the iterator is called <span style={{fontFamily: MONO, color: C.gold}}>it</span></Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0503 One at a time
const DROP0 = 24, DROP_EVERY = 40, FALL = 26;
const CLOUD = {x: 500, y: 330}, CUP_Y = 800;
export const S0503: React.FC = () => {
  const S = useS();
  const t0 = S.at('cloud') + DROP0;
  const k = S.f - t0;
  const landed = Math.max(0, Math.min(RAIN.length, Math.floor((k - FALL) / DROP_EVERY) + 1));
  const doneAt = t0 + (RAIN.length - 1) * DROP_EVERY + FALL + 14;
  const raining = S.f >= t0 - 6 && S.f < doneAt;
  const named = S.on('as', 10) ? 'x' : 'it';
  const code = `let ref total = 0 in\nfor e in xs with S${S.on('as', 10) ? ' as x' : ''} do\n  invariant { total = sum ${named}.seen }\n  total <- total + e\ndone`;
  return (
    <>
      <H color={C.blue}>One at a time</H>
      {/* light rain under the cloud while the iterator still has elements */}
      <Fx x={300} y={380} w={400} h={380} effects={raining ? [rainFall({time: (S.f - t0 + 30) / 30, drops: 1400, size: 1.4, speed: 1600, color: '#9cc4ff', opacity: 0.55, appearance: 'soft-solid', seed: 6})] : []}>
        <div style={{width: 400, height: 380}} />
      </Fx>
      <Svg>
        <g opacity={S.lin('cloud', 12)}>
          {[[-110, 20, 70], [-40, -20, 90], [50, -10, 80], [120, 25, 60], [0, 35, 80]].map(([dx, dy, r], i) => <circle key={i} cx={CLOUD.x + dx} cy={CLOUD.y + dy} r={r} fill="#c9d3ea" />)}
          <text x={CLOUD.x} y={CLOUD.y + 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={52} fill="#1d2440">{named}</text>
          {/* the cup */}
          <path d={`M${CLOUD.x - 130},${CUP_Y - 40} L${CLOUD.x - 100},${CUP_Y + 120} L${CLOUD.x + 100},${CUP_Y + 120} L${CLOUD.x + 130},${CUP_Y - 40}`} fill={rgba(C.blue, 0.15)} stroke={C.slate} strokeWidth={5} />
          <rect x={CLOUD.x - 100 + 4} y={CUP_Y + 120 - landed * 22} width={192} height={landed * 22} fill={rgba(C.blue, 0.45)} />
        </g>
        {RAIN.map((v, i) => {
          const t = clamp01((S.f - (t0 + i * DROP_EVERY)) / FALL);
          if (t <= 0 || t >= 1) return null;
          const y = lerp(CLOUD.y + 60, CUP_Y, t * t);
          return <g key={i}>
            <path d={`M${CLOUD.x},${y - 46} C${CLOUD.x - 30},${y - 6} ${CLOUD.x - 30},${y + 26} ${CLOUD.x},${y + 26} C${CLOUD.x + 30},${y + 26} ${CLOUD.x + 30},${y - 6} ${CLOUD.x},${y - 46} Z`} fill="#5b9dff" stroke="#cfe0ff" strokeWidth={3} />
            <text x={CLOUD.x} y={y + 16} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>{v}</text>
          </g>;
        })}
      </Svg>
      <Lb at="cloud" x={CLOUD.x - 200} y={CUP_Y + 140} w={400} center s={32} mono c={C.text} wt={700}>{`total = ${landed ? TOTALS[landed - 1] : 0}`}</Lb>
      {S.f >= doneAt ? <div style={{position: 'absolute', left: CLOUD.x + 140, top: CLOUD.y - 90, transform: `scale(${S.sp(doneAt)})`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.bg, background: C.red, borderRadius: 8, padding: '4px 14px'}}>S.Done</div> : null}
      {/* what it has produced */}
      <In at="cloud" d={10} x={860} y={270} w={940}>
        <div style={{fontFamily: MONO, fontSize: 30, color: C.text, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12, padding: '12px 20px', whiteSpace: 'pre'}}>
          <span style={{color: C.gold}}>{named}.seen</span> = [{RAIN.slice(0, landed).join('; ')}]
        </div>
      </In>
      <In at="cloud" d={14} x={860} y={400} w={940}>
        <Code size={28} code={code} hl={S.on('inv') ? [3] : []} hlColor={C.gold} tag="illustration" />
      </In>
      <Lb at="as" d={12} x={860} y={690} s={28} c={C.text} wt={600}><span style={{fontFamily: MONO, color: W.kw}}>with S as x</span>: the iterator is called x</Lb>
      <Lb at="variant" d={6} x={860} y={790} w={940} s={30} c={C.gold} wt={800}>a while true loop stops only if a variant says why</Lb>
      <Lb at="variant" d={14} x={860} y={880} s={24} c={C.dim} wt={500} it>follows from the desugaring</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0504 Leaving by name
const LOOPS = `label A in
while true do
  variant...
  while true do
    variant...
    break A (* abort the outer loop *)
  done
done`;
const RC = {x: 600, y: 600}, RO = 250, RI = 115;
export const S0504: React.FC = () => {
  const S = useS();
  const t = S.f / 30;
  const outerA = t * 0.9;
  // inner car: circles the inner ring; skips a stop sign on "continue"; leaves for the outer ring on "plain"
  const skip = S.on('cont', 8) ? 0.9 : 0;
  const innerA = t * 1.8 + skip;
  const toOuter = S.ease('plain', 22);
  const ringR = lerp(RI, RO, toOuter);
  const exitT = S.ease('both', 16);
  const off = S.ease('both', 14, 10);
  const colY = S.ease('both', 10, 26), colX = S.ease('both', 8, 36);
  const ax = RC.x + Math.cos(Math.PI * 0.75) * RO, ay = RC.y + Math.sin(Math.PI * 0.75) * RO;
  const carA = (a: number, r: number) => [RC.x + Math.cos(a) * r, RC.y + Math.sin(a) * r];
  let [ix, iy] = carA(innerA, ringR);
  if (S.on('both')) { [ix, iy] = [lerp(ax, 240, exitT), lerp(ay, 960, exitT)]; }
  const [ox, oy] = carA(outerA, RO);
  const Car = ({x, y, c}: {x: number; y: number; c: string}) => <rect x={x - 22} y={y - 14} width={44} height={28} rx={8} fill={c} stroke="#0a0f1f" strokeWidth={3} />;
  return (
    <>
      <H color={C.teal}>Leaving by name</H>
      <Fx x={200} y={300} w={740} h={700} effects={S.on('both', 4) && colX < 1 ? [tvSignalOff({amount: off})] : []}
        style={{transform: `scale(${lerp(1, 0.004, colX)}, ${lerp(1, 0.006, colY)})`, transformOrigin: `${RC.x - 200}px ${RC.y - 300}px`}}>
        <svg width={740} height={700} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform="translate(-200,-300)">
            <line x1={ax} y1={ay} x2={240} y2={960} stroke="#3a4260" strokeWidth={48} strokeLinecap="round" />
            <circle cx={RC.x} cy={RC.y} r={RO} fill="none" stroke="#3a4260" strokeWidth={54} />
            <circle cx={RC.x} cy={RC.y} r={RO} fill="none" stroke={rgba('#ffffff', 0.35)} strokeWidth={3} strokeDasharray="18 16" />
            <circle cx={RC.x} cy={RC.y} r={RI} fill="none" stroke="#3a4260" strokeWidth={44} />
            <circle cx={RC.x} cy={RC.y} r={RI} fill="none" stroke={rgba('#ffffff', 0.35)} strokeWidth={3} strokeDasharray="12 12" />
            <line x1={RC.x + RI} y1={RC.y} x2={RC.x + RO} y2={RC.y} stroke="#3a4260" strokeWidth={36} />
            <circle cx={RC.x} cy={RC.y} r={RI - 34} fill="#1f5a3a" />
            {/* stop sign on the inner ring */}
            <g opacity={S.lin('cont', 8)}><rect x={RC.x - 20} y={RC.y + RI - 20} width={40} height={40} rx={8} fill={C.red} transform={`rotate(45 ${RC.x} ${RC.y + RI})`} /></g>
            <Car x={ox} y={oy} c={C.gold} />
            <Car x={ix} y={iy} c={C.teal} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 30, top: 610, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '2px 14px'}}>exit A</div>
      </Fx>
      {colX >= 1 ? <div style={{position: 'absolute', left: RC.x - 6, top: RC.y - 6, width: 12, height: 12, borderRadius: 6, background: C.text, opacity: 1 - S.lin('both', 20, 50)}} /> : null}
      <Lb at="cont" d={10} x={240} y={250} s={26} c={C.dim} wt={600} out="plain">continue: skip to the next round</Lb>
      <Lb at="plain" d={20} x={240} y={250} s={26} c={C.teal} wt={700} out="label">plain break: inner loop left</Lb>
      <In at="loops" x={1060} y={250} w={760}>
        <Code size={28} code={LOOPS} hl={S.on('label') ? [1, 6] : []} hlColor={C.gold} tag="copied from the source" />
      </In>
      <Lb at="label" d={110} x={1060} y={720} s={26} c={C.dim} wt={600}>visits before break A, 3 × 3 nest, breaking at (1,1):</Lb>
      <Lb at="label" d={122} x={1060} y={766} s={30} mono c={C.text} wt={700}>{BREAK_TRACE.join(' ')} <span style={{color: C.gold}}>exit A</span></Lb>
      <Illus x={1060} y={820} at="label" d={122} />
      <Lb at="both" d={4} x={1060} y={884} s={30} c={C.gold} wt={800}>both loops end at once</Lb>
    </>
  );
};
