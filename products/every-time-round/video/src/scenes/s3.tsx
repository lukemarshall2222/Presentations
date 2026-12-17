// Scenes for section 3: Four ways out (S3-1 … S3-4)
import React from 'react';
import {scale} from '@remotion/effects/scale';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Panel, ColBox, cg, txt, lerp, clamp01, Cap, Track, BufferStop, Milepost, BillionLine, CUT, ENS, REQ_EXACT, mix} from '../motifs';

const REQ_SMALL = '#[requires(n@ < 1000)]';
const SIG = 'pub fn sum_up_to(n: u64) -> u64 { … }';
const LX = 160, LW = 1600; // the line of mileposts
const bx = (v: number) => LX + (v / 6.6) * LW; // billions to x

// ---------------------------------------------------------------- S3-1 (scale)
export const F07: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 250, PS = 30;
  const g = cg(PX, PY, PS);
  const LY = 680;
  const typed = S.on('2.08s') ? S.lin('2.08s', 24) : 0;
  const lay = S.on('4.40s') ? S.ease('4.40s', 20) : 0;
  const stop = S.on('6.64s') ? S.sp('6.64s') : 0;
  const green = S.on('8.40s') ? S.ease('8.40s', 20) : 0;
  // the scale-out: total zoom Z from 1 to 0.004; the effect carries the first decade, a CSS scale the rest
  const e = S.on('11.64s') ? S.ease('11.64s', S.at('13.76s') - S.at('11.64s')) : 0;
  const Z = Math.exp(e * Math.log(0.004));
  const fxS = Math.max(0.1, Z);
  const inner = Z / fxS;
  const fxOn = S.on('11.64s') && !S.on('13.76s');
  const after = S.on('13.76s');
  const bil = after ? 1 : clamp01((e - 0.55) / 0.45);
  const grey = S.on('15.08s') ? S.lin('15.08s', 16) : 0;
  const red = S.on('17.12s') ? S.lin('17.12s', 12) : 0;
  const BW = 1680, BH = 220, BX0 = LX - 40, BY0 = LY - 120; // the Fx box; milepost 0 sits at local x 40
  const lblO = clamp01((Z - 0.35) / 0.4);
  return (
    <>
      <H color={C.violet} at="0.20s">A simple bound</H>
      <Panel x={PX} y={PY} w={820} s={PS} lines={[{t: REQ_SMALL, m: 'k', typed, h: S.on('2.08s') ? S.ease('2.08s', 10) : 0}, {t: ENS, m: 'k'}, {t: SIG, m: 'c'}]} />
      {S.on('2.08s') ? <ColBox g={g} line={1} a={16} b={20} c={C.gold} kind="under" o={S.lin('2.08s', 10, 20)} /> : null}
      {lay > 0 ? (
        <Svg>
          <Track x1={LX - 20} x2={LX - 20 + (LW + 60) * lay} y={LY} />
          {after ? <BillionLine x={LX} y={LY} w={LW} stopV={0} labels={false} greyO={grey} redO={red} /> : null}
          {after ? [1, 2, 3, 4, 5, 6].map(v => <Milepost key={v} x={bx(v)} y={LY} label={`${v} billion`} />) : null}
          {after ? <Milepost x={LX} y={LY} label="0" /> : null}
        </Svg>
      ) : null}
      {/* the 0 … 1,000 line, inside the scale effect */}
      {lay > 0 && !after ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${-800 * (1 - fxS)}px)`}}>
          <Fx x={BX0} y={BY0} w={BW} h={BH} effects={fxOn ? [scale({scale: fxS, horizontal: true, vertical: false})] : []}>
            <div style={{position: 'absolute', left: 0, top: 0, width: BW, height: BH, transformOrigin: '40px 0', transform: `scaleX(${inner})`}}>
              <svg width={BW} height={BH} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
                {green > 0 ? <line x1={40} y1={120} x2={40 + LW * green} y2={120} stroke={C.green} strokeWidth={14} strokeLinecap="round" opacity={0.85} /> : null}
                {Array.from({length: 11}, (_, k) => <Milepost key={k} x={40 + k * LW / 10} y={120} label={k === 10 ? '1,000' : String(k * 100)} o={lay * (k === 0 ? 1 : lblO)} c={k === 10 ? C.gold : C.dim} />)}
                {stop > 0 ? <g transform={`translate(0 ${-30 * (1 - stop)})`} opacity={Math.min(1, stop * 1.5)}><BufferStop x={40 + LW} y={120} /></g> : null}
              </svg>
            </div>
          </Fx>
        </div>
      ) : null}
      {after ? <Svg><BufferStop x={LX + 8} y={LY} /></Svg> : null}
      {after && bil > 0 ? null : bil > 0 ? <Svg><g opacity={bil}>{[1, 2, 3, 4, 5, 6].map(v => <Milepost key={v} x={bx(v)} y={LY} label={`${v} billion`} />)}</g></Svg> : null}
      <In at="8.40s" x={LX} y={LY - 120} from="fade"><div style={{...txt(30, 700, C.green)}}>allowed</div></In>
      <In at="15.08s" x={bx(1.6)} y={LY - 120} from="fade"><div style={{...txt(30, 700, '#b4b9c4'), fontStyle: 'italic'}}>turned away, but would work</div></In>
      <In at="17.12s" x={bx(6.08)} y={LY - 120} from="fade"><div style={{...txt(30, 700, C.red), fontStyle: 'italic'}}>overflows</div></In>
      {lay > 0 ? <Illus x={LX} y={LY + 120} at="4.40s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 (callback: the line of mileposts)
export const F08: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 250, PS = 30;
  const g = cg(PX, PY, PS);
  const LY = 640;
  const rew = S.on('1.12s') ? S.lin('1.12s', 30) : 0;
  const roll = S.on('11.60s') ? S.ease('11.60s', S.at('13.60s') - S.at('11.60s')) : 0;
  const lineO = S.on('s1') ? S.lin('s1', 10) * (S.on('s2') ? 1 - 0.55 * S.lin('s2', 12) : 1) : 0;
  const only = S.on('14.40s') ? Math.sin(Math.PI * clamp01(S.lin('14.40s', 20))) : 0;
  const ats = S.on('17.84s') ? S.lin('17.84s', 10) : 0;
  const led = S.on('18.72s') ? S.ease('18.72s', 30) : 0;
  const open = S.on('23.36s') ? S.lin('23.36s', 14) : 0;
  const GW = 680; // u64::MAX as a bar
  return (
    <>
      <H color={C.violet} at="0.20s">The exact bound</H>
      <Panel x={PX} y={PY} w={900} s={PS} lines={[
        rew > 0 ? {t: REQ_EXACT, m: 'k', typed: rew} : {t: REQ_SMALL, m: 'k'}, {t: ENS, m: 'k'}, {t: SIG, m: 'c'},
      ]} />
      {S.on('4.08s') ? <ColBox g={g} line={1} a={29} b={41} c={C.gold} o={S.lin('4.08s', 10)} /> : null}
      {ats > 0 ? [12, 18, 40].map(c => <ColBox key={c} g={g} line={1} a={c} b={c + 1} c={C.violet} pad={2} o={ats} />) : null}
      <In at="8.88s" x={1040} y={PY + 10} from="left">
        <div style={{...txt(28, 700, C.gold, true), padding: '6px 16px', borderRadius: 10, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.12)}}>u64::MAX = 18,446,744,073,709,551,615</div>
      </In>
      <In at="25.28s" x={1040} y={PY + 72} from="pop">
        <div style={{...txt(30, 700, C.green), display: 'flex', alignItems: 'center', gap: 12}}>
          <svg width={30} height={44}><circle cx={15} cy={14} r={12} fill={C.green} /><line x1={15} y1={24} x2={15} y2={44} stroke={C.green} strokeWidth={4} /></svg>
          the version we keep
        </div>
      </In>
      {lineO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: lineO}}>
          <Svg>
            <BillionLine x={LX} y={LY} w={LW} stopV={lerp(0, CUT, roll)} cutLabel={roll} />
            {only > 0 ? <line x1={bx(CUT)} y1={LY} x2={LX + LW} y2={LY} stroke={C.red} strokeWidth={22} opacity={0.5 * only} /> : null}
          </Svg>
          <div style={{position: 'absolute', left: LX, top: LY - 110, ...txt(30, 700, C.green), opacity: roll}}>allowed: every n whose answer fits</div>
          <div style={{position: 'absolute', left: bx(6.08) - 40, top: LY - 110, ...txt(30, 700, C.red), fontStyle: 'italic'}}>overflows</div>
          <Illus x={LX + LW - 150} y={LY + 110} />
        </div>
      ) : null}
      {/* the check's arithmetic, on a lilac ledger with no end */}
      {led > 0 ? (
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: LX, top: 780, ...txt(30, 700, C.violet, true), opacity: led}}>n@ * (n@ + 1) = 36,893,488,141,926,999,000</div>
          <div style={{position: 'absolute', left: LX, top: 840, width: GW * clamp01(led * 2), height: 30, borderRadius: '6px 0 0 6px', background: rgba(C.gold, 0.75), borderRight: led > 0.5 ? `6px solid ${C.gold}` : undefined}} />
          <div style={{position: 'absolute', left: LX + GW + 18, top: 838, ...txt(28, 700, C.gold, true), opacity: clamp01(led * 2 - 0.6)}}>u64::MAX</div>
          <div style={{position: 'absolute', left: LX, top: 890, width: 2 * GW * led + 120 * open, height: 30, borderRadius: '6px 0 0 6px', background: `linear-gradient(90deg, ${rgba(C.violet, 0.8)} 0%, ${rgba(C.violet, 0.8)} ${100 - 14 * open}%, ${rgba(C.violet, 0)} 100%)`}} />
          {open > 0 ? <div style={{position: 'absolute', left: LX + 2 * GW - 340, top: 930, ...txt(30, 700, C.violet), fontStyle: 'italic', opacity: open}}>on Int: no frame to hit</div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3
const WRAP = '#[ensures(result@ == (n@ * (n@ + 1) / 2) % (u64::MAX@ + 1))]';
const odo = (p: number) => (p < 1 ? '18,446,744,073,709,551,615' : '0');
export const F09: React.FC = () => {
  const S = useS();
  const KX = 100, KY = 240;
  const PS = 26;
  const g = cg(KX + 24, KY + 66, PS);
  const mi = WRAP.indexOf('(u64');
  const mx = g.col(mi + 7.5), my = g.line(1) + g.lh / 2;
  const push = S.on('17.44s') ? S.ease('17.44s', 26) : 0;
  const othersO = S.on('s2') ? 1 - S.lin('s2', 14) : 1;
  // the circle line
  const RX = 1480, RY = 400, RR = 130;
  const ring = S.on('7.28s') ? S.ease('7.28s', 24) : 0;
  const run = S.on('8.16s') ? S.ease('8.16s', 54) : 0;
  const ang = -Math.PI / 2 + run * 2 * Math.PI * 1.62;
  // the change of gauge
  const gauge = S.on('12.16s') ? S.ease('12.16s', 30) : 0;
  const gap = lerp(16, 34, gauge);
  const wrapP = S.on('28.80s') ? S.lin('28.80s', 10) : 0;
  return (
    <>
      <H color={C.violet} at="0.20s">Or change the promise</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${mx}px ${my}px`, transform: `translate(${(60 - mx - (100 - mx) * 1.25) * push}px, ${(360 - my) * push}px) scale(${1 + 0.25 * push})`}}>
        <In at="3.84s" x={KX} y={KY} w={1080}>
          <div style={{boxSizing: 'border-box', width: 1080, height: 160, borderRadius: 18, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.1)}}>
            <div style={{padding: '14px 24px', ...txt(30, 700, C.violet)}}>allow overflow, and say so</div>
          </div>
        </In>
        {S.on('3.84s') ? <div style={{opacity: S.lin('3.84s', 12)}}><Panel x={KX + 24} y={KY + 66} w={1032} s={PS} lines={[{t: WRAP, m: 'k'}]} /></div> : null}
        {push > 0 ? <ColBox g={g} line={1} a={mi} b={mi + 15} c={C.violet} o={push} /> : null}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: othersO}}>
        {ring > 0 ? (
          <Svg>
            <circle cx={RX} cy={RY} r={RR} fill="none" stroke="#434a58" strokeWidth={32} strokeDasharray="8 12" opacity={ring} />
            <circle cx={RX} cy={RY} r={RR - 8} fill="none" stroke="#cfd3dc" strokeWidth={4} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${RX} ${RY})`} />
            <circle cx={RX} cy={RY} r={RR + 8} fill="none" stroke="#cfd3dc" strokeWidth={4} pathLength={1} strokeDasharray={`${ring} 1`} transform={`rotate(-90 ${RX} ${RY})`} />
            <line x1={RX} y1={RY - RR - 26} x2={RX} y2={RY - RR + 26} stroke={C.gold} strokeWidth={5} opacity={ring} />
            <text x={RX} y={RY - RR - 36} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={ring}>0</text>
            <text x={RX} y={RY + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700} opacity={ring}>2^64</text>
            <text x={RX} y={RY + 46} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600} opacity={ring}>round</text>
            {run > 0 ? <circle cx={RX + RR * Math.cos(ang)} cy={RY + RR * Math.sin(ang)} r={16} fill={C.violet} stroke="#0b0c10" strokeWidth={3} /> : null}
            {run >= 1 ? <text x={RX + (RR + 50) * Math.cos(ang)} y={RY + (RR + 50) * Math.sin(ang) + 10} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontSize={26} fontWeight={700}>result</text> : null}
          </Svg>
        ) : null}
        {ring > 0 ? <Illus x={RX - 90} y={RY + RR + 50} at="7.28s" /> : null}
        <In at="s1" x={KX} y={600} w={1080}>
          <div style={{boxSizing: 'border-box', width: 1080, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), padding: '14px 24px'}}>
            <div style={{...txt(30, 700, C.blue)}}>a result type big enough</div>
            <div style={{...txt(30, 600, C.text, true), marginTop: 12}}>
              pub fn sum_up_to(n: u64) <span style={{color: '#e6c07b', borderBottom: S.on('14.32s') ? `4px solid ${C.gold}` : undefined}}>-&gt; u128</span> {'{ … }'}
            </div>
          </div>
        </In>
        {gauge > 0 || S.on('s1') ? (
          <div style={{position: 'absolute', inset: 0, opacity: S.on('s1') ? S.lin('s1', 12, 6) : 0}}>
            <Svg>
              <line x1={1260} y1={690} x2={1760} y2={690} stroke="#434a58" strokeWidth={gap * 2 + 22} strokeDasharray="8 12" />
              {[-1, 1].map(sg => <line key={sg} x1={1260} y1={690 + sg * 16} x2={1500} y2={690 + sg * 16} stroke="#cfd3dc" strokeWidth={4} />)}
              {[-1, 1].map(sg => <path key={'b' + sg} d={`M1500,${690 + sg * 16} L${1560},${690 + sg * gap} L1760,${690 + sg * gap}`} fill="none" stroke={mix('#cfd3dc', C.gold, gauge)} strokeWidth={4} opacity={gauge > 0 ? 1 : 0.3} />)}
              <text x={1300} y={760} fill={C.dim} fontFamily={MONO} fontSize={28} fontWeight={700}>u64</text>
              <text x={1640} y={760 + 10 * gauge} fill={gauge > 0 ? C.gold : C.dim} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={gauge}>u128</text>
            </Svg>
            <Illus x={1560} y={800} />
          </div>
        ) : null}
      </div>
      {/* the detail in the modulus */}
      <In at="20.40s" x={260} y={640} w={1500} from="up">
        <div style={{...txt(40, 700, C.violet, true)}}>u64::MAX@ + 1 = 18,446,744,073,709,551,616 <span style={{fontFamily: FONT, fontStyle: 'italic', fontSize: 32}}>(on Int)</span></div>
      </In>
      <In at="24.40s" x={260} y={780} w={1500} from="up">
        <div style={{...txt(40, 700, C.blue, true)}}>u64::MAX + 1 = <span style={{color: wrapP > 0 ? C.red : C.blue, display: 'inline-block', transform: `translateY(${wrapP > 0 && wrapP < 1 ? -20 * (1 - wrapP) : 0}px)`}}>{S.on('28.80s') ? odo(1) : '…'}</span>{S.on('28.80s') ? <span style={{fontFamily: FONT, fontStyle: 'italic', fontSize: 32, color: C.red}}> (on u64: wraps around)</span> : null}</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S3-4 (pause beat 2)
export const F10: React.FC = () => {
  const S = useS();
  const cards = [
    {t: 'requires(n@ < 1000)', c: C.violet},
    {t: 'requires(… <= u64::MAX@)', c: C.violet},
    {t: 'ensures(… % (u64::MAX@ + 1))', c: C.violet},
    {t: '-> u128', c: C.blue},
  ];
  const GX = 560, GY = 250, CW = 480, CH = 150, GG = 24;
  const flipW = S.on('12.00s') ? S.ease('12.00s', 16) : 0;
  const flipU = S.on('23.00s') ? S.ease('23.00s', 16) : 0;
  const wag = S.on('25.40s') ? S.ease('25.40s', 30) : 0;
  const adapt = S.on('35.16s') ? S.ease('35.16s', 20) : 0;
  const plusRed = S.on('14.44s');
  return (
    <>
      <H color={C.gold} at="0.20s">Which can be proved?</H>
      <In at="0.96s" x={100} y={250} w={420}>
        <Panel x={0} y={0} w={420} s={26} lines={[
          {t: 'while i < n {', m: 'c'}, {t: '    i += 1;', m: 'c'}, {t: '    sum += i;', m: 'c', bg: rgba(C.gold, 0.18)}, {t: '}', m: 'c'},
        ]} />
      </In>
      {cards.map((cd, i) => {
        const x = GX + (i % 2) * (CW + GG), y = GY + Math.floor(i / 2) * (CH + GG);
        const fl = i === 2 ? flipW : i === 3 ? flipU : 0;
        const sx = Math.abs(Math.cos(Math.PI * fl));
        const back = fl > 0.5;
        const ok = i < 2 && S.on('10.12s');
        return (
          <In key={i} at="3.52s" d={i * 4} x={x} y={y} w={CW} h={CH} from="down">
            <div style={{boxSizing: 'border-box', width: CW, height: CH, borderRadius: 18, transform: `scaleX(${Math.max(0.02, sx)})`, border: `3px solid ${ok ? C.green : back ? (i === 2 ? C.red : C.red) : cd.c}`, background: back ? '#111318' : rgba(cd.c, 0.1), padding: '0 22px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              {!back ? <div style={{...txt(26, 700, cd.c, true)}}>{cd.t}</div> : i === 2 ? (
                <>
                  {S.on('20.76s') ? (
                    <div style={{...txt(26, 700, C.text, true)}}>sum = sum.<span style={{color: C.teal}}>wrapping_add</span>(i);</div>
                  ) : <div style={{...txt(28, 700, C.text, true)}}>sum <span style={{color: plusRed ? C.red : C.text}}>+=</span> i;</div>}
                  {S.on('18.60s') && !S.on('20.76s') ? <div style={{...txt(26, 700, C.red, true), marginTop: 8}}>[integer overflow]</div> : null}
                  {S.on('20.76s') ? <div style={{...txt(22, 700, C.dim), marginTop: 8, letterSpacing: 2}}>FOR EXAMPLE</div> : null}
                </>
              ) : (
                <>
                  <div style={{...txt(28, 700, C.blue, true)}}>-&gt; u128</div>
                  {S.on('25.40s') ? <div style={{...txt(26, 700, adapt > 0.9 ? C.green : C.red), marginTop: 8}}>{adapt > 0.9 ? 'compiles, once sum is a u128' : "doesn't compile"}</div> : null}
                </>
              )}
            </div>
            {ok ? <div style={{position: 'absolute', right: -18, top: -18, width: 52, height: 52, borderRadius: 99, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.bg)}}>✓</div> : null}
          </In>
        );
      })}
      <In at="4.80s" out="s1" x={560} y={640} w={1200} from="up"><div style={{...txt(46, 700, C.text)}}>Which of these four can actually be proved?</div></In>
      <Ring x={1760} y={160} />
      {/* the u128 version: couplings at two heights, joined by an adaptor */}
      {S.on('25.40s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('25.40s', 12)}}>
          <Svg>
            <line x1={380} y1={890} x2={1560} y2={890} stroke="#434a58" strokeWidth={30} strokeDasharray="8 12" />
            <line x1={380} y1={882} x2={1560} y2={882} stroke="#cfd3dc" strokeWidth={4} />
            {(() => {
              const gx = lerp(0, 1, wag);
              const ax = lerp(420, 700, gx), bx2 = lerp(1500, 1080, gx);
              return (
                <g>
                  {/* sum: u128, tall, coupling high */}
                  <rect x={ax} y={760} width={300} height={100} rx={10} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
                  <text x={ax + 150} y={822} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>sum: u128</text>
                  <circle cx={ax + 60} cy={872} r={14} fill="#0b0c10" /><circle cx={ax + 240} cy={872} r={14} fill="#0b0c10" />
                  <rect x={ax + 300} y={784} width={50} height={14} rx={4} fill="#9aa3b5" />
                  {/* i: u64, low, coupling low */}
                  <rect x={bx2} y={800} width={240} height={60} rx={10} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={4} />
                  <text x={bx2 + 120} y={840} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700}>i: u64</text>
                  <circle cx={bx2 + 50} cy={872} r={14} fill="#0b0c10" /><circle cx={bx2 + 190} cy={872} r={14} fill="#0b0c10" />
                  <rect x={bx2 - 50} y={836} width={50} height={14} rx={4} fill="#9aa3b5" />
                  {adapt > 0 ? <rect x={ax + 340} y={lerp(700, 784, adapt)} width={20} height={66} rx={5} fill={C.gold} stroke="#0b0c10" strokeWidth={2} /> : null}
                </g>
              );
            })()}
          </Svg>
          <div style={{position: 'absolute', left: 380, top: 650, ...txt(28, 700, C.text, true)}}>
            {S.on('32.20s') ? <div style={{opacity: S.lin('32.20s', 10)}}>let mut sum<span style={{color: C.gold}}>: u128</span> = 0;</div> : <div style={{height: 35}} />}
            {S.on('35.16s') ? <div style={{opacity: S.lin('35.16s', 10)}}>sum += i<span style={{color: C.gold}}> as u128</span>;</div> : null}
          </div>
          {S.on('32.20s') ? <div style={{position: 'absolute', left: 820, top: 656, ...txt(22, 700, C.dim), letterSpacing: 2, opacity: S.lin('32.20s', 10)}}>FOR EXAMPLE</div> : null}
          <Illus x={1600} y={860} />
        </div>
      ) : null}
      <Cap at="37.72s" y={940} s={38}>a contract describes the code; it doesn't change it</Cap>
    </>
  );
};
