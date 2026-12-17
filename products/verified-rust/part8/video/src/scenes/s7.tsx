// Scenes for section 7: No-cheating mode
import React from 'react';
import {evolvePath} from '@remotion/paths';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {colorCorrection} from '@remotion/effects/color-correction';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, M, In, H, Ring, rgba, useS} from '../kit';
import {CodeCard, Padlock} from '../verus';
import {Fx, Illus} from '../fx';
import {CornerMap, TrustMap, TBox, Typed, RLine, Lbl, Band, CORNER, GREYFN, TILES, BARS, lerp, clamp01, mix, lineY, colX, cardH, txt, mono} from '../motifs';

const STAGE = 7;

// ---------------------------------------------------------------- F19 The orange tiles, called to account
/** S7-1: the map large; a radar arm (radial-wipe) sweeps once and every orange tile behind it is red;
    the rejected list builds on the right; a plain external item stays grey; red tiles take address tags. */
export const F19: React.FC = () => {
  const S = useS();
  const pin = S.ease(0, 24);
  const MW = 880, MH = 660;
  const mx = lerp(CORNER.x, 100, pin), my = lerp(CORNER.y, 236, pin), mw = lerp(CORNER.w, MW, pin);
  const k = MW / 400;
  const sw0 = S.f >= 0 && S.on('1.5s'), swEnd = S.on('1.5s', 76);
  const sp = S.lin('1.5s', 75);
  const redLabels = (
    <g>
      {[0, 4].map(i => <rect key={i} x={GREYFN[i][0] + 50} y={GREYFN[i][1] - 6} width={30} height={14} rx={3} fill={C.red} transform={`rotate(-8 ${GREYFN[i][0] + 65} ${GREYFN[i][1]})`} />)}
    </g>
  );
  // the plain external item (grey land, bottom right) and the blocked call to it
  const ext = GREYFN[5];
  const extP = S.ease('20.5s', 14);
  const callP = S.lin('26.2s', 16);
  const callD = `M${BARS[8][0] + BARS[8][2]},${BARS[8][1] + 4} C 250,${BARS[8][1] + 6} 270,${ext[1] + 12} ${ext[0]},${ext[1] + 12}`;
  const tagP = S.ease('31.8s', 14);
  const TAGS = ['lib.rs:14', 'lib.rs:52', 'io.rs:8', 'io.rs:31'];
  const overlay = (
    <g>
      {redLabels}
      {extP > 0 ? <rect x={ext[0] - 5} y={ext[1] - 5} width={86} height={34} rx={8} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="5 4" opacity={extP} /> : null}
      {callP > 0 ? (() => {
        const ev = evolvePath(callP, callD);
        return (
          <g>
            <path d={callD} fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray={callP >= 1 ? '6 4' : ev.strokeDasharray} strokeDashoffset={callP >= 1 ? 0 : ev.strokeDashoffset} />
            {callP >= 1 ? <g transform="translate(300 218)"><circle r={9} fill={C.bg} stroke={C.red} strokeWidth={2} /><path d="M-4,-4 L4,4 M4,-4 L-4,4" stroke={C.red} strokeWidth={2.5} /></g> : null}
          </g>
        );
      })() : null}
      {tagP > 0 ? TILES.map(([tx, ty], i) => (
        <g key={i} opacity={tagP} transform={`translate(${tx + 26} ${ty + 3 - (1 - tagP) * 6})`}>
          <line x1={-4} y1={8} x2={0} y2={8} stroke={C.red} strokeWidth={1.5} />
          <rect x={0} y={0} width={TAGS[i].length * 7.2 + 10} height={17} rx={3} fill="#2a1414" stroke={C.red} strokeWidth={1.5} />
          <text x={5} y={12.6} fill={C.text} fontFamily="JetBrains Mono" fontSize={12} fontWeight={600}>{TAGS[i]}</text>
        </g>
      )) : null}
    </g>
  );
  // the radar arm, in screen units
  const cx = mx + MW / 2, cy = my + MH / 2, R = 420;
  const th = sp * 2 * Math.PI;
  const armO = sw0 ? Math.min(1, S.lin('1.5s', 6)) * (1 - S.lin('1.5s', 10, 70)) : 0;
  const L1 = [
    {at: '10.1s', t: '#[verifier::external_body]', n: 'axioms too', nat: '12.4s'},
    {at: '13.9s', t: 'assume_specification'},
    {at: '15.6s', t: '#[verifier::external_fn_specification]'},
  ];
  const RARE = ['#[verifier::assume_termination]', '#[verifier::assume_external_impl]', 'externals_available_without_declaration'];
  const LX = 1060, LY = 250;
  const X = ({x, y, at}: {x: number; y: number; at: string}) => (
    <In at={at} x={x} y={y} w={24}><span style={txt(26, 800, C.red)}>✕</span></In>
  );
  return (
    <>
      <H color={C.red}>The orange tiles, called to account</H>
      {/* red map underneath; orange map on top, wiped away by the sweep */}
      {sw0 ? <TrustMap x={mx} y={my} w={mw} stage={6} tileC={C.red}>{overlay}</TrustMap> : null}
      {!sw0 ? <TrustMap x={mx} y={my} w={mw} stage={6} /> : !swEnd ? (
        <Fx x={mx} y={my} w={MW} h={MH} effects={[radialWipe({progress: clamp01(sp), center: [0.5, 0.5], direction: 'clockwise', feather: 6})]}>
          <TrustMap x={0} y={0} w={MW} stage={6} />
        </Fx>
      ) : null}
      {armO > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <defs>
            <clipPath id="f19clip"><rect x={mx} y={my} width={MW} height={MH} rx={30} /></clipPath>
          </defs>
          <g clipPath="url(#f19clip)" opacity={armO}>
            <line x1={cx} y1={cy} x2={cx + R * Math.sin(th)} y2={cy - R * Math.cos(th)} stroke={C.red} strokeWidth={10} opacity={0.25} />
            <line x1={cx} y1={cy} x2={cx + R * Math.sin(th)} y2={cy - R * Math.cos(th)} stroke={C.red} strokeWidth={3.5} />
            <circle cx={cx} cy={cy} r={8} fill={C.red} />
          </g>
        </svg>
      ) : null}
      <In at="s1" d={6} x={100} y={my + MH + 8} w={600}><span style={mono(24, C.red, 700)}>$ verus … --no-cheating</span></In>
      {/* the list */}
      <In at="s2" x={LX} y={LY} w={760}><span style={txt(30, 800, C.text)}>rejected, unless in trusted code:</span></In>
      <X x={LX} y={LY + 58} at="8.2s" />
      <In at="8.2s" x={LX + 40} y={LY + 58} w={240}><span style={mono(26, M.tr, 700)}>assume(…)</span></In>
      <In at="9.0s" x={LX + 230} y={LY + 58} w={200}><span style={mono(26, M.tr, 700)}>admit()</span></In>
      {L1.map((r, i) => (
        <React.Fragment key={i}>
          <X x={LX} y={LY + 112 + i * 54} at={r.at} />
          <In at={r.at} x={LX + 40} y={LY + 112 + i * 54} w={720}><span style={mono(26, M.tr, 700)}>{r.t}</span></In>
          {r.n ? <In at={r.nat!} x={LX + 480} y={LY + 113 + i * 54} w={220}><span style={txt(26, 700, C.dim)}>{r.n}</span></In> : null}
        </React.Fragment>
      ))}
      <In at="18.9s" x={LX} y={LY + 280} w={720}><span style={txt(24, 700, C.dim)}>three rarer attributes:</span></In>
      {RARE.map((t, i) => (
        <In key={i} at="18.9s" d={i * 3} x={LX + 40} y={LY + 318 + i * 38} w={720}><span style={mono(24, M.tr, 600)}>{t}</span></In>
      ))}
      {/* plain external stays grey */}
      {extP > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <path d={`M${mx + (ext[0] + 82) * k},${my + (ext[1] + 12) * k} L${LX - 14},${742}`} stroke={C.slate} strokeWidth={2} strokeDasharray="5 5" opacity={extP} />
        </svg>
      ) : null}
      <In at="20.5s" x={LX} y={712} w={760}>
        <div style={mono(26, C.slate, 700)}>#[verifier::external]</div>
        <div style={{...txt(26, 600, C.dim), marginTop: 8}}>not on the list: on its own it assumes nothing</div>
      </In>
      <In at="26.2s" x={LX} y={800} w={760}><span style={txt(26, 700, C.red)}>verified code just can't call it</span></In>
      <Illus x={LX} y={858} t="tags: for example" at="31.8s" />
      <Band at="s4" x={100} y={952} w={1440} s={28} c={M.tr}>No-cheating doesn't make assumptions go away. It makes you say where they live.</Band>
    </>
  );
};

