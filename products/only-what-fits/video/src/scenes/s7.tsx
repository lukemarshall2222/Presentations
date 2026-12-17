// Scenes for section 7: What λ→ guarantees about typing
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, H, Svg, Arrow, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tm, Cap, Badge, DTag, Rail, tagW, Wire, KindCard, Mark, Lab, txt, lerp, useShake, tw, chx, CW, ix, Kind, KIND} from '../motifs';

// ---------------------------------------------------------------- F27 Every free variable is declared
export const F27: React.FC = () => {
  const S = useS();
  const s = 42, Y = 560, TX = 760;
  const T = '(λz : β. λu : γ. z)(yx)';
  const tags = [{t: 'x : α → α', x: 130}, {t: 'y : (α → α) → β', x: 130 + tagW('x : α → α') + 20}];
  const free = S.on('4.2s') ? S.ease('4.2s', 20) : 0;
  const twitch = S.on('8.1s') && !S.on('9.0s') ? Math.sin((S.f - S.at('8.1s')) * 1.4) * 6 : 0;
  // the shadows lift over about 1.5 s from "lands"; the effect is off by about 11 s
  const lift = S.on('9.0s') ? S.ease('9.0s', 45) : 0;
  const fxOn = !S.on('9.0s', 46);
  const dom = S.on('10.8s') ? S.ease('10.8s', 14) : 0;
  const blinkF = (k: string) => S.on(k) && S.f - S.at(k) < 16 ? Math.sin((S.f - S.at(k)) / 16 * Math.PI) : 0;
  const ctxB = blinkF('14.4s'), lamB = blinkF('16.4s');
  const badges = S.on('19.4s') ? S.ease('19.4s', 14) : 0;
  const vx = (i: number) => TX + chx(i, s);
  const xI = 21, yI = 20;
  const end = (k: number) => {
    const t = tags[k];
    return {x: t.x + tagW(t.t) / 2, y: Y + 56};
  };
  const dangle = (k: number) => ({x: lerp(vx(k ? yI : xI), 560 - k * 120, free), y: Y + 170 + k * 30});
  const wireEnd = (k: number) => {
    const d = dangle(k), e = end(k);
    return {x: lerp(d.x, e.x, lift), y: lerp(d.y, e.y, lift)};
  };
  return (
    <>
      <H color={C.slate}>Every free variable is declared</H>
      <div style={{position: 'absolute', left: 130, top: 260, display: 'flex', alignItems: 'center', gap: 18}}>
        <span style={txt(30, 700, C.text)}>Free Variables Lemma:</span>
        <span style={txt(30, 500, C.text)}>if</span><Tm t="Γ ⊢ L : σ" s={32} /><span style={txt(30, 500, C.text)}>, then</span><Tm t="FV(L) ⊆ dom(Γ)" s={32} />
      </div>
      <Cap x={130} y={320} at={0} s={26} c={C.dim}>every free variable of the term is declared in the context</Cap>
      <Fx x={0} y={400} w={1920} h={440} effects={fxOn ? [shadowsHighlights({shadows: lerp(-1, 0, lift), highlights: 0})] : []}>
        <div style={{position: 'absolute', left: 0, top: -400, width: 1920, height: 1080}}>
          <Rail x={120} y={Y + 76} w={530} />
          {tags.map((t, k) => <DTag key={t.t} t={t.t} x={t.x} y={Y - 4} glow={k === 0 ? ctxB : ctxB} />)}
          {/* the deep shadow over the shelf */}
          <div style={{position: 'absolute', left: 40, top: Y - 140, width: 680, height: 380, background: `radial-gradient(ellipse at 50% 50%, rgba(5,6,9,0.97) 40%, rgba(5,6,9,0.0) 80%)`, opacity: 1 - lift}} />
          <Tm t="⊢" s={s + 6} x={680} y={Y - 4} w={700} />
          <Tm t={T} s={s} x={TX} y={Y} hl={[[2, 3, lamB > 0.3 ? C.text : C.blue], [10, 11, lamB > 0.3 ? C.text : C.blue], [yI, yI + 2, free > 0 ? C.text : C.paper]]} w={free > 0 ? 600 : 500} />
          <Svg>
            {free > 0 ? [0, 1].map(k => {
              const e = wireEnd(k);
              return <Wire key={k} x1={vx(k ? yI : xI)} y1={Y + 56} x2={e.x} y2={e.y + (lift < 1 ? twitch * (k ? -1 : 1) : 0)} p={free} c={C.paper} bend={60 + k * 40} dot={lift >= 1} o={1 - badges} />;
            }) : null}
            {lamB > 0 ? <>
              <Wire x1={TX + chx(1, s)} y1={Y - 6} x2={TX + chx(17, s)} y2={Y - 6} c={C.blue} bend={-60} o={lamB} />
            </> : null}
          </Svg>
        </div>
      </Fx>
      {dom > 0 ? (
        <div style={{opacity: dom}}>
          <Svg><path d={`M140,${Y + 110} L140,${Y + 124} L${tags[1].x + 40},${Y + 124} L${tags[1].x + 40},${Y + 110}`} fill="none" stroke={C.slate} strokeWidth={3} /></Svg>
          <Tm t="dom(Γ) = {x, y}" s={32} x={180} y={Y + 140} c={C.slate} />
        </div>
      ) : null}
      {/* every variable wears its badge */}
      {badges > 0 ? (
        <div style={{opacity: badges}}>
          {[{i: 2, t: 'β', y: Y - 70}, {i: 10, t: 'γ', y: Y - 70}, {i: 17, t: 'β', y: Y - 70}, {i: yI, t: '(α → α) → β', y: Y + 110}, {i: xI, t: 'α → α', y: Y + 180}].map(b => (
            <React.Fragment key={b.i}>
              <Svg><line x1={vx(b.i)} y1={b.y < Y ? Y - 40 : Y + 54} x2={vx(b.i)} y2={b.y < Y ? b.y + 14 : b.y - 16} stroke={rgba(C.lilac, 0.6)} strokeWidth={2} /></Svg>
              <Badge t={b.t} s={26} x={vx(b.i)} y={b.y} anchor="c" />
            </React.Fragment>
          ))}
        </div>
      ) : null}
      <Cap x={130} y={900} at="14.4s" s={28} c={C.slate}>free variables: from the context</Cap>
      <Cap x={760} y={900} at="16.4s" s={28} c={C.blue}>bound ones: from their λ</Cap>
      <Cap x={1260} y={900} at="19.4s" s={28} c={C.lilac} wt={700}>no type in doubt</Cap>
      <Illus x={1600} y={960} at="9.0s" />
    </>
  );
};

