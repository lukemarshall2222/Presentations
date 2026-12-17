// Scenes for section 2: Built here, runs there (S2-1, S2-2, S2-3)
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Panels, PL, PR, Hex, HEXW, FileI, Mark, RemoteI, TvI, CarI, Draw, lerp, clamp01, mix, bump, txt, WAX} from '../motifs';

// S2-1: an image cut as hex tiles that seat only in the target's cells
const R = 44;
const codeCell = (i: number) => ({x: PR.x + 110 + (i % 4) * HEXW(R) + (Math.floor(i / 4) % 2) * HEXW(R) / 2, y: PR.y + 200 + Math.floor(i / 4) * 1.5 * R});
const imgCell = (i: number) => ({x: 450 + (i % 3) * HEXW(R) + (Math.floor(i / 3) % 2) * HEXW(R) / 2, y: 590 + Math.floor(i / 3) * 1.5 * R});
export const F05: React.FC = () => {
  const S = useS();
  const tileIn = S.ease('8.40s', 16);
  const t0 = S.at('12.00s'), t1 = S.at('14.08s');
  const crook = S.ease('16.16s', 18);
  return (
    <>
      <H color={C.blue} at="0.30s">A cross-compiler</H>
      <Svg>
        {S.on('0.96s') ? <g opacity={S.lin('0.96s', 12)}><Panels /></g> : null}
        {S.on('0.96s') ? (
          <g opacity={S.lin('0.96s', 12, 6)}>
            <Tx x={PR.x + 40} y={PR.y + 120} s={28} c={C.dim} a="start" w={700}>code space</Tx>
            {Array.from({length: 12}, (_, i) => { const c = codeCell(i); return <Hex key={i} x={c.x} y={c.y} r={R} sw={2.5} />; })}
          </g>
        ) : null}
        {S.on('3.60s') ? <g opacity={S.lin('3.60s', 10)}><FileI x={190} y={390} w={150} h={170} name="source.c" ns={26} c={C.blue} /></g> : null}
        <Arrow x1={272} y1={380} x2={340} y2={380} at="6.20s" color={C.text} w={5} />
        <Arrow x1={545} y1={445} x2={545} y2={530} at="8.40s" color={C.text} w={5} />
        {/* the image: tiles cut to the target's cells */}
        {Array.from({length: 6}, (_, i) => {
          if (tileIn <= 0) return null;
          const a = imgCell(i), b = codeCell(i);
          const st = t0 + i * 5;
          const p = clamp01((S.f - st) / Math.max(1, (t1 - t0) - 6 * 5 + 18));
          const e = 1 - Math.pow(1 - p, 3);
          // ride along the load arrow, then drop into its cell
          const mx = lerp(a.x, b.x, e), my = lerp(a.y, b.y, e) - 60 * bump(e);
          return <Hex key={i} x={mx} y={my} r={R} fill={C.blue} fo={0.75} stroke={WAX} sw={2.5} o={tileIn} />;
        })}
        <Arrow x1={700} y1={630} x2={PR.x + 40} y2={520} at="11.28s" color={C.copper} w={10} bend={-40} />
        {/* this computer's own processor socket */}
        {S.on('15.28s') ? (
          <g opacity={S.lin('15.28s', 10)}>
            <rect x={130} y={800} width={140} height={140} rx={8} fill={rgba(C.text, 0.04)} stroke={rgba(C.text, 0.7)} strokeWidth={4} />
            <rect x={150} y={820} width={100} height={100} rx={4} fill="none" stroke={rgba(C.text, 0.3)} strokeWidth={2} strokeDasharray="6 6" />
          </g>
        ) : null}
        {S.on('16.16s') ? (
          <g>
            <g transform={`translate(${lerp(450, 200, crook)},${lerp(590, 870, crook)}) rotate(${17 * crook})`}><Hex x={0} y={0} r={R} fill={C.blue} fo={0.6} sw={2.5} /></g>
            <Mark x={300} y={820} o={S.lin('16.16s', 8, 16)} c={C.dim} s={0.9} />
          </g>
        ) : null}
      </Svg>
      <Lb at="6.20s" x={346} y={330} s={28} c={C.text} wt={700} style={{border: `3px solid ${rgba(C.text, 0.7)}`, borderRadius: 14, padding: '18px 22px', background: rgba(C.panel2, 0.8)}}>cross-compiler and linker</Lb>
      <Lb at="8.40s" x={420} y={686} s={26} c={C.dim} wt={600}>image for the processor</Lb>
      <Lb at="11.28s" x={800} y={440} s={26} c={C.copper} wt={700}>load code to processor</Lb>
      <Lb at="15.28s" x={110} y={752} s={24} c={C.dim} wt={600}>this computer's processor</Lb>
      <Lb at="17.84s" x={340} y={780} s={44} c={C.text} wt={800}>built here</Lb>
      <Lb at="18.96s" x={PR.x + 40} y={780} s={44} c={C.text} wt={800}>runs there</Lb>
      <In at="19.92s" x={340} y={856} from="left"><Pill c={C.slate} s={24}>from the chip's vendor, or on its list</Pill></In>
      <In at="25.84s" x={340} y={912} from="left"><Pill c={C.slate} s={24}>GNU tools, such as GCC</Pill></In>
      <Illus x={PR.x + 40} y={PR.y + PR.h - 60} t="illustration" at="8.40s" />
    </>
  );
};

