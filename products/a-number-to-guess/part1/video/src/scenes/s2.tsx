// Scenes for section 2: Reading a line (S2-1 … S2-6)
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {waves} from '@remotion/effects/waves';
import {C, FONT, rgba, useS, In, H, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {R} from '../palette';
import {Lab, Tick, PaperTag, Crate, Lamp, Counter, Strip, cellX, KeyCap, QCard, Strike, useP, lerp, clamp01, MS, Cell} from '../motifs';

export const PROG = `use std::io;

fn main() {
    println!("Guess the number!");
    println!("Please input your guess.");

    let mut guess = String::new();

    io::stdin()
        .read_line(&mut guess)
        .expect("Failed to read line");

    println!("You guessed: {guess}");
}`;

/** A shelf-edge label: a paper strip clipped to the card's edge. */
const ShelfLabel: React.FC<{x: number; y: number; at: string; fold: number; red?: boolean; children: React.ReactNode}> = ({x, y, at, fold, red, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y - 24, height: 48, display: 'flex', alignItems: 'center', opacity: Math.min(1, p * 1.6) * (1 - 0.55 * fold), transformOrigin: '0 50%', transform: `translateX(${(1 - p) * 30}px) scaleX(${1 - 0.9 * fold})`}}>
      <div style={{width: 16, height: 34, borderRadius: 4, background: C.slate}} />
      <div style={{height: 44, padding: '0 16px', display: 'flex', alignItems: 'center', background: '#efe4c8', borderLeft: red ? `8px solid ${C.red}` : undefined, borderRadius: '0 8px 8px 0', fontFamily: FONT, fontSize: 25, fontWeight: 700, color: '#2a241a', whiteSpace: 'nowrap', boxShadow: '0 8px 18px rgba(0,0,0,0.35)'}}>{children}</div>
    </div>
  );
};

// ---------------------------------------------------------------- S2-1 A program that listens
export const F04: React.FC = () => {
  const {S, e} = useP();
  const X = 110, Y = 250, s = 28;
  const g = rustGeom(X, Y, s);
  const settle = e('1.84s', 24);
  const fold = e('25.52s', 14);
  const LX = 862;
  return (
    <>
      <H at="0.48s" color={C.violet}>A program that listens</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '470px 560px', transform: `scale(${1.03 - 0.03 * settle})`}}>
        <RustCard x={X} y={Y} s={s} at="0.48s" code={PROG} hl={[{line: 0, at: '25.52s', color: C.gold}]} />
      </div>
      <ShelfLabel x={LX} y={g.lineY(0)} at="7.04s" fold={fold}>bring in input and output</ShelfLabel>
      <ShelfLabel x={LX} y={(g.lineY(3) + g.lineY(4)) / 2} at="9.76s" fold={fold}>print a prompt</ShelfLabel>
      <ShelfLabel x={LX} y={g.lineY(6)} at="11.04s" fold={fold}>make an empty string</ShelfLabel>
      <ShelfLabel x={LX} y={(g.lineY(8) + g.lineY(9)) / 2} at="13.68s" fold={fold}>read a line into it</ShelfLabel>
      <ShelfLabel x={LX} y={g.lineY(10)} at="16.08s" fold={fold} red>stop with a message if reading failed</ShelfLabel>
      <ShelfLabel x={LX} y={g.lineY(12)} at="19.28s" fold={fold}>print what was read</ShelfLabel>
      <TerminalCard x={1400} y={640} s={28} at="20.96s" title="one run · build lines omitted" cmd="cargo run" w={475} lines={[
        {t: 'Guess the number!', at: '20.96s', d: 16},
        {t: 'Please input your guess.', at: '20.96s', d: 20},
        {t: '6', at: '22.08s', c: C.gold},
        {t: 'You guessed: 6', at: '23.44s'},
      ]} />
      <Lab x={LX + 70} y={g.lineTop(0) - 2} s={34} c={C.gold} o={e('25.52s', 12, 6)}>one line at a time</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 use, and the prelude
