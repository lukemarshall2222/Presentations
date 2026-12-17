// Chapter 10: close.
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {P, Code, Token, Pin, Fx, lerp, along, codeY} from '../motifs';
import {GOTO_LINES, UNIQ_LINES} from './a';
import {IfDiagram} from './b';

// ---------------------------------------------------------------- S1001 How we got here
const DATES: [string, string, string, string][] = [
  ['d51', '1951', 'sentinels, as “tags”', 'Wilkes, Wheeler & Gill'],
  ['d57', '1957', 'Fortran: assignments, arrays, DO loops', ''],
  ['d60', '1960', 'Algol 60: structured, but its report still uses go-tos', ''],
  ['d63', '1963', 'first published warnings about go-to', 'Peter Naur'],
  ['d68', '1968', '“Go to statement considered harmful”', 'Edsger Dijkstra'],
];
export const S1001: React.FC = () => {
  const S = useS();
  const s = S.lin('arc', Math.max(60, S.at('d68', 60) - S.at('arc')));
  const bend = 460 * (1 - s) * (1 - s);
  const d = `M200,760 Q960,${760 - bend} 1720,760`;
  const quote = '“The go to statement as it stands is just too primitive; it is too much an invitation to make a mess of one\'s program.”';
  const typed = S.on('d68', 20) ? quote.slice(0, Math.floor((S.f - S.at('d68', 20)) * 2.2)) : '';
  return (
    <>
      <H color={P.ctl}>How we got here</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={d} fill="none" stroke={s >= 1 ? C.green : rgba(C.red, 0.8)} strokeWidth={6} opacity={S.lin('arc', 14)} />
      </svg>
      {DATES.map(([cue, y, t, who], i) => {
        if (!S.on(cue)) return null;
        const p = along(d, 0.06 + i * 0.22);
        const up = i % 2 === 0;
        return (
          <div key={cue} style={{position: 'absolute', left: p.x - 12, top: p.y - 12, opacity: S.lin(cue, 10)}}>
            <div style={{width: 24, height: 24, borderRadius: 24, background: C.gold}} />
            <div style={{position: 'absolute', left: -150, top: up ? -150 : 40, width: 330, textAlign: 'center'}}>
              <T s={34} w={800} c={C.gold}>{y}</T>
              <T s={24} w={600} lh={1.25}>{t}</T>
              {who ? <T s={20} w={600} c={C.dim} style={{fontStyle: 'italic', marginTop: 4}}>{who}</T> : null}
            </div>
          </div>
        );
      })}
      {typed ? <div style={{position: 'absolute', left: 200, top: 250, width: 1520, fontFamily: '"Courier New", monospace', fontSize: 34, color: C.text, lineHeight: 1.4}}>{typed}</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S1002 Recap and title card
const Mini: React.FC<{x: number; title: string; c: string; children: React.ReactNode; at: string; d: number; out?: string}> = ({x, title, c, children, at, d, out}) => (
  <In at={at} d={d} x={x} y={250} w={540} h={520} out={out}>
    <div style={{position: 'relative', height: '100%', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.5)}`, borderTop: `6px solid ${c}`, overflow: 'hidden'}}>
      <T s={30} w={800} c={c} style={{position: 'absolute', left: 24, top: 16, width: 500}}>{title}</T>
      {children}
    </div>
  </In>
);
export const S1002: React.FC = () => {
  const S = useS();
  const lp = ((S.f - S.at('cards')) % 90) / 90;
  const tk = along('M960,270 L960,400 L760,400 L760,690 L960,690 L960,760', lp);
  const flash = (S.f % 40) < 16 ? 1 : 0;
  const back = S.on('back');
  const sh = S.lin('shatter', 50);
  const ttl = S.ease('title', 24);
  return (
    <>
      {!back ? <H color={C.green}>Three ideas</H> : null}
      <Mini x={120} at="cards" d={0} out="back" title="One way in, one way out" c={P.ctl}>
        <div style={{position: 'absolute', left: -306, top: -20, width: 1920, height: 1080, transform: 'scale(0.6)', transformOrigin: '0 0'}}>
          <IfDiagram />
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><rect x={640} y={235} width={640} height={565} rx={20} fill="none" stroke={C.green} strokeWidth={5} strokeDasharray="16 10" /></svg>
          <Token x={tk.x} y={tk.y} s={1.6} />
        </div>
      </Mini>
      <Mini x={690} at="cards" d={20} out="back" title="Invariants" c={P.inv}>
        <div style={{position: 'absolute', left: 30, top: 120, fontFamily: MONO, fontSize: 24, color: C.text, lineHeight: 1.8, whiteSpace: 'pre'}}>
          {'while x ≠ 0 do begin\n  writeln(x);\n  …'}
        </div>
        <Pin x={300} y={185} t="first of a run" flash={flash} s={0.9} />
        <T s={26} w={600} c={C.dim} style={{position: 'absolute', left: 30, top: 360, width: 480}}>a condition that holds every time control gets there</T>
      </Mini>
      <Mini x={1260} at="cards" d={40} out="back" title="Syntax matters" c={C.amber}>
        <div style={{position: 'absolute', left: 40, top: 150, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.text, transform: 'rotate(-3deg)'}}>if expr then <span style={{color: C.gold}}>;</span></div>
        <div style={{position: 'absolute', left: 230, top: 240, fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.text, transform: 'rotate(4deg)'}}>stmt</div>
        <T s={26} w={600} c={C.dim} style={{position: 'absolute', left: 30, top: 360, width: 480}}>down to a single semicolon</T>
      </Mini>
      {back ? (
        <>
          <In at="back" x={0} y={0} w={1920} h={1080} from="fade">
            <div style={{opacity: 1 - S.lin('shatter', 20, 45)}}>
              <Fx x={80} y={200} w={820} h={520} effects={sh > 0 ? [shatter({time: sh * 2.5, strength: 1, origin: [0.5, 0.45]} as any)] : []}>
                <Code x={30} y={30} w={760} lines={GOTO_LINES} lh={50} s={30} title="with go-to" color={C.red} />
              </Fx>
            </div>
            <Code x={1050} y={230} w={760} lines={UNIQ_LINES} lh={50} s={30} title="structured" color={C.green} />
          </In>
          {S.on('shatter', 30) ? <Pin x={1600} y={codeY(230, 2, 50, true)} t="first of a run" flash={1} s={Math.min(1, S.sp('shatter', 30))} /> : null}
        </>
      ) : null}
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', opacity: ttl, transform: `translateY(${(1 - ttl) * 30}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.text}}>One way in, <span style={{color: C.gold}}>one way out</span></div>
        </div>
      ) : null}
    </>
  );
};
void lerp;
