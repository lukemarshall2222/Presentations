// Chapter 1, handlers: 2-1 (board seven), 3-1 (a name plate: shine), 4-1 (the long drop: filmBurn).
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {filmBurn} from '@remotion/effects/film-burn';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Title, ly} from '../pat';
import {Loft, Arrival, Reader, Field, boardXY, Lbl, Pill, BUTTONS, OWN_MIN, OWN_NAMED, INTERRUPTS, STACK_OWN, EVENT_BODY, BRASS, mix, clamp01, bell, smooth} from '../dovecote';

// ---------------------------------------------------------------- 2-1 · board seven
export const S0101: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 200, CS = 20, CW = 1010;
  const LX = 1500, LY = 650, LS = 0.95, G = 960;
  const [b7x, b7y] = boardXY(LX, LY, LS, 2, 4);
  // a task walks up to the door with a letter, and is stopped
  const walk = S.ease('call', 40);
  const rx = mix(1160, LX - 190, walk);
  const blocked = S.lin('call', 10, 34);
  const glow = S.on('hw', 30) ? bell(clamp01((S.f - S.at('hw', 30)) / 36)) : 0;
  const thread = S.ease('hw', 20, 34);
  const lineY = (i: number) => CY + ly(CS, i) + (CS * 1.5) / 2;
  const scale = S.ease('scale', 20);
  const SX = 1840, S0 = 900, S1 = 300;   // priority scale: 0 at S0, 31 at S1
  const py = (p: number) => mix(S0, S1, p / 31);
  const ghost = S.on('two') ? S.lin('two', 14) : 0;
  return (
    <>
      <Title at="code">A protected procedure the hardware calls</Title>
      <Src x={CX} y={CY} w={CW} s={CS} title="the handler's protected type" lines={BUTTONS} at="code"
        hl={[{at: 'hw', a: 5, b: 5, c: C.orange, until: 'p1'}, {at: 'p1', a: 5, b: 5, c: C.gold, until: 'p2'}, {at: 'p2', a: 8, b: 9, c: C.gold, until: 'p3'}, {at: 'p3', a: 3, b: 3, c: C.gold, until: 'two'}]} />
      <Lbl at="code" d={20} x={CX} y={CY + 368} c={C.dim} s={20}>the comment on the first annotation is trimmed</Lbl>
      {/* the three requirements, tagged on their lines */}
      {S.on('p1') ? <Pill x={CX + 420} y={lineY(4) - 18} c={C.green} s={20} o={S.lin('p1', 10)}>no parameters</Pill> : null}
      {S.on('p2') ? <Pill x={CX + 700} y={lineY(7) - 18} c={C.green} s={20} o={S.lin('p2', 10)}>attach handler, right after it</Pill> : null}
      {S.on('p3') ? <Pill x={CX + 560} y={lineY(2) - 18} c={C.gold} s={20} o={S.lin('p3', 10)}>interrupt priority</Pill> : null}
      <Svg>
        <Field ground={G} x0={1140} />
        <Loft x={LX} y={LY} s={LS} ground={G} glowB={2} glow={glow} hook={2} blocked={blocked} />
        {S.on('call') ? <Reader x={rx} ground={G} step={walk < 1 ? walk * 3 : 0} /> : null}
        <Arrival at="hw" from={[2000, 280]} to={[b7x, b7y]} />
        {thread > 0.01 ? <path d={`M${b7x} ${b7y + 40} Q${(b7x + CX + CW) / 2} ${b7y + 160} ${mix(b7x, CX + CW - 10, thread)} ${mix(b7y + 40, lineY(4), thread)}`} fill="none" stroke={C.orange} strokeWidth={3} opacity={0.85 * (1 - S.lin('p1', 12))} /> : null}
        {/* the priority scale */}
        {scale > 0.01 ? (
          <g opacity={scale}>
            <rect x={SX - 10} y={S1 - 30} width={20} height={S0 - S1 + 30} rx={6} fill={'#20252f'} stroke={C.line} strokeWidth={2} />
            <rect x={SX - 10} y={py(30)} width={20} height={S0 - py(30)} rx={6} fill={rgba(C.blue, 0.35)} />
            <rect x={SX - 10} y={S1 - 30} width={20} height={py(30) - S1 + 30} rx={6} fill={rgba(C.gold, 0.7)} />
            {[0, 10, 20, 30].map(p => <text key={p} x={SX - 22} y={py(p) + 7} textAnchor="end" fontFamily={MONO} fontSize={18} fill={C.dim}>{p}</text>)}
            <text x={SX - 22} y={S1 - 8} textAnchor="end" fontFamily={MONO} fontSize={20} fontWeight={800} fill={C.gold}>31</text>
            <path d={`M${SX + 14},${S1 - 14} l16,-9 v18 Z`} fill={C.gold} />
          </g>
        ) : null}
        {/* a second handler tries to hang its hook on board seven */}
        {ghost > 0.01 ? (
          <g opacity={ghost * (1 - S.lin('two', 20, 110) * 0.6)}>
            <Loft x={880} y={760} s={0.5} ground={G} dashed keeper={0} lit={0} boards={[7]} />
            <path d={`M${880 + 30} ${770} Q${(880 + b7x) / 2} ${700} ${b7x - 10} ${b7y + 34}`} fill="none" stroke={C.orange} strokeWidth={3} strokeDasharray="10 8" />
          </g>
        ) : null}
      </Svg>
      {S.on('call') ? <Pill x={LX - 300} y={LY - 250} c={C.red} s={22} o={blocked}>not callable</Pill> : null}
      {S.on('scale') ? <Lbl at="scale" d={6} x={1600} y={S0 + 16} c={C.dim} s={18}>tasks 0–30 · interrupts 31</Lbl> : null}
      {S.on('two') ? <Pill x={LX - 10} y={LY + 120} c={C.amber} s={20} o={S.lin('two', 12, 30)}>warning: one handler per interrupt</Pill> : null}
      {void FONT}{void T}{void In}{void smooth}{void BRASS}
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · a name plate
export const S0102: React.FC = () => {
  const S = useS();
  const LX = 1460, LY = 640, LS = 1, G = 960;
  const [b7x] = boardXY(LX, LY, LS, 2, 4);
  const PX = b7x - 100, PY = LY + 46, PW = 200, PH = 40;
  const named = S.on('name', 10);
  const sweep = S.on('name') ? clamp01((S.f - S.at('name', 14)) / 34) : 0;
  const shineOn = S.on('name', 14) && sweep < 1;
  // the name slides down into the inputs list
  const move = S.ease('input', 34, 16);
  const LX0 = 100, LY0 = 760;
  const plate = (
    <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, borderRadius: 6, background: '#c9a24a', border: '2px solid #7d6227', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 19, fontWeight: 800, color: '#3a2a10'}}>
      {named ? 'FirstFloorFire' : ''}
    </div>
  );
  return (
    <>
      <Title at="line">Naming where it comes from</Title>
      <Src x={100} y={200} w={1080} s={24} title="the object's own variable" lines={OWN_MIN} at="line" out="name"
        hl={[{at: 'word', a: 2, b: 2, c: C.orange, until: 'prio'}, {at: 'prio', a: 1, b: 1, c: C.gold}]} />
      <Src x={100} y={200} w={1080} s={24} title="the object's own variable, with a named source" lines={OWN_NAMED} at="name" d={10}
        hl={[{at: 'name', a: 2, b: 2, c: C.orange}]} />
      <Svg>
        <Field ground={G} x0={1180} />
        <Loft x={LX} y={LY} s={LS} ground={G} hook={2} />
      </Svg>
      {/* the brass plate under board seven: blank, then engraved; shine sweeps it as the name is given */}
      <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: S.lin('line', 12, 10)}}>
        {shineOn ? <Fx w={PW} h={PH} effects={[shine({progress: sweep, angle: 25, haloSigma: 60, coreSigma: 22, haloIntensity: 0.45, coreIntensity: 0.7})]}>{plate}</Fx> : plate}
      </div>
      {/* the inputs to the whole program */}
      {S.on('input') ? (
        <In at="input" x={LX0} y={LY0} w={620} from="up">
          <div style={{boxSizing: 'border-box', width: 620, padding: '16px 22px', borderRadius: 14, background: rgba(C.slate, 0.1), border: `2px solid ${rgba(C.slate, 0.6)}`, color: C.text}}>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.slate}}>inputs to the whole program</div>
            <div style={{position: 'relative', height: 50, marginTop: 10}}>
              <div style={{position: 'absolute', left: 0, top: 6, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: rgba(C.dim, 0.7), textDecoration: move > 0.95 ? 'line-through' : undefined, opacity: 1 - 0.5 * move}}>TheButton</div>
              <div style={{position: 'absolute', left: 190, top: 8, fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim, opacity: 1 - move}}>named after the object</div>
            </div>
          </div>
        </In>
      ) : null}
      {S.on('input', 16) ? (
        <div style={{position: 'absolute', left: mix(PX + 20, LX0 + 190, move), top: mix(PY + 4, LY0 + 62, move), fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.orange, whiteSpace: 'nowrap'}}>FirstFloorFire</div>
      ) : null}
      <Lbl at="input" d={60} x={100} y={900} c={C.text} s={26}>the first floor fire button changes this, and nothing else does</Lbl>
      {void T}{void bell}{void Arrival}{void BRASS}
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · the long drop
export const S0103: React.FC = () => {
  const S = useS();
  const G = 980;
  const LX = 1250, LY = 470, LS = 0.62;          // the loft at the top of its post: 31
  const [b42x, b42y] = boardXY(LX, LY, LS, 3, 4);
  const BX0 = 1640, BY0 = 900, BYF = 400;        // the stack box: at ground (ceiling 1), then raised to 31
  const rise = S.ease('fix', 40, 6);
  const by = mix(BY0, BYF, rise);
  const cord = S.ease('push', 30, 30);
  const reach = S.on('burn') ? 1 : cord;
  const burn = S.on('burn') ? bell(clamp01((S.f - S.at('burn', 6)) / 70)) * (1 - rise) : 0;
  const hold = S.on('burn') ? S.lin('burn', 12, 6) * (1 - S.lin('fix', 14)) : 0;
  const kx = LX + 120 * LS, ky = LY - 120 * LS;   // the keeper leans out at the right
  const box = (
    <svg width={260} height={130} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={30} y={20} width={200} height={90} rx={12} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={4} />
      {[0, 1, 2].map(i => <rect key={i} x={60 + i * 50} y={46} width={40} height={40} rx={5} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={2} />)}
    </svg>
  );
  const BW = 260, BH = 130;
  return (
    <>
      <Title at="code">A handler that calls out</Title>
      <Src x={100} y={190} w={760} s={17} title="the handler's protected type" lines={INTERRUPTS} at="code"
        hl={[{at: 'nums', a: 9, b: 9, c: C.gold}]} />
      <Src x={100} y={680} w={760} s={18} title="the stack's own variable" lines={STACK_OWN} at="code" d={10}
        hl={[{at: 'nums', a: 2, b: 2, c: C.gold}]} />
      <Src x={100} y={820} w={420} s={18} title="the handler's body" lines={EVENT_BODY} at="push" />
      <Svg>
        <line x1={960} y1={G} x2={1900} y2={G} stroke={C.line} strokeWidth={3} />
        {/* priority marks */}
        <line x1={980} y1={LY} x2={1880} y2={LY} stroke={rgba(C.gold, 0.35)} strokeWidth={2} strokeDasharray="8 10" />
        <text x={985} y={LY - 12} fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold}>31</text>
        <line x1={980} y1={BY0 + 40} x2={1880} y2={BY0 + 40} stroke={rgba(C.gold, 0.25)} strokeWidth={2} strokeDasharray="8 10" />
        <text x={985} y={BY0 + 28} fontFamily={MONO} fontSize={24} fontWeight={800} fill={C.gold}>1</text>
        <Loft x={LX} y={LY} s={LS} ground={G} boards={[3, 5, 7, 42]} glowB={3} glow={S.on('push') ? bell(clamp01((S.f - S.at('push', 26)) / 30)) : 0} />
        <Arrival at="push" from={[1950, 200]} to={[b42x, b42y]} s={0.8} />
        {/* the cord from the keeper to the stack */}
        {reach > 0.01 ? (
          <path d={`M${kx} ${ky} Q${(kx + BX0) / 2} ${mix(ky, by, 0.15)} ${mix(kx, BX0 + 30, reach)} ${mix(ky, by + 20, reach)}`} fill="none"
            stroke={rise > 0.5 ? C.green : S.on('burn') ? C.red : C.orange} strokeWidth={4} strokeDasharray={S.on('burn') && rise < 0.5 ? undefined : '10 8'} />
        ) : null}
      </Svg>
      {/* the stack box, burning at the edge where the call breaks the rule */}
      <div style={{position: 'absolute', left: BX0 - 30, top: by - 20, width: BW, height: BH}}>
        {burn > 0.01 ? <Fx w={BW} h={BH} effects={[filmBurn({progress: 0.12 + 0.3 * burn, center: [0.12, 0.3], seed: 7})]}>{box}</Fx> : box}
      </div>
      <Lbl at="code" d={10} x={BX0 - 20} y={BY0 + 118} c={C.teal} s={22} out="fix">the stack · ceiling 1</Lbl>
      {S.on('burn') ? <Lbl at="burn" d={10} x={1220} y={760} c={C.red} s={30} out="fix">ceiling violation · 31 → 1</Lbl> : null}
      {S.on('burn') ? <div style={{position: 'absolute', left: BX0 - 36, top: by - 26, width: BW + 12, height: BH + 12, borderRadius: 16, border: `3px solid ${rgba('#2a1a12', 0.9 * hold)}`, boxShadow: `0 0 ${24 * hold}px ${rgba(C.red, 0.4 * hold)}`}} /> : null}
      <Lbl at="fix" d={30} x={BX0 - 40} y={BYF + 120} c={C.green} s={26}>ceiling 31</Lbl>
      <Lbl at="fix" d={50} x={1000} y={860} c={C.text} s={24} w={900}>Anything a handler touches lives at interrupt priority too.</Lbl>
      {void T}{void In}{void FONT}{void smooth}{void BRASS}{void Field}
    </>
  );
};
