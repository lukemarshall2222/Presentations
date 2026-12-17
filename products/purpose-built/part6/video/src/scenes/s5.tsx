// Scenes for section 5: Command and response (S5-1 … S5-5)
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, MONO, rgba, useS, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Board, Layer, Terminal, CodeCard, Tab, TABS, Draw, Tick, lerp, clamp01, mix, bump, txt, PANEL, CAPOFF, SPI_Y} from '../motifs';

// ---------------------------------------------------------------- S5-1: five jobs
const JOBS = ['buffer', 'parse', 'invoke', 'perform', 'output'];
export const F16: React.FC = () => {
  const S = useS();
  const open = S.ease('6.56s', 18);
  const stX = (i: number) => 820 + i * 196, stY = 360;
  const letters = 'flashTest↵'.split('');
  const parse = S.ease('14.32s', 12);
  const inv = S.ease('16.24s', 12), fire = S.ease('17.64s', 10);
  const back = S.ease('23.28s', 30);
  const tokX = lerp(stX(0) + 80, stX(1) + 80, parse);
  return (
    <>
      <Terminal x={100} y={300} w={560} h={300} at="4.24s" s={30} lines={[{t: 'flashTest', at: 's1', cmd: true}, {t: 'errors: 0', at: '25.12s', c: C.green}]} />
      <Illus x={100} y={612} at="25.12s" t="for example" />
      <Layer>
        {/* the board, closed */}
        <g opacity={S.ease('1.76s', 12) * (1 - open)}>
          <Board x={980} y={330} s={1} labels code={1} power={C.green} />
        </g>
        {S.on('3.36s') && !S.on('4.24s') ? <rect x={900} y={560} width={22} height={36} fill={C.text} opacity={Math.floor(S.f / 12) % 2 ? 0.2 : 0.9} /> : null}
        {/* the board, opened: the command handler's five stations */}
        {open > 0 ? (
          <g opacity={open}>
            <rect x={780} y={220} width={1040} height={780} rx={30} fill={rgba(C.slate, 0.05)} stroke={rgba(C.slate, 0.55)} strokeWidth={3} />
            <rect x={800} y={260} width={1000} height={420} rx={18} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={4} />
            <Tx x={820} y={300} s={26} c={C.slate} a="start" w={800}>microcontroller: the command handler</Tx>
            {JOBS.map((t, i) => {
              const on = S.ease('9.76s', 10, i * 3);
              const lit = [S.on('s1') && !S.on('s2'), S.on('s2') && !S.on('s3'), S.on('s3') && !S.on('s4'), S.on('s4') && !S.on('s5'), S.on('s5')][i];
              return (
                <g key={t} opacity={on}>
                  <rect x={stX(i)} y={stY} width={176} height={200} rx={16} fill={lit ? rgba(C.blue, 0.2) : '#1d2129'} stroke={lit ? C.blue : C.line} strokeWidth={3} />
                  {S.on('10.96s') ? <g opacity={S.ease('10.96s', 8, i * 2)}><circle cx={stX(i) + 30} cy={stY + 30} r={18} fill={C.blue} /><Tx x={stX(i) + 30} y={stY + 39} s={24} c={C.bg} w={800} mono>{i + 1}</Tx></g> : null}
                  <Tx x={stX(i) + 88} y={stY + 240} s={30} c={lit ? C.text : C.dim} w={700}>{t}</Tx>
                </g>
              );
            })}
            {/* flash chip on the board */}
            <rect x={1460} y={760} width={200} height={170} rx={12} fill={mix(rgba(C.slate, 0.16), rgba(C.lilac, 0.45), S.on('20.64s') && !S.on('s5') ? 0.5 + 0.5 * Math.sin(S.f / 3) : 0)} stroke={C.slate} strokeWidth={4} />
            <Tx x={1560} y={855} s={30} c={C.text} w={800}>flash</Tx>
            {SPI_Y.map((_, k) => <line key={k} x1={1500 + k * 40} y1={680} x2={1500 + k * 40} y2={760} stroke={C.copper} strokeWidth={4} />)}
            {S.on('20.64s') && !S.on('s5') ? [0, 1].map(k => <rect key={k} x={1532} y={684 + ((S.f * 3 + k * 38) % 70)} width={16} height={16} rx={3} fill={C.lilac} />) : null}
          </g>
        ) : null}
        {/* cable */}
        {S.on('6.56s') ? <Draw d="M660,450 C720,450 730,470 800,470" p={S.ease('6.56s', 14)} c={C.copper} w={6} len={300} /> : null}
        {S.on('6.56s') ? <g opacity={S.ease('6.56s', 10, 8)}><Tx x={730} y={430} s={26} c={C.copper} w={700}>serial</Tx></g> : null}
        {/* s1: letters travel the cable into the buffer */}
        {S.on('12.68s') && !S.on('14.32s', 2) ? letters.map((ch, i) => {
          const p = S.ease('12.68s', 14, i * 2);
          const dx = stX(0) + 14 + (i % 5) * 31, dy = stY + 80 + Math.floor(i / 5) * 46;
          const x = lerp(660, dx, p), y = lerp(450, dy, p);
          return p > 0 ? <g key={i}><rect x={x} y={y} width={28} height={38} rx={5} fill={rgba(C.rose, 0.2)} stroke={C.rose} strokeWidth={2} /><text x={x + 14} y={y + 28} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{ch}</text></g> : null;
        }) : null}
        {/* s2: one word token; s3: it becomes an arrow and fires */}
        {S.on('14.32s') && !S.on('s4') ? (
          <g opacity={1 - inv}>
            <rect x={tokX - 76} y={stY + 90} width={152} height={44} rx={10} fill={rgba(C.rose, 0.22)} stroke={C.rose} strokeWidth={3} />
            <Tx x={tokX} y={stY + 121} s={24} c={C.text} w={700} mono>flashTest</Tx>
          </g>
        ) : null}
        {S.on('16.24s') && !S.on('s4', 10) ? (
          <g opacity={inv * (1 - S.ease('s4', 10))}>
            <line x1={stX(2) + 20} y1={stY + 110} x2={lerp(stX(2) + 140, stX(3) + 70, fire)} y2={stY + 110} stroke={C.teal} strokeWidth={8} strokeLinecap="round" />
            <polygon points={`${lerp(stX(2) + 160, stX(3) + 90, fire)},${stY + 110} ${lerp(stX(2) + 136, stX(3) + 66, fire)},${stY + 96} ${lerp(stX(2) + 136, stX(3) + 66, fire)},${stY + 124}`} fill={C.teal} />
          </g>
        ) : null}
        {/* s5: the result rides back as characters */}
        {S.on('22.48s') ? (
          <g opacity={1 - S.ease('25.12s', 6)}>
            {'errors: 0'.split('').map((ch, i) => {
              const x = lerp(stX(4) + 20 + (i % 5) * 30, 660, back), y = lerp(stY + 80 + Math.floor(i / 5) * 46, 450, back);
              return <g key={i} opacity={S.ease('22.48s', 6, i)}><rect x={x} y={y} width={28} height={38} rx={5} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={2} /><text x={x + 14} y={y + 28} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{ch}</text></g>;
            })}
          </g>
        ) : null}
      </Layer>
      <Lb at="1.76s" x={100} y={140} s={40} c={C.text} out="4.24s">no screen, just a command line</Lb>
    </>
  );
};

