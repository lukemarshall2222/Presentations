// Chapters 9 to 12: learning from the outcome; where the ideas came from; more than an algorithm; close.
import React from 'react';
import {interpolate} from 'remotion';
import {Trail} from '@remotion/motion-blur';
import {regionBlur} from '@remotion/effects/region-blur';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS, CL} from '../kit';
import {Gantt} from '../lib';
import {P, Illus, Lbl, lerp, rnd, KindMap, KIND_X, Portrait, LOOKS, HandA, A_HANDS, CodePanel, DialBoard, DIALS, Fx, ck, xx} from './_shared';
import {AGRID} from './a';

// ---------------------------------------------------------------- S0901 Policies, not single actions
const MOVES = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Nc3', 'Nxe4', 'O-O', '…'];
export const S0901: React.FC = () => {
  const S = useS();
  const sq = 60, bx = 200, by = 270;
  const shown = S.on('replay') ? Math.min(MOVES.length, 1 + Math.floor((S.f - S.at('replay')) / 4)) : 1;
  const won = S.on('replay', MOVES.length * 4 + 6);
  const back = interpolate(S.f, [S.at('replay', MOVES.length * 4 + 14), S.at('replay', MOVES.length * 4 + 44)], [0, 1], CL);
  const tickRow = Math.round((1 - back) * (MOVES.length - 1));
  const good = back >= 1;
  return (
    <>
      <H color={P.lrn}>Learning from the outcome</H>
      <KindMap lit={S.on('map') ? [0, 1, 2, 3, 4] : [0, 1, 2, 3]} fresh={4} fp={S.lin('map', 14)} />
      <In at="board" x={bx} y={by} w={8 * sq} h={8 * sq} from="fade">
        <svg width={8 * sq} height={8 * sq}>
          {Array.from({length: 64}, (_, k) => <rect key={k} x={(k % 8) * sq} y={Math.floor(k / 8) * sq} width={sq} height={sq} fill={(k + Math.floor(k / 8)) % 2 ? rgba(C.slate, 0.35) : rgba(C.slate, 0.12)} />)}
          <rect x={4 * sq} y={4 * sq} width={sq} height={sq} fill={rgba(good ? P.ok : C.gold, 0.5)} />
          <rect x={4 * sq} y={6 * sq} width={sq} height={sq} fill={rgba(C.gold, 0.2)} />
          <circle cx={4.5 * sq} cy={4.5 * sq} r={20} fill={C.text} />
          {[[1, 0], [6, 0], [2, 7], [6, 7], [3, 1], [5, 6]].map(([c, r], i) => <circle key={i} cx={(c + 0.5) * sq} cy={(r + 0.5) * sq} r={18} fill={r > 3 ? C.text : C.dim} />)}
        </svg>
        <div style={{position: 'absolute', left: 5 * sq, top: 3.6 * sq, fontFamily: FONT, fontWeight: 800, fontSize: 56, color: good ? P.ok : C.dim}}>{good ? '✓' : '?'}</div>
      </In>
      <Illus x={bx} y={by + 8 * sq + 16} t="stylized" o={S.lin('board', 10)} />
      {S.on('replay') ? (
        <div style={{position: 'absolute', left: 860, top: 270, width: 420}}>
          {MOVES.slice(0, shown).map((m, i) => (
            <div key={i} style={{display: 'inline-block', width: 200, fontFamily: MONO, fontSize: 28, padding: '3px 10px', margin: 2, borderRadius: 8, color: C.text,
              background: i === 0 ? rgba(good ? P.ok : C.gold, 0.3) : back > 0 && i >= tickRow ? rgba(P.ok, 0.18) : rgba(C.panel2, 0.8)}}>{Math.floor(i / 2) + 1}{i % 2 ? '…' : '.'} {m}</div>
          ))}
        </div>
      ) : null}
      {won ? <div style={{position: 'absolute', left: 1360, top: 420, padding: '18px 40px', borderRadius: 20, border: `4px solid ${P.ok}`, background: rgba(P.ok, 0.15), fontFamily: FONT, fontWeight: 800, fontSize: 64, color: P.ok, opacity: S.lin('replay', 10, MOVES.length * 4 + 6)}}>won</div> : null}
      <Lbl at="replay" d={MOVES.length * 4 + 50} x={1360} y={560} c={P.ok} s={28}>good, as part of a winning sequence</Lbl>
      <In at="few" x={1360} y={640} w={460}><div style={{padding: '14px 20px', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel2, 0.9)}}><T s={28} w={700}>few rules,<br />enormous numbers of games</T></div></In>
    </>
  );
};

