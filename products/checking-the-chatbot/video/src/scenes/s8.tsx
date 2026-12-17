// Scenes for section 8: Trust, limits, neighbours (S8-1 … S8-3)
import React from 'react';
import {C, rgba, useS, Svg, H} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, Grid, Courier, Solver, MiniReceipt, Hand, Mark, txt, wob, lerp, clamp01, mix} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- S8-1
// S8-1: a pile of four opaque sheets, each smaller than the one beneath
const DOC = {x: 160, y: 600, w: 800, h: 320};
const GRS = {x: 240, y: 440, w: 640, h: 300};
const TRS = {x: 330, y: 320, w: 460, h: 220};
const SOL = {x: 560, y: 252, w: 230, h: 104};

export const F34: React.FC = () => {
  const S = useS();
  const drop = (k: K) => ({o: S.lin(k, 8), dy: (1 - S.ease(k, 16)) * -50});
  const d0 = drop('3.16s'), d1 = drop('7.76s'), d2 = drop('12.88s'), d3 = drop('16.72s');
  const soft = S.ease('37.28s', 18);
  const crack = S.ease('22.48s', 16);
  // red and green receipts trade places twice, then settle
  const swapT = S.on('27.00s') ? clamp01((S.f - S.at('27.00s')) / 60) : 0;
  const swap = 0.5 - 0.5 * Math.cos(Math.PI * 2 * swapT);
  const sheetEdge = (r: {x: number; y: number; w: number; h: number}, c: string, s: number) => (
    <>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="none" stroke={c} strokeWidth={3 + 10 * s} opacity={1 - 0.55 * s} style={s > 0.02 ? {filter: `blur(${(8 * s).toFixed(2)}px)`} : undefined} />
    </>
  );
  return (
    <>
      <H color={C.paper}>The trust tower</H>
      <Illus x={1660} y={140} t="illustration" at="1.60s" />
      <Svg>
        {/* an empty patch of desk */}
        {S.on('1.60s') ? <rect x={DOC.x} y={DOC.y} width={DOC.w} height={DOC.h} rx={6} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={2.5} strokeDasharray="10 9" opacity={S.lin('1.60s', 10) * (1 - S.lin('3.16s', 8))} /> : null}
        {/* the document */}
        {S.on('3.16s') ? <g transform={`translate(0,${d0.dy})`} opacity={d0.o}>
          <rect x={DOC.x} y={DOC.y} width={DOC.w} height={DOC.h} rx={6} fill="#2a2e36" />
          {sheetEdge(DOC, C.paper, soft)}
          {[0, 1, 2, 3].map(i => <line key={i} x1={DOC.x + 30} y1={DOC.y + 170 + i * 34} x2={DOC.x + 30 + (i % 2 ? 150 : 110)} y2={DOC.y + 170 + i * 34} stroke={rgba(C.paper, 0.4)} strokeWidth={5} strokeLinecap="round" />)}
          {[0, 1, 2, 3].map(i => <line key={'r' + i} x1={DOC.x + DOC.w - 210} y1={DOC.y + 170 + i * 34} x2={DOC.x + DOC.w - 30 - (i % 2 ? 40 : 0)} y2={DOC.y + 170 + i * 34} stroke={rgba(C.paper, 0.4)} strokeWidth={5} strokeLinecap="round" />)}
          <Tx x={DOC.x + DOC.w / 2} y={DOC.y + DOC.h - 22} s={30} c={C.paper} w={700}>the document</Tx>
          {/* the two query flags (callback) stick to its edge */}
          {[0, 1].map(i => {
            const k = '5.92s'; if (!S.on(k, i * 5)) return null;
            const fx = DOC.x + DOC.w - 60 + i * 40 - (i ? 0 : 0), fy = DOC.y;
            const p = S.ease(k, 12, i * 5);
            return <g key={i} opacity={p} transform={`translate(${-(i ? 0 : 0)},${(1 - p) * -24})`}>
              <line x1={fx} y1={fy} x2={fx} y2={fy - 70} stroke={C.you} strokeWidth={4} strokeLinecap="round" />
              <path d={`M${fx},${fy - 70} l34,12 l-34,12 z`} fill={rgba(C.you, 0.1)} stroke={C.you} strokeWidth={2.5} strokeDasharray="6 4" />
              <Tx x={fx + 12} y={fy - 50} s={24} c={C.you} w={800}>?</Tx>
            </g>;
          })}
        </g> : null}
        {/* the policy model */}
        {S.on('7.76s') ? <g transform={`translate(0,${d1.dy})`} opacity={d1.o}>
          <rect x={GRS.x} y={GRS.y} width={GRS.w} height={GRS.h} rx={6} fill="#1d2633" />
          {sheetEdge(GRS, C.blue, soft)}
          <Grid x={GRS.x + 24} y={GRS.y + 16} q={38} ink={0.8} nums={false} sw={2.5} />
          <Tx x={GRS.x + 330} y={GRS.y + 140} s={30} c={C.blue} w={700} a="start">the policy model</Tx>
          {/* the crack runs across it */}
          <Draw d={wob(GRS.x + 4, GRS.y + 222, GRS.x + GRS.w - 4, GRS.y + 196, 7, 3)} p={crack} c={C.red} w={3.5} len={900} />
          {S.on('11.12s') ? <>
            <Mark x={GRS.x + GRS.w - 42} y={GRS.y + GRS.h - 40} ok s={0.8} c={C.you} p={S.ease('11.12s', 10)} />
            <Tx x={GRS.x + GRS.w - 80} y={GRS.y + GRS.h - 30} s={26} c={C.you} w={700} a="end" o={S.lin('11.12s', 8)}>vetted</Tx>
          </> : null}
        </g> : null}
        {S.on('9.40s') && !S.on('11.90s') ? <Hand x={lerp(1100, GRS.x + GRS.w - 40, S.ease('9.40s', 30))} y={lerp(900, GRS.y + GRS.h - 30, S.ease('9.40s', 30))} s={0.8} o={S.lin('9.40s', 8) * (1 - S.lin('11.68s', 6))} /> : null}
        {/* the translations */}
        {S.on('12.88s') ? <g transform={`translate(0,${d2.dy})`} opacity={d2.o}>
          <rect x={TRS.x} y={TRS.y} width={TRS.w} height={TRS.h} rx={6} fill="#262236" stroke={C.violet} strokeWidth={3} />
          {[0, 1, 2].map(i => {
            const lit = S.lin('14.40s', 8, i * 5);
            const y = TRS.y + 66 + i * 42;
            return <g key={i}>
              <Courier x={TRS.x + 40} y={y} s={0.6} slip={false} />
              <line x1={TRS.x + 70} y1={y} x2={TRS.x + 300 - i * 30} y2={y} stroke={mix(rgba(C.violet, 0.4), C.violet, lit)} strokeWidth={5 + 2 * lit} strokeLinecap="round" />
            </g>;
          })}
          <Tx x={TRS.x + 24} y={TRS.y + TRS.h - 20} s={28} c={C.violet} w={700} a="start">the translations</Tx>
        </g> : null}
        {/* the solver */}
        {S.on('16.72s') ? <g transform={`translate(0,${d3.dy})`} opacity={d3.o}>
          <rect x={SOL.x - SOL.w / 2 - 4} y={SOL.y - SOL.h / 2 - 4} width={SOL.w + 8} height={SOL.h + 8} rx={24} fill={C.bg} />
          <Solver x={SOL.x} y={SOL.y} w={SOL.w} h={SOL.h} light={S.ease('18.40s', 12)} label="the solver" s={1} />
        </g> : null}
        {/* the size tag */}
        {S.on('20.24s') ? <g opacity={S.lin('20.24s', 10)}>
          <path d={`M${SOL.x + SOL.w / 2 + 20},${SOL.y - 40} h40 M${SOL.x + SOL.w / 2 + 20},${SOL.y + 40} h40 M${SOL.x + SOL.w / 2 + 40},${SOL.y - 40} v80`} stroke={C.green} strokeWidth={2.5} fill="none" />
          <Tx x={SOL.x + SOL.w / 2 + 64} y={SOL.y + 10} s={28} c={C.green} w={700} a="start">the smallest</Tx>
          <path d={`M${DOC.x + DOC.w + 14},${DOC.y + 10} h20 M${DOC.x + DOC.w + 14},${DOC.y + DOC.h} h20 M${DOC.x + DOC.w + 24},${DOC.y + 10} v${DOC.h - 10}`} stroke={rgba(C.paper, 0.7)} strokeWidth={2.5} fill="none" />
        </g> : null}
        {/* the tag at the crack */}
        {S.on('23.84s') ? <path d={`M${GRS.x + GRS.w - 6},${GRS.y + 198} L1040,${GRS.y + 130}`} stroke={C.red} strokeWidth={2.5} strokeDasharray="7 6" opacity={S.lin('23.84s', 8)} /> : null}
        {/* the two receipts trade places */}
        {S.on('27.00s') ? <g opacity={S.lin('27.00s', 8)}>
          <MiniReceipt x={lerp(1060, 1320, swap)} y={700} ok={false} s={0.9} />
          <MiniReceipt x={lerp(1320, 1060, swap)} y={700} ok s={0.9} />
        </g> : null}
        {/* a faint second pile: Lean */}
        {S.on('33.76s') ? <g opacity={0.75 * S.lin('33.76s', 12)} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="8 6">
          <rect x={1580} y={770} width={290} height={140} rx={6} />
          <rect x={1610} y={690} width={230} height={100} rx={6} />
          <rect x={1640} y={630} width={170} height={74} rx={6} />
          <rect x={1675} y={592} width={100} height={48} rx={6} />
        </g> : null}
        {S.on('33.76s') ? <Tx x={1725} y={880} s={26} c={C.slate} w={700} o={S.lin('33.76s', 12, 6)}>your model</Tx> : null}
      </Svg>
      <Lb at="23.84s" x={1040} y={470} w={560} s={28} c={C.text} wt={700} wrap>is the 10% tax charged on the credit purchase too?</Lb>
      <Lb at="33.76s" d={6} x={1680} y={520} s={28} c={C.slate} wt={800}>Lean</Lb>
      <Lb at="30.08s" x={0} y={946} w={1920} center s={30} c={C.text} wt={600} it>“Soundness of ARc heavily depends on the quality of the policy model.”</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S8-2
// S8-2: limits dropped into the grid as black squares
const PAT35 = Array.from({length: 4}, () => '................');
const Q35 = 90, GX35 = 240, GY35 = 220;
const BLK: {r: number; c: number; at: string; t: string}[] = [
  {r: 0, c: 5, at: '2.64s', t: 'tables, cross-references, unstated assumptions'},
  {r: 2, c: 9, at: '7.52s', t: 'pronouns and time'},
  {r: 1, c: 3, at: '11.92s', t: '3 LLM calls per check, about 5–15 s'},
  {r: 3, c: 12, at: '16.16s', t: 'vetting: a real upfront cost'},
  {r: 1, c: 13, at: '17.68s', t: 'mutated answers ≠ real mistakes?'},
];
const NEXT: {at: string; t: string}[] = [
  {at: '23.84s', t: 'smarter vetting'},
  {at: '24.96s', t: 'better translators'},
  {at: '26.24s', t: 'richer logic'},
  {at: '28.16s', t: 'three nines (99.9%)'},
];

export const F35: React.FC = () => {
  const S = useS();
  const build = S.ease('1.60s', 24);
  return (
    <>
      <H color={C.red}>Limits</H>
      <Svg>
        <Grid x={GX35} y={GY35} q={Q35} pat={PAT35} ink={0.7 * build} build={build} nums={false} sw={2.5} />
        {BLK.map((b, i) => {
          if (!S.on(b.at)) return null;
          const p = S.ease(b.at, 14);
          const x = GX35 + b.c * Q35, y = GY35 + b.r * Q35;
          const cut = S.lin(b.at, 12, 8);
          return <g key={i}>
            {/* the rest of the entry is cut short */}
            <rect x={x + Q35} y={y + 3} width={(16 - b.c - 1) * Q35 - 3} height={Q35 - 6} fill={rgba(C.bg, 0.6 * cut)} />
            <g transform={`translate(0,${(1 - p) * -70})`} opacity={clamp01(p * 1.5)}>
              <rect x={x} y={y} width={Q35} height={Q35} fill="#07080a" stroke={rgba(C.blue, 0.6)} strokeWidth={2} />
              <Tx x={x + Q35 / 2} y={y + Q35 / 2 + 14} s={40} c={C.text} w={800} mono>{i + 1}</Tx>
            </g>
          </g>;
        })}
        {/* pencil arrows write past the black squares */}
        {NEXT.map((n, i) => {
          if (!S.on(n.at)) return null;
          const b = BLK[i];
          const y = GY35 + b.r * Q35 + Q35 / 2 - 26;
          const x1 = GX35 + (b.c - 1) * Q35 + 20, x2 = GX35 + (b.c + 2) * Q35 - 10;
          const p = S.ease(n.at, 14);
          return <g key={i}>
            <Draw d={`M${x1},${y + 8} Q${(x1 + x2) / 2},${y - 22} ${x2},${y + 8}`} p={p} c={C.you} w={4.5} len={420} />
            {p > 0.85 ? <path d={`M${x2 - 16},${y - 6} L${x2},${y + 8} L${x2 - 20},${y + 14}`} stroke={C.you} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={(p - 0.85) / 0.15} /> : null}
          </g>;
        })}
      </Svg>
      {/* the limits, numbered as their squares */}
      <Lb at="2.64s" x={120} y={636} s={26} c={C.dim} wt={800} style={{letterSpacing: 2}}>LIMITS</Lb>
      {BLK.map((b, i) => (
        <Lb key={i} at={b.at} d={6} x={120} y={680 + i * 60} s={30} c={C.text} wt={600}>
          <span style={{...txt(30, 800, C.text, true), display: 'inline-block', width: 44, height: 44, lineHeight: '44px', textAlign: 'center', background: '#07080a', border: `2px solid ${rgba(C.blue, 0.6)}`, marginRight: 16}}>{i + 1}</span>{b.t}
        </Lb>
      ))}
      <Lb at="23.84s" x={1180} y={636} s={26} c={C.dim} wt={800} style={{letterSpacing: 2}}>NEXT</Lb>
      {NEXT.map((n, i) => (
        <Lb key={i} at={n.at} d={4} x={1180} y={680 + i * 60} s={30} c={C.you} wt={600} it>
          <span style={{...txt(28, 800, C.you, true), marginRight: 14}}>past {i + 1} →</span>{n.t}
        </Lb>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S8-3
// S8-3: ARc's entry crossing four neighbours, one shared square each
const Q36 = 150, AX = 420, AY = 500;
const NB: {col: number; at: string; diffAt: string; name: string; share: string; diff: string; c: string}[] = [
  {col: 1, at: '3.68s', diffAt: '6.56s', name: 'LLM judges & hallucination checkers', share: 'check answers', diff: 'no formal guarantee', c: C.violet},
  {col: 3, at: '8.00s', diffAt: '10.96s', name: 'LINC, Logic-LM, SAT-LM, Proof of Thought', share: 'LLM writes logic', diff: 'formalize everything, every time', c: C.violet},
  {col: 5, at: '12.24s', diffAt: '16.00s', name: 'math autoformalization', share: 'a prover decides', diff: 'theories already written by people', c: C.slate},
  {col: 7, at: '18.08s', diffAt: '20.76s', name: 'policy languages like Catala', share: 'rules as logic', diff: 'people write the law in logic', c: C.amber},
];
const OWN: {col: number; at: string; t: string}[] = [
  {col: 0, at: '23.44s', t: 'formalize the policy once'},
  {col: 2, at: '24.64s', t: 'people vet it'},
  {col: 4, at: '25.60s', t: "cross-check every answer's translation"},
  {col: 6, at: '28.44s', t: 'by proof'},
];

export const F36: React.FC = () => {
  const S = useS();
  const across = S.ease('2.00s', 22);
  const blue = S.lin('28.44s', 12);
  const sqText = (x: number, y: number, h: number, t: string, c: string, o: number, s = 26) => (
    <div style={{position: 'absolute', left: x + 8, top: y, width: Q36 - 16, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: o}}>
      <div style={{...txt(s, 700, c), whiteSpace: 'normal', lineHeight: 1.18}}>{t}</div>
    </div>
  );
  return (
    <>
      <H color={C.blue}>Neighbours</H>
      <Svg>
        {/* the four down entries */}
        {NB.map((n, i) => {
          if (!S.on(n.at)) return null;
          const p = S.ease(n.at, 18);
          const x = AX + n.col * Q36;
          return <g key={i} opacity={clamp01(p * 1.4)}>
            {[-1, 1, 2].map(r => {
              const y = AY + r * Q36;
              const sp = clamp01(p * 3 - (r + 1) * 0.5);
              return <rect key={r} x={x} y={y + (1 - sp) * -20} width={Q36} height={Q36} fill={rgba(n.c, r > 0 ? 0.1 * S.lin(n.diffAt, 10) : 0.05)} stroke={n.c} strokeWidth={3} opacity={sp} />;
            })}
          </g>;
        })}
        {/* ARc's across entry */}
        {Array.from({length: 8}, (_, c) => {
          const sp = clamp01(across * 8 - c);
          if (sp <= 0) return null;
          const nb = NB.find(n => n.col === c);
          const shared = nb && S.on(nb.at);
          const own = OWN.find(o => o.col === c);
          const fill = shared ? rgba(nb!.c, 0.16) : own && S.on(own.at) ? rgba(C.blue, 0.12 + 0.12 * blue) : rgba(C.blue, 0.03);
          return <rect key={c} x={AX + c * Q36} y={AY} width={Q36} height={Q36} fill={fill} stroke={mix(rgba(C.blue, 0.55), C.blue, blue)} strokeWidth={3 + 2 * blue} opacity={sp} />;
        })}
        {blue > 0 ? <rect x={AX - 6} y={AY - 6} width={8 * Q36 + 12} height={Q36 + 12} rx={6} fill="none" stroke={C.blue} strokeWidth={4} opacity={blue} /> : null}
      </Svg>
      <Lb at="2.00s" x={120} y={AY + Q36 / 2 - 44} s={72} c={C.blue} wt={800}>ARc</Lb>
      {/* names above, shared squares lettered, differences below */}
      {NB.map((n, i) => S.on(n.at) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: AX + n.col * Q36 + Q36 / 2 - 145, top: AY - Q36 - 132, width: 290, height: 120, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', textAlign: 'center', opacity: S.lin(n.at, 10)}}>
            <div style={{...txt(26, 800, n.c), whiteSpace: 'normal', lineHeight: 1.18}}>{n.name}</div>
          </div>
          {sqText(AX + n.col * Q36, AY, Q36, n.share, C.text, S.lin(n.at, 10, 8), 26)}
          {S.on(n.diffAt) ? sqText(AX + n.col * Q36, AY + Q36, Q36, n.diff, n.c, S.lin(n.diffAt, 10), 24) : null}
        </React.Fragment>
      ) : null)}
      {OWN.map((o, i) => S.on(o.at) ? <React.Fragment key={i}>{sqText(AX + o.col * Q36, AY, Q36, o.t, C.blue, S.lin(o.at, 10), o.t.length > 20 ? 24 : 26)}</React.Fragment> : null)}
    </>
  );
};
