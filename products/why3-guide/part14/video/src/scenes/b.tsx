// Chapter 2: what C extraction accepts.
import React from 'react';
import {halftone} from '@remotion/effects/halftone';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, W, GEN, CodeAt, Mark, Lb, Term, ChipAt, m, YN, Tx, lerp, clamp01, mix, tok} from './_shared';
import {SV_W, SV_C, SP_W, SP_C, ALIAS_C} from './_code';
import {REC, BACK, KEPT, CHANGED, APART, SAME} from '../model';
const SRC = 'copied from the source';

// ================================================================ S0201 Only fixed sizes print (halftone)
const ROWS = [16, 32, 64], BH = 44, RY = (i: number) => 376 + i * 128, RX0 = 250, PXB = 9;
const tone = 'linear-gradient(90deg, #2a4a86, #7fb2ff 55%, #dbe9ff)';
const Bars: React.FC<{dx: number; dy: number; clip?: number}> = ({dx, dy, clip}) => (
  <>{ROWS.map((b, i) => [0, 1].map(u => {
    const w = Math.max(0, Math.min(b * PXB, clip === undefined ? 9999 : clip - RX0));
    return w > 0 ? <div key={`${i}${u}`} style={{position: 'absolute', left: RX0 - dx, top: RY(i) + u * (BH + 6) - dy, width: w, height: BH, overflow: 'hidden', color: C.text}}><div style={{width: b * PXB, height: BH, background: tone}} /></div> : null;
  }))}</>
);
export const S0201: React.FC = () => {
  const S = useS();
  const sw = lerp(200, 880, S.lin('print', 46, 4));
  const printed = S.on('print', 4);
  const row = (k: string, y: number, ok: boolean, head: React.ReactNode, sub: React.ReactNode) => (
    <In at={k} x={1130} y={y} w={690} from="left"><div style={{display: 'flex', gap: 22, alignItems: 'flex-start', boxSizing: 'border-box', padding: '18px 22px', borderRadius: 16, background: rgba(C.panel2, 0.85), border: `2px solid ${rgba(ok ? W.proved : W.invalid, 0.6)}`, color: C.text}}>
      <YN ok={ok} s={44} /><div style={{color: C.text}}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>{head}</div><div style={{fontFamily: FONT, fontSize: 27, color: C.slate, marginTop: 4, lineHeight: 1.3}}>{sub}</div></div></div></In>
  );
  return (
    <>
      <H color={GEN}>Numbers and truth values</H>
      <div style={{position: 'absolute', left: RX0, top: 258, width: 64 * PXB + 170, height: 56, background: 'linear-gradient(90deg, transparent, #7fb2ff 22%, #c5dbff 50%, #7fb2ff 78%, transparent)', opacity: S.lin('int', 12), borderRadius: 4}} />
      <Lb at="int" x={100} y={262} s={38} mono wt={800}>int</Lb>
      <Lb at="int" d={8} x={RX0 + 190} y={316} s={24} c={C.dim} it wt={500}>unbounded in both directions</Lb>
      {ROWS.map((b, i) => <Lb key={b} at="int" d={14 + i * 6} x={100} y={RY(i) + 26} s={32} wt={700}>{b} bits</Lb>)}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, color: C.text, opacity: S.lin('int', 12, 20), clipPath: printed ? `inset(0 0 0 ${sw}px)` : undefined}}><Bars dx={0} dy={0} /></div>
      {printed ? <Fx x={230} y={RY(0) - 10} w={640} h={380} effects={[halftone({shape: 'circle', dotSize: 11, dotSpacing: 11, invert: true, colorMode: 'source'})]}><Bars dx={230} dy={RY(0) - 10} clip={sw} /></Fx> : null}
      {printed && sw < 878 ? <div style={{position: 'absolute', left: sw - 16, top: RY(0) - 24, width: 32, height: 388, borderRadius: 16, background: 'linear-gradient(90deg,#4a5573,#d7deeb 45%,#5b6785)', boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}} /> : null}
      {ROWS.map((b, i) => [0, 1].map(u => <Lb key={`${b}${u}`} at="print" d={14 + i * 12} x={RX0 + b * PXB + 22} y={RY(i) + u * (BH + 6) + 2} s={30} mono c={C.teal}>{u ? 'u' : ''}int{b}_t</Lb>))}
      {/* the unbounded integer has no dot size */}
      {S.on('blank') ? <div style={{opacity: S.lin('blank', 12), color: C.text}}>
        <div style={{position: 'absolute', left: RX0, top: 782, width: 64 * PXB, height: 60, boxSizing: 'border-box', border: `3px dashed ${rgba(W.invalid, 0.8)}`, borderRadius: 6}} />
        <Lb x={100} y={788} s={38} mono wt={800}>int</Lb><div style={{position: 'absolute', left: RX0 + 64 * PXB + 22, top: 786}}><YN ok={false} s={50} /></div>
        <Lb x={RX0} y={856} s={28} c={W.invalid}>blank: C has no unbounded integer type</Lb></div> : null}
      {row('bool', 262, true, <>{m('bool')} becomes C {m('int')}</>, <>with the bitwise operators of {m('bool.Bool')}</>)}
      {row('str', 432, true, <>characters and strings, partly</>, <>through {m('mach.c.String')}</>)}
      {row('flt', 602, false, <>floating point</>, 'not supported yet')}
      <Term at="int" d={16} x={1130} y={790} w={690} c={C.teal} word="mach.int">machine integers: 16, 32 or 64 bits, signed or unsigned</Term>
      <Illus x={100} y={944} at="print" />
    </>
  );
};

