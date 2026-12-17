// Mutable borrows: slides 7-1, 7-2, 8-1, 8-2, 8-3.
import React from 'react';
import {starburst} from '@remotion/effects/starburst';
import {C, FONT, MONO, rgba, useS, In, T, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, geo, ly, Mark, Head, Cap, mix, clamp01, bell} from '../base';
import {Ledger, Tile, FaceCard, RS, INCR} from '../motifs';

// ---------------------------------------------------------------- 7-1 · nowhere to point
export const S0301: React.FC = () => {
  const S = useS();
  const reach = S.ease('arrow', 30, 20);
  const dust = S.lin('dust', 30);
  const x0 = 330, y0 = 600, x1 = 980, y1 = 600;
  const tipX = mix(x0, x1, reach);
  return (
    <>
      <Head at="arrow">The mutable borrow</Head>
      <div style={{position: 'absolute', left: 0, top: 470, width: 1460, height: 520, background: 'linear-gradient(180deg, #2a3038, #23282f)', opacity: 0.9 * S.lin('arrow', 14)}} />
      <In at="arrow" x={100} y={480} from="fade"><T s={28} w={800} c={C.violet} style={{letterSpacing: 3, textTransform: 'uppercase'}}>logic</T></In>
      <Src x={100} y={220} w={560} s={30} title="for example" lines={[{t: 'let r = &mut a;'}, {t: '*r = 7;'}]} at="arrow" />
      <In at="arrow" x={190} y={555} from="pop"><div style={{width: 110, height: 90, borderRadius: 14, border: `3px solid ${C.text}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text}}>r</div></In>
      {/* the memory cell that isn't there */}
      <div style={{position: 'absolute', left: x1 + 10, top: 545, width: 170, height: 110, borderRadius: 14, border: `3px dashed ${rgba(C.dim, 0.35 * (1 - dust))}`, opacity: S.lin('arrow', 10, 20)}} />
      {S.on('arrow', 20) ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={x0} y1={y0} x2={tipX - 18} y2={y1} stroke={C.text} strokeWidth={6} strokeLinecap="round" opacity={1 - 0.7 * dust} />
          {dust < 0.05 ? <polygon points={`${tipX},${y1} ${tipX - 30},${y1 - 16} ${tipX - 30},${y1 + 16}`} fill={C.text} /> : null}
          {dust > 0 ? Array.from({length: 46}, (_, i) => {
            const a = rnd(`a${i}`) * Math.PI * 2, r = 10 + rnd(`r${i}`) * 110 * dust;
            return <circle key={i} cx={x1 + Math.cos(a) * r} cy={y1 + Math.sin(a) * r * 0.6 + dust * 40 * rnd(`g${i}`)} r={2 + rnd(`s${i}`) * 3.5} fill="#ecebe4" opacity={(1 - dust) * 0.9} />;
          }) : null}
        </svg>
      ) : null}
      <Cap at="dust" d={20} x={100} y={760} w={1340} c={C.dim} s={34}>no addresses in logic</Cap>
      <Ledger stage={6} />
    </>
  );
};

// ---------------------------------------------------------------- 7-2 · a value and a face-down card
export const S0302: React.FC = () => {
  const S = useS();
  const u = S.ease('under', 20);
  return (
    <>
      <Head at="pair">A current value, and a final one</Head>
      <In at="pair" x={260} y={360} from="up"><div style={{position: 'relative', width: 200, height: 220}}><Tile x={0} y={0} v="5" w={150} h={200} s={72} /></div></In>
      <In at="pair" d={20} x={560} y={360} from="up"><div style={{position: 'relative', width: 200, height: 220}}><FaceCard x={0} y={0} w={150} h={200} /></div></In>
      <In at="pair" x={200} y={600} w={270} from="fade"><T s={28} w={700} center>current value</T><T s={30} w={700} c={C.dim} center style={{fontFamily: MONO, marginTop: 6}}>*x</T></In>
      <In at="pair" d={20} x={500} y={600} w={270} from="fade"><T s={28} w={700} c={C.violet} center>final value</T><T s={30} w={700} c={C.violet} center style={{fontFamily: MONO, marginTop: 6}}>^x</T></In>
      {u > 0 ? <>
        <div style={{position: 'absolute', left: 540, top: 692, width: 190 * u, height: 4, borderRadius: 2, background: C.violet}} />
        <div style={{position: 'absolute', left: 380, top: 712, width: 520, whiteSpace: "nowrap", textAlign: 'center', opacity: u, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>the last value ever written through it</div>
        <div style={{position: 'absolute', left: 460, top: 756, width: 360, textAlign: "center", opacity: S.lin("under", 12, 24), fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.violet}}>the prophecy</div>
      </> : null}
      <In at="slot" x={870} y={360} from="fade">
        <div style={{width: 150, height: 200, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${rgba(C.dim, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, textAlign: 'center'}}>id<br />(later)</div>
      </In>
      <Ledger stage={6} />
    </>
  );
};

// ---------------------------------------------------------------- 8-1 / 8-2 / 8-3 · the borrow in action
const CX0 = 100, CY0 = 240, CS = 34;
const PX = 760, PY = 330;
/** Borrow r of a, laid out the same in 8-1, 8-2 and 8-3. */
const Borrow: React.FC<{cur: string; flip: number; fin: string; link: number; solid: number; aVal: string; glow?: number}> = ({cur, flip, fin, link, solid, aVal, glow = 0}) => (
  <>
    <div style={{position: 'absolute', left: PX - 10, top: PY - 90, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>r</div>
    <Tile x={PX} y={PY} v={cur} label="current" />
    <FaceCard x={PX + 150} y={PY} v={fin} flip={flip} label="final" glow={glow} />
    {link > 0 ? (
      <>
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: link}}>
          <path d={`M${PX + 60},${PY + 410} C ${PX + 60},${PY + 300} ${PX + 205},${PY + 300} ${PX + 205},${PY + 160}`} fill="none" stroke={solid > 0.5 ? C.violet : rgba(C.violet, 0.85)} strokeWidth={4} strokeDasharray={solid > 0.5 ? undefined : '8 10'} />
        </svg>
        <div style={{position: 'absolute', left: PX, top: PY + 410, opacity: link}}>
          <div style={{width: 130, height: 100, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.text}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>
            <span>a</span>{aVal ? <span style={{color: C.violet}}>{aVal}</span> : null}
          </div>
        </div>
      </>
    ) : null}
  </>
);
export const S0303: React.FC = () => {
  const S = useS();
  const lk = S.lin('link', 14);
  return (
    <>
      <Head at="lay">Guess now, settle later</Head>
      <Src x={CX0} y={CY0} w={520} s={CS} title="for example" lines={RS} at="lay" hl={[{at: 'lay', a: 1, b: 1}]} />
      {S.on('lay', 10) ? <div style={{opacity: S.lin('lay', 12, 10)}}><Borrow cur="5" flip={0} fin="" link={lk} solid={0} aVal="" /></div> : null}
      <In at="link" d={14} x={PX + 160} y={PY + 430} w={520} from="fade"><T s={28} w={600} c={C.violet}><span style={{fontFamily: MONO}}>a</span> = whatever this turns out to be</T></In>
      <Ledger stage={6} />
    </>
  );
};
export const S0304: React.FC = () => {
  const S = useS();
  const g = geo(CS, true);
  const cur = S.on('w2') ? '9' : S.on('w1') ? '7' : '5';
  const flip = S.ease('turn', 18, 6);
  const burst = S.on('turn', 4) ? bell(clamp01((S.f - S.at('turn', 4)) / 40)) : 0;
  const solid = S.lin('solid', 8);
  const lastP = S.ease('last', 14);
  const lastY = CY0 + ly(CS, 2) + g.lh - 4;
  return (
    <>
      <Head>Guess now, settle later</Head>
      <Src x={CX0} y={CY0} w={520} s={CS} title="for example" lines={RS} hl={[{at: 'w1', a: 2, b: 2, until: 'w2'}, {at: 'w2', a: 3, b: 3, until: 'last'}]} />
      {lastP > 0 ? <>
        <div style={{position: 'absolute', left: CX0 + g.padL, top: lastY, width: 190 * lastP, height: 5, borderRadius: 3, background: C.gold}} />
        <div style={{position: 'absolute', left: CX0 + g.padL + 210, top: lastY - 18, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold, opacity: lastP}}>last use</div>
      </> : null}
      {burst > 0.01 ? (
        <Fx x={PX + 205 - 230} y={PY + 75 - 230} w={460} h={460} style={{opacity: 0.75 * burst, WebkitMaskImage: 'radial-gradient(circle, black 28%, transparent 68%)', maskImage: 'radial-gradient(circle, black 28%, transparent 68%)'}} effects={[starburst({rays: 18, colors: ['#ffbf5e', '#16181d'], rotation: (S.f * 0.6) % 360, smoothness: 0.3})]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      <Borrow cur={cur} flip={flip} fin="9" link={1} solid={solid} aVal={S.on('solid') ? '= 9' : ''} glow={burst} />
      <In at="turn" d={20} x={PX + 290} y={PY + 40} w={400} from="right"><T s={28} w={700} c={C.gold}>current = final</T><T s={24} w={600} c={C.dim} style={{marginTop: 4}}>resolving the borrow</T></In>
      {S.on('incr') ? (
        <In at="incr" x={1060} y={700} w={420} from="up">
          <div style={{boxSizing: 'border-box', width: 420, borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, padding: '14px 18px', fontFamily: MONO, fontSize: 22, lineHeight: 1.6, color: C.text}}>
            <div style={{color: C.violet}}>^x == *x + 1u32</div>
            <div>final = 5 + 1 = <span style={{color: C.gold, fontWeight: 700}}>6</span></div>
            <div>a == 6u32</div>
          </div>
        </In>
      ) : null}
      <Mark x={1440} y={784} at="incr" d={30} s={50} />
      <Ledger stage={7} at="turn" />
    </>
  );
};
export const S0305: React.FC = () => {
  const S = useS();
  const g = geo(CS, true);
  const flip = S.ease('a', 18, 4);
  const lastP = S.ease('a', 14, 30);
  const lastY = CY0 + ly(CS, 2) + g.lh - 4;
  return (
    <>
      <In at="q" x={100} y={140} w={1340} from="fade"><T s={40} w={800}>What is <span style={{fontFamily: MONO, color: C.violet}}>^r</span>, and when does Creusot learn it?</T></In>
      <Src x={CX0} y={CY0} w={520} s={CS} title="for example" lines={RS} at="q" />
      {lastP > 0 ? <>
        <div style={{position: 'absolute', left: CX0 + g.padL, top: lastY, width: 190 * lastP, height: 5, borderRadius: 3, background: C.gold}} />
        <div style={{position: 'absolute', left: CX0 + g.padL + 210, top: lastY - 18, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold, opacity: lastP}}>last use</div>
      </> : null}
      <In at="q" d={10} x={0} y={0} from="fade"><Borrow cur={S.on('a') ? '9' : '5'} flip={flip} fin="9" link={0} solid={0} aVal="" /></In>
      <Cap at="a" d={60} x={100} y={700} w={1340} s={32} c={C.text}>pinned after its last use, not when it's dropped</Cap>
      <Ring x={1680} y={800} />
      <Ledger stage={7} />
    </>
  );
};
