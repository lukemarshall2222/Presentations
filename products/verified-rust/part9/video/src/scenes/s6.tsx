// Scenes for section 6: Termination fine print
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, M, FONT, MONO, H, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {CodeCard, paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Corner, Lb, Err, Cap, CodeRow, Bead, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- F16 What "smaller" means
const Cell: React.FC<{x: number; y: number; t: string; c?: string; w?: number; o?: number; lit?: boolean}> = ({x, y, t, c = C.violet, w = 70, o = 1, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 56, opacity: o, border: `3px solid ${c}`, borderRadius: 6, background: lit ? rgba(c, 0.35) : rgba(c, 0.08), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '50px', boxSizing: 'border-box'}}>{t}</div>
);
export const F16: React.FC = () => {
  const S = useS();
  const GX = 300, G0 = 700, U = 44; // gauge: value 0 at y G0
  const gy = (v: number) => G0 - v * U;
  const d1 = S.ease('5.0s', 18);
  const d2 = S.ease('9.4s', 24);
  const v1 = S.on('9.4s') ? lerp(8, -2, d2) : lerp(8, 4, d1);
  const box = S.ease('12.0s', 16), cellOut = S.ease('14.7s', 16), slice = S.ease('16.6s', 16);
  const push = S.ease('18.8s', 16);
  // scanner over two lists
  const scan = S.on('s3') ? interpolate(S.f, [S.at('s3') + 6, S.at('26.9s')], [0, 1], CL) : 0;
  const L1 = ['12', '8', '1'], L2 = ['12', '4', '50000'];
  const ignore = S.on('30.4s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('30.4s')) / 3) : 0;
  const tup = S.ease('31.7s', 16);
  return (
    <>
      <H color={C.violet}>What "smaller" means</H>
      <Lb x={560} y={226} s={30} mono at={0}><span>{paintRust('decreases_to!(a => b)', 'dt')}</span><span style={{color: C.dim, fontFamily: FONT}}>   at every recursive call, the measure goes down</span></Lb>
      {/* the gauge */}
      <In at="s1" x={GX - 80} y={gy(9.5)} w={220} h={G0 - gy(9.5) + 140} from="fade">
        <div style={{position: 'absolute', left: 70, top: 0, width: 80, height: G0 - gy(9.5), border: `3px solid ${C.violet}`, borderBottom: 'none', borderRadius: '10px 10px 0 0', background: rgba(C.violet, 0.06)}} />
        <div style={{position: 'absolute', left: 40, top: G0 - gy(9.5) - 3, width: 140, height: 10, background: C.text}} />
        <div style={{position: 'absolute', left: 0, top: G0 - gy(9.5) - 20, fontFamily: MONO, fontSize: 24, color: C.dim}}>0</div>
      </In>
      {S.on('s1') ? (
        <>
          <div style={{position: 'absolute', left: GX - 60, top: gy(8) - 20, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>8</div>
          <div style={{position: 'absolute', left: GX + 4, top: gy(v1) - 24, width: 60, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 800, color: S.on('9.4s') ? (d2 > 0.95 ? C.red : C.gold) : d1 > 0.95 ? C.green : C.gold}}>{S.on('9.4s') ? (d2 > 0.95 ? '-2' : '•') : d1 > 0.95 ? '4' : '•'}</div>
          <Lb x={GX - 120} y={G0 + 130} s={24} mono c={C.green} at="5.6s" out="9.4s">8int =&gt; 4int ✓</Lb>
          <Lb x={GX - 120} y={G0 + 130} s={24} mono c={C.red} at="10.4s">8int =&gt; -2int ✗</Lb>
        </>
      ) : null}
      {/* datatype and sequence */}
      {S.on('12.0s') ? (
        <>
          <div style={{position: 'absolute', left: 560, top: 320, width: 190, height: 70, border: `3px solid ${C.violet}`, borderRadius: 10, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '64px', opacity: 1 - 0.4 * box}}>Some( )</div>
          <div style={{position: 'absolute', left: 560 + 120, top: lerp(332, 292, box), fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.green}}>8</div>
          <Lb x={780} y={336} s={24} c={C.green} at="12.0s" d={14}>a datatype → its fields</Lb>
        </>
      ) : null}
      {S.on('14.7s') ? (
        <>
          <Lb x={560} y={420} s={28} mono c={C.violet}>s</Lb>
          {[0, 1, 2, 3, 4].map(i => {
            const inSlice = i === 1 || i === 2;
            const isOut = i === 2;
            const dy = isOut ? -60 * cellOut : 0;
            const sy = inSlice ? 80 * slice : 0;
            return <Cell key={i} x={600 + i * 74 + (inSlice ? 20 * slice : 0)} y={410 + (S.on('16.6s') ? sy : dy)} t={String(i)} lit={S.on('16.6s') ? inSlice : isOut && cellOut > 0} />;
          })}
          <Lb x={1000} y={360} s={24} mono c={C.green} at="14.7s" d={10} out="16.6s">s =&gt; s[2] ✓</Lb>
          <Lb x={1000} y={500} s={24} mono c={C.green} at="16.6s" d={10}>s =&gt; s[1..3] ✓</Lb>
        </>
      ) : null}
      {/* not by length */}
      {S.on('s2') ? (
        <>
          <Lb x={1260} y={226 + 60} s={26} mono c={C.text}>s.push(1)</Lb>
          {[0, 1, 2, 3].map(i => <Cell key={'p' + i} x={1260 + i * 74} y={330} t={i === 3 ? '1' : '·'} c={C.slate} o={1 - 0.5 * push} />)}
          <Lb x={1260} y={410} s={26} mono c={C.text}>s</Lb>
          {[0, 1, 2].map(i => <Cell key={'s' + i} x={1260 + i * 74} y={450} t="·" c={C.slate} />)}
          <Lb x={1260} y={530} s={24} mono c={C.red} at="18.8s" d={16}>s.push(1) =&gt; s ✗  not one of its parts</Lb>
        </>
      ) : null}
      {/* lists, in order */}
      {S.on('s3') ? (
        <>
          <Lb x={560} y={600} s={22} mono c={C.text}>decreases_to!(12int, 8int, 1int =&gt; 12int, 4int, 50000int)</Lb>
          {L1.map((v, i) => <Cell key={'a' + i} x={600 + i * 130} y={650} t={v} w={120} c={i === 1 && S.on('26.9s') ? C.green : C.violet} o={i === 0 && scan > 0.5 ? 0.4 : i === 2 && S.on('30.4s') ? 0.3 + 0.5 * ignore : 1} lit={i === 1 && S.on('26.9s')} />)}
          {L2.map((v, i) => <Cell key={'b' + i} x={600 + i * 130} y={720} t={v} w={120} c={i === 1 && S.on('26.9s') ? C.green : C.violet} o={i === 0 && scan > 0.5 ? 0.4 : i === 2 && S.on('30.4s') ? 0.3 + 0.5 * ignore : 1} lit={i === 1 && S.on('26.9s')} />)}
          <div style={{position: 'absolute', left: 590 + 130 * Math.min(1, scan * 1.0), top: 640, width: 140, height: 146, border: `4px solid ${C.gold}`, borderRadius: 10, opacity: S.lin('s3', 8)}} />
          <Lb x={600} y={800} s={24} c={C.green} at="26.9s">the first pair that differs must go down ✓</Lb>
          <Lb x={600} y={836} s={24} c={C.dim} at="30.4s">after that, anything goes</Lb>
        </>
      ) : null}
      {/* tuples */}
      {S.on('s4') ? (
        <>
          <Lb x={1380} y={600} s={22} mono c={C.text}>(20int, 9int) =&gt; (11int, 15int)</Lb>
          {['(20, 9)', '(11, 15)'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 1400 + i * 215, top: 660, width: 190, height: 60, borderRadius: 30 * tup + 6, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.2 * tup), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '54px'}}>{t}</div>
          ))}
          <Lb x={1400} y={730} s={24} mono c={C.red} at="34.2s">one value, not a list ✗</Lb>
          <Lb x={1380} y={790} s={22} mono c={C.text} at="35.4s">20int, 9int =&gt; 11int, 15int</Lb>
          <Lb x={1400} y={830} s={24} mono c={C.green} at="35.4s" d={8}>scans: 20 &gt; 11 ✓</Lb>
        </>
      ) : null}
      <Illus x={1560} y={890} t="illustration" at="s1" />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F17 Defined only where it ends
const NY = 680, ZX = 960, NU = 70;
export const F17: React.FC = () => {
  const S = useS();
  // the camera chase: from "from minus one" to "forever", then a snap back
  const chase = interpolate(S.f, [S.at('6.5s'), S.at('8.4s')], [0, 1], CL);
  const back = S.ease('8.6s', 8);
  const cam = S.on('8.6s') ? lerp(110, 0, back) : 110 * chase * chase; // in units
  const vx = (v: number) => ZX + (v + cam) * NU;
  const hop1 = interpolate(S.f, [S.at('1.4s'), S.at('3.0s')], [0, 3], CL);
  const hop2 = S.on('6.5s') && !S.on('8.6s') ? interpolate(S.f, [S.at('6.5s'), S.at('8.4s')], [0, 1], CL) * 110 * chase + 1 : 1;
  const defd = S.ease('12.7s', 16);
  const fray = S.on('18.2s') ? S.lin('18.2s', 80) : 0;
  const frayOn = S.on('18.2s') && S.f < S.at('18.2s') + 95;
  const ragged = S.on('18.2s');
  const hop3 = interpolate(S.f, [S.at('21.4s'), S.at('22.8s')], [0, 2], CL);
  const tickVals: number[] = [];
  const lo = Math.floor(-cam - 14), hi = Math.ceil(-cam + 13);
  for (let v = lo; v <= hi; v++) tickVals.push(v);
  const label = (v: number) => Math.abs(v) < 6 || v % 5 === 0 ? String(v) : '';
  const raggedPath = (() => {
    let d = `M${100},${NY - 14}`;
    for (let x = 100; x <= ZX; x += 18) d += ` L${x},${NY - 14 + (Math.sin(x * 0.7) * 5 + Math.cos(x * 0.31) * 4)}`;
    d += ` L${ZX},${NY + 14}`;
    for (let x = ZX; x >= 100; x -= 18) d += ` L${x},${NY + 14 + (Math.cos(x * 0.53) * 5 + Math.sin(x * 0.29) * 4)}`;
    return d + ' Z';
  })();
  return (
    <>
      <H color={C.violet}>Defined only where it ends</H>
      <CodeCard x={160} y={230} w={820} s={26} gut lines={[
        {t: 'spec fn steps(n: int) -> int', m: 's'},
        {t: '    decreases n', m: 's'},
        {t: '    when n >= 0', m: 's', at: 's2'},
        {t: '{', m: 's'},
        {t: '    if n == 0 { 0 } else { 1 + steps(n - 1) }', m: 's'},
        {t: '}', m: 's'},
      ]} marks={[{at: 's1', line: 5, a: 28, b: 40, wave: true, out: 's2'}]} />
      <Err x={1040} y={240} s={24} at="s1" out="s2" msg="could not prove termination" rows={[{t: '1 + steps(n - 1)'}, {t: '    ^^^^^^^^^^^^', k: 'car'}]} />
      {/* the integer line; the camera pans with the countdown from -1 */}
      <Svg>
        <line x1={100} y1={NY} x2={1820} y2={NY} stroke={rgba(C.violet, 0.4)} strokeWidth={4} />
        {defd > 0 ? <rect x={ZX} y={NY - 14} width={(1820 - ZX) * defd} height={28} rx={14} fill={rgba(C.violet, 0.75)} /> : null}
        {ragged && !frayOn ? <path d={raggedPath} fill={rgba(C.slate, 0.35)} /> : null}
        {tickVals.map(v => {
          const x = vx(v);
          if (x < 100 || x > 1820) return null;
          return <g key={v}><line x1={x} y1={NY - 10} x2={x} y2={NY + 10} stroke={C.dim} strokeWidth={2} /><text x={x} y={NY + 44} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{label(v)}</text></g>;
        })}
        {S.on('1.4s') && !S.on('6.5s') ? <Bead x={vx(3 - hop1)} y={NY - 40 - 26 * Math.abs(Math.sin(hop1 * Math.PI))} c={C.gold} /> : null}
        {S.on('6.5s') && !S.on('8.6s') ? <Bead x={vx(-hop2)} y={NY - 40 - 26 * Math.abs(Math.sin(hop2 * Math.PI * 4))} c={C.red} /> : null}
        {S.on('21.4s') ? <Bead x={vx(2 - hop3)} y={NY - 40 - 26 * Math.abs(Math.sin(hop3 * Math.PI))} c={hop3 >= 2 ? C.green : C.gold} /> : null}
        {S.on('23.8s') ? (
          <g opacity={S.lin('23.8s', 8)}>
            <path d={`M${vx(-1)},${NY - 30} Q${vx(-1.5)},${NY - 110} ${vx(-2)},${NY - 30}`} fill="none" stroke={C.red} strokeWidth={4} />
            <circle cx={vx(-2)} cy={NY - 26} r={8} fill={C.red} />
          </g>
        ) : null}
        {S.on('29.1s') ? <path d={`M1180,800 C1100,700 1000,${330} 560,${306}`} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 6" opacity={S.lin('29.1s', 10)} /> : null}
      </Svg>
      {frayOn ? (
        <Fx x={90} y={NY - 40} w={ZX - 80} h={80} effects={[roughenEdges({amount: fray, border: 6 + 20 * fray, scale: 0.12, seed: 31})]}>
          <div style={{position: 'absolute', left: 10, top: 26, width: ZX - 100, height: 28, borderRadius: 4, background: rgba(C.violet, lerp(0.75, 0.3, fray))}} />
        </Fx>
      ) : null}
      <Lb x={ZX + 300} y={NY - 70} s={26} c={C.violet} at="12.7s">defined</Lb>
      <Lb x={300} y={NY - 92} s={28} c={C.amber} at="20.8s"><span style={{fontWeight: 800}}>?</span>  some unknown function</Lb>
      <Lb x={vx(0) - 300} y={NY + 70} s={24} c={C.red} at="6.5s" out="8.6s">counts down forever</Lb>
      <Lb x={ZX + 200} y={NY + 70} s={24} mono c={C.green} at="22.8s">steps(2) == 2 ✓</Lb>
      <Lb x={300} y={NY + 70} s={24} mono c={C.red} at="23.8s" d={10}>steps(-1) == 1 + steps(-2) ✗</Lb>
      <Lb x={1060} y={530} s={24} mono c={C.dim} at="s3"><span style={{color: C.text}}>reveal_with_fuel(steps, 3);</span></Lb>
      <In at="29.1s" x={1100} y={790} w={700}>
        <div style={{fontFamily: MONO, fontSize: 22, color: C.dim, background: '#0b0c10', border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 14px'}}><span style={{color: C.text, fontWeight: 700}}>note</span>: recommendation not met</div>
      </In>
      <Lb x={1100} y={850} s={24} c={C.dim} at="29.1s" d={8}>pointing at when n &gt;= 0, like a recommends</Lb>
      <Cap at="s4" y={900} c={C.violet}>when buys termination by giving up the values outside it</Cap>
      <Illus x={1560} y={NY - 120} t="illustration" at="1.4s" />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F18 A proof that the measure shrinks
/** Two ledges with the termination gap between them; plank: 0..1 slotted; path: 0..1 how far it ran. */
const Ledges: React.FC<{x: number; y: number; plank: number; path: number; ok?: boolean; fallen?: number}> = ({x, y, plank, path, ok, fallen = 0}) => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={x} y={y} width={300} height={22} fill="#6b5f45" />
      <rect x={x + 440} y={y + 130} width={300} height={22} fill="#6b5f45" />
      {plank > 0 ? <rect x={lerp(x + 120, x + 290, plank)} y={lerp(y + 230, y + 4, plank) + fallen * 260} width={160} height={16} rx={4} fill={C.teal} transform={`rotate(${lerp(0, 40, plank) + fallen * 30} ${x + 370} ${y + 60})`} opacity={1 - fallen} /> : null}
      {path > 0 ? <path d={`M${x + 40},${y - 14} H${x + 300} L${x + 300 + (path > 0.5 ? 150 : 0)},${y + (path > 0.5 ? 116 : -14)} H${x + 300 + (path > 0.5 ? 400 : 0)}`} fill="none" stroke={ok ? C.green : C.gold} strokeWidth={4} strokeDasharray="8 8" strokeDashoffset={0} opacity={0.9} pathLength={1} style={{strokeDasharray: `${path} 1`}} /> : null}
    </svg>
    <div style={{position: 'absolute', left: x, top: y - 62, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>floor_log2(n)</div>
    <div style={{position: 'absolute', left: x + 440, top: y + 68, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>floor_log2(n &gt;&gt; 1)</div>
    <div style={{position: 'absolute', left: x + 260, top: y + 190, width: 220, textAlign: 'center', fontFamily: MONO, fontSize: 24, color: C.gold}}>(n &gt;&gt; 1) &lt; n</div>
  </>
);
export const F18: React.FC = () => {
  const S = useS();
  const p0 = S.lin('9.2s', 30);
  const lp = S.ease('17.2s', 16), rp = S.ease('22.6s', 30);
  const both = S.on('s2');
  const fallen = S.ease('33.0s', 20);
  return (
    <>
      <H color={C.violet}>A proof that the measure shrinks</H>
      <Ledges x={140} y={330} plank={lp} path={S.on('s2') ? 1 : S.on('17.2s', 16) ? 1 : 0.45 * p0} ok={both} />
      <Err x={140} y={600} s={22} at="10.5s" out="17.2s" msg="could not prove termination" rows={[{t: 'floor_log2(n >> 1)'}, {t: '^^^^^^^^^^^^^^^^^^', k: 'car'}]} />
      <Lb x={140} y={240} s={26} c={C.dim} at="s1">on the left: a proof block inside the body</Lb>
      <In at="12.5s" x={140} y={590} w={820}>
        <div style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 12, padding: '10px 16px'}}>
          <div style={{borderLeft: `5px solid ${M.sp}`, paddingLeft: 10}}>{paintRust('decreases n', 'd1')}</div>
          <div style={{borderLeft: `5px solid ${M.pf}`, paddingLeft: 10, background: rgba(M.pf, 0.1)}}>{paintRust('proof {', 'p1')}</div>
          <div style={{borderLeft: `5px solid ${M.pf}`, paddingLeft: 10, background: rgba(M.pf, 0.1)}}>{paintRust('    assert(n > 1 ==> (n >> 1) < n) by (bit_vector);', 'p2')}</div>
          <div style={{borderLeft: `5px solid ${M.pf}`, paddingLeft: 10, background: rgba(M.pf, 0.1)}}>{paintRust('}', 'p3')}</div>
        </div>
      </In>
      {S.on('18.7s') ? (
        <>
          <Lb x={1060} y={240} s={26} c={C.dim}>on the right: the body stays clean</Lb>
          <Ledges x={1060} y={330} plank={rp} path={both ? 1 : 0} ok={both} fallen={fallen} />
          <In at="18.7s" x={1060} y={590} w={600}>
            <div style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 12, padding: '10px 16px'}}>
              <div style={{borderLeft: `5px solid ${M.sp}`, paddingLeft: 10}}>{paintRust('decreases n via …', 'd2')}</div>
            </div>
          </In>
          <In at="21.8s" x={1060} y={690} w={760}>
            <div style={{fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, background: rgba(M.pf, 0.08), border: `2px solid ${M.pf}`, borderRadius: 12, padding: '10px 16px'}}>
              <div>{paintRust('#[via_fn] proof fn …(n: u64)  // same parameters', 'v0')}</div>
              <div style={{opacity: 1 - S.lin('32.6s', 10)}}>{paintRust('    assert(n > 1 ==> (n >> 1) < n) by (bit_vector);', 'v1')}</div>
              {S.on('32.6s') ? <div style={{color: C.dim}}>{'    // empty'}</div> : null}
            </div>
          </In>
          {S.on('21.8s') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d="M1500,700 C1560,600 1540,520 1440,470" fill="none" stroke={M.pf} strokeWidth={3} strokeDasharray="6 6" opacity={S.lin('21.8s', 10)} /></svg> : null}
        </>
      ) : null}
      <Lb x={140} y={790} s={30} c={C.green} at="s2">both verify: 5 verified, 0 errors</Lb>
      {S.on('s3') ? (
        <>
          <CodeRow x={220} y={850} t="spec fn bit_len(n: u64) -> nat  decreases n  via bit_len_ends" s={24} at="s3" />
          <Err x={1180} y={924} s={24} at="34.9s" msg="could not prove termination" />
        </>
      ) : null}
      <Illus x={1560} y={190} t="ledges, plank: illustration" at={0} />
      <Corner blink={6} at="s3" />
    </>
  );
};
