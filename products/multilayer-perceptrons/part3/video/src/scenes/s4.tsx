// Scenes for section 4: Word vectors
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, MONO, FONT, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {D, Lb, Unit, colY, Wires, Panel, Pill, Question, Tile, tileW, SENT, txt, lerp, clamp01, smooth, Sub} from '../motifs';

// ---------------------------------------------------------------- F17 Words as one-hot vectors
const DICT: [string, number?][] = [['a', 1], ['aardvark', 2], ['…'], ['cat', 1490], ['catalogue', 1491], ['catapult', 1492], ['…'], ['dog', 2306], ['…'], ['seventeen', 13550], ['…'], ['zebra', 30000]];
const DY = (i: number) => 320 + i * 54;
const COLS: (number | null)[] = [1, 2, 3, null, 1490, 1491, 1492, null, 2306, null, 13550, null, 30000];
const CX0 = 640, CWD = 76, BRK = 54;
const colX = COLS.reduce<number[]>((a, c, i) => { a.push(i === 0 ? CX0 : a[i - 1] + (COLS[i - 1] === null ? BRK : CWD)); return a; }, []);
const ROWS = [{w: 'cat', n: 1490, y: 330, d: 3}, {w: 'dog', n: 2306, y: 440, d: 7}, {w: 'seventeen', n: 13550, y: 550, d: 9}];
export const F17: React.FC = () => {
  const S = useS();
  const zeros = S.lin('10.40s', 10);
  const one = S.lin('11.52s', 10);
  const over = S.ease('16.08s', 16) * (1 - S.ease('18.64s', 16));
  const flash = S.on('16.08s') && !S.on('18.64s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('16.08s')) / 3) : 0;
  const rowsDim = 1 - 0.55 * S.lin('18.64s', 12);
  const tri = S.lin('18.64s', 14);
  const neigh = S.lin('24.40s', 12);
  const row = (k: number) => {
    const r = ROWS[k];
    const key = k === 0 ? '4.68s' : 's1';
    if (!S.on(key, k === 2 ? 10 : 0)) return null;
    const un = S.ease(key, 30, k === 2 ? 10 : 0);
    const y = k === 1 ? lerp(r.y, ROWS[0].y, over) : r.y;
    const stretch = k === 0 ? S.lin('6.60s', 16) : 1;
    return (
      <g key={k} opacity={rowsDim}>
        <text x={CX0 - 26} y={y + 40} textAnchor="end" fill={k === 0 ? C.text : C.dim} fontFamily={FONT} fontWeight={700} fontSize={30} opacity={k === 1 ? 1 - over : 1}>{r.w}</text>
        {COLS.map((c, i) => {
          const x = colX[i];
          if ((x - CX0) / 1000 > un) return null;
          if (c === null) return <text key={i} x={x + BRK / 2 - 4} y={y + 40} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={30}>⋯</text>;
          const hot = c === r.n;
          const diff = over > 0.5 && (c === 1490 || c === 2306) && k === 1;
          return (
            <g key={i}>
              <rect x={x} y={y} width={CWD - 8} height={58} rx={8} fill={hot && one > 0 ? rgba(C.gold, (k === 0 ? one : 1) * 0.85) : rgba(C.slate, 0.12)} stroke={diff ? C.rose : hot && one > 0 ? C.gold : rgba(C.slate, 0.5)} strokeWidth={diff ? 3 + 4 * flash : 2} />
              <text x={x + (CWD - 8) / 2} y={y + 40} textAnchor="middle" fill={hot && one > 0 ? C.bg : C.dim} fontFamily={MONO} fontWeight={700} fontSize={28} opacity={k === 0 ? zeros : 1}>{hot && one > 0 ? '1' : '0'}</text>
            </g>
          );
        })}
        {k === 0 && stretch > 0 ? <rect x={colX[12] + CWD} y={y + 22} width={(1920 - colX[12] - CWD) * stretch} height={14} fill="url(#fadeR)" /> : null}
      </g>
    );
  };
  const T = {c: [1040, 650], l: [880, 920], r: [1200, 920]};
  return (
    <>
      <H color={C.blue}>Words as one-hot vectors</H>
      {S.on('3.04s') ? (
        <Panel x={100} y={250} w={340} h={740} o={S.lin('3.04s', 12)} title="dictionary" c={C.slate} ts={24}>
          {DICT.map(([w, n], i) => {
            const lit = (w === 'catalogue' || w === 'catapult') ? neigh : 0;
            const hot = ROWS.some(r => r.w === w);
            return (
              <div key={i} style={{position: 'absolute', left: 24, top: DY(i) - 250 + 10, width: 300, display: 'flex', justifyContent: 'space-between', padding: '2px 8px', boxSizing: 'border-box', borderRadius: 8, background: lit ? rgba(C.slate, 0.25 * lit) : undefined}}>
                <span style={txt(28, hot ? 800 : 500, hot ? C.text : lit ? rgba('#ebe7e0', 0.5 + 0.4 * lit) : C.dim)}>{w}</span>
                {n ? <span style={txt(24, 600, C.dim, true)}>{n}</span> : null}
              </div>
            );
          })}
        </Panel>
      ) : null}
      <Illus x={100} y={1000 - 4} t="for example" at="3.04s" />
      <Svg>
        <defs><linearGradient id="fadeR"><stop offset="0%" stopColor={C.slate} stopOpacity={0.5} /><stop offset="100%" stopColor={C.slate} stopOpacity={0} /></linearGradient></defs>
        {/* entry numbers over the cells */}
        {S.on('4.68s') ? COLS.map((c, i) => c === null ? null : <text key={i} x={colX[i] + (CWD - 8) / 2} y={312} textAnchor="middle" fill={c === 1490 ? C.gold : C.dim} fontFamily={MONO} fontSize={22} opacity={S.lin('4.68s', 14)}>{c}</text>) : null}
        {[0, 1, 2].map(k => row(k))}
        {/* links from the dictionary entries */}
        {S.on('4.68s') ? <line x1={440} y1={DY(3) + 20} x2={CX0 - 140} y2={ROWS[0].y + 30} stroke={rgba(C.gold, 0.5)} strokeWidth={2} opacity={rowsDim} /> : null}
        {/* the triangle of equal distances */}
        {tri > 0 ? (
          <g opacity={tri}>
            <path d={`M${T.c} L${T.l} L${T.r} Z`} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={3} />
            {[[T.c, T.l], [T.l, T.r], [T.r, T.c]].map(([a, b], i) => {
              const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
              const off = i === 1 ? [0, 40] : i === 0 ? [-46, 0] : [46, 0];
              return <text key={i} x={mx + off[0]} y={my + off[1] + 10} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>√2</text>;
            })}
            {[T.c, T.l, T.r].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i === 2 ? 12 + 6 * S.lin('21.52s', 10) : 12} fill={i === 2 && S.on('21.52s') ? C.gold : C.blue} />)}
          </g>
        ) : null}
      </Svg>
      <Lb x={1750} y={260} at="6.60s" s={26} w={700} c={C.dim} right>tens of thousands of entries</Lb>
      <Lb x={colX[4] + 34} y={ROWS[0].y + 74} at="17.52s" out="18.64s" s={28} w={800} c={C.rose}>exactly two places</Lb>
      <Lb x={T.c[0]} y={T.c[1] - 56} at="18.64s" s={30} w={700} c={C.text} center>cat</Lb>
      <Lb x={T.l[0] - 24} y={T.l[1] - 18} at="18.64s" s={30} w={700} c={C.text} right>dog</Lb>
      <Lb x={T.r[0] + 24} y={T.r[1] - 18} at="18.64s" s={30} w={700} c={S.on('21.52s') ? C.gold : C.text}>seventeen</Lb>
      <Lb x={470} y={640} at="24.40s" s={28} w={600} c={C.dim} width={360}>neighbours in the list, not in meaning</Lb>
      {S.on('25.76s') ? (
        <div style={{position: 'absolute', left: 1400, top: 720, opacity: S.lin('25.76s', 12)}}>
          <div style={{display: 'flex', gap: 8}}>{['0.21', '−0.73', '0.48', '0.05'].map((v, i) => <div key={i} style={{padding: '8px 12px', borderRadius: 8, background: rgba(C.cyan, 0.15), border: `2px solid ${C.cyan}`, ...txt(26, 700, C.cyan, true)}}>{v}</div>)}</div>
          <div style={{...txt(28, 700, C.cyan), marginTop: 14}}>wanted: close when similar</div>
          <div style={{...txt(22, 600, C.dim), marginTop: 6}}>for example</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F18 Predicting from context
const S18 = 34;
const lineLayout = (words: string[], s: number, center: number, cx: number, gap = 14) => {
  const w = words.map(t => tileW(t, s));
  const xs: number[] = [];
  let x = 0;
  w.forEach((ww, i) => { xs.push(x + ww / 2); x += ww + gap; });
  const shift = cx - xs[center];
  return xs.map(v => v + shift);
};
const PARIS = 2;
const CTX = [0, 1, 3, 4, 5, 6, 7];
// ring positions on the gold rays. The starburst shader measures the angle atan2(y up, x) from −180°;
// ray k spans [−180° + k·360/14, …) and the even rays take the first colour (gold).
const rayAng = (j: number) => -180 + (2 * j + 0.5) * (360 / 14);
const RC = {x: 960, y: 640};
const ringPos = (j: number): [number, number] => {
  const a = rayAng(j) * Math.PI / 180;
  const A = 440, B = 290;
  const r = 1 / Math.sqrt((Math.cos(a) / A) ** 2 + (Math.sin(a) / B) ** 2);
  return [RC.x + r * Math.cos(a), RC.y - r * Math.sin(a)];
};
export const F18: React.FC = () => {
  const S = useS();
  const l0 = lineLayout(SENT, S18, 0, 0);
  const centred = l0.map(v => v - (l0[0] + l0[7]) / 2 + 960);
  const focus = lineLayout(SENT, S18, PARIS, 960);
  const fp = S.ease('9.28s', 24);
  const LY = 360;
  const toBox = S.ease('16.32s', 24);
  const toRing = S.ease('26.80s', 26);
  const pairs = S.lin('31.60s', 12);
  const parisDown = toRing;
  const rays = S.on('28.00s') ? S.lin('28.00s', 12) * (1 - S.lin('31.60s', 14)) : 0;
  const lightAt = (j: number) => S.at('29.20s') + Math.round((S.at('30.48s') - S.at('29.20s')) * j / 6);
  const boxPos = (k: number): [number, number] => [960 - 210 + (k % 4) * 140, 660 + Math.floor(k / 4) * 62];
  const flashK = (w: string) => w === 'protesters' ? S.lin('20.40s', 6) * (1 - S.lin('20.40s', 10, 16)) : w === 'in' ? S.lin('21.60s', 6) * (1 - S.lin('21.60s', 10, 12)) : w === 'clash' ? S.lin('22.16s', 6) * (1 - S.lin('22.16s', 10, 16)) : 0;
  return (
    <>
      <H color={C.gold}>Predicting from context</H>
      <Lb x={960} y={236} at="2.64s" s={34} w={700} c={C.text} center out="16.32s">a word is known by the company it keeps</Lb>
      {/* the fixed gold centre column */}
      {S.on('9.28s') ? <div style={{position: 'absolute', left: 960 - 70, top: LY - 70 + parisDown * (RC.y - LY), width: 140, height: 140, borderRadius: 16, background: rgba(C.gold, 0.07), border: `2px dashed ${rgba(C.gold, 0.45)}`, opacity: S.lin('9.28s', 12) * (1 - toRing)}} /> : null}
      {/* the starburst: fourteen rays from the centre word */}
      {rays > 0 ? (
        <Fx x={RC.x - 500} y={RC.y - 500} w={1000} h={1000} style={{opacity: 0.5 * rays, WebkitMaskImage: 'radial-gradient(circle 430px at 50% 50%, black 30%, transparent 100%)', maskImage: 'radial-gradient(circle 430px at 50% 50%, black 30%, transparent 100%)'}}
          effects={[starburst({rays: 14, colors: ['#ffbf5e', '#16181d'], rotation: 0, smoothness: 0.04, origin: [0.5, 0.5]})]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {/* the averaging box */}
      {S.on('16.32s') ? <div style={{position: 'absolute', left: 960 - 300, top: 620, width: 600, height: 160, borderRadius: 18, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.07), opacity: S.lin('16.32s', 10) * (1 - toRing)}} /> : null}
      {S.on('16.32s') ? <Lb x={960 + 316} y={680} at="16.32s" s={28} w={700} c={C.violet} o={1 - toRing}>average</Lb> : null}
      <Svg><g opacity={1 - toRing}><Arrow x1={960} y1={616} x2={960} y2={LY + 44} at="18.44s" color={C.violet} w={6} /></g></Svg>
      {SENT.map((w, i) => {
        const isP = i === PARIS;
        let x = lerp(centred[i], focus[i], fp), y = LY;
        let s = S18;
        const k = CTX.indexOf(i);
        if (!isP && S.on('16.32s')) {
          const [bx, by] = boxPos(k);
          x = lerp(x, bx, toBox); y = lerp(y, by, toBox); s = lerp(S18, 28, toBox);
          if (S.on('26.80s')) { const [rx, ry] = ringPos(k); x = lerp(bx, rx, toRing); y = lerp(by, ry, toRing); }
        }
        if (isP && S.on('26.80s')) { y = lerp(LY, RC.y, parisDown); }
        const lit = isP ? (S.on('24.24s') ? S.lin('24.24s', 8) * (1 - S.lin('26.80s', 10)) : 0) : (S.on('29.20s') ? clamp01((S.f - lightAt(k)) / 5) * (1 - pairs) : flashK(w));
        const kind = S.on('9.28s') ? (isP ? 'ctr' : 'ctx') : 'plain';
        if (!S.on('4.84s', i * 2)) return null;
        const label = !isP && pairs > 0.5 ? `(Paris, ${w})` : w;
        return <Tile key={i} x={x} y={y} w={label} kind={kind as any} s={!isP && pairs > 0.5 ? 26 : s} lit={lit} o={S.lin('4.84s', 8, i * 2)} />;
      })}
      {/* braces under the context */}
      {S.on('13.04s') ? (
        <Svg><g opacity={S.lin('13.04s', 10) * (1 - S.lin('16.32s', 8))}>
          {[[focus[0], focus[1]], [focus[3], focus[7]]].map(([a, b], i) => {
            const x1 = a - tileW(SENT[i ? 3 : 0], S18) / 2, x2 = b + tileW(SENT[i ? 7 : 1], S18) / 2, y = LY + 44;
            return <path key={i} d={`M${x1},${y} q0,16 16,16 H${(x1 + x2) / 2 - 14} q14,0 14,14 q0,-14 14,-14 H${x2 - 16} q16,0 16,-16`} fill="none" stroke={C.slate} strokeWidth={3} />;
          })}
        </g></Svg>
      ) : null}
      <Lb x={(focus[0] + focus[1]) / 2} y={LY + 84} at="13.04s" out="16.32s" s={26} w={700} c={C.slate} center>context</Lb>
      <Lb x={(focus[3] + focus[7]) / 2} y={LY + 84} at="13.04s" out="16.32s" s={26} w={700} c={C.slate} center>context</Lb>
      <Lb x={110} y={500} at="s1" out="s2" s={32} w={800} c={C.violet}>continuous bag of words</Lb>
      <Lb x={110} y={548} at="s1" out="s2" s={26} w={600} c={C.dim} width={420}>average the context, predict the centre word</Lb>
      <Lb x={110} y={300} at="s2" s={32} w={800} c={C.gold}>skip-gram</Lb>
      <Lb x={110} y={348} at="s2" s={26} w={600} c={C.dim} width={330}>from the centre word, predict each context word</Lb>
      <Lb x={1540} y={850} at="34.88s" s={30} w={700} c={C.green} width={340}>one training example each</Lb>
      <Illus x={1580} y={196} t="illustration" at="9.28s" />
    </>
  );
};

// ---------------------------------------------------------------- F19 Pause: how many pairs?
export const F19: React.FC = () => {
  const S = useS();
  const s = 30;
  const from = lineLayout(SENT, s, PARIS, 960);
  const to = lineLayout(SENT, s, 7, 1300);
  const sl = S.ease('1.60s', 24);
  const LY = 330;
  const q = S.on('5.84s') ? S.lin('5.84s', 10) : 0;
  const page = S.ease('s1', 16, 10);
  const lines = [['protesters', '17.87s'], ['in', '19.87s'], ['Paris', '21.59s'], ['clash', '22.43s'], ['with', '22.43s'], ['French', '22.43s'], ['the', '24.79s']];
  const n = lines.filter(([, k]) => S.on(k)).length;
  const x0 = to[0] - tileW(SENT[0], s) / 2, x1 = to[7] + tileW(SENT[7], s) / 2;
  return (
    <>
      <H color={C.gold}>Pause: how many pairs?</H>
      <div style={{position: 'absolute', left: 1300 - 80, top: LY - 56, width: 160, height: 112, borderRadius: 16, background: rgba(C.gold, 0.08), border: `2px dashed ${rgba(C.gold, 0.45)}`, opacity: sl}} />
      {SENT.map((w, i) => <Tile key={i} x={lerp(from[i], to[i], sl)} y={LY} w={w} s={s} kind={i === 7 ? (sl > 0.5 ? 'ctr' : 'ctx') : i === PARIS ? (sl > 0.5 ? 'ctx' : 'ctr') : 'ctx'} />)}
      <Svg>
        {S.on('3.44s') ? <path d={`M${x0},${LY + 46} v16 H${x1} v-16`} fill="none" stroke={C.slate} strokeWidth={3} opacity={S.lin('3.44s', 10)} /> : null}
      </Svg>
      <Lb x={(x0 + x1) / 2} y={LY + 74} at="3.44s" s={26} w={700} c={C.slate} center>the window: the whole sentence</Lb>
      {q > 0 ? <Question x={120} y={520} w={700} o={q}>How many skip-gram training pairs?</Question> : null}
      <Ring x={1760} y={160} />
      <Lb x={470} y={720} at="12.59s" s={140} w={800} c={C.green} center mono>7</Lb>
      <Lb x={470} y={900} at="12.59s" s={28} w={700} c={C.green} center>one for each other word</Lb>
      {page > 0 ? (
        <div style={{position: 'absolute', left: 1000, top: 470, width: 460, height: 520, transformOrigin: 'top center', transform: `scaleY(${page})`, borderRadius: 10, background: '#ece6d8', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 28, top: 16, ...txt(34, 800, '#2b2a28')}}>police</div>
          <div style={{position: 'absolute', right: 28, top: 22, ...txt(26, 700, '#6b6455', true)}}>{n > 0 ? `${n}` : ''}</div>
          <div style={{position: 'absolute', left: 28, right: 28, top: 66, height: 2, background: '#b8ae98'}} />
          {lines.map(([w, k], i) => S.on(k) ? (
            <div key={i} style={{position: 'absolute', left: 28, top: 82 + i * 60, opacity: S.lin(k, 8, i >= 3 && i <= 5 ? (i - 3) * 3 : 0), display: 'flex', gap: 18, ...txt(30, 600, '#2b2a28')}}>
              <span style={{fontFamily: MONO, color: '#8a8170', width: 30}}>{i + 1}</span><span>police · <b>{w}</b></span>
            </div>
          ) : null)}
        </div>
      ) : null}
      <Illus x={1000} y={1000 - 4} t="illustration: index page" at="s1" />
    </>
  );
};

// ---------------------------------------------------------------- F20 The word network
const NROWS = 16, GOLD = 5, RH = 26, NY0 = 262;
const rowY = (i: number) => NY0 + i * RH + (i >= 9 ? 18 : 0);
const HX20 = 640, OX20 = 1000, TX = 270, TCW = 50;
const HU = colY(5, 470, 50);
export const F20: React.FC = () => {
  const S = useS();
  const inO = S.lin('2.48s', 12), hidO = S.lin('6.48s', 12), lin = S.lin('7.76s', 10), outO = S.lin('10.96s', 12);
  const tab = S.lin('s1', 14);
  const pull = S.ease('17.20s', 24);
  const land = S.ease('20.64s', 20);
  const col = (x: number, c: string, o: number, gold?: boolean) => (
    <g opacity={o}>
      {Array.from({length: NROWS}, (_, i) => <rect key={i} x={x} y={rowY(i)} width={44} height={RH - 4} rx={4} fill={gold && i === GOLD ? C.gold : rgba(c, 0.2)} stroke={gold && i === GOLD ? C.gold : rgba(c, 0.7)} strokeWidth={1.5} />)}
      <text x={x + 22} y={rowY(9) - 2} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>⋯</text>
    </g>
  );
  const probs = [0.05, 0.12, 0.03, 0.4, 0.08, 0.02, 0.06, 0.1, 0.03, 0.01, 0.04, 0.02, 0.01, 0.01, 0.01, 0.01];
  // the pulled row: from the table, out, then turned upright into the hidden column
  const rx = lerp(TX, 420, pull), ry = rowY(GOLD);
  const fx = lerp(rx, HX20 - 175, land), fy = lerp(ry, 470 - 11, land);
  const rot = 90 * land;
  return (
    <>
      <H color={C.violet}>The word network</H>
      <Svg>
        {inO > 0 && hidO > 0 ? <Wires a={[[194, rowY(GOLD) + 11]]} b={HU.map(y => [HX20, y] as [number, number])} c={C.violet} o={0.35 * hidO * (1 - tab)} /> : null}
        {hidO > 0 && outO > 0 ? <Wires a={HU.map(y => [HX20, y] as [number, number])} b={[3, 7, 12].map(i => [OX20, rowY(i) + 11] as [number, number])} c={C.violet} o={0.3 * outO} /> : null}
        {col(150, C.blue, inO, true)}
        {HU.map((y, i) => <Unit key={i} x={HX20} y={y} r={20} c={C.cyan} glyph={lin > 0.5 ? 'lin' : undefined} o={hidO} />)}
        {col(OX20, C.violet, outO)}
        {outO > 0 ? probs.map((p, i) => <rect key={i} x={OX20 + 54} y={rowY(i) + 4} width={300 * p * outO} height={RH - 12} rx={3} fill={rgba(C.violet, 0.75)} />) : null}
        {/* the sigmoid, struck through */}
        {S.on('8.72s') ? <g opacity={S.lin('8.72s', 10)}><Unit x={HX20 + 90} y={290} r={20} c={C.dim} glyph="sig" /><line x1={HX20 + 62} y1={318} x2={HX20 + 118} y2={262} stroke={C.rose} strokeWidth={5} strokeLinecap="round" /></g> : null}
        {/* the first-layer weights as a table: one row per word */}
        {tab > 0 ? (
          <g opacity={tab}>
            {Array.from({length: NROWS}, (_, i) => Array.from({length: 5}, (_, j) => (
              <rect key={i + '_' + j} x={TX + j * TCW} y={rowY(i)} width={TCW - 4} height={RH - 4} rx={3} fill={rgba(C.violet, i === GOLD ? 0.1 : 0.22)} stroke={i === GOLD ? C.gold : rgba(C.violet, 0.5)} strokeWidth={i === GOLD ? 2 : 1} opacity={i === GOLD && pull > 0 ? 0.35 : 1} />
            )))}
            <text x={TX + 2.5 * TCW} y={rowY(9) - 2} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>⋯</text>
          </g>
        ) : null}
        {S.on('17.20s') ? (
          <g transform={`translate(${fx + 125},${fy + 11}) rotate(${rot}) translate(${-125},${-11})`}>
            {Array.from({length: 5}, (_, j) => <rect key={j} x={j * TCW} y={0} width={TCW - 4} height={RH - 4} rx={3} fill={rgba(C.gold, 0.55)} stroke={C.gold} strokeWidth={2} />)}
          </g>
        ) : null}
      </Svg>
      <Lb x={172} y={rowY(NROWS - 1) + 34} at="2.48s" s={26} w={700} c={C.blue} center>d entries</Lb>
      <Lb x={210} y={rowY(GOLD) - 4} at="2.48s" s={24} w={700} c={C.gold} o={1 - tab}>one-hot</Lb>
      <Lb x={HX20} y={HU[4] + 40} at="6.48s" s={26} w={700} c={C.cyan} center>a few hundred</Lb>
      <Lb x={HX20 + 40} y={318} at="8.72s" s={26} w={700} c={C.rose}>linear: no sigmoid</Lb>
      <Lb x={OX20 + 22} y={rowY(NROWS - 1) + 34} at="10.96s" s={26} w={700} c={C.violet} center>softmax over all d words</Lb>
      <Lb x={TX + 125} y={232} at="s1" s={24} w={700} c={C.violet} center>first-layer weights: d × H</Lb>
      <Lb x={1420} y={330} at="20.64s" s={32} w={700} c={C.gold} width={400}>the hidden values are this row: the word's vector</Lb>
      {/* the tricks */}
      {S.on('s2') ? [0, 1, 2].map(i => <Panel key={i} x={110 + i * 585} y={760} w={545} h={240} o={S.lin('s2', 12, i * 4)} title={['frequent words', 'nearer words', 'negative sampling'][i]} c={C.slate} ts={26} />) : null}
      {S.on('24.24s') ? (() => {
        const ws = ['in', 'Paris', 'clash', 'with', 'the'];
        const l = lineLayout(ws, 24, 0, 0, 8);
        const xs = l.map(v => v - (l[0] + l[4]) / 2 + 110 + 272);
        const blink = S.on('26.48s') ? 1 - Math.sin(Math.PI * S.lin('26.48s', 30)) * 0.9 : 1;
        return ws.map((w, i) => <Tile key={i} x={xs[i]} y={860} w={w} s={24} kind={i === 1 ? 'ctr' : 'ctx'} o={S.lin('24.24s', 10) * (i === 4 ? blink : 1)} />);
      })() : null}
      <Lb x={130} y={920} at="26.48s" s={26} w={600} c={C.text}><b>the</b> is skipped some of the time</Lb>
      {S.on('28.16s') ? (() => {
        const ws = ['protesters', 'in', 'Paris', 'clash', 'with'];
        const l = lineLayout(ws, 24, 0, 0, 8);
        const xs = l.map(v => v - (l[0] + l[4]) / 2 + 695 + 272);
        const g = S.ease('28.16s', 18);
        const hgt = [1, 2, 0, 2, 1];
        return ws.map((w, i) => <Tile key={i} x={xs[i]} y={880 - (i === 2 ? 0 : hgt[i] * 0 * g)} w={w} s={24} kind={i === 2 ? 'ctr' : 'ctx'} style={i === 2 ? undefined : {paddingTop: 6 + hgt[i] * 12 * g, paddingBottom: 6 + hgt[i] * 12 * g}} />);
      })() : null}
      <Lb x={715} y={940} at="28.16s" s={26} w={600} c={C.text}>sampled more often (illustration)</Lb>
      {S.on('35.52s') ? (
        <div style={{position: 'absolute', left: 1300, top: 810, opacity: S.lin('35.52s', 10)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, ...txt(26, 600, C.text)}}><span style={{fontFamily: MONO}}>Paris · clash</span><span style={{...txt(28, 800, C.green, true)}}>1</span></div>
        </div>
      ) : null}
      {S.on('41.28s') ? (
        <div style={{position: 'absolute', left: 1300, top: 850, opacity: S.lin('41.28s', 8)}}>
          {['banana', 'seven', 'violin'].map((w, i) => <div key={i} style={{display: 'flex', gap: 12, marginTop: 2, ...txt(24, 600, C.dim)}}><span style={{fontFamily: MONO}}>Paris · {w}</span><span style={{...txt(26, 800, C.rose, true)}}>0</span></div>)}
        </div>
      ) : null}
      <Lb x={1590} y={812} at="41.28s" s={24} w={700} c={C.text} width={210}>two-class problems</Lb>
      <Lb x={1590} y={900} at="41.28s" s={24} w={600} c={C.dim} width={210}>k ≈ 5–20 small data, 2–5 large</Lb>
    </>
  );
};

// ---------------------------------------------------------------- F21 Why vectors come out similar
const W2V = D.w2v;
const WP = {x: 360, y: 470, w: 1200, h: 480};
const wx = (v: number) => WP.x + ((v + 1.7) / 3.4) * WP.w, wy = (v: number) => WP.y + WP.h - ((v + 0.65) / 1.35) * WP.h;
export const F21: React.FC = () => {
  const S = useS();
  const L1 = 280, L2 = 350, CCX = 760;
  const match = S.lin('4.96s', 10);
  const push = S.ease('8.88s', 30);
  const pts = S.lin('21.36s', 14);
  // the camera: push in on the language cluster
  const cam = S.ease('27.32s', 70);
  const z = lerp(1, 1.5, cam);
  const lang = [1, 3, 5, 7, 9].map(i => W2V.P[i]);
  const fcx = lang.reduce((a: number, p: number[]) => a + wx(p[0]), 0) / 5, fcy = lang.reduce((a: number, p: number[]) => a + wy(p[1]), 0) / 5;
  const C2 = (x: number, y: number): [number, number] => [lerp(x, 960 + (x - fcx) * z, cam), lerp(y, 690 + (y - fcy) * z, cam)];
  const blur = S.on('27.32s') ? Math.max(0, Math.min(40, 14 * smooth(S.lin('27.32s', 40)))) : 0;
  const sent = (y: number, city: string, lng: string, at: string) => (
    <>
      <Tile x={CCX - 180} y={y} w="people" s={28} kind="plain" lit={match * 0.6} o={S.lin(at, 10)} />
      <Tile x={CCX - 76} y={y} w="in" s={28} kind="plain" lit={match * 0.6} o={S.lin(at, 10)} />
      <Tile x={CCX + 30} y={y} w={city} s={28} kind="ctx" o={S.lin(at, 10)} />
      <Tile x={CCX + 160} y={y} w="speak" s={28} kind="plain" lit={match * 0.6} o={S.lin(at, 10)} />
      <Tile x={CCX + 300} y={y} w={lng} s={28} kind="ctr" o={S.lin(at, 10)} />
    </>
  );
  const ell = (idx: number[], c: string, at: string, pl: number, pr: number) => {
    const ps = idx.map(i => C2(wx(W2V.P[i][0]), wy(W2V.P[i][1])));
    const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]);
    const x0 = Math.min(...xs) - pl * z, x1 = Math.max(...xs) + pr * z, y0 = Math.min(...ys) - 40 * z, y1 = Math.max(...ys) + 40 * z;
    return S.on(at) ? <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={40 * z} fill="none" stroke={c} strokeWidth={3} strokeDasharray="12 10" opacity={S.lin(at, 12)} /> : null;
  };
  const cityIdx = [0, 2, 4, 6, 8], langIdx = [1, 3, 5, 7, 9];
  const lblOff: Record<string, [number, number]> = {Italian: [16, -40], Spanish: [16, 6], French: [16, -14], English: [16, -18], German: [16, -18]};
  return (
    <>
      <H color={C.cyan}>Why vectors come out similar</H>
      <div style={{opacity: 1 - cam}}>
        {sent(L1, 'Paris', 'French', '0.0s')}
        {sent(L2, 'London', 'English', '0.0s')}
        <Svg>
          {S.on('8.88s') ? [0, 1].map(i => <circle key={i} cx={i ? lerp(1760, 1580, push) : lerp(1360, 1530, push)} cy={315} r={14} fill={C.cyan} opacity={S.lin('8.88s', 10)} />) : null}
        </Svg>
        <Lb x={lerp(1360, 1500, push)} y={340} at="8.88s" s={24} w={700} c={C.blue} right>Paris</Lb>
        <Lb x={lerp(1760, 1610, push)} y={340} at="8.88s" s={24} w={700} c={C.blue}>London</Lb>
        <Lb x={1560} y={250} at="8.88s" s={22} w={600} c={C.dim} center>illustration</Lb>
        <Lb x={960} y={404} at="12.32s" s={26} w={600} c={C.dim} center>400 made-up sentences · 50 words · skip-gram, window 3 · 8 hidden units · one simulation</Lb>
      </div>
      {/* the map: cities sharp; the language cluster inside the lens-blurred layer */}
      <Svg>
        {pts > 0 ? cityIdx.map(i => { const [x, y] = C2(wx(W2V.P[i][0]), wy(W2V.P[i][1])); return <circle key={i} cx={x} cy={y} r={11 * z} fill={C.blue} opacity={pts} />; }) : null}
        {ell(cityIdx, C.blue, '23.36s', 150, 150)}
        {ell(langIdx, C.gold, '25.28s', 40, 190)}
      </Svg>
      {pts > 0 ? cityIdx.map(i => { const [x, y] = C2(wx(W2V.P[i][0]), wy(W2V.P[i][1])); const r = W2V.words[i] === 'Madrid'; return <div key={i} style={{position: 'absolute', left: r ? x + 18 * z : x - 18 * z, top: y - 18 * z, transform: r ? undefined : 'translateX(-100%)', whiteSpace: 'nowrap', opacity: pts, ...txt(28 * z, 700, C.blue)}}>{W2V.words[i]}</div>; }) : null}
      {pts > 0 ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={blur > 0.05 ? [lensBlur({radius: blur, samples: 128})] : []}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {langIdx.map(i => { const [x, y] = C2(wx(W2V.P[i][0]), wy(W2V.P[i][1])); return <circle key={i} cx={x} cy={y} r={11 * z} fill={C.gold} opacity={pts} />; })}
          </svg>
          {langIdx.map(i => { const w = W2V.words[i]; const [x, y] = C2(wx(W2V.P[i][0]), wy(W2V.P[i][1])); const o = lblOff[w]; return <div key={i} style={{position: 'absolute', left: x + o[0] * z, top: y + o[1] * z, opacity: pts, whiteSpace: 'nowrap', ...txt(28 * z, 700, C.gold)}}>{w}</div>; })}
        </Fx>
      ) : null}
      <Lb x={wx(-1.3)} y={898} at="23.36s" s={28} w={700} c={C.blue} center o={1 - cam}>cities</Lb>
      <Lb x={wx(1.3)} y={950} at="25.28s" s={28} w={700} c={C.gold} center o={1 - cam}>language words</Lb>
      {S.on('30.08s') ? <div style={{position: 'absolute', left: 960, top: 222, transform: 'translateX(-50%)', opacity: S.lin('30.08s', 10), padding: '10px 26px', borderRadius: 14, background: rgba(C.bg, 0.85), border: `2px solid ${C.line}`, whiteSpace: 'nowrap', ...txt(40, 800, C.text)}}>finer structure needs far more text</div> : null}
      <Illus x={WP.x} y={WP.y + WP.h + 16} t="one simulation" at="21.36s" />
    </>
  );
};

// ---------------------------------------------------------------- F22 Directions mean relations
const O22: [number, number] = [260, 900];
const PT22: Record<string, [number, number]> = {Paris: [560, 740], French: [960, 560], London: [680, 830], English: [1100, 636], Rome: [470, 610], Italian: [865, 432], Berlin: [800, 470], German: [1190, 300]};
export const F22: React.FC = () => {
  const S = useS();
  const P = PT22;
  const a2: [number, number] = [P.French[0] - (P.Paris[0] - O22[0]), P.French[1] - (P.Paris[1] - O22[1])];
  const a3: [number, number] = [a2[0] + (P.London[0] - O22[0]), a2[1] + (P.London[1] - O22[1])];
  const arith = 1 - 0.7 * S.lin('s1', 12);
  // the tracing: Paris → French, carried to London, Rome, Berlin
  const tr1 = S.ease('16.68s', 18), tr2 = S.ease('17.36s', 18), tr3 = S.ease('17.36s', 18, 24);
  const base = (k: string): [number, number] => P[k];
  const sx = lerp(lerp(lerp(base('Paris')[0], base('London')[0], tr1), base('Rome')[0], tr2), base('Berlin')[0], tr3);
  const sy = lerp(lerp(lerp(base('Paris')[1], base('London')[1], tr1), base('Rome')[1], tr2), base('Berlin')[1], tr3);
  const vx = P.French[0] - P.Paris[0], vy = P.French[1] - P.Paris[1];
  const more = S.lin('17.36s', 10);
  const pt = (k: string, c: string, at: string, o = 1) => S.on(at) ? <g key={k}><circle cx={P[k][0]} cy={P[k][1]} r={11} fill={c} opacity={S.lin(at, 10) * o} /></g> : null;
  return (
    <>
      <H color={C.gold}>Directions mean relations</H>
      <Illus x={100} y={216} t="illustration: how large corpora behave, not computed" />
      <Lb x={1820} y={240} at="1.36s" s={30} w={700} c={C.dim} right>networks trained on billions of words</Lb>
      <Svg>
        <circle cx={O22[0]} cy={O22[1]} r={6} fill={C.dim} opacity={S.lin('4.08s', 10)} />
        {pt('Paris', C.blue, '4.08s')}{pt('London', C.blue, '4.08s')}{pt('French', C.gold, '4.08s')}{pt('English', C.gold, '4.08s')}
        {pt('Rome', C.blue, '17.36s')}{pt('Italian', C.gold, '17.36s')}{pt('Berlin', C.blue, '17.36s')}{pt('German', C.gold, '17.36s')}
        <g opacity={arith}>
          <Arrow x1={O22[0]} y1={O22[1]} x2={P.French[0]} y2={P.French[1]} at="7.44s" color={C.gold} w={5} />
          <Arrow x1={P.French[0]} y1={P.French[1]} x2={a2[0]} y2={a2[1]} at="8.24s" color={C.blue} w={5} />
          <Arrow x1={a2[0]} y1={a2[1]} x2={a3[0]} y2={a3[1]} at="9.52s" color={C.cyan} w={5} />
          {S.on('12.64s') ? <circle cx={P.English[0]} cy={P.English[1]} r={30} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('12.64s', 10)} /> : null}
        </g>
        {/* the clear sheet with the traced arrow */}
        {S.on('13.88s') ? (
          <g opacity={S.lin('13.88s', 10)} transform={`translate(${sx - P.Paris[0]},${sy - P.Paris[1]})`}>
            <rect x={P.Paris[0] - 40} y={P.French[1] - 34} width={vx + 80} height={-vy + 74} rx={12} fill={rgba('#ffffff', 0.06)} stroke={rgba('#ffffff', 0.5)} strokeWidth={2} />
            <Arrow x1={P.Paris[0]} y1={P.Paris[1]} x2={P.French[0]} y2={P.French[1]} at="13.88s" color={C.text} w={4} dash />
          </g>
        ) : null}
      </Svg>
      {Object.entries(P).map(([k, [x, y]]) => {
        const late = ['Rome', 'Italian', 'Berlin', 'German'].includes(k);
        const isLang = ['French', 'English', 'Italian', 'German'].includes(k);
        return <Lb key={k} x={x + (isLang ? 22 : -20)} y={k === 'Italian' ? y + 8 : y - 18} at={late ? '17.36s' : '4.08s'} s={28} w={700} c={isLang ? C.gold : C.blue} right={!isLang} o={late ? more : 1}>{k}</Lb>;
      })}
      <Lb x={P.English[0] + 40} y={P.English[1] + 18} at="12.64s" s={24} w={700} c={C.green}>nearest</Lb>
      <Lb x={(O22[0] + P.French[0]) / 2 + 30} y={(O22[1] + P.French[1]) / 2 + 30} at="7.44s" s={24} w={600} c={C.gold} o={arith}>French</Lb>
      <Lb x={(P.French[0] + a2[0]) / 2 + 20} y={(P.French[1] + a2[1]) / 2 - 10} at="8.24s" s={24} w={600} c={C.blue} o={arith}>− Paris</Lb>
      <Lb x={(a2[0] + a3[0]) / 2 - 20} y={(a2[1] + a3[1]) / 2 + 14} at="9.52s" s={24} w={600} c={C.cyan} o={arith}>+ London</Lb>
      <Lb x={960} y={948} at="12.64s" s={32} w={600} c={C.text} center mono>vec(French) − vec(Paris) + vec(London) ≈ vec(English)</Lb>
      <Lb x={1440} y={760} at="16.68s" s={30} w={700} c={C.text} width={400}>roughly the same arrow every time</Lb>
      <Lb x={1440} y={860} at="24.48s" s={30} w={700} c={C.green} width={420}>the relation came out of the contexts alone</Lb>
    </>
  );
};
