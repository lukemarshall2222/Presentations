// Chapters 3 and 4: why higher-level languages won; problems of scale.
import React from 'react';
import {Easing} from 'remotion';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, interpolate, CL, rnd, Ring} from '../kit';
import {Box, Foot} from '../lib';
import {Balance, Prog, Illus, EX19, P, lerp} from '../motifs';
import {RUN1_JUMPS} from './b';

// ---------------------------------------------------------------- S0301 Four benefits
const BEN = [
  {k: 'b1', t: 'Readable, familiar notations', c: C.blue},
  {k: 'b2', t: 'Machine independence (portability)', c: C.gold},
  {k: 'b3', t: 'Libraries of programs', c: C.teal},
  {k: 'b4', t: 'Consistency checks that catch errors', c: C.green},
];
const Machine: React.FC<{kind: number; x: number; y: number; screen?: number}> = ({kind, x, y, screen = 0}) => {
  const shapes = [
    {w: 200, h: 300, r: 10}, {w: 300, h: 190, r: 22}, {w: 240, h: 240, r: 70},
  ][kind];
  return (
    <div style={{position: 'absolute', left: x - shapes.w / 2, top: y - shapes.h, width: shapes.w, height: shapes.h, borderRadius: shapes.r, background: rgba(C.slate, 0.14), border: `3px solid ${rgba(C.slate, 0.7)}`}}>
      <div style={{position: 'absolute', left: 20, right: 20, top: 20, height: 70, borderRadius: 10, background: screen ? rgba(C.blue, 0.25) : '#070b16', border: `2px solid ${screen ? C.blue : rgba(C.slate, 0.4)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1}}>
        {screen ? <span style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, color: C.text, opacity: screen, textAlign: 'center', lineHeight: 1.05}}>same<br />program</span> : null}
      </div>
      {kind === 0 ? [0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 30, right: 30, top: 130 + i * 44, height: 14, borderRadius: 7, background: rgba(C.slate, 0.3)}} />) : null}
      {kind === 1 ? <div style={{position: 'absolute', left: 30, bottom: 26, width: 120, height: 34, borderRadius: 8, background: rgba(C.slate, 0.3)}} /> : null}
      {kind === 2 ? <div style={{position: 'absolute', left: '50%', bottom: 30, width: 60, height: 60, marginLeft: -30, borderRadius: 30, border: `3px solid ${rgba(C.slate, 0.5)}`}} /> : null}
    </div>
  );
};
export const S0301: React.FC = () => {
  const S = useS();
  const mx = [1000, 1340, 1680], my = 820;
  const t = S.on('stamp') ? S.f - S.at('stamp') : -1;
  // the card visits each machine: travel 14 frames, press 6, lift 6
  const per = 30;
  const leg = Math.min(2, Math.max(0, Math.floor(t / per)));
  const ph = t < 0 ? 0 : Math.min(1, (t - leg * per) / per);
  const fromX = leg === 0 ? 1340 : mx[leg - 1], toX = mx[leg];
  const travel = interpolate(ph, [0, 0.45], [0, 1], CL);
  const press = interpolate(ph, [0.45, 0.65, 0.85], [0, 1, 0], CL);
  const cx = t < 0 ? 1340 : lerp(fromX, toX, travel);
  const cy = t < 0 ? 350 : lerp(400, 470, press) - (1 - travel) * 40;
  const done = (i: number) => (t < 0 ? 0 : (i < leg || (i === leg && ph > 0.65) ? 1 : 0));
  return (
    <>
      <H color={C.blue}>Why higher-level languages won</H>
      {BEN.map((b, i) => (
        <In key={b.k} at={b.k} x={100} y={270 + i * 150} w={720} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(b.c, 0.6)}`, borderLeft: `10px solid ${b.c}`, borderRadius: 18, padding: '20px 24px'}}>
            <T s={34} w={700}>{b.t}</T>
          </div>
        </In>
      ))}
      {S.on('b2') ? (
        <>
          {[0, 1, 2].map(i => <In key={i} at="b2" d={8 + i * 5} x={0} y={0} w={1920} h={1080} from="fade"><Machine kind={i} x={mx[i]} y={my} screen={done(i)} /></In>)}
          <In at="b2" d={4} x={cx - 150} y={cy - 60} w={300} from="fade">
            <div style={{background: rgba(C.blue, 0.3), border: `3px solid ${C.blue}`, borderRadius: 14, padding: '14px 18px', textAlign: 'center', boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
              <T s={28} w={800}>one program</T>
            </div>
          </In>
          <In at="stamp" d={100} x={880} y={860} w={920}><T s={28} w={600} c={C.dim} center>runs on different machines with little or no change</T></In>
        </>
      ) : null}
      <Foot at="fortran" y={950} s={34} c={C.gold}>Fortran became the language of choice for scientific programming.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0302 An operating system rewritten
export const S0302: React.FC = () => {
  const S = useS();
  const scanY = interpolate(S.f, [S.at('scan'), S.at('scan') + 3.2 * S.fps], [230, 900], {...CL, easing: Easing.inOut(Easing.quad)});
  const scanning = S.on('scan');
  const dip = S.sp('weigh', 12, {damping: 9});
  const back = S.sp('weigh', 60, {damping: 6, stiffness: 70});
  const quotesOut = S.lin('weigh', 12);
  return (
    <>
      <H color={C.amber}>An operating system rewritten</H>
      {/* the wall: dense amber bars, re-set as fewer blue bars behind the scanner line */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 620, height: 680, overflow: 'hidden'}}>
        {Array.from({length: 44}, (_, i) => {
          const y = i * 15.4;
          if (scanning && y + 230 < scanY) return null;
          return <div key={i} style={{position: 'absolute', left: 10 + (rnd('i' + i) > 0.7 ? 40 : 0), top: y, height: 9, width: 160 + rnd('w' + i) * 380, borderRadius: 4, background: rgba(C.amber, 0.65)}} />;
        })}
        {scanning ? Array.from({length: 18}, (_, i) => {
          const y = 14 + i * 36;
          if (y + 230 > scanY) return null;
          return <div key={'c' + i} style={{position: 'absolute', left: 10 + (rnd('j' + i) > 0.6 ? 46 : 0) + (rnd('k' + i) > 0.85 ? 46 : 0), top: y, height: 12, width: 120 + rnd('v' + i) * 300, borderRadius: 6, background: rgba(C.blue, 0.8)}} />;
        }) : null}
      </div>
      {scanning && scanY < 899 ? <div style={{position: 'absolute', left: 120, top: scanY - 3, width: 660, height: 6, background: C.text, boxShadow: `0 0 24px ${C.blue}`}} /> : null}
      <In at="wall" x={140} y={918} w={640}><T s={30} w={800} c={S.on('scan', 60) ? C.blue : C.amber}>{S.on('scan', 60) ? 'C, 1973' : 'assembly language'}</T></In>
      <Illus x={600} y={196} t="stylized" />
      {[{k: 'q1', h: 'New users and programs', t: '“would never have been written at all” in assembly'}, {k: 'q2', h: 'Readability', t: '“much more easily understood, repaired, and extended”'}, {k: 'q3', h: 'Portability, unplanned', t: '“except for a few modules, identical on each machine”'}].map((q, i) => (
        <In key={q.k} at={q.k} x={880} y={250 + i * 190} w={920}>
          <div style={{opacity: 1 - 0.93 * quotesOut, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.blue, 0.5)}`, borderRadius: 18, padding: '18px 24px'}}>
            <T s={22} w={800} c={C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>{q.h}</T>
            <T s={32} w={600} style={{marginTop: 6}}>{q.t}</T>
          </div>
        </In>
      ))}
      <In at="q1" d={4} x={880} y={200} w={900}><T s={24} w={600} c={C.dim}>Dennis Ritchie, 1978</T></In>
      {S.on('weigh') ? (
        <Svg>
          <Balance x={1340} y={340} w={700} tilt={9 - 7 * dip + 7 * back} p={S.ease('weigh', 14)} lw={1} rw={S.sp('weigh', 10)} left="convenience" right="space and time" scale={0.95} />
        </Svg>
      ) : null}
      <Foot at="weigh" d={70} y={940} s={32} c={C.green}>“…would not cause us to start writing assembly language.”</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0401 Any one change is easy
const GX = 13, GY = 7;
type Tile = {i: number; gx: number; gy: number; x: number; y: number; grp: number};
const TILES: Tile[] = Array.from({length: GX * GY}, (_, i) => {
  const gx = i % GX, gy = Math.floor(i / GX);
  return {i, gx, gy, x: 220 + gx * 118, y: 250 + gy * 92, grp: (gx < 6 ? 0 : 1) + (gy < 3 ? 0 : 2)};
});
const EDGES: [number, number][] = [];
TILES.forEach(t => {
  if (t.gx < GX - 1 && rnd('h' + t.i) < 0.62) EDGES.push([t.i, t.i + 1]);
  if (t.gy < GY - 1 && rnd('v' + t.i) < 0.55) EDGES.push([t.i, t.i + GX]);
});
const SRC = 2 * GX + 2;
const DIST: number[] = (() => {
  const d = TILES.map(() => Infinity); d[SRC] = 0; const q = [SRC];
  while (q.length) { const u = q.shift()!; for (const [a, b] of EDGES) { const v = a === u ? b : b === u ? a : -1; if (v >= 0 && d[v] === Infinity) { d[v] = d[u] + 1; q.push(v); } } }
  return d;
})();
const FAR = (() => { let best = SRC; TILES.forEach(t => { if (DIST[t.i] < Infinity && DIST[t.i] >= DIST[best] && t.gx > 8 && t.gy > 3) best = t.i; }); return best; })();
export const S0401: React.FC = () => {
  const S = useS();
  const wave = S.on('ripple') ? (S.f - S.at('ripple')) / 5 : -1;
  const g = S.ease('groups', 30);
  const pos = (t: Tile) => {
    // each group keeps its own grid shape, pulled apart from the others
    const gx0 = t.grp % 2 ? 6 : 0, gy0 = t.grp >= 2 ? 3 : 0;
    const ox = [300, 1080][t.grp % 2], oy = [300, 650][t.grp >= 2 ? 1 : 0];
    const tx = ox + (t.gx - gx0) * 84, ty = oy + (t.gy - gy0) * 62;
    return {x: lerp(t.x, tx, g), y: lerp(t.y, ty, g)};
  };
  return (
    <>
      <H color={C.red}>Problems of scale</H>
      <Svg>
        {EDGES.map(([a, b], i) => {
          const A = pos(TILES[a]), B = pos(TILES[b]);
          const same = TILES[a].grp === TILES[b].grp;
          return <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={rgba(C.slate, 0.35 * (same ? 1 : 1 - g))} strokeWidth={3} opacity={S.ease('field', 20)} />;
        })}
      </Svg>
      {TILES.map(t => {
        const {x, y} = pos(t);
        const d = DIST[t.i];
        const lit = wave >= 0 && d < Infinity ? Math.max(0, 1 - Math.abs(wave - d) / 1.2) * Math.max(0.25, 1 - d / 14) : 0;
        const isSrc = t.i === SRC && S.on('one');
        const isFar = t.i === FAR && S.on('corner');
        const col = isFar ? C.red : isSrc ? C.gold : C.blue;
        return (
          <div key={t.i} style={{position: 'absolute', left: x - 34, top: y - 24, width: 68, height: 48, borderRadius: 10, opacity: S.ease('field', 20, (t.i % 9) * 1.2),
            background: isSrc || isFar ? rgba(col, 0.7) : rgba(C.gold, lit * 0.6) || rgba(C.blue, 0.12), border: `2px solid ${isSrc || isFar ? col : lit > 0.05 ? rgba(C.gold, 0.4 + lit) : rgba(C.blue, 0.45)}`,
            boxShadow: isFar ? `0 0 30px ${C.red}` : undefined, backgroundColor: isSrc || isFar ? rgba(col, 0.7) : lit > 0.02 ? rgba(C.gold, lit * 0.6) : rgba(C.blue, 0.12)}} />
        );
      })}
      <In at="one" d={6} x={TILES[SRC].x - 120} y={TILES[SRC].y + 34} w={240} out="groups"><T s={24} w={800} c={C.gold} center>one change</T></In>
      <In at="corner" d={6} x={TILES[FAR].x - 160} y={TILES[FAR].y + 34} w={320} out="groups"><T s={24} w={800} c={C.red} center>a forgotten corner</T></In>
      {['piece 1', 'piece 2', 'piece 3', 'piece 4'].map((l, i) => (
        <In key={i} at="groups" d={30 + i * 6} x={[266, 1046][i % 2]} y={[236, 586][Math.floor(i / 2)]} w={300}><T s={26} w={800} c={C.green}>{l}</T></In>
      ))}
      <Foot at="groups" d={50} y={960} s={32} c={C.green}>understood one piece at a time</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0402 A missing symbol
export const S0402: React.FC = () => {
  const S = useS();
  const barFall = interpolate(S.f, [S.at('slot', 30), S.at('slot', 60)], [0, 1], {...CL, easing: Easing.in(Easing.quad)});
  const px = 880, py = 300, pw = 900, ph = 480;
  const draw = S.ease('path', 4 * S.fps);
  const lost = 0.42;
  const N = 120;
  const pts: string[] = [], plan: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const x = px + u * pw, yp = py + ph - u * ph * 0.85;
    plan.push(`${x},${yp}`);
    const amp = u < lost ? 0 : Math.pow((u - lost) / (1 - lost), 1.6) * 120;
    const drift = u < lost ? 0 : Math.pow((u - lost) / (1 - lost), 2) * 160;
    if (u <= draw) pts.push(`${x},${yp + drift + Math.sin((u - lost) * 46) * amp}`);
  }
  const end = pts[pts.length - 1]?.split(',').map(Number) || [px, py + ph];
  return (
    <>
      <In at="date" x={100} y={130} w={1700}><T s={56} w={800}>22 July 1962 · <span style={{color: C.blue}}>Mariner I</span></T><T s={30} w={500} c={C.dim}>an uncrewed probe, bound for Venus</T></In>
      <In at="slot" x={140} y={330} w={600}>
        <div style={{position: 'relative', height: 220, display: 'flex', alignItems: 'flex-end', gap: 50}}>
          <div style={{position: 'relative', width: 160, height: 200}}>
            <div style={{position: 'absolute', left: 30, top: 20, width: 100, height: 14, border: `3px dashed ${rgba(C.red, 0.8)}`, borderRadius: 4, opacity: barFall > 0 ? 1 : 0}} />
            <div style={{position: 'absolute', left: 30, top: 20 + barFall * 600, width: 100, height: 14, background: C.text, borderRadius: 4, transform: `rotate(${barFall * 50}deg)`, opacity: 1 - barFall}} />
            <div style={{position: 'absolute', left: 20, top: 30, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 170, color: C.text, lineHeight: 1}}>R</div>
          </div>
          <div style={{paddingBottom: 30}}>
            <T s={30} w={700} c={C.dim}>with the bar:</T>
            <T s={34} w={800}>smooth this data</T>
            <T s={30} w={700} c={C.red} style={{marginTop: 10}}>without it: raw data</T>
          </div>
        </div>
      </In>
      <In at="rule" x={140} y={610} w={640}>
        <div style={{border: `2px solid ${rgba(C.slate, 0.5)}`, borderRadius: 16, padding: '16px 20px'}}>
          <T s={21} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the effect, in words</T>
          <T s={30} w={600} style={{marginTop: 6}}>if radar contact is lost, leave the flight path alone</T>
          <T s={30} w={700} c={C.red} style={{marginTop: 8}}>it was corrected anyway, on bad data</T>
        </div>
      </In>
      <In at="path" x={0} y={0} w={1920} h={1080} from="fade">
        <Svg>
          <rect x={px + lost * pw} y={py - 40} width={(1 - lost) * pw} height={ph + 80} fill={rgba(C.red, 0.07)} />
          <text x={px + lost * pw + 14} y={py - 10} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={24}>radar contact lost</text>
          <polyline points={plan.join(' ')} fill="none" stroke={rgba(C.blue, 0.6)} strokeWidth={4} strokeDasharray="12 10" />
          <polyline points={pts.join(' ')} fill="none" stroke={C.gold} strokeWidth={5} />
          <line x1={px} y1={py + ph + 40} x2={px + pw} y2={py + ph + 40} stroke={C.line} strokeWidth={3} />
          <text x={px} y={py + ph + 78} fill={C.dim} fontFamily={FONT} fontSize={24}>launch</text>
          <text x={px + pw} y={py + ph + 78} fill={C.dim} fontFamily={FONT} fontSize={24} textAnchor="end">about five minutes</text>
          <text x={px + pw * 0.62} y={py + ph * 0.2} fill={rgba(C.blue, 0.8)} fontFamily={FONT} fontSize={24}>planned</text>
        </Svg>
        <Illus x={px} y={py - 80} t="illustration, not telemetry" />
      </In>
      {S.on('boom') ? (
        <div style={{position: 'absolute', left: end[0] - 40, top: end[1] - 40, width: 80, height: 80, borderRadius: 40, background: rgba(C.red, 0.85 * S.sp('boom')), boxShadow: `0 0 50px ${C.red}`, transform: `scale(${S.sp('boom')})`}} />
      ) : null}
      <In at="boom" d={10} x={1180} y={905} w={640}><T s={32} w={800} c={C.red}>destroyed, before it could endanger anyone</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0403 The hearing
const HEAR = [
  {k: 'q1', who: 'A member of Congress', t: 'Does NASA check to see that the computers are correctly programmed?'},
  {k: 'q2', who: 'A NASA official', t: 'This is a minute detail of the program…'},
  {k: 'q3', who: 'A NASA official', t: '…there were 300 runs made of this program…'},
  {k: 'q4', who: 'A member of Congress', t: 'My point is that we know of one error, but we do not know if there were others.'},
];
const WEDGE: [number, number] = [332, 360];
const inWedge = (deg: number) => deg > WEDGE[0] && deg < WEDGE[1];
export const S0403: React.FC = () => {
  const S = useS();
  const cx = 1420, cy = 580, R = 300;
  const eyeP = S.ease('eye', 24);
  const nDots = Math.floor(interpolate(S.f, [S.at('dots'), S.at('dots') + 3 * S.fps], [0, 300], CL));
  const wedge = S.ease('wedge', 20);
  const arc = (a0: number, a1: number, r: number) => {
    const p0 = [cx + r * Math.cos(a0 * Math.PI / 180), cy + r * Math.sin(a0 * Math.PI / 180)];
    const p1 = [cx + r * Math.cos(a1 * Math.PI / 180), cy + r * Math.sin(a1 * Math.PI / 180)];
    return `M${cx},${cy} L${p0[0]},${p0[1]} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0]},${p1[1]} Z`;
  };
  return (
    <>
      <In at="page" x={110} y={150} w={860} h={810}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', background: '#f3f0e6', borderRadius: 10, padding: '28px 36px', boxShadow: '0 30px 70px rgba(0,0,0,0.55)'}}>
          <div style={{fontFamily: 'Georgia, serif', fontSize: 20, color: '#555', letterSpacing: 1.5, textTransform: 'uppercase'}}>Hearing · House Committee on Science and Astronautics · 31 July 1962</div>
          {HEAR.map((h, i) => {
            const sw = S.ease(h.k, 26);
            return (
              <div key={i} style={{marginTop: 26}}>
                <div style={{fontFamily: 'Georgia, serif', fontSize: 22, color: '#666', fontVariant: 'small-caps'}}>{h.who}:</div>
                <div style={{position: 'relative', fontFamily: '"Courier New", monospace', fontSize: 28, color: '#1d1d1d', lineHeight: 1.35}}>
                  <span style={{background: `linear-gradient(90deg, rgba(255,226,80,0.75) ${sw * 100}%, transparent ${sw * 100}%)`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{h.t}</span>
                </div>
              </div>
            );
          })}
        </div>
      </In>
      <In at="disc" x={0} y={0} w={1920} h={1080} from="fade">
        <Svg>
          <circle cx={cx} cy={cy} r={R} fill={rgba(C.slate, 0.08)} stroke={rgba(C.slate, 0.5)} strokeWidth={3} />
          {eyeP > 0 ? <path d={arc(150, 150 + 150 * eyeP, R)} fill={rgba(C.violet, 0.22)} /> : null}
          {Array.from({length: nDots}, (_, i) => {
            let a = 2 + rnd('a' + i) * 148, r = Math.sqrt(rnd('r' + i)) * (R - 14);
            if (rnd('s' + i) < 0.3) a = 302 + rnd('b' + i) * 26;
            return <circle key={i} cx={cx + r * Math.cos(a * Math.PI / 180)} cy={cy + r * Math.sin(a * Math.PI / 180)} r={4} fill={C.teal} />;
          })}
          {wedge > 0 ? <path d={arc(WEDGE[0], WEDGE[1], R)} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" opacity={wedge} /> : null}
          <text x={cx} y={cy - R - 24} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={800} fontSize={26}>ALL INPUTS</text>
        </Svg>
      </In>
      <In at="eye" x={1000} y={800} w={220}><T s={26} w={800} c={C.violet}>code inspection</T><T s={22} w={500} c={C.dim}>imagine what it will do</T></In>
      <In at="dots" x={1500} y={880} w={380}><T s={26} w={800} c={C.teal}>300 test runs</T><T s={22} w={500} c={C.dim}>foresee every use</T></In>
      <In at="wedge" x={1550} y={220} w={360}><T s={28} w={800} c={C.red}>loss of radar contact</T><T s={22} w={500} c={C.dim}>never tested</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0404 Does it stop? (pause beat 2)
const Odometer: React.FC<{v: number; digits?: number; s?: number}> = ({v, digits = 7, s = 64}) => (
  <div style={{display: 'flex', fontFamily: MONO, fontWeight: 700, fontSize: s, color: C.red, height: s * 1.2, overflow: 'hidden'}}>
    {Array.from({length: digits}, (_, i) => {
      const k = digits - 1 - i;
      const col = (v / Math.pow(10, k)) % 10;
      const show = v >= Math.pow(10, k) || k === 0;
      return (
        <div key={i} style={{width: s * 0.62, position: 'relative', opacity: show ? 1 : 0.15}}>
          <div style={{position: 'absolute', top: -col * s * 1.2, left: 0}}>
            {Array.from({length: 11}, (_, d) => <div key={d} style={{height: s * 1.2, lineHeight: `${s * 1.2}px`}}>{d % 10}</div>)}
          </div>
        </div>
      );
    })}
  </div>
);
export const S0404: React.FC = () => {
  const S = useS();
  const U = 46, bx = 900, by = 380;
  // 17 - 5 - 5 - 5 - 5 = -3, then + 5 = 2
  const cuts = Math.floor(interpolate(S.f, [S.at('cut', 10), S.at('cut', 10) + 4 * 22], [0, 4.999], CL));
  const val = S.on('back', 10) ? 2 : 17 - 5 * (S.on('cut', 10) ? cuts : 0);
  const zeroT = S.on('zero') ? (S.f - S.at('zero')) / S.fps : 0;
  const passes = S.on('zero') ? Math.pow(10, 1 + zeroT * 0.55) : 0;
  const knife = S.on('zero') ? ((S.f - S.at('zero')) % 10) / 10 : 0;
  return (
    <>
      <H color={C.amber} sub="a seven-line program for the same machine">Does it stop?</H>
      <In at="prog" x={0} y={0} w={1920} h={1080} from="fade"><Prog x={120} y={300} w={600} prog={EX19} lh={56} s={28} /></In>
      <In at="q" x={900} y={250} w={900}><T s={36} w={700}>17 and 5 → <span style={{color: C.gold}}>?</span> &nbsp;&nbsp;·&nbsp;&nbsp; 5 and 0 → <span style={{color: C.gold}}>?</span></T></In>
      <Ring x={1700} y={200} />
      {S.on('cut') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            <line x1={bx + 3 * U} y1={by - 30} x2={bx + 3 * U} y2={by + 80} stroke={C.dim} strokeWidth={3} />
            <text x={bx + 3 * U} y={by + 110} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>0</text>
            {Array.from({length: Math.max(0, val)}, (_, i) => <rect key={'p' + i} x={bx + 3 * U + i * U + 2} y={by} width={U - 4} height={50} rx={6} fill={S.on('back', 10) ? C.green : C.blue} />)}
            {val < 0 ? Array.from({length: -val}, (_, i) => <rect key={'n' + i} x={bx + 3 * U - (i + 1) * U + 2} y={by} width={U - 4} height={50} rx={6} fill={rgba(C.red, 0.7)} />) : null}
            {Array.from({length: S.on('back', 10) ? 3 : Math.min(cuts, 4)}, (_, i) => <rect key={'c' + i} x={bx + 3 * U + (12 - i * 5) * U + 8} y={by + 150 + i * 4} width={5 * U - 16} height={30} rx={6} fill={rgba(C.slate, 0.35)} />)}
          </svg>
          <In at="cut" x={bx} y={by - 70} w={800}><T s={28} w={700} c={C.dim}>value: <span style={{color: val < 0 ? C.red : C.text, fontFamily: MONO}}>{val}</span> {S.on('back', 10) ? <span style={{color: C.green}}>→ writes 2, the remainder</span> : '· take away 5'}</T></In>
        </>
      ) : null}
      {S.on('zero') ? (
        <>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
            {Array.from({length: 5}, (_, i) => <rect key={i} x={bx + 3 * U + i * U + 2} y={660} width={U - 4} height={50} rx={6} fill={C.blue} />)}
            <line x1={bx + 8 * U + 6} y1={630 + knife * 20} x2={bx + 8 * U + 6} y2={740} stroke={C.red} strokeWidth={4} opacity={0.4 + 0.6 * (1 - knife)} />
          </svg>
          <In at="zero" x={bx} y={590} w={800}><T s={28} w={700} c={C.dim}>5 and 0 · take away 0 …</T></In>
          <In at="zero" d={10} x={bx + 8 * U + 60} y={650} w={600}>
            <T s={22} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>passes</T>
            <div style={{position: 'relative', height: 80}}><CameraMotionBlur shutterAngle={180} samples={6}><Odometer v={passes} /></CameraMotionBlur></div>
          </In>
        </>
      ) : null}
      <Foot at="rule" y={900} s={32} c={C.amber}>It stops only if the second number is positive, or the first is smaller.</Foot>
      <In at="rule" d={30} x={100} y={960} w={1720}><T s={28} w={600} c={C.dim} center>Ordinary division tests would all pass.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0405 Organizing complexity
export const S0405: React.FC = () => {
  const S = useS();
  const st = S.ease('straight', 40);
  const fade = S.lin('straight', 20, 30);
  const x = 700, y = 300, lh = 34;
  return (
    <>
      <In at="quote" x={100} y={140} w={1720}>
        <div style={{borderLeft: `6px solid ${C.green}`, paddingLeft: 26}}>
          <T s={44} w={700} lh={1.2}>“Program testing can be used to show the presence of bugs, but never to show their absence!”</T>
          <T s={26} w={600} c={C.dim} style={{marginTop: 8}}>Edsger Dijkstra, 1972</T>
        </div>
      </In>
      {S.on('tangle') && fade < 1 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, opacity: 1 - fade}} width={1920} height={1080}>
          {RUN1_JUMPS.map(([a, b], i) => {
            const ya = y + (a - 0.5) * lh, yb = y + (b - 0.5) * lh;
            const bulge = (60 + Math.abs(b - a) * 16) * (1 - st);
            return <path key={i} d={`M${x},${ya} C${x - bulge},${ya} ${x - bulge},${yb} ${x},${yb}`} fill="none" stroke={C.amber} strokeWidth={4} opacity={S.ease('tangle', 14, i * 3)} />;
          })}
        </svg>
      ) : null}
      {S.on('tangle') ? <In at="tangle" x={x - 330} y={y + 16 * lh + 14} w={420}><T s={24} w={700} c={C.amber} center>{S.on('straight') ? '' : 'the jumps from the sixteen-line program'}</T></In> : null}
      {['piece 1', 'piece 2', 'piece 3'].map((t, i) => (
        <In key={i} at="straight" d={30 + i * 8} x={820} y={y + i * 190} w={560} h={170}>
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `3px solid ${C.green}`, borderRadius: 18, background: rgba(C.green, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px'}}>
            <T s={34} w={800}>{t}</T>
            <div style={{fontSize: 60, color: C.green, opacity: S.ease('straight', 12, 70 + i * 14), transform: `scale(${S.sp('straight', 70 + i * 14)})`}}>✓</div>
          </div>
        </In>
      ))}
      <In at="straight" d={10} x={1420} y={y + 40} w={420}><T s={34} w={700} lh={1.25}>“the art of programming is the art of organising complexity”</T></In>
      <Foot at="checks" y={930} s={36} c={C.green}>A role for programming languages: ways of organizing computations.</Foot>
    </>
  );
};
