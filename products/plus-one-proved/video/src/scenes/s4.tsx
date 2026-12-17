// Scenes for section 4: Compile and prove (S4-1, S4-2, S4-3)
import React from 'react';
import {C, M, FONT, MONO, rgba, useS, In, H} from '../kit';
import {Term} from '../creusot';
import {Illus} from '../fx';
import {Analyser, LibCard, libGeo, TOK, Sheet, sheetGeo, CellMark, Lead, Bench, Tick, txt, lerp, clamp01, bell, mo} from '../motifs';

// ---------------------------------------------------------------- S4-1 · Compile, then prove
export const F10: React.FC = () => {
  const S = useS();
  const AX = 140, AY = 290;
  const l1 = S.on('4.56s') ? S.lin('4.56s', 6) : 0, b1 = S.lin('4.56s', 34), ok1 = S.lin('5.76s', 6);
  const l2 = S.on('7.68s') ? S.lin('7.68s', 6) : 0, b2 = S.lin('7.68s', 30), ok2 = S.lin('8.72s', 6);
  const strike = S.ease('21.20s', 12);
  return (
    <>
      <H color={C.green}>Compile, then prove</H>
      <Bench y={880} />
      <In at={0} x={0} y={0} from="fade">
        <Analyser x={AX} y={AY} name="analyser" lamps={[{label: <>compile → Coma</>, on: l1, bar: b1, ok: ok1}, {label: 'prove', on: l2, bar: b2, ok: ok2}]}
          screen={S.on('5.76s') ? (
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
              <div style={{padding: '6px 14px', borderRadius: 6, background: '#8b93a5', ...txt(26, 700, C.bg, true)}}>Coma</div>
              {S.on('7.68s') ? [0, 1].map(i => <div key={i} style={{width: 60, height: 34, borderRadius: 4, background: rgba(C.teal, 0.25), border: `3px solid ${ok2 > 0 ? C.green : C.teal}`}} />) : null}
            </div>
          ) : null} />
      </In>
      <Term x={AX} y={650} w={620} s={30} title="project-name/" at="0.72s" rows={[
        {t: 'cargo creusot', cmd: true, at: '2.08s'},
        {t: '✓ all goals proved', c: M.ok, at: '9.96s'},
      ]} />
      {S.on('9.96s') ? <Illus x={AX + 640} y={790} t="sketch" /> : null}
      {/* the guarantee */}
      {S.on('13.64s') ? <div style={{position: 'absolute', left: 860, top: 300, opacity: S.lin('13.64s', 10), ...txt(34, 600, C.dim)}}>every function meets its contract:</div> : null}
      {S.on('15.04s') ? <div style={{position: 'absolute', left: 860, top: 370, ...txt(40, 600, C.text), clipPath: `inset(0 ${(1 - S.lin('15.04s', 30)) * 100}% 0 0)`}}>for every argument that satisfies the {mo('requires', C.gold)}</div> : null}
      {S.on('18.96s') ? <div style={{position: 'absolute', left: 860, top: 440, ...txt(40, 600, C.text), clipPath: `inset(0 ${(1 - S.lin('18.96s', 24)) * 100}% 0 0)`}}>the result satisfies the {mo('ensures', C.violet)}</div> : null}
      {/* the tried inputs, struck through */}
      {S.on('20.24s') ? (
        <div style={{position: 'absolute', left: 900, top: 660, opacity: S.lin('20.24s', 8)}}>
          <div style={{...txt(42, 500, C.dim), fontStyle: 'italic'}}>inputs you tried: 2, 0, −7</div>
          <div style={{position: 'absolute', left: -10, top: 28, width: 540 * strike, height: 5, borderRadius: 3, background: C.red}} />
        </div>
      ) : null}
      {S.on('22.32s') ? <div style={{position: 'absolute', left: 900, top: 570, ...txt(56, 800, C.green), clipPath: `inset(0 ${(1 - S.lin('22.32s', 12)) * 100}% 0 0)`}}>all of them</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · Two goals
export const F11: React.FC = () => {
  const S = useS();
  const X = 100, Y = 300, s = 32;
  const g = libGeo(X, Y, s);
  const SX = 1080, SY = 340, SW = 680;
  const sg = sheetGeo(SX, SY, SW);
  const c1 = sg.cell(0), c2 = sg.cell(1);
  const sheetIn = S.on('3.60s') ? S.sp('3.60s') : 0;
  // the dropper: lifts off the requires line, travels over row 1's cell, tips, one drop
  const rb = g.box(TOK.reqMax);
  const lift = S.ease('14.12s', 20);
  const tip = S.ease('14.80s', 10);
  const away = S.lin('19.28s', 12);
  const bx = lerp(rb.x - 40, c1.x, lift), by = lerp(rb.y - 20, c1.y - 230, lift);
  const drop = S.on('14.80s', 10) ? S.lin('14.80s', 10, 10) : 0;
  const spread = S.ease('16.96s', 16);
  const green1 = S.lin('19.28s', 8);
  const tintT = [
    ...(S.on('23.28s') ? [{tok: TOK.result, c: C.violet, glow: 0.6}] : []),
    ...(S.on('25.60s') ? [{tok: TOK.aPlus1, c: C.violet, glow: 0.6}] : []),
  ];
  return (
    <>
      <H color={C.green}>Two goals</H>
      <LibCard x={X} y={Y} s={s} tint={tintT} fx={{3: {o: S.on('14.12s') && !S.on('19.28s') ? 0.45 : 1}}} />
      {/* the sheet */}
      {sheetIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${(1 - sheetIn) * 300}px)`, opacity: Math.min(1, sheetIn * 2)}}>
          <Sheet x={SX} y={SY} w={SW} sign={S.lin('28.72s', 14)} rows={[
            {o: S.lin('s1', 14), cell: <>
              {spread > 0 ? <div style={{position: 'absolute', left: 80 - 50 * spread, top: 35 - 26 * spread, width: 100 * spread, height: 52 * spread, borderRadius: '50%', background: rgba(C.gold, 0.6 * (1 - green1))}} /> : null}
              <CellMark kind="ok" p={green1} />
            </>, lit: S.on('14.80s') && !S.on('19.28s') ? 1 : 0},
            {o: S.lin('21.68s', 14), cell: <CellMark kind="ok" p={S.lin('26.80s', 8)} />},
          ]} />
        </div>
      ) : null}
      {/* row 1: a + 1 ringed, a lead to the row */}
      {S.on('5.84s') ? (() => {
        const b = g.box(TOK.body);
        return (
          <>
            <div style={{position: 'absolute', left: b.x - 10, top: b.y, width: b.w + 20, height: b.h, borderRadius: 999, border: `3px solid ${C.teal}`, opacity: S.lin('5.84s', 8)}} />
            <Lead x1={b.x + b.w + 14} y1={b.cy} x2={SX + 24} y2={sg.name(0).y} at="5.84s" d={4} c={C.teal} w={3} bend={-50} />
          </>
        );
      })() : null}
      {S.on('11.52s') ? <div style={{position: 'absolute', left: X, top: Y + g.h + 30, opacity: S.lin('11.52s', 10), ...txt(32, 500, C.dim), fontStyle: 'italic'}}>every {mo('+', C.text)} on machine integers is a goal</div> : null}
      {/* row 2: a lead from the ensures line */}
      {S.on('21.68s') ? (() => {
        const b = g.box(TOK.ens);
        return <Lead x1={b.x + b.w + 14} y1={b.cy} x2={SX + 24} y2={sg.name(1).y} at="21.68s" d={4} c={C.violet} w={3} bend={40} />;
      })() : null}
      {/* the dropper bottle */}
      {S.on('14.12s') && away < 1 ? (
        <div style={{position: 'absolute', left: bx - 60, top: by, width: 120, height: 210, opacity: 1 - away, transform: `rotate(${-38 * tip}deg)`, transformOrigin: '60px 200px'}}>
          <div style={{position: 'absolute', left: 44, top: 0, width: 32, height: 40, borderRadius: '16px 16px 6px 6px', background: '#5a3b2a'}} />
          <div style={{position: 'absolute', left: 52, top: 36, width: 16, height: 30, background: '#c9ced8'}} />
          <div style={{position: 'absolute', left: 10, top: 64, width: 100, height: 120, borderRadius: 16, background: rgba(C.gold, 0.3), border: `3px solid ${C.gold}`}} />
          <div style={{position: 'absolute', left: 56, top: 184, width: 8, height: 22, background: rgba(C.gold, 0.8)}} />
        </div>
      ) : null}
      {S.on('14.12s') && away < 1 ? <div style={{position: 'absolute', left: bx - 110, top: by - 56, opacity: (1 - away) * S.lin('14.12s', 10), padding: '4px 10px', borderRadius: 8, background: rgba(C.gold, 0.16), border: `2px solid ${C.gold}`, ...txt(24, 700, C.gold, true)}}>a@ &lt; i64::MAX@</div> : null}
      {drop > 0 && drop < 1 ? <div style={{position: 'absolute', left: c1.x - 9 - 40, top: lerp(c1.y - 30, c1.y, drop), width: 18, height: 22, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: C.gold}} /> : null}
      {S.on('16.96s') && !S.on('19.28s') ? <div style={{position: 'absolute', left: SX + SW + 0, top: c1.y + 50, width: 0}} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · Where the files go
const Plate: React.FC<{x: number; y: number; o?: number; dust?: number}> = ({x, y, o = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}} width={160} height={60}>
    <ellipse cx={80} cy={34} rx={78} ry={24} fill={rgba('#8b93a5', 0.3)} stroke="#c9ced8" strokeWidth={3} />
    <ellipse cx={80} cy={28} rx={78} ry={24} fill={rgba('#dfe8f0', 0.12)} stroke="#c9ced8" strokeWidth={2.5} />
    <ellipse cx={70} cy={30} rx={30} ry={9} fill={rgba(C.slate, 0.6)} />
  </svg>
);
export const Notebook: React.FC<{x: number; y: number; ticks?: number; o?: number; s?: number}> = ({x, y, ticks = 0, o = 1, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 150, opacity: o, transform: `scale(${s})`, transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#2f4a44', border: `3px solid ${C.teal}`}} />
    <div style={{position: 'absolute', left: 14, top: 12, right: 14, bottom: 12, borderRadius: 4, background: '#e9e3d6'}} />
    {[0, 1, 2, 3].map(i => i < Math.round(4 * ticks) ? <div key={i} style={{position: 'absolute', left: 32, top: 26 + i * 26, ...txt(20, 800, '#1d7a4c')}}>✓ <span style={{display: 'inline-block', width: 90 - i * 12, height: 3, background: '#9a8f7a', verticalAlign: 'middle'}} /></div> : null)}
  </div>
);
export const F12: React.FC = () => {
  const S = useS();
  const CX = 80, CY = 270, CW = 700, CH = 470;
  const shelfY = CY + 300;
  const toBin = S.ease('15.44s', 20);
  const pack = S.ease('22.56s', 20);
  const bench2 = S.ease('25.52s', 18);
  const carry = S.ease('26.48s', 18);
  const LX = 820, LY = 270;
  const list = ['target', '_creusot_erasure', '*.coma', '.why3find', '.cargo'];
  const scan = S.on('20.32s') ? S.lin('20.32s', 40) : -1;
  const boxX = lerp(1240, 1590, carry), boxY = lerp(700, 650, carry);
  const nbX = lerp(lerp(CX + 360, boxX + 40, pack), boxX + 40, 0), nbY = lerp(shelfY - 150, boxY - 40 - 80 * S.ease('26.48s', 12, 14), pack);
  return (
    <>
      <H color={C.slate}>Where the files go</H>
      <Bench y={880} w={lerp(1920, 1500, bench2)} />
      {/* the cabinet */}
      <In at="2.00s" x={CX} y={CY} w={CW} h={CH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba('#2b2f38', 0.9), border: `3px solid ${C.slate}`}} />
        <div style={{position: 'absolute', left: 20, top: 300, width: CW - 40, height: 10, background: C.slate}} />
        <div style={{position: 'absolute', left: 24, top: 18, ...txt(34, 700, C.text, true)}}>verif/</div>
      </In>
      {/* the Coma plate, its path */}
      {S.on('4.48s') ? <Plate x={lerp(CX + 80, 980, toBin)} y={lerp(shelfY - 56, 740, toBin)} o={S.lin('4.48s', 8) * (1 - S.lin('15.44s', 8, 18))} /> : null}
      {S.on('16.92s') ? <Plate x={CX + 80} y={shelfY - 56} o={S.lin('16.92s', 10)} /> : null}
      {S.on('4.48s') ? <div style={{position: 'absolute', left: CX + 60, top: shelfY + 20, opacity: S.lin('4.48s', 8), ...txt(26, 700, '#c9ced8', true)}}>add_one.coma</div> : null}
      {S.on('18.40s') ? <div style={{position: 'absolute', left: CX + 60, top: shelfY + 60, opacity: S.lin('18.40s', 8), ...txt(28, 500, C.dim), fontStyle: 'italic'}}>rebuilt every run</div> : null}
      {S.on('5.44s') ? (
        <div style={{position: 'absolute', left: CX, top: CY + CH + 24, ...txt(27, 600, C.dim, true), clipPath: `inset(0 ${(1 - S.lin('5.44s', 16)) * 100}% 0 0)`}}>
          verif/<span style={{color: S.on('6.16s') ? C.gold : C.dim}}>project_name_rlib</span>/project_name/<span style={{color: S.on('6.80s') ? C.blue : C.dim, fontWeight: 800}}>add_one</span>.coma
        </div>
      ) : null}
      {/* the notebook: proof.json */}
      {S.on('8.88s') ? <Notebook x={nbX} y={nbY} ticks={S.lin('11.80s', 14)} o={S.lin('8.88s', 8)} s={lerp(1, 0.7, pack)} /> : null}
      {S.on('8.88s') ? <div style={{position: 'absolute', left: CX + 340, top: shelfY + 20, opacity: S.lin('8.88s', 8), ...txt(26, 700, C.teal, true)}}>add_one/proof.json</div> : null}
      {/* the .gitignore as a disposal list */}
      {S.on('12.72s') ? (
        <div style={{position: 'absolute', left: LX, top: LY, width: 360, height: 340, transformOrigin: 'top', transform: `scaleY(${S.ease('12.72s', 14)})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 6, background: '#efe9de', boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 160, top: -10, width: 20, height: 20, borderRadius: 10, background: C.red}} />
          <div style={{position: 'absolute', left: 24, top: 18, ...txt(26, 800, '#2b2620', true)}}>.gitignore</div>
          {list.map((t, i) => {
            const lit = t === '*.coma' && S.on('15.44s');
            const sc = scan >= 0 && scan < 1 && Math.floor(scan * 5) === i;
            return <div key={t} style={{position: 'absolute', left: 14, top: 74 + i * 50, width: 332, padding: '4px 10px', borderRadius: 6, background: lit ? rgba(C.orange, 0.3) : sc ? rgba(C.gold, 0.35) : 'transparent', boxSizing: 'border-box', ...txt(28, 600, lit ? '#8a3c12' : '#3b352c', true)}}>{t}</div>;
          })}
        </div>
      ) : null}
      {scan >= 1 ? <div style={{position: 'absolute', left: LX, top: LY + 352, opacity: S.lin('20.32s', 8, 40), ...txt(28, 600, C.teal), fontStyle: 'italic'}}>no line for <span style={{fontFamily: MONO}}>proof.json</span></div> : null}
      {/* the bin */}
      {S.on('15.44s') ? (
        <div style={{position: 'absolute', left: 940, top: 720, width: 240, height: 160, opacity: S.lin('15.44s', 8) * (1 - S.lin('s2', 10) * 0.5)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 240, height: 160, clipPath: 'polygon(0 0, 100% 0, 90% 100%, 10% 100%)', background: '#3b414e', borderTop: `4px solid ${C.orange}`}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', ...txt(26, 700, C.orange)}}>not committed</div>
        </div>
      ) : null}
      {/* the transport box, then a second bench */}
      {S.on('22.56s') ? (
        <div style={{position: 'absolute', left: boxX, top: boxY, width: 280, height: 180, opacity: S.lin('22.56s', 8)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 280, height: 180, borderRadius: 10, background: '#5b4a36', border: `3px solid ${C.green}`}} />
          <div style={{position: 'absolute', left: 150, top: 30, padding: '4px 10px', borderRadius: 6, background: rgba(C.blue, 0.25), border: `2px solid ${C.blue}`, ...txt(24, 700, C.blue, true)}}>src/</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', ...txt(28, 800, C.green)}}>committed</div>
          <div style={{position: 'absolute', left: -6, top: -14, width: 292, height: 22, borderRadius: 6, background: '#6b5640', border: `2px solid ${C.green}`, transformOrigin: '0 100%', transform: `rotate(${-50 * S.ease('26.48s', 12, 14)}deg)`}} />
        </div>
      ) : null}
      {bench2 > 0 ? (
        <div style={{position: 'absolute', left: lerp(1940, 1540, bench2), top: 860, width: 380, height: 150}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 380, height: 24, borderRadius: 6, background: '#3b414e', border: `2px solid ${C.slate}`}} />
          <div style={{position: 'absolute', left: 30, top: 24, width: 16, height: 110, background: '#2b2f38'}} />
          <div style={{position: 'absolute', left: 330, top: 24, width: 16, height: 110, background: '#2b2f38'}} />
          <div style={{position: 'absolute', left: 70, top: 40, ...txt(26, 600, C.dim)}}>the next run</div>
        </div>
      ) : null}
      <Illus x={1600} y={150} at="2.00s" />
    </>
  );
};
