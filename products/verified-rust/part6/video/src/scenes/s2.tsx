// Scenes for section 2: A shared reference that changes
import React from 'react';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Padlock, Mark} from '../verus';
import {Illus} from '../fx';
import {Tx, Msg, mono, txt, lerp, ip, clamp01, LIL, TEAL, BLUE} from '../motifs';

/** The padlocked window from S1-1, small (callback); crack 0..1 runs a crack across the padlock. */
const LockedWindow: React.FC<{x: number; y: number; crack?: number}> = ({x, y, crack = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 420, height: 230}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 190, height: 160, borderRadius: 14, background: '#3a404c', border: `3px solid ${C.slate}`}}>
      <div style={{position: 'absolute', left: 36, top: 30, width: 118, height: 100, borderRadius: 8, background: rgba(C.blue, 0.12), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(44, C.text, 700)}}>5</div>
      <div style={{position: 'absolute', left: 16, top: -4, ...mono(24, C.blue, 700), background: '#3a404c', padding: '0 6px'}}>&amp;x</div>
    </div>
    <Padlock x={150} y={110} s={56} c={C.gold} />
    {crack > 0 ? (
      <svg width={420} height={230} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <path d="M150,150 L170,160 L162,172 L184,180 L178,192 L206,200" fill="none" stroke={M.bad} strokeWidth={4} strokeDasharray="120" strokeDashoffset={120 * (1 - crack)} />
      </svg>
    ) : null}
    <div style={{position: 'absolute', left: 0, top: 182, width: 460, ...txt(24, 600, C.dim)}}>what's behind <span style={mono(24, C.blue, 700)}>&amp;</span> never changes</div>
  </div>
);

/** Animation S2-1: a cell with a hatch, written through r1; the padlock cracks; the contents slide out into a
    tray and a number plate stays. */
