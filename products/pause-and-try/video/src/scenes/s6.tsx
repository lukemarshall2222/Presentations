// Scenes for section 6: Problem 6, the successor
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {Tm, QCard, Strip, RuleMini, Ans, Plain, Note, Glow, txt, cw, useP, useFade, mo, paint, Pop, Check} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- dominoes
export const Domino: React.FC<{n: number; w?: number; fill?: number; fLabel?: number}> = ({n, w = 260, fill = 1, fLabel = 0}) => {
  const h = w / 2;
  const r = w * 0.055;
  const pos = n === 1 ? [[0.5, 0.5]] : n === 2 ? [[0.3, 0.3], [0.7, 0.7]] : [];
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.07, background: '#e9e3d6', border: '3px solid #b8af9c', boxShadow: '0 10px 22px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: w / 2 - 1.5, top: h * 0.12, width: 3, height: h * 0.76, background: '#a39a87'}} />
      {pos.map(([px, py], i) => (
        <div key={i} style={{position: 'absolute', left: (w / 2) * px - r, top: h * py - r, width: 2 * r, height: 2 * r, borderRadius: r, background: '#22252c', opacity: fill, transform: `scale(${0.4 + 0.6 * fill})`}} />
      ))}
      {fLabel > 0 && pos.length ? <div style={{position: 'absolute', left: (w / 2) * pos[0][0] - r, top: h * pos[0][1] - r - w * 0.15, width: 2 * r, textAlign: 'center', opacity: fLabel, ...txt(Math.max(24, w * 0.1), 800, C.orange, true)}}>f</div> : null}
      <div style={{position: 'absolute', left: w / 2, top: 0, width: w / 2, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(w * 0.17, 700, '#22252c', true)}}>x</div>
    </div>
  );
};

