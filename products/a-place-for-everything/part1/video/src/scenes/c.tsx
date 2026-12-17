// Part 1, chapters 6–7: super, structs and enums; the close.
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {longShadows} from '@remotion/effects/long-shadows';
import {checkerboard} from '@remotion/effects/checkerboard';
import {C, FONT, MONO, In, H, rgba, useS, Svg, Arrow, Ring, CL} from '../kit';
import {R} from '../palette';
import {RustCard, CompilerMessage, TerminalCard, paintRust} from '../rustkit';
import {Fx, Illus, Lab, Pop, Susan, lerp, clamp01, monoStack} from '../ch7';
import {ModuleTree, TNode} from '../moduletree';
import {SUSAN_CARDS} from './a';
import {R7_8, R7_9, R7_9N, R7_10, ERR_E0616, ERR_E0451, WARN_7_10} from '../code';

// ---------------------------------------------------------------- 6 super, structs and enums
export const S0601: React.FC = () => {
  const S = useS();
  const sec = S.ease('chef', 20);
  const cook = S.ease('cook', 30);
  const up = S.ease('deliver', 34, 10);
  const slide = S.ease('move', 30);
  const BX = lerp(980, 1120, slide), BY = 300, BW = 760;
  const plateX = BX + lerp(80, 470, cook) + (up > 0 ? lerp(0, 120 - 470 + 470, 0) : 0);
  const shaftX = BX + 560;
  const px = up > 0 ? lerp(BX + 470, shaftX + 10, Math.min(1, up * 3)) : plateX;
  const py = up > 0 ? lerp(BY + 560, BY + 200, clamp01((up - 0.25) / 0.6)) : BY + 560;
  const px2 = up > 0.85 ? lerp(shaftX + 10, BX + 150, clamp01((up - 0.85) / 0.15)) : px;
  return (
    <>
      <H color={C.violet}>Up one level with <span style={{fontFamily: MONO}}>super</span></H>
      <RustCard x={110} y={300} s={28} at="super" title="src/lib.rs" code={R7_8}
        hl={[{line: 4, at: 'cook', color: C.teal}, {line: 5, at: 'deliver', color: C.gold, from: 8, to: 15}]} />
      <Pop at="super" d={14} x={110} y={835}><Lab x={0} y={0} s={28} c={C.dim} wt={600}><span style={{fontFamily: MONO, color: C.violet}}>super</span> is like <span style={{fontFamily: MONO, color: C.text}}>..</span> in a filesystem path</Lab></Pop>
      {/* a two-level cross-section: the crate root's floor above, back_of_house's kitchen below, joined by a dumbwaiter */}
      {sec > 0 ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: 640, opacity: sec}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: BW, height: 300, borderRadius: '18px 18px 0 0', background: rgba(C.violet, 0.1), border: `3px solid ${rgba(C.violet, 0.7)}`}} />
          <div style={{position: 'absolute', left: 0, top: 316, width: BW, height: 300, borderRadius: '0 0 18px 18px', background: rgba(C.teal, 0.1), border: `3px solid ${rgba(C.teal, 0.7)}`}} />
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>crate root</div>
          <div style={{position: 'absolute', left: 20, top: 330, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal}}>mod back_of_house</div>
          <div style={{position: 'absolute', left: 240, top: 200, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue}}>deliver_order</div>
          <div style={{position: 'absolute', left: 60, top: 520, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.blue}}>fix_incorrect_order</div>
          <div style={{position: 'absolute', left: 400, top: 520, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.blue}}>cook_order</div>
          {/* the dumbwaiter shaft */}
          <div style={{position: 'absolute', left: 560, top: 60, width: 90, height: 540, border: `3px dashed ${rgba(C.slate, 0.7)}`, borderRadius: 10}} />
          <div style={{position: 'absolute', left: 566, top: 64, fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.slate, writingMode: 'vertical-rl'}}>dumbwaiter</div>
        </div>
      ) : null}
      {S.on('cook') ? <Plate x={up > 0.85 ? px2 : px} y={py} /> : null}
      <Pop at="chef" d={20} x={BX + BW - 160} y={BY + 650}><Illus rel /></Pop>
    </>
  );
};
const Plate: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={110} height={50} style={{position: 'absolute', left: x - 55, top: y - 25}}>
    <ellipse cx={55} cy={30} rx={52} ry={16} fill="#e8e3d8" stroke="#bfb8a8" strokeWidth={2} />
    <ellipse cx={55} cy={24} rx={26} ry={10} fill={C.gold} />
  </svg>
);

