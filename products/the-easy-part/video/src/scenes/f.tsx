// Chapters 9 and 10: EBNF and syntax charts; close.
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {shine} from '@remotion/effects/shine';
import {getLength, getPointAtLength} from '@remotion/paths';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {P, Fx, Gram, Who, lerp, layoutTree, TreeView, DateSlots, CalPage, Divider, Tok, nt} from '../motifs';
import {SPINE_T, tour} from './c';
import {LPT, LAST, TO_AST} from './e';

// ---------------------------------------------------------------- S0901 Questions about lists
const Train: React.FC<{y: number; kind: 'sep' | 'term'; p: number}> = ({y, kind, p}) => {
  const cars = [0, 1, 2];
  const x0 = lerp(-900, 520, p);
  return (
    <div style={{position: 'absolute', left: x0, top: y, display: 'flex', alignItems: 'center'}}>
      {cars.map(i => (
        <React.Fragment key={i}>
          <div style={{position: 'relative', width: 230, height: 78, borderRadius: 14, background: rgba(C.blue, 0.22), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.text}}>
            statement
            {[50, 180].map(wx => <div key={wx} style={{position: 'absolute', left: wx - 14, bottom: -18, width: 28, height: 28, borderRadius: 28, background: C.slate, border: `3px solid ${C.bg}`}} />)}
          </div>
          {kind === 'term' || i < cars.length - 1 ? (
            <div style={{width: kind === 'sep' ? 70 : 54, display: 'flex', justifyContent: 'center'}}>
              <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.gold, background: rgba(C.gold, 0.16), border: `3px solid ${C.gold}`, borderRadius: 10, padding: '0 10px'}}>;</span>
            </div>
          ) : null}
          {kind === 'term' && i < cars.length - 1 ? <div style={{width: 20}} /> : null}
        </React.Fragment>
      ))}
    </div>
  );
};
export const S0901: React.FC = () => {
  const S = useS();
  const rail = (y: number, o: number) => <div style={{position: 'absolute', left: 120, right: 120, top: y + 100, height: 5, background: rgba(C.slate, 0.5), opacity: o}} />;
  return (
    <>
      <H color={C.blue}>Questions about lists</H>
      <In at="trains" x={160} y={240} w={1600}><T s={28} w={600} c={C.dim}>statements, declarations, parameters: lists everywhere</T></In>
      {S.on('sep') ? <>{rail(330, 1)}<Train y={330} kind="sep" p={S.ease('sep', 40)} /><T s={30} w={800} c={C.gold} style={{position: 'absolute', left: 160, top: 350}}>separated</T></> : null}
      {S.on('term') ? <>{rail(530, 1)}<Train y={530} kind="term" p={S.ease('term', 40)} /><T s={30} w={800} c={C.gold} style={{position: 'absolute', left: 160, top: 550}}>terminated</T></> : null}
      {S.on('empty') ? <>{rail(700, S.lin('empty', 12))}<T s={30} w={800} c={C.gold} style={{position: 'absolute', left: 160, top: 740, opacity: S.lin('empty', 12)}}>empty?</T><T s={28} w={600} c={C.dim} style={{position: 'absolute', left: 520, top: 744, opacity: S.lin('empty', 12, 10)}}>zero elements: allowed or not?</T></> : null}
      <In at="study" x={160} y={880} w={1600}><T s={30} w={700}>Semicolons are misplaced less often when they <span style={{color: C.gold}}>terminate</span> statements than when they <span style={{color: C.gold}}>separate</span> them.</T></In>
      <Who x={160} y={930} at="study" d={10}>Gannon &amp; Horning, 1975</Who>
    </>
  );
};

