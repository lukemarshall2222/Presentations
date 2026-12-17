// Chapters 2 and 3: A class of types; Translation: pass the dictionary (S0201–S0303).
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring, Svg, Arrow, Chip, interpolate, CL} from '../kit';
import {DATA, TC, Star, DictCard, Slot, MiniCard, CopyGrid, HsLine, Hs, Ctx, Fx, Illus, Lab, Bool, lerp, clamp01, charW, hueOf, dictColor} from '../motifs';

const V = DATA.value;
const SERIF = 'Georgia, "Times New Roman", serif';
const Reading: React.FC<{x: number; y: number; w?: number; o?: number; s?: number; children?: React.ReactNode}> = ({x, y, w, o = 1, s = 32, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, fontFamily: SERIF, fontStyle: 'italic', fontSize: s, color: C.slate, lineHeight: 1.3}}>{children}</div>
);

// ================================================================ S0201 Class and instance
const CLASS_NUM = `class Num a where
  (+), (*) :: a -> a -> a
  negate   :: a -> a`;
const inst = (t: string) => `instance Num ${t} where
  (+)    = add${t}
  (*)    = mul${t}
  negate = neg${t}`;
/** Two rows of tokens aligned column by column: the class's method type, and the instance's binding type. */
const Align: React.FC<{x: number; y: number; name: string; top: string; bind: string; bot: string; p: number; color: string; s?: number}> = ({x, y, name, top, bind, bot, p, color, s = 30}) => {
  const tt = top.split(' '), bt = bot.split(' ');
  const colW = tt.map((t, i) => Math.max(t.length, bt[i].length) * charW(s) + 22);
  const LX = 300;  // left gutter for the names
  let cx = x + LX;
  const cols = colW.map(w => { const c = cx; cx += w; return c; });
  const tok = (t: string, k: number, row: number) => {
    const isA = t === 'a';
    const c = row === 0 ? (isA ? C.violet : C.dim) : (t === '->' ? C.dim : color);
    const merge = t === '->' ? Math.sin(clamp01((p - 0.45) / 0.3) * Math.PI) : 0;
    return <div key={row + '_' + k} style={{position: 'absolute', left: cols[k], top: y + row * 62, width: colW[k] - 22, textAlign: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, opacity: row === 0 ? 1 : clamp01(p * 2.2), textShadow: merge > 0 ? `0 0 ${16 * merge}px ${rgba(C.text, 0.9)}` : undefined}}>{t}</div>;
  };
  const conn = clamp01((p - 0.35) / 0.4);
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: LX - 20, textAlign: 'right', fontFamily: MONO, fontSize: s, fontWeight: 700, color: C.text}}>{name} ::</div>
      <div style={{position: 'absolute', left: x, top: y + 62, width: LX - 20, textAlign: 'right', fontFamily: MONO, fontSize: s, fontWeight: 700, color, opacity: clamp01(p * 2.2)}}>{bind} ::</div>
      {tt.map((t, k) => tok(t, k, 0))}
      {bt.map((t, k) => tok(t, k, 1))}
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        {tt.map((t, k) => t === 'a' && conn > 0 ? <line key={k} x1={cols[k] + (colW[k] - 22) / 2} y1={y + s * 1.25} x2={cols[k] + (colW[k] - 22) / 2} y2={y + s * 1.25 + (62 - s * 1.25 + 4) * conn} stroke={color} strokeWidth={3} /> : null)}
      </svg>
      <div style={{position: 'absolute', left: cx + 6, top: y + 58, fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.green, opacity: clamp01((p - 0.8) / 0.2)}}>✓</div>
    </>
  );
};