/** The breakfast plate on the counter edge: toast (public) and a cloche over the fruit (private). */
const Breakfast: React.FC<{x: number; y: number; toast: string; shadow: number; fruit?: number; reach?: number}> = ({x, y, toast, shadow, fruit = 0, reach = 0}) => {
  const toastEl = (
    <div style={{position: 'absolute', left: 60, top: 40, width: 200, height: 150, borderRadius: '40px 40px 14px 14px', background: '#c8954f', border: '5px solid #8a5d27', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: '#3b2610'}}>{toast}</span>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 760, height: 360}}>
      {/* the counter edge: the module boundary */}
      <div style={{position: 'absolute', left: -40, top: 250, width: 840, height: 0, borderTop: `4px dashed ${rgba(C.teal, 0.8)}`}} />
      <div style={{position: 'absolute', left: -40, top: 262, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.teal}}>mod back_of_house ▲ · ▼ caller</div>
      <svg width={760} height={260} style={{position: 'absolute', left: 0, top: 0}}><ellipse cx={330} cy={210} rx={320} ry={40} fill="#e8e3d8" stroke="#bfb8a8" strokeWidth={3} /></svg>
      {/* toast with a long shadow cast across the boundary (longShadows): a public field is visible outside */}
      {shadow > 0 ? (
        <Fx x={0} y={0} w={760} h={360} effects={[longShadows({length: 230 * shadow, angle: 80, color: '#05060a', opacity: 0.8})]}>{toastEl}</Fx>
      ) : <div style={{position: 'absolute', inset: 0}}>{toastEl}</div>}
      <div style={{position: 'absolute', left: 70, top: 200, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.gold}}>pub toast</div>
      {/* the cloche over seasonal_fruit */}
      <svg width={300} height={220} style={{position: 'absolute', left: 340, top: 0}}>
        {fruit > 0 ? <circle cx={150} cy={170} r={34 * fruit} fill="#f2a65a" /> : null}
        <path d="M20,200 Q20,40 150,40 Q280,40 280,200 Z" fill={rgba('#c9ccd3', fruit > 0 ? 0.5 : 0.92)} stroke="#8d929c" strokeWidth={4} />
        <circle cx={150} cy={32} r={12} fill="#8d929c" />
      </svg>
      <div style={{position: 'absolute', left: 390, top: 200, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim}}>seasonal_fruit</div>
      {reach > 0 ? (
        <svg width={260} height={80} style={{position: 'absolute', left: lerp(760, 600, reach), top: 120}}>
          <rect x={60} y={30} width={200} height={22} rx={11} fill="#d9b38c" />
          <rect x={10} y={16} width={64} height={50} rx={20} fill="#d9b38c" />
          {[0, 1, 2].map(k => <rect key={k} x={0} y={18 + k * 15} width={26} height={11} rx={5} fill="#c9a07a" />)}
        </svg>
      ) : null}
    </div>
  );
};

