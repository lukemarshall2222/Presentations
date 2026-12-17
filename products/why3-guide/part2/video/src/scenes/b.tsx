// Chapter 1, first half: the puzzle, Bijection, the cast, cloning, leftof (S0101-S0105).
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {W, Code, Fx, Illus} from '../series';
import {Lbl, codeGeo, MonoAt, Fish, House, houseX, lerp, clamp01} from './_m';
import {HINTS, TYPES, LEFTOF} from '../model';

// ---------------------------------------------------------------- S0101 The puzzle
const HX = houseX(250, 150, 50), HW = 150, GROUND = 600, HH = 180;
const RAILS = [['colour', 'colour'], ['pet', 'pet'], ['drink', 'drink'], ['cigar', 'cigar']];
const HINT_H = 72;
export const S0101: React.FC = () => {
  const S = useS();
  const sh = S.ease('row', 30);
  void lerp; void clamp01;
  const cur = ['h1', 'h2', 'h3', 'h4', 'blends'].reduce((a, k, i) => (S.on(k) ? (i === 4 ? 14 : i) : a), -1);
  const scroll = S.ease('blends', 24) * (15 * HINT_H - 640);
  return (
    <>
      <H color={C.gold}>The puzzle</H>
      <Fx x={150} y={330} w={1130} h={300} effects={sh > 0.001 ? [longShadows({length: 150 * sh, angle: 12, color: '#000000', opacity: 0.45})] : []}>
        <svg width={1130} height={300}>
          {[0, 1, 2, 3, 4].map(i => <House key={i} x={HX(i) - 150} y={GROUND - 330} w={HW} h={HH} fill="#3a4572" />)}
        </svg>
      </Fx>
      <Illus x={100} y={262} />
      {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: HX(i), top: GROUND + 4, width: HW, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{`H${i + 1}`}</div>)}
      {S.on('nat') ? (
        <div style={{opacity: S.lin('nat', 12)}}>
          <div style={{position: 'absolute', left: 60, top: 452, width: 170, textAlign: 'right', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.violet}}>nationality</div>
          {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: HX(i) + 16, top: 450, width: HW - 32, height: 36, borderRadius: 8, border: `2px dashed ${C.violet}`, background: rgba(C.bg, 0.6)}} />)}
        </div>
      ) : null}
      {RAILS.map(([k, name], r) => S.on(k) ? (
        <div key={k} style={{opacity: S.lin(k, 10), transform: `translateX(${(1 - S.ease(k, 14)) * -60}px)`}}>
          <div style={{position: 'absolute', left: 60, top: 664 + r * 62, width: 170, textAlign: 'right', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal}}>{name}</div>
          <div style={{position: 'absolute', left: 250, top: 682 + r * 62, width: 950, height: 3, background: rgba(C.teal, 0.4)}} />
          {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: HX(i) + 10, top: 660 + r * 62, width: HW - 20, height: 46, borderRadius: 10, border: `2px solid ${rgba(C.teal, 0.7)}`, background: C.panel}} />)}
        </div>
      ) : null)}
      <In at="hints" x={1300} y={250} w={520} h={740}>
        <div style={{width: 520, height: 740, borderRadius: 18, background: rgba(C.panel, 0.95), border: `2px solid ${C.line}`, overflow: 'hidden', position: 'relative', color: C.text}}>
          <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold, letterSpacing: 2}}>FIFTEEN HINTS</div>
          <div style={{position: 'absolute', left: 0, top: 64, width: 520, height: 660, overflow: 'hidden'}}>
            <div style={{transform: `translateY(${-scroll}px)`}}>
              {HINTS.map((h, i) => {
                const lit = i === cur, read = [0, 1, 2, 3, 14].includes(i) && i <= cur;
                return (
                  <div key={i} style={{height: HINT_H - 6, margin: '0 12px 6px', padding: '4px 10px', boxSizing: 'border-box', borderRadius: 10, display: 'flex', gap: 10,
                    background: lit ? rgba(C.gold, 0.16) : undefined, border: `2px solid ${lit ? C.gold : 'transparent'}`}}>
                    <div style={{width: 34, flex: 'none', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: lit ? C.gold : C.dim}}>{i + 1}</div>
                    <div style={{fontFamily: FONT, fontSize: 24, lineHeight: 1.2, color: lit || read ? C.text : C.dim}}>{h}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </In>
      {S.on('fish') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(700,${282 - 10 * Math.sin(S.f / 9)}) scale(${S.sp('fish')})`}><Fish s={1.6} /></g>
          <text x={770} y={262 - 10 * Math.sin(S.f / 9)} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={60} opacity={S.lin('fish', 10)}>?</text>
        </svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 A theory of pairings
const BIJ = `theory Bijection
  type t
  type u
  function of t : u
  function to_ u : t
  axiom To_of : forall x : t. to_ (of x) = x
  axiom Of_to : forall y : u. of (to_ y) = y
end`;
const BX = 100, BY = 280, BS = 28;
const BG = codeGeo(BX, BY, BS);
const TI = 1250, UI = 1620;
const DY = (k: number) => 430 + k * 90;
type P2 = [number, number];
const quad = (a: P2, c: P2, b: P2, t: number): P2 => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
const lane = (a: P2, b: P2, up: boolean): [P2, P2, P2] => [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (up ? -110 : 110)], b];
const Boat: React.FC<{p: P2; c: string}> = ({p, c}) => (
  <g transform={`translate(${p[0]},${p[1]})`}>
    <path d="M-34,-4 L34,-4 L22,16 L-22,16 Z" fill={C.slate} stroke={C.bg} strokeWidth={2} />
    <circle cx={0} cy={-18} r={13} fill={c} stroke={C.bg} strokeWidth={3} />
  </g>
);
export const S0102: React.FC = () => {
  const S = useS();
  const hl = S.on('other') ? [7] : S.on('started') ? [6] : S.on('back') ? [5] : S.on('of') ? [4] : S.on('abstract') ? [2, 3] : [];
  const L1 = lane([TI, DY(1)], [UI, DY(0)], true), L2 = lane([UI, DY(0)], [TI, DY(1)], false);
  const L3 = lane([UI, DY(3)], [TI, DY(4)], false), L4 = lane([TI, DY(4)], [UI, DY(3)], true);
  const a = S.ease('of', 34, 4), b = S.ease('back', 34, 4);
  const c1 = S.ease('other', 30, 4), c2 = S.ease('other', 30, 40);
  let boat: P2 | null = null;
  if (S.on('other')) boat = c1 < 1 ? quad(...L3, c1) : quad(...L4, c2);
  else if (S.on('back')) boat = quad(...L2, b);
  else if (S.on('of')) boat = quad(...L1, a);
  const blink = S.on('keyword') && S.f < S.at('keyword', 40) ? (Math.floor((S.f - S.at('keyword')) / 7) % 2 === 0 ? 1 : 0.15) : 0;
  const pathD = (l: [P2, P2, P2]) => `M${l[0][0]},${l[0][1]} Q${l[1][0]},${l[1][1]} ${l[2][0]},${l[2][1]}`;
  const ring = (k: string, p: P2) => S.on(k, 70) ? <circle cx={p[0]} cy={p[1]} r={26 + 4 * Math.sin((S.f - S.at(k)) / 5)} fill="none" stroke={W.proved} strokeWidth={5} opacity={S.lin(k, 10, 70)} /> : null;
  return (
    <>
      <H color={C.violet}>A theory of pairings</H>
      <Code code={BIJ} size={BS} hl={hl} hlColor={C.teal} w={820} style={{position: 'absolute', left: BX, top: BY}} />
      {blink ? <div style={{position: 'absolute', left: BG.colX(13) - 2, top: BG.lineY(5), width: BG.cw + 4, height: BG.lh, border: `3px solid ${C.gold}`, borderRadius: 4, opacity: blink}} /> : null}
      <Svg>
        <g opacity={S.lin('abstract', 14)}>
          {[[TI - 90, 't'], [UI + 90, 'u']].map(([x, n]) => (
            <g key={n as string}>
              <ellipse cx={x as number} cy={610} rx={122} ry={270} fill={rgba(C.teal, 0.1)} stroke={rgba(C.teal, 0.6)} strokeWidth={3} />
              <text x={x as number} y={312} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontWeight={700} fontSize={44}>{n}</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4].map(k => (
            <g key={k}>
              <circle cx={TI - 66} cy={DY(k)} r={14} fill={C.slate} /><rect x={TI - 46} y={DY(k) - 6} width={46} height={12} rx={4} fill={rgba(C.slate, 0.6)} />
              <circle cx={UI + 66} cy={DY(k)} r={14} fill={C.slate} /><rect x={UI} y={DY(k) - 6} width={46} height={12} rx={4} fill={rgba(C.slate, 0.6)} />
            </g>
          ))}
        </g>
        {S.on('of') ? <path d={pathD(L1)} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="12 10" opacity={S.lin('of', 10)} /> : null}
        {S.on('of') ? <text x={1405} y={DY(0) - 70} textAnchor="middle" fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={S.lin('of', 10)}>of</text> : null}
        {S.on('back') ? <path d={pathD(L2)} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="12 10" opacity={S.lin('back', 10)} /> : null}
        {S.on('back') ? <text x={1405} y={DY(1) + 74} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={32} opacity={S.lin('back', 10)}>to_</text> : null}
        {S.on('other') ? <path d={pathD(L3)} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="12 10" opacity={S.lin('other', 10)} /> : null}
        {S.on('other') ? <path d={pathD(L4)} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="12 10" opacity={S.lin('other', 10, 36)} /> : null}
        {ring('started', [TI, DY(1)])}
        {S.on('other', 70) ? <circle cx={UI} cy={DY(3)} r={26} fill="none" stroke={W.proved} strokeWidth={5} opacity={S.lin('other', 10, 70)} /> : null}
        {boat ? <Boat p={boat} c={S.on('other') ? C.violet : C.gold} /> : null}
      </Svg>
      <Lbl at="started" d={60} x={TI - 190} y={DY(1) - 78} w={200} s={26} c={W.proved} wt={700} center>same dock</Lbl>
      <Lbl at="other" d={70} x={UI - 10} y={DY(3) + 34} w={200} s={26} c={W.proved} wt={700} center>same dock</Lbl>
      <Illus x={TI - 160} y={930} at="abstract" />
    </>
  );
};

// ---------------------------------------------------------------- S0103 The cast
const CAST = `type house  = H1 | H2 | H3 | H4 | H5
type color  = Blue | Green | Red | White | Yellow
type person = Dane | Englishman | German | Norwegian | Swede
type drink  = Beer | Coffee | Milk | Tea | Water
type cigar  = Blend | BlueMaster | Dunhill | PallMall | Prince
type pet    = Birds | Cats | Dogs | Fish | Horse`;
const CAST_CUES = ['house', 'color', 'person', 'drink', 'cigar', 'pet'];
export const S0103: React.FC = () => {
  const S = useS();
  const n = CAST_CUES.filter(k => S.on(k)).length;
  const cur = n - 1;
  return (
    <>
      <H color={C.violet}>The cast</H>
      <In at="cast" x={56} y={380}>
        <Code code={CAST} size={24} title="theory Einstein" show={Math.max(0.001, n / 6)} hl={cur >= 0 ? [cur + 1] : []} hlColor={C.violet} w={950} />
      </In>
      {CAST_CUES.map((k, i) => {
        if (!S.on(k)) return null;
        const p = S.sp(k, 0, {damping: 11});
        const [name, vals] = TYPES[i];
        return (
          <div key={k} style={{position: 'absolute', left: 1130, top: 262 + i * 122, width: 710, height: 106, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -70}px)`, color: C.text}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#2a2f4a', border: `3px solid ${i === cur ? C.violet : C.line}`,
              backgroundImage: `radial-gradient(${rgba('#000000', 0.45)} 3px, transparent 3.5px)`, backgroundSize: '22px 22px'}} />
            <div style={{position: 'absolute', left: -96, top: 34, width: 86, textAlign: 'right', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet}}>{name}</div>
            {vals.map((v, j) => (
              <div key={v} style={{position: 'absolute', left: 10 + j * 140, top: 8, width: 130, textAlign: 'center'}}>
                <div style={{width: 26, height: 26, margin: '6px auto 8px', borderRadius: '50%', background: C.gold, boxShadow: '0 4px 6px rgba(0,0,0,0.5)'}} />
                <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{v}</div>
              </div>
            ))}
          </div>
        );
      })}
      <Illus x={1130} y={1004 - 12} at="house" />
    </>
  );
};

