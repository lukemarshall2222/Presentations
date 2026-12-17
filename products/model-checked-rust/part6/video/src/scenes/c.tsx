// Part 2, where to start: slides 6-7-1, 6-8-1 and 6-9-1.
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Card} from '../kit';
import {Fx, Illus} from '../fx';
import {MapBase, TestDots, Pin, TILES, MODS, Cap, mix, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- 6-7-1 · Follow your tests (callback: the map)
export const S0201: React.FC = () => {
  const S = useS();
  const prop = TILES.find(t => t.name === 'decode.rs')!;
  const small = TILES.find(t => t.name === 'varint.rs')!;
  const ring = S.ease('prop', 14);
  const swap = S.ease('prop', 16, 20);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: S.lin('map', 14), transform: 'translateY(-40px)'}}>
        <MapBase />
        <TestDots at="dots" dur={60} />
        <Pin x={MODS[1].x + MODS[1].w * 0.62} y={MODS[1].y + 4} t="valuable" at="p1" c={C.gold} />
        <Pin x={small.x + small.w / 2} y={small.y + 10} t="doable now" at="p2" c={C.teal} left />
        <Pin x={MODS[1].x + 30} y={MODS[1].y + MODS[1].h - 6} t="worth growing into" at="p3" c={C.violet} left />
        {S.on('prop') ? <div style={{position: 'absolute', left: prop.x - 10, top: prop.y - 10, width: prop.w + 20, height: prop.h + 20, borderRadius: 16, border: `5px solid ${C.teal}`, opacity: ring, transform: `scale(${1.3 - 0.3 * ring})`}} /> : null}
      </div>
      <Illus x={1600} y={168} t="for example" at="map" />
      <In at="dots" x={100} y={150} w={1100} from="left"><T s={40} w={800}>The best guide is already in your repository: <span style={{color: C.green}}>your tests</span></T></In>
      {S.on('prop') ? (
        <div style={{position: 'absolute', left: 280, top: 905, width: 1360, height: 110, opacity: S.lin('prop', 12)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#111318', border: `3px solid ${C.teal}`}} />
          <div style={{position: 'absolute', left: 26, top: 18, fontFamily: MONO, fontSize: 25, whiteSpace: 'pre', color: C.dim, opacity: 1 - swap, transform: `translateX(${-swap * 60}px)`}}>{'proptest! { fn decodes(x in any::<u16>()) { … } }'}</div>
          <div style={{position: 'absolute', left: 26, top: 18, fontFamily: MONO, fontSize: 25, whiteSpace: 'pre', color: C.text, opacity: swap, transform: `translateX(${(1 - swap) * 60}px)`}}><span style={{color: C.teal, fontWeight: 700}}>#[kani::proof]</span>{' fn decodes() { let x: u16 = '}<span style={{color: C.violet, fontWeight: 700}}>kani::any()</span>{'; … }'}</div>
          <div style={{position: 'absolute', left: 26, top: 62, fontFamily: FONT, fontSize: 25, fontStyle: 'italic', fontWeight: 600, color: C.teal, opacity: swap}}>it already says "for all inputs"</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 6-8-1 · Where proof pays
const DrawPath: React.FC<{d: string; at: string; len?: number; c?: string; w?: number; dash?: boolean}> = ({d, at, len = 900, c = C.text, w = 6, dash}) => {
  const S = useS();
  const p = S.ease(at, 26, 4);
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? '14 12' : `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} opacity={dash ? p : 1} />;
};
export const S0202: React.FC = () => {
  const S = useS();
  const tiles = [
    {at: 't1', t: 'untrusted input', c: C.red},
    {at: 't2', t: 'unsafe code', c: C.orange},
    {at: 't3', t: 'a complex implementation of a simple idea', c: C.violet},
    {at: 't4', t: 'where testing feels hopeless', c: C.slate},
  ];
  const W = 400, X0 = 110, G = 37, Y = 200, H = 440;
  const cut = S.ease('snip', 20, 30);
  const ops = ['push', 'pop', 'push', 'insert', 'pop', 'push', 'remove', 'push', 'pop', 'insert', 'push', 'pop', '…'];
  return (
    <>
      {tiles.map((tl, i) => (
        <In key={i} at={tl.at} x={X0 + i * (W + G)} y={Y} w={W} h={H} from="up">
          <Card color={tl.c} pad="20px 24px">
            <svg width={352} height={230} style={{display: 'block'}}>
              {i === 0 ? <>
                <DrawPath d="M176 10 V220" at={tl.at} c={rgba(C.slate, 0.8)} w={4} dash />
                <DrawPath d="M20 115 H300" at={tl.at} c={tl.c} w={8} len={300} />
                <polygon points="300,100 330,115 300,130" fill={tl.c} opacity={S.lin(tl.at, 8, 22)} />
                <text x={40} y={90} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>outside</text>
                <text x={196} y={90} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700}>your code</text>
                <rect x={200} y={150} width={140} height={60} rx={8} fill={rgba(C.blue, 0.14)} stroke={C.red} strokeWidth={3} opacity={S.lin(tl.at, 10, 26)} />
                <text x={270} y={188} fill={C.text} fontFamily={MONO} fontSize={20} textAnchor="middle" opacity={S.lin(tl.at, 10, 26)}>header.rs</text>
              </> : i === 1 ? <>
                <DrawPath d="M60 40 H292 V190 H60 Z" at={tl.at} c={C.blue} len={800} />
                {Array.from({length: 7}, (_, k) => <path key={k} d={`M${60 + k * 40} 100 l30 0 l-14 32 l-30 0 Z`} fill={k % 2 ? '#16181d' : C.gold} opacity={S.lin(tl.at, 8, 12 + k * 2)} />)}
                <text x={176} y={175} fill={C.orange} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle" opacity={S.lin(tl.at, 8, 20)}>unsafe {'{ … }'}</text>
              </> : i === 2 ? <>
                <DrawPath d="M20 200 C 60 20, 120 220, 150 90 S 230 10, 200 160 S 300 220, 330 40" at={tl.at} c={tl.c} len={1100} />
                <DrawPath d="M20 200 L330 40" at={tl.at} c={C.green} w={5} len={360} />
                <circle cx={330} cy={40} r={10} fill={C.text} opacity={S.lin(tl.at, 8, 24)} />
              </> : <>
                <DrawPath d="M150 20 V170 A26 26 0 0 0 202 170 V20" at={tl.at} c={tl.c} len={460} />
                <text x={176} y={225} fill={C.text} fontFamily={FONT} fontSize={52} fontWeight={800} textAnchor="middle" opacity={S.lin(tl.at, 10, 20)}>∞</text>
              </>}
            </svg>
            <T s={30} w={800} lh={1.15} style={{marginTop: 14}}>{tl.t}</T>
          </Card>
        </In>
      ))}
      {/* the caveat: a long random tape snipped to a short bounded one */}
      {S.on('snip') ? (
        <div style={{position: 'absolute', left: 110, top: 690, width: 1700, opacity: S.lin('snip', 12)}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.violet, marginBottom: 14}}>under tile 3: a random list of operations, checked against a simple model</div>
          <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
            {ops.map((o, k) => {
              const gone = k >= 3 ? cut : 0;
              return <div key={k} style={{fontFamily: MONO, fontSize: 24, color: C.text, background: rgba(C.violet, 0.14), border: `2px solid ${rgba(C.violet, 0.6)}`, borderRadius: 8, padding: '6px 12px', opacity: 1 - gone, transform: `translateY(${gone * 40}px)`}}>{o}</div>;
            })}
          </div>
          {S.on('snip', 24) ? <div style={{position: 'absolute', left: 3 * 102 + 10, top: 40, fontSize: 52, color: C.gold, transform: `rotate(${-30 + 30 * S.ease('snip', 10, 24)}deg)`}}>✂</div> : null}
        </div>
      ) : null}
      <Cap at="snip" d={44} y={880} c={C.violet}>Kani wants short, bounded sequences</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-9-1 · Start here, and what to avoid
const Rough: React.FC<{amount: number; w: number; h: number; c: string; children: React.ReactNode; seed: number}> = ({amount, w, h, c, children, seed}) => (
  <>
    <Fx x={0} y={0} w={w + 30} h={h + 30} effects={amount > 0.02 ? [roughenEdges({amount, border: 4 + 12 * amount, scale: 0.12, seed})] : []}>
      <div style={{position: 'absolute', left: 15, top: 15, width: w, height: h, boxSizing: 'border-box', borderRadius: 14, background: rgba(c, 0.14), border: `3px solid ${rgba(c, 0.8)}`}} />
    </Fx>
    {/* the text sits above the frayed card, so it stays readable */}
    <div style={{position: 'absolute', left: 15, top: 15, width: w, height: h, display: 'flex', alignItems: 'center', padding: '0 22px', boxSizing: 'border-box', color: C.text}}>{children}</div>
  </>
);
export const S0203: React.FC = () => {
  const S = useS();
  const start = [['s1', 'few dependencies'], ['s2', 'your dependencies themselves'], ['s3', 'well-tested code']];
  const avoid = [['n1', 'many loops, nested'], ['n2', 'unbounded lists and trees'], ['n3', 'I/O'], ['n4', 'deep call graphs'], ['n5', 'global state']];
  const peel = S.ease('peel', 24, 10);
  const slide = S.ease('peel', 26, 34);
  const H = 84, W = 760;
  return (
    <>
      <In at={0} x={110} y={150} from="left"><T s={44} w={800} c={C.green}>start here</T></In>
      <In at="n1" d={-30} x={1000} y={150} from="left"><T s={44} w={800} c={C.amber}>not yet</T></In>
      {start.map(([k, t], i) => (
        <In key={k} at={k} x={95} y={210 + i * (H + 18)} w={W + 30} h={H + 30} from="left">
          <Rough amount={0} w={W} h={H} c={C.green} seed={i}><T s={34} w={700}>{t}</T></Rough>
        </In>
      ))}
      {avoid.map(([k, t], i) => (
        <In key={k} at={k} x={985} y={210 + i * (H + 18)} w={W + 30} h={H + 30} from="left">
          <Rough amount={S.ease(k, 24, 6)} w={W} h={H} c={C.amber} seed={i * 37 + 11}><T s={34} w={700}>{t}</T></Rough>
        </In>
      ))}
      {/* the I/O card comes back and splits: an orange shell and a blue core that is provable */}
      {S.on('peel') ? (
        <div style={{position: 'absolute', left: mix(660, 110, slide), top: mix(780, 540, slide), opacity: S.lin('peel', 10)}}>
          <div style={{display: 'flex', gap: 14 + 30 * peel, alignItems: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 26, color: C.orange, background: rgba(C.orange, 0.12), border: `3px solid ${C.orange}`, borderRadius: 14, padding: '18px 22px', opacity: 1 - slide, transform: `translateX(${-peel * 30}px)`}}>read socket · write file</div>
            <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, borderRadius: 14, padding: '18px 22px'}}>{'fn decode(&[u8])'}</div>
          </div>
        </div>
      ) : null}
      <Cap at="peel" d={40} y={900}>pull the I/O out, and the pure part can be proved</Cap>
    </>
  );
};
