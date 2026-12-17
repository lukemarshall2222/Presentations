// Scenes for section 5: ④ Choosing a process (S5-1, S5-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, clamp01, mix, useP, useClock, Tx, TickG, MiniCard, Lbl, ChalHead} from '../motifs';

// ---------------------------------------------------------------- S5-1 A short history of process
export const F25: React.FC = () => {
  const S = useS();
  const P = useP();
  const t = useClock();
  const AY = 900;
  const axis = P.e('3.92s', 30);
  const ticks: [string, number][] = [['to the late 1980s', 360], ['1988', 860], ['2000', 1340], ['now', 1700]];
  const row = P.e('8.16s', 18);
  const toV = P.e('17.36s', 26);
  const toLoops = P.e('42.32s', 26);
  const to8 = P.e('52.00s', 28);
  const ROW = [0, 1, 2, 3, 4].map(i => ({x: 150 + i * 105, y: 470}));
  const VV = [{x: 680, y: 380}, {x: 760, y: 520}, {x: 860, y: 660}, {x: 960, y: 520}, {x: 1040, y: 380}];
  const LP = [0, 1, 2, 3, 4].map(i => ({x: 1100 + i * 80, y: 560}));
  const pos = (i: number) => {
    const a = ROW[i], b = VV[i], c = LP[i];
    const x = toLoops > 0 ? lerp(b.x, c.x, toLoops) : lerp(a.x, b.x, toV);
    const y = toLoops > 0 ? lerp(b.y, c.y, toLoops) : lerp(a.y, b.y, toV);
    return {x, y};
  };
  const pages = (i: number) => P.e('10.96s', 10, i * 6);
  const models = (i: number) => P.e('21.84s', 10, i * 6);
  const spiral = P.e('28.96s', 26);
  const risk = P.e('32.80s', 12);
  const clock = P.e('37.04s', 12);
  const pile = P.e('39.04s', 20);
  const rel = (i: number) => P.e('43.68s', 8, i * 5);
  const boxO = 1 - toLoops;
  const loopO = toLoops * (1 - to8);
  return (
    <>
      <ChalHead n={4} cap="which process? with formal methods?" capAt="3.92s" />
      <Svg>
        {axis > 0 ? <g>
          <line x1={140} y1={AY} x2={lerp(140, 1800, axis)} y2={AY} stroke={C.dim} strokeWidth={4} strokeLinecap="round" />
          {ticks.map(([l, x], i) => axis * 1660 + 140 > x ? <g key={i}><line x1={x} y1={AY - 12} x2={x} y2={AY + 12} stroke={C.dim} strokeWidth={4} /><Tx x={x} y={AY + 50} s={30} c={C.text} w={700} a="middle">{l}</Tx></g> : null)}
        </g> : null}
        {/* phase boxes: a row, then a V */}
        {row > 0 && boxO > 0 ? <g opacity={row * boxO}>
          {[0, 1, 2, 3].map(i => { const a = pos(i), b = pos(i + 1); return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.slate} strokeWidth={4} />; })}
          {toV > 0.5 ? [[0, 4], [1, 3]].map(([a, b], k) => { const A = pos(a), B = pos(b); return <g key={k} opacity={(toV - 0.5) * 2}><line x1={A.x + 50} y1={A.y} x2={B.x - 50} y2={B.y} stroke={C.violet} strokeWidth={3} strokeDasharray="8 7" /><polygon points={`${B.x - 46},${B.y} ${B.x - 62},${B.y - 8} ${B.x - 62},${B.y + 8}`} fill={C.violet} /></g>; }) : null}
          {[0, 1, 2, 3, 4].map(i => {
            const p = pos(i);
            const pg = pages(i), md = models(i);
            return <g key={i}>
              {pg > 0 ? <g opacity={pg * (1 - toV)} transform={`translate(0,${60 * pg})`}><rect x={p.x - 22} y={p.y + 30} width={44} height={56} rx={4} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={2.5} /><line x1={p.x - 12} y1={p.y + 46} x2={p.x + 12} y2={p.y + 46} stroke={C.slate} strokeWidth={2} /><line x1={p.x - 12} y1={p.y + 58} x2={p.x + 12} y2={p.y + 58} stroke={C.slate} strokeWidth={2} /></g> : null}
              <rect x={p.x - 44} y={p.y - 30} width={88} height={60} rx={12} fill={C.panel2} stroke={C.slate} strokeWidth={3.5} />
              {md > 0 ? <g opacity={md}>
                <rect x={p.x - 30} y={p.y - 20} width={60} height={40} rx={6} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={2.5} />
                {Array.from({length: i + 1}, (_, k) => <line key={k} x1={p.x - 22} y1={p.y - 12 + k * 7} x2={p.x + 22 - (k % 2) * 10} y2={p.y - 12 + k * 7} stroke={C.violet} strokeWidth={2} />)}
              </g> : null}
            </g>;
          })}
        </g> : null}
        {/* the spiral */}
        {spiral > 0 ? <g opacity={spiral * (1 - toLoops)}>
          <path d={Array.from({length: Math.round(120 * spiral)}, (_, k) => { const a = k / 120 * Math.PI * 6; const r = 8 + k * 0.62; return `${k ? 'L' : 'M'}${1290 + r * Math.cos(a)},${560 + r * Math.sin(a)}`; }).join(' ')} fill="none" stroke={C.slate} strokeWidth={3.5} />
          {risk > 0 ? [1, 2, 3].map(k => { const a = k * Math.PI * 2 - 0.6; const r = 8 + (k * 40) * 0.62 * 0.95 * 1.0; const R = 8 + (k * 40 - 10) * 0.62; return <polygon key={k} points="0,-12 11,8 -11,8" fill={C.amber} opacity={risk} transform={`translate(${1290 + R * Math.cos(a) * 1.0},${560 + R * Math.sin(a)})`} />; }) : null}
        </g> : null}
        {/* the red clock and the pile of pages */}
        {clock > 0 ? <g opacity={clock * (1 - toLoops)}>
          <circle cx={VV[4].x + 70} cy={VV[4].y - 50} r={26} fill="none" stroke={C.red} strokeWidth={4} />
          <line x1={VV[4].x + 70} y1={VV[4].y - 50} x2={VV[4].x + 70} y2={VV[4].y - 66} stroke={C.red} strokeWidth={4} /><line x1={VV[4].x + 70} y1={VV[4].y - 50} x2={VV[4].x + 82} y2={VV[4].y - 44} stroke={C.red} strokeWidth={4} />
        </g> : null}
        {pile > 0 ? <g opacity={1 - toLoops}>{Array.from({length: Math.round(8 * pile)}, (_, k) => <rect key={k} x={VV[4].x + 40 + (k % 2) * 6} y={VV[4].y + 150 - k * 14} width={64} height={12} rx={3} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} />)}</g> : null}
        {/* small fast loops */}
        {loopO > 0 ? LP.map((q, i) => {
          const a = t * 6 + i;
          return <g key={i} opacity={loopO}>
            <circle cx={q.x + 150} cy={q.y} r={30} fill="none" stroke={C.teal} strokeWidth={4} />
            <circle cx={q.x + 150 + 30 * Math.cos(a)} cy={q.y + 30 * Math.sin(a)} r={6} fill={C.teal} />
            {rel(i) > 0 ? <rect x={q.x + 140} y={q.y + 40 + 40 * rel(i)} width={20} height={20} rx={4} fill={C.blue} opacity={rel(i)} /> : null}
          </g>;
        }) : null}
        {/* figure-eight over now */}
        {to8 > 0 ? <g opacity={to8}>
          <path d="M1700,560 C1620,460 1500,460 1500,560 C1500,660 1620,660 1700,560 C1780,460 1900,460 1900,560" fill="none" stroke={C.teal} strokeWidth={0} />
          <path d={`M1700,560 C${lerp(1660, 1600, to8)},470 1520,480 1520,560 C1520,640 1600,650 1700,560 C1780,470 1860,480 1860,560 C1860,640 1780,650 1700,560`} fill="none" stroke={C.teal} strokeWidth={5} />
          <rect x={1740} y={530} width={80} height={60} rx={10} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
          <circle cx={1700 + 160 * Math.cos(t * 2)} cy={560 + 70 * Math.sin(t * 4)} r={0} fill={C.teal} />
        </g> : null}
      </Svg>
      <Lbl at="8.16s" out="17.36s" x={140} y={380} w={560} s={32} c={C.slate} wt={800}>waterfall</Lbl>
      <Lbl at="14.32s" x={210} y={790} w={300} a="center" s={30} c={C.slate} wt={700} it>document-driven</Lbl>
      <Lbl at="17.36s" out="42.32s" x={560} y={268} w={600} a="center" s={32} c={C.slate} wt={800}>V model</Lbl>
      <Lbl at="21.84s" out="42.32s" x={460} y={720} w={800} a="center" s={28} c={C.violet} wt={700}>model-based systems engineering</Lbl>
      <Lbl at="27.52s" x={710} y={790} w={300} a="center" s={30} c={C.violet} wt={700} it>model-driven</Lbl>
      <Lbl at="28.96s" out="42.32s" x={1190} y={410} w={200} a="center" s={30} c={C.slate} wt={800}>spiral</Lbl>
      <Lbl at="32.80s" out="42.32s" x={1350} y={690} s={26} c={C.amber} wt={700}>risk</Lbl>
      <Lbl at="37.04s" out="42.32s" x={1130} y={300} w={400} s={28} c={C.red} wt={700} it>working code too late</Lbl>
      <Lbl at="42.32s" out="52.00s" x={1180} y={420} w={480} s={32} c={C.teal} wt={800}>agile</Lbl>
      <Lbl at="43.68s" out="52.00s" x={1180} y={660} w={480} s={26} c={C.blue} it>small releases</Lbl>
      <Lbl at="49.52s" x={1190} y={790} w={300} a="center" s={30} c={C.teal} wt={700} it>test-driven</Lbl>
      <Lbl at="52.00s" d={10} x={1720} y={604} w={140} a="center" s={22} c={C.blue}>running system</Lbl>
      <Lbl at="55.44s" x={1560} y={790} w={280} a="center" s={30} c={C.teal} wt={800}>DevOps</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 Formal methods, inside models
