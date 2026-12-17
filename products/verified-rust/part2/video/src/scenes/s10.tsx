// Scenes for section 10: Seq, Set, Map
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, MONO, FONT, rgba, useS, H, Svg, Ring} from '../kit';
import {CodeCard, Ln} from '../verus';
import {Fx, Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, MBox, Ask} from '../motifs';

const V = [0, 10, 20, 30, 40];

/** A value chip (HTML). */
const Chip: React.FC<{x: number; y: number; v: React.ReactNode; c?: string; o?: number; r?: number; fill?: string}> = ({x, y, v, c = C.violet, o = 1, r = 44, fill}) =>
  o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: fill ?? rgba(c, 0.22), border: `3px solid ${c}`, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', ...mono(28, C.text, 700)}}>{v}</div>
  );

/** Animation S10-1: five chips rearrange into a row of cells, a cloud, and keys with partners. */
export const F28: React.FC = () => {
  const S = useS();
  const seqP = V.map((_, i) => [660 + i * 150, 500]);
  const setP = [[790, 470], [1000, 590], [1120, 420], [880, 640], [1230, 560]];
  const mapP = V.map((_, i) => [660 + i * 150, 440]);
  const p1 = S.ease('10.6s', 30), p2 = S.ease('16.6s', 24);
  const pos = V.map((_, i) => [lerp(lerp(seqP[i][0], setP[i][0], p1), mapP[i][0], p2), lerp(lerp(seqP[i][1], setP[i][1], p1), mapP[i][1], p2)]);
  const cells = S.lin('s1', 12) * (1 - S.lin('10.6s', 14));
  const lift2 = S.on('7.9s') ? S.ease('7.9s', 10) * (1 - S.ease('s2', 10)) : 0;
  const cloud = S.lin('10.6s', 20) * (1 - S.lin('s3', 14));
  const dup = S.ease('13.1s', 26);
  const partners = S.ease('16.6s', 20);
  const stage = S.on('s3') ? 2 : S.on('s2') ? 1 : 0;
  const cap = S.on('23.9s') ? 1 - S.lin('23.9s', 50) : 0;
  const frame = S.ease('28.3s', 24);
  const cap0 = [
    <>seq![0, 10, 20, 30, 40]</>,
    <>set![0, 10, 20, 30, 40]</>,
    <>map![0 =&gt; 0, 10 =&gt; 100, 20 =&gt; 200, 30 =&gt; 300, 40 =&gt; 400]</>,
  ];
  const kind = ['Seq', 'Set', 'Map'];
  return (
    <>
      <H color={C.violet}>Three shapes of data</H>
      {S.on('s1') ? <MBox x={560} y={250} o={S.lin('s1', 10)} c={C.violet} s={28} t={<><span style={{color: C.violet}}>{kind[stage]}</span>  {cap0[stage]}</>} /> : (
        <Abs x={560} y={256} o={S.lin(0, 12)}><span style={txt(30, 700, C.dim)}>specs get mathematical collections (vstd)</span></Abs>
      )}
      {/* cells of the Seq */}
      {cells > 0.01 ? V.map((_, i) => (
        <div key={'c' + i} style={{position: 'absolute', left: seqP[i][0] - 65, top: seqP[i][1] - 60, width: 130, height: 120, border: `2px solid ${rgba(C.slate, 0.8)}`, borderRadius: 8, opacity: cells, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 128, textAlign: 'center', ...mono(24, C.dim, 600)}}>{i}</div>
        </div>
      )) : null}
      <Svg>
        {cloud > 0.01 ? <ellipse cx={1010} cy={530} rx={340} ry={190} fill={rgba(C.violet, 0.06)} stroke={C.violet} strokeWidth={3} strokeDasharray="14 10" opacity={cloud} /> : null}
        {S.on('8.6s') && !S.on('s2') ? <path d={`M${seqP[2][0] - 62},${seqP[2][1] - 82} V${seqP[2][1] - 96} H${seqP[3][0] + 62} V${seqP[3][1] - 82}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('8.6s', 8) * (1 - S.lin('s2', 8))} /> : null}
        {S.on('19.0s') ? <rect x={590} y={380} width={740} height={120} rx={60} fill="none" stroke={C.teal} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('19.0s', 18)} /> : null}
        {cap > 0.01 ? <rect x={570} y={360} width={1000} height={360} rx={14} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="4 10" opacity={cap} /> : null}
        {frame > 0 ? (
          <g>
            <rect x={530} y={226} width={1100} height={640} rx={18} fill="none" stroke={C.violet} strokeWidth={5} pathLength={1} strokeDasharray={`${frame / 2} 1`} />
            <rect x={530} y={226} width={1100} height={640} rx={18} fill="none" stroke={C.teal} strokeWidth={5} pathLength={1} strokeDasharray={`${frame / 2} 1`} strokeDashoffset={-0.5} />
          </g>
        ) : null}
      </Svg>
      {cap > 0.01 ? <Abs x={1360} y={680} o={cap}><span style={{...txt(24, 700, C.dim), textDecoration: 'line-through'}}>capacity</span></Abs> : null}
      {/* partners of the Map */}
      {V.map((v, i) => <Chip key={'p' + i} x={mapP[i][0]} y={lerp(440, 600, partners)} v={v * 10} c={C.teal} o={partners} r={50} />)}
      {/* the chips */}
      {V.map((v, i) => <Chip key={i} x={pos[i][0]} y={pos[i][1] - (i === 2 ? lift2 * 44 : 0)} v={v} c={i === 2 && lift2 > 0.5 ? C.gold : C.violet} />)}
      {S.on('13.1s') && !S.on('s3') ? <Chip x={lerp(1560, setP[2][0], dup)} y={lerp(300, setP[2][1], dup)} v={20} o={(1 - S.lin('14.3s', 8)) * (1 - S.lin('s3', 8))} c={C.amber} /> : null}
      {S.on('7.9s') && !S.on('s2') ? <MBox x={560} y={720} o={S.lin('7.9s', 8) * (1 - S.lin('s2', 8))} c={C.gold} s={26} t="s[2] == 20" /> : null}
      {S.on('8.6s') && !S.on('s2') ? <MBox x={900} y={720} o={S.lin('8.6s', 8) * (1 - S.lin('s2', 8))} c={C.gold} s={26} t="s[2..4] == seq![20, 30]" /> : null}
      {S.on('11.6s') && !S.on('s3') ? <Abs x={1380} y={350} o={S.lin('11.6s', 10) * (1 - S.lin('s3', 8))}><span style={txt(26, 700, C.dim)}>no order, no repeats</span></Abs> : null}
      {S.on('14.8s') && !S.on('s3') ? <MBox x={560} y={760} o={S.lin('14.8s', 8) * (1 - S.lin('s3', 8))} c={C.green} s={26} t={<>s.contains(20)  <span style={{color: C.green}}>✓</span></>} /> : null}
      {S.on('19.0s') ? <MBox x={1360} y={420} o={S.lin('19.0s', 10)} c={C.teal} s={24} t="m.dom()" /> : null}
      {S.on('21.7s') ? <MBox x={560} y={760} o={S.lin('21.7s', 10)} c={C.violet} s={26} t={<>len() : <span style={{color: C.violet}}>nat</span>   (not usize)</>} /> : null}
      {S.on('28.3s') ? <Abs x={1100} y={800} w={500} o={S.lin('28.3s', 14)} style={{textAlign: 'right'}}><span style={txt(26, 700, C.text)}>specs and proofs only</span></Abs> : null}
      <Illus x={1560} y={900} t="illustration" at="13.1s" />
    </>
  );
};

// ---------------------------------------------------------------- S10-2
const BX = 840, BW = 240, BY = 560, BH = 64;
/** One band segment: three ticks, mirror-symmetric so tile's mirrored copies look the same. */
const Seg: React.FC<{x: number}> = ({x}) => (
  <div style={{position: 'absolute', left: x, top: 0, width: BW, height: BH, background: '#232a3a', borderTop: `3px dashed ${C.violet}`, borderBottom: `3px dashed ${C.violet}`, boxSizing: 'border-box'}}>
    {[40, 120, 200].map(t => <div key={t} style={{position: 'absolute', left: t - 9, top: BH / 2 - 12, width: 18, height: 18, borderRadius: 9, background: C.violet}} />)}
  </div>
);

/** Animation S10-2: a finite cloud, an infinite band that tiles off both edges, a closure card used as a stamp. */
export const F29: React.FC = () => {
  const S = useS();
  const L: Ln[] = [
    {t: 'Set::range(0, 41).filter(|i: int| i % 10 == 0)', m: 's'},
    {t: 'ISet::new(|i: int| i % 10 == 0)', m: 's'},
    {t: 'Seq::new(5, |i: int| 10 * i)', m: 's', at: '26.1s'},
    {t: 'spec fn adder(x: int) -> spec_fn(int) -> int { |y: int| x + y }', m: 's', at: 's4'},
  ];
  const fxOn = S.on('11.0s') && !S.on('14.6s');
  const spread = S.on('11.0s') ? S.ease('11.0s', 100) : 0; // slows into a hold by "infinite." (15.0 s)
  const half = lerp(BW / 2, 1000, spread);
  const clipL = Math.max(0, 960 - half), clipR = Math.max(0, 1920 - (960 + half));
  const band = S.lin('7.9s', 12);
  const segs: number[] = [];
  for (let k = -4; k <= 4; k++) segs.push(BX + k * BW);
  const ticks: number[] = [];
  for (let k = -12; k <= 14; k++) ticks.push(k);
  const drop1 = S.ease('16.8s', 16), drop2 = S.ease('22.4s', 16);
  // the card
  const lift = S.ease('26.1s', 20);
  const cardX = lerp(100 + 2 + 24 * 1.1 + 12 * 24 * 0.6, 260, lift), cardY = lerp(250 + 12 + 2 * 24 * 1.45, 690, lift);
  const stamps = S.on('33.8s') ? Math.min(5, Math.floor((S.f - S.at('33.8s')) / 6) + 1) : 0;
  const ROW = 840; // stamp row x
  const cardOn = S.on('26.1s') && !S.on('s4');
  const stampX = stamps > 0 && stamps <= 5 && !S.on('34.9s') ? ROW + (stamps - 1) * 120 + 60 - 140 : cardX;
  return (
    <>
      <H color={C.violet}>Finite, infinite, and closures</H>
      <CodeCard x={100} y={250} w={1080} s={24} gut lines={L} hl={[{at: '7.1s', a: 1, b: 1, c: C.violet, until: '7.9s'}, {at: '7.9s', a: 2, b: 2, c: C.violet, until: 's2'}]} />
      {/* the finite cloud */}
      <Svg>
        {S.on('7.1s') ? <ellipse cx={1560} cy={380} rx={230} ry={110} fill={rgba(C.violet, 0.16)} stroke={C.violet} strokeWidth={4} opacity={S.lin('7.1s', 10)} /> : null}
      </Svg>
      {S.on('7.1s') ? <Abs x={1360} y={355} w={400} o={S.lin('7.1s', 10)} style={{textAlign: 'center'}}><span style={mono(28, C.text, 700)}>{'{0, 10, 20, 30, 40'}{drop1 > 0.95 ? <span style={{color: C.amber}}>, 7</span> : null}{'}'}</span></Abs> : null}
      {S.on('7.1s') ? <Abs x={1360} y={505} w={400} o={S.lin('7.1s', 10)} style={{textAlign: 'center'}}><span style={mono(26, C.text, 600)}>Set   len() = <span style={{color: S.on('21.0s') ? C.green : C.text}}>{S.on('21.0s') ? 6 : 5}</span></span></Abs> : null}
      {S.on('16.8s') && drop1 < 0.95 ? <Abs x={1550} y={lerp(160, 360, drop1)}><span style={mono(30, C.amber, 800)}>7</span></Abs> : null}
      {/* the infinite band */}
      {band > 0 ? (
        <div style={{position: 'absolute', left: 0, top: BY, width: 1920, height: BH, opacity: band}}>
          {fxOn ? (
            <Fx w={1920} h={BH} effects={[tile({horizontal: true, vertical: false})]} style={{clipPath: `inset(0 ${clipR}px 0 ${clipL}px)`}}>
              <Seg x={BX} />
            </Fx>
          ) : S.on('14.6s') ? segs.map(x => <Seg key={x} x={x} />) : <Seg x={BX} />}
        </div>
      ) : null}
      {band > 0 ? ticks.map(k => {
        const x = BX + 40 + k * 80;
        const show = k >= 0 && k <= 2 ? 1 : (Math.abs(x - 960) < half ? 1 : 0);
        return show && x > 20 && x < 1900 ? <div key={k} style={{position: 'absolute', left: x - 50, top: BY + BH + 8, width: 100, textAlign: 'center', opacity: band, ...mono(24, k >= 0 && k <= 2 ? C.text : C.dim, 600)}}>{k * 10}</div> : null;
      }) : null}
      {band > 0 ? <Abs x={100} y={BY - 44} o={band}><span style={mono(26, C.violet, 700)}>ISet</span><span style={txt(24, 600, C.dim)}>   {S.on('15.0s') ? 'every multiple of ten: infinite' : 'multiples of ten'}</span></Abs> : null}
      {S.on('22.4s') ? <Abs x={BX + 100} y={lerp(380, BY + 4, drop2)} o={S.lin('22.4s', 6)}><span style={mono(30, C.amber, 800)}>7</span></Abs> : null}
      {S.on('23.4s') ? <Abs x={1420} y={BY + BH + 60} o={S.lin('23.4s', 10)}><span style={mono(26, C.text, 600)}>ISet  len() = <span style={{color: C.amber, fontWeight: 800}}>?</span></span></Abs> : null}
      {/* the closure card */}
      {cardOn ? (
        <div style={{position: 'absolute', left: stampX, top: S.on('33.8s') && !S.on('34.9s') ? 690 + (S.f - S.at('33.8s')) % 6 * 4 : cardY, padding: '8px 16px', borderRadius: 10, background: '#2b2440', border: `3px solid ${C.violet}`, boxShadow: `0 ${lift * 14}px 30px rgba(0,0,0,0.5)`, ...mono(24, C.text, 700)}}>
          |i: int| 10 * i
          {S.on('29.2s') ? <div style={{...mono(22, C.violet, 600), opacity: S.lin('29.2s', 10)}}>spec_fn(int) -&gt; int</div> : null}
        </div>
      ) : null}
      {S.on('26.1s') ? V.map((v, i) => (
        <div key={i} style={{position: 'absolute', left: ROW + i * 120, top: 800, width: 110, height: 70, borderRadius: 8, border: `2px solid ${C.slate}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('26.1s', 12), background: stamps > i ? rgba(C.violet, 0.2) : 'transparent', ...mono(28, C.text, 700)}}>{S.on('34.9s') || stamps > i ? v : ''}</div>
      )) : null}
      {S.on('26.1s') ? <Abs x={ROW + 620} y={816} o={S.lin('26.1s', 12)}><span style={txt(24, 600, C.dim)}>Seq::new(5, …)</span></Abs> : null}
      {/* adder */}
      {S.on('37.8s') ? (
        <>
          <MBox x={100} y={690} o={S.lin('37.8s', 8)} c={C.violet} s={26} t="adder(10)" />
          <div style={{position: 'absolute', left: lerp(150, 330, S.ease('37.8s', 16)), top: 690, padding: '6px 14px', borderRadius: 10, background: '#2b2440', border: `3px solid ${C.violet}`, opacity: S.lin('37.8s', 10), ...mono(24, C.text, 700)}}>|y: int| 10 + y</div>
        </>
      ) : null}
      {S.on('41.8s') ? <MBox x={lerp(760, 610, S.ease('41.8s', 10))} y={760} o={S.lin('41.8s', 6)} c={C.gold} s={26} t="20" /> : null}
      {S.on('42.8s') ? <MBox x={600} y={lerp(690, 900, S.ease('42.8s', 10))} o={S.lin('42.8s', 6)} c={C.green} s={28} t="30" /> : null}
      {S.on('42.8s') ? <Abs x={100} y={906} o={S.lin('42.8s', 10)}><span style={mono(26, C.text, 600)}>adder(10)(20) == 30</span></Abs> : null}
      <Illus x={1560} y={940} t="illustration" at="16.8s" />
      {void cl01}
    </>
  );
};

