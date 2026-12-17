// Scenes for section 8: Proving a theorem, backwards
import React from 'react';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Pan, Wire, Parch, lerp, txt, useFade, CW, tw, plain} from '../motifs';

const reveal = (k: number) => ({clipPath: `inset(-20px ${100 - 100 * k}% -20px -20px)`});

// ---------------------------------------------------------------- F30: the theorem
const T1 = '#3b3428', T2 = '#5c4f38';
export const F30: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const s = 40;
  const w1 = S.on('6.08s') ? S.lin('6.08s', 24) : 0, w2 = S.on('9.04s') ? S.lin('9.04s', 18) : 0;
  // the board
  const BX = 1340, BY = 330, CS = 66, N = 6, BW = CS * N;
  const grow = S.on('7.2s') ? S.ease('7.2s', 24) : 0;
  const fxOn = S.on('7.2s') && !S.on('12s');
  const dim = S.on('10.64s') ? S.ease('10.64s', 12) : 0;
  // transcript
  const TX = 120, TY = 430, LH = 76, ts = 28, cw = CW * ts;
  const LY = (i: number) => TY + 50 + i * LH;
  const lines: {k: string; n: string; x: number; t: string; why?: string}[] = [
    {k: '13.68s', n: '(a)', x: 245, t: 'assume ∀x∈S ∀y∈S Q(x, y)'},
    {k: '16.32s', n: '(b)', x: 277, t: 'let u ∈ S'},
    {k: '18.32s', n: '(1)', x: 277, t: '∀y∈S Q(u, y)', why: '(∀-elim) on (a), (b)'},
    {k: '21.44s', n: '(2)', x: 277, t: 'Q(u, u)', why: '(∀-elim) on (1), (b)'},
    {k: '24.48s', n: '(3)', x: 245, t: '∀u∈S Q(u, u)', why: '(∀-intro) on (2)'},
    {k: '27.84s', n: '(4)', x: 215, t: '… ⇒ ∀u∈S Q(u, u)', why: '(⇒-intro) on (3)'},
  ];
  const lastVis = lines.reduce((m, l, i) => S.on(l.k) ? i : m, -1);
  const bracket = (bx: number, from: number, to: number, openK: string, closeK: string) => {
    if (!S.on(openK)) return null;
    const closed = S.on(closeK);
    const end = closed ? to : Math.max(from, Math.min(lastVis, to));
    const top = LY(from) + 2, bot = LY(end) + ts * 1.3 + 6;
    const foot = closed ? S.lin(closeK, 8) : 0;
    return <>
      <div style={{position: 'absolute', left: bx, top, width: 3, height: bot - top, background: C.parch, opacity: S.lin(openK, 8)}} />
      <div style={{position: 'absolute', left: bx, top, width: 12, height: 3, background: C.parch, opacity: S.lin(openK, 8)}} />
      {foot > 0 ? <div style={{position: 'absolute', left: bx, top: bot - 3, width: 12 * foot, height: 3, background: C.parch}} /> : null}
    </>;
  };
  return (
    <>
      <H color={C.parch}>Proving a theorem</H>
      <Parch x={120} y={240} w={1000} h={150} o={fade('0.96s')} />
      <div style={{position: 'absolute', left: 150, top: 262, ...reveal(w1)}}><Tx x={0} y={0} t="∀x∈S ∀y∈S Q(x, y)" s={s} c={C.parch} style={{position: 'relative'}} /></div>
      <div style={{position: 'absolute', left: 150 + 18 * CW * s, top: 262, ...reveal(w2)}}><Tx x={0} y={0} t="⇒ ∀u∈S Q(u, u)" s={s} c={C.parch} style={{position: 'relative'}} /></div>
      <Cap x={150} y={330} at="3.12s" s={28} c={rgba(C.parch, 0.8)}>S a set,</Cap>
      <Cap x={270} y={330} at="4.56s" s={28} c={rgba(C.parch, 0.8)}>Q a relation on S</Cap>
      {/* S × S */}
      {grow > 0 ? <>
        <div style={{position: 'absolute', left: BX, top: BY - 44, width: BW, textAlign: 'center', opacity: grow, ...txt(28, 700, C.dim)}}>y</div>
        <div style={{position: 'absolute', left: BX - 46, top: BY + BW / 2 - 18, opacity: grow, ...txt(28, 700, C.dim)}}>x</div>
        <div style={{position: 'absolute', left: BX, top: BY + BW + 14, width: BW, textAlign: 'center', opacity: grow, ...txt(28, 700, C.parch)}}>S × S</div>
      </> : null}
      {fxOn ? (
        <Fx x={BX} y={BY} w={BW} h={BW} effects={[checkerboard({colors: [T1, T2], cellSize: CS, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: BW * grow, height: BW * grow, background: '#111111'}} />
        </Fx>
      ) : S.on('12s') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BW}}>
          {Array.from({length: N * N}, (_, i) => <div key={i} style={{position: 'absolute', left: (i % N) * CS, top: Math.floor(i / N) * CS, width: CS, height: CS, background: ((i % N) + Math.floor(i / N)) % 2 ? T2 : T1}} />)}
        </div>
      ) : null}
      {grow > 0 ? <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BW, border: `2px solid ${rgba(C.parch, 0.6 * grow)}`, boxSizing: 'border-box'}} /> : null}
      {dim > 0 ? Array.from({length: N * N}, (_, i) => {
        const r = Math.floor(i / N), c = i % N;
        return r === c
          ? <div key={i} style={{position: 'absolute', left: BX + c * CS + 3, top: BY + r * CS + 3, width: CS - 6, height: CS - 6, borderRadius: 6, border: `3px solid ${rgba(C.amber, dim)}`, background: rgba(C.amber, 0.2 * dim), boxSizing: 'border-box', textAlign: 'center', lineHeight: `${CS - 6}px`, ...txt(24, 700, rgba(C.amber, dim), true)}}>u,u</div>
          : <div key={i} style={{position: 'absolute', left: BX + c * CS, top: BY + r * CS, width: CS, height: CS, background: rgba(C.bg, 0.72 * dim)}} />;
      }) : null}
      <Illus x={BX} y={BY + BW + 64} t="illustration: six each" at="7.2s" d={10} />
      {/* the court transcript */}
      <Parch x={TX} y={TY} w={1100} h={500} o={fade('assume')} />
      <div style={{position: 'absolute', left: TX + 20, top: TY + 6, opacity: fade('assume'), ...txt(24, 700, rgba(C.parch, 0.6))}}>in ordinary logic</div>
      {lines.map((l, i) => S.on(l.k) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: 150, top: LY(i), opacity: S.lin(l.k, 6), ...txt(ts * 0.9, 700, rgba(C.parch, 0.7), true)}}>{l.n}</div>
          <div style={{position: 'absolute', left: l.x, top: LY(i), ...reveal(S.lin(l.k, Math.max(8, l.t.length)))}}><Tx x={0} y={0} t={l.t} s={ts} c={C.parch} style={{position: 'relative'}} /></div>
          {l.why ? <div style={{position: 'absolute', left: 820, top: LY(i) + 2, opacity: S.lin(l.k, 10, 8), ...txt(24, 600, rgba(C.parch, 0.65), true)}}>{l.why}</div> : null}
        </React.Fragment>
      ) : null)}
      {bracket(230, 0, 4, '13.68s', '27.84s')}
      {bracket(262, 1, 3, '16.32s', '24.48s')}
    </>
  );
};

