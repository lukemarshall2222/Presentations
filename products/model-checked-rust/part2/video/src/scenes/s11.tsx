// Scene for section 11: Outro (S11-1)
import React from 'react';
import {C, MONO, rgba, useS, H} from '../kit';
import {Illus} from '../fx';
import {MapStrip, TrailMap, trailPt, Pin, HAZ, HazSym, Acetate, Waymarks, ByteDots, SymFlag, SymHatch, SymCBMC, SymPins, txt, lerp, clamp01, mo} from '../motifs';

// ---------------------------------------------------------------- S11-1 · Recap: the legend, completed
const LX = 100, LW = 1720;
const ROW = [330, 500, 670, 840]; // tops of the four new keys
const HAZ_AT = ['5.56s', '7.00s', '8.08s', '9.44s', '10.88s', '12.68s'];

const NewKey: React.FC<{y: number; o: number; n: number; t: React.ReactNode; sub: React.ReactNode; children: React.ReactNode; dim?: number}> = ({y, o, n, t, sub, children, dim = 0}) => (
  <div style={{position: 'absolute', left: LX, top: y, width: LW, height: 156, opacity: o * (1 - dim)}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(C.text, 0.04), border: `2px solid ${C.line}`}} />
    <div style={{position: 'absolute', left: 20, top: 52, width: 46, height: 46, borderRadius: 99, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 900, C.bg)}}>{n}</div>
    <div style={{position: 'absolute', left: 90, top: 8, width: 560, height: 140}}>{children}</div>
    <div style={{position: 'absolute', left: 690, top: 18, width: 1000}}>
      <div style={{...txt(36, 800, C.text)}}>{t}</div>
      <div style={{...txt(26, 500, C.dim), whiteSpace: 'normal', marginTop: 6}}>{sub}</div>
    </div>
  </div>
);

