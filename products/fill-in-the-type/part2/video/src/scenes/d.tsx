// "Asking for a trait".
import React from 'react';
import {C, FONT, MONO, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Badge, Question, Tick, useGapDim} from '../motifs';
import {monoStack} from '../palette';
import {N, SERIF, SERIF_I, Sheet, Cols, CupPhoto, ArticlePage, PhonePost, InkRs, Arm, Legs, Pass, lerp, prog, clamp01, smooth} from '../world';
import {NOTIFY, NOTIFY_T, OUT_NOTIFY, E0277, SIG_ANY, SIG_SAME, E0308, PLUS, PLUS_T, OUT_PLUS, LONG_SIG, V_CONTENT} from '../code';

// ------------------------------------------------------------------ S0401 Anything that can be summarized
/** A walker: a body on two legs, with a pass round its neck. (x, y) is the point on the floor between the feet. */
const Walker: React.FC<{x: number; y: number; kind: 'article' | 'post' | 'string'; amp: number; phase: number; pass?: boolean; ok?: number; pat?: number; arms?: boolean}> = ({x, y, kind, amp, phase, pass, ok = 0, pat = 0}) => {
  const bob = Math.abs(Math.sin(phase)) * 7 * (amp / 24);
  const top = kind === 'string' ? 170 : 290, B = y - 56 - bob; // body bottom
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Svg><Legs x={x} y={B - 8} w={64} h={52 + bob} step={phase} amp={amp} /></Svg>
      {kind === 'article' ? <ArticlePage x={x - 106} y={B - 266} s={0.38} /> : kind === 'post' ? <PhonePost x={x - 72} y={B - 268} s={0.48} /> : (
        <div style={{position: 'absolute', left: x - 110, top: B - 150, width: 220, height: 150, borderRadius: 22, background: 'linear-gradient(150deg,#f0dd97,#cfb35c)', boxShadow: '0 14px 28px rgba(0,0,0,0.45)', textAlign: 'center', fontFamily: monoStack(MONO), fontWeight: 700, color: '#4a3b0e'}}><div style={{fontSize: 44, marginTop: 18}}>"hello"</div><div style={{fontSize: 28, marginTop: 10, color: '#0b6e62'}}>String</div></div>
      )}
      <Svg>
        {pass ? <Pass x={x} y={B - top + 168} s={0.86} ok={ok} /> : null}
        {kind === 'string' ? [-1, 1].map(s => <g key={s}><path d={`M${x + s * 106},${B - 96} Q${x + s * 160},${B - 60} ${x + s * 92},${B - 28 + Math.sin(phase * 1.3 + (s > 0 ? Math.PI : 0)) * 14 * pat}`} fill="none" stroke="#2a2e3a" strokeWidth={21} strokeLinecap="round" /><path d={`M${x + s * 106},${B - 96} Q${x + s * 160},${B - 60} ${x + s * 92},${B - 28 + Math.sin(phase * 1.3 + (s > 0 ? Math.PI : 0)) * 14 * pat}`} fill="none" stroke={N.limb} strokeWidth={16} strokeLinecap="round" />
          <ellipse cx={x + s * 88} cy={B - 26 + Math.sin(phase * 1.3 + (s > 0 ? Math.PI : 0)) * 14 * pat} rx={19} ry={16} fill={N.glove} stroke="#2a2e3a" strokeWidth={3} /></g>) : null}
      </Svg>
    </div>
  );
};
export const S0401: React.FC = () => {
  const S = useS();
  const FL = 800, DX = 1110; // the floor, the door's left edge
  const go = (at: string, d: number, dur: number) => S.on(at, d) ? interpolate(S.f, [S.at(at, d), S.at(at, d + dur)], [0, 1], {...CL, easing: smooth}) : 0;
  // each stops at the reader, then goes through
  const path = (q0: number, at: string, x2: number) => { const a = go(at, -16, 18), b = go(at, 12, 34); return {x: b > 0 ? lerp(950, x2, b) : lerp(q0, 950, a), moving: (a > 0 && a < 1) || (b > 0 && b < 1), ok: S.on(at, 4) ? 1 : 0, read: S.on(at, 4) ? 1 - clamp01((S.f - S.at(at, 4)) / 34) : 0}; };
  const A = path(700, 'article', 1720), P = path(440, 'post', 1480);
  const strA = go('string', -16, 18);
  const sx = lerp(190, 940, strA);
  const readG = Math.max(A.read, P.read), readR = S.on('string', 4) ? 1 : 0;
  const queue = S.ease('any', 18);
  const term = S.on('article', 8);
  return (<>
    <H at="ask" color={C.blue}>Anything that can be summarized</H>
    <RustCard x={60} y={226} s={25} at="ask" code={NOTIFY} hl={[{line: 0, at: 'any', from: 14, to: 33, color: C.teal}, {line: 1, at: 'call', from: 34, to: 50, color: C.gold}]} />
    {/* inside: the newsroom; outside: the corridor */}
    <div style={{position: 'absolute', left: DX + 130, top: 430, width: 730, height: FL - 430, background: 'linear-gradient(180deg,#26344f,#1c273c)', borderTop: '8px solid #3a4866', opacity: S.ease('ask', 14)}} />
    <div style={{position: 'absolute', left: 50, top: FL, width: 1820, height: 22, background: 'linear-gradient(180deg,#59637a,#343c4d)', borderRadius: 4, opacity: S.ease('ask', 14)}} />
    <Lab x={1314} y={440} s={28} c={C.dim} o={S.ease('ask', 12)} mono>notify</Lab>
    <div style={{opacity: queue, position: 'absolute', inset: 0}}>
      <Walker kind="article" x={A.x} y={FL} amp={A.moving ? 24 : 0} phase={A.moving ? S.f / 3.2 : 0} pass ok={A.ok} />
      <Walker kind="post" x={P.x} y={FL} amp={P.moving ? 24 : 0} phase={P.moving ? S.f / 3.2 : 0} pass ok={P.ok} />
      <Walker kind="string" x={sx} y={FL} amp={strA > 0 && strA < 1 ? 24 : 0} phase={S.on('string', -16) ? S.f / 3.2 : 0} pat={S.on('string', 2) ? 1 - 0.8 * S.lin('err', 30) : 0} />
    </div>
    {/* the wall with the door, drawn over the walkers as they pass */}
    <div style={{position: 'absolute', left: DX + 10, top: 418, width: 34, height: FL - 418, background: 'linear-gradient(90deg,#8b93a3,#4f586a)', opacity: S.ease('ask', 14)}} />
    <div style={{position: 'absolute', left: DX + 10, top: 400, width: 178, height: 30, background: 'linear-gradient(180deg,#8b93a3,#4f586a)', borderRadius: 4, opacity: S.ease('ask', 14)}} />
    <div style={{position: 'absolute', left: DX + 158, top: 418, width: 30, height: FL - 418, background: 'linear-gradient(90deg,#4f586a,#2f3644)', opacity: S.ease('ask', 14)}} />
    {/* the reader */}
    <div style={{position: 'absolute', left: DX - 66, top: 452, width: 150, height: 118, borderRadius: 14, background: 'linear-gradient(160deg,#e9edf4,#b6becd)', border: `5px solid ${readR ? C.red : readG > 0 ? C.green : '#59637a'}`, boxSizing: 'border-box', boxShadow: readR ? `0 0 34px ${rgba(C.red, 0.7)}` : readG > 0 ? `0 0 ${40 * readG}px ${C.green}` : '0 10px 18px rgba(0,0,0,0.4)', textAlign: 'center', opacity: S.ease('ask', 14)}}>
      <div style={{fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 28, color: '#0b6e62', marginTop: 14}}>Summary</div>
      <div style={{margin: '12px auto 0', width: 104, height: 24, borderRadius: 12, background: readR ? C.red : readG > 0 ? C.green : '#2f3644'}} />
    </div>
    <Illus x={1690} y={150} o={S.ease('ask', 12)} />
    {term && !S.on('err', -6) ? <TerminalCard x={60} y={846} s={22} w={1330} at="article" d={8} out={S.at('err', -16)} cmd="" lines={[{t: OUT_NOTIFY[0], at: 'article', d: 14, c: C.green}, {t: OUT_NOTIFY[1], at: 'post', d: 14, c: C.green}]} /> : null}
    {S.on('err', -4) ? <CompilerMessage x={60} y={834} s={22} at={S.at('err', -4)} stagger={2} text={[E0277.split('\n')[0], '...', ...E0277.split('\n').slice(4)].join('\n')} /> : null}
    <Illus x={1350} y={846} t="output trimmed" o={S.ease('err', 12, 8)} />
  </>);
};

