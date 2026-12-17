// Scenes for section 6: Three questions, and terms as proofs
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {tint} from '@remotion/effects/tint';
import {C, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tm, Cap, Badge, Flags, Mark, Lab, Rail, ShapeG, Wire, txt, lerp, useFade, useShake, tw, chx, CW, ix} from '../motifs';

// ---------------------------------------------------------------- F20 Three questions
export const F20: React.FC = () => {
  const S = useS();
  const PX = 520, PY = 300, SW = 260, GAP = 40;
  const sx = (i: number) => PX + 30 + i * (SW + GAP);
  const outl = S.on('2.5s') ? S.lin('2.5s', 12) : 0;
  // which plugs are out, by phase
  const q1 = S.on('3.9s') && !S.on('7.4s');
  const q3 = S.on('10.2s');
  const pulled = (i: number) => {
    if (q1) return i !== 1 ? S.ease('3.9s', 12) : 0;
    if (q3) return i === 1 ? S.ease('10.2s', 12) : 0;
    if (S.on('7.4s')) return 1 - S.ease('7.4s', 12) > 0 && (i !== 1) ? 1 - S.ease('7.4s', 12) : 0;
    return 0;
  };
  const plugs = [{t: 'Γ', c: C.slate, n: 'context'}, {t: 'M', c: C.paper, n: 'term'}, {t: 'σ', c: C.lilac, n: 'type'}];
  const probe = S.on('8.5s') ? S.ease('8.5s', 12) * (1 - (S.on('find') ? S.lin('find', 8) : 0)) : 0;
  const richer = S.on('19.0s') ? S.lin('19.0s', 16) : 0;
  const rows = [
    {t: '? ⊢ M : ?', n: 'well-typedness', at: '3.9s'},
    {t: 'Γ ⊢ M : σ', n: 'type checking', at: '8.5s'},
    {t: 'Γ ⊢ ? : σ', n: 'term finding', at: '10.2s'},
  ];
  const PW = 3 * SW + 2 * GAP + 60;
  return (
    <>
      <H color={C.text}>Three questions</H>
      {/* a faint second plate behind: richer systems */}
      {richer > 0 ? (
        <div style={{position: 'absolute', left: PX + 90, top: PY - 40, width: PW, height: 220, borderRadius: 22, border: `3px dashed ${rgba(C.dim, 0.5)}`, opacity: richer * 0.8}}>
          <div style={{position: 'absolute', right: 20, top: -44, ...txt(26, 700, C.dim)}}>richer systems</div>
          <div style={{position: 'absolute', right: 30, top: 50, width: 60, height: 60, borderRadius: 30, border: `3px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.amber, true)}}>?</div>
        </div>
      ) : null}
      {/* the three-gang wall plate */}
      <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: 220, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${C.line}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
      {plugs.map((p, i) => {
        const out = pulled(i);
        return (
          <div key={i}>
            <div style={{position: 'absolute', left: sx(i), top: PY + 30, width: SW, height: 160, borderRadius: 16, background: '#0e1014', border: `3px solid ${rgba(p.c, 0.3 + 0.7 * outl)}`}} />
            <div style={{position: 'absolute', left: sx(i) + SW / 2 - 20, top: PY + 80, ...txt(56, 800, C.amber, true), opacity: out}}>?</div>
            <div style={{position: 'absolute', left: sx(i) + 20, top: PY + 44 - out * 150, width: SW - 40, height: 132, borderRadius: 14, background: rgba(p.c, 0.22), border: `3px solid ${p.c}`, opacity: 1 - out,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <Tm t={p.t} s={56} ty={i === 2} w={700} />
              <div style={txt(24, 700, p.c)}>{p.n}</div>
            </div>
            <Mark x={sx(i) + SW - 10} y={PY + 30} at="16.4s" s={40} />
          </div>
        );
      })}
      <Tm t="⊢" s={48} x={sx(1) - 34} y={PY + 82} c={C.dim} />
      <Tm t=":" s={48} x={sx(2) - 30} y={PY + 82} c={C.dim} />
      {/* a tester probe touches the plate */}
      {probe > 0 ? (
        <Svg>
          <g transform={`translate(${PX + PW + 120 - probe * 90}, ${PY + 110})`} opacity={probe}>
            <rect x={0} y={-14} width={140} height={28} rx={10} fill={C.amber} />
            <line x1={-40} y1={0} x2={0} y2={0} stroke={C.text} strokeWidth={6} />
          </g>
        </Svg>
      ) : null}
      {rows.map((r, i) => S.on(r.at) ? (
        <div key={i} style={{position: 'absolute', left: PX, top: 610 + i * 80, display: 'flex', alignItems: 'center', gap: 30, opacity: S.lin(r.at, 10)}}>
          <Tm t={r.t} s={40} />
          <span style={txt(32, 700, C.text)}>{r.n}</span>
          {i === 0 ? <span style={{...txt(26, 500, C.dim), opacity: S.lin('5.0s', 10)}}>(with Γ given: type assignment)</span> : null}
        </div>
      ) : null)}
      <Cap x={PX} y={870} at="16.4s" s={30} c={C.green} wt={700}>decidable in λ→</Cap>
      <Cap x={PX + 400} y={870} at="19.0s" s={30} c={C.amber} wt={700}>richer systems: often undecidable</Cap>
      <Illus x={1600} y={960} at="19.0s" />
    </>
  );
};

// ---------------------------------------------------------------- F21 Finding a type, goal by goal
export const F21: React.FC = () => {
  const S = useS();
  const s = 34, LH = 84, Y0 = 280, X = 300;
  const hoist = (k: string) => S.on(k) ? S.ease(k, 24) : 0;
  const lam = S.on('7.6s') ? S.lin('7.6s', 8) : 0;
  const goal2 = S.on('13.4s');
  const goal3 = S.on('15.4s');
  const split = S.on('19.2s');
  const ans = S.on('23.4s');
  const d1 = S.on('25.7s'), d2 = S.on('25.7s', 12), d3 = S.on('26.8s');
  const f = (k: string, d = 0) => S.on(k, d) ? S.lin(k, 10, d) : 0;
  return (
    <>
      <H color={C.text}>Finding a type, goal by goal</H>
      <Flags x={X} y={Y0} s={s} lh={LH} ind={60}
        flags={[
          {t: 'y : α → β', row: 0, end: 5, d: 0, at: '11.5s', hoist: hoist('11.5s')},
          {t: 'z : α', row: 1, end: 4, d: 1, at: '15.4s', hoist: hoist('15.4s')},
        ]}
        lines={[
          {t: ans ? 'y : α → β' : 'y : ?₁', row: 2, d: 2, at: '19.2s', hl: ans ? [] : [[4, 6, C.amber]]},
          {t: d1 ? 'yz : β' : 'yz : ?', row: 3, d: 2, at: '15.4s', hl: d1 ? [] : [[5, 6, C.amber]]},
          {t: d2 ? 'λz : α. yz : α → β' : 'λz : α. yz : ?', row: 4, d: 1, at: '13.4s', hl: d2 ? [] : [[13, 14, C.amber]]},
          {t: d3 ? 'λy : α → β. λz : α. yz : (α → β) → α → β' : 'λy : α → β. λz : α. yz : ?', row: 5, d: 0, hl: d3 ? [] : [[25, 26, C.amber]]},
        ]} />
      {split ? <Tm t={ans ? 'z : α' : 'z : ?₂'} s={s} x={X + 120 + 22 + 8 + 300} y={Y0 + 2 * LH + 6} o={f('19.2s')} hl={ans ? [] : [[4, 6, C.amber]]} /> : null}
      {/* the outer λ lights */}
      {lam > 0 && !S.on('abst2') ? <div style={{position: 'absolute', left: X + 22, top: Y0 + 5 * LH, width: 3 * CW * s + 16, height: s * 1.3 + 12, borderRadius: 8, background: rgba(C.blue, 0.25 * lam), border: `2px solid ${rgba(C.blue, lam)}`}} /> : null}
      {/* work upward */}
      {S.on('5.8s') ? <Svg><Arrow x1={X - 60} y1={Y0 + 5 * LH + 30} x2={X - 60} y2={Y0 + 40} at="5.8s" dur={20} color={C.amber} w={4} dash /></Svg> : null}
      <Cap x={X - 270} y={Y0 + 2 * LH} at="5.8s" s={28} c={C.amber} wt={700}>work upward</Cap>
      <Cap x={1240} y={Y0 + 3 * LH} at="19.2s" s={28} c={C.dim} out="23.4s">(appl) splits the goal in two</Cap>
      <Cap x={1240} y={Y0 + 2 * LH} at="23.4s" s={28} c={C.dim} out="25.7s">answered from the flags</Cap>
      <Mark x={1400} y={Y0 + 5 * LH + 26} at="26.8s" s={48} />
      <Cap x={1240} y={Y0 + 6 * LH} at="26.8s" s={30} c={C.green} wt={700}>a derivation</Cap>
      <Illus x={1600} y={960} at="11.5s" />
      {goal2 && goal3 ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- F22 The broken twin
export const F22: React.FC = () => {
  const S = useS();
  const shake = useShake();
  const s = 34, LH = 84, Y0 = 280, X = 300;
  const flip = S.on('0.8s') ? S.lin('0.8s', 66) : 0; // the split-flap, landing on "beta"
  const flipping = flip > 0 && flip < 1;
  const landed = S.on('3.0s');
  const fast = (k: string) => S.on(k) ? S.ease(k, 10) : 0;
  const goalT = landed ? 'λy : α → β. λz : β. yz : ?' : 'λy : α → β. λz : α. yz : ?';
  const ai = ix(goalT, 'λz') + 5;
  const no = S.on('12.6s') ? S.lin('12.6s', 10) : 0;
  const push = S.on('10.4s') ? S.ease('10.4s', 8) : 0;
  const jx = shake('10.7s', 12, 18);
  const BY = 760;
  const grey = no > 0 ? C.dim : undefined;
  return (
    <>
      <H color={C.red}>The broken twin</H>
      {S.on('search') ? (
        <Flags x={X} y={Y0} s={s} lh={LH} ind={60} o={1 - 0.5 * no}
          flags={[
            {t: 'y : α → β', row: 0, end: 5, d: 0, at: '4.6s', hoist: fast('4.6s')},
            {t: 'z : β', row: 1, end: 4, d: 1, at: '4.6s', hoist: fast('4.6s')},
          ]}
          lines={[
            {t: 'y : ?₁', row: 2, d: 2, at: '5.0s', c: grey},
            {t: 'z : ?₂', row: 2, d: 5.5, at: '5.0s', c: grey},
            {t: 'yz : ?', row: 3, d: 2, at: '4.8s', c: grey},
            {t: 'λz : β. yz : ?', row: 4, d: 1, at: '4.7s', c: grey},
          ]} />
      ) : null}
      {/* the goal at the foot, with its split-flap letter */}
      <Tm t={goalT} s={s} x={X + 22 + 8} y={Y0 + 5 * LH + 6} hide={flipping ? [[ai, ai + 1]] : []} hl={no > 0 ? [[25, 26, C.red]] : []} />
      {flipping ? (
        <div style={{position: 'absolute', left: X + 30 + ai * CW * s - 6, top: Y0 + 5 * LH, width: CW * s + 12, height: s * 1.4, borderRadius: 6, background: C.panel2, border: `2px solid ${C.line}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 6, top: 4, transform: `scaleY(${Math.cos(flip * Math.PI * 6)})`}}><Tm t={['α', 'γ', 'δ', 'β'][Math.floor(flip * 6) % 4]} s={s} ty /></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: s * 0.7, height: 2, background: C.bg}} />
        </div>
      ) : null}
      {landed ? <Svg><ShapeG k="tri" x={X + 30 + chx(ai, s)} y={Y0 + 5 * LH + 6 + s * 1.7} r={10} fill={rgba(C.lilac, 0.4)} /></Svg> : null}
      {/* the plug test jams */}
      {S.on('7.2s') ? (
        <div style={{position: 'absolute', left: 1000, top: BY - 300, opacity: S.lin('7.2s', 10)}}>
          <div style={{position: 'absolute', left: 0, top: -90, ...txt(28, 600, C.dim), whiteSpace: 'nowrap'}}>at the application</div>
          <Tm t="y" s={44} x={0} y={0} />
          <Badge t="α → β" sock s={36} x={50} y={28} glow={S.on('7.2s') ? Math.max(0, 1 - S.lin('7.2s', 30)) : 0} c={no > 0 ? C.red : undefined} />
          {S.on('9.3s') ? <>
            <Tm t="z" s={44} x={0} y={110} o={S.lin('9.3s', 8)} />
            <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${lerp(0, -60, push) + jx}px, ${lerp(0, -82, push)}px)`}}>
              <Badge t="β" plug s={36} x={110} y={138} o={S.lin('9.3s', 8)} c={S.on('10.7s') ? C.red : undefined} />
            </div>
          </> : null}
          <Cap x={300} y={130} at="10.4s" s={30} c={C.red} wt={700}>the plug won't fit</Cap>
        </div>
      ) : null}
      <Cap x={1000} y={BY - 40} at="7.2s" s={26} c={C.dim}>y wants an α (circle); z is a β (triangle)</Cap>
      <Cap x={X + 30 + chx(ai, s) + 70} y={Y0 + 5 * LH + 62} at="12.6s" s={34} c={C.red} wt={800}>no type</Cap>
      <Illus x={1600} y={960} at="0.8s" />
    </>
  );
};

// ---------------------------------------------------------------- F23 Type checking
export const F23: React.FC = () => {
  const S = useS();
  const s = 28;
  const J = 'x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β';
  const JX = 960 - tw(J, s) / 2, JY = 820;
  const sp = S.on('5.8s') ? S.ease('5.8s', 16) : 0;
  const FX = 360, AX = 1240, GY = 620;
  const tagO = S.on('7.4s') ? S.lin('7.4s', 10) : 0;
  const swing = S.on('9.6s') ? Math.sin(S.lin('9.6s', 30) * Math.PI * 2) * 12 * (1 - S.lin('9.6s', 30)) : 0;
  const cut = S.on('25.0s') ? S.ease('25.0s', 20) : 0;
  const argB = S.on('14.5s');
  const funB = S.on('17.8s') ? S.ease('17.8s', 12) : 0;
  const glow = S.on('20.2s') ? Math.min(1, S.lin('20.2s', 8)) : 0;
  const slide = S.on('21.7s') ? S.ease('21.7s', 40) : 0;
  const seat = S.on('23.6s') ? S.sp('23.6s', 0, {damping: 9}) : 0;
  const ok = S.on('25.0s') ? S.lin('25.0s', 10) : 0;
  const fT = 'λz : β. λu : γ. z', aT = 'yx';
  const fW = tw(fT, 34);
  const sockX = FX + fW + 90;
  return (
    <>
      <H color={C.text}>Type checking</H>
      {/* flags x and y */}
      <Flags x={140} y={270} s={28} lh={66} ind={50}
        flags={[{t: 'x : α → α', row: 0, end: 7.2, d: 0}, {t: 'y : (α → α) → β', row: 1, end: 7.2, d: 1}]} lines={[]} />
      <div style={{position: 'absolute', left: JX - 16, top: JY - 12, width: tw(J, s) + 32, height: s * 1.2 + 24, borderRadius: 12, border: `3px solid ${ok > 0 ? C.green : C.line}`, background: rgba(C.green, 0.12 * ok)}} />
      <Tm t={J} s={s} x={JX} y={JY} />
      <Mark x={JX + tw(J, s) + 60} y={JY + 18} at="25.0s" s={48} />
      {/* the split */}
      {sp > 0 ? (
        <div style={{opacity: sp}}>
          <Svg>
            <line x1={960} y1={JY - 16} x2={FX + 160} y2={GY + 60} stroke={C.dim} strokeWidth={3} opacity={sp} />
            <line x1={960} y1={JY - 16} x2={AX + 40} y2={GY + 60} stroke={C.dim} strokeWidth={3} opacity={sp} />
          </Svg>
          <Tm t={fT} s={34} x={FX} y={GY} />
          <Lab x={FX} y={GY + 60} s={22}>function</Lab>
          <Tm t={aT} s={34} x={AX} y={GY} />
          <Lab x={AX} y={GY + 60} s={22}>argument</Lab>
        </div>
      ) : null}
      {/* the owed-match tag, tied by a string between the goals */}
      {tagO > 0 ? (
        <div style={{opacity: tagO * (1 - cut)}}>
          <Svg>
            <path d={`M${sockX + 120},${GY + 20} Q${900},${GY + 120} ${AX - 20},${GY + 20}`} fill="none" stroke={C.amber} strokeWidth={2.5} strokeDasharray={cut > 0 ? '12 6' : undefined} />
          </Svg>
          <div style={{position: 'absolute', left: 870, top: GY + 80 + cut * 300, transformOrigin: '50% 0', transform: `rotate(${swing + cut * 40}deg)`}}>
            <div style={{width: 2, height: 20, background: C.amber, marginLeft: 49}} />
            <div style={{width: 100, padding: '6px 0', textAlign: 'center', borderRadius: 10, background: rgba(C.amber, 0.25), border: `2.5px solid ${C.amber}`, ...txt(30, 800, C.amber, true)}}>(?)</div>
          </div>
        </div>
      ) : null}
      <Cap x={880} y={GY - 66} at="9.6s" out="25.0s" s={26} c={C.amber}>types must match</Cap>
      {/* the argument's badge, from the flags */}
      {S.on('12.5s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${lerp(0, sockX - 40 - (AX + 80), slide)}px, ${seat > 0 ? (1 - seat) * 6 : 0}px)`}}>
          <Badge t={argB ? 'β' : '…'} plug s={34} x={AX + 80} y={GY + 24} o={S.lin('12.5s', 10) * (1 - Math.min(1, seat))} />
        </div>
      ) : null}
      {/* the function's own flags, and its badge */}
      {S.on('16.5s') ? (
        <div style={{position: 'absolute', left: FX, top: GY - 150, display: 'flex', gap: 20}}>
          <div style={{opacity: S.lin('16.5s', 8), transform: `translateY(${(1 - S.ease('16.5s', 12)) * 40}px)`, padding: '4px 14px', borderRadius: 8, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.12)}}><Tm t="z : β" s={28} /></div>
          {S.on('17.2s') ? <div style={{opacity: S.lin('17.2s', 8), transform: `translateY(${(1 - S.ease('17.2s', 12)) * 40}px)`, padding: '4px 14px', borderRadius: 8, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.12)}}><Tm t="u : γ" s={28} /></div> : null}
        </div>
      ) : null}
      {funB > 0 ? <Badge t="β → γ → β" sock s={34} x={sockX - 40} y={GY + 24} o={funB} glow={Math.max(glow * (1 - seat), ok)} c={ok > 0 ? C.green : undefined} /> : null}
      <Illus x={1600} y={960} at="7.4s" />
    </>
  );
};

