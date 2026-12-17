// Scenes for section 1: The proof setup (S1-1 … S1-11)
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {colorKey} from '@remotion/effects/color-key';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Badge, Lock, LockI, Bug, Ladder, ladderGeo, CodeC, RegPage, lerp, clamp01, bump, mix, txt, KW, GOLD, INK} from '../motifs';

// ------------------------------------------------------------ S1-1: the Ladder of Levels, built shelf by shelf
export const F02: React.FC = () => {
  const S = useS();
  const LX = 260, LY = 236;
  const L = ladderGeo({x: LX, y: LY});
  const show = [S.ease('6.48s', 16), S.ease('7.68s', 16), S.ease('10.24s', 16), S.ease('12.08s', 16), S.ease('14.40s', 16)];
  return (
    <>
      <H color={C.text}>The Ladder of Levels</H>
      <Svg>
        <Ladder x={LX} y={LY} show={show} crack={S.ease('19.84s', 30)} hooks={S.lin('23.48s', 14)} gapTop={S.lin('16.20s', 14)} />
        {/* the chip's die */}
        <G at="6.48s" d={6}>
          <rect x={LX + L.w - 130} y={L.top(0) + 18} width={68} height={68} rx={6} fill={C.bg} stroke={C.bg} strokeWidth={2} />
          <rect x={LX + L.w - 116} y={L.top(0) + 32} width={40} height={40} rx={4} fill={rgba(C.slate, 0.8)} />
          {[0, 1, 2, 3].map(i => <line key={i} x1={LX + L.w - 130 + 12 + i * 15} y1={L.top(0) + 12} x2={LX + L.w - 130 + 12 + i * 15} y2={L.top(0) + 18} stroke={C.bg} strokeWidth={4} />)}
        </G>
        <G at="7.68s" d={6}><Tx x={LX + L.w - 28} y={L.mid(1) + 11} s={30} c={rgba(C.slate, 0.9)} a="end" w={500} mono>b5 f0 83 b0 …</Tx></G>
        <G at="10.24s" d={6}>
          {[0, 1, 2].map(i => <rect key={i} x={LX + L.w - 290 + i * 92} y={L.top(2) + 26} width={62} height={L.sh - 52} rx={6} fill="none" stroke={C.lean} strokeWidth={3} />)}
          {[0, 1].map(i => <line key={i} x1={LX + L.w - 228 + i * 92} y1={L.mid(2)} x2={LX + L.w - 200 + i * 92} y2={L.mid(2)} stroke={C.lean} strokeWidth={3} />)}
        </G>
        <G at="12.08s" d={6}><Tx x={LX + L.w - 28} y={L.mid(3) + 10} s={26} c={C.text} a="end" w={500} mono>fn plan_frame(…) -&gt; Option&lt;u32&gt;</Tx></G>
        <G at="14.40s" d={6}><Tx x={LX + L.w - 28} y={L.mid(4) + 10} s={28} c={C.text} a="end" w={600}>Every Job finishes within its bound.</Tx></G>
      </Svg>
      {/* what falls into the crack */}
      {([['back end', '19.84s', 0.2], ['assembler', '21.20s', 0.5], ['linker', '22.32s', 0.78]] as [string, string, number][]).map(([t, k, fx]) => (
        <In key={t} at={k} x={LX + L.w * fx - 80} y={L.crackY - 22} w={160} from="down">
          <div style={{textAlign: 'center'}}><span style={{...txt(26, 700, C.red), background: C.bg, border: `2px solid ${rgba(C.red, 0.7)}`, borderRadius: 10, padding: '2px 12px'}}>{t}</span></div>
        </In>
      ))}
      <Lb at="2.48s" x={1290} y={300} s={36} c={C.dim} wt={600} it>a proof is about some text</Lb>
      <Lb at="13.32s" x={1290} y={L.top(4) + 120} s={30} c={C.text} wt={600} w={540} wrap>what you meant, above what you wrote</Lb>
      <Lb at="19.84s" x={1290} y={L.crackY - 60} s={30} c={C.red} wt={700} w={540} wrap>the compiler's back end, the assembler and the linker sit in the crack</Lb>
      <Lb at="23.48s" x={1290} y={L.top(0) - 10} s={30} c={C.text} wt={600} w={540} wrap>one hook per level: different tools read different levels</Lb>
    </>
  );
};

