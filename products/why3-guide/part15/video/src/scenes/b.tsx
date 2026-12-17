// Chapter 2, first half: code that jumps, the map, MLCFG, the cut.
import React from 'react';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, In, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, W, Lst, GoalChip, lY, lX, cw, LH, lstH, pw, Lb, M, Note, Term, ChipAt, PenCorner, GRAPH, AMB, PAPER, PINK, TMap, Person, lerp, clamp01, mix, type Isle} from './_shared';
import {ARR, RUN} from '../model';

// ================================================================ S0201 The fire pole into the loop
const C_MAX = `/*@ requires n >= 0 && \\valid(a,0,n);
  @ ensures \\forall integer j ; 0 <= j < n ==> \\result >= a[j]; */
int max_array(int a[], int n) {
  int m, i = 0;
  goto L;
  do {
    if (a[i] > m) { L: m = a[i]; }
    /*@ invariant 0 <= i < n && \\forall integer j ; 0 <= j <= i ==> m >= a[j]; */
    i++;
  } while (i < n);
  return m;
}`;
const CM = {x: 100, y: 222, s: 27};
export const S0201: React.FC = () => {
  const S = useS();
  const open = S.ease('jump', 16) * 34;
  const lane = CM.s * LH;
  const top = lY(CM.y, 0, CM.s, true);
  const yGoto = top + 4 * lane, yIf = top + 6 * lane + 2 * open;
  const slide = S.ease('jump', 26, 12);
  const px = lX(CM.x, 22.5, CM.s) - 22;
  const fy = lerp(yGoto + 4, yIf + 2, slide);
  const cardH = lstH(12, CM.s, true) + 2 * open;
  const dimmed = (i: number) => (i === 6 ? 1 - 0.6 * Math.sin(Math.PI * clamp01(slide * 1.2)) : 1);
  const intro = S.on('card') ? 1 - S.lin('card', 8) : 1;
  const ay = 900;
  return (
    <>
      <PenCorner tab={1} at="pen" />
      <H color={GRAPH}>Code that jumps</H>
      {intro > 0 ? (
        <div style={{opacity: intro, color: C.text}}>
          <Term at="pen" d={14} x={100} y={262} w={1000} word="MLCFG" c={GRAPH} s={34}>WhyML whose function bodies are labelled blocks joined by gotos (experimental)</Term>
          <Term at="pen" d={110} x={100} y={420} w={1000} word="use 1" c={GRAPH} s={34}>algorithms written in an unstructured style</Term>
          <Term at="pen" d={190} x={100} y={530} w={1000} word="use 2" c={GRAPH} s={34}>a target when translating unstructured code, such as assembly, into Why3</Term>
          <Svg>
            {[[1380, 340, 'L'], [1640, 480, 'L1'], [1380, 620, 'L2']].map(([x, y, t], i) => (
              <g key={i} opacity={S.lin('pen', 10, 30 + i * 12)}><rect x={+x - 100} y={+y - 46} width={200} height={92} rx={14} fill="#241b44" stroke={GRAPH} strokeWidth={4} /><text x={+x} y={+y + 13} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={700} fill={C.text}>{t}</text></g>))}
            <g opacity={S.lin('pen', 14, 60)} stroke={GRAPH} strokeWidth={5} fill="none">
              <path d="M1484,350 Q1620,360 1640,426" /><path d="M1640,530 Q1620,610 1490,622" /><path d="M1380,570 L1380,396" />
              <polygon points="0,0 -18,-10 -18,10" fill={GRAPH} transform="translate(1642,432) rotate(80)" /><polygon points="0,0 -18,-10 -18,10" fill={GRAPH} transform="translate(1484,622) rotate(180)" /><polygon points="0,0 -18,-10 -18,10" fill={GRAPH} transform="translate(1380,390) rotate(-90)" />
            </g>
            <text x={1456} y={500} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill={C.slate} opacity={S.lin('pen', 14, 70)}>goto</text>
          </Svg>
        </div>
      ) : null}
      <In at="card" x={CM.x} y={CM.y} w={1430} from="up">
        <Lst code={C_MAX} lang="c" s={CM.s} w={1430} edge={C.blue} title="max_array.c" tag="corrected: parentheses balanced; layout compacted" gap={{6: open, 7: open}} op={dimmed}
          hl={S.on('zero') ? [1] : S.on('jump') ? [5, 7] : []} hlColor={S.on('zero') ? AMB : C.gold} />
      </In>
      {S.on('jump') ? (
        <Svg>
          <g opacity={S.lin('jump', 8)}>
            <line x1={px} y1={yGoto + 6} x2={px} y2={lerp(yGoto + 6, yIf + 4, S.ease('jump', 12))} stroke="#e0b34a" strokeWidth={11} strokeLinecap="round" />
            <line x1={lX(CM.x, 10, CM.s)} y1={yGoto + lane / 2} x2={px - 4} y2={yGoto + lane / 2} stroke="#e0b34a" strokeWidth={5} strokeDasharray="9 8" />
          </g>
          {!S.on('zero') ? (
            <g transform={`translate(${px + 20},${fy + 4}) scale(0.72)`} opacity={S.lin('jump', 6, 8)}>
              <Person c="#e5645e" arm={[-24, -96]} hat={<path d="M-24,-108 Q0,-142 24,-108 Z" fill="#ffcf5c" stroke="none" />} />
            </g>
          ) : null}
        </Svg>
      ) : null}
      <Lb at="zero" d={6} x={1556} y={284} w={300} s={30} c={AMB} wt={800}>allows n = 0</Lb>
      {S.on('zero') ? (
        <Svg>
          <text x={130} y={ay + 48} fontFamily={MONO} fontSize={34} fontWeight={700} fill={C.text} opacity={S.lin('zero', 10)}>a, with n = 0:</text>
          <g opacity={S.lin('zero', 10, 10)}><rect x={450} y={ay} width={10} height={76} fill={C.slate} /><rect x={1020} y={ay} width={10} height={76} fill={C.slate} opacity={0} />
            <text x={482} y={ay + 48} fontFamily={FONT} fontSize={30} fontWeight={600} fill={C.dim}>no cells</text></g>
          <g opacity={S.lin('read', 8)}>
            <rect x={660} y={ay} width={110} height={76} rx={8} fill="none" stroke={W.invalid} strokeWidth={4} strokeDasharray="10 8" />
            <text x={715} y={ay + 50} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill={W.invalid}>a[0]</text>
            <g transform={`translate(${850},${lerp(ay - 60, ay + 76, S.ease('read', 12))}) scale(0.62)`}><Person c="#e5645e" arm={[-30, -60]} hat={<path d="M-24,-108 Q0,-142 24,-108 Z" fill="#ffcf5c" stroke="none" />} /></g>
            <text x={920} y={ay + 52} fontFamily={FONT} fontSize={44} fontWeight={800} fill={W.invalid}>✗</text>
            <text x={976} y={ay + 48} fontFamily={FONT} fontSize={30} fontWeight={700} fill={W.invalid}>the first jump reads outside the array</text>
          </g>
        </Svg>
      ) : null}
      <Illus x={1600} y={930} at="card" d={8} />
    </>
  );
};

