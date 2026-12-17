// Chapters 0–1: cold open, title, match.
import React from 'react';
import {glow} from '@remotion/effects/glow';
import {C, FONT, MONO, H, In, Chip, rgba, useS, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Track, trackGeom, Rolling, Coin, Fx, Illus, Lab, lerp, rollPos} from '../track';
import {COIN_ENUM, VALUE_IN_CENTS, PENNY_BLOCK} from '../code';
import {DIME_CENTS, COIN_CENTS, COIN_LINES} from '../values';

const COINS = ['Coin::Penny', 'Coin::Nickel', 'Coin::Dime', 'Coin::Quarter'];

// ---------------------------------------------------------------- S0001 coins down a track
export const S0001: React.FC = () => {
  const S = useS();
  // an illustration of the machine: four holes of rising size; a coin too big for the first
  const g = trackGeom(150, 470, 1620, [{w: 62}, {w: 92}, {w: 122}, {w: 152}], 70);
  return (
    <>
      <H at="track">Coins down a track</H>
      <Track g={g} at="track" noLabels holes={[{label: ''}, {label: ''}, {label: ''}, {label: ''}]} />
      <Rolling g={g} at="coin" dur={52} hole={1} r={40} face="¢" s={30} spin />
      <In at="track" d={10} x={1600} y={280}><Illus /></In>
      <In at="match" x={150} y={680} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <Chip color={C.violet} size={34} mono>match</Chip>
          <span style={{fontFamily: FONT, fontSize: 32, color: C.text}}>a value slides past patterns, in order, and drops into the <b style={{color: C.gold}}>first that fits</b></span>
        </div>
      </In>
      <RustCard x={410} y={800} s={32} at="recap" code={'// exactly one of its variants\nenum Option<T> { None, Some(T) }'} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 title on the rail
export const S0002: React.FC = () => {
  const S = useS();
  const g = trackGeom(150, 640, 1620, [], 0);
  const words = ['Every', 'Case', 'Covered'];
  const xs = [330, 770, 1170];
  return (
    <>
      <Track g={g} at={0} holes={[]} />
      {words.map((w, i) => {
        const p = S.sp('title', 4 + i * 7, {damping: 13, stiffness: 160});
        if (!S.on('title', 4 + i * 7)) return null;
        const y = lerp(260, 640 - 150, p);
        return <div key={w} style={{position: 'absolute', left: xs[i], top: y, fontFamily: FONT, fontWeight: 800, fontSize: 132, color: C.text, opacity: Math.min(1, p * 2)}}>{w}</div>;
      })}
      <In at="title" d={30} x={0} y={700} w={1920}>
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 44, color: C.dim}}>
          <span style={{color: R.kw}}>match</span>, <span style={{color: R.kw}}>if let</span> and <span style={{color: R.kw}}>let…else</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 arms, patterns, code
export const S0101: React.FC = () => {
  const S = useS();
  const g = trackGeom(110, 800, 1700, COINS.map(() => ({w: 110})), 50);
  return (
    <>
      <H at="code">Arms, patterns, code</H>
      <RustCard x={90} y={250} s={26} at="code" code={COIN_ENUM} />
      <RustCard x={480} y={250} s={28} at="match" type="match" typeDur={45} code={VALUE_IN_CENTS}
        hl={[2, 3, 4, 5].map((line, k) => ({line, at: 'arms', d: k * 8, color: C.teal}))} />
      {/* if needs a bool; match takes any type */}
      <In at="any" x={1290} y={270} from="right">
        <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
          {[['if', 'bool', C.dim], ['match', 'Coin', C.teal]].map(([k, t, c], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: i === 1 ? S.ease('any', 12, 18) : 1}}>
              <span style={{fontFamily: MONO, fontSize: 36, color: R.kw, width: 120}}>{k}</span>
              <span style={{fontFamily: MONO, fontSize: 32, color: c as string, border: `3px dashed ${rgba(c as string, 0.7)}`, borderRadius: 12, padding: '6px 18px'}}>{t}</span>
              <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>{i === 0 ? 'condition: a bool only' : 'any type'}</span>
            </div>
          ))}
        </div>
      </In>
      <Track g={g} at="arms" s={26} holes={COINS.map((c, i) => ({label: c, val: String(COIN_CENTS[i]), at: 'arms', d: i * 8}))} />
      <In at="arms" d={34} x={110} y={1000 - 58}><Lab x={0} y={0} s={24} c={C.dim}>each arm: a pattern, then the code to run</Lab></In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 first fit wins
export const S0102: React.FC = () => {
  const S = useS();
  const g = trackGeom(110, 690, 1700, COINS.map(() => ({w: 110})), 50);
  const dime = g.holes[2];
  const gl = S.ease('first', 14);
  const rise = S.ease('value', 24);
  const ax = dime.cx - 150, ay = g.yAt(dime.cx) + 96;
  return (
    <>
      <H at="roll">First fit wins</H>
      <RustCard x={90} y={250} s={22} at="roll" code={VALUE_IN_CENTS} hl={[{line: 4, at: 'first', color: C.gold}]} />
      <Track g={g} at="roll" s={26} holes={COINS.map((c, i) => ({label: c, val: i === 2 ? undefined : String(COIN_CENTS[i]), lit: i === 2 ? 'first' : undefined}))} />
      <Rolling g={g} at="roll" d={6} dur={58} hole={2} face="Dime" s={16} r={38} />
      {/* the matching arm, lit */}
      {S.on('first') ? (
        <Fx x={ax - 40} y={ay - 40} w={380} h={150} effects={[glow({radius: 26, intensity: 1.4 * gl, threshold: 0.1, color: C.gold})]}>
          <div style={{position: 'absolute', left: 40, top: 40, width: 300, height: 70, borderRadius: 14, background: R.code, border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, opacity: gl}}>
            <span style={{color: R.type}}>Coin::Dime</span><span style={{color: R.punct}}>&nbsp;=&gt;&nbsp;</span><span style={{color: R.val}}>{DIME_CENTS}</span>
          </div>
        </Fx>
      ) : null}
      {/* its value rises to become the answer */}
      {S.on('value') ? (
        <div style={{position: 'absolute', left: lerp(ax + 250, 1628, rise), top: lerp(ay + 18, 258, rise), fontFamily: MONO, fontSize: 44, fontWeight: 700, color: R.val}}>{DIME_CENTS}</div>
      ) : null}
      <In at="value" d={20} x={960} y={250} from="right">
        <div style={{fontFamily: MONO, fontSize: 36, color: C.text, background: R.code, border: `2px solid ${rgba(C.green, 0.5)}`, borderRadius: 14, padding: '14px 24px'}}>
          <span style={{color: R.fn}}>value_in_cents</span>(<span style={{color: R.type}}>Coin::Dime</span>) <span style={{color: C.dim}}>=</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 more than one line
export const S0103: React.FC = () => {
  const S = useS();
  const g = trackGeom(110, 420, 1700, COINS.map(() => ({w: 110})), 50);
  const penny = g.holes[0];
  const bx = 120, by = 560, s = 32;
  const geo = rustGeom(bx, by, s);
  const out = S.ease('returns', 26);
  return (
    <>
      <H at="block">More than one line</H>
      <Track g={g} at={0} s={26} holes={COINS.map((c, i) => ({label: c, val: i === 0 ? undefined : String(COIN_CENTS[i]), lit: i === 0 ? 'block' : undefined}))} />
      {/* the penny arm opens downward into a block */}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on('block') ? <path d={`M${penny.cx - 40},${g.yAt(penny.cx) + 78} L${bx + 40},${by} M${penny.cx + 40},${g.yAt(penny.cx) + 78} L${bx + 400},${by}`} stroke={rgba(C.gold, 0.35)} strokeWidth={3} fill="none" opacity={S.ease('block', 14)} /> : null}
      </svg>
      <RustCard x={bx} y={by} s={s} at="block" code={PENNY_BLOCK} hl={[{line: 1, at: 'prints', color: C.blue}, {line: 2, at: 'returns', color: C.gold}]} />
      <TerminalCard x={1000} y={600} w={720} at="prints" cmd="" title="Output" lines={[{t: COIN_LINES[0], at: 'prints', d: 8}]} />
      {/* the block's last line slides out of the bottom of the hole */}
      {S.on('returns') ? (
        <div style={{position: 'absolute', left: lerp(geo.colX(4), geo.colX(4) + 40, out), top: lerp(geo.lineTop(2), by + 260, out), fontFamily: MONO, fontSize: 52, fontWeight: 700, color: R.val}}>1</div>
      ) : null}
      <In at="returns" d={16} x={bx + 460} y={by + 230}><Lab x={0} y={0} s={26} c={C.dim}>the block's last expression is its value</Lab></In>
    </>
  );
};
