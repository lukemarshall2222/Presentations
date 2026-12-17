// Scenes for section 1: The untyped calculus in ninety seconds
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tm, Cap, KindCard, Trouble, Badge, Wire, txt, lerp, useFade, useTrack, useShake, tw, chx, CW, ix, MF} from '../motifs';

// ---------------------------------------------------------------- F03 Three ways to build, one way to compute
export const F03: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const cards: {k: 'var' | 'app' | 'abs'; at: string; x: number}[] = [
    {k: 'var', at: '3.6s', x: 100}, {k: 'app', at: '4.6s', x: 430}, {k: 'abs', at: '5.8s', x: 760},
  ];
  // the β example
  const s = 56, BX = 100, BY = 560, cw = CW * s;
  const T = '(λx. x² + 1)(3)';
  const plug = S.on('11.2s') ? S.ease('11.2s', 14) : 0;
  const slide = S.on('11.6s') ? S.ease('11.6s', 30) : 0;
  const seat = S.on('12.8s') ? S.sp('12.8s', 0, {damping: 9}) : 0;
  const left = S.on('13.7s') ? S.ease('13.7s', 14) : 0;
  // the diamond
  const P = '(λx. (λy. yx)z)v', ps = 40, PX = 1400;
  const fork = S.on('16.6s') ? S.ease('16.6s', 18) : 0;
  const meet = S.on('18.1s') ? S.ease('18.1s', 18) : 0;
  const top = {x: PX, y: 470}, L = {x: 1160, y: 650}, R = {x: 1640, y: 650}, B = {x: PX, y: 830};
  return (
    <>
      <H color={C.blue}>Three ways to build, one way to compute</H>
      {cards.map(c => S.on(c.at) ? (
        <div key={c.k} style={{position: 'absolute', left: 0, top: (1 - S.ease(c.at, 18)) * 700, opacity: S.lin(c.at, 8)}}>
          <KindCard k={c.k} x={c.x} y={250} w={300} h={170} />
        </div>
      ) : null)}
      {S.on('7.7s') ? (
        <Svg>
          <Wire x1={760 + 20 + chx(1, 46)} y1={352} x2={760 + 20 + chx(4, 46)} y2={352} p={S.ease('7.7s', 16)} c={C.blue} bend={-40} />
        </Svg>
      ) : null}
      <Cap x={760} y={432} at="7.7s" s={26} c={C.blue}>the function taking x to M</Cap>
      {/* one rule to run it: the variable leaves a socket, the input seats in it */}
      {S.on('beta') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('beta', 12)}}>
          <Cap x={BX} y={BY - 60} at="beta" s={28} c={C.dim}>β-reduction: plug the input into every hole</Cap>
          <Tm t={T} s={s} x={BX} y={BY} hide={[[1, 5], [5, 6], [12, 15]]} o={1 - left} />
          {/* the binder lifts away */}
          <Tm t="λx." s={s} x={BX + 1 * cw} y={BY - plug * 70} o={1 - plug} />
          {/* the x in the body: a socket once the binder has gone */}
          {plug < 0.5 ? <Tm t="x" s={s} x={BX + 5 * cw} y={BY} /> : (
            <div style={{position: 'absolute', left: BX + 5 * cw - 4, top: BY + 4, width: cw + 8, height: s * 1.1, borderRadius: 8, border: `3px dashed ${C.paper}`, opacity: (1 - seat) * (1 - left)}} />
          )}
          {/* the input slides across and seats */}
          <Tm t="(" s={s} x={BX + 12 * cw} y={BY} o={1 - slide} />
          <Tm t=")" s={s} x={BX + 14 * cw} y={BY} o={1 - slide} />
          <Tm t="3" s={s} x={BX + lerp(13, 5, slide) * cw} y={BY - Math.sin(slide * Math.PI) * 50 + (seat > 0 ? (1 - seat) * 8 : 0)} c={C.green} o={1 - left} />
          {left > 0 ? <Tm t="3² + 1  =  10" s={s} x={BX + 5 * cw} y={BY} o={left} hl={[[9, 13, C.green]]} /> : null}
        </div>
      ) : null}
      {/* two orders, one answer */}
      {S.on('paths') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('paths', 12)}}>
          <Tm t={P} s={ps} x={top.x} y={top.y} anchor="c" ul={[[5, 13, C.amber]]} />
          <div style={{position: 'absolute', left: top.x - tw(P, ps) / 2, top: top.y + ps * 1.4, width: tw(P, ps), height: 4, background: rgba(C.amber, 0.5), borderRadius: 2}} />
          <Svg>
            {fork > 0 ? <>
              <line x1={top.x - 40} y1={top.y + 70} x2={lerp(top.x - 40, L.x + 40, fork)} y2={lerp(top.y + 70, L.y - 10, fork)} stroke={C.dim} strokeWidth={4} />
              <line x1={top.x + 40} y1={top.y + 70} x2={lerp(top.x + 40, R.x - 40, fork)} y2={lerp(top.y + 70, R.y - 10, fork)} stroke={C.dim} strokeWidth={4} />
            </> : null}
            {meet > 0 ? <>
              <line x1={L.x + 40} y1={L.y + 60} x2={lerp(L.x + 40, B.x - 30, meet)} y2={lerp(L.y + 60, B.y - 10, meet)} stroke={C.green} strokeWidth={4} />
              <line x1={R.x - 40} y1={R.y + 60} x2={lerp(R.x - 40, B.x + 30, meet)} y2={lerp(R.y + 60, B.y - 10, meet)} stroke={C.green} strokeWidth={4} />
            </> : null}
          </Svg>
          {fork > 0.4 ? <Tm t="(λy. yv)z" s={ps} x={L.x} y={L.y} anchor="c" o={(fork - 0.4) / 0.6} /> : null}
          {fork > 0.4 ? <Tm t="(λx. zx)v" s={ps} x={R.x} y={R.y} anchor="c" o={(fork - 0.4) / 0.6} /> : null}
          {meet > 0.6 ? <Tm t="zv" s={ps + 6} x={B.x} y={B.y} anchor="c" c={C.green} o={(meet - 0.6) / 0.4} w={700} /> : null}
        </div>
      ) : null}
      <Cap x={1400} w={820} center y={920} at="21.3s" s={28} c={C.text}>outcomes, when they exist, are unique (Church–Rosser)</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F04 Too liberal
