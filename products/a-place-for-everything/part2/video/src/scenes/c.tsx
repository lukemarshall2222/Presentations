// Chapters 2 and 3: Re-exporting with pub use; External packages, and std (S0201, S0202, S0301, S0302).
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {R, monoStack} from '../palette';
import {RustCard, TerminalCard, CompilerMessage, paintRust, rustGeom, termGeom} from '../rustkit';
import {Fx, Illus, Lab, lerp} from '../fx';
import {R717, R717MAIN, R717XMAIN, RUN717, E0603, RAND_TOML, RAND_MAIN, RAND_BUILD, B714} from '../ch7';

const Code1: React.FC<{t: string; s?: number; o?: number; style?: React.CSSProperties}> = ({t, s = 28, o = 1, style}) => (
  <div style={{fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: o, ...style}}>{paintRust(t)}</div>
);
const check = (c = C.green) => <span style={{color: c, fontWeight: 800}}>✓</span>;

// ================================================================ S0201 A public shortcut
export const S0201: React.FC = () => {
  const S = useS();
  const WX = 1000, WY = 250, WW = 820, WH = 300;
  const u = -0.5 * S.ease('pub', 40, 6);
  const runOut = 'without';
  return (
    <>
      <H at={0}>A public shortcut</H>
      <RustCard code={R717} x={100} y={250} s={22} title="src/lib.rs" at={0} out="without" hl={[{line: 6, at: 'pub', color: C.green}]} />
      {/* the restaurant's shop window (illustration); its contents slide, the window doesn't */}
      <In at="private" x={WX - 30} y={WY - 40} from="fade" out="without">
        <div style={{position: 'relative', width: WW + 60, height: WH + 80, borderRadius: '24px 24px 8px 8px', background: rgba(C.panel2, 0.9), border: `3px solid ${rgba(C.slate, 0.6)}`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 34, borderRadius: '22px 22px 0 0', background: `repeating-linear-gradient(90deg, ${rgba(C.red, 0.55)} 0 40px, ${rgba(C.text, 0.45)} 40px 80px)`}} />
          <div style={{position: 'absolute', left: 30, top: 40, width: WW, height: WH, borderRadius: 10, overflow: 'hidden', background: '#11151c', border: `3px solid ${rgba(C.slate, 0.8)}`}}>
            <Fx w={WW * 2} h={WH} effects={[uvTranslate({u})]}>
              <div style={{display: 'flex', width: WW * 2, height: WH}}>
                {/* the back of the shop: the internal tree, out of reach */}
                <div style={{position: 'relative', width: WW, height: WH}}>
                  <Lab x={24} y={18} s={20} c={C.dim}>inside: the module tree</Lab>
                  {[['restaurant', 0], ['front_of_house', 1], ['hosting', 2], ['add_to_waitlist', 3]].map(([t, d], k) => (
                    <div key={k} style={{position: 'absolute', left: 60 + (d as number) * 150, top: 70 + (d as number) * 52, fontFamily: monoStack(MONO), fontSize: 26, color: k === 3 ? R.fn : R.type, opacity: 0.45 + 0.1 * (d as number)}}>{t as string}</div>
                  ))}
                </div>
                {/* the front: hosting under a sign */}
                <div style={{position: 'relative', width: WW, height: WH}}>
                  <div style={{position: 'absolute', left: 140, top: 40, padding: '10px 28px', borderRadius: 12, background: rgba(C.gold, 0.16), border: `3px solid ${C.gold}`, fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700}}>{paintRust('restaurant::hosting')}</div>
                  <div style={{position: 'absolute', left: 240, top: 160, padding: '12px 26px', borderRadius: 14, background: rgba(C.teal, 0.16), border: `3px solid ${C.teal}`, fontFamily: monoStack(MONO), fontSize: 34, color: R.type}}>hosting <span style={{color: R.fn}}>· add_to_waitlist</span></div>
                </div>
              </div>
            </Fx>
          </div>
        </div>
      </In>
      <In at="private" d={10} x={WX} y={WY + WH + 54} from="fade" out="without"><Illus rel t="illustration: the shop window" /></In>
      {/* outside code, using the re-export */}
      <RustCard code={R717MAIN} x={100} y={730} s={20} title="src/main.rs · outside the library" at="outside" out={runOut} hl={[{line: 1, at: 'outside', d: 10, color: C.green}]} />
      <TerminalCard x={720} y={730} s={20} at="outside" d={16} lines={RUN717} out={runOut} />
      {/* without the re-export: the long path fails */}
      <RustCard code={R717XMAIN} x={100} y={250} s={24} title="src/main.rs · the long way" at="without" d={8} border={C.red} />
      <CompilerMessage text={E0603} x={100} y={490} s={19} at="without" d={18} />
    </>
  );
};

