// Scenes for section 2: Running Kani (S2-1 … S2-4)
import React from 'react';
import {colorKey} from '@remotion/effects/color-key';
import {C, MONO, rgba, useS, In, T, H, Svg, Arrow} from '../kit';
import {CodeCard, Term, CBMC, ErrBlock} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, Pill, FileIcon, lerp, bell, txt} from '../motifs';

/** A terminal drawn by hand, so single tokens in it can move. rows: nodes; title on the bar. */
const Shell: React.FC<{x: number; y: number; w: number; s?: number; title?: string; at?: any; out?: any; children?: React.ReactNode; h?: number}> = ({x, y, w, s = 28, title = 'terminal', at = 0, out, children, h}) => (
  <In at={at} out={out} x={x} y={y} w={w} h={h}>
    <div style={{boxSizing: 'border-box', width: '100%', height: h, borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: `${s * 0.3}px ${s * 0.6}px`, background: C.panel, borderBottom: `1px solid ${C.line}`}}>
        {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: s * 0.45, height: s * 0.45, borderRadius: 99, background: rgba(c, 0.7)}} />)}
        <div style={{...txt(s * 0.65, 500, C.dim, true), marginLeft: 8}}>{title}</div>
      </div>
      <div style={{padding: `${s * 0.5}px ${s * 0.7}px`, position: 'relative'}}>{children}</div>
    </div>
  </In>
);
const Row: React.FC<{s?: number; c?: string; o?: number; children?: React.ReactNode}> = ({s = 28, c = '#c9ced8', o = 1, children}) => (
  <div style={{fontFamily: MONO, fontSize: s, lineHeight: 1.45, whiteSpace: 'pre', color: c, opacity: o, minHeight: s * 1.45}}>{children}</div>
);
const typed = (S: ReturnType<typeof useS>, k: any, t: string) => (S.on(k) ? t.slice(0, Math.round(t.length * S.lin(k, Math.max(8, t.length * 1.1)))) : '');

