// Chapter 3, who sees the body: slides 5-1 (sharp inside, blurred outside), 5-2 (pause), 6-1 (a lamp inside).
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag, geo, ly, panelH, paint, mix, clamp01, bell} from '../pat';

const INNER = [
  {t: 'mod inner {'}, {t: '    #[ensures(result == x + 1)]', spec: true}, {t: '    #[logic]'}, {t: '    pub fn adds_one_closed(x: Int) -> Int { x + 1 }'},
  {t: ''}, {t: '    #[logic(open)]'}, {t: '    pub fn adds_one_open(x: Int) -> Int { x + 1 }'}, {t: '}'},
];
const CLOSED_OUT = [{t: 'pub fn adds_one_closed(x: Int) -> Int { x + 1 }'}];
const OPEN_OUT = [{t: 'pub fn adds_one_open(x: Int) -> Int { x + 1 }'}];
const MCX = 560, MCY = 600, MR = 330;

const Module: React.FC<{o?: number}> = ({o = 1}) => (
  <>
    <div style={{position: 'absolute', left: MCX - MR, top: MCY - MR, width: 2 * MR, height: 2 * MR, borderRadius: '50%', background: `radial-gradient(circle, ${rgba(C.violet, 0.14)} 0%, ${rgba(C.violet, 0.05)} 70%, transparent 100%)`, border: `3px solid ${rgba(C.violet, 0.45)}`, opacity: o}} />
    <div style={{position: 'absolute', left: MCX - 90, top: MCY - MR + 30, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet, opacity: o}}>mod inner</div>
  </>
);

