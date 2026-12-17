// Part 2: insert only if absent, update from the old value, the hash function, and the close.
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {liquidContours} from '@remotion/effects/liquid-contours';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {monoStack} from '../palette';
import {Standings, standingsGeom} from '../tray';
import {ZdTray, zg, ZCH} from './b';
import {CODE, OUT, TEXT, COUNTS, HASH} from '../values.mjs';

const mono = monoStack(MONO);
type K = string | number;

const Runner: React.FC<{t: string; x: number; y0: number; y1: number; at: K; d?: number; dur?: number; miss?: boolean; c?: string}> = ({t, x, y0, y1, at, d = 0, dur = 22, miss, c = C.blue}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, dur, d);
  const fade = S.ease(at, 10, d + dur + 10);
  return (
    <div style={{position: 'absolute', left: x, top: interpolate(p, [0, 1], [y0, y1]) - 30, opacity: Math.min(1, S.lin(at, 6, d) * 1.5) * (1 - fade),
      fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg, background: c, borderRadius: 999, padding: '8px 22px', boxShadow: `0 0 22px ${rgba(c, 0.6)}`, whiteSpace: 'nowrap'}}>{t}{miss ? '  ✗' : ''}</div>
  );
};

// ------------------------------------------------------------------ S0702 Insert only if absent (pause)
export const S0702: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const BX = 1180, BY = 250, BW = 620;
  const g = standingsGeom(BX, BY, BW);
  const hover = S.ease('blue', 12, 16);
  const hoverOut = S.ease('blue', 16, 46);
  return (<>
    <H at="entry" color={C.teal}>Insert only if absent</H>
    <div style={{opacity: dim}}>
      <RustCard x={110} y={250} s={28} at="entry" code={CODE.entry[1]} hl={[{line: 2, at: 'yellow', color: C.gold}, {line: 3, at: 'blue', color: C.blue}]} />
      <div style={{position: 'absolute', left: 110, top: 500, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.6}}>
        <div style={{opacity: S.ease('entry', 12, 10)}}><span style={{fontFamily: mono, color: C.blue}}>entry(key)</span> → an <span style={{fontFamily: mono, color: C.teal}}>Entry</span>: there, or not</div>
        <div style={{opacity: S.ease('or', 12)}}><span style={{fontFamily: mono, color: C.blue}}>or_insert(v)</span> inserts only if absent,</div>
        <div style={{opacity: S.ease('or', 12, 14)}}>and returns <span style={{fontFamily: mono, color: C.teal}}>&amp;mut</span> the value now in the map</div>
      </div>
      <Standings x={BX} y={BY} w={BW} at="entry" rows={[{k: 'Blue', v: 10, lit: 'blue'}, {k: 'Yellow', v: 50, at: 'yellow', d: 30, kc: C.gold}]} />
    </div>
    <Question at="q">Start with Blue 10. Then <span style={{fontFamily: mono, color: C.blue}}>entry("Yellow").or_insert(50)</span> and <span style={{fontFamily: mono, color: C.blue}}>entry("Blue").or_insert(50)</span>. What's in the map?</Question>
    <Ring x={1700} y={850} />
    {after > 0 ? <>
      <Runner t="Yellow" x={BX + 250} y0={BY - 40} y1={g.rowMid(1)} at="yellow" dur={22} miss c={C.gold} />
      <Lab x={BX} y={BY + 380} s={26} c={C.gold} o={S.ease('yellow', 10, 30) * (1 - S.ease('blue', 8))}>no Yellow row: 50 goes in</Lab>
      <Runner t="Blue" x={BX + 250} y0={BY - 40} y1={g.rowMid(0)} at="blue" dur={16} />
      {S.on('blue', 16) ? <div style={{position: 'absolute', left: BX + BW + 10, top: g.rowTop(0) + 6 - hoverOut * 30, fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.gold, opacity: hover * (1 - hoverOut),
        border: `2px dashed ${rgba(C.gold, 0.7)}`, borderRadius: 10, padding: '4px 12px'}}>50</div> : null}
      <Lab x={BX} y={BY + 380} s={26} c={C.blue} o={S.ease('blue', 10, 40)}>Blue is there: it keeps its 10</Lab>
      <TerminalCard x={110} y={720} s={28} at="print" lines={[OUT.entry]} />
      <Illus x={110 + 28 * 0.6 * 26 + 120} y={680} t="order varies" o={S.ease('print', 10, 10)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0703 Update from the old value
export const S0703: React.FC = () => {
  const S = useS();
  const words = TEXT.split(' ');
  const ts = 46, TW = TEXT.length * ts * 0.6 + ts * 1.2, TX = 1000 + (820 - TW) / 2, TY = 250;
  // the snow panel and the counters along its floor
  const PX = 980, PY = 340, PW = 840, PH = 470;
  const names = COUNTS.map(([w]) => w as string);
  const cxOf = (w: string) => PX + 40 + names.indexOf(w) * 270 + 120;
  const CYc = PY + PH - 150;
  // each word: when it starts falling (the second "world" waits for its own cue)
  const startAt = (i: number): [K, number] => i === 3 ? ['second', 0] : ['fall', i * 14];
  let colStart = 0;
  const wordX = words.map(w => { const x = TX + ts * 0.6 + colStart * ts * 0.6; colStart += w.length + 1; return x; });
  const landed = (i: number) => S.ease(startAt(i)[0], 30, startAt(i)[1]) >= 1;
  const count = (w: string) => words.filter((ww, i) => ww === w && landed(i)).length;
  const t = Math.max(0, (S.f - S.at('fall')) / 30);
  return (<>
    <H at="words" color={C.green}>Update from the old value</H>
    <RustCard x={90} y={250} s={26} at="words" code={CODE.count[1]} hl={[{line: 5, at: 'fall', color: C.blue}, {line: 6, at: 'inc', color: C.gold}]} />
    <div style={{position: 'absolute', left: TX, top: TY, fontFamily: mono, fontSize: ts, fontWeight: 700, color: '#e8d48a', whiteSpace: 'pre', opacity: S.ease('words', 12)}}>
      "<span style={{opacity: S.on('fall') ? 0.25 : 1}}>{TEXT}</span>"
    </div>
    {S.on('fall') ? <Fx x={PX} y={PY} w={PW} h={PH} effects={[snowFall({time: t, flakes: 1600, size: 5, speed: 60, wind: 10, seed: 3, sceneDepth: 3000, opacity: 1})]}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #121a24, #0d1219)'}} />
    </Fx> : null}
    {S.on('fall') ? <Illus x={PX + PW - 170} y={PY + PH + 10} o={S.ease('fall', 10)} /> : null}
    {/* the counters */}
    {S.on('fall') ? names.map((w, k) => {
      const n = count(w);
      return (
        <div key={w} style={{position: 'absolute', left: cxOf(w) - 120, top: CYc, width: 240, height: 120, borderRadius: 14, background: rgba(C.green, 0.1), border: `2.5px solid ${rgba(C.green, 0.7)}`, opacity: S.ease('fall', 12, k * 3), textAlign: 'center'}}>
          <div style={{fontFamily: mono, fontSize: 28, color: C.text, marginTop: 10}}>{w}</div>
          <div style={{fontFamily: mono, fontSize: 56, fontWeight: 700, color: C.green, lineHeight: 1.1}}>{n}</div>
        </div>
      );
    }) : null}
    {/* the words drifting down onto their counters */}
    {words.map((w, i) => {
      const [k, d] = startAt(i);
      if (!S.on(k, d)) return null;
      const p = S.ease(k, 30, d);
      const sway = Math.sin(p * Math.PI * 2) * 30 * (1 - p);
      return <div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [wordX[i], cxOf(w) - w.length * 18]) + sway, top: interpolate(p, [0, 1], [TY, CYc - 54]), fontFamily: mono, fontSize: interpolate(p, [0, 1], [ts, 30]), fontWeight: 700, color: '#e8d48a', opacity: 1 - S.ease(k, 8, d + 30)}}>{w}</div>;
    })}
    <TerminalCard x={90} y={760} s={26} at="print" lines={[OUT.count]} />
    <Illus x={90} y={716} t="order varies" o={S.ease('print', 10, 10)} />
  </>);
};