// ---------------------------------------------------------------- F24 Term finding
const Scheme: React.FC<{foot: string; mid: string; down: string; c1: string; c2: string}> = ({foot, mid, down, c1, c2}) => (
  <div style={{position: 'relative', width: 620, height: 500, borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`}}>
    <div style={{position: 'absolute', left: 210, top: 380, width: 200, height: 70, borderRadius: 12, border: `3px solid ${c1}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, c1)}}>{foot}</div>
    {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 60 + i * 320, top: 110, width: 180, height: 64, borderRadius: 12, border: `3px solid ${rgba(c1, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 600, c1)}}>{mid}</div>)}
    <svg width={620} height={500} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={290} y1={376} x2={160} y2={180} stroke={C.dim} strokeWidth={4} /><polygon points="160,178 168,200 150,196" fill={C.dim} />
      <line x1={330} y1={376} x2={460} y2={180} stroke={C.dim} strokeWidth={4} /><polygon points="460,178 452,200 470,196" fill={C.dim} />
    </svg>
    {[0, 1].map(i => <div key={'b' + i} style={{position: 'absolute', left: 120 + i * 280, top: 250, padding: '4px 12px', borderRadius: 16, border: `2.5px solid ${c2}`, background: rgba(c2, 0.15), ...txt(24, 700, c2)}}>{down}</div>)}
  </div>
);
export const F24: React.FC = () => {
  const S = useS();
  const s = 36, LH = 90, Y0 = 290, X = 300;
  const hoist = (k: string) => S.on(k) ? S.ease(k, 18) : 0;
  const found = S.on('18.4s') ? S.ease('18.4s', 16) : 0;
  const b1 = S.on('21.8s'), b2 = S.on('24.3s');
  const cmp = S.on('27.9s') ? S.ease('27.9s', 16) : 0;
  // invert: up on "finding", eased off by "terms" (about 2.5 s)
  const inv = S.on('31.4s') ? Math.min(S.lin('31.4s', 10), 1 - (S.on('33.9s') ? S.lin('33.9s', 14) : 0)) : 0;
  const copy = S.on('31.4s') ? S.ease('31.4s', 16) : 0;
  const swapped = S.on('32.4s');
  const settled = S.on('33.9s');
  const arrowLit = S.on('4.8s') ? Math.min(1, S.lin('4.8s', 8)) : 0;
  return (
    <>
      <H color={C.text}>Term finding</H>
      <div style={{opacity: 1 - cmp}}>
        <Flags x={X} y={Y0} s={s} lh={LH} ind={64}
          flags={[
            {t: 'x : A', row: 0, end: 4, d: 0, at: '8.0s', hoist: hoist('8.0s')},
            {t: 'y : B', row: 1, end: 3, d: 1, at: '14.4s', hoist: hoist('14.4s')},
          ]}
          lines={[
            {t: found > 0.95 ? 'x : A' : '? : A', row: 2, d: 2, at: '17.2s', hl: found > 0.95 ? [] : [[0, 1, C.amber]]},
            {t: b1 ? 'λy : B. x : B → A' : '? : B → A', row: 3, d: 1, at: '11.3s', hl: b1 ? [] : [[0, 1, C.amber]]},
          ]} />
        <Tm t={b2 ? '⊢ λx : A. λy : B. x : A → B → A' : '⊢ ? : A → B → A'} s={s} x={X + 30} y={Y0 + 4 * LH + 6} hl={b2 ? [] : [[2, 3, C.amber], ...(arrowLit > 0 && !S.on('8.0s') ? [[8, 9, C.text]] as [number, number, string][] : [])]} show={b2 ? 11 + S.lin('24.3s', 50) * 21 + 0.5 : undefined} />
        {found > 0 && found < 1 ? <Tm t="x" s={s} x={lerp(X + 30 + 12 + 22, X + 2 * 64 + 30, found)} y={lerp(Y0 + 10, Y0 + 2 * LH + 6, found)} c={C.text} w={800} /> : null}
        <Cap x={X + 760} y={Y0 + 2 * LH + 6} at="18.4s" s={28} c={C.green} out="27.9s">x is right there</Cap>
        <Cap x={X + 760} y={Y0 + 10} at="8.0s" s={28} c={C.dim} out="12.88s">an arrow: try (abst), assume an A</Cap>
        <Cap x={X + 760} y={Y0 + LH + 10} at="14.4s" s={28} c={C.dim} out="18.4s">another arrow: assume a B</Cap>
      </div>
      {/* finding is checking's photographic negative */}
      {cmp > 0 ? (
        <div style={{opacity: cmp}}>
          <Lab x={200} y={300} c={C.text} s={28}>checking</Lab>
          <div style={{position: 'absolute', left: 200, top: 350}}>
            <Scheme foot="term" mid="pieces" down="types ↓" c1={C.paper} c2={C.lilac} />
          </div>
          {copy > 0 ? <>
            <Lab x={lerp(200, 1100, copy)} y={300} c={C.text} s={28}>finding</Lab>
            <Fx x={lerp(200, 1100, copy)} y={350} w={620} h={500} effects={inv > 0.001 ? [invert({amount: inv})] : []}>
              {settled ? <Scheme foot="type" mid="simpler types" down="terms ↓" c1={C.lilac} c2={C.paper} />
                : swapped ? <Scheme foot="type" mid="pieces" down="terms ↓" c1={C.paper} c2={C.lilac} />
                  : <Scheme foot="term" mid="pieces" down="types ↓" c1={C.paper} c2={C.lilac} />}
            </Fx>
          </> : null}
        </div>
      ) : null}
      <Cap x={960} w={1600} center y={900} at="33.9s" s={30} c={C.text}>checking: from a term, work out types. finding: from a type, work out terms</Cap>
      <Illus x={1600} y={960} at="31.4s" />
    </>
  );
};

// ---------------------------------------------------------------- F25 Propositions as types
export const F25: React.FC = () => {
  const S = useS();
  const s = 36, LH = 92, X = 30, Y = 30;
  // the gold gel: on "logic", held through the two "Assume" lines, lifted by about 6.5 s
  const gel = S.on('1.6s') ? Math.min(S.lin('1.6s', 12), 1 - (S.on('5.9s') ? S.lin('5.9s', 18) : 0)) : 0;
  const wind = S.on('28.4s') ? S.ease('28.4s', 20) : 0;
  const unwind = S.on('30.7s') ? S.ease('30.7s', 30) : 0;
  const k = 1 - wind * (1 - unwind); // 1 = spread out, 0 = wound into the term
  const capO = 1 - (S.on('27.36s') ? S.lin('27.36s', 10) : 0);
  const FX0 = 120, FY0 = 250;
  const rootY = FY0 + Y + 4 * LH + 6;
  const caps = [
    {t: '(a) assume x proves A', at: '2.6s', row: 0},
    {t: '(b) assume y proves B', at: '5.2s', row: 1},
    {t: '(1) x still proves A', at: '9.2s', row: 2},
    {t: '(2) λy : B. x turns proofs of B into proofs of A', at: '13.1s', row: 3},
    {t: '(3) λx : A. λy : B. x proves A ⇒ B ⇒ A', at: '19.4s', row: 4},
  ];
  return (
    <>
      <H color={C.gold}>Propositions as types</H>
      <Fx x={FX0} y={FY0} w={900} h={520} effects={gel > 0.001 ? [tint({color: '#e8c35a', amount: 0.6 * gel})] : []}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 900, height: 520, transformOrigin: `0 ${Y + 4 * LH}px`, transform: `scaleY(${k})`, opacity: 0.2 + 0.8 * k}}>
          <Flags x={X} y={Y} s={s} lh={LH} ind={64}
            flags={[{t: 'x : A', row: 0, end: 4, d: 0}, {t: 'y : B', row: 1, end: 3, d: 1}]}
            lines={[{t: 'x : A', row: 2, d: 2}, {t: 'λy : B. x : B → A', row: 3, d: 1}]} />
        </div>
        <Tm t="λx : A. λy : B. x : A → B → A" s={s} x={X + 30} y={Y + 4 * LH + 6} />
      </Fx>
      {caps.map(c => S.on(c.at) ? (
        <div key={c.at} style={{position: 'absolute', left: 1020, top: FY0 + Y + c.row * LH + 10, opacity: S.lin(c.at, 10) * capO}}>
          {c.row === 3 || c.row === 4 ? <Tm t={c.t} s={26} gold /> : <span style={txt(30, 600, C.gold)}>{c.t}</span>}
        </div>
      ) : null)}
      {S.on('17.7s') ? <Tm t="B ⇒ A" s={30} gold x={FX0 + X + 64 + 30 + tw('λy : B. x : B → A', s) + 30} y={FY0 + Y + 3 * LH + 10} o={S.lin('17.7s', 10) * capO} /> : null}
      {/* proposition, proof */}
      <Cap x={FX0 + X + 30 + 19 * CW * s} y={rootY + 60} at="23.5s" s={28} c={C.gold} wt={700}>proposition</Cap>
      <Cap x={FX0 + X + 30 + 3 * CW * s} y={rootY + 60} at="25.5s" s={28} c={C.gold} wt={700}>proof</Cap>
      <Cap x={1020} y={FY0 + Y + 5 * LH + 70} at="25.5s" s={30} c={C.text} out="27.36s">propositions as types, proofs as terms</Cap>
      <Cap x={1020} y={FY0 + Y + 2 * LH} at="28.4s" s={28} c={C.dim}>the term is the proof:</Cap>
      <Cap x={1020} y={FY0 + Y + 2 * LH + 46} at="30.7s" s={28} c={C.dim}>the derivation can be rebuilt from it</Cap>
      <Cap x={960} w={1400} center y={900} at="34.5s" s={36} c={C.gold} wt={700}>find a term of a type, and you've proved a theorem</Cap>
      <Illus x={1600} y={960} at="1.6s" />
    </>
  );
};

// ---------------------------------------------------------------- F26 Pause and try
export const F26: React.FC = () => {
  const S = useS();
  const TY = 800, s = 52;
  const T = '(α → α → γ) → α → β → γ';
  const TX = 960 - tw(T, s) / 2 + 150;
  const pre = S.on('3.2s') ? S.ease('3.2s', 16) : 0;
  const gold = S.on('17.8s') ? S.lin('17.8s', 16) : 0;
  const lastC = S.on('23.0s') ? Math.min(1, S.lin('23.0s', 6)) : 0;
  const ret = S.on('12.1s') ? S.lin('12.1s', 10) : 0;
  const ad = S.on('13.0s') ? S.ease('13.0s', 20) : 0;
  const seat = S.on('14.3s') ? S.ease('14.3s', 12) : 0;
  const pop = S.on('14.3s') ? S.sp('14.3s', 8) : 0;
  const hang = S.on('15.9s') ? S.lin('15.9s', 10) : 0;
  const flag = (k: string) => S.on(k) ? S.ease(k, 16) : 0;
  const XB = 900, YB = 470; // x's badge with two sockets
  return (
    <>
      <H color={C.amber}>Pause and try</H>
      <Ring x={1760} y={160} />
      {/* the question */}
      {S.on('1.2s') ? <Tm t={T} s={s} x={TX} y={TY} ty show={S.lin('1.2s', 30) * len24 + 0.5} o={1 - gold} w={700} /> : null}
      {gold > 0 ? <Tm t="(A ⇒ A ⇒ C) ⇒ A ⇒ B ⇒ C" s={s} x={TX} y={TY} gold o={gold} hl={lastC > 0 ? [[22, 23, C.text]] : []} w={700} /> : null}
      {pre > 0 ? (
        <div style={{opacity: pre, transform: `translateX(${(1 - pre) * -60}px)`}}>
          <Rail x={TX - 300} y={TY + 70} w={160} />
          <Tm t="⊢ ? :" s={s} x={TX - 220 + 40} y={TY} hl={[[2, 3, C.amber]]} w={700} style={{left: TX - 190}} />
          <Cap x={TX - 320} y={TY + 90} at="3.2s" out="17.8s" s={28} c={C.dim}>nothing assumed</Cap>
        </div>
      ) : null}
      {/* reveal: three flags */}
      {[{t: 'x : α → α → γ', k: '9.8s'}, {t: 'y : α', k: '10.7s'}, {t: 'z : β', k: '11.3s'}].map((f, i) => S.on(f.k) ? (
        <div key={i} style={{position: 'absolute', left: 140 + i * 40, top: 290 + i * 90 + (1 - flag(f.k)) * 60, opacity: flag(f.k), display: 'flex', alignItems: 'flex-start'}}>
          <div style={{width: 5, height: 80, background: C.slate}} />
          <div style={{padding: '6px 26px 6px 12px', background: rgba(C.slate, 0.2), border: `2.5px solid ${C.slate}`, borderLeft: 'none', clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%)'}}><Tm t={f.t} s={34} /></div>
        </div>
      ) : null)}
      {/* one plug, a double adapter */}
      {ret > 0 ? (
        <div style={{opacity: ret * (1 - gold * 0.5)}}>
          <Tm t="x" s={44} x={XB + 90} y={YB - 80} />
          <div style={{position: 'absolute', left: XB, top: YB - 20, width: 360, height: 150, borderRadius: 18, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12)}}>
            <div style={{position: 'absolute', left: 120, top: 50}}><Tm t="α → α → γ" s={30} ty w={700} /></div>
          </div>
          <Svg>
            <ShapeG k="circle" x={XB + 50} y={YB + 25} r={18} fill="#0b0d11" />
            <ShapeG k="circle" x={XB + 50} y={YB + 85} r={18} fill="#0b0d11" />
          </Svg>
          {/* y's plug into the double adapter, whose two plugs seat in both sockets */}
          {ad > 0 ? (
            <Svg>
              <g transform={`translate(${lerp(560, XB - 120, ad) + seat * 82}, ${YB})`}>
                <rect x={0} y={0} width={90} height={110} rx={14} fill={rgba(C.lilac, 0.2)} stroke={C.lilac} strokeWidth={3} />
                <path d="M90,25 L120,25 M90,85 L120,85" stroke={C.lilac} strokeWidth={4} />
                <ShapeG k="circle" x={128} y={25} r={14} fill={C.lilac} />
                <ShapeG k="circle" x={128} y={85} r={14} fill={C.lilac} />
                <ShapeG k="circle" x={-14} y={55} r={14} fill={C.lilac} />
                <text x={-80} y={64} fill={C.paper} fontFamily="monospace" fontSize={32}>y</text>
              </g>
            </Svg>
          ) : null}
          {pop > 0 ? <div style={{position: 'absolute', left: XB + 380 + pop * 40, top: YB + 30, display: 'flex', alignItems: 'center', gap: 14, opacity: pop}}>
            <Badge t="γ" plug s={34} /><Tm t="xyy : γ" s={34} />
          </div> : null}
          <Cap x={XB + 380} y={YB + 110} at="14.3s" s={26} c={C.dim}>y, twice</Cap>
        </div>
      ) : null}
      {/* z's plug, hanging loose */}
      {hang > 0 ? (
        <Svg>
          <g opacity={hang * (1 - gold * 0.5)}>
            <path d={`M${330},${510} q 30 60 10 ${90 + Math.sin(S.f / 8) * 6}`} fill="none" stroke={C.slate} strokeWidth={3} />
            <ShapeG k="tri" x={340} y={612 + Math.sin(S.f / 8) * 6} r={14} fill={C.lilac} />
          </g>
        </Svg>
      ) : null}
      <Cap x={380} y={600} at="15.9s" s={26} c={C.dim}>z is never used</Cap>
      {gold > 0 ? <Tm t="λx : α → α → γ. λy : α. λz : β. xyy" s={40} x={960} y={680} anchor="c" o={gold} w={700} /> : null}
      <Cap x={TX - 320} y={TY + 100} at="17.8s" s={28} c={C.gold}>if two A's give you C, then from an A and a B you get C</Cap>
    </>
  );
};
const len24 = Array.from('(α → α → γ) → α → β → γ').length;
void useFade; void Wire; void Rail;
