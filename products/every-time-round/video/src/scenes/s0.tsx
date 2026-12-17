// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {SignalBox, WHILE, cg, txt, lerp, clamp01, Cap} from '../motifs';

/** The timetable sheet of S0-1 and S8-2: rows 0…n, pinned on the row for 4. ext opens the other rows,
    fill sweeps them lilac top to bottom, filled writes 4 and 10, dimOthers dims all but the row for 4. */
export const Timetable: React.FC<{x: number; y4: number; w: number; ext: number; fill?: number; n4?: number; v4?: number; dimOthers?: number; o?: number}> = ({x, y4, w, ext, fill = 0, n4 = 1, v4 = 1, dimOthers = 0, o = 1}) => {
  const RH = 54, HH = 54;
  const names = ['0', '1', '2', '3', '4', '5', '6', '…', 'n'];
  const vals = ['0', '1', '3', '6', '10', '15', '21', '…', 'n (n + 1) / 2'];
  const top = y4 - HH - 4 * RH * ext;
  const height = HH + RH + 8 * RH * ext;
  return (
    <div style={{position: 'absolute', left: x, top, width: w, height, opacity: o, borderRadius: 12, background: '#efe9dc', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
      {names.map((nm, i) => {
        const isFour = i === 4;
        const yy = HH + (i - 4) * RH + 4 * RH * ext;
        const sweep = clamp01(fill * 9 - i * 0.8);
        const show = isFour ? 1 : clamp01(ext * 1.4 - 0.2);
        const dm = isFour ? 1 : 1 - 0.7 * dimOthers;
        const vc = isFour ? '#2a2d35' : sweep > 0.5 ? '#3d2f7a' : '#9a927f';
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: yy, width: w, height: RH, display: 'flex', alignItems: 'center', borderBottom: '1.5px solid #c9c0ac', opacity: show * dm, background: isFour ? rgba(C.gold, 0.28) : rgba(C.violet, 0.4 * sweep)}}>
            <div style={{width: '34%', padding: '0 22px', boxSizing: 'border-box', ...txt(30, 700, isFour ? '#2a2d35' : '#6d6658', true), opacity: isFour ? n4 : 1}}>{nm}</div>
            <div style={{width: '66%', height: '100%', padding: '0 22px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', borderLeft: '2px solid #b9b09c', ...txt(30, 700, vc, true)}}>
              <span style={{opacity: isFour ? v4 : sweep}}>{vals[i]}</span>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: HH, display: 'flex', alignItems: 'center', borderBottom: '3px solid #2a2d35', background: '#e2dac8'}}>
        <div style={{width: '34%', padding: '0 22px', boxSizing: 'border-box', ...txt(28, 800, '#2a2d35', true)}}>n</div>
        <div style={{width: '66%', padding: '0 22px', boxSizing: 'border-box', ...txt(28, 800, '#2a2d35', true), borderLeft: '2px solid #b9b09c', height: '100%', display: 'flex', alignItems: 'center'}}>sum_up_to(n)</div>
      </div>
    </div>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 250, CS = 28;
  const g = cg(CX, CY, CS);
  const push = S.ease('23.20s', 30);
  const right = 1 - push; // the test side dims away as the camera pushes back to the code
  const slot = S.on('26.88s') ? S.ease('26.88s', 12) : 0;
  const bright = S.on('29.60s') ? Math.sin(Math.PI * clamp01(S.lin('29.60s', 16))) : 0;
  const brk = S.on('4.00s') ? S.ease('4.00s', 14) : 0;
  const by0 = g.line(4) + g.lh * slot, by1 = g.line(8) + g.lh * slot;
  const terms = ['1', '2', '3', '4'];
  const termAt = ['8.64s', '9.28s', '9.96s', '10.64s'];
  const ext = S.on('14.72s') ? S.ease('14.72s', 22) : 0;
  const fill = S.on('17.76s') ? S.lin('17.76s', 30) : 0;
  return (
    <>
      <H color={C.blue} at="0.60s">A loop, and a test</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${CX}px ${CY}px`, transform: `translate(${push * 260}px, ${push * -10}px) scale(${lerp(1, 1.32, push)})`}}>
        <CodeCard x={CX} y={CY} w={740} s={CS} gut at="0.60s" lines={[
          {t: WHILE[0], m: 'c'}, {t: WHILE[1], m: 'c'}, {t: WHILE[2], m: 'c'}, {t: '', at: '26.88s'},
          {t: WHILE[3], m: 'c'}, {t: WHILE[4], m: 'c'}, {t: WHILE[5], m: 'c'}, {t: WHILE[6], m: 'c'}, {t: WHILE[7], m: 'c'}, {t: WHILE[8], m: 'c'},
        ]} hl={[{at: '23.20s', a: 5, b: 5, c: C.gold}]} />
        <Svg>
          {brk > 0 ? <path d={`M${CX - 10},${by0 + 4} h-14 V${lerp(by0 + 4, by1 - 4, brk)} ${brk > 0.98 ? 'h14' : ''}`} fill="none" stroke={C.blue} strokeWidth={4} strokeLinecap="round" /> : null}
        </Svg>
        {slot > 0 ? (
          <div style={{position: 'absolute', left: g.col(4), top: g.line(4) + 4, width: 300 * slot, height: g.lh - 8, borderRadius: 8, border: `3px dashed ${rgba(C.teal, 0.7 + 0.3 * bright)}`, background: rgba(C.teal, 0.06 + 0.25 * bright), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: bright > 0 ? `0 0 ${30 * bright}px ${rgba(C.teal, 0.8)}` : undefined}}>
            <span style={{...txt(30, 800, C.teal, true), opacity: slot}}>?</span>
          </div>
        ) : null}
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: right}}>
        <CodeCard x={CX} y={690} w={740} s={26} gut at="5.48s" lines={[
          {t: '#[test]', m: 'c'}, {t: 'pub fn test_sum_up_to() {', m: 'c'}, {t: '    // 1 + 2 + 3 + 4 = 10', m: 'c'}, {t: '    assert_eq!(sum_up_to(4), 10);', m: 'c'}, {t: '}', m: 'c'},
        ]} />
        {S.on('12.24s') ? <In at="12.24s" x={860} y={760} from="pop"><div style={{width: 64, height: 64, borderRadius: 99, border: `4px solid ${C.green}`, background: rgba(C.green, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 800, C.green)}}>✓</div></In> : null}
        {S.on('5.48s') ? (
          <div style={{opacity: S.lin('5.48s', 12)}}>
            <Timetable x={1000} y4={600} w={660} ext={ext} fill={fill} n4={S.on('6.96s') ? S.lin('6.96s', 8) : 0} v4={S.on('11.36s') ? S.lin('11.36s', 8) : 0} />
          </div>
        ) : null}
        {S.on('5.48s') ? <Illus x={1700} y={S.on('14.72s') ? lerp(560, 340, ext) : 560} at="5.48s" /> : null}
        {/* the sum, term by term */}
        {S.on('8.64s') && !S.on('14.72s', 10) ? (
          <div style={{position: 'absolute', left: 1000, top: 690, ...txt(40, 700, C.text, true), opacity: 1 - (S.on('14.72s') ? S.lin('14.72s', 10) : 0)}}>
            {terms.map((t, i) => S.on(termAt[i]) ? <span key={i} style={{opacity: S.lin(termAt[i], 6)}}>{i ? ' + ' : ''}{t}</span> : null)}
            {S.on('11.36s') ? <span style={{color: C.gold, opacity: S.lin('11.36s', 8)}}> = 10</span> : null}
          </div>
        ) : null}
        {/* the contract clips to the sheet's head */}
        <In at="15.68s" x={1000} y={240} w={660} from="down">
          <div style={{borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.16), padding: '10px 22px', ...txt(32, 700, C.violet)}}>
            for every <span style={{fontFamily: MONO}}>n</span>: <span style={{fontFamily: MONO}}>1 + 2 + … + n</span>
          </div>
        </In>
        <SignalBox x={1710} y={460} s={0.62} lamps={['off']} at="20.24s" />
      </div>
    </>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const lift = S.ease('s1', 22);
  const ty = lerp(380, 200, lift);
  const draw = S.on('s1') ? S.ease('s1', 26, 6) : 0;
  const LX = 160, LW = 1600, LY = 640;
  const st = [{t: 'the contract', at: '3.40s'}, {t: 'overflow', at: '5.20s'}, {t: 'the invariant', at: '6.76s'}, {t: 'reading the goals', at: '8.88s'}, {t: 'a for loop', at: '12.40s', code: true}];
  return (
    <>
      <In at="1.28s" x={0} y={ty} w={1920} from="pop">
        <div style={{textAlign: 'center', ...txt(130, 800, C.text), letterSpacing: -1}}>Every Time Round</div>
      </In>
      <In at="1.84s" x={0} y={ty + 170} w={1920} from="fade">
        <div style={{textAlign: 'center', ...txt(48, 500, C.dim)}}>Proving a loop with Creusot</div>
      </In>
      <Svg>
        {draw > 0 ? <line x1={LX} y1={LY} x2={LX + LW * draw} y2={LY} stroke={C.slate} strokeWidth={10} strokeLinecap="round" /> : null}
        {st.map((s, i) => {
          const x = LX + 80 + i * ((LW - 160) / 4);
          if (draw < (x - LX) / LW) return null;
          const lit = i === 0 && S.on(s.at);
          return <circle key={i} cx={x} cy={LY} r={20} fill={lit ? C.gold : C.bg} stroke={lit ? C.gold : C.text} strokeWidth={6} />;
        })}
      </Svg>
      {st.map((s, i) => {
        const x = LX + 80 + i * ((LW - 160) / 4);
        return (
          <In key={i} at={s.at} x={x - 180} y={LY + (i % 2 ? -110 : 44)} w={360} from={i % 2 ? 'down' : 'up'}>
            <div style={{textAlign: 'center', ...txt(36, 700, i === 0 ? C.gold : C.text)}}>
              {s.code ? <>a <span style={{fontFamily: MONO}}>for</span> loop</> : s.t}
            </div>
          </In>
        );
      })}
      {S.on('s1') ? <Illus x={LX} y={LY + 150} at="s1" d={10} /> : null}
    </>
  );
};
