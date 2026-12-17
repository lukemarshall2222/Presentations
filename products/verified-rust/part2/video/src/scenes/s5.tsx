// Scenes for section 5: Proof by induction
import React from 'react';
import {C, MONO, rgba, useS, H, Svg} from '../kit';
import {CodeCard, Ln} from '../verus';
import {Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, Dots, Gauge, Domino, MBox, colX, lineY} from '../motifs';

export const MONO_LEMMA: Ln[] = [
  {t: 'proof fn triangle_is_monotonic(i: nat, j: nat)', m: 'p'},
  {t: '    ensures', m: 'p'},
  {t: '        i <= j ==> triangle(i) <= triangle(j),', m: 'p'},
  {t: '    decreases j,', m: 'p'},
  {t: '{', m: 'p'},
  {t: '    if j == 0 {', m: 'p'},
  {t: '    } else {', m: 'p'},
  {t: '        triangle_is_monotonic(i, (j - 1) as nat);', m: 'p'},
  {t: '    }', m: 'p'},
  {t: '}', m: 'p'},
];
const triV = (n: number) => (n * (n + 1)) / 2;

/** Animation S5-1: the triangles in a row under a ceiling; i and j markers; the row scrolls past any fuel. */
export const F13: React.FC = () => {
  const S = useS();
  const G = 13, BASE = 740, X0 = 170, SP = 52;
  const xs: number[] = [];
  let x = X0;
  for (let n = 0; n <= 18; n++) { xs.push(x + (n * G) / 2); x += n * G + SP; }
  const scroll = S.on('24.2s') ? (S.f - S.at('24.2s')) * 9 : 0;
  const ceil = S.ease('3.6s', 20);
  const ceilY = lerp(240, BASE - 9 * G * 0.88 - 34, ceil);
  const ceilO = S.lin('3.6s', 8) * (1 - S.lin('24.2s', 14));
  const last = S.lin('7.8s', 10);
  const trace = S.ease('10.6s', 26);
  const tint = S.lin('11.5s', 14) * (1 - S.lin('24.2s', 14));
  // the i and j markers
  const mk = S.on('13.3s');
  const path: [number, number, string | number][] = [[1, 1, '13.3s'], [1, 5, '16.5s'], [3, 7, '20.4s'], [6, 6, '21.6s'], [2, 9, '22.8s']];
  let iP = 1, jP = 1;
  path.forEach(([a, b, k], q) => {
    if (q === 0) { iP = a; jP = b; return; }
    const p = S.ease(k, 16);
    const [pa, pb] = path[q - 1];
    if (S.on(k)) { iP = lerp(pa, a, p); jP = lerp(pb, b, p); }
  });
  const posX = (v: number) => { const f = Math.floor(v), t = v - f; return lerp(xs[f], xs[Math.min(18, f + 1)], t); };
  const topY = (v: number) => BASE - Math.max(0, v - 1) * G * 0.88 - 14;
  const brk = S.lin('18.0s', 10) * (1 - S.lin('24.2s', 10));
  const gIn = S.lin('26.4s', 10);
  return (
    <>
      <H color={C.teal}>Only ever growing</H>
      {S.on('13.3s') ? (
        <Abs x={170} y={250} o={S.lin('13.3s', 10)}>
          <span style={txt(30, 700, C.dim)}>monotonic: </span>
          <span style={mono(34, C.text, 700)}><span style={{color: C.violet}}>i</span> {'<='} <span style={{color: C.teal}}>j</span> {'==>'} triangle(<span style={{color: C.violet}}>i</span>) {'<='} triangle(<span style={{color: C.teal}}>j</span>)</span>
        </Abs>
      ) : null}
      <Svg>
        <g transform={`translate(${-scroll} 0)`}>
          {tint > 0 ? <rect x={X0 - 30} y={ceilY} width={xs[10] + 80 - X0 + 30} height={BASE - ceilY + 20} fill={rgba(C.gold, 0.08 * tint)} /> : null}
          {xs.map((cx, n) => {
            if (n > 10 && !S.on('24.2s')) return null;
            const yTop = BASE - Math.max(0, n - 1) * G * 0.88;
            return (
              <g key={n}>
                {n === 0 ? <circle cx={cx} cy={BASE} r={5} fill="none" stroke={C.dim} strokeWidth={2} /> : <Dots cx={cx} y={yTop} n={n} gap={G} r={5} color={n === 10 && last > 0 ? C.gold : C.violet} o={n === 10 ? 1 : 0.85} />}
                <text x={cx} y={BASE + 50} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={600}>{triV(n)}</text>
                <text x={cx} y={BASE + 84} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{n}</text>
              </g>
            );
          })}
          {trace > 0 ? <path d={'M' + xs.slice(0, 11).map((cx, n) => `${cx},${topY(n) - 6}`).join(' L')} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - trace} opacity={1 - S.lin('24.2s', 10)} /> : null}
          {mk ? (
            <g opacity={S.lin('13.3s', 8)}>
              <path d={`M${posX(iP) - 14},${BASE + 128} l14,-22 l14,22 Z`} fill={C.violet} />
              <text x={posX(iP)} y={BASE + 160} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontSize={28} fontWeight={700}>i</text>
              <path d={`M${posX(jP) - 14},${BASE + 128} l14,-22 l14,22 Z`} fill={C.teal} />
              <text x={posX(jP)} y={BASE + 160} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontSize={28} fontWeight={700}>j</text>
            </g>
          ) : null}
          {brk > 0 ? (
            <g opacity={brk}>
              <line x1={posX(iP)} y1={topY(iP) - 10} x2={posX(jP) + 30} y2={topY(iP) - 10} stroke={C.violet} strokeWidth={2} strokeDasharray="5 5" />
              <line x1={posX(jP) + 30} y1={topY(iP) - 10} x2={posX(jP) + 30} y2={topY(jP) - 10} stroke={C.gold} strokeWidth={3} />
              <text x={posX(jP) + 42} y={(topY(iP) + topY(jP)) / 2 + 2} fill={C.gold} fontFamily={MONO} fontSize={30} fontWeight={700}>≤</text>
            </g>
          ) : null}
        </g>
        {ceilO > 0 ? (
          <g opacity={ceilO}>
            <line x1={120} y1={ceilY} x2={1500} y2={ceilY} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" />
            <text x={1520} y={ceilY + 9} fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={700}>u32::MAX</text>
            <text x={1520} y={ceilY + 40} fill={C.dim} fontFamily="Figtree" fontSize={24} fontWeight={600}>(not to scale)</text>
          </g>
        ) : null}
        {gIn > 0 ? (
          <g opacity={gIn}>
            <rect x={1560} y={810} width={260} height={190} rx={18} fill="#2a2f3a" stroke={C.slate} strokeWidth={3} />
            <Gauge cx={1690} cy={935} r={80} v={12} label="fuel: maxed" top={12} />
          </g>
        ) : null}
      </Svg>
      {S.on('24.2s') ? <Abs x={170} y={940} o={S.lin('24.2s', 10)}><span style={txt(30, 700, C.text)}>every i and j: infinitely many</span></Abs> : null}
      <Illus x={170} y={340} t="markers: illustration" at="13.3s" />
    </>
  );
};

