// Scenes for section 3: The contract (S3-1 … S3-4)
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {LibCard, libGeo, TOK, Lead, Balance, MAX_S, Bench, Tick, txt, lerp, clamp01, bell, typed, mo} from '../motifs';

// ---------------------------------------------------------------- S3-1 · The example
export const F06: React.FC = () => {
  const S = useS();
  const X = 660, Y = 290, s = 36;
  const g = libGeo(X, Y, s);
  const W = Math.round(g.padL + 32 * g.cw + s);
  const open = S.sp('0.48s');
  const ghost = S.on('6.72s') && !S.on('7.68s', 6) ? S.ease('6.72s', 8) : S.on('7.68s') ? 1 - S.ease('7.68s', 8) : 0;
  const label = S.on('10.16s') ? S.lin('10.16s', 10) : 0;
  const reqLift = S.ease('12.24s', 10) * (1 - S.ease('s3', 10));
  const ensLift = S.ease('s3', 10);
  const arrowsOut = S.lin('s4', 12);
  const body = S.lin('26.56s', 10);
  return (
    <>
      <H color={C.blue}>The example</H>
      {/* the specimen opens into the full card */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${lerp(0.3, 1, open)})`, transformOrigin: `${X + W / 2}px ${Y + 200}px`, opacity: Math.min(1, open * 2)}}>
        <LibCard x={X} y={Y} s={s}
          fx={{
            1: {dy: -30 * ghost, o: 1 - 0.65 * ghost, bg: S.on('2.40s') && !S.on('s2') ? rgba(C.blue, 0.14 * S.lin('2.40s', 8)) : undefined},
            3: {grey: ghost, dx: -14 * reqLift, bg: reqLift > 0 ? rgba(C.gold, 0.12 * reqLift) : undefined},
            4: {grey: ghost, dx: -14 * ensLift * (1 - arrowsOut), bg: ensLift > 0 ? rgba(C.violet, 0.14 * ensLift * (1 - arrowsOut)) : undefined},
            5: {bg: body > 0 ? rgba(C.blue, 0.12 * body) : undefined}, 6: {bg: body > 0 ? rgba(C.blue, 0.12 * body) : undefined}, 7: {bg: body > 0 ? rgba(C.blue, 0.12 * body) : undefined},
          }}
          tint={S.on('22.32s') ? [{tok: TOK.result, c: C.violet, glow: 1 - 0.5 * S.lin('22.32s', 20, 8)}] : []}
          label={1 + 0.0 * label} labelC={label > 0 ? C.violet : C.violet} />
      </div>
      {/* a glow on the label when the contract is named */}
      {label > 0 ? <div style={{position: 'absolute', left: X + g.padL - s * 0.45, top: g.ly(3) - g.lh / 2 - 4, width: 30 * g.cw + s * 0.9, height: g.lh * 2 + 8, borderRadius: 10, boxShadow: `0 0 ${30 * label}px ${rgba(C.violet, 0.5 * label)}`, border: `3px solid ${rgba(C.violet, label)}`, boxSizing: 'border-box'}} /> : null}
      {/* won't compile */}
      {ghost > 0 ? (
        <>
          <div style={{position: 'absolute', left: X + g.padL, top: g.ly(4) + g.lh * 0.42, width: 29 * g.cw * ghost, height: 4, background: C.red, opacity: ghost}} />
          <div style={{position: 'absolute', left: X + g.padL, top: g.ly(3) + g.lh * 0.42, width: 27 * g.cw * ghost, height: 4, background: C.red, opacity: ghost}} />
          <div style={{position: 'absolute', left: X + W + 30, top: g.ly(3) - 20, opacity: ghost, ...txt(34, 700, C.red), fontStyle: 'italic'}}>won't compile</div>
        </>
      ) : null}
      {S.on('2.40s') && !S.on('s2') ? <div style={{position: 'absolute', left: X + W + 30, top: g.ly(1) - 20, opacity: S.lin('2.40s', 10) * (1 - S.lin('6.72s', 6)), ...txt(30, 600, C.blue)}}>brings in the attributes</div> : null}
      {/* the caller and the two promises */}
      <In at="10.16s" x={100} y={g.ly(5) - 36} out="s4" from="left">
        <Chip color={C.slate} size={36}>caller</Chip>
      </In>
      {S.on('15.52s') ? (
        <>
          <Lead x1={300} y1={g.ly(5) - 8} x2={X - 16} y2={g.ly(5) - 8} at="15.52s" c={C.gold} w={6} head o={1 - arrowsOut} />
          <div style={{position: 'absolute', left: 300, top: g.ly(5) - 64, width: X - 316, textAlign: 'center', opacity: S.lin('15.52s', 10, 8) * (1 - arrowsOut), ...txt(28, 700, C.gold)}}>caller promises</div>
        </>
      ) : null}
      {S.on('20.32s') ? (
        <>
          <Lead x1={X - 16} y1={g.ly(6) + 16} x2={300} y2={g.ly(6) + 16} at="20.32s" c={C.violet} w={6} head o={1 - arrowsOut} />
          <div style={{position: 'absolute', left: 240, top: g.ly(6) + 36, width: X - 220, textAlign: 'center', opacity: S.lin('20.32s', 10, 8) * (1 - arrowsOut), ...txt(28, 700, C.violet)}}>function promises back</div>
        </>
      ) : null}
      {S.on('24.32s') ? (() => {
        const a = g.box(TOK.result), b = g.box(TOK.ret);
        return <>
          <Lead x1={a.cx} y1={a.y + a.h - 2} x2={b.x - 6} y2={b.y + 4} at="24.32s" c={C.violet} w={3} o={1 - arrowsOut} />
          <div style={{position: 'absolute', left: b.x - 6, top: b.y + 4, width: b.w + 12, height: b.h - 8, borderRadius: 8, border: `3px solid ${C.violet}`, opacity: S.lin('24.32s', 8, 8) * (1 - arrowsOut)}} />
        </>;
      })() : null}
      {S.on('24.32s') ? <div style={{position: 'absolute', left: X + W + 30, top: g.ly(4) - 20, opacity: S.lin('24.32s', 10) * (1 - arrowsOut), ...txt(30, 600, C.violet)}}><span style={{fontFamily: MONO}}>result</span> = the return value</div> : null}
      {S.on('12.24s') && !S.on('s3') ? <div style={{position: 'absolute', left: X + W + 30, top: g.ly(3) - 20, opacity: S.lin('12.24s', 10), ...txt(30, 600, C.gold)}}>precondition</div> : null}
      {S.on('s3') && !S.on('24.32s') ? <div style={{position: 'absolute', left: X + W + 30, top: g.ly(4) - 20, opacity: S.lin('s3', 10), ...txt(30, 600, C.violet)}}>postcondition</div> : null}
      {S.on('28.56s') ? <div style={{position: 'absolute', left: X + W + 30, top: g.ly(6) - 20, opacity: S.lin('28.56s', 10), ...txt(34, 600, C.blue), fontStyle: 'italic'}}>ordinary Rust</div> : null}
      {S.on('30.64s') ? (() => {
        const b = g.box(TOK.body);
        return <div style={{position: 'absolute', left: b.x, top: b.y + b.h - 8, width: b.w * S.ease('30.64s', 10), height: 4, borderRadius: 2, background: C.blue}} />;
      })() : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · The view operator
export const F07: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 26;
  const g = libGeo(X, Y, s);
  const ats = [TOK.at1, TOK.at2, TOK.at3, TOK.at4];
  const pulse = (k: string, dur = 20) => S.on(k) ? bell(S.lin(k, dur)) : 0;
  const tint = ats.map((t, i) => ({tok: t, c: C.teal, o: S.on('0.96s', i * 5) ? 1 : 0.999, glow: i === 0 ? pulse('11.08s') : i >= 2 ? pulse('38.80s') : 0})).filter((_, i) => S.on('0.96s', i * 5));
  const NX = 900, NY = 250, NW = 920, NH = 580; // the notebook
  const LY = NY + 330; // the number line
  const bdim = S.lin('s3', 12);
  const reading = S.on('29.04s') ? MAX_S : undefined;
  const copy = S.ease('12.48s', 26);
  return (
    <>
      <H color={C.teal}>The view operator</H>
      <Bench y={920} />
      <LibCard x={X} y={Y} s={s} tint={tint} />
      {/* the balance */}
      <In at="3.84s" x={0} y={0} from="down">
        <Balance x={X} y={600} s={0.9} o={1 - 0.6 * bdim} lamp={-1} bits={S.lin('5.28s', 18)} plate={S.lin('6.80s', 10)} reading={reading}
          bright={S.on('26.44s') ? S.lin('26.44s', 10) * (1 - bdim) : 0} grain={S.on('29.52s') ? S.lin('29.52s', 18) : -1} flash={S.on('30.24s') ? (S.on('s3') ? 0.6 : 0.6 + 0.4 * Math.sin(S.f * 0.6)) : 0} />
      </In>
      {S.on('8.00s') ? <div style={{position: 'absolute', left: X + 590, top: 760, opacity: S.lin('8.00s', 10) * (1 - 0.6 * bdim), ...txt(28, 500, C.dim), fontStyle: 'italic'}}>about 9.2<br />quintillion</div> : null}
      {S.on('30.24s') ? <div style={{position: 'absolute', left: X + 590, top: 650, opacity: S.lin('30.24s', 6) * (1 - 0.6 * bdim), ...txt(34, 800, C.red)}}>overflow</div> : null}
      {S.on('30.24s') ? <Illus x={X + 590} y={700} at="30.24s" /> : null}
      {/* the lab notebook */}
      <In at="12.48s" x={NX} y={NY} w={NW} h={NH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#e9e3d6', boxShadow: '0 22px 50px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: NW / 2 - 2, top: 0, width: 4, height: NH, background: '#b9b09c'}} />
        {Array.from({length: 11}, (_, i) => <div key={i} style={{position: 'absolute', left: 24, right: 24, top: 70 + i * 48, height: 1.5, background: rgba('#8aa0b8', 0.35)}} />)}
        <div style={{position: 'absolute', left: 30, top: 18, ...txt(22, 800, '#7a7060'), letterSpacing: 2.5, textTransform: 'uppercase'}}>lab notebook</div>
      </In>
      {/* the reading copied in */}
      {S.on('12.48s') ? (
        <div style={{position: 'absolute', left: lerp(X + 160, NX + 50, copy), top: lerp(700, NY + 90, copy), opacity: Math.min(1, S.lin('12.48s', 6)), ...txt(lerp(34, 64, copy), 700, '#1f6f66', true)}}>a@</div>
      ) : null}
      {S.on('14.08s') ? <div style={{position: 'absolute', left: NX + 160, top: NY + 106, opacity: S.lin('14.08s', 12), ...txt(32, 600, '#2b2620')}}>its mathematical meaning</div> : null}
      {S.on('18.40s') ? <div style={{position: 'absolute', left: NX + 50, top: NY + 190, opacity: S.lin('18.40s', 8)}}><Chip color="#1f6f66" size={30} mono solid>Int</Chip></div> : null}
      {S.on('19.20s') ? <div style={{position: 'absolute', left: NX + 170, top: NY + 196, opacity: S.lin('19.20s', 12), ...txt(30, 500, '#2b2620')}}>a whole number, no ceiling</div> : null}
      {/* the number line: ruled across the spread and off both page edges */}
      {S.on('20.88s') ? (() => {
        const p = S.ease('20.88s', 22);
        const x0 = NX + NW / 2 - (NW / 2 + 120) * p, x1 = NX + NW / 2 + (NW / 2 + 80) * p;
        return (
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <defs><linearGradient id="nl" x1={NX - 120} x2={NX + NW + 80} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={C.teal} stopOpacity={0} /><stop offset="0.12" stopColor={C.teal} /><stop offset="0.88" stopColor={C.teal} /><stop offset="1" stopColor={C.teal} stopOpacity={0} /></linearGradient></defs>
            <line x1={x0} y1={LY} x2={x1} y2={LY} stroke="url(#nl)" strokeWidth={5} />
            {Array.from({length: 15}, (_, i) => { const tx = NX + 60 + i * 66; return tx > x0 && tx < x1 ? <line key={i} x1={tx} y1={LY - 10} x2={tx} y2={LY + 10} stroke={rgba('#1f6f66', 0.6)} strokeWidth={2.5} /> : null; })}
          </svg>
        );
      })() : null}
      {S.on('23.20s') ? <><div style={{position: 'absolute', left: NX + 456 - 9, top: LY - 9, width: 18, height: 18, borderRadius: 9, background: '#1f6f66', opacity: S.lin('23.20s', 6)}} /><div style={{position: 'absolute', left: NX + 456 - 40, top: LY + 22, width: 80, textAlign: 'center', ...txt(30, 700, '#1f6f66', true)}}>x</div></> : null}
      {S.on('25.04s') ? <><div style={{position: 'absolute', left: NX + 522 - 9, top: LY - 9, width: 18, height: 18, borderRadius: 9, background: '#1f6f66', opacity: S.lin('25.04s', 6)}} /><div style={{position: 'absolute', left: NX + 522 - 60, top: LY + 60, width: 160, textAlign: 'center', ...txt(30, 700, '#1f6f66', true)}}>x + 1</div></> : null}
      {S.on('25.04s') ? (
        <div style={{position: 'absolute', left: NX + 330, top: LY + 130, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin('25.04s', 10, 6)}}>
          <div style={{...txt(40, 700, '#1f6f66', true)}}>x &lt; x + 1</div>
          <div style={{position: 'relative', width: 44, height: 44}}><Tick x={22} y={22} s={44} c="#1f6f66" /></div>
        </div>
      ) : null}
      {/* s3: the + 1 ringed, a lead to the notebook; both sides underlined */}
      {S.on('32.64s') ? (() => {
        const b = g.box(TOK.plus1);
        return (
          <>
            <div style={{position: 'absolute', left: b.x - 8, top: b.y - 2, width: b.w + 16, height: b.h + 4, borderRadius: 999, border: `3px solid ${C.teal}`, opacity: S.lin('32.64s', 8)}} />
            <Lead x1={b.x + b.w + 10} y1={b.cy} x2={NX + 20} y2={LY - 30} at="32.64s" d={4} c={C.teal} w={3} bend={-60} />
          </>
        );
      })() : null}
      {S.on('37.16s') ? [TOK.result, TOK.aPlus1].map((t, i) => {
        const b = g.box(t);
        return <div key={i} style={{position: 'absolute', left: b.x, top: b.y + b.h - 6, width: b.w * S.ease('37.16s', 10, i * 5), height: 4, borderRadius: 2, background: C.teal}} />;
      }) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 · Reading the contract (wave)
export const F08: React.FC = () => {
  const S = useS();
  const s = 30;
  const move = S.ease('25.04s', 22);
  const X = lerp(100, 1120, move), Y = 300;
  const g = libGeo(X, Y, s);
  const W = Math.round(g.padL + 32 * g.cw + s);
  const g0 = libGeo(100, Y, s);
  const RX = 980, RY = 270, RW = 840, RH = 440;
  const recO = 1 - S.lin('s2', 14);
  const phrases: {k: string; t: React.ReactNode; tok: readonly [number, number, number]}[] = [
    {k: '3.84s', t: <>for every {mo('a', '#2b2620')}</>, tok: TOK.argA},
    {k: '4.96s', t: <>below the maximum {mo('i64', '#2b2620')}</>, tok: TOK.req},
    {k: '8.00s', t: <>{mo('add_one', '#2b2620')} returns a value</>, tok: TOK.resultW},
    {k: '9.76s', t: <>which, as a number,</>, tok: TOK.at3},
    {k: '10.72s', t: <>is {mo('a', '#2b2620')} plus one.</>, tok: TOK.aPlus1},
  ];
  const leadsOut = '12.40s';
  // the attribute lines: shimmer on "disappear." (about 1.5 s), evaporate, condense back on "compiles"
  const hz = S.on('22.80s') ? S.lin('22.80s', 45) : 0;
  const gone = S.on('22.80s') && !S.on('25.68s');
  const evap = S.ease('22.80s', 45, 4);
  const back = S.on('25.68s') ? S.ease('25.68s', 16) : 0;
  const waveOn = S.on('22.80s') && hz < 1;
  const coil = S.lin('19.84s', 14) * (1 - move);
  return (
    <>
      <H color={C.violet}>Reading the contract</H>
      <Bench y={880} />
      <LibCard x={X} y={Y} s={s} attrs={!S.on('22.80s') || back > 0} label={S.on('22.80s') ? back : 1} o={1}
        fx={back > 0 ? {3: {o: back}, 4: {o: back}} : {}}
        tint={S.on('13.12s') && !S.on('s2') ? [{tok: TOK.reqA, c: C.gold}] : []} />
      {/* the heat haze on the two attribute lines */}
      {gone && evap < 1 ? (
        <Fx x={X} y={g.ly(3) - g.lh / 2 - 30} w={W} h={g.lh * 2 + 60} effects={waveOn ? [wave({amplitude: 2 + 9 * bell(hz), wavelength: 70, phase: S.f * 0.7, direction: 'horizontal'})] : []}
          style={{opacity: 1 - evap, transform: `translateY(${-50 * evap}px)`}}>
          <div style={{position: 'absolute', left: g.padL - s * 0.45, top: 26, width: 30 * g.cw + s * 0.9, height: g.lh * 2 + 8, borderRadius: 10, background: rgba(C.violet, 0.12), border: `2.5px solid ${rgba(C.violet, 0.8)}`, boxSizing: 'border-box'}} />
          {[3, 4].map((n, i) => <div key={n} style={{position: 'absolute', left: g.padL, top: 30 + i * g.lh, ...txt(s, 700, C.violet, true), lineHeight: `${g.lh}px`}}>{['#[requires(a@ < i64::MAX@)]', '#[ensures(result@ == a@ + 1)]'][i]}</div>)}
        </Fx>
      ) : null}
      {/* the record card */}
      {recO > 0 ? (
        <div style={{opacity: recO}}>
          <In at={0} x={RX} y={RY} w={RW} h={RH} from="fade">
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#efe9de', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
            <div style={{position: 'absolute', left: 30, top: 20, ...txt(22, 800, '#7a7060'), letterSpacing: 2.5, textTransform: 'uppercase'}}>record card</div>
            {S.on('2.48s') ? <div style={{position: 'absolute', left: 30, top: 62, width: (RW - 60) * S.lin('2.48s', 12), height: 2, background: '#c9c0ad'}} /> : null}
          </In>
          {phrases.map((ph, i) => S.on(ph.k) ? (
            <div key={i} style={{position: 'absolute', left: RX + 40, top: RY + 80 + i * 68, ...txt(40, 600, i < 1 && S.on('13.12s') ? '#9a5a00' : '#2b2620'), clipPath: `inset(0 ${(1 - S.lin(ph.k, 12)) * 100}% 0 0)`}}>{ph.t}</div>
          ) : null)}
          {phrases.map((ph, i) => {
            const b = g0.box(ph.tok);
            return <Lead key={'l' + i} x1={b.cx} y1={b.y + 4} x2={RX + 30} y2={RY + 108 + i * 68} at={ph.k} out={leadsOut} c={C.violet} w={2.5} bend={-30} />;
          })}
        </div>
      ) : null}
      {/* the hot plate under the card, and a run-time meter */}
      {S.on('s2') ? (
        <div style={{opacity: S.lin('s2', 10) * (1 - S.lin('25.04s', 12))}}>
          <div style={{position: 'absolute', left: 100, top: Y + g.h + 8, width: W, height: 70, borderRadius: 12, background: '#2b2f38', border: `3px solid ${C.slate}`}}>
            <div style={{position: 'absolute', left: 30, right: 30, top: 10, height: 14, borderRadius: 7, background: coil > 0 ? `linear-gradient(90deg, ${rgba('#ff6a3d', 0.4 + 0.6 * coil)}, ${rgba(C.orange, 0.5 + 0.5 * coil)})` : '#3b414e', boxShadow: coil > 0 ? `0 -6px ${30 * coil}px ${rgba('#ff6a3d', 0.8 * coil)}` : undefined}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', ...txt(28, 700, C.text, true)}}>cargo build / cargo test</div>
          </div>
          <div style={{position: 'absolute', left: 100 + W + 50, top: Y + 80, width: 220, height: 220, opacity: S.lin('15.68s', 10)}}>
            <svg width={220} height={220}><circle cx={110} cy={110} r={96} fill="#111318" stroke={C.slate} strokeWidth={4} /><path d="M40,150 A80,80 0 1 1 180,150" fill="none" stroke={C.line} strokeWidth={10} /><line x1={110} y1={110} x2={58} y2={158} stroke={C.green} strokeWidth={6} strokeLinecap="round" /></svg>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', ...txt(48, 800, C.green, true)}}>0</div>
            <div style={{position: 'absolute', left: -20, right: -20, top: 232, textAlign: 'center', ...txt(28, 600, C.dim)}}>run-time cost</div>
          </div>
        </div>
      ) : null}
      {S.on('25.04s') ? (
        <div style={{position: 'absolute', left: 1120, top: Y + g.h + 8, width: W, height: 70, borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1), opacity: S.lin('25.04s', 12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.violet, true)}}>cargo creusot</div>
      ) : null}
      {S.on('s2') ? <Illus x={1600} y={150} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-4 · Pause: why less-than? (callback: S3-2's balance)
export const F09: React.FC = () => {
  const S = useS();
  const up = S.ease('s1', 20);
  const QX = 460, QY = 290, QW = 1000;
  const req = '#[requires(a@ < i64::MAX@)]';
  const lt = S.on('3.52s') ? S.lin('3.52s', 8) : 0;
  const tp = S.lin('1.60s', 30);
  const n = Math.round(req.length * tp);
  const sel = S.on('20.31s') ? S.lin('20.31s', 10) : 0;
  const selOn = S.ease('22.15s', 12);
  const wrapped = S.on('22.60s') && !S.on('23.87s');
  const fence = S.on('23.87s') ? S.sp('23.87s', 0, {damping: 12}) : 0;
  let reading: string = MAX_S;
  if (!S.on('13.71s')) reading = '9,223,372,036,854,775,806';
  if (wrapped) reading = '−9,223,372,036,854,775,808';
  if (S.on('23.87s') && !S.on('25.07s')) reading = '9,223,372,036,854,775,806';
  const grain = S.on('25.07s', -12) ? S.lin('25.07s', 12, -12) : S.on('15.47s') && !S.on('23.87s') ? S.lin('15.47s', 18) : -1;
  const noRoom = S.on('16.59s') && !S.on('20.31s') ? 1 : 0;
  return (
    <>
      <H color={C.gold}>Why less-than?</H>
      <Ring x={1760} y={160} />
      {/* the question card */}
      <div style={{position: 'absolute', left: QX, top: lerp(QY, 220, up), width: QW, transform: `scale(${lerp(1, 0.62, up)})`, transformOrigin: '50% 0'}}>
        <In at="0.48s" x={0} y={0} w={QW} h={330} from="pop">
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: C.panel, border: `3px solid ${rgba(C.gold, 0.7)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 60, top: 40, ...txt(48, 700, C.violet, true)}}>
            {req.slice(0, Math.min(n, 14))}
            <span style={{color: lt > 0 ? C.gold : C.violet, textShadow: lt > 0 ? `0 0 ${14 * lt}px ${C.gold}` : undefined}}>{n > 14 ? '<' : ''}</span>
            {n > 15 ? req.slice(15, n) : ''}
          </div>
          {S.on('8.20s') ? <div style={{position: 'absolute', left: 60 + 11 * 28.8, top: 110, opacity: 0.4 * S.lin('8.20s', 8), ...txt(48, 700, C.dim, true)}}>a@ &lt;= i64::MAX@</div> : null}
          {S.on('5.84s') ? <div style={{position: 'absolute', left: 60, top: 210, ...txt(46, 600, C.text), clipPath: `inset(0 ${(1 - S.lin('5.84s', 20)) * 100}% 0 0)`}}>why {mo('<', C.gold)} and not {mo('<=', C.dim)}?</div> : null}
        </In>
      </div>
      {/* s1: the balance returns, with a selector */}
      {S.on('s1') ? (
        <div style={{opacity: S.lin('s1', 10), transform: `translateY(${(1 - S.sp('s1')) * 40}px)`}}>
          <Bench y={900} />
          <Balance x={520} y={540} s={1.05} reading={reading} readC={noRoom ? C.amber : C.teal} grain={grain} sel={1} selOn={selOn} lamp={sel > 0 && !S.on('22.15s') ? 0.5 + 0.5 * Math.sin(S.f * 0.7) : 0}
            flash={wrapped ? 0.5 : 0} fence={fence} green={S.on('26.43s') ? S.lin('26.43s', 8) : 0} />
          {noRoom ? <div style={{position: 'absolute', left: 1180, top: 650, opacity: S.lin('16.59s', 6), ...txt(30, 800, C.amber)}}>+1: no room</div> : null}
          {S.on('20.83s') && !S.on('22.15s') ? <div style={{position: 'absolute', left: 1250, top: 560, opacity: S.lin('20.83s', 6), ...txt(30, 700, C.red)}}>debug build: panic</div> : null}
          {S.on('23.31s') && !S.on('23.87s') ? <div style={{position: 'absolute', left: 1250, top: 560, opacity: S.lin('23.31s', 6), ...txt(30, 700, C.red)}}>release: wraps around</div> : null}
          {S.on('22.60s') ? <Illus x={520} y={900} /> : null}
          {S.on('28.43s') ? (
            <>
              <Lead x1={520 + 1.05 * 596} y1={540 + 1.05 * 160} x2={1330} y2={500} at="28.43s" c={C.gold} w={3} dash />
              <div style={{position: 'absolute', left: 1330, top: 470, opacity: S.lin('28.43s', 10, 6), padding: '6px 16px', borderRadius: 8, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), ...txt(30, 700, C.gold)}}>needed by the proof</div>
            </>
          ) : null}
        </div>
      ) : null}
    </>
  );
};
