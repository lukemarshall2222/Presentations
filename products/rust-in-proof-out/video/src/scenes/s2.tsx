// Scenes for section 2: What you need
import React from 'react';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {P, monoStack} from '../palette';
import {Lab, MAG, clamp01} from '../motifs';

// ================================================================ F07 Four tools: language-pair badges
const Badge: React.FC<{at: string; children: React.ReactNode; c?: string}> = ({at, children, c = C.slate}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 14);
  return (
    <div style={{marginTop: 14, transform: `perspective(500px) rotateX(${(1 - p) * 90}deg)`, transformOrigin: '50% 0', opacity: Math.min(1, p * 2)}}>
      <span style={{display: 'inline-block', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: c, background: P.panel, border: `2px solid ${rgba(c, 0.6)}`, borderRadius: 10, padding: '4px 16px'}}>{children}</span>
    </div>
  );
};
export const F07: React.FC = () => {
  const S = useS();
  const X = (i: number) => 100 + i * 440, Y = 290, W = 400, Hh = 300;
  const names = ['Lean', 'Charon', 'Aeneas', 'lean-lsp-mcp'];
  const keys = ['s1', 's2', 's3', 's4'];
  const outline = S.ease('1.52s', 14);
  // the two version tags of the Lean card
  const t1 = S.on('3.96s') ? S.sp('3.96s') : 0;
  const t2 = S.on('5.20s') ? S.ease('5.20s', 18) : 0;
  const snap = t2 >= 1 ? Math.max(0, 1 - (S.f - S.at('5.20s', 18)) / 10) : 0;
  const line = S.ease('20.64s', 16);
  const person = S.on('22.16s') ? S.ease('22.16s', 14) : 0;
  return (
    <>
      <H at={0}>Four tools</H>
      {names.map((n, i) => {
        const fill = S.on(keys[i]) ? S.ease(keys[i], 14) : 0;
        const dashed = i === 3;
        return (
          <div key={n} style={{position: 'absolute', left: X(i), top: Y, width: W, height: Hh, opacity: outline, boxSizing: 'border-box', borderRadius: 20,
            border: `2.5px ${dashed ? 'dashed' : 'solid'} ${rgba(fill > 0 ? [C.violet, C.orange, C.blue, C.teal][i] : C.line, 0.4 + 0.5 * fill)}`, background: rgba(C.panel2, 0.4 + 0.5 * fill), padding: '30px 30px', textAlign: 'center'}}>
            <div style={{fontFamily: i === 3 ? MONO : FONT, fontSize: i === 3 ? 40 : 52, fontWeight: 800, color: C.text, opacity: fill, transform: `translateY(${(1 - fill) * 14}px)`}}>{n}</div>
            {i === 1 ? <Badge at="8.08s" c={C.orange}><span style={{color: C.orange}}>Rust</span> <span style={{color: C.dim}}>→</span> <span style={{color: MAG}}>LLBC</span></Badge> : null}
            {i === 2 ? <Badge at="10.88s" c={MAG}><span style={{color: MAG}}>LLBC</span> <span style={{color: C.dim}}>→</span> <span style={{color: C.violet}}>Lean</span></Badge> : null}
            {i === 3 ? <>
              <Badge at="13.52s" c={C.teal}>for AI agents</Badge>
              {S.on('15.52s') ? <div style={{marginTop: 12, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.lin('15.52s', 10)}}>an MCP server</div> : null}
            </> : null}
            
          </div>
        );
      })}
      {/* version tags hanging from the Lean card, snapping edge to edge */}
      {t1 > 0 ? (
        <div style={{position: 'absolute', left: X(0), top: Y + Hh + 22, width: W, height: 58, opacity: Math.min(1, t1 * 1.5), transform: `translateY(${(1 - t1) * -20}px)`, boxSizing: 'border-box', borderRadius: '10px 10px 0 0', background: rgba(C.violet, 0.14), border: `2.5px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.violet, whiteSpace: 'nowrap'}}>
          <svg width={4} height={24} style={{position: 'absolute', left: W / 2 - 2, top: -24}}><line x1={2} y1={0} x2={2} y2={24} stroke={C.violet} strokeWidth={3} /></svg>
          the Lean version you use
        </div>
      ) : null}
      {t2 > 0 ? (
        <div style={{position: 'absolute', left: X(0), top: Y + Hh + 22 + 58 - 2 + (1 - t2) * 110, width: W, height: 58, opacity: Math.min(1, t2 * 2), boxSizing: 'border-box', borderRadius: '0 0 10px 10px', background: rgba(C.blue, 0.14), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.blue, whiteSpace: 'nowrap',
          boxShadow: snap > 0 ? `0 0 0 ${6 * snap}px ${rgba(C.green, 0.5 * snap)}` : undefined}}>
          the version Aeneas is built with
        </div>
      ) : null}
      {t2 >= 1 ? <div style={{position: 'absolute', left: X(0) + 20, top: Y + Hh + 22 + 116 + 14, width: W - 40, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.green, opacity: S.lin('5.20s', 10, 18)}}>= same version</div> : null}
      {/* same live feedback: the agent's tool and a person's editor plugin */}
      {line > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={X(3) + W / 2} y1={Y + Hh} x2={X(3) + W / 2} y2={Y + Hh + 210 * line} stroke={C.teal} strokeWidth={3} strokeDasharray="8 8" />
        </svg>
      ) : null}
      <Lab x={X(3) + W / 2 + 18} y={Y + Hh + 80} at="22.16s" s={26} c={C.teal}>same live feedback</Lab>
      {S.on('20.64s') ? (
        <div style={{position: 'absolute', left: X(3) - 40, top: Y + Hh + 210, width: W + 80, height: 110, boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${rgba(C.slate, 0.4 + 0.5 * person)}`, background: rgba(C.panel2, 0.3 + 0.6 * person), opacity: S.lin('20.64s', 10, 8), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase', opacity: person}}>what people use</div>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: person}}>the Lean editor plugin</div>
        </div>
      ) : null}
    </>
  );
};
void monoStack; void Illus; void clamp01;
