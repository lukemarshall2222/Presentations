// Scenes for section 6: Contracts (S6-1 a gate on the way in, a meter on the way out; S6-2 the threshold knob).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow, rnd} from '../kit';
import {CodeCard, Stamp, Mark} from '../kani';
import {Illus} from '../fx';
import {Cap, KTab, Mono, Cloud, Lamp, mix, clamp01} from '../motifs';

/** The noise gate: two posts and a bar, its threshold label above; rim colours it (gold = assumed). */
const Gate: React.FC<{x: number; y: number; h?: number; label: React.ReactNode; rim?: number; open?: number; s?: number}> = ({x, y, h = 150, label, rim = 0, open = 0, s = 1}) => {
  const col = rim > 0.5 ? C.gold : C.slate;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 90 * s, height: h}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 14 * s, height: h, borderRadius: 6, background: col}} />
      <div style={{position: 'absolute', right: 0, top: 0, width: 14 * s, height: h, borderRadius: 6, background: col}} />
      <div style={{position: 'absolute', left: 14 * s, right: 14 * s, top: h * 0.1 + open * h * 0.0, height: h * 0.8 * (1 - open * 0.0), boxSizing: 'border-box', border: `3px solid ${rgba(col, 0.7)}`, background: `repeating-linear-gradient(0deg, ${rgba(col, 0.35)} 0 8px, transparent 8px 16px)`, borderRadius: 6}} />
      <div style={{position: 'absolute', left: -120, right: -120, top: -46 * s, textAlign: 'center', fontFamily: MONO, fontSize: 26 * s, fontWeight: 700, color: col, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
};

// ---------------------------------------------------------------- S6-1 · Contracts: assumed in, checked out
export const F14: React.FC = () => {
  const S = useS();
  const GX = 1240, GY = 440, GH = 150;
  const flow = S.on('28.80s');
  const toMeter = S.on('33.76s');
  const dots = Array.from({length: 14}, (_, i) => i);
  const tFlow = flow ? S.f - S.at('28.80s') : 0;
  return (
    <>
      {/* s1: ratio_plain */}
      <CodeCard x={100} y={150} w={780} s={26} at="s1" gut lines={[{t: 'pub fn ratio_plain(n: u32, d: u32) -> u32 {', m: 'c'}, {t: '    n / d', m: 'c'}, {t: '}', m: 'c'}]} marks={[{at: '12.08s', line: 2, a: 4, b: 9, c: C.red}]} />
      {S.on('12.88s') ? ['Check 1: ratio_plain.assertion.1', '         - Status: FAILURE', '         - Description: "attempt to divide by zero"'].map((l, i) => (
        <Mono key={i} x={100} y={310 + i * 34} s={23} c={i ? (i === 1 ? C.red : C.text) : '#c9ced8'} w={i ? 700 : 500} style={{opacity: S.lin('12.88s', 8, i * 3)}}>{l}</Mono>
      )) : null}
      <Svg>
        {S.on('10.72s') ? <Cloud x={980} y={180} w={240} h={120} n={46} seed="d1" p={S.ease('10.72s', 18)} red={0} redP={S.on('12.08s') ? S.lin('12.08s', 8) : 0} r={6} /> : null}
        <Arrow x1={1240} y1={240} x2={1440} y2={240} at="10.72s" d={8} color={C.violet} w={5} />
      </Svg>
      {S.on('12.08s') ? <div style={{position: 'absolute', left: 980 + rnd('d1x0') * 240 - 12, top: 180 + rnd('d1y0') * 120 + 12, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.red}}>0</div> : null}
      <In at="10.72s" x={1450} y={200} w={160} h={80} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${S.on('12.88s') ? C.red : C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>n / d</div>
      </In>
      {S.on('10.72s') ? <div style={{position: 'absolute', left: 1000, top: 140, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet, opacity: S.lin('10.72s', 8)}}>every d</div> : null}

      {/* s2: ratio with its contract */}
      <CodeCard x={100} y={440} w={780} s={26} at="s2" gut lines={[
        {t: '#[kani::requires(d != 0)]', m: 'k'}, {t: '#[kani::ensures(|r: &u32| *r <= n)]', m: 'k'}, {t: 'pub fn ratio(n: u32, d: u32) -> u32 {', m: 'c'}, {t: '    n / d', m: 'c'}, {t: '}', m: 'c'},
      ]} hl={[{at: '19.68s', a: 1, b: 1, c: C.violet, until: '21.76s'}, {at: '21.76s', a: 2, b: 2, c: C.violet, until: '25.96s'}]} />
      {S.on('s2') ? <Illus x={980} y={GY - 110} /> : null}
      {/* the cloud reaches the gate: 0 is held, everything else goes through */}
      {S.on('s2') ? <Svg><Cloud x={980} y={GY + 20} w={200} h={110} n={40} seed="d2" p={S.ease('s2', 16)} r={6} /></Svg> : null}
      {flow ? dots.map(i => {
        const zero = i === 0;
        const ph = rnd('ph' + i);
        const spd = 9;
        const L = (toMeter ? 1680 : 1420) - 1100;
        const raw = (tFlow * spd + ph * L) % L;
        const born = tFlow * spd > ph * 30;
        if (!born) return null;
        const x = zero ? Math.min(1100 + tFlow * spd, GX - 18) : 1100 + raw;
        const y = GY + GH / 2 - 8 + (rnd('py' + i) - 0.5) * 50;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: zero ? 28 : 14, height: zero ? 28 : 14, borderRadius: 99, background: zero ? rgba(C.red, 0.25) : C.violet, border: zero ? `3px solid ${C.red}` : undefined, fontFamily: MONO, fontSize: 18, fontWeight: 800, color: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: !zero && x > GX + 10 && x < GX + 80 ? 0.5 : 1}}>{zero ? '0' : ''}</div>;
      }) : null}
      {S.on('19.68s') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('19.68s', 10)}}><Gate x={GX} y={GY} h={GH} label="d != 0" /></div> : null}
      {S.on('19.68s') ? <div style={{position: 'absolute', left: GX - 40, top: GY + GH + 8, width: 170, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>gate</div> : null}
      <In at="19.68s" x={1400} y={GY + 35} w={150} h={80} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>n / d</div>
      </In>
      {S.on('21.76s') ? (
        <div style={{position: 'absolute', left: 1640, top: GY - 10, width: 90, height: GH + 20, opacity: S.lin('21.76s', 10)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#0b0c10', border: `2px solid ${rgba(C.slate, 0.7)}`}} />
          <div style={{position: 'absolute', left: -10, right: -10, top: 30, borderTop: `4px solid ${C.violet}`}} />
          <div style={{position: 'absolute', left: 100, top: 14, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>n</div>
          <div style={{position: 'absolute', left: -40, right: -40, top: GH + 30, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>meter</div>
          {toMeter ? Array.from({length: Math.min(10, Math.floor((S.f - S.at('33.76s')) / 3) + 1)}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: 12 + rnd('m' + i) * 60, top: 44 + rnd('mm' + i) * (GH - 44), width: 10, height: 10, borderRadius: 99, background: C.green}} />
          )) : null}
        </div>
      ) : null}
      <Mono x={100} y={720} s={22} c="#c9ced8"><span style={{opacity: S.on('25.96s') ? S.lin('25.96s', 8) : 0}}>Autoharness: Checking function ratio's contract against all possible inputs...</span></Mono>
      <Stamp x={1220} y={680} ok at="35.84s" s={28} />

      {/* s3: the table, and contracts switched on by -Z autoharness */}
      <KTab x={100} y={800} s={24} rows={[
        {c: ['contract', 'ratio', '#[kani::proof_for_contract]', 'Success'], at: '39.12s', hl: '39.12s', hc: C.violet},
        {c: ['contract', 'ratio_plain', '#[kani::proof]', 'Failure'], at: '39.12s', d: 4},
      ]} />
      {S.on('43.12s', -20) ? (
        <div style={{position: 'absolute', left: 1240, top: 790, opacity: S.lin('43.12s', 10, -20)}}>
          <div style={{position: 'absolute', left: 0, top: 50, width: 560, height: 8, borderRadius: 4, background: '#c4c9d4'}} />
          <div style={{position: 'absolute', left: -10, top: 30, padding: '6px 12px', borderRadius: 8, background: C.orange, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.bg, whiteSpace: 'nowrap'}}>-Z autoharness</div>
          {[{t: 'function contracts', k: '43.12s', x: 330}, {t: 'loop contracts', k: '44.32s', x: 520}].map(o => (
            <React.Fragment key={o.t}>
              <Lamp x={o.x} y={54} r={16} on={S.on(o.k) ? S.lin(o.k, 6) : 0} c={C.green} />
              <div style={{position: 'absolute', left: o.x - 110, width: 220, top: 84, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: S.on(o.k) ? C.text : C.dim}}>{o.t}</div>
            </React.Fragment>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2 · Assumed means trusted
export const F15: React.FC = () => {
  const S = useS();
  const NL = {x: 200, y: 660, w: 1400};
  const sx = (v: number) => NL.x + (v / 200) * NL.w;
  const knob = S.on('12.00s') ? S.ease('12.00s', 40) : 0;
  const thr = mix(0.5, 100.5, knob);
  const band = S.on('18.88s') ? S.lin('18.88s', 10) : 0;
  const hide = S.on('26.00s') ? S.lin('26.00s', 14) : 0;
  const strong = S.on('15.04s');
  const GX = 820, GY = 220;
  const callers = S.on('20.96s') ? S.f - S.at('20.96s') : -1;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin(0, 10)}}><Gate x={GX} y={GY} h={260} s={1.6} label={strong ? 'd > 100' : 'd != 0'} rim={S.on('3.28s') ? S.lin('3.28s', 8) : 0} /></div>
      <Cap at="3.28s" x={GX + 190} y={GY + 196} w={420} s={30} c={C.gold}>assumed, not checked</Cap>
      {/* the threshold knob */}
      {S.on('12.00s') ? (
        <div style={{position: 'absolute', left: GX + 210, top: GY + 40, width: 110, height: 110, opacity: S.lin('12.00s', 8)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 99, background: 'linear-gradient(180deg, #4a5160, #2b3039)', border: `4px solid ${C.slate}`, transform: `rotate(${-120 + 230 * knob}deg)`}}>
            <div style={{position: 'absolute', left: 50, top: 6, width: 8, height: 34, borderRadius: 4, background: C.gold}} />
          </div>
          <div style={{position: 'absolute', left: -40, right: -40, top: 120, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>threshold</div>
        </div>
      ) : null}
      {S.on('12.00s') ? <Illus x={GX + 210} y={GY + 250} t="for example" /> : null}
      {/* the contract line */}
      <In at={0} x={1240} y={200} w={600} from="fade">
        <div style={{display: 'inline-block', padding: '10px 20px', borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet}}>{strong ? '#[kani::requires(d > 100)]' : '#[kani::requires(d != 0)]'}</div>
      </In>
      <Stamp x={1240} y={300} ok at="16.80s" s={28} />
      {/* the number line */}
      <Svg>
        {S.on('s1') ? <g opacity={S.lin('s1', 10)}>
          <line x1={NL.x} y1={NL.y} x2={NL.x + NL.w} y2={NL.y} stroke={C.line} strokeWidth={5} />
          {[0, 100, 200].map(v => <g key={v}><line x1={sx(v)} y1={NL.y - 10} x2={sx(v)} y2={NL.y + 10} stroke={C.dim} strokeWidth={3} /><text x={sx(v) + (v === 1 ? 10 : 0)} y={NL.y + 46} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">{v === 200 ? '…' : v}</text></g>)}
          <line x1={sx(thr)} y1={NL.y - 60} x2={sx(thr)} y2={NL.y + 14} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
          <text x={sx(thr) + 12} y={NL.y - 40} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={24}>threshold</text>
        </g> : null}
        {band > 0 ? <rect x={sx(1)} y={NL.y - 22} width={sx(100) - sx(1)} height={44} rx={10} fill={rgba(C.gold, 0.45 * band * (1 - 0.6 * hide))} /> : null}
      </Svg>
      <Cap at="8.64s" out="12.00s" x={NL.x} y={NL.y + 70} w={800} s={28} c={C.dim}>only <span style={{fontFamily: MONO}}>0</span> is held back</Cap>
      {/* callers turned back at the shut gate */}
      {callers >= 0 ? Array.from({length: 8}, (_, i) => {
        const t = clamp01((callers - i * 4) / 30);
        if (t <= 0) return null;
        const v = 5 + i * 12;
        const x0 = sx(v), y0 = NL.y - 30;
        const gx = GX + 30, gy = GY + 270;
        const go = t < 0.6 ? t / 0.6 : 1 - (t - 0.6) / 0.4 * 0.7;
        return <div key={i} style={{position: 'absolute', left: mix(x0, gx, go) - 8, top: mix(y0, gy, go) - 8, width: 16, height: 16, borderRadius: 99, background: C.gold, opacity: (1 - 0.6 * hide)}} />;
      }) : null}
      <Note2 at="23.04s" x={sx(30)} y={NL.y + 70} hide={hide}>never tried</Note2>
      <Illus x={sx(105)} y={NL.y + 70} at="20.96s" />

      {/* s4: an unsafe fn's safety rule becomes a requires */}
      <In at="s4" x={1300} y={880} from="fade"><Illus x={0} y={0} t="for example" /></In>
      {S.on('35.40s') ? <div style={{position: 'absolute', left: mix(140, 100, S.ease('35.40s', 16)), top: mix(872, 820, S.ease('35.40s', 16)), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet, opacity: S.lin('35.40s', 8)}}>#[kani::requires(d != 0)]</div> : null}
      <In at="s4" x={100} y={870} from="fade">
        <div style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.45, whiteSpace: 'pre'}}>
          <div style={{color: C.dim, position: 'relative', display: 'inline-block', opacity: S.on('35.40s') ? 1 - 0.6 * S.lin('35.40s', 10) : 1}}>{'/// # Safety: `d` must not be zero.'}
            {S.on('31.40s') ? <div style={{position: 'absolute', left: 0, top: '50%', height: 4, width: `${100 * S.ease('31.40s', 12)}%`, background: C.red}} /> : null}
          </div>
          {S.on('31.40s') ? <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, marginLeft: 20, opacity: S.lin('31.40s', 8, 8)}}>not read</span> : null}
          <div style={{color: C.text}}><span style={{color: '#d6a8e8'}}>unsafe fn</span> ratio_unchecked(n: <span style={{color: '#e6c07b'}}>u32</span>, d: <span style={{color: '#e6c07b'}}>u32</span>) -&gt; <span style={{color: '#e6c07b'}}>u32</span> {'{ … }'}</div>
        </div>
      </In>
    </>
  );
};
const Note2: React.FC<{at: string; x: number; y: number; hide: number; children: React.ReactNode}> = ({at, x, y, hide, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold, opacity: S.lin(at, 8) * (1 - 0.5 * hide)}}>{children}</div>;
};
void T; void Mark;
