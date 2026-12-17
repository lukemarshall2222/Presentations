// Scenes for section 10: The goal, and no single recipe (S10-1, S10-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Sub, lerp, clamp01, mix, txt} from '../motifs';

// S10-1: a corridor the track never leaves; unstated sub-goals filled in; a gate at the safe line
export const F31: React.FC = () => {
  const S = useS();
  const SX = [100, 670, 1240], SW = 540, ST = 280, SB = 960;
  // slot 1: a wandering track between two boundaries
  const wander = S.ease('9.36s', S.at('11.20s') - S.at('9.36s') + 10);
  const trk = (u: number) => ({x: SX[0] + 50 + (SW - 100) * u, y: 640 + 110 * Math.sin(u * 9) * Math.min(1, u * 3)});
  const n = 40, upto = Math.floor(n * wander);
  const path = Array.from({length: upto + 1}, (_, k) => { const p = trk(k / n); return `${p.x},${p.y}`; }).join(' L');
  const vp = trk(wander);
  // slot 3
  const gate = S.ease('25.04s', 14);
  const push = S.ease('25.04s', S.at('26.80s') - S.at('25.04s'));
  const LINE3 = SX[2] + 380;
  const v3x = lerp(SX[2] + 120, LINE3 - 70, push);
  const fill = S.ease('20.32s', 16);
  return (
    <>
      <H color={C.teal} at="0.30s">Three ways to state the goal</H>
      {SX.map((x, i) => (
        <In key={i} at="2.28s" d={i * 4} x={x} y={ST} w={SW} h={SB - ST} from="fade">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6)}}>
            <div style={{margin: 18, width: 50, height: 50, borderRadius: 25, background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.bg)}}>{i + 1}</div>
          </div>
        </In>
      ))}
      <Lb at="5.36s" x={SX[0] + 86} y={ST + 26} w={440} s={28} c={C.text} wrap>bounds on how predictable it is</Lb>
      <Lb at="15.16s" x={SX[1] + 86} y={ST + 26} w={440} s={28} c={C.text} wrap>implicit understanding</Lb>
      <Lb at="23.12s" x={SX[2] + 86} y={ST + 26} w={440} s={28} c={C.text} wrap>checked at run time</Lb>
      <Svg>
        {/* slot 1 */}
        {S.on('5.36s') ? (
          <g opacity={S.ease('5.36s', 12)}>
            <line x1={SX[0] + 30} y1={500} x2={SX[0] + SW - 30} y2={500} stroke={C.teal} strokeWidth={5} />
            <line x1={SX[0] + 30} y1={780} x2={SX[0] + SW - 30} y2={780} stroke={C.teal} strokeWidth={5} />
            {upto > 0 ? <path d={`M${path}`} fill="none" stroke={rgba(C.blue, 0.8)} strokeWidth={3} /> : null}
            {S.on('9.36s') ? [0, 1, 2].map(k => <path key={k} d={`M${SX[0] + 90 + k * 150},${k % 2 ? 560 : 720} l60,${k % 2 ? 30 : -30}`} stroke={C.amber} strokeWidth={4} fill="none" markerEnd="" opacity={S.ease('9.36s', 10)} />) : null}
            <Sub x={vp.x} y={vp.y} s={0.6} />
          </g>
        ) : null}
        {/* slot 3: the gate at the safe line */}
        {S.on('23.12s') ? (
          <g opacity={S.ease('23.12s', 12)}>
            <line x1={LINE3} y1={430} x2={LINE3} y2={900} stroke={C.gold} strokeWidth={5} />
            <rect x={LINE3 - 14} y={lerp(430, 590, gate)} width={28} height={170} rx={6} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={4} />
            <Sub x={v3x} y={680} s={0.8} />
            {S.on('25.04s') ? <path d={`M${v3x + 60},680 L${LINE3 + 110},680`} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" opacity={0.8 * (1 - push)} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="5.36s" x={SX[0] + 30} y={800} s={26} c={C.teal} wt={600}>boundaries</Lb>
      <Lb at="9.36s" x={SX[0] + 30} y={850} s={26} c={C.amber} wt={600}>the environment decides</Lb>
      <Lb at="11.20s" x={SX[0] + 30} y={895} s={26} c={C.blue} wt={600}>never crosses either line</Lb>
      {/* slot 2: the task and its unstated sub-goals */}
      <In at="15.16s" x={SX[1] + 30} y={420} w={SW - 60} from="pop">
        <div style={{borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), padding: '12px 18px', ...txt(32, 700, C.gold)}}>inspect the pipeline</div>
      </In>
      {['keep enough charge to return', "don't snag the line"].map((t, i) => (
        <In key={i} at="17.84s" d={i * 6} x={SX[1] + 60} y={540 + i * 100} w={SW - 90} from="up">
          <div style={{borderRadius: 12, border: `3px ${fill > 0.5 ? 'solid' : 'dashed'} ${C.gold}`, background: rgba(C.gold, 0.18 * fill), padding: '10px 16px', ...txt(28, 600, fill > 0.5 ? C.text : C.dim), whiteSpace: 'normal'}}>{t}</div>
        </In>
      ))}
      <Lb at="17.84s" x={SX[1] + 60} y={760} s={26} c={C.dim} wt={600}>unstated sub-goals</Lb>
      <div style={{position: 'absolute', left: SX[1] + 30, top: 900}}><Illus x={0} y={0} t="for example" at="15.16s" /></div>
      <Lb at="23.12s" x={LINE3 + 14} y={860} s={28} c={C.gold}>safe</Lb><Lb at="23.12s" x={LINE3 + 14} y={900} s={28} c={C.gold}>operation</Lb>
      <Lb at="23.12s" x={LINE3 - 220} y={380} s={26} c={C.teal} wt={600}>run-time monitor</Lb>
      <Lb at="26.80s" x={SX[2] + 40} y={780} s={28} c={C.teal}>held at the line</Lb>
    </>
  );
};

