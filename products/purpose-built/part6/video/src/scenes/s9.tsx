// Scenes for section 9: Errors that hide (S9-1 … S9-3)
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Layer, CodeCard, Terminal, CapLamp, Recorder, Board, Draw, Tick, Cross, lerp, clamp01, mix, bump, txt, CAUTION, CAPOFF} from '../motifs';

// ---------------------------------------------------------------- S9-1: an error library
const KEYS: [string, string][] = [['ErrorSet', '2.56s'], ['ErrorGet', '3.36s'], ['ErrorPrint', '3.92s'], ['ErrorClear', '4.56s']];
const SLOT = {x: 1320, y: 440, w: 400, h: 90};
const CAP = {x: 1420, y: 300, w: 200, h: 80};

/** A code chip that travels from a line's end, over the cap, down into the slot. bounce: it hits the latched cap instead. */
const Drop: React.FC<{p: number; x0: number; y0: number; t: string; c: string; hit?: boolean; bounce?: number}> = ({p, x0, y0, t, c, hit, bounce = 0}) => {
  if (p <= 0) return null;
  const sx = SLOT.x + SLOT.w / 2;
  const topY = 200;
  const endY = hit ? CAP.y - 26 : SLOT.y + SLOT.h / 2;
  const a = clamp01(p * 2), b = clamp01(p * 2 - 1);
  let x = lerp(x0, sx, a);
  let y = a < 1 ? lerp(y0, topY, a) - Math.sin(a * Math.PI) * 40 : lerp(topY, endY, b);
  let o = !hit && p > 0.97 ? 0 : 1;
  if (hit && bounce > 0) {
    x = sx + 300 * bounce;
    y = endY - 120 * Math.sin(Math.PI * Math.min(1, bounce * 1.3)) + 80 * bounce;
    o = 1 - clamp01(bounce * 1.4 - 0.4);
  }
  const w = t.length * 15 + 30;
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx={10} fill={rgba(c, 0.3)} stroke={c} strokeWidth={3} />
      <text x={x} y={y + 8} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>{t}</text>
    </g>
  );
};

