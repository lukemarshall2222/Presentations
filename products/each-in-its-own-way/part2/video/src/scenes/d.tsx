// "Was it worth it?": S0301 to S0305.
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, H, Svg, useS, rgba, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {R} from '../palette';
import {Illus, Fx, Tick, Question, useGapDim, useAfterGap} from '../motifs';
import {Cage, cageGeo, CAGE, RuleCard, CARD_IN, CARD_W, CARD_H, AnswerGrid, Butterfly, Hand, Tx, ST, StateKey, lerp, smooth, span, mono, pulse} from '../world';
import {BLOG_LIB, ENUM_MATCH, DEFAULT_TRAIT, E0277_SELF, POST_RR, POST_AP, LATE_CALL, LATE_OUT, DRAFT_TEXT} from '../code';

// ------------------------------------------------------------------ S0301 One place to look
const FS = 22, FG = rustGeom(0, 0, FS);
export const S0301: React.FC = () => {
  const S = useS();
  const L = BLOG_LIB.split('\n');
  const CWd = Math.round(Math.max(...L.map(l => l.length)) * FS * 0.6 + 2 * 32 + 8), CHt = 44 + L.length * FS * 1.5;
  const VY = 180, VH = 820;                    // the camera's view: below the headline
  const z0 = 770 / CHt;
  const u = smooth(S.lin('zoom', 56));
  const z = Math.exp(lerp(Math.log(z0), 0, u));
  const w = (z - z0) / (1 - z0);
  // focus: the middle of the Published block (lines 67..81)
  const B0 = 67, B1 = 81, nB = B1 - B0 + 1;
  const Fx0 = CWd / 2, Fy0 = FG.lineTop(B0) + nB * FG.lh / 2;
  const far = {x: 960, y: 205 - VY + z0 * Fy0}, near = {x: 960, y: 196 - VY + (Fy0 - FG.lineTop(B0))};
  const sx = lerp(far.x, near.x, w), sy = lerp(far.y, near.y, w);
  const tx = sx - z * Fx0, ty = sy - z * Fy0;
  const lit = S.ease('one', 16);
  // the empty outline under the block: the same silhouette, smaller
  const ox = 960 - CWd / 2 + 32, oy = 196 + nB * FG.lh + 34, k = 0.56;
  const open = smooth(S.lin('new', 26));
  const rows = L.slice(B0, B1 + 1).map(l => ({x: (l.length - l.trimStart().length) * FG.cw * k, w: l.trim().length * FG.cw * k}));
  const OW = (CWd - 16) * k, OH = nB * FG.lh * k + 16;
  return (<>
    <H at="what" color={C.green}>One place to look</H>
    <div style={{position: 'absolute', left: 0, top: VY, width: 1920, height: VH, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 18px)'}}>
      <div style={{position: 'absolute', left: tx, top: ty, transform: `scale(${z})`, transformOrigin: '0 0'}}>
        <RustCard code={BLOG_LIB} x={0} y={0} s={FS} at="what" border={C.violet}>
          {lit > 0 ? <div style={{position: 'absolute', left: 8, top: FG.lineTop(B0) - 4, width: (CWd - 16) * lit, height: nB * FG.lh + 8, borderRadius: 10, background: rgba(C.green, lerp(0.5, 0.12, u)), border: `${lerp(10, 3, u)}px solid ${C.green}`, boxSizing: 'border-box'}} /> : null}
        </RustCard>
      </div>
    </div>
    {open > 0 ? <Svg>
      <g style={{clipPath: `inset(0 0 ${(1 - open) * 100}% 0)`}}>
        <rect x={ox - 24} y={oy} width={OW} height={OH} rx={10} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={3} strokeDasharray="12 9" />
        {rows.map((r, i) => r.w > 0 ? <rect key={i} x={ox + r.x} y={oy + 8 + i * FG.lh * k + 3} width={r.w} height={FG.lh * k - 8} rx={4} fill={C.slate} opacity={0.18} /> : null)}
      </g>
      <Tx x={ox - 24 + OW + 50} y={oy + OH / 2 - 8} s={30} c={C.text} a="start" o={S.ease('new', 16, 20)}>a new state:</Tx>
      <Tx x={ox - 24 + OW + 50} y={oy + OH / 2 + 36} s={30} c={C.dim} a="start" o={S.ease('new', 16, 30)}>one new struct, with its answers</Tx>
    </Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Or an enum
const GC = [['review', 'draft', ''], ['review', 'pub', ''], ['pub', 'pub', 'text']];
const GCOLS = ['request_review', 'approve', 'content'];
const GW = 290 + 3 * 230, GH = 60 + 3 * 104;
export const S0302: React.FC = () => {
  const S = useS();
  const rowsCut = smooth(S.lin('enum', 26, 30)) * (1 - smooth(S.lin('enum', 26, 84)));
  const colsCut = smooth(S.lin('match', 26));
  const side = smooth(S.lin('works', 30));
  const split = smooth(S.lin('diff', 34));
  // grid A is the one we cut both ways; it ends on the left, cut by rows. Grid B leaves it, cut by columns.
  const ax = lerp(lerp(470, 80, side), 80, split), ay = lerp(lerp(250, 290, side), 300, split), as = lerp(lerp(1, 0.72, side), 0.8, split);
  const aRows = Math.max(rowsCut, split), aCols = colsCut * (1 - split);
  const bx = lerp(ax, 980, split), by = 300;
  const green = S.ease('spread', 14);
  const glowA = [0, 1, 2].map(c => ({r: 2, c, p: green, color: C.green}));
  const glowB = [...[0, 1, 2].flatMap(c => [0, 1, 2].map(r => ({r, c, p: S.on('spread') ? 0 : pulse(S.f, S.at('rows', c * 16), 8, 18, 12), color: C.blue}))), ...glowA];
  const lab = (x: number, y: number, s: number, cutR: number, cutC: number) => ({x: x + (GW + 92 * cutC) * s / 2, y: y + (GH + 92 * cutR) * s + 46});
  const la = lab(ax, ay, as, aRows, aCols);
  const lb = lab(bx, by, 0.8, 0, 1);
  const first = S.on('diff') ? 0 : 1;
  return (<>
    <H at="enum" color={C.teal}>Or an enum</H>
    <Svg>
      <AnswerGrid x={ax} y={ay} scale={as} cols={GCOLS} cells={GC} cw={230} ch={104} lw={290} cutRows={aRows} cutCols={aCols} glow={S.on('spread') ? glowA : []} />
      {split > 0 ? <AnswerGrid x={bx} y={by} scale={0.8} o={Math.min(1, split * 2)} cols={GCOLS} cells={GC} cw={230} ch={104} lw={290} cutCols={1} glow={glowB} /> : null}
      {first && rowsCut > 0.05 && !S.on('match') ? <Tx x={la.x} y={la.y} s={30} c={C.text} o={Math.min(1, rowsCut * 1.6)}>cut by state: the state pattern</Tx> : null}
      {first && S.on('match') ? <Tx x={la.x} y={la.y} s={30} c={C.text} o={S.ease('match', 16, 10)}>cut by method: the enum</Tx> : null}
      {S.on('diff') ? <>
        <Tx x={la.x} y={720} s={32} c={C.violet} o={S.ease('diff', 16, 20)}>trait objects</Tx>
        <Tx x={lb.x} y={720} s={32} c={C.teal} o={S.ease('diff', 16, 26)}>enum</Tx>
      </> : null}
      {S.on('taste') ? <Tx x={960} y={880} s={34} c={C.text} o={S.ease('taste', 16)}>Partly taste. Try both.</Tx> : null}
    </Svg>
    <RustCard code={ENUM_MATCH} x={1000} y={250} s={20} at="works" out="diff" border={C.teal} hl={[{line: 2, at: 'works', d: 30, color: C.gold}, {line: 9, at: 'works', d: 36, color: C.gold}, {line: 16, at: 'works', d: 42, color: C.gold}]} />
    {S.on('works') && !S.on('diff', 8) ? <Illus x={1002} y={212} t="for example" o={S.ease('works', 14) * (1 - S.lin('diff', 8))} /> : null}
    {S.on('works', 50) && !S.on('diff', 8) ? <div style={{position: 'absolute', left: 1000, top: 914, opacity: S.ease('works', 14, 50) * (1 - S.lin('diff', 8)), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.green}}>passes the same three checks</div> : null}
    {S.on('works', 60) && !S.on('diff') ? <Tick x={1410} y={912} at="works" d={60} s={34} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 The states know each other
export const S0303: React.FC = () => {
  const S = useS();
  const CX = 600, Y0 = 320, Y1 = 560, Y2 = 800, CS = 1.25;
  const right = CX + CARD_W * CS / 2;
  const lineY = (y: number, i: number) => y + (-CARD_H / 2 + 78 + i * 44) * CS;
  const inP = S.ease('new', 30);
  const schedX = lerp(-300, CX, inP);
  const written = S.ease('easy', 20);
  const rub = smooth(S.lin('change', 12, 4)), edit = smooth(S.lin('change', 16, 14));
  const bend = smooth(S.lin('change', 18, 26));
  const ay0 = lineY(Y0, 1), ay1 = lerp(Y2 - 30, Y1 - 20, bend), bulge = lerp(170, 90, bend);
  const arrowP = S.ease('first', 24, 20);
  const warn = pulse(S.f, S.at('pr', 10), 8, 30, 14);
  const arrowC = warn > 0 ? C.red : C.text;
  const ad = `M${right + 12},${ay0} C${right + bulge},${ay0} ${right + bulge},${ay1} ${right + 18},${ay1}`;
  const tip = (x: number, y: number) => `M${x},${y} l16,-10 l0,20 Z`;
  return (<>
    <H at="cost" color={C.violet}>The states know each other</H>
    <Svg>
      <line x1={CX} y1={186} x2={CX} y2={Y2 - CARD_H * CS / 2} stroke="#8a7a5a" strokeWidth={3} />
      {[Y0, Y1, Y2].map((y, i) => <circle key={i} cx={CX} cy={y - CARD_H * CS / 2 - 6} r={7} fill="#c79a3e" opacity={i === 1 ? inP : 1} />)}
      <RuleCard x={CX} y={Y0} k="review" s={CS} o={S.ease('cost', 16)} lit={S.on('first', 10) ? 1 : -1} litP={S.ease('first', 16, 10)} edit="Scheduled" editLine={1} editP={edit} rub={rub} />
      <RuleCard x={CX} y={Y2} k="pub" s={CS} o={S.ease('cost', 16, 8)} />
      {S.on('new') ? <>
        <RuleCard x={schedX} y={Y1} k="sched" s={CS} blank o={1 - written} />
        {written > 0 ? <RuleCard x={schedX} y={Y1} k="sched" s={CS} o={written} /> : null}
      </> : null}
      {arrowP > 0 ? <g opacity={arrowP}>
        <path d={ad} fill="none" stroke={arrowC} strokeWidth={5} strokeDasharray={`${1200 * arrowP} 1200`} />
        {arrowP > 0.9 ? <path d={tip(right + 6, ay1)} fill={arrowC} /> : null}
      </g> : null}
    </Svg>
    <Illus x={1080} y={300} />
    <div style={{position: 'absolute', left: 1080, top: 360, fontFamily: mono, fontSize: 30, fontWeight: 700, opacity: S.ease('first', 16, 20), lineHeight: 1.6}}>
      <div style={{opacity: 1 - 0.6 * S.lin('change', 12, 26)}}><span style={{color: ST.review}}>PendingReview</span><span style={{color: C.dim}}> ⇒ </span><span style={{color: ST.pub}}>Published</span></div>
      {S.on('change', 26) ? <div style={{opacity: S.ease('change', 16, 26)}}><span style={{color: ST.review}}>PendingReview</span><span style={{color: C.dim}}> ⇒ </span><span style={{color: ST.sched}}>Scheduled</span><span style={{color: C.dim}}> ⇒ </span><span style={{color: ST.pub}}>Published</span></div> : null}
    </div>
    {S.on('easy') ? <div style={{position: 'absolute', left: 1080, top: 560, opacity: S.ease('easy', 16), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>the new card: easy</div> : null}
    {S.on('pr', 10) ? <div style={{position: 'absolute', left: 1080, top: 610, opacity: S.ease('pr', 16, 10), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: S.on('change', 34) ? C.green : C.red}}>{S.on('change', 34) ? 'the old card: changed too' : 'the old card still points past it'}</div> : null}
  </>);
};

// ------------------------------------------------------------------ S0304 The same lines again (flannel)
const SZ0 = E0277_SELF.split('\n')[0].indexOf('the size'), BX0 = E0277_SELF.split('\n')[6].indexOf('`Box<Self>`');
const SELVES: {k: StateKey; t: string}[] = [{k: 'draft', t: 'Draft · approve'}, {k: 'review', t: 'PendingReview · request_review'}, {k: 'pub', t: 'Published · request_review'}, {k: 'pub', t: 'Published · approve'}];
const CUTS: {card: 0 | 1; line: number; c0: number; w: string}[] = [{card: 0, line: 0, c0: 7, w: 'request_review'}, {card: 0, line: 2, c0: 28, w: 'request_review'}, {card: 1, line: 0, c0: 7, w: 'approve'}, {card: 1, line: 2, c0: 28, w: 'approve'}];
export const S0304: React.FC = () => {
  const S = useS();
  const TX = 480, TY = 440, TS = 26, tg = rustGeom(TX, TY, TS);
  const land = S.at('could', 46);
  const gather = smooth(S.lin('could', 22)), lift = smooth(S.lin('could', 22, 22));
  const back = smooth(S.lin('nobody', 26));
  const firstOut = 1 - S.lin('post', 12);
  const mg = msgGeom(300, 708, 22);
  // the flannel part
  const PS = 24, wOf = (c: string) => Math.round(Math.max(...c.split('\n').map(l => l.length)) * PS * 0.6 + 72), WRR = wOf(POST_RR), WAP = wOf(POST_AP), GAP = 14;
  const FX0 = Math.round((1920 - (WRR + GAP + WAP)) / 2) - 10, FY0 = 380, FW = WRR + GAP + WAP + 20, FH = 260;
  const cloth = lerp(0, 0.5, smooth(S.lin('same', 26))) * (1 - smooth(S.lin('macro', 30, 30)));
  return (<>
    <H at="second" color={C.orange}>The same lines again</H>
    {firstOut > 0 ? <div style={{position: 'absolute', inset: 0, opacity: firstOut}}>
      {SELVES.map((sv, i) => {
        const x0 = 330 + i * 420, y0 = 310;
        const gx = lerp(x0, 960, gather), gy = y0;
        const lx = lerp(gx, tg.colX(8) + 2 * TS * 0.6, lift), ly = lerp(gy, tg.lineY(3), lift);
        const x = S.on('nobody') ? lerp(tg.colX(8) + 2 * TS * 0.6, x0, back) : lx, y = S.on('nobody') ? lerp(tg.lineY(3), y0, back) : ly;
        const inChip = S.on('nobody') ? back : 1 - lift;
        const show = S.on('nobody') ? 1 : S.f >= land ? 0 : i === 0 ? 1 : 1 - gather;
        if (!S.on('most') || show <= 0.01) return null;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x - 120 * inChip - 40 * (1 - inChip), top: y - 40 * inChip - 20 * (1 - inChip), width: 240 * inChip + 80 * (1 - inChip), height: 80 * inChip + 40 * (1 - inChip), borderRadius: 14, background: rgba(R.code, inChip), border: `3px solid ${rgba(ST[sv.k], inChip)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: lerp(TS, 36, inChip), opacity: show * S.ease('most', 14, i * 6)}}>{paintRust('self')}</div>
            {inChip > 0.6 ? <div style={{position: 'absolute', left: x - 200, top: y - 82, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: ST[sv.k], opacity: show * S.ease('most', 14, i * 6) * span(inChip, 0.6, 1) * (S.on('nobody') ? 1 : 1 - gather)}}>{sv.t}</div> : null}
          </React.Fragment>
        );
      })}
      <RustCard code={DEFAULT_TRAIT} x={TX} y={TY} s={TS} at="could" d={22} lineAt={[undefined, undefined, undefined, land, undefined]} hl={[{line: 3, at: land, color: C.gold}]}>
        {S.on('nobody') ? <div style={{position: 'absolute', left: tg.colX(DEFAULT_TRAIT.split('\n')[2].indexOf('Self')) - TX - 4, top: tg.lineTop(2) - TY, width: 4 * TS * 0.6 + 8, height: tg.lh, borderRadius: 6, border: `3px solid ${C.red}`, opacity: S.ease('nobody', 12, 20)}} /> : null}
      </RustCard>
      <CompilerMessage text={E0277_SELF} x={300} y={708} s={22} at="no" />
      {S.on('size') ? <div style={{position: 'absolute', left: mg.colX(SZ0) - 4, top: mg.lineTop(0) + mg.lh - 4, width: (E0277_SELF.split('\n')[0].length - SZ0) * mg.cw + 8, height: 4, borderRadius: 2, background: C.red, opacity: S.ease('size', 12)}} /> : null}
      {S.on('box') ? <div style={{position: 'absolute', left: mg.colX(BX0) - 4, top: mg.lineTop(6) - 2, width: (E0277_SELF.split('\n')[6].length - BX0) * mg.cw + 8, height: mg.lh + 4, borderRadius: 6, border: `3px solid ${C.gold}`, opacity: S.ease('box', 12)}} /> : null}
    </div> : null}
    {S.on('post') ? <>
      <Fx x={FX0} y={FY0} w={FW} h={FH} effects={cloth > 0.001 ? [flannel({amount: cloth, size: 120, softness: 0.25, baseColor: '#6d4fb3', stripeColor: '#1c1430'})] : []}>
        <RustCard code={POST_RR} x={10} y={18} s={PS} at="post" d={8} />
        <RustCard code={POST_AP} x={10 + WRR + GAP} y={18} s={PS} at="post" d={14} />
      </Fx>
      {cloth > 0.001 ? CUTS.map((c, i) => {
        const g = rustGeom(FX0 + 10 + (c.card ? WRR + GAP : 0), FY0 + 18, PS);
        return <div key={i} style={{position: 'absolute', left: g.colX(c.c0) - 3, top: g.lineTop(c.line), height: g.lh, padding: '0 3px', background: R.code, borderRadius: 4, fontFamily: mono, fontSize: PS, lineHeight: `${g.lh}px`, whiteSpace: 'pre'}}>{paintRust(c.w)}</div>;
      }) : null}
      {S.on('same', 20) ? <div style={{position: 'absolute', left: 0, width: 1920, top: 700, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.ease('same', 16, 20)}}>one cloth, one word cut out</div> : null}
      {S.on('macro') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 780, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold, opacity: S.ease('macro', 16, 20)}}>a macro: a piece of code that writes code</div> : null}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0305 One more sentence (pause; whiteNoise)
export const S0305: React.FC = () => {
  const S = useS();
  const dim = useGapDim(), after = useAfterGap();
  const KX = 110, KY = 206, KS = 1.05, gq = cageGeo(KX, KY, KS);
  const P = (x: number, y: number) => `${KX + x * KS},${KY + y * KS}`;
  const [lx, ly] = gq.lever(0);
  // the hand rests on the add_text lever; after the fix, it pushes and the lever holds
  const push = S.on('draft', 40) ? pulse(S.f, S.at('draft', 40), 10, 16, 12) : 0;
  const pull0 = S.on('fix') ? 0.06 * push : pulse(S.f, S.at('cake', 16), 12, 14, 14);
  const ang = lerp(-38, 30, smooth(pull0)) * Math.PI / 180;
  const knob: [number, number] = [lx + 78 * KS * Math.cos(ang), ly + 78 * KS * Math.sin(ang)];
  const jitter = S.on('fix') && push > 0.6 ? Math.sin(S.f * 2.3) * 3 : 0;
  // the new words run in after the answer, then crackle for half a second
  const run = S.lin('ans', 18, 6);
  const noise = S.on('ans', 24) ? Math.sin(Math.PI * span(S.f - S.at('ans', 24), 0, 15)) : 0;
  const NEW = ', and then a whole cake';
  const W = gq.win.w, Hh = gq.win.h;
  const bent = smooth(S.lin('fix', 30));
  // rods, in cage coordinates: past the card (old), then through it (fixed)
  const rodOld = `M${P(520, 190)} L${P(472, 190)} L${P(472, 560)} L${P(456, 577)}`;
  const rodNew = `M${P(520, 190)} L${P(472, 190)} L${P(472, lerp(300, 300, bent))} L${P(lerp(472, 404, bent), lerp(300, 330, bent))} L${P(lerp(472, 404, bent), lerp(560, 440, bent))} L${P(472, lerp(560, 470, bent))} L${P(472, 560)} L${P(456, 577)}`;
  const nl = S.on('notice') ? S.ease('notice', 16) : 0;
  const ul = {x: gq.win.x + W / 2 - 150, y: gq.win.y + Hh * 0.78 + 18};
  return (<>
    <div style={{opacity: dim}}><H at="q" color={C.green}>One more sentence</H></div>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <Svg>
        <Cage x={KX} y={KY} s={KS} pull={[pull0, 0, 0]} winDark={0} litLever={S.on('never') && !S.on('fix') ? 0 : -1} strip={<>
          <text x={CAGE.strip.x + 12} y={CAGE.strip.y + 24} fontFamily={FONT} fontSize={19} fontWeight={800} fill="#1b1a17">I ate a salad for lunch today</text>
          {S.on('ans', 6) ? <text x={CAGE.strip.x + 12} y={CAGE.strip.y + 48} fontFamily={FONT} fontSize={19} fontWeight={800} fill="#1b1a17">{NEW.slice(0, Math.ceil(NEW.length * run))}</text> : null}
        </>}>
          <RuleCard x={CAGE.slot.x + CAGE.slot.w / 2} y={CAGE.slot.y + CAGE.slot.h / 2 + 6} k="pub" s={CARD_IN} />
        </Cage>
        {S.on('never') ? <path d={rodNew} fill="none" stroke="#e0b65a" strokeWidth={6} strokeLinejoin="round" strokeDasharray={`${1400 * S.ease('never', 18)} 1400`} /> : null}
        <Hand x={knob[0] + 4 + jitter} y={knob[1] - 4 + 10 * push} s={0.42} grip={0.6} o={S.ease('q', 16)} />
      </Svg>
      <div style={{position: 'absolute', left: gq.win.x, top: gq.win.y, width: W, height: Hh, borderRadius: 8, overflow: 'hidden', background: 'radial-gradient(circle at 50% 60%, #f4dc94, #b8d996 55%, #5c8f5a)'}}>
        <svg width={W} height={Hh} style={{position: 'absolute', left: 0, top: 0}}><Butterfly x={W / 2} y={24} s={0.18} open={0.85 + 0.15 * Math.sin(S.f / 9)} /></svg>
        <div style={{position: 'absolute', left: 0, width: W, top: Hh * 0.38, textAlign: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 800, color: '#1b1a17'}}>I ate a salad for lunch today</div>
      </div>
      {/* the new words, in their own raster so the noise touches nothing else */}
      {S.on('ans', 6) ? <Fx x={gq.win.x + 20} y={gq.win.y + Hh * 0.66} w={W - 40} h={36} effects={noise > 0.01 ? [whiteNoise({amount: noise, seed: 3})] : []}>
        <div style={{position: 'absolute', inset: 0, textAlign: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 800, color: '#1b1a17', background: 'transparent'}}>{NEW.slice(0, Math.ceil(NEW.length * run))}</div>
      </Fx> : null}
      {nl > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'visible'}}><path d={`M${ul.x + 30},${ul.y} L${ul.x + 30 + 270 * nl},${ul.y}`} stroke={C.red} strokeWidth={4} strokeLinecap="round" /></svg> : null}
    </div>
    <div style={{opacity: S.on('q') ? 1 : 0}}>
      <RustCard code={LATE_CALL} x={1040} y={262} s={24} at="cake" hl={[{line: 0, at: 'cake', d: 10, color: C.gold, from: 14, to: 39}]} />
      {S.on('cake') ? <Illus x={1042} y={222} t="for example" /> : null}
    </div>
    <Question at="cake" x={1040} y={390} w={800}>It's published. Then <span style={{fontFamily: mono, color: C.blue}}>add_text</span> again. What do readers see?</Question>
    <Ring x={1440} y={800} />
    {after > 0 ? <TerminalCard x={1040} y={400} s={24} at="ans" cmd="cargo run" lines={[{t: LATE_OUT, at: 'ans', d: 24, c: C.text}]} /> : null}
    {S.on('nobody') ? <div style={{position: 'absolute', left: 1040, top: 590, opacity: S.ease('nobody', 14), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.red}}>nobody reviewed those words</div> : null}
    {S.on('never', 20) ? <div style={{position: 'absolute', left: 1040, top: 634, opacity: S.ease('never', 14, 20), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: S.on('fix', 30) ? C.green : C.gold}}>{S.on('fix', 30) ? 'now the card decides' : 'add_text never asks the state'}</div> : null}
    <RustCard code={DRAFT_TEXT} x={1040} y={700} s={22} at="draft" title="impl State for Draft" border={ST.draft} />
    {S.on('notice', 20) ? <div style={{position: 'absolute', left: 1040, top: 930, opacity: S.ease('notice', 14, 20), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>nothing in the program told you</div> : null}
  </>);
};
