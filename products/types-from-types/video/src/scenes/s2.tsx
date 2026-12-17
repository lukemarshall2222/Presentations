// Scenes for section 2: Type constructors
import React from 'react';
import {C, M, H, In, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Ex, Badge, Cap, Machine, machGeo, Layer, Wires, chX, lerp, clamp01, exW, txt, CW} from '../motifs';

const Brace: React.FC<{x: number; y: number; w: number; o: number; c?: string; label: string; s?: number}> = ({x, y, w, o, c = C.dim, label, s = 24}) => o > 0 ? (
  <>
    <Layer o={o}><path d={`M${x},${y} q0,14 14,14 H${x + w / 2 - 12} q12,0 12,14 q0,-14 12,-14 H${x + w - 14} q14,0 14,-14`} fill="none" stroke={c} strokeWidth={3} /></Layer>
    <div style={{position: 'absolute', left: x + w / 2 - 200, top: y + 34, width: 400, textAlign: 'center', opacity: o, ...txt(s, 600, c), fontStyle: 'italic'}}>{label}</div>
  </>
) : null;

// ---------------------------------------------------------------- F06 A function that returns a type
const MOLD = 'λα : ∗. α → α';
const FEEDS = [
  {arg: 'β', at: 'beta', flow: '15.36s', get: '17.2s', res: 'β → β', y: 500, ai: 16, left: '(λα : ∗. α → α) β'},
  {arg: 'γ', at: 'gamma', flow: '19.28s', get: '20.4s', res: 'γ → γ', y: 580, ai: 16, left: '(λα : ∗. α → α) γ'},
  {arg: '(γ → β)', at: 'arrow', flow: '22.24s', get: '26.16s', res: '(γ → β) → (γ → β)', y: 660, ai: 18, left: '(λα : ∗. α → α)(γ → β)'},
];
export const F06: React.FC = () => {
  const S = useS();
  const MX = 120, MY = 250, MS = 56;
  const grow = S.ease('2.48s', 16);
  const holes = S.ease('2.48s', 16, 12);
  const LS = 40, LX = 120;
  return (
    <>
      <H color={M.tl}>A function that returns a type</H>
      {/* the mould: λα : ∗. with two dibber holes where the αs were */}
      <Ex t={MOLD} s={MS} x={MX} y={MY} hide={[0, 1, 2, 3, 4, 5, 6, ...(holes > 0 ? [8, 12] : [])]} />
      {grow > 0 ? <Ex t="λα : ∗." s={MS} x={MX} y={MY} o={grow} style={{transform: `scaleX(${lerp(0.3, 1, grow)})`, transformOrigin: 'right center'}} /> : null}
      {holes > 0 ? [8, 12].map(i => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: chX(MX, MS, i) - 20, top: MY + MS * 0.45, width: 40, height: 40, borderRadius: 20, background: C.soil, border: `3px dashed ${rgba(M.tl, 0.8)}`, opacity: holes}} />
          {holes < 1 ? <Ex t="α" s={MS} x={chX(MX, MS, i) - MS * CW / 2} y={MY - 60 * holes} o={1 - holes} /> : null}
        </React.Fragment>
      )) : null}
      <Wires x={MX} y={MY} s={MS} a={1} bs={[8, 12]} c={M.tl} p={holes} depth={32} />
      <Brace x={MX} y={MY + 120} w={7 * MS * CW} o={S.lin('4.16s', 12)} label="takes a type α" c={M.tl} />
      <Brace x={chX(MX, MS, 8) - 20} y={MY + 120} w={5 * MS * CW + 6} o={S.lin('4.16s', 12, 8)} label="returns α → α" c={M.ty} />
      {/* nothing has this type */}
      <In at="8.48s" x={MX + exW(MOLD, MS) + 30} y={MY + 4}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Ex t=":" s={MS} />
          <div style={{width: 120, height: 62, borderRadius: 31, border: `3px dashed ${rgba(M.ty, 0.8)}`}} />
        </div>
      </In>
      <Cap x={MX + exW(MOLD, MS) + 40} y={MY + 84} at="8.48s" d={6} s={24}>nothing has this type</Cap>
      <Machine x={1220} y={240} w={440} label={MOLD} ls={32} hop="∗" out="∗" o={S.ease('10.8s', 16)} />
      {/* the feeds */}
      {FEEDS.map((f, k) => {
        if (!S.on(f.at)) return null;
        const fl = S.ease(f.flow, 18);
        const got = S.on(f.get);
        const next = FEEDS[k + 1];
        const leave = next ? S.lin(next.at, 10) : S.lin('level', 10);
        const ax = chX(LX, LS, f.ai), ay = f.y;
        return (
          <React.Fragment key={k}>
            <In at={f.at} x={LX} y={f.y}><Ex t={f.left} s={LS} /></In>
            <In at={f.get} x={LX + 25 * LS * CW} y={f.y}><Ex t={'→β  ' + f.res} s={LS} /></In>
            {fl > 0 && leave < 1 ? [8, 12].map(i => {
              const hx = chX(MX, MS, i), hy = MY + MS * 0.65;
              const x = lerp(ax, hx, fl), y = lerp(ay + 20, hy, fl) - Math.sin(fl * Math.PI) * 60;
              const sc = lerp(1, f.arg.length > 1 ? 0.62 : 1, fl);
              const w = exW(f.arg, LS);
              return <div key={i} style={{position: 'absolute', left: x - w / 2, top: y - LS * 0.65, transform: `scale(${sc})`, opacity: (got ? 1 - S.lin(f.get, 14, 16) : 1) * (1 - leave)}}><Ex t={f.arg} s={LS} c={M.tl} style={{textShadow: `0 0 12px ${rgba(M.tl, 0.7)}`}} /></div>;
            }) : null}
          </React.Fragment>
        );
      })}
      {/* one level up */}
      <In at="27.88s" x={LX + 60} y={800}><Ex t="(λx : α. f x) y        →β  f y" s={34} c={M.lam} /></In>
      {S.on('29.84s') ? (
        <>
          <Layer><path d={`M${LX - 25},${830} L${LX - 25},${530}`} stroke={C.text} strokeWidth={3} markerEnd="" /><path d={`M${LX - 37},${548} L${LX - 25},${528} L${LX - 13},${548}`} fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('29.84s', 8)} /></Layer>
          <Cap x={LX + 60} y={860} at="29.84s" s={28} c={M.tl}>one level up</Cap>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F07 More inputs
const NAT = '#f3a683', BOOL = '#8ec5e8';
const Flower: React.FC<{x: number; y: number; c: string; g: number; label: string}> = ({x, y, c, g, label}) => g > 0 ? (
  <>
    <Layer>
      <path d={`M${x},${y} q-6,-50 0,${-100 * g}`} fill="none" stroke={C.stem} strokeWidth={4} />
      <path d={`M${x},${y - 40 * g} q-26,-6 -30,-26 q22,0 30,20`} fill={rgba('#7c9a64', 0.9)} />
      {[0, 1, 2, 3, 4, 5].map(i => {
        const a = (i / 6) * Math.PI * 2;
        return <ellipse key={i} cx={x + Math.cos(a) * 16 * g} cy={y - 100 * g + Math.sin(a) * 16 * g} rx={13 * g} ry={9 * g} transform={`rotate(${(a * 180) / Math.PI} ${x + Math.cos(a) * 16 * g} ${y - 100 * g + Math.sin(a) * 16 * g})`} fill={c} />;
      })}
      <circle cx={x} cy={y - 100 * g} r={9 * g} fill="#f6e3a1" />
    </Layer>
    <div style={{position: 'absolute', left: x - 60, top: y - 170, width: 120, textAlign: 'center', opacity: g}}><Ex t={label} s={30} c={c} /></div>
  </>
) : null;
export const F07: React.FC = () => {
  const S = useS();
  const X = 640, Y = 420, W = 600;
  const g = machGeo(X, Y, W);
  const LAB = 'λα : ∗. λβ : ∗. α → β', LS = 32;
  const lx = X + (W - exW(LAB, LS)) / 2, ly = g.by + g.h / 2 - LS * 0.65;
  const w1 = S.ease('3.92s', 14), w2 = S.ease('4.76s', 14);
  const fl = S.on('map') ? 1 - S.lin('map', 12) : 1;
  const pollen = S.lin('8.8s', 20, 8);
  const pod = S.ease('8.8s', 18, 16);
  const split = S.ease('9.76s', 16);
  const slide = S.ease('13.2s', 18);
  const wire = (hx: number, ci: number, p: number) => {
    const tx = chX(lx, LS, ci), ty = ly + 4;
    const len = Math.hypot(tx - hx, ty - g.by) + 40;
    return <path d={`M${hx},${g.by - 4} C${hx},${g.by + 30} ${tx},${ty - 30} ${tx},${ty}`} fill="none" stroke={M.tl} strokeWidth={3.5} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - p)} />;
  };
  return (
    <>
      <H color={M.tl}>More inputs</H>
      <Machine x={X} y={Y} w={W} label={LAB} ls={LS} hop="∗" hop2={S.on('3.2s') ? '∗' : undefined} out="∗" o={S.ease(0, 16)} />
      {S.on('3.2s') ? <div style={{position: 'absolute', left: g.hx2 - 70, top: Y - 10, width: 140, height: 80, borderRadius: 12, background: rgba(M.ty, 0.25 * (1 - S.lin('3.2s', 16))), pointerEvents: 'none'}} /> : null}
      <Layer>
        {w1 > 0 ? wire(g.hx, 16, w1) : null}
        {w2 > 0 ? wire(g.hx2, 20, w2) : null}
      </Layer>
      {/* a cross */}
      <Flower x={g.hx} y={Y - 30} c={NAT} g={S.ease('8.24s', 14) * fl} label="nat" />
      <Flower x={g.hx2} y={Y - 30} c={BOOL} g={S.ease('8.8s', 14) * fl} label="bool" />
      <Illus x={g.hx2 + 110} y={Y - 190} t="illustration" at="8.24s" />
      {pollen > 0 && pollen < 1 ? <Layer>{Array.from({length: 9}).map((_, i) => {
        const t = clamp01(pollen * 1.4 - i * 0.05);
        const x = lerp(g.hx, g.hx2, t), y = Y - 130 - Math.sin(t * Math.PI) * 50 + (i % 3) * 8;
        return <circle key={i} cx={x + (i % 4) * 4} cy={y} r={4} fill="#f6e3a1" opacity={t > 0 && t < 1 ? 1 : 0} />;
      })}</Layer> : null}
      {pod > 0 && split < 1 ? <Layer><ellipse cx={g.cx + 10} cy={g.cy + 30} rx={34 * pod} ry={22 * pod} fill="#8a9a5b" stroke="#c4cf8a" strokeWidth={3} opacity={1 - split} /></Layer> : null}
      {split > 0 ? (
        <div style={{position: 'absolute', left: g.cx - 40, top: g.cy + 6 + split * 20, opacity: split}}>
          <Badge t="nat → bool" s={40} ink="transparent" />
        </div>
      ) : null}
      {split > 0 ? <div style={{position: 'absolute', left: g.cx - 40, top: g.cy + 6 + split * 20, opacity: split, padding: `${40 * 0.22 + 2.5}px ${40 * 0.5 + 2.5}px`}}>
        <Ex t="nat → bool" s={40} cols={{0: NAT, 1: NAT, 2: NAT, 6: BOOL, 7: BOOL, 8: BOOL, 9: BOOL}} />
      </div> : null}
      <In at="9.76s" d={10} x={240} y={820}><Ex t="(λα : ∗. λβ : ∗. α → β) nat bool  ↠β  nat → bool" s={36} /></In>
      {/* Map<K, V> */}
      <In at="13.2s" x={150} y={300}><Ex t="Map<K, V>" s={46} c={M.ty} hide={slide > 0 ? [4, 7] : []} /></In>
      {slide > 0 ? [{ch: 'K', i: 4, hx: g.hx}, {ch: 'V', i: 7, hx: g.hx2}].map((k, j) => (
        <Ex key={j} t={k.ch} s={46} c={M.ty} x={lerp(chX(150, 46, k.i), k.hx, slide) - 46 * CW / 2} y={lerp(300, Y - 70, slide)} style={{textShadow: `0 0 10px ${rgba(M.ty, 0.7)}`}} />
      )) : null}
      <Cap x={150} y={370} at="13.2s" d={6} s={24}>two type parameters</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F08 What type does a machine have?
const Packet: React.FC<{x: number; y: number; w: number; h: number; o: number; turn: number; front: string; sow: React.ReactNode; harvest: React.ReactNode; kind?: React.ReactNode}> = ({x, y, w, h, o, turn, front, sow, harvest, kind}) => {
  if (o <= 0) return null;
  const ang = turn * 180;
  const back = ang > 90;
  const sx = Math.abs(Math.cos((ang * Math.PI) / 180));
  const face: React.CSSProperties = {position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scaleX(${Math.max(0.02, sx)})`, borderRadius: 8, background: '#e9e1cc', boxShadow: '0 16px 36px rgba(0,0,0,0.5)', overflow: 'hidden'};
  return back ? (
    <div style={face}>
      <div style={{padding: '18px 24px 4px', ...txt(22, 800, '#7a6a48'), letterSpacing: 3, textTransform: 'uppercase'}}>back of packet</div>
      <div style={{margin: '0 24px', height: 2, background: '#bcae8c'}} />
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 24px 6px'}}><span style={txt(30, 800, '#3b3a35')}>sow:</span>{sow}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '6px 24px'}}><span style={txt(30, 800, '#3b3a35')}>harvest:</span>{harvest}</div>
      {kind ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, display: 'flex', justifyContent: 'center'}}>{kind}</div> : null}
    </div>
  ) : (
    <div style={face}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={20} y={20} width={w - 40} height={h * 0.5} rx={6} fill="#cfe0c0" />
        {[0, 1, 2].map(i => <path key={i} d={`M${w / 2 + (i - 1) * 60},${20 + h * 0.5} q-4,-60 0,-110`} stroke="#6e8a5a" strokeWidth={4} fill="none" />)}
        {[0, 1, 2].map(i => <circle key={'c' + i} cx={w / 2 + (i - 1) * 60} cy={20 + h * 0.5 - 116} r={14} fill="#b39dff" opacity={0.8} />)}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.5 + 44, display: 'flex', justifyContent: 'center'}}><Ex t={front} s={30} c="#2f2a5a" /></div>
    </div>
  );
};
export const F08: React.FC = () => {
  const S = useS();
  const P1 = {x: 780, y: 240, w: 380, h: 320}, P2 = {x: 1300, y: 240, w: 420, h: 320};
  const star = (k: string, s = 36) => S.on(k) ? <span style={{opacity: S.lin(k, 10)}}><Ex t="∗" s={s} /></span> : <span style={{width: 40, borderBottom: '2px dashed #9b8f70', display: 'inline-block'}}>&nbsp;</span>;
  const dimP = S.on('super') ? 1 - 0.5 * S.lin('super', 14) : 1;
  return (
    <>
      <H color={M.kd}>What type does a machine have?</H>
      <In at="2.64s" x={120} y={260}><Ex t="α : ∗" s={46} /></In>
      <Cap x={120} y={326} at="2.64s" d={6} s={24}>α is a type</Cap>
      <In at="6.4s" x={120} y={390}><Ex t="α → α : ∗" s={46} /></In>
      <div style={{opacity: dimP}}>
        <Packet {...P1} o={S.ease('so', 14)} turn={S.ease('so', 22, 16)} front="λα : ∗. α → α"
          sow={star('11.6s')} harvest={star('13.88s')} kind={S.on('15.84s') ? <span style={{opacity: S.lin('15.84s', 12)}}><Ex t="∗ → ∗" s={44} /></span> : null} />
        <In at="15.84s" d={8} x={P1.x + P1.w / 2 - exW('λα : ∗. α → α : ∗ → ∗', 30) / 2} y={P1.y + P1.h + 24}><Ex t="λα : ∗. α → α : ∗ → ∗" s={30} /></In>
        <Packet {...P2} o={S.ease('two', 14)} turn={S.ease('two', 18, 6)} front="λα : ∗. λβ : ∗. α → β"
          sow={S.on('19.04s') ? <span style={{display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin('19.04s', 10)}}><Ex t="∗" s={36} /><span style={txt(26, 700, '#3b3a35')}>, then</span><Ex t="∗" s={36} /></span> : star('19.04s')}
          harvest={star('19.04s')} kind={S.on('21.44s') ? <span style={{opacity: S.lin('21.44s', 12)}}><Ex t="∗ → (∗ → ∗)" s={40} /></span> : null} />
        <In at="21.44s" x={P2.x + P2.w / 2 - exW('λα : ∗. λβ : ∗. α → β : ∗ → (∗ → ∗)', 28) / 2} y={P2.y + P2.h + 24}><Ex t="λα : ∗. λβ : ∗. α → β : ∗ → (∗ → ∗)" s={28} /></In>
      </div>
      {/* super-types */}
      <In at="23.84s" x={150} y={700}><Ex t="∗" s={150} /></In>
      <Cap x={140} y={900} at="23.84s" d={6} s={28} c={M.kd}>the type of all types</Cap>
      <In at="26s" x={430} y={760}><Ex t="∗ → ∗" s={70} /></In>
      <Machine x={900} y={730} w={300} h={110} hop="∗" out="∗" o={S.ease('30.24s', 14)} kls={40} />
      <Cap x={1340} y={820} at="30.24s" d={8} s={28} c={M.kd} it={false}><Ex t="∗ → ∗" s={28} style={{display: 'inline-block'}} /> : the type of a machine</Cap>
    </>
  );
};
