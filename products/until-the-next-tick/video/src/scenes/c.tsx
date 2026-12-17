// Chapters 2–3: 4-1 (the maker's drawing), 4-2 (one type, many planets), 5-1 (a ring with no gate).
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap, geo} from '../pat';
import {Defs, Ring, Planet, notchAngle, orb, Lbl, TIMER, TIMER2, TIMER2_USE, TIMER_BODY, BRASS, BRASS_D, BRASS_L, clamp01, mix, bell, smooth} from '../orrery';

// ---------------------------------------------------------------- 4-1 · the maker's drawing
const INK = '#2b2a26', INK_V = '#5b3fb5', INK_G = '#8a5a00';
const SX = 100, SY = 250, SW = 880, SH = 540;
export const S0201: React.FC = () => {
  const S = useS();
  const lh = 48, x0 = SX + 90, y0 = SY + 64;
  const rivet = (i: number, at: string, c: string, tag: string) => {
    if (!S.on(at)) return null;
    const p = S.sp(at, 0, {damping: 10, stiffness: 160});
    return (
      <div key={at} style={{position: 'absolute', left: SX + 40, top: y0 + i * lh + 8, color: C.text}}>
        <div style={{width: 26, height: 26, borderRadius: 99, background: `radial-gradient(circle at 35% 35%, ${BRASS_L}, ${BRASS} 55%, ${BRASS_D})`, transform: `scale(${p})`, boxShadow: '0 2px 4px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: 640, top: -2, fontFamily: FONT, fontSize: 23, fontWeight: 800, color: c, whiteSpace: 'nowrap', opacity: clamp01(p)}}>{tag}</div>
      </div>
    );
  };
  const codeLines: {t: string; c: string; w?: number}[] = [
    {t: 'task type Timer', c: INK, w: 700},
    {t: '--# global in out P.State;', c: INK_V, w: 700},
    {t: '--# derives P.State from P.State;', c: INK_V, w: 700},
    {t: 'is', c: INK, w: 700},
    {t: '   pragma Priority (10);', c: INK_G, w: 700},
    {t: 'end Timer;', c: INK, w: 700},
  ];
  const specP = S.ease('spec', 18);
  const protP = S.lin('prot', 12);
  const cw = 28 * 0.6;
  return (
    <>
      <Title at="code">Declaring a task</Title>
      {/* the package spec outline, and the closed body beside it */}
      {S.on('spec') ? (
        <div style={{position: 'absolute', left: SX - 22, top: SY - 46, width: SW + 44, height: SH + 68, borderRadius: 18, border: `3px dashed ${rgba(C.slate, 0.85)}`, opacity: specP, color: C.text}}>
          <div style={{position: 'absolute', left: 18, top: 8, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.slate}}>package P · specification</div>
        </div>
      ) : null}
      <In at="spec" d={14} x={1080} y={210} from="fade">
        <div style={{width: 420, height: 170, borderRadius: 18, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.4)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
          <svg width={34} height={40} viewBox="0 0 28 32"><rect x={3} y={13} width={22} height={17} rx={3} fill="none" stroke={C.dim} strokeWidth={3} /><path d="M8 13 V9 a6 6 0 0 1 12 0 V13" fill="none" stroke={C.dim} strokeWidth={3} /></svg>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim, marginTop: 8}}>package body P</div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>not needed</div>
        </div>
      </In>
      {/* the working drawing */}
      <In at="code" x={SX} y={SY} from="up">
        <div style={{position: 'relative', width: SW, height: SH, borderRadius: 6, background: 'linear-gradient(180deg,#f4ecd8,#e9dfc5)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', color: INK}}>
          <div style={{position: 'absolute', inset: 14, border: `2px solid ${rgba(INK, 0.55)}`}} />
          <div style={{position: 'absolute', inset: 20, border: `1px solid ${rgba(INK, 0.3)}`}} />
          {codeLines.map((L, i) => (
            <div key={i} style={{position: 'absolute', left: 90, top: 64 + i * lh, fontFamily: MONO, fontSize: 28, lineHeight: `${lh}px`, fontWeight: L.w, color: L.c, whiteSpace: 'pre'}}>{L.t}</div>
          ))}
          <div style={{position: 'absolute', right: 20, bottom: 20, width: 380, height: 78, borderLeft: `2px solid ${rgba(INK, 0.55)}`, borderTop: `2px solid ${rgba(INK, 0.55)}`, padding: '8px 14px', boxSizing: 'border-box', color: INK}}>
            <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 800, color: INK}}>task type Timer</div>
            <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 600, color: rgba(INK, 0.75)}}>package spec</div>
          </div>
          {/* P.State outlined teal: protected in this example */}
          {S.on('prot') ? [1, 2].map(i => {
            const col = codeLines[i].t.indexOf('P.State');
            return <div key={i} style={{position: 'absolute', left: 90 + col * cw - 5, top: 64 + i * lh + 6, width: 7 * cw + 10, height: lh - 12, borderRadius: 8, border: `3px solid ${C.teal}`, opacity: protP}} />;
          }) : null}
        </div>
      </In>
      {rivet(4, 'prio', '#8a5a00', 'required')}
      {rivet(1, 'glob', INK_V, 'required')}
      {rivet(2, 'der', INK_V, 'for flow analysis')}
      {/* no arithmetic in the pragma */}
      <In at="arith" x={1080} y={420} from="up">
        <div style={{width: 700, padding: '20px 24px', boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.red, textDecoration: 'line-through', textDecorationThickness: 3}}>pragma Priority (5 + 5);</div>
          <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 700, color: C.red, margin: '2px 0 14px'}}>no operators in a priority</div>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.green}}>Ten : constant := 5 + 5;</div>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.green}}>pragma Priority (Ten);</div>
        </div>
      </In>
      <Illus x={1080} y={660} at="arith" d={10} t="for example" />
      <Lbl at="glob" d={20} x={1080} y={730} w={700} c={C.dim} s={24}>with no globals, a task could only use up clock ticks</Lbl>
      <Lbl at="prot" d={10} x={SX} y={SY + SH + 40} c={C.teal} s={26}>P.State: protected in this example</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · one type, many planets
