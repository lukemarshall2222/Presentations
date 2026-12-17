// Scenes for section 8: Building it, and since then
import React from 'react';
import {C, FONT, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Code, Lab, Cap, Y22, Today, txt, clamp01, lerp, mix, bump, MONOF, paintFstar, PathDraw, LiftIcon, FWD, BACK, LLBC, PAPER, INK} from '../motifs';
import {LIST_RS} from './s3';

const Box: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number; children?: React.ReactNode}> = ({x, y, w, h, c, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(180deg, ${rgba(c, 0.16)}, ${rgba(c, 0.06)})`, border: `3px solid ${rgba(c, 0.8)}`, opacity: o, padding: '16px 20px', color: C.text, fontFamily: FONT}}>{children}</div>
);
const Tok: React.FC<{x: number; y: number; t: string; c: string; o?: number}> = ({x, y, t, c, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, ...txt(26, 800, c, true), padding: '4px 14px', borderRadius: 999, border: `2px solid ${c}`, background: rgba(c, 0.15)}}>{t}</div>
);

// ---------------------------------------------------------------- S8-1 · Charon and Aeneas
export const F25: React.FC = () => {
  const S = useS();
  const PY = 300, PH = 250;
  const CHX = 260, CHW = 400, FX = 690, AX = 860, AW = 320, LX = AX + AW;
  const mir = S.on('6.80s') ? S.ease('6.80s', 18) : 0;
  const llbcOut = S.on('8.08s') ? S.ease('8.08s', 18) : 0;
  const sortP = S.on('11.04s') ? S.ease('11.04s', 22) : 0;
  const reads = S.on('20.48s') ? S.ease('20.48s', 18) : 0;
  const fork = S.on('23.44s') ? S.ease('23.44s', 18) : 0;
  const UY = PY + 40, DY = PY + PH - 40;
  const ruleT = (i: number) => S.on('38.40s', i * 10);
  return (
    <>
      <H at="0.2s" color={LLBC}>Charon and Aeneas</H>
      <In at="1.60s" x={70} y={PY + 80} from="left">
        <div style={{...txt(30, 800, C.orange, true), padding: '20px 24px', borderRadius: 14, border: `3px solid ${C.orange}`, background: rgba(C.orange, 0.12)}}>lib.rs</div>
      </In>
      {S.on('1.60s') ? <Svg><line x1={236} y1={PY + PH / 2} x2={lerp(236, 1880, S.ease('1.60s', 30))} y2={PY + PH / 2} stroke={rgba(C.slate, 0.35)} strokeWidth={4} strokeDasharray="2 10" strokeLinecap="round" /></Svg> : null}
      {S.on('2.64s') ? <Box x={CHX} y={PY} w={CHW} h={PH} c={LLBC} o={S.lin('2.64s', 10)}>
        <div style={{...txt(32, 800, C.text)}}>Charon</div>
        <div style={{...txt(24, 600, C.dim)}}>a Rust compiler plugin</div>
        <div style={{position: 'absolute', left: 20, bottom: 14, display: 'flex', gap: 12, alignItems: 'center'}}><span style={{...txt(24, 600, C.dim)}}>9.5k lines of Rust</span><Y22 s={22} /></div>
        {/* definitions sorting into a row; two close into a bracket */}
        {S.on('11.04s') ? <div style={{position: 'absolute', left: 20, top: 100, width: 360, height: 80, opacity: S.lin('11.04s', 8)}}>
          {[0, 1, 2, 3, 4].map(i => {
            const sx = [210, 40, 300, 120, 0][i], sy = [30, 0, 40, 10, 36][i];
            return <div key={i} style={{position: 'absolute', left: lerp(sx, i * 62, sortP), top: lerp(sy, 20, sortP), width: 44, height: 36, borderRadius: 6, background: rgba(LLBC, 0.25), border: `2px solid ${LLBC}`}} />;
          })}
          {sortP > 0.9 ? <svg style={{position: 'absolute', left: 116, top: 56}} width={120} height={20}><path d="M4,2 L4,12 L112,12 L112,2" fill="none" stroke={C.gold} strokeWidth={3} /></svg> : null}
        </div> : null}
        {S.on('11.04s') && sortP > 0.9 ? <div style={{position: 'absolute', left: 150, top: 162, ...txt(24, 700, C.gold)}}>mutually recursive</div> : null}
      </Box> : null}
      {mir > 0 && mir < 1 ? <Tok x={lerp(160, CHX + 40, mir)} y={PY - 30} t="MIR" c={C.orange} o={1 - mir * 0.8} /> : null}
      {S.on('6.80s') ? <Tok x={CHX + 10} y={PY - 48} t="MIR" c={C.orange} o={mir > 0.99 ? 0.6 : 0} /> : null}
      {S.on('8.08s') ? <Tok x={lerp(CHX + CHW - 140, CHX + CHW + 10, llbcOut)} y={PY - 48} t="LLBC" c={LLBC} o={S.lin('8.08s', 8) * (S.on('14.60s') ? 1 - S.lin('14.60s', 8) : 1)} /> : null}
      {S.on('14.60s') ? (
        <div style={{position: 'absolute', left: lerp(FX, AX + 40, reads), top: PY + 70, opacity: S.lin('14.60s', 8) * (1 - reads), ...txt(28, 800, LLBC, true), padding: '24px 14px', borderRadius: 10, border: `3px solid ${LLBC}`, background: rgba(LLBC, 0.12)}}>.llbc</div>
      ) : null}
      {S.on('15.92s') ? <Svg><PathDraw d={`M${FX + 60},${PY + 190} L${FX + 60},${PY + 330}`} p={S.ease('15.92s', 14)} c={LLBC} w={3} dash="8 8" /><polygon points={`${FX + 60},${PY + 344} ${FX + 50},${PY + 326} ${FX + 70},${PY + 326}`} fill={LLBC} opacity={S.lin('15.92s', 8, 10)} /></Svg> : null}
      {S.on('15.92s') ? <Lab x={FX - 20} y={PY + 352} s={26} c={LLBC} o={S.lin('15.92s', 8, 10)}>other tools</Lab> : null}
      {/* s1: Aeneas, two modes */}
      {S.on('18.40s') ? <Box x={AX} y={PY} w={AW} h={PH} c={C.violet} o={S.lin('18.40s', 10)}>
        <div style={{...txt(32, 800, C.text)}}>Aeneas</div>
        <div style={{...txt(24, 600, C.dim)}}>OCaml · one interpreter</div>
        <div style={{position: 'absolute', left: 20, bottom: 14, display: 'flex', gap: 12, alignItems: 'center'}}><span style={{...txt(24, 600, C.dim)}}>13.5k lines</span><Y22 s={22} /></div>
      </Box> : null}
      {fork > 0 ? <Svg>
        <path d={`M${LX},${PY + PH / 2} C${LX + 60},${PY + PH / 2} ${LX + 30},${UY} ${LX + 90},${UY} L${lerp(LX + 90, 1820, fork)},${UY}`} fill="none" stroke={C.slate} strokeWidth={5} />
        <path d={`M${LX},${PY + PH / 2} C${LX + 60},${PY + PH / 2} ${LX + 30},${DY} ${LX + 90},${DY} L${lerp(LX + 90, 1720, fork)},${DY}`} fill="none" stroke={C.violet} strokeWidth={5} />
      </Svg> : null}
      <In at="24.72s" x={LX + 100} y={UY - 82} w={430} from="fade"><div style={{...txt(26, 700, C.text), whiteSpace: 'normal', lineHeight: 1.2}}><b style={{color: C.slate}}>concrete:</b> runs a closed program to its value</div></In>
      <In at="28.16s" x={LX + 100} y={DY + 10} w={420} from="fade"><div style={{...txt(26, 700, C.text), whiteSpace: 'normal', lineHeight: 1.2}}><b style={{color: C.violet}}>symbolic:</b> writes the translation</div></In>
      <In at="28.16s" d={8} x={1730} y={DY - 40} from="left"><div style={{...txt(24, 800, C.violet), padding: '8px 12px', borderRadius: 10, border: `2px solid ${C.violet}`, background: '#0d1328', lineHeight: 1.15}}>F*<br /><span style={{fontWeight: 600, color: C.dim}}>as in 2022</span></div></In>
      <In at="33.20s" x={LX + 100} y={DY + 80} from="fade"><div style={{...txt(24, 600, C.dim)}}>and checks borrows on the way</div></In>
      {/* s2: trusted; invariants after every rule */}
      <Cap at="35.44s" x={100} y={PY + 440} c={C.text} s={34}>trusted, not proven correct</Cap>
      {S.on('38.40s') ? [0, 1, 2, 3, 4, 5, 6].map(i => ruleT(i) ? (
        <div key={i} style={{position: 'absolute', left: LX + 110 + i * 64, top: DY + 122, opacity: S.lin('38.40s', 6, i * 10)}}>
          <div style={{width: 4, height: 20, background: C.violet, marginLeft: 10}} />
          <div style={{width: 24, height: 18, background: PAPER, borderRadius: 3, marginTop: 4, transform: 'rotate(-8deg)'}} />
        </div>
      ) : null) : null}
      {([['43.12s', 'environment well typed', 0], ['44.72s', 'borrows consistent', 1]] as [string, string, number][]).map(([k, t, i]) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: lerp(LX + 110 + (i ? 3 : 1) * 64, 1080 + i * 380, S.ease(k, 14)), top: lerp(DY + 146, PY + 440, S.ease(k, 14)), transform: `rotate(${-3 + i * 4}deg) scale(${lerp(0.3, 1, S.ease(k, 14))})`, transformOrigin: '0 0', ...txt(28, 800, INK), background: PAPER, borderRadius: 8, padding: '8px 18px', boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>{t}</div>
      ) : null)}
      {S.on('38.40s') ? <Lab x={LX + 100} y={DY + 172} s={24} c={C.dim} o={S.lin('38.40s', 10)}>after every rule: a check</Lab> : null}
      {S.on('11.04s') ? <Illus x={100} y={960} at="11.04s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S8-2 · No annotations in the Rust
export const F26: React.FC = () => {
  const S = useS();
  const TX = 520, TY = 650, TW = 840;
  const lines: [string, string, React.ReactNode][] = [
    ['11.12s', 'termination', 'a lemma'],
    ['16.56s', 'opaque module', 'functions only declared'],
    ['25.80s', 'input and output', ''],
  ];
  const File: React.FC<{t: string}> = ({t}) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <svg width={34} height={42}><path d="M2,2 L22,2 L32,12 L32,40 L2,40 Z" fill="#1b2444" stroke={C.slate} strokeWidth={2.5} /><path d="M22,2 L22,12 L32,12" fill="none" stroke={C.slate} strokeWidth={2.5} /><line x1={8} y1={20} x2={26} y2={20} stroke={C.slate} strokeWidth={2} /><line x1={8} y1={28} x2={26} y2={28} stroke={C.slate} strokeWidth={2} /></svg>
      <span style={{...txt(26, 700, C.slate)}}>{t}</span>
    </div>
  );
  return (
    <>
      <H at="0.2s" color={C.orange}>No annotations in the Rust</H>
      <In at="1.36s" x={0} y={0} from="fade">
        <Code x={100} y={240} w={1120} s={24} lang="rust" title="Rust" lines={LIST_RS} />
        <div style={{position: 'absolute', left: 1250, top: 250, ...txt(26, 800, INK), background: PAPER, borderRadius: 8, padding: '4px 14px'}}>no annotations</div>
      </In>
      {S.on('4.48s') ? <Svg><PathDraw d={`M1170,560 C1170,610 ${TX + TW / 2 + 60},600 ${TX + TW / 2},${TY + 6}`} p={S.ease('4.48s', 14)} c={PAPER} w={2} dash="6 6" /></Svg> : null}
      {S.on('4.48s') ? (
        <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: 320, boxSizing: 'border-box', background: PAPER, borderRadius: 12, padding: '22px 34px', opacity: S.lin('4.48s', 10), transform: `rotate(-1deg) translateY(${(1 - S.ease('4.48s', 14)) * -30}px)`, boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: TW / 2 - 9, top: 6, width: 18, height: 18, borderRadius: 99, border: `3px solid ${rgba(INK, 0.5)}`}} />
          {lines.map(([k, a, b], i) => (
            <div key={i} style={{height: 88, borderBottom: i < 2 ? `2px dashed ${rgba(INK, 0.3)}` : undefined, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
              {S.on(k) ? <div style={{opacity: S.lin(k, 10), ...txt(32, 700, INK)}}><b>{a}</b>{b ? <span>: {b}</span> : null}</div> : null}
              {i === 1 && S.on('22.40s') ? <div style={{opacity: S.lin('22.40s', 10), ...txt(24, 700, '#7a6b4e'), marginTop: 4}}>external dependencies too</div> : null}
            </div>
          ))}
        </div>
      ) : null}
      <In at="13.12s" x={TX + TW + 40} y={TY + 40} from="left"><File t="your own file" /></In>
      <In at="20.32s" x={TX + TW + 40} y={TY + 130} from="left"><File t="your lemmas about them" /></In>
      <In at="28.56s" x={TX + TW + 40} y={TY + 222} from="left"><span style={{...txt(24, 700, C.green), border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 999, padding: '4px 14px', whiteSpace: 'normal', display: 'inline-block', width: 380}}>a monad: the outside world + failure</span></In>
      {S.on('13.12s') ? <Svg><line x1={TX + TW - 10} y1={TY + 66} x2={TX + TW + 36} y2={TY + 62} stroke={C.slate} strokeWidth={2} strokeDasharray="5 5" opacity={S.lin('13.12s', 8)} /></Svg> : null}
      {S.on('4.48s') ? <Illus x={100} y={TY + 20} at="4.48s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S8-3 · Since then
const TROWS: [string, React.ReactNode, React.ReactNode, string][] = [
  ['7.52s', 'F*', 'Lean', 'F*'],
  ['9.36s', 'no loops', <span>each loop ⇒ an auxiliary <span style={{fontFamily: MONOF}}>_loop</span> function</span>, 'no loops'],
  ['13.52s', 'no traits', 'type classes', 'no traits'],
  ['19.44s', <span style={{fontFamily: MONOF}}>_fwd + _back</span>, 'one function: the value and a backward closure', '_fwd + _back'],
];
export const F27: React.FC = () => {
  const S = useS();
  const TX = 260, TY = 330, LW = 420, RW = 980, RH = 92;
  const relabel = S.on('7.52s') ? S.lin('7.52s', 10, 8) : 0;
  return (
    <>
      <H at="0.2s" color={C.green}>Since then</H>
      {/* the end of the pipeline, in miniature */}
      {S.on('7.52s') ? (
        <div style={{position: 'absolute', left: 1180, top: 150, opacity: S.lin('7.52s', 10), display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{...txt(24, 800, C.violet), padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.violet}`}}>Aeneas</span>
          <span style={{...txt(24, 700, C.dim)}}>— symbolic →</span>
          <span style={{position: 'relative', display: 'inline-block', width: 110, height: 44}}>
            <span style={{position: 'absolute', inset: 0, ...txt(24, 800, C.violet), padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.violet}`, opacity: 1 - relabel, textAlign: 'center'}}>F*</span>
            <span style={{position: 'absolute', inset: 0, ...txt(24, 800, C.green), padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.green}`, opacity: relabel, textAlign: 'center'}}>Lean</span>
          </span>
        </div>
      ) : null}
      <In at="1.68s" x={TX} y={TY - 60} from="fade">
        <div style={{display: 'flex', gap: 0}}>
          <div style={{width: LW}}><Y22 s={26} /></div>
          <div style={{width: RW, paddingLeft: 30}}><Today s={26} /></div>
        </div>
      </In>
      <Cap at="4.96s" x={TX + LW + 30 + 150} y={TY - 58} c={C.dim} s={26}>since then</Cap>
      {TROWS.map(([k, a, b, faint], i) => {
        if (!S.on('1.68s', i * 3)) return null;
        const y = TY + i * (RH + 14);
        const filled = S.on(k);
        const tear = filled ? S.ease(k, 22, 12) : 0;
        return (
          <div key={i} style={{opacity: S.lin('1.68s', 10, i * 3)}}>
            {/* today's half: kept */}
            <div style={{position: 'absolute', left: TX + LW, top: y, width: RW, height: RH, boxSizing: 'border-box', background: PAPER, borderRadius: '0 12px 12px 0', padding: '0 30px', display: 'flex', alignItems: 'center', ...txt(30, 800, filled ? '#1d7a43' : INK), borderLeft: `3px dashed ${rgba(INK, 0.4)}`}}>
              {filled ? <span style={{opacity: S.lin(k, 10)}}>{b}</span> : null}
            </div>
            {/* the 2022 half: torn off, leaving a faint note */}
            {tear > 0 ? <div style={{position: 'absolute', left: TX + 20, top: y + 26, ...txt(26, 700, rgba(C.slate, 0.7))}}>2022: {faint}</div> : null}
            {tear < 1 ? <div style={{position: 'absolute', left: TX, top: y + tear * 160, width: LW, height: RH, boxSizing: 'border-box', background: '#ddd2b8', borderRadius: '12px 0 0 12px', padding: '0 26px', display: 'flex', alignItems: 'center', ...txt(30, 800, '#5b5a66'), opacity: 1 - tear, transform: `rotate(${tear * -14}deg)`, transformOrigin: '100% 0'}}>
              {filled ? <span style={{opacity: S.lin(k, 8)}}>{a}</span> : null}
            </div> : null}
          </div>
        );
      })}
      {/* today's Lean shape */}
      {S.on('22.72s') ? (
        <div style={{position: 'absolute', left: 720, top: 790, opacity: S.lin('22.72s', 10), borderRadius: 14, background: '#0d1328', border: `2px solid ${rgba(C.green, 0.5)}`, overflow: 'hidden'}}>
          <div style={{...txt(24, 700, C.dim), padding: '6px 20px', borderBottom: `1px solid ${C.line}`, display: 'flex', gap: 10, alignItems: 'center'}}><Today s={24} /> Lean</div>
          <div style={{fontFamily: MONOF, fontSize: 40, fontWeight: 700, whiteSpace: 'pre', padding: '12px 26px', color: C.slate}}>
            Result (<span style={{color: S.on('25.52s') ? mix(C.slate, FWD, S.lin('25.52s', 8)) : C.slate, background: S.on('25.52s') ? rgba(FWD, 0.15 * S.lin('25.52s', 8)) : undefined, borderRadius: 6}}>T</span> × <span style={{color: S.on('26.24s') ? mix(C.slate, BACK, S.lin('26.24s', 8)) : C.slate, background: S.on('26.24s') ? rgba(BACK, 0.15 * S.lin('26.24s', 8)) : undefined, borderRadius: 6}}>(T → …)</span>)
          </div>
        </div>
      ) : null}
      {S.on('24.52s') ? <div style={{position: 'absolute', left: 560, top: 810, opacity: S.lin('24.52s', 10)}}><div style={{position: 'relative', width: 120, height: 100}}><LiftIcon x={0} y={0} s={1} /></div></div> : null}
      {S.on('25.52s') ? <Lab x={1340} y={832} s={26} c={FWD} o={S.lin('25.52s', 8)}>get</Lab> : null}
      {S.on('26.24s') ? <Lab x={1340} y={872} s={26} c={BACK} o={S.lin('26.24s', 8)}>set</Lab> : null}
    </>
  );
};
