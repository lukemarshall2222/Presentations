// Scenes for section 5: Reading the goals (S5-1 … S5-4)
import React from 'react';
import {vignette} from '@remotion/effects/vignette';
import {rainFall} from '@remotion/effects/rain-fall';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Term} from '../creusot';
import {Fx, Illus} from '../fx';
import {Panel, ColBox, cg, txt, lerp, clamp01, Cap, LoopLine, LL, MK, loopPt, SignalBox, Marker, REQ_EXACT, ENS, INV1, WHILE} from '../motifs';

const PATH = 'verif/my_sums_rlib/my_sums/sum_up_to.coma';
const GOALS = ['[loop invariant]', '[sum_up_to ensures]', '[integer overflow]', '[integer overflow]', '[loop invariant]'];
const GOAL_MK: (keyof typeof MK)[] = ['entry', 'exit', 'inc', 'sum', 'end'];

/** The Why3 IDE window, as a sketch: a title bar and a frame. */
const IdeFrame: React.FC<{x: number; y: number; w: number; h: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba('#0b0c10', 0.65), boxSizing: 'border-box', overflow: 'hidden'}}>
    <div style={{height: 44, background: C.panel, borderBottom: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
      {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{width: 13, height: 13, borderRadius: 99, background: rgba(c, 0.7)}} />)}
      <div style={{...txt(22, 700, C.dim), marginLeft: 10, letterSpacing: 1}}>Why3 IDE · sketch</div>
    </div>
    {children}
  </div>
);

