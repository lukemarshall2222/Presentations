// Scenes for section 8: The sandbox (S8-1 … S8-4)
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, rgba, useS, H, Svg, In, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Pipe, Mark, CodeCard, Tok, Player, lerp, clamp01, mix} from '../motifs';

type K = string | number;
// ---------------------------------------------------------------- the test rig (S8-1; recalled in S8-2, S8-4, S10-1)
export type RigP = (name: string) => number;
const ALL: RigP = () => 1;
const GREY = '#7d828c';
/** The sandbox as a test rig, in frame coordinates at scale 1 (x 40..1740, y 240..980).
    p(name) gives each part's 0..1 progress; part = which layer to draw; grey = draw the replaced parts plain grey. */
export const Rig: React.FC<{p?: RigP; part?: 'all' | 'noModel' | 'model'; grey?: number; off?: number; lit?: RigP}> = ({p = ALL, part = 'all', grey = 0, off = 0, lit = () => 0}) => {
  const g = (c: string) => grey > 0 ? mix(c, GREY, grey) : c;
  const mod = part !== 'noModel', rest = part !== 'model';
  const box = (x: number, y: number, w: number, h: number, c: string, o: number, title: string, sub?: string[], ts = 30) => o <= 0 ? null : (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={rgba(g(c), 0.14)} stroke={g(c)} strokeWidth={4} />
      <text x={x + w / 2} y={y + 40} textAnchor="middle" fill={grey > 0.5 ? '#c9cbd0' : C.text} fontFamily={FONT} fontSize={ts} fontWeight={800}>{title}</text>
      {(sub || []).map((s, i) => <text key={i} x={x + w / 2} y={y + 72 + i * 28} textAnchor="middle" fill={grey > 0.5 ? '#a8abb2' : C.dim} fontFamily={FONT} fontSize={22} fontWeight={600}>{s}</text>)}
    </g>
  );
  const tank = (x: number, y: number, w: number, h: number, o: number, lines: string[]) => o <= 0 ? null : (
    <g opacity={o}>
      <path d={`M${x},${y} L${x},${y + h - 16} Q${x},${y + h} ${x + 16},${y + h} L${x + w - 16},${y + h} Q${x + w},${y + h} ${x + w},${y + h - 16} L${x + w},${y}`} fill={rgba(g(C.blue), 0.08)} stroke={g(C.slate)} strokeWidth={4} />
      <rect x={x + 4} y={y + h * 0.45} width={w - 8} height={h * 0.55 - 4} rx={10} fill={grey > 0 ? rgba(GREY, 0.2) : rgba(C.blue, 0.18)} />
      {lines.map((l, i) => <text key={i} x={x + w / 2} y={y + 34 + i * 28} textAnchor="middle" fill={grey > 0.5 ? '#c9cbd0' : C.text} fontFamily={FONT} fontSize={22} fontWeight={700}>{l}</text>)}
    </g>
  );
  const ln = (d: string, o: number, c: string = C.slate, w = 4, dash?: string) => o <= 0 ? null : <Draw d={d} p={o} c={g(c)} w={w} len={900} dash={dash} />;
  const lab = (x: number, y: number, t: string, o: number, a: 'start' | 'middle' | 'end' = 'start') => o <= 0 ? null : <text x={x} y={y} textAnchor={a} fill={grey > 0.5 ? '#a8abb2' : C.text} fontFamily={FONT} fontSize={22} fontWeight={600} opacity={o}>{t}</text>;
  const sl = (k: number) => off > 0 ? `translate(${k * off * 500},0)` : undefined;
  return (
    <g>
      {rest ? <g>
        {/* bench */}
        {p('bench') > 0 ? <g opacity={p('bench')}>
          <rect x={60} y={950} width={1660} height={22} rx={6} fill={rgba(g(C.slate), 0.25)} stroke={g(C.slate)} strokeWidth={3} />
          {[110, 1670].map(x => <rect key={x} x={x} y={972} width={16} height={20} fill={g(C.slate)} />)}
        </g> : null}
        <g transform={sl(-1)}>
          {tank(60, 250, 300, 110, p('tank'), ['File:', 'Button presses'])}
          {ln('M210,360 L210,520', p('tank'))}
          {box(160, 520, 340, 92, C.slate, p('ui'), 'UI view')}
          {ln('M420,520 L420,300 L760,300', p('uiCtrl'), C.slate)}
          {ln('M440,520 L440,318 L760,318', p('uiCtrl'), C.slate)}
          {lab(470, 288, 'button pressed →', p('uiCtrl'))}
          {lab(470, 350, '← update UI, time update', p('uiCtrl'))}
          {ln('M500,550 L720,550', p('mvUI'))}{ln('M500,580 L720,580', p('mvUI'))}
          {lab(505, 490, 'model changed /', p('mvUI'))}{lab(505, 516, 'update display', p('mvUI'))}
          {lab(505, 612, 'get current state', p('mvUI'))}
          {ln('M330,612 L330,760', p('vessel1'))}
          {tank(160, 760, 340, 110, p('vessel1'), ['File:', 'Virtual display'])}
        </g>
        <g transform={sl(1)}>
          {ln('M1200,565 L1420,565', p('dacLine'))}
          {lab(1252, 500, 'model changes', p('dacLine'))}{lab(1252, 526, 'as song plays', p('dacLine'))}
          {box(1420, 520, 300, 92, C.slate, p('dac'), 'DAC view')}
          {ln('M1570,612 L1570,760', p('vessel2'))}
          {tank(1420, 760, 300, 110, p('vessel2'), ['File: Bitstream', 'sent to DAC'])}
        </g>
        <g transform={off > 0 ? `translate(0,${-off * 400})` : undefined}>
          {box(760, 250, 400, 120, C.teal, p('ctrl'), 'Controller', ['sends actions to the model'])}
          {p('ctrl') > 0 ? <g opacity={p('ctrl')} transform="translate(1120,280)">
            <circle r={22} fill={C.panel} stroke={g(C.gold)} strokeWidth={3} />
            <line x1={0} y1={0} x2={14 * Math.sin(p('tick') * Math.PI / 2)} y2={-14 * Math.cos(p('tick') * Math.PI / 2)} stroke={g(C.gold)} strokeWidth={3} strokeLinecap="round" />
          </g> : null}
          {lab(1150, 236, 'virtual system time', p('clockLab'), 'end')}
          {ln('M900,370 L900,470', p('play'), C.teal)}
          {lab(890, 430, 'change state: play song', p('play'), 'end')}
          {ln('M1020,470 L1020,370', p('complete'), C.teal)}
          {lab(1032, 430, 'notify: song complete', p('complete'))}
        </g>
        {/* clamps */}
        {p('model') > 0 ? <g opacity={p('model')}>
          {[700, 1220].map((x, i) => <g key={x} transform={off > 0 ? `translate(${(i ? 1 : -1) * off * 60},0)` : undefined}>
            <rect x={x - 8} y={630} width={16} height={320} fill={rgba(g(C.slate), 0.4)} stroke={g(C.slate)} strokeWidth={2} />
            <rect x={i ? x - 30 : x - 2} y={610} width={32} height={40} rx={4} fill={g(C.slate)} />
          </g>)}
        </g> : null}
        {/* the dashed line round the model, and its two label slots */}
        {p('dashed') > 0 ? <rect x={680} y={445} width={560} height={420} rx={24} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="16 12" opacity={p('dashed')} /> : null}
      </g> : null}
      {mod && p('model') > 0 ? <g opacity={p('model')}>
        <rect x={720} y={470} width={480} height={330} rx={18} fill={C.panel2} stroke={C.blue} strokeWidth={5} />
        <rect x={720} y={470} width={480} height={330} rx={18} fill={rgba(C.blue, 0.14 + 0.3 * lit('model'))} />
        <text x={745} y={512} fill={C.blue} fontFamily={FONT} fontSize={30} fontWeight={800}>Model</text>
        {[['Class player', 'card'], ['SetAudioID(id)', 'set'], ['Play()', 'playM']].map(([t, k], i) => p('card') > 0 ? (
          <text key={t} x={745} y={552 + i * 32} fill={lit(k) > 0 ? C.gold : C.text} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={p('card')}>{t}</text>
        ) : null)}
        {p('body') > 0 ? <g opacity={p('body')}>
          <rect x={738} y={650} width={444} height={136} rx={10} fill="#0f1218" stroke={C.line} strokeWidth={2} />
          <text x={752} y={682} fill={C.text} fontFamily={MONO} fontSize={22} fontWeight={600}>Play() {'{'}</text>
          <text x={752} y={714} fill={lit('readAudio') > 0 ? C.gold : C.text} fontFamily={MONO} fontSize={22} fontWeight={600}>  buf=readAudio(handle)</text>
          <text x={752} y={746} fill={lit('writeDAC') > 0 ? C.gold : C.text} fontFamily={MONO} fontSize={22} fontWeight={600}>  writeDAC(buf) {'}'}</text>
        </g> : null}
      </g> : null}
    </g>
  );
};