// ------------------------------------------------------------ S1-2: Verus, a contract on the source (contourLines)
const ENS = [
  {t: '    ensures  frame % 8 == 0,', k: '12.40s'},
  {t: '             frame >= bottom,', k: '13.36s'},
  {t: '             frame + FRAME_BYTES <= floor,', k: '15.04s'},
  {t: '             // None: one of three stated reasons holds', k: '17.44s'},
];
export const F03: React.FC = () => {
  const S = useS();
  const fold = S.ease('22.00s', 20);
  const slide = S.ease('22.00s', 26, 14);
  const fxOn = S.on('26.32s') && !S.on('29.28s');
  const grow = S.ease('26.32s', 50);
  const settled = S.on('29.28s');
  return (
    <>
      {/* the input terrain: contour lines spreading from behind the card to the frame's edges */}
      {fxOn ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, WebkitMaskImage: `radial-gradient(circle at 560px 400px, black ${grow * 1500}px, transparent ${grow * 1500 + 200}px)`, maskImage: `radial-gradient(circle at 560px 400px, black ${grow * 1500}px, transparent ${grow * 1500 + 200}px)`}}>
          <Fx w={1920} h={1080} effects={[contourLines({lineColor: '#5ec4b6', lineWidth: 1.6, spacing: 26, scale: 320, complexity: 0.55, seed: 4, opacity: 0.55} as any)]}>
            <div style={{position: 'absolute', inset: 0, background: 'transparent'}} />
          </Fx>
        </div>
      ) : null}
      {settled ? (
        <Svg style={{opacity: 0.22}}>
          {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={560 + i * 18} cy={420 - i * 6} rx={120 + i * 95} ry={70 + i * 58} fill="none" stroke={C.verus} strokeWidth={1.6} />)}
        </Svg>
      ) : null}
      <H color={C.verus}>Verus: a contract on the source</H>
      <CodeC x={90} y={250} w={1060} at="3.28s" accent={C.verus} s={24} lines={[
        'pub fn plan_frame(floor: u32, bottom: u32, top: u32) -> Option<u32>',
        ...ENS.map(e => ({t: e.t, c: C.verus, at: e.k, o: 1 - 0.75 * fold})),
        '{ … }',
      ]} />
      {/* the stack beside the card, gaining a frame slot */}
      <G at="7.20s">
        <rect x={1250} y={260} width={170} height={300} rx={10} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={3} />
        <line x1={1230} y1={300} x2={1440} y2={300} stroke={C.text} strokeWidth={3} strokeDasharray="8 6" />
        <line x1={1230} y1={530} x2={1440} y2={530} stroke={C.text} strokeWidth={3} strokeDasharray="8 6" />
        <Tx x={1455} y={308} s={26} c={C.text} a="start" mono>floor</Tx>
        <Tx x={1455} y={538} s={26} c={C.text} a="start" mono>bottom</Tx>
        <rect x={1266} y={300 + 40} width={138} height={90 * S.ease('7.20s', 16, 6)} rx={6} fill={rgba(C.verus, 0.35)} stroke={C.verus} strokeWidth={2.5} />
        <Tx x={1335} y={398} s={24} c={C.text} o={S.lin('7.20s', 10, 14)}>new frame</Tx>
      </G>
      {/* the clauses fold into one formula that slides into Z3 */}
      {S.on('22.00s') ? (
        <div style={{position: 'absolute', left: lerp(200, 1650, slide), top: lerp(360, 650, slide), opacity: fold * (1 - S.lin('24.40s', 8)), ...txt(26, 700, C.bg, true), background: C.verus, borderRadius: 10, padding: '6px 16px'}}>ensures …</div>
      ) : null}
      <In at="20.80s" x={1620} y={620} w={220} h={110} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 800, C.text, true)}}>Z3</div>
      </In>
      <Lb at="20.80s" d={6} x={1620} y={740} s={24} c={C.dim} wt={600}>an S-M-T solver</Lb>
      {/* every input lit at once, not a sample */}
      <Lb at="26.32s" x={700} y={640} s={34} c={C.verus} wt={700} mono>every (floor, bottom, top)</Lb>
      <Illus x={700} y={700} at="26.32s" />
      <Svg>
        {[[800, 830], [1050, 900], [1280, 810]].map(([x, y], i) => S.on('28.28s', i * 3) ? (
          <circle key={i} cx={x} cy={y - 40 * (1 - S.ease('28.28s', 10, i * 3))} r={13} fill={C.amber} opacity={1 - S.lin('28.28s', 22, 18)} />
        ) : null)}
        {S.on('28.28s', 10) ? <g opacity={S.lin('28.28s', 10, 10)}><Mark x={1060} y={790} ok s={2.4} /></g> : null}
      </Svg>
      {/* what Verus proves without being asked */}
      <div style={{position: 'absolute', left: 100, top: 640, display: 'flex', flexDirection: 'column', gap: 18}}>
        {([['no overflow', '32.72s'], ['no index out of range', '33.84s'], ['no panic', '36.16s']] as [string, string][]).map(([t, k]) => S.on(k) ? (
          <div key={t} style={{opacity: S.lin(k, 10), transform: `translateX(${(1 - S.ease(k, 12)) * -30}px)`}}><Pill c={C.verus} s={32}>{t}</Pill></div>
        ) : null)}
      </div>
    </>
  );
};

// ------------------------------------------------------------ S1-3: ghost lines keyed out (colorKey); one invariant for the Kernel
const ARCF = ['select', 'start', 'lock', 'unlock', 'finish_top', '…'];
export const F04: React.FC = () => {
  const S = useS();
  const keyOn = S.on('4.16s') && !S.on('4.80s');
  const gone = S.on('4.80s');
  const close = S.ease('4.80s', 14);
  const shrink = S.ease('10.24s', 22);
  const ghost = (t: string) => ({t, c: C.verus, h: gone ? 1 - close : 1, o: gone ? 0 : 1});
  const card = (
    <div style={{boxSizing: 'border-box', width: 1140, borderRadius: 16, background: '#10141c', border: `2px solid ${rgba(C.slate, 0.55)}`, borderLeft: `7px solid ${C.slate}`, padding: '14px 0'}}>
      {[
        {t: 'pub fn plan_frame(floor: u32, bottom: u32, top: u32) -> Option<u32>', c: C.text},
        ghost('    requires …'),
        ghost('    ensures  frame % 8 == 0,'),
        ghost('             frame >= bottom,'),
        ghost('             frame + FRAME_BYTES <= floor, …'),
        {t: '{', c: C.text},
        {t: '    …', c: C.text},
        {t: '}', c: C.text},
      ].map((l: any, i) => (
        <div key={i} style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.42, whiteSpace: 'pre', color: l.c, padding: '0 22px', height: l.h !== undefined ? l.h * 26 * 1.42 : undefined, opacity: l.o ?? 1, overflow: 'hidden'}}>
          {l.t.split(/\b(pub|fn|requires|ensures)\b/).map((p: string, j: number) => <span key={j} style={{color: /^(pub|fn)$/.test(p) ? KW : /^(requires|ensures)$/.test(p) ? C.verus : l.c, fontWeight: /^(pub|fn|requires|ensures)$/.test(p) ? 700 : 400}}>{p}</span>)}
        </div>
      ))}
    </div>
  );
  const arcX = (i: number) => 260 + i * 245;
  const rise = S.ease('15.68s', 18), land = S.ease('17.36s', 18);
  const bandH = lerp(96, 190, S.ease('18.88s', 16));
  return (
    <>
      <H color={C.verus}>Ghost code, and one invariant</H>
      <In at="0.96s" x={0} y={0} from="fade" style={{transform: `translate(${lerp(390, 100, shrink)}px, ${lerp(300, 236, shrink)}px) scale(${lerp(1, 0.82, shrink)})`, transformOrigin: '0 0'}}>
        <Fx w={1140} h={8 * 37 + 30} effects={keyOn ? [colorKey({keyColor: C.verus, similarity: clamp01(0.04 + 0.14 * S.lin('4.16s', 10)), smoothness: 0.08, spillSuppression: 0})] : []}>{card}</Fx>
      </In>
      <Lb at="7.44s" x={410} y={560} s={34} c={C.text} wt={600} out="10.24s">what runs: the same text, minus the ghost parts</Lb>
      {/* the invariant band and the functions that must carry it */}
      <In at="12.32s" x={160} y={800 - (bandH - 96)} w={1600} h={bandH} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', height: '100%', borderRadius: 18, background: rgba(C.copper, 0.1), border: `3px solid ${C.copper}`, padding: '18px 30px'}}>
          <div style={{...txt(40, 800, C.copper, true)}}>Kernel::inv</div>
          {S.on('18.88s') ? (
            <div style={{...txt(32, 600, C.text, true), marginTop: 22, opacity: S.lin('18.88s', 10, 8)}}>
              &amp;&amp;&amp; (self.<span style={{color: S.on('24.08s') ? C.bg : C.text, background: S.on('24.08s') ? C.copper : 'transparent', borderRadius: 6, padding: '0 4px'}}>safe_state</span> ==&gt; self.<span style={{color: S.on('25.68s') ? C.bg : C.text, background: S.on('25.68s') ? C.green : 'transparent', borderRadius: 6, padding: '0 4px'}}>no_release()</span>)
            </div>
          ) : null}
        </div>
      </In>
      <Svg>
        {S.on('15.68s') ? ARCF.map((t, i) => {
          const x0 = arcX(i), x1 = x0 + 150, top = 800 - (bandH - 96);
          const relit = S.on('20.64s', i * 7) ? bump(S.lin('20.64s', 16, i * 7)) : 0;
          const col = mix(C.copper, C.text, relit);
          const up = `M${x0},${top} C${x0},${top - 170} ${x1},${top - 170} ${x1},${top - 4}`;
          return (
            <g key={t}>
              <Draw d={up} p={0.5 * rise + 0.5 * land} c={col} w={4 + 2 * relit} len={480} />
              <Tx x={(x0 + x1) / 2} y={top - 150} s={28} c={C.text} mono o={rise}>{t}</Tx>
            </g>
          );
        }) : null}
      </Svg>
      <Lb at="15.68s" x={1290} y={300} s={28} c={C.dim} wt={600} w={500} wrap>needed on entry, restored on exit</Lb>
      <Lb at="24.08s" x={1290} y={380} s={30} c={C.text} wt={700} w={500} wrap>in the safe state, nothing is released</Lb>
    </>
  );
};

