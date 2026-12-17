// Scenes for section 7: People in the loop (S7-1, S7-2, S7-3)
import React from 'react';
import {fisheye} from '@remotion/effects/fisheye';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Arm, Fig, Truck, Bot, Console, Sat, lerp, clamp01, mix, txt, Draw} from '../motifs';

// S7-1: a robot's corners rounding off into a vacuum
export const F21: React.FC = () => {
  const S = useS();
  const halt = S.at('7.20s');
  const ft = Math.min(S.f, halt) / 30;
  const gate = S.ease('7.20s', 16);
  const lift = S.ease('10.40s', 24);
  const crawl = S.ease('14.64s', 20);
  const round = S.ease('17.04s', S.at('17.68s') - S.at('17.04s') + 10);
  const BX = 1300, BY = 650, BS = lerp(220, 200, round);
  return (
    <>
      <H color={C.slate} at="0.88s">People</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.6 * lift}}>
        <Svg>
          <g opacity={S.ease('1.52s', 14)}>
            <Arm x={560} y={760} s={2.6} a1={-60 + 25 * Math.sin(ft * 2)} a2={70 + 20 * Math.sin(ft * 2.6)} />
          </g>
          <g opacity={S.ease('1.52s', 14) * (1 - lift)} transform={`translate(0,${-420 * lift})`}>
            {/* fence with a gate on its right side */}
            <path d="M900,560 L900,380 L220,380 L220,860 L900,860 L900,720" fill="none" stroke={C.slate} strokeWidth={5} strokeDasharray="4 10" strokeLinecap="round" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map(k => <line key={k} x1={220 + k * 97} y1={380} x2={220 + k * 97} y2={360} stroke={C.slate} strokeWidth={4} />)}
            <line x1={900} y1={560} x2={900 + 160 * Math.sin(gate * 1.2)} y2={560 + 160 * Math.cos(gate * 1.2)} stroke={S.on('3.76s') ? C.gold : C.slate} strokeWidth={8} strokeLinecap="round" />
            {S.on('3.76s') ? <circle cx={900} cy={560} r={14} fill={C.gold} opacity={S.ease('3.76s', 10)} /> : null}
            <g opacity={gate}><Fig x={1010} y={660} s={1.4} /></g>
          </g>
        </Svg>
        <Lb at="3.76s" x={240} y={880} s={32} c={C.text} out="10.40s">separation</Lb>
        <Lb at="7.20s" x={940} y={480} s={30} c={C.gold} out="10.40s">no entry while it runs</Lb>
      </div>
      {/* harmless by design */}
      <Svg>
        {S.on('12.08s') ? (
          <g opacity={S.ease('12.08s', 14)}>
            {[[1000, 560], [1580, 600], [1060, 880], [1560, 900]].map(([x, y], k) => <Fig key={k} x={x} y={y} s={1.3} />)}
            <rect x={BX - BS / 2} y={BY - BS / 2 * lerp(1, 0.55, round)} width={BS} height={BS * lerp(1, 0.55, round)} rx={lerp(14, BS / 2, round)} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={5} />
            {round > 0.5 ? <ellipse cx={BX} cy={BY - 6} rx={40} ry={16} fill="none" stroke={C.blue} strokeWidth={3} opacity={(round - 0.5) * 2} /> : null}
          </g>
        ) : null}
        {S.on('14.64s') ? (
          <g opacity={S.ease('14.64s', 10)}>
            <path d="M1660,400 A110,110 0 0 1 1880,400" fill="none" stroke={C.line} strokeWidth={14} />
            <line x1={1770} y1={400} x2={1770 + 92 * Math.cos(Math.PI * lerp(1.75, 1.08, crawl))} y2={400 + 92 * Math.sin(Math.PI * lerp(1.75, 1.08, crawl))} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            <circle cx={1770} cy={400} r={9} fill={C.blue} />
          </g>
        ) : null}
      </Svg>
      <Lb at="14.64s" x={1660} y={420} w={220} s={28} c={C.text} center wt={600}>speed: a crawl</Lb>
      <Lb at="12.08s" x={1060} y={300} s={34} c={C.text}>built to be harmless</Lb>
      <Lb at="17.04s" x={BX - 200} y={BY + 110} w={400} s={32} c={C.blue} center>rounded edges</Lb>
    </>
  );
};

