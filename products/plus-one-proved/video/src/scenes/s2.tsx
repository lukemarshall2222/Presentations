// Scenes for section 2: A new project (S2-1)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {Illus} from '../fx';
import {Bench, txt, lerp, clamp01, typed} from '../motifs';

/** The specimen: a small glass block etched `fn add_one`, with the lilac contract label stuck on it. */
export const Specimen: React.FC<{x: number; y: number; s?: number; p?: number; label?: number}> = ({x, y, s = 1, p = 1, label = 1}) => p > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: 190, height: 150, transform: `scale(${s}) translateY(${(1 - clamp01(p)) * 30}px)`, transformOrigin: '0 0', opacity: Math.min(1, p * 2)}}>
    <div style={{position: 'absolute', left: 10, top: 0, width: 170, height: 150, borderRadius: 16, background: `linear-gradient(135deg, ${rgba('#dfe8f0', 0.22)}, ${rgba('#dfe8f0', 0.06)})`, border: `2.5px solid ${rgba('#dfe8f0', 0.6)}`}} />
    <div style={{position: 'absolute', left: 10, top: 100, width: 170, textAlign: 'center', ...txt(24, 700, rgba('#e8eef5', 0.9), true)}}>fn add_one</div>
    {label > 0 ? (
      <div style={{position: 'absolute', left: 30, top: 22 - (1 - label) * 20, width: 130, height: 60, borderRadius: 8, background: rgba(C.violet, 0.3), border: `2.5px solid ${C.violet}`, opacity: label, transform: 'rotate(-4deg)'}}>
        {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 12, top: 14 + i * 18, width: 100 - i * 14, height: 6, borderRadius: 3, background: C.violet}} />)}
      </div>
    ) : null}
  </div>
) : null;

const Doc: React.FC<{c: string}> = ({c}) => (
  <svg width={40} height={50} viewBox="0 0 46 56" style={{flex: 'none'}}><path d="M3,3 H30 L43,16 V53 H3 Z" fill={rgba(c, 0.14)} stroke={c} strokeWidth={3} strokeLinejoin="round" /><path d="M30,3 V16 H43" fill="none" stroke={c} strokeWidth={3} /></svg>
);

