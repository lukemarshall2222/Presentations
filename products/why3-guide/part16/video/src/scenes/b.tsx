// Chapter 2: realizations.
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, In, T, H, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, GoalChip, Code, W, B, Lb, M, Term, TagBox, Script, MiniScreen, Svg, lerp, clamp01, MINE, GEN, MARK, INK, WOOD, WOOD2, BRASS, PAPER, type SL} from './_shared';
import {CONFIG} from '../model';

// ---------------------------------------------------------------- S0201 A dollhouse with painted doors
const RM = {w: 506, h: 236};
const Door: React.FC<{open: number; word: string; sub: string; twist?: number}> = ({open, word, sub, twist = 0}) => (
  <div style={{position: 'absolute', inset: 0, perspective: 1400, color: C.text}}>
    <div style={{position: 'absolute', inset: 0, transformOrigin: '0 50%', transform: `rotateY(${-open * 88}deg)`, background: 'linear-gradient(180deg, #8f4a4a, #713636)', opacity: open > 0.97 ? 0 : 1}}>
      {/* a door that is only painted on: flat outlines, no depth */}
      <svg width={RM.w} height={RM.h} style={{position: 'absolute', left: 0, top: 0}}>
        <g fill="none" stroke="#f1d9c0" strokeWidth={5} opacity={1 - twist}>
          <path d="M188,232 V40 H318 V232" /><rect x={206} y={60} width={94} height={62} /><rect x={206} y={138} width={94} height={70} /><circle cx={296} cy={130} r={7} fill="#f1d9c0" />
        </g>
        {/* the impossible frame: its left jamb is in front at the top and behind at the bottom */}
        <g opacity={twist} strokeLinejoin="round">
          <path d="M178,30 H328 V232 H300 V58 H206 V232 H178 Z" fill="#b9777a" stroke="#f1d9c0" strokeWidth={5} />
          <path d="M206,58 L238,84 H300 M238,84 V232 H300 M238,84 L206,232" fill="none" stroke="#f1d9c0" strokeWidth={5} />
          <path d="M328,232 L206,150 M178,30 L238,232" fill="none" stroke="#f1d9c0" strokeWidth={5} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 14, top: 12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#ffe9d2'}}>{word}</div>
      <div style={{position: 'absolute', right: 14, bottom: 12, fontFamily: FONT, fontSize: 26, fontWeight: 700, fontStyle: 'italic', color: '#f1d9c0'}}>{sub}</div>
    </div>
  </div>
);
const Lamp: React.FC<{o: number}> = ({o}) => (
  <svg width={RM.w} height={RM.h} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <rect x={0} y={206} width={RM.w} height={30} fill="#6b4424" /><path d="M440,206 V150 M418,150 H462 L450,118 H430 Z" stroke={BRASS} strokeWidth={6} fill="#ffe7a8" />
    <rect x={30} y={172} width={86} height={34} rx={8} fill="#3f6f8f" /><rect x={22} y={150} width={18} height={56} rx={6} fill="#3f6f8f" />
  </svg>
);
export const S0201: React.FC = () => {
  const S = useS();
  const HX = 100, HY = 372;
  const dF = S.ease('def', 30, 4), dP = S.ease('proof', 30, 4), crack = S.lin('any', 40) * (1 - dP), lib = S.ease('lib', 26);
  const fit = S.ease('lib', 34, 30);
  const room = (x: number, y: number, w: number, kids: React.ReactNode, lit = true) => (
    <div style={{position: 'absolute', left: HX + x, top: HY + y, width: w, height: RM.h, background: lit ? 'linear-gradient(180deg, #f0e2c4, #dfcba2)' : '#333', border: `7px solid ${WOOD2}`, boxSizing: 'border-box', overflow: 'hidden', color: INK}}>{kids}</div>
  );
  const pr = (t: React.ReactNode, i: number) => <div key={i} style={{fontFamily: MONO, fontSize: 24, fontWeight: 600, lineHeight: 1.35, color: INK, whiteSpace: 'pre'}}>{t}</div>;
  return (
    <>
      <H color={W.proved}>Why trust an axiom?</H>
      <MiniScreen i={1} />
      <div style={{opacity: S.lin('house', 12)}}>
        <Svg><path d={`M${HX - 30},${HY + 4} L${HX + RM.w},${HY - 122} L${HX + 2 * RM.w + 30},${HY + 4} Z`} fill="#7c3f3f" stroke={WOOD2} strokeWidth={7} /></Svg>
        <B x={HX} y={HY - 66} w={2 * RM.w} style={{textAlign: 'center', fontSize: 28, fontWeight: 800, color: '#ffe9d2'}}>the small theory</B>
        {room(0, 0, RM.w, <><Lamp o={1} /><div style={{padding: '16px 14px'}}>{['Definition f (x:Z) : Z :=', '  (x * x + 1)%Z.'].map(pr)}</div><Door open={dF} word="f" sub="declared" /></>)}
        {room(RM.w, 0, RM.w, <><Lamp o={1} /><div style={{padding: '8px 12px'}}>
          {['(* f_pos : 0 < f x *)', 'intros x; unfold f.'].map(pr)}
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, lineHeight: 1.35, color: fit > 0.9 ? '#1c5aa8' : INK, background: fit > 0.9 ? 'rgba(91,157,255,0.28)' : undefined, whiteSpace: 'pre'}}>pose proof (Z.square_nonneg x).</div>
          {['lia. Qed.'].map(pr)}</div><Door open={dP} word="f_pos" sub="assumed" twist={S.ease('any', 10) * (1 - S.lin('proof', 6))} /></>)}
        {room(0, RM.h, 2 * RM.w, <><div style={{padding: '18px 20px'}}>{['Definition double (x:Z) : Z := (2 * x)%Z.'].map(pr)}</div>
          <div style={{position: 'absolute', left: 20, top: 66, fontFamily: FONT, fontSize: 26, fontStyle: 'italic', fontWeight: 600, color: '#6b5a30'}}>already defined: a real room</div>
          <svg width={2 * RM.w} height={RM.h} style={{position: 'absolute', left: 0, top: 0}}><rect y={204} width={2 * RM.w} height={40} fill="#6b4424" /><rect x={540} y={150} width={210} height={14} rx={4} fill={WOOD} /><path d="M560,164 V204 M730,164 V204" stroke={WOOD} strokeWidth={10} /><path d="M880,204 V140 M852,140 H908 L892,104 H868 Z" stroke={BRASS} strokeWidth={6} fill="#ffe7a8" /></svg></>)}
        {/* the crack */}
        <Svg><path d={`M${HX + 690},${HY + 20} l-26,60 l34,44 l-40,52 l24,60 l-120,40 l50,50 l-150,46 l36,60 l-60,40`} fill="none" stroke="#0a0f1f" strokeWidth={9} strokeDasharray={700} strokeDashoffset={700 * (1 - Math.max(crack, dP > 0 ? crack : 0))} opacity={crack > 0 ? 1 : 0} strokeLinejoin="bevel" /></Svg>
      </div>
      <Illus x={130} y={252} />
      <Term at="house" d={6} x={1180} y={232} w={640} word="axiom">a statement accepted without proof</Term>
      <Term at="house" d={40} x={1180} y={302} w={640} word="uninterpreted symbol">declared, but never defined</Term>
      <Term at="any" x={1180} y={372} w={640} word="inconsistent" c={W.invalid}>anything can be proved, even false</Term>
      <Term at="def" d={-20} x={1180} y={442} w={640} word="realization" c={W.proved}>real definitions for the symbols, real proofs for the axioms</Term>
      {S.on('cons') ? <TagBox at="cons" x={1180} y={560} s={30} c={W.proved}>✓ all done: the theory is consistent</TagBox> : null}
      {lib > 0 ? (
        <>
          <B x={HX + 2 * RM.w} y={HY + 340} w={190 * lib} h={110} style={{background: '#5b4a36', borderTop: `7px solid ${WOOD2}`, borderBottom: `7px solid ${WOOD2}`}} />
          <B x={1290} y={650} w={530} h={330} style={{opacity: clamp01(lib * 2 - 1), background: 'linear-gradient(180deg, #24365f, #1a2747)', border: `6px solid ${C.blue}`, borderRadius: '14px 14px 0 0'}}>
            <div style={{textAlign: 'center', fontSize: 32, fontWeight: 800, color: C.blue, marginTop: 12}}>Coq library</div>
            {[0, 1].map(r => <div key={r} style={{position: 'absolute', left: 24, right: 24, top: 74 + r * 122, height: 104, borderBottom: `8px solid ${WOOD}`}}>
              {Array.from({length: 13}, (_, i) => <span key={i} style={{position: 'absolute', left: 6 + i * 35, bottom: 0, width: 28, height: 62 + ((i * 37 + r * 13) % 34), background: ['#3f6f8f', '#8f4a4a', '#6f7f3f', '#7a5bb0'][(i + r) % 4], borderRadius: 3, opacity: r === 1 && i === 5 ? 1 - fit : 1}} />)}
            </div>)}
          </B>
          {fit > 0 && fit < 1 ? <B x={lerp(1330, 620, fit)} y={lerp(800, 452, fit) - 100 * Math.sin(Math.PI * fit)} style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, background: C.blue, color: C.bg, borderRadius: 8, padding: '6px 14px', whiteSpace: 'nowrap'}}>Z.square_nonneg</B> : null}
          <Lb at="lib" d={64} x={900} y={872} w={370} s={26} c={C.blue} center>a lemma from the library</Lb>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 A skeleton: an umbrella frame