// S7-2: a monitor feed swimming through a wide lens (fisheye); one readout shown three wrong ways; the tether cut
const Road: React.FC<{w: number; h: number; t: number}> = ({w, h, t}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={0} width={w} height={h * 0.45} fill="#18233f" />
    <rect x={0} y={h * 0.45} width={w} height={h * 0.55} fill="#1d2438" />
    <path d={`M0,${h * 0.45} L${w * 0.15},${h * 0.32} L${w * 0.3},${h * 0.4} L${w * 0.5},${h * 0.28} L${w * 0.7},${h * 0.38} L${w * 0.85},${h * 0.3} L${w},${h * 0.42} L${w},${h * 0.45} Z`} fill="#26315a" />
    <path d={`M${w * 0.46},${h * 0.45} L${w * 0.54},${h * 0.45} L${w * 0.95},${h} L${w * 0.05},${h} Z`} fill="#3a3f52" />
    {[0, 1, 2, 3].map(k => { const p = ((k + t * 1.5) % 4) / 4; const y = lerp(h * 0.47, h, p * p); return <rect key={k} x={w * 0.5 - 4 - 10 * p} y={y} width={8 + 20 * p} height={6 + 26 * p} fill="#e8d9a0" />; })}
    {[[0.2, 0.8], [0.78, 0.7], [0.3, 0.6], [0.65, 0.92]].map(([x, y], k) => <ellipse key={k} cx={w * x} cy={h * y} rx={18 + 10 * k} ry={8 + 4 * k} fill="#545a6e" />)}
    <rect x={10} y={10} width={120} height={34} rx={6} fill="rgba(0,0,0,0.5)" />
    <text x={22} y={35} fill="#ff6b7a" fontFamily={MONO} fontSize={20} fontWeight={700}>● scout</text>
  </svg>
);
export const F22: React.FC = () => {
  const S = useS();
  const s1out = S.ease('16.40s', 12);
  const MX = 560, MY = 470, MW = 800, MH = 420;
  const f0 = S.at('9.96s'), f1 = S.at('13.00s');
  const fp = clamp01((S.f - f0) / (f1 - f0));
  const fa = S.f >= f0 && S.f <= f1 ? Math.sin(Math.PI * fp) : 0;
  const fxOn = fa > 0.01;
  const cxy: [number, number] = [clamp01(0.5 + 0.12 * Math.sin(fp * 5)), clamp01(0.5 + 0.08 * Math.cos(fp * 4))];
  const tok = S.ease('27.84s', 16);
  const cut = S.ease('28.72s', 10);
  const hit = S.ease('32.56s', S.at('35.28s') - S.at('32.56s'));
  const cardsDim = S.ease('s3', 16);
  const CON = {x: 300, y: 900}, SP0 = {x: 980, y: 720}, AST = {x: 1640, y: 790};
  const sp = {x: lerp(SP0.x, AST.x - 80, hit), y: lerp(SP0.y, AST.y - 20, hit)};
  const cards = [
    {k: '19.68s', t: 'wrong information'},
    {k: '22.40s', t: 'right information, wrong way'},
    {k: '25.12s', t: 'right information, wrong time'},
  ];
  return (
    <>
      <H color={C.red} at="0.30s">Harm isn't only injury</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - s1out}}>
        <Svg>
          {S.on('4.96s') ? (
            <g opacity={S.ease('4.96s', 14)}>
              <path d={`M120,380 ${Array.from({length: 18}, (_, k) => `L${120 + k * 100},${380 + (k % 2 ? 10 : -6)}`).join(' ')}`} fill="none" stroke={C.slate} strokeWidth={4} />
              {[0, 1, 2].map(k => <Truck key={k} x={260 + k * 170} y={350 + (k % 2) * 4} s={1.1} />)}
            </g>
          ) : null}
          {S.on('3.76s') ? <g opacity={S.ease('3.76s', 12)}><Bot x={1120} y={344} s={0.8} /></g> : null}
        </Svg>
        <Lb at="4.96s" x={200} y={410} s={28} c={C.dim} wt={600}>convoy, rough roads</Lb>
        <Lb at="3.76s" x={1050} y={410} s={28} c={C.dim} wt={600}>scout</Lb>
        {S.on('9.00s') ? (
          <div style={{position: 'absolute', left: MX - 18, top: MY - 18, width: MW + 36, height: MH + 36, borderRadius: 16, background: '#05070d', border: `3px solid ${C.line}`, opacity: S.ease('9.00s', 12)}}>
            <Fx x={18} y={18} w={MW} h={MH} effects={fxOn ? [fisheye({fieldOfView: Math.min(Math.PI, 2.6 * fa), center: cxy, radius: 1.3, zoom: 1})] : []}>
              <Road w={MW} h={MH} t={S.f / 30} />
            </Fx>
          </div>
        ) : null}
        {S.on('9.00s') ? <div style={{position: 'absolute', left: MX + MW - 160, top: MY + MH + 30}}><Illus x={0} y={0} at="9.00s" /></div> : null}
        <In at="14.88s" x={MX} y={MY + MH + 26} from="up"><Pill c={C.red} s={30}>sick operators</Pill></In>
      </div>
      {/* the readout, three wrong ways */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.55 * cardsDim}}>
        <In at="16.80s" x={100} y={300} w={340} h={240} from="left">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{...txt(26, 700, C.dim)}}>depth</div>
            <div style={{...txt(64, 800, C.text, true)}}>120 m</div>
            <div style={{...txt(24, 600, C.teal)}}>right</div>
          </div>
        </In>
        <div style={{position: 'absolute', left: 100, top: 560, opacity: S.ease('16.80s', 10)}}><Illus x={0} y={0} t="for example" /></div>
        {cards.map((c, i) => (
          <In key={i} at={c.k} x={520 + i * 450} y={300} w={400} h={240} from="pop">
            <div style={{position: 'relative', width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.red}`, background: rgba(C.panel2, 0.9), overflow: 'hidden'}}>
              {i === 0 ? <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><div style={{...txt(26, 700, C.dim)}}>depth</div><div style={{...txt(64, 800, C.text, true)}}>210 m</div></div> : null}
              {i === 1 ? <div style={{position: 'absolute', inset: 14, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6}}>
                {Array.from({length: 30}, (_, k) => <div key={k} style={{height: 28, borderRadius: 4, background: rgba(C.slate, 0.12 + 0.2 * ((k * 7) % 5) / 5), ...txt(13, 600, k === 17 ? C.dim : rgba(C.slate, 0.4), true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k === 17 ? '120 m' : ''}</div>)}
              </div> : null}
              {i === 2 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28}}>
                <div style={{...txt(56, 800, C.text, true)}}>120 m</div>
                <svg width={80} height={80}><circle cx={40} cy={40} r={34} fill="none" stroke={C.red} strokeWidth={4} /><line x1={40} y1={40} x2={40} y2={14} stroke={C.red} strokeWidth={4} /><line x1={40} y1={40} x2={62} y2={50} stroke={C.red} strokeWidth={4} /></svg>
              </div> : null}
              <div style={{position: 'absolute', right: 12, top: 6, ...txt(36, 800, C.red)}}>✗</div>
            </div>
          </In>
        ))}
        {cards.map((c, i) => <Lb key={i} at={c.k} x={520 + i * 450} y={556} w={400} s={28} c={C.red} center wt={700}>{c.t}</Lb>)}
      </div>
      {/* DART: control handed down for good */}
      {S.on('s3') ? (
        <>
          <Svg>
            <g opacity={S.ease('s3', 14)}>
              <line x1={CON.x + 60} y1={CON.y - 20} x2={lerp(CON.x + 60, CON.x + 110, cut)} y2={lerp(CON.y - 20, CON.y - 40, cut)} stroke={C.slate} strokeWidth={4} opacity={1 - cut} />
              <line x1={lerp(CON.x + 60, CON.x + 130, cut)} y1={lerp(CON.y - 20, CON.y - 46, cut)} x2={sp.x} y2={sp.y} stroke={C.slate} strokeWidth={4} opacity={1 - 0.7 * cut} />
              <Console x={CON.x} y={CON.y} s={0.8} />
              {cut > 0 ? <text x={CON.x + 96} y={CON.y - 56} fill={C.red} fontSize={34} fontWeight={800} fontFamily="sans-serif" opacity={cut}>✂</text> : null}
              {hit > 0 ? <line x1={SP0.x} y1={SP0.y} x2={sp.x} y2={sp.y} stroke={C.blue} strokeWidth={3} strokeDasharray="10 8" /> : null}
              <path d={`M${AST.x - 70},${AST.y} C${AST.x - 70},${AST.y - 70} ${AST.x + 60},${AST.y - 80} ${AST.x + 70},${AST.y - 10} C${AST.x + 80},${AST.y + 60} ${AST.x - 40},${AST.y + 80} ${AST.x - 70},${AST.y} Z`} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
              <Sat x={sp.x} y={sp.y} s={1.1} />
              {tok > 0 && tok < 1 ? <rect x={lerp(CON.x + 60, SP0.x, tok) - 26} y={lerp(CON.y - 20, SP0.y, tok) - 16} width={52} height={32} rx={8} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={3} /> : null}
              {tok >= 1 ? <rect x={sp.x - 26} y={sp.y - 64} width={52} height={32} rx={8} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={3} /> : null}
              {S.on('35.28s') ? <circle cx={AST.x - 70} cy={AST.y - 10} r={30 + 40 * S.ease('35.28s', 10)} fill="none" stroke={C.amber} strokeWidth={4} opacity={1 - 0.6 * S.ease('35.28s', 14)} /> : null}
            </g>
          </Svg>
          <Lb at="27.84s" x={440} y={900} s={28} c={C.gold}>control, handed down</Lb>
          <Lb at="29.84s" x={1060} y={640} s={34} c={C.text}>DART: final approach</Lb>
          <Lb at="35.28s" x={AST.x - 110} y={AST.y + 90} w={220} s={30} c={C.amber} center>impact</Lb>
          <Lb at="s3" x={CON.x - 80} y={CON.y + 44} w={160} s={24} c={C.slate} center wt={600}>ground</Lb>
        </>
      ) : null}
    </>
  );
};

// S7-3: a delivery route that writes its obligations as it reaches them
export const F23: React.FC = () => {
  const S = useS();
  const RT = [[160, 400], [560, 360], [960, 410], [1360, 360], [1700, 400]];
  const legs = S.ease('5.20s', S.at('7.92s') - S.at('5.20s'));
  const broke = S.ease('7.92s', 14);
  const rp = legs * (RT.length - 2) + broke * 0.6;
  const at = (u: number) => { const i = Math.min(RT.length - 2, Math.floor(u)), f = u - i; return {x: lerp(RT[i][0], RT[i + 1][0], f), y: lerp(RT[i][1], RT[i + 1][1], f)}; };
  const rb = at(rp);
  const stepE = S.ease('19.52s', 18);
  const SX = 1040, SY = 860; // street (s3)
  const dv = S.lin('22.08s', S.at('29.12s') - S.at('22.08s'));
  const dx = lerp(1080, 1700, dv);
  const weave = Math.abs(dx - 1380) < 120 ? -60 * Math.cos(((dx - 1380) / 120) * Math.PI / 2) : 0;
  return (
    <>
      <H color={C.slate} at="0.00s">Bystanders</H>
      {/* the hitchhiking robot */}
      <Svg>
        {S.on('0.80s') ? <g opacity={S.ease('0.80s', 12)}>{[1, 2, 3].map(k => <Fig key={k} x={RT[k][0]} y={RT[k][1] - 70} s={0.9} />)}</g> : null}
        {S.on('3.44s') ? (
          <g opacity={S.ease('3.44s', 12)}>
            <path d={`M${RT.map(p => p.join(',')).join(' L')}`} fill="none" stroke={C.line} strokeWidth={4} strokeDasharray="10 10" />
            {legs > 0 ? <path d={`M${RT.slice(0, Math.floor(rp) + 1).map(p => p.join(',')).join(' L')} L${rb.x},${rb.y}`} fill="none" stroke={C.green} strokeWidth={6} /> : null}
            {broke > 0.5 ? (
              <g>
                <path d={`M${RT[3][0] + 20},${RT[3][1] - 20} l20,40 l-14,0 l20,40`} fill="none" stroke={C.red} strokeWidth={5} />
                {[[-30, 10], [10, 24], [40, -6], [-6, -20]].map(([ex, ey], k) => <rect key={k} x={RT[3][0] + 120 + ex * broke * 1.5} y={RT[3][1] + 10 + ey * broke} width={16} height={12} rx={2} fill={C.blue} transform={`rotate(${k * 40} ${RT[3][0] + 120} ${RT[3][1]})`} />)}
              </g>
            ) : <Bot x={rb.x} y={rb.y - 30} s={0.7} />}
          </g>
        ) : null}
      </Svg>
      <Lb at="5.20s" x={420} y={430} s={28} c={C.green} wt={600}>carried by kind strangers</Lb>
      <Lb at="7.92s" x={1430} y={430} s={28} c={C.red}>✗ destroyed</Lb>
      {/* on stage */}
      <Svg>
        {S.on('s2') ? (
          <g opacity={S.ease('s2', 14)}>
            <rect x={140} y={600} width={700} height={170} fill={rgba(C.panel2, 0.8)} />
            <line x1={140} y1={770} x2={840} y2={770} stroke={mix(C.slate, C.red, S.ease('19.52s', 10))} strokeWidth={7} />
            <Bot x={lerp(480, 620, stepE)} y={lerp(700, 735, stepE)} s={1} />
            {S.on('15.60s') ? <g opacity={S.ease('15.60s', 10)}>{[0, 1].map(k => <Fig key={k} x={190 + k * 50} y={690} s={0.75} />)}</g> : null}
            {S.on('16.24s') ? <g opacity={S.ease('16.24s', 10)}>{[0, 1].map(k => <Fig key={k} x={330 + k * 60} y={700} s={0.75} />)}</g> : null}
            {S.on('16.96s') ? <g opacity={S.ease('16.96s', 10)}>{[0, 1, 2, 3, 4].map(k => <Fig key={k} x={250 + k * 110} y={880} s={0.75} />)}</g> : null}
          </g>
        ) : null}
      </Svg>
      <In at="12.16s" x={560} y={540} from="pop"><div style={{borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), padding: '8px 18px', ...txt(30, 700, C.gold)}}>emotion = <span style={{color: C.dim}}>?</span></div></In>
      <Lb at="10.80s" x={140} y={540} s={30} c={C.text}>on stage</Lb>
      <Lb at="15.60s" x={150} y={612} s={22} c={C.slate} wt={600}>crew</Lb>
      <Lb at="16.24s" x={330} y={612} s={22} c={C.slate} wt={600}>cast</Lb>
      <Lb at="16.96s" x={140} y={930} s={24} c={C.slate} wt={600}>audience</Lb>
      <Lb at="19.52s" x={560} y={780} s={26} c={C.red}>the edge</Lb>
      {/* the delivery robot's street */}
      <Svg>
        {S.on('s3') ? (
          <g opacity={S.ease('s3', 14)}>
            <line x1={SX} y1={SY - 110} x2={1800} y2={SY - 110} stroke={C.line} strokeWidth={4} />
            <line x1={SX} y1={SY + 60} x2={1800} y2={SY + 60} stroke={C.line} strokeWidth={4} />
            {S.on('23.20s') ? <g opacity={S.ease('23.20s', 10)}>{[0, 1, 2, 3].map(k => <rect key={k} x={1180 + k * 26} y={SY - 100} width={14} height={150} fill={rgba(C.slate, 0.3)} />)}<rect x={1160} y={SY - 230} width={36} height={70} rx={6} fill={C.bg} stroke={C.slate} strokeWidth={3} /><circle cx={1178} cy={SY - 212} r={10} fill={C.red} opacity={0.4} /><circle cx={1178} cy={SY - 184} r={10} fill={C.green} /></g> : null}
            {S.on('24.72s') ? <g opacity={S.ease('24.72s', 10)}><Fig x={1380 + 10 * Math.sin(S.f / 6)} y={SY - 30} s={0.8} r={8 * Math.sin(S.f / 8)} /><Fig x={1430 + 10 * Math.cos(S.f / 7)} y={SY - 20} s={0.8} r={-8 * Math.sin(S.f / 9)} /></g> : null}
            {S.on('26.48s') ? <line x1={dx + 50} y1={SY + 20 + weave} x2={dx + 260} y2={SY + 20 + weave} stroke={C.blue} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" opacity={S.ease('26.48s', 10) * (1 - S.ease('29.12s', 10))} /> : null}
            <Bot x={dx} y={SY + 20 + weave + 10} s={0.9} box />
            {S.on('28.24s') ? <g opacity={S.ease('28.24s', 10)} transform={`translate(${dx - 10},${SY + weave - 30})`}><rect x={0} y={0} width={20} height={16} rx={3} fill={C.gold} /><path d="M4,0 L4,-8 A6,6 0 0 1 16,-8 L16,0" fill="none" stroke={C.gold} strokeWidth={3} /></g> : null}
            {S.on('29.12s') ? <line x1={1740} y1={SY - 110} x2={1740} y2={SY + 60} stroke={C.green} strokeWidth={6} opacity={S.ease('29.12s', 10)} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="21.60s" x={SX} y={SY - 290} s={30} c={C.text}>delivery robot</Lb>
      <Lb at="23.20s" x={1210} y={SY + 74} s={24} c={C.text} wt={600}>traffic laws</Lb>
      <Lb at="24.72s" x={1350} y={SY - 160} s={24} c={C.text} wt={600}>drunk patrons</Lb>
      <Lb at="26.48s" x={1520} y={SY + 74} s={24} c={C.text} wt={600}>predictable</Lb>
      <Lb at="28.24s" x={1590} y={SY - 160} s={24} c={C.gold} wt={600}>locked: no theft</Lb>
      <Lb at="29.12s" x={1560} y={SY + 110} w={240} s={28} c={C.green} right>harm no one</Lb>
    </>
  );
};
