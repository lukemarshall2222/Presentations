// Chapter 1, second half: neighbours, hints as axioms, the goal, the solution (S0106-S0109).
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, In, T, H, rgba, useS, interpolate, CL} from '../kit';
import {W, Code, Fx, Illus, GoalChip} from '../series';
import {Lbl, codeGeo, Fish, House, houseX, lerp} from './_m';
import {GRID, gx, gy, BIN, GridFrame, Sq, Bin} from './b';
import {LEFTOF, WILDCARD, LOOSE_SOLUTIONS, SOLUTION, SPACE_TXT} from '../model';

// ---------------------------------------------------------------- S0106 Twenty-one, and a reading made precise
const NB_CODE = `predicate rightof (h1 h2 : house) =
  leftof h2 h1
predicate neighbour (h1 h2 : house) =
  leftof h1 h2 \\/ rightof h1 h2`;
const REST: [number, number][] = [];
for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (!LEFTOF.some(([a, b]) => a === i && b === j)) REST.push([i, j]);
if (REST.length !== WILDCARD) throw new Error('S0106: wildcard squares');
const FALL = 26, STAG = 2.6;
export const S0106: React.FC = () => {
  const S = useS();
  const t0 = S.at('n21');
  const landed = REST.filter((_, n) => S.f >= t0 + n * STAG + FALL).length;
  const snowO = interpolate(S.f, [t0, t0 + 12, t0 + 80, t0 + 110], [0, 1, 1, 0], CL);
  const mir = S.ease('rightof', 24);
  const nb = S.on('neighbour') ? 1 + 0.1 * Math.sin(Math.PI * S.lin('neighbour', 14)) : 1;
  const hl = S.on('neighbour') ? [3, 4] : S.on('rightof') ? [1, 2] : [];
  return (
    <>
      <H color={C.violet}>Twenty-one, and a reading made precise</H>
      <Code code={NB_CODE} size={28} hl={hl} hlColor={C.violet} w={690} style={{position: 'absolute', left: 100, top: 300}} />
      <GridFrame />
      {[0, 1, 2, 3, 4].flatMap(i => [0, 1, 2, 3, 4].map(j => <Sq key={`g${i}${j}`} i={i} j={j} c={C.slate} a={0.05} />))}
      {LEFTOF.map(([i, j]) => <Sq key={`l${i}${j}`} i={i} j={j} c={W.proved} a={0.55} s={nb} />)}
      {S.on('rightof') ? LEFTOF.map(([i, j]) => (
        <Sq key={`r${i}${j}`} i={i} j={j} c={C.amber} a={0.55} s={nb} dx={(gx(i) - gx(j)) * mir} dy={(gy(j) - gy(i)) * mir} o={S.lin('rightof', 6)} />
      )) : null}
      {REST.map(([i, j], n) => {
        const p = interpolate(S.f, [t0 + n * STAG, t0 + n * STAG + FALL], [0, 1], CL);
        if (p >= 1) return null;
        const tx = BIN.x + BIN.w / 2 - GRID.c / 2 - gx(j) + ((n % 5) - 2) * 18, ty = BIN.y + 150 - gy(i);
        const e = p * p;
        return <Sq key={`f${i}${j}`} i={i} j={j} c={C.slate} a={0.12 + 0.1 * p} o={1 - 0.6 * e} s={1 - 0.55 * e}
          dx={tx * (0.15 * p + 0.85 * e) + 26 * p * (1 - p) * Math.sin(p * 6 + n)} dy={ty * e} />;
      })}
      {snowO > 0.001 ? (
        <Fx x={880} y={250} w={960} h={700} style={{pointerEvents: 'none'}} effects={[snowFall({time: (S.f - t0) / 30, flakes: 1400, size: 8, speed: 90, wind: 10, color: '#c9d4ff', opacity: 0.85 * snowO, seed: 7})]}>
          <div style={{width: 960, height: 700}} />
        </Fx>
      ) : null}
      <Bin o={1} count={S.on('n21') ? landed : null} />
      <Lbl at="neighbour" d={10} x={GRID.x} y={GRID.y + 506} w={500} s={28} c={C.text}>
        neighbour: <span style={{color: W.proved}}>4</span> + <span style={{color: C.amber}}>4</span> = 8 squares
      </Lbl>
      <Lbl at="immediately" x={100} y={560} w={690} s={28} c={C.gold}>leftof = immediately to the left</Lbl>
      <In at="seven" x={100} y={900} w={1720}>
        <div style={{display: 'flex', gap: 24, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, color: C.text}}>
          <span>hint 4 read loosely: <b style={{color: C.amber}}>{LOOSE_SOLUTIONS} solutions</b></span>
          <span style={{color: C.dim}}>·</span>
          <span>read as written: <b style={{color: W.proved}}>1</b></span>
          <span style={{fontSize: 24, fontStyle: 'italic', color: C.dim}}>checked by brute force</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0107 Hints as axioms
const HINTS_CODE = `theory EinsteinHints
  use Einstein
  axiom Hint1: Color.of (Owner.to_ Englishman) = Red
  ...
  axiom Hint15:
    neighbour (Owner.to_ (Cigar.to_ Blend)) (Owner.to_ (Drink.to_ Water))
end`;
type Gl = {en: string; ml: string; sub?: string};
const G1: Gl[] = [{en: 'The Englishman', ml: 'Englishman'}, {en: 'lives in', ml: 'Owner.to_ …', sub: 'his house'}, {en: 'a red house', ml: 'Color.of (…) = Red'}];
const G15: Gl[] = [{en: 'The man who smokes Blends', ml: 'Owner.to_ (Cigar.to_ Blend)'}, {en: 'has a neighbour', ml: 'neighbour'}, {en: 'who drinks water', ml: 'Owner.to_ (Drink.to_ Water)'}];
const Gloss: React.FC<{g: Gl[]; at: string; o: number}> = ({g, at, o}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: 100, top: 270, width: 1720, display: 'flex', justifyContent: 'center', gap: 56, opacity: o, color: C.text}}>
      {g.map((p, k) => {
        const u = S.ease(at, 14, 6 + k * 16), r = S.ease(at, 18, 14 + k * 16);
        return (
          <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 600, color: C.text, paddingBottom: 6, backgroundImage: `linear-gradient(${C.gold}, ${C.gold})`, backgroundSize: `${u * 100}% 4px`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 100%'}}>{p.en}</div>
            <div style={{marginTop: 18, opacity: r, transform: `translateY(${(1 - r) * 34}px)`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, whiteSpace: 'pre'}}>{p.ml}</div>
            {p.sub ? <div style={{marginTop: 4, opacity: r, fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim}}>{p.sub}</div> : null}
          </div>
        );
      })}
    </div>
  );
};
const H1LINE = 'Color.of (Owner.to_ Englishman) = Red';
const H1S = 44, H1X = 960 - (H1LINE.length * H1S * 0.6) / 2, H1Y = 500;
const NEST = [[20, 30, 'the Englishman'], [10, 30, 'his house'], [0, 31, "that house's colour"]] as const;
export const S0107: React.FC = () => {
  const S = useS();
  const o1 = 1 - S.lin('last', 12);
  const hl = S.on('last') ? [5, 6] : S.on('becomes') ? [3] : [];
  return (
    <>
      <H color={C.violet}>Hints as axioms</H>
      {S.on('becomes') ? <Gloss g={G1} at="becomes" o={o1} /> : (
        <div style={{position: 'absolute', left: 100, top: 270, width: 1720, textAlign: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 600, color: C.text}}>The Englishman lives in a red house</div>
      )}
      {S.on('inside') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, opacity: o1}}>
          {NEST.map(([a, b, lab], k) => {
            const p = S.ease('inside', 12, k * 22);
            const pad = 8 + k * 10;
            return (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: H1X + a * H1S * 0.6 - pad, top: H1Y - pad, width: (b - a) * H1S * 0.6 + 2 * pad, height: H1S * 1.38 + 2 * pad,
                  borderRadius: 12, border: `3px solid ${[C.gold, C.teal, C.violet][k]}`, background: rgba([C.gold, C.teal, C.violet][k], 0.08), opacity: p}} />
              </React.Fragment>
            );
          })}
          <div style={{position: 'absolute', left: 0, width: 1920, top: H1Y + 104, display: 'flex', justifyContent: 'center', gap: 18, fontFamily: FONT, fontSize: 30, fontWeight: 700}}>
            {NEST.map(([, , lab], k) => <span key={k} style={{color: [C.gold, C.teal, C.violet][k], opacity: S.ease('inside', 12, k * 22), whiteSpace: 'nowrap'}}>{`${k ? '→  ' : ''}${lab}`}</span>)}
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: H1X, top: H1Y, fontFamily: MONO, fontSize: H1S, whiteSpace: 'pre', color: C.text, opacity: S.lin('inside', 10, -8) * o1}}>{H1LINE}</div>
      {S.on('last') ? <Gloss g={G15} at="last" o={S.lin('last', 12, 6)} /> : null}
      <In at={0} x={100} y={690}>
        <Code code={HINTS_CODE} size={24} hl={hl} hlColor={C.teal} w={1720} />
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0108 The goal
const PROBLEM = `theory Problem
  use Einstein
  use EinsteinHints
  goal G: Pet.to_ Fish = German
end`;
const PROVE = `$ why3 prove -P alt-ergo einstein.why
einstein.why Problem G: Valid (1.27s, 989 steps)`;
const SX = houseX(560, 110, 40), SG = 470;
const PG = codeGeo(100, 560, 28);
export const S0108: React.FC = () => {
  const S = useS();
  const sw = S.ease('fish', 50);
  const fx = lerp(380, SX(3) + 55, sw), fy = lerp(300, 330, sw) - 26 * Math.sin(Math.PI * sw) + 6 * Math.sin(S.f / 8) * (1 - sw);
  return (
    <>
      <H color={C.violet}>The goal</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2, 3, 4].map(i => <House key={i} x={SX(i)} y={SG} w={110} h={110} fill={i === 3 && S.on('fish', 50) ? '#46507e' : '#323c66'} />)}
        {[0, 1, 2, 3, 4].map(i => <text key={'t' + i} x={SX(i) + 55} y={SG + 34} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontWeight={700} fontSize={24}>{`H${i + 1}`}</text>)}
        <g transform={`translate(${fx},${fy})`}><Fish s={1.2} /></g>
        <text x={fx + 34} y={fy - 22} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={44} opacity={1 - S.lin('fish', 10)}>?</text>
      </svg>
      <In at="fish" d={46} x={SX(3) - 12} y={SG - 92} w={134} from="pop">
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 8, padding: "1px 0"}}>German</div>
      </In>
      <Illus x={1340} y={430} />
      <Code code={PROBLEM} size={28} hl={S.on('fish') ? [4] : []} hlColor={C.gold} w={760} style={{position: 'absolute', left: 100, top: 560}} />
      <div style={{position: 'absolute', left: 900, top: PG.lineY(4) - 8}}><GoalChip name="G" status="proved" from="pending" at="valid" size={32} word /></div>
      <In at="valid" d={6} x={100} y={820}>
        <Code code={PROVE} lang="shell" size={28} tag="example output" w={1000} />
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0109 Can we trust it?
const COLOR_HEX: Record<string, string> = {Yellow: '#e8c547', Blue: '#4f7fe0', Red: '#d9534f', Green: '#4fb37a', White: '#e8ecf5'};
const THREAD = [C.violet, C.teal, C.gold, C.blue, C.red];
const CL0 = 330, CW = 298, RY0 = 470, RH = 92;
export const S0109: React.FC = () => {
  const S = useS();
  const cOut = 1 - S.lin('billion', 12);
  const one = S.ease('one', 16);
  const top = S.ease('init', 20);
  const weave = (k: number) => S.ease('init', 22, 6 + k * 5);
  const col4 = S.ease('four', 14);
  return (
    <>
      <H color={C.violet}>Can we trust it?</H>
      {S.on('contra') && cOut > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: cOut}}>
          {[["Hint A", 'the Englishman lives in the red house'], ['Hint B', "the Englishman's house is not red"]].map(([k, t], i) => (
            <In key={k} at="contra" d={i * 6} x={330 + i * 660} y={360} w={600}>
              <div style={{padding: '18px 24px', borderRadius: 14, background: C.panel, border: `3px solid ${S.on('contra', 22) && Math.floor((S.f - S.at('contra', 22)) / 6) % 2 === 0 ? W.invalid : C.line}`, color: C.text}}>
                <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: W.invalid, letterSpacing: 2}}>{k.toUpperCase()}</div>
                <div style={{fontFamily: FONT, fontSize: 30, color: C.text}}>{t}</div>
              </div>
            </In>
          ))}
          <div style={{position: 'absolute', left: 330, top: 590, width: 1260, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20, opacity: S.lin('contra', 10, 30)}}>
            {['G', 'Q1', 'Q2', 'Q3', 'false', 'P', 'not G'].map(n => <GoalChip key={n} name={n} status="proved" from="pending" at={S.at('contra', 46)} size={32} />)}
          </div>
          <Lbl at="contra" d={50} x={330} y={710} w={1260} s={28} c={C.dim} center>from contradictory axioms, every goal is “proved”</Lbl>
          <Illus x={330} y={300} t="illustration of a contradiction" at="contra" />
        </div>
      ) : null}
      {S.on('billion') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(400, 232, top), textAlign: 'center', opacity: S.lin('billion', 12), transform: `scale(${1 - 0.35 * top})`, transformOrigin: '50% 0'}}>
          <div style={{position: 'relative', height: 120}}>
            <div style={{position: 'absolute', left: 0, right: 0, fontFamily: MONO, fontSize: 96, fontWeight: 700, color: C.gold, opacity: 1 - one, transform: `scale(${1 - 0.5 * one})`}}>{SPACE_TXT}</div>
            <div style={{position: 'absolute', left: 0, right: 0, fontFamily: MONO, fontSize: 110, fontWeight: 700, color: W.proved, opacity: one, transform: `scale(${0.6 + 0.4 * one})`}}>1</div>
          </div>
        </div>
      ) : null}
      {S.on('billion') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(530, 322, top), textAlign: 'center', fontFamily: FONT, fontSize: 28, color: C.dim, opacity: S.lin('billion', 12)}}>
          {S.on('one') ? 'assignment satisfies all fifteen hints' : 'ways to pair everything up: 120 orders for each of 5 attributes'} · <i>checked by brute force</i>
        </div>
      ) : null}
      {S.on('init') ? (
        <>
          {[0, 1, 2, 3, 4].map(h => <div key={h} style={{position: 'absolute', left: CL0 + h * CW, top: RY0 - 50, width: CW, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: h === 3 && col4 > 0 ? C.gold : C.dim, opacity: top}}>{`H${h + 1}`}</div>)}
          <Fx x={CL0} y={RY0} w={5 * CW} h={5 * RH} effects={[flannel({amount: 0.4, size: 64, softness: 0.3, baseColor: '#2a3360', stripeColor: '#0d1226'})]}>
            <div style={{position: 'relative', width: 5 * CW, height: 5 * RH}}>
              {[0, 1, 2, 3, 4].map(r => <div key={'h' + r} style={{position: 'absolute', left: 0, top: r * RH + 14, height: RH - 28, width: `${weave(r) * 100}%`, background: rgba(THREAD[r], 0.75), borderRadius: 8}} />)}
              {[0, 1, 2, 3, 4].map(c => <div key={'v' + c} style={{position: 'absolute', left: c * CW + 20, top: 0, width: CW - 40, height: `${weave(5 + c) * 100}%`, background: rgba('#ffffff', 0.08), borderRadius: 8}} />)}
            </div>
          </Fx>
          {SOLUTION.map(([name, vals], r) => (
            <React.Fragment key={name}>
              <div style={{position: 'absolute', left: 100, top: RY0 + r * RH + 26, width: 210, textAlign: 'right', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: THREAD[r], opacity: weave(r)}}>{name}</div>
              {vals.map((v, h) => (
                <div key={v} style={{position: 'absolute', left: CL0 + h * CW, top: RY0 + r * RH + 22, width: CW, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, opacity: weave(r) * (h === 3 ? 1 : 1 - 0.35 * col4)}}>
                  {r === 0 ? <span style={{width: 24, height: 24, borderRadius: 6, background: COLOR_HEX[v], border: '2px solid #0a0f1f'}} /> : null}
                  <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, textShadow: '0 2px 4px #000'}}>{v}</span>
                </div>
              ))}
            </React.Fragment>
          ))}
          {col4 > 0 ? <div style={{position: 'absolute', left: CL0 + 3 * CW + 4, top: RY0 - 58, width: CW - 8, height: 5 * RH + 66, borderRadius: 16, border: `4px solid ${C.gold}`, opacity: col4, boxShadow: `0 0 30px ${rgba(C.gold, 0.4)}`}} /> : null}
        </>
      ) : null}
    </>
  );
};