// ---------------------------------------------------------------- F07 · S2-1 One file, or a whole package
export const F07: React.FC = () => {
  const S = useS();
  const s = 30;
  const lift = S.ease('30.56s', 10) * (1 - S.ease('30.56s', 12, 14));
  const boxed = S.ease('30.56s', 10, 14);
  const testAway = S.ease('17.44s', 18);
  const call = (name: string) => (
    <>
      {'Checking harness '}
      <span style={{display: 'inline-block', transform: `translateY(${-34 * lift}px)`, color: S.on('30.56s') ? C.gold : '#c9ced8', background: rgba(C.gold, 0.16 * boxed), outline: boxed > 0 ? `2px solid ${rgba(C.gold, 0.8 * boxed)}` : undefined, borderRadius: 6}}>verification::</span>
      <span style={{color: S.on('30.56s') ? C.teal : '#c9ced8'}}>{name}</span>...
    </>
  );
  return (
    <>
      <H color={C.slate}>One file, or a whole package</H>
      {/* install, dim */}
      <In at="2.56s" x={100} y={232} w={1720} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '12px 24px', borderRadius: 12, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.3)}`}}>
          <span style={{...txt(22, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase'}}>install</span>
          <span style={{...txt(26, 500, C.dim, true)}}><span style={{color: rgba(C.green, 0.6)}}>$ </span>cargo install --locked kani-verifier</span>
          <span style={{...txt(26, 500, C.dim, true)}}><span style={{color: rgba(C.green, 0.6)}}>$ </span>cargo kani setup</span>
        </div>
      </In>
      {/* one file */}
      <In at="s1" x={100} y={330} from="fade"><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>one file</T></In>
      <In at="6.72s" x={120} y={380} from="pop">
        <FileIcon name="round_up.rs" c={C.blue} w={140} h={170} lit={S.lin('9.2s', 10)}>
          <div style={{position: 'absolute', left: 18, top: 30, width: 80, height: 8, borderRadius: 4, background: rgba(C.blue, 0.7)}} />
          <div style={{position: 'absolute', left: 18, top: 50, width: 60, height: 8, borderRadius: 4, background: rgba(C.blue, 0.7)}} />
          <div style={{position: 'absolute', left: 12, top: 78, width: 108, height: 62, borderRadius: 8, background: rgba(C.teal, 0.15 + 0.6 * S.lin('9.2s', 10)), border: `2px solid ${C.teal}`, boxShadow: S.on('9.2s') ? `0 0 20px ${rgba(C.teal, 0.7)}` : undefined}} />
        </FileIcon>
      </In>
      <In at="6.72s" d={8} x={310} y={400} from="left"><T s={30} mono c={C.text}><span style={{color: C.green}}>$ </span>kani round_up.rs</T></In>
      <Cap at="9.2s" x={310} y={460} w={560} c={C.teal} s={30} it={false}>one file, every harness in it</Cap>
      {/* a whole package */}
      <In at="s2" x={980} y={330} from="fade"><T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>a package</T></In>
      <In at="15.44s" x={1000} y={380} w={300} h={180} from="pop">
        <svg width={300} height={180} style={{position: 'absolute'}}><path d="M4,30 V170 a6,6 0 0 0 6,6 H290 a6,6 0 0 0 6,-6 V40 a6,6 0 0 0 -6,-6 H130 L110,10 H10 a6,6 0 0 0 -6,6 Z" fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={3} /></svg>
        <div style={{position: 'absolute', left: 30, top: 58, ...txt(28, 700, C.text, true), lineHeight: 1.5}}>Cargo.toml<br />src/</div>
      </In>
      <In at="19.88s" x={1010} y={584} from="down"><Pill c={C.slate} s={22} mono>dependency</Pill></In>
      <In at="19.88s" d={4} x={1170} y={584} from="down"><Pill c={C.slate} s={22} mono>dependency</Pill></In>
      <In at="15.44s" d={6} x={1360} y={410} from="fade">
        <div style={{position: 'relative'}}>
          {!S.on('17.44s', 18) ? <div style={{position: 'absolute', left: 14 + testAway * 260, top: -14, ...txt(30, 500, C.dim, true), opacity: 0.45 * (1 - testAway)}}><span style={{color: C.green}}>$ </span>cargo test</div> : null}
          <div style={{position: 'relative', ...txt(30, 500, C.text, true)}}><span style={{color: C.green}}>$ </span>cargo kani</div>
        </div>
      </In>
      <Cap at="17.44s" d={8} x={1360} y={470} w={460} c={C.dim} s={26}>like cargo test, but finds every harness</Cap>
      {/* what cargo kani prints: module paths as call signs */}
      <Shell x={100} y={650} w={1720} s={s} title="cargo kani" at="s3">
        <Row s={s}>{S.on('25.32s') ? call('check_align_one') : ''}</Row>
        <Row s={s} c={C.dim}>{S.on('25.32s') ? '…' : ''}</Row>
        <Row s={s}>{S.on('25.32s', 6) ? call('check_round_up') : ''}</Row>
        <Row s={s} c={C.dim}>{S.on('25.32s', 6) ? '…' : ''}</Row>
        <Row s={s} c={C.green}>{S.on('31.44s') ? 'Complete - 2 successfully verified harnesses, 0 failures, 2 total.' : ''}</Row>
      </Shell>
      <In at="30.56s" d={14} x={1200} y={700} from="fade">
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <div><Pill c={C.gold} s={26} mono>verification::</Pill><span style={{...txt(26, 600, C.dim), marginLeft: 12}}>module path</span></div>
          <div><Pill c={C.teal} s={26} mono>check_round_up</Pill><span style={{...txt(26, 600, C.dim), marginLeft: 12}}>harness name</span></div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F08 · S2-2 Where harnesses live
const LIB = [
  {t: 'pub fn round_up(x: u32, align: u32) -> Option<u32> { … }', m: 'c', at: '4.88s'},
  {t: '', at: '5.84s'},
  {t: '#[cfg(test)]', at: '5.84s'}, {t: 'mod tests {', at: '5.84s'}, {t: '    use super::*;', at: '5.84s'}, {t: '    #[test]', at: '5.84s'}, {t: '    fn rounds_up() { … }', at: '5.84s'}, {t: '}', at: '5.84s'},
  {t: '', at: '7.44s'},
  {t: '#[cfg(kani)]', m: 'h', at: '7.44s'}, {t: 'mod verification {', m: 'h', at: '7.44s'}, {t: '    use super::*;', m: 'h', at: '7.44s'}, {t: '    #[kani::proof]', m: 'h', at: '7.44s'}, {t: '    fn check_round_up() { … }', m: 'h', at: '7.44s'},
  {t: '    #[kani::proof]', m: 'h', at: '7.44s'}, {t: '    fn check_align_one() { … }', m: 'h', at: '7.44s'}, {t: '}', m: 'h', at: '7.44s'},
];
const TEAL = '#5ec4b6';
/** The file as three blocks, for the build lanes. keyed: the teal module drawn in solid key teal. */
const Blocks: React.FC<{w: number; chips?: React.ReactNode; tealGlow?: number; textO?: number}> = ({w, chips, tealGlow = 0, textO = 1}) => (
  <div style={{width: w, display: 'flex', flexDirection: 'column', gap: 8}}>
    <div style={{height: 46, borderRadius: 8, background: '#2a4f86', border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', paddingLeft: 14, ...txt(22, 700, C.text, true)}}>pub fn round_up</div>
    <div style={{height: 46, borderRadius: 8, background: '#3a404d', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', paddingLeft: 14, ...txt(22, 700, C.text, true)}}>mod tests</div>
    <div style={{minHeight: 46, borderRadius: 8, background: TEAL, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6px 14px', boxShadow: tealGlow ? `0 0 ${30 * tealGlow}px ${rgba(C.teal, 0.8)}` : undefined}}>
      <span style={{...txt(22, 800, '#0d2f2b', true), opacity: textO}}>#[cfg(kani)] mod verification</span>
      {chips}
    </div>
  </div>
);
const Switch: React.FC<{on: number; label: string}> = ({on, label}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
    <div style={{width: 54, height: 28, borderRadius: 99, background: on > 0.5 ? C.teal : '#3a404d', position: 'relative', border: `2px solid ${C.slate}`}}>
      <div style={{position: 'absolute', top: 2, left: 2 + 26 * on, width: 20, height: 20, borderRadius: 99, background: C.text}} />
    </div>
    <span style={{...txt(22, 700, on > 0.5 ? C.teal : C.dim, true)}}>{label}</span>
  </div>
);
export const F08: React.FC = () => {
  const S = useS();
  const L1 = {x: 950, y: 240, w: 870, h: 270}, L2 = {x: 950, y: 560, w: 870, h: 300};
  const kp = S.lin('21.2s', 30);
  const keyOn = S.on('21.2s') && !S.on('22.4s');
  const gone = S.on('22.4s');
  const squig = !S.on('32.96s');
  const flow = S.ease('35.36s', 24);
  return (
    <>
      <H color={C.teal}>Where harnesses live</H>
      <CodeCard x={100} y={240} w={810} s={22} gut title="src/lib.rs" lines={LIB as any}
        hl={[{at: '14.32s', a: 10, b: 10, c: C.teal, until: '18.56s'}, {at: '18.56s', a: 3, b: 3, c: C.slate, until: '19.6s'}]} />
      {/* lane 1: cargo build */}
      <In at="s1" x={L1.x} y={L1.y} w={L1.w} h={L1.h} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `2px dashed ${rgba(C.slate, 0.5)}`, background: rgba(C.slate, 0.04)}} />
        <div style={{position: 'absolute', left: 24, top: 14, ...txt(28, 700, C.text, true)}}><span style={{color: C.green}}>$ </span>cargo build</div>
      </In>
      {S.on('s1') ? (
        <Fx x={L1.x + 24} y={L1.y + 62} w={440} h={200} effects={keyOn ? [colorKey({keyColor: TEAL, similarity: Math.min(1, 0.02 + 0.16 * kp), smoothness: 0.06, spillSuppression: 0})] : []}>
          <div style={{opacity: S.lin('s1', 12)}}>
            {gone ? (
              <div style={{width: 420, display: 'flex', flexDirection: 'column', gap: 8}}>
                <div style={{height: 46, borderRadius: 8, background: '#2a4f86', border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', paddingLeft: 14, ...txt(22, 700, C.text, true)}}>pub fn round_up</div>
                <div style={{height: 46, borderRadius: 8, background: '#3a404d', border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', paddingLeft: 14, ...txt(22, 700, C.text, true)}}>mod tests</div>
                <div style={{height: 46, borderRadius: 8, border: `2px dashed ${rgba(C.slate, 0.3)}`}} />
              </div>
            ) : <Blocks w={420} textO={1 - kp} />}
          </div>
        </Fx>
      ) : null}
      <In at="11.12s" x={L1.x + 520} y={L1.y + 80} from="pop">
        <div style={{width: 150, height: 110, borderRadius: 14, border: `3px dashed ${C.amber}`, background: rgba(C.amber, 0.08), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{...txt(26, 700, C.text, true)}}>kani</span>
          <span style={{...txt(40, 800, C.amber)}}>?</span>
        </div>
      </In>
      <Cap at="11.12s" d={6} x={L1.x + 690} y={L1.y + 110} w={180} c={C.dim} s={24}>never heard of it</Cap>
      <In at="21.2s" d={30} x={L1.x + 520} y={L1.y + 210} from="left"><T s={28} w={800} c={C.green} mono>Finished ✓</T></In>
      {/* lane 2: cargo kani */}
      <In at="s2" x={L2.x} y={L2.y} w={L2.w} h={L2.h} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `2px dashed ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.04)}} />
        <div style={{position: 'absolute', left: 24, top: 14, ...txt(28, 700, C.text, true)}}><span style={{color: C.green}}>$ </span>cargo kani</div>
      </In>
      <In at="s2" d={6} x={L2.x + 24} y={L2.y + 64} w={420} from="fade">
        <div style={{opacity: 1 - 0.5 * flow}}>
          <Blocks w={420} tealGlow={0.6} chips={
            <div style={{display: 'flex', gap: 10, marginTop: 8}}>
              {['#[kani::proof]', 'kani::any()'].map((t, i) => (
                <span key={i} style={{position: 'relative', ...txt(22, 700, C.text, true), background: '#0b0c10', padding: '2px 8px', borderRadius: 6}}>
                  {t}
                  {squig ? <svg style={{position: 'absolute', left: 6, bottom: -2}} width={t.length * 13} height={8}><path d={`M0,4 ${Array.from({length: Math.ceil(t.length * 13 / 8)}, (_, q) => `Q${q * 8 + 2},${q % 2 ? 8 : 0} ${q * 8 + 4},4 T${q * 8 + 8},4`).join(' ')}`} fill="none" stroke={C.red} strokeWidth={2.5} /></svg> : null}
                </span>
              ))}
            </div>
          } />
        </div>
      </In>
      <In at="25.56s" x={L2.x + 260} y={L2.y + 14} from="fade"><Switch on={S.ease('25.56s', 10)} label="cfg(kani)" /></In>
      {[0, 1].map(i => (
        <In key={i} at="s2" d={10 + i * 3} x={L2.x + 462} y={L2.y + 70 + i * 62} from="fade">
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Pill c={C.slate} s={22} mono>dependency</Pill>
            {S.on('27.16s') ? <Switch on={S.ease('27.16s', 10, i * 3)} label="" /> : null}
          </div>
        </In>
      ))}
      <In at="28.68s" x={L2.x + 470} y={L2.y + 200} from="right">
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 130, height: 56, borderRadius: 10, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text, true)}}>kani</div>
          <Pill c={C.teal} s={22}>injected</Pill>
        </div>
      </In>
      <CBMC x={L2.x + L2.w - 168} y={L2.y + 60} s={0.6} at="35.36s" />
      {S.on('35.36s') ? (
        <div style={{position: 'absolute', left: lerp(L2.x + 24, L2.x + L2.w - 130, flow), top: lerp(L2.y + 172, L2.y + 50, flow), width: lerp(420, 90, flow), height: lerp(80, 30, flow), borderRadius: 8, background: TEAL, opacity: 1 - S.lin('35.36s', 8, 22)}} />
      ) : null}
      {/* build scripts and proc macros */}
      {[['build.rs', 0], ['proc-macro', 1]].map(([t, i]) => (
        <In key={t as string} at="36.92s" d={(i as number) * 4} x={L2.x + (i as number) * 440} y={L2.y + L2.h + 16} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{padding: '8px 18px', borderRadius: 10, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.12), ...txt(26, 700, C.text, true)}}>{t}</div>
            {S.on('40.76s') ? <span style={{opacity: S.lin('40.76s', 10, (i as number) * 4)}}><Pill c={C.gold} s={24} mono>cfg(kani_host)</Pill></span> : null}
          </div>
        </In>
      ))}
      <Svg>
        <Arrow x1={L2.x + 110} y1={L2.y + L2.h + 12} x2={L2.x + 110} y2={L2.y + L2.h - 40} at="43.04s" color={C.gold} w={4} dur={10} />
      </Svg>
      <Cap at="43.04s" x={L2.x + 130} y={L2.y + L2.h - 44} w={300} c={C.gold} s={24}>run first</Cap>
      <Illus x={L1.x + L1.w - 170} y={L1.y + 14} t="illustration" at="s1" />
    </>
  );
};

