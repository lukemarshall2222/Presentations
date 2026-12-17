// Scenes for section 9: The driver interface (S9-1 .. S9-3)
import React from 'react';
import {C, MONO, rgba, useS, Svg, In} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Note, ChipIcon, CALLS, txt, clamp01, lerp} from '../motifs';

// S9-1: three melodies on a stave: down, up, and both
const SL = [300, 410, 520, 630, 740]; // stave lines, top to bottom
const run = (pts: number[][], p: number, c: string, key: string) => pts.map(([x, y], i) => {
  const o = clamp01(p * pts.length - i);
  return o > 0 ? <Note key={key + i} x={x} y={y} c={c} o={o} r={15} /> : null;
});
export const F25: React.FC = () => {
  const S = useS();
  const stave = S.ease('1.68s', 18) * (1 - S.ease('16.24s', 20));
  const down = S.ease('4.88s', S.at('6.64s') - S.at('4.88s'));
  const up = S.ease('8.64s', S.at('10.40s') - S.at('8.64s'));
  const both = S.ease('12.24s', 34);
  const drv = S.ease('19.36s', 16);
  const D = [[230, 300], [320, 355], [410, 410], [500, 465], [590, 520], [680, 575], [770, 630]];
  const U = [[860, 740], [940, 685], [1020, 630], [1100, 575], [1180, 520], [1260, 465], [1340, 410]];
  const B = [[1420, 355], [1480, 465], [1540, 575], [1600, 465], [1660, 355], [1720, 465], [1780, 575], [1840, 465]];
  return (
    <>
      <Svg>
        <g opacity={stave}>
          {SL.map(y => <line key={y} x1={120} y1={y} x2={1860} y2={y} stroke={rgba(C.dim, 0.35)} strokeWidth={3} />)}
          {run(D, down, C.blue, 'd')}
          {run(U, up, C.slate, 'u')}
          {run(B, both, C.gold, 'b')}
        </g>
        {S.on('8.64s') ? [900, 1030, 1160].map((x, i) => <ChipIcon key={i} x={x} y={880} w={100} h={60} o={S.ease('8.64s', 12)} />) : null}
        {drv > 0 ? <rect x={820} y={790 + (1 - drv) * 20} width={420} height={34} rx={10} fill={rgba(C.teal, 0.5)} stroke={C.teal} strokeWidth={3} opacity={drv} /> : null}
      </Svg>
      <div style={{opacity: stave}}>
        <Lb at="1.68s" x={130} y={236} s={32} c={C.text}>what you want</Lb>
        <Lb at="1.68s" x={130} y={756} s={32} c={C.text}>what you have</Lb>
        <Lb at="6.64s" x={300} y={655} w={440} s={30} c={C.blue} right>what you need · top-down</Lb>
        <Lb at="10.40s" x={900} y={244} s={30} c={C.slate}>what you can build · bottom-up</Lb>
        <Lb at="13.36s" x={1480} y={620} s={34} c={C.gold}>yo-yo design</Lb>
        <Illus x={1660} y={180} at="1.68s" />
      </div>
      <Lb at="19.36s" x={360} y={700} w={1340} s={34} c={C.teal} center>drivers: the modules that talk to hardware</Lb>
    </>
  );
};