// ---------------------------------------------------------------- S0902 EBNF
const Unfold: React.FC<{x: number; y: number; w: number; ebnf: React.ReactNode; bnf: React.ReactNode[]; at: string; out?: string}> = ({x, y, w, ebnf, bnf, at, out}) => {
  const S = useS();
  const u = S.ease(at, 26, 30);
  return (
    <In at={at} x={x} y={y} w={w} out={out}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text, padding: '12px 18px', borderRadius: 14, background: rgba(C.teal, 0.1), border: `2px solid ${rgba(C.teal, 0.7)}`, whiteSpace: 'pre'}}>{ebnf}</div>
      <div style={{transformOrigin: 'top', transform: `scaleY(${u})`, opacity: u, marginTop: 14, padding: '10px 18px', borderRadius: 14, background: '#0d1328', border: `2px solid ${rgba(P.nt, 0.6)}`}}>
        <T s={20} w={800} c={P.nt} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4}}>the same, in plain BNF</T>
        {bnf.map((b, i) => <div key={i} style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text, whiteSpace: 'pre', lineHeight: 1.5}}>{b}</div>)}
      </div>
    </In>
  );
};
export const S0902: React.FC = () => {
  const S = useS();
  const metas: [string, string][] = [['{ }', 'zero or more'], ['[ ]', 'optional'], ['|', 'choice'], ['( )', 'grouping']];
  return (
    <>
      <H color={C.teal}>Extended BNF</H>
      {metas.map(([m, t], i) => (
        <In key={m} at="meta" d={i * 14} x={160 + i * 410} y={240} w={380}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 56, color: C.teal}}>{m}</span>
            <T s={30} w={700}>{t}</T>
          </div>
        </In>
      ))}
      <Unfold x={120} y={400} w={820} at="acc" out="fold" ebnf={<>{nt('stmt-list')} ::= {'{'} {nt('stmt')} ; {'}'}</>} bnf={[<>{nt('stmt-list')} ::= {nt('empty')}</>, <>{'            '}| {nt('stmt')} ; {nt('stmt-list')}</>]} />
      <Unfold x={1000} y={400} w={820} at="opt" out="fold" ebnf={<>{nt('real')} ::= [ {nt('int-part')} ] . {nt('fraction')}</>} bnf={[<>{nt('real')} ::= {nt('int-part')} . {nt('fraction')}</>, <>{'       '}| . {nt('fraction')}</>]} />
      <In at="clash" x={120} y={770} w={1700} out="fold">
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 52, color: C.text}}>A<span style={{color: P.bad, textShadow: `0 0 ${12 * Math.abs(Math.sin((S.f - S.at('clash')) / 6))}px ${P.bad}`}}>[</span>i<span style={{color: P.bad}}>]</span></span>
          <T s={30} w={800} c={P.bad}>tokens here, not "optional"</T>
          <T s={30} w={700} c={C.dim} style={{marginLeft: 30}}>so quote tokens:</T>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: P.tok}}>'('  ')'  '['</span>
        </div>
      </In>
      <Gram x={120} y={420} w={800} at="fold" d={10} s={32} title="BNF" lines={['E ::= E + T | E − T | T', 'T ::= T * F | T / F | F', 'F ::= number | name | ( E )']} />
      <Svg><Arrow x1={940} y1={540} x2={1010} y2={540} at="fold" d={40} color={C.teal} w={5} /></Svg>
      <Gram x={1030} y={420} w={800} at="fold" d={50} s={32} title="EBNF" color={C.teal} lines={[<>E ::= T <span style={{color: C.teal}}>{'{'}</span> (+|−) T <span style={{color: C.teal}}>{'}'}</span></>, <>T ::= F <span style={{color: C.teal}}>{'{'}</span> (*|/) F <span style={{color: C.teal}}>{'}'}</span></>, <>F ::= '(' E ')' | name | number</>]} />
      <In at="fold" d={70} x={1030} y={680} w={800}><T s={26} w={600} c={C.dim}>repetition in braces, instead of a rule that refers to itself</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0903 Syntax charts
