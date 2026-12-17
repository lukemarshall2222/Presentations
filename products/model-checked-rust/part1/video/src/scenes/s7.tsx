// Scene for section 7: Outro (S7-1)
import React from 'react';
import timingJson from '../timing.json';
import {cueFrames} from '../timeline.mjs';
import {Background} from '../chrome';
import {C, FONT, rgba, useS, In, H, Svg, SceneCtx, FrameCtx, secF, rnd} from '../kit';
import {Term, TimeChip} from '../kani';
import {Illus} from '../fx';
import {F03, F05} from './s1';
import {F18} from './s4';
import {F19} from './s5';
import {FStrip, Readout, Scope, Hold, Pill, lerp, txt, ROSE} from '../motifs';

const TJ = timingJson as Record<string, any>;
/** An earlier scene, frozen at time t (seconds of its recording), drawn small. */
const Thumb: React.FC<{id: string; Comp: React.FC; t: number; x: number; y: number; w: number; o?: number; filter?: string}> = ({id, Comp, t, x, y, w, o = 1, filter}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: (w * 9) / 16, overflow: 'hidden', borderRadius: 12, boxShadow: `0 0 0 2px ${C.line}`, opacity: o}}>
    <div style={{position: 'relative', width: 1920, height: 1080, transform: `scale(${w / 1920})`, transformOrigin: '0 0', filter}}>
      <SceneCtx.Provider value={{cues: cueFrames(TJ[id]), dur: 99999, gaps: [], id}}>
        <FrameCtx.Provider value={secF(t)}>
          <Background />
          <Comp />
        </FrameCtx.Provider>
      </SceneCtx.Provider>
    </div>
  </div>
);

const TW = 400, TH = 225;
const CELL = [{x: 100, y: 230}, {x: 980, y: 230}, {x: 100, y: 590}, {x: 980, y: 590}];
const LINES = [
  'A harness is a test whose inputs are every value.',
  'Kani checks more than your asserts. Each check has a status.',
  'Green can be empty. UNDETERMINED fails the harness.',
  'Ask "can this happen?" with a cover. Read the cover line.',
];
const KEYS = ['2.72s', 's2', '22.48s', '34.64s'];

