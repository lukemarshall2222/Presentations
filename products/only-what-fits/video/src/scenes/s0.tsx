// Scenes for section 0: Cold open
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tm, Badge, Cap, Crate, Mark, MF, txt, lerp, useFade, useTrack, tw, chx, CW} from '../motifs';

// ---------------------------------------------------------------- F01 A function that won't take a type
/** The Droste picture: a crate σ holding a crate σ → τ whose σ end is again a crate, and so on. */
const Nest: React.FC<{depth: number}> = ({depth}) => {
  if (depth <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 520}}>
      <Crate x={0} y={0} w={800} h={520} c="#b08a5a" label={undefined}>
        <div style={{position: 'absolute', left: 30, top: 16, ...txt(56, 700, C.lilac, true)}}>σ</div>
        {/* the inner crate σ → τ: its σ end is a crate (the next level) */}
        <div style={{position: 'absolute', left: 140, top: 110, width: 600, height: 340, border: `4px solid ${rgba(C.lilac, 0.8)}`, borderRadius: 10, background: rgba(C.lilac, 0.06)}}>
          <div style={{position: 'absolute', right: 26, top: 120, ...txt(64, 700, C.lilac, true)}}>→ τ</div>
          <div style={{position: 'absolute', left: 16, top: 50, width: 400, height: 260, transformOrigin: 'top left', transform: 'scale(0.5)'}}>
            <Nest depth={depth - 1} />
          </div>
        </div>
      </Crate>
    </div>
  );
};
// the inner σ crate sits at (140 + 4 + 16, 110 + 4 + 50) inside the outer, at scale 0.5
const NX = 160, NY = 164, NK = 0.5;

