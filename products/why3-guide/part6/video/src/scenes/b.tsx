// Chapters 2 and 3: ghost code and assignment; references without bangs.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Illus, Code, W, Lb, Note, ChipAt, lerp, clamp01, Strike} from './_shared';
import {SWAP0, SWAP_SIM, SWAP_SEQ} from '../model';

// ---------------------------------------------------------------- S0201 The wire comes off
const along = (pts: number[][], amp: number, per: number) => {
  // a copper helix seen side-on: a sine wave riding a polyline
  let d = '', acc = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
    const n = Math.ceil(L / 4);
    for (let k = 0; k <= n; k++) {
      const t = k / n, s = acc + t * L, o = Math.sin((s / per) * Math.PI * 2) * amp;
      d += `${d ? 'L' : 'M'}${(x1 + (x2 - x1) * t + nx * o).toFixed(1)},${(y1 + (y2 - y1) * t + ny * o).toFixed(1)} `;
    }
    acc += L;
  }
  return d;
};
const TRUNK = [[470, 830], [450, 700], [500, 600], [470, 500], [530, 400]];
const BR = [[[480, 640], [340, 560]], [[485, 540], [650, 470]], [[505, 450], [400, 360]]];
const LEAVES = [[320, 530, 80], [680, 445, 86], [400, 330, 72], [560, 350, 80], [470, 270, 62]];
type SegT = [string, boolean?];
const CODE_LINES: SegT[][] = [
  [['let f (x: int) '], ['(ghost steps: int)', true], [' : int =']],
  [['  '], ['let ghost old_x = x in', true]],
  [['  …']],
];
export const S0201: React.FC = () => {
  const S = useS();
  const off = S.ease('off', 30);
  const g = 1 - off;
  return (
    <>
      <H color={W.ghost}>The wire comes off</H>
      <Svg>
        <g opacity={S.lin('tree', 12)}>
          <polygon points="330,830 630,830 600,900 360,900" fill="#6b3d2a" stroke="#3a1f14" strokeWidth={4} />
          <path d={`M${TRUNK.map(p => p.join(',')).join(' L')}`} fill="none" stroke="#4a3322" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
          {BR.map((b, i) => <path key={i} d={`M${b[0].join(',')} L${b[1].join(',')}`} stroke="#4a3322" strokeWidth={16} strokeLinecap="round" />)}
          {LEAVES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#2f6b3c" stroke="#1d4a28" strokeWidth={4} />)}
          {/* copper wire: falls away on "removed" */}
          <g opacity={g} transform={`translate(${off * 30},${off * 260}) rotate(${off * 14} 480 600)`}>
            <path d={along(TRUNK, 20, 26)} fill="none" stroke="#d0844a" strokeWidth={5} />
            {BR.map((b, i) => <path key={i} d={along(b, 11, 18)} fill="none" stroke="#d0844a" strokeWidth={4} />)}
          </g>
          {/* the outline of the wired tree, traced over the unwired one: it matches */}
          {S.on('never') ? <g opacity={S.lin('never', 12)} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8">
            {LEAVES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 2} />)}
            <path d={`M${TRUNK.map(p => p.join(',')).join(' L')}`} />
          </g> : null}
          {/* dotted link from the wire to the ghost code */}
          <path d="M560,600 C700,560 820,420 990,370" fill="none" stroke={W.ghost} strokeWidth={3} strokeDasharray="3 9" opacity={g * S.lin('tree', 12, 20)} />
        </g>
      </Svg>
      <In at="tree" d={8} x={980} y={290} w={840}>
        <div style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '18px 26px', color: C.text}}>
          {CODE_LINES.map((ln, i) => (
            <div key={i} style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.45, whiteSpace: 'pre', color: C.text}}>
              {ln.map(([t, gh], j) => <span key={j} style={{color: gh ? W.ghost : C.text, opacity: gh ? 0.15 + 0.85 * g : 1, fontWeight: gh ? 700 : 500}}>{t}</span>)}
            </div>
          ))}
        </div>
      </In>
      <Illus x={1660} y={256} at="tree" d={10} />
      <Lb at="never" d={8} x={160} y={930} s={28} c={C.gold} wt={700}>results unchanged · observable memory unchanged</Lb>
      {/* where ghost may appear */}
      {[['(ghost x: int)', 'parameter'], [': (int, ghost int)', 'result'], ['let ghost y = …', 'let binding'], ['| (a, ghost b) -> …', 'pattern']].map(([t, n], i) => (
        <In key={i} at="list" d={i * 14} x={1000 + (i % 2) * 410} y={500 + Math.floor(i / 2) * 96} from="pop">
          <div style={{fontFamily: MONO, fontSize: 26, color: W.ghost, background: rgba(W.ghost, 0.12), border: `2px solid ${rgba(W.ghost, 0.7)}`, borderRadius: 10, padding: '6px 14px'}}>{t}</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 2}}>{n}</div>
        </In>
      ))}
      {S.on('prog') ? <div style={{position: 'absolute', left: 980, top: 488, width: 840, height: 200, border: `3px solid ${C.blue}`, borderRadius: 14, opacity: S.lin('prog', 10), color: C.text}}>
        <div style={{position: 'absolute', right: 14, top: -20, background: C.bg, padding: '0 10px', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.blue}}>programs</div>
      </div> : null}
      <In at="prog" d={10} x={980} y={720} w={840}>
        <div style={{border: `3px solid ${C.line}`, borderRadius: 14, padding: '14px 20px', background: rgba(C.panel, 0.7), color: C.text}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.dim, marginBottom: 8}}>logic</div>
          <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
            {['ghost x', 'ghost int', 'let ghost', 'ghost b'].map(t => (
              <div key={t} style={{position: 'relative', fontFamily: MONO, fontSize: 24, color: C.dim, border: `2px solid ${C.line}`, borderRadius: 8, padding: '4px 12px'}}>{t}<Strike p={S.ease('prog', 12, 16)} /></div>
            ))}
          </div>
          <div style={{fontFamily: FONT, fontSize: 25, fontStyle: 'italic', color: C.dim, marginTop: 10}}>not allowed in logical terms: there, everything is already ghost</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0202 / S0203 The one-way mirror