export const S0201: React.FC = () => {
  const S = useS();
  const fl = S.ease('float', 18);
  const ver = (k: number) => S.ease('verify', 26, 8 + k * 16);
  const verF = (k: number) => S.ease('float', 26, 6 + k * 12);
  const meth = [['(+)', 'add', '+'], ['(*)', 'mul', '*'], ['negate', 'neg', 'negate']];
  const nm = S.ease('naming', 16);
  return (
    <>
      <H color={C.blue}>Class and instance</H>
      <In at="class" x={100} y={260} w={780} from="left"><Hs x={0} y={0} w={780} s={32} code={CLASS_NUM} color={C.violet} /></In>
      <In at="reads" x={100} y={450} w={780} from="fade">
        <Reading x={0} y={0} w={780} s={30} o={1}>a type a belongs to class Num if (+), (*) and negate, of these types, are defined on it</Reading>
      </In>
      {S.on('inst') ? (
        <div style={{opacity: S.lin('inst', 12)}}>
          <Hs x={100} y={600} w={780} s={30} code={inst('Int')} color={C.blue} o={1 - fl} />
          {fl > 0 ? <Hs x={100} y={600} w={780} s={30} code={inst('Float')} color={C.green} o={fl} /> : null}
        </div>
      ) : null}
      {/* the checker lines the class's method types up with the instance's */}
      {S.on('verify') ? meth.map(([n, b, m], k) => {
        const yy = 290 + k * 190;
        const pI = ver(k), pF = verF(k);
        return (
          <div key={n} style={{opacity: S.lin('verify', 10, k * 16)}}>
            <div style={{opacity: 1 - fl}}><Align x={960} y={yy} name={n} top={DATA.method[`${m}@a`] ?? DATA.method['*@a']} bind={`${b}Int`} bot={DATA.method[`${m}@Int`]} p={pI} color={C.blue} /></div>
            {fl > 0 ? <div style={{opacity: fl}}><Align x={960} y={yy} name={n} top={DATA.method[`${m}@a`] ?? DATA.method['*@a']} bind={`${b}Float`} bot={DATA.method[`${m}@Float`]} p={pF} color={C.green} s={28} /></div> : null}
          </div>
        );
      }) : null}
      {/* naming: capitals for classes and type constructors, a small letter for type variables */}
      {nm > 0 ? (
        <div style={{position: 'absolute', left: 960, top: 880, opacity: nm, display: 'flex', gap: 46, alignItems: 'flex-end'}}>
          {[['Num', C.slate], ['Int', C.blue], ['Float', C.green], ['a', C.violet]].map(([t, c]) => (
            <div key={t} style={{fontFamily: MONO, fontSize: 48, fontWeight: 800, color: c}}>
              <span style={{borderBottom: `6px solid ${C.gold}`}}>{t[0]}</span>{t.slice(1)}
            </div>
          ))}
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, lineHeight: 1.3, paddingBottom: 6}}>capital: class or type<br />small: type variable</div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0202 One type for square
export const S0202: React.FC = () => {
  const S = useS();
  const base = C.violet;
  const dI = hueOf(C.blue) - hueOf(base), dF = hueOf(C.green) - hueOf(base);
  const deg = lerp(lerp(0, dI, S.ease('int', 18)), dF, S.ease('float', 18));
  const ch = S.at('char');
  const grey = S.ease(ch, 14, 50);
  const scan = interpolate(S.f, [ch + 8, ch + 44], [0, 2], CL);   // the highlight runs down the instance rows
  const inst = DATA.instances.Num as string[];
  const err = DATA.error["square 'x'"];
  const LX = 160, LY = 520, LW = 820, LH = 170;
  return (
    <>
      <H color={C.blue}>One type for square</H>
      <In at="def" x={LX} y={265} from="fade"><HsLine abs={false} t="square x = x * x" s={36} /></In>
      <In at="type" x={LX} y={340} from="left"><Ctx name="square" t={DATA.type.square} s={50} abs={false} /></In>
      <In at="type" d={12} x={LX} y={420} w={1100} from="fade"><Reading x={0} y={0} s={32}>for any type a in class Num, a to a</Reading></In>
      {/* one line, one shape, re-tinted for each instance by hue */}
      {S.on('int') ? (
        <div style={{opacity: S.lin('int', 10)}}>
          <Fx x={LX} y={LY} w={LW} h={LH} effects={[hue({degrees: deg})]}>
            <div style={{fontFamily: MONO, fontSize: 130, fontWeight: 800, color: base, lineHeight: `${LH}px`, opacity: 1 - grey}}>a -&gt; a</div>
          </Fx>
          {grey > 0 ? <div style={{position: 'absolute', left: LX, top: LY, fontFamily: MONO, fontSize: 130, fontWeight: 800, color: C.dim, lineHeight: `${LH}px`, opacity: grey * 0.8}}>a -&gt; a</div> : null}
        </div>
      ) : null}
      <In at="int" x={1120} y={540} from="right">
        <div style={{display: 'flex', gap: 18, alignItems: 'center'}}><HsLine abs={false} t="square 3" s={40} /><Lab x={0} y={0} s={30} c={C.dim} style={{position: 'relative'}}>::</Lab><Chip color={C.blue} size={34} mono solid>{DATA.term['square 3'].type}</Chip></div>
      </In>
      <In at="float" x={1120} y={620} from="right">
        <div style={{display: 'flex', gap: 18, alignItems: 'center'}}><HsLine abs={false} t="square 3.14" s={40} /><Lab x={0} y={0} s={30} c={C.dim} style={{position: 'relative'}}>::</Lab><Chip color={C.green} size={34} mono solid>{DATA.term['square 3.14'].type}</Chip></div>
      </In>
      {/* square 'x': the context reads down the declared instances and finds no Num Char */}
      <In at="char" x={1120} y={720} from="right"><HsLine abs={false} t="square 'x'" s={40} /></In>
      {S.on('char') ? (
        <div style={{position: 'absolute', left: LX, top: 760, opacity: S.lin('char', 10)}}>
          <Lab x={0} y={0} s={22}>declared instances</Lab>
          {inst.map((t, i) => {
            const lit = scan > i && scan < i + 1.2 ? 1 : 0;
            return <div key={t} style={{position: 'absolute', left: 0, top: 36 + i * 56, width: 360, boxSizing: 'border-box', padding: '6px 16px', borderRadius: 10, border: `2px solid ${lit ? C.gold : C.line}`, background: lit ? rgba(C.gold, 0.15) : rgba(C.panel2, 0.9), fontFamily: MONO, fontSize: 30, fontWeight: 700}}><span style={{color: C.slate}}>Num </span><span style={{color: TC[t]}}>{t}</span></div>;
          })}
        </div>
      ) : null}
      {S.on(ch, 46) ? (
        <div style={{position: 'absolute', left: 1120, top: 800, opacity: S.lin(ch, 10, 46)}}>
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.red}}>{err}</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginTop: 6}}>found at compile time, before anything runs</div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0203 One type, not eight
export const S0203: React.FC = () => {
  const S = useS();
  const fold = S.ease('one', 26);
  const GX = 100, GY = 290, CW = 262, CH = 100, GAP = 16;
  const DX = 1430, DY = 300;    // where the copies fold into a deck
  const pos = (i: number) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x0 = GX + col * (CW + GAP), y0 = GY + row * (CH + GAP);
    return {dx: (DX + i * 3 - x0) * fold, dy: (DY + i * 3 - y0) * fold, sc: 1};
  };
  const lit = [0, 1, 2].map(k => S.ease('abc', 10, -24 + k * 8));
  const leg = S.at('legal');
  const lift = S.ease(leg, 22, 10);
  const target = (DATA.versions as string[][]).findIndex(v => v.join() === DATA.term['squares (1, 2, 3.14)'].type.slice(1, -1));
  const lv = DATA.versions[target] as string[];
  return (
    <>
      <H color={C.blue}>One type, not eight</H>
      <In at="grid" x={GX} y={250} from="fade"><Lab x={0} y={0} s={22} style={{position: 'relative'}}>eight versions, without classes</Lab></In>
      {S.on('grid') ? <CopyGrid x={GX} y={GY} cw={CW} ch={CH} gap={GAP} s={20} shown={i => S.sp('grid', i * 2)} pos={pos} o={1 - 0.45 * fold} /> : null}
      <In at="one" d={14} x={GX} y={560} from="up">
        <Ctx name="squares" t={DATA.type.squares} s={44} ctxLit={lit} abs={false} />
      </In>
      <In at="one" d={22} x={GX} y={640} w={1300} from="fade"><Reading x={0} y={0} s={30}>for any types a, b and c in class Num</Reading></In>
      <In at="legal" x={GX} y={760} from="left"><HsLine abs={false} t="squares (1, 2, 3.14)" s={44} /></In>
      {S.on(leg, 10) ? (
        <>
          <div style={{position: 'absolute', left: lerp(DX + target * 3, 1000, lift), top: lerp(DY + target * 3, 740, lift), width: CW + 40, height: CH + 10, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.gold, 0.14), border: `2px solid ${C.gold}`, padding: '8px 12px', boxShadow: `0 0 24px ${rgba(C.gold, 0.5)}`}}>
            <div style={{fontFamily: MONO, fontSize: 18, fontWeight: 700}}>the instance used</div>
            <div style={{display: 'flex', gap: 8, marginTop: 8}}>{lv.map((t, k) => <span key={k} style={{fontFamily: MONO, fontSize: 17, fontWeight: 700, color: TC[t], border: `2px solid ${rgba(TC[t], 0.7)}`, borderRadius: 8, padding: '1px 7px'}}>{t}</span>)}</div>
          </div>
          <div style={{position: 'absolute', left: GX, top: 840, opacity: S.lin(leg, 10, 30), display: 'flex', gap: 16, alignItems: 'center'}}>
            <span style={{fontFamily: MONO, fontSize: 36, color: C.dim}}>::</span>
            <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 800}}>{DATA.term['squares (1, 2, 3.14)'].type.slice(1, -1).split(',').map((t: string, k: number, a: string[]) => <span key={k}><span style={{color: k === 0 ? C.text : C.text}}>{k === 0 ? '(' : ''}</span><span style={{color: TC[t]}}>{t}</span>{k < a.length - 1 ? ',' : ')'}</span>)}</span>
            <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.green, marginLeft: 12}}>legal</span>
          </div>
        </>
      ) : null}
    </>
  );
};