/** Animation S5-2: the lemma; a row of dominoes linked by threads falls, or stops when the call goes. */
export const F14: React.FC = () => {
  const S = useS();
  const N = 10, DX0 = 960, BY = 600;
  const stand = S.ease('9.8s', 16);
  const apart = S.ease('29.0s', 14) * (1 - S.ease('34.6s', 14));
  const sp = lerp(78, 104, apart);
  const dx = (k: number) => DX0 + k * sp;
  const threads = S.on('20.0s') && (!S.on('29.0s') || S.on('34.6s'));
  const fallAt = S.on('34.6s') ? S.at('34.6s') + 14 : S.on('29.0s') ? S.at('29.0s') + 18 : S.at('27.6s');
  const chain = !S.on('29.0s') || S.on('34.6s');
  const angle = (k: number) => {
    if (!S.on('27.6s')) return 0;
    if (S.on('29.0s') && !S.on('29.0s', 16) ) return 0;
    if (!chain && k > 0) return 0;
    return 62 * S.ease(fallAt + k * 4, 8);
  };
  return (
    <>
      <H color={C.teal}>Induction is recursion</H>
      <CodeCard x={100} y={260} w={800} s={25} gut lines={MONO_LEMMA.map((l, i) => (i === 7 ? {...(l as object), dim: '29.0s'} as Ln : l))}
        hl={[{at: '3.9s', a: 8, b: 8, c: C.teal, until: '6.0s'}, {at: '14.2s', a: 6, b: 7, c: C.green, until: '18.5s'}, {at: '20.0s', a: 8, b: 8, c: C.teal, until: '29.0s'}]}
        marks={[{at: '29.0s', out: '34.6s', line: 8, a: 8, b: 49, c: C.red}, {at: '17.4s', out: '18.5s', line: 6, a: 14, b: 15, c: C.green}]} />
      {S.on('29.0s') && !S.on('34.6s') ? <div style={{position: 'absolute', left: colX(100, 25, 8), top: lineY(260, 25, 8) + 18, width: 41 * 15, height: 3, background: C.red}} /> : null}
      <Svg>
        {S.on('s1') ? Array.from({length: N}, (_, k) => (
          <g key={k} transform={`translate(0 ${(1 - stand) * 20})`} opacity={stand}>
            <Domino x={dx(k)} y={BY} ang={angle(k)} lit={k === 0 ? S.lin('14.2s', 8) : 0} label={`${k}`} />
            {threads && k > 0 ? <path d={`M${dx(k) + 13},${BY - 118} Q${(dx(k) + dx(k - 1)) / 2 + 13},${BY - 170} ${dx(k - 1) + 16},${BY - 120}`} fill="none" stroke={C.teal} strokeWidth={3} opacity={S.lin(S.on('34.6s') ? '34.6s' : '20.0s', 8, k * 2)} /> : null}
          </g>
        )) : null}
        {S.on('s1') ? <text x={dx(N - 1) + 60} y={BY - 40} fill={C.dim} fontFamily={MONO} fontSize={32} opacity={stand}>…</text> : null}
        {S.on('24.8s') && !S.on('27.6s') ? (
          <g opacity={S.lin('24.8s', 8)}>
            <text x={dx(4) + 13} y={BY - 190} textAnchor="middle" fill={C.gold} fontFamily="Figtree" fontSize={26} fontWeight={700}>hypothesis</text>
            <line x1={dx(4) + 13} y1={BY - 180} x2={dx(4) + 13} y2={BY - 124} stroke={C.gold} strokeWidth={3} />
            <text x={dx(5) + 13} y={BY + 72} textAnchor="middle" fill={C.text} fontFamily="Figtree" fontSize={24} fontWeight={700}>current</text>
          </g>
        ) : null}
      </Svg>
      {S.on('s1') ? <Abs x={DX0} y={BY + 110} o={stand}><span style={txt(26, 600, C.dim)}>one domino for each <span style={{fontFamily: MONO, color: C.teal}}>j</span></span></Abs> : null}
      <Illus x={DX0} y={BY + 170} t="dominoes: illustration" at="s1" />
      <Strip w={1080} items={[
        {at: '31.8s', until: '34.6s', err: 'postcondition not satisfied', src: '        i <= j ==> triangle(i) <= triangle(j),', caret: [8, 37], label: 'failed this postcondition', results: [2, 1]},
        {at: '35.8s', ok: 'verified'},
      ]} />
    </>
  );
};

