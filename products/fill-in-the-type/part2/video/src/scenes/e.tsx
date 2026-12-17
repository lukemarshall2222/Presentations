// "Returning a trait", "Methods for some types" and the close.
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Badge, Fx, Tick} from '../motifs';
import {monoStack} from '../palette';
import {N, SERIF, SERIF_I, Sheet, Cols, CupPhoto, ArticlePage, PhonePost, InkRs, AskCard, Arm, Hand, Bust, LateBox, lerp, prog, clamp01, smooth} from '../world';
import {PrintRoll} from './a';
import {RET, OUT_RET, E0609, RET_TWO, E0308_IF, E0308_IF2, PAIR, OUT_PAIR, E0599_PAIR, E0599_PAIR2, TO_STRING, LET_S, OUT_S, NOTIFY} from '../code';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {radialWipe} from '@remotion/effects/radial-wipe';

// ------------------------------------------------------------------ S0501 Something that can be summarized
export const S0501: React.FC = () => {
  const S = useS();
  const X = 1026, Y = 226, W = 834, HH = 440;
  const lit = S.ease('says', 22);
  const talk = S.on('call', 12) && !S.on('ask') ? Math.sin(S.f / 2.6) * 3 : 0;
  const sway = Math.sin(S.f / 34) * 6;
  const c1 = S.on('call') ? S.sp('call', 0, {damping: 13}) * (1 - S.lin('only', 12)) : 0, c2 = S.on('ask') ? S.sp('ask', 0, {damping: 13}) : 0;
  const ans = S.on('call', 18) ? S.sp('call', 18, {damping: 14}) : 0;
  return (<>
    <H at="ret" color={C.teal}>Something that can be summarized</H>
    <RustCard x={60} y={226} s={22} w={938} at="ret" code={RET} hl={[{line: 0, at: 'ret', d: 12, from: 33, to: 45, color: C.teal, out: 'body'}, {line: 1, at: 'body', from: 4, to: 14, color: C.gold, out: 'says'}, {line: 0, at: 'says', from: 33, to: 45, color: C.teal}]} />
    {/* the screen, lit from behind */}
    <div style={{position: 'absolute', left: X - 14, top: Y - 14, width: W + 28, height: HH + 28, borderRadius: 14, background: 'linear-gradient(135deg,#6d4a2c,#4b321d)', boxShadow: '0 20px 44px rgba(0,0,0,0.5)', opacity: S.ease('ret', 12, 8)}} />
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: HH, overflow: 'hidden', opacity: S.ease('ret', 12, 8)}}>
      <div style={{position: 'absolute', inset: 0, background: '#3a3126'}} />
      <div style={{position: 'absolute', inset: 0, opacity: lit, background: 'radial-gradient(560px 420px at 50% 55%, #fff1cf, #edd7a6 55%, #b8986a)'}} />
      {/* the source sits in the left half, off the screen; only the shadow is thrown onto it */}
      {lit > 0 ? <Fx x={-W} y={0} w={2 * W} h={HH} effects={[dropShadow({offsetX: W, offsetY: 0, radius: Math.round(lerp(40, 7, lit)), opacity: 0.9 * lit, color: '#231a12'})]}>
        <svg width={W} height={HH} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`rotate(${sway * 0.12} 417 440)`}>
            <path d="M640,440 L640,330 L566,262" stroke="#000" strokeWidth={11} fill="none" strokeLinecap="round" /><ellipse cx={556} cy={252} rx={17} ry={26} transform="rotate(-48 556 252)" fill="#000" />
            <g transform={`translate(${sway * 0.4},${talk})`}><Bust x={417} y={448} s={1.85} c="#000" hat /></g>
          </g>
        </svg>
      </Fx> : null}
      {[0.333, 0.666].map(t => <div key={t} style={{position: 'absolute', left: W * t - 5, top: 0, width: 10, height: HH, background: 'linear-gradient(90deg,#5b3f27,#7d5837,#5b3f27)'}} />)}
      {ans > 0 ? <div style={{position: 'absolute', left: 584, top: 24, width: 236, opacity: clamp01(ans * 1.5), transform: `scale(${0.7 + 0.3 * ans})`, transformOrigin: '0 60%', background: '#fbf6ea', borderRadius: 18, padding: '14px 18px', boxSizing: 'border-box', fontFamily: FONT, fontWeight: 700, fontSize: 25, lineHeight: 1.3, color: N.ink, boxShadow: '0 10px 20px rgba(0,0,0,0.35)'}}>horse_ebooks: unfortunately, as you probably already know, people
        <div style={{position: 'absolute', left: -16, top: 104, width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderRight: '18px solid #fbf6ea'}} /></div> : null}
    </div>
    {/* question cards, held up in front */}
    {c1 > 0.01 ? <div style={{position: 'absolute', inset: 0, clipPath: 'inset(0 0 372px 0)'}}><AskCard x={X + 16} y={lerp(760, 470, c1)} w={244} s={31} t="summarize?" rot={-2} stick={200} /></div> : null}
    {c2 > 0.01 ? <div style={{position: 'absolute', inset: 0, clipPath: 'inset(0 0 372px 0)'}}><AskCard x={X + 16} y={lerp(760, 470, c2)} w={244} s={33} t="username?" rot={2} stick={200} /></div> : null}
    <Lab x={X} y={Y + HH + 24} w={W} center s={34} c={C.teal} mono o={S.ease('says', 12, 8)}>impl Summary</Lab>
    <Illus x={1690} y={140} o={S.ease('ret', 12, 8)} />
    {S.on('call', 22) ? <TerminalCard x={60} y={626} s={22} w={938} at="call" d={22} cmd="" title="item.summarize()" lines={[{t: OUT_RET, at: 'call', d: 28, c: C.green}]} /> : null}
    {S.on('none') ? <CompilerMessage x={X} y={766} s={22} w={W} at="none" stagger={4} text={E0609} /> : null}
    <Illus x={X + 380} y={766 + 56} t="for example, output trimmed" o={S.ease('none', 12, 8)} />
    {S.on('handy') ? <div style={{position: 'absolute', left: 64, top: 786, width: 900}}>
      <div style={{opacity: S.ease('handy', 12), fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}><span style={{color: C.gold}}>handy</span> when the real type is long to write</div>
      <div style={{opacity: S.ease('promise', 12), fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, marginTop: 18}}>or when you'd rather not promise it</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 One type behind it
export const S0502: React.FC = () => {
  const S = useS();
  const s = 24;
  const open = S.on('one') ? S.ease('one', 22) : 0;
  const a = S.on('two') ? S.ease('two', 18) : 0, b = S.on('else') ? S.ease('else', 18) : 0;
  const clash = S.on('msg') ? S.ease('msg', 12) : 0;
  const shake = clash > 0 ? Math.sin((S.f - S.at('msg')) * 1.4) * 8 * (1 - S.lin('msg', 20)) : 0;
  const glow = S.ease('has', 18);
  const pen = (x: number, y: number, rot: number, o: number) => <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}><rect x={-7} y={-96} width={14} height={92} rx={6} fill="#1f5fb4" stroke="#14233c" strokeWidth={2.5} /><path d="M-7,-4 L7,-4 L0,18 Z" fill="#d9c08a" stroke="#14233c" strokeWidth={2.5} /></g>;
  const card = (t: string, x: number, y: number, rot: number, red: number, o: number) => <div style={{position: 'absolute', left: x, top: y, width: 348, height: 170, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%', background: 'linear-gradient(170deg,#fbf6ea,#e6dcc5)', borderTop: `12px solid ${red > 0.5 ? C.red : C.teal}`, borderRadius: 6, boxSizing: 'border-box', boxShadow: '0 -4px 18px rgba(0,0,0,0.35)', textAlign: 'center', paddingTop: 18, fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 42, color: '#0b6e62'}}>{t}</div>;
  const DY = 690;
  return (<>
    <H at="limit" color={C.red}>One type behind it</H>
    <RustCard x={60} y={226} s={s} at="limit" code={RET_TWO} hl={[{line: 0, at: 'limit', d: 12, from: 45, to: 57, color: C.teal, out: 'two'}, {line: 2, at: 'two', from: 8, to: 19, color: C.gold}, {line: 4, at: 'else', from: 8, to: 18, color: C.gold}]} />
    <Illus x={66} y={540} t="fields trimmed" o={S.ease('limit', 12)} />
    {/* the column and its signature */}
    <Sheet x={1060} y={226} w={780} h={330} style={{opacity: S.ease('limit', 12, 6), transform: `translateY(${(1 - S.sp('limit', 6)) * 40}px)`}}>
      <div style={{position: 'absolute', left: 34, top: 20, fontFamily: SERIF, fontWeight: 900, fontSize: 42}}>The Column</div>
      <div style={{position: 'absolute', left: 34, right: 34, top: 80, borderTop: `3px solid ${N.ink}`}} />
      <Cols x={34} y={98} w={712} h={110} n={4} seed="gc" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 218, textAlign: 'center', fontFamily: SERIF_I, fontStyle: 'italic', fontWeight: 700, fontSize: 58, color: '#1f5fb4'}}>impl Summary</div>
      <div style={{position: 'absolute', left: 180, right: 180, top: 300, borderTop: `2.5px solid ${N.ink}`}} />
    </Sheet>
    {/* the editor's drawer */}
    <div style={{position: 'absolute', left: 1060, top: DY, width: 780, height: 280, opacity: S.ease('limit', 12, 12)}}>
      {glow > 0 ? <div style={{position: 'absolute', left: -60, right: -60, top: -110, height: 330, background: `radial-gradient(closest-side, ${rgba(C.gold, 0.75 * glow)}, transparent)`}} /> : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: lerp(70, 0, open), height: lerp(60, 130, open), background: 'linear-gradient(180deg,#140d08,#2c1c10)', clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0 100%)'}} />
    </div>
    <div style={{position: 'absolute', left: 1060 + shake, top: DY, width: 780, height: 128, opacity: open, clipPath: 'inset(-120px 0 0 0)'}}>
      {a > 0 ? card('NewsArticle', lerp(215, 36, b), lerp(150, -38, a), lerp(0, -7, b) - 2 * clash, clash, a) : null}
      {card('SocialPost', lerp(215, lerp(215, 396, b), a), lerp(150, -46, open) + (a > 0 && b === 0 ? 70 * a : 70 * (a - b)), lerp(0, 6, b) + 2 * clash, clash, 1)}
    </div>
    <div style={{position: 'absolute', left: 1048, top: DY + 120, width: 804, height: 160, opacity: S.ease('limit', 12, 12), borderRadius: 8, background: 'linear-gradient(180deg,#9a6d42,#70492a)', boxShadow: `0 18px 36px rgba(0,0,0,0.55), inset 0 0 0 8px #805733${glow > 0 ? `, 0 0 ${60 * glow}px ${rgba(C.gold, 0.8)}` : ''}`}}>
      <div style={{position: 'absolute', left: 272, top: 30, width: 260, height: 54, background: '#fbf6ea', border: '4px solid #c79b52', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: N.ink}}>the compiler</div>
      <div style={{position: 'absolute', left: 342, top: 102, width: 120, height: 26, borderRadius: 13, background: 'linear-gradient(180deg,#f0d48f,#a87c34)'}} />
    </div>
    {/* two writers reach for one signature */}
    <Svg>
      {a > 0 ? <g opacity={clamp01(a * 2)}><path d={`M${lerp(860, 965, a)},640 Q1055,620 ${lerp(915, 1145, a)},${lerp(660, 560, a)}`} stroke="#2a2e3a" strokeWidth={37} fill="none" strokeLinecap="round" /><path d={`M${lerp(860, 965, a)},640 Q1055,620 ${lerp(915, 1145, a)},${lerp(660, 560, a)}`} stroke="#8a5a3a" strokeWidth={32} fill="none" strokeLinecap="round" />{pen(lerp(915, 1181, a), lerp(660, 528, a), 40, 1)}<g transform={`translate(${lerp(915, 1151, a)},${lerp(660, 556, a)})`}><ellipse rx={28} ry={24} fill={N.glove} stroke="#2a2e3a" strokeWidth={3} /></g></g> : null}
      {b > 0 ? <g opacity={clamp01(b * 2)}><path d={`M${lerp(1990, 1925, b)},640 Q1835,620 ${lerp(1975, 1757, b)},${lerp(660, 560, b)}`} stroke="#2a2e3a" strokeWidth={37} fill="none" strokeLinecap="round" /><path d={`M${lerp(1990, 1925, b)},640 Q1835,620 ${lerp(1975, 1757, b)},${lerp(660, 560, b)}`} stroke="#3f5f8a" strokeWidth={32} fill="none" strokeLinecap="round" />{pen(lerp(1975, 1721, b), lerp(660, 528, b), -40, 1)}<g transform={`translate(${lerp(1975, 1751, b)},${lerp(660, 556, b)})`}><ellipse rx={28} ry={24} fill={N.glove} stroke="#2a2e3a" strokeWidth={3} /></g></g> : null}
    </Svg>
    <Illus x={1690} y={150} o={S.ease('limit', 12, 10)} />
    {S.on('msg') ? <><CompilerMessage x={60} y={600} s={s} w={930} at="msg" stagger={5} text={[E0308_IF, '...', E0308_IF2].join('\n')} /><Illus x={760} y={540} t="output trimmed" o={S.ease('msg', 12, 10)} /></> : null}
    <Lab x={64} y={886} s={32} c={C.dim} o={S.ease('caller', 12)}>the caller needn't know which type it is</Lab>
    <Lab x={64} y={936} s={32} c={C.gold} o={S.ease('has', 12)}>the compiler has to</Lab>
  </>);
};

// ------------------------------------------------------------------ S0601 A method only for some types
export const S0601: React.FC = () => {
  const S = useS();
  const s = 22, g = rustGeom(60, 226, s);
  const PX = [1000, 1440], PY = 466, PW = 400, PH = 232;
  const nw = S.on('new') ? S.sp('new', 0, {damping: 12}) : 0;
  const slide = S.on('cmp') ? S.ease('cmp', 26) : 0, stop = S.on('photo') ? S.ease('photo', 26) : 0;
  const bounce = S.on('none') ? Math.sin(clamp01((S.f - S.at('none')) / 16) * Math.PI) * 22 : 0;
  const supp = (x: number, y: number, rot: number, o: number, bad: number) => (
    <div style={{position: 'absolute', left: x, top: y, width: 320, height: 230, opacity: o, transform: `rotate(${rot}deg)`, borderRadius: 6, background: 'linear-gradient(150deg,#2f9d90,#12685d)', boxShadow: '0 14px 26px rgba(0,0,0,0.5)', outline: bad > 0.5 ? `6px solid ${C.red}` : undefined}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 38, color: '#fff'}}>cmp_display</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 21, letterSpacing: 3, color: '#d5f5ef'}}>WEEKEND SUPPLEMENT</div>
      <div style={{position: 'absolute', left: 20, right: 20, top: 112, bottom: 20, background: 'rgba(255,255,255,0.18)'}} />
    </div>
  );
  return (<>
    <H at="bound" color={C.violet}>Methods for some types only</H>
    <RustCard x={60} y={226} s={s} at="bound" code={PAIR} hl={[{line: 6, at: 'bound', d: 10, from: 5, to: 28, color: C.gold, out: 'new'}, {line: 1, at: 'new', from: 4, to: 22, color: C.blue, out: 'selfw'}, {line: 0, at: 'selfw', from: 8, to: 15, color: C.teal, out: 'only'}, {line: 1, at: 'selfw', from: 26, to: 30, color: C.teal, out: 'only'}, {line: 2, at: 'selfw', from: 8, to: 12, color: C.teal, out: 'only'}, {line: 6, at: 'only', from: 5, to: 28, color: C.gold}, {line: 7, at: 'only', d: 20, from: 4, to: 25, color: C.gold}]} />
    <Lab x={g.colX(40)} y={g.lineTop(1) + 2} s={26} c={C.teal} o={S.on('selfw') ? S.ease('selfw', 12) * (1 - S.lin('only', 10)) : 0}><span style={{fontFamily: monoStack(MONO)}}>Self</span> = <span style={{fontFamily: monoStack(MONO)}}>Pair{'<T>'}</span></Lab>
    {/* the supplements go in behind the front page: the fold is at the top */}
    {slide > 0 ? supp(PX[0] + 40, lerp(-240, PY - 104, slide), 0, 1, 0) : null}
    {stop > 0 ? supp(PX[1] + 40, lerp(-240, PY - 248, stop) - bounce, S.on('none') ? -5 * S.ease('none', 10) : 0, 1, S.on('none') ? 1 : 0) : null}
    {[['Pair<i32>', '3', '8'], ['Pair<Photo>', 'Photo', 'Photo']].map(([t, x, y], i) => {
      const p = S.sp('bound', 8 + i * 8);
      return <Sheet key={i} x={PX[i]} y={PY} w={PW} h={PH} style={{opacity: clamp01(p * 1.5), transform: `translateY(${(1 - p) * 50}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 14, background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0))'}} />
        <div style={{position: 'absolute', left: 20, right: 20, top: 18, textAlign: 'center', borderBottom: `4px double ${N.ink}`, paddingBottom: 6, fontSize: 40, fontWeight: 700}}><InkRs t={t} /></div>
        <div style={{position: 'absolute', left: 22, top: 94, fontSize: 30, fontWeight: 700, lineHeight: 1.45}}><InkRs t={`x: ${x}`} /><br /><InkRs t={`y: ${y}`} /></div>
        <Cols x={22} y={190} w={356} h={30} n={2} seed={`pr${i}`} />
        {nw > 0 ? <div style={{position: 'absolute', right: 20, top: 96, transform: `scale(${nw}) rotate(-6deg)`, background: '#1f5fb4', color: '#fff', borderRadius: 8, padding: '12px 24px', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 40}}>new</div> : null}
      </Sheet>;
    })}
    {S.on('eight') ? <TerminalCard x={1000} y={712} s={24} w={840} at="eight" cmd="" lines={[{t: OUT_PAIR, at: 'eight', d: 6, c: C.green}]} /> : null}
    {S.on('none') ? <CompilerMessage x={60} y={856} s={22} at="none" stagger={4} text={[E0599_PAIR, E0599_PAIR2].join('\n')} /> : null}
    <Illus x={1080} y={856 + 54} t="for example, output trimmed" o={S.ease('none', 12, 8)} />
    <Illus x={1690} y={150} o={S.ease('bound', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0602 One implementation for everyone
const RING: [string, boolean][] = [['i32', true], ['char', true], ['bool', true], ['Photo', false], ['String', true], ['SocialPost', true]];
export const S0602: React.FC = () => {
  const S = useS();
  const FX = 60, FY = 216, FW = 1180, FH = 780, CX = FW / 2, CY = FH / 2;
  const sw = S.on('any') ? interpolate(S.f, [S.at('any'), S.at('any', 66)], [0, 1], {...CL, easing: smooth}) : 0;
  const pos = (i: number) => { const a = (-90 + i * 60) * Math.PI / 180; return [CX + Math.cos(a) * 452, CY + Math.sin(a) * 300]; };
  const marks = S.on('every');
  const plate = (i: number, lit: boolean) => {
    const [t, d] = RING[i], [x, y] = pos(i), p = S.sp('blanket', 6 + i * 3);
    const on = lit && d;
    return <div key={i} style={{position: 'absolute', left: x - 135, top: y - 62, width: 270, height: 124, boxSizing: 'border-box', borderRadius: 16, opacity: clamp01(p * 1.5), transform: `scale(${0.7 + 0.3 * p})`,
      background: on ? 'linear-gradient(160deg,#1c5d54,#123c37)' : 'linear-gradient(160deg,#2a303c,#1d222b)', border: `4px solid ${on ? C.teal : '#4a5263'}`, boxShadow: on ? `0 0 26px ${rgba(C.teal, 0.55)}` : '0 10px 22px rgba(0,0,0,0.45)', textAlign: 'center', paddingTop: d ? 20 : 36, fontFamily: monoStack(MONO)}}>
      <div style={{fontSize: 36, fontWeight: 700, color: on ? '#fff' : C.slate, lineHeight: 1.2}}>{t}</div>
      <div style={{fontSize: 25, fontWeight: 700, color: C.blue, marginTop: 2, height: 32}}>{on ? '.to_string()' : ''}</div>
    </div>;
  };
  const ang = sw * 360 - 90, rad = ang * Math.PI / 180;
  const doc = S.ease('doc', 16);
  return (<>
    <H at="blanket" color={C.teal}>One implementation for everyone</H>
    {/* the ring takes the middle of the frame until there is something to put beside it */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${lerp(310, 0, S.on('name') ? prog(S.f, S.at('name', -4), S.at('name', 22)) : 0)}px)`}}>
    <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH}}>
      <svg width={FW} height={FH} style={{position: 'absolute', inset: 0}}><ellipse cx={CX} cy={CY} rx={452} ry={300} fill="none" stroke="#39414f" strokeWidth={4} opacity={S.ease('blanket', 14)} /></svg>
      {RING.map((_, i) => plate(i, false))}
    </div>
    {/* the ring, lit, swept on once round from twelve o'clock */}
    {sw > 0 ? <Fx x={FX} y={FY} w={FW} h={FH} effects={[radialWipe({progress: 1 - sw, startAngle: 0, center: [0.5, 0.5], direction: 'counterclockwise', feather: 6})]}>
      {RING.map(([, d], i) => d ? plate(i, true) : null)}
    </Fx> : null}
    {/* a small mark on each type that has Display */}
    {marks ? RING.map(([, d], i) => { const [x, y] = pos(i); const p = S.on('every', i * 4) ? S.sp('every', i * 4, {damping: 11}) : 0; return d && p > 0 ? <div key={i} style={{position: 'absolute', left: FX + x - 62, top: FY + y - 82, width: 124, height: 34, borderRadius: 17, background: C.gold, color: C.bg, textAlign: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 22, lineHeight: '34px', transform: `scale(${p})`}}>Display</div> : null; }) : null}
    {sw > 0 && sw < 1 ? <Svg><line x1={FX + CX + Math.cos(rad) * 60} y1={FY + CY + Math.sin(rad) * 60} x2={FX + CX + Math.cos(rad) * 560} y2={FY + CY + Math.sin(rad) * 375} stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={0.9} /></Svg> : null}
    <RustCard x={FX + CX - 262} y={FY + CY - 72} s={22} w={524} at="blanket" code={TO_STRING} hl={[{line: 0, at: 'every', from: 5, to: 15, color: C.gold}, {line: 0, at: 'any', from: 17, to: 25, color: C.teal}]} />
    <Illus x={FX + CX - 78} y={FY + CY + 80} t="simplified" o={S.ease('std', 12)} />
    </div>
    {/* the right-hand side */}
    <Lab x={1290} y={244} w={570} s={42} wt={800} c={C.teal} o={S.ease('name', 14, 14)}>a blanket implementation</Lab>
    <Lab x={1290} y={304} w={560} s={29} o={S.ease('name', 14, 22)}>one <span style={{fontFamily: monoStack(MONO), color: C.violet}}>impl</span>, every type that qualifies</Lab>
    {S.on('three') ? <RustCard x={1290} y={384} s={28} w={560} at="three" code={LET_S} hl={[{line: 0, at: 'three', d: 8, from: 8, to: 21, color: C.gold}]} /> : null}
    {S.on('gives') ? <TerminalCard x={1290} y={536} s={30} w={560} at="gives" cmd="" lines={[{t: OUT_S, at: 'gives', d: 5, c: C.green}]} /> : null}
    {doc > 0 ? <div style={{position: 'absolute', left: 1290, top: 706, width: 560, height: 270, opacity: doc, transform: `translateY(${(1 - doc) * 40}px)`, borderRadius: 14, background: '#f7f5ef', boxShadow: '0 18px 38px rgba(0,0,0,0.5)', overflow: 'hidden', color: N.ink}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 130, background: '#e2ddd0'}}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 18, top: 28 + i * 38, width: [86, 70, 92, 60, 80][i], height: 10, borderRadius: 5, background: '#b8b09d'}} />)}</div>
      <div style={{position: 'absolute', left: 156, top: 20, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: N.soft}}>Trait <span style={{fontFamily: monoStack(MONO), color: '#0b6e62'}}>ToString</span></div>
      {[68, 88].map((y, i) => <div key={y} style={{position: 'absolute', left: 156, top: y, width: 370 - i * 120, height: 9, borderRadius: 5, background: '#cfc8b7'}} />)}
      <div style={{position: 'absolute', left: 146, top: 116, padding: '2px 12px', borderRadius: 8, background: rgba('#ffbf5e', 0.8 * S.ease('doc', 12, 24)), fontFamily: FONT, fontSize: 36, fontWeight: 800}}>Implementors</div>
      {[184, 212].map((y, i) => <div key={y} style={{position: 'absolute', left: 156, top: y, width: 350 - i * 60, height: 12, borderRadius: 6, background: '#b9d4cf'}} />)}
      <div style={{position: 'absolute', right: 14, bottom: 10, fontFamily: FONT, fontSize: 20, fontWeight: 700, letterSpacing: 2, color: N.soft}}>ILLUSTRATION</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0603 Before it runs
