// Scenes for section 8: The editor (S8-1)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {Illus} from '../fx';
import {LibCard, libGeo, TOK, txt, lerp, clamp01, bell, typed} from '../motifs';

const JSON_LINES = [
  '{',
  '  "rust-analyzer.check.overrideCommand": [',
  '    "cargo",',
  '    "creusot",',
  '    "--only=coma",',
  '    "--",',
  '    "--message-format=json"',
  '  ],',
  '  "rust-analyzer.cargo.extraEnv": {',
  '    "RUSTUP_TOOLCHAIN": "nightly-2026-10-26",',
  '    "RUSTFLAGS": "--cfg creusot --cfg feature=\\"creusot\\""',
  '  }',
  '}',
];

// ---------------------------------------------------------------- S8-1 · Contracts in the editor
export const F20: React.FC = () => {
  const S = useS();
  const EX = 100, EY = 250, es = 28;
  const g = libGeo(EX, EY, es);
  const EW = Math.round(g.padL + 32 * g.cw + es);
  const footY = EY + g.h + 6;
  const JX = 800, JY = 250, js = 24, jlh = 36;
  const jcw = js * 0.6;
  const jy = (i: number) => JY + 50 + i * jlh;
  // which JSON lines are lit
  const litOv = S.on('10.72s') ? 1 : 0, litEnv = S.on('15.76s') ? 1 : 0;
  const lineLit = (i: number) => (i >= 1 && i <= 7 ? litOv : 0) || (i === 8 || i === 11 ? litEnv : 0) || (i === 9 && S.on('20.72s') ? 1 : 0) || (i === 10 && S.on('22.64s') ? 1 : 0);
  // the probe: the old one unplugs on "replaces", the new one plugs in on "compiler,"
  const oldOut = S.ease('7.52s', 16);
  const newIn = S.ease('10.72s', 14);
  const tipY = g.ly(4);
  const scan = S.on('13.92s') ? S.lin('13.92s', 24) : -1;
  const typo = S.on('31.40s');
  const saved = S.on('34.00s');
  const cmd = 'cargo creusot --only=coma -- --message-format=json';
  return (
    <>
      <H color={C.blue}>Contracts in the editor</H>
      {/* the editor */}
      <In at="1.04s" x={0} y={0} from="fade">
        <LibCard x={EX} y={EY} s={es} title={saved && !S.on('34.00s', 20) ? 'src/lib.rs  ● saved' : 'src/lib.rs'}
          fx={typo ? {4: {t: <span style={{color: C.violet, fontWeight: 700}}>{'#[ensures('}<span style={{color: C.violet}}>{typed('reslt@', S.lin('31.40s', 8))}</span>{' == a@ + 1)]'}</span>}} : {}} />
        <div style={{position: 'absolute', left: EX, top: footY, width: EW, height: 44, borderRadius: 10, background: C.panel, border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
          {S.on('2.64s') ? <div style={{position: 'absolute', left: 14, top: 6, padding: '2px 12px', borderRadius: 6, background: rgba(C.slate, 0.25 * S.lin('2.64s', 8) + 0.05), border: `2px solid ${C.slate}`, ...txt(22, 700, C.text, true)}}>rust-analyzer</div> : null}
        </div>
      </In>
      {/* the save flash and the squiggle under reslt */}
      {saved ? <div style={{position: 'absolute', left: EX, top: EY, width: EW, height: g.h, borderRadius: 16, boxShadow: `0 0 0 4px ${rgba(C.text, 0.6 * (1 - S.lin('34.00s', 12)))}`}} /> : null}
      {S.on('34.00s', 4) ? (() => {
        const b = g.box([4, 10, 15]);
        const w = b.w * S.lin('34.00s', 10, 4);
        return <svg style={{position: 'absolute', left: b.x, top: b.y + b.h - 12, overflow: 'visible'}} width={Math.max(1, w)} height={10}><path d={`M0,5 ${Array.from({length: Math.ceil(w / 10)}, (_, q) => `Q${q * 10 + 2.5},${q % 2 ? 10 : 0} ${q * 10 + 5},5 T${q * 10 + 10},5`).join(' ')}`} fill="none" stroke={C.red} strokeWidth={3} /></svg>;
      })() : null}
      {S.on('34.00s') ? <div style={{position: 'absolute', left: EX + EW - 140, top: footY + 116}}><Illus x={0} y={0} t="sketch" /></div> : null}
      {/* the probes */}
      {S.on('s1') && oldOut < 1 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin('s1', 8) * (1 - oldOut)}} width={1920} height={1080}>
          <path d={`M${EX + 80},${footY + 44} C${EX + 60},${footY + 120} ${EX - 60 - 200 * oldOut},${tipY + 120 + 300 * oldOut} ${EX - 30 - 60 * oldOut},${tipY + 200 * oldOut}`} fill="none" stroke={C.slate} strokeWidth={5} />
          <rect x={EX - 46 - 60 * oldOut} y={tipY - 14 + 200 * oldOut} width={44} height={28} rx={6} fill="#3b414e" stroke={C.slate} strokeWidth={3} />
        </svg>
      ) : null}
      {S.on('s1') && oldOut < 1 ? <div style={{position: 'absolute', left: EX, top: footY + 70, opacity: S.lin('s1', 8) * (1 - oldOut), ...txt(28, 700, C.slate, true)}}>cargo check</div> : null}
      {newIn > 0 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: newIn}} width={1920} height={1080}>
          <path d={`M${EX + 80},${footY + 44} C${EX + 60},${footY + 120} ${EX - 60},${tipY + 120} ${EX - 30},${tipY}`} fill="none" stroke={C.teal} strokeWidth={5} />
          <rect x={EX - 46} y={(scan >= 0 && scan < 1 ? lerp(g.ly(3), g.ly(4), scan) : tipY) - 14} width={44} height={28} rx={6} fill="#2f4a44" stroke={C.teal} strokeWidth={3} />
        </svg>
      ) : null}
      {scan >= 0 && scan < 1 ? <div style={{position: 'absolute', left: EX + 10, top: lerp(g.ly(3), g.ly(4), scan) - g.lh / 2, width: EW - 20, height: g.lh, background: rgba(C.teal, 0.18), borderRadius: 6}} /> : null}
      {newIn > 0 ? <div style={{position: 'absolute', left: EX, top: footY + 70, ...txt(22, 700, C.teal, true)}}>{typed(cmd, S.lin('10.72s', 40))}</div> : null}
      {/* settings.json */}
      <In at="5.76s" x={JX} y={JY} w={1020} from="right">
        <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, height: 50 + JSON_LINES.length * jlh + 20, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          <div style={{padding: '0 20px', height: 40, lineHeight: '40px', background: C.panel, borderBottom: `1px solid ${C.line}`, borderRadius: '14px 14px 0 0', ...txt(22, 700, C.dim, true)}}>.vscode/settings.json</div>
        </div>
      </In>
      {S.on('5.76s') ? JSON_LINES.map((l, i) => {
        const lit = lineLit(i);
        return <div key={i} style={{position: 'absolute', left: JX + 24, top: jy(i), opacity: S.lin('5.76s', 10) * (lit ? 1 : 0.42), ...txt(js, lit ? 600 : 500, lit ? (i === 9 || i === 10 ? C.gold : C.text) : C.text, true), lineHeight: `${jlh}px`, whiteSpace: 'pre'}}>{l}</div>;
      }) : null}
      {S.on('24.44s') ? (
        <>
          <div style={{position: 'absolute', left: JX + 24 + 25 * jcw - 6, top: jy(9) - 2, width: 18 * jcw + 12, height: jlh + 4, borderRadius: 6, border: `2.5px dashed ${C.gold}`, opacity: S.lin('24.44s', 8)}} />
          <div style={{position: 'absolute', left: JX + 24 + 44 * jcw + 14, top: jy(9) + 4, opacity: S.lin('24.44s', 8, 4), padding: '0 8px', background: '#111318', ...txt(24, 600, C.gold), fontStyle: 'italic'}}>for example: yours may differ</div>
        </>
      ) : null}
      {S.on('28.00s') ? <div style={{position: 'absolute', left: JX + 24, top: jy(13) + 20, opacity: S.lin('28.00s', 8)}}><Chip mono color={C.gold} size={26}>cargo creusot version</Chip></div> : null}
      {/* the caveats, tied to the card's corner */}
      {[['38.00s', <>assumes rustup{S.on('39.84s') ? <span style={{opacity: S.lin('39.84s', 8)}}> · not under Nix</span> : null}</>], ['42.08s', 'only in Creusot projects']].map(([k, t], i) => S.on(k as string) ? (
        <div key={i} style={{position: 'absolute', left: JX + 1020 - 470 + i * 0, top: jy(13) + 20 + i * 66, width: 470, opacity: S.lin(k as string, 8), transform: `rotate(${i ? 2 : -2}deg) translateY(${(1 - S.sp(k as string)) * -20}px)`}}>
          <div style={{display: 'inline-block', padding: '6px 16px', borderRadius: 8, background: rgba(C.orange, 0.16), border: `2.5px solid ${C.orange}`, ...txt(28, 700, C.orange)}}>⚠ {t}</div>
        </div>
      ) : null)}
    </>
  );
};