// ------------------------------------------------------------------ S0402 The longer form
/** A pen loop with squarish ends, so it clears the first and last letters. Starts at the top left. */
const LOOP = (cx: number, cy: number, rx: number, ry: number) => Array.from({length: 121}, (_, i) => {
  const a = -2.2 + (i / 120) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), e = (v: number) => Math.sign(v) * Math.sqrt(Math.abs(v));
  return `${i ? 'L' : 'M'}${(cx + rx * e(c)).toFixed(1)} ${(cy + ry * e(q)).toFixed(1)}`;
}).join(' ');
export const S0402: React.FC = () => {
  const S = useS();
  const X = 100, Y = 230, W = 1720;
  const un = S.on('long') ? S.ease('long', 30) : 0;
  const H1 = 190, H2 = 330 * un;
  const ring = S.ease('bound', 14);
  const pulse = S.on('same') ? Math.sin(Math.PI * clamp01((S.f - S.at('same')) / 22)) : 0;
  const CY = 800, s = 22;
  const cg = rustGeom(980, CY, s);
  return (<>
    <H at="short" color={C.teal}>The longer form</H>
    <Sheet x={X} y={Y} w={W} h={H1} style={{opacity: S.ease('short', 10), zIndex: 2, transform: `scale(${1 + 0.025 * pulse})`}}>
      <div style={{position: 'absolute', left: 40, top: 18, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: N.soft}}>THE HEADLINE</div>
      <div style={{position: 'absolute', left: 36, top: 54, fontSize: 98, lineHeight: 1.15, fontWeight: 700, letterSpacing: -3}}><InkRs t="item: &impl Summary" /></div>
    </Sheet>
    {/* the story unfolds from under it */}
    {un > 0 ? <div style={{position: 'absolute', left: X, top: Y + H1, width: W, height: H2, overflow: 'hidden', transform: `scale(${1 + 0.025 * pulse})`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 330, transformOrigin: '0 0', transform: `perspective(1600px) rotateX(${-70 * (1 - un)}deg)`}}>
        <Sheet w={W} h={330} flat style={{filter: `brightness(${0.6 + 0.4 * un})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 26, background: 'linear-gradient(180deg, rgba(0,0,0,0.28), rgba(0,0,0,0))'}} />
          <div style={{position: 'absolute', left: 40, top: 34, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, color: N.soft}}>THE STORY</div>
          <div style={{position: 'absolute', left: 40, top: 76, width: 1640, fontFamily: SERIF, fontWeight: 700, fontSize: 62, lineHeight: 1.62, color: N.ink}}>
            for some type <span style={{marginLeft: 36, marginRight: 14}}><M>T</M></span> that implements <M>Summary</M>,<br /><M>item</M> is a <M>&T</M>
          </div>
          {/* T: Summary, ringed */}
          <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={W} height={330}>
            {S.on('t') ? <ellipse cx={493} cy={130} rx={30} ry={46} fill="none" stroke={C.gold} strokeWidth={7} opacity={S.ease('t', 10) * (1 - ring)} /> : null}
            {ring > 0 ? <path d={LOOP(874, 130, 426, 62)} fill="none" stroke="#159a8a" strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} transform="rotate(-0.6 874 130)" /> : null}
          </svg>
        </Sheet>
      </div>
    </div> : null}
    {/* the two signatures as code */}
    <RustCard x={100} y={CY} s={s} w={830} at="short" d={10} code={NOTIFY} hl={[{line: 0, at: 'short', d: 14, from: 20, to: 33, color: C.teal}]} style={{boxShadow: pulse > 0 ? `0 0 ${40 * pulse}px ${C.teal}` : undefined, borderRadius: 18}} />
    {S.on('long', 14) ? <RustCard x={980} y={CY} s={s} w={840} at="long" d={14} code={NOTIFY_T} hl={[{line: 0, at: 't', from: 14, to: 15, color: C.gold, out: 'bound'}, {line: 0, at: 'bound', from: 14, to: 24, color: C.teal}]} style={{boxShadow: pulse > 0 ? `0 0 ${40 * pulse}px ${C.teal}` : undefined, borderRadius: 18}} /> : null}
    <Lab x={100} y={CY + 158} w={830} center s={30} c={C.green} o={S.ease('easy', 12)}>easier to read</Lab>
    <Lab x={980} y={CY + 158} w={840} center s={30} c={C.gold} o={S.ease('more', 12)}>can say more</Lab>
    {S.on('bound') && !S.on('more') ? <Lab x={980} y={CY + 158} w={840} center s={30} c={C.teal} o={S.ease('bound', 12) * (1 - S.lin('easy', 8))}>the trait bound: <span style={{fontFamily: monoStack(MONO)}}>T</span> must implement it</Lab> : null}
  </>);
};
const M: React.FC<{children: string}> = ({children}) => <span style={{fontSize: 56, fontWeight: 700}}><InkRs t={children} /></span>;

// ------------------------------------------------------------------ S0403 One of each (pause)
export const S0403: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.1);
  const s = 22, SY = 226;
  const PW = 480, PH = 400, PY = 336, CX = 960;
  const join = S.on('one') ? S.ease('one', 22, -6) : 0, part = S.on('two') ? S.ease('two', 24) : 0;
  const sep = 70 * (1 - join) + 70 * part;
  const makes = S.on('makes') ? S.ease('makes', 26) : 0;
  const found = S.on('found') ? S.sp('found', 0, {damping: 14}) : 0;
  const blank = 1 - makes;
  const L = CX - PW - sep, R0 = CX + sep;
  const tag = (t: string, x: number, o: number, c = '#0b6e62') => o > 0 ? <div style={{position: 'absolute', left: x, width: 420, textAlign: 'center', top: PY + PH - 66, opacity: o, fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 36, color: c}}>{t}</div> : null;
  return (<>
    <div style={{opacity: dim}}><H at="what" color={C.gold}>One T, or any two?</H></div>
    <div style={{opacity: lerp(dim, 1, 0)}}>
      <RustCard x={60} y={SY} s={s} w={905} at="what" code={SIG_ANY} hl={[{line: 0, at: 'any', d: 12, from: 18, to: 38, color: C.teal, out: 'one'}, {line: 0, at: 'any', d: 24, from: 40, to: 60, color: C.teal, out: 'one'}, {line: 0, at: 'two', from: 18, to: 60, color: C.green}]} /></div>
    {S.on('one') ? <RustCard x={1000} y={SY} s={s} w={800} at="one" code={SIG_SAME} hl={[{line: 0, at: 'one', from: 19, to: 29, color: C.teal, out: 'q'}, {line: 0, at: 'force', from: 19, to: 29, color: C.gold}]} /> : null}
    {/* the spread: one sheet, or two */}
    {[0, 1].map(i => {
      const x = i === 0 ? L : R0, p = S.sp('what', 8 + i * 10);
      return <div key={i} style={{position: 'absolute', left: x, top: PY, width: PW, height: PH, opacity: S.on('what', 8 + i * 10) ? clamp01(p * 1.5) : 0, transform: `translateY(${(1 - p) * 60}px) perspective(1800px) rotateY(${(i === 0 ? 1 : -1) * 5 * join * (1 - part)}deg)`, transformOrigin: i === 0 ? '100% 50%' : '0 50%', filter: 'drop-shadow(0 16px 22px rgba(0,0,0,0.5))'}}>
        <Sheet w={PW} h={PH} flat style={{background: i === 0 ? `linear-gradient(90deg,#f1ead9,${N.paper} 78%,${join * (1 - part) > 0.5 ? '#c9bc9f' : '#e2d8c2'})` : `linear-gradient(90deg,${join * (1 - part) > 0.5 ? '#c9bc9f' : '#e2d8c2'},${N.paper} 22%,#f1ead9)`}}>
          <div style={{position: 'absolute', left: 26, right: 26, top: 16, borderBottom: `3px solid ${N.ink}`, paddingBottom: 4, fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 30, textAlign: i === 0 ? 'left' : 'right'}}>item{i + 1}</div>
          {i === 0 && makes > 0 ? <div style={{position: 'absolute', left: 26, top: 74, width: 428, height: 250, clipPath: `inset(0 ${100 - 100 * makes}% 0 0)`}}>
            <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 31, lineHeight: 1.2, height: 78}}>Penguins win the Stanley Cup Championship!</div>
            <div style={{position: 'absolute', left: 0, top: 84, width: 200, height: 160}}><CupPhoto w={200} h={160} /></div><Cols x={216} y={88} w={212} h={160} n={2} seed="s3" />
          </div> : null}
          {i === 1 && part > 0 ? <div style={{position: 'absolute', left: 26, top: 74, width: 428, height: 250, opacity: part}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 32}}>horse_ebooks</div><div style={{fontFamily: FONT, fontWeight: 500, fontSize: 31, lineHeight: 1.35, marginTop: 10}}>{V_CONTENT}</div>
          </div> : null}
        </Sheet>
      </div>;
    })}
    {/* what the sheet is labelled */}
    {join > 0.6 && part < 0.5 ? <div style={{position: 'absolute', left: CX - 60, top: PY + 140, width: 120, height: 120, borderRadius: 60, background: '#0b6e62', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 76, transform: `scale(${S.sp('one', 10) * (1 - 2 * part)})`, boxShadow: '0 8px 18px rgba(0,0,0,0.4)'}}>T</div> : null}
    {tag('NewsArticle', L + 30, S.ease('makes', 12, 8))}
    {tag('NewsArticle', R0 + 30, S.ease('makes', 12, 24) * (1 - part))}
    {tag('SocialPost', R0 + 30, part)}
    {tag('any Summary', L + 30, S.ease('any', 12, 20) * (1 - join))}{tag('any Summary', R0 + 30, S.ease('any', 12, 30) * (1 - join))}
    {/* the post, held against the right-hand page */}
    {found > 0 && part < 1 ? <div style={{opacity: 1 - part}}><PhonePost x={lerp(1960, R0 + 290, found)} y={PY + 66} s={0.43} rot={lerp(20, 6, found)} /><Tick x={R0 + 180} y={PY + 140} at="found" d={12} s={84} cross /></div> : null}
    <Question at="q" y={790} x={330} w={1000}>You pass an article and a post.<br />Both implement <span style={{fontFamily: monoStack(MONO), color: C.teal}}>Summary</span>. Does it compile?</Question>
    <Ring x={1510} y={860} r={76} />
    {S.on('found') ? <CompilerMessage x={60} y={776} s={s} w={1130} at="found" d={4} text={E0308} /> : null}
    <Illus x={935} y={776 + 56} t="output trimmed" o={S.ease('found', 12, 14)} />
    {S.on('no') && !S.on('found', 4) ? <Lab x={60} y={800} w={1800} center s={64} c={C.red} wt={800} o={S.ease('no', 8) * (1 - S.lin('found', 4))}>No.</Lab> : null}
    <Lab x={1220} y={800} w={620} s={34} c={C.text} o={S.ease('force', 12)}><span style={{color: C.gold, fontFamily: monoStack(MONO)}}>T</span> twice: the two must match</Lab>
    <Lab x={1220} y={876} w={640} s={34} c={C.text} o={S.ease('two', 12)}><span style={{color: C.green, fontFamily: monoStack(MONO)}}>impl Summary</span> twice: any two</Lab>
    <Illus x={1690} y={150} o={S.ease('any', 12) * dim} />
  </>);
};

