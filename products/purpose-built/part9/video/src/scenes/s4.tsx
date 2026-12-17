// Scenes for section 4: A difficult goal: 17 Hz (S4-1, S4-2, S4-3, S4-4)
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Reg, Lb, Tx, Draw, Pill, Header, Footnote, Flowchart, FC_MINI, CodeCard, Led, lerp, clamp01, mix, txt, usePulse} from '../motifs';

/** The corner flowchart. */
export const Corner: React.FC<{water?: Record<string, number>; lit?: Record<string, number>; shut?: Record<string, number>; o?: number; t: number}> = ({water, lit, shut, o = 1, t}) => (
  <Flowchart x={FC_MINI.x} y={FC_MINI.y} k={FC_MINI.k} mini water={water} lit={lit} shut={shut} o={o} t={t} />
);

const Mono: React.FC<{at: string; x: number; y: number; s?: number; c?: string; out?: string; dim?: string; children?: React.ReactNode}> = ({at, x, y, s = 44, c = C.text, out, dim, children}) => (
  <Lb at={at} out={out} dim={dim} x={x} y={y} s={s} c={c} mono align="center" w={1200}>{children}</Lb>
);
const gold = (t: React.ReactNode) => <span style={{color: C.gold}}>{t}</span>;

// S4-1: the seam failing on 235,294.1, a loose remainder crumb
export const F13: React.FC = () => {
  const S = useS();
  const pulse = usePulse();
  const XC = 1290;
  const corner = S.ease('0.40s', 20);
  const running = S.on('7.44s') && !S.on('12.80s');
  const tail = running ? String(Math.floor((S.f * 7919) % 9000) + 1000).slice(0, 3) : '';
  const seam = S.ease('12.80s', 14);
  const crumb = S.ease('13.40s', 24);
  const ph2 = S.ease('s3', 16);
  const nl1 = S.ease('26.60s', 10);
  const m1 = S.ease('26.60s', 14);
  const m2 = S.ease('38.48s', 14);
  return (
    <>
      <H color={C.gold} at="0.10s">17 Hz: no clean split</H>
      <Header />
      <Svg>
        <g opacity={corner} transform={`translate(${(1 - corner) * 120} ${(1 - corner) * -120})`}>
          <Corner t={S.f} shut={{g1: S.ease('14.40s', 10)}} water={{e0: S.ease('14.40s', 10), e1n: S.ease('16.32s', 20), eb1: S.ease('29.48s', 16), e2y: S.ease('29.48s', 16, 10)}} lit={{b1: S.ease('18.08s', 10) * (1 - S.ease('s3', 10)), g2: pulse('29.48s', 30)}} />
        </g>
      </Svg>
      <In at="1.36s" x={100} y={250} w={600}><Pill c={C.gold} s={32} mono>{S.on('3.44s') ? '17 Hz interrupt' : '8.5 Hz'}</Pill>{S.on('3.44s') ? <span style={{...txt(26, 600, C.dim), marginLeft: 12}}>(8.5 Hz blink × 2)</span> : null}</In>
      <Lb at="29.48s" x={100} y={340} s={28} c={C.lilac} mono>prescaler 923</Lb>
      {/* phase 1 */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - ph2}}>
        <Mono at="6.28s" x={XC} y={300}>4,000,000 / 17{S.on('7.44s') ? <> = <span style={{color: C.gold, position: 'relative'}}>235,294<span style={{display: 'inline-block', color: C.gold, opacity: 1 - crumb, transform: `translate(${crumb * 30}px, ${crumb * 140}px) rotate(${crumb * 40}deg)`}}>.1…{tail ? <span style={{color: rgba(C.gold, 0.5)}}>{tail}</span> : null}</span></span></> : null}</Mono>
        <Svg>
          {seam > 0 ? <g>
            <line x1={XC + 255} y1={232} x2={XC + 255} y2={lerp(232, 300, seam)} stroke={C.red} strokeWidth={5} />
            {S.on('13.10s') ? <circle cx={XC + 255} cy={300} r={10 + 10 * pulse('13.10s', 14)} fill="none" stroke={C.red} strokeWidth={3} /> : null}
          </g> : null}
        </Svg>
        <Lb at="12.80s" x={XC + 255} y={190} s={28} c={C.red} align="center" w={600}>won't split cleanly</Lb>
        <Mono at="20.64s" x={XC} y={450}>4,000,000 / (17 × 255){S.on('23.64s') ? gold(' = 922.72') : null}</Mono>
        <Svg>
          {nl1 > 0 ? <g opacity={nl1}>
            <line x1={900} y1={600} x2={1500} y2={600} stroke={C.gold} strokeWidth={4} />
            {[900, 1500].map(x => <line key={x} x1={x} y1={584} x2={x} y2={616} stroke={C.gold} strokeWidth={4} />)}
            <circle cx={lerp(900 + 0.72 * 600, 1500, m1)} cy={600} r={13} fill={C.gold} />
            <Tx x={900} y={656} s={30} c={C.text} mono a="middle">922</Tx>
            <Tx x={1500} y={656} s={30} c={C.text} mono a="middle">923</Tx>
          </g> : null}
          {S.on('29.48s') ? <g opacity={S.ease('29.48s', 12)}><Reg x={1090} y={740} n={10} cw={42} ch={46} bits={923} /></g> : null}
        </Svg>
        <Lb at="29.48s" x={1080} y={750} s={28} c={C.lilac} align="right" w={400}>prescaler, 10 bits</Lb>
        <Lb at="29.48s" d={6} x={1530} y={850} s={28} c={C.green} align="center" w={500}>✓ fits under 1,023</Lb>
      </div>
      {/* phase 2 */}
      <Mono at="30.88s" x={XC} y={260}>4,000,000 / (17 × 923) = {gold('254.92')}</Mono>
      <Svg>
        {S.on('30.88s') ? <g opacity={S.ease('31.50s', 12)}>
          <line x1={1000} y1={390} x2={1600} y2={390} stroke={C.gold} strokeWidth={4} />
          {[1000, 1600].map(x => <line key={x} x1={x} y1={374} x2={x} y2={406} stroke={C.gold} strokeWidth={4} />)}
          <circle cx={lerp(1000 + 0.92 * 600, 1600, m2)} cy={390} r={13} fill={C.gold} />
          <Tx x={1000} y={444} s={30} c={C.text} mono a="middle">254</Tx>
          <Tx x={1600} y={444} s={30} c={C.text} mono a="middle">255</Tx>
        </g> : null}
      </Svg>
      <Mono at="41.16s" x={XC} y={500}>4,000,000 / (923 × 255){S.on('42.40s') ? gold(' = 16.995 Hz') : null}</Mono>
      <Mono at="45.40s" x={XC} y={640} s={40}>error % = 100 × |goal − actual| / goal</Mono>
      <Mono at="46.92s" x={XC} y={730} s={40}>= 100 × |17 − 16.995|{S.on('48.04s') ? ' / 17' : ''}{S.on('49.64s') ? gold(' = 0.030%') : null}</Mono>
      <Footnote />
    </>
  );
};

