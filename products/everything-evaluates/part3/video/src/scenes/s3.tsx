// Scenes for section 3: Lists (S3-1 … S3-4)
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {LeanCard, paintLean} from '../lean';
import {Fx, Illus} from '../fx';
import {lerp, clamp01, txt, Cap, Cont, Beads, Sack, useP, lean, cg, ColBox, Plac, Tick, QUAY} from '../motifs';

// ---------------------------------------------------------------- S3-1
export const F11: React.FC = () => {
  const {S, e, l} = useP();
  const nums: [string, string][] = [['2', '5.44s'], ['3', '6.16s'], ['5', '6.76s'], ['7', '7.28s']];
  const br = e('1.92s', 16);
  const tarp = e('10.00s', 30);
  const PX = 100, PY = 420, PW = 1000, PH = 230;
  const g = cg(PX, PY + 10, 32);
  const pulse = S.on('13.28s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('13.28s')) / 5) : 0;
  const pulseO = S.on('13.28s') && !S.on('17.20s') ? pulse : 0;
  const aCol = 'inductive List ('.length;
  const nilO = e('24.24s', 14), consO = e('26.24s', 14);
  const head = e('28.08s', 12), tail = e('30.08s', 12);
  const CX = 1300, CY = 640;
  return (
    <>
      <H color={C.violet} at="0.00s">Lists, in square brackets</H>
      <LeanCard x={100} y={250} w={1000} s={30} at="3.44s" lines={['def primesUnder10 : List Nat := [2, 3, 5, 7]']} />
      {/* underneath: the inductive definition */}
      <LeanCard x={PX} y={PY + 10} w={PW} s={32} at="10.00s" d={4} lines={['inductive List (α : Type) where', '  | nil : List α', '  | cons : α → List α → List α']} />
      {pulseO > 0 ? <div style={{position: 'absolute', left: g.col(aCol) - 4, top: g.line(1) + 4, width: g.cw + 8, height: g.lh - 8, borderRadius: 8, background: rgba(C.teal, 0.35 * pulseO), border: `2px solid ${rgba(C.teal, pulseO)}`}} /> : null}
      {S.on('17.20s') ? (
        <>
          <ColBox g={g} line={1} a={aCol} b={aCol + 1} c={C.teal} o={S.lin('17.20s', 10)} />
          <In at="17.20s" x={g.col(aCol) - 40} y={PY - 50} w={600} from="fade"><div style={{...txt(30, 600, C.teal), fontStyle: 'italic'}}>↓ the type of its entries</div></In>
        </>
      ) : null}
      {/* the bracket line, pulled back like a tarpaulin */}
      {br > 0 && tarp < 1 ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: br * (1 - clamp01((tarp - 0.75) * 4)), transformOrigin: '100% 0%', transform: `perspective(1600px) rotateX(${tarp * 70}deg) rotateZ(${-tarp * 10}deg) translateY(${-tarp * 60}px)`, borderRadius: 16, background: `linear-gradient(135deg, #2a2f3a, #1d2129)`, border: `2px solid ${C.line}`, boxShadow: `0 ${20 + tarp * 30}px 50px rgba(0,0,0,0.6)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
          <span style={txt(130, 400, C.violet, true)}>[</span>
          <div style={{display: 'flex', gap: 34, minWidth: 520, justifyContent: 'center'}}>
            {nums.map(([n, k], i) => <span key={i} style={{...txt(90, 700, C.gold, true), opacity: S.on(k) ? S.lin(k, 8) : 0}}>{n}{i < 3 ? <span style={{color: C.dim}}>,</span> : null}</span>)}
          </div>
          <span style={txt(130, 400, C.violet, true)}>]</span>
          {S.on('8.08s') ? <div style={{position: 'absolute', right: 26, top: -26, opacity: S.lin('8.08s', 10)}}><Plac s={32}>List Nat</Plac></div> : null}
        </div>
      ) : null}
      {S.on('10.00s') && tarp < 1 ? <Illus x={PX + PW - 170} y={PY + PH + 14} /> : null}
      {/* callback: the PPoint α container */}
      {S.on('13.28s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('13.28s', 12) * (1 - 0.5 * l('s2', 12))}}>
          <Cont x={1240} y={300} w={560} h={150} stencil="PPoint α" stencilS={26} doorW={190} slotS={30}
            slots={[{label: 'x', mark: 'α', glow: pulseO > 0.5 ? C.teal : undefined}, {label: 'y', mark: 'α', glow: pulseO > 0.5 ? C.teal : undefined}]} />
        </div>
      ) : null}
      <Cap at="19.60s" x={100} y={940} left s={28} c={C.dim}>the library definition differs slightly</Cap>
      {/* the two constructors as containers */}
      {nilO > 0 ? (
        <div style={{position: 'absolute', left: 1180 - 60, top: CY, opacity: nilO}}>
          <div style={{width: 60, height: 220, borderRadius: 8, border: '3px solid #5d6676', background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 16px), #2b313d', boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: -30, top: 236, width: 120, textAlign: 'center', ...txt(28, 700, C.violet, true)}}>List.nil</div>
        </div>
      ) : null}
      {consO > 0 ? (
        <Cont x={CX} y={CY} w={520} h={220} stencil="List.cons" stencilS={24} doorW={150} o={consO} slotS={34}
          slots={[{mark: head > 0 ? 'α' : undefined, o: head, tag: head > 0 ? 'head' : undefined, tagC: C.teal}, {mark: tail > 0 ? 'List α' : undefined, markC: C.violet, o: tail, tag: tail > 0 ? 'tail' : undefined, tagC: C.violet, flex: 1.3}]} />
      ) : null}
      <Svg>
        {S.on('31.76s') ? <Arrow x1={CX + 150} y1={CY + 60} x2={CX + 220} y2={CY + 60} at="31.76s" color={C.gold} w={5} dur={10} /> : null}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- S3-2
const LONG = '  List.cons 2 (List.cons 3 (List.cons 5 (List.cons 7 List.nil)))';
export const F12: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, Y = 250, s = 28;
  const g = cg(X, Y, s);
  const conses = [0, 1, 2, 3].map(k => { let i = -1; for (let q = 0; q <= k; q++) i = LONG.indexOf('List.cons', i + 1); return i; });
  const dimLong = l('29.52s', 12);
  // yard stack
  const vals = ['2', '3', '5', '7'];
  const onto = ['4.24s', '5.36s', '6.84s', '8.28s'];
  const SX = 800, SW = 320, CH = 96, GAP = 6, BASE = 820;
  const lifts = onto.map((k, i) => (i === 0 ? 0 : e(k, 14)));
  const tip = e('11.12s', 26);
  const flat = e('11.12s', 14, 24);
  const split = e('12.56s', 12);
  const gold = e('14.40s', 10);
  const cells = vals.map((v, i) => ({x: 130 + i * 340, y: 600}));
  const nilX = 130 + 4 * 340;
  const nilPlate = e('9.60s', 14);
  const lastPulse = S.on('23.52s') ? Math.sin(Math.PI * clamp01((S.f - S.at('23.52s')) / 18)) : 0;
  const pivotX = SX, pivotY = BASE + CH + 30;
  return (
    <>
      <H color={C.violet} at="0.00s">Behind the brackets</H>
      <LeanCard x={X} y={Y} w={1180} s={s} at="0.00s" style={{opacity: 1 - 0.55 * dimLong}} lines={['def explicitPrimesUnder10 : List Nat :=', LONG]} />
      {/* nested underlines, one per cons */}
      {S.on('0.00s', 10) ? conses.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: g.col(c), top: g.line(2) + g.lh - 6 + i * 5, width: g.col(LONG.length - i) - g.col(c), height: 3, background: rgba(C.violet, 0.75 - i * 0.12), opacity: S.lin('0.00s', 10, 10 + i * 4) * (1 - 0.55 * dimLong)}} />
      )) : null}
      <In at="27.40s" x={1330} y={262} w={500} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: 0.75 + 0.25 * l('29.52s', 10), transform: `scale(${1 + 0.08 * l('29.52s', 10)})`, transformOrigin: 'left center'}}>
          <span style={txt(44, 700, C.text, true)}>{paintLean('[2, 3, 5, 7]', 'b')}</span>
          <div style={{position: 'relative', width: 56, height: 56}}><Tick x={0} y={0} s={56} /></div>
        </div>
        <div style={{...txt(30, 600, C.green), fontStyle: 'italic', marginTop: 10}}>the same list</div>
      </In>
      {/* the yard stack, then the chain */}
      {flat < 1 ? (
        <div style={{position: 'absolute', inset: 0, transformOrigin: `${pivotX}px ${pivotY}px`, transform: `rotate(${-tip * 90}deg)`, opacity: 1 - flat}}>
          {vals.map((v, i) => {
            const k = onto[i];
            if (!S.on(k)) return null;
            const inP = S.ease(k, 14);
            const up = lifts.slice(i + 1).reduce((a, b) => a + b, 0);
            const y = BASE - up * (CH + GAP);
            return <Cont key={i} x={SX + (1 - inP) * 300} y={y} w={SW} h={CH} o={inP} stencil="cons" stencilS={24} doorW={110} slotS={40} slots={[{cargo: v}]} />;
          })}
          {nilPlate > 0 ? <div style={{position: 'absolute', left: SX - 20 + (1 - nilPlate) * 300, top: BASE + CH + 4, width: SW + 40, height: 26, borderRadius: 6, background: rgba(C.violet, 0.45), border: `2.5px solid ${C.violet}`, opacity: nilPlate, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.text, true)}}>nil</div> : null}
        </div>
      ) : null}
      {!S.on('11.12s') ? <Illus x={SX + SW + 40} y={BASE + 40} at="4.24s" /> : <Illus x={100} y={968} />}
      {flat > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: flat}}>
          {cells.map((c, i) => (
            <div key={i} style={{position: 'absolute', left: c.x, top: c.y, width: 260, height: 120, display: 'flex', gap: 8 * split, borderRadius: 10, boxSizing: 'border-box', border: `3px solid ${rgba(C.violet, 0.9)}`, background: '#1d2029', padding: 8}}>
              <div style={{flex: 1, borderRadius: 6, background: rgba(C.gold, 0.08 + 0.22 * gold), border: `2px solid ${rgba(C.gold, 0.25 + 0.75 * gold)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(48, 700, C.gold, true)}}>{vals[i]}</div>
              <div style={{flex: split, borderRadius: 6, background: 'rgba(10,12,16,0.6)', border: `2px solid ${rgba('#ffffff', 0.12 * split)}`, position: 'relative'}}>
                <div style={{position: 'absolute', left: '50%', top: '50%', width: 14, height: 14, marginLeft: -7, marginTop: -7, borderRadius: 7, background: C.text, opacity: e('15.44s', 8)}} />
              </div>
            </div>
          ))}
          <div style={{position: 'absolute', left: nilX, top: 600, width: 120, height: 120, borderRadius: 10, background: rgba(C.violet, 0.45), border: `3px solid ${C.violet}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true), boxShadow: lastPulse > 0 ? `0 0 ${30 * lastPulse}px ${C.violet}` : undefined}}>nil</div>
          {[1, 2, 3, 4].map((n, i) => <In key={i} at="20.56s" d={i * 3} x={cells[i].x} y={750} w={260} from="fade"><div style={{textAlign: 'center', ...txt(32, 600, C.dim, true)}}>{n}</div></In>)}
        </div>
      ) : null}
      <Svg>
        {cells.map((c, i) => {
          const k = i < 3 ? '15.44s' : '18.64s';
          if (!S.on(k)) return null;
          const x1 = c.x + 195, y1 = c.y + 60, x2 = (i < 3 ? cells[i + 1].x : nilX) - 8;
          return <Arrow key={i} x1={x1} y1={y1} x2={x2} y2={y1} at={k} d={i < 3 ? i * 4 : 0} color={i === 3 && lastPulse > 0 ? C.gold : C.text} w={i === 3 ? 5 + 3 * lastPulse : 5} dur={10} />;
        })}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- S3-3
const LADDER = [
  'length String ["Sourdough", "bread"]',
  '⇒ length String (List.cons "Sourdough" (List.cons "bread" List.nil))',
  '⇒ Nat.succ (length String (List.cons "bread" List.nil))',
  '⇒ Nat.succ (Nat.succ (length String List.nil))',
  '⇒ Nat.succ (Nat.succ Nat.zero)',
  '⇒ 2',
];
const LAD_AT = ['28.00s', '30.08s', '31.60s', '33.52s', '35.12s', '37.84s'];
export const F13: React.FC = () => {
  const {S, e, l} = useP();
  // the Nat 2
  const NX = 180, NY = 290;
  // the list string
  const LX = 180, LY = 440, GAPB = 120;
  const four = [0, 1, 2, 3].map(i => e('11.20s', 12, i * 3));
  const relabel = S.on('24.80s');
  const capZero = S.on('26.32s');
  const capGlow = S.on('15.60s') ? Math.sin(Math.PI * clamp01((S.f - S.at('15.60s')) / 24)) : 0;
  // burlap window 11.20–18.80, easing in and out over ~0.3 s
  const bIn = S.on('11.20s') ? S.lin('11.20s', 9) : 0;
  const bOut = S.on('18.80s') ? S.lin('18.80s', 9) : 0;
  const bAmt = clamp01(bIn * (1 - bOut));
  const fxOn = S.on('11.20s') && !S.on('18.80s', 9);
  // sacks swing down, then drop
  const swing = (i: number) => (S.on('11.20s', i * 3 + 6) ? S.sp('11.20s', i * 3 + 6, {damping: 8, stiffness: 90}) : 0);
  const drop = S.on('22.00s') ? Math.pow(S.lin('22.00s', 26), 2) * 700 : 0;
  const FXX = LX - 70, FXY = LY + 30, FXW = 4 * GAPB + 60, FXH = 240;
  const ladderRow = (t: string, i: number) => {
    const k = LAD_AT[i];
    if (!S.on(k)) return null;
    const o = S.ease(k, 12);
    const isNew = i === 5 || !S.on(LAD_AT[i + 1]);
    let body: React.ReactNode = paintLean(t, i);
    if (i === 2) {
      const g = S.on(k) ? Math.sin(Math.PI * clamp01((S.f - S.at(k)) / 30)) : 0;
      body = <>{paintLean('⇒ ', 'a')}<span style={{textShadow: `0 0 ${18 * g}px ${C.gold}`, background: rgba(C.gold, 0.25 * g), borderRadius: 6}}>{paintLean('Nat.succ', 'b')}</span>{paintLean(' (length String (List.cons "bread" List.nil))', 'c')}</>;
    }
    if (i === 5) body = <>{paintLean('⇒ ', 'd')}<span style={{color: C.gold, fontWeight: 800}}>2</span></>;
    return <div key={i} style={{position: 'absolute', left: 120, top: 680 + i * 52, opacity: o * (isNew ? 1 : 0.6), transform: `translateY(${(1 - o) * 14}px)`, ...txt(30, 500, C.text, true)}}>{body}</div>;
  };
  return (
    <>
      <H color={C.violet} at="0.00s">A number with luggage</H>
      <Svg>
        {S.on('2.56s') ? <g opacity={S.lin('2.56s', 12)}><Beads x={NX} y={NY} gap={GAPB} beads={[{label: 'succ'}, {label: 'succ'}]} cap={{label: 'zero'}} /></g> : null}
        {S.on('11.20s') ? (
          <Beads x={LX} y={LY} gap={GAPB} beads={four.map((o, i) => ({label: relabel ? 'succ' : 'cons', o}))} cap={{label: capZero ? 'zero' : 'nil', o: four[3], glow: capGlow}} />
        ) : null}
      </Svg>
      <Cap at="7.28s" x={NX + 2 * GAPB + 140} y={NY - 22} w={500} left italic s={34} c={C.text}>a Nat: 2</Cap>
      {/* the sacks, woven */}
      {S.on('11.20s') && drop < 700 ? (
        <Fx x={FXX} y={FXY} w={FXW} h={FXH + 400} effects={fxOn && bAmt > 0.001 ? [burlap({amount: clamp01(0.85 * bAmt), size: 4, roughness: 0.7, seed: 3, color: '#2a1b0a'})] : []}>
          <svg width={FXW} height={FXH + 400} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {['2', '3', '5', '7'].map((t, i) => {
              const sw = swing(i);
              const hx = 70 + i * GAPB, hy = LY + 40 - FXY;
              return <g key={i} transform={`rotate(${(1 - sw) * 28} ${hx} ${hy})`}><Sack x={hx} y={hy} t={t} o={Math.min(1, sw * 1.5)} line={34} drop={drop} w={86} s={32} /></g>;
            })}
          </svg>
        </Fx>
      ) : null}
      {S.on('11.20s') ? <Illus x={LX + 4 * GAPB + 140} y={LY + 70} at="11.20s" /> : null}
      <Cap at="15.60s" x={LX + 4 * GAPB + 140} y={LY - 24} w={500} left s={30} c={C.violet}>nil is the cap</Cap>
      <Cap at="18.80s" x={1060} y={560} w={800} left s={36} c={C.text}>a list: a number with luggage</Cap>
      <In at="24.80s" x={1300} y={300} w={460} from="right">
        <div style={{borderRadius: 16, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.08), padding: '18px 28px', ...txt(36, 700, C.text, true), lineHeight: 1.6}}>
          <div>{paintLean('cons ↦ succ', 'x')}</div>
          <div>{paintLean('nil ↦ zero', 'y')}</div>
        </div>
      </In>
      {LADDER.map(ladderRow)}
    </>
  );
};

// ---------------------------------------------------------------- S3-4
const LEN = ['def length (α : Type) (xs : List α) : Nat :=', '  match xs with'];
export const F14: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, Y = 300, s = 32;
  const g = cg(X, Y, s);
  const old3 = '  | List.nil => Nat.zero', old4 = '  | List.cons y ys => Nat.succ (length α ys)';
  const new3 = '  | [] => 0', new4 = '  | y :: ys => Nat.succ (length α ys)';
  const m3 = e('32.12s', 16), m4 = e('33.68s', 16);
  const aBox = e('3.44s', 10), xBox = e('5.84s', 10);
  const QX = 1170;
  const nilC = {x: 1290, y: 330}, consC = {x: 1290, y: 600};
  const moor1 = e('18.24s', 18), moor2 = e('19.92s', 18);
  const glow = S.on('22.96s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('22.96s')) / 5) : 0;
  const glowO = S.on('22.96s') && !S.on('28.88s') ? glow : 0;
  const berth = e('14.96s', 20);
  const rowY = (i: number) => g.line(i) + g.lh / 2;
  const rope = (x1: number, y1: number, x2: number, y2: number, p: number) => {
    if (p <= 0) return null;
    const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 50;
    return <path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} fill="none" stroke="#d9c79f" strokeWidth={4} pathLength={1} strokeDasharray={`${p} 1`} />;
  };
  const recCol = old4.indexOf('length α ys');
  const recX = lerp(g.col(recCol), g.col(new4.indexOf('length α ys')), m4);
  return (
    <>
      <H color={C.violet} at="0.00s">Functions follow the shape of the data</H>
      <LeanCard x={X} y={Y} w={980} s={s} at="0.40s" lines={[
        LEN[0], LEN[1],
        {t: old3, out: '32.12s'}, {t: new3, at: '32.12s'},
        {t: old4, out: '33.68s'}, {t: new4, at: '33.68s'},
      ]} />
      <ColBox g={g} line={1} a={11} b={21} c={C.teal} o={aBox} />
      <ColBox g={g} line={1} a={22} b={35} c={C.violet} o={xBox} />
      <In at="7.20s" x={g.col(11)} y={Y - 64} from="down"><span style={{...txt(28, 700, C.teal), padding: '3px 16px', borderRadius: 999, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.14)}}>polymorphic</span></In>
      {/* recursive call: highlighted where it sits */}
      {S.on('9.68s') ? <div style={{position: 'absolute', left: recX - 4, top: g.line(4) + 2 + (1 - m3) * 0 , width: 11 * g.cw + 8, height: g.lh - 4, borderRadius: 8, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12 + 0.3 * glowO), opacity: S.lin('9.68s', 10), boxSizing: 'border-box'}} /> : null}
      <In at="9.68s" x={g.col(recCol) - 10} y={g.line(5) + 26} from="up"><span style={{...txt(28, 700, C.violet), padding: '3px 16px', borderRadius: 999, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.14)}}>recursive</span></In>
      {/* the quay edge and the two berthed constructors */}
      {berth > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: berth}}>
          <Svg>
            <line x1={QX} y1={280} x2={QX} y2={900} stroke={rgba(QUAY, 0.8)} strokeWidth={4} />
            <rect x={QX - 26} y={rowY(3) - 12} width={22} height={24} rx={6} fill="#7c8494" />
            <rect x={QX - 26} y={rowY(4) - 12} width={22} height={24} rx={6} fill="#7c8494" />
          </Svg>
          <div style={{position: 'absolute', left: nilC.x + (1 - berth) * 200, top: nilC.y}}>
            <div style={{width: 64, height: 180, borderRadius: 8, border: '3px solid #5d6676', background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 16px), #2b313d', boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: 90, top: 66, ...txt(32, 700, C.violet, true)}}>List.nil</div>
          </div>
          <Cont x={consC.x + (1 - berth) * 200} y={consC.y} w={530} h={200} stencil="List.cons" stencilS={24} doorW={150} slotS={32}
            slots={[{mark: 'α', tag: 'head', tagC: C.teal}, {mark: 'List α', markC: C.violet, tag: 'tail', tagC: C.violet, flex: 1.3, glow: glowO > 0.5 ? C.violet : undefined}]} />
          <Illus x={QX + 30} y={900} />
        </div>
      ) : null}
      <Svg>
        {rope(g.col(24) + 10, rowY(3), nilC.x, nilC.y + 90, moor1)}
        {rope(g.col(44) + 10, rowY(4), consC.x, consC.y + 100, moor2)}
      </Svg>
      {/* plurals */}
      {S.on('38.32s') ? (
        <div style={{position: 'absolute', left: 100, top: 800, display: 'flex', gap: 60, alignItems: 'flex-end'}}>
          {[['x', 'xs', '"exes"', '38.32s'], ['y', 'ys', '"whys"', '39.04s']].map(([c, n, say, k], i) => S.on(k) ? (
            <div key={i} style={{opacity: S.lin(k, 8)}}>
              <div style={txt(40, 700, C.text, true)}>{[0, 1, 2].map(q => <span key={q} style={{opacity: q === 0 ? 1 : S.lin(k, 8, 4 + q * 4), marginRight: 10}}>{c}</span>)}</div>
              <div style={{...txt(30, 600, C.text, true)}}>{n} <span style={{fontFamily: FONT, fontStyle: 'italic', color: C.dim}}>{say}</span></div>
            </div>
          ) : null)}
          <div style={{...txt(30, 600, C.text), fontStyle: 'italic', opacity: S.on('39.76s') ? S.lin('39.76s', 10) : 0, marginBottom: 4}}>plurals: lists of x's and y's</div>
        </div>
      ) : null}
    </>
  );
};