export const S0602: React.FC = () => {
  const S = useS();
  const shadow = S.ease('fields', 24);
  const wheat = S.on('wheat', 10);
  const reach = S.ease('fruit', 16) * (1 - S.ease('fruit', 10, 40) * 0.35);
  return (
    <>
      <H color={C.gold}>Public struct, private fields</H>
      <RustCard x={100} y={260} s={17} at="struct" title="src/lib.rs" code={R7_9}
        hl={[{line: 2, at: 'fields', color: C.gold}, {line: 3, at: 'fields', d: 10, color: C.slate}, {line: 20, at: 'wheat', color: C.green}, {line: 25, at: 'fruit', color: C.red}]} />
      <Breakfast x={1050} y={300} toast={wheat ? 'Wheat' : 'Rye'} shadow={shadow} reach={reach} />
      <Pop at="choose" x={1050} y={700}><Lab x={0} y={0} s={26} c={C.text} wt={600}>customer picks the toast · chef picks the fruit</Lab></Pop>
      <CompilerMessage x={1000} y={780} s={18} at="fruit" d={10} text={ERR_E0616} />
      <Pop at="fields" d={6} x={1640} y={250}><Illus rel /></Pop>
    </>
  );
};

export const S0603: React.FC = () => {
  const S = useS();
  const after = S.on('no');
  const sum = S.ease('summer', 18);
  return (
    <>
      <H color={C.gold}>Can the customer plate it?</H>
      <In at="q" x={100} y={270} w={900} from="fade"><Lab x={0} y={0} s={32} c={C.gold} wt={800}>Outside back_of_house, can you build a Breakfast directly?</Lab></In>
      <RustCard x={100} y={340} s={22} at="q" title="src/lib.rs" code={R7_9N} dimLines={[{lines: [8, 9, 10, 11], at: 'summer'}]} hl={[{line: 10, at: 'no', color: C.red}]} />
      <Ring x={1500} y={420} />
      {after ? <CompilerMessage x={1000} y={340} s={18} at="no" text={ERR_E0451} out="summer" /> : null}
      <Pop at="only" x={1000} y={640} out="summer"><Lab x={0} y={0} s={26} c={C.text} wt={600}>One private field: only code inside the module can build it.</Lab></Pop>
      {sum > 0 ? (
        <div style={{position: 'absolute', left: 1000, top: 340, opacity: sum}}>
          <div style={{background: R.code, borderRadius: 14, padding: '14px 22px', border: `2px solid ${rgba(C.green, 0.6)}`}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: 26, whiteSpace: 'pre'}}>{paintRust('let mut meal = back_of_house::Breakfast::summer("Rye");')}</span>
          </div>
          <div style={{marginTop: 10, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>summer fills <span style={{fontFamily: MONO, color: C.text}}>seasonal_fruit: String::from("peaches")</span> inside the module</div>
        </div>
      ) : null}
      {sum > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: sum}}><Breakfast x={1050} y={560} toast="Rye" shadow={0} fruit={S.ease('summer', 20, 14)} /></div> : null}
    </>
  );
};

