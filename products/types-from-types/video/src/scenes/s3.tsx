// Scenes for section 3: Kinds
import React from 'react';
import {C, M, H, In, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Ex, Badge, Cap, Machine, machGeo, Drop, Layer, Shelf, Wires, Sprig, KT, MiniMach, chX, lerp, clamp01, exW, txt, CW} from '../motifs';

// ---------------------------------------------------------------- F09 Kinds
const GALLERY: {k: KT; t: string; at: string}[] = [
  {k: 's', t: '∗', at: '15.92s'},
  {k: ['s', 's'], t: '∗ → ∗', at: '16.96s'},
  {k: ['s', ['s', 's']], t: '∗ → ∗ → ∗', at: '18.32s'},
  {k: [['s', 's'], 's'], t: '(∗ → ∗) → ∗', at: '22.4s'},
  {k: [['s', 's'], ['s', 's']], t: '(∗ → ∗) → ∗ → ∗', at: '22.4s'},
  {k: ['s', [['s', 's'], 's']], t: '∗ → (∗ → ∗) → ∗', at: '22.4s'},
];
export const F09: React.FC = () => {
  const S = useS();
  const GY = 860;
  const xs = [190, 420, 680, 970, 1290, 1620];
  const hedge = S.ease('26.8s', 20);
  const gal = S.on('gallery') ? 1 - 0.6 * 0 : 1;
  void gal;
  return (
    <>
      <H color={M.kd}>Kinds</H>
      <In at="1.76s" x={120} y={260}><Ex t="K = ∗ | K → K" s={56} /></In>
      <Cap x={120} y={340} at="1.76s" d={8} s={24}>a kind is ∗, or an arrow between kinds</Cap>
      <Sprig x={740} y={470} k="s" g={S.ease('3.68s', 16)} />
      <Cap x={700} y={486} at="3.68s" s={22}>stops</Cap>
      <Sprig x={900} y={470} k={['s', 's']} g={S.ease('5.2s', 18)} />
      <Cap x={870} y={486} at="5.2s" s={22}>forks</Cap>
      {/* right grouping */}
      <Sprig x={1340} y={490} k={['s', ['s', 's']]} g={S.ease('right', 30, 10)} box={S.ease('12.24s', 12)} />
      <In at="right" d={10} x={1480} y={290}><Ex t="∗ → ∗ → ∗" s={40} /></In>
      <In at="12.24s" x={1480} y={360}><Ex t="∗ → (∗ → ∗)" s={40} /></In>
      <Cap x={1480} y={420} at="11.68s" s={22}>groups to the right</Cap>
      {/* the gallery, a low hedge */}
      {hedge > 0 ? <div style={{position: 'absolute', left: 120, top: GY - 50, width: 1680 * hedge, height: 50, borderRadius: '30px 30px 6px 6px', background: 'linear-gradient(180deg, #3d5a3a, #2a3d28)', opacity: 0.85}} /> : null}
      {GALLERY.map((gk, i) => (
        <React.Fragment key={i}>
          <Sprig x={xs[i]} y={GY} k={gk.k} g={S.ease(gk.at, 24, i >= 3 ? (i - 3) * 6 : 0)} mach={i >= 3 ? S.lin('24.08s', 12) : 0} sp={54} dh={56} />
          <In at={gk.at} d={(i >= 3 ? (i - 3) * 6 : 0) + 14} x={xs[i] - 150} y={GY + 18} w={300}><div style={{display: 'flex', justifyContent: 'center'}}><Ex t={gk.t} s={28} /></div></In>
        </React.Fragment>
      ))}
      <Cap x={1060} y={600} at="24.08s" s={24} c={M.ty}>these take a machine</Cap>
      <Cap x={960} y={GY + 76} w={1200} center at="26.8s" s={32} c={M.kd} wt={700}>kinds: the types of type constructors</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F10 Variables that are machines
export const F10: React.FC = () => {
  const S = useS();
  const A = 1 - S.lin('through', 14);
  const B = S.on('through') ? S.lin('through', 14, 8) : 0;
  const gm = machGeo(640, 300, 360);
  const mm = machGeo(640, 610, 440);
  const id = S.ease('23.44s', 22);
  return (
    <>
      <H color={M.ty}>Variables that are machines</H>
      {A > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: A}}>
          <Shelf x={120} y={240} items={[{t: 'γ : ∗'}, {t: 'α : ∗ → ∗', o: S.lin('5.36s', 12)}]} s={30} />
          <Machine x={640} y={300} w={360} ghost hop="∗" out="∗" o={S.ease('8.16s', 14)} />
          <Cap x={640} y={540} at="8.16s" s={24} c={M.ty}>α: an unknown machine</Cap>
          {S.on('10.52s') ? <Drop t="γ" x0={gm.hx - 200} y0={gm.hy - 60} x1={gm.hx} y1={gm.hy + 30} p={S.ease('10.52s', 16)} s={34} sink /> : null}
          {S.on('12.32s') ? (
            <div style={{position: 'absolute', left: lerp(gm.cx - 60, gm.cx + 30, S.ease('12.32s', 14)), top: lerp(gm.cy - 20, gm.cy + 10, S.ease('12.32s', 14)), opacity: S.lin('12.32s', 8)}}>
              <Badge t="α γ : ∗" s={34} fill={0.22} />
            </div>
          ) : null}
          {/* abstract over the machine */}
          <In at="abstract" x={120} y={660}><Ex t="λα : ∗ → ∗. α γ" s={42} /></In>
          <Machine x={640} y={610} w={440} mhop label="λα : ∗ → ∗. α γ" ls={30} hop="∗ → ∗" out="∗" kls={34} o={S.ease('16.12s', 16)} />
          <In at="18.32s" x={120} y={740}><Ex t=": (∗ → ∗) → ∗" s={42} /></In>
          {/* feed it the identity */}
          {S.on('23.44s') ? (
            <div style={{position: 'absolute', left: lerp(160, mm.hx - 90, id), top: lerp(860, mm.hy - 6, id), opacity: 1 - clamp01((id - 0.85) / 0.15)}}>
              <Badge t="λβ : ∗. β" s={28} fill={0.22} />
            </div>
          ) : null}
          {S.on('25.92s') ? (
            <div style={{position: 'absolute', left: lerp(mm.cx - 40, mm.cx + 40, S.ease('25.92s', 14)), top: lerp(mm.cy - 20, mm.cy + 16, S.ease('25.92s', 14)), opacity: S.lin('25.92s', 8)}}>
              <Badge t="γ" s={36} fill={0.22} />
            </div>
          ) : null}
          <In at="25.92s" d={6} x={1250} y={690}><Ex t="(λα : ∗ → ∗. α γ)(λβ : ∗. β)  ↠β  γ" s={28} /></In>
          <Cap x={1250} y={740} at="25.92s" d={10} s={24} c={M.kd}>kind ∗</Cap>
          <Cap x={160} y={820} at="23.44s" s={22}>the identity on types</Cap>
        </div>
      ) : null}
      {B > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: B}}>
          <Ex t="λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗)" s={40} x={120} y={250} />
          <Machine x={160} y={430} w={400} mhop label="λα : ∗ → ∗. α" ls={30} hop="∗ → ∗" out="∗ → ∗" kls={30} />
          {(() => {
            const p = S.ease('27.6s', 40);
            const g = machGeo(160, 430, 400);
            const inP = clamp01(p * 2), outP = clamp01(p * 2 - 1);
            return (
              <>
                {p < 0.5 ? <MiniMach x={lerp(g.hx - 140, g.hx - 35, inP)} y={lerp(g.hy - 120, g.hy + 10, inP)} o={1 - clamp01((inP - 0.8) / 0.2)} /> : null}
                {p >= 0.5 ? <MiniMach x={lerp(g.cx - 40, g.cx + 20, outP)} y={lerp(g.cy - 30, g.cy + 30, outP)} o={clamp01(outP * 3)} /> : null}
                <Cap x={160} y={g.cy + 110} at="27.6s" d={30} s={26}>the same machine comes out</Cap>
              </>
            );
          })()}
          {/* pots: the container is the parameter */}
          {S.on('33.04s') ? (
            <div style={{position: 'absolute', left: 900, top: 360, width: 880, height: 560, opacity: S.lin('33.04s', 12), borderRadius: 10, background: '#e9e3d4', border: '3px solid #b9ab88'}}>
              <div style={{position: 'absolute', left: 24, top: 14, ...txt(22, 800, '#6b6250'), letterSpacing: 2, textTransform: 'uppercase'}}>planting plan</div>
            </div>
          ) : null}
          {S.on('33.04s') ? (() => {
            const pots = [{t: 'List', at: '34s', sh: 'M0,0 L160,0 L140,130 L20,130 Z', c: '#b8774f'}, {t: 'Maybe', at: '34.84s', sh: 'M10,0 L150,0 Q170,70 120,130 L40,130 Q-10,70 10,0 Z', c: '#8f6d9e'}, {t: 'Tree', at: '36s', sh: 'M0,20 L160,20 L160,130 L0,130 Z M-10,0 L170,0 L170,22 L-10,22 Z', c: '#5f8a6a'}];
            let cur = -1;
            pots.forEach((p, i) => { if (S.on(p.at)) cur = i; });
            const SX = 1260, SY = 660;
            const lit = S.lin('38.32s', 12);
            return (
              <>
                <Layer>
                  <rect x={SX - 20} y={SY - 20} width={200} height={170} rx={12} fill="none" stroke={lit > 0 ? M.kd : '#7a6e55'} strokeWidth={3} strokeDasharray="10 8" />
                  {cur >= 0 ? (() => {
                    const p = pots[cur];
                    const d = S.ease(p.at, 14);
                    return (
                      <g transform={`translate(${SX},${SY - 120 * (1 - d)})`} opacity={clamp01(d * 2)}>
                        <path d={p.sh} fill={p.c} stroke="#3b3226" strokeWidth={3} />
                      </g>
                    );
                  })() : null}
                  {/* the plant inside stays the same */}
                  <g transform={`translate(${SX + 80},${SY + 4})`}>
                    <path d="M0,0 q-4,-60 0,-120" stroke="#4f7a3f" strokeWidth={5} fill="none" />
                    <path d="M0,-50 q-40,-10 -46,-40 q36,2 46,30" fill="#6f9a58" />
                    <path d="M0,-80 q40,-10 46,-40 q-36,2 -46,30" fill="#6f9a58" />
                    <circle cx={0} cy={-126} r={12} fill="#b39dff" />
                  </g>
                </Layer>
                {cur >= 0 ? <div style={{position: 'absolute', left: SX + 220, top: SY + 50}}><Ex t={pots[cur].t} s={36} c="#4a3fa0" /></div> : null}
                <div style={{position: 'absolute', left: SX - 20, top: SY + 166, padding: '4px 12px', borderRadius: 8, background: lit > 0 ? rgba(M.kd, 0.2 + 0.5 * lit) : 'transparent'}}>
                  <Ex t={lit > 0 ? 'f : ∗ → ∗' : 'f'} s={32} c={lit > 0 ? '#3a1a2c' : '#3b3226'} />
                </div>
                <div style={{position: 'absolute', left: 1600, top: 380}}><Illus x={0} y={0} t="for example" at="34s" /></div>
                <div style={{position: 'absolute', left: 930, top: 420, ...txt(26, 600, '#4f4838')}}>Haskell: one piece of code for any container</div>
              </>
            );
          })() : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F11 Twice, on types
export const F11: React.FC = () => {
  const S = useS();
  const T = 'T ≡ λα : ∗. λβ : ∗ → ∗. β(β α)', TS = 46, TX = 120, TY = 250;
  const pulse = (k: string) => S.on(k) ? Math.sin(clamp01(S.lin(k, 16)) * Math.PI) : 0;
  const idOn = S.ease('14.48s', 16);
  const merge = S.ease('17.28s', 20);
  const FX = 400;
  const gens = [
    {a: 'nat', b: 'nat', y: 880, at: '10s'},
    {a: 'List nat', b: 'nat', y: 740, at: '10.64s'},
    {a: 'List (List nat)', b: 'nat', y: 600, at: '12.4s'},
  ];
  return (
    <>
      <H color={M.tl}>Twice, on types</H>
      <Ex t={T} s={TS} x={TX} y={TY} glow={{24: pulse('4s') ? 0 : 0, 26: 0}} cols={{}} />
      {/* pulses: inner β then outer β */}
      {[{i: 26, k: '4s'}, {i: 24, k: '4.4s'}].map((p, j) => pulse(p.k) > 0 ? <div key={j} style={{position: 'absolute', left: chX(TX, TS, p.i) - 22, top: TY - 2, width: 44, height: TS * 1.3, borderRadius: 10, background: rgba(M.ty, 0.4 * pulse(p.k))}} /> : null)}
      <Wires x={TX} y={TY} s={TS} a={5} bs={[28]} c={M.tl} p={S.ease(0, 16, 4)} depth={30} />
      <Wires x={TX} y={TY} s={TS} a={13} bs={[24, 26]} c={M.tl} p={S.ease(0, 16, 10)} depth={44} />
      <In at="5.28s" x={TX + 4 * TS * CW} y={TY + 120}><Ex t=": ∗ → (∗ → ∗) → ∗" s={40} /></In>
      <Shelf x={1240} y={240} items={[{t: 'nat : ∗'}, {t: 'List : ∗ → ∗'}]} s={30} o={S.lin('feed', 12)} />
      {/* two generations */}
      <Layer>
        {gens.map((g, i) => i > 0 && S.on(g.at) ? <line key={i} x1={FX} y1={gens[i - 1].y} x2={FX} y2={lerp(gens[i - 1].y, g.y + 56, S.ease(g.at, 14))} stroke={C.stem} strokeWidth={3} opacity={1 - merge} /> : null)}
      </Layer>
      {gens.map((g, i) => {
        if (!S.on(g.at)) return null;
        const o = S.lin(g.at, 10);
        const y = lerp(g.y, gens[0].y, merge);
        const label = idOn > 0.5 ? g.b : g.a;
        const fl = idOn > 0 && idOn < 1 ? Math.abs(idOn - 0.5) * 2 : 1;
        return (
          <div key={i} style={{position: 'absolute', left: FX - 200, top: y, width: 400, display: 'flex', justifyContent: 'center', opacity: o * fl * (i > 0 ? 1 - clamp01((merge - 0.85) / 0.15) : 1)}}>
            <Badge t={label} s={34} fill={0.18} />
          </div>
        );
      })}
      <Cap x={FX + 160} y={760} at="10.64s" out="14.48s" s={22}>child</Cap>
      <Cap x={FX + 230} y={620} at="12.4s" out="14.48s" s={22}>grandchild</Cap>
      <In at="12.4s" x={760} y={600}><Ex t="T nat List  ↠β  List (List nat)" s={34} /></In>
      <Cap x={760} y={652} at="12.4s" d={8} s={24}>a list of lists of numbers</Cap>
      <In at="14.48s" x={1240} y={420}><Badge t="λγ : ∗. γ" s={32} c={M.ty} /></In>
      <Cap x={1500} y={432} at="14.48s" d={6} s={24}>in place of List</Cap>
      <In at="19.52s" x={760} y={760}><Ex t="T nat (λγ : ∗. γ)  ↠β  nat     : ∗" s={34} /></In>
      <Cap x={760} y={812} at="19.52s" d={8} s={24}>running it twice changes nothing</Cap>
    </>
  );
};
