// Chapters 0–1: 1-1 (the boomerang that doesn't come back), 1-2 (title), 2-1 (three throwers).
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {scale as scaleFx} from '@remotion/effects/scale';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Title, Cap, Note, Tag} from '../pat';
import {Throw, Hand, BoomGlyph, FALSO, Lbl, clamp01, mix} from '../ecc';

// ---------------------------------------------------------------- 1-1 · the boomerang that doesn't come back
/** One "falso card + hand + boomerang heading to the next card" unit; tiled to fill the frame. */
const FalsoUnit: React.FC<{rose: number; p: number}> = ({rose, p}) => (
  <>
    <Src x={150} y={250} w={620} s={30} title="falso.rs" static_ wash lines={FALSO.map((l, i) => i === 1 ? {...l, c: rose > 0.5 ? C.red : undefined} : l)} />
    <Svg>
      <Hand x={1000} y={420} label="falso()" c={C.violet} />
      <Throw hx={1000} hy={420} L={560} h={110} p={p} kind="lost" />
    </Svg>
  </>
);
export const S0001: React.FC = () => {
  const S = useS();
  const pThrow = S.lin('throw', 70);
  const k = S.ease('tile', 40);           // 0..1 zoom-out into the tiling
  const sc = mix(1, 0.34, k);
  const rose = S.lin('rose', 10);
  const pLoop = S.on('tile') ? 0.3 + ((S.f - S.at('tile')) % 60) / 120 : pThrow;
  return (
    <>
      <In at="card" from="fade" x={0} y={0} w={1920} h={1080}>
        <Fx x={0} y={0} w={1920} h={1080} effects={k > 0.01 ? [scaleFx({scale: sc}), tile()] : []}>
          <FalsoUnit rose={rose} p={pLoop} />
        </Fx>
      </In>
      {S.on('rose') ? (
        <div style={{position: 'absolute', left: 560, top: 920, padding: '10px 26px', borderRadius: 12, background: rgba(C.bg, 0.92), border: `2px solid ${C.red}`, opacity: rose}}>
          <T s={32} w={700} c={C.red}>every call hands off to another: nothing comes back</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
export const S0002: React.FC = () => {
  const S = useS();
  const p = S.lin('back', 60);
  const stops = ['why', 'how to show it', 'what’s forbidden', 'traits'];
  return (
    <>
      <Svg>
        <Hand x={420} y={250} c={C.blue} />
        <Throw hx={420} hy={250} L={1080} h={100} p={p} kind="returns" s={1.3} />
      </Svg>
      <In at="title" x={260} y={420} w={1400} from="up">
        <div style={{padding: '30px 44px', borderRadius: 24, background: rgba(C.bg, 0.9), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={104} w={800} lh={1.02} center>Every Call Comes Back</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Termination in Creusot</T>
        </div>
      </In>
      <Svg>
        {stops.map((t, i) => S.on('stops', i * 6) ? (
          <g key={i} opacity={S.lin('stops', 10, i * 6)}>
            <BoomGlyph x={460 + i * 330} y={760} rot={-20} s={0.8} />
            <text x={460 + i * 330} y={815} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>{t}</text>
          </g>
        ) : null)}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- 2-1 · three throwers
export const S0101: React.FC = () => {
  const S = useS();
  const rows = [
    {y: 330, label: 'logic', c: C.violet, at: 'logic'},
    {y: 540, label: 'ghost', c: C.teal, at: 'ghost'},
  ];
  const pOrd = S.lin('ord', 60);
  const pTot = S.lin('tot', 60);
  return (
    <>
      <Title at="three">Three kinds of code</Title>
      <Svg>
        {rows.map(r => S.on(r.at) ? (
          <g key={r.label}>
            <Hand x={220} y={r.y} label={r.label} c={r.c} />
            <Throw hx={220} hy={r.y} L={520} h={70} p={S.lin(r.at, 50)} kind="returns" />
          </g>
        ) : null)}
        {S.on('ord') ? (
          <g>
            <Hand x={1080} y={330} label="ordinary" c={C.blue} />
            <Throw hx={1080} hy={330} L={520} h={70} p={pOrd} kind="if" label={pOrd > 0.3 ? 'if it returns' : undefined} />
          </g>
        ) : null}
        {S.on('tot') ? (
          <g>
            <Hand x={1080} y={600} label="ordinary" c={C.blue} />
            <Throw hx={1080} hy={600} L={520} h={70} p={pTot} kind="returns" label={pTot > 0.3 ? 'it returns, and…' : undefined} />
          </g>
        ) : null}
      </Svg>
      {rows.map(r => S.on(r.at, 20) ? (
        <In key={r.label} at={r.at} d={20} x={780} y={r.y - 22} from="fade"><T s={26} w={700} c={C.green}>must</T></In>
      ) : null)}
      <Tag label="#[check(terminates)]" x={1000} y={690} at="tot" s={22} c={C.teal} />
      <Cap at="ord" d={30} y={800} s={28} c={C.dim}>partial correctness: if it returns, it's right</Cap>
      <Cap at="tot" d={30} y={845} s={28} c={C.green}>total correctness: it returns, and it's right</Cap>
    </>
  );
};
