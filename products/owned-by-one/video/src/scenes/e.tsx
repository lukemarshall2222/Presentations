// Chapter 4, two ports: 8-1 (a port anyone can poll: noise), 8-2 (a port that wakes you: grayscale; pause: protected in?).
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx} from '../fx';
import {Src, Title} from '../pat';
import {Loft, Store, Reader, Gatepost, Arrival, Field, boardXY, Lbl, Pill, SHARED_SPEC, SHARED_BODY, IPORT_SPEC, lines, mix, clamp01, smooth} from '../dovecote';

// ---------------------------------------------------------------- 8-1 · checking what arrives
export const S0401: React.FC = () => {
  const S = useS();
  const LX = 1440, LY = 640, LS = 0.85, G = 960;
  const SX = LX + 154, SY = LY - 170, SW = 190, SH = 140;
  const vals = ['412', '415', '409'];
  const served = (i: number) => S.on('poll') ? clamp01((S.f - S.at('poll', 10 + i * 26)) / 12) : 0;
  // a slip comes out of the store: crawling with static, then checked and rewritten 0
  const slip = S.on('bad') ? S.ease('bad', 16, 40) : 0;
  const stat = S.on('bad') ? clamp01((S.f - S.at('bad', 56)) / 10) * (1 - clamp01((S.f - S.at('bad', 110)) / 12)) : 0;
  const fixed = S.on('bad', 112);
  const slipX = mix(SX + 20, 1240, slip), slipY = mix(SY + 40, 780, slip);
  const slipBox = (
    <div style={{boxSizing: 'border-box', width: 200, height: 76, borderRadius: 10, background: '#efe6d2', border: `2px solid ${fixed ? C.green : '#8a7a5a'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 800, color: fixed ? '#1c5a3a' : '#3a2a10'}}>
      {fixed ? '0' : '?#%7'}
    </div>
  );
  return (
    <>
      <Title at="code">A port anyone can poll</Title>
      <Src x={100} y={200} w={1010} s={19} title="package SharedPort" lines={SHARED_SPEC} at="code" out="bad"
        hl={[{at: 'own', a: 3, b: 5, c: C.teal, until: 'poll'}, {at: 'poll', a: 7, b: 8, c: C.blue}]} />
      <Src x={100} y={200} w={1010} s={19} title="its body (abridged)" lines={SHARED_BODY} at="bad" d={6}
        hl={[{at: 'bad', a: 11, b: 13, c: C.green}]} />
      <Svg>
        <Field ground={G} x0={1120} />
        <Store x={SX} y={SY} w={SW} h={SH} boxes={['RawPort']} teal={1} />
        <Loft x={LX} y={LY} s={LS} ground={G} hatch={1} />
        {vals.map((v, i) => {
          const u = served(i);
          const x0 = 1220 - i * 70;
          return S.on('poll') ? <Reader key={i} x={x0} ground={G} s={0.85} o={S.lin('poll', 10, i * 4) * (1 - 0.6 * clamp01((S.f - S.at('poll', 10 + i * 26 + 20)) / 10))} /> : null;
        })}
      </Svg>
      {/* the placeholder address on the store */}
      <In at="code" d={20} x={SX - 4} y={SY + SH + 16} from="pop">
        <div style={{padding: '4px 10px', borderRadius: 6, background: '#c9a24a', border: '2px solid #7d6227', fontFamily: MONO, fontSize: 14, fontWeight: 800, color: '#3a2a10', whiteSpace: 'nowrap'}}>placeholder address · 16#FFFF_FFFF#</div>
      </In>
      {S.on('own') ? <Pill x={LX - 180} y={LY - 330} c={C.teal} s={22} o={S.lin('own', 12)}>protected in SafePort</Pill> : null}
      {/* each poller gets a slip with a number */}
      {vals.map((v, i) => S.on('poll', 10 + i * 26) ? (
        <div key={i} style={{position: 'absolute', left: 1220 - i * 70 - 30, top: G - 200 - 10 * served(i), opacity: served(i) * (1 - S.lin('bad', 10)), padding: '2px 8px', borderRadius: 6, background: '#efe6d2', fontFamily: MONO, fontSize: 20, fontWeight: 800, color: '#3a2a10'}}>{v}</div>
      ) : null)}
      <Lbl at="poll" d={20} x={1120} y={G + 20} c={C.blue} s={22} out="bad">one caller at a time, through Read</Lbl>
      {/* the corrupt reading, and the check */}
      {S.on('bad', 40) ? (
        <div style={{position: 'absolute', left: slipX, top: slipY, width: 200, height: 76}}>
          {stat > 0.01 ? <Fx w={200} h={76} effects={[noise({amount: 0.75 * stat, seed: Math.floor(S.f / 2)})]}>{slipBox}</Fx> : slipBox}
        </div>
      ) : null}
      <Lbl at="bad" d={116} x={1460} y={800} c={C.green} s={24}>not valid: a "safe" value</Lbl>
      <Lbl at="note" d={4} x={100} y={680} c={C.slate} s={26} w={1000}>a real 0 and a bad reading now look the same</Lbl>
      {void FONT}{void T}{void smooth}{void boardXY}{void Arrival}{void rgba}
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · waiting at the gate
const OWN_IN = lines(`--#     protected in SafePort : PortType`);
export const S0402: React.FC = () => {
  const S = useS();
  const LX = 1470, LY = 600, LS = 1, G = 960;
  const SX = LX + 178, SY = LY - 190, SW = 170, SH = 120;
  const [b5x, b5y] = boardXY(LX, LY, LS, 1, 3);
  // the reader waits at the gate, grey while suspended; colour returns when the bird lands
  const grey = S.on('wait') ? S.lin('wait', 20, 10) * (1 - S.lin('fire', 14, 40)) : 0;
  const leave = S.on('fire') ? S.ease('fire', 40, 70) : 0;
  const rx = mix(1265, 900, leave);
  const ready = S.on('fire', 46) && !S.on('fire', 110);
  const data = S.on('fire', 44);
  const reader = (
    <svg width={140} height={200} style={{position: 'absolute', left: 0, top: 0}}><Reader x={70} ground={190} /></svg>
  );
  return (
    <>
      <Title at="code">A port that wakes you</Title>
      <Src x={100} y={190} w={900} s={18} title="package InterruptPort" lines={IPORT_SPEC} at="code" out="q"
        hl={[{at: 'parts', a: 5, b: 5, c: C.teal, until: S.at('parts', 22)}, {at: S.at('parts', 22), a: 6, b: 6, c: C.orange, until: S.at('parts', 44)}, {at: S.at('parts', 44), a: 7, b: 7, c: C.teal, until: 'wait'}, {at: 'wait', a: 9, b: 9, c: C.blue, until: 'src'}]} />
      <Svg>
        <Field ground={G} x0={900} />
        <Store x={SX} y={SY} w={SW} h={SH} boxes={['RawPort']} teal={1} />
        <Loft x={LX} y={LY} s={LS} ground={G} boards={[3, 5, 7]} glowB={1} glow={S.on('fire') ? clamp01(1 - Math.abs(S.f - S.at('fire', 40)) / 20) : 0} hatch={1} />
        {/* the object's own two elements, on the loft front */}
        <rect x={LX - 135} y={LY - 70} width={120} height={36} rx={5} fill={rgba(ready ? C.green : S.on('ans') ? C.red : C.teal, 0.2)} stroke={ready ? C.green : S.on('ans') ? C.red : C.teal} strokeWidth={2.5} />
        <text x={LX - 75} y={LY - 46} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={800} fill={C.text}>DataIsReady</text>
        <rect x={LX + 15} y={LY - 70} width={120} height={36} rx={5} fill={rgba(S.on('ans') ? C.red : C.teal, 0.2)} stroke={S.on('ans') ? C.red : C.teal} strokeWidth={2.5} />
        <text x={LX + 75} y={LY - 46} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={800} fill={C.text}>{data ? 'TheData 412' : 'TheData'}</text>
        <Gatepost x={1060} ground={G} tied={0} gate={1} o={0.9} />
        <Arrival at="fire" from={[1980, 260]} to={[b5x, b5y]} />
      </Svg>
      {/* the reader, drained of colour while suspended on the entry */}
      {S.on('wait') ? (
        <div style={{position: 'absolute', left: rx - 70, top: G - 190, width: 140, height: 200, opacity: S.lin('wait', 12)}}>
          {grey > 0.01 ? <Fx w={140} h={200} effects={[grayscale({amount: grey})]}>{reader}</Fx> : reader}
        </div>
      ) : null}
      <Lbl at="wait" d={20} x={1110} y={G + 20} c={C.dim} s={22} out="fire">waiting at the entry</Lbl>
      <Lbl at="fire" d={60} x={900} y={G + 20} c={C.green} s={22} out="src">barrier open: one value, then closed again</Lbl>
      {S.on('src') ? <Pill x={b5x - 70} y={LY + 50} c={C.slate} s={20} o={S.lin('src', 12)}>input: SafePort</Pill> : null}
      {/* the pause: could it be protected in? */}
      <In at="q" x={100} y={300} w={900} from="up">
        <Src x={0} y={0} w={900} s={24} title="the object's own variable, with in added" lines={OWN_IN} static_ />
        <div style={{position: 'absolute', left: 31 + 14.4 * 18 - 6, top: 44, width: 14.4 * 2 + 12, height: 36, borderRadius: 6, border: `2px dashed ${S.on('ans') ? C.red : C.gold}`}} />
        {S.on('ans') ? <div style={{position: 'absolute', left: 31 + 14.4 * 18 - 10, top: 60, width: 14.4 * 2 + 20, height: 4, background: C.red, opacity: S.lin('ans', 10)}} /> : null}
      </In>
      <Lbl at="q" d={10} x={100} y={420} c={C.text} s={28} w={860}>It only ever reads an input port. Can it be protected in?</Lbl>
      <Countdown x={600} y={660} r={64} />
      <Lbl at="ans" d={10} x={100} y={520} c={C.red} s={28} w={900}>No: it also holds its own elements, and writes them.</Lbl>
      <Lbl at="ans" d={40} x={100} y={600} c={C.dim} s={20} w={900} mono>-- Note that we cannot make SafePort "protected in" because not all of its elements are of mode in</Lbl>
      {void FONT}{void T}{void smooth}
    </>
  );
};
