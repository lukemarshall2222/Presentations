// Scenes for section 10: Outro (S10-1 … S10-3)
import React from 'react';
import {C, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Wheel, RegRow, Paper, lerp, mix, txt, Verdict, useClicks} from '../motifs';

// S10-1: the knock-knock joke as a sequence diagram, cut across by a moo
export const F27: React.FC = () => {
  const S = useS();
  const ME = 600, YOU = 1360;
  type Msg = {k: string; y: number; t: string; dir: 1 | -1; c?: string; dash?: boolean; short?: boolean};
  const msgs: Msg[] = [
    {k: '6.72s', y: 300, t: 'Knock!', dir: 1},
    {k: '6.92s', y: 365, t: 'Knock!', dir: 1},
    {k: '7.60s', y: 440, t: "Who's there?", dir: -1},
    {k: '8.64s', y: 515, t: 'Interrupting cow', dir: 1},
    {k: '10.16s', y: 590, t: 'Interrupting', dir: -1},
    {k: '11.04s', y: 650, t: 'cow…', dir: -1, short: true},
    {k: '12.32s', y: 730, t: 'Moooo!', dir: 1, c: C.rose},
    {k: '13.76s', y: 820, t: 'who?', dir: -1, dash: true},
  ];
  const out = S.ease('19.36s', 10);
  return (
    <>
      <Svg>
        {[[ME, C.rose], [YOU, C.blue]].map(([x, c]: any, i) => (
          <g key={i} opacity={S.ease('2.32s', 14, i * 4)}>
            <rect x={x - 8} y={240} width={16} height={640 * S.ease('2.32s', 24, i * 4)} rx={6} fill={mix(C.bg, C.slate, 0.5)} stroke={C.slate} strokeWidth={2} />
          </g>
        ))}
        {S.on('5.04s') ? <g opacity={S.ease('5.04s', 10)}><line x1={220} y1={260} x2={220} y2={850} stroke={C.dim} strokeWidth={4} /><path d="M206,842 L220,870 L234,842 Z" fill={C.dim} /></g> : null}
        {msgs.map((m, i) => {
          if (!S.on(m.k)) return null;
          const p = S.ease(m.k, 10);
          const a = m.dir === 1 ? ME + 14 : YOU - 14;
          const full = m.dir === 1 ? YOU - 14 : ME + 14;
          const b = m.short ? lerp(a, (a + full) / 2 + 120, p) : lerp(a, full, p);
          const c = m.c || (m.dir === 1 ? C.rose : C.blue);
          return (
            <g key={i}>
              {m.dash && out > 0 ? <rect x={ME - 10} y={m.y - 56} width={YOU - ME + 20} height={80} rx={14} fill="none" stroke={C.gold} strokeWidth={4} opacity={out} /> : null}
              <line x1={a} y1={m.y} x2={b} y2={m.y} stroke={c} strokeWidth={m.c ? 7 : 5} strokeDasharray={m.dash ? '14 10' : undefined} />
              {p > 0.9 && !m.short ? <path d={`M${b},${m.y} l${-m.dir * 22},-12 l0,24 Z`} fill={c} /> : null}
              <text x={(ME + YOU) / 2 + (m.short ? 160 : 0)} y={m.y - 16} textAnchor="middle" fill={c} fontFamily="Figtree" fontWeight={700} fontSize={m.c ? 40 : 32} opacity={p}>{m.t}</text>
            </g>
          );
        })}
      </Svg>
      <Lb at="2.32s" x={ME - 60} y={170} w={120} s={40} c={C.rose} center>Me</Lb>
      <Lb at="2.32s" d={4} x={YOU - 80} y={170} w={160} s={40} c={C.blue} center>You</Lb>
      <Lb at="5.04s" x={190} y={885} s={26} c={C.dim} wt={600}>time</Lb>
      <In at="12.32s" d={8} x={YOU + 40} y={705} w={260}><Pill c={C.rose} s={26}>asynchronous</Pill></In>
      <In at="15.12s" x={ME - 120} y={915} w={1000} from="fade">
        <div style={{border: `2px solid ${rgba(C.dim, 0.5)}`, background: rgba(C.bg, 0.85), borderRadius: 12, padding: '8px 18px', textAlign: 'center', ...txt(30, 700, C.text)}}>
          <span style={{color: C.rose}}>Me = IRQ</span> · <span style={{color: C.rose}}>Moooo! = ISR</span> · <span style={{color: C.blue}}>who? = your code carrying on</span>
        </div>
      </In>
    </>
  );
};