// ---------------------------------------------------------------- F20 Your turn: which lines are rejected?
/** S7-2 (pause 2): two code cards with five numbered gold markers; the plain run verifies; the question and
    the ring; markers 1 and 2 drop into a red tray, the errors print; 4 and 5 teal, 3 dotted. */
const NCL = ['proof fn lemma_mul_comm(a: int, b: int)', '    ensures a * b == b * a,', '{', '    assume(a * b == b * a);', '}', '', '#[verifier::external_body]', 'fn print_u64(x: u64) {', '    println!("{}", x);', '}', '', '#[verifier::external]', 'fn log_line(s: &str) {', '    println!("{}", s);', '}'];
const NCLM = 'ppppp eeee eeee';
const NCR = ['fn double(x: u64) -> (r: u64)', '    requires x < 1000,', '    ensures r == 2 * x,', '{', '    x + x', '}', '', 'fn main() {', '    let d = double(21);', '    assert(d == 42);', '    print_u64(d);', '}'];
const NCRM = 'esseee eepee';
const mline = (t: string, m: string) => ({t, m: m === ' ' ? undefined : m});

export const F20: React.FC = () => {
  const S = useS();
  const s = 24;
  const AX = 170, AY = 236, BX = 900, BY = 236;
  const MK: {n: number; x: number; y: number; at: string}[] = [
    {n: 1, x: AX - 36, y: lineY(AY, s, 4) + s * 0.72, at: '3.6s'},
    {n: 2, x: AX - 36, y: lineY(AY, s, 7) + s * 0.72, at: '5.3s'},
    {n: 3, x: AX - 36, y: lineY(AY, s, 12) + s * 0.72, at: '7.7s'},
    {n: 4, x: BX - 36, y: lineY(BY, s, 2) + s * 0.72, at: '8.6s'},
    {n: 5, x: BX - 36, y: lineY(BY, s, 10) + s * 0.72, at: '10.4s'},
  ];
  const TRAY = {x: 1180, y: 712, w: 400, h: 110};
  const drop = [S.ease('21.4s', 18), S.ease('22.0s', 18)];
  const teal = S.ease('26.9s', 12), dot = S.ease('30.9s', 12);
  return (
    <>
      <H color={C.amber}>Your turn: which lines are rejected?</H>
      <CornerMap stage={STAGE} />
      <CodeCard x={AX} y={AY} w={660} s={s} gut lines={NCL.map((t, i) => mline(t, NCLM[i]))}
        marks={[{at: '21.4s', line: 4, a: 4, b: 26, c: C.red}, {at: '22.0s', line: 7, a: 0, b: 26, c: C.red}]} />
      <CodeCard x={BX} y={BY} w={620} s={s} gut lines={NCR.map((t, i) => mline(t, NCRM[i]))} />
      {/* the tray */}
      <In at="s2" x={TRAY.x} y={TRAY.y} w={TRAY.w} h={TRAY.h}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `3px solid ${C.red}`, background: rgba(C.red, 0.1)}} />
        <div style={{position: 'absolute', right: 20, top: 34, ...txt(30, 800, C.red)}}>rejected</div>
      </In>
      {/* markers */}
      {MK.map((m, i) => {
        if (!S.on(m.at)) return null;
        const p = S.sp(m.at);
        const dp = i < 2 ? drop[i] : 0;
        const tx = TRAY.x + 30 + i * 64 + 22, ty = TRAY.y + TRAY.h / 2;
        const x = lerp(m.x, tx, dp), y = lerp(m.y, ty, dp) - Math.sin(dp * Math.PI) * 40;
        const col = i < 2 ? mix(dp, C.gold, C.red) : C.gold;
        const ring = i >= 3 ? teal : i === 2 ? dot : 0;
        const ringC = i >= 3 ? C.teal : C.slate;
        return (
          <div key={i} style={{position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, transform: `scale(${p})`}}>
            {ring > 0 ? <div style={{position: 'absolute', inset: -7, borderRadius: 99, border: `3px ${i === 2 ? 'dotted' : 'solid'} ${ringC}`, opacity: ring}} /> : null}
            <div style={{position: 'absolute', inset: 0, borderRadius: 99, background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 800, '#16181d')}}>{m.n}</div>
          </div>
        );
      })}
      <In at="26.9s" x={colX(BX, s, 24, true)} y={lineY(BY, s, 2)} w={200}><span style={txt(24, 700, C.teal)}>checked</span></In>
      <In at="26.9s" x={colX(BX, s, 24, true)} y={lineY(BY, s, 10)} w={200}><span style={txt(24, 700, C.teal)}>checked</span></In>
      <In at="30.9s" x={colX(AX, s, 23, true)} y={lineY(AY, s, 12)} w={300}><span style={txt(24, 700, C.slate)}>assumes nothing yet</span></In>
      {/* plain run */}
      <TBox x={BX} y={720} w={720} h={112} at="11.4s" out="s2" title="terminal">
        <Typed x={18} y={10} t="verus 21_nocheat_pause.rs" at="11.4s" cmd s={22} rate={0.4} />
        <RLine x={18} y={44} v={3} e={0} at="12.6s" s={22} />
      </TBox>
      <In at="s1" out="s2" x={100} y={850} w={1440}>
        <div style={txt(34, 800, C.amber)}>Run with --no-cheating.</div>
        <div style={{...txt(34, 800, C.text), marginTop: 6}}>Which numbered lines are rejected?</div>
      </In>
      <Ring x={1760} y={160} />
      <TBox x={100} y={804} w={1040} h={196} at="21.4s">
        <Typed x={18} y={10} t="verus 21_nocheat_pause.rs --no-cheating" at="21.4s" cmd s={22} rate={0.3} />
        <Typed x={18} y={42} t="error: `assume`/`admit` not allowed with `--no-cheating`" at="21.8s" s={22} c={C.red} w={600} />
        <Typed x={18} y={72} t="error: `external_body`/`assume_specification` not allowed" at="22.3s" s={22} c={C.red} w={600} />
        <Typed x={18} y={100} t="       with `--no-cheating`" at="22.6s" s={22} c={C.red} w={600} />
        <Typed x={18} y={130} t="error: aborting due to 2 previous errors" at="23.0s" s={22} c={C.red} w={600} />
      </TBox>
    </>
  );
};

