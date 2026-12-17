// Scenes for section 1: What Creusot does (S1-1, S1-2)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H} from '../kit';
import {Illus} from '../fx';
import {Analyser, Bench, Lead, Prompt, txt, lerp, clamp01, bell, typed} from '../motifs';

// ---------------------------------------------------------------- the still (S1-1, and small in S5-1)
/** The still: a round flask of Rust fitted under a slate column whose gooseneck drips into a mould. */
export const Still: React.FC<{x: number; y: number; s?: number; flask?: number; fit?: number; rise?: number; coma?: number; o?: number; outline?: number; labels?: boolean; tag2?: number}> = ({x, y, s = 1, flask = 1, fit = 1, rise = 1, coma = 1, o = 1, outline = 0, labels = true, tag2 = 0}) => {
  // local frame: 470 wide, base at y 440 (the bench)
  const fx = lerp(20, 110, fit);
  const ol = 1 - outline;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 470, height: 440, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o}}>
      <svg width={470} height={440} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {/* column and gooseneck */}
        <rect x={190} y={60} width={70} height={330} rx={12} fill={rgba('#4a5160', ol)} stroke={C.slate} strokeWidth={3} />
        <rect x={198} y={390 - 322 * rise} width={54} height={322 * rise} rx={8} fill={rgba(C.blue, 0.35 * ol)} />
        <path d="M225,60 C225,10 330,10 360,60 L400,330" fill="none" stroke={C.slate} strokeWidth={12} strokeLinecap="round" />
        <path d="M225,60 C225,10 330,10 360,60 L400,330" fill="none" stroke={rgba(C.blue, 0.6 * rise * ol)} strokeWidth={5} strokeLinecap="round" />
        {/* the mould */}
        <rect x={340} y={340} width={120} height={70} rx={8} fill={rgba('#262a33', ol)} stroke={C.slate} strokeWidth={3} />
        {coma > 0 ? <rect x={350} y={350 + 50 * (1 - coma)} width={100} height={50 * coma} rx={6} fill={rgba('#8b93a5', ol)} /> : null}
        {/* the flask */}
        {flask > 0 ? (
          <g transform={`translate(${fx}, 0)`} opacity={Math.min(1, flask * 2)}>
            <path d="M40,250 V300 A60,60 0 1 0 100,300 V250 Z" fill={rgba(C.blue, 0.08)} stroke={C.blue} strokeWidth={3.5} transform="translate(-0, 0)" />
            <path d={`M${70 - 56},${360 - 30} A58,58 0 0 0 ${70 + 56},${360 - 30} Z`} fill={rgba(C.blue, 0.5 * (1 - 0.6 * rise) * ol)} />
          </g>
        ) : null}
      </svg>
      {labels ? (
        <>
          <div style={{position: 'absolute', left: fx - 40, top: 460, width: 220, textAlign: 'center', opacity: flask * ol + outline * 0.5, ...txt(26, 600, C.blue)}}>your crate</div>
          <div style={{position: 'absolute', left: -10, top: 110, width: 192, textAlign: 'right', ...txt(24, 700, C.slate, true), opacity: fit}}>creusot-rustc</div>
          {coma > 0 ? <div style={{position: 'absolute', left: 300, top: 460, width: 200, textAlign: 'center', opacity: coma}}>
            <div style={{...txt(28, 700, '#c9ced8', true)}}>Coma</div>
            {tag2 > 0 ? <div style={{...txt(22, 600, C.slate), opacity: tag2}}>Why3 platform</div> : null}
          </div> : null}
        </>
      ) : null}
    </div>
  );
};

