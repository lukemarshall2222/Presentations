// "The same change, twice" and the close: S0501 to S0504, S0601.
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, CompilerMessage} from '../rustkit';
import {Illus, Fx, Tick} from '../motifs';
import {Cage, cageGeo, CAGE, RuleCard, CARD_IN, Creature, Butterfly, Leaf, leafTop, Twig, HouseWindow, Hand, Tx, ST, StateKey, POST_TEXT, lerp, smooth, span, mono, pulse, useUid} from '../world';
import {R_POST, R_TRAIT, R_A1, R_A2, R_A3, T_REJECT, A_FIELD, A_TYPE, E0599_ONCE, LIST_LINE, E0308_LIST} from '../code';

// ------------------------------------------------------------------ garden beds
const Bed: React.FC<{x: number; y: number; w: number; h: number; rows?: string[]; name?: string; c?: string; o?: number}> = ({x, y, w, h, rows, name, c, o = 1}) => {
  const id = useUid();
  return (
    <g opacity={o}>
      <defs><pattern id={id} width={18} height={18} patternUnits="userSpaceOnUse"><rect width={18} height={18} fill="#4a3526" /><circle cx={5} cy={6} r={1.6} fill="#6b4e36" /><circle cx={13} cy={13} r={1.3} fill="#2f2117" /></pattern></defs>
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={14} fill="#6e5a3e" />
      <rect x={x} y={y} width={w} height={h} rx={10} fill={`url(#${id})`} />
      {rows ? rows.map((r, i) => {
        const rh = h / rows.length, yy = y + i * rh;
        return <g key={i}>
          {i > 0 ? <line x1={x + 10} y1={yy} x2={x + w - 10} y2={yy} stroke="#2a1d13" strokeWidth={2} strokeDasharray="4 6" /> : null}
          <text x={x + 18} y={yy + rh / 2 + 8} fontFamily={mono} fontSize={23} fontWeight={700} fill="#efe6cc">{r}</text>
        </g>;
      }) : null}
      {name ? <text x={x + w / 2} y={y + 38} textAnchor="middle" fontFamily={mono} fontSize={name.length > 12 ? 21 : 24} fontWeight={700} fill={c ?? '#efe6cc'}>{name}</text> : null}
    </g>
  );
};
/** A garden marker: a stake with a small flag, pushed in from above (p 0..1). */
const Marker: React.FC<{x: number; y: number; p: number; c?: string}> = ({x, y, p, c = C.teal}) => p > 0 ? (
  <g transform={`translate(${x},${y - 90 * (1 - smooth(p))})`} opacity={Math.min(1, p * 3)}>
    <line x1={0} y1={-46} x2={0} y2={8} stroke="#d9c9a0" strokeWidth={5} strokeLinecap="round" />
    <path d="M0,-46 L30,-38 L0,-28 Z" fill={c} />
  </g>
) : null;