const MAIN = ['let ghost m = x * 2', 'x <- x + n', 'n <- n + x'];
const Mirror: React.FC<{at: string}> = ({at}) => {
  const S = useS();
  const o = S.lin(at, 12);
  return (
    <>
      <div style={{position: 'absolute', left: 420, top: 250, width: 540, height: 330, background: 'rgba(0,0,0,0.35)', borderRadius: '18px 0 0 18px', opacity: o}} />
      <div style={{position: 'absolute', left: 960, top: 250, width: 540, height: 330, background: rgba('#ffffff', 0.08), borderRadius: '0 18px 18px 0', opacity: o}} />
      <div style={{position: 'absolute', left: 950, top: 240, width: 20, height: 350, background: 'linear-gradient(90deg,#8fa4c8,#e9f0ff,#8fa4c8)', borderRadius: 6, opacity: o, boxShadow: '0 0 24px rgba(180,200,255,0.4)'}} />
      <Lb at={at} x={450} y={266} s={28} c={C.dim} wt={800}>ghost side</Lb>
      <Lb at={at} x={1320} y={266} s={28} c={C.text} wt={800}>real side</Lb>
      <Svg>
        {/* the eye on the ghost side looks through */}
        <g opacity={o} transform="translate(560,470)">
          <path d="M-50,0 Q0,-36 50,0 Q0,36 -50,0 Z" fill="#e8ecf6" stroke={C.slate} strokeWidth={3} />
          <circle cx={6} cy={0} r={16} fill="#3b5998" /><circle cx={9} cy={-3} r={6} fill="#0a0f1f" />
        </g>
        {/* on the real side, the glass shows only a reflection */}
        <g opacity={o * 0.35}><rect x={985} y={300} width={60} height={240} rx={8} fill={rgba('#ffffff', 0.25)} /></g>
      </Svg>
      <In at={at} d={4} x={700} y={420} from="pop"><Box name="n" c={W.ghost} /></In>
      <In at={at} d={8} x={1180} y={420} from="pop"><Box name="x" c={C.blue} /></In>
    </>
  );
};
const Box: React.FC<{name: string; c: string}> = ({name, c}) => (
  <div style={{width: 120, height: 100, borderRadius: 14, border: `4px solid ${c}`, background: rgba(c, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.text}}>{name}</div>
);
const MirrorCode: React.FC<{at: string; chips?: boolean}> = ({at, chips}) => {
  const S = useS();
  return (
    <In at={at} d={6} x={560} y={620} w={800}>
      <div style={{fontFamily: MONO, fontSize: 25, color: C.dim, marginBottom: 8, whiteSpace: 'pre'}}>let ref x = 0         let ghost ref n = 0</div>
      <div style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, padding: '16px 26px', color: C.text}}>
        {MAIN.map((l, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, height: 64, color: C.text}}>
            <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.dim, width: 30}}>{i + 1}</span>
            <span style={{fontFamily: MONO, fontSize: 36, color: C.text, whiteSpace: 'pre'}}>{l}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', right: 0, top: -2}}><span style={{fontFamily: FONT, fontSize: 19, fontWeight: 700, letterSpacing: 2, color: C.dim}}>ILLUSTRATION</span></div>
    </In>
  );
};
export const S0202: React.FC = () => (
  <>
    <H color={W.ghost}>Pause: which line is rejected?</H>
    <Mirror at="q" />
    <MirrorCode at="q" />
    <Ring x={1720} y={330} />
  </>
);
export const S0203: React.FC = () => {
  const S = useS();
  const hit = S.ease('x', 18, 10);
  return (
    <>
      <H color={W.ghost}>Information flows one way</H>
      <Mirror at={0} />
      <MirrorCode at={0} />
      <Svg>
        {/* line 2: n tries to cross into x and stops at the glass */}
        {S.on('x', 10) ? <g>
          <line x1={830} y1={470} x2={lerp(830, 940, hit)} y2={470} stroke={W.invalid} strokeWidth={7} strokeLinecap="round" />
          {hit > 0.95 ? <g><line x1={944} y1={440} x2={944} y2={500} stroke={W.invalid} strokeWidth={8} /><text x={930} y={400} fill={W.invalid} fontFamily={FONT} fontWeight={800} fontSize={28} textAnchor="end">blocked</text></g> : null}
        </g> : null}
      </Svg>
      <Svg>
        {/* lines 1 and 3: x flows into the ghost side */}
        <Arrow at="ok" d={4} x1={1180} y1={500} x2={830} y2={500} color={W.proved} w={6} bend={-40} />
        <Arrow at="ok" d={20} x1={1180} y1={540} x2={830} y2={540} color={W.proved} w={6} bend={40} />
      </Svg>
      <ChipAt at="x" x={1240} y={730} status="invalid" size={30} />
      <ChipAt at="ok" d={4} x={1240} y={666} status="proved" size={30} />
      <ChipAt at="ok" d={20} x={1240} y={794} status="proved" size={30} />
      <Lb at="flow" x={420} y={196} w={1080} center s={32} c={C.gold} wt={800}>real → ghost: yes · ghost → real: no</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0204 All at once
const Trapeze: React.FC<{x: number; label: string; val: number; glow: number}> = ({x, label, val, glow}) => (
  <g>
    <line x1={x - 70} y1={250} x2={x - 70} y2={470} stroke={C.slate} strokeWidth={4} />
    <line x1={x + 70} y1={250} x2={x + 70} y2={470} stroke={C.slate} strokeWidth={4} />
    <rect x={x - 90} y={466} width={180} height={16} rx={8} fill="#c8a060" stroke="#6a4a20" strokeWidth={3} />
    <text x={x} y={520} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill={C.text}>{label}</text>
  </g>
);
const Token: React.FC<{x: number; y: number; v: number; glow?: number; o?: number; r?: number}> = ({x, y, v, glow = 0, o = 1, r = 44}) => (
  <g opacity={o}>
    {glow > 0 ? <circle cx={x} cy={y} r={r + 14} fill={rgba(C.gold, 0.35 * glow)} /> : null}
    <circle cx={x} cy={y} r={r} fill={C.panel2} stroke={C.gold} strokeWidth={4} />
    <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={r * 1.05} fill={C.text}>{v}</text>
  </g>
);
export const S0204: React.FC = () => {
  const S = useS();
  const glow = S.lin('read', 8) * (1 - S.lin('write', 10, 30));
  const fly = S.ease('write', 26);
  const XL = 1000, XR = 1540, TYk = 400;
  // both values travel at once along arcs, landing on the opposite bars
  const arc = (a: number, b: number, t: number) => [lerp(a, b, t), TYk - Math.sin(Math.PI * t) * 150];
  const [ax, ay] = arc(XL, XR, fly), [bx, by] = arc(XR, XL, fly);
  // the one-by-one replay (faint, below): step 1 x.f <- y.f, step 2 y.f <- x.f
  const s1 = S.ease('write', 16, 50), s2 = S.ease('write', 16, 80);
  return (
    <>
      <H color={C.gold}>All at once</H>
      <In at="card" x={100} y={280} w={720}>
        <Code size={34} code={'x.f, y.f <- y.f, x.f'} tag="illustration" />
      </In>
      <Svg>
        <g opacity={S.lin('card', 12)}>
          <line x1={860} y1={250} x2={1700} y2={250} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
          <Trapeze x={XL} label="x.f" val={SWAP0.xf} glow={glow} />
          <Trapeze x={XR} label="y.f" val={SWAP0.yf} glow={glow} />
          <Token x={ax} y={ay} v={SWAP0.xf} glow={glow} />
          <Token x={bx} y={by} v={SWAP0.yf} glow={glow} />
        </g>
      </Svg>
      <Lb at="write" d={28} x={1060} y={560} s={30} c={C.gold} wt={800}>{`simultaneous: swap → x.f = ${SWAP_SIM.xf}, y.f = ${SWAP_SIM.yf}`}</Lb>
      {/* faint replay of the one-at-a-time version */}
      {S.on('write', 44) ? (
        <div style={{position: 'absolute', left: 100, top: 460, width: 720, opacity: 0.75 * S.lin('write', 10, 44), color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.dim}}>x.f &lt;- y.f; y.f &lt;- x.f</div>
          <div style={{display: 'flex', gap: 30, marginTop: 12, alignItems: 'center'}}>
            {[['x.f', s1 > 0.5 ? SWAP_SEQ.xf : SWAP0.xf], ['y.f', s2 > 0.5 ? SWAP_SEQ.yf : SWAP0.yf]].map(([n, v]) => (
              <div key={n as string} style={{fontFamily: MONO, fontSize: 30, color: C.slate, border: `2px dashed ${C.line}`, borderRadius: 10, padding: '6px 16px'}}>{n} = <b style={{color: C.text}}>{v}</b></div>
            ))}
          </div>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, marginTop: 10, opacity: S.lin('write', 10, 96)}}>one by one: both {SWAP_SEQ.yf}</div>
        </div>
      ) : null}
      {/* collection elements don't fit */}
      {S.on('coll') ? (() => {
        const u = S.ease('coll', 16, 30);
        const tryUp = (S.ease('coll', 16, 70) - S.ease('coll', 14, 92)) * 0.5;
        return (
          <div style={{position: 'absolute', left: 1000, top: 760 - tryUp * 90, color: C.text}}>
            <div style={{position: 'relative', fontFamily: MONO, fontSize: 36, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 14, padding: '12px 24px', opacity: S.lin('coll', 10)}}>
              <span style={{opacity: 1 - u}}>a[i] &lt;- v</span>
              <span style={{position: 'absolute', left: 24, top: 12, opacity: u, color: C.text}}>([]&lt;-) a i v</span>
              <span style={{visibility: 'hidden'}}>{'([]<-) a i v'.slice(10)}</span>
            </div>
          </div>
        );
      })() : null}
      {S.on('coll') ? <div style={{position: 'absolute', left: 1000, top: 640, width: 300, height: 64, border: `3px dashed ${rgba(C.gold, 0.6)}`, borderRadius: 12, opacity: S.lin('coll', 10, 50), color: C.text}}>
        <div style={{position: 'absolute', left: 320, top: 14, fontFamily: FONT, fontSize: 24, color: C.dim, whiteSpace: 'nowrap'}}>slot: a field to assign</div>
      </div> : null}
      <ChipAt at="coll" d={94} x={1420} y={776} status="invalid" name="a call, not a field" size={26} />
    </>
  );
};