// S8-1: the model clamped in a test rig, fed from a file tank, drained into file vessels
export const F26: React.FC = () => {
  const S = useS();
  const P: Record<string, K> = {bench: '0.48s', tank: '22.24s', ui: '20.32s', uiCtrl: '23.12s', mvUI: '26.00s', vessel1: '26.00s', dacLine: '29.20s', dac: '27.84s', vessel2: '32.16s',
    ctrl: '11.68s', clockLab: '15.28s', play: '16.08s', complete: '19.12s', model: '2.80s', card: '4.48s', body: '7.60s', dashed: '33.76s'};
  const p: RigP = n => n === 'tick' ? S.ease('15.28s', 10) : P[n] !== undefined ? S.ease(P[n], 16) : 1;
  const lit: RigP = n => ({set: S.on('5.84s') && !S.on('7.60s') ? 1 : 0, playM: S.on('7.60s') && !S.on('11.60s') ? 1 : 0, readAudio: S.on('8.52s') && !S.on('11.60s') ? 1 : 0, writeDAC: S.on('9.68s') && !S.on('11.60s') ? 1 : 0} as Record<string, number>)[n] || 0;
  const slots = S.ease('35.60s', 12);
  return (
    <>
      <H color={C.blue} at={0}>A sandbox for a music player</H>
      <Svg>
        <Rig p={p} lit={lit} />
        {slots > 0 ? <g opacity={slots}>
          <rect x={760} y={810} width={400} height={44} rx={10} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 6" />
          <rect x={1260} y={884} width={440} height={44} rx={10} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 6" />
        </g> : null}
      </Svg>
      <Lb at="9.68s" x={1220} y={760} s={24} c={C.gold} w={330} wrap out="16.08s">the seam the DAC view supplies</Lb>
      <Illus x={1720} y={250} t="illustration" at="0.48s" />
    </>
  );
};

