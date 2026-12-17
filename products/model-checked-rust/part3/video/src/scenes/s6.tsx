// Scenes for section 6: Expecting a panic (S6-1 … S6-4).
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, FONT, MONO, rgba, useS, In, T, H, Svg, Chip, Ring} from '../kit';
import {CodeCard, Mark} from '../kani';
import {Fx, Illus} from '../fx';
import {Tx, Cap, lerp, clamp01, ly, lx, mo} from '../motifs';

const DEVICE_IMPL = [
  'impl Device {', '    fn new() -> Self {', '        Device { is_init: false }', '    }', '',
  '    fn init(&mut self) {', '        assert!(!self.is_init);', '        self.is_init = true;', '    }', '}',
];

// ---------------------------------------------------------------- S6-1 · Expecting a panic
export const F15: React.FC = () => {
  const S = useS();
  const turn = S.ease('28.2s', 30);
  const GX = 1080, GY = 640, GW = 640;
  return (
    <>
      <H color={C.teal} at={0}>Expecting a panic</H>
      <CodeCard x={100} y={240} w={700} s={24} gut at="3.6s" lines={DEVICE_IMPL.map(t => ({t, m: t ? 'c' : ''} as any))}
        marks={[{at: '7.6s', line: 7, a: 8, b: 31}]} />
      <In at="11.6s" x={880} y={ly(240, 24, 6) - 10} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{padding: '6px 16px', borderRadius: 10, border: `3px dashed ${C.red}`, fontFamily: MONO, fontSize: 28, color: C.text}}>device.init();</div>
          <span style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>(a second time)</span>
        </div>
      </In>
      <Tx at="11.6s" d={6} x={880} y={ly(240, 24, 6) + 54} s={30} c={C.red} wt={800}>must panic</Tx>
      <CodeCard x={100} y={650} w={700} s={24} gut at="s2" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: '#[kani::should_panic]', m: 'h', at: '22.2s'}, {t: 'fn cannot_init_device_twice() {', m: 'h'},
        {t: '    let mut device = Device::new();', m: 'h'}, {t: '    device.init();', m: 'h'}, {t: '    device.init();', m: 'h'}, {t: '}', m: 'h'},
      ]} hl={[{at: '17.8s', a: 5, b: 6, c: C.teal, until: '22.2s'}, {at: '22.2s', a: 2, b: 2, c: C.teal}]} />
      {/* the go / no-go gauge */}
      <In at="s3" x={GX - 60} y={GY - 140} w={GW + 120} h={280} from="fade">
        <div style={{position: 'absolute', left: 60, top: 140, width: GW, height: 0, transform: `rotate(${turn * 180}deg)`, transformOrigin: `${GW / 2}px 0px`}}>
          <div style={{position: 'absolute', left: 140, top: -26, width: GW - 280, height: 52, borderRadius: 10, background: 'linear-gradient(180deg, #8a93a5, #5a6272)', border: `3px solid ${C.slate}`}} />
          <div style={{position: 'absolute', left: 0, top: -40, width: 150, height: 80, borderRadius: 12, background: rgba(C.green, 0.3), border: `4px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.green, transform: `rotate(${-turn * 180}deg)`}}>GO</div>
          <div style={{position: 'absolute', left: GW - 150, top: -34, width: 150, height: 68, borderRadius: 12, background: rgba(C.red, 0.3), border: `4px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 900, color: C.red, transform: `rotate(${-turn * 180}deg)`}}>NO-GO</div>
        </div>
      </In>
      <Illus at="s3" x={GX + GW - 170} y={GY - 120} />
      <Tx at="28.2s" d={20} x={GX - 60} y={GY + 70} s={30} c={C.text} wt={700}>NO-GO end toward the harness:</Tx>
      <Tx at="28.2s" d={24} x={GX - 60} y={GY + 110} s={30} c={C.red} wt={700}>it passes when the code refuses</Tx>
      <In at="32.4s" x={GX - 60} y={GY + 190}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Chip color={C.slate} mono size={24}>#[test] #[should_panic]</Chip><span style={{fontFamily: FONT, fontSize: 26, color: C.dim, fontWeight: 600}}>the same idea for unit tests</span></div></In>
    </>
  );
};