export const F01: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const s = 180, X0 = 960 - tw('xx', s) / 2, TY = 430;
  const x1 = X0 + chx(0, s), x2 = X0 + chx(1, s);
  // the hovering empty badge (on "Try"), then the two badges
  const hov = S.on('2.8s') && !S.on('badge') ? S.lin('2.8s', 10) : 0;
  const hx = 960 + Math.sin((S.f - S.at('2.8s')) / 9) * 110;
  const b1 = S.on('4.6s') ? S.sp('4.6s') : 0, b2 = S.on('9.0s') ? S.sp('9.0s') : 0;
  // the crate interlude
  const boxIn = S.on('17.6s') ? S.ease('17.6s', 14) : 0;
  const boxOut = S.on('crack') ? S.ease('crack', 8) : 0;
  const boxO = boxIn * (1 - boxOut);
  const termO = 1 - 0.85 * boxO;
  const phase = S.on('18.1s') ? ((S.f - S.at('18.1s')) / 34) : 0;
  const z = Math.pow(1 / NK, phase % 1);
  const lvl = Math.floor(phase);
  // the crack
  const crk = S.on('20.8s') ? S.ease('20.8s', 8) : 0;
  const fall = S.on('20.8s') ? S.ease('20.8s', 22, 8) : 0;
  const bo = 1 - fall;
  const crackC = (p: number) => p > 0 ? C.red : undefined;
  return (
    <>
      <H color={C.lilac}>A function that won't take a type</H>
      <div style={{position: 'absolute', inset: 0, opacity: termO}}>
        <Tm t="xx" s={s} x={X0} y={TY} w={600} />
        {hov > 0 ? <Badge t="" empty s={40} x={hx} y={330} anchor="c" o={hov} /> : null}
        {b1 > 0 ? (
          <>
            <Svg><line x1={760} y1={350} x2={x1} y2={TY + 30} stroke={rgba(C.lilac, 0.7 * bo)} strokeWidth={3} strokeDasharray="6 6" /></Svg>
            <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(0px, ${fall * 600}px) rotate(${-fall * 25}deg)`, transformOrigin: '760px 330px', opacity: bo}}>
              <Badge t="σ → τ" sock s={44} x={760} y={320 - (1 - b1) * 60} anchor="c" o={Math.min(1, b1 * 1.5)} crack={crk} c={crackC(crk)} />
            </div>
          </>
        ) : null}
        {b2 > 0 ? (
          <>
            <Svg><line x1={1170} y1={350} x2={x2} y2={TY + 30} stroke={rgba(C.lilac, 0.7 * bo)} strokeWidth={3} strokeDasharray="6 6" /></Svg>
            <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(0px, ${fall * 600}px) rotate(${fall * 25}deg)`, transformOrigin: '1170px 330px', opacity: bo}}>
              <Badge t="σ" plug s={44} x={1170} y={320 - (1 - b2) * 60} anchor="c" o={Math.min(1, b2 * 1.5)} crack={crk} c={crackC(crk)} />
            </div>
          </>
        ) : null}
        {/* the same x: a bracket under both */}
        {S.on('13.0s') ? (
          <Svg>
            <path d={`M${x1},${TY + 236} L${x1},${TY + 262} L${x2},${TY + 262} L${x2},${TY + 236}`} fill="none" stroke={C.dim} strokeWidth={4} strokeLinejoin="round" opacity={S.lin('13.0s', 12)} />
          </Svg>
        ) : null}
        <Cap x={960} w={400} center y={TY + 274} at="13.0s" c={C.dim} s={28}>the same x</Cap>
        {S.on('16.2s') ? <Tm t="σ → τ ≡ σ" s={54} x={960} y={TY + 330} anchor="c" ty show={S.lin('16.2s', 20) * 9 + 0.5} w={700} /> : null}
        <Cap x={960} w={400} center y={TY + 410} at="21.2s" c={C.red} s={36} wt={800}>no type</Cap>
      </div>
      {/* a crate that must contain itself: the camera falls through crate after crate */}
      {boxO > 0 ? (
        <div style={{position: 'absolute', left: 560, top: 250, width: 800, height: 520, overflow: 'hidden', borderRadius: 14, opacity: boxO, background: C.bg, border: `2px solid ${rgba(C.lilac, 0.4)}`}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 520, transformOrigin: `${NX / (1 - NK)}px ${NY / (1 - NK)}px`, transform: `scale(${z * (0.6 + 0.4 * boxIn)})`}}>
            <Nest depth={5} />
          </div>
          {S.on('19.4s') ? <div style={{position: 'absolute', right: 18, bottom: 14, ...txt(30, 700, C.lilac), background: C.bg, padding: '2px 10px', borderRadius: 8, opacity: S.lin('19.4s', 10)}}>forever</div> : null}
        </div>
      ) : null}
      {boxO > 0 ? <div style={{opacity: boxO}}><Illus x={560} y={784} /></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 The promise
const DOCK = 820;
export const F02: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const track = useTrack();
  // the dock and its crates
  const bad = [
    {t: 'xx', tag: 'eats itself', at: '3.9s', x: 110},
    {t: 'Ω', tag: 'never finishes', at: '5.4s', x: 300},
    {t: 'Y', tag: 'a fixed point for everything', at: '7.0s', x: 490},
  ];
  const gx = 1010; // the gauge
  const gauge = S.on('sieve') ? S.ease('9.7s', 24) : 0;
  // the red crates catch on the frame, tip and slide off the dock edge (about 14.2 s to 15 s)
  const tip = S.on('14.2s') ? S.ease('14.2s', 24) : 0;
  // the two plain crates pass the gauge on "through"
  const pass = S.on('15.7s') ? S.ease('15.7s', 26) : 0;
  const pass2 = S.on('15.7s') ? S.ease('15.7s', 26, 8) : 0;
  const good = [
    {t0: 'λx. x', t1: 'λx : α. x', b: 'α → α', x0: 750, x1: 1150, w: 290, p: pass},
    {t0: 'λxy. x', t1: 'λx : A. λy : B. x', b: 'A → B → A', x0: 1080 - 290 - 40 + 10, x1: 1480, w: 360, p: pass2},
  ];
  good[1].x0 = 750 + 0; // both start left of the gauge, side by side
  const flip = S.on('flip') ? S.ease('flip', 22) : 0;
  const turn = S.on('22.0s') ? S.ease('22.0s', 20) : 0;
  const settle = S.on('24.2s') ? S.sp('24.2s', 0, {damping: 9}) : 0;
  const dockO = 1 - 0.75 * flip;
  return (
    <>
      <H color={C.lilac}>The promise</H>
      <div style={{position: 'absolute', inset: 0, opacity: dockO}}>
        <Svg>
          <rect x={90} y={DOCK} width={1740} height={14} rx={4} fill={rgba(C.slate, 0.35)} />
          {Array.from({length: 18}).map((_, i) => <line key={i} x1={110 + i * 98} y1={DOCK + 14} x2={110 + i * 98} y2={DOCK + 60} stroke={rgba(C.slate, 0.25)} strokeWidth={6} />)}
        </Svg>
        {bad.map((b, i) => {
          if (!S.on(b.at)) return null;
          const a = S.sp(b.at);
          const tp = clampTip(tip, i);
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `translate(${tp * 90}px, ${tp * tp * 380 - (1 - a) * 80}px) rotate(${tp * 40}deg)`, transformOrigin: `${b.x + 180}px ${DOCK}px`, opacity: Math.min(1, a * 1.5) * (1 - clampTip(tip, i, 0.7))}}>
              <Crate x={b.x} y={DOCK - 150} w={170} h={150} label={b.t} s={54} />
              <div style={{position: 'absolute', left: b.x + 85, top: DOCK - 162, transform: 'translate(-50%, -100%)', padding: '6px 14px', borderRadius: 10, background: rgba(C.red, 0.18), border: `2.5px solid ${C.red}`, ...txt(24, 700, C.red), whiteSpace: i === 2 ? 'normal' : 'nowrap', width: i === 2 ? 190 : undefined, textAlign: 'center'}}>{b.tag}</div>
            </div>
          );
        })}
        {good.map((g, i) => {
          const x0 = i === 0 ? 690 : 840;
          const cx = lerp(x0, g.x1, g.p);
          const crateW = lerp(130, g.w, g.p);
          return (
            <div key={'g' + i} style={{opacity: S.lin('3.0s', 10)}}>
              <Crate x={cx} y={DOCK - 150} w={crateW} h={150} label={g.p > 0.5 ? g.t1 : g.t0} s={g.p > 0.5 ? 28 : 30} c="#8f8a80" />
              {g.p > 0.85 ? (
                <div style={{opacity: (g.p - 0.85) / 0.15}}>
                  <Badge t={g.b} s={30} x={cx + crateW / 2} y={DOCK - 196} anchor="c" o={i === 1 ? 1 - flip : 1} />
                </div>
              ) : null}
            </div>
          );
        })}
        <Mark x={1150 + 290 + 8} y={DOCK - 196} at="17.4s" s={40} />
        <Mark x={1480 + 360 - 10} y={DOCK - 250} at="17.4s" s={40} />
        {/* the loading gauge: a lilac frame cut to the outline of a badge, with three crossbars */}
        {gauge > 0 ? (
          <div style={{position: 'absolute', left: gx, top: DOCK - 400 - (1 - gauge) * 500, width: 110, height: 400, opacity: Math.min(1, gauge * 2)}}>
            <div style={{position: 'absolute', inset: 0, border: `6px solid ${C.lilac}`, borderBottom: 'none', borderRadius: '50px 50px 0 0'}} />
            {[C.paper, C.amber, C.blue].map((c, i) => {
              const k = ['11.6s', '12.05s', '12.5s'][i];
              const lit = S.on(k) ? S.ease(k, 8) : 0;
              return <div key={i} style={{position: 'absolute', left: 6, right: 6, top: 60 + i * 26, height: 12, borderRadius: 6, background: lit > 0 ? c : rgba(C.lilac, 0.3), boxShadow: lit > 0 ? `0 0 ${18 * lit}px ${c}` : undefined}} />;
            })}
          </div>
        ) : null}
        <Cap x={gx + 55} w={300} center y={DOCK + 74} at="9.7s" c={C.lilac} s={26}>a type, and three rules</Cap>
        <Illus x={100} y={DOCK + 120} at="3.9s" />
      </div>
      {/* the badge lifts and turns over: a type, a theorem */}
      {flip > 0 ? (
        <div style={{position: 'absolute', left: lerp(1660, 960, flip) - 330, top: lerp(DOCK - 220, 470, flip) - 130 + -settle * 0, width: 660, height: 260, perspective: 1400, transform: `scale(${lerp(0.5, 1, flip)})`}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${turn * 180 + (settle > 0 ? (1 - settle) * -14 : 0)}deg)`}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 130, border: `5px solid ${C.lilac}`, background: `linear-gradient(${rgba(C.lilac, 0.16)}, ${rgba(C.lilac, 0.16)}), ${C.bg}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <Tm t="A → B → A" s={80} ty w={700} />
              <div style={{...txt(32, 700, C.lilac), marginTop: 10}}>a type</div>
            </div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)', borderRadius: 130, border: `5px solid ${C.gold}`, background: `linear-gradient(${rgba(C.gold, 0.16)}, ${rgba(C.gold, 0.16)}), ${C.bg}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <Tm t="A ⇒ B ⇒ A" s={80} gold w={700} />
              <div style={{...txt(32, 700, C.gold), marginTop: 10}}>a theorem</div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
/** Staggered tip progress for crate i. */
const clampTip = (t: number, i: number, from = 0) => {
  const v = Math.max(0, Math.min(1, (t * 1.6 - i * 0.25 - from) / (1 - from)));
  return v;
};
void MF; void CW;
