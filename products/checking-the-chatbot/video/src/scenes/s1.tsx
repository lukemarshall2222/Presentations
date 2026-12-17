// Scenes for section 1: The problem (S1-1, S1-2, S1-3)
import React from 'react';
import {C, rgba, useS, Svg, H, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, ChatIcon, Building, Person, Sheet, Pill, txt, lerp, clamp01, mix, bump} from '../motifs';

// S1-1: one red line soaking up through a stack of chat bubbles
const COLX = [360, 960, 1560];
const KINDS = ['bank', 'hospital', 'airline'] as const;
const BKEYS = ['0.00s', '0.80s', '1.52s'];
const NB = 8;
export const F03: React.FC = () => {
  const S = useS();
  const t0 = S.at('7.60s'), stop = S.at('9.92s');
  const shownAt = (i: number) => t0 + i * 8;
  const soak = (i: number) => (i === 1 ? S.lin('11.60s', 8) : i > 1 ? S.lin('13.52s', 6, (i - 2) * 5) : 0);
  const BY = (i: number) => 660 - i * 54;
  return (
    <>
      <H color={C.red}>Confident and wrong, at scale</H>
      <Svg>
        {COLX.map((x, c) => {
          if (!S.on(BKEYS[c])) return null;
          const p = S.sp(BKEYS[c]);
          const sh = S.ease('3.44s', 18);
          return (
            <g key={c} opacity={Math.min(1, p * 1.5)}>
              {sh > 0 ? [2, 1, 0].map(k => <Sheet key={k} x={x + 40 + k * 14} y={lerp(910, 792, sh) - k * 12} w={130} h={130} lines={4} o={sh} fold={k === 0} />) : null}
              <Building x={x - 30} y={1000 - (1 - p) * 30} kind={KINDS[c]} s={1.05} />
              {S.on('5.28s') ? <ChatIcon x={x + 120} y={950} s={0.62} c={C.paper} o={S.lin('5.28s', 8, c * 3)} /> : null}
            </g>
          );
        })}
        {/* the bubbles rising up each column */}
        {COLX.map((x, c) => Array.from({length: NB}, (_, i) => {
          const a = shownAt(i) + c * 2;
          if (a > stop || S.f < a) return null;
          const o = S.lin(a, 6);
          const red = c === 0 ? soak(i) : 0;
          const col = mix(C.paper, C.red, red);
          return (
            <g key={`${c}-${i}`} opacity={o} transform={`translate(0,${(1 - o) * 20})`}>
              <rect x={x - 160} y={BY(i)} width={320} height={46} rx={14} fill={rgba(col, 0.1 + 0.12 * red)} stroke={col} strokeWidth={2.5} />
              {!(c === 0 && i === 1 && red > 0) ? <>
                <line x1={x - 138} y1={BY(i) + 17} x2={x + (i % 2 ? 90 : 120)} y2={BY(i) + 17} stroke={rgba(col, 0.5)} strokeWidth={5} strokeLinecap="round" />
                <line x1={x - 138} y1={BY(i) + 31} x2={x + (i % 3 ? 20 : 60)} y2={BY(i) + 31} stroke={rgba(col, 0.5)} strokeWidth={5} strokeLinecap="round" />
              </> : <Tx x={x} y={BY(i) + 32} s={24} c={C.red} w={700}>you qualify at 0% interest</Tx>}
            </g>
          );
        }))}
        {/* the soak: a red line running up through the bank's column */}
        {S.on('13.52s') ? <line x1={COLX[0] - 170} y1={BY(1) + 23} x2={COLX[0] - 170} y2={lerp(BY(1) + 23, BY(NB - 1), S.ease('13.52s', 36))} stroke={C.red} strokeWidth={5} strokeLinecap="round" /> : null}
      </Svg>
      <Lb at="7.60s" x={0} y={232} w={1920} center s={36} c={C.paper} wt={700} dim="11.60s">thousands of chats a day</Lb>
      <Illus x={534} y={612} t="for example" at="11.60s" />
      <In2 at="15.84s" x={206} y={716}><Pill c={C.red} s={28}>× thousands a day</Pill></In2>
    </>
  );
};
const In2: React.FC<{at: string; x: number; y: number; children: React.ReactNode}> = ({at, x, y, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`, transformOrigin: 'left center'}}>{children}</div>;
};

// S1-2: two chatbot silhouettes that coincide exactly; empty guarantee squares
const CARDS = [{t: 'sample several times', k: '9.72s'}, {t: 'split into claims', k: '11.60s'}, {t: 'check against references', k: '13.60s'}];
export const F04: React.FC = () => {
  const S = useS();
  const slide = S.ease('5.04s', 28);
  const gx = lerp(1180, 860, slide);
  const lineO = 1 - S.lin('5.04s', 10);
  return (
    <>
      <H color={C.violet}>The judge is the defendant</H>
      {/* the first bot and its answer */}
      <div style={{position: 'absolute', left: 300, top: 300, width: 400, height: 96, boxSizing: 'border-box', borderRadius: 20, border: `2.5px solid ${rgba(C.paper, 0.7)}`, background: rgba(C.paper, 0.1), padding: '18px 24px'}}>
        <div style={{...txt(30, 600, C.paper)}}>answer</div>
        <div style={{height: 6, width: 240, marginTop: 10, background: rgba(C.paper, 0.4), borderRadius: 3}} />
      </div>
      <Svg>
        <ChatIcon x={860} y={350} s={1.5} c={C.violet} />
        {S.on('1.60s') ? <ChatIcon x={gx} y={350} s={1.5} c={C.violet} fo={0.12} o={S.lin('1.60s', 10)} /> : null}
        <Draw d="M1180,440 Q900,520 500,404" p={S.ease('2.92s', 18)} c={rgba(C.you, 0.85)} w={3.5} len={900} o={lineO} />
        {S.on('1.60s') ? <Tx x={gx} y={478} s={30} c={C.violet} w={700} o={S.lin('1.60s', 10) * (1 - S.lin('5.04s', 8))}>grader</Tx> : null}
      </Svg>
      <Lb at="6.56s" x={560} y={450} w={600} center s={34} c={C.text} wt={700}>the same kind of tool</Lb>
      {CARDS.map((c, i) => {
        const x = 150 + i * 560;
        return (
          <React.Fragment key={i}>
            <Lb at="7.52s" d={i * 3} x={x} y={570} w={500} s={34} c={C.text} wt={700} style={{boxSizing: 'border-box', height: 120, borderRadius: 18, background: C.panel2, border: `2px solid ${C.line}`, borderTop: `5px solid ${C.slate}`, padding: '20px 24px', whiteSpace: 'normal'}}>
              <span style={{color: C.text, opacity: S.on(c.k) ? S.lin(c.k, 8) : 0}}>{c.t}</span>
            </Lb>
            <Lb at="15.44s" d={i * 3} x={x + 360} y={548} s={26} c={C.green} wt={800} from="pop"><span style={{color: C.green, background: rgba(C.green, 0.14), border: `2px solid ${C.green}`, borderRadius: 10, padding: '2px 10px'}}>useful</span></Lb>
            {S.on('17.44s') ? (
              <div style={{position: 'absolute', left: x + 30, top: 810, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin('17.44s', 10, i * 3)}}>
                <div style={{width: 90, height: 90, borderRadius: 10, border: `3px dashed ${C.dim}`}} />
                <div style={{...txt(30, 600, C.dim)}}>formal guarantee</div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Lb at="7.52s" d={10} x={150} y={712} w={1620} s={28} c={C.dim} wt={500}>e.g. SelfCheckGPT, MiniCheck, RefChecker, FACTS Grounding</Lb>
    </>
  );
};

// S1-3: a track marker dragged by a heavy "false yes" card; a fork to revise or a person
export const F05: React.FC = () => {
  const S = useS();
  const TY = 470, X0 = 260, X1 = 1660;
  const mx = lerp(960, 340, S.ease('10.72s', 16));
  const drop = S.sp('8.96s', 0, {damping: 11, stiffness: 160});
  const pullA = S.ease('2.40s', 14);
  return (
    <>
      <H color={C.red}>What a guardrail should optimise</H>
      <Svg>
        <Draw d={`M${X0},${TY} L${X1},${TY}`} p={S.ease('1.28s', 20)} c={C.slate} w={6} len={1500} />
        {S.on('1.28s') ? <g opacity={S.lin('1.28s', 10)}>
          <line x1={X0} y1={TY - 18} x2={X0} y2={TY + 18} stroke={C.slate} strokeWidth={6} />
          <line x1={X1} y1={TY - 18} x2={X1} y2={TY + 18} stroke={C.slate} strokeWidth={6} />
          <Tx x={X0} y={TY + 60} s={32} c={C.text} w={700} a="start">never wrongly approve</Tx>
          <Tx x={X1} y={TY + 60} s={32} c={C.text} w={700} a="end">always approve when right</Tx>
          {/* the marker */}
          <path d={`M${mx},${TY - 6} l-18,-30 h36 z`} fill={C.amber} stroke={C.bg} strokeWidth={2} />
          <circle cx={mx} cy={TY} r={13} fill={C.amber} />
        </g> : null}
        {pullA > 0 && !S.on('8.96s') ? <g opacity={1 - S.lin('8.72s', 8)}>
          <Arrow x1={940} y1={TY - 70} x2={940 - 220 * pullA} y2={TY - 70} at="2.40s" color={C.dim} w={5} />
          <Arrow x1={980} y1={TY - 70} x2={980 + 220 * pullA} y2={TY - 70} at="2.40s" color={C.dim} w={5} />
          <Tx x={960} y={TY - 110} s={28} c={C.dim} w={600} o={pullA}>they pull against each other</Tx>
        </g> : null}
      </Svg>
      {S.on('8.96s') ? (
        <div style={{position: 'absolute', left: 420, top: lerp(160, 320, drop), width: 380, height: 120, boxSizing: 'border-box', borderRadius: 16, background: rgba(C.red, 0.2), border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(46, 800, C.red), opacity: Math.min(1, S.lin('8.96s', 6) * 1.5)}}>a false yes</div>
      ) : null}
      {S.on('11.36s') ? (
        <div style={{position: 'absolute', left: 1180, top: 368, width: 340, height: 70, boxSizing: 'border-box', borderRadius: 14, background: C.panel2, border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 600, C.slate), opacity: S.lin('11.36s', 10), transform: `translateY(${(1 - S.ease('11.36s', 14)) * -30}px)`}}>I can't confirm that</div>
      ) : null}
      {S.on('14.48s') ? (
        <div style={{position: 'absolute', left: 820, top: 600, width: 280, height: 76, boxSizing: 'border-box', borderRadius: 14, background: C.panel2, border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.slate), opacity: S.lin('14.48s', 10)}}>not valid</div>
      ) : null}
      <Svg>
        <Arrow x1={880} y1={690} x2={560} y2={830} bend={-60} at="17.52s" color={C.slate} w={5} dur={16} />
        <Arrow x1={1040} y1={690} x2={1360} y2={830} bend={60} at="19.76s" color={C.slate} w={5} dur={16} />
        {S.on('17.52s') ? <ChatIcon x={480} y={880} s={0.9} c={C.paper} o={S.lin('17.52s', 10, 8)} /> : null}
        {S.on('19.76s') ? <Person x={1440} y={890} s={1} o={S.lin('19.76s', 10, 8)} /> : null}
      </Svg>
      <Lb at="17.52s" d={10} x={120} y={950} w={720} center s={30} c={C.paper} wt={700}>revise the answer</Lb>
      <Lb at="19.76s" d={10} x={1080} y={950} w={720} center s={30} c={C.paper} wt={700}>hand it to a person</Lb>
    </>
  );
};
