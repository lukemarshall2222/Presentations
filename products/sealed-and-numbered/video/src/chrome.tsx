import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FONT, MONO, rgba, CL} from './kit';
import {rnd} from './kit';

// the night sea: long, low swell lines, seeded so every frame draws the same water; nothing here moves
const SWELL = Array.from({length: 34}, (_, i) => {
  const y = 20 + i * 32 + rnd('sy' + i) * 12, a = 3 + rnd('sa' + i) * 6, k = 0.004 + rnd('sk' + i) * 0.004, ph = rnd('sp' + i) * 6;
  const x0 = -40 + rnd('sx' + i) * 600, x1 = x0 + 700 + rnd('sl' + i) * 1100;
  let d = `M ${x0.toFixed(0)} ${y.toFixed(1)}`;
  for (let x = x0; x <= x1; x += 40) d += ` L ${x.toFixed(0)} ${(y + Math.sin(x * k + ph) * a).toFixed(1)}`;
  return <path key={i} d={d} fill="none" stroke={i % 4 ? '#1b3047' : '#24405c'} strokeWidth={1.5 + rnd('sw' + i) * 2} strokeLinecap="round" opacity={0.55} />;
});

/** Backdrop: the night sea with its swell, a cold moon glow at the top right, a vignette. Static. */
export const Background: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, #0c1826 0%, ${C.bg} 45%, #0a1520 100%)`}}>
    <style>{'*{font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0;}'}</style>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{SWELL}</svg>
    <AbsoluteFill style={{background: `radial-gradient(900px 640px at 82% 8%, ${rgba('#cfe3ff', 0.07)}, transparent 70%), radial-gradient(1000px 700px at 20% 95%, ${rgba(C.teal, 0.07)}, transparent 70%)`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
  </AbsoluteFill>
);

type Chapter = {name: string; from: number; to: number};

/** Chapter pill (top left) and segmented progress bar (bottom): one segment per chapter. */
export const Chrome: React.FC<{chapters: Chapter[]; total: number; hidePill?: boolean}> = ({chapters, total, hidePill}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ci = Math.max(0, chapters.findIndex(c => f >= c.from && f < c.to));
  const ch = chapters[ci];
  const s = spring({frame: f - ch.from - (ci > 0 ? 30 : 0), fps, config: {damping: 16, stiffness: 120}});
  const W = 1920 - 200, gap = 8;
  let x = 100;
  return (
    <AbsoluteFill>
      {!hidePill && ci > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 50, display: 'flex', alignItems: 'center', gap: 14, opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * -30}px)`, fontFamily: FONT}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.bg, background: C.brass, borderRadius: 999, padding: '5px 14px'}}>{String(ci).padStart(2, '0')}</div>
          <div style={{fontSize: 26, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>{ch.name}</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 1040, width: 1920, height: 12}}>
        {chapters.map((c, i) => {
          const w = ((c.to - c.from) / total) * (W - gap * (chapters.length - 1));
          const p = interpolate(f, [c.from, c.to], [0, 1], CL);
          const el = (
            <div key={i} style={{position: 'absolute', left: x, top: 0, width: w, height: i === ci ? 12 : 8, marginTop: i === ci ? 0 : 2, borderRadius: 6, background: rgba('#ffffff', 0.12), overflow: 'hidden'}}>
              <div style={{width: `${p * 100}%`, height: '100%', background: i === ci ? C.brass : rgba(C.brass, 0.55), borderRadius: 6}} />
            </div>
          );
          x += w + gap;
          return el;
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Chapter bumper: big number and name, wiped in and out. */
export const Bumper: React.FC<{n: number; name: string; dur: number}> = ({n, name, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 14, stiffness: 150, mass: 0.6}});
  const out = interpolate(f, [dur - 9, dur - 1], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
  const bar = interpolate(f, [4, 22], [0, 1], {...CL, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: FONT, opacity: 1 - out, transform: `translateX(${-out * 80}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 44, transform: `translateX(${(1 - s) * 90}px)`, opacity: Math.min(1, s * 1.5)}}>
        <div style={{fontFamily: MONO, fontSize: 190, fontWeight: 700, color: C.brass, lineHeight: 1}}>{String(n).padStart(2, '0')}</div>
        <div>
          <div style={{fontSize: 92, fontWeight: 800, color: C.text, lineHeight: 1.05}}>{name}</div>
          <div style={{height: 8, borderRadius: 4, background: C.brass, marginTop: 18, width: `${bar * 100}%`}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Optional burned-in captions: a short rolling line, current word lit. Off by default (an .srt is written instead). */
export const Captions: React.FC<{words: {w: string; s: number; e: number}[]; lead: number}> = ({words, lead}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps - lead;
  const chunks: {w: string; s: number; e: number}[][] = [];
  let cur: {w: string; s: number; e: number}[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length >= 9 || /[.?!]$/.test(w.w) || (cur.length >= 5 && /[,;:]$/.test(w.w))) { chunks.push(cur); cur = []; }
  }
  if (cur.length) chunks.push(cur);
  const ch = chunks.find((c, i) => t >= c[0].s - 0.05 && t < (chunks[i + 1] ? chunks[i + 1][0].s - 0.05 : c[c.length - 1].e + 0.4));
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 962, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700}}>
      <span style={{background: 'rgba(5,8,18,0.78)', padding: '8px 22px', borderRadius: 12}}>
        {ch.map((w, i) => <span key={i} style={{color: t >= w.s ? C.text : rgba('#ffffff', 0.45)}}>{w.w}{i < ch.length - 1 ? ' ' : ''}</span>)}
      </span>
    </div>
  );
};
