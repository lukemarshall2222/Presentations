// Scenes for section 10: References in a Vec
import React from 'react';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {Env, Err, Cap, ResLine, lerp, c01} from '../motifs';

// ---------------------------------------------------------------- shared: three slots over a tray of arrows
export type ArrowState = {open?: number; content?: string; contentO?: number; glow?: number; stamp?: number; flow?: number; val?: string; dash?: boolean; o?: number};
/** Slots (the locals) on top, a tray (the Vec) under them, one arrow per element pointing up into its slot,
    each arrow tipped with an envelope (the pending final value). */
export const TrayScene: React.FC<{x: number; y: number; names: string[]; st: ArrowState[]; tray?: number; trayStamp?: number; stampLabel?: string; gap?: number; trayW?: number}> =
  ({x, y, names, st, tray = 1, trayStamp = 0, stampLabel = 'has_resolved(v)', gap = 170, trayW}) => {
    const tw = trayW ?? gap * (names.length - 1) + 160;
    return (
      <>
        {names.map((n, i) => {
          const a = st[i] || {};
          const cx = x + 80 + i * gap;
          const o = a.o ?? 1;
          return (
            <React.Fragment key={n + i}>
              <div style={{position: 'absolute', left: cx - 55, top: y, width: 110, height: 76, opacity: o, boxSizing: 'border-box', borderRadius: 12, border: `${a.dash ? '2px dashed' : '3px solid'} ${a.dash ? C.dim : C.blue}`, background: rgba(C.blue, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
                <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{n}</span>
                <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: (a.flow ?? 0) > 0.95 ? C.gold : C.text}}>{a.val ?? '0'}</span>
              </div>
              {tray > 0 ? (
                <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: tray * o}}>
                  <line x1={cx} y1={y + 250} x2={cx} y2={y + 86} stroke={a.dash ? C.dim : C.teal} strokeWidth={4} strokeDasharray={a.dash ? '8 6' : undefined} />
                  <path d={`M${cx - 10},${y + 98} L${cx},${y + 82} L${cx + 10},${y + 98}`} fill="none" stroke={a.dash ? C.dim : C.teal} strokeWidth={4} />
                </svg>
              ) : null}
              {tray > 0 ? <Env x={cx} y={y + 160} w={84} open={a.open ?? 0} content={a.content} contentO={a.contentO ?? 0} glow={a.glow ?? 0} o={tray * o} /> : null}
              {(a.flow ?? 0) > 0 && (a.flow ?? 0) < 1 ? (
                <div style={{position: 'absolute', left: cx - 14, top: lerp(y + 120, y + 30, a.flow ?? 0), width: 28, height: 28, borderRadius: 99, background: C.gold, boxShadow: `0 0 14px ${C.gold}`}} />
              ) : null}
              {(a.stamp ?? 0) > 0 ? (
                <div style={{position: 'absolute', left: cx - 52, top: y + 206, opacity: c01((a.stamp ?? 0) * 2), transform: `scale(${1.4 - 0.4 * (a.stamp ?? 0)}) rotate(-8deg)`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 6, padding: '1px 6px', background: C.bg, whiteSpace: 'nowrap'}}>resolved</div>
              ) : null}
            </React.Fragment>
          );
        })}
        {tray > 0 ? (
          <div style={{position: 'absolute', left: x, top: y + 250, width: tw, height: 46, opacity: tray, transform: `translateY(${(1 - tray) * 60}px)`, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.violet, 0.14), border: `3px solid ${C.violet}`}}>
            <span style={{position: 'absolute', left: -46, top: 4, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>v</span>
          </div>
        ) : null}
        {trayStamp > 0 ? (
          <div style={{position: 'absolute', left: x + tw - 260, top: y + 312, opacity: c01(trayStamp * 2), transform: `scale(${1.5 - 0.5 * trayStamp}) rotate(-6deg)`, transformOrigin: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold, border: `3px solid ${C.gold}`, borderRadius: 8, padding: '2px 10px', background: C.bg, whiteSpace: 'nowrap'}}>{stampLabel}</div>
        ) : null}
      </>
    );
  };

const ASSERTS = [
  '    assert(i == 0 ==> (a, b, c) == (1, 0, 0));',
  '    assert(i == 1 ==> (a, b, c) == (0, 1, 0));',
  '    assert(i == 2 ==> (a, b, c) == (0, 0, 1));',
];