// ---------------------------------------------------------------- S10-3 (pause)
const EQ_LINES: Ln[] = [
  {t: 'proof fn check_eq(x: Seq<int>, y: Seq<int>)', m: 'p'},
  {t: '    requires x == y,', m: 's'},
  {t: '{ }', m: 'p'},
  {t: '', m: ''},
  {t: 'proof fn test_eq_fail() {', m: 'p'},
  {t: '    let s1: Seq<int> = seq![0, 10, 20, 30, 40];', m: 'p'},
  {t: '    let s2: Seq<int> = seq![0, 10] + seq![20] + seq![30, 40];', m: 'p'},
  {t: '    check_eq(s1, s2);', m: 'p'},
  {t: '}', m: 'p'},
];
const CW = 100;
/** A strip of sequence cells. seams: cell indices before which a glue seam sits. */
const Cells: React.FC<{x: number; y: number; vals: number[]; o?: number; c?: string; offs?: number[]; seams?: number[]; lit?: number}> = ({x, y, vals, o = 1, c = C.violet, offs, seams = [], lit = -1}) =>
  o <= 0.01 ? null : (
    <>
      {vals.map((v, i) => (
        <div key={i} style={{position: 'absolute', left: x + i * CW + (offs ? offs[i] : 0), top: y, width: CW, height: 70, boxSizing: 'border-box', border: `2px solid ${c}`, background: i <= lit ? rgba(C.green, 0.25) : rgba(c, 0.14), opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(28, C.text, 700)}}>{v}</div>
      ))}
      {seams.map(i => <div key={'s' + i} style={{position: 'absolute', left: x + i * CW - 4, top: y - 6, width: 8, height: 82, borderRadius: 3, background: C.gold, opacity: o}} />)}
    </>
  );