// ---------------------------------------------------------------- S2-1 · cargo creusot new
export const F05: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 400, TW = 1340, TH = 400;
  const out = S.ease('5.40s', 22);
  const comps = S.lin('7.12s', 14);
  const CWD = 312, CG = 14;
  const cx = (i: number) => TX + 24 + i * (CWD + CG);
  const files: [string, string, string][] = [['10.48s', 'Cargo.toml', C.blue], ['16.48s', 'why3find.json', C.slate], ['22.24s', '.gitignore', C.dim], ['23.92s', 'src/lib.rs', C.blue]];
  const cmd = 'cargo creusot new ';
  const nm = 'project-name';
  const tp = S.lin('2.00s', 28);
  const full = cmd + nm;
  const shown = Math.round(full.length * tp);
  const lit = S.lin('3.84s', 8);
  return (
    <>
      <H color={C.blue}><span style={{fontFamily: MONO, fontSize: 56}}>cargo creusot new</span></H>
      <Bench y={880} />
      {/* the tray slides out from under the terminal */}
      {out > 0 ? (
        <div style={{position: 'absolute', left: TX, top: lerp(250, TY, out), width: TW, height: TH, opacity: Math.min(1, out * 3)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(180deg, #3a3f4a, #2c3039)', border: `3px solid ${C.slate}`, boxShadow: '0 22px 50px rgba(0,0,0,0.55)'}} />
          <div style={{position: 'absolute', left: 24, top: -26, padding: '4px 16px', borderRadius: 8, background: '#efe9de', ...txt(30, 700, '#2b2620', true)}}>project-name/</div>
        </div>
      ) : null}
      {comps > 0 ? [0, 1, 2, 3].map(i => (
        <div key={i} style={{position: 'absolute', left: cx(i), top: TY + 40, width: CWD, height: TH - 64, borderRadius: 12, background: '#1c1f25', border: `2.5px solid ${rgba(C.slate, 0.7)}`, opacity: comps, boxSizing: 'border-box'}} />
      )) : null}
      {files.map(([k, name, c], i) => S.on(k) ? (
        <div key={name} style={{position: 'absolute', left: cx(i) + 20, top: TY + 64 + (1 - S.sp(k)) * 20, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin(k, 8)}}>
          <Doc c={c} />
          <div style={{...txt(28, 700, C.text, true)}}>{name}</div>
        </div>
      ) : null)}
      {/* Cargo.toml: creusot-std */}
      {S.on('12.96s') ? <div style={{position: 'absolute', left: cx(0) + 24, top: TY + 160, opacity: S.lin('12.96s', 8)}}><Chip mono color={C.violet} size={26}>creusot-std</Chip></div> : null}
      {S.on('14.88s') ? <div style={{position: 'absolute', left: cx(0) + 24, top: TY + 226, width: 270, opacity: S.lin('14.88s', 10), ...txt(24, 500, C.dim), whiteSpace: 'normal'}}>provides the contracts</div> : null}
      {/* why3find.json: a paper seal */}
      {S.on('19.36s') ? <div style={{position: 'absolute', left: cx(1) + 24, top: TY + 150, opacity: S.lin('19.36s', 10), ...txt(24, 500, C.dim)}}>prover settings</div> : null}
      {S.on('21.32s') ? (
        <div style={{position: 'absolute', left: cx(1) - 8, top: TY + 220, width: CWD + 16, height: 64, transform: `rotate(-8deg) scale(${lerp(1.3, 1, S.sp('21.32s', 0, {damping: 12}))})`, opacity: S.lin('21.32s', 6), borderRadius: 4, background: '#e8dcc0', border: '2px solid #b49a68', boxShadow: '0 8px 18px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, '#6b4f1f')}}>leave sealed</div>
      ) : null}
      {/* src/lib.rs: the specimen and its label */}
      <Specimen x={cx(3) + 60} y={TY + 160} p={S.on('26.40s') ? S.sp('26.40s') : 0} label={S.on('27.84s') ? S.sp('27.84s') : 0} />
      {/* the terminal line */}
      <div style={{position: 'absolute', left: TX, top: 250, width: 1000, padding: '16px 24px', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)', ...txt(36, 500, C.text, true), opacity: S.lin('2.00s', 6), boxSizing: 'border-box'}}>
        <span style={{color: C.green}}>$ </span>{full.slice(0, Math.min(shown, cmd.length))}
        <span style={{color: lit > 0 ? C.gold : C.text, fontWeight: lit > 0 ? 800 : 500, textShadow: lit > 0 ? `0 0 ${12 * lit}px ${rgba(C.gold, 0.7)}` : undefined}}>{shown > cmd.length ? full.slice(cmd.length, shown) : ''}</span>
      </div>
      {/* flags, clipped to the tray's outer edge */}
      {[['29.36s', '--main'], ['30.32s', '--tests'], ['31.44s', '--no-std']].map(([k, t], i) => S.on(k) ? (
        <div key={t} style={{position: 'absolute', left: TX + TW - 14, top: TY + 50 + i * 92, opacity: S.lin(k, 8), transform: `translateX(${(1 - S.sp(k)) * 60}px)`, display: 'flex', alignItems: 'center'}}>
          <div style={{width: 34, height: 18, borderRadius: 4, background: C.slate}} />
          <Chip mono color={C.blue} size={30}>{t}</Chip>
        </div>
      ) : null)}
      {S.on('33.28s') ? <div style={{position: 'absolute', left: TX + TW + 30, top: TY + 330, opacity: S.lin('33.28s', 10), ...txt(30, 500, C.dim), fontStyle: 'italic'}}>optional</div> : null}
      <Illus x={1600} y={150} at="5.40s" />
    </>
  );
};
