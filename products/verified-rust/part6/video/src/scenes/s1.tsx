// Scenes for section 1: What to carry in
import React from 'react';
import {C, M, In, H, Svg, rgba, useS} from '../kit';
import {Contract, ModeChip, Padlock} from '../verus';
import {Illus} from '../fx';
import {Tx, CellBox, mono, txt, lerp, ip} from '../motifs';

const Tile: React.FC<{x: number; y: number; at: string; n: string; t: string; live: boolean; children?: React.ReactNode}> = ({x, y, at, n, t, live, children}) => (
  <In at={at} x={x} y={y} w={850} h={370} from="pop">
    <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `2px solid ${live ? rgba(C.blue, 0.7) : C.line}`, background: rgba(C.panel, 0.7)}} />
    <div style={{position: 'absolute', left: 22, top: 14, ...txt(26, 800, live ? C.text : C.dim)}}><span style={{...mono(24, C.blue, 700), marginRight: 12}}>{n}</span>{t}</div>
    {children}
  </In>
);

/** A small person: head and body, with a label on the body. */
const Person: React.FC<{x: number; y: number; c?: string; label: string; o?: number}> = ({x, y, c = C.blue, label, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 70, height: 110, opacity: o}}>
    <div style={{position: 'absolute', left: 20, top: 0, width: 30, height: 30, borderRadius: 15, background: c}} />
    <div style={{position: 'absolute', left: 4, top: 34, width: 62, height: 70, borderRadius: '24px 24px 8px 8px', background: rgba(c, 0.3), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(label.length > 2 ? 22 : 26, C.text, 700)}}>{label}</div>
  </div>
);

/** Animation S1-1: four tiles, each moving only while it is spoken: the contract card, the mode chips, a
    move and the posted-balance board with one chained pen, and a padlock on a window. */