// ---------------------------------------------------------------- S0301 The phrasebook
const PHRASES: {k: string; a: string; b: string}[] = [
  {k: 'amp', a: 'let &x = ... in', b: 'let (x: ref ...) = ... in'},
  {k: 'read', a: 'f x', b: 'f x.contents'},
  {k: 'assign', a: 'x <- ...', b: 'x.contents <- ...'},
  {k: 'sugar', a: 'let ref x = ...', b: 'let &x = ref ...'},
];
export const S0301: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.blue}>The phrasebook</H>
      <In at="box" x={100} y={250} w={1060} h={560} from="fade">
        <div style={{position: 'relative', width: 1060, height: 560, color: C.text}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 525, height: 560, background: '#e9e1cc', borderRadius: '16px 4px 4px 16px', boxShadow: 'inset -14px 0 20px rgba(0,0,0,0.18)'}} />
          <div style={{position: 'absolute', left: 535, top: 0, width: 525, height: 560, background: '#efe7d3', borderRadius: '4px 16px 16px 4px', boxShadow: 'inset 14px 0 20px rgba(0,0,0,0.18)'}} />
          <div style={{position: 'absolute', left: 40, top: 26, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#7a2b1c'}}>you write</div>
          <div style={{position: 'absolute', left: 575, top: 26, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#7a2b1c'}}>Why3 reads</div>
        </div>
      </In>
      {S.on('old') ? <div style={{position: 'absolute', left: 140, top: 330, opacity: 0.7 * S.lin('old', 10), color: '#5a5040'}}>
        <span style={{position: 'relative', fontFamily: MONO, fontSize: 28, color: '#6a6050'}}>older code:  !x     x := …<Strike p={S.ease('old', 14, 30)} c="#a0402a" /></span>
      </div> : null}
      {PHRASES.map((p, i) => {
        const y = 420 + i * 92;
        return (
          <React.Fragment key={p.k}>
            <Lb at="decl" d={i * 5} x={140} y={y} s={30} mono c="#1d1a14" wt={700}>{p.a}</Lb>
            <Lb at={p.k} d={12} x={675} y={y} s={28} mono c="#2c3e7a" wt={700}>{p.b}</Lb>
          </React.Fragment>
        );
      })}
      <Svg>{PHRASES.map((p, i) => <Arrow key={p.k} at={p.k} x1={420} y1={440 + i * 92} x2={660} y2={440 + i * 92} color="#7a2b1c" w={3} />)}</Svg>
      <In at="logic" x={1220} y={250} w={600}>
        <Code size={28} w={600} hl={S.on('logic', 10) ? [3] : []} hlColor={C.blue} tag="copied from the source" code={'let ref x = 0 in\nwhile x < 100 do\n  invariant { 0 <= x <= 100 }\n  x <- x + 1\ndone'} />
        <div style={{fontFamily: FONT, fontSize: 26, color: C.blue, fontWeight: 700, marginTop: 10, opacity: S.lin('logic', 10, 14)}}>in the invariant, x is the contents: no bang</div>
      </In>
      <Note at="sugar" d={20} y={850}>top-level let ref, val ref, let &amp;, val &amp; allowed · such variables can't be introduced inside a logical term</Note>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Hand over the box
const INCR = `let incr (&x: ref int) =      let incr (x: ref int) =
  x <- x + 1                    x.contents <- x.contents + 1
let f () =                    let f () =
  let ref x = 0 in              let x = ref 0 in
  incr x;                       incr x;
  x                             x.contents`;
const DepositBox: React.FC<{x: number; y: number; v: number | string; o?: number; dashed?: boolean}> = ({x, y, v, o = 1, dashed}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 130, opacity: o, borderRadius: 12, background: dashed ? 'transparent' : 'linear-gradient(180deg,#9aa3b8,#6b7489)', border: `4px ${dashed ? 'dashed' : 'solid'} #3c4356`, color: C.text}}>
    <div style={{position: 'absolute', left: 12, top: 10, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#10131c', background: '#d6dae4', borderRadius: 6, padding: '0 10px'}}>x</div>
    <div style={{position: 'absolute', right: 18, top: 34, width: 96, height: 70, background: '#f4ecd8', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: '#1d1a14'}}>{v}</div>
  </div>
);
export const S0302: React.FC = () => {
  const S = useS();
  const go = S.ease('pass', 22), back = S.ease('pass', 22, 46);
  const bx = lerp(lerp(180, 760, go), 180, back);
  const v = S.on('pass', 30) ? 1 : 0;
  const alt = S.lin('pass', 10, 76);
  return (
    <>
      <H color={C.blue}>Hand over the box</H>
      {/* counter */}
      <div style={{position: 'absolute', left: 100, top: 500, width: 1060, height: 18, background: '#6a4a2a', borderRadius: 6, opacity: S.lin('counter', 10)}} />
      <In at="counter" x={740} y={250} w={300} h={250} from="fade">
        <div style={{width: 300, height: 250, border: `4px solid ${C.line}`, borderBottom: 'none', borderRadius: '18px 18px 0 0', background: rgba(C.panel2, 0.8), color: C.text}}>
          <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold, marginTop: 14}}>incr</div>
          <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 24, color: C.dim}}>function window</div>
        </div>
      </In>
      {S.on('counter') ? <DepositBox x={bx} y={360} v={v} o={S.lin('counter', 10)} /> : null}
      {/* the copy that is not passed */}
      {alt > 0 ? <div style={{position: 'absolute', left: 120, top: 540, opacity: 0.8 * alt, display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
        <div style={{position: 'relative', fontFamily: FONT, fontSize: 26, color: C.dim}}>a photocopy of the slip goes in, becomes 1; the box stays 0<Strike p={S.ease('pass', 14, 90)} /></div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.red}}>not a copy</div>
      </div> : null}
      <In at="counter" d={8} x={100} y={610} w={1060}>
        <Code w={1060} size={25} title="you write                     Why3 reads" tag="copied from the source" hl={S.on('pass') ? [5] : []} hlColor={C.gold} code={INCR} />
      </In>
      <In at="sig" x={1210} y={250} w={620}>
        <div style={{fontFamily: MONO, fontSize: 27, color: C.text, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12, padding: '10px 16px'}}>
          (ref x<span style={{opacity: 1 - 0.7 * S.lin('sig', 10, 40)}}>: int</span>) ≡ (&amp;x: ref int)
        </div>
        <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, marginTop: 6, opacity: S.lin('sig', 10, 40)}}>type annotation not required</div>
      </In>
      <In at="pass" d={70} x={1210} y={400} w={620}>
        <div style={{fontFamily: MONO, fontSize: 24, color: C.slate, lineHeight: 1.4}}>match e with (x,&amp;y) -&gt; y end<br />⇒ … (x,(y: ref ...)) -&gt; y.contents end</div>
      </In>
      <In at="logic" x={1210} y={540} w={620}>
        <div style={{border: `2px solid ${C.line}`, borderRadius: 12, padding: '10px 16px', background: rgba(C.panel, 0.7), color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.dim}}>in logic</div>
          <div style={{fontFamily: MONO, fontSize: 27, color: C.text}}>incr x <span style={{color: C.dim}}>passes</span> x<span style={{color: C.dim}}>, not</span> x.contents</div>
        </div>
      </In>
      <In at="pure" x={1210} y={700} w={620}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{fontFamily: MONO, fontSize: 27, color: C.text, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12, padding: '10px 16px'}}><span style={{color: W.kw, fontWeight: 700}}>function</span> h (&amp;x …)</div>
        </div>
      </In>
      <ChipAt at="pure" d={12} x={1215} y={770} status="invalid" name="logic has no boxes" size={24} />
    </>
  );
};