// ================================================================ S0202 The control-flow graph as a treasure map
export const S0202: React.FC = () => {
  const S = useS();
  const un = S.ease(0, 26);
  const e = (k: string, d = 0) => S.ease(k, 18, d);
  return (
    <>
      <H color={GRAPH}>The same code as a graph</H>
      <TMap x={180} y={232} w={1560} unroll={un} fs={36}
        isle={{entry: S.lin(0, 10, 18), L: S.lin('entry', 10, 16), invariant: S.lin('l', 10, 14), cond: S.lin('cond', 10, 14), exit: S.lin('exit', 10, 8), do: S.lin('do', 10, 12)}}
        path={{i0: e('entry', 8), ma: e('l', 4), inc: e('cond', 4), ge: e('exit', 2), lt: e('do', 2), le: e('back', 4), gt: e('big', 4)}}
        trace={[{edges: ['inc', 'lt', 'le'], p: S.lin('two', 34) * (S.on('both') ? 1 : 1)}, {edges: ['ma', 'inc', 'lt', 'gt'], p: S.lin('two', 34, 30)}]} rose={S.ease('both', 16, 6)} />
      <Term at={0} d={20} x={180} y={984} word="control-flow graph" c={GRAPH} s={25}>one spot per point in the code, one path per step or jump</Term>
      <Illus x={1330} y={990} at={0} d={20} t="redrawn from the source" />
    </>
  );
};

// ================================================================ S0203 A choose-your-own-adventure book
const SHAPE = `let cfg f (x1: t1) ... (xn: tn): t
  requires { Pre }
  ensures  { Post }
=
 var y1: u1;  ...  var yk: uk;
 { instructions; terminator }
 L1 { instructions1; terminator1 }
 ...
 Lj { instructionsj; terminatorj }`;
