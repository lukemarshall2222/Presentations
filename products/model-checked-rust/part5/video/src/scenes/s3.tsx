// Section 3, stubs: S3-1 (the stage lift), S3-2 (stubbing rand), S3-3 (pause: the house lights, brightness),
// S3-4 (a flat pinned corner by corner, cornerPin), S3-5 (the prop table).
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, FONT, MONO, rgba, useS, In, T, Ring, rnd} from '../kit';
import {CodeCard, CBMC, Stamp, Padlock, Ln, Mark} from '../kani';
import {Fx, Illus} from '../fx';
import {Slip, ZChip, Out, Cap, Cloud, Ask, Lbl, Tick, mix, bell, cl01} from '../motifs';
type K = string | number;

const FLOOR = '#23262e';
/** y of the middle of a CodeCard line (0-based), given each line's height factor. */
const lineMid = (y: number, s: number, fac: number[], i: number) => {
  const lh = s * 1.45;
  let acc = y + s * 0.5;
  for (let k = 0; k < i; k++) acc += lh * fac[k];
  return acc + lh / 2;
};
const SBox: React.FC<{w: number; h: number; c: string; children: React.ReactNode; lock?: boolean}> = ({w, h, c, children, lock}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: 16, border: `3px solid ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.26)}, ${rgba(c, 0.12)})`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)', boxSizing: 'border-box', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    {children}
    {lock ? <Padlock x={w - 46} y={8} s={32} /> : null}
  </div>
);