// ---------------------------------------------------------------- F31: coding it
type MT = {a: string; b: string; k?: string; ac?: string};
export const F31: React.FC = () => {
  const S = useS();
  const fade = useFade();
  // the unzipped pair
  const zs = 56, zc = CW * zs, ZX = 160, ZY = 270;
  const shiver = S.on('3.12s') && !S.on('5.36s') ? Math.sin((S.f - S.at('3.12s')) * 1.7) * 3 * Math.max(0, 1 - (S.f - S.at('3.12s')) / 40) : 0;
  const open = S.on('5.36s') ? S.ease('5.36s', 14) : 0;
  const fa = S.on('6.8s') ? S.ease('6.8s', 14) : 0, fb = S.on('9.04s') ? S.ease('9.04s', 14) : 0;
  const ax = lerp(lerp(2, 9, open), 2, fa), bx = lerp(lerp(5, 11, open), 4, fb);
  const AC = C.amber, BC = C.green;
  const zO = fade('1.68s');
  // the type of Q
  const qt = S.on('11.28s') ? S.lin('11.28s', 10) : 0;
  // the statement morphs
  const ms = 40, mc = CW * ms, MX = 160, MY = 640;
  const toks: MT[] = [
    {a: '', b: '? : ', k: '22.12s', ac: C.amber},
    {a: '', b: '(', k: '18.28s'},
    {a: '∀x∈S', b: '{c|Π}x : S.', k: '15.4s'}, {a: ' ', b: ' '},
    {a: '∀y∈S', b: '{c|Π}y : S.', k: '16.16s'}, {a: ' ', b: ' '},
    {a: 'Q(x, y)', b: 'Q x y', k: '17.04s'},
    {a: '', b: ')', k: '18.28s'},
    {a: ' ⇒ ', b: ' → ', k: '18.28s'},
    {a: '∀u∈S', b: '{c|Π}u : S.', k: '18.56s'}, {a: ' ', b: ' '},
    {a: 'Q(u, u)', b: 'Q u u', k: '19.52s'},
  ];
  let cx = MX;
  const shown = fade('goal');
  const ctx = S.on('22.12s') ? S.ease('22.12s', 14) : 0;
  return (
    <>
      <H color={C.lilac}>Coding it</H>
      {zO > 0 ? <div style={{position: 'absolute', left: ZX, top: ZY, opacity: zO}}>
        <Tx x={0} y={0} t="Q" s={zs} c={C.parch} />
        <div style={{position: 'absolute', left: zc - 8 + shiver, top: -6, width: 6 * zc + 16, height: zs * 1.3 + 12, borderRadius: 12, border: `2.5px solid ${rgba(C.parch, 0.6 * (1 - open))}`}} />
        <Tx x={zc + shiver - open * 20} y={-open * 30} t="(" s={zs} c={C.parch} o={1 - open} />
        <Tx x={3 * zc + shiver} y={open * 40} t="," s={zs} c={C.parch} o={1 - open} />
        <Tx x={6 * zc + shiver + open * 20} y={-open * 30} t=")" s={zs} c={C.parch} o={1 - open} />
        <Tx x={ax * zc + shiver * (1 - open)} y={0} t="a" s={zs} c={AC} />
        <Tx x={bx * zc + shiver * (1 - open)} y={0} t="b" s={zs} c={BC} />
        <Tx x={4 * zc} y={10} t=": S → {r|∗}" s={36} c={C.lilac} o={0.55 * fa * (1 - fb)} />
        <Tx x={6 * zc} y={10} t=": {r|∗}" s={36} c={C.lilac} o={fb} />
      </div> : null}
      <Cap x={ZX + 13 * zc} y={ZY + 12} at="3.12s" out="6.8s" s={30} c={C.dim} it>curry it: one argument at a time</Cap>
      {/* Q's type */}
      {S.on('type') ? <div style={{position: 'absolute', left: 160, top: 430}}>
        <Pan x={-20} y={-14} w={tw('S : ∗,  Q : S → S → ∗', 40) * ctx + 40 + (1 - ctx) * 0} h={78} c={C.slate} fill={rgba(C.slate, 0.1)} o={ctx} />
        <div style={{position: 'absolute', left: -20, top: -50, opacity: ctx, ...txt(26, 700, C.slate)}}>context</div>
        <Tx x={0} y={0} t="S : {r|∗}," s={40} c={C.paper} o={ctx} />
        <div style={{position: 'absolute', left: lerp(0, 8 * CW * 40, ctx), top: 0}}>
          <Tx x={0} y={0} t="Q :" s={40} c={C.paper} o={S.lin('type', 10)} />
          <Tx x={4 * CW * 40} y={0} t="S" s={40} c={AC} o={qt} />
          <Tx x={6 * CW * 40} y={0} t="→" s={40} c={C.lilac} o={qt} />
          <Tx x={8 * CW * 40} y={0} t="S" s={40} c={BC} o={S.on('11.84s') ? S.lin('11.84s', 8) : 0} />
          <Tx x={10 * CW * 40} y={0} t="→" s={40} c={C.lilac} o={S.on('12.16s') ? S.lin('12.16s', 6) : 0} />
          <Tx x={12 * CW * 40} y={0} t="{r|∗}" s={40} o={S.on('12.32s') ? S.lin('12.32s', 8) : 0} />
        </div>
      </div> : null}
      {/* the statement, token by token */}
      {shown > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: shown}}>
        {toks.map((t, i) => {
          const k = t.k ? (S.on(t.k) ? S.ease(t.k, 12) : 0) : 1;
          const la = plain(t.a).length, lb = plain(t.b).length;
          const w = lerp(la, lb, k) * mc;
          const x = cx; cx += w;
          return (
            <React.Fragment key={i}>
              {t.a ? <Tx x={x} y={MY} t={t.a} s={ms} c={C.parch} o={1 - k} /> : null}
              {t.b ? <Tx x={x} y={MY} t={t.b} s={ms} c={t.ac ?? C.paper} o={k} w={t.ac ? 700 : undefined} /> : null}
            </React.Fragment>
          );
        })}
      </div> : null}
      <Cap x={MX} y={MY - 60} at="goal" out="15.4s" s={28} c={C.dim} it>the theorem, from the last slide</Cap>
      <Cap x={MX} y={MY + 90} at="22.12s" s={32} c={C.amber} wt={700}>the job: find a term of this type</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F32: work from the goal
