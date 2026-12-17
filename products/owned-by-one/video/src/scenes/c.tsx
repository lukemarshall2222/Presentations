// Chapter 2, owned by one: 5-1 (the store behind the loft: regionBlur), 5-2 (pause: two claims, one store: tear).
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {tear} from '@remotion/effects/tear';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx} from '../fx';
import {Src, Title} from '../pat';
import {Loft, Store, Reader, Field, Lbl, Pill, Tick, P_ACC, THEPORT, mix, clamp01, bell} from '../dovecote';

// ---------------------------------------------------------------- 5-1 · the store behind the loft
export const S0201: React.FC = () => {
  const S = useS();
  const LX = 1360, LY = 640, LS = 0.95, G = 960;
  const SX = LX + 170, SY = LY - 190, SW = 210, SH = 170;
  const own = S.lin('own', 14);
  const blur = S.on('out') ? S.lin('out', 16, 10) * (1 - S.lin('fixed', 16)) : 0;
  const storeSvg = (
    <svg width={SW + 40} height={SH + 40} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(20 20)"><Store x={0} y={0} w={SW} h={SH} boxes={['CallCount', 'TheStoredData']} teal={own} /></g>
    </svg>
  );
  return (
    <>
      <Title at="q">Owned by one</Title>
      <Lbl at="q" d={6} x={100} y={240} c={C.text} s={32} out="code" w={900}>A protected object's own data can't sit at a hardware address. How do you share a device register?</Lbl>
      <Src x={100} y={220} w={980} s={22} title="package P: two variables, one owner" lines={P_ACC} at="code"
        hl={[{at: 'own', a: 3, b: 5, c: C.teal}]} />
      <Svg>
        <Field ground={G} x0={1080} />
        <Loft x={LX} y={LY} s={LS} ground={G} hatch={own} keeper={1} />
        {/* the keeper reads the boxes through the hatch */}
        {S.on('inside') ? <path d={`M${LX + 40} ${LY - 120} L${SX + 30} ${SY + 60}`} stroke={C.teal} strokeWidth={4} strokeDasharray="8 8" opacity={S.lin('inside', 12)} /> : null}
        {S.on('out') ? <Reader x={1150} ground={G} o={S.lin('out', 12)} /> : null}
        {S.on('out') ? <Reader x={1240} ground={G} o={S.lin('out', 12, 6)} /> : null}
      </Svg>
      {/* the store: from outside, unreadable (regionBlur); only the keeper sees in */}
      <div style={{position: 'absolute', left: SX - 20, top: SY - 20, width: SW + 40, height: SH + 40}}>
        {blur > 0.01 ? <Fx w={SW + 40} h={SH + 40} effects={[regionBlur({topLeft: [0.05, 0.05], bottomRight: [0.95, 0.95], blurRadius: 4 + 16 * blur, feather: 18, roundness: 0.4})]}>{storeSvg}</Fx> : storeSvg}
      </div>
      <Lbl at="code" d={14} x={SX} y={SY + SH + 18} c={C.dim} s={20}>ordinary variables, outside the type</Lbl>
      {S.on('own') ? <Pill x={SX + 6} y={SY - 52} c={C.teal} s={20} o={own * (1 - S.lin('fixed', 8))}>protects</Pill> : null}
      <Lbl at="inside" d={10} x={100} y={520} c={C.teal} s={26} w={960}>Only the owner's body sees them, and only through its lock.</Lbl>
      <Lbl at="out" d={14} x={1080} y={G + 20} c={C.blue} s={22}>everyone else: the object, never the variables</Lbl>
      {/* a register at a fixed address */}
      {S.on('fixed') ? (
        <In at="fixed" d={10} x={SX + 10} y={SY - 52} from="pop">
          <div style={{padding: '4px 12px', borderRadius: 6, background: '#c9a24a', border: '2px solid #7d6227', fontFamily: MONO, fontSize: 18, fontWeight: 800, color: '#3a2a10', whiteSpace: 'nowrap'}}>fixed address</div>
        </In>
      ) : null}
      <Lbl at="fixed" d={20} x={100} y={600} c={C.text} s={26} w={960}>Keep data inside the type when you can. Use protects when you can't.</Lbl>
      {void FONT}{void T}{void mix}{void clamp01}{void bell}
    </>
  );
};