export const S0604: React.FC = () => {
  const S = useS();
  const board = S.ease('enum', 20);
  const lit = S.ease('pubenum', 14, 10);
  const warnLines = WARN_7_10.split('\n').filter(l => l.startsWith('warning: unused variable'));
  // Breakfast's fields as tiles on a checkered board (checkerboard): chosen square by square
  const TB = {x: 120, y: 330, w: 760, h: 420};
  return (
    <>
      <H color={C.teal}>Public enum, public variants</H>
      <Lab x={TB.x} y={TB.y - 48} s={28} c={C.gold} wt={800}>pub struct Breakfast</Lab>
      <div style={{position: 'absolute', left: TB.x, top: TB.y, width: TB.w, height: TB.h, opacity: board, borderRadius: 18, overflow: 'hidden', border: `3px solid ${rgba(C.slate, 0.5)}`}}>
        <Fx w={TB.w} h={TB.h} effects={[checkerboard({colors: [rgba(C.panel2, 1), rgba(C.panel, 1)], cellSize: 105})]}><div style={{position: 'absolute', inset: 0, background: C.panel}} /></Fx>
        <div style={{position: 'absolute', left: 105, top: 105, width: 210, height: 105, background: rgba(C.gold, 0.85), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.bg}}>pub toast</div>
        <div style={{position: 'absolute', left: 420, top: 210, width: 210, height: 105, background: '#0c0e12', border: `2px dashed ${C.slate}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim}}>seasonal_fruit</div>
      </div>
      <Lab x={TB.x} y={TB.y + TB.h + 16} s={24} c={C.dim} wt={600} o={board}>each field opened one by one</Lab>
      <RustCard x={1000} y={300} s={26} at="pubenum" title="src/lib.rs" code={R7_10} hl={[{line: 1, at: 'pubenum', from: 4, to: 7, color: C.violet}]} />
      {/* one `pub` lights both variants at once */}
      {lit > 0 ? (
        <>
          {[2, 3].map(l => <div key={l} style={{position: 'absolute', left: 1000 + 10, top: 300 + 46 + 22 + l * 39, width: 300, height: 39, borderRadius: 6, background: rgba(C.teal, 0.25 * lit), borderLeft: `5px solid ${C.teal}`}} />)}
          <Lab x={1340} y={300 + 46 + 22 + 2.5 * 39} s={24} c={C.teal} wt={800} o={lit}>both public</Lab>
        </>
      ) : null}
      <Pop at="why" x={1000} y={845}><Lab x={0} y={0} s={26} c={C.text} wt={600} w={860}>Variants are public with the enum; fields follow the general rule.</Lab></Pop>
      <div style={{position: 'absolute', left: 120, top: 860}}>
        {warnLines.map((l, i) => S.on('warn', i * 8) ? (
          <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.gold, opacity: S.ease('warn', 8, i * 8), lineHeight: '38px'}}>{l}</div>
        ) : null)}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- 7 Close
const CLOSE_TREE: TNode[] = [
  {id: 'crate', kind: 'crate'},
  {id: 'front_of_house', kind: 'mod', parent: 'crate'},
  {id: 'hosting', kind: 'mod', parent: 'front_of_house', pub: 'pub'},
  {id: 'add_to_waitlist', kind: 'fn', parent: 'hosting', pub: 'pub'},
  {id: 'seat_at_table', kind: 'fn', parent: 'hosting'},
  {id: 'back_of_house', kind: 'mod', parent: 'crate'},
  {id: 'Breakfast', kind: 'item', parent: 'back_of_house', pub: 'pub'},
  {id: 'Appetizer', kind: 'item', parent: 'back_of_house', pub: 'pub'},
  {id: 'eat_at_restaurant', kind: 'fn', parent: 'crate', pub: 'pub'},
];
export const S0701: React.FC = () => {
  const S = useS();
  // crate, then module (same sentence), then path
  const rot = S.ease('crate', 18) + S.ease('crate', 18, 45) + S.ease('path', 18);
  const cards = SUSAN_CARDS.map((c, i) => ({...c, body: ['Cargo.toml, the written sheet', 'the box round the crate root', 'the module tree', 'a route from crate to a leaf'][i]}));
  const susan = 1 - S.ease('pub', 20, 10);
  // the tree's pub nodes switch on one by one, the rest stay dim
  const nodes: TNode[] = CLOSE_TREE.map((n, i) => n.pub === 'pub' ? {...n, pub: S.at('pub', 20 + i * 6)} : n);
  return (
    <>
      {susan > 0.02 ? <Susan cx={960} cy={560} r={430} rot={rot} cards={cards} o={susan} /> : null}
      {S.on('pub', 10) ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.ease('pub', 16, 10)}}>
          <ModuleTree nodes={nodes} opts={{x: 300, y: 270, colW: 400, rowH: 76, s: 30}} />
        </div>
      ) : null}
      <Pop at="end" x={0} y={900}>
        <div style={{width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.text}}>
          Modules make a tree, paths walk it, and nothing is public until you say <span style={{fontFamily: MONO, color: C.violet}}>pub</span>.
        </div>
      </Pop>
    </>
  );
};
