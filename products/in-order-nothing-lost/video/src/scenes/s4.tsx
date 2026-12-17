// Scenes for section 4: Any ordered type (S4-1 … S4-3)
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, MONO, rgba, useS, H, Svg} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {Vol, hv, track, lerp, clamp01, bell, txt, Txt, RailCard, Bridge, Fan, WOOD} from '../motifs';

const CW = (s: number) => s * 0.6;
const DM = '.deep_model()';

/** A small catalogue card for a deep model. */
const MCard: React.FC<{x: number; y: number; t: React.ReactNode; o?: number; c?: string; w?: number; h?: number}> = ({x, y, t, o = 1, c = C.violet, w = 96, h = 64}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 8, background: '#ece5d6', borderTop: `6px solid ${c}`, boxShadow: '0 6px 14px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, '#2a2d35', true)}}>{t}</div>
);

const Plank: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 14, borderRadius: 4, opacity: o, background: `linear-gradient(180deg, #8a6f52, ${WOOD})`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)'}} />
);

// ---------------------------------------------------------------- S4-1
export const F18: React.FC = () => {
  const S = useS();
  const s = 32;
  const any = S.ease('4.16s', 20);
  const SX = 1060, SY = 560, G = 24;
  const w0 = [96, 96, 96, 96, 96], w1 = [80, 120, 96, 136, 88];
  const h0 = [3, 1, 4, 2, 5].map(v => hv(v, 32)), h1 = [150, 116, 200, 170, 128];
  const ws = w0.map((w, i) => lerp(w, w1[i], any));
  const xs = ws.map((_, i) => SX + G + ws.slice(0, i).reduce((a, b) => a + b + G, 0));
  const tiltP = S.ease('10.80s', 14);
  const drop = (i: number) => S.ease('16.48s', 18, i * 4);
  const order = S.ease('20.16s', 24);
  const keys = ['c', 'a', 'e', 'b', 'd'];
  const rank = keys.map(k => 'abcde'.indexOf(k));
  const DX = 1060, DY = 680, DW = 740;
  const cardX = (i: number) => lerp(xs[i] + ws[i] / 2 - 48, DX + 30 + rank[i] * 140, order);
  const line = (t: React.ReactNode, k?: string) => (!k || S.on(k)) ? t : null;
  return (
    <>
      <H color={C.blue}>Any ordered type</H>
      {/* the generic signature */}
      {S.on('4.16s') ? (
        <div style={{position: 'absolute', left: 100, top: 250, width: 860, opacity: S.lin('4.16s', 12), borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: '16px 0', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          {[
            <><span style={{color: '#d6a8e8'}}>pub fn</span> gnome_sort&lt;T&gt;(v: &amp;<span style={{color: '#d6a8e8'}}>mut</span> [T])</>,
            <span style={{color: '#d6a8e8'}}>where</span>,
            <>{'    '}{line(<>T: <span style={{color: C.blue, fontWeight: 700, background: S.on('9.12s') && !S.on('s2') ? rgba(C.blue, 0.2) : undefined}}>Ord</span></>, '9.12s')}{line(<> + <span style={{color: C.violet, fontWeight: 700}}>DeepModel</span>,</>, '16.48s')}</>,
            <>{'    '}{line(<>T::DeepModelTy: <span style={{color: C.violet, fontWeight: 700}}>OrdLogic</span>,</>, '20.16s')}</>,
            '{', <span style={{color: C.dim}}>{'    /* ... */'}</span>, '}',
          ].map((ln, i) => (
            <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.45}px`, whiteSpace: 'pre', color: C.text, paddingLeft: s * 1.1, minHeight: s * 1.45}}>
              <div style={{position: 'absolute', left: s * 0.35, top: s * 0.17, width: s * 0.22, height: s * 1.1, borderRadius: 3, background: i === 2 && S.on('16.48s') ? C.violet : i === 3 && S.on('20.16s') ? C.violet : C.blue, opacity: (i === 2 && !S.on('9.12s')) || (i === 3 && !S.on('20.16s')) ? 0.25 : 1}} />
              {ln}
            </div>
          ))}
        </div>
      ) : null}
      {/* the shelf: numbers fade to plain spines of mixed widths */}
      <Plank x={SX} y={SY} w={740} />
      {ws.map((w, i) => {
        const tilt = i === 1 ? 7 * tiltP : i === 2 ? -7 * tiltP : 0;
        return <Vol key={i} x={xs[i]} y={SY} w={w} v={0} h={lerp(h0[i], h1[i], any)} num={any < 0.5} label={[3, 1, 4, 2, 5][i]} tilt={tilt} c={tilt ? C.blue : undefined} />;
      })}
      {S.on('1.76s') ? (
        <div style={{position: 'absolute', left: SX + 290, top: SY + 22, transformOrigin: 'left top', transform: `rotate(${any * 30}deg) translateY(${any * 60}px)`, opacity: S.lin('1.76s', 8) * (1 - any), padding: '2px 12px', borderRadius: 6, background: '#ece5d6', ...txt(28, 700, '#2a2d35', true)}}>[usize]</div>
      ) : null}
      {any > 0.3 ? <div style={{position: 'absolute', left: SX + 320, top: SY + 22, opacity: clamp01((any - 0.3) / 0.4), padding: '2px 12px', borderRadius: 6, background: '#ece5d6', ...txt(28, 700, '#2a2d35', true)}}>[T]</div> : null}
      <Txt x={SX + 500} y={SY + 22} at="4.16s" s={28} w={600} c={C.dim} italic>any type</Txt>
      {/* the program's comparison between two tilted volumes */}
      {tiltP > 0 ? <div style={{position: 'absolute', left: xs[2] - 26, top: SY - 260, opacity: tiltP, ...txt(44, 800, C.blue, true)}}>&lt;=</div> : null}
      <Txt x={xs[2] - 60} y={SY - 316} at="22.56s" s={28} w={700} c={C.blue}>program</Txt>
      {/* the drawer of catalogue cards */}
      {S.on('16.48s') ? (
        <>
          <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: 150, opacity: S.lin('16.48s', 10), borderRadius: 10, background: 'linear-gradient(180deg, #2b2219, #3a2d21)', border: '3px solid #8a6f52'}} />
          {keys.map((k, i) => {
            const p = drop(i);
            const y = lerp(SY - 120, DY + 50, p);
            return p > 0 ? <MCard key={i} x={cardX(i)} y={y - order * 0 + bell(order) * -30 * (i % 2)} t={k} o={clamp01(p * 2)} /> : null;
          })}
          <Illus x={DX} y={DY + 166} t="illustration: deep models" at="16.48s" />
        </>
      ) : null}
      {S.on('26.80s') ? (
        <>
          <div style={{position: 'absolute', left: DX + 30 + 140 + 96 + 8, top: DY + 62, opacity: S.lin('26.80s', 10), ...txt(36, 800, C.violet, true)}}>≤</div>
          <Txt x={DX + 210} y={DY - 50} at="26.80s" s={28} w={700} c={C.violet}>contract</Txt>
        </>
      ) : null}
      <Txt x={100} y={640} at="22.56s" s={34} w={600} c={C.text}><span style={{fontFamily: MONO, color: C.blue}}>Ord</span>: what the program runs</Txt>
      <Txt x={100} y={700} at="26.80s" s={34} w={600} c={C.text}><span style={{fontFamily: MONO, color: C.violet}}>OrdLogic</span>: what <span style={{fontFamily: MONO}}>&lt;=</span> means inside a contract</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S4-2
export const F19: React.FC = () => {
  const S = useS();
  const two = S.on('2.24s') ? S.sp('2.24s') : 0;
  const lc = S.on('4.40s'), rc = S.on('11.20s');
  const lid = S.ease('7.60s', 16);
  const law = (i: number) => S.on('15.68s') ? S.sp('15.68s', i * 4) : 0;
  const trans = S.on('17.68s');
  const flash = S.on('19.20s') ? bell(S.lin('19.20s', 70)) : 0;
  const BY = 790, BX1 = 400, BX2 = 1520;
  const bridge = S.ease('23.28s', 26);
  const slideC = (i: number) => S.ease('24.88s', 40, i * 8);
  const lamp = S.on('31.92s') ? S.lin('31.92s', 10) : 0;
  const thin = S.ease('39.76s', 20);
  const lampC = C.gold;
  return (
    <>
      <H color={C.violet}>Two kinds of less-or-equal</H>
      {/* left: the code's <= */}
      {two > 0 ? <div style={{position: 'absolute', left: 140, width: 420, top: 220, textAlign: 'center', opacity: Math.min(1, two * 1.5), ...txt(lc ? 56 : 90, 800, lc ? C.blue : C.text, true)}}>{lc ? 'a <= b' : '≤'}</div> : null}
      {lc ? (
        <div style={{position: 'absolute', left: 140, top: 360, width: 420, height: 210, opacity: S.lin('4.40s', 10)}}>
          <div style={{position: 'absolute', left: 0, top: 30, width: 420, height: 180, borderRadius: 14, background: '#23272f', border: `3px solid ${C.blue}`}}>
            {[0.8, 0.55, 0.7, 0.4].map((f, i) => <div key={i} style={{position: 'absolute', left: 26 + (i % 2) * 30, top: 22 + i * 30, width: 300 * f, height: 14, borderRadius: 7, background: rgba(C.dim, 0.45 * lid)}} />)}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', ...txt(30, 700, C.blue), opacity: 1 - lid * 0.4}}>calls <span style={{fontFamily: MONO}}>Ord</span></div>
          </div>
          <div style={{position: 'absolute', left: -6, top: 14, width: 432, height: 28, borderRadius: 8, background: '#3a4150', border: `3px solid ${C.blue}`, transformOrigin: 'right center', transform: `translateY(${-26 * lid}px) rotate(${6 * lid}deg)`}} />
        </div>
      ) : null}
      {S.on('7.60s') ? <Illus x={590} y={540} t="illustration: any code someone wrote" at="7.60s" /> : null}
      {/* right: the contract's ≤ */}
      {two > 0 ? <div style={{position: 'absolute', left: 1340, width: 420, top: 206, textAlign: 'center', opacity: Math.min(1, two * 1.5), ...txt(rc ? 100 : 90, 800, rc ? C.violet : C.text, true)}}>≤</div> : null}
      <Txt x={1340} y={330} at="11.20s" s={28} w={600} c={C.violet} width={420} center={false}><div style={{textAlign: 'center', width: 420}}>a mathematical order</div></Txt>
      {['total', 'transitive', '…'].map((t, i) => law(i) > 0 ? (
        <div key={t} style={{position: 'absolute', left: 1300 + i * 170, top: 390 + (1 - law(i)) * -20, opacity: Math.min(1, law(i) * 1.5), width: 150, height: 58, boxSizing: 'border-box', borderRadius: 8, background: trans && i === 1 ? rgba(C.violet, 0.3) : rgba(C.violet, 0.1), border: `2.5px solid ${trans && i === 1 ? C.violet : rgba(C.violet, 0.5)}`, boxShadow: trans && i === 1 ? `0 0 18px ${rgba(C.violet, 0.6)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.violet)}}>{t}</div>
      ) : null)}
      {flash > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: flash, transformOrigin: '0 0', transform: `translate(${1380 - 1000 * 0.34}px, ${478 - 260 * 0.34}px) scale(0.34)`}}>
          <Fan x={1000} y={660} book={4} a45={1} chain={1} fan={1} />
        </div>
      ) : null}
      {/* the bridge carrying le's contract */}
      {bridge > 0 ? <Bridge x1={BX1} x2={BX2} y={BY} p={bridge} thin={thin} /> : null}
      {S.on('24.88s') ? (
        <>
          {['a', 'b'].map((t, i) => <Vol key={t} x={130 + i * 120} y={BY} w={96} v={0} h={140 + i * 30} label={t} o={S.lin('24.88s', 8)} />)}
          <div style={{position: 'absolute', left: 110, top: BY, width: 270, height: 12, borderRadius: 4, background: WOOD}} />
          {[0, 1].map(i => { const p = slideC(i); return <MCard key={i} x={lerp(140 + i * 120, 1560 + i * 120, p)} y={BY - 90 - bell(p) * 0 - (p > 0 && p < 1 ? 20 : 0)} t={['a', 'b'][i]} o={clamp01(p * 3)} w={90} h={60} />; })}
        </>
      ) : null}
      <CodeCard x={430} y={BY - 152} w={1060} s={24} at="28.96s" title="creusot-std · PartialOrd::le" gut lines={[
        {t: '#[ensures(result == (self.deep_model() <= other.deep_model()))]', m: 'k'},
        {t: 'fn le(&self, other: &Rhs) -> bool;', m: 'c'},
      ]} />
      {lamp > 0 ? (
        <>
          {[[150, BY + 50], [1260, BY + 110]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 40, height: 40, borderRadius: 20, background: lampC, opacity: lamp, boxShadow: `0 0 ${30 * lamp}px ${lampC}`}} />)}
          <Txt x={205} y={BY + 50} s={32} w={700} c={C.blue} mono o={lamp}>result</Txt>
          <Txt x={1315} y={BY + 112} s={26} w={700} c={C.violet} mono o={lamp}>a.deep_model() &lt;= b.deep_model()</Txt>
        </>
      ) : null}
      {S.on('35.36s') ? (
        <>
          <Vol x={720} y={1000} w={150} v={0} h={120} label="7usize" fs={28} o={S.lin('35.36s', 8)} />
          <MCard x={900} y={lerp(890, 930, S.ease('35.36s', 14))} t="7" o={S.lin('35.36s', 10, 6)} />
          <Illus x={1010} y={950} t="for example" at="35.36s" />
        </>
      ) : null}
      <Txt x={1260} y={BY + 170} at="39.76s" s={28} w={600} c={C.dim} italic>integers: the deep model is the number</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S4-3
