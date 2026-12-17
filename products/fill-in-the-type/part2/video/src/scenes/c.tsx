// "Default implementations".
import React from 'react';
import {C, FONT, MONO, H, Svg, Arrow, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim, useAfterGap} from '../motifs';
import {monoStack} from '../palette';
import {N, SERIF, SERIF_I, Sheet, Cols, CupPhoto, PhonePost, Telegram, lerp, prog, clamp01, smooth} from '../world';
import {TRAIT_DEFAULT, ARTICLE_EMPTY, OUT_DEFAULT, IMPL_POST, TRAIT_CALLS, IMPL_AUTHOR, OUT_AUTHOR, OVERRIDE, WARN, DEFAULT_LINE} from '../code';
import {halftone} from '@remotion/effects/halftone';
import {pageTurn} from '@remotion/effects/page-turn';

// ------------------------------------------------------------------ S0301 A body in the trait
/** The stand-in text, big, in dots. One Fx covers both pages' summary lines. */
export const Dots: React.FC<{x: number; y: number; w: number; h: number; dot: number; children: React.ReactNode}> = ({x, y, w, h, dot, children}) => (
  <Fx x={x} y={y} w={w} h={h} effects={[halftone({dotSize: dot, dotSpacing: 8, rotation: 30, shape: 'circle', colorMode: 'solid', dotColor: '#3a342a'})]}>{children}</Fx>
);
const StandIn: React.FC<{x: number; w: number; s?: number}> = ({x, w, s = 100}) => <div style={{position: 'absolute', left: x, top: 0, width: w, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: s, lineHeight: 1.06, color: '#000'}}>(Read<br />more...)</div>;
export const S0301: React.FC = () => {
  const S = useS();
  const s = 22, LX = 60;
  const PX = [890, 1385], PW = 470, PY = 232, PH = 700, LY = 420; // LY: the summary line, inside the page
  const d = S.on('def') ? S.lin('def', 26) : 0;
  const ink = S.on('own') ? S.ease('own', 34, 8) : 0;
  const page = (i: number) => {
    const p = S.sp('body', 4 + i * 8);
    return <div key={i} style={{position: 'absolute', left: PX[i], top: PY, transform: `translateY(${(1 - p) * 80}px)`, opacity: clamp01(p * 1.5)}}>
      <Sheet w={PW} h={PH}>
        <div style={{position: 'absolute', left: 26, right: 26, top: 18, borderBottom: `4px double ${N.ink}`, height: 58, textAlign: 'center', fontFamily: monoStack(MONO), fontWeight: 700, fontSize: 36, color: '#0b6e62'}}>{['NewsArticle', 'SocialPost'][i]}</div>
        {i === 0 ? <>
          <div style={{position: 'absolute', left: 26, top: 96, width: 250, height: 190}}><CupPhoto w={250} h={190} /></div><Cols x={296} y={98} w={148} h={190} n={1} seed="p0" /><Cols x={26} y={304} w={418} h={76} n={3} seed="p1" />
        </> : <>
          <div style={{position: 'absolute', left: 26, top: 96, width: 180, height: 284, overflow: 'hidden'}}><PhonePost x={14} y={4} s={0.5} /></div><Cols x={226} y={98} w={218} h={282} n={1} seed="p2" />
        </>}
        <div style={{position: 'absolute', left: 26, right: 26, top: 396, borderTop: `2px solid ${N.ink}`}} />
        <div style={{position: 'absolute', left: 26, right: 26, top: 664, borderTop: `2px solid ${N.ink}`}} />
      </Sheet>
    </div>;
  };
  return (<>
    <H at="body" color={C.blue}>A body in the trait</H>
    <RustCard x={LX} y={232} s={s} w={800} at="body" code={TRAIT_DEFAULT} hl={[{line: 2, at: 'def', from: 8, to: 38, color: C.gold}, {line: 1, at: 'same', from: 4, to: 33, color: C.green}]} />
    {S.on('empty') ? <RustCard x={LX} y={462} s={s} w={800} at="empty" code={ARTICLE_EMPTY} border={C.teal} hl={[{line: 0, at: 'empty', d: 8, from: 29, to: 31, color: C.gold}]} /> : null}
    {S.on('run') ? <TerminalCard x={LX} y={558} s={s} w={800} at="run" cmd="cargo run" lines={[{t: OUT_DEFAULT, at: 'run', d: 18, c: C.green}]} /> : null}
    {S.on('own') ? <RustCard x={LX} y={734} s={s} w={800} at="own" code={IMPL_POST} border={C.teal} hl={[{line: 1, at: 'same', from: 4, to: 33, color: C.green}]} /> : null}
    {[0, 1].map(page)}
    {d > 0 ? <Dots x={PX[0]} y={PY + LY} w={965} h={222} dot={lerp(1, 11, d)}><StandIn x={0} w={PW} /><StandIn x={PX[1] - PX[0]} w={PW} /></Dots> : null}
    {/* the post's own line, printed over the dots */}
    {ink > 0 ? <>
      <div style={{position: 'absolute', left: PX[1] + 10, top: PY + LY - 12, width: (PW - 20) * ink, height: 244, background: '#e6dcc6', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 18, top: 18, width: PW - 50, fontFamily: SERIF, fontWeight: 900, fontSize: 37, lineHeight: 1.2, color: N.ink}}>horse_ebooks: unfortunately, as you probably already know, people</div>
      </div>
      {ink < 1 ? <div style={{position: 'absolute', left: PX[1] + 10 + (PW - 20) * ink - 22, top: PY + LY - 30, width: 44, height: 280, borderRadius: 10, background: 'linear-gradient(90deg,#0c0e13,#5a6272 45%,#0c0e13)', boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}} /> : null}
    </> : null}
    <Lab x={PX[0]} y={948} w={PW} center s={27} c={C.gold} o={S.ease('empty', 12, 10)}>takes the default</Lab>
    <Lab x={PX[1]} y={948} w={PW} center s={27} c={C.green} o={S.ease('nochange', 12)}>its own, unchanged</Lab>
    <Illus x={1690} y={150} o={S.ease('body', 12)} />
  </>);
};

