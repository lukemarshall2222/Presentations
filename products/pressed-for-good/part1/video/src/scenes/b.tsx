// "Documentation that runs".
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {C, FONT, H, Ring, Svg, useS, rgba, interpolate, CL} from '../kit';
import {TerminalCard, rustGeom, termGeom} from '../rustkit';
import {Fx, Lab, Illus, Question, Tick, useAfterGap} from '../motifs';
import {DocCard, PrintedDoc} from '../doccard';
import {DiscFace, Hand, PageCard, PgCode, PgHead, PgList, PgText, PgTitle, Person, Pool, REC, Sleeve, Tx, lerp, smooth, clamp01, wave, mono, dk, lt, mix, INK, INK2, PAPER, RUST, STEEL, WOOD, MUST, DOC} from '../world';
import {ADD_ONE, DT_ASSERT, DT_FAILED, DT_HEAD, DT_OK, FIN_DEV, FN_PAGE, LIB_TOP, MY_DESC} from '../code';

const DOCL = ADD_ONE.split('\n').slice(0, 10);

// ------------------------------------------------------------------ S0201 Two slashes, three slashes
export const S0201: React.FC = () => {
  const S = useS();
  const a = S.ease('words', 22), shut = smooth(S.lin('never', 26, 6)), shop = S.ease('most', 24), plate = S.sp('inside', 0, {damping: 9}), turn = smooth(S.lin('second', 30, 4)), pr = S.lin('three', 14), hands = S.ease('second', 18, -4);
  const DX = 130, DY = 250, DW = 700, DH = 690; // the studio's doorway
  const note = '// how it works', shown = Math.floor(note.length * S.lin('two', 26, 8));
  const px = DX + 258 + shown * 18.6, py = DY + 330;
  const sx = 1390, sy = 640, sz = 440, flip = Math.cos(Math.PI * turn), back = turn > 0.5, hx = 20 + 218 * Math.abs(flip), bob = 5 * Math.sin(S.f / 22) * hands;
  return (<>
    <Svg>
      {/* the studio, through its doorway */}
      <svg x={DX} y={DY} width={DW} height={DH} viewBox={`0 0 ${DW} ${DH}`}>
        <rect width={DW} height={DH} fill="#3a3340" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 64},0 v300 l32,-18 l32,18 v-300 Z`} fill={i % 2 ? '#2f2935' : '#352f3c'} />)}
        <Pool x={350} y={260} rx={460} ry={380} o={0.7} c="#ffcf87" />
        <rect y={556} width={DW} height={134} fill="#6b4630" /><rect y={556} width={DW} height={12} fill="#8f6244" /><rect y={568} width={DW} height={10} fill="#000" opacity={0.25} />
        {/* the mixing desk behind */}
        <path d="M30,556 L58,456 L230,456 L230,556 Z" fill="#22252d" />{[0, 1, 2, 3, 4].map(i => <g key={i}><line x1={78 + i * 32} x2={72 + i * 32} y1={474} y2={540} stroke="#000" strokeWidth={5} /><rect x={66 + i * 32} y={486 + (i * 17) % 36} width={18} height={10} rx={2} fill={i % 2 ? MUST : '#d5d9e2'} /></g>)}
        {/* the tape box */}
        <g transform="translate(250,236)"><rect x={10} y={14} width={390} height={310} fill="#000" opacity={0.35} /><rect width={390} height={320} rx={5} fill="#cfc3a3" /><rect width={34} height={320} rx={5} fill="#a3483a" /><rect x={34} width={4} height={320} fill="#000" opacity={0.18} />
          <path d="M60,200 H366 M60,236 H366 M60,272 H366" stroke="#9c8f6c" strokeWidth={2} /><Tx x={64} y={50} s={26} c="#a3483a" a="start">MASTER TAPE</Tx><Tx x={64} y={84} s={28} c={INK} a="start" m>src/lib.rs</Tx><circle cx={332} cy={62} r={28} fill="none" stroke="#a3483a" strokeWidth={5} /><circle cx={332} cy={62} r={9} fill="#a3483a" />
          <text x={58} y={160} fontFamily={mono} fontSize={31} fontStyle="italic" fontWeight={500} fill="#4d5563" style={{whiteSpace: 'pre'}}>{note.slice(0, shown)}</text></g>
        {S.on('two') && S.f < S.at('two', 46) ? <g transform={`translate(${px - DX + 50},${py - DY + 62}) rotate(38)`}><path d="M0,0 L-9,-26 L9,-26 Z" fill="#e3c9a0" /><path d="M0,0 L-3,-9 L3,-9 Z" fill="#333" /><rect x={-9} y={-176} width={18} height={150} fill={MUST} /><rect x={3} y={-176} width={6} height={150} fill="#000" opacity={0.15} /><rect x={-9} y={-196} width={18} height={20} fill="#d88a8a" /></g> : null}
      </svg>
      {/* the door, hinged on the left */}
      {shut > 0 ? (() => { const w = DW * Math.sin(shut * Math.PI / 2), lean = 46 * (1 - shut); return <g>
        <path d={`M${DX},${DY} L${DX + w},${DY - lean} L${DX + w},${DY + DH + lean} L${DX},${DY + DH} Z`} fill={mix('#1f3f3c', '#2f5f5a', shut)} />
        <g transform={`translate(${DX},${DY}) scale(${w / DW},1)`} opacity={shut}><rect x={60} y={60} width={580} height={250} rx={8} fill="none" stroke="#244b47" strokeWidth={12} /><rect x={60} y={380} width={580} height={250} rx={8} fill="none" stroke="#244b47" strokeWidth={12} /><rect x={62} y={62} width={576} height={6} fill="#fff" opacity={0.08} />
          <circle cx={650} cy={350} r={19} fill="#cfa153" /><circle cx={645} cy={345} r={7} fill="#fff" opacity={0.5} /></g></g>; })() : null}
      {S.on('inside') ? <g transform={`translate(${DX + 350},${DY + 180}) scale(${plate})`}><rect x={-190} y={-54} width={380} height={108} rx={12} fill="#efe7d2" /><rect x={-190} y={-54} width={380} height={108} rx={12} fill="none" stroke="#a3483a" strokeWidth={6} /><Tx x={0} y={-6} s={34} c="#a3483a" w={800}>STUDIO</Tx><Tx x={0} y={34} s={28} c={INK}>how it works inside</Tx></g> : null}
      <path d={`M${DX - 26},${DY + DH} V${DY - 26} H${DX + DW + 26} V${DY + DH}`} fill="none" stroke="#7a5238" strokeWidth={28} /><path d={`M${DX - 38},${DY + DH} V${DY - 38} H${DX + DW + 38}`} fill="none" stroke="#fff" strokeOpacity={0.13} strokeWidth={4} />
      {/* the shop */}
      <g opacity={a * lerp(0.32, 1, shop)}>
        <rect x={960} y={220} width={860} height={720} rx={12} fill="#33404a" /><rect x={960} y={220} width={860} height={720} rx={12} fill="#000" opacity={0.2} /><Pool x={1390} y={500} rx={560} ry={430} o={0.8 * shop} c="#ffe0b0" />
        {[0, 1].map(r => <g key={r}><rect x={1000} y={404 + r * 232} width={780} height={14} fill={WOOD} /><rect x={1000} y={418 + r * 232} width={780} height={8} fill="#000" opacity={0.3} />{Array.from({length: 5}, (_, i) => <rect key={i} x={1012 + i * 156} y={264 + r * 232} width={138} height={140} fill={['#8f4b3a', '#3d5d7d', '#9b7a35', '#41705f', '#6d4a7d'][(i + r * 2) % 5]} opacity={0.5} />)}</g>)}
        <rect x={960} y={872} width={860} height={68} fill="#7a4f31" /><rect x={960} y={872} width={860} height={8} fill="#fff" opacity={0.15} />
      </g>
      {shop > 0 ? <g transform={`translate(0,${lerp(40, 0, shop) + bob})`} opacity={shop}>
        {hands > 0 ? <><Hand x={sx - hx} y={sy + 40 + (1 - hands) * 420} rot={14} pose="grip" sleeve="#7a5a86" thumb="none" s={1.15} /><Hand x={sx + hx} y={sy + 40 + (1 - hands) * 420} rot={-14} pose="grip" sleeve="#7a5a86" flip thumb="none" s={1.15} /></> : null}
        <g transform={`translate(${sx},${sy}) scale(${Math.max(0.02, Math.abs(flip))},1) translate(${-sz / 2},${-sz / 2})`}>
          {back ? <g><rect x={6} y={9} width={sz} height={sz} fill="#000" opacity={0.35} /><rect width={sz} height={sz} fill={PAPER} /><rect x={sz - 16} width={16} height={sz} fill="#000" opacity={0.14} /><rect x={28} y={28} width={sz - 72} height={10} fill={REC.mc.bg} />
            <text x={34} y={104} fontFamily={mono} fontSize={35} fontWeight={700} fill={INK} style={{whiteSpace: 'pre'}}>{'/// how to use it'.slice(0, Math.floor(17 * pr))}</text>
            {[0, 1, 2, 3, 4].map(i => <rect key={i} x={34} y={150 + i * 34} width={[330, 300, 350, 240, 310][i]} height={9} fill={INK2} opacity={0.28} />)}<rect x={34} y={340} width={110} height={64} fill={REC.mc.bg} /><Tx x={89} y={386} s={40} c="#f5ead0" w={800}>+1</Tx></g> : <Sleeve x={0} y={0} size={sz} rec="mc" />}
        </g>
        {hands > 0 ? <><Hand x={sx - hx} y={sy + 40 + (1 - hands) * 420} rot={14} pose="grip" sleeve="#7a5a86" thumb="only" s={1.15} flip /><Hand x={sx + hx} y={sy + 40 + (1 - hands) * 420} rot={-14} pose="grip" sleeve="#7a5a86" thumb="only" s={1.15} /></> : null}
      </g> : null}
    </Svg>
    <H at="words">Two kinds of comment</H>
    <div style={{position: 'absolute', inset: 0, opacity: 1 - a, background: C.bg, pointerEvents: 'none'}} />
  </>);
};

// ------------------------------------------------------------------ S0202 The comment
export const S0202: React.FC = () => {
  const S = useS();
  const s = 25, CX = 90, CY = 244, g = rustGeom(CX, CY, s, 'src/lib.rs');
  const md = S.ease('md', 22), fall = S.lin('md', 34, 44), head = S.ease('hash', 22, 6), code = S.ease('ticks', 22, 6), prog = S.ease('prog', 14), call = S.ease('calls', 10), chk = S.ease('check', 10);
  const BX = 900, BW = 900, BY = g.lineTop(0) - 66, BH = 822 - BY, grain = S.ease('md', 40, 14);
  const on = DOCL.map((_, i) => i === 6 ? call : i === 8 ? chk : undefined);
  return (<>
    <H at="above">Write it for the person calling</H>
    <DocCard x={CX} y={CY} s={s} at="above" d={6} title="src/lib.rs" code={ADD_ONE} w={700}
      hl={[{line: 10, at: 'fn', from: 0, to: 31, out: 'md', color: C.blue}, {line: 11, at: 'fn', from: 0, to: 31, out: 'md', color: C.blue}, {line: 12, at: 'fn', from: 0, to: 31, out: 'md', color: C.blue}, {line: 2, at: 'hash', from: 4, to: 14, out: 'ticks'}, {line: 4, at: 'ticks', from: 4, to: 7, out: 'prog'}, {line: 9, at: 'ticks', from: 4, to: 7, out: 'prog'},
        {line: 6, at: 'calls', from: 4, to: 40}, {line: 8, at: 'check', from: 4, to: 26}]} />
    {S.on('md') ? <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${(1 - md) * 1000}px)`}}>
      <div style={{position: 'absolute', left: BX + 10, top: BY + 14, width: BW, height: BH, background: 'rgba(0,0,0,.4)', borderRadius: 4}} />
      {/* the wrapper must stay on the frame, so the grain only comes once the sleeve has landed */}
      {md < 0.995 ? <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, background: PAPER}} /> :
        <Fx x={BX} y={BY} w={BW} h={BH} effects={[paper({amount: 0.55 * grain, colorFront: '#e3d8ba', colorBack: '#f7f0dd', contrast: 0.35, roughness: 0.5, fiber: 0.45, crumples: 0.12, folds: 0.25, foldCount: 3, drops: 0.15, scale: 0.8, seed: 12})]}><div style={{position: 'absolute', inset: 0, background: PAPER}} /></Fx>}
      <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: 22, background: RUST}} /><div style={{position: 'absolute', left: BX + BW - 16, top: BY, width: 16, height: BH, background: 'rgba(0,0,0,.12)'}} />
      <div style={{position: 'absolute', left: BX + 70, top: g.lineTop(0)}}><PrintedDoc lines={DOCL} lh={g.lh} s={s} w={730} fall={fall} head={head} code={code} show={S.lin('md', 26, 14)} on={on} /></div>
      {prog > 0 ? <div style={{position: 'absolute', left: BX + 50, top: g.lineTop(5) - 14, width: 8, height: (4 * g.lh + 28) * prog, background: C.gold, borderRadius: 4}} /> : null}
    </div> : null}
    <Lab x={CX + 6} y={850} s={26} o={S.ease('above', 14, 20)}>what you type</Lab>
    <Lab x={BX} y={850} s={26} o={md}>what it means</Lab>
  </>);
};

