// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, FONT, MONO, rgba, useS, In, H} from '../kit';
import {Fx, Illus} from '../fx';
import {Door, HG, KeyCard, ProverBox, txt, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- the lobby letter board (S0-2, recalled in S9-2)
/** Letters pressed into a groove one after another from frame f0, `per` frames apart. */
export const Press: React.FC<{t: string; f0: number; per?: number; s?: number; c?: string; out?: number; mono?: string[]}> = ({t, f0, per = 1.2, s = 44, c = '#f4f1ea', out, mono = []}) => {
  const S = useS();
  const words = t.split(/(\s+)/);
  let k = 0;
  return (
    <span style={{whiteSpace: 'pre'}}>
      {words.map((w, wi) => {
        const isMono = mono.includes(w);
        return (
          <span key={wi} style={{fontFamily: isMono ? MONO : FONT}}>
            {w.split('').map((ch, i) => {
              const at = f0 + (k++) * per;
              const p = clamp01((S.f - at) / 4);
              const o = out === undefined ? 1 : 1 - clamp01((S.f - out - (k - 1) * 0.5) / 4);
              return <span key={i} style={{display: 'inline-block', fontSize: s, fontWeight: isMono ? 700 : 800, color: c, opacity: p * o, transform: `scale(${1.35 - 0.35 * p}) translateY(${(1 - o) * 14}px)`, letterSpacing: isMono ? 0 : 2, minWidth: ch === ' ' ? s * 0.3 : undefined, textTransform: isMono ? 'none' : 'uppercase'}}>{ch}</span>;
            })}
          </span>
        );
      })}
    </span>
  );
};

export const Board: React.FC<{light: number; children?: React.ReactNode}> = ({light, children}) => (
  <div style={{position: 'absolute', left: 230, top: 170, width: 1460, height: 690}}>
    <div style={{position: 'absolute', inset: -18, borderRadius: 20, background: 'linear-gradient(180deg, #5a4a3a, #3c3128)', boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#0e0f12', backgroundImage: `repeating-linear-gradient(180deg, transparent 0 22px, ${rgba('#ffffff', 0.05)} 22px 24px)`}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: `radial-gradient(1200px 380px at 50% -10%, ${rgba('#fff3d8', 0.16 * light)}, transparent 70%)`}} />
    {children}
  </div>
);

export const F01: React.FC = () => {
  const S = useS();
  // the code line, built from parts so each can be lit
  const CX = 150, CY = 250, FS = 40, cw = FS * 0.6, PAD = 34;
  const parts: {t: string; k?: string}[] = [
    {t: 'let link_last = '}, {t: 'unsafe', k: 'unsafe'}, {t: ' '}, {t: '{', k: 'br'}, {t: ' '}, {t: '&mut *', k: 'deref'}, {t: '('}, {t: 'self.last', k: 'ptr'}, {t: ' '},
    {t: 'as *mut Link<T>', k: 'cast'}, {t: ')'}, {t: ' '}, {t: '}', k: 'br'}, {t: ';'},
  ];
  const lit = {ptr: S.lin('3.12s', 10), cast: S.lin('4.32s', 10), deref: S.lin('5.12s', 10), unsafe: S.lin('7.12s', 10)} as Record<string, number>;
  const colOf = (t: string) => /^(let|unsafe|as|mut)$/.test(t) ? '#d6a8e8' : C.text;
  // where the braces start and end (columns)
  const braceA = 'let link_last = unsafe '.length, braceB = 'let link_last = unsafe { &mut *(self.last as *mut Link<T>) }'.length;
  const ptrCol = 'let link_last = unsafe { &mut *('.length;
  const border = S.ease('7.12s', 16);
  // the door
  const k = 1.15, DX = 960 - (HG.DW * k) / 2, FY = 990;
  const doorIn = S.sp('s1');
  const open = S.ease('23.28s', 12) * (1 - S.ease('s2', 14));
  const amt = clamp01((S.f - S.at('23.28s')) / 15) * 0.9 * (1 - clamp01((S.f - S.at('s2')) / 9));
  const fxOn = amt > 0.001;
  // lamps
  const lamps = [{x: 560, t: 'not null', at: '14.80s'}, {x: 960, t: 'still alive', at: '17.32s'}, {x: 1360, t: 'nothing else using it', at: '20.08s'}];
  const fills = ['36.40s', '37.12s', '37.84s'];
  // the key card that clips to self.last
  const cardX = CX + PAD + ptrCol * cw - 10;
  const cardP = S.ease('32.48s', 26);
  const cardOn = S.on('32.48s');
  const cardCX = lerp(-260, cardX, cardP), cardY = 346;
  return (
    <>
      <H color={C.red}>Who checks the unsafe block?</H>
      {/* the line */}
      <In at={0} d={4} x={CX} y={CY} w={1620}>
        <div style={{position: 'relative', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: `20px ${PAD}px 20px ${PAD}px`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 12, top: 18, width: 8, height: FS * 1.4, borderRadius: 3, background: C.blue}} />
          <div style={{fontFamily: MONO, fontSize: FS, lineHeight: 1.4, whiteSpace: 'pre', position: 'relative'}}>
            {parts.map((p, i) => {
              const L = p.k ? lit[p.k] ?? 0 : 0;
              const words = p.k ? [p.t] : p.t.split(/(\s+|[^\w\s]+)/).filter(Boolean);
              return (
                <span key={i} style={{position: 'relative', color: p.k === 'unsafe' ? (lit.unsafe > 0 ? C.red : '#d6a8e8') : undefined, fontWeight: p.k === 'unsafe' && lit.unsafe > 0 ? 800 : undefined, background: (p.k === 'cast' || p.k === 'deref') ? rgba(C.gold, 0.3 * L) : undefined, borderRadius: 6}}>
                  {words.map((w, j) => <span key={j} style={{color: p.k === 'unsafe' ? undefined : p.k === 'cast' || p.k === 'deref' ? (L > 0 ? C.gold : colOf(w)) : colOf(w)}}>{w}</span>)}
                  {p.k === 'ptr' ? <span style={{position: 'absolute', left: 0, bottom: -4, height: 4, width: `${L * 100}%`, background: C.blue, borderRadius: 2}} /> : null}
                </span>
              );
            })}
            {/* dashed red border round the braces */}
            {border > 0 ? <div style={{position: 'absolute', left: braceA * cw - 10, top: -8, width: (braceB - braceA) * cw + 20, height: FS * 1.4 + 16, border: `3px dashed ${C.red}`, borderRadius: 10, opacity: border}} /> : null}
          </div>
        </div>
      </In>
      {/* the compiler badge at the border's edge */}
      {S.on('7.12s') ? (
        <div style={{position: 'absolute', left: CX + PAD + braceB * cw - 60, top: CY - 30, opacity: S.lin('7.12s', 12), padding: '4px 14px', borderRadius: 999, background: lerp(1, 0, S.lin('10.40s', 12)) > 0.5 ? rgba(C.slate, 0.3) : '#2a2d35', border: `2px solid ${S.on('10.40s') ? '#4a4f5a' : C.slate}`, ...txt(24, 700, S.on('10.40s') ? '#6a707c' : C.text)}}>
          compiler{S.on('10.40s') ? ' · off' : ''}
        </div>
      ) : null}
      {/* the door that self.last leads to */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: DX - HG.DW * k * 0, top: FY - HG.FY * k, width: HG.DW, height: 1, transform: `scale(${k})`, transformOrigin: '0 0', opacity: Math.min(1, doorIn * 1.5)}}>
          <Door noSign r={{x: 0, plate: '#212', open}} interior={
            <Fx w={HG.DW} h={HG.DH} effects={fxOn ? [noise({amount: amt, seed: Math.floor(S.f / 2) % 97})] : []}>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #34363d, #22242a)'}} />
            </Fx>
          } />
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={110} y={940} t="illustration: an address drawn as a room number" at="s1" d={10} /> : null}
      {/* the three promise lamps */}
      {lamps.map((l, i) => {
        if (!S.on(l.at)) return null;
        const p = S.sp(l.at);
        const fl = S.ease(fills[i], 10);
        return (
          <div key={i} style={{position: 'absolute', left: l.x - 160, top: 520, width: 320, textAlign: 'center', opacity: Math.min(1, p * 1.5)}}>
            <div style={{margin: '0 auto', width: 54, height: 54, borderRadius: 27, border: `4px solid ${fl > 0.5 ? C.green : C.gold}`, background: fl > 0 ? rgba(C.green, 0.85 * fl) : 'transparent', boxShadow: fl > 0 ? `0 0 ${26 * fl}px ${rgba(C.green, 0.9)}` : undefined, transform: `scale(${0.6 + 0.4 * p})`}} />
            <div style={{marginTop: 10, ...txt(28, 700, fl > 0.5 ? C.green : C.text)}}>{l.t}</div>
          </div>
        );
      })}
      {/* threads from the card to the lamps */}
      {cardOn ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          {lamps.map((l, i) => {
            const p = S.ease(fills[i], 12);
            if (p <= 0) return null;
            const x1 = cardCX + 85, y1 = cardY + 96, x2 = l.x, y2 = 520;
            return <line key={i} x1={x1} y1={y1} x2={lerp(x1, x2, p)} y2={lerp(y1, y2, p)} stroke={C.teal} strokeWidth={3} strokeDasharray="7 6" />;
          })}
        </svg>
      ) : null}
      {/* undefined behaviour */}
      {S.on('23.92s') && !S.on('s2') ? <div style={{position: 'absolute', left: 1110, top: 800, opacity: S.lin('23.92s', 8) * (1 - S.lin('s2', 8)), ...txt(40, 800, C.red), fontStyle: 'italic'}}>undefined behaviour</div> : null}
      {/* the prover */}
      {S.on('28.40s') ? <ProverBox x={1560} y={700} w={250} h={170} op={S.lin('28.40s', 12)} /> : null}
      {S.on('28.40s') ? <div style={{position: 'absolute', left: 1480, top: 886, width: 400, textAlign: 'center', opacity: S.lin('28.40s', 12, 8), ...txt(26, 600, C.slate)}}>a verifier</div> : null}
      {/* the permission */}
      {cardOn ? <KeyCard x={cardCX} y={cardY} w={180} h={96} c={{op: Math.min(1, cardP * 2), type: undefined}} /> : null}
      {cardOn ? <div style={{position: 'absolute', left: cardCX + 196, top: cardY + 6, opacity: S.lin('32.48s', 10, 16), ...txt(28, 700, C.teal)}}>permission</div> : null}
      {S.on('34.64s') ? <div style={{position: 'absolute', left: cardCX + 196, top: cardY + 46, opacity: 0.8 * S.lin('34.64s', 12), ...txt(26, 500, C.dim), fontStyle: 'italic'}}>seen only by the proof</div> : null}
    </>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const rows = [
    {t: 'permissions', at: '7.52s'},
    {t: 'an invariant', at: '9.84s'},
    {t: 'a view', at: '13.12s'},
    {t: 'three methods', at: '17.28s'},
  ];
  const light = 0.7 + 0.3 * S.ease('18.48s', 20) + (S.on('18.48s') ? 0 : 0.15 * Math.sin(S.f / 6) * 0);
  return (
    <>
      <Board light={light}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 54, textAlign: 'center'}}>
          <Press t="Pointers With Permits" f0={S.at('0.00s')} per={1.1} s={86} />
        </div>
        {/* directory */}
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: 90, right: 90, top: 214, height: 3, background: rgba('#ffffff', 0.25), opacity: S.lin('s1', 10)}} />
        ) : null}
        {S.on('s1') ? <div style={{position: 'absolute', left: 90, top: 236}}><Press t="Directory" f0={S.at('s1')} per={1.2} s={36} c={'#d9c9a8'} /></div> : null}
        {rows.map((r, i) => (
          <div key={i} style={{position: 'absolute', left: 90, top: 316 + i * 88, display: 'flex', alignItems: 'baseline', gap: 40}}>
            <div style={{width: 60}}>{S.on('6.16s') ? <Press t={String(i + 1)} f0={S.at('6.16s') + i * 3} s={52} c={'#d9c9a8'} /> : null}</div>
            {S.on(r.at) ? <Press t={r.t} f0={S.at(r.at)} per={0.9} s={52} /> : null}
          </div>
        ))}
      </Board>
      <In at={6} x={0} y={892} w={1920} from="fade">
        <div style={{textAlign: 'center', ...txt(40, 500, C.dim)}}>Verifying unsafe code with Creusot</div>
      </In>
    </>
  );
};
