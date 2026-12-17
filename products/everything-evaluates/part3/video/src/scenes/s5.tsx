// Scenes for section 5: The toolkit (S5-1 … S5-9)
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {gridlines} from '@remotion/effects/gridlines';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {LeanCard, Info, paintLean} from '../lean';
import {Fx, Illus} from '../fx';
import {lerp, clamp01, txt, Cap, Cont, useP, cg, ColBox, Plac, Tick, Crane, Quay, Banner, lean} from '../motifs';

type K = string | number;
const pill = (t: React.ReactNode, c: string, s = 30, mono = true): React.ReactNode => (
  <span style={{...txt(s, 700, c, mono), padding: `${s * 0.15}px ${s * 0.55}px`, borderRadius: 999, border: `2.5px solid ${c}`, background: rgba(c, 0.14), display: 'inline-block'}}>{t}</span>
);

// ---------------------------------------------------------------- S5-1
export const F19: React.FC = () => {
  const {S, e, l} = useP();
  const someO = e('12.16s', 14), noneO = e('14.00s', 14);
  const closeD = e('16.08s', 12), reopen = e('22.08s', 12);
  const door = S.on('12.16s') ? Math.min(1, someO) * (1 - closeD) + reopen : 0;
  const slide = e('20.76s', 26);
  const SX = lerp(100, 330, slide), SY = 480, SW = 560, SH = 190, DW = 150;
  // lens blur 17.20–22.44: out of focus quickly, back to sharp over the last 0.36 s
  const blurIn = S.on('17.20s') ? S.lin('17.20s', 10) : 0;
  const blurBack = S.on('22.08s') ? clamp01((S.f - S.at('22.08s')) / Math.max(1, S.at('22.44s') - S.at('22.08s'))) : 0;
  const radius = Math.max(0, 22 * blurIn * (1 - blurBack));
  const blurOn = S.on('17.20s') && !S.on('22.44s') && radius > 0.01;
  const x = S.on('20.76s', 24) ? S.lin('20.76s', 8, 24) : 0;
  return (
    <>
      <H color={C.gold} at="0.00s">Option, instead of null</H>
      <In at="2.32s" out="3.76s" x={100} y={300} from="pop">{pill('null', C.slate, 40)}</In>
      <LeanCard x={100} y={250} w={860} s={30} at="7.68s" lines={['inductive Option (α : Type) : Type where', '  | none : Option α', '  | some (val : α) : Option α']} />
      {/* the berth that expects an Int */}
      {S.on('20.76s') ? (
        <div style={{position: 'absolute', left: 1000, top: SY - 6, width: 380, height: SH + 12, borderRadius: 12, border: `3px dashed ${C.teal}`, opacity: S.lin('20.76s', 10), boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 16, top: -46, ...txt(30, 700, C.teal, true)}}>expects Int</div>
        </div>
      ) : null}
      {someO > 0 ? (
        <Cont x={SX} y={SY} w={SW} h={SH} stencil="some" stencilS={30} doorW={DW} door={door} o={someO} slots={[{}]} placard={S.on('16.08s') ? 'Option Int' : undefined} placardO={l('16.08s', 10)} />
      ) : null}
      {someO > 0 ? (
        <Fx x={SX + 10} y={SY + 10} w={SW - DW - 20} h={SH - 20} effects={blurOn ? [lensBlur({radius, irisShape: 'hexagon', samples: 128})] : []}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: someO, ...txt(84, 800, C.gold, true)}}>360</div>
        </Fx>
      ) : null}
      {x > 0 ? <div style={{position: 'absolute', left: SX + SW + 14, top: SY + SH / 2 - 34, opacity: x, ...txt(60, 800, C.red)}}>✗</div> : null}
      {noneO > 0 ? <Cont x={100} y={740} w={SW} h={SH} stencil="none" stencilS={30} doorW={DW} door={1} o={noneO} slots={[{}]} /> : null}
      <Cap at="24.80s" x={700} y={800} w={600} left s={32} c={C.text}>and if it's none?</Cap>
      <In at="26.56s" x={1000} y={760} w={820} from="up">
        <div style={{boxSizing: 'border-box', borderRadius: 16, padding: '14px 24px', background: rgba(C.green, 0.12), border: `2.5px solid ${rgba(C.green, 0.85)}`, ...txt(32, 700, C.text), whiteSpace: 'normal'}}>the type checker won't let you forget the check for nothing</div>
      </In>
      <In at="31.76s" x={1000} y={900} w={800} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          {pill('Int?', C.slate, 32)}<span style={txt(28, 600, C.slate)}>C#, Kotlin</span>
          {S.on('34.72s') ? <span style={{...txt(40, 800, C.slate), opacity: S.lin('34.72s', 8)}}>?</span> : null}
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S5-2
export const F20: React.FC = () => {
  const {S, e, l} = useP();
  const X = 100, W = 780, HH = 160, DW = 140, Y0 = 330, GAP = 200;
  const rows: {at: string; stencil: string; inner?: string; innerAt?: string; cargo?: string; cargoAt?: string; openAt?: string; innerOpenAt?: string; label: string}[] = [
    {at: '7.12s', stencil: 'none', label: 'none'},
    {at: '8.00s', stencil: 'some', inner: 'none', openAt: '9.04s', innerOpenAt: '9.84s', label: 'some none'},
    {at: '11.44s', stencil: 'some', inner: 'some', openAt: '11.44s', innerOpenAt: '12.32s', cargo: '360', cargoAt: '12.32s', label: 'some (some 360)'},
  ];
  const glow = S.on('30.24s') ? 0.6 + 0.4 * Math.sin((S.f - S.at('30.24s')) / 5) : 0;
  const dissolve = e('20.72s', 20);
  return (
    <>
      <H color={C.gold} at="0.00s">Options nest</H>
      <In at="1.68s" x={1000} y={128} w={820} from="fade"><div style={{textAlign: 'right', ...txt(56, 700, C.teal, true)}}>Option (Option Int)</div></In>
      {rows.map((r, i) => {
        if (!S.on(r.at)) return null;
        const o = S.ease(r.at, 14);
        const y = Y0 + i * GAP;
        const od = r.openAt ? e(r.openAt, 12) : 1;
        const id = r.innerOpenAt ? e(r.innerOpenAt, 12) : 0;
        return (
          <React.Fragment key={i}>
            <Cont x={X} y={y} w={W} h={HH} stencil={r.stencil} stencilS={30} doorW={DW} door={od} o={o} />
            {r.inner && od > 0.3 ? (
              <div style={{position: 'absolute', inset: 0, opacity: clamp01((od - 0.3) / 0.7)}}>
                <Cont x={X + 40} y={y + 22} w={460} h={HH - 44} stencil={r.inner} stencilS={24} doorW={110} door={id} edge={i === 1 && glow > 0 ? C.gold : '#7c8494'} style={i === 1 && glow > 0 ? {boxShadow: `0 0 ${26 * glow}px ${C.gold}`, borderRadius: 10} : undefined}
                  slots={r.cargo ? [{cargo: S.on(r.cargoAt!) ? r.cargo : undefined, o: e(r.cargoAt!, 10)}] : []} slotS={44} />
              </div>
            ) : null}
            <div style={{position: 'absolute', left: X + W + 30, top: y + 30, opacity: o, ...txt(36, 700, C.text, true)}}>{paintLean(r.label, i)}</div>
          </React.Fragment>
        );
      })}
      <Cap at="25.88s" x={X + W + 30} y={Y0 + 86} w={500} left s={30} c={C.gold}>there was no answer</Cap>
      <Cap at="28.64s" x={X + W + 30} y={Y0 + GAP + 86} w={500} left s={30} c={C.gold}>the answer was nothing</Cap>
      {/* Kotlin's nullable types */}
      {S.on('13.68s') ? (
        <div style={{position: 'absolute', left: 1440, top: 400, width: 380, height: 300, opacity: S.lin('13.68s', 12), borderRadius: 16, border: `3px dashed ${C.slate}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 18, top: 10, ...txt(32, 700, C.slate, true)}}>T??</div>
          <div style={{position: 'absolute', left: 60, top: 80, width: 260, height: 170, borderRadius: 12, border: `3px dashed ${rgba(C.slate, 1 - dissolve)}`, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 16, top: 8, opacity: 1 - dissolve, ...txt(32, 700, C.slate, true)}}>T?</div>
          </div>
          <div style={{position: 'absolute', left: 18, top: -56, ...txt(26, 600, C.slate)}}>Kotlin</div>
        </div>
      ) : null}
      <Cap at="21.84s" x={1440} y={730} w={380} s={40} c={C.slate} italic={false}><span style={{fontFamily: MONO}}>T?? = T?</span></Cap>
      <Cap at="23.24s" x={1440} y={820} w={380} s={30} c={C.dim}>rarely matters</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-3
const HEADQ = ['def List.head? {α : Type} (xs : List α) : Option α :=', '  match xs with', '  | [] => none', '  | y :: _ => some y'];
export const F21: React.FC = () => {
  const {S, e, l} = useP();
  const g = cg(100, 240, 26);
  const us = e('10.16s', 10);
  const WX = [100, 540, 980, 1420], WY = 660, WW = 400, WH = 290;
  const names = ['head?', 'head!', 'headD', 'head'];
  const wo = (i: number) => e('20.40s', 14, i * 4);
  const r0 = e('23.20s', 14), slam = e('24.64s', 6), r2 = e('27.68s', 14), r3 = e('31.04s', 14);
  const burst = S.on('24.64s', 6) ? clamp01((S.f - S.at('24.64s', 6)) / 14) : 0;
  return (
    <>
      <H color={C.gold} at="0.00s">head?, head!, headD and head</H>
      <LeanCard x={100} y={240} w={920} s={26} at="0.00s" hl={[{at: '3.92s', a: 3, b: 3, c: C.gold, until: '6.08s'}, {at: '6.08s', a: 4, b: 4, c: C.gold, until: '10.16s'}]} lines={HEADQ} />
      {us > 0 ? <div style={{position: 'absolute', left: g.col(9) - 4, top: g.line(4), width: g.cw + 8, height: g.lh, borderRadius: 999, border: `3px solid ${C.gold}`, opacity: us, boxSizing: 'border-box'}} /> : null}
      <LeanCard x={1060} y={240} w={520} s={28} at="7.12s" lines={['#eval primesUnder10.head?']} />
      <Info x={1600} y={240} w={220} s={30} at="9.12s" lines={['some 2']} />
      {S.on('13.68s') ? (
        <Cont x={1060} y={400} w={640} h={140} stencil="List.cons" stencilS={22} doorW={140} o={S.lin('13.68s', 12)} slotS={32}
          slots={[{mark: 'α', tag: 'y', tagC: C.gold}, {mark: 'List α', markC: C.violet, tag: ' ', tagC: C.dim, dim: l('16.72s', 12), flex: 1.3}]} />
      ) : null}
      {/* the port office */}
      <In at="20.40s" x={100} y={582} w={1720} from="fade"><div style={{...txt(30, 600, C.text)}}>The same request at every window: <i>the first entry of </i>{lean('[]')}</div></In>
      {names.map((n, i) => {
        const o = wo(i);
        if (o <= 0) return null;
        const x = WX[i];
        const shutter = i === 1 ? slam : i === 3 ? 1 : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: WY, width: WW, height: WH, opacity: o, borderRadius: 14, background: '#232833', border: '3px solid #5d6676', boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', ...txt(36, 700, C.blue, true)}}>
              {n.replace(/[?!]/, '')}
              <span style={{color: C.blue, borderBottom: (i === 0 && S.on('33.60s')) || (i === 1 && S.on('34.44s')) ? `4px solid ${C.gold}` : undefined}}>{n.match(/[?!]/)?.[0] ?? ''}</span>
            </div>
            <div style={{position: 'absolute', left: 30, top: 74, width: WW - 66, height: 140, borderRadius: 8, background: '#0d0f13', border: '2px solid #3a404d', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 140 * shutter, background: i === 1 ? `repeating-linear-gradient(0deg, ${rgba(C.red, 0.35)} 0 6px, ${rgba(C.red, 0.18)} 6px 14px)` : 'repeating-linear-gradient(0deg, #3a404d 0 6px, #2a2f3a 6px 14px)'}} />
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 222, height: 6, background: '#5d6676'}} />
          </div>
        );
      })}
      {/* what each window hands back */}
      {r0 > 0 ? <Cont x={WX[0] + 60} y={WY + 100 + (1 - r0) * 40} w={280} h={90} stencil="none" stencilS={24} doorW={100} door={1} o={r0} edge={C.gold} /> : null}
      <Svg>
        {burst > 0 && burst < 1 ? Array.from({length: 10}, (_, k) => {
          const a = (k / 10) * Math.PI * 2, cx = WX[1] + WW / 2, cy = WY + 150;
          return <line key={k} x1={cx + Math.cos(a) * 60 * burst} y1={cy + Math.sin(a) * 50 * burst} x2={cx + Math.cos(a) * 130 * burst} y2={cy + Math.sin(a) * 100 * burst} stroke={C.red} strokeWidth={5} opacity={1 - burst} />;
        }) : null}
      </Svg>
      {S.on('24.64s', 6) ? <div style={{position: 'absolute', left: WX[1], top: WY + 236, width: WW, textAlign: 'center', ...txt(28, 700, C.red), opacity: S.lin('24.64s', 8, 6)}}>crash</div> : null}
      {r2 > 0 ? <div style={{position: 'absolute', left: WX[2] + 80, top: WY + 110 + (1 - r2) * 40, width: 240, opacity: r2, textAlign: 'center', ...txt(30, 700, C.green), padding: '14px 0', borderRadius: 10, border: `3px solid ${C.green}`, background: rgba(C.green, 0.14)}}>the default</div> : null}
      {r3 > 0 ? <div style={{position: 'absolute', left: WX[3] + 22, top: WY + 236, width: WW - 44, opacity: r3, textAlign: 'center', ...txt(24, 700, C.teal), whiteSpace: 'normal', lineHeight: 1.1}}>proof that the list isn't empty</div> : null}
      {r3 > 0 ? <div style={{position: 'absolute', left: WX[3] + WW / 2 - 70, top: WY + 136, width: 140, height: 16, borderRadius: 8, background: '#0d0f13', border: `3px solid ${C.teal}`, opacity: r3}} /> : null}
      <Illus x={1660} y={WY - 46} at="20.40s" />
      <Cap at="36.48s" y={962} s={32} c={C.text}>just part of the name</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-4
export const F22: React.FC = () => {
  const {S, e, l} = useP();
  const ff = e('23.40s', 12), f5 = e('24.72s', 12);
  // the twin-lift
  const GY = 950, CX = 1440;
  const crane = e('26.24s', 14);
  const down = e('28.84s', 18);
  const pair = e('30.00s', 14);
  const up = e('31.60s', 22);
  const drop = lerp(lerp(60, 170, down), 60, up);
  const boxY = GY - 80 - up * 110;
  const bx = (dx: number) => CX + dx;
  return (
    <>
      <H color={C.gold} at="0.00s">Pairs: Prod</H>
      <LeanCard x={100} y={240} w={880} s={28} at="2.00s" lines={['structure Prod (α : Type) (β : Type) : Type where', '  fst : α', '  snd : β']} />
      {S.on('7.36s') ? (
        <Cont x={1060} y={260} w={760} h={170} stencil="Prod.mk" stencilS={26} doorW={170} o={S.lin('7.36s', 12)} slotS={40}
          slots={[{label: 'fst', mark: S.on('11.80s') ? 'α' : undefined, cargo: ff > 0 ? '"five"' : undefined, o: ff > 0 ? ff : l('11.80s', 8)}, {label: 'snd', mark: S.on('12.52s') ? 'β' : undefined, cargo: f5 > 0 ? '5' : undefined, o: f5 > 0 ? f5 : l('12.52s', 8), dim: S.on('8.16s') ? 0 : 1}]} />
      ) : null}
      <In at="17.36s" x={1060} y={470} w={760} from="up"><div style={{textAlign: 'center', ...txt(64, 700, C.teal, true)}}>α × β</div></In>
      <LeanCard x={100} y={420} w={940} s={26} at="22.12s" lines={['def fives : String × Int := { fst := "five", snd := 5 }', 'def fives : String × Int := ("five", 5)']} />
      <LeanCard x={100} y={560} w={940} s={26} at="27.20s" lines={['def sevens : String × Int × Nat := ("VII", 7, 4 + 3)', 'def sevens : String × (Int × Nat) := ("VII", (7, 4 + 3))']} />
      {crane > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: crane}}>
          <Svg>
            <Quay x1={1080} x2={1820} y={GY} />
            <Crane x={CX} y={GY} w={560} h={300} drop={drop} spreaderW={lerp(380, 430, pair)} />
          </Svg>
          {/* the three boxes, then two units */}
          <div style={{position: 'absolute', left: bx(-220), top: boxY, width: 130, height: 74, borderRadius: 8, border: '3px solid #5d6676', background: '#2b313d', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.gold, true)}}>"VII"</div>
          <div style={{position: 'absolute', left: bx(-70), top: boxY, width: 80, height: 74, borderRadius: 8, border: '3px solid #5d6676', background: '#2b313d', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.gold, true)}}>7</div>
          <div style={{position: 'absolute', left: bx(20), top: boxY, width: 130, height: 74, borderRadius: 8, border: '3px solid #5d6676', background: '#2b313d', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.gold, true)}}>4 + 3</div>
          {pair > 0 ? <div style={{position: 'absolute', left: bx(-84), top: boxY - 12, width: 246, height: 98, borderRadius: 12, border: `4px solid ${C.violet}`, opacity: pair, boxSizing: 'border-box'}} /> : null}
          <Illus x={1080} y={GY + 14} />
        </div>
      ) : null}
      <In at="31.60s" x={1080} y={572} w={740} from="up"><div style={{textAlign: 'center', ...txt(38, 700, C.text, true)}}>{paintLean('("VII", (7, 4 + 3))', 'p')}</div></In>
      <In at="34.80s" x={100} y={720} w={880} from="left">
        <div style={{borderRadius: 14, padding: '14px 24px', border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.1), ...txt(32, 700, C.text)}}>your own idea? a structure, with good field names</div>
      </In>
      <In at="38.56s" x={100} y={830} w={880} from="left">
        <div style={{borderRadius: 14, padding: '14px 24px', border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.1), ...txt(32, 700, C.text)}}>generic code, tiny jobs? a pair</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S5-5
const PETS: [string, 'l' | 'r', string][] = [['Spot', 'l', '34.80s'], ['Tiger', 'r', '37.28s'], ['Fifi', 'l', '35.12s'], ['Rex', 'l', '35.76s'], ['Floof', 'r', '37.92s']];
export const F23: React.FC = () => {
  const {S, e, l} = useP();
  const grow = e('4.24s', 22);
  const BX = lerp(1460, 1060, grow), BY = lerp(270, 330, grow), BW = lerp(360, 760, grow), BH = lerp(130, 200, grow);
  const DW = lerp(70, 140, grow);
  const leftOpen = (S.on('6.56s') ? S.ease('6.56s', 12) : 0) * (1 - (S.on('8.88s') ? S.ease('8.88s', 12) : 0));
  const rightOpen = S.on('8.88s') ? S.ease('8.88s', 12, 6) : 0;
  const leftEver = S.on('6.56s'), rightEver = S.on('8.88s');
  const side = e('33.36s', 22);
  const QY = 860;
  const order = [0, 1, 2, 3, 4];
  const leftSlots = [220, 450, 680], rightSlots = [1240, 1470];
  const doorLeaf = (open: number, left: boolean) => (
    <div style={{position: 'absolute', top: 0, [left ? 'left' : 'right']: 0, width: DW, height: BH, borderRight: left ? '3px solid #5d6676' : undefined, borderLeft: left ? undefined : '3px solid #5d6676', boxSizing: 'border-box', background: open > 0 ? '#0d0f13' : undefined}}>
      <div style={{position: 'absolute', inset: 4, transformOrigin: left ? 'left center' : 'right center', transform: `scaleX(${lerp(1, 0.1, open)})`, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 14px), #343b48', border: '2px solid #5d6676', borderRadius: 4}} />
    </div>
  );
  return (
    <>
      <H color={C.gold} at="0.00s">Choices: Sum</H>
      {S.on('1.36s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('1.36s', 10) * (1 - l('4.24s', 10))}}>
          <Cont x={1060} y={270} w={340} h={130} stencil="Prod.mk" stencilS={20} doorW={90} slotS={30} slots={[{cargo: 'a'}, {cargo: 'b'}]} />
          <div style={{position: 'absolute', left: 1060, top: 414, width: 340, textAlign: 'center', ...txt(30, 600, C.text), fontStyle: 'italic'}}>this and that</div>
        </div>
      ) : null}
      {S.on('2.24s') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, opacity: S.lin('2.24s', 10), borderRadius: 10, border: '3px solid #5d6676', background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0 3px, transparent 3px 16px), linear-gradient(180deg, #2b313d, #222731)', boxSizing: 'border-box', overflow: 'hidden'}}>
          {doorLeaf(leftOpen, true)}{doorLeaf(rightOpen, false)}
          {leftOpen > 0.3 ? <div style={{position: 'absolute', left: DW + 20, top: BH / 2 - 30, opacity: leftOpen, ...txt(52, 700, C.teal, true)}}>α</div> : null}
          {rightOpen > 0.3 ? <div style={{position: 'absolute', right: DW + 20, top: BH / 2 - 30, opacity: rightOpen, ...txt(52, 700, C.teal, true)}}>β</div> : null}
        </div>
      ) : null}
      <Cap at="3.20s" out="4.24s" x={1460} y={414} w={360} s={30}>this or that</Cap>
      {leftEver ? <div style={{position: 'absolute', left: BX - 10, top: BY + BH + 14, opacity: S.lin('6.56s', 10), ...txt(32, 700, C.violet, true)}}>inl{S.on('27.04s') ? <span style={{fontFamily: FONT, color: C.gold, marginLeft: 14, opacity: S.lin('27.04s', 10)}}>dogs</span> : null}</div> : null}
      {rightEver ? <div style={{position: 'absolute', left: BX + BW - 200, width: 210, textAlign: 'right', top: BY + BH + 14, opacity: S.lin('8.88s', 10), ...txt(32, 700, C.violet, true)}}>{S.on('28.40s') ? <span style={{fontFamily: FONT, color: C.gold, marginRight: 14, opacity: S.lin('28.40s', 10)}}>cats</span> : null}inr</div> : null}
      <In at="15.20s" x={1060} y={236} w={760} from="fade"><div style={{textAlign: 'center', ...txt(48, 700, C.teal, true)}}>α ⊕ β</div></In>
      <Illus x={1700} y={BY + BH + 64} at="2.24s" />
      <LeanCard x={100} y={240} w={900} s={28} at="4.24s" lines={[
        'inductive Sum (α : Type) (β : Type) : Type where', '  | inl : α → Sum α β', '  | inr : β → Sum α β',
        {t: '', at: '23.28s'}, {t: 'def PetName : Type := String ⊕ String', at: '23.28s'},
        {t: '', at: '30.88s'}, {t: 'def animals : List PetName :=', at: '30.88s'},
        {t: '  [Sum.inl "Spot", Sum.inr "Tiger", Sum.inl "Fifi",', at: '30.88s'}, {t: '   Sum.inl "Rex", Sum.inr "Floof"]', at: '30.88s'},
      ]} />
      {/* name tags on the quay */}
      {S.on('32.08s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('32.08s', 12)}}>
          <Svg>
            <Quay x1={100} x2={1820} y={QY + 70} />
            <line x1={960} y1={QY - 30} x2={960} y2={QY + 90} stroke={rgba(C.text, 0.4 * side)} strokeWidth={3} strokeDasharray="8 8" />
          </Svg>
          <div style={{position: 'absolute', left: 116, top: QY + 10, ...txt(28, 700, C.violet, true), opacity: side}}>inl</div>
          <div style={{position: 'absolute', left: 1720, top: QY + 10, ...txt(28, 700, C.violet, true), opacity: side}}>inr</div>
          {PETS.map(([n, sd, k], i) => {
            const li = PETS.slice(0, i).filter(p => p[1] === sd).length;
            const x0 = 200 + i * 330, x1 = sd === 'l' ? leftSlots[li] : rightSlots[li];
            const lit = S.on(k);
            return (
              <div key={i} style={{position: 'absolute', left: lerp(x0, x1, side), top: QY, width: 190, textAlign: 'center', ...txt(32, 700, lit ? C.bg : C.gold), padding: '8px 0', borderRadius: 10, border: `3px solid ${C.gold}`, background: lit ? C.gold : rgba(C.gold, 0.12)}}>{n}</div>
            );
          })}
          <Illus x={100} y={QY + 90} />
        </div>
      ) : null}
      <Cap at="41.12s" x={1060} y={760} w={760} left s={28} c={C.dim}>a custom type with <span style={{fontFamily: MONO, fontStyle: 'normal', color: C.violet}}>dog</span> and <span style={{fontFamily: MONO, fontStyle: 'normal', color: C.violet}}>cat</span> would read better</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-6
const DOGS = ['def howManyDogs (pets : List PetName) : Nat :=', '  match pets with', '  | [] => 0', '  | Sum.inl _ :: morePets => howManyDogs morePets + 1', '  | Sum.inr _ :: morePets => howManyDogs morePets'];
const GATE: [string, 'l' | 'r', string, string, string][] = [
  ['Spot', 'l', '18.72s', '19.52s', '1'], ['Tiger', 'r', '20.32s', '21.12s', 'skip'], ['Fifi', 'l', '21.92s', '22.72s', '2'],
  ['Rex', 'l', '23.60s', '24.40s', '3'], ['Floof', 'r', '25.20s', '26.00s', 'skip'],
];
export const F24: React.FC = () => {
  const {S, e, l} = useP();
  const g = cg(100, 240, 27);
  const hl: {at: K; a: number; b: number; c?: string; until?: K}[] = [
    {at: '3.04s', a: 3, b: 3, until: '6.76s'}, {at: '6.76s', a: 4, b: 4, until: '11.20s'}, {at: '11.20s', a: 5, b: 5, until: '14.72s'},
    ...GATE.map(([, sd, k], i) => ({at: k, a: sd === 'l' ? 4 : 5, b: sd === 'l' ? 4 : 5, c: sd === 'l' ? C.green : C.slate, until: i < 4 ? GATE[i + 1][2] : '26.88s'})),
  ];
  const us = e('14.72s', 10);
  const usCol = [DOGS[3].indexOf('_'), DOGS[4].indexOf('_')];
  // the gate
  const gate = e('s1', 14);
  const QY = 250, GY = 420, LL = 1290, RL = 1650;
  const lanes: Record<string, number> = {l: 0, r: 0};
  const lift = e('30.00s', 18);
  const br = e('32.96s', 12), add = e('34.24s', 10);
  const EX = 120, EY = 770, ES = 52, ecw = ES * 0.6;
  return (
    <>
      <H color={C.gold} at="0.00s">Counting the dogs</H>
      <LeanCard x={100} y={240} w={940} s={27} at="0.16s" hl={hl} lines={DOGS} />
      {us > 0 ? usCol.map((c, i) => <div key={i} style={{position: 'absolute', left: g.col(c) - 4, top: g.line(4 + i), width: g.cw + 8, height: g.lh, borderRadius: 999, border: `3px solid ${C.gold}`, opacity: us * (1 - l('s1', 10)), boxSizing: 'border-box'}} />) : null}
      {gate > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: gate}}>
          <Svg>
            <line x1={1120} y1={GY} x2={1210} y2={GY} stroke="#cfd3dc" strokeWidth={10} strokeLinecap="round" />
            <line x1={1370} y1={GY} x2={1570} y2={GY} stroke="#cfd3dc" strokeWidth={10} strokeLinecap="round" />
            <line x1={1730} y1={GY} x2={1820} y2={GY} stroke="#cfd3dc" strokeWidth={10} strokeLinecap="round" />
            <line x1={1470} y1={GY + 10} x2={1470} y2={900} stroke={rgba('#cfd3dc', 0.4)} strokeWidth={4} strokeDasharray="12 10" />
          </Svg>
          <div style={{position: 'absolute', left: LL - 150, top: 910, width: 300, textAlign: 'center', ...txt(28, 700, C.green, true)}}>inl · + 1</div>
          <div style={{position: 'absolute', left: RL - 150, top: 910, width: 300, textAlign: 'center', ...txt(28, 700, C.slate, true)}}>inr</div>
          <Illus x={1660} y={GY - 60} />
        </div>
      ) : null}
      {gate > 0 ? GATE.map(([n, sd, k, ck, mark], i) => {
        const idx = lanes[sd]++;
        const p = S.on(k) ? S.ease(k, 18) : 0;
        const x0 = 1120 + i * 140, y0 = QY;
        const x1 = (sd === 'l' ? LL : RL) - 70, y1 = GY + 60 + idx * 110;
        const x = lerp(x0, x1, p), y = lerp(y0, y1, p);
        const lit = p > 0 && p < 1;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x, top: y, width: 130, textAlign: 'center', opacity: gate, ...txt(28, 700, lit ? C.bg : C.gold), padding: '6px 0', borderRadius: 10, border: `3px solid ${C.gold}`, background: lit ? C.gold : rgba(C.gold, 0.12)}}>{n}</div>
            {S.on(ck) ? <div style={{position: 'absolute', left: x1 + 150, top: y1 + 2, opacity: S.lin(ck, 8), ...txt(sd === 'l' ? 40 : 28, 800, sd === 'l' ? C.green : C.slate, sd === 'l'), fontStyle: sd === 'l' ? 'normal' : 'italic'}}>{mark}</div> : null}
          </React.Fragment>
        );
      }) : null}
      <LeanCard x={100} y={500} w={620} s={28} at="26.88s" lines={['#eval howManyDogs animals']} />
      <Info x={760} y={492} w={200} s={32} at="26.88s" d={8} lines={['3']} />
      {lift > 0 ? (
        <div style={{position: 'absolute', left: EX, top: EY + (1 - lift) * 40, opacity: lift, ...txt(ES, 600, C.text, true), whiteSpace: 'pre'}}>
          <span style={{color: C.slate, opacity: br}}>(</span><span style={{color: C.text}}>howManyDogs morePets</span><span style={{color: C.slate, opacity: br}}>)</span><span style={{color: add > 0 ? C.gold : C.text, textShadow: add > 0 ? `0 0 ${16 * add}px ${C.gold}` : undefined}}> + 1</span>
        </div>
      ) : null}
      <Cap at="36.16s" x={EX} y={EY + 90} w={900} left s={36} italic={false}>{lean('(howManyDogs morePets) + 1')}</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-7
const ARITH = ['inductive ArithExpr (ann : Type) : Type where', '  | int : ann → Int → ArithExpr ann', '  | plus : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann', '  | minus : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann', '  | times : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann'];
const Tree: React.FC<{x: number; y: number; tag: string; tagS?: number; placard: string; o?: number}> = ({x, y, tag, tagS = 22, placard, o = 1}) => {
  const nodes = [{t: 'plus', x: x, y: y}, {t: 'int', x: x - 80, y: y + 150}, {t: 'int', x: x + 80, y: y + 150}];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Svg>
        <line x1={x} y1={y + 22} x2={x - 80} y2={y + 128} stroke={C.violet} strokeWidth={3} />
        <line x1={x} y1={y + 22} x2={x + 80} y2={y + 128} stroke={C.violet} strokeWidth={3} />
        {nodes.map((n, i) => i === 0 ? <line key={i} x1={n.x + 46} y1={n.y} x2={n.x + 60} y2={n.y} stroke={rgba(C.teal, 0.7)} strokeWidth={2} /> : <line key={i} x1={n.x} y1={n.y + 24} x2={n.x} y2={n.y + 38} stroke={rgba(C.teal, 0.7)} strokeWidth={2} />)}
      </Svg>
      {nodes.map((n, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: n.x - 46, top: n.y - 22, width: 92, height: 46, borderRadius: 999, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.16), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text, true)}}>{n.t}</div>
          <div style={{position: 'absolute', left: i === 0 ? n.x + 60 : n.x - 70, top: i === 0 ? n.y - 16 : n.y + 38, width: i === 0 ? undefined : 140, textAlign: 'center'}}><span style={{...txt(tagS, 700, C.teal, true), padding: '0 6px', borderRadius: 5, border: `2px solid ${C.teal}`, background: '#10261f'}}>{tag}</span></div>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: x - 160, top: y + 230, width: 320, textAlign: 'center'}}><Plac s={24}>{placard}</Plac></div>
    </div>
  );
};
export const F25: React.FC = () => {
  const {S, e, l} = useP();
  const unitO = e('3.84s', 12);
  const paren = S.on('10.08s');
  const tree1 = e('19.60s', 14), tree2 = e('25.12s', 14);
  const pos = S.on('21.84s');
  const unitTag = S.on('28.48s');
  const fadeAll = l('36.08s', 10);
  // iris: closes 37.92–40.40 onto the Empty outline, down to black
  const EXc = 960, EYc = 560;
  const irisP = S.on('37.92s') ? clamp01((S.f - S.at('37.92s')) / (S.at('40.40s') - S.at('37.92s'))) : 0;
  const R = Math.max(0, 1300 * Math.pow(1 - irisP, 1.6));
  const irisOn = S.on('37.92s') && !S.on('40.40s');
  const black = S.on('40.40s');
  const path = e('42.24s', 30);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - fadeAll}}>
        <H color={C.gold} at="0.00s">Unit, and Empty</H>
        <LeanCard x={100} y={240} w={520} s={30} at="2.48s" lines={['inductive Unit : Type where', '  | unit : Unit']} />
        {unitO > 0 ? <Cont x={700} y={250} w={330} h={120} doorW={200} o={unitO} stencil={paren ? '()' : 'Unit.unit'} stencilS={paren ? 40 : 26} placard={paren ? ': Unit' : undefined} placardO={l('10.08s', 10)} /> : null}
        <LeanCard x={100} y={420} w={1000} s={24} at="16.96s" lines={ARITH} />
        {tree1 > 0 ? <Tree x={1270} y={450} tag={pos ? 'SourcePos' : 'ann'} placard={pos ? 'ArithExpr SourcePos' : 'ArithExpr ann'} o={tree1} /> : null}
        {tree2 > 0 ? <Tree x={1640} y={450} tag={unitTag ? '()' : 'ann'} tagS={unitTag ? 22 : 22} placard={unitTag ? 'ArithExpr Unit' : 'ArithExpr ann'} o={tree2} /> : null}
        {tree1 > 0 ? <Illus x={1190} y={380} /> : null}
        <In at="30.72s" x={100} y={700} from="up"><div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 28px', borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}><span style={txt(40, 700, C.slate, true)}>void</span><span style={txt(28, 600, C.slate)}>C</span></div></In>
        <In at="33.44s" x={420} y={700} from="left"><div style={{padding: '16px 28px', borderRadius: 14, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.1)}}><span style={txt(40, 700, C.teal, true)}>Unit</span></div></In>
        <Cap at="33.44s" x={100} y={820} w={900} left s={32} c={C.text}>a return with nothing interesting</Cap>
      </div>
      {/* Empty: a dashed outline, no stencil, no compartment, no doors */}
      {S.on('36.08s') ? (
        <div style={{position: 'absolute', left: EXc - 260, top: EYc - 100, width: 520, height: 200, opacity: S.lin('36.08s', 12), borderRadius: 12, border: `4px dashed ${C.slate}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: -64, textAlign: 'center', ...txt(44, 700, C.teal, true)}}>Empty</div>
        </div>
      ) : null}
      {irisOn ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={R > 0.5 ? [irisWipe({center: [EXc / 1920, EYc / 1080], points: 48, outerRadius: Math.min(2000, R), feather: 30})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#000'}} />
        </Fx>
      ) : null}
      {black ? <div style={{position: 'absolute', inset: 0, background: '#000'}} /> : null}
      <Cap at="39.84s" y={520} s={52} c={C.text}>no values</Cap>
      {path > 0 ? (
        <Svg>
          <path d={`M200,880 C520,880 600,700 ${lerp(200, 860, path)},${lerp(880, 640, path)}`} fill="none" stroke={rgba(C.blue, 0.55)} strokeWidth={4} strokeDasharray="10 10" />
        </Svg>
      ) : null}
      <Cap at="42.24s" d={10} x={140} y={900} w={700} left s={32} c={C.dim}>never reached</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-8
export const F26: React.FC = () => {
  const {S, e, l} = useP();
  const PX = 290, PY = 470, G = 170; // the bay plan: one column (()), two rows (true, false)
  const fxOn = S.on('9.04s') && !S.on('14.00s');
  const lw = S.on('9.04s') ? Math.max(0.01, Math.min(4, 4 * S.lin('9.04s', 20))) : 0.01;
  const plan = e('9.04s', 12);
  const cell = (k: string) => e(k, 12);
  const QX = 1060, QY = 470, QW = 250;
  const sums: [string, string][] = [['Sum.inl true', '22.48s'], ['Sum.inl false', '23.60s'], ['Sum.inr ()', '25.12s']];
  return (
    <>
      <H color={C.gold} at="0.00s">Why "sum" and "product"?</H>
      <In at="4.24s" x={100} y={240} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 22}}>{pill('Bool: 2 values', C.teal, 30, false)}
        <span style={{...txt(34, 700, C.gold, true), opacity: S.on('5.68s') ? S.lin('5.68s', 8) : 0}}>true</span><span style={{...txt(34, 700, C.gold, true), opacity: S.on('6.32s') ? S.lin('6.32s', 8) : 0}}>false</span></div></In>
      <In at="7.28s" x={820} y={240} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 22}}>{pill('Unit: 1 value', C.teal, 30, false)}<span style={txt(34, 700, C.gold, true)}>()</span></div></In>
      {/* the bay plan for Bool × Unit */}
      {plan > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: plan}}>
          <div style={{position: 'absolute', left: 100, top: 340, ...txt(44, 700, C.teal, true)}}>Bool × Unit</div>
          <div style={{position: 'absolute', left: PX, top: PY - 50, width: G, textAlign: 'center', ...txt(30, 700, C.gold, true)}}>()</div>
          {['true', 'false'].map((t, i) => <div key={t} style={{position: 'absolute', left: 100, top: PY + i * G + G / 2 - 20, width: 170, textAlign: 'right', ...txt(30, 700, C.gold, true)}}>{t}</div>)}
          <Fx x={PX - 4} y={PY - 4} w={G + 8} h={2 * G + 8} effects={fxOn ? [gridlines({gridSize: G, lineWidth: lw, lineColor: '#9aa3b5', offsetX: G / 2, offsetY: 0, maskToSourceAlpha: true})] : []}>
            <div style={{position: 'absolute', inset: 0, background: '#1a1e26'}} />
          </Fx>
          {S.on('14.00s') ? (
            <Svg>
              {[0, 1, 2].map(r => <line key={'r' + r} x1={PX} y1={PY + r * G} x2={PX + G} y2={PY + r * G} stroke="#9aa3b5" strokeWidth={4} />)}
              {[0, 1].map(c => <line key={'c' + c} x1={PX + c * G} y1={PY} x2={PX + c * G} y2={PY + 2 * G} stroke="#9aa3b5" strokeWidth={4} />)}
            </Svg>
          ) : null}
          {[['(true, ())', '12.08s'], ['(false, ())', '13.44s']].map(([t, k], i) => {
            const o = cell(k);
            return o > 0 ? <div key={i} style={{position: 'absolute', left: PX + 6, top: PY + i * G + 6, width: G - 12, height: G - 12, borderRadius: 6, background: rgba(C.gold, 0.18 * o), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, ...txt(24, 700, C.gold, true)}}>{t}</div> : null;
          })}
          <Illus x={PX + G + 30} y={PY + 10} />
        </div>
      ) : null}
      <In at="16.08s" x={PX + G + 40} y={PY + G + 40} from="left"><div style={txt(44, 700, C.text, true)}>2 × 1 = 2</div></In>
      {/* the quay row for Bool ⊕ Unit */}
      {S.on('17.76s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('17.76s', 12)}}>
          <div style={{position: 'absolute', left: QX, top: 340, ...txt(44, 700, C.teal, true)}}>Bool ⊕ Unit</div>
          {[0, 1, 2].map(i => (
            <div key={i} style={{position: 'absolute', left: QX + i * (QW + 10) + (i === 2 ? 30 : 0), top: QY, width: QW, height: 120, borderRadius: 8, border: '3px solid #9aa3b5', background: '#1a1e26', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <span style={{...txt(26, 700, C.gold, true), opacity: S.on(sums[i][1]) ? S.lin(sums[i][1], 10) : 0}}>{sums[i][0]}</span>
            </div>
          ))}
          <div style={{position: 'absolute', left: QX + 2 * (QW + 10) + 7, top: QY - 30, width: 6, height: 180, background: C.text, borderRadius: 3}} />
          <div style={{position: 'absolute', left: QX, top: QY + 136, width: 2 * QW + 10, textAlign: 'center', ...txt(26, 600, C.dim)}}>left: a Bool</div>
          <div style={{position: 'absolute', left: QX + 2 * (QW + 10) + 30, top: QY + 136, width: QW, textAlign: 'center', ...txt(26, 600, C.dim)}}>right: a Unit</div>
        </div>
      ) : null}
      <In at="27.92s" x={QX} y={PY + G + 40} from="left"><div style={txt(44, 700, C.text, true)}>2 + 1 = 3</div></In>
      <In at="30.96s" x={100} y={826} from="fade"><span style={{...txt(26, 600, C.slate), padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.slate}`}}>(finite types)</span></In>
      <In at="33.04s" x={100} y={880} w={1720} from="up">
        <div style={{boxSizing: 'border-box', borderRadius: 16, padding: '14px 28px', background: rgba(C.green, 0.12), border: `2.5px solid ${rgba(C.green, 0.85)}`, ...txt(34, 700, C.text), display: 'flex', gap: 46, justifyContent: 'center'}}>
          <span>α has n values, β has k</span>
          <span style={{opacity: S.on('36.08s') ? S.lin('36.08s', 10) : 0}}><span style={{fontFamily: MONO, color: C.teal}}>α × β</span> has n × k</span>
          <span style={{opacity: S.on('38.80s') ? S.lin('38.80s', 10) : 0}}><span style={{fontFamily: MONO, color: C.teal}}>α ⊕ β</span> has n + k</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S5-9 (pause beat)
export const F27: React.FC = () => {
  const {S, e, l} = useP();
  const B = 'Bool';
  const pairs = ['(true, true)', '(true, false)', '(false, true)', '(false, false)'];
  const pairAt = (i: number) => lerp(S.at('14.33s'), S.at('15.81s'), i / 3);
  const PX = 260, PY = 610, CW = 270, CH = 92;
  const EQ = PY + 2 * CH + 20;
  const SX = 960, SW = 205;
  const sumT = ['Sum.inl true', 'Sum.inl false', 'Sum.inr true', 'Sum.inr false'];
  const same = e('23.57s', 16);
  return (
    <>
      <H color={C.gold} at="0.00s">Your turn: count them</H>
      <In at="0.36s" x={100} y={250} w={1500} h={300} from="up">
        <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 20, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.07)}} />
      </In>
      {S.on('2.16s') ? [0, 1].map(i => (
        <div key={i} style={{position: 'absolute', left: i === 0 ? 200 : 940, top: 290, opacity: S.lin('2.16s', 12, i * 4), ...txt(72, 700, C.teal, true)}}>
          <span style={{borderBottom: S.on('4.48s') ? `5px solid ${rgba(C.teal, S.lin('4.48s', 8))}` : undefined}}>{B}</span> {i === 0 ? '×' : '⊕'} <span style={{borderBottom: S.on('4.48s', 4) ? `5px solid ${rgba(C.teal, S.lin('4.48s', 8, 4))}` : undefined}}>{B}</span>
        </div>
      )) : null}
      <In at="5.60s" x={200} y={430} w={1300} from="up"><div style={txt(44, 700, C.text)}>How many values does each have?</div></In>
      <Ring x={1760} y={190} />
      {/* the bay plan for Bool × Bool */}
      {S.on('11.89s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('11.89s', 12)}}>
          {['true', 'false'].map((t, c) => <div key={'c' + t} style={{position: 'absolute', left: PX + c * CW, top: PY - 44, width: CW, textAlign: 'center', ...txt(26, 700, C.gold, true)}}>{t}</div>)}
          {['true', 'false'].map((t, r) => <div key={'r' + t} style={{position: 'absolute', left: 100, top: PY + r * CH + CH / 2 - 17, width: 140, textAlign: 'right', ...txt(26, 700, C.gold, true)}}>{t}</div>)}
          {pairs.map((p, i) => {
            const r = Math.floor(i / 2), c = i % 2, k = pairAt(i);
            const o = S.f >= k ? S.lin(Math.round(k), 8) : 0;
            return <div key={i} style={{position: 'absolute', left: PX + c * CW, top: PY + r * CH, width: CW, height: CH, border: '3px solid #9aa3b5', boxSizing: 'border-box', background: rgba(C.gold, 0.12 * o), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.gold, true)}}><span style={{opacity: o}}>{p}</span></div>;
          })}
        </div>
      ) : null}
      <In at="16.85s" x={PX} y={EQ} w={2 * CW} from="up"><div style={{textAlign: 'center', ...txt(44, 700, C.text, true)}}>2 × 2 = 4</div></In>
      {/* the row split in two for Bool ⊕ Bool */}
      {S.on('18.85s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('18.85s', 12)}}>
          {sumT.map((t, i) => {
            const k = i < 2 ? '19.81s' : '20.53s';
            const o = S.on(k) ? S.lin(k, 8, (i % 2) * 4) : 0;
            return <div key={i} style={{position: 'absolute', left: SX + i * (SW + 6) + (i >= 2 ? 30 : 0), top: PY, width: SW, height: CH + 20, border: '3px solid #9aa3b5', borderRadius: 8, boxSizing: 'border-box', background: rgba(C.gold, 0.12 * o), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(25, 700, C.gold, true)}}><span style={{opacity: o}}>{t}</span></div>;
          })}
          <div style={{position: 'absolute', left: SX + 2 * (SW + 6) + 9, top: PY - 30, width: 6, height: CH + 80, background: C.text, borderRadius: 3}} />
        </div>
      ) : null}
      <In at="21.93s" x={SX} y={EQ} w={4 * SW + 48} from="up"><div style={{textAlign: 'center', ...txt(44, 700, C.text, true)}}>2 + 2 = 4</div></In>
      {same > 0 ? (
        <>
          <Svg>
            <path d={`M${PX + CW + 90},${EQ + 66} Q960,${EQ + 130} ${SX + 2 * SW + 24 - 70},${EQ + 66}`} fill="none" stroke={C.green} strokeWidth={4} pathLength={1} strokeDasharray={`${same} 1`} />
          </Svg>
          <Tick x={960 - 28} y={EQ + 70} s={56} o={same} />
          <div style={{position: 'absolute', left: 560, width: 800, textAlign: 'center', top: EQ + 140, opacity: same, ...txt(32, 700, C.green), fontStyle: 'italic'}}>same number, different reasons</div>
        </>
      ) : null}
      {S.on('11.89s') ? <Illus x={100} y={PY - 50} /> : null}
    </>
  );
};
