// Chapters 10 and 11: nested procedures in Pascal; close.
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, lerp, clamp01, kw, Code, FC, FrameCard} from '../motifs';
import {CFrame} from './f';

// ---------------------------------------------------------------- S1001 Who can see what
const ROOMS: Record<string, number[]> = {U: [160, 260, 1600, 640], V: [220, 340, 720, 520], W: [280, 440, 320, 380], A: [1000, 340, 700, 520], B: [1060, 440, 320, 380]};
const INSIDE: Record<string, string[]> = {U: ['U', 'V', 'W', 'A', 'B'], V: ['V', 'W'], W: ['W'], A: ['A', 'B'], B: ['B']};
export const S1001: React.FC = () => {
  const S = useS();
  const lamp = S.on('names') ? '' : S.on('lampW') ? 'W' : S.on('lampV') ? 'V' : S.on('lampU') ? 'U' : '';
  const lit = lamp ? INSIDE[lamp] : [];
  const nameMode = S.on('names');
  return (
    <>
      <H color={FC.acc}>Who can see what</H>
      {Object.entries(ROOMS).map(([k, r], i) => {
        const on = lit.includes(k);
        const vLit = nameMode && ['V', 'W', 'A', 'B'].includes(k);
        const wDark = nameMode && ['A', 'B'].includes(k);
        return (
          <In key={k} at="plan" d={i * 5} x={r[0]} y={r[1]} from="fade">
            <div style={{width: r[2], height: r[3], borderRadius: 12, border: `3px solid ${C.slate}`, background: on ? rgba('#ffe9a8', 0.14) : vLit ? rgba(C.blue, 0.08) : 'transparent', boxShadow: on ? `inset 0 0 60px ${rgba('#ffe9a8', 0.25)}` : 'none'}}>
              <T s={30} w={800} mono style={{padding: '8px 16px'}}>{k}</T>
              {nameMode && k !== 'U' ? <div style={{position: 'absolute', right: 14, top: 12, display: 'flex', gap: 8}}>
                {vLit ? <span style={{padding: '2px 10px', borderRadius: 6, background: C.blue, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 20}}>V()</span> : null}
                {['V', 'W'].includes(k) ? <span style={{padding: '2px 10px', borderRadius: 6, background: C.gold, color: C.bg, fontFamily: MONO, fontWeight: 800, fontSize: 20}}>W()</span> : null}
                {wDark ? <span style={{padding: '2px 10px', borderRadius: 6, border: `2px dashed ${C.red}`, color: C.red, fontFamily: MONO, fontWeight: 800, fontSize: 20}}>no W</span> : null}
              </div> : null}
            </div>
          </In>
        );
      })}
      {lamp ? (() => { const r = ROOMS[lamp]; return <div style={{position: 'absolute', left: r[0] + r[2] - 90, top: r[1] + 14, width: 50, height: 50, borderRadius: 50, background: '#ffe9a8', boxShadow: '0 0 40px #ffe9a8'}} />; })() : null}
      <In at="lampU" d={10} x={160} y={920} w={1600}><T s={26} w={700} c={C.dim}>{nameMode ? 'procedure names: V can be called from V, W, A and B; W from neither A nor B' : lamp ? `a variable declared in ${lamp} is visible in ${INSIDE[lamp].join(', ')}` : ''}</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1002 A Pascal frame
const PF = ['function result', 'access link', 'control link', 'saved state', 'parameters', 'local variables', 'temporaries'];
export const S1002: React.FC = () => {
  const S = useS();
  const nw = S.on('new');
  return (
    <>
      <H color={FC.acc}>A Pascal frame</H>
      <In at="side" x={0} y={0} from="fade">
        <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 200, top: 250}}>C</T>
        <div style={{transform: 'scale(0.86)', transformOrigin: '200px 290px'}}><CFrame x={200} y={290} w={460} /></div>
      </In>
      <In at="side" d={10} x={1060} y={250}><T s={26} w={800} c={FC.acc}>Pascal (after the P-compiler)</T></In>
      {PF.map((f, i) => (
        <In key={i} at="side" d={12 + i * 4} x={1060} y={290 + i * 62}>
          <div style={{width: 460, height: 62, boxSizing: 'border-box', border: `3px solid ${C.slate}`, borderTopWidth: i ? 0 : 3, background: (i <= 1 && nw) ? rgba(FC.acc, 0.3) : i <= 4 ? rgba(C.gold, 0.1) : rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontFamily: FONT, fontWeight: 700, fontSize: 26}}>
            {f}{(i <= 1 && nw) ? <span style={{padding: '1px 8px', borderRadius: 6, background: FC.acc, color: C.bg, fontSize: 18, fontWeight: 800}}>new</span> : null}
          </div>
        </In>
      ))}
      <Svg>
        {S.on('side', 40) ? [[2, 3], [3, 3], [4, 4], [5, 5], [6, 6]].map(([c, p], k) => <line key={k} x1={200 + 460 * 0.86} y1={290 + (c * 64 + 32) * 0.86} x2={1060} y2={290 + p * 62 + 31} stroke={rgba(C.slate, 0.45)} strokeWidth={2} strokeDasharray="6 6" />) : null}
      </Svg>
      <In at="brace" x={1540} y={290}><div style={{height: 310, borderLeft: `4px solid ${C.gold}`, paddingLeft: 14, display: 'flex', alignItems: 'center'}}><T s={26} w={800} c={C.gold}>caller reserves</T></div></In>
      <In at="brace" d={12} x={1540} y={600}><div style={{height: 124, borderLeft: `4px solid ${C.teal}`, paddingLeft: 14, display: 'flex', alignItems: 'center'}}><T s={26} w={800} c={C.teal}>callee reserves</T></div></In>
    </>
  );
};