// ------------------------------------------------------------------ S0302 Only the author (pause)
export const S0302: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.1), after = useAfterGap();
  const s = 24, TX = 60, TY = 232, tg = rustGeom(TX, TY, s);
  const IY = 552;
  const SYY = 812, SW = 1040;
  const go = S.on('ask') ? prog(S.f, S.at('ask'), S.at('ask', 26)) : 0;
  const back = S.on('reply') ? prog(S.f, S.at('reply'), S.at('reply', 26)) : 0;
  const PXx = 1590, PYy = 300;
  const fill = S.on('reply', 22) ? S.sp('reply', 22, {damping: 13}) : S.on('ans') ? 0 : 0;
  const slot = '@horse_ebooks';
  return (<>
    <div style={{opacity: dim}}><H at="trait" color={C.blue}>A default can call the others</H></div>
    <RustCard x={TX} y={TY} s={s} w={1040} at="trait" code={TRAIT_CALLS} hl={[{line: 4, at: 'trait', d: 30, from: 42, to: 65, color: C.gold, out: 'none'}, {line: 1, at: 'none', from: 4, to: 41, color: C.gold, out: 'q'}, {line: 4, at: 'ask', from: 42, to: 65, color: C.gold}]} />
    {S.on('impl') ? <RustCard x={TX} y={IY} s={s} w={1040} at="impl" code={IMPL_AUTHOR} border={C.teal} hl={[{line: 2, at: 'ret', from: 8, to: 37, color: C.gold, out: 'q'}, {line: 1, at: 'reply', from: 4, to: 40, color: C.gold}]} /> : null}
    {/* the default's line, with its gap */}
    {S.on('trait', 20) ? <Sheet x={60} y={SYY} w={SW} h={124} style={{opacity: S.ease('trait', 14, 20), outline: fill > 0.5 ? `4px solid ${C.green}` : undefined}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 26, display: 'flex', justifyContent: 'center', alignItems: 'baseline', fontFamily: SERIF, fontWeight: 900, fontSize: 54, color: N.ink, whiteSpace: 'nowrap'}}>
        (Read more from&nbsp;<span style={{display: 'inline-block', width: 384, height: 70, borderBottom: `4px solid ${N.ink}`, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 45, fontWeight: 700, color: '#9a6200', lineHeight: '78px', verticalAlign: 'baseline'}}><span style={{display: 'inline-block', transform: `scale(${0.6 + 0.4 * fill})`, opacity: clamp01(fill * 1.4)}}>{slot}</span></span>...)
      </div>
    </Sheet> : null}
    {/* which method has a body, before the question */}
    {!S.on('q', 10) ? <div style={{position: 'absolute', left: 1150, top: 250, width: 700, opacity: 1 - S.lin('q', 9)}}>
      {[['summarize', 'has a default body', 'trait', 24, C.blue], ['summarize_author', 'no default: yours to write', 'none', 0, C.gold], ['summarize_author', 'SocialPost writes it', 'impl', 0, C.green]].map(([m, t, at, d, c], i) => S.on(at as string, d as number) ? (
        <div key={i} style={{position: 'absolute', left: 0, top: [0, 150, 320][i], width: 700, opacity: S.ease(at as string, 12, d as number), transform: `translateX(${(1 - S.ease(at as string, 14, d as number)) * 50}px)`, borderLeft: `8px solid ${c}`, paddingLeft: 26, boxSizing: 'border-box'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 700, color: C.blue}}>{m}</div>
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: c as string, marginTop: 8}}>{t}</div>
        </div>) : null)}
    </div> : null}
    <Question at="q" x={1140} y={236} w={720}>SocialPost doesn't implement <span style={{fontFamily: monoStack(MONO), color: C.blue}}>summarize</span>.<br />What does <span style={{fontFamily: monoStack(MONO), color: C.blue}}>post.summarize()</span> give?</Question>
    <Ring x={1500} y={580} r={105} />
    {/* the exchange */}
    {after > 0 ? <div style={{position: 'absolute', inset: 0, opacity: after}}>
      <PhonePost x={PXx} y={PYy} s={0.86} />
      <Lab x={PXx} y={PYy - 52} w={258} center s={30} c={C.teal} mono>SocialPost</Lab>
    </div> : null}
    {S.on('ask') ? <>
      <Svg><path d="M1110,330 C1240,300 1400,330 1580,400" fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 12" opacity={go * 0.7} />
        {back > 0 ? <path d="M1580,690 C1440,790 1300,840 1112,868" fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="10 12" opacity={back * 0.7} /> : null}</Svg>
      <Telegram x={lerp(920, 1180, go)} y={lerp(260, 300, go)} w={330} to="SocialPost" t="AUTHOR?" rot={lerp(-12, 7, go)} s={lerp(0.5, 1, go)} o={clamp01(go * 3)} />
    </> : null}
    {back > 0 ? <Telegram x={lerp(1560, 1180, back)} y={lerp(520, 500, back)} w={370} to="the default" t="@horse_ebooks" rot={lerp(14, -8, back)} s={lerp(0.5, 1, back)} o={clamp01(back * 3)} /> : null}
    {S.on('reply', 34) ? <TerminalCard x={1130} y={840} s={24} w={730} at="reply" d={34} cmd="" lines={[{t: OUT_AUTHOR, at: 'reply', d: 40, c: C.green}]} /> : null}
    {S.on('small') ? <>
      <div style={{position: 'absolute', left: TX - 6, top: TY - 6, width: 1052, height: 7 * 36 + 44 + 12, borderRadius: 20, border: `4px solid ${C.blue}`, opacity: S.ease('small', 12)}} />
      <div style={{position: 'absolute', left: tg.colX(4) - 8, top: rustGeom(TX, IY, s).lineTop(1) - 2, width: 14.4 * 38 + 16, height: 36 * 3 + 4, borderRadius: 10, border: `4px solid ${C.gold}`, opacity: S.ease('small', 12, 24)}} />
      <Lab x={800} y={TY + 16} s={28} c={C.blue} o={S.ease('small', 12)}>the trait's part</Lab>
      <Lab x={800} y={IY + 60} s={28} c={C.gold} o={S.ease('small', 12, 24)}>your part</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0303 No way back to the default
const JP = {w: 700, h: 720};
const JumpStory: React.FC<{n: number; hot?: number}> = ({n, hot = 0}) => (
  <Sheet w={JP.w} h={JP.h} flat>
    <div style={{position: 'absolute', left: 34, right: 34, top: 22, display: 'flex', justifyContent: 'space-between', borderBottom: `3px solid ${N.ink}`, paddingBottom: 6, fontFamily: SERIF, fontWeight: 900, fontSize: 28}}><span>The Daily Crate</span><span>page {n}</span></div>
    <div style={{position: 'absolute', left: 34, top: 88, width: 632, fontFamily: SERIF, fontWeight: 900, fontSize: 58, lineHeight: 1.12}}>How SocialPost sums itself up</div>
    <div style={{position: 'absolute', left: 34, top: 232, fontFamily: SERIF_I, fontStyle: 'italic', fontWeight: 700, fontSize: 27, color: N.soft}}>the override's own story</div>
    <Cols x={34} y={284} w={632} h={318} n={3} gap={24} lh={15} seed="js" />
    <div style={{position: 'absolute', left: 30, right: 30, bottom: 34, height: 60, borderTop: `3px solid ${N.ink}`, textAlign: 'right', fontFamily: SERIF_I, fontStyle: 'italic', fontWeight: 700, fontSize: 36, lineHeight: '62px', color: N.ink}}><span style={{background: rgba('#ffbf5e', 0.85 * hot), boxShadow: `0 0 0 8px ${rgba('#ffbf5e', 0.85 * hot)}`}}>continued on page 3</span></div>
  </Sheet>
);
export const S0303: React.FC = () => {
  const S = useS();
  const X = 70, Y = 240, RX = 830;
  const t = S.on('call') ? prog(S.f, S.at('call', 4), S.at('call', 58)) : 0;
  const fold = lerp(1.2, -0.55, t);
  const again = S.ease('again', 16);
  const op = S.ease('call', 14);
  return (<>
    <H at="story" color={C.gold}>No way back to the default</H>
    <div style={{position: 'absolute', left: X, top: Y, width: JP.w, height: JP.h, boxShadow: '0 20px 46px rgba(0,0,0,0.5)', opacity: S.ease('story', 10)}}>
      <JumpStory n={3} hot={again} />
      {t < 1 ? <Fx w={JP.w} h={JP.h} effects={t > 0 ? [pageTurn({foldPosition: [fold, fold], foldDirection: 315, foldRadius: 70, backPageOpacity: 0.15, paperColor: '#e2d8c0'})] : []}><JumpStory n={2} hot={S.ease('story', 12, 40)} /></Fx> : null}
    </div>
    <Illus x={X + 4} y={Y + JP.h + 14} o={S.ease('story', 12)} />
    {/* the replaced default, and the override that cannot reach it */}
    <RustCard x={RX} y={240} s={24} w={1010} at="story" d={8} code={OVERRIDE} border={C.teal} hl={[{line: 2, at: 'call', from: 41, to: 57, color: C.gold, out: 'again'}, {line: 2, at: 'again', from: 41, to: 57, color: C.red}, {line: 1, at: 'again', d: 10, from: 4, to: 33, color: C.red}]} />
    <Illus x={RX + 820} y={258} t="for example" o={S.ease('story', 12, 8)} />
    {S.on('call') ? <div style={{position: 'absolute', inset: 0, opacity: op}}>
      <Lab x={RX} y={494} s={26} c={C.dim}>the default you replaced</Lab>
      <RustCard x={RX} y={534} s={24} w={640} at="call" code={DEFAULT_LINE.trim()} style={{opacity: 0.6}} />
      {S.on('syntax') ? <div style={{position: 'absolute', left: RX + 664, top: 548, opacity: S.ease('syntax', 12), fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.red}}>no syntax for it</div> : null}
    </div> : null}
    {/* the call comes straight back to the method it is in */}
    {S.on('again') ? <Svg><path d={`M${rustGeom(RX, 240, 24).colX(57) + 12},${rustGeom(RX, 240, 24).lineY(2)} C${RX + 1000},330 ${RX + 800},290 ${rustGeom(RX, 240, 24).colX(36) + 12},${rustGeom(RX, 240, 24).lineY(1)}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="600" strokeDashoffset={600 * (1 - again)} strokeLinecap="round" />
      <polygon points="0,0 22,-10 20,12" fill={C.red} transform={`translate(${rustGeom(RX, 240, 24).colX(36) + 2},${rustGeom(RX, 240, 24).lineY(1)})`} opacity={again > 0.9 ? 1 : 0} /></Svg> : null}
    {S.on('warn') ? <><CompilerMessage x={RX} y={668} s={22} w={1010} at="warn" stagger={4} text={WARN} />
      <Illus x={RX + 4} y={894} t="output trimmed" o={S.ease('warn', 12, 14)} /></> : null}
  </>);
};