// ---------------------------------------------------------------- S6-2 · Pause: a check failed
const TMX = 100, TMY = 520, TMS = 24, TML = 36;
export const F16: React.FC = () => {
  const S = useS();
  const w0 = S.at('23.9s'), w1 = w0 + 75;
  const win = S.f >= w0 && S.f <= w1;
  const k = win ? Math.sin(Math.PI * (S.f - w0) / (w1 - w0)) : 0;
  const pts: [number, number][] = [[0, 0], [0.3, clamp01(0.3 + 0.22 * k)], [0.7, clamp01(0.7 + 0.18 * k)], [1, 1]];
  const rows: {t: string; k: string; c?: string}[] = [
    {t: 'Check 1: Device::init.assertion.1', k: '2.8s'}, {t: '', k: '5.1s'},
    {t: '         - Description: "assertion failed: !self.is_init"', k: '6.3s'}, {t: '…', k: '9.4s', c: C.dim}, {t: ' ** 1 of 13 failed', k: '9.4s', c: C.red},
  ];
  const fill = S.ease('19.1s', 14);
  const statusY = TMY + 54 + 1 * TML;
  const body = (
    <>
      <H color={C.teal} at={0}>A check failed</H>
      <CodeCard x={100} y={240} w={720} s={22} gut lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: '#[kani::should_panic]', m: 'h'}, {t: 'fn cannot_init_device_twice() {', m: 'h'},
        {t: '    let mut device = Device::new();', m: 'h'}, {t: '    device.init();', m: 'h'}, {t: '    device.init();', m: 'h'}, {t: '}', m: 'h'},
      ]} />
      <CodeCard x={860} y={240} w={620} s={22} gut lines={['    fn init(&mut self) {', '        assert!(!self.is_init);', '        self.is_init = true;', '    }'].map(t => ({t, m: 'c'} as any))} />
      {/* the terminal */}
      <div style={{position: 'absolute', left: TMX, top: TMY, width: 1300, height: 270, borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`}}>
        <div style={{height: 36, borderBottom: `1px solid ${C.line}`, background: C.panel, borderRadius: '14px 14px 0 0', fontFamily: MONO, fontSize: 18, color: C.dim, padding: '6px 16px', boxSizing: 'border-box'}}>terminal</div>
      </div>
      {rows.map((r, i) => S.on(r.k) ? <div key={i} style={{position: 'absolute', left: TMX + 20, top: TMY + 54 + i * TML, fontFamily: MONO, fontSize: TMS, whiteSpace: 'pre', color: r.c || '#c9ced8'}}>{r.t}</div> : null)}
      {/* the verdict line */}
      {S.on('14.5s') ? (
        <div style={{position: 'absolute', left: TMX, top: 820, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('14.5s', 8)}}>
          <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: fill > 0.5 ? C.green : C.text}}>VERIFICATION:-</span>
          <div style={{minWidth: 300, height: 52, borderRadius: 10, border: `3px ${fill > 0 ? 'solid' : 'dashed'} ${fill > 0 ? C.green : C.slate}`, background: rgba(C.green, 0.12 * fill), display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green, whiteSpace: 'nowrap'}}>
            <span style={{opacity: fill}}>{fill > 0 ? 'SUCCESSFUL (encountered one or more panics as expected)' : ''}</span>
          </div>
        </div>
      ) : null}
      <In at="14.5s" out="19.1s" x={TMX} y={900}>
        <div style={{display: 'inline-block', border: `3px solid ${C.amber}`, borderRadius: 14, background: rgba(C.amber, 0.1), padding: '12px 22px', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.amber}}>A check failed. What's the verdict?</div>
      </In>
      <Cap at="29.4s" x={TMX} y={910} c={C.teal}>same checks; {mo('should_panic', C.teal)} changes how the harness is judged</Cap>
      <Tx at="23.9s" x={1440} y={statusY - 2} s={26} c={C.dim} wt={700}>regraded: the whole picture</Tx>
    </>
  );
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={win ? [curves({points: pts, channel: 'rgb', interpolation: 'smooth', amount: 1})] : []}>{body}</Fx>
      {/* the failed check sits outside the regrade and keeps its exact red */}
      {S.on('5.1s') ? <div style={{position: 'absolute', left: TMX + 20, top: statusY, fontFamily: MONO, fontSize: TMS, whiteSpace: 'pre', color: C.red}}>{'         - Status: FAILURE'}</div> : null}
      {S.on('24.9s') ? <div style={{position: 'absolute', left: TMX + 20 + 8 * 0.6 * TMS, top: statusY - 4, width: 19 * 0.6 * TMS + 16, height: TML, borderRadius: 8, border: `2px solid ${C.red}`, opacity: S.lin('24.9s', 8)}} /> : null}
      <Tx at="24.9s" x={TMX + 20 + 29 * 0.6 * TMS} y={statusY} s={24} c={C.red} wt={700}>unchanged</Tx>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- S6-3 · Three outcomes
const EX = [380, 960, 1540], G1 = 360, G2 = 510, EY = 640;
const PATH_L = (t: number) => (t < 0.5 ? {x: 960, y: lerp(240, G1, t * 2)} : {x: lerp(960, EX[0], (t - 0.5) * 2), y: lerp(G1, EY, (t - 0.5) * 2)});
export const F17: React.FC = () => {
  const S = useS();
  const draw = S.ease('0.5s', 30);
  const tokenPos = (drop: string, gate1: string, gate2: string | null, exit: number) => {
    // drop to gate 1, then either the left exit (no failure) or on to gate 2, then middle or right
    const a = S.ease(drop, 14), b = S.ease(gate1, 18), c = gate2 ? S.ease(gate2, 18) : 0;
    if (exit === 0) {
      const p = PATH_L(0.5 * a + 0.5 * b);
      return {x: p.x, y: p.y};
    }
    let x = 960, y = lerp(220, G1, a);
    if (b > 0) y = lerp(G1, G2, b);
    if (c > 0) { x = lerp(960, EX[exit], c); y = lerp(G2, EY, c); }
    return {x, y};
  };
  const Token: React.FC<{p: {x: number; y: number}; at: string; name: string; sub?: React.ReactNode; parked: number}> = ({p, at, name, sub, parked}) => S.on(at) ? (
    <div style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%, -50%) scale(${lerp(1, 0.86, parked)})`, opacity: S.lin(at, 8), padding: '8px 18px', borderRadius: 14, background: C.panel2, border: `3px solid ${C.teal}`, textAlign: 'center', whiteSpace: 'nowrap', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{name}</div>
      {sub}
    </div>
  ) : null;
  const slip = (i: number, at: string, ok: boolean, why: string) => (
    <In at={at} x={EX[i] - 270} y={EY + 120} w={540}>
      <div style={{borderRadius: 12, border: `3px solid ${ok ? C.green : C.red}`, background: rgba(ok ? C.green : C.red, 0.1), padding: '10px 16px', fontFamily: MONO, color: ok ? C.green : C.red}}>
        <div style={{fontSize: 26, fontWeight: 800}}>VERIFICATION:- {ok ? 'SUCCESSFUL' : 'FAILED'}</div>
        <div style={{fontSize: 22, fontWeight: 600, marginTop: 4, lineHeight: 1.3}}>{why}</div>
      </div>
    </In>
  );
  const chute = `M960,230 V${G2} M960,${G1} L${EX[0]},${EY - 40} V${EY + 60} M960,${G2} V${EY + 60} M960,${G2} L${EX[2]},${EY - 40} V${EY + 60}`;
  return (
    <>
      <H color={C.teal} at={0}>Three outcomes</H>
      <Svg>
        {draw > 0 ? <path d={chute} fill="none" stroke={rgba(C.slate, 0.55)} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} /> : null}
        {draw > 0.9 ? [G1, G2].map((g, i) => <rect key={i} x={930} y={g - 30} width={60} height={60} rx={10} transform={`rotate(45 960 ${g})`} fill={C.panel2} stroke={C.gold} strokeWidth={4} />) : null}
        {draw > 0.9 ? EX.map((x, i) => <rect key={i} x={x - 60} y={EY + 52} width={120} height={20} rx={6} fill={i === 1 ? C.green : C.red} />) : null}
      </Svg>
      <Tx at="0.5s" d={20} x={1180} y={G1 - 22} s={26} c={C.gold} wt={700}>gate 1 · did any check fail?</Tx>
      <Tx at="0.5s" d={24} x={1180} y={G2 - 22} s={26} c={C.gold} wt={700}>gate 2 · were they all panics?</Tx>
      <Tx at="0.5s" d={26} x={100} y={G1 - 22} s={24} c={C.dim}>a {mo('should_panic', C.teal)} harness</Tx>
      <Illus at="0.5s" x={1700} y={200} />
      <Token p={tokenPos('3.5s', '4.0s', null, 0)} at="3.5s" name="init_once_does_not_panic" parked={S.ease('4.0s', 18)}
        sub={<>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.green}}> ** 0 of 13 failed</div>
          {S.on('12.6s') ? <div style={{fontFamily: MONO, fontSize: 22, color: C.text, opacity: S.lin('12.6s', 8)}}>device.init(); <span style={{color: C.dim}}>(once)</span></div> : null}
        </>} />
      {slip(0, '6.4s', false, '(encountered no panics, but at least one was expected)')}
      <Token p={tokenPos('13.9s', '13.9s', '14.8s', 1)} at="13.9s" name="cannot_init_device_twice" parked={S.ease('14.8s', 18)} />
      {slip(1, '15.8s', true, '(encountered one or more panics as expected)')}
      <Token p={tokenPos('22.5s', '22.5s', '28.3s', 2)} at="22.5s" name="bad_pointer_is_not_a_panic" parked={S.ease('28.3s', 18)}
        sub={<>
          <div style={{fontFamily: MONO, fontSize: 22, color: C.text}}>let _v = unsafe {'{ *p }'};</div>
          {S.on('27.1s') ? <div style={{fontFamily: MONO, fontSize: 22, color: C.text, opacity: S.lin('27.1s', 8)}}>bad_pointer_is_not_a_panic.<span style={{color: C.red, fontWeight: 800}}>safety_check</span>.1</div> : null}
        </>} />
      {slip(2, '28.3s', false, '(encountered failures other than panics, which were unexpected)')}
    </>
  );
};