const CHART = {e: 310, t: 530, f: 750};
const loopPath = (y: number, dy: number) => `M1120 ${y} C1180 ${y} 1180 ${y + dy} 1120 ${y + dy} L680 ${y + dy} C620 ${y + dy} 620 ${y} 680 ${y}`;
const Chart: React.FC<{y: number; name: string; box: string; ops?: [string, string]; at: string; d?: number}> = ({y, name, box, ops, at, d = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const o = S.lin(at, 12, d);
  const stroke = rgba(C.slate, 0.75);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M160 ${y} L1700 ${y}`} stroke={stroke} strokeWidth={4} fill="none" />
        <polygon points={`1700,${y - 10} 1720,${y} 1700,${y + 10}`} fill={stroke} />
        {ops ? <><path d={loopPath(y, 56)} stroke={stroke} strokeWidth={4} fill="none" /><path d={loopPath(y, 112)} stroke={stroke} strokeWidth={4} fill="none" /></> : null}
      </svg>
      <T s={30} w={700} c={C.dim} style={{position: 'absolute', left: 160, top: y - 52, fontStyle: 'italic'}}>{name}</T>
      <div style={{position: 'absolute', left: 800, top: y - 32, width: 200, height: 64, background: C.bg, border: `3px solid ${P.nt}`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: C.text}}>{box}</div>
      {ops ? ops.map((op, i) => (
        <div key={op} style={{position: 'absolute', left: 870, top: y + 56 * (i + 1) - 26, width: 60, height: 52, background: C.bg, border: `3px solid ${P.tok}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text}}>{op}</div>
      )) : null}
    </div>
  );
};
const FactorChart: React.FC<{at: string; d?: number}> = ({at, d = 0}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const y = CHART.f, stroke = rgba(C.slate, 0.75);
  const br = (dy: number) => `M300 ${y} C350 ${y} 350 ${y + dy} 400 ${y + dy} L1400 ${y + dy} C1450 ${y + dy} 1450 ${y} 1500 ${y}`;
  const term = (x: number, yy: number, t: string, w = 60) => <div style={{position: 'absolute', left: x - w / 2, top: yy - 26, width: w, height: 52, background: C.bg, border: `3px solid ${P.tok}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text}}>{t}</div>;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin(at, 12, d)}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M160 ${y} L1700 ${y}`} stroke={stroke} strokeWidth={4} fill="none" />
        <polygon points={`1700,${y - 10} 1720,${y} 1700,${y + 10}`} fill={stroke} />
        <path d={br(56)} stroke={stroke} strokeWidth={4} fill="none" /><path d={br(112)} stroke={stroke} strokeWidth={4} fill="none" />
      </svg>
      <T s={30} w={700} c={C.dim} style={{position: 'absolute', left: 160, top: y - 52, fontStyle: 'italic'}}>factor</T>
      {term(620, y, '(')}
      <div style={{position: 'absolute', left: 800, top: y - 32, width: 200, height: 64, background: C.bg, border: `3px solid ${P.nt}`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: C.text}}>expression</div>
      {term(1180, y, ')')}
      {term(900, y + 56, 'name', 130)}
      {term(900, y + 112, 'number', 160)}
    </div>
  );
};
// the expression chart, travelled for 7*7 − 4*2*3: term, back round the − loop, term, out
const RIDE = (() => { const y = CHART.e, dy = 112; return `M160 ${y} L1120 ${y} C1180 ${y} 1180 ${y + dy} 1120 ${y + dy} L680 ${y + dy} C620 ${y + dy} 620 ${y} 680 ${y} L1700 ${y}`; })();
const RIDE_T = (() => { const y = CHART.t, dy = 56; return `M160 ${y} L1120 ${y} C1180 ${y} 1180 ${y + dy} 1120 ${y + dy} L680 ${y + dy} C620 ${y + dy} 620 ${y} 680 ${y} L1700 ${y}`; })();
const RIDE_F = `M160 ${CHART.f} L300 ${CHART.f} C350 ${CHART.f} 350 ${CHART.f + 112} 400 ${CHART.f + 112} L1400 ${CHART.f + 112} C1450 ${CHART.f + 112} 1450 ${CHART.f} 1500 ${CHART.f} L1700 ${CHART.f}`;
const RL = getLength(RIDE);
export const S0903: React.FC = () => {
  const S = useS();
  const u = S.lin('train', Math.max(60, S.at('path') - S.at('train')));
  const ut = S.lin('dip', 60), uf = S.lin('dip', 40, 30);
  const pt = getPointAtLength(RIDE, u * RL);
  const lit = (d: string, p: number, c: string) => p > 0 ? <path d={d} pathLength={1} stroke={c} strokeWidth={9} fill="none" strokeDasharray="1 1" strokeDashoffset={1 - p} strokeLinecap="round" /> : null;
  return (
    <>
      <H color={C.teal}>Syntax charts</H>
      <Fx w={1920} h={1080} effects={u > 0 ? [glow({radius: 22, intensity: 1.4, color: C.teal})] : []}>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {lit(RIDE, u, C.teal)}
          {lit(RIDE_T, ut, rgba(C.teal, 0.8))}
          {lit(RIDE_F, uf, rgba(C.teal, 0.8))}
        </svg>
      </Fx>
      <Chart y={CHART.e} name="expression" box="term" ops={['+', '−']} at="draw" />
      <Chart y={CHART.t} name="term" box="factor" ops={['*', '/']} at="draw" d={12} />
      <FactorChart at="draw" d={24} />
      {u > 0 && u < 1 ? <div style={{position: 'absolute', left: pt.x - 16, top: pt.y - 16, width: 32, height: 32, borderRadius: 32, background: C.gold, boxShadow: `0 0 16px ${C.gold}`}} /> : null}
      <In at="train" x={1300} y={230} w={560}><Tok c={C.blue} s={30}>7 * 7 − 4 * 2 * 3</Tok></In>
      <In at="draw" d={30} x={1240} y={170} w={620}><T s={24} w={700} c={C.dim}><span style={{color: P.tok}}>rounded: terminals</span> · <span style={{color: P.nt}}>rectangles: nonterminals</span></T></In>
      <In at="path" x={1250} y={620} w={600} out="power"><T s={30} w={800} c={C.teal}>every path through a chart is a production</T></In>
      <Foot at="power" y={950} s={32}>EBNF and syntax charts are conveniences: plain BNF can say it all.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S1001 Where grammars came from
const YX = (y: number) => 700 + ((y - 1950) / 16) * 1060;
export const S1001: React.FC = () => {
  const S = useS();
  const AY = 600;
  const old = S.ease('old', 30);
  const mark = (x: number, cue: string, label: string, above: React.ReactNode, ax: number, ay: number, c = C.blue) => S.on(cue) ? (
    <>
      <div style={{position: 'absolute', left: x - 12, top: AY - 12, width: 24, height: 24, borderRadius: 24, background: c, transform: `scale(${S.sp(cue)})`}} />
      <T s={28} w={800} c={c} style={{position: 'absolute', left: x - 100, top: AY + 26, width: 200, textAlign: 'center', opacity: S.lin(cue, 10)}}>{label}</T>
      <div style={{position: 'absolute', left: ax, top: ay, width: 520, opacity: S.lin(cue, 12, 8)}}>
        <div style={{borderRadius: 16, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(c, 0.7)}`, padding: '14px 20px'}}>{above}</div>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin(cue, 12, 8)}}><line x1={x} y1={AY - 14} x2={x} y2={ay < AY ? ay + 120 : ay} stroke={rgba(c, 0.6)} strokeWidth={3} strokeDasharray="6 6" /></svg>
    </>
  ) : null;
  return (
    <>
      <H color={C.blue}>Where grammars came from</H>
      <In at="t56" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 660, top: AY - 3, width: 1160, height: 6, borderRadius: 3, background: C.slate}} />
        {[1950, 1955, 1960, 1965].map(y => <T key={y} s={22} w={600} c={C.dim} style={{position: 'absolute', left: YX(y) - 30, top: AY - 44, width: 60, textAlign: 'center'}}>{y}</T>)}
      </In>
      {mark(YX(1956), 't56', '1956', <><T s={30} w={800}>a linguist</T><T s={24} w={600} c={C.dim} style={{fontStyle: 'italic'}}>Noam Chomsky, 1956</T></>, YX(1956) - 380, 330)}
      {mark(YX(1960), 't60', '1960', <><T s={30} w={800}>a language designer</T><T s={24} w={600} c={C.dim} style={{fontStyle: 'italic'}}>John Backus, 1960: Backus-Naur Form</T><T s={24} w={600} c={C.dim} style={{fontStyle: 'italic'}}>Algol 60 report, edited by Peter Naur</T></>, YX(1960) - 120, 720, C.teal)}
      {old > 0 ? (
        <>
          <div style={{position: 'absolute', left: 140, top: AY - 3, width: 360 * old, height: 6, borderRadius: 3, background: C.gold}} />
          <div style={{position: 'absolute', left: 180, top: AY - 20, width: 280 * old, height: 40, borderRadius: 10, background: rgba(C.gold, 0.25), border: `2px solid ${C.gold}`}} />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: old}}>
            <polyline points={`520,${AY} 545,${AY - 22} 575,${AY + 22} 605,${AY - 22} 635,${AY + 22} 660,${AY}`} fill="none" stroke={C.slate} strokeWidth={5} />
          </svg>
          <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 480, top: AY + 40, width: 220, textAlign: 'center', opacity: old}}>more than 2,000 years</T>
          <T s={28} w={800} c={C.gold} style={{position: 'absolute', left: 140, top: AY + 40, width: 360, textAlign: 'center', opacity: old}}>400–200 B.C.</T>
          <div style={{position: 'absolute', left: 120, top: 330, width: 440, opacity: S.lin('old', 12, 20)}}>
            <div style={{borderRadius: 16, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.gold, 0.7)}`, padding: '14px 20px'}}>
              <T s={30} w={800}>rules of Sanskrit grammar</T>
              <T s={24} w={600} c={C.dim} style={{fontStyle: 'italic'}}>Pāṇini, 400–200 B.C.</T>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1002 Recap
const MINI = layoutTree(SPINE_T, {x0: 190, x1: 570, y0: 420, dy: 100});
const MT = tour(MINI, 44);
const RecapCard: React.FC<{x: number; at: string; title: string; c: string; children: React.ReactNode; text: string}> = ({x, at, title, c, children, text}) => (
  <In at={at} x={x} y={250} w={540} h={640}>
    <div style={{position: 'relative', height: '100%', boxSizing: 'border-box', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.5)}`, borderTop: `6px solid ${c}`, overflow: 'hidden'}}>
      <T s={34} w={800} c={c} style={{position: 'absolute', left: 26, top: 18}}>{title}</T>
      {children}
      <T s={28} w={600} lh={1.3} style={{position: 'absolute', left: 26, right: 26, bottom: 24}}>{text}</T>
    </div>
  </In>
);
export const S1002: React.FC = () => {
  const S = useS();
  const lu = ((S.f - S.at('trees')) % 110) / 110;
  const d = lu * MT.len;
  let i = 1; while (i < MT.cum.length - 1 && MT.cum[i] < d) i++;
  const a = MT.pts[i - 1], b = MT.pts[i];
  const tt = Math.min(1, Math.max(0, (d - MT.cum[i - 1]) / Math.max(1e-6, MT.cum[i] - MT.cum[i - 1])));
  const flipPh = ((S.f - S.at('words')) % 90) / 90;
  const ang = Math.min(1, Math.max(0, (flipPh - 0.4) / 0.2)) * 180;
  const pass = Math.floor((S.f - S.at('words')) / 90) % 2 === 0;
  const [o1, o2] = pass ? ['<>', '!='] : ['!=', '<>'];
  const cph = ((S.f - S.at('gram')) % 120) / 120;
  const cc = Math.min(1, Math.max(0, (cph - 0.25) / 0.3));
  return (
    <>
      <H color={C.green}>Three ideas</H>
      <RecapCard x={120} at="trees" title="Trees" c={P.ast} text="An expression's meaning lives in its tree, however it is written.">
        <div style={{position: 'absolute', left: -120, top: -250, width: 1920, height: 1080}}>
          <TreeView L={MINI} kind="ast" s={0.72} />
          {S.on('trees') ? <div style={{position: 'absolute', left: lerp(a.x, b.x, tt) - 12, top: lerp(a.y, b.y, tt) - 12, width: 24, height: 24, borderRadius: 24, background: C.gold, boxShadow: `0 0 14px ${C.gold}`}} /> : null}
        </div>
      </RecapCard>
      <RecapCard x={690} at="words" title="Words" c={P.tok} text="Characters are cut into tokens, the words of a language.">
        <div style={{position: 'absolute', left: 60, top: 170, display: 'flex', alignItems: 'center', gap: 24}}>
          <T s={34} w={700}>not equal</T>
          <div style={{perspective: 700, width: 170, height: 80}}>
            <div style={{width: '100%', height: '100%', transform: `rotateX(${ang < 90 ? ang : ang - 180}deg)`, borderRadius: 10, background: 'linear-gradient(180deg, #2b3456 0%, #222a48 49%, #10162b 50%, #1d2440 100%)', border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 46, color: P.raw}}>{ang < 90 ? o1 : o2}</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 40, top: 320, display: 'flex', gap: 10, flexWrap: 'wrap', width: 460}}>
          {['while', 'x', '<=', 'y', 'do'].map(t => <Tok key={t} s={34}>{t}</Tok>)}
        </div>
      </RecapCard>
      <RecapCard x={1260} at="gram" title="Grammars" c={P.nt} text="Grammars build tokens into trees: unambiguous, leaning the way operators associate.">
        <div style={{position: 'absolute', left: -32, top: 20, width: 1920, height: 1080, transform: 'scale(0.31)', transformOrigin: '0 0'}}>
          <TreeView L={LPT} kind="parse" s={1.7} sty={id => { const nd = LPT.byId[id], tg = LAST.byId[TO_AST[id]]; return {x: lerp(nd.x, tg.x, cc), y: lerp(nd.y, tg.y, cc), o: 1 - cc}; }} />
          {cc > 0 ? <TreeView L={LAST} kind="ast" s={1.9} vis={() => cc} /> : null}
        </div>
      </RecapCard>
    </>
  );
};

// ---------------------------------------------------------------- S1003 Title card
export const S1003: React.FC = () => {
  const S = useS();
  const sw = (Math.sin((S.f - S.at('mean')) / 14) + 1) / 2;
  const mo = S.on('mean');
  const sh = S.lin('title', 45, 10);
  return (
    <>
      <Divider x={990} y0={260} y1={840} p={S.ease('date', 20)} left="form" right="meaning" />
      <In at="date" x={0} y={0} w={1920} h={1080} from="fade"><DateSlots x={110} y={300} fill={10} ok={S.on('form') ? 1 : 0} /></In>
      <In at="form" x={110} y={420} w={700}><T s={34} w={800} c={P.val}>a date ✓</T></In>
      {S.on('date') ? (
        <>
          <CalPage x={1080} y={300} c={P.cy} month="JANUARY" day="2" place="United States" o={mo ? 0.35 + 0.65 * sw : 0.35} />
          <CalPage x={1460} y={300} c={P.mg} month="FEBRUARY" day="1" place="many other places" o={mo ? 0.35 + 0.65 * (1 - sw) : 0.35} />
        </>
      ) : null}
      <In at="mean" x={1080} y={770} w={680}><T s={32} w={800} c={C.slate} center>which day? the hard part</T></In>
      {S.on('title') ? (
        <Fx x={90} y={560} w={880} h={220} effects={sh > 0 && sh < 1 ? [shine({progress: sh, angle: 25, coreIntensity: 0.55, haloIntensity: 0.35})] : []}>
          <div style={{position: 'absolute', left: 20, top: 30, fontFamily: FONT, fontWeight: 800, fontSize: 120, color: C.text, opacity: S.lin('title', 12), whiteSpace: 'nowrap'}}>The Easy <span style={{color: C.green}}>Part</span></div>
        </Fx>
      ) : null}
    </>
  );
};
void Svg;
