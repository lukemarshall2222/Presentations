// Close: the corridor from the start, the call boy's last round, five cards, and the title card turned over.
import React from 'react';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {Door, CallBoy, Receding, corr, track, knock, mono, lerp, smooth, clamp01, PAPER, INK} from '../world';

const LINES: [string, string, string][] = [
  ['poll', 'are you ready?', C.violet],
  ['waker', "I'll call you", C.gold],
  ['Pin', "it won't move", C.teal],
  ['Unpin', "it doesn't matter", C.green],
  ['stream', 'and the next one?', C.blue],
];
export const S0601: React.FC = () => {
  const S = useS();
  const D = [1720, 1470, 1220, 980, 760];
  const DC = [C.slate, C.orange, C.blue, C.slate, C.orange];
  const TX = 500; // the title door, nearest
  const raps = [S.at('q', 16), S.at('promise', 6), S.at('thats', -20), S.at('unpin', 4), S.at('stream', 6)];
  const titleRap = S.at('next', 10);
  const keys: [number, number][] = [[0, D[0] + 200]];
  raps.forEach((r, i) => { keys.push([r - 4, D[i] + 70]); keys.push([r + 12, D[i] + 70]); });
  keys.push([titleRap - 4, TX - 200]);
  const boy = track(S.f, keys);
  const bs = corr.scale(boy.x) * 1.55 * 0.62;
  const rapNow = Math.max(...raps.map(r => knock(S.f, r - 6, 2, 6)), knock(S.f, titleRap - 6, 2, 6));
  const flip = smooth(S.lin('next', 22, 26));
  const bulbOut = S.ease('word', 14, 6);
  // the five cards' row
  const CW = 330, CX0 = 100, CY = 196;
  const ts = corr.scale(TX) * 1.55;
  return (<>
    <Svg>
      <Receding light={1} />
      {D.map((x, i) => {
        const s = corr.scale(x) * 1.55, open = smooth(S.lin(raps[i], 16, 4)), out = S.lin(raps[i], 14, 10);
        return <Door key={i} x={x} y={corr.floor(x)} s={s} color={DC[i]} name="" bulb={1} lit={0.8} bulbSpill={0.7} open={open} cardOut={out} />;
      })}
      <Door x={TX} y={corr.floor(TX)} s={ts} color={C.blue} bulb={1 - bulbOut} lit={0.5} name="Ask Again Later" nameS={23} cardW={216} cardH={92} cardFlip={flip}
        cardBack={<text x={0} y={14} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={40} fill="#2e7d4f">Ready</text>} />
      <CallBoy x={boy.x} y={corr.floor(boy.x) + 6} s={bs} turn={1} flip={S.f < titleRap - 4} run={boy.moving} walk={boy.moving ? S.f * 0.7 : undefined} hr={!boy.moving && rapNow > 0 && S.f < titleRap - 10 ? [100 + rapNow * 26, -250] : undefined} />
    </Svg>
    {/* the cards fly up out of their doors into a row */}
    {LINES.map(([k, t, c], i) => {
      const p = smooth(S.lin(raps[i], 24, 18));
      if (p <= 0) return null;
      const s = corr.scale(D[i]) * 1.55;
      const sx = D[i] - 64 * s, sy = corr.floor(D[i]) - 330 * 0.7 * s - 80 * s;
      const x = lerp(sx, CX0 + i * (CW + 15), p), y = lerp(sy, CY, p) - Math.sin(p * Math.PI) * 60, k2 = lerp(0.35, 1, p);
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y, width: CW, height: 104, transformOrigin: 'top left', transform: `scale(${k2})`, opacity: clamp01(p * 4),
          background: PAPER, borderRadius: 6, borderTop: `8px solid ${c}`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)', boxSizing: 'border-box', padding: '10px 18px'}}>
          <div style={{fontFamily: mono, fontSize: 30, fontWeight: 800, color: INK}}>{k}</div>
          <div style={{fontFamily: FONT, fontStyle: 'italic', fontSize: 26, fontWeight: 700, color: INK, opacity: 0.8}}>{t}</div>
        </div>
      );
    })}
    {S.on('word') ? <div style={{position: 'absolute', left: 1010, top: 380, width: 820, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: S.ease('word', 14),
      textShadow: '0 2px 12px rgba(0,0,0,0.8)'}}><span style={{fontFamily: mono, color: C.red}}>cannot be unpinned</span>: it wants your word that this won't move</div> : null}
    {void rgba}
  </>);
};