// ------------------------------------------------------------ S1-4: models, and a register that refuses an unlisted padlock
export const F05: React.FC = () => {
  const S = useS();
  const fail = S.on('29.20s');
  const crates: [string, string][] = [['rsk-logic', '353'], ['rsk-kernel', '489'], ['rsk', '78'], ['rsk-gen', '327']];
  const leaves = [{x: 140, n: '#[verifier::external_body]', f: 'cell_with_own', g: 'runs the closure once, on the cell\'s value'}, {x: 640, n: '', f: 'cycles', g: 'a single read of the cycle counter'}];
  return (
    <>
      <H color={C.verus}>Models, and what is trusted</H>
      <In at="1.36s" x={100} y={300} w={300} h={130} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.verus}`, background: rgba(C.verus, 0.1), padding: '18px 22px'}}>
          <div style={{...txt(32, 800, C.text)}}>Kernel code</div>
          <div style={{...txt(26, 600, C.verus)}}>Rust, proved in Verus</div>
        </div>
      </In>
      {([['hw_model.rs', 'the interrupt controller and the MPU', '5.52s'], ['stub_model.rs', 'the assembly stubs', '8.80s'], ['history.rs', 'the history of a run', '10.08s']] as [string, string, string][]).map(([f, t, k], i) => (
        <In key={f} at={k} x={540} y={250 + i * 104} w={520} h={88} from="left">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `2.5px dashed ${C.slate}`, background: rgba(C.slate, 0.08), padding: '8px 18px'}}>
            <div style={{...txt(26, 700, C.slate, true)}}>{f}</div>
            <div style={{...txt(24, 500, C.text)}}>model of {t}</div>
          </div>
        </In>
      ))}
      <Svg>
        {[0, 1, 2].map(i => <Arrow key={i} x1={404} y1={365} x2={532} y2={294 + i * 104} at="12.72s" d={i * 3} color={C.verus} w={3} head={false} />)}
        {/* teal probes down to the leaves, stopping at their outlines */}
        {leaves.map((l, i) => <Draw key={i} d={i ? `M380,434 C380,640 600,640 ${l.x + 200},690` : `M250,434 L${l.x + 200},690`} p={S.ease('21.24s', 18, i * 4)} c={C.verus} w={3} len={500} />)}
        {S.on('23.52s') ? leaves.map((l, i) => <Lock key={i} x={l.x + 410} y={714} s={1.3 * S.sp('23.52s', i * 4)} />) : null}
        {/* the register page and its threads */}
        {S.on('27.64s') ? <RegPage x={1320} y={260} w={330} n={2} o={S.lin('27.64s', 10)} light={fail ? S.lin('29.20s', 8) : 0} /> : null}
        {S.on('27.64s', 8) ? leaves.map((l, i) => <Draw key={i} d={`M${1330 + i * 14},${430} L${1330 + i * 14},${630 + i * 14} L${l.x + 410},${630 + i * 14} L${l.x + 410},694`} p={S.ease('27.64s', 18, 8 + i * 4)} c={rgba(GOLD, 0.7)} w={2} len={1400} />) : null}
        {fail ? <g opacity={S.lin('29.20s', 8) * (1 - S.lin('31.28s', 12))}>
          <rect x={1140} y={680} width={300} height={70} rx={12} fill={rgba(C.text, 0.05)} stroke={C.dim} strokeWidth={2.5} strokeDasharray="7 6" />
          <Tx x={1260} y={726} s={26} c={C.dim} mono>leaf_?</Tx>
          <Lock x={1420} y={706} s={1.3} />
        </g> : null}
      </Svg>
      <Lb at="29.20s" x={1320} y={520} s={28} c={C.red} wt={700} out="31.28s">unregistered: build fails</Lb>
      {leaves.map((l, i) => (
        <In key={l.f} at="16.48s" d={i * 5} x={l.x} y={690} w={430} h={110}>
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${rgba(C.text, 0.5)}`, background: C.panel, padding: '10px 18px'}}>
            <div style={{...txt(22, 600, l.n && S.on('23.52s') ? GOLD : C.dim, true), height: 28}}>{l.n}</div>
            <div style={{...txt(28, 700, C.text, true)}}>{l.f}</div>
            <div style={{...txt(24, 500, C.dim)}}>{l.g}</div>
          </div>
        </In>
      ))}
      <Lb at="23.52s" x={140} y={820} s={30} c={GOLD} wt={700}>trusted: stated, and assumed</Lb>
      {/* the count */}
      <In at="33.12s" x={1000} y={800} w={500} from="up">
        <div style={{...txt(54, 800, C.verus, true)}}>{Math.round(1247 * S.ease('33.12s', 22)).toLocaleString('en-US')} verified</div>
      </In>
      <div style={{position: 'absolute', left: 1000, top: 884, width: 480, display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {crates.map(([c, n], i) => S.on('36.00s', i * 2) ? <span key={c} style={{opacity: S.lin('36.00s', 8, i * 2)}}><Pill c={C.verus} s={22} mono>{c} · {n}</Pill></span> : null)}
      </div>
      <Svg>
        <G at="36.00s"><Ladder x={1530} y={600} w={230} small br={{verus: S.ease('36.00s', 14, 4)}} lab={['verus']} /></G>
      </Svg>
      <Lb at="36.00s" d={6} x={1530} y={906} s={22} c={C.dim} wt={500} mono>Verus 0.2026.10.04</Lb>
      <Lb at="36.00s" d={6} x={1530} y={938} s={22} c={C.dim} wt={500} mono>Z3 4.16.0</Lb>
    </>
  );
};