export const F05: React.FC = () => {
  const S = useS();
  const hatch = S.ease('12.0s', 14);
  const swap = S.ease('12.0s', 14, 10);
  const out = S.ease('27.1s', 22);
  const plate = S.ease('27.1s', 16, 14);
  const where = S.lin('30.2s', 10), what = S.lin('31.1s', 10);
  const BX = 960, BY = 420;
  return (
    <>
      <H color={C.blue}>A shared reference that changes</H>
      <CodeCard x={100} y={270} w={520} s={26} plain at="s1" title="plain Rust" lines={['let c = Cell::new(5);', 'let r1 = &c;', 'let r2 = &c;', 'r1.set(13);']}
        hl={[{at: '8.2s', a: 2, b: 2, until: '9.0s'}, {at: '9.0s', a: 3, b: 3, until: '12.0s'}, {at: '12.0s', a: 4, b: 4, until: 's2'}]} />
      <In at="15.0s" x={100} y={540} w={540}><Tx x={0} y={0} s={28} w={600} width={540}>interior mutability: changing a value through a shared reference, inside a cell</Tx></In>
      <LockedWindow x={100} y={720} crack={S.ease('21.9s', 16)} />
      {/* the cell with a hatch */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: 220, height: 160, opacity: S.lin('s1', 10)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `4px solid ${BLUE}`, background: rgba(BLUE, 0.12)}} />
          <div style={{position: 'absolute', left: 30, top: -10, width: 160, height: 14, borderRadius: 6, background: C.slate, transformOrigin: 'left center', transform: `rotate(${-110 * hatch * (1 - out)}deg)`}} />
          {out < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: 42, textAlign: 'center', ...mono(60, C.text, 700), opacity: 1 - out}}>{swap > 0.5 ? '13' : '5'}</div> : null}
          {plate > 0 ? <div style={{position: 'absolute', left: 40, top: 50, width: 140, textAlign: 'center', ...mono(34, '#22252c', 700), background: '#d9dde4', borderRadius: 8, opacity: plate, transform: `scale(${0.6 + 0.4 * plate})`, boxShadow: where ? `0 0 ${24 * where}px ${C.gold}` : undefined}}>id: #1</div> : null}
        </div>
      ) : null}
      {/* the contents, slid out into a dashed tray */}
      {S.on('27.1s') ? (
        <>
          <div style={{position: 'absolute', left: 1300, top: BY + 20, width: 160, height: 120, borderRadius: 12, border: `3px dashed ${C.dim}`, opacity: S.lin('27.1s', 10) * (1 - 0.6 * what)}} />
          <div style={{position: 'absolute', left: lerp(BX + 60, 1335, out), top: BY + 42, ...mono(60, C.text, 700), opacity: (out > 0 ? 1 : 0) * (1 - 0.6 * what)}}>13</div>
          <Tx x={1300} y={BY + 150} s={24} c={C.dim} o={S.lin('27.1s', 10) * (1 - 0.6 * what)}>contents</Tx>
          <Tx x={BX} y={BY + 190} s={28} w={700} c={C.gold} o={where}>where</Tx>
          <Tx x={1300} y={BY + 190} s={28} w={700} c={C.dim} o={what}>not what</Tx>
        </>
      ) : null}
      <Svg>
        <Arrow x1={760} y1={370} x2={BX - 10} y2={BY + 50} at="8.2s" color={BLUE} bend={-20} />
        <Arrow x1={760} y1={650} x2={BX - 10} y2={BY + 120} at="9.0s" color={BLUE} bend={20} />
      </Svg>
      <Tx x={700} y={330} s={30} mn w={700} c={BLUE} o={S.lin('8.2s', 8)}>r1</Tx>
      <Tx x={700} y={650} s={30} mn w={700} c={BLUE} o={S.lin('9.0s', 8)}>r2</Tx>
      <Tx x={1460} y={300} s={26} c={C.dim} o={S.lin('22.0s', 10)} width={360}>Both can't be true of the contents.</Tx>
      <In at="s3" x={700} y={850} w={1120} from="fade"><Tx x={0} y={0} s={26} c={C.dim} width={1120}>Rust's own <span style={mono(26, C.dim, 700)}>Cell</span> isn't supported inside <span style={mono(26, C.dim, 700)}>verus!</span>; <span style={mono(26, C.dim, 700)}>vstd</span> provides cells built for proofs.</Tx></In>
      <Illus x={1300} y={720} at="s1" />
    </>
  );
};

/** A cell as a plate (identity) with a tray (contents) to its right. numAt: where on the plate the number sits. */
const PCellPic: React.FC<{x: number; y: number; id: string; v: React.ReactNode; o?: number; dashed?: boolean; numLeft?: boolean; plateC?: string; trayC?: string; name?: string; vAlign?: 'center' | 'flex-start' | 'flex-end'; vc?: string}> = ({x, y, id, v, o = 1, dashed, numLeft = true, plateC = BLUE, trayC = C.dim, name, vAlign = 'center', vc = C.text}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 340, height: 150, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 170, height: 120, borderRadius: 14, border: `4px ${dashed ? 'dashed' : 'solid'} ${plateC}`, background: dashed ? 'transparent' : rgba(BLUE, 0.12)}}>
      <div style={{position: 'absolute', [numLeft ? 'left' : 'right']: 14, top: 36, ...mono(36, plateC === BLUE ? C.text : plateC, 700)}}>{id}</div>
    </div>
    <div style={{position: 'absolute', left: 190, top: 10, width: 130, height: 100, borderRadius: 12, border: `3px dashed ${trayC}`, display: 'flex', alignItems: 'center', justifyContent: vAlign, padding: '0 12px', boxSizing: 'border-box', ...mono(48, vc, 700)}}>{v}</div>
    {name ? <div style={{position: 'absolute', left: 0, top: 126, ...mono(28, plateC === BLUE ? C.text : plateC, 700)}}>{name}</div> : null}
  </div>
);

/** Animation S2-2: two cells overlaid as transparencies: plates differ while trays agree; then a cell and its
    earlier copy, plates agree while trays differ; a fork in the road. */