// ---------------------------------------------------------------- the M/P/Q/R stack
const MX = 1080, MW = 300, MH = 86, MG = 18;
type SF = {t: string; shade?: boolean; acc: number; ctl: number};
const STK: SF[] = [{t: 'M', acc: -1, ctl: -1}, {t: 'P₁', shade: true, acc: 0, ctl: 0}, {t: 'Q₁', acc: 1, ctl: 1}, {t: 'R₁', acc: 2, ctl: 2}, {t: 'P₂', shade: true, acc: 0, ctl: 3}, {t: 'Q₂', acc: 4, ctl: 4}];
const fy = (k: number, extra = 0) => 270 + k * (MH + MG) + (k >= 4 ? extra : 0);
const MStack: React.FC<{n: number; extra?: number; accP?: number; ctlP?: number; hop?: number[]}> = ({n, extra = 0, accP = 1, ctlP = 1, hop = []}) => (
  <>
    {STK.slice(0, n).map((f, k) => (
      <div key={k} style={{position: 'absolute', left: MX, top: fy(k, extra), width: MW, height: MH, borderRadius: 10, border: `3px solid ${C.slate}`, background: f.shade ? rgba(C.slate, 0.3) : '#0f1630', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 32, boxShadow: hop.includes(k) ? `0 0 0 4px ${FC.acc}` : 'none'}}>{f.t}{f.shade ? <span style={{fontSize: 20, color: C.dim, marginLeft: 12}}>x y z</span> : null}</div>
    ))}
    {extra > 0 ? <div style={{position: 'absolute', left: MX, top: fy(4) - MG / 2, width: MW, height: extra, borderLeft: `3px dashed ${C.dim}`, borderRight: `3px dashed ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} w={700} c={C.dim}>more frames</T></div> : null}
    <Svg>
      {STK.slice(0, n).map((f, k) => {
        if (k === 0) return null;
        const yA = fy(k, extra) + 20, yC = fy(f.ctl, extra) + MH - 20, yAc = fy(f.acc, extra) + 20;
        const bc = -40 - (k - f.ctl) * 30, ba = 50 + (k - f.acc) * 45;
        return (
          <g key={k}>
            <path d={`M${MX},${yA} C${MX + bc},${yA} ${MX + bc},${yC} ${MX},${yC}`} stroke={FC.ctl} strokeWidth={4} fill="none" opacity={ctlP} />
            <path d={`M${MX + MW},${yA} C${MX + MW + ba},${yA} ${MX + MW + ba},${yAc} ${MX + MW},${yAc}`} stroke={FC.acc} strokeWidth={4} fill="none" opacity={accP} />
          </g>
        );
      })}
    </Svg>
  </>
);

// ---------------------------------------------------------------- S1003 Why access links
export const S1003: React.FC = () => {
  const S = useS();
  const n = S.on('b', 40) ? 6 : S.on('b') ? 5 : S.on('a') ? 4 : 0;
  const extra = S.on('stretch', 20) ? 140 * S.ease('stretch', 30, 20) : 0;
  return (
    <>
      <H color={FC.acc}>Why access links</H>
      <In at="prog" x={140} y={250}>
        <Code x={0} y={0} w={620} s={24} lh={38} lines={[
          {t: <>{kw('program')} M;</>}, {t: <>{kw('procedure')} P;  {kw('var')} x, y, z;</>, ind: 1}, {t: <>{kw('procedure')} Q;</>, ind: 2}, {t: <>{kw('procedure')} R;</>, ind: 3},
          {t: <>{kw('begin')} … z := …; P … {kw('end')};</>, ind: 3}, {t: <>{kw('begin')} … y := …; R … {kw('end')};</>, ind: 2}, {t: <>{kw('begin')} … x := …; Q … {kw('end')};</>, ind: 1}, {t: <>{kw('begin')} … P … {kw('end')}.</>},
        ]} />
      </In>
      <MStack n={n} extra={extra} />
      <In at="a" d={10} x={140} y={640} w={800}><T s={26} w={700} c={C.dim}>(a) M → P → Q → R: each callee is nested in its caller</T></In>
      <In at="b" d={10} x={140} y={700} w={800}><T s={26} w={700} c={C.text}>(b) R calls P: <span style={{color: FC.ctl}}>control link to R</span>, <span style={{color: FC.acc}}>access link to M</span></T></In>
      <In at="b" d={40} x={140} y={760} w={800}><T s={26} w={700} c={C.dim}>(c) then that P calls Q</T></In>
      <In at="stretch" d={30} x={140} y={850} w={800}><T s={26} w={800} c={FC.acc}>the distance can't be known in advance; the access link still holds</T></In>
      <In at="a" x={1080} y={230}><T s={20} w={700} c={C.dim}>control links left · access links right</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1004 Following links
export const S1004: React.FC = () => {
  const S = useS();
  const mapO = S.on('hops') ? 1 - S.lin('hops', 16) : 1;
  const hopT = S.on('hops', 10) ? Math.floor((S.f - S.at('hops', 10)) / 30) : -1;
  const hop = hopT === 0 ? [2, 1] : hopT === 1 ? [3, 1] : hopT >= 2 ? [3, 2, 1, 0] : [];
  const cross = S.on('cross') ? Math.min(3, 1 + Math.floor((S.f - S.at('cross')) / 26)) : 0;
  const levels = [{t: 'M', d: 1, r: 360}, {t: 'P', d: 2, r: 270}, {t: 'Q', d: 3, r: 180}, {t: 'R', d: 4, r: 90}];
  return (
    <>
      <H color={FC.acc}>Following links</H>
      {mapO > 0 ? (
        <div style={{position: 'absolute', left: 160, top: 250, opacity: mapO}}>
          <Fx w={900} h={700} effects={[contourLines({lineColor: rgba(C.violet, 0.55), lineWidth: 1.6, spacing: 30, scale: 260} as any)]}>
            <div style={{position: 'absolute', inset: 0, background: '#0c1226'}} />
          </Fx>
          <svg width={900} height={700} style={{position: 'absolute', left: 0, top: 0}}>
            {levels.map((l, i) => <ellipse key={i} cx={450} cy={360} rx={l.r * 1.15} ry={l.r * 0.85} fill={rgba(C.violet, 0.06 + i * 0.05)} stroke={i >= 4 - cross && i > 0 && cross ? C.gold : C.violet} strokeWidth={i >= 4 - cross && i > 0 && cross ? 5 : 3} />)}
          </svg>
          {levels.map((l, i) => <T key={i} s={26} w={800} mono style={{position: 'absolute', left: 450 + l.r * 1.15 - 84, top: 342, padding: '0 6px', borderRadius: 6, background: rgba('#0c1226', 0.85)}}>{l.t}·{l.d}</T>)}
        </div>
      ) : null}
      <In at="map" d={10} x={1120} y={270} w={700}><T s={28} w={700}>nesting depth: <span style={{fontFamily: MONO}}>M 1 · P 2 · Q 3 · R 4</span></T></In>
      <In at="cross" x={1120} y={360} w={700}><T s={28} w={700} c={C.gold}>links to follow = levels between use and declaration</T><T s={26} w={700} c={C.dim} style={{marginTop: 10}}>then a fixed displacement in the frame reached</T></In>
      {S.on('hops') ? <div style={{position: 'absolute', left: -440, top: 0, opacity: S.lin('hops', 16, 8)}}><MStack n={5} hop={hop} /></div> : null}
      <In at="hops" d={10} x={1120} y={540} w={700}>
        {[['y in Q', '1 link'], ['z in R', '2 links'], ['R calls P: reach M', '3 links']].map(([a, b], k) => <T key={k} s={30} w={800} c={k <= hopT ? C.text : C.dim} style={{marginBottom: 14}}>{a}: <span style={{color: FC.acc}}>{b}</span></T>)}
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S1005 Procedures as parameters
export const S1005: React.FC = () => {
  const S = useS();
  const carry = S.ease('pack', 40, 30);
  const unclip = S.ease('call', 24, 10);
  return (
    <>
      <H color={FC.acc}>Procedures as parameters</H>
      <In at="pack" x={160} y={300}><FrameCard x={0} y={0} w={320} title="home frame" fields={[{k: 'its nonlocals', v: '…'}]} c={C.slate} /></In>
      <div style={{position: 'absolute', left: lerp(560, 1080, carry), top: lerp(300, 420, carry), opacity: S.lin('pack', 10)}}>
        <div style={{padding: '16px 24px', borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.15), fontFamily: MONO, fontWeight: 800, fontSize: 30}}>procedure X</div>
        <div style={{position: 'absolute', left: 120 + 160 * unclip, top: 70 + 200 * unclip, padding: '6px 14px', borderRadius: 8, background: '#efe6cf', color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 22, transform: `rotate(${8 - 8 * unclip}deg)`}}>access link → home</div>
      </div>
      <In at="call" x={1080} y={620}><FrameCard x={0} y={0} w={460} title="X's new frame" fields={[{k: 'access link', v: S.on('call', 30) ? 'home' : '', c: FC.acc, hi: S.on('call', 30)}]} c={C.blue} /></In>
      <Svg>{S.on('call', 30) ? <path d="M1540,720 C1800,600 700,200 480,320" stroke={FC.acc} strokeWidth={4} fill="none" strokeDasharray="10 8" opacity={S.lin('call', 14, 30)} /> : null}</Svg>
    </>
  );
};

// ---------------------------------------------------------------- S1006 Displays
export const S1006: React.FC = () => {
  const S = useS();
  const phase = S.on('ret') ? 3 : S.on('cheap', 20) ? 2 : S.on('board') ? 1 : 0;
  const target = (i: number) => (phase === 2 && i === 1 ? 4 : i); // d[2] -> P2 while P2 runs
  const grey = (i: number) => phase === 2 && i >= 2;
  const n = phase >= 2 && phase < 3 ? 5 : 4;
  return (
    <>
      <H color={FC.acc}>Displays</H>
      <div style={{position: 'absolute', left: -340, top: 0}}><MStack n={n} accP={0.25} ctlP={0.25} /></div>
      <In at="board" x={1260} y={300}>
        <div style={{width: 300, padding: 18, borderRadius: 14, background: '#2a2f45', border: `3px solid ${C.slate}`}}>
          <T s={24} w={800} c={C.dim}>display</T>
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, opacity: grey(i) ? 0.35 : 1}}>
              <div style={{width: 28, height: 28, borderRadius: 28, background: '#111', border: `4px solid ${C.gold}`}} />
              <T s={28} w={800} mono>d[{i + 1}]</T>
            </div>
          ))}
        </div>
      </In>
      <Svg>
        {S.on('board') ? [0, 1, 2, 3].map(i => {
          const ty = fy(target(i)) + MH / 2, sy = 380 + i * 52;
          return <path key={i} d={`M1274,${sy} C1150,${sy} 1120,${ty} ${MX - 340 + MW},${ty}`} stroke={grey(i) ? rgba(C.gold, 0.3) : C.gold} strokeWidth={4} fill="none" />;
        }) : null}
      </Svg>
      {phase === 2 ? <div style={{position: 'absolute', left: MX - 340 - 150, top: fy(4) + 24, padding: '2px 10px', borderRadius: 6, border: `4px solid ${C.text}`, fontFamily: MONO, fontWeight: 800, fontSize: 18}}>old d[2]</div> : null}
      <In at="board" d={20} x={1260} y={640} w={560}><T s={26} w={700} c={C.dim}>d[i]: the newest frame at depth i · one lookup</T></In>
      <In at="whole" x={1260} y={720} w={560}><T s={24} w={700} c={C.dim}>save the whole display on every call: costly</T></In>
      <In at="cheap" x={1260} y={790} w={560}><T s={24} w={800} c={C.gold}>R calls P: save old d[2] in P's frame, point d[2] at P</T></In>
      <In at="ret" x={1260} y={870} w={560}><T s={24} w={800} c={C.text}>on return: put the old d[2] back</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1101 Where these came from
export const S1101: React.FC = () => {
  const S = useS();
  const hl = S.ease('page', 40, 30);
  return (
    <>
      <H color={C.slate}>Where these came from</H>
      <In at="page" x={160} y={260}>
        <div style={{width: 820, padding: '34px 40px', borderRadius: 6, background: '#f2eee2', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 22, color: '#555', marginBottom: 16}}>Revised Report on the Algorithmic Language ALGOL 60</div>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 30, lineHeight: 1.5, color: '#1a1a2a', position: 'relative'}}>
            <span style={{background: `linear-gradient(90deg, rgba(255,214,90,0.8) ${hl * 100}%, transparent ${hl * 100}%)`}}>“Any occurrence of the procedure identifier within the body of the procedure other than in a left part in an assignment statement denotes activation of the procedure.”</span>
          </div>
        </div>
      </In>
      {[{t: 'Dijkstra, 1960', s: 'displays for nonlocals'}, {t: 'Randell & Russell, 1964', s: 'an Algol 60 compiler: a stack, displays, arrays sized at run time'}].map((c, k) => (
        <In key={k} at="cards" d={k * 14} x={1080} y={300 + k * 210} from="right">
          <div style={{width: 660, padding: '18px 24px', borderRadius: 8, background: '#f7f3e6', borderTop: `10px solid ${C.red}`, boxShadow: '0 12px 26px rgba(0,0,0,0.4)'}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 30, color: '#1a1f36'}}>{c.t}</div>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 24, color: '#444'}}>{c.s}</div>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S1102 Recap and title card
export const S1102: React.FC = () => {
  const S = useS();
  const wipe = S.on('wipe') ? S.ease('wipe', 36, 6) : 0;
  return (
    <>
      {wipe > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', opacity: Math.min(1, wipe * 1.5)}}>
          <T s={96} w={800} center>A Frame for <span style={{color: C.blue}}>Every Call</span></T>
        </div>
      ) : null}
      <Fx w={1920} h={1080} effects={wipe > 0 ? [radialWipe({progress: wipe, center: [0.5, 0.5], feather: 20})] : []}>
        <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        <div style={{position: 'absolute', left: 160, top: 330, display: 'flex', alignItems: 'center', gap: 22, fontFamily: FONT, fontWeight: 800, fontSize: 40}}>
          <span>name</span>
          {[['compile time', FC.scope, 'declaration'], ['activation time', FC.loc, 'location'], ['run time', FC.val, 'value']].map(([t, c, d], i) => (
            <span key={i} style={{display: 'flex', alignItems: 'center', gap: 22, opacity: S.lin('chain', 14, 20 + i * 40)}}>
              <span style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <span style={{color: c, fontSize: 44}}>→</span>
                <span style={{color: c, fontSize: 22}}>{t}</span>
              </span>
              <span>{d}</span>
            </span>
          ))}
        </div>
        <div style={{position: 'absolute', left: 820, top: 560, width: 280, height: 90, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, opacity: S.on('wipe') ? 1 : S.lin('chain', 12, 140)}}>last frame</div>
      </Fx>
    </>
  );
};
