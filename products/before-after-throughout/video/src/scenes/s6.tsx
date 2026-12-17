// Scenes for section 6: Variants (S6-1 the tour route, S6-2 the de-installation, S6-3 the sand-glass,
// S6-4 what can shrink, S6-5 pause: the lift's floor indicator)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Svg, Arrow, Ring} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {txt, lerp, clamp01, bell, Cap, Lab, ly, cx, grey} from '../motifs';

// ---------------------------------------------------------------- S6-1
export const F19: React.FC = () => {
  const S = useS();
  const ifP = bell(S.lin('7.88s', 20));
  const RX = 1250, RY = 640, R = 100;
  const t0 = S.at('11.56s'), tEnd = S.at('15.72s') + 40;
  const ang = S.on('11.56s') ? ((Math.min(S.f, tEnd) - t0) / 40) * 2 * Math.PI : 0;
  const dotIn = S.ease('11.56s', 10);
  const signs = ['result@ == 42', 'result@ == 7', 'false'];
  const si = S.on('13.96s') ? Math.min(2, Math.floor((S.f - S.at('13.96s')) / 18) + 1) : 0;
  const fade = S.lin('s1', 16);
  const rows: [string, string, React.ReactNode, string?, React.ReactNode?][] = [
    ['20.08s', 'logic', 'logic functions', '24.64s', 'always: otherwise you could prove false'],
    ['25.72s', 'ghost', 'ghost code'],
    ['29.12s', 'check', <span style={{fontFamily: MONO, color: C.violet}}>#[check(terminates)]</span>, '29.12s', 'you opt in'],
  ];
  return (
    <>
      <H color={C.violet}>If it returns</H>
      {/* the hidden if */}
      <div style={{position: 'absolute', left: 100, top: 280, display: 'flex', alignItems: 'center', gap: 18}}>
        <In at="2.56s" x={0} y={0} from="left" style={{position: 'relative'}}>
          <span style={{display: 'inline-block', padding: '6px 18px', borderRadius: 10, background: rgba(C.gold, 0.15 + 0.3 * ifP), border: `3px solid ${C.gold}`, transform: `scale(${1 + 0.12 * ifP})`, ...txt(36, 800, C.gold)}}>if it returns,</span>
        </In>
        <span style={{...txt(34, 600, rgba(C.violet, 0.55), true)}}>#[ensures(result == n)]</span>
      </div>
      <Cap at="5.36s" x={100} y={350} w={800} s={34} c={C.text}>partial correctness</Cap>
      {/* nonsense, and its tour route */}
      <CodeCard x={100} y={450} w={640} s={30} gut at="10.52s" lines={[
        {t: '#[ensures(result@ == 42)]', m: 'k'},
        {t: 'fn nonsense() -> u64 {', m: 'c'},
        {t: '    while true {}', m: 'c'},
        {t: '    1', m: 'c'},
        {t: '}', m: 'c'},
      ]} style={{opacity: 1 - 0.5 * fade}} />
      <Illus x={100} y={720} t="for example" at="10.52s" />
      <In at="10.52s" d={6} x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.8 * fade, filter: fade > 0 ? `grayscale(${fade})` : undefined}}>
          <Svg>
            <path d={`M 840,${RY} L ${RX - R},${RY}`} stroke={rgba(C.text, 0.6)} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
            <circle cx={RX} cy={RY} r={R} fill={rgba(C.blue, 0.08)} stroke={rgba(C.text, 0.6)} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
            <path d={`M ${RX + R},${RY} L 1600,${RY}`} stroke={rgba(C.text, 0.25)} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
            {dotIn > 0 ? <circle cx={S.on('11.56s') ? RX - R * Math.cos(ang) : RX - R} cy={RY - R * Math.sin(ang)} r={14} fill={C.gold} opacity={dotIn} /> : null}
          </Svg>
          <div style={{position: 'absolute', left: RX - 110, top: RY - 20, width: 220, textAlign: 'center', ...txt(24, 600, C.text, true)}}>while true {'{}'}</div>
          <Lab x={800} y={RY + 30} s={24} c={C.dim}>entrance</Lab>
          {/* the exit door, its sign the postcondition */}
          <div style={{position: 'absolute', left: 1600, top: RY - 110, width: 120, height: 180, borderRadius: '8px 8px 0 0', border: `4px solid ${rgba(C.text, 0.5)}`, background: rgba(C.green, 0.06)}} />
          <div style={{position: 'absolute', left: 1500, top: RY - 190, width: 320, textAlign: 'center', padding: '6px 0', borderRadius: 8, background: C.panel2, border: `2px solid ${C.violet}`, ...txt(28, 700, C.violet, true)}}>{signs[si]}</div>
          <Lab x={1610} y={RY + 84} s={24} c={C.dim}>exit</Lab>
          {S.on('13.96s') ? <Illus x={1560} y={RY - 240} at="13.96s" /> : null}
          {S.on('15.72s') ? <Cap at="15.72s" d={20} x={840} y={RY + 140} w={900} s={32} c={C.gold}>never returns, so never breaks its promise</Cap> : null}
        </div>
      </In>
      {/* where termination is checked */}
      <In at="s1" x={880} y={300} w={940} from="right">
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`, padding: '26px 32px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <div style={{...txt(36, 800, C.text)}}>termination is checked for</div>
          {rows.map(([k, key, t, k2, sub], i) => S.on(k) ? (
            <div key={key} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 24, opacity: S.lin(k, 10)}}>
              <div style={{width: 14, height: 14, borderRadius: 7, background: C.violet, flexShrink: 0}} />
              <div style={{flex: 1}}>
                <div style={{...txt(34, 700, C.text)}}>{t}</div>
                {sub && k2 && S.on(k2) ? <div style={{...txt(28, 500, C.dim), fontStyle: 'italic', marginTop: 4, opacity: S.lin(k2, 10)}}>{sub}</div> : null}
              </div>
              {S.on('31.04s') ? <div style={{opacity: S.lin('31.04s', 10)}}><Chip mono color={C.violet} size={24}>#[variant(…)]</Chip></div> : null}
            </div>
          ) : null)}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S6-2
const SHELF = [3, 1, 4, 1];
export const F20: React.FC = () => {
  const S = useS();
  const SX = 1300, SY = 520, OW = 100;
  // calls after "shorter,": the count ticks 3, 2, 1, 0
  const callT = [S.at('19.68s'), S.at('20.56s'), S.at('21.44s'), S.at('24.00s')];
  const calls = callT.filter(t => S.f >= t).length;
  const demo = S.on('11.36s') && !S.on('s1') ? S.ease('11.36s', 16) : S.on('s1') && !S.on('19.68s') ? 1 - S.ease('s1', 14) : 0;
  const onShelf = 4 - calls;
  const card = S.on('19.68s') ? 4 - calls : 4;
  const base = S.on('26.16s');
  return (
    <>
      <H color={C.violet}>A recursive logic function</H>
      <Cap at="1.84s" x={100} y={270} w={760} s={36} c={C.text}>strictly smaller at every call</Cap>
      {S.on('4.72s') ? (
        <Svg>
          <rect x={960} y={262} width={110} height={56} rx={10} fill={rgba(C.violet, 0.12)} stroke={C.violet} strokeWidth={3} opacity={S.lin('4.72s', 10)} />
          <text x={1015} y={300} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={28} opacity={S.lin('4.72s', 10)}>f</text>
          <Arrow x1={1070} y1={280} x2={1070} y2={305} at="4.72s" color={C.violet} w={4} bend={-70} />
        </Svg>
      ) : null}
      {S.on('6.44s') ? <div style={{position: 'absolute', left: 100, top: 330, width: 700 * S.ease('6.44s', 16), height: 6, borderRadius: 3, background: C.slate}} /> : null}
      <Cap at="6.44s" d={6} x={100} y={346} w={900} s={28} c={C.dim}>and it can't go down forever</Cap>
      <CodeCard x={100} y={430} w={1120} s={24} gut at="9.20s" lines={[
        {t: '#[logic(open)]', m: 'k'},
        {t: '#[variant(seq.len())]', m: 'k'},
        {t: 'pub fn sum(seq: Seq<Int>) -> Int {', m: 'h'},
        {t: '    pearlite! {', m: 'h'},
        {t: '        if seq.len() == 0 { 0 }', m: 'h'},
        {t: '        else {', m: 'h'},
        {t: '            seq[seq.len() - 1] + sum(seq.subsequence(0, seq.len() - 1))', m: 'h'},
        {t: '        }', m: 'h'},
        {t: '    }', m: 'h'},
        {t: '}', m: 'h'},
      ]} hl={[{at: '15.20s', a: 2, b: 2, c: C.violet, until: '19.68s'}, {at: '26.16s', a: 5, b: 5, c: C.green}]} />
      {/* the shelf, the tray and the inventory card */}
      <In at="9.20s" d={8} x={SX} y={SY - 120} w={520} h={560} from="fade">
        <div style={{position: 'absolute', left: 0, top: 210, width: 4 * OW + 40, height: 12, borderRadius: 4, background: '#8d8577'}} />
        {SHELF.map((v, i) => {
          const gone = i >= onShelf || (i === 3 && demo > 0);
          const p = i === 3 && demo > 0 ? demo : i >= onShelf ? S.ease(callT[3 - i], 16) : 0;
          const x = lerp(20 + i * OW, 30 + (3 - i) * 92, p), y = lerp(120, 330 - (3 - i) * 0, p);
          void gone;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: 80, height: 86, borderRadius: '40px 40px 8px 8px', border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text, true)}}>{v}</div>
          );
        })}
        {S.on('13.60s') && !S.on('s1') ? <div style={{position: 'absolute', left: 8, top: 108, width: 3 * OW + 4, height: 110, borderRadius: 12, border: `3px dashed ${C.gold}`, opacity: S.lin('13.60s', 10)}} /> : null}
        {S.on('13.60s') && !S.on('s1') ? <div style={{position: 'absolute', left: 8, top: 62, opacity: S.lin('13.60s', 10), ...txt(26, 700, C.gold)}}>sum of the rest</div> : null}
        {/* tray */}
        <div style={{position: 'absolute', left: 40, top: 420, width: 360, height: 20, borderRadius: 10, background: rgba(C.text, 0.3)}} />
        <div style={{position: 'absolute', left: 410, top: 396, ...txt(44, 800, C.dim, true)}}>+</div>
        {/* inventory card */}
        <div style={{position: 'absolute', left: 0, top: -10, padding: '8px 18px', borderRadius: 8, border: `2px solid ${rgba(C.text, 0.5)}`, background: rgba(C.text, 0.06), ...txt(30, 700, C.text, true), opacity: S.on('16.56s') ? 1 : 0.6}}>
          {S.on('16.56s') ? <>seq.len() = <span style={{color: card === 0 ? C.green : C.gold}}>{card}</span></> : <span style={{fontFamily: FONT, color: C.dim}}>inventory</span>}
        </div>
      </In>
      <Illus x={SX + 300} y={SY - 120} t="for example" at="9.20s" />
      {base ? <Cap at="26.16s" x={SX} y={SY + 360} w={520} s={30} c={C.green}>the base case</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-3
export const F21: React.FC = () => {
  const S = useS();
  const X = 100, Y = 270, s = 26;
  // three passes, then (on s1) the glass is turned back and runs again quickly
  const p1 = [S.at('8.88s'), S.at('8.88s') + 30, S.at('8.88s') + 60];
  const p2 = [S.at('s1') + 8, S.at('s1') + 16, S.at('21.44s')];
  const run2 = S.on('s1');
  const fallen = run2 ? p2.filter(t => S.f >= t).length : p1.filter(t => S.f >= t).length;
  const top = 3 - fallen, bot = fallen;
  const GX = 1300, GY = 320, GW = 300, GH = 520;
  const plate = S.on('14.72s');
  const photo = S.on('19.52s') ? S.ease('19.52s', 16) : 0;
  const glow0 = S.on('23.80s') ? bell(S.lin('23.80s', 24)) : 0;
  const line = S.on('25.28s') ? S.ease('25.28s', 16) : 0;
  const grain = (cx0: number, cy0: number, k: number, up: boolean) => Array.from({length: k}, (_, i) => (
    <circle key={i} cx={cx0 + (i - (k - 1) / 2) * 44} cy={cy0 + (up ? 0 : 0)} r={18} fill={C.gold} />
  ));
  const flashes = [...p1, ...p2].map(t => ({at: t, a: 8, b: 8, c: C.blue, until: t + 8}));
  return (
    <>
      <H color={C.violet}>A loop variant</H>
      <CodeCard x={X} y={Y} w={720} s={s} gut lines={[
        {t: '#[check(terminates)]', m: 'k'},
        {t: '#[ensures(result == x)]', m: 'k'},
        {t: 'pub fn variant_int(mut x: u32) -> u32 {', m: 'c'},
        {t: '    let mut result = 0;', m: 'c'},
        {t: '    let total = snapshot!(x@);', m: 'h'},
        {t: '    #[variant(x)]', m: 'k'},
        {t: '    #[invariant(*total == x@ + result@)]', m: 'k'},
        {t: '    while x > 0 {', m: 'c'},
        {t: '        x -= 1;', m: 'c'},
        {t: '        result += 1', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    result', m: 'c'},
        {t: '}', m: 'c'},
      ]} hl={[{at: '3.76s', a: 1, b: 1, c: C.violet, until: '6.88s'}, {at: '6.88s', a: 6, b: 6, c: C.violet, until: '8.88s'}, ...flashes.filter(h => S.f < S.at('14.72s') || h.at >= S.at('s1')), {at: '14.72s', a: 7, b: 7, c: C.violet, until: 's1'}, {at: '25.28s', a: 2, b: 2, c: C.violet}]} />
      <Lab x={X} y={Y - 40} s={22} c={C.dim}>from Creusot's termination tests</Lab>
      {/* the sand-glass on its stand */}
      <In at="6.88s" x={GX} y={GY} w={GW} h={GH + 120} from="up">
        <Svg style={{left: -GX, top: -GY}}>
          <g transform={`translate(${GX},${GY})`}>
            <rect x={-10} y={0} width={GW + 20} height={16} rx={6} fill="#8d8577" />
            <rect x={-10} y={GH - 16} width={GW + 20} height={16} rx={6} fill="#8d8577" />
            <path d={`M 20,16 L ${GW - 20},16 L ${GW / 2 + 16},${GH / 2} L ${GW - 20},${GH - 16} L 20,${GH - 16} L ${GW / 2 - 16},${GH / 2} Z`} fill={rgba('#cfe3f5', 0.07)} stroke={rgba('#d8e6f0', 0.6)} strokeWidth={4} strokeLinejoin="round" />
            {grain(GW / 2, 90, top, true)}
            {grain(GW / 2, GH - 46, bot, false)}
            {S.on('13.20s') ? <line x1={GW / 2 - 70} y1={GH / 2 - 40} x2={GW / 2 + 70} y2={GH / 2 - 40} stroke={C.gold} strokeWidth={3} strokeDasharray="6 5" opacity={S.lin('13.20s', 10)} /> : null}
            {line > 0 ? <line x1={GW / 2 - 90} y1={GH - 46} x2={GW / 2 - 90 + (GW + 120) * line} y2={GH - 46} stroke={C.green} strokeWidth={3} strokeDasharray="8 6" /> : null}
          </g>
        </Svg>
        <div style={{position: 'absolute', left: -110, top: 70, ...txt(34, 700, C.blue, true)}}>x = <span style={{color: glow0 > 0 ? C.green : C.gold, textShadow: glow0 > 0 ? `0 0 ${20 * glow0}px ${C.green}` : undefined}}>{top}</span></div>
        <div style={{position: 'absolute', left: -170, top: GH - 70, ...txt(34, 700, C.blue, true)}}>result = <span style={{color: C.gold}}>{bot}</span></div>
        {S.on('13.20s') ? <div style={{position: 'absolute', left: GW + 30, top: GH / 2 - 58, opacity: S.lin('13.20s', 10), ...txt(26, 600, C.gold), whiteSpace: 'normal', width: 200}}>0: unsigned, can't go below</div> : null}
        {/* the stand's brass plate */}
        {plate ? <div style={{position: 'absolute', left: -60, top: GH + 20, width: GW + 120, padding: '6px 0', textAlign: 'center', borderRadius: 6, background: 'linear-gradient(180deg, #d9b968, #a9873c)', border: '2px solid #7a6026', opacity: S.lin('14.72s', 12), ...txt(24, 700, '#2a2110', true)}}>*total == x@ + result@</div> : null}
      </In>
      <Illus x={GX + GW + 30} y={GY} t="for example" at="6.88s" />
      {/* the record photograph of the start */}
      {photo > 0 ? (
        <div style={{position: 'absolute', left: GX + GW + 40, top: GY + GH - 190, opacity: photo, transform: 'rotate(6deg)', padding: 8, background: '#e8e3d9', borderRadius: 4, boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
          <div style={{width: 150, height: 130, background: '#22252c', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
            <div style={{display: 'flex', gap: 6}}>{[0, 1, 2].map(i => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: C.gold}} />)}</div>
            <div style={{...txt(17, 700, C.teal)}}>at the start</div>
          </div>
          <div style={{...txt(22, 700, '#2a2620', true), textAlign: 'center', marginTop: 4}}>total = 3</div>
        </div>
      ) : null}
      {line > 0 ? <Cap at="25.28s" x={GX - 200} y={GY + GH + 80} w={700} s={32} c={C.green}>result == the original x</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-4
export const F22: React.FC = () => {
  const S = useS();
  const shrink = S.ease('s1', 24);
  const card = (i: number, at: string, title: React.ReactNode, body: React.ReactNode) => {
    const x = 100 + (i % 2) * 870, y = 360 + Math.floor(i / 2) * 300;
    return (
      <In key={i} at={at} x={x} y={y} w={840} h={280} from="up">
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `2px solid ${C.line}`, background: C.panel, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 26, top: 20, ...txt(32, 700, C.text, true)}}>{title}</div>
          {body}
        </div>
      </In>
    );
  };
  const col = (vals: string[], floor: 'solid' | 'none' | 'zero', lit: number) => (
    <div style={{position: 'absolute', left: 470, top: 22, width: 300, height: 240}}>
      {vals.map((v, k) => <div key={k} style={{position: 'absolute', left: 60, top: k * 44, width: 120, textAlign: 'center', ...txt(28, 600, floor === 'zero' && v.startsWith('-') ? rgba(C.text, 0.35) : C.text, true)}}>{v}</div>)}
      <svg width={300} height={240} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={30} y1={20} x2={30} y2={200} stroke={C.violet} strokeWidth={4} />
        <polygon points="30,214 22,198 38,198" fill={C.violet} />
        {floor === 'solid' ? <rect x={20} y={190} width={200} height={14} fill={C.slate} /> : null}
        {floor === 'zero' && lit > 0 ? <line x1={20} y1={120} x2={220} y2={120} stroke={C.violet} strokeWidth={6} opacity={lit} /> : null}
      </svg>
    </div>
  );
  const tuples = S.on('19.04s') ? [['1', '9'], ['1', '4']] : [['2', '5'], ['1', '9']];
  const stepFirst = !S.on('19.04s');
  return (
    <>
      <H color={C.violet}>What can shrink</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '100px 240px', transform: `scale(${1 - 0.45 * shrink})`}}>
        <In at="3.12s" x={100} y={250} from="left">
          <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
            <span style={{...txt(44, 800, C.teal, true)}}>WellFounded</span>
            <span style={{...txt(34, 500, C.dim), fontStyle: 'italic'}}>an order with no endless way down</span>
          </div>
        </In>
        {card(0, '6.80s', 'u32, i64, usize, …', <>
          {col(['5', '4', '3', '…'], 'solid', 0)}
          {S.on('9.44s') ? <div style={{position: 'absolute', left: 700, top: 200, opacity: S.lin('9.44s', 10), ...txt(28, 700, C.slate, true)}}>MIN</div> : null}
          <div style={{position: 'absolute', left: 26, top: 80, width: 420, ...txt(28, 500, C.dim), whiteSpace: 'normal'}}>smaller each time, bounded below</div>
        </>)}
        {card(1, '10.24s', 'Int', <>
          {col(['2', '1', '0', '-1', '-2'], 'zero', S.on('11.84s') ? S.lin('11.84s', 10) : 0)}
          <div style={{position: 'absolute', left: 26, top: 80, width: 420, ...txt(28, 500, C.dim), whiteSpace: 'normal'}}>no floor of its own</div>
          {S.on('11.84s') ? <div style={{position: 'absolute', left: 26, top: 170, opacity: S.lin('11.84s', 10), ...txt(28, 700, C.violet)}}>counts only while <span style={{fontFamily: MONO}}>&gt;= 0</span></div> : null}
        </>)}
        {card(2, '14.72s', '(A, B, …)', <>
          <div style={{position: 'absolute', left: 26, top: 80, width: 380, ...txt(28, 500, C.dim), whiteSpace: 'normal'}}>compared left to right, like accession numbers</div>
          {tuples.map((t, k) => (
            <div key={k} style={{position: 'absolute', left: 470, top: 40 + k * 100, padding: '8px 18px', borderRadius: 6, border: `2px solid ${rgba(C.text, 0.5)}`, background: rgba(C.text, 0.06), ...txt(40, 700, C.text, true)}}>
              (<span style={{color: stepFirst ? C.gold : C.text}}>{t[0]}</span>, <span style={{color: !stepFirst ? C.gold : C.text}}>{t[1]}</span>)
            </div>
          ))}
          <div style={{position: 'absolute', left: 690, top: 110, ...txt(40, 800, C.gold)}}>↓</div>
          <Illus x={26} y={226} t="for example" />
        </>)}
        {card(3, '21.52s', '&T, Box<T>', <>
          <div style={{position: 'absolute', left: 26, top: 80, width: 380, ...txt(28, 500, C.dim), whiteSpace: 'normal'}}>like the T they point to</div>
          <svg width={400} height={260} style={{position: 'absolute', left: 420, top: 10}}>
            <rect x={20} y={90} width={90} height={56} rx={8} fill={rgba(C.text, 0.07)} stroke={rgba(C.text, 0.6)} strokeWidth={2.5} />
            <text x={65} y={126} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26}>&amp;T</text>
            <path d="M 110,118 C 180,60 220,180 280,118" fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={2.5} />
            <rect x={280} y={80} width={100} height={80} rx={12} fill={rgba(C.teal, 0.15)} stroke={C.teal} strokeWidth={3} />
            <text x={330} y={130} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700}>T</text>
            {S.on('23.84s') ? <circle cx={lerp(110, 280, S.ease('23.84s', 20))} cy={118 + 30 * Math.sin(Math.PI * S.ease('23.84s', 20) * 2) * -1} r={9} fill={C.gold} /> : null}
          </svg>
        </>)}
      </div>
      {/* an ordinary function with a variant */}
      <CodeCard x={100} y={670} w={760} s={30} gut at="s1" d={10} lines={[
        {t: '', at: '26.52s'},
        {t: '#[variant(n)]', m: 'k', dim: '33.28s'},
        {t: 'fn count_down(n: u32) {', m: 'c'},
        {t: '    if n > 0 { count_down(n - 1) }', m: 'c'},
        {t: '}', m: 'c'},
      ]} />
      {S.on('26.52s') ? <div style={{position: 'absolute', left: 130, top: ly(670, 30, 0) + 4, width: 520, height: 36, borderRadius: 6, border: `2.5px dashed ${rgba(C.violet, 0.7)}`, opacity: S.lin('26.52s', 10, 8), display: 'flex', alignItems: 'center', paddingLeft: 14, ...txt(26, 600, rgba(C.violet, 0.6), true)}}>#[check(terminates)]  (missing)</div> : null}
      <Illus x={700} y={636} t="for example" at="s1" />
      <In at="30.96s" x={920} y={670} w={900} from="left">
        <div style={{padding: '18px 22px', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.gold, 0.7)}`, ...txt(24, 700, C.text, true)}}>
          <div><span style={{color: C.gold}}>warning</span>: variant will be ignored</div>
          <div style={{fontWeight: 500, color: '#c9ced8', marginTop: 6}}><span style={{fontWeight: 700}}>note</span>: This function is not a logical function,</div>
          <div style={{fontWeight: 500, color: '#c9ced8'}}>{'      and is not marked with `#[terminates]`.'}</div>
        </div>
      </In>
      <Cap at="33.28s" x={100} y={940} w={760} s={32} c={C.dim}>not checked: ignored</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S6-5