// ---------------------------------------------------------------- S3-1 · Why stub
export const F05: React.FC = () => {
  const S = useS();
  const X = [170, 770, 1370], BW = 380, BH = 220, BY = 330, FY = 640;
  const sink = S.ease('24.64s', 26);
  const rise = S.ease('24.64s', 26, 20);
  const trap = S.ease('22.36s', 14);
  const tailIn = S.ease('10.80s', 40) * (1 - S.ease('s4', 14));
  const arms = ['Json(b) => …', 'Yaml(b) => …', 'Toml(b) => …', 'Cbor(b) => …', 'Ron(b) => …', 'Bson(b) => …', 'Xml(b) => …', 'MsgPack(b) => …'];
  const clip = S.on('s4');
  return (
    <>
      <Illus x={1660} y={110} />
      {/* the stage floor, with three traps under the boxes */}
      <div style={{position: 'absolute', left: 100, top: FY, width: 1720, height: 140, background: `linear-gradient(180deg, ${FLOOR}, #1a1c22)`, borderTop: `3px solid ${C.slate}`}} />
      {X.map((x, i) => trap > 0 ? <div key={i} style={{position: 'absolute', left: x + BW / 2 - 200 * trap, top: FY - 4, width: 400 * trap, height: 34, borderRadius: 6, background: '#050608', border: `2px solid ${C.line}`}} /> : null)}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: clip ? FY : 1080, overflow: clip ? 'hidden' : 'visible'}}>
        {X.map((x, i) => (
          <In key={i} at={0} d={i * 4} x={x} y={BY + sink * 420} w={BW}>
            <SBox w={BW} h={BH + (i === 1 ? 0 : 0)} c={C.blue}>
              {i === 0 ? (S.on('s1') ? <div style={{opacity: S.lin('s1', 12), fontFamily: MONO, fontSize: 28, color: C.text, textAlign: 'center'}}><div style={{color: C.dim, fontSize: 24}}>unsafe {'{'}</div><span style={{fontWeight: 800}}>asm!</span>(<span style={{color: '#b5d99c'}}>"…"</span>)<div style={{color: C.dim, fontSize: 24}}>{'}'}</div></div> : <T s={32} mono c={C.blue}>fn a()</T>) : null}
              {i === 1 ? <div style={{fontFamily: MONO, fontSize: 26, color: C.text, textAlign: 'center'}}>fn decode(…)<div style={{color: C.dim, opacity: S.lin('10.80s', 10)}}>match format {'{'}</div></div> : null}
              {i === 2 ? <T s={32} mono c={C.text}>fn hash(…)</T> : null}
            </SBox>
          </In>
        ))}
        {/* box 2's long tail of match arms */}
        {tailIn > 0 ? arms.map((a, k) => (
          <div key={k} style={{position: 'absolute', left: X[1] + 40, top: BY + BH + 6 + k * 44 * tailIn + sink * 420, width: BW - 80, height: 38, borderRadius: 8, border: `2px solid ${rgba(C.blue, 0.6)}`, background: rgba(C.blue, 0.1), fontFamily: MONO, fontSize: 24, color: C.text, display: 'flex', alignItems: 'center', paddingLeft: 14, boxSizing: 'border-box', opacity: tailIn * cl01(tailIn * 8 - k)}}>{a}</div>
        )) : null}
        {/* the stubs rise on the same lifts */}
        {S.on('24.64s', 20) ? X.map((x, i) => (
          <div key={'s' + i} style={{position: 'absolute', left: x + 50, top: mix(FY + 40, BY + 60, rise)}}>
            <SBox w={BW - 100} h={BH - 70} c={C.orange} lock>
              <T s={30} mono c={C.orange} w={700}>{['stub_a', 'stub_decode', 'stub_hash'][i]}</T>
            </SBox>
          </div>
        )) : null}
      </div>
      {/* box 1: can't model it */}
      {S.on('6.96s') && !S.on('s4') ? (
        <div style={{position: 'absolute', left: X[0] + BW - 70, top: BY - 60 + 30 * (1 - S.ease('6.96s', 14)), opacity: S.lin('6.96s', 10) * (1 - S.lin('s4', 8))}}>
          <div style={{width: 90, height: 90, borderRadius: 45, background: rgba(C.slate, 0.25), border: `4px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: C.slate}}>?</div>
        </div>
      ) : null}
      <Lbl x={X[0]} y={BY - 70} at="6.96s" out="s4" s={30} c={C.slate}>Kani can't model it</Lbl>
      <Lbl x={X[0]} y={BY + BH + 20} at="s1" out="s4" s={24} c={C.dim}>for example</Lbl>
      {/* box 2: slowly */}
      {S.on('14.40s') && !S.on('s4') ? (
        <div style={{position: 'absolute', left: X[1] + BW + 10, top: BY + 30, opacity: S.lin('14.40s', 10) * (1 - S.lin('s4', 8)), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <svg width={110} height={110}><circle cx={55} cy={55} r={48} fill="none" stroke={C.slate} strokeWidth={5} /><line x1={55} y1={55} x2={55 + 36 * Math.sin((S.f - S.at('14.40s')) * 0.03)} y2={55 - 36 * Math.cos((S.f - S.at('14.40s')) * 0.03)} stroke={C.text} strokeWidth={5} strokeLinecap="round" /><line x1={55} y1={55} x2={55} y2={30} stroke={C.dim} strokeWidth={5} strokeLinecap="round" /></svg>
          <T s={30} w={700} c={C.slate}>slowly</T>
        </div>
      ) : null}
      {/* box 3: checked elsewhere; a second tick tries to stack and fades */}
      <Lbl x={X[2] + 30} y={BY - 64} at="17.44s" out="s4" s={28} c={C.green}>checked elsewhere</Lbl>
      <Mark x={X[2] + BW - 70} y={BY - 30} kind="ok" s={62} at="17.44s" out="s4" />
      {S.on('19.92s') && !S.on('s4') ? <div style={{position: 'absolute', left: X[2] + BW - 70, top: BY - 30 - 50 * S.ease('19.92s', 20), opacity: 0.6 * (1 - S.lin('19.92s', 26, 10))}}><Mark x={0} y={0} kind="ok" s={62} at="19.92s" /></div> : null}
      <Lbl x={X[2] + 20} y={BY + BH + 20} at="19.92s" out="s4" s={26} c={C.dim} it>no need to pay again</Lbl>
      {/* for one harness */}
      {S.on('30.36s') ? (
        <>
          <div style={{position: 'absolute', left: X[1] + 30, top: BY + 40, width: BW - 60, height: BH - 30, borderRadius: 20, border: `5px solid ${C.teal}`, opacity: S.lin('30.36s', 10), transform: `scale(${1.15 - 0.15 * S.ease('30.36s', 14)})`}} />
          <Lbl x={X[1] + 70} y={BY - 30} at="30.36s" s={32} c={C.teal}>for one harness</Lbl>
        </>
      ) : null}
      <Cap at="24.64s" d={30} y={830} s={36}>a stub (or mock): one function swapped for another, while Kani checks</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · Stubbing rand
const RAND_LINES: Ln[] = [
  {t: 'use rand::random;', m: 'c'},
  {t: '', at: '21.76s'},
  {t: '#[cfg(kani)]', m: 't', at: '21.76s'},
  {t: 'fn mock_random<T: kani::Arbitrary>() -> T {', m: 't', at: '21.76s'},
  {t: '    kani::any()', m: 't', at: '21.76s'},
  {t: '}', m: 't', at: '21.76s'},
  {t: ''},
  {t: '#[cfg(kani)]', m: 'h'},
  {t: '#[kani::proof]', m: 'h'},
  {t: '#[kani::stub(rand::random, mock_random)]', m: 'h', at: '26.56s'},
  {t: 'fn encrypt_then_decrypt_is_identity() {', m: 'h'},
  {t: '    let data: u32 = kani::any();', m: 'h'},
  {t: '    let encryption_key: u32 = rand::random();', m: 'h'},
  {t: '    let encrypted_data = data ^ encryption_key;', m: 'h'},
  {t: '    let decrypted_data = encrypted_data ^ encryption_key;', m: 'h'},
  {t: '    assert_eq!(data, decrypted_data);', m: 'h'},
  {t: '}', m: 'h'},
];
export const F06: React.FC = () => {
  const S = useS();
  const s = 24, X0 = 100, Y0 = 150;
  const fac = RAND_LINES.map(l => (typeof l === 'object' && l.at !== undefined ? S.ease(l.at, 12) : 1));
  const yCall = lineMid(Y0, s, fac, 12), yMock = lineMid(Y0, s, fac, 3);
  const padL = s * 1.1, cw = s * 0.6;
  const callX = X0 + padL + 44 * cw + 6;
  // the XOR bit rows
  const data = Array.from({length: 32}, (_, i) => (rnd('d' + i) > 0.5 ? 1 : 0));
  const key = Array.from({length: 32}, (_, i) => (rnd('k' + i) > 0.55 ? 1 : 0));
  const enc = S.on('2.40s', 10) && !S.on('4.76s', 10);
  const bitsO = S.lin('2.40s', 10) * (1 - S.lin('s1', 10));
  const cell = 26;
  // the thread into rand's tangle, cut and rejoined to mock_random on "replace"
  const thr = S.ease('15.72s', 30) * (1 - S.lin('28.48s', 8));
  const rej = S.ease('28.48s', 20, 6);
  const right = S.on('s3');
  return (
    <>
      <CodeCard x={X0} y={Y0} w={940} s={s} gut lines={RAND_LINES} marks={[{at: '9.36s', line: 13, a: 30, b: 44, c: C.amber}]} hl={[{at: '2.40s', a: 14, b: 15, c: C.blue, until: '9.36s'}, {at: '21.76s', a: 3, b: 6, c: C.orange, until: '26.56s'}, {at: '26.56s', a: 10, b: 10, c: C.teal, until: 's3'}]} />
      {S.on('21.76s') ? <div style={{position: 'absolute', left: X0 + 860, top: lineMid(Y0, s, fac, 3) - 20, opacity: S.lin('21.76s', 12)}}><Padlock x={0} y={0} s={34} /></div> : null}
      {bitsO > 0 ? (
        <div style={{position: 'absolute', left: X0, top: 660, opacity: bitsO}}>
          <Illus x={0} y={-50} />
          {[['data', data, C.blue, true], ['key', key, C.violet, false]].map(([name, bits, col, isData]: any, r) => (
            <div key={r} style={{position: 'absolute', left: 0, top: r * 52, display: 'flex', alignItems: 'center', gap: 3}}>
              <div style={{width: 80, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: col}}>{name}</div>
              {bits.map((b: number, i: number) => {
                const v = isData && enc && key[i] ? 1 - b : b;
                const flipped = isData && enc && key[i];
                return <div key={i} style={{width: cell, height: 40, borderRadius: 4, border: `2px solid ${rgba(col, 0.7)}`, background: v ? rgba(col, 0.55) : rgba(col, 0.08), boxSizing: 'border-box', fontFamily: MONO, fontSize: 24, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center', outline: flipped ? `2px solid ${C.gold}` : undefined}}>{v}</div>;
              })}
            </div>
          ))}
          <Lbl x={0} y={110} at="2.40s" s={26} c={C.dim}>{S.on('4.76s', 10) ? 'XOR again: every flipped bit flips back' : 'XOR: every data bit under a 1 in the key flips'}</Lbl>
          <Mark x={940} y={0} kind="ok" s={46} at="7.52s" label="same data" />
        </div>
      ) : null}
      <CBMC x={1560} y={150} s={0.8} at="s1" busy={['s1', '18.40s']} />
      {/* rand's tangle */}
      {S.on('s1') && !right ? (
        <div style={{position: 'absolute', left: 1180, top: 470, width: 340, height: 220, opacity: S.lin('s1', 12) * (1 - S.lin('s3', 10))}}>
          <svg width={340} height={220}>
            <rect x={2} y={2} width={336} height={216} rx={18} fill={rgba(C.slate, 0.08)} stroke={rgba(C.slate, 0.6)} strokeWidth={3} />
            {Array.from({length: 16}, (_, k) => <path key={k} d={`M${20 + rnd('a' + k) * 300},${20 + rnd('b' + k) * 180} C${rnd('c' + k) * 340},${rnd('e' + k) * 220} ${rnd('f' + k) * 340},${rnd('g' + k) * 220} ${20 + rnd('h' + k) * 300},${20 + rnd('i' + k) * 180}`} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={2.5} />)}
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 226, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.slate}}>rand</div>
        </div>
      ) : null}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {thr > 0 ? <path d={`M${callX},${yCall} C ${callX + 160},${yCall} 1180,${520} 1300,${560} S 1420,${640} 1350,${600}`} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="1400" strokeDashoffset={1400 * (1 - thr)} /> : null}
        {thr > 0.95 && S.on('15.72s', 30) ? <circle cx={1350} cy={600} r={14} fill="none" stroke={C.red} strokeWidth={4} opacity={thr} /> : null}
        {rej > 0 ? <path d={`M${callX},${yCall} C ${callX + 120},${yCall} ${callX + 120},${yMock} ${X0 + 920},${yMock}`} fill="none" stroke={C.orange} strokeWidth={4} strokeDasharray="900" strokeDashoffset={900 * (1 - rej)} /> : null}
      </svg>
      <Out x={980} y={760} w={840} s={22} at="18.40s" out="s3" border={rgba(C.red, 0.6)} rows={[{t: 'error: internal compiler error: Kani unexpectedly panicked …', c: C.red}]} />
      <Lbl x={1000} y={830} at="18.40s" d={8} out="s3" s={26} c={C.dim} it>nothing was checked</Lbl>
      {/* the command, the slip, the check */}
      <In at="32.72s" x={X0} y={790} w={940} from="fade">
        <div style={{boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 12, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: MONO, fontSize: 24, color: C.text}}><span style={{color: C.green}}>$ </span>cargo kani</span>
          <ZChip t="-Z stubbing" s={24} />
          <span style={{fontFamily: MONO, fontSize: 24, color: C.text}}>--harness encrypt_then_decrypt_is_identity</span>
        </div>
      </In>
      <Slip x={1060} y={430} w={740} at="33.76s" out="s4" s={24}>  - Stub: rand :: random -&gt; mock_random</Slip>
      <Out x={1060} y={580} w={760} s={22} at="38.16s" out="s4" rows={[
        {t: 'Check 1: encrypt_then_decrypt_is_identity.assertion.1'},
        {t: '     - Status: SUCCESS'},
        {t: '…'},
        {t: ' ** 0 of 1 failed'},
      ]} />
      <Stamp x={1090} y={790} ok at="38.16s" d={8} s={28} out="s4" />
      {/* is the swap fair? two clouds that cover each other exactly */}
      {S.on('40.64s') ? (
        <>
          <Cloud x={mix(1040, 1040, 0)} y={420} w={360} h={260} at="40.64s" seed="r" items={['0', '7', '42', '4294967295', '1', '65536', '…', '913']} label="rand::random::<u32>()" />
          <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${-400 * S.ease('44.40s', 30)}px)`}}>
            <Cloud x={1440} y={420} w={360} h={260} at="40.64s" seed="r" items={['0', '7', '42', '4294967295', '1', '65536', '…', '913']} label={<span style={{opacity: 1 - S.lin('44.40s', 20)}}>kani::any::&lt;u32&gt;()</span>} />
          </div>
          {S.on('44.40s', 30) ? <Lbl x={1040} y={750} at="44.40s" d={30} s={28} c={C.violet}>kani::any::&lt;u32&gt;() covers it, edge to edge</Lbl> : null}
        </>
      ) : null}
      <Cap at="46.08s" y={920} s={34} x={1000} w={820} c={C.text}>nothing the real function could return is left out</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-3 · Pause: a stub that says 42