/** Animation S10-3: one strip in one piece, one glued from three. */
export const F30: React.FC = () => {
  const S = useS();
  const SX = 1140;
  const glue = S.ease('12.6s', 22);
  const offs = [-120, -120, 0, 120, 120].map(o => o * (1 - glue));
  const up = S.ease('16.5s', 14);
  return (
    <>
      <H color={C.violet}>Your turn: two equal sequences</H>
      <CodeCard x={100} y={250} w={980} s={24} gut lines={EQ_LINES}
        hl={[{at: '4.8s', a: 2, b: 2, c: C.teal, until: 's1'}]}
        marks={[{at: 's3', line: 8, a: 4, b: 20}, {at: '25.9s', line: 2, a: 13, b: 19}]} />
      {S.on('11.1s') ? <Abs x={SX} y={260} o={S.lin('11.1s', 10)}><span style={mono(26, C.violet, 700)}>s1</span></Abs> : null}
      <Cells x={SX} y={300} vals={V} o={S.on('11.1s') ? S.lin('11.1s', 10) : 0} />
      {S.on('12.6s') ? <Abs x={SX} y={lerp(470, 420, up) - 40} o={S.lin('12.6s', 10)}><span style={mono(26, C.violet, 700)}>s2</span></Abs> : null}
      <Cells x={SX} y={lerp(470, 420, up)} vals={V} offs={offs} seams={glue > 0.95 ? [2, 3] : []} o={S.on('12.6s') ? S.lin('12.6s', 10) : 0} />
      {up > 0.5 ? <Abs x={SX} y={520} o={cl01(up * 2 - 1)}><span style={txt(26, 700, C.dim)}>same five elements, same order</span></Abs> : null}
      {S.on('25.9s') ? <MBox x={100 + 2 + 24 * 1.1 + 13 * 24 * 0.6} y={250 + 12 + 2 * 24 * 1.45 + 2} o={S.lin('25.9s', 8)} c={C.red} s={22} fill="#2a1518" t="failed precondition" /> : null}
      <Ask at="s2" out="s3" x={100} y={860} w={1000}>Does the call verify?</Ask>
      <Ring x={1760} y={160} />
      <Illus x={1140} y={620} t="the glue seams: illustration" at="12.6s" />
      <Strip w={980} items={[{at: '22.9s', err: 'precondition not satisfied', src: '    check_eq(s1, s2);', caret: [4, 16], extra: [{t: '  failed precondition:  requires x == y,', c: C.red}]}]} />
    </>
  );
};