// ================================================================ S0202 Two ways to see one restaurant
export const S0202: React.FC = () => {
  const S = useS();
  const tiles = [
    {t: 'hosting', g: 0}, {t: 'serving', g: 0}, {t: 'Breakfast', g: 1}, {t: 'Appetizer', g: 1}, {t: 'eat_at_restaurant', g: 2},
  ];
  const groups = ['front_of_house', 'back_of_house', 'crate root'];
  const LX = 100, RX = 1000, Y0 = 300;
  const fly = (i: number) => S.ease('both', 26, i * 7);
  const staffPos = (i: number) => {
    const t = tiles[i];
    const inG = tiles.filter((u, j) => u.g === t.g && j < i).length;
    return {x: LX + 40 + inG * 330, y: Y0 + 70 + t.g * 180};
  };
  const custPos = (i: number) => ({x: RX + 40, y: Y0 + 70 + i * 104});
  return (
    <>
      <H at={0}>Two ways to see one restaurant</H>
      {S.on('why') && !S.on('staff') ? <In at="why" x={0} y={480} w={1920} from="fade"><T s={44} w={700} center c={C.dim}>how the code is built  ≠  how callers think about it</T></In> : null}
      <In at="staff" x={LX} y={Y0 - 50} from="fade"><Lab x={0} y={0} s={28} c={C.text} style={{position: 'relative'}}>staff's view</Lab></In>
      <In at="cust" x={RX} y={Y0 - 50} from="fade"><Lab x={0} y={0} s={28} c={C.text} style={{position: 'relative'}}>customer's view: <span style={{fontFamily: monoStack(MONO), color: R.type}}>restaurant::…</span></Lab></In>
      {groups.map((g, k) => S.on('staff') ? (
        <div key={g} style={{position: 'absolute', left: LX, top: Y0 + 30 + k * 180, width: 820, height: 150, borderRadius: 18, border: `2px dashed ${rgba(C.slate, 0.6)}`, opacity: S.lin('staff', 12, k * 6)}}>
          <Lab x={16} y={6} s={20} c={C.slate} mono={k < 2}>{g}</Lab>
        </div>
      ) : null)}
      {S.on('cust') ? <div style={{position: 'absolute', left: RX, top: Y0 + 30, width: 820, height: 560, borderRadius: 18, border: `2px solid ${rgba(C.gold, 0.6)}`, background: rgba(C.gold, 0.04), opacity: S.lin('cust', 12)}} /> : null}
      {tiles.map((t, i) => {
        const a = staffPos(i), b = custPos(i);
        const p = fly(i);
        const tile = (x: number, y: number, o: number, ghost = false) => (
          <div style={{position: 'absolute', left: x, top: y, padding: '12px 22px', borderRadius: 12, background: ghost ? 'transparent' : rgba(C.teal, 0.14), border: `2px ${ghost ? 'dashed' : 'solid'} ${rgba(C.teal, ghost ? 0.4 : 0.9)}`, fontFamily: monoStack(MONO), fontSize: 28, color: ghost ? rgba(C.teal, 0.4) : (t.t === 'eat_at_restaurant' ? R.fn : R.type), opacity: o}}>{t.t}</div>
        );
        return S.on('staff') ? (
          <React.Fragment key={i}>
            {p > 0 ? tile(a.x, a.y + 24, 1, true) : null}
            {tile(lerp(a.x, b.x, p), lerp(a.y + 24, b.y, p), S.lin('staff', 12, 6 + i * 4))}
          </React.Fragment>
        ) : null;
      })}
      <In at="both" d={40} x={RX + 400} y={Y0 + 90} from="fade">
        <T s={28} w={600} c={C.dim} lh={1.3} style={{width: 380}}>the items stay where they are; only their public names move</T>
      </In>
      <Illus x={100} y={930} t="illustration" o={S.lin('staff', 10)} />
    </>
  );
};

