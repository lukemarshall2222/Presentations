// Scenes for section 11: Tools
import React from 'react';
import {C, M, In, H, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {CornerMap, TBox, Typed, lerp, clamp01, txt, mono} from '../motifs';

// ---------------------------------------------------------------- F33 Tools around the edges
/** S11-1: a pegboard with three outlines; the editor tile hangs and a squiggle draws; the terminal tile
    hangs and the Singular error types; a documentation page hangs and requires/ensures settle on it. */
export const F33: React.FC = () => {
  const S = useS();
  const PB = {x: 100, y: 236, w: 1460, h: 740};
  const TW = 460, TH = 640, TY = 290;
  const TX = [120, 600, 1080];
  const hang = (at: string) => {
    if (!S.on(at)) return {o: 0, dy: -80, r: 0};
    const p = S.sp(at, 0, {damping: 9});
    return {o: Math.min(1, S.lin(at, 8)), dy: (1 - p) * -80, r: (1 - p) * 6};
  };
  const tiles = [hang('2.6s'), hang('10.6s'), hang('21.3s')];
  const tile = (i: number, children: React.ReactNode) => (
    <div style={{position: 'absolute', left: TX[i], top: TY + tiles[i].dy, width: TW, height: TH, opacity: tiles[i].o, transform: `rotate(${tiles[i].r}deg)`, transformOrigin: '50% 0%'}}>
      <div style={{position: 'absolute', left: TW / 2 - 10, top: -26, width: 20, height: 26, borderRadius: 4, background: C.slate}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: C.panel, border: `2px solid ${C.slate}`, boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}} />
      {children}
    </div>
  );
  // editor caret
  const ens = '    ensures r <= x';
  const typed = Math.round(ens.length * S.lin('9.5s', 16));
  const squig = S.lin('9.9s', 10);
  const req = S.ease('24.7s', 18), ensP = S.ease('25.8s', 18);
  return (
    <>
      <H color={C.slate}>Tools around the edges</H>
      <CornerMap stage={10} />
      {/* pegboard */}
      <div style={{position: 'absolute', left: PB.x, top: PB.y, width: PB.w, height: PB.h, borderRadius: 18, background: '#1c1f25', border: `2px solid ${C.line}`, backgroundImage: `radial-gradient(${rgba('#000000', 0.55)} 4px, transparent 5px)`, backgroundSize: '40px 40px', backgroundPosition: '20px 20px'}} />
      {TX.map((x, i) => <div key={i} style={{position: 'absolute', left: x, top: TY, width: TW, height: TH, borderRadius: 16, border: `3px dashed ${rgba(C.slate, 0.6)}`}} />)}
      {/* editor */}
      {tile(0, (
        <>
          <div style={{position: 'absolute', left: 20, top: 24, width: TW - 40, height: 250, borderRadius: 10, background: '#0b0c10', border: `1px solid ${C.line}`}}>
            <div style={{position: 'absolute', left: 16, top: 18, ...mono(22, C.text, 500)}}>fn half(x: u64) -&gt; (r: u64)</div>
            <div style={{position: 'absolute', left: 16, top: 56, ...mono(22, C.violet, 500)}}>{ens.slice(0, typed)}<span style={{color: C.gold}}>{S.on('9.5s') && S.f % 30 < 18 ? '|' : ' '}</span></div>
            {squig > 0 ? (
              <svg style={{position: 'absolute', left: 16 + 12 * 13.2, top: 84}} width={150} height={10}>
                <path d={`M0,5 ${Array.from({length: 18}, (_, q) => `l4,${q % 2 ? 4 : -4}`).join(' ')}`} fill="none" stroke={C.red} strokeWidth={2.5} strokeDasharray={200} strokeDashoffset={200 * (1 - squig)} />
              </svg>
            ) : null}
            <div style={{position: 'absolute', left: 16, top: 104, ...mono(22, C.text, 500)}}>{'{'}</div>
            <div style={{position: 'absolute', left: 16, top: 138, ...mono(22, C.text, 500)}}>{'    x / 2'}</div>
            <div style={{position: 'absolute', left: 16, top: 172, ...mono(22, C.text, 500)}}>{'}'}</div>
          </div>
          <div style={{position: 'absolute', left: 24, top: 300, ...txt(28, 800, C.text)}}>VS Code: verus-analyzer</div>
          <div style={{position: 'absolute', left: 24, top: 344, ...txt(28, 800, C.text)}}>Emacs: verus-mode</div>
          <div style={{position: 'absolute', left: 24, top: 400, ...txt(26, 600, C.dim)}}>Verus errors where you're typing</div>
          <div style={{position: 'absolute', left: 24, top: 580}}><Illus x={0} y={0} t="illustration" /></div>
        </>
      ))}
      {/* Singular */}
      {tile(1, (
        <>
          <div style={{position: 'absolute', left: 20, top: 24, width: TW - 40, height: 200, borderRadius: 10, background: '#0b0c10', border: `1px solid ${C.line}`}}>
            <Typed x={16} y={20} t="error: please cargo build with" at="13.4s" s={22} c={C.red} w={600} />
            <Typed x={16} y={52} t="`--features singular` to use" at="13.7s" s={22} c={C.red} w={600} />
            <Typed x={16} y={84} t="`integer_ring` attribute" at="14.0s" s={22} c={C.red} w={600} />
          </div>
          <div style={{position: 'absolute', left: 24, top: 250, ...mono(26, C.text, 700)}}>integer_ring</div>
          <div style={{position: 'absolute', left: 24, top: 296, ...txt(26, 600, C.dim)}}>proof mode needs an extra solver</div>
          {S.on('14.6s') ? (
            <div style={{position: 'absolute', left: 24, top: 360, opacity: S.lin('14.6s', 10)}}>
              <div style={txt(28, 800, C.gold)}>Singular 4.3.2</div>
              <div style={{...txt(26, 700, C.text), marginTop: 10}}>Verus built with</div>
              <div style={{...mono(24, C.gold, 700), marginTop: 6}}>--features singular</div>
            </div>
          ) : null}
        </>
      ))}
      {/* Verusdoc */}
      {tile(2, (
        <>
          <div style={{position: 'absolute', left: 20, top: 24, width: TW - 40, height: 300, borderRadius: 6, background: '#e9e5dc'}}>
            <div style={{position: 'absolute', left: 18, top: 14, ...txt(26, 800, '#1d2027')}}>Function get</div>
            <div style={{position: 'absolute', left: 18, top: 58, ...mono(22, '#1d2027', 600)}}>pub fn get(v: &amp;Vec&lt;u64&gt;,</div>
            <div style={{position: 'absolute', left: 18, top: 88, ...mono(22, '#1d2027', 600)}}>    i: usize) -&gt; (r: u64)</div>
            {req > 0 ? <div style={{position: 'absolute', left: 18, top: lerp(380, 132, req), opacity: req, ...mono(22, '#5b3fb0', 700)}}>requires i &lt; v.len(),</div> : null}
            {ensP > 0 ? <div style={{position: 'absolute', left: 18, top: lerp(414, 170, ensP), opacity: ensP, ...mono(22, '#5b3fb0', 700)}}>ensures r == v@[i as int],</div> : null}
          </div>
          <div style={{position: 'absolute', left: 20, top: 350, width: TW - 40, height: 112, borderRadius: 10, background: '#0b0c10', border: `1px solid ${C.line}`, opacity: 1}}>
            <div style={{position: 'absolute', left: 16, top: 12, ...mono(22, C.violet, 600), opacity: 1 - req}}>requires i &lt; v.len(),</div>
            <div style={{position: 'absolute', left: 16, top: 46, ...mono(22, C.violet, 600), opacity: 1 - ensP}}>ensures r == v@[i as int],</div>
          </div>
          <div style={{position: 'absolute', left: 24, top: 490, ...txt(28, 800, C.text)}}>Verusdoc</div>
          <div style={{position: 'absolute', left: 24, top: 534, ...txt(26, 600, C.dim)}}>post-processes rustdoc output</div>
        </>
      ))}
    </>
  );
};