export const F32: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const s = 36, cw = CW * s;
  const FX = 160, FY = 260, GX = 270, GY = 860;
  const L = 'Πx : S. Πy : S. Q x y';
  const t1 = `(${L}) → Πu : S. Q u u`, t2 = 'Πu : S. Q u u', t3 = 'Q u u';
  const g2 = S.on('7.92s') ? S.ease('7.92s', 12) : 0, g3 = S.on('16.4s') ? S.ease('16.4s', 12) : 0;
  const peelZ = S.on('5.04s') ? S.ease('5.04s', 24) : 0, peelU = S.on('14.16s') ? S.ease('14.16s', 24) : 0;
  const fill = S.on('30.32s') ? S.ease('30.32s', 12) : 0;
  const goalLen = lerp(lerp(t1.length, t2.length, g2), t3.length, g3) + 4 + 4 * fill;
  const bw = goalLen * cw + 32;
  const goalText = (t: string, o: number, mask?: [number, number]) => o > 0 ? <Tx x={GX + 16 + 4 * cw} y={GY + 10} t={mask ? t.slice(0, mask[0]) + ' '.repeat(mask[1] - mask[0]) + t.slice(mask[1]) : t} s={s} c={C.lilac} o={o} /> : null;
  const zTextX = lerp(GX + 16 + 5 * cw, FX + 14 + 4 * cw, peelZ), zTextY = lerp(GY + 10, FY + 10, peelZ);
  const uTextX = lerp(GX + 16 + 5 * cw, FX + 64 + 0 * cw, peelU), uTextY = lerp(GY + 10, FY + 90, peelU);
  const litArrow = S.on('2.6s') && !S.on('5.04s') ? S.lin('2.6s', 8) : 0;
  const litPi = S.on('11.68s') && !S.on('14.16s') ? S.lin('11.68s', 8) : 0;
  const flip = S.on('19.44s') ? S.ease('19.44s', 14) : 0;
  const r1 = S.on('20.8s') ? S.lin('20.8s', 12) : 0, r2 = S.on('26.24s') ? S.lin('26.24s', 12) : 0;
  const wire = S.on('24.88s') ? S.ease('24.88s', 14) : 0;
  const R1Y = 460, R2Y = 540;
  const flagBox = (x: number, y: number, w: number, o: number) => o > 0 ? <div style={{position: 'absolute', left: x, top: y, width: w, height: s * 1.5, borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14), opacity: o}} /> : null;
  return (
    <>
      <H color={C.amber}>Work from the goal</H>
      {/* flags and poles */}
      {flagBox(FX, FY, (4 + L.length) * cw + 28, peelZ > 0.85 ? (peelZ - 0.85) / 0.15 : 0)}
      {peelZ >= 1 ? <Tx x={FX + 14} y={FY + 10} t="z :" s={s} c={C.paper} o={S.lin('5.04s', 8, 22)} /> : null}
      {peelZ > 0.9 ? <div style={{position: 'absolute', left: FX + 8, top: FY + s * 1.5, width: 4, height: (GY + s * 1.5) - (FY + s * 1.5) - 8, background: C.slate, transformOrigin: 'top', transform: `scaleY(${S.lin('5.04s', 14, 22)})`}} /> : null}
      {flagBox(FX + 50, FY + 80, 5 * cw + 28, peelU > 0.85 ? (peelU - 0.85) / 0.15 : 0)}
      {peelU > 0.9 ? <div style={{position: 'absolute', left: FX + 58, top: FY + 80 + s * 1.5, width: 4, height: GY - (FY + 80 + s * 1.5) + s * 1.5 - 8, background: C.slate, transformOrigin: 'top', transform: `scaleY(${S.lin('14.16s', 14, 22)})`}} /> : null}
      {peelZ > 0 ? <Tx x={zTextX} y={zTextY} t={L} s={s} c={C.lilac} /> : null}
      {peelU > 0 ? <Tx x={uTextX} y={uTextY} t={peelU < 1 ? 'u : S' : 'u : S'} s={s} c={peelU >= 1 ? C.paper : C.lilac} /> : null}
      {/* the goal */}
      <div style={{position: 'absolute', left: GX, top: GY, width: bw, height: s * 1.6 + 10, borderRadius: 12, border: `3px solid ${fill > 0.5 ? rgba(C.paper, 0.85) : C.amber}`, background: fill > 0.5 ? rgba(C.paper, 0.1) : rgba(C.amber, 0.1), boxSizing: 'border-box', opacity: fade('0.4s')}} />
      {fade('0.4s') > 0 ? <>
        <Tx x={GX + 16} y={GY + 10} t="?" s={s} c={C.amber} w={700} o={fade('0.4s') * (1 - fill)} />
        <Tx x={GX + 16} y={GY + 10} t="z u u" s={s} c={C.paper} w={700} o={fill} />
        <Tx x={GX + 16 + lerp(2, 6, fill) * cw} y={GY + 10} t=":" s={s} c={C.paper} o={fade('0.4s')} />
        <div style={{position: 'absolute', left: fill * 4 * cw, top: 0}}>
          {goalText(t1, (1 - g2) * fade('0.4s'), peelZ > 0 ? [1, 1 + L.length] : undefined)}
          {goalText(t2, g2 * (1 - g3), peelU > 0 ? [1, 6] : undefined)}
          {goalText(t3, g3)}
        </div>
      </> : null}
      {litArrow > 0 ? <div style={{position: 'absolute', left: GX + 16 + (4 + 24) * cw - 4, top: GY + 6, width: cw + 8, height: s * 1.4, borderRadius: 6, background: rgba(C.amber, 0.3 * litArrow), border: `2px solid ${rgba(C.amber, litArrow)}`}} /> : null}
      {litPi > 0 ? <div style={{position: 'absolute', left: GX + 16 + 4 * cw - 4, top: GY + 6, width: cw + 8, height: s * 1.4, borderRadius: 6, background: rgba(C.coral, 0.3 * litPi), border: `2px solid ${rgba(C.coral, litPi)}`}} /> : null}
      {/* direction */}
      {fade('0.4s') > 0 ? <div style={{position: 'absolute', left: 1640, top: 640, width: 140, textAlign: 'center', opacity: fade('0.4s')}}>
        <svg width={140} height={170} style={{transform: `rotate(${180 * flip}deg)`}}>
          <line x1={70} y1={160} x2={70} y2={30} stroke={C.amber} strokeWidth={6} strokeLinecap="round" />
          <polyline points="40,60 70,22 100,60" fill="none" stroke={C.amber} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{...txt(28, 700, C.amber), marginTop: 6}}>{flip > 0.5 ? 'forwards' : 'backwards'}</div>
      </div> : null}
      <Cap x={FX + (4 + L.length) * cw + 60} y={FY + 8} at="5.04s" d={20} s={28} c={C.dim}>(abst): assume a proof of the left side</Cap>
      <Cap x={FX + 6 * cw + 120} y={FY + 88} at="14.16s" d={20} s={28} c={C.dim}>(abst) again</Cap>
      {/* forwards */}
      {r1 > 0 ? <Tx x={GX} y={R1Y} t="{a|z u} : {c|Π}y : S. Q u y" s={s} c={C.lilac} o={r1} /> : null}
      {r2 > 0 ? <Tx x={GX} y={R2Y} t="{a|z u u} : Q u u" s={s} c={C.lilac} o={r2 * (1 - fill)} /> : null}
      {fill > 0 && fill < 1 ? <Tx x={GX} y={lerp(R2Y, GY + 10, fill)} t="{a|z u u}" s={s} /> : null}
      <Svg>
        <Wire x1={GX + 2.5 * cw} y1={R1Y + 4} x2={GX + 16.5 * cw} y2={R1Y + 4} h={50} p={wire} tok="u" tp={S.on('24.88s') ? Math.min(1, S.lin('24.88s', 30)) : 0} ts={28} />
      </Svg>
      <Cap x={GX + 26 * cw} y={R1Y + 6} at="24.88s" d={10} s={28} c={C.coral}>u in for x</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F33: the proof object
