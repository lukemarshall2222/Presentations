// Scenes for section 10: Outro
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, rgba, useS} from '../kit';
import {Illus, Fx, Layer, Term, Gear, BG, Ledger, Tick, Tx, lerp, cl, txt} from '../motifs';

const Part: React.FC<{c: string; t: string; sub: string}> = ({c, t, sub}) => (
  <div style={{width: 150, height: 150, borderRadius: 18, background: rgba(c, 0.16), border: `3px solid ${c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.4)'}}>
    <div style={{...txt(t.length > 3 ? 40 : 52, 700, c, true), whiteSpace: 'nowrap'}}>{t}</div>
    <div style={{...txt(24, 600, C.text), marginTop: 6}}>{sub}</div>
  </div>
);
const PARTS: [string, string, string][] = [[C.text, 'x', 'variable'], [C.blue, 'λx. M', 'abstraction'], [C.amber, 'MN', 'application']];
const GOOD = ['a clean account of functions', 'variable binding', 'rigorous substitution', 'calculation as equality', 'outcomes (normal forms)', 'confluence', 'unique answers', 'recursion through fixed points', 'a language as powerful as any computer'];
const BAD: [string, string, string][] = [['functions applied to themselves', 'xx', '6.56s'], ['computations that run forever', 'Ω', '8.76s'], ['every function has a fixed point', 'Y', '11.12s']];
const HERO = '(λx. (λy. yx)z)v';
const Badge: React.FC<{t: string; g?: number}> = ({t, g = 0}) => (
  <div style={{width: 110, height: 70, borderRadius: 12, background: rgba(C.red, 0.14 + 0.16 * g), border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: g ? `0 0 ${24 * g}px ${rgba(C.red, 0.7 * g)}` : undefined, ...txt(42, 700, C.text, true)}}>{t}</div>
);

// ---------------------------------------------------------------- F41: types, as a filter
export const F41: React.FC = () => {
  const S = useS();
  const lift = S.ease('4.32s', 20);
  const ledO = 1 - S.lin('4.32s', 14);
  const fin = S.ease('20.592s', 20);
  const fade = 1 - S.lin('20.592s', 12);
  // the hovering red column
  const px = lerp(966, 1000, lift), py = lerp(172, 150, lift), pw = lerp(784, 760, lift), ph = lerp(616, 375, lift);
  const rowY = (i: number) => py + 92 + i * lerp(56, 100, lift);
  // the language: three cards and the gear, gathered on "types", then under the title
  const lang = S.ease('12.4s', 18);
  const cardX = (i: number) => lerp(170 + i * 180, 610 + i * 180, fin), cardY = lerp(170, 520, fin);
  const gx0 = lerp(lerp(BG.x, 800, lang), 1240, fin), gy0 = lerp(lerp(BG.y, 245, lang), 595, fin), gr = lerp(lerp(BG.r, 56, lang), 70, fin);
  // the sorting screen
  const scr = S.ease('13.96s', 20), slots = S.ease('15.36s', 14);
  const SY = 610;
  // the hero drops through
  const drop = S.ease('17.8s', 14);
  const heroY = lerp(480, 850, drop);
  const green = S.lin('17.8s', 10, 10);
  // xx and Ω fall onto the screen, fit nothing, and switch off
  const fall = S.ease('18.88s', 11);
  const T0 = '19.28s', T1 = '20.5s';
  const offOn = S.on(T0) && !S.on(T1);
  const off = S.lin(T0, 36);
  const sy = 1 - 0.97 * cl((off - 0.35) / 0.33), sx = 1 - 0.97 * cl((off - 0.68) / 0.2), dark = cl((off - 0.88) / 0.12);
  const rest = [1210, 1430];
  return (
    <>
      {ledO > 0 ? <Ledger x={160} y={170} w={1600} h={620} s={30} o={ledO} gained={GOOD.map(t => ({t}))} /> : null}
      {/* the red column, lifted off */}
      <div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, opacity: fade, boxSizing: 'border-box', borderRadius: lerp(0, 20, lift), padding: '18px 18px',
        background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: lift ? `2px solid ${rgba(C.red, 0.6 * lift)}` : 'none', boxShadow: `0 ${30 * lift}px ${50 * lift}px rgba(0,0,0,${0.5 * lift})`}}>
        <div style={{...txt(30, 800, C.red), borderBottom: `3px solid ${rgba(C.red, 0.6)}`, paddingBottom: 8}}>what went wrong</div>
      </div>
      {BAD.map(([t, b, k], i) => {
        const g = S.on(k) ? S.ease(k, 12) : 0;
        const y = rowY(i);
        const falls = i < 2 && S.on('18.88s');
        const bx = falls ? lerp(px + pw - 140, rest[i] - 55, fall) : px + pw - 140, by = falls ? lerp(y - 4, SY - 72, fall) : y - 4;
        const inFx = falls && S.on(T0);
        return <React.Fragment key={i}>
          <div style={{position: 'absolute', left: px + 18, top: y + 12, opacity: fade, display: 'flex', gap: 10, ...txt(30, 600, i < 2 && S.on(T0) ? rgba(C.text, 0.45) : g ? C.text : rgba(C.text, lerp(1, 0.55, lift))), textShadow: g ? `0 0 ${12 * g}px ${rgba(C.red, 0.6)}` : undefined}}>
            <span style={{color: C.red, fontWeight: 800}}>•</span><span>{t}</span></div>
          {S.on(k) && !inFx ? <div style={{position: 'absolute', left: bx, top: by, opacity: S.lin(k, 10) * fade}}><Badge t={b} g={g} /></div> : null}
        </React.Fragment>;
      })}
      {/* the language */}
      {lang > 0 ? PARTS.map(([c, t, sub], i) => <div key={i} style={{position: 'absolute', left: cardX(i), top: cardY, opacity: lang}}><Part c={c} t={t} sub={sub} /></div>) : null}
      <Layer>
        <Gear x={gx0} y={gy0} r={gr} teeth={BG.teeth} hub={false} beta />
        {/* the screen */}
        {scr > 0 ? <g opacity={fade} transform={`translate(${(1 - scr) * -1900} 0)`}>
          <rect x={120} y={SY} width={1680} height={44} rx={8} fill="#5d6470" stroke="#9aa3b1" strokeWidth={2} />
          <rect x={120} y={SY} width={1680} height={8} rx={4} fill="#aab3c0" opacity={0.6} />
          <g opacity={slots}>
            <rect x={196} y={SY + 12} width={570} height={20} rx={6} fill={C.bg} />
            {[[880, 'r'], [1010, 'c'], [1130, 't'], [1340, 'r'], [1560, 'c'], [1680, 't']].map(([x, k], j) =>
              k === 'r' ? <rect key={j} x={(x as number) - 22} y={SY + 12} width={44} height={20} rx={4} fill={C.bg} /> :
              k === 'c' ? <circle key={j} cx={x as number} cy={SY + 22} r={11} fill={C.bg} /> :
              <path key={j} d={`M${(x as number) - 14} ${SY + 32} L${x} ${SY + 12} L${(x as number) + 14} ${SY + 32} Z`} fill={C.bg} />)}
          </g>
          <Tx x={1800} y={SY + 96} s={34} w={800} c={C.amber} a="end">types</Tx>
        </g> : null}
        {lang > 0 ? <g opacity={lang * fade}>
          <Term x={481} y={heroY} src={HERO} s={52} a="middle" col={green > 0.5 ? Object.fromEntries([...HERO].map((_, i) => [i, C.green])) : undefined} />
          {green > 0.5 ? <Tick x={800} y={heroY - 18} s={40} o={S.lin('18.2s', 8)} /> : null}
        </g> : null}
      </Layer>
      {/* the panel that switches off */}
      {offOn ? <Fx x={rest[0] - 80} y={SY - 90} w={rest[1] - rest[0] + 160} h={88} style={{transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 50%', opacity: 1 - dark}}
        effects={[tvSignalOff({amount: cl(off / 0.35)})]}>
        <div style={{position: 'absolute', inset: 0, background: rgba('#ffffff', cl((off - 0.3) / 0.35))}} />
        {rest.map((x, i) => <div key={i} style={{position: 'absolute', left: x - 55 - (rest[0] - 80), top: 18 - 0 * i}}><Badge t={i ? 'Ω' : 'xx'} g={1} /></div>)}
      </Fx> : null}
      {S.on('18.88s') && !S.on(T1) ? <div style={{position: 'absolute', left: 1240, top: SY + 60, opacity: S.lin('19.0s', 8) * (1 - S.lin('20.2s', 8)), ...txt(28, 700, C.red)}}>fits no slot</div> : null}
      <div style={{position: 'absolute', inset: 0, opacity: fade}}><Illus x={100} y={940} at="13.96s" /></div>
      {/* title */}
      {fin > 0 ? <div style={{position: 'absolute', left: 0, top: 300, width: 1920, textAlign: 'center', opacity: fin, ...txt(104, 800, C.text)}}>Nothing But Functions</div> : null}
    </>
  );
};