// ------------------------------------------------------------------ S0203 cargo doc
const PW = 860;
const FnPage: React.FC<{hi?: number[]}> = ({hi = [0, 0, 0, 0]}) => {
  const box = (i: number, ch: React.ReactNode) => <div style={{position: 'relative'}}><div style={{position: 'absolute', inset: -9, borderRadius: 10, border: `4px solid ${RUST}`, opacity: hi[i]}} />{ch}</div>;
  return <div style={{position: 'absolute', left: 36, right: 36, top: 24, display: 'flex', flexDirection: 'column', gap: 27}}>
    {box(0, <PgTitle t={FN_PAGE.title} s={48} />)}{box(1, <PgCode lines={[FN_PAGE.sig]} s={26} />)}{box(2, <PgText s={29}>{FN_PAGE.sent}</PgText>)}{box(3, <><PgHead t={FN_PAGE.head} s={34} /><div style={{height: 14}} /><PgCode lines={FN_PAGE.code} s={26} /></>)}</div>;
};
export const S0203: React.FC = () => {
  const S = useS();
  const PX = 940, PY = 288, PH = 560;
  // the flat sheet: a centre panel and four flaps; each flap folds over its crease and lands as its part of the page
  const T0 = S.at('web'), fold = (i: number) => smooth(clamp01((S.f - T0 - 4 - i * 15) / 20)), stand = smooth(clamp01((S.f - T0 - 8) / 70)), done = S.f >= T0 + 84;
  const bands = [{t: 18, h: 72, n: 'name'}, {t: 100, h: 78, n: 'signature'}, {t: 192, h: 60, n: 'sentence'}, {t: 262, h: 268, n: 'example'}];
  const every = S.sp('every', 0, {damping: 16}), std = S.sp('std', 0, {damping: 14});
  const cards = [<PgTitle key={0} t={FN_PAGE.title} s={48} />, <PgCode key={1} lines={[FN_PAGE.sig]} s={26} />, <PgText key={2} s={29}>{FN_PAGE.sent}</PgText>, <div key={3}><PgHead t={FN_PAGE.head} s={34} /><div style={{height: 14}} /><PgCode lines={FN_PAGE.code} s={26} /></div>];
  const sc = lerp(0.52, 1, stand), tilt = lerp(44, 0, stand);
  const hid = 'hidden' as const;
  const flap = (i: number) => {
    const b = bands[i], p = fold(i), dir = [0, 1, 2, 3][i]; // 0 top, 1 left, 2 right, 3 bottom
    const ax = dir === 0 || dir === 3 ? 'rotateX' : 'rotateY', sg = dir === 0 ? -1 : dir === 3 ? 1 : dir === 1 ? 1 : -1;
    // unfolded, the flap lies outside the centre panel; folding turns it 180° about the shared crease
    const top = dir === 0 ? -b.h - 10 : dir === 3 ? PH + 10 : b.t, left = dir === 1 ? -(PW - 60) - 10 : dir === 2 ? PW + 10 : 30;
    const org = dir === 0 ? `50% ${b.h + 10 + (b.t + b.h) / 2 - b.h / 2 - 5 + 5}px` : dir === 3 ? '50% 0px' : dir === 1 ? `${PW - 60 + 25}px 50%` : '-25px 50%';
    const ang = lerp(0, 180, p) * sg;
    void org;
    // landing place, reached by the same turn: the hinge lies midway between the two places
    const hinge = dir === 0 ? `50% ${(b.t - top + b.h) / 2}px` : dir === 3 ? `50% ${(b.t - top + b.h) / 2}px` : dir === 1 ? `${(30 - left + PW - 60) / 2}px 50%` : `${(30 - left + PW - 60) / 2}px 50%`;
    return <div key={i} style={{position: 'absolute', left, top, width: PW - 60, height: b.h, transformStyle: 'preserve-3d', transformOrigin: hinge, transform: `${ax}(${-ang}deg)`}}>
      <div style={{position: 'absolute', inset: 0, background: '#e6dbbd', border: '2px dashed #a2946e', boxSizing: 'border-box', backfaceVisibility: hid, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 44, fontWeight: 700, color: '#8a7a50'}}>{b.n}</div>
      <div style={{position: 'absolute', inset: 0, background: '#faf8f2', backfaceVisibility: hid, transform: `${ax}(180deg) translateZ(1px)`, padding: '0 6px', boxSizing: 'border-box'}}>{cards[i]}</div>
    </div>;
  };
  const cmd = 'cargo doc' + ' --open'.slice(0, Math.floor(7 * S.lin('open', 12)));
  const hi = ['name', 'sig', 'sent', 'ex'].map((k, i, A) => S.ease(k, 8) * (1 - (i < 3 ? S.lin(A[i + 1], 8) : S.lin('std', 10))));
  const back = (i: number, url: string, up: number) => <PageCard key={i} x={PX + 34 * i} y={PY - 52 * i + (1 - up) * 160} w={PW} h={PH - 40} url={url} o={Math.min(1, up * 1.5)} style={{filter: `brightness(${1 - 0.1 * i})`}} />;
  return (<>
    <H at="doc"><span style={{fontFamily: mono}}>cargo doc</span></H>
    <TerminalCard x={100} y={290} s={32} w={660} at="doc" d={4} cmd="" rows={1} lines={[]}>
      <div style={{position: 'absolute', left: 32, top: 68, height: 48, lineHeight: '48px', fontFamily: mono, fontSize: 32, whiteSpace: 'pre', color: '#e6e2d8'}}><span style={{color: C.green}}>$ </span>{cmd.slice(0, S.on('open') ? 99 : Math.floor(9 * S.lin('doc', 18, 10)))}</div>
    </TerminalCard>
    <Lab x={108} y={446} s={30} o={S.ease('web', 14, 40)}>pages in <span style={{fontFamily: mono, color: C.text}}>target/doc</span></Lab>
    <Lab x={108} y={500} s={30} o={S.ease('every', 14)}>one for everything you depend on, too</Lab>
    {S.on('std') ? <Lab x={108} y={612} s={34} w={640} c={C.text} o={S.ease('std', 14)}>Rust's own documentation<br /><span style={{color: C.dim, fontSize: 30}}>is made by the same tool</span></Lab> : null}
    {S.on('every') ? <>{back(2, 'target/doc/…/index.html', S.sp('every', 14) * (1 - S.lin('std', 8)))}{S.on('std', 4) ? <PageCard x={PX + 68} y={PY - 104 + (1 - std) * 90} w={PW} h={PH - 40} url="doc.rust-lang.org/std" o={Math.min(1, std * 1.6)} /> : null}{back(1, 'target/doc/…/index.html', every)}</> : null}
    {done ? <PageCard x={PX} y={PY} w={PW} h={PH} url="target/doc/my_crate/fn.add_one.html"><FnPage hi={hi} /></PageCard> : S.on('doc', 10) ? (
      <div style={{position: 'absolute', left: PX, top: PY + 50, width: PW, height: PH, perspective: 2600, perspectiveOrigin: '50% 30%', opacity: S.ease('doc', 14, 10)}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translate3d(${lerp(-400, 0, stand)}px,${lerp(40, 0, stand)}px,0) scale(${sc}) rotateX(${tilt}deg)`}}>
          <div style={{position: 'absolute', left: 0, top: -50, width: PW, height: PH + 50, background: '#faf8f2', borderRadius: lerp(2, 14, stand), boxShadow: '0 22px 54px rgba(0,0,0,.45)'}} />
          <div style={{position: 'absolute', left: 0, top: -50, width: PW, height: 50, background: '#d9d4c6', opacity: stand}} />
          {bands.map((b, i) => <div key={i} style={{position: 'absolute', left: 30, top: b.t, width: PW - 60, height: b.h, border: '2px dashed #c9bf9f', boxSizing: 'border-box', opacity: 1 - fold(i)}} />)}
          {bands.map((_, i) => flap(i))}
        </div>
      </div>) : null}
  </>);
};

// ------------------------------------------------------------------ S0204 What people look for
const HEADS = [
  {k: 'ex', h: 'Examples', f: 'add_one', d: 'how to use it'},
  {k: 'panics', h: 'Panics', f: 'Vec::remove', d: 'when this function stops the program'},
  {k: 'errors', h: 'Errors', f: 'File::open', d: 'what can go wrong, if it returns a Result'},
  {k: 'safety', h: 'Safety', f: 'String::from_utf8_unchecked', d: "what the caller must guarantee, if it's unsafe"},
];
export const S0204: React.FC = () => {
  const S = useS();
  const X = lerp(400, 100, smooth(S.lin('most', 22, -24))), Y = 252, W = 1120, RH = 150;
  const close = smooth(S.lin('most', 26, 40)), list = S.ease('list', 16), in0 = S.ease('four', 22);
  const mark = (i: number) => S.lin('most', 7, 2 + i * 9);
  const tops: number[] = []; const RH0 = RH + 170 * close; let t = 96; HEADS.forEach((_, i) => { tops.push(t); t += i === 0 ? RH0 + 12 : (RH + 12) * (1 - close); });
  const pen = S.on('most', -8) && S.f < S.at('most', 46) ? clamp01((S.f - S.at('most')) / 36) : -1;
  const back = S.ease('most', 14);
  return (<>
    <H at="four">Four headings to look for</H>
    <div style={{position: 'absolute', left: X, top: Y + (1 - in0) * 60, width: W, height: t + 12, background: PAPER, opacity: in0, boxShadow: '0 20px 50px rgba(0,0,0,.45)', borderRadius: 4}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 14, background: RUST}} />
      <div style={{position: 'absolute', left: 40, top: 32, fontFamily: mono, fontSize: 36, fontWeight: 700, color: INK, opacity: back}}>add_one</div>
      <div style={{position: 'absolute', left: 40, top: 40, fontFamily: FONT, fontSize: 26, fontWeight: 700, letterSpacing: 4, color: INK2, opacity: 1 - back}}>PROOF</div>
      {HEADS.map((q, i) => { const gone = i ? close : 0, p = S.on(q.k) ? S.sp(q.k, 0, {damping: 13}) : 0, h = i ? RH * (1 - gone) : RH0; return gone > 0.98 ? null : (
        <div key={q.k} style={{position: 'absolute', left: 40, top: tops[i], width: W - 80, height: h, border: `3px solid #9c8f6c`, boxSizing: 'border-box', overflow: 'hidden', background: p > 0 ? '#f7f1de' : 'transparent'}}>
          {[0, 1, 2].map(j => <div key={j} style={{position: 'absolute', left: 24, right: 24, top: 44 + j * 36, height: 2, background: '#c9bd98', opacity: 1 - Math.min(1, p)}} />)}
          {p > 0 ? <><div style={{position: 'absolute', left: 28, top: 14 + (1 - p) * -80, fontFamily: FONT, fontSize: 48, fontWeight: 800, color: INK}}>{q.h}</div>
            <div style={{position: 'absolute', left: 28, top: 84, fontFamily: FONT, fontSize: 29, fontWeight: 500, color: INK2, opacity: S.ease(q.k, 12, 8)}}>{q.d}</div>
            <div style={{position: 'absolute', right: 26, top: 24, fontFamily: mono, fontSize: 29, fontWeight: 700, color: '#2f5fa8', opacity: S.ease(q.k, 12, 16) * (i ? 1 : 1 - back)}}>{q.f}</div>
            {i === 0 && close > 0 ? <div style={{position: 'absolute', left: 28, right: 28, top: 140, height: 150, background: '#d6c9a6', borderRadius: 8, padding: '14px 20px', boxSizing: 'border-box', fontFamily: mono, fontSize: 27, fontWeight: 600, lineHeight: 1.5, color: INK, whiteSpace: 'pre', opacity: close}}>{FN_PAGE.code.join('\n')}</div> : null}</> : null}
        </div>); })}
    </div>
    <Svg>
      {/* the editor's pencil marks, in the margin */}
      {HEADS.map((q, i) => { const m = mark(i), y = Y + tops[i] + RH / 2; if (m <= 0 || (i && close > 0.05)) return null; return i === 0
        ? <path key={q.k} d={`M${X + W + 26},${y} l20,24 l38,-56`} fill="none" stroke={C.blue} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="110 110" strokeDashoffset={110 * (1 - m)} />
        : <path key={q.k} d={`M${X + W + 30},${y} h46`} stroke={C.blue} strokeWidth={9} strokeLinecap="round" strokeDasharray="60 60" strokeDashoffset={60 * (1 - m)} />; })}
      {pen >= 0 ? <g transform={`translate(${X + W + 76 + 6 * Math.sin(S.f * 0.9)},${Y + 96 + RH / 2 + pen * 3 * (RH + 12)}) rotate(38)`}><path d="M0,0 L-11,-32 L11,-32 Z" fill="#e3c9a0" /><path d="M0,0 L-4,-12 L4,-12 Z" fill={C.blue} /><rect x={-11} y={-230} width={22} height={198} fill={C.blue} /><rect x={4} y={-230} width={7} height={198} fill="#000" opacity={0.18} /></g> : null}
    </Svg>
    {list > 0 ? <div style={{position: 'absolute', left: 1400, top: 300, width: 420, opacity: list, transform: `translateX(${(1 - list) * 60}px)`, background: rgba(C.blue, 0.1), border: `2.5px solid ${rgba(C.blue, 0.6)}`, borderRadius: 18, padding: '22px 30px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, marginBottom: 10}}>the checklist</div>
      {HEADS.map((q, i) => <div key={q.k} style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT, fontSize: 38, fontWeight: 700, lineHeight: 1.6, color: i ? C.dim : C.text}}><span style={{color: C.blue, width: 34, textAlign: 'center'}}>{i ? '–' : '✓'}</span>{q.h}</div>)}
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0205 Your examples are tests
export const S0205: React.FC = () => {
  const S = useS();
  // the deck from above, with the printed back lying on the platter
  const PX = 90, PY = 232, PW2 = 900, PH2 = 730, BX = PX + 40, BY = PY + 45, BS = 640;
  const lh = 46, cs = 23.5, codeY = BY + 352, codeX = BX + 44, code = FN_PAGE.code;
  const bad = S.ease('works', 12) * (1 - S.lin('runs', 12));
  const swing = smooth(S.lin('runs', 34, 4)), down = S.ease('test', 12, 4);
  const t0 = S.at('comp'), t1 = S.at('here', -4), q = clamp01((S.f - t0) / (t1 - t0)) * 3, row = Math.min(2, Math.floor(q)), fr = q >= 3 ? 1 : q - row, lift = S.ease('here', 14);
  const len = (i: number) => code[i].length * cs * 0.6;
  const park = [PX + 770, PY + 560], nx0 = codeX, start = [nx0, codeY + lh * 0.5];
  let tip = [lerp(park[0], start[0], swing), lerp(park[1], start[1], swing)];
  if (S.on('comp')) tip = [codeX + len(row) * fr, codeY + lh * (row + 0.5)];
  if (S.on('here')) tip = [lerp(codeX + len(2), park[0], smooth(S.lin('here', 26, 8))), lerp(codeY + lh * 2.5, park[1], smooth(S.lin('here', 26, 8)))];
  const up = S.on('comp') ? lift : 1 - down * (S.on('test') ? 1 : 0), piv = [PX + PW2 - 78, PY + 92], ang = Math.atan2(tip[1] - piv[1], tip[0] - piv[0]) * 180 / Math.PI;
  const TX = 1040, TY = 250, ts = 26, tg = termGeom(TX, TY, ts), ex = {x: 1150, y: 620, s: 28}, eg = rustGeom(ex.x, ex.y, ex.s, 'src/lib.rs');
  const okc = S.on('ok') ? C.green : C.text, five = S.ease('five', 12);
  return (<>
    <H at="nothing">Your examples are tests</H>
    <Svg>
      <rect x={PX + 8} y={PY + 12} width={PW2} height={PH2} rx={20} fill="#000" opacity={0.4} /><rect x={PX} y={PY} width={PW2} height={PH2} rx={20} fill={WOOD} /><rect x={PX + 12} y={PY + 12} width={PW2 - 24} height={PH2 - 24} rx={12} fill="#343842" /><rect x={PX + 12} y={PY + 12} width={PW2 - 24} height={5} rx={2} fill="#fff" opacity={0.15} />
      <circle cx={BX + BS / 2} cy={BY + BS / 2} r={BS / 2 + 10} fill="#23262d" stroke={STEEL} strokeWidth={4} />
      <rect x={BX + 8} y={BY + 10} width={BS} height={BS} fill="#000" opacity={0.35} /><rect x={BX} y={BY} width={BS} height={BS} fill={PAPER} /><rect x={BX} y={BY} width={BS} height={16} fill={RUST} /><rect x={BX + BS - 14} y={BY} width={14} height={BS} fill="#000" opacity={0.12} />
      <circle cx={PX + PW2 - 84} cy={PY + PH2 - 74} r={30} fill="#cfa153" /><rect x={PX + PW2 - 87} y={PY + PH2 - 100} width={6} height={26} fill="#3a2a12" />
    </Svg>
    <div style={{position: 'absolute', left: BX + 44, top: BY + 50, fontFamily: mono, fontSize: 44, fontWeight: 700, color: INK}}>add_one</div>
    <div style={{position: 'absolute', left: BX + 44, top: BY + 130, fontFamily: FONT, fontSize: 32, fontWeight: 500, color: INK}}>{FN_PAGE.sent}</div>
    <div style={{position: 'absolute', left: BX + 44, top: BY + 244, fontFamily: FONT, fontSize: 46, fontWeight: 800, color: INK}}>{FN_PAGE.head}</div>
    <div style={{position: 'absolute', left: codeX - 18, top: codeY - 16, width: BS - 66, height: 3 * lh + 32, background: mix('#d6c9a6', '#e0a08e', bad), borderRadius: 8}} />
    {code.map((l, i) => { const played = S.on('comp') ? clamp01((q - i) * 1) : 0, live = S.on('comp') && !S.on('here') && row === i ? 1 : 0; return <div key={i} style={{position: 'absolute', left: codeX, top: codeY + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: cs, fontWeight: 600, color: INK, whiteSpace: 'pre'}}>
      <div style={{position: 'absolute', left: -8, top: 4, height: lh - 8, width: (len(i) + 16) * played, background: rgba(MUST, live ? 0.75 : 0.4), borderRadius: 5}} /><span style={{position: 'relative'}}>{l}</span></div>; })}
    {bad > 0 ? <div style={{position: 'absolute', left: BX + BS - 190, top: codeY - 62, opacity: bad, transform: 'rotate(-6deg)', border: '4px solid #a33b34', color: '#a33b34', borderRadius: 8, padding: '2px 12px', fontFamily: FONT, fontSize: 27, fontWeight: 800, background: PAPER}}>out of date?</div> : null}
    <Svg>
      <circle cx={piv[0] + 5} cy={piv[1] + 10} r={50} fill="#000" opacity={0.35} /><circle cx={piv[0]} cy={piv[1]} r={48} fill="#4b5260" /><circle cx={piv[0]} cy={piv[1]} r={28} fill={STEEL} />
      {/* shadow grows as the arm lifts */}
      <line x1={piv[0] + 14 * up} y1={piv[1] + 26 * up} x2={tip[0] + 26 * up} y2={tip[1] - 34 + 46 * up} stroke="#000" strokeOpacity={0.3} strokeWidth={13} strokeLinecap="round" />
      <g transform={`translate(0,${-14 * up})`}><line x1={piv[0]} y1={piv[1]} x2={lerp(tip[0], piv[0], 0.07)} y2={lerp(tip[1], piv[1], 0.07)} stroke="#d5d9e2" strokeWidth={14} strokeLinecap="round" /><line x1={piv[0]} y1={piv[1]} x2={piv[0] + (piv[0] - tip[0]) * 0.1} y2={piv[1] + (piv[1] - tip[1]) * 0.1} stroke={STEEL} strokeWidth={34} strokeLinecap="round" />
        <g transform={`translate(${tip[0]},${tip[1]}) rotate(${ang})`}><rect x={-58} y={-17} width={60} height={34} rx={7} fill={RUST} /><rect x={-58} y={-17} width={60} height={10} rx={5} fill="#fff" opacity={0.25} /><path d="M2,-5 L16,0 L2,5 Z" fill="#f3efe6" stroke={INK} strokeWidth={1.5} /></g></g>
    </Svg>
    <TerminalCard x={TX} y={TY} s={ts} w={800} at="test" d={-10} cmdAt={S.at('test', -4)} cmd="cargo test" rows={4} lines={[{t: '...', at: 'here', c: C.dim}, {t: DT_HEAD, at: 'here', d: 22}, {t: DT_OK.slice(0, -2), at: 'here', d: 46}]}>
      {S.on('here', 46) ? <div style={{position: 'absolute', left: tg.colX(DT_OK.length - 2) - TX, top: tg.lineTop(3) - TY, lineHeight: `${tg.lh}px`, fontFamily: mono, fontSize: ts, fontWeight: 700, color: okc}}>ok</div> : null}
    </TerminalCard>
    {S.on('test') ? <Illus x={1690} y={258} t="trimmed" /> : null}
    {S.on('five', -30) ? <><DocCard x={ex.x} y={ex.y} s={ex.s} w={560} at="five" d={-30} title="src/lib.rs" code={DOCL.slice(2, 7).map((l, i) => `${i + 3}  ${l}`).join('\n').replace('my_crate::add_one(arg);', '…')} own={(l, i) => { const m = /^(\d)  (\/\/\/)(.*)$/.exec(l); return m ? <><span style={{color: i === 2 ? C.gold : '#5d6472'}}>{m[1]}  </span><span style={{color: '#c3ae78'}}>{m[2]}</span><span style={{color: DOC}}>{m[3]}</span></> : undefined; }} hl={[{line: 2, at: 'five', from: 0, to: 10}]} /></> : null}
    {five > 0 ? <Svg><path d={`M${tg.colX(30)},${tg.lineTop(3) + tg.lh - 4} V${ex.y - 44} H${ex.x - 40} V${eg.lineY(2)} H${eg.colX(0) - 12}`} fill="none" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" strokeDasharray="1500 1500" strokeDashoffset={1500 * (1 - S.lin('five', 16))} /><rect x={tg.colX(27) - 4} y={tg.lineTop(3) + 2} width={6 * tg.cw + 8} height={tg.lh - 4} rx={6} fill="none" stroke={C.gold} strokeWidth={3} opacity={five} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0206 Off by one (pause)
export const S0206: React.FC = () => {
  const S = useS(), after = useAfterGap();
  const s = 25, CX = 80, CY = 236, g = rustGeom(CX, CY, s, 'src/lib.rs');
  const rub = S.lin('body', 24, 22), wr = S.lin('two', 8, 18), scrub = rub > 0 && rub < 1;
  // the two traces: the same for most of the way, apart at the last step
  const X0 = 880, X1 = 1640, Y0 = 560, p = 0.8 * S.lin('isnt', S.at('six') - S.at('isnt')), p6 = p + 0.2 * S.lin('six', 14), p7 = p + 0.2 * S.lin('seven', 14, -4), part = (u: number) => smooth((u - 0.8) / 0.12), gap = 62;
  const f = (sign: number) => (u: number) => (u > (sign > 0 ? p6 : p7) ? NaN : wave(u * 17 + 2) * 0.62 * (1 - 0.75 * part(u)) + sign * (0.0 + part(u)));
  const line = (sign: number, off: number) => { let d = ''; for (let i = 0; i <= 190; i++) { const u = i / 190, v = f(sign)(u); if (Number.isNaN(v)) break; d += `${i ? 'L' : 'M'}${(X0 + (X1 - X0) * u).toFixed(1)},${(Y0 + off * (1 - part(u)) - v * gap).toFixed(1)}`; } return d; };
  const red = S.ease('seven', 14);
  return (<>
    <H at="body">Off by one</H>
    <DocCard x={CX} y={CY} s={s} w={690} at="body" title="src/lib.rs" code={ADD_ONE} hl={[{line: 0, at: 'forgets', from: 0, to: 33, out: 'q'}, {line: 8, at: 'six', from: 4, to: 26}, {line: 11, at: 'seven', from: 4, to: 9, color: C.red}]}
      own={(l, i) => i === 11 ? <>{'    '}<span>x</span><span style={{color: '#cfd3dc'}}> + </span><span style={{position: 'relative', color: wr > 0 ? C.red : C.gold, fontWeight: wr > 0 ? 700 : 400}}><span style={{opacity: wr > 0 ? wr : 1 - rub}}>{wr > 0 ? '2' : '1'}</span></span></> : undefined} />
    <Svg>{scrub ? <g transform={`translate(${g.colX(8.5) + 12 * Math.sin(S.f * 1.3)},${g.lineY(11)}) rotate(-28)`}><rect x={-14} y={-92} width={34} height={96} rx={7} fill="#d88a8a" /><rect x={-14} y={-92} width={34} height={56} rx={5} fill="#5f86c4" /><rect x={-14} y={-92} width={9} height={96} rx={4} fill="#fff" opacity={0.2} /></g> : null}
      {rub > 0 && S.f < S.at('body', 70) ? [0, 1, 2, 3, 4].map(i => { const t = clamp01((S.f - S.at('body', 28 + i * 3)) / 26); return t > 0 && t < 1 ? <ellipse key={i} cx={g.colX(8.5) + (i - 2) * 13 * (0.4 + t)} cy={g.lineY(11) + 60 * t * t + 8} rx={4} ry={2.6} fill="#d88a8a" opacity={1 - t} /> : null; }) : null}</Svg>
    <Lab x={CX + 250} y={g.lineTop(11) + 6} s={24} c={C.red} o={S.ease('two', 12, 26)}>changed</Lab>
    {S.on('forgets') ? <Lab x={CX + 470} y={g.lineTop(2) + 6} s={24} c={C.gold} o={S.ease('forgets', 12) * (1 - S.lin('q', 12))}>not changed</Lab> : null}
    <TerminalCard x={830} y={226} s={22} w={1010} at="happy" d={-2} cmdAt={S.at('happy', -2)} cmd="cargo build" lines={[{t: FIN_DEV.replace('0.26s', '0.21s'), at: 'happy', d: 26}]} />
    {after > 0 && S.on('isnt') ? <Svg>
      <line x1={X0} x2={X0} y1={Y0 - 90} y2={Y0 + 90} stroke={C.line} strokeWidth={4} />
      {red > 0 ? <path d={`M${X0 + 760 * 0.83},${Y0} L${X1 - 40},${Y0 - gap} L${X1},${Y0 - gap} L${X1},${Y0 + gap} L${X1 - 40},${Y0 + gap} Z`} fill={C.red} opacity={0.32 * red} /> : null}
      <path d={line(1, -5)} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" /><path d={line(-1, 5)} fill="none" stroke={C.blue} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
    </Svg> : null}
    {S.on('isnt') ? <><Lab x={X0 + 20} y={Y0 - 118} s={25} c={C.gold} o={S.ease('isnt', 12)}>your example</Lab><Lab x={X0 + 20} y={Y0 + 76} s={25} c={C.blue} o={S.ease('isnt', 12)}>the function</Lab></> : null}
    {S.on('six') ? <Lab x={X1 + 30} y={Y0 - gap - 42} s={62} mono c={C.gold} o={S.ease('six', 8, 4)}>6</Lab> : null}{S.on('seven') ? <Lab x={X1 + 30} y={Y0 + gap - 36} s={62} mono c={C.blue} o={S.ease('seven', 8)}>7</Lab> : null}
    <TerminalCard x={830} y={696} s={23} w={1010} at="seven" d={6} cmdAt={S.at('seven', 2)} cmd="cargo test" lines={[{t: DT_FAILED.slice(0, -6), at: 'seven', d: 26}, ...DT_ASSERT.split('\n').map((t, i) => ({t, at: 'seven', d: 36 + i * 6, c: C.red}))]}>
      {S.on('seven', 26) ? <div style={{position: 'absolute', left: termGeom(0, 0, 23).colX(DT_FAILED.length - 6), top: termGeom(0, 0, 23).lineTop(1), lineHeight: `${23 * 1.5}px`, fontFamily: mono, fontSize: 23, fontWeight: 700, color: C.red}}>FAILED</div> : null}
    </TerminalCard>
    {S.on('seven', 20) ? <Illus x={1668} y={704} t="trimmed" /> : null}
    {S.on('q') && !S.on('happy') ? <Question at="q" x={880} y={300} w={900}>Does <span style={{fontFamily: mono, color: C.blue}}>cargo build</span> notice?<br /><span style={{opacity: S.on('q2') ? S.ease('q2', 10) : 0}}>Does <span style={{fontFamily: mono, color: C.blue}}>cargo test</span>?</span></Question> : null}
    <Ring x={1330} y={640} />
  </>);
};

// ------------------------------------------------------------------ S0207 The comment that looks outwards
export const S0207: React.FC = () => {
  const S = useS();
  const BXx = 76, W = 854, a = S.ease('more', 22), three = S.sp('three', 0, {damping: 13}), ins = S.ease('inside', 16), wr = S.lin('top', 56), cl = smooth(S.lin('whole', 34, 8)), pg = S.ease('front', 20), w1 = S.ease('what', 12), w2 = S.ease('what', 12, 52);
  const HY = 596, LH2 = 330, TH = 360; // hinge line, the lid's height when open, the tray's height
  const lid = Math.cos(cl * Math.PI), inside = lid > 0; // 1 = standing open, -1 = closed over the tray
  const L = LIB_TOP.split('\n').slice(0, 4), tot = L.join('').length, g = rustGeom(960, 236, 22, 'src/lib.rs');
  let used = 0;
  return (<>
    <H at="more">The comment that looks outwards</H>
    <div style={{position: 'absolute', inset: 0, opacity: a, transform: `translateY(${-130 * cl}px)`}}>
    <Svg>
      <ellipse cx={BXx + W / 2} cy={HY + TH + 18} rx={W / 2 + 40} ry={18} fill="#000" opacity={0.4} />
      {/* the tray, seen from a little above */}
      <path d={`M${BXx + 34},${HY} L${BXx + W - 34},${HY} L${BXx + W},${HY + TH - 46} L${BXx},${HY + TH - 46} Z`} fill="#5b2a22" /><path d={`M${BXx + 56},${HY + 16} L${BXx + W - 56},${HY + 16} L${BXx + W - 30},${HY + TH - 66} L${BXx + 30},${HY + TH - 66} Z`} fill="#2c1512" />
      <rect x={BXx} y={HY + TH - 46} width={W} height={58} rx={4} fill={REC.mc.bg} /><rect x={BXx} y={HY + TH - 46} width={W} height={7} fill="#fff" opacity={0.2} />
      {/* the record in it, with its own note above */}
      <g transform={`translate(${BXx + W / 2},${HY + 212}) scale(1,.42)`}><DiscFace x={0} y={0} r={222} rec="mc" label={<g><Tx x={0} y={10} s={27} c={INK} m>add_one</Tx></g>} /></g>
      {S.on('three') ? <g transform={`translate(0,${(1 - three) * -40})`} opacity={Math.min(1, three)}><rect x={BXx + 112} y={HY + 34} width={W - 224} height={52} rx={4} fill={PAPER} /><text x={BXx + W / 2} y={HY + 68} textAnchor="middle" fontFamily={mono} fontSize={26} fontWeight={600} fill={INK} style={{whiteSpace: 'pre'}}>{LIB_TOP.split('\n')[5]}</text>
        <path d={`M${BXx + W / 2 - 13},${HY + 94} h26 l-13,22 Z`} fill={PAPER} opacity={S.ease('three', 10, 14)} /></g> : null}
    </Svg>
    {/* the lid */}
    {inside ? <div style={{position: 'absolute', left: BXx + 34 - 10 * (1 - lid), top: HY - LH2, width: W - 68 + 20 * (1 - lid), height: LH2, transform: `scaleY(${Math.max(0.01, lid)})`, transformOrigin: '50% 100%', background: 'linear-gradient(180deg,#e9dfc4,#d8cba8)', border: `10px solid ${REC.mc.bg}`, boxSizing: 'border-box'}}>
        {ins > 0 ? <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 5px ${rgba(C.gold, ins * (1 - S.lin('top', 14)))}`}} /> : null}
        {L.map((l, i) => { const n = Math.max(0, Math.min(l.length, Math.floor(tot * wr) - used)); used += l.length; return <div key={i} style={{position: 'absolute', left: 12, top: 78 + i * 38, fontFamily: mono, fontSize: i ? 19.8 : 28, fontWeight: 600, color: INK, whiteSpace: 'pre'}}>{l.slice(0, n)}</div>; })}
      </div>
      : <div style={{position: 'absolute', left: BXx - 6, top: HY, width: W + 12, height: TH - 30, transform: `scaleY(${-lid})`, transformOrigin: '50% 0%', background: `linear-gradient(180deg,${dk(REC.mc.bg, 0.06)},${REC.mc.bg})`, borderRadius: 5, boxShadow: '0 14px 30px rgba(0,0,0,.4)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 18, border: '3px solid rgba(245,234,208,.45)'}} />
        <div style={{position: 'absolute', left: 48, top: 50, fontFamily: FONT, fontSize: 76, fontWeight: 800, color: '#f5ead0', opacity: S.ease('whole', 16, 34)}}>My Crate</div>
        <div style={{position: 'absolute', left: 50, top: 168, fontFamily: FONT, fontSize: 27.5, fontWeight: 600, color: '#f5ead0', lineHeight: 1.45, whiteSpace: 'pre', opacity: S.ease('whole', 16, 40)}}>{MY_DESC}</div>
      </div>}
    </div>
    <DocCard x={960} y={236} s={22} w={880} at="more" d={8} title="src/lib.rs" code={LIB_TOP} hl={[{line: 5, at: 'three', from: 0, to: 33, out: 'inside'}, ...[0, 1, 2, 3].map(i => ({line: i, at: 'inside', from: 0, to: 62, out: 'front', d: i * 2}))]} />
    {pg > 0 ? <PageCard x={960} y={566 + (1 - pg) * 50} w={880} h={372} url="target/doc/my_crate/index.html" o={pg}>
      <div style={{position: 'absolute', left: 32, right: 32, top: 14}}><PgTitle t="Crate my_crate" s={34} />
        <div style={{position: 'relative', marginTop: 4}}><div style={{position: 'absolute', inset: '-4px -12px', border: `4px solid ${RUST}`, borderRadius: 10, opacity: w1}} /><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: INK}}>My Crate</div><div style={{whiteSpace: 'pre'}}><PgText s={25}>{MY_DESC}</PgText></div></div>
        <div style={{position: 'relative', marginTop: 20}}><div style={{position: 'absolute', inset: '-6px -12px', border: `4px solid ${RUST}`, borderRadius: 10, opacity: w2}} /><PgHead t="Functions" s={27} /><div style={{display: 'flex', gap: 34, alignItems: 'baseline'}}><PgList items={['add_one']} s={25} /><PgText s={24}>Adds one to the number given.</PgText></div></div></div>
    </PageCard> : null}
  </>);
};