// S4-2: a ruler of prescalers, error bars to scale, the doubling arrow hitting a wall at 1,023
export const F14: React.FC = () => {
  const S = useS();
  const R0 = 760, R1 = 1700, RY = 520;
  const ruler = S.ease('1.04s', 20);
  const mk = S.ease('4.32s', 60);
  const K = 9000; // px per percent
  const b1 = S.ease('19.44s', 20), b2 = S.ease('23.44s', 16);
  const ar = S.ease('26.88s', 12);
  const stretch = S.ease('29.68s', 16);
  const past = S.ease('30.32s', 18);
  const wall = S.ease('33.44s', 10);
  const ax = lerp(R0 + 40, lerp(R0 + 300, 1850, past), Math.max(stretch, past > 0 ? 1 : 0)) ;
  const axEnd = ar > 0 ? (S.on('29.68s') ? ax : R0 + 40 + 80 * ar) : R0;
  return (
    <>
      <H color={C.gold} at="0.10s">Both ends of the range</H>
      <Header />
      <Svg>
        <g opacity={1}>
          <Corner t={S.f} shut={{g1: 1, g4: S.ease('36.64s', 10)}} water={{e0: 1, e1n: 1, eb1: 1, e2y: 1, eb2: 1, e3n: 1, e4n: S.ease('38.72s', 24)}} lit={{bf: S.ease('38.72s', 24, 10)}} />
        </g>
        {ruler > 0 ? <g opacity={ruler}>
          <line x1={R0} y1={RY} x2={R0 + (R1 - R0) * ruler} y2={RY} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
          {Array.from({length: 11}, (_, i) => <line key={i} x1={R0 + i * (R1 - R0) / 10} y1={RY - (i % 5 === 0 ? 18 : 10)} x2={R0 + i * (R1 - R0) / 10} y2={RY + (i % 5 === 0 ? 18 : 10)} stroke={C.gold} strokeWidth={3} opacity={clamp01(ruler * 11 - i)} />)}
        </g> : null}
        {S.on('4.32s') ? <polygon points={`${lerp(R0, R1, mk)},${RY - 26} ${lerp(R0, R1, mk) - 14},${RY - 50} ${lerp(R0, R1, mk) + 14},${RY - 50}`} fill={C.lilac} /> : null}
        {b1 > 0 ? <rect x={R0 - 22} y={RY - 30 - 0.0301 * K * b1 * 0.9} width={44} height={0.0301 * K * b1 * 0.9} rx={6} fill={C.red} /> : null}
        {b2 > 0 ? <rect x={R1 - 22} y={RY - 30 - 0.00175 * K * b2 * 0.9} width={44} height={Math.max(3, 0.00175 * K * b2 * 0.9)} rx={4} fill={C.red} /> : null}
        {/* the doubling arrow */}
        {ar > 0 ? <g opacity={ar}>
          <line x1={R0} y1={810} x2={Math.min(axEnd, wall > 0 ? R1 : 9999)} y2={810} stroke={rgba(C.lilac, 0.8)} strokeWidth={6} strokeDasharray="14 10" />
          {wall > 0 && axEnd > R1 ? <line x1={R1} y1={810} x2={axEnd} y2={810} stroke={rgba(C.red, 0.5 * (1 - wall))} strokeWidth={6} strokeDasharray="14 10" /> : null}
          <polygon points={`${wall > 0 ? R1 - 4 : axEnd},810 ${(wall > 0 ? R1 - 4 : axEnd) - 22},796 ${(wall > 0 ? R1 - 4 : axEnd) - 22},824`} fill={C.lilac} />
        </g> : null}
        {wall > 0 ? <rect x={R1 + 2} y={740} width={16} height={140} rx={4} fill={C.red} opacity={wall} transform={`translate(${(1 - wall) * 20} 0)`} /> : null}
      </Svg>
      <Lb at="1.04s" x={(R0 + R1) / 2} y={RY + 40} s={28} c={C.gold} align="center" w={600}>prescalers that work</Lb>
      <Lb at="1.04s" x={R0} y={RY + 40} s={30} c={C.text} mono align="center" w={200}>923</Lb>
      <Lb at="1.04s" x={R1} y={RY + 40} s={30} c={C.text} mono align="center" w={200}>1,023</Lb>
      <Lb at="2.32s" x={R0 - 40} y={RY + 90} s={30} c={C.lilac} mono>923 × 255 · 16.995 Hz · 0.030%</Lb>
      <Lb at="10.24s" x={R1 + 10} y={RY + 140} s={30} c={C.lilac} mono align="right" w={900}>
        1,023 × 230{S.on('12.72s') ? ' · 17.0003 Hz' : ''}{S.on('17.20s') ? ' · 0.002%' : ''}
      </Lb>
      <Lb at="19.44s" x={R0 + 40} y={RY - 300} s={28} c={C.red} wt={700}>error</Lb>
      <Lb at="24.32s" x={R1 - 40} y={RY - 110} s={28} c={C.dim} align="right" w={600}>bars to scale</Lb>
      <Lb at="26.88s" x={R0 - 30} y={790} s={30} c={C.lilac} mono align="right" w={400}>923 × 2</Lb>
      <Lb at="30.32s" x={1250} y={746} s={32} c={C.lilac} mono align="center" w={600}>= 1,846</Lb>
      <Lb at="33.44s" x={R1 - 20} y={890} s={30} c={C.red} align="right" w={800}>the register stops at 1,023</Lb>
      <Footnote />
    </>
  );
};