// ------------------------------------------------------------------ S0404 Both, please
export const S0404: React.FC = () => {
  const S = useS();
  const FX = 460, FY = 440, FW = 1000, FH = 390, MX = FX + FW / 2;
  const words = S.on('sum') ? S.lin('sum', 46, 4) : 0, pic = S.on('disp') ? S.lin('disp', 46, 4) : 0;
  const plus = S.on('plus') ? S.sp('plus', 0, {damping: 10}) : 0;
  const done = words >= 1 && pic >= 1;
  const content = 'horse_ebooks: unfortunately, as you probably already know, people';
  const feed = (left: boolean, at: string, d: number, p: number, t: string, c: string) => {
    const a = S.ease(at, 16, d), x0 = left ? 60 : 1860, x1 = left ? FX : FX + FW, y = FY + 195;
    const dx = p > 0 && p < 1 ? S.f * 3 : 0;
    return a > 0 ? <g opacity={a}>
      <path d={`M${x0},${y - 90} C${lerp(x0, x1, 0.5)},${y - 90} ${lerp(x0, x1, 0.35)},${y} ${x1},${y}`} stroke="#0c0f16" strokeWidth={22} fill="none" />
      <path d={`M${x0},${y - 90} C${lerp(x0, x1, 0.5)},${y - 90} ${lerp(x0, x1, 0.35)},${y} ${x1},${y}`} stroke={c} strokeWidth={10} fill="none" strokeDasharray={p > 0 && p < 1 ? '26 18' : undefined} strokeDashoffset={-dx} opacity={p > 0 ? 1 : 0.45} />
      <rect x={left ? x1 - 26 : x1 - 10} y={y - 34} width={36} height={68} rx={7} fill="#8b93a3" stroke="#2a2e3a" strokeWidth={3} />
    </g> : null;
  };
  return (<>
    <H at="ask" color={C.teal}>Both, please</H>
    <RustCard x={60} y={226} s={25} at="ask" code={PLUS} hl={[{line: 0, at: 'plus', from: 35, to: 36, color: C.gold}, {line: 1, at: 'sum', from: 27, to: 43, color: C.blue}, {line: 1, at: 'disp', from: 14, to: 20, color: C.gold}]} />
    {S.on('form') ? <RustCard x={930} y={226} s={25} at="form" code={PLUS_T} hl={[{line: 0, at: 'form', d: 8, from: 20, to: 40, color: C.teal}]} /> : null}
    <Illus x={1545} y={392} t="body: for example" o={S.ease('ask', 12)} />
    <Svg>{feed(true, 'ask', 8, words, 'Summary', C.teal)}{feed(false, 'plus', 8, pic, 'Display', C.gold)}</Svg>
    <div style={{position: 'absolute', left: 84, top: FY + 130, opacity: S.ease('ask', 12, 14)}}><Badge t="Summary" s={36} style={{background: '#12302c'}} /><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginTop: 10}}>the words</div></div>
    <div style={{position: 'absolute', right: 84, top: FY + 130, opacity: S.ease('plus', 12, 10), textAlign: 'right'}}><Badge t="Display" s={36} color={C.gold} style={{background: '#33291a'}} /><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginTop: 10}}>the picture</div></div>
    {/* the wirephoto */}
    <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, opacity: S.ease('ask', 12, 4), background: '#e6dfd0', boxShadow: '0 20px 44px rgba(0,0,0,0.5)', outline: done ? `7px solid ${C.green}` : `6px dashed ${C.slate}`, outlineOffset: 8}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: FW / 2, height: FH, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 30, top: 24, width: 430, fontFamily: SERIF, fontWeight: 700, fontSize: 41, lineHeight: 1.32, color: N.ink}}>{content.slice(0, Math.floor(content.length * words))}{words > 0 && words < 1 ? '▌' : ''}</div>
        {words > 0 ? null : <Cols x={30} y={36} w={430} h={300} n={1} lh={34} seed="wf" o={0.13} />}
      </div>
      {/* the picture arrives line by line, as a wirephoto does */}
      <div style={{position: 'absolute', left: FW / 2, top: 0, width: FW / 2, height: FH, background: '#d4cbb7', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: FW / 2, height: FH * pic, overflow: 'hidden'}}>
          <svg width={FW / 2} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
            <defs><linearGradient id="wp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b564c" /><stop offset="1" stopColor="#9b937f" /></linearGradient></defs>
            <rect width={500} height={390} fill="url(#wp)" />
            <circle cx={250} cy={150} r={112} fill="#e08a5b" stroke="#26221b" strokeWidth={5} />
            <path d="M186,112 C212,100 236,104 250,120 C264,104 288,100 314,112 L314,194 C290,184 266,188 250,204 C234,188 210,184 186,194 Z" fill="#fff6ea" stroke="#26221b" strokeWidth={4} /><path d="M250,120 L250,204" stroke="#26221b" strokeWidth={4} />
            {Array.from({length: 65}, (_, i) => <line key={i} x1={0} x2={500} y1={i * 6} y2={i * 6} stroke="#000" strokeOpacity={0.1} strokeWidth={2} />)}
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 290, height: 74, background: rgba('#14171e', 0.86), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 36}}><span style={{color: C.gold}}>{'{item}'}</span><span style={{color: C.dim}}>→</span><span style={{color: '#fff'}}>@horse_ebooks</span></div>
        </div>
        {pic > 0 && pic < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: FH * pic - 3, height: 6, background: C.gold, boxShadow: `0 0 18px ${C.gold}`}} /> : null}
      </div>
      <div style={{position: 'absolute', left: FW / 2 - 2, top: 0, width: 4, height: FH, background: rgba(N.ink, 0.5)}} />
      {plus > 0 ? <div style={{position: 'absolute', left: FW / 2 - 50, top: -50, width: 100, height: 100, borderRadius: 50, background: C.gold, color: '#26221b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 84, lineHeight: 1, transform: `scale(${plus}) rotate(${(1 - plus) * 90}deg)`, boxShadow: '0 10px 22px rgba(0,0,0,0.5)'}}>+</div> : null}
    </div>
    <Illus x={FX} y={FY - 48} o={S.ease('ask', 12, 8)} />
    {S.on('for') ? <TerminalCard x={350} y={860} s={23} w={1220} at="for" cmd="" lines={[{t: OUT_PLUS, at: 'for', d: 8, c: C.green}]} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 where
export const S0405: React.FC = () => {
  const S = useS();
  // the long signature in pieces: the two bounds drop out, and the rest closes up
  const seg = ['fn some_function<T', ': Display + Clone', ', U', ': Clone + Debug', '>(t: &T, u: &U) -> i32', ' {'];
  if (seg.join('') !== LONG_SIG) throw new Error('segments');
  const drop1 = S.on('move') ? prog(S.f, S.at('move'), S.at('move', 26)) : 0, drop2 = S.on('move') ? prog(S.f, S.at('move', 8), S.at('move', 34)) : 0;
  const close = S.on('move') ? prog(S.f, S.at('move', 18), S.at('move', 46)) : 0;
  const s0 = 36.4, s1 = 58, sz = lerp(s0, s1, close), cw = sz * 0.6, y0 = lerp(330, 290, close), X0 = 100;
  const start = (i: number) => { let n = 0; for (let k = 0; k < i; k++) n += seg[k].length * (k === 1 || k === 3 ? 1 - close : 1); return X0 + n * cw; };
  const WX = 180, WY = 500, ws = 44, wcw = ws * 0.6, wlh = 70;
  const bound = (i: number, p: number, row: number) => {
    const sx = X0 + seg.slice(0, i).join('').length * s0 * 0.6, sy = 330;
    const tx = WX + 5 * wcw, ty = WY + (row + 1) * wlh;
    const fs = lerp(s0, ws, p);
    return <div key={i} style={{position: 'absolute', left: lerp(sx, tx, p), top: lerp(sy, ty, p) + Math.sin(Math.PI * p) * 24, fontSize: fs, fontWeight: 700, lineHeight: 1.3, transform: `rotate(${Math.sin(Math.PI * p) * (row ? 4 : -3)}deg)`, background: p > 0 && p < 1 ? rgba('#ffbf5e', 0.5) : undefined, borderRadius: 8}}><InkRs t={seg[i]} /></div>;
  };
  const inW = S.ease('move', 16, 16);
  // column ranges to light in the closed-up headline
  const hl: [string, number, number, string][] = [['tog', 3, 16, '#2f6fd0'], ['params', 22, 36, '#7a4ad0'], ['ret', 40, 43, '#0b8a78']];
  return (<>
    <H at="crowd" color={C.violet}>Room to read: where</H>
    <Sheet x={50} y={230} w={1820} h={640} style={{opacity: S.ease('crowd', 10)}}>
      <div style={{position: 'absolute', left: 44, right: 44, top: 24, borderTop: `5px double ${N.ink}`}} />
      <div style={{position: 'absolute', left: 44, right: 44, top: lerp(190, 170, close), borderTop: `2px solid ${N.ink}`, opacity: 1}} />
      {/* the body type makes way for the standfirst */}
      <Cols x={50} y={220} w={1720} h={380} n={5} gap={30} lh={16} seed="wh" o={0.28 * (1 - S.lin('move', 9))} />
      <Cols x={50} y={560} w={1720} h={56} n={5} gap={30} lh={16} seed="wh2" o={0.28 * close} />
    </Sheet>
    <div style={{position: 'absolute', inset: 0, opacity: S.ease('crowd', 10, 4)}}>
      {close > 0.98 ? hl.map(([at, a, b, c]) => S.on(at) ? <div key={at} style={{position: 'absolute', left: X0 + a * s1 * 0.6 - 8, top: y0 - 6, width: (b - a) * s1 * 0.6 + 16, height: 88, borderRadius: 10, background: rgba(c, 0.2), boxShadow: `inset 0 -8px 0 ${c}`, opacity: S.ease(at, 10)}} /> : null) : null}
      {seg.map((t, i) => i === 1 || i === 3 ? null : i === 5 ? (close < 1 ? <div key={i} style={{position: 'absolute', left: start(i), top: y0, fontSize: sz, fontWeight: 700, lineHeight: 1.3, opacity: 1 - close}}><InkRs t={t} /></div> : null)
        : <div key={i} style={{position: 'absolute', left: start(i), top: y0, fontSize: sz, fontWeight: 700, lineHeight: 1.3}}><InkRs t={t} /></div>)}
      {inW > 0 ? <div style={{opacity: inW, fontSize: ws, fontWeight: 700, lineHeight: 1.3}}>
        <div style={{position: 'absolute', left: WX, top: WY}}><InkRs t="where" /></div><div style={{position: 'absolute', left: WX, top: WY + 3 * wlh}}><InkRs t="{" /></div>
        {['    T', '    U'].map((t, r) => <div key={r} style={{position: 'absolute', left: WX, top: WY + (r + 1) * wlh}}><InkRs t={t} /></div>)}
        {[22, 20].map((c, r) => <div key={r} style={{position: 'absolute', left: WX + c * wcw, top: WY + (r + 1) * wlh, opacity: close}}><InkRs t="," /></div>)}
      </div> : null}
      {bound(1, drop1, 0)}{bound(3, drop2, 1)}
    </div>
    <Lab x={1080} y={560} w={700} s={40} c="#5f3dc4" o={S.ease('move', 14, 40)} style={{fontFamily: SERIF_I, fontStyle: 'italic'}}>the bounds, set below the headline</Lab>
    <Lab x={100} y={905} s={36} c={C.text} o={S.ease('same', 12)}>same meaning</Lab>
    <Lab x={420} y={905} s={36} c={C.text} o={S.ease('tog', 12)}><span style={{color: C.blue}}>name</span>{S.on('params') ? <>, <span style={{color: C.violet, opacity: S.ease('params', 10)}}>parameters</span></> : null}{S.on('ret') ? <>, <span style={{color: C.teal, opacity: S.ease('ret', 10)}}>return type</span></> : null}{S.on('again') ? <span style={{opacity: S.ease('again', 10)}}>: one line again</span> : null}</Lab>
    <Lab x={100} y={905} s={36} c={C.dim} o={S.ease('crowd', 12, 20) * (1 - S.lin('move', 10))}>79 characters, and the parameters are at the far end</Lab>
  </>);
};
