// Scenes for section 3: A rule about what's inside: InvCell
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {noise} from '@remotion/effects/noise';
import {C, M, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {CodeCard, ErrBlock, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {Tx, Vault, Hand, Msg, ResLine, Question, codeY, codeX, mono, txt, lerp, ip, along, clamp01, GOLD, LIL, BLUE} from '../motifs';

/** The engraved rule on a vault door: lines of mono text in lilac; lit[i] lights a word group gold. */
const Engraving: React.FC<{lines: React.ReactNode[]; s?: number; c?: string}> = ({lines, s = 24, c = '#d7ccff'}) => (
  <div style={{textAlign: 'center'}}>{lines.map((l, i) => <div key={i} style={{...mono(s, c, 700), lineHeight: 1.3, textShadow: '0 2px 0 rgba(0,0,0,0.6), 0 -1px 0 rgba(255,255,255,0.15)'}}>{l}</div>)}</div>
);

// ---------------------------------------------------------------- F07 Memo with a rule
const PRED = [
  'impl Predicate<Option<u64>> for MemoizedCellInvariant {',
  '    closed spec fn predicate(&self, v: Option<u64>) -> bool {',
  '        match v {',
  '            Option::Some(i) => i == result_of_computation(),',
  '            Option::None => true,',
  '        }',
  '    }',
  '}',
];
const MEMO = [
  'fn memoized_computation(cell: &InvCell<Option<u64>, MemoizedCellInvariant>)',
  '    -> (res: u64)',
  '    ensures res == result_of_computation(),',
  '{',
  '    match cell.get() {',
  '        Option::Some(i) => i,',
  '        Option::None => {',
  '            let i = expensive_computation();',
  '            cell.replace(Option::Some(i));',
  '            i',
  '        },',
  '    }',
  '}',
];
/** Animation S3-1: the InvCell as a vault door whose rule is engraved (emboss); the first call stores Some(2)
    through the slot, the rule checking it at the door; the second call takes 2 back out; both routes meet. */
export const F07: React.FC = () => {
  const S = useS();
  const s = 22, PY = 240, FY = 537;
  const VX = 1490, VY = 560, R = 200;
  const slotY = VY - R + 2 * R * 0.68;
  const eT = (S.f - S.at('11.8s')) / 30;
  const embossOn = S.on('11.8s') && eT < 2.6;
  const engr = S.lin('11.8s', 20);
  const lit = (k: number) => S.on('25.5s', k * 6) && !S.on('s2');
  const store = S.ease('22.6s', 24);
  const ret = S.ease('29.0s', 20);
  const routes = S.ease('34.6s', 30);
  const word = (t: string, k: number) => <span style={{color: lit(k) ? GOLD : undefined}}>{t}</span>;
  const lines = [<>{word('None,', 0)} {word('or', 1)}</>, <>{word('Some(', 2)}{word('the right', 3)}</>, <>{word('answer)', 4)}</>];
  const sp = along([[1500, 870], [1500, 800], [VX, slotY]], store);
  return (
    <>
      <H color={LIL}>Memo with a rule</H>
      <CodeCard x={100} y={PY} w={1020} s={s} gut lines={PRED.map((t, i) => ({t, m: i === 0 || i === 7 ? '' : 's'}))} hl={[{at: '11.8s', a: 3, b: 6, c: LIL, until: 's1'}]} />
      <CodeCard x={100} y={FY} w={1020} s={s} gut lines={MEMO.map((t, i) => ({t, m: i === 2 ? 's' : i === 0 || i === 1 || i === 3 || i === 12 ? '' : 'e'}))}
        hl={[{at: 's1', a: 7, b: 11, c: BLUE, until: 's2'}, {at: 's2', a: 6, b: 6, c: M.ok, until: 's3'}]} />
      {/* the vault */}
      {S.on('9.9s') ? (
        <div style={{opacity: S.lin('9.9s', 12)}}>
          <Tx x={VX - 100} y={VY - R - 60} s={30} mn w={700} c={LIL} width={200} center>InvCell</Tx>
          <Vault x={VX} y={VY} r={R} slotGlow={S.on('22.6s') && !S.on('26.0s') ? 1 : S.on('29.0s') && !S.on('30.0s') ? 1 : 0}>
            {!embossOn && S.on('11.8s') ? <div style={{opacity: engr}}><Engraving lines={lines} /></div> : null}
          </Vault>
          {embossOn ? (
            <Fx x={VX - 170} y={VY - R + R * 0.34} w={340} h={R * 0.62} effects={[emboss({amount: ip(eT, [0, 0.4, 2.2, 2.6], [0, 0.9, 0.9, 0]), size: 10, lineWidth: 3, depth: 0.9, lightAngle: lerp(20, 320, clamp01(eT / 2.5)), angle: 0})]}>
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Engraving lines={lines} /></div>
            </Fx>
          ) : null}
          {S.on('18.6s') ? <Tx x={VX + 40} y={VY - R + R * 0.34 + R * 0.62 - 4} s={26} mn w={700} c={GOLD} o={S.lin('18.6s', 10)}>= 2</Tx> : null}
          <Illus x={VX + 60} y={VY + R + 10} at="9.9s" />
        </div>
      ) : null}
      {/* the first call: compute, store through the slot */}
      {S.on('21.8s') ? (
        <>
          <Svg><path d={`M${VX - 60},${slotY + 30} Q${1380},${820} 1460,860`} fill="none" stroke={BLUE} strokeWidth={4} strokeDasharray="4 10" opacity={S.lin('21.8s', 10)} /></Svg>
          <div style={{position: 'absolute', left: 1300, top: 850, padding: '6px 14px', borderRadius: 10, border: `2px solid ${BLUE}`, background: rgba(BLUE, 0.12), ...mono(24, C.text, 600), opacity: S.lin('21.8s', 10)}}>expensive_computation() ⇒ 2</div>
        </>
      ) : null}
      {S.on('22.6s') && store < 1 ? <Tx x={sp[0] - 60} y={sp[1] - 20} s={30} mn w={700} c={BLUE}>Some(2)</Tx> : null}
      {S.on('29.0s') ? <Tx x={lerp(VX - 20, 1730, ret)} y={slotY - 20 + 40 * ret} s={40} mn w={700} c={M.ok}>2</Tx> : null}
      {/* both routes meet at the same output */}
      {routes > 0 ? (
        <Svg>
          <path d={`M1110,${codeY(FY, s, 7)} C1250,${codeY(FY, s, 7) + 260} 1350,900 1450,880`} fill="none" stroke={BLUE} strokeWidth={4} strokeDasharray="6 10" opacity={routes} />
          <path d={`M1110,${codeY(FY, s, 6)} C1200,${codeY(FY, s, 6)} 1250,${slotY} ${VX - 120},${slotY}`} fill="none" stroke={M.ok} strokeWidth={5} opacity={routes} />
          <path d={`M${VX + 120},${slotY} L1720,${slotY + 40}`} fill="none" stroke={C.text} strokeWidth={5} opacity={routes} />
        </Svg>
      ) : null}
      <ResLine x={1180} y={960} at="s3" v={3} e={0} />
    </>
  );
};

// ---------------------------------------------------------------- F08 Your turn: read after write
const RAW = [
  'fn main() {',
  '    let cell = InvCell::<u64, spec_fn(u64) -> bool>::new(',
  '        5, Ghost(|v: u64| v == 5 || v == 13));',
  '    let r1 = &cell;',
  '    let r2 = &cell;',
  '    r1.set(13);',
  '    let y = r2.get();',
  '    assert(y == 13);',
  '}',
];
/** The pause cell: the vault from S3-1 with its rule `v == 5 || v == 13`, and two hands on its door. */
const PauseVault: React.FC<{VX: number; VY: number; R: number; post?: number; reach?: number; open?: number; r1o?: number; r2o?: number; children?: React.ReactNode}> = ({VX, VY, R, post = 0, reach = 0, open = 0, r1o = 1, r2o = 1, children}) => {
  const slotY = VY - R + 2 * R * 0.68;
  return (
    <>
      <Tx x={VX - 100} y={VY - R - 56} s={30} mn w={700} c={LIL} width={200} center>InvCell</Tx>
      <Vault x={VX} y={VY} r={R}><Engraving lines={['v == 5 || v == 13']} s={26} /></Vault>
      <Hand x={VX - R * 0.55} y={VY + R * 0.75} a={-50} label="r1" o={r1o} />
      <Hand x={lerp(VX + R * 0.55, VX + 40, reach)} y={lerp(VY + R * 0.75, slotY + 10, reach)} a={lerp(-130, -170, reach)} open={open} label="r2" o={r2o} />
      {post > 0 && post < 1 ? <Tx x={lerp(VX - R * 0.55, VX - 30, post)} y={lerp(VY + R * 0.75 - 70, slotY - 22, post)} s={36} mn w={700} c={BLUE}>13</Tx> : null}
      {children}
    </>
  );
};
export const F08: React.FC = () => {
  const S = useS();
  const VX = 1360, VY = 600, R = 180;
  return (
    <>
      <H color={LIL}>Your turn: read after write</H>
      <CodeCard x={100} y={250} w={880} s={24} gut lines={RAW.map((t, i) => ({t, m: i === 7 ? 'p' : i === 0 || i === 8 ? '' : 'e'}))}
        hl={[{at: '8.2s', a: 4, b: 4, until: '9.0s'}, {at: '9.0s', a: 5, b: 5, until: '11.8s'}, {at: '11.8s', a: 6, b: 6, until: '13.3s'}, {at: '13.3s', a: 7, b: 7, until: 's1'}, {at: 's1', a: 8, b: 8, until: '19.6s'}]}
        marks={[{at: '24.0s', line: 8, a: 4, b: 20, c: M.bad}]} />
      <PauseVault VX={VX} VY={VY} R={R} post={S.ease('11.8s', 24)} reach={S.ease('13.3s', 22)} r1o={S.lin('8.2s', 8)} r2o={S.lin('9.0s', 8)} />
      <Illus x={VX + 40} y={VY + R + 70} />
      <Question at="s1" y={860} w={1000}>You just wrote 13 through <span style={mono(30, BLUE, 700)}>r1</span>. Does <span style={mono(30, GOLD, 700)}>assert(y == 13)</span> verify?</Question>
      <Ring x={1760} y={160} />
      <ErrBlock x={100} y={620} w={880} s={24} at="25.1s" msg="assertion failed" src="    assert(y == 13);" caret={[11, 7]} label="assertion failed" results={[0, 1]} />
    </>
  );
};

// ---------------------------------------------------------------- F09 Some value that obeys the rule
/** Animation S3-3: the read opens on a chip of noise that narrows to the rule's two values; a 7 bounces off the
    engraving; the memo's rule is scraped down to Some(anything) and its promise fails; the rule is re-engraved. */
export const F09: React.FC = () => {
  const S = useS();
  const VX = 470, VY = 560, R = 170;
  const slotY = VY - R + 2 * R * 0.68;
  const nT = (S.f - S.at('3.2s')) / 30;
  const noiseOn = S.on('3.2s') && !S.on('5.6s');
  const amt = S.on('4.1s') ? ip(S.f, [S.at('4.1s'), S.at('5.4s')], [1, 0]) : 1;
  const flick = Math.floor(S.f / 4) % 2 ? '13' : '5';
  const chipTxt = !S.on('4.1s') ? '' : S.on('5.4s') ? '5 or 13' : flick;
  const seven = S.on('22.2s') ? clamp01((S.f - S.at('22.2s')) / 30) : 0;
  const sv = seven < 0.5 ? along([[1000, 400], [VX + 20, slotY]], seven * 2) : along([[VX + 20, slotY], [VX + 220, slotY + 120]], (seven - 0.5) * 2);
  const weak = S.lin('27.2s', 16);
  const again = S.lin('40.6s', 14);
  const mR = 130, MX = 1650, MY = 760;
  const memoLines = again > 0 ? ['None, or', 'Some(the right', 'answer)'] : weak > 0.5 ? ['None, or', 'Some(anything)'] : ['None, or', 'Some(the right', 'answer)'];
  const chip = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 230, height: 80, borderRadius: 14, background: '#4a505c', border: `3px solid ${LIL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(36, C.text, 700)}}>{chipTxt}</div>
  );
  return (
    <>
      <H color={LIL}>Some value that obeys the rule</H>
      <PauseVault VX={VX} VY={VY} R={R} reach={1} open={S.on('3.2s') ? 1 : 0} />
      {S.on('3.2s') ? (
        <Fx x={VX + 60} y={slotY + 90} w={230} h={80} effects={noiseOn ? [noise({amount: amt, seed: S.f})] : []}>{chip}</Fx>
      ) : null}
      {S.on('3.2s') ? <Tx x={VX + 60} y={slotY + 176} s={24} c={C.dim}>y</Tx> : null}
      {!S.on('10.4s', 24) ? <Tx x={VX - R * 0.55 - 120} y={VY + R * 0.75 - 90} s={34} mn w={700} c={rgba(BLUE, 0.5)} o={S.on('10.4s') ? 1 - S.lin('10.4s', 24) : 0.8}>13</Tx> : null}
      <Illus x={760} y={300} />
      {/* s1 */}
      {S.on('14.2s') ? <Tx x={1000} y={280} s={28} mn w={700}>{'assert(y == 5 || y == 13);'.slice(0, Math.round(26 * S.lin('14.2s', 20)))}</Tx> : null}
      <Mark x={1460} y={270} kind="ok" at="15.9s" s={50} />
      {/* s2 */}
      {S.on('s2') ? <Tx x={1000} y={370} s={28} mn w={700} o={S.lin('s2', 10)}>cell.set(7);</Tx> : null}
      {S.on('22.2s') && seven < 1 ? <Tx x={sv[0]} y={sv[1] - 24} s={40} mn w={700} c={M.bad} o={1 - Math.max(0, seven - 0.7) * 3}>7</Tx> : null}
      <Msg x={1240} y={360} at="23.6s" t="precondition not satisfied" />
      {/* s3: the memo's rule weakened */}
      {S.on('s3') ? (
        <div style={{opacity: S.lin('s3', 12)}}>
          <Vault x={MX} y={MY} r={mR}>
            <div style={{position: 'relative'}}>
              <Engraving lines={memoLines} s={24} />
              {weak > 0 && weak < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: 30, height: 60, background: `repeating-linear-gradient(-20deg, ${rgba(C.slate, 0.9)} 0 6px, transparent 6px 12px)`, opacity: Math.sin(weak * Math.PI)}} /> : null}
            </div>
          </Vault>
          <Tx x={MX - 100} y={MY - mR - 50} s={26} mn w={700} c={LIL} width={200} center>the memo</Tx>
        </div>
      ) : null}
      {S.on('29.0s') ? <Tx x={1000} y={490} s={24} mn w={700} c={C.text} o={S.lin('29.0s', 10)}>ensures res == result_of_computation(),</Tx> : null}
      {S.on('32.0s') ? <div style={{position: 'absolute', left: 1000 + 8 * 14.4, top: 524, width: 30 * 14.4 * S.ease('32.0s', 12), height: 4, background: M.bad}} /> : null}
      <Msg x={1000} y={540} at="32.4s" t="postcondition not satisfied" sub={['failed this postcondition']} />
      {/* s4 */}
      <In at="s4" x={100} y={900} w={1400}><Tx x={0} y={0} s={32} w={700} width={1400}>Every write must obey the rule, and in exchange, every read does.</Tx></In>
      <In at="40.6s" x={100} y={950} w={1400}><Tx x={0} y={0} s={32} w={800} c={LIL} width={1400}>The rule is all you know: make it say what you need.</Tx></In>
    </>
  );
};
