// Scenes for section 3: Methods (S3-1 … S3-8)
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {xyTranslate} from '@remotion/effects/translate';
import {C, FONT, H, rgba, Svg, Ring, Chip} from '../kit';
import {R} from '../palette';
import {RustCard, TerminalCard, rustGeom, termGeom, msgGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {useP, lerp, clamp01, Lab, Cap, Tick, Mark, MS, U, Rect, Row, Gap, Morph, Msg, codeSize, CardTag, col, geomIn, along, shiftG, Car, Bay, Rs, ADV, LH} from '../motifs';

// ---------------------------------------------------------------- S3-1 A method
const MAIN1 = `fn main() {
    let rect1 = Rectangle { width: 30, height: 50 };
    println!(
        "The area of the rectangle is {} square pixels.",
        rect1.area()
    );
}`;
export const F11: React.FC = () => {
  const {S, e} = useP();
  const X = 90, Y = 240, s = 30;
  const g = rustGeom(X, Y, s);
  const code = ' \n \n \n \n \n \n' + MAIN1;
  const ml = MAIN1.split('\n').length;
  const lineAt = [...Array(6).fill(undefined), ...Array.from({length: ml}, (_, k) => S.at('24.32s') + k * 3)];
  const implIn = e('7.44s', 14);
  const open = e('10.72s', 18);
  const ind = e('12.88s', 10), up = e('12.88s', 22, 8);
  const pm = e('17.28s', 22);
  const row0 = lerp(6, 1, up), colOff = lerp(0, 4, ind);
  const gf = shiftG(g, row0 - 6, colOff);
  return (
    <>
      <H at="0.24s" color={C.violet}>A method</H>
      <RustCard x={X} y={Y} s={s} at="0.24s" code={code} lineAt={lineAt} w={codeSize(MAIN1, s).w}>
        {S.on('7.44s') ? <>
          <Row s={s} i={0} o={implIn} dy={-14 * (1 - implIn)}>{paintRust('impl Rectangle {')}</Row>
          <Row s={s} i={lerp(1, 4, open)} o={implIn}>{paintRust('}')}</Row>
        </> : null}
        <Row s={s} i={row0} col={colOff}>{paintRust('fn area(')}<Morph a="rectangle: &Rectangle" b="&self" p={pm} s={s} />{paintRust(') -> u32 {')}</Row>
        <Row s={s} i={row0 + 1} col={colOff}>{'    '}<Morph a="rectangle" b="self" p={pm} s={s} />{paintRust('.width * ')}<Morph a="rectangle" b="self" p={pm} s={s} />{paintRust('.height')}</Row>
        <Row s={s} i={row0 + 2} col={colOff}>{paintRust('}')}</Row>
      </RustCard>
      <Mark g={gf} line={6} from={19} to={29} at="1.92s" out="17.28s" c={C.teal} />
      <Mark g={g} line={0} from={0} to={14} at="7.44s" c={C.violet} o={implIn} />
      <Mark g={g} line={1} from={12} to={17} at="22.72s" c={C.violet} />
      <Mark g={g} line={10} from={8} to={13} at="25.68s" c={C.gold} />
      <Mark g={g} line={10} from={13} to={14} at="26.56s" c={C.gold} pad={3} />
      <Mark g={g} line={10} from={14} to={20} at="28.00s" c={C.blue} />
      <Cap at="12.88s" x={1240} y={250} w={600} s={34} c={C.violet}>an impl block: everything in it belongs to Rectangle</Cap>
      <Cap at="17.28s" x={1240} y={400} w={600} s={34} c={C.text}>first parameter: the instance it's called on</Cap>
      <TerminalCard x={1240} y={600} s={28} at="31.92s" title="output (wrapped)" lines={['The area of the rectangle is', '1500 square pixels.']} />
    </>
  );
};

// ---------------------------------------------------------------- S3-2 What &self means
const RCard: React.FC<{x: number; y: number; at: string; c: string; code: string; word: string; sub: string; children?: React.ReactNode}> = ({x, y, at, c, code, word, sub, children}) => {
  const {S, e} = useP();
  if (!S.on(at)) return null;
  const o = e(at, 14);
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - o) * 30, width: 520, height: 430, opacity: o, borderRadius: 20, overflow: 'hidden', border: `3px solid ${rgba(c, 0.75)}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 28, top: 22, display: 'flex', alignItems: 'baseline', gap: 18}}>
        <span style={{fontFamily: MS, fontSize: 40, fontWeight: 700, color: c}}>{code}</span>
        <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text}}>{word}</span>
      </div>
      <div style={{position: 'absolute', left: 30, top: 84, fontFamily: FONT, fontSize: 26, fontWeight: 500, color: C.dim}}>{sub}</div>
      <svg width={520} height={430} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
    </div>
  );
};
export const F12: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const fs = 100, cw = fs * ADV;
  const u = e('2.80s', 22);
  const total = lerp(5, 11, u);
  const left = 960 - (total * cw) / 2;
  const TOP = 290;
  const big = e('0.00s', 14);
  const hdr = e('9.60s', 14);
  const HX = 960 - (16 * 48 * ADV) / 2, HY = 196;
  const thread = e('14.56s', 20);
  const sX = left + 7 * cw;
  // cards
  const CY = 560;
  const cx = [130, 700, 1270];
  const sight = e('20.08s', 22);
  const press = pulse('25.76s', 22);
  const drive = e('31.44s', 30);
  return (
    <>
      {S.on('9.60s') ? <div style={{position: 'absolute', left: HX, top: HY, fontFamily: MS, fontSize: 48, whiteSpace: 'pre', opacity: 0.55 * hdr, color: R.ident}}>{paintRust('impl Rectangle {')}</div> : null}
      <div style={{position: 'absolute', left, top: TOP, height: fs * LH, lineHeight: `${fs * LH}px`, fontFamily: MS, fontSize: fs, whiteSpace: 'pre', opacity: big, color: R.ident, fontWeight: 500}}>
        <span style={{display: 'inline-block', width: (1 - u) * cw, overflow: 'hidden', verticalAlign: 'top', opacity: 1 - u}}>{paintRust('&')}</span>
        {paintRust('self')}
        <span style={{display: 'inline-block', width: u * 7 * cw, overflow: 'hidden', verticalAlign: 'top'}}>{paintRust(': &Self')}</span>
      </div>
      {S.on('7.72s') ? <div style={{position: 'absolute', left: sX - 6, top: TOP + 14, width: cw + 12, height: fs * LH - 28, borderRadius: 12, border: `4px solid ${C.teal}`, background: rgba(C.teal, 0.12), opacity: e('7.72s', 10), boxSizing: 'border-box'}} /> : null}
      {thread > 0 ? <Svg>
        <path d={`M ${sX + cw / 2} ${TOP + 16} C ${sX + cw / 2} ${TOP - 30}, ${HX + 9.5 * 48 * ADV} ${HY + 110}, ${HX + 9.5 * 48 * ADV} ${HY + 66}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="400 400" strokeDashoffset={400 * (1 - thread)} />
        <rect x={HX + 5 * 48 * ADV - 6} y={HY + 6} width={9 * 48 * ADV + 12} height={60} rx={10} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={3} opacity={thread} />
      </Svg> : null}
      <Cap at="14.56s" x={0} w={1920} center y={460} s={36} c={C.teal}>Self: the type the impl block is for, here Rectangle</Cap>
      {/* the dual-control car: mirror, second brake, take-over */}
      <RCard x={cx[0]} y={CY} at="17.68s" c={C.blue} code="&self" word="reads" sub="the instructor's mirror: sees, touches nothing">
        <line x1={150} y1={150} x2={150} y2={196} stroke={C.slate} strokeWidth={5} />
        <rect x={60} y={196} width={180} height={78} rx={20} fill={rgba(C.blue, 0.12)} stroke={C.slate} strokeWidth={5} />
        <line x1={84} y1={216} x2={124} y2={254} stroke={rgba('#ffffff', 0.25)} strokeWidth={4} />
        <rect x={380} y={170} width={78} height={130} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={4} />
        {sight > 0 ? <polyline points="240,226 380,200 240,252" fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray="8 7" opacity={1} style={{clipPath: `inset(0 ${(1 - sight) * 100}% 0 0)`}} /> : null}
      </RCard>
      <RCard x={cx[1]} y={CY} at="22.76s" c={C.gold} code="&mut self" word="changes" sub="the second brake, on the instructor's side">
        <line x1={120} y1={380} x2={420} y2={380} stroke={rgba(C.slate, 0.6)} strokeWidth={4} />
        <g transform={`rotate(${press * 16} 230 170)`}>
          <line x1={230} y1={170} x2={260} y2={320} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
          <rect x={205} y={315} width={110} height={34} rx={8} fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={4} transform="rotate(-12 260 332)" />
        </g>
        <circle cx={230} cy={170} r={12} fill={C.slate} />
        {press > 0 ? <text x={340} y={300} fill={C.gold} fontFamily={FONT} fontSize={28} fontWeight={800} opacity={press}>press</text> : null}
      </RCard>
      <RCard x={cx[2]} y={CY} at="27.12s" c={C.red} code="self" word="consumes" sub="the instructor takes over the car">
        {S.on('34.88s') ? <g opacity={e('34.88s', 12)}><Car x={200} y={150} w={20} h={38} c={C.red} dash /></g> : null}
        <g transform={`translate(${drive * 420} 0)`} opacity={1 - clamp01((drive - 0.8) / 0.2)}><Car x={200} y={150} w={20} h={38} c={C.red} /></g>
        {S.on('29.72s') ? <text x={30} y={400} fill={C.dim} fontFamily={FONT} fontSize={28} fontWeight={700} opacity={e('29.72s', 12)}>rare</text> : null}
      </RCard>
      {S.on('17.68s') ? <Illus x={1600} y={CY - 44} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 Your turn: which receiver?
const E_ASSIGN = `error[E0594]: cannot assign to \`self.width\`, which is behind a \`&\` reference
  |         ^^^^^^^^^^^^^^^ \`self\` is a \`&\` reference, so it cannot be written to`;
export const F13: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const X = 100, Y = 250, s = 34;
  const g = rustGeom(X, Y, s);
  const code = `impl Rectangle {\n \n        self.width *= 2;\n    }\n}`;
  const SB = S.at('s2', -16);
  // what sits in the slot, and since when
  const steps: [number, string][] = [[0, '???'], [S.at('15.73s', 16), '&mut self'], [S.at('21.41s'), '&self'], [S.at('28.74s'), 'self'], [SB, '&mut self']];
  let k = 0;
  steps.forEach((st, i) => { if (S.f >= st[0]) k = i; });
  const prev = steps[Math.max(0, k - 1)][1], cur = steps[k][1];
  const tp = k === 0 ? 1 : clamp01((S.f - steps[k][0]) / 8);
  const slotW = lerp(prev.length, cur.length, tp);
  const slotC = cur === '&mut self' ? C.green : cur === '&self' ? (S.on('23.93s') ? C.red : C.slate) : cur === 'self' ? C.orange : C.gold;
  // chips under the card
  const chips: [string, string, number][] = [['&self', '7.20s', 100], ['&mut self', '8.72s', 300], ['self', '11.04s', 600]];
  const CHY = 590;
  // the first drop: &mut self, round the card and down into the slot
  const fl = S.on('15.73s') ? clamp01((S.f - S.at('15.73s')) / 16) : 0;
  const flying = fl > 0 && fl < 1;
  const right = X + 760;
  const [fx, fy] = along([[300, CHY], [right, CHY], [right, g.lineTop(0) + 4], [g.colX(20), g.lineTop(0) + 4], [g.colX(20), g.lineTop(1) + 4]], fl);
  // the rectangle under each receiver
  const RX = 1340, RY = 440;
  let w = 30, strain = 0;
  if (S.on('18.17s') && !S.on('21.41s')) w = lerp(30, 60, e('18.17s', 20));
  if (S.on('21.41s') && !S.on('28.74s')) { w = lerp(60, 30, e('21.41s', 8)); strain = pulse('21.41s', 30, 10); w += 9 * strain; }
  if (S.on('28.74s')) w = lerp(30, 60, e('28.74s', 18));
  const gone = e('31.65s', 26);
  const qPulse = pulse('6.24s', 18);
  return (
    <>
      <H at="0.24s" color={C.gold}>Your turn: which receiver?</H>
      <RustCard x={X} y={Y} s={s} at="0.24s" code={code} border={C.gold} w={740} hl={[{line: 2, at: '2.08s', from: 8, to: 24}]}>
        <Row s={s} i={1}>{paintRust('    fn double_width(')}<Gap n={slotW} s={s}>
          {k === 0 ? <span style={{position: 'absolute', left: 0, color: C.gold, fontWeight: 700, display: 'inline-block', transform: `scale(${1 + 0.25 * qPulse})`}}>???</span>
            : <span style={{position: 'absolute', left: 0, opacity: tp}}>{paintRust(cur)}</span>}
        </Gap>{paintRust(') {')}</Row>
      </RustCard>
      {k > 0 ? <div style={{position: 'absolute', left: g.colX(20) - 6, top: g.lineTop(1) + 3, width: slotW * s * ADV + 12, height: g.lh - 6, borderRadius: 8, border: `3px solid ${slotC}`, background: rgba(slotC, 0.1), boxSizing: 'border-box', opacity: tp}} /> : null}
      {chips.map(([t, at, x], i) => {
        if (!S.on(at)) return null;
        const inSlot = k > 0 && cur === t;
        return <div key={i} style={{position: 'absolute', left: x, top: CHY + (1 - e(at, 8)) * 16, opacity: e(at, 8) * (inSlot ? 0.35 : 1)}}><Chip mono size={32} color={t === '&mut self' ? C.green : t === '&self' ? C.blue : C.orange}>{t}</Chip></div>;
      })}
      {flying ? <div style={{position: 'absolute', left: fx, top: fy}}><Chip mono size={30} color={C.green} solid>&amp;mut self</Chip></div> : null}
      <Svg>
        {S.on('31.65s') ? <rect x={RX} y={RY} width={30 * U} height={50 * U} fill="none" stroke={rgba(C.teal, 0.7)} strokeWidth={3} strokeDasharray="12 9" opacity={e('31.65s', 12)} /> : null}
        {S.on('2.08s') ? <g transform={`translate(${gone * 1200} 0)`} opacity={e('2.08s', 14)}>
          <Rect x={RX} y={RY} w={w} wl={`width: ${Math.round(w)}`} c={strain > 0.05 ? C.red : C.teal} />
        </g> : null}
      </Svg>
      {S.on('2.08s') && gone < 0.3 ? <Lab x={RX} y={RY + 50 * U + 16} s={28} c={C.text} mono wt={700} o={1 - gone * 3}>rect1</Lab> : null}
      <Ring x={1760} y={190} />
      <CardTag x={X} y={740} at="23.93s">$ cargo build · with &amp;self · trimmed</CardTag>
      <Msg text={E_ASSIGN} x={X} y={740} s={24} at="23.93s" />
      {S.on('27.49s') ? (() => {
        const L1 = E_ASSIGN.split('\n')[1];
        const gm = msgGeom(X, 740, 24);
        const a = col(L1, '`self` is'), b = L1.length;
        return <div style={{position: 'absolute', left: gm.colX(a), top: gm.lineTop(1) + gm.lh - 4, height: 3, width: (gm.colX(b) - gm.colX(a)) * e('27.49s', 14), background: C.red}} />;
      })() : null}
      {S.on('35.33s') ? (
        <div style={{position: 'absolute', left: X, top: 900, opacity: e('35.33s', 12), fontFamily: FONT, fontSize: 34, fontWeight: 500, color: C.dim, whiteSpace: 'nowrap'}}>
          and the caller needs{' '}
          <span style={{fontFamily: MS, padding: '2px 8px', borderRadius: 8, border: `3px solid ${rgba(C.gold, e('39.93s', 10))}`, background: rgba(C.gold, 0.12 * e('39.93s', 10))}}>{paintRust('let mut rect1')}</span>
          {S.on('41.89s') ? <span style={{opacity: e('41.89s', 12), color: C.dim}}>, or: cannot borrow <span style={{fontFamily: MS, color: C.red}}>`rect1`</span> as mutable</span> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-4 Why methods
const FREE = `fn area(rectangle: &Rectangle) -> u32
fn can_hold(a: &Rectangle, b: &Rectangle)
    -> bool`;
const IMPL2 = `impl Rectangle {
    fn area(&self) -> u32
    fn can_hold(&self, other: &Rectangle)
        -> bool
}`;
export const F14: React.FC = () => {
  const {S, e, l} = useP();
  const X = 80, YA = 250, YB = 500, s = 30;
  const ga = rustGeom(X, YA, s), gb = rustGeom(X, YB, s);
  const fall = S.on('9.44s') ? clamp01((S.f - S.at('9.44s')) / 14) : 0;
  const reps: [number, number][] = [[0, 20], [1, 16], [1, 31]];
  // the long file
  const FX = 1060, FY = 240, FW = 760, rows = 25, rh = 30;
  const fileIn = e('13.48s', 16);
  const buried: [number, string, number][] = [[5, 'fn area(rectangle: &Rectangle) -> u32', 1], [17, 'fn can_hold(a: &Rectangle, b: &Rectangle)', 2]];
  const lift = e('14.56s', 26);
  const sweep = S.on('21.39s') ? clamp01((S.f - S.at('21.39s')) / 30) : -1;
  return (
    <>
      <H at="1.84s" color={C.violet}>Why methods</H>
      <div style={{position: 'absolute', inset: 0, opacity: 0.62}}>
        <RustCard x={X} y={YA} s={s} at="1.84s" code={FREE} border={C.slate} />
      </div>
      <Mark g={ga} line={0} from={19} to={29} at="4.48s" c={C.gold} />
      <Mark g={ga} line={1} from={15} to={25} at="4.48s" c={C.gold} />
      <Mark g={ga} line={1} from={30} to={40} at="4.48s" c={C.gold} />
      {fall > 0 && fall < 1 ? reps.map(([ln, c0], i) => <Lab key={i} x={ga.colX(c0)} y={ga.lineTop(ln) + 4 + fall * 30} s={s} mono c={C.gold} wt={700} o={1 - fall}>Rectangle</Lab>) : null}
      <RustCard x={X} y={YB} s={s} at="6.08s" code={IMPL2} hl={[{line: 1, at: '9.44s', from: 12, to: 17, color: C.violet}, {line: 2, at: '9.44s', from: 16, to: 21, color: C.violet}, {line: 0, at: '20.32s', color: C.violet}]} />
      <Mark g={gb} line={0} from={0} to={14} at="6.08s" c={C.violet} />
      <Cap at="9.44s" x={X} y={810} s={36} c={C.text}>no type to repeat in every signature</Cap>
      {/* the long file, with the two functions buried in it */}
      {fileIn > 0 ? <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: rows * rh + 30, borderRadius: 14, border: `2px solid ${rgba(C.slate, 0.35)}`, background: rgba(R.code, 0.7), opacity: fileIn, overflow: 'hidden'}}>
        {Array.from({length: rows}, (_, i) => {
          if (buried.some(b => b[0] === i)) return null;
          const wv = 120 + ((i * 137) % 9) * 55, ind = ((i * 53) % 3) * 30;
          return <div key={i} style={{position: 'absolute', left: 24 + ind, top: 16 + i * rh + 9, width: wv, height: 11, borderRadius: 6, background: rgba(C.text, 0.12)}} />;
        })}
        {sweep >= 0 && sweep <= 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: sweep * (rows * rh), height: 40, background: rgba(C.dim, 0.14)}} /> : null}
      </div> : null}
      {fileIn > 0 ? <Illus x={FX + FW - 190} y={FY - 40} /> : null}
      {fileIn > 0 ? buried.map(([r, t, ln], i) => {
        if (lift >= 1) return null;
        const x0 = FX + 24, y0 = FY + 16 + r * rh - 4;
        const x1 = X + 830, y1 = gb.lineTop(ln) + 4;
        const x = lerp(x0, x1, lift), y = lerp(y0, y1, lift);
        return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: MS, fontSize: 22, whiteSpace: 'pre', color: R.ident, opacity: fileIn * (1 - clamp01((lift - 0.75) / 0.25)), transform: `scale(${1 - 0.5 * clamp01((lift - 0.6) / 0.4)})`, transformOrigin: '0 50%'}}>{paintRust(t)}</div>;
      }) : null}
      {S.on('14.56s') ? <Mark g={gb} line={1} from={4} to={25} at={S.at('14.56s', 22)} out={S.at('14.56s', 52)} c={C.green} /> : null}
      {S.on('14.56s') ? <Mark g={gb} line={2} from={4} to={41} at={S.at('14.56s', 22)} out={S.at('14.56s', 52)} c={C.green} /> : null}
      <Cap at="20.32s" x={X} y={880} s={36} c={C.green} wt={700}>one place to look for what a Rectangle can do</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-5 A method named like a field
const GETTER = `impl Rectangle {
    fn width(&self) -> bool {
        self.width > 0
    }
}

fn main() {
    let rect1 = Rectangle { width: 30, height: 50 };
    if rect1.width() {
        println!("The rectangle has a nonzero width; it is {}", rect1.width);
    }
}`;
export const F15: React.FC = () => {
  const {S, e, l} = useP();
  const X = 80, Y = 230, s = 28;
  const g = rustGeom(X, Y, s);
  const L9 = GETTER.split('\n')[9];
  const fw = col(L9, 'rect1.width');
  const RX = 1500, RY = 290;
  const tw = S.at('25.28s'), te = S.at('27.30s');
  const inW = S.f >= tw && S.f < te;
  const k = inW ? Math.sin(Math.PI * clamp01((S.f - tw) / (te - tw))) : 0;
  const shade = e('25.28s', 50);
  const violet = e('13.52s', 18);
  const teal = e('15.92s', 18);
  const vPath = `M ${g.colX(21) + 8} ${g.lineY(8)} H ${g.colX(56)} V ${g.lineY(1)} H ${g.colX(30) + 8}`;
  const tPath = `M ${g.colX(L9.length) + 8} ${g.lineY(9)} H ${1468} V ${RY} H ${RX - 6}`;
  const BX = 1470, BY = 700;
  const a1 = e('28.80s', 16), back = e('28.80s', 18, 18);
  const a1Path = `M ${BX} ${BY + 30} H 1432 V ${g.lineY(1)} H ${g.colX(30) + 14}`;
  const content = (
    <>
      <H at="2.28s" color={C.violet}>A method named like a field</H>
      <RustCard x={X} y={Y} s={s} at="2.28s" code={GETTER} hl={[{line: 1, at: '3.68s', from: 4, to: 29}, {line: 2, at: '6.24s', from: 8, to: 22}]} />
      <Mark g={g} line={8} from={18} to={20} at="9.44s" c={C.violet} pad={3} />
      <Mark g={g} line={9} from={fw} to={fw + 11} at="15.92s" c={C.teal} />
      {/* the getter in the light */}
      {shade > 0 ? <div style={{position: 'absolute', left: X + 8, top: g.lineTop(1) - 4, width: g.colX(30) - X, height: g.lh + 8, borderRadius: 10, background: rgba('#ffffff', 0.09 * shade), boxShadow: `0 0 ${30 * shade}px ${rgba('#fff3d0', 0.35 * shade)}`, border: `2px solid ${rgba('#fff3d0', 0.6 * shade)}`}} /> : null}
      <Svg>
        {violet > 0 ? <path d={vPath} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="1600 1600" strokeDashoffset={1600 * (1 - violet)} /> : null}
        {teal > 0 ? <path d={tPath} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="1400 1400" strokeDashoffset={1400 * (1 - teal)} /> : null}
        {S.on('15.92s') ? <Rect x={RX} y={RY} fill={0.12} /> : null}
        {a1 > 0 ? <path d={a1Path} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="1600 1600" strokeDashoffset={1600 * (1 - a1)} /> : null}
        {S.on('30.16s') ? <g opacity={e('30.16s', 10)}>
          <line x1={BX + 150} y1={BY} x2={BX + 150} y2={BY - 60 * e('30.16s', 14)} stroke={C.dim} strokeWidth={3} />
          <line x1={BX + 130} y1={BY - 62} x2={BX + 170} y2={BY - 62} stroke={C.red} strokeWidth={5} opacity={e('30.16s', 8, 12)} />
        </g> : null}
      </Svg>
      {S.on('15.92s') ? <Lab x={RX} y={RY + 50 * U + 14} s={28} c={C.text} mono wt={700} o={e('15.92s', 12)}>rect1</Lab> : null}
      {/* the field kept in shadow */}
      {shade > 0 ? <div style={{position: 'absolute', left: RX - 30, top: RY - 50, width: 410, height: 50 * U + 70, borderRadius: 20, background: `radial-gradient(ellipse at center, rgba(0,0,0,${0.7 * shade}), rgba(0,0,0,${0.45 * shade}))`}} /> : null}
      {S.on('28.80s') ? <div style={{position: 'absolute', left: BX, top: BY, width: 300, height: 60, borderRadius: 12, border: `2px dashed ${rgba(C.dim, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: e('28.80s', 10)}}>other code</div> : null}
      {back > 0 ? <Lab x={lerp(g.colX(31), BX - 64, back)} y={lerp(g.lineTop(1) - 2, BY + 10, back) - Math.sin(Math.PI * back) * 0} s={30} c={C.gold} mono wt={700}>30</Lab> : null}
      <TerminalCard x={X} y={820} s={26} at="16.64s" lines={['The rectangle has a nonzero width; it is 30']} />
      <Cap at="22.40s" x={900} y={812} s={40} c={C.gold} wt={800}>getter</Cap>
      <Cap at="30.16s" x={900} y={872} w={940} s={30} c={C.text}>getters: a method that returns a field, so the field itself can stay private</Cap>
    </>
  );
  return <Fx x={0} y={0} w={1920} h={1080} effects={inW ? [shadowsHighlights({shadows: -0.9 * k, highlights: 0.7 * k})] : []}>{content}</Fx>;
};

// ---------------------------------------------------------------- S3-6 No -> operator
const Gate: React.FC<{o: number; knob: [number, number]; closed: number}> = ({o, knob, closed}) => (
  <g opacity={o}>
    <rect x={120} y={300} width={500} height={330} rx={26} fill={rgba(C.slate, 0.06)} stroke={C.slate} strokeWidth={4} />
    <path d="M 230 470 H 510 M 230 470 V 370 M 510 470 V 370" stroke={rgba(C.slate, 0.9)} strokeWidth={30} strokeLinecap="round" fill="none" />
    <path d="M 230 470 H 510 M 230 470 V 370 M 510 470 V 370" stroke="#14161b" strokeWidth={20} strokeLinecap="round" fill="none" />
    <text x={230} y={346} textAnchor="middle" fill={C.slate} fontFamily={MS} fontSize={48} fontWeight={700}>.</text>
    <text x={510} y={346} textAnchor="middle" fill={C.slate} fontFamily={MS} fontSize={40} fontWeight={700}>-&gt;</text>
    {closed > 0 ? <rect x={480} y={318 + (1 - closed) * -40} width={60} height={170} rx={10} fill="#2b303b" stroke={C.slate} strokeWidth={3} opacity={closed} /> : null}
    <circle cx={knob[0]} cy={knob[1]} r={28} fill={C.slate} stroke="#d5d9e2" strokeWidth={3} />
    <text x={370} y={600} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>manual</text>
  </g>
);
export const F16: React.FC = () => {
  const {S, e, l} = useP();
  const t1 = e('5.12s', 14), t2 = e('6.64s', 22);
  const knob = t2 > 0 ? along([[230, 370], [230, 470], [510, 470], [510, 370]], t2) : along([[370, 470], [230, 470], [230, 370]], t1);
  const gateO = e('0.32s', 14) * (1 - 0.55 * e('11.28s', 14)) * (1 - e('21.92s', 14));
  const closed = e('11.28s', 14);
  const auto = e('21.92s', 16);
  const pos = [[0, '29.00s'], [1, '30.24s'], [2, '31.52s'], [3, '32.40s']] as [number, string][];
  let ky = 330;
  const ys = [330, 400, 480, 560];
  for (let i = 1; i < 4; i++) if (S.on(pos[i][1])) ky = lerp(ys[i - 1], ys[i], e(pos[i][1], 10));
  const g1 = rustGeom(120, 700, 34);
  const g2X = 1000;
  const g2 = rustGeom(g2X, 700, 34);
  const amp = e('14.84s', 12);
  return (
    <>
      <H at="0.32s" color={C.slate}>No -&gt; operator</H>
      <Lab x={120} y={238} s={30} c={C.dim} o={e('0.32s', 12)} wt={700}>C and C++</Lab>
      <Svg>
        {gateO > 0 ? <Gate o={gateO} knob={knob as [number, number]} closed={closed} /> : null}
        {auto > 0 ? <g opacity={auto}>
          <rect x={120} y={290} width={500} height={340} rx={26} fill={rgba(C.green, 0.05)} stroke={C.slate} strokeWidth={4} />
          <rect x={250} y={316} width={36} height={270} rx={18} fill="#14161b" stroke={C.slate} strokeWidth={4} />
          {['&', '&mut', '*'].map((t, i) => <text key={t} x={320} y={ys[i + 1] + 14} fill={Math.abs(ky - ys[i + 1]) < 6 ? C.green : C.slate} fontFamily={MS} fontSize={40} fontWeight={700}>{t}</text>)}
          <circle cx={268} cy={ys[0]} r={6} fill={C.dim} />
          <circle cx={268} cy={ky} r={26} fill={C.slate} stroke="#d5d9e2" strokeWidth={3} />
          <text x={500} y={600} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>automatic</text>
        </g> : null}
      </Svg>
      {S.on('0.32s') ? <Illus x={470} y={250} /> : null}
      <div style={{opacity: 1 - 0.5 * e('11.28s', 14)}}>
        <Cap at="5.12s" x={700} y={350} s={36} c={C.slate}><span style={{fontFamily: MS, whiteSpace: 'pre'}}>obj.f()      // on a value</span></Cap>
        <Cap at="6.64s" x={700} y={420} s={36} c={C.slate}><span style={{fontFamily: MS, whiteSpace: 'pre'}}>ptr-&gt;f()     // through a pointer</span></Cap>
      </div>
      <Cap at="11.28s" x={700} y={500} s={34} c={C.text}>Rust has no arrow</Cap>
      <RustCard x={120} y={700} s={34} at="13.44s" code="p1.distance(&p2);" />
      {amp > 0 ? <Lab x={g1.colX(0) - 26} y={g1.lineTop(0) + 2 - (1 - amp) * 20} s={34} mono c={C.gold} wt={700} o={amp}>&amp;</Lab> : null}
      <Cap at="14.84s" x={600} y={724} s={32} c={C.dim}>is the same call as</Cap>
      <RustCard x={g2X} y={700} s={34} at="14.84s" code="(&p1).distance(&p2);" />
      <Mark g={g2} line={0} from={1} to={2} at={S.at('14.84s', 10)} c={C.gold} pad={3} />
      <Cap at="34.00s" x={120} y={890} s={40} c={C.green} wt={700}>Rust adds &amp;, &amp;mut or * to match the method's receiver</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-7 More parameters
const HOLD = `impl Rectangle {
    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}

let rect1 = Rectangle { width: 30, height: 50 };
let rect2 = Rectangle { width: 10, height: 40 };
let rect3 = Rectangle { width: 60, height: 45 };
println!("Can rect1 hold rect2? {}", rect1.can_hold(&rect2));
println!("Can rect1 hold rect3? {}", rect1.can_hold(&rect3));`;
export const BAY = {x: 1160, y: 250};
export const F17: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const X = 60, Y = 230, s = 26;
  const g = rustGeom(X, Y, s);
  const lineAt = [undefined, undefined, undefined, undefined, undefined, undefined, '11.12s', S.at('11.12s', 3), S.at('11.12s', 6), 's2', S.at('s2', 4)];
  const P2 = {x: 1160, y: 620}, P3 = {x: 1310, y: 610};
  const IN = {x: BAY.x + 12, y: BAY.y + 12};
  // rect2: in with xyTranslate 28.72 → 29.52, back out (plain) 30.30
  const w2a = S.at('28.72s'), w2b = S.at('29.52s');
  const q2 = clamp01((S.f - w2a) / (w2b - w2a));
  const sm = (t: number) => t * t * (3 - 2 * t);
  const mv2 = S.f >= w2a && S.f < w2b;
  const ret = e('30.30s', 16);
  const r2pos = S.f < w2a ? P2 : S.f < w2b ? P2 : {x: lerp(IN.x, P2.x, ret), y: lerp(IN.y, P2.y, ret)};
  // rect3: up, then across, 31.68 → 32.48
  const w3a = S.at('31.68s'), w3b = S.at('32.48s');
  const q3 = clamp01((S.f - w3a) / (w3b - w3a));
  const mv3 = S.f >= w3a && S.f < w3b;
  const d3 = {x: IN.x - P3.x, y: IN.y - P3.y};
  const off3 = (q: number) => ({x: d3.x * sm(clamp01(q * 2 - 1)), y: d3.y * sm(clamp01(q * 2))});
  const r3in = S.f >= w3b;
  const keep = pulse('24.08s', 26);
  const carsO2 = e('12.08s', 14), carsO3 = e('14.16s', 14);
  const box = {x: 1140, y: 236, w: 740, h: 680};
  return (
    <>
      <H at="3.60s" color={C.blue}>More parameters</H>
      <RustCard x={X} y={Y} s={s} at="0.00s" code={HOLD} lineAt={lineAt as any} hl={[{line: 1, at: '3.60s', from: 7, to: 15, color: C.blue}, {line: 2, at: '8.92s', from: 8, to: 32}, {line: 2, at: '9.84s', from: 36, to: 62}]} />
      <Mark g={g} line={1} from={22} to={39} at="20.00s" c={C.blue} />
      <Svg>
        {S.on('7.12s') ? <Bay x={BAY.x} y={BAY.y} o={e('7.12s', 14)} /> : null}
        {r3in ? <line x1={BAY.x + 30 * U} y1={IN.y} x2={BAY.x + 30 * U} y2={IN.y + 45 * U} stroke={C.red} strokeWidth={8} opacity={e(w3b, 8)} /> : null}
        {S.on('12.08s') && !mv2 ? <Car x={S.f >= w2b ? r2pos.x : P2.x} y={S.f >= w2b ? r2pos.y : P2.y} w={10} h={40} c={C.gold} o={carsO2} /> : null}
        {S.on('14.16s') && !mv3 ? <Car x={r3in ? IN.x : P3.x} y={r3in ? IN.y : P3.y} w={60} h={45} c={C.red} o={carsO3} /> : null}
        {keep > 0 ? <g opacity={keep}>
          <rect x={P2.x - 10} y={P2.y - 10} width={10 * U + 20} height={40 * U + 20} rx={14} fill="none" stroke={C.text} strokeWidth={3} />
          <rect x={P3.x - 10} y={P3.y - 10} width={60 * U + 20} height={45 * U + 20} rx={14} fill="none" stroke={C.text} strokeWidth={3} />
        </g> : null}
      </Svg>
      {mv2 ? <Fx x={box.x} y={box.y} w={box.w} h={box.h} effects={[xyTranslate({x: (IN.x - P2.x) * sm(q2), y: (IN.y - P2.y) * sm(q2)})]}>
        <Svg style={{left: -box.x, top: -box.y}}><Car x={P2.x} y={P2.y} w={10} h={40} c={C.gold} /></Svg>
      </Fx> : null}
      {mv3 ? <Fx x={box.x} y={box.y} w={box.w} h={box.h} effects={[xyTranslate(off3(q3))]}>
        <Svg style={{left: -box.x, top: -box.y}}><Car x={P3.x} y={P3.y} w={60} h={45} c={C.red} /></Svg>
      </Fx> : null}
      {S.on('7.12s') ? <Lab x={BAY.x} y={BAY.y - 44} s={26} c={C.text} mono wt={700} o={e('7.12s', 14)}>rect1 <span style={{color: C.dim}}>30 × 50</span></Lab> : null}
      {S.on('7.12s') ? <Illus x={1700} y={BAY.y - 44} /> : null}
      {S.on('12.08s') ? <Lab x={P2.x - 10} y={P2.y + 40 * U + 14} s={24} c={C.gold} mono wt={700} o={carsO2}>rect2<br /><span style={{color: C.dim}}>10 × 40</span></Lab> : null}
      {S.on('14.16s') ? <Lab x={P3.x + 120} y={P3.y + 45 * U + 14} s={24} c={C.red} mono wt={700} o={carsO3 * (1 - e('31.68s', 10))}>rect3 <span style={{color: C.dim}}>60 × 45</span></Lab> : null}
      <Cap at="20.00s" x={X} y={714} s={34} c={C.blue}>more parameters follow self</Cap>
      <TerminalCard x={X} y={790} s={26} at="29.60s" lines={[{t: 'Can rect1 hold rect2? true', at: '29.60s'}, {t: 'Can rect1 hold rect3? false', at: '32.72s'}]} />
      <Tick x={X + 570} y={790 + 46 + 22 + 39 - 2} at="29.60s" s={44} />
      <Tick x={X + 570} y={790 + 46 + 22 + 78 - 2} at="32.72s" cross s={44} />
    </>
  );
};

// ---------------------------------------------------------------- S3-8 Your turn: can a rectangle hold itself?
const CMP = 'self.width > other.width && self.height > other.height';
export const F18: React.FC = () => {
  const {S, e, l, pulse} = useP();
  const X = 100, Y = 260;
  const BX = 1250, BY = 410;
  const slide = e('15.40s', 22);
  const flash = S.on('17.32s') ? 0.6 + 0.4 * Math.abs(Math.cos((S.f - S.at('17.32s')) / 4)) * (1 - e('17.32s', 30)) + 0.4 * e('17.32s', 30) : 0;
  const toDim = e('22.00s', 18);
  const gc = rustGeom(X, 720, 30);
  const gt = [col(CMP, '>'), col(CMP, '>', 1)];
  const p = pulse('27.80s', 20);
  const W = 30 * U, Hh = 50 * U;
  const edge = flash > 0 ? (toDim > 0 ? `rgba(${Math.round(lerp(255, 163, toDim))},${Math.round(lerp(107, 169, toDim))},${Math.round(lerp(107, 182, toDim))},1)` : C.red) : null;
  return (
    <>
      <H at="1.20s" color={C.gold}>Your turn: can a rectangle hold itself?</H>
      <RustCard x={X} y={Y} s={44} at="1.20s" code="rect1.can_hold(&rect1)" border={C.gold} />
      <Cap at="4.08s" x={X} y={400} s={46} c={C.gold} wt={800}>true or false?</Cap>
      <Svg>
        {S.on('4.08s') ? <Bay x={BX} y={BY} o={e('4.08s', 12)} /> : null}
        {slide > 0 ? <Car x={lerp(1700, BX, slide)} y={BY} w={30} h={50} c={C.teal} o={Math.min(1, slide * 3)} /> : null}
        {edge ? <rect x={BX} y={BY} width={W} height={Hh} fill="none" stroke={edge} strokeWidth={8} opacity={flash} /> : null}
      </Svg>
      {S.on('4.08s') ? <Lab x={BX} y={BY + Hh + 22} s={26} c={C.text} mono wt={700} o={e('4.08s', 12)}>rect1 <span style={{color: C.dim}}>30 × 50</span></Lab> : null}
      {S.on('4.08s') ? <Illus x={BX + W + 40} y={BY + Hh - 30} /> : null}
      <Ring x={1760} y={190} />
      <TerminalCard x={X} y={500} s={28} at="9.40s" lines={[{t: 'Can rect1 hold rect1? false', at: '9.40s'}]} />
      <Tick x={X + 560} y={500 + 46 + 22 + 42} at="9.40s" cross s={48} />
      <RustCard x={X} y={720} s={30} at="11.40s" code={CMP} />
      {gt.map((c0, i) => <Mark key={i} g={gc} line={0} from={c0} to={c0 + 1} at="11.40s" c={C.gold} pad={6} />)}
      {p > 0 ? gt.map((c0, i) => <div key={i} style={{position: 'absolute', left: gc.colX(c0) - 12, top: gc.lineTop(0) - 6, width: 18 + 24, height: gc.lh + 12, borderRadius: 10, border: `3px solid ${C.gold}`, opacity: p, transform: `scale(${1 + 0.3 * p})`}} />) : null}
      {S.on('22.00s') ? (
        <div style={{position: 'absolute', left: X, top: 850, opacity: e('22.00s', 12), fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: MS, color: C.gold}}>&gt;</span> strictly bigger · use <span style={{fontFamily: MS, color: C.gold}}>&gt;=</span> if touching edges should count
        </div>
      ) : null}
    </>
  );
};