// ---------------------------------------------------------------- F28 Proof by structural induction
const Lamp: React.FC<{x: number; y: number; on: number; r?: number}> = ({x, y, on, r = 14}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, border: `3px solid ${on > 0 ? C.green : C.line}`, background: on > 0 ? rgba(C.green, 0.3 + 0.6 * on) : '#0e1014', boxShadow: on > 0 ? `0 0 ${18 * on}px ${C.green}` : undefined}} />
);
export const F28: React.FC = () => {
  const S = useS();
  const lit = (k: string) => S.on(k) ? Math.min(1, S.lin(k, 8)) : 0;
  const gen = 1 - (S.on('11.4s') ? S.lin('11.4s', 12) : 0);
  const cases = S.on('11.4s') ? S.ease('11.4s', 14) * (1 - (S.on('baton') ? S.lin('baton', 12) : 0)) : 0;
  const tree = S.on('baton') ? S.lin('baton', 12) : 0;
  const s = 28;
  const cols: {k: Kind; cx: number}[] = [{k: 'var', cx: 360}, {k: 'app', cx: 960}, {k: 'abs', cx: 1560}];
  const snip = S.on('23.3s') ? S.ease('23.3s', 10) : 0;
  const offShelf = S.on('25.7s') ? S.ease('25.7s', 14) : 0;
  const join = S.on('19.4s') ? S.ease('19.4s', 30) : 0;
  // the tree from the first derivation, lamps lighting from the leaves down
  const nodes = [
    {t: 'y : α → β, z : α ⊢ y : α → β', cx: 560, y: 360, at: '30.1s'},
    {t: 'y : α → β, z : α ⊢ z : α', cx: 1340, y: 360, at: '30.1s'},
    {t: 'y : α → β, z : α ⊢ yz : β', cx: 960, y: 470, at: '30.9s'},
    {t: 'y : α → β ⊢ λz : α. yz : α → β', cx: 960, y: 580, at: '31.6s'},
    {t: '⊢ λy : α → β. λz : α. yz : (α → β) → α → β', cx: 960, y: 690, at: '32.4s'},
  ];
  return (
    <>
      <H color={C.green}>Proof by structural induction</H>
      {/* a generic rule with relay lamps */}
      {gen > 0 ? (
        <div style={{opacity: gen}}>
          <Tm t="Γ ⊢ M₁ : σ₁" s={34} x={560} y={400} />
          <Tm t="Γ ⊢ M₂ : σ₂" s={34} x={1040} y={400} />
          <Lamp x={830} y={422} on={lit('5.2s')} />
          <Lamp x={1310} y={422} on={lit('5.2s')} />
          <div style={{position: 'absolute', left: 540, top: 480, width: 820, height: 4, background: C.text}} />
          <div style={{position: 'absolute', left: 1380, top: 466, width: 40, height: 30, borderRadius: 6, border: `3px solid ${C.dim}`, transform: `rotate(${S.on('9.0s') ? -20 * Math.max(0, 1 - S.lin('9.0s', 10)) : 0}deg)`}} />
          <Tm t="Γ ⊢ M : σ" s={34} x={810} y={520} />
          <Lamp x={1060} y={542} on={lit('9.0s')} />
          <Cap x={560} y={640} at={0} s={30} c={C.text}>the property: FV ⊆ dom(Γ)</Cap>
          <Cap x={560} y={700} at="5.2s" s={28} c={C.dim}>assume it for the premisses; show it for the conclusion</Cap>
          <Illus x={1600} y={960} at="5.2s" />
        </div>
      ) : null}
      {/* three rules, three cases */}
      {cases > 0 ? (
        <div style={{opacity: cases}}>
          {cols.map(c => <KindCard key={c.k} k={c.k} x={c.cx - 150} y={240} w={300} h={130} s={0.85} />)}
          {cols.map(c => <div key={'b' + c.k} style={{position: 'absolute', left: c.cx - 280, top: 400, width: 560, height: 460, borderRadius: 16, border: `2.5px solid ${rgba(KIND[c.k].c, 0.5)}`, background: rgba(KIND[c.k].c, 0.05)}} />)}
          {/* var */}
          <Tm t="Γ ⊢ x : σ" s={s} x={260} y={560} />
          <Lamp x={480} y={578} on={lit('12.7s')} />
          {S.on('14.7s') ? <DTag t="x : σ" x={200} y={450} s={26} o={S.lin('14.7s', 10)} /> : null}
          <Cap x={340} y={460} at="14.7s" s={28} c={C.text} mono>x ∈ dom(Γ)</Cap>
          {/* appl */}
          {S.on('16.4s') ? <div style={{opacity: S.lin('16.4s', 10)}}>
            <Lab x={760} y={440} s={24}>M</Lab><Lamp x={800} y={452} on={1} />
            <Lab x={1110} y={440} s={24}>N</Lab><Lamp x={1150} y={452} on={1} />
            <Svg>
              <path d={`M800,470 Q800,${lerp(470, 560, join)} ${lerp(800, 960, join)},${lerp(470, 580, join)}`} fill="none" stroke={C.green} strokeWidth={4} />
              <path d={`M1150,470 Q1150,${lerp(470, 560, join)} ${lerp(1150, 960, join)},${lerp(470, 580, join)}`} fill="none" stroke={C.green} strokeWidth={4} />
            </Svg>
            <Tm t="Γ ⊢ MN : τ" s={s} x={830} y={600} />
            <Lamp x={1110} y={618} on={lit('20.4s')} />
          </div> : null}
          <Cap x={700} y={700} at="20.4s" s={26} c={C.text} mono>FV(MN) = FV(M) ∪ FV(N)</Cap>
          {/* abst */}
          {S.on('21.8s') ? <div style={{opacity: S.lin('21.8s', 10)}}>
            <Tm t="Γ, x : σ ⊢ M : τ" s={s} x={1340} y={460} />
            <Lamp x={1780} y={478} on={1} />
            <div style={{position: 'absolute', left: 1320, top: 520, width: 480, height: 4, background: C.blue}} />
            <Tm t="Γ ⊢ λx : σ. M : σ → τ" s={s} x={1360} y={545} />
            <Lamp x={1780} y={563} on={lit('23.3s')} />
            <Svg>
              <path d={`M${1340 + chx(3, s)},${500} L${1340 + chx(3, s)},${520 - 8 - snip * 0}`} stroke={C.paper} strokeWidth={3} opacity={1 - snip} />
            </Svg>
            {snip > 0 ? <div style={{position: 'absolute', left: 1340 + chx(3, s) - 16, top: 494, ...txt(26, 700, C.red), opacity: snip}}>✂</div> : null}
            <DTag t="x : σ" x={1400} y={760 - offShelf * 60} s={24} o={1 - offShelf * 0.7} />
            <Rail x={1390} y={810} w={160} label="" />
          </div> : null}
          <Cap x={1300} y={640} at="23.3s" s={26} c={C.text} mono>FV(λx : σ. M) = FV(M) \ {'{x}'}</Cap>
        </div>
      ) : null}
      {/* the property rides down the derivation */}
      {tree > 0 ? (
        <div style={{opacity: tree}}>
          {nodes.map((n, i) => (
            <React.Fragment key={i}>
              <Tm t={n.t} s={26} x={n.cx - tw(n.t, 26) / 2} y={n.y} />
              <Lamp x={n.cx + tw(n.t, 26) / 2 + 30} y={n.y + 16} on={lit(n.at)} r={12} />
            </React.Fragment>
          ))}
          <Svg>
            {[[240, 1660, 440], [620, 1300, 550], [520, 1400, 660]].map(([a, b, y]) => <line key={y} x1={a} y1={y} x2={b} y2={y} stroke={C.text} strokeWidth={3} />)}
            {S.on('27.7s') ? <Arrow x1={140} y1={700} x2={140} y2={360} at="27.7s" color={rgba(C.dim, 0.6)} w={4} dash /> : null}
          </Svg>
          <Cap x={60} y={760} at="27.7s" s={26} c={C.dim}>looks backwards</Cap>
          <Cap x={960} w={1200} center y={790} at="30.1s" s={30} c={C.green} wt={700}>the property rides down the derivation, rule by rule</Cap>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F29 Junk doesn't matter
export const F29: React.FC = () => {
  const S = useS();
  const Y = 420, s = 44;
  const yW = tagW('y : α → β', 30), zW = tagW('z : α', 30);
  const X0 = 180;
  const sw = S.on('13.2s') ? S.ease('13.2s', 20) : 0;
  const yX = lerp(X0, X0 + zW + 24, sw), zX = lerp(X0 + yW + 24, X0, sw);
  const wIn = S.on('6.1s') ? S.sp('6.1s') : 0;
  const wOut = S.on('10.6s') ? S.ease('10.6s', 18) : 0;
  const TX = 1000;
  const slots = S.on('21.4s') ? S.ease('21.4s', 12) : 0;
  return (
    <>
      <H color={C.slate}>Junk doesn't matter</H>
      <Rail x={X0 - 20} y={Y + 70} w={720} />
      <DTag t="y : α → β" x={yX} y={Y} s={30} />
      <DTag t="z : α" x={zX} y={Y} s={30} />
      {wIn > 0 ? <DTag t="w : γ" x={X0 + yW + zW + 60} y={Y - (1 - wIn) * 60 + wOut * 400} s={30} o={Math.min(1, wIn * 1.5) * (1 - wOut)} style={{transform: `rotate(${wOut * 30}deg)`}} /> : null}
      {slots > 0 ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: (i ? X0 + zW + 24 : X0) + 10, top: Y + 86, ...txt(26, 700, C.slate, true), opacity: slots}}>{i + 1}</div>) : null}
      <Tm t="⊢ yz : β" s={s} x={TX} y={Y} />
      <Svg>
        <Wire x1={TX + chx(2, s)} y1={Y + 54} x2={yX + yW / 2} y2={Y + 52} c={C.paper} bend={110} />
        <Wire x1={TX + chx(3, s)} y1={Y + 54} x2={zX + zW / 2} y2={Y + 52} c={C.paper} bend={70} />
      </Svg>
      {[{n: 'Thinning', d: 'add a declaration you never use', at: '9.5s', k: '6.1s'}, {n: 'Condensing', d: 'remove one', at: '12.1s', k: '10.6s'}, {n: 'Permutation', d: 'shuffle the order', at: '14.9s', k: '13.2s'}].map((r, i) => S.on(r.k) ? (
        <div key={r.n} style={{position: 'absolute', left: 1260, top: 600 + i * 80, opacity: S.lin(r.k, 10), display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{...txt(32, 700, C.text), width: 220}}>{r.n}</span>
          <span style={txt(26, 500, C.dim)}>{r.d}</span>
        </div>
      ) : null)}
      {[['9.5s', 0], ['12.1s', 1], ['14.9s', 2]].map(([k, i]) => <Mark key={k as string} x={1220} y={622 + (i as number) * 80} at={k as string} s={40} />)}
      <Mark x={TX + tw('⊢ yz : β', s) + 50} y={Y + 26} at="9.5s" s={50} />
      <Cap x={1000} y={520} at="18.7s" s={28} c={C.dim}>still derivable, never flickered</Cap>
      <Cap x={180} y={600} at="15.92s" s={30} c={C.text} out="20.16s">add junk, remove junk, shuffle: nothing changes</Cap>
      <Cap x={180} y={600} at="21.4s" s={30} c={C.slate}>contexts stay ordered lists</Cap>
      {/* a later declaration can mention an earlier one (illustration) */}
      {S.on('25.8s') ? (
        <div style={{opacity: S.lin('25.8s', 12) * 0.8}}>
          <div style={{position: 'absolute', left: 200, top: 720, width: 150, height: 52, borderRadius: 10, border: `2.5px dashed ${C.dim}`}} />
          <div style={{position: 'absolute', left: 420, top: 720, width: 150, height: 52, borderRadius: 10, border: `2.5px dashed ${C.dim}`}} />
          <Svg><path d="M495,718 C495,670 275,670 275,716" fill="none" stroke={C.dim} strokeWidth={3} /><polygon points="275,718 268,700 284,702" fill={C.dim} /></Svg>
          <Cap x={200} y={800} at="25.8s" s={26} c={C.dim}>in richer systems, a later declaration can mention an earlier one</Cap>
          <Illus x={200} y={850} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F30 The shape picks the rule
const Key: React.FC<{k: Kind; x: number; y: number; sock?: boolean; c?: string}> = ({k, x, y, sock, c}) => {
  const col = c ?? KIND[k].c;
  const pins = k === 'var' ? [0] : k === 'app' ? [-18, 18] : [0];
  return (
    <svg width={120} height={60} style={{position: 'absolute', left: x - 60, top: y - 30, overflow: 'visible'}}>
      <rect x={10} y={sock ? 4 : 30} width={100} height={26} rx={6} fill={sock ? '#0e1014' : rgba(col, 0.3)} stroke={col} strokeWidth={3} />
      {pins.map(p => sock
        ? <rect key={p} x={60 + p - 7} y={4} width={14} height={22} fill={rgba(col, 0.6)} />
        : <rect key={p} x={60 + p - 7} y={6} width={14} height={26} fill={col} />)}
      {k === 'abs' ? (sock ? <rect x={82} y={4} width={16} height={10} fill={rgba(col, 0.6)} /> : <rect x={82} y={20} width={16} height={12} fill={col} />) : null}
    </svg>
  );
};
export const F30: React.FC = () => {
  const S = useS();
  const shake = useShake();
  const each = S.on('3.1s') ? Math.sin(Math.min(1, S.lin('3.1s', 24)) * Math.PI) : 0;
  const top = 1 - (S.on('sub') ? S.lin('sub', 12) : 0);
  const cols: {k: Kind; cx: number}[] = [{k: 'var', cx: 360}, {k: 'app', cx: 960}, {k: 'abs', cx: 1560}];
  // the judgement's connector: drops in, tries (var), seats in (appl)
  const drop = S.on('6.4s') ? S.ease('6.4s', 14) : 0;
  const tryV = S.on('7.5s') ? S.ease('7.5s', 12) : 0;
  const toA = S.on('9.3s') ? S.ease('9.3s', 14) : 0;
  const jx = lerp(lerp(960, 360, tryV), 960, toA) + shake('7.9s', 12, 14);
  const jy = lerp(lerp(560, 520, drop), lerp(520, 470, Math.max(tryV * (1 - toA), toA)), 1);
  const unfold = S.on('9.9s') ? S.ease('9.9s', 14) : 0;
  const T = '(λz : β. λu : γ. z)(yx)';
  const s = 40, TX = 110, TY = 400;
  const pc = ix(T, 'λu'), pl = 'λu : γ. z';
  const lift = S.on('14.8s') ? S.ease('14.8s', 16) : 0;
  const own = S.on('17.0s');
  const many = S.on('23.8s') ? S.ease('23.8s', 16) : 0;
  return (
    <>
      <H color={C.text}>The shape picks the rule</H>
      {top > 0 ? (
        <div style={{opacity: top}}>
          {cols.map(c => (
            <React.Fragment key={c.k}>
              <KindCard k={c.k} x={c.cx - 160} y={240} w={320} h={130} s={0.85} glow={each} />
              <div style={{position: 'absolute', left: c.cx - 160, top: 640, width: 320, height: 120, borderRadius: 14, border: `2.5px solid ${rgba(KIND[c.k].c, 0.6)}`, background: rgba(KIND[c.k].c, 0.06), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 14, boxSizing: 'border-box', ...txt(28, 700, KIND[c.k].c, true)}}>{KIND[c.k].rule}</div>
              {S.on('gen') ? <div style={{opacity: S.lin('gen', 10)}}>
                <Key k={c.k} x={c.cx} y={400} />
                <Key k={c.k} x={c.cx} y={660} sock />
              </div> : null}
            </React.Fragment>
          ))}
          {S.on('6.4s') ? (
            <div style={{opacity: S.lin('6.4s', 8)}}>
              <div style={{position: 'absolute', left: jx - 140, top: jy + 40 + (toA > 0.9 ? 80 * S.ease('9.3s', 10, 14) : 0) - 80, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 280}}>
                <div style={{padding: '4px 14px', borderRadius: 10, background: C.panel2, border: `2px solid ${C.amber}`}}><Tm t="Γ ⊢ MN : τ" s={28} /></div>
              </div>
              <Key k="app" x={jx} y={jy + 110 + (toA > 0.9 ? 80 * S.ease('9.3s', 10, 14) : 0)} c={tryV > 0.5 && toA < 0.5 ? C.red : C.amber} />
            </div>
          ) : null}
          {unfold > 0 ? (
            <div style={{position: 'absolute', left: 960 - 330, top: 490 - unfold * 30, opacity: unfold, display: 'flex', gap: 30}}>
              <Tm t="Γ ⊢ M : σ → τ" s={26} /><Tm t="Γ ⊢ N : σ" s={26} />
            </div>
          ) : null}
          <Cap x={960} w={1100} center y={800} at="12.0s" s={30} c={C.text} wt={700}>Generation Lemma: the shape picks the rule</Cap>
        </div>
      ) : null}
      {/* Subterm Lemma, Uniqueness of Types */}
      {S.on('sub') ? (
        <div style={{opacity: S.lin('sub', 12)}}>
          <Tm t={T} s={s} x={TX} y={TY} hide={lift > 0 ? [[pc, pc + len(pl)]] : []} />
          {lift > 0 ? <Tm t={pl} s={s} x={TX + pc * CW * s} y={TY + lift * 180} c={C.text} /> : null}
          {lift > 0.5 ? <Tm t={pl} s={s} x={TX + pc * CW * s} y={TY} o={0.3} /> : null}
          {own ? <Tm t="z : δ ⊢ λu : γ. z : γ → δ" s={34} x={TX} y={TY + 270} o={S.lin('17.0s', 10)} /> : null}
          <Cap x={TX} y={TY + 330} at="17.0s" s={26} c={C.dim}>for any δ</Cap>
          <Cap x={TX} y={TY + 380} at="17.0s" s={30} c={C.text} wt={700}>Subterm Lemma: every piece of a legal term is legal</Cap>
          {S.on('21.0s') ? <Badge t="γ → β" s={34} x={TX + tw(T, s) / 2} y={TY - 50} anchor="c" o={S.lin('21.0s', 10)} /> : null}
          <Cap x={TX} y={TY + 440} at="21.0s" s={30} c={C.lilac} wt={700}>Uniqueness of Types: at most one type</Cap>
          {S.on('22.6s') ? <Tm t="(λzu. z)(yx)" s={s} x={1300} y={TY} o={S.lin('22.6s', 10)} /> : null}
          <Lab x={1300} y={TY - 60} s={24} o={S.on('22.6s') ? S.lin('22.6s', 10) : 0}>Curry-style</Lab>
          {many > 0 ? ['δ → α', 'γ → β', '(α → α) → α → β'].map((b, i) => (
            <Badge key={b} t={b} s={28} x={1300 + 140 + (i - 1) * 60 * many} y={TY + 80 + i * 70 * many} anchor="c" o={many} />
          )) : null}
        </div>
      ) : null}
    </>
  );
};
const len = (t: string) => Array.from(t).length;
void Rail;
