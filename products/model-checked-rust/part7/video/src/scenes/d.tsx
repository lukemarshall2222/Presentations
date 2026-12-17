// Part 3, keeping it honest: slides 7-13-1, 7-14-1, 7-14-2, 7-14-3 and 7-15-1.
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Stamp, Mark} from '../kani';
import {Illus} from '../fx';
import {Src, Pane, Txt, AsmPanel, Legend, Cmd, Lk, Cap, ASSERT_EQ, PL, geo, ly, mix, clamp01, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- 7-13-1 · One script before every merge: a pin-tumbler lock
const PINS = ['format', 'build', 'unit tests', '15 suite runs', 'Firecracker codegen', 'workspace, no warnings'];
export const S0301: React.FC = () => {
  const S = useS();
  const MY = 330, LX = 700, LW = 820, HY = 450, SH = 590, PY = 760;
  const keys = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
  const mg = S.ease('merge', 30);
  const turned = S.on('merge');
  const suites = S.on('p4') ? Math.min(15, Math.floor(1 + (S.f - S.at('p4')) / 3)) : 0;
  return (
    <>
      <In at="graph" x={100} y={130} from="left"><T s={44} w={800}>One script before every merge</T></In>
      <In at="lock" x={100} y={200} from="fade"><Cmd k="s" s={24}>./scripts/kani-regression.sh</Cmd></In>
      <In at="graph" d={10} x={1500} y={160} w={320} from="fade"><T s={24} w={600} c={C.dim}>why: catch <b style={{color: C.text}}>regressions</b>, and <b style={{color: C.text}}>measure</b></T></In>
      {/* git graph: main across the top, the change on a branch below */}
      <Svg>
        {S.on('graph') ? <>
          <line x1={100} y1={MY} x2={100 + 1720 * S.ease('graph', 22)} y2={MY} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
          {[200, 420, 1640, 1780].map((x, i) => S.ease('graph', 22) * 1720 + 100 > x ? <circle key={i} cx={x} cy={MY} r={12} fill={C.bg} stroke={C.blue} strokeWidth={5} /> : null)}
          <path d={`M420,${MY} C 480,${MY + 130} 520,${MY + 140} 600,${MY + 140} H${LX}`} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="600" strokeDashoffset={600 * (1 - S.ease('graph', 22, 10))} />
          {turned ? <path d={`M${LX + LW},${MY + 140} H1520 C 1580,${MY + 140} 1600,${MY + 40} 1640,${MY}`} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="420" strokeDashoffset={420 * (1 - S.ease('merge', 20, 12))} /> : null}
        </> : null}
      </Svg>
      <In at="graph" d={14} x={500} y={MY + 154} from="fade"><T s={22} w={700} c={C.teal}>a change</T></In>
      <In at="graph" d={4} x={110} y={MY - 50} from="fade"><T s={22} w={700} c={C.blue}>main</T></In>
      {/* the lock in cross-section: housing above the shear line, plug below, six pin stacks */}
      <In at="lock" x={LX} y={HY} w={LW} h={300} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: SH - HY, background: '#2b303a', borderRadius: '18px 18px 0 0', border: `3px solid ${C.slate}`, borderBottom: 'none'}} />
        <div style={{position: 'absolute', left: 0, top: SH - HY, width: LW, height: PY - SH, background: turned ? rgba(C.green, 0.25 + 0.2 * mg) : '#3a404d', borderRadius: '0 0 18px 18px', border: `3px solid ${turned ? C.green : C.slate}`}} />
        <div style={{position: 'absolute', left: -20, top: SH - HY - 2, width: LW + 40, height: 4, background: rgba(C.gold, 0.8)}} />
      </In>
      <In at="lock" d={4} x={LX + LW + 26} y={SH - 18} from="fade"><T s={20} w={700} c={C.gold}>shear line</T></In>
      {S.on('lock') ? PINS.map((t, i) => {
        const x = LX + 60 + i * 130;
        const up = S.ease(keys[i], 14);
        // key pin (gold) sits in the plug; driver pin (slate) above. Unaligned, the driver pin crosses the shear line.
        const drop = (1 - up) * (34 + (i % 3) * 12);
        return (
          <React.Fragment key={t}>
            <div style={{position: 'absolute', left: x, top: HY + 20, width: 54, height: SH - HY - 20 + drop, borderRadius: 10, background: C.slate, border: `2px solid ${C.bg}`, opacity: S.lin('lock', 10, i * 3)}} />
            <div style={{position: 'absolute', left: x, top: SH + drop, width: 54, height: PY - SH - 30 - drop + 10, borderRadius: '10px 10px 26px 26px', background: up > 0.98 ? C.green : C.gold, border: `2px solid ${C.bg}`, opacity: S.lin('lock', 10, i * 3)}} />
            <div style={{position: 'absolute', left: x - 38, top: PY + 16, width: 130, textAlign: 'center', fontFamily: FONT, fontSize: 20, fontWeight: 700, lineHeight: 1.15, color: up > 0.5 ? C.text : C.dim, opacity: S.lin('lock', 10, i * 3)}}>{i === 3 && suites ? `${suites} suite run${suites > 1 ? 's' : ''}` : t}</div>
          </React.Fragment>
        );
      }) : null}
      {turned ? <svg style={{position: 'absolute', left: LX + LW / 2 - 70, top: SH - 70, overflow: 'visible'}} width={140} height={140}><path d="M20,70 A50,50 0 1 1 70,120" fill="none" stroke={C.green} strokeWidth={8} strokeLinecap="round" strokeDasharray="260" strokeDashoffset={260 * (1 - mg)} /><polygon points="70,108 70,132 52,120" fill={C.green} opacity={mg} /></svg> : null}
      {/* the hourglass beside the suites pin */}
      <In at="glass" x={LX + 60 + 3 * 130 - 60} y={PY + 80} w={900} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <svg width={40} height={56}><path d="M4,4 H36 M4,52 H36 M8,4 Q8,24 20,28 Q32,24 32,4 M8,52 Q8,32 20,28 Q32,32 32,52" fill="none" stroke={C.gold} strokeWidth={4} /><path d="M12,48 Q20,38 28,48 Z" fill={C.gold} /></svg>
          <T s={26} w={700}>each test: 40 minutes at most, so a hang shows up as a failure</T>
        </div>
      </In>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-14-1 · Which suite: punch cards
const SUITES: [string, number][] = [['kani', 696], ['expected', 1255], ['ui', 350], ['std-checks', 15], ['firecracker', 2], ['prusti', 8], ['smack', 40], ['cargo-kani', 296], ['cargo-ui', 108], ['script-based-pre', 509], ['coverage', 40], ['cargo-coverage', 5], ['kani-docs', 87], ['kani-fixme', 23], ['json-handler', 62]];
export const S0302: React.FC = () => {
  const S = useS();
  const SX = 1080, SY = 230, RH = 46;
  const cards: [string, number, string, string][] = [['c1', 0, 'a pattern that used to crash', 'kani'], ['c2', 1, 'which checks pass and fail', 'expected'], ['c3', 1, 'warnings and messages', 'ui']];
  const cur = cards.filter(c => S.on(c[0])).length - 1;
  const CX = 160, CY = 340, CW = 560, CHh = 320;
  const lit = cards.filter((c, i) => S.on(c[0], 44)).map(c => c[3]);
  return (
    <>
      <In at="col" x={100} y={130} from="left"><T s={44} w={800}>Which suite a test belongs in</T></In>
      {SUITES.map(([n, k], i) => {
        const on = lit.includes(n);
        return (
          <In key={n} at="col" d={i * 2} x={SX} y={SY + i * RH} w={760} from="fade">
            <div style={{display: 'flex', alignItems: 'center', gap: 14, height: RH - 6}}>
              <div style={{width: 250, fontFamily: MONO, fontSize: 22, fontWeight: on ? 700 : 400, color: on ? C.text : C.dim, background: on ? rgba(C.teal, 0.25) : undefined, borderRadius: 8, padding: '2px 10px'}}>{n}</div>
              <div style={{width: Math.max(3, (k / 1255) * 380), height: 14, borderRadius: 7, background: on ? C.teal : rgba(C.slate, 0.5)}} />
              <span style={{fontFamily: MONO, fontSize: 18, color: C.dim}}>{k.toLocaleString('en-US')}</span>
            </div>
          </In>
        );
      })}
      <In at="col" d={30} x={SX} y={SY + 15 * RH + 6} from="fade"><T s={18} w={600} c={C.dim}>files per suite folder at the commit read (kani-fixme: files named fixme)</T></In>
      {/* the reader slot */}
      <In at="c1" x={860} y={CY - 10} w={80} h={CHh + 20} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 14, background: '#0b0c10', border: `3px solid ${C.slate}`, boxSizing: 'border-box'}}><div style={{margin: '20px auto', width: 10, height: CHh - 20, borderRadius: 5, background: '#000'}} /></div>
      </In>
      {cards.map(([k, hole, cap], i) => {
        if (i !== cur) return null;
        const punch = S.ease(k, 10, 14);
        const feed = S.ease(k, 22, 30);
        return (
          <div key={k} style={{position: 'absolute', left: CX + feed * 720, top: CY, width: CW, height: CHh, opacity: S.lin(k, 10) * (1 - feed), transform: `scaleX(${1 - 0.8 * feed})`, transformOrigin: 'right center'}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#efe6cf', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', clipPath: 'polygon(0 18px, 18px 0, 100% 0, 100% 100%, 0 100%)'}} />
            {[0, 1].map(h => (
              <div key={h} style={{position: 'absolute', left: 40 + h * 260, top: 30, width: 230, textAlign: 'center'}}>
                <div style={{margin: '0 auto', width: 46, height: 46, borderRadius: 99, border: '3px dashed #8b7d5c', background: h === hole ? `rgba(22,24,29,${punch})` : 'transparent'}} />
                <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 700, color: '#4a4232', marginTop: 8}}>{['only compiles & verifies?', 'what it prints?'][h]}</div>
              </div>
            ))}
            <div style={{position: 'absolute', left: 40, top: 190, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: '#2a2d35'}}>{cap}</div>
            <div style={{position: 'absolute', left: 40, top: 240, fontFamily: MONO, fontSize: 18, color: '#6b5f45'}}>new test · for example</div>
          </div>
        );
      })}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-14-2 · A test that passes because verification fails
