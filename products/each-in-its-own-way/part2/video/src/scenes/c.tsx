// "Building it", second half: S0206 to S0210.
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, H, Svg, useS, rgba, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, Tick, Question, useGapDim, useAfterGap} from '../motifs';
import {Cage, cageGeo, CAGE, RuleCard, CARD_IN, Parcel, Hand, NoneFlag, AnswerGrid, Butterfly, Tx, ST, StateKey, POST_TEXT, lerp, smooth, span, mono} from '../world';
import {NOOPT_LINE, E0507_MUT, TAKE, SKIP_MAIN, SKIP_OUT, CONTENT_FULL, TRAIT_FULL, PUB_CONTENT, MAIN, UNWRAP_LINE, E0507_SHARED, SIG_NOLIFE, LIFE_ERR} from '../code';

// ------------------------------------------------------------------ S0206 Why the Option: a compartment that's never bare
const RX = 540, RY = 430, CW = 460, CH = 200;
export const S0206: React.FC = () => {
  const S = useS();
  const sx = RX + 20, cx = sx + CW / 2, floor = RY + CH - 10;
  // first try: the hand lifts the box out of a plain field; the compiler stops it, and the box goes back
  const h1in = S.ease('plain', 24), lift1 = smooth(S.lin('move', 40)), back1 = smooth(S.lin('err', 30, 16)), h1out = S.ease('err', 30, 50);
  const by1 = floor - 66 - 150 * lift1 * (1 - back1);
  const hole = S.on('move') && !S.on('err', 40) ? span(lift1 * (1 - back1), 0.2, 0.6) : 0;
  // second try: with an Option, take() leaves the flag standing
  const flagIn = S.ease('with', 24);
  const h2in = S.ease('take', 20), lift2 = smooth(S.lin('take', 34, 20)), away2 = smooth(S.lin('take', 40, 56));
  const flagUp = S.on('back') ? 1 - smooth(S.lin('back', 22, 14)) : smooth(S.lin('take', 14, 30));
  const vdrop = S.sp('back', 0, {damping: 14});
  const usingSecond = S.on('take');
  const gx = usingSecond ? lerp(cx, 260, away2) : cx;
  const gy = usingSecond ? floor - 66 - 150 * lift2 - 420 * away2 : by1;
  const handY = usingSecond ? gy - 66 : by1 - 66;
  const handO = usingSecond ? h2in * (1 - span(away2, 0.7, 1)) : h1in * (1 - h1out);
  const errDim = 1 - 0.65 * S.lin('with', 16);
  return (<>
    <H at="here" color={C.teal}>Why the Option</H>
    <Svg>
      {/* the struct as a row of two open compartments */}
      <rect x={RX} y={RY} width={2 * CW + 60} height={CH + 20} rx={14} fill="#3a3226" />
      {[0, 1].map(k => <g key={k}>
        <rect x={RX + 20 + k * (CW + 20)} y={RY + 10} width={CW} height={CH - 20} rx={8} fill="#22262a" />
        <rect x={RX + 20 + k * (CW + 20)} y={RY + 10} width={CW} height={20} rx={8} fill="#000" opacity={0.3} />
        <text x={RX + 20 + k * (CW + 20) + 16} y={RY - 14} fontFamily={mono} fontSize={28} fontWeight={700} fill={C.text}>{k ? 'content' : 'state'}</text>
      </g>)}
      <rect x={RX + CW + 60} y={RY + CH / 2 - 30} width={CW - 60} height={60} rx={6} fill="#e9e1c9" />
      <text x={RX + CW + 76} y={RY + CH / 2 + 9} fontFamily={FONT} fontSize={24} fontWeight={800} fill="#1b1a17">{POST_TEXT}</text>
      {hole > 0 ? <g opacity={hole}>
        <rect x={sx + 40} y={RY + 30} width={CW - 80} height={CH - 60} rx={30} fill="#050505" stroke={C.red} strokeWidth={5} />
        <text x={cx} y={RY + CH / 2 + 14} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.red}>empty</text>
      </g> : null}
      {flagIn > 0 ? <NoneFlag x={sx + 60} y={floor - 14} up={flagUp} o={flagIn} /> : null}
      {S.on('back') ? <Parcel x={cx + 90} y={lerp(-200, floor - 66, vdrop)} k="review" name="Pending" /> : null}
      <g opacity={usingSecond ? 1 - span(away2, 0.55, 0.9) : 1}><Parcel x={gx} y={gy} k="draft" name="Draft" /></g>
      {handO > 0 ? <Hand x={gx} y={handY} grip={usingSecond ? smooth(S.lin('take', 10, 14)) : smooth(S.lin('plain', 10, 20))} o={handO} /> : null}
      {S.on('err') && !S.on('err', 60) ? <line x1={RX - 20} x2={RX + 2 * CW + 80} y1={RY - 50} y2={RY - 50} stroke={C.red} strokeWidth={8} opacity={1 - S.lin('err', 16, 44)} /> : null}
    </Svg>
    <RustCard code={NOOPT_LINE} x={1100} y={250} s={22} at="plain" out="with" border={C.red} />
    {S.on('plain') ? <Illus x={1102} y={212} t="for example" o={S.ease('plain', 14)} /> : null}
    <RustCard code={TAKE} x={1100} y={250} s={22} at="with" d={8} hl={[{line: 0, at: 'take', color: C.teal, from: 17, to: 34}]} />
    <div style={{opacity: errDim}}>
      <CompilerMessage text={E0507_MUT} x={100} y={720} s={20} at="err" />
      {S.on('err', 12) ? <Illus x={102} y={926} t="output trimmed" o={S.ease('err', 12, 12)} /> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0207 Skipping the review (pause)
const CELLS = [['review', 'draft'], ['review', 'pub'], ['pub', 'pub']];
export const S0207: React.FC = () => {
  const S = useS();
  const dim = useGapDim(), after = useAfterGap();
  const p = [[S.ease('grid', 16), S.ease('dp', 16)], [S.ease('grid', 16, 8), S.ease('pr', 16)], [S.ease('grid', 16, 16), S.ease('dp', 16, 10)]];
  const gridO = (1 - S.ease('q', 16)) + after;
  const fing = smooth(S.lin('ans', 40, 10));
  const GX = 140, GY = 290, lw = 300, cw = 270;
  const fx = GX + lerp(40, lw + cw + cw / 2, fing), fy = GY + 60 + 112 / 2;
  return (<>
    <div style={{opacity: dim}}><H at="grid" color={C.green}>Skipping the review</H></div>
    <Svg>
      {gridO > 0.01 ? <AnswerGrid x={GX} y={GY} cw={cw} ch={112} lw={lw} cols={['request_review', 'approve']} cells={CELLS} p={p} o={Math.min(1, gridO)} ring={S.on('ans', 50) ? [0, 1] : null} ringP={S.ease('ans', 20, 50)} dimOthers={S.ease('ans', 20, 50)} /> : null}
      {S.on('ans', 10) ? <g opacity={1 - S.lin('ans', 10, 60)}><circle cx={fx} cy={fy} r={22} fill="#fff6d0" opacity={0.85} /><circle cx={fx} cy={fy} r={40} fill="#fff6d0" opacity={0.25} /></g> : null}
      {S.on('row') ? <Tx x={GX + lw + cw + cw / 2} y={GY + 60 + 112 * 3 + 60} s={30} c={ST.draft} w={700} o={S.ease('row', 14)}>"no, I'm still a draft"</Tx> : null}
      {S.on('none') ? <Tx x={GX + lw + cw + cw / 2} y={GY + 60 + 112 * 3 + 110} s={28} c={C.dim} w={700} o={S.ease('none', 14)}>no error, no panic</Tx> : null}
    </Svg>
    <div style={{opacity: S.on('q') ? 1 : 0}}>
      <RustCard code={SKIP_MAIN} x={1080} y={300} s={24} at="q" lineAt={['q', 'q', 'c3', 'what']} hl={[{line: 2, at: 'c3', color: C.gold, from: 0, to: 14}]} />
      {S.on('q') ? <Illus x={1082} y={262} t="for example" /> : null}
    </div>
    {after > 0 ? <TerminalCard x={1080} y={520} s={28} at="ans" cmd="cargo run" lines={[{t: SKIP_OUT, at: 'ans', d: 30, c: C.gold}]} /> : null}
    <Question at="q" y={780} w={1100}>A new post, some text, then straight to <span style={{fontFamily: mono, color: C.blue}}>approve()</span>. What does <span style={{fontFamily: mono, color: C.blue}}>content()</span> give you?</Question>
    <Ring x={1640} y={850} />
  </>);
};

// ------------------------------------------------------------------ S0208 Letting the state decide what shows (colorCorrection)
export const S0208: React.FC = () => {
  const S = useS();
  const KX = 120, KY = 250, KS = 0.95, gq = cageGeo(KX, KY, KS);
  const k: StateKey = S.on('pub') ? 'pub' : S.on('violet') ? 'review' : 'draft';
  const swap = S.on('pub') ? S.sp('pub') : S.on('violet') ? S.sp('violet') : 1;
  const up = smooth(S.lin('pub', 40, 14));
  const open = lerp(0.15, 1, smooth(S.lin('pub', 50, 24)));
  const W = gq.win.w, Hh = gq.win.h;
  return (<>
    <H at="now" color={C.green}>Letting the state decide</H>
    <Svg>
      <Cage x={KX} y={KY} s={KS} winDark={1} strip={<text x={CAGE.strip.x + 14} y={CAGE.strip.y + 38} fontFamily={FONT} fontSize={26} fontWeight={800} fill="#1b1a17">{POST_TEXT}</text>}>
        <g transform={`translate(0,${(1 - swap) * -200})`} opacity={Math.min(1, swap * 1.5)}><RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k={k} s={CARD_IN} lit={k === 'pub' ? 1 : -1} /></g>
      </Cage>
    </Svg>
    {/* the window is glass now: the text has been there all along, and comes up to full colour */}
    <Fx x={gq.win.x} y={gq.win.y} w={W} h={Hh} effects={[colorCorrection({exposure: lerp(-5, 0.15, up), contrast: lerp(0.9, 1.05, up), saturation: lerp(0, 1.15, up), temperature: 0.15 * up, highlights: lerp(-1, 0, up), whites: lerp(-1, 0, up), blacks: lerp(-1, 0, up)})]}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: 'radial-gradient(circle at 50% 60%, #f4dc94, #b8d996 55%, #5c8f5a)'}} />
      <svg width={W} height={Hh} style={{position: 'absolute', left: 0, top: 0}}><Butterfly x={W - 56} y={Hh / 2 + 6} s={0.24} open={open} /></svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingRight: 96, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, lineHeight: 1.12, color: '#1b1a17', textShadow: '0 0 10px rgba(255,250,230,.9)'}}>I ate a salad<br />for lunch today</div>
    </Fx>
    {up < 1 ? <div style={{position: 'absolute', left: gq.win.x, top: gq.win.y, width: W, height: Hh, borderRadius: 8, background: '#07080a', opacity: 0.9 * (1 - up)}} /> : null}
    {up < 0.5 ? <div style={{position: 'absolute', left: gq.win.x, top: gq.win.y, width: W, height: Hh, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.gold, opacity: 1 - up * 2}}>""</div> : null}
    <RustCard code={CONTENT_FULL} x={1000} y={226} s={22} at="now" hl={[{line: 1, at: 'asks', color: C.blue, from: 4, to: 46}]} />
    <RustCard code={TRAIT_FULL} x={1000} y={384} s={20} at="def" d={-20} title="trait State" hl={[{line: 4, at: 'def', color: C.gold}, {line: 5, at: 'def', color: C.gold}]} />
    <RustCard code={PUB_CONTENT} x={1000} y={732} s={20} at="pub" title="impl State for Published" border={C.green} hl={[{line: 1, at: 'pub', d: 10, color: C.green}]} />
    {S.on('checks') ? <>
      <div style={{position: 'absolute', left: 1000, top: 930, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.green, opacity: S.ease('checks', 12)}}>all three checks pass</div>
      {[0, 1, 2].map(i => <Tick key={i} x={1360 + i * 50} y={926} at="checks" d={6 + i * 8} s={36} />)}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0209 Two small words
const STEPS = [{a: 0, b: 10, t: 'Option<Box<dyn State>>'}, {a: 10, b: 19, t: 'Option<&Box<dyn State>>'}, {a: 19, b: 28, t: '&Box<dyn State>'}, {a: 28, b: 42, t: '&str'}];
export const S0209: React.FC = () => {
  const S = useS();
  const LX = 400, LY = 240, LS = 40, g = rustGeom(LX, LY, LS);
  const TY = 440;
  // the four types, in a row under the four steps
  let tx = 120;
  const T = STEPS.map((st, i) => { const w = st.t.length * 15.6 + 40; const r = {x: tx, w, cx: g.colX((st.a + st.b) / 2)}; tx += w + 36; return {...st, ...r, i}; });
  const amp = S.on('stops', 14) ? smooth(S.lin('stops', 16, 14)) : S.on('leave') ? 1 - smooth(S.lin('leave', 16)) : smooth(S.lin('asref', 18, 10));
  const lift = S.on('leave') ? smooth(S.lin('leave', 30, 8)) * (1 - smooth(S.lin('stops', 16, 14))) : 0;
  const MX = 1500, MY = 560, MS = 0.5;
  const flagO = S.ease('back', 20);
  return (<>
    <H at="two" color={C.blue}>Two small words</H>
    <RustCard code={UNWRAP_LINE} x={LX} y={LY} s={LS} at="two" hl={[{line: 0, at: 'asref', out: 'unwrap', color: C.teal, from: 10, to: 19}, {line: 0, at: 'unwrap', color: C.gold, from: 19, to: 28}]} />
    <Svg>
      {T.map(t => <g key={t.i} opacity={S.ease('two', 16, 10 + t.i * 8)}>
        <line x1={t.cx} y1={LY + 108} x2={t.x + t.w / 2} y2={TY - 4} stroke={C.line} strokeWidth={3} />
        <rect x={t.x} y={TY} width={t.w} height={56} rx={10} fill="#1b1e25" stroke={t.i === 1 ? C.teal : t.i === 2 ? C.gold : C.line} strokeWidth={t.i === 1 && S.on('asref') ? 3 : 2} />
        {t.i === 1 ? <>
          <text x={t.x + 20} y={TY + 37} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.teal}>Option<tspan fill="#cfd3dc">{'<'}</tspan><tspan fill="transparent">&</tspan>Box<tspan fill="#cfd3dc">{'<'}</tspan><tspan fill={C.violet}>dyn</tspan> State<tspan fill="#cfd3dc">{'>>'}</tspan></text>
          <text x={t.x + 20 + 7 * 15.6} y={TY + 37 - (1 - amp) * (S.on('leave') && !S.on('stops', 14) ? -60 : 70)} fontFamily={mono} fontSize={26} fontWeight={800} fill={C.gold} opacity={S.on('leave') && !S.on('stops', 14) ? amp : Math.min(1, amp * 2)}>&</text>
        </> : <text x={t.x + 20} y={TY + 37} fontFamily={mono} fontSize={26} fontWeight={700} fill={C.teal}>{t.t}</text>}
      </g>)}
      {/* the card in the slot stays put while it's only borrowed */}
      {S.on('asref', 20) ? <g opacity={S.ease('asref', 16, 20)}>
        <Cage x={MX} y={MY} s={MS} plates={0} winDark={0.6}>
          <g transform={`translate(0,${-lift * 120})`}><RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k="draft" s={CARD_IN} /></g>
        </Cage>
        {S.on('only') ? <Tx x={MX + 130} y={MY - 40} s={24} c={C.teal} w={700} o={S.ease('only', 14) * (1 - S.lin('leave', 10))}>stays where it is</Tx> : null}
      </g> : null}
      {S.on('stops') && !S.on('stops', 40) ? <line x1={MX + 30} x2={MX + 230} y1={MY + 138} y2={MY + 138} stroke={C.red} strokeWidth={8} opacity={1 - S.lin('stops', 14, 26)} /> : null}
      {/* callback: the flag lies flat under the box */}
      {flagO > 0 ? <g opacity={flagO}>
        <rect x={120} y={790} width={360} height={150} rx={12} fill="#3a3226" />
        <rect x={136} y={804} width={328} height={122} rx={8} fill="#22262a" />
        <NoneFlag x={170} y={912} up={0} s={0.8} />
        <Parcel x={320} y={862} k="draft" s={0.62} name="Draft" />
        <text x={500} y={870} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.dim}>always a state back in the field</text>
      </g> : null}
      {S.on('know') ? <Tx x={1500} y={960} s={28} c={C.gold} w={700} o={S.ease('know', 14)}>we know; the compiler can't</Tx> : null}
    </Svg>
    <CompilerMessage text={E0507_SHARED} x={120} y={600} s={21} at="stops" />
    {S.on('stops', 10) ? <Illus x={122} y={680} t="for example · output trimmed" o={S.ease('stops', 12, 10)} /> : null}
    {S.on('unwrap') ? <Lab x={T[2].x} y={TY + 70} s={24} c={C.gold} o={S.ease('unwrap', 14)}>a None here would panic</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0210 Whose text is it?
export const S0210: React.FC = () => {
  const S = useS();
  const X = 330, Y = 240, s = 34;
  const g = rustGeom(X, Y, s);
  const sw = smooth(S.lin('tick', 20));
  // anchors before and after the tick-a is written in
  const A0 = [g.colX(13.5), g.colX(23.5), g.colX(36)], A1 = [g.colX(17.5), g.colX(29), g.colX(44.5)];
  const ax = A0.map((v, i) => lerp(v, A1[i], sw));
  const top = g.lineTop(1) - 4, base = 640;
  const tieS = smooth(S.lin('assume', 30)), untie = smooth(S.lin('belongs', 20)), tieP = smooth(S.lin('belongs', 30, 18));
  // the loose end: hangs, then is knotted to self, then to post
  const looseX = ax[2] + 60 * Math.sin(S.f / 14) * (1 - Math.max(tieS, tieP)), looseY = base + 140;
  const kSelf: [number, number] = [ax[0] + 40, base + 120], kPost: [number, number] = [ax[1] + 40, base + 120];
  const tSelf = tieS * (1 - untie);
  const end: [number, number] = [lerp(lerp(looseX, kSelf[0], tSelf), kPost[0], tieP), lerp(lerp(looseY, kSelf[1], tSelf), kPost[1], tieP)];
  const red = tSelf;
  const cb = Y + 44 + 3 * s * 1.5 + 4;
  const thread = (x0: number, c: string, ex: number, ey: number, w = 6) => <g><circle cx={x0} cy={cb} r={8} fill={c} /><path d={`M${x0},${cb} C${x0},${cb + 160} ${ex},${ey - 140} ${ex},${ey}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" /></g>;
  return (<>
    <H at="one" color={C.orange}>Whose text is it?</H>
    <RustCard code={SIG_NOLIFE} x={X} y={Y} s={s} at="one" out="tick" />
    <RustCard code={PUB_CONTENT} x={X} y={Y} s={s} at="tick" hl={[{line: 0, at: 'tick', d: 10, color: C.orange, from: 10, to: 14}, {line: 0, at: 'tick', d: 10, color: C.orange, from: 29, to: 31}, {line: 0, at: 'tick', d: 10, color: C.orange, from: 42, to: 44}]} />
    <Svg>
      {S.on('self') ? <g opacity={S.ease('self', 14)}>{thread(ax[0], C.blue, kSelf[0], kSelf[1] + 80)}<Tx x={ax[0] - 70} y={base + 260} s={26} c={C.blue} w={700}>the state</Tx></g> : null}
      {S.on('post') ? <g opacity={S.ease('post', 14)}>{thread(ax[1], C.gold, kPost[0], kPost[1] + 80)}<Tx x={ax[1] + 40} y={base + 260} s={26} c={C.gold} w={700}>the post</Tx></g> : null}
      {S.on('ret') ? <g opacity={S.ease('ret', 14)}>
        {thread(ax[2], red > 0.5 ? C.red : sw > 0 ? C.orange : C.text, end[0], end[1], 5)}
        {Math.max(tSelf, tieP) > 0.9 ? <circle cx={end[0]} cy={end[1]} r={13} fill="none" stroke={red > 0.5 ? C.red : C.orange} strokeWidth={4} strokeDasharray={red > 0.5 ? '5 4' : undefined} /> : null}
        <Tx x={ax[2] + 110} y={base - 20} s={26} c={C.text} w={700}>what comes back</Tx>
      </g> : null}
    </Svg>
    <div style={{opacity: 1 - S.lin('belongs', 16)}}>
      <CompilerMessage text={LIFE_ERR} x={1180} y={760} s={22} at="assume" d={24} />
      {S.on('assume', 34) ? <Illus x={1182} y={866} t="for example · output trimmed" o={S.ease('assume', 12, 34)} /> : null}
    </div>
  </>);
};