// ================================================================ S0301 A class becomes a dictionary
const TRANSL = `data NumD a = NumDict (a -> a -> a) (a -> a -> a) (a -> a)
add (NumDict a m n) = a
mul (NumDict a m n) = m
neg (NumDict a m n) = n`;
export const S0301: React.FC = () => {
  const S = useS();
  const WX = 100, WY = 280, WW = 880, WH = 400;
  const u = -0.5 * S.ease('slide', 46);
  const cardIn = (k: string, i: number) => S.ease(k, 16, 8 + i * 8);
  const cols = [{t: 'Int', at: 'inst', x: 1040}, {t: 'Float', at: 'float', x: 1460}];
  return (
    <>
      <H color={C.teal}>A class becomes a dictionary</H>
      {/* the window stays put; the program slides under it */}
      <In at="window" x={WX} y={WY} w={WW} h={WH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', background: '#0d1328', border: `3px solid ${C.slate}`}}>
          <Fx w={WW * 2} h={WH} effects={[uvTranslate({u})]}>
            <div style={{display: 'flex', width: WW * 2, height: WH}}>
              <div style={{width: WW, height: WH, boxSizing: 'border-box', padding: '36px 30px'}}>
                <Lab x={30} y={10} s={20} c={C.dim} style={{position: 'absolute'}}>with classes</Lab>
                <div style={{marginTop: 24}}>{CLASS_NUM.split('\n').map((l, i) => <HsLine key={i} abs={false} t={l} s={32} />)}</div>
              </div>
              <div style={{width: WW, height: WH, boxSizing: 'border-box', padding: '36px 22px', background: '#0b1a22'}}>
                <Lab x={WW + 22} y={10} s={20} c={C.teal} style={{position: 'absolute'}}>translated: no classes</Lab>
                <div style={{marginTop: 24}}>{TRANSL.split('\n').map((l, i) => <HsLine key={i} abs={false} t={l} s={i === 0 ? 23 : 28} style={{marginBottom: i === 0 ? 18 : 4}} />)}</div>
              </div>
            </div>
          </Fx>
        </div>
      </In>
      <In at="window" d={6} x={WX} y={WY + WH + 14} from="fade"><Lab x={0} y={0} s={22} style={{position: 'relative'}}>the window does not move; the program does</Lab></In>
      {/* instances become dictionary values */}
      {cols.map(({t, at, x}, ci) => S.on(at) ? (
        <div key={t} style={{opacity: S.lin(at, 10)}}>
          <Hs x={x} y={280} w={400} s={22} title={`instance Num ${t}`} code={`(+)    = add${t}\n(*)    = mul${t}\nnegate = neg${t}`} color={TC[t]} />
          <DictCard x={x} y={520} w={400} s={26} name={`numD${t} :: NumD ${t}`} color={TC[t]} glow={1 - S.ease(at, 30, 30)}
            slots={['add', 'mul', 'neg'].map((k, i) => ({k, v: `${k}${t}`, c: TC[t], o: cardIn(at, i)}))} />
          {['add', 'mul', 'neg'].map((k, i) => {
            const p = cardIn(at, i);
            return p > 0 && p < 1 ? <div key={k} style={{position: 'absolute', left: x + 120, top: lerp(330 + i * 33, 580 + i * 47, p), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: TC[t], opacity: 1 - p}}>{k}{t}</div> : null;
          })}
        </div>
      ) : null)}
      <In at="inst" d={30} x={WX} y={770} from="left"><HsLine abs={false} t="numDInt   = NumDict addInt mulInt negInt" s={28} /></In>
      <In at="float" d={30} x={WX} y={820} from="left"><HsLine abs={false} t="numDFloat = NumDict addFloat mulFloat negFloat" s={28} /></In>
    </>
  );
};

// ================================================================ S0302 Operators become look-ups
const CARD_W = 380;
/** centre y of slot k (0 add, 1 mul, 2 neg) of a DictCard at s = 26 with a name row */
const slotY = (y: number, k: number) => y + 47 + k * 41 + 20;
export const S0302: React.FC = () => {
  const S = useS();
  const lk = S.ease('lookup', 16);
  const ty = S.at('type'), fl = S.at('float');
  const beta = S.ease('beta', 20);
  const cards = [{t: 'Int', y: 330}, {t: 'Float', y: 640}];
  const rows = [
    {expr: '3 * 3', key: '3*3', y: 420, at: ty, valAt: 'nine', dp: 0, t: 'Int', red: 'mulInt 3 3'},
    {expr: '3.14 * 3.14', key: '3.14*3.14', y: 730, at: fl, valAt: fl, dp: 4, t: 'Float', red: 'mulFloat 3.14 3.14'},
  ];
  return (
    <>
      <H color={C.teal}>Operators become look-ups</H>
      <In at="lookup" x={100} y={230} w={1100} from="fade">
        <div style={{display: 'flex', gap: 48}}>
          {['x + y --> add numD x y', 'x * y --> mul numD x y', 'negate x --> neg numD x'].map(t => <HsLine key={t} abs={false} t={t} s={24} />)}
        </div>
      </In>
      {cards.map(c => (
        <In key={c.t} at="lookup" d={6} x={1400} y={c.y} w={CARD_W} from="right">
          <DictCard x={0} y={0} w={CARD_W} s={26} name={`numD${c.t}`} color={TC[c.t]} o={1 - beta * 0.7}
            slots={['add', 'mul', 'neg'].map((k, i) => ({k, v: `${k}${c.t}`, c: TC[c.t], o: beta > 0 && i !== 1 ? 1 - beta : 1}))} />
        </In>
      ))}
      {rows.map((r, ri) => {
        const on = S.on(r.at);
        const p = S.ease(r.at, 22, 10);
        const val = typeof r.valAt === 'string' ? S.ease(r.valAt, 20) : S.ease(r.valAt, 24, 40);
        const v = V[r.key] as number;
        const tr = DATA.term[r.key].tr as string;
        const s = 58, cw = charW(s);
        const opX = 160 + cw * r.expr.indexOf('*') + cw / 2;
        return (
          <React.Fragment key={r.key}>
            <In at={ri === 0 ? 'lookup' : r.at} x={160} y={r.y - 40} from="fade">
              <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'pre', color: TC[r.t]}}>{r.expr.split('*')[0]}<span style={{opacity: ri === 0 ? 0 : 1, color: C.dim}}>*</span>{r.expr.split('*')[1]}</div>
            </In>
            {ri === 0 ? <Star x={opX} y={r.y} r={24} o={1 - lk} /> : null}
            {/* the operator as a pointer labelled mul */}
            {(ri === 0 ? lk > 0 : on) ? (
              <div style={{position: 'absolute', left: opX - 34, top: r.y - 86, opacity: (ri === 0 ? lk : S.lin(r.at, 10)) * (1 - beta), fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '2px 10px'}}>mul</div>
            ) : null}
            {on ? (
              <>
                {r.expr.split(' * ').map((n, k) => <div key={k} style={{position: 'absolute', left: 160 + cw * (k ? r.expr.lastIndexOf(n) : 0), top: r.y + 34, opacity: S.lin(r.at, 10), fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.bg, background: TC[r.t], borderRadius: 6, padding: '1px 8px'}}>{r.t}</div>)}
                <Svg>
                  <g opacity={1 - beta}><Arrow x1={opX + 30} y1={r.y - 70} x2={1392} y2={slotY(cards[ri].y, 1)} at={r.at} d={8} color={C.gold} w={4} bend={-40} /></g>
                </Svg>
                <div style={{position: 'absolute', left: 160, top: r.y + 90, opacity: p}}>
                  <div style={{position: 'relative'}}>
                    <div style={{opacity: 1 - beta}}><HsLine abs={false} t={`${r.expr} --> ${tr}`} s={34} /></div>
                    {beta > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: beta}}><HsLine abs={false} t={`${r.expr} --> ${r.red}`} s={34} /></div> : null}
                  </div>
                </div>
                <div style={{position: 'absolute', left: 960, top: r.y - 36, opacity: val, fontFamily: MONO, fontSize: 56, fontWeight: 800, color: C.teal}}>= {(v * val).toFixed(r.dp)}</div>
              </>
            ) : null}
          </React.Fragment>
        );
      })}
      <In at="beta" d={12} x={160} y={960} w={1600} from="fade"><Lab x={0} y={0} s={26} c={C.dim} style={{position: 'relative'}}>beta reduction: selecting mul from a known dictionary gives its contents</Lab></In>
    </>
  );
};