// ---------------------------------------------------------------- S0303 The breaker panel
const Switch: React.FC<{x: number; y: number; on: number; label: string; sub?: string; taped?: number}> = ({x, y, on, label, sub, taped = 0}) => (
  <div style={{position: 'absolute', left: x - 110, top: y, width: 220, textAlign: 'center', color: C.text}}>
    <div style={{position: 'relative', margin: '0 auto', width: 70, height: 110, borderRadius: 10, background: '#1a1f2e', border: `3px solid ${on > 0.5 ? W.proved : '#4a5168'}`, boxShadow: on > 0.5 ? `0 0 22px ${rgba(W.proved, 0.6 * on)}` : 'none'}}>
      <div style={{position: 'absolute', left: 14, width: 42, height: 46, borderRadius: 8, top: lerp(54, 8, on), background: on > 0.5 ? W.proved : '#8a92a8'}} />
      {taped > 0 ? <div style={{position: 'absolute', left: -30, top: 34, width: 130, height: 44, background: '#e8d9a0', opacity: taped, transform: 'rotate(-12deg)', borderRadius: 3, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1d1a14', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>&lt;-</div> : null}
    </div>
    <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, marginTop: 10}}>{label}</div>
    {sub ? <div style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>{sub}</div> : null}
  </div>
);
export const S0303: React.FC = () => {
  const S = useS();
  const main = S.ease('need', 12);
  const rowOn = (i: number) => S.ease('need', 10, 10 + i * 6);
  return (
    <>
      <H color={C.green}>The breaker panel</H>
      <In at="call" x={100} y={260} w={600}>
        <Code w={600} size={26} tag="copied from the source" code={'let f () = let ref x = 0 in g &x\n⇒\nlet f () = let x = ref 0 in g x'} hl={[1]} hlColor={C.green} />
        <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginTop: 14}}><span style={{fontFamily: MONO, color: C.text}}>&amp;</span> attaches only to a variable · works in logic</div>
      </In>
      <In at="call" d={6} x={760} y={250} w={1060} h={720} from="fade">
        <div style={{width: 1060, height: 720, borderRadius: 18, background: 'linear-gradient(180deg,#222a42,#171d33)', border: `4px solid ${C.line}`, color: C.text}} />
      </In>
      <Lb at="import" x={800} y={276} s={28} c={W.proved} wt={800}>always on: no import</Lb>
      {['let ref x', '(&x: ref t)', 'g &x'].map((l, i) => S.on('call') ? <Switch key={l} x={960 + i * 300} y={330} on={S.on('import') ? 1 : 0.0} label={l} /> : null)}
      <div style={{position: 'absolute', left: 790, top: 560, width: 1000, height: 3, background: C.line, opacity: S.lin('call', 10)}} />
      <Lb at="import" d={10} x={800} y={590} s={28} c={C.text} wt={800}><span style={{fontFamily: MONO}}>use ref.Ref</span> <span style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>(or why3.Ref.Ref)</span></Lb>
      {S.on('import', 10) ? <>
        <Switch x={860} y={680} on={main} label="main" />
        {[['ref', 'type'], ['ref', 'function'], ['.contents', 'field'], ['!', 'read'], [':=', 'write']].map(([l, sub], i) => (
          <Switch key={i} x={1020 + i * 165} y={680} on={rowOn(i)} label={l} sub={sub} taped={i === 4 ? S.ease('tape', 12, 6) : 0} />
        ))}
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Opened too early
export const S0304: React.FC = () => {
  const S = useS();
  const tear = S.ease('lost', 18, 22);
  const reach = S.ease('chain', 28, 4);
  const Y = 520;
  return (
    <>
      <H color={C.red}>Opened too early</H>
      <Lb at="gift" x={330} y={Y - 10} s={84} mono c={C.text} wt={700}>0 &lt;</Lb>
      <Lb at="gift" x={1180} y={Y - 10} s={84} mono c={C.text} wt={700}>:&lt; 17</Lb>
      <Svg>
        {/* the box: wrapped until the chain opens it */}
        <g opacity={S.lin('gift', 10)}>
          <rect x={620} y={Y - 30} width={250} height={170} rx={12} fill={tear > 0.5 ? '#f4ecd8' : '#c23a52'} stroke="#5a1a28" strokeWidth={5} />
          {tear < 1 ? <g opacity={1 - tear} transform={`translate(${tear * -40},${tear * 120}) rotate(${tear * -25} 745 ${Y + 55})`}>
            <rect x={620} y={Y - 30} width={250} height={170} rx={12} fill="#c23a52" stroke="#5a1a28" strokeWidth={5} />
            <rect x={730} y={Y - 30} width={30} height={170} fill={C.gold} />
            <rect x={620} y={Y + 40} width={250} height={30} fill={C.gold} />
            <path d={`M745,${Y - 30} q-50,-60 -70,-10 q30,20 70,10 q50,-60 70,-10 q-30,20 -70,10`} fill={C.gold} stroke="#8a6a1a" strokeWidth={3} />
            <text x={745} y={Y + 64} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#1d1a14">x</text>
          </g> : null}
          {tear > 0.3 ? <text x={745} y={Y + 80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={72} fill="#1d1a14" opacity={tear}>5</text> : null}
        </g>
        {/* the chain bracket under 0 < x */}
        {S.on('lost') ? <path d={`M340,${Y + 180} L340,${Y + 210} L${lerp(340, 870, S.ease('lost', 18))},${Y + 210} L${lerp(340, 870, S.ease('lost', 18))},${Y + 180}`} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
        {/* the hands of (:<), reaching left for a box */}
        <g opacity={S.lin('gift', 10, 10)} transform={`translate(${lerp(1030, 892, reach)},${Y + 20})`}>
          {[-30, 60].map((dy, i) => (
            <g key={i} transform={`translate(0,${dy - (i ? 1 : -1) * reach * 18})`}>
              <rect x={0} y={-22} width={130} height={44} rx={22} fill="#e8b48e" stroke="#7a4a2a" strokeWidth={3} />
              <rect x={-26} y={-18} width={44} height={36} rx={16} fill="#e8b48e" stroke="#7a4a2a" strokeWidth={3} />
            </g>
          ))}
        </g>
      </Svg>
      <Lb at="lost" d={10} x={340} y={Y + 224} s={28} c={C.gold} wt={700}>one chain: 0 &lt; x is evaluated first</Lb>
      <Lb at="chain" d={30} x={900} y={Y + 190} s={28} c={C.red} wt={700}>(:&lt;) gets a bare number</Lb>
      <Illus x={620} y={Y - 130} at="gift" d={6} />
      <Lb at="chain" d={20} x={100} y={880} w={1720} s={30} c={C.text} wt={600}>in a chain, <span style={{fontFamily: MONO}}>x</span> is dereferenced even if <span style={{fontFamily: MONO}}>(:&lt;)</span> expects a ref on its left</Lb>
    </>
  );
};