// ------------------------------------------------------------ S1-5: down the ladder, one form per shelf
export const F06: React.FC = () => {
  const S = useS();
  const drop1 = S.ease('3.92s', 18);
  const mir = S.ease('7.16s', 16);
  const drop2 = S.ease('11.00s', 18);
  const steps = ['step 1', 'step 2', 'step 3', 'step 4'];
  return (
    <>
      <H color={C.lean}>Aeneas: from the compiled crate to Lean</H>
      {/* level 1: the Rust source, ghost lines teal */}
      <CodeC x={100} y={240} w={720} s={24} at="1.68s" accent={C.verus} dim="29.52s" lines={[
        'pub fn periodic_release(…) -> …',
        {t: '    ensures …', c: C.verus},
        '{ … }',
      ]} />
      <Lb at="1.68s" d={6} x={840} y={262} s={24} c={C.dim} wt={600}>Rust source</Lb>
      <Lb at="29.52s" x={840} y={300} s={26} c={C.dim} wt={700} it>not the text Verus read</Lb>
      {/* level 2: a copy without ghost lines, then the compiler's mid-level form */}
      {S.on('3.92s') ? (
        <div style={{position: 'absolute', left: 100, top: lerp(240, 420, drop1), width: 720, opacity: Math.min(1, drop1 * 2) * (1 - mir)}}>
          <div style={{borderRadius: 16, background: '#10141c', border: `2px solid ${rgba(C.slate, 0.55)}`, borderLeft: `7px solid ${C.slate}`, padding: '10px 0'}}>
            {['pub fn periodic_release(…) -> …', ...(S.on('4.56s') ? [] : ['    ensures …']), '{ … }'].map((t, i) => <div key={i} style={{...txt(24, 400, i === 1 && !S.on('4.56s') ? C.verus : C.text, true), whiteSpace: 'pre', padding: '0 20px', lineHeight: 1.42}}>{t}</div>)}
          </div>
        </div>
      ) : null}
      <Svg>
        {mir > 0 ? (
          <g opacity={mir * (1 - 0.5 * drop2)}>
            {['bb0', 'bb1', 'bb2'].map((b, i) => (
              <g key={b}>
                <rect x={140 + i * 220} y={430} width={150} height={74} rx={10} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
                <Tx x={215 + i * 220} y={478} s={28} c={C.text} mono>{b}</Tx>
                {i < 2 ? <Arrow x1={294 + i * 220} y1={467} x2={356 + i * 220} y2={467} at="7.16s" d={8 + i * 4} color={C.slate} w={4} /> : null}
              </g>
            ))}
            <Tx x={820} y={478} s={30} c={C.slate} a="start">MIR</Tx>
          </g>
        ) : null}
        <Arrow x1={460} y1={520} x2={460} y2={604} at="11.00s" color={C.lean} w={5} />
      </Svg>
      <Lb at="7.16s" x={900} y={452} s={26} c={C.dim} wt={600}>the compiler's mid-level form</Lb>
      <In at="9.28s" x={560} y={520} from="left"><Pill c={C.slate} s={26}>Charon</Pill></In>
      <In at="11.00s" x={720} y={520} from="left"><Pill c={C.lean} s={26}>Aeneas</Pill></In>
      {/* level 3: the Lean definition, and a theorem about it */}
      <CodeC x={100} y={620} w={820} s={26} at="11.00s" accent={C.lean} lines={[
        {t: 'def periodic_release … : ', c: C.text},
      ]} />
      {S.on('12.56s') ? <div style={{position: 'absolute', left: 560, top: 637, opacity: S.lin('12.56s', 8), ...txt(26, 700, C.bg, true), background: C.lean, borderRadius: 8, padding: '0 10px'}}>Result …</div> : null}
      <Lb at="12.56s" x={940} y={634} s={26} c={C.lean} wt={600}>a pure function: no mutation</Lb>
      <CodeC x={100} y={720} w={820} s={26} at="15.68s" accent={C.lean} lines={['theorem periodic_release_made …']} />
      <Lb at="27.44s" x={100} y={820} s={30} c={C.lean} wt={700}>about the code as compiled</Lb>
      {/* proof steps by hand, each through Lean's small kernel */}
      <Lb at="20.00s" x={1000} y={720} s={26} c={C.dim} wt={600} it>written by hand</Lb>
      <In at="23.28s" x={1610} y={640} w={150} h={320} from="down">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.lean}`, background: rgba(C.lean, 0.08), }} />
      </In>
      <Lb at="23.28s" x={1570} y={596} s={26} c={C.lean} wt={700}>Lean's kernel</Lb>
      {steps.map((st, i) => {
        const k = S.at('20.00s') + i * 10;
        if (S.f < k) return null;
        const pass = S.ease('24.24s', 14, i * 12);
        const y = 770 + i * 54;
        return (
          <div key={st} style={{position: 'absolute', left: lerp(1000, 1620, pass), top: y, width: 130, height: 40, opacity: S.lin(k, 8), borderRadius: 8, background: rgba(C.lean, 0.18), border: `2px solid ${C.lean}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.text)}}>
            {st}{pass >= 1 ? <span style={{color: C.green, marginLeft: 8}}>✓</span> : null}
          </div>
        );
      })}
    </>
  );
};