const CMD = '$ why3 realize -D …/prover-realize.drv -T env_path.theory_name -o target/dir/';
const RIB = [{n: 'f', x: -400}, {n: 'f_pos', x: -205}, {n: 'double', x: 0}, {n: 'double_f', x: 205}, {n: 'f_ne', x: 400}];
export const S0202: React.FC = () => {
  const S = useS();
  const s = 34, cw = s * 0.6, X = 100, Y = 232;
  const seg = (a: string, k: string, c: string) => { const i = CMD.indexOf(a); const p = S.ease(k, 16); return <B key={a} x={X + 28 + i * cw} y={Y + 74} w={a.length * cw * p} h={6} style={{background: c, borderRadius: 3}} />; };
  const op = S.ease('skel', 30), cx = 600, top = 470;
  const tip = (x: number) => ({x: cx + x * op, y: lerp(760, 800 + 26 * (1 - Math.abs(x) / 400), op)});
  const rib = (x: number) => { const t = tip(x); return `M${cx},${top} Q${cx + x * 0.78 * op},${top + 20 + 60 * (1 - op)} ${t.x},${t.y}`; };
  const glow = S.lin('wait', 20), hand = S.ease('wait', 36, 10);
  const panel = (i: number) => { const a = tip(RIB[i].x), b = tip(RIB[i + 1].x); return `M${cx},${top} Q${cx + RIB[i].x * 0.78},${top + 20} ${a.x},${a.y} Q${(a.x + b.x) / 2},${a.y - 34} ${b.x},${b.y} Q${cx + RIB[i + 1].x * 0.78},${top + 20} ${cx},${top} Z`; };
  return (
    <>
      <H color={W.proved}>Generating a skeleton</H>
      <In at="cmd" x={X} y={Y} from="up"><Code lang="shell" size={s} code={CMD} w={1660} /></In>
      {seg('-D …/prover-realize.drv', 'd', C.teal)}{seg('-T env_path.theory_name', 't', C.gold)}{seg('-o target/dir/', 'o', C.violet)}
      <Svg>
        {op > 0 ? (
          <g>
            <path d={`M${cx},${top - 26} V960 q0,44 -44,44 q-40,0 -40,-36`} fill="none" stroke={STEELY} strokeWidth={11} strokeLinecap="round" opacity={op} />
            {glow > 0 ? [0, 1, 2, 3].map(i => <path key={i} d={panel(i)} fill={rgba(W.unknown, 0.12 * glow)} stroke={rgba(W.unknown, 0.5 * glow)} strokeWidth={2} strokeDasharray="10 8" />) : null}
            {hand > 0 ? <><defs><clipPath id="cnv"><rect x={cx - 500} y={lerp(top + 360, top - 10, hand)} width={1000} height={400} /></clipPath></defs><path d={panel(0)} clipPath="url(#cnv)" fill={rgba(W.proved, 0.6)} stroke={W.proved} strokeWidth={4} /></> : null}
            {RIB.map(r => <path key={r.n} d={rib(r.x)} fill="none" stroke={STEELY} strokeWidth={7} strokeLinecap="round" opacity={op} />)}
            {RIB.map(r => <circle key={r.n} cx={tip(r.x).x} cy={tip(r.x).y} r={9} fill={W.unknown} opacity={op} />)}
          </g>
        ) : null}
      </Svg>
      {op > 0 ? RIB.map(r => <B key={r.n} x={tip(r.x).x - (r.n === 'double' ? 62 : 110)} y={tip(r.x).y + 16} w={r.n === 'double' ? 124 : 220} style={{textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, opacity: S.lin('skel', 12, 22), background: r.n === 'double' ? C.bg : undefined, borderRadius: 8}}>{r.n}</B>) : null}
      {hand > 0 ? <Lb at="wait" d={26} x={306} y={630} s={27} c="#eafff2" wt={800}>a proof</Lb> : null}
      <In at="name" x={640} y={902} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, background: PAPER, color: INK, borderRadius: 8, padding: '10px 20px', fontFamily: MONO, fontSize: 29, fontWeight: 700, whiteSpace: 'nowrap'}}>int.Int <span style={{fontFamily: FONT}}>⇒</span> Int.v</div>
      </In>
      <Illus x={100} y={378} at="skel" />
      <In at="cmd" d={10} x={1200} y={390} from="right">
        <div style={{width: 620, color: C.text}}>
          {[['-D', 'driver made for realizations', 'd', C.teal], ['-T', 'theory, by its library path: int.Int', 't', C.gold], ['-o', 'target directory', 'o', C.violet], ['-F', 'input format', 'o', C.slate], ['-L', 'add a folder to the library path', 'l', C.blue]].map(([o, g, k, c], i) => (
            <div key={o} style={{display: 'flex', gap: 20, alignItems: 'baseline', padding: '12px 22px', marginTop: i === 4 ? 26 : 8, borderRadius: 12, background: rgba(c, 0.1), border: `2px solid ${rgba(c, 0.45)}`, opacity: 0.15 + 0.85 * S.lin(k, 10, o === '-F' ? 20 : 0)}}>
              <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: c}}>{o}</span><span style={{fontFamily: FONT, fontSize: 29, fontWeight: 600}}>{g}</span>
            </div>
          ))}
        </div>
      </In>
    </>
  );
};
const STEELY = '#aab4cc';