// S10-2: the mystery-device test; shapes that fill a problem
const POLY: [number, number][] = [[0, 0], [200, 0], [300, 100], [300, 260], [100, 260], [0, 160]];
const inside = (x: number, y: number) => POLY.every((p, i) => { const q = POLY[(i + 1) % POLY.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) >= -0.01; });
const SQ = (() => { const out: [number, number][] = []; for (let x = 0; x < 300; x += 50) for (let y = 0; y < 260; y += 50) if (inside(x, y) && inside(x + 50, y) && inside(x, y + 50) && inside(x + 50, y + 50)) out.push([x, y]); return out; })();
const polyD = (ox: number, oy: number) => 'M' + POLY.map(([x, y]) => `${ox + x},${oy + y}`).join(' L') + ' Z';
export const F28: React.FC = () => {
  const S = useS();
  const GA = [1020, 640], GB = [1480, 640];
  const pieces: {d: string; c: string; from: [number, number]}[] = [
    {d: 'M0,0 L200,0 L200,160 L0,160 Z', c: C.blue, from: [-260, -120]},
    {d: 'M200,0 L300,100 L200,100 Z', c: C.teal, from: [80, -220]},
    {d: 'M200,100 L300,100 L300,260 L200,260 Z', c: C.gold, from: [220, 60]},
    {d: 'M100,160 L200,160 L200,260 L100,260 Z', c: C.rose, from: [40, 220]},
    {d: 'M0,160 L100,160 L100,260 Z', c: C.lilac, from: [-220, 160]},
  ];
  const qCard = S.ease('22.00s', 16);
  return (
    <>
      <In at="5.36s" x={100} y={140} w={700}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{border: `3px solid ${C.slate}`, borderRadius: 14, padding: '10px 22px', ...txt(36, 700, C.text)}}>"Know any good jokes?"</div>
          <Verdict ok={false} s={40}>{''}</Verdict>
        </div>
      </In>
      <Lb at="8.08s" x={100} y={270} s={38} c={C.teal}>can they do the work?</Lb>
      <Lb at="8.08s" d={6} x={760} y={270} s={38} c={C.teal}>can you work together?</Lb>
      <Lb at="13.36s" x={100} y={340} s={32} c={C.text} wt={600}>ask what matters to the job</Lb>
      <Lb at="17.20s" x={100} y={392} s={32} c={C.dim} wt={600}>not what doesn't, or what people can't control</Lb>
      {/* the mystery device */}
      <Svg>
        {S.on('20.40s') ? (
          <g opacity={S.ease('20.40s', 12)}>
            <rect x={420} y={500} width={260} height={200} rx={24} fill={mix(C.bg, C.slate, 0.25)} stroke={C.slate} strokeWidth={5} />
            <rect x={460} y={535} width={180} height={110} rx={10} fill="#0d0f14" stroke={C.slate} strokeWidth={3} />
            <text x={550} y={620} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={800} fontSize={72}>?</text>
            <rect x={480} y={700} width={30} height={30} fill={C.slate} /><rect x={590} y={700} width={30} height={30} fill={C.slate} />
          </g>
        ) : null}
        {/* the problem-shaped gaps and their fillings */}
        {S.on('30.24s') ? (
          <g opacity={S.ease('30.24s', 10)}>
            <path d={polyD(GA[0], GA[1])} fill="none" stroke={C.dim} strokeWidth={4} strokeDasharray="10 8" />
            {pieces.map((p, i) => {
              const t = S.ease('30.24s', 18, 6 + i * 5);
              return <path key={i} d={p.d} transform={`translate(${GA[0] + p.from[0] * (1 - t)},${GA[1] + p.from[1] * (1 - t)})`} fill={rgba(p.c, 0.45)} stroke={p.c} strokeWidth={3} opacity={t > 0 ? 1 : 0} />;
            })}
          </g>
        ) : null}
        {S.on('32.88s') ? (
          <g opacity={S.ease('32.88s', 8)}>
            <path d={polyD(GB[0], GB[1])} fill={S.on('35.68s') ? rgba(C.gold, 0.18 * S.ease('35.68s', 10)) : 'none'} stroke={S.on('35.68s') ? C.gold : C.dim} strokeWidth={S.on('35.68s') ? 5 : 4} strokeDasharray={S.on('35.68s') ? undefined : '10 8'} />
            {SQ.map(([x, y], i) => S.on('32.88s', 4 + i * 1.2) ? <rect key={i} x={GB[0] + x + 2} y={GB[1] + y + 2} width={46} height={46} rx={4} fill={mix(C.bg, C.slate, 0.6)} stroke={C.slate} strokeWidth={2} /> : null)}
          </g>
        ) : null}
        {/* lunch */}
        {S.on('23.68s') ? (
          <g opacity={S.ease('23.68s', 10)}>
            <rect x={130} y={840} width={260} height={18} rx={6} fill={C.slate} />
            <rect x={150} y={858} width={14} height={70} fill={C.slate} /><rect x={356} y={858} width={14} height={70} fill={C.slate} />
            <circle cx={210} cy={830} r={14} fill="none" stroke={C.dim} strokeWidth={3} /><circle cx={310} cy={830} r={14} fill="none" stroke={C.dim} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      <Illus x={420} y={458} at="20.40s" />
      {S.on('22.00s') ? (
        <div style={{position: 'absolute', left: 710, top: lerp(820, 590, qCard), padding: '10px 18px', borderRadius: 12, border: `3px solid ${C.text}`, background: C.panel, ...txt(28, 700, C.text), opacity: (0.4 + 0.6 * qCard) * (1 - 0.6 * S.ease('22.00s', 12, 22))}}>the same question?</div>
      ) : null}
      <In at="25.12s" x={140} y={700} w={200}>
        <div style={{display: 'inline-block', position: 'relative', padding: '6px 16px', borderRadius: 16, border: `2px solid ${C.text}`, background: rgba(C.bg, 0.9), ...txt(30, 700, C.text)}}>
          Kids?{S.on('26.00s') ? <span style={{position: 'absolute', left: 8, right: 8, top: '50%', height: 4, background: C.red, transform: `scaleX(${S.ease('26.00s', 8)})`, transformOrigin: 'left'}} /> : null}
        </div>
      </In>
      <In at="27.12s" x={290} y={760} w={220}><div style={{display: 'inline-block', padding: '6px 16px', borderRadius: 16, border: `2px solid ${C.green}`, background: rgba(C.bg, 0.9), ...txt(30, 700, C.green)}}>Hobbies?</div></In>
      <Lb at="28.80s" x={130} y={945} s={28} c={C.text}>let them bring it up</Lb>
      <Lb at="30.24s" x={GA[0]} y={GA[1] + 280} s={26} c={C.text} wt={600}>different minds</Lb>
      <Lb at="32.88s" x={GB[0]} y={GB[1] + 280} s={26} c={C.text} wt={600}>people just like you</Lb>
      <Lb at="35.68s" x={GB[0] + 40} y={GB[1] - 50} s={26} c={C.gold} wt={700}>corners left empty</Lb>
      <Illus x={GA[0]} y={GA[1] - 50} at="30.24s" />
    </>
  );
};

// S10-3: four cars brought to the platform, one per recap line (callback S3-2)
export const F29: React.FC = () => {
  const S = useS();
  const clicks = useClicks();
  const WC = [960, 380], WR = 210;
  const cl = (k: string, n: number) => Array.from({length: n}, (_, i) => S.at(k, i * 5));
  const step = 1 + clicks([...cl('1.84s', 1), ...cl('9.92s', 3), ...cl('18.52s', 3), ...cl('25.04s', 3), ...cl('35.36s', 1)], 5);
  const fold = S.ease('30.56s', 14);
  const chip: Record<number, string> = {2: C.lilac, 5: C.rose, 8: C.gold, 11: C.teal};
  const plac = (k: string) => (S.on(k) ? Math.min(1, S.sp(k) * 1.5) : 0) * (1 - fold);
  const Pl: React.FC<{k: string; x: number; y: number; c: string; children: React.ReactNode}> = ({k, x, y, c, children}) => {
    const o = plac(k);
    if (o <= 0) return null;
    return <div style={{position: 'absolute', left: x, top: y, width: 600, height: 250, opacity: o, transform: `scaleY(${0.3 + 0.7 * o})`, transformOrigin: 'top', borderRadius: 18, border: `3px solid ${c}`, background: rgba(c, 0.08), padding: '16px 22px', boxSizing: 'border-box'}}>{children}</div>;
  };
  return (
    <>
      <Svg>
        <Wheel cx={WC[0]} cy={WC[1]} R={WR} step={step} counter={null} booth={false} cars={Array.from({length: 12}, (_, i) => chip[i] ? {c: chip[i], fill: 0.55} : {})} />
      </Svg>
      <Illus x={WC[0] - 80} y={WC[1] + WR + 110} at="0.72s" />
      <Pl k="1.84s" x={80} y={140} c={C.lilac}>
        <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>{[['3.60s', 'mask'], ['4.40s', '⇒ configure'], ['5.28s', '⇒ unmask'], ['6.32s', '⇒ start']].map(([k, t]) => <span key={k} style={{...txt(32, 800, C.lilac), opacity: S.on(k) ? 1 : 0}}>{t}</span>)}</div>
        {S.on('7.60s') ? <svg width={300} height={70} style={{marginTop: 10}}>{[0, 1].map(i => { const cs = S.ease('7.60s', 8, i * 4); const x = 20 + i * 140; return <g key={i}><line x1={x} y1={40} x2={x + 90 * Math.cos(lerp(-0.55, 0, cs))} y2={40 + 90 * Math.sin(lerp(-0.55, 0, cs))} stroke={C.copper} strokeWidth={6} strokeLinecap="round" /><circle cx={x} cy={40} r={8} fill={C.bg} stroke={C.copper} strokeWidth={4} /><circle cx={x + 90} cy={40} r={8} fill={C.bg} stroke={C.copper} strokeWidth={4} /></g>; })}</svg> : <div style={{height: 80}} />}
        {S.on('8.96s') ? <svg width={560} height={60}><RegRow x={0} y={4} bits={32} cw={14} set={[28]} hi={[28]} nums={[28]} numS={20} /></svg> : null}
      </Pl>
      <Pl k="9.92s" x={1240} y={140} c={C.rose}>
        <div style={{...txt(30, 800, C.rose), whiteSpace: 'normal'}}>save interrupts for their special power</div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, marginTop: 14}}>
          <svg width={60} height={130}><rect x={24} y={0} width={12} height={130} rx={4} fill={C.slate} />{[['15.92s', 24], ['13.60s', 64], ['12.56s', 104]].map(([k, y]: any, i) => <rect key={i} x={6} y={y - 6} width={48} height={12} rx={5} fill={S.on(k) ? C.rose : '#2a2e37'} />)}</svg>
          <div>{[['12.56s', 'time-critical'], ['13.60s', 'rare and costly to check'], ['15.92s', 'a short background task']].map(([k, t]) => <div key={k} style={{...txt(26, 600, C.text), opacity: S.on(k) ? 1 : 0.15}}>{t}</div>)}</div>
        </div>
      </Pl>
      <Pl k="18.52s" x={80} y={440} c={C.gold}>
        <div style={txt(32, 800, C.gold)}>poll against a tick</div>
        <div style={{display: 'flex', gap: 14, marginTop: 30}}>{[['20.32s', 'fenceposts'], ['21.32s', 'jitter'], ['22.00s', 'rollover']].map(([k, t]) => <span key={k} style={{opacity: S.on(k) ? 1 : 0}}><Pill c={C.gold} s={28}>{t}</Pill></span>)}</div>
      </Pl>
      <Pl k="25.04s" x={1240} y={440} c={C.teal}>
        <div style={{...txt(30, 800, C.teal), whiteSpace: 'normal'}}>a small scheduler: polite periodic tasks</div>
        {S.on('28.12s') ? (
          <svg width={540} height={100} style={{marginTop: 14}}>
            <rect x={0} y={20} width={90} height={60} rx={10} fill={rgba(C.blue, 0.15)} stroke={C.blue} strokeWidth={3} />
            <text x={45} y={58} textAnchor="middle" fill={C.blue} fontFamily="Figtree" fontWeight={700} fontSize={24}>press</text>
            <line x1={90} y1={50} x2={520} y2={50} stroke={C.teal} strokeWidth={3} />
            <Paper x={lerp(130, 470, S.ease('28.12s', 40))} y={50} s={0.8} />
          </svg>
        ) : null}
        <div style={{...txt(26, 600, C.dim), opacity: S.on('28.12s') ? 1 : 0}}>publish and subscribe in miniature</div>
      </Pl>
      <In at="30.56s" x={160} y={760} w={1600}>
        <div style={{...txt(44, 800, C.text), whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.3}}>Know the hardware well enough to hide it, and design the software so the hiding pays off.</div>
      </In>
    </>
  );
};