// ------------------------------------------------------------ S1-6: two state records, one field different
const HYP: [string, React.ReactNode, string][] = [
  ['succeeds', <>the compiled release returns <span style={{fontFamily: MONO, color: C.lean}}>ok k'</span></>, '5.04s'],
  ['periodic', 'a periodic Task', '6.52s'],
  ['nothing pending', 'nothing pending', '7.52s'],
  ['not safe', 'not in the safe state', '8.80s'],
];
export const F07: React.FC = () => {
  const S = useS();
  const aside = S.ease('14.00s', 18);
  const rows = ['sched', '…', '…', '…'];
  return (
    <>
      <H color={C.lean}>A theorem about the compiled code</H>
      <In at="0.40s" x={100} y={236} w={1720} h={200}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, background: '#10141c', border: `2px solid ${rgba(C.lean, 0.6)}`, borderLeft: `8px solid ${C.lean}`, padding: '14px 26px'}}>
          <div style={{...txt(30, 700, C.text, true)}}><span style={{color: KW}}>theorem</span> periodic_release_made …</div>
          <div style={{display: 'flex', gap: 16, marginTop: 14}}>
            {HYP.map(([k, g, at]) => {
              const on = S.on(at);
              return (
                <div key={k} style={{flex: 1, borderRadius: 12, padding: '8px 14px', border: `2px solid ${on ? C.lean : rgba(C.line, 0.9)}`, background: on ? rgba(C.lean, 0.14) : 'transparent'}}>
                  <div style={{...txt(24, 600, on ? C.text : C.dim), whiteSpace: 'normal'}}>{on ? g : 'if …'}</div>
                </div>
              );
            })}
          </div>
        </div>
      </In>
      {/* the two records */}
      <div style={{position: 'absolute', left: lerp(160, -900, aside), top: 480, opacity: 1 - aside}}>
        {S.on('10.48s') ? (
          <div style={{display: 'flex', gap: 0, opacity: S.lin('10.48s', 10)}}>
            {[['k', 0], ['', 1], ["k'", 2]].map(([h, c]) => (
              <div key={String(c)} style={{width: c === 1 ? 140 : 480}}>
                <div style={{...txt(32, 800, C.lean, true), textAlign: 'center', height: 48}}>{h}</div>
                {rows.map((r, i) => {
                  const on = S.on('10.80s', i * 5);
                  const isS = r === 'sched';
                  const txtv = c === 0 ? r : c === 2 ? (isS ? 'make_pending sched' : r) : (isS ? '≠' : '=');
                  return (
                    <div key={i} style={{height: 64, display: 'flex', alignItems: 'center', justifyContent: c === 1 ? 'center' : 'flex-start', gap: 12, padding: '0 16px', boxSizing: 'border-box', borderBottom: `1.5px solid ${rgba(C.line, 0.9)}`,
                      ...txt(28, 600, c === 1 ? (isS ? C.amber : C.green) : C.text, true), opacity: c === 1 ? (on ? S.lin('10.80s', 8, i * 5) : 0) : 1, background: isS && c === 2 && on ? rgba(C.amber, 0.12) : undefined}}>
                      {txtv}
                      {isS && c === 2 && S.on('12.96s') ? <span style={{width: 18, height: 18, borderRadius: 9, background: C.amber, display: 'inline-block', opacity: S.lin('12.96s', 8)}} /> : null}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <Lb at="12.96s" x={1260} y={560} s={30} c={C.amber} wt={700} w={520} wrap out="14.00s">the only change: the Task is now pending</Lb>
      {/* returns for every input */}
      <In at="15.36s" x={180} y={500} w={760} h={110}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.lean}`, background: rgba(C.lean, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.text)}}>returns for every input</div>
      </In>
      <Svg>
        <G at="15.36s" d={6}>
          <rect x={360} y={660} width={400} height={86} rx={14} fill={C.panel} stroke={C.lean} strokeWidth={3} />
          <Tx x={560} y={714} s={32} c={C.text} mono>Result</Tx>
          {([['overflow', '19.36s'], ['bad index', '20.88s'], ['panic', '21.76s']] as [string, string][]).map(([t, k], i) => {
            const x = 280 + i * 280, shut = S.ease(k, 12);
            return (
              <g key={t}>
                <line x1={560} y1={746} x2={x} y2={830} stroke={rgba(C.lean, 0.7)} strokeWidth={3} />
                <rect x={x - 100} y={830} width={200} height={64} rx={10} fill={shut > 0 ? rgba(C.text, 0.06) : C.panel2} stroke={shut > 0 ? C.green : C.dim} strokeWidth={3} />
                <Tx x={x} y={872} s={26} c={shut > 0 ? C.dim : C.text}>{t}</Tx>
                {shut > 0 ? <g opacity={shut}><line x1={x - 92} y1={862} x2={x + 92} y2={862} stroke={C.green} strokeWidth={4} /><Tx x={x} y={930} s={24} c={C.green}>closed</Tx></g> : null}
              </g>
            );
          })}
        </G>
        <G at="23.20s"><Ladder x={1300} y={560} w={300} small br={{lean: S.ease('23.20s', 12, 10)}} lab={['lean']} /></G>
        {S.on('23.20s') ? (() => {
          const p = S.ease('23.20s', 16);
          const L = ladderGeo({x: 1300, y: 560, w: 300, small: true});
          return <rect x={lerp(940, 1480, p)} y={lerp(530, L.top(2) + 8, p)} width={lerp(200, 100, p)} height={30} rx={8} fill={C.lean} opacity={p} />;
        })() : null}
      </Svg>
      <Lb at="23.20s" x={1300} y={500} s={26} c={C.lean} wt={700}>now on the compiled code</Lb>
    </>
  );
};

// ------------------------------------------------------------ S1-7: the hardware contract as a socket
const CHAIN = ['select', 'start', 'lock', 'unlock', 'finish_top'];
const HALF: [string, string][] = [['b5f0', 'push'], ['f3ef', 'mrs'], ['8009', '…'], ['e920', 'stmdb'], ['0ff0', '…'], ['…', '…']];
export const F08: React.FC = () => {
  const S = useS();
  const plug = S.ease('11.92s', 16), seat = S.ease('12.64s', 16);
  return (
    <>
      <H color={C.lean}>What Lean adds</H>
      {/* a run as a chain of states, passed on by induction */}
      <Svg>
        {S.on('4.96s') ? Array.from({length: 7}, (_, i) => {
          const x = 140 + i * 280, p = S.lin('4.96s', 8, i * 3);
          const ring = S.on('5.88s', i * 5) ? S.lin('5.88s', 6, i * 5) : 0;
          return (
            <g key={i} opacity={p}>
              <circle cx={x} cy={300} r={22} fill={C.panel2} stroke={C.lean} strokeWidth={3} />
              {ring > 0 ? <circle cx={x} cy={300} r={32} fill="none" stroke={C.green} strokeWidth={4} opacity={ring} /> : null}
              {i < 6 ? <>
                <line x1={x + 34} y1={300} x2={x + 240} y2={300} stroke={C.lean} strokeWidth={3} />
                <path d={`M${x + 246},300 l-14,-8 l0,16 Z`} fill={C.lean} />
                <Tx x={x + 140} y={284} s={24} c={C.dim} mono>{CHAIN[i % 5]}</Tx>
              </> : null}
            </g>
          );
        }) : null}
      </Svg>
      <Lb at="5.88s" x={140} y={345} s={26} c={C.green} wt={700}>every run</Lb>
      <Lb at="6.96s" x={1260} y={345} s={28} c={C.lean} wt={700}>the deadline theorem lives here</Lb>
      {/* the hardware's contract as a parameter: a socket and a plug of proven parts */}
      <In at="8.96s" x={100} y={420} w={760} h={180}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, background: '#10141c', border: `2px solid ${rgba(C.lean, 0.6)}`, borderLeft: `8px solid ${C.lean}`, padding: '18px 26px'}}>
          <div style={{...txt(28, 700, C.text, true)}}><span style={{color: KW}}>theorem</span> … <span style={{color: S.on('11.16s') ? C.lean : C.text}}>(hw : HSpec)</span> …</div>
          <div style={{...txt(24, 500, C.dim), marginTop: 10}}>the hardware's contract, as a parameter</div>
        </div>
      </In>
      <Svg>
        <G at="11.16s">
          <rect x={560} y={540} width={150} height={56} rx={8} fill={C.bg} stroke={C.lean} strokeWidth={3} strokeDasharray="7 5" />
          {[0, 1, 2].map(i => {
            const sx = 960 + i * 120, sy = 560 + (i - 1) * 60;
            const tx = 572 + i * 44, ty = 548;
            const x = lerp(lerp(sx, 1080 + i * 44, plug), tx, seat), y = lerp(lerp(sy, 520, plug), ty, seat);
            return S.on('11.92s') ? <rect key={i} x={x} y={y} width={40} height={40} rx={6} fill={rgba(C.green, 0.85)} stroke={C.green} strokeWidth={2} /> : null;
          })}
        </G>
      </Svg>
      <Lb at="11.92s" x={960} y={440} s={26} c={C.green} wt={700}>built from proven parts</Lb>
      {/* the processor's instructions, decoded from the linked binary */}
      <div style={{position: 'absolute', left: 100, top: 670, display: 'flex', gap: 14}}>
        {HALF.map(([h, m], i) => S.on('16.64s', i * 3) ? (
          <div key={i} style={{width: 150, opacity: S.lin('16.64s', 8, i * 3)}}>
            <div style={{height: 58, borderRadius: 10, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true)}}>{h}</div>
            {S.on('19.28s', i * 4) ? <div style={{marginTop: 10, textAlign: 'center', opacity: S.lin('19.28s', 8, i * 4), ...txt(26, 700, C.lean, true)}}>{m}</div> : null}
          </div>
        ) : null)}
      </div>
      <Illus x={100} y={630} t="for example" at="16.64s" />
      <Lb at="19.28s" x={100} y={820} s={26} c={C.dim} wt={600}>the stubs, proved from the bytes in the linked binary</Lb>
      {/* one function, two provers */}
      <Svg>
        {S.on('22.64s') ? (() => {
          const tw = bump(S.lin('27.12s', 20));
          return (
            <g opacity={S.lin('22.64s', 10)}>
              <rect x={1100} y={690} width={300} height={12} rx={6} fill={C.verus} opacity={0.7 + 0.3 * tw} />
              <rect x={1100} y={800} width={300} height={12} rx={6} fill={C.lean} opacity={0.7 + 0.3 * tw} />
              {tw > 0 ? <><rect x={1090} y={682} width={320} height={28} rx={12} fill={rgba(C.verus, 0.3 * tw)} /><rect x={1090} y={792} width={320} height={28} rx={12} fill={rgba(C.lean, 0.3 * tw)} /></> : null}
              <Tx x={1250} y={762} s={32} c={C.text} mono>select</Tx>
              <Tx x={1250} y={676} s={24} c={C.verus}>Verus: the source</Tx>
              <Tx x={1250} y={846} s={24} c={C.lean}>Lean: the compiled code</Tx>
            </g>
          );
        })() : null}
        <G at="29.20s"><Ladder x={1470} y={600} w={240} small br={{lean: S.ease('29.20s', 12, 6), stub: S.ease('31.36s', 12)}} lab={[]} /></G>
      </Svg>
      <Lb at="31.36s" x={1500} y={910} s={24} c={C.lean} wt={700}>stubs: down to the binary</Lb>
      <Lb at="31.36s" d={8} x={1100} y={958} s={22} c={C.dim} wt={500} mono>Charon · Aeneas · Lean 4 · 3,779 build jobs</Lb>
    </>
  );
};

// ------------------------------------------------------------ S1-8: two lanes that share no solver
export const F09: React.FC = () => {
  const S = useS();
  const GX = (i: number) => 330 + i * 190;
  const lane1 = 690, lane2 = 820;
  const fork = S.ease('18.72s', 16);
  return (
    <>
      <H color={C.creusot}>Creusot: proofs about application code</H>
      <CodeC x={100} y={236} w={860} s={24} at="1.84s" accent={C.creusot} lines={[
        {t: '#[cfg_attr(creusot, ensures(', c: C.creusot},
        {t: '    … ==> ^st == *st))]', c: C.creusot, hl: S.on('10.00s') ? C.creusot : undefined},
        'fn account(p, st, c, instant) {',
        {t: '    rsk::…(…);', hl: S.on('32.64s') ? GOLD : undefined},
        '    …',
        '}',
      ]} />
      <Lb at="7.64s" x={990} y={250} s={28} c={C.creusot} wt={700} w={420} wrap>if the Chamber's report is still unconfirmed …</Lb>
      <Lb at="10.00s" x={990} y={330} s={28} c={C.text} wt={700} w={420} wrap>… the step leaves the state unchanged</Lb>
      {S.on('32.64s') ? <div style={{position: 'absolute', left: 900, top: 338, opacity: S.lin('32.64s', 8)}}><LockI s={1.1} /></div> : null}
      <Lb at="36.68s" x={100} y={500} s={26} c={C.verus} wt={700}>the Kernel's side: proved</Lb>
      {/* Why3 and its goals */}
      <In at="13.12s" x={1460} y={236} w={240} h={100} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.creusot}`, background: rgba(C.creusot, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.text)}}>Why3</div>
      </In>
      <Svg>
        {[0, 1, 2, 3, 4].map(i => {
          if (!S.on('15.12s', i * 3)) return null;
          const p = S.ease('15.12s', 14, i * 3);
          const x = GX(i), y = lerp(330, 560, p);
          return (
            <g key={i}>
              <rect x={x - 70} y={y} width={140} height={54} rx={10} fill={rgba(C.creusot, 0.16)} stroke={C.creusot} strokeWidth={2.5} />
              <Tx x={x} y={y + 36} s={24} c={C.text}>goal {i + 1}</Tx>
              {fork > 0 ? <>
                <line x1={x} y1={y + 56} x2={x} y2={lerp(y + 56, lane2 - 24, fork)} stroke={rgba(C.creusot, 0.6)} strokeWidth={3} />
                {S.on('20.56s') ? <Mark x={x} y={lane1} ok s={1.1} o={S.lin('20.56s', 8, i * 2)} /> : null}
                {S.on('23.84s') ? <Mark x={x} y={lane2} ok s={1.1} o={S.lin('23.84s', 8, i * 2)} /> : null}
              </> : null}
            </g>
          );
        })}
        {fork > 0 ? <>
          <line x1={240} y1={lane1 + 32} x2={240 + 1100 * fork} y2={lane1 + 32} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="6 8" />
          <line x1={240} y1={lane2 + 32} x2={240 + 1100 * fork} y2={lane2 + 32} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="6 8" />
        </> : null}
        {/* the wrong goal */}
        {S.on('26.92s') ? (() => {
          const x = GX(5) + 20, p = S.ease('26.92s', 14), y = lerp(330, 560, p);
          return (
            <g>
              <rect x={x - 70} y={y} width={140} height={54} rx={10} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={2.5} strokeDasharray="6 5" />
              <Tx x={x} y={y + 36} s={24} c={C.text}>wrong</Tx>
              {S.on('27.80s') ? <Mark x={x} y={lane1} ok s={1.1} c={rgba(C.green, 0.6)} o={S.lin('27.80s', 8)} /> : null}
              {S.on('29.44s') ? <Mark x={x} y={lane2} s={1.2} o={S.lin('29.44s', 8)} /> : null}
            </g>
          );
        })() : null}
      </Svg>
      <Lb at="15.12s" x={1460} y={350} s={26} c={C.dim} wt={600}>goals for S-M-T solvers</Lb>
      <In at="20.56s" x={60} y={lane1 - 26} from="left"><Pill c={C.slate} s={22}>Alt-Ergo · {S.on('27.80s') ? <span style={{color: C.red, textDecoration: 'line-through'}}>Z3</span> : 'Z3'}</Pill></In>
      <In at="23.84s" x={60} y={lane2 - 26} from="left"><Pill c={C.slate} s={22}>CVC5 · CVC4</Pill></In>
      <Illus x={GX(5) - 50} y={500} t="illustration" at="26.92s" />
      <Lb at="29.44s" x={GX(5) - 70} y={870} s={26} c={C.red} wt={700}>stays unproved</Lb>
      <Lb at="17.52s" x={240} y={930} s={28} c={C.text} wt={600}>every goal, proved twice, by solvers that share nothing</Lb>
      <Svg>
        <G at="36.68s"><Ladder x={1480} y={600} w={240} small br={{verus: 1, creusot: S.ease('36.68s', 12, 4)}} lab={['creusot']} /></G>
      </Svg>
      <Lb at="36.68s" d={8} x={1480} y={910} s={24} c={C.creusot} wt={700}>applications</Lb>
    </>
  );
};

// ------------------------------------------------------------ S1-9: one variable holding every value at once
const HEXV = ['0x0000_0000', '0xFFFF_FFFF', '0x2000_4A10', '0x0000_0007', '0x8000_0000', '0x1F3C_0098', '0x7FFF_FFF8', '0x0000_1000', '0xDEAD_0001', '0x0004_0000', '0x2003_FFF0', '0x0000_0008'];
export const F10: React.FC = () => {
  const S = useS();
  const quiet = S.ease('16.08s', 14);
  const groups = S.ease('29.20s', 14);
  return (
    <>
      <H color={C.kani}>Kani: every input, bit for bit</H>
      <CodeC x={100} y={236} w={820} s={26} at="2.80s" accent={C.kani} lines={[
        '#[kani::proof]',
        'fn uj_007_frame_layout() {',
        {t: '    let entry: u32 = kani::any();', hl: S.on('3.68s') ? C.kani : undefined},
        '    …',
        '}',
      ]} />
      {/* the value box: every value at once */}
      <In at="3.68s" x={980} y={300} w={420} h={130} from="left">
        <div style={{position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.kani}`, background: rgba(C.kani, 0.06), overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 14, top: 6, ...txt(22, 700, C.kani, true)}}>entry</div>
          {S.on('5.28s') ? HEXV.map((h, i) => (
            <div key={i} style={{position: 'absolute', left: 60 + (i % 4) * 22, top: 44 + (i % 3) * 12, ...txt(34, 700, quiet > 0 ? mix(C.kani, C.dim, quiet) : C.kani, true), opacity: S.lin('5.28s', 6, i) * lerp(0.28, i === 0 ? 0.9 : 0, quiet)}}>{h}</div>
          )) : null}
        </div>
      </In>
      {/* one formula, CBMC, and no counterexample */}
      <In at="9.84s" x={100} y={520} w={900} h={70} from="left">
        <div style={{width: '100%', height: '100%', borderRadius: 10, background: rgba(C.kani, 0.1), border: `2px solid ${rgba(C.kani, 0.6)}`, display: 'flex', alignItems: 'center', paddingLeft: 18, ...txt(24, 600, C.text, true), overflow: 'hidden'}}>(entry ≥ … ∧ …) ∧ ¬(frame % 8 == 0 ∧ …) ∧ …</div>
      </In>
      <In at="11.84s" x={1060} y={500} w={240} h={110} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.text)}}>CBMC</div>
      </In>
      <In at="14.00s" x={1060} y={630} w={420} from="fade">
        <div style={{...txt(30, 600, C.dim, true)}}>counterexample: <span style={{color: S.on('16.08s') ? C.green : C.dim, fontWeight: 800}}>{S.on('16.08s') ? 'none' : '…'}</span></div>
      </In>
      {/* a 32-bit row, grouped into fields */}
      <Svg>
        <G at="17.76s">
          {Array.from({length: 32}, (_, i) => {
            const gx = i < 5 ? 0 : i < 13 ? 1 : i < 24 ? 2 : 3;
            const x = 100 + i * 30 + gx * 18 * groups;
            return <rect key={i} x={x} y={700} width={26} height={40} rx={4} fill={rgba(C.kani, i % 3 === 0 ? 0.5 : 0.18)} stroke={C.kani} strokeWidth={1.5} />;
          })}
        </G>
        {groups > 0 ? ([[0, 5, 'size'], [5, 13, 'subregions'], [13, 24, 'access'], [24, 32, '…']] as [number, number, string][]).map(([a, b, t], g) => (
          <Tx key={t} x={100 + ((a + b) / 2) * 30 + g * 18} y={780} s={24} c={C.kani} o={groups}>{t}</Tx>
        )) : null}
        {/* the size axis: one configuration's sizes against every size */}
        <G at="22.40s">
          <line x1={100} y1={880} x2={1900} y2={880} stroke={C.dim} strokeWidth={3} />
          {Array.from({length: 18}, (_, i) => <line key={i} x1={100 + i * 100} y1={872} x2={100 + i * 100} y2={888} stroke={C.dim} strokeWidth={2} />)}
          <rect x={380} y={846} width={200} height={68} rx={10} fill="none" stroke={C.kani} strokeWidth={4} strokeDasharray="10 7" />
        </G>
        {S.on('25.76s') ? <rect x={100} y={920} width={1900 * S.ease('25.76s', 20)} height={14} rx={7} fill={C.verus} opacity={0.85} /> : null}
      </Svg>
      <Lb at="22.40s" x={600} y={820} s={26} c={C.kani} wt={700}>one configuration's sizes</Lb>
      <Lb at="25.76s" x={100} y={944} s={26} c={C.verus} wt={700}>Verus: every size</Lb>
      <Lb at="17.76s" x={1120} y={704} s={26} c={C.dim} wt={600}>bit-precise: the words that program the MPU</Lb>
      <Svg>
        <G at="31.92s"><Ladder x={1480} y={236} w={240} small br={{lean: 1, kani: S.ease('31.92s', 12, 4)}} lab={['kani']} /></G>
      </Svg>
      <Lb at="31.92s" d={8} x={1480} y={542} s={24} c={C.kani} wt={700}>dashed: bounded</Lb>
    </>
  );
};

// ------------------------------------------------------------ S1-10: three holds side by side
const Bin: React.FC<{x: number; y: number; o?: number; ex?: boolean}> = ({x, y, o = 1}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <path d="M0,0 L90,0 L120,30 L120,150 L0,150 Z" fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
    <path d="M90,0 L90,30 L120,30" fill="none" stroke={C.slate} strokeWidth={3} />
    {[0, 1, 2, 3].map(i => <Tx key={i} x={60} y={60 + i * 24} s={18} c={C.slate} mono w={500}>{['0110', '1011', '0010', '1110'][i]}</Tx>)}
  </g>
);
export const F11: React.FC = () => {
  const S = useS();
  const pass = S.ease('11.76s', 30, 8);
  const stop = S.ease('16.64s', 16);
  const bugIn = S.ease('27.76s', 20);
  const caught = S.on('30.00s');
  return (
    <>
      <H color={C.checkers}>Three more ways a claim is held</H>
      <Svg>
        {[640, 1280].map(x => <line key={x} x1={x} y1={260} x2={x} y2={980} stroke={rgba(C.line, 0.9)} strokeWidth={2} />)}
        {/* left: a proved checker reads the binary */}
        {S.on('4.64s') ? <Bin x={lerp(100, 340, pass)} y={300} o={S.lin('4.64s', 10) * (1 - 0.5 * S.lin('16.64s', 10))} /> : null}
        <G at="11.76s">
          <rect x={300} y={270} width={150} height={220} rx={14} fill="none" stroke={C.checkers} strokeWidth={5} />
        </G>
        {S.on('16.64s') ? <Bin x={lerp(80, 200, stop)} y={560} o={S.lin('16.64s', 8)} /> : null}
        {S.on('16.64s') ? <>
          <rect x={300} y={540} width={150} height={200} rx={14} fill="none" stroke={C.checkers} strokeWidth={5} opacity={S.lin('16.64s', 8)} />
          <circle cx={520} cy={640} r={22} fill={mix('#3a404d', C.red, S.lin('16.64s', 8, 12))} stroke={C.slate} strokeWidth={3} />
        </> : null}
        {/* middle: E0499 */}
        {S.on('23.84s') ? <line x1={760} y1={476} x2={760 + 300 * S.ease('23.84s', 12)} y2={476} stroke={C.red} strokeWidth={4} strokeDasharray="2 0" /> : null}
        {/* right: a planted bug, caught */}
        {S.on('27.76s') ? <Bug x={lerp(1880, 1520, bugIn)} y={500} s={1.2} rot={-90} crossed={caught ? S.lin('30.00s', 8) : 0} /> : null}
      </Svg>
      <Lb at="4.64s" x={80} y={250} s={24} c={C.dim} wt={600} out="11.76s">one binary</Lb>
      <Lb at="7.12s" x={80} y={760} s={26} c={C.text} wt={600}>this image is the configuration</Lb>
      <Lb at="9.44s" x={80} y={806} s={26} c={C.text} wt={600}>no stack overflows</Lb>
      <Lb at="11.76s" x={470} y={300} s={26} c={C.checkers} wt={700} w={160} wrap>a proved checker</Lb>
      <Lb at="16.64s" x={470} y={680} s={26} c={C.red} wt={700}>no</Lb>
      <Lb at="16.64s" x={80} y={870} s={24} c={C.red} wt={700}>build fails</Lb>
      <Illus x={80} y={520} t="for example" at="16.64s" />
      {/* middle third: the compiler refuses */}
      <Lb at="18.32s" x={700} y={290} s={28} c={C.text} wt={700}>kept by the compiler</Lb>
      <In at="20.80s" x={680} y={380} w={580}>
        <div style={{...txt(26, 500, C.text, true), whiteSpace: 'pre', lineHeight: 1.5}}>{'cx.state.lock(|s|\n    cx.state.lock(|t| …))'}</div>
      </In>
      <Lb at="23.84s" x={760} y={500} s={30} c={C.red} wt={800} mono>error[E0499]</Lb>
      <Lb at="23.84s" d={6} x={700} y={560} s={26} c={C.dim} wt={600}>lock the same Resource twice</Lb>
      {/* right third: a bug that a named proof must catch */}
      <Lb at="24.56s" x={1320} y={290} s={28} c={C.text} wt={700}>planted bugs</Lb>
      <In at="24.56s" x={1320} y={380} from="fade">
        <div style={{...txt(30, 600, C.text, true)}}>frame % <span style={{color: S.on('27.76s', 14) ? C.red : C.text, fontWeight: 800}}>{S.on('27.76s', 14) ? '4' : '8'}</span> == 0</div>
      </In>
      <In at="24.56s" d={6} x={1320} y={600} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          {caught ? <Pill c={C.red} s={26}>Verus ✗ caught</Pill> : <Badge k="verus" s={26} />}
        </div>
      </In>
      <In at="30.80s" x={1320} y={700} from="up">
        <div style={{...txt(80, 800, C.text, true)}}>915</div>
        <div style={{...txt(26, 600, C.dim)}}>planted bugs, each with its proof</div>
      </In>
    </>
  );
};

// ------------------------------------------------------------ S1-11: the full ladder, one hook left empty
export const F12: React.FC = () => {
  const S = useS();
  const LX = 380, LY = 224;
  const L = ladderGeo({x: LX, y: LY});
  const blink = S.on('9.20s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('9.20s')) / 6) : 0;
  return (
    <>
      <H color={C.text}>The Ladder, so far</H>
      <Svg>
        <Ladder x={LX} y={LY} crack={1} hooks={1} gapTop={1} chipBlink={blink}
          br={{verus: S.ease('1.68s', 10), creusot: S.ease('2.24s', 10), lean: S.ease('3.84s', 10), kani: S.ease('4.24s', 10), checkers: S.ease('6.24s', 10), stub: S.ease('6.88s', 10)}} />
        {S.on('11.52s') ? <Tx x={L.colX(0) + 40} y={L.mid(0) + 16} s={48} c={C.amber} o={S.lin('11.52s', 8)}>?</Tx> : null}
        {S.on('13.44s') ? (
          <g opacity={0.5 * S.lin('13.44s', 14)}>
            <line x1={LX - 60} y1={L.bottom + 40} x2={LX + L.w + 60} y2={L.bottom + 40} stroke={C.slate} strokeWidth={5} />
            <line x1={LX - 30} y1={L.bottom + 40} x2={LX - 30} y2={L.bottom + 100} stroke={C.slate} strokeWidth={5} />
            <line x1={LX + L.w + 30} y1={L.bottom + 40} x2={LX + L.w + 30} y2={L.bottom + 100} stroke={C.slate} strokeWidth={5} />
          </g>
        ) : null}
      </Svg>
      <Lb at="9.20s" x={1560} y={L.top(0) + 10} s={30} c={C.text} wt={700} w={320} wrap>nothing on the chip</Lb>
      <Lb at="13.44s" x={LX + L.w + 90} y={L.bottom + 50} s={28} c={C.slate} wt={700}>a bench</Lb>
    </>
  );
};