// S2-2: a subset compiler pushing three C++ feature samples back out of its slot
const FEAT: [string, string][] = [['class D : public A, public B { … };', '12.96s'], ['throw', '14.60s'], ['template <typename T>', '15.20s']];
export const F06: React.FC = () => {
  const S = useS();
  const BX = 1000, BY = 330, BW = 440, BH = 250, SY = BY + BH / 2;
  const feedC = S.ease('4.80s', 18), feedP = S.ease('7.12s', 18);
  const lamp = Math.max(bump(clamp01((S.f - S.at('4.80s', 14)) / 18)), bump(clamp01((S.f - S.at('7.12s', 14)) / 18)));
  const open = S.ease('11.28s', 16);
  const listOut = S.ease('21.92s', 14);
  const big = S.ease('21.92s', 24);
  const red = Math.max(...FEAT.map(([, k]) => bump(clamp01((S.f - S.at(k, 10)) / 14))));
  return (
    <>
      <H color={C.blue} at="0.30s">C, sometimes C++</H>
      <Svg>
        {S.on('2.72s') ? (
          <g opacity={S.lin('2.72s', 10)}>
            <rect x={BX} y={BY} width={BW} height={BH} rx={22} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={4} />
            <rect x={BX - 10} y={SY - 46} width={26} height={92} rx={6} fill="#0d1016" stroke={C.slate} strokeWidth={3} />
            <circle cx={BX + BW - 44} cy={BY + 44} r={18} fill={lamp > 0.05 ? mix('#3a404d', C.green, lamp) : red > 0.05 ? mix('#3a404d', C.red, red) : '#3a404d'} stroke={C.slate} strokeWidth={3} />
            <Tx x={BX + BW / 2 + 10} y={BY + 140} s={32} c={C.text} w={700}>embedded</Tx>
            <Tx x={BX + BW / 2 + 10} y={BY + 180} s={32} c={C.text} w={700}>compiler</Tx>
          </g>
        ) : null}
        {/* C, then C++, fed into the slot */}
        {S.on('4.80s') && big === 0 ? <g opacity={1 - clamp01((feedC - 0.85) / 0.15)}><FileI x={lerp(500, BX - 30, feedC)} y={SY} s={lerp(1, 0.5, feedC)} w={130} h={160} name="C" ns={60} c={C.blue} /></g> : null}
        {S.on('7.12s') && big === 0 ? <g opacity={1 - clamp01((feedP - 0.85) / 0.15)}><FileI x={lerp(500, BX - 30, feedP)} y={SY} s={lerp(1, 0.5, feedP)} w={130} h={160} name="C++" ns={46} c={C.blue} /></g> : null}
        {S.on('5.40s') && big === 0 ? <g opacity={S.lin('5.40s', 8)}><Mark x={BX + BW + 50} y={BY + 70} ok /><Tx x={BX + BW + 84} y={BY + 82} s={34} c={C.text} a="start" w={800} mono>C</Tx></g> : null}
        {S.on('7.72s') && big === 0 ? <g opacity={S.lin('7.72s', 8)}><Mark x={BX + BW + 50} y={BY + 140} ok /><Tx x={BX + BW + 84} y={BY + 152} s={34} c={C.text} a="start" w={800} mono>C++</Tx></g> : null}
        {/* "others", growing */}
        {S.on('17.52s') ? (() => { const g = lerp(0.8, 1.15, S.ease('18.56s', 24)); return <g opacity={S.lin('17.52s', 10)}><FileI x={1700} y={330} s={g} w={110} h={130} name="others" ns={24} mono={false} c={C.slate} fill={0.06} /></g>; })() : null}
        {/* C and C++, large in front */}
        {big > 0 ? (
          <g opacity={big}>
            <FileI x={250} y={430} s={lerp(0.8, 1.25, big)} w={130} h={160} name="C" ns={60} c={C.blue} />
            <FileI x={470} y={430} s={lerp(0.8, 1.25, big)} w={130} h={160} name="C++" ns={46} c={C.blue} />
          </g>
        ) : null}
      </Svg>
      {/* the C++ features: each pushed back out of the slot */}
      {open > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - listOut}}>
          {FEAT.map(([t, k], i) => {
            const y0 = 650 + i * 92;
            const go = S.ease(k, 10), back = S.ease(k, 14, 10);
            const dx = (BX - 80 - 120 - 540) * go * (1 - back) * 0;
            const push = go * (1 - back);
            const dimmed = S.on(k, 12);
            const x = 120 + push * (BX - 640);
            const y = y0 + push * (SY - 24 - y0);
            void dx;
            return (
              <div key={i} style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, open * 1.5) * (dimmed ? 0.4 : 1), ...txt(28, 600, mix(C.blue, C.dim, dimmed ? 1 : 0), true), padding: '10px 18px', borderRadius: 12, border: `2.5px solid ${rgba(dimmed ? C.dim : C.blue, 0.6)}`, background: rgba(C.panel2, 0.9)}}>{t}</div>
            );
          })}
        </div>
      ) : null}
      <Lb at="11.28s" x={120} y={590} s={28} c={C.dim} wt={600} out="21.92s">C++, some of its features</Lb>
      <Lb at="16.24s" x={1000} y={760} s={32} c={C.text} wt={700} out="21.92s">commonly missing, in some compilers</Lb>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - listOut}}><Illus x={1000} y={830} t="for example" at="12.96s" /></div>
      <Lb at="21.92s" x={140} y={590} s={34} c={C.text} wt={700}>still the most common</Lb>
      <In at="23.92s" x={140} y={820} from="left"><Pill c={C.blue} s={40}>C</Pill></In>
      <In at="25.16s" x={330} y={820} from="left"><Pill c={C.blue} s={40}>sometimes C++</Pill></In>
      <In at="27.68s" x={760} y={820} from="left"><Pill c={C.gold} s={40}>not all of C++</Pill></In>
    </>
  );
};