// S9-2: the five-line staff named call by call; ioctl's junk piled on ledger lines
const SX = 640, SW = 640, SB = 720, SG = 66; // staff x, width, bottom line y, gap
const DESC: [string, string][] = [['get it ready', '8.48s'], ['clean up', '12.48s'], ['data in', '14.24s'], ['data out', '16.24s'], ['everything else', '18.40s']];
export const F26: React.FC = () => {
  const S = useS();
  const dev = S.ease('2.00s', 16);
  const lines = S.ease('7.36s', 24);
  const junk: [string, string][] = [['speed', '24.64s'], ['mode', '25.20s'], ['reset', '25.76s'], ['lock', '26.32s']];
  const lean = S.ease('27.28s', 20);
  return (
    <>
      <In at="3.04s" x={0} y={140} w={1920}><div style={{textAlign: 'center', ...txt(32, 600, C.dim)}}>modelled on the POSIX / Unix device interface</div></In>
      <Svg>
        {dev > 0 ? <g opacity={dev}>
          <rect x={SX - 40} y={SB + 70} width={SW + 80} height={130} rx={16} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={4} />
          <rect x={SX - 40} y={SB - 4 * SG - 40} width={SW + 80} height={4 * SG + 80} rx={16} fill={rgba(C.teal, 0.07)} stroke={rgba(C.teal, 0.6)} strokeWidth={3} />
        </g> : null}
        {[0, 1, 2, 3, 4].map(i => clamp01(lines * 5 - i * 0.7) <= 0 ? null : <line key={i} x1={SX} y1={SB - i * SG} x2={SX + SW * clamp01(lines * 5 - i * 0.7)} y2={SB - i * SG} stroke={C.teal} strokeWidth={4} strokeLinecap="round" />)}
        {S.on('14.24s') ? <g opacity={S.ease('14.24s', 10)}><line x1={1730} y1={SB + 40} x2={1730} y2={SB - 2 * SG + 8} stroke={C.text} strokeWidth={4} /><path d={`M1718,${SB - 2 * SG + 22} L1730,${SB - 2 * SG + 6} L1742,${SB - 2 * SG + 22}`} fill="none" stroke={C.text} strokeWidth={4} /></g> : null}
        {S.on('16.24s') ? <g opacity={S.ease('16.24s', 10)}><line x1={1790} y1={SB - 3 * SG - 6} x2={1790} y2={SB + 40} stroke={C.text} strokeWidth={4} /><path d={`M1778,${SB + 26} L1790,${SB + 42} L1802,${SB + 26}`} fill="none" stroke={C.text} strokeWidth={4} /></g> : null}
        {/* ledger lines above the staff, for the junk */}
        {junk.map(([, k], i) => S.on(k) ? <line key={i} x1={880} y1={SB - 4 * SG - 48 - i * 44} x2={1040} y2={SB - 4 * SG - 48 - i * 44} stroke={C.teal} strokeWidth={3} opacity={0.6} /> : null)}
      </Svg>
      <Lb at="2.00s" x={SX - 40} y={SB + 110} w={SW + 80} s={32} c={C.slate} center>device</Lb>
      <Lb at="2.00s" x={SX - 40} y={SB - 4 * SG - 86} w={160} s={30} c={C.teal}>driver</Lb>
      {CALLS.map((c, i) => S.on(DESC[i][1]) ? (
        <React.Fragment key={c}>
          <div style={{position: 'absolute', left: SX - 200, top: SB - i * SG - 22, width: 180, textAlign: 'right', opacity: S.ease(DESC[i][1], 10), ...txt(34, 700, C.teal, true)}}>{c}</div>
          <div style={{position: 'absolute', left: SX + SW + 30, top: SB - i * SG - 20, opacity: S.ease(DESC[i][1], 10), ...txt(30, 600, C.text)}}>{DESC[i][0]}{i === 0 && S.on('11.52s') ? <span style={{color: C.dim}}> (often <span style={{fontFamily: MONO}}>init</span>)</span> : null}</div>
        </React.Fragment>
      ) : null)}
      <In at="22.80s" x={SX + SW + 30} y={SB - 4 * SG - 96}><Pill c={C.dim} s={24}>catch-all; little structure</Pill></In>
      {/* the junk pile */}
      <div style={{position: 'absolute', left: 880, top: SB - 4 * SG - 48 - 3 * 44 - 40, width: 160, height: 4 * 44 + 40, transformOrigin: '20% 100%', transform: `rotate(${-14 * lean}deg)`}}>
        {junk.map(([t, k], i) => S.on(k) ? <div key={t} style={{position: 'absolute', left: 10 + (i % 2) * 14, top: (3 - i) * 44, opacity: S.ease(k, 8), transform: `translateY(${(1 - S.ease(k, 8)) * -30}px)`}}><Pill c={C.gold} s={24} mono>{t}</Pill></div> : null)}
      </div>
      <Illus x={1080} y={SB - 4 * SG - 200} at="24.64s" t="for example" />
    </>
  );
};