export const F07: React.FC = () => {
  const S = useS();
  // house lights: dim (a black veil) until "stub"; then brightness lifts the stage over 2 s
  const t0 = S.at('29.49s'), t1 = t0 + 60;
  const lp = S.ease('29.49s', 60);
  const veil = 0.34 * (1 - lp);
  const inWin = S.f >= t0 && S.f < t1;
  const amt = Math.min(1, Math.max(-1, 0.14 * bell(S.lin('29.49s', 60))));
  const swap = S.ease('s4', 20);
  const lit = lp; // the flat's painted 42 shows as the lights come up
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={inWin ? [brightness({amount: amt})] : []}>
        <CodeCard x={100} y={150} w={760} s={26} gut title="always_42" border={rgba(C.orange, 0.6)} at="1.64s" hl={[{at: '5.36s', a: 2, b: 2, c: C.orange, until: '7.96s'}]} lines={[
          {t: 'fn always_42<T: From<u8>>() -> T {', m: 't'},
          {t: '    T::from(42)', m: 't'},
          {t: '}', m: 't'},
        ]} style={{opacity: 1 - 0.55 * swap}} />
        <CodeCard x={100} y={370} w={800} s={26} gut at="7.96s" hl={[{at: '11.04s', a: 5, b: 5, c: C.teal, until: 's2'}]} lines={[
          {t: '#[kani::proof]', m: 'h'},
          {t: '#[kani::stub(rand::random, always_42)]', m: 'h', out: 's4'},
          {t: '#[kani::stub(rand::random, mock_random)]', m: 'h', at: 's4'},
          {t: 'fn key_is_never_zero() {', m: 'h'},
          {t: '    let encryption_key: u32 = rand::random();', m: 'h'},
          {t: '    assert!(encryption_key != 0);', m: 'h'},
          {t: '}', m: 'h'},
        ]} marks={[{at: '7.96s', line: 5, a: 30, b: 44, c: C.blue}]} />
        <Cap at="15.92s" x={100} w={800} y={700} s={34} left c={C.text} out="s2">a real random {<span style={{fontFamily: MONO, fontStyle: 'normal'}}>u32</span>} can be 0</Cap>
        <Ask at="19.20s" out="s2" x={100} y={770} w={800}>What does Kani report?</Ask>
        {/* the stage, right: the flat the harness took for rand::random */}
        <div style={{position: 'absolute', left: 960, top: 860, width: 860, height: 120, background: `linear-gradient(180deg, ${FLOOR}, #1a1c22)`, borderTop: `3px solid ${C.slate}`}} />
        <div style={{position: 'absolute', left: 1380 + 600 * swap, top: 560, width: 360, height: 300, opacity: 1 - swap}}>
          <div style={{position: 'absolute', inset: 0, background: '#3a3426', border: '4px solid #6b5a33', borderRadius: 6, transform: 'skewX(-3deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <div style={{fontFamily: FONT, fontSize: 190, fontWeight: 800, color: '#e9c46a', opacity: lit}}>42</div>
            <div style={{position: 'absolute', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue, opacity: 1 - lit}}>rand::random()</div>
          </div>
          <div style={{position: 'absolute', left: 300, top: 120, width: 10, height: 190, background: '#5a4330', transform: 'rotate(-24deg)', transformOrigin: 'top'}} />
        </div>
        <Lbl x={1380} y={522} at="29.49s" d={20} out="s4" s={26} c={C.gold} it>a flat, painted 42</Lbl>
        {S.on('s4') ? (
          <div style={{position: 'absolute', left: mix(800, 1400, swap), top: 640, opacity: swap, padding: '22px 30px', borderRadius: 14, border: `3px solid ${C.orange}`, background: rgba(C.orange, 0.14)}}>
            <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.orange}}>mock_random</div>
            <div style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>kani::any()</div>
          </div>
        ) : null}
        <Cloud x={960} y={560} w={420} h={260} at="41.01s" seed="k" items={['0', '7', '42', '4294967295', '1', '65536', '…', '13']} hide={i => (i === 0 ? S.lin('44.05s', 6) : 0)} />
        {S.on('44.05s') ? (
          <div style={{position: 'absolute', left: mix(1060, 925, S.ease('44.05s', 20)), top: mix(660, 450, S.ease('44.05s', 20)), fontFamily: MONO, fontSize: 52, fontWeight: 800, color: C.red}}>0</div>
        ) : null}
        <Illus x={970} y={874} at="1.64s" />
        {/* the answer */}
        <Slip x={980} y={150} w={820} at="s2" glow="31.97s" s={24}>  - Stub: rand :: random -&gt; always_42</Slip>
        <CBMC x={990} y={280} s={0.6} at="s2" />
        <Stamp x={1180} y={300} ok at="s2" s={26} out="46.57s" />
        {S.on('37.57s') && !S.on('46.57s') ? (
          <>
            <div style={{position: 'absolute', left: 1170, top: 288, width: 470, height: 74, borderRadius: 14, border: `3px solid ${C.orange}`, transform: 'rotate(-3deg)', opacity: S.lin('37.57s', 10)}} />
            <Lbl x={1190} y={372} at="37.57s" s={26} c={C.orange}>checked against the stub</Lbl>
          </>
        ) : null}
        <Out x={990} y={440} w={830} s={22} at="s2" d={10} out="s4" rows={[
          {t: 'Check 1: key_is_never_zero.assertion.1'},
          {t: '     - Status: SUCCESS'},
          {t: ' ** 0 of 1 failed'},
        ]} />
        <Out x={990} y={440} w={830} s={22} at="46.57s" rows={[
          {t: '     - Status: FAILURE'},
          {t: '     - Description: "assertion failed: encryption_key != 0"'},
        ]} />
        <Stamp x={1180} y={300} ok={false} at="46.57s" s={26} />
        <Cap at="52.05s" y={940} s={32}>a stub must be able to return anything the real function could</Cap>
        {veil > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${veil})`}} /> : null}
      </Fx>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- S3-4 · Stubs that don't fit
// The frame (the original's place) and the flat (the stub), and the flat lying on the floor before it is pinned.
const FR = {x: 660, y: 230, w: 600, h: 320};
const CV = {x: 560, y: 190, w: 800, h: 740}; // the cornerPin canvas
const lying = (() => {
  const P = 1200, th = 72 * Math.PI / 180, k = P / (P + FR.h * Math.sin(th));
  const bx = 960, by = 880, hw = FR.w / 2;
  return {tl: [bx - hw * k, by - FR.h * Math.cos(th) * k], tr: [bx + hw * k, by - FR.h * Math.cos(th) * k], br: [bx + hw, by], bl: [bx - hw, by]};
})();
const uv = (p: number[]) => [(p[0] - CV.x) / CV.w, (p[1] - CV.y) / CV.h] as const;
const FlatFace: React.FC<{label: string; c?: string; w?: number; h?: number}> = ({label, c = C.orange, w = FR.w, h = FR.h}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', background: `repeating-linear-gradient(90deg, #4a3a2c, #4a3a2c 46px, #43352a 46px, #43352a 50px)`, border: `5px solid ${c}`, borderRadius: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
    <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{label}</div>
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>the stub</div>
  </div>
);
export const F08: React.FC = () => {
  const S = useS();
  const keys = ['4.08s', '5.52s', '6.64s', '8.72s'];
  const pin = keys.map(k => S.ease(k, 18));
  const frame = [[FR.x, FR.y], [FR.x + FR.w, FR.y], [FR.x + FR.w, FR.y + FR.h], [FR.x, FR.y + FR.h]];
  const lie = [lying.tl, lying.tr, lying.br, lying.bl];
  const cur = lie.map((p, i) => [mix(p[0], frame[i][0], pin[i]), mix(p[1], frame[i][1], pin[i]) - 60 * bell(pin[i])]);
  const effOn = S.on('s1') && !S.on('11.00s');
  const pinned = S.on('11.00s');
  const goodOut = S.ease('s2', 14);
  const labels = ['same number of parameters', 'same parameter types', 'same return type', 'same number of generic parameters'];
  const lpos = [[FR.x - 20, FR.y - 10, true], [FR.x + FR.w + 20, FR.y - 10, false], [FR.x + FR.w + 20, FR.y + FR.h - 30, false], [FR.x - 20, FR.y + FR.h - 30, true]] as const;
  const errs = [
    {at: '22.24s', t: 'error: failed to resolve `no_such_stub`: unable to find `no_such_stub` inside module `s05_missing`'},
    {at: '28.60s', t: 'error: duplicate stub mapping: original mapped to one and two'},
    {at: '34.24s', t: 'error: Cannot stub `original` by `wrong`.'},
    {at: '34.24s', t: '        - Expected type `u32` for parameter 1, but found `u64`'},
  ];
  const grp = S.ease('37.52s', 18);
  return (
    <>
      <Illus x={1660} y={110} t="for example" />
      <div style={{position: 'absolute', left: 100, top: 690, width: 1720, height: 110, background: `linear-gradient(180deg, ${FLOOR}, #1a1c22)`, borderTop: `3px solid ${C.slate}`, opacity: 0.8}} />
      {/* the scenery frame: the original's signature, four corner brackets */}
      <div style={{position: 'absolute', left: FR.x - 14, top: FR.y - 14, width: FR.w + 28, height: FR.h + 28, border: `3px dashed ${rgba(C.blue, 0.5)}`, borderRadius: 8, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: FR.x, top: FR.y - 64, width: FR.w, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>fn original(x: u32) -&gt; u32</div>
      {frame.map((p, i) => {
        const on = pin[i] > 0.95 && !S.on('s2');
        const col = on ? C.green : C.blue;
        const sx = i === 0 || i === 3 ? 1 : -1, sy = i < 2 ? 1 : -1;
        return <svg key={i} style={{position: 'absolute', left: p[0] - 30, top: p[1] - 30}} width={60} height={60}><path d={`M${30 + sx * 30},${30} L30,30 L30,${30 + sy * 30}`} transform={`translate(${-sx * 8} ${-sy * 8})`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" /></svg>;
      })}
      {/* the flat: lying (plain CSS 3D), pinned corner by corner (cornerPin), then hanging square */}
      {!S.on('s1') ? (
        <div style={{position: 'absolute', left: 960 - FR.w / 2, top: 880 - FR.h, width: FR.w, height: FR.h, transformOrigin: '50% 100%', transform: 'perspective(1200px) rotateX(72deg)'}}><FlatFace label="fn stub(x: u32) -> u32" /></div>
      ) : null}
      {effOn ? (
        <Fx x={CV.x} y={CV.y} w={CV.w} h={CV.h} effects={[cornerPin({topLeft: uv(cur[0]), topRight: uv(cur[1]), bottomRight: uv(cur[2]), bottomLeft: uv(cur[3])})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: FR.w, height: FR.h, transformOrigin: '0 0', transform: `scale(${CV.w / FR.w}, ${CV.h / FR.h})`}}><FlatFace label="fn stub(x: u32) -> u32" /></div>
        </Fx>
      ) : null}
      {pinned && goodOut < 1 ? <div style={{position: 'absolute', left: FR.x, top: FR.y, opacity: 1 - goodOut}}><FlatFace label="fn stub(x: u32) -> u32" /></div> : null}
      {labels.map((l, i) => S.on(keys[i]) && !S.on('s2') ? (
        <div key={i} style={{position: 'absolute', top: lpos[i][1], ...(lpos[i][2] ? {right: 1920 - lpos[i][0]} : {left: lpos[i][0]}), opacity: S.lin(keys[i], 10) * (1 - goodOut), fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.green, whiteSpace: 'nowrap'}}>{l}</div>
      ) : null)}
      {/* trait bounds may differ */}
      <In at="12.04s" x={FR.x + 120} y={FR.y + FR.h + 30} out="s2">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 3, height: 40, background: C.dim, marginTop: -40}} />
          <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet, border: `2px solid ${C.violet}`, borderRadius: 10, padding: '4px 12px', background: rgba(C.violet, 0.12)}}>mock_random: T: kani::Arbitrary</span>
        </div>
      </In>
      {S.on('19.36s') && !S.on('s2') ? (
        <div style={{position: 'absolute', left: mix(1500, FR.x + 640, S.ease('19.36s', 16)), top: FR.y + FR.h + 34, display: 'flex', gap: 10, alignItems: 'center'}}>
          <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#e6c07b', border: '2px solid #e6c07b', borderRadius: 10, padding: '4px 12px'}}>u32</span>
          {S.on('19.36s', 16) ? <Mark x={0} y={0} kind="ok" s={42} at="19.36s" d={16} /> : null}
        </div>
      ) : null}
      {/* s2: a stub with no frame to go to, wavering in the wings */}
      {S.on('22.24s') ? (
        <div style={{position: 'absolute', left: 150, top: 260, opacity: S.lin('22.24s', 12) * (1 - 0.5 * grp), transform: `rotate(${4 * Math.sin(S.f / 7)}deg)`, transformOrigin: '50% 100%'}}>
          <FlatFace label="no_such_stub" w={360} h={230} />
        </div>
      ) : null}
      {/* s3: two flats jam in one frame */}
      {S.on('28.60s') && !S.on('s4') ? [-1, 1].map(sd => {
        const p = S.ease('28.60s', 16);
        return <div key={sd} style={{position: 'absolute', left: FR.x + 120 + sd * (400 - 260 * p), top: FR.y + 30, transform: `rotate(${sd * 6 * p}deg)`, opacity: S.lin('28.60s', 8)}}><FlatFace label={sd < 0 ? 'one' : 'two'} w={360} h={260} /></div>;
      }) : null}
      {/* s4: a flat that pins three corners, the fourth stops short */}
      {S.on('29.76s') ? (() => {
        const p = S.ease('29.76s', 20);
        const gx = 70, gy = 40;
        const pts = [[FR.x, FR.y], [FR.x + FR.w - gx * p, FR.y + gy * p], [FR.x + FR.w, FR.y + FR.h], [FR.x, FR.y + FR.h]];
        return (
          <svg style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('29.76s', 10) * (1 - 0.5 * grp)}} width={1920} height={1080}>
            <polygon points={pts.map(q => q.join(',')).join(' ')} fill="#4a3a2c" stroke={C.orange} strokeWidth={5} />
            <text x={FR.x + FR.w / 2} y={FR.y + FR.h / 2 + 12} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={700} fill={C.orange}>fn wrong(x: u64) -&gt; u32</text>
            <line x1={pts[1][0]} y1={pts[1][1]} x2={FR.x + FR.w} y2={FR.y} stroke={C.red} strokeWidth={5} strokeDasharray="8 6" />
            <circle cx={FR.x + FR.w} cy={FR.y} r={12} fill="none" stroke={C.red} strokeWidth={4} />
          </svg>
        );
      })() : null}
      {S.on('29.76s') ? <Lbl x={FR.x + FR.w + 30} y={FR.y - 4} at="29.76s" d={10} s={28} c={C.red}>parameter 1: u64, not u32</Lbl> : null}
      {/* the three compile errors */}
      <In at="37.52s" x={100} y={812} from="fade"><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>compile errors</T></In>
      {errs.map((e, i) => S.on(e.at) ? (
        <div key={i} style={{position: 'absolute', left: 100 + 20 * grp, top: 852 + i * 34, fontFamily: MONO, fontSize: 24, color: i === 3 ? '#d9dce3' : C.red, whiteSpace: 'pre', opacity: S.lin(e.at, 10)}}>{e.t}</div>
      ) : null)}
      {S.on('41.68s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 0.35}}>
          <CBMC x={1590} y={420} s={0.75} at="41.68s" />
        </div>
      ) : null}
      <Lbl x={1560} y={650} at="41.68s" d={8} s={26} c={C.dim} it>nothing checked</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S3-5 · What else can be stubbed
