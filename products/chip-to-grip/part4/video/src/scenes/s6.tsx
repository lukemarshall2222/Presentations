// Scenes for section 6: Outro (S6-1, S6-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {R, L, txt, lerp, clamp01, bump, D2R, Frame2, Ar, Arc, Arm, fk, P, Grid, FoldMap, Trig, Map} from '../motifs';

// ---------------------------------------------------------------- S6-1 Recap (callback: S0-2's folded map)
const PW = 400, PH = 520, MX = 160, MY = 290;
const head = (n: string, t: string, c: string) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center'}}>
    <div style={{...txt(22, 700, C.dim), letterSpacing: 3}}>{n}</div>
    <div style={{...txt(36, 800, c), marginTop: 2}}>{t}</div>
  </div>
);
export const F24: React.FC = () => {
  const S = useS();
  const closed = S.ease('0.00s', 12);
  const away = S.ease('3.28s', 20);
  const o = [S.ease('3.28s', 24), S.ease('10.96s', 24), S.ease('15.60s', 24), S.ease('24.16s', 24)];
  const mat = S.ease('5.12s', 12), fw = S.lin('13.80s', 10), fast = S.lin('27.28s', 10);
  const tags = ['21.20s', '22.32s', '23.04s'].map(k => S.lin(k, 8));
  const banner = S.ease('29.84s', 18);
  return (
    <>
      <H color={R.ok} at="0.20s">Recap</H>
      <div style={{position: 'absolute', left: MX, top: MY, width: 4 * PW, height: PH, perspective: '2200px'}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: 'left center', transform: `rotateY(${-100 * away}deg)`, opacity: closed * (1 - away), background: `linear-gradient(180deg, ${rgba(R.paper, 0.14)}, ${rgba(R.paper, 0.06)})`, border: `2px solid ${rgba(R.paper, 0.3)}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{...txt(64, 800, C.text)}}>Where Is the Hand?</div>
          {[1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: k * PW, top: 0, width: 2, height: PH, background: rgba('#000', 0.35)}} />)}
        </div>
      </div>
      <FoldMap x={MX} y={MY} pw={PW} ph={PH} panels={[
        {open: o[0], node: <>
          {head('1', 'Frames', R.geo)}
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={50} y1={420} x2={340} y2={420} stroke={R.geo} strokeWidth={5} /><line x1={50} y1={420} x2={50} y2={170} stroke={R.geo} strokeWidth={5} />
            <g transform="rotate(-35 180 340)">
              <rect x={180} y={280} width={110} height={60} rx={5} fill={rgba(R.body, 0.4)} stroke={R.body} strokeWidth={3} />
              <line x1={180} y1={340} x2={255} y2={340} stroke={R.geo} strokeWidth={4} /><line x1={180} y1={340} x2={180} y2={290} stroke={R.geo} strokeWidth={4} />
            </g>
            {mat > 0 ? <g opacity={mat}>
              <path d="M262,150 h-12 v100 h12 M352,150 h12 v100 h-12" fill="none" stroke={C.text} strokeWidth={4} />
              <text x={307} y={210} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700} textAnchor="middle">4×4</text>
            </g> : null}
          </svg>
        </>},
        {open: o[1], node: <>
          {head('2', 'Where the hand is', R.ok)}
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={60} y1={420} x2={200} y2={340} stroke={R.body} strokeWidth={10} strokeLinecap="round" />
            <line x1={200} y1={340} x2={250} y2={180} stroke={R.body} strokeWidth={9} strokeLinecap="round" />
            <Ar x1={60} y1={420} x2={250} y2={180} c={R.ok} w={5} />
            <circle cx={60} cy={420} r={10} fill={C.bg} stroke={R.body} strokeWidth={4} /><circle cx={200} cy={340} r={9} fill={C.bg} stroke={R.body} strokeWidth={4} />
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center', opacity: fw, ...txt(28, 700, R.ok)}}>forward kinematics</div>
        </>},
        {open: o[2], node: <>
          {head('3', 'The joint angles', R.read)}
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
            <polygon points="70,400 150,220 310,240" fill="none" stroke={R.body} strokeWidth={3} strokeDasharray="8 7" opacity={0.6} />
            <polygon points="70,400 230,410 310,240" fill={rgba(R.body, 0.2)} stroke={R.body} strokeWidth={5} />
            <line x1={70} y1={400} x2={310} y2={240} stroke={R.ok} strokeWidth={3} strokeDasharray="10 8" />
            <Trig x={310} y={240} s={0.6} />
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', gap: 16}}>
            {['2', '1', '0'].map((t, i) => <div key={t} style={{opacity: tags[i], width: 60, height: 56, borderRadius: 10, border: `3px solid ${i === 2 ? C.red : R.read}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, i === 2 ? C.red : R.read, true)}}>{t}</div>)}
          </div>
        </>},
        {open: o[3], node: <>
          {head('4', 'The Jacobian', C.blue)}
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M110,180 h-14 v200 h14 M290,180 h14 v200 h-14" fill="none" stroke={C.text} strokeWidth={4} />
            <Ar x1={160} y1={370} x2={160} y2={200} c={R.geo} w={8} />
            <Ar x1={240} y1={370} x2={240} y2={200} c={C.blue} w={8} />
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', ...txt(24, 600, C.dim)}}>one column per joint</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center', opacity: fast, ...txt(28, 700, C.blue)}}>how fast</div>
        </>},
      ]} />
      <Illus x={MX + 4 * PW - 170} y={MY + PH + 14} at="0.00s" />
      {banner > 0 ? (
        <div style={{position: 'absolute', left: MX, top: 880, width: 4 * PW, opacity: banner, transform: `scaleX(${0.9 + 0.1 * banner})`, borderRadius: 16, background: rgba(R.ok, 0.16), border: `3px solid ${R.ok}`, padding: '16px 0', textAlign: 'center', ...txt(40, 800, C.text)}}>
          Kinematics says <span style={{color: R.ok}}>where the hand goes</span>; the Jacobian says <span style={{color: C.blue}}>how fast</span>.
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2 Title card
const M25: Map = {ox: 820, oy: 860, u: 300};
export const F25: React.FC = () => {
  const S = useS();
  const m = M25;
  const faint = S.ease('0.00s', 14);
  const close = S.ease('0.80s', 20);
  const title = S.ease('1.12s', 16);
  const settle = S.ease('1.44s', 14);
  const {e, h} = fk(1, 1, 0, 90);
  const Hh = P(m, h[0], h[1]), E = P(m, e[0], e[1]), O0 = P(m, 0, 0);
  const g = lerp(900, 34, close);
  const rr = lerp(120, 46, close);
  return (
    <>
      <Svg>
        <g opacity={faint * 0.5}>
          <Grid m={m} x0={-1.6} x1={2.6} y0={-0.4} y1={1.6} labels={false} />
          <Arm m={m} t1={0} t2={90} />
          <Frame2 x={O0[0]} y={O0[1]} len={120} />
          <Frame2 x={E[0]} y={E[1]} ang={0} len={110} />
          <Frame2 x={Hh[0]} y={Hh[1]} ang={90} len={100} />
        </g>
        {close > 0 ? <g opacity={Math.min(1, close * 2)}>
          {[[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy], i) => <line key={i} x1={Hh[0] + dx * g} y1={Math.max(400, Hh[1] + dy * g)} x2={Hh[0] + dx * (g + 1400)} y2={Math.max(400, Hh[1] + dy * (g + 1400))} stroke={'#e8c35a'} strokeWidth={4} />)}
          <circle cx={Hh[0]} cy={Hh[1]} r={rr} fill="none" stroke={'#e8c35a'} strokeWidth={4 + 2 * settle} />
        </g> : null}
      </Svg>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 250, textAlign: 'center', opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{...txt(104, 800, C.text)}}>Where Is the Hand?</div>
      </div>
    </>
  );
};
