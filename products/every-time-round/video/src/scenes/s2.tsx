// Scenes for section 2: The contract (S2-1, S2-2, S2-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Term} from '../creusot';
import {Illus} from '../fx';
import {Panel, ColBox, cg, txt, lerp, clamp01, Cap, SignalBox, Gauge, Wagon, Track, WHILE, ENS} from '../motifs';

// ---------------------------------------------------------------- S2-1
export const F04: React.FC = () => {
  const S = useS();
  const OX = 700, OY = 380, G = 90, R = 28;
  const rowAt = ['6.48s', '7.60s', '8.48s', '9.36s'];
  // the teal copy: lift off, half turn, slide into the gap, lift away again
  const lift = S.on('12.80s') ? S.ease('12.80s', 22) : 0;
  const turn = S.on('14.16s') ? S.ease('14.16s', 30) : 0;
  const slide = S.on('15.76s') ? S.ease('15.76s', 24) : 0;
  const away = S.on('21.08s') ? S.ease('21.08s', 22) : 0;
  const tX = (lift - slide + away) * 5.2, tY = 0;
  const th = turn * Math.PI;
  const gen = S.on('22.40s') ? S.lin('22.40s', 12) : 0;
  const dots: React.ReactNode[] = [], copy: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) for (let j = 0; j <= r; j++) {
    const o = S.on(rowAt[r]) ? S.sp(rowAt[r], j * 2) : 0;
    if (o > 0) dots.push(<circle key={`a${r}${j}`} cx={OX + j * G} cy={OY + r * G} r={R * Math.min(1, o)} fill={C.gold} />);
    if (lift > 0) {
      // rotate (j, r) about (2, 1.5) by th, then translate
      const dx = j - 2, dy = r - 1.5;
      const gx = 2 + dx * Math.cos(th) - dy * Math.sin(th) + tX, gy = 1.5 + dx * Math.sin(th) + dy * Math.cos(th) + tY;
      copy.push(<circle key={`b${r}${j}`} cx={OX + gx * G} cy={OY + gy * G - 14 * Math.sin(Math.PI * lift) * (1 - slide)} r={R} fill={C.teal} opacity={0.92} />);
    }
  }
  const side = S.on('17.44s') ? S.lin('17.44s', 10) : 0;
  const lab = (a: string, b: string) => (gen > 0 ? b : a);
  const even = S.on('29.16s') ? S.lin('29.16s', 10) : 0;
  return (
    <>
      <H color={C.gold} at="4.48s">Triangular numbers</H>
      <Svg>
        {copy}
        {dots}
        {side > 0 ? (
          <g opacity={side}>
            <line x1={OX - 60} y1={OY - 10} x2={OX - 60} y2={OY + 3 * G + 10} stroke={C.dim} strokeWidth={3} />
            <line x1={OX - 10} y1={OY - 60} x2={OX + 4 * G + 10} y2={OY - 60} stroke={C.dim} strokeWidth={3} />
            <text x={OX - 82} y={OY + 1.5 * G + 14} textAnchor="end" fill={C.text} fontFamily={MONO} fontSize={40} fontWeight={700}>{lab('4', 'n')}</text>
            <text x={OX + 2 * G} y={OY - 80} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={40} fontWeight={700}>{lab('5', 'n + 1')}</text>
          </g>
        ) : null}
        {even > 0 ? (
          <g opacity={even}>
            <rect x={OX + 2 * G - 90} y={OY - 124} width={180} height={60} rx={14} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
            <rect x={OX - 130} y={OY + 1.5 * G - 24} width={66} height={60} rx={14} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
          </g>
        ) : null}
      </Svg>
      {even > 0 ? <In at="29.16s" x={OX + 2 * G + 110} y={OY - 122} w={520} from="left"><div style={{...txt(30, 700, C.gold), fontStyle: 'italic'}}>one of these is even</div></In> : null}
      <In at="11.28s" out="s1" x={OX + 2 * G + 2.5 * G} y={OY + 3 * G - 30} w={200} from="pop"><div style={{...txt(56, 800, C.gold, true)}}>10</div></In>
      <In at="18.80s" out="21.08s" x={0} y={700} w={1920} from="up"><div style={{textAlign: 'center', ...txt(52, 700, C.text, true)}}>4 × 5 = 20</div></In>
      <In at="21.08s" out="s2" x={0} y={700} w={1920} from="up"><div style={{textAlign: 'center', ...txt(52, 700, C.text, true)}}>20 / 2 = <span style={{color: C.gold}}>10</span></div></In>
      <In at="26.00s" x={0} y={700} w={1920} from="pop"><div style={{textAlign: 'center', ...txt(58, 700, C.gold, true)}}>1 + 2 + … + n = n (n + 1) / 2</div></In>
      <Cap at="30.68s" y={860} s={40}>always a whole number</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-2
export const F05: React.FC = () => {
  const S = useS();
  const EX = 100, EY = 290, ES = 30;
  const ge = cg(EX, EY, ES);
  const PX = 100, PY = 440, PS = 26;
  const gp = cg(PX, PY, PS);
  const typed = S.on('0.32s') ? S.lin('0.32s', 40) : 0;
  const tagO = S.on('17.84s') ? S.lin('17.84s', 10) : 0;
  const ops: [number, number][] = [[10, 17], [21, 23], [27, 29]];
  const thread = (k: string, x1: number, y1: number, x2: number, y2: number, bend: number) => {
    const p = S.on(k) ? S.ease(k, 22) : 0;
    if (p <= 0) return null;
    const cx = (x1 + x2) / 2 + bend, cy = (y1 + y2) / 2;
    return (
      <g>
        <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={C.violet} strokeWidth={3.5} pathLength={1} strokeDasharray={`${p} 1`} strokeLinecap="round" />
        <circle cx={x1} cy={y1} r={6} fill={C.violet} />
        {p > 0.97 ? <circle cx={x2} cy={y2} r={8} fill={C.bg} stroke={C.violet} strokeWidth={4} /> : null}
      </g>
    );
  };
  return (
    <>
      <H color={C.violet} at="0.20s">The postcondition</H>
      <Panel x={EX} y={EY} w={830} s={ES} lines={[{t: ENS, m: 'k', typed}]} border={rgba(C.violet, 0.6)} />
      {S.on('2.20s') ? <ColBox g={ge} line={1} a={10} b={17} c={C.violet} o={S.lin('2.20s', 8)} /> : null}
      {S.on('4.20s') ? <ColBox g={ge} line={1} a={21} b={38} c={C.violet} o={S.lin('4.20s', 8)} /> : null}
      <In at="8.00s" x={ge.col(33)} y={EY - 52} from="pop"><span style={{...txt(24, 700, C.violet, true), padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.15)}}>exact: Int</span></In>
      {tagO > 0 ? ops.map(([a, b], i) => (
        <div key={i} style={{position: 'absolute', left: (ge.col(a) + ge.col(b)) / 2 - 26, top: EY - 50 - (i === 3 ? 0 : 0), opacity: tagO * (S.on('8.00s') && i >= 3 ? 1 : 1), ...txt(22, 700, C.violet, true), background: rgba(C.violet, 0.18), borderRadius: 6, padding: '0 6px'}}>Int</div>
      )) : null}
      <Panel x={PX} y={PY} w={640} s={PS} lines={WHILE.map(t => ({t, m: 'c'}))} />
      <Svg>
        {thread('18.88s', ge.col(22), ge.line(1) + ge.lh - 2, gp.col(17.5), gp.line(1) + 4, -30)}
        {thread('19.30s', ge.col(13.5), ge.line(1) + ge.lh - 2, gp.col(28), gp.line(1) + 4, 120)}
      </Svg>
      {S.on('16.48s') ? <div style={{position: 'absolute', left: EX + 850, top: EY + 6, width: 56, height: 56, borderRadius: 99, border: `4px solid ${C.green}`, background: rgba(C.green, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.green), opacity: S.lin('16.48s', 10)}}>✓</div> : null}
      <In at="16.48s" x={EX + 924} y={EY + 12} from="left"><div style={{...txt(30, 600, C.dim)}}>well-formed</div></In>
      <Term x={860} y={480} w={960} s={28} at="s1" title="terminal · sketch" rows={[
        {t: 'cargo creusot --only=coma', cmd: true, at: 's1'},
        {t: 'compiles', c: C.green, at: '13.44s'},
        {t: 'cargo creusot', cmd: true, at: 's2'},
      ]} />
      <SignalBox x={1300} y={700} s={0.9} lamps={[S.on('22.32s') ? 'red' : 'off']} at="s2" />
      <Cap at="24.96s" y={900} x={100} w={1100} s={38} c={C.red} left>too naive, so far</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 (pause beat 1)
const fmt = (v: number) => Math.round(v).toLocaleString('en-US');
export const F06: React.FC = () => {
  const S = useS();
  const aside = S.on('10.20s') ? S.ease('10.20s', 22) : 0;
  const KX = 100, KY = 236;
  const gp = cg(KX + 26, KY + 26, 26);
  // the gauge
  const GX = 1250, GY = 820, GH = 300;
  const wagon = S.on('12.28s') ? S.ease('12.28s', 18) : 0;
  const grow = S.on('14.16s') ? S.ease('14.16s', 50) : 0;
  const past = S.on('16.36s') ? S.ease('16.36s', 20) : 0;
  const roll = S.on('21.16s') ? S.ease('21.16s', 18) : 0;
  const sink = S.on('25.16s') ? S.ease('25.16s', 22) : 0;
  const load = lerp(lerp(70, 220, grow), 300, past) * (1 - sink) + 246 * sink;
  const wx = lerp(lerp(560, 820, wagon), 964, roll);
  const hit = S.on('21.16s', 14) && !S.on('25.16s');
  const flash = hit ? 0.5 + 0.5 * Math.sin((S.f - S.at('21.16s', 14)) / 2.2) : 0;
  const never = S.on('22.96s') ? S.lin('22.96s', 10) : 0;
  const count = S.on('29.00s') ? S.ease('29.00s', 36) : 0;
  return (
    <>
      <H color={C.gold} at="0.20s">Before fixing it</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${KX}px ${KY}px`, transform: `scale(${lerp(1, 0.55, aside)})`}}>
        <In at="1.60s" x={KX} y={KY} w={1060} from="up">
          <div style={{boxSizing: 'border-box', width: 1060, height: 486, borderRadius: 22, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.08)}} />
        </In>
        {S.on('1.60s') ? (
          <div style={{opacity: S.lin('1.60s', 12)}}>
            <Panel x={KX + 26} y={KY + 26} w={720} s={26} lines={[{t: ENS, m: 'k'}, ...WHILE.map(t => ({t, m: 'c'}))]} />
            <div style={{position: 'absolute', left: KX + 800, top: KY + 120, ...txt(30, 700, C.gold, true), padding: '6px 18px', borderRadius: 999, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.14)}}>sum: u64</div>
            {never > 0 ? <div style={{position: 'absolute', left: gp.col(25) - 4, top: gp.line(2) + gp.lh / 2 - 3, width: 6 * gp.cw * never + 8, height: 6, borderRadius: 3, background: C.red}} /> : null}
          </div>
        ) : null}
      </div>
      <In at="4.08s" out="10.20s" x={100} y={760} w={1400} from="up"><div style={{...txt(46, 700, C.text), whiteSpace: 'normal'}}>Why can't this contract be proved as it stands?</div></In>
      <Ring x={1760} y={160} />
      {/* the loading gauge */}
      {S.on('10.20s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('10.20s', 14)}}>
          <Svg>
            <Track x1={420} x2={1720} y={GY + 14} />
            <Gauge x={GX} y={GY} w={400} h={GH} barC={hit ? (flash > 0.5 ? C.red : '#ff9a9a') : C.gold} />
            {wagon > 0 ? <Wagon x={wx} y={GY} w={200} load={load} label="sum" loadC={hit ? C.red : C.blue} loadLabel={load > 90 ? '1 + … + n' : undefined} o={wagon} /> : null}
          </Svg>
          <Illus x={1560} y={GY + 90} />
        </div>
      ) : null}
      {count > 0 ? (
        <In at="29.00s" x={430} y={GY + 64} w={1000} from="up">
          <div style={{...txt(56, 800, C.gold, true)}}>{fmt(count >= 1 ? 6074000999 : 6074000999 * count)}</div>
          <div style={{...txt(30, 600, C.dim), fontStyle: 'italic', marginTop: 4}}>the largest n whose sum fits</div>
        </In>
      ) : null}
    </>
  );
};
