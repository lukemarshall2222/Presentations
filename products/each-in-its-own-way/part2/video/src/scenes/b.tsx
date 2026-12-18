// "Building it", first half: S0201 to S0205.
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, Tick} from '../motifs';
import {Leaf, leafTop, Creature, Cage, cageGeo, CAGE, RuleCard, CARD_IN, Parcel, Tx, ST, POST_TEXT, lerp, smooth, span, pulse, mono, mix} from '../world';
import {NEW_POST, NEW_TRAIT, NEW_DRAFT, ADD_TEXT, CONTENT_PH, PH_FAIL, MAIN, POST_RR, DRAFT_RR, PEND_RR, SIG_RR, TAKE} from '../code';

/** A card in the slot of a cage at (cx, cy, cs), drawn in frame coordinates. */
const slotCard = (x: number, y: number, s: number) => cageGeo(x, y, s).card;

// ------------------------------------------------------------------ S0201 A post starts as a draft
export const S0201: React.FC = () => {
  const S = useS();
  const PX = 560, PY = 236, PS = 24, g = rustGeom(PX, PY, PS);
  const KX = 1330, KY = 330, KS = 0.72;
  const [cx, cy] = slotCard(KX, KY, KS);
  // the label holder round `dyn State`, and Draft slid into it from its own card
  const hold = S.ease('some', 18);
  const slide = smooth(S.lin('some', 34, 22));
  const hx0 = g.colX(22) - 6, hx1 = g.colX(31) + 6, hy = g.lineTop(1) - 4, hh = g.lh + 8;
  const fromX = 100 + 32 + 7 * 26 * 0.6, fromY = 362 + 22;
  const chipX = lerp(fromX, hx0 + 4, slide), chipY = lerp(fromY, g.lineTop(0) - 2, slide);
  const drop = S.sp('new', 10, {damping: 13});
  const pubIn = S.ease('noway', 24), shut = smooth(S.lin('noway', 14, 22)), bounce = smooth(S.lin('noway', 30, 40));
  return (<>
    <H at="build" color={ST.draft}>A post starts as a draft</H>
    <RustCard code={NEW_TRAIT} x={100} y={236} s={26} at="trait" />
    <RustCard code={NEW_DRAFT} x={100} y={362} s={26} at="draft" border={C.gold} />
    <RustCard code={NEW_POST} x={PX} y={PY} s={PS} at="post"
      hl={[{line: 2, at: 'text', out: 'box', color: C.gold, from: 4, to: 19}, {line: 1, at: 'box', out: 'opt', color: C.teal, from: 4, to: 33},
        {line: 1, at: 'opt', out: 'new', color: C.violet, from: 11, to: 32}, {line: 8, at: 'new', color: C.gold, from: 12, to: 44}]} />
    {hold > 0 ? <div style={{position: 'absolute', left: hx0, top: hy, width: hx1 - hx0, height: hh, border: `4px solid #c79a3e`, borderRadius: 6, opacity: hold, boxShadow: `0 0 0 ${2 + 6 * (1 - hold)}px ${rgba('#f0cf7c', 0.3)}`}} /> : null}
    {S.on('some', 22) ? <div style={{position: 'absolute', left: chipX, top: chipY, fontFamily: mono, fontSize: 24, fontWeight: 700, color: '#1b1a17', background: C.gold, borderRadius: 6, padding: '2px 12px', boxShadow: '0 6px 14px rgba(0,0,0,.45)', opacity: S.ease('some', 8, 22)}}>Draft</div> : null}
    <Svg>
      {S.on('post', 30) ? <g opacity={S.ease('post', 20, 30)}>
        <Cage x={KX} y={KY} s={KS} plates={0} winDark={0.6} shut={shut}>
          {S.on('new', 10) ? <g transform={`translate(0,${(1 - drop) * -300})`}><RuleCard x={(cx - KX) / KS} y={(cy - KY) / KS} k="draft" s={CARD_IN} /></g> : null}
        </Cage>
      </g> : null}
      {pubIn > 0 ? <RuleCard x={lerp(1850, cx, pubIn * 0.8) + bounce * 260} y={lerp(cy - 280, cy - 180, pubIn) - bounce * 80} rot={-8 + 20 * bounce} k="pub" s={0.66} o={1 - span(bounce, 0.4, 1)} /> : null}
      {shut > 0.9 ? <Tx x={KX + 260 * KS} y={KY + 790 * KS} s={26} c={C.dim} w={700} o={S.ease('noway', 14, 40)}>private: only Post::new fills it</Tx> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0202 Adding text
const WORDS = POST_TEXT.split(' ');
export const S0202: React.FC = () => {
  const S = useS();
  const LX = 100, LY = 760, LW = 760;
  const KX = 1100, KY = 250, KS = 0.85, gq = cageGeo(KX, KY, KS);
  const eat = smooth(S.lin('push', 110, -20));
  const t = lerp(0.16, 0.86, eat);
  const [hx, hy] = leafTop(LW, t + 0.02), [ax, ay] = leafTop(LW, t - 0.03), [bx, by] = leafTop(LW, t + 0.05);
  const ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI;
  // word positions on the leaf's edge, and in the cage's content strip
  let acc = 0;
  const total = POST_TEXT.length;
  const W = WORDS.map((w) => { const t0 = acc / total; acc += w.length + 1; return {w, t0, tm: (acc - 1 - w.length / 2) / total}; });
  let sx = 0;
  const pull = pulse(S.f, S.at('push', 0));
  const rod = S.ease('look', 18), gap = S.lin('look', 10, 16) * (1 - S.lin('look', 14, 50));
  // the rod: from the add_text lever, down the right side, to the strip; it passes the card's rail
  const P = (x: number, y: number) => `${KX + x * KS},${KY + y * KS}`;
  const rodD = `M${P(520, 190)} L${P(472, 190)} L${P(472, 560)} L${P(456, 577)}`;
  return (<>
    <H at="easy" color={C.blue}>Adding text</H>
    <RustCard code={ADD_TEXT} x={90} y={236} s={28} at="easy" hl={[{line: 1, at: 'push', color: C.blue, from: 4, to: 31}]} />
    <Svg>
      <Leaf x={LX} y={LY} w={LW} bite={eat} biteFrom={0.14} />
      <Cage x={KX} y={KY} s={KS} pull={[pull, 0, 0]} winDark={0.6} litLever={S.on('push') && !S.on('push', 40) ? 0 : -1}>
        <RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k="draft" s={CARD_IN} />
      </Cage>
      {/* the words: on the leaf, then flying into the content strip */}
      {W.map(({w, tm}, k) => {
        const [wx, wy] = leafTop(LW, lerp(0.16, 0.86, tm)), [qx, qy] = leafTop(LW, lerp(0.16, 0.86, tm) + 0.02);
        const a = Math.atan2(qy - wy, qx - wx) * 180 / Math.PI;
        const x0 = LX + wx, y0 = LY + wy + 46;
        const x1 = gq.strip.x + (14 + sx) * KS, y1 = gq.strip.y + 38 * KS;
        sx += (w.length + 1) * 13;
        const go = smooth(span(eat, tm * 0.85 - 0.02, tm * 0.85 + 0.12));
        const x = lerp(x0, x1, go), y = lerp(y0, y1, go) - Math.sin(go * Math.PI) * 220, rot = lerp(a, 0, go);
        return <text key={k} x={0} y={0} transform={`translate(${x},${y}) rotate(${rot})`} fontFamily={FONT} fontSize={lerp(34, 26 * KS, go)} fontWeight={800} fill={go > 0.98 ? '#1b1a17' : C.gold} stroke={go > 0.98 ? 'none' : '#2f2408'} strokeWidth={4} paintOrder="stroke">{w}</text>;
      })}
      <g transform={`translate(${LX},${LY})`}>
        <Creature x={hx - Math.cos(ang * Math.PI / 180) * 160 * 0.85} y={hy + 34 - Math.sin(ang * Math.PI / 180) * 160 * 0.85} rot={ang} s={0.85} p={0} crawl={S.f / 26} feed={eat > 0 && eat < 1 ? 0.5 + 0.5 * Math.sin(S.f / 2.4) : 0} />
      </g>
      {/* the rod of add_text goes past the card, never through it */}
      {rod > 0 ? <path d={rodD} fill="none" stroke="#e0b65a" strokeWidth={6} strokeLinejoin="round" strokeDasharray={`${1000 * rod} 1000`} /> : null}
      {gap > 0 ? <rect x={KX + 444 * KS} y={KY + 292 * KS} width={24 * KS} height={176 * KS} fill="#fff4c8" opacity={0.55 * gap} rx={4} /> : null}
      {S.on('look', 30) ? <Tx x={KX + 260 * KS} y={KY + 800 * KS} s={26} c={C.gold} w={700} o={S.ease('look', 14, 30)}>the state is never asked</Tx> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0203 A placeholder (tvSignalOff)
const CHECKS = [6, 9, 12].map(i => MAIN.split('\n')[i].trim()).join('\n');
export const S0203: React.FC = () => {
  const S = useS();
  const KX = 140, KY = 240, KS = 0.95, gq = cageGeo(KX, KY, KS);
  const bars = smooth(S.lin('ph', 22));
  const glint = S.on('draft') && !S.on('draft', 50) ? Math.sin(span(S.f - S.at('draft'), 0, 50) * Math.PI) : 0;
  const cg = rustGeom(1010, 470, 22);
  return (<>
    <H at="next" color={C.blue}>A placeholder</H>
    <Svg>
      <Cage x={KX} y={KY} s={KS} winDark={0.6} strip={<text x={CAGE.strip.x + 14} y={CAGE.strip.y + 38} fontFamily={FONT} fontSize={26} fontWeight={800} fill="#1b1a17">{POST_TEXT}</text>}>
        <RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k="draft" s={CARD_IN} />
        {glint > 0 ? <rect x={CAGE.slot.x} y={CAGE.slot.y} width={CAGE.slot.w} height={CAGE.slot.h} rx={10} fill="none" stroke={C.gold} strokeWidth={6} opacity={glint} /> : null}
      </Cage>
    </Svg>
    {/* the window is a small screen: a channel with no programme yet */}
    <Fx x={gq.win.x} y={gq.win.y} w={gq.win.w} h={gq.win.h} effects={bars > 0.01 ? [tvSignalOff({amount: 0.92 * bars})] : []}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#101512', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: C.gold}}>{S.on('empty') ? '""' : ''}</div>
    </Fx>
    {S.on('next') ? <div style={{position: 'absolute', left: gq.win.x - 14, top: gq.win.y - 14, width: gq.win.w + 28, height: gq.win.h + 28, borderRadius: 16, border: `4px solid ${C.blue}`, opacity: S.ease('next', 14) * (1 - 0.7 * S.lin('next', 20, 60))}} /> : null}
    <RustCard code={CONTENT_PH} x={1010} y={240} s={28} at="simplest" hl={[{line: 1, at: 'empty', color: C.gold, from: 4, to: 6}]} />
    {S.on('first', -20) ? <>
      <Lab x={1012} y={430} s={24} c={C.dim} o={S.ease('first', 14, -20)}>the three checks in main</Lab>
      <RustCard code={CHECKS} x={1010} y={470} s={22} at="first" d={-20} />
    </> : null}
    <Tick x={cg.colX(60) + 18} y={cg.lineTop(0) - 2} at="first" s={34} />
    <Tick x={cg.colX(60) + 18} y={cg.lineTop(1) - 2} at="second" s={34} />
    <Tick x={cg.colX(60) + 18} y={cg.lineTop(2) - 2} at="third" s={34} cross />
    <CompilerMessage text={PH_FAIL} x={1010} y={660} s={24} at="third" d={20} card />
    {S.on('third', 30) ? <Illus x={1012} y={812} t="output trimmed" o={S.ease('third', 12, 30)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 Asking the state to move on
export const S0204: React.FC = () => {
  const S = useS();
  const KX = 360, KY = 250, KS = 0.9;
  const [cx, cy] = slotCard(KX, KY, KS), cs = CARD_IN * KS;
  const OX = 214, OY = cy + 10;
  const p1 = pulse(S.f, S.at('takes', 0)) + pulse(S.f, S.at('again', 0));
  const out1 = S.ease('takes', 28, 8), gone = S.lin('puts', 20, 26);
  const vin = S.ease('puts', 34);
  const out2 = S.ease('again', 28, 8) * (1 - S.ease('itself', 30, 26));
  // gold card: slot -> out; violet card: from behind it -> slot -> out -> back
  const gx = lerp(cx, OX, out1), gy = lerp(cy, OY, out1) + gone * 60;
  const vx = S.on('again') ? lerp(cx, OX, out2) : lerp(OX + 30, cx, vin), vy = S.on('again') ? lerp(cy, OY, out2) : lerp(OY - 30, cy, vin);
  const curves = S.ease('same', 30);
  const lever = (k: number) => { const pts: string[] = []; for (let i = 0; i <= 40; i++) { const f = i / 40 * 36; const v = pulse(f, 0); pts.push(`${1160 + i * 15},${k - v * 40}`); } return 'M' + pts.join(' L'); };
  return (<>
    <H at="now" color={C.violet}>Asking the state to move on</H>
    <RustCard code={POST_RR} x={1140} y={226} s={22} at="now" hl={[{line: 1, at: 'takes', out: 'calls', color: C.gold, from: 17, to: 35}, {line: 2, at: 'calls', out: 'puts', color: C.blue, from: 22, to: 40}, {line: 2, at: 'puts', out: 'draft', color: C.violet, from: 4, to: 41}]} />
    <RustCard code={DRAFT_RR} x={1140} y={456} s={20} at="draft" d={-10} title="impl State for Draft" border={C.gold} hl={[{line: 1, at: 'draft', color: C.violet, from: 4, to: 29}]} />
    <RustCard code={PEND_RR} x={1140} y={654} s={20} at="again" d={-10} title="impl State for PendingReview" border={C.violet} hl={[{line: 1, at: 'itself', color: C.violet, from: 4, to: 8}]} />
    <Svg>
      <Cage x={KX} y={KY} s={KS} pull={[0, Math.min(1, p1), 0]} winDark={0.6} litLever={1}>
        <g transform={`scale(${1 / KS}) translate(${-KX},${-KY})`}>
          {vin > 0 && !S.on('again') ? <RuleCard x={vx} y={vy} k="review" s={cs} o={Math.min(1, vin * 3)} /> : null}
          {S.on('again') ? <RuleCard x={vx} y={vy} k="review" s={cs} lit={S.on('itself') ? 0 : -1} /> : null}
          {gone < 1 ? <RuleCard x={gx} y={gy} k="draft" s={cs} o={1 - gone} lit={S.on('calls') ? 0 : -1} litP={S.ease('calls', 14)} /> : null}
        </g>
      </Cage>
      {S.on('calls', 16) && gone < 1 ? <Tx x={OX + 10} y={OY + 120} s={26} c={C.gold} w={700} o={S.ease('calls', 12, 16) * (1 - gone)}>"give them this one"</Tx> : null}
      {S.on('itself', 4) ? <Tx x={OX + 10} y={OY + 120} s={26} c={C.violet} w={700} o={S.ease('itself', 12, 4) * (1 - S.lin('itself', 12, 50))}>"no change"</Tx> : null}
      {curves > 0 ? <g opacity={curves}>
        <Tx x={1140} y={907} s={22} c={C.dim} a="start" w={700}>first pull</Tx>
        <Tx x={1140} y={972} s={22} c={C.dim} a="start" w={700}>second pull</Tx>
        <path d={lever(910)} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray={`${900 * curves} 900`} transform="translate(130,0)" />
        <path d={lever(975)} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray={`${900 * curves} 900`} transform="translate(130,0)" />
      </g> : null}
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0205 A method that uses up its box
export const S0205: React.FC = () => {
  const S = useS();
  const SX = 373, SY = 236, SS = 34, g = rustGeom(SX, SY, SS);
  const ld = g.colX(25.5), rd = g.colX(43.5), DY = 560;
  const gIn = S.ease('in', 36), vOut = S.ease('out', 40);
  const gx = lerp(160, ld, gIn), gyy = DY + 20;
  const both = S.on('same') ? S.lin('same', 30) : 0;
  const tg = rustGeom(100, 800, 26);
  const hollow = S.on('in', 20);
  const MX = 1480, MY = 700, MS = 0.42, [mx, my] = slotCard(MX, MY, MS);
  const door = (x: number, c: string, label: string) => (
    <g>
      <rect x={x - 96} y={DY - 110} width={192} height={230} rx={10} fill="#0d100e" stroke={c} strokeWidth={6} />
      <path d={`M${x - 96},${DY - 40} A96,70 0 0 1 ${x + 96},${DY - 40}`} fill="none" stroke={c} strokeWidth={6} opacity={0.6} />
      <Tx x={x} y={DY + 160} s={22} c={c} w={700}>{label}</Tx>
    </g>
  );
  return (<>
    <H at="look" color={C.violet}>A method that uses up its box</H>
    <RustCard code={SIG_RR} x={SX} y={SY} s={SS} at="look" hl={[{line: 0, at: 'sig', color: C.gold, from: 18, to: 33}, {line: 0, at: 'out', color: C.violet, from: 35, to: 52}]} />
    <Svg>
      {S.on('in', -20) ? <g opacity={S.ease('in', 16, -20)}>
        <line x1={ld} y1={SY + 100} x2={ld} y2={DY - 116} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" />
        <line x1={rd} y1={SY + 100} x2={rd} y2={DY - 116} stroke={C.violet} strokeWidth={3} strokeDasharray="6 6" />
        <rect x={ld} y={DY - 60} width={rd - ld} height={120} fill="#0d100e" />
        {door(ld, C.gold, 'in')}{door(rd, C.violet, 'out')}
      </g> : null}
      {S.on('owns') ? <Tx x={ld - 20} y={SY + 160} s={28} c={C.gold} w={700} a="end" o={S.ease('owns', 14)}>takes the box</Tx> : null}
      {S.on('in') && gIn < 0.999 ? <Parcel x={gx} y={gyy} k="draft" s={lerp(1, 0.7, span(gIn, 0.7, 1))} o={1 - span(gIn, 0.8, 1)} name="Draft" /> : null}
      {!S.on('in') ? <Parcel x={160} y={gyy} k="draft" name="Draft" o={S.ease('owns', 16)} /> : null}
      {S.on('out') ? <Parcel x={lerp(rd, 1640, vOut)} y={gyy} k="review" s={lerp(0.7, 1, span(vOut, 0, 0.3))} o={span(vOut, 0, 0.2)} name="Pending" /> : null}
      {S.on('gone') ? <Tx x={ld} y={DY + 210} s={26} c={C.dim} w={700} o={S.ease('gone', 14)}>the old one is gone</Tx> : null}
      {/* one slot, two outlines: only one fits */}
      {S.on('same', -10) ? <g opacity={S.ease('same', 14, -10)}>
        <Cage x={MX} y={MY} s={MS} plates={0} winDark={0.6}>
          <RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k="review" s={CARD_IN} o={both > 0.6 ? 1 : 0.85} />
        </Cage>
        {both < 1 ? <rect x={mx - 82 + 14 * Math.sin(S.f / 1.5) * (1 - both)} y={my - 40} width={164} height={78} rx={6} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - both} /> : null}
        <rect x={mx - 82} y={my - 40} width={164} height={78} rx={6} fill="none" stroke={C.violet} strokeWidth={4} />
      </g> : null}
    </Svg>
    <RustCard code={TAKE} x={100} y={800} s={26} at="in" d={-24} border={C.slate} />
    {hollow ? <div style={{position: 'absolute', left: tg.colX(22) - 1, top: tg.lineTop(1) + 2, width: tg.cw + 2, height: tg.lh - 4, background: '#1b1e25', fontFamily: mono, fontSize: 26, lineHeight: `${tg.lh - 4}px`, color: 'transparent', WebkitTextStroke: `1.5px ${C.text}`, opacity: S.ease('in', 8, 20)}}>s</div> : null}
  </>);
};