/** Animation S5-3: the snake that bites its tail, cut open; the lemma's fact stacks onto the precondition. */
export const F15: React.FC = () => {
  const S = useS();
  const p1 = 1 - S.lin('s2', 12);
  const s = 26, CX = 100, CY = 270;
  const curl = S.ease('3.7s', 24), cut = S.ease('6.8s', 14);
  const callY = lineY(CY, s, 5) + 18, headY = lineY(CY, s, 1) + 18;
  const ex = colX(CX, s, 25), right = CX + 640;
  const loop = `M${ex},${callY} C${right + 80},${callY} ${right + 120},${headY} ${right + 40},${headY - 60} S${colX(CX, s, 18)},${CY - 40} ${colX(CX, s, 18)},${headY - 16}`;
  const fact = S.ease('17.9s', 14), stack = S.ease('22.3s', 18);
  const moved = S.ease('27.4s', 18), ghost = S.lin('31.0s', 12);
  const body: Ln[] = [
    {t: 'if idx < n {', m: 'e'}, {t: '    let idx = idx + 1;', m: 'e'},
    {t: '    assert(*sum + idx <= u32::MAX) by {', m: 'p', at: '15.2s'}, {t: '        triangle_is_monotonic(idx as nat, n as nat);', m: 'p', at: '15.2s'}, {t: '    }', m: 'p', at: '15.2s'},
    {t: '    *sum = *sum + idx;', m: 'e'}, {t: '    tail_triangle(n, idx, sum);', m: 'e'}, {t: '}', m: 'e'},
  ];
  const BY = 300;
  const chainY = 720;
  return (
    <>
      <H color={C.teal}>No circular proofs; tail_triangle fixed</H>
      {p1 > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: p1}}>
          <CodeCard x={CX} y={CY} w={640} s={s} at="s1" gut lines={[
            {t: 'proof fn circular_reasoning()', m: 'p'}, {t: '    ensures', m: 'p'}, {t: '        false,', m: 'p'}, {t: '{', m: 'p'}, {t: '    circular_reasoning();', m: 'p'}, {t: '}', m: 'p'},
          ]} hl={[{at: '5.3s', a: 3, b: 3, c: C.gold}]} />
          <Svg>
            {curl > 0 ? (
              <g>
                <path d={loop} fill="none" stroke={C.teal} strokeWidth={5} pathLength={1} strokeDasharray={cut > 0 ? `${0.46 - 0.08 * cut} ${0.08 + 0.16 * cut} 1 0` : '1 1'} strokeDashoffset={cut > 0 ? 0 : 1 - curl} strokeLinecap="round" />
                {curl > 0.95 && cut < 0.5 ? <circle cx={colX(CX, s, 18)} cy={headY - 16} r={8} fill={C.teal} /> : null}
              </g>
            ) : null}
            {cut > 0 ? <text x={right + 130} y={headY + 40} fill={C.red} fontFamily={MONO} fontSize={44} fontWeight={700} opacity={cut}>✂</text> : null}
          </Svg>
          {S.on('6.8s') ? (
            <Abs x={CX} y={560} w={1100} o={S.lin('6.8s', 10)} style={{boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, padding: '12px 18px'}}>
              <div style={mono(24, C.text, 700)}><span style={{color: C.red}}>error</span>: recursive function must have a `decreases` clause</div>
              <div style={mono(24, '#c9ced8', 500)}><span style={{color: C.blue}}>{'   | '}</span>proof fn circular_reasoning()</div>
              <div style={mono(24, C.red, 700)}><span style={{color: C.blue}}>{'   | '}</span>{'      ' + '^'.repeat(23)}</div>
            </Abs>
          ) : null}
          {S.on('12.0s') ? (
            <>
              <Svg>
                <g opacity={S.lin('12.0s', 10)}>
                  <rect x={1230} y={470} width={14} height={90} fill={C.slate} />
                  {[0, 1, 2, 3, 4].map(k => <Domino key={k} x={1260 + k * 60} y={560} h={80} w={20} label={`${k}`} />)}
                </g>
              </Svg>
              <Abs x={1180} y={620} o={S.lin('12.0s', 10)}><span style={txt(24, 600, C.dim)}>the measure stops the row at 0</span></Abs>
            </>
          ) : null}
        </div>
      ) : null}
      {S.on('s2') ? (
        <>
          <CodeCard x={100} y={BY} w={880} s={s} at="s2" gut lines={body}
            marks={[{at: 's2', out: '24.7s', line: 6, a: 11, b: 21}]} hl={[{at: '15.2s', a: 3, b: 5, c: C.teal, until: '21.4s'}]} />
          <MBox x={1060} y={BY + 10} o={S.lin('s2', 10) * (1 - stack)} c={C.violet} s={28} t="triangle(n) <= u32::MAX" />
          {S.on('s2') && stack < 1 ? <Abs x={1060} y={BY - 30} o={S.lin('s2', 10) * (1 - stack)}><span style={txt(24, 700, C.violet)}>requires</span></Abs> : null}
          {fact > 0 ? (
            <MBox x={lerp(lerp(colX(100, s, 8), 1060, fact), 100 + 14 * 16.8, stack)} y={lerp(lerp(lineY(BY, s, 4), BY + 150, fact), chainY, stack)} c={C.teal} s={28} t="triangle(idx) <= triangle(n)" o={fact} />
          ) : null}
          {stack > 0 ? (
            <>
              <MBox x={lerp(1060, 100 + 44 * 16.8, stack)} y={lerp(BY + 10, chainY, stack)} c={C.violet} s={28} t="<= u32::MAX" />
              <Abs x={100} y={chainY + 8} o={S.lin('22.3s', 10, 12)}><span style={mono(28, C.gold, 700)}>*sum + idx ==</span></Abs>
              <Abs x={100} y={chainY + 70} o={S.lin('22.3s', 10, 14)}><span style={txt(26, 600, C.dim)}>lemma's fact, then the precondition: the addition fits</span></Abs>
            </>
          ) : null}
          {S.on('27.4s') ? (
            <Abs x={lerp(colX(100, s, 8), 1060, moved)} y={lerp(lineY(BY, s, 4), 870, moved)} o={S.lin('27.4s', 6)} style={{padding: '10px 18px', borderRadius: 12, border: `3px ${ghost > 0.5 ? 'dashed' : 'solid'} ${C.teal}`, background: rgba(C.teal, 0.16 * (1 - ghost))}}>
              <span style={{...mono(26, C.teal, 700), opacity: 1 - 0.5 * ghost}}>proof fn triangle_is_monotonic</span>
              {ghost > 0 ? <div style={{...txt(24, 600, C.dim), opacity: ghost}}>ghost: gone at run time</div> : null}
            </Abs>
          ) : null}
        </>
      ) : null}
      <Illus x={1400} y={150} t="snake, fact chain: illustration" at="3.7s" />
      <Strip w={880} items={[{at: '25.6s', results: [4, 0]}]} />
    </>
  );
};
void cl01;