export const S0203: React.FC = () => {
  const S = useS();
  const open = S.ease(0, 24, 4);
  const BX = 100, BY = 236, PW = 430, PH = 700;
  const pass = (k: string, n: string, body: string, end: string, y: number, left: number) => S.on(k) ? (
    <div style={{position: 'absolute', left, top: y, width: PW - 56, opacity: S.lin(k, 10), color: PINK}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: '#8c2f1b'}}>{n}</div>
      <div style={{fontFamily: MONO, fontSize: 25, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.35}}>{body}</div>
      <div style={{fontFamily: FONT, fontSize: 27, fontStyle: 'italic', fontWeight: 600, lineHeight: 1.25, marginTop: 2, color: '#3f2d8a'}}>{end}</div>
    </div>
  ) : null;
  const hl = S.on('only') ? [] : S.on('instr') ? [6, 7, 9] : S.on('vars') ? [5] : S.on('let') ? [1, 2, 3] : [];
  return (
    <>
      <H color={GRAPH}>How MLCFG is written</H>
      {/* the book */}
      <div style={{position: 'absolute', left: BX, top: BY, width: 2 * PW, height: PH, opacity: S.lin(0, 10), color: PINK}}>
        <div style={{position: 'absolute', inset: '-10px -12px', background: '#5b2f6e', borderRadius: 12}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, background: 'linear-gradient(90deg, #efe4c8, #e9dcbb 85%, #c9b88f)', transformOrigin: 'right', transform: `scaleX(${open})`}} />
        <div style={{position: 'absolute', left: PW, top: 0, width: PW, height: PH, background: 'linear-gradient(90deg, #c9b88f, #e9dcbb 15%, #efe4c8)'}} />
        <div style={{opacity: S.lin(0, 10, 18)}}>
          <div style={{position: 'absolute', left: 28, top: 22, width: PW - 56, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#5b2f6e', lineHeight: 1.15}}>You are the program. Choose your path.</div>
        </div>
        {pass('vars', 'The characters', 'var i m: int;', '', 110, 28)}
        {pass('instr', 'Start here', 'i <- 0;', '', 226, 28)}
        {S.on('goto') ? <div style={{position: 'absolute', left: 28, top: 312, opacity: S.lin('goto', 10), fontFamily: FONT, fontSize: 27, fontStyle: 'italic', fontWeight: 600, color: '#3f2d8a'}}>Turn to L. <M c="#8c2f1b">goto</M></div> : null}
        {pass('switch', 'L1', 'i <- i + 1;', '', 392, 28)}
        {S.on('switch') ? <div style={{position: 'absolute', left: 28, top: 480, width: PW - 50, opacity: S.lin('switch', 10, 6), fontFamily: FONT, fontSize: 27, fontStyle: 'italic', fontWeight: 600, color: '#3f2d8a', lineHeight: 1.3}}>If True, turn to L2;<br />if False, turn to the end. <M c="#8c2f1b">switch</M></div> : null}
        {pass('ret', 'The end', '', 'The story ends here.', 30, PW + 34)}
        {S.on('ret') ? <div style={{position: 'absolute', left: PW + 34, top: 112, opacity: S.lin('ret', 10, 4), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#8c2f1b'}}>return (m, ind)</div> : null}
        {pass('absurd', 'A locked page', '', 'This passage can never be reached.', 230, PW + 34)}
        {S.on('absurd') ? <div style={{position: 'absolute', left: PW + 34, top: 352, opacity: S.lin('absurd', 10, 4), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#8c2f1b'}}>absurd</div> : null}
        {S.on('only') ? (
          <div style={{position: 'absolute', left: PW + 34, top: 460, width: PW - 56, opacity: S.lin('only', 10)}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: '#8c2f1b'}}>Misprint</div>
            <div style={{position: 'relative', fontFamily: MONO, fontSize: 25, fontWeight: 600, lineHeight: 1.35, whiteSpace: 'pre', display: 'inline-block'}}>return m;<div style={{position: 'absolute', left: -4, top: 15, height: 5, width: `${108 * S.ease('only', 14, 10)}%`, background: '#c22b2b'}} /></div>
            <div style={{fontFamily: MONO, fontSize: 25, fontWeight: 600}}>i &lt;- i + 1</div>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, marginTop: 8, lineHeight: 1.25}}>return and absurd can only end a passage</div>
          </div>
        ) : null}
      </div>
      <In at="let" x={1010} y={236} w={810} from="right"><Lst code={SHAPE} lang="cfg" s={28} w={810} title="the shape" tag="from the source" hl={hl} hlColor={GRAPH} /></In>
      <Term at="instr" d={6} x={1010} y={702} w={810} word="block" c={GRAPH}>instructions of type unit, then one terminator; a <b>label</b> names it</Term>
      <Term at="goto" d={4} x={1010} y={800} w={810} word="terminator" c={GRAPH}><M>goto</M>, <M>switch</M>, <M>return</M> or <M>absurd</M></Term>
      <Term at="rec" x={1010} y={872} w={810} word="also" c={GRAPH}><M>let rec cfg f … with g …</M> for several functions together; files hold <M>module</M>s and <M>scope</M>s, as usual</Term>
      <Illus x={100} y={966} at={0} d={8} />
    </>
  );
};

// ================================================================ S0204 Three music stands
const HEAD = `let cfg max_array (a:array int) : (max: int, ghost ind:int)
  requires { length a > 0 }
  ensures  { 0 <= ind < length a }
  ensures  { forall j. 0 <= j < length a -> a[ind] >= a[j] }
=
var i m: int;
ghost var ind: int;`;
export const S0204: React.FC = () => {
  const S = useS();
  const hl = S.on('ghost') ? [7] : S.on('vars') ? [6] : S.on('ens') ? [3, 4] : S.on('req') ? [2] : S.on('pair') ? [1] : [];
  const fold = S.ease('drop', 20);
  const GY = 968;
  const stand = (x: number, name: string, ghost: boolean, k: string, d: number) => {
    const f = ghost ? fold : 0, col = ghost ? C.teal : '#c9cfdf', dash = ghost ? '10 8' : undefined;
    const play = !ghost && S.on('cant') ? Math.sin(S.f / 5) * 5 : 0;
    return (
      <g opacity={S.lin(k, 10, d)} transform={`translate(${x},${GY}) scale(1,${1 - 0.88 * f})`}>
        <g stroke={col} strokeWidth={7} strokeLinecap="round" fill="none" strokeDasharray={dash}>
          <line x1={0} y1={-150} x2={0} y2={-8} /><line x1={0} y1={-34} x2={-44} y2={0} /><line x1={0} y1={-34} x2={44} y2={0} />
        </g>
        <path d="M-100,-268 L100,-268 L84,-150 L-84,-150 Z" fill={ghost ? rgba(C.teal, 0.1) : '#2a3558'} stroke={col} strokeWidth={5} strokeDasharray={dash} />
        <rect x={-78} y={-256} width={156} height={94} fill={PAPER} />
        <text x={0} y={-192} textAnchor="middle" fontFamily={MONO} fontSize={44} fontWeight={700} fill={PINK}>{name}</text>
        {/* the chair and its player */}
        <g transform="translate(170,0)" stroke={col} strokeWidth={7} strokeLinecap="round" fill="none" strokeDasharray={dash}>
          <path d="M-34,0 V-66 H34 V0 M34,-66 V-150" />
        </g>
        {!ghost ? (
          <g transform="translate(166,-62)" stroke="#8fa3cf" strokeLinecap="round" fill="none">
            <line x1={0} y1={0} x2={0} y2={-64} strokeWidth={18} /><line x1={0} y1={0} x2={-42} y2={6} strokeWidth={11} /><line x1={-42} y1={6} x2={-44} y2={58} strokeWidth={11} />
            <circle cx={0} cy={-92} r={17} fill="#8fa3cf" stroke="none" />
            <ellipse cx={-28} cy={-46} rx={20} ry={12} fill="#a8662f" stroke="#5b3316" strokeWidth={3} transform="rotate(-24 -28 -46)" />
            <line x1={-70 + play} y1={-84} x2={6 + play} y2={-30} stroke="#e9dfc6" strokeWidth={5} />
          </g>
        ) : null}
      </g>
    );
  };
  const nt = S.lin('cant', 50, 4);
  return (
    <>
      <H color={GRAPH}>max_array in MLCFG: the head</H>
      <In at={0} x={100} y={226} w={1180} from="up"><Lst code={HEAD} lang="cfg" s={30} w={1180} title="max_array.mlcfg" tag="from the source" hl={hl} hlColor={GRAPH} /></In>
      <Term at="pair" x={1320} y={240} w={500} word="result" c={GRAPH}>a pair, <M>max</M> and <M>ind</M></Term>
      <Term at="req" x={1320} y={316} w={500} word="requires" c={GRAPH}>a non-empty array</Term>
      <Term at="ens" x={1320} y={392} w={500} word="ensures" c={GRAPH}><M>ind</M> is an index whose element is at least every other</Term>
      <Term at="ghost" d={6} x={1320} y={502} w={500} word="ghost" c={C.teal}>exists for the proof only</Term>
      <Svg>
        <line x1={100} y1={GY + 4} x2={1820} y2={GY + 4} stroke={C.line} strokeWidth={5} opacity={S.lin('vars', 10)} />
        {stand(240, 'i', false, 'vars', 0)}{stand(660, 'm', false, 'vars', 8)}{stand(1080, 'ind', true, 'ghost', 0)}
        {/* the audience */}
        <g opacity={S.lin('cant', 10)}>{[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${1520 + i * 84},${GY})`}><path d="M-34,0 Q-34,-64 0,-64 Q34,-64 34,0 Z" fill="#33406b" /><circle cx={0} cy={-84} r={22} fill="#33406b" /></g>)}
          <text x={1646} y={GY - 130} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.dim}>the real results</text></g>
        {nt > 0 && nt < 1 ? <g transform={`translate(${1230 + nt * 210},${GY - 250 - Math.sin(nt * 3) * 40})`} opacity={1 - nt} fill={C.teal}><ellipse cx={0} cy={30} rx={18} ry={13} /><rect x={13} y={-34} width={6} height={64} /><path d="M16,-34 Q40,-22 34,2 Q32,-14 16,-18 Z" /></g> : null}
      </Svg>
      <Lb at="cant" d={30} x={1290} y={GY - 226} w={220} s={25} c={C.teal} wt={600}>the note never arrives</Lb>
      <Lb at="drop" d={14} x={960} y={GY - 110} w={260} center s={25} c={C.teal} wt={700}>folded away by extraction</Lb>
      <Illus x={1640} y={GY + 18} at="vars" />
    </>
  );
};

// ================================================================ S0205 The blocks, laid on the map (callback)
const BODY = `{ i <- 0; goto L }
L  { m <- a[i]; ind <- i; goto L1 }
L1 { invariant i_bounds   { 0 <= i < length a };
     invariant ind_bounds { 0 <= ind < length a };
     invariant m_and_ind  { m = a[ind] };
     invariant m_is_max   { forall j. 0 <= j <= i -> m >= a[j] };
     i <- i + 1;
     switch (i < length a)
     | True  -> goto L2
     | False -> return (m, ind) end }
L2 { switch (a[i] > m) | True -> goto L | False -> goto L1 end }`;
export const S0205: React.FC = () => {
  const S = useS();
  const BX = 80, BY = 226, s = 27, w = 1140;
  const merge = S.ease('ret', 22);
  const inv = [1010, 215] as const;
  const pos: Partial<Record<Isle, readonly [number, number]>> = {cond: [lerp(1090, inv[0], merge), lerp(590, inv[1], merge)], exit: [1350, 440]};
  const hl = S.on('noif') ? [8, 11] : S.on('b2') ? [11] : S.on('ret') ? [10] : S.on('add') ? [7, 8, 9] : S.on('b1') ? [3, 4, 5, 6] : S.on('bl') ? [2] : S.on('b0') ? [1] : [];
  const MX = 1250, MY = 300, MW = 600, k = MW / 1500;
  // a block's label flies from the listing onto its island
  const fly = (cue: string, line: number, label: string, isle: Isle, d = 6) => {
    if (!S.on(cue, d)) return null;
    const p = S.ease(cue, 24, d);
    const to = pos[isle] ?? ({L: [520, 200], invariant: [1050, 215], do: [500, 580]} as any)[isle];
    const x = lerp(lX(BX, 0, s) - 6, MX + to[0] * k - 34, p), y = lerp(lY(BY, line - 1, s, true), MY + to[1] * k - 78, p) - Math.sin(Math.PI * p) * 50;
    return <div style={{position: 'absolute', left: x, top: y, width: 68, height: 42, lineHeight: '42px', textAlign: 'center', borderRadius: 8, background: GRAPH, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 28}}>{label}</div>;
  };
  return (
    <>
      <H color={GRAPH}>max_array in MLCFG: the blocks</H>
      <In at={0} x={BX} y={BY} w={w} from="up"><Lst code={BODY} lang="cfg" s={s} w={w} title="max_array.mlcfg" tag="from the source; layout compacted" hl={hl} hlColor={GRAPH} /></In>
      <div style={{opacity: S.lin(0, 12, 6), color: C.text}}>
        <TMap x={MX} y={MY} w={MW} labels={false} fs={58}
          isle={{entry: 1, L: 1, invariant: 1, cond: 1 - clamp01((merge - 0.6) * 3), exit: 1, do: 1}} pos={{...pos, invariant: inv}}
          path={{i0: 1, ma: 1, inc: 1 - clamp01(merge * 4), ge: merge > 0.9 ? S.ease('ret', 14, 22) : merge > 0 ? 0 : 1, lt: merge > 0.9 ? 0 : 1 - clamp01(merge * 4), le: 1, gt: 1}} />
        {merge > 0.9 ? <Svg><g opacity={S.lin('ret', 10, 24)}><path d={`M${MX + 880 * k},${MY + 300 * k} Q${MX + 820 * k},${MY + 520 * k} ${MX + 640 * k},${MY + 590 * k}`} fill="none" stroke="#8c2f1b" strokeWidth={6} strokeDasharray="1 10" strokeLinecap="round" /><polygon points="4,0 -14,-9 -14,9" fill="#8c2f1b" transform={`translate(${MX + 640 * k},${MY + 590 * k}) rotate(158)`} /></g></Svg> : null}
      </div>
      {fly('bl', 2, 'L', 'L')}{fly('b1', 3, 'L1', 'invariant')}{fly('b2', 11, 'L2', 'do')}
      {[['bl', 'L', 'L'], ['b1', 'invariant', 'L1'], ['ret', 'cond', 'the switch that ends L1'], ['ret', 'exit', 'return'], ['b2', 'do', 'L2']].map(([c, a, b], i) => (
        <Lb key={a} at={c} d={14 + (i === 3 ? 8 : 0)} x={1250} y={620 + i * 44} s={28} c={C.slate} wt={600}><span style={{display: 'inline-block', width: 150, color: '#c8d08a'}}>{a}</span> = <M c={GRAPH}>{b}</M></Lb>
      ))}
      <Term at="noif" x={80} y={760} w={1140} word="switch on True and False" c={GRAPH} s={28}>MLCFG has no <M>if … then … else</M> yet, so every test is a <M>switch</M></Term>
    </>
  );
};

// ================================================================ S0206 Ring toss along the array
export const S0206: React.FC = () => {
  const S = useS();
  const X0 = 190, DX = 160, BY = 720, U = 64;
  const bx = (i: number) => X0 + i * DX;
  // the walker's position along the bars
  const wx = interpolate(S.f, [S.at('upd'), S.at('upd', 22), S.at('upd', 44), S.at('tie', 4), S.at('tie', 20), S.at('tie', 34)], [0, 2, 2, 4, 4, 5], CL);
  const st = RUN.steps[Math.min(5, Math.floor(wx + 0.02))];
  const toss = (cue: string, d: number, from: number, to: number) => ({p: S.ease(cue, 16, d), from, to});
  const t1 = toss('upd', 26, 0, 2), t2 = toss('tie', 6, 2, 4);
  const on2 = S.on('tie', 6);
  const tt = on2 ? t2 : t1;
  const qx = bx(lerp(tt.from, tt.to, tt.p)), qy = BY + 62 - Math.sin(Math.PI * tt.p) * 120;
  const px = bx(wx), W0 = 985;
  const gx = px + 62, gy = W0 - 108;
  return (
    <>
      <H color={GRAPH}>Why ind is there</H>
      <Svg>
        {ARR.map((v, i) => (
          <g key={i} opacity={S.lin(0, 8, i * 2)}>
            <rect x={bx(i) - 52} y={BY - v * U} width={104} height={v * U} rx={8} fill={i <= wx ? '#5d4a96' : '#33406b'} stroke={st.ind === i ? C.gold : 'none'} strokeWidth={5} />
            <text x={bx(i)} y={BY - v * U - 16} textAnchor="middle" fontFamily={MONO} fontSize={38} fontWeight={700} fill={C.text}>{v}</text>
            <rect x={bx(i) - 6} y={BY + 18} width={12} height={62} rx={5} fill="#b98f55" /><rect x={bx(i) - 30} y={BY + 78} width={60} height={10} rx={4} fill="#8a6537" />
            <text x={bx(i)} y={BY - 16} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.slate}>{i}</text>
          </g>
        ))}
        <line x1={100} y1={W0 + 4} x2={1110} y2={W0 + 4} stroke={C.line} strokeWidth={5} />
        <g opacity={S.lin('pos', 10)}>
          {S.on('tie') ? <path d={`M${gx + 30},${gy - 30} Q${(gx + qx) / 2 + 60},${(gy + qy) / 2} ${qx + 40},${qy + 4}`} stroke={C.gold} strokeWidth={4} fill="none" opacity={S.lin('tie', 10, 22)} /> : null}
          <ellipse cx={qx} cy={qy} rx={40} ry={15} fill="none" stroke={C.teal} strokeWidth={9} strokeDasharray="12 7" />
          <text x={qx - 46} y={qy + 10} textAnchor="end" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.teal}>ind</text>
        </g>
        <g transform={`translate(${px},${W0})`} opacity={S.lin(0, 10, 10)}><Person c="#8fa3cf" arm={[50, -70]} step={Math.abs(Math.sin(wx * 7))} /></g>
        <g opacity={S.lin(0, 10, 10)}>
          <line x1={gx - 10} y1={gy + 44} x2={gx - 10} y2={gy - 10} stroke="#b98f55" strokeWidth={7} />
          <rect x={gx - 66} y={gy - 56} width={136} height={56} rx={8} fill={PAPER} /><text x={gx + 2} y={gy - 16} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={700} fill={PINK}>m = {st.m}</text>
        </g>
      </Svg>
      <Lb at="tie" d={26} x={520} y={244} s={32} mono c={C.gold} wt={700}>m = a[ind]</Lb>
      <Lb at="tie" d={30} x={740} y={246} s={28} c={C.slate} wt={500}>the third invariant</Lb>
      <In at="never" x={1170} y={236} w={670} from="right">
        <Lst lang="cfg" s={24} w={670} title="the contract" code={'ensures { 0 <= ind < length a }\nensures { forall j. 0 <= j < length a\n            -> a[ind] >= a[j] }'} />
      </In>
      {[['never', `(${RUN.ret[0]}, ${RUN.ret[1]})`, 'what max_array returns', 480], ['bogus', `(0, ${RUN.ret[1]})`, 'zero, with the right ind', 600]].map(([k, v, t, y], i) => (
        <In key={i} at={k as string} d={10} x={1170} y={y as number} w={670} from="right">
          <div style={{boxSizing: 'border-box', height: 104, borderRadius: 14, background: rgba(i ? AMB : W.proved, 0.1), border: `2px solid ${rgba(i ? AMB : W.proved, 0.7)}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', color: C.text, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: MONO, fontSize: 42, fontWeight: 700}}>({i ? <span style={{color: AMB}}>0</span> : RUN.ret[0]}, {RUN.ret[1]})</span>
            <span style={{fontFamily: FONT, fontSize: 27, color: C.slate, flex: 1}}>{t}</span>
            <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: W.proved}}>✓ ✓</span>
          </div>
        </In>
      ))}
      <In at="gap" x={1170} y={734} w={670} from="up"><Lst lang="cfg" s={30} w={670} code={'ensures { max = a[ind] }'} title="+ one more line" tag="added" hl={[1]} hlColor={W.proved} /></In>
      <Note at="gap" d={12} x={1170} y={872} c={C.slate}>holds on every run tested; rules out (0, {RUN.ret[1]})</Note>
      <Illus x={1640} y={960} at={0} />
    </>
  );
};

