// Chapters 0 and 1: cold open; why types.
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {lensBlur} from '@remotion/effects/lens-blur';
import {duotone} from '@remotion/effects/duotone';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, Who, lerp, clamp01, TC, Strip} from '../motifs';

// ---------------------------------------------------------------- the year bar
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const BX = 160, BW = 1600, BY = 560;
export const MayCard: React.FC<{x: number; y: number; s?: number; day?: string; sub?: React.ReactNode}> = ({x, y, s = 1, day = '6', sub}) => (
  <div style={{position: 'absolute', left: x - 90 * s, top: y, width: 180 * s}}>
    <div style={{borderRadius: 14 * s, overflow: 'hidden', border: `3px solid ${C.blue}`, background: '#f4f6fb', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
      <div style={{background: C.blue, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 28 * s, textAlign: 'center', padding: `${4 * s}px 0`, letterSpacing: 2}}>MAY</div>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 84 * s, color: '#1a2140', textAlign: 'center', lineHeight: 1.15}}>{day}</div>
    </div>
    {sub ? <div style={{textAlign: 'center', marginTop: 8}}>{sub}</div> : null}
  </div>
);
export const S0001: React.FC = () => {
  const S = useS();
  const leap = S.ease('leap', 30, 20);
  const days = DAYS.map((d, i) => (i === 1 ? d + leap : d));
  const total = days.reduce((a, b) => a + b, 0);
  const px = (day: number) => BX + ((day - 0.5) / total) * BW;
  let acc = 0;
  const may6 = days.slice(0, 4).reduce((a, b) => a + b, 0) + 6;
  const tom = S.on('tom') && !S.on('mult') ? S.ease('tom', 14) : 0;
  const cardDay = may6 + tom;
  const land = S.ease('may', 26);
  const n = Math.round(may6);
  return (
    <>
      {MONTHS.map((m, i) => {
        const x0 = BX + (acc / total) * BW, w = (days[i] / total) * BW; acc += days[i];
        if (!S.on('tape', i * 3)) return null;
        const p = S.sp('tape', i * 3);
        return (
          <div key={m} style={{position: 'absolute', left: x0, top: BY - (1 - p) * 120, width: w - 2, height: 56, opacity: Math.min(1, p * 1.5), background: rgba(i % 2 ? C.blue : C.teal, i === 1 && leap > 0 ? 0.5 : 0.25), border: `2px solid ${rgba(i % 2 ? C.blue : C.teal, 0.8)}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <T s={22} w={800}>{m}</T>
          </div>
        );
      })}
      <In at="tape" x={BX} y={BY + 66} w={BW}>
        <div style={{position: 'relative', height: 30}}>
          {[1, 32, 60 + Math.round(leap), 91 + Math.round(leap), 121 + Math.round(leap), 182, 244, 305, 366].map(d => <T key={d} s={20} w={600} c={C.dim} style={{position: 'absolute', left: px(d) - BX - 12}}>{d}</T>)}
        </div>
      </In>
      <In at="tape" x={160} y={240} w={1400}><T s={30} w={600} c={C.dim}>a parking lot counts cars per day · a day is an integer, 1 to 366</T></In>
      {S.on('may') ? (
        <>
          <MayCard x={px(cardDay)} y={lerp(160, 300, land)} s={1} day={tom > 0.5 ? '7' : '6'} />
          <div style={{position: 'absolute', left: px(cardDay) - 2, top: 300 + 210, width: 4, height: BY - 510, background: C.blue, opacity: land}} />
          <div style={{position: 'absolute', left: px(cardDay) - 60, top: BY + 110, width: 120, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.blue, opacity: land}}>{n + (tom > 0.5 ? 1 : 0)}</div>
        </>
      ) : null}
      {S.on('tom') && !S.on('mult') ? <T s={30} w={800} c={C.green} style={{position: 'absolute', left: px(may6) + 130, top: 420}}>tomorrow: n + 1</T> : null}
      {S.on('mult') ? (
        <div style={{position: 'absolute', left: 1080, top: 300, opacity: S.lin('mult', 12) * (S.on('leap') ? 1 - 0.7 * S.lin('leap', 10) : 1)}}>
          <T s={40} w={700} mono>126 × 127 = 16002 <span style={{color: C.green}}>✓</span></T>
          <T s={40} w={700} style={{marginTop: 14}}>May 6 × May 7 = <span style={{color: C.red}}>✗</span></T>
          <Illus x={0} y={130} />
        </div>
      ) : null}
      {leap > 0 ? <T s={30} w={800} c={C.amber} style={{position: 'absolute', left: BX + 100, top: BY - 50, opacity: leap}}>leap year: Feb 29 → May 6 is day 127</T> : null}
      <Foot at="leap" d={40} y={900} s={32} c={C.text}>The representation is not the thing it represents.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Bits, with levels
export const S0002: React.FC = () => {
  const S = useS();
  const px = S.lin('pix', 50);
  const block = 1 + Math.round(px * px * 70);
  const bitsOn = S.on('pix', 46);
  const levels = ['bits', 'integer 126', 'day of the year', 'May 6'];
  const bits = '1111110';
  return (
    <>
      {!bitsOn ? (
        <Fx x={930} y={200} w={400} h={420} effects={block > 1 ? [pixelate({blockSize: block})] : []}>
          <MayCard x={200} y={60} s={1.5} />
        </Fx>
      ) : null}
      {bitsOn ? (
        <div style={{position: 'absolute', left: 820, width: 620, top: 640, display: 'flex', justifyContent: 'center', gap: 10, opacity: S.lin('pix', 10, 46)}}>
          {bits.split('').map((b, i) => <div key={i} style={{width: 74, height: 90, borderRadius: 10, border: `2.5px solid ${TC.raw}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 52, color: C.text}}>{b}</div>)}
        </div>
      ) : null}
      {levels.map((l, i) => S.on('levels', i * 18) ? (
        <div key={l} style={{position: 'absolute', left: 1130 - 280 - i * 30, top: 600 - (i + 1) * 80, width: 560 + i * 60, opacity: S.lin('levels', 12, i * 18)}}>
          <div style={{height: 14, borderTop: `3px solid ${[TC.raw, C.blue, C.teal, C.gold][i]}`, borderLeft: `3px solid ${[TC.raw, C.blue, C.teal, C.gold][i]}`, borderRight: `3px solid ${[TC.raw, C.blue, C.teal, C.gold][i]}`, borderRadius: '8px 8px 0 0'}} />
          <T s={30} w={800} c={[C.dim, C.blue, C.teal, C.gold][i]} center style={{marginTop: -52}}>{l}</T>
        </div>
      ) : null)}
      <In at="pix" x={120} y={240} w={560}>
        <T s={28} w={500} lh={1.4} style={{fontStyle: 'italic'}}>“Any arbitrary structure may be described in terms of bit strings; and by introducing the idea of levels we can have a systematic code for any structure…”</T>
        <Who x={0} y={200} at="pix">Konrad Zuse, on the Plankalkül (1945)</Who>
      </In>
      <Foot at="levels" d={70} y={900} s={30} c={C.text}>Types say what the bits mean, how they are laid out, and what may be done with them.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Data in imperative languages
export const S0101: React.FC = () => {
  const S = useS();
  const blur = S.on('pane') ? (S.on('lift') ? 1 - S.lin('lift', 20) : S.lin('pane', 16)) : 0;
  const t = S.f - S.at('three');
  const k = Math.floor(t / 20) % 3;
  const run = (t % 120) / 120;
  const alive = Math.floor(t / 40) % 2 === 0;
  const demos = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 380}}>
      {/* assignable parts */}
      <div style={{position: 'absolute', left: 40, top: 40}}>
        <T s={28} w={800} c={C.text}>assignable parts</T>
        <div style={{display: 'flex', marginTop: 20}}>
          {[0, 1, 2].map(i => <div key={i} style={{width: 100, height: 80, border: `3px solid ${i === k ? C.gold : C.blue}`, background: rgba(C.blue, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.text}}>{i === k ? (t % 20) : [4, 7, 2][i]}</div>)}
        </div>
      </div>
      {/* fixed layout */}
      <div style={{position: 'absolute', left: 620, top: 40}}>
        <T s={28} w={800} c={C.text}>layout fixed before the run</T>
        <div style={{position: 'relative', marginTop: 20, width: 420, height: 80, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1)}}>
          {[0, 1, 2, 3, 4, 5, 6].map(i => <div key={i} style={{position: 'absolute', left: i * 60, top: -14, width: 2, height: 14, background: C.teal}} />)}
        </div>
        <div style={{marginTop: 16, display: 'inline-block', padding: '6px 16px', borderRadius: 10, border: `2px solid ${run < 0.5 ? C.slate : C.green}`, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: run < 0.5 ? C.slate : C.green}}>{run < 0.5 ? 'compile' : '▶ run'}</div>
      </div>
      {/* explicit storage */}
      <div style={{position: 'absolute', left: 1180, top: 40}}>
        <T s={28} w={800} c={C.text}>explicit allocation</T>
        <div style={{display: 'flex', gap: 16, marginTop: 20, alignItems: 'center'}}>
          <div style={{padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.green}`, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.green, opacity: alive ? 1 : 0.4}}>allocate</div>
          <div style={{padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.red}`, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.red, opacity: alive ? 0.4 : 1}}>free</div>
          <div style={{width: 80, height: 80, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.2), opacity: alive ? 1 : 0.1}} />
        </div>
      </div>
    </div>
  );
  return (
    <>
      <H color={C.blue}>Data in imperative languages</H>
      <In at="three" x={110} y={300} w={1700} h={380} from="fade">
        <Fx w={1700} h={380} effects={blur > 0.01 ? [lensBlur({radius: 18 * blur, samples: 24})] : []}>{demos}</Fx>
        {blur > 0.01 ? <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: rgba('#c8d4ff', 0.08 * blur), border: `2px solid ${rgba(C.slate, 0.4 * blur)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={36} w={800} c={C.text} style={{opacity: blur}}>value-centred languages hide this</T></div> : null}
      </In>
      <Foot at="lift" d={10} y={780} s={40} c={C.gold}>Here, we look underneath.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Basic and constructed
const BASIC: [string, string, number][] = [['char', TC.char, 1], ['integer', TC.int, 2], ['real', TC.real, 4], ['boolean', TC.bool, 1]];
export const S0102: React.FC = () => {
  const S = useS();
  const gates = ['named', 'computed', 'assigned', 'passed'];
  const g = S.on('gates') ? clamp01((S.f - S.at('gates', 10)) / 60) : 0;
  let off = 0;
  return (
    <>
      <H color={C.blue}>Basic and constructed</H>
      {BASIC.map(([t, c, w], i) => {
        const x = 160 + off * 110; off += w + 0.3;
        const p = S.ease('basic', 20, i * 8);
        return (
          <div key={t} style={{position: 'absolute', left: x, top: lerp(250, 300, p), width: w * 110 - 8, height: 70, borderRadius: 10, border: `3px solid ${c}`, background: rgba(c, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.text, opacity: S.on('basic', i * 8) ? 1 : 0}}>{t}</div>
        );
      })}
      <In at="basic" d={30} x={160} y={385} w={1100}><T s={24} w={600} c={C.dim}>each fits machine locations: a byte, a word, two words</T></In>
      {S.on('gates') ? (
        <div style={{position: 'absolute', left: 160, top: 450, width: 700}}>
          <T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>first-class</T>
          <div style={{position: 'relative', height: 100, marginTop: 14}}>
            {gates.map((x, i) => <div key={x} style={{position: 'absolute', left: i * 150, top: 0, width: 130, padding: '8px 0', textAlign: 'center', borderRadius: 10, border: `2.5px solid ${g * 4 > i + 0.3 ? C.green : C.line}`, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: g * 4 > i + 0.3 ? C.green : C.dim}}>{x}</div>)}
            <div style={{position: 'absolute', left: lerp(-40, 580, g), top: 56, padding: '4px 12px', borderRadius: 8, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.25), fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>42</div>
          </div>
        </div>
      ) : null}
      {['array', 'record', 'set', 'pointer'].map((t, i) => (
        <In key={t} at="cons" d={i * 10} x={160 + i * 300} y={620} w={260} h={120}>
          <div style={{height: '100%', borderRadius: 14, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
            <T s={28} w={800}>{t}</T>
            <div style={{display: 'flex', gap: 4}}>
              {(t === 'array' ? [TC.char, TC.char, TC.char, TC.char] : t === 'record' ? [TC.int, TC.real, TC.char] : t === 'set' ? [TC.set, TC.set, TC.set, TC.set, TC.set] : [TC.ptr]).map((c, j) => <div key={j} style={{width: t === 'set' ? 16 : t === 'record' ? 24 + j * 8 : 28, height: 22, background: rgba(c, 0.5), border: `2px solid ${c}`, borderRadius: 4}} />)}
            </div>
          </div>
        </In>
      ))}
      <In at="expr" x={160} y={790} w={1500}>
        <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.text, whiteSpace: 'pre'}}>
          <span style={{color: '#8fb8ff', opacity: S.lin('expr', 10)}}>array</span>
          <span style={{opacity: S.lin('expr', 10, 10)}}> [0..99]</span>
          <span style={{color: '#8fb8ff', opacity: S.lin('expr', 10, 20)}}> of</span>
          <span style={{color: TC.char, opacity: S.lin('expr', 10, 30)}}> char</span>
        </div>
        <T s={26} w={600} c={C.dim} style={{marginTop: 8}}>a type expression: how a representation is built</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Colours on values
const GRID: ('int' | 'char' | 'real')[] = ['int', 'char', 'real', 'int', 'char', 'int', 'real', 'char', 'int', 'real', 'int', 'char'];
const GV: Record<string, string[]> = {int: ['42', '7', '126', '0'], char: ["'a'", "'Z'", "'?'", "'q'"], real: ['3.14', '0.5', '2.0']};
export const S0103: React.FC = () => {
  const S = useS();
  const paint = S.lin('paint', 40);
  const cnt: Record<string, number> = {int: 0, char: 0, real: 0};
  const cells = GRID.map(t => ({t, v: GV[t][cnt[t]++ % GV[t].length]}));
  return (
    <>
      <H color={C.gold}>Colours on values</H>
      <In at="grid" x={0} y={0} w={1920} h={1080} from="fade">
        {(['int', 'char', 'real'] as const).map(type => (
          <Fx key={type} x={260} y={280} w={1400} h={360} effects={paint > 0.02 ? [duotone({darkColor: '#0a0f1f', lightColor: (TC as any)[type], threshold: 0.5})] : []}>
            {cells.map((c, i) => c.t === type ? (
              <div key={i} style={{position: 'absolute', left: (i % 6) * 230 + 10, top: Math.floor(i / 6) * 180 + 20, width: 210, height: 150, borderRadius: 16, border: '4px solid #e8ecf6', background: rgba('#e8ecf6', 0.1 + 0.15 * paint), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 48, color: '#e8ecf6'}}>{paint > 0.5 ? c.v : '0101'}</div>
            ) : null)}
          </Fx>
        ))}
        <div style={{position: 'absolute', left: 260, top: 660, display: 'flex', gap: 40, opacity: paint}}>
          {[['integer', TC.int], ['char', TC.char], ['real', TC.real]].map(([t, c]) => <T key={t} s={28} w={800} c={c}>■ {t}</T>)}
        </div>
      </In>
      {['represent', 'lay out', 'check'].map((t, i) => S.on('uses', i * 20) ? (
        <div key={t} style={{position: 'absolute', left: 400 + i * 420, top: 760, transform: `rotate(${(i - 1) * 4}deg) scale(${Math.min(1, S.sp('uses', i * 20))})`, padding: '10px 26px', borderRadius: 12, border: `4px solid ${C.gold}`, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.gold, textTransform: 'uppercase', letterSpacing: 3}}>{t}</div>
      ) : null)}
    </>
  );
};
void Strip;
