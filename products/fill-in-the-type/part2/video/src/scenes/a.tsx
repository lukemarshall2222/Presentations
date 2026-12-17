// Cold open and "Defining a trait".
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard} from '../rustkit';
import {Lab, Illus, Badge} from '../motifs';
import {monoStack} from '../palette';
import {N, SERIF, Sheet, ArticlePage, ART, PhonePost, PHO, LateBox, Cylinder, AskCard, Arm, Bust, Board, InkRs, lerp, prog, clamp01} from '../world';
import {TRAIT} from '../code';

/** A thing dropped on a desk: comes from above the desk (bigger), lands, settles. */
const land = (p: number) => ({scale: lerp(1.35, 1, p), y: lerp(-150, 0, p), o: clamp01(p * 2.2)});

// ------------------------------------------------------------------ S0001 One line each
export const S0001: React.FC = () => {
  const S = useS();
  const a = land(S.sp('land', 2, {damping: 14, stiffness: 120})), b = land(S.sp('land', 20, {damping: 14, stiffness: 120}));
  const AX = 120, AY = 110, as = 1.1, PX = 1440, PY = 196, ps = 1.16;
  const bx = 790, by = 742, bw = 590;
  const fld = (name: string, at: string, d: number, x: number, y: number, tx: number, ty: number, right?: boolean) => {
    const p = S.ease(at, 12, d);
    return p > 0 ? <React.Fragment key={name}>
      <Svg><line x1={x} y1={y} x2={lerp(x, tx, p)} y2={lerp(y, ty, p)} stroke={C.gold} strokeWidth={4} /><circle cx={x} cy={y} r={8} fill={C.gold} /></Svg>
      <div style={{position: 'absolute', left: right ? undefined : tx, right: right ? 1920 - tx : undefined, top: ty - 27, opacity: p, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.gold, background: '#1b1e25', border: `2.5px solid ${C.gold}`, borderRadius: 10, padding: '7px 16px'}}>{name}</div>
    </React.Fragment> : null;
  };
  const same = S.sp('same', 4, {damping: 14}), ln = S.ease('same', 20, 12);
  const how = S.on('how') ? 0.5 + 0.5 * Math.sin((S.f - S.at('how')) / 5) : 0;
  return (<>
    {/* the desk, from above */}
    <div style={{position: 'absolute', left: 50, top: 60, width: 1820, height: 950, borderRadius: 26, background: 'linear-gradient(170deg,#4a3829,#33261c 70%,#291e16)', boxShadow: 'inset 0 0 90px rgba(0,0,0,0.55), 0 24px 60px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
      <svg width={1820} height={950}>{Array.from({length: 15}, (_, i) => <path key={i} d={`M0,${30 + i * 64} C500,${18 + i * 64 + (i % 3) * 14} 1100,${50 + i * 64 - (i % 4) * 11} 1820,${28 + i * 64}`} stroke="#1f1610" strokeOpacity={0.45} strokeWidth={2 + (i % 3)} fill="none" />)}
        {[317, 634].map(y => <line key={y} x1={0} x2={1820} y1={y} y2={y} stroke="#1a120c" strokeWidth={4} opacity={0.6} />)}</svg>
    </div>
    <ArticlePage x={AX + (1 - a.scale) * 300} y={AY + a.y} s={as * a.scale} rot={-2.2} o={a.o} />
    <PhonePost x={PX + (1 - b.scale) * 160} y={PY + b.y} s={ps * b.scale} rot={3} o={b.o} />
    {fld('headline', 'article', 14, 588, 302, 800, 262)}
    {fld('author', 'article', 30, 322, 367, 800, 350)}
    {fld('location', 'article', 46, 408, 406, 800, 438)}
    {fld('username', 'post', 14, 1450, 322, 1372, 318, true)}
    {fld('content', 'post', 34, 1448, 420, 1372, 438, true)}
    {S.on('differ') ? <>
      <div style={{position: 'absolute', left: 300, top: 908, opacity: S.ease('differ', 12)}}><Badge t="NewsArticle" s={34} style={{background: '#14322f'}} /></div>
      <div style={{position: 'absolute', left: 1480, top: 908, opacity: S.ease('differ', 12, 12)}}><Badge t="SocialPost" s={34} style={{background: '#14322f'}} /></div>
      <Lab x={bx} y={560} w={bw} center s={34} c={C.text} o={S.ease('differ', 12, 24)}>different fields, different sizes</Lab>
    </> : null}
    {S.on('same') ? <>
      <Svg>
        <path d={`M690,${by + 54} L${lerp(690, bx, ln)},${by + 54}`} stroke={C.gold} strokeWidth={5} />
        <path d={`M1424,${by + 54} L${lerp(1424, bx + bw, ln)},${by + 54}`} stroke={C.gold} strokeWidth={5} />
        <circle cx={690} cy={by + 54} r={9} fill={C.gold} /><circle cx={1424} cy={by + 54} r={9} fill={C.gold} />
      </Svg>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - same) * 40}px) scale(${lerp(0.9, 1, same)})`, transformOrigin: `${bx + bw / 2}px ${by}px`, opacity: clamp01(same * 1.6)}}>
        <LateBox x={bx} y={by} w={bw} glow={how}>{S.on('same', 24) ? <span style={{display: 'inline-block', width: 4, height: 34, background: N.ink, opacity: Math.floor(S.f / 14) % 2 ? 0.15 : 1}} /> : null}</LateBox>
      </div>
      <Lab x={bx} y={by + 124} w={bw} center s={30} c={C.gold} o={S.ease('same', 14, 22)}>one line, from either</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const PrintRoll: React.FC<{at: string; dur?: number; y: number; h: number; children: React.ReactNode; follow?: boolean /* the paper itself only exists behind the cylinder */; under?: React.ReactNode /* wiped away ahead of it */}> = ({at, dur = 46, y, h, children, follow, under}) => {
  const S = useS();
  const p = interpolate(S.f, [S.at(at), S.at(at) + dur], [0, 1], {...CL, easing: t => t < 0.5 ? 2 * t * t * 0.9 + 0.1 * t : 1 - (2 - 2 * t) * (2 - 2 * t) / 2 * 0.9 - 0.1 * (1 - t)});
  const cx = lerp(-180, 2110, p);
  return (<>
    {under && p < 1 ? <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${Math.max(0, cx)}px)`}}>{under}</div> : null}
    <div style={{position: 'absolute', left: -40, width: 2000, top: y, height: h, clipPath: follow ? `inset(-60px ${Math.max(0, 1960 - cx)}px -60px 0)` : undefined, background: 'linear-gradient(180deg,#d8cdb4,#efe7d6 12%,#ece4d2 85%,#cfc3a8)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 0, top: y, width: 1920, height: h, clipPath: `inset(0 ${Math.max(0, 1920 - cx)}px 0 0)`}}>{children}</div>
    {p > 0 && p < 1 ? <Cylinder x={cx} y={y - 30} h={h + 60} r={130} turn={cx} /> : null}
  </>);
};
export const S0002: React.FC = () => {
  const S = useS();
  const full = 'traits: naming behaviour, asking for it, and checking it before the program runs';
  const n = Math.floor(full.length * S.lin('sub', 70));
  return (<>
    <PrintRoll at="title" y={300} h={330}>
      <div style={{position: 'absolute', left: 120, right: 120, top: 26, borderTop: `6px double ${N.ink}`}} />
      <div style={{position: 'absolute', left: 120, right: 120, bottom: 26, borderTop: `3px solid ${N.ink}`}} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 62, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 184, lineHeight: 1.05, color: N.ink}}>Can It Do That?</div>
    </PrintRoll>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 700, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 600, color: C.text}}>
      <span style={{color: C.teal, fontWeight: 800}}>{full.slice(0, Math.min(n, 7))}</span>{full.slice(7, Math.max(7, n))}{n > 0 && n < full.length ? <span style={{color: C.gold}}>|</span> : null}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 What a type can do
