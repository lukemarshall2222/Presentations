// S0 cold open and S1 what "atomic" means.
import React from 'react';
import {tear} from '@remotion/effects/tear';
import {C, FONT, rgba, useS} from '../kit';
import {Fx, Illus, Note, TH} from '../series';
import {paintRust} from '../rustkit';
import {A, M, G, Tx, Room, Board, Person, LOOK, Painting, Gavel, Slip, mix, seg, cl, arc} from '../world';

const n0 = (v: number) => Math.round(v).toLocaleString('en-US');

// S0-1: a ticket torn between its read and its write
export const S0001: React.FC = () => {
  const S = useS();
  const fill = S.ease('got', 40), outl = S.ease('mil', 26);
  const X = 100, W = 1720, frac = 318508 / 1e6;
  const tk = S.sp('read', -4), wr = S.lin('write', 10);
  const rip = S.ease('between', 26), land = S.ease('same', 18, 6);
  const others = [TH.A, TH.B, TH.C];
  const v = S.on('same', 22) ? 12 : 11 + [0, 1, 2].reduce((a, i) => a + Math.round(10 * S.lin('between', 8, 34 + i * 12)), 0);
  const back = S.on('same', 22);
  return (
    <>
      <Room id="01" floor={930} lamp={[960, 700]} />
      {/* the total */}
      <Tx x={X} y={122} s={38} b={700}>{'4 threads × 250,000 additions'}</Tx>
      <div style={{position: 'absolute', left: X, top: 196, width: W * outl, height: 92, borderRadius: 14, border: `4px dashed ${rgba(A.brassL, 0.8)}`, boxSizing: 'border-box', opacity: outl}} />
      <Tx x={X} y={120} w={W} right s={46} b={800} mono c={A.brassL} o={outl}>1,000,000</Tx>
      <div style={{position: 'absolute', left: X + 8, top: 204, width: Math.max(0, (W * frac - 8) * fill), height: 76, borderRadius: 9, background: `linear-gradient(180deg, ${C.red}, #b23a3f)`}} />
      {fill > 0 ? <Tx x={X + 40} y={212} s={48} b={800} mono c="#fff" o={fill}>{n0(318508 * fill)}</Tx> : null}
      {S.on('gone') ? <Tx x={X + W * frac + 40} y={216} s={40} b={700} c={C.red} o={S.lin('gone', 10)}>681,492 additions gone</Tx> : null}
      <Note x={X} y={304} at="got" d={20}>measured on one ARM64 laptop; other runs gave 297,987 to 426,228</Note>
      {/* four threads around the board before the ticket */}
      {S.on('four') ? <G><g opacity={S.lin('four', 12)}>{[LOOK.main, LOOK.A, LOOK.B, LOOK.C].map((k, i) => <Person key={i} {...k} x={[150, 420, 1500, 1770][i]} y={960} s={1.0} f={i < 2 ? 1 : -1} r={i < 2 ? [100, -190 - 14 * Math.sin(S.f / 9 + i)] : undefined} l={i >= 2 ? [-100, -190 - 14 * Math.sin(S.f / 9 + i)] : undefined} o={1 - 0.0 * i} />)}</g></G> : null}
      <Board x={770} y={690} w={380} h={220} name="counter" v={v} s={130} c={back ? C.red : A.cream} o={S.lin(0, 10)} />
      {/* the ticket */}
      {S.on('read', -4) ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, tk * 1.5) * (1 - S.lin('same', 10, 26)), transform: `translateY(${(1 - tk) * -40}px)`}}>
          <Fx x={60} y={330} w={1800} h={340} effects={rip > 0 ? [tear({progress: rip * 1.12, angle: 0, rotation: 6, jaggedness: 16})] : []}>
            <div style={{position: 'absolute', left: 290, top: 70, width: 1220, height: 190, background: `linear-gradient(175deg, ${A.paper}, ${A.paperD})`, borderRadius: 10, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}>
              {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: i * 610, top: 0, width: 610, height: 190, boxSizing: 'border-box', padding: '22px 0', textAlign: 'center', opacity: i ? 0.25 + 0.75 * wr : 1}}>
                <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: i ? A.redD : '#1e5c53', letterSpacing: 3}}>{i ? 'WRITE' : 'READ'}</div>
                <div style={{fontFamily: M, fontWeight: 700, fontSize: 29, color: A.ink, marginTop: 10, whiteSpace: 'pre'}}>{i ? 'counter.store(n + 1, Relaxed);' : 'let n = counter.load(Relaxed);'}</div>
                <div style={{fontFamily: M, fontWeight: 700, fontSize: 27, color: A.inkSoft, marginTop: 8}}>{i ? 'n + 1 = 12' : 'n = 11'}</div>
              </div>)}
              <div style={{position: 'absolute', left: 609, top: 12, height: 166, borderLeft: `3px dashed ${rgba(A.ink, 0.35)}`}} />
            </div>
          </Fx>
        </div>
      ) : null}
      {others.map((c, i) => { const d = 14 + i * 12, p = S.lin('between', 24, d); if (p <= 0 || p >= 1) return null; return <Slip key={i} x={865} y={mix(330, 720, p)} w={190} h={74} s={34} bg={c} c="#16181d" o={Math.min(1, p * 5, (1 - p) * 4)}>+ 10</Slip>; })}
      {land > 0 && land < 1 ? (() => { const [x, y] = arc(1250, 470, 900, 760, land, 30); return <Slip x={x} y={y} w={150} h={84} s={46} o={Math.min(1, (1 - land) * 5)}>12</Slip>; })() : null}
      {back ? <Tx x={1180} y={770} s={36} b={700} c={C.red} o={S.lin('same', 10, 24)}>{'41 → 12'}</Tx> : null}
      <Illus x={1180} y={830} at="between" />
    </>
  );
};

