// Scenes for section 5: Configuring the interrupt (S5-1)
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Draw, lerp, clamp01, mix, bump} from '../motifs';

const FN = 'IOConfigureInterrupt(port, pin, trigger type, trigger state)';
const PARAMS: [string, string][] = [['port', '12.48s'], ['pin', '13.12s'], ['trigger type', '14.16s'], ['trigger state', '15.12s']];

export const F13: React.FC = () => {
  const S = useS();
  // ---- the I/O module bar
  const BY = 230, BH = 230;
  const seam = S.ease('1.76s', 16, 8);
  const typed = S.on('10.80s') ? Math.floor(FN.length * S.lin('10.80s', 30)) : 0;
  let curParam = -1;
  PARAMS.forEach(([, k], i) => { if (S.on(k)) curParam = i; });
  if (S.on('16.48s')) curParam = -1;
  const fnText = () => {
    const shown = FN.slice(0, typed);
    if (curParam < 0) return <>{shown}</>;
    const p = PARAMS[curParam][0];
    const i = FN.indexOf(p, FN.indexOf('('));
    const j = curParam === 1 ? FN.indexOf('pin,') : i;
    const a = j, b = j + p.length;
    return <>{shown.slice(0, a)}<span style={{color: C.bg, background: C.gold, borderRadius: 4}}>{shown.slice(a, b)}</span>{shown.slice(b)}</>;
  };
  // ---- the checkerboard grid
  const GX = 130, GY = 600, CS = 160;
  const cells = [{c: 0, r: 0, k: 'edge-rising'}, {c: 0, r: 1, k: 'edge-falling'}, {c: 1, r: 0, k: 'level-high'}, {c: 1, r: 1, k: 'level-low'}];
  const gridIn = S.ease('19.84s', 14);
  const fade3 = S.on('27.36s') ? S.ease('27.36s', 16) : 0;
  const pick = S.on('28.08s') ? S.ease('28.08s', 10) : 0;
  const fxOn = S.f >= S.at('19.84s') && S.f <= S.at('28.08s', 14);
  const fxFade = S.on('28.08s') ? 1 - S.lin('28.08s', 14) : 1;
  const wv = (k: string) => S.on(k) ? S.ease(k, 10) : 0;
  // ---- s4 panels
  const P1 = {x: 520, y: 560, w: 560, h: 190}, P2 = {x: 520, y: 770, w: 560, h: 200};
  const blue = S.on('35.76s') ? S.lin('35.76s', 30) : 0;
  // ---- s5: per pin or per bank
  const QX = 1130;
  const pinY = (i: number) => 620 + i * 66;
  const merge = S.on('39.68s') ? S.ease('39.68s', 20) : 0;
  const scan = S.on('43.12s') ? S.lin('43.12s', 18) : -1;
  const fired = S.on('43.76s');
  const perPin2 = S.on('47.12s') ? S.ease('47.12s', 14) : 0;
  const perPin = (x0: number, o: number, m: number) => (
    <g opacity={o}>
      {[0, 1, 2, 3].map(i => {
        const y = pinY(i), isrY = lerp(y, 719, m);
        return (
          <g key={i}>
            <line x1={x0} y1={y} x2={x0 + 40} y2={y} stroke={C.copper} strokeWidth={6} />
            <text x={x0 - 8} y={y + 8} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="end">{i}</text>
            <path d={`M${x0 + 40},${y} C${x0 + 120},${y} ${x0 + 120},${isrY} ${x0 + 190},${isrY}`} fill="none" stroke={C.rose} strokeWidth={4} />
            {m < 0.98 || i === 0 ? (
              <g opacity={i === 0 ? 1 : 1 - m}>
                <rect x={x0 + 190} y={isrY - 22} width={100} height={44} rx={8} fill={rgba(C.rose, 0.14)} stroke={C.rose} strokeWidth={3} />
                <text x={x0 + 240} y={isrY + 8} fill={C.rose} fontFamily={MONO} fontWeight={700} fontSize={22} textAnchor="middle">ISR</text>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
  return (
    <>
      <H color={C.teal} at="0.30s">Configuring the interrupt</H>
      {/* the I/O module, with a separate section for interrupts */}
      <In at="1.76s" x={100} y={BY} w={540} h={BH}>
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: '18px 0 0 18px', border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), padding: '16px 24px'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, letterSpacing: 2, textTransform: 'uppercase'}}>I/O module · pins</div>
          <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.text, marginTop: 30}}>IOSetDir · IOGet · IOToggle</div>
        </div>
      </In>
      {seam > 0 ? (
        <div style={{position: 'absolute', left: 660, top: BY, width: 1160 * seam, height: BH, overflow: 'hidden'}}>
          <div style={{boxSizing: 'border-box', width: 1160, height: '100%', borderRadius: '0 18px 18px 0', border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.06), padding: '16px 24px'}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal, letterSpacing: 2, textTransform: 'uppercase'}}>interrupts</div>
            <div style={{fontFamily: MONO, fontSize: 27, fontWeight: 600, color: C.text, marginTop: 14, whiteSpace: 'pre'}}>{fnText()}</div>
            {S.on('16.48s') ? <div style={{fontFamily: MONO, fontSize: 27, fontWeight: 600, color: C.text, marginTop: 8, opacity: S.ease('16.48s', 8)}}>IOInterruptEnable(port, pin)</div> : null}
            {S.on('17.52s') ? <div style={{fontFamily: MONO, fontSize: 27, fontWeight: 600, color: C.text, marginTop: 8, opacity: S.ease('17.52s', 8)}}>IOInterruptDisable(port, pin)</div> : null}
          </div>
        </div>
      ) : null}
      <Svg>
        {/* the seam */}
        {seam > 0 ? <line x1={650} y1={BY - 6} x2={650} y2={BY + BH + 6} stroke={C.text} strokeWidth={3} strokeDasharray="8 7" opacity={seam} /> : null}
        {/* pins connect to the pins section only */}
        {S.on('8.48s') ? [220, 370, 520].map((x, i) => (
          <g key={x} opacity={S.ease('8.48s', 10, i * 3)}>
            <line x1={x} y1={BY + BH} x2={x} y2={BY + BH + 44} stroke={C.copper} strokeWidth={6} />
            <rect x={x - 12} y={BY + BH + 44} width={24} height={14} rx={3} fill={C.copper} />
          </g>
        )) : null}
      </Svg>
      <Lb at="8.48s" d={6} x={570} y={BY + BH + 16} s={24} c={C.dim} wt={600} it>pins that never interrupt never pay</Lb>
      {/* the checkerboard of trigger choices */}
      {gridIn > 0 ? (
        <Fx x={GX} y={GY} w={2 * CS} h={2 * CS} effects={fxOn ? [checkerboard({colors: ['#2e3440', '#454d5e'], cellSize: CS, gap: 0, angle: 0, offsetX: 0, offsetY: 0, maskToSourceAlpha: true})] : []}>
          <svg width={2 * CS} height={2 * CS} style={{position: 'absolute', left: 0, top: 0}}>
            {cells.map((c, i) => {
              const chosen = c.k === 'edge-rising';
              const o = gridIn * (chosen ? 1 : 1 - fade3) * (fxOn ? 1 : 0);
              return <rect key={i} x={c.c * CS} y={c.r * CS} width={CS} height={CS} fill="#1a1d24" opacity={o * fxFade + (chosen && !fxOn ? 0 : 0)} />;
            })}
          </svg>
        </Fx>
      ) : null}
      <Svg>
        {gridIn > 0 ? (
          <g opacity={gridIn}>
            {pick > 0 ? <rect x={GX} y={GY} width={CS} height={CS} fill={rgba(C.gold, 0.25 * pick)} stroke={C.gold} strokeWidth={5} opacity={pick} /> : null}
            <rect x={GX} y={GY} width={2 * CS} height={2 * CS} fill="none" stroke={C.line} strokeWidth={3} />
            <line x1={GX + CS} y1={GY} x2={GX + CS} y2={GY + 2 * CS} stroke={C.line} strokeWidth={3} />
            <line x1={GX} y1={GY + CS} x2={GX + 2 * CS} y2={GY + CS} stroke={C.line} strokeWidth={3} />
            <text x={GX + CS / 2} y={GY - 14} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="middle">edge</text>
            <text x={GX + 1.5 * CS} y={GY - 14} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28} textAnchor="middle" opacity={S.ease('20.56s', 8)}>level</text>
          </g>
        ) : null}
        {/* rising / falling edges */}
        {[['22.32s', 0, true], ['22.96s', 1, false]].map(([k, r, up]) => {
          const o = wv(k as string) * (r === 0 ? 1 : 1 - 0.7 * fade3);
          if (o <= 0) return null;
          const x0 = GX + 24, y0 = GY + (r as number) * CS + 40, w = CS - 48, hh = 60;
          const yA = up ? y0 + hh : y0, yB = up ? y0 : y0 + hh;
          return (
            <g key={k as string} opacity={o}>
              <path d={`M${x0},${yA} L${x0 + w / 2},${yA} L${x0 + w / 2},${yB} L${x0 + w},${yB}`} fill="none" stroke={C.gold} strokeWidth={4} />
              <path d={up ? `M${x0 + w / 2 - 9},${y0 + 34} L${x0 + w / 2},${y0 + 20} L${x0 + w / 2 + 9},${y0 + 34}` : `M${x0 + w / 2 - 9},${y0 + 26} L${x0 + w / 2},${y0 + 40} L${x0 + w / 2 + 9},${y0 + 26}`} fill="none" stroke={C.gold} strokeWidth={4} />
              <text x={GX + CS / 2} y={GY + (r as number) * CS + CS - 18} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={24} textAnchor="middle">{up ? 'rising' : 'falling'}</text>
            </g>
          );
        })}
        {/* high / low levels */}
        {[['24.72s', 0, true], ['25.36s', 1, false]].map(([k, r, hi]) => {
          const o = wv(k as string) * (1 - 0.7 * fade3);
          if (o <= 0) return null;
          const x0 = GX + CS + 24, y0 = GY + (r as number) * CS + 40, w = CS - 48, hh = 60;
          const yl = hi ? y0 : y0 + hh;
          return (
            <g key={k as string} opacity={o}>
              <rect x={x0 + w * 0.2} y={hi ? y0 : y0} width={w * 0.6} height={hh} fill={rgba(C.gold, 0.18)} />
              <path d={`M${x0},${hi ? y0 + hh : y0} L${x0 + w * 0.2},${hi ? y0 + hh : y0} L${x0 + w * 0.2},${yl} L${x0 + w * 0.8},${yl} L${x0 + w * 0.8},${hi ? y0 + hh : y0} L${x0 + w},${hi ? y0 + hh : y0}`} fill="none" stroke={C.gold} strokeWidth={4} />
              <text x={GX + 1.5 * CS} y={GY + (r as number) * CS + CS - 18} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={24} textAnchor="middle">{hi ? 'high' : 'low'}</text>
            </g>
          );
        })}
      </Svg>
      {pick > 0 ? <In at="28.08s" x={GX} y={GY + 2 * CS + 16}><Pill c={C.gold} s={26}>our button: edge, rising</Pill></In> : null}
      {/* s4: a callback, or a fixed name */}
      {S.on('29.20s') ? (
        <>
          <In at="29.20s" x={P1.x} y={P1.y} w={P1.w} h={P1.h}><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.7)}} /></In>
          <In at="29.20s" d={4} x={P2.x} y={P2.y} w={P2.w} h={P2.h}><div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.7)}} /></In>
        </>
      ) : null}
      <Lb at="31.64s" x={P1.x + 20} y={P1.y + 14} s={24} c={C.dim} wt={700}>a callback you hand over</Lb>
      <Svg>
        {S.on('31.64s') ? (
          <g opacity={S.ease('31.64s', 10)}>
            <line x1={P1.x + 30} y1={P1.y + 110} x2={P1.x + 70} y2={P1.y + 110} stroke={C.copper} strokeWidth={6} />
            <Arrow x1={P1.x + 76} y1={P1.y + 110} x2={P1.x + 160} y2={P1.y + 110} at="31.64s" color={C.rose} w={4} />
          </g>
        ) : null}
      </Svg>
      {S.on('31.64s') ? (
        <In at="31.64s" x={P1.x + 170} y={P1.y + 84} w={370} h={52} from="fade">
          <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 10, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: MONO, fontSize: 24, color: C.teal, whiteSpace: 'nowrap'}}>
            handler:&nbsp;{S.on('32.20s') ? <span style={{color: C.blue, fontWeight: 700}}>MyButtonHandler</span> : <span style={{color: C.dim}}>______</span>}
          </div>
        </In>
      ) : null}
      <Illus x={P1.x + 330} y={P1.y + 146} t="for example" at="32.20s" />
      <Lb at="34.56s" x={P2.x + 20} y={P2.y + 14} s={24} c={C.dim} wt={700}>a name the vendor chose</Lb>
      {S.on('34.56s') ? (
        <In at="34.56s" x={P2.x + 20} y={P2.y + 56} w={P2.w - 40} from="fade">
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text, lineHeight: 1.5}}>
            <div>void PORT2_ISR(void) {'{'}</div>
            {[0.7, 0.5].map((w, i) => <div key={i} style={{height: 24, margin: '5px 0 5px 40px', width: `${w * 100 * clamp01(blue * 2 - i)}%`, borderRadius: 6, background: rgba(C.blue, 0.75)}} />)}
            <div>{'}'}</div>
          </div>
        </In>
      ) : null}
      <Illus x={P2.x + 380} y={P2.y + 150} t="for example" at="34.56s" />
      {/* s5: per pin, or one per bank */}
      <Svg>
        {S.on('38.32s') ? (
          <g>
            <text x={QX} y={588} fill={C.copper} fontFamily={FONT} fontWeight={700} fontSize={26}>port 2</text>
            {perPin(QX + 30, S.ease('38.32s', 12), merge)}
          </g>
        ) : null}
        {scan >= 0 ? (
          <g opacity={S.ease('43.12s', 8)}>
            {[3, 2, 1, 0].map((b, i) => {
              const x = QX + 40 + i * 62, lit = fired && b === 2;
              const sc = scan >= 0 && scan < 1 && Math.floor(scan * 4) === i;
              return (
                <g key={b}>
                  <rect x={x} y={890} width={54} height={54} rx={7} fill={lit ? C.lilac : rgba(C.lilac, sc ? 0.35 : 0.1)} stroke={C.lilac} strokeWidth={3} />
                  <text x={x + 27} y={927} fill={lit ? C.bg : C.text} fontFamily={MONO} fontWeight={700} fontSize={26} textAnchor="middle">{lit ? 1 : 0}</text>
                  <text x={x + 27} y={970} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{b}</text>
                </g>
              );
            })}
          </g>
        ) : null}
        {perPin2 > 0 ? <g>{perPin(QX + 380, perPin2, 0)}</g> : null}
      </Svg>
      <Lb at="39.68s" d={10} x={QX + 330} y={700} s={24} c={C.rose} wt={700} out="47.12s">one per bank</Lb>
      <Lb at="43.12s" x={QX + 300} y={900} s={24} c={C.dim} wt={600} it out="47.12s">which pin fired?</Lb>
      <Lb at="47.12s" x={QX + 300} y={900} s={26} c={C.teal} wt={700}>per pin: modules stay apart</Lb>
    </>
  );
};
