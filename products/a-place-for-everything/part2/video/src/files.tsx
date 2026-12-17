// A file tree for this video (src/, folders, .rs files), with per-entry cues, highlights and states.
import React from 'react';
import {C, FONT, MONO, rgba, useS} from './kit';
import {monoStack} from './palette';

type K = string | number;
export type FEntry = {path: string; depth: number; dir?: boolean; at?: K; d?: number; out?: K; c?: string; hl?: K; bad?: K; dy?: number};
/** Entries are drawn as rows: a folder or file glyph, then the name. Row i sits at y + i * rowH (+ dy). */
export const FileTree: React.FC<{x: number; y: number; s?: number; entries: FEntry[]; title?: string; at?: K; w?: number; o?: number}> = ({x, y, s = 30, entries, title, at = 0, w = 560, o = 1}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const rowH = s * 1.7, top = title ? s * 1.6 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o * S.lin(at, 10)}}>
      {title ? <div style={{fontFamily: FONT, fontSize: s * 0.75, fontWeight: 700, color: C.dim}}>{title}</div> : null}
      {entries.map((e, i) => {
        if (e.at !== undefined && !S.on(e.at, e.d ?? 0)) return null;
        const a = e.at === undefined ? 1 : S.ease(e.at, 14, e.d ?? 0);
        const fade = e.out !== undefined ? 1 - S.lin(e.out, 10) : 1;
        const lit = e.hl !== undefined && S.on(e.hl) ? S.lin(e.hl, 8) : 0;
        const bad = e.bad !== undefined && S.on(e.bad) ? S.lin(e.bad, 8) : 0;
        const col = bad ? C.red : e.c ?? (e.dir ? C.slate : C.text);
        return (
          <div key={i} style={{position: 'absolute', left: e.depth * s * 1.3, top: top + i * rowH + (e.dy ?? 0) - (1 - a) * 30, height: rowH, display: 'flex', alignItems: 'center', gap: s * 0.4, opacity: a * fade,
            padding: '0 12px', borderRadius: 10, background: rgba(bad ? C.red : C.gold, 0.14 * Math.max(lit, bad)), border: `2px solid ${rgba(bad ? C.red : C.gold, 0.8 * Math.max(lit, bad))}`}}>
            <span style={{fontSize: s * 0.8, color: e.dir ? C.gold : C.blue}}>{e.dir ? '▸' : '▫'}</span>
            <span style={{fontFamily: monoStack(MONO), fontSize: s, color: col}}>{e.path}{e.dir ? '/' : ''}</span>
          </div>
        );
      })}
    </div>
  );
};
