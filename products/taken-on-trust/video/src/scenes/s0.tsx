// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, MONO, rgba, useS, In, H} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {txt, lerp, clamp01, At, Tg, BorderLine, Lane, Barrier, Booth, Slip, Leaf, Page, Cover} from '../motifs';

// ---------------------------------------------------------------- S0-1 · Something you can't prove
export const F01: React.FC = () => {
  const S = useS();
  const BX = 960, LY = 393;
  const truck = S.ease('s2', 40) * 800;
  const tok = S.ease('1.04s', 26);
  // lens blur on the foreign crate's interior: the effect runs 7.44 s to 11.44 s, then a plain CSS blur holds the look
  const blurP = S.ease('7.44s', 48);
  const inFx = S.on('7.44s') && !S.on('11.44s');
  const r = 16 * blurP;
  const form = S.sp('12.52s', 0, {damping: 12, stiffness: 160});
  const slipIn = S.ease('16.64s', 20);
  const slipBack = S.ease('18.16s', 14);
  const lanes = [
    {y: 1140, k: '23.92s', t: 'no contracts'},
    {y: 1290, k: '28.72s', t: "can't model: a thread"},
    {y: 1440, k: '31.12s', t: 'too hard, for now'},
  ];
  const interior = (
    <div style={{position: 'absolute', inset: 0}}>
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} style={{position: 'absolute', left: 20 + (i % 2) * 40, top: 16 + i * 38, width: [420, 330, 470, 290, 380][i], height: 20, borderRadius: 9, background: ['#7d8596', '#9aa3b5', '#6f7788', '#a9b0bf', '#838b9b'][i]}} />
      ))}
    </div>
  );
  return (
    <>
      <H color={C.gold}>Something you can't prove</H>
      <div style={{position: 'absolute', left: 0, top: 220, width: 1920, height: 790, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -220, width: 1920, height: 2000, transform: `translateY(${-truck}px)`}}>
          <BorderLine x={BX} y0={240} y1={1720} />
          {/* the first lane: answer() calls across the border into other_crate */}
          <Lane x0={740} x1={1040} y={LY} />
          <Barrier x={BX} y={LY} />
          <CodeCard x={100} y={300} w={630} s={34} gut lines={[
            {t: 'pub fn answer() -> u32 {', m: 'c'}, {t: '    other_crate::oracle()', m: 'c'}, {t: '}', m: 'c'},
          ]} />
          <Illus x={110} y={500} t="for example" />
          {S.on('1.04s') ? (
            <At x={lerp(470, BX - 178, tok)} y={LY - 24} o={S.lin('1.04s', 6)}>
              <div style={{padding: '4px 14px', borderRadius: 999, background: rgba(C.blue, 0.22), border: `2.5px solid ${C.blue}`, ...txt(26, 700, C.blue, true)}}>oracle()</div>
            </At>
          ) : null}
          {/* other_crate, beyond the border */}
          <In at="1.80s" x={1040} y={290} w={640} h={300} from="right">
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px dashed ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.06)}} />
            <div style={{position: 'absolute', left: 22, top: 12, ...txt(28, 700, C.slate, true)}}>other_crate</div>
            <Fx x={30} y={70} w={580} h={210} effects={inFx && r > 0.05 ? [lensBlur({radius: r, samples: 128, irisShape: 'hexagon'})] : []} style={{filter: S.on('11.44s') ? `blur(${r * 0.42}px)` : undefined}}>
              {interior}
            </Fx>
          </In>
          <Illus x={1700} y={296} at="1.80s" />
          <In at="3.36s" x={1040} y={606} from="fade"><Tg c={C.slate}>built without Creusot</Tg></In>
          <In at="5.60s" x={1420} y={606} from="fade"><Tg c={C.slate}>no contract</Tg></In>
          {/* the entry form dropped on the barrier: requires(false) */}
          {S.on('12.52s') ? (
            <At x={BX - 160} y={lerp(350, 456, form)} o={clamp01(form * 2)}>
              <div style={{padding: '10px 18px', borderRadius: 10, background: '#2c2740', border: `3px solid ${C.violet}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
                <div style={{...txt(20, 800, C.violet), letterSpacing: 2, textTransform: 'uppercase'}}>entry form</div>
                <div style={{...txt(30, 700, C.text, true)}}>requires(<span style={{color: S.on('13.60s') ? C.red : C.violet}}>false</span>)</div>
              </div>
            </At>
          ) : null}
          {/* s1: the warning, and the goal no prover can meet */}
          <In at="s1" x={100} y={690} w={1440} from="fade">
            <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '14px 20px', ...txt(23, 500, C.text, true), whiteSpace: 'pre'}}>
              <span style={{color: C.amber, fontWeight: 700}}>warning</span><span style={{fontWeight: 700}}>: calling external function `oracle` with no contract will yield an impossible precondition</span>
            </div>
          </In>
          <Illus x={1560} y={706} at="s1" t="sketch" />
          <Booth x={1480} y={800} s={0.9} o={S.lin('16.64s', 8, -10)} tray={slipIn >= 1 && !S.on('18.16s') ? 1 : 0} />
          {S.on('16.64s') ? (
            <Slip x={S.on('18.16s') ? lerp(1200, 1060, slipBack) : lerp(BX - 140, 1260, slipIn)} y={S.on('18.16s') ? lerp(926, 940, slipBack) : lerp(540, 926, slipIn)} t="oracle requires false" s={22}
              o={S.on('18.16s') ? 1 : 1 - clamp01((slipIn - 0.9) * 10)} mark={S.on('18.16s') ? 'bad' : undefined} mp={S.ease('18.16s', 10, 6)} />
          ) : null}
          {/* s2: further down the border, three more shut barriers, and one with an orange edge */}
          {[...lanes, {y: 1590, k: '', t: ''}].map((l, i) => (
            <React.Fragment key={i}>
              <Lane x0={560} x1={1500} y={l.y} />
              <Barrier x={BX} y={l.y} kind={i === 3 && S.on('34.48s') ? 'outline' : 'shut'} glow={i === 3 ? S.lin('34.48s', 10) : 0} />
              <div style={{position: 'absolute', left: 640, top: l.y - 22, width: 44, height: 44, borderRadius: 22, background: rgba(C.blue, 0.25), border: `2.5px solid ${rgba(C.blue, 0.7)}`}} />
              {l.k ? <In at={l.k} x={BX + 70} y={l.y - 26} from="left"><Tg c={C.gold} s={30}>{l.t}</Tg></In> : null}
            </React.Fragment>
          ))}
          <Illus x={1540} y={1070} at="s2" />
        </div>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · Title: Taken on Trust
const STOPS = [
  {k: '4.04s', t: 'what it does'},
  {k: '6.40s', t: 'how a false contract spreads'},
  {k: '9.52s', t: 'narrower trust'},
  {k: '13.60s', t: 'keeping it small'},
];
const Visa: React.FC<{n: number; t: string; o?: number; dim?: boolean}> = ({n, t, o = 1, dim}) => (
  <div style={{position: 'absolute', left: 34, top: 40, right: 34, bottom: 40, opacity: o, border: `4px double ${dim ? rgba(C.orange, 0.5) : C.orange}`, borderRadius: 12, padding: '22px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
    <div style={{...txt(22, 800, dim ? '#8a7d64' : '#8f5236'), letterSpacing: 4, textTransform: 'uppercase'}}>visa · stop {n}</div>
    <div style={{...txt(44, 800, dim ? '#6d6556' : '#2a3550'), whiteSpace: 'normal', lineHeight: 1.12}}>{t}</div>
    <div style={{width: 74, height: 74, borderRadius: 37, border: `4px solid ${dim ? rgba(C.orange, 0.45) : C.orange}`, alignSelf: 'flex-end', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, dim ? rgba(C.orange, 0.5) : C.orange)}}>{n}</div>
  </div>
);

export const F02: React.FC = () => {
  const S = useS();
  const card = S.ease('0.96s', 30);
  const lift = S.sp('2.08s', 0, {damping: 13, stiffness: 120});
  const rise = S.ease('s1', 24);
  const bar = 1 - S.ease('s1', 16);
  const open = S.ease('s1', 26, 4);
  const PW = 500, PH = 440, SX = 860, PY = 400;
  const shift = -(PW / 2) * (1 - open);
  const turn = (i: number) => (i < 3 ? S.ease(STOPS[i + 1].k, 18) : 0);
  const reached = STOPS.map(s => S.on(s.k));
  return (
    <>
      {/* the barrier, the pass card and the title */}
      <At x={0} y={rise * 60} o={bar}>
        <BorderLine x={960} y0={560} y1={1000} />
        <Lane x0={560} x1={1360} y={780} h={110} />
        <Barrier x={960} y={780} h={110} kind="orange" open={lift * (S.on('2.08s') ? 1 : 0)} />
        <div style={{position: 'absolute', left: 990, top: 672, width: 70, height: 46, borderRadius: 8, background: '#2a2e37', border: `3px solid ${C.orange}`}}>
          <div style={{position: 'absolute', left: 10, right: 10, top: 18, height: 6, borderRadius: 3, background: '#0b0c10'}} />
        </div>
        {S.on('0.96s') && card < 1 ? (
          <At x={lerp(560, 960, card)} y={lerp(640, 666, card)} o={1 - clamp01((card - 0.92) * 12)} tr={`scale(${lerp(1, 0.6, clamp01((card - 0.75) / 0.25))})`} origin="left center">
            <div style={{padding: '8px 18px', borderRadius: 10, background: rgba(C.orange, 0.2), border: `3px solid ${C.orange}`, ...txt(32, 800, C.orange, true)}}>#[trusted]</div>
          </At>
        ) : null}
        <Illus x={1380} y={830} at="0.96s" />
      </At>
      {S.on('2.08s') ? (
        <At x={0} y={lerp(300, 120, rise)} w={1920} o={S.lin('2.08s', 12)} tr={`scale(${lerp(1, 0.72, rise)})`} origin="center top">
          <div style={{textAlign: 'center', ...txt(124, 800, C.text), lineHeight: 1.05}}>Taken on Trust</div>
          <div style={{textAlign: 'center', ...txt(46, 600, C.orange), marginTop: 18}}>Trusted code in Creusot</div>
        </At>
      ) : null}
      {/* s1: the passport, one visa page per stop */}
      {S.on('s1') ? (
        <At x={shift} y={0} o={S.lin('s1', 10)}>
          {/* left: inside of the cover, later the turned pages */}
          <div style={{position: 'absolute', left: SX - PW, top: PY, width: PW, height: PH}}>
            <Page side="l"><div style={{position: 'absolute', left: 0, right: 0, top: PH / 2 - 30, textAlign: 'center', ...txt(28, 700, '#8a7d64'), letterSpacing: 4, textTransform: 'uppercase', opacity: open}}>passport</div></Page>
          </div>
          {/* base page: stop 4 */}
          <div style={{position: 'absolute', left: SX, top: PY, width: PW, height: PH}}><Page>{reached[3] ? <Visa n={4} t={STOPS[3].t} o={S.lin('13.60s', 8)} /> : null}</Page></div>
          {[0, 1, 2].map(i => {
            const p = turn(i);
            return (
              <Leaf key={i} x={SX} y={PY} w={PW} h={PH} p={p} z={p > 0.5 ? 20 + i : 10 - i}
                front={<Page>{reached[i] ? <Visa n={i + 1} t={STOPS[i].t} o={S.lin(STOPS[i].k, 8)} /> : null}</Page>}
                back={<Page side="l"><Visa n={i + 1} t={STOPS[i].t} dim /></Page>} />
            );
          })}
          <Leaf x={SX} y={PY} w={PW} h={PH} p={open} z={open > 0.5 ? 15 : 40} front={<Cover><div style={{...txt(40, 800, C.gold), letterSpacing: 3}}>PASSPORT</div></Cover>} back={<Page side="l" />} />
          {/* tabs: one per stop, labelled */}
          {STOPS.map((s, i) => {
            const on = reached[i];
            const cur = on && (i === 3 || !reached[i + 1]);
            return (
              <div key={i} style={{position: 'absolute', left: SX + PW - 4, top: PY + 18 + i * 104, display: 'flex', alignItems: 'center', gap: 16, opacity: open}}>
                <div style={{width: 52, height: 84, borderRadius: '0 12px 12px 0', background: on ? (cur ? C.gold : C.orange) : '#cfc5ae', border: '2px solid #b9ad94', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, on ? C.bg : '#7d735f')}}>{i + 1}</div>
                <div style={{...txt(30, cur ? 800 : 600, on ? (cur ? C.gold : C.text) : C.dim), opacity: on ? S.lin(s.k, 8) : 0}}>{s.t}</div>
              </div>
            );
          })}
        </At>
      ) : null}
      <Illus x={100} y={960} at="s1" />
    </>
  );
};