export const F30: React.FC = () => {
  const S = useS();
  const d1 = S.lin('11.04s', 24), d2 = S.lin('14.00s', 24);
  const d3 = S.lin('15.40s', Math.round((17.04 - 15.4) * 30));
  const b3 = S.ease('17.04s', 24);
  const latch = S.on('14.00s', 23) ? 1 : 0;
  const slotV = S.on('14.00s', 23) ? 'PARAMETER_BAD' : S.on('11.04s', 23) ? 'NO_ERROR' : '';
  const slotC = slotV === 'PARAMETER_BAD' ? C.red : C.green;
  const read = S.ease('21.04s', 12);
  const clearGlow = bump(S.lin('21.36s', 24));
  const shrink = S.ease('28.48s', 16);
  const pinPh = S.on('28.48s') ? Math.floor((S.f - S.at('28.48s')) / 9) % 2 : 0;
  const greyed = S.ease('40.56s', 12);
  const old = S.ease('42.48s', 14);
  const lineEnd = (i: number) => [100 + 22 + 16 * 41, 320 + 16 + i * 39 + 20] as const;
  return (
    <>
      {/* the library and its four keys */}
      {S.on('0.56s') ? (
        <div style={{position: 'absolute', left: 100, top: 130, width: 1000, height: 140, borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), opacity: S.ease('0.56s', 10)}}>
          <div style={{position: 'absolute', left: 24, top: 12, ...txt(26, 700, C.teal)}}>error library</div>
          <div style={{position: 'absolute', left: 24, top: 58, display: 'flex', gap: 18}}>
            {KEYS.map(([t, k], i) => S.on(k) ? (
              <div key={t} style={{padding: '8px 16px', borderRadius: 10, border: `2.5px solid ${i === 3 ? mix(C.teal, C.gold, clearGlow) : C.teal}`, background: i === 3 && clearGlow > 0 ? rgba(C.gold, 0.3 * clearGlow) : rgba(C.teal, 0.14), boxShadow: i === 3 && clearGlow > 0 ? `0 0 ${26 * clearGlow}px ${rgba(C.gold, 0.6)}` : undefined, ...txt(28, 700, C.text, true), opacity: S.ease(k, 8)}}>{t}</div>
            ) : null)}
          </div>
        </div>
      ) : null}
      {/* three calls, each wrapped in ErrorSet */}
      <CodeCard x={100} y={320} w={1000} s={26} at="6.72s" lines={['A', 'B', 'C'].map(n => ({t: `ErrorSet(&globalErrorCode, Function${n}());`, g: 'b'}))}
        hl={i => (i === 0 ? S.ease('9.60s', 8) * (1 - S.ease('12.72s', 8)) : i === 1 ? S.ease('12.72s', 8) * (1 - S.ease('15.40s', 8)) : i === 2 ? S.ease('15.40s', 8) * (1 - S.ease('21.04s', 8)) : 0)}
        hc={i => (i === 1 ? C.red : C.green)} />
      <Illus x={1120} y={330} at="6.72s" t="for example" />
      {/* the latching cap over the global error slot */}
      {S.on('8.72s') ? (
        <Layer o={S.ease('8.72s', 10)}>
          <CapLamp x={CAP.x} y={CAP.y} w={CAP.w} h={CAP.h} c={CAUTION} lit={latch * S.ease('14.00s', 8, 23)} label="ERROR" s={26} />
          <rect x={SLOT.x} y={SLOT.y} width={SLOT.w} height={SLOT.h} rx={14} fill={rgba(C.lilac, 0.12)} stroke={C.lilac} strokeWidth={3} />
          {slotV ? <Tx x={SLOT.x + SLOT.w / 2} y={SLOT.y + 56} s={30} c={slotC} w={800} mono>{slotV}</Tx> : null}
          <Tx x={SLOT.x + SLOT.w / 2} y={SLOT.y + SLOT.h + 36} s={24} c={C.lilac} w={700} mono>globalErrorCode</Tx>
        </Layer>
      ) : null}
      <Layer>
        <Drop p={d1} x0={lineEnd(0)[0]} y0={lineEnd(0)[1]} t="NO_ERROR" c={C.green} />
        <Drop p={d2} x0={lineEnd(1)[0]} y0={lineEnd(1)[1]} t="PARAMETER_BAD" c={C.red} />
        <Drop p={d3} x0={lineEnd(2)[0]} y0={lineEnd(2)[1]} t="NO_ERROR" c={C.green} hit bounce={b3} />
        {/* one read of the slot */}
        {read > 0 ? <Draw d={`M${SLOT.x},${SLOT.y + 45} L${SLOT.x - 120},${SLOT.y + 45}`} p={read} c={C.red} w={4} len={200} /> : null}
      </Layer>
      <Lb at="21.04s" x={1140} y={570} s={28} c={C.red}>check once: PARAMETER_BAD</Lb>
      {/* what ErrorPrint shows: a serial log, then one pin */}
      {S.on('26.36s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - shrink, transform: `scale(${lerp(1, 0.6, shrink)})`, transformOrigin: '400px 700px'}}>
          <Terminal x={100} y={570} w={700} h={210} s={24} at="26.36s" maxLines={3} lines={[
            {t: 'ERR FunctionB: PARAMETER_BAD', at: '26.36s'},
            {t: 'ERR SPI: INDEX_BAD', at: '26.36s', d: 10},
            {t: 'ERR flash: UNINITIALIZED', at: '26.36s', d: 20},
          ]} />
        </div>
      ) : null}
      <Lb at="26.36s" out="28.48s" x={820} y={600} s={28} c={C.dim}>development</Lb>
      {S.on('28.48s') ? (
        <Layer o={shrink}>
          <circle cx={300} cy={680} r={20} fill={pinPh ? C.copper : CAPOFF} stroke={C.copper} strokeWidth={4} />
          <polyline points={`360,700 ${Array.from({length: 8}, (_, k) => `${380 + k * 40},${k % 2 ? 660 : 700} ${420 + k * 40},${k % 2 ? 660 : 700}`).join(' ')}`} fill="none" stroke={C.copper} strokeWidth={4} />
          <Tx x={300} y={740} s={24} c={C.dim} w={700}>one pin</Tx>
        </Layer>
      ) : null}
      <Lb at="29.72s" x={720} y={656} s={28} c={C.copper}>shipped</Lb>
      <Illus x={100} y={530} at="26.36s" t="for example" />
      {/* standard C, the same way */}
      {S.on('s5') ? (
        <div style={{position: 'absolute', left: 80, top: 820, width: 1760, height: 180, borderRadius: 16, background: rgba(C.slate, 0.1), border: `2px solid ${C.line}`, opacity: S.ease('s5', 10)}}>
          <div style={{position: 'absolute', left: 30, top: 26, display: 'flex', alignItems: 'center', gap: 22}}>
            {S.on('32.88s') ? <span style={{...txt(28, 700, C.text, true), opacity: S.ease('32.88s', 8)}}>fopen(…)</span> : null}
            {S.on('34.00s') ? <span style={{...txt(28, 700, C.red, true), opacity: S.ease('34.00s', 8)}}>→ NULL</span> : null}
            {S.on('35.44s') ? (
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 10, padding: '4px 14px', borderRadius: 10, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.12), opacity: S.ease('35.44s', 8)}}>
                <span style={{...txt(24, 700, C.lilac, true)}}>errno</span>
                <span style={{...txt(28, 800, mix(C.red, C.slate, greyed), true)}}>ENOENT</span>
              </span>
            ) : null}
            {S.on('36.56s') ? <span style={{...txt(28, 700, C.teal, true), opacity: S.ease('36.56s', 8)}}>perror</span> : null}
            {S.on('37.60s') ? <span style={{...txt(28, 700, C.teal, true), opacity: S.ease('37.60s', 8)}}>strerror</span> : null}
            {S.on('39.12s') ? <span style={{...txt(28, 600, C.text), opacity: S.ease('39.12s', 8)}}>→ "No such file or directory"</span> : null}
          </div>
          {S.on('40.56s') ? <div style={{position: 'absolute', left: 30, top: 104, ...txt(26, 600, C.dim), opacity: S.ease('40.56s', 8)}}>errno not cleared</div> : null}
          {old > 0 ? <div style={{position: 'absolute', left: 520, top: 104, display: 'flex', gap: 16, alignItems: 'center', opacity: old}}>
            <span style={{...txt(26, 700, C.text, true)}}>later read →</span>
            <span style={{...txt(26, 800, C.slate, true)}}>ENOENT</span>
            <span style={{...txt(26, 700, C.gold)}}>an old error</span>
          </div> : null}
        </div>
      ) : null}
      <Illus x={1640} y={790} at="35.44s" t="for example" />
    </>
  );
};