// S0-2: the gavel falls, and on contact the title is there
export const S0002: React.FC = () => {
  const S = useS();
  const hit = S.at('hit'), up = S.ease('lift', 40), dn = cl((S.f - (hit - 7)) / 7) ** 2;
  const a = mix(mix(0, 52, up), 0, dn) + (S.f > hit ? 5 * Math.exp(-(S.f - hit) / 5) * Math.abs(Math.sin((S.f - hit) / 3)) : 0);
  const on = S.f >= hit, q = cl((S.f - hit) / 16);
  return (
    <>
      <Room id="02" floor={900} lamp={[700, 380]} />
      {on ? <>
        <Tx x={110} y={150} s={210} b={800} style={{lineHeight: 1}}>{'All or\nNothing'}</Tx>
        <Tx x={118} y={610} s={60} b={600} c={A.brassL}>atomic operations in Rust</Tx>
      </> : null}
      <G>
        <ellipse cx={1340} cy={942} rx={230} ry={34} fill="#000" opacity={0.4} />
        <rect x={1170} y={880} width={340} height={56} rx={16} fill={A.wood} /><rect x={1200} y={846} width={280} height={42} rx={14} fill={A.woodL} /><rect x={1200} y={874} width={280} height={14} rx={7} fill="#000" opacity={0.25} />
        {on && q < 1 ? [0, 1, 2, 3, 4, 5].map(i => { const t = (Math.PI * (i + 0.5)) / 6; return <line key={i} x1={1340 - Math.cos(t) * mix(190, 260, q)} y1={850 - Math.sin(t) * mix(110, 190, q)} x2={1340 - Math.cos(t) * mix(220, 380, q)} y2={850 - Math.sin(t) * mix(130, 300, q)} stroke={A.brassL} strokeWidth={9} strokeLinecap="round" opacity={1 - q} />; }) : null}
        <g transform="translate(1782,731)"><Gavel x={0} y={0} a={a} s={1.28} /></g>
      </G>
    </>
  );
};

