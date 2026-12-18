// A terminal card with a narrow time column on its left: the second at which each line arrived (from check/expected).
//
// <TimeTerm x y w s cmd="cargo run" lines={[{time: '0.3', t: '…/openings returned first', at: 'run', d: 20}, …]} />
//   time     shown in the column as "0.3 s"; leave it out for a line with no time of its own.
//   at, d    the cue a line appears on. Without it, lines follow the command, `stagger` frames apart.
//   t: ''    a line with a time and nothing beside it (the column ticks, the terminal stays empty).
//   insert   true: the line pushes in between two others on its own `at`; the lines below it move down as it arrives.
//   clock    a string (e.g. now.toFixed(1)) shown dim in the column on the next free row: the running time. `cursor` blinks beside it.
//            From 10 s on, pass colW={8}.
//   head     heading of the column (default "time"), in the title bar. colW its width in characters (default 7).
// Geometry: timeTermGeom(x, y, s, colW) gives lineY/lineTop/colX for the text area; the command is line 0 when there is one.
import React from 'react';
import {C, FONT, MONO, rgba, useS, interpolate, CL} from './kit';
import {R, monoStack} from './palette';
import {ADV, LH, Geom, termGeom} from './rustkit';

type K = string | number;
const PAD_X = 32, PAD_Y = 22, TAB_H = 46;
export type TimeLine = {t: string; time?: string; at?: K; d?: number; c?: string; insert?: boolean; out?: K; timeColor?: string};
export type TimeTermProps = {
  x: number; y: number; w?: number; s?: number; at?: K; d?: number; out?: K; cmd?: string; cmdAt?: K; lines: TimeLine[]; stagger?: number;
  title?: string; rows?: number; head?: string; colW?: number; clock?: string; cursor?: boolean; style?: React.CSSProperties; children?: React.ReactNode;
};
/** Where the text area's lines and columns sit on the frame (the time column is left of column 0). */
export const timeTermGeom = (x: number, y: number, s = 28, colW = 7): Geom & {timeX: number} => {
  const g = termGeom(x, y, s);
  return {...g, colX: c => g.colX(c + colW), timeX: g.colX(0)};
};

export const TimeTerm: React.FC<TimeTermProps> = ({x, y, w, s = 28, at = 0, d = 0, out, cmd = 'cargo run', cmdAt, lines: ls, stagger = 5, title = 'Terminal', rows, head = 'time', colW = 7, clock, cursor, style, children}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const sp = S.sp(at, d), o = out === undefined ? 1 : 1 - S.lin(out, 8);
  const n = rows ?? ls.length + (cmd ? 1 : 0) + (clock !== undefined ? 1 : 0);
  const lh = s * LH, H = TAB_H + 2 * PAD_Y + n * lh, cx = PAD_X + colW * s * ADV;
  const W = w ?? Math.round(cx + Math.max(cmd ? cmd.length + 2 : 0, ...ls.map(l => l.t.length)) * s * ADV + PAD_X + 8);
  const cAt = cmdAt ?? at, cd = cmdAt === undefined ? d + 6 : 0, cdur = Math.max(8, cmd.length * 1.6);
  const typed = cmd ? Math.floor(cmd.length * S.lin(cAt, cdur, cd)) : 0;
  const after = cmd ? S.at(cAt, cd + cdur + 6) : S.at(at, d);
  const f0 = ls.map((l, i) => l.at !== undefined ? S.at(l.at, l.d ?? 0) : after + i * stagger);
  const mono = monoStack(MONO);
  const row: React.CSSProperties = {position: 'absolute', height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: s, whiteSpace: 'pre'};
  let pos = cmd ? 1 : 0, free = pos;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, opacity: Math.min(1, sp * 1.6) * o, transform: `translateY(${(1 - sp) * 30}px)`, ...style}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: TAB_H, bottom: 0, width: cx - s * ADV * 0.9, background: rgba(C.slate, 0.08), borderRight: `1.5px solid ${rgba(C.slate, 0.28)}`}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: TAB_H, borderBottom: `1px solid ${rgba(C.slate, 0.2)}`, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18}}>
        {[C.red, C.gold, C.green].map((c, k) => <div key={k} style={{width: 14, height: 14, borderRadius: 7, background: rgba(c, 0.75)}} />)}
        <div style={{marginLeft: 14, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim}}>{title}</div>
      </div>
      {cmd ? <>
        <div style={{...row, left: PAD_X, top: TAB_H + PAD_Y, color: C.dim, fontSize: Math.max(19, s * 0.8)}}>{head}</div>
        <div style={{...row, left: cx, top: TAB_H + PAD_Y, color: R.termText}}>
          <span style={{color: C.green}}>$ </span>{cmd.slice(0, typed)}{typed < cmd.length && S.f >= S.at(cAt) ? <span style={{background: rgba(C.text, 0.8)}}> </span> : null}
        </div>
      </> : null}
      {ls.map((l, i) => {
        const shown = S.f >= f0[i];
        const p = interpolate(S.f, [f0[i], f0[i] + (l.insert ? 14 : 6)], [0, 1], CL), q = l.insert ? p * p * (3 - 2 * p) : 1;
        const mine = pos; pos += l.insert ? q : 1;
        if (!shown) return null;
        free = Math.max(free, mine + 1);
        const fade = l.out === undefined ? 1 : 1 - S.lin(l.out, 8);
        return (
          <React.Fragment key={i}>
            {l.time !== undefined ? <div style={{...row, left: PAD_X, top: TAB_H + PAD_Y + mine * lh, color: l.timeColor ?? C.dim, opacity: p * fade}}>{l.time} s</div> : null}
            <div style={{...row, left: cx + (l.insert ? (1 - q) * 60 : 0), top: TAB_H + PAD_Y + mine * lh, color: l.c ?? R.termText, opacity: p * fade}}>{l.t}</div>
          </React.Fragment>
        );
      })}
      {clock !== undefined ? <>
        <div style={{...row, left: PAD_X, top: TAB_H + PAD_Y + free * lh, color: C.gold, opacity: 0.9}}>{clock} s</div>
        {cursor && Math.floor(S.f / 15) % 2 === 0 ? <div style={{position: 'absolute', left: cx, top: TAB_H + PAD_Y + free * lh + lh * 0.18, width: s * ADV, height: lh * 0.64, background: rgba(C.text, 0.75)}} /> : null}
      </> : null}
      {children}
    </div>
  );
};
