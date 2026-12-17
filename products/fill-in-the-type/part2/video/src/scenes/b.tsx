// "Implementing it".
import React from 'react';
import {C, FONT, MONO, H, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Lab, Illus, Badge, Fx, Question, Tick, useGapDim, useAfterGap} from '../motifs';
import {monoStack} from '../palette';
import {N, SERIF, SERIF_I, Sheet, Cols, ArticlePage, ART, PhonePost, PHO, Byline, InkRs, Arm, Legs, CupPhoto, Recolor, lerp, prog, clamp01, smooth} from '../world';
import {IMPL_ARTICLE, IMPL_POST, V_HEADLINE, V_AUTHOR, V_LOCATION, V_USER, V_CONTENT, IMPL_EMPTY, E0046, MAIN_BEFORE, MAIN_AFTER, E0599_HEAD, E0599_HELP, E0599_USE, OUT_NEW_POST, IMPL_1, IMPL_2, IMPL_3, E0117} from '../code';
import {colorKey} from '@remotion/effects/color-key';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';

// ------------------------------------------------------------------ S0201 impl … for …
/** A format string with slots. A field flies in from (fx, fy) and lands in its slot. */
const Galley: React.FC<{x: number; y: number; w: number; s?: number; at: string; parts: (string | {v: string; name: string; at: string; d?: number; fx: number; fy: number})[]}> = ({x, y, w, s = 22, at, parts}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p0 = S.sp(at, 4);
  const cw = s * 0.6; let cx = x + 22;
  return (<>
    <Sheet x={x} y={y} w={w} h={84} style={{opacity: clamp01(p0 * 1.5), transform: `translateY(${(1 - p0) * 24}px)`}} />
    {parts.map((q, i) => {
      if (typeof q === 'string') { const el = <div key={i} style={{position: 'absolute', left: cx, top: y + 38, fontFamily: monoStack(MONO), fontSize: s, fontWeight: 700, color: N.ink, whiteSpace: 'pre', opacity: clamp01(p0 * 1.5)}}>{q}</div>; cx += q.length * cw; return el; }
      const W = q.v.length * cw + 12, sx = cx; cx += W;
      const on = S.on(q.at, q.d ?? 0), t = on ? interpolate(S.f, [S.at(q.at, q.d ?? 0), S.at(q.at, (q.d ?? 0) + 20)], [0, 1], CL) : 0, e = smooth(t);
      const px = lerp(q.fx, sx, e), py = lerp(q.fy, y + 34, e) - Math.sin(Math.PI * e) * 70;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: sx, top: y + 34, width: W, height: 36, borderRadius: 6, boxSizing: 'border-box', border: `2.5px dashed ${rgba(N.soft, 0.9)}`, background: rgba('#26221b', 0.06), opacity: clamp01(p0 * 1.5) * (1 - e), fontFamily: monoStack(MONO), fontWeight: 700, fontSize: s, lineHeight: '31px', textAlign: 'center', color: N.soft}}>{'{}'}</div>
        <div style={{position: 'absolute', left: sx + 6, top: y + 4, fontFamily: monoStack(MONO), fontSize: 20, fontWeight: 700, color: '#9a6200', opacity: prog(t, 0.8, 1)}}>{q.name}</div>
        {on ? <div style={{position: 'absolute', left: px, top: py, height: 36, borderRadius: 6, padding: '0 6px', boxSizing: 'border-box', background: t < 1 ? '#ffcf7a' : '#f6dca0', boxShadow: t < 1 ? '0 12px 20px rgba(0,0,0,0.45)' : undefined, fontFamily: monoStack(MONO), fontWeight: 700, fontSize: s, lineHeight: '35px', color: N.ink, whiteSpace: 'pre', zIndex: 5}}>{q.v}</div> : null}
      </React.Fragment>;
    })}
  </>);
};
export const S0201: React.FC = () => {
  const S = useS();
  const s = 22, CX = 460, W = 1100;
  const Y1 = 236, Y2 = 606, g1 = rustGeom(CX, Y1, s);
  const by1 = S.on('byline') ? S.sp('byline', 0) : 0, by2 = S.on('post') ? S.sp('post', 0) : 0;
  const hot = S.ease('words', 12) * (1 - 0.65 * S.lin('headline', 12));
  const AX = 1610, as = 0.47, PX = 1632, ps = 0.62;
  return (<>
    <H at="now">Each type supplies its own body</H>
    {/* the copy: an article, a post */}
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - S.sp('now', 0)) * 200}px)`}}>
      <ArticlePage x={AX} y={Y1} s={as} glow={{headline: S.ease('headline', 8), author: S.ease('author', 8), location: S.ease('place', 8)}} /></div>
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - S.sp('now', 8)) * 200}px)`}}>
      <PhonePost x={PX} y={606} s={ps} glow={{username: S.ease('user', 8), content: S.ease('text', 8)}} /></div>
    <Byline x={60} y={Y1 + 28} type="NewsArticle" p={by1} hot={hot} />
    <RustCard x={CX} y={Y1} s={s} w={W} at="now" code={IMPL_ARTICLE} border={C.teal}
      hl={[{line: 0, at: 'words', from: 5, to: 16, color: C.gold, out: 'post'}, {line: 2, at: 'headline', from: 33, to: 46, color: C.gold, out: 'post'}, {line: 2, at: 'author', from: 48, to: 59, color: C.gold, out: 'post'}, {line: 2, at: 'place', from: 61, to: 74, color: C.gold, out: 'post'}]} />
    <Galley x={CX} y={g1.lineTop(5) + 34} w={1110} s={21} at="words" parts={[{v: V_HEADLINE, name: 'headline', at: 'headline', fx: AX + 10, fy: 285}, ', by ', {v: V_AUTHOR, name: 'author', at: 'author', fx: AX + 10, fy: 340}, ' (', {v: V_LOCATION, name: 'location', at: 'place', fx: AX + 10, fy: 362}, ')']} />
    <Byline x={60} y={Y2 + 28} type="SocialPost" p={by2} />
    {S.on('post') ? <RustCard x={CX} y={Y2} s={s} w={W} at="post" code={IMPL_POST} border={C.teal}
      hl={[{line: 2, at: 'user', from: 26, to: 39, color: C.gold}, {line: 2, at: 'text', from: 41, to: 53, color: C.gold}]} /> : null}
    <Galley x={CX} y={rustGeom(CX, Y2, s).lineTop(5) + 34} w={1110} s={22} at="post" parts={[{v: V_USER, name: 'username', at: 'user', fx: PX + 60, fy: 655}, ': ', {v: V_CONTENT, name: 'content', at: 'text', fx: PX + 10, fy: 710}]} />
  </>);
};