// ---------------------------------------------------------------- F21 A fenced yard for the trusted code
/** S7-3: fence posts drive in around the two assumptions; tint flows in; a trusted boat takes a bearing on a
    lighthouse outside the fence and is refused; a crane brings the lighthouse in; an untrusted patch inside
    is re-graded (color-correction) to checked green; everything outside dims. */
export const F21: React.FC = () => {
  const S = useS();
  const G = {x: 100, y: 236, w: 960, h: 740};
  const Y = {x: 128, y: 300, w: 590, h: 652};
  // fence posts around the yard perimeter
  const per = 2 * (Y.w + Y.h);
  const NP = 30;
  const posts = Array.from({length: NP}, (_, i) => {
    let d = (i / NP) * per;
    if (d < Y.w) return [Y.x + d, Y.y];
    d -= Y.w; if (d < Y.h) return [Y.x + Y.w, Y.y + d];
    d -= Y.h; if (d < Y.w) return [Y.x + Y.w - d, Y.y + Y.h];
    d -= Y.w; return [Y.x, Y.y + Y.h - d];
  });
  const railP = S.lin('5.4s', 24, 20);
  const railD = `M${Y.x},${Y.y} H${Y.x + Y.w} V${Y.y + Y.h} H${Y.x} Z`;
  const tint = S.lin('13.0s', 36);
  // items
  const IX = 156, IW = 470;
  const item = (y: number, name: string, sub: string, subC: string, i: number) => {
    const ti = clamp01(tint * 3 - i * 0.6);
    return (
      <div style={{position: 'absolute', left: IX, top: y, width: IW, height: 84, borderRadius: 10, background: mix(ti, C.panel, '#3a2a20'), border: `2px solid ${mix(ti, C.line, M.tr)}`, boxSizing: 'border-box', padding: '10px 16px'}}>
        <div style={mono(24, C.text, 700)}>{name}</div>
        <div style={{...mono(22, subC, 600), marginTop: 6}}>{sub}</div>
        <div style={{position: 'absolute', right: 14, top: 22}}><Padlock x={0} y={0} s={36} c={M.tr} /></div>
      </div>
    );
  };
  const outDim = 1 - 0.66 * S.lin('38.0s', 14);
  const gbox = (x: number, y: number, w: number, t: string, c: string) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 58, borderRadius: 10, background: rgba(c, 0.12), border: `2px solid ${c}`, boxSizing: 'border-box', padding: '12px 16px', opacity: outDim, ...mono(24, C.text, 700)}}>{t}</div>
  );
  // boat and lighthouse
  const boatY = 560;
  const crane = S.ease('28.6s', 48);
  const LH0 = {x: 900, y: 600}, LH1 = {x: 640, y: 706};
  const lift = Math.sin(crane * Math.PI) * 90;
  const lhx = lerp(LH0.x, LH1.x, crane), lhy = lerp(LH0.y, LH1.y, crane) - lift;
  const blocked = S.on('25.4s') && !S.on('28.4s');
  const bearP = S.lin('19.6s', 18, 6);
  const bx0 = IX + 16 + 22 * 0.6 * 22, by0 = boatY + 62;  // end of "ensures r < limit()" in the boat
  const lightX = lhx, lightY = lhy + 14;
  const fenceX = Y.x + Y.w;
  const lhRed = blocked ? 1 : 0;
  // the untrusted patch
  const PT = {x: IX, y: 760, w: 340, h: 150};
  const ccOn = S.on('34.4s') && !S.on('34.4s', 66);
  const cc = S.ease('34.4s', 60);
  const patchC = S.on('34.4s', 64) ? C.green : M.tr;
  const patch = (c: string) => (
    <div style={{position: 'relative', width: PT.w, height: PT.h, borderRadius: 10, background: rgba(c, 0.16), border: `3px solid ${c}`, boxSizing: 'border-box', padding: '12px 16px'}}>
      <div style={mono(22, c, 700)}>#[verus::untrusted]</div>
      <div style={{...mono(22, c, 700), marginTop: 4}}>mod verified_model</div>
      <div style={{...mono(24, C.text, 600), marginTop: 12}}>assume(false);</div>
      {S.on('35.5s') ? <div style={{position: 'absolute', left: 16, top: 128, width: 13 * 14.4 * S.ease('35.5s', 10), height: 4, borderRadius: 2, background: C.red}} /> : null}
    </div>
  );
  const TX = 1110, TW = 720;
  return (
    <>
      <H color={M.tr}>A fenced yard for the trusted code</H>
      <CornerMap stage={STAGE} addAt="5.4s" />
      {/* garden */}
      <div style={{position: 'absolute', left: G.x, top: G.y, width: G.w, height: G.h, borderRadius: 18, border: `5px solid ${rgba(C.green, 0.8 * outDim + 0.2)}`, background: rgba(C.green, 0.05), boxSizing: 'border-box'}} />
      <Lbl x={G.x + 20} y={G.y + 14} s={24} m c={C.green} o={outDim}>verus!</Lbl>
      {/* yard tint (flows down) */}
      {S.on('5.4s') ? (
        <div style={{position: 'absolute', left: Y.x, top: Y.y, width: Y.w, height: Y.h, background: rgba(M.tr, 0.1), clipPath: `inset(0 0 ${(1 - tint) * 100}% 0)`}} />
      ) : null}
      {/* fence */}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {railP > 0 ? (() => {
          const ev = evolvePath(railP, railD);
          return <path d={railD} fill="none" stroke={M.tr} strokeWidth={3} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />;
        })() : null}
        {posts.map(([px, py], i) => {
          if (!S.on('5.4s', i * 0.7)) return null;
          const p = S.ease('5.4s', 6, i * 0.7);
          return <rect key={i} x={px - 5} y={py - 14 - (1 - p) * 30} width={10} height={28} rx={2} fill={M.tr} opacity={p} />;
        })}
      </svg>
      <In at="5.4s" d={10} x={Y.x + 24} y={Y.y + 18} w={560}><span style={mono(24, M.tr, 700)}>#[verus::trusted] mod environment</span></In>
      {item(370, 'proof fn lemma_mul_comm', 'assume(a * b == b * a);', M.tr, 0)}
      {item(466, 'fn print_u64', '#[verifier::external_body]', M.tr, 1)}
      {/* outside items */}
      {gbox(760, 370, 270, 'fn double', M.ex)}
      {gbox(760, 466, 270, 'fn main', M.ex)}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: outDim}} width={1920} height={1080}>
        <path d={`M760,495 L${IX + IW + 12},${508}`} stroke={M.ex} strokeWidth={3} />
        <polygon points={`${IX + IW + 4},508 ${IX + IW + 18},500 ${IX + IW + 18},516`} fill={M.ex} />
      </svg>
      {/* the boat: read_input */}
      {S.on('17.2s') ? (
        <In at="17.2s" x={IX} y={boatY} w={IW} h={150}>
          <div style={{position: 'absolute', left: 0, top: 0, width: IW, height: 96, borderRadius: 10, background: '#3a2a20', border: `2px solid ${M.tr}`, boxSizing: 'border-box', padding: '10px 16px'}}>
            <div style={mono(24, C.text, 700)}>fn read_input</div>
            <div style={{...mono(22, C.violet, 600), marginTop: 8}}>ensures r &lt; limit()</div>
            <div style={{position: 'absolute', right: 14, top: 26}}><Padlock x={0} y={0} s={36} c={M.tr} /></div>
          </div>
          <svg style={{position: 'absolute', left: 0, top: 96}} width={IW} height={40}>
            <path d={`M10,0 H${IW - 10} L${IW - 50},32 H50 Z`} fill="#4a3426" stroke={M.tr} strokeWidth={2.5} />
          </svg>
        </In>
      ) : null}
      {/* bearing line */}
      {bearP > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          {blocked ? (
            <>
              <line x1={bx0} y1={by0} x2={fenceX} y2={lerp(by0, lightY, (fenceX - bx0) / (lightX - bx0))} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" />
              <line x1={fenceX} y1={lerp(by0, lightY, (fenceX - bx0) / (lightX - bx0))} x2={lightX - 30} y2={lightY} stroke={rgba(C.red, 0.35)} strokeWidth={3} strokeDasharray="8 6" />
              <g transform={`translate(${fenceX} ${lerp(by0, lightY, (fenceX - bx0) / (lightX - bx0))})`}><circle r={16} fill={C.bg} stroke={C.red} strokeWidth={3} /><path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke={C.red} strokeWidth={3.5} /></g>
            </>
          ) : S.on('28.4s') && !S.on('28.6s', 48) ? null : (
            <line x1={bx0} y1={by0} x2={lerp(bx0, lightX - 30, bearP)} y2={lerp(by0, lightY, bearP)} stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
          )}
        </svg>
      ) : null}
      {/* crane gantry */}
      {S.on('28.4s') && !S.on('28.6s', 58) ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080} opacity={Math.min(S.lin('28.4s', 6), 1 - S.lin('28.6s', 8, 50))}>
          <line x1={560} y1={262} x2={980} y2={262} stroke={C.slate} strokeWidth={8} />
          <rect x={548} y={250} width={14} height={26} rx={3} fill={C.slate} />
          <rect x={976} y={250} width={14} height={26} rx={3} fill={C.slate} />
          <rect x={lhx - 18} y={254} width={36} height={16} rx={3} fill={C.slate} />
          <line x1={lhx} y1={270} x2={lhx} y2={lhy - 40} stroke={C.slate} strokeWidth={2.5} />
        </svg>
      ) : null}
      {/* the lighthouse: limit() */}
      {S.on('19.6s') ? (
        <div style={{position: 'absolute', left: lhx - 60, top: lhy - 60, width: 120, height: 230, opacity: S.lin('19.6s', 10)}}>
          <svg width={120} height={170} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <circle cx={60} cy={74} r={34} fill={rgba(C.gold, 0.25)} />
            <rect x={44} y={60} width={32} height={26} rx={4} fill={C.gold} stroke={lhRed ? C.red : C.violet} strokeWidth={lhRed ? 4 : 2} />
            <path d="M40,60 L60,44 L80,60 Z" fill={C.violet} />
            <path d="M42,86 L78,86 L88,168 L32,168 Z" fill={rgba(C.violet, 0.3)} stroke={lhRed ? C.red : C.violet} strokeWidth={lhRed ? 4 : 2.5} />
            <line x1={36} y1={118} x2={84} y2={118} stroke={C.violet} strokeWidth={2} />
          </svg>
          <div style={{position: 'absolute', left: -20, top: 172, width: 160, textAlign: 'center', ...mono(22, lhRed ? C.red : C.violet, 700)}}>spec fn{'\n'}limit()</div>
        </div>
      ) : null}
      {/* untrusted patch, re-graded */}
      {S.on('32.1s') ? (
        <In at="32.1s" x={PT.x} y={PT.y} w={PT.w} h={PT.h}>
          {ccOn ? (
            <Fx x={0} y={0} w={PT.w} h={PT.h} effects={[colorCorrection({temperature: -0.9 * cc, tint: -1 * cc, saturation: 1 + 0.4 * cc, exposure: 0.15 * cc})]}>
              {patch(M.tr)}
            </Fx>
          ) : patch(patchC)}
          {ccOn && S.on('34.4s', 40) ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('34.4s', 24, 40)}}>{patch(C.green)}</div> : null}
        </In>
      ) : null}
      {/* terminal stack */}
      <TBox x={TX} y={236} w={TW} h={112} at="6.9s" out="25.4s">
        <Typed x={18} y={10} t="verus env.rs --no-cheating" at="6.9s" cmd s={22} rate={0.4} />
        <RLine x={18} y={44} v={3} e={0} at="8.0s" s={22} />
      </TBox>
      <In at="9.6s" out="25.4s" x={TX} y={372} w={TW}><span style={txt(26, 600, C.dim)}>· code is untrusted by default</span></In>
      <In at="13.0s" out="25.4s" x={TX} y={412} w={TW}><span style={txt(26, 600, C.dim)}>· a trusted module's contents inherit it</span></In>
      <TBox x={TX} y={236} w={TW} h={176} at="25.4s" out="28.4s">
        <Typed x={18} y={10} t="error: trusted code may not reference an" at="25.4s" s={22} c={C.red} w={600} />
        <Typed x={18} y={40} t="  untrusted item in the same crate; trusted" at="25.7s" s={22} c={C.red} w={600} />
        <Typed x={18} y={70} t="  code must be transitively closed" at="26.0s" s={22} c={C.red} w={600} />
        <Typed x={18} y={104} t="   |   ensures r < limit()," at="26.4s" s={22} />
      </TBox>
      <TBox x={TX} y={236} w={TW} h={112} at="28.6s" out="35.5s">
        <Typed x={18} y={10} t="verus env.rs --no-cheating" at="28.6s" cmd s={22} rate={0.4} />
        <RLine x={18} y={44} v={1} e={0} at="30.3s" s={22} />
      </TBox>
      <TBox x={TX} y={236} w={TW} h={146} at="35.5s">
        <Typed x={18} y={10} t="error: `assume`/`admit` not allowed with" at="35.5s" s={22} c={C.red} w={600} />
        <Typed x={18} y={40} t="  `--no-cheating`" at="35.8s" s={22} c={C.red} w={600} />
        <Typed x={18} y={74} t="22 |   assume(false);" at="36.0s" s={22} />
      </TBox>
      <In at="34.4s" x={TX} y={440} w={TW}><span style={txt(28, 700, C.green)}>untrusted inside the yard: checked again</span></In>
      <In at="38.0s" x={TX} y={560} w={TW}>
        <div style={txt(32, 800, C.text)}>An auditor reads only the yard,</div>
        <div style={{...txt(32, 800, M.tr), marginTop: 8}}>so everything it depends on</div>
        <div style={{...txt(32, 800, M.tr), marginTop: 4}}>has to be in it.</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F22 The command line is trusted too