// ---------------------------------------------------------------- F15 Q: the successor
export const F15: React.FC = () => {
  const S = useS();
  const P = useP();
  const fill = P('7.36s', 14);
  const fl = P('5.92s', 10);
  const tiles = [{n: 0, name: 'zero', t: 'λfx. x'}, {n: 1, name: 'one', t: 'λfx. fx'}, {n: 2, name: 'two', t: 'λfx. f(fx)'}];
  return (
    <>
      <QCard k={6} h={740}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>Numbers as functions: n means apply f to x, n times.</div>
        <Pop x={40} y={150} at="9.04s" from="down"><span style={{...txt(44, 600, C.text, true), whiteSpace: 'pre'}}>{paint('suc := λmfx. f(mfx)')}</span></Pop>
        {tiles.map((t, i) => (
          <Pop key={i} x={40 + i * 400} y={250} at="2.96s" d={i * 4} from="pop">
            <div style={{...txt(30, 700, C.slate), marginBottom: 12}}>{t.name}</div>
            <Domino n={t.n} fill={fill} fLabel={i === 1 ? fl : 0} />
            <div style={{marginTop: 16, ...txt(36, 600, C.text, true), whiteSpace: 'pre', opacity: fill}}>{paint(t.t)}</div>
          </Pop>
        ))}
        <Note x={1240} y={330} at="5.92s" s={28} c={C.orange}>pip = one f</Note>
        <Pop x={40} y={540} at="10.64s"><span style={{...txt(40, 600, C.text, true), whiteSpace: 'pre'}}>suc zero =β one <span style={{color: C.amber}}>?</span></span></Pop>
        <Pop x={40} y={610} at="12.88s"><span style={{...txt(40, 600, C.text, true), whiteSpace: 'pre'}}>suc one  =β two <span style={{color: C.amber}}>?</span></span></Pop>
        <Illus x={1180} y={680} at="2.96s" />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F16 W: one more f
type Seg = {t: string; at: K; inner?: [number, number]; frame?: [number, number]; op?: boolean; c?: string};
const RS = 30;
const Chain: React.FC<{x: number; y: number; segs: Seg[]}> = ({x, y, segs}) => {
  const S = useS();
  let cx = x;
  return (
    <>
      {segs.map((g, i) => {
        const w = g.op ? (g.t.length * cw(RS) + 34) : g.t.length * cw(RS) + 20;
        const left = cx;
        cx += w;
        if (!S.on(g.at)) return null;
        const p = S.ease(g.at, 12);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: p, transform: `translateX(${(1 - p) * 20}px)`}}>
            {g.frame ? <Glow x={left} y={y} s={RS} a={g.frame[0]} b={g.frame[1]} c={C.orange} fill={0.08} /> : null}
            {g.inner ? <Glow x={left} y={y} s={RS} a={g.inner[0]} b={g.inner[1]} c={C.teal} fill={0.16} /> : null}
            {g.op ? <div style={{position: 'absolute', left: left + 10, top: y, ...txt(RS, 600, g.c || C.dim, true), lineHeight: `${RS * 1.3}px`, whiteSpace: 'pre'}}>{g.t}</div>
              : <Tm x={left} y={y} s={RS} t={g.t} ink={g.c || C.text} />}
          </div>
        );
      })}
    </>
  );
};
export const F16: React.FC = () => {
  const S = useS();
  const P = useP();
  const s = 50, DX = 440, DY = 236;
  const pan = P('2.56s', 14), frm = P('5.36s', 14);
  const segA: Seg[] = [
    {t: 'suc zero', at: 'a'}, {t: '→', at: 'a', op: true}, {t: 'λfx. f(zero f x)', at: 'a', inner: [7, 15], frame: [5, 16]},
    {t: '→', at: '7.68s', op: true}, {t: 'λfx. f((λx. x)x)', at: '7.68s', inner: [7, 15], frame: [5, 16]},
    {t: '→', at: '8.40s', op: true}, {t: 'λfx. fx', at: '8.40s', inner: [6, 7], frame: [5, 7]},
  ];
  const segB: Seg[] = [
    {t: 'suc one', at: 'b'}, {t: '→', at: 'b', op: true}, {t: 'λfx. f(one f x)', at: 'b', inner: [7, 14], frame: [5, 15]},
    {t: '→', at: '12.56s', op: true}, {t: 'λfx. f((λx. fx)x)', at: '12.56s', inner: [7, 16], frame: [5, 17]},
    {t: '→', at: '13.60s', op: true}, {t: 'λfx. f(fx)', at: '13.60s', inner: [7, 9], frame: [5, 10]},
  ];
  const AY = 460, BY = 650;
  return (
    <>
      <Strip k={6}>Show {mo('suc zero =β one', C.text)} and {mo('suc one =β two', C.text)}</Strip>
      <RuleMini glow={[{row: 3, at: 'a'}, {row: 3, at: 'b'}]} />
      {/* suc, with its inner panel and the one more frame */}
      <Glow x={DX} y={DY} s={s} a={13} b={19} c={C.orange} o={frm} fill={0.1} />
      <Glow x={DX} y={DY} s={s} a={15} b={18} c={C.teal} o={pan} fill={0.18} />
      <Tm x={DX} y={DY} s={s} t="suc := λmfx. f(mfx)" />
      <Note x={DX + 15 * cw(s)} y={DY + 76} at="2.56s" c={C.teal} s={26}>m runs on the inside</Note>
      <Note x={DX + 20 * cw(s)} y={DY + 14} at="5.36s" c={C.orange} s={30}>one more f, on the outside</Note>
      <Chain x={DX} y={AY} segs={segA} />
      <Chain x={DX} y={BY} segs={segB} />
      <Note x={DX} y={AY + 56} at="7.68s" s={24}>{'zero f x  ↠  x'}</Note>
      <Note x={DX} y={BY + 56} at="12.56s" s={24}>{'one f x  ↠  fx'}</Note>
      {/* ≡ one / ≡ two, green, with the domino from the question beside it */}
      {S.on('10.80s') ? (
        <Pop x={1200} y={AY + 64} at="10.80s" from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{...txt(34, 700, C.green, true)}}>≡ one</span>
            <Domino n={1} w={150} />
            <Check size={34} />
          </div>
        </Pop>
      ) : null}
      {S.on('16.40s') ? (
        <Pop x={1200} y={BY + 64} at="16.40s" from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{...txt(34, 700, C.green, true)}}>≡ two</span>
            <Domino n={2} w={150} />
            <Check size={34} />
          </div>
        </Pop>
      ) : null}
      <Illus x={1560} y={AY + 84} at="10.80s" />
      <Plain>Successor runs the number, then adds one more f.</Plain>
    </>
  );
};
