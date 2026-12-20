// The IO monad: outside and inside (invert); #print; IO is EIO (venetianBlinds); down another layer (zoomBlur); ok or error,
// with the world (pixelDissolve); pure and bind for IO (Rapier token hand-off); the world as a token (snowFall).
import React from 'react';
import R from '@dimforge/rapier3d-compat';
import {invert} from '@remotion/effects/invert';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, MONO, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {LeanCard, paintLean, fixW} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {Mono, cardW, Reply, replyGeom, replyW, Token, Frame2, Landscape, lerp, smooth, cl01, mix} from '../world';
import {Ctor} from '../coupling';
import {Stage, project, useBaked, V3} from '../gallery';
// @ts-ignore plain JS module
import {bakeHandoff, TOKEN_R, BLOCKS, BLOCK_H, railOf, STOP_X} from '../handoff.mjs';
import {PRINT_NAT, PRINT_LOWER, PRINT_HEAD, NAT_OUT, LOWER_OUT, HEAD_OUT, PRINT_IO, PRINT_IOERR, IO_OUT, IOERR_OUT, EIO_OUT, EST_OUT, ESTOUT_OUT,
  ESTPURE_OUT, ESTBIND_OUT} from '../code';

/** A row of mono spans at (x, y): each painted as Lean unless it has its own colour. */
const Spans: React.FC<{x: number; y: number; s: number; parts: {t: string; c?: string; o?: number}[]}> = ({x, y, s, parts}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.45, lineHeight: `${s * 1.45}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>
    {parts.map((p, i) => <span key={i} style={{color: p.c, opacity: p.o ?? 1}}>{p.c ? fixW(p.t, `s${i}`) : paintLean(p.t, `s${i}`)}</span>)}
  </div>
);
/** A one-line command card. */
const Cmd: React.FC<{x: number; y: number; s?: number; t: string; at: string | number; d?: number}> = ({x, y, s = 26, t, at, d = 0}) => (
  <LeanCard x={x} y={y} s={s} w={cardW([t], s)} lines={[t]} at={at} d={d} />
);

// ------------------------------------------------------------------ S0301 Two ways to look at IO (invert)
const OUT_ORIGIN = {x: 960, y: 330}, OUT_SMALL = 0.55, OUT_DY = -112;
/** The outside view at full size: the Lean box with a slot in its right wall, the run-time system's grey box, the
    request card going out and the gold string coming back. */
const Outside: React.FC<{req: number; back: number; pureO: number; bindO: number}> = ({req, back, pureO, bindO}) => {
  const L = {x: 160, y: 330, w: 640, h: 460}, RT = {x: 1120, y: 330, w: 640, h: 460};
  const slotY = 560, slotH = 90;
  const cx = lerp(470, 1440, smooth(req)), cy = slotY - 2;
  const gx = lerp(1440, 470, smooth(back)), gy = slotY + 104;
  return (<>
    <Svg>
      <path d={`M${L.x + L.w},${slotY - slotH / 2} L${L.x + L.w},${L.y} L${L.x},${L.y} L${L.x},${L.y + L.h} L${L.x + L.w},${L.y + L.h} L${L.x + L.w},${slotY + slotH / 2 + 60}`}
        fill={rgba(C.violet, 0.07)} stroke={C.violet} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${RT.x},${slotY - slotH / 2} L${RT.x},${RT.y} L${RT.x + RT.w},${RT.y} L${RT.x + RT.w},${RT.y + RT.h} L${RT.x},${RT.y + RT.h} L${RT.x},${slotY + slotH / 2 + 60}`}
        fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${L.x + L.w},${slotY - slotH / 2} L${RT.x},${slotY - slotH / 2} M${L.x + L.w},${slotY + slotH / 2 + 60} L${RT.x},${slotY + slotH / 2 + 60}`} stroke={C.line} strokeWidth={3} strokeDasharray="10 10" />
    </Svg>
    <Lab x={L.x + 34} y={L.y + 26} s={40} c={C.violet}>pure Lean code</Lab>
    <Lab x={RT.x + 34} y={RT.y + 26} s={40} c={C.slate}>run-time system</Lab>
    {req > 0 ? <div style={{position: 'absolute', left: cx - 130, top: cy - 34, width: 260, height: 68, borderRadius: 12, background: '#2b303b', border: `3px solid ${C.slate}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text, opacity: Math.min(1, req * 6)}}>read a line</div> : null}
    {back > 0 ? <div style={{position: 'absolute', left: gx - 80, top: gy - 32, width: 160, height: 64, borderRadius: 12, background: rgba(C.gold, 0.16), border: `3px solid ${C.gold}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.gold, opacity: Math.min(1, back * 6)}}>"Ada"</div> : null}
    <Lab x={160} y={826} s={34} c={C.text} wt={600} o={pureO}><span style={{color: C.violet, fontFamily: MONO}}>pure</span>: requests nothing</Lab>
    <Lab x={160} y={878} s={34} c={C.text} wt={600} o={bindO}><span style={{color: C.blue, fontFamily: MONO}}>bind</span>: carry out one step, then call the rest with its result</Lab>
  </>);
};
const IN = {x: 470, y: 530, w: 1330, h: 450};
const BLK = {x: 945, y: 640, w: 380, h: 230};
export const S0301: React.FC = () => {
  const S = useS();
  const swap = S.at('inside', 12);
  const amt = S.on('inside') ? interpolate(S.f, [S.at('inside'), S.at('inside', 10), S.at('inside', 14), S.at('inside', 24)], [0, 1, 1, 0], CL) : 0;
  const after = S.f >= swap;
  const req = S.on('read') ? cl01((S.f - S.at('read', 2)) / 44) : 0;
  const back = S.on('back') ? cl01((S.f - S.at('back', 4)) / 40) : 0;
  const pureL = S.ease('pure', 14), bindL = S.ease('bind', 14);
  // the inside: a token goes into the action, a new one comes out
  const tin = S.on('world') ? smooth((S.f - S.at('world', 4)) / 34) : 0;
  const tout = S.on('world', 44) ? smooth((S.f - S.at('world', 44)) / 34) : 0;
  const tinX = lerp(IN.x + 120, BLK.x + 40, tin), ty = BLK.y + BLK.h / 2;
  const ghostO = tin >= 1 ? 0.45 : 0;
  const strike = S.ease('once', 16, 6);
  const view = (inv: boolean) => (
    <div style={{position: 'absolute', left: inv ? -60 : 0, top: inv ? -205 : 0, width: 1920, height: 1080}}>
      {inv ? <div style={{position: 'absolute', left: 60, top: 205, width: 1800, height: 795, background: C.bg}} /> : null}
      {!after ? <Outside req={req} back={back} pureO={pureL} bindO={bindL} />
        : <>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${OUT_ORIGIN.x}px ${OUT_ORIGIN.y}px`, transform: `translateY(${OUT_DY}px) scale(${OUT_SMALL})`}}>
            <Outside req={1} back={1} pureO={0} bindO={0} />
          </div>
          <Lab x={100} y={226} s={34} c={C.slate}>outside</Lab>
          <Lab x={100} y={272} s={24} c={C.dim} w={300} wt={600}>as the operating system sees it</Lab>
          <Lab x={100} y={IN.y + 26} s={34} c={C.violet}>inside</Lab>
          <Lab x={100} y={IN.y + 72} s={24} c={C.dim} w={330} wt={600}>as Lean represents it</Lab>
          <div style={{position: 'absolute', left: IN.x, top: IN.y, width: IN.w, height: IN.h, borderRadius: 18, border: `5px solid ${C.violet}`, background: rgba(C.violet, 0.07), boxSizing: 'border-box'}} />
          <Lab x={IN.x + 30} y={IN.y + 20} s={32} c={C.violet}>pure Lean code</Lab>
          <div style={{position: 'absolute', left: BLK.x, top: BLK.y, width: BLK.w, height: BLK.h, borderRadius: 18, background: '#2a2540', border: `4px solid ${C.violet}`, boxSizing: 'border-box',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
            <div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.text}}>an IO action</div>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>a pure function</div>
          </div>
        </>}
    </div>
  );
  const inWin = S.on('inside') && S.f < S.at('inside', 25);
  return (<>
    <H at="two">Two ways to look at IO</H>
    {inWin ? <Fx x={60} y={205} w={1800} h={795} effects={[invert({amount: amt})]}>{view(true)}</Fx> : view(false)}
    {after && !inWin ? <>
      <Svg>
        {S.on('world') ? <>
          {ghostO > 0 ? <Token x={BLK.x - 60} y={ty} r={36} o={ghostO} id="g0" struck={strike} /> : null}
          {tin < 1 ? <g clipPath="url(#s301clip)"><Token x={tinX} y={ty} r={36} id="t0" /></g> : null}
          {S.on('world', 44) ? <Token x={lerp(BLK.x + BLK.w - 40, BLK.x + BLK.w + 200, tout)} y={ty} r={36} shade={0.45} id="t1" o={Math.min(1, tout * 4)} /> : null}
        </> : null}
        <defs><clipPath id="s301clip"><rect x={0} y={0} width={BLK.x + 4} height={1080} /></clipPath></defs>
      </Svg>
      <Lab x={BLK.x - 200} y={ty + 56} s={26} c={C.teal} o={S.ease('world', 12)}>the world</Lab>
      <Lab x={BLK.x + BLK.w + 120} y={ty + 56} s={26} c={C.teal} o={S.ease('world', 12, 60)}>a changed world</Lab>
      <Lab x={BLK.x - 40} y={BLK.y + BLK.h + 30} s={28} c={C.teal} o={S.ease('token', 12)} wt={700}>the world is a token</Lab>
      <Lab x={BLK.x - 330} y={ty - 104} s={26} c={C.slate} o={S.ease('once', 12, 12)}>used exactly once</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 #print
const PR = [{y: 210, ry: 200}, {y: 440, ry: 430}, {y: 590, ry: 580}];
export const S0302: React.FC = () => {
  const S = useS();
  const RX = 640, RS = 22;
  const hq = replyGeom(RX, PR[2].ry, RS);
  const HL = HEAD_OUT.split('\n');
  const circ = S.ease('u', 14), dimP = S.ease('univ', 20, 16);
  const uc = mix(C.text, C.dim, 0), dc = (base?: string) => (dimP > 0 ? rgba(C.dim, 1 - 0.55 * dimP) : base);
  const first = HL[0];
  const a1 = first.indexOf('.{u}'), a2 = first.indexOf('Type u');
  const parts = [{t: first.slice(0, a1)}, {t: '.{u}', c: dc(undefined)}, {t: first.slice(a1 + 4, a2)}, {t: 'Type u', c: dc(undefined)}, {t: first.slice(a2 + 6)}];
  void uc;
  const ring = (c0: number, n: number, k: string) => {
    const x0 = hq.col(c0) - 8, w = n * hq.cw + 16, y0 = hq.line(1) - 2, h = hq.lh + 4;
    const len = 2 * (w + h);
    return <rect key={k} x={x0} y={y0} width={w} height={h} rx={h / 2} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - circ)} opacity={1 - 0.7 * dimP} />;
  };
  return (<>
    <H at="peel">#print</H>
    {/* peel back: an onion of three layer cards, only the top one named yet */}
    <div style={{position: 'absolute', left: 1500, top: 220, opacity: S.ease('peel', 14, 6) * (1 - 0.6 * S.ease('print', 14))}}>
      {[2, 1, 0].map(i => <div key={i} style={{position: 'absolute', left: i * 26, top: i * 30, width: 230, height: 120, borderRadius: 14, background: i ? '#1a1d24' : '#20242d',
        border: `2.5px solid ${i ? C.line : C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: i ? C.dim : C.teal,
        transform: `translateX(${i * 14 * S.ease('peel', 20, 20)}px)`}}>{i ? '' : 'IO'}</div>)}
      <Lab x={0} y={210} s={22} c={C.dim} wt={600}>one definition at a time</Lab>
    </div>
    <Cmd x={100} y={PR[0].y} t={PRINT_NAT} at="print" />
    <Reply x={RX} y={PR[0].ry} s={RS} lines={NAT_OUT.split('\n')} at="nat" />
    <Cmd x={100} y={PR[1].y} t={PRINT_LOWER} at="lower" />
    <Reply x={RX} y={PR[1].ry} s={RS} lines={LOWER_OUT.split('\n')} at="lower" d={14} />
    <Cmd x={100} y={PR[2].y} t={PRINT_HEAD} at="ignore" d={24} />
    <Reply x={RX} y={PR[2].ry} s={RS} w={replyW(HL, RS)} lines={[' ', ...HL.slice(1)]} at="head" />
    {S.on('head') ? <div style={{opacity: S.ease('head', 12)}}><Spans x={hq.col(0)} y={hq.line(1)} s={RS} parts={parts} /></div> : null}
    {circ > 0 ? <Svg>{ring(a1, 4, 'r1')}{ring(a2, 6, 'r2')}</Svg> : null}
    <Lab x={RX + replyW(HL, RS) + 24} y={hq.line(1)} s={24} c={C.slate} o={S.ease('univ', 12)} wt={600}>universes: set aside</Lab>
  </>);
};

// ------------------------------------------------------------------ S0303 IO is EIO (venetianBlinds)
const ER = {x: 780, y: 186, s: 22};
export const S0303: React.FC = () => {
  const S = useS();
  const L = IOERR_OUT.split('\n');
  const eq = replyGeom(ER.x, ER.y, ER.s);
  const W = replyW(L, ER.s);
  const k0 = S.at('kinds', 24), k1 = S.at('all', -30);
  const openAt = (i: number) => (i <= 13 ? k0 + ((k1 - k0) * i) / 13 : S.at('all', 2));
  const io = replyGeom(100, 320, 26);
  const user = S.ease('user', 12);
  return (<>
    <H at="io">IO is EIO</H>
    <Cmd x={100} y={230} t={PRINT_IO} at="io" />
    <Reply x={100} y={320} s={26} lines={IO_OUT.split('\n')} at="eio" />
    {S.on('exc') ? <div style={{position: 'absolute', left: io.col(13) + 10, top: io.line(2) + 3, opacity: S.ease('exc', 10), transform: `scale(${0.8 + 0.2 * S.sp('exc')})`, transformOrigin: '0 50%',
      fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12), borderRadius: 10, padding: '1px 12px'}}>like Except</div> : null}
    <Cmd x={100} y={520} t={PRINT_IOERR} at="err" />
    {/* EIO ε α: an error ε, or a value α */}
    {S.on('eioe') ? <div style={{position: 'absolute', left: 100, top: 650, opacity: S.ease('eioe', 14)}}>
      <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, marginBottom: 18}}>{paintLean('EIO ε α', 'e')}<span style={{fontFamily: FONT, color: C.dim, fontWeight: 600}}>  ends in</span></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <Ctor k="error" v="ε" s={30} />
        <span style={{fontFamily: FONT, fontSize: 28, color: C.dim, fontWeight: 600}}>or</span>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.gold, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), borderRadius: 9, padding: '4px 14px'}}>α</div>
        <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontWeight: 600}}>a value</span>
      </div>
    </div> : null}
    <Reply x={ER.x} y={ER.y} s={ER.s} w={W} lines={L.map((t, i) => (i < 3 ? t : ' '))} at="kinds" />
    {/* the nineteen constructors behind one blind each, opened from the top */}
    {S.on('kinds') ? L.slice(3).map((t, j) => {
      const i = j, a = openAt(i);
      const p = cl01((S.f - a) / 12);
      const ln = j + 4, y0 = eq.line(ln);
      const gold = i === 18 ? user : 0;
      const body = <>
        {gold > 0 ? <div style={{position: 'absolute', left: 0, top: 1, width: W - 24, height: eq.lh - 2, borderRadius: 6, background: rgba(C.gold, 0.2 * gold), border: `2px solid ${rgba(C.gold, gold)}`, boxSizing: 'border-box'}} /> : null}
        <Mono x={6} y={0} s={ER.s} t={t} />
      </>;
      if (p >= 1) return <div key={j} style={{position: 'absolute', left: eq.col(0) - 6, top: y0, width: W - 20, height: eq.lh, opacity: S.ease('kinds', 10)}}>{body}</div>;
      return <Fx key={j} x={eq.col(0) - 6} y={y0} w={W - 20} h={eq.lh} effects={[venetianBlinds({progress: p, direction: 'horizontal', slats: 1})]}>
        <div style={{position: 'absolute', inset: 0, opacity: p > 0 ? 1 : 0}}>{body}</div>
      </Fx>;
    }) : null}
    {/* the closed slats, drawn as a slatted blind until each opens */}
    {S.on('kinds') ? <Svg>{L.slice(3).map((_, j) => {
      const p = cl01((S.f - openAt(j)) / 12);
      if (p >= 1) return null;
      const y0 = eq.line(j + 4);
      return <rect key={j} x={eq.col(0) - 6} y={y0 + 3 + (eq.lh - 6) * p / 2} width={W - 26} height={Math.max(0, (eq.lh - 6) * (1 - p))} rx={3} fill="#2a303a" stroke={C.line} strokeWidth={1} opacity={S.ease('kinds', 10)} />;
    })}</Svg> : null}
    <Lab x={ER.x + 300} y={ER.y + eq.h(22) + 10} s={22} c={C.gold} o={user} wt={700}>userError: for a message of your own</Lab>
    <Lab x={ER.x} y={ER.y + eq.h(22) + 10} s={22} c={C.dim} o={S.ease('all', 12)} wt={600}>19 constructors</Lab>
  </>);
};

// ------------------------------------------------------------------ S0304 Down another layer (zoomBlur)
const IOR = {x: 100, y: 210, s: 22}, EIR = {x: 300, y: 400, s: 26}, ESR = {x: 540, y: 620, s: 28};
export const S0304: React.FC = () => {
  const S = useS();
  const g1 = replyGeom(IOR.x, IOR.y, IOR.s), g2 = replyGeom(EIR.x, EIR.y, EIR.s), g3 = replyGeom(ESR.x, ESR.y, ESR.s);
  const r1a = S.at('peel', 6), r1b = r1a + 16, r2a = S.at('both', 0), r2b = r2a + 12;
  const t1 = cl01((S.f - r1a) / (r1b - r1a)), t2 = cl01((S.f - r2a) / (r2b - r2a));
  const inR1 = S.f >= r1a && S.f < r1b, inR2 = S.f >= r2a && S.f < r2b;
  const c1 = {x: g1.col(1.5), y: g1.mid(2)}, c2 = {x: g2.col(12.5), y: g2.mid(2)};
  const EL = EST_OUT.split('\n'), IL = EIO_OUT.split('\n');
  const showEIO = S.f >= r1b, showEST = S.f >= r2b;
  const fn = S.ease('fn', 14), world = S.ease('world', 18);
  const content = (dx: number, dy: number) => (
    <div style={{position: 'absolute', left: dx, top: dy, width: 1920, height: 1080}}>
      <Reply x={IOR.x} y={IOR.y} s={IOR.s} lines={IO_OUT.split('\n')} at={0} />
      {showEIO ? <Reply x={EIR.x} y={EIR.y} s={EIR.s} lines={IL} at={r1b} style={{background: C.bg, borderRadius: 14}} /> : null}
      {showEST ? <Reply x={ESR.x} y={ESR.y} s={ESR.s} lines={EL} at={r2b} style={{background: C.bg, borderRadius: 14}} /> : null}
    </div>
  );
  const rush = (t: number, c: {x: number; y: number}, amt: number) => {
    const k = 1 + 1.6 * t * t;
    return <Fx x={60} y={180} w={1800} h={820} effects={[zoomBlur({amount: amt * Math.sin(Math.PI * t), center: [(c.x - 60) / 1800, (c.y - 180) / 820], samples: 32})]}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1800, height: 820, transformOrigin: `${c.x - 60}px ${c.y - 180}px`, transform: `scale(${k})`}}>{content(-60, -180)}</div>
    </Fx>;
  };
  // σ and ε labels, the function, the line from IO.RealWorld to σ
  const sx = g3.col(6.5), ex = g3.col(4.5), lblY = g3.line(2) + g3.lh + 44;
  const lab = S.ease('both', 12, 16);
  return (<>
    <H at="peel">Down another layer</H>
    {/* the trail, faint, behind the cards */}
    <Svg>
      {showEIO ? <path d={`M${IOR.x + 40},${IOR.y + 130} Q${IOR.x + 40},${EIR.y + 60} ${EIR.x - 10},${EIR.y + 60}`} fill="none" stroke={C.line} strokeWidth={3} strokeDasharray="8 8" opacity={S.ease(r1b, 14)} /> : null}
      {showEST ? <path d={`M${EIR.x + 40},${EIR.y + 150} Q${EIR.x + 40},${ESR.y + 60} ${ESR.x - 10},${ESR.y + 60}`} fill="none" stroke={C.line} strokeWidth={3} strokeDasharray="8 8" opacity={S.ease(r2b, 14)} /> : null}
      {world > 0 ? <line x1={sx} y1={g2.line(2) + g2.lh + 2} x2={sx} y2={lerp(g2.line(2) + g2.lh + 2, ESR.y - 2, world)} stroke={C.teal} strokeWidth={3} /> : null}
    </Svg>
    {inR1 ? rush(t1, c1, 70) : inR2 ? rush(t2, c2, 55) : content(0, 0)}
    {world > 0 ? <Svg>
      <rect x={g2.col(17) - 4} y={g2.line(2) + 2} width={12 * g2.cw + 8} height={g2.lh - 4} rx={8} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={world} />
      <rect x={g3.col(6) - 4} y={g3.line(2) + 2} width={g3.cw + 8} height={g3.lh - 4} rx={8} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={world} />
    </Svg> : null}
    {lab > 0 ? <>
      <Svg>
        <line x1={ex} y1={g3.line(2) + g3.lh - 2} x2={ex - 50} y2={lblY - 4} stroke={C.red} strokeWidth={2.5} opacity={lab} />
        <line x1={sx} y1={g3.line(2) + g3.lh - 2} x2={sx + 40} y2={lblY - 4} stroke={C.teal} strokeWidth={2.5} opacity={lab} />
      </Svg>
      <Lab x={ex - 140} y={lblY} s={26} c={C.red} o={lab}>errors</Lab>
      <Lab x={sx + 20} y={lblY} s={26} c={C.teal} o={lab}>state</Lab>
    </> : null}
    {fn > 0 ? <>
      <div style={{position: 'absolute', left: g3.col(13), top: g3.line(2) + g3.lh * 0.88, width: 22 * g3.cw * fn, height: 4, borderRadius: 2, background: C.gold}} />
      <Lab x={g3.col(13)} y={lblY} s={26} c={C.gold} o={fn}>a function: starting state → EST.Out</Lab>
    </> : null}
    <Lab x={EIR.x + replyW(IL, EIR.s) + 24} y={g2.line(2) + 4} s={24} c={C.teal} o={world} wt={700}>the state is the world</Lab>
  </>);
};

// ------------------------------------------------------------------ S0305 Ok or error, with the world (pixelDissolve)
const VB = {x: 150, y: 270, w: 300, h: 140};
export const S0305: React.FC = () => {
  const S = useS();
  const p = S.on('erase') ? cl01((S.f - S.at('erase', 6)) / 48) : 0;
  const both = S.on('both') ? S.ease('both', 26, 4) : 0;
  const block = (
    <div style={{position: 'absolute', left: 20, top: 20, width: VB.w, height: VB.h, borderRadius: 18, background: `linear-gradient(160deg, ${mix(C.teal, '#ffffff', 0.15)}, ${mix(C.teal, '#0b2a27', 0.35)})`,
      boxShadow: '0 12px 28px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 46, fontWeight: 700, color: '#0d2422'}}>Void σ</div>
  );
  return (<>
    <H at="void">Ok or error, with the world</H>
    {/* the faint () outline left behind */}
    {p > 0 ? <div style={{position: 'absolute', left: VB.x, top: VB.y, width: VB.w, height: VB.h, borderRadius: 18, border: `3px dashed ${rgba(C.teal, 0.55)}`, boxSizing: 'border-box', opacity: cl01((p - 0.3) / 0.6),
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 46, fontWeight: 700, color: rgba(C.teal, 0.6)}}>()</div> : null}
    {S.ease('void', 14) > 0 && p < 1 ? (p > 0
      ? <Fx x={VB.x - 20} y={VB.y - 20} w={VB.w + 40} h={VB.h + 40} effects={[pixelDissolve({progress: p, columns: 30, rows: 14, seed: 4, feather: 0.15})]}>{block}</Fx>
      : <div style={{position: 'absolute', left: VB.x - 20, top: VB.y - 20, width: VB.w + 40, height: VB.h + 40, opacity: S.ease('void', 14), transform: `scale(${0.9 + 0.1 * S.sp('void')})`}}>{block}</div>) : null}
    <Lab x={VB.x} y={VB.y + VB.h + 24} s={26} c={C.dim} o={S.ease('erase', 12)} wt={600}>erased from compiled code</Lab>
    <Lab x={VB.x + VB.w + 50} y={VB.y + 46} s={32} c={C.text} o={S.ease('unit', 12)} wt={600}>represented just like <span style={{fontFamily: MONO, color: C.teal}}>()</span></Lab>
    {/* the two constructors, each growing a second slot for the final state */}
    {S.on('like') ? <div style={{position: 'absolute', left: 1060, top: 250, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'flex-start', opacity: S.ease('like', 14)}}>
      <div style={{transform: `translateY(${(1 - S.sp('like')) * 20}px)`}}><Frame2 k="ok" v="α" slot={C.gold} v2="Void σ" w2={both} /></div>
      <div style={{transform: `translateY(${(1 - S.sp('like', 6)) * 20}px)`}}><Frame2 k="error" v="ε" slot={C.red} v2="Void σ" w2={S.on('both', 8) ? S.ease('both', 26, 12) : 0} /></div>
    </div> : null}
    <Lab x={1060} y={500} s={26} c={C.dim} o={S.ease('like', 12, 10) * (1 - S.ease('both', 10))} wt={600}>like Except's ok and error</Lab>
    <Lab x={1060} y={500} s={26} c={C.teal} o={S.ease('both', 12, 20)} wt={600}>both also hold the final state</Lab>
    <Reply x={100} y={580} s={24} lines={ESTOUT_OUT.split('\n')} at="out" />
  </>);
};

// ------------------------------------------------------------------ S0306 Pure and bind for IO (Rapier token hand-off)
const ST = {x: 60, y: 585, w: 1800, h: 415};
const CAM: {p: V3; look: V3; fov: number} = {p: [0, 6.2, 15.5], look: [0, 0.2, 0.6], fov: 22};
type Snap = {k: string; p: number[]; q: number[]};
type Bake = {A: Snap[][]; B: Snap[][]; C: Snap[][]; swallowed: Record<string, {k: string; block: number; f: number}[]>};
const SHADE: Record<string, number> = {t0: 0, t1: 0.35, t2: 0.7, u0: 0, u1: 0.35, e: -0.45};
const Token3: React.FC<{s: Snap; o?: number}> = ({s, o = 1}) => {
  const col = mix(C.teal, SHADE[s.k] >= 0 ? '#bff3ea' : '#1f6d63', Math.abs(SHADE[s.k] ?? 0));
  return (
    <group position={s.p as V3} quaternion={s.q as [number, number, number, number]}>
      <mesh castShadow><sphereGeometry args={[TOKEN_R, 32, 24]} /><meshStandardMaterial color={col} roughness={0.35} metalness={0.15} transparent opacity={o} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[TOKEN_R * 1.002, 0.018, 8, 48]} /><meshStandardMaterial color="#0b2a27" transparent opacity={0.6 * o} /></mesh>
      <mesh><torusGeometry args={[TOKEN_R * 1.002, 0.018, 8, 48]} /><meshStandardMaterial color="#0b2a27" transparent opacity={0.6 * o} /></mesh>
    </group>
  );
};
const Rail: React.FC<{side: number; o: number}> = ({side, o}) => {
  const pts = railOf(side);
  return <group>{pts.slice(0, -1).map((p: number[], i: number) => {
    const q = pts[i + 1];
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
    return <mesh key={i} position={[(p[0] + q[0]) / 2, 0.08, (p[1] + q[1]) / 2]} rotation={[0, -ang, 0]}><boxGeometry args={[len + 0.02, 0.16, 0.06]} /><meshStandardMaterial color="#8b93a5" transparent opacity={o} /></mesh>;
  })}</group>;
};
export const S0306: React.FC = () => {
  const S = useS();
  const bake = useBaked('s0306-handoff', () => bakeHandoff(R)) as Bake | null;
  const pq = replyGeom(100, 200, 22), bq = replyGeom(100, 340, 22);
  const BL = ESTBIND_OUT.split('\n');
  if (!bake) return null;
  const aA = S.at('bind', 16), aB = S.at('second'), aC = S.at('err', 8);
  const pick = (F: Snap[][], f: number) => F[Math.max(0, Math.min(F.length - 1, f))];
  let snaps: Snap[] = [], o = 1, run2 = false;
  if (S.f >= aC) { snaps = pick(bake.C, S.f - aC); run2 = true; }
  else if (S.f >= S.at('err')) { snaps = pick(bake.B, S.f - aB); o = 1 - cl01((S.f - S.at('err')) / 8); }
  else if (S.f >= aB) snaps = pick(bake.B, S.f - aB);
  else if (S.f >= aA) snaps = pick(bake.A, S.f - aA);
  else snaps = [{k: 't0', p: [-11, TOKEN_R, 0], q: [0, 0, 0, 1]}];
  const stageO = S.ease('bind', 16);
  // which blocks glow: from the swallow frames of each segment
  const glow = (j: number) => {
    const segs: [string, number][] = [['A', aA], ['B', aB], ['C', aC]];
    let g = 0;
    for (const [k, a] of segs) for (const sw of bake.swallowed[k]) if (sw.block === j) {
      const f0 = a + sw.f; g = Math.max(g, interpolate(S.f, [f0 - 2, f0 + 3, f0 + 18], [0, 1, 0], CL));
    }
    return g;
  };
  const pr = (pt: V3) => { const [x, y] = project(pt, CAM.p, CAM.look, CAM.fov, ST.w, ST.h); return [ST.x + x, ST.y + y]; };
  const chip = (s: Snap) => {
    const [x, y] = pr([s.p[0], s.p[1] + 0.95, s.p[2]]);
    const k = s.k;
    if (k === 't1' || k === 'u1' || k === 't2') {
      const v = k === 't2' ? 'b' : 'a';
      const ok = k === 't1' ? S.on('ok') : true;
      return <div key={k} style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -100%)', opacity: o}}>{ok ? <Ctor k="ok" v={v} s={24} /> :
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.gold, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), borderRadius: 8, padding: '0 10px'}}>{v}</div>}</div>;
    }
    if (k === 'e') return <div key={k} style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -100%)'}}><Ctor k="error" v="e" s={24} /></div>;
    return null;
  };
  const hlBand = (ln: number, c: string, p: number) => p > 0 ? <div style={{position: 'absolute', left: 104, top: bq.line(ln), width: replyW(BL, 22) - 8, height: bq.lh, background: rgba(c, 0.16 * p), borderLeft: `4px solid ${rgba(c, p)}`}} /> : null;
  const prot = S.ease('prot', 12);
  return (<>
    <H at="pure">Pure and bind for IO</H>
    <Reply x={100} y={200} s={22} lines={ESTPURE_OUT.split('\n')} at="pure" />
    {/* pure: the value inside ok, the state handed back as it came */}
    {S.on('pure', 30) ? <div style={{position: 'absolute', left: 1020, top: 214, opacity: S.ease('pure', 14, 30)}}><Frame2 k="ok" v="a" slot={C.gold} v2="s" w2={S.ease('pure', 20, 50)} s={30} /></div> : null}
    <Lab x={1020} y={290} s={22} c={C.teal} o={S.ease('pure', 12, 70)} wt={600}>the same state s, unchanged</Lab>
    {hlBand(3, C.blue, S.ease('check', 10) * (1 - S.ease('ok', 8)))}
    {hlBand(4, C.green, S.ease('ok', 10) * (1 - S.ease('err', 8)))}
    {hlBand(5, C.red, S.ease('err', 10) * (1 - S.ease('prot', 10)))}
    <Reply x={100} y={340} s={22} lines={BL} at="bind" />
    {prot > 0 ? <>
      <div style={{position: 'absolute', left: pq.col(0), top: pq.line(1) + pq.lh * 0.86, width: 9 * pq.cw * prot, height: 3.5, background: C.violet, borderRadius: 2}} />
      <div style={{position: 'absolute', left: bq.col(0), top: bq.line(1) + bq.lh * 0.86, width: 9 * bq.cw * prot, height: 3.5, background: C.violet, borderRadius: 2}} />
      <Lab x={1300} y={372} s={24} c={C.violet} o={prot} w={520} wt={600}>protected: always written in full, EST.pure and EST.bind</Lab>
    </> : null}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: stageO}}>
      <Stage x={ST.x} y={ST.y} w={ST.w} h={ST.h} p={CAM.p} look={CAM.look} fov={CAM.fov}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[-5, 12, 9]} intensity={1.7} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={6} shadow-camera-bottom={-6} />
        <mesh position={[0, -0.05, 0]} receiveShadow><boxGeometry args={[30, 0.1, 7]} /><meshStandardMaterial color="#222834" /></mesh>
        {BLOCKS.map((x: number, j: number) => {
          const g = glow(j);
          return <mesh key={j} position={[x, BLOCK_H[j], 0]} castShadow receiveShadow><boxGeometry args={[2, BLOCK_H[j] * 2, 2]} />
            <meshStandardMaterial color={mix('#5d5092', '#8f7ddb', g)} emissive={C.violet} emissiveIntensity={0.45 * g} roughness={0.55} /></mesh>;
        })}
        <Rail side={1} o={run2 ? 0.95 : 0.5} />
        <Rail side={-1} o={run2 ? 0.95 : 0.5} />
        <mesh position={[STOP_X + 0.2, 0.35, 0]} castShadow><boxGeometry args={[0.3, 0.7, 2.4]} /><meshStandardMaterial color="#3a4150" /></mesh>
        {snaps.map(s => <Token3 key={s.k} s={s} o={o} />)}
      </Stage>
    </div>
    {stageO > 0 ? BLOCKS.map((x: number, j: number) => { const [px, py] = pr([x, BLOCK_H[j] * 2 + 0.35, 0]); return <Lab key={j} x={px - 110} w={220} center y={py - 40} s={24} c={C.violet} o={stageO}>{['first action', 'second action', 'third action'][j]}</Lab>; }) : null}
    {stageO > 0 ? snaps.map(chip) : null}
    {stageO > 0 ? <Lab x={ST.x + 10} y={ST.y + ST.h - 40} s={22} c={C.dim} o={stageO} wt={600}>{run2 ? 'second run: an error' : 'first run: ok'}</Lab> : null}
    <Illus x={ST.x + ST.w - 190} y={ST.y + ST.h - 44} o={stageO} />
  </>);
};

// ------------------------------------------------------------------ S0307 The world, as a token (snowFall)
const WIN = {x: 640, y: 330, w: 900, h: 470};
export const S0307: React.FC = () => {
  const S = useS();
  const snow = S.on('univ');
  const st = snow ? Math.min(10, ((S.f - S.at('univ')) / 30) * 0.75) : 0;
  const pane = <Landscape w={WIN.w} h={WIN.h} />;
  const tk = {x: WIN.x + WIN.w - 130, y: WIN.y + WIN.h + 2};
  const sw = S.on('twice') ? smooth((S.f - S.at('twice', 4)) / 30) : 0;
  const stand = S.ease('stand', 14);
  const lines = (<>
    <div style={{position: 'absolute', left: 100, top: 222, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
      <span style={{opacity: S.ease('put', 12)}}><span style={{fontFamily: MONO, color: C.teal}}>IO</span> = </span>
      <span style={{opacity: S.ease('errs', 12)}}><span style={{color: C.red}}>errors</span> (<span style={{fontFamily: MONO, fontSize: 34}}>IO.Error</span>)</span>
      <span style={{opacity: S.ease('state', 12)}}> + <span style={{color: C.teal}}>state</span> (<span style={{fontFamily: MONO, fontSize: 34}}>IO.RealWorld</span>)</span>
    </div>
    <div style={{position: 'absolute', left: 100, top: 900, fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, opacity: S.ease('twice', 14, 10)}}>no world token is used twice</div>
  </>);
  // the left column: one basic action, world in, world out with an error or a result
  const basic = S.ease('basic', 14), pb = S.ease('pb', 14);
  return (<>
    <H at="put">The world, as a token</H>
    {lines}
    <div style={{position: 'absolute', left: 100, top: 330, width: 440, opacity: basic}}>
      <Svg style={{left: -100, top: -330}}>
        <Token x={150} y={370} r={26} id="b0" />
        <line x1={190} y1={370} x2={240} y2={370} stroke={C.dim} strokeWidth={3} />
        <rect x={244} y={338} width={140} height={64} rx={12} fill="#2a2540" stroke={C.violet} strokeWidth={3} />
        <line x1={388} y1={370} x2={430} y2={370} stroke={C.dim} strokeWidth={3} />
        <Token x={466} y={370} r={26} shade={0.45} id="b1" />
      </Svg>
      <div style={{position: 'absolute', left: 150, top: 22, width: 128, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.violet}}>action</div>
      <div style={{position: 'absolute', left: 30, top: 84, width: 420, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, lineHeight: 1.35}}>takes the world, returns another,<br />with an <span style={{color: C.red}}>error</span> or a <span style={{color: C.gold}}>result</span></div>
    </div>
    <div style={{position: 'absolute', left: 100, top: 520, width: 440, opacity: pb, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.text, lineHeight: 1.45}}>
      <div><span style={{fontFamily: MONO, color: C.violet}}>pure</span>: the world back, unchanged</div>
      <div><span style={{fontFamily: MONO, color: C.blue}}>bind</span>: the changed world into the next action</div>
    </div>
    {/* the clubhouse window */}
    <div style={{position: 'absolute', left: WIN.x - 26, top: WIN.y - 26, width: WIN.w + 52, height: WIN.h + 52, borderRadius: 10, background: '#3b2c22', boxShadow: '0 20px 50px rgba(0,0,0,0.55)'}} />
    {snow ? <Fx x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} effects={[snowFall({time: st, flakes: 3600, size: 4.6, speed: 70, wind: 18, seed: 11, opacity: S.ease('univ', 24)})]}>{pane}</Fx>
      : <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: 'hidden'}}>{pane}</div>}
    <Svg>
      <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="none" stroke="#5a4433" strokeWidth={8} />
      <line x1={WIN.x + WIN.w / 2} y1={WIN.y} x2={WIN.x + WIN.w / 2} y2={WIN.y + WIN.h} stroke="#5a4433" strokeWidth={14} />
      <line x1={WIN.x} y1={WIN.y + WIN.h * 0.38} x2={WIN.x + WIN.w} y2={WIN.y + WIN.h * 0.38} stroke="#5a4433" strokeWidth={12} />
      <rect x={WIN.x - 50} y={WIN.y + WIN.h + 26} width={WIN.w + 100} height={30} rx={6} fill="#6b4f3a" />
      <rect x={WIN.x - 50} y={WIN.y + WIN.h + 50} width={WIN.w + 100} height={8} fill="rgba(0,0,0,0.35)" />
      {/* the token on the sill; on "twice" a new one rolls in and the old one fades away */}
      <Token x={tk.x - sw * 70} y={tk.y} r={24} id="w0" o={(1 - sw) * S.ease('basic', 14)} />
      {sw > 0 ? <Token x={lerp(tk.x + 170, tk.x, sw)} y={tk.y} r={24} shade={0.45} id="w1" o={Math.min(1, sw * 3)} /> : null}
      {stand > 0 ? <circle cx={tk.x} cy={tk.y} r={36} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={stand} /> : null}
    </Svg>
    <Lab x={tk.x + 48} y={tk.y + 46} s={24} c={C.teal} o={stand} wt={700}>a stand-in</Lab>
    <Lab x={WIN.x + 16} y={WIN.y + WIN.h + 74} s={22} c={C.dim} o={S.ease('univ', 14)} wt={600}>the real world, in all its detail</Lab>
    <Illus x={WIN.x + WIN.w + 40} y={WIN.y - 26} o={S.ease('put', 14)} />
  </>);
};