// ---------------------------------------------------------------- S9-2: the bug that hides
const STRIP: [string, string][] = [['eventA();', 'A'], ['assert(ok);', 'as'], ['ErrorSet(…);', 'es'], ['eventB();', 'B']];
const WRITES = ['26.32s', '26.72s', '27.12s', '27.52s', '27.92s', '28.32s', '28.72s', '29.12s', '30.48s', '31.88s', '33.28s'];

export const F31: React.FC = () => {
  const S = useS();
  const prIn = S.ease('6.08s', 10) * (1 - S.ease('13.04s', 10));
  const delay = S.ease('8.64s', 10) * (1 - S.ease('13.04s', 10));
  const moved = S.ease('10.32s', 16) * (1 - S.ease('14.16s', 16));
  const overlap = (S.ease('3.36s', 10)) * (1 - S.ease('11.92s', 8)) + (S.on('14.16s') ? S.ease('14.16s', 10, 14) : 0);
  const side = S.ease('18.64s', 20);
  // scope geometry, shrinks to the side on "record,"
  const sc = lerp(1, 0.5, side), ox = lerp(100, 1180, side), oy = lerp(300, 300, side);
  const aX = 420, bX = lerp(520, 760, moved), pw = 200;
  const n = WRITES.filter(k => S.on(k)).length;
  const vals: (string | null)[] = Array.from({length: 8}, (_, slot) => {
    let v: string | null = null;
    for (let w = 1; w <= n; w++) if ((w - 1) % 8 === slot) v = String(w);
    return v;
  });
  const head = n === 0 ? null : S.on('37.20s') ? n % 8 : (n - 1) % 8;
  const markers = [S.ease('24.56s', 8), S.ease('25.36s', 8)];
  const rec = S.ease('18.64s', 16, 10);
  return (
    <>
      {/* the code strip */}
      <div style={{position: 'absolute', left: 100, top: 150, display: 'flex', gap: 16, alignItems: 'center', opacity: S.ease('0.72s', 10)}}>
        {STRIP.map(([t, k], i) => (
          <React.Fragment key={k}>
            {i === 3 && prIn > 0.02 ? <div style={{width: prIn * 200, overflow: 'hidden', flexShrink: 0}}><span style={{display: 'inline-block', padding: '6px 14px', borderRadius: 10, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.16), ...txt(26, 700, C.gold, true), transform: `translateY(${(1 - prIn) * -40}px)`}}>printf(…);</span></div> : null}
            <span style={{padding: '6px 14px', borderRadius: 10, border: `2px solid ${(k === 'as' || k === 'es') && markers[k === 'as' ? 0 : 1] > 0 ? C.rose : C.line}`, background: (k === 'as' || k === 'es') ? rgba(C.rose, 0.2 * markers[k === 'as' ? 0 : 1]) : '#0f1218', ...txt(26, 600, C.text, true)}}>{t}</span>
          </React.Fragment>
        ))}
      </div>
      {/* the scope */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('0.72s', 10)}}>
        <g transform={`translate(${ox},${oy}) scale(${sc})`}>
          <rect x={0} y={0} width={1100} height={440} rx={18} fill="#0b0d12" stroke={C.line} strokeWidth={3} />
          {Array.from({length: 10}, (_, i) => <line key={i} x1={110 * (i + 1)} y1={10} x2={110 * (i + 1)} y2={430} stroke={rgba(C.slate, 0.12)} strokeWidth={2} />)}
          {[0, 1].map(r => {
            const base = 170 + r * 180, px = r === 0 ? aX : bX;
            const show = S.on('2.88s');
            return (
              <g key={r}>
                <text x={24} y={base - 70} fill={C.dim} fontFamily={MONO} fontSize={26} fontWeight={700}>{r === 0 ? 'event A' : 'event B'}</text>
                <polyline points={show ? `200,${base} ${px},${base} ${px},${base - 70} ${px + pw},${base - 70} ${px + pw},${base} 1060,${base}` : `200,${base} 1060,${base}`} fill="none" stroke={C.gold} strokeWidth={4} />
                {r === 1 && delay > 0.02 ? <rect x={px - 130} y={base - 40} width={120 * delay} height={34} rx={6} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={2} /> : null}
              </g>
            );
          })}
          {overlap > 0 && bX < aX + pw ? <rect x={bX} y={20} width={aX + pw - bX} height={400} fill={rgba(C.red, 0.22 * overlap)} /> : null}
          {overlap > 0.5 && bX < aX + pw ? <Cross x={(bX + aX + pw) / 2} y={250} s={1.6} p={S.on('14.16s') ? S.ease('14.16s', 8, 14) : S.ease('5.04s', 8)} /> : null}
          {S.on('17.36s') && !S.on('18.64s') ? <path d={`M${520 + pw / 2},300 C${520 + pw / 2},380 ${760 + pw / 2},380 ${760 + pw / 2},300`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={S.ease('17.36s', 8)} /> : null}
        </g>
      </svg>
      <Lb at="17.36s" out="18.64s" x={520} y={760} s={30} c={C.gold}>your tool moved it</Lb>
      {/* the flight recorder */}
      {rec > 0 ? (
        <Layer o={rec}>
          <Recorder x={640} y={600} s={0.95} vals={vals} head={head} hot={head ?? -1} />
        </Layer>
      ) : null}
      <Illus x={500} y={366} at="18.64s" d={10} t="for example: 8 bytes" />
      <Lb at="20.88s" x={440} y={830} w={400} s={30} c={C.lilac} center>4–16 bytes of RAM</Lb>
      {S.on('28.44s') ? <div style={{position: 'absolute', left: 1180, top: 540, ...txt(26, 700, C.green), opacity: S.ease('28.44s', 8)}}>B stays put</div> : null}
      <Lb at="35.04s" x={940} y={600} w={420} s={28} c={C.text}>holds 4 to 11</Lb>
      <Lb at="37.20s" x={940} y={650} w={460} s={28} c={C.dim}>12 would go here</Lb>
      <Terminal x={1080} y={760} w={760} h={160} s={26} at="38.56s" maxLines={2} lines={[{t: '4 5 6 7 8 9 10 11', at: '38.56s', d: 6}]} />
      <Lb at="39.68s" x={1080} y={940} s={28} c={C.gold}>after the critical part</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S9-3: test points
const BX = 100, BY = 320;
export const F32: React.FC = () => {
  const S = useS();
  const spare = S.ease('4.48s', 8);
  const traces = S.ease('6.08s', 16);
  const stand = S.ease('7.28s', 10);
  const scope = S.ease('8.80s', 12);
  const sweep = S.on('8.80s') ? Math.min(15.2, 9.4 + (S.f - S.at('8.80s')) / 30) : 9.4;
  const tX = (t: number) => 1060 + (t - 9.4) * 120;
  const rise = 11.44, fall = 13.6;
  const curIn = S.ease('14.68s', 8), snap = S.ease('14.88s', 10);
  const ghost = S.ease('17.60s', 12) * (1 - S.ease('17.60s', 20, 40));
  const fourth = S.ease('28.00s', 10);
  const hx = (i: number) => BX + 160 + i * 70;
  // the trace up to the sweep
  const pts: string[] = [`${tX(9.4)},480`];
  const hi = (t: number) => t >= rise && t < fall;
  if (sweep > rise) pts.push(`${tX(rise)},480`, `${tX(rise)},300`);
  if (sweep > fall) pts.push(`${tX(fall)},300`, `${tX(fall)},480`);
  pts.push(`${tX(sweep)},${hi(sweep) ? 300 : 480}`);
  const codeLine = S.on('13.60s') ? 4 : S.on('11.44s') ? 1 : -1;
  return (
    <>
      <Layer>
        <Board x={BX} y={BY} s={1} o={S.ease('1.36s', 10)} labels />
        {/* spare pins along the top of the microcontroller */}
        {spare > 0 ? [4, 5, 6].map(i => <rect key={i} x={BX + 88 + i * 30 - 4} y={BY + 92} width={18} height={22} rx={3} fill="none" stroke={C.gold} strokeWidth={3} opacity={spare} />) : null}
        {[4, 5, 6].map((i, k) => <Draw key={i} d={`M${BX + 93 + i * 30},${BY + 96} L${BX + 93 + i * 30},${BY + 70 - k * 8} L${hx(k)},${BY + 70 - k * 8} L${hx(k)},${BY + 34}`} p={traces} c={C.copper} w={4} len={400} />)}
        {S.on('3.28s') ? <rect x={BX + 120} y={BY - 40} width={300} height={96} rx={10} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={S.ease('3.28s', 8)} /> : null}
        {/* the header */}
        {S.on('6.08s') ? [0, 1, 2].map(k => (
          <g key={k}>
            <rect x={hx(k) - 14} y={BY + 20} width={28} height={28} rx={4} fill={CAPOFF} stroke={C.slate} strokeWidth={2} />
            <rect x={hx(k) - 5} y={BY + 34 - 50 * stand} width={10} height={50 * stand} fill={C.gold} />
            <Tx x={hx(k)} y={BY + 76} s={22} c={C.dim} w={700} o={stand}>{k + 1}</Tx>
          </g>
        )) : null}
        {fourth > 0 ? <g opacity={fourth}><rect x={hx(3) - 14} y={BY + 20} width={28} height={28} rx={4} fill="none" stroke={C.slate} strokeWidth={2} strokeDasharray="5 4" /><rect x={hx(3) - 5} y={BY - 16} width={10} height={50} fill="none" stroke={C.gold} strokeWidth={2} strokeDasharray="5 4" /><Tx x={hx(3) + 36} y={BY - 2} s={30} c={C.gold} w={800}>?</Tx></g> : null}
        {/* the probe */}
        {S.on('8.80s') ? <g opacity={scope}><path d={`M${hx(0)},${BY - 16} C${hx(0)},${BY - 90} 700,${BY - 120} 1000,${BY - 120}`} fill="none" stroke={C.slate} strokeWidth={5} /><rect x={hx(0) - 12} y={BY - 30} width={24} height={20} rx={5} fill={C.slate} /></g> : null}
      </Layer>
      <Lb at="3.28s" x={BX + 456} y={BY - 40} s={28} c={C.gold}>test points</Lb>
      {/* the scope */}
      {scope > 0 ? (
        <Layer o={scope}>
          <rect x={1000} y={180} width={820} height={400} rx={18} fill="#0b0d12" stroke={C.line} strokeWidth={3} />
          {Array.from({length: 7}, (_, i) => <line key={i} x1={1000 + 102 * (i + 1)} y1={190} x2={1000 + 102 * (i + 1)} y2={570} stroke={rgba(C.slate, 0.12)} strokeWidth={2} />)}
          <Tx x={1030} y={220} s={22} c={C.dim} w={700} a="start" mono>pin 1</Tx>
          <polyline points={pts.join(' ')} fill="none" stroke={C.gold} strokeWidth={4} />
          {/* cursors */}
          {curIn > 0 ? [0, 1].map(k => {
            const from = k === 0 ? 1010 : 1810, to = tX(k === 0 ? rise : fall);
            const x = lerp(from, lerp(from + (k === 0 ? 120 : -120), to, snap), curIn);
            return <line key={k} x1={x} y1={190} x2={x} y2={570} stroke={C.teal} strokeWidth={3} strokeDasharray="8 6" />;
          }) : null}
          {S.on('15.84s') ? (
            <g opacity={S.ease('15.84s', 8)}>
              <line x1={tX(rise) + 6} y1={250} x2={tX(fall) - 6} y2={250} stroke={C.teal} strokeWidth={3} />
              <Tx x={(tX(rise) + tX(fall)) / 2} y={240} s={28} c={C.teal} w={800} mono>1.8 ms</Tx>
            </g>
          ) : null}
          {ghost > 0 ? (
            <g opacity={ghost}>
              <rect x={tX(rise)} y={500} width={70} height={30} rx={6} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={2} />
              <polyline points={`${tX(rise) + 70},480 ${tX(rise) + 70},330 ${tX(fall) + 120},330 ${tX(fall) + 120},480`} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
            </g>
          ) : null}
        </Layer>
      ) : null}
      <Lb at="15.84s" x={1000} y={596} s={28} c={C.teal}>Δt = time inside</Lb>
      <Illus x={1660} y={596} at="15.84s" t="for example" />
      <Lb at="17.60s" out="19.64s" x={1300} y={640} s={28} c={C.dim}>no print delay</Lb>
      {/* the code strip: high on entry, low on exit */}
      <CodeCard x={BX} y={800} w={720} s={24} at="10.40s" lines={[{t: 'void routine(void) {', g: 'b'}, {t: '    TEST_PIN_HIGH();', g: 'b'}, {t: '    …', g: 'b'}, {t: '    …', g: 'b'}, {t: '    TEST_PIN_LOW();', g: 'b'}]}
        hl={i => (i === codeLine ? 1 : 0)} />
      <Layer>
        {S.on('11.44s') ? <path d={`M${BX - 6},${800 + 14 + lerp(1, 4, S.ease('13.60s', 12)) * 36 + 18} l-24,-14 l0,28 Z`} fill={C.gold} /> : null}
      </Layer>
      {/* three uses, three small traces on pins 1–3 */}
      {[['debug timing', '20.48s'], ['show status', '21.92s'], ['profile cycles', '23.68s']].map(([t, k], i) => S.on(k) ? (
        <div key={t} style={{position: 'absolute', left: 1000, top: 690 + i * 100, width: 820, height: 80, opacity: S.ease(k, 8)}}>
          <svg width={360} height={80} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={0} y={0} width={360} height={80} rx={10} fill="#0b0d12" stroke={C.line} strokeWidth={2} />
            <polyline points={i === 0 ? '20,60 90,60 90,20 150,20 150,60 340,60' : i === 1 ? '20,60 140,60 140,20 340,20' : '20,60 50,60 50,20 70,20 70,60 140,60 140,20 200,20 200,60 250,60 250,20 262,20 262,60 340,60'} fill="none" stroke={C.gold} strokeWidth={3} />
            <text x={14} y={22} fill={C.dim} fontFamily={MONO} fontSize={22} fontWeight={700}>{i + 1}</text>
          </svg>
          <div style={{position: 'absolute', left: 390, top: 20, ...txt(30, 700, C.text)}}>{t}</div>
        </div>
      ) : null)}
    </>
  );
};
void Tick; void clamp01;