const Outline: React.FC<{x: number; y: number; w: number; h: number; at: K; children?: React.ReactNode; c?: string; o?: number}> = ({x, y, w, h, at, children, c = C.text, o = 1}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `3px dashed ${rgba(c, 0.75)}`, borderRadius: 12, boxSizing: 'border-box', opacity: S.lin(at, 12) * o, background: rgba('#000000', 0.12)}}>{children}</div>;
};
const Prop: React.FC<{t: string; c?: string; s?: number; w?: number}> = ({t, c = C.orange, s = 26, w}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, width: w, boxSizing: 'border-box', justifyContent: 'center', padding: '14px 18px', borderRadius: 10, background: rgba(c, 0.2), border: `3px solid ${c}`, boxShadow: '0 10px 24px rgba(0,0,0,0.45)', position: 'relative'}}>
    <span style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{t}</span>
  </div>
);
export const F09: React.FC = () => {
  const S = useS();
  const TY = 230, TH = 420;
  const drop = S.ease('8.88s', 18);
  const crate = S.ease('22.48s', 26);
  const shadow = S.ease('26.00s', 18);
  const snap = S.on('35.20s');
  return (
    <>
      <Illus x={1660} y={110} />
      {/* the prop table */}
      <div style={{position: 'absolute', left: 100, top: TY, width: 1720, height: TH, borderRadius: 18, background: 'linear-gradient(180deg, #4a3a2c, #3d3026)', border: '4px solid #2c2219', boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', left: 120, top: TY + 10, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: rgba('#e9d9a8', 0.6), textTransform: 'uppercase'}}>prop table</div>
      {/* 1. extern "C" */}
      <Outline x={140} y={TY + 70} w={720} h={200} at="3.76s">
        <div style={{position: 'absolute', left: 16, top: 12, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue, whiteSpace: 'nowrap'}}>extern "C" fn my_c_function(input: u32) -&gt; u32</div>
        <div style={{position: 'absolute', left: 16, bottom: 14, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: S.lin('6.96s', 10)}}>a system call, a C library: no Rust body</div>
      </Outline>
      {S.on('8.88s') ? <div style={{position: 'absolute', left: 260, top: mix(TY - 140, TY + 122, drop), opacity: S.lin('8.88s', 8)}}><Prop t="my_c_function_stub" w={480} /></div> : null}
      {/* 2. a trait method, by full path */}
      <Outline x={920} y={TY + 70} w={860} h={200} at="11.92s">
        <div style={{position: 'absolute', left: 20, top: 18, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue, whiteSpace: 'pre'}}>
          <span style={{opacity: S.lin('13.36s', 8)}}>{'<MyType'}</span>
          <span style={{opacity: S.lin('14.48s', 8)}}>{' as MyTrait>'}</span>
          <span style={{opacity: S.lin('15.44s', 8)}}>{'::method'}</span>
        </div>
        {S.on('15.44s') ? <div style={{position: 'absolute', left: 20, bottom: 16, opacity: S.lin('15.44s', 10, 8)}}><Prop t="stub_method" s={24} /></div> : null}
      </Outline>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {S.on('11.92s') ? <path d={`M ${1350} ${TY - 30} L ${1350} ${TY + 66}`} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={S.lin('11.92s', 10)} /> : null}
        {S.on('18.32s') ? <path d={`M 1880 ${TY + 155} L ${1780 + 100 * (1 - S.ease('18.32s', 16))} ${TY + 155}`} stroke={C.violet} strokeWidth={4} /> : null}
      </svg>
      <Lbl x={1250} y={TY - 70} at="11.92s" s={24} c={C.blue}>MyType::method()</Lbl>
      {S.on('18.32s') ? <div style={{position: 'absolute', left: 1530, top: TY + 214, opacity: S.lin('18.32s', 10), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>via dyn MyTrait ↑</div> : null}
      {/* 3. a stub set: a crate takes the two props off the table */}
      {S.on('19.28s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - S.lin('s4', 12)}}>
          {['mock_read', 'mock_write'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: mix(160 + i * 340, 700 + i * 20, crate), top: mix(TY + 300, 760, crate), opacity: S.lin('19.28s', 10) * (1 - crate)}}><Prop t={t} s={24} /></div>
          ))}
          {S.on('22.48s') ? (
            <div style={{position: 'absolute', left: 620, top: mix(1100, 730, crate), width: 300, height: 150, background: 'repeating-linear-gradient(90deg, #8a6a42, #8a6a42 36px, #7a5c38 36px, #7a5c38 40px)', border: '4px solid #4a3620', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 ${20 + 60 * shadow}px ${30 + 40 * shadow}px rgba(0,0,0,${0.5 + 0.2 * shadow})`}}>
              <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: '#21180f', letterSpacing: 2}}>io_stubs</span>
            </div>
          ) : null}
          {[0, 1].map(i => S.on('26.00s') ? (
            <div key={i} style={{position: 'absolute', left: 1000 + i * 420, top: 730, width: 390, opacity: S.lin('26.00s', 10, i * 5), padding: '14px 18px', borderRadius: 12, border: `2px solid ${C.teal}`, background: `linear-gradient(180deg, ${rgba('#000000', 0.35 * shadow)}, ${C.panel})`, boxSizing: 'border-box'}}>
              <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>#[kani::use_stub_set(io_stubs)]</div>
              <div style={{fontFamily: MONO, fontSize: 24, color: C.text}}>fn harness_{i + 1}() {'{ … }'}</div>
            </div>
          ) : null)}
        </div>
      ) : null}
      <Out x={140} y={TY + 290} s={22} at="8.88s" d={14} out="19.28s" rows={[{t: '  - Stub: my_c_function -> my_c_function_stub'}]} />
      <Out x={920} y={TY + 290} s={22} at="15.44s" d={14} out="19.28s" rows={[{t: '  - Stub: < MyType as MyTrait > :: method -> stub_method'}]} />
      {/* 4. not types or macros; a private method on a thread */}
      {S.on('30.28s') ? [['struct', '30.28s', 1500], ['macro_rules!', '30.64s', 1560]].map(([t, k, x]: any) => {
        const p = S.ease(k, 30);
        return <div key={t} style={{position: 'absolute', left: mix(1900, x - 200, Math.min(1, p * 1.6)), top: TY + 250 + 600 * Math.max(0, p - 0.55) ** 2 * 4, transform: `rotate(${30 * Math.max(0, p - 0.55)}deg)`, opacity: 1 - S.lin(k, 10, 30)}}><Prop t={t} c={C.slate} s={30} /></div>;
      }) : null}
      <Lbl x={1260} y={TY + 440} at="30.28s" s={28} c={C.slate}>not types, not macros</Lbl>
      {S.on('32.92s') ? (
        <div style={{position: 'absolute', left: 140, top: 760, opacity: S.lin('32.92s', 10) * (1 - S.lin('s4', 1) * 0)}}>
          <Prop t="stub_private" s={24} />
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
            {snap ? (
              <>
                <path d={`M 220 30 Q 260 ${40 + 20 * S.ease('35.20s', 10)} 280 ${60 + 30 * S.ease('35.20s', 10)}`} stroke={C.dim} strokeWidth={2.5} fill="none" />
                <path d={`M 420 30 Q 390 ${40 + 20 * S.ease('35.20s', 10)} 370 ${60 + 30 * S.ease('35.20s', 10)}`} stroke={C.dim} strokeWidth={2.5} fill="none" />
              </>
            ) : <path d="M 220 30 Q 320 20 420 30" stroke={C.dim} strokeWidth={2.5} fill="none" />}
          </svg>
          <div style={{position: 'absolute', left: 420, top: -10, width: snap ? 150 : 110, height: snap ? 70 : 90, transition: 'none', borderRadius: snap ? 30 : 8, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.blue}}>private</div>
          <div style={{position: 'absolute', left: 0, top: 110, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: snap ? C.red : C.dim, whiteSpace: 'nowrap'}}>{snap ? 'brittle: it breaks when the code changes' : 'a private method: works, but…'}</div>
        </div>
      ) : null}
    </>
  );
};
void Tick; void cl01;
