// Chapter 4: arrays.
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, lerp, clamp01, TC, Strip} from '../motifs';

// ---------------------------------------------------------------- S0401 Indexed by anything quick
const LEX = '(512-487)*2;';
const TOKS: [string, number, number][] = [['lparen', 0, 0], ['number', 1, 3], ['minus', 4, 4], ['number', 5, 7], ['rparen', 8, 8], ['times', 9, 9], ['number', 10, 10], ['semi', 11, 11]];
export const S0401: React.FC = () => {
  const S = useS();
  const per = 16;
  const k = S.on('lexer') ? Math.min(TOKS.length, Math.floor((S.f - S.at('lexer', 20)) / per) + 1) : 0;
  const arrays: [string, string[], string][] = [
    ['array [1996..2000] of real', ['1996', '1997', '1998', '1999', '2000'], TC.real],
    ['array [Mon..Fri] of integer', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], TC.int],
    ['array [char] of token', ["'+'", "'-'", "'*'", "'('", '…'], C.violet],
  ];
  const cw = 62;
  return (
    <>
      <H color={C.blue}>Indexed by anything quick</H>
      {arrays.map(([t, idx, c], i) => (
        <In key={t} at="three" d={i * 10} x={160 + i * 560} y={250} w={540}>
          <T s={22} w={700} mono c={C.text}>{t}</T>
          <div style={{display: 'flex', gap: 4, marginTop: 10}}>
            {idx.map(x => <div key={x} style={{width: 92, height: 54, borderRadius: 8, border: `2.5px solid ${c}`, background: rgba(c, 0.14), position: 'relative'}}><span style={{position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 18, color: C.dim}}>{x}</span></div>)}
          </div>
        </In>
      ))}
      <In at="lexer" x={0} y={0} w={1920} h={1080} from="fade">
        <T s={24} w={800} c={C.dim} style={{position: 'absolute', left: 160, top: 470, letterSpacing: 2, textTransform: 'uppercase'}}>a lexical analyzer reads</T>
        <div style={{position: 'absolute', left: 160, top: 510, display: 'flex', gap: 6}}>
          {LEX.split('').map((ch, i) => {
            const used = TOKS.slice(0, k).some(t => i >= t[1] && i <= t[2]);
            const digit = /[0-9]/.test(ch);
            return <div key={i} style={{width: cw, height: 70, borderRadius: 10, border: `2.5px solid ${digit ? TC.int : TC.char}`, background: rgba(digit ? TC.int : TC.char, used ? 0.04 : 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: used ? C.dim : C.text}}>{ch}</div>;
          })}
        </div>
        <div style={{position: 'absolute', left: 1080, top: 500, padding: '14px 20px', borderRadius: 14, border: `3px solid ${C.violet}`, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.violet}}>tok[ch]</div>
        <div style={{position: 'absolute', left: 160, top: 640, display: 'flex', gap: 12, flexWrap: 'wrap', width: 1600}}>
          {TOKS.slice(0, k).map(([t], i) => <div key={i} style={{padding: '8px 16px', borderRadius: 999, background: rgba(t === 'number' ? TC.int : C.violet, 0.2), border: `2.5px solid ${t === 'number' ? TC.int : C.violet}`, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text, transform: `scale(${Math.min(1, S.sp('lexer', 20 + i * per))})`}}>{t}</div>)}
        </div>
        <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: 160, top: 740}}>operator characters go straight through tok[ch]; digits gather into numbers</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Should the bounds be part of the type?