// ---------------------------------------------------------------- shared: the raw signal and sample dots
const rawY = (x: number) => 50 * Math.sin(x / 40) + 22 * Math.sin(x / 9 + 1) + 14 * Math.sin(x / 4.3);
const cleanY = (x: number) => 50 * Math.sin(x / 40);
const Trace: React.FC<{x: number; y: number; w: number; f: (x: number) => number; c?: string}> = ({x, y, w, f, c = C.gold}) => (
  <path d={`M${x},${y + f(0)} ${Array.from({length: Math.floor(w / 3)}, (_, i) => `L${x + i * 3},${y + f(i * 3)}`).join(' ')}`} fill="none" stroke={c} strokeWidth={3} />
);
/** A socket for a function: a teal face with two slots and a name. */
const Socket: React.FC<{x: number; y: number; name?: string; glow?: number}> = ({x, y, name, glow = 0}) => (
  <g>
    {glow > 0 ? <rect x={x - 12} y={y - 12} width={184} height={164} rx={26} fill={rgba(C.teal, 0.2 * glow)} /> : null}
    <rect x={x} y={y} width={160} height={140} rx={20} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={5} />
    <rect x={x + 30} y={y + 40} width={16} height={60} rx={6} fill="#0b0d12" />
    <rect x={x + 114} y={y + 40} width={16} height={60} rx={6} fill="#0b0d12" />
    {name ? <Tx x={x + 80} y={y - 18} s={30} c={C.teal} w={800} mono>{name}</Tx> : null}
  </g>
);
/** A plug: a blue body with two copper prongs pointing right. */
const Plug: React.FC<{x: number; y: number; t: string; o?: number}> = ({x, y, t, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={150} height={90} rx={14} fill={rgba(C.blue, 0.22)} stroke={C.blue} strokeWidth={4} />
    <rect x={x + 150} y={y + 18} width={40} height={14} rx={4} fill={C.copper} />
    <rect x={x + 150} y={y + 58} width={40} height={14} rx={4} fill={C.copper} />
    <Tx x={x + 75} y={y + 56} s={32} c={C.text} w={800} mono>{t}</Tx>
  </g>
);

// ---------------------------------------------------------------- S5-2: a choice made at run time
const SW = [
  {t: 'switch (algorithm) {', g: 'b'},
  {t: 'case kFIRFilter:', g: 'b'},
  {t: '    fir(data, dataLen); break;', g: 'b'},
  {t: 'case kIIRFilter:', g: 'b'},
  {t: '    iir(data, dataLen); break;', g: 'b'},
  {t: '...', g: 'b'},
  {t: '}', g: 'b'},
];
export const F17: React.FC = () => {
  const S = useS();
  const nAmt = S.on('6.16s') ? Math.min(0.35 * S.ease('6.16s', S.at('6.80s') - S.at('6.16s')), 0.35 * (1 - S.ease('6.80s', S.at('9.12s') - S.at('6.80s')))) : 0;
  const fxOn = S.on('6.16s') && !S.on('9.12s');
  const stream = S.on('9.12s') ? S.f - S.at('9.12s') : -1;
  const decisions = S.on('11.68s') ? Math.floor((Math.min(S.f, S.at('s2')) - S.at('11.68s')) / 8) + 1 : 0;
  const flash = S.on('11.68s') && (S.f - S.at('11.68s')) % 8 < 3 && !S.on('s3') ? 1 : 0;
  const topDim = S.ease('s2', 14) * 0.45;
  const lift = S.ease('29.60s', 14);
  const drop = S.ease('31.04s', 14);
  const glow = S.ease('36.40s', 12);
  const PX = 480, PY = 860, CH = 26 * 0.6;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - topDim}}>
        {/* raw input panel with grain */}
        {S.on('6.16s') ? (
          <div style={{position: 'absolute', left: 100, top: 300, opacity: S.ease('6.16s', 8)}}>
            <Fx x={0} y={0} w={400} h={240} effects={fxOn ? [noise({amount: clamp01(nAmt), seed: S.f % 997, premultiply: false})] : []}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#0b0d12', border: `2px solid ${C.line}`}} />
              <svg width={400} height={240} style={{position: 'absolute', left: 0, top: 0}}><Trace x={14} y={120} w={372} f={rawY} /></svg>
            </Fx>
            <div style={{...txt(28, 700, C.dim), marginTop: 10}}>raw signal</div>
          </div>
        ) : null}
        <CodeCard x={560} y={290} w={520} s={24} at="7.60s" lines={SW} hl={i => (i === 0 ? flash : 0)} hc={() => C.gold} />
        <Layer>
          {S.on('1.44s') ? (
            <g opacity={S.ease('1.44s', 10)}>
              {['fir', 'iir'].map((t, i) => (
                <g key={t}>
                  <rect x={1140} y={320 + i * 150} width={180} height={100} rx={16} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={4} />
                  <Tx x={1230} y={380 + i * 150} s={36} c={C.text} w={800} mono>{t}</Tx>
                </g>
              ))}
            </g>
          ) : null}
          {S.on('6.56s') ? (
            <g opacity={S.ease('6.56s', 10)}>
              <rect x={1420} y={300} width={400} height={240} rx={14} fill="#0b0d12" stroke={C.line} strokeWidth={2} />
              <Trace x={1434} y={420} w={372} f={cleanY} c={C.green} />
              <Tx x={1420} y={580} s={28} c={C.dim} a="start" w={700}>filtered</Tx>
            </g>
          ) : null}
          {/* samples, one decision each */}
          {stream >= 0 ? [0, 1, 2, 3, 4].map(k => {
            const t = ((stream + k * 8) % 40) / 40;
            return <circle key={k} cx={lerp(500, 1130, t)} cy={276} r={10} fill={C.gold} opacity={bump(t) * (1 - S.ease('s2', 10))} />;
          }) : null}
        </Layer>
        {S.on('11.68s') ? (
          <div style={{position: 'absolute', left: 560, top: 620, display: 'flex', gap: 40, alignItems: 'baseline', opacity: S.ease('11.68s', 8)}}>
            <div style={{...txt(28, 700, C.dim)}}>decisions</div>
            <div style={{...txt(44, 800, C.gold, true)}}>{decisions}</div>
            {S.on('13.76s') ? <div style={{...txt(28, 700, C.dim, true)}}>algorithm = <span style={{color: C.text}}>kFIRFilter</span></div> : null}
          </div>
        ) : null}
        <In at="4.48s" x={1110} y={210} from="down">
          <span style={{display: 'inline-block', padding: '6px 18px', borderRadius: 12, background: rgba(C.rose, 0.18), border: `2.5px solid ${C.rose}`, ...txt(28, 700, C.text)}}>command: pick a filter</span>
        </In>
      </div>
      {/* s2: interface vs function pointer */}
      <In at="15.68s" x={200} y={690} w={700} from="left">
        <div style={{padding: '16px 26px', borderRadius: 16, border: `2.5px solid ${C.line}`, background: rgba(C.dim, 0.06), ...txt(32, 600, C.dim)}}>other languages: an interface</div>
      </In>
      <In at="20.24s" x={1000} y={690} w={720} from="right">
        <div style={{padding: '16px 26px', borderRadius: 16, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.12), ...txt(32, 700, C.text)}}>C: a <span style={{color: C.teal}}>function pointer</span></div>
      </In>
      {/* s3, s4: the prototype, then the pointer */}
      {S.on('22.00s') ? (
        <div style={{position: 'absolute', left: PX - 30, top: PY - 30, width: 1000, height: 100, borderRadius: 16, background: '#0f1218', border: `2.5px solid ${mix(C.teal, C.teal, 0)}`, boxShadow: glow > 0 ? `0 0 ${40 * glow}px ${rgba(C.teal, 0.6 * glow)}` : undefined, opacity: S.ease('22.00s', 10)}} />
      ) : null}
      <Layer>
        {S.on('22.00s') ? (() => {
          const typed = Math.floor(clamp01(S.lin('22.00s', 40)) * 44);
          const pre = 'void ', rest = '(uint16_t* data, uint16_t dataLen);';
          const slot = lerp(3, 10, drop); // the name's width in characters
          const y = PY + 32;
          const u = (k: string, a: number, n: number) => S.on(k) && !S.on('29.60s') ? <line x1={PX + a * CH} y1={y + 12} x2={PX + (a + n * S.ease(k, 8)) * CH} y2={y + 12} stroke={C.gold} strokeWidth={4} /> : null;
          if (!S.on('29.60s')) {
            const full = 'void fir(uint16_t* data, uint16_t dataLen);';
            return (
              <g>
                <text x={PX} y={y} fill={C.text} fontFamily={MONO} fontSize={26} style={{whiteSpace: 'pre'}}>{full.slice(0, typed)}</text>
                {u('26.32s', 9, 15)}{u('27.36s', 26, 16)}{u('28.56s', 0, 4)}
              </g>
            );
          }
          return (
            <g>
              <text x={PX} y={y} fill={C.text} fontFamily={MONO} fontSize={26} style={{whiteSpace: 'pre'}}>{pre}</text>
              <text x={PX + (5 + slot) * CH} y={y} fill={C.text} fontFamily={MONO} fontSize={26} style={{whiteSpace: 'pre'}}>{rest}</text>
              <text x={PX + 5 * CH} y={y - lift * 70} fill={C.blue} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={1 - S.ease('31.04s', 10, 6)}>fir</text>
              {drop > 0 ? <text x={PX + 5 * CH} y={y - (1 - drop) * 60} fill={C.teal} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={drop}>(*filter)</text> : null}
            </g>
          );
        })() : null}
      </Layer>
      <Lb at="36.40s" x={PX - 30} y={PY + 84} w={1000} s={32} c={C.teal} center>any function with this shape</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S5-3: a socket and a plug, set once