// ---------------------------------------------------------------- S0104 Cloning a theory
const CLONES = `clone Bijection as Color with type t = house,  type u = color
clone Bijection as Owner with type t = house,  type u = person
clone Bijection as Drink with type t = person, type u = drink
clone Bijection as Cigar with type t = person, type u = cigar
clone Bijection as Pet   with type t = person, type u = pet`;
const SMALL = [['Owner', 'house', 'person'], ['Drink', 'person', 'drink'], ['Cigar', 'person', 'cigar'], ['Pet', 'person', 'pet']];
const STRIP = {x: 100, y: 520, w: 1720, h: 170};
const SM = (k: number) => ({x: 100 + k * 436, y: 760, w: 412, h: 190});
const g = (t: string) => <span style={{color: W.proved, fontWeight: 700}}>{t}</span>;
/** The roller: a cylinder whose surface is the Bijection card, rolled with uvTranslate. */
const RP = 6 * 24 * 1.15 + 8; // one texture block (6 lines) in px
const Roller: React.FC<{x: number; y: number; h: number; turn: number; o: number}> = ({x, y, h, turn, o}) => {
  const hh = h + 36, hf = 3 * hh;
  const shift = ((turn * 260) % RP) / hf;
  return (
    <div style={{position: 'absolute', left: x - 60, top: y - 18, width: 120, height: hh, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 120, height: hh, overflow: 'hidden'}}>
        <Fx y={-hh} w={120} h={hf} effects={[uvTranslate({u: 0, v: shift})]}>
          <div style={{width: 120, height: hf, background: '#20284a', overflow: 'hidden'}}>
            {Array.from({length: Math.ceil(hf / RP) + 1}, (_, r) => (
              <div key={r} style={{height: RP, boxSizing: 'border-box', fontFamily: MONO, fontSize: 24, lineHeight: 1.15, color: C.slate, whiteSpace: 'pre', padding: '4px 6px'}}>{BIJ.split('\n').slice(1, 7).map(l => l.trim().slice(0, 9)).join('\n')}</div>
            ))}
          </div>
        </Fx>
      </div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(90deg, rgba(0,0,0,0.55), rgba(255,255,255,0.08) 45%, rgba(0,0,0,0.6))', border: `3px solid ${C.slate}`}} />
      <div style={{position: 'absolute', left: 54, top: -26, width: 12, height: 26, background: C.slate, borderRadius: 4}} />
    </div>
  );
};
export const S0104: React.FC = () => {
  const S = useS();
  const p0 = S.ease('clones', 110, 8);
  const passes = [0, 1, 2, 3].map(k => S.ease('more', 34, 4 + k * 34));
  // where is the roller?
  let r = {x: STRIP.x + STRIP.w * p0, y: STRIP.y, h: STRIP.h, turn: p0 * 3, o: S.lin('clones', 10) * (1 - S.lin('clones', 10, 120))};
  passes.forEach((p, k) => {
    if (S.on('more', 4 + k * 34) && p < 1) { const s = SM(k); r = {x: s.x + s.w * p, y: s.y, h: s.h, turn: p * 1.2, o: 1}; }
  });
  if (S.on('more', 4 + 4 * 34)) r.o = 0;
  const shown = 1 + passes.filter((p, k) => S.on('more', 4 + k * 34)).length;
  const clip = (p: number) => `inset(0 ${(1 - p) * 100}% 0 0)`;
  return (
    <>
      <H color={C.violet}>Cloning a theory</H>
      {/* what has to be said, before the clone says it */}
      {S.lin('clones', 10) < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - S.lin('clones', 10), color: C.text}}>
          {[['house', 480, 10], ['color', 1120, 22]].map(([n, x, d]) => (
            <div key={n as string} style={{position: 'absolute', left: x as number, top: 440, width: 320, height: 130, borderRadius: 18, border: `3px solid ${C.violet}`, background: 'rgba(160,120,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.text, opacity: S.lin(0, 12, d as number)}}>{n}</div>
          ))}
          <Svg>
            {[[480, 1, 70], [530, -1, 140]].map(([y, dir, d]) => {
              const p = S.ease(0, 18, d), x0 = dir > 0 ? 820 : 1100, x1 = x0 + dir * 280 * p, c = dir > 0 ? C.gold : C.teal;
              return p > 0 ? <g key={y} stroke={c} fill="none" strokeWidth={5} strokeLinecap="round"><line x1={x0} y1={y} x2={x1} y2={y} /><path d={`M${x1 - dir * 18},${y - 13} L${x1},${y} L${x1 - dir * 18},${y + 13}`} /></g> : null;
            })}
          </Svg>
          <div style={{position: 'absolute', left: 480, top: 600, width: 960, textAlign: 'center', fontFamily: FONT, fontSize: 32, color: C.dim, opacity: S.lin(0, 12, 70)}}>each house, one colour · each colour, one house</div>
        </div>
      ) : null}
      <In at="clones" x={100} y={250}>
        <Code code={CLONES} size={24} show={S.on('clones') ? shown / 5 : 0.001} hl={[shown]} hlColor={C.violet} w={1060} />
      </In>
      <div style={{position: 'absolute', left: STRIP.x, top: STRIP.y, width: STRIP.w, height: STRIP.h, borderRadius: 12, border: `2px dashed ${C.line}`, opacity: S.lin('clones', 10)}} />
      <div style={{position: 'absolute', left: STRIP.x, top: STRIP.y, width: STRIP.w, height: STRIP.h, clipPath: clip(p0), borderRadius: 12, background: '#e9e4d6', color: '#1b2140', padding: '18px 30px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.45, whiteSpace: 'pre', color: '#1b2140'}}>
          <div>{'Color.of  : '}{g('house')}{' → '}{g('color')}{'        Color.to_ : '}{g('color')}{' → '}{g('house')}</div>
          <div>{'axiom Color.To_of : forall x : '}{g('house')}{'. Color.to_ (Color.of x) = x'}</div>
          <div>{'axiom Color.Of_to : forall y : '}{g('color')}{'. Color.of (Color.to_ y) = y'}</div>
        </div>
      </div>
      <Lbl at="result" x={STRIP.x} y={STRIP.y + STRIP.h + 12} s={26} c={C.dim}>two new functions and two new axioms, with t and u replaced</Lbl>
      {SMALL.map(([n, t, u], k) => {
        const s = SM(k);
        return (
          <React.Fragment key={n}>
            <div style={{position: 'absolute', left: s.x, top: s.y, width: s.w, height: s.h, borderRadius: 12, border: `2px dashed ${C.line}`, opacity: S.lin('more', 10)}} />
            <div style={{position: 'absolute', left: s.x, top: s.y, width: s.w, height: s.h, clipPath: clip(passes[k]), borderRadius: 12, background: '#e9e4d6', padding: '14px 18px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.5, whiteSpace: 'pre', color: '#1b2140'}}>
                <div style={{fontWeight: 700}}>{n}</div>
                <div>{`${n}.of  : `}{g(t)}{' → '}{g(u)}</div>
                <div>{`${n}.to_ : `}{g(u)}{' → '}{g(t)}</div>
                <div style={{color: '#5a6080'}}>+ 2 axioms</div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
      {r.o > 0 ? <Roller {...r} /> : null}
      <Illus x={1606} y={460} at="clones" />
    </>
  );
};

// ---------------------------------------------------------------- S0105 Pause: who is left of whom
export const LEFTOF_CODE = `predicate leftof (h1 h2 : house) =
  match h1, h2 with
  | H1, H2
  | H2, H3
  | H3, H4
  | H4, H5 -> true
  | _      -> false
  end`;
export const GRID = {x: 990, y: 330, c: 92, g: 8};
export const gx = (j: number) => GRID.x + j * (GRID.c + GRID.g);
export const gy = (i: number) => GRID.y + i * (GRID.c + GRID.g);
export const BIN = {x: 1530, y: 600, w: 280, h: 300};
export const GridFrame: React.FC = () => (
  <>
    {[0, 1, 2, 3, 4].map(j => <div key={'c' + j} style={{position: 'absolute', left: gx(j), top: GRID.y - 44, width: GRID.c, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{`H${j + 1}`}</div>)}
    {[0, 1, 2, 3, 4].map(i => <div key={'r' + i} style={{position: 'absolute', left: GRID.x - 70, top: gy(i) + 28, width: 60, textAlign: 'right', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{`H${i + 1}`}</div>)}
    <div style={{position: 'absolute', left: GRID.x + 160, top: GRID.y - 92, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.teal}}>h2 →</div>
    <div style={{position: 'absolute', left: GRID.x - 138, top: GRID.y + 220, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.teal, transform: 'rotate(90deg)'}}>h1 →</div>
  </>
);
export const Sq: React.FC<{i: number; j: number; c: string; a: number; o?: number; dx?: number; dy?: number; s?: number}> = ({i, j, c, a, o = 1, dx = 0, dy = 0, s = 1}) => (
  <div style={{position: 'absolute', left: gx(j) + dx, top: gy(i) + dy, width: GRID.c, height: GRID.c, borderRadius: 10, background: rgba(c, a), border: `2px solid ${rgba(c, Math.min(1, a + 0.4))}`, opacity: o, transform: `scale(${s})`}} />
);
export const Bin: React.FC<{o: number; count?: number | null}> = ({o, count}) => (
  <div style={{position: 'absolute', left: BIN.x, top: BIN.y, width: BIN.w, height: BIN.h, opacity: o}}>
    <svg width={BIN.w} height={BIN.h} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M10,40 L40,${BIN.h - 6} L${BIN.w - 40},${BIN.h - 6} L${BIN.w - 10},40`} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={5} strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 0, width: BIN.w, top: 90, textAlign: 'center', fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.slate}}>_</div>
    {count !== undefined && count !== null ? <div style={{position: 'absolute', left: 0, width: BIN.w, top: 0, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.gold}}>{count}</div> : null}
  </div>
);
const LG = codeGeo(100, 300, 28);
export const S0105: React.FC = () => {
  const S = useS();
  const dimO = S.on('under') ? 1 - 0.6 * S.lin('under', 14) : 1;
  const hl = S.on('under') ? [7] : S.on('four') ? [3, 4, 5, 6] : [];
  return (
    <>
      <H color={C.violet}>Who is left of whom</H>
      <Code code={LEFTOF_CODE} size={28} hl={hl} hlColor={S.on('under') ? C.slate : W.proved} w={690} style={{position: 'absolute', left: 100, top: 300}} />
      {S.on('or') ? [4, 5, 6].map(n => <div key={n} style={{position: 'absolute', left: LG.colX(2) - 4, top: LG.lineY(n) + 2, width: LG.cw + 8, height: LG.lh - 4, borderRadius: 6, background: rgba(C.gold, 0.35 * S.lin('or', 10)), boxShadow: `0 0 18px ${rgba(C.gold, 0.8 * S.lin('or', 10))}`}} />) : null}
      <GridFrame />
      {[0, 1, 2, 3, 4].flatMap(i => [0, 1, 2, 3, 4].map(j => {
        const k = LEFTOF.findIndex(([a, b]) => a === i && b === j);
        if (k >= 0) return <Sq key={`${i}${j}`} i={i} j={j} c={S.on('four', k * 9) ? W.proved : C.slate} a={S.on('four', k * 9) ? 0.55 : 0.12} s={S.on('four', k * 9) ? 1 + 0.12 * Math.sin(Math.PI * S.lin('four', 10, k * 9)) : 1} />;
        return <Sq key={`${i}${j}`} i={i} j={j} c={C.slate} a={0.12} o={dimO} />;
      }))}
      <Bin o={S.lin('under', 14)} />
      <Illus x={GRID.x - 70} y={GRID.y + 5 * (GRID.c + GRID.g) + 12} at="four" />
      <Ring x={1670} y={380} />
    </>
  );
};