const EXPECTED = ['SUCCESS\\', 'assertion failed: x + 1 == y', 'FAILURE\\', 'assertion failed: x == y', 'UNREACHABLE\\', 'assertion failed: x != y'];
const OUT = ['Check 1: main.assertion.1', '   - Status: SUCCESS', '   - Description: "attempt to add with overflow"', 'Check 2: main.assertion.2', '   - Status: SUCCESS', '   - Description: "assertion failed: x + 1 == y"', 'Check 3: main.assertion.3', '   - Status: FAILURE', '   - Description: "assertion failed: x == y"', 'Check 4: main.assertion.4', '   - Status: UNREACHABLE', '   - Description: "assertion failed: x != y"'];
const MAP = [4, 5, 7, 8, 10, 11];
export const S0303: React.FC = () => {
  const S = useS();
  const es = 20, os = 17, EX = 700, EY = 250, OX = 1200, OY = 250;
  const eg = geo(es, true);
  const olh = os * 1.45, otop = OY + Math.round(20 * 1.5) + 2 + 20 * 0.45;
  const colr = (t: string) => /FAILURE/.test(t) ? C.red : /UNREACHABLE/.test(t) ? C.amber : /SUCCESS/.test(t) ? C.green : undefined;
  const lit = (i: number) => S.on('match', Math.floor(i / 2) * 16);
  return (
    <>
      <In at="three" x={100} y={130} from="left"><T s={44} w={800}>A real <span style={{fontFamily: MONO, color: C.teal}}>expected</span> test</T></In>
      <Src x={100} y={EY} w={560} s={21} title="tests/expected/assert-eq/main.rs · cut" lines={ASSERT_EQ} at="three" />
      <Src x={EX} y={EY} w={460} s={es} title="tests/expected/assert-eq/expected" lines={EXPECTED.map((t, i) => ({t, c: colr(t) || C.text}))} at="three" d={8} plain />
      <Pane x={OX} y={OY} w={620} title="kani main.rs (Kani 0.68) · cut" term at="three" d={16} s={20}>
        <Txt s={os} lines={OUT.map((t, i) => ({t, c: MAP.includes(i) && lit(MAP.indexOf(i)) ? (colr(t) || C.text) : colr(t) ? rgba(colr(t)!, 0.55) : '#9aa3b5', w: MAP.includes(i) && lit(MAP.indexOf(i)) ? 700 : 400}))} />
      </Pane>
      <Svg>
        {EXPECTED.map((t, i) => {
          if (!lit(i)) return null;
          const y1 = EY + ly(es, i) + eg.lh / 2, y2 = otop + MAP[i] * olh + olh / 2;
          const p = S.ease('match', 14, Math.floor(i / 2) * 16);
          const c = colr(EXPECTED[i - (i % 2)]) || C.text;
          return <path key={i} d={`M${EX + 460},${y1} C ${EX + 500},${y1} ${OX - 40},${y2} ${OX + 4},${y2}`} fill="none" stroke={c} strokeWidth={3} strokeDasharray="300" strokeDashoffset={300 * (1 - p)} />;
        })}
      </Svg>
      <Stamp x={OX} y={760} ok={false} at="stamp" s={28} sum=" ** 1 of 4 failed (1 unreachable)" />
      <In at="pass" x={OX + 20} y={880} from="pop">
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: rgba(C.green, 0.18), border: `3px solid ${C.green}`, borderRadius: 999, padding: '8px 24px 8px 10px'}}>
          <Mark x={0} y={0} kind="ok" s={44} at="pass" /><span style={{marginLeft: 50, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.green}}>test passes</span>
        </div>
      </In>
      <Cap at="pass" d={20} x={100} w={1000} y={880} s={28} c={C.dim}>it failed exactly the way the file says</Cap>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-14-3 · Stages, flags and scripts