export const F20: React.FC = () => {
  const S = useS();
  const s = 24, cw = CW(s);
  const grow = S.ease('7.36s', 24);
  const le = S.on('2.24s') && !S.on('8.72s') ? S.lin('2.24s', 8) : 0;
  const dm = (k: string) => <span key={k} style={{display: 'inline-block', width: grow * DM.length * cw, overflow: 'hidden', verticalAlign: 'bottom', color: C.violet}}>{DM}</span>;
  const LE = <span style={{background: rgba(C.gold, 0.35 * le), borderRadius: 4, outline: le ? `2px solid ${rgba(C.gold, le)}` : undefined}}>&lt;=</span>;
  const L = (c: React.ReactNode) => <div style={{fontFamily: MONO, fontSize: s, lineHeight: `${s * 1.42}px`, whiteSpace: 'pre', color: C.text}}>{c}</div>;
  const kw = (t: string) => <span style={{color: C.violet, fontWeight: 700}}>{t}</span>;
  // the shelf and its cards
  const SX = 100, SY = 900, W = 100, G = 30;
  const hs = [110, 150, 230, 270];
  const structOn = S.on('21.20s');
  const shelve = S.ease('26.96s', 22);
  const slotOf = (i: number) => (i < 2 ? i : lerp(i, i + 1, shelve));
  const sSlot = lerp(4, 2, shelve);
  const sx = (sl: number) => SX + G + sl * (W + G);
  const gather = S.ease('14.16s', 24);
  const fl = S.on('22.64s') ? S.lin('22.64s', 75) : 0;
  const fp = 0.85 * clamp01(fl * 1.4);
  return (
    <>
      <H color={C.violet}>The contract, generalized</H>
      <RailCard x={100} y={220} w={1500} s={s} rails={[
        {lit: '8.72s', litOut: '10.04s', litC: C.violet, node: <>{L(<><span style={{color: C.dim}}>#[</span>{kw('ensures')}(forall&lt;i, j&gt; 0 &lt;= i &amp;&amp; i &lt; j &amp;&amp; j &lt; v@.len()</>)}{L(<>{'          ==> (^v)@[i]'}{dm('a')} {LE} (^v)@[j]{dm('b')})]</>)}</>},
        {loop: true, lit: '8.72s', litOut: '10.04s', litC: C.violet, node: <>{L(<><span style={{color: C.dim}}>#[</span>{kw('invariant')}(forall&lt;i, j&gt; 0 &lt;= i &amp;&amp; i &lt; j &amp;&amp; j &lt; n@</>)}{L(<>{'            ==> v@[i]'}{dm('c')} {LE} v@[j]{dm('d')})]</>)}</>},
      ]} />
      <Txt x={100} y={450} at="8.72s" s={30} w={600} c={C.dim} italic out="s1">nothing else changes</Txt>
      {/* the whole slice's deep model, in one row */}
      {S.on('s1') ? (
        <>
          <div style={{opacity: S.lin('s1', 12)}}>
            <div style={{position: 'absolute', left: SX, top: SY, width: 6 * (W + G) + G, height: 14, borderRadius: 4, background: `linear-gradient(180deg, #8a6f52, ${WOOD})`}} />
            {hs.map((h, i) => <Vol key={i} x={sx(slotOf(i))} y={SY} w={W} v={0} h={h} num={false} />)}
          </div>
          {S.on('14.16s') ? hs.map((h, i) => <MCard key={i} x={lerp(sx(i) + 2, 110 + i * 110, gather)} y={lerp(SY - h + 30, 520, gather)} t={'abcd'[i]} o={S.lin('14.16s', 8)} />) : null}
          <Txt x={110} y={600} at="14.16s" s={32} w={700} c={C.violet} mono>(^v).deep_model()</Txt>
        </>
      ) : null}
      {S.on('19.44s') ? (
        <>
          <RailCard x={1000} y={500} w={820} s={24} pin={false} rails={[{lines: ['#[ensures(sorted((^v).deep_model()))]']}]} at="19.44s" />
          <Txt x={1010} y={600} at="19.44s" s={28} w={500} c={C.dim} italic><span style={{fontFamily: MONO}}>sorted</span>: a small logic function</Txt>
        </>
      ) : null}
      {/* your own type, cloth-bound */}
      {structOn ? (
        <>
          <Vol x={sx(sSlot)} y={SY} w={W} v={0} h={190} label="struct" fs={24} o={S.lin('21.20s', 8)} c={C.violet} />
          {fl > 0 ? (
            <div style={{position: 'absolute', left: sx(sSlot), top: SY - 190, width: W, height: 190, clipPath: `inset(${(1 - clamp01(fl * 1.3)) * 100}% 0 0 0 round 9px 9px 3px 3px)`}}>
              <Fx x={0} y={0} w={W} h={190} effects={[flannel({amount: fp, size: 34, softness: 0.25, baseColor: '#6d55c4', stripeColor: '#241a46'})]}>
                <div style={{position: 'absolute', inset: 0, borderRadius: '9px 9px 3px 3px', background: '#b39dff'}} />
              </Fx>
              <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', ...txt(24, 800, C.text, true), textShadow: '0 2px 4px #000'}}>struct</div>
            </div>
          ) : null}
          <Txt x={sx(4) - 10} y={SY + 24} at="21.20s" s={26} w={600} c={C.dim} italic out="24.64s">your own type</Txt>
          {S.on('24.64s') ? <MCard x={sx(sSlot) + 4} y={SY + 24} t="m" o={S.lin('24.64s', 10)} w={90} h={56} /> : null}
        </>
      ) : null}
      <CodeCard x={820} y={700} w={1000} s={26} at="22.64s" gut lines={[
        {t: '#[derive(DeepModel)]', m: 'k'},
        {t: '#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]', m: 'k', at: '24.64s'},
      ]} />
      <Txt x={820} y={860} at="26.96s" s={32} w={700} c={C.green}>sorted, and proved too</Txt>
    </>
  );
};
