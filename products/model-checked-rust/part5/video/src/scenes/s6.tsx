// Section 6, quantifiers: S6-1 (a lighting desk of ten faders), S6-2 (candidates evaporating to a witness),
// S6-3 (arrays as seating rakes), S6-4 (a range whose end won't stay still; a fixed slot).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, rnd} from '../kit';
import {CodeCard, CBMC, Stamp, Mark, Padlock} from '../kani';
import {Illus} from '../fx';
import {ZChip, ZTag, Out, Cap, Lbl, mix, bell, cl01} from '../motifs';
type K = string | number;

/** The lighting desk: n faders with levels (0..12), a scan line at position scan (0..n, or -1), states per fader. */
export const FaderDesk: React.FC<{x: number; y: number; n?: number; levels: number[]; scan?: number; ok?: boolean[]; bad?: number; pick?: number; s?: number; labels?: boolean}> = ({x, y, n = 10, levels, scan = -1, ok = [], bad = -1, pick = -1, s = 1, labels = true}) => {
  const P = 120 * s, TH = 240 * s;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: n * P + 40 * s, height: TH + 110 * s}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16 * s, background: 'linear-gradient(180deg, #2a2e37, #1f222a)', border: `3px solid ${C.line}`}} />
      {Array.from({length: n}, (_, i) => {
        const cx = 20 * s + i * P + P / 2;
        const lv = levels[i] ?? 10;
        const ky = 20 * s + TH - (lv / 12) * TH;
        const col = i === bad ? C.red : ok[i] ? C.green : i === pick ? C.gold : C.slate;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: cx - 3 * s, top: 20 * s, width: 6 * s, height: TH, borderRadius: 3, background: '#0b0c10'}} />
            {[0, 2, 4, 6, 8, 10, 12].map(t => <div key={t} style={{position: 'absolute', left: cx + 12 * s, top: 20 * s + TH - (t / 12) * TH, width: 10 * s, height: 2, background: t === 10 ? C.dim : C.line}} />)}
            <div style={{position: 'absolute', left: cx - 30 * s, top: ky - 14 * s, width: 60 * s, height: 28 * s, borderRadius: 6 * s, background: col === C.slate ? '#c9ced8' : col, boxShadow: `0 4px 10px rgba(0,0,0,0.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 18 * s, fontWeight: 800, color: C.bg}}>{lv}</div>
            {labels ? <div style={{position: 'absolute', left: cx - 50 * s, width: 100 * s, top: TH + 34 * s, textAlign: 'center', fontFamily: MONO, fontSize: 24 * s, fontWeight: 700, color: i === bad ? C.red : C.text}}>v[{i}]</div> : null}
            {ok[i] ? <div style={{position: 'absolute', left: cx - 14 * s, top: TH + 66 * s, fontFamily: FONT, fontSize: 26 * s, fontWeight: 800, color: C.green}}>✓</div> : null}
          </React.Fragment>
        );
      })}
      {scan >= 0 ? <div style={{position: 'absolute', left: 20 * s + Math.min(n, scan) * P, top: 6 * s, width: 4 * s, height: TH + 30 * s, background: C.violet, boxShadow: `0 0 16px ${C.violet}`}} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------- S6-1 · forall!
export const F24: React.FC = () => {
  const S = useS();
  const DX = 340, DY = 470;
  const up7 = S.ease('20.96s', 14);
  const levels = Array.from({length: 10}, (_, i) => (i === 7 ? 10 + up7 : 10));
  const scan1 = S.on('16.00s') && !S.on('20.24s') ? Math.min(10, (S.f - S.at('16.00s')) / 4) : -1;
  const scan2 = S.on('22.88s') ? Math.min(7.5, (S.f - S.at('22.88s')) / 3) : -1;
  const ok = levels.map((_, i) => (scan1 >= 0 && scan1 > i + 0.5) || (scan2 >= 0 && i < 7));
  const bracket = S.ease('28.16s', 16), span = S.ease('31.92s', 16);
  return (
    <>
      <CodeCard x={100} y={150} w={1050} s={28} gut lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn test_forall() {', m: 'h'}, {t: '    let v : [u8;10] = [10; 10];', m: 'h'}, {t: '    assert!(kani::forall!(|i in (0,10)| v[i] == 10) );', m: 'k'}, {t: '}', m: 'h'},
      ]} hl={[{at: '4.64s', a: 4, b: 4, c: C.violet}]} />
      {S.on('4.64s') ? (
        <div style={{position: 'absolute', left: 120, top: 395, fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.dim, whiteSpace: 'pre', opacity: S.lin('4.64s', 10)}}>
          kani::forall!(<span style={{color: C.violet, opacity: S.lin('5.92s', 8)}}>|i </span><span style={{color: C.violet, opacity: S.lin('6.80s', 8)}}>in (0,10)| </span><span style={{color: C.violet, opacity: S.lin('7.68s', 8)}}>v[i] == 10</span>)
          <span style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginLeft: 20}}>
            <span style={{opacity: S.lin('5.92s', 8)}}>variable · </span><span style={{opacity: S.lin('6.80s', 8)}}>range · </span><span style={{opacity: S.lin('7.68s', 8)}}>condition</span>
          </span>
        </div>
      ) : null}
      {S.on('10.40s') ? <div style={{opacity: S.lin('10.40s', 12)}}><FaderDesk x={DX} y={DY} levels={levels} scan={scan2 >= 0 ? scan2 : scan1} ok={ok} bad={S.on('22.88s', 22) ? 7 : -1} pick={S.on('20.24s') ? 7 : -1} /></div> : null}
      <Illus x={1660} y={430} at="10.40s" />
      <Lbl x={DX + 1260} y={DY + 40} at="20.96s" s={30} c={C.gold}>v[7] = 11</Lbl>
      <Stamp x={1200} y={170} ok at="17.76s" s={28} out="22.88s" />
      <Stamp x={1200} y={170} ok={false} at="22.88s" d={22} s={28} />
      {/* the range: closed at 0, open at 10 */}
      {S.on('28.16s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
          <path d={`M ${DX + 22} ${DY + 380} v 22 H ${DX + 22 + (span > 0 ? 1200 : 400 + 800 * bracket) }`} fill="none" stroke={C.violet} strokeWidth={5} opacity={bracket} />
          <circle cx={DX + 22} cy={DY + 380} r={9} fill={C.violet} opacity={bracket} />
          <circle cx={DX + 22 + 1200} cy={DY + 402} r={10} fill={C.bg} stroke={C.violet} strokeWidth={4} opacity={span} />
          <text x={DX + 22} y={DY + 450} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.violet} opacity={bracket}>0</text>
          <text x={DX + 1222} y={DY + 450} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.violet} opacity={span}>10 (left out)</text>
        </svg>
      ) : null}
      <Lbl x={DX + 420} y={DY + 422} at="31.92s" s={26} c={C.violet}>(0, 10): all ten slots</Lbl>
      <In at="25.44s" x={1200} y={270} from="pop"><span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet, border: `2px solid ${C.violet}`, borderRadius: 10, padding: '4px 14px'}}>i: usize</span></In>
      <ZTag x={1460} y={266} t="-Z quantifiers" at="35.52s" s={26} />
      {S.on('22.88s', 22) ? <Out x={100} y={944} w={1720} s={22} at="22.88s" d={22} out="25.44s" rows={[{t: '     - Description: "assertion failed: kani::forall!(|i in (0,10)| v[i] == 10)"', c: C.red}]} /> : null}
    </>
  );
};
const ZChipAt = ZChip;

// ---------------------------------------------------------------- S6-2 · exists!
export const F25: React.FC = () => {
  const S = useS();
  const vals = [1, 2, 3, 4, 5];
  const toRight = S.ease('s3', 24);
  const SX = mix(620, 1100, toRight), SY = 560, P = 130;
  const evap = S.ease('10.80s', 16);
  const settle = S.ease('11.68s', 14);
  const glow = S.on('24.96s') ? bell(S.lin('24.96s', 30)) : 0;
  return (
    <>
      <CodeCard x={100} y={150} w={1150} s={28} gut lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn test_exists() {', m: 'h'}, {t: '    let v : [u8;5] = [1, 2, 3, 4, 5];', m: 'h'}, {t: '    assert!(kani::exists!(|i in (0,v.len())| v[i] == 3));', m: 'k'}, {t: '}', m: 'h'},
      ]} marks={[{at: '5.76s', line: 4, a: 45, b: 54, c: C.violet}, {at: '6.88s', line: 4, a: 29, b: 41, c: C.violet}]} />
      {/* the five slots, and one candidate i over every slot at once */}
      {vals.map((v, k) => (
        <div key={k} style={{position: 'absolute', left: SX + k * P, top: SY, width: 110, height: 110, borderRadius: 12, border: `3px solid ${k === 2 && S.on('13.44s') ? C.green : C.blue}`, background: k === 2 && S.on('13.44s') ? rgba(C.green, 0.25) : rgba(C.blue, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.text}}>
          {v}
          <div style={{position: 'absolute', bottom: -38, fontFamily: MONO, fontSize: 24, color: C.dim}}>v[{k}]</div>
        </div>
      ))}
      {S.on('9.12s') ? vals.map((_, k) => {
        const gone = k === 2 ? 0 : evap;
        const o = S.lin('9.12s', 10) * (1 - gone) * (k === 2 ? 1 : 0.6);
        const yy = SY - 90 - (k === 2 ? 0 : 30 * gone) + (k === 2 ? 30 * settle : 0);
        return o > 0.01 ? <div key={k} style={{position: 'absolute', left: SX + k * P + 30, top: yy, opacity: o, padding: '4px 14px', borderRadius: 999, background: rgba(C.violet, k === 2 && settle > 0 ? 0.6 : 0.25), border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, boxShadow: glow ? `0 0 ${30 * glow}px ${C.violet}` : undefined}}>i</div> : null;
      }) : null}
      <Lbl x={SX + 2 * P - 10} y={SY - 140} at="11.68s" s={28} c={C.violet}>witness</Lbl>
      <Illus x={1660} y={110} at="9.12s" />
      <Stamp x={1300} y={170} ok at="15.04s" s={28} />
      <Out x={1300} y={250} w={500} s={22} at="15.04s" rows={[{t: ' ** 0 of 9 failed'}]} />
      {S.on('17.60s') ? (
        <div style={{position: 'absolute', left: 1300, top: 350, opacity: S.lin('17.60s', 10), display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet}}>v.len()</span>
          <span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>→</span>
          <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: S.lin('20.24s', 8)}}>5</span>
          {S.on('20.24s') ? <div style={{position: 'relative', width: 34, height: 40}}><Padlock x={0} y={0} s={34} c={C.slate} /></div> : null}
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.slate, opacity: S.lin('20.24s', 8)}}>fixed</span>
        </div>
      ) : null}
      {/* the fader desk returns small: every slot, against one witness */}
      {S.on('s3') ? (
        <div style={{opacity: S.lin('s3', 14)}}>
          <FaderDesk x={150} y={540} n={5} s={0.62} levels={[1, 2, 3, 4, 5].map(v => v * 2)} labels={false} scan={S.on('22.72s') ? Math.min(5, (S.f - S.at('22.72s')) / 5) : -1} ok={[0, 1, 2, 3, 4].map(i => S.on('22.72s', i * 5 + 5))} />
        </div>
      ) : null}
      <Cap at="27.60s" x={100} w={600} y={820} s={36} c={C.violet}>forall!: for every i</Cap>
      <Cap at="27.60s" x={1000} w={760} y={820} s={36} c={C.violet}>exists!: for some i</Cap>
    </>
  );
};
void ZChipAt;

// ---------------------------------------------------------------- S6-3 · Describing inputs
const profile = (k: number, t: number, sorted: boolean) => {
  const b = Array.from({length: 8}, (_, i) => Math.floor(rnd(`p${k}-${i}-${t}`) * 256));
  return sorted ? b.sort((a, c) => a - c) : b;
};
export const F26: React.FC = () => {
  const S = useS();
  const SORTED = new Set([2, 9, 13, 20, 22]);
  const frozen = S.on('11.00s');
  const t = frozen ? 0 : Math.floor(S.f / 4);
  const drop = S.ease('19.44s', 20);
  const walkK = 0;
  const walk = S.on('13.84s') ? Math.min(7, (S.f - S.at('13.84s')) / 14) : -1;
  const GX = 140, GY = 510, PW = 200, PH = 140;
  return (
    <>
      <CodeCard x={100} y={150} w={1250} s={26} at="6.08s" gut lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn sorted_pairs() {', m: 'h'}, {t: '    let a: [u8; 8] = kani::any();', m: 'k'}, {t: '    kani::assume(kani::forall!(|i in (0, 7)| a[i] <= a[i + 1]));', m: 'h'}, {t: '    assert!(a[0] <= a[7]);', m: 'h'}, {t: '}', m: 'h'},
      ]} hl={[{at: '8.08s', a: 3, b: 3, c: C.violet, until: '12.56s'}, {at: '12.56s', a: 4, b: 4, c: C.gold, until: '22.20s'}, {at: '22.20s', a: 5, b: 5, c: C.teal}]} />
      <Mark x={1380} y={340} s={50} kind="ok" at="24.64s" />
      <Out x={1460} y={340} w={360} s={22} at="24.64s" rows={[{t: ' ** 0 of 23 failed'}]} />
      {S.on('8.08s') ? Array.from({length: 24}, (_, k) => {
        const sorted = SORTED.has(k) && frozen;
        const b = sorted ? profile(k, 0, true) : profile(k, t, false);
        const isUns = !SORTED.has(k);
        const gone = isUns ? drop : 0;
        const o = S.lin('8.08s', 10, k) * (1 - gone);
        if (o <= 0.01) return null;
        const px = GX + (k % 8) * (PW + 10), py = GY + Math.floor(k / 8) * (PH + 20) + 200 * gone * gone;
        return (
          <div key={k} style={{position: 'absolute', left: px, top: py, width: PW, height: PH, opacity: o, borderRadius: 10, border: sorted ? `3px solid ${C.violet}` : `2px solid ${rgba(C.violet, 0.25)}`, background: rgba(C.violet, 0.06), boxSizing: 'border-box'}}>
            {b.map((v, i) => {
              const first = S.on('22.20s') && i === 0, last = S.on('23.36s') && i === 7;
              const cmp = k === walkK && walk >= 0 && Math.floor(walk) === i;
              const col = first || last ? C.gold : cmp || (k === walkK && walk >= 0 && Math.floor(walk) + 1 === i) ? C.gold : C.violet;
              return <div key={i} style={{position: 'absolute', left: 10 + i * 23, bottom: 8, width: 18, height: 6 + (v / 255) * (PH - 26), borderRadius: 3, background: rgba(col, first || last || cmp ? 1 : 0.7)}} />;
            })}
          </div>
        );
      }) : null}
      {walk >= 0 && drop < 1 ? (() => {
        const b = profile(walkK, 0, false);
        const i = Math.floor(walk), bad = b[i] > b[i + 1];
        return <div style={{position: 'absolute', left: GX + 10 + i * 23 - 6, top: GY - 44, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: bad ? C.red : C.gold, whiteSpace: 'nowrap', opacity: 1 - drop}}>a[{i}] {bad ? '>' : '<='} a[{i + 1}]</div>;
      })() : null}
      <Lbl x={GX} y={GY - 80} at="11.00s" out="13.84s" s={26} c={C.violet}>a few rise steadily, like a raked auditorium; most zig-zag</Lbl>
      <Lbl x={GX + 500} y={GY - 80} at="21.04s" s={28} c={C.violet}>only the rakes get through</Lbl>
      <Illus x={1660} y={984} at="8.08s" />
      <Lbl x={1460} y={414} at="26.72s" s={36} c={C.text} it>one line says sorted</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S6-4 · Bounds must be fixed
export const F27: React.FC = () => {
  const S = useS();
  const BX = 160, BY = 520, U = 60;
  const locked = S.on('33.60s');
  const wob = locked ? 10 : 5 + 5 * Math.sin((S.f - S.at('5.20s')) / 9);
  const nEnd = S.on('5.20s') ? (locked ? mix(5 + 5 * Math.sin((S.at('33.60s') - S.at('5.20s')) / 9), 10, S.ease('33.60s', 14)) : wob) : 10;
  const push = S.on('11.92s') && !S.on('14.08s') ? S.ease('11.92s', 20) : S.on('14.08s') && !locked ? 1 - S.sp('14.08s', 0, {damping: 9}) : 0;
  const slide = locked ? S.ease('33.60s', 30, 14) : 0;
  const kk = Math.max(push * 0.8, slide);
  const scale = 1 - 0.55 * Math.max(push, slide);
  const MX = 1380, MY = 230;
  return (
    <>
      <CodeCard x={100} y={150} w={1150} s={26} gut lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn symbolic_bound() {', m: 'h'}, {t: '    let v: [u8; 10] = [10; 10];', m: 'h'}, {t: '    let n: usize = kani::any_where(|n| *n <= 10);', m: 'k'}, {t: '    assert!(kani::forall!(|i in (0, n)| v[i] == 10));', m: 'k'}, {t: '}', m: 'h'},
      ]} marks={[{at: '2.24s', line: 5, a: 30, b: 36, c: C.violet}]} />
      {/* the range as a bracket whose end won't stay still */}
      {S.on('2.24s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('2.24s', 10) * (S.on('18.80s') && !S.on('33.60s') ? 0.35 : 1), transform: `translate(${1180 * kk}px, ${-350 * kk}px) scale(${scale})`, transformOrigin: `${BX}px ${BY}px`}}>
          {S.on('7.76s') ? Array.from({length: 11}, (_, k) => <div key={k} style={{position: 'absolute', left: BX + k * U - 1, top: BY + 46, width: 2, height: 14, background: k === 10 ? C.dim : C.line, opacity: S.lin('7.76s', 10)}} />) : null}
          {S.on('7.76s') ? <div style={{position: 'absolute', left: BX + 10 * U - 14, top: BY + 64, fontFamily: MONO, fontSize: 24, color: C.dim, opacity: S.lin('7.76s', 10)}}>10</div> : null}
          <div style={{position: 'absolute', left: BX, top: BY, width: nEnd * U, height: 40, borderLeft: `9px solid ${C.violet}`, borderTop: `9px solid ${C.violet}`, borderRight: `9px solid ${locked ? C.violet : 'transparent'}`, borderRadius: '8px 8px 0 0', boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: BX - 16, top: BY - 46, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet}}>0</div>
          <div style={{position: 'absolute', left: BX + nEnd * U - 26, top: BY - 54, padding: '2px 12px', borderRadius: 999, background: locked ? C.violet : rgba(C.violet, 0.3), border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: locked ? C.bg : C.text}}>{locked && S.on('33.60s', 14) ? '10' : 'n'}</div>
        </div>
      ) : null}
      <Illus x={1660} y={110} at="2.24s" />
      {/* the checker with its SAT box; its intake is a slot cut to a fixed width */}
      <CBMC x={MX} y={MY} s={1.1} at="9.20s" sat="SAT" />
      {S.on('10.40s') ? (
        <div style={{position: 'absolute', left: MX - 60, top: MY - 70, opacity: S.lin('10.40s', 10)}}>
          <div style={{width: 300, height: 40, borderLeft: `8px solid ${C.slate}`, borderRight: `8px solid ${C.slate}`, borderBottom: `8px solid ${C.slate}`, boxSizing: 'border-box'}} />
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginTop: 4}}>a slot of fixed width</div>
        </div>
      ) : null}
      <Lbl x={MX - 60} y={MY + 320} at="14.08s" out="s2" s={26} c={C.dim}>bounds must be constants</Lbl>
      {S.on('17.20s') ? (
        <div style={{position: 'absolute', left: 820, top: 500, opacity: S.lin('17.20s', 10) * (1 - S.lin('18.80s', 10)), fontFamily: MONO, fontSize: 26, color: C.dim, border: `2px dashed ${C.dim}`, borderRadius: 10, padding: '6px 14px', textDecoration: S.on('17.20s', 14) ? 'line-through' : undefined}}>
          quantifier dropped, quietly <span style={{fontFamily: FONT, fontWeight: 700, color: C.red, textDecoration: 'none'}}>: not this</span>
        </div>
      ) : null}
      <Out x={100} y={630} w={1250} s={22} at="18.80s" border={rgba(C.red, 0.5)} rows={[
        {t: 'Check 1: symbolic_bound.assertion.1'},
        {t: '     - Status: FAILURE'},
        {t: '     - Description: "assertion failed: kani::forall!(|i in (0, n)| v[i] == 10)"'},
        {t: '…'},
        {t: 'error: the solver backend does not support quantifiers with non-constant bounds and ignored', at: '20.40s', c: C.red},
        {t: '1 quantifier expression(s), replacing them with unconstrained values.', at: '20.40s', c: C.red},
        {t: '…', at: '28.08s'},
        {t: 'Use an SMT solver backend that supports quantifiers, e.g. `#[kani::solver(z3)]`.', at: '28.08s', c: C.text, hl: '28.08s'},
        {t: 'VERIFICATION:- FAILED', c: C.red},
      ]} out="33.60s" />
      <Lbl x={100} y={950} at="32.40s" out="33.60s" s={26} c={C.dim} it>named only: not run here</Lbl>
      <Lbl x={MX - 60} y={MY + 320} at="33.60s" d={30} s={28} c={C.green}>(0, 10): fixed, and it fits</Lbl>
    </>
  );
};
void T; void cl01; void Stamp;
