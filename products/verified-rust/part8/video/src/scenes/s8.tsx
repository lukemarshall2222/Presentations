// Scenes for section 8: What verified promises
import React from 'react';
import {evolvePath} from '@remotion/paths';
import {C, M, In, H, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {CornerMap, TrustMap, TBox, Typed, RLine, Lbl, Band, CORNER, lerp, clamp01, mix, lineY, colX, txt, mono} from '../motifs';

const STAGE = 7;

// ---------------------------------------------------------------- F23 Three promises, and the small print
const FIND_HEAD = [
  {t: 'fn find(v: &Vec<u64>, x: u64) -> (r: Option<usize>)', m: 'e'},
  {t: '    ensures', m: 's'},
  {t: '        r matches Some(i) ==> i < v.len() && v@[i as int] == x,', m: 's'},
];
const NONE_LINE = '        r is None ==> forall|j: int| 0 <= j < v.len() ==> v@[j] != x,';
const LOOP = ['    let mut k: usize = 0;', '    while k < v.len()', '        invariant', '            k <= v.len(),', '            forall|j: int| 0 <= j < k ==> v@[j] != x,', '        decreases v.len() - k,', '    {', '        if v[k] == x { return Some(k); }', '        k = k + 1;', '    }'];
const LOOPM = 'eeppppeeee';

/** S8-1: three promises; the ensures as a net under the function's output, meshed over the Some half only;
    a None ball drops through; the second ensures knots the other half; the real loop; both balls caught. */
export const F23: React.FC = () => {
  const S = useS();
  const col = S.ease('s1', 20);
  const PR = ['memory safe', 'no panics', 'meets its specification'];
  const rowX = [100, 330, 530];
  const s = 22;
  const lines = [
    ...FIND_HEAD,
    {t: NONE_LINE, m: 's', at: '27.4s'},
    {t: '{', m: 'e'},
    ...LOOP.map((t, i) => ({t, m: LOOPM[i], at: '33.1s'})),
    {t: '    None', m: 'e'},
    {t: '}', m: 'e'},
  ];
  // the net
  const NX = 1180, NW = 540, NY = 560, SAG = 110, MID = NX + NW / 2;
  const rim = `M${NX},${NY} Q${MID},${NY + SAG * 2} ${NX + NW},${NY}`;
  const rimP = S.lin('12.6s', 20);
  const meshL = S.lin('16.1s', 16), meshR = S.lin('27.4s', 16);
  const yAt = (x: number) => { const t = (x - NX) / NW; return NY + 2 * t * (1 - t) * SAG * 2; };
  const mesh = (x0: number, x1: number, p: number, id: string, c: string) => p <= 0 ? null : (
    <g>
      <clipPath id={id}><path d={`M${x0},${NY} L${x1},${NY} L${x1},${yAt(x1)} ${Array.from({length: 21}, (_, i) => { const x = x1 - (x1 - x0) * i / 20; return `L${x},${yAt(x)}`; }).join(' ')} Z`} /></clipPath>
      <g clipPath={`url(#${id})`} opacity={p}>
        {Array.from({length: 24}, (_, i) => <line key={'a' + i} x1={x0 - 200 + i * 26} y1={NY} x2={x0 - 200 + i * 26 + 220} y2={NY + 220} stroke={c} strokeWidth={2} />)}
        {Array.from({length: 24}, (_, i) => <line key={'b' + i} x1={x0 - 200 + i * 26} y1={NY + 220} x2={x0 - 200 + i * 26 + 220} y2={NY} stroke={c} strokeWidth={2} />)}
      </g>
    </g>
  );
  // chute (the function's output)
  const CH = {x: MID - 60, y: 440, w: 120, h: 50};
  // the None ball: falls through at 20.7; caught red at 31.4 (re-dropped); fades at 33.1
  const ballR = 30;
  const b1 = S.lin('20.7s', 26);
  const b2 = S.lin('31.0s', 12);
  const ballX = NX + NW * 0.76;
  const catchY = yAt(ballX) - ballR - 4;
  let bY = -1, bC = C.slate, bO = 1;
  if (S.on('20.7s') && !S.on('31.0s')) { bY = lerp(CH.y + CH.h, 960, b1 * b1); bO = 1 - clamp01((bY - 820) / 120); }
  if (S.on('31.0s')) { bY = lerp(CH.y + CH.h, catchY, Math.min(1, b2 * b2)); bC = S.on('31.4s') ? C.red : C.slate; bO = 1 - S.lin('33.1s', 10); }
  const good = S.lin('34.9s', 16);
  const ball = (x: number, y: number, t: string, c: string, o: number, w = 0) => (
    <g opacity={o}>
      <rect x={x - ballR - w / 2} y={y - ballR} width={ballR * 2 + w} height={ballR * 2} rx={ballR} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
      <text x={x} y={y + 8} textAnchor="middle" fill={C.text} fontFamily="JetBrains Mono" fontSize={22} fontWeight={700}>{t}</text>
    </g>
  );
  const rx = NX + NW * 0.26;
  return (
    <>
      <H color={C.green}>Three promises, and the small print</H>
      <CornerMap stage={STAGE} />
      {PR.map((p, i) => {
        const x = lerp(260, rowX[i], col), y = lerp(330 + i * 110, 232, col), fs = lerp(56, 28, col);
        const ul = i === 2 ? S.lin('9.8s', 14) : 0;
        return (
          <In key={i} at={['6.5s', '7.7s', '9.4s'][i]} x={x} y={y} w={900}>
            <span style={{...txt(fs, 800, i === 2 && S.on('9.8s') ? C.gold : C.green), borderBottom: ul > 0 ? `${lerp(6, 3, col)}px solid ${rgba(C.gold, ul)}` : undefined}}>{p}</span>
          </In>
        );
      })}
      <In at="2.8s" x={lerp(260, 940, col)} y={lerp(240, 238, col)} w={700} style={{opacity: col > 0 ? 1 : 1}}>
        <span style={txt(lerp(30, 24, col), 600, C.dim)}>{col > 0.5 ? 'for code that opted in and verifies' : 'for code that opted in and verifies:'}</span>
      </In>
      <CodeCard x={100} y={300} w={1020} s={s} gut at="s1" lines={lines}
        marks={[{at: '31.4s', line: 16, a: 4, b: 8, c: C.red, out: '33.1s'}]} />
      {/* net and chute */}
      {S.on('12.6s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <rect x={CH.x} y={CH.y} width={CH.w} height={CH.h} rx={8} fill={C.panel} stroke={M.ex} strokeWidth={2.5} opacity={rimP} />
          <text x={MID} y={CH.y + 34} textAnchor="middle" fill={C.text} fontFamily="JetBrains Mono" fontSize={24} fontWeight={700} opacity={rimP}>r</text>
          {mesh(NX, MID, meshL, 'f23l', C.violet)}
          {mesh(MID, NX + NW, meshR, 'f23r', C.violet)}
          {(() => { const ev = evolvePath(rimP, rim); return <path d={rim} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />; })()}
          <line x1={NX} y1={NY - 30} x2={NX} y2={NY} stroke={C.violet} strokeWidth={4} opacity={rimP} />
          <line x1={NX + NW} y1={NY - 30} x2={NX + NW} y2={NY} stroke={C.violet} strokeWidth={4} opacity={rimP} />
          <line x1={MID} y1={NY} x2={MID} y2={yAt(MID)} stroke={C.violet} strokeWidth={2} strokeDasharray="5 5" opacity={rimP * 0.7} />
          {bY >= 0 ? ball(ballX, bY, 'None', bC, bO) : null}
          {good > 0 ? ball(rx, lerp(CH.y + CH.h, yAt(rx) - ballR - 4, good * good), 'Some(k)', C.green, Math.min(1, good * 3), 50) : null}
          {good > 0 ? ball(ballX, lerp(CH.y + CH.h, catchY, good * good), 'None', C.green, Math.min(1, good * 3)) : null}
        </svg>
      ) : null}
      <In at="16.1s" x={NX} y={NY - 74} w={260}><span style={mono(24, C.violet, 700)}>Some</span></In>
      <In at="20.7s" x={NX + NW - 80} y={NY - 74} w={200}><span style={mono(24, S.on('27.4s') ? C.violet : C.dim, 700)}>None</span></In>
      <In at="38.6s" x={NX - 40} y={yAt(MID) + 30} w={300}><span style={mono(22, C.violet, 700)}>Some(i) ⇒ v@[i] == x</span></In>
      <In at="38.6s" d={4} x={MID + 30} y={yAt(MID) + 30} w={300}><span style={mono(22, C.violet, 700)}>None ⇒ x not in v</span></In>
      <Illus x={NX + NW - 150} y={CH.y - 10} t="illustration" at="12.6s" d={10} />
      {/* results */}
      <TBox x={NX} y={300} w={640} h={112} at="21.0s" out="31.4s">
        <Typed x={18} y={10} t="verus find.rs" at="21.0s" cmd s={22} rate={0.3} />
        <RLine x={18} y={44} v={2} e={0} at="21.6s" s={22} />
      </TBox>
      <TBox x={NX} y={300} w={640} h={112} at="31.4s" out="34.9s">
        <Typed x={18} y={10} t="error: postcondition not satisfied" at="31.4s" s={22} c={C.red} w={600} />
        <RLine x={18} y={44} v={1} e={1} at="31.7s" s={22} />
      </TBox>
      <TBox x={NX} y={300} w={640} h={112} at="34.9s">
        <Typed x={18} y={10} t="verus find.rs" at="34.9s" cmd s={22} rate={0.3} />
        <RLine x={18} y={44} v={3} e={0} at="35.2s" s={22} />
      </TBox>
      <Band at="36.0s" y={900} w={1440} s={30} c={C.gold}>The third promise is exactly as strong as what you wrote down.</Band>
    </>
  );
};

// ---------------------------------------------------------------- F24 What isn't promised
/** S8-2: the promises as the terms of a warranty; four asterisks and footnotes; the fourth footnote expands
    into spin; the decreases error; the attribute clips on, the error peels away; a circular arrow around
    loop {}; the results line, with and without --no-cheating; "if it returns:" writes in. */
export const F24: React.FC = () => {
  const S = useS();
  const FN = [
    {at: '2.6s', t: 'no promise about speed'},
    {at: '4.2s', t: 'nor about running out of memory or stack'},
    {at: '7.0s', t: 'nor about code Verus never saw'},
    {at: '8.6s', t: 'nor that a function returns at all'},
  ];
  const nStars = FN.filter(f => S.on(f.at)).length;
  const s = 24;
  const CX = 100, CY = 452;
  const exp = S.ease('11.0s', 20);
  const slip = S.ease('16.8s', 16);
  const peel = S.ease('16.8s', 24, 4);
  const lines = [
    {t: 'fn spin() -> (r: u64)', m: 'e'},
    {t: '    ensures r == 7,', m: 's', out: '34.0s'},
    {t: '                   ensures r == 7,', m: 's', at: '34.0s'},
    {t: '{', m: 'e'},
    {t: '    loop {}', m: 'e'},
    {t: '}', m: 'e'},
    {t: '', m: undefined},
    {t: 'fn main() {', m: 'e'},
    {t: '    let r = spin();', m: 'e'},
    {t: '    assert(r == 7);', m: 'p'},
    {t: '}', m: 'e'},
  ];
  const loopY = lineY(CY, s, 4) + s * 0.72; // line 4 visually (line 3 collapsed until 34.0)
  const loopX = colX(CX, s, 4, true) + 3.5 * s * 0.6;
  const arc = S.lin('20.7s', 24);
  const arcD = `M${loopX + 96},${loopY - 4} A96,30 0 1 1 ${loopX + 94},${loopY + 6}`;
  const prefix = 'if it returns:';
  const pn = Math.round(prefix.length * S.lin('34.0s', 14, 6));
  const RX = 1000;
  return (
    <>
      <H color={C.slate}>What isn't promised</H>
      <CornerMap stage={STAGE} />
      {/* the warranty */}
      <In at={0} x={100} y={236} w={1200} h={130}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `2px solid ${rgba(C.green, 0.6)}`, background: rgba(C.green, 0.06)}} />
        <div style={{position: 'absolute', left: 26, top: 16, ...txt(24, 800, C.dim), letterSpacing: 3}}>VERIFIED: THE TERMS</div>
        <div style={{position: 'absolute', left: 26, top: 60, ...txt(40, 800, C.green)}}>
          memory safe · no panics · meets its specification<span style={{color: C.gold}}>{'*'.repeat(nStars)}</span>
        </div>
      </In>
      {/* footnotes */}
      {FN.map((f, i) => {
        const big = i === 3 ? exp : 0;
        return (
          <In key={i} at={f.at} x={100} y={lerp(852 + i * 40, 852 + i * 40, big)} w={1300}>
            <span style={{...txt(26, 600, i === 3 && S.on('11.0s') ? C.gold : C.dim)}}><span style={{color: C.gold}}>{'*'.repeat(i + 1)}</span> {f.t}</span>
          </In>
        );
      })}
      {/* spin */}
      {S.on('11.0s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(${lerp(970, 380, exp)}px 0 0 0)`}}>
          <CodeCard x={CX} y={CY} w={700} s={s} gut lines={lines} />
          {S.on('34.0s') ? <div style={{position: 'absolute', left: colX(CX, s, 4, true), top: lineY(CY, s, 2), ...txt(24, 600, C.dim), fontStyle: 'italic', lineHeight: `${s * 1.45}px`}}>{prefix.slice(0, pn)}</div> : null}
        </div>
      ) : null}
      {/* the attribute slip */}
      {S.on('16.8s') ? (
        <div style={{position: 'absolute', left: CX - 10, top: lerp(CY - 150, CY - 66, slip), opacity: Math.min(1, slip * 2), width: 720, height: 52, borderRadius: 6, background: '#2c2720', border: `2px solid ${C.slate}`, boxShadow: '0 8px 20px rgba(0,0,0,0.45)', transform: `rotate(${lerp(-4, -1, slip)}deg)`, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', ...mono(24, C.text, 600)}}>
          <span style={{color: C.slate}}>#[verifier::exec_allows_no_decreases_clause]</span>
          <div style={{position: 'absolute', right: 26, top: -12, width: 16, height: 40, borderRadius: 4, border: `3px solid ${C.slate}`, background: '#16181d'}} />
        </div>
      ) : null}
      {arc > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          {(() => { const ev = evolvePath(arc, arcD); return <path d={arcD} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />; })()}
          {arc >= 1 ? <polygon points={`${loopX + 94},${loopY + 6} ${loopX + 108},${loopY - 6} ${loopX + 112},${loopY + 12}`} fill={C.gold} /> : null}
        </svg>
      ) : null}
      <In at="20.7s" x={loopX + 130} y={loopY - 18} w={200}><span style={txt(24, 700, C.gold)}>forever</span></In>
      {/* the error, peeling away */}
      {S.on('15.5s') && !S.on('16.8s', 28) ? (
        <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${RX}px 410px`, transform: `rotate(${peel * 8}deg) translateY(${peel * 60}px)`, opacity: 1 - peel}}>
          <TBox x={RX} y={410} w={820} h={204} at="15.5s">
            <Typed x={18} y={10} t="error: loop must have a `decreases` clause" at="15.5s" s={22} c={C.red} w={600} />
            <Typed x={18} y={40} t=" 8 |     loop {}" at="15.7s" s={22} />
            <Typed x={18} y={70} t="   = help: to disable this check, use" at="15.9s" s={22} c={C.dim} />
            <Typed x={18} y={100} t="     `#[verifier::exec_allows_no_decreases_clause]`" at="16.0s" s={22} c={C.dim} />
            <Typed x={18} y={130} t="     on the function" at="16.1s" s={22} c={C.dim} />
          </TBox>
        </div>
      ) : null}
      <TBox x={RX} y={410} w={720} h={112} at="23.4s">
        <Typed x={18} y={10} t="verus spin.rs" at="23.4s" cmd s={22} rate={0.3} />
        <RLine x={18} y={44} v={3} e={0} at="23.9s" s={22} />
      </TBox>
      <TBox x={RX} y={542} w={720} h={112} at="27.0s">
        <Typed x={18} y={10} t="verus spin.rs --no-cheating" at="27.0s" cmd s={22} rate={0.3} />
        <RLine x={18} y={44} v={3} e={0} at="27.6s" s={22} />
      </TBox>
      <In at="34.0s" x={RX} y={690} w={760}>
        <div style={txt(32, 800, C.text)}>A verified result says what a function</div>
        <div style={{...txt(32, 800, C.gold), marginTop: 6}}>returns, if it returns.</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F25 The bedrock
/** S8-3: the trust map tilts back like a lid; the cross-section builds bottom to top: tools, cracks, vstd
    with a pin, the orange ring, the command; the orange ring thins. */
export const F25: React.FC = () => {
  const S = useS();
  const move = S.ease(0, 26);
  const MW = 560;
  const mx = lerp(CORNER.x, 680, move), my = lerp(CORNER.y, 226, move), mw = lerp(CORNER.w, MW, move);
  const tilt = S.ease('2.2s', 30);
  const LX = 200, LW = 1520, LH = 84;
  const thin = S.ease('38.4s', 24);
  // layer tops (bottom to top)
  const yB = 890, yC = 796, yV = 702, oH = lerp(LH, 40, thin);
  const yO = yV - 10 - oH;
  const yT = yO - 10 - LH;
  const layer = (at: string, y: number, h: number, c: string, children: React.ReactNode, fill = 0.16) => {
    if (!S.on(at)) return null;
    const p = S.ease(at, 18);
    return (
      <div style={{position: 'absolute', left: LX + (1 - p) * 300, top: y, width: LW, height: h, opacity: p, borderRadius: 10, background: rgba(c, fill), border: `3px solid ${c}`, boxSizing: 'border-box', overflow: 'hidden'}}>
        {children}
      </div>
    );
  };
  const BLK = [{at: '4.5s', t: 'Verus'}, {at: '6.1s', t: 'Z3'}, {at: '7.9s', t: "Rust's compiler"}, {at: '8.7s', t: 'cargo'}];
  const bw = (LW - 3 * 12) / 4;
  const crack = (x: number, at: string) => {
    const d = `M${x},${yC + LH} l10,-14 l-12,-16 l14,-18 l-10,-16 l8,-20`;
    const p = S.lin(at, 18);
    if (p <= 0) return null;
    const ev = evolvePath(p, d);
    return <path d={d} fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />;
  };
  const pinP = S.ease('25.7s', 14);
  return (
    <>
      <H color={C.slate}>The bedrock</H>
      {/* the map as a lid */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 1400, perspectiveOrigin: `${mx + mw / 2}px ${my}px`}}>
        <div style={{position: 'absolute', left: mx, top: my, width: mw, height: mw * 0.75, transformOrigin: '50% 0%', transform: `rotateX(${tilt * 66}deg)`}}>
          <TrustMap x={0} y={0} w={mw} stage={8} addAt="3.4s" />
        </div>
      </div>
      {tilt > 0 ? <div style={{position: 'absolute', left: mx - 20, top: my - 6, width: mw + 40, height: 8, borderRadius: 4, background: C.slate, opacity: tilt}} /> : null}
      {/* bottom: tools */}
      {BLK.map((b, i) => {
        if (!S.on(b.at)) return null;
        const p = S.ease(b.at, 16);
        return (
          <div key={i} style={{position: 'absolute', left: LX + i * (bw + 12), top: yB - (1 - p) * 60, width: bw, height: LH, opacity: p, borderRadius: 10, background: rgba(C.slate, 0.28), border: `3px solid ${C.slate}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.text)}}>{b.t}</div>
        );
      })}
      {/* cracks layer */}
      {layer('s2', yC, LH, '#c9ced8', (
        <div style={{position: 'absolute', left: 24, top: 22, ...txt(30, 700, C.text)}}>
          <span style={{color: S.on('12.3s') ? C.gold : C.dim}}>proc macros</span>
          <span style={{color: C.dim}}>{'  ·  '}</span>
          <span style={{color: S.on('19.6s') ? C.gold : C.dim}}>unstable Rust features</span>
        </div>
      ), 0.08)}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {crack(1000, '12.3s')}
        {crack(1300, '19.6s')}
      </svg>
      <In at="12.3s" x={1030} y={yC + 24} w={260}><span style={txt(24, 700, C.gold)}>can change code</span></In>
      <In at="19.6s" x={1330} y={yC + 24} w={360}><span style={txt(24, 700, C.gold)}>Verus may miss them</span></In>
      {/* vstd */}
      {layer('21.0s', yV, LH, C.violet, (
        <div style={{position: 'absolute', left: 24, top: 22, ...txt(30, 800, C.text)}}><span style={mono(28, C.violet, 700)}>vstd</span>: specifications for the standard library</div>
      ))}
      {pinP > 0 ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <line x1={1420} y1={yV + 40 - (1 - pinP) * 60} x2={1420} y2={yV - 10 - (1 - pinP) * 60} stroke={C.text} strokeWidth={4} />
            <circle cx={1420} cy={yV - 18 - (1 - pinP) * 60} r={12} fill={C.red} />
          </svg>
          <div style={{position: 'absolute', left: 1444, top: yV + 6, opacity: pinP, padding: '6px 14px', borderRadius: 8, background: '#16181d', border: `2px solid ${C.violet}`, ...txt(24, 700, C.text)}}>one pinned Rust toolchain</div>
        </>
      ) : null}
      {/* the orange ring */}
      {layer('28.2s', yO, oH, M.tr, (
        <div style={{position: 'absolute', left: 24, top: (oH - 34) / 2, ...txt(lerp(30, 24, thin), 800, C.text), whiteSpace: 'nowrap'}}>your assumptions <span style={{color: M.tr}}>·</span> what unverified callers owe</div>
      ), 0.22)}
      {/* the command */}
      {layer('34.2s', yT, LH, C.text, (
        <div style={{position: 'absolute', left: 24, top: 22, ...mono(30, C.text, 700)}}><span style={{color: C.green}}>$ </span>verus …</div>
      ), 0.06)}
      <In at="38.4s" x={1270} y={236} w={560}>
        <div style={txt(26, 800, M.tr)}>The orange ring is the part you write:</div>
        <div style={{...txt(26, 700, C.text), marginTop: 6}}>keep it small, and where an auditor can find it.</div>
      </In>
    </>
  );
};
