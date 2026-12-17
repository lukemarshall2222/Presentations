// Chapters 6 and 7: what prove does and what the answers mean; recap.
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {W, Code, GoalChip, Fx, Badge, Lbl, Txt, CodeBox, lineY, colX, Desk, lerp, clamp01, type Status} from './_shared';
import {KEY} from './a';

// ---------------------------------------------------------------- S0601 Ten steps from file to verdict
const STEPS = [
  'command line', 'configuration', 'plugins', 'parse + type-check\n(modules → theories, VCs as goals)', 'select goals → tasks',
  'transformations, in order', '--sub-goal filter', 'driver: translate for this prover', 'call prover · or print task (-D)', '--check-ce',
];
const BW = 470, BG = 60, BX0 = 120, FH = 600, BY = 40, BH = 230;
const bx = (k: number) => BX0 + k * (BW + BG);
const FOOT = {x: bx(10), w: 980};
const FW = FOOT.x + FOOT.w + 200;
/** Camera offset that centres box k (k = 10 is the footer). */
const camAt = (k: number) => (k >= 10 ? FOOT.x + FOOT.w / 2 : bx(k) + BW / 2) - 960;
const MONO_F = {fontFamily: MONO};
export const S0601: React.FC = () => {
  const S = useS();
  if (STEPS.length !== 10) throw new Error('ten steps');
  const marks: [string, number][] = [['c1', 0], ['c2', 1], ['c3', 2], ['c4', 3], ['c5', 4], ['c6', 5], ['c7', 6], ['c8', 7], ['c9', 8], ['c10', 9], ['print', 8], ['limit', 10]];
  let D = camAt(0), cur = 0;
  for (const [k, b] of marks) { if (S.on(k)) { const prev = D; D = lerp(prev, camAt(b), S.ease(k, 22)); cur = b; } }
  // the G2 slip rides in the current box
  const slipBox = Math.min(cur, 9);
  const split = S.on('c6', 10);
  const relet = S.on('c8', 12);
  const fork = S.ease('print', 20, 2);
  const sx = bx(slipBox) + BW / 2;
  const slip = (dx: number, label: string, mono: boolean, key: string) => (
    <div key={key} style={{position: 'absolute', left: sx - 95 + dx, top: BY + BH - 80, width: 190, height: 52, whiteSpace: 'nowrap', borderRadius: mono ? 2 : 10, background: '#efe6cf', border: `3px solid ${C.gold}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono ? MONO : FONT, fontSize: 24, fontWeight: 800, color: '#3a2c14'}}>{label}</div>
  );
  const form = (
    <div style={{position: 'relative', width: FW, height: FH, color: C.text, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: BX0 - 50, top: 0, width: FOOT.x + FOOT.w - BX0 + 100, height: FH - 20, borderRadius: 18, background: '#ece6d6', border: '4px solid #b8a984'}} />
      {STEPS.map((t, k) => (
        <div key={k} style={{position: 'absolute', left: bx(k), top: BY, width: BW, height: BH, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${k === cur && S.on('c1') ? '#2f6fd6' : '#a89a78'}`, background: k === cur && S.on('c1') ? '#dfe8f8' : '#f6f1e4', padding: '18px 22px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{display: 'inline-flex', width: 46, height: 46, borderRadius: 23, background: '#2a3358', color: '#f6f1e4', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700}}>{k + 1}</span>
            <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#1d2440', lineHeight: 1.15, whiteSpace: 'pre-line'}}>{t.split('\n')[0]}</span>
          </div>
          {t.includes('\n') ? <div style={{marginTop: 8, fontFamily: FONT, fontSize: 26, color: '#4a5270'}}>{t.split('\n')[1]}</div> : null}
        </div>
      ))}
      {/* arrows between boxes */}
      {STEPS.slice(0, 9).map((_, k) => <div key={k} style={{position: 'absolute', left: bx(k) + BW + 8, top: BY + BH / 2 - 3, width: BG - 22, height: 6, background: '#8a7a58'}} />)}
      {/* the slip(s) */}
      {S.on('c1') ? (split ? [slip(-100, relet ? '(assert …)' : 'G2 · part 1', relet, 'a'), slip(100, relet ? '(assert …)' : 'G2 · part 2', relet, 'b')]
        : slip(0, 'G2', false, 'g')) : null}
      {/* box 9 forks: call the prover, or print the task */}
      {fork > 0 ? <>
        <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${bx(8) + BW / 2},${BY + BH} V${BY + BH + 60} H${bx(8) + 80} V${BY + BH + 100}`} stroke="#2a3358" strokeWidth={5} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - fork} />
          <path d={`M${bx(8) + BW / 2},${BY + BH + 60} H${bx(8) + BW - 80} V${BY + BH + 100}`} stroke="#2a3358" strokeWidth={5} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - fork} />
        </svg>
        <div style={{position: 'absolute', left: bx(8) - 10, top: BY + BH + 108, opacity: fork}}><Desk x={0} y={0} w={180} name="prover" ink="#1d2440" /></div>
        <div style={{position: 'absolute', left: bx(8) + BW - 230, top: BY + BH + 108, width: 290, height: 150 * fork, overflow: 'hidden', background: '#fffdf6', border: '2px solid #a89a78', borderTop: 'none',
          fontFamily: MONO, fontSize: 24, color: '#1d2440', padding: '6px 12px', boxSizing: 'border-box', lineHeight: 1.3}}>
          <div style={MONO_F}>(declare-fun …)</div><div style={MONO_F}>(assert …)</div><div style={MONO_F}>(check-sat)</div>
        </div>
        <div style={{position: 'absolute', left: bx(8) + BW - 220, top: BY + BH + 266, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#4a5270', opacity: fork}}>-D: printed, not sent</div>
      </> : null}
      {/* the footer strip */}
      <div style={{position: 'absolute', left: FOOT.x, top: BY, width: FOOT.w, height: BH + 40, boxSizing: 'border-box', borderRadius: 10, border: '3px dashed #a89a78', background: '#f6f1e4', padding: '20px 28px', fontFamily: FONT, fontSize: 28, color: '#1d2440', lineHeight: 1.5}}>
        <div style={{fontFamily: FONT, fontWeight: 800, color: '#1d2440'}}><span style={{fontFamily: MONO}}>--timelimit</span> 10 s by default (0 = no limit)</div>
        <div style={{fontFamily: FONT, color: '#1d2440'}}><span style={{fontFamily: MONO}}>--stepslimit</span>, <span style={{fontFamily: MONO}}>--memlimit</span>: none by default</div>
        <div style={{fontFamily: FONT, color: '#1d2440'}}><span style={{fontFamily: MONO}}>--json</span>, <span style={{fontFamily: MONO}}>--color</span>: output formats</div>
      </div>
    </div>
  );
  return (
    <>
      <H color={C.gold}>Ten steps from file to verdict</H>
      <div style={{position: 'absolute', left: 0, top: 300, width: 1920, height: FH, overflow: 'hidden'}}>
        <Fx x={0} y={0} w={FW} h={FH} effects={[xyTranslate({x: -D, y: 0})]}>{form}</Fx>
      </div>
      <Badge x={1630} y={250} t="illustration" />
      <Lbl at="c1" x={100} y={940} s={28} c={C.dim}>{cur >= 10 ? 'and the limits, by default' : `step ${cur + 1} of 10`}</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0602 Eight answers, three meanings
const ANS: {k: string; n: string; m: string; st: Status; bin: number; slot: number}[] = [
  {k: 'valid', n: 'Valid', m: 'proved in the given context', st: 'proved', bin: 0, slot: 0},
  {k: 'invalid', n: 'Invalid', m: 'known not provable: the goal is wrong', st: 'invalid', bin: 1, slot: 0},
  {k: 'unknown', n: 'Unknown', m: 'the prover stopped searching', st: 'unknown', bin: 2, slot: 0},
  {k: 'limits', n: 'Timeout', m: 'hit the time limit', st: 'timeout', bin: 2, slot: 1},
  {k: 'limits', n: 'OutOfMemory', m: 'hit the memory limit', st: 'unknown', bin: 2, slot: 2},
  {k: 'limits', n: 'StepLimitExceeded', m: 'hit the step limit', st: 'unknown', bin: 2, slot: 3},
  {k: 'failure', n: 'Failure', m: 'the prover reported one', st: 'unknown', bin: 2, slot: 4},
  {k: 'high', n: 'HighFailure', m: 'the call failed, or the output matched nothing', st: 'unknown', bin: 2, slot: 5},
];
const BINS = [
  {t: 'proved', x: 100, w: 360, c: W.proved}, {t: 'disproved', x: 500, w: 360, c: W.invalid}, {t: 'no verdict', x: 900, w: 920, c: W.unknown},
];
const BIN_Y = 560, CWD = 430, CHT = 126, CW1 = 320;
const slotXY = (bin: number, slot: number) => bin < 2 ? [BINS[bin].x + (BINS[bin].w - CW1) / 2, BIN_Y + 24] : [BINS[2].x + 20 + (slot % 2) * (CWD + 20), BIN_Y + 16 + Math.floor(slot / 2) * (CHT + 12)];
const GLYPH: Record<Status, string> = {proved: '✓', unknown: '?', invalid: '✗', timeout: '◷', pending: '·'};
const COL: Record<Status, string> = {proved: W.proved, unknown: W.unknown, invalid: W.invalid, timeout: W.timeout, pending: C.line};
export const S0602: React.FC = () => {
  const S = useS();
  if (ANS.length !== 8) throw new Error('eight answers');
  const limIdx = (i: number) => ANS.slice(0, i).filter(a => a.k === 'limits').length;
  // "unknown is not false": the card lifts, hovers by the disproved bin, settles back
  const lift = S.ease('notfalse', 18), back = S.ease('notfalse', 20, 46);
  return (
    <>
      <H color={C.amber}>Eight answers, three meanings</H>
      {BINS.map((b, i) => (
        <React.Fragment key={b.t}>
          <div style={{position: 'absolute', left: b.x, top: BIN_Y, width: b.w, height: 1000 - BIN_Y, boxSizing: 'border-box', borderRadius: '0 0 22px 22px', border: `4px solid ${rgba(b.c, 0.8)}`, borderTop: 'none',
            background: `linear-gradient(180deg, transparent, ${rgba(b.c, i === 2 && S.on('six') ? 0.16 : 0.08)})`, opacity: S.lin(0, 12, i * 4)}} />
          <Lbl at={0} d={i * 4} x={b.x + b.w / 2} y={BIN_Y - 46} s={30} c={b.c} center>{b.t}</Lbl>
        </React.Fragment>
      ))}
      {ANS.map((a, i) => {
        const d = a.k === 'limits' ? limIdx(i) * 12 : 0;
        if (!S.on(a.k, d)) return null;
        const p = S.sp(a.k, d, {damping: 13, stiffness: 120});
        let [x, y] = slotXY(a.bin, a.slot);
        y = lerp(160, y, p);
        if (a.n === 'Unknown' && S.on('notfalse')) {
          const hx = 880 - CWD / 2, hy = BIN_Y - 170;
          x = lerp(lerp(x, hx, lift), x, back);
          y = lerp(lerp(y, hy, lift), y, back) + Math.sin((S.f - S.at('notfalse')) / 5) * 6 * lift * (1 - back);
        }
        return <div key={a.n} style={{position: 'absolute', left: x, top: y, width: a.bin < 2 ? CW1 : CWD, height: a.bin < 2 ? 150 : CHT, boxSizing: 'border-box', borderRadius: 14, background: C.panel2, border: `3px solid ${COL[a.st]}`, padding: '10px 16px', color: C.text,
          opacity: Math.min(1, p * 2), boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <span style={{display: 'inline-flex', flexShrink: 0, width: 34, height: 34, borderRadius: 17, background: COL[a.st], color: C.bg, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 24}}>{GLYPH[a.st]}</span>
            <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.text, whiteSpace: 'nowrap'}}>{a.n}</span>
          </div>
          <div style={{marginTop: 6, fontFamily: FONT, fontSize: 24, color: C.dim, lineHeight: 1.2}}>{a.m}</div>
        </div>;
      })}
      <Lbl at="notfalse" d={6} x={960} y={250} s={44} c={W.unknown} center>unknown ≠ false</Lbl>
      <Lbl at="notfalse" d={40} x={960} y={312} s={30} c={C.dim} center>only Invalid says the goal is wrong</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0603 When there's a counterexample
const CE = `let f (x: int) : int
  ensures { result < 10 }
= x * 3 + 1`;
const CEP = {x: 100, y: 270, w: 1100, s: 36};
// the model note: x = 3 gives result 10, which breaks result < 10
if (3 * 3 + 1 !== 10 || 10 < 10) throw new Error('counterexample');
const OUTC = [
  {k: 'k1', t: 'the program fails', big: true, c: W.invalid},
  {k: 'k2', t: 'a contract is too weak', big: true, c: W.unknown},
  {k: 'k3', t: 'either of those', c: C.slate},
  {k: 'k4', t: 'no good counterexample', c: C.slate},
  {k: 'k5', t: "couldn't be verified: shown with a warning", c: C.slate},
];
export const S0603: React.FC = () => {
  const S = useS();
  const fly = S.ease('model', 26);
  const nx = lerp(1560, colX(CEP.x, CEP.s, 21) + 30, fly), ny = lerp(370, lineY(CEP.y, CEP.s, 0) - 4, fly);
  // the run: line 0 (x = 3), line 2 (result = 10), then the postcondition on line 1 fails
  const steps = [0, 2, 1];
  const stepVals = ['x = 3', 'result = 10', '10 < 10 is false'];
  const si = S.on('run') ? Math.min(2, Math.floor((S.f - S.at('run')) / 26)) : -1;
  const failed = si === 2 && S.f - S.at('run') > 60;
  return (
    <>
      <H color={W.invalid}>When there's a counterexample</H>
      <CodeBox x={CEP.x} y={CEP.y} w={CEP.w} code={CE} size={CEP.s} tag="illustration" hl={si >= 0 ? [steps[si] + 1] : []} hlColor={si === 2 ? W.invalid : C.teal} />
      <In at={0} d={6} x={1500} y={290} from="fade"><Desk x={0} y={0} w={220} name="prover" /></In>
      {S.on('model') ? <div style={{position: 'absolute', left: nx, top: ny, padding: '6px 18px', borderRadius: 8, background: '#f7e7a6', border: `3px solid ${C.gold}`, transform: `rotate(${(1 - fly) * 10 - 3}deg)`,
        fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#2c2208'}}>x = 3</div> : null}
      <Lbl at="model" d={10} x={1610} y={430} s={26} c={C.dim} center>a model: values that break the goal</Lbl>
      <Lbl at="pot" x={colX(CEP.x, CEP.s, 21) + 170} y={lineY(CEP.y, CEP.s, 0) + 6} s={26} c={C.gold}>← potential counterexample</Lbl>
      {si >= 0 ? <div style={{position: 'absolute', left: CEP.x - 44, top: lineY(CEP.y, CEP.s, steps[si]) + 4, fontFamily: FONT, fontSize: 36, color: si === 2 ? W.invalid : C.teal}}>▶</div> : null}
      {si >= 0 ? stepVals.slice(0, si + 1).map((v, i) => <Lbl key={i} at="run" d={i * 26} x={CEP.x + CEP.w + 40} y={CEP.y + 236 + i * 46} s={28} c={i === 2 ? W.invalid : C.teal} mono>{v}</Lbl>) : null}
      {failed ? <Svg><line x1={colX(CEP.x, CEP.s, 12)} y1={lineY(CEP.y, CEP.s, 1) + CEP.s * 1.25} x2={colX(CEP.x, CEP.s, 12) + 11 * CEP.s * 0.6 * S.ease('run', 12, 60)} y2={lineY(CEP.y, CEP.s, 1) + CEP.s * 1.25} stroke={W.invalid} strokeWidth={5} strokeLinecap="round" /></Svg> : null}
      <Lbl at="run" d={70} x={CEP.x} y={CEP.y + 290} s={28} c={C.dim}>--check-ce: run it, checking assertions on the way</Lbl>
      {OUTC.map((o, i) => {
        const w = o.big ? 400 : 290, h = o.big ? 200 : 160;
        const x = 100 + [0, 420, 840, 1150, 1460][i];
        const p = S.sp(o.k);
        if (!S.on(o.k)) return null;
        return <div key={o.k} style={{position: 'absolute', left: x, top: 990 - h - (1 - p) * 40, width: o.big ? 400 : 300, height: h, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${o.c}`, background: C.panel2,
          padding: '18px 20px', opacity: Math.min(1, p * 1.6), transform: `rotate(${(1 - p) * (i - 2) * 6}deg)`, transformOrigin: '50% 100%', fontFamily: FONT, fontSize: o.big ? 32 : 26, fontWeight: 700, color: C.text, lineHeight: 1.25}}>{o.t}</div>;
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0701 The loop you'll live in
const STEP_CARDS = [
  {k: 's1', t: 'install (+ provers)', x: 160, y: 250},
  {k: 's2', t: 'why3 config', x: 760, y: 236},
  {k: 's3', t: 'goals in theories', x: 1360, y: 250},
  {k: 's4', t: 'prove: ide or why3 prove', x: 1360, y: 850},
  {k: 's5', t: 'split · fix the file', x: 760, y: 866},
  {k: 's6', t: 'session + replay', x: 160, y: 850},
];
const Icon: React.FC<{i: number}> = ({i}) => {
  const c = C.gold;
  const g = [
    <g key={0}><rect x={6} y={18} width={52} height={36} rx={4} fill="#c9b48c" stroke="#8a6f48" strokeWidth={4} /><rect x={2} y={10} width={60} height={10} rx={3} fill="#a88c5f" transform="rotate(-12 2 20)" /></g>,
    <g key={1}><path d="M4,56 A28,28 0 0 1 60,56 Z" fill={rgba(W.proved, 0.2)} stroke={C.line} strokeWidth={3} /><line x1={32} y1={56} x2={52} y2={34} stroke={W.proved} strokeWidth={5} /></g>,
    <g key={2}><line x1={10} y1={6} x2={22} y2={22} stroke={c} strokeWidth={3} /><rect x={16} y={20} width={42} height={26} rx={6} fill={rgba(c, 0.2)} stroke={c} strokeWidth={3} transform="rotate(14 16 20)" /></g>,
    <g key={3}><rect x={6} y={10} width={52} height={44} rx={4} fill="none" stroke={C.slate} strokeWidth={3} /><rect x={12} y={30} width={40} height={20} rx={3} fill={rgba(C.blue, 0.4)} stroke={C.blue} strokeWidth={3} /><line x1={26} y1={40} x2={38} y2={40} stroke={C.text} strokeWidth={3} /></g>,
    <g key={4}><path d="M32,60 V36 M32,36 Q20,22 8,8 M32,36 Q44,22 56,8" stroke={C.slate} strokeWidth={6} fill="none" strokeLinecap="round" /></g>,
    <g key={5}><rect x={8} y={8} width={48} height={48} rx={4} fill="#e9dfc8" stroke="#6b4f34" strokeWidth={4} /><rect x={8} y={8} width={10} height={48} fill="#6b4f34" /></g>,
  ][i];
  return <svg width={64} height={64} style={{flexShrink: 0}}>{g}</svg>;
};
export const S0701: React.FC = () => {
  const S = useS();
  const move = S.ease(0, 30, 6);
  const pulse = S.on('nono') ? Math.sin(Math.PI * clamp01((S.f - S.at('nono')) / 20)) : 0;
  return (
    <>
      <H color={W.proved}>The loop you'll live in</H>
      <Svg>
        {STEP_CARDS.map((c, i) => {
          const n = STEP_CARDS[(i + 1) % 6];
          if (!S.on(n.k) && i < 5) return null;
          if (i === 5 && !S.on('s6')) return null;
          const a = {x: c.x + 200, y: c.y + 55}, b = {x: n.x + 200, y: n.y + 55};
          const vertical = Math.abs(a.x - b.x) < 10;
          const x1 = vertical ? a.x + (i === 2 ? 0 : 0) : a.x + (b.x > a.x ? 210 : -210), y1 = vertical ? a.y + (b.y > a.y ? 60 : -60) : a.y;
          const x2 = vertical ? b.x : b.x + (b.x > a.x ? -210 : 210), y2 = vertical ? b.y + (b.y > a.y ? -60 : 60) : b.y;
          return <path key={i} d={`M${x1},${y1} L${x2},${y2}`} stroke={rgba(C.slate, 0.6)} strokeWidth={4} strokeDasharray="10 8" fill="none" opacity={S.lin(i === 5 ? 's6' : n.k, 12, 10)} />;
        })}
      </Svg>
      {STEP_CARDS.map((c, i) => (
        <In key={c.k} at={c.k} x={c.x} y={c.y} from="pop">
          <div style={{width: 400, height: 110, boxSizing: 'border-box', borderRadius: 18, background: C.panel2, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', color: C.text}}>
            <Icon i={i} />
            <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, lineHeight: 1.15}}>{c.t}</span>
          </div>
        </In>
      ))}
      {/* the chip key, from the corner to the centre */}
      <div style={{position: 'absolute', left: lerp(1590, 750, move), top: lerp(836, 460, move), transform: `scale(${lerp(0.55, 1, move)})`, transformOrigin: '0 0', color: C.text}}>
        <div style={{padding: '18px 24px', borderRadius: 18, background: rgba(C.panel, 0.9), border: `2px solid ${C.line}`}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 14, color: C.text}}>
            {KEY.map(k => (
              <div key={k.st} style={{transform: k.st === 'unknown' ? `scale(${1 + 0.12 * pulse})` : undefined, transformOrigin: '0 50%'}}>
                <GoalChip name={k.st === 'unknown' && S.on('nono', 8) ? 'unknown, not no' : k.word} status={k.st} size={28} style={k.st === 'unknown' && pulse > 0 ? {boxShadow: `0 0 ${30 * pulse}px ${rgba(W.unknown, 0.8)}`} : undefined} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