/** S7-4: the command as flag tokens; --verify-root is pushed out red; without --no-cheating the partial
    results line; --no-cheating --no-verify prints nothing (a checkerboard, then black); a dashed outline
    where the results line should be. */
const TOK = [
  {id: 'nc', t: '--no-cheating'},
  {id: 'vr', t: '--verify-root'},
  {id: 'vf', t: '--verify-function double'},
  {id: 'nv', t: '--no-verify'},
];
export const F22: React.FC = () => {
  const S = useS();
  const s = 28;
  // presence of each token over time
  const pres = (id: string) => {
    const e = (k: string) => S.ease(k, 14);
    if (id === 'nc') return 1 - e('10.0s') + e('20.4s');
    if (id === 'vr') return 1 - e('7.4s') + e('10.0s') * (1 - e('20.4s')) - 0 ;
    if (id === 'vf') return 1 - e('20.4s');
    return e('20.4s');
  };
  const TB = {x: 100, y: 250, w: 1560, h: 430};
  const head = 'verus env.rs';
  let cx = 18 + (head.length + 3) * s * 0.6;
  const toks = TOK.map(tk => {
    const p = clamp01(pres(tk.id));
    const w = tk.t.length * s * 0.6 + 26;
    const x = cx;
    cx += (w + 14) * p;
    return {...tk, p, x, w};
  });
  const vrRed = S.on('7.4s') && !S.on('10.0s');
  const OUT = {x: 18, y: 90, w: 1520, h: 150};
  const chkOn = S.on('23.4s') && !S.on('26.3s');
  const pulse = S.on('29.3s') ? Math.sin(clamp01(S.lin('29.3s', 18)) * Math.PI) : 0;
  return (
    <>
      <H color={C.amber}>The command line is trusted too</H>
      <CornerMap stage={STAGE} />
      <TBox x={TB.x} y={TB.y} w={TB.w} h={TB.h} title="terminal">
        <div style={{position: 'absolute', left: 18, top: 22, ...mono(s, C.text, 600)}}><span style={{color: C.green}}>$ </span>{head}</div>
        {toks.map((tk, i) => {
          if (tk.p <= 0.01) return null;
          const up = tk.id === 'vr' && vrRed;
          const dy = up ? -(1 - tk.p) * 0 : (1 - tk.p) * 30;
          const c = tk.id === 'vr' && vrRed ? C.red : tk.id === 'nc' ? C.gold : tk.id === 'nv' ? C.teal : C.text;
          return (
            <div key={i} style={{position: 'absolute', left: tk.x, top: 14 + dy, height: 48, width: tk.w, borderRadius: 8, boxSizing: 'border-box', border: `2px solid ${rgba(c, 0.7)}`, background: rgba(c, 0.1), opacity: tk.p, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(s, c, 600)}}>{tk.t}</div>
          );
        })}
        {/* the refused token, pushed out above the line */}
        {vrRed ? (() => {
          const p = S.ease('7.4s', 14);
          const t = toks[1];
          return <div style={{position: 'absolute', left: t.x + p * 40, top: 14 - p * 0, height: 48, width: t.w, borderRadius: 8, boxSizing: 'border-box', border: `2px solid ${C.red}`, background: rgba(C.red, 0.16), transform: `translateY(${p * 70}px) rotate(${p * 4}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(s, C.red, 700)}}>--verify-root</div>;
        })() : null}
        <Typed x={18} y={160} t="error: `--verify-root` is not allowed with `--no-cheating`" at="7.8s" out="10.0s" s={26} c={C.red} w={600} />
        <RLine x={18} y={110} v={1} e={0} at="16.1s" out="20.4s" s={26} suffix=" (partial verification with `--verify-*`)" />
        {/* output area: checkerboard, then black */}
        {chkOn ? (
          <Fx x={OUT.x} y={OUT.y} w={OUT.w} h={OUT.h} effects={[checkerboard({colors: ['#3b3f48', '#5a5f6b'], cellSize: 26})]}>
            <div style={{position: 'absolute', inset: 0, background: '#0b0c10'}} />
          </Fx>
        ) : null}
        {chkOn ? <div style={{position: 'absolute', left: OUT.x + OUT.w / 2 - 140, top: OUT.y + OUT.h / 2 - 28, width: 280, height: 56, borderRadius: 10, background: '#0b0c10', border: `2px solid ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, C.text)}}>nothing here</div> : null}
        <Typed x={18} y={OUT.y + OUT.h + 30} t="echo $?" at="24.0s" cmd s={26} rate={0.6} />
        <Typed x={18} y={OUT.y + OUT.h + 72} t="0" at="24.6s" s={26} c={C.text} w={700} />
        {S.on('26.3s') ? (
          <div style={{position: 'absolute', left: OUT.x, top: OUT.y + 14, width: 1240, height: 50, borderRadius: 8, border: `3px dashed ${C.gold}`, opacity: S.lin('26.3s', 10), boxShadow: pulse > 0 ? `0 0 ${30 * pulse}px ${rgba(C.gold, 0.7 * pulse)}` : undefined, transform: `scale(${1 + 0.02 * pulse})`, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', ...mono(24, rgba(C.gold, 0.6), 600)}}>verification results:: …</div>
        ) : null}
      </TBox>
      <Band at="28.1s" y={850} w={1440} c={C.gold}>No results line, no proof.</Band>
    </>
  );
};