// ------------------------------------------------------------------ S0704 The hash function
export const S0704: React.FC = () => {
  const S = useS();
  const FX = 780, FY = 380, FW = 380, FH = 240;
  const enter = S.ease('box', 26, 6);
  const mixT = Math.max(0, S.f - S.at('mix'));
  const out = S.ease('mix', 22, 60);
  const fall = S.ease('drop', 22);
  const nb = HASH.of, bw = 90, bg = 12, BX0 = 1040, BY0 = 800;
  const bx = (i: number) => BX0 + i * (bw + bg);
  const swap = S.on('swap', 6) && !S.on('swap', 50);
  return (<>
    <H at="box" color={C.violet}>The hash function</H>
    {/* the key going in */}
    <div style={{position: 'absolute', left: interpolate(enter, [0, 1], [180, FX - 120]), top: FY + FH / 2 - 34, opacity: S.ease('box', 10) * (1 - S.ease('box', 8, 26)),
      fontFamily: mono, fontSize: 40, fontWeight: 700, color: '#e8d48a', background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 12, padding: '6px 18px'}}>"Blue"</div>
    {/* the function box; inside, the mixing bands */}
    <div style={{position: 'absolute', left: FX - 8, top: FY - 8, width: FW + 16, height: FH + 16, borderRadius: 22, border: `4px solid ${C.violet}`, background: '#0d0f13', opacity: S.ease('box', 12)}} />
    {S.on('mix') ? <Fx x={FX} y={FY} w={FW} h={FH} effects={[liquidContours({firstColor: '#7a63d6', secondColor: '#101420', spacing: 44, scale: 220, complexity: 0.35, smoothness: 0.8, seed: 7, offsetX: mixT * 1.6, offsetY: mixT * 0.9, phase: 3.23 + mixT * 0.05})]} style={{borderRadius: 16, opacity: 1}}>
      <div />
    </Fx> : null}
    <div style={{position: 'absolute', left: FX, top: FY - 64, width: FW, textAlign: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, color: swap ? C.orange : C.violet, opacity: S.ease('box', 12)}}>{swap ? 'faster hasher' : 'SipHash'}</div>
    {/* the number out, and into a bucket */}
    {S.on('mix', 60) ? <div style={{position: 'absolute', left: interpolate(fall, [0, 1], [FX + FW + 40 + 0 * out, bx(HASH.bucket) - 150 + bw / 2]), top: interpolate(fall, [0, 1], [FY + FH / 2 - 26, BY0 - 72]), opacity: out,
      fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap', width: 300 + 300 * (1 - fall) * 0, textAlign: fall > 0 ? 'center' : undefined}}>{HASH.hex}</div> : null}
    {S.on('mix', 60) ? <Illus x={FX + FW + 40} y={FY + FH / 2 + 30} t="for example: fixed keys" o={out * (1 - fall)} /> : null}
    {S.on('mix', 40) ? <>
      {Array.from({length: nb}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: bx(i), top: BY0, width: bw, height: 110, borderRadius: '0 0 18px 18px', border: `3px solid ${rgba(i === HASH.bucket && fall >= 1 ? C.gold : C.slate, 0.8)}`, borderTop: 'none',
          background: i === HASH.bucket && fall >= 1 ? rgba(C.gold, 0.15) : rgba(C.slate, 0.06), opacity: S.ease('mix', 10, 40 + i * 2)}}>
          <div style={{position: 'absolute', bottom: -40, width: bw, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.dim}}>{i}</div>
          {i === HASH.bucket && fall >= 1 ? <div style={{position: 'absolute', top: 30, width: bw, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.text}}>Blue</div> : null}
        </div>
      ))}
      <Illus x={BX0} y={BY0 + 160} t="illustration: 8 buckets" o={S.ease('mix', 10, 50)} />
    </> : null}
    {S.on('mix') ? <Lab x={140} y={760} w={860} s={30} c={C.text} o={S.ease('mix', 12, 10)}>resists denial-of-service attacks that feed a table keys chosen to collide</Lab> : null}
    {S.on('drop') ? <Lab x={FX} y={FY + FH + 40} w={FW} center s={30} c={C.violet} o={S.ease('drop', 12)}>SipHash · safe first</Lab> : null}
    {S.on('swap') ? <Lab x={140} y={880} w={860} s={28} c={C.dim} o={S.ease('swap', 12)}>too slow for you? plug in a different hasher (crates on <span style={{fontFamily: mono, color: C.blue}}>crates.io</span>)</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0801 Close
export const S0801: React.FC = () => {
  const S = useS();
  const back = S.ease('back', 16);
  const mp = S.ease('map', 16);
  const tries = [{k: 't1', t: 'the median and mode of a list of numbers'}, {k: 't2', t: 'Pig Latin, minding UTF-8'}, {k: 't3', t: 'a text interface that files employees into departments'}];
  return (<>
    {/* callback: the byte tray with Зд's brackets (left), the standings board (right), both small */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.6)', transformOrigin: '0 0', opacity: back}}>
      <div style={{position: 'absolute', left: 0, top: 390, width: 1920, height: 400}}>
        <ZdTray y={160} at="back" starts={false} brk={i => (i < 2 ? C.gold : undefined)} letter={i => (i < 2 ? {} : {o: 0.4})} />
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={`M${zg.left(0) + 2},${160 + ZCH + 34} V${160 + ZCH + 18} H${zg.right(3) - 2} V${160 + ZCH + 34}`} fill="none" stroke={C.gold} strokeWidth={8} />
        </svg>
      </div>
    </div>
    <Lab x={74} y={160} s={32} c={C.gold} o={back}>slice by byte range, or ask for <span style={{fontFamily: mono, color: C.blue}}>chars</span> or <span style={{fontFamily: mono, color: C.blue}}>bytes</span></Lab>
    <div style={{position: 'absolute', left: 1180, top: 160, width: 1300, height: 900, transform: 'scale(0.7)', transformOrigin: '0 0', opacity: mp}}>
      <Standings x={0} y={0} w={620} at="map" rows={[{k: 'Blue', v: 10}, {k: 'Yellow', v: 50, kc: C.gold}]} minRows={2} />
    </div>
    <Lab x={1180} y={380} w={660} s={30} c={C.text} o={mp}>by key: <span style={{fontFamily: mono, color: C.blue}}>insert</span> overwrites, <span style={{fontFamily: mono, color: C.blue}}>entry</span> fills only if absent</Lab>
    <Lab x={160} y={520} s={30} c={C.dim} o={S.ease('try', 12)} wt={800} style={{letterSpacing: 2}}>THINGS TO TRY</Lab>
    {tries.map((t, i) => <Lab key={i} x={160} y={580 + i * 62} s={36} c={C.text} o={S.ease(t.k, 12)} wt={600}><span style={{color: C.green}}>▸ </span>{t.t}</Lab>)}
    {S.on('end') ? <div style={{position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontFamily: FONT, fontSize: 56, fontWeight: 800, color: C.text, opacity: S.ease('end', 16), lineHeight: 1.3}}>
      Bytes, not letters: slice by range or iterate.<br /><span style={{color: C.teal}}>Look up by key: a hash map.</span>
    </div> : null}
  </>);
};