// S9-3: the fds dropping out of the code; five spellings landing on the same staff lines
const UNIX = [
  {pre: 'int fd = ', call: 'open', args: ['("/dev/…", …);'], k: '3.04s'},
  {pre: '', call: 'read', args: ['(', 'fd', ', …);'], k: '9.12s'},
  {pre: '', call: 'write', args: ['(', 'fd', ', …);'], k: '9.76s'},
  {pre: '', call: 'ioctl', args: ['(', 'fd', ', …);'], k: '10.40s'},
  {pre: '', call: 'close', args: ['(', 'fd', ');'], k: '11.44s'},
];
const FORMS: [string, string, string][] = [
  ['spi.open()', 'object', '19.72s'], ['spi_open()', 'prefix', '20.60s'], ['SpiOpen(WITH_LOCK)', 'CamelCase', '21.20s'],
  ['spi.ioctl_changeFrequency(THIRTY_MHz)', 'its own function', '23.84s'], ['SpiIoctl(kChangeFrequency, THIRTY_MHz)', 'a code passed to one ioctl', '24.88s'],
];
const TX = 1120, TW = 700, TB = 520, TG = 60; // staff at the right
const lineOf = (c: string) => CALLS.indexOf(c);
export const F27: React.FC = () => {
  const S = useS();
  const pulse = S.on('12.88s') ? Math.sin(clamp01((S.f - S.at('12.88s')) / 18) * Math.PI) : 0;
  const drop = S.ease('16.52s', 18);
  const staff = S.ease('16.52s', 16, 6);
  const card2 = S.ease('18.08s', 14);
  const land = S.ease('29.80s', 22);
  const sel = S.ease('32.40s', 16), mm = S.ease('36.24s', 16);
  const odd = S.ease('40.16s', 16);
  const bob = Math.sin(S.f / 9) * 8;
  const CX = 130, CY = 230, LH = 56;
  const fdC = (k: string) => S.on('5.08s') ? C.gold : C.text;
  return (
    <>
      {/* kernel band and the Unix card */}
      <In at="2.08s" x={80} y={150} w={860} h={400} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 20, background: rgba(C.slate, 0.1), border: `2px solid ${rgba(C.slate, 0.4)}`}}>
          <div style={{position: 'absolute', right: 20, top: 12, ...txt(24, 700, C.slate), letterSpacing: 2, textTransform: 'uppercase'}}>kernel</div>
        </div>
      </In>
      <In at="2.08s" x={110} y={200} w={800} h={320} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 16, background: rgba(C.panel2, 0.95), borderLeft: `8px solid ${C.teal}`, border: `2px solid ${rgba(C.teal, 0.5)}`}} />
      </In>
      {UNIX.map((l, i) => {
        if (!S.on(l.k)) return null;
        const typ = clamp01((S.f - S.at(l.k)) / 12);
        const isOpen = i === 0;
        return (
          <div key={i} style={{position: 'absolute', left: CX + 30, top: CY + i * LH, opacity: typ, ...txt(30, 500, C.text, true), whiteSpace: 'pre'}}>
            {isOpen ? <><span style={{opacity: 1 - drop, display: 'inline-block', transform: `translateY(${drop * 60}px)`}}><span style={{color: C.blue}}>int </span><span style={{color: fdC('fd'), textShadow: pulse > 0 ? `0 0 ${16 * pulse}px ${C.gold}` : undefined}}>fd</span> = </span></> : null}
            <span style={{color: C.teal, fontWeight: 700, display: 'inline-block', transform: isOpen ? `translateX(${-drop * 175}px)` : undefined}}>{l.call}</span>
            {isOpen ? <span style={{display: 'inline-block', transform: `translateX(${-drop * 175}px)`}}>(<span style={{color: S.on('4.52s') && !S.on('5.08s') ? C.gold : C.text, background: S.on('4.52s') && !S.on('5.08s') ? rgba(C.gold, 0.15) : undefined}}>"/dev/…"</span>, …);</span>
              : <span>(<span style={{display: 'inline-block', color: C.gold, opacity: 1 - drop, transform: `translateY(${drop * 60}px)`, width: lerp(36, 0, drop), overflow: 'visible', textShadow: pulse > 0 ? `0 0 ${16 * pulse}px ${C.gold}` : undefined}}>fd</span>{l.args[2].startsWith(',') ? <span style={{display: 'inline-block', width: lerp(18, 0, drop) + (drop < 1 ? 0 : 0), overflow: 'hidden', verticalAlign: 'bottom'}}>,</span> : null}{l.args[2].startsWith(',') ? (drop < 1 ? ' …);' : '…);') : ');'}</span>}
          </div>
        );
      })}
      <Lb at="7.04s" x={110} y={560} w={820} s={28} c={C.gold} wt={600} out="16.52s">fd: a number that stands for the device</Lb>
      {/* the staff */}
      <Svg>
        {[0, 1, 2, 3, 4].map(i => clamp01(staff * 5 - i * 0.6) <= 0 ? null : <line key={i} x1={TX} y1={TB - i * TG} x2={TX + TW * clamp01(staff * 5 - i * 0.6)} y2={TB - i * TG} stroke={C.teal} strokeWidth={4} strokeLinecap="round" />)}
        {sel > 0 ? <line x1={TX} y1={TB - 5 * TG - 20} x2={TX + TW * sel} y2={TB - 5 * TG - 20} stroke={rgba(C.teal, 0.6)} strokeWidth={3} strokeDasharray="12 10" /> : null}
        {mm > 0 ? <line x1={TX} y1={TB - 6 * TG - 30} x2={TX + TW * mm} y2={TB - 6 * TG - 30} stroke={rgba(C.teal, 0.6)} strokeWidth={3} strokeDasharray="12 10" /> : null}
      </Svg>
      {staff > 0 ? CALLS.map((c, i) => (
        <div key={c} style={{position: 'absolute', left: lerp(CX + 30, TX - 140, staff), top: lerp(CY + [0, 4, 1, 2, 3][i] * LH, TB - i * TG - 22, staff), width: 120, textAlign: 'right', opacity: staff, ...txt(30, 700, C.teal, true)}}>{c}</div>
      )) : null}
      {sel > 0 ? <div style={{position: 'absolute', left: TX + 10, top: TB - 5 * TG - 60, opacity: sel, ...txt(24, 600, C.dim)}}><span style={{fontFamily: MONO, color: C.teal}}>select</span> / <span style={{fontFamily: MONO, color: C.teal}}>poll</span>: wait for a change</div> : null}
      {mm > 0 ? <div style={{position: 'absolute', left: TX + 10, top: TB - 6 * TG - 70, opacity: mm, ...txt(24, 600, C.dim)}}><span style={{fontFamily: MONO, color: C.teal}}>mmap</span>: share memory</div> : null}
      {/* the embedded forms */}
      {card2 > 0 ? <div style={{position: 'absolute', left: 80, top: 610, width: 1240, height: 380, opacity: card2 * (1 - land), borderRadius: 16, background: rgba(C.panel2, 0.95), border: `2px solid ${rgba(C.blue, 0.5)}`, borderLeft: `8px solid ${C.blue}`}} /> : null}
      {FORMS.map(([code, tag, k], i) => {
        if (!S.on('18.08s', i * 5)) return null;
        const typ = S.ease('18.08s', 10, i * 5);
        const onOpen = i < 3;
        const tx = onOpen ? TX + 10 + [0, 150, 300][i] : TX + 10;
        const ty = onOpen ? TB - 44 : TB - 4 * TG + (i === 4 ? 8 : -44);
        const x = lerp(120, tx, land), y = lerp(640 + i * 66, ty, land);
        return (
          <React.Fragment key={code}>
            <div style={{position: 'absolute', left: x, top: y, opacity: typ, ...txt(lerp(28, 22, land), 500, C.text, true), whiteSpace: 'pre'}}>{code}</div>
            {S.on(k) ? <div style={{position: 'absolute', left: 860, top: 640 + i * 66, opacity: S.ease(k, 8) * (1 - land)}}><Pill c={C.dim} s={22}>{tag}</Pill></div> : null}
          </React.Fragment>
        );
      })}
      <Lb at="29.80s" x={TX} y={TB + 30} w={TW} s={28} c={C.text} wt={600}>different spellings, the same lines</Lb>
      {/* the odd-shaped device that doesn't fit */}
      {odd > 0 ? <Svg><path d={`M1480,${700 + bob} L1620,${680 + bob} L1700,${740 + bob} L1660,${820 + bob} L1560,${800 + bob} L1500,${840 + bob} Z`} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={4} opacity={odd} strokeLinejoin="round" /></Svg> : null}
      <Lb at="41.68s" x={1380} y={880} w={460} s={28} c={C.dim} wt={600} center>if it doesn't fit, don't force it</Lb>
    </>
  );
};