// ================================================================ S0207 The ring torn open at the cut (tear)
export const S0207: React.FC = () => {
  const S = useS();
  const CX = 480, CY = 590, R = 238;
  const tp = S.lin('cut', 34, 4), tOn = S.on('cut', 2) && tp < 1;
  const ringO = 1 - S.lin('cut', 12, 30);
  const arc = (r: number, a0: number, a1: number) => { const f = (a: number) => [380 + r * Math.cos(a * Math.PI / 180), 340 + r * Math.sin(a * Math.PI / 180)]; const [x0, y0] = f(a0), [x1, y1] = f(a1); return `M${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`; };
  const ring = (
    <svg viewBox="0 0 760 680" width={760} height={680} style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={380} cy={340} r={R} fill="none" stroke={PAPER} strokeWidth={104} />
      <circle cx={380} cy={340} r={R + 52} fill="none" stroke="#b7a67d" strokeWidth={4} /><circle cx={380} cy={340} r={R - 52} fill="none" stroke="#b7a67d" strokeWidth={4} />
      <defs><path id="r1" d={arc(R + 14, -60, 240)} /><path id="r2" d={arc(R - 32, -60, 240)} /></defs>
      <text fontFamily={MONO} fontSize={32} fontWeight={700} fill="#6b35c9"><textPath href="#r1" startOffset="2%">→ L2 → L → L1 → L2 → L → L1 → L2 → L → L1 → L2 → L → L1 →</textPath></text>
      <text fontFamily={MONO} fontSize={28} fontWeight={700} fill="#8c2f1b"><textPath href="#r2" startOffset="2%">→ L2 → L1 → L2 → L1 → L2 → L1 → L2 → L1 → L2 → L1 → L2 →</textPath></text>
      <rect x={318} y={340 - R - 58} width={124} height={116} fill="#cfe3c9" stroke={W.proved} strokeWidth={4} />
      <text x={380} y={340 - R - 12} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={800} fill="#1d5a38">L1</text>
      <text x={380} y={340 - R + 24} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill="#1d5a38">4 invs</text>
    </svg>
  );
  const strips = [['start → L1', 'requires', 'invariants'], ['L1 → L2 → L1', 'invariants', 'invariants'], ['L1 → L2 → L → L1', 'invariants', 'invariants'], ['L1 → return', 'invariants', 'ensures']];
  const INV = ['i_bounds   { 0 <= i < length a }', 'ind_bounds { 0 <= ind < length a }', 'm_and_ind  { m = a[ind] }', 'm_is_max   { forall j. … m >= a[j] }'];
  const apart = S.ease('sep', 18) - S.ease('one', 20);
  const ivY = (i: number) => 440 + i * 62 + apart * [-120, 4, 14, 24][i];
  return (
    <>
      <H color={GRAPH}>Invariants are cuts</H>
      {ringO > 0 ? (
        <div style={{opacity: 1, color: C.text}}>
          <Fx x={100} y={250} w={760} h={680} effects={tOn ? [tear({progress: 1.15 * tp, angle: 0, rotation: 22, jaggedness: 16})] : []} style={{opacity: S.on('cut', 2) ? (ringO > 0.02 ? ringO : 0) : S.lin('rule', 10)}}>{ring}</Fx>
        </div>
      ) : null}
      <Term at="rule" d={10} x={920} y={236} w={900} word="cut" c={GRAPH} s={30}>the proof stops here: prove the invariants when the point is reached, then forget the path and assume them for the next piece</Term>
      {strips.map(([t, a, b], i) => (
        <In key={t} at="cut" d={30 + i * 8} x={920} y={410 + i * 112} w={900} from="left">
          <div style={{position: 'relative', boxSizing: 'border-box', height: 92, background: PAPER, color: PINK, borderRadius: 4, boxShadow: '0 8px 20px rgba(0,0,0,0.45)'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 190, height: 92, background: '#cfe3c9', boxSizing: 'border-box', padding: '12px 0 0', textAlign: 'center', opacity: S.lin('prove', 10, i * 6)}}><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 27, color: '#1d5a38'}}>assume</div><div style={{fontFamily: FONT, fontSize: 25, color: '#1d5a38'}}>{a}</div></div>
            <div style={{position: 'absolute', left: 200, right: 270, top: 24, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: i === 2 ? 30 : 33, whiteSpace: 'nowrap'}}>{t}</div>
            <div style={{position: 'absolute', right: 74, top: 0, width: 190, height: 92, background: '#cfe3c9', boxSizing: 'border-box', padding: '12px 0 0', textAlign: 'center', opacity: S.lin('prove', 10, 20 + i * 6)}}><div style={{fontFamily: FONT, fontWeight: 800, fontSize: 27, color: '#1d5a38'}}>prove</div><div style={{fontFamily: FONT, fontSize: 25, color: '#1d5a38'}}>{b}</div></div>
            <div style={{position: 'absolute', right: 4, top: 22}}>{S.on('prove', 34) ? <div style={{width: 60, height: 48, borderRadius: 24, overflow: 'hidden', transform: 'scale(1)'}}><svg width={60} height={48}><circle cx={30} cy={24} r={22} fill={S.on('prove', 40 + i * 14) ? W.proved : '#8a93ab'} /><text x={30} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C.bg}>{S.on('prove', 40 + i * 14) ? '✓' : '·'}</text></svg></div> : null}</div>
          </div>
        </In>
      ))}
      {/* the four invariants, cut apart and taped back */}
      {S.on('sep') ? INV.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: 100, top: ivY(i), width: 740, height: 58, lineHeight: '54px', boxSizing: 'border-box', background: '#cfe3c9', color: '#143e27', border: `2px solid ${W.proved}`, borderRadius: 4, paddingLeft: 18, fontFamily: MONO, fontWeight: 700, fontSize: 28, whiteSpace: 'pre', opacity: S.lin('sep', 10, i * 3)}}>{t}</div>
      )) : null}
      {apart > 0.5 ? (
        <div style={{position: 'absolute', left: 130, top: 392, width: 680, height: 98, boxSizing: 'border-box', background: PAPER, color: PINK, borderRadius: 4, padding: '10px 18px', opacity: clamp01((apart - 0.5) * 2) * S.lin('sep', 10, 16), border: `2px dashed #8c2f1b`}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, whiteSpace: 'nowrap'}}>assume <M c="#1d5a38">0 &lt;= i &lt; length a</M></div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, whiteSpace: 'nowrap'}}>prove <M c="#8c2f1b">0 &lt;= ind &lt; length a</M></div>
          <div style={{position: 'absolute', right: 16, top: 22}}>{S.on('fail') ? <GoalChip name="goal" status="invalid" from="pending" at="fail" size={30} style={{background: W.code}} /> : null}</div>
        </div>
      ) : null}
      <Lb at="sep" d={10} x={100} y={258} s={30} c={C.slate} wt={700}>{S.on('one') ? 'taped together:' : 'as four separate cuts:'}</Lb>
      <Lb at="fail" d={8} out="one" x={100} y={730} w={740} s={27} c={W.invalid} wt={600}>with i = 0 and ind = −1, the first holds and the second doesn’t</Lb>
      {S.on('one') ? <Svg><g opacity={S.lin('one', 10, 16)}>{[66, 818].map(x => <rect key={x} x={x} y={424} width={44} height={276} fill="#ffcf5c" opacity={0.55} />)}</g></Svg> : null}
      <Lb at="one" d={18} x={100} y={726} w={740} center s={44} c={W.proved} wt={800}>one cut</Lb>
      <Illus x={100} y={960} at="rule" />
    </>
  );
};
void ChipAt; void mix; void cw; void pw; void lstH;