// ================================================================ S0301 From crates.io
export const S0301: React.FC = () => {
  const S = useS();
  const SX = 760, SY = 260;
  const drop = S.sp('toml', 10, {damping: 11, stiffness: 120});
  const open = S.ease('use', 16);
  const Sack: React.FC<{w: number; h: number; label: string; sub?: string}> = ({w, h, label, sub}) => (
    <Fx w={w} h={h} effects={[burlap({amount: 0.65, size: 5, roughness: 0.7, seed: 3, color: '#3b2a14'})]}>
      <div style={{position: 'absolute', left: 0, top: h * 0.18, width: w, height: h * 0.82, borderRadius: `${w * 0.18}px ${w * 0.18}px ${w * 0.3}px ${w * 0.3}px`, background: '#b8925a'}} />
      <div style={{position: 'absolute', left: w * 0.32, top: 0, width: w * 0.36, height: h * 0.24, borderRadius: '10px 10px 4px 4px', background: '#a88148'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.42, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: Math.round(Math.min(w * 0.16, (w * 0.88) / (label.length * 0.6))), fontWeight: 800, color: '#2b1d0c'}}>{label}</div>
      {sub ? <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.66, textAlign: 'center', fontFamily: FONT, fontSize: Math.round(w * 0.075), fontWeight: 800, letterSpacing: 2, color: '#3b2a14'}}>{sub}</div> : null}
    </Fx>
  );
  const vline = RAND_BUILD.findIndex(l => /Compiling rand v/.test(l));
  const tg = termGeom(1150, 540, 17);
  const rg = rustGeom(100, 630, 24, 'src/main.rs');
  return (
    <>
      <H at={0}>From crates.io</H>
      <RustCard code={RAND_TOML} x={100} y={250} s={26} title="Cargo.toml" at={0} hl={[{line: 6, at: 'toml', color: C.gold}]} />
      {/* the delivery */}
      {S.on('toml', 10) ? (
        <div style={{position: 'absolute', left: SX, top: lerp(-300, SY, drop), transform: `scaleY(${1 - 0.25 * open})`, transformOrigin: 'bottom'}}>
          <Sack w={240} h={230} label="rand" sub="CRATES.IO" />
        </div>
      ) : null}
      {['rand_chacha', 'rand_core'].map((n, k) => S.on('deps', k * 6) ? (
        <div key={n} style={{position: 'absolute', left: SX + 250 + k * 190, top: lerp(-200, SY + 70, S.sp('deps', k * 6, {damping: 12})), opacity: 0.95}}>
          <Sack w={180} h={150} label={n} />
        </div>
      ) : null)}
      <Lab x={SX + 250} y={SY + 236} s={22} c={C.dim} o={S.lin('deps', 10, 14)}>…and their dependencies</Lab>
      <TerminalCard x={1150} y={540} s={17} cmd="cargo build" at="deps" d={10} lines={RAND_BUILD} stagger={3} />
      {S.on('vers') ? (
        <>
          <div style={{position: 'absolute', left: tg.colX(0) - 6, top: tg.lineTop(vline + 1) - 2, width: 30 * tg.cw, height: tg.lh + 4, borderRadius: 6, border: `3px solid ${C.gold}`, opacity: S.lin('vers', 10)}} />
          <In at="vers" d={8} x={1600} y={495} from="fade"><Illus rel t="yours will differ" c={C.gold} /></In>
        </>
      ) : null}
      {/* use rand::Rng: Rng steps out of the opened sack into the code */}
      <RustCard code={RAND_MAIN} x={100} y={630} s={24} title="src/main.rs" at="use" hl={[{line: 0, at: 'use', d: 18, from: 4, to: 13, color: C.teal}]} />
      {S.on('use', 4) && !S.on('use', 30) ? (
        <div style={{position: 'absolute', left: lerp(SX + 90, rg.colX(10), S.ease('use', 24, 4)), top: lerp(SY + 60, rg.lineTop(0), S.ease('use', 24, 4)), fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: R.type, textShadow: '0 0 12px rgba(0,0,0,0.8)'}}>Rng</div>
      ) : null}
      <Lab x={100} y={950} s={24} c={C.dim} o={S.lin('use', 10, 24)}>the path starts at the crate's name: <span style={{fontFamily: monoStack(MONO), color: R.type}}>rand</span></Lab>
    </>
  );
};

