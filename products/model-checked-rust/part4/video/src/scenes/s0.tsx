// Scenes for section 0: Cold open (S0-1 the four-track session, S0-2 the transport buttons build the title).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg, rnd} from '../kit';
import {Mark, paintRust} from '../kani';
import {Illus} from '../fx';
import {Cap, Shell, KTab, Transport, Note, SIG, FN4, mix, clamp01} from '../motifs';

// ---------------------------------------------------------------- S0-1 · Four functions, no harnesses
const ROW_Y = [190, 320, 450, 580];
const LX = 820, ARM = 1072, TK0 = 1110, TK1 = 1840;
const LH = 104;
export const F01: React.FC = () => {
  const S = useS();
  const named = ['3.28s', '7.76s', '8.48s', '11.92s'];
  const arm = ['25.84s', '25.84s', '25.84s'];
  const armD = [0, 6, 12];
  const close: [string, 'ok' | 'bad'][] = [['37.36s', 'bad'], ['35.52s', 'bad'], ['34.00s', 'ok']];
  const streamOn = S.on('32.24s');
  return (
    <>
      {/* the editor */}
      <In at={0} x={60} y={130} w={730} h={690} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, padding: '8px 20px', borderBottom: `1px solid ${C.line}`, background: C.panel, borderRadius: '16px 16px 0 0'}}>sizes · src/lib.rs</div>
        </div>
      </In>
      {SIG.map((t, i) => {
        const lit = S.on(named[i]) ? S.lin(named[i], 8) : 0;
        return (
          <In key={i} at={0} d={4 + i * 3} x={78} y={ROW_Y[i] + 34} from="fade">
            <div style={{position: 'absolute', left: 0, top: 2, width: 5, height: 30, borderRadius: 3, background: C.blue}} />
            <div style={{marginLeft: 16, fontFamily: MONO, fontSize: 23, whiteSpace: 'pre', color: C.text, opacity: 0.75 + 0.25 * lit}}>{paintRust(t, 'sig' + i)}</div>
          </In>
        );
      })}
      {/* where a harness would go */}
      {S.on('45.12s') ? (
        <div style={{position: 'absolute', left: 84, top: 712, width: 682, height: 90, boxSizing: 'border-box', border: `3px dashed ${rgba(C.teal, 0.8)}`, borderRadius: 12, opacity: S.lin('45.12s', 8), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.teal}}>0 lines written</div>
      ) : null}

      {/* the four track lanes */}
      <Illus x={1600} y={130} at={0} d={10} />
      {FN4.map((name, i) => {
        const y = ROW_Y[i];
        const lit = S.on(named[i]) ? S.lin(named[i], 8) : 0;
        const armed = i < 3 && S.on(arm[i], armD[i]) ? S.lin(arm[i], 6, armD[i]) : 0;
        const skip = i === 3 && S.on('28.24s') ? S.lin('28.24s', 8) : 0;
        const cl = i < 3 ? close[i] : null;
        const done = cl && S.on(cl[0]) ? S.lin(cl[0], 10) : 0;
        const col = cl ? (cl[1] === 'ok' ? C.green : C.red) : C.slate;
        const recording = i < 3 && streamOn && done < 1;
        return (
          <In key={i} at={0} d={8 + i * 3} x={LX} y={y} w={TK1 - LX} h={LH} from="fade">
            {/* label strip */}
            <div style={{position: 'absolute', left: 0, top: 0, width: 230, height: LH, boxSizing: 'border-box', borderRadius: 10, background: mix(0, 1, lit) > 0.5 ? '#e9e4d8' : '#2a2f38', border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: lit > 0.5 ? '#1d2027' : C.dim}}>{name}</div>
            {/* record-arm button */}
            <div style={{position: 'absolute', left: ARM - LX - 18, top: LH / 2 - 20, width: 40, height: 40, borderRadius: 99, background: skip > 0 ? '#3a3f49' : armed > 0 ? C.red : '#4a2e2e', boxShadow: armed > 0.5 && !skip ? `0 0 18px ${C.red}` : undefined, border: `2px solid ${C.slate}`, opacity: 1 - 0.5 * skip}} />
            {/* take area */}
            <div style={{position: 'absolute', left: TK0 - LX, top: 8, width: TK1 - TK0, height: LH - 16, boxSizing: 'border-box', borderRadius: 8, background: done ? rgba(col, 0.16 * done) : '#15171c', border: `2px solid ${done ? rgba(col, 0.8) : rgba(C.slate, 0.35)}`, overflow: 'hidden'}}>
              {recording || (i < 3 && streamOn) ? Array.from({length: 26}, (_, k) => {
                const sp = 9;
                const frozen = done > 0 ? S.at(cl![0]) : S.f;
                const t0 = S.at('32.24s');
                const run = Math.max(0, frozen - t0);
                const px = ((rnd('lx' + i + k) * 800 + run * sp) % 800) - 20;
                const reach = Math.min(800, run * 30);
                if (px > reach) return null;
                return <div key={k} style={{position: 'absolute', left: px, top: 10 + rnd('ly' + i + k) * (LH - 40), width: 10, height: 10, borderRadius: 99, background: C.violet, opacity: (0.5 + 0.5 * rnd('lo' + i + k)) * (1 - 0.6 * done)}} />;
              }) : null}
            </div>
          </In>
        );
      })}
      {close.map(([k, kind], i) => <Mark key={i} x={TK1 - 64} y={ROW_Y[i] + 22} s={60} kind={kind} at={k} label={undefined} />)}
      <In at="17.04s" out="s2" x={TK0} y={ROW_Y[1] + LH - 4} w={TK1 - TK0} from="fade"><div style={{textAlign: 'center'}}><span style={{display: 'inline-block', padding: '6px 26px', borderRadius: 999, background: '#0b0c10', border: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.dim}}>no tests · no harnesses</span></div></In>

      {/* initial is set aside, with a reason */}
      <In at="29.76s" x={LX - 10} y={ROW_Y[3] + LH + 6} from="down">
        <KTab x={0} y={0} s={22} rows={[{c: ['sizes', 'initial', 'Requires --bounded-arguments for argument(s) name: &str']}]} />
      </In>

      {/* one command */}
      <Shell x={60} y={850} w={730} s={26} at="s1" parts={[{t: 'cargo kani autoharness ', at: 's1'}, {t: '-Z autoharness', at: 's1', d: 20, lock: '22.64s', c: C.orange}]} />

      {/* the summary */}
      <In at="43.12s" x={LX - 10} y={760} from="fade">
        <KTab x={0} y={0} s={22} rows={[
          {c: ['Crate', 'Selected Function', 'Kind of Automatic Harness', 'Verification Result'], head: true},
          {c: ['sizes', 'midpoint', '#[kani::proof]', 'Success']},
          {c: ['sizes', 'average', '#[kani::proof]', 'Failure']},
          {c: ['sizes', 'estimate_size', '#[kani::proof]', 'Failure']},
        ]} />
        <div style={{position: 'absolute', left: 0, top: 4 * 35 + 6, fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', color: C.text, fontWeight: 700}}>Complete - 1 successfully verified functions, 2 failures, 3 total.</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · Write, Measure, Replay
const COLS = [{t: 'Crate', w: 150}, {t: 'Selected Function', w: 310}, {t: 'Kind of Automatic Harness', w: 420}, {t: 'Verification Result', w: 330}];
const RESTW = 420;
export const F02: React.FC = () => {
  const S = useS();
  const X0 = 150, Y0 = 300, RH = 90;
  const gone = S.ease('s3', 18);
  const rows = [['sizes', 'midpoint', '#[kani::proof]', 'Success'], ['sizes', 'average', '#[kani::proof]', 'Failure'], ['sizes', 'estimate_size', '#[kani::proof]', 'Failure']];
  const restIn = S.ease('1.28s', 16);
  const resX = X0 + COLS[0].w + COLS[1].w + COLS[2].w;
  const tp = {B: 240, gap: 96};
  const TW = 3 * tp.B + 2 * tp.gap, TX = (1920 - TW) / 2, TY = 330;
  return (
    <>
      {gone < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - gone, transform: `translateY(${gone * 260}px)`}}>
          <In at={0} x={X0} y={Y0} from="fade">
            <div style={{display: 'flex'}}>
              {COLS.map((c, i) => <div key={i} style={{width: c.w, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>{c.t}</div>)}
            </div>
          </In>
          {rows.map((r, i) => (
            <In key={i} at={0} d={4 + i * 3} x={X0} y={Y0 + 50 + i * RH} from="fade">
              <div style={{display: 'flex', alignItems: 'center', height: RH - 12, width: COLS.reduce((a, c) => a + c.w, 0), borderRadius: 12, background: rgba(C.panel2, 0.85), border: `2px solid ${C.line}`}}>
                {r.map((t, k) => {
                  const col = t === 'Success' ? C.green : t === 'Failure' ? C.red : k === 1 ? C.blue : C.text;
                  return <div key={k} style={{width: COLS[k].w, boxSizing: 'border-box', paddingLeft: 18, fontFamily: MONO, fontSize: 28, fontWeight: k === 3 || k === 1 ? 700 : 500, color: col}}>{t}</div>;
                })}
              </div>
            </In>
          ))}
          {/* bracket: the result */}
          {S.on('1.28s') ? (
            <>
              <div style={{position: 'absolute', left: resX + 6, top: Y0 - 40, width: COLS[3].w - 20, height: 18, borderTop: `4px solid ${C.text}`, borderLeft: `4px solid ${C.text}`, borderRight: `4px solid ${C.text}`, borderRadius: '8px 8px 0 0', opacity: restIn}} />
              <div style={{position: 'absolute', left: resX, top: Y0 - 90, width: COLS[3].w, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, opacity: restIn}}>the result</div>
              <div style={{position: 'absolute', left: resX + COLS[3].w + 10 + (1 - restIn) * 120, top: Y0 - 10, width: RESTW - 20, height: 50 + 3 * RH, boxSizing: 'border-box', border: `3px dashed ${rgba(C.dim, 0.7)}`, borderRadius: 14, opacity: restIn}}>
                <div style={{position: 'absolute', left: 0, right: 0, top: -80, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.dim}}>the rest</div>
              </div>
            </>
          ) : null}
          <Note at="4.72s" x={resX + COLS[3].w + 34} y={Y0 + 50 + 2 * RH + 12} c={C.red} s={30} from="left">which input?</Note>
          <Note at="9.28s" x={resX + COLS[3].w + 34} y={Y0 + 50 + 0 * RH + 12} c={C.green} s={26} from="left">did it reach every line?</Note>
        </div>
      ) : null}

      {/* the tape machine's transport */}
      {S.on('s3') ? (
        <>
          <In at="s3" x={TX - 70} y={TY - 70} w={TW + 140} h={TP_H} from="fade">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 26, background: 'linear-gradient(180deg, #2c313b, #23272f)', border: `3px solid ${rgba(C.slate, 0.6)}`}} />
          </In>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s3', 12)}}>
            <Transport x={TX} y={TY} sc={1.6} w={S.on('12.48s') ? S.lin('12.48s', 8) : 0} m={S.on('13.92s') ? S.ease('13.92s', 14) : 0} r={S.on('16.32s') ? S.lin('16.32s', 8) : 0} locks={S.on('23.04s') ? S.ease('23.04s', 10) : 0} />
          </div>
          <Illus x={TX + TW + 90} y={TY - 60} at="s3" />
          {['Write', 'Measure', 'Replay'].map((w, i) => (
            <In key={w} at={['26.32s', '27.24s', '27.88s'][i]} x={TX + i * (tp.B + tp.gap) + tp.B / 2 - 200} y={TY + tp.B + 110} w={400} from="up">
              <T s={74} w={800} center c={C.text}>{w}</T>
            </In>
          ))}
        </>
      ) : null}
    </>
  );
};
const TP_H = 350;
