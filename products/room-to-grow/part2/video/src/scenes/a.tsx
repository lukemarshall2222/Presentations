// Part 2: cold open, title, the refusal, and bytes underneath.
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, rustGeom, CompilerMessage, msgGeom} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {monoStack} from '../palette';
import {Tray, trayGeom, Brk, Word} from '../tray';
import {V, CODE, E0277, ZD, HOLA} from '../values.mjs';

const mono = monoStack(MONO);

// ------------------------------------------------------------------ S0001 The first letter, please
export const S0001: React.FC = () => {
  const S = useS();
  // a generic prompt (illustration) on the left
  const PX = 130, PY = 520, PW = 600, ps = 54;
  const typed = Math.floor(4 * S.lin('many', 10, 6));
  // the Rust card on the right
  const X = 860, Y = 540, s = 50;
  const g = rustGeom(X, Y, s, 'src/main.rs');
  const code = CODE.index[1];
  const l1 = code.split('\n')[1];
  const ob = l1.indexOf('[0]');
  const fly = S.ease('rust', 20, 4);
  const fromX = PX + 34 + 3 * ps * 0.6, fromY = PY + 30 + ps * 1.25;
  const toX = g.colX(ob), toY = g.lineTop(1) + (s * 1.5 - s * 1.2) / 2;
  const strike = S.ease('rust', 14, 28);
  const q = (k: number) => S.sp('honest', k * 6, {damping: 12});
  const zeroX = g.colX(ob + 1) + s * 0.3, zeroY = g.lineTop(1);
  const Qs = [{t: 'byte?', dx: -260}, {t: 'char?', dx: 0}, {t: 'letter?', dx: 260}];
  const rise = 300;
  return (<>
    <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: 270, borderRadius: 18, background: '#0d0f13', border: `2px solid ${rgba(C.slate, 0.35)}`, opacity: S.ease('many', 10)}}>
      {['> s = "hi"', '> s', "'h'"].map((t, k) => (
        <div key={k} style={{position: 'absolute', left: 34, top: 30 + k * ps * 1.25, fontFamily: mono, fontSize: ps, color: k === 0 ? C.dim : k === 2 ? C.gold : C.text, whiteSpace: 'pre', opacity: k === 2 ? S.ease('many', 6, 18) : 1}}>
          {t}{k === 1 ? <span style={{opacity: S.on('rust', 4) ? 0.25 : 1}}>{'[0]'.slice(0, Math.max(0, typed - 1))}</span> : null}
        </div>
      ))}
    </div>
    <Illus x={PX} y={PY - 50} o={S.ease('many', 10)} />
    <Lab x={PX + PW - 250} y={PY - 48} s={28} c={C.dim} o={S.ease('many', 10)}>another language</Lab>
    <RustCard x={X} y={Y} s={s} at="rust" code={code} title="src/main.rs" />
    {S.on('rust', 4) ? <div style={{position: 'absolute', left: interpolate(fly, [0, 1], [fromX, toX]), top: interpolate(fly, [0, 1], [fromY, toY]) - Math.sin(fly * Math.PI) * 140,
      fontFamily: mono, fontSize: interpolate(fly, [0, 1], [ps, s]), lineHeight: 1.2, color: C.text, whiteSpace: 'pre', opacity: fly < 0.97 ? 1 : 0}}>[0]</div> : null}
    {strike > 0 ? <div style={{position: 'absolute', left: g.colX(0) - 8, top: g.lineY(1) - 3, width: (g.colX(l1.length) - g.colX(0) + 16) * strike, height: 7, borderRadius: 4, background: C.red, boxShadow: `0 0 14px ${rgba(C.red, 0.6)}`}} /> : null}
    {S.on('rust', 30) ? <Lab x={X} y={g.lineTop(2) + 50} s={32} c={C.red} o={S.ease('rust', 10, 34)}>doesn't compile</Lab> : null}
    {S.on('honest') ? <Svg>
      {Qs.map((qq, k) => <line key={k} x1={zeroX} y1={zeroY + 6} x2={zeroX + qq.dx * q(k)} y2={zeroY - (rise - 20) * q(k)} stroke={rgba(C.gold, 0.45)} strokeWidth={3} strokeDasharray="6 7" />)}
    </Svg> : null}
    {S.on('honest') ? Qs.map((qq, k) => (
      <div key={k} style={{position: 'absolute', left: zeroX + qq.dx * q(k) - 110, top: zeroY - rise * q(k) - 130, width: 220, textAlign: 'center', opacity: Math.min(1, q(k) * 2)}}>
        <div style={{fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.gold, lineHeight: 1}}>?</div>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>{qq.t}</div>
      </div>
    )) : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const title = 'Not by Index';
  const n = title.length, cw = 112, gap = 10, ch = 140;
  const W = n * cw + (n - 1) * gap, X = (1920 - W) / 2, Y = 360;
  const g = trayGeom(X, cw, gap);
  const slide = S.lin('title', 46, 14);
  const fall = S.ease('sub', 18, 6);
  const bx = interpolate(slide, [0, 1], [g.cx(0), g.cx(n - 1)]);
  return (<>
    <Tray x={X} y={Y} n={n} cw={cw} ch={ch} gap={gap} at="title" stagger={1.5}
      cells={i => (title[i] === ' ' ? null : <span style={{fontFamily: FONT, fontSize: 92, fontWeight: 800, color: i < 6 ? C.text : C.teal}}>{title[i]}</span>)} />
    {S.on('title', 12) ? <div style={{position: 'absolute', left: bx - 50, top: Y + ch + 26 + fall * 220, width: 100, textAlign: 'center', fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.gold,
      opacity: S.ease('title', 8, 12) * (1 - fall), transform: `rotate(${fall * 40}deg)`}}>[0]</div> : null}
    {S.on('sub') ? <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: FONT, fontSize: 50, fontWeight: 600, color: C.dim, opacity: S.ease('sub', 16), transform: `translateY(${(1 - S.ease('sub', 16)) * 20}px)`}}>
      Strings as bytes, and hash maps by key
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0101 What the compiler says
export const S0101: React.FC = () => {
  const S = useS();
  const X = 170, Y = 330, s = 36;
  const g = msgGeom(X, Y, s);
  const L = E0277.split('\n');
  const caret = L[4].indexOf('^');
  const ob = L[3].indexOf('[0]');
  const wide = S.ease('ranges', 18);
  const lab = S.ease('label', 12);
  // the abstract "more help" lines under the card, collapsing into an ellipsis
  const more = S.ease('more', 10), col = S.ease('more', 16, 22);
  const MY = Y + 2 * 22 + L.length * s * 1.5 + 150;
  return (<>
    <H at="card" color={C.red}>The refusal</H>
    <CompilerMessage text={E0277} x={X} y={Y} s={s} at="card" stagger={4} />
    {lab > 0 ? <div style={{position: 'absolute', left: g.colX(caret + 2) - 8, top: g.lineTop(4) + 2, width: (g.colX(L[4].length) - g.colX(caret + 2) + 16) * lab, height: s * 1.5 - 4, borderRadius: 8, background: rgba(C.gold, 0.16 + 0.08 * wide), boxShadow: wide > 0 ? `0 0 ${24 * wide}px ${rgba(C.gold, 0.35)}` : undefined}} /> : null}
    {wide > 0 ? <>
      <div style={{position: 'absolute', left: g.colX(caret) - 2, top: g.lineTop(4) + 4, width: s * 0.6 + 4, height: s * 1.5 - 8, background: '#101216', opacity: wide}} />
      <Brk x0={interpolate(wide, [0, 1], [g.colX(caret) + 4, g.colX(ob) - 2])} x1={interpolate(wide, [0, 1], [g.colX(caret + 1) - 4, g.colX(ob + 3) + 2])} y={g.lineTop(4) + 12} color={C.gold} w={5} tick={-14} />
      <Lab x={g.colX(ob) - 30} y={g.lineTop(4) + s * 1.5 + 40} s={44} c={C.gold} mono o={wide} wt={700}>a..b</Lab>
      <Svg><line x1={g.colX(ob + 1.5)} y1={g.lineTop(4) + 16} x2={g.colX(ob + 1.5)} y2={g.lineTop(4) + s * 1.5 + 40} stroke={rgba(C.gold, 0.6)} strokeWidth={3} strokeDasharray="5 6" opacity={wide} /></Svg>
    </> : null}
    {S.on('more') ? <>
      {[0, 1, 2].map(k => (
        <div key={k} style={{position: 'absolute', left: X + 60, top: MY + k * 34 * (1 - col), width: [820, 640, 900][k], height: 14 * (1 - col) + 2, borderRadius: 7, background: rgba(C.slate, 0.35), opacity: more * (1 - col)}} />
      ))}
      <div style={{position: 'absolute', left: X + 60, top: MY - 30, fontFamily: mono, fontSize: 56, color: C.dim, opacity: col}}>…</div>
      <Illus x={X + 150} y={MY - 6} t="today's rustc adds more" o={col} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0201 A String is a vector of bytes
export const S0201: React.FC = () => {
  const S = useS();
  const n = 4, cw = 156, gap = 18, ch = 150;
  const W = n * cw + (n - 1) * gap, X = (1920 - W) / 2, Y = 520;
  const g = trayGeom(X, cw, gap);
  const LY = 300;
  const lenP = S.ease('len', 14);
  return (<>
    <H at="word" color={C.gold}>Bytes underneath</H>
    <Tray x={X} y={Y} n={n} cw={cw} ch={ch} gap={gap} at="tray" idx idxAt="tray" idxS={24}
      cells={i => {
        const land = S.f - S.at('drop', i * 9) - 14;
        return land >= 0 ? <span style={{fontSize: 52, opacity: interpolate(land, [0, 6], [0, 1], CL)}}>{V.hola.bytes[i]}</span> : null;
      }} />
    {[...HOLA].map((c, i) => {
      const p = S.ease('drop', 14, i * 9);
      const land = S.f - S.at('drop', i * 9) - 14;
      const gone = interpolate(land, [0, 6], [0, 1], CL);
      if (!S.on('word')) return null;
      return <div key={i} style={{position: 'absolute', left: g.cx(i) - 60, width: 120, top: interpolate(p, [0, 1], [LY, Y + ch / 2 - 48]), textAlign: 'center',
        fontFamily: mono, fontSize: interpolate(p, [0, 1], [110, 70]), fontWeight: 700, color: C.gold, opacity: S.ease('word', 12, i * 2) * (1 - gone)}}>{c}</div>;
    })}
    {S.on('drop', 40) ? [...HOLA].map((c, i) => <Lab key={i} x={g.cx(i) - 60} y={Y - 64} w={120} center s={40} mono c={rgba(C.gold, 0.55)} o={S.ease('drop', 12, 40 + i * 2)}>{c}</Lab>) : null}
    {lenP > 0 ? <>
      <div style={{position: 'absolute', left: g.right(n - 1) + 30, top: Y - 24, width: 6, height: (ch + 48) * lenP, borderRadius: 3, background: C.teal}} />
      <Lab x={g.right(n - 1) + 54} y={Y + ch / 2 - 30} s={48} c={C.teal} mono o={lenP}>len 4</Lab>
    </> : null}
    <RustCard x={560} y={820} s={30} at="tray" code={CODE.hola[1]} />
  </>);
};

// ------------------------------------------------------------------ S0202 Twelve letters, how many bytes? (pause)
export const S0202: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const letters = V.zd.chars;
  // the word at the top, and later the same letters over their two-cell brackets
  const n = 24, cw = 62, gap = 8, ch = 72;
  const W = n * cw + (n - 1) * gap, X = (1920 - W) / 2, Y = 600;
  const g = trayGeom(X, cw, gap);
  const ws = 96, wW = letters.length * ws * 0.6, wX = (1920 - wW) / 2, wY = 300;
  const mv = S.ease('pairs', 26);
  const ze = S.ease('ze', 14) * (1 - S.ease('q', 12));
  return (<>
    <H at="word" color={C.gold}>Twelve letters, how many bytes?</H>
    <div style={{opacity: dim}}>
      {letters.map((c, i) => {
        const x0 = wX + i * ws * 0.6, x1 = (g.left(2 * i) + g.right(2 * i + 1)) / 2 - 0.3 * 60;
        const big = i === 0 ? 1 + 0.5 * ze : 1;
        return <div key={i} style={{position: 'absolute', left: interpolate(mv, [0, 1], [x0, x1]), top: interpolate(mv, [0, 1], [wY, Y - 150]), fontFamily: mono, fontSize: interpolate(mv, [0, 1], [ws, 60]), fontWeight: 700, color: C.gold,
          opacity: S.ease('word', 10, i * 1.5), transform: `scale(${big})`, transformOrigin: '50% 80%'}}>{c}</div>;
      })}
      {ze > 0 ? <>
        <div style={{position: 'absolute', left: wX - 210, top: wY - 10, fontFamily: mono, fontSize: 140, fontWeight: 700, color: rgba(C.dim, 0.5), opacity: ze}}>3</div>
        <Lab x={wX - 240} y={wY + 170} s={26} c={C.dim} o={ze}>digit three</Lab>
        <Lab x={wX - 10} y={wY + 170} s={26} c={C.gold} o={ze}>Cyrillic capital Ze</Lab>
      </> : null}
      {S.on('word') && !S.on('pairs') ? <RustCard x={480} y={640} s={34} at="word" d={8} code={CODE.zd[1]} out="q" /> : null}
    </div>
    <Question at="q"><span style={{fontFamily: mono, color: C.gold}}>"{ZD}"</span> has twelve letters. What does <span style={{fontFamily: mono, color: C.blue}}>.len()</span> say?</Question>
    <Ring x={1700} y={850} />
    {after > 0 ? <>
      <Tray x={X} y={Y} n={n} cw={cw} ch={ch} gap={gap} at="pairs" stagger={0.7} cells={i => <span style={{fontSize: 22}}>{V.zd.bytes[i]}</span>} />
      {letters.map((_, i) => (
        <React.Fragment key={i}>
          <Brk x0={g.left(2 * i) + 3} x1={g.right(2 * i + 1) - 3} y={Y - 30} p={S.ease('pairs', 12, 18 + i * 1.5)} color={C.teal} w={4} tick={14} />
          <Lab x={g.left(2 * i)} y={Y + ch + 22} s={22} mono c={C.teal} o={S.ease('pairs', 10, 30 + i * 1.5)}>{V.zd.starts[i]}</Lab>
        </React.Fragment>
      ))}
      <Lab x={X} y={Y + ch + 60} s={24} c={C.dim} o={S.ease('pairs', 10, 50)}>each letter starts at</Lab>
      <div style={{position: 'absolute', left: 1460, top: 250, opacity: after}}>
        <div style={{fontFamily: mono, fontSize: 34, color: C.blue}}>.len()</div>
        <div style={{fontFamily: mono, fontSize: 120, fontWeight: 700, color: C.gold, lineHeight: 1}}>{V.zd.len}</div>
      </div>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0203 What would s[0] be?
export const S0203: React.FC = () => {
  const S = useS();
  const zoom = S.ease('zoom', 30) * (1 - S.ease('hi', 24));
  const ZX = 430, ZY = 330;          // З's box
  const cw = 170, ch = 120, gap = 14, TY = 700;
  const g = trayGeom(ZX + 200 - (2 * cw + gap) / 2, cw, gap);
  const px = S.lin('px', 34);
  const swap = S.ease('px', 12, 30);
  const drop = S.ease('px', 16, 46);
  // "hi"
  const HX = 1240, hg = trayGeom(HX, 150, 14);
  const hp = S.on('hi', 14);
  const hd = S.ease('hi', 14, 22);
  return (<>
    <H at="zoom" color={C.gold}>What would hello[0] be?</H>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.16 * zoom})`, transformOrigin: `${ZX + 200}px ${ZY + 200}px`}}>
      <Tray x={g.left(0)} y={TY} n={2} cw={cw} ch={ch} gap={gap} at="zoom" idx idxS={24}
        cells={i => drop >= 1 ? <span style={{fontSize: 56}}>{V.zd.bytes[i]}</span> : null} />
      <Brk x0={g.left(0) + 4} x1={g.right(1) - 4} y={TY - 34} p={S.ease('zoom', 14)} color={C.teal} w={5} />
      <Fx x={ZX} y={ZY} w={400} h={330} effects={px > 0 ? [radialProgressivePixelate({center: [0.5, 0.5], width: 1.6, height: 1.6, start: px, startBlockSize: 1 + 70 * px, endBlockSize: 1})] : []}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 300, fontWeight: 700, color: C.gold, opacity: 1 - swap}}>{V.zd.chars[0]}</div>
      </Fx>
      {swap > 0 ? [0, 1].map(i => (
        <div key={i} style={{position: 'absolute', left: interpolate(drop, [0, 1], [ZX + 30 + i * 180, g.left(i)]), top: interpolate(drop, [0, 1], [ZY + 90, TY]), width: drop >= 1 ? 0 : interpolate(drop, [0, 1], [160, cw]), height: interpolate(drop, [0, 1], [150, ch]),
          borderRadius: 10, background: rgba(C.gold, 0.22), border: `3px solid ${C.gold}`, display: drop >= 1 ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 56, fontWeight: 700, color: C.gold, opacity: swap}}>{V.zd.bytes[i]}</div>
      )) : null}
      <Lab x={g.left(0)} y={TY + ch + 70} s={30} c={C.dim} o={S.ease('px', 10, 60)}>208 on its own isn't a letter</Lab>
    </div>
    {S.on('hi') ? <>
      <Tray x={HX} y={TY} n={2} cw={150} ch={ch} gap={14} at="hi" idx idxS={24} lit={i => (i === 0 && hp ? C.gold : undefined)}
        cells={i => (i === 0 && hp ? <span style={{fontSize: 52}}>{V.hi0}</span> : null)} />
      {['h', 'i'].map((c, i) => (
        <div key={i} style={{position: 'absolute', left: hg.cx(i) - 60, width: 120, top: 440, textAlign: 'center', fontFamily: mono, fontSize: 160, fontWeight: 700, color: C.gold,
          opacity: S.ease('hi', 10) * (i === 0 ? (hp ? 0 : 1) : 0.55)}}>{c}</div>
      ))}
      {hp ? <div style={{position: 'absolute', left: hg.left(0), top: 470, width: 150, height: 150, borderRadius: 10, background: rgba(C.gold, 0.22), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 56, fontWeight: 700, color: C.gold, opacity: 1 - hd, transform: `translateY(${hd * 230}px)`}}>{V.hi0}</div> : null}
      <Lab x={HX} y={TY + ch + 70} s={30} c={C.dim} o={S.ease('hi', 10, 30)}>104, not h</Lab>
    </> : null}
    {S.on('refuse') ? <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', opacity: S.ease('refuse', 14)}}>
      <span style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.red, borderTop: `3px solid ${rgba(C.red, 0.6)}`, padding: '8px 40px'}}>refused at compile time</span>
    </div> : null}
  </>);
};
