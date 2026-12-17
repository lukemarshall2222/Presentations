// Scenes for section 9: Stubs and contracts (S9-1, S9-2).
import React from 'react';
import {waves} from '@remotion/effects/waves';
import {C, FONT, MONO, rgba, useS, In, T, H, Svg, Chip} from '../kit';
import {CodeCard, Term, Padlock} from '../kani';
import {Fx, Illus} from '../fx';
import {Tx, Cap, lerp, clamp01, ly, lx, mo} from '../motifs';

// ---------------------------------------------------------------- S9-1 · Stubs
export const F23: React.FC = () => {
  const S = useS();
  const s = 22, CX = 100, CY = 240;
  const PX = 1200, PY = 260, PWd = 620, PH = 300; // the readout panel
  const yOf = (v: number) => PY + 30 + (PH - 60) * (1 - v / 255);
  const out = S.ease('17.1s', 18), fit = S.ease('19.1s', 16);
  const w0 = S.at('21.4s'), w1 = S.at('24.6s');
  const wavesOn = S.f >= w0 && S.f < w1;
  const wp = clamp01((S.f - w0) / (w1 - w0));
  const band = S.lin('24.6s', 14);
  const stubLine = 13;
  return (
    <>
      <H color={C.orange} at={0}>Stubs</H>
      <CodeCard x={CX} y={CY} w={640} s={s} gut lines={[
        {t: 'fn read_sensor() -> u8 {', m: 'c'}, {t: '    42 // stands for real hardware I/O', m: 'c'}, {t: '}', m: 'c'}, {t: '', m: ''},
        {t: 'fn mock_sensor() -> u8 {', m: 'k'}, {t: '    kani::any()', m: 'k'}, {t: '}', m: 'k'}, {t: '', m: ''},
        {t: 'fn scaled() -> u16 {', m: 'c'}, {t: '    read_sensor() as u16 * 4', m: 'c'}, {t: '}', m: 'c'}, {t: '', m: ''},
        {t: '#[kani::proof]', m: 'h'}, {t: '#[kani::stub(read_sensor, mock_sensor)]', m: 't'}, {t: 'fn check_scaled() {', m: 'h'}, {t: '    assert!(scaled() <= 1020);', m: 'h'}, {t: '}', m: 'h'},
      ] as any} hl={[{at: '11.4s', a: stubLine + 1, b: stubLine + 1, c: C.orange, until: '17.1s'}]} />
      {S.on('11.4s') ? <div style={{position: 'absolute', left: lx(CX, s, 40) + 4, top: ly(CY, s, stubLine) - 2, opacity: S.lin('11.4s', 8)}}><Padlock x={0} y={0} s={28} /></div> : null}
      <Svg>
        {S.on('13.9s') ? (() => {
          const x0 = lx(CX, s, 19), x1 = lx(CX, s, 32), y = ly(CY, s, stubLine) + 2;
          const p = S.ease('13.9s', 14);
          return <path d={`M${x0},${y} Q${(x0 + x1) / 2},${y - 34} ${x1},${y}`} fill="none" stroke={C.orange} strokeWidth={3.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
        })() : null}
      </Svg>
      {/* the diagram: scaled wired to a part in a socket */}
      <In at="6.0s" x={820} y={PY} w={240} h={80} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 12, background: rgba(C.blue, 0.18), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.text}}>scaled</div>
      </In>
      {S.on('6.0s') ? <div style={{position: 'absolute', left: 938, top: PY + 80, width: 4, height: 110, background: C.slate, opacity: S.lin('6.0s', 10)}} /> : null}
      <In at="6.0s" d={6} x={800} y={PY + 180} w={280} h={170} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#262a33', border: `3px solid ${C.slate}`}} />
        {[[14, 14], [248, 14], [14, 138], [248, 138]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 16, height: 16, borderRadius: 8, background: C.slate, opacity: 1 - out}} />)}
      </In>
      {S.on('6.0s') && out < 1 ? (
        <div style={{position: 'absolute', left: 830, top: PY + 214 - out * 160, width: 220, height: 100, borderRadius: 10, background: rgba(C.blue, 0.25), border: `3px solid ${C.blue}`, opacity: S.lin('6.0s', 10, 6) * (1 - out), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.text}}>read_sensor</div>
      ) : null}
      {fit > 0 ? (
        <div style={{position: 'absolute', left: 830, top: PY + 214 - (1 - fit) * 120, width: 220, height: 100, borderRadius: 10, background: rgba(C.violet, 0.3), border: `3px solid ${C.violet}`, opacity: fit, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.text}}>mock_sensor</div>
      ) : null}
      <Tx at="6.0s" d={8} x={800} y={PY + 360} s={24} c={C.dim}>a part in a socket</Tx>
      <Tx at="19.1s" x={800} y={PY + 396} s={24} c={C.violet} wt={700}>a test fixture: any byte</Tx>
      <Illus at="6.0s" x={1640} y={PY - 44} />
      {/* the readout panel */}
      <In at="9.4s" x={PX} y={PY} w={PWd} h={PH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#0b0c10', border: `3px solid ${C.slate}`}} />
        {[0, 255].map(v => <div key={v} style={{position: 'absolute', left: 10, top: yOf(v) - PY - 14, fontFamily: MONO, fontSize: 22, color: C.dim}}>{v}</div>)}
      </In>
      {S.on('19.1s') && (wavesOn || band > 0) ? null : null}
      {wavesOn ? (
        <Fx x={PX + 60} y={yOf(255)} w={PWd - 80} h={yOf(0) - yOf(255)} effects={[waves({colors: ['#b39dff', '#6a58a8', '#d9ccff'], thickness: 14, gap: 4, amplitude: 26 * (1 - wp), wavelength: 180, phase: ((S.f - w0) * 9) % 360, offset: (S.f - w0) * 3, maskToSourceAlpha: true})]}>
          <div style={{width: '100%', height: '100%', background: '#1a1626'}} />
        </Fx>
      ) : null}
      {band > 0 ? <div style={{position: 'absolute', left: PX + 60, top: yOf(255), width: PWd - 80, height: yOf(0) - yOf(255), background: rgba(C.violet, 0.55), opacity: band}} /> : null}
      {S.on('9.4s') ? <div style={{position: 'absolute', left: PX + 60, top: yOf(42) - (S.on('26.0s') ? 1 : 2), width: (PWd - 80) * S.ease('9.4s', 16), height: S.on('26.0s') ? 2 : 4, background: S.on('26.0s') ? C.text : C.blue, opacity: S.on('21.4s') && !S.on('26.0s') ? 0 : 1}} /> : null}
      <Tx at="9.4s" out="21.4s" x={PX + PWd - 80} y={yOf(42) - 40} s={26} mono wt={800} c={C.blue}>42</Tx>
      <Tx at="26.0s" x={PX + PWd - 80} y={yOf(42) - 40} s={26} mono wt={800} c={C.text}>42</Tx>
      <Tx at="21.4s" x={PX} y={PY + PH + 16} s={26} c={C.violet} wt={700}>every reading the hardware could give</Tx>
      <Tx at="26.0s" d={4} x={PX} y={PY + PH + 56} s={26} c={C.dim} wt={600}>not just 42</Tx>
      <Cap at="28.0s" x={800} y={PY + 460} w={1020} c={C.orange} s={28}>for code Kani can't or shouldn't look into</Cap>
      {/* experimental: two runs */}
      <Term x={100} y={830} w={1260} s={22} at="s3" rows={[
        {t: 'kani 20_stub.rs', cmd: true}, {t: 'error: Using the stub attribute requires activating the unstable `stubbing` feature', c: C.red, at: '34.0s'},
      ]} />
      <Term x={1390} y={830} w={460} s={22} at="36.0s" rows={[
        {t: 'kani -Z stubbing 20_stub.rs', cmd: true}, {t: 'VERIFICATION:- SUCCESSFUL', c: C.green, at: '37.1s'},
      ]} />
      {S.on('36.0s') ? <div style={{position: 'absolute', left: 1790, top: 790}}><Padlock x={0} y={0} s={34} open={S.ease('36.0s', 12, 8)} /></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S9-2 · Contract attributes
export const F24: React.FC = () => {
  const S = useS();
  const FX = 140, FY = 300, FW = 300, FHh = 230;
  const PX = FX + FW, PW = 460;
  const away = S.ease('16.7s', 20);
  const sq = S.ease('11.1s', 16) * (1 - S.lin('s2', 10));
  const Rivet: React.FC<{x: number; y: number; k: string; d: number}> = ({x, y, k, d}) => S.on(k, d) ? <div style={{position: 'absolute', left: x - 8, top: y - 8, width: 16, height: 16, borderRadius: 8, background: '#d9ccff', border: `2px solid #4b3f68`, transform: `scale(${S.sp(k, d)})`}} /> : null;
  const eng = (t: string, k: string, i: number, x: number, y: number) => S.on(k) ? (
    <div key={t} style={{position: 'absolute', left: x, top: y + i * 44, fontFamily: MONO, fontSize: 27, fontWeight: 800, color: '#2a1f45', opacity: S.lin(k, 8), whiteSpace: 'nowrap'}}>{t}</div>
  ) : null;
  const lock = S.lin('30.8s', 10);
  return (
    <>
      <H color={C.violet} at={0}>Contract attributes</H>
      {/* a function with a spec plate riveted to it */}
      <In at="3.8s" x={FX - away * 120} y={FY} w={FW} h={FHh} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 16, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, opacity: 1 - away, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>a function</div>
      </In>
      <In at="5.0s" x={PX} y={FY} w={PW} h={FHh} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 12, background: 'linear-gradient(160deg, #cbbcff, #a08ae6)', border: `3px solid ${C.violet}`}} />
      </In>
      <Rivet x={PX + 18} y={FY + 18} k="5.0s" d={2} /><Rivet x={PX + PW - 18} y={FY + 18} k="5.0s" d={8} />
      <Rivet x={PX + PW - 18} y={FY + FHh - 18} k="5.0s" d={14} /><Rivet x={PX + 18} y={FY + FHh - 18} k="5.0s" d={20} />
      {S.on('7.0s') ? <div style={{position: 'absolute', left: PX + PW - 64, top: FY + 30, fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.gold, textShadow: '0 1px 0 #6b4f10', opacity: S.lin('7.0s', 8)}}>✓</div> : null}
      <Tx at="7.0s" x={PX + PW - 30} y={FY - 46} s={24} c={C.gold} wt={700}>checked once</Tx>
      <Tx at="5.0s" x={PX} y={FY - 46} s={24} c={C.violet} wt={700}>what it promises</Tx>
      <Illus at="5.0s" x={FX} y={FY - 46} />
      {eng('#[kani::requires]', '18.6s', 0, PX + 28, FY + 34)}
      {eng('#[kani::ensures]', '19.5s', 1, PX + 28, FY + 34)}
      {eng('#[kani::modifies]', '20.3s', 2, PX + 28, FY + 34)}
      {eng('#[kani::recursion]', '21.3s', 3, PX + 28, FY + 34)}
      {/* the try square */}
      {sq > 0 ? <Svg><path d={`M${FX - 16},${FY - 10} V${FY + FHh + 16} H${PX + PW + 10}`} fill="none" stroke={C.slate} strokeWidth={14} opacity={sq} strokeLinejoin="miter" /></Svg> : null}
      <Tx at="16.7s" d={10} x={FX - 40} y={FY + FHh + 30} s={26} c={C.violet} wt={700}>the checked contract stands in for the function</Tx>
      {/* the harness and its tags */}
      <In at="s1" x={1060} y={260} w={760} h={84} from="right">
        <div style={{width: '100%', height: '100%', borderRadius: 14, background: rgba(C.teal, 0.14), border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', paddingLeft: 24, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>a harness</div>
      </In>
      {[{k: '9.2s', t: '#[kani::proof_for_contract(…)]', y: 380}, {k: '13.3s', t: '#[kani::stub_verified(…)]', y: 470}].map(g => S.on(g.k) ? (
        <div key={g.k} style={{position: 'absolute', left: 1100, top: g.y - (1 - S.ease(g.k, 12)) * 30, opacity: S.lin(g.k, 8)}}><Chip color={C.teal} mono size={26}>{g.t}</Chip></div>
      ) : null)}
      <In at="33.6s" d={6} x={1590} y={476}><Chip color={C.orange} mono size={22}>-Z stubbing</Chip></In>
      {/* the loop ring and its smaller plate */}
      <In at="s4" x={FX} y={650} w={200} h={200} from="fade">
        <svg width={200} height={200}><circle cx={100} cy={100} r={74} fill="none" stroke={C.blue} strokeWidth={14} strokeDasharray="380 85" /><polygon points="148,32 178,40 160,66" fill={C.blue} /></svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text}}>a loop</div>
      </In>
      <In at="s4" d={4} x={FX + 230} y={660} w={520} h={180} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 12, background: 'linear-gradient(160deg, #cbbcff, #a08ae6)', border: `3px solid ${C.violet}`}} />
      </In>
      {eng('#[kani::loop_invariant]', '25.0s', 0, FX + 256, 690)}
      {eng('#[kani::loop_modifies]', '26.2s', 1, FX + 256, 690)}
      {eng('#[kani::loop_decreases]', '27.5s', 2, FX + 256, 690)}
      <In at="27.5s" d={6} x={FX + 770} y={768}><Chip color={C.orange} size={24}>not reliable in Kani 0.68</Chip></In>
      {/* experimental: padlocks and flags */}
      {lock > 0 ? <>
        <div style={{position: 'absolute', left: PX + PW + 14, top: FY + FHh - 56, opacity: lock}}><Padlock x={0} y={0} s={40} /></div>
        <div style={{position: 'absolute', left: FX + 730, top: 640, opacity: lock}}><Padlock x={0} y={0} s={40} /></div>
      </> : null}
      <In at="33.6s" x={PX} y={FY + FHh + 80}><Chip color={C.orange} mono size={24}>-Z function-contracts</Chip></In>
      <In at="33.6s" d={4} x={FX + 230} y={860}><Chip color={C.orange} mono size={24}>-Z loop-contracts</Chip></In>
      <Cap at="30.8s" x={1060} y={640} w={760} c={C.orange}>all experimental, each with its own {mo('-Z', C.orange)} flag</Cap>
    </>
  );
};
void T; void lerp;