const FLOORS = ['3', '2', '1', '0', '−1', '−2', '−3', '…'];
export const F23: React.FC = () => {
  const S = useS();
  const X = 100, Y = 280, s = 28;
  const tok = S.ease('2.16s', 20);
  const LX = 1450, LY = 360, FH = 74;
  // indicator position (index into FLOORS)
  let ind = -1;
  if (S.on('16.10s')) ind = 0;
  if (S.on('20.58s')) ind = 4;
  if (S.on('22.90s')) ind = 5;
  if (S.on('23.86s')) ind = 6;
  if (S.on('24.86s')) ind = 7;
  if (S.on('29.38s')) ind = Math.min(3, Math.floor((S.f - S.at('29.38s')) / 12));
  const barrier = S.on('26.90s') ? S.ease('26.90s', 14) : 0;
  const lit0 = S.on('30.98s') ? S.lin('30.98s', 10) : 0;
  const down = S.on('24.86s') && !S.on('26.90s') ? (S.f % 20) / 20 : 0;
  return (
    <>
      <H color={C.gold}>Pause: why x &gt;= 0?</H>
      <CodeCard x={X} y={Y} w={760} s={s} gut lines={[
        {t: '#[logic]', m: 'k'},
        {t: '#[variant(x)]', m: 'k'},
        {t: '#[requires(x >= 0)]', m: 'k'},
        {t: 'fn recursive_add(x: Int, y: Int) -> Int {', m: 'h'},
        {t: '    if x == 0 {', m: 'h'},
        {t: '        y', m: 'h'},
        {t: '    } else {', m: 'h'},
        {t: '        recursive_add(x - 1, y + 1)', m: 'h'},
        {t: '    }', m: 'h'},
        {t: '}', m: 'h'},
      ]} hl={[{at: '5.44s', a: 2, b: 2, c: C.violet, until: '9.12s'}, {at: '9.12s', a: 3, b: 3, c: C.gold}]} />
      {S.on('7.20s') ? <div style={{position: 'absolute', left: cx(X, s, 15), top: ly(Y, s, 1) + 2, opacity: S.lin('7.20s', 10)}}><Chip mono color={C.violet} size={24}>x : Int</Chip></div> : null}
      {S.on('10.88s') ? <div style={{position: 'absolute', left: cx(X, s, 21), top: ly(Y, s, 2) - 2, opacity: S.lin('10.88s', 10), width: 46, height: 46, borderRadius: 23, border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.gold)}}>?</div> : null}
      {/* the two counters */}
      <In at="2.16s" x={X} y={780} w={700} from="up">
        <div style={{display: 'flex', gap: 60, alignItems: 'center'}}>
          {['x', 'y'].map((v, k) => (
            <div key={v} style={{position: 'relative', width: 200, height: 110, borderRadius: 14, border: `3px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.08)}}>
              <div style={{position: 'absolute', left: 14, top: 8, ...txt(30, 700, C.teal, true)}}>{v}</div>
              <div style={{position: 'absolute', left: 60, top: 40, display: 'flex', gap: 10}}>
                {Array.from({length: k === 0 ? 2 : 2}, (_, i) => <div key={i} style={{width: 26, height: 26, borderRadius: 13, background: C.gold}} />)}
              </div>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: lerp(60 + 72, 260 + 60 + 72, tok), top: 40 - 40 * Math.sin(Math.PI * tok), width: 26, height: 26, borderRadius: 13, background: C.gold}} />
        <div style={{position: 'absolute', left: 520, top: 34, ...txt(26, 600, C.dim)}}>one at a time</div>
      </In>
      <In at="9.12s" x={900} y={300} w={520} from="up">
        <div style={{padding: '22px 26px', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08), ...txt(36, 700, C.text), whiteSpace: 'normal'}}>Why does it need <span style={{fontFamily: MONO, color: C.gold}}>x &gt;= 0</span>?</div>
      </In>
      <Ring x={1760} y={160} />
      {/* the lift's floor indicator */}
      <In at="s1" x={LX} y={LY} w={390} h={FLOORS.length * FH + 40} from="up">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #3a404d, #262b35)', border: `3px solid ${rgba(C.text, 0.5)}`}} />
        {FLOORS.map((f, i) => {
          const on = ind === i;
          const below = i > 3 && barrier > 0;
          const isZero = i === 3;
          return (
            <div key={i} style={{position: 'absolute', left: 20, top: 20 + i * FH, width: 120, height: FH - 10, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? (isZero && lit0 > 0 ? C.green : C.gold) : isZero && lit0 > 0 ? C.green : '#1a1e25', border: `2px solid ${isZero && S.on('18.50s') ? C.gold : rgba(C.text, 0.3)}`, opacity: below ? 1 - 0.7 * barrier : 1, ...txt(34, 800, on || (isZero && lit0 > 0) ? C.bg : C.text, true)}}>{f}</div>
          );
        })}
        <div style={{position: 'absolute', left: 156, top: 20 + 3 * FH - 6, width: 220, ...txt(22, 700, C.gold), whiteSpace: 'normal', opacity: S.on('18.50s') ? 1 : 0.7}}>base case: <span style={{fontFamily: MONO}}>x == 0</span></div>
        {barrier > 0 ? <div style={{position: 'absolute', left: 10, top: 20 + 4 * FH - 12, width: 370 * barrier, height: 10, borderRadius: 5, background: `repeating-linear-gradient(45deg, ${C.gold} 0 12px, #2a2110 12px 22px)`}} /> : null}
        {down > 0 ? <div style={{position: 'absolute', left: 200, top: 20 + 6 * FH + 20 * down, ...txt(48, 800, C.red)}}>↓</div> : null}
      </In>
      {S.on('20.58s') && !S.on('26.90s') ? <Lab x={LX - 440} y={LY + 4 * FH + 20} s={28} c={C.red}>start at −1: never reaches 0</Lab> : null}
      {S.on('26.90s') ? <Lab x={LX - 400} y={LY + 4 * FH + 20} s={28} c={C.gold} o={S.lin('26.90s', 10)}>ruled out by the requires</Lab> : null}
    </>
  );
};