export const F26: React.FC = () => {
  const S = useS();
  const act = S.on('s4') ? 3 : S.on('s3') ? 2 : S.on('s2') ? 1 : 0;
  const gridO = 1 - 0.96 * S.ease('s5', 16);
  const dim = (i: number) => (i === act ? 1 : 0.4);
  // the closing plane
  const big = S.ease('s6', 30);
  const PL = {x: lerp(160, 0, big), y: lerp(250, 0, big), w: lerp(440, 1920, big), h: lerp(440, 1080, big)};
  const rest = 1 - S.lin('s6', 14);
  const bright = S.ease('50.96s', 16);
  const pick = S.on('54.04s');
  const title = S.ease('54.96s', 22);
  const flyU = S.on('44.64s') ? ((S.f - S.at('44.64s')) / 45) % 1 : null;
  const tabs: [string, string][] = [['14.8s', 'overflow'], ['15.44s', 'divide by zero'], ['16.64s', 'out of bounds'], ['18.2s', 'panics']];
  return (
    <>
      <div style={{opacity: rest}}><H color={C.blue}>Recap</H></div>
      {/* four callbacks */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: gridO}}>
        <Illus x={1660} y={140} t="illustration" at="2.72s" />
        {[0, 1, 2, 3].map(i => {
          if (!S.on(KEYS[i])) return null;
          const {x, y} = CELL[i];
          const o = S.lin(KEYS[i], 10) * dim(i);
          return (
            <React.Fragment key={i}>
              {i === 0 ? (
                <>
                  <Thumb id="F03" Comp={F03} t={21.5} x={x} y={y} w={TW} o={o} />
                  {S.on('6.48s') ? <Thumb id="F03" Comp={F03} t={24.6} x={x} y={y} w={TW} o={o * S.lin('6.48s', 10)} /> : null}
                </>
              ) : null}
              {i === 1 ? <Thumb id="F05" Comp={F05} t={22.4} x={x} y={y} w={TW} o={o} /> : null}
              {i === 2 ? <Thumb id="F18" Comp={F18} t={14.0} x={x} y={y} w={TW} o={o} filter="grayscale(1) brightness(0.75)" /> : null}
              {i === 3 ? <Thumb id="F19" Comp={F19} t={37.0} x={x} y={y} w={TW} o={o} /> : null}
              <div style={{position: 'absolute', left: x + TW + 30, top: y + 4, width: 420, opacity: o, ...txt(30, 700, C.text)}}>{LINES[i]}</div>
            </React.Fragment>
          );
        })}
        {/* 1: kani / cargo kani */}
        {S.on('10.48s') ? (
          <div style={{position: 'absolute', left: CELL[0].x + TW + 30, top: CELL[0].y + 136, display: 'flex', gap: 14, opacity: S.lin('10.48s', 10) * dim(0)}}>
            <Pill c={C.violet} s={24} mono>kani</Pill><Pill c={C.violet} s={24} mono>cargo kani</Pill>
          </div>
        ) : null}
        {/* 2: the bay's tabs, one strip's status */}
        {S.on('14.8s') ? (
          <div style={{position: 'absolute', left: CELL[1].x, top: CELL[1].y + TH + 14, display: 'flex', gap: 10, opacity: dim(1)}}>
            {tabs.map(([k, t]) => <span key={t} style={{opacity: S.on(k) ? 0.4 + 0.6 * S.lin(k, 8) : 0.25}}><Pill c={S.on(k) ? C.gold : C.slate} s={22}>{t}</Pill></span>)}
          </div>
        ) : null}
        <div style={{opacity: dim(1)}}><FStrip x={CELL[1].x + TW + 30} y={CELL[1].y + 130} w={420} at="20.72s" s={22} name="round_up.assertion.1" desc="attempt to add with overflow" st="bad" /></div>
        {/* 3: the unreachable counts, the radar shadow */}
        {S.on('22.48s') ? (
          <div style={{position: 'absolute', left: CELL[2].x, top: CELL[2].y + TH + 14, display: 'flex', gap: 18, opacity: S.lin('22.48s', 10) * dim(2)}}>
            {['(1 unreachable)', '(5 unreachable)'].map(t => (
              <span key={t} style={{...txt(22, 700, S.on('26.88s') ? C.amber : C.dim, true), padding: '4px 12px', borderRadius: 99, border: `3px solid ${S.on('26.88s') ? rgba(C.amber, S.lin('26.88s', 8)) : 'transparent'}`}}>{t}</span>
            ))}
          </div>
        ) : null}
        {S.on('27.92s') ? (
          <div style={{opacity: S.lin('27.92s', 10) * dim(2)}}>
            <Svg>
              <Scope cx={CELL[2].x + TW + 80} cy={CELL[2].y + 190} r={46}>
                <path d={`M${CELL[2].x + TW + 80},${CELL[2].y + 190} L${CELL[2].x + TW + 80 + 46 * Math.cos(-1.1)},${CELL[2].y + 190 + 46 * Math.sin(-1.1)} A46,46 0 0 1 ${CELL[2].x + TW + 80 + 46 * Math.cos(-0.3)},${CELL[2].y + 190 + 46 * Math.sin(-0.3)} Z`} fill="#000" opacity={0.85} />
              </Scope>
            </Svg>
            <Readout x={CELL[2].x + TW + 140} y={CELL[2].y + 164} s={22} state={S.on('31.52s') ? 'bad' : 'off'} />
          </div>
        ) : null}
        {/* 4: the cover line under a green verdict */}
        <div style={{opacity: dim(3)}}>
          <Readout x={CELL[3].x} y={CELL[3].y + TH + 14} s={24} at="34.64s" state="ok" sum={[{t: ' ** 0 of 1 cover properties satisfied', c: ROSE, o: S.on('39.44s') ? 1 : 0.55}]} glow={0} />
        </div>
        {S.on('39.44s') ? <Svg><rect x={CELL[3].x + 13} y={CELL[3].y + TH + 25} width={462} height={30} rx={8} fill={rgba(ROSE, 0.16 * S.lin('39.44s', 10))} stroke={rgba(ROSE, 0.8 * S.lin('39.44s', 10))} strokeWidth={2} /></Svg> : null}
      </div>
      {/* the plane returns, then fills the screen */}
      {S.on('42.32s') ? (
        <div style={{position: 'absolute', left: PL.x, top: PL.y, width: PL.w, height: PL.h, opacity: S.lin('42.32s', 12), boxSizing: 'border-box', border: `${3 * (1 - big)}px solid ${rgba(C.slate, 0.7)}`, background: `linear-gradient(${rgba(C.violet, 0.55 + 0.3 * bright)}, ${rgba(C.violet, 0.55 + 0.3 * bright)}), ${C.bg}`, overflow: 'hidden'}}>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={PL.w} height={PL.h}>{Array.from({length: 160}, (_, i) => <circle key={i} cx={rnd('ox' + i) * PL.w} cy={rnd('oy' + i) * PL.h} r={2 + 2 * rnd('or' + i)} fill={rgba('#ffffff', 0.18 + 0.25 * bright)} />)}</svg>
        </div>
      ) : null}
      <div style={{opacity: rest}}>
        <TimeChip x={160} y={760} t="seconds" at="43.52s" s={28} />
        <In at="42.32s" x={160} y={706} from="fade"><span style={{...txt(24, 600, C.dim, true)}}>every (x, align) pair</span></In>
        {S.on('44.64s') ? <Svg><g opacity={S.lin('44.64s', 12)}><Hold cx={840} cy={420} w={260} h={100} u={flyU} ticks={3} flag={S.ease('48.4s', 12)} /></g></Svg> : null}
        <Term x={680} y={600} w={1140} s={24} at="48.4s" title="kani" rows={[
          {t: 'check_loop_bound.unwind.0'},
          {t: '         - Status: FAILURE', c: C.red},
          {t: '         - Description: "unwinding assertion loop 0"'},
          {t: '…', c: C.dim},
          {t: '[Kani] info: Verification output shows one or more unwinding failures.', c: C.amber},
        ]} />
      </div>
      {pick ? (
        <Svg>
          <circle cx={960} cy={400} r={46 * S.ease('54.04s', 10)} fill="none" stroke={C.red} strokeWidth={4} />
          <circle cx={960} cy={400} r={14} fill={C.red} opacity={S.lin('54.04s', 6)} />
        </Svg>
      ) : null}
      {S.on('54.96s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 500 + 30 * (1 - title), opacity: title, textAlign: 'center', fontFamily: FONT, fontSize: 110, fontWeight: 800, color: C.text, textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>Read the Verdict</div>
      ) : null}
    </>
  );
};