export const S0402: React.FC = () => {
  const S = useS();
  const ten = S.ease('socket', 24, 20);
  const big = S.on('reject') ? Math.sin(Math.PI * Math.min(1, S.lin('reject', 30))) : 0;
  const adj = S.ease('adjust', 30);
  const sockW = lerp(10 * 34 + 20, 1500, adj);
  const bigIn = S.ease('adjust', 30, 30);
  return (
    <>
      <H color={C.blue}>Should the bounds be part of the type?</H>
      <In at="socket" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 200, top: 300, width: sockW, height: 120, borderRadius: 16, border: `4px ${adj > 0 ? 'dashed' : 'solid'} ${adj > 0 ? C.green : C.slate}`, background: rgba(C.slate, 0.08)}}>
          <T s={22} w={800} c={adj > 0 ? C.green : C.dim} style={{position: 'absolute', left: 14, top: -34, fontFamily: MONO}}>{adj > 0 ? 'procedure sort(a: array [lo..hi] of integer)' : 'procedure sort(a: array [1..10] of integer)'}</T>
        </div>
        <div style={{position: 'absolute', left: lerp(1200, 210, ten), top: 330, display: 'flex', gap: 4, opacity: adj > 0.6 ? 0 : 1}}>
          {Array.from({length: 10}, (_, i) => <div key={i} style={{width: 30, height: 60, borderRadius: 4, background: rgba(TC.int, 0.4), border: `2px solid ${TC.int}`}} />)}
        </div>
      </In>
      {S.on('reject') ? (
        <div style={{position: 'absolute', left: lerp(200, 260, big), top: 560 - 100 * big * (adj > 0 ? 0 : 1), display: 'flex', gap: 2, opacity: 1, transform: `translateY(${-110 * bigIn}px)`}}>
          {Array.from({length: 100}, (_, i) => <div key={i} style={{width: 13, height: 60, borderRadius: 2, background: rgba(TC.int, 0.4), border: `1.5px solid ${big > 0.3 && adj === 0 ? C.red : TC.int}`}} />)}
        </div>
      ) : null}
      {S.on('reject', 20) && adj === 0 ? <T s={30} w={800} c={C.red} style={{position: 'absolute', left: 200, top: 620}}>array [1..100]: a different type ✗</T> : null}
      <Foot at="adjust" d={30} y={860} s={32}>Pass the bounds as parameters, and one procedure takes both.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0403 / S0404 the address formula
