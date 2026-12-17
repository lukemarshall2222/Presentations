// Scenes for section 5: It changes after you check it (S5-1, S5-2)
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {C, FONT, MONO, rgba, useS, Svg, H, Ring, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Tick, Q, Bot, DoubleV, VPOS, oldTags, dropTags, StatusBoard, fills, VG} from '../motifs';

const LEAN = 16; // degrees the learned robot leans

/** The robot's world map: a few blobs that shift with the day. */
const MapCard: React.FC<{x: number; y: number; day: number; o?: number}> = ({x, y, day, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={240} height={160} rx={12} fill={C.panel} stroke={C.blue} strokeWidth={3} />
    <text x={x + 14} y={y + 32} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.blue}>map</text>
    {[0, 1, 2, 3].map(k => {
      const cx = x + 50 + k * 50 + 14 * (rnd(`mx${k}-${day}`) - 0.5), cy = y + 95 + 26 * (rnd(`my${k}-${day}`) - 0.5);
      return <rect key={k} x={cx - 16} y={cy - 14} width={32 + 10 * rnd(`mw${k}-${day}`)} height={28} rx={6} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={2} />;
    })}
  </g>
);
const ActTable: React.FC<{x: number; y: number; day: number; o?: number}> = ({x, y, day, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={300} height={170} rx={12} fill={C.panel} stroke={C.blue} strokeWidth={3} />
    <text x={x + 14} y={y + 34} fontFamily={FONT} fontWeight={700} fontSize={24} fill={C.blue}>situation → action</text>
    {[0, 1, 2].map(k => {
      const w = 60 + 170 * (0.3 + 0.7 * rnd(`w${k}-${day}`));
      return <g key={k}><rect x={x + 18} y={y + 58 + k * 36} width={250} height={20} rx={10} fill={C.panel2} /><rect x={x + 18} y={y + 58 + k * 36} width={w} height={20} rx={10} fill={rgba(C.blue, 0.65)} /></g>;
    })}
  </g>
);

// ---------------------------------------------------------------- S5-1 · It learned in the field: the inspection tag and the month since
export const F16: React.FC = () => {
  const {S, e, l} = useP();
  const robotIn = S.on('4.32s') ? S.sp('4.32s') : 0;
  const sense = e('6.64s', 16);
  const out = e('15.92s', 40);
  const rx = lerp(420, 1060, out);
  const strip = e('18.32s', 16);
  const fillD = S.on('19.28s') ? clamp01((S.f - S.at('19.28s')) / 32) : 0;
  const day = Math.floor(fillD * 30);
  // redraw on 'sensor' and 'actions' before the month starts
  const preDay = S.on('9.68s') ? (S.on('9.68s', 10) ? 2 : 1) : S.on('6.64s', 10) ? 1 : 0;
  const md = S.on('19.28s') ? 100 + day : preDay;
  const tag = S.on('13.44s') ? S.sp('13.44s') : 0;
  const swing = S.on('15.92s') ? 10 * Math.sin((S.f - S.at('15.92s')) / 5) * Math.exp(-(S.f - S.at('15.92s')) / 30) : 0;
  const much = e('28.53s', 16);
  const lean = S.on('32.41s') ? Math.min(LEAN, LEAN * S.ease('32.41s', 30)) : 0;
  const fxOn = S.on('32.41s') && !S.on('34.40s');
  const RY = 880;
  const BX = 240, BW = 680;
  return (
    <>
      <H color={C.red} at="1.92s">8 · learning</H>
      <Ring x={1760} y={190} />
      <Svg>
        {S.on('4.32s') ? (
          <g opacity={l('4.32s', 12)}>
            <path d={`M${BX},${RY + 10} L${BX},420 L${BX + BW / 2},330 L${BX + BW},420 L${BX + BW},${RY + 10}`} fill="none" stroke={C.slate} strokeWidth={4} strokeLinejoin="round" />
            <rect x={BX + 30} y={440} width={BW - 60} height={20} rx={10} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
            <line x1={60} y1={RY + 10} x2={1860} y2={RY + 10} stroke={C.line} strokeWidth={3} />
          </g>
        ) : null}
        {robotIn > 0 ? (
          <g opacity={robotIn}>
            <MapCard x={rx + 130} y={480} day={md} />
            <ActTable x={rx + 130} y={660} day={md} o={S.on('9.68s') ? 1 : 0.55} />
            {sense > 0 ? <line x1={rx + 30} y1={RY - 230} x2={lerp(rx + 30, rx + 126, sense)} y2={lerp(RY - 230, 560, sense)} stroke={C.teal} strokeWidth={3} strokeDasharray="6 6" /> : null}
          </g>
        ) : null}
        {/* the ghost of the accepted robot */}
        {S.on('32.41s') ? <Bot x={rx} y={RY} s={1.5} c={C.dim} fill="none" dash o={0.9 * l('32.41s', 10)} /> : null}
        {strip > 0 ? (
          <g opacity={strip}>
            {Array.from({length: 31}, (_, k) => {
              const x = 600 + k * 34;
              return <rect key={k} x={x} y={942} width={22} height={34} rx={5} fill={k <= day && fillD > 0 ? rgba(C.blue, 0.55) : C.panel2} stroke={k === 0 ? C.teal : C.line} strokeWidth={2} opacity={clamp01(strip * 31 - k * 0.6)} />;
            })}
          </g>
        ) : null}
      </Svg>
      {/* the robot itself, on its own layer for the lean */}
      {robotIn > 0 ? (
        <div style={{position: 'absolute', left: rx - 150, top: RY - 290, width: 300, height: 300, opacity: robotIn, transform: `translateY(${(1 - robotIn) * 30}px)`}}>
          <Fx w={300} h={300} effects={fxOn ? [skew({x: -lean, y: 0, origin: [0.5, 0.97]})] : []}>
            <div style={{position: 'absolute', inset: 0, transformOrigin: '150px 291px', transform: !fxOn && S.on('34.40s') ? `skewX(${LEAN}deg)` : undefined}}>
              <svg width={300} height={300} style={{overflow: 'visible'}}><Bot x={150} y={290} s={1.5} /></svg>
            </div>
          </Fx>
        </div>
      ) : null}
      {tag > 0 ? (
        <div style={{position: 'absolute', left: rx - 62, top: RY - 140, width: 1, height: 1, transformOrigin: '0 0', transform: `rotate(${swing}deg)`, opacity: tag}}>
          <svg width={60} height={80} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><path d="M0,0 Q-20,40 -60,62" fill="none" stroke={C.slate} strokeWidth={2.5} /></svg>
          <div style={{position: 'absolute', left: -330, top: 60, width: 270, padding: '10px 16px', borderRadius: '10px 28px 28px 10px', border: `3px solid ${C.slate}`, background: C.panel2, ...txt(28, 700, mix(C.teal, C.amber, much)), whiteSpace: 'nowrap'}}>
            <span style={{display: 'inline-block', width: 14, height: 14, borderRadius: 7, border: `2.5px solid ${C.slate}`, marginRight: 12, verticalAlign: 2}} />
            <span style={{textDecoration: much > 0.5 ? 'line-through' : undefined, textDecorationColor: rgba(C.amber, 0.7)}}>accepted · day 0</span>
          </div>
        </div>
      ) : null}
      {S.on('4.32s') ? <Illus x={BX} y={290} at="4.32s" /> : null}
      <Lab x={rx - 330} y={RY - 4 + 0} at="28.53s" s={34} c={C.amber} w={800}>much less</Lab>
      <Lab x={1660} y={938} at="19.28s" s={30} c={C.blue} w={700}>day <span style={{fontFamily: MONO}}>{day}</span></Lab>
      <Lab x={560} y={240} at="22.68s" s={42} w={800}>What do those acceptance tests tell you now?</Lab>
      <Lab x={rx + 110} y={RY - 36} at="34.45s" s={30} c={C.dim} w={700} italic>the one accepted</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Three assumptions, gone: three struts under the top of the V
const STRUT = ['the verified thing is the accepted thing', 'system tests justify the acceptance tests', 'acceptance tests predict future performance'];
export const F17: React.FC = () => {
  const {S, e, l} = useP();
  const lift = e('0.16s', 26) * (1 - e('19.04s', 22, 8));
  const back = e('19.04s', 22, 8);
  const vo = lerp(lerp(1, 0.13, e('0.16s', 20)), 1, back);
  const sc = lerp(VPOS.s, 1.3, lift);
  const home = {x: VPOS.x + VG.rx(0) * VPOS.s, y: VPOS.y + VG.y(0) * VPOS.s};
  const B = {x: lerp(home.x, 810, lift), y: lerp(home.y, 330, lift)};
  const showTop = lift > 0.001;
  const strutK = ['s1', 's2', 's3'];
  const SB = [560, 960, 1360];
  const tags = [...oldTags(8), ...dropTags(S, 8, [['19.04s', ['tR0', 'aR0']]], 6).map(t => ({...t, p: S.on('19.04s', 22 + (t.t === 'aR0' ? 6 : 0)) ? S.sp('19.04s', 22 + (t.t === 'aR0' ? 6 : 0), {damping: 12, stiffness: 170}) : 0}))];
  const slot8 = e('19.84s', 14);
  const bo = l('19.04s', 14);
  const robot = S.on('17.28s') ? e('17.28s', 22) : 0;
  const robotOut = l('19.04s', 18, 14);
  return (
    <>
      <Svg>
        <DoubleV {...VPOS} o={vo} tags={tags} hideTop={showTop} tabR={showTop ? [0, 1, 1, 1, 1] : 1} />
        {/* the struts */}
        {S.on('1.68s') ? SB.map((bx, i) => {
          const tx = B.x - 100 + i * 210, ty = B.y + 38 * sc + 6;
          const p = e('1.68s', 18, i * 5);
          const k = clamp01(S.on('19.04s', i * 4) ? S.ease('19.04s', 10, i * 4) : 0);
          const mx = lerp(tx, bx, 0.5) + (i - 1) * 60 * k + 40 * k, my = lerp(ty, 740, 0.5) + 40 * k;
          return (
            <g key={i} opacity={(1 - k) * (S.at(strutK[i]) <= S.f || true ? 1 : 0)}>
              <path d={`M${tx},${ty} Q${mx},${my} ${lerp(tx, bx, p)},${lerp(ty, 740, p)}`} fill="none" stroke={C.slate} strokeWidth={10} strokeLinecap="round" opacity={S.on(strutK[i]) ? 1 : 0.45} />
              <rect x={bx - 40} y={736} width={80} height={12} rx={4} fill={C.slate} opacity={p} />
            </g>
          );
        }) : null}
        {/* the lifted top of the V: the operational system and its acceptance tests */}
        {showTop ? (
          <g transform={`translate(${B.x} ${B.y}) scale(${sc})`}>
            <rect x={-138} y={-38} width={276} height={76} rx={14} fill={C.panel} stroke={C.blue} strokeWidth={3} />
            <text x={0} y={9} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={C.text}>operational system</text>
            <line x1={138} y1={0} x2={208} y2={0} stroke={C.teal} strokeWidth={4} />
            <rect x={208} y={-21} width={160} height={42} rx={9} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={3} />
            <text x={288} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={23} fill={C.teal}>acceptance</text>
          </g>
        ) : null}
        {/* today, and later */}
        {S.on('22.88s') ? <Tick x={1250} y={190} s={50} c={C.green} o={l('22.88s', 10)} /> : null}
        {S.on('25.24s') ? <line x1={1420} y1={192} x2={lerp(1420, 1740, e('25.24s', 24))} y2={192} stroke={C.dim} strokeWidth={4} strokeDasharray="12 10" /> : null}
        {S.on('25.24s', 24) ? <Q x={1785} y={190} s={56} o={l('25.24s', 10, 24)} /> : null}
      </Svg>
      {robot > 0 ? (
        <div style={{position: 'absolute', left: lerp(2000, 1680, robot) - 150, top: 748 - 290, width: 300, height: 300, opacity: 1 - robotOut, transform: 'scale(0.62)', transformOrigin: '150px 290px'}}>
          <div style={{position: 'absolute', inset: 0, transformOrigin: '150px 291px', transform: `skewX(${LEAN}deg)`}}>
            <svg width={300} height={300} style={{overflow: 'visible'}}><Bot x={150} y={290} s={1.5} /></svg>
          </div>
        </div>
      ) : null}
      {STRUT.map((t, i) => <Lab key={i} x={SB[i]} y={760} a="c" at={strutK[i]} out="19.04s" s={30} w={700} maxW={380}>{t}</Lab>)}
      <Lab x={1290} y={170} at="22.88s" s={34} c={C.green} w={800}>today</Lab>
      <Lab x={1700} y={128} a="c" at="25.24s" d={14} s={30} c={C.dim} w={700}>later</Lab>
      <StatusBoard o={bo} fill={fills(8, slot8)} lit={[0, 0, 0, 0, 0, 0, 0, slot8 * (1 - 0.6 * S.lin('19.84s', 20, 16))]} />
    </>
  );
};