// ---------------------------------------------------------------- F09 · S2-3 Two things that trip people up
export const F09: React.FC = () => {
  const S = useS();
  const card = {x: 100, y: 300, s: 30};
  const lineY = (i: number) => card.y + 2 + card.s * 0.72 * 1.32 + card.s * 0.68 + 1 + card.s * 0.5 + i * card.s * 1.45 + card.s * 0.72;
  const IX = 820, IY = 400;
  const ping = (k: string, i: number) => {
    const p = S.lin(k, 18);
    if (!S.on(k) || p >= 1) return null;
    return <circle cx={lerp(IX, 600, p)} cy={lerp(IY, lineY(i), p)} r={10 + 14 * p} fill="none" stroke={C.slate} strokeWidth={3} opacity={1 - p} />;
  };
  const door = 1 - S.ease('36.4s', 20);
  const roll = S.ease('37.2s', 16);
  const HG = {x: 1010, y: 250, w: 800, h: 300};
  return (
    <>
      <H color={C.amber}>Two things that trip people up</H>
      {/* first: the cfg roll call */}
      <CodeCard x={card.x} y={card.y} w={560} s={card.s} title="src/lib.rs" lines={['#[cfg(test)]', 'mod tests { … }', '#[cfg(kani)]', 'mod verification { … }'].map((t, i) => ({t, c: i === 2 && S.on('14.0s') ? undefined : undefined}))} />
      <In at="4.32s" x={700} y={232} from="pop"><Pill c={C.slate} s={26} mono>Rust 1.80</Pill></In>
      <In at="5.76s" x={IX - 50} y={IY - 50} from="pop">
        <svg width={100} height={100}>
          <circle cx={50} cy={50} r={44} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={3} />
          <path d="M30,62 Q50,20 70,62" fill="none" stroke={C.slate} strokeWidth={4} />
          <line x1={50} y1={40} x2={50} y2={78} stroke={C.slate} strokeWidth={4} />
        </svg>
      </In>
      <Cap at="5.76s" x={IX - 70} y={IY + 56} w={160} center c={C.dim} s={22}>compiler</Cap>
      <Svg>{ping('5.76s', 0)}{ping('8.72s', 2)}{ping('19.2s', 2)}</Svg>
      <In at="5.76s" d={18} x={356} y={lineY(0) - 20} from="pop"><Pill c={C.green} s={22} mono>test ✓</Pill></In>
      {S.on('8.72s', 18) && !S.on('19.2s', 18) ? <In at="8.72s" d={18} x={356} y={lineY(2) - 22} from="pop"><Pill c={C.amber} s={24}>?</Pill></In> : null}
      <In at="19.2s" d={18} x={356} y={lineY(2) - 20} from="pop"><Pill c={C.green} s={22} mono>kani ✓</Pill></In>
      <ErrBlock x={100} y={590} w={820} s={24} kind="warning" at="10.64s" out="21.6s" msg="unexpected `cfg` condition name: `kani`" src="#[cfg(kani)]" caret={[6, 4]} />
      <In at="16.16s" x={100} y={720} w={820} from="up">
        <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.gold}`, overflow: 'hidden'}}>
          <div style={{...txt(20, 700, C.dim, true), padding: '6px 18px', background: C.panel, borderBottom: `1px solid ${C.line}`}}>Cargo.toml</div>
          <div style={{padding: '10px 18px', ...txt(21, 500, C.text, true), whiteSpace: 'pre', lineHeight: 1.5}}>
            <div style={{color: '#e6c07b'}}>[lints.rust]</div>
            <div>unexpected_cfgs = {'{'} level = <span style={{color: '#b5d99c'}}>"warn"</span>, check-cfg = [<span style={{color: '#b5d99c'}}>'cfg(kani)'</span>] {'}'}</div>
          </div>
        </div>
      </In>
      <Cap at="21.6s" x={100} y={850} w={820} c={C.green} s={28}>the warning goes away</Cap>
      {/* second: the hangar */}
      <In at="s3" x={HG.x} y={HG.y} w={HG.w} h={HG.h} from="fade">
        <svg width={HG.w} height={HG.h} style={{position: 'absolute'}}>
          <path d={`M10,${HG.h} V90 Q${HG.w / 2},0 ${HG.w - 10},90 V${HG.h}`} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={4} />
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 74, textAlign: 'center', ...txt(28, 700, C.text, true)}}>#[cfg(test)] mod tests</div>
        <div style={{position: 'absolute', left: 120, top: 120, width: HG.w - 240, height: HG.h - 120, overflow: 'hidden', background: '#0b0d12'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 50 + roll * 140, textAlign: 'center', opacity: 1 - roll}}><Pill c={C.teal} s={28} mono>check_double</Pill></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${door * 100}%`, background: `repeating-linear-gradient(180deg, #4a5160 0 14px, #353b47 14px 22px)`, borderBottom: `4px solid ${C.slate}`}} />
        </div>
      </In>
      <In at="37.2s" x={HG.x + 220} y={HG.y + HG.h + 16} from="down">
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Pill c={C.teal} s={28} mono>tests::check_double</Pill>
          {S.on('38.08s') ? <span style={{...txt(40, 800, C.green), transform: `scale(${S.sp('38.08s')})`, display: 'inline-block'}}>✓</span> : null}
        </div>
      </In>
      <Shell x={HG.x} y={660} w={HG.w} s={24} title="testsflag" at="27.04s">
        <Row s={24}><span style={{color: C.green}}>$ </span>{typed(S, '27.04s', 'cargo kani')}<span style={{color: C.gold}}>{typed(S, '33.84s', ' --tests')}</span></Row>
        <Row s={24} c={C.amber} o={1 - S.lin('33.84s', 10)}>{S.on('30.56s') ? 'No proof harnesses (functions with' : ''}</Row>
        <Row s={24} c={C.amber} o={1 - S.lin('33.84s', 10)}>{S.on('30.56s') ? '#[kani::proof]) were found to verify.' : ''}</Row>
      </Shell>
    </>
  );
};

