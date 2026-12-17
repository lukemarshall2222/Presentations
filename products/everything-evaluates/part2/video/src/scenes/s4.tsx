// Scenes for section 4: Pattern matching (S4-1 … S4-4)
import React from 'react';
import {fisheye} from '@remotion/effects/fisheye';
import {C, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Fx, Illus} from '../fx';
import {LeanCard, paintLean} from '../lean';
import {Frame, Stencil, Beads, beadX, NatStencil, NS, capUnder, Steps, Says, sg, cg, CHi, Cap, At, slotBox, frameSize, lerp, clamp01, mix, txt} from '../motifs';

type K = string | number;
const win = (S: ReturnType<typeof useS>, a: K, b?: K, dur = 8) => (S.on(a) && (b === undefined || !S.on(b)) ? S.lin(a, dur) : 0);

// ---------------------------------------------------------------- S4-1
export const F20: React.FC = () => {
  const S = useS();
  const sk = S.on('5.40s') ? S.lin('5.40s', 10) * (1 - 0.75 * S.lin('38.48s', 14)) : 0;
  const p1 = S.on('8.16s') ? S.ease('8.16s', 30) : 0, p2 = S.on('9.84s') ? S.ease('9.84s', 30) : 0;
  const g = cg(980, 250, 30);
  // the stencils and what slides under them
  const ZX = 960, SX = 1360, SY = 690, by = SY + NS.h / 2;
  const lifted = S.on('24.16s') ? S.ease('24.16s', 16) : 0;
  const zc = S.on('26.32s') ? S.ease('26.32s', 18) : 0;
  const zFit = S.on('28.48s') ? S.lin('28.48s', 8) : 0;
  const tLit = S.on('29.84s') ? S.lin('29.84s', 8) : 0;
  const two = S.on('31.56s') ? S.ease('31.56s', 40) : 0;
  const zMiss = S.on('31.56s') ? S.lin('31.56s', 10, 10) : 0;
  const sFit = S.on('33.20s') ? S.lin('33.20s', 8) : 0;
  const fLit = S.on('34.40s') ? S.lin('34.40s', 8) : 0;
  const chosen = S.on('36.12s') ? 1 + 0.6 * Math.sin(Math.PI * clamp01(S.lin('36.12s', 20))) : 1;
  const kGlow = S.on('36.60s') ? S.lin('36.60s', 10) : 0;
  const capZ = capUnder(ZX, 'zero', 0);
  const capS2 = capUnder(SX, 'succ', 2);
  // the two-bead string travels from the left, past the zero stencil, into the succ stencil
  const twoCap = lerp(ZX - 500, capS2, two);
  return (
    <>
      <H color={C.violet} at="0.20s">Pattern matching</H>
      {/* elsewhere: check the kind, then read the field (two passes) */}
      {sk > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: sk}}>
          <div style={{position: 'absolute', left: 100, top: 260, ...txt(34, 500, C.slate, true)}}>{'if (n is Succ s) … s.n …'}</div>
          <Illus x={100} y={320} t="sketch" />
          <div style={{position: 'absolute', left: 100, top: 400, width: 720, height: 2, background: rgba(C.slate, 0.5)}} />
          <div style={{position: 'absolute', left: 300, top: 360, ...txt(26, 600, C.slate)}}>which kind?</div>
          <div style={{position: 'absolute', left: 560, top: 360, ...txt(26, 600, C.slate), opacity: p2 > 0 ? 1 : 0}}>read a field</div>
          {p1 > 0 && p1 < 1 ? <div style={{position: 'absolute', left: lerp(100, 760, p1), top: 420, width: 70, height: 46, borderRadius: 8, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.2)}} /> : null}
          {p2 > 0 ? <div style={{position: 'absolute', left: lerp(100, 760, p2), top: 420, width: 70, height: 46, borderRadius: 8, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.2), opacity: p2 < 1 ? 1 : 0.5}} /> : null}
          {p2 > 0.5 ? <div style={{position: 'absolute', left: 660, top: 490, ...txt(26, 700, C.slate, true)}}>s.n</div> : null}
          <div style={{position: 'absolute', left: 100, top: 540, ...txt(30, 700, C.slate)}}>{p2 > 0 ? 'two passes' : p1 > 0 ? 'one pass…' : ''}</div>
        </div>
      ) : null}
      {S.on('38.48s') ? <div style={{position: 'absolute', left: 100, top: 600, opacity: S.lin('38.48s', 10, 10), ...txt(34, 800, C.green)}}>in Lean: one pass, match</div> : null}
      <LeanCard x={980} y={250} w={760} s={30} at="15.52s" lines={['def isZero (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => false']}
        hl={[{at: '20.88s', a: 3, b: 3, until: '21.60s'}, {at: '21.60s', a: 4, b: 4, until: 's2'}]} />
      <CHi g={g} l={1} a={4} b={10} c={C.blue} kind="under" o={S.on('17.20s') ? S.lin('17.20s', 8) : 0} />
      {/* the arms as stencils */}
      <Svg>
        <Beads capLabel="" x={capZ} y={by} n={0} o={zc * (1 - zMiss)} capDx={(1 - zc) * -340} cordFrom={capZ - 30 + (1 - zc) * -340} />
        {two > 0 ? <Beads capLabel="" x={twoCap} y={by} n={2} o={Math.min(1, two * 4)} /> : null}
      </Svg>
      <NatStencil x={ZX} y={SY - (1 - lifted) * 200} kind="zero" o={lifted} fit={zFit * (1 - zMiss)} miss={zMiss} />
      <NatStencil x={SX} y={SY - (1 - lifted) * 200} kind="succ" o={lifted} fit={sFit} named={sFit} kGlow={kGlow} />
      {lifted > 0 ? <div style={{position: 'absolute', left: ZX, width: 340, textAlign: 'center', top: SY + NS.h + 20, opacity: lifted * (1 - 0.6 * zMiss), ...txt(40, 700, mix(C.dim, C.gold, tLit), true)}}>true</div> : null}
      {lifted > 0 ? <div style={{position: 'absolute', left: SX, width: 340, textAlign: 'center', top: SY + NS.h + 20, opacity: lifted, transform: `scale(${fLit ? chosen : 1})`, ...txt(40, 700, mix(C.dim, C.gold, fLit), true)}}>false</div> : null}
      {S.on('31.56s') ? <Illus x={ZX - 520} y={SY + NS.h + 30} t="for example" at="31.56s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2
export const F21: React.FC = () => {
  const S = useS();
  const s = 26;
  const ZX = 880, SX = 1240, SY = 760, W = 560, by = SY + NS.h / 2;
  const capZ = capUnder(ZX, 'zero', 0), cap5 = capUnder(SX, 'succ', 5, W);
  const zc = S.on('7.44s') ? S.lin('7.44s', 8) : 0;
  const five = S.on('14.56s') ? S.sp('14.56s') : 0;
  const m1 = S.ease('17.08s', 20), m2 = S.ease('19.84s', 20);
  const startCap = 560;
  const capNow = lerp(lerp(startCap, capZ + 120, m1), cap5, m2);
  const zMiss = S.on('17.08s') ? S.lin('17.08s', 8, 14) : 0;
  const sFit = S.on('19.84s') ? S.lin('19.84s', 8, 14) : 0;
  const fxOn = S.on('23.76s');
  const fov = 2.1 * S.ease('23.76s', 40);
  const FXR = {x: 160, y: 640, w: 1700, h: 380};
  const outer = {x: beadX(cap5, 5, 0), y: by};
  return (
    <>
      <H color={C.violet} at="0.20s">isZero, step by step</H>
      <Steps x={100} y={250} s={s} gap={10} rows={[
        {t: 'isZero Nat.zero', at: '2.04s'}, {t: 'match Nat.zero with …', at: '3.92s', glow: 'Nat.zero', glowOut: '7.44s'}, {t: 'true', at: '8.88s'},
        {t: 'isZero 5', at: '11.04s', first: true}, {t: 'isZero (Nat.succ (Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero)))))', at: '13.12s'},
        {t: 'match … with', at: '21.92s'}, {t: 'false', at: '21.92s'},
      ]} />
      <Fx x={FXR.x} y={FXR.y} w={FXR.w} h={FXR.h} effects={fxOn ? [fisheye({fieldOfView: Math.max(0.0001, Math.min(3.0, fov)), center: [(outer.x - FXR.x) / FXR.w, (outer.y - FXR.y) / FXR.h], radius: 0.9, zoom: 1})] : []}>
        <div style={{position: 'absolute', left: -FXR.x, top: -FXR.y, width: 1920, height: 1080}}>
          <Svg>
            <Beads capLabel="" x={capZ} y={by} n={0} o={zc * (1 - S.lin('s1', 10))} cordFrom={capZ - 30} />
            {five > 0 ? <Beads capLabel="" x={capNow} y={by} n={5} o={Math.min(1, five * 1.4)} /> : null}
          </Svg>
          <NatStencil x={ZX} y={SY} kind="zero" w={340} o={S.on('2.04s') ? S.lin('2.04s', 10) : 0} fit={zc * (1 - S.lin('s1', 10))} miss={zMiss} />
          <NatStencil x={SX} y={SY} kind="succ" w={W} o={S.on('11.04s') ? S.lin('11.04s', 10) : 0} fit={sFit} named={sFit} />
        </div>
      </Fx>
      <Cap at="24.80s" x={100} w={700} y={640} left c={C.text} s={32} it={false} w8={700}>Lean only looked at the outermost bead</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-3
export const F22: React.FC = () => {
  const S = useS();
  const s = 28;
  const gc = cg(100, 260, s);
  const gp = cg(100, 500, s);
  const BC = 1640, BY = 400, n = 5;
  const five = S.on('25.12s') ? S.sp('25.12s') : 0;
  const br = S.on('26.80s') ? S.ease('26.80s', 14) : 0;
  const peel = S.on('39.12s') ? S.ease('39.12s', 18) : 0;
  const keep = S.on('40.40s') ? S.ease('40.40s', 16) : 0;
  const x0 = beadX(BC, n, 1) - 30, x1 = BC + 66;
  return (
    <>
      <H color={C.violet} at="3.44s">pred: the name inside</H>
      <LeanCard x={100} y={260} w={460} s={s} at="7.76s" lines={['#eval pred 5', {t: '#eval pred 839', at: '9.68s'}, {t: '#eval pred 0', at: '15.60s'}]} />
      <Says x={590} y={gc.line(1) - 44} w={180} s={s} at="7.76s" minRows={3} rows={[{t: '4'}, {t: '838', at: '9.68s'}, {t: '0', at: '15.60s'}]} />
      <Cap at="15.60s" d={8} x={800} w={520} y={gc.line(3) + 2} left c={C.dim} s={30}>no negatives: stop at zero</Cap>
      <LeanCard x={100} y={500} w={640} s={s} at="18.08s" lines={['def pred (n : Nat) : Nat :=', '  match n with', '  | Nat.zero => Nat.zero', '  | Nat.succ k => k']}
        hl={[{at: '21.36s', a: 3, b: 3, until: '24.00s'}, {at: '24.00s', a: 4, b: 4}]} />
      <CHi g={gp} l={4} a={13} b={14} o={S.on('25.12s') ? S.lin('25.12s', 8) : 0} />
      <CHi g={gp} l={4} a={18} b={19} o={S.on('28.80s') ? S.lin('28.80s', 8) : 0} />
      <Svg>
        <Beads x={BC + keep * 0} y={BY} n={n} o={Math.min(1, five * 1.4)} mod={i => i === 0 ? {dx: -peel * 120, dy: -peel * 40, dash: peel > 0.5, o: 1 - 0.4 * peel} : {dx: -keep * 40}} />
        {br > 0 ? (
          <g opacity={br * (1 - 0.3 * keep)} transform={`translate(${-keep * 40},0)`}>
            <path d={`M${x0},${BY + 46} L${x0},${BY + 62} L${lerp(x0, x1, br)},${BY + 62} ${br >= 1 ? `L${x1},${BY + 46}` : ''}`} fill="none" stroke={C.green} strokeWidth={4} />
            <text x={(x0 + x1) / 2} y={BY + 104} textAnchor="middle" fill={C.green} fontFamily={MONO} fontSize={34} fontWeight={800} opacity={br}>k</text>
          </g>
        ) : null}
      </Svg>
      {S.on('26.80s') ? <Illus x={x0} y={BY + 130} at="26.80s" /> : null}
      {keep > 0 ? <div style={{position: 'absolute', left: BC + 90, top: BY - 36, opacity: keep, ...txt(56, 800, C.gold, true)}}>4</div> : null}
      <Steps x={820} y={620} s={s} rows={[
        {t: 'pred 5', at: '31.36s'}, {t: 'pred (Nat.succ 4)', at: '31.36s', glow: 'Nat.succ 4', glowOut: '35.12s'}, {t: 'match Nat.succ 4 with …', at: '35.12s'}, {t: '4', at: '36.32s'},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- S4-4
export const F23: React.FC = () => {
  const S = useS();
  const s = 30;
  const g = cg(100, 250, s);
  const sw = 150;
  const PX = 1040, PY = 640;
  const st = S.on('6.08s') ? S.ease('6.08s', 16) : 0;
  const nm = (k: K) => (S.on(k) ? S.lin(k, 8) : 0);
  const pt = S.on('10.96s') ? S.sp('10.96s') : 0;
  const drop = S.ease('11.28s', 10);
  const apart = S.on('12.72s') ? S.ease('12.72s', 20) : 0;
  const up = S.on('14.92s') ? S.ease('14.92s', 18) : 0;
  const lit3 = S.on('16.00s') ? S.lin('16.00s', 8) : 0;
  const all = S.on('21.20s') ? Math.sin(Math.PI * clamp01(S.lin('21.20s', 30))) : 0;
  const stY = lerp(330, PY, drop);
  const vals = ['1.0', '2.0', '3.0'], names = ['h', 'w', 'd'], fields = ['x', 'y', 'z'];
  const fsz = frameSize(3, sw);
  return (
    <>
      <H color={C.violet} at="0.20s">Matching a structure</H>
      <LeanCard x={100} y={250} w={800} s={s} at="3.44s" lines={['def depth (p : Point3D) : Float :=', '  match p with', '  | { x := h, y := w, z := d } => d']} />
      <CHi g={g} l={3} a={4} b={30} c={C.violet} kind="ring" o={win(S, '6.08s', '8.68s')} />
      <CHi g={g} l={3} a={10} b={11} c={C.green} o={all} /><CHi g={g} l={3} a={19} b={20} c={C.green} o={all} /><CHi g={g} l={3} a={28} b={29} c={C.green} o={all} />
      {/* the value: a Point3D.mk joint, three pieces dovetailed together, then knocked apart */}
      {pt > 0 ? (
        <>
          {apart <= 0 ? <Frame x={PX} y={PY} sw={sw} tab="Point3D.mk" o={Math.min(1, pt * 1.4)} slots={fields.map((f, i) => ({n: f, v: vals[i]}))} /> : null}
          {apart <= 0 ? [1, 2].map(i => <div key={i} style={{position: 'absolute', left: PX + slotBox(i, sw).x - 15, top: PY + 120, width: 12, height: 26, background: C.violet, clipPath: 'polygon(0 0, 100% 0, 75% 100%, 25% 100%)'}} />) : null}
          {apart > 0 ? [0, 1, 2].map(i => {
            const dx = (i - 1) * 90 * apart, dyUp = i === 2 ? up : 0;
            const x = PX + slotBox(i, sw).x - 10 + dx + (i === 2 ? up * 120 : 0), y = PY + 40 - dyUp * 300;
            return (
              <div key={i} style={{position: 'absolute', left: x, top: y, width: sw + 20, height: 126, boxSizing: 'border-box', borderRadius: 12, border: `5px solid ${C.violet}`, background: rgba(C.violet, 0.08), opacity: i === 2 ? 1 : 1 - 0.5 * up}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: -48, textAlign: 'center', ...txt(32, 800, C.green, true)}}>{names[i]}</div>
                <div style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', ...txt(22, 700, C.dim, true)}}>{fields[i]}</div>
                <div style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center', ...txt(40, 700, C.gold, true), textShadow: i === 2 && lit3 ? `0 0 ${16 * lit3}px ${rgba(C.gold, 0.8)}` : undefined}}>{vals[i]}</div>
              </div>
            );
          }) : null}
        </>
      ) : null}
      <Stencil x={PX} y={stY} label="{ x := h, y := w, z := d }" labelY={-96} holes={names.map((n, i) => ({n, o: nm(['8.68s', '9.20s', '10.08s'][i])}))} sw={sw} named={1} o={st * (1 - apart)} fit={S.on('11.28s') ? S.lin('11.28s', 8, 6) : 0} />
      {S.on('10.96s') ? <Illus x={PX + fsz.w + 30} y={PY + 140} t="for example" at="10.96s" /> : null}
      <Cap at="14.92s" d={14} x={1560} w={260} y={530} c={C.dim} s={28}>depth returns d</Cap>
      <LeanCard x={100} y={500} w={300} s={s} at="18.32s" lines={[{t: 'p.z', c: C.slate}]} />
      <Cap at="18.32s" d={6} x={420} w={400} y={512} left c={C.slate} s={30}>simpler, here</Cap>
      <Cap at="24.24s" x={100} w={800} y={640} left c={C.text} s={34} it={false} w8={700}>several fields at once: a pattern</Cap>
    </>
  );
};