export const S0304: React.FC = () => {
  const S = useS();
  const FX = 100, FY = 300, FW = 780, FH = 300;
  const red = S.ease('tabs', 16, 70);
  return (
    <>
      <In at="tabs" x={100} y={130} from="left"><T s={44} w={800}>Three gates, a flag line, a script</T></In>
      {/* the folder with three tabs */}
      <In at="tabs" x={FX} y={FY - 60} w={FW} h={FH + 60} from="up">
        {['check', 'codegen', 'verify'].map((t, i) => (
          <div key={t} style={{position: 'absolute', left: 20 + i * 220, top: 0, width: 200, height: 62, borderRadius: '14px 14px 0 0', background: i === 0 ? `rgba(${Math.round(mix(58, 255, red))},${Math.round(mix(64, 107, red))},${Math.round(mix(77, 107, red))},${0.6 + 0.3 * red})` : '#3a404d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{t}</div>
        ))}
        <div style={{position: 'absolute', left: 0, top: 60, width: FW, height: FH, boxSizing: 'border-box', borderRadius: '0 18px 18px 18px', background: C.panel, border: `3px solid ${C.line}`, padding: 26, color: C.text}}>
          <T s={26} w={600} c={C.dim}>check: is it valid Rust?</T>
          <T s={26} w={600} c={C.dim} style={{marginTop: 10}}>codegen: can Kani translate it?</T>
          <T s={26} w={600} c={C.dim} style={{marginTop: 10}}>verify: CBMC's result</T>
        </div>
      </In>
      <In at="tabs" d={70} x={FX} y={FY + FH + 30} w={FW} from="up">
        <div style={{fontFamily: MONO, fontSize: 21, color: C.red, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 10, padding: '10px 14px'}}>error: test failed: expected check success, got failure</div>
      </In>
      {/* the flag line, and the flags Kani's own tests ask for most */}
      <Src x={980} y={240} w={840} s={22} title="tests/kani/…/some_test.rs · for example" lines={[{t: '// Copyright Kani Contributors'}, {t: '// SPDX-License-Identifier: Apache-2.0 OR MIT'}, {t: '// kani-flags: -Z stubbing', c: C.gold}]} at="flags" />
      {S.on('flags', 14) ? [['-Z stubbing', 35], ['-Zfunction-contracts', 15], ['-Z uninit-checks', 9]].map(([t, n], i) => {
        const p = S.ease('flags', 18, 18 + i * 6);
        return (
          <div key={t as string} style={{position: 'absolute', left: 980, top: 470 + i * 56, display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 280, fontFamily: MONO, fontSize: 22, color: C.text}}>{t}</div>
            <div style={{width: (n as number) / 35 * 420 * p, height: 30, borderRadius: 6, background: i === 0 ? C.gold : rgba(C.gold, 0.45)}} />
            <span style={{fontFamily: MONO, fontSize: 22, color: C.dim, opacity: p}}>{n}</span>
          </div>
        );
      }) : null}
      <In at="flags" d={30} x={980} y={644} from="fade"><T s={20} w={600} c={C.dim}>files in tests/kani with each flag line</T></In>
      <Src x={980} y={710} w={840} s={22} title="script-based-pre/…/config.yml · for example" lines={[{t: 'script: exit-one.sh', at: 'yml'}, {t: 'expected: exit-one.expected', at: S.at('yml') + 10}, {t: 'exit_code: 1', at: S.at('yml') + 20}].map(l => ({...l, c: C.text}))} at="yml" />
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-15-1 · Fixme: a bug, written down as a test
const MAIN_FIXME: PL[] = [
  {t: '// Copyright Kani Contributors'}, {t: '// SPDX-License-Identifier: Apache-2.0 OR MIT'}, {t: '#![feature(asm)]'}, {t: ''},
  {t: '#[kani::proof]', m: 'h'}, {t: 'fn main() {', m: 'h'}, {t: '    unsafe {', m: 'h'}, {t: '        asm!("nop");', m: 'h'}, {t: '    }', m: 'h'}, {t: '}', m: 'h'},
];
export const S0305: React.FC = () => {
  const S = useS();
  const fixed = S.ease('fix', 30, 20);
  const del = S.on('rename') ? Math.min(6, Math.floor((S.f - S.at('rename', 8)) / 4)) : 0;
  const name = 'tests/kani/Asm/main' + '_fixme'.slice(0, 6 - Math.max(0, del)) + '.rs';
  const suiteRed = S.on('fix', 52) && !(del >= 6 && S.on('rename', 40));
  const badgeC = suiteRed ? C.red : C.green;
  return (
    <>
      <In at="file" x={100} y={130} from="left"><T s={44} w={800}>Fixme: a bug, written down as a test</T></In>
      <AsmPanel x={100} y={250} w={820} s={26} amt={1 - fixed} lines={MAIN_FIXME} blk={[6, 8]} title={name} at="file" />
      {S.on('rename', 8) && del < 6 ? <div style={{position: 'absolute', left: 102 + 26 * 0.8 + ('tests/kani/Asm/main'.length + 6 - del) * 26 * 0.68 * 0.6, top: 255, width: 3, height: 30, background: C.text, opacity: Math.floor(S.f / 6) % 2}} /> : null}
      {/* the suite's key: a fixme test passes when it fails */}
      <In at="key" x={1020} y={250} w={800} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.bg, background: badgeC, borderRadius: 12, padding: '6px 18px'}}>kani-fixme</span>
          <T s={26} w={600} c={C.dim}>expects these to fail</T>
        </div>
        <div style={{marginTop: 26, display: 'grid', gridTemplateColumns: '300px 80px', rowGap: 14, alignItems: 'center', color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: 28, color: C.red}}>FAILED →</span><span style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.green}}>✓</span>
          <span style={{fontFamily: MONO, fontSize: 28, color: C.green}}>SUCCESSFUL →</span><span style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.red}}>✗</span>
        </div>
      </In>
      <In at="fix" x={1020} y={560} w={800} from="fade"><T s={26} w={700} c={C.gold}>someday: Kani learns to model this <span style={{color: C.dim, fontWeight: 500}}>(time-lapse)</span></T></In>
      <Stamp x={1030} y={630} ok at="fix" d={40} s={30} />
      <In at="fix" d={52} x={1030} y={730} w={760} from="fade" out="rename"><T s={26} w={700} c={C.red}>the suite turns red: an expected failure didn't happen</T></In>
      <In at="rename" d={36} x={1030} y={730} w={760} from="fade"><T s={26} w={700} c={C.green}>renamed: now an ordinary test, and it passes</T></In>
      <Cap at="send" y={900} s={32}>a small fixme test is one of the most useful things you can send</Cap>
      <Legend at={0} />
    </>
  );
};