// ---------------------------------------------------------------- S6-4 · What counts as a panic
const PLATES = [
  {fn: 'Device::init', chip: 'assert!', k: '10.2s'}, {fn: 'panic_macro', chip: 'panic!', k: '11.2s'}, {fn: 'std::option::unwrap_failed', chip: 'unwrap() on None', k: '12.0s'},
  {fn: 'overflow_is_a_panic', chip: 'overflow', k: '13.6s'}, {fn: 'index_is_a_panic', chip: 'index out of bounds', k: '14.7s'}, {fn: 'div_zero_is_a_panic', chip: 'divide by zero', k: '16.1s'},
];
const PS = 30, PCW = PS * 0.6;
const Plate: React.FC<{fn: string; x: number; y: number; part?: number; lift?: number; lit?: number}> = ({fn, x, y, part = 0, lift = 0, lit = 0}) => {
  const pieces = [fn, 'assertion', '1'];
  let cx = x;
  const brass = 'linear-gradient(180deg, #d9b56a, #a8823d)';
  return (
    <>
      {pieces.map((p, i) => {
        const w = p.length * PCW + 28;
        const el = (
          <div key={i} style={{position: 'absolute', left: cx + i * part * 22, top: y - (i === 1 ? lift * 16 : 0), width: w, height: 56, borderRadius: 8, background: brass, border: `2px solid ${i === 1 && lit > 0 ? C.text : '#7a5d28'}`,
            boxShadow: i === 1 && lit > 0 ? `0 0 ${18 * lit}px ${rgba(C.gold, 0.8)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: PS, fontWeight: 800, color: '#2a2111'}}>{p}</div>
        );
        cx += w + (i < 2 ? PCW : 0);
        return el;
      })}
      {part < 0.5 ? [0, 1].map(i => {
        const dx = x + (i === 0 ? fn.length * PCW + 28 : fn.length * PCW + 28 + PCW + 9 * PCW + 28);
        return <div key={'d' + i} style={{position: 'absolute', left: dx, top: y, width: PCW, height: 56, background: 'linear-gradient(180deg, #d9b56a, #a8823d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: PS, fontWeight: 800, color: '#2a2111', opacity: 1 - part * 2}}>.</div>;
      }) : null}
    </>
  );
};
export const F18: React.FC = () => {
  const S = useS();
  const part = S.ease('s1', 16);
  const align = S.ease('20.6s', 26);
  const AX = 820; // the straightedge: every `assertion` piece starts here once aligned
  const plateX = (fn: string) => lerp(180, AX - (fn.length * PCW + 28) - PCW - 22, align);
  const stackOut = 1 - S.lin('s3', 12);
  const firstY = S.on('10.2s') ? lerp(400, 250, S.ease('10.2s', 16)) : 400;
  return (
    <>
      <H color={C.red} at={0}>What counts as a panic</H>
      {stackOut > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: stackOut}}>
        {PLATES.map((p, i) => {
          if (i > 0 && !S.on(p.k)) return null;
          if (i === 0 && !S.on('3.4s')) return null;
          const y = i === 0 ? firstY : 250 + i * 78;
          const sp = i === 0 ? S.sp('3.4s') : S.sp(p.k);
          const x = i === 0 ? lerp(560, plateX(p.fn), S.ease('10.2s', 16)) : plateX(p.fn);
          const chipX = x + (p.fn.length + 13) * PCW + 56 + 44;
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, sp * 1.6), transform: `translateX(${(1 - sp) * -40}px)`}}>
              <Plate fn={p.fn} x={x} y={y} part={i === 0 ? part : 1} lift={i === 0 ? S.ease('9.0s', 12) * (1 - S.ease('10.2s', 10)) : 0} lit={i === 0 ? S.lin('9.0s', 10) : align} />
              {S.on('10.2s') ? <div style={{position: 'absolute', left: chipX, top: y + 6, opacity: S.lin(p.k, 10)}}><Chip color={C.red} mono size={24}>{p.chip}</Chip></div> : null}
            </div>
          );
        })}
        {S.on('s1') && !S.on('10.2s') ? [['5.7s', 'function', 0, C.blue], ['6.6s', 'class', 1, C.gold], ['7.4s', 'number', 2, C.teal]].map(([k, t, i, c]) => {
          const starts = [560, 560 + 12 * PCW + 28 + PCW + 22, 560 + 12 * PCW + 28 + PCW + 9 * PCW + 28 + PCW + 44];
          return <Tx key={t as string} at={k as string} x={starts[i as number]} y={480} s={30} c={c as string} wt={800}>{t as string}</Tx>;
        }) : null}
        <Tx at="9.0s" out="10.2s" x={560} y={560} s={32} c={C.gold} wt={700}>the class decides</Tx>
        {align > 0 ? <div style={{position: 'absolute', left: AX - 6, top: 230, width: 6, height: (250 + 5 * 78 + 76) - 230, borderRadius: 3, background: C.gold, opacity: align, boxShadow: `0 0 14px ${rgba(C.gold, 0.6)}`}} /> : null}
        <Cap at="20.6s" d={16} x={180} y={790} c={C.gold}>in Kani 0.68.0 they all land in class {mo('assertion', C.gold)}, and all count as panics</Cap>
        <Illus at="3.4s" x={1680} y={220} />
      </div> : null}
      {/* the catch: two versions of init under the same harness */}
      <In at="s3" d={10} x={100} y={240}><Chip color={C.teal} mono size={24}>#[kani::should_panic] fn cannot_init_device_twice()</Chip></In>
      <CodeCard x={100} y={320} w={800} s={26} gut at="29.6s" lines={['fn init(&mut self) {', '    assert!(!self.is_init);', '    self.is_init = true;', '}'].map(t => ({t, m: 'c'} as any))} />
      <CodeCard x={1000} y={320} w={820} s={26} gut at="32.5s" lines={[
        {t: 'fn init(&mut self) {', m: 'c'}, {t: '    assert!(!self.is_init);', m: 'c', out: '34.6s'}, {t: '    self.power -= 1;   // power starts at 1', m: 'c', at: '35.5s'}, {t: '    self.is_init = true;', m: 'c'}, {t: '}', m: 'c'},
      ]} />
      <Illus at="35.5s" x={1640} y={276} t="for example" />
      {[{k: '31.1s', x: 100, d: '"assertion failed: !self.is_init"'}, {k: '38.3s', x: 1000, d: '"attempt to subtract with overflow"'}].map((v, i) => (
        <In key={i} at={v.k} x={v.x} y={560} w={820}>
          <div style={{borderRadius: 12, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), padding: '10px 18px', fontFamily: MONO}}>
            <div style={{fontSize: 26, fontWeight: 800, color: C.green}}>VERIFICATION:- SUCCESSFUL</div>
            <div style={{fontSize: 22, fontWeight: 600, color: C.green}}>(encountered one or more panics as expected)</div>
          </div>
          <div style={{marginTop: 12, fontFamily: MONO, fontSize: 22, color: '#c9ced8', whiteSpace: 'pre'}}>Check 1: Device::init.assertion.1  <span style={{color: C.red}}>FAILURE</span></div>
          <div style={{fontFamily: MONO, fontSize: 22, color: '#c9ced8', whiteSpace: 'pre'}}>{v.d}</div>
        </In>
      ))}
      <Svg>
        {S.on('39.4s') ? <>
          <path d={`M98,${560 + 120} C40,${560} 40,${ly(320, 26, 1) + 18} 112,${ly(320, 26, 1) + 18}`} fill="none" stroke={C.gold} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('39.4s', 16)} />
          <path d={`M998,${560 + 120} C940,${560} 940,${ly(320, 26, 1) + 18} 1012,${ly(320, 26, 1) + 18}`} fill="none" stroke={C.gold} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('39.4s', 16)} />
        </> : null}
      </Svg>
      <Tx at="39.4s" d={10} x={700} y={790} s={28} c={C.gold} wt={700}>two different lines, the same verdict</Tx>
      <In at="42.3s" x={560} y={860} w={800}>
        <div style={{borderRadius: 14, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.14), padding: '14px 22px', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, textAlign: 'center'}}>
          + a <span style={{color: C.teal}}>positive harness</span> that proves what the code does
        </div>
      </In>
    </>
  );
};
void T; void lx; void Mark; void Cap;