// ================================================================ S0303 A class in a type becomes a parameter (pause 2)
export const S0303: React.FC = () => {
  const S = useS();
  const pre = 1 - S.lin('question', 10);
  const sq3 = S.at('sq3'), sq4 = S.at('sq314');
  const SL = {x: 160 + charW(40) * 8, y: 330, w: 240, h: 74};
  const cardSq = S.f < sq4 ? 'numDInt' : 'numDFloat';
  const dock = S.f < sq4 ? S.sp(sq3, 4) : S.sp(sq4, 4);
  const ans = S.at('answer');
  const tri = DATA.term['squares (1, 2, 3.14)'];
  const tys = (tri.type as string).slice(1, -1).split(',');
  const dicts = tys.map(t => `numD${t}`);
  const vals = V['squares (1, 2, 3.14)'] as number[];
  const RY = 640, SX = 160 + charW(40) * 10;
  const slotX = (k: number) => SX + k * 262;
  const argX = slotX(3) + charW(40) * 2;
  return (
    <>
      <H color={C.teal}>A class in a type becomes a parameter</H>
      <div style={{opacity: pre}}>
        <In at="param" x={160} y={240} from="fade"><HsLine abs={false} t={DATA.def.square} s={36} /></In>
        <In at="param" d={8} x={160} y={SL.y + 12} from="fade">
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>square'</div>
        </In>
        <In at="param" d={8} x={0} y={0} from="fade">
          <Slot x={SL.x} y={SL.y} w={SL.w} h={SL.h} lit={S.on('sq3') ? 1 : 0} />
          <div style={{position: 'absolute', left: SL.x + SL.w + 20, top: SL.y + 12, fontFamily: MONO, fontSize: 40, fontWeight: 700}}>x</div>
        </In>
        {S.on(sq3, 4) ? <MiniCard x={SL.x + 10} y={lerp(SL.y - 120, SL.y + 9, dock)} w={SL.w - 20} name={cardSq} /> : null}
        <In at="sq3" d={12} x={1000} y={340} from="right"><HsLine abs={false} t={`square 3 --> ${DATA.term['square 3'].tr}`} s={30} /></In>
        <In at="sq314" d={12} x={1000} y={392} from="right"><HsLine abs={false} t={`square 3.14 --> ${DATA.term['square 3.14'].tr}`} s={30} /></In>
        <In at="squares" x={160} y={500} from="fade"><HsLine abs={false} t={DATA.def.squares} s={25} /></In>
      </div>
      {/* squares' with three dashed slots, one per predicate */}
      <In at="squares" d={10} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 160, top: RY + 12, fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>squares' (</div>
        {[0, 1, 2].map(k => <Slot key={k} x={slotX(k)} y={RY} w={240} h={74} lit={S.on(ans, 30 + k * 14) ? 1 : 0} />)}
        <div style={{position: 'absolute', left: slotX(3) - 18, top: RY + 12, fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>)</div>
      </In>
      {/* the question alone */}
      <In at="question" x={160} y={260} from="fade"><HsLine abs={false} t="squares (1, 2, 3.14)" s={52} /></In>
      <In at="question" d={6} x={160} y={360} w={1300} from="fade"><T s={42} w={800} c={C.amber}>What does it become, and what is its value?</T></In>
      <Ring x={1640} y={420} />
      {/* after the ring: tags rise, cards drop in turn */}
      {S.on(ans) ? tys.map((t, k) => {
        const rise = S.sp(ans, 6 + k * 14), drop = S.sp(ans, 30 + k * 14);
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: 160 + charW(52) * [9, 12, 15][k] - 6, top: 262 - 40 * rise, opacity: Math.min(1, rise * 1.5), fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.bg, background: TC[t], borderRadius: 6, padding: '1px 8px'}}>{t}</div>
            {S.on(ans, 30 + k * 14) ? <MiniCard x={slotX(k) + 10} y={lerp(RY - 140, RY + 9, drop)} w={220} name={dicts[k]} /> : null}
          </React.Fragment>
        );
      }) : null}
      {S.on(ans, 72) ? <div style={{position: 'absolute', left: argX, top: RY + 12, opacity: S.lin(ans, 10, 72), fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>(1, 2, 3.14)</div> : null}
      <In at="answer" d={80} x={160} y={770} from="up"><HsLine abs={false} t={`squares (1, 2, 3.14) --> ${tri.tr}`} s={30} /></In>
      {S.on('value') ? (
        <div style={{position: 'absolute', left: 160, top: 850, display: 'flex', gap: 8, alignItems: 'baseline', fontFamily: MONO, fontSize: 50, fontWeight: 800}}>
          <span style={{color: C.dim}}>= (</span>
          {vals.map((v, k) => <span key={k} style={{color: TC[tys[k]], opacity: S.lin('value', 8, k * 12)}}>{k === 2 ? v.toFixed(4) : v}{k < 2 ? ',' : ''}</span>)}
          <span style={{color: C.dim}}>)</span>
        </div>
      ) : null}
      <In at="one" x={1100} y={870} w={720} from="fade"><T s={32} w={800} c={C.teal}>one type, one translation</T></In>
    </>
  );
};