// ---------------------------------------------------------------- S5-1 (vignette)
export const F13: React.FC = () => {
  const S = useS();
  const termFull = S.on('14.56s');
  const win = S.on('10.16s') && !S.on('s1', 10) ? (S.lin('10.16s', 12) * (S.on('s1') ? 1 - S.lin('s1', 10) : 1)) : 0;
  const files = ['add_one.coma', 'max.coma', 'sum_up_to.coma', 'swap.coma'];
  const FX0 = 200, FY0 = 520, FH = 70;
  const target = {x: FX0 + 150, y: FY0 + 2 * FH + 25};
  // vignette: 11.44 s closes in on sum_up_to.coma, eased off by 14.56 s
  const vOn = S.on('11.44s') && !S.on('14.56s');
  const vin = S.on('11.44s') ? S.ease('11.44s', 40) : 0;
  const vout = S.on('13.76s') ? S.ease('13.76s', S.at('14.56s') - S.at('13.76s')) : 0;
  const v = clamp01(vin * (1 - vout));
  // the route through junctions
  const segs = [{t: 'verif/', at: '16.80s', lab: 'Coma files'}, {t: 'my_sums_rlib/', at: '19.76s', lab: 'crate, with _rlib'}, {t: 'my_sums/', at: '23.20s', lab: 'module path'}, {t: 'sum_up_to', at: '25.44s', lab: "function's name"}, {t: '.coma', at: '26.32s', lab: ''}];
  const RS = 48, cw = RS * 0.6, RY = 640, gap = 70;
  let rx = 190;
  const pos = segs.map(s => { const x = rx; rx += s.t.length * cw + (s.t === 'sum_up_to' ? 0 : gap); return x; });
  const route = S.on('s1') ? S.lin('s1', 14) : 0;
  const dash = S.on('31.76s') ? S.ease('31.76s', 18) : 0;
  const content = (
    <>
      <H color={C.slate} at="0.20s">Open the IDE</H>
      <SignalBox x={1600} y={210} s={0.7} lamps={[S.on('4.00s') ? 'red' : 'off']} at="0.40s" />
      <Term x={100} y={250} w={1420} s={28} at="6.80s" title="terminal · sketch" rows={[
        {t: termFull ? 'cargo creusot -i ' + PATH : 'cargo creusot -i', cmd: true, at: termFull ? '14.56s' : '8.00s'},
      ]} />
      {win > 0 ? (
        <IdeFrame x={100} y={400} w={1100} h={540} o={win}>
          {S.on('11.44s') ? (
            <div style={{position: 'absolute', left: FX0 - 100, top: FY0 - 400 - 50, opacity: S.lin('11.44s', 10)}}>
              <div style={{...txt(24, 700, C.dim), marginBottom: 14}}>verif/my_sums_rlib/my_sums/</div>
              {files.map((f, i) => (
                <div key={f} style={{height: FH, display: 'flex', alignItems: 'center', gap: 16, ...txt(34, 700, i === 2 ? C.text : C.dim, true)}}>
                  <svg width={30} height={36}><path d="M3,2 h17 l8,8 v24 h-25 z" fill="none" stroke={C.slate} strokeWidth={2.5} /></svg>{f}
                </div>
              ))}
              <div style={{...txt(22, 700, C.dim), letterSpacing: 2, marginTop: 10}}>FOR EXAMPLE</div>
            </div>
          ) : null}
        </IdeFrame>
      ) : null}
      {/* the path as a route that forks at each / */}
      {route > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: route}}>
          <Svg>
            <line x1={150} y1={RY + 40} x2={rx + 40} y2={RY + 40} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
            {segs.slice(0, 3).map((s, i) => {
              const jx = pos[i] + s.t.length * cw + gap / 2 - 6;
              return (
                <g key={i}>
                  <circle cx={jx} cy={RY + 40} r={11} fill={C.bg} stroke={C.text} strokeWidth={4} />
                  <path d={`M${jx},${RY + 40} q40,0 70,70 l30,80`} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={6} strokeDasharray="10 8" />
                  <path d={`M${jx},${RY + 40} q40,0 70,-70 l20,-40`} fill="none" stroke={rgba(C.slate, 0.3)} strokeWidth={6} strokeDasharray="10 8" />
                </g>
              );
            })}
          </Svg>
          {segs.map((s, i) => S.on(s.at) ? (
            <div key={i} style={{position: 'absolute', left: pos[i], top: RY - 34, opacity: S.lin(s.at, 10), ...txt(RS, 700, C.text, true)}}>
              {s.t === 'my_sums_rlib/' ? <>my_sums<span style={{color: S.on('21.28s') ? C.gold : C.text}}>_rlib</span>/</> : s.t}
            </div>
          ) : null)}
          {segs.map((s, i) => s.lab && S.on(s.at) ? (
            <div key={'l' + i} style={{position: 'absolute', left: pos[i], top: RY + 70, opacity: S.lin(s.at, 10, 6), ...txt(28, 600, C.dim), fontStyle: 'italic'}}>{s.lab}</div>
          ) : null)}
          <Illus x={1600} y={RY + 150} />
        </div>
      ) : null}
      {/* my-sums: the dash drops to an underscore */}
      {S.on('29.36s') ? (
        <div style={{position: 'absolute', left: 620, top: 450, opacity: S.lin('29.36s', 10), ...txt(52, 700, C.gold, true)}}>
          my<span style={{display: 'inline-block', transform: `translateY(${dash < 0.6 ? dash * 30 : 0}px)`}}>{dash >= 0.6 ? '_' : '-'}</span>sums
          <span style={{...txt(28, 600, C.dim), fontStyle: 'italic', marginLeft: 24}}>the crate</span>
        </div>
      ) : null}
      {dash > 0 ? (
        <Svg>
          {[pos[1] + 3.5 * cw, pos[2] + 3.5 * cw].map((x, i) => (
            <path key={i} d={`M${620 + 3.5 * 31.2},${522} Q${(620 + 109 + x) / 2},${560} ${x},${RY - 36}`} fill="none" stroke={C.gold} strokeWidth={3.5} pathLength={1} strokeDasharray={`${dash} 1`} />
          ))}
        </Svg>
      ) : null}
      <In at="35.28s" x={190} y={880} w={1200} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <span style={{...txt(34, 700, C.text, true)}}><span style={{color: '#d6a8e8'}}>use</span> my_sums::sum_up_to;</span>
          <span style={{...txt(22, 700, C.dim), letterSpacing: 2}}>FOR EXAMPLE</span>
        </div>
      </In>
    </>
  );
  return (
    <Fx x={0} y={0} w={1920} h={1080} effects={vOn && v > 0.001 ? [vignette({amount: clamp01(0.96 * v), radius: clamp01(lerp(0.7, 0.1, v)), feather: clamp01(lerp(0.35, 0.18, v)), roundness: 1, center: [target.x / 1920, target.y / 1080]})] : []}>
      {content}
    </Fx>
  );
};