export const F06: React.FC = () => {
  const S = useS();
  const over = S.ease('6.6s', 22);
  const away = S.ease('s2', 18);
  const cp = S.ease('14.6s', 22);
  const fail = S.on('7.7s') && !S.on('s2');
  const flash = fail ? 0.5 + 0.5 * Math.sin((S.f - S.at('7.7s')) / 3) : 0;
  const road = S.ease('23.0s', 26);
  const turn = S.ease('31.1s', 30);
  const AX = 200, AY = 300;
  return (
    <>
      <H color={C.blue}>Same contents, different cells</H>
      {S.on('s1') ? <PCellPic x={AX} y={AY} id="#1" vAlign={S.on('14.6s') ? 'flex-start' : 'center'} v={S.on('11.9s') ? '13' : '5'} name="a" plateC={fail && flash > 0.5 ? M.bad : BLUE} /> : null}
      {S.on('s1') && away < 1 ? <PCellPic x={lerp(lerp(800, AX, over), 1600, away)} y={AY} id="#2" v="5" numLeft={false} o={lerp(1, 0.6, over) * (1 - away)} name="b" plateC={fail && flash > 0.5 ? M.bad : BLUE} /> : null}
      {S.on('14.6s') ? <PCellPic x={lerp(800, AX, cp)} y={AY} id="#1" v="5" vAlign="flex-end" vc={C.gold} dashed numLeft plateC={S.on('15.8s') ? M.ok : C.gold} name="" o={0.75} /> : null}
      {S.on('14.6s') ? <Tx x={lerp(800, AX, cp) + 0} y={AY - 44} s={26} mn w={700} c={S.on('15.8s') ? M.ok : C.gold}>a_before</Tx> : null}
      {/* assertions */}
      {S.on('6.6s') && !S.on('s2') ? <Tx x={800} y={AY + 10} s={30} mn w={700} o={S.lin('6.6s', 10)}>assert(a == b);</Tx> : null}
      <Msg x={800} y={AY + 70} at="7.7s" out="s2" t="assertion failed" />
      {S.on('7.7s') && !S.on('s2') ? <Tx x={800} y={AY + 140} s={26} c={C.dim}>same contents, different cells</Tx> : null}
      {S.on('15.8s') ? <><Tx x={800} y={AY + 10} s={30} mn w={700}>assert(a == a_before);</Tx><Mark x={1250} y={AY} kind="ok" at="15.8s" s={54} /></> : null}
      {S.on('16.6s') ? <Tx x={800} y={AY + 80} s={26} c={C.dim} o={S.lin('16.6s', 10)} width={900}>The cell didn't change; only what's inside did.</Tx> : null}
      {/* the fork in the road */}
      {S.on('23.0s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${120 * turn}px) rotate(${3 * turn}deg)`, transformOrigin: '960px 1000px'}}>
          <Svg>
            <path d="M960,1010 L960,900 Q960,840 700,720 M960,900 Q960,840 1220,720" fill="none" stroke={C.slate} strokeWidth={34} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - road)} opacity={0.6} />
            <path d="M960,1010 L960,900 Q960,840 700,720 M960,900 Q960,840 1220,720" fill="none" stroke={C.bg} strokeWidth={4} strokeDasharray="14 18" opacity={road} />
          </Svg>
          <In at="24.3s" x={300} y={620} w={420}><div style={{padding: '10px 18px', borderRadius: 10, background: rgba(LIL, 0.18), border: `3px solid ${LIL}`, ...txt(28, 700, C.text)}}>a rule about what it may hold</div></In>
          <In at="27.4s" x={1220} y={620} w={460}><div style={{padding: '10px 18px', borderRadius: 10, background: rgba(TEAL, 0.18), border: `3px solid ${TEAL}`, ...txt(28, 700, C.text)}}>a key that knows exactly what's inside</div></In>
        </div>
      ) : null}
      <Illus x={1600} y={960} at="23.0s" />
      <Illus x={1600} y={250} at="s1" />
    </>
  );
};
