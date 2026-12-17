// Scene for section 10: Outro (S10-1)
import React from 'react';
import {C, rgba, useS, Svg, H, MONO, FONT} from '../kit';
import {SitePage, PROC, FindTag, Tx, Draw, Board, BD, bp, Meter, Probe, Scope, tracePath, sq, IconBug, IconIron, STRING, lerp, Lb} from '../motifs';

const PX = 160, PY = 220, PS = 0.62;
const sqC = (k: string) => {
  const c = 'ABCDEF'.indexOf(k[0]), r = +k.slice(1) - 1;
  return {x: PX + ((c + 0.5) * 1600 / 6) * PS, y: PY + ((r + 0.5) * 220) * PS, b: PY + (r + 1) * 220 * PS, t: PY + r * 220 * PS};
};

export const F31: React.FC = () => {
  const S = useS();
  // the excavation
  const film = S.ease('0.56s', 12);
  const lift = (k: string) => S.ease(k, 14);
  const pr = lift('3.12s'), dbg = lift('7.12s'), pin = lift('8.08s'), ser = lift('9.04s'), r1 = lift('10.56s');
  const cleared = {C2: pr, D2: pr, C3: pr, D3: pr, A2: dbg, A3: dbg, B2: dbg, B3: dbg, A4: pin, F1: ser, E1: ser, B4: r1};
  const glow = S.ease('3.12s', 10) * (1 - S.ease('5.76s', 14));
  const tagsOut = 1 - S.ease('13.04s', 10);
  // the plan
  const plan = S.ease('14.80s', 16);
  const B = {
    proc: {x: 1430, y: 450, w: 200, h: 100, t: 'processor', k: '14.80s'},
    dbg: {x: 1660, y: 280, w: 180, h: 80, t: 'debug port', k: '17.60s'},
    ser: {x: 1660, y: 640, w: 180, h: 80, t: 'serial port', k: '18.72s'},
    led: {x: 1220, y: 640, w: 180, h: 80, t: '3 LEDs', k: '20.00s'},
    pw: {x: 1220, y: 280, w: 180, h: 80, t: 'power in', k: '21.60s'},
  };
  const joins: Record<string, string> = {dbg: 'M1630,480 L1750,480 L1750,360', ser: 'M1630,520 L1750,520 L1750,640', led: 'M1430,520 L1310,520 L1310,640', pw: 'M1430,480 L1310,480 L1310,360'};
  // recap: page and plan slide up and shrink
  const up = S.ease('24.24s', 20);
  const sc = lerp(1, 0.62, up);
  const endP = S.ease('43.52s', 16);
  const recapO = 1 - endP;
  const flip = S.ease('23.28s', 14);
  const flipS = Math.abs(Math.cos(flip * Math.PI));
  const flipped = flip > 0.5;
  // the last picture
  const BX = 720, BY = 330, BS = 0.6;
  const MX = 560, MY = 470, MS = 0.6;
  const touch = S.ease('46.64s', 14);
  const gnd = bp(BX, BY, BS, BD.gnd), pp = bp(BX, BY, BS, BD.procPwr);
  const jk = (i: number) => ({x: MX + (i ? 50 : -50) * MS, y: MY + 190 * MS});
  const rest = (i: number) => ({x: MX - 20 + i * 60, y: MY + 200});
  const tb = {x: lerp(rest(0).x, gnd.x, touch), y: lerp(rest(0).y, gnd.y, touch)}, tr = {x: lerp(rest(1).x, pp.x, touch), y: lerp(rest(1).y, pp.y, touch)};
  const traceP = S.ease('46.64s', 30, 8);
  return (
    <>
      <H color={C.gold} at="0.20s">What does this schematic do?</H>
      <Svg>
        <g opacity={1 - endP} transform={`translate(960,190) scale(${sc}) translate(-960,-190)`}>
          <SitePage x={PX} y={PY} s={PS} o={S.ease('0.56s', 12)} film={film} cleared={cleared} grid={S.ease('1.92s', 12)}
            lit={{proc: glow, r1: S.ease('11.68s', 10) * tagsOut}} litC={C.orange} />
          {/* the warm survey glow on the processor */}
          {glow > 0 ? <rect x={PX + PROC.x * PS} y={PY + PROC.y * PS} width={PROC.w * PS} height={PROC.h * PS} rx={6} fill={rgba(C.orange, 0.25 * glow)} /> : null}
          {/* finds tags */}
          <g opacity={tagsOut}>
            <FindTag x={600} y={812} tx={sqC('D3').x} ty={sqC('D3').b} p={S.ease('4.24s', 12)} s={26}>processor</FindTag>
            <FindTag x={300} y={812} tx={sqC('B3').x - 30} ty={sqC('B3').b - 8} p={S.ease('7.12s', 12)} s={26}>debug</FindTag>
            <FindTag x={110} y={812} tx={sqC('A4').x} ty={sqC('A4').b} p={S.ease('8.08s', 12)} s={26}>power in</FindTag>
            <FindTag x={1176} y={300} tx={sqC('F1').x + 40} ty={sqC('F1').t + 40} p={S.ease('9.04s', 12)} s={26}>serial port</FindTag>
            <FindTag x={440} y={870} tx={sqC('B4').x + 30} ty={sqC('B4').b} p={S.ease('11.68s', 12)} s={26}>pull-down on one pin</FindTag>
          </g>
          {/* the question tag, which turns over to "the answer" */}
          {S.on('13.04s') ? <g transform={`translate(0,${810}) scale(1,${flipS}) translate(0,${-810})`}>
            {!flipped ? <FindTag x={PX} y={800} tx={PX + 6} ty={PY + 548 - 6} p={S.ease('13.04s', 12)} s={30}>What does this schematic do?</FindTag>
              : <FindTag x={1220} y={790} tx={1240} ty={760} p={1} s={30}>the answer</FindTag>}
          </g> : null}
          {/* the plan */}
          {plan > 0 ? <g opacity={plan}>
            <rect x={1190} y={230} width={690} height={540} rx={10} fill={rgba('#0d0f13', 0.9)} stroke={C.slate} strokeWidth={3} />
            {Object.entries(B).map(([id, b]) => {
              const o = S.ease(b.k, 12);
              return o > 0 ? <g key={id} opacity={o}>
                {joins[id] ? <Draw d={joins[id]} p={S.ease(b.k, 14)} c={C.copper} w={5} len={300} /> : null}
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={12} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={4} />
                <Tx x={b.x + b.w / 2} y={b.y + b.h / 2 + 11} s={30} c={C.text} a="middle">{b.t}</Tx>
              </g> : null;
            })}
            {S.on('15.92s') ? <g opacity={S.ease('15.92s', 12)}>
              {[1500, 1560].map((x, i) => <g key={i}>
                <Draw d={`M${x},550 L${x},800`} p={S.ease('15.92s', 14, i * 3)} c={C.copper} w={6} len={300} />
                <path d={`M${x - 12},786 L${x},806 L${x + 12},786`} fill="none" stroke={C.copper} strokeWidth={5} />
              </g>)}
              <Tx x={1590} y={760} s={26} c={C.copper}>buses off the page</Tx>
            </g> : null}
          </g> : null}
        </g>
        {/* the last picture */}
        {endP > 0 ? <g opacity={endP}>
          <Board x={BX} y={BY} s={BS} led={touch} />
          <Meter x={MX} y={MY} s={MS} pos={0} read={touch > 0.9 ? '3.3' : ''} unit={touch > 0.9 ? 'V' : ''} />
          <Probe ax={jk(0).x} ay={jk(0).y} tx={tb.x} ty={tb.y} c="#4a4f58" sag={70} />
          <Probe ax={jk(1).x} ay={jk(1).y} tx={tr.x} ty={tr.y} c={C.red} sag={70} />
          <g>
            <IconIron x={1010} y={700} s={1} c={C.dim} o={S.ease('44.28s', 10) * 0.6} />
            {S.on('44.28s') ? <line x1={930} y1={660} x2={1080} y2={740} stroke={C.dim} strokeWidth={4} opacity={S.ease('44.28s', 10)} /> : null}
          </g>
          {/* code card, bug, two-way sign */}
          {S.on('48.28s') ? <g opacity={S.ease('48.28s', 10)}>
            <rect x={80} y={640} width={240} height={130} rx={14} fill={rgba(C.blue, 0.12)} stroke={C.blue} strokeWidth={3} />
            {[0, 1, 2].map(i => <rect key={i} x={104} y={668 + i * 30} width={[170, 130, 190][i]} height={12} rx={6} fill={rgba(C.blue, 0.55)} />)}
            <IconBug x={560} y={700} s={1.2} />
          </g> : null}
          {S.on('49.12s') ? <g opacity={S.ease('49.12s', 8)}>
            <path d="M540,790 L400,790 L380,815 L400,840 L540,840 Z" fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} strokeLinejoin="round" />
            <Tx x={470} y={825} s={26} c={C.blue} a="middle">your code</Tx>
          </g> : null}
          {S.on('50.12s') ? <g opacity={S.ease('50.12s', 6)}>
            <path d="M580,790 L720,790 L740,815 L720,840 L580,840 Z" fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} strokeLinejoin="round" />
            <Tx x={650} y={825} s={26} c={C.text} a="middle">the board</Tx>
          </g> : null}
        </g> : null}
      </Svg>
      {endP > 0 ? <Scope x={1240} y={300} W={440} H={260} o={endP} grid={0.6}>
        {traceP > 0 ? <path d={tracePath(440, u => 160 - 80 * sq(u, 5, 0.5), 300, 0, traceP)} fill="none" stroke={C.gold} strokeWidth={3} /> : null}
      </Scope> : null}
      <Lb at="44.28s" x={920} y={750} w={200} s={26} c={C.dim} center>not your job</Lb>
      {/* recap lines */}
      {S.on('24.24s') ? <div style={{position: 'absolute', left: 200, top: 620, width: 1600, opacity: recapO, fontFamily: FONT}}>
        {([
          ['24.24s', C.slate, 'read from the biggest box out: U, then J and net labels, then the rest'],
          ['27.36s', C.copper, 'small symbols can wait, but not LEDs, buttons and pulls'],
        ] as const).map(([k, c, t]) => S.on(k) ? (
          <div key={k} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 12, opacity: S.ease(k, 10)}}>
            <div style={{width: 22, height: 22, borderRadius: 6, background: c}} />
            <div style={{fontSize: 32, fontWeight: 700, color: C.text}}>{t}</div>
          </div>) : null)}
        {S.on('33.12s') ? <div style={{marginLeft: 40, marginTop: -6, marginBottom: 12, fontSize: 28, fontWeight: 700, color: C.copper}}>
          <span style={{opacity: S.ease('33.12s', 8)}}>which pin</span>
          <span style={{opacity: S.ease('34.72s', 8)}}> · what it reads by default</span>
        </div> : null}
        {S.on('35.44s') ? <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 12, opacity: S.ease('35.44s', 10)}}>
          <div style={{width: 22, height: 22, borderRadius: 6, background: C.green}} />
          <div style={{fontSize: 32, fontWeight: 700, color: C.text}}>look after the board</div>
        </div> : null}
        {S.on('37.28s') ? <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 8, opacity: S.ease('37.28s', 10)}}>
          <div style={{width: 22, height: 22, borderRadius: 6, background: C.gold}} />
          <div style={{fontSize: 32, fontWeight: 700, color: C.text}}>three questions, three tools</div>
        </div> : null}
        <div style={{display: 'flex', gap: 34, marginLeft: 40, fontSize: 28, fontWeight: 700, color: C.gold}}>
          {([['40.00s', 'powered? (meter, volts)'], ['41.04s', 'connected? (meter, beep, board off)'], ['42.56s', 'doing? (scope or logic analyzer)']] as const).map(([k, t]) => <span key={k} style={{opacity: S.ease(k, 8)}}>{t}</span>)}
        </div>
      </div> : null}
    </>
  );
};