// ---------------------------------------------------------------- F28 Three arrows in a box
/** S10-1: three slots over a tray of arrows; write through index i; the asserts fail; a plain &mut's
    lifeline shows where resolution comes from; the Vec's own lifeline stamps only the tray. */
export const F28: React.FC = () => {
  const S = useS();
  const TX = 1180, TY = 250;
  const tray = S.ease('9.3s', 16);
  const slots = S.on('8.2s');
  // i cursor hops 0,1,2,1 between s1 and 13.8s
  const hop = S.on('s1') ? Math.min(3, Math.floor((S.f - S.at('s1')) / 12)) : -1;
  const iAt = [0, 1, 2, 1][Math.max(0, hop)];
  const one = S.ease('13.8s', 10);
  const lifeO = S.ease('s3', 14) * (1 - S.ease('34.2s', 12));
  const drop = S.ease('25.4s', 12);
  const lopen = S.ease('28.7s', 14);
  const lflow = S.lin('30.8s', 30);
  const tl = S.ease('34.2s', 14);
  const tdrop = S.ease('37.6s', 12);
  const sealPulse = S.on('43.9s') ? Math.sin(Math.PI * c01((S.f - S.at('43.9s')) / 20)) : 0;
  const st = [0, 1, 2].map(i => ({content: i === 1 ? '1' : undefined, contentO: i === 1 ? one * (1 - S.ease('13.8s', 10, 24)) : 0, glow: sealPulse}));
  const LX = 1180, LY = 760, LW = 560;
  return (
    <>
      <H color={C.violet}>Three arrows in a box</H>
      <CodeCard x={100} y={210} w={860} s={22} gut lines={[
        {t: 'fn vec_with_mut_refs(i: usize)', m: 'e'},
        {t: '    requires 0 <= i < 3', m: 's'},
        {t: '{', m: 'e'},
        {t: '    let mut a = 0;', m: 'e'},
        {t: '    let mut b = 0;', m: 'e'},
        {t: '    let mut c = 0;', m: 'e'},
        {t: '    let mut v = vec![&mut a, &mut b, &mut c];', m: 'e'},
        {t: '    *v[i] = 1;', m: 'e'},
        ...ASSERTS.map(t => ({t, m: 'p' as const})),
        {t: '}', m: 'e'},
      ]} hl={[{at: '8.2s', a: 4, b: 6, until: '9.3s'}, {at: '9.3s', a: 7, b: 7, until: 's1'}, {at: 's1', a: 8, b: 8, until: 's2'}, {at: 's2', a: 9, b: 11, c: C.text, until: '18.7s'}]}
        marks={[0, 1, 2].map(i => ({at: S.at('18.7s') + i * 8, line: 9 + i, a: 11, b: 44, c: M.bad}))} />
      <Err x={100} y={640} w={860} at="18.7s" d={20} rows={[
        'error: assertion failed',
        '677 |     assert(i == 0 ==> (a, b, c) == (1, 0, 0));',
        '    |            ' + '^'.repeat(33),
        {t: '                          assertion failed', c: M.bad},
        'error: assertion failed',
        '678 |     assert(i == 1 ==> (a, b, c) == (0, 1, 0));',
        'error: assertion failed',
        '679 |     assert(i == 2 ==> (a, b, c) == (0, 0, 1));',
      ]} res={[35, 1]} />
      {slots ? <In at="8.2s" x={0} y={0} from="fade"><TrayScene x={TX} y={TY} names={['a', 'b', 'c']} st={st} tray={tray} trayStamp={tdrop} /></In> : null}
      {S.on('s1') && !S.on('s3') ? (
        <div style={{position: 'absolute', left: TX + 80 + iAt * 170 - 18, top: TY + 306, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold}}>{'▲ i'}</div>
      ) : null}
      {/* side panel: one plain &mut on a lifeline */}
      {lifeO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: lifeO}}>
          <div style={{position: 'absolute', left: LX - 60, top: LY - 140, width: LW + 120, height: 290, borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.9)}} />
          <div style={{position: 'absolute', left: LX - 40, top: LY - 128, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>one plain &amp;mut</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={LX} y1={LY} x2={LX + LW} y2={LY} stroke={C.teal} strokeWidth={6} strokeLinecap="round" />
            {[0.15, 0.4, 0.66].map((u, j) => <circle key={j} cx={LX + LW * u} cy={LY} r={9} fill={C.teal} />)}
            {drop > 0 ? <path d={`M${LX + LW * 0.66 - 12},${LY - 60 + 40 * drop} l12,18 l12,-18 z`} fill={C.gold} opacity={drop} /> : null}
            <path d={`M${LX + LW * 0.66},${LY + 20} C${LX + LW * 0.5},${LY + 110} ${LX + 80},${LY + 110} ${LX + 10},${LY + 70}`} fill="none" stroke={rgba(C.teal, 0.6)} strokeWidth={3} strokeDasharray="7 6" />
          </svg>
          <Env x={LX + LW * 0.66} y={LY - 70} w={70} open={lopen} content="1" contentO={c01(1 - lflow * 3)} />
          {lflow > 0 && lflow < 1 ? (() => {
            const t = lflow, x0 = LX + LW * 0.66, x3 = LX + 10;
            const bx = (1 - t) ** 3 * x0 + 3 * (1 - t) ** 2 * t * (LX + LW * 0.5) + 3 * (1 - t) * t * t * (LX + 80) + t ** 3 * x3;
            const by = (1 - t) ** 3 * (LY + 20) + 3 * (1 - t) ** 2 * t * (LY + 110) + 3 * (1 - t) * t * t * (LY + 110) + t ** 3 * (LY + 70);
            return <div style={{position: 'absolute', left: bx - 12, top: by - 12, width: 24, height: 24, borderRadius: 99, background: C.gold}} />;
          })() : null}
          <div style={{position: 'absolute', left: LX - 40, top: LY + 60, width: 96, height: 56, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: lflow >= 1 ? C.gold : C.text}}>{lflow >= 1 ? 'x 1' : 'x 0'}</div>
          {drop > 0 ? <div style={{position: 'absolute', left: LX + LW * 0.66 + 50, top: LY - 50, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, opacity: drop, whiteSpace: 'nowrap'}}>last use</div> : null}
          {lopen > 0 ? <div style={{position: 'absolute', left: LX + LW * 0.66 + 50, top: LY + 14, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.teal, opacity: lopen, whiteSpace: 'nowrap'}}>has_resolved</div> : null}
        </div>
      ) : null}
      {lifeO > 0 ? <Illus x={LX + LW - 150} y={LY - 130} at="s3" /> : null}
      {/* the Vec's own lifeline under the tray */}
      {tl > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: tl}}>
          <line x1={TX} y1={TY + 420} x2={TX + lerp(0, 500, tl)} y2={TY + 420} stroke={C.violet} strokeWidth={6} strokeLinecap="round" />
          {[0.2, 0.55, 0.9].map((u, j) => <circle key={j} cx={TX + 500 * u} cy={TY + 420} r={9} fill={C.violet} opacity={c01(tl * 3 - j)} />)}
          {tdrop > 0 ? <path d={`M${TX + 450 - 12},${TY + 360 + 40 * tdrop} l12,18 l12,-18 z`} fill={C.gold} opacity={tdrop} /> : null}
        </svg>
      ) : null}
      {tl > 0 ? <Cap x={TX} y={TY + 450} at="34.2s" s={24} c={C.dim}>lifeline of v</Cap> : null}
      {S.on('43.9s') ? <Cap x={TX} y={TY + 520} at="43.9s" s={26} c={C.gold} w={620}>the stamp is on the tray, not on the arrows</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F29 One rule, three mentions
/** S10-2: the standard-library axiom card; three one-line mentions ping its vec@[i] trigger; the stamp hops
    from the tray onto each pinged arrow, the envelope opens, the value flows into its slot. */
export const F29: React.FC = () => {
  const S = useS();
  const s = 24, cw = s * 0.6, lh = s * 1.45, padL = s * 1.1;
  const AX = 100, AY = 220;
  const charX = (c: number) => AX + 2 + padL + c * cw;
  const lineY = (n: number) => AY + 2 + s * 0.5 + (n - 1) * lh;
  const gold = S.ease('s1', 10);
  const TX = 1150, TY = 520;
  const per = (i: number) => {
    const d = i * 18;
    return {
      ping: S.on('18.1s', d - 20) ? c01((S.f - S.at('18.1s', d - 20)) / 20) : 0,
      stamp: S.ease('19.8s', 12, d),
      open: S.ease('23.1s', 12, d),
      flow: S.lin('24.3s', 18, d),
    };
  };
  const ps = [0, 1, 2].map(per);
  const hopFrom = S.ease('19.8s', 12);
  const fourth = S.ease('s4', 14);
  const st = ps.map((p, i) => ({open: p.open, stamp: p.stamp, flow: p.flow, val: p.flow >= 1 ? (i === 1 ? '1' : '0') : '0', content: i === 1 ? '1' : '0', contentO: c01(1 - p.flow * 3) * (p.open > 0.3 ? 1 : 0)}));
  const all = fourth > 0 ? [...st, {dash: true, o: fourth, glow: S.on('32.9s') ? Math.sin(Math.PI * c01((S.f - S.at('32.9s')) / 24)) : 0}] : st;
  const AL = 120, ALY = 500;
  return (
    <>
      <H color={C.violet}>One rule, three mentions</H>
      <CodeCard x={AX} y={AY} w={1500} s={s} gut lines={[
        {t: 'pub broadcast axiom fn axiom_vec_has_resolved<T>(vec: Vec<T>, i: int)', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        0 <= i < vec.len() ==> has_resolved::<Vec<T>>(vec) ==> has_resolved(vec@[i]);', m: 's'},
      ]} marks={[{at: '8.0s', line: 3, a: 63, b: 84, c: C.violet}]} />
      {gold > 0 ? <>
        <div style={{position: 'absolute', left: charX(31) - 3, top: lineY(3) + 2, width: 27 * cw + 6, height: lh - 6, borderRadius: 6, background: rgba(C.gold, 0.22 * gold), border: `2px solid ${rgba(C.gold, gold)}`}} />
        <div style={{position: 'absolute', left: charX(76) - 3, top: lineY(3) + 2, width: 7 * cw + 6, height: lh - 6, borderRadius: 6, background: rgba(C.gold, 0.22 * gold), border: `2px solid ${rgba(C.gold, gold)}`}} />
        <Cap x={charX(31)} y={AY + 150} at="s1" s={24} c={C.gold}>triggers: the resolved Vec, and an element</Cap>
      </> : null}
      <CodeCard x={AL} y={ALY} w={760} s={22} gut at="s2" lines={[
        {t: 'assert(has_resolved(v[0]));', m: 'p', at: 's2'},
        {t: 'assert(has_resolved(v[1]));', m: 'p', at: S.at('s2') + 10},
        {t: 'assert(has_resolved(v[2]));', m: 'p', at: S.at('s2') + 20},
      ]} hl={[{at: 's3', a: 1, b: 3, c: M.ok}]} />
      {S.on('s3') ? <ResLine x={AL} y={ALY + 140} v={35} e={0} at="s3" s={22} /> : null}
      {/* pings */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {ps.map((p, i) => {
          if (p.ping <= 0 || p.ping >= 1) return null;
          const x0 = AL + 620, y0 = ALY + 30 + i * 32, x1 = charX(79.5), y1 = lineY(3) + lh;
          return <circle key={i} cx={lerp(x0, x1, p.ping)} cy={lerp(y0, y1, p.ping)} r={10 + 14 * p.ping} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - 0.5 * p.ping} />;
        })}
      </svg>
      <TrayScene x={TX} y={TY} names={fourth > 0 ? ['a', 'b', 'c', ''] : ['a', 'b', 'c']} st={all} trayStamp={1 - hopFrom * 0.6} gap={160} trayW={fourth > 0 ? 160 * 3 + 160 : 160 * 2 + 160} />
      {fourth > 0 ? <Illus x={TX + 480 + 20} y={TY - 50} at="s4" t="for example" /> : null}
      {S.on('32.9s') ? <Cap x={TX + 420} y={TY + 400} at="32.9s" s={24} c={C.dim} w={300}>no ping, no stamp</Cap> : null}
      {S.on('s2') ? <Cap x={AL} y={ALY - 50} at="s2" s={24} c={C.teal}>each mention fires the rule</Cap> : null}
      {S.on('s4') ? <Cap x={AL} y={ALY + 230} at="s4" s={30} c={C.text} w={880}>Resolved container, resolved contents: but only for the elements you mention.</Cap> : null}
      <Illus x={TX} y={TY - 50} at="s2" t="illustration" />
    </>
  );
};