export const F26: React.FC = () => {
  const S = useS();
  const P = useP();
  const RX = 700, RY = 580, RR = 230;
  const ring = P.e('1.20s', 18);
  const docsDash = P.e('7.44s', 14);
  const nest = P.e('25.84s', 14);
  const flip = P.e('35.84s', 34);
  const ang = 180 * flip;
  const back = ang > 90;
  const bar = P.e('42.56s', 30);
  const clip = P.e('47.36s', 18);
  const shrink = P.e('53.04s', 20);
  const tagPos = [{x: RX - 520, y: RY - 200}, {x: RX + 140, y: RY - 300}, {x: RX + 210, y: RY + 220}];
  const tagEnd = [{x: RX - 300, y: RY + 260}, {x: RX - 90, y: RY + 260}, {x: RX + 120, y: RY + 260}];
  const tags = ['incremental', 'short cycles', 'early feedback'];
  const leftCol = (1 - P.l('s4', 12));
  return (
    <>
      {/* the agile ring and its contents: turns over in 3D on "flips" */}
      {ring > 0 ? (
        <div style={{position: 'absolute', left: RX - 320, top: RY - 280, width: 640, height: 560, perspective: 1600}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ang}deg)`, opacity: ring}}>
            {/* front: agile */}
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}>
              <svg width={640} height={560}><circle cx={320} cy={280} r={RR} fill={rgba(C.teal, 0.05)} stroke={C.teal} strokeWidth={6} /><polygon points="320,44 300,34 302,58" fill={C.teal} transform="rotate(0)" /></svg>
              <div style={{position: 'absolute', left: 0, top: 70, width: 640, textAlign: 'center', ...txt(34, 800, C.teal)}}>agile</div>
              {['requirements', 'specifications', 'models'].map((d, i) => (
                <div key={i} style={{position: 'absolute', left: 130 + i * 128, top: 150, width: 116, height: 130, borderRadius: 8, border: `3px ${docsDash > 0.5 ? 'dashed' : 'solid'} ${rgba(C.violet, 1 - 0.5 * docsDash)}`, background: rgba(C.violet, 0.14 * (1 - docsDash))}}>
                  <div style={{position: 'absolute', left: -30, right: -30, top: 136 + (i % 2) * 30, textAlign: 'center', ...txt(24, 700, rgba(C.violet, 1 - 0.4 * docsDash))}}>{d}</div>
                </div>
              ))}
              {nest > 0 ? <div style={{position: 'absolute', left: 200, top: 362, width: 240, height: 76, borderRadius: 14, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.2), opacity: nest, transform: `scale(${0.7 + 0.3 * nest})`, ...txt(30, 800, C.violet), textAlign: 'center', lineHeight: '70px'}}>formal methods</div> : null}
            </div>
            {/* back: MBSE */}
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}>
              <div style={{position: 'absolute', left: 20, top: 40, width: 600, height: 440, borderRadius: 26, border: `5px solid ${C.blue}`, background: rgba(C.blue, 0.06)}} />
              <div style={{position: 'absolute', left: 80, top: 62, width: 480, textAlign: 'center', ...txt(30, 800, C.blue), whiteSpace: 'normal'}}>model-based systems engineering (MBSE)</div>
              <div style={{position: 'absolute', left: 180, top: 200, width: 280, height: 96, borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.2), ...txt(34, 800, C.violet), textAlign: 'center', lineHeight: '90px'}}>formal methods</div>
              <div style={{position: 'absolute', left: 180, top: 310, width: 280, textAlign: 'center', ...txt(32, 800, C.green), opacity: P.l('51.20s', 10)}}>assurance</div>
            </div>
          </div>
        </div>
      ) : null}
      {/* the three agile tags: round the ring, then clipped to the frame's edge */}
      {tags.map((tg, i) => (
        <In key={i} at="1.20s" d={6 + i * 4} x={lerp(tagPos[i].x, tagEnd[i].x, clip)} y={lerp(tagPos[i].y, tagEnd[i].y, clip)} from="pop">
          <span style={{...txt(28, 700, C.teal), padding: '6px 16px', borderRadius: 999, border: `2px solid ${C.teal}`, background: mix(C.bg, C.teal, 0.15), opacity: flip > 0 && flip < 1 ? 0.2 : 1}}>{tg}</span>
        </In>
      ))}
      <Svg>
        {shrink > 0 ? <g>
          <rect x={RX - 300} y={RY + 330} width={lerp(560, 300, shrink)} height={22} rx={11} fill={rgba(C.teal, 0.5)} />
        </g> : null}
        {S.on('24.48s') && !S.on('s4') ? <g opacity={P.l('24.48s', 10) * leftCol}>
          <rect x={RX + 320 + 60 * P.e('24.48s', 16)} y={RY + 60} width={120} height={80} rx={12} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
        </g> : null}
        {bar > 0 ? <g>
          <rect x={1160} y={460} width={80} height={400} rx={10} fill={rgba(C.blue, 0.1)} stroke={C.line} strokeWidth={2} />
          <rect x={1160} y={860 - 400 * 0.89 * bar} width={80} height={400 * 0.89 * bar} rx={10} fill={C.blue} />
        </g> : null}
      </Svg>
      <Lbl at="13.31s" out="s4" x={RX + 260} y={RY - 140} w={360} s={30} c={C.red} wt={700}>what matters most for safety</Lbl>
      <In at="15.60s" out="s4" x={1340} y={260} w={480} h={260} from="right">
        <MiniCard c={C.slate} h="100%" pad="20px 24px">
          <div style={{...txt(26, 700, C.dim), whiteSpace: 'normal', opacity: P.l('17.36s', 10)}}>head of the U.S. Air Force's DevOps efforts, 2021</div>
          <div style={{...txt(32, 700, C.text), whiteSpace: 'normal', marginTop: 16, opacity: P.l('22.40s', 10)}}>software supporting nuclear vehicles</div>
        </MiniCard>
      </In>
      <Lbl at="24.48s" out="s4" x={RX + 310} y={RY + 150} w={300} a="center" s={26} c={C.slate} it>developed separately</Lbl>
      <Lbl at="28.32s" out="s4" x={1340} y={560} w={480} s={32} c={C.violet} wt={700}>2018: formal methods inside agile</Lbl>
      {bar > 0 ? <div style={{position: 'absolute', left: 1270, top: 760 - 400 * 0.89 * bar + 300, width: 560, opacity: bar}}>
        <div style={txt(64, 800, C.blue)}>{Math.round(89 * bar)} %</div>
        <div style={{...txt(28, 600, C.text), whiteSpace: 'normal'}}>of embedded systems under development (one 2018 study)</div>
      </div> : null}
      <Lbl at="53.04s" x={RX - 300} y={RY + 362} w={600} s={28} c={C.teal} wt={700} it>shorter development</Lbl>
    </>
  );
};