// S4-3: a cursor sweep that leaves one error bar per prescaler on the ruler
const BF = Array.from({length: 101}, (_, i) => { const p = 923 + i; const c = Math.round(4e6 / (17 * p)); const a = 4e6 / (p * c); return {p, c, e: Math.abs(17 - a) / 17 * 100}; });
export const F15: React.FC = () => {
  const S = useS();
  const R0 = 300, R1 = 1760, RY = 900, K = 1400;
  const step = (R1 - R0) / 100;
  const rl = S.ease('15.76s', 16);
  const sw = S.lin('17.68s', S.at('18.80s') - S.at('17.68s') + 6);
  const few = S.on('22.16s');
  const best = S.ease('24.00s', 12);
  const dimOthers = S.ease('43.84s', 14);
  const lit = [S.on('4.40s') ? 0 : -1, S.on('9.28s') ? 1 : -1, S.on('10.96s') ? 2 : -1, S.on('13.04s') ? 3 : -1].filter(x => x >= 0);
  const cur = lit.length ? [lit[lit.length - 1]] : [];
  const bx = R0 + (997 - 923) * step;
  return (
    <>
      <H color={C.gold} at="0.10s">Brute force</H>
      <Header />
      <CodeCard at="3.20s" x={100} y={240} w={1000} s={27} lit={S.on('s1') ? [] : cur}
        lines={[{t: 'for prescaler in 923 … 1,023:'}, {t: '    compare = round(4,000,000 / (17 × prescaler))'}, {t: '    actual  = 4,000,000 / (prescaler × compare)'}, {t: '    keep the smallest |17 − actual|'}]} />
      <Svg>
        {rl > 0 ? <g opacity={rl}>
          <line x1={R0} y1={RY} x2={R1} y2={RY} stroke={C.gold} strokeWidth={4} />
          {BF.map((b, i) => <line key={i} x1={R0 + i * step} y1={RY} x2={R0 + i * step} y2={RY + (i % 10 === 0 ? 16 : 8)} stroke={rgba(C.gold, 0.7)} strokeWidth={2} />)}
        </g> : null}
        {BF.map((b, i) => {
          const x = R0 + i * step;
          const sx = lerp(R0, R1, sw);
          if (sw <= 0 || x > sx + 0.5) return null;
          const special = [997, 930, 1023, 945].includes(b.p);
          const isBest = b.p === 997;
          const col = isBest && best > 0 ? mix(C.lilac, C.green, best) : few && special ? C.gold : C.lilac;
          const o = isBest ? 1 : 1 - 0.75 * dimOthers;
          const h = Math.max(3, b.e * K);
          return <rect key={i} x={x - 4.5} y={RY - 4 - h} width={9} height={h} rx={2} fill={col} opacity={o} />;
        })}
        {sw > 0 && sw < 1 ? <line x1={lerp(R0, R1, sw)} y1={RY - 330} x2={lerp(R0, R1, sw)} y2={RY + 10} stroke={C.gold} strokeWidth={3} /> : null}
        {S.on('20.60s') ? <line x1={R0} y1={RY - 4 - 0.1 * K} x2={R1} y2={RY - 4 - 0.1 * K} stroke={rgba(C.text, 0.7)} strokeWidth={2.5} strokeDasharray="10 8" opacity={S.ease('20.60s', 10) * (1 - 0.6 * dimOthers)} /> : null}
        {best > 0 ? <g opacity={best}>
          <line x1={bx} y1={RY - 20} x2={bx} y2={RY - 330} stroke={C.green} strokeWidth={2} strokeDasharray="5 5" />
        </g> : null}
      </Svg>
      <Lb at="15.76s" x={R0} y={RY + 26} s={26} c={C.text} mono align="center" w={200}>923</Lb>
      <Lb at="15.76s" x={R1} y={RY + 26} s={26} c={C.text} mono align="center" w={200}>1,023</Lb>
      <Lb at="15.76s" x={(R0 + R1) / 2} y={RY + 26} s={26} c={C.gold} align="center" w={700}>101 prescalers, one error bar each</Lb>
      <Lb at="20.60s" x={R0 - 16} y={RY - 4 - 0.1 * K - 18} s={26} c={C.text} mono align="right" w={300}>0.1%</Lb>
      <Lb at="24.00s" x={bx} y={RY - 372} s={30} c={C.green} mono align="center" w={200}>997</Lb>
      <In at="28.56s" x={1160} y={250} w={660}>
        <div style={{boxSizing: 'border-box', padding: '18px 26px', borderRadius: 18, border: `3px solid ${C.green}`, background: rgba(C.green, 0.08), ...txt(36, 700, C.text, true), lineHeight: 1.5}}>
          <div style={{color: C.text}}>997 × 236{S.on('30.00s') ? <span style={{color: C.gold}}> = 235,292</span> : null}</div>
          {S.on('34.00s') ? <div style={{...txt(28, 600, C.dim), opacity: S.ease('34.00s', 10)}}>ideal 235,294.1 · <span style={{color: C.gold}}>≈ 2 away</span></div> : null}
          {S.on('36.32s') ? <div style={{color: C.text}}>17.00015 Hz{S.on('40.80s') ? <span style={{color: C.green}}> · 0.0009%</span> : null}</div> : null}
        </div>
      </In>
      <Footnote />
    </>
  );
};