const Paper: React.FC<{x: number; y: number; title: string; bad?: boolean; fixed?: number; mark?: number; corr?: 'none' | 'full' | 'empty'; corrP?: number; seed: string; rot?: number; stamp?: string}> = ({x, y, title, bad, fixed = 0, mark = 0, corr = 'none', corrP = 0, seed, rot = 0, stamp}) => (
  <Sheet x={x} y={y} w={370} h={440} rot={rot}>
    <div style={{position: 'absolute', left: 20, right: 20, top: 16, borderBottom: `4px double ${N.ink}`, paddingBottom: 6, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 33}}>{title}</div>
    <Cols x={22} y={82} w={326} h={64} n={2} seed={`${seed}a`} />
    {corr === 'none' ? <>
      <div style={{position: 'absolute', left: 22, top: 160, width: 326, height: 62, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 33, fontWeight: 700, background: rgba('#26221b', 0.06)}}>{fixed > 0.5 ? <span style={{fontFamily: FONT, fontWeight: 800, color: '#0f7d46', fontSize: 34}}>put right</span> : <InkRs t={bad ? 'x.summarize()' : ''} />}</div>
      {mark > 0 ? <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={370} height={440}><ellipse cx={185} cy={191} rx={158} ry={42} fill="none" stroke={fixed > 0.5 ? '#0f9d58' : '#d12f2a'} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - mark} transform="rotate(-2 185 191)" /></svg> : null}
      <Cols x={22} y={246} w={326} h={170} n={2} seed={`${seed}b`} />
    </> : <>
      <div style={{position: 'absolute', left: 22, top: 160, width: 326, height: 250, border: `3px solid ${N.ink}`, boxSizing: 'border-box', background: rgba('#ffffff', 0.35)}}>
        <div style={{background: N.ink, color: N.paper, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 25, letterSpacing: 3, padding: '5px 0'}}>CORRECTIONS</div>
        {corr === 'full' ? <div style={{padding: '14px 16px', fontFamily: SERIF, fontWeight: 700, fontSize: 29, lineHeight: 1.35, clipPath: `inset(0 0 ${100 - 100 * corrP}% 0)`}}>We regret that<br /><span style={{fontSize: 33}}><InkRs t="x.summarize()" /></span><br />is not something <i style={{fontFamily: monoStack(MONO), fontStyle: 'normal', fontSize: 28}}>x</i> can do.</div>
          : <div style={{paddingTop: 66, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 27, color: N.soft, opacity: corrP}}>nothing to correct</div>}
      </div>
    </>}
    {stamp ? <div style={{position: 'absolute', right: 14, bottom: 22, transform: 'rotate(-12deg)', border: `5px solid ${rgba('#b3312d', 0.8)}`, color: rgba('#b3312d', 0.9), borderRadius: 8, padding: '2px 14px', fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 4, background: rgba('#ece4d2', 0.85)}}>{stamp}</div> : null}
  </Sheet>
);
export const S0603: React.FC = () => {
  const S = useS();
  const L = 60, R0 = 980, Y = 232, W = 880, PH = 560;
  const fixP = S.on('fix') ? S.ease('fix', 14) : 0, run = S.on('fix', 24) ? S.sp('fix', 24, {damping: 15}) : 0;
  const tl = (x: number, at: string, errAtRun: boolean) => {
    const y = 890, x1 = x + 60, xm = x + 440, x2 = x + 820;
    const p = S.ease(at, 34);
    const bx = errAtRun ? x + 630 : x + 230;
    const eOn = errAtRun ? S.on('run', 8) : S.on('rust', 16);
    return <g opacity={S.ease(at, 10)}>
      <line x1={x1} x2={lerp(x1, x2, p)} y1={y} y2={y} stroke={C.slate} strokeWidth={7} strokeLinecap="round" />
      <line x1={xm} x2={xm} y1={y - 24} y2={y + 24} stroke={C.slate} strokeWidth={5} />
      <text x={(x1 + xm) / 2} y={y + 56} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={errAtRun ? C.dim : C.text}>compiling</text>
      <text x={(xm + x2) / 2} y={y + 56} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={errAtRun ? C.text : C.dim}>running</text>
      {eOn ? <g transform={`translate(${bx},${y}) scale(${S.sp(errAtRun ? 'run' : 'rust', errAtRun ? 8 : 16, {damping: 10})})`}><circle r={27} fill={C.red} /><path d="M-10,-10 L10,10 M10,-10 L-10,10" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></g> : null}
      {!errAtRun && S.on('none') ? <g opacity={S.ease('none', 12)}><line x1={xm + 12} x2={lerp(xm + 12, x2, S.ease('none', 24))} y1={y} y2={y} stroke={C.green} strokeWidth={11} strokeLinecap="round" /></g> : null}
    </g>;
  };
  return (<>
    <H at="some" color={C.green}>Checked before it runs</H>
    <Illus x={1690} y={150} o={S.ease('some', 12)} />
    {/* out on the street */}
    <div style={{position: 'absolute', left: L, top: Y, width: W, height: PH, borderRadius: 16, overflow: 'hidden', background: '#2d2a33', opacity: S.ease('some', 10)}}>
      {Array.from({length: 11}, (_, r) => Array.from({length: 9}, (_, c) => <div key={`${r}-${c}`} style={{position: 'absolute', left: c * 112 - (r % 2) * 56, top: r * 44, width: 107, height: 39, background: (r * 7 + c * 3) % 5 === 0 ? '#51363a' : '#463036', borderRadius: 2}} />))}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 78, background: 'linear-gradient(180deg,#70757f,#4d525c)'}} />
      <div style={{position: 'absolute', left: 26, right: 26, bottom: 62, height: 22, background: 'linear-gradient(180deg,#a9784a,#75502d)', borderRadius: 4, boxShadow: '0 12px 18px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W, transform: `translateY(${(1 - S.sp('some', 6)) * 60}px)`}}><Paper x={48} y={36} title="Monday" bad mark={S.ease('run', 16, 4)} seed="m" /></div>
      {S.on('run', 16) ? <div style={{position: 'absolute', left: 0, top: 0, width: W, transform: `translateX(${(1 - S.sp('run', 16)) * 480}px)`}}><Paper x={462} y={36} title="Tuesday" corr="full" corrP={S.lin('run', 24, 30)} seed="t" /></div> : null}
    </div>
    {/* on the sub-editor's desk, then through the press */}
    {!S.on('rust', 10) ? <div style={{position: 'absolute', left: R0, top: Y, width: W, height: PH, borderRadius: 16, background: 'linear-gradient(170deg,#4a3829,#2f241a)', opacity: 0.35 * S.ease('some', 14, 10)}} /> : null}
    {S.on('rust') ? <div style={{position: 'absolute', left: R0, top: Y, width: W, height: PH, borderRadius: 16, overflow: 'hidden', background: 'linear-gradient(170deg,#4a3829,#2f241a)', opacity: S.ease('rust', 10)}}>
      <svg width={W} height={PH} style={{position: 'absolute', inset: 0}}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M0,${30 + i * 64} C260,${18 + i * 64 + (i % 3) * 12} 560,${46 + i * 64} 880,${28 + i * 64}`} stroke="#1f1610" strokeOpacity={0.5} strokeWidth={3} fill="none" />)}</svg>
      <Paper x={40} y={56} title="Proof" bad mark={S.on('fix') ? 1 : S.ease('rust', 18, 12)} fixed={fixP} seed="m" rot={-1.5} stamp="PROOF" />
      <svg width={W} height={PH} style={{position: 'absolute', inset: 0}}>
        {/* red pencil */}
        <g transform={`translate(${lerp(560, 372, S.ease('rust', 18, 4)) + (S.on('fix') ? 60 * fixP : 0)},${lerp(80, 262, S.ease('rust', 18, 4)) + 190 * fixP}) rotate(${lerp(38, 74, fixP)})`} opacity={1 - run}><rect x={-11} y={-190} width={22} height={160} fill="#c9382f" stroke="#5e1713" strokeWidth={2.5} /><rect x={-4} y={-190} width={7} height={160} fill="#e8675e" /><path d="M-11,-30 L11,-30 L0,0 Z" fill="#e6c79a" stroke="#5e1713" strokeWidth={2.5} /><path d="M-4,-10 L4,-10 L0,0 Z" fill="#c9382f" /></g>
      </svg>
      {run > 0 ? <>
        {/* the finished paper comes out between the rollers */}
        <div style={{position: 'absolute', left: 462, top: 60, width: 390, height: 480, clipPath: 'inset(0 -30px 0 -30px)'}}><div style={{position: 'absolute', left: 0, top: lerp(-470, 0, S.on('fix', 24) ? S.ease('fix', 46, 26) : 0)}}><Paper x={10} y={18} title="Tuesday" corr="empty" corrP={S.ease('none', 14)} seed="f" /></div></div>
        <div style={{position: 'absolute', left: 446, top: 22, width: 418, height: 52, borderRadius: 26, background: 'linear-gradient(180deg,#14171e,#b7bdca 38%,#4a505e 70%,#14171e)', boxShadow: '0 12px 22px rgba(0,0,0,0.55)', opacity: clamp01(run * 1.5)}}>
          {Array.from({length: 9}, (_, i) => { const t = ((i * 48 + S.f * 3) % 432); return <div key={i} style={{position: 'absolute', left: t - 10, top: 8, width: 8, height: 36, background: 'rgba(10,12,18,0.35)'}} />; })}</div>
      </> : null}
    </div> : null}
    <Svg>{tl(L, 'some', true)}{S.on('rust') ? tl(R0, 'rust', false) : null}</Svg>
    <Lab x={L} y={808} w={W} center s={32} c={C.red} o={S.ease('run', 12, 8)}>checked while running</Lab>
    <Lab x={R0} y={808} w={W} center s={32} c={C.green} o={S.ease('rust', 12, 10)}>checked while compiling</Lab>
    <Lab x={R0 + 450} y={968} w={380} center s={26} c={C.green} o={S.ease('none', 12, 10)}>nothing left to check</Lab>
  </>);
};

// ------------------------------------------------------------------ S0701 A promise, checked
export const S0701: React.FC = () => {
  const S = useS();
  const up = (d: number) => S.on('do', d) ? S.sp('do', d, {damping: 12, stiffness: 110}) : 0;
  const rise = (d: number) => S.sp('do', d, {damping: 14, stiffness: 90});
  const r1 = rise(0), r2 = rise(6), h1 = up(26), h2 = up(34), ask = up(12);
  const AX = 330, PX = 1290, TY = 330, bx = 560, by = 868, bw = 800;
  const toBox = (at: string, d: number) => S.on(at, d) ? prog(S.f, S.at(at, d), S.at(at, d + 18)) : 0;
  const f1 = toBox('who', 0), f2 = toBox('who', 26), gone1 = S.on('who', 34) ? S.lin('who', 10, 34) : 0;
  const dotText = (o = 1): React.CSSProperties => ({fontFamily: FONT, fontWeight: 800, color: 'transparent', backgroundImage: 'radial-gradient(circle, #26221b 2.8px, transparent 3.3px)', backgroundSize: '7px 7px', WebkitBackgroundClip: 'text', backgroundClip: 'text', opacity: o});
  const line = (i: number) => {
    const f = i ? f2 : f1, at = i ? 14 : 0;
    if (!S.on('def', i ? 12 : 0)) return null;
    const p = S.ease('def', 14, at);
    const x0 = i ? 1090 : 174, y0 = 754, x = lerp(x0, bx + 24, f), y = lerp(y0, by + 40, f) - Math.sin(Math.PI * f) * 40;
    return <div style={{position: 'absolute', left: x, top: y, width: lerp(580, bw - 48, f), height: lerp(84, 46, f), background: f > 0.9 ? undefined : N.paper, boxShadow: f > 0.9 ? undefined : '0 12px 24px rgba(0,0,0,0.45)', opacity: p * (i ? 1 : 1 - gone1), display: 'flex', alignItems: 'center', justifyContent: f > 0.9 ? 'flex-start' : 'center', whiteSpace: 'nowrap'}}>
      {i ? <span style={{fontFamily: SERIF, fontWeight: 900, fontSize: lerp(34, 32, f), color: N.ink}}>horse_ebooks: unfortunately…</span> : <span style={{...dotText(), fontSize: lerp(62, 42, f)}}>(Read more...)</span>}</div>;
  };
  const under = <>
    <Svg>
      {h1 > 0 ? <Arm x1={AX + 244} y1={TY + 190} x2={lerp(AX + 300, AX + 356, h1)} y2={lerp(640, TY + 20, h1)} bend={lerp(0, 34, h1)} hand={0.95} /> : null}
      {h2 > 0 ? <Arm x1={PX + 20} y1={TY + 190} x2={lerp(PX + 10, PX - 46, h2)} y2={lerp(640, TY + 20, h2)} bend={lerp(0, -34, h2)} hand={0.95} flip /> : null}
    </Svg>
    <ArticlePage x={AX} y={TY + (1 - r1) * 100} s={0.48} o={clamp01(r1 * 1.5)} />
    <PhonePost x={PX} y={TY + (1 - r2) * 100} s={0.6} o={clamp01(r2 * 1.5)} />
    {ask > 0 ? <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - ask) * 300}px)`, opacity: clamp01(ask * 2)}}><AskCard x={800} y={320} w={320} s={40} stick={210} /></div> : null}
    {[AX + 134, PX + 90].map((c, i) => <div key={i} style={{position: 'absolute', left: c - 205, width: 410, top: 680, textAlign: 'center', opacity: S.ease('types', 12, i * 8), transform: `translateY(${(1 - S.ease('types', 12, i * 8)) * -24}px)`}}><Badge t="impl Summary" s={30} style={{background: '#12302c'}} /></div>)}
    {S.on('ask') ? <RustCard x={593} y={120} s={30} at="ask" code={NOTIFY.split('\n')[0]} hl={[{line: 0, at: 'ask', d: 8, from: 20, to: 33, color: C.teal}]} /> : null}
    {S.on('ask') ? <LateBox x={bx} y={by} w={bw} o={S.ease('ask', 14)} glow={S.on('who') ? 0.6 * Math.abs(Math.sin((S.f - S.at('who')) / 12)) : 0} /> : null}
    {line(0)}{line(1)}
  </>;
  const u = S.on('end2') ? S.ease('end2', 22) : 0;
  return (
    <PrintRoll at="before" y={300} h={440} follow under={under}>
      <div style={{position: 'absolute', left: 120, right: 120, top: 24, borderTop: `6px double ${N.ink}`}} />
      <div style={{position: 'absolute', left: 120, right: 120, bottom: 24, borderTop: `3px solid ${N.ink}`}} />
      <div style={{position: 'absolute', left: 0, width: 1920, top: 62, textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 122, lineHeight: 1.28, color: N.ink}}>Don't ask what it is.<br />Ask what it <span style={{position: 'relative', display: 'inline-block'}}>can do<span style={{position: 'absolute', left: 0, bottom: 10, height: 12, width: `${100 * u}%`, background: N.red}} /></span>.</div>
    </PrintRoll>
  );
};