// ---------------------------------------------------------------- 5-2 · two claims, one store
const RULES = ['same package as its owner', 'initialised at declaration, or an external port', 'visible only in the owner\'s body'];
export const S0202: React.FC = () => {
  const S = useS();
  const G = 980;
  const AX = 600, AY = 820, AS = 0.68;          // the owning loft
  const SX = 850, SY = 660, SW = 200, SH = 140;  // the store between
  const BX = 1350;                               // a second object of the same type
  const second = S.on('q') ? (S.on('ans') ? 1 : 0.45) * (1 - S.lin('pin', 16)) : 0;
  const rip = S.on('ans') ? 1.2 * clamp01((S.f - S.at('ans', 20)) / 40) * (1 - S.lin('pin', 20)) : 0;
  const CW = 420, CH = 96;
  const card = (
    <div style={{boxSizing: 'border-box', width: CW, height: CH, borderRadius: 12, background: '#1d2a2a', border: `3px solid ${C.teal}`, padding: '12px 18px', color: C.text}}>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.teal}}>sole owner</div>
      <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, marginTop: 4}}>CallCount, TheStoredData</div>
    </div>
  );
  return (
    <>
      <Title at="rules">The rules, and why only one</Title>
      {RULES.map((r, i) => (
        <In key={i} at={`r${i + 1}`} x={100} y={200 + i * 64} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Tick size={40} />
            <T s={30} w={700}>{r}</T>
          </div>
        </In>
      ))}
      <Svg>
        <line x1={0} y1={G} x2={1920} y2={G} stroke={C.line} strokeWidth={3} />
        <Store x={SX} y={SY} w={SW} h={SH} boxes={['CallCount', 'TheStoredData']} teal={1} />
        <Loft x={AX} y={AY} s={AS} ground={G} hatch={1} />
        <path d={`M${AX + 110} ${AY - 90} L${SX} ${SY + 60}`} stroke={C.teal} strokeWidth={4} />
        {second > 0.01 ? (
          <g opacity={second}>
            <Loft x={BX} y={AY} s={AS} ground={G} dashed={!S.on('ans')} hatch={S.on('ans') ? 1 : 0} keeper={S.on('ans') ? 1 : 0} />
            {S.on('ans') ? <path d={`M${BX - 116} ${AY - 90} L${SX + SW} ${SY + 60}`} stroke={C.teal} strokeWidth={4} /> : null}
          </g>
        ) : null}
      </Svg>
      {S.on('q') ? <Lbl at="q" d={6} x={BX - 170} y={AY + 70} c={C.dim} s={20} out="pin">a second object of the same type</Lbl> : null}
      {/* the ownership card above the store: it rips when two objects claim it */}
      <div style={{position: 'absolute', left: SX + SW / 2 - CW / 2 - 120, top: SY - CH - 40 - 80, width: CW + 240, height: CH + 160, opacity: S.lin('rules', 12, 10)}}>
        {rip > 0.01 ? <Fx w={CW + 240} h={CH + 160} effects={[tear({progress: rip, angle: 0, rotation: 10, jaggedness: 14})]}><div style={{position: 'absolute', left: 120, top: 80}}>{card}</div></Fx> : <div style={{position: 'absolute', left: 120, top: 80}}>{card}</div>}
      </div>
      <Lbl at="ans" d={40} x={760} y={SY + SH + 30} c={C.red} s={28} out="pin">two locks, one store: unprotected</Lbl>
      <Countdown x={1640} y={330} r={64} />
      <Lbl at="q" d={6} x={1000} y={220} c={C.text} s={28} w={560} out="ans">Only one object of that type may ever be declared. Why?</Lbl>
      {/* a moded owner: protected in */}
      <In at="pin" d={8} x={1060} y={300} w={800} from="up">
        <Src x={0} y={0} w={800} s={20} title="an object that owns only an input port" lines={THEPORT} static_ />
      </In>
      {S.on('pin') ? <Pill x={1060} y={410} c={C.teal} s={22} o={S.lin('pin', 12, 20)}>protected in: everything it owns is an input</Pill> : null}
      {void MONO}{void rgba}{void Reader}{void Field}{void mix}
    </>
  );
};
