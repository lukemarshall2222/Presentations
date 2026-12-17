// Scenes for section 13: Outro
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Env, Wall, Wire, At, tx, mn, lerp} from '../motifs';

const PAPER = '#f3efe6', INK = '#16181d', TEAL_INK = '#1f8a7d';

// ---------------------------------------------------------------- F33 Recap
/** S13-1: four recap lines build on the left while four earlier pictures relight on the right; then the end card. */
export const F33: React.FC = () => {
  const S = useS();
  const clear = 1 - S.lin('s6', 14);
  const dimAll = S.lin('s5', 14);
  // each callback: dim, relit on its cue, dimmed again on {s5}
  const lit = (k: string) => lerp(0.3, 1, S.lin(k, 12)) * (1 - 0.7 * dimAll) + 0.0;
  const recap: [string, string, React.ReactNode][] = [
    ['s1', C.blue, <><span style={mn(28, C.violet, 700)}>old</span> and <span style={mn(28, C.violet, 700)}>final</span>: a function that hands out a borrow promises where its final value lands.</>],
    ['s2', C.teal, <>Loops forget borrows too: <span style={mn(28, C.teal, 700)}>after_borrow</span> in an invariant carries the connection.</>],
    ['s3', C.violet, <>Traits carry contracts: impls may promise more, never demand more; generic callers see only the trait's.</>],
    ['s4', C.gold, <>Function values carry contracts: <span style={mn(28, C.teal, 700)}>call_requires</span> for what f accepts, <span style={mn(28, C.teal, 700)}>call_ensures</span> for what comes back.</>],
  ];
  const route = S.ease('12.0s', 20), thread = S.ease('17.7s', 24);
  const traitLit = S.on('25.8s'), slotsLit = S.lin('34.2s', 10);
  const words: [string, string, number][] = [['39.2s', 'raw pointers', 330], ['40.3s', 'shared memory', 560], ['41.0s', 'threads', 810]];
  const fill = S.ease('48.7s', 10);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: clear}}>
        <H color={C.gold}>The Rust you already write, with contracts</H>
        {/* the recap lines */}
        {recap.map(([k, c, body], i) => S.on(k) ? (
          <div key={k} style={{position: 'absolute', left: 100, top: 260 + i * 130, width: 1040, display: 'flex', gap: 22, opacity: S.lin(k, 12), transform: `translateX(${(1 - S.ease(k, 16)) * -30}px)`}}>
            <div style={{flex: '0 0 auto', width: 18, height: 18, marginTop: 12, borderRadius: 4, background: c}} />
            <div style={tx(30, 600, C.text)}>{body}</div>
          </div>
        ) : null)}
        {/* unsafe */}
        <At at="37.8s" x={100} y={800}><div style={mn(40, C.orange, 800)}>unsafe</div></At>
        {words.map(([k, t, x]) => <At key={t} at={k} x={x} y={806}><div style={tx(32, 600, C.text)}>{t}</div></At>)}
        <At at="43.8s" x={100} y={890}><div style={tx(32, 600, C.gold)}>There, the proof must track who owns what.</div></At>

        {/* the callbacks */}
        <At at="0.5s" x={1640} y={210}><Illus x={0} y={0} t="callbacks" /></At>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('0.5s', 14) * lit('12.0s')}}>
          <Env x={1270} y={286} w={130} />
          <div style={{position: 'absolute', left: 1560, top: 256, ...mn(22, C.violet, 700)}}>final(pair)</div>
          {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 1560 + i * 104, top: 292, width: 92, height: 64, boxSizing: 'border-box', borderRadius: 8, border: `3px ${i === 0 && route < 1 ? 'dashed' : 'solid'} ${C.violet}`, background: i === 0 ? rgba(C.gold, 0.18 * route) : undefined}} />)}
          <Svg>
            <Wire d="M1400,328 C1470,328 1500,372 1606,358" p={1} dash c={C.dim} w={3} o={1 - route} />
            <Wire d="M1400,328 C1470,328 1500,372 1606,358" p={route} c={C.gold} w={5} />
          </Svg>
        </div>
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('0.5s', 14) * lit('17.7s')}}>
          <Wall x={1420} y={450} w={380} h={130} at={0} gy={65} gland={1} />
          <Svg><Wire d="M1270,515 L1700,515" p={thread} c={C.gold} w={5} /></Svg>
          <div style={{position: 'absolute', left: 1480, top: 534, ...mn(22, C.teal, 700)}}>after_borrow</div>
        </div>
        <div style={{position: 'absolute', left: 1270, top: 640, width: 540, height: 120, boxSizing: 'border-box', borderRadius: 10, background: PAPER, padding: '12px 18px', opacity: S.lin('0.5s', 14) * lit('25.8s')}}>
          <div style={mn(24, INK, 700)}>trait Compressor</div>
          <div style={{...mn(24, INK, 700), marginTop: 10, padding: '2px 6px', borderRadius: 6, background: traitLit ? rgba(C.gold, 0.55) : undefined}}><span style={{color: TEAL_INK, fontWeight: 800}}>ensures</span> output &lt;= input</div>
        </div>
        <div style={{position: 'absolute', left: 1270, top: 810, width: 540, height: 170, boxSizing: 'border-box', borderRadius: 10, background: PAPER, padding: '12px 18px', opacity: S.lin('0.5s', 14) * lit('34.2s')}}>
          <div style={{...tx(24, 800, '#6b5f45'), letterSpacing: 1, textTransform: 'uppercase'}}>f's contract</div>
          {['call_requires(f, args)', 'call_ensures(f, args, ret)'].map(t => (
            <div key={t} style={{...mn(24, INK, 700), marginTop: 10, padding: '4px 10px', borderRadius: 6, border: `2px solid ${slotsLit > 0 ? C.gold : '#c9c2b2'}`, background: rgba(C.gold, 0.4 * slotsLit)}}>{t}</div>
          ))}
        </div>
      </div>

      {/* the end card: the blank contract card from the title, now filled */}
      {S.on('s6') ? (
        <div style={{position: 'absolute', left: 330, top: 330, width: 1260, height: 330, boxSizing: 'border-box', borderRadius: 22, border: `3px ${fill > 0 ? 'solid' : 'dashed'} ${rgba(C.teal, 0.6 + 0.4 * fill)}`, background: rgba(C.teal, 0.07 * fill), opacity: S.lin('s6', 14, 6)}}>
          <div style={{position: 'absolute', left: 26, top: 16, ...mn(22, C.teal, 700), opacity: fill}}>requires  what callers promise</div>
          <div style={{position: 'absolute', left: 26, bottom: 16, ...mn(22, C.teal, 700), opacity: fill}}>ensures   what it promises back</div>
        </div>
      ) : null}
      {S.on('s6') ? <div style={{position: 'absolute', left: 0, top: 400, width: 1920, textAlign: 'center', ...tx(92, 800), opacity: S.lin('s6', 14, 8), transform: `translateY(${(1 - S.ease('s6', 20, 8)) * 20}px)`}}>The Rust You Already Write</div> : null}
      <At at="47.3s" x={0} y={540} w={1920}><div style={{...tx(38, 600, C.gold), textAlign: 'center'}}>A caller sees only the contract it can name.</div></At>
    </>
  );
};