export const F04: React.FC = () => {
  const S = useS();
  const t1 = S.on('s1') && !S.on('s2'), t2 = S.on('s2') && !S.on('s3'), t3 = S.on('s3') && !S.on('s4'), t4 = S.on('s4');
  const silh = S.lin('11.5s', 14);
  const ghost = S.on('20.9s');
  const mv = S.ease('27.2s', 18);
  const dead = S.lin('29.5s', 10);
  const many = S.ease('31.5s', 16);
  const mut = S.ease('33.5s', 18);
  const lock = S.sp('44.4s', 0, {damping: 10, stiffness: 200});
  return (
    <>
      <H color={C.blue}>What to carry in</H>
      {/* 1. the contract */}
      <Tile x={100} y={250} at="s1" n="1" t="a contract" live={t1}>
        <div style={{position: 'absolute', left: 500, top: 70, width: 300, padding: '14px 18px', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, opacity: 1 - 0.85 * silh, filter: silh ? `brightness(${1 - 0.7 * silh})` : undefined}}>
          <div style={mono(24, C.dim, 500)}>{'{\n    1 + 1\n}'}</div>
          <div style={{...txt(24, 600, C.dim), marginTop: 8}}>the body</div>
        </div>
        <div style={{position: 'absolute', left: 30, top: 70}}>
          <Contract x={0} y={0} w={560} s={24} sig="fn expensive_computation() -> (res: u64)" ens={[{t: 'res == result_of_computation()'}]} topLabel="callers promise" botLabel="the function promises" litTop="3.9s" litBot="6.7s" />
        </div>
      </Tile>
      {/* 2. three modes */}
      <Tile x={970} y={250} at="s2" n="2" t="three modes" live={t2}>
        {([['s', "says what's true", '14.0s'], ['p', 'says why', '15.6s'], ['e', 'does the work', '17.0s']] as const).map(([m, t, at], i) => (
          <In key={m} at={at} x={40} y={80 + i * 74}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <span style={{width: 130, display: 'inline-block'}}><span style={{display: 'inline-block', borderRadius: 999, outline: ghost && m !== 'e' ? `3px dashed ${m === 's' ? C.violet : C.teal}` : 'none', outlineOffset: 5}}><ModeChip m={m} s={28} /></span></span>
              <span style={txt(28, 600, C.text)}>{t}</span>
            </div>
          </In>
        ))}
        <In at="20.9s" x={40} y={310}><Tx x={0} y={0} s={26} c={C.dim} width={760}>spec and proof are <b style={{color: C.text}}>ghost</b>: checked, then erased</Tx></In>
      </Tile>
      {/* 3. ownership */}
      <Tile x={100} y={640} at="s3" n="3" t="Rust's ownership rules" live={t3}>
        <Tx x={40} y={90} s={30} mn w={700} c={dead ? lerp(0, 1, dead) > 0.5 ? C.dim : C.text : C.text} style={{textDecoration: dead > 0.5 ? 'line-through' : 'none', textDecorationColor: M.bad}}>a</Tx>
        <Tx x={40} y={210} s={30} mn w={700}>b</Tx>
        {S.on('s3') ? <div style={{position: 'absolute', left: 110, top: lerp(86, 206, mv), ...mono(28, C.text, 700), padding: '2px 16px', borderRadius: 10, background: rgba(C.blue, 0.2), border: `2px solid ${C.blue}`}}>v</div> : null}
        {S.on('27.2s') ? <Tx x={40} y={300} s={24} c={C.dim} o={S.lin('27.2s', 10)}>let b = a;</Tx> : null}
        {/* the posted-balance board and its one chained pen */}
        <div style={{position: 'absolute', left: 330, top: 70, width: 300, height: 110, borderRadius: 10, background: '#20252e', border: `3px solid ${C.slate}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: S.on('30.8s') ? S.lin('30.8s', 10) : 0}}>
          <div style={txt(24, 600, C.dim)}>balance</div>
          <div style={mono(32, mut > 0.5 ? C.amber : C.text, 700)}>{mut > 0.5 ? 'posting…' : '120.00'}</div>
        </div>
        {S.on('30.8s') ? (
          <Svg style={{left: 0, top: 0}}>
            <path d={`M650,125 Q${lerp(700, 680, mut)},${lerp(170, 200, mut)} ${lerp(720, 560, mut)},${lerp(140, 210, mut)}`} stroke={C.slate} strokeWidth={3} strokeDasharray="6 5" fill="none" />
            <g transform={`translate(${lerp(720, 560, mut)},${lerp(140, 210, mut)}) rotate(-40)`}><rect x={0} y={-6} width={70} height={12} rx={4} fill={C.gold} /><path d="M70,-6 L86,0 L70,6 Z" fill="#ddd" /></g>
          </Svg>
        ) : null}
        {[0, 1, 2].map(i => <Person key={i} x={lerp(350 + i * 90, 340 + i * 110, mut) + (mut > 0 ? -40 * mut : 0)} y={lerp(260, 200, many) + 40 * mut} label="&" o={many * (1 - 0.6 * mut)} />)}
        <Person x={540} y={220} c={C.amber} label="&mut" o={mut} />
        <Illus x={680} y={320} at="30.8s" />
      </Tile>
      {/* 4. a shared reference is its value */}
      <Tile x={970} y={640} at="s4" n="4" t="a shared reference is just the value" live={t4}>
        <div style={{position: 'absolute', left: 60, top: 80, width: 260, height: 220, borderRadius: 16, background: '#3a404c', border: `3px solid ${C.slate}`}}>
          <div style={{position: 'absolute', left: 50, top: 40, width: 160, height: 140, borderRadius: 10, background: rgba(C.blue, 0.12), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(56, C.text, 700)}}>5</div>
          <div style={{position: 'absolute', left: 30, top: -4, ...mono(26, C.blue, 700), background: '#3a404c', padding: '0 8px'}}>&amp;x</div>
        </div>
        {S.on('44.4s') ? <div style={{position: 'absolute', left: 235, top: lerp(40, 190, lock), transform: `scale(${0.8 + 0.2 * lock})`}}><Padlock x={0} y={0} s={64} c={C.gold} open={1 - lock} /></div> : null}
        <Tx x={370} y={110} s={28} w={600} width={440}>While the borrow lasts, the value <b style={{color: C.gold}}>can't change</b>.</Tx>
        <Illus x={370} y={260} at="s4" />
      </Tile>
    </>
  );
};