export const S0101: React.FC = () => {
  const S = useS();
  const TY = 700; // table top
  const rise = (d: number) => S.sp('can', d, {damping: 14, stiffness: 90});
  const up = (d: number) => S.sp('hands', 12 + d, {damping: 12, stiffness: 110});
  const r1 = rise(0), r2 = rise(8), r3 = rise(16);
  const h1 = S.on('hands', 12) ? up(0) : 0, h2 = S.on('hands', 20) ? up(8) : 0;
  const ask = S.on('hands') ? S.sp('hands', 0, {damping: 13}) : 0;
  const br = S.ease('name', 22);
  const X1 = 560, X2 = 1000, X3 = 1440;
  const shoulder = {a: [X1 + 112, 560], b: [X2 + 96, 560]};
  return (<>
    <H at="can">What can this type do?</H>
    <Illus x={1690} y={140} o={S.ease('can', 12)} />
    {/* the backdrop */}
    <div style={{position: 'absolute', left: 330, top: 236, width: 1500, height: 470, borderRadius: 12, background: 'linear-gradient(180deg,#26344f,#1c273c)', border: '3px solid #33425f', overflow: 'hidden'}}>
      {Array.from({length: 40}, (_, i) => <div key={i} style={{position: 'absolute', left: 30 + (i % 8) * 190 + (Math.floor(i / 8) % 2) * 60 - 40, top: 24 + Math.floor(i / 8) * 92, fontFamily: SERIF, fontWeight: 900, fontSize: 30, color: rgba('#ffffff', 0.06), whiteSpace: 'nowrap'}}>aggregator</div>)}
    </div>
    {/* the three at the table */}
    <Svg>
      {h1 > 0 ? <Arm x1={shoulder.a[0]} y1={shoulder.a[1]} x2={lerp(X1 + 150, X1 + 188, h1)} y2={lerp(690, 420, h1)} bend={lerp(0, 34, h1)} hand={0.95} /> : null}
      {h2 > 0 ? <Arm x1={shoulder.b[0]} y1={shoulder.b[1]} x2={lerp(X2 + 130, X2 + 172, h2)} y2={lerp(690, 420, h2)} bend={lerp(0, 34, h2)} hand={0.95} /> : null}
    </Svg>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: TY + 8, overflow: 'hidden'}}>
    <ArticlePage x={X1 - 154} y={lerp(720, 400, r1)} s={0.55} />
    <PhonePost x={X2 - 100} y={lerp(720, 400, r2)} s={0.66} />
    <div style={{position: 'absolute', left: X3 - 120, top: lerp(720, 440, r3), width: 240, height: 280, borderRadius: 26, background: 'linear-gradient(150deg,#ffd58d,#e3a03b)', boxShadow: '0 18px 38px rgba(0,0,0,0.5), inset 0 -10px 24px rgba(90,50,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 130, color: '#4a2f05', paddingBottom: 40, boxSizing: 'border-box'}}>42</div>
    </div>
    {/* the table, its cloth and microphones */}
    <div style={{position: 'absolute', left: 290, top: TY, width: 1580, height: 26, borderRadius: 6, background: 'linear-gradient(180deg,#a9784a,#75502d)', boxShadow: '0 10px 20px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 310, top: TY + 26, width: 1540, height: 150, background: 'repeating-linear-gradient(90deg,#7b2a2a 0 34px,#8e3434 34px 70px,#6d2323 70px 78px)', boxShadow: 'inset 0 18px 22px rgba(0,0,0,0.45)'}} />
    <Svg>{[X1 - 110, X2 - 140, X3 - 180].map((x, i) => <g key={i}><path d={`M${x - 26},${TY} L${x - 4},${TY - 56}`} stroke="#aeb6c6" strokeWidth={7} strokeLinecap="round" /><ellipse cx={x} cy={TY - 66} rx={13} ry={18} transform={`rotate(22 ${x} ${TY - 66})`} fill="#2b303b" stroke="#aeb6c6" strokeWidth={3} /></g>)}</Svg>
    {[[X1, 'NewsArticle'], [X2, 'SocialPost'], [X3, 'i32']].map(([x, t], i) => <div key={i} style={{position: 'absolute', left: (x as number) - 130, top: TY + 46, width: 260, height: 62, borderRadius: 6, background: '#fbf6ea', boxShadow: '0 8px 16px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: '#0b6e62', opacity: S.ease('can', 12, 12 + i * 8)}}>{t}</div>)}
    {/* the reporter with the question */}
    {ask > 0 ? <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - ask) * 420}px)`}}><AskCard x={64} y={430} t="summarize?" rot={-3} stick={300} /></div> : null}
    <Svg><Bust x={96} y={1090} s={1.35} c="#232936" />{ask > 0 ? <><path d={`M170,1070 Q250,1010 ${222},${lerp(1070, 830, ask)}`} stroke="#232936" strokeWidth={40} fill="none" strokeLinecap="round" /><ellipse cx={220} cy={lerp(1060, 812, ask)} rx={27} ry={23} fill={N.glove} stroke="#2a2e3a" strokeWidth={3} /></> : null}</Svg>
    {/* one bracket over the two hands */}
    {br > 0 ? <>
      <Svg><path d={`M${X1 + 188},330 L${X1 + 188},300 L${lerp(X1 + 188, X2 + 172, br)},300 ${br > 0.98 ? `L${X2 + 172},330` : ''}`} fill="none" stroke={C.teal} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /></Svg>
      <div style={{position: 'absolute', left: (X1 + X2) / 2 + 180 - 260, width: 520, top: 244, display: 'flex', justifyContent: 'center', opacity: S.ease('name', 12, 14)}}><Badge t="Summary" s={42} style={{background: '#12302c', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}} /></div>
    </> : null}
    {S.on('group') ? <div style={{position: 'absolute', left: (X1 + X2) / 2 + 180 - 120, width: 240, top: 316, textAlign: 'center', opacity: S.ease('group', 12), fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.blue}}>summarize</div> : null}
    {/* the two definitions */}
    <Lab x={420} y={902} s={32} c={C.text} o={S.ease('can', 12, 34)}><span style={{color: C.blue, fontWeight: 800}}>behaviour</span> = the methods you can call</Lab>
    <Lab x={1070} y={902} s={32} c={C.text} o={S.ease('name', 12, 10)}><span style={{color: C.teal, fontWeight: 800}}>trait</span> = a named set of them</Lab>
    <Lab x={1070} y={950} s={27} c={C.dim} o={S.ease('iface', 12)}>much like an interface in other languages</Lab>
    {S.on('share') && !S.on('name') ? <Svg>{[X1 + 188, X2 + 172].map((x, i) => <circle key={i} cx={x} cy={390} r={lerp(50, 78, S.ease('share', 16))} fill="none" stroke={C.gold} strokeWidth={5} opacity={1 - S.lin('share', 30, 8)} />)}</Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Summary
export const S0102: React.FC = () => {
  const S = useS();
  const CX = 70, CY = 300, s = 28;
  const BX = 800, BY = 240, BW = 1050, BH = 700;
  const hw = (at: string, d = 0, dur = 16) => ({clipPath: `inset(-20% ${100 - S.lin(at, dur, d) * 100}% -20% -2%)`});
  const semi = S.on('semi') ? S.sp('semi', 0, {damping: 9}) : 0, ex = S.ease('exact', 18);
  const row = (y: number) => ({position: 'absolute' as const, left: 44, top: y, width: BW - 88, height: 92});
  return (<>
    <H at="crate" color={C.teal}>Naming it: the <span style={{color: C.teal}}>Summary</span> trait</H>
    <RustCard x={CX} y={CY} s={s} at="crate" title="aggregator / src/lib.rs" code={TRAIT} w={700}
      hl={[{line: 0, at: 'kw', from: 4, to: 9, color: C.violet, out: 'semi'}, {line: 0, at: 'nm', from: 10, to: 17, color: C.teal, out: 'semi'}, {line: 1, at: 'sig', from: 4, to: 33, color: C.blue, out: 'semi'}, {line: 1, at: 'semi', from: 33, to: 34, color: C.gold}, {line: 1, at: 'exact', from: 4, to: 34, color: C.green}, {line: 0, at: 'pub', from: 0, to: 3, color: C.violet}]} />
    <Lab x={CX + 4} y={564} s={30} c={C.text} o={S.ease('crate', 12, 16)}>library crate: <span style={{fontFamily: monoStack(MONO), color: C.gold}}>aggregator</span></Lab>
    <Lab x={CX + 4} y={632} s={30} c={C.text} w={660} o={S.ease('semi', 12, 8)}><span style={{color: C.gold, fontFamily: monoStack(MONO)}}>;</span> where the body would go: each type supplies its own</Lab>
    <Lab x={CX + 4} y={738} s={30} c={C.text} w={660} o={S.ease('exact', 12, 6)}><span style={{color: C.green}}>checked:</span> the same name, the same parameters, the same return type</Lab>
    <Lab x={CX + 4} y={844} s={30} c={C.text} w={660} o={S.ease('pub', 12)}><span style={{color: C.violet, fontFamily: monoStack(MONO)}}>pub</span> lets other crates use the trait</Lab>
    {/* the assignment board */}
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - S.sp('crate', 6)) * 90}px)`, opacity: S.ease('crate', 12, 6)}}>
      <Board x={BX} y={BY} w={BW} h={BH}>
        <div style={{position: 'absolute', left: 52, top: 34, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 4, color: '#6a7383'}}>ASSIGNMENTS</div>
        <div style={{position: 'absolute', left: 50, top: 66, fontFamily: SERIF, fontWeight: 900, fontSize: 84, lineHeight: 1.1, color: '#0b6e62', ...hw('nm')}}>Summary</div>
        <div style={{position: 'absolute', left: 52, top: 194, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#6a7383'}}>method</div>
        <div style={{position: 'absolute', left: 682, top: 194, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#6a7383'}}>filed by</div>
        <svg style={{position: 'absolute', inset: 0}} width={BW} height={BH}>
          <line x1={44} x2={BW - 44} y1={232} y2={232} stroke="#26221b" strokeWidth={4} />
          {[344, 456, 568].map(y => <line key={y} x1={44} x2={BW - 44} y1={y} y2={y} stroke="#b9c0cc" strokeWidth={2.5} />)}
          <line x1={656} x2={656} y1={196} y2={568} stroke="#b9c0cc" strokeWidth={2.5} />
          {S.on('sig') ? <rect x={44} y={242} width={BW - 88} height={92} rx={8} fill="none" stroke={ex > 0 ? '#1f9d62' : '#8a93a3'} strokeWidth={ex > 0 ? 6 : 4} strokeDasharray={ex > 0 ? undefined : '14 10'} opacity={S.ease('sig', 12)} /> : null}
          {ex > 0 && ex < 1 ? <rect x={44} y={242} width={(BW - 88) * ex} height={92} rx={8} fill={rgba('#1f9d62', 0.16)} /> : null}
        </svg>
        {S.on('sig') ? <div style={{...row(242), display: 'flex', alignItems: 'center', paddingLeft: 20, fontSize: 30, fontWeight: 700, ...hw('sig', 4, 26)}}><InkRs t="fn summarize(&self) -> String" /><span style={{fontFamily: monoStack(MONO), color: semi ? '#b36b00' : N.ink, background: rgba('#ffbf5e', 0.6 * semi), borderRadius: 6, display: 'inline-block', transform: `scale(${1 + 0.5 * semi})`, padding: '0 4px', marginLeft: 2 + 5 * semi}}>;</span></div> : null}
        {semi ? <div style={{position: 'absolute', left: 682, top: 254, width: 304, height: 68, borderRadius: 8, border: `4px dashed ${rgba('#b36b00', clamp01(semi))}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 25, fontWeight: 700, color: rgba('#b36b00', clamp01(semi))}}>nobody yet</div> : null}
        {[0, 1].map(i => S.on('several', i * 10) ? <div key={i} style={{...row(354 + i * 112), display: 'flex', alignItems: 'center', paddingLeft: 20, fontSize: 30, fontWeight: 700, opacity: 0.45, ...hw('several', i * 10)}}><InkRs t={'fn …;'} /></div> : null)}
        {S.on('several') ? <div style={{position: 'absolute', left: 52, top: 600, opacity: S.ease('several', 12, 14), fontFamily: FONT, fontSize: 25, fontWeight: 600, color: '#6a7383'}}>one signature to a line <span style={{border: '1.5px solid #98a1b1', borderRadius: 7, padding: '2px 9px', marginLeft: 14, fontSize: 20, letterSpacing: 2, textTransform: 'uppercase'}}>illustration</span></div> : null}
      </Board>
    </div>
  </>);
};