// S4-4: three answers round a blinking LED dissolving into the same blocks (radialProgressivePixelate)
export const F16: React.FC = () => {
  const S = useS();
  const blink = S.on('18.68s') ? Math.floor((S.f - S.at('18.68s')) / 8) % 2 : 0;
  const px = S.ease('20.48s', S.at('21.60s') - S.at('20.48s'));
  const clr = S.ease('23.12s', S.at('23.70s') - S.at('23.12s'));
  const blk = Math.max(1, 1 + 39 * px * (1 - clr));
  const fxOn = S.on('20.48s') && !S.on('23.70s');
  const ok = S.ease('29.56s', 10);
  const FY = 200, FH = 750, LX = 960, LY = 790;
  const card = (i: number, title: string, at: string, rows: React.ReactNode) => (
    <div style={{position: 'absolute', left: 150 + i * 560, top: 300 - FY, width: 500, height: 270, boxSizing: 'border-box', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.lilac, 0.6)}`, borderTop: `6px solid ${C.lilac}`, padding: '20px 26px', opacity: S.ease(at, 14, i * 5)}}>
      <div style={{...txt(32, 700, C.text), marginBottom: 14}}>{title}</div>
      {rows}
      {ok > 0 ? <div style={{position: 'absolute', right: 20, top: 16, ...txt(44, 800, C.green), opacity: ok}}>✓</div> : null}
    </div>
  );
  return (
    <>
      <H color={C.gold} at="0.10s">Decide what error you can live with</H>
      <Header />
      <Fx x={0} y={FY} w={1920} h={FH} effects={fxOn ? [radialProgressivePixelate({center: [LX / 1920, (LY - FY) / FH], width: 1.6, height: 1.6, start: 0.06, startBlockSize: 1, endBlockSize: blk})] : []}>
        {card(0, 'minimum prescaler', '1.12s', <>
          {S.on('3.68s') ? <div style={txt(30, 600, C.dim)}>1 division</div> : null}
          {S.on('5.04s') ? <div style={txt(48, 700, C.gold, true)}>0.030%</div> : null}
        </>)}
        {card(1, 'maximum prescaler', '1.12s', <>
          {S.on('7.12s') ? <div style={txt(30, 600, C.dim)}>1 more division</div> : null}
          {S.on('9.60s') ? <div style={txt(48, 700, C.gold, true)}>0.002%</div> : null}
        </>)}
        {card(2, 'brute force', '1.12s', <>
          {S.on('16.56s') ? <div style={txt(30, 600, C.dim)}>a script, and your time</div> : null}
          {S.on('10.72s') ? <div style={{...txt(48, 700, C.gold, true), transform: `scale(${1 + 0.15 * Math.sin(clamp01(S.lin('13.04s', 14)) * Math.PI)})`, transformOrigin: 'left center'}}>0.0009%</div> : null}
        </>)}
        {S.on('18.68s') ? <svg width={1920} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
          <g opacity={S.ease('18.68s', 10)}><Led x={LX} y={LY - FY} r={34} on={blink} /></g>
        </svg> : null}
      </Fx>
      <Lb at="20.48s" out="23.84s" x={LX} y={880} s={32} c={C.text} it align="center" w={800}>at a blink, all the same</Lb>
      <In at="24.84s" x={560} y={620} w={800}>
        <div style={{textAlign: 'center'}}>
          <Pill c={C.slate} s={34}>error: a requirement{S.on('27.04s') ? <span style={{color: C.gold}}> · your limit: 0.1%</span> : null}</Pill>
        </div>
      </In>
      {S.on('27.04s') ? <Illus x={1380} y={630} t="for example" /> : null}
      <Footnote />
    </>
  );
};
