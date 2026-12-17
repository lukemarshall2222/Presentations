// Scenes for section 3: Inductive types (S3-1 … S3-4)
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {C, MONO, rgba, useS, H, Svg, In, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {LeanCard, paintLean} from '../lean';
import {Frame, Stencil, Beads, beadX, cg, CHi, Cap, At, frameSize, slotBox, lerp, clamp01, mix, txt, WOOD, hatch} from '../motifs';

type K = string | number;
const win = (S: ReturnType<typeof useS>, a: K, b?: K, dur = 8) => (S.on(a) && (b === undefined || !S.on(b)) ? S.lin(a, dur) : 0);

/** A wall rack (illustration): a hatched batten with pegs. */
const Rack: React.FC<{x: number; y: number; w: number; o: number; pegs: number[]}> = ({x, y, w, o, pegs}) =>
  o <= 0.001 ? null : (
    <At x={x} y={y} o={o}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 22, borderRadius: 4, border: `2px solid ${rgba(WOOD, 0.75)}`, background: hatch(0.18)}} />
      {pegs.map((p, i) => <div key={i} style={{position: 'absolute', left: p - 6, top: 18, width: 12, height: 20, borderRadius: 4, background: rgba(WOOD, 0.8)}} />)}
    </At>
  );

// ---------------------------------------------------------------- S3-1
export const F16: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 330, psw = 110;
  const fwd = S.on('29.92s') ? S.ease('29.92s', 16) : 0;
  // racks
  const R1 = {x: 600, y: 270}, R2 = {x: 600, y: 470}, FW = 170;
  const fx = (i: number) => R1.x + 40 + i * 330;
  const hang = (k: K) => (S.on(k) ? S.sp(k, 0, {damping: 11}) : 0);
  const roles: [string, K][] = [['owner', '9.76s'], ['editor', '10.80s'], ['reader', '11.76s']];
  const ops: [string, K][] = [['+', '14.48s'], ['−', '15.36s'], ['×', '16.08s']];
  const lift = S.on('34.32s') ? S.ease('34.32s', 16) : 0;
  const open = S.on('42.16s') ? S.ease('42.16s', 16) : 0;
  // the lower band
  const ch = S.on('19.80s') ? S.lin('19.80s', 10) : 0, ch4 = S.on('21.52s') ? S.sp('21.52s') : 0;
  const tree = S.on('22.56s') ? S.lin('22.56s', 10) : 0;
  const grow = S.lin('23.60s', 60);
  const fxOn = S.on('23.60s') && !S.on('25.60s');
  const TX = 1000, TY = 1000;
  const link = (cx: number, o: number, k: number) => <ellipse key={k} cx={cx} cy={900} rx={52} ry={30} fill="none" stroke={C.slate} strokeWidth={8} opacity={o} />;
  return (
    <>
      <H color={C.violet} at="0.20s">When a structure isn't enough</H>
      {/* the product: Point.mk */}
      <Frame x={PX} y={PY} sw={psw} vs={30} o={S.on('1.76s') ? S.sp('1.76s') : 0} glow={fwd * (1 - S.lin('34.32s', 12))} scale={1 + 0.12 * fwd}
        slots={[{n: 'x', v: '0.0', lit: fwd * (1 - S.lin('34.32s', 12))}, {n: 'y', v: '0.0', lit: fwd * (1 - S.lin('34.32s', 12))}]} />
      <Cap at="29.92s" x={PX - 20} w={360} y={PY + 220} c={C.text} s={30} it={false} w8={700}>this field AND that field</Cap>
      <Cap at="39.56s" x={PX - 20} w={360} y={PY + 270} c={C.violet} s={32} it={false} w8={800}>product types</Cap>
      {/* the racks of alternatives */}
      <Rack x={R1.x} y={R1.y} w={1180} o={S.on('9.76s') ? S.lin('9.76s', 8) : 0} pegs={[0, 1, 2].map(i => fx(i) - R1.x + FW / 2)} />
      {roles.map(([t, k], i) => {
        const h = hang(k);
        return h > 0 ? <Frame key={t} x={fx(i)} y={R1.y + 72 - (1 - h) * 30} slots={[]} minW={FW} tab={t} o={Math.min(1, h * 1.5)} sh={60} /> : null;
      })}
      {[0, 1].map(i => S.on('11.76s') ? <div key={i} style={{position: 'absolute', left: fx(i) + FW + 30, width: 100, textAlign: 'center', top: R1.y + 90, opacity: S.lin('11.76s', 10), ...txt(36, 700, C.dim)}}>or</div> : null)}
      <Rack x={R2.x} y={R2.y} w={1180} o={S.on('14.48s') ? S.lin('14.48s', 8) : 0} pegs={[0, 1, 2].map(i => fx(i) - R1.x + FW / 2)} />
      {ops.map(([t, k], i) => {
        const h = hang(k);
        if (h <= 0) return null;
        const me = i === 0;
        const dy = me ? lift * 24 : 0;
        const o = Math.min(1, h * 1.5) * (me ? 1 : 1 - 0.6 * lift);
        return (
          <React.Fragment key={t}>
            <Frame x={fx(i)} y={R2.y + 72 - (1 - h) * 30 + dy} slots={me && open > 0 ? [{n: ''}] : []} sw={150} sh={me && open > 0 ? lerp(40, 92, open) : 60} minW={FW} tab={t} tabS={32} o={o} glow={me ? lift : 0} />
            {me && open > 0 ? <Frame x={fx(i) + 20 + 33} y={R2.y + 72 + dy + 54 + 36} slots={[]} minW={120} sh={30} tab="×" tabS={30} o={open} scale={0.7} /> : null}
          </React.Fragment>
        );
      })}
      {lift > 0 ? <div style={{position: 'absolute', left: fx(2) + FW + 30, top: R2.y + 150, opacity: lift, ...txt(30, 700, C.text)}}>this OR that</div> : null}
      <Cap at="37.28s" x={fx(2) + FW + 30} w={240} y={R2.y + 100} left c={C.violet} s={32} it={false} w8={800}>sum types</Cap>
      <Stencil x={fx(2) + FW + 60} y={R1.y + 90} holes={[]} slotless o={S.on('48.00s') ? 0.5 * S.lin('48.00s', 14) : 0} />
      <Cap at="45.04s" x={900} w={900} y={676} c={C.violet} s={34} it={false} w8={800}>recursive sum types are inductive types</Cap>
      {/* the lower band: a chain, a tree that grows, an expression inside an expression */}
      <Svg>
        {[0, 1, 2].map(k => link(170 + k * 80, ch, k))}
        {link(170 + 3 * 80, ch4, 3)}
        {tree > 0 ? (
          <g opacity={tree} stroke={WOOD} strokeWidth={7} strokeLinecap="round" fill="none">
            <path d={`M${TX},${TY} L${TX},${TY - 150}`} />
            <path d={`M${TX},${TY - 70} L${TX - 70},${TY - 140}`} />
            <path d={`M${TX},${TY - 150} L${TX - 40},${TY - 210}`} />
            {!S.on('23.60s') ? <circle cx={TX + 6} cy={TY - 108} r={8} fill={C.green} stroke="none" /> : null}
          </g>
        ) : null}
      </Svg>
      {S.on('23.60s') ? (
        <Fx x={TX} y={TY - 260} w={200} h={200} effects={fxOn ? [evolve({progress: clamp01(grow), direction: 'angle', angle: 45, feather: 0.15})] : []}>
          <svg width={200} height={200} style={{position: 'absolute', left: 0, top: 0}}>
            <g stroke={WOOD} strokeWidth={7} strokeLinecap="round" fill="none">
              <path d="M2,152 L120,40" />
              <path d="M70,86 L130,98" />
              <path d="M120,40 L150,10" />
            </g>
            <circle cx={150} cy={10} r={9} fill={C.green} />
          </svg>
        </Fx>
      ) : null}
      {S.on('19.80s') ? <Illus x={120} y={960} at="19.80s" /> : null}
      <In at="25.76s" x={1300} y={870} w={500} from="fade">
        <div style={{position: 'relative', fontFamily: MONO, fontSize: 40, color: C.text, whiteSpace: 'pre'}}>
          (1 + <span style={{borderRadius: 8, border: `3px solid ${C.gold}`, padding: '0 4px'}}>(2 × 3)</span>)
        </div>
      </In>
      {S.on('25.76s') ? <Illus x={1300} y={950} t="for example" at="25.76s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2
const BoolFrame: React.FC<{x: number; y: number; name: string; o: number; outline: number; fold: number; shade: number}> = ({x, y, name, o, outline, fold, shade}) => {
  if (o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <Frame x={0} y={0} slots={[]} minW={260} sh={70} noTab />
      <div style={{position: 'absolute', left: 14, top: 14, width: 232, height: 56, borderRadius: 8, background: rgba(C.violet, 0.16 * shade)}} />
      <div style={{position: 'absolute', left: 0, top: -FR_TAB + 4, height: FR_TAB - 8, padding: '0 16px', borderRadius: '10px 10px 0 0', background: C.violet, display: 'flex', alignItems: 'center', ...txt(28, 700, C.bg, true), perspective: 400}}>
        <span style={{display: 'inline-block', overflow: 'hidden', width: `${5 * 16.8 * (1 - fold)}px`, transform: `rotateY(${fold * 80}deg)`, transformOrigin: 'right center', outline: outline > 0 && fold < 1 ? `2px dashed ${rgba(C.bg, outline)}` : undefined, whiteSpace: 'pre'}}>Bool.</span>
        <span>{name}</span>
      </div>
    </div>
  );
};
const FR_TAB = 46;

export const F17: React.FC = () => {
  const S = useS();
  const s = 32;
  const g = cg(100, 260, s);
  const bars = S.on('11.20s') ? S.lin('11.20s', 8) : 0;
  const tabs = S.on('12.84s') ? S.sp('12.84s') : 0;
  const shade = S.on('20.16s') ? S.lin('20.16s', 12) : 0;
  const outline = S.on('23.84s') ? S.lin('23.84s', 8) : 0;
  const fold = S.ease('25.60s', 18);
  const B1 = {x: 860, y: 330}, B2 = {x: 1260, y: 330};
  const words = S.on('27.44s') ? S.lin('27.44s', 10) : 0;
  const more = S.on('36.48s') ? S.sp('36.48s') : 0;
  return (
    <>
      <H color={C.violet} at="0.20s">Bool is an inductive type</H>
      <LeanCard x={100} y={260} w={600} s={s} at="5.60s" lines={['inductive Bool where', '  | false : Bool', '  | true : Bool']} hl={[{at: '7.20s', a: 1, b: 1, until: '11.20s'}]} />
      <CHi g={g} l={2} a={2} b={3} c={C.violet} o={bars} />
      <CHi g={g} l={3} a={2} b={3} c={C.violet} o={bars} />
      {tabs > 0 ? [2, 3].map(l => <div key={l} style={{position: 'absolute', left: 66 - (1 - tabs) * 20, top: g.line(l) + 10, width: 26, height: g.lh - 20, borderRadius: '6px 0 0 6px', background: C.violet, opacity: Math.min(1, tabs * 1.5)}} />) : null}
      <BoolFrame x={B1.x} y={B1.y} name="false" o={S.on('15.52s') ? S.lin('15.52s', 8) : 0} outline={outline} fold={fold} shade={shade} />
      <BoolFrame x={B2.x} y={B2.y} name="true" o={S.on('16.08s') ? S.lin('16.08s', 8) : 0} outline={outline} fold={fold} shade={shade} />
      <Cap at="20.16s" x={B1.x} w={B2.x + 260 - B1.x} y={B1.y + 130} c={C.dim} s={30}>no arguments</Cap>
      {S.on('25.60s') ? <Illus x={B2.x + 300} y={B1.y - 40} at="25.60s" /> : null}
      {words > 0 ? [['false', B1.x], ['true', B2.x]].map(([w, x]) => <div key={w as string} style={{position: 'absolute', left: (x as number), width: 260, textAlign: 'center', top: B1.y + 190, opacity: words, ...txt(44, 700, C.violet, true)}}>{w}</div>) : null}
      <Frame x={100} y={620} sw={130} vs={32} o={S.on('30.16s') ? S.sp('30.16s') : 0} slots={[{n: 'x', v: '0.0'}, {n: 'y', v: '0.0'}]} />
      {more > 0 ? (
        <>
          <At x={100} y={830} o={more}><span style={{...txt(30, 700, C.violet), padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12)}}>Point: 1 constructor</span></At>
          <At x={B1.x + 180} y={B1.y + 300} o={more}><span style={{...txt(30, 700, C.violet), padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.12)}}>Bool: 2 constructors</span></At>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3
export const F18: React.FC = () => {
  const S = useS();
  const s = 32;
  const g = cg(100, 250, s);
  // s1: a cap, one bead, the bead shown wrapping a smaller number
  const capX = 1560, capY = 420;
  const cap = S.on('10.64s') ? S.lin('10.64s', 10) : 0;
  const b1 = S.on('13.68s') ? S.ease('13.68s', 14) : 0;
  const ghost = S.on('15.08s') ? S.lin('15.08s', 12) : 0;
  // s2: the line built as it is said, then closed into beads
  const parts: [string, K][] = [['Nat.succ (', '18.32s'], ['Nat.succ (', '19.68s'], ['Nat.succ (', '20.96s'], ['Nat.succ ', '22.16s'], ['Nat.zero)))', '23.36s']];
  const LX = 140, LY = 640, ms = 34;
  const bead = (i: number) => (S.on('24.88s') ? S.ease('24.88s', 10, i * 7) : 0);
  const close = S.on('24.88s') ? S.lin('24.88s', 30) : 0;
  const BX = 1180, BY = 860;
  const four = S.on('26.24s') ? S.sp('26.24s') : 0;
  const more = S.on('38.00s') ? S.lin('38.00s', 18) : 0;
  return (
    <>
      <H color={C.violet} at="0.20s">Nat: zero, or one more</H>
      <LeanCard x={100} y={250} w={620} s={s} at="3.44s" lines={['inductive Nat where', '  | zero : Nat', '  | succ (n : Nat) : Nat']}
        hl={[{at: '4.48s', a: 2, b: 2, until: '5.36s'}, {at: '5.36s', a: 3, b: 3, until: 's1'}, {at: '29.44s', a: 3, b: 3}]} />
      <CHi g={g} l={3} a={9} b={18} c={C.teal} kind="ring" o={S.on('30.24s') ? S.lin('30.24s', 8) : 0} />
      <Svg>
        {S.on('32.24s') ? (() => {
          const p = S.ease('32.24s', 16);
          const x1 = g.col(15.5), y1 = g.line(3) + g.lh - 2, x2 = g.col(11.5), y2 = g.line(1) - 4;
          return <path d={`M${x1},${y1} C${x1 + 420},${y1 + 60} ${x2 + 380},${y2 - 70} ${x2},${y2}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="700" strokeDashoffset={700 * (1 - p)} markerEnd="" />;
        })() : null}
        {S.on('32.24s') ? <polygon points={`${g.col(11.5)},${g.line(1) - 2} ${g.col(11.5) + 18},${g.line(1) - 14} ${g.col(11.5) + 6},${g.line(1) - 22}`} fill={C.teal} opacity={S.lin('32.24s', 6, 14)} /> : null}
        {/* the first bead and its cap */}
        <Beads x={capX} y={capY} n={b1 > 0 ? 1 : 0} o={cap} cordFrom={capX - 200} mod={() => ({dx: (1 - b1) * -160, o: b1, ghost: ghost})} />
        {ghost > 0 ? <g opacity={ghost}><rect x={beadX(capX, 1, 0) - 9} y={capY - 9} width={18} height={18} rx={4} fill="none" stroke={C.violet} strokeWidth={2.5} /></g> : null}
        {/* four beads on a zero cap, closed out of the parentheses */}
        <Beads x={BX} y={BY} n={4} o={S.on('24.88s') ? S.lin('24.88s', 6) : 0} mod={i => ({o: bead(i), dy: (1 - bead(i)) * -120})} cordFrom={BX - 4 * 58 - 40 - 300 * more} />
        {more > 0 ? [1, 2, 3, 4].map(k => <circle key={k} cx={beadX(BX, 4, 0) - k * 58} cy={BY} r={20} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="5 5" opacity={more * (0.6 - k * 0.12)} />) : null}
      </Svg>
      <Cap at="15.08s" d={4} x={capX - 360} w={460} y={capY + 90} c={C.text} s={30}>succ: one greater than</Cap>
      <Cap at="32.24s" d={10} x={1000} w={460} y={g.line(2)} left c={C.teal} s={30} w8={700}>the type being defined</Cap>
      <Cap at="36.16s" x={1000} w={460} y={g.line(3) + 10} left c={C.violet} s={32} it={false} w8={800}>Nat is recursive</Cap>
      {/* the nested line */}
      <div style={{position: 'absolute', left: LX, top: LY, fontFamily: MONO, fontSize: ms, whiteSpace: 'pre', color: C.text, opacity: 1 - 0.55 * close}}>
        {parts.map(([t, k], i) => S.on(k) ? <span key={i} style={{opacity: S.lin(k, 6)}}>{paintLean(t, i)}</span> : null)}
      </div>
      {four > 0 ? <div style={{position: 'absolute', left: BX + 100, top: BY - 34, opacity: Math.min(1, four * 1.4), ...txt(64, 800, C.gold, true)}}>4</div> : null}
      {S.on('24.88s') ? <Illus x={BX - 300} y={BY + 70} at="24.88s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-4
const GreyBox: React.FC<{x: number; y: number; w: number; h: number; o?: number; title: string; lines?: string[]; hlLine?: number; hlO?: number}> = ({x, y, w, h, o = 1, title, lines = [], hlLine = -1, hlO = 0}) =>
  o <= 0.001 ? null : (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.08), padding: '10px 16px'}}>
      <div style={{...txt(28, 700, C.slate, true)}}>{title}</div>
      {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.5, whiteSpace: 'pre', color: C.slate, background: i === hlLine ? rgba(C.slate, 0.3 * hlO) : undefined, borderRadius: 4}}>{l}</div>)}
    </div>
  );
const TypeChip: React.FC<{x: number; y: number; o: number; dy?: number}> = ({x, y, o, dy = 0}) =>
  o <= 0.001 ? null : <div style={{position: 'absolute', left: x, top: y + dy, opacity: o, padding: '2px 12px', borderRadius: 999, border: `2px solid ${C.slate}`, background: C.bg, ...txt(24, 700, C.slate)}}>type</div>;

export const F19: React.FC = () => {
  const S = useS();
  const ab = S.on('7.44s') ? S.sp('7.44s') : 0, z = S.on('10.08s') ? S.sp('10.08s') : 0, sc = S.on('10.84s') ? S.sp('10.84s') : 0;
  const chips = S.on('12.36s') ? S.lin('12.36s', 8) : 0;
  const run = S.on('14.80s') ? S.lin('14.80s', 10) : 0;
  const nat = S.on('17.92s') ? S.sp('17.92s') : 0;
  const tabsOut = S.on('19.68s') ? S.ease('19.68s', 14) : 0;
  const fly = S.on('21.68s') ? S.ease('21.68s', 22) : 0;
  const drop = S.on('24.24s') ? S.ease('24.24s', 18) : 0;
  const NX = 1150, NY = 300;
  const tabX = [NX + 30, NX + 250], tabY = NY + 104;
  const Z0 = {x: 140, y: 450, w: 230, h: 120}, S0 = {x: 400, y: 450, w: 380, h: 170};
  const ghost = (b: typeof Z0, i: number) => fly > 0 && fly < 1 ? (
    <div key={i} style={{position: 'absolute', left: lerp(b.x, tabX[i], fly), top: lerp(b.y, tabY, fly), width: lerp(b.w, 180, fly), height: lerp(b.h, 52, fly), borderRadius: 12, border: `2.5px solid ${mix(C.slate, C.violet, fly)}`, opacity: 1 - 0.3 * fly}} />
  ) : null;
  const ts = S.on('26.32s') ? S.lin('26.32s', 10) : 0;
  const tags = S.on('29.44s') ? S.lin('29.44s', 10) : 0;
  const slide = S.on('33.36s') ? S.ease('33.36s', 20) : 0;
  const tsChips = S.on('29.44s') ? S.lin('29.44s', 10, 6) * (1 - S.lin('35.04s', 12)) : 0;
  const TSX = 140, TSY = 760, cw = 36 * 0.6;
  const tagFrom = [{x: TSX + 11 * cw, y: TSY - 50}, {x: TSX + 18 * cw, y: TSY - 50}];
  return (
    <>
      <H color={C.violet} at="0.20s">Compared with classes</H>
      <GreyBox x={140} y={270} w={440} h={70} o={ab} title="abstract class Nat" />
      <Svg>{z > 0 ? <path d={`M255,340 L255,450 M590,340 L590,450 M255,395 L590,395 M360,340 L360,395`} stroke={C.slate} strokeWidth={3} fill="none" opacity={Math.min(z, sc)} /> : null}</Svg>
      <GreyBox {...Z0} o={z * (1 - 0.6 * fly)} title="class Zero" />
      <GreyBox {...S0} o={sc * (1 - 0.6 * fly)} title="class Succ" lines={['Succ(Nat n) {', '  this.n = n; }']} hlLine={run < 0.5 ? 0 : 1} hlO={run * (1 - S.lin('s1', 10))} />
      <TypeChip x={600} y={286} o={chips} dy={drop * 60} />
      <TypeChip x={Z0.x + 120} y={Z0.y + Z0.h - 18} o={chips * (1 - drop)} dy={drop * 60} />
      <TypeChip x={S0.x + 270} y={S0.y + S0.h - 18} o={chips * (1 - drop)} dy={drop * 60} />
      {S.on('7.44s') ? <Illus x={140} y={650} t="sketch · C#" at="7.44s" /> : null}
      {ghost(Z0, 0)}{ghost(S0, 1)}
      {/* Lean: one type, two constructors */}
      {nat > 0 ? <div style={{position: 'absolute', left: NX, top: NY, width: 480, height: 100, opacity: Math.min(1, nat * 1.4), borderRadius: 14, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 700, C.teal, true)}}>Nat</div> : null}
      {tabsOut > 0 ? ['zero', 'succ'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: tabX[i], top: tabY - (1 - tabsOut) * 50, width: 180, height: 52, opacity: tabsOut, borderRadius: '0 0 12px 12px', background: C.violet, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.bg, true)}}>{t}</div>
      )) : null}
      <Cap at="21.68s" d={20} x={NX} w={480} y={NY + 270} c={C.text} s={30}>one type, two constructors</Cap>
      {/* TypeScript */}
      {ts > 0 ? <div style={{position: 'absolute', left: TSX, top: TSY, opacity: ts, fontFamily: MONO, fontSize: 36, color: C.slate, whiteSpace: 'pre'}}>type Nat = Zero | Succ</div> : null}
      {S.on('26.32s') ? <Illus x={TSX} y={TSY + 70} t="sketch · TypeScript" at="26.32s" /> : null}
      {tags > 0 ? ['zero', 'succ'].map((t, i) => {
        const x = lerp(tagFrom[i].x, tabX[i] + 10, slide), y = lerp(tagFrom[i].y, tabY + 58, slide);
        return <div key={t} style={{position: 'absolute', left: x, top: y, opacity: tags, padding: '2px 12px', borderRadius: 8, border: `2px solid ${mix(C.slate, C.violet, slide)}`, background: C.bg, ...txt(26, 700, mix(C.slate, C.violet, slide), true)}}>{`kind: ${t}`}</div>;
      }) : null}
      <TypeChip x={TSX + 11 * cw} y={TSY + 52} o={tsChips} />
      <TypeChip x={TSX + 18 * cw} y={TSY + 52} o={tsChips} />
    </>
  );
};