// S2-3: a TV on colour bars until the remote's message arrives
const TVX = 1380, TVY = 600, TVW = 420, TVH = 260;
export const F07: React.FC = () => {
  const S = useS();
  const shrink = S.ease('14.80s', 26);
  const frame = S.ease('17.68s', 18);
  const remote = S.ease('19.20s', 16);
  const phaseB = S.on('14.80s');
  const toFactory = S.ease('22.00s', 12);
  const toCar = S.ease('24.16s', 12);
  const push = S.ease('27.60s', 34);
  const sigOn = S.on('19.20s') && !S.on('22.30s');
  const sig = 1 - clamp01((S.f - S.at('20.96s')) / 20);
  const pkt = S.ease('20.08s', 22);
  const fpkt = clamp01((S.f - S.at('23.04s')) / 40);
  const enc = S.ease('2.88s', 14), modu = S.ease('4.00s', 16), abst = S.ease('5.44s', 14);
  // the module card (s1), drawn in local coords 0..440 x 0..420
  const card = (o: number) => (
    <g opacity={o}>
      <path d="M0,0 L380,0 L440,60 L440,420 L0,420 Z" fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={4} strokeLinejoin="round" />
      <path d="M380,0 L380,60 L440,60" fill="none" stroke={C.blue} strokeWidth={3} />
      {/* the data, inside */}
      <g opacity={1 - 0.7 * enc}>
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => <rect key={`${r}${c}`} x={40 + c * 72} y={110 + r * 64} width={58} height={44} rx={8} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={2} />))}
        <Tx x={40} y={80} s={26} c={C.violet} a="start" w={700}>data</Tx>
      </g>
      {enc > 0 ? <rect x={20} y={90} width={320} height={230} rx={14} fill={rgba(C.panel2, 0.85 * enc)} stroke={rgba(C.blue, 0.5 * enc)} strokeWidth={2} /> : null}
      {enc > 0 ? <Tx x={180} y={215} s={26} c={C.dim} w={600} o={enc}>hidden</Tx> : null}
      {/* three functions on the edge: the only way in */}
      {['start()', 'read()', 'stop()'].map((f, i) => (
        <g key={f} opacity={0.45 + 0.55 * abst}>
          <rect x={360} y={120 + i * 90} width={170} height={56} rx={12} fill={rgba(C.blue, 0.15 + 0.3 * abst)} stroke={C.blue} strokeWidth={3} />
          <Tx x={445} y={158 + i * 90} s={26} c={C.text} w={700} mono>{f}</Tx>
        </g>
      ))}
    </g>
  );
  // module card placement through the zoom
  const cx = lerp(420, 380, shrink), cy = lerp(300, 540, shrink), cs = lerp(1, 0.3, shrink);
  return (
    <>
      <H color={C.blue} at="0.30s">The device is an object</H>
      <Svg>
        {/* s1: a plain C module and its neighbour */}
        {!S.on('15.6s') ? (
          <g opacity={1 - shrink}>
            {S.on('2.88s') ? <g opacity={S.lin('2.88s', 10)} transform={`translate(${-80 * modu},0)`}>
              <path d="M110,300 L390,300 L390,720 L110,720 Z" fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" />
              <Tx x={250} y={520} s={26} c={C.slate} w={600}>another module</Tx>
            </g> : null}
          </g>
        ) : null}
        {S.on('2.88s') && !S.on('15.6s') ? <g transform={`translate(${cx},${cy}) scale(${cs})`}>{card(S.lin('2.88s', 10))}</g> : null}
        {/* s2: the whole device, in a larger system */}
        {phaseB ? (
          <g opacity={(1 - push)}>
            {frame > 0 ? <rect x={140} y={250} width={1680} height={740} rx={30} fill="none" stroke={rgba(C.dim, 0.7)} strokeWidth={3} strokeDasharray="14 10" opacity={frame} /> : null}
            {/* remote and TV */}
            <g opacity={1 - toFactory}>
              {S.on('15.6s') ? (remote < 1 ? <g opacity={1 - remote}><rect x={290} y={480} width={200} height={130} rx={18} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={4} /></g> : null) : null}
              {remote > 0 ? <RemoteI x={390} y={560} s={1.5 * remote} o={remote} /> : null}
              {remote > 0 ? <TvI x={TVX} y={TVY} w={TVW} h={TVH} o={remote} /> : null}
              {pkt > 0 ? <g>
                <line x1={440} y1={560} x2={lerp(440, TVX - TVW / 2 - 20, pkt)} y2={560} stroke={C.teal} strokeWidth={5} />
                {pkt < 1 ? <rect x={lerp(440, TVX - TVW / 2 - 40, pkt) - 12} y={548} width={24} height={24} rx={5} fill={C.teal} /> : null}
              </g> : null}
            </g>
            {/* s3: controllers run a factory */}
            {toFactory > 0 ? (
              <g opacity={toFactory * (1 - toCar)}>
                <line x1={300} y1={700} x2={1660} y2={700} stroke={C.teal} strokeWidth={5} />
                {[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={300 + i * 320} y={560} width={160} height={110} rx={14} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={4} /><line x1={380 + i * 320} y1={670} x2={380 + i * 320} y2={700} stroke={C.teal} strokeWidth={4} /></g>)}
                {fpkt > 0 && fpkt < 1 ? <rect x={lerp(380, 1660, fpkt) - 12} y={688} width={24} height={24} rx={5} fill={C.teal} /> : null}
                <path d="M300,500 L300,420 L520,420 L520,360 L760,360 L760,420 L1660,420 L1660,500" fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={3} />
              </g>
            ) : null}
            {/* s4: an airbag sensor inside a car */}
            {toCar > 0 ? (
              <g opacity={toCar}>
                <path d="M460,780 L460,620 L660,580 L800,400 L1160,400 L1300,580 L1460,620 L1460,780 Z" fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={5} strokeLinejoin="round" />
                <path d="M830,430 L960,430 L960,570 L700,570 Z M990,430 L1140,430 L1260,570 L990,570 Z" fill={rgba(C.slate, 0.18)} stroke={C.slate} strokeWidth={3} />
                <circle cx={670} cy={790} r={80} fill={C.bg} stroke={C.slate} strokeWidth={5} /><circle cx={1250} cy={790} r={80} fill={C.bg} stroke={C.slate} strokeWidth={5} />
                <rect x={1330} y={640} width={110} height={70} rx={12} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={4} />
                <path d="M1330,675 L960,675 L960,600 M960,675 L560,675" fill="none" stroke={C.teal} strokeWidth={4} />
              </g>
            ) : null}
          </g>
        ) : null}
        {/* s5: inside the sensor */}
        {push > 0 ? (
          <g opacity={push}>
            <rect x={lerp(1330, 160, push)} y={lerp(640, 290, push)} width={lerp(110, 760, push)} height={lerp(70, 560, push)} rx={24} fill={rgba(C.blue, 0.06)} stroke={C.blue} strokeWidth={4} />
            {push > 0.6 ? <g transform="translate(260,360) scale(0.95)" opacity={(push - 0.6) / 0.4}>{card(1)}</g> : null}
          </g>
        ) : null}
      </Svg>
      {/* TV screen: colour bars until the message lands */}
      {remote > 0 && !S.on('22.30s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1}}>
          <Fx x={TVX - TVW / 2} y={TVY - TVH / 2} w={TVW} h={TVH} effects={sigOn && sig > 0.001 ? [tvSignalOff({amount: clamp01(sig)})] : []}>
            <svg width={TVW} height={TVH}>
              <rect width={TVW} height={TVH} fill="#1b2a44" />
              <circle cx={300} cy={80} r={36} fill={C.gold} />
              <path d={`M0,${TVH} L0,180 Q110,120 210,175 T${TVW},160 L${TVW},${TVH} Z`} fill={rgba(C.teal, 0.6)} />
              <path d={`M0,${TVH} L0,220 Q140,190 260,215 T${TVW},210 L${TVW},${TVH} Z`} fill={rgba(C.green, 0.45)} />
            </svg>
          </Fx>
          {toFactory > 0 ? <div style={{position: 'absolute', left: TVX - TVW / 2, top: TVY - TVH / 2, width: TVW, height: TVH, background: C.bg, opacity: toFactory}} /> : null}
        </div>
      ) : null}
      <Lb at="8.16s" x={420} y={250} s={28} c={C.blue} out="14.80s">plain C</Lb>
      <Lb at="11.24s" x={420} y={760} s={30} c={C.text} wt={600} out="14.80s">robust</Lb>
      <Lb at="12.08s" x={580} y={760} s={30} c={C.text} wt={600} out="14.80s">maintainable</Lb>
      <Lb at="13.04s" x={800} y={760} s={30} c={C.text} wt={600} out="14.80s">flexible</Lb>
      <Lb at="2.88s" x={1000} y={330} s={30} c={C.dim} wt={600} out="14.80s">encapsulation</Lb>
      <Lb at="4.00s" x={1000} y={385} s={30} c={C.dim} wt={600} out="14.80s">modularity</Lb>
      <Lb at="5.44s" x={1000} y={440} s={30} c={C.dim} wt={600} out="14.80s">data abstraction</Lb>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - shrink}}><Illus x={1000} y={510} t="illustration" at="2.88s" /></div>
      <Illus x={1600} y={940} t="illustration" at="15.6s" />
      <Lb at="15.6s" x={290} y={640} s={28} c={C.blue} out="19.20s">the whole device</Lb>
      <Lb at="17.68s" x={170} y={232} s={28} c={C.dim} out="27.60s" style={{background: C.bg, padding: '0 10px'}}>a larger system</Lb>
      <Lb at="19.20s" x={TVX - 80} y={TVY + 180} s={26} c={C.dim} out="20.96s">no signal</Lb>
      <Lb at="19.20s" x={320} y={680} s={28} c={C.blue} out="22.00s">remote control</Lb>
      <Lb at="19.20s" x={TVX - 70} y={TVY - 200} s={28} c={C.slate} out="22.00s">smart TV</Lb>
      <Lb at="22.00s" x={300} y={760} s={28} c={C.blue} out="24.16s">controllers run a factory</Lb>
      <Lb at="24.16s" x={1480} y={656} s={28} c={C.blue} out="27.60s">airbag sensor</Lb>
      <Lb at="27.60s" d={20} x={190} y={300} s={28} c={C.blue}>airbag sensor</Lb>
      <In at="32.08s" x={1100} y={320} w={600}>
        <div style={{...txt(30, 600, C.dim), whiteSpace: 'normal', padding: '14px 20px', borderRadius: 14, border: `2.5px solid ${rgba(C.dim, 0.5)}`, background: rgba(C.panel2, 0.6)}}>every object-oriented rule, <span style={{color: C.dim, textDecoration: S.on('32.64s') ? 'line-through' : 'none', textDecorationThickness: 4, textDecorationColor: C.text}}>to the letter</span></div>
      </In>
      <In at="35.44s" x={960} y={560} from="left"><Pill c={C.slate} s={28}>power</Pill></In>
      <In at="35.44s" d={4} x={960} y={630} from="left"><Pill c={C.slate} s={28}>timing</Pill></In>
      <In at="35.44s" d={8} x={960} y={700} from="left"><Pill c={C.slate} s={28}>memory</Pill></In>
      <Lb at="36.72s" x={200} y={890} s={34} c={C.blue}>software's goals</Lb>
      <Lb at="36.72s" d={4} x={1240} y={890} s={34} c={C.slate}>system's goals</Lb>
    </>
  );
};