// ---------------------------------------------------------------- S1-1 · Rust in, goals out
export const F03: React.FC = () => {
  const S = useS();
  const dimAll = S.ease('33.44s', 16);
  const ol = dimAll;
  // the Coma block: condensed in the mould, then clamped in the microtome
  const toClamp = S.ease('s1', 18);
  const MX = 600, MY = 440; // microtome local origin
  const AX = 1300, AY = 560; // analyser
  const pass = S.on('14.64s') ? S.ease('14.64s', 20) : 0;
  // slides: four teal sections, peeled one by one from "small"
  const NS = 4;
  const slideP = (i: number) => S.on('16.56s') ? S.ease('16.56s', 12, i * 10) : 0;
  const up = S.on('19.20s') ? S.ease('19.20s', 14) * (1 - S.ease('20.56s', 14)) : 0;
  const load = S.ease('22.32s', 20);
  const trayIn = S.ease('23.60s', 18);
  const slideHome = (i: number) => ({x: 880 + i * 92, y: 812});
  const slideTray = (i: number) => ({x: AX + 60 + i * 100, y: AY + 222 + (1 - trayIn) * 77 + 14});
  const scan = (i: number) => S.on('30.80s') ? S.lin('30.80s', 6, i * 7) : 0;
  return (
    <>
      <H color={C.slate}>Rust in, goals out</H>
      <Bench y={880} />
      <div style={{opacity: 1 - 0.7 * dimAll}}>
        <Still x={70} y={440} flask={S.on('4.16s') ? S.sp('4.16s') : 0} fit={S.ease('5.52s', 16)} rise={S.ease('5.52s', 30, 6)} coma={S.on('6.64s') ? S.ease('6.64s', 14) * (1 - toClamp) : 0} tag2={S.lin('11.04s', 10) * (1 - toClamp)} outline={ol} />
        {/* the microtome */}
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: MX, top: MY, width: 560, height: 440, opacity: S.lin('s1', 10)}}>
            <svg width={560} height={440} style={{position: 'absolute', overflow: 'visible'}}>
              <rect x={20} y={380} width={250} height={60} rx={10} fill={rgba('#3a404c', 1 - ol)} stroke={C.slate} strokeWidth={3} />
              <rect x={40} y={300} width={110} height={80} rx={8} fill={rgba('#4a5160', 1 - ol)} stroke={C.slate} strokeWidth={3} />
              {/* the Coma block in its clamp */}
              <rect x={150} y={lerp(320, 312, toClamp)} width={70} height={56} rx={5} fill="#8b93a5" opacity={toClamp} />
              {/* the blade arm */}
              <g transform={`translate(${236 + 0}, ${lerp(250, 390, pass > 0 && pass < 1 ? pass : 0)})`}>
                <rect x={-6} y={-90} width={12} height={90} fill={C.slate} />
                <rect x={-34} y={-4} width={68} height={10} rx={3} fill="#d9dde6" />
              </g>
            </svg>
            <div style={{position: 'absolute', left: 20, top: 460, width: 250, textAlign: 'center', ...txt(28, 700, C.slate, true)}}>Why3</div>
          </div>
        ) : null}
      </div>
      {/* the Coma block travelling from the mould to the clamp */}
      {S.on('s1') && toClamp < 1 ? <div style={{position: 'absolute', left: lerp(70 + 350, MX + 150, toClamp), top: lerp(440 + 350, MY + 312, toClamp), width: lerp(100, 70, toClamp), height: lerp(50, 56, toClamp), borderRadius: 6, background: '#8b93a5'}} /> : null}
      {/* the analyser */}
      {S.on('s2') ? (
        <div style={{opacity: S.lin('s2', 10)}}>
          <Analyser x={AX} y={AY} o={1 - 0.7 * dimAll} outline={ol}
            carts={[{t: 'Alt-Ergo', p: S.on('26.24s') ? S.sp('26.24s') : 0}, {t: 'Z3', p: S.on('27.36s') ? S.sp('27.36s') : 0}, {t: 'CVC5', p: S.on('28.32s') ? S.sp('28.32s') : 0}]}
            tray={S.on('22.32s') ? lerp(0.3, 1, trayIn) : 0} trayLabel={S.on('22.32s') ? 'Why3find' : undefined}
            screen={trayIn > 0.5 ? (
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
                {Array.from({length: NS}, (_, i) => <div key={i} style={{width: 92, height: 40, borderRadius: 4, background: rgba(C.teal, 0.25), border: `3px solid ${scan(i) > 0 ? C.green : rgba(C.teal, 0.8)}`, boxShadow: scan(i) > 0 ? `0 0 12px ${rgba(C.green, 0.6)}` : undefined}} />)}
              </div>
            ) : null} />
          {S.on('29.68s') ? <div style={{position: 'absolute', left: AX + 30, top: AY - 120, opacity: S.lin('29.68s', 10) * (1 - 0.7 * dimAll), ...txt(24, 600, C.dim)}}>also CVC4, Colibri2</div> : null}
        </div>
      ) : null}
      {/* the slides: peeled off, one pushed up close, then loaded onto the tray */}
      {Array.from({length: NS}, (_, i) => {
        const p = slideP(i);
        if (p <= 0 || trayIn >= 1) return null;
        const h = slideHome(i), t = slideTray(i);
        const sx = lerp(MX + 160, h.x, p), sy = lerp(MY + 320, h.y, p);
        let x = lerp(sx, t.x, load), y = lerp(sy, t.y, load);
        let sc = 1;
        if (i === 1 && up > 0) { x = lerp(x, 760, up); y = lerp(y, 330, up); sc = lerp(1, 4, up); }
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 80, height: 36, transform: `scale(${sc})`, transformOrigin: '0 0', opacity: 1 - 0.7 * dimAll}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 3, background: rgba('#dfe8f0', 0.18), border: `2px solid ${rgba('#dfe8f0', 0.55)}`}} />
            <div style={{position: 'absolute', left: 22, top: 8, width: 36, height: 20, borderRadius: 10, background: rgba(C.teal, 0.75)}} />
          </div>
        );
      })}
      {up > 0.05 ? (
        <>
          <div style={{position: 'absolute', left: 760, top: 490, width: 320, textAlign: 'center', opacity: up, ...txt(32, 600, C.teal), whiteSpace: 'normal'}}>one thing in your code is right</div>
          <div style={{opacity: up}}><Illus x={1110} y={340} /></div>
        </>
      ) : null}
      {S.on('s1') ? <div style={{position: 'absolute', left: 860, top: 900, width: 400, ...txt(24, 600, C.teal), opacity: slideP(0) * (1 - load) * (1 - 0.7 * dimAll)}}>goals: thin sections</div> : null}
      {/* one switch for the whole thing */}
      {S.on('34.36s') ? (
        <>
          <Lead x1={960} y1={660} x2={330} y2={560} at="34.36s" d={8} c={C.slate} w={3} bend={-40} />
          <Lead x1={960} y1={660} x2={820} y2={760} at="34.36s" d={8} c={C.slate} w={3} />
          <Lead x1={960} y1={660} x2={AX + 10} y2={AY + 120} at="34.36s" d={8} c={C.slate} w={3} bend={30} />
          <div style={{position: 'absolute', left: 790, top: 640 + (1 - S.sp('34.36s')) * 80, width: 340, height: 170, opacity: S.lin('34.36s', 8)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.text}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}} />
            <div style={{position: 'absolute', left: 140, top: 18, width: 60, height: 70, borderRadius: 10, background: '#1b1e24', border: `2px solid ${C.slate}`}}>
              <div style={{position: 'absolute', left: 14, top: 8, width: 32, height: 30, borderRadius: 6, background: C.green}} />
            </div>
            <div style={{position: 'absolute', left: 0, top: 104, width: 340, textAlign: 'center', ...txt(34, 700, C.text, true)}}>{typed('cargo creusot', S.lin('36.72s', 16))}</div>
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1-2 · Getting the tools
const Bottle: React.FC<{x: number; y: number; c: string; p: number}> = ({x, y, c, p}) => p > 0 ? (
  <svg style={{position: 'absolute', left: x, top: y - (1 - clamp01(p)) * 50, opacity: Math.min(1, p * 2), overflow: 'visible'}} width={60} height={130}>
    <rect x={20} y={0} width={20} height={22} rx={3} fill={C.slate} />
    <path d="M14,22 H46 V40 C58,48 58,52 58,62 V122 A6,6 0 0 1 52,128 H8 A6,6 0 0 1 2,122 V62 C2,52 2,48 14,40 Z" fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
    <rect x={8} y={74} width={44} height={30} rx={3} fill={rgba('#efe9de', 0.85)} />
  </svg>
) : null;

export const F04: React.FC = () => {
  const S = useS();
  const tog = S.ease('s1', 22);
  const SP = [120, 720, 1320], SY = 500, SW = 480, SH = 360;
  // after s1: the three spots slide together, smaller, on the left
  const spot = (i: number) => ({x: lerp(SP[i], 60 + i * 370, tog), y: lerp(SY, 520, tog), s: lerp(1, 0.75, tog)});
  const lid = S.ease('2.88s', 16);
  const fill = S.on('4.96s') ? S.ease('4.96s', 12) : 0;
  const carts = S.on('6.32s') ? S.sp('6.32s') : 0;
  const shell = S.ease('9.36s', 16);
  const strike = S.ease('11.12s', 12);
  const SPOT_LAB = [<><span style={{fontFamily: MONO}}>INSTALL</span> script</>, 'Nix', 'by hand'];
  return (
    <>
      <H color={C.slate}>Getting the tools</H>
      <Bench y={880} />
      <Illus x={1600} y={150} at="1.48s" />
      {[0, 1, 2].map(i => {
        const p = spot(i);
        const on = S.on('1.48s');
        if (!on) return null;
        return (
          <div key={i} style={{position: 'absolute', left: p.x, top: p.y, width: SW, height: SH, transform: `scale(${p.s})`, transformOrigin: '0 0', opacity: S.lin('1.48s', 10, i * 4)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, border: `3px dashed ${rgba(C.slate, 0.55)}`}} />
            <div style={{position: 'absolute', left: 0, top: SH + 22, width: SW, textAlign: 'center', ...txt(32, 700, C.text)}}>{SPOT_LAB[i]}</div>
            {i === 0 && S.on('2.88s') ? (
              <div style={{position: 'absolute', left: 40, top: 40, width: 400, height: 290, opacity: S.lin('2.88s', 8)}}>
                {/* the case: base with foam cut-outs, lid hinged open */}
                <div style={{position: 'absolute', left: 0, top: 110, width: 400, height: 180, borderRadius: 14, background: '#3b414e', border: `3px solid ${C.slate}`}} />
                <div style={{position: 'absolute', left: 16, top: 124, width: 368, height: 152, borderRadius: 8, background: '#22252c'}} />
                {[{x: 30, w: 90, c: C.blue, f: fill}, {x: 134, w: 110, c: C.slate, f: fill}, {x: 258, w: 112, c: C.teal, f: fill}].map((k, j) => (
                  <div key={j} style={{position: 'absolute', left: k.x, top: 138, width: k.w, height: 70, borderRadius: 8, border: `2px solid ${rgba('#000', 0.6)}`, background: k.f > 0 ? rgba(k.c, 0.6 * k.f) : '#16181d'}} />
                ))}
                {[0, 1, 2].map(j => (
                  <div key={'c' + j} style={{position: 'absolute', left: 50 + j * 110, top: 222, width: 80, height: 40, borderRadius: 6, border: `2px solid ${rgba('#000', 0.6)}`, background: '#16181d'}}>
                    {carts > 0 ? <div style={{position: 'absolute', inset: 2, borderRadius: 4, background: '#59606f', transform: `translateY(${(1 - clamp01(carts)) * -40}px)`, opacity: Math.min(1, carts * 2)}} /> : null}
                  </div>
                ))}
                <div style={{position: 'absolute', left: 0, top: 110 - 100 * lid, width: 400, height: 100 * lid + 2, borderRadius: 14, background: 'linear-gradient(180deg, #4a5160, #3b414e)', border: `3px solid ${C.slate}`, boxSizing: 'border-box'}} />
              </div>
            ) : null}
            {i === 1 && S.on('8.08s') ? (
              <div style={{position: 'absolute', left: 60, top: 40, width: 360, height: 300, opacity: S.lin('8.08s', 8), transform: `translateY(${(1 - S.sp('8.08s')) * 30}px)`}}>
                <div style={{position: 'absolute', left: 20, top: 20, width: 320, height: 260, borderRadius: 26, background: rgba('#dfe8f0', 0.08), border: `3px solid ${rgba('#dfe8f0', 0.5)}`}} />
                <div style={{position: 'absolute', left: 20, top: 20, width: 320, height: 22, background: `repeating-linear-gradient(90deg, ${rgba('#dfe8f0', 0.5)} 0 10px, transparent 10px 20px)`, borderRadius: '26px 26px 0 0'}} />
                {[C.blue, C.slate, C.teal].map((c, j) => <div key={j} style={{position: 'absolute', left: 64 + j * 82, top: 110, width: 66, height: 90, borderRadius: 10, background: rgba(c, 0.5)}} />)}
                {shell > 0 ? <div style={{position: 'absolute', left: 48, top: 92, width: 264 * shell + 4, height: 126, borderRadius: 14, border: `3px dashed ${C.slate}`, opacity: shell}} /> : null}
                {shell > 0 ? <div style={{position: 'absolute', left: 52, top: 228, ...txt(26, 700, C.slate, true), opacity: shell}}>shell</div> : null}
                {S.on('11.12s') ? (
                  <div style={{position: 'absolute', left: 230, top: 222, opacity: S.lin('11.12s', 8)}}>
                    <svg width={44} height={44} style={{position: 'absolute', left: 0, top: 0}}><rect x={4} y={8} width={36} height={30} rx={4} fill="none" stroke={C.dim} strokeWidth={3} /><path d="M4,14 H18 L22,8" stroke={C.dim} strokeWidth={3} fill="none" /></svg>
                    <svg width={60} height={60} style={{position: 'absolute', left: -8, top: -8, overflow: 'visible'}}><line x1={0} y1={52} x2={60 * strike} y2={52 - 52 * strike} stroke={C.red} strokeWidth={4} strokeLinecap="round" /></svg>
                    <div style={{position: 'absolute', left: -60, top: 50, width: 170, textAlign: 'center', ...txt(24, 600, C.dim)}}>no checkout</div>
                  </div>
                ) : null}
              </div>
            ) : null}
            {i === 2 ? [C.blue, C.slate, C.teal, C.slate, C.violet].map((c, j) => <Bottle key={j} x={60 + j * 76} y={190} c={c} p={S.on('14.24s', j * 4) ? S.sp('14.24s', j * 4) : 0} />) : null}
          </div>
        );
      })}
      {/* cargo creusot version and its stock label */}
      <In at="s1" d={10} x={1200} y={290} from="fade">
        <Prompt x={0} y={0} t="cargo creusot version" p={S.lin('17.28s', 16)} s={34} w={660} />
      </In>
      {S.on('19.44s') ? (
        <div style={{position: 'absolute', left: 1200, top: 400, width: 660, opacity: S.lin('19.44s', 8)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 660, height: 330, borderRadius: 10, background: '#efe9de', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 30, top: 22, ...txt(22, 800, '#7a7060'), letterSpacing: 2.5, textTransform: 'uppercase'}}>stock label</div>
          {[['19.44s', 'Creusot version'], ['20.72s', 'nightly toolchain'], ['23.76s', 'tool versions']].map(([k, t], j) => S.on(k) ? (
            <div key={k} style={{position: 'absolute', left: 30, top: 74 + j * 76, width: 600, borderBottom: '2px solid #c9c0ad', paddingBottom: 10, ...txt(38, 600, '#2b2620'), clipPath: `inset(0 ${(1 - S.lin(k, 10)) * 100}% 0 0)`}}>{t}<span style={{...txt(30, 500, '#9a8f7a', true)}}>{'  …'}</span></div>
          ) : null)}
          <Illus x={500} y={344} t="sketch" />
        </div>
      ) : null}
    </>
  );
};
