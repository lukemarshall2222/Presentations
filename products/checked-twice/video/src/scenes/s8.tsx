// Scenes for section 8: Down to the metal (S8-1 … S8-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Lock, LockI, EvCard, Rig, RRow, Verdict, Ladder, lerp, clamp01, bump, mix, txt} from '../motifs';

// ------------------------------------------------------------ S8-1: three readouts that snap to what the Kernel's state calls for
const ENTRIES: [string, string][] = [['supervisor call', '4.88s'], ['interrupt', '6.16s'], ['time base', '7.04s'], ['fault', '8.00s'], ['boot', '8.72s']];
const Readout: React.FC<{y: number; t: string; k: string; tgt: number; S: any; col?: string; swatch?: string}> = ({y, t, k, tgt, S, col = C.copper, swatch}) => {
  const on = S.on(k);
  const sw = on ? S.sp(k, 0, {damping: 7, stiffness: 90}) : 0;
  const v = on ? lerp(0.1, tgt, sw) : 0.1;
  return (
    <In at="17.12s" x={1240} y={y} w={580} h={120} from="left">
      <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${on ? col : C.line}`, background: C.panel, padding: '10px 18px', position: 'relative'}}>
        <div style={{...txt(26, 700, C.text)}}>{t}</div>
        <div style={{position: 'absolute', left: 18, right: 18, top: 70, height: 10, borderRadius: 5, background: rgba(C.text, 0.1)}} />
        <div style={{position: 'absolute', left: 18 + tgt * 540 - 3, top: 56, width: 6, height: 38, background: C.text, borderRadius: 3}} />
        <div style={{position: 'absolute', left: Math.min(18 + tgt * 540 - 50, 440), top: 88, ...txt(22, 600, C.dim)}}>called for</div>
        <div style={{position: 'absolute', left: 18 + v * 540 - 12, top: 62, width: 24, height: 26, borderRadius: 6, background: swatch && on && sw > 0.9 ? swatch : col}} />
      </div>
    </In>
  );
};
export const F35: React.FC = () => {
  const S = useS();
  const pulse = S.on('17.12s') ? clamp01((S.f - S.at('17.12s')) / 20) : 0;
  return (
    <>
      <H color={C.copper}>Entry cores over a hardware model</H>
      <In at="1.84s" x={600} y={380} w={420} h={140} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `4px solid ${S.on('36.56s') ? C.green : C.copper}`, background: rgba(C.copper, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 800, C.text)}}>entry cores</div>
      </In>
      <In at="1.84s" d={6} x={560} y={540} w={500} h={60} from="up">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.slate)}}>hardware model</div>
      </In>
      <Svg>
        {ENTRIES.map(([t, k], i) => <Arrow key={t} x1={360} y1={290 + i * 70} x2={592} y2={400 + i * 25} at={k} color={C.copper} w={4} />)}
        {pulse > 0 && pulse < 1 ? <circle cx={lerp(1030, 1230, pulse)} cy={450} r={12} fill={C.copper} /> : null}
        <Arrow x1={1030} y1={450} x2={1230} y2={450} at="17.12s" color={rgba(C.copper, 0.6)} w={3} />
      </Svg>
      {ENTRIES.map(([t, k], i) => <Lb key={t} at={k} x={100} y={270 + i * 70} s={28} c={C.text} wt={600} w={250} right>{t}</Lb>)}
      <Lb at="15.44s" x={600} y={620} s={34} c={C.verus} wt={800} mono>489 verified</Lb>
      <Readout y={240} t="priority mask" k="18.80s" tgt={0.62} S={S} />
      <Readout y={380} t="vector pended: the selected Task's" k="22.48s" tgt={0.36} S={S} />
      <Readout y={520} t="memory view: the dispatched Job's Partition's" k="25.36s" tgt={0.8} S={S} swatch={C.sky} />
      <EvCard x={1080} y={690} w={740} s={26} at="29.04s" ac="29.04s" ah="29.04s" aa="29.52s" claim="After every entry, the priority mask, the pended vector and the memory view are what the Kernel's state calls for." how={['verus', 'lean', 'kani']} />
      {/* a Partition that runs out of stack at dispatch */}
      <Svg>
        <G at="32.88s">
          <rect x={120} y={760} width={420} height={200} rx={16} fill={rgba(C.sand, 0.08)} stroke={C.sand} strokeWidth={3} />
          <Tx x={140} y={800} s={26} c={C.sand} a="start" mono>part1</Tx>
          <rect x={460} y={780} width={50} height={160} rx={6} fill={rgba(C.sand, 0.75)} />
          <Tx x={485} y={994} s={22} c={C.dim}>stack: full</Tx>
        </G>
        <Arrow x1={960} y1={856} x2={560} y2={856} at="32.88s" color={C.copper} w={5} />
        {S.on('34.96s') ? <g transform="translate(330,870)" opacity={S.lin('34.96s', 8)}>{[0, 45, 90, 135].map(a => <line key={a} x1={-26 * Math.cos(a * Math.PI / 180)} y1={-26 * Math.sin(a * Math.PI / 180)} x2={26 * Math.cos(a * Math.PI / 180)} y2={26 * Math.sin(a * Math.PI / 180)} stroke={C.red} strokeWidth={6} strokeLinecap="round" />)}</g> : null}
      </Svg>
      <Lb at="32.88s" x={600} y={806} s={26} c={C.copper} wt={700}>dispatch</Lb>
      <Lb at="34.96s" x={600} y={878} s={28} c={C.red} wt={700}>the Partition's fault</Lb>
      <Lb at="36.56s" x={600} y={924} s={28} c={C.green} wt={700}>not the Kernel's</Lb>
    </>
  );
};

// ------------------------------------------------------------ S8-2: a call tree followed down to its padlocked leaves
const LEAVES = ['apply', 'ram_read', 'ram_write', 'now', 'cycles', '…', '…', '…', '…', '…', 'read', 'write', 'write_u8'];
const OPS = ['one instruction', 'volatile read', 'volatile write'];
export const F36: React.FC = () => {
  const S = useS();
  const lx = (i: number) => 110 + i * 132;
  const LY = 690;
  const greenK = ['24.40s', '27.52s', '32.16s', '34.00s'];
  const g = (i: number) => S.on(greenK[i]);
  return (
    <>
      <H color={C.copper}>The edge of the proofs: trusted leaves</H>
      <Svg>
        <G at="0.48s">
          <rect x={560} y={240} width={300} height={64} rx={12} fill={rgba(C.copper, 0.18)} stroke={C.copper} strokeWidth={3} />
          <Tx x={710} y={282} s={26} c={C.text}>entry core</Tx>
        </G>
        {[0, 1, 2].map(i => (
          <G key={i} at="0.48s" d={8 + i * 3}>
            <line x1={710} y1={304} x2={260 + i * 360} y2={380} stroke={g(0) ? C.green : C.copper} strokeWidth={3} />
            <rect x={170 + i * 360} y={380} width={180} height={58} rx={10} fill={rgba(g(0) ? C.green : C.copper, 0.14)} stroke={g(0) ? C.green : C.copper} strokeWidth={3} />
            <Tx x={260 + i * 360} y={418} s={24} c={C.text}>driver</Tx>
            <line x1={260 + i * 360} y1={438} x2={710} y2={500} stroke={g(1) ? C.green : C.copper} strokeWidth={3} />
          </G>
        ))}
        <G at="0.48s" d={18}>
          <rect x={540} y={500} width={340} height={58} rx={10} fill={rgba(g(2) || g(3) ? C.green : C.copper, 0.14)} stroke={g(2) || g(3) ? C.green : C.copper} strokeWidth={3} />
          <Tx x={710} y={538} s={24} c={C.text} mono>Cm4Hw (hardware trait)</Tx>
        </G>
        {LEAVES.map((l, i) => S.on(i < 10 ? '3.84s' : '6.40s', (i % 10) * 2) ? (
          <g key={i} opacity={S.lin(i < 10 ? '3.84s' : '6.40s', 8, (i % 10) * 2)}>
            <line x1={710} y1={558} x2={lx(i) + 58} y2={LY} stroke={rgba(C.copper, 0.5)} strokeWidth={2} />
            <rect x={lx(i)} y={LY} width={118} height={64} rx={8} fill={C.panel2} stroke={rgba(C.text, 0.5)} strokeWidth={2} />
            <Tx x={lx(i) + 59} y={LY + 30} s={l.length > 8 ? 19 : 22} c={C.text} mono w={600}>{l}</Tx>
            {S.on('20.00s') ? <g opacity={S.lin('20.00s', 8, i)}><rect x={lx(i) + 2} y={LY + 70} width={114} height={30} rx={6} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={1.5} /><Tx x={lx(i) + 59} y={LY + 92} s={22} c={C.text} mono>rig test</Tx></g> : null}
          </g>
        ) : null)}
        {S.on('11.84s') ? <line x1={90} y1={LY + 4} x2={90 + 1760 * S.ease('11.84s', 16)} y2={LY + 4} stroke={C.text} strokeWidth={3} strokeDasharray="12 8" /> : null}
        {S.on('13.04s') ? <rect x={90} y={LY + 112} width={1760} height={190} rx={12} fill={rgba(C.dim, 0.12 * S.lin('13.04s', 10))} /> : null}
        {S.on('18.00s') ? LEAVES.map((_, i) => <Lock key={i} x={lx(i) + 104} y={LY - 4 - 30 * (1 - S.ease('18.00s', 10, i))} s={1} o={S.lin('18.00s', 6, i)} />) : null}
      </Svg>
      <Lb at="8.64s" x={110} y={LY + 122} s={26} c={C.dim} wt={600}>each one: a single register access, or a single instruction</Lb>
      <Lb at="13.04s" x={110} y={LY + 172} s={30} c={C.dim} wt={700}>below the line: nothing for a Rust prover to read</Lb>
      <Lb at="18.00s" x={110} y={LY + 228} s={28} c={C.trust} wt={700}>stated as one step of the model, and trusted</Lb>
      <Lb at="20.00s" x={1000} y={LY + 228} s={28} c={C.slate} wt={700}>each has a rig test</Lb>
      <div style={{position: 'absolute', left: 1260, top: 250, width: 600, display: 'flex', flexDirection: 'column', gap: 14}}>
        {S.on('21.28s') ? <div style={{...txt(26, 700, C.dim), opacity: S.lin('21.28s', 8)}}>just above the line, proved:</div> : null}
        {(['driver register writes', 'action → driver = the model\'s step', 'no priority changed after boot', 'no Kernel vector disabled']).map((t, i) => g(i) ? (
          <div key={t} style={{opacity: S.lin(greenK[i], 8)}}><Pill c={C.green} s={26}>{t}</Pill></div>
        ) : null)}
      </div>
    </>
  );
};

// ------------------------------------------------------------ S8-3: drop-test targets; the chip's record landing in the model's ring
const RULES: [string, string][] = [['priority encoding', '4.60s'], ['priority mask', '6.00s'], ['arbitration', '8.32s'], ['exception stacking', '10.32s'], ['region matching', '12.60s'], ['timer compare', '13.88s']];
const UNTESTED = [7, 9, 12];
export const F37: React.FC = () => {
  const S = useS();
  const cx = (i: number) => 120 + (i % 5) * 236, cy = (i: number) => 290 + Math.floor(i / 5) * 140;
  const green = S.on('32.32s');
  return (
    <>
      <H color={C.slate}>The hardware model, tested against the chip</H>
      <Rig x={90} y={236} w={1220} h={480} at="23.36s" cmd="hardware-model differential tests" from="fade">
        <div />
      </Rig>
      {Array.from({length: 15}, (_, i) => {
        if (!S.on('1.36s', i)) return null;
        const name = i < 6 ? (S.on(RULES[i][1]) ? RULES[i][0] : '') : i === 14 ? (S.on('15.28s') ? 'EasyDMA footprint' : '') : (S.on('15.28s') ? '…' : '');
        const ok = green && i !== 14;
        return (
          <div key={i} style={{position: 'absolute', left: cx(i), top: cy(i), width: 216, height: 120, boxSizing: 'border-box', borderRadius: 12, opacity: S.lin('1.36s', 8, i),
            border: `2.5px solid ${ok ? C.green : rgba(C.slate, 0.7)}`, background: ok ? rgba(C.green, 0.1) : C.panel, padding: '8px 12px', ...txt(22, 700, C.text)}}>
            {name}
            {UNTESTED.includes(i) && S.on('35.04s') ? <div style={{position: 'absolute', left: 12, top: 40, ...txt(22, 700, C.amber, true), opacity: S.lin('35.04s', 8)}}>{['HW-04', 'HW-09', 'HW-14'][UNTESTED.indexOf(i)]}</div> : null}
          </div>
        );
      })}
      <Svg>
        {/* rings where the model says the result must land, and the recorded marker falling in */}
        {S.on('26.88s') ? Array.from({length: 14}, (_, i) => {
          const x = cx(i) + 180, y = cy(i) + 88;
          const fall = S.ease('29.20s', 10, i * 2);
          return (
            <g key={i} opacity={S.lin('26.88s', 8, i)}>
              <circle cx={x} cy={y} r={22} fill="none" stroke={NYLC} strokeWidth={3} />
              <circle cx={x} cy={y} r={10} fill="none" stroke={NYLC} strokeWidth={2} />
              {S.on('29.20s', i * 2) ? <circle cx={x} cy={lerp(y - 80, y, fall)} r={8} fill={C.slate} stroke={C.text} strokeWidth={2} /> : null}
            </g>
          );
        }) : null}
        {S.on('31.12s') ? <line x1={110} y1={705} x2={110 + 1180 * S.ease('31.12s', 14)} y2={705} stroke={C.text} strokeWidth={3} /> : null}
        {S.on('37.92s') ? <Arrow x1={cx(14) + 216} y1={cy(14) + 60} x2={1400} y2={cy(14) + 60} at="37.92s" color={C.amber} w={4} /> : null}
      </Svg>
      <Illus x={1000} y={744} t="illustration: drop-test targets" at="26.88s" />
      <div style={{position: 'absolute', left: 1360, top: 250, width: 460, display: 'flex', flexDirection: 'column', gap: 12}}>
        {(['the controller takes exactly the admitted Task\'s vector', 'a Kernel exception is never masked by BASEPRI', 'a Job cannot set PRIMASK']).map((t, i) => S.on('17.12s', i * 6) ? (
          <div key={t} style={{opacity: S.lin('17.12s', 8, i * 6), ...txt(24, 600, C.text), whiteSpace: 'normal', borderRadius: 12, border: `2px solid ${rgba(C.verus, 0.6)}`, background: rgba(C.verus, 0.08), padding: '8px 14px'}}>{t}</div>
        ) : null)}
      </div>
      <Lb at="17.12s" x={1360} y={214} s={22} c={C.verus} wt={700}>lemmas the proofs rely on</Lb>
      <Lb at="37.92s" x={1410} y={cy(14) + 30} s={24} c={C.amber} wt={700} w={420} wrap>HW-15: the EasyDMA footprint, measured</Lb>
      <div style={{position: 'absolute', left: 110, top: 740, display: 'flex', gap: 40, alignItems: 'baseline'}}>
        {S.on('32.32s') ? <div style={{...txt(36, 800, C.green, true), opacity: S.lin('32.32s', 8)}}>14 matched</div> : null}
        {S.on('33.60s') ? <div style={{...txt(36, 800, C.text, true), opacity: S.lin('33.60s', 8)}}>0 mismatched</div> : null}
      </div>
      <Lb at="35.04s" x={110} y={800} s={26} c={C.amber} wt={700} mono>parts not exercised by the rig: HW-04 · HW-09 · HW-14</Lb>
      <div style={{position: 'absolute', left: 110, top: 860}}><Verdict at="37.92s" date="2026-11-29" /></div>
      <Lb at="23.36s" x={110} y={920} s={24} c={C.dim} wt={600}>performed on the real chip, recorded, and compared by the judge</Lb>
    </>
  );
};
const NYLC = C.nylon;

// ------------------------------------------------------------ S8-4: registers folded into a pack in a set order, and unpacked exactly
const REGS = [...Array.from({length: 8}, (_, i) => `R${i + 4}`), ...Array.from({length: 16}, (_, i) => `S${i + 16}`), 'SP', 'PSP', 'CONTROL'];
const foldAt = (i: number) => i < 24 ? 6.08 + i * 0.045 : i < 26 ? 7.2 + (i - 24) * 0.2 : 8.4;
const HW: [string, string][] = [['b5f0', 'push'], ['f3ef', 'mrs'], ['8009', '…'], ['e920', 'stmdb'], ['0ff0', '…']];
export const F38: React.FC = () => {
  const S = useS();
  const PK = {x: 470, y: 360, w: 180, h: 180};
  const unpack = S.on('24.36s');
  return (
    <>
      <H color={C.lean}>The assembly stubs, proved from the binary</H>
      <Svg>
        <G at="1.12s">
          <rect x={PK.x} y={PK.y} width={PK.w} height={PK.h} rx={18} fill={rgba(C.nylon, 0.1)} stroke={C.nylon} strokeWidth={4} />
          <path d={`M${PK.x + 20},${PK.y + 40} L${PK.x + PK.w - 20},${PK.y + 40}`} stroke={rgba(C.nylon, 0.6)} strokeWidth={3} />
          <Tx x={PK.x + PK.w / 2} y={PK.y + PK.h + 34} s={24} c={C.nylon}>the pack</Tx>
          {(() => { const fl = clamp01((S.f - S.at('6.08s')) / (S.at('8.40s') + 10 - S.at('6.08s'))) * (unpack ? 1 - S.ease('24.36s', 30) : 1); return <rect x={PK.x + 20} y={PK.y + PK.h - 16 - 110 * fl} width={PK.w - 40} height={110 * fl} rx={8} fill={rgba(C.slate, 0.55)} />; })()}
        </G>
      </Svg>
      {REGS.map((r, i) => {
        if (!S.on('1.12s')) return null;
        const hx = 100 + (i % 3) * 110, hy = 250 + Math.floor(i / 3) * 52;
        const f = S.ease(`${foldAt(i).toFixed(2)}s`, 10);
        const back = unpack ? S.ease('24.36s', 10, (26 - i) * 0.8) : 0;
        const p = f * (1 - back);
        const x = lerp(hx, PK.x + 40 + (i % 3) * 35, p), y = lerp(hy, PK.y + 60 + Math.floor(i / 9) * 30, p);
        return <div key={r} style={{position: 'absolute', left: x, top: y, width: r === 'CONTROL' ? 104 : 100, height: 44, opacity: S.lin('1.12s', 8) * (1 - clamp01((p - 0.85) / 0.15)), borderRadius: 8, boxSizing: 'border-box', border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(r === 'CONTROL' ? 18 : 22, 700, C.text, true)}}>{r}</div>;
      })}
      <In at="8.40s" d={10} x={470} y={620} w={260} h={70} from="left" out="9.76s">
        <div style={{height: '100%', borderRadius: 10, background: rgba(C.text, 0.7), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 800, C.bg)}}>Job 2 runs</div>
      </In>
      <Illus x={470} y={300} t="illustration" at="6.08s" />
      {/* halfwords decoded, paths through the stub */}
      <div style={{position: 'absolute', left: 780, top: 280, display: 'flex', gap: 12}}>
        {HW.map(([h, m], i) => S.on('16.72s', i * 3) ? (
          <div key={i} style={{width: 140, opacity: S.lin('16.72s', 8, i * 3)}}>
            <div style={{height: 54, borderRadius: 10, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true)}}>{h}</div>
            {S.on('18.76s', i * 4) ? <div style={{marginTop: 26, textAlign: 'center', opacity: S.lin('18.76s', 8, i * 4), ...txt(26, 700, C.lean, true)}}>{m}</div> : null}
          </div>
        ) : null)}
      </div>
      <Illus x={780} y={242} t="for example" at="16.72s" />
      <Lb at="16.72s" x={1560} y={292} s={24} c={C.dim} wt={600} w={260} wrap>read from the linked binary</Lb>
      <Svg>
        {S.on('18.76s') ? <line x1={780} y1={348} x2={780 + 750 * S.ease('18.76s', 16)} y2={348} stroke={C.lean} strokeWidth={3} /> : null}
        {S.on('21.92s') ? [0, 1, 2].map(i => <Draw key={i} d={`M850,400 C850,460 ${900 + i * 200},440 ${900 + i * 200},500 L${1060 + i * 50},556`} p={S.ease('21.92s', 20, i * 4)} c={C.lean} w={3} len={500} />) : null}
      </Svg>
      <In at="24.36s" x={900} y={560} w={420} h={64} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.lean}`, background: rgba(C.lean, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, ...txt(26, 700, C.text)}}>the stub model's state <span style={{color: C.green}}>✓</span></div>
      </In>
      <EvCard x={780} y={690} w={700} s={24} at="27.60s" ac="27.60s" ah="29.88s" aa="32.36s" lock claim="No exception can split a stub; the Kernel is never re-entered from a Kernel section." how={['lean', 'verus']} assumes="the Armv7-M semantics is the processor's" />
      <div style={{position: 'absolute', left: 1500, top: 800, display: 'flex', flexDirection: 'column', gap: 8}}>
        {S.on('37.20s') ? ['emulator 1', 'emulator 2'].map(e => <span key={e} style={{opacity: S.lin('37.20s', 8)}}><Pill c={C.slate} s={22}>{e}</Pill></span>) : null}
      </div>
      <In at="39.64s" x={100} y={760} w={640} from="fade">
        <div style={{borderRadius: 10, background: '#0b0e13', border: `2px solid ${rgba(C.slate, 0.6)}`, padding: '10px 16px', ...txt(26, 600, C.text, true)}}><span style={{color: C.dim}}>$ </span>cargo xtask stubs &lt;binary&gt;</div>
      </In>
      <Svg>
        <G at="39.64s"><Ladder x={200} y={830} w={260} sh={24} g={8} small names={false} crack={1} patch={S.ease('39.64s', 14, 6)} br={{lean: 1, stub: 1, checkers: 1}} lab={[]} /></G>
      </Svg>
    </>
  );
};