// ---------------------------------------------------------------- F10 · S2-4 Flags, and their defaults
export const F10: React.FC = () => {
  const S = useS();
  const s = 25, TX = 100, TY = 250;
  const rowTop = TY + 2 + (s * 0.65 * 1.32 + s * 0.6 + 1) + s * 0.5;
  const colX = (c: number) => TX + 2 + s * 0.7 + c * s * 0.6;
  const hp = S.ease('5.2s', 10);
  const FC = {x: 1300, y: 250, w: 520};
  const tok = S.ease('30.08s', 30);
  const TOML = {x: 100, y: 640, w: 780};
  const tomlRow2 = {x: TOML.x + 20, y: TOML.y + 100};
  const tx = lerp(FC.x + 24, TOML.x + 22, tok), ty = lerp(FC.y + 72, tomlRow2.y, tok) - Math.sin(tok * Math.PI) * 120;
  const landed = S.on('30.08s', 30);
  return (
    <>
      <H color={C.slate}>Flags, and their defaults</H>
      <Term x={TX} y={TY} w={1140} s={s} at="s1" title="align" rows={[
        {t: 'cargo kani --harness check_align_one', cmd: true, at: 's1'},
        {t: 'Checking harness verification::check_align_one...', at: '9.52s'},
        {t: '…', at: '9.52s', c: C.dim},
        {t: 'Complete - 1 successfully verified harnesses, 0 failures, 1 total.', at: '9.52s', c: C.green},
      ]} />
      {S.on('5.2s') ? <div style={{position: 'absolute', left: colX(23) - 4, top: rowTop, width: 15 * s * 0.6 + 8, height: s * 1.45, borderRadius: 6, border: `2px solid ${rgba(C.gold, hp)}`, background: rgba(C.gold, 0.14 * hp)}} /> : null}
      <In at="5.2s" x={TX + 40} y={510} from="up"><Pill c={C.teal} s={26} mono>check_align_one</Pill><span style={{...txt(24, 600, C.teal), marginLeft: 12}}>sent</span></In>
      <In at="5.2s" d={4} x={TX + 520} y={510} from="up"><span style={{opacity: 0.4}}><Pill c={C.slate} s={26} mono>check_round_up</Pill></span><span style={{...txt(24, 600, C.dim), marginLeft: 12, fontStyle: 'italic'}}>{S.on('9.52s') ? 'never sent' : ''}</span></In>
      {/* the flag card */}
      <In at="s2" x={FC.x} y={FC.y} w={FC.w} from="right">
        <div style={{borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '16px 24px 8px'}}>
          <div style={{...txt(22, 800, C.slate), letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>more flags</div>
          {[['11.28s', '--default-unwind <n>', 'loop bound for every harness', C.gold], ['15.92s', '--tests', 'build with cfg(test)', C.text], ['20.32s', 'cargo kani --help', 'the rest', C.text]].map(([k, f, d, c], i) => (
            <div key={i} style={{opacity: S.lin(k, 10), marginBottom: 14, transform: `translateY(${(1 - S.ease(k, 12)) * 16}px)`}}>
              <div style={{...txt(28, 700, c, true), opacity: i === 0 && S.on('30.08s') && !landed ? 0.35 : 1}}>{f}</div>
              <div style={{...txt(24, 500, C.dim)}}>{d}</div>
            </div>
          ))}
        </div>
      </In>
      {/* Cargo.toml: the same name, as a default */}
      <In at="24.08s" x={TOML.x} y={TOML.y} w={TOML.w} from="up">
        <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.gold}`, overflow: 'hidden', height: 170}}>
          <div style={{...txt(22, 700, C.dim, true), padding: '8px 20px', background: C.panel, borderBottom: `1px solid ${C.line}`}}>Cargo.toml</div>
          <div style={{padding: '12px 20px', ...txt(30, 500, '#e6c07b', true), whiteSpace: 'pre', minHeight: 42}}>{typed(S, '28.96s', '[package.metadata.kani.flags]')}</div>
        </div>
      </In>
      {S.on('30.08s') ? (
        <div style={{position: 'absolute', left: tx, top: ty, whiteSpace: 'pre', ...txt(30, 700, C.gold, true)}}>
          <span style={{opacity: 1 - tok, display: 'inline-block', width: `${(1 - tok) * 36}px`, overflow: 'hidden', verticalAlign: 'bottom'}}>--</span>
          <span style={{color: landed ? C.text : C.gold}}>default-unwind</span>
          {tok < 0.6 ? <span style={{opacity: 1 - tok / 0.6}}> 1</span> : <span style={{opacity: (tok - 0.6) / 0.4}}> = <span style={{color: '#b5d99c'}}>"1"</span></span>}
        </div>
      ) : null}
      <Cap at="30.08s" d={30} x={TOML.x + 450} y={tomlRow2.y + 4} w={320} c={C.gold} s={26}>same name</Cap>
      <In at="33.92s" x={1000} y={860} from="fade"><T s={30} mono c={C.text}><span style={{color: C.green}}>$ </span>cargo kani</T></In>
      <Svg><Arrow x1={TOML.x + TOML.w + 6} y1={tomlRow2.y + 22} x2={990} y2={880} at="33.92s" d={4} color={C.gold} w={3} bend={-30} /></Svg>
      <Cap at="33.92s" d={6} x={1240} y={866} w={560} c={C.dim} s={26}>picks it up as a default</Cap>
    </>
  );
};
