// Scenes for section 1: What it does (S1-1, S1-2)
import React from 'react';
import {C, MONO, rgba, useS, In, H} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {txt, lerp, clamp01, bell, At, Tg, Booth, Slip, Statement, Pouch} from '../motifs';

// ---------------------------------------------------------------- S1-1 · One attribute
export const F03: React.FC = () => {
  const S = useS();
  const lift = S.ease('2.88s', 18);
  const shut = S.ease('3.28s', 14);
  const sweep = S.lin('11.84s', 40);
  const un = S.ease('13.28s', 22);
  const chip = S.ease('20.24s', 24);
  const req = S.ease('24.24s', 26);
  return (
    <>
      <H color={C.orange}>One attribute</H>
      <CodeCard x={100} y={240} w={900} s={28} gut lines={[
        {t: '#[trusted]', m: 't'},
        {t: '#[ensures(result == 42u32)]', m: 'k'},
        {t: 'fn the_answer() -> u32 {', m: 't'},
        {t: '    trusted_super_oracle("the answer to life, …")', m: 't', out: '2.88s'},
        {t: '}', m: 't'},
      ]} hl={[{at: '0.40s', a: 1, b: 1, c: C.orange, until: '2.88s'}]} />
      {/* the body lifts out into the pouch */}
      {S.on('2.88s') && lift < 1 ? (
        <At x={lerp(150, 200, lift)} y={lerp(378, 640, lift)} o={1 - clamp01((lift - 0.7) / 0.3)} tr={`scale(${lerp(1, 0.55, lift)})`} origin="left top">
          <div style={{...txt(28, 500, C.text, true), whiteSpace: 'pre'}}>trusted_super_oracle("the answer to life, …")</div>
        </At>
      ) : null}
      {S.on('2.88s') ? (
        <Pouch x={140} y={520} w={420} h={320} shut={shut} o={S.lin('2.88s', 8)} see={0.6 * S.lin('8.16s', 12)}>
          <div style={{...txt(22, 600, '#3b2216', true), textAlign: 'center', border: '2px dashed #5c3522', borderRadius: 8, padding: '6px 10px'}}>trusted_super_oracle(…)</div>
        </Pouch>
      ) : null}
      <In at="3.28s" x={170} y={858} from="fade"><Tg c={C.orange}>not opened</Tg></In>
      <In at="8.16s" x={590} y={700} from="left"><Tg c={C.slate}>no contract</Tg></In>
      <Illus x={400} y={866} at="2.88s" />
      {/* the booth beside it: no goals */}
      <Booth x={1240} y={250} o={S.lin(0, 10)} lamp={lerp(84, 42, sweep)} beam={bell(sweep)} beamLen={1150}
        win={S.on('4.64s') ? <div style={{...txt(30, 800, C.slate, true), opacity: S.lin('4.64s', 8)}}>0 goals</div> : null}
        tray={S.on('24.24s', 26) ? 1 : 0} />
      {/* s2: the sworn statement unclips from the tie; the seal; the caller gets result == 42 */}
      {S.on('13.28s') ? (
        <Statement x={lerp(420, 640, un)} y={lerp(560, 560, un)} w={440} s={28} o={clamp01(un * 2)} tr={`scale(${lerp(0.5, 1, un)})`}
          ens={['result == 42u32']} seal={S.on('18.56s') ? S.ease('18.56s', 10) : undefined} />
      ) : null}
      <In at="20.24s" d={-10} x={1380} y={600} w={420} from="right">
        <div style={{borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.1), padding: '12px 20px'}}>
          <div style={{...txt(22, 800, C.blue), letterSpacing: 2, textTransform: 'uppercase'}}>a caller</div>
          <div style={{...txt(32, 700, C.text, true)}}>the_answer()</div>
        </div>
      </In>
      {S.on('20.24s') ? (
        <At x={lerp(760, 1400, chip)} y={lerp(700, 730, chip)} o={S.lin('20.24s', 6)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{padding: '6px 16px', borderRadius: 999, background: rgba(C.violet, 0.2), border: `2.5px solid ${C.violet}`, ...txt(28, 700, C.violet, true), boxShadow: S.on('28.40s') ? `0 0 ${22 * S.lin('28.40s', 10)}px ${rgba(C.green, 0.7)}` : undefined}}>result == 42</div>
            {S.on('28.40s') ? <span style={{...txt(30, 800, C.green), opacity: S.lin('28.40s', 8)}}>for free</span> : null}
          </div>
        </At>
      ) : null}
      
      <Illus x={1640} y={796} at="20.24s" d={-10} />
      {/* s3: requires in, ensures out */}
      {S.on('24.24s') && req < 1 ? (
        <Slip x={lerp(1420, 1110, req)} y={lerp(800, 440, req)} t="requires: (none here)" dashed s={22} o={1 - clamp01((req - 0.85) * 7)} />
      ) : null}
      <In at="30.56s" x={100} y={930} w={1720} from="fade">
        <div style={{textAlign: 'center', ...txt(42, 700, C.text)}}>
          <span style={{color: C.orange}}>don't check this function</span>
          {S.on('32.00s') ? <span style={{color: C.violet, opacity: S.lin('32.00s', 8)}}> · believe its contract</span> : null}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S1-2 · What the provers see
const COMA = [
  'module M_victim_of_lie',
  '  let lie (return (x: UInt32.t)) = ',
  '    [ return (result: UInt32.t) ->',
  '      {[@expl:lie ensures] result = (10: UInt32.t)}',
  '      (! return {result}) ]',
  '  let victim_of_lie (return (x: UInt32.t)) = …',
  'end',
];
export const F04: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 240, PW = 1080, FS = 26, LH = 40, CW = FS * 0.6;
  const top = PY + 54 + 14;
  const ly = (i: number) => top + i * LH;
  const slotX = PX + 24 + COMA[1].length * CW;
  const ghost = S.on('s1') ? S.lin('s1', 10) * (1 - S.ease('9.28s', 14)) : 0;
  const hole = S.on('9.28s') ? S.lin('9.28s', 10) : 0;
  const drop = S.sp('11.20s', 0, {damping: 12, stiffness: 170});
  const frame = S.lin('7.20s', 10);
  const fill = S.ease('13.12s', 20);
  const drain = S.ease('15.20s', 70);
  const RX = 140, RW = 1000, RY = 690;
  const a = lerp(0, 0, drain), b = lerp(1, 0.004, drain) * fill;
  const slips = S.on('21.76s') ? Math.round(5 * S.lin('21.76s', S.at('23.68s') - S.at('21.76s'), 6)) : 0;
  return (
    <>
      <H color={C.slate}>What the provers see</H>
      <In at="1.56s" d={-8} x={PX} y={PY} w={PW} h={54 + 28 + 7 * LH}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#14171d', border: `2px solid ${frame ? rgba(C.gold, 0.4 + 0.6 * frame) : C.slate}`, boxShadow: frame ? `0 0 ${24 * frame}px ${rgba(C.gold, 0.3)}` : '0 18px 44px rgba(0,0,0,0.5)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 48, borderBottom: `1px solid ${C.line}`, background: rgba(C.slate, 0.14), borderRadius: '16px 16px 0 0', display: 'flex', alignItems: 'center', paddingLeft: 22, ...txt(22, 700, C.slate)}}>trimmed from the generated Coma</div>
      </In>
      {COMA.map((t, i) => {
        const k = S.at('1.56s') + i * 5;
        if (!S.on(k)) return null;
        const lit = i === 1 && S.on('4.72s');
        const green = i === 3 && S.on('15.20s');
        const fr = (i === 0 || i === 6) && S.on('7.20s');
        return (
          <div key={i} style={{position: 'absolute', left: PX + 4, width: PW - 8, top: ly(i), height: LH, opacity: S.lin(k, 8), background: green ? rgba(C.green, 0.16 * S.lin('15.20s', 8)) : lit ? rgba(C.gold, 0.12 * S.lin('4.72s', 8)) : undefined, borderLeft: `5px solid ${green ? C.green : lit ? C.gold : 'transparent'}`}}>
            <div style={{position: 'absolute', left: 15, top: 4, ...txt(FS, 500, green ? C.green : fr ? C.gold : '#d5d9e2', true), whiteSpace: 'pre'}}>{t}</div>
          </div>
        );
      })}
      {/* the body-shaped hole, and any */}
      {ghost > 0 ? (
        <At x={slotX} y={ly(1) - 52 - 16 * (S.ease('9.28s', 14))} o={0.65 * ghost} tr={`scale(${1 + 0.15 * S.ease('9.28s', 14)})`} origin="left center">
          <div style={{padding: '2px 12px', borderRadius: 8, border: `2px dashed ${C.blue}`, background: rgba(C.blue, 0.12), ...txt(FS, 500, C.blue, true), whiteSpace: 'pre'}}>5 // I'm evil</div>
        </At>
      ) : null}
      {S.on('s1') && !S.on('9.28s') ? <div style={{position: 'absolute', left: slotX + 40, top: ly(1) - 12, width: 2, height: 14, background: rgba(C.blue, 0.5 * ghost)}} /> : null}
      {hole > 0 ? (
        <div style={{position: 'absolute', left: slotX - 4, top: ly(1) + 2, width: lerp(13 * CW + 26, 3 * CW + 22, S.ease('11.20s', 12)), height: LH - 4, borderRadius: 8, border: `2.5px dashed ${rgba(S.on('11.20s') ? C.teal : C.blue, 0.8)}`, opacity: hole}} />
      ) : null}
      {S.on('11.20s') ? <At x={slotX + 6} y={ly(1) + 4 - 50 * (1 - drop)} o={clamp01(drop * 2)}><div style={{...txt(FS, 800, C.teal, true)}}>any</div></At> : null}
      <In at="11.20s" x={1240} y={300} w={580} from="left">
        <div style={{...txt(34, 700, C.teal), whiteSpace: 'normal'}}><span style={{fontFamily: MONO}}>any</span>: may return anything</div>
      </In>
      <In at="15.20s" x={1240} y={400} w={580} from="left">
        <div style={{...txt(34, 700, C.green), whiteSpace: 'normal'}}>as long as the result meets the ensures</div>
      </In>
      {/* the value ruler: every u32, then only 10 */}
      {S.on('13.12s') ? (
        <At x={0} y={0} o={S.lin('13.12s', 8) * (1 - 0.5 * S.lin('s3', 12))}>
          <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: 6, borderRadius: 3, background: C.line}} />
          <div style={{position: 'absolute', left: RX + a * RW, top: RY - 14, width: Math.max(0, (b - a) * RW), height: 34, borderRadius: 8, background: rgba(C.teal, 0.7)}} />
          {Array.from({length: 41}, (_, i) => <div key={i} style={{position: 'absolute', left: RX + (i / 40) * RW - 1, top: RY - 8 + (i % 10 ? 4 : 0), width: 2, height: i % 10 ? 14 : 22, background: rgba(C.dim, 0.6)}} />)}
          <div style={{position: 'absolute', left: RX - 8, top: RY + 26, ...txt(26, 600, C.dim, true)}}>0</div>
          <div style={{position: 'absolute', left: RX + RW - 230, top: RY + 26, ...txt(26, 600, C.dim, true)}}>4,294,967,295</div>
          <div style={{position: 'absolute', left: RX + RW / 2 - 100, top: RY + 26, ...txt(26, 700, C.teal), opacity: 1 - drain}}>every <span style={{fontFamily: MONO}}>u32</span></div>
          {S.on('17.92s') ? (
            <>
              <div style={{position: 'absolute', left: RX - 2, top: RY - 30, width: 6, height: 56, borderRadius: 3, background: C.gold, boxShadow: `0 0 14px ${C.gold}`}} />
              <div style={{position: 'absolute', left: RX + 16, top: RY - 70, ...txt(30, 800, C.gold, true), opacity: S.lin('17.92s', 8)}}>10 <span style={{fontFamily: 'inherit', fontWeight: 600, fontSize: 26}}>· only this one</span></div>
            </>
          ) : null}
        </At>
      ) : null}
      {/* s3: a row of booths, one per module; lie's plot is empty */}
      {S.on('20.00s') ? (
        <div style={{position: 'absolute', left: 260, top: 784, width: 200, height: 164, borderRadius: 14, border: `3px dashed ${rgba(C.slate, 0.7)}`, opacity: S.lin('20.00s', 10)}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 62, textAlign: 'center', ...txt(26, 700, C.slate, true)}}>M_lie</div>
        </div>
      ) : null}
      <In at="26.08s" x={190} y={958} from="fade"><Tg c={C.red}>M_lie · never generated</Tg></In>
      <Booth x={760} y={786} s={0.8} o={S.lin('21.76s', 10)} tray={slips} name="M_victim_of_lie" />
      <In at="21.76s" x={1080} y={810} w={700} from="left">
        <div style={{...txt(32, 700, C.text), whiteSpace: 'normal'}}>every checked function: <span style={{color: C.slate}}>its own module, full of goals</span></div>
      </In>
      <In at="26.08s" x={1080} y={910} w={700} from="left">
        <div style={{...txt(32, 700, C.orange), whiteSpace: 'normal'}}>a trusted function: none</div>
      </In>
      <Illus x={1680} y={950} at="13.12s" />
    </>
  );
};