export const F33: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const TERM = '{b|λz : (}{c|Π}x : S. {c|Π}y : S. Q x y{b|). λu : S.} {a|z u u}';
  const TYPE = '(Πx : S. Πy : S. Q x y) → Πu : S. Q u u';
  const big = S.on('5.6s') ? S.ease('5.6s', 18) : 0;
  const ts = lerp(40, 24, big), tx = lerp(160, 150, big), ty = lerp(300, 286, big);
  const wr = S.on('0.56s') ? 1 : 0;
  const w0 = S.on('0.56s') ? S.lin('0.56s', 40) : 0;
  // custody log
  const LX = 120, LY0 = 430, LH = 66;
  const ent = [
    {t: '{b|λz}', r: '(abst)', ty: '{b|λz …} : (…) → {c|Π}u : S. Q u u'},
    {t: '{b|λu}', r: '(abst)', ty: '{b|λu : S.} {a|z u u} : {c|Π}u : S. Q u u'},
    {t: '{a|z u}', r: '(appl)', ty: '{a|z u} : {c|Π}y : S. Q u y'},
    {t: '{a|z u u}', r: '(appl)', ty: '{a|z u u} : Q u u'},
  ];
  const order = [3, 2, 1, 0]; // rebuilt: derivation order, (1) z u first
  const rb = S.on('10.6s') ? S.ease('10.6s', 18) : 0;
  // type checker
  const CKX = 1020, CKY = 250, CKW = 280, CKH = 140;
  const hand = S.on('15.52s') ? S.ease('15.52s', 18) : 0;
  const out = S.on('17.92s') ? S.ease('17.92s', 18) : 0;
  // scales
  const tilt = S.on('24.96s') ? 1 - S.ease('24.96s', 18) : 1;
  const ang = -7 * tilt;
  const SX = 1420, SY = 700, ARM = 300;
  const pan = (side: number) => ({x: SX + side * ARM * Math.cos(ang * Math.PI / 180), y: SY + side * ARM * Math.sin(ang * Math.PI / 180)});
  const pl = pan(-1), pr = pan(1);
  const beta = S.on('24.96s') ? S.ease('24.96s', 14) : 0;
  return (
    <>
      <H color={C.paper}>The proof object</H>
      {/* the term, then the tile */}
      <Pan x={120} y={256} w={760} h={100} c={C.paper} fill={rgba(C.paper, 0.06)} o={big * (1 - hand)} />
      <Cap x={130} y={214} at="5.6s" out="15.52s" s={28} c={C.paper} wt={700} it>the proof</Cap>
      {wr ? <div style={{position: 'absolute', left: lerp(tx, CKX + 20, hand), top: lerp(ty, CKY + 54, hand), opacity: 1 - hand * hand, ...reveal(w0)}}>
        <Tx x={0} y={0} t={TERM} s={lerp(ts, 14, hand)} c={C.paper} style={{position: 'relative'}} />
      </div> : null}
      <Tx x={160} y={370} t={': ' + TYPE} s={32} c={C.lilac} o={fade('1.44s') * (1 - big)} />
      {/* the custody log */}
      {S.on('8s') ? <div style={{position: 'absolute', left: LX, top: LY0, width: 860, height: (4 * LH + 30) * S.ease('8s', 16), overflow: 'hidden', borderRadius: 10, background: '#2b2720', border: `2px solid ${rgba(C.parch, 0.6)}`}} /> : null}
      {S.on('8s') ? ent.map((e, i) => {
        const p = S.on('8s', 6 + i * 6) ? S.lin('8s', 8, 6 + i * 6) : 0;
        const slot = lerp(i, order.indexOf(i), rb);
        const y = LY0 + 20 + slot * LH;
        return p > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: LX + 20, top: y + 4, opacity: p * rb, ...txt(24, 700, C.dim, true)}}>({order.indexOf(i) + 1})</div>
            <Tx x={LX + 80} y={y} t={e.t} s={30} o={p * (1 - rb)} />
            <Tx x={LX + 80} y={y} t={e.ty} s={26} c={C.lilac} o={p * rb} />
            <div style={{position: 'absolute', left: LX + 700, top: y + 4, opacity: p, ...txt(24, 700, C.parch, true)}}>{e.r}</div>
          </React.Fragment>
        ) : null;
      }) : null}
      <Cap x={LX} y={LY0 + 4 * LH + 50} at="11.44s" s={32} c={C.amber} wt={700}>every step is in the term</Cap>
      {/* the type checker */}
      {S.on('check') ? <>
        <Pan x={CKX} y={CKY} w={CKW} h={CKH} c={C.slate} fill={'#232833'} o={S.lin('check', 10)} />
        <div style={{position: 'absolute', left: CKX, top: CKY + CKH / 2 - 20, width: CKW, textAlign: 'center', opacity: S.lin('check', 10), ...txt(30, 800, C.slate)}}>type checker</div>
        <div style={{position: 'absolute', left: CKX - 6, top: CKY + 44, width: 12, height: 52, borderRadius: 4, background: '#111317', border: `2px solid ${C.slate}`, opacity: S.lin('check', 10)}} />
        <div style={{position: 'absolute', left: CKX + CKW + 30, top: CKY + 160, opacity: S.lin('check', 10), ...txt(26, 600, C.dim)}}>stated:</div>
        <Tx x={CKX + CKW + 30} y={CKY + 196} t={TYPE} s={22} c={rgba(C.lilac, 0.6)} o={S.lin('check', 10)} />
      </> : null}
      {out > 0 ? <Tx x={CKX + CKW + 30} y={lerp(CKY + 50, CKY + 196, out)} t={TYPE} s={22} c={C.lilac} o={Math.min(1, out * 3)} /> : null}
      {out > 0.95 ? <div style={{position: 'absolute', left: CKX + CKW - 26, top: CKY + 184, opacity: S.lin('17.92s', 8, 18), ...txt(36, 800, C.green)}}>✓</div> : null}
      {/* the scales */}
      {S.on('conv') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('conv', 12)}}>
        <Svg>
          <line x1={SX} y1={SY} x2={SX} y2={SY + 230} stroke={C.slate} strokeWidth={6} />
          <rect x={SX - 80} y={SY + 226} width={160} height={10} rx={4} fill={C.slate} />
          <line x1={pl.x} y1={pl.y} x2={pr.x} y2={pr.y} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
          <circle cx={SX} cy={SY} r={9} fill={C.slate} />
          {[pl, pr].map((p, i) => <g key={i}>
            <line x1={p.x} y1={p.y} x2={p.x - 110} y2={p.y + 120} stroke={rgba(C.slate, 0.8)} strokeWidth={2} />
            <line x1={p.x} y1={p.y} x2={p.x + 110} y2={p.y + 120} stroke={rgba(C.slate, 0.8)} strokeWidth={2} />
            <path d={`M${p.x - 130},${p.y + 120} Q${p.x},${p.y + 170} ${p.x + 130},${p.y + 120} Z`} fill="#232833" stroke={C.slate} strokeWidth={3} />
          </g>)}
        </Svg>
        <Cap x={pl.x} y={pl.y + 36} at="21.72s" s={26} c={C.dim} center w={300}>computed</Cap>
        <Cap x={pr.x} y={pr.y + 36} at="23.04s" s={26} c={C.dim} center w={300}>stated</Cap>
        {S.on('21.72s') ? <>
          <Tx x={pl.x} y={pl.y + 74} t="({b|λx : S.} Q x x) u" s={26} c={C.lilac} center o={S.lin('21.72s', 10) * (1 - beta)} />
          <Tx x={pl.x} y={pl.y + 74} t="Q u u" s={26} c={C.lilac} center o={beta} />
        </> : null}
        {S.on('23.04s') ? <Tx x={pr.x} y={pr.y + 74} t="Q u u" s={26} c={C.lilac} center o={S.lin('23.04s', 10)} /> : null}
        <Illus x={SX - 120} y={SY + 250} t="illustration: for example" at="21.72s" />
      </div> : null}
      <Cap x={SX} y={SY - 90} at="26.08s" s={36} c={C.paper} wt={800} center w={400}>(conv)</Cap>
      <Cap x={SX} y={SY - 140} at="19.68s" s={28} c={C.dim} center w={600}>equal up to computing</Cap>
    </>
  );
};