// S8-2: pause — the replaced side drained of colour; hardware slides in round the unmoved model
export const F27: React.FC = () => {
  const S = useS();
  const SC = 0.74, OX = 60, OY = 70;
  const gOn = S.on('11.31s') && !S.on('15.63s');
  const gAmt = clamp01(S.lin('11.31s', 60));
  const plain = S.on('15.63s');
  const off = S.ease('20.23s', 24);
  const unclamp = S.ease('17.39s', 12);
  const hw = (k: K) => S.ease(k, 16);
  const strict = S.ease('32.03s', 14);
  const glow = S.on('29.83s') ? clamp01(1 - Math.abs(S.f - S.at('29.83s') - 10) / 12) : 0;
  const tf = `translate(${OX}px, ${OY}px) scale(${SC})`;
  const rigSvg = (part: 'noModel' | 'model', grey = 0) => (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, transform: tf, transformOrigin: '0 0'}}>
      <Rig part={part} grey={grey} off={part === 'noModel' ? Math.max(off, 0.06 * unclamp) : 0} lit={n => n === 'model' ? glow : 0} />
    </svg>
  );
  // hardware that slides into the vacated places (frame coords at scale 1, mapped by the same transform)
  const HWB = (x: number, y: number, w: number, h: number, t: string, k: K) => {
    const p = hw(k);
    return p > 0 ? <g opacity={p} transform={`translate(${(1 - p) * (x < 900 ? -300 : 300)},0)`}>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={rgba(C.slate, 0.14)} stroke={strict > 0 ? mix(C.slate, C.teal, strict) : C.slate} strokeWidth={strict > 0 ? 6 : 4} />
      {Array.from({length: Math.floor(w / 50)}, (_, i) => <line key={i} x1={x + 25 + i * 50} y1={y + h} x2={x + 25 + i * 50} y2={y + h + 14} stroke={C.copper} strokeWidth={4} />)}
      <text x={x + w / 2} y={y + h / 2 + 11} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={32} fontWeight={700}>{t}</text>
      <line x1={x < 900 ? x + w : x} y1={y + h / 2} x2={x < 900 ? 720 : 1200} y2={y + h / 2} stroke={strict > 0 ? C.teal : C.copper} strokeWidth={4} />
    </g> : null;
  };
  return (
    <>
      <H color={C.gold} at={0}>What gets replaced?</H>
      {/* a faint player outline behind the rig */}
      <Svg><Player x={OX + 960 * SC} y={OY + 610 * SC} s={3.2 * SC} c={C.slate} o={S.ease('2.00s', 16) * 0.22} dash /></Svg>
      {gOn ? <Fx x={0} y={0} w={1920} h={1080} effects={[grayscale({amount: gAmt})]}>{rigSvg('noModel')}</Fx>
        : <div style={{position: 'absolute', inset: 0, opacity: 1 - (plain ? off : 0)}}>{rigSvg('noModel', plain ? 1 : 0)}</div>}
      {rigSvg('model')}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, transform: tf, transformOrigin: '0 0'}}>
        {HWB(160, 520, 340, 92, 'buttons', '21.27s')}
        {HWB(160, 760, 340, 110, 'display', '22.31s')}
        {HWB(1420, 520, 300, 92, 'DAC', '23.39s')}
        {/* the two label slots */}
        <rect x={760} y={810} width={400} height={44} rx={10} fill={S.on('13.63s') ? rgba(C.green, 0.15) : 'none'} stroke={S.on('13.63s') ? C.green : C.dim} strokeWidth={3} strokeDasharray={S.on('13.63s') ? undefined : '8 6'} />
        {S.on('13.63s') ? <text x={960} y={842} textAnchor="middle" fill={C.green} fontFamily={FONT} fontSize={28} fontWeight={800} opacity={S.ease('13.63s', 10)}>✓ Keep: use unmodified</text> : null}
        <g opacity={1 - off}>
          <rect x={1260} y={884} width={440} height={44} rx={10} fill="none" stroke={S.on('15.63s') ? GREY : C.dim} strokeWidth={3} strokeDasharray={S.on('15.63s') ? undefined : '8 6'} />
          {S.on('15.63s') ? <text x={1480} y={916} textAnchor="middle" fill="#c9cbd0" fontFamily={FONT} fontSize={28} fontWeight={800} opacity={S.ease('15.63s', 10)}>Replace: sandbox-only code</text> : null}
        </g>
      </svg>
      <Lb at="4.12s" x={100} y={840} w={1240} s={34} c={C.text} wrap>Which boxes get replaced, and which must stay exactly as they are?</Lb>
      <Cap at="25.79s" x={100} y={940} s={32} c={C.blue}>the code you tested on the PC is the code that ships</Cap>
      <Lb at="32.03s" x={1380} y={420} s={30} c={C.teal}>strict interfaces</Lb>
      <Lb at="21.27s" x={1380} y={480} s={24} c={C.dim}>real buttons, display, DAC</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};

