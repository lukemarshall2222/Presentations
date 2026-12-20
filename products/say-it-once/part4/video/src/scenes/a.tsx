// Cold open: the noisy bind version beside do; the title printed on a briefing chart laid over the hills.
import React from 'react';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {Illus, Lab} from '../motifs';
import {Terrain, BriefingChart, INK, smooth, cardW, cardH} from '../world';
import {LeanCard, leanGeom} from '../lean';
import {Coupling} from '../coupling';
import {CLASS, FTFS_BIND_BODY, FTFS_DO_BODY} from '../code';

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const lay = S.sp('chart', 0, {damping: 18, stiffness: 60});
  const tp = S.ease('title', 18), sp = S.ease('sub', 18);
  const t = 'Behind the Do';
  const n = S.on('title') ? Math.min(t.length, Math.floor((S.f - S.at('title')) / 2) + 1) : 0;
  return (<>
    <Terrain o={Math.min(1, S.f / 10)} />
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, lay * 1.4), transform: `translate(${(1 - lay) * 60}px, ${(1 - lay) * -40}px) scale(${1 + (1 - lay) * 0.06})`, transformOrigin: '50% 50%'}}>
      <BriefingChart off={1}
        title={<div style={{padding: '22px 30px', fontFamily: FONT, color: INK}}>
          <div style={{fontSize: 20, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.7 * tp}}>Task briefing</div>
          <div style={{fontSize: 78, fontWeight: 800, lineHeight: 1.1, marginTop: 6, whiteSpace: 'nowrap'}}>{t.slice(0, n)}</div>
        </div>}
        legend={<div style={{padding: '18px 24px', fontFamily: FONT, color: INK, opacity: sp}}>
          <div style={{fontSize: 20, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.7}}>Legend</div>
          <div style={{fontSize: 31, fontWeight: 600, lineHeight: 1.25, marginTop: 6}}>how do turns into bind, and what IO really is</div>
        </div>} />
    </div>
    <Illus x={1660} y={954} t="illustration" />
  </>);
};

// ------------------------------------------------------------------ S0001 Noisy, but honest
const KC = {x: 100, y: 210, s: 28};
const BC = {x: 100, y: 610, s: 30}, DC = {x: 1000, y: 610, s: 30};
export const S0001: React.FC = () => {
  const S = useS();
  const cls = CLASS.split('\n');
  const bl = FTFS_BIND_BODY.split('\n'), dl = FTFS_DO_BODY.split('\n');
  const BW = cardW(bl, BC.s), DW = cardW(dl, DC.s);
  const bg = leanGeom(BC.x, BC.y, BC.s, true);
  // type the bind version on
  const tot = bl.reduce((a, l) => a + l.length, 0);
  let left = Math.floor(tot * S.lin('written', 46, 2));
  const shown = bl.map(l => { const n = Math.max(0, Math.min(l.length, left)); left -= l.length; return l.slice(0, n); });
  // eight grey marks: every >>= fun and => in it
  const marks: {line: number; a: number; b: number}[] = [];
  bl.slice(0, 4).forEach((l, i) => { const a = l.indexOf('>>= fun'); marks.push({line: i + 1, a, b: a + 7}); marks.push({line: i + 1, a: l.length - 2, b: l.length}); });
  const gone = S.lin('do', 10);
  const cp = S.sp('class', 0, {damping: 16});
  return (<>
    <LeanCard x={KC.x} y={KC.y} s={KC.s} w={cardW(cls, KC.s)} lines={cls} at="class"
      hl={[{at: 'pure', a: 2, b: 2, c: C.blue, until: 'bind'}, {at: 'bind', a: 3, b: 3, c: C.blue, until: 'opt'}]} />
    <Illus x={KC.x} y={KC.y + cardH(3, KC.s) + 12} t="simplified" o={S.ease('class', 10, 10)} />
    <Coupling x={890} y={250} s={0.95} label="bind" o={Math.min(1, cp * 1.5)} tag={S.on('opt') ? 'Option' : ''} tagO={S.ease('opt', 10)}
      extra={[{t: 'State Nat', o: S.ease('state', 10)}, ...(S.on('io') ? [{t: 'IO', o: S.ease('io', 10)}] : [{t: '…', o: 0.6 * S.ease('more', 10)}])]}
      kind="pass" p={S.lin('bind', 40, 4)} frame={{k: 'some', v: '3'}} payloadO={S.ease('bind', 6)} pulse={S.on('io') ? Math.sin(Math.PI * S.lin('io', 18)) : 0} />
    {S.on('written') ? <>
      <LeanCard x={BC.x} y={BC.y} s={BC.s} w={BW} lines={shown} at="written" title="with bind and fun" />
      {marks.map((m, i) => {
        const p = S.ease('noisy', 8, i * 3) * (1 - gone);
        return p > 0 ? <div key={i} style={{position: 'absolute', left: bg.col(m.a), top: bg.under(m.line), width: (m.b - m.a) * bg.cw * p, height: 4, borderRadius: 2, background: C.slate}} /> : null;
      })}
    </> : null}
    {S.on('do') ? <LeanCard x={DC.x} y={DC.y} s={DC.s} w={DW} lines={dl} at="do" title="with do" from="right" /> : null}
    <Lab x={BC.x} y={BC.y + cardH(5, BC.s, true) + 14} s={26} c={C.slate} o={S.ease('noisy', 12, 20) * (1 - gone)}>says exactly what it does, but noisy</Lab>
  </>);
};
