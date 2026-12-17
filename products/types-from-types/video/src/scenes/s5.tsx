// Scenes for section 5: No type without a derivation
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, M, H, In, Ring, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Ex, Badge, Cap, Machine, machGeo, Layer, Shelf, Rule, Dial, Bed, Sprout, Tree, lerp, clamp01, exW, txt, CW} from '../motifs';

// ---------------------------------------------------------------- F15 The list of types is gone
export const F15: React.FC = () => {
  const S = useS();
  const crumble = S.ease('6.64s', 30);
  const EX = '(λα : ∗. α → α)(λβ : ∗. β)', ES = 46, EXX = 600, EY = 270;
  const W = Math.round(exW(EX, ES) + 40), Hh = 90;
  const mg = machGeo(1340, 580, 380);
  const feed = S.ease('12.08s', 18);
  const red = S.on('12.08s') ? S.lin('12.08s', 10, 16) : 0;
  // the lilac cast, then the sweep that corrects it (14.24 s to about 17.3 s)
  const cast = S.ease('14.24s', 14);
  const sweep = S.ease('15.76s', 45);
  const fxOn = S.on('14.24s') && sweep < 1;
  const sx = sweep * W;
  const body = (
    <div style={{position: 'absolute', left: 20, top: 10}}>
      <Ex t={EX} s={ES} />
    </div>
  );
  return (
    <>
      <H color={M.ty}>The list of types is gone</H>
      {/* the catalogue, handed in from outside, then crumbling */}
      {crumble < 1 ? (
        <>
          <div style={{position: 'absolute', left: 140, top: 260 + crumble * 120, width: 360, height: 440, opacity: (1 - crumble) * S.lin(0, 12), borderRadius: 6, background: '#ece6d6', filter: `grayscale(${crumble})`, transform: `rotate(${crumble * 8}deg)`, clipPath: crumble > 0 ? `polygon(0 0, 100% 0, 100% ${100 - 40 * crumble}%, 70% ${100 - 20 * crumble}%, 40% ${100 - 50 * crumble}%, 0 ${100 - 30 * crumble}%)` : undefined}}>
            <div style={{padding: '16px 24px 0', ...txt(22, 800, '#7a6a48'), letterSpacing: 3, textTransform: 'uppercase'}}>catalogue</div>
            <div style={{padding: '0 24px', ...txt(42, 800, '#2a2c33')}}>types</div>
            {['α', 'β', 'α → β', 'β → α', '…'].map((t, i) => <div key={i} style={{padding: '4px 24px'}}><Ex t={t} s={30} c="#5b48b8" /></div>)}
          </div>
          <Layer o={1 - crumble}>
            <path d={`M20,480 L130,480`} stroke={C.dim} strokeWidth={4} />
            <path d="M116,468 L134,480 L116,492" fill="none" stroke={C.dim} strokeWidth={4} />
          </Layer>
          <Cap x={24} y={500} at="4s" s={26} out="6.64s">given</Cap>
        </>
      ) : null}
      {/* the junk expression, with its colour cast */}
      {S.on('10.44s') ? (
        <div style={{opacity: S.lin('10.44s', 12)}}>
          {fxOn ? (
            <>
              <div style={{position: 'absolute', left: EXX - 20, top: EY - 10, width: W, height: Hh, clipPath: `inset(0 ${W - sx}px 0 0)`}}>{body}</div>
              <div style={{position: 'absolute', left: EXX - 20, top: EY - 10, width: W, height: Hh, clipPath: `inset(0 0 0 ${sx}px)`}}>
                <Fx w={W} h={Hh} effects={[colorCorrection({tint: 0.75 * cast, temperature: -0.45 * cast, saturation: lerp(1, 0.55, cast), exposure: 0.25 * cast})]}>
                  <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(M.ty, 0.28 * cast)}} />
                  {body}
                </Fx>
              </div>
              {sweep > 0 ? <div style={{position: 'absolute', left: EXX - 20 + sx - 2, top: EY - 18, width: 4, height: Hh + 16, background: C.text, opacity: 0.8}} /> : null}
            </>
          ) : <div style={{position: 'absolute', left: EXX - 20, top: EY - 10, width: W, height: Hh}}>{body}</div>}
        </div>
      ) : null}
      {/* a type badge while it passes for a type; gone in true colour */}
      {cast > 0 && sweep < 1 ? <div style={{position: 'absolute', left: EXX + 200, top: EY + 96, opacity: cast * (1 - sweep)}}><Badge t=": ∗" s={34} /></div> : null}
      <Cap x={EXX + 300} y={EY + 104} at="14.24s" out="15.76s" s={26} c={M.ty}>looks like a type</Cap>
      {S.on('15.76s', 30) ? (
        <div style={{position: 'absolute', left: EXX + 15 * ES * CW, top: EY + 74, opacity: S.lin('15.76s', 12, 30)}}>
          <div style={{width: 11 * ES * CW, height: 4, borderRadius: 2, background: M.kd}} />
          <div style={{marginTop: 10, display: 'flex', gap: 12, alignItems: 'center', whiteSpace: 'nowrap'}}><Ex t="∗ → ∗" s={32} /><span style={txt(24, 600, C.dim)}><i>a machine, where a type should be</i></span></div>
        </div>
      ) : null}
      {/* the machine with its ∗ hopper, fed a machine */}
      <Machine x={1340} y={580} w={380} label="λα : ∗. α → α" ls={28} hop="∗" out="∗" red={red} o={S.lin('12.08s', 12) * (1 - S.lin('23s', 12))} />
      {S.on('12.08s') ? (
        <div style={{position: 'absolute', left: lerp(EXX + 17 * ES * CW, mg.hx - 90, feed), top: lerp(EY + 10, mg.hy - 24, feed), opacity: S.lin('12.08s', 8) * (1 - S.lin('23s', 12))}}>
          <Badge t="λβ : ∗. β" s={28} fill={0.25} />
        </div>
      ) : null}
      {/* the principle */}
      <Cap x={600} y={540} at="18s" s={36} c={C.text} wt={700}>looks like a type ≠ is a type</Cap>
      <In at="23.4s" x={120} y={700} w={500}>
        <Ex t="Γ ⊢ A : ∗" s={48} />
        <div style={{display: 'flex', gap: 16, marginTop: 8}}><span style={txt(26, 600, C.dim)}><i>A is a type</i></span><span style={{...txt(26, 800, M.ok)}}>derive it</span></div>
      </In>
      <In at="28.56s" x={720} y={700} w={500}>
        <Ex t="Γ ⊢ K : □" s={48} />
        <div style={{marginTop: 8}}><span style={txt(26, 600, C.dim)}><i>K is a kind</i></span></div>
      </In>
      <In at="32.72s" x={1320} y={700} w={500} from="right">
        <Ex t="Γ ⊢ M : A" s={48} />
        <div style={{marginTop: 8}}><span style={txt(26, 600, C.dim)}><i>M has type A</i></span></div>
      </In>
      <Cap x={960} y={880} w={900} center at="32.72s" d={12} s={30} c={C.text}>one shape, three uses</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F16 (sort) and the new (var)