export const F05: React.FC = () => {
  const {S, e} = useP();
  const s2 = e('30.96s', 16);
  const leftO = 1 - s2;
  const names = [{t: 'String', at: '6.56s'}, {t: 'Option', at: '7.28s'}, {t: 'Result', at: '8.08s'}, {t: 'Vec', at: '8.08s', d: 8}, {t: 'Box', at: '8.08s', d: 14}];
  // the io crate under its own lamp: dim until `use`, brightened through the window, then plain DOM
  const IX = 1450, IY = 470;
  const w0 = S.at('16.96s'), w1 = S.at('19.12s');
  const inWin = S.f >= w0 && S.f <= w1 + 1;
  const amt = interpolate(S.f, [w0, w1], [-0.7, 0], CL);
  const lampDown = S.on('16.96s') ? S.sp('16.96s', 0, {damping: 14}) : 0;
  const crateBody = (
    <div style={{position: 'absolute', left: 30, top: 40}}>
      <Crate w={250} h={150} label="std::io" s={34} />
    </div>
  );
  const g = rustGeom(110, 730, 36);
  return (
    <>
      <H at="0.40s" color={C.teal}>use, and the prelude</H>
      {/* the stall: a counter under a lamp, the prelude in its pool of light */}
      <div style={{position: 'absolute', inset: 0, opacity: leftO}}>
        {S.on('4.88s') ? <div style={{opacity: e('4.88s', 14)}}>
          <Lamp x={450} y={300} cord={60} cone={250} coneW={720} />
          <Counter x={120} y={610} w={660} h={80} />
          <Lab x={120} y={705} s={28} c={C.gold}>the prelude: in every program</Lab>
          <Illus x={120} y={750} />
        </div> : null}
        {names.map((n, i) => (
          <In key={i} at={n.at} d={n.d ?? 0} x={150 + (i % 3) * 205 + (i >= 3 ? 100 : 0)} y={i < 3 ? 470 : 540} from="down">
            <div style={{fontFamily: MS, fontSize: 32, fontWeight: 700, color: C.teal, background: rgba(C.teal, 0.12), border: `2px solid ${rgba(C.teal, 0.7)}`, borderRadius: 10, padding: '4px 16px'}}>{n.t}</div>
          </In>
        ))}
      </div>
      {/* the rest of the frame in shadow */}
      {S.on('9.60s') ? <div style={{position: 'absolute', left: 900, top: 220, width: 960, height: 520, borderRadius: 26, background: `linear-gradient(90deg, rgba(0,0,0,0), rgba(0,0,0,0.38) 18%)`, opacity: e('9.60s', 16)}} /> : null}
      <Lab x={1000} y={240} s={28} c={C.dim} o={e('9.60s', 14, 4)}>everything else: by name</Lab>
      {/* the io crate: dim in the shadow, then under its own lamp */}
      {S.on('14.64s') ? <>
        {S.on('16.96s') ? <div style={{position: 'absolute', left: 0, top: (lampDown - 1) * 140}}><Lamp x={IX + 155} y={330} cord={50} cone={190} coneW={420} glow={interpolate(S.f, [w0, w1], [0, 1], CL)} /></div> : null}
        {inWin ? (
          <Fx x={IX} y={IY} w={320} h={210} effects={[brightness({amount: Math.max(-1, Math.min(1, amt))})]}>{crateBody}</Fx>
        ) : (
          <div style={{position: 'absolute', left: IX, top: IY, width: 320, height: 210, opacity: S.f > w1 ? 1 : 0.32 * e('14.64s', 14)}}>{crateBody}</div>
        )}
      </> : null}
      <RustCard x={1000} y={300} s={32} at="16.96s" type="16.96s" typeDur={26} code="use std::io;" />
      {S.on('18.00s') ? <div style={{position: 'absolute', left: 1000, top: 420, opacity: e('18.00s', 12), display: 'flex', alignItems: 'baseline', gap: 18}}>
        <span style={{fontFamily: MS, fontSize: 34, whiteSpace: 'pre'}}>{paintRust('io::stdin()')}</span>
        <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>← now short</span>
      </div> : null}
      {/* s1: or the full path */}
      <Lab x={1000} y={520} s={28} c={C.dim} o={e('24.16s', 12)}>or the full path, every time:</Lab>
      {S.on('25.20s') ? <div style={{position: 'absolute', left: 1000, top: 570, fontFamily: MS, fontSize: 34, whiteSpace: 'pre'}}>
        <span style={{opacity: e('25.20s', 8)}}>{paintRust('std')}</span>
        <span style={{opacity: e('27.04s', 8)}}>{paintRust('::io')}</span>
        <span style={{opacity: e('28.40s', 8)}}>{paintRust('::stdin()')}</span>
      </div> : null}
      {/* s2: fn main */}
      <RustCard x={110} y={730} s={36} at="31.60s" code={'fn main() {\n    …\n}'} />
      {S.on('33.36s') ? <>
        <div style={{position: 'absolute', left: g.colX(7) - 8, top: g.lineTop(0) + 4, width: 2 * g.cw + 16, height: g.lh - 8, borderRadius: 24, border: `4px solid ${C.gold}`, opacity: e('33.36s', 10)}} />
        <Svg><Arrow x1={g.colX(8)} y1={g.lineTop(0) + 2} x2={600} y2={722} at="33.36s" color={C.gold} w={3} bend={-30} /></Svg>
        <Lab x={615} y={700} s={30} c={C.gold} o={e('33.36s', 12, 6)}>no parameters</Lab>
      </> : null}
      {S.on('36.48s') ? <>
        <div style={{position: 'absolute', left: g.colX(10) - 8, top: g.lineTop(0) + 4, width: g.cw + 16, height: g.lh - 8, borderRadius: 24, border: `4px solid ${C.violet}`, opacity: e('36.48s', 10)}} />
        <Svg><Arrow x1={g.colX(10) + g.cw / 2} y1={g.lineTop(1) - 2} x2={600} y2={835} at="36.48s" color={C.violet} w={3} bend={20} /></Svg>
        <Lab x={615} y={815} s={30} c={C.violet} o={e('36.48s', 12, 6)}>opens the body</Lab>
      </> : null}
      <Lab x={615} y={895} s={34} c={C.blue} o={e('40.48s', 12)}>where every program begins</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 Fixed unless marked
const INK = '#2a241a';
export const F06: React.FC = () => {
  const {S, e} = useP();
  const X = 110, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const code = 'let apples = 5;        // immutable\napples = 6;\nlet mut bananas = 5;   // mutable\nbananas = 6;';
  const rest = S.on('28.64s') ? 1 - 0.7 * e('28.64s', 14) : 1;
  // the 6 that slides toward the ink card and stops at the seal
  const six = e('16.08s', 22);
  const wipe = e('27.36s', 14);
  const MX = 860, MY = 300;
  const mg = {lineTop: (i: number) => MY + 22 + i * 24 * 1.5};
  return (
    <>
      <H at="2.08s" color={C.violet}>Fixed unless marked</H>
      <div style={{position: 'absolute', inset: 0, opacity: rest}}>
        <RustCard x={X} y={Y} s={s} at="2.08s" code={code} lineAt={['2.08s', '16.08s', '24.40s', '27.36s']} />
        <Tick x={g.colX(13)} y={g.lineTop(1) + 2} at="17.80s" cross s={40} />
        <Tick x={g.colX(13)} y={g.lineTop(3) + 2} at="27.36s" s={40} />
        {/* apples: a tag tied to a price card in ink */}
        {S.on('5.76s') ? (
          <div style={{position: 'absolute', left: 140, top: 540, opacity: e('5.76s', 12)}}>
            <div style={{position: 'absolute', left: 0, top: 30, padding: '6px 18px', background: '#efe4c8', borderRadius: 8, fontFamily: MS, fontSize: 30, fontWeight: 700, color: INK}}>apples</div>
            <div style={{position: 'absolute', left: 170, top: 52, width: 70, height: 3, background: rgba(C.text, 0.6)}} />
            <div style={{position: 'absolute', left: 240, top: 0, width: 150, height: 120, background: '#f6f1e4', borderRadius: 10, border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 64, fontWeight: 700, color: '#a86a00'}}>5</div>
            {S.on('10.84s') ? <div style={{position: 'absolute', left: 205 - 26, top: 28, width: 52, height: 52, borderRadius: 26, background: C.violet, border: `4px solid #7d64d6`, transform: `scale(${S.sp('10.84s', 0, {damping: 10})})`, boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}} /> : null}
            <Lab x={0} y={140} s={28} c={C.violet} o={e('10.84s', 12, 4)}>immutable by default</Lab>
            {S.on('16.08s') ? <div style={{position: 'absolute', left: lerp(620, 410, six), top: 20, fontFamily: MS, fontSize: 60, fontWeight: 700, color: C.gold, opacity: (1 - 0.5 * e('17.80s', 12)) * e('16.08s', 6), transform: `translateX(${S.on('17.80s') ? Math.sin((S.f - S.at('16.08s', 22)) * 1.4) * 4 * (1 - e('17.80s', 14)) : 0}px)`}}>6</div> : null}
          </div>
        ) : null}
        <Illus x={440} y={700} at="5.76s" />
        {/* bananas: a tag tied to a chalk slate */}
        {S.on('24.40s') ? (
          <div style={{position: 'absolute', left: 560, top: 540, opacity: e('24.40s', 12)}}>
            <div style={{position: 'absolute', left: 0, top: 30, padding: '6px 18px', background: '#efe4c8', borderRadius: 8, fontFamily: MS, fontSize: 30, fontWeight: 700, color: INK}}>bananas</div>
            <div style={{position: 'absolute', left: 186, top: 52, width: 60, height: 3, background: rgba(C.text, 0.6)}} />
            <div style={{position: 'absolute', left: 246, top: 0, width: 150, height: 120, background: '#2c3530', borderRadius: 10, border: `8px solid ${'#8a5a3a'}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 64, fontWeight: 600, color: '#e8eee8'}}>
              <span style={{opacity: 1 - wipe, position: 'absolute'}}>5</span>
              <span style={{opacity: e('27.36s', 10, 12), position: 'absolute'}}>6</span>
              {wipe > 0 && wipe < 1 ? <div style={{position: 'absolute', left: lerp(-40, 120, wipe), top: 20, width: 36, height: 64, borderRadius: 6, background: rgba('#e8eee8', 0.25)}} /> : null}
            </div>
          </div>
        ) : null}
        {/* the compiler refuses */}
        {S.on('17.80s') ? <Lab x={MX} y={MY - 44} s={24} c={C.dim} o={e('17.80s', 10)}>cargo build · trimmed</Lab> : null}
        <CompilerMessage x={MX} y={MY} s={24} at="17.80s" text={'error[E0384]: cannot assign twice to immutable variable `apples`\nhelp: consider making this binding mutable'} />
        {S.on('18.88s') ? <div style={{position: 'absolute', left: MX + 32, top: mg.lineTop(1) - 4, width: (64 * 14.4) * e('18.88s', 14), height: 4, borderRadius: 2, background: C.red}} /> : null}
        {S.on('22.40s') ? <div style={{position: 'absolute', left: MX + 20, top: mg.lineTop(1), width: 44 * 14.4 + 24, height: 36, borderRadius: 6, background: rgba(C.blue, 0.2 * e('22.40s', 10)), border: `2px solid ${rgba(C.blue, e('22.40s', 10))}`}} /> : null}
        <Lab x={MX + 4} y={MY + 140} s={28} c={C.blue} o={e('22.40s', 12, 4)}>it even suggests the fix</Lab>
      </div>
      {/* s2: our line */}
      <RustCard x={110} y={820} s={34} at="29.76s" code="let mut guess = String::new();" />
      {S.on('29.76s') ? (() => {
        const gg = rustGeom(110, 820, 34);
        return <div style={{position: 'absolute', left: gg.colX(4) - 8, top: gg.lineTop(0) + 4, width: 3 * gg.cw + 16, height: gg.lh - 8, borderRadius: 26, border: `4px solid ${C.gold}`, opacity: e('29.76s', 10, 6)}} />;
      })() : null}
      {S.on('34.24s') ? (
        <div style={{position: 'absolute', left: 1000, top: 790, opacity: e('34.24s', 12), display: 'flex', alignItems: 'center', gap: 0}}>
          <div style={{padding: '6px 18px', background: '#efe4c8', borderRadius: 8, fontFamily: MS, fontSize: 30, fontWeight: 700, color: INK}}>guess</div>
          <div style={{width: 50, height: 3, background: rgba(C.text, 0.6)}} />
          <div style={{width: 150, height: 120, background: '#2c3530', borderRadius: 10, border: `8px solid #8a5a3a`, boxSizing: 'border-box'}} />
          <div style={{marginLeft: 30, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold}}>mut: it's about to be filled</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-4 String::new()
export const F07: React.FC = () => {
  const {S, e} = useP();
  const X = 110, Y = 250, s = 44;
  const g = rustGeom(X, Y, s);
  const lift = e('15.96s', 24);
  // the String type box, with a hook; new hangs from it
  const BX = 1120, BY = 590, BW = 330, BH = 110;
  const NX = BX + BW / 2 - 60, NY = BY + BH + 60;
  const newX = lerp(g.colX(24), NX, lift), newY = lerp(g.lineTop(0) + 6, NY, lift);
  const exO = S.on('26.12s') ? 1 - e('26.12s', 10) : 1;
  const cellsClear = e('29.44s', 12);
  const ex: Cell[] = [{t: 'h'}, {t: 'é'}, {t: '日'}];
  if (S.on('9.40s')) ex.push({t: '!', o: e('9.40s', 10), dy: (1 - e('9.40s', 10)) * -30});
  const SX = 110, SY = 720;
  return (
    <>
      <H at="0.32s" color={C.teal}>String::new()</H>
      <RustCard x={X} y={Y} s={s} at="0.32s" code="let mut guess = String::new();" hl={[{line: 0, at: '4.80s', color: C.teal, from: 16, to: 21}, {line: 0, at: '13.88s', color: C.violet, from: 22, to: 23}]}>
        {/* the left side dims */}
        <div style={{position: 'absolute', left: 24, top: 22, width: 15 * g.cw + 8, height: g.lh, background: rgba(R.code, 0.62 * e('0.32s', 14, 6))}} />
        {S.on('3.76s') ? <div style={{position: 'absolute', left: 32 + 22 * g.cw, top: 22 + g.lh - 6, width: 7 * g.cw * e('3.76s', 12), height: 5, borderRadius: 3, background: C.blue}} /> : null}
        {/* new lifts out of the line */}
        {S.on('15.96s') ? <div style={{position: 'absolute', left: 32 + 24 * g.cw - 4, top: 22, width: 3 * g.cw + 8, height: g.lh, background: rgba(R.code, lift)}} /> : null}
      </RustCard>
      {/* s1: the type card */}
      <In at="4.80s" x={BX} y={BY} w={BW} h={BH} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${C.teal}`, background: rgba(C.teal, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 50, fontWeight: 700, color: C.teal}}>String</div>
      </In>
      {S.on('4.80s') ? <div style={{position: 'absolute', left: 110, top: 410, opacity: e('4.80s', 12, 8), padding: '14px 26px', borderRadius: 14, background: rgba(C.teal, 0.1), border: `2px solid ${rgba(C.teal, 0.6)}`, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}><span style={{fontFamily: MS, color: C.teal}}>String</span>: growable text, encoded as UTF-8</div> : null}
      {/* the example strip: any language */}
      {S.on('7.72s') ? <div style={{opacity: e('7.72s', 12)}}>
        <Strip x={SX} y={SY} name={cellsClear > 0.5 ? 'guess' : 's'} cells={cellsClear > 0.5 ? [] : ex.map(c => ({...c, o: (c.o ?? 1) * (1 - cellsClear * 2)}))} />
        {cellsClear < 0.5 ? <Illus x={SX} y={SY + 90} t="for example" /> : null}
      </div> : null}
      {S.on('12.48s') ? <Lab x={SX + cellX('s', 1)} y={SY + 90} s={28} c={C.gold} o={e('12.48s', 12) * (1 - e('29.44s', 8))}>↑ any language</Lab> : null}
      <Lab x={SX} y={SY + 90} s={30} c={C.gold} o={e('29.44s', 12, 8)}>empty, mutable</Lab>
      {/* s2: new hangs on the type's hook */}
      {S.on('15.96s') ? <>
        <div style={{position: 'absolute', left: BX + BW / 2 - 3, top: BY + BH, width: 6, height: 40 * lift, background: C.slate}} />
        <div style={{position: 'absolute', left: BX + BW / 2 - 16, top: BY + BH + 26, width: 26, height: 26, borderRadius: '0 0 16px 16px', border: `5px solid ${C.slate}`, borderTop: 'none', opacity: lift}} />
        <div style={{position: 'absolute', left: newX, top: newY, fontFamily: MS, fontSize: s, fontWeight: 700, color: C.blue, background: lift > 0.3 ? rgba(C.blue, 0.12) : 'transparent', border: `3px solid ${rgba(C.blue, lift)}`, borderRadius: 12, padding: '0 14px'}}>new</div>
      </> : null}
      {/* not on any one string */}
      {S.on('19.44s') ? <div style={{position: 'absolute', left: 1560, top: NY - 6, opacity: e('19.44s', 12) * exO, display: 'flex', flexDirection: 'column', gap: 16}}>
        {['"hi"', '"76"'].map((t, i) => <div key={i} style={{fontFamily: MS, fontSize: 36, fontWeight: 700, color: R.str, background: rgba(C.gold, 0.08), border: `2px solid ${rgba(C.gold, 0.5)}`, borderRadius: 10, padding: '2px 16px'}}>{t}</div>)}
        <Illus x={150} y={30} t="for example" />
      </div> : null}
      {S.on('20.32s') ? <div style={{opacity: exO}}>
        <Svg>
          <line x1={NX + 140} y1={NY + 34} x2={NX + 140 + 180 * e('20.32s', 14)} y2={NY + 34} stroke={C.slate} strokeWidth={4} strokeDasharray="10 10" />
          {S.on('20.32s', 14) ? <line x1={NX + 230} y1={NY + 4} x2={NX + 290} y2={NY + 64} stroke={C.red} strokeWidth={6} opacity={e('20.32s', 8, 14)} /> : null}
        </Svg>
        <Lab x={BX - 20} y={NY + 170} s={30} c={C.text} o={e('20.32s', 12, 14)}>belongs to the type, not to any one string</Lab>
      </div> : null}
      {/* Vec::new(): its own new on its own hook */}
      {S.on('26.12s') ? <div style={{opacity: e('26.12s', 12, 6)}}>
        <div style={{position: 'absolute', left: 1530, top: BY, width: 260, height: BH, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${C.teal}`, background: rgba(C.teal, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 50, fontWeight: 700, color: C.teal}}>Vec</div>
        <div style={{position: 'absolute', left: 1530 + 127, top: BY + BH, width: 6, height: 40, background: C.slate}} />
        <div style={{position: 'absolute', left: 1530 + 114, top: BY + BH + 26, width: 26, height: 26, borderRadius: '0 0 16px 16px', border: `5px solid ${C.slate}`, borderTop: 'none'}} />
        <div style={{position: 'absolute', left: 1530 + 70, top: NY, fontFamily: MS, fontSize: s, fontWeight: 700, color: C.blue, background: rgba(C.blue, 0.12), border: `3px solid ${C.blue}`, borderRadius: 12, padding: '0 14px'}}>new</div>
        <div style={{position: 'absolute', left: 1530, top: BY - 70, fontFamily: MS, fontSize: 32, whiteSpace: 'pre'}}>{paintRust('Vec::new()')}</div>
        <Lab x={BX - 20} y={NY + 170} s={32} c={C.blue}>new: make an empty one</Lab>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-5 Reading into a borrowed string
export const F08: React.FC = () => {
  const {S, e} = useP();
  const X = 110, Y = 250, s = 32;
  const g = rustGeom(X, Y, s);
  // the pipe: keyboard → stdin() → read_line
  const KX = 730, KY = 300, PY = 352;
  const SB = {x: 1060, y: 312, w: 190, h: 80};
  const RB = {x: 1500, y: 312, w: 250, h: 80};
  const pipeO = e('5.04s', 14);
  const w0 = S.at('6.80s'), w1 = S.at('9.36s');
  const inWin = S.f >= w0 && S.f <= w1;
  const ramp = interpolate(S.f, [w0, w0 + 9, w1 - 9, w1], [0, 1, 1, 0], CL);
  // the typed characters travelling along the pipe
  const travel = interpolate(S.f, [w0, w1], [0, 1], CL);
  const chars: {t: string; nl?: boolean}[] = [{t: '6'}, {t: '\\n', nl: true}];
  // the string strip, below read_line
  const STX = 1060, STY = 540;
  const joined = e('12.76s', 16);
  const cells: Cell[] = S.on('12.76s') ? chars.map((c, i) => ({t: c.t, nl: c.nl, o: e('12.76s', 10, i * 6), dy: (1 - e('12.76s', 10, i * 6)) * -60})) : [];
  const s2 = e('30.00s', 14);
  const PIPE = (
    <div style={{position: 'relative', width: 1920, height: 60}}>
      <div style={{position: 'absolute', left: KX + 180, top: 4, width: SB.x - KX - 180, height: 46, borderRadius: 23, background: '#2a3550'}} />
      <div style={{position: 'absolute', left: SB.x + SB.w, top: 4, width: RB.x - SB.x - SB.w, height: 46, borderRadius: 23, background: '#2a3550'}} />
    </div>
  );
  const tip = {x: STX + cellX('guess', 0) + 30, y: STY};
  return (
    <>
      <H at="0.56s" color={C.blue}>Reading into a borrowed string</H>
      <RustCard x={X} y={Y} s={s} at="0.56s" code={'io::stdin()\n    .read_line(&mut guess)'} hl={[{line: 0, at: '1.68s', color: C.blue}, {line: 1, at: '9.36s', color: C.blue}]}>
        {S.on('18.40s') ? <div style={{position: 'absolute', left: 32 + 15 * g.cw - 8, top: 22 + g.lh + 3, width: g.cw + 16, height: g.lh - 6, borderRadius: 20, border: `4px solid ${C.gold}`, opacity: e('18.40s', 10)}} /> : null}
      </RustCard>
      {/* keyboard, pipe and boxes */}
      {S.on('5.04s') ? <div style={{opacity: pipeO}}>
        <div style={{position: 'absolute', left: KX, top: KY, width: 180, height: 110, borderRadius: 14, border: `3px solid ${C.slate}`, boxSizing: 'border-box', padding: 10, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6}}>
          {Array.from({length: 15}, (_, i) => <div key={i} style={{borderRadius: 4, border: `2px solid ${rgba(C.slate, 0.6)}`}} />)}
        </div>
        <Illus x={KX} y={KY + 124} />
        {inWin ? (
          <Fx x={0} y={PY - 26} w={1920} h={60} effects={[waves({colors: ['#6aa9ff', '#1d2a44', '#9cc8ff', '#1d2a44'], thickness: 10, gap: 0, angle: 90, amplitude: Math.max(0, Math.min(500, 9 * ramp)), wavelength: 90, phase: Math.max(-360, Math.min(360, ((S.f - w0) * 18) % 360)), offset: (S.f - w0) * 6, maskToSourceAlpha: true})]}>{PIPE}</Fx>
        ) : <div style={{position: 'absolute', left: 0, top: PY - 26}}>{PIPE}</div>}
        <div style={{position: 'absolute', left: SB.x, top: SB.y, width: SB.w, height: SB.h, borderRadius: 14, background: rgba(C.blue, 0.18), border: `3px solid ${C.blue}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 32, fontWeight: 700, color: C.blue}}>stdin()</div>
        <Lab x={SB.x - 20} y={SB.y + SB.h + 14} s={26} c={C.dim}>a handle to standard input</Lab>
      </div> : null}
      {S.on('6.80s') ? <div style={{position: 'absolute', left: RB.x, top: RB.y, width: RB.w, height: RB.h, borderRadius: 14, background: rgba(C.blue, 0.18), border: `3px solid ${C.blue}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 32, fontWeight: 700, color: C.blue, opacity: e('6.80s', 12)}}>read_line</div> : null}
      {/* the typed characters run along the pipe, then settle into read_line */}
      {S.on('6.80s') && !S.on('12.76s') ? chars.map((c, i) => {
        const x = lerp(KX + 150, RB.x - 150, clamp01(travel * 1.1 - i * 0.1)) + i * 62;
        return <div key={i} style={{position: 'absolute', left: x, top: PY - 30, width: 56, height: 56, borderRadius: 10, background: c.nl ? '#3a2228' : '#3a3122', border: `3px solid ${c.nl ? C.red : C.gold}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontWeight: 700, fontSize: c.nl ? 26 : 34, color: c.nl ? '#ff8f8f' : C.gold, opacity: S.on('9.36s') ? 1 - e('9.36s', 12) * 0.6 : 1}}>{c.t}</div>;
      }) : null}
      {/* the strip guess: cells join its right-hand end */}
      {S.on('12.76s') ? <div style={{opacity: e('12.76s', 10)}}>
        <Svg><Arrow x1={RB.x + RB.w / 2} y1={RB.y + RB.h + 6} x2={STX + cellX('guess', 2) + 10} y2={STY - 8} at="12.76s" color={rgba(C.blue, 0.5)} w={3} /></Svg>
        <Strip x={STX} y={STY} name="guess" cells={cells} />
      </div> : null}
      {S.on('15.12s') ? <>
        <Svg><Arrow x1={STX + cellX('guess', 2) + 120} y1={STY + 35} x2={STX + cellX('guess', 2) + 30} y2={STY + 35} at="15.12s" color={C.gold} w={4} /></Svg>
        <Lab x={STX + cellX('guess', 2) + 130} y={STY + 16} s={28} c={C.gold} o={e('15.12s', 12)}>appended at the end</Lab>
      </> : null}
      {S.on('16.40s') ? <div style={{position: 'absolute', left: STX + cellX('guess', 0), top: STY + 90, opacity: e('16.40s', 10) * (1 - e('17.76s', 10))}}>
        <div style={{position: 'relative', width: 150, height: 52, borderRadius: 8, border: `3px dashed ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.slate}}>eraser
          <Strike w={150} p={e('16.40s', 10, 8)} />
        </div>
      </div> : null}
      {/* s1: an arrow that reaches the string instead of copying it */}
      {S.on('20.16s') ? <Svg><g opacity={1 - s2}><Arrow x1={RB.x + 30} y1={RB.y + RB.h + 4} x2={tip.x} y2={tip.y - 4} at="20.16s" color={C.gold} w={5} bend={30} dur={18} /></g></Svg> : null}
      <Lab x={RB.x + 40} y={RB.y + RB.h + 40} s={28} c={C.gold} o={e('20.16s', 12, 10) * (1 - s2)}>a reference</Lab>
      {S.on('24.16s') ? (() => {
        const peel = e('24.16s', 18);
        return <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - s2}}>
          <Strip x={STX - 30 * peel} y={STY + 120 * peel} name="guess" cells={chars.map(c => ({t: c.t, nl: c.nl, ring: rgba(C.slate, 0.8), c: C.slate}))} style={{opacity: 0.55}} />
          {S.on('24.16s', 18) ? <div style={{position: 'absolute', left: STX - 50, top: STY + 150, width: 480 * e('24.16s', 10, 18), height: 6, borderRadius: 3, background: C.red, transform: 'rotate(-5deg)', transformOrigin: '0 50%'}} /> : null}
          <Lab x={STX + 460} y={STY + 136} s={30} c={C.text} o={e('24.16s', 12, 22)}>a reference: no copy</Lab>
        </div>;
      })() : null}
      {/* s2: one rule */}
      <RustCard x={110} y={640} s={30} at="30.96s" code="read_line(&guess)" />
      <RustCard x={110} y={790} s={30} at="30.96s" d={6} code="read_line(&mut guess)" />
      {S.on('33.84s') ? <Svg>
        <Arrow x1={520} y1={690} x2={tip.x - 30} y2={STY + 80} at="33.84s" color={C.slate} w={4} bend={-30} dur={22} />
      </Svg> : null}
      {S.on('36.72s') ? <>
        <Tick x={tip.x - 140} y={STY + 100} at="36.72s" cross s={46} />
        <Lab x={tip.x - 90} y={STY + 104} s={30} c={C.red} o={e('36.72s', 12)}>read-only</Lab>
      </> : null}
      {S.on('39.44s') ? <Svg>
        <Arrow x1={590} y1={840} x2={tip.x + 30} y2={STY + 74} at="39.44s" color={C.violet} w={6} bend={-60} dur={12} />
      </Svg> : null}
      {S.on('39.44s') ? <>
        <Tick x={tip.x + 70} y={STY + 150} at="39.44s" d={8} s={46} />
        <Lab x={tip.x + 120} y={STY + 154} s={30} c={C.green} o={e('39.44s', 10, 8)}>may change it</Lab>
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-6 Your turn: what does guess hold?
export const F09: React.FC = () => {
  const {S, e} = useP();
  const QX = 110, QY = 250;
  const SX = 170, SY = 380;
  const old: Cell[] = [];
  const pulse = (k: string) => (S.on(k) ? Math.sin(Math.PI * clamp01(S.lin(k, 10))) : 0);
  if (S.on('3.20s')) old.push({t: 'h', o: e('3.20s', 8), pulse: pulse('14.37s')});
  if (S.on('3.60s')) old.push({t: 'i', o: e('3.60s', 8), pulse: pulse('14.77s')});
  if (S.on('4.40s')) old.push({t: '\\n', nl: true, o: e('4.40s', 8), pulse: pulse('15.65s')});
  const fiveIn = e('16.53s', 14), enterIn = e('17.21s', 14);
  const cells: Cell[] = [...old];
  if (S.on('16.53s')) cells.push({t: '5', o: fiveIn, dy: (1 - fiveIn) * -70});
  if (S.on('17.21s')) cells.push({t: '\\n', nl: true, o: enterIn, dy: (1 - enterIn) * -70, ring: S.on('25.65s') ? C.amber : undefined});
  const KX = SX + cellX('guess', 3) + 140;
  const eraser = S.on('20.05s') && !S.on('20.05s', 24) ? (Math.floor((S.f - S.at('20.05s')) / 3) % 2 ? 0.25 : 0.8) : 0;
  return (
    <>
      <Ring x={1760} y={190} />
      <H at="0.10s" color={C.gold}>Your turn</H>
      <QCard x={QX} y={QY} w={1440} h={470} at="0.10s">
        <Lab x={60} y={36} s={32} c={C.dim} o={e('2.64s', 12)}>guess already holds:</Lab>
      </QCard>
      {S.on('2.64s') ? <Strip x={SX} y={SY} name="guess" cells={cells} style={{opacity: e('2.64s', 12)}} /> : null}
      {/* what is typed */}
      {S.on('6.32s') ? <div style={{position: 'absolute', left: lerp(KX, SX + cellX('guess', 3), fiveIn), top: lerp(SY - 8, SY - 70, fiveIn), opacity: e('6.32s', 10) * (1 - fiveIn)}}><KeyCap t="5" /></div> : null}
      {S.on('7.52s') ? <div style={{position: 'absolute', left: lerp(KX + 110, SX + cellX('guess', 4), enterIn), top: lerp(SY - 8, SY - 70, enterIn), opacity: e('7.52s', 10) * (1 - enterIn)}}><KeyCap t="Enter" w={170} s={32} /></div> : null}
      <Lab x={KX} y={SY + 92} s={26} c={C.dim} o={e('7.52s', 12) * (1 - e('16.53s', 10))}>what is typed</Lab>
      <Lab x={QX + 60} y={QY + 260} s={44} c={C.text} wt={800} o={e('9.60s', 12)}>What does <span style={{fontFamily: MS, color: C.gold}}>guess</span> hold now?</Lab>
      {/* the answer */}
      {S.on('17.21s') ? <div style={{position: 'absolute', left: QX + 60, top: QY + 350, opacity: e('17.21s', 12, 10), fontFamily: MS, fontSize: 40, fontWeight: 700, color: R.str}}>"hi\n5\n"</div> : null}
      {eraser > 0 ? <div style={{position: 'absolute', left: SX + cellX('guess', 0), top: SY - 70, opacity: eraser}}>
        <div style={{position: 'relative', width: 200, height: 50, borderRadius: 8, border: `3px dashed ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.slate}}>eraser<Strike w={200} p={1} /></div>
      </div> : null}
      <Lab x={SX + cellX('guess', 5) + 50} y={SY + 14} s={30} c={C.text} o={e('20.05s', 12)}>appended; nothing cleared</Lab>
      <Lab x={QX} y={QY + 500} s={26} c={C.dim} o={e('27.89s', 12)}>checked: 2 bytes read; guess is "hi\n5\n"</Lab>
    </>
  );
};