// ---------------------------------------------------------------- S0203 A loose-leaf ring binder
type Pg = {t: string; mine?: boolean; y0?: number; y1: number; n?: number; fresh?: boolean; blank?: boolean};
const PGS: Pg[] = [
  {t: 'double_f : statement', y0: 0, y1: 0}, {t: 'your proof of double_f', mine: true, y0: 1, y1: 1},
  {t: 'new lemma : statement', y1: 2, fresh: true}, {t: '(an empty slot)', y1: 3, fresh: true, blank: true},
  {t: 'f_ne : statement', y0: 2, y1: 4}, {t: 'your proof of f_ne', mine: true, y0: 3, y1: 5},
];
export const S0203: React.FC = () => {
  const S = useS();
  const BX = 180, BY = 250, rh = 108, row = (i: number) => BY + 44 + i * rh;
  const out = S.ease('read', 28, 8), gen = (i: number) => S.ease('gen', 20, 6 + i * 7), back = (i: number) => S.ease('merge', 26, 4 + i * 10);
  const openR = clamp01(S.ease('read', 10) - S.ease('merge', 12, 40));
  const sheet = (p: Pg, x: number, y: number, o: number, rot: number, key: string) => (
    <div key={key} style={{position: 'absolute', left: x, top: y, width: 800, height: 92, opacity: o, transform: `rotate(${rot}deg)`, boxSizing: 'border-box', borderRadius: 6, background: p.mine ? MINE : p.blank ? '#e6ece8' : '#b9cfc4', color: INK, border: p.blank ? '3px dashed #6d8a7c' : '2px solid rgba(0,0,0,0.3)', boxShadow: '0 8px 20px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 78}}>
      <span style={{position: 'absolute', left: 24, top: 32, width: 26, height: 26, borderRadius: 13, background: C.bg}} />
      <span style={{fontFamily: p.mine ? FONT : MONO, fontStyle: p.mine || p.blank ? 'italic' : undefined, fontSize: 31, fontWeight: 700, whiteSpace: 'nowrap', color: p.blank ? '#5d7468' : INK}}>{p.t}</span>
      <span style={{marginLeft: 'auto', marginRight: 22, fontFamily: FONT, fontSize: 25, fontWeight: 700, color: p.mine ? '#9a6a1a' : '#3f6a55'}}>{p.mine ? 'yours' : p.blank ? '' : p.fresh ? 'generated · new' : 'generated'}</span>
    </div>
  );
  let gi = 0, mi = 0;
  return (
    <>
      <H color={W.proved}>Running it again</H>
      <Illus x={1620} y={140} />
      <div style={{opacity: S.lin('bind', 12)}}>
        <B x={BX - 60} y={BY} w={1010} h={720} style={{background: '#2d4a7a', borderRadius: 18, border: '6px solid #1a2d4f'}} />
        <B x={BX - 60} y={BY} w={72} h={720} style={{background: '#21385f', borderRadius: '18px 0 0 18px'}} />
        <B x={BX - 24 - 360} y={BY + 342} w={720} h={36} style={{transform: 'rotate(-90deg)', textAlign: 'center', fontSize: 28, fontWeight: 800, color: MINE, lineHeight: '36px'}}>realization{S.on('merge', 46) ? ', regenerated' : ''}</B>
        {/* old pages */}
        {PGS.map((p, i) => {
          if (p.mine) {
            const m = mi++; const bk = back(m);
            const x = lerp(lerp(BX + 60, 1062 + m * 12, out), BX + 60, bk), y = lerp(lerp(row(p.y0!), 380 + m * 120, out), row(p.y1), bk);
            return sheet({...p}, x, y, 1, (out - bk) * (m ? 3 : -3), 'm' + i);
          }
          const o = p.y0 !== undefined ? sheet(p, BX + 60 + out * 60, lerp(row(p.y0), row(p.y0) + 420, out * out), 1 - out, out * 8, 'o' + i) : null;
          const g = gen(gi++);
          const slot = p.blank ? S.lin('gen', 10, 24) : 1;
          return <React.Fragment key={i}>{o}{g > 0 ? sheet(p, BX + 60, lerp(row(p.y1) - 160, row(p.y1), g), clamp01(g * 2) * slot, 0, 'g' + i) : null}</React.Fragment>;
        })}
        {/* rings */}
        <Svg>{[0, 1, 2, 3, 4, 5].map(i => {
          const y = row(i) + 45;
          return <g key={i} fill="none" strokeWidth={9} strokeLinecap="round"><path d={`M${BX + 22},${y + 14} A38,38 0 0 1 ${BX + 60},${y - 32}`} stroke="#d4dcf0" transform={`rotate(${-openR * 38} ${BX + 22} ${y + 14})`} /><path d={`M${BX + 60},${y - 32} A38,38 0 0 1 ${BX + 97},${y + 2}`} stroke="#eef2ff" transform={`translate(${openR * 22},${-openR * 14}) rotate(${openR * 30} ${BX + 97} ${y + 2})`} /></g>;
        })}</Svg>
      </div>
      <Lb at="read" d={20} out="merge" x={1200} y={310} s={30} c={MINE} wt={800}>parts it assumes you wrote</Lb>
      <Lb at="gen" d={6} x={1200} y={740} w={600} s={30} c={GEN} wt={800}>everything else: generated afresh</Lb>
      <Lb at="slot" x={1200} y={800} w={600} s={30} c={W.unknown} wt={800}>← new lemma, empty slot</Lb>
      {S.on('slot') ? <B x={BX + 54} y={row(2) - 6} w={812} h={212} style={{border: `5px solid ${W.unknown}`, borderRadius: 12, opacity: S.lin('slot', 10)}} /> : null}
      <Lb at="merge" d={30} x={1200} y={860} w={600} s={30} c={MINE} wt={800}>your pages: back where they were</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0204 A sundial with an inked shadow
export const S0204: React.FC = () => {
  const S = useS();
  const a = 0.5 * S.ease('change', 44) + 0.35 * S.ease('again', 40);   // the sun's travel along its arc
  const ink = 0.5 * S.ease('again', 26, 46) + 0.35 * S.ease('again', 26, 46);
  const cx = 560, cy = 740, R = 390, ry = 0.5;
  const sun = (t: number) => { const th = Math.PI * (0.82 - 0.62 * t); return {x: 560 + 430 * Math.cos(th), y: 652 - 300 * Math.sin(th)}; };
  const tip = (t: number) => { const th = Math.PI * (0.82 - 0.62 * t); return {x: cx - (R - 70) * Math.cos(th) * 0.96, y: cy + (R - 70) * ry * (0.32 + 0.6 * Math.sin(th))}; };
  const s0 = sun(a), t0 = tip(a), k0 = tip(ink);
  const gap = Math.abs(a - ink) > 0.05;
  const inkO = S.on('again', 46) ? Math.abs(1 - 2 * S.lin('again', 26, 46)) : 1;
  return (
    <>
      <H color={W.proved}>Nothing watches the theory</H>
      <Illus x={1620} y={140} />
      <Svg>
        <g opacity={S.lin('dial', 14)}>
          <path d={`M${sun(0).x},${sun(0).y} A430,300 0 0 1 ${sun(1).x},${sun(1).y}`} fill="none" stroke={rgba(C.gold, 0.25)} strokeWidth={4} strokeDasharray="6 14" />
          <ellipse cx={cx} cy={cy + 34} rx={R + 26} ry={(R + 26) * ry} fill="#5d6579" /><ellipse cx={cx} cy={cy} rx={R + 26} ry={(R + 26) * ry} fill="#c9cfdd" stroke="#8790a6" strokeWidth={6} />
          <ellipse cx={cx} cy={cy} rx={R - 30} ry={(R - 30) * ry} fill="none" stroke="#8790a6" strokeWidth={3} />
          {Array.from({length: 13}, (_, i) => { const th = Math.PI * i / 12; return <line key={i} x1={cx + (R - 24) * Math.cos(th)} y1={cy + (R - 24) * ry * Math.sin(th)} x2={cx + (R + 8) * Math.cos(th)} y2={cy + (R + 8) * ry * Math.sin(th)} stroke="#5d6579" strokeWidth={6} />; })}
          {/* real shadow, then the inked copy */}
          <polygon points={`${cx - 12},${cy + 4} ${cx + 12},${cy + 4} ${t0.x + 9},${t0.y} ${t0.x - 9},${t0.y}`} fill="rgba(38,44,64,0.62)" />
          <line x1={cx} y1={cy + 4} x2={k0.x} y2={k0.y} stroke="#1f7f4c" strokeWidth={9} strokeLinecap="round" opacity={S.lin('dial', 20, 16) * inkO} />
          <polygon points={`${cx - 16},${cy + 12} ${cx + 16},${cy + 12} ${cx + 5},${cy - 190} ${cx - 5},${cy - 190}`} fill={BRASS} stroke="#7d6021" strokeWidth={4} />
          <circle cx={s0.x} cy={s0.y} r={50} fill={C.gold} />
          {Array.from({length: 10}, (_, i) => { const th = i * Math.PI / 5; return <line key={i} x1={s0.x + 62 * Math.cos(th)} y1={s0.y + 62 * Math.sin(th)} x2={s0.x + 80 * Math.cos(th)} y2={s0.y + 80 * Math.sin(th)} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />; })}
        </g>
      </Svg>
      <B x={s0.x - 100} y={s0.y - 136} w={200} style={{textAlign: 'center', fontSize: 30, fontWeight: 800, color: C.gold, opacity: S.lin('dial', 14)}}>theory</B>
      <B x={k0.x - 88} y={k0.y + 8} w={176} style={{textAlign: 'center', background: '#c9cfdd', borderRadius: 8, fontSize: 28, fontWeight: 800, color: '#14603a', opacity: S.lin('dial', 14, 18) * inkO}}>realization</B>
      <B x={100} y={978} w={940} style={{textAlign: 'center', fontSize: 30, fontWeight: 700, color: gap ? W.unknown : W.proved, opacity: S.on('again', 70) ? S.lin('again', 10, 70) : S.lin('change', 10, 30) * (1 - S.lin('again', 6, 40))}}>{gap ? 'out of date, and nothing says so' : 'in step again'}</B>
      <In at="make" x={1070} y={420} w={760} from="right">
        <Code lang="plain" size={24} title="Makefile" tag="illustration" w={760} hl={S.on('again') ? [1] : S.on('make') ? [2, 3] : []} hlColor={S.on('again') ? C.gold : W.proved}
          code={'T.v: theories/t.mlw\n    why3 realize -D coq-realize.drv -T t.T -o .\n    coqc T.v'} />
      </In>
      <Lb at="make" d={14} x={1096} y={612} s={27} c={W.proved}>regenerate, then check again</Lb>
      <Lb at="again" x={1096} y={370} s={27} c={C.gold}>runs whenever t.mlw changes</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0205 A roller blind (effect: shine)
const DECL: SL[] = [
  {t: 'Parameter f : Z -> Z.', who: 'gen'}, {t: 'Axiom f_pos : forall x:Z, (0 < f x)%Z.', who: 'gen'},
  {t: 'Parameter g : Z -> Z.', who: 'gen'}, {t: 'Axiom g_pos : forall x:Z, (0 < g x)%Z.', who: 'gen'},
  {t: 'Axiom f_g : forall x:Z, (f x <= g x)%Z.', who: 'gen'}, {t: '(* Why3 assumption *)', who: 'mark'},
  {t: 'Definition double (x:Z) : Z := (2 * x)%Z.', who: 'gen'}, {t: '(* Why3 assumption *)', who: 'mark'},
  {t: 'Definition triple (x:Z) : Z := (3 * x)%Z.', who: 'gen'},
];
export const S0205: React.FC = () => {
  const S = useS();
  const s = 24, lh = 34, X = 960, Y = 300, WD = 860, n = DECL.length;
  const up = interpolate(S.f, [S.at('leave', 10), S.at('leave', 30)], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
  const snap = up >= 1 ? 6 * Math.exp(-(S.f - S.at('leave', 30)) / 6) * Math.cos((S.f - S.at('leave', 30)) / 2) : 0;
  const bh = n * lh * (1 - up) + snap;
  const one = S.lin('load', 10);
  const sh = S.lin('load', 34, 6);
  const meta = 'meta "realized_theory" "env_path.theory_name", "optional_naming"';
  const ms = 28, mcw = ms * 0.6, MX = 100, MY = 770;
  const br = (t: string, k: string, label: string, c: string) => { const i = meta.indexOf(t) + 2; const p = S.ease(k, 14); return p > 0 ? <B key={k} x={MX + 28 + i * mcw} y={MY + 146} w={t.length * mcw} style={{opacity: p}}><div style={{height: 16, border: `4px solid ${c}`, borderTop: 'none', borderRadius: '0 0 8px 8px'}} /><div style={{textAlign: 'center', fontSize: 27, fontWeight: 700, color: c, marginTop: 4, marginLeft: -60, marginRight: -60, whiteSpace: 'nowrap'}}>{label}</div></B> : null; };
  return (
    <>
      <H color={W.proved}>Using a realization</H>
      <Illus x={1620} y={140} />
      <div style={{opacity: S.lin('task', 12)}}>
        <B x={X} y={Y - 64} w={WD} style={{fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.dim}}>a goal sent to Coq</B>
        <B x={X} y={Y - 24} w={WD} h={464} style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12}} />
        <B x={X + 24} y={Y - 8} style={{fontFamily: MONO, fontSize: s, color: MARK, whiteSpace: 'pre'}}>{"(* This file is generated by Why3's Coq driver *)"}</B>
        {/* the blind's cloth */}
        <B x={X + 10} y={Y + 34} w={WD - 20} h={Math.max(0, bh) + 22} style={{overflow: 'hidden', background: 'linear-gradient(180deg, #26365f, #1b2747)', borderRadius: '0 0 6px 6px'}}>
          <div style={{position: 'absolute', left: 14, bottom: 14}}>
            <Script bare s={s} lh={lh / s} lines={DECL} style={{opacity: 1 - up * 0.2}} />
          </div>
        </B>
        {/* roller and bar */}
        <B x={X - 10} y={Y + 26} w={WD + 20} h={20 + 22 * up} style={{background: 'linear-gradient(180deg, #d8c08e, #8a6a3c)', borderRadius: 14, border: '2px solid #5a4526'}} />
        <B x={X + 4} y={Y + 48 + bh + 20 * up} w={WD - 8} h={10} style={{background: WOOD, borderRadius: 5}} />
      </div>
      {/* the goal slides up beneath it */}
      <B x={X + 24} y={lerp(Y + 48 + n * lh + 20, Y + 160, S.ease('load', 20))} style={{opacity: S.lin('task', 12)}}>
        <Script bare s={s} lines={[{t: '(* Why3 goal *)', who: 'mark'}]} />
      </B>
      <B x={X + 24} y={lerp(Y + 48 + n * lh + 20, Y + 160, S.ease('load', 20)) + 31} style={{opacity: S.lin('task', 12)}}>
        <span style={{fontFamily: MONO, fontSize: s, color: GEN, whiteSpace: 'pre'}}>Theorem double_f : forall x:Z, (0 &lt; double (f x))%Z.</span>
      </B>
      {one > 0 ? (
        <Fx x={X} y={Y + 78} w={WD} h={76} effects={sh > 0 && sh < 1 ? [shine({progress: sh, angle: 0, haloSigma: 120, coreSigma: 34, haloIntensity: 0.35, coreIntensity: 0.55})] : []}>
          <div style={{position: 'absolute', left: 14, top: 10, right: 14, height: 56, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${W.proved}`, background: '#16382a', opacity: one, display: 'flex', alignItems: 'center', paddingLeft: 18, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#d9ffe7', whiteSpace: 'pre'}}>Require Import env_path.theory_name.</div>
        </Fx>
      ) : null}
      <Lb at="task" d={10} x={100} y={300} w={780} s={34} c={C.slate}><b style={{color: W.unknown}}>Before:</b> the goal restates the whole theory</Lb>
      <Lb at="load" x={100} y={370} w={780} s={34} c={C.slate}><b style={{color: W.proved}}>After:</b> one line loads your realization</Lb>
      <Term at="tell" x={100} y={520} w={800} word="driver">the file that tells Why3 how to talk to one prover</Term>
      <Term at="meta" x={100} y={590} w={800} word="meta">a declaration read by drivers and transformations</Term>
      <In at="tell" x={MX} y={MY} from="up">
        <Code lang="whyml" size={ms} w={1260} tag="example" title="the driver" hl={S.on('meta') ? [2] : []} hlColor={W.proved} code={`theory env_path.theory_name\n  ${meta}\nend`} style={{paddingBottom: 44}} />
      </In>
      {br('"env_path.theory_name"', 'a1', 'name in Why3', C.teal)}{br('"optional_naming"', 'a2', 'name in scripts (optional)', C.violet)}
    </>
  );
};

// ---------------------------------------------------------------- S0206 A flight case with foam cut-outs
export const S0206: React.FC = () => {
  const S = useS();
  const lines = CONFIG.split('\n');
  const cue = ['conf', 'lp', 'coq', 'coq', 'coq', 'coq', 'same', 'same', 'same', 'same'];
  const lit = S.on('pass') ? '' : S.on('same') ? 'same' : S.on('coq') ? 'coq' : S.on('lp') ? 'lp' : '';
  const s = 24, pair = '-R path/to/vo/files Logical_directory';
  const close = S.ease('pass', 22), d1 = S.sp('drv', 4, {damping: 13}), d2 = S.sp('conf', 4, {damping: 13});
  const glow = S.lin('same', 14, 16);
  const show = lines.map((_, i) => S.lin(cue[i], 8, i === 0 ? 8 : cue.slice(0, i).filter(c => c === cue[i]).length * 4));
  const paint = (t: string, i: number): React.ReactNode => {
    const hit = (u: string) => <span style={{background: rgba(W.unknown, 0.32 * glow), borderRadius: 5, color: glow > 0.5 ? '#ffe3ae' : undefined}}>{u}</span>;
    if (t.includes(pair)) { const k = t.indexOf(pair); return <>{t.slice(0, k)}{hit(pair)}{t.slice(k + pair.length)}</>; }
    if (i === 9) { const a = t.indexOf('path/to'), b = t.indexOf('Logical_directory'); return <>{t.slice(0, a)}{hit('path/to/vo/files')}{t.slice(a + 16, b)}{hit('Logical_directory')}{t.slice(b + 17)}</>; }
    return t;
  };
  const CX = 100, CY = 700;
  const cut = (x: number, name: string, p: number, k: string, body: React.ReactNode) => (
    <div style={{position: 'absolute', left: x, top: 34, width: 400, height: 168, borderRadius: 12, background: '#0c1120', boxShadow: 'inset 0 6px 16px rgba(0,0,0,0.9)', color: C.text}}>
      {S.on(k, 4) ? <div style={{position: 'absolute', left: 8, top: 8 - (1 - p) * 200, width: 384, height: 152, boxSizing: 'border-box', borderRadius: 10, background: PAPER, color: INK, padding: '12px 18px', opacity: clamp01(p * 2)}}>
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 800}}>{name}</div>{body}</div> : null}
    </div>
  );
  return (
    <>
      <H color={W.proved}>Shipping realizations</H>
      <Illus x={1120} y={712} at="drv" t="file names: illustration" />
      {S.on('conf') ? (
        <In at="conf" x={CX} y={222} from="up">
          <Script s={s} w={1720} title="realizations.conf" tag="example, wrapped line joined" lh={1.4} lines={lines.map((t, i) => ({t: paint(t, i), o: show[i], c: /^\[/.test(t) ? W.kw : C.text, hl: cue[i] === lit && show[i] > 0.5 ? C.teal : undefined}))} />
        </In>
      ) : null}
      {/* the case */}
      <div style={{opacity: S.lin('case', 12)}}>
        <B x={CX} y={CY} w={920} h={258} style={{borderRadius: 20, background: '#39445f', border: '8px solid #6b7690'}}>
          {cut(30, 'meta.drv', d1, 'drv', <div style={{fontFamily: MONO, fontSize: 24, marginTop: 10, whiteSpace: 'pre', lineHeight: 1.35}}>{'meta\n "realized_theory" …'}</div>)}
          {cut(470, 'realizations.conf', d2, 'conf', <div style={{fontFamily: FONT, fontSize: 25, marginTop: 10, lineHeight: 1.3}}>where everything is</div>)}
        </B>
        {/* the lid swings down */}
        {close > 0 ? (
          <B x={CX} y={CY} w={920} h={258} style={{transformOrigin: '50% 0', transform: `scaleY(${close})`, borderRadius: 20, background: 'linear-gradient(180deg, #4b5878, #39445f)', border: '8px solid #6b7690', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 56, top: 58, width: 792, boxSizing: 'border-box', background: PAPER, color: INK, borderRadius: 8, padding: '14px 18px', opacity: S.lin('pass', 12, 20)}}>
              <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 700, color: '#6b5a30'}}>SHIP TO: your users</div>
              <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, whiteSpace: 'pre', marginTop: 6}}>{'$ why3 --extra-config realizations.conf ide …'}</div>
            </div>
          </B>
        ) : null}
        {[220, 700].map(x => <B key={x} x={CX + x - 30} y={CY + 244 - 14 * close} w={60} h={30} style={{background: BRASS, borderRadius: 6, border: '3px solid #7d6021'}} />)}
        <B x={CX + 380} y={CY + 264} w={160} h={26} style={{border: '8px solid #6b7690', borderTop: 'none', borderRadius: '0 0 20px 20px'}} />
      </div>
      <In at="opam" x={1120} y={790} w={700} from="right">
        <div style={{boxSizing: 'border-box', width: 700, height: 176, borderRadius: 16, background: 'linear-gradient(180deg, #4b5878, #39445f)', border: '7px solid #6b7690', padding: '22px 28px', color: C.text}}>
          <div style={{background: PAPER, color: INK, borderRadius: 8, padding: '12px 18px'}}>
            <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700}}>$ opam install why3-coq</div>
            <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: '#6b5a30', marginTop: 4}}>ready-made: Why3's standard library, for Coq</div>
          </div>
        </div>
      </In>
    </>
  );
};
