// Scenes for section 5: State, and hiding it (S5-1 … S5-5)
import React from 'react';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Pipe, Joint, Drop, Gauge, CodeCard, Tok, FileIc, lerp, clamp01, mix, WATER} from '../motifs';

// S5-1: one spool fabricated far ahead of its run; a P-trap that always keeps a little
export const F15: React.FC = () => {
  const S = useS();
  const names = ['Application', 'Display', 'Logging', 'Flash', 'SPI driver'];
  const X0 = 140, SW = 300, GAP = 28, Y = 470;
  const back = S.ease('15.84s', 12);
  const step = (p: number) => Math.floor(p * 3 + 0.0001) / 3;
  const solid = (i: number) => {
    if (S.on('15.84s')) return step(S.lin('17.40s', 50));
    if (i === 2) return S.ease('3.44s', 60);
    return step(S.lin('12.68s', 40 + i * 14, i * 6)) * 0.66;
  };
  const off = (S.ease('14.00s', 10)) * (1 - back) * 26;
  const meet = S.ease('19.76s', 12);
  const trap = S.ease('23.28s', 18);
  const low = S.ease('32.40s', 20);
  const gleam = S.on('9.76s') ? clamp01(1 - Math.abs(S.f - S.at('9.76s') - 8) / 8) : 0;
  const TX = X0 + 2 * (SW + GAP) + SW / 2;
  return (
    <>
      <H color={C.teal} at={0}>Bring them along together</H>
      <Svg>
        {names.map((n, i) => {
          const x = X0 + i * (SW + GAP);
          const p = S.ease('1.44s', 14, i * 3);
          if (p <= 0) return null;
          const s = solid(i);
          const dy = i === 2 ? -off : 0;
          return (
            <g key={n} opacity={p} transform={`translate(0,${dy})`}>
              <rect x={x + 14} y={Y - 26} width={SW - 28} height={52} fill={rgba(C.slate, 0.2 * s)} stroke={C.slate} strokeWidth={3.5} strokeDasharray={s > 0.99 ? undefined : '12 9'} />
              {s > 0 ? <rect x={x + 14} y={Y - 26} width={(SW - 28) * s} height={52} fill={rgba(C.slate, 0.25)} /> : null}
              {[x, x + SW - 18].map(fx => <rect key={fx} x={fx} y={Y - 50} width={18} height={100} rx={4} fill={rgba(C.teal, 0.25 + 0.3 * s)} stroke={C.teal} strokeWidth={3} strokeDasharray={s > 0.99 ? undefined : '8 6'} />)}
              <Tx x={x + SW / 2} y={Y - 78} s={30}>{n}</Tx>
              {i === 2 && !S.on('15.84s') ? <g opacity={S.ease('3.44s', 30, 10)}>
                {/* the polished spool's extra fittings */}
                <circle cx={x + 90} cy={Y - 44} r={18} fill={C.panel} stroke={C.slate} strokeWidth={3} />
                <line x1={x + 90} y1={Y - 26} x2={x + 90} y2={Y - 62} stroke={C.slate} strokeWidth={3} />
                <Gauge x={x + 200} y={Y + 2} r={20} v={0.6} />
                <rect x={x + 130} y={Y - 34} width={24} height={68} rx={4} fill={rgba(C.copper, 0.35)} stroke={C.copper} strokeWidth={2.5} />
                {gleam > 0 ? <rect x={x + 10} y={Y - 54} width={SW - 20} height={108} rx={10} fill={rgba('#ffffff', 0.18 * gleam)} /> : null}
              </g> : null}
            </g>
          );
        })}
        {/* red gaps at Logging's joints */}
        {off > 2 ? [X0 + 2 * (SW + GAP) - GAP / 2, X0 + 3 * (SW + GAP) - GAP / 2].map(x => <rect key={x} x={x - 8} y={Y - 50 - off} width={16} height={off} fill={rgba(C.red, 0.7)} />) : null}
        {meet > 0 ? [1, 2, 3, 4].map(i => <line key={i} x1={X0 + i * (SW + GAP) - GAP} y1={Y} x2={X0 + i * (SW + GAP)} y2={Y} stroke={C.green} strokeWidth={6} opacity={meet} />) : null}
        {/* the P-trap under Logging */}
        {trap > 0 ? <g opacity={trap}>
          <Pipe d={`M${TX - 60},${Y + 26} L${TX - 60},${Y + 200} C${TX - 60},${Y + 300} ${TX + 60},${Y + 300} ${TX + 60},${Y + 200} L${TX + 60},${Y + 140}`} w={34} p={trap} />
          <path d={`M${TX - 60},${Y + lerp(200, 262, low)} C${TX - 60},${Y + 300} ${TX + 60},${Y + 300} ${TX + 60},${Y + lerp(200, 262, low)}`} stroke={rgba(C.blue, 0.5)} strokeWidth={22} fill="none" opacity={trap} />
        </g> : null}
        {S.on('26.80s') ? <g opacity={S.ease('26.80s', 14)}>
          <Pipe d={`M${TX + 300},${Y + 60} L${TX + 300},${Y + 300}`} w={34} />
        </g> : null}
      </Svg>
      <Lb at="6.72s" x={TX - 140} y={Y + 70} s={28} c={C.dim} out="15.84s">finished first</Lb>
      <Lb at="14.00s" x={TX - 170} y={Y + 110} s={28} c={C.red} out="15.84s">edges no longer line up</Lb>
      <Lb at="19.76s" x={X0} y={Y + 80} s={30} c={C.green} out="23.28s">✓ same level of definition, brought along together</Lb>
      <Cap at="24.64s" x={X0} y={Y + 150} w={580} s={36} c={C.text}>state: what it must remember between calls</Cap>
      <Cap at="29.84s" x={TX + 350} y={Y + 150} w={480} s={32} c={C.text}>no state: the same thing every time</Cap>
      <Cap at="32.40s" x={X0} y={Y + 400} w={1640} s={36} c={C.lilac} center>you usually can't remove all of it</Cap>
      <Illus x={X0} y={250} t="sketch level" at="1.44s" />
      <Illus x={TX - 70} y={Y + 330} t="illustration" at="23.28s" />
    </>
  );
};