export const F34: React.FC = () => {
  const S = useS();
  const k = (cue: string) => S.lin(cue, 12);
  const s5dim = S.on('46.48s') ? 0.45 * S.lin('46.48s', 12) : 0;
  const out6 = S.lin('s6', 14);
  const legendO = 1 - out6;
  const fence = S.on('31.04s') ? S.ease('31.04s', 12) : 0;
  const fenceGlow = S.on('46.48s') ? S.lin('46.48s', 12) : 0;
  // final picture
  const MB = {x: 360, y: 300, w: 1200, h: 400};
  const head = trailPt({x: 760, y: 330, w: 420, h: 330}, 'head');
  return (
    <>
      <H color={C.gold}>Four things to take away</H>
      {legendO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: legendO}}>
          {/* the legend so far (S1-1), compact */}
          <div style={{position: 'absolute', left: LX, top: 240, width: LW, height: 70, borderRadius: 12, background: rgba(C.text, 0.03), border: `2px dashed ${C.line}`, opacity: (1 - s5dim) * S.lin(0, 10)}}>
            {[[<SymFlag s={0.8} />, 'harness'], [<SymHatch />, <span style={{fontFamily: MONO}}>kani::any()</span>], [<SymCBMC />, 'the checker'], [<SymPins />, 'the answer']].map(([sym, t], i) => (
              <div key={i} style={{position: 'absolute', left: 20 + i * 420, top: 4, height: 62, display: 'flex', alignItems: 'center', gap: 14}}>
                <div style={{transform: 'scale(0.8)'}}>{sym}</div><span style={{...txt(26, 700, C.dim)}}>{t}</span>
              </div>
            ))}
          </div>
          <NewKey y={ROW[0]} o={k('s1')} n={1} dim={s5dim} t="checked without asking" sub="panics, failed asserts, overflow, division by zero, out-of-bounds indexing, bad pointer reads: in your code and in the library code it calls">
            <div style={{display: 'flex', gap: 22, marginTop: 40}}>{HAZ.map((h, i) => <div key={i} style={{opacity: S.on(HAZ_AT[i]) ? 0.3 + 0.7 * S.lin(HAZ_AT[i], 8) : 0.2}}><HazSym sym={h.sym} s={62} on={S.on(HAZ_AT[i]) ? 1 : 0} /></div>)}</div>
          </NewKey>
          <NewKey y={ROW[1]} o={k('s2')} n={2} dim={s5dim} t="assume, call, assert" sub="assume what callers promise, call the code, assert what must come out">
            {[[C.gold, 'assume', '18.64s'], [C.blue, 'call', '20.56s'], [C.teal, 'assert', '21.80s']].map(([c, t, at], i) => {
              const lit = S.on(at) ? S.ease(at, 10) : 0;
              return <Acetate key={i} x={i * 186} y={30 - 18 * lit} w={170} h={96} c={c} lit={lit}><div style={{...txt(26, 700, c)}}>{t}</div></Acetate>;
            })}
          </NewKey>
          <NewKey y={ROW[2]} o={k('s3')} n={3} dim={0} t={<span style={{opacity: 1 - s5dim}}>loops need a bound</span>} sub={<span style={{opacity: 1 - s5dim}}>unwind = most passes + 1; the unwinding assertion says when it's too low; the proof covers only problem sizes up to your bound</span>}>
            <div style={{opacity: 1 - s5dim}}>
              <Waymarks x={20} y={96} w={440} n={10} s={0.6} labels={false} p={S.on('24.64s') ? S.lin('24.64s', 20) * 10 : 0} lastLit={S.lin('24.64s', 8, 20)} />
            </div>
            {fence > 0 ? (
              <div style={{position: 'absolute', left: 20 + 440 + 26, top: 22 - (1 - fence) * 20, opacity: fence}}>
                <div style={{width: 8, height: 100, borderRadius: 3, background: C.gold, boxShadow: `0 0 ${8 + 30 * fenceGlow}px ${rgba(C.gold, 0.5 + 0.5 * fenceGlow)}`}} />
                {[0, 1].map(j => <div key={j} style={{position: 'absolute', left: -12, top: 22 + j * 40, width: 32, height: 7, borderRadius: 3, background: C.gold}} />)}
              </div>
            ) : null}
          </NewKey>
          <NewKey y={ROW[3]} o={k('s4')} n={4} dim={s5dim} t={<>{mo('kani::any()')} means every valid value</>} sub={<>derive {mo('Arbitrary')} for your own types; build collections with an explicit bound</>}>
            <div style={{position: 'absolute', left: 0, top: 6, width: 132, height: 132, borderRadius: 10, background: C.panel, border: `2px solid ${C.line}`}}>
              <ByteDots x={6} y={6} size={120} gone={0.75} lit={[0, 1]} litP={[S.lin('37.76s', 10), S.lin('37.76s', 10)]} />
              {[0, 1].map(j => <div key={j} style={{position: 'absolute', left: 6 + j * 7.5 + 3.75 - 6, top: 6 + 3.75 - 6, width: 12, height: 12, borderRadius: 99, background: C.violet, opacity: 0.5 + 0.5 * S.lin('37.76s', 10), boxShadow: `0 0 ${14 * S.lin('37.76s', 10)}px ${C.violet}`}} />)}
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', ...txt(22, 700, C.dim, true)}}>bool</div>
            </div>
            {S.on('38.96s') ? (
              <svg style={{position: 'absolute', left: 180, top: 20, opacity: S.lin('38.96s', 10)}} width={260} height={110}>
                <circle cx={14} cy={55} r={9} fill={C.teal} />
                {[12, 55, 98].map((y, j) => <path key={j} d={`M22,55 Q120,${y} 220,${y}`} stroke={rgba(C.text, 0.7)} strokeWidth={3} fill="none" strokeDasharray="8 6" />)}
                {[12, 55, 98].map((y, j) => <circle key={'e' + j} cx={228} cy={y} r={8} fill={C.violet} />)}
              </svg>
            ) : null}
          </NewKey>
        </div>
      ) : null}
      {/* s6: the trail map over the search map, the harness flag, every input, the one pin */}
      {out6 > 0 ? (
        <div style={{opacity: out6}}>
          <MapStrip x={MB.x} y={MB.y} w={MB.w} h={MB.h} cols={48} rows={12} wash={S.ease('56.32s', 16)} washA={0.55} bar={false} />
          <TrailMap x={760} y={330} w={420} h={330} p={1} conds={false} s={0.9} />
          {S.on('54.40s') ? <div style={{position: 'absolute', left: head[0] - 14, top: head[1] - 58, opacity: S.lin('54.40s', 6), transform: `translateY(${-(1 - S.ease('54.40s', 10)) * 30}px)`}}><SymFlag /></div> : null}
          {S.on('58.40s') ? <Pin x={MB.x + MB.w * 0.83} y={MB.y + MB.h * 0.62} p={S.sp('58.40s')} flag="x = 1023" /> : null}
          {S.on('59.36s') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 790, textAlign: 'center', ...txt(72, 900, C.text), opacity: S.lin('59.36s', 14)}}>One in Four Billion</div> : null}
          <Illus x={MB.x} y={MB.y + MB.h + 20} at="s6" />
        </div>
      ) : null}
    </>
  );
};