/** The goal tree pane: header sum_up_to and five goal rows with red "?". gone[i]: the row has flown out. */
const Tree: React.FC<{x: number; y: number; w: number; num?: number; gone?: number[]; lit?: number; o?: number; sel?: number}> = ({x, y, w, num = 0, gone = [], lit = -1, o = 1, sel = -1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    <div style={{...txt(28, 700, C.text, true), marginBottom: 10}}>▾ sum_up_to</div>
    {GOALS.map((gname, i) => (
      <div key={i} style={{height: 56, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 24, borderRadius: 8, background: sel === i ? rgba(C.blue, 0.22) : lit === i ? rgba(C.gold, 0.2) : undefined, opacity: 1 - 0.75 * (gone[i] ?? 0)}}>
        <span style={{width: 34, height: 34, borderRadius: 99, border: `3px solid ${C.red}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 800, C.red)}}>?</span>
        <span style={{...txt(26, 700, C.text, true)}}>{gname}</span>
        {num > 0 ? <span style={{...txt(24, 800, C.gold, true), opacity: num, marginLeft: 'auto', marginRight: 12}}>{i + 1}</span> : null}
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- S5-2
export const F14: React.FC = () => {
  const S = useS();
  const LXp = 790, LYp = 340;
  const TX = 120, TY = 300;
  const fly = ['8.96s', '29.84s', '22.08s', '23.92s', '27.44s']; // by goal row
  const mkO = S.on('7.28s') ? S.lin('7.28s', 12) : 0;
  const markers: Marker[] = GOAL_MK.map((k, gi) => {
    const p = S.on(fly[gi]) ? S.ease(fly[gi], 24) : 0;
    return {x: MK[k].x, y: MK[k].y, o: mkO, lamp: p >= 1 ? C.red : undefined, q: p >= 1 ? '?' : undefined};
  });
  const tr = S.on('15.52s') ? loopPt(0.2) : null;
  const plateLit = S.on('18.96s') ? S.lin('18.96s', 10) : 0;
  const codeLit = S.on('8.96s') && !S.on('s2');
  return (
    <>
      <H color={C.slate} at="0.20s">Five goals</H>
      <IdeFrame x={100} y={230} w={600} h={380} o={S.ease('0.28s', 12)}>
        <Tree x={20} y={60} w={560} lit={S.on('33.04s') ? 1 : -1} num={S.on('1.60s') ? S.lin('1.60s', 10) : 0} gone={fly.map(k => (S.on(k) ? S.lin(k, 8) : 0))} />
      </IdeFrame>
      <Panel x={100} y={650} w={600} s={26} lines={[
        {t: 'let mut i = 0;', m: 'c', bg: codeLit ? rgba(C.gold, 0.2) : undefined}, ...WHILE.slice(3, 7).map(t => ({t: t.slice(4), m: 'c'})),
      ]} />
      <LoopLine x={LXp} y={LYp} draw={S.ease('0.28s', 30)} markers={markers} plates={[{t: 'i ≤ n', lit: plateLit}]} lamp={plateLit > 0 ? C.teal : undefined}
        train={tr ? {x: tr.x, y: tr.y, a: tr.a, tags: ['i = ?', 'sum = ?'], tagC: C.slate, side: true} : null}>
        {GOAL_MK.map((k, gi) => {
          const p = S.on(fly[gi]) ? S.ease(fly[gi], 24) : 0;
          return p >= 1 ? <text key={gi} x={MK[k].x + 34} y={MK[k].y + 10} fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={800}>{gi + 1}</text> : null;
        })}
      </LoopLine>
      {/* rows flying from the tree to their program points */}
      {GOALS.map((gname, gi) => {
        const k = fly[gi];
        if (!S.on(k)) return null;
        const p = S.ease(k, 24);
        if (p >= 1) return null;
        const x0 = TX + 70, y0 = 340 + gi * 56;
        const m = MK[GOAL_MK[gi]];
        const x1 = LXp + m.x - 40, y1 = LYp + m.y - 18;
        return <div key={gi} style={{position: 'absolute', left: lerp(x0, x1, p), top: lerp(y0, y1, p) - 60 * Math.sin(Math.PI * p), transform: `scale(${1 - 0.4 * p})`, transformOrigin: 'left top', ...txt(26, 700, C.text, true), background: rgba(C.red, 0.25), border: `2px solid ${C.red}`, borderRadius: 8, padding: '2px 10px'}}>{gname}</div>;
      })}
      {S.on('33.04s') ? (
        <Svg>
          <path d={`M${LXp + MK.exit.x},${LYp + MK.exit.y - 24} C${LXp + MK.exit.x - 100},${240} ${760},${240} ${600},${340 + 56 + 18}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" pathLength={1} style={{strokeDashoffset: 0}} opacity={S.lin('33.04s', 14)} />
        </Svg>
      ) : null}
      <Cap at="3.60s" out="s2" y={940} s={34}>verification condition: a fact that must hold at one point</Cap>
      <Cap at="34.96s" y={940} s={34} c={C.gold}>the tree's order is arbitrary</Cap>
      <Illus x={1640} y={890} at="7.28s" />
    </>
  );
};

// ---------------------------------------------------------------- S5-3
const FULL = [REQ_EXACT, ENS, 'pub fn sum_up_to(n: u64) -> u64 {', '    let mut sum = 0;', '    let mut i = 0;', '    ' + INV1, '    while i < n {', '        i += 1;', '        sum += i;', '    }', '    sum', '}'];
const LOOP7 = ['let mut sum = 0;', 'let mut i = 0;', INV1, 'while i < n {', '    i += 1;', '    sum += i;', '}'];
export const F15: React.FC = () => {
  const S = useS();
  const split = S.on('s1') ? S.ease('s1', 20) : 0;
  const PX = 640, PY = 330, PS = 26;
  const g = cg(PX, PY, PS);
  const stroke = (k: string, line: number, len: number, c: string) => S.on(k) ? <div style={{position: 'absolute', left: g.col(0) - 6, top: g.line(line) + 4, width: (len * g.cw + 12) * S.ease(k, 14), height: g.lh - 8, borderRadius: 6, background: rgba(c, 0.32), mixBlendMode: 'screen'}} /> : null;
  // pointer
  const pp = S.on('0.60s') ? S.ease('0.60s', 36) : 0;
  const px = lerp(500, 300, pp), py = lerp(900, 300 + 60 + 46 + 56 + 10, pp);
  const clicked = S.on('2.00s');
  const L = 100, R = 980, CY = 400, CS = 28;
  const gl = cg(L, CY, CS), gr = cg(R, CY, CS);
  return (
    <>
      <H color={C.gold} at="0.20s">Yellow and green</H>
      {split < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - split}}>
          <IdeFrame x={100} y={230} w={1720} h={720}>
            <Tree x={20} y={60} w={480} sel={clicked ? 1 : -1} />
            <div style={{position: 'absolute', left: 520, top: 44, width: 2, height: 680, background: C.line}} />
          </IdeFrame>
          {S.on('3.44s') ? (
            <div style={{opacity: S.lin('3.44s', 10)}}>
              <div style={{position: 'absolute', left: PX, top: 286, ...txt(24, 700, C.text, true), padding: '4px 16px', borderRadius: '8px 8px 0 0', background: C.panel2, border: `1.5px solid ${C.line}`}}>lib.rs</div>
              <Panel x={PX} y={PY} w={1150} s={PS} gut={false} lines={FULL.map(t => ({t}))} />
              {stroke('7.60s', 2, ENS.length, '#f2e35c')}
              {stroke('15.04s', 1, REQ_EXACT.length, C.green)}
              {stroke('16.64s', 6, FULL[5].length, C.green)}
            </div>
          ) : null}
          {pp > 0 && pp < 1.5 ? (
            <svg style={{position: 'absolute', left: px, top: py, overflow: 'visible'}} width={40} height={50}>
              <path d="M0,0 L0,34 L9,26 L16,42 L22,39 L15,24 L27,24 Z" fill={C.text} stroke="#0b0c10" strokeWidth={2} />
              {clicked && !S.on('2.00s', 10) ? <circle cx={0} cy={0} r={10 + 20 * S.lin('2.00s', 10)} fill="none" stroke={C.text} strokeWidth={2} opacity={1 - S.lin('2.00s', 10)} /> : null}
            </svg>
          ) : null}
          <In at="9.68s" x={PX + 680} y={870} from="pop"><span style={{...txt(28, 700, '#2a2a10'), background: '#f2e35c', borderRadius: 999, padding: '6px 18px'}}>yellow: must prove</span></In>
          <In at="16.64s" x={PX + 680} y={810} from="pop"><span style={{...txt(28, 700, '#0d2a1b'), background: C.green, borderRadius: 999, padding: '6px 18px'}}>green: may assume</span></In>
        </div>
      ) : null}
      {/* spot the difference: the two [loop invariant] goals */}
      {split > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: split}}>
          {[L, R].map((x, i) => (
            <div key={i}>
              <div style={{position: 'absolute', left: x, top: 300, ...txt(30, 700, C.text, true)}}><span style={{color: C.red}}>? </span>[loop invariant]</div>
              <Panel x={x} y={CY} w={840} s={CS} gut={false} lines={LOOP7.map(t => ({t}))} />
              {S.on('21.24s') ? <div style={{position: 'absolute', left: (i ? gr : gl).col(0) - 6, top: (i ? gr : gl).line(3) + 4, width: INV1.length * gl.cw + 12, height: gl.lh - 8, borderRadius: 6, background: rgba('#f2e35c', 0.32 * S.lin('21.24s', 10)), mixBlendMode: 'screen'}} /> : null}
            </div>
          ))}
          {S.on('23.44s') ? <ColBox g={gl} line={2} a={12} b={13} c="#f2e35c" kind="ring" pad={8} o={S.lin('23.44s', 10)} /> : null}
          {S.on('28.28s') ? <ColBox g={gr} line={5} a={9} b={10} c="#f2e35c" kind="ring" pad={8} o={S.lin('28.28s', 10)} /> : null}
          <In at="23.44s" x={L} y={760} from="up"><div style={{...txt(34, 700, '#f2e35c'), fontStyle: 'italic'}}>entry check</div></In>
          <In at="28.28s" x={R} y={760} from="up"><div style={{...txt(34, 700, '#f2e35c'), fontStyle: 'italic'}}>after a pass</div></In>
          <Illus x={1600} y={860} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-4 (rain-fall)
export const F16: React.FC = () => {
  const S = useS();
  const LXp = 700, LYp = 370;
  const lampOf = (gi: number): string => {
    if ((gi === 0 || gi === 4) && S.on('2.32s')) return C.green;
    if (gi === 2 && S.on('6.16s')) return C.green;
    return C.red;
  };
  const pulse = (k: string) => (S.on(k) && !S.on(k, 24) ? Math.sin(Math.PI * S.lin(k, 24)) : 0);
  const markers: Marker[] = GOAL_MK.map((k, gi) => ({x: MK[k].x, y: MK[k].y, lamp: lampOf(gi), q: lampOf(gi) === C.green ? '✓' : '?'}));
  const close = S.on('19.52s') ? S.ease('19.52s', 20) : 0;
  const rainOn = S.on('19.52s');
  const rt = rainOn ? Math.min(10, Math.max(0, (S.f - S.at('19.52s')) / 30)) : 0;
  const rainIn = rainOn ? S.lin('19.52s', 20) : 0;
  const tr = loopPt(0.75);
  const vals = ['sum = 3', 'sum = 10', 'sum = 7', 'sum = 55', 'sum = 0', 'sum = 21', 'sum = 99', 'sum = 4'];
  const flick = S.on('23.68s');
  const unknown = S.on('24.96s');
  const ro = flick && !unknown ? vals[Math.floor(S.f / 3) % vals.length] : unknown ? 'sum = ?' : 'sum = 6';
  const blurPx = flick && !unknown ? 3 : 0;
  // the rain box, over the left of the loop where the sum wagon stands (local x 200..440, y -40..210)
  const RX0 = LXp + 110, RY0 = LYp - 10, RW = 300, RH = 230;
  return (
    <>
      <H color={C.red} at="0.20s">What's stuck</H>
      <LoopLine x={LXp} y={LYp} markers={markers} plates={[{t: 'i ≤ n', lit: close}]} plateW={190} lamp={C.teal}
        train={{x: tr.x, y: tr.y, a: tr.a}}>
        {GOAL_MK.map((k, gi) => <text key={gi} x={MK[k].x + 34} y={MK[k].y + 10} fill={C.gold} fontFamily={MONO} fontSize={28} fontWeight={800}>{gi + 1}</text>)}
        {[['14.92s', 'sum'], ['16.24s', 'exit']].map(([k, m]) => {
          const pz = pulse(k);
          return pz > 0 ? <circle key={k} cx={MK[m as 'sum'].x} cy={MK[m as 'sum'].y} r={30 + 14 * pz} fill="none" stroke={C.red} strokeWidth={4} opacity={pz} /> : null;
        })}
      </LoopLine>
      {/* the rain, and the sum wagon's readout under it */}
      <Fx x={RX0} y={RY0} w={RW} h={RH} style={{WebkitMaskImage: 'radial-gradient(ellipse at center, black 50%, transparent 98%)', maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 98%)'}} effects={rainOn ? [rainFall({time: rt, drops: 2500, size: 2.4, speed: 2600, wind: 120, opacity: clamp01(0.95 * rainIn), color: '#a9c3e6', seed: 7})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba('#0a0d14', 0.25 * rainIn)}} />
      </Fx>
      <div style={{position: 'absolute', left: RX0 + 14, top: RY0 + 122, ...txt(28, 800, unknown ? C.red : C.text, true), padding: '4px 12px', borderRadius: 8, background: rgba('#0b0c10', rainOn ? 0.6 : 0.85), border: `2px solid ${unknown ? C.red : C.slate}`, filter: blurPx ? `blur(${blurPx}px)` : undefined}}>{ro}</div>
      <Cap at="8.92s" out="s1" y={940} s={34} c={C.green}>i &lt; n, so i + 1 fits</Cap>
      {/* the plate, pulled close */}
      {close > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 420, opacity: close, transform: `scale(${0.6 + 0.4 * close})`, transformOrigin: 'left center'}}>
          <div style={{...txt(64, 800, '#ffffff', true), padding: '14px 40px', borderRadius: 14, border: `4px solid ${C.teal}`, background: '#1d5c54', display: 'inline-block'}}>i ≤ n</div>
          <div style={{...txt(30, 600, C.teal), fontStyle: 'italic', marginTop: 18, whiteSpace: 'normal', width: 480}}>mentions i and n,<br />nothing about sum</div>
        </div>
      ) : null}
      <Cap at="24.96s" y={940} s={36} c={C.red}>as far as the prover knows, sum could be anything</Cap>
      <Illus x={1640} y={880} />
    </>
  );
};