export const S0202: React.FC = () => {
  const S = useS();
  const OX = 1500, OY = 330;
  const plate = S.ease('sub', 18, 6);
  const roll = S.ease('obj', 34, 4);
  const [mx, my] = [1240, 640];
  const [px, py] = orb(OX, OY, 220, Math.PI * 0.6);
  const rx = mix(mx + 40, px, roll), ry = mix(my - 30, py, roll) - bell(roll) * 90;
  const U = geo(26, true);
  const typeCol = '--# own task TheTimer : '.length;
  const mod = S.on('mod');
  return (
    <>
      <Title at="code">One type, many planets</Title>
      <Src x={100} y={190} w={820} s={26} title="a task type" lines={TIMER2} at="code" hl={[{at: 'code', a: 1, b: 1, c: C.gold, until: 'sub'}, {at: 'code', a: 5, b: 5, c: C.gold, until: 'sub'}]} />
      <Src x={100} y={520} w={820} s={26} title="its subtype and object" lines={TIMER2_USE.map((l, i) => ({...l, at: i === 0 ? 'sub' : i === 1 ? 'obj' : 'own'}))} at="sub">
        {S.on('type') ? (
          <>
            <div style={{position: 'absolute', left: U.padL + typeCol * U.cw - 4, top: U.th + U.pt + 2 * U.lh + 4, width: 6 * U.cw + 8, height: U.lh - 8, borderRadius: 6, border: `3px solid ${C.green}`, opacity: S.lin('type', 10)}} />
          </>
        ) : null}
      </Src>
      <In at="type" d={10} x={100} y={720} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.red, textDecoration: 'line-through', textDecorationThickness: 3}}>--# own task TheTimer : SameAsTimer;</div>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.green}}>the type, not the subtype</div>
        </div>
      </In>
      {/* the small orrery and the mould on the workbench */}
      <Svg>
        <Defs />
        <Ring cx={OX} cy={OY} r={140} n={8} />
        <Ring cx={OX} cy={OY} r={220} n={10} />
        <circle cx={OX} cy={OY} r={20} fill="url(#sunG)" />
        <Planet cx={OX} cy={OY} r={140} a={notchAngle(S.f, 16, 8, 0.45, 0.3)} size={16} />
        {/* the empty arm waiting for its planet */}
        {!S.on('obj', 34) ? <line x1={OX} y1={OY} x2={px} y2={py} stroke={BRASS} strokeWidth={3} opacity={0.75} /> : null}
        {S.on('obj', 34) ? <Planet cx={OX} cy={OY} r={220} a={Math.PI * 0.6} size={24} /> : null}
        {/* workbench and mould */}
        <rect x={1060} y={690} width={760} height={16} rx={4} fill={BRASS_D} />
        <rect x={mx - 70} y={my - 50} width={220} height={56} rx={10} fill="url(#brassG)" stroke={BRASS_D} strokeWidth={2} />
        <ellipse cx={mx + 40} cy={my - 50} rx={40} ry={12} fill="#3a2f18" />
        <text x={mx + 40} y={my + 46} textAnchor="middle" fontFamily={FONT} fontSize={20} fontWeight={700} fill={C.dim}>Timer2 (the type)</text>
        {S.on('sub') ? (
          <g transform={`translate(${mx + 40} ${mix(my - 170, my - 64, plate)})`} opacity={1 - 0.6 * roll}>
            <rect x={-30} y={-18} width={60} height={36} rx={6} fill={C.gold} stroke={BRASS_D} strokeWidth={2} />
            <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.bg}>10</text>
          </g>
        ) : null}
        {S.on('obj') && !S.on('obj', 34) ? <circle cx={rx} cy={ry} r={24} fill="url(#planetB)" /> : null}
      </Svg>
      <Lbl at="sub" d={10} x={1100} y={500} c={C.gold} s={22}>the subtype supplies the priority</Lbl>
      <Lbl at="own" x={1250} y={440} c={C.text} s={22}>TheTimer, on its arm</Lbl>
      {/* a modifier reaches only the next name */}
      <In at="mod" x={100} y={800} from="up">
        <div style={{position: 'relative', padding: '14px 20px', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet, whiteSpace: 'pre'}}>--# own in X, Y : Integer;</div>
          {mod ? (
            <svg width={560} height={40} style={{position: 'absolute', left: 20, top: 58}}>
              <path d={`M${10 * 18} 4 L${10 * 18} 16 L${12 * 18} 16 L${12 * 18} 4`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('mod', 10, 8)} />
            </svg>
          ) : null}
        </div>
      </In>
      <Lbl at="mod" d={14} x={640} y={820} c={C.gold} s={24}>in reaches X only</Lbl>
      <Lbl at="mod" d={24} x={640} y={856} c={C.dim} s={24}>Y: not in</Lbl>
      {/* never inside a record */}
      <In at="lib" x={1180} y={800} from="pop">
        <div style={{position: 'relative', width: 560, height: 150, color: C.text}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 200, height: 110, borderRadius: 14, border: `3px dashed ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 40, height: 40, borderRadius: 99, background: 'radial-gradient(circle at 35% 30%, #d6e8ff, #6aa9ff 55%, #2a4f86)'}} />
          </div>
          <div style={{position: 'absolute', left: -6, top: 50, width: 212, height: 5, background: C.red, transform: 'rotate(-22deg)'}} />
          <div style={{position: 'absolute', left: 0, top: 116, fontFamily: MONO, fontSize: 20, color: C.dim}}>record</div>
          <div style={{position: 'absolute', left: 230, top: 24, width: 330, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red}}>not inside records, parameters or results</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 5-1 · a ring with no gate
const BX = 1430, BY = 380, BR = 300;
const GX = 1430, GY = 790, GR = 190;
export const S0301: React.FC = () => {
  const S = useS();
  const ringDraw = S.ease('ring', 26, 10);
  // the big ring's planet: steps notch to notch; during the walk-through, synced with the code
  const W = 48;   // frames per step in the walk
  const tw = S.on('walk') ? S.f - S.at('walk') : 0;
  const a = S.on('walk') ? notchAngle(tw, W, 12, 0.66, Math.PI / 2) : notchAngle(Math.max(0, S.f - S.at('ring', 30)), 18, 12, 0.45, Math.PI / 2);
  const phase = S.on('walk') ? (tw % W) / W : 0;
  const flash = S.on('walk') ? bell(clamp01((phase - 0.3) / 0.3)) : 0;
  const k = Math.floor(tw / W);
  const hlLine = !S.on('walk') ? -1 : phase < 0.3 ? 7 : phase < 0.62 ? 8 : 9;
  const hlAt = S.on('walk') ? S.at('walk') + k * W + (hlLine === 7 ? 0 : hlLine === 8 ? Math.round(0.3 * W) : Math.round(0.62 * W)) : 0;
  // the gated ring: one lap, then off through the gap, then breaking up
  const gOn = S.on('exit');
  const tg = gOn ? S.f - S.at('exit') : 0;
  const lap = 56, fly = 30;
  const gapA = Math.PI * 0.12;   // gap centred at angle 0 (the right side)
  let gx = 0, gy = 0, gone = 0;
  if (gOn) {
    if (tg < lap) { const aa = gapA + (2 * Math.PI - 2 * gapA) * smooth(tg / lap); [gx, gy] = orb(GX, GY, GR, aa); }
    else { const u = clamp01((tg - lap) / fly); const [ex, ey] = orb(GX, GY, GR, 2 * Math.PI - gapA); gx = ex + u * 260; gy = ey + u * 40; gone = u; }
  }
  const pix = gOn ? clamp01((tg - lap - fly * 0.4) / 40) : 0;
  const gFade = 1 - S.lin('refine', 16);
  const FXB = {x: 1520, y: 640, w: 400, h: 300};
  const loopHl = {at: 'code', a: 6, b: 10, c: C.gold, until: 'walk'};
  return (
    <>
      <Title at="code">A body that never ends</Title>
      <Src x={100} y={190} w={950} s={26} title="its body" lines={TIMER_BODY} at="code"
        hl={[loopHl as any, ...(hlLine > 0 ? [{at: hlAt, a: hlLine, b: hlLine, c: hlLine === 8 ? C.gold : C.blue}] : [])]} />
      <Lbl at="ring" x={100} y={710} c={C.gold} s={26}>the last statement: a plain loop</Lbl>
      <Lbl at="ring" d={14} x={100} y={748} c={C.dim} s={24}>no exit, no while, no way out</Lbl>
      <Lbl at="refine" x={100} y={810} w={880} c={C.text} s={24}>hidden state? the body repeats its globals in terms of the hidden parts</Lbl>
      <Svg>
        <Defs />
        {S.on('ring') ? <Ring cx={BX} cy={BY} r={BR} n={12} draw={ringDraw} color={C.gold} w={4} /> : null}
        {S.on('ring') ? <circle cx={BX} cy={BY} r={22} fill="url(#sunG)" opacity={ringDraw} /> : null}
        {S.on('ring', 24) ? <Planet cx={BX} cy={BY} r={BR} a={a} size={26} flash={flash} /> : null}
        {gOn ? (
          <g opacity={gFade * S.lin('exit', 10)}>
            <Ring cx={GX} cy={GY} r={GR} n={10} gap={[-gapA, gapA]} a0={Math.PI / 2} color={C.slate} />
            <circle cx={GX} cy={GY} r={16} fill="url(#sunG)" />
            {tg < lap ? <line x1={GX} y1={GY} x2={gx} y2={gy} stroke={C.slate} strokeWidth={3} opacity={0.7} /> : null}
            {gone < 0.5 && tg < lap + fly * 0.4 ? <circle cx={gx} cy={gy} r={22} fill="url(#planetB)" /> : null}
            <text x={GX + 40} y={GY - GR * 0.36 - 22} fontFamily={MONO} fontSize={24} fontWeight={700} fill={C.red}>exit when Done;</text>
          </g>
        ) : null}
      </Svg>
      {/* the planet breaking up as it leaves the gated ring */}
      {gOn && tg >= lap + fly * 0.4 && gFade > 0.02 ? (
        <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} style={{opacity: gFade * (1 - clamp01((pix - 0.85) / 0.15))}} effects={pix > 0.01 ? [radialProgressivePixelate({center: [clamp01((gx - FXB.x) / FXB.w), clamp01((gy - FXB.y) / FXB.h)], width: 0.9, height: 1.2, start: 0, startBlockSize: 4 + 40 * pix, endBlockSize: 8 + 70 * pix})] : []}>
          <div style={{position: 'absolute', left: gx - FXB.x - 22 - 30 * pix, top: gy - FXB.y - 22 - 30 * pix, width: 44 + 60 * pix, height: 44 + 60 * pix, borderRadius: 99, background: 'radial-gradient(circle at 35% 30%, #d6e8ff, #6aa9ff 55%, #2a4f86)', opacity: 1 - 0.4 * pix}} />
        </Fx>
      ) : null}
      {gFade > 0.01 ? <div style={{opacity: gFade, color: C.text}}><Illus x={1040} y={940} at="exit" d={6} t="for example" /></div> : null}
      <Lbl at="impl" x={1040} y={880} c={C.red} s={28} out="refine">a task that ends: implementation-defined</Lbl>
      {S.on('walk') ? (
        <Lbl at="walk" x={BX - 330} y={BY + BR * 0.36 + 60} w={660} c={hlLine === 8 ? C.gold : C.blue} s={26} center>
          {hlLine === 7 ? 'wait at the notch: delay until NextPeriod' : hlLine === 8 ? 'do the work: P.ProcessTheState' : 'advance one period'}
        </Lbl>
      ) : null}
      {void k}
    </>
  );
};
void T; void Cap; void In; void rgba;