export const F18: React.FC = () => {
  const S = useS();
  const SX = 860, SY = 280;
  const firIn = S.ease('3.60s', S.at('6.40s') - S.at('3.60s')) * (1 - S.ease('23.68s', 16));
  const iirIn = S.ease('23.68s', 16, 10);
  const plugX = (p: number, y0: number) => [lerp(520, SX - 190 + 30, p), lerp(y0, SY + 25, p)] as const;
  const [fx, fy] = plugX(firIn, 230);
  const [ix, iy] = plugX(iirIn, 400);
  const st = S.on('11.52s') ? S.f - S.at('11.52s') : -1;
  // decisions: the counter from S5-2 comes back at 37 and only ticks when the plug is changed
  const climb = (to: number) => 15 + Math.floor((Math.min(S.f, to) - S.at('s2')) / 8);
  const dec = climb(S.at('16.16s')) + (S.on('25.76s') ? 1 : 0);
  const frozen = S.on('16.16s');
  const lowO = S.ease('s4', 12);
  return (
    <>
      <Layer>
        <g opacity={S.ease('1.84s', 12)}>
          <Socket x={SX} y={SY} name="filter" glow={S.on('6.40s') ? bump(S.lin('6.40s', 14)) : 0} />
          <Plug x={fx} y={fy} t="fir" />
          <Plug x={ix} y={iy} t="iir" />
        </g>
        {/* s2: samples run straight through */}
        {S.on('s2') ? (
          <g opacity={S.ease('s2', 12)}>
            <rect x={100} y={260} width={300} height={180} rx={14} fill="#0b0d12" stroke={C.line} strokeWidth={2} />
            <Trace x={110} y={350} w={280} f={rawY} />
            <rect x={1320} y={260} width={300} height={180} rx={14} fill="#0b0d12" stroke={C.line} strokeWidth={2} />
            <Trace x={1330} y={350} w={280} f={cleanY} c={C.green} />
            {st >= 0 ? [0, 1, 2, 3, 4].map(k => {
              const t = ((st + k * 9) % 45) / 45;
              return <circle key={k} cx={lerp(400, 1320, t)} cy={350} r={10} fill={C.gold} opacity={bump(t)} />;
            }) : null}
          </g>
        ) : null}
        {/* s3: the cockpit mode button */}
        {S.on('21.36s') ? (() => {
          const pr = S.on('21.36s') && !S.on('21.36s', 10) ? 1 : 0;
          return (
            <g opacity={S.ease('21.36s', 8) * (1 - lowO)}>
              <rect x={1660} y={250} width={140} height={110} rx={12} fill={PANEL} stroke={C.line} strokeWidth={3} />
              <rect x={1680} y={268 + pr * 4} width={100} height={74} rx={8} fill={CAPOFF} stroke={C.slate} strokeWidth={3} />
              <rect x={1694} y={284 + pr * 4} width={72} height={12} rx={6} fill={S.on('23.68s') ? C.green : C.dim} />
              <Tx x={1730} y={330 + pr * 4} s={24} c={C.text} w={800}>MODE</Tx>
            </g>
          );
        })() : null}
        {/* s4: three small sockets */}
        {S.on('27.84s') ? [['command tables', '27.84s'], ['completion callbacks', '29.28s'], ['buttons ⇒ actions by context', '30.80s']].map(([t, k], i) => (
          <g key={t} opacity={S.ease(k, 10)} transform={`translate(${200 + i * 560},740)`}>
            <rect x={0} y={0} width={80} height={70} rx={12} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={4} />
            <rect x={18} y={20} width={10} height={30} rx={4} fill="#0b0d12" /><rect x={52} y={20} width={10} height={30} rx={4} fill="#0b0d12" />
            <Tx x={100} y={46} s={28} c={C.text} a="start" w={700}>{t}</Tx>
          </g>
        )) : null}
      </Layer>
      <div style={{opacity: 1 - lowO}}>
        <Lb at="6.40s" x={SX - 280} y={560} s={30} c={C.text} mono>filter = fir;</Lb>
        <Lb at="7.28s" x={SX + 10} y={560} s={30} c={C.dim} mono>// or filter = &amp;fir;</Lb>
        <Lb at="13.44s" x={SX - 280} y={620} s={30} c={C.text} mono>filter(data, dataLen);</Lb>
        <Lb at="18.56s" x={SX + 140} y={620} s={30} c={C.dim} mono>// or (*filter)(data,dataLen);</Lb>
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: 1320, top: 470, opacity: S.ease('s2', 10)}}>
            <div style={{display: 'flex', gap: 24, alignItems: 'baseline'}}>
              <div style={{...txt(28, 700, C.dim)}}>decisions</div>
              <div style={{...txt(44, 800, C.gold, true)}}>{frozen ? dec : climb(S.f)}</div>
            </div>
            {frozen ? <div style={{...txt(28, 700, C.green), marginTop: 6, opacity: S.ease('16.16s', 8)}}>no decision per sample</div> : null}
          </div>
        ) : null}
      </div>
      {/* s5: the footnote */}
      {S.on('35.60s') ? (
        <div style={{position: 'absolute', left: 100, top: 900, width: 1720, padding: '14px 24px', boxSizing: 'border-box', borderRadius: 14, background: rgba(C.dim, 0.08), border: `2px solid ${C.line}`, ...txt(28, 600, C.dim), display: 'flex', gap: 24, opacity: S.ease('35.60s', 10)}}>
          <span>heavy use can slow branch prediction</span>
          {S.on('37.68s') ? <span style={{opacity: S.ease('37.68s', 8)}}>…but so does a switch</span> : null}
          {S.on('38.80s') ? <span style={{color: C.text, opacity: S.ease('38.80s', 8)}}>rarely worth worrying about</span> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-4: the command table, as a binder's index
const TD = [
  {t: 'typedef void(*functionPointerType)(void);', g: 't'},
  {t: 'struct commandStruct {', g: 't'},
  {t: '    char const *name;', g: 't'},
  {t: '    functionPointerType execute;', g: 't'},
  {t: '    char const *help;', g: 't'},
  {t: '};', g: 't'},
  {t: 'const struct commandStruct commands[] ={', g: 'b'},
];
/** The quick-reference binder: a panel page with a spine and the tabs. */
export const BinderPage: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    <rect x={x} y={y} width={w} height={h} rx={18} fill={PANEL} stroke={C.line} strokeWidth={3} />
    {[0, 1, 2].map(i => <circle key={i} cx={x + 26} cy={y + 80 + i * (h - 160) / 2} r={12} fill={C.bg} stroke={C.slate} strokeWidth={3} />)}
    <text x={x + 60} y={y + 46} fill={C.dim} fontFamily={MONO} fontSize={26} fontWeight={700}>commands[]</text>
  </svg>
);
export const F19: React.FC = () => {
  const S = useS();
  const BX = 880, BY = 260, BW = 940, TW = 880;
  const stripO = 1 - S.ease('17.92s', 12);
  const tabAt = ['20.24s', '22.56s', '26.24s', '30.16s'];
  const takes = S.on('37.68s'), rets = S.on('38.92s');
  const ask = S.ease('44.08s', 16);
  const ret = S.ease('46.24s', 14);
  const tabY = (i: number) => BY + 70 + i * 104;
  return (
    <>
      {/* the strip of three slots */}
      <div style={{position: 'absolute', left: 880, top: 140, width: 940, height: 100, display: 'flex', gap: 16, opacity: S.ease('1.84s', 10) * stripO}}>
        {[['name', '3.12s'], ['function', '3.92s'], ['help', '5.28s']].map(([t, k], i) => (
          <div key={t} style={{flex: i === 2 ? 1.6 : 1, borderRadius: 14, border: `2.5px dashed ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
            {S.on(k) ? (
              i === 0 ? <span style={{padding: '4px 14px', borderRadius: 10, border: `2px solid ${rgba(C.text, 0.5)}`, ...txt(28, 700, C.text, true), opacity: S.ease(k, 8)}}>name</span>
                : i === 1 ? <span style={{padding: '4px 10px', borderRadius: 10, border: `3px solid ${C.teal}`, opacity: S.ease(k, 8)}}><span style={{padding: '2px 10px', borderRadius: 7, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.2), ...txt(26, 700, C.blue, true)}}>function</span></span>
                  : <span style={{...txt(28, 500, C.dim), opacity: S.ease(k, 8)}}>a help string</span>
            ) : null}
          </div>
        ))}
      </div>
      <CodeCard x={100} y={260} w={740} s={26} at="12.48s" lines={TD.map((l, i) => ({...l, f: false, t: (i === 0 && !S.on('12.48s')) || (i > 0 && i < 6 && !S.on('15.36s')) || (i === 6 && !S.on('17.92s')) ? '' : l.t}))}
        hl={i => (i >= 2 && i <= 4 && S.on('16.48s') && !S.on('17.92s') ? S.ease('16.48s', 8) : 0)} />
      {/* the binder */}
      {S.on('17.92s') ? <BinderPage x={BX} y={BY} w={BW} h={620} o={S.ease('17.92s', 12)} /> : null}
      {TABS.map((r, i) => S.on(tabAt[i]) ? (
        <div key={r.name} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease(tabAt[i], 10), transform: `translateX(${(1 - S.ease(tabAt[i], 12)) * 40}px)`}}>
          <Tab x={BX + 50} y={tabY(i)} w={TW} row={r} helpHi={i === 2 ? S.ease('43.12s', 8) : 0}
            plugTxt={takes || rets ? [rets ? 'void' : '', takes ? '(void)' : ''] : null} />
        </div>
      ) : null)}
      {S.on('32.48s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('32.48s', 10)}}>
          <Tab x={BX + 50} y={lerp(tabY(4) - 20, tabY(4), S.ease('35.52s', 10))} w={TW} h={80} end />
          {S.on('35.52s') ? <div style={{position: 'absolute', left: BX + 300, top: tabY(4) + 24, ...txt(24, 600, C.dim, true), opacity: S.ease('35.52s', 8)}}>//End of table indicator. MUST BE LAST!!!</div> : null}
          {S.on('35.52s') ? <div style={{position: 'absolute', left: BX + 40, top: BY + 616, width: TW + 20, height: 8, borderRadius: 4, background: C.slate, opacity: S.ease('35.52s', 8)}} /> : null}
        </div>
      ) : null}
      {/* the parser, and blinkLed asking it for its parameter */}
      {S.on('44.08s') ? (
        <>
          <div style={{position: 'absolute', left: 300, top: 760, width: 260, height: 90, borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text), opacity: S.ease('44.08s', 8)}}>parser</div>
          <Layer>
            <Draw d={`M${BX + 280},${tabY(2) + 80} C${BX + 200},900 700,900 562,820`} p={ask} c={C.blue} w={4} dash="10 8" />
            {ret > 0 ? (() => {
              const t = ret, x0 = 562, y0 = 800, x1 = BX + 300, y1 = tabY(2) + 70;
              const x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * 60;
              return <g opacity={1 - S.ease('46.24s', 8, 18)}><rect x={x - 26} y={y - 22} width={52} height={44} rx={10} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={3} /><Tx x={x} y={y + 10} s={28} c={C.text} w={800} mono>n</Tx></g>;
            })() : null}
          </Layer>
        </>
      ) : null}
      <Lb at="6.64s" x={100} y={720} w={700} s={30} c={C.dim} wrap out="12.48s">C may be the scariest language for this, but its version is often smaller and faster</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S5-5: look it up, call it
export const F20: React.FC = () => {
  const S = useS();
  const BX = 880, BY = 130, TW = 880;
  const tabY = (i: number) => BY + 60 + i * 110;
  const WORD = 'blinkLed';
  // the token's row: 0 (ver) from "comparing", 1 from "No."(11.6), 2 from "No."(13.44)
  const row = S.on('13.44s') ? 2 : S.on('11.60s') ? 1 : 0;
  const rowY = lerp(lerp(tabY(0), tabY(1), S.ease('11.60s', 10)), tabY(2), S.ease('13.44s', 10));
  const tokO = S.ease('9.44s', 10) * (1 - S.ease('18.48s', 10));
  const cmpK = ['10.80s', '12.32s', '14.16s'][row];
  const cmpOn = S.on(cmpK);
  const nLit = row === 2 ? (cmpOn ? Math.min(8, Math.floor((S.f - S.at(cmpK)) / 3) + 1) : 0) : cmpOn ? 1 : 0;
  const letterC = (i: number) => (i < nLit ? (row === 2 ? C.green : C.red) : C.text);
  const match = S.ease('15.68s', 10);
  const walk = S.on('26.00s') ? Math.min(4, Math.floor(clamp01((S.f - S.at('26.00s')) / (S.at('29.12s') - S.at('26.00s'))) * 4.999)) : -1;
  const fence = S.ease('36.24s', 20), dimRest = S.ease('37.68s', 12);
  const blink = S.on('23.12s') ? (Math.floor((S.f - S.at('23.12s')) / 7.5) % 2 === 0 ? 1 : 0) : 0;
  const wave = S.lin('23.12s', 30);
  const nameNode = (i: number, name: string) => {
    if (i !== row || !S.on('9.44s') || S.on('18.48s')) return undefined;
    return (
      <span style={{display: 'inline-block', padding: '4px 12px', borderRadius: 10, background: rgba(C.text, 0.08), border: `2px solid ${rgba(C.text, 0.4)}`, ...txt(26, 700, C.text, true)}}>
        {name.split('').map((ch, k) => <span key={k} style={{color: k < nLit ? (row === 2 ? C.green : C.red) : C.text}}>{ch}</span>)}
      </span>
    );
  };
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.65 * dimRest}}>
        <Terminal x={100} y={130} w={700} h={350} s={26} at="0.00s" lines={[
          {t: 'blinkLed 2', at: '2.16s', cmd: true},
          {t: 'help', at: '24.96s', cmd: true},
          {t: 'ver        Display firmware version', at: '26.76s'},
          {t: 'flashTest  Runs the flash unit test…', at: '26.76s', d: 12},
          {t: 'blinkLed   Sets the LED to blink…', at: '26.76s', d: 24},
          {t: 'help       Prints out help messages', at: '26.76s', d: 36},
        ]} maxLines={6} />
        {S.on('26.76s') ? <Illus x={620} y={436} t="for example" /> : null}
        {/* the board's LED and a 2 Hz square wave */}
        <Layer>
          {S.on('19.44s') ? (
            <g opacity={S.ease('19.44s', 10)}>
              <rect x={100} y={720} width={260} height={220} rx={22} fill={rgba(C.slate, 0.06)} stroke={rgba(C.slate, 0.55)} strokeWidth={3} />
              <Tx x={230} y={780} s={26} c={C.dim} w={700}>board</Tx>
              {blink ? <circle cx={230} cy={860} r={46} fill={rgba(C.gold, 0.3)} /> : null}
              <circle cx={230} cy={860} r={26} fill={blink ? C.gold : CAPOFF} stroke={blink ? C.gold : C.slate} strokeWidth={4} />
              <Tx x={230} y={925} s={24} c={C.dim} w={700}>LED</Tx>
            </g>
          ) : null}
          {S.on('23.12s') ? (
            <g>
              {[0, 1].map(k => <g key={k}><line x1={420 + k * 380} y1={740} x2={420 + k * 380} y2={940} stroke={C.line} strokeWidth={2} /><Tx x={420 + k * 380} y={975} s={24} c={C.dim} w={600} mono>{k} s</Tx></g>)}
              <Tx x={800} y={975} s={24} c={C.dim} w={600} mono>1 s</Tx>
              <Draw d={`M420,900 ${[0, 1, 2, 3].map(k => `L${420 + k * 95},800 L${420 + k * 95 + 47.5},800 L${420 + k * 95 + 47.5},900 L${420 + (k + 1) * 95},900`).join(' ')}`} p={wave} c={C.gold} w={5} len={1400} />
            </g>
          ) : null}
        </Layer>
        {S.on('21.68s') ? <div style={{position: 'absolute', left: 450, top: 744, padding: '4px 16px', borderRadius: 10, background: rgba(C.gold, 0.18), border: `2.5px solid ${C.gold}`, ...txt(30, 800, C.text, true), opacity: S.ease('21.68s', 8)}}>2 Hz</div> : null}
        {S.on('21.68s') ? <Illus x={610} y={752} t="for example" /> : null}
      </div>
      {/* the parser */}
      {S.on('4.96s') ? (
        <div style={{position: 'absolute', left: 100, top: 520, width: 700, height: 130, borderRadius: 16, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.1), opacity: S.ease('4.96s', 8)}}>
          <div style={{position: 'absolute', left: 20, top: 10, ...txt(26, 700, C.blue)}}>parser</div>
          <div style={{position: 'absolute', left: lerp(120, 40, S.ease('6.00s', 10)), top: 56, ...txt(32, 700, C.text, true), opacity: 1 - S.ease('6.00s', 10)}}>blinkLed</div>
          <div style={{position: 'absolute', left: lerp(300, 560, S.ease('6.00s', 10)), top: 56, ...txt(32, 700, C.gold, true), opacity: S.on('21.68s') ? 1 - S.ease('21.68s', 10) : 1}}>2</div>
          {S.on('6.00s') && !S.on('9.44s') ? <div style={{position: 'absolute', left: 40, top: 56, padding: '0 10px', borderRadius: 8, background: rgba(C.rose, 0.2), border: `2px solid ${C.rose}`, ...txt(32, 700, C.text, true), transform: `translateY(${-30 * S.ease('6.00s', 10)}px)`}}>blinkLed</div> : null}
        </div>
      ) : null}
      {/* the binder of S5-4 */}
      {S.on('s1') ? <BinderPage x={BX} y={BY} w={940} h={630} o={S.ease('s1', 10)} /> : null}
      {S.on('s1') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.ease('s1', 10)}}>
          {TABS.map((r, i) => <Tab key={r.name} x={BX + 50} y={tabY(i)} w={TW} row={r} nameNode={nameNode(i, r.name)} glow={(i === 2 ? match * (1 - S.ease('s4', 20) * 0.6) : 0) + (walk === i ? 0.7 : 0)} />)}
          <Tab x={BX + 50} y={tabY(4)} w={TW} h={80} end glow={walk === 4 ? 0.4 : 0} />
        </div>
      ) : null}
      <Layer>
        {/* the typed word, compared letter by letter */}
        {tokO > 0 ? (
          <g opacity={tokO}>
            {WORD.split('').map((ch, k) => (
              <g key={k}>
                <rect x={BX + 66 + k * 22 - 2} y={rowY + 70} width={20} height={32} rx={4} fill={rgba(letterC(k) === C.text ? C.rose : letterC(k), 0.25)} stroke={letterC(k) === C.text ? C.rose : letterC(k)} strokeWidth={2} />
                <text x={BX + 66 + k * 22 + 8} y={rowY + 93} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={22} fontWeight={700}>{ch}</text>
              </g>
            ))}
          </g>
        ) : null}
        {/* current through the socket into CmdBlinkLed */}
        {S.on('16.48s') ? <Draw d={`M${BX + 300},${tabY(2) + 46} L${BX + 520},${tabY(2) + 46}`} p={S.ease('16.48s', 12)} c={C.gold} w={6} len={300} o={1 - S.ease('s4', 10)} /> : null}
        {/* CmdBlinkLed reaches back to the parser */}
        {S.on('19.44s') ? <Draw d={`M${BX + 330},${tabY(2) + 86} C${BX + 200},700 860,600 802,590`} p={S.ease('19.44s', 16)} c={C.blue} w={4} dash="10 8" /> : null}
        {S.on('21.68s') ? (() => {
          const t = S.ease('21.68s', 14);
          return <circle cx={lerp(700, 620, t)} cy={lerp(590, 760, t)} r={0} />;
        })() : null}
        {/* the walking cursor */}
        {walk >= 0 ? <path d={`M${BX + 30},${(walk < 4 ? tabY(walk) : tabY(4)) + 46} l-22,-16 l0,32 Z`} fill={C.gold} /> : null}
        {/* the fence */}
        {fence > 0 ? <path d="M80,500 L860,500 L860,110 L1840,110 L1840,780 L860,780 L860,670 L80,670 Z" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={`16 12`} opacity={fence} strokeLinejoin="round" /> : null}
      </Layer>
      <Lb at="36.24s" x={880} y={810} w={940} s={32} c={C.gold} center>the complexity, fenced into the table and the parser</Lb>
    </>
  );
};
void Tick; void Fx;
