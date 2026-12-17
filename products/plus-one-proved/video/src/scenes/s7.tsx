// Scenes for section 7: Existing projects (S7-1)
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Bench, Prompt, txt, lerp, clamp01, bell, typed} from '../motifs';

const FileTag: React.FC<{name: string; c?: string; o?: number; dashed?: boolean; s?: number}> = ({name, c = C.text, o = 1, dashed, s = 26}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, opacity: o, padding: '8px 12px', borderRadius: 8, border: dashed ? `2px dashed ${C.dim}` : `2px solid ${rgba(C.slate, 0.6)}`, background: dashed ? 'transparent' : '#22252c'}}>
    <svg width={26} height={32} viewBox="0 0 46 56"><path d="M3,3 H30 L43,16 V53 H3 Z" fill="none" stroke={dashed ? C.dim : c} strokeWidth={4} /></svg>
    <span style={{...txt(s, 700, dashed ? C.dim : c, true)}}>{name}</span>
  </div>
);

// ---------------------------------------------------------------- S7-1 · An existing project (lightLeak)
export const F19: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 420, SW = 250, SG = 14, TW = 4 * SW + 3 * SG + 40, TH = 250;
  const sx = (i: number) => TX + 20 + i * (SW + SG);
  const fade3 = 1 - S.lin('23.68s', 12);
  const cover = S.ease('14.52s', 14);
  const libOpen = S.ease('17.44s', 16);
  // the photograph
  const leakP = S.on('23.68s') ? S.lin('23.68s', 60) : 0;
  const leakOn = S.on('23.68s') && leakP < 1;
  const PX = 520, PY = 300, PW = 860, PH = 480;
  return (
    <>
      <H color={C.blue}>An existing project</H>
      <Bench y={880} />
      {fade3 > 0 ? (
        <div style={{opacity: fade3}}>
          {/* the crate's tray */}
          <In at="2.40s" x={TX} y={TY} w={TW} h={TH} from="left">
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg, #3d3a35, #2e2c28)', border: `3px solid #7a6f5c`}} />
            <div style={{position: 'absolute', left: 20, top: -24, padding: '3px 14px', borderRadius: 8, background: '#efe9de', ...txt(28, 700, '#2b2620')}}>your crate</div>
            {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 20 + i * (SW + SG), top: 30, width: SW, height: TH - 56, borderRadius: 10, background: '#1c1f25', border: `2px ${i >= 2 ? 'dashed' : 'solid'} ${rgba(C.slate, 0.6)}`, boxSizing: 'border-box'}} />)}
          </In>
          {S.on('2.40s') ? (
            <>
              <div style={{position: 'absolute', left: sx(0) + 14, top: TY + 50, opacity: S.lin('2.40s', 10, 6)}}><FileTag name="Cargo.toml" c={C.blue} /></div>
              <div style={{position: 'absolute', left: sx(1) + 14, top: TY + 50, opacity: S.lin('2.40s', 10, 6)}}>
                <div style={{...txt(28, 700, C.blue, true)}}>src/</div>
                {['lib.rs', 'parse.rs', 'util.rs'].map((f, i) => <div key={f} style={{marginTop: 6, ...txt(24, 600, i === 0 && libOpen > 0 ? C.gold : '#c9ced8', true)}}>· {f}</div>)}
              </div>
            </>
          ) : null}
          {/* src/ under a clear cover */}
          {cover > 0 ? <div style={{position: 'absolute', left: sx(1) - 6, top: TY + 24 - (1 - cover) * 60, width: SW + 12, height: TH - 44, borderRadius: 12, background: rgba('#dfe8f0', 0.1), border: `2.5px solid ${rgba('#dfe8f0', 0.6)}`, opacity: cover}} /> : null}
          {S.on('15.72s') ? <div style={{position: 'absolute', left: sx(1) + 40, top: TY + TH + 10, opacity: S.lin('15.72s', 8), padding: '2px 12px', borderRadius: 6, background: '#efe9de', ...txt(24, 700, '#2b2620')}}>untouched</div> : null}
          {/* new files only in the empty slots */}
          {S.on('9.92s') ? <div style={{position: 'absolute', left: sx(2) + 8, top: TY + 50 + (1 - S.sp('9.92s')) * 30, opacity: S.lin('9.92s', 8)}}><FileTag name="why3find.json" c={C.slate} s={22} /></div> : null}
          {S.on('12.16s') ? <div style={{position: 'absolute', left: sx(3) + 14, top: TY + 50 + (1 - S.sp('12.16s')) * 30, opacity: S.lin('12.16s', 8)}}><FileTag name=".gitignore" c={C.dim} /></div> : null}
          {S.on('13.48s') ? (
            <div style={{position: 'absolute', left: sx(3) + 14, top: TY + 130, opacity: S.lin('13.48s', 8)}}>
              <FileTag name=".gitignore" dashed s={22} />
              <div style={{marginTop: 8, ...txt(24, 600, C.dim), fontStyle: 'italic'}}>only if missing</div>
            </div>
          ) : null}
          {/* the command and the Cargo.toml line */}
          <In at="5.28s" x={TX} y={270} from="fade"><Prompt x={0} y={0} t="cargo creusot init" p={S.lin('5.28s', 14)} s={34} /></In>
          {S.on('6.24s') ? (
            <div style={{position: 'absolute', left: TX, top: TY + TH + 60, width: 470, padding: '12px 20px', borderRadius: 10, background: '#111318', border: `2px solid ${C.line}`, transformOrigin: 'top', transform: `scaleY(${S.ease('6.24s', 10)})`, boxSizing: 'border-box'}}>
              <div style={{...txt(26, 600, C.dim, true)}}>[dependencies]</div>
              {S.on('7.20s') ? <div style={{...txt(26, 700, C.green, true), clipPath: `inset(0 ${(1 - S.lin('7.20s', 10)) * 100}% 0 0)`}}>+ creusot-std</div> : null}
            </div>
          ) : null}
          {/* s2: src/lib.rs opens, the prelude line added at its top */}
          {S.on('17.44s') ? (
            <div style={{position: 'absolute', left: 1220, top: 300, width: 640, opacity: libOpen, transform: `translateY(${(1 - libOpen) * 60}px)`}}>
              <div style={{borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, overflow: 'hidden'}}>
                <div style={{padding: '8px 20px', background: C.panel, borderBottom: `1px solid ${C.line}`, ...txt(22, 700, C.dim, true)}}>src/lib.rs</div>
                <div style={{padding: '14px 20px'}}>
                  <div style={{height: 44, ...txt(28, 700, S.on('19.92s') ? C.blue : C.text, true), textShadow: S.on('19.92s') ? `0 0 ${12 * (1 - S.lin('19.92s', 30))}px ${C.blue}` : undefined, clipPath: `inset(0 ${(1 - S.lin('18.48s', 18)) * 100}% 0 0)`}}>use creusot_std::prelude::*;</div>
                  <div style={{height: 44, ...txt(28, 500, C.dim, true), fontStyle: 'italic'}}>// your existing code …</div>
                  <div style={{height: 44, ...txt(28, 700, C.violet, true), opacity: S.lin('21.76s', 10)}}>#[ensures(…)]</div>
                  <div style={{height: 44, ...txt(28, 500, C.dim, true)}}>pub fn …</div>
                </div>
              </div>
              <Illus x={0} y={300} />
            </div>
          ) : null}
        </div>
      ) : null}
      {/* s3: the older workflow as an old photograph */}
      {S.on('23.68s') ? (
        <div style={{position: 'absolute', left: PX, top: PY + (1 - S.sp('23.68s')) * 80, width: PW, height: PH, opacity: S.lin('23.68s', 8) * (1 - 0.45 * S.ease('37.92s', 12)), transform: 'rotate(-2.5deg)'}}>
          <div style={{position: 'absolute', inset: 0, background: '#e9dcc0', boxShadow: '0 24px 60px rgba(0,0,0,0.6)', borderRadius: 4}} />
          <div style={{position: 'absolute', left: 26, top: 26, right: 26, bottom: 70, background: 'linear-gradient(160deg, #6d5b43, #3f3426)', filter: 'sepia(0.6)'}}>
            {S.on('26.56s') ? <div style={{position: 'absolute', left: 40, top: 60, opacity: S.lin('26.56s', 10), ...txt(40, 700, '#f2e6cc', true)}}>why3session.xml</div> : null}
            {S.on('29.60s') ? <div style={{position: 'absolute', left: 40, top: 160, opacity: S.lin('29.60s', 10), ...txt(36, 600, '#f2e6cc', true)}}>$ cargo creusot why3 ide FILE</div> : null}
          </div>
          <div style={{position: 'absolute', left: 30, bottom: 18, ...txt(26, 600, '#6b5a40'), fontStyle: 'italic'}}>an older workflow</div>
          {leakOn ? (
            <Fx x={0} y={0} w={PW} h={PH} effects={[lightLeak({seed: 5, hueShift: 10, progress: leakP})]} style={{mixBlendMode: 'screen', opacity: 0.6}}>
              <div style={{position: 'absolute', inset: 0, background: '#000'}} />
            </Fx>
          ) : null}
        </div>
      ) : null}
      {S.on('33.44s') ? (
        <div style={{position: 'absolute', left: 1460, top: 700, opacity: S.lin('33.44s', 10) * (1 - 0.45 * S.ease('37.92s', 12))}}>
          <svg width={220} height={80} style={{overflow: 'visible'}}>
            <ellipse cx={110} cy={44} rx={104} ry={30} fill={rgba('#8b93a5', 0.3)} stroke="#c9ced8" strokeWidth={3} />
            <ellipse cx={110} cy={38} rx={104} ry={30} fill={rgba('#b8a888', 0.35)} stroke="#c9ced8" strokeWidth={2.5} />
            {Array.from({length: 26}, (_, i) => <circle key={i} cx={30 + ((i * 37) % 160)} cy={22 + ((i * 13) % 34)} r={2.2} fill="#c9b89a" opacity={0.8} />)}
          </svg>
          <div style={{...txt(26, 700, '#c9ced8', true), marginTop: 4}}>Coma, as it was</div>
          {S.on('35.20s') ? <div style={{...txt(28, 600, C.dim), fontStyle: 'italic', opacity: S.lin('35.20s', 8)}}>no recompile</div> : null}
        </div>
      ) : null}
      {S.on('37.92s') ? (
        <div style={{position: 'absolute', left: 820, top: 740 + (1 - S.sp('37.92s')) * 120, opacity: S.lin('37.92s', 8)}}>
          <div style={{padding: '22px 34px', borderRadius: 14, background: '#0b0c10', border: `3px solid ${C.green}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', ...txt(44, 600, C.text, true)}}><span style={{color: C.green}}>$ </span>cargo creusot -i</div>
          {S.on('39.00s') ? <div style={{position: 'absolute', right: -20, top: -30, padding: '4px 14px', borderRadius: 8, background: C.green, transform: 'rotate(4deg)', opacity: S.lin('39.00s', 6), ...txt(28, 800, C.bg)}}>prefer this</div> : null}
        </div>
      ) : null}
    </>
  );
};