const AddrStrip: React.FC<{low: number; n: number; base: number; w: number; ghost: number; i: number | null; ruler: number; hiK?: number; showAddr?: boolean}> = ({low, n, base, w, ghost, i, ruler, hiK = -1, showAddr = true}) => {
  const U = 34, X0 = 420, Y = 460;
  const ax = (addr: number) => X0 + (addr - (base - low * w)) * U;
  const cells = Array.from({length: n}, (_, k) => ({w, t: showAddr ? `A[${low + k}]` : '', c: TC.int, hi: k === hiK}));
  return (
    <>
      <div style={{position: 'absolute', left: ax(base - low * w), top: Y, width: low * w * U, height: 70, borderRadius: 6, border: `2px dashed ${rgba(C.slate, 0.4 * ghost)}`, opacity: ghost}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: w * U, height: 70, border: `3px dashed ${C.gold}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, color: C.gold}}>A[0]?</div>
        <T s={24} w={800} c={C.gold} style={{position: 'absolute', left: -20, top: 96, whiteSpace: 'nowrap'}}>c = {base - low * w}</T>
      </div>
      <Strip x={ax(base)} y={Y} cells={cells} U={U} h={70} s={22} />
      {Array.from({length: n + 1}, (_, k) => <T key={k} s={20} w={600} c={C.dim} style={{position: 'absolute', left: ax(base + k * w) - 14, top: Y + 78}}>{base + k * w}</T>)}
      {i !== null && ruler > 0 ? (
        <div style={{position: 'absolute', left: ax(base - low * w), top: Y - 70, width: i * w * U * ruler, height: 34, borderBottom: `4px solid ${C.green}`, borderLeft: `4px solid ${C.green}`, borderRight: ruler >= 1 ? `4px solid ${C.green}` : 'none'}}>
          {ruler >= 1 ? <T s={24} w={800} c={C.green} style={{position: 'absolute', right: -8, top: -34, whiteSpace: 'nowrap', transform: 'translateX(50%)'}}>{i}·{w} = {i * w}</T> : null}
        </div>
      ) : null}
    </>
  );
};
export const S0403: React.FC = () => {
  const S = useS();
  const ghost = S.ease('ghost', 24, 40);
  const iv = S.on('ruler') ? [4, 6, 7, 5][Math.min(3, Math.floor((S.f - S.at('ruler')) / 40))] : null;
  const rl = S.on('ruler') ? clamp01(((S.f - S.at('ruler')) % 40) / 20) : 0;
  return (
    <>
      <H color={C.blue}>Where is A[i]?</H>
      <In at="strip" x={160} y={250} w={1600}>
        <T s={28} w={600} lh={1.4}><b style={{color: C.text}}>Layout</b>: where elements sit relative to each other. <b style={{color: C.text}}>Allocation</b>: reserving real addresses.</T>
      </In>
      <In at="strip" d={20} x={0} y={0} w={1920} h={1080} from="fade">
        <AddrStrip low={3} n={5} base={200} w={4} ghost={ghost} i={iv} ruler={rl} hiK={iv !== null && rl >= 1 ? iv - 3 : -1} />
        <Illus x={420} y={600} t="for example: A[3..7], 4 bytes each, base 200" />
      </In>
      <In at="ghost" x={160} y={700} w={1600}>
        <T s={36} w={700} mono style={{whiteSpace: 'pre'}}>A[i] starts at  i·w + <span style={{color: C.gold}}>(base − low·w)</span></T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 8}}>the bracket is a constant: where element 0 would be, computed once</T>
      </In>
      <Foot at="ruler" d={60} y={880} s={32}>At run time, only i·w + c: the same few instructions for any i.</Foot>
    </>
  );
};
export const S0404: React.FC = () => {
  const S = useS();
  const ghost = S.ease('c', 24);
  const rl = S.on('ans') ? clamp01((S.f - S.at('ans')) / 30) : 0;
  return (
    <>
      <H color={C.amber}>Find the element</H>
      <In at="q" x={160} y={250} w={1600}><T s={34} w={700} mono style={{whiteSpace: 'pre'}}>A : array [5..9] of integer    4 bytes each    starts at 100</T></In>
      <In at="q" x={0} y={0} w={1920} h={1080} from="fade">
        <AddrStrip low={5} n={5} base={100} w={4} ghost={ghost} i={S.on('ans') ? 7 : null} ruler={rl} hiK={rl >= 1 ? 2 : -1} showAddr={S.on('c')} />
      </In>
      <Ring x={1600} y={420} />
      {S.on('c') ? <T s={32} w={700} mono c={C.gold} style={{position: 'absolute', left: 420, top: 700, whiteSpace: 'pre'}}>c = 100 − 5·4 = 80</T> : null}
      {rl >= 1 ? <T s={40} w={800} mono c={C.green} style={{position: 'absolute', left: 420, top: 770, whiteSpace: 'pre'}}>A[7] at 7·4 + 80 = 108</T> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0405 Arrays of arrays
const M = [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]];
export const S0405: React.FC = () => {
  const S = useS();
  const tilt = S.ease('fold', 30);
  const lay = S.on('fold', 30) ? Math.min(6, Math.floor((S.f - S.at('fold', 30)) / 10) + 1) : 0;
  const col = S.on('col');
  const order = col ? [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2]] : M;
  const lay2 = col ? Math.min(6, Math.floor((S.f - S.at('col', 10)) / 10) + 1) : lay;
  const grid = (
    <div style={{position: 'relative', width: 520, height: 420}}>
      {M.map(([i, j]) => <div key={`${i}${j}`} style={{position: 'absolute', left: 40 + (j - 1) * 230, top: 20 + (i - 1) * 130, width: 210, height: 110, borderRadius: 14, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text}}>M[{i},{j}]</div>)}
    </div>
  );
  return (
    <>
      <H color={C.blue}>Arrays of arrays</H>
      <In at="grid" x={160} y={250} w={800}><T s={28} w={700} mono>M : array [1..3] of array [1..2] of integer</T></In>
      <In at="grid" x={700} y={300} w={520} h={420} from="fade">
        <div style={{opacity: 1 - 0.75 * tilt}}>
          <Fx w={520} h={420} effects={tilt > 0.01 ? [cornerPin({topLeft: [0.18 * tilt, 0.55 * tilt], topRight: [1 - 0.18 * tilt, 0.55 * tilt], bottomRight: [1, 1], bottomLeft: [0, 1]})] : []}>{grid}</Fx>
        </div>
      </In>
      <div style={{position: 'absolute', left: 260, top: 760, display: 'flex', gap: 6}}>
        {order.slice(0, lay2).map(([i, j], k) => (
          <div key={`${col}${k}`} style={{width: 220, height: 80, borderRadius: 8, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text, position: 'relative'}}>
            M[{i},{j}]
            <span style={{position: 'absolute', top: -30, fontFamily: MONO, fontSize: 22, color: C.gold}}>{k + 1}</span>
          </div>
        ))}
      </div>
      {lay2 > 0 ? <T s={30} w={800} c={col ? C.teal : C.gold} style={{position: 'absolute', left: 260, top: 870}}>{col ? 'column-major: the first subscript varies fastest' : 'row-major: the last subscript varies fastest'}</T> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0406 When are the bounds known?
export const S0406: React.FC = () => {
  const S = useS();
  const call = S.on('static') ? (S.f - S.at('static') < 50 ? 1 : 2) : 0;
  const coin = [1, 5, 10, 25, 50, 100];
  const pour = S.on('coins') ? Math.min(6, Math.floor((S.f - S.at('coins', 10)) / 8) + 1) : 0;
  const stretch = 1 + 0.25 * Math.sin(S.f / 8);
  return (
    <>
      <H color={C.blue}>When are the bounds known?</H>
      <In at="times" x={0} y={0} w={1920} h={1080} from="fade" out="static">
        <div style={{position: 'absolute', left: 200, top: 420, width: 1500, height: 4, background: C.line}} />
        {[['compile time', 'Pascal, C', '🔒'], ['procedure entry', 'Algol 60', '↦'], ['any moment', 'C++ new char[size]', '⇔']].map(([t, w, g], i) => (
          <div key={t} style={{position: 'absolute', left: 260 + i * 520, top: 280, width: 400, opacity: S.lin('times', 10, i * 16)}}>
            <div style={{height: 60, width: i === 2 ? 220 * stretch : 220, borderRadius: 8, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, color: C.text}}>{g}</div>
            <div style={{width: 16, height: 16, borderRadius: 16, background: C.gold, marginTop: 52}} />
            <T s={28} w={800} style={{marginTop: 16}}>{t}</T>
            <T s={24} w={600} c={C.dim}>{w}</T>
          </div>
        ))}
      </In>
      {S.on('static') ? (
        <div style={{position: 'absolute', left: 200, top: 280}}>
          <T s={28} w={700} mono style={{whiteSpace: 'pre'}}>int produce() {'{'} <span style={{color: C.gold}}>static</span> char buffer[128];  char temp[128]; …</T>
          <T s={30} w={800} c={C.gold} style={{marginTop: 20}}>call {call}</T>
          {[['buffer (static)', call >= 1 ? 'abc' : ''], ['temp', call === 1 ? 'xyz' : '']].map(([n, v], i) => (
            <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 18}}>
              <T s={26} w={700} style={{width: 220}}>{n}</T>
              {[0, 1, 2, 3, 4, 5].map(k => <div key={k} style={{width: 60, height: 60, borderRadius: 6, border: `2.5px solid ${TC.char}`, background: rgba(TC.char, v[k] ? 0.25 : 0.04), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text}}>{v[k] || ''}</div>)}
              <T s={24} w={600} c={i ? C.red : C.green}>{call === 2 ? (i ? 'fresh, contents gone' : 'kept from call 1') : ''}</T>
            </div>
          ))}
          <Illus x={0} y={290} />
        </div>
      ) : null}
      {S.on('coins') ? (
        <div style={{position: 'absolute', left: 200, top: 720}}>
          <T s={28} w={700} mono style={{whiteSpace: 'pre'}}>int coin[] = {'{'} 1, 5, 10, 25, 50, 100 {'}'};</T>
          <div style={{display: 'flex', gap: 8, marginTop: 16}}>
            {coin.map((c, k) => <div key={k} style={{width: 110, height: 70, borderRadius: 8, border: `2.5px solid ${TC.int}`, background: rgba(TC.int, k < pour ? 0.25 : 0.04), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text, position: 'relative'}}>{k < pour ? c : ''}<span style={{position: 'absolute', top: 76, fontSize: 18, color: C.dim}}>coin[{k}]</span></div>)}
          </div>
        </div>
      ) : null}
    </>
  );
};