// ---------------------------------------------------------------- 5-1 · sharp inside, blurred outside
export const S0301: React.FC = () => {
  const S = useS();
  const b = S.ease('blur', 26);
  const FY = 180, FH = 820;
  const outside = (
    <>
      <Module />
      <Src x={MCX - 300} y={MCY - 130} w={600} s={17} wash title="inner" static_ lines={INNER} />
      {/* outside the module: the closed function, as seen from far away */}
      {S.on('blur') ? <Src x={1240} y={300} w={600} s={17} wash title="adds_one_closed · from outside" static_ lines={CLOSED_OUT} /> : null}
    </>
  );
  return (
    <>
      <Title at="mod">Who sees the body</Title>
      <In at="mod" x={0} y={0} from="fade">
        <Fx x={0} y={FY} w={1920} h={FH} effects={b > 0.01 ? [radialProgressiveBlur({center: [MCX / 1920, (MCY - FY) / FH], width: 0.73, height: 1.7, start: 0.5, startBlur: 0, endBlur: 18 * b})] : []}>
          <div style={{position: 'absolute', left: 0, top: -FY, width: 1920, height: 1080}}>{outside}</div>
        </Fx>
      </In>
      {/* the contract stays crisp, pinned outside */}
      <In at="blur" d={18} x={1240} y={240} from="down">
        <div style={{padding: '6px 14px', borderRadius: 10, background: '#111318', border: `2px solid ${C.violet}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap', color: C.text}}>{paint('#[ensures(result == x + 1)]', 'e')}</div>
      </In>
      <In at="blur" d={30} x={1240} y={420} w={600} from="fade"><T s={24} w={600} c={C.dim}>body unreadable out here; the contract still says what it returns</T></In>
      {/* the open function: crisp even at the edge */}
      <Src x={1240} y={560} w={600} s={17} wash title="adds_one_open · from outside" at="open" lines={OPEN_OUT} />
      <Tag label="open" x={1700} y={540} at="open" d={8} s={22} />
      <In at="open" d={16} x={1240} y={640} w={600} from="fade"><T s={24} w={600} c={C.violet}>open: the body itself is visible</T></In>
      {/* how far: open(super), open(crate) */}
      <Svg>
        {[1.1, 1.22].map((k, i) => S.on('rings', i * 10) ? (
          <g key={i} opacity={S.lin('rings', 12, i * 10) * 0.8}>
            <circle cx={MCX} cy={MCY} r={MR * k} fill="none" stroke={C.violet} strokeWidth={2.5} strokeDasharray="10 10" />
            <text x={MCX + MR * k * Math.cos(i === 0 ? -0.2 : -0.75) + 12} y={MCY + MR * k * Math.sin(i === 0 ? -0.2 : -0.75)} fill={C.violet} fontFamily={MONO} fontSize={24} fontWeight={700}>{i === 0 ? 'open(super)' : 'open(crate)'}</text>
          </g>
        ) : null)}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- 5-2 · pause
export const S0302: React.FC = () => {
  const S = useS();
  const ans = S.on('ans');
  const cards = [
    {name: 'adds_one_closed', lines: [{t: '#[ensures(result == x + 1)]', spec: true}, {t: 'pub fn adds_one_closed(x: Int) -> Int'}], ok: true, why: 'its ensures'},
    {name: 'adds_one_open', lines: [{t: '#[logic(open)]'}, {t: 'pub fn adds_one_open(x: Int) -> Int { x + 1 }'}], ok: true, why: 'its body, opened'},
    {name: 'adds_one_bare · for example', lines: [{t: '#[logic]'}, {t: 'pub fn adds_one_bare(x: Int) -> Int { x + 1 }'}], ok: false, why: 'nothing known'},
  ];
  return (
    <>
      <In at="q" x={100} y={112} w={1720} from="left"><T s={44} w={800}>Outside the module, which one shows {paint('f(2) == 3', 'q')}?</T></In>
      {cards.map((c, i) => {
        const y = 250 + i * 200;
        const blurred = !c.ok;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 100, top: y, width: 860, filter: blurred && ans ? 'blur(3px)' : undefined, opacity: blurred && ans ? 0.55 : 1}}>
              <Src x={0} y={0} w={860} s={22} wash title={c.name} at="q" d={i * 6} lines={c.lines} />
            </div>
            {ans ? (
              <In at="ans" d={i * 10} x={1000} y={y + 40} from="pop">
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                  <div style={{width: 58, height: 58, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 800, color: C.bg, background: c.ok ? C.green : C.red, fontFamily: FONT}}>{c.ok ? '✓' : '✗'}</div>
                  <T s={30} w={700} c={c.ok ? C.green : C.red}>{c.why}</T>
                </div>
              </In>
            ) : null}
          </React.Fragment>
        );
      })}
      <Ring x={1660} y={830} />
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · a lamp inside
const GEN = [{t: '#[logic(opaque)]'}, {t: 'fn generate_int() -> Int {'}, {t: '    dead'}, {t: '}'}];
const LEMMA = [{t: '#[logic(opaque)]'}, {t: '#[requires(j <= k)]', spec: true}, {t: '#[ensures(num_of_pos(i,j,t) <= num_of_pos(i,k,t))]', spec: true}, {t: '#[variant(k-j)]', spec: true},
  {t: 'fn lemma_num_of_pos_increasing(i: Int, j: Int, k: Int, t: Seq<i32>) {'}, {t: '    pearlite! {'}, {t: '        if j < k {'}, {t: '            lemma_num_of_pos_increasing(i,j+1,k,t)'}, {t: '        }'}, {t: '    }'}, {t: '}'}];
export const S0303: React.FC = () => {
  const S = useS();
  const LX = 720, LY = 210, LW = 1120, LS = 20;
  const g = geo(LS, true);
  const dark = S.ease('dark', 18);
  // the lamp: lights the body for a moment, only while the ensures is proved
  const lamp = S.on('lamp') ? bell(clamp01((S.f - S.at('lamp')) / 54)) : 0;
  const amt = -0.92 * dark * (1 - lamp);
  const bodyY = LY + ly(LS, 5), bodyH = 6 * g.lh;
  return (
    <>
      <Title at="dead">Fully opaque</Title>
      <Src x={100} y={LY} w={560} s={24} wash title="generate_int" at="dead" lines={GEN} />
      <Tag label="opaque" x={470} y={LY - 16} at="dead" d={8} s={20} />
      <In at="dead" d={14} x={100} y={LY + panelH(24, 4, true) + 16} w={560} from="fade"><T s={28} w={700} c={C.dim}>some integer, nothing more</T></In>
      <Src x={LX} y={LY} w={LW} s={LS} wash title="lemma_num_of_pos_increasing" at="lemma" lines={LEMMA} />
      <Note x={LX} y={LY + panelH(LS, LEMMA.length, true) + 10} at="lemma" d={8}>tests/should_succeed/filter_positive.rs</Note>
      {/* the body: hidden from every caller */}
      {S.on('dark') ? (
        <Fx x={LX + 4} y={bodyY} w={LW - 8} h={bodyH} effects={Math.abs(amt) > 0.01 ? [brightness({amount: amt})] : []}>
          <div style={{position: 'absolute', left: -4, top: -(bodyY - LY), width: LW}}>
            <Src x={0} y={0} w={LW} s={LS} wash title="lemma_num_of_pos_increasing" static_ lines={LEMMA} />
          </div>
        </Fx>
      ) : null}
      {lamp > 0.02 ? (
        <div style={{position: 'absolute', left: LX + LW - 90, top: bodyY + 30, width: 44, height: 44, borderRadius: 99, background: `radial-gradient(circle, #fff6d8 0%, ${C.amber} 45%, ${rgba(C.amber, 0)} 75%)`, opacity: lamp, boxShadow: `0 0 ${50 * lamp}px ${rgba(C.amber, 0.8)}`}} />
      ) : null}
      {S.on('lamp', 26) ? (
        <In at="lamp" d={26} x={LX + LW - 64} y={LY + ly(LS, 2) - 2} from="pop">
          <div style={{width: 34, height: 34, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, color: C.bg, background: C.green, fontFamily: FONT}}>✓</div>
        </In>
      ) : null}
      <In at="fix" x={100} y={720} w={1720} from="fade">
        <T s={32} w={700} c={C.red} style={{textDecoration: 'line-through'}}>opaque means no contract</T>
      </In>
      <In at="fix" d={14} x={100} y={780} w={1720} from="fade"><T s={34} w={800} c={C.green}>opaque can have a contract, proved by its hidden body</T></In>
    </>
  );
};