// S5-2: the state panel; a hose threaded through every call
type TN = {id: string; x: number; y: number; logs?: boolean; pass?: boolean; label?: string};
const TREE: TN[] = [
  {id: 'main', x: 1280, y: 280, pass: true, label: 'main'},
  {id: 'a', x: 1020, y: 450, pass: true}, {id: 'b', x: 1540, y: 450, pass: true},
  {id: 'c', x: 880, y: 640, logs: true}, {id: 'd', x: 1160, y: 640, pass: true}, {id: 'e', x: 1440, y: 640, logs: true}, {id: 'f', x: 1700, y: 640, logs: true},
  {id: 'g', x: 1160, y: 810, logs: true},
];
const EDGES: [string, string][] = [['main', 'a'], ['main', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f'], ['d', 'g']];
export const F16: React.FC = () => {
  const S = useS();
  const wind = S.ease('12.24s', 24);
  const tree = S.ease('14.08s', 18);
  const hose1 = S.ease('18.56s', 30);
  const pass = S.ease('20.08s', 14);
  const pull = S.ease('36.16s', 20);
  const byId = (id: string) => TREE.find(n => n.id === id)!;
  const RX = 360, RY = 560;
  const sub = ['Comms', 'Display', 'System', 'Sensor', 'FW update'];
  const lv = [0.8, 0.2, 0.5, 0.35, 0.65];
  return (
    <>
      <H color={C.lilac} at={0}>The state, and where to keep it</H>
      {/* the state panel */}
      <div style={{position: 'absolute', left: 100, top: 240, width: 720, height: 470, opacity: S.ease('1.28s', 14) * (1 - wind), transform: `scale(${1 - 0.5 * wind})`, transformOrigin: `${RX - 100}px ${RY - 240}px`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: rgba(C.slate, 0.08), border: `3px solid ${C.slate}`}} />
        <svg width={720} height={470} style={{position: 'absolute', left: 0, top: 0}}>
          {S.on('2.88s') ? <g opacity={S.ease('2.88s', 12)}>
            <rect x={40} y={70} width={220} height={22} rx={6} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} />
            <circle cx={150} cy={81} r={20} fill={C.panel} stroke={C.slate} strokeWidth={3} />
            <rect x={150} y={71} width={100} height={20} rx={10} fill={rgba(C.slate, 0.5)} stroke={C.slate} strokeWidth={2} />
            <text x={290} y={90} fill={C.text} fontFamily={FONT} fontSize={28} fontWeight={700}>on / off</text>
          </g> : null}
          {sub.map((n, i) => {
            const cx = 70 + (i % 3) * 225, cy = 210 + Math.floor(i / 3) * 150;
            return S.on('4.32s') ? <g key={n} opacity={S.ease('4.32s', 10, i * 3)}>
              <Gauge x={cx} y={cy} r={34} v={lv[i]} />
              <text x={cx + 46} y={cy + 9} fill={C.text} fontFamily={FONT} fontSize={24} fontWeight={600}>{n}</text>
            </g> : null;
          })}
        </svg>
      </div>
      <Lb at="7.92s" x={100} y={730} s={34} c={C.lilac} out="12.24s">1 + 5 = 6 values</Lb>
      <Lb at="9.84s" x={420} y={716} s={56} c={C.gold} out="12.24s">?</Lb>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 - 0.12 * pull})`, transformOrigin: '1300px 560px'}}>
        <Svg>
          {/* the reel */}
          {wind > 0 ? <g opacity={wind}>
            <circle cx={RX} cy={RY} r={90} fill={rgba(C.lilac, 0.1)} stroke={C.lilac} strokeWidth={5} />
            {[70, 56, 42].map(r => <circle key={r} cx={RX} cy={RY} r={r * wind} fill="none" stroke={rgba(C.lilac, 0.7)} strokeWidth={10} />)}
            <circle cx={RX} cy={RY} r={12} fill={C.lilac} />
          </g> : null}
          {/* call tree */}
          {tree > 0 ? <g opacity={tree}>
            {EDGES.map(([a, b]) => { const A = byId(a), B = byId(b); return <line key={a + b} x1={A.x} y1={A.y + 32} x2={B.x} y2={B.y - 32} stroke={rgba(C.blue, 0.6)} strokeWidth={3} />; })}
          </g> : null}
          {/* the hose: from the reel through main, down to every box that logs */}
          {hose1 > 0 ? <g>
            <Draw d={`M${RX + 90},${RY} C700,${RY} 900,280 ${byId('main').x - 100},${byId('main').y}`} p={hose1} c={C.lilac} w={10} len={1200} />
            {EDGES.map(([a, b], i) => { const A = byId(a), B = byId(b); return <Draw key={i} d={`M${A.x + 14},${A.y} C${A.x + 40},${(A.y + B.y) / 2} ${B.x + 40},${(A.y + B.y) / 2} ${B.x + 14},${B.y}`} p={clamp01(hose1 * 2.2 - 1 - i * 0.06)} c={C.lilac} w={10} len={400} />; })}
            {pull > 0 ? <path d={`M800,820 C700,700 1000,980 1200,900 S1500,980 1650,850`} fill="none" stroke={C.lilac} strokeWidth={10} opacity={pull} /> : null}
          </g> : null}
          {tree > 0 ? TREE.map((n, i) => {
            const p = S.ease('14.08s', 12, i * 3);
            const lit = n.pass && pass > 0;
            return p > 0 ? <g key={n.id} opacity={p}>
              <rect x={n.x - 90} y={n.y - 32} width={180} height={64} rx={12} fill={C.panel2} stroke={C.blue} strokeWidth={3.5} />
              {n.label ? <text x={n.x - 40} y={n.y + 10} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{n.label}</text> : null}
              {n.logs ? <g><rect x={n.x - 72} y={n.y - 16} width={70} height={32} rx={6} fill={rgba(C.blue, 0.35)} /><text x={n.x - 37} y={n.y + 8} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={22} fontWeight={700}>Log</text></g> : null}
              <circle cx={n.x + 14} cy={n.y} r={lit ? 16 * pass : 0} fill={C.bg} stroke={C.gold} strokeWidth={3} />
            </g> : null;
          }) : null}
        </Svg>
      </div>
      <Lb at="22.16s" x={1640} y={330} s={28} c={C.gold} out="36.16s" w={260} wrap>only passes it along</Lb>
      {/* the file handle's hose end */}
      {S.on('23.76s') ? <div style={{position: 'absolute', left: 100, top: 720, opacity: S.ease('23.76s', 12), display: 'flex', alignItems: 'center', gap: 0}}>
        <div style={{width: 120, height: 34, background: rgba(C.lilac, 0.6), borderRadius: 17}} />
        <div style={{padding: '12px 20px', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.14), fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, lineHeight: 1.35, whiteSpace: 'nowrap'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, color: C.lilac}}>FILE *</div>
          {S.on('27.84s') ? <div style={{opacity: S.ease('27.84s', 8)}}>read and write position</div> : null}
          {S.on('28.48s') ? <div style={{opacity: S.ease('28.48s', 8)}}>buffer</div> : null}
          {S.on('30.72s') ? <div style={{opacity: S.ease('30.72s', 8)}}>where the file is on the drive</div> : null}
        </div>
      </div> : null}
      <Svg>
        {S.on('33.80s') ? <g opacity={S.ease('33.80s', 12)}>
          <Draw d="M560,800 L680,800" p={S.ease('33.80s', 12)} c={C.lilac} w={10} len={200} />
          <FileIc x={720} y={800} s={1} c={C.lilac} />
        </g> : null}
      </Svg>
      <Lb at="33.80s" x={660} y={860} s={28} c={C.text}>normal for files</Lb>
      <Cap at="36.16s" x={1000} y={950} s={36} c={C.lilac}>for logging, a lot of ceremony</Cap>
      <Illus x={100} y={980} t="illustration" at="1.28s" />
    </>
  );
};

// S5-3: a dye test: a public global's reach turns lilac; static keeps it home
const FILES = [
  {n: 'display.c', x: 40, y: 300, k: '15.60s', i: '14.00s', ax: 540, ay: 360},
  {n: 'comms.c', x: 1380, y: 300, k: '16.64s', i: '16.64s', ax: 1380, ay: 360},
  {n: 'sensor.c', x: 40, y: 760, k: '17.88s', i: '17.88s', ax: 540, ay: 820},
  {n: 'main.c', x: 1380, y: 760, k: '17.88s', i: '17.88s', ax: 1380, ay: 820},
];
export const F17: React.FC = () => {
  const S = useS();
  const LX = 580, LY = 460, LW = 760;
  const gx = 960, gy = 600; // the global's line in log.c
  const tangle = S.ease('19.44s', 20);
  const priv = S.on('21.84s');
  const wall = S.ease('22.88s', 16);
  const drain = S.ease('24.48s', 30);
  const tamt = (k: string) => S.ease(k, 12) * (1 - drain) * 0.55;
  return (
    <>
      <H color={C.lilac} at={0}>Private data in C: static</H>
      <Lb at="8.56s" x={LX} y={LY - 100} w={LW} s={36} c={C.text} center>data hiding</Lb>
      <Svg>
        {/* pipes from each file to the global; tangled on "spaghetti" */}
        {FILES.map((f, i) => {
          const on = S.ease(f.i, 12, i === 3 ? 4 : 0) * (1 - 0.85 * wall);
          if (on <= 0) return null;
          const t = tangle;
          const bx = f.ax < gx ? 1 : -1;
          const c1x = lerp(f.ax + bx * 120, gx + bx * -500, t), c1y = lerp(f.ay, f.ay < gy ? 980 : 250, t);
          const c2x = lerp(gx - bx * 80, gx + bx * 420, t), c2y = lerp(gy, f.ay < gy ? 760 : 420, t);
          const dyed = S.ease(f.k, 10) * (1 - drain);
          const d = `M${f.ax},${f.ay} C${c1x},${c1y} ${c2x},${c2y} ${gx},${gy}`;
          return (
            <g key={f.n} opacity={on}>
              <path d={d} fill="none" stroke={mix(C.slate, C.lilac, dyed)} strokeWidth={6} />
            </g>
          );
        })}
        {/* the dye drop */}
        {S.on('14.96s') && !S.on('15.60s', 6) ? <Drop x={gx} y={lerp(280, gy - 20, S.ease('14.96s', 14))} c={C.lilac} s={0.9} /> : null}
      </Svg>
      {/* log.c */}
      <div style={{position: 'absolute', left: LX, top: LY, width: LW, opacity: S.ease('3.04s', 14)}}>
        <div style={{borderRadius: 16, background: S.on('14.96s') ? '#29243c' : '#0f1218', border: `3px solid ${S.on('14.96s') ? C.lilac : C.line}`, overflow: 'hidden'}}>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim, padding: '8px 20px', borderBottom: `1px solid ${C.line}`, background: C.panel}}>log.c</div>
          <div style={{padding: '12px 20px', fontFamily: MONO, fontSize: 22, lineHeight: 1.5, color: C.text, whiteSpace: 'pre', minHeight: 110}}>
            {!S.on('10.12s') ? ' ' : !priv ? <>
              <div style={{color: C.dim}}>// Anyone can see this global if they have</div>
              <div style={{color: C.dim}}>// "extern tBoolean gLogOnPublic;"</div>
              <div>tBoolean gLogOnPublic;</div>
            </> : <>
              <div style={{color: C.dim}}>// file variables are globals with some encapsulation</div>
              <div><Tok at="21.84s" c={C.teal}>static</Tok> tBoolean gLogOnPrivate;</div>
            </>}
          </div>
        </div>
      </div>
      {/* the other files, each its own tint layer */}
      {FILES.map((f, i) => {
        const p = S.ease(f.i, 14, i === 3 ? 4 : 0);
        if (p <= 0) return null;
        const amt = tamt(f.k);
        return (
          <div key={f.n} style={{position: 'absolute', left: f.x, top: f.y, transform: `translateX(${(1 - p) * (f.x < 900 ? -120 : 120)}px)`}}>
            <Fx x={0} y={0} w={500} h={124} effects={amt > 0.001 ? [tint({color: '#b39dff', amount: amt})] : []}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#0f1218', border: `3px solid ${C.line}`, overflow: 'hidden'}}>
                <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.dim, padding: '6px 18px', borderBottom: `1px solid ${C.line}`, background: C.panel}}>{f.n}</div>
                <div style={{fontFamily: MONO, fontSize: 22, color: C.text, padding: '14px 18px', whiteSpace: 'pre'}}>extern tBoolean gLogOnPublic;</div>
              </div>
            </Fx>
          </div>
        );
      })}
      {/* the teal wall round log.c, cutting every pipe at its edge */}
      {wall > 0 ? <div style={{position: 'absolute', left: LX - 30, top: LY - 30, width: LW + 60, height: 230, borderRadius: 26, border: `8px solid ${C.teal}`, opacity: wall, transform: `scale(${lerp(1.15, 1, wall)})`}} /> : null}
      <Lb at="19.44s" x={LX + LW / 2 - 90} y={LY + 230} s={34} c={C.lilac} out="21.84s">spaghetti</Lb>
      <Cap at="27.60s" x={LX - 30} y={LY + 240} w={LW + 60} s={36} c={C.teal} center>only this file can see it</Cap>
      <Illus x={1600} y={980} t="illustration" at="14.96s" />
    </>
  );
};

// S5-4: one keyword, two fittings: a concealed run above, a count that survives between calls below
export const F18: React.FC = () => {
  const S = useS();
  const both = S.on('22.80s') ? 1 : 0;
  const up = S.ease('6.00s', 12), dn = S.ease('9.20s', 12);
  const panel = S.ease('6.00s', 16);
  const calls = ['15.92s', '16.96s', '17.76s'];
  let cnt = 0; calls.forEach(k => { if (S.on(k)) cnt++; });
  const running = calls.some(k => S.on(k, -4) && !S.on(k, 10));
  const scope = S.ease('21.84s', 14);
  return (
    <>
      <H color={C.lilac} at={0}>static means two things</H>
      <In at="0.96s" x={0} y={505} w={1920} from="pop">
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 120, fontWeight: 700, color: C.lilac, lineHeight: 1}}>static</div>
      </In>
      {/* above: outside a function */}
      <CodeCard x={430} y={250} w={620} s={26} gutter={C.lilac} at="4.08s" title="log.c" lines={[{t: 'static tBoolean gLogOnPrivate;'}]} />
      <Svg>
        {S.on('4.08s') ? <g opacity={S.ease('4.08s', 14)}>
          <Pipe d="M1050,340 L1400,340" w={30} c={C.lilac} />
        </g> : null}
        {panel > 0 ? <g transform={`translate(0,${(1 - panel) * -80})`} opacity={panel}>
          <rect x={1080} y={295} width={300} height={90} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
          {[1110, 1350].map(x => <circle key={x} cx={x} cy={340} r={6} fill={C.slate} />)}
        </g> : null}
        {S.on('8.08s') ? <g opacity={S.ease('8.08s', 10)}>
          <Draw d="M1640,340 L1395,340" p={S.ease('8.08s', 14)} c={C.dim} w={4} dash="12 9" />
          <line x1={1388} y1={315} x2={1388} y2={365} stroke={C.red} strokeWidth={5} />
        </g> : null}
        {/* arrows from the keyword */}
        <Draw d="M960,498 L960,412" p={up} c={mix(rgba(C.lilac, 0.6), C.lilac, both)} w={both ? 7 : 4} len={100} />
        {up > 0.8 ? <path d="M960,404 l-12,18 l24,0 z" fill={C.lilac} /> : null}
        <Draw d="M960,640 L960,694" p={dn} c={mix(rgba(C.lilac, 0.6), C.lilac, both)} w={both ? 7 : 4} len={100} />
        {dn > 0.8 ? <path d="M960,702 l-12,-18 l24,0 z" fill={C.lilac} /> : null}
        {/* the call arrow pulsing into Tick */}
        {S.on('14.40s') ? <g opacity={S.ease('14.40s', 10)}>
          <line x1={150} y1={780} x2={410} y2={780} stroke={running ? C.blue : rgba(C.blue, 0.4)} strokeWidth={running ? 7 : 4} />
          <path d="M424,780 l-18,-11 l0,22 z" fill={C.blue} />
        </g> : null}
      </Svg>
      <Lb at="8.08s" x={1650} y={300} s={28} c={C.dim}>comms.c</Lb>
      {/* below: inside a function (sketch) */}
      <div style={{position: 'absolute', left: 430, top: 710, opacity: S.ease('9.20s', 14), borderRadius: 18, boxShadow: running ? `0 0 0 4px ${C.blue}, 0 0 40px ${rgba(C.blue, 0.5)}` : scope > 0 ? `0 0 0 ${4 * scope}px ${C.teal}` : undefined}}>
        <CodeCard x={0} y={0} w={620} s={26} gutter={C.blue} lines={[
          {t: 'void Tick(void) {    // sketch'}, {t: '    static int count;', g: C.lilac}, {t: '    count++;'}, {t: '}'},
        ]} />
      </div>
      {S.on('11.12s') ? <div style={{position: 'absolute', left: 1110, top: 740, opacity: S.ease('11.12s', 12), width: 200, height: 120, borderRadius: 14, border: `4px solid ${C.lilac}`, background: rgba(C.lilac, 0.22), textAlign: 'center'}}>
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.lilac, marginTop: 8}}>count</div>
        <div style={{fontFamily: MONO, fontSize: 56, fontWeight: 700, color: C.text}}>{cnt || ''}</div>
      </div> : null}
      <Lb at="14.40s" x={150} y={730} s={28} c={C.blue}>call ×3</Lb>
      <Lb at="19.08s" x={1340} y={780} s={30} c={C.dim}>a global …</Lb>
      <Lb at="21.84s" x={430} y={918} s={30} c={C.teal}>scope: this one function</Lb>
      <Lb at="24.16s" x={990} y={420} s={34} c={C.lilac}>hide me</Lb>
      <Lb at="24.16s" x={990} y={650} s={34} c={C.lilac}>keep my value</Lb>
      <Illus x={1600} y={980} t="illustration" at="6.00s" />
    </>
  );
};

// S5-5: loose runs strapped into one bundle, then fabricated on the heap and handed out on a hose
export const F19: React.FC = () => {
  const S = useS();
  const drift = S.ease('2.32s', 20) * (1 - S.ease('3.48s', 18));
  const strap = S.ease('3.48s', 18);
  const wall = S.ease('10.64s', 16);
  const heap = S.ease('17.04s', 16);
  const back = S.ease('21.92s', 20);
  const run = S.ease('28.88s', 30);
  const hiCaller = S.ease('25.64s', 10);
  const by = 300;
  const pipeY = (i: number) => by + 60 + i * 90 + (i ? 1 : -1) * 30 * drift - (i ? 1 : -1) * 18 * strap;
  const CELLS: [string, string, string][] = [['logOn', 'FALSE', '18.32s'], ...Array.from({length: 5}, () => ['', 'eNoLogging', '20.48s'] as [string, string, string])];
  return (
    <>
      <H color={C.lilac} at={0}>One structure, then an object</H>
      <Svg>
        {/* two loose pipes, strapped into one bundle */}
        {[0, 1].map(i => <g key={i} opacity={S.ease('0.0s', 12)}><Pipe d={`M120,${pipeY(i)} L560,${pipeY(i)}`} w={34} c={C.lilac} bore={rgba(C.lilac, 0.15)} /></g>)}
        {strap > 0 ? [200, 470].map(x => <rect key={x} x={x} y={by + 20} width={26} height={150} rx={6} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3} opacity={strap} />) : null}
        {wall > 0 ? <rect x={80} y={240} width={1510} height={300} rx={26} fill="none" stroke={C.teal} strokeWidth={8} opacity={wall} transform={`translate(${(1 - wall) * 0},0)`} /> : null}
        {/* heap strip and the fresh bundle */}
        {heap > 0 ? <g opacity={heap}>
          <rect x={100} y={930} width={1720} height={70} rx={10} fill={rgba(C.lilac, 0.06)} stroke={C.line} strokeWidth={3} />
          <Tx x={120} y={975} s={24} c={C.dim} a="start">heap</Tx>
        </g> : null}
        {/* the hose from the bundle up to the caller, then on through two more boxes */}
        {back > 0 ? <Draw d="M1240,930 C1380,850 1440,700 1500,620" p={back} c={mix(rgba(C.lilac, 0.7), C.lilac, hiCaller)} w={10} len={500} /> : null}
        {run > 0 ? <Draw d="M1800,590 C1860,590 1860,700 1800,710 M1500,710 C1440,710 1440,820 1500,830" p={run} c={C.lilac} w={10} len={800} /> : null}
        {[[1500, 560, '21.92s', 'caller'], [1500, 680, '28.88s', ''], [1500, 800, '28.88s', '']].map(([x, y, k, l], i) => {
          const p = S.ease(k as string, 12, i * 6);
          return p > 0 ? <g key={i} opacity={p}>
            <rect x={x as number} y={y as number} width={300} height={60} rx={12} fill={C.panel2} stroke={C.blue} strokeWidth={3.5} />
            {l ? <Tx x={(x as number) + 150} y={(y as number) + 40} s={26}>{l as string}</Tx> : null}
          </g> : null;
        })}
      </Svg>
      <Lb at="0.0s" x={130} y={pipeY(0) - 60} s={26} c={C.lilac} mono>logOn</Lb>
      <Lb at="0.0s" x={130} y={pipeY(1) + 26} s={26} c={C.lilac} mono>outputLevel[ … ]</Lb>
      <CodeCard x={620} y={256} w={940} s={24} gutter={C.teal} at="4.40s" lines={[
        {t: "// gather the module's private variables into one structure", at: '4.40s', type: 14},
        {t: 'struct sLogStruct {', at: '4.40s', type: 10},
        {t: '  tBoolean logOn;', at: '4.40s', type: 10},
        {t: '  enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS];', at: '4.40s', type: 16},
        {t: '};', at: '4.40s'},
        {t: 'static struct sLogStruct gLogData;', g: C.blue, hl: '6.56s', hlOut: '12.48s'},
      ]} />
      <Lb at="10.64s" x={100} y={548} s={28} c={C.teal}>log.c · hidden in one file</Lb>
      <CodeCard x={100} y={600} w={860} s={22} gutter={C.blue} at="15.56s" lines={[
        {t: 'struct sLogStruct* LogInit(){'},
        {t: '  int i;'},
        {t: <>  struct sLogStruct *logData = <Tok at="17.04s">malloc</Tok>(sizeof(*logData));</>},
        {t: '  logData->logOn = FALSE;', hl: '18.32s', hlOut: '20.48s'},
        {t: '  for (i=0; i < NUM_LOG_SUBSYSTEMS; i++) {', hl: '20.48s', hlOut: '21.92s'},
        {t: '    logData->outputLevel[i] = eNoLogging;', hl: '20.48s', hlOut: '21.92s'},
        {t: '  }'},
        {t: '  return logData;', hl: '21.92s', hlOut: '24.20s'},
        {t: '}'},
      ]} />
      {/* the fresh bundle's cells on the heap */}
      {heap > 0 ? <div style={{position: 'absolute', left: 230, top: 942, display: 'flex', gap: 6, opacity: S.ease('17.04s', 12, 6)}}>
        {CELLS.map(([n, v, k], i) => (
          <div key={i} style={{padding: '6px 10px', borderRadius: 8, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.18), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.text, whiteSpace: 'nowrap', minWidth: i ? 150 : 150, textAlign: 'center'}}>
            {i === 0 ? <span style={{color: C.lilac}}>logOn </span> : null}{S.on(k) ? v : ' '}
          </div>
        ))}
      </div> : null}
      <Lb at="24.20s" x={1000} y={650} s={30} c={C.text}>+ one function to free it</Lb>
      <Cap at="28.88s" x={1000} y={720} w={460} s={30} c={C.lilac}>back to passing it around</Cap>
      <Illus x={1640} y={256} t="illustration" at="3.48s" />
    </>
  );
};