// ---------------------------------------------------------------- S0902 Robots, uncertainty and teams (the video's only Trail)
const CELL = 74, MX = 150, MY = 270;
const WALLS: [number, number, number, number][] = [[2, 0, 2, 4], [4, 2, 4, 7], [6, 0, 6, 3], [6, 5, 8, 5], [8, 1, 8, 4], [0, 5, 2, 5], [10, 2, 10, 6]];
const RUNS: [number, number][][] = [
  [[0, 0], [1, 0], [1, 3], [0, 3], [0, 4], [1, 4], [3, 4], [3, 1], [5, 1], [5, 4], [7, 4], [7, 6], [9, 6], [9, 1], [11, 1], [11, 6]],
  [[0, 0], [1, 0], [1, 4], [3, 4], [3, 1], [5, 1], [5, 4], [9, 4], [9, 1], [11, 1], [11, 6]],
  [[0, 0], [1, 0], [1, 4], [3, 4], [3, 1], [5, 1], [5, 4], [9, 4], [9, 6], [11, 6]],
];
const along = (pts: [number, number][], q: number) => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = segs.reduce((a, b) => a + b, 0); let d = q * tot;
  for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const t = d / segs[i]; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; } d -= segs[i]; }
  return pts[pts.length - 1];
};
const Robot: React.FC<{x: number; y: number}> = ({x, y}) => <div style={{position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 12, background: P.lrn, border: `3px solid ${C.text}`}} />;
export const S0902: React.FC = () => {
  const S = useS();
  const span = Math.max(60, S.at('fog') - S.at('maze'));
  const runLen = span / 3;
  const ri = Math.min(2, Math.floor(Math.max(0, S.f - S.at('maze')) / runLen));
  const q = S.on('fog') ? 1 : interpolate(S.f - S.at('maze') - ri * runLen, [0, runLen * 0.9], [0, 1], CL);
  const [cx, cy] = along(RUNS[ri], q);
  const rx = MX + (cx + 0.5) * CELL, ry = MY + (cy + 0.5) * CELL;
  const fog = S.lin('fog', 14);
  const team = S.lin('team', 12);
  const maze = (
    <svg width={12 * CELL + 40} height={7 * CELL + 40} style={{position: 'absolute', left: MX - 20, top: MY - 20}}>
      <rect x={20} y={20} width={12 * CELL} height={7 * CELL} fill={rgba(C.panel, 0.7)} stroke={C.slate} strokeWidth={5} />
      {WALLS.map(([a, b, c, d], i) => <line key={i} x1={20 + a * CELL} y1={20 + b * CELL} x2={20 + c * CELL} y2={20 + d * CELL} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />)}
      <g transform={`translate(${20 + 11.5 * CELL - 14} ${20 + 6.5 * CELL - 28})`}><line x1={0} y1={0} x2={0} y2={52} stroke={C.text} strokeWidth={4} /><polygon points="2,0 34,9 2,18" fill={P.ok} /></g>
      {RUNS.slice(0, ri).map((r, k) => <polyline key={k} points={r.map(([a, b]) => `${20 + (a + 0.5) * CELL},${20 + (b + 0.5) * CELL}`).join(' ')} fill="none" stroke={rgba(P.lrn, 0.25)} strokeWidth={4} />)}
    </svg>
  );
  return (
    <>
      <H color={P.lrn}>A robot learns a route</H>
      <In at="maze" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, WebkitMaskImage: fog > 0 ? `radial-gradient(circle ${lerp(1400, 210, fog)}px at ${rx}px ${ry}px, black 55%, rgba(0,0,0,0.3) 100%)` : undefined}}>{maze}</div>
        <Trail layers={6} lagInFrames={1.5} trailOpacity={0.5}><Robot x={rx} y={ry} /></Trail>
      </In>
      <Lbl at="maze" d={10} x={MX} y={MY + 7 * CELL + 30} c={C.dim} s={26}>{`trial run ${ri + 1} of 3`}</Lbl>
      <Lbl at="fog" d={14} x={rx - 300} y={ry - 90} c={C.gold} s={28}>it knows only this: a wall on its left</Lbl>
      {S.on('team') ? (
        <svg width={360} height={300} style={{position: 'absolute', left: 1460, top: 300, opacity: team}}>
          <rect x={10} y={10} width={340} height={280} rx={20} fill={rgba(C.green, 0.1)} stroke={rgba(C.green, 0.6)} strokeWidth={3} />
          {[[80, 220], [180, 120], [280, 200]].map(([x, y], i) => <rect key={i} x={x - 20} y={y - 20} width={40} height={40} rx={10} fill={P.lrn} />)}
          {(() => { const t = ((S.f - S.at('team')) % 60) / 60, leg = t < 0.5 ? [[80, 220], [180, 120], t * 2] : [[180, 120], [280, 200], t * 2 - 1]; const [a, b, u] = leg as any; return <circle cx={lerp(a[0], b[0], u)} cy={lerp(a[1], b[1], u)} r={11} fill={C.text} />; })()}
        </svg>
      ) : null}
      <Lbl at="team" d={8} x={1460} y={610} c={C.dim} s={24}>cooperating agents (illustration)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0903 Which kind of learning? (pause beat 3)
