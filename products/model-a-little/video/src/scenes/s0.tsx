// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, FONT, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, clamp01, useP, Badge, ChipG, CH_C, Probe, Loop, LoopG, loopPt, ST_U, TickG, Quote, Words, MiniCard, Tx} from '../motifs';

// ---------------------------------------------------------------- S0-1 Out of harm's way
export const F01: React.FC = () => {
  const S = useS();
  const P = useP();
  const X0 = 100, X1 = 1820;
  const B = [{y: 50, n: 'sky'}, {y: 300, n: 'ground'}, {y: 550, n: 'orbit'}];
  const BH = 230;
  const bandIn = P.s('0.00s');
  const dimB = 1 - 0.67 * P.e('s4', 16);
  // sky: drone
  const dIn = P.s('s1');
  const route = P.e('3.68s', 12);
  const fly = P.e('3.68s', 18);
  const dx = lerp(420, 1480, fly), dy = B[0].y + 100 - 26 * Math.sin(Math.PI * fly);
  const drop = P.e('4.00s', 14, 8);
  // ground: tracked vehicle
  const vIn = P.e('s2', 16);
  const roll = P.e('6.16s', 30);
  const gY = B[1].y + 150;
  const path = (u: number) => {
    const x = lerp(430, 1180, u);
    const y = gY - 70 * Math.exp(-Math.pow((x - 820) / 130, 2));
    return {x, y};
  };
  const vp = path(roll);
  const sweep = P.e('7.28s', 14);
  const mines = P.s('7.68s');
  // orbit
  const oIn = P.e('s3', 18);
  const dock = P.e('9.96s', 24);
  const swap = P.e('9.96s', 16, 22);
  const geo = P.e('11.04s', 16);
  const nop = P.e('12.80s', 12);
  // the people lifted out
  const lift = P.e('17.72s', 30);
  const badgeAt = (i: number) => {
    const sx = 200, sy = B[i].y + 95;
    const tx = 210 + i * 130, ty = 870;
    const q = i === 2 ? P.e('17.72s', 30, 6) : lift;
    return {x: lerp(sx, tx, q), y: lerp(sy, ty, q) - 40 * Math.sin(Math.PI * q)};
  };
  const quoteP = P.l('24.00s', Math.round((26.72 - 24.0) * 30));
  const und = P.e('26.72s', 12);
  return (
    <>
      <Svg>
        <defs>
          {B.map((b, i) => <clipPath key={i} id={`band${i}`}><rect x={X0} y={b.y} width={X1 - X0} height={BH} rx={22} /></clipPath>)}
        </defs>
        <g opacity={dimB}>
          {B.map((b, i) => (
            <g key={i} opacity={bandIn} transform={`translate(${(1 - bandIn) * -40 * (i + 1)},0)`}>
              <rect x={X0} y={b.y} width={X1 - X0} height={BH} rx={22} fill={rgba(C.panel, 0.85)} stroke={rgba(C.amber, 0.6)} strokeWidth={2.5} />
              <Tx x={X0 + 26} y={b.y + 40} s={24} c={C.dim} w={700}>{b.n.toUpperCase()}</Tx>
            </g>
          ))}
          {/* sky */}
          <g clipPath="url(#band0)">
            {[[640, 120, 70], [1260, 90, 90], [1700, 150, 60]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={B[0].y + y} rx={r * 1.8} ry={r * 0.45} fill={rgba('#ffffff', 0.04)} />)}
            {route > 0 ? <path d={`M420,${B[0].y + 100} Q950,${B[0].y + 74} 1480,${B[0].y + 100}`} fill="none" stroke={rgba(C.blue, 0.7)} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" opacity={route} /> : null}
            {drop > 0 ? <g transform={`translate(1480,${B[0].y + 120 + 70 * drop})`}><rect x={-20} y={-16} width={40} height={32} rx={4} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={3} /><line x1={-20} y1={0} x2={20} y2={0} stroke={C.slate} strokeWidth={2} /></g> : null}
            {dIn > 0 ? (
              <g transform={`translate(${dx},${dy}) scale(${0.6 + 0.4 * dIn})`} opacity={dIn}>
                <rect x={-26} y={-10} width={52} height={20} rx={8} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3.5} />
                {[-48, 48].map(ox => <g key={ox}><line x1={ox * 0.5} y1={-6} x2={ox} y2={-18} stroke={C.blue} strokeWidth={3.5} /><ellipse cx={ox} cy={-20} rx={26} ry={5} fill={rgba(C.blue, 0.25)} stroke={C.blue} strokeWidth={2.5} /></g>)}
                {drop <= 0 ? <rect x={-12} y={10} width={24} height={18} rx={3} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2.5} /> : null}
              </g>
            ) : null}
          </g>
          {/* ground */}
          <g clipPath="url(#band1)">
            <line x1={X0} y1={gY + 40} x2={X1} y2={gY + 40} stroke={rgba(C.slate, 0.35)} strokeWidth={3} />
            {vIn > 0 ? <>
              <path d={`M840,${gY + 22} q 34,-56 76,-8 q 20,18 -4,30 z`} transform="translate(-60,0)" fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} opacity={vIn} />
              {roll > 0 ? <path d={Array.from({length: 31}, (_, k) => { const q = path((k / 30) * roll); return `${k ? 'L' : 'M'}${q.x},${q.y + 10}`; }).join(' ')} fill="none" stroke={rgba(C.blue, 0.5)} strokeWidth={3} strokeDasharray="6 8" /> : null}
              {sweep > 0 ? <path d={`M${vp.x + 50},${vp.y - 4} A150,150 0 0 1 ${vp.x + 50 + 150 * Math.cos(-0.5 + sweep)},${vp.y - 4 + 150 * Math.sin(-0.5 + sweep)}`} fill="none" stroke={rgba(C.blue, 0.8)} strokeWidth={3} strokeDasharray="6 6" /> : null}
              {sweep > 0 ? <path d={`M${vp.x + 50},${vp.y - 4} L${vp.x + 50 + 150 * Math.cos(-0.5)},${vp.y - 4 + 150 * Math.sin(-0.5)} A150,150 0 0 1 ${vp.x + 50 + 150 * Math.cos(-0.5 + sweep)},${vp.y - 4 + 150 * Math.sin(-0.5 + sweep)} Z`} fill={rgba(C.blue, 0.12)} /> : null}
              <g transform={`translate(${lerp(300, vp.x, vIn)},${vp.y})`} opacity={vIn}>
                <rect x={-50} y={-34} width={100} height={30} rx={8} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3.5} />
                <rect x={-56} y={-4} width={112} height={24} rx={12} fill="none" stroke={C.blue} strokeWidth={3.5} />
                {[-36, -12, 12, 36].map(o => <circle key={o} cx={o} cy={8} r={6} fill={C.blue} />)}
                <line x1={20} y1={-34} x2={34} y2={-52} stroke={C.blue} strokeWidth={3} />
              </g>
              {mines > 0 ? [1300, 1400].map((mx, i) => (
                <g key={i} opacity={mines}>
                  <circle cx={mx} cy={gY + 56} r={10 + 18 * (1 - mines)} fill="none" stroke={C.red} strokeWidth={3} opacity={1 - mines * 0.6} />
                  <circle cx={mx} cy={gY + 56} r={9} fill={C.red} />
                  <Tx x={mx} y={gY + 22} s={24} c={C.red} w={700} a="middle">mine</Tx>
                </g>
              )) : null}
            </> : null}
          </g>
          {/* orbit */}
          <g clipPath="url(#band2)">
            {oIn > 0 ? <g opacity={oIn}>
              <circle cx={960} cy={B[2].y + BH + 1900} r={1980} fill={rgba(C.blue, 0.1)} stroke={rgba(C.blue, 0.55)} strokeWidth={4} />
              <path d={`M${X0},${B[2].y + 140} Q960,${B[2].y + 40} ${X1},${B[2].y + 140}`} fill="none" stroke={rgba(C.dim, 0.6)} strokeWidth={3} strokeDasharray="10 10" />
              {/* satellite */}
              <g transform={`translate(1160,${B[2].y + 88})`}>
                <rect x={-24} y={-20} width={48} height={40} rx={6} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} />
                <rect x={-104} y={-12} width={72} height={24} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={2.5} />
                <rect x={32} y={-12} width={72} height={24} fill={swap > 0.5 ? rgba(C.blue, 0.35) : rgba(C.red, 0.2)} stroke={swap > 0.5 ? C.blue : C.red} strokeWidth={2.5} transform={`translate(0,${swap > 0 && swap < 1 ? -30 * Math.sin(Math.PI * swap) : 0})`} />
              </g>
              {/* servicer */}
              <g transform={`translate(${lerp(640, 1000, dock)},${B[2].y + 88})`}>
                <rect x={-30} y={-22} width={60} height={44} rx={8} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3.5} />
                <line x1={30} y1={0} x2={56} y2={0} stroke={C.blue} strokeWidth={4} />
                <rect x={-82} y={-10} width={46} height={20} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={2.5} />
              </g>
            </g> : null}
            {geo > 0 ? <Tx x={1500} y={B[2].y + 118} s={28} c={C.dim} w={600} a="middle" o={geo} it>geosynchronous orbit</Tx> : null}
          </g>
          {/* the people */}
          {[0, 1, 2].map(i => {
            const b = badgeAt(i);
            return <Badge key={i} x={b.x} y={b.y} r={22} dash={i === 2 && nop > 0.5} o={1} />;
          })}
          {nop > 0 ? <Tx x={290} y={B[2].y + 108} s={28} c={C.dim} w={600} o={nop * (1 - lift)} it>no person could go</Tx> : null}
          {/* the calm strip */}
          {lift > 0 ? <g opacity={lift}>
            <rect x={X0} y={810} width={X1 - X0} height={186} rx={22} fill={rgba(C.green, 0.05)} stroke={rgba(C.green, 0.35)} strokeWidth={2} />
          </g> : null}
          {lift > 0.6 ? <Tx x={600} y={928} s={36} c={C.green} w={700} o={(lift - 0.6) / 0.4} it>out of harm's way</Tx> : null}
        </g>
      </Svg>
      <In at="14.88s" x={1150} y={884} from="up" dim="s4"><span style={{...txt(32, 700, C.blue), padding: '6px 18px', border: `2px solid ${rgba(C.blue, 0.6)}`, borderRadius: 12, background: rgba(C.blue, 0.12)}}>faster</span></In>
      <In at="15.68s" x={1370} y={884} from="up" dim="s4"><span style={{...txt(32, 700, C.blue), padding: '6px 18px', border: `2px solid ${rgba(C.blue, 0.6)}`, borderRadius: 12, background: rgba(C.blue, 0.12)}}>cheaper</span></In>
      {S.f < S.at('s4') + 10 ? <div style={{opacity: 1 - P.l('s4', 10)}}><Illus x={1610} y={66} at="0.00s" d={10} /></div> : null}
      <In at="s4" x={300} y={250} w={1320} from="pop">
        <MiniCard c={C.red} pad="44px 60px" style={{boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          <Quote s={56} q={<span>“<Words t="No good can come from autonomy without proper" p={quoteP} />{quoteP >= 0.999 ? ' ' : ''}<span style={{opacity: P.l('26.72s', 6), borderBottom: `6px solid ${rgba(C.green, und)}`, paddingBottom: 2}}>assurance.”</span></span>} />
          <div style={{...txt(32, 600, C.dim), marginTop: 26, opacity: P.l('20.08s', 10)}}>a 2020 U.S. research report</div>
        </MiniCard>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Four challenges
const G2: LoopG = {cx: 960, cy: 600, w: 1400, h: 600, r: 130};
export const F02: React.FC = () => {
  const S = useS();
  const P = useP();
  const sockX = [360, 760, 1160, 1560], sockY = 560;
  const cues = ['s1', 's2', 's3', 's4'];
  const labAt = ['5.04s', '8.88s', '13.52s', '17.04s'];
  const labs = ['write down what it must do', 'stay safe when the world changes', 'trust what it learned', 'choose how to build it'];
  const sockIn = P.s('2.32s');
  const loopP = P.e('21.12s', 30);
  const glide = (i: number) => P.e('23.60s', 26, i * 3);
  const st = [0, 1, 2, 3].map(i => loopPt(G2, ST_U[i]));
  const labO = 1 - P.l('23.60s', 10);
  return (
    <>
      <In at="0.00s" x={0} y={70} w={1920} from="fade"><div style={{textAlign: 'center', ...txt(46, 800, C.text)}}>Model a Little</div></In>
      <Svg>
        <Loop g={G2} p={loopP} o={0.5} />
        {sockIn > 0 ? sockX.map((x, i) => <circle key={i} cx={x} cy={sockY} r={62} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={4} strokeDasharray="10 8" opacity={sockIn * (1 - glide(i))} />) : null}
        {cues.map((k, i) => {
          if (!S.on(k)) return null;
          const dropP = Math.min(1, S.sp(k, 0, {damping: 12}));
          const g = glide(i);
          const x = lerp(sockX[i], st[i].x, g), y = lerp(sockY - 160 * (1 - dropP), st[i].y, g);
          return <ChipG key={i} x={x} y={y} n={i + 1} r={lerp(52, 40, g)} o={clamp01(dropP * 2)} />;
        })}
        {/* model card and tick beside station 1, the probe beside station 2 */}
        <TickG x={st[0].x + 160} y={st[0].y + 92} p={P.e('26.40s', 12)} c={C.violet} />
        {S.on('28.80s') ? <Probe x={st[1].x + 96} y={st[1].y - 70} s={1.1} o={P.l('28.80s', 8)} pulse={P.l('29.36s', 22)} stem={1} /> : null}
      </Svg>
      {labs.map((t, i) => (
        <In key={i} at={labAt[i]} x={sockX[i] - 190} y={sockY + 84} w={380} from="up">
          <div style={{textAlign: 'center', ...txt(30, 600, CH_C[i]), whiteSpace: 'normal', opacity: labO}}>{t}</div>
        </In>
      ))}
      <In at="24.64s" x={st[0].x - 60} y={st[0].y + 60} w={180} from="pop">
        <MiniCard c={C.violet} pad="10px 14px"><div style={{...txt(28, 700, C.violet), textAlign: 'center'}}>model</div></MiniCard>
      </In>
    </>
  );
};
