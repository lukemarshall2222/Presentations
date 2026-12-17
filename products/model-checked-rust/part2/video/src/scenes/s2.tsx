// Scenes for section 2: Reading the answer (S2-1, S2-2, S2-3)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Chip} from '../kit';
import {CodeCard, Term, Stamp, Padlock, paintRust} from '../kani';
import {Illus} from '../fx';
import {EST, TrailMap, trailPt, MapStrip, Pin, Cap, HAZ, HazSym, txt, lerp, clamp01, mo, interpolateColor} from '../motifs';

// ---------------------------------------------------------------- S2-1 · Anatomy of a result
const ROW = 44; // readout row height at 26 px
export const F04: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 250, RW = 1020;
  const mono = (c: string = '#c9ced8'): React.CSSProperties => ({...txt(26, 500, c, true), whiteSpace: 'pre', lineHeight: `${ROW}px`});
  const rule = S.ease('3.44s', 14);
  const split = S.ease('12.24s', 14);
  // code panel (file lines 5..25), right
  const PX = 1150, PY = 250, PS = 20, PLH = 30;
  const lit = S.lin('20.80s', 12);
  const tab = S.lin('21.72s', 8);
  const band = S.ease('22.36s', 14);
  const hair = S.ease('22.88s', 14);
  const cross = S.on('s2') ? 0 : S.lin('22.88s', 8, 10);
  const cross2 = S.on('28.40s') ? S.lin('28.40s', 10) : 0;
  const bandO = S.on('s2') ? cross2 : band;
  const row14 = PY + 50 + 12 + 9 * PLH; // file line 14 = index 9
  const col13 = PX + 64 + 12 * PS * 0.6; // column 13 (1-based)
  const at = (k: string) => ({opacity: S.lin(k, 8)});
  return (
    <>
      <H color={C.slate}>Anatomy of a result</H>
      {/* the readout, full height */}
      <In at={0} x={RX} y={RY} w={RW} h={650}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 336, height: 2, background: C.dim, transformOrigin: 'left', transform: `scaleX(${rule})`}} />
        {rule > 0 ? <>
          <div style={{position: 'absolute', right: 20, top: 14, ...txt(24, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase', opacity: rule}}>results</div>
          <div style={{position: 'absolute', right: 20, top: 350, ...txt(24, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase', opacity: rule}}>summary</div>
        </> : null}
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: 24, top: 70, ...at('s1')}}>
            <div style={mono(C.text)}>Check 1: <span style={{display: 'inline-block', transform: `translateY(${-split * 10}px)`}}>
              <span style={{display: 'inline-block', padding: '0 4px', borderRadius: 6, background: rgba(C.blue, 0.25 * S.lin('13.36s', 8)), color: S.on('13.36s') ? C.blue : C.text}}>estimate_size</span>
              <span style={{display: 'inline-block', marginLeft: split * 18}}>.</span>
              <span style={{display: 'inline-block', marginLeft: split * 18, padding: '0 4px', borderRadius: 6, background: rgba(C.amber, 0.25 * S.lin('14.16s', 8)), color: S.on('14.16s') ? C.amber : C.text}}>assertion.1</span>
            </span></div>
            <div style={{height: 34}} />
            <div style={mono(S.on('15.52s') ? M.bad : '#c9ced8')}>{'         - Status: FAILURE'}</div>
            <div style={mono()}>{'         - Description: '}<span style={{borderBottom: S.on('17.60s') ? `3px solid ${C.amber}` : 'none'}}>"Oh no, a failing corner case!"</span></div>
            <div style={mono()}>{'         - Location: '}<span style={{color: S.on('20.80s') ? C.gold : '#c9ced8', fontWeight: S.on('20.80s') ? 700 : 500}}>src/lib.rs:14:13</span>{' in function estimate_size'}</div>
          </div>
        ) : null}
        {S.on('13.36s') ? <div style={{position: 'absolute', left: 24 + 9 * 15.6 + 4, top: 108, ...txt(24, 700, C.blue), ...at('13.36s')}}>function</div> : null}
        {S.on('14.16s') ? <div style={{position: 'absolute', left: 24 + 23 * 15.6 + 40, top: 108, ...txt(24, 700, C.amber), ...at('14.16s')}}>kind of check</div> : null}
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: 24, top: 400, ...at('s2')}}>
            <div style={mono(C.text)}>SUMMARY:</div>
            <div style={{...mono(M.bad), fontWeight: 700, display: 'inline-block', borderRadius: 8, padding: '0 8px', marginLeft: -8, background: rgba(C.red, 0.2 * S.lin('27.20s', 8))}}>{' ** 1 of 1 failed'}</div>
            {S.on('28.40s') ? <div style={{...at('28.40s')}}>
              <div style={mono()}>Failed Checks: Oh no, a failing corner case!</div>
              <div style={mono()}>{' File: "src/lib.rs", line 14, in estimate_size'}</div>
            </div> : null}
          </div>
        ) : null}
      </In>
      <Stamp x={RX + 20} y={RY + 672} ok={false} at="32.72s" s={36} rot={-2} />
      {/* the code panel, read as a map: file, row, column */}
      <In at={0} d={6} x={PX} y={PY} w={720} h={710}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, opacity: 0.45 + 0.55 * lit}} />
        <div style={{position: 'absolute', left: 14, top: 8, padding: '4px 14px', borderRadius: 8, background: tab ? rgba(C.gold, 0.25 * tab) : C.panel, border: `2px solid ${tab ? C.gold : C.line}`, ...txt(22, 700, tab ? C.gold : C.dim, true)}}>src/lib.rs</div>
        <div style={{position: 'absolute', left: 0, top: 62, opacity: 0.4 + 0.6 * lit}}>
          {EST.map((t, i) => (
            <div key={i} style={{display: 'flex', height: PLH, alignItems: 'center'}}>
              <div style={{width: 52, textAlign: 'right', paddingRight: 12, ...txt(PS, 500, i === 9 && bandO > 0 ? C.gold : rgba(C.dim, 0.7), true)}}>{i + 5}</div>
              <div style={{...txt(PS, 500, C.text, true), whiteSpace: 'pre'}}>{paintRust(t, i)}</div>
            </div>
          ))}
        </div>
      </In>
      {bandO > 0 ? <div style={{position: 'absolute', left: PX + 2, width: 716, top: lerp(PY + 62, row14, S.on('s2') ? 1 : band), height: PLH, background: rgba(C.gold, 0.16), borderTop: `2px solid ${rgba(C.gold, 0.7)}`, borderBottom: `2px solid ${rgba(C.gold, 0.7)}`, opacity: bandO}} /> : null}
      {hair > 0 && cross > 0 ? <div style={{position: 'absolute', top: PY + 56, height: 650, left: lerp(PX + 64, col13, hair), width: 2, background: C.gold, opacity: cross}} /> : null}
      {S.on('22.88s', 10) && cross > 0 ? (
        <svg style={{position: 'absolute', left: col13 - 30, top: row14 + PLH / 2 - 30, overflow: 'visible', opacity: cross}} width={60} height={60}>
          <circle cx={30} cy={30} r={18} fill="none" stroke={C.gold} strokeWidth={3} />
          {[[30, 0, 30, 10], [30, 50, 30, 60], [0, 30, 10, 30], [50, 30, 60, 30]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.gold} strokeWidth={3} />)}
        </svg>
      ) : null}
      {S.on('22.88s') && !S.on('s2') ? <div style={{position: 'absolute', left: PX + 20, top: PY + 722, ...txt(26, 700, C.gold), opacity: S.lin('22.88s', 10, 8)}}>file src/lib.rs · row 14 · column 13</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2 · Checks you didn't write
export const F05: React.FC = () => {
  const S = useS();
  const box = {x: 760, y: 290, w: 480, h: 500};
  const [ex, ey] = trailPt(box, 'ep');
  const dimO = S.on('s1') ? 0 : S.ease('6.08s', 10);
  const green = S.ease('28.68s', 20);
  const flipT = S.ease('24.88s', 18) * (1 - S.ease(S.dur - 22, 14));
  const ang = flipT * 180;
  const stake = S.sp('23.68s', 0, {damping: 12, stiffness: 160});
  const slot = S.lin('2.80s', 10);
  return (
    <>
      <H color={C.amber}>Checks you didn't write</H>
      <CodeCard x={100} y={260} w={600} s={28} gut lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn check_estimate_size() {', m: 'h'}, {t: '    let x: u32 = kani::any();', m: 'k'}, {t: '    estimate_size(x);', m: 'c'}, {t: ''}, {t: '}', m: 'h'},
      ]} />
      <div style={{position: 'absolute', left: 150, top: 260 + 16 + 4 * 40.6 + 4, width: 470, height: 34, borderRadius: 8, border: `2.5px dashed ${rgba(C.amber, 0.35 + 0.65 * slot)}`, boxShadow: slot ? `0 0 ${14 * slot}px ${rgba(C.amber, 0.4)}` : undefined}} />
      <In at="2.80s" x={130} y={560} w={600} from="fade"><div style={{...txt(32, 700, C.amber)}}>no {mo('assert!')} of its own</div></In>
      <TrailMap x={box.x} y={box.y} w={box.w} h={box.h} s={0.9} dimOthers={dimO} green={green} flag={S.on('6.08s') && !S.on('s1') ? 1 : 0} />
      {/* the hazard key, down the right edge */}
      {S.on('8.56s') ? (
        <div style={{position: 'absolute', left: 1500, top: 240, width: 350, height: 740 * S.ease('8.56s', 18), overflow: 'hidden', borderRadius: 14, border: `2.5px solid ${rgba(C.amber, 0.6)}`, background: rgba('#0b0c10', 0.6)}}>
          <div style={{position: 'absolute', left: 20, top: 14, ...txt(26, 800, C.amber), letterSpacing: 2, textTransform: 'uppercase'}}>checked by default</div>
          {HAZ.map((h, i) => {
            const k = ['13.04s', '14.40s', '15.84s', '17.20s', '18.72s', '19.84s'][i];
            if (!S.on(k)) return null;
            return (
              <div key={i} style={{position: 'absolute', left: 20, top: 80 + i * 105, display: 'flex', alignItems: 'center', gap: 18, opacity: S.lin(k, 8), transform: `translateX(${(1 - S.ease(k, 10)) * 30}px)`}}>
                <HazSym sym={h.sym} s={56} />
                <div style={{...txt(30, 700, C.text), whiteSpace: 'normal', width: 250}}>{h.t}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {/* the survey stake at the one place a hazard can occur */}
      {S.on('23.68s') ? (
        <div style={{position: 'absolute', left: ex + 56, top: ey - 112 - (1 - stake) * 60, opacity: Math.min(1, stake * 2)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 6, height: 118, background: '#d8c9a3', borderRadius: 3}} />
          <div style={{position: 'absolute', left: 6, top: 4, width: 80, height: 50, perspective: 600}}>
            <div style={{position: 'absolute', inset: 0, transformOrigin: 'center', transform: `rotateY(${ang}deg)`, transformStyle: 'preserve-3d'}}>
              <div style={{position: 'absolute', inset: 0, background: C.red, borderRadius: '0 8px 8px 0', backfaceVisibility: 'hidden'}} />
              <div style={{position: 'absolute', inset: 0, background: rgba(C.green, 0.25), border: `3px dashed ${C.green}`, borderRadius: '8px 0 0 8px', transform: 'rotateY(180deg)', backfaceVisibility: 'hidden'}} />
            </div>
          </div>
        </div>
      ) : null}
      {S.on('23.68s') ? <Svg><line x1={ex + 59} y1={ey + 8} x2={ex + 59} y2={826} stroke={rgba(C.slate, 0.8)} strokeWidth={2} strokeDasharray="5 5" opacity={S.lin('23.68s', 10)} /></Svg> : null}
      <In at="23.68s" d={4} x={760} y={828} w={700} from="fade"><div style={{display: 'flex', justifyContent: 'flex-end', gap: 12, alignItems: 'center'}}><span style={{...txt(26, 600, C.dim)}}>a check:</span><span style={{...txt(24, 700, C.text, true), background: rgba('#0b0c10', 0.9), border: `2px solid ${C.slate}`, borderRadius: 6, padding: '2px 10px'}}>estimate_size.assertion.1</span></div></In>
      {S.on('24.88s') ? <div style={{position: 'absolute', left: 760, top: 880, width: 700, textAlign: 'right', ...txt(28, 700, C.green), opacity: S.lin('24.88s', 10, 8) * (1 - S.lin(S.dur - 22, 10))}}>green side: if it had come back successful</div> : null}
      <Cap at="29.44s" y={936} x={760} w={700} s={36} c={C.green}>no {mo('u32')} can make it panic</Cap>
      <Illus x={760} y={232} at="23.68s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-3 · From failure to a test
export const F06: React.FC = () => {
  const S = useS();
  const SX0 = 100, SY0 = 260, SW0 = 780;
  const PX = SX0 + 60;
  const BX = 1180, BY = 470;
  const bytes = [255, 3, 0, 0];
  const pv = ['× 1', '× 256', '× 65,536', '× 16,777,216'];
  const keys = ['20.64s', '21.84s', '22.52s', '22.52s'];
  const known = S.on('24.40s');
  const thread = S.ease('24.40s', 18);
  const keep = S.ease('33.36s', 14);
  return (
    <>
      <H color={C.orange}>From failure to a test</H>
      <MapStrip x={SX0} y={SY0} w={SW0} h={90} cols={24} rows={2} wash={1} washA={0.4} />
      {known ? <div style={{position: 'absolute', left: PX + 46, top: SY0 - 76, width: 290, height: 48, borderRadius: 10, boxShadow: `0 0 ${30 * (1 - S.lin('24.40s', 30))}px ${C.gold}`}} /> : null}
      <Pin x={PX} y={SY0 + 45} flag={<>FAILED · <span style={{color: known ? C.text : C.dim}}>{known ? 'x = 1023' : 'x = ?'}</span></>} />
      {/* experimental: padlock chip and the command */}
      <In at="7.12s" x={960} y={240} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '8px 18px 8px 12px', borderRadius: 999, border: `2.5px solid ${C.orange}`, background: rgba(C.orange, 0.14)}}>
          <div style={{position: 'relative', width: 34, height: 40}}><Padlock x={0} y={0} s={34} /></div>
          <span style={{...txt(28, 700, C.orange, true)}}>-Z concrete-playback</span><span style={{...txt(26, 600, C.orange)}}>(experimental)</span>
        </div>
      </In>
      <Term x={960} y={320} w={880} s={22} at="11.52s" rows={[{t: 'cargo kani -Z concrete-playback --concrete-playback=inplace', cmd: true, at: '11.52s'}]} />
      {/* the generated test */}
      <div style={{opacity: 1 - 0.2 * keep, transform: `translateY(${keep * 0}px)`}}>
        <CodeCard x={100} y={460} w={1000} s={22} gut at="s1" title="src/lib.rs  (end of file)" border={S.on('33.36s') ? C.teal : C.line} lines={[
          {t: 'fn kani_concrete_playback_check_estimate_size_…() {', m: 'h', at: 's1'},
          {t: '    let concrete_vals: Vec<Vec<u8>> = vec![', m: 'h', at: 's1'},
          {t: '        // 1023', m: 'h', at: 's1'},
          {t: '        vec![255, 3, 0, 0],', m: 'h', at: 's1'},
          {t: '    ];', m: 'h', at: 's1'},
          {t: '    kani::concrete_playback_run(concrete_vals, check_estimate_size);', m: 'h', at: 's1'},
          {t: '}', m: 'h', at: 's1'},
        ]} hl={[{at: '19.76s', a: 4, b: 4, c: C.blue, until: '24.40s'}, {at: '24.40s', a: 3, b: 3, c: C.gold}]} />
      </div>
      {/* bytes weighed into a number */}
      {S.on('19.76s') ? bytes.map((b, i) => {
        const p = S.ease('19.76s', 16, i * 3);
        const x = lerp(400 + i * 70, BX + i * 168, p), y = lerp(640, BY, p);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 150, textAlign: 'center', opacity: Math.min(1, p * 2)}}>
            <div style={{margin: '0 auto', width: 110, height: 80, borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text, true)}}>{b}</div>
            {S.on(keys[i]) ? <div style={{marginTop: 12, ...txt(i === 3 ? 22 : 26, 600, C.gold, true), opacity: S.lin(keys[i], 8)}}>{pv[i]}</div> : null}
          </div>
        );
      }) : null}
      {S.on('23.52s') ? (
        <div style={{position: 'absolute', left: BX, top: BY + 150, width: 660, textAlign: 'center', opacity: S.lin('23.52s', 8)}}>
          <span style={{...txt(34, 600, C.dim, true)}}>255 + 768 = </span>
          <span style={{...txt(48, 800, C.gold, true), display: 'inline-block', transform: `translateY(${(1 - S.ease('23.52s', 12, 6)) * -20}px)`}}>1023</span>
        </div>
      ) : null}
      {thread > 0 ? (
        <Svg>
          <Arrow x1={BX + 170} y1={BY + 178} x2={1104} y2={590} at="24.40s" color={C.gold} w={4} bend={20} dur={10} />
        </Svg>
      ) : null}
      <Illus x={BX + 500} y={BY - 50} at="19.76s" />
      {/* run it */}
      <Term x={100} y={800} w={1060} s={22} at="s2" title="cargo kani playback -Z concrete-playback" rows={[
        {t: 'panicked at src/lib.rs:14:13: Oh no, a failing corner case!', c: M.bad, at: '26.56s'},
        {t: 'test result: FAILED. 2 passed; 1 failed', c: M.bad, at: '26.56s'},
      ]} />
      {S.on('33.36s') ? (
        <div style={{position: 'absolute', left: 1190, top: lerp(720, 800, keep), opacity: keep, width: 680}}>
          <div style={{...txt(26, 800, C.teal)}}>yours to keep</div>
          <div style={{marginTop: 8, padding: '8px 14px', borderRadius: 10, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.14), ...txt(22, 700, C.text, true)}}>kani_concrete_playback_check_estimate_size_…()</div>
        </div>
      ) : null}
    </>
  );
};
