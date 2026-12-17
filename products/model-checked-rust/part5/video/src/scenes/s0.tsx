// Section 0, cold open: S0-1 (the prompt book) and S0-2 (one line: the first stage mark, the title).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {CodeCard, CBMC, Stamp, TimeChip, Ln} from '../kani';
import {Illus} from '../fx';
import {Revolve, Slip, ZChip, Out, Cloud, SIMPLE_LOOP, mix, cl01, rs} from '../motifs';

const MODES = ['h', 'h', 'h', '', 'c', 'c', 'c', '', 'h', 'h'] as const;

// ---------------------------------------------------------------- S0-1 · Eighteen quintillion turns
export const F01: React.FC = () => {
  const S = useS();
  const lines: Ln[] = SIMPLE_LOOP.map((t, i) => ({t, m: MODES[i] as any}));
  // the prompt book: pages written out from "copy" until the counter settles on "thousand"
  const t0 = S.at('14.32s') + 18, t1 = S.at('25.36s');
  const u = cl01((S.f - t0) / (t1 - t0));
  const riff = S.on(t0) && !S.on('s2');
  const n = S.on('s2') ? 10 : S.f < t0 ? 1 : Math.max(1, Math.round(Math.exp(Math.log(5428) * Math.pow(u, 1.6))));
  const flips = 46 * u * u + 3 * u;
  const flip = riff && u < 1 ? (flips % 1) : riff ? (S.f / 4) % 1 : 0;
  // camera pull back up the ruler on "nowhere", back again at s2
  const zOut = S.ease('26.96s', 40), zIn = S.ease('s2', 18);
  const z = mix(1, 0.035, zOut * (1 - zIn));
  const PX = 1340, PY = 600; // pivot: the foot of the book
  const rise = S.ease('18.24s', 30) * (1 - S.lin('s2', 10));
  const rulerX = PX + (1760 - PX) * z, rulerTop = Math.max(-40, PY - 20000 * z * rise);
  const fail = S.on('35.04s');
  const lift = S.ease('14.32s', 18);
  const bookOn = S.on('s1');
  return (
    <>
      <CodeCard x={100} y={150} w={820} s={25} gut lines={lines} title="simple_loop.rs" marks={[{at: '2.88s', line: 3, a: 12, b: 13, c: C.violet}]} hl={[
        {at: '6.24s', a: 6, b: 6, c: C.blue}, {at: '9.68s', a: 9, b: 9, c: C.teal, until: 's1'}, {at: '14.32s', a: 5, b: 7, c: C.blue, until: 's2'},
      ]} />
      <Cloud x={130} y={640} w={760} h={250} at="2.88s" pour={S.ease('2.88s', 50, 12) * 0} items={['1', '2', '3', '…', '41', '9000', '2⁶⁴ − 1', '7', '…', '512', '18', '2⁶³']} label="x: any u64 from 1 up" />
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        {S.on('2.88s') ? <path d={`M 480 660 C 470 620, 400 600, 360 560`} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="10 10" strokeDashoffset={-S.f * 2} opacity={S.ease('2.88s', 20)} /> : null}
      </svg>
      {/* the first page lifts off the panel and drops into the book */}
      {S.on('14.32s') && lift < 1 ? (
        <div style={{position: 'absolute', left: mix(330, 1000, lift), top: mix(345, 200, lift) - 80 * Math.sin(Math.PI * lift), width: 260, padding: 12, background: '#efe7d4', borderRadius: 6, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', transform: `rotate(${-8 * Math.sin(Math.PI * lift)}deg)`}}>
          <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 24, color: '#5a4a2a'}}>turn 1</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: '#2456a8', fontWeight: 700}}>x = x - 1;</div>
        </div>
      ) : null}
      {bookOn ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${z})`, transformOrigin: `${PX}px ${PY}px`, opacity: S.ease('s1', 14)}}>
          {/* page edges: the book's thickness */}
          {Array.from({length: 7}, (_, i) => (
            <div key={i} style={{position: 'absolute', left: 970 + i * 3, top: 180 + i * 3, width: 740, height: 410, background: i % 2 ? '#d9cfb8' : '#e6dcc4', borderRadius: 6, border: '1px solid #b5a988'}} />
          ))}
          <div style={{position: 'absolute', left: 960, top: 170, width: 740, height: 410, background: fail ? '#3a1d22' : '#efe7d4', borderRadius: 6, border: `3px solid ${fail ? C.red : '#b5a988'}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
            {!fail ? (
              <div style={{padding: '36px 50px'}}>
                <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 40, color: '#5a4a2a'}}>turn {n.toLocaleString('en-US')}</div>
                <div style={{fontFamily: MONO, fontSize: 54, color: '#2456a8', fontWeight: 700, marginTop: 40}}>x = x - 1;</div>
              </div>
            ) : null}
            {/* the riffling page */}
            {flip > 0 && !fail ? <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', background: '#f6f0e2', transformOrigin: 'left center', transform: `perspective(1600px) rotateY(${-170 * flip}deg)`, opacity: 0.55 * (1 - flip), borderRight: '2px solid #b5a988'}} /> : null}
          </div>
          {/* the spine and its page counter */}
          <div style={{position: 'absolute', left: 905, top: 170, width: 52, height: 432, background: '#6b4b2e', borderRadius: '8px 0 0 8px', border: '2px solid #3d2a19'}} />
          <div style={{position: 'absolute', left: 870, top: 610, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>pages: {n.toLocaleString('en-US')}</div>
          {/* the gold ribbon, after page 10 */}
          {S.on('29.92s') ? (
            <div style={{position: 'absolute', left: 1500, top: 560, opacity: S.ease('29.92s', 12)}}>
              <div style={{width: 30, height: 90 * S.ease('29.92s', 16), background: C.gold, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%)'}} />
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on('29.92s') ? <In at="29.92s" d={8} x={1560} y={610}><ZChip t="--default-unwind 10" s={24} c={C.gold} /></In> : null}
      <Illus x={960} y={130} t="illustration" at="s1" />
      {fail ? <Out x={985} y={200} w={690} s={22} at="35.04s" border={rgba(C.red, 0.7)} rows={[
        {t: 'Check 9: simple_loop.unwind.0'},
        {t: '     - Status: FAILURE'},
        {t: '     - Description: "unwinding assertion loop 0"'},
        {t: '…'},
        {t: ' ** 1 of 9 failed (8 undetermined)'},
        {t: 'VERIFICATION:- FAILED', at: '35.04s', c: C.red},
      ]} /> : null}
      {/* the gold ruler: 2^64 pages */}
      {rise > 0 ? (
        <>
          <div style={{position: 'absolute', left: rulerX - 13, top: rulerTop, width: 26, height: PY - rulerTop, background: `repeating-linear-gradient(0deg, ${C.gold}, ${C.gold} 36px, #c99640 36px, #c99640 40px)`, borderRadius: 4, opacity: rise}} />
          <div style={{position: 'absolute', left: rulerX - 210, top: 100, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.gold, opacity: rise, whiteSpace: 'nowrap'}}>2⁶⁴ pages ↑</div>
        </>
      ) : null}
      {zOut > 0.6 && !S.on('s2') ? (
        <In at="26.96s" d={26} x={PX - 470} y={PY - 70} from="fade">
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>5,428 pages written so far →</div>
        </In>
      ) : null}
      <TimeChip x={1000} y={660} t="after 90 s: still unrolling" pending={!S.on('s2')} at="22.88s" out="26.96s" s={28} />
      <CBMC x={1220} y={660} s={0.7} at="s2" busy={['s2', '35.04s']} />
      <Stamp x={1450} y={760} ok={false} at="35.04s" d={6} s={28} />
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · One line
export const F02: React.FC = () => {
  const S = useS();
  const lines: Ln[] = SIMPLE_LOOP.map((t, i) => ({t, m: MODES[i] as any}));
  lines.splice(4, 0, {t: '    #[kani::loop_invariant(x >= 1)]', m: 'k', at: '0.96s', c: C.violet});
  const dimAll = 1 - 0.8 * S.ease('25.20s', 20);
  const title = S.sp('25.20s', 6);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: dimAll}}>
        <CodeCard x={100} y={150} w={820} s={24} gut lines={lines} title="simple_loop_with_loop_contracts.rs" hl={[{at: '0.96s', a: 5, b: 5, c: C.violet, until: 's1'}]} />
        <In at="s1" x={100} y={590} from="fade">
          <div style={{boxSizing: 'border-box', whiteSpace: 'nowrap', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{fontFamily: MONO, fontSize: 24, color: C.text}}><span style={{color: C.green}}>$ </span>kani simple_loop_with_loop_contracts.rs</span>
            {S.on('8.88s') ? <div style={{transform: `scale(${0.7 + 0.3 * S.sp('8.88s')})`, transformOrigin: 'left center'}}><ZChip t="-Z loop-contracts" s={24} /></div> : null}
          </div>
        </In>
        <Out x={100} y={665} w={900} s={22} at="s2" d={10} rows={[
          {t: 'Check 10: simple_loop_with_loop_contracts.loop_invariant_base.1'},
          {t: '     - Status: SUCCESS'},
          {t: 'Check 14: simple_loop_with_loop_contracts.loop_invariant_step.1'},
          {t: '     - Status: SUCCESS'},
          {t: 'Check 17: simple_loop_with_loop_contracts.assertion.2'},
          {t: '     - Status: SUCCESS'},
          {t: '     - Description: "assertion failed: x == 1"'},
          {t: '…'},
          {t: ' ** 0 of 56 failed'},
        ]} />
        {S.on('3.52s') ? (
          <Revolve x={1390} y={360} r={250} o={S.ease('3.52s', 16)} mark={S.ease('6.08s', 16)} pen={S.sp('6.08s', 10)} />
        ) : null}
        <Illus x={1660} y={560} at="3.52s" />
        <CBMC x={1080} y={640} s={0.72} at="s1" d={20} busy={['11.04s', 's2']} />
        <Stamp x={1300} y={660} ok at="s2" s={30} />
        <In at="15.36s" x={1300} y={170} from="fade"><T s={28} w={700} c={C.dim}>no turns: it never moves</T></In>
        <TimeChip x={1300} y={770} t="a few hundredths of a second" at="17.12s" s={28} />
      </div>
      <Slip x={1010} y={836} w={810} at="19.76s" out="25.20s" s={26}>
        <div style={{fontFamily: FONT, fontWeight: 500, whiteSpace: 'nowrap', lineHeight: 1.5}}>
          the part of {' '}<span style={{fontFamily: MONO, fontWeight: 700, color: '#2456a8'}}>{'while x > 1 { … }'}</span><br />
          will be played by <span style={{fontFamily: MONO, fontWeight: 700, color: '#6a4bc4'}}>#[kani::loop_invariant(x {'>='} 1)]</span>
        </div>
      </Slip>
      {S.on('25.20s', 6) ? (
        <div style={{position: 'absolute', left: 360, top: 360, width: 1200, textAlign: 'center', opacity: Math.min(1, title * 1.5), transform: `scale(${0.88 + 0.12 * title})`}}>
          <T s={150} w={800} center lh={1}>Stand-Ins</T>
          <In at="27.28s" x={0} y={30} w={1200} from="fade" style={{position: 'relative'}}><T s={44} w={600} c={C.dim} center>for functions, and for loops</T></In>
        </div>
      ) : null}
    </>
  );
};
void rs;