// ---------------------------------------------------------------- S10-4
/** Animation S10-4: sleeves hide the recipes, then a zipper compares the strips pair by pair. */
export const F31: React.FC = () => {
  const S = useS();
  const SX = 1160, Y1 = 330, Y2 = 470;
  const sleeveOn = S.on('3.2s') ? S.ease('3.2s', 12) * (1 - S.ease('s2', 16)) : 0;
  const slide = S.on('s2') ? S.ease('s2', 16) : 0;
  const scan = S.on('4.6s') ? S.lin('4.6s', 40) : 0;
  const zip = S.on('19.1s') ? S.lin('19.1s', 60) : 0;
  const lit = S.on('19.1s') ? Math.floor(zip * 5 + 0.0001) - 1 : -1;
  const L: Ln[] = [
    {t: 'proof fn test_eq_fail() {', m: 'p'},
    {t: '    let s1: Seq<int> = seq![0, 10, 20, 30, 40];', m: 'p'},
    {t: '    let s2: Seq<int> = seq![0, 10] + seq![20] + seq![30, 40];', m: 'p'},
    {t: '    assert(s1 =~= s2);', m: 'p', at: 's2', c: C.teal},
    {t: '    check_eq(s1, s2);', m: 'p', c: S.on('21.6s') ? C.green : undefined},
    {t: '}', m: 'p'},
  ];
  const chips = [['assert', '23.6s'], ['ensures', '24.3s'], ['invariant', '25.1s'], ['requires', '30.9s']];
  const rip = S.on('11.1s') ? Math.sin(Math.min(1, S.lin('11.1s', 18)) * Math.PI) : 0;
  return (
    <>
      <H color={C.teal}>Equal, element by element</H>
      <CodeCard x={100} y={250} w={1000} s={24} gut lines={L} />
      <Abs x={SX} y={Y1 - 40}><span style={mono(26, C.violet, 700)}>s1</span></Abs>
      <Abs x={SX} y={Y2 + 78}><span style={mono(26, C.violet, 700)}>s2</span></Abs>
      <Cells x={SX} y={Y1} vals={V} lit={lit} />
      <Cells x={SX} y={Y2} vals={V} seams={[2, 3]} lit={lit} />
      {sleeveOn > 0 ? (
        <>
          <div style={{position: 'absolute', left: SX - 10 + slide * 760, top: Y1 - 6, width: 520, height: 82, borderRadius: 10, background: '#3a3550', border: `2px solid ${C.slate}`, opacity: sleeveOn, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(22, C.text, 600)}}>seq![0, 10, 20, 30, 40]</div>
          <div style={{position: 'absolute', left: SX - 10 + slide * 760, top: Y2 - 6, width: 520, height: 82, borderRadius: 10, background: '#3a3550', border: `2px solid ${C.slate}`, opacity: sleeveOn, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(22, C.text, 600)}}>seq![0, 10] + seq![20] + seq![30, 40]</div>
        </>
      ) : null}
      {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: SX - 20 + scan * 560, top: Y1 - 20, width: 6, height: Y2 - Y1 + 110, background: rgba(C.slate, 0.9), boxShadow: `0 0 18px ${C.slate}`}} /> : null}
      {S.on('6.0s') && !S.on('s1') ? <Abs x={SX} y={Y2 + 120} o={S.lin('6.0s', 8)}><span style={txt(24, 600, C.dim)}>built differently: it doesn't look inside</span></Abs> : null}
      {/* =~= large */}
      {S.on('8.9s') && !S.on('s2') ? (
        <Abs x={SX + 20} y={Y2 + 130} o={S.lin('8.9s', 10) * (1 - S.lin('s2', 8))}>
          <span style={mono(64, C.teal, 800)}>s1 <span style={{display: 'inline-block', transform: `translateY(${-rip * 14}px)`}}>~</span>=<span style={{display: 'inline-block', transform: `translateY(${-rip * 14}px)`}}>~</span> s2</span>
        </Abs>
      ) : null}
      {/* the zipper */}
      {S.on('16.1s') ? (
        <Svg>
          {V.map((_, i) => {
            const closed = i <= lit;
            const x = SX + i * CW + CW / 2;
            return <g key={i}><line x1={x} y1={Y1 + 70} x2={x} y2={closed ? Y2 : Y1 + 96} stroke={closed ? C.green : C.slate} strokeWidth={4} /><line x1={x} y1={Y2} x2={x} y2={closed ? Y1 + 70 : Y2 - 26} stroke={closed ? C.green : C.slate} strokeWidth={4} /></g>;
          })}
          <rect x={(S.on('19.1s') ? SX + zip * 500 : SX) - 14} y={Y1 + 80} width={28} height={50} rx={8} fill={C.gold} opacity={S.lin('16.1s', 8)} />
        </Svg>
      ) : null}
      {S.on('17.9s') && !S.on('s3') ? <MBox x={SX + 540} y={Y1 + 70} o={S.lin('17.9s', 8) * (1 - S.lin('s3', 8))} c={C.green} s={24} t="5 == 5" /> : null}
      {/* keyword chips */}
      {chips.map(([k, at], i) => S.on(at) ? (
        <div key={k} style={{position: 'absolute', left: 1000 + i * 220, top: 760, padding: '8px 16px', borderRadius: 10, background: rgba(i < 3 ? C.violet : C.slate, 0.16), border: `2px solid ${i < 3 ? C.violet : C.slate}`, opacity: S.lin(at, 10), ...mono(26, C.text, 700)}}>
          {k}
          {i < 3 && S.on('28.2s') ? <span style={{position: 'absolute', right: -16, top: -18, width: 34, height: 34, borderRadius: 17, background: C.teal, color: C.bg, textAlign: 'center', lineHeight: '32px', fontSize: 26, opacity: S.lin('28.2s', 8)}}>~</span> : null}
        </div>
      ) : null)}
      {S.on('28.2s') ? <Abs x={1000} y={840} o={S.lin('28.2s', 10)}><span style={mono(26, C.text, 600)}>== <span style={{color: C.dim}}>inside these reads as</span> <span style={{color: C.teal}}>=~=</span></span></Abs> : null}
      {S.on('30.9s') ? <Abs x={1000} y={890} o={S.lin('30.9s', 10)}><span style={txt(24, 600, C.dim)}>a call's requires: say =~= yourself</span></Abs> : null}
      <Illus x={1560} y={250} t="illustration" at="3.2s" />
      <Strip w={1000} items={[{at: '21.6s', ok: 'verified'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S10-5
const INT_LINES: Ln[] = [
  {t: 'pub proof fn lemma_len_intersect<A>(s1: Set<A>, s2: Set<A>)', m: 'p'},
  {t: '    ensures', m: 's'},
  {t: '        s1.intersect(s2).len() <= s1.len(),', m: 's'},
  {t: '    decreases s1.len(),', m: 's'},
  {t: '{', m: 'p'},
  {t: '    if s1.is_empty() {', m: 'p'},
  {t: '        assert(s1.intersect(s2).len() == 0) by {', m: 'p'},
  {t: '            assert(s1.intersect(s2) =~= s1);', m: 'p'},
  {t: '        }', m: 'p'},
  {t: '    } else {', m: 'p'},
  {t: '        let a = s1.choose();', m: 'p'},
  {t: '        lemma_len_intersect(s1.remove(a), s2);', m: 'p'},
  {t: '        assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {', m: 'p'},
  {t: '            assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', m: 'p'},
  {t: '        }', m: 'p'},
  {t: '    }', m: 'p'},
  {t: '}', m: 'p'},
];
const DOTS = [[1290, 400], [1350, 330], [1240, 480], [1400, 470], [1330, 560], [1460, 390], [1480, 520], [1200, 380]];

/** Animation S10-5: tweezers pluck one element at a time until the cloud is empty. */
export const F32: React.FC = () => {
  const S = useS();
  const s = 20, X = 100, Y = 240;
  const t0 = S.at('9.8s'), t1 = S.at('13.7s');
  const n = DOTS.length;
  const per = (t1 - t0) / n;
  const k = S.on('9.8s') ? Math.min(n, Math.floor((S.f - t0) / per) + 1) : 0; // dots plucked so far
  const frac = S.on('9.8s') && k < n ? ((S.f - t0) % per) / per : 1;
  const st = (line: number) => S.on('22.8s') ? <div style={{position: 'absolute', left: X + 2 + s * 1.1 + 12 * s * 0.6, top: Y + 2 + s * 0.5 + (line - 1) * s * 1.45 + s * 0.72, width: (INT_LINES[line - 1] as any).t.trim().length * s * 0.6 * S.ease('22.8s', 10), height: 3, background: C.red}} /> : null;
  return (
    <>
      <H color={C.teal}>Induction over a set</H>
      <CodeCard x={X} y={Y} w={1000} s={s} gut lines={INT_LINES}
        hl={[{at: '9.8s', a: 10, b: 12, c: C.teal, until: 's2'}, {at: '17.5s', a: 8, b: 8, c: C.gold, until: '22.8s'}]}
        marks={[{at: '17.5s', line: 14, a: 12, b: 79, c: C.gold, out: '22.8s'}]} />
      {st(8)}{st(14)}
      <Svg>
        <defs><clipPath id="c1"><ellipse cx={1340} cy={450} rx={200} ry={170} /></clipPath></defs>
        <ellipse cx={1340} cy={450} rx={200} ry={170} fill={rgba(C.violet, 0.1)} stroke={C.violet} strokeWidth={4} />
        <ellipse cx={1600} cy={450} rx={190} ry={160} fill={rgba(C.teal, 0.08)} stroke={C.teal} strokeWidth={4} />
        <ellipse cx={1600} cy={450} rx={190} ry={160} fill={rgba(C.gold, 0.25)} clipPath="url(#c1)" />
        {Array.from({length: k}, (_, i) => {
          const sc = 1 - (i + 1) * 0.1;
          return <ellipse key={i} cx={1330} cy={450} rx={200 * sc} ry={170 * sc} fill="none" stroke={C.violet} strokeWidth={2} strokeDasharray="8 6" opacity={0.7} />;
        })}
        {DOTS.map(([x, y], i) => {
          if (i < k - 1 || (i === k - 1 && frac >= 1)) return null;
          const moving = i === k - 1;
          const dx = moving ? lerp(x, 1150, frac) : x, dy = moving ? lerp(y, 760, frac) : y;
          return <circle key={i} cx={dx} cy={dy} r={14} fill={moving ? C.gold : C.violet} />;
        })}
        {k > 0 && k <= n && !S.on('13.9s') ? (
          <g transform={`translate(${lerp(DOTS[k - 1][0], 1150, frac)} ${lerp(DOTS[k - 1][1], 760, frac)})`}>
            <line x1={-6} y1={-12} x2={-30} y2={-90} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
            <line x1={6} y1={-12} x2={30} y2={-90} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
          </g>
        ) : null}
        {/* two clouds that hold the same dots */}
        {S.on('19.5s') && !S.on('22.8s') ? [1300, 1640].map((cx, j) => (
          <g key={j} opacity={S.lin('19.5s', 10) * (1 - S.lin('22.8s', 8))}>
            <ellipse cx={cx} cy={800} rx={110} ry={70} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={3} />
            {[[-40, -10], [10, 20], [45, -20]].map(([dx, dy], q) => <circle key={q} cx={cx + dx} cy={800 + dy} r={12} fill={C.violet} />)}
          </g>
        )) : null}
      </Svg>
      <Abs x={1180} y={240}><span style={mono(28, C.violet, 700)}>s1</span></Abs>
      <Abs x={1730} y={240}><span style={mono(28, C.teal, 700)}>s2</span></Abs>
      {S.on('6.3s') && !S.on('17.5s') ? <Abs x={1180} y={640} o={S.lin('6.3s', 10) * (1 - S.lin('17.5s', 8))}><span style={mono(28, C.text, 700)}><span style={{color: C.gold}}>s1.intersect(s2)</span>.len() ≤ s1.len()</span></Abs> : null}
      {S.on('9.8s') && !S.on('17.5s') ? <Abs x={1180} y={780} o={S.lin('9.8s', 8) * (1 - S.lin('17.5s', 8))}><span style={mono(26, C.gold, 700)}>a = s1.choose()</span></Abs> : null}
      {S.on('13.7s') && !S.on('17.5s') ? <Abs x={1440} y={780} o={S.lin('13.7s', 8) * (1 - S.lin('17.5s', 8))}><span style={txt(26, 700, C.text)}>… until empty</span></Abs> : null}
      {S.on('19.5s') && !S.on('22.8s') ? <Abs x={1440} y={784} o={S.lin('19.5s', 10) * (1 - S.lin('22.8s', 8))}><span style={mono(32, C.teal, 800)}>=~=</span></Abs> : null}
      <Illus x={1560} y={900} t="for example" at="6.3s" />
      <Strip w={1000} items={[{at: '24.3s', err: 'postcondition not satisfied', src: '        s1.intersect(s2).len() <= s1.len(),', caret: [8, 34], label: 'failed this postcondition'}]} />
    </>
  );
};
