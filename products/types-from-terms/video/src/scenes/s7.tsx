// Scenes for section 7: Implication and for-all
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Pan, Wire, Bag, Lamp, PropCard, Dict, DRow, Goal, Parch, Rule, ruleGeo, lerp, txt, useFade, CW, tw, clamp01} from '../motifs';
import {DICT4, DICT5} from './s6';

// ---------------------------------------------------------------- F25: implication is the arrow
const Strike: React.FC<{k: number; over?: string; children: React.ReactNode}> = ({k, over, children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    {children}
    {k > 0 ? <span style={{position: 'absolute', left: -4, top: '55%', width: `calc(${k * 100}% + 8px)`, height: 4, background: C.red, borderRadius: 2}} /> : null}
    {over && k > 0 ? <span style={{position: 'absolute', left: 0, top: -30, opacity: k, whiteSpace: 'nowrap', ...txt(28, 700, C.lilac)}}>{over}</span> : null}
  </span>
);
export const F25: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const fold = S.on('arrow') ? S.ease('arrow', 18) : 0;
  const morph = S.on('20.32s') ? S.lin('20.32s', 12) : 0;
  const st = S.on('9.04s') ? S.ease('9.04s', 12) : 0;
  const LY = [300, 410, 530, 650, 770];
  const y5 = lerp(LY[4], 470, fold);
  const margin = (i: number, k: string) => S.on(k) ? <div style={{position: 'absolute', left: 150, top: LY[i] + 10, opacity: S.lin(k, 10) * (1 - fold), ...txt(24, 700, rgba(C.parch, 0.7))}}>amended</div> : null;
  const line = (i: number, k: string, node: React.ReactNode) => S.on(k) ? (
    <div style={{position: 'absolute', left: 330, top: LY[i] + (1 - S.ease(k, 12)) * 16, opacity: S.lin(k, 10) * (1 - fold), ...txt(40, 600, C.parch)}}>{node}</div>
  ) : null;
  // the function box: bags in and out
  const BX = 1380, BY = 470;
  const run = (k: string) => S.on(k) ? S.ease(k, 30) : 0;
  const r1 = run('12.64s'), r2 = run('23.6s');
  const bagPair = (r: number, key: string) => r > 0 && r < 1 ? <React.Fragment key={key}>
    <Bag x={lerp(BX - 200, BX + 60, Math.min(1, r * 2))} y={BY + 20} w={80} s={26} tag="A" tagMono o={r < 0.5 ? 1 : 0} />
    <Bag x={lerp(BX + 160, BX + 380, Math.max(0, r * 2 - 1))} y={BY + 20} w={80} s={26} tag="B" tagMono o={r >= 0.5 ? 1 : 0} />
  </React.Fragment> : null;
  return (
    <>
      <H color={C.parch}>Implication is the arrow</H>
      <Parch x={120} y={250} w={1160} h={lerp(700, 330, fold)} o={fade('2.56s')} />
      {S.on('2.56s') ? <div style={{position: 'absolute', left: 330, top: LY[0], opacity: S.lin('2.56s', 10), display: 'flex', alignItems: 'baseline', gap: 18}}>
        <div style={{position: 'relative', width: 5 * CW * 44, height: 58}}>
          <Tx x={0} y={0} t="A ⇒ B" s={44} c={C.parch} o={1 - morph} />
          <Tx x={0} y={0} t="A → B" s={44} c={C.lilac} o={morph} />
        </div>
        <span style={{...txt(40, 600, C.parch)}}>is true</span>
      </div> : null}
      {margin(1, '5.68s')}{margin(2, '9.04s')}{margin(3, '12.16s')}{margin(4, '17.36s')}
      {line(1, '5.68s', <>if A is true, B is true</>)}
      {line(2, '9.04s', <>if A is <Strike k={st} over="inhabited">true</Strike>, B is <Strike k={st} over="inhabited">true</Strike></>)}
      {line(3, '12.16s', <>a function from proofs of A to proofs of B</>)}
      {S.on('17.36s') ? <div style={{position: 'absolute', left: 330, top: y5, opacity: S.lin('17.36s', 10), display: 'flex', alignItems: 'baseline', gap: 18}}>
        <div style={{position: 'relative', width: 5 * CW * 44, height: 58}}><Tx x={0} y={0} t="A → B" s={44} c={C.lilac} /></div>
        <span style={{...txt(40, 600, C.lilac)}}>is inhabited</span>
      </div> : null}
      <Cap x={330} y={385} at="arrow" d={10} s={32} c={C.dim} it>is coded as</Cap>
      {/* the function box */}
      {S.on('12.64s') ? <>
        <Pan x={BX} y={BY} w={200} h={130} c={C.blue} fill={rgba(C.blue, 0.1)} o={S.lin('12.64s', 10)} />
        <div style={{position: 'absolute', left: BX, top: BY + 44, width: 200, textAlign: 'center', opacity: S.lin('12.64s', 10), ...txt(30, 700, C.blue)}}>function</div>
      </> : null}
      {bagPair(r1, 'a')}{bagPair(r2, 'b')}
      <Cap x={1320} y={660} at="23.6s" s={32} c={C.text} w={500}>a proof of an implication is a function on proofs</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F26: pause and try: modus ponens
export const F26: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const env = S.on('pause') ? S.ease('pause', 12) : 0;
  const open = S.on('reveal') ? S.ease('reveal', 12) : 0;
  const TY = 560, s = 40, cw = CW * s, TX = 220;
  const piece = (k: string, x: number, t: string) => S.on(k) ? <Tx x={lerp(400, x, S.ease(k, 14))} y={lerp(TY + 60, TY, S.ease(k, 14))} t={t} s={s} o={S.lin(k, 8)} /> : null;
  const types = S.on('20.71s') ? S.lin('20.71s', 12) : 0;
  const filled = S.on('20.71s', 10);
  return (
    <>
      <H color={C.amber}>Pause and try: modus ponens</H>
      <Ring x={1760} y={160} />
      <Parch x={160} y={250} w={760} h={90} o={fade('1.76s')} />
      <Tx x={190} y={270} t="A ⇒ ((A ⇒ B) ⇒ B)" s={40} c={C.parch} o={fade('1.76s')} />
      <Goal x={160} y={380} t="A → (A → B) → B" s={38} o={fade('6.08s')} done={filled ? 1 : 0} />
      {/* the sealed envelope */}
      {env > 0 ? (
        <div style={{position: 'absolute', left: 160, top: 480 + (1 - env) * 30, width: 300, height: 170, opacity: env * (1 - open * 0.7)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#2b2720', border: `2.5px solid ${C.parch}`}} />
          <svg width={300} height={170} style={{position: 'absolute', left: 0, top: 0}}>
            <polyline points={`0,0 150,${lerp(90, -60, open)} 300,0`} fill="#332e25" stroke={C.parch} strokeWidth={2.5} />
          </svg>
          <div style={{position: 'absolute', left: 126, top: 66, width: 48, height: 48, borderRadius: '50%', background: C.red, opacity: 1 - open, transform: `scale(${1 + open})`}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 126, textAlign: 'center', ...txt(26, 800, C.parch), letterSpacing: 2}}>ANSWER</div>
        </div>
      ) : null}
      {piece('15.07s', TX + 300, '{b|λx : A.}')}
      {piece('16.87s', TX + 300 + 8 * cw, '{b|λf : A → B.}')}
      {piece('19.67s', TX + 300 + 20 * cw, '{a|f x}')}
      {types > 0 ? <>
        <Tx x={TX + 300} y={TY + 80} t="f : {v|A → B}" s={34} c={C.paper} o={types} />
        <Tx x={TX + 300 + 330} y={TY + 80} t="x : {v|A}" s={34} c={C.paper} o={types} />
        <Tx x={TX + 300 + 560} y={TY + 80} t="so  {a|f x} : {v|B}" s={34} c={C.paper} o={types} />
      </> : null}
      <Cap x={TX + 300} y={TY + 150} at="21.59s" s={36} c={C.amber} wt={700}>using an implication = applying a function</Cap>
      {/* bonus: composition */}
      <Tx x={160} y={860} t="{v|A → B → C}" s={44} o={fade('25.39s')} />
      <Svg>
        <Wire x1={160 + 0.5 * CW * 44} y1={856} x2={160 + 8.5 * CW * 44} y2={856} h={50} c={C.amber} p={S.on('28.87s') ? S.ease('28.87s', 12) : 0} />
      </Svg>
      <Cap x={160 + 2.6 * CW * 44} y={780} at="29.35s" s={30} c={C.amber} wt={700}>g after f</Cap>
      <Tx x={620} y={866} t="{b|λf : A → B. λg : B → C. λa : A.} {a|g (f a)}" s={32} o={fade('27.75s')} />
    </>
  );
};

// ---------------------------------------------------------------- F27: "for all" is Π
export const F27: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const DX = 160, DY = 370, RH = 110;
  const names = ['x₁', 'x₂', 'x₃', '…'];
  const step = S.on('8.24s') ? Math.min(3, Math.floor((S.f - S.at('8.24s')) / 8)) : S.on('6.48s') ? 0 : -1;
  const bracket = S.on('9.92s') ? S.ease('9.92s', 14) : 0;
  return (
    <>
      <H color={C.coral}>"For all" is Π</H>
      <Tx x={160} y={250} t="∀x∈S P(x)" s={48} c={C.parch} o={fade('2.24s')} />
      <Cap x={160 + 10 * CW * 48} y={258} at="4.88s" s={40} c={C.parch}>is true</Cap>
      {/* the roll call */}
      <Parch x={DX} y={DY} w={640} h={4 * RH + 30} o={fade('6.48s')} />
      {S.on('6.48s') ? names.map((n, i) => {
        const called = step >= i;
        const bag = i < 3 && S.on('8.24s', i * 8) ? S.lin('8.24s', 8, i * 8) : 0;
        return (
          <React.Fragment key={i}>
            {step === i ? <div style={{position: 'absolute', left: DX + 10, top: DY + 16 + i * RH, width: 620, height: RH - 12, borderRadius: 10, background: rgba(C.parch, 0.14)}} /> : null}
            <Tx x={DX + 40} y={DY + 36 + i * RH} t={n} s={44} c={called ? C.paper : C.dim} o={S.lin('6.48s', 8, i * 3)} />
            {i < 3 ? <Bag x={DX + 420} y={DY + 18 + i * RH} w={72} s={26} tag={`P ${n}`} tagMono o={bag} /> : null}
          </React.Fragment>
        );
      }) : null}
      <Svg>
        {[0, 1, 2].map(i => <Arrow key={i} x1={DX + 120} y1={DY + 66 + i * RH} x2={DX + 400} y2={DY + 66 + i * RH} at="10.48s" d={i * 4} color={C.slate} w={3} />)}
      </Svg>
      {bracket > 0 ? <>
        <div style={{position: 'absolute', left: DX + 660, top: DY, width: 30, height: (4 * RH + 30) * bracket, borderTop: `4px solid ${C.lilac}`, borderRight: `4px solid ${C.lilac}`, borderBottom: `4px solid ${C.lilac}`, borderRadius: '0 10px 10px 0'}} />
        <div style={{position: 'absolute', left: DX + 710, top: DY + 2 * RH - 60, opacity: bracket, ...txt(30, 700, C.lilac)}}>one function</div>
      </> : null}
      <Tx x={DX + 710} y={DY + 2 * RH - 10} t="{c|Πx : S.} {v|P x}" s={40} o={fade('16.6s')} />
      {/* side by side */}
      {S.on('pi') ? <>
        <Tx x={1260} y={380} t="∀x∈S P(x)" s={48} c={C.parch} o={S.lin('pi', 10)} />
        <Cap x={1260} y={470} at="pi" s={32} c={C.dim} it>is coded as</Cap>
        <Tx x={1260} y={620} t="{c|Πx : S.} {v|P x}" s={48} o={S.lin('pi', 10)} />
      </> : null}
      <Svg>
        <Wire x1={1260 + 1.5 * CW * 48} y1={626} x2={1260 + 10.5 * CW * 48} y2={626} h={60} p={S.on('21.04s') ? S.ease('21.04s', 14) : 0} w={4} />
      </Svg>
      <Cap x={1260} y={720} at="23.76s" s={38} c={C.coral} wt={700}>for each x</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F28: the rules come for free
const W = 800, Hc = 200, LX = 120, RX = 1000, Y1 = 240, Y2 = 580;
const s28 = 28, c28 = CW * s28;
const APPL = {p: ['Γ ⊢ M : {c|Π}x : A. B', 'Γ ⊢ N : A'], c: 'Γ ⊢ M N : B[x := N]'};
const ABST = {p: ['Γ, x : A ⊢ M : B', 'Γ ⊢ {c|Π}x : A. B : s'], c: 'Γ ⊢ {b|λx : A.} M : {c|Π}x : A. B'};
export const F28: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const ga = ruleGeo(0, 0, W, APPL.p.map(t => ({t})), {t: APPL.c}, s28, 60);
  const gb = ruleGeo(0, 0, W, ABST.p.map(t => ({t})), {t: ABST.c}, s28, 40);
  // the parchment (∀-elim), laid out to match (appl) part for part
  const fx = ga.prem[0].x + 8 * c28, nx = ga.prem[1].x + 4 * c28, px = ga.concl.x + 12.5 * c28;
  const elim = (o: number, lit: number) => (
    <div style={{position: 'relative', width: W, height: Hc, opacity: o}}>
      <Parch x={0} y={0} w={W} h={Hc} />
      <div style={{position: 'absolute', left: 22, top: 14, ...txt(28, 800, C.parch, true)}}>(∀-elim)</div>
      <Tx x={fx} y={ga.prem[0].y} t="∀x∈S P(x)" s={s28} c={C.parch} o={fade('6.24s')} glow={lit ? rgba(C.amber, lit) : undefined} />
      <Tx x={nx} y={ga.prem[1].y} t="N ∈ S" s={s28} c={C.parch} o={fade('8s')} />
      <div style={{position: 'absolute', left: ga.line.x1, top: ga.line.y, width: (ga.line.x2 - ga.line.x1) * (S.on('9.92s') ? S.ease('9.92s', 10) : 0), height: 3, background: C.parch}} />
      <Tx x={px} y={ga.concl.y} t="P(N)" s={s28} c={C.parch} o={fade('9.92s')} />
    </div>
  );
  // corner-pin flight: 12.40 out to (appl), 17.84 back
  const go = S.on('12.4s') ? S.ease('12.4s', 30) : 0;
  const back = S.on('17.84s') ? S.ease('17.84s', 30) : 0;
  const pos = go * (1 - back);
  const flying = S.on('12.4s') && back < 1;
  const tilt = Math.sin(Math.PI * Math.min(1, go < 1 ? go : back > 0 ? back : 0));
  const pin = cornerPin({topLeft: [0.08 * tilt, 0.16 * tilt], topRight: [1 - 0.08 * tilt, 0.16 * tilt], bottomRight: [1 - 0.02 * tilt, 1], bottomLeft: [0.02 * tilt, 1]});
  const fxX = lerp(LX, RX, pos), fxY = lerp(Y1, Y1, pos) - 40 * tilt;
  const join = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 14, d) : 0;
  const ext = S.on('30.6s') ? S.lin('30.6s', 10) : 0, pob = S.on('31.28s') ? S.lin('31.28s', 10) : 0, chk = S.on('34.08s') ? S.lin('34.08s', 10) : 0;
  const glowBox = (x: number, y: number, n: number, c: string, o: number, key: string) => o > 0 ? <div key={key} style={{position: 'absolute', left: x - 4, top: y - 2, width: n * c28 + 8, height: s28 * 1.3 + 4, borderRadius: 8, background: rgba(c, 0.22 * o), border: `2px solid ${rgba(c, o)}`}} /> : null;
  const arrowIn = S.on('37.04s') ? S.ease('37.04s', 16) : 0;
  const dissolve = S.on('43.56s') ? S.ease('43.56s', 14) : 0;
  const parchO = 1 - 0.75 * dissolve, parchDX = 80 * dissolve;
  return (
    <>
      <H color={C.parch}>The rules come for free</H>
      {/* (∀-elim) at rest (hidden while it flies) */}
      <div style={{position: 'absolute', left: LX + parchDX, top: Y1, opacity: (flying ? 0 : 1) * fade('4.08s') * parchO}}>{elim(1, 0)}</div>
      {/* (appl) */}
      <Rule x={RX} y={Y1} w={W} h={Hc} name="(appl)" c={C.amber} s={s28} gap={60} prem={APPL.p.map(t => ({t}))} concl={{t: APPL.c}} o={fade('11.68s')} />
      {flying ? (
        <Fx x={fxX} y={fxY} w={W} h={Hc} effects={[pin]} style={{opacity: 0.82}}>{elim(1, (S.on('14.48s') ? 1 : 0) * (1 - back))}</Fx>
      ) : null}
      {flying && go > 0.05 && go < 0.98 ? <Svg>
        {[[0, 0], [W, 0], [W, Hc], [0, Hc]].map(([dx, dy], i) => <line key={i} x1={fxX + dx} y1={fxY + dy} x2={RX + dx} y2={Y1 + dy} stroke={rgba(C.parch, 0.5)} strokeWidth={1.5} strokeDasharray="5 6" />)}
      </Svg> : null}
      {S.on('14.48s') && back < 1 ? glowBox(RX + ga.prem[0].x + 8 * c28, Y1 + ga.prem[0].y, 6, C.amber, S.lin('14.48s', 8) * (1 - back), 'g1') : null}
      {S.on('16.48s') && back < 1 ? glowBox(RX + ga.concl.x + 10 * c28, Y1 + ga.concl.y, 9, C.amber, S.lin('16.48s', 8) * (1 - back), 'g2') : null}
      {/* joining lines after the lift */}
      <Svg>
        {back > 0.9 ? <>
          <Arrow x1={LX + fx + 2 * c28} y1={Y1 + ga.prem[0].y} x2={RX + ga.prem[0].x + 10 * c28} y2={Y1 + ga.prem[0].y} at="17.84s" d={26} color={rgba(C.amber, 0.6)} w={2} bend={-50} head={false} />
          <Arrow x1={LX + nx + 2.5 * c28} y1={Y1 + ga.prem[1].y + s28 * 1.3} x2={RX + ga.prem[1].x + 6 * c28} y2={Y1 + ga.prem[1].y + s28 * 1.3} at="17.84s" d={30} color={rgba(C.amber, 0.6)} w={2} bend={40} head={false} />
          <Arrow x1={LX + px + 2 * c28} y1={Y1 + ga.concl.y + s28 * 1.3} x2={RX + ga.concl.x + 14.5 * c28} y2={Y1 + ga.concl.y + s28 * 1.3} at="17.84s" d={34} color={rgba(C.amber, 0.6)} w={2} bend={50} head={false} />
        </> : null}
      </Svg>
      {/* (∀-intro) and (abst) */}
      {S.on('intro') ? (
        <div style={{position: 'absolute', left: LX + parchDX, top: Y2, opacity: S.lin('intro', 12) * parchO}}>
          <Parch x={0} y={0} w={W} h={Hc} />
          <div style={{position: 'absolute', left: 22, top: 14, whiteSpace: 'nowrap', ...txt(28, 800, C.parch, true)}}>(∀-intro)</div>
          <Tx x={W / 2} y={gb.prem[0].y} t="let x ∈ S  …  P(x)" s={s28} c={C.parch} center />
          <div style={{position: 'absolute', left: 200, top: gb.line.y, width: 400, height: 3, background: C.parch}} />
          <Tx x={W / 2} y={gb.concl.y} t="∀x∈S P(x)" s={s28} c={C.parch} center />
        </div>
      ) : null}
      <Rule x={RX} y={Y2} w={W} h={Hc} name="(abst)" c={C.blue} s={s28} gap={40} prem={ABST.p.map(t => ({t}))} concl={{t: ABST.c}} o={fade('24.52s')} />
      <Svg>
        <Arrow x1={LX + W / 2 + 4.5 * c28} y1={Y2 + gb.concl.y + s28 * 0.65} x2={RX + gb.concl.x + 16 * c28} y2={Y2 + gb.concl.y + s28 * 1.3} at="24.52s" d={8} color={rgba(C.blue, 0.6)} w={2} bend={40} head={false} />
        <Arrow x1={LX + W / 2 + 9 * c28} y1={Y2 + gb.prem[0].y + s28 * 0.65} x2={RX + gb.prem[0].x + 11 * c28} y2={Y2 + gb.prem[0].y + s28 * 1.3} at="24.52s" d={12} color={rgba(C.blue, 0.6)} w={2} bend={40} head={false} />
        <Arrow x1={LX + W / 2 - 9 * c28 + 4.5 * c28} y1={Y2 + gb.prem[0].y} x2={RX + gb.prem[0].x + 5 * c28} y2={Y2 + gb.prem[0].y} at="25.76s" color={C.slate} w={3} bend={-60} head={false} />
      </Svg>
      <Cap x={RX + gb.prem[0].x} y={Y2 - 44} at="25.76s" s={26} c={C.slate}>the flag x : A (A plays the part of S)</Cap>
      {/* what the type side adds */}
      {[[RX + ga.prem[0].x, Y1 + ga.prem[0].y], [RX + ga.prem[1].x, Y1 + ga.prem[1].y], [RX + ga.concl.x, Y1 + ga.concl.y], [RX + gb.prem[0].x, Y2 + gb.prem[0].y], [RX + gb.prem[1].x, Y2 + gb.prem[1].y], [RX + gb.concl.x, Y2 + gb.concl.y]].map(([x, y], i) => glowBox(x, y, 1, C.slate, ext, 'e' + i))}
      {glowBox(RX + ga.prem[0].x + 4 * c28, Y1 + ga.prem[0].y, 1, C.paper, pob, 'p1')}
      {glowBox(RX + ga.prem[1].x + 4 * c28, Y1 + ga.prem[1].y, 1, C.paper, pob, 'p2')}
      {glowBox(RX + gb.concl.x + 4 * c28, Y2 + gb.concl.y, 9, C.paper, pob, 'p3')}
      {glowBox(RX + gb.prem[1].x, Y2 + gb.prem[1].y, 17, C.amber, chk, 'c1')}
      {chk > 0 ? <div style={{position: 'absolute', left: RX + gb.prem[1].x - 10, top: Y2 + gb.prem[1].y + s28 * 1.3 + 4, width: 17 * c28 + 20, height: 5, background: rgba(C.parch, 0.85 * chk), borderRadius: 3}} /> : null}
      <Cap x={RX} y={Y2 + Hc + 16} at="30.6s" s={26} c={C.slate}>contexts</Cap>
      <Cap x={RX + 130} y={Y2 + Hc + 16} at="31.28s" s={26} c={C.paper}>· proof objects</Cap>
      <Cap x={RX + 340} y={Y2 + Hc + 16} at="34.08s" s={26} c={C.amber}>· one check logic takes for granted</Cap>
      {/* the arrow cases */}
      {arrowIn > 0 ? <>
        <div style={{position: 'absolute', left: LX - (1 - arrowIn) * 100 + parchDX, top: Y1 + Hc + 12, width: W, height: 96, opacity: arrowIn * parchO}}>
          <Parch x={0} y={0} w={W} h={96} />
          <div style={{position: 'absolute', left: 22, top: 30, whiteSpace: 'nowrap', ...txt(24, 800, C.parch, true)}}>(⇒-elim)</div>
          <div style={{position: 'absolute', right: 22, top: 32, whiteSpace: 'nowrap', ...txt(24, 600, C.dim)}}>arrow case</div>
          <Tx x={260} y={10} t="A ⇒ B    A" s={26} c={C.parch} />
          <div style={{position: 'absolute', left: 250, top: 48, width: 200, height: 2, background: C.parch}} />
          <Tx x={330} y={54} t="B" s={26} c={C.parch} />
        </div>
        <div style={{position: 'absolute', left: LX - (1 - arrowIn) * 100 + parchDX, top: Y2 + Hc + 12, width: W, height: 96, opacity: arrowIn * parchO}}>
          <Parch x={0} y={0} w={W} h={96} />
          <div style={{position: 'absolute', left: 22, top: 30, whiteSpace: 'nowrap', ...txt(24, 800, C.parch, true)}}>(⇒-intro)</div>
          <div style={{position: 'absolute', right: 22, top: 32, whiteSpace: 'nowrap', ...txt(24, 600, C.dim)}}>arrow case</div>
          <Tx x={260} y={10} t="assume A  …  B" s={26} c={C.parch} />
          <div style={{position: 'absolute', left: 250, top: 48, width: 260, height: 2, background: C.parch}} />
          <Tx x={330} y={54} t="A ⇒ B" s={26} c={C.parch} />
        </div>
        <Svg>
          <Arrow x1={LX + W} y1={Y1 + Hc + 60} x2={RX - 6} y2={Y1 + Hc - 30} at="37.04s" d={10} color={rgba(C.parch, 0.7)} w={2.5} />
          <Arrow x1={LX + W} y1={Y2 + Hc + 60} x2={RX - 6} y2={Y2 + Hc - 30} at="37.04s" d={14} color={rgba(C.parch, 0.7)} w={2.5} />
        </Svg>
      </> : null}
      <Cap x={960} y={940} at="43.56s" s={36} c={C.parch} wt={700} center w={1400}>logic's rules were already there</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F29: line (18), read again
export const F29: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const s = 30, cw = CW * s;
  const sub = (y: number, k: string, t: React.ReactNode) => S.on(k) ? (
    <div style={{position: 'absolute', left: 140, top: y, opacity: S.lin(k, 10), clipPath: `inset(0 ${100 - 100 * S.lin(k, 24)}% 0 0)`, ...txt(32, 600, C.parch), whiteSpace: 'nowrap'}}>{t}</div>
  ) : null;
  const lamp = S.on('14.64s') ? S.lin('14.64s', 8) : 0;
  const N = (k: string, d = 0) => S.on(k, d) ? S.ease(k, 12, d) : 0;
  const newRows: DRow[] = [
    {l: 'A ⇒ B', r: 'A → B (= {c|Π}x : A. B)'},
    {l: '∀x∈S P(x)', r: '{c|Π}x : S. P x'},
    {l: '(⇒-elim), (∀-elim)', r: '(appl)'},
    {l: '(⇒-intro), (∀-intro)', r: '(abst)'},
  ].map((r, i) => ({...r, p: N('26.4s', 4 + i * 4)}));
  const sym = ['¬', '∧', '∨', '∃'], symK = ['29.12s', '30.08s', '31.04s', '31.92s'];
  const empty: DRow[] = sym.map((c, i) => ({l: <span style={{opacity: S.on(symK[i]) ? S.lin(symK[i], 8) : 0, ...txt(30, 800, C.parch)}}>{c}</span>, r: '', empty: true, p: N('28.12s', i * 2)}));
  return (
    <>
      <H color={C.parch}>Line (18), read again</H>
      <Tx x={120} y={260} t="(12) {c|Π}x : A. P x : {r|∗}" s={s} c={C.paper} o={fade('2.48s')} />
      {sub(310, '3.68s', <>∀x∈A P(x) is a proposition</>)}
      <Tx x={120} y={400} t="(15) {c|Π}x : A. P x → P x : {r|∗}" s={s} c={C.paper} o={fade('7.84s')} />
      <Lamp x={120 + 28 * cw} y={420} r={20} lit={lamp} o={fade('7.84s')} />
      {sub(450, '8.96s', <>∀x∈A (P(x) ⇒ P(x)) is a proposition{S.on('18.44s') ? <span style={{color: C.green, opacity: S.lin('18.44s', 10)}}>: a tautology</span> : null}</>)}
      <Tx x={120} y={550} t="(18) {b|λx : A. λy : P x.} y : {c|Π}x : A. P x → P x" s={s} c={C.paper} o={fade('14.08s')} />
      <Cap x={120} y={600} at="14.64s" s={30} c={C.green}>proves line (15)</Cap>
      <PropCard x={120} y={690} w={480} h={220} t="{c|Π}x : A. P x" s={44} o={fade('22s')} no={S.on('24.08s') ? S.ease('24.08s', 10) : 0} slotO={S.on('22.72s') ? 0.6 + 0.4 * Math.sin(Math.PI * S.lin('22.72s', 20)) : 1} lr={24} />
      <Cap x={630} y={720} at="22s" s={30} c={C.parch}>∀x∈A P(x), on its own</Cap>
      <Cap x={630} y={770} at="24.08s" s={32} c={C.red} wt={700} w={340}>no inhabitant: not a tautology</Cap>
      {/* the whole Dictionary */}
      <Dict x={1000} y={240} w={840} lw={0.48} s={24} rh={52} o={fade('26.4s')}
        rows={[...DICT4, DICT5, ...newRows, ...empty]} />
      <Cap x={120} y={950} at="35.6s" s={36} c={C.amber} wt={700}>minimal predicate logic: ⇒ and ∀ only</Cap>
    </>
  );
};