// ------------------------------------------------------------------ S0202 Leave it out, and it won't build
export const S0202: React.FC = () => {
  const S = useS();
  const s = 22, MX = 790, MY = 400, mg = msgGeom(MX, MY, s);
  const fp = {x: 70, y: 236, w: 670, h: 720}, pw = 138, ph = 188;
  const lift = S.on('forget') ? S.sp('forget', 0, {damping: 14}) : 0;
  const red = S.on('fail') ? S.ease('fail', 10) : 0;
  const shake = S.on('fail') ? Math.sin((S.f - S.at('fail')) * 1.5) * 10 * (1 - S.lin('fail', 16)) : 0;
  const sel = 6;
  const pos = (i: number) => [28 + (i % 4) * (pw + 20), 92 + Math.floor(i / 4) * (ph + 20)];
  const [sx, sy] = pos(sel);
  const bigW = 300, bigH = 400, bx = lerp(sx, 190, lift), by = lerp(sy, 176, lift), bw = lerp(pw, bigW, lift), bh = lerp(ph, bigH, lift);
  return (<>
    <H at="plan" color={C.red}>Leave it out, and it won't build</H>
    <div style={{position: 'absolute', left: fp.x + shake, top: fp.y, width: fp.w, height: fp.h, borderRadius: 8, background: 'linear-gradient(170deg,#39414f,#2b313d)', boxShadow: `0 20px 44px rgba(0,0,0,0.5), inset 0 0 0 ${8 * red}px ${C.red}, 0 0 ${50 * red}px ${rgba(C.red, 0.5 * red)}`, opacity: S.ease('plan', 8)}}>
      <div style={{position: 'absolute', left: 28, top: 28, fontFamily: FONT, fontWeight: 800, fontSize: 25, letterSpacing: 2.5, color: C.text}}>TOMORROW'S PAGES</div>
      <div style={{position: 'absolute', right: 26, top: 26}}><div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, color: C.dim, border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 10px'}}>ILLUSTRATION</div></div>
      {Array.from({length: 12}, (_, i) => {
        const [x, y] = pos(i), p = S.sp('plan', 4 + i * 2);
        return <Sheet key={i} x={x} y={y} w={pw} h={ph} style={{transform: `scale(${0.6 + 0.4 * p})`, opacity: clamp01(p * 1.6) * (1 - 0.5 * lift), filter: undefined}}>
          <div style={{position: 'absolute', left: 10, top: 8, right: 10, height: 12, background: N.ink, opacity: 0.8}} />
          {i % 3 === 0 ? <div style={{position: 'absolute', left: 10, top: 28, width: 118, height: 66, overflow: 'hidden'}}><CupPhoto w={118} h={66} /></div> : <div style={{position: 'absolute', left: 10, top: 30, width: i % 3 === 1 ? 70 : 118, height: 44, background: '#8b8372'}} />}
          <Cols x={10} y={i % 3 === 0 ? 102 : 84} w={118} h={i % 3 === 0 ? 70 : 90} n={2} gap={8} lh={8} seed={`fp${i}`} />
        </Sheet>;
      })}
      <Sheet x={bx} y={by} w={bw} h={bh} style={{opacity: S.ease('plan', 10, 18), boxShadow: `0 ${10 + 26 * lift}px ${20 + 40 * lift}px rgba(0,0,0,0.6)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: lerp(12, 26, lift), textAlign: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: lerp(20, 38, lift), color: '#0b6e62'}}>SocialPost</div>
        <div style={{position: 'absolute', left: '8%', right: '8%', top: lerp(44, 82, lift), borderTop: `${lerp(2, 4, lift)}px solid ${N.ink}`}} />
        {lift > 0.02 ? <>
          <div style={{position: 'absolute', left: 24, top: 108, opacity: lift, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: '#1f5fb4'}}>summarize</div>
          <div style={{position: 'absolute', left: 24, top: 154, right: 24, height: 218, opacity: lift, border: `5px dashed ${red > 0.5 ? N.red : N.soft}`, background: rgba('#ffffff', 0.35), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 28, color: red > 0.5 ? N.red : N.soft}}>{S.on('forget', 12) ? 'empty' : ''}</div>
        </> : <Cols x={12} y={60} w={112} h={110} n={2} gap={8} lh={8} seed="sp" />}
      </Sheet>
    </div>
    <RustCard x={MX} y={256} s={30} at="plan" d={8} code={IMPL_EMPTY} border={C.teal} hl={[{line: 0, at: 'forget', from: 28, to: 30, color: C.red}]} />
    {S.on('msg') ? <CompilerMessage x={MX} y={MY} s={s} at="msg" text={E0046} /> : null}
    <Illus x={1535} y={MY + 56} t="output trimmed" o={S.ease('msg', 12, 10)} />
    {S.on('msg', 26) ? <div style={{position: 'absolute', left: mg.colX(5) - 8, top: mg.lineTop(6) - 1, width: mg.cw * 27 + 16, height: mg.lh * 2 + 2, border: `3px solid ${C.red}`, borderRadius: 8, opacity: S.ease('msg', 12, 26)}} /> : null}
    <Lab x={MX} y={770} w={1060} s={38} c={C.text} o={S.ease('claim', 14)}>Claim the trait, and you owe <span style={{color: C.red}}>every</span> method it lists.</Lab>
    <Illus x={MX + 640} y={280} t="for example" o={S.ease('plan', 12, 12)} />
  </>);
};

// ------------------------------------------------------------------ S0203 Bring the trait with you
const GREEN = '#00b140';
export const S0203: React.FC = () => {
  const S = useS();
  const SX = 60, SY = 226, SW = 1050, SH = 470;
  const k = S.ease('scope', 26, 8);
  const gone = S.lin('scope', 4, 34);
  const inP = S.sp('brings', 0, {damping: 14});
  const px = lerp(1180, 818, S.on('brings') ? inP : 0), py = 72;
  const point = S.on('call') ? S.sp('call', 0, {damping: 12}) : 0;
  const s = 22, RX = 1145, RY = 226;
  const stage = (
    <>
      {gone < 1 ? <div style={{position: 'absolute', inset: 0, background: GREEN}} /> : null}
    </>
  );
  const msg = [E0599_HEAD, '...', E0599_HELP, '...', E0599_USE].join('\n');
  return (<>
    <H at="other" color={C.teal}>Bring the trait with you</H>
    {/* the studio */}
    <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, borderRadius: 14, background: '#12161f', border: '10px solid #323947', boxSizing: 'border-box', boxShadow: '0 20px 44px rgba(0,0,0,0.5)', opacity: S.ease('other', 10)}} />
    <div style={{position: 'absolute', left: SX + 10, top: SY + 10, width: SW - 20, height: SH - 20, overflow: 'hidden', borderRadius: 6}}>
      {/* what is behind the presenter all along */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#1c2433,#141a26)'}} />
      <div style={{position: 'absolute', left: -(SX + 10), top: -(SY + 10), width: 1920, height: 1080}}>
        <RustCard x={SX + 34} y={SY + 112} s={22} w={776} at="other" code={IMPL_POST} border={C.teal} />
        <Lab x={SX + 38} y={SY + 66} s={26} c={C.teal} o={k}>there the whole time</Lab>
      </div>
    </div>
    {gone < 1 ? <Fx x={SX + 10} y={SY + 10} w={SW - 20} h={SH - 20} effects={k > 0 ? [colorKey({keyColor: GREEN, similarity: 0.02 + 0.5 * k, smoothness: 0.08, spillSuppression: 0})] : []}>{stage}
      {Array.from({length: 4}, (_, i) => <div key={i} style={{position: 'absolute', left: 130 + i * 290, top: 0, width: 90, height: '100%', background: 'linear-gradient(90deg, rgba(0,0,0,0), rgba(0,60,20,0.16), rgba(0,0,0,0))'}} />)}
    </Fx> : null}
    {/* the presenter, the floor, the camera */}
    <div style={{position: 'absolute', left: SX + 10, top: SY + 10, width: SW - 20, height: SH - 20, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: 'linear-gradient(180deg,#3a4252,#252b37)'}} />
      <svg width={SW} height={SH} style={{position: 'absolute', inset: 0}}>
        <Legs x={px + 105} y={py + 290} w={70} h={62} step={S.f / 4} amp={26 * (1 - clamp01(inP)) * (S.on('brings') ? 1 : 0)} />
        <Arm x1={px + 14} y1={py + 190} x2={lerp(px - 26, px - 78, point)} y2={lerp(py + 290, py + 232, point)} bend={lerp(10, 16, point)} w={18} hand={0.7} open={point > 0.4} rot={lerp(180, 280, point)} />
      </svg>
      <PhonePost x={px} y={py - 26} s={0.6} />
    </div>
    <Illus x={SX + 22} y={SY + SH + 8} o={S.ease('other', 12)} />
    <Lab x={SX + 224} y={SY + SH + 8} s={26} c={C.dim} o={S.ease('brings', 12)}>the presenter: a <span style={{color: C.teal, fontFamily: monoStack(MONO)}}>SocialPost</span></Lab>
    {/* the other crate's main.rs */}
    {S.on('scope', 6) ? <RustCard x={RX - 20} y={RY} s={s} w={735} at="scope" d={6} title="src/main.rs" code={MAIN_AFTER} hl={[{line: 0, at: 'scope', d: 10, from: 29, to: 36, color: C.teal}, {line: 5, at: 'call', from: 31, to: 47, color: C.gold}]} style={{transform: undefined, opacity: 1}} />
      : <RustCard x={RX - 20} y={RY} s={s} w={735} at="other" title="src/main.rs" code={MAIN_BEFORE} hl={[{line: 0, at: 'brings', from: 16, to: 26, color: C.teal, out: 'gone'}, {line: 5, at: 'gone', from: 31, to: 47, color: C.red}]} />}
    <Illus x={RX + 478} y={RY + 10} t="fields trimmed" o={S.ease('other', 12)} />
    {/* the message, then the output */}
    {S.on('gone') && !S.on('call', 8) ? <>
      <CompilerMessage x={60} y={746} s={22} w={1300} at="gone" out="call" stagger={5} text={msg} />
      {S.on('use') ? <div style={{position: 'absolute', left: msgGeom(60, 746, 22).colX(3) - 6, top: msgGeom(60, 746, 22).lineTop(5) - 1, width: 13.2 * 26 + 12, height: 35, border: `3px solid ${C.green}`, borderRadius: 8, opacity: S.ease('use', 10) * (1 - S.lin('call', 6))}} /> : null}
      <Illus x={1380} y={950} t="output trimmed" o={S.ease('gone', 12) * (1 - S.lin('call', 6))} />
    </> : null}
    {S.on('scope') && !S.on('call') ? <Lab x={1390} y={760} w={460} s={32} c={C.text} o={S.ease('scope', 12)}>To call it: the type in scope, <span style={{color: C.teal}}>and the trait too</span></Lab> : null}
    {S.on('call', 4) ? <TerminalCard x={60} y={790} s={24} w={1200} at="call" d={4} cmd="cargo run" lines={[{t: OUT_NEW_POST, at: 'prints', c: C.green}]} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0204 One is refused (pause)
export const S0204: React.FC = () => {
  const S = useS();
  const after = useAfterGap(), dim = useGapDim(0.1);
  const X = 100, W = 1130, HH = 126, Y = [232, 378, 524], s = 34;
  const items = [{t: IMPL_1, at: 'a', tr: [5, 17], ty: [22, 32], tl: 'STD —', yl: 'AGGREGATOR —', ty0: 'l1'}, {t: IMPL_2, at: 'b', tr: [8, 15], ty: [20, 26], tl: 'AGGREGATOR —', yl: 'STD —', ty0: 'l2'}, {t: IMPL_3, at: 'c', tr: [8, 20], ty: [25, 31], tl: 'STD —', yl: 'STD —', ty0: 'l3'}];
  const cw = s * 0.6, TX = X + 40;
  const type = (t: string, at: string, d: number) => S.on(at, d) ? t.slice(0, Math.floor(t.length * S.lin(at, 12, d))) : '';
  const bad = S.on('l3', 22) ? S.ease('l3', 12, 22) : 0;
  const intro = S.on('q') ? 1 - S.lin('q', 10) : 1;
  return (<>
    <div style={{opacity: dim}}><H at="others">Who may implement what?</H></div>
    {/* another crate's own type */}
    {intro > 0 ? <div style={{position: 'absolute', inset: 0, opacity: intro, transform: `translateY(${(1 - intro) * -30}px)`}}>
      {[[200, 'aggregator', C.teal, 'Summary', 'trait'], [1080, 'another crate', C.slate, 'Forecast', 'struct']].map(([x, t, c, b, kw], i) => {
        const p = S.sp('others', i * 8);
        return <div key={i} style={{position: 'absolute', left: x as number, top: 330, width: 640, height: 360, opacity: clamp01(p * 1.5), transform: `translateY(${(1 - p) * 60}px)`, borderRadius: 14, background: 'linear-gradient(160deg,#8d6840,#6b4c2c)', boxShadow: 'inset 0 0 0 12px #a77f52, 0 20px 40px rgba(0,0,0,0.5)'}}>
          {[0, 1, 2].map(k => <div key={k} style={{position: 'absolute', left: 12, right: 12, top: 12 + k * 112, height: 108, borderBottom: '4px solid #4e3720', background: k % 2 ? 'rgba(0,0,0,0.06)' : 'transparent'}} />)}
          <div style={{position: 'absolute', left: 36, top: 34, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#2b1c0e'}}>{t}</div>
          <div style={{position: 'absolute', left: 36, top: 150, background: '#1b1e25', borderRadius: 12, padding: '14px 24px', fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700}}><span style={{color: C.violet}}>{kw}</span> <span style={{color: C.teal}}>{b}</span></div>
          {i === 1 && S.on('others', 30) ? <div style={{position: 'absolute', left: 36, top: 258, opacity: S.ease('others', 14, 30), background: '#1b1e25', borderRadius: 12, padding: '10px 18px', fontFamily: monoStack(MONO), fontSize: 29, fontWeight: 700, whiteSpace: 'nowrap'}}><span style={{color: C.violet}}>impl</span> <span style={{color: C.teal}}>Summary</span> <span style={{color: C.violet}}>for</span> <span style={{color: C.teal}}>Forecast</span></div> : null}
        </div>;
      })}
      <Svg><Arrow x1={600} y1={530} x2={1104} y2={618} at="others" d={22} color={C.gold} w={7} bend={-40} /></Svg>
      <Lab x={200} y={740} w={1520} center s={36} c={C.text} o={S.ease('limit', 14)}>allowed, but within <span style={{color: C.gold}}>a limit</span></Lab>
      <Illus x={1560} y={140} o={S.ease('others', 12)} />
    </div> : null}
    {/* the three items */}
    {items.map((it, i) => {
      if (!S.on('q', 4 + i * 7)) return null;
      const p = S.sp('q', 4 + i * 7), lit = S.on(it.ty0), r = i === 2 ? bad : 0;
      const d0 = i === 2 ? 0 : 0, good = i < 2 && S.on(it.ty0, 16);
      const trAt = i === 0 ? 14 : 0, tyAt = i === 1 ? 14 : i === 2 ? 10 : 0;
      const tag = (t: string, col: number, d: number) => { const local = t.startsWith('AGG'); return <div style={{position: 'absolute', left: TX - X + col * cw, top: 18, fontFamily: FONT, fontWeight: 800, fontSize: 23, letterSpacing: 1.5, color: local ? '#0f7d46' : N.soft, whiteSpace: 'nowrap'}}>{type(t, it.ty0, d)}</div>; };
      return <React.Fragment key={i}>
        <Sheet x={X} y={Y[i]} w={W} h={HH} style={{opacity: clamp01(p * 1.5), transform: `translateX(${(1 - p) * -80}px)`, outline: r ? `${6 * r}px solid ${C.red}` : good ? `5px solid ${rgba(C.green, S.ease(it.ty0, 10, 16))}` : undefined}}>
          <div style={{position: 'absolute', left: 14, top: 14, bottom: 14, width: 6, background: r > 0.5 ? N.red : N.ink}} />
          <div style={{position: 'absolute', left: TX - X, top: 58, fontSize: s, fontWeight: 700, clipPath: `inset(-20% ${100 - 100 * S.lin(it.at, 18)}% -20% 0)`}}><InkRs t={it.t.replace(/ \{$/, '')} /></div>
          {lit ? <>{tag(it.tl, it.tr[0], trAt)}{tag(it.yl, it.ty[0], tyAt)}</> : null}
        </Sheet>
        {i < 2 ? <Tick x={X + W + 30} y={Y[i] + 34} at={it.ty0} d={18} s={56} /> : <Tick x={X + W + 30} y={Y[i] + 34} at="l3" d={24} s={56} cross />}
      </React.Fragment>;
    })}
    <Lab x={1400} y={250} w={440} s={34} c={C.teal} o={S.ease('q', 12, 8) * dim * (1 - S.lin('ans', 8))}>inside <span style={{fontFamily: monoStack(MONO)}}>aggregator</span></Lab>
    <Question at="which" y={730} x={100} w={1130}>One of these three won't compile. Which one?</Question>
    <Ring x={1560} y={520} r={110} />
    {S.on('rule') ? <div style={{position: 'absolute', left: 1400, top: 250, width: 440, opacity: S.ease('rule', 14), transform: `translateX(${(1 - S.ease('rule', 14)) * 40}px)`}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.gold, lineHeight: 1.25}}>At least one must be from your crate:</div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.text, lineHeight: 1.6, marginTop: 18}}>the trait<br />the type<br />or both</div>
    </div> : null}
    {S.on('l3', 26) ? <CompilerMessage x={100} y={690} s={22} at="l3" d={26} text={E0117} /> : null}
    <Illus x={1345} y={690 + 56} t="output trimmed" o={S.ease('l3', 12, 36)} />
    {S.on('l3', 26) ? <>{([[5, 29, '|'], [6, 29, '`Vec` is not defined in the current crate']] as [number, number, string][]).map(([l, c, t]) => <Recolor key={l} g={msgGeom(100, 690, 22)} line={l} col={c} t={t} s={22} c={C.blue} o={S.lin('l3', 6, 26 + l * 3)} />)}</> : null}
    {S.on('ans') && !S.on('l3', 22) ? <div style={{position: 'absolute', left: X - 14, top: Y[2] - 14, width: W + 28, height: HH + 28, borderRadius: 14, border: `6px solid ${C.gold}`, opacity: S.ease('ans', 10)}} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0205 Why the rule exists
const ED = {w: 640, h: 400};
const Edition: React.FC<{x: number; y: number; crate: string; v: string; rot?: number; multiply?: boolean; ink?: string}> = ({x, y, crate, v, rot = 0, multiply, ink = N.ink}) => (
  <div style={{position: 'absolute', left: x, top: y, width: ED.w, height: ED.h, transform: `rotate(${rot}deg)`, mixBlendMode: multiply ? 'multiply' : undefined}}>
    <Sheet w={ED.w} h={ED.h} flat={multiply}>
      <div style={{position: 'absolute', left: 30, right: 30, top: 20, height: 62, borderBottom: `4px double ${ink}`, fontFamily: SERIF, fontWeight: 900, fontSize: 42, textAlign: 'center', color: ink}}>{crate}</div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 100, textAlign: 'center', fontSize: 30, fontWeight: 700}}><InkRs t={'impl<T> Display for Vec<T>'} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 112, color: ink, lineHeight: 1.2, letterSpacing: -6}}>{v}</div>
      <Cols x={30} y={340} w={580} h={40} n={3} seed={crate} />
    </Sheet>
  </div>
);
export const S0205: React.FC = () => {
  const S = useS();
  const BY = 226, BH = 520;
  const inn = S.on('without') ? S.sp('without', 6, {damping: 16, stiffness: 80}) : 0, innB = S.on('without', 14) ? S.sp('without', 24, {damping: 16, stiffness: 80}) : 0;
  const over = S.on('which') ? prog(S.f, S.at('which', -14), S.at('which', 8)) : S.f > (S.at('which') - 14) ? prog(S.f, S.at('which', -14), S.at('which', 8)) : 0;
  const ab = S.on('which', 4) ? S.ease('which', 22, 4) : 0;
  const out = S.ease('with', 20);
  const mid = (1800 - ED.w) / 2;
  const ax = lerp(lerp(-700, 130, inn), mid, over) - 1500 * out, bx = lerp(lerp(1900, 1030, innB), mid, over) + 1500 * out;
  const solo = S.on('without') ? 1 - S.lin('without', 12) : 1;
  const wob = 26 * ab * (1 - out) * (1 + 0.12 * Math.sin(S.f / 9));
  const clean = S.ease('with', 20, 6);
  return (<>
    <H at="orphan" color={C.gold}>The orphan rule</H>
    <div style={{position: 'absolute', left: 60, top: BY, width: 1800, height: BH, borderRadius: 16, background: '#121419', border: `2px solid ${rgba(C.slate, 0.35)}`, boxSizing: 'border-box'}} />
    {/* an implementation with no parent at home */}
    {solo > 0 ? <div style={{position: 'absolute', inset: 0, opacity: solo}}>
      <Sheet x={560} y={530} w={800} h={110} style={{transform: `translateY(${(1 - S.sp('orphan')) * 40}px)`}}><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 700}}><InkRs t={'impl<T> Display for Vec<T>'} /></div></Sheet>
      {[[660, 'Display', 'the trait'], [1010, 'Vec<T>', 'the type']].map(([x, t, r], i) => <div key={i} style={{position: 'absolute', left: x as number, top: 290, width: 250, height: 140, boxSizing: 'border-box', borderRadius: 16, border: `4px dashed ${C.slate}`, opacity: S.ease('orphan', 12, 14 + i * 8), textAlign: 'center', paddingTop: 18, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}><span style={{fontFamily: monoStack(MONO), fontSize: 34, color: C.teal}}>{t}</span><br />{r}: away, in <span style={{color: C.text}}>std</span></div>)}
      <Svg><Arrow x1={785} y1={434} x2={830} y2={524} at="orphan" d={22} color={C.slate} dash head={false} /><Arrow x1={1135} y1={434} x2={1090} y2={524} at="orphan" d={30} color={C.slate} dash head={false} /></Svg>
      <Lab x={560} y={664} w={800} center s={30} c={C.gold} o={S.ease('orphan', 12, 34)}>neither parent is in this crate</Lab>
    </div> : null}
    {S.on('without') && out < 1 ? <Fx x={62} y={BY + 2} w={1796} h={BH - 4} effects={wob > 0.5 ? [chromaticAberration({amount: wob, angle: 8})] : []}>
      <div style={{position: 'absolute', inset: 0, background: '#121419', overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, isolation: 'isolate'}}>
          <Edition x={ax} y={56} crate="crate A" v="1, 2, 3" rot={lerp(-3, -1.2, over)} />
          <Edition x={bx} y={56} crate="crate B" v="[1 2 3]" rot={lerp(3, 1.4, over)} multiply={over > 0.02} />
        </div>
      </div>
    </Fx> : null}
    {S.on('both') && over < 0.5 ? <Lab x={60} y={BY + BH - 52} w={1800} center s={30} c={C.text} o={S.ease('both', 12) * (1 - 2 * over)}>your program uses both</Lab> : null}
    {S.on('which', 10) && out < 0.3 ? <Lab x={1380} y={BY + 200} w={420} center s={44} c={C.red} o={S.ease('which', 12, 10) * (1 - 3 * out)}>which one?</Lab> : null}
    {clean > 0 ? <div style={{position: 'absolute', left: 160, top: 376, width: 1600, height: 220}}>
      <Sheet w={1600} h={220}><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 78, color: N.ink, clipPath: `inset(0 ${100 - 100 * clean}% 0 0)`}}>one trait, one type: at most one answer</div></Sheet></div> : null}
    <Illus x={1690} y={140} o={S.ease('orphan', 12)} />
    <Lab x={100} y={800} s={38} c={C.text} o={S.ease('orphan', 14, 8)}><span style={{color: C.gold, fontWeight: 800}}>orphan rule</span>: the trait or the type must be yours</Lab>
    <Lab x={100} y={872} s={38} c={C.text} o={S.ease('coh', 14)}><span style={{color: C.teal, fontWeight: 800}}>coherence</span>: never two to choose between</Lab>
  </>);
};