/** A labelled plant (a derived judgement) or a cutting tag. */
const Plant: React.FC<{x: number; y: number; t: string; c: string; g: number; s?: number}> = ({x, y, t, c, g, s = 26}) => g > 0 ? (
  <>
    <Layer><Sprout x={x} y={y} h={70} g={g} c={c} leaves={3} /></Layer>
    <div style={{position: 'absolute', left: x - exW(t, s) / 2 - 10, top: y - 70 * g - s * 1.6, opacity: clamp01(g * 1.5)}}><Badge t={t} s={s} c={c} fill={0.2} style={{background: rgba(C.bg, 0.9)}} /></div>
  </>
) : null;
const Tag: React.FC<{x: number; y: number; t: string; o?: number; s?: number; c?: string; dash?: boolean}> = ({x, y, t, o = 1, s = 26, c = M.ctx, dash}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, padding: '2px 12px', borderRadius: '4px 14px 14px 4px', background: rgba(C.panel2, 0.95), border: `2px ${dash ? 'dashed' : 'solid'} ${c}`}}><Ex t={t} s={s} /></div>
) : null;
export const F16: React.FC = () => {
  const S = useS();
  const dialV = S.on('star') ? 1 - S.ease('34.72s', 8) : S.on('box') ? S.ease('26.96s', 8) : 1;
  const face = S.on('25.12s') ? 1 + 0.35 * Math.sin(clamp01(S.lin('25.12s', 24)) * Math.PI) : 1;
  // the bed for (var): a rooted plant on the left, cuttings set at the end
  const BX = 620, BY = 600, BW = 560, BH = 280;
  const phase = S.on('star') ? 2 : S.on('box') ? 1 : 0;
  const rooted = phase === 0 ? [{t: 'A : s', c: M.tm, at: '13.6s'}] : phase === 1 ? [{t: '∗ : □', c: M.kd, at: '29.6s'}, {t: '∗ → ∗ : □', c: M.kd, at: '31.52s'}] : [{t: 'α : ∗', c: M.ty, at: '37.52s'}];
  const cuts = phase === 0 ? [{t: 'x : A', at: '13.6s'}] : phase === 1 ? [{t: 'α : ∗', at: '29.6s'}, {t: 'β : ∗ → ∗', at: '31.52s'}] : [{t: 'x : α', at: '37.52s'}];
  const phaseKey = phase === 0 ? 'var' : phase === 1 ? 'box' : 'star';
  const TBX = 1230, TBY = 600;
  const cols = [
    {s: 's ≡ □', p: '∗ : □', n: 'α : ∗', at: '29.6s'}, {s: 's ≡ □', p: '∗ → ∗ : □', n: 'β : ∗ → ∗', at: '31.52s'},
    {s: 's ≡ ∗', p: 'α : ∗', n: 'x : α', at: '37.52s'}, {s: 's ≡ ∗', p: 'α → β : ∗', n: 'y : α → β', at: '38.32s'},
  ];
  return (
    <>
      <H color={M.kd}>(sort) and the new (var)</H>
      <Rule x={120} y={250} w={420} name="sort" c={M.kd} concl="∅ ⊢ ∗ : □" s={34} o={S.lin('3.76s', 12)} />
      <Cap x={140} y={400} at="3.76s" d={8} s={24}>the one axiom</Cap>
      <Bed x={120} y={720} w={420} h={140} label="∅" o={S.lin('5.04s', 12)} />
      <Plant x={330} y={830} t="∗ : □" c={M.kd} g={S.ease('7.44s', 20)} s={28} />
      {/* (var) with its dial */}
      <Rule x={620} y={250} w={580} name="var" c={M.tm} prem={['Γ ⊢ A : s']} concl="Γ, x : A ⊢ x : A" side="x ∉ Γ" s={32} o={S.lin('var', 12)} dial={dialV} />
      {face !== 1 ? <Dial x={620 + 580 - 56} y={300} r={28 * face} v={dialV} /> : null}
      <Shelf x={620} y={470} items={[{t: 'x : A', o: S.lin('20.32s', 10), tick: S.lin('20.32s', 10, 6)}, {t: 'y : B', o: S.lin('22.04s', 10), dash: true, c: M.bad, dy: -8}]} s={26} o={S.lin('20.32s', 10) * (1 - S.lin('box', 12))} label="the shelf" />
      <Cap x={940} y={490} at="22.04s" out="box" s={22} c={M.bad}>no plant to cut from</Cap>
      <Bed x={BX} y={BY + 100} w={BW} h={BH - 100} o={S.lin('var', 12)} label="Γ" />
      {rooted.map((r, i) => <Plant key={phaseKey + i} x={BX + 90 + i * 150} y={BY + BH - 30} t={r.t} c={r.c} g={S.ease(r.at, 14, -12)} s={24} />)}
      {cuts.map((c, i) => {
        if (!S.on(c.at)) return null;
        const p = S.ease(c.at, 20);
        const x0 = BX + 90 + i * 150, x1 = BX + BW - 170;
        return <Tag key={phaseKey + 'c' + i} x={lerp(x0, x1, p)} y={lerp(BY + 150, BY + 120 + i * 60, p) - Math.sin(p * Math.PI) * 60} t={c.t} s={24} />;
      })}
      <Cap x={BX + BW - 170} y={BY + BH + 8} at="13.6s" out="box" s={22}>a cutting, set at the end</Cap>
      {/* the double-duty table */}
      {S.on('29.6s') ? (
        <div style={{position: 'absolute', left: TBX, top: TBY - 50, width: 580, opacity: S.lin('29.6s', 10)}}>
          <div style={{display: 'grid', gridTemplateColumns: '130px 210px 210px', rowGap: 12, alignItems: 'center'}}>
            <div style={txt(22, 700, C.dim)}>dial</div><div style={txt(22, 700, C.dim)}>premiss</div><div style={txt(22, 700, C.dim)}>declares</div>
            {cols.map((c, i) => (
              <React.Fragment key={i}>
                <div style={{opacity: S.lin(c.at, 10)}}><Ex t={c.s} s={24} /></div>
                <div style={{opacity: S.lin(c.at, 10)}}><Ex t={c.p} s={24} /></div>
                <div style={{opacity: S.lin(c.at, 10)}}><Ex t={c.n} s={24} /></div>
              </React.Fragment>
            ))}
          </div>
        </div>
      ) : null}
      <Cap x={TBX} y={TBY + 200} at="29.6s" s={24} c={M.kd}>type variables (s ≡ □)</Cap>
      <Cap x={TBX} y={TBY + 240} at="37.52s" s={24} c={M.ty}>term variables (s ≡ ∗)</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F17 A first derivation, and three that fail
export const F17: React.FC = () => {
  const S = useS();
  const TS = 34;
  const fails = [
    {n: '?1', t: 'α : ∗, x : α ⊢ α : ∗', at: '20s'},
    {n: '?2', t: 'α : ∗, β : ∗ ⊢ α : ∗', at: '22.56s'},
    {n: '?3', t: 'α : ∗, β : ∗ ⊢ β : ∗', at: '25.72s'},
  ];
  // phase A (derivation, flags) gives way to phase B (the fails) on 'In the context'; B's finished rows dim on the reveal
  const doneA = 1 - S.lin('17.6s', 14);
  const dimB = 1 - 0.75 * S.lin('reveal', 14);
  const FX = 110, FY = 300, FL = 104, FS = 40;
  const needs = S.ease('42s', 18);
  const hover = S.on('46.4s') && !S.on('48.16s') ? S.ease('46.4s', 14) : 0;
  const settle = S.ease('48.16s', 22);
  const bedA = {x: 160, y: 790, w: 560, h: 140}, bed0 = {x: 1240, y: 790, w: 440, h: 140};
  const seedX = S.on('48.16s') ? lerp(bedA.x + bedA.w / 2, bed0.x + bed0.w / 2, settle) : bedA.x + bedA.w / 2;
  const seedY = S.on('48.16s') ? lerp(bedA.y - 50, bed0.y + 70, settle) : lerp(bedA.y - 120, bedA.y - 50, hover) + (hover > 0 ? Math.sin(S.f / 5) * 4 : 0);
  const fx3 = FX + 4 * 30 * CW + 18; // x where (?3)'s formula starts
  return (
    <>
      <H color={M.tm}>A first derivation, and three that fail</H>
      {doneA > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: doneA}}>
          <Tree cx={400} y={520} s={TS} node={{t: 'α : ∗, x : α ⊢ x : α', r: 'var', o: S.lin('9.08s', 10), k: [{t: 'α : ∗ ⊢ α : ∗', r: 'var', o: S.lin('4.72s', 10), k: [{t: '∅ ⊢ ∗ : □', r: 'sort', o: S.lin('2.16s', 10)}]}]}} />
          {[{n: '(1)', y: 520 - 2 * TS * 2.2, at: '2.16s'}, {n: '(2)', y: 520 - TS * 2.2, at: '4.72s'}, {n: '(3)', y: 520, at: '9.08s'}].map((l, i) => <Ex key={i} t={l.n} s={26} c={C.dim} x={60} y={l.y + 6} o={S.lin(l.at, 10)} />)}
          <Dial x={790} y={520 - TS * 2.2 + 30} r={22} v={1} o={S.lin('4.72s', 10)} />
          <Dial x={790} y={520 + 30} r={22} v={0} o={S.lin('9.08s', 10)} />
          {/* the same three lines as flags */}
          {S.on('flags') ? (
            <div style={{opacity: S.lin('flags', 12)}}>
              {[
                {n: '(1)', t: '∗ : □', r: '(sort)', d: 0, y: 250},
                {f: true, t: 'α : ∗', d: 0, y: 316},
                {n: '(2)', t: 'α : ∗', r: '(var)', d: 1, y: 382},
                {f: true, t: 'x : α', d: 1, y: 448},
                {n: '(3)', t: 'x : α', r: '(var)', d: 2, y: 514},
              ].map((r, i) => (
                <React.Fragment key={i}>
                  {r.n ? <Ex t={r.n} s={26} c={C.dim} x={880} y={r.y + 6} /> : null}
                  {r.f ? <div style={{position: 'absolute', left: 950 + r.d * 38, top: r.y - 2, padding: '0 10px', borderRadius: '3px 10px 10px 3px', border: `2px solid ${M.ctx}`, background: rgba(M.ctx, 0.16)}}><Ex t={r.t} s={30} /></div>
                    : <Ex t={r.t} s={TS} x={960 + r.d * 38 + (r.d ? 10 : 0)} y={r.y} />}
                  {r.r ? <Ex t={r.r} s={26} c={r.r === '(sort)' ? M.kd : M.tm} x={1170} y={r.y + 6} /> : null}
                </React.Fragment>
              ))}
              <Layer><line x1={954} y1={350} x2={954} y2={560} stroke={M.ctx} strokeWidth={3} /><line x1={992} y1={482} x2={992} y2={560} stroke={M.ctx} strokeWidth={3} /></Layer>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* (var) concludes only about the last declaration: below the flags while they show, then moved up to the top right */}
      {(() => {
        const up = S.ease('17.6s', 16);
        const RY = lerp(640, 250, up), RX = lerp(880, 1110, up), RW = 440, RS = 30;
        return S.on('fail') ? (
          <>
            <Rule x={RX} y={RY} w={RW} name="var" c={M.tm} prem={['Γ ⊢ A : s']} concl="Γ, x : A ⊢ x : A" s={RS} o={S.lin('fail', 12)} />
            {S.on('16s') ? <div style={{position: 'absolute', left: RX + RW / 2 - exW('Γ, x : A ⊢ x : A', RS) / 2 + 3 * RS * CW, top: RY + 160, width: 5 * RS * CW + 8, height: 42, borderRadius: 8, border: `3px solid ${M.app}`, opacity: S.lin('16s', 10)}} /> : null}
            <Cap x={RX + 10} y={RY + 222} at="16s" d={6} s={28} c={M.app}>only the last declaration</Cap>
          </>
        ) : null;
      })()}
      {fails.map((f, i) => (
        <In key={i} at={f.at} x={FX} y={FY + i * FL} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: i < 2 ? dimB : 1}}>
            <Ex t={`(${f.n})`} s={30} c={M.bad} />
            <Ex t={f.t} s={FS} />
            <span style={txt(36, 800, M.bad)}>✗</span>
          </div>
        </In>
      ))}
      {S.on('31.44s') ? <div style={{position: 'absolute', left: fx3 + 7 * FS * CW, top: FY + 2 * FL + 54, width: 5 * FS * CW, height: 4, background: M.app, opacity: S.lin('31.44s', 10)}} /> : null}
      <Cap x={fx3 + 7 * FS * CW} y={FY + 2 * FL + 66} at="31.44s" s={26} c={M.app}>the last declaration</Cap>
      <Cap x={FX} y={FY + 3 * FL + 40} at="puzzle" s={36} c={C.text} wt={700} o={1 - S.lin("reveal", 14)}>Why does (?3) fail?</Cap>
      <Ring x={1760} y={160} />
      {/* the reveal: a seed that needs bare soil */}
      {S.on('42s') ? (
        <>
          <Layer><path d={`M${fx3 + 9 * FS * CW},${FY + 2 * FL + 100} Q${fx3 + 9 * FS * CW},${bedA.y - 120} ${bedA.x + 110},${bedA.y - 50}`} fill="none" stroke={M.bad} strokeWidth={3.5} strokeDasharray="600 600" strokeDashoffset={600 * (1 - needs)} /></Layer>
          <Bed x={bedA.x} y={bedA.y} w={bedA.w} h={bedA.h} label="α : ∗" ls={30} o={needs} />
          <div style={{position: 'absolute', left: bedA.x + bedA.w / 2 - 60, top: bedA.y + 40, width: 120, height: 60, borderRadius: 30, border: `3px dashed ${M.bad}`, opacity: needs}} />
          <Ex t="(?4) α : ∗ ⊢ ∗ : □" s={34} x={bedA.x + bedA.w + 40} y={bedA.y + 46} o={needs} />
          <Bed x={bed0.x + 180} y={bed0.y} w={bed0.w - 180} h={bed0.h} label="∅" ls={30} o={S.lin('46.4s', 10)} />
        </>
      ) : null}
      {S.on('46.4s') ? (
        <div style={{position: 'absolute', left: (S.on('48.16s') ? lerp(seedX, bed0.x + 180 + (bed0.w - 180) / 2, settle) : seedX) - 70, top: seedY - 40, width: 140, opacity: S.lin('46.4s', 10)}}>
          <div style={{display: 'flex', justifyContent: 'center'}}><Badge t="∗ : □" s={28} c={M.kd} fill={0.3} style={{background: rgba(C.bg, 0.9)}} /></div>
          <div style={{width: 20, height: 26, borderRadius: 10, background: '#b08a5a', margin: '4px auto 0'}} />
        </div>
      ) : null}
      <Cap x={bed0.x + 180} y={bed0.y + bed0.h + 12} at="48.16s" d={10} s={26}>the only place (sort) can sow</Cap>
    </>
  );
};