// ------------------------------------------------------------ S8-5: one bar held from reset to start; two CRCs into one definition
export const F39: React.FC = () => {
  const S = useS();
  const X0 = 240, X1 = 1600, TY = 420;
  const bootA = 1000, bootB = 1300;
  return (
    <>
      <H color={C.copper}>Reset, and checksums</H>
      <Svg>
        <G at="1.88s">
          <line x1={X0} y1={TY} x2={X1} y2={TY} stroke={C.dim} strokeWidth={4} />
          {[X0, X1].map(x => <line key={x} x1={x} y1={TY - 20} x2={x} y2={TY + 20} stroke={C.text} strokeWidth={4} />)}
          <Tx x={X0} y={TY + 56} s={28} c={C.text}>reset</Tx>
          <Tx x={X1} y={TY + 56} s={28} c={C.text}>start</Tx>
        </G>
        {S.on('2.64s') ? <rect x={X0} y={TY - 70} width={(X1 - X0) * lerp(0.05, 1, S.ease('4.32s', 24))} height={30} rx={8} fill={rgba(C.copper, 0.85)} /> : null}
        {S.on('9.68s') ? <rect x={bootA} y={TY - 10} width={bootB - bootA} height={20} rx={4} fill={C.green} opacity={S.lin('9.68s', 8)} /> : null}
        {S.on('7.28s') ? (() => { const d = S.ease('9.68s', 14, 6); return <g><circle cx={bootB + 60} cy={lerp(TY - 140, TY, d)} r={24} fill={C.bg} stroke={C.amber} strokeWidth={3} opacity={S.lin('7.28s', 8)} /><Tx x={bootB + 60} y={lerp(TY - 140, TY, d) + 10} s={28} c={C.amber} mono>0</Tx></g>; })() : null}
      </Svg>
      <Lb at="2.64s" x={X0} y={TY - 120} s={26} c={C.copper} wt={700}>interrupts masked (PRIMASK)</Lb>
      <Lb at="9.68s" x={bootA} y={TY + 30} s={24} c={C.green} wt={700}>boot checks passed</Lb>
      <Lb at="7.28s" x={bootB + 100} y={TY + 30} s={24} c={C.amber} wt={700}>time zero</Lb>
      <In at="11.48s" x={X0 - 140} y={TY + 100} from="left"><Pill c={C.checkers} s={24}>Link_Checker, on each binary</Pill></In>
      <In at="16.80s" x={X0 + 300} y={TY + 100} from="fade">
        <div style={{...txt(28, 700, C.text, true), display: 'flex', gap: 14, alignItems: 'center'}}><span style={{background: rgba(C.copper, 0.2), border: `2px solid ${C.copper}`, borderRadius: 8, padding: '2px 12px'}}>cpsid i</span><span style={{color: C.checkers}}>✓ first instruction</span></div>
      </In>
      {/* two checksums, one definition */}
      <In at="18.08s" x={120} y={820} w={320} h={110} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.copper}`, background: rgba(C.copper, 0.12), padding: '10px 18px', ...txt(26, 700, C.text)}}>Kernel's checksum<div style={{...txt(24, 600, C.dim, true)}}>CRC-32</div></div>
      </In>
      <In at="19.44s" x={1480} y={820} w={320} h={110} from="right">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.checkers}`, background: rgba(C.checkers, 0.12), padding: '10px 18px', ...txt(26, 700, C.text)}}>Config_Checker's<div style={{...txt(24, 600, C.dim, true)}}>CRC-32</div></div>
      </In>
      <div style={{position: 'absolute', left: 500, top: 850, display: 'flex', gap: 6}}>
        {Array.from({length: 9}, (_, i) => S.on('24.00s', i * 2) ? <div key={i} style={{width: 98, height: 50, borderRadius: 6, background: rgba(C.text, 0.12), border: `2px solid ${rgba(C.text, 0.4)}`, opacity: S.lin('24.00s', 6, i * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.dim, true)}}>{i + 1}</div> : null)}
      </div>
      <Lb at="24.00s" x={500} y={910} s={24} c={C.dim} wt={600}>the stated image: every field once, in order</Lb>
      <In at="26.64s" x={760} y={640} w={400} h={80} from="down">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.lean}`, background: rgba(C.lean, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.text, true)}}>CrcSpec</div>
      </In>
      <Svg>
        <Arrow x1={300} y1={812} x2={752} y2={690} at="26.64s" color={C.lean} w={4} bend={-40} />
        <Arrow x1={1640} y1={812} x2={1168} y2={690} at="26.64s" color={C.lean} w={4} bend={40} />
      </Svg>
    </>
  );
};
