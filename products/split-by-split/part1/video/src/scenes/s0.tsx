// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {PL, pmap, CLS, PlaneSvg, PlaneLabels, Mark, TwoQ, Tx, Mx, Ic, Oval, Leaf, Edge, kf, lerp, INK, PAPER, PAPER2} from '../motifs';

/** Where the two-question tree sits in the opening (S3-2 returns it here). */
export const TREE0 = {x: 990, y: 300};

// ---------------------------------------------------------------- F01 Two questions
export const F01: React.FC = () => {
  const S = useS();
  const M = pmap();
  const [cx] = M(4.2, 0);
  const [, cy] = M(0, 4.55);
  const top = PL.y, bot = PL.y + PL.s, right = PL.x + PL.s;
  const lit = S.lin('9.28s', 10);
  const div1 = kf(S.f, [S.at('s1'), S.at('13.6s')], [0, 1]);
  const div2 = kf(S.f, [S.at('s2'), S.at('s2', 40)], [0, 1]);
  const tintL = S.lin('15.04s', 14);
  const boxes = S.lin('30.48s', 12);
  const shrink = S.ease('s3', 26);
  // balanced tree: 8 leaves; a path takes right, left, right (to leaf 5)
  const LX = (i: number) => 1060 + i * 102;
  const lvY = [318, 448, 578, 712];
  const step = (k: number) => S.on('38.96s', k * 18) ? S.lin('38.96s', 10, k * 18) : 0;
  const path = [1, 0, 1];
  const nodeX = (lv: number, j: number) => { const span = 8 / 2 ** lv; return (LX(j * span) + LX(j * span + span - 1)) / 2; };
  const pathIdx = (lv: number) => { let j = 0; for (let k = 0; k < lv; k++) j = j * 2 + path[k]; return j; };
  const reach = (i: number) => { let n = 1; for (let k = 0; k < 3; k++) { if (step(k) <= 0) break; const span = 8 / 2 ** (k + 1); if (Math.floor(i / span) !== pathIdx(k + 1)) n = 1 - step(k) * 0.75; } return n; };
  const nReach = step(2) > 0.5 ? 1 : step(1) > 0.5 ? 2 : step(0) > 0.5 ? 4 : 8;
  return (
    <>
      <H color={C.violet}>Two questions</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - shrink}}>
        <Svg>
          <defs><clipPath id="pl01"><rect x={PL.x} y={PL.y} width={PL.s} height={PL.s} /></clipPath></defs>
          <PlaneSvg lit={lit} />
          <g clipPath="url(#pl01)">
            <rect x={PL.x} y={top} width={cx - PL.x} height={PL.s} fill={rgba(C.blue, 0.1 * tintL)} />
            {div1 > 0 ? <rect x={cx - 5} y={lerp(top - PL.s, top, div1)} width={10} height={PL.s} rx={3} fill={C.violet} /> : null}
            {div2 > 0 ? <rect x={lerp(right + 10, cx + 5, div2)} y={cy - 5} width={right - cx} height={10} rx={3} fill={C.violet} /> : null}
          </g>
          {S.on('s1') ? <rect x={cx - 12} y={top - 10} width={24} height={10} rx={3} fill={C.violet} opacity={S.lin('s1', 8)} /> : null}
          {S.on('s2') ? <rect x={right} y={cy - 12} width={10} height={24} rx={3} fill={C.violet} opacity={S.lin('s2', 8)} /> : null}
          {CLS.map(([a, b, k], i) => {
            const at = k ? '3.92s' : '2.8s';
            const j = CLS.slice(0, i).filter(p => p[2] === k).length;
            if (!S.on(at, j * 2)) return null;
            const s = S.sp(at, j * 2);
            const [x, y] = M(a, b);
            return <g key={i} transform={`translate(0 ${(1 - s) * -40})`} opacity={Math.min(1, s * 1.5)}><Mark x={x} y={y} k={k} /></g>;
          })}
          {boxes > 0 ? <g opacity={boxes} fill="none" strokeWidth={5}>
            <rect x={PL.x + 6} y={top + 6} width={cx - PL.x - 14} height={PL.s - 12} rx={6} stroke={C.blue} />
            <rect x={cx + 8} y={cy + 8} width={right - cx - 14} height={bot - cy - 14} rx={6} stroke={C.blue} />
            <rect x={cx + 8} y={top + 6} width={right - cx - 14} height={cy - top - 14} rx={6} stroke={C.gold} />
          </g> : null}
        </Svg>
        <PlaneLabels lit={lit} />
        <Tx x={1400} y={236} s={30} c={C.dim} a="c" at="9.28s" o={1 - shrink}>one input per question</Tx>
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${lerp(0, 80 - TREE0.x, shrink)}px, ${lerp(0, 330 - TREE0.y, shrink)}px)`}}>
        <TwoQ x={TREE0.x} y={TREE0.y} sc={lerp(1, 0.92, shrink)} st={{
          root: S.sp('13.6s'), ea: S.lin('15.04s', 10), a: S.sp('15.04s', 6),
          en2: S.lin('s2', 12, 16), n2: S.sp('s2', 22), eb: S.lin('24.96s', 8), b: S.sp('24.96s', 4), ec: S.lin('26.4s', 8), c: S.sp('26.4s', 4),
        }} />
        <Tx x={TREE0.x + 110 * lerp(1, 0.92, shrink)} y={TREE0.y + 330 * lerp(1, 0.92, shrink)} s={28} c={C.blue} w={700} a="c" at="17.08s">all <Ic k={0} s={0.8} /></Tx>
        <Tx x={TREE0.x + 410 * lerp(1, 0.92, shrink)} y={TREE0.y + 560 * lerp(1, 0.92, shrink)} s={38} c={C.green} w={800} a="c" at="34.0s">a decision tree</Tx>
      </div>
      {/* s3: a balanced tree, b = 8 */}
      {S.on('s3') ? <>
        <Svg>
          <g opacity={S.lin('s3', 14, 6)}>
            {[0, 1, 2].map(lv => Array.from({length: 2 ** lv}, (_, j) => [0, 1].map(c => {
              const x1 = nodeX(lv, j), x2 = lv < 2 ? nodeX(lv + 1, j * 2 + c) : LX(j * 2 + c);
              const on = lv < 3 && pathIdx(lv) === j && path[lv] === c ? step(lv) : 0;
              return <Edge key={`${lv}${j}${c}`} x1={x1} y1={lvY[lv] + 20} x2={x2} y2={lvY[lv + 1] - 22} c={on > 0 ? C.green : C.slate} w={on > 0 ? 6 : 3} />;
            })))}
          </g>
        </Svg>
        {[0, 1, 2].map(lv => Array.from({length: 2 ** lv}, (_, j) => {
          const on = pathIdx(lv) === j && (lv === 0 ? step(0) > 0 : step(lv - 1) > 0.5);
          return <Oval key={`n${lv}${j}`} x={nodeX(lv, j)} y={lvY[lv]} w={74} h={44} o={S.lin('s3', 14, 6)} glow={on ? 1 : 0} />;
        }))}
        {Array.from({length: 8}, (_, i) => <Leaf key={'l' + i} x={LX(i)} y={lvY[3]} z={52} o={S.lin('s3', 14, 6) * reach(i)} c={i === 5 && step(2) > 0.5 ? C.green : C.slate} />)}
        <Tx x={1417} y={236} s={32} c={C.text} w={700} a="c" at="s3" d={6}>b = 8 leaves</Tx>
        <Illus x={1660} y={240} t="for example" at="s3" d={6} />
        <Tx x={1417} y={772} s={30} c={C.dim} a="c" at="38.96s">leaves still reachable: <span style={{color: C.green, fontWeight: 800}}>{nReach}</span></Tx>
        <Tx x={1417} y={850} s={36} c={C.text} w={700} a="c" at="41.28s"><span style={{color: C.dim, fontWeight: 600}}>about </span><Mx t="log_2 b" /><span style={{color: C.dim, fontWeight: 600}}> questions: </span><Mx t="log_2 8 = 3" /></Tx>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 Title: Ask, Split, Repeat (a routing slip)
const STOPS = [
  {k: '5.52s', t: 'which question?', n: '(impurity)'},
  {k: '11.04s', t: 'predicting numbers', n: '(regression trees)'},
  {k: '16.48s', t: 'cutting back', n: '(pruning)'},
];
export const F02: React.FC = () => {
  const S = useS();
  const s = S.sp(0, 0, {damping: 18});
  const word = (k: string | number) => S.lin(k, 6);
  const SX = 440, SY = 190, SW = 1040, SH = 780;
  return (
    <>
      <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, transform: `translateY(${(1 - s) * 80}px) rotate(-0.6deg)`, opacity: Math.min(1, s * 2),
        background: PAPER, borderRadius: 10, border: `3px solid ${PAPER2}`, boxShadow: '0 30px 70px rgba(0,0,0,0.55)'}}>
        <div style={{position: 'absolute', left: 50, top: 34, color: '#7a6d52', fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 6}}>ROUTING SLIP</div>
        <div style={{position: 'absolute', left: 50, right: 50, top: 76, height: 3, background: '#b9aa86'}} />
        <div style={{position: 'absolute', left: 50, top: 110, color: INK, fontFamily: FONT, fontSize: 108, fontWeight: 800, letterSpacing: -1, whiteSpace: 'nowrap'}}>
          <span style={{opacity: word(0)}}>Ask, </span><span style={{opacity: word('0.72s')}}>Split, </span><span style={{opacity: word('1.36s')}}>Repeat</span>
        </div>
        <div style={{position: 'absolute', left: 50, right: 50, top: 262, height: 3, background: '#b9aa86'}} />
        {STOPS.map((st, i) => {
          const y = 330 + i * 140;
          const show = S.lin('s1', 10, i * 5);
          const pen = S.ease(st.k, 26);
          return (
            <div key={i} style={{position: 'absolute', left: 50, top: y, width: SW - 100, height: 110, opacity: show}}>
              <div style={{position: 'absolute', left: 0, top: 0, color: '#7a6d52', fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 3}}>{`STOP ${i + 1}`}</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 96, height: 2, background: '#b9aa86'}} />
              <div style={{position: 'absolute', left: 150, top: 26, clipPath: `inset(-10px ${(1 - pen) * 100}% -10px 0)`, color: '#1d3b6e', fontFamily: FONT, fontSize: 52, fontWeight: 600, fontStyle: 'italic', whiteSpace: 'nowrap'}}>
                {st.t} <span style={{fontSize: 38, color: '#3d5a8a'}}>{st.n}</span>
              </div>
            </div>
          );
        })}
      </div>
      <Illus x={1500} y={196} at={0} d={10} />
    </>
  );
};