// ================================================================ S0202 By value: a shoebox
const Shoe: React.FC<{x: number; y: number; c: string; flip?: boolean; k?: number}> = ({x, y, c, flip, k = 1}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -k : k},${k})`}>
    <path d="M-60,-34 Q-40,-44 -22,-36 Q-6,-10 34,-4 Q64,0 62,22 L-62,22 Q-66,-6 -60,-34 Z" fill={c} stroke="#0a0f1f" strokeWidth={3} /><rect x={-64} y={20} width={128} height={11} rx={5} fill="#f1ead8" stroke="#0a0f1f" strokeWidth={2} />
    <path d="M-16,-28 L-2,-38 M-4,-18 L8,-30 M10,-11 L20,-22" stroke="#f1ead8" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const BoxSB: React.FC<{x: number; y: number; label: string; lid: number; vals: [number | null, number | null]; o?: number}> = ({x, y, label, lid, vals, o = 1}) => (
  <g transform={`translate(${x},${y})`} opacity={o}>
    {/* inside */}
    <rect x={0} y={0} width={420} height={150} fill="#4a3622" stroke="#2a1d10" strokeWidth={4} />
    {vals[0] !== null ? <><Shoe x={115} y={96} c="#5b9dff" /><Tx x={115} y={36} s={30} mono c="#fff1d6">x = {vals[0]}</Tx></> : null}
    {vals[1] !== null ? <><Shoe x={305} y={96} c="#ff9d4d" flip /><Tx x={305} y={36} s={30} mono c="#fff1d6">y = {vals[1]}</Tx></> : null}
    <rect x={-10} y={130} width={440} height={96} rx={6} fill="#c08a52" stroke="#5b3b1c" strokeWidth={4} /><Tx x={210} y={192} s={40} mono c="#2a1a0a">{label}</Tx>
    {/* lid */}
    <g transform={`translate(0,${lerp(-110, 0, lid)}) rotate(${(1 - lid) * -9} 210 -20)`} opacity={clamp01(lid * 3)}><rect x={-18} y={-26} width={456} height={162} rx={8} fill="#a97442" stroke="#5b3b1c" strokeWidth={4} /></g>
  </g>
);
export const S0202: React.FC = () => {
  const S = useS();
  const open2 = S.lin('byval', 14), t1 = S.ease('fill', 22), t2 = S.ease('fill', 22, 8), ret = S.ease('ret', 24), shut = S.ease('shut', 18);
  const ax = 120, nx = 690 + ret * 60, by = 660;
  const card = (t: number, from: number, to: number, txt: string) => t > 0 && t < 1 ? <g transform={`translate(${lerp(ax + from, nx + to, t)},${by - 10 - Math.sin(Math.PI * t) * 130})`}><rect x={-62} y={-26} width={124} height={48} rx={8} fill="#f7f1de" stroke="#b3a377" strokeWidth={3} /><Tx x={0} y={9} s={30} mono c="#2a2416">{txt}</Tx></g> : null;
  return (
    <>
      <H color={GEN}>Records that can't change: by value</H>
      <CodeAt at="rec" x={100} y={225} w={760} size={26} code={SV_W} title="WhyML" tag={SRC} kind="proved" hl={S.on('swap') ? [3] : []} hlColor={C.teal} />
      <CodeAt at="rec" d={8} x={1230} y={225} w={590} size={26} lang="c" code={SV_C} title="C" tag="generated" kind="generated" hl={S.on('ret') ? [10] : S.on('fill') ? [8, 9] : S.on('byval') ? [6] : []} hlColor={C.gold} />
      <Svg>
        <g opacity={S.lin('rec', 12, 10)}><BoxSB x={ax} y={by} label="a" lid={shut} vals={[KEPT.x, KEPT.y]} /></g>
        {open2 > 0 ? <BoxSB x={nx} y={by} label={ret > 0.5 ? 'returned' : 'r'} lid={0} vals={[t2 >= 1 ? BACK.x : null, t1 >= 1 ? BACK.y : null]} o={open2} /> : null}
        {card(t1, 115, 305, `${REC.x}`)}{card(t2, 305, 115, `${REC.y}`)}
      </Svg>
      <Lb at="byval" d={8} x={ax} y={520} s={28} c={C.slate} wt={500} out="shut">the caller's record</Lb>
      <Lb at="byval" d={8} x={690} y={520} s={28} c={C.slate} wt={500} out="ret">a fresh record inside swap</Lb>
      <Lb at="ret" d={10} x={750} y={910} s={32} c={C.gold} wt={800}>{m(`{ x = ${BACK.x}; y = ${BACK.y} }`, C.gold)}</Lb>
      <Lb at="shut" d={10} x={ax} y={910} s={32} c={C.text} wt={700}>still {m(`{ x = ${KEPT.x}; y = ${KEPT.y} }`)}</Lb>
      <Illus x={100} y={970} at="rec" />
      <Term at="byval" d={10} x={1230} y={730} w={590} word="by value">the function gets its own copy of the record</Term>
    </>
  );
};

// ================================================================ S0203 By pointer: a glovebox
type P = [number, number];
const SLX: P = [390, 690], SLY: P = [660, 690], TRAY: P = [940, 690], RL: P = [300, 830], RR: P = [900, 830];
const along = (S: ReturnType<typeof useS>, pts: [number, P][]): P => {
  const ts = pts.map(p => p[0]);
  const ez = (t: number) => t * t * (3 - 2 * t);
  return [0, 1].map(k => interpolate(S.f, ts, pts.map(p => p[1][k]), {...CL, easing: ez})) as P;
};
export const S0203: React.FC = () => {
  const S = useS();
  const a = (k: string, d: number) => S.at(k, d);
  const R = along(S, [[a('tmp', 0), RR], [a('tmp', 10), SLY], [a('tmp', 14), SLY], [a('tmp', 28), TRAY], [a('tmp', 40), RR], [a('put', 0) - 10, RR], [a('put', 2), TRAY], [a('put', 5), TRAY], [a('put', 24), SLX], [a('put', 40), RR]]);
  const L = along(S, [[a('cpy', 0), RL], [a('cpy', 8), SLX], [a('cpy', 11), SLX], [a('cpy', 26), SLY], [a('cpy', 40), RL]]);
  const tmp = S.f >= a('tmp', 28), cp = S.f >= a('cpy', 26), pt = S.f >= a('put', 24);
  const x = pt ? CHANGED.x : REC.x, y = cp ? CHANGED.y : REC.y;
  const carry = (t0: number, t1: number, at: P, v: number) => S.f >= t0 && S.f < t1 ? <g transform={`translate(${at[0]},${at[1] - 12})`}><circle r={34} fill={C.gold} stroke="#5d4310" strokeWidth={4} /><Tx x={0} y={14} s={42} mono c="#2a1e05">{v}</Tx></g> : null;
  const glove = (h: P, port: P) => <g><path d={`M${port[0]},${port[1]} Q${(port[0] + h[0]) / 2 + 30},${(port[1] + h[1]) / 2 + 30} ${h[0]},${h[1] + 40}`} fill="none" stroke="#c46a3c" strokeWidth={46} strokeLinecap="round" /><circle cx={h[0]} cy={h[1] + 34} r={30} fill="#d87d4c" stroke="#8a431f" strokeWidth={3} /><path d={`M${h[0] - 22},${h[1] + 18} v-26 M${h[0]},${h[1] + 10} v-30 M${h[0] + 22},${h[1] + 18} v-26`} stroke="#d87d4c" strokeWidth={15} strokeLinecap="round" /></g>;
  const slot = (p: P, name: string, v: string, hot: boolean) => <g><rect x={p[0] - 72} y={p[1] - 66} width={144} height={108} rx={14} fill="#12203c" stroke={hot ? C.gold : '#7fb2ff'} strokeWidth={4} /><Tx x={p[0]} y={p[1] + 8} s={54} mono>{v}</Tx><Tx x={p[0]} y={p[1] - 82} s={32} mono c={C.slate}>{name}</Tx></g>;
  const on = S.on('byref');
  const hl = S.on('put') ? [10] : S.on('cpy') ? [9] : S.on('tmp') ? [8] : S.on('byref') ? [6] : [];
  return (
    <>
      <H color={GEN}>Records that can change: by pointer</H>
      <CodeAt at="rec" x={100} y={225} w={850} size={26} code={SP_W} title="WhyML" tag={SRC} kind="proved" />
      <CodeAt at="rec" d={8} x={1190} y={225} w={630} size={26} lang="c" code={SP_C} title="C" tag="generated; #include added" kind="generated" hl={hl} hlColor={C.gold} />
      <Svg>
        <g opacity={S.lin('rec', 12, 8)}>
          <rect x={130} y={520} width={960} height={400} rx={30} fill="rgba(140,190,230,0.10)" stroke="#8fb4d8" strokeWidth={7} /><rect x={112} y={908} width={996} height={34} rx={12} fill="#39466f" stroke="#6b7ba8" strokeWidth={4} />
          <path d="M170,560 L300,540 M170,610 L230,598" stroke="#dcefff" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
          {slot(SLX, 'x', String(x), pt && !S.on('put', 60))}{slot(SLY, 'y', String(y), cp && !S.on('put'))}
        </g>
        {S.on('tmp') ? <g opacity={S.lin('tmp', 8)}><rect x={TRAY[0] - 76} y={TRAY[1] + 28} width={152} height={16} rx={8} fill="#8f9bb8" /><Tx x={TRAY[0]} y={TRAY[1] - 82} s={32} mono c={C.slate}>tmp</Tx>{tmp && S.f < a('put', 3) ? <Tx x={TRAY[0]} y={TRAY[1] + 10} s={54} mono c={C.gold}>{REC.y}</Tx> : null}</g> : null}
        {[RL, RR].map((p, i) => <g key={i} opacity={S.lin('rec', 12, 8)}><ellipse cx={p[0]} cy={p[1] + 30} rx={62} ry={42} fill="#0a0f1f" stroke="#c8cfdf" strokeWidth={7} /></g>)}
        {on ? <g opacity={S.lin('byref', 12)}>{glove(L, [RL[0], RL[1] + 46])}{glove(R, [RR[0], RR[1] + 46])}</g> : null}
        {carry(a('tmp', 12), a('tmp', 28), R, REC.y)}{carry(a('cpy', 10), a('cpy', 26), L, REC.x)}{carry(a('put', 3), a('put', 24), R, REC.y)}
        {on ? <><Tx x={RL[0]} y={990} s={32} mono c="#f0a27c" o={S.lin('byref', 12)}>{'a->'}</Tx><Tx x={RR[0]} y={990} s={32} mono c="#f0a27c" o={S.lin('byref', 12)}>{'a->'}</Tx></> : null}
      </Svg>
      <Illus x={510} y={964} at="rec" />
      <Lb at="rec" d={10} x={130} y={468} s={28} c={C.slate} wt={500}>the caller's own record</Lb>
      <Term at="byref" d={10} x={1190} y={730} w={630} word="by reference">the function works on the caller's record through a pointer</Term>
      <Lb at="all" x={1190} y={850} s={34} c={C.gold} wt={800}>the record is now {m(`{ x = ${CHANGED.x}; y = ${CHANGED.y} }`, C.gold)}</Lb>
      <Lb at="all" d={10} x={1190} y={902} s={30} c={C.slate}>and nothing is returned</Lb>
    </>
  );
};

// ================================================================ S0204, S0205 two pocket watches
const Watch: React.FC<{x: number; y: number; name: string; open?: number; rec?: string; ret?: string}> = ({x, y, name, open = 0, rec, ret}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M0,-196 Q-70,-262 -150,-236 Q-250,-200 -300,-250" fill="none" stroke="#c9a24a" strokeWidth={8} strokeDasharray="12 7" /><circle cx={0} cy={-206} r={24} fill="none" stroke="#c9a24a" strokeWidth={9} /><rect x={-17} y={-190} width={34} height={26} rx={6} fill="#c9a24a" />
    <circle r={168} fill="#e9c877" stroke="#8a6a24" strokeWidth={8} /><circle r={144} fill="#fbf6e6" stroke="#b08d3c" strokeWidth={4} />
    {open > 0.5 ? <g><Tx x={0} y={-58} s={26} c="#6b5a2c">caller's record</Tx><Tx x={0} y={-14} s={44} mono c="#1c1a12">{rec}</Tx><Tx x={0} y={42} s={26} c="#6b5a2c">returned</Tx><Tx x={0} y={86} s={ret && ret.length > 8 ? 34 : 44} mono c="#1c1a12">{ret}</Tx></g> : null}
    <g transform={`translate(0,-160) scale(1,${Math.cos(Math.PI * Math.min(1, open) * 0.86)}) translate(0,160)`}>
      <circle r={166} fill={open > 0.58 ? '#a98434' : '#dcb55a'} stroke="#8a6a24" strokeWidth={8} /><circle r={136} fill="none" stroke="#a98434" strokeWidth={4} />
      {open < 0.5 ? <><Tx x={0} y={14} s={44} c="#5c4310" w={800}>{name}</Tx><path d="M-70,44 Q0,66 70,44 M-70,-44 Q0,-66 70,-44" fill="none" stroke="#8a6a24" strokeWidth={4} /></> : null}
    </g>
  </g>
);
export const S0204: React.FC = () => (
  <>
    <H color={C.amber}>Your turn: what does the caller hold?</H>
    <Lb at="q" x={100} y={240} s={42} mono wt={700}>a = {'{ x = 1; y = 2 }'}   <span style={{color: C.dim}}>then</span>   swap a</Lb>
    <Svg><Watch x={420} y={560} name="by value" /><Watch x={1060} y={560} name="by pointer" /></Svg>
    {([['val', 420], ['ptr', 1060]] as const).map(([k, x]) => (
      <React.Fragment key={k}>
        <Lb at={k} x={x - 290} y={776} w={580} center s={34}>caller's record afterwards: <span style={{color: C.amber, fontWeight: 800}}>?</span></Lb>
        <Lb at={k} d={6} x={x - 290} y={832} w={580} center s={34}>returned: <span style={{color: C.amber, fontWeight: 800}}>?</span></Lb>
      </React.Fragment>))}
    <Illus x={100} y={950} />
    <Ring x={1630} y={530} />
  </>
);

const FR = [['mach.int integers', 150], ['bool', 570], ['records', 990], ['pointers: ptr', 1410]] as const;
const HOLES = [{x: 150, w: 780}, {x: 990, w: 780}] as const, HY = 600, HH = 330;
const paperBg = (fresh: boolean) => fresh
  ? {backgroundColor: '#1f6a63', backgroundImage: 'radial-gradient(circle at 30px 30px, #3fa395 7px, transparent 8px), radial-gradient(circle at 60px 60px, #174f4a 10px, transparent 11px)', backgroundSize: '60px 60px'}
  : {backgroundColor: '#6f7f80', backgroundImage: 'radial-gradient(circle at 30px 30px, #8d9a99 7px, transparent 8px), radial-gradient(circle at 60px 60px, #657475 10px, transparent 11px)', backgroundSize: '60px 60px'};
export const S0205: React.FC = () => {
  const S = useS();
  const out = 1 - S.lin('wall', 10), g = S.ease('gone', 26);
  const frame = (x: number, y: number, w: number, h: number, t: string, o = 1, dy = 0, ok = true) => (
    <div key={t} style={{position: 'absolute', left: x, top: y + dy, width: w, height: h, boxSizing: 'border-box', opacity: o, border: '14px solid #7a5327', outline: '3px solid #3d2810', background: '#f3ead4', boxShadow: '0 16px 26px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: '#2a2418', whiteSpace: 'nowrap'}}>{ok ? <YN ok s={38} /> : null}{t}</div>
  );
  return (
    <>
      <H color={GEN}>{S.on('wall') ? 'What has no C form' : 'Answer: copied, or changed in place'}</H>
      {out > 0 ? <div style={{opacity: out, color: C.text}}>
        <Svg><g transform="translate(560,680) scale(0.98)"><Watch x={0} y={0} name="by value" open={S.ease('val', 18)} rec={`{${KEPT.x}, ${KEPT.y}}`} ret={`{${BACK.x}, ${BACK.y}}`} /></g><g transform="translate(1360,680) scale(0.98)"><Watch x={0} y={0} name="by pointer" open={S.ease('ptr', 18)} rec={`{${CHANGED.x}, ${CHANGED.y}}`} ret="nothing" /></g></Svg>
        <Lb at="val" x={260} y={880} w={600} center s={44} wt={800}>by value</Lb><Lb at="ptr" x={1060} y={880} w={600} center s={44} wt={800}>by pointer</Lb>
      </div> : null}
      {S.on('wall') ? <div style={{opacity: 1 - 0, color: C.text}}>
        <div style={{position: 'absolute', left: 100, top: 232, width: 1720, height: 770, borderRadius: 10, opacity: S.lin('wall', 12), ...paperBg(false), boxShadow: 'inset 0 0 120px rgba(20,24,30,0.55)'}} />
        {FR.map(([t, x], i) => <div key={t} style={{opacity: S.lin('wall', 10, 6 + i * 3), color: C.text}}>{frame(x, 282, 360, 220, t)}</div>)}
        {g > 0 ? <Fx x={100} y={HY - 40} w={1720} h={HH + 80} effects={[outline({width: 7, color: '#f6efdc', opacity: 1})]}>
          {HOLES.map((h, i) => <div key={i} style={{position: 'absolute', left: h.x - 100, top: 40, width: h.w, height: HH, ...paperBg(true)}} />)}
        </Fx> : null}
        {HOLES.map((h, i) => g < 1 ? <div key={i} style={{opacity: S.lin('wall', 10, 18), color: C.text}}>{frame(h.x, HY, h.w, HH, i ? 'algebraic types' : 'WhyML arrays', 1 - g, -g * 260, false)}</div> : null)}
        {([['arr', 0], ['alg', 1]] as const).map(([k, i]) => S.on(k) ? (
          <div key={k} style={{position: 'absolute', left: HOLES[i].x + 34, top: HY + 30, width: HOLES[i].w - 68, opacity: S.lin(k, 12), color: C.text, fontFamily: FONT, textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 44, fontWeight: 800, color: C.text}}><YN ok={false} s={50} />{i ? 'algebraic types' : 'WhyML arrays'}</div>
            <div style={{fontSize: 34, fontWeight: 600, marginTop: 20, color: C.text}}>{i ? 'not even plain enumerations' : <>use {m('ptr', C.gold)} from {m('mach.c.C', C.gold)} instead</>}</div>
            <div style={{fontFamily: MONO, fontSize: 29, fontWeight: 700, marginTop: 44, color: i ? '#f6efdc' : C.text, whiteSpace: 'pre'}}>{i ? 'type color = Red | Green | Blue' : 'a: ptr int64'}</div>
          </div>) : null)}
        {S.on('alg') ? <Illus x={1000} y={956} at="alg" d={8} /> : null}
      </div> : null}
    </>
  );
};

// ================================================================ S0206 Two pointers never overlap: telephone extensions
const Phone: React.FC<{x: number; y: number; t: string; c: string; lift?: number}> = ({x, y, t, c, lift = 0}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-150} y={74} width={300} height={18} rx={6} fill="#7a5a36" /><path d="M-82,74 L-62,0 L62,0 L82,74 Z" fill={c} stroke="#0a0f1f" strokeWidth={4} /><circle cx={0} cy={40} r={25} fill="#f1ead8" stroke="#0a0f1f" strokeWidth={3} />
    <g transform={`translate(0,${-lift * 34}) rotate(${-lift * 8})`}><path d="M-96,-14 Q-96,-42 -64,-42 L64,-42 Q96,-42 96,-14 L96,4 L58,4 L58,-12 L-58,-12 L-58,4 L-96,4 Z" fill={c} stroke="#0a0f1f" strokeWidth={4} /></g>
    <Tx x={-128} y={50} s={50} mono c={c}>{t}</Tx>
  </g>
);
export const S0206: React.FC = () => {
  const S = useS();
  const mv = S.ease('same', 18);
  const PX = 1080, QX = 1580, MX = 1330, CY = 690;
  const px = lerp(PX, MX, mv), qx = lerp(QX, MX, mv);
  const re = S.on('same', 18);
  const w1 = S.on('same', 24), w2 = S.on('same', 44);
  const pv = re ? (w2 ? '2' : w1 ? '1' : '') : S.on('wp') ? '1' : '', qv = S.on('wq') ? '2' : '';
  const hl = S.on('two') ? [4] : w2 ? [3] : w1 ? [2] : S.on('same') ? [] : S.on('rp') ? [4] : S.on('wq') ? [3] : S.on('wp') ? [2] : [];
  const cord = (x0: number, x1: number, c: string) => <path d={`M${x0 + 82},${420} C${x0 + 150},${520} ${x1 - 100},${540} ${x1},${CY - 62}`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeDasharray="16 5" />;
  const cell = (x: number, v: string, o: number, red = false) => <g opacity={o}><rect x={x - 80} y={CY - 60} width={160} height={120} rx={16} fill="#12203c" stroke={red ? W.invalid : '#8fa3d6'} strokeWidth={5} /><Tx x={x} y={CY + 22} s={68} mono>{v}</Tx></g>;
  const says = (k: string, v: number, c: string, d = 8) => S.on(k, d) ? <g opacity={S.lin(k, 8, d)}><path d={`M${PX - 246},236 h116 q18,0 18,18 v44 q0,18 -18,18 h-20 l14,30 l-44,-30 h-66 q-18,0 -18,-18 v-44 q0,-18 18,-18 Z`} fill={c} /><Tx x={PX - 188} y={292} s={48} mono c="#0a0f1f">{v}</Tx></g> : null;
  return (
    <>
      <H color={W.unknown}>Two pointers never overlap</H>
      <CodeAt at="rule" d={6} x={100} y={240} w={700} size={27} lang="c" code={ALIAS_C} title="C" tag="illustration" kind="generated" hl={hl} hlColor={C.gold} />
      <Term at="rule" d={16} x={100} y={545} w={720} word="aliasing">two names for the same memory</Term>
      <Term at="assume" x={100} y={625} w={720} c={W.unknown} word="ptr is a mutable type">two pointer arguments are assumed not to alias</Term>
      <Svg style={{opacity: S.lin('assume', 14)}}>
        {cord(PX, px, '#5b9dff')}{cord(QX, qx, '#ff9d4d')}
        {cell(px, pv, 1, re && w2)}{mv < 0.98 ? cell(qx, qv, 1 - mv) : null}
        <Phone x={PX} y={340} t="p" c="#5b9dff" lift={S.sp('rp', 2) * (1 - S.lin('same', 10)) + (S.on('two') ? S.sp('two') : 0)} /><Phone x={QX} y={340} t="q" c="#ff9d4d" />
        {mv > 0.9 ? <Tx x={MX} y={CY + 102} s={30} c={W.invalid}>one cell, two names</Tx> : <Tx x={MX} y={CY + 102} s={30} c={C.slate} o={1 - mv * 2}>two cells</Tx>}
        {S.on('same') ? null : says('rp', APART, W.proved)}{says('two', SAME, W.invalid, 4)}
      </Svg>
      <Illus x={1610} y={146} at="assume" />
      <In at="rp" d={14} x={100} y={850} w={820} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}><YN ok s={42} />{m('f(&a, &b)')} returns {m(String(APART), W.proved)}<span style={{color: C.dim, fontWeight: 500}}>what the proof assumes</span></div></In>
      <In at="two" d={8} x={100} y={916} w={1100} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}><YN ok={false} s={42} />{m('f(&a, &a)')} returns {m(String(SAME), W.invalid)}<span style={{color: C.dim, fontWeight: 500}}>nothing in C stops you</span></div></In>
    </>
  );
};

// ================================================================ S0207 Control flow: a water park
const Tube: React.FC<{d: string; w?: number; c?: string; o?: number; dry?: boolean}> = ({d, w = 46, c = '#4fb6dc', o = 1, dry}) => (
  <g opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={dry ? '#6b7591' : '#eaf6fb'} strokeWidth={w + 12} strokeDasharray={dry ? '26 16' : undefined} /><path d={d} stroke={dry ? '#1c2440' : c} strokeWidth={w} /></g>
);
const Rider: React.FC<{x: number; y: number; c?: string; o?: number}> = ({x, y, c = '#ffcf5c', o = 1}) => <g opacity={o}><circle cx={x} cy={y} r={17} fill="none" stroke={c} strokeWidth={9} /><circle cx={x} cy={y} r={7} fill="#8a5a36" /></g>;
export const S0207: React.FC = () => {
  const S = useS();
  // riders move only while the narration is on their slide
  const cyc = (k: string, end: string, d = 0, per = 60) => S.on(k, d) && !S.on(end) ? ((S.f - S.at(k, d)) % per) / per : -1;
  const wide = S.ease('likely', 20, 6), ab = S.ease('inline', 34, 14);
  const lbl = (k: string, x: number, y: number, t: string, ok: boolean, w = 320) => <In at={k} d={4} x={x - w / 2} y={y} w={w} from="pop"><div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}><YN ok={ok} s={36} />{t}</div></In>;
  const RX = 960, RYY = 455;
  const q1 = S.on('inline', 48) ? ((S.f - S.at('inline', 48)) % 70) / 70 : cyc('seq', 'cond', 0, 70), q3 = cyc('loops', 'nomatch', 0, 90);
  const q2 = S.on('likely') ? cyc('likely', 'inline', 0, 64) : cyc('cond', 'loops', 0, 64), q2b = S.on('likely') ? cyc('likely', 'inline', 22, 64) : cyc('cond', 'loops', 32, 64);
  const fork = (t: number, left: boolean): [number, number] => t < 0.4 ? [560, lerp(290, 430, t / 0.4)] : [lerp(560, left ? 470 : 650, (t - 0.4) / 0.6), lerp(430, 620, (t - 0.4) / 0.6)];
  const ang = q3 * 2 * Math.PI - Math.PI / 2;
  const pool = (k: number, x: number, y: number, t: string) => S.on('exits', k * 8) ? <g opacity={S.lin('exits', 10, k * 8)}><Tube d={`M${RX + 130},${lerp(RYY, y, 0.5)} L${x - 40},${y}`} w={26} /><circle cx={x} cy={y} r={44} fill="#4fb6dc" stroke="#eaf6fb" strokeWidth={7} /><Rider x={x} y={y + 2} /><Tx x={x + 64} y={y + 10} s={28} mono a="start">{t}</Tx></g> : null;
  return (
    <>
      <H color={GEN}>Control flow, and two hints</H>
      <div style={{position: 'absolute', left: 100, top: 226, width: 1720, height: 496, borderRadius: 30, background: 'linear-gradient(160deg,#1f4a3c,#183a45)', opacity: S.lin('park', 12), border: '3px solid #2f6a58', boxSizing: 'border-box'}} />
      <Illus x={1610} y={146} />
      <Svg>
        {S.on('seq') ? <g opacity={S.lin('seq', 10)}><Tube d="M250,290 L250,620" />{ab > 0 ? <path d="M250,390 L250,510" stroke={C.gold} strokeWidth={46} opacity={ab} /> : null}{q1 >= 0 ? <Rider x={250} y={lerp(290, 620, q1)} /> : null}</g> : null}
        {S.on('inline') ? <g opacity={S.lin('inline', 10) * (1 - ab * 0.85)} transform={`translate(${ab * 88},${0})`}><Tube d="M130,390 L162,510" w={30} c={C.gold} /></g> : null}
        {S.on('cond') ? <g opacity={S.lin('cond', 10)}><Tube d="M560,430 L470,620" w={46 + 26 * wide} /><Tube d="M560,430 L650,620" w={46 - 24 * wide} /><Tube d="M560,290 L560,430" /><circle cx={560} cy={430} r={26} fill="#dfe5f0" stroke="#22305a" strokeWidth={6} /><path d="M560,448 v-36" stroke="#22305a" strokeWidth={7} transform={`rotate(${-25} 560 430)`} />
          {q2 >= 0 ? <Rider x={fork(q2, true)[0]} y={fork(q2, true)[1]} /> : null}{q2b >= 0 ? <Rider c="#ff8d9a" x={fork(q2b, wide > 0.5)[0]} y={fork(q2b, wide > 0.5)[1]} /> : null}</g> : null}
        {S.on('loops') ? <g opacity={S.lin('loops', 10)}><ellipse cx={RX} cy={RYY} rx={140} ry={130} fill="none" stroke="#eaf6fb" strokeWidth={58} /><ellipse cx={RX} cy={RYY} rx={140} ry={130} fill="none" stroke="#4fb6dc" strokeWidth={46} /><path d={`M${RX - 22},${RYY + 116} l-22,14 l22,14`} fill="none" stroke="#eaf6fb" strokeWidth={6} />
          {q3 >= 0 ? <Rider x={RX + 140 * Math.cos(ang)} y={RYY + 130 * Math.sin(ang)} /> : null}</g> : null}
        {pool(0, 1190, 320, 'break')}{pool(1, 1220, 455, 'continue')}{pool(2, 1190, 590, 'return')}
        {S.on('nomatch') ? <g opacity={S.lin('nomatch', 10)}><Tube dry d="M1530,290 L1530,400 M1530,400 L1480,600 M1530,400 L1530,600 M1530,400 L1580,600" w={26} /></g> : null}
        {S.on('noexn') ? <g opacity={S.lin('noexn', 10)}><Tube dry d="M1730,290 Q1660,400 1740,470 Q1790,540 1720,600" w={26} /></g> : null}
      </Svg>
      {lbl('seq', 250, 664, 'sequence', true, 260)}{lbl('cond', 560, 664, 'if then else', true)}{lbl('loops', 960, 664, 'while, for', true)}
      {lbl('exits', 1250, 664, 'early exits', true, 260)}{lbl('nomatch', 1500, 664, 'match', false, 200)}{lbl('noexn', 1700, 664, 'raise, try', false, 240)}
      {/* the two hints */}
      <In at="likely" x={100} y={750} w={850} from="up"><div style={{boxSizing: 'border-box', height: 216, padding: '20px 26px', borderRadius: 18, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(C.amber, 0.6)}`, color: C.text, fontFamily: FONT}}>
        <div style={{fontFamily: MONO, fontSize: 31, fontWeight: 700, color: C.amber, whiteSpace: 'nowrap'}}>[@extraction:likely]  [@extraction:unlikely]</div>
        <div style={{fontSize: 28, color: C.slate, marginTop: 14, lineHeight: 1.35}}>on a condition: probably true, or probably false</div>
        <div style={{fontSize: 30, marginTop: 14, color: C.text}}>in C: {m('__builtin_expect', C.teal)} <span style={{color: C.dim, fontStyle: 'italic', fontSize: 26}}>(schematic)</span></div></div></In>
      <In at="inline" x={980} y={750} w={840} from="up"><div style={{boxSizing: 'border-box', height: 216, padding: '20px 26px', borderRadius: 18, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(C.amber, 0.6)}`, color: C.text, fontFamily: FONT}}>
        <div style={{fontFamily: MONO, fontSize: 31, fontWeight: 700, color: C.amber}}>wrapper [@extraction:inline]</div>
        <div style={{fontSize: 28, color: C.slate, marginTop: 14, lineHeight: 1.35}}>its body is copied into every call site: the <span style={{color: C.gold, fontWeight: 700}}>gold feeder</span> becomes part of the main slide</div>
        <div style={{fontSize: 28, marginTop: 12, color: C.text, lineHeight: 1.35}}>for a thin wrapper that only changes the specification</div></div></In>
    </>
  );
};