// S10-2: two dive kits packed differently; a toolbox that packs a third
type Tool = {t: string; w: number; h?: number; k: string; c?: string};
export const F32: React.FC = () => {
  const S = useS();
  const chainOut = S.ease('1.92s', 24);
  const s1dim = S.ease('s2', 14);
  const closeK = S.ease('32.84s', 14);
  const gather = S.ease('34.24s', 22);
  const pack = S.ease('36.40s', 14);
  const CY = 560, CH = 400, AX = 120, BX = 1100, CW = 700;
  const caseO = 1 - gather;
  return (
    <>
      <H color={C.blue} at="0.30s">A toolbox, not a pipeline</H>
      {/* one chain of process boxes that comes apart */}
      <Svg>
        {S.on('0.72s') && !S.on('4.40s', 12) ? (
          <g opacity={S.ease('0.72s', 10) * (1 - S.ease('4.40s', 12))}>
            {[0, 1, 2, 3, 4].map(k => {
              const x = 500 + k * 220 + (k - 2) * 120 * chainOut, y = 280 + (k % 2 ? 40 : -30) * chainOut;
              return <g key={k}><rect x={x} y={y} width={150} height={70} rx={10} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />{k < 4 ? <line x1={x + 150} y1={y + 35} x2={x + 220 - 30 * chainOut} y2={y + 35} stroke={C.slate} strokeWidth={4} opacity={1 - chainOut * 2} /> : null}</g>;
            })}
          </g>
        ) : null}
      </Svg>
      {/* three constraints */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.6 * s1dim}}>
        <In at="4.40s" x={100} y={260} from="pop"><Pill c={C.text} s={32}>not years</Pill></In>
        {S.on('6.96s') ? (
          <div style={{position: 'absolute', left: lerp(1900, 420, S.ease('6.96s', 14)) + 700 * S.ease('6.96s', 18, 34), top: 250, opacity: 1 - S.ease('6.96s', 14, 40)}}>
            <div style={{borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), padding: '10px 18px', ...txt(30, 700, C.gold)}}>a design rule just for verification</div>
          </div>
        ) : null}
        <Lb at="9.36s" x={420} y={330} s={28} c={C.dim} wt={600}>developers won't adopt it</Lb>
        <Svg>
          {S.on('11.76s') ? <g><line x1={140} y1={460} x2={lerp(140, 900, S.ease('11.76s', S.at('13.12s') - S.at('11.76s')))} y2={460} stroke={C.teal} strokeWidth={6} strokeLinecap="round" /><line x1={900} y1={430} x2={900} y2={490} stroke={C.text} strokeWidth={5} opacity={S.ease('11.76s', 10)} /></g> : null}
        </Svg>
        <Lb at="11.76s" x={140} y={400} s={28} c={C.teal}>as much as necessary</Lb>
        <Lb at="13.12s" x={920} y={440} s={30} c={C.text}>no further</Lb>
      </div>
      {/* two kits */}
      {S.on('s2') ? (
        <>
          {[{x: AX, t: 'team A'}, {x: BX, t: 'team B'}].map((k, i) => (
            <div key={i} style={{position: 'absolute', left: k.x, top: CY, width: CW, height: CH, borderRadius: 18, border: `3px solid ${C.slate}`, background: rgba(C.panel, 0.7), opacity: S.ease('s2', 14) * caseO}}>
              <div style={{position: 'absolute', left: 20, top: -48, ...txt(32, 800, C.text)}}>{k.t}</div>
              {closeK > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH * closeK, borderRadius: 16, background: C.panel2, border: `3px solid ${C.slate}`, boxSizing: 'border-box', zIndex: 5}} /> : null}
            </div>
          ))}
          <div style={{position: 'absolute', inset: 0, opacity: (1 - closeK) * caseO}}>
            {/* team A */}
            <In at="17.36s" x={AX + 30} y={CY + 30} w={420} h={130} from="down"><div style={{width: '100%', height: '100%', borderRadius: 12, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 800, C.teal)}}>digital twin</div></In>
            <In at="18.00s" x={AX + 470} y={CY + 30} w={200} h={60} from="down"><div style={{width: '100%', height: '100%', borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.blue)}}>hardware time</div></In>
            {/* team B */}
            {[0, 1, 2, 3, 4, 5].map(k => (
              <In key={k} at="20.32s" d={k * 2} x={BX + 30 + (k % 3) * 150} y={CY + 30 + Math.floor(k / 3) * 80} w={136} h={66} from="down"><div style={{width: '100%', height: '100%', borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14)}} /></In>
            ))}
            <Lb at="20.32s" x={BX + 30} y={CY + 200} s={26} c={C.blue} wt={700}>hardware testbeds</Lb>
            <In at="22.48s" x={BX + 490} y={CY + 30} w={180} h={56} from="down"><div style={{width: '100%', height: '100%', borderRadius: 10, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.teal)}}>simulation</div></In>
            {/* formal analysis in both */}
            <In at="s3" x={AX + 30} y={CY + 190} from="pop"><Pill c={C.violet} s={26}>formal analysis</Pill></In>
            <In at="s3" d={6} x={BX + 30} y={CY + 250} from="pop"><Pill c={C.violet} s={26}>formal analysis</Pill></In>
            <Svg>
              {S.on('25.52s') ? Array.from({length: 9}, (_, k) => {
                const keep = k === 2 || k === 6;
                const ang = (-32 + k * 8) * Math.PI / 180;
                const o = keep ? 1 : 1 - S.ease('25.52s', 20, 10);
                return <line key={k} x1={AX + 260} y1={CY + 300} x2={AX + 260 + 300 * Math.cos(ang)} y2={CY + 300 + 120 * Math.sin(ang)} stroke={keep ? C.gold : C.dim} strokeWidth={keep ? 5 : 3} opacity={o * S.ease('25.52s', 10)} />;
              }) : null}
            </Svg>
            <Lb at="25.52s" d={20} x={AX + 420} y={CY + 340} s={26} c={C.gold} wt={700}>must be tested</Lb>
            {S.on('29.92s') ? (
              <div style={{position: 'absolute', left: BX + 280, top: CY + 300, opacity: S.ease('29.92s', 10), display: 'flex', alignItems: 'center', gap: 16}}>
                <span style={{position: 'relative', ...txt(28, 700, C.red)}}>a failure mode<span style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 4, background: C.text, transformOrigin: 'left', transform: `scaleX(${S.ease('29.92s', 12, 6)})`}} /></span>
                <span style={{...txt(28, 700, C.text)}}>can't happen</span>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
      {/* the toolbox */}
      {gather > 0 ? (
        <div style={{position: 'absolute', left: 610, top: lerp(700, 520, gather), width: 700, opacity: gather}}>
          <div style={{borderRadius: 18, border: `4px solid ${C.text}`, background: rgba(C.panel2, 0.95), padding: '20px 24px', display: 'flex', flexWrap: 'wrap', gap: 12}}>
            {[['digital twin', C.teal], ['hardware time', C.blue], ['hardware testbeds', C.blue], ['simulation', C.teal], ['formal analysis', C.violet]].map(([t, c], k) => (
              <span key={k} style={{opacity: clamp01(gather * 3 - k * 0.3)}}><Pill c={c} s={28}>{t}</Pill></span>
            ))}
          </div>
          <div style={{...txt(32, 800, C.text), marginTop: 10, textAlign: 'center'}}>toolbox</div>
        </div>
      ) : null}
      {pack > 0 ? (
        <div style={{position: 'absolute', left: 760, top: 800, width: 400, height: 150, borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.panel, 0.8), opacity: pack, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, flexWrap: 'wrap'}}>
          <Pill c={C.teal} s={24}>simulation</Pill><Pill c={C.violet} s={24}>formal analysis</Pill>
          <div style={{width: '100%', textAlign: 'center', ...txt(26, 700, C.dim)}}>as this job needs</div>
        </div>
      ) : null}
      {S.on('17.36s') ? <div style={{position: 'absolute', left: 1700, top: CY - 50, opacity: S.ease('17.36s', 10) * caseO}}><Illus x={0} y={0} t="for example" /></div> : null}
    </>
  );
};
