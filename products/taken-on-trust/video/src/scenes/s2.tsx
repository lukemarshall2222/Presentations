// Scenes for section 2: Where it can go (S2-1, S2-2, S2-3)
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, MONO, rgba, useS, In, H} from '../kit';
import {CodeCard, paintRust} from '../creusot';
import {Fx, Illus} from '../fx';
import {txt, lerp, clamp01, At, Tg, Booth, Slip, Statement, Lane, Barrier, Seal, Tick, NoEntry} from '../motifs';

// ---------------------------------------------------------------- S2-1 · Functions, and whole modules
const Pennant: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => p <= 0 ? null : (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: clamp01(p * 2)}} width={60} height={70}>
    <line x1={4} y1={66} x2={4} y2={4} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
    <polygon points={`6,6 ${6 + 46 * p},18 6,30`} fill={C.orange} />
  </svg>
);

export const F05: React.FC = () => {
  const S = useS();
  const wall = S.ease('4.24s', 24);
  const flag = S.ease('4.24s', 26, 6);
  const tint = S.lin('5.44s', 14);
  const pull = S.ease('14.88s', 30);
  const z = lerp(1, 0.5, pull);
  const grow = S.ease('19.12s', 18);
  // compound rect and file rect (world coordinates)
  const cr = {x: 480, y: 300, w: 980, h: 400}, fr = {x: -160, y: 40, w: 2240, h: 1150};
  const wr = {x: lerp(cr.x, fr.x + 30, grow), y: lerp(cr.y, fr.y + 30, grow), w: lerp(cr.w, fr.w - 60, grow), h: lerp(cr.h, fr.h - 60, grow)};
  const per = 2 * (cr.w + cr.h);
  const flash = S.on('16.20s') ? Math.abs(Math.sin((S.f - S.at('16.20s')) / 5)) * (1 - S.lin('16.20s', 40, 30)) : 0;
  return (
    <>
      <H color={C.orange}>Functions, and whole modules</H>
      {/* phase 1: a function and a method each get a pennant */}
      <CodeCard x={200} y={330} w={620} s={30} out="s1" gut lines={[{t: 'fn parse(s: &str) -> u32 { … }', m: 't'}]} />
      <Pennant x={760} y={262} p={S.ease('1.44s', 12) * (1 - S.lin('s1', 8))} />
      <CodeCard x={960} y={330} w={720} s={30} out="s1" d={4} gut lines={[{t: 'impl Parser {', m: ''}, {t: '    fn next(&mut self) -> u32 { … }', m: 't'}, {t: '}', m: ''}]} />
      <Pennant x={1690} y={340} p={S.ease('2.00s', 12) * (1 - S.lin('s1', 8))} />
      {!S.on('s1', 8) ? <Illus x={200} y={560} t="for example" /> : null}
      {/* phase 2: the embassy compound, then the whole file */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 0, top: 215, width: 1920, height: 800, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: -215, width: 1920, height: 1080, transform: `scale(${z})`, transformOrigin: '960px 620px'}}>
            {/* the file sheet, seen once the camera pulls back */}
            {pull > 0 ? (
              <div style={{position: 'absolute', left: fr.x, top: fr.y, width: fr.w, height: fr.h, opacity: pull, borderRadius: 30, background: '#14171d', border: `4px solid ${C.line}`}}>
                <div style={{position: 'absolute', left: 70, top: 56, ...txt(52, 700, C.dim, true)}}>lib.rs</div>
                {Array.from({length: 26}, (_, i) => {
                  const y = 130 + i * 44;
                  if ((y > cr.y - fr.y - 40 && y < cr.y - fr.y + cr.h + 20) || y > fr.h - 70) return null;
                  return <div key={i} style={{position: 'absolute', left: 60 + (i % 3) * 60, top: y, width: [900, 1400, 700, 1100, 1600, 500][i % 6], height: 20, borderRadius: 10, background: rgba(C.blue, 0.28)}} />;
                })}
              </div>
            ) : null}
            {/* the ground inside the wall */}
            <div style={{position: 'absolute', left: wr.x, top: wr.y, width: wr.w, height: wr.h, borderRadius: 26, background: rgba(C.orange, 0.13 * tint + 0.05 * grow)}} />
            <CodeCard x={530} y={335} w={900} s={30} at="s1" gut lines={[
              {t: '#[trusted]', m: 't'}, {t: 'mod foo {', m: 't'}, {t: '    pub fn my_unverified_code() -> u32 { 0 }', m: 't'},
              {t: '    pub mod another_module {', m: 't'}, {t: '        pub fn im_out_of_control() -> u32 { 5 }', m: 't'}, {t: '    }', m: 't'}, {t: '}', m: 't'},
            ]} hl={[{at: '7.44s', a: 4, b: 6, c: C.orange, until: '10.28s'}, {at: '16.20s', a: 1, b: 1, c: C.gold}]} />
            {flash > 0 ? <div style={{position: 'absolute', left: 532, top: 351, width: 896, height: 44, borderRadius: 6, background: rgba(C.gold, 0.35 * flash)}} /> : null}
            {/* the inner building: another_module */}
            {S.on('7.44s') ? <div style={{position: 'absolute', left: 560, top: 474, width: 850, height: 140, borderRadius: 10, border: `3px solid ${rgba(C.orange, 0.8)}`, opacity: S.lin('7.44s', 10), boxShadow: `inset 0 0 0 4px ${rgba(C.orange, 0.15)}`}}>
              </div> : null}
            {S.on('7.44s') ? <div style={{position: 'absolute', left: 560, top: 722, ...txt(28, 700, C.orange), opacity: S.lin('7.44s', 10) * (1 - pull)}}>nested modules: trusted too</div> : null}
            {/* the wall */}
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
              <rect x={wr.x} y={wr.y} width={wr.w} height={wr.h} rx={26} fill="none" stroke="#8b8f99" strokeWidth={16} strokeDasharray={grow > 0 ? undefined : `${per * wall} ${per}`} />
              <rect x={wr.x} y={wr.y} width={wr.w} height={wr.h} rx={26} fill="none" stroke="#5d626c" strokeWidth={4} strokeDasharray="6 22" opacity={wall >= 1 ? 1 : 0} />
            </svg>
            {/* the gate flag, on the #[trusted] line */}
            {S.on('4.24s') ? (
              <svg style={{position: 'absolute', left: wr.x - 60, top: wr.y - 90 + (grow * 0), overflow: 'visible'}} width={80} height={200}>
                <line x1={20} y1={180} x2={20} y2={0} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
                <polygon points={`22,${lerp(150, 4, flag)} 92,${lerp(170, 24, flag)} 22,${lerp(190, 44, flag)}`} fill={C.orange} />
              </svg>
            ) : null}
            {/* the closure: a room inside a trusted function's building */}
            {S.on('10.28s') ? (
              <div style={{position: 'absolute', left: 1500, top: 330, width: 330, height: 300, opacity: S.lin('10.28s', 10) * (1 - pull)}}>
                <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `4px solid ${C.orange}`, background: rgba(C.orange, 0.12)}} />
                <div style={{position: 'absolute', left: 18, top: 12, ...txt(24, 700, C.orange)}}>a trusted function</div>
                <div style={{position: 'absolute', left: 60, top: 120, width: 210, height: 120, borderRadius: 10, border: `3px solid ${C.orange}`, background: rgba(C.orange, 0.22), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>|x| …</div>
                <div style={{position: 'absolute', left: 60, top: 248, ...txt(24, 700, C.orange)}}>its closure: trusted too</div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
      <Illus x={1600} y={960} at="4.24s" />
      <In at="16.20s" x={100} y={940} w={1440} from="fade"><div style={{...txt(36, 700, C.gold)}}>one line at the top of a module</div></In>
      <In at="19.12s" x={650} y={940} from="fade"><div style={{...txt(36, 700, C.orange)}}>· no checking for the whole file</div></In>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 · Logic functions: an axiom
const ENS = 'result >= 0 && result <= secs_to_nanos(u64::MAX@) + 999_999_999';
export const F06: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 240, FS = 24, LH = FS * 1.45, PADL = FS * 1.1;
  const lineY = (i: number) => CY + 2 + FS * 0.5 + i * LH;
  const colX = (c: number) => CX + 2 + PADL + c * FS * 0.6;
  // s1: proved once, then handed on as a fact
  const go = S.ease('23.20s', 18);
  const back = S.ease('24.56s', 14);
  const copies = S.ease('26.24s', 30);
  const pin = S.on('28.40s');
  const replay = S.on('s2');
  const greyB = S.lin('30.00s', 12);
  const copies2 = S.ease('31.28s', 28);
  const flowDim = 1 - S.lin('34.20s', 14);
  // the plate: lifts out of the panel, embossed (bevel-alpha) for about 2.5 s, then held plainly
  const lift = S.ease('34.20s', 18);
  const fxOn = S.on('34.20s') && !S.on('34.20s', 76);
  const emb = clamp01(Math.min(S.lin('34.20s', 18, 6), 1 - S.lin('34.20s', 14, 62)));
  const PLX = 300, PLY = 680, PLW = 1320, PLH = 108;
  const plY = lerp(lineY(5) - 20, PLY, lift), plX = lerp(CX + 60, PLX, lift);
  const cards = [1150, 1390, 1630];
  const orig = {x: 360, y: 900};
  const copyPos = (i: number, p: number, fromX: number, fromY: number) => ({x: lerp(fromX, cards[i] + 25, p), y: lerp(fromY, 850, p) - Math.sin(Math.PI * p) * 150});
  const lit1 = S.on('37.04s'), lit2 = S.on('38.96s');
  const plateText = (c: string) => (
    <span style={{...txt(30, 700, c, true), whiteSpace: 'pre'}}>
      <span style={{background: lit1 && c !== 'transparent' ? rgba(C.gold, 0.3 * S.lin('37.04s', 8)) : undefined, borderRadius: 4}}>result &gt;= 0</span>
      {' && result <= '}
      <span style={{background: lit2 && c !== 'transparent' ? rgba(C.gold, 0.3 * S.lin('38.96s', 8)) : undefined, borderRadius: 4}}>secs_to_nanos(u64::MAX@) + 999_999_999</span>
    </span>
  );
  return (
    <>
      <H color={C.violet}>Logic functions: an axiom</H>
      <CodeCard x={CX} y={CY} w={1220} s={FS} gut lines={[
        {t: 'impl View for Duration {'}, {t: '    type ViewTy = Int;'}, {t: ''}, {t: '    #[trusted]', m: 't'}, {t: '    #[logic(opaque)]', m: 'k'},
        {t: `    #[ensures(${ENS})]`, m: 'k', dim: '34.20s'}, {t: '    fn view(self) -> Self::ViewTy {', m: 'k'}, {t: '        dead', m: 'k'}, {t: '    }', m: 'k'}, {t: '}'},
      ]} hl={[{at: '9.52s', a: 7, b: 7, until: '13.92s'}, {at: '13.92s', a: 2, b: 2, until: '16.24s'}, {at: '16.24s', a: 8, b: 8, until: 's1'}]}
        marks={[{at: '13.92s', line: 2, a: 18, b: 21, c: C.gold, out: '16.24s'}]} />
      <In at="7.84s" x={1360} y={250} from="left"><Tg c={C.slate} mono>creusot-std</Tg></In>
      <In at="12.00s" x={1360} y={330} w={460} from="left"><div style={{...txt(30, 700, C.text), whiteSpace: 'normal'}}><span style={{fontFamily: MONO, color: C.violet}}>view</span>: a duration, in nanoseconds</div></In>
      <In at="13.92s" x={1360} y={420} w={460} from="left"><div style={{...txt(30, 700, C.gold), whiteSpace: 'normal'}}><span style={{fontFamily: MONO}}>Int</span>: a mathematical integer</div></In>
      {S.on('16.24s') ? (
        <>
          <div style={{position: 'absolute', left: colX(8) - 6, top: lineY(7) + 2, width: 4 * FS * 0.6 + 12, height: LH - 4, borderRadius: 6, border: `2.5px dotted ${C.gold}`, opacity: S.lin('16.24s', 8)}} />
          <div style={{position: 'absolute', left: colX(13) + 10, top: lineY(7) + 2, ...txt(26, 700, C.gold), opacity: S.lin('16.24s', 8)}}>a placeholder</div>
        </>
      ) : null}
      {/* s1: the notarised original, proved once, then certified copies */}
      <div style={{position: 'absolute', inset: 0, opacity: flowDim}}>
        <Booth x={760} y={700} s={0.85} o={S.lin('s1', 10)} grey={greyB} tray={S.on('23.20s', 18) && !S.on('24.56s') ? 1 : 0} />
        {S.on('s1') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.lin('s1', 10)}} width={1920} height={1080}>
          <path d="M520,620 C560,700 600,820 660,840" fill="none" stroke={replay ? C.dim : C.slate} strokeWidth={4} strokeDasharray={replay && S.on('30.00s') ? '10 10' : undefined} />
        </svg> : null}
        {S.on('23.20s') && !S.on('24.56s') ? <Slip x={lerp(520, 680, go)} y={lerp(600, 842, go)} t="view ensures" s={22} o={1 - clamp01((go - 0.9) * 10)} /> : null}
        {S.on('24.56s') && !replay ? <Slip x={lerp(600, orig.x - 140, back)} y={lerp(860, orig.y, back)} t="view ensures" s={22} mark="ok" mp={S.ease('24.56s', 10, 4)} o={1 - S.lin('s2', 8)} /> : null}
        {/* the proof cards */}
        {cards.map((x, i) => (
          <In key={i} at="25.68s" d={i * 3} x={x} y={720} w={210} h={240} from="pop">
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(C.blue, 0.1), border: `2.5px solid ${rgba(C.blue, 0.7)}`}} />
            <div style={{position: 'absolute', left: 16, top: 12, ...txt(24, 800, C.blue)}}>a proof</div>
            <div style={{position: 'absolute', left: 16, top: 46, ...txt(22, 600, C.dim, true)}}>uses view</div>
          </In>
        ))}
        {S.on('25.68s') ? [0, 1, 2].map(i => {
          const p = replay ? 0 : copies;
          if (replay) return null;
          const q = copyPos(i, p, orig.x - 60, orig.y - 20);
          return <CertCopy key={i} x={q.x} y={q.y} o={S.lin('25.68s', 8)} pin={pin} ribbon={C.gold} />;
        }) : null}
        {S.on('31.28s') ? [0, 1, 2].map(i => {
          const q = copyPos(i, copies2, 420, 620);
          return <CertCopy key={'r' + i} x={q.x} y={q.y} o={S.lin('31.28s', 8)} pin={copies2 >= 1} ribbon={C.orange} />;
        }) : null}
        <In at="25.68s" x={1150} y={975} from="fade"><Illus x={0} y={0} /></In>
        {S.on('s2') && !S.on('34.20s') ? <In at="30.00s" x={560} y={940} from="fade"><div style={{...txt(30, 700, C.dim)}}>no proof · the fact is still handed on</div></In> : null}
      </div>
      {/* the axiom: raised as an embossed plate */}
      {S.on('34.20s') ? (
        <>
          <div style={{position: 'absolute', left: plX - 30, top: plY - 30, width: PLW + 60, height: PLH + 60, transform: `scale(${lerp(0.9, 1, lift)})`, transformOrigin: 'left center', opacity: S.lin('34.20s', 6)}}>
            {fxOn ? (
              <>
                <Fx x={0} y={0} w={PLW + 60} h={PLH + 60} effects={[bevelAlpha({edgeThickness: 16 * emb, lightIntensity: 0.75 * emb, lightAngle: -60, lightColor: '#fff6e0'})]}>
                  <div style={{position: 'absolute', left: 30, top: 30, width: PLW, height: PLH, borderRadius: 18, background: '#4b3f78'}} />
                </Fx>
                <Fx x={0} y={0} w={PLW + 60} h={PLH + 60} effects={[bevelAlpha({edgeThickness: 3 * emb, lightIntensity: 0.8 * emb, lightAngle: -60, lightColor: '#ffffff'})]}>
                  <div style={{position: 'absolute', left: 30, top: 30, width: PLW, height: PLH, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{plateText('#e9e2ff')}</div>
                </Fx>
              </>
            ) : (
              <div style={{position: 'absolute', left: 30, top: 30, width: PLW, height: PLH, borderRadius: 18, background: '#4b3f78', boxShadow: 'inset 3px 3px 0 rgba(255,246,224,0.35), inset -3px -3px 0 rgba(0,0,0,0.45), 0 16px 40px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{plateText('#e9e2ff')}</div>
            )}
          </div>
          <In at="34.20s" d={12} x={PLX} y={PLY + PLH + 30} w={PLW} from="fade"><div style={{textAlign: 'center', ...txt(36, 800, C.violet)}}>axiom: <span style={{color: C.text, fontWeight: 600}}>a fact no one proved</span></div></In>
        </>
      ) : null}
      {lit1 ? <In at="37.04s" x={PLX} y={PLY - 56} from="fade"><div style={{...txt(28, 700, C.gold)}}>never negative</div></In> : null}
      {lit2 ? <In at="38.96s" x={PLX + 640} y={PLY - 56} from="fade"><div style={{...txt(28, 700, C.gold)}}>never longer than the longest Duration</div></In> : null}
    </>
  );
};

const CertCopy: React.FC<{x: number; y: number; o: number; pin: boolean; ribbon: string}> = ({x, y, o, pin, ribbon}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 160, height: 74, opacity: o}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#2c2740', border: `2.5px solid ${C.violet}`, display: 'flex', alignItems: 'center', paddingLeft: 12, ...txt(22, 700, C.violet, true)}}>ensures</div>
    <svg style={{position: 'absolute', right: 8, top: 14, overflow: 'visible'}} width={40} height={50}>
      <circle cx={20} cy={18} r={14} fill={ribbon} />
      <polygon points="10,26 4,48 14,42 20,50 20,28" fill={ribbon} />
      <polygon points="30,26 36,48 26,42 20,50 20,28" fill={ribbon} />
    </svg>
    {pin ? <div style={{position: 'absolute', left: 70, top: -10, width: 20, height: 20, borderRadius: 10, background: C.red, border: '2px solid #fff'}} /> : null}
  </div>
);

// ---------------------------------------------------------------- S2-3 · One assertion
export const F07: React.FC = () => {
  const S = useS();
  const RY = 560;
  const up = S.ease('s2', 26);
  const car = S.ease('5.60s', 22);
  const carGo = S.ease('8.64s', 30);
  const arm = S.sp('7.76s', 0, {damping: 14, stiffness: 120});
  const swap = S.ease('11.28s', 16);
  const CHIPS = ['x > 0', 'v@.len() == 3', 'false'];
  const slotX = 800, slotY = 446;
  const factX = [1080, 1340, 1600];
  const into = (i: number) => S.ease('19.36s', 14, i * 12);
  const outOf = (i: number) => S.ease('21.48s', 18, i * 14);
  const drawer = S.ease('28.24s', 20);
  return (
    <>
      <H color={C.violet}>One assertion</H>
      {/* the road with its checkpoint, then the lectern */}
      <At x={0} y={-260 * up} o={1 - 0.35 * up} tr={`scale(${lerp(1, 0.62, up)})`} origin={`960px ${RY}px`}>
        <Lane x0={100} x1={1820} y={RY} h={110} />
        {S.on('2.56s') && !S.on('11.28s', 16) ? (
          <>
            <Booth x={740} y={RY - 280} s={0.85} o={S.lin('2.56s', 10) * (1 - swap)} win={S.on('7.76s') ? <Tick x={44} y={10} s={60} p={S.ease('7.76s', 12)} /> : null} />
            <Barrier x={960} y={RY} h={110} open={S.on('7.76s') ? arm : 0} o={S.lin('5.60s', 8) * (1 - swap)} />
            <At x={1010} y={RY - 210} o={S.lin('2.56s', 10) * (1 - swap)}><div style={{padding: '6px 14px', borderRadius: 8, background: '#14171d', border: `2.5px solid ${C.teal}`, ...txt(28, 800, C.teal, true)}}>proof_assert!</div></At>
          </>
        ) : null}
        {/* a token on the road: stops at the arm, then passes */}
        {S.on('5.60s') ? <div style={{position: 'absolute', left: lerp(lerp(160, 860, car), 1700, S.on('8.64s') ? carGo : 0), top: RY - 22, width: 44, height: 44, borderRadius: 22, background: rgba(C.blue, 0.3), border: `3px solid ${C.blue}`, opacity: S.on('s1') ? 1 - S.lin('s1', 8) : 1}} /> : null}
        {/* the fact marker past the checkpoint */}
        {S.on('8.64s') ? (
          <At x={1300} y={RY - 120} o={S.lin('8.64s', 8)} tr={`translateY(${(1 - S.sp('8.64s')) * -40}px)`}>
            <svg width={40} height={130} style={{overflow: 'visible'}}><line x1={6} y1={0} x2={6} y2={120} stroke={C.violet} strokeWidth={5} /><polygon points="8,2 40,16 8,30" fill={C.violet} /></svg>
            {S.on('9.84s') ? <div style={{position: 'absolute', left: 50, top: -6, ...txt(30, 800, C.violet), opacity: S.lin('9.84s', 8), boxShadow: S.on('12.80s') && !S.on('s2') ? `0 0 ${20 * Math.sin(Math.PI * S.lin('12.80s', 20))}px ${C.violet}` : undefined}}>a fact</div> : null}
          </At>
        ) : null}
        {/* s1: the empty spot where the booth stood */}
        {S.on('13.52s') ? <div style={{position: 'absolute', left: 740, top: RY - 280, width: 204, height: 178, borderRadius: 12, border: `3px dashed ${rgba(C.slate, 0.8)}`, opacity: S.lin('13.52s', 10)}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 64, textAlign: 'center', ...txt(26, 700, C.slate)}}>nobody checks</div>
        </div> : null}
      </At>
      {/* the lectern and its sworn declaration: below the road, then centre stage */}
      {S.on('11.28s') ? (
        <At x={lerp(780, 760, up)} y={lerp(RY + 70, 380, up)} o={swap}>
          <div style={{position: 'absolute', left: 140, top: 118, width: 200, height: 0, borderTop: `120px solid #5a4636`, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', opacity: 1 - up}} />
          <Statement x={0} y={0} w={lerp(480, 560, up)} s={lerp(28, 32, up)} title="sworn declaration" seal={1} body={
            <div style={{...txt(lerp(30, 36, up), 700, C.text), whiteSpace: 'nowrap', marginTop: 4}}>
              {up < 1 ? 'the assertion holds' : (
                <span>
                  <span style={{display: 'inline-block', minWidth: 250, borderBottom: `3px dashed ${C.violet}`, ...txt(32, 700, C.violet, true), textAlign: 'center'}}>{S.on('19.36s') ? '\u00a0' : 'b'}</span> is true
                </span>
              )}
            </div>} />
        </At>
      ) : null}
      <Illus x={100} y={RY + 70} at="2.56s" />
      {/* s2: assume, and anything a caller likes */}
      <CodeCard x={100} y={420} w={560} s={30} at="s2" d={10} out="28.24s" gut lines={[
        {t: '#[ensures(b)]', m: 'k'}, {t: 'pub fn assume(b: bool) {', m: 'c'}, {t: '    #[trusted]', m: 't'}, {t: '    proof_assert! { b };', m: 'h'}, {t: '}', m: 'c'},
      ]} />
      <In at="17.20s" x={100} y={680} out="28.24s" from="fade"><Tg c={C.slate}>Creusot's test suite</Tg></In>
      {S.on('19.36s') ? CHIPS.map((t, i) => {
        // chip 0 rolls into the blank; 1 and 2 queue below it; from "promises" each leaves for the caller's road and the next rolls in
        const qx = 800 + i * 250, qy = 560;
        const inK = i === 0 ? S.at('19.36s') : S.at('21.48s') + (i - 1) * 16 + 8;
        const outK = S.at('21.48s') + i * 16;
        const a = S.ease(inK, 12), b = S.ease(outK, 16);
        const x = S.on(outK) ? lerp(slotX, factX[i], b) : lerp(qx, slotX, a);
        const y = S.on(outK) ? lerp(slotY, 770, b) : lerp(qy, slotY, a);
        return (
          <At key={i} x={x} y={y} o={S.lin('19.36s', 8, i * 8)}>
            <div style={{padding: '4px 14px', borderRadius: 999, background: rgba(C.violet, b >= 1 ? 0.22 : 0.12), border: `2.5px solid ${C.violet}`, ...txt(26, 700, C.violet, true)}}>{t}</div>
          </At>
        );
      }) : null}
      <In at="19.36s" x={1360} y={400} from="fade"><Illus x={0} y={0} t="for example" /></In>
      {S.on('21.48s') ? (
        <At x={0} y={0} o={S.lin('21.48s', 10)}>
          <Lane x0={760} x1={1820} y={860} h={90} />
          <div style={{position: 'absolute', left: 770, top: 916, ...txt(24, 700, C.dim)}}>a caller's road</div>
          {factX.map((x, i) => S.on('21.48s', i * 14 + 16) ? <svg key={i} style={{position: 'absolute', left: x + 20, top: 812, overflow: 'visible'}} width={10} height={48}><line x1={4} y1={0} x2={4} y2={48} stroke={C.violet} strokeWidth={4} /></svg> : null)}
          {S.on('24.36s') ? [0, 1, 2, 3, 4, 5].map(i => (
            <div key={i} style={{position: 'absolute', left: 840 + i * 170, top: 880, width: 26, height: 26, borderRadius: 13, background: rgba(C.violet, 0.6), opacity: S.lin('24.36s', 6, i * 2)}} />
          )) : null}
          {S.on('24.36s') ? <div style={{position: 'absolute', left: 1440, top: 916, ...txt(26, 800, C.violet), opacity: S.lin('24.36s', 10)}}>anything at all</div> : null}
        </At>
      ) : null}
      {/* the drawers */}
      {S.on('28.24s', -8) ? (
        <At x={100} y={720} o={S.lin('28.24s', 8, -8)}>
          {[{t: 'tests', c: C.green}, {t: 'real code', c: C.blue}].map((d, i) => (
            <div key={i} style={{position: 'absolute', left: 0, top: i * 130, width: 560, height: 116, borderRadius: 10, background: 'linear-gradient(180deg, #3a3f4a, #2c3039)', border: `3px solid ${C.line}`}}>
              <div style={{position: 'absolute', left: 230, top: 14, width: 100, height: 14, borderRadius: 7, background: '#8b919c'}} />
              <div style={{position: 'absolute', left: 24, top: 52, ...txt(32, 800, d.c, true)}}>{d.t}</div>
            </div>
          ))}
          {S.on('28.24s') ? <div style={{position: 'absolute', left: lerp(0, 330, drawer), top: lerp(-300, 40, drawer), opacity: 1 - clamp01((drawer - 0.85) * 7), transform: `scale(${lerp(1, 0.3, drawer)})`, transformOrigin: 'left top', padding: '8px 16px', borderRadius: 8, background: '#111318', border: `2px solid ${C.line}`, ...txt(28, 700, C.text, true)}}>assume</div> : null}
          {drawer >= 1 ? <div style={{position: 'absolute', left: 340, top: 52, ...txt(28, 700, C.text, true)}}>assume</div> : null}
          <NoEntry x={480} y={195} r={38} p={S.sp('29.52s')} />
        </At>
      ) : null}
    </>
  );
};
