// Scenes for section 4: Edges, a flag, volatile (S4-1, S4-2, S4-3)
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Draw, ScopePanel, IDEAL, traceD, DelayBar, CodeCard, Led, LED_C, lerp, clamp01, mix, bump} from '../motifs';

// ---------------------------------------------------------------- S4-1: edges and levels
export const F10: React.FC = () => {
  const S = useS();
  // the delay bar: halves on each tap, near zero springs back
  const taps = ['2.16s', '2.96s', '3.56s', '4.16s'];
  const n = taps.filter(k => S.on(k)).length;
  const back = S.on('5.20s') ? S.sp('5.20s', 0, {damping: 9, stiffness: 160}) : 0;
  const half = Math.pow(0.5, n) * (n === 4 ? 0.25 : 1);
  const lastTap = n > 0 ? taps[n - 1] : null;
  const prev = n > 0 ? Math.pow(0.5, n - 1) : 1;
  const cur = lastTap ? lerp(prev, half, S.ease(lastTap, 8)) : 1;
  const frac = S.on('5.20s') ? lerp(cur, 1, back) : cur;
  const tapDots = taps.map((k, i) => S.on(k) && !S.on('5.20s') ? S.ease(k, 6) : 0);
  // the scope
  const PX = 100, PY = 350, PW = 1240, PH = 460, TX0 = PX + 50, TW = PW - 100, YH = PY + 120, YL = PY + 330;
  const xs = (t: number) => TX0 + t * TW;
  const revealT = S.on('16.40s') ? lerp(0.66, 1, S.ease('16.40s', 18)) : S.on('13.44s') ? lerp(0.16, 0.66, S.ease('13.44s', 70)) : S.on('11.60s') ? 0.16 : S.on('10.08s') ? lerp(0, 0.16, S.ease('10.08s', 30)) : 0;
  const fallP = S.on('11.60s') ? S.ease('11.60s', 8) : 0;
  const riseP = S.on('16.40s') ? S.ease('16.40s', 8) : 0;
  let d = `M${TX0},${YH} L${xs(Math.min(revealT, 0.16))},${YH}`;
  if (fallP > 0) d += ` L${xs(0.16)},${lerp(YH, YL, fallP)}`;
  if (revealT > 0.16) d += ` L${xs(revealT)},${YL}`;
  if (riseP > 0) d += ` M${xs(0.66)},${YL} L${xs(0.66)},${lerp(YL, YH, riseP)}`;
  if (revealT > 0.66 && riseP >= 1) d += ` L${xs(revealT)},${YH}`;
  // sweeps
  const sw1a = S.at('26.72s'), sw1b = S.at('30.40s');
  const sw1 = S.f >= sw1a && S.f <= sw1b + 6 ? clamp01((S.f - sw1a) / (sw1b - sw1a)) * 0.72 : -1;
  const sw2a = S.at('31.20s'), sw2x = S.at('32.44s');
  const sw2 = S.f >= sw2a ? Math.min(1, ((S.f - sw2a) / (sw2x - sw2a)) * 0.66) : -1;
  const ticksOn = S.on('26.72s') && !S.on('31.20s');
  const tickT: number[] = [];
  if (ticksOn) {
    const end = Math.min(sw1 < 0 ? 0.72 : sw1, 0.66);
    for (let t = 0.17; t <= end; t += 0.022) tickT.push(t);
  }
  const lampLow = ticksOn && sw1 > 0.16 && sw1 < 0.66 ? (Math.floor(S.f / 3) % 2) : 0;
  const lampEdge = S.on('32.44s') ? bump(S.lin('32.44s', 14)) : 0;
  const lamp = Math.max(lampLow, lampEdge);
  const mode = S.on('31.20s') ? 'edge' : S.on('26.72s') ? 'level' : null;
  const sel = (k: 'edge' | 'level', at: string, label: string) => (
    <In at={at} x={k === 'edge' ? PX : PX + 360} y={PY + PH + 30}>
      <Pill c={mode === k ? C.rose : C.dim} s={30} solid={mode === k}>{mode === k ? label : k}</Pill>
    </In>
  );
  return (
    <>
      <H color={C.rose} at="0.30s">Edges and levels</H>
      <Svg>
        {S.on('2.16s') ? <DelayBar x={PX + 200} y={260} w={900} frac={frac} c={S.on('5.20s') ? C.green : C.gold} o={S.ease('2.16s', 8)} label={false} /> : null}
        {S.on('2.16s') ? <Tx x={PX} y={284} s={26} c={C.gold} a="start" w={700} o={S.ease('2.16s', 8)}>blink delay</Tx> : null}
        {tapDots.map((o, i) => o > 0 ? <circle key={i} cx={PX + 1160 + i * 40} cy={276} r={12} fill={C.rose} opacity={o} /> : null)}
        {S.on('2.16s') && !S.on('5.20s') ? <Tx x={PX + 1160} y={250} s={22} c={C.rose} a="start" w={700}>taps</Tx> : null}
        {S.on('8.64s') ? <ScopePanel x={PX} y={PY} w={PW} h={PH} o={S.ease('8.64s', 14)} /> : null}
        {revealT > 0 ? <path d={d} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" /> : null}
        {S.on('14.48s') ? (
          <g opacity={S.ease('14.48s', 10)}>
            <path d={`M${xs(0.16) + 6},${YL + 26} L${xs(0.16) + 6},${YL + 40} L${xs(0.66) - 6},${YL + 40} L${xs(0.66) - 6},${YL + 26}`} fill="none" stroke={C.gold} strokeWidth={4} />
            <Tx x={xs(0.41)} y={YL + 78} s={28} c={C.gold} w={700} mono>50 ms</Tx>
          </g>
        ) : null}
        {S.on('19.12s') ? <g opacity={S.ease('19.12s', 10)}><circle cx={xs(0.16)} cy={(YH + YL) / 2} r={38} fill="none" stroke={C.rose} strokeWidth={5} /><Tx x={xs(0.16) - 50} y={(YH + YL) / 2 + 10} s={30} c={C.rose} a="end" w={800}>press</Tx></g> : null}
        {S.on('20.96s') ? <g opacity={S.ease('20.96s', 10)}><circle cx={xs(0.66)} cy={(YH + YL) / 2} r={38} fill="none" stroke={C.rose} strokeWidth={5} /><Tx x={xs(0.66) + 50} y={(YH + YL) / 2 + 10} s={30} c={C.rose} a="start" w={800}>release</Tx></g> : null}
        {/* the interrupt ticks piling up behind the playhead */}
        {tickT.map((t, i) => <line key={i} x1={xs(t)} y1={YL - 40} x2={xs(t)} y2={YL - 12} stroke={C.rose} strokeWidth={4} strokeLinecap="round" />)}
        {sw1 >= 0 && !S.on('31.20s') ? <line x1={xs(sw1)} y1={PY + 50} x2={xs(sw1)} y2={PY + PH - 20} stroke={C.text} strokeWidth={3} opacity={1 - S.lin(sw1b, 6)} /> : null}
        {sw2 >= 0 && sw2 < 1 ? <line x1={xs(sw2)} y1={PY + 50} x2={xs(sw2)} y2={PY + PH - 20} stroke={C.text} strokeWidth={3} /> : null}
        {S.on('33.04s') ? <g opacity={S.ease('33.04s', 8)}><line x1={xs(0.66)} y1={YH - 50} x2={xs(0.66)} y2={YH - 14} stroke={C.green} strokeWidth={6} strokeLinecap="round" /></g> : null}
        {/* the interrupt lamp */}
        {S.on('24.32s') ? (
          <g opacity={S.ease('24.32s', 10)}>
            <circle cx={1580} cy={PY + 230} r={70 + 20 * lamp} fill={rgba(C.rose, 0.25 * lamp)} />
            <circle cx={1580} cy={PY + 230} r={56} fill={mix('#2a2030', C.rose, lamp)} stroke={C.rose} strokeWidth={4} />
            <Tx x={1580} y={PY + 340} s={26} c={C.rose} w={700}>interrupt</Tx>
          </g>
        ) : null}
      </Svg>
      {sel('edge', '24.32s', 'edge: rising')}
      {sel('level', '25.52s', 'level: low')}
      {S.on('30.28s') && !S.on('31.20s') ? <Lb at="30.28s" x={PX + 720} y={PY + PH + 36} s={28} c={C.rose}>interrupt after interrupt, while held</Lb> : null}
      <Lb at="33.04s" x={PX + 720} y={PY + PH + 36} s={30} c={C.green}>✓ one interrupt, on release</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S4-2: the ISR raises a flag
const MAIN2 = ['loop:', '  if global button pressed,', '    set the delay period (reset or decrease it)', '    set global button pressed = false', '    turn LED off', '  if enough time has passed,', '    toggle LED', '    clear how much time has passed', 'repeat'];
export const F11: React.FC = () => {
  const S = useS();
  const TXc = 1460, TY = 470;
  const up1 = S.on('10.64s') ? S.sp('10.64s', 0, {damping: 10, stiffness: 200}) : 0;
  const down1 = S.on('16.36s') ? S.ease('16.36s', 8) : 0;
  const up2 = S.on('29.44s') ? S.sp('29.44s', 0, {damping: 10, stiffness: 200}) : 0;
  const up = Math.max(up1 * (1 - down1), up2);
  const val = up > 0.5 ? 'true' : 'false';
  const lit = (i: number) => {
    const ks: [string, number[]][] = [['14.56s', [1]], ['15.72s', [2]], ['16.36s', [3]], ['18.56s', [4]], ['19.76s', [5, 6, 7]]];
    let cur: number[] = [];
    ks.forEach(([k, ls]) => { if (S.on(k)) cur = ls; });
    if (S.on('22.16s')) cur = [];
    if (S.on('31.44s')) return 1;
    return cur.includes(i) ? 1 : 0;
  };
  const focus = S.on('14.56s') && !S.on('22.16s') ? 1 : 0;
  // delay bar halves on "delay,"
  const frac = S.on('15.72s') ? lerp(1, 0.5, S.ease('15.72s', 10)) : 1;
  const ledOff = S.on('18.56s') && !S.on('21.32s');
  const ledLit = ledOff ? 0 : S.on('21.32s') ? 1 : 0.85;
  const glowW = S.on('25.68s') ? bump(S.lin('25.68s', 30)) : 0;
  const strike = S.on('10.64s') ? bump(S.lin('8.24s', S.at('10.64s') - S.at('8.24s') + 12)) : 0;
  return (
    <>
      <H color={C.rose} at="0.30s">The ISR raises a flag</H>
      <CodeCard at="1.84s" x={100} y={230} w={1000} s={27} color={C.rose}
        lines={[{t: 'interrupt on a button press (rising edge: on release):', g: C.rose}, {t: '  set global button pressed = true', g: C.rose}]}
        lit={i => i === 0 && S.on('6.56s') && !S.on('8.24s') ? 1 : 0} hc={C.rose} />
      <CodeCard at="12.08s" x={100} y={420} w={940} s={27} lines={MAIN2.map(t => ({t}))} lit={lit} focus={focus} />
      {S.on('31.44s') ? <In at="31.44s" x={100} y={860}><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.blue, fontStyle: 'italic'}}>the main loop decides what it means</div></In> : null}
      <Svg>
        {/* the pop-up target */}
        {S.on('8.24s') ? (
          <g opacity={S.ease('8.24s', 12)}>
            <rect x={TXc - 110} y={TY - 8} width={220} height={16} rx={6} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} />
            <rect x={TXc - 90} y={TY - 8 - 110 * up} width={180} height={Math.max(6, 110 * up)} rx={10} fill={mix(rgba(C.lilac, 0.3), rgba(C.lilac, 0.55), up)} stroke={C.lilac} strokeWidth={4} />
            {up > 0.3 ? <text x={TXc} y={TY - 8 - 110 * up + 66} fill={C.text} fontFamily={MONO} fontWeight={800} fontSize={36} textAnchor="middle" opacity={clamp01(up)}>{val}</text> : null}
            <text x={TXc} y={TY + 46} fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle">button pressed</text>
            {up <= 0.3 ? <text x={TXc} y={TY + 84} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">false</text> : null}
          </g>
        ) : null}
        {/* ISR's arrow strikes it */}
        {S.on('10.64s') ? <Arrow x1={1100} y1={290} x2={TXc - 100} y2={TY - 60} at="10.64s" d={-8} dur={8} color={C.rose} w={glowW > 0 ? 7 : 5} bend={-30} /> : null}
        {glowW > 0 ? <circle cx={1100} cy={290} r={20 + 20 * glowW} fill={rgba(C.rose, 0.35 * glowW)} /> : null}
        {/* the loop's arrows: reads, clears */}
        {S.on('14.56s') ? <Arrow x1={1040} y1={500} x2={TXc - 118} y2={TY - 34} at="14.56s" color={C.blue} w={4} /> : null}
        {S.on('27.20s') ? <Arrow x1={1040} y1={520} x2={TXc - 118} y2={TY - 20} at="27.20s" color={C.blue} w={6} bend={14} /> : null}
        {S.on('27.76s') ? <Arrow x1={1040} y1={575} x2={TXc - 116} y2={TY - 6} at="27.76s" color={C.blue} w={6} bend={30} /> : null}
        {/* delay bar and LED */}
        {S.on('12.08s') ? <DelayBar x={1200} y={710} w={560} frac={frac} o={S.ease('12.08s', 12)} /> : null}
        {S.on('12.08s') ? <g opacity={S.ease('12.08s', 12)}><Led x={1300} y={860} c={LED_C.red} lit={ledLit} r={30} /><Tx x={1300} y={930} s={24} c={C.dim}>LED</Tx></g> : null}
      </Svg>
      <Illus x={TXc + 120} y={TY - 40} t="illustration" at="8.24s" />
      <Lb at="24.00s" x={TXc - 140} y={TY + 100} w={280} s={28} c={C.lilac} center it>one shared flag</Lb>
      <Lb at="25.68s" x={1150} y={330} s={24} c={C.rose}>raises it</Lb>
      <Lb at="27.20s" x={1100} y={610} s={24} c={C.blue}>reads it · lowers it</Lb>
      {S.on('31.44s') ? (
        <>
          <In at="31.44s" d={6} x={1460} y={830} w={150} h={70}><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>Button</div></In>
          <In at="31.44s" d={8} x={1660} y={830} w={150} h={70}><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>LED</div></In>
          <Lb at="31.44s" d={12} x={1460} y={915} w={350} s={24} c={C.dim} wt={600} center it>no link between them</Lb>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3: volatile
export const F12: React.FC = () => {
  const S = useS();
  const blurIn = S.on('3.84s') ? S.ease('3.84s', 12) : 0;
  const blurOut = S.on('11.76s') ? S.ease('11.76s', 12) : 0;
  const blur = clamp01(blurIn * (1 - blurOut));
  const fxOn = S.f >= S.at('3.84s') && S.f <= S.at('11.76s', 14);
  const FY = 330, FH = 400;
  const ramV = S.on('15.52s') ? '1' : '0';
  const copyFade = S.on('25.44s') ? S.ease('25.44s', 14) : 0;
  const circling = S.on('13.68s') && !S.on('25.44s');
  const dash = -S.f * 3;
  const badge = S.on('20.72s') ? S.sp('20.72s') : 0;
  const pieces = (
    <div style={{position: 'relative', width: 1920, height: FH}}>
      {S.on('1.68s') ? (
        <div style={{position: 'absolute', left: 100, top: 60, width: 470, opacity: S.ease('1.68s', 12)}}>
          <div style={{borderRadius: 18, background: '#11151c', border: `2px solid ${rgba(C.blue, 0.6)}`, overflow: 'hidden'}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, padding: '8px 22px', borderBottom: `1px solid ${C.line}`}}>main loop</div>
            {['loop:', '  if global button pressed,', '  repeat'].map((t, i) => (
              <div key={i} style={{display: 'flex', background: i === 1 && S.on('5.52s') ? rgba(C.gold, 0.14 * S.ease('5.52s', 8)) : undefined}}>
                <div style={{width: 8, background: rgba(C.blue, 0.7), marginRight: 18}} />
                <div style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.6, whiteSpace: 'pre', color: C.text}}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {S.on('8.56s') ? (
        <div style={{position: 'absolute', left: 600, top: 230, width: 240, height: 120, opacity: S.ease('8.56s', 10) * (1 - copyFade), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.16), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>{S.on('10.40s') ? '0' : ''}</div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.slate, opacity: S.on('11.76s') ? 1 : 0}}>CPU register: a copy</div>
        </div>
      ) : null}
      {S.on('1.68s') ? (
        <div style={{position: 'absolute', left: 900, top: 70, width: 340, height: 130, opacity: S.ease('1.68s', 12, 4), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.lilac, letterSpacing: 2}}>RAM</div>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>button pressed: <span style={{color: ramV === '1' ? C.gold : C.text}}>{ramV}</span></div>
        </div>
      ) : null}
      {S.on('1.68s') ? (
        <div style={{position: 'absolute', left: 1500, top: 70, width: 300, height: 130, opacity: S.ease('1.68s', 12, 8), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.rose}`, background: rgba(C.rose, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.rose}}>ISR</div>
      ) : null}
    </div>
  );
  return (
    <>
      <H color={C.lilac} at="0.30s">volatile</H>
      <Fx x={0} y={FY} w={1920} h={FH} effects={fxOn && blur > 0.001 ? [radialProgressiveBlur({center: [0.25, 0.45], width: 0.8, height: 2.0, start: 0.45, startBlur: 0, endBlur: Math.max(0, 18 * blur)})] : []}>
        {pieces}
      </Fx>
      <Lb at="3.84s" out="11.76s" x={100} y={FY - 50} s={26} c={C.dim} wt={600} it>what the compiler sees</Lb>
      <Svg>
        {/* read once */}
        {S.on('10.40s') ? <Arrow x1={1000} y1={FY + 204} x2={850} y2={FY + 260} at="10.40s" color={C.lilac} w={4} out="25.44s" /> : null}
        {/* the loop asking its copy, again and again */}
        {circling ? (
          <g>
            <path d={`M560,${FY + 190} C600,${FY + 200} 610,${FY + 230} 640,${FY + 236}`} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={dash} />
            <path d={`M640,${FY + 340} C560,${FY + 360} 500,${FY + 330} 470,${FY + 232}`} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={dash} />
          </g>
        ) : null}
        {S.on('15.52s') ? <Arrow x1={1500} y1={FY + 135} x2={1244} y2={FY + 135} at="15.52s" color={C.rose} w={5} /> : null}
        {S.on('25.44s') ? <Arrow x1={570} y1={FY + 160} x2={896} y2={FY + 150} at="25.44s" color={C.blue} w={5} dur={16} /> : null}
      </Svg>
      <Lb at="10.40s" out="25.44s" x={1020} y={FY + 224} s={24} c={C.lilac} wt={600}>read once</Lb>
      {S.on('17.84s') && !S.on('25.44s') ? <Lb at="17.84s" x={600} y={FY + 380} s={30} c={C.red}>✗ never sees it</Lb> : null}
      {badge > 0 ? (
        <div style={{position: 'absolute', left: 1130, top: FY + 40 - (1 - badge) * 40, opacity: Math.min(1, badge * 1.5)}}><Pill c={C.lilac} s={26} solid mono>volatile</Pill></div>
      ) : null}
      <Lb at="25.44s" d={10} x={900} y={FY + 220} s={30} c={C.green}>✓ every read goes to memory</Lb>
      {/* s4: registers and shared globals */}
      {S.on('26.64s') ? (
        <In at="26.64s" x={100} y={790} w={360}>
          <div style={{display: 'flex', gap: 4}}>{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <div key={i} style={{width: 36, height: 44, borderRadius: 6, border: `2px solid ${C.lilac}`, background: rgba(C.lilac, 0.12)}} />)}</div>
          <div style={{marginTop: 10}}><Pill c={C.lilac} s={22} solid mono>volatile</Pill><span style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginLeft: 12}}>a register</span></div>
        </In>
      ) : null}
      <CodeCard at="27.92s" x={560} y={790} w={640} s={30} color={C.lilac} lines={[{t: 'volatile bool buttonPressed;', g: C.lilac}]} />
      <Lb at="27.92s" d={6} x={560} y={880} s={26} c={C.dim} wt={600} it>in C: one word on the declaration</Lb>
      {S.on('31.44s') ? (
        <In at="31.44s" x={1260} y={790} w={560} h={150}>
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `2px dashed ${rgba(C.gold, 0.6)}`, padding: '18px 24px'}}>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>works unoptimized, fails optimized?</div>
            {S.on('34.40s') ? <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, marginTop: 10, opacity: S.ease('34.40s', 8)}}>look for a missing <span style={{fontFamily: MONO, color: C.lilac}}>volatile</span></div> : null}
          </div>
        </In>
      ) : null}
    </>
  );
};