// ================================================================ S0302 std is a crate too
export const S0302: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 300, 34, 'src/main.rs');
  return (
    <>
      <H at={0}><span style={{fontFamily: monoStack(MONO)}}>std</span> is a crate too</H>
      {/* a built-in shelf: no sack, no delivery */}
      <In at="std" x={1040} y={300} from="up">
        <div style={{position: 'relative', width: 700, height: 300}}>
          <div style={{position: 'absolute', left: 0, top: 0, fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 800, color: R.type}}>std</div>
          <div style={{position: 'absolute', left: 0, top: 70, width: 700, height: 150, borderRadius: 12, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.4)}`}} />
          <div style={{position: 'absolute', left: 0, top: 220, width: 700, height: 14, borderRadius: 4, background: rgba(C.slate, 0.55)}} />
          {['collections', 'io', 'fmt'].map((m, k) => (
            <div key={m} style={{position: 'absolute', left: 30 + k * 220, top: 120, padding: '8px 18px', borderRadius: 10, background: rgba(C.teal, 0.12), border: `2px solid ${rgba(C.teal, 0.7)}`, fontFamily: monoStack(MONO), fontSize: 28, color: R.type, opacity: S.lin('std', 10, 8 + k * 5)}}>{m}</div>
          ))}
        </div>
      </In>
      <In at="ships" x={1040} y={620} from="fade"><Lab x={0} y={0} s={28} c={C.dim} style={{position: 'relative'}}>ships with Rust: no line in <span style={{fontFamily: monoStack(MONO), color: C.text}}>Cargo.toml</span></Lab></In>
      <RustCard code={B714.split('\n')[0]} x={100} y={300} s={34} title="src/main.rs" at="use" type="use" typeDur={30} />
      {S.on('abs') ? (
        <>
          <div style={{position: 'absolute', left: g.colX(4), top: g.lineTop(0) + g.lh - 4, width: (g.colX(7) - g.colX(4)) * S.ease('abs', 12), height: 6, borderRadius: 3, background: C.teal}} />
          <Svg><Arrow x1={g.colX(5.5)} y1={g.lineTop(0) + g.lh + 70} x2={g.colX(5.5)} y2={g.lineTop(0) + g.lh + 8} at="abs" d={8} color={C.teal} w={4} /></Svg>
          <Lab x={g.colX(0)} y={g.lineTop(0) + g.lh + 80} s={28} c={C.teal} o={S.lin('abs', 10, 10)}>an absolute path: it starts with the crate's name</Lab>
        </>
      ) : null}
      {/* the delivered crate, as a callback, dim */}
      <Lab x={1040} y={700} s={22} c={C.dim} o={0.55 * S.lin('ships', 10, 10)}>(<span style={{fontFamily: monoStack(MONO)}}>rand</span> came in a delivery; <span style={{fontFamily: monoStack(MONO)}}>std</span> was already on the shelf)</Lab>
    </>
  );
};
