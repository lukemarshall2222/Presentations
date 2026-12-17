// Chapters 3–4: 7-1 (lifted off the board), 8-1 (orphaned proofs).
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Note} from '../pat';
import {Rail, R, G, File, Folder, Term, DANGLING, DRY, mix, clamp01} from '../kte';

// ---------------------------------------------------------------- 7-1 · lifted off the board
const BX = 110, BY = 200, BW = 800, BH = 400;
const PKG = ['a', 'b', 'c'];
const CARD_W = 200, CARD_H = 160;
const cardX = (i: number) => BX + 60 + i * 240, CARD_Y = BY + 120;
const PkgCard: React.FC<{name: string; lit?: boolean}> = ({name, lit}) => (
  <div style={{width: CARD_W, height: CARD_H, boxSizing: 'border-box', borderRadius: 16, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${lit ? C.gold : C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
    <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, letterSpacing: 1.5, textTransform: 'uppercase'}}>package</div>
    <div style={{fontFamily: MONO, fontSize: 60, fontWeight: 700, color: lit ? C.gold : C.text, lineHeight: 1.1}}>{name}</div>
  </div>
);
const TOML = [
  {t: '[workspace]'},
  {t: 'members = ["a", "b", "c"]'},
  {t: 'default-members = ["a"]'},
  {t: ''},
  {t: '[workspace.metadata.creusot]'},
  {t: 'default-members = ["b"]'},
];
const LIST = [
  ['[workspace.metadata.creusot]', 'Creusot’s own setting'],
  ['[workspace]', 'Cargo’s setting'],
  ['Cargo’s fallback', 'the root package, or every member'],
];
export const S0301: React.FC = () => {
  const S = useS();
  // card a lifts on "-p", settles back; card b lifts on the answer and stays up
  const liftA = S.on('board') ? Math.min(S.ease('board', 18, 16), 1 - S.ease('list', 16, -6)) : 0;
  const liftB = S.ease('ans', 18, 4);
  const lift = (i: number) => (i === 0 ? liftA : i === 1 ? liftB : 0);
  return (
    <>
      <Title at="board">Which packages</Title>
      <In at="board" x={BX} y={BY} from="fade">
        <div style={{width: BW, height: BH, boxSizing: 'border-box', borderRadius: 22, border: `2.5px solid ${C.line}`, background: rgba(C.slate, 0.07), color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase', padding: '20px 28px'}}>workspace</div>
        </div>
      </In>
      {PKG.map((n, i) => {
        const l = lift(i);
        const x = cardX(i), y = CARD_Y;
        if (!S.on('board')) return null;
        const o = S.lin('board', 12, 4 + i * 4);
        if (l > 0.01) {
          return (
            <Fx key={n} x={x - 40} y={y - 60} w={CARD_W + 110} h={CARD_H + 130} style={{opacity: o}}
              effects={[dropShadow({radius: 6 + 26 * l, offsetX: 6 + 14 * l, offsetY: 8 + 30 * l, opacity: 0.35 + 0.4 * l, color: '#000000'})]}>
              <div style={{position: 'absolute', left: 40, top: 60 - 34 * l, transform: `scale(${1 + 0.06 * l})`}}><PkgCard name={n} lit={l > 0.5} /></div>
            </Fx>
          );
        }
        return <div key={n} style={{position: 'absolute', left: x, top: y, opacity: o}}><PkgCard name={n} /></div>;
      })}
      {/* who decides, in order */}
      {LIST.map(([k, v], i) => {
        const lit = i === 0 && S.on('ans');
        return (
          <In key={k} at="list" d={i * 10} x={980} y={200 + i * 78} w={860} from="left">
            <div style={{display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
              <div style={{width: 46, height: 46, borderRadius: 99, flex: 'none', background: lit ? C.gold : C.panel2, border: `2px solid ${lit ? C.gold : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: lit ? C.bg : C.text}}>{i + 1}</div>
              <div>
                <div style={{fontFamily: i < 2 ? MONO : FONT, fontSize: 26, fontWeight: 700, color: lit ? C.gold : C.text, whiteSpace: 'nowrap'}}>{k}</div>
                <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim}}>{v}</div>
              </div>
            </div>
          </In>
        );
      })}
      <Src x={980} y={470} w={680} s={22} title="Cargo.toml" lines={TOML} at="q" hl={[{at: 'ans', a: 6, b: 6, c: C.gold}]} />
      <Illus x={1450} y={476} t="for example" at="q" />
      <Ring x={1790} y={600} />
      <In at="ans" d={20} x={980} y={740} w={860} from="up"><T s={28} w={800} c={C.gold}>package b: Creusot’s own setting wins</T></In>
      {/* not compiled */}
      {['tests', 'examples', 'benches'].map((n, i) => (
        <In key={n} at="tests" d={i * 6} x={BX + 30 + i * 250} y={BY + BH + 30} from="up">
          <div style={{width: 220, padding: '10px 0', textAlign: 'center', borderRadius: 12, border: `2px dashed ${C.line}`, background: rgba(C.slate, 0.06), opacity: 0.85, color: C.text}}>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{n}</div>
            <div style={{fontFamily: FONT, fontSize: 19, fontWeight: 700, color: C.dim}}>not compiled</div>
          </div>
        </In>
      ))}
      <In at="tests" d={24} x={BX + 30} y={BY + BH + 140} from="fade"><T s={24} w={600} c={C.dim}>only libraries and binaries are compiled</T></In>
      <Rail items={[R.only, R.erasure, R.pattern, R.i, R.replay, R.j,
        {t: '-p a', c: G.sel, at: 'board', d: 8, out: 'q'},
        {...R.cargo, at: 'dash', d: 4, sub: <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.dim}}>to Cargo</div>}]} />
    </>
  );
};

// ---------------------------------------------------------------- 8-1 · orphaned proofs
const FX0 = 560, FY0 = 230;
export const S0401: React.FC = () => {
  const S = useS();
  const ren = S.lin('rename', 14);
  const follow = S.ease('rename', 20, 10);
  const dust = S.on('rename', 30) ? S.lin('rename', 40, 30) : 0;
  const sweep = S.ease('sweep', 26, 20);
  const termOut = S.on('dry');
  const docO = S.lin('doc', 14);
  const G2 = {x: FX0 + 30, y: FY0 + 136, w: 400, h: 156}; // the proof-file group
  const group = (
    <div style={{position: 'absolute', left: 0, top: 0, width: G2.w, height: G2.h, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.slate, 0.16), border: `2px solid ${rgba(C.slate, 0.5)}`, color: C.text}}>
      <Folder x={14} y={8} name="foo/" s={26} />
      <File x={60} y={58} name="proof.json" c={C.teal} s={24} />
      <File x={60} y={104} name="why3session.xml" c={C.teal} s={24} />
    </div>
  );
  return (
    <>
      <Title at="files">Keeping things tidy</Title>
      {/* the Rust function */}
      <In at="files" x={120} y={FY0 + 20} from="left">
        <div style={{position: 'relative', width: 300, height: 60, borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, color: C.text}}>
          <div style={{position: 'absolute', left: 20, top: 10, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: 1 - ren}}><span style={{color: '#d6a8e8'}}>fn</span> foo()</div>
          <div style={{position: 'absolute', left: 20, top: 10, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: ren}}><span style={{color: '#d6a8e8'}}>fn</span> bar()</div>
        </div>
      </In>
      <In at="files" d={4} x={120} y={FY0 + 96} from="fade"><T s={22} w={600} c={C.dim}>src/lib.rs</T></In>
      <Illus x={120} y={FY0 + 140} t="for example" at="files" />
      <In at="files" d={6} x={FX0} y={FY0 - 50} from="fade"><Folder x={0} y={0} name="verif/demo/" s={24} /></In>
      <Svg>
        <Arrow x1={430} y1={FY0 + 50} x2={FX0 + 30} y2={FY0 + 50 + follow * 0} at="files" d={10} color={rgba(C.blue, 0.8)} w={4} />
        <Arrow x1={FX0 + 60} y1={FY0 + 74} x2={FX0 + 60} y2={FY0 + 140} at="files" d={18} out="rename" color={rgba(C.teal, 0.8)} w={4} />
      </Svg>
      {/* the Coma file follows the rename */}
      <In at="files" d={10} x={FX0 + 40} y={FY0 + 30} from="fade">
        <div style={{position: 'relative', color: C.text}}>
          <File x={0} y={0} name="foo.coma" c={C.blue} s={26} o={1 - ren} />
          <File x={0} y={0} name="bar.coma" c={C.blue} s={26} o={ren} />
        </div>
      </In>
      {/* the proof files stay behind, orphaned, and gather dust */}
      {S.on('files', 18) && sweep < 0.999 ? (
        dust > 0.01 ? (
          <Fx x={G2.x + sweep * 300} y={G2.y} w={G2.w} h={G2.h} style={{opacity: S.lin('files', 12, 18) * (1 - sweep)}} effects={[speckle({density: 0.5 * dust, size: 3 + 7 * dust, randomness: 1})]}>
            {group}
          </Fx>
        ) : <div style={{position: 'absolute', left: G2.x, top: G2.y, opacity: S.lin('files', 12, 18)}}>{group}</div>
      ) : null}
      <In at="rename" d={34} x={G2.x} y={G2.y + G2.h + 10} w={420} from="fade" out="sweep"><T s={24} w={700} c={C.orange}>orphaned: no foo.coma any more</T></In>
      <In at="sweep" d={40} x={G2.x} y={G2.y + 40} w={460} from="fade"><T s={24} w={600} c={C.dim}>to keep a proof, move it by hand;<br />otherwise, <span style={{fontFamily: MONO, color: C.text}}>clean</span></T></In>
      {/* the warning, then the dry run */}
      <Term x={1080} y={200} w={760} s={21} at="warn" out="dry" lines={[{t: DANGLING[0], c: C.amber}, {t: DANGLING[1], c: C.text}, {t: DANGLING[2], c: C.dim}]} file="cargo-creusot/src/main.rs" />
      {termOut ? <Term x={1080} y={200} w={760} s={21} at="dry" title="cargo creusot clean --dry-run" lines={[{t: DRY[0], c: C.dim}, {t: DRY[1], c: C.text}]} file="cargo-creusot/src/main.rs" /> : null}
      {/* doc */}
      {S.on('doc') ? (
        <div style={{position: 'absolute', left: 120, top: 520, width: 800, opacity: docO, transform: `translateY(${(1 - docO) * 20}px)`, borderRadius: 14, background: '#f3efe6', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', padding: '18px 24px', boxSizing: 'border-box', color: '#16181d'}}>
          <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 700, color: '#6b7280', letterSpacing: 1.5, textTransform: 'uppercase'}}>cargo creusot doc</div>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#16181d', marginTop: 6}}>pub fn add_one(a: i64) -&gt; i64</div>
          <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: '#6a4fd0', marginTop: 8}}>requires a@ &lt; i64::MAX@</div>
          <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: '#6a4fd0'}}>ensures result@ == a@ + 1</div>
          <div style={{fontFamily: FONT, fontSize: 18, fontWeight: 600, color: '#6b7280', marginTop: 8}}>the add_one that cargo creusot new writes</div>
        </div>
      ) : null}
      {/* why3: for troubleshooting */}
      <In at="direct" x={1080} y={480} w={760} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: G.sub, padding: '5px 14px', borderRadius: 8, border: `2px solid ${G.sub}`, background: rgba(G.sub, 0.14)}}>why3 ide | replay</div>
          <T s={24} w={600} c={C.dim}>for troubleshooting</T>
        </div>
      </In>
      <In at="direct" d={30} x={1080} y={550} w={760} from="fade"><T s={24} w={700} c={C.teal}><span style={{fontFamily: MONO}}>-i</span> is the safer door: it rebuilds first</T></In>
      <Rail items={[R.only, R.erasure, R.pattern, R.pkg, {...R.i, lit: 'direct'}, R.replay, R.j, R.cargo]}
        subs={[
          {t: 'clean --dry-run', c: G.sub, at: 'dry', d: 2, out: 'sweep'},
          {t: 'clean', c: G.sub, at: 'sweep', d: 2},
          {t: 'doc', c: G.sub, at: 'doc', d: 2},
          {t: 'why3', c: G.sub, at: 'direct', d: 2},
        ]} />
    </>
  );
};