// S1-1: a lot card that shows one full face or the other
const Lot: React.FC<{x: number; y: number; w: number; sold: boolean; name?: string; o?: number; rot?: number; bg?: string}> = ({x, y, w, sold, name, o = 1, rot = 0, bg}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.58, opacity: o, transform: `rotate(${rot}deg)`, borderRadius: w * 0.04, background: bg ? bg : sold ? `linear-gradient(170deg, ${A.redL}, ${A.red})` : `linear-gradient(170deg, ${A.paper}, ${A.paperD})`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: bg ? '#16181d' : sold ? '#fff' : A.ink}}>
    {name ? <div style={{fontSize: w * 0.12, fontWeight: 700, opacity: 0.8}}>{name}</div> : null}
    <div style={{fontSize: w * 0.19, fontWeight: 800, letterSpacing: w * 0.008}}>{sold ? 'SOLD' : 'UNSOLD'}</div>
  </div>
);
export const S0101: React.FC = () => {
  const S = useS();
  const X0 = 440, X1 = 1480, mid = 960, ty = 760;
  const probes = [-400, 360, -230, 190, -110, 85, -46, 32, -14, 9];
  const k0 = S.at('look'), gap = 9;
  const idx = S.f < k0 ? -1 : Math.min(probes.length - 1, Math.floor((S.f - k0) / gap));
  const faceSold = S.f < k0 ? !S.on('not') && S.on('done') : probes[idx] > 0;
  const leave = S.ease('two', 18, -6), drop = (k: string) => cl((S.f - S.at(k)) / 9) ** 2;
  const base = S.sp('built');
  return (
    <>
      <Room id="11" floor={930} lamp={[960, 400]} />
      <div style={{opacity: 1 - leave}}>
        <Tx x={100} y={130} s={120} b={700} c={A.brassL} o={S.lin('greek', 14)} style={{fontFamily: 'Georgia, "Times New Roman", serif'}}>ἄτομος</Tx>
        <Tx x={110} y={278} s={40} c={C.dim} it o={S.lin('greek', 14, 20)}>cannot be cut</Tx>
        <Lot x={690} y={160} w={540} sold={faceSold} name="one operation" o={S.lin(0, 12)} />
        {/* the instant, along time */}
        <G>
          <rect x={X0 - 160} y={ty} width={mid - X0 + 160} height={70} fill={A.paperD} opacity={S.lin('done', 12)} /><rect x={mid} y={ty} width={X1 - mid + 160} height={70} fill={A.red} opacity={S.lin('done', 12)} />
          {probes.map((p, i) => { if (S.f < k0 + i * gap) return null; const q = S.ease('look', 8, i * gap), act = i === idx; return (
            <g key={i} transform={`translate(${mid + p},${mix(560, ty + 6, q)})`} opacity={act ? 1 : 0.45}><path d="M0,0 L-13,-34 L-13,-120 L13,-120 L13,-34 Z" fill="#cfd6df" stroke="#59626f" strokeWidth={2} /><path d="M0,0 L-13,-34 L-13,-120 L0,-120 Z" fill="#fff" opacity={0.5} /><rect x={-16} y={-178} width={32} height={62} rx={8} fill={A.woodL} /></g>); })}
        </G>
        <Tx x={X0 - 160} y={ty + 12} w={mid - X0 + 160} center s={38} b={800} c={A.ink} o={S.lin('not', 10)}>not yet</Tx>
        <Tx x={mid} y={ty + 12} w={X1 - mid + 160} center s={38} b={800} c="#fff" o={S.lin('done', 10)}>done</Tx>
        <Tx x={X1 - 100} y={ty + 84} w={260} right s={30} c={C.dim} o={S.lin('done', 12)}>time →</Tx>
        {S.on('look') ? <Tx x={1370} y={600} s={34} b={700} c="#cfd6df" o={S.lin('look', 10)}>look now</Tx> : null}
      </div>
      {leave > 0 ? <div style={{opacity: leave}}>
        {/* two operations, always one wholly on top of the other */}
        {['before', 'after'].map((k, j) => {
          const x = 260 + j * 760, w = 400, bot = 566, hh = w * 0.58, p = drop(k), q = cl((S.f - S.at(k) - 3) / 10) ** 2;
          const y1 = mix(150, bot, p), y2 = mix(130, bot - hh - 6, q);
          const AB = j === 0;
          
          return <React.Fragment key={k}>
            <Lot x={mix(x + (AB ? -60 : 60), x, p) + 120} y={y1} w={w} sold bg={AB ? TH.A : TH.B} name={AB ? 'A' : 'B'} />
            <Lot x={mix(x + (AB ? 300 : -60), x, q) + 120} y={y2} w={w} sold bg={AB ? TH.B : TH.A} name={AB ? 'B' : 'A'} />
            <Tx x={x - 20} y={828} w={680} center s={42} b={700} c={A.brassL} o={S.lin(k, 10, 10)}>{AB ? 'A, then B' : 'B, then A'}</Tx>
          </React.Fragment>;
        })}
        {S.on('built') ? <div style={{position: 'absolute', left: 200, top: 900, width: 1520, height: 84, opacity: Math.min(1, base * 1.5), transform: `translateY(${(1 - base) * 40}px)`, borderRadius: 14, background: `linear-gradient(180deg, ${A.brassL}, ${A.brass} 50%, ${A.brassD})`, color: A.ink, fontFamily: FONT, fontWeight: 800, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>atomic operations: what Mutex, Condvar and the rest stand on</div> : null}
      </div> : null}
    </>
  );
};

// S1-2: the sale catalogue and its three ribbons
const TYPES: [string, number, string][] = [['AtomicBool', 1, 'bool'], ['AtomicI32', 4, 'i32'], ['AtomicU64', 8, ''], ['AtomicUsize', 8, 'usize'], ['AtomicPtr<T>', 8, '']];
export const S0102: React.FC = () => {
  const S = useS();
  const op = S.ease('open', 26), f = S.at;
  const X = 130, Y = 150, W = 1480, H = 720, half = W / 2;
  const rows = TYPES.map((t, i) => t[2] ? S.ease(t[2], 12) : S.ease('usize', 12, 16 + i * 3));
  const bx = X + 400, u = 30;
  const rul = S.ease('ptr', 20);
  const fam: [string, string, string, string][] = [['ls', 'load and store', 'load  store', A.ls], ['fm', 'fetch and modify', 'fetch_add  swap  …', A.fm], ['cx', 'compare and exchange', 'compare_exchange', A.cx]];
  void f;
  return (
    <>
      <Room id="12" floor={900} lamp={[900, 420]} />
      <G><path d={`M${X + 180},${Y + H + 8} L${X + W - 180},${Y + H + 8} L${X + W - 320},1080 L${X + 320},1080 Z`} fill={A.wood} /><rect x={X + 60} y={Y + H - 4} width={W - 120} height={30} rx={8} fill={A.woodL} /></G>
      <div style={{position: 'absolute', left: X, top: Y, width: half, height: H, background: `linear-gradient(90deg, ${A.paper}, #e8d9b6 80%, #b9a578)`, borderRadius: '10px 2px 2px 10px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: X + half, top: Y, width: half, height: H, background: `linear-gradient(90deg, #a8946a, #e8d9b6 18%, ${A.paper})`, borderRadius: '2px 10px 10px 2px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
      {/* the cover swings off the left page */}
      {op < 1 ? <div style={{position: 'absolute', left: X + half, top: Y, width: half, height: H, background: A.redD, border: `6px solid ${A.brassD}`, boxSizing: 'border-box', borderRadius: 10, transformOrigin: 'left', transform: `perspective(2400px) rotateY(${-178 * op}deg)`, opacity: op > 0.9 ? (1 - op) * 10 : 1}} /> : null}
      <Tx x={X + 50} y={Y + 34} s={36} b={700} mono c={A.ink} o={op}>std::sync::atomic</Tx>
      <div style={{position: 'absolute', left: X + 50, top: Y + 92, width: (half - 100) * op, height: 3, background: A.inkSoft}} />
      {TYPES.map(([n, b], i) => (
        <div key={n} style={{opacity: rows[i]}}>
          <Tx x={X + 50} y={Y + 130 + i * 98} s={34} b={700} mono c={A.ink}>{n}</Tx>
          <G>{Array.from({length: b}, (_, k) => <rect key={k} x={bx + k * u} y={Y + 132 + i * 98} width={u - 5} height={44} rx={4} fill={['#1e5c53', '#2d7a6d'][k % 2]} opacity={cl(rows[i] * b - k + 0.4)} />)}</G>
          <Tx x={bx} y={Y + 178 + i * 98} s={24} b={600} c={A.inkSoft}>{b === 1 ? '1 byte' : `${b} bytes`}</Tx>
        </div>
      ))}
      <G><g opacity={rul}><line x1={bx + 8 * u} y1={Y + 110} x2={bx + 8 * u} y2={mix(Y + 110, Y + 630, rul)} stroke={A.redD} strokeWidth={5} /><path d={`M${bx},${Y + 640} h${8 * u * rul}`} stroke={A.redD} strokeWidth={5} /><path d={`M${bx},${Y + 630} v20 M${bx + 8 * u * rul},${Y + 630} v20`} stroke={A.redD} strokeWidth={5} /></g></G>
      <Tx x={bx - 40} y={Y + 652} w={320} center s={28} b={700} c={A.redD} o={rul}>pointer size</Tx>
      {/* shared by reference */}
      {S.on('shared') ? <>
        {[TH.main, TH.A, TH.B, TH.C].map((c, i) => { const p = S.ease('shared', 16, i * 5); return <div key={i} style={{position: 'absolute', left: X + half + 60 + i * 164, top: mix(Y + 160, Y + 60, p), opacity: p, fontFamily: M, fontSize: 40, fontWeight: 700, color: '#16181d', background: c, border: `3px solid ${A.ink}`, borderRadius: 14, padding: '2px 34px'}}>&amp;</div>; })}
        <Tx x={X + half + 50} y={Y + 136} w={640} center s={30} b={700} c={A.ink} o={S.lin('shared', 10, 12)}>changed through a shared reference</Tx>
      </> : null}
      {fam.map(([k, t, ops, c], i) => { const p = S.ease(k, 18); if (p <= 0) return null; const y = Y + 226 + i * 154; return <React.Fragment key={k}>
        <div style={{position: 'absolute', left: X + half + 50, top: y, width: 640, height: 128, opacity: p, boxSizing: 'border-box', borderLeft: `16px solid ${c}`, padding: '10px 24px', color: A.ink, background: rgba(c, 0.18)}}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800}}>{t}</div><div style={{fontFamily: M, fontSize: 30, fontWeight: 700, color: '#5a4c33', marginTop: 4, whiteSpace: 'pre'}}>{ops}</div></div>
        {/* its ribbon runs out of the page and hangs at the edge of the frame */}
        <G><path d={`M${X + W - 50},${y + 64} H${mix(X + W - 50, 1764 + i * 52, seg(p, 0, 0.5))}`} stroke={c} strokeWidth={40} fill="none" /><path d={`M${1744 + i * 52},${y + 44} V${mix(y + 44, 1000 - i * 60, seg(p, 0.5, 1))} l20,-18 l20,18 V${y + 44} Z`} fill={c} opacity={p > 0.5 ? 1 : 0} /></G>
      </React.Fragment>; })}
    </>
  );
};

// S1-3: two clerks, two slates, two orders
const Slate: React.FC<{x: number; y: number; lines: [string, string, string][]; turn: number; show: number}> = ({x, y, lines, turn, show}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 330, height: 260, transform: `perspective(1200px) rotateY(${mix(84, 0, turn)}deg)`, background: 'linear-gradient(160deg,#3b434b,#252b31)', border: `14px solid ${A.woodL}`, borderRadius: 14, boxSizing: 'border-box', boxShadow: '0 16px 34px rgba(0,0,0,0.5)', padding: '20px 26px'}}>
    {lines.map(([n, a, c], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: M, fontSize: 44, fontWeight: 700, lineHeight: '92px', color: c, opacity: cl(show * 2 - i)}}><span>{i + 1}. {n}</span><span style={{color: '#e7ebef'}}>{a}</span></div>)}
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const a = S.on('a', 6), b = S.on('b', 6), see = S.ease('see', 24), so = S.ease('so', 14);
  const ca = A.brassL, cb = '#8fd3c8';
  return (
    <>
      <Room id="13" floor={830} lamp={[960, 430]} />
      <Tx x={0} y={128} w={1920} center s={52} b={700} mono o={S.lin(0, 12)}><>{paintRust('a.load(')}<span style={{background: rgba(A.brass, 0.28 * S.lin('ord', 10)), borderRadius: 8, padding: '4px 8px'}}>{paintRust('Ordering::Relaxed')}</span>{paintRust(')')}</></Tx>
      <div style={{opacity: 1}}>
        <Board x={590} y={270} w={330} h={200} name="A" v={a ? '40' : '0'} s={100} c={a ? ca : A.cream} glow={S.on('a') ? 1 - S.lin('a', 30, 10) : 0} nameS={34} />
        <Board x={1000} y={270} w={330} h={200} name="B" v={b ? '75' : '0'} s={100} c={b ? cb : A.cream} glow={S.on('b') ? 1 - S.lin('b', 30, 10) : 0} nameS={34} />
      </div>
      <G>
        <ellipse cx={960} cy={902} rx={190} ry={22} fill="#000" opacity={0.35} />
        <Person {...LOOK.auct} x={960} y={900} s={1.15} f={0} l={S.on('a') ? [mix(-44, -88, S.ease('a', 12)), mix(-118, -286, S.ease('a', 12) * (1 - S.ease('b', 12)))] : undefined} r={S.on('b') ? [mix(44, 88, S.ease('b', 12)), mix(-118, -286, S.ease('b', 12))] : undefined} />
        <Person {...LOOK.clerk} x={180} y={930} s={1.35} f={1} r={[92, -150]} l={[60, -130]} look={1 - see} /><Person {...LOOK.D} x={1740} y={930} s={1.35} f={-1} l={[-92, -150]} r={[-60, -130]} look={1 - see} />
      </G>
      <Slate x={250} y={560} turn={see} show={S.lin('see', 20, 8)} lines={[['A', '40', ca], ['B', '75', cb]]} />
      <Slate x={1340} y={560} turn={see} show={S.lin('see', 20, 8)} lines={[['B', '75', cb], ['A', '40', ca]]} />
      <div style={{position: 'absolute', left: 560, top: 546, width: 800, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 940, display: 'flex', justifyContent: 'center', gap: 80, fontFamily: FONT, fontSize: 38, fontWeight: 700}}>
        <span style={{color: C.green, opacity: S.lin('one', 10), transform: `scale(${1 + 0.06 * so})`}}>one variable: consistent</span>
        <span style={{color: A.brassL, opacity: S.lin('one', 10, 40)}}><span style={{backgroundImage: `linear-gradient(${C.red},${C.red})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 100%', backgroundSize: `${see * 100}% 5px`, paddingBottom: 8}}>two variables: no promise</span></span>
      </div>
    </>
  );
};
void Slip; void Painting;