// S8-3: one time rail for script and log, each line's lag drawn; a rerun landing exactly on top
export const F28: React.FC = () => {
  const S = useS();
  const RX0 = 200, RX1 = 1700, RY = 545;
  const tx = (t: number) => lerp(RX0, RX1, t / 3);
  const runs: [number, number, K, K, string][] = [[0, 0.01, '7.52s', '10.80s', '+10 ms'], [1, 1.02, '15.68s', '19.04s', '+20 ms'], [2, 2.02, '20.32s', '22.72s', '+20 ms'], [2.5, 2.51, '26.08s', '28.24s', '+10 ms']];
  const rerun = S.ease('35.52s', 30);
  const id = S.on('32.40s');
  const T = (t: string, c = C.gold) => <span style={{color: c}}>{t}</span>;
  return (
    <>
      <H color={C.gold} at={0}>The script and the log</H>
      <CodeCard x={100} y={230} w={1340} s={24} gutter={C.blue} at="2.00s" title="input script" lines={[
        {t: <><Tok at="4.24s">Time</Tok>, <Tok at="5.04s">Action</Tok>, <Tok at="6.32s">Variable arguments</Tok> <span style={{color: C.dim}}>// comment</span></>},
        {t: <>{T('00:00.00')}, PowerOnClean           <span style={{color: C.dim}}>// do all of the initialization</span></>, hl: '7.52s', hlOut: '15.68s', hc: C.blue},
        {t: <>{T('00:01.00')}, PlayPressed            <span style={{color: C.dim}}>// no action, no song loaded</span></>, hl: '15.68s', hlOut: '20.32s', hc: C.blue},
        {t: <>{T('00:02.00')}, Search, "Still Alive"  <span style={{color: C.dim}}>// expect list back based on available matches</span></>, hl: '20.32s', hlOut: '26.08s', hc: C.blue},
        {t: <>{T('00:02.50')}, PlayPressed            <span style={{color: C.dim}}>// expect song to be played</span></>, hl: '26.08s', hlOut: '30.32s', hc: C.blue},
      ]} />
      <CodeCard x={100} y={625} w={1340} s={24} gutter={C.blue} at="6.32s" title="output log" lines={[
        {t: 'Time, Subsystem, Log message', c: C.dim},
        {t: <>{T('00:00.01')}, System, Initialization: sandbox version <Tok at="14.00s" c={C.lilac}>1.3.45</Tok></>, at: '10.80s'},
        {t: <>{T('00:01.02')}, Controller, Minor error: no song loaded</>, at: '19.04s'},
        {t: <>{T('00:02.02')}, Controller, 4 songs found for "Still Alive" search, selecting ID <Tok at="24.40s">0x1234</Tok></>, at: '22.72s', type: 18, hl: '32.40s', hc: C.lilac},
        {t: <>{T('00:02.51')}, Controller, Loading player class to play ID <Tok at="32.40s">0x1234</Tok></>, at: '28.24s', type: 16, hl: '32.40s', hc: C.lilac},
      ]} />
      <Svg>
        <g opacity={S.ease('7.28s', 14)}>
          <line x1={RX0} y1={RY} x2={RX1} y2={RY} stroke={C.gold} strokeWidth={4} />
          {[0, 1, 2, 3].map(t => <g key={t}><line x1={tx(t)} y1={RY - 6} x2={tx(t)} y2={RY + 6} stroke={C.gold} strokeWidth={3} /><Tx x={tx(t) + 8} y={RY - 12} s={22} c={rgba(C.gold, 0.8)} mono a="start">{t} s</Tx></g>)}
        </g>
        {runs.map(([ti, to, ki, ko, lag], i) => {
          const a = S.ease(ki, 10), b = S.ease(ko, 10);
          return (
            <g key={i}>
              {a > 0 ? <line x1={tx(ti)} y1={RY - 40 * a} x2={tx(ti)} y2={RY} stroke={C.blue} strokeWidth={5} /> : null}
              {b > 0 ? <g opacity={b}>
                <line x1={tx(to)} y1={RY} x2={tx(to)} y2={RY + 30} stroke={C.text} strokeWidth={5} />
                <line x1={tx(ti)} y1={RY - 12} x2={tx(to)} y2={RY + 14} stroke={C.text} strokeWidth={2} />
                <Tx x={tx(to) + 10} y={RY + 58} s={22} c={C.text} a="start">{lag}</Tx>
              </g> : null}
              {rerun > 0 ? <g opacity={clamp01(rerun * 4 - i)}>
                <line x1={tx(ti)} y1={RY - 34} x2={tx(ti)} y2={RY} stroke={rgba(C.gold, 0.55)} strokeWidth={11} />
                <line x1={tx(to)} y1={RY} x2={tx(to)} y2={RY + 30} stroke={rgba(C.gold, 0.55)} strokeWidth={11} />
              </g> : null}
            </g>
          );
        })}
      </Svg>
      {/* dashed ID ? slots at the ends of the first two log lines */}
      {id ? [[0, 56], [1, 48]].map(([r, n]) => (
        <div key={r} style={{position: 'absolute', left: 100 + 2 + 8 + 5 + 22 + n * 14.4 + 16, top: 625 + 2 + 36 + 15 + (r + 1) * 36 + 2, opacity: S.ease('32.40s', 10), padding: '0 8px', border: `2px dashed ${C.lilac}`, borderRadius: 6, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.lilac, lineHeight: 1.3}}>ID ?</div>
      )) : null}
      <Lb at="32.40s" x={1470} y={700} w={420} s={28} c={C.lilac} wrap>print the song ID on every line</Lb>
      <Lb at="37.36s" x={1470} y={290} w={420} s={28} c={C.gold} wrap>same script, same run: rerun after every small change</Lb>
      <Illus x={1720} y={RY - 72} t="illustration" at="7.28s" />
    </>
  );
};

// S8-4: a run lifted onto a bench rig; two threads that look alike and don't mate
export const F29: React.FC = () => {
  const S = useS();
  const shrink = S.ease('1.52s', 22);
  const pathLit = S.ease('5.28s', 10);
  const lift = S.ease('6.08s', 18);
  const fade = S.ease('41.04s', 16);
  const th = S.ease('25.60s', 14);
  const meet = S.ease('29.04s', 20);
  const thread = (x: number, dir: number, pitch: number, label: string) => {
    const pts = Array.from({length: 9}, (_, i) => `${x + dir * i * pitch},${i % 2 ? 680 : 700}`).join(' L');
    const pts2 = Array.from({length: 9}, (_, i) => `${x + dir * i * pitch},${i % 2 ? 820 : 800}`).join(' L');
    return (
      <g>
        <rect x={dir > 0 ? x - 300 : x} y={690} width={300} height={120} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} transform={dir > 0 ? undefined : undefined} />
        <path d={`M${pts}`} fill="none" stroke={C.slate} strokeWidth={4} />
        <path d={`M${pts2}`} fill="none" stroke={C.slate} strokeWidth={4} />
        <text x={dir > 0 ? x - 150 : x + 150} y={760} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={30} fontWeight={700}>{label}</text>
      </g>
    );
  };
  return (
    <>
      <H color={C.blue} at={0}>Any scale, at a cost</H>
      {/* the S8-1 rig, shrunk into the top-left corner */}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, transform: `translate(${lerp(0, 90, shrink)}px, ${lerp(0, 230, shrink)}px) scale(${lerp(1, 0.34, shrink)})`, transformOrigin: '0 0'}}>
        <Rig lit={n => (n === 'writeDAC' ? pathLit : 0)} />
        {pathLit > 0 ? <rect x={1180} y={540} width={560} height={60} rx={12} fill={rgba(C.gold, 0.25 * pathLit)} /> : null}
      </svg>
      {/* the small bench rig */}
      <Svg>
        <g opacity={lift} transform={`translate(${(1 - lift) * -300},${(1 - lift) * -100})`}>
          <g opacity={1}>
            {fade > 0 ? <rect x={780} y={250} width={980} height={330} rx={20} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="14 10" opacity={fade} /> : null}
            <g opacity={1 - 0.75 * fade}>
              <rect x={800} y={520} width={940} height={20} rx={6} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} />
              {S.on('7.68s') ? <g opacity={S.ease('7.68s', 12)}><Pipe d="M820,400 L1080,400" w={36} /></g> : null}
              {S.on('9.04s') ? <g opacity={S.ease('9.04s', 12)}><Pipe d="M1460,400 L1720,400" w={36} /></g> : null}
              {S.on('11.28s') ? <g opacity={S.ease('11.28s', 12)}>
                <rect x={1080} y={340} width={380} height={120} rx={16} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={4} />
              </g> : null}
              {S.on('13.68s') ? <g opacity={S.ease('13.68s', 12)}>
                <rect x={1100} y={460} width={20} height={60} fill={C.slate} /><rect x={1420} y={460} width={20} height={60} fill={C.slate} />
                <rect x={1100} y={456} width={340} height={14} rx={4} fill={rgba(C.teal, 0.5)} stroke={C.teal} strokeWidth={2} />
              </g> : null}
              {S.on('19.12s') ? <g opacity={S.ease('19.12s', 12)}><Pipe d="M900,300 L900,382" w={30} /></g> : null}
              {S.on('20.80s') ? <rect x={872} y={270} width={56} height={34} rx={6} fill={rgba(C.teal, 0.4)} stroke={C.teal} strokeWidth={3} opacity={S.ease('20.80s', 10)} /> : null}
            </g>
          </g>
        </g>
        {/* two threads that look alike and don't mate */}
        {th > 0 ? <g opacity={th}>
          {thread(lerp(400, 560, meet), 1, 18, 'PC')}
          {thread(lerp(760, 590, meet), -1, 21, 'device')}
        </g> : null}
        {meet > 0.9 ? <Mark x={575} y={870} p={S.ease('29.04s', 10, 20)} s={0.9} /> : null}
      </Svg>
      <Lb at="7.68s" x={930} y={300} s={24} c={C.text}>file name in</Lb>
      <Lb at="9.04s" x={1480} y={300} s={24} c={C.text}>bitstream out</Lb>
      <Lb at="10.40s" x={830} y={440} s={24} c={C.slate}>view</Lb>
      <Lb at="10.40s" x={1640} y={440} s={24} c={C.slate}>view</Lb>
      <Lb at="11.28s" x={1090} y={352} w={360} s={24} c={C.text} center wrap>the conversion: logic and data</Lb>
      <Lb at="12.32s" x={1090} y={418} w={360} s={26} c={C.blue} center>model</Lb>
      <Lb at="13.68s" x={1100} y={548} s={24} c={C.teal}>file handler: controller</Lb>
      <Lb at="16.00s" x={1100} y={584} s={24} c={C.dim} out="23.04s">what changes between PC and device</Lb>
      <Lb at="20.80s" x={940} y={256} s={24} c={C.teal} out="23.04s">its own interface object</Lb>
      <Lb at="22.08s" x={1260} y={256} s={24} c={C.dim} out="23.04s">· or several files</Lb>
      <Lb at="24.00s" x={1000} y={650} s={34} c={C.text}>a sandbox costs time</Lb>
      <Lb at="27.84s" x={250} y={630} s={28} c={C.text} mono>int</Lb>
      <Lb at="27.84s" x={820} y={630} s={28} c={C.text} mono>int</Lb>
      <Lb at="29.84s" x={1000} y={700} s={30} c={C.text}>the compiler may behave differently</Lb>
      <Lb at="33.92s" x={1000} y={760} s={30} c={C.dim}>hold off unless the algorithm is complex</Lb>
      <Lb at="35.76s" x={1000} y={806} s={30} c={C.dim}>or the hardware is far away</Lb>
      <Lb at="38.24s" x={100} y={920} s={32} c={C.text}>building it now: a trade</Lb>
      <Lb at="41.04s" x={100} y={966} s={32} c={C.gold}>being able to build one: a design question</Lb>
      <Illus x={1000} y={880} t="illustration · no sizes" at="25.60s" />
    </>
  );
};