export const F04: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const shrink = S.ease('1.0s', 20);
  // the self-plugged lead
  const curl = S.on('7.4s') ? S.ease('7.4s', 10) : 0;
  const seat = S.on('7.6s') ? S.sp('7.6s', 0, {damping: 9}) : 0;
  const spark = S.on('7.6s') ? Math.max(0, 1 - S.lin('7.6s', 14)) : 0;
  // fly to the card on "Three"
  const fly = (d: number) => S.on('16.0s') ? S.ease('16.0s', 16, d) : 0;
  const f1 = fly(0), f2 = fly(5), f3 = fly(10);
  // Ω: one β-step, then the counter rolls faster and faster
  const step = S.on('9.1s') ? S.ease('9.1s', 14) : 0;
  const t0 = S.at('10.2s');
  const tt = Math.max(0, S.f - t0) / 30;
  const count = S.on('10.2s') ? 1 + Math.floor(tt * 2 + tt * tt * 3) : 0;
  // fixed point: L cycles, then stops on add one
  const Ls = ['λx. x', 'λx. xx', 'λxy. y', 'λx. x x x'];
  const cyc = S.on('12.0s') && !S.on('14.6s') ? Ls[Math.floor((S.f - S.at('12.0s')) / 9) % Ls.length] : null;
  const cx = 1040;
  return (
    <>
      <H color={C.red}>Too liberal</H>
      {/* the three cards, shrunk to the lower left */}
      {(['var', 'app', 'abs'] as const).map((k, i) => (
        <div key={k} style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${lerp(100 + i * 330, 100 + i * 190, shrink)}px, ${lerp(250, 860, shrink)}px) scale(${lerp(1, 0.55, shrink)})`}}>
          <KindCard k={k} x={0} y={0} w={300} h={170} />
        </div>
      ))}
      <Trouble at="5.5s" items={['16.0s', '16.2s', '16.4s']} />
      {/* an empty badge outline beside the card: the cure */}
      {S.on('17.6s') ? <Badge t="" empty s={44} x={600} y={330} o={S.lin('17.6s', 12)} /> : null}
      {/* the lead plugged into itself */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - f1, transform: `translate(${-f1 * 300}px, ${-f1 * 60}px) scale(${1 - 0.5 * f1})`, transformOrigin: '100px 300px'}}>
        {S.on('7.4s') ? (
          <>
            <Svg>
              <path d={`M 640 520 C 640 ${lerp(640, 360, curl)}, ${lerp(980, 900, curl)} ${lerp(640, 360, curl)}, ${lerp(980, 820, curl)} ${lerp(520, 470 + 50 * seat, curl)}`} fill="none" stroke={C.paper} strokeWidth={10} strokeLinecap="round" />
              <rect x={612} y={520} width={56} height={60} rx={8} fill={C.panel2} stroke={C.paper} strokeWidth={4} />
              <rect x={628} y={544} width={8} height={20} fill={C.bg} /><rect x={644} y={544} width={8} height={20} fill={C.bg} />
              <g transform={`translate(${lerp(980, 640, curl * seat)}, ${lerp(520, 508, curl * seat)}) rotate(${180 * curl})`}>
                <rect x={-22} y={-14} width={44} height={36} rx={6} fill={C.paper} />
                <rect x={-12} y={-34} width={7} height={22} fill={C.paper} /><rect x={5} y={-34} width={7} height={22} fill={C.paper} />
              </g>
              {spark > 0 ? [0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={640} y1={510} x2={640 + Math.cos(i) * 60 * (1 - spark * 0.4)} y2={510 + Math.sin(i * 1.7) * 50} stroke={C.red} strokeWidth={4} opacity={spark} />) : null}
            </Svg>
            <Tm t="xx" s={48} x={700} y={300} anchor="c" />
          </>
        ) : null}
        <Cap x={540} w={320} center y={610} at="7.6s" s={28} c={C.red}>self-application</Cap>
        <Illus x={540} y={660} at="7.6s" />
      </div>
      {/* Ω reduces to itself, forever */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - f2, transform: `translate(${-f2 * 700}px, ${-f2 * 40}px) scale(${1 - 0.5 * f2})`, transformOrigin: '100px 340px'}}>
        {S.on('omega') ? <>
          <Tm t="Ω = (λx. xx)(λx. xx)" s={40} x={cx} y={290} o={S.lin('omega', 10)} />
          {step > 0 ? <Tm t="→β (λx. xx)(λx. xx)" s={40} x={cx + 2 * 24} y={290 + 64 * step} o={step} /> : null}
          {S.on('10.2s') ? (
            <div style={{position: 'absolute', left: cx + 20, top: 440, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('10.2s', 8)}}>
              <span style={txt(26, 600, C.dim)}>steps</span>
              <span style={{...txt(48, 800, C.red, true), minWidth: 160, padding: '2px 16px', borderRadius: 10, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.12), textAlign: 'right'}}>{count}</span>
              <span style={txt(26, 600, C.dim)}>the term never changes</span>
            </div>
          ) : null}
        </> : null}
      </div>
      {/* a fixed point for every L, even add one */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - f3, transform: `translate(${-f3 * 700}px, ${-f3 * 260}px) scale(${1 - 0.5 * f3})`, transformOrigin: '100px 380px'}}>
        {S.on('fix') ? <>
          <Tm t="LM =β M" s={52} x={cx} y={620} o={S.lin('fix', 10)} hl={[[3, 5, C.amber]]} />
          {S.on('12.0s') ? (
            <div style={{position: 'absolute', left: cx, top: 720, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('12.0s', 8)}}>
              <span style={txt(30, 600, C.dim)}>L =</span>
              {cyc ? <Tm t={cyc} s={40} /> : <span style={{...txt(34, 800, C.text), padding: '4px 16px', borderRadius: 10, border: `2.5px solid ${C.paper}`}}>add one</span>}
              {S.on('14.6s') ? <span style={{display: 'inline-flex', alignItems: 'center', gap: 14, opacity: S.lin('14.6s', 12, 6)}}>
                <span style={txt(30, 600, C.dim)}>and still an M with</span><Tm t="LM =β M" s={40} hl={[[3, 5, C.amber]]} />
              </span> : null}
            </div>
          ) : null}
        </> : null}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- F05 A function has a domain
/** A function card with an input socket on its left edge and an output on its right. */
const Fn: React.FC<{x: number; y: number; dom: string; sock: 'sq' | 'wide'; glow?: number; ruleGlow?: number; sockC?: string; hideSock?: boolean}> = ({x, y, dom, sock, glow = 0, ruleGlow = 0, sockC = C.lilac, hideSock}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 440, height: 170}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${C.paper}`, boxShadow: '0 16px 36px rgba(0,0,0,0.45)'}} />
    <div style={{position: 'absolute', left: 90, top: 20, ...txt(34, 800, C.text)}}>square</div>
    <div style={{position: 'absolute', left: 90, top: 80, padding: '0 10px', borderRadius: 10, background: ruleGlow > 0 ? rgba(C.paper, 0.25 * ruleGlow) : undefined}}><Tm t="x ↦ x²" s={44} /></div>
    {!hideSock ? <Sock x={-30} y={40} kind={sock} c={sockC} glow={glow} label={dom} /> : null}
  </div>
);
const Sock: React.FC<{x: number; y: number; kind: 'sq' | 'wide'; c?: string; glow?: number; label: string}> = ({x, y, kind, c = C.lilac, glow = 0, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 90, height: 90, borderRadius: 14, background: C.bg, border: `3.5px solid ${c}`, boxShadow: glow > 0 ? `0 0 ${30 * glow}px ${rgba(c, 0.9 * glow)}` : undefined}}>
    <svg width={90} height={90} style={{position: 'absolute', left: -3.5, top: -3.5}}>
      {kind === 'sq' ? <><rect x={20} y={30} width={12} height={30} fill={rgba(c, 0.5)} /><rect x={42} y={30} width={12} height={30} fill={rgba(c, 0.5)} /></>
        : <><rect x={14} y={24} width={22} height={42} rx={4} fill={rgba(c, 0.5)} /><rect x={42} y={24} width={22} height={42} rx={4} fill={rgba(c, 0.5)} /></>}
    </svg>
    <div style={{position: 'absolute', left: 22, top: 90, ...txt(34, 800, c, true)}}>{label}</div>
  </div>
);
/** A plug carrying a value: square prongs (fits ℕ) or pointed prongs (only fits the wide socket). */
const Plug: React.FC<{x: number; y: number; t: string; pointed?: boolean; o?: number}> = ({x, y, t, pointed, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 150, height: 70, opacity: o}}>
    <svg width={190} height={70} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {pointed ? <><polygon points="120,22 150,14 150,30" fill={C.paper} /><polygon points="120,48 150,40 150,56" fill={C.paper} /></>
        : <><rect x={120} y={16} width={30} height={12} fill={C.paper} /><rect x={120} y={42} width={30} height={12} fill={C.paper} /></>}
    </svg>
    <div style={{position: 'absolute', left: 0, top: 0, width: 122, height: 70, borderRadius: 12, background: C.panel2, border: `3px solid ${C.paper}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tm t={t} s={36} w={700} /></div>
  </div>
);
export const F05: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const shake = useShake();
  const X = 760, Y1 = 270, Y2 = 600;
  const glow = S.on('2.3s') ? Math.sin(Math.min(1, S.lin('2.3s', 24)) * Math.PI) : 0;
  // plug 3 into ℕ
  const p3 = S.on('7.3s') ? S.ease('7.3s', 14) : 0;
  // 7/2 pushes and bounces back
  const push = S.on('8.4s') ? S.lin('8.4s', 8) : 0;
  const back = S.on('8.4s') ? S.sp('8.4s', 8, {damping: 7}) : 0;
  const p72 = push - back * 0.9;
  // the ℚ card
  const q3 = S.on('12.0s') ? S.ease('12.0s', 12) : 0;
  const q3b = S.on('12.0s') ? S.ease('12.0s', 8, 12) : 0;
  const q72 = S.on('12.0s') ? S.ease('12.0s', 10, 14) : 0;
  const same = S.on('13.0s') ? S.lin('13.0s', 10) * (1 - (S.on('14.0s') ? S.lin('14.0s', 10) : 0)) : 0;
  const diff = S.on('14.0s') ? S.lin('14.0s', 10) : 0;
  // the ℕ socket unscrews and floats up
  const unsc = S.on('16.1s') ? S.ease('16.1s', 18) : 0;
  const drift = S.on('17.4s') ? S.ease('17.4s', 16) : 0;
  const sx = lerp(X - 30, 1500, drift), sy = lerp(Y1 + 40 - unsc * 60, 250, drift);
  const sockN = diff > 0 ? C.paper : C.lilac;
  return (
    <>
      <H color={C.lilac}>A function has a domain</H>
      <Fn x={X} y={Y1} dom="ℕ" sock="sq" glow={glow} ruleGlow={same} sockC={sockN} hideSock={unsc > 0} />
      {unsc > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${sx - (X - 30)}px, ${sy - (Y1 + 40)}px) rotate(${unsc * 180 + drift * 180}deg)`, transformOrigin: `${X + 15}px ${Y1 + 85}px`}}>
          <Sock x={X - 30} y={Y1 + 40} kind="sq" c={C.lilac} label="" />
        </div>
      ) : null}
      {unsc > 0 ? <Cap x={sx - 40} y={sy + 110} at="16.1s" s={30} c={C.lilac} wt={700}>domain</Cap> : null}
      <Cap x={X - 60} y={Y1 + 190} at="4.2s" s={28} c={C.lilac} out={S.on('rational') ? 'rational' : undefined}>domain: what it may take</Cap>
      {/* 3 goes in, 9 comes out */}
      {S.on('7.3s') ? <Plug x={lerp(300, X - 30 - 150 + 40, p3)} y={Y1 + 50} t="3" o={1 - S.lin('8.2s', 6)} /> : null}
      {S.on('7.3s') ? <Tm t="9" s={48} x={X + 470 + 40 * S.ease('7.3s', 14, 8)} y={Y1 + 56} o={S.lin('7.3s', 10, 8) * (1 - (S.on('rational') ? 0 : 0))} c={C.green} w={700} /> : null}
      {S.on('8.4s') ? <Plug x={lerp(300, X - 30 - 150 + 40, Math.max(0, p72)) + shake('8.6s', 6, 8)} y={Y1 + 50} t="7/2" pointed /> : null}
      <Cap x={300} y={Y1 + 140} at="8.4s" s={28} c={C.red}>three and a half</Cap>
      {/* the second card, ℚ */}
      {S.on('rational') ? (
        <div style={{opacity: S.lin('rational', 12), position: 'absolute', inset: 0, transform: `translateY(${(1 - S.ease('rational', 16)) * 60}px)`}}>
          <Fn x={X} y={Y2} dom="ℚ" sock="wide" ruleGlow={same} sockC={diff > 0 ? C.amber : C.lilac} />
          <Plug x={lerp(300, X - 140, q3 - q3b)} y={Y2 + 50} t="3" o={q3 > 0 ? 1 - q72 : 0} />
          <Plug x={lerp(300, X - 140, q72)} y={Y2 + 50} t="7/2" pointed o={q72 > 0 ? 1 : 0} />
          {q3 > 0.9 ? <Tm t="9" s={44} x={X + 480} y={Y2 + 40} c={C.green} w={700} /> : null}
          {q72 > 0.9 ? <Tm t="49/4" s={44} x={X + 480} y={Y2 + 100} c={C.green} w={700} /> : null}
        </div>
      ) : null}
      <Cap x={1340} y={Y2 + 190} at="14.0s" s={30} c={C.text}>same rule, different function</Cap>
      <Illus x={100} y={960} at="2.3s" />
    </>
  );
};
void fadeNoop;
function fadeNoop() { return [MF, ix, useTrack, rgba] as unknown; }