// ------------------------------------------------------------------ S0501 Sending it back
const ROWS = ['Post', 'State', 'Draft', 'PendingReview', 'Published'];
export const S0501: React.FC = () => {
  const S = useS();
  const LX = 80, LY = 204, LW = 820, LH = 200, rh = LH / 5;
  const marks: {r: number; at: string; d: number}[] = [{r: 0, at: 'm1', d: 4}, {r: 1, at: 'm2', d: 4}, {r: 2, at: 'm3', d: 4}, {r: 3, at: 'm3', d: 14}, {r: 4, at: 'm3', d: 24}];
  const BW = 260, BG = 30, BX = [1000, 1000 + BW + BG, 1000 + 2 * (BW + BG)], BY = 204, BH = 220;
  const NAMES: [string, StateKey][] = [['DraftPost', 'draft'], ['PendingReviewPost', 'review'], ['Post', 'pub']];
  const back = S.ease('again', 30);
  const mx = BX[1] + BW / 2, my = BY + 150;
  const ax = BX[0] + BW / 2, ay = BY + 150;
  return (<>
    <H at="compare" color={C.gold}>Sending it back</H>
    <Svg>
      <Bed x={LX} y={LY} w={LW} h={LH} rows={ROWS} o={S.ease('state', 16)} />
      {marks.map((m, i) => S.on(m.at, m.d) ? <Marker key={i} x={LX + LW - 140 + (i % 2) * 40} y={LY + m.r * rh + rh / 2 + 14} p={S.lin(m.at, 14, m.d)} /> : null)}
      {NAMES.map(([n, k], i) => <Bed key={i} x={BX[i]} y={BY} w={BW} h={BH} name={n} c={ST[k]} o={S.ease('one', 16, -30 + i * 6)} />)}
      {S.on('one', -30) ? <text x={ax} y={ay} textAnchor="middle" fontFamily={mono} fontSize={23} fontWeight={700} fill={C.blue} opacity={S.ease('one', 16, -24)}>add_text</text> : null}
      {S.on('one', 10) ? <Marker x={mx} y={my + 10} p={S.lin('one', 14, 10)} /> : null}
      {back > 0 ? <g opacity={back}>
        <path d={`M${mx - 14},${my - 30} C${mx - 70},${my + 50} ${ax + 120},${ay + 50} ${ax + 58},${ay - 4}`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray={`${400 * back} 400`} />
        {back > 0.95 ? <path d={`M${ax + 58},${ay - 4} l18,4 l-10,14 Z`} fill={C.gold} /> : null}
      </g> : null}
    </Svg>
    {S.on('five') ? <div style={{position: 'absolute', left: 700, top: 480, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.teal, opacity: S.ease('five', 14)}}>five places</div> : null}
    {S.on('one', 20) ? <div style={{position: 'absolute', left: 1560, top: 500, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.teal, opacity: S.ease('one', 14, 20)}}>one place</div> : null}
    <RustCard code={R_POST} x={80} y={424} s={22} at="m1" border={C.violet} />
    <RustCard code={R_TRAIT} x={80} y={644} s={22} at="m2" border={C.violet} />
    <RustCard code={R_A1} x={80} y={730} s={22} at="m3" d={4} border={ST.draft} />
    <RustCard code={R_A2} x={110} y={786} s={22} at="m3" d={14} border={ST.review} />
    <RustCard code={R_A3} x={140} y={842} s={22} at="m3" d={24} border={ST.pub} />
    <RustCard code={T_REJECT} x={1000} y={450} s={22} at="one" d={10} border={ST.review} />
    {S.on('m1') ? <Illus x={1000} y={690} t="for example" o={S.ease('m1', 12)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Two approvals (radialProgressivePixelate)
export const S0502: React.FC = () => {
  const S = useS();
  // left: the cage's window, with the violet card behind it and its count
  const WX = 100, WY = 230, WW = 640, WH = 300;
  const n = S.on('once', 40) ? 1 : 0;
  const close = smooth(S.lin('nobody', 50));
  // right: the twig; cut between the chrysalis and the butterfly, a fourth form grafted in
  const TX0 = 960, TX1 = 1830, TY = 280;
  const cut = smooth(S.lin('types', 30));
  const graft = smooth(S.lin('types', 30, 30));
  const P = [1040, 1250, 1460, 1700];
  const bfx = lerp(P[2] + 40, P[3], cut);
  const path = S.on('stops') ? smooth(S.lin('stops', 40)) : 0;
  return (<>
    <H at="second" color={C.violet}>Two approvals</H>
    {/* the window, as the outside sees it */}
    <div style={{position: 'absolute', left: WX - 14, top: WY - 14, width: WW + 28, height: WH + 28, borderRadius: 18, background: 'linear-gradient(#f0cf7c, #c79a3e 50%, #8a6524)', opacity: S.ease('second', 16)}} />
    <Fx x={WX} y={WY} w={WW} h={WH} effects={close > 0 ? [radialProgressivePixelate({center: [0.5, 0.5], width: 1.5, height: 1.5 * WW / WH, start: lerp(0.98, 0, close), startBlockSize: lerp(1, 44, smooth(span(close, 0.45, 1))), endBlockSize: lerp(8, 60, close)})] : []} style={{opacity: S.ease('second', 16)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(#24302a, #141a17)'}} />
      <svg width={WW} height={WH} style={{position: 'absolute', left: 0, top: 0}}>
        <RuleCard x={WW / 2 - 40} y={WH / 2 + 4} k="review" s={1.3} />
        <g transform={`translate(${WW / 2 + 210},${WH / 2})`}>
          <circle r={50} fill="#f3ecd9" stroke={ST.review} strokeWidth={6} />
          <text y={18} textAnchor="middle" fontFamily={mono} fontSize={52} fontWeight={700} fill="#3c2f63">{n}</text>
        </g>
      </svg>
    </Fx>
    {S.on('nobody', 30) ? <div style={{position: 'absolute', left: WX, top: WY + WH + 26, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.ease('nobody', 14, 30)}}>outside: the same, 0 or 1</div> : null}
    <RustCard code={A_FIELD} x={100} y={604} s={22} at="count" border={ST.review} hl={[{line: 1, at: 'count', d: 10, color: C.gold}]} />
    <Svg>
      <g opacity={S.ease('second', 16, 10)}>
        <Twig x0={TX0} x1={lerp(P[2] + 110, TX1, cut)} y={TY} leaves={false} />
        {cut > 0 ? <Twig x0={lerp(P[2] + 110, P[3] - 90, cut)} x1={TX1} y={TY} leaves={false} /> : null}
        <Creature x={P[0]} y={TY - 4} s={0.42} p={0} text={0.8} crawl={S.f / 30} />
        <Creature x={P[1]} y={TY} s={0.55} p={1} text={0.8} />
        <Butterfly x={bfx} y={TY + 150} s={0.32} open={0.9} />
        {graft > 0 ? <g opacity={graft}>
          <Twig x0={P[2] - 60} x1={P[2] + 100} y={TY} leaves={false} />
          <Creature x={P[2]} y={TY} s={0.55} p={1} em={0.3} text={0.8} />
          <rect x={P[2] - 70} y={TY - 16} width={14} height={32} rx={4} fill="#c9b07a" />
          <rect x={P[2] + 90} y={TY - 16} width={14} height={32} rx={4} fill="#c9b07a" />
        </g> : null}
      </g>
      {S.on('second', 10) ? [[P[0], 'DraftPost', ST.draft], [P[1], 'PendingReviewPost', ST.review], [bfx, 'Post', ST.pub]].map(([x, t, c], i) => (
        <text key={i} x={x as number} y={TY + (i === 0 ? -80 : 220)} textAnchor="middle" fontFamily={mono} fontSize={i === 1 ? 21 : 23} fontWeight={700} fill={c as string} opacity={S.ease('second', 14, 10)}>{t}</text>
      )) : null}
      {graft > 0 ? <text x={P[2]} y={TY - 80} textAnchor="middle" fontFamily={mono} fontSize={21} fontWeight={700} fill={C.teal} opacity={graft}>ApprovedOncePost</text> : null}
      {/* a program that approves once: its path ends at the new step, in red */}
      {path > 0 ? <path d={`M${P[0]},${TY + 34} Q${(P[0] + P[1]) / 2},${TY + 90} ${P[1]},${TY + 40} Q${(P[1] + P[2]) / 2},${TY + 110} ${P[2]},${TY + 60}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray={`${800 * path} 800`} /> : null}
      {path > 0.95 ? <Tx x={P[2] + 40} y={TY + 250} s={28} c={C.red} a="start">✗ stops here</Tx> : null}
    </Svg>
    <RustCard code={A_TYPE} x={1000} y={600} s={22} at="types" d={20} border={C.teal} />
    {S.on('stops', 30) ? <>
      <CompilerMessage text={E0599_ONCE} x={100} y={780} s={22} at="stops" d={30} />
      <Illus x={1460} y={786} t="for example" o={S.ease('stops', 12, 40)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 What the types cost
const Envelope: React.FC<{x: number; y: number; rot: number; o?: number}> = ({x, y, rot, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
    <rect x={-70} y={-44} width={140} height={88} rx={6} fill="#e8dfc6" stroke="#a8996a" strokeWidth={2.5} />
    <path d="M-70,-44 L0,10 L70,-44" fill="none" stroke="#a8996a" strokeWidth={2.5} />
  </g>
);
const CAGES: StateKey[] = ['draft', 'review', 'pub', 'draft', 'pub'];
export const S0503: React.FC = () => {
  const S = useS();
  const CX = 200, CY = 230, CW = 1240, CH = 260, M = 4, mw = (CW - 80) / M;
  const caseO = 1 - S.lin('inside', 20);
  const setPost = smooth(S.lin('each', 30));
  const bring = smooth(S.lin('list', 30, 10)), turn = smooth(S.lin('list', 30, 40)), back = smooth(S.lin('list', 20, 74));
  const mx = (i: number) => CX + 40 + i * mw + mw / 2, my = CY + CH - 70;
  const env = [0, 1, 2, 3, 4, 5].map(i => ({x: 1620 + (i % 3) * 90 - 60, y: 380 + Math.floor(i / 3) * 70, rot: [-12, 8, -4, 14, -9, 5][i], p: smooth(S.lin('pile', 18, i * 6))}));
  const cagesIn = S.ease('inside', 26, 10);
  return (<>
    <H at="price" color={C.orange}>What the types cost</H>
    <Svg>
      {caseO > 0 ? <g opacity={caseO}>
        {/* the display case: a glass front, a row of mounts cut for a caterpillar */}
        <rect x={CX} y={CY} width={CW} height={CH} rx={16} fill="#2d241b" stroke="#8b6a48" strokeWidth={8} />
        {Array.from({length: M}, (_, i) => (
          <g key={i}>
            <path d={`M${mx(i) - 120},${my} C${mx(i) - 100},${my + 40} ${mx(i) + 100},${my + 40} ${mx(i) + 120},${my} L${mx(i) + 120},${my + 30} L${mx(i) - 120},${my + 30} Z`} fill="#6b4e36" stroke="#a07c56" strokeWidth={2} />
            <text x={mx(i)} y={CY + CH + 36} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={C.dim}>DraftPost</text>
          </g>
        ))}
        {setPost > 0 ? <Creature x={mx(0) - 100 * 0.62} y={lerp(CY - 200, my + 4, setPost)} s={0.62} p={0} text={0.8} o={setPost} /> : null}
        {S.on('each') ? <Tx x={mx(0)} y={CY + 50} s={24} m c={ST.draft} o={S.ease('each', 14, 20)}>post</Tx> : null}
        {S.on('list', 10) ? <g transform={`translate(${lerp(1300, mx(1), bring)},${my - 50 - 30 * back}) rotate(${-90 + 360 * turn + 10 * back})`} opacity={Math.min(1, bring * 2)}>
          <Creature x={0} y={-62} s={0.5} p={1} text={0.8} />
        </g> : null}
        {S.on('list', 10) ? <Tx x={mx(1)} y={CY + 50} s={24} m c={ST.review} o={S.ease('list', 14, 20)}>review</Tx> : null}
        {S.on('list', 80) ? <line x1={mx(1) - 120} y1={my + 44} x2={mx(1) + 120} y2={my + 44} stroke={C.red} strokeWidth={5} opacity={S.ease('list', 12, 80)} /> : null}
        {/* the pile, read from a database: no telling what's in them */}
        {env.map((e, i) => e.p > 0 ? <Envelope key={i} x={e.x} y={lerp(200, e.y, e.p)} rot={e.rot} o={Math.min(1, e.p * 2)} /> : null)}
        {S.on('learn') ? <Tx x={1650} y={560} s={30} c={C.text} o={S.ease('learn', 14)}>which stage? ...</Tx> : null}
      </g> : null}
      {cagesIn > 0 ? CAGES.map((k, i) => (
        <g key={i} transform={`translate(0,${(1 - cagesIn) * 40})`} opacity={cagesIn}>
          <Cage x={141 + i * 340} y={250} s={0.45} plates={0}>
            <RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k={k} s={CARD_IN} />
          </Cage>
        </g>
      )) : null}
      {cagesIn > 0 ? <Tx x={960} y={700} s={32} c={C.text} o={S.ease('inside', 14, 30)}>the state inside the value: one type, any stage</Tx> : null}
    </Svg>
    {caseO > 0 ? <div style={{opacity: caseO}}>
      <RustCard code={LIST_LINE} x={200} y={600} s={24} at="list" />
      {S.on('list') ? <Illus x={202} y={564} t="for example" o={S.ease('list', 12)} /> : null}
      <CompilerMessage text={E0308_LIST} x={200} y={720} s={22} at="list" d={80} />
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Which to choose
const TABLE: [string, string, string[]][] = [
  ['state inside', C.violet, ['hidden', 'a wrong step does nothing', 'can be stored together']],
  ['state as type', C.teal, ['visible', "a wrong step doesn't compile", 'each its own type']],
];
export const S0504: React.FC = () => {
  const S = useS();
  const KX = 230, KY = 220, KS = 0.6;
  const wrongL = pulse(S.f, S.at('wrong', 10), 10, 18, 14);
  const word = S.on('wrong', 40) ? smooth(S.lin('wrong', 26, 40)) : 0;
  const drop = smooth(S.lin('wrong', 40, 70));
  const TX0 = 1060, TX1 = 1780, TY = 360;
  const meta = smooth(S.lin('use', 80, 10));
  const cues: [string, string][] = [['inside', 'types'], ['wrong', 'wrong'], ['classic', 'second']];
  return (<>
    <H at="so" color={C.green}>Which to choose</H>
    <Svg>
      <Cage x={KX} y={KY} s={KS} pull={[0, 0, wrongL]} winDark={0.6} winText={'""'} litLever={wrongL > 0.1 ? 2 : -1}>
        <RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k="draft" s={CARD_IN} />
      </Cage>
      {wrongL > 0.1 ? <Tx x={KX + 790 * KS} y={KY + 600 * KS} s={26} c={C.dim} a="start" o={wrongL}>nothing follows</Tx> : null}
      <Creature x={1420} y={TY} s={0.8} p={meta} text={0.8} crawl={S.on('use', 10) ? 0 : S.f / 30} />
      <Twig x0={TX0} x1={TX1} y={TY} leaves={false} />
      {word > 0 ? <g transform={`translate(${lerp(TX1 + 40, 1600, word)},${TY - 90 + drop * 700}) rotate(${drop * 140})`} opacity={1 - drop}>
        <rect x={-66} y={-24} width={132} height={44} rx={8} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={2.5} />
        <text x={0} y={8} textAnchor="middle" fontFamily={mono} fontSize={24} fontWeight={700} fill={C.blue}>approve</text>
      </g> : null}
      {S.on('wrong', 60) ? <Tx x={1420} y={TY - 120} s={26} c={C.dim} o={S.ease('wrong', 14, 60) * (1 - S.lin('types', 14))}>no joint to hold</Tx> : null}
    </Svg>
    {TABLE.map(([head, c, lines], k) => (
      <div key={k} style={{position: 'absolute', left: k ? 1000 : 120, top: 700, width: 780, padding: '18px 26px', boxSizing: 'border-box', borderRadius: 16, background: rgba(c, 0.08), border: `2.5px solid ${rgba(c, 0.6)}`, opacity: S.ease(k ? 'types' : 'inside', 16)}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c, marginBottom: 6}}>{head}</div>
        {lines.map((l, i) => {
          const at = cues[i][k];
          const d = i === 1 && k === 1 ? 50 : 0;
          return <div key={i} style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.4, opacity: S.on(at, d) ? S.ease(at, 14, d) : 0}}>{l}</div>;
        })}
      </div>
    ))}
  </>);
};

// ------------------------------------------------------------------ S0601 Not until it's ready
const WX = [150, 750, 1350], WY = 250, WW = 420, WH = 560;
export const S0601: React.FC = () => {
  const S = useS();
  const h1 = S.ease('state', 24), turn = pulse(S.f, S.at('nothing', 0), 10, 20, 14);
  const rattle = turn > 0.6 ? Math.sin(S.f * 2.1) * 2 : 0;
  const toTwo = smooth(S.lin('type', 30));
  const gone = smooth(S.lin('isnt', 20));
  const handOut = S.lin('oo', 20);
  const hx = lerp(WX[0] + WW / 2, WX[1] + WW / 2, toTwo), hy = WY + WH * 0.62 - 26;
  const open = smooth(S.lin('ask', 30));
  const fly = smooth(S.lin('ask', 140, 26));
  const bx = lerp(WX[2] + WW / 2, 520, fly), by = lerp(WY + WH * 0.55, 560, fly) - Math.sin(fly * Math.PI) * 120;
  const bs = lerp(0.3, 1.5, Math.sin(Math.min(1, fly * 1.25) * Math.PI / 2)) * (fly > 0.8 ? lerp(1, 1.4, (fly - 0.8) / 0.2) : 1);
  const bo = fly > 0.85 ? 1 - (fly - 0.85) / 0.15 : 1;
  const pics = [
    <g key={0}><Leaf x={WX[0] + 40} y={WY + 380} w={340} /></g>,
    <g key={1}><Twig x0={WX[1] + 40} x1={WX[1] + WW - 40} y={WY + 250} leaves={false} /><Creature x={WX[1] + WW / 2} y={WY + 250} s={0.8} p={1} text={0.8} /></g>,
  ];
  const [lx, ly] = leafTop(340, 0.55);
  const cid = useUid();
  const arch = (x: number) => `M${x},${WY + WW / 2} A${WW / 2},${WW / 2} 0 0 1 ${x + WW},${WY + WW / 2} L${x + WW},${WY + WH} L${x},${WY + WH} Z`;
  return (<>
    <H at="one" color={C.gold}>Not until it's ready</H>
    <Svg>
      <rect x={0} y={WY - 60} width={1920} height={WH + 120} fill="#232634" opacity={0.7} />
      <defs>{WX.map((x, k) => <clipPath key={k} id={cid + k}><path d={arch(x)} /></clipPath>)}</defs>
      {[0, 1, 2].map(k => <path key={k} d={arch(WX[k])} fill={k === 2 ? '#2a3326' : '#151a22'} />)}
      <g clipPath={`url(#${cid}0)`}>{pics[0]}<Creature x={WX[0] + 40 + lx - 120 * 0.5} y={WY + 380 + ly + 18} s={0.5} p={0} text={0.8} crawl={S.f / 30} /></g>
      <g clipPath={`url(#${cid}1)`}>{pics[1]}</g>
      {/* the third window: the light inside, and the sash opening from inside */}
      <path d={arch(WX[2])} fill="#ffe9a8" opacity={0.25 + 0.35 * open} />
      <HouseWindow x={WX[0]} y={WY} w={WW} h={WH} paint={0.85} catch_={turn} />
      <HouseWindow x={WX[1]} y={WY} w={WW} h={WH} paint={0.85} catchGone={gone} />
      {fly <= 0 ? <Butterfly x={bx} y={by} s={bs} open={0.7 + 0.3 * Math.sin(S.f / 9)} /> : null}
      <HouseWindow x={WX[2]} y={WY} w={WW} h={WH} paint={0} light={1} catchGone={open} open={open} />
      {open > 0 ? <path d={`M${WX[2] + WW / 2},${WY + WW / 2 - 40} L${WX[2] + WW / 2 + (WW / 2 - 20) * (1 - 0.7 * open)},${WY + WW / 2 - 40 + 50 * open} L${WX[2] + WW / 2 + (WW / 2 - 20) * (1 - 0.7 * open)},${WY + WH - 50 * open} L${WX[2] + WW / 2},${WY + WH} Z`} fill="#cfd9c4" fillOpacity={0.35} stroke="#efeadc" strokeWidth={10} /> : null}
      {S.on('state') && !S.on('oo', 20) ? <Hand x={hx + rattle} y={hy} s={0.5} grip={0.7} o={h1 * (1 - handOut)} /> : null}
      {S.on('state', 10) ? <Tx x={WX[0] + WW / 2} y={WY + WH + 90} s={28} c={C.violet} o={S.ease('state', 14, 10) * (1 - S.lin('ask', 14))}>a state that knows the rules</Tx> : null}
      {S.on('type', 10) ? <Tx x={WX[1] + WW / 2} y={WY + WH + 90} s={28} c={C.teal} o={S.ease('type', 14, 10) * (1 - S.lin('ask', 14))}>a type for each stage</Tx> : null}
      {fly > 0 && bo > 0 ? <Butterfly x={bx} y={by} s={bs} o={bo} open={0.55 + 0.45 * Math.abs(Math.sin(S.f / 6))} text={['I ate a salad', 'for lunch today']} /> : null}
      {S.on('impossible') ? <Tx x={960} y={WY + WH + 110} s={52} c={C.text} w={800} o={S.ease('impossible', 18)}>Make it impossible to write.</Tx> : null}
    </Svg>
  </>);
};