const TASKS: [string, string, number][] = [['a', "tomorrow's sales total", 2], ['b', 'news stories, no topics given', 3], ['c', 'chess, from games won and lost', 4]];
export const S0903: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>Your turn: which kind?</H>
      <Ring x={1740} y={190} />
      <KindMap lit={[0, 1, 2, 3, 4]} pulse={Object.fromEntries(TASKS.map(([cue, , k]) => [k, S.on(cue) ? S.lin(cue, 14, 18) : 0]))} />
      {TASKS.map(([cue, t, k], i) => {
        const p = S.ease(cue, 22);
        const x0 = 200 + i * 540, y0 = 380, x1 = KIND_X(k) - 150, y1 = 820;
        return (
          <In key={cue} at="q" d={i * 6} x={lerp(x0, x1, p)} y={lerp(y0, y1, p)} w={lerp(460, 300, p)}>
            <div style={{padding: `${lerp(22, 10, p)}px 20px`, borderRadius: 18, border: `3px solid ${p > 0.9 ? P.lrn : C.gold}`, background: rgba(p > 0.9 ? P.lrn : C.gold, 0.1)}}>
              <T s={lerp(34, 22, p)} w={700}>({cue}) {t}</T>
            </div>
          </In>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S1001 Learning, and why machines should
export const S1001: React.FC = () => {
  const S = useS();
  const tiles = Math.min(12, Math.max(0, Math.floor((S.f - S.at('induct')) / 5)));
  const pile = interpolate(S.f, [S.at('pile'), S.at('pile') + 60], [0, 1], CL);
  const rec = S.on('recall') ? S.ease('recall', 20, 14) : 0;
  return (
    <>
      <H color={P.lrn}>Learning, and why machines should</H>
      <In at="reflex" x={120} y={270} w={760} h={330}>
        <svg width={760} height={330}>
          <path d="M60,220 Q70,150 140,150 L240,150 Q280,110 310,140 Q330,170 300,190 L290,230 M90,220 L90,270 M150,220 L150,270 M230,220 L230,270 M280,220 L280,270" fill="none" stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
          {[0, 1, 2].map(i => <path key={i} d={`M${330 + i * 0},${100 + i * 50} l60,0`} stroke={C.slate} strokeWidth={4} markerEnd="" />)}
          <text x={180} y={320} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>built-in reflexes</text>
          <circle cx={560} cy={120} r={70} fill={rgba(P.hum, 0.12)} stroke={P.hum} strokeWidth={5} />
          <path d="M520,110 Q540,80 565,100 Q590,78 605,110 Q615,140 585,145 Q560,160 535,140 Q510,135 520,110 Z" fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3} />
          <rect x={650 - 40 * rec} y={40 + 60 * (1 - rec)} width={90} height={60} rx={8} fill={rgba(P.lrn, 0.25)} stroke={P.lrn} strokeWidth={3} opacity={S.lin('reflex', 10, 30)} />
          <text x={695 - 40 * rec} y={78 + 60 * (1 - rec)} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={18} fontWeight={700} opacity={S.lin('reflex', 10, 30)}>strategy</text>
          <text x={560} y={320} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>a brain that learns</text>
        </svg>
      </In>
      {S.on('recall') ? <div style={{position: 'absolute', left: 940, top: 300, opacity: S.lin('recall', 10)}}>
        <T s={60} w={800}><span style={{color: P.lrn}}>re</span>-cognize</T>
        <T s={28} w={600} c={C.dim}>“cognize”: to know · to know again</T>
      </div> : null}
      <In at="eng" x={940} y={450} w={520}><Chip color={P.hum} size={28}>engineering, not psychology</Chip></In>
      {S.on('induct') ? (
        <svg width={700} height={330} style={{position: 'absolute', left: 140, top: 620}}>
          <path d="M40,20 L460,20 L290,230 L210,230 Z" fill={rgba(P.lrn, 0.06)} stroke={P.lrn} strokeWidth={4} />
          {Array.from({length: tiles}, (_, k) => <rect key={k} x={70 + (k % 6) * 62} y={30 + Math.floor(k / 6) * 44} width={50} height={34} rx={6} fill={rgba(P.raw, 0.2)} stroke={P.raw} strokeWidth={2} />)}
          <rect x={190} y={250} width={120} height={60} rx={10} fill={rgba(P.lrn, 0.3)} stroke={P.lrn} strokeWidth={4} opacity={tiles >= 12 ? 1 : 0} />
          <text x={250} y={288} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={22} fontWeight={800} opacity={tiles >= 12 ? 1 : 0}>rule</text>
          <text x={520} y={150} fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={700}>induction</text>
        </svg>
      ) : null}
      {S.on('pile') ? (
        <svg width={600} height={360} style={{position: 'absolute', left: 1200, top: 580}}>
          {Array.from({length: Math.round(pile * 22)}, (_, k) => <rect key={k} x={60 + (rnd('pf' + k) - 0.5) * 16} y={320 - k * 13} width={150} height={12} rx={3} fill={k % 2 ? '#d8dceb' : '#eef1f8'} />)}
          <circle cx={360} cy={232} r={20} fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={4} />
          <path d="M335,330 Q335,262 360,262 Q385,262 385,330 Z" fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={4} />
          <text x={360} y={356} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>analyst</text>
        </svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1002 One idea, many names (a Rosetta stone)
const BANDS: [string, string, string[]][] = [['stat', 'statistics', ['estimation', 'discriminant analysis']], ['eng', 'engineering', ['pattern recognition', 'hidden Markov models']], ['biz', 'business', ['data mining', 'business intelligence', 'knowledge discovery']]];
export const S1002: React.FC = () => {
  const S = useS();
  const links = S.ease('links', 24);
  return (
    <>
      <H color={C.slate}>One idea, many names</H>
      <In at="stone" x={260} y={250} w={1400} h={620} from="fade">
        <div style={{height: '100%', borderRadius: '40px 60px 30px 50px', background: 'linear-gradient(160deg, #3b4256, #262b3a)', border: '4px solid #59607a', boxShadow: 'inset 0 0 60px rgba(0,0,0,0.6)'}} />
      </In>
      {BANDS.map(([cue, field, words], b) => (
        <div key={cue} style={{position: 'absolute', left: 320, top: 290 + b * 190, width: 1280, opacity: S.lin(cue, 8)}}>
          <T s={24} w={800} c="#9aa2bb" style={{letterSpacing: 3, textTransform: 'uppercase'}}>{field}</T>
          <div style={{display: 'flex', gap: 46, marginTop: 10}}>
            {words.map((w, i) => {
              const n = Math.round(S.lin(cue, w.length * 1.6, 10 + i * 14) * w.length);
              return <span key={w} style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#dfe3ef', textShadow: '0 2px 0 #1a1e29, 0 -1px 0 #6b7390'}}>{w.slice(0, n)}</span>;
            })}
          </div>
        </div>
      ))}
      {S.on('links') ? (
        <Svg>
          <path d="M640,398 C640,470 560,470 560,555" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={links} />
        </Svg>
      ) : null}
      <Lbl at="links" d={10} x={1720} y={470} center c={C.gold} s={28}>both mean: classification</Lbl>
      <Lbl at="links" d={16} x={960} y={900} center c={C.gold} s={30}>the same ideas, different names</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1003 Waves (the video's only camera pan)
const STOPS: [string, number][] = [['e80', 700], ['e90', 1900], ['gen', 3000], ['deep', 4100], ['open', 2400]];
export const S1003: React.FC = () => {
  const S = useS();
  let from = STOPS[0][1], to = STOPS[0][1], t0 = S.at('e80');
  STOPS.forEach(([c, x], i) => { if (S.on(c)) { from = i ? STOPS[i - 1][1] : x; to = x; t0 = S.at(c); } });
  const camX = lerp(from, to, interpolate(S.f, [t0, t0 + 24], [0, 1], {...CL, easing: (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)}));
  const zoom = S.on('open') ? lerp(1, 0.42, S.ease('open', 30)) : 1;
  const fadeBrain = 1 - 0.7 * S.lin('fade', 16);
  const era = (x: number, year: string, title: string, child: React.ReactNode, cue: string) => (
    <div style={{position: 'absolute', left: x - 480, top: 0, width: 960, opacity: S.on(cue) ? 1 : 0.25}}>
      <T s={34} w={800} c={C.gold} mono>{year}</T>
      <T s={50} w={800} style={{marginTop: 6}}>{title}</T>
      <div style={{marginTop: 20}}>{child}</div>
    </div>
  );
  return (
    <>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 300, width: 4800, transformOrigin: '0 0', transform: `translate(${960}px, 0) scale(${zoom}) translate(${-camX}px, 0)`}}>
          <div style={{position: 'absolute', left: 100, top: 520, width: 4600, height: 6, background: rgba(C.slate, 0.5), borderRadius: 3}} />
          {era(700, 'late 1980s', 'neural networks, revived', (
            <svg width={900} height={420}>
              <rect x={20} y={20} width={330} height={330} rx={20} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
              {Array.from({length: 100}, (_, k) => <rect key={k} x={36 + (k % 10) * 31} y={36 + Math.floor(k / 10) * 31} width={24} height={24} rx={4} fill={rgba(C.gold, S.on('e80', (k % 17) * 2) ? 0.85 : 0.15)} />)}
              {[0, 1, 2].map(c => [0, 1, 2, 3].map(r => <circle key={c + '' + r} cx={450 + c * 150} cy={70 + r * 80 + (c === 1 ? 0 : 20)} r={18} fill={rgba(P.lrn, 0.3)} stroke={P.lrn} strokeWidth={3} />))}
              {[0, 1, 2, 3].flatMap(a => [0, 1, 2, 3].map(b => <line key={'a' + a + b} x1={468} y1={90 + a * 80} x2={582} y2={70 + b * 80} stroke={rgba(P.lrn, 0.4)} strokeWidth={2} />))}
              <text x={600} y={400} textAnchor="middle" fill={C.violet} fontFamily={FONT} fontWeight={800} fontSize={34} opacity={fadeBrain}>“brain-like”</text>
            </svg>
          ), 'e80')}
          {era(1900, '1990s', 'kernel methods', (
            <div>
              <svg width={900} height={300}>{[[200, 150], [420, 110], [560, 210]].map(([x, y], i) => <g key={i}>{[40, 80, 120].map(r => <circle key={r} cx={x} cy={y} r={r} fill="none" stroke={rgba(P.lrn, 0.5 - r / 400)} strokeWidth={3} />)}<circle cx={x} cy={y} r={12} fill={P.raw} /></g>)}</svg>
              <Chip color={P.lrn} size={30}>representation matters</Chip>
            </div>
          ), 'e90')}
          {era(3000, 'also', 'generative models', (
            <svg width={900} height={400}>
              {[[300, 80], [520, 80]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={40} fill={rgba(C.violet, 0.25)} stroke={C.violet} strokeWidth={4} /><text x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={26} fontWeight={700}>hidden</text></g>)}
              {[200, 410, 620].map((x, i) => <g key={i}><line x1={i < 2 ? 300 : 520} y1={120} x2={x} y2={260} stroke={C.slate} strokeWidth={3} /><line x1={i > 0 ? 520 : 300} y1={120} x2={x} y2={260} stroke={C.slate} strokeWidth={3} /><rect x={x - 50} y={260} width={100} height={60} rx={10} fill={rgba(P.raw, 0.15)} stroke={P.raw} strokeWidth={3} /><text x={x} y={300} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={24} fontWeight={700}>data</text></g>)}
            </svg>
          ), 'gen')}
          {era(4100, '2010s', 'deep learning', (
            <div style={{display: 'flex', gap: 30, alignItems: 'flex-end'}}>
              <svg width={300} height={360}>{Array.from({length: 10}, (_, k) => <rect key={k} x={30} y={330 - k * 32} width={240} height={26} rx={6} fill={rgba(P.raw, 0.2 + k * 0.05)} stroke={P.raw} strokeWidth={2} />)}<text x={150} y={20} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>data</text></svg>
              <svg width={260} height={360}>{Array.from({length: 8}, (_, k) => <rect key={k} x={20} y={320 - k * 40} width={220} height={30} rx={8} fill={rgba(P.lrn, 0.18 + k * 0.08)} stroke={P.lrn} strokeWidth={2} />)}</svg>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                <Chip color={C.gold} size={26}>GPU</Chip>
                {['images', 'translation', 'games'].map((t, i) => <span key={t} style={{opacity: S.lin('deep', 10, 40 + i * 8)}}><Chip color={P.ok} size={26}>{t}</Chip></span>)}
              </div>
            </div>
          ), 'deep')}
          <div style={{position: 'absolute', left: 4600, top: 470, fontFamily: FONT, fontWeight: 800, fontSize: 90, color: C.gold, opacity: S.lin('open', 10, 20)}}>?</div>
        </div>
      </div>
      <H color={C.gold}>Waves</H>
      <Lbl at="open" d={30} x={960} y={880} center c={C.gold} s={34}>open questions remain</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1101 Computing power
export const S1101: React.FC = () => {
  const S = useS();
  const dimA = S.on('gpu') ? 0.4 : 1;
  const gpuP = S.lin('gpu', 6, 10), cpuN = Math.min(36, Math.max(0, Math.floor((S.f - S.at('gpu', 10)) / 2)));
  const iot = S.on('iot', 30);
  const car = interpolate(S.f, [S.at('late'), S.at('late', 60)], [0, 1], CL);
  const ans = S.on('late', 70);
  return (
    <>
      <H color={C.gold}>Computing power</H>
      <div style={{opacity: dimA}}>
        <Gantt x={100} y={260} w={980} t0={0} t1={6} at="gantt" rowH={66} lw={160} s={24}
          rows={[{t: 'proc 1', c: C.gold}, {t: 'proc 2', c: C.gold}, {t: 'proc 3', c: C.gold}, {t: 'proc 4', c: C.gold}]}
          bars={[0, 1, 2, 3].map(r => ({row: r, a: 0, b: 4, at: 'gantt', d: 10 + r * 3, t: `shard ${r + 1}`})).concat([{row: 0, a: 4.2, b: 6, at: 'gantt', d: 50, c: P.lrn, t: 'merge'} as any])} />
      </div>
      {S.on('gpu') ? (
        <div style={{position: 'absolute', left: 1180, top: 260, width: 640, opacity: S.lin('gpu', 10)}}>
          <div style={{display: 'flex', gap: 40}}>
            <div><T s={24} w={800} c={C.gold}>GPU</T><svg width={240} height={240}>{Array.from({length: 36}, (_, k) => <rect key={k} x={(k % 6) * 40} y={Math.floor(k / 6) * 40} width={34} height={34} rx={5} fill={rgba(C.gold, 0.15 + 0.75 * gpuP)} />)}</svg></div>
            <div><T s={24} w={800} c={C.slate}>one core</T><svg width={240} height={240}>{Array.from({length: 36}, (_, k) => <rect key={k} x={(k % 6) * 40} y={Math.floor(k / 6) * 40} width={34} height={34} rx={5} fill={rgba(C.slate, k < cpuN ? 0.8 : 0.12)} />)}</svg></div>
          </div>
        </div>
      ) : null}
      {S.on('iot') ? <div style={{position: 'absolute', left: 1180, top: 560, display: 'flex', gap: 20, alignItems: 'center', opacity: S.lin('iot', 10)}}>
        <div style={{width: 120, height: 80, borderRadius: 14, border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30}}>{iot ? '3.1' : '3.14159'}</div>
        <T s={24} w={600} c={C.dim}>a tiny device: fewer digits</T>
      </div> : null}
      <In at="alpha" x={1180} y={670} w={640}><T s={26} w={600}>AlphaGo <span style={{color: C.dim}}>(2016)</span>: the work spread over many processors</T></In>
      {S.on('late') ? (
        <div style={{position: 'absolute', left: 100, top: 640, width: 1000, opacity: S.lin('late', 10)}}>
          <svg width={1000} height={260}>
            <rect x={0} y={150} width={1000} height={70} rx={10} fill={rgba(C.slate, 0.3)} />
            <line x1={620} y1={130} x2={620} y2={240} stroke={P.bad} strokeWidth={5} />
            <circle cx={620} cy={110} r={16} fill={P.bad} />
            <text x={620} y={84} textAnchor="middle" fill={P.bad} fontFamily={FONT} fontSize={22} fontWeight={700}>pedestrian</text>
            <rect x={lerp(20, 880, car)} y={166} width={90} height={40} rx={10} fill={P.lrn} />
          </svg>
          {ans ? <div style={{position: 'absolute', left: 540, top: 0, padding: '8px 16px', borderRadius: 12, background: C.panel2, border: `2px solid ${C.slate}`, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: S.lin('late', 10, 70)}}>pedestrian ✓ (99%) · too late</div> : null}
        </div>
      ) : null}
      <Lbl at="late" d={80} x={600} y={910} center c={P.bad} s={30}>accurate, and useless</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1102 Whose data (the video's only region blur)
export const S1102: React.FC = () => {
  const S = useS();
  const blur = S.lin('blur', 14);
  const narrow = S.ease('link', 40, 16);
  const rights = ['know', 'see', 'correct', 'delete'];
  const fields: [string, string][] = [['name', 'Maria Jensen'], ['ID number', '0423-118-77'], ['birth date', '1987-04-12'], ['zip code', '30117'], ['purchases', '2,184']];
  const card = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#eef1f8', padding: '18px 26px', boxSizing: 'border-box'}}>
      <T s={24} w={800} c="#1a2140">CUSTOMER RECORD</T>
      {fields.map(([k, v]) => <div key={k} style={{display: 'flex', justifyContent: 'space-between', marginTop: 16, fontFamily: FONT, fontSize: 28, color: '#1a2140'}}><b>{k}</b><span style={{fontFamily: MONO}}>{v}</span></div>)}
    </div>
  );
  return (
    <>
      <H color={P.hum}>Whose data</H>
      <In at="rights" x={120} y={260} w={600} h={380} from="fade">
        <Fx w={600} h={380} effects={blur > 0 ? [regionBlur({topLeft: [0.02, 0.15], bottomRight: [0.98, 0.42], blurRadius: 30 * blur, feather: 10, roundness: 0.2})] : []}>{card}</Fx>
      </In>
      <Illus x={120} y={660} o={S.lin('rights', 10)} />
      <div style={{position: 'absolute', left: 760, top: 270}}>
        {rights.map((r, i) => <div key={r} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, opacity: S.lin('rights', 8, 20 + i * 8)}}>{ck(1, P.ok, 30)}<T s={30} w={700}>{r}</T></div>)}
      </div>
      <Lbl at="blur" d={10} x={760} y={480} c={C.dim} s={26}>anonymized?</Lbl>
      {S.on('link') ? (
        <svg width={760} height={400} style={{position: 'absolute', left: 1060, top: 260}}>
          <line x1={-180} y1={170} x2={120} y2={200} stroke={C.gold} strokeWidth={3} opacity={S.lin('link', 10)} />
          <line x1={-180} y1={215} x2={120} y2={210} stroke={C.gold} strokeWidth={3} opacity={S.lin('link', 10)} />
          {Array.from({length: 24}, (_, k) => {
            const keep = k === 13, o = keep ? 1 : 1 - narrow;
            const x = 160 + (k % 8) * 70, y = 90 + Math.floor(k / 8) * 100;
            return <g key={k} opacity={o * S.lin('link', 10)}><circle cx={x} cy={y} r={14} fill={keep && narrow > 0.8 ? C.gold : rgba(C.slate, 0.6)} /><path d={`M${x - 20},${y + 50} Q${x - 20},${y + 18} ${x},${y + 18} Q${x + 20},${y + 18} ${x + 20},${y + 50} Z`} fill={keep && narrow > 0.8 ? C.gold : rgba(C.slate, 0.6)} /></g>;
          })}
        </svg>
      ) : null}
      <Lbl at="link" d={50} x={1440} y={630} center c={C.gold} s={26}>re-identified (illustration)</Lbl>
      {S.on('bias') ? (
        <svg width={900} height={260} style={{position: 'absolute', left: 120, top: 720, opacity: S.lin('bias', 10)}}>
          <rect x={20} y={20} width={300 * S.ease('bias', 20)} height={60} rx={8} fill={C.blue} />
          <rect x={20} y={110} width={110 * S.ease('bias', 20)} height={60} rx={8} fill={C.gold} />
          <text x={340} y={60} fill={C.text} fontFamily={FONT} fontSize={26} fontWeight={700}>men</text>
          <text x={150} y={150} fill={C.text} fontFamily={FONT} fontSize={26} fontWeight={700}>women</text>
          <text x={20} y={220} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={600}>past customers (illustration)</text>
          {Array.from({length: 18}, (_, k) => <circle key={k} cx={560 + rnd('bx' + k) * 300} cy={30 + rnd('by' + k) * 170} r={7} fill={k < 14 ? C.blue : C.gold} opacity={S.lin('bias', 8, 20)} />)}
          <path d="M560,200 Q700,40 870,90" fill="none" stroke={P.lrn} strokeWidth={5} opacity={S.lin('bias', 10, 40)} />
        </svg>
      ) : null}
      <Lbl at="bias" d={44} x={1040} y={760} c={P.lrn} s={24}>a boundary learned mostly from one group</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1103 Can we trust it? (the video's only glitch)
export const S1103: React.FC = () => {
  const S = useS();
  const noise = S.lin('adv', 10, 20);
  const glitch = S.on('adv', 30) && !S.on('adv', 42) ? 1 : 0;
  const flipped = S.on('adv', 36);
  const open = S.ease('xai', 20);
  const sign = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#2d3a2e', overflow: 'hidden'}}>
      <svg width={360} height={300}>
        <polygon points="130,40 230,40 290,100 290,200 230,260 130,260 70,200 70,100" fill="#d23b3b" stroke="#fff" strokeWidth={8} />
        <text x={180} y={172} textAnchor="middle" fill="#fff" fontFamily={FONT} fontWeight={800} fontSize={58}>STOP</text>
        {noise > 0 ? Array.from({length: 160}, (_, k) => <rect key={k} x={rnd('nx' + k) * 360} y={rnd('ny' + k) * 300} width={4} height={4} fill={rnd('nc' + k) > 0.5 ? '#fff' : '#000'} opacity={0.35 * noise} />) : null}
      </svg>
    </div>
  );
  return (
    <>
      <H color={P.hum}>Can we trust it?</H>
      <In at="test" x={100} y={260} w={560} h={360} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `3px dashed ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.05)}} />
        <div style={{position: 'absolute', left: 60, top: 80, width: 110, height: 80, borderRadius: 10, background: rgba(P.lrn, 0.3), border: `2px solid ${P.lrn}`}} />
        <div style={{position: 'absolute', left: 240, top: 200, width: 90, height: 66, borderRadius: 10, background: rgba(C.gold, 0.3), border: `2px solid ${C.gold}`}} />
        <T s={20} w={700} c={P.lrn} style={{position: 'absolute', left: 60, top: 166}}>training</T>
        <T s={20} w={700} c={C.gold} style={{position: 'absolute', left: 240, top: 272}}>test · small error</T>
        <T s={22} w={700} c={C.dim} style={{position: 'absolute', right: 20, bottom: 14}}>all possible inputs</T>
      </In>
      {S.on('adv') ? (
        <div style={{position: 'absolute', left: 740, top: 260, width: 360, opacity: S.lin('adv', 10)}}>
          <div style={{position: 'relative', width: 360, height: 300}}>
            <Fx w={360} h={300} effects={glitch ? [chromaticAberration({amount: 0.9, angle: 0})] : []}>{sign}</Fx>
          </div>
          <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 10}}>{flipped ? xx(1, P.bad, 34) : ck(1, P.ok, 34)}<T s={30} w={800} c={flipped ? P.bad : P.ok}>{flipped ? 'speed limit 45' : 'stop sign'}</T></div>
          <Illus x={0} y={-36} />
        </div>
      ) : null}
      {S.on('twins') ? (
        <div style={{position: 'absolute', left: 1220, top: 260, width: 600, opacity: S.lin('twins', 10)}}>
          <div style={{display: 'flex', gap: 30}}>
            {['low-risk', 'high-risk'].map((r, i) => (
              <div key={r} style={{width: 270}}>
                <div style={{height: 120, borderRadius: 16, background: rgba(C.slate, 0.2), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={26} w={700} c={C.dim}>model {i + 1}</T></div>
                <T s={30} w={800} c={i ? P.bad : P.ok} center style={{marginTop: 10, opacity: S.lin('twins', 10, 20 + i * 10)}}>{r}</T>
              </div>
            ))}
          </div>
          <T s={22} w={600} c={C.dim} center style={{marginTop: 8}}>same data, same input</T>
        </div>
      ) : null}
      {S.on('xai') ? (
        <div style={{position: 'absolute', left: 520, top: 680, width: 880, opacity: S.lin('xai', 10)}}>
          <svg width={940} height={250}>
            <rect x={40} y={110} width={220} height={120} rx={10} fill="#111" stroke={C.slate} strokeWidth={4} />
            <rect x={40} y={110 - 4} width={220} height={20} rx={6} fill="#222" stroke={C.slate} strokeWidth={4} transform={`rotate(${-50 * open} 40 110)`} />
            <circle cx={830} cy={80} r={30} fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={4} />
            <path d="M790,200 Q790,124 830,124 Q870,124 870,200 Z" fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={4} />
          </svg>
          <div style={{position: 'absolute', left: 300 + 0 * open, top: 110 - 40 * open, opacity: open, padding: '12px 20px', borderRadius: 14, background: rgba(C.gold, 0.15), border: `3px solid ${C.gold}`, fontFamily: MONO, fontSize: 28, fontWeight: 700}}>reason: savings below θ₂</div>
          <div style={{position: 'absolute', left: 868, top: 20}}>{ck(S.lin('xai', 10, 40), P.ok, 44)}</div>
          <T s={30} w={800} c={P.hum} style={{position: 'absolute', left: 300, top: 200, opacity: S.lin('xai', 10, 50)}}>explainable AI</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S1104 Data science
export const S1104: React.FC = () => {
  const S = useS();
  const c = S.ease('venn', 30);
  const circles: [number, number, string, string, string][] = [[-1, 0, P.lrn, 'machine learning', 'theory'], [1, 0, C.gold, 'high-performance computing', 'engineering'], [0, 1, P.hum, 'privacy, ethics and law', 'society']];
  return (
    <>
      <H color={P.lrn}>Data science</H>
      <Svg>
        {circles.map(([dx, dy, col], i) => <circle key={i} cx={960 + dx * lerp(520, 150, c)} cy={560 + dy * lerp(320, 170, c) - (dy ? 0 : 60)} r={230} fill={rgba(col, 0.14)} stroke={col} strokeWidth={4} opacity={i === 2 ? S.lin('soc', 10) : S.lin('venn', 10)} />)}
        <circle cx={960} cy={570} r={60} fill={rgba(C.text, 0.12 * S.lin('soc', 10, 20))} />
      </Svg>
      {circles.map(([dx, dy, col, t, s], i) => (
        <div key={i} style={{position: 'absolute', left: 960 + dx * lerp(520, 300, c) - 220, top: 560 + dy * lerp(320, 340, c) - (dy ? 0 : 230), width: 440, textAlign: 'center', opacity: i === 2 ? S.lin('soc', 10) : S.lin('venn', 10)}}>
          <T s={30} w={800} c={col} center>{t}</T><T s={24} w={600} c={C.dim} center>{s}</T>
        </div>
      ))}
      <Lbl at="soc" d={20} x={960} y={552} center c={C.text} s={32}>data science</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S1201 The face and the letter, again (the video's only iris)
export const S1201: React.FC = () => {
  const S = useS();
  const slot = S.sp('slot');
  const ticks = S.on('tick');
  const tickAt = (i: number) => S.lin('tick', 8, i * 6);
  const iris = interpolate(S.f, [S.dur - 34, S.dur - 2], [1500, 0], CL);
  const dv = DIALS.price.map((p, i) => lerp(p, DIALS.trained[i], S.sp('slot', 12 + i * 2, {damping: 9, stiffness: 90})));
  return (
    <div style={{position: 'absolute', inset: 0, clipPath: `circle(${iris}px at 960px 440px)`}}>
      <Portrait x={150} y={250} s={1.25} look={LOOKS[3]} />
      <div style={{position: 'absolute', left: 260, top: 660}}>{ck(ticks ? tickAt(0) : 0.35, ticks ? P.ok : C.dim, 40)}</div>
      {A_HANDS.map((_, i) => { const g = AGRID(i); return (
        <React.Fragment key={i}>
          <HandA x={g.x} y={g.y} i={i} p={1} c={ticks && tickAt(i + 1) > 0.5 ? P.ok : P.raw} />
          <div style={{position: 'absolute', left: g.x + 96, top: g.y + 120}}>{ticks ? ck(tickAt(i + 1), P.ok, 32) : i === 5 ? xx(0.5, P.bad, 32) : null}</div>
        </React.Fragment>
      ); })}
      <CodePanel x={620} y={300} w={640} q={1} f={S.f} fill={S.on('slot') ? (
        <div style={{transform: `scale(${0.5 + 0.5 * slot})`, transformOrigin: 'left top', opacity: Math.min(1, slot * 1.4), padding: '8px 0'}}>
          <div style={{position: 'relative', width: 470, height: 220}}><DialBoard x={0} y={0} cols={6} size={56} dials={dv.map(v => ({v}))} label="trained model" /></div>
        </div>
      ) : undefined} />
      <In at="line" x={160} y={800} w={1600}><T s={46} w={800} center>When we can't write the algorithm but have examples,<br /><span style={{color: P.lrn}}>the data writes it for us.</span></T></In>
    </div>
  );
};
