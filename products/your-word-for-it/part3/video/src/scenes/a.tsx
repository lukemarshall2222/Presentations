// "Cold open" and the start of "A new type, or a new name".
import React from 'react';
import {C, FONT, Svg, Arrow, H, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, CompilerMessage, TerminalCard, rustGeom} from '../rustkit';
import {R} from '../palette';
import {Illus, Lab, Tick} from '../motifs';
import {Amp, PigeonWall, RollEnd, Counter, Rule, ClothRun, Tag, PAPER, INK, INK2, BRASS, BRASS_D, MMC, MC, WOOD_D, mono, lerp, cl01, smooth, path, mix, dk, lt, wob, Pr, Tx, CLOTH} from '../world';
import {STR_S1, STR_REF, E0277_STR_HEAD, UNITS, CUT_MM, CUT_M, CUT_2, UNITS_MSG, PLAIN_HELP, PEOPLE_STRUCT, PEOPLE_ADD, PEOPLE_COUNT, PEOPLE_OUT, BOOK_1, BOOK_2} from '../code';

// ------------------------------------------------------------------ S0001 One ampersand
const AS = 54, CW = AS * 0.6;                        // the big line's font size and character width
export const S0001: React.FC = () => {
  const S = useS();
  const pre = STR_S1.slice(0, 8), post = STR_S1.slice(8);   // "let s1: " | "str = …"
  if (pre + '&' + post !== STR_REF) throw new Error('S0001: the corrected line must be STR_REF');
  const n = Math.floor((pre.length + post.length) * S.lin('line', 34));
  const open = smooth(S.lin('amp', 10));                       // the gap the & goes into
  const W = (pre.length + post.length + 1) * CW, x0 = (1920 - W) / 2, ly = 400;
  const slotX = x0 + pre.length * CW;
  // the key: shown at "But", set in on "with one ampersand", lifted on "corner", turned on "more", set back
  const show = S.on('but');
  const land = S.at('amp', 18);
  const kx = path(S.f, [[S.at('but'), 960 - 70], [S.at('amp', 2), 960 - 70], [land, slotX - CW * 0.02], [S.at('corner'), slotX - CW * 0.02], [S.at('corner', 16), 960 - 95], [S.at('more', 36), 960 - 95], [S.at('more', 50), slotX - CW * 0.02]]);
  const ky = path(S.f, [[S.at('but'), 150], [S.at('amp', 2), 150], [land, ly + AS * 0.05], [S.at('corner'), ly + AS * 0.05], [S.at('corner', 16), 560], [S.at('more', 36), 560], [S.at('more', 50), ly + AS * 0.05]]);
  const ks = path(S.f, [[S.at('but'), 210], [S.at('amp', 2), 210], [land, AS], [S.at('corner'), AS], [S.at('corner', 16), 250], [S.at('more', 36), 250], [S.at('more', 50), AS]]);
  const appear = S.ease('but', 14);
  const turn = S.on('more') ? smooth(S.lin('more', 40)) : 0;
  const sheen = S.on('more') ? lerp(-0.3, 1.3, S.lin('more', 40)) : S.on('but') && !S.on('amp') ? lerp(-0.3, 1.3, S.lin('but', 30, 8)) : -1;
  const click = interpolate(S.f, [land, land + 4, land + 22], [0, 1, 0], CL);
  const fixed = S.on('amp', 18);
  const red = 1 - S.lin('amp', 10, 18);
  const lineCol = fixed ? C.green : C.red;
  const what = S.on('what') ? S.ease('what', 10) * (1 - S.lin('corner', 8)) : 0;
  const sq = S.ease('size', 16) * (1 - S.lin('amp', 8, 18));
  const typed = (pre + post).slice(0, n);
  const inLine = (S.f >= land && !S.on('corner')) || S.on('more', 50);
  const tPre = typed.slice(0, pre.length), tPost = typed.slice(pre.length);
  return (<>
    {/* the code line, on its own card */}
    <div style={{position: 'absolute', left: x0 - 46, top: ly - 34, width: W + 92 + 90, height: AS * 1.3 + 68, borderRadius: 20, background: R.code, border: `2px solid ${rgba(S.on('err') ? lineCol : C.violet, 0.5)}`, borderTop: `6px solid ${S.on('err') ? lineCol : C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: S.ease('line', 10)}} />
    <div style={{position: 'absolute', left: x0, top: ly, fontFamily: mono, fontSize: AS, lineHeight: `${AS * 1.3}px`, whiteSpace: 'pre', color: R.ident}}>
      <Pr t={tPre} />{inLine ? <span style={{color: C.teal, fontWeight: 700}}>&amp;</span> : <span style={{display: 'inline-block', width: open * CW}} />}<Pr t={tPost} />
    </div>
    {sq > 0 ? <Svg><path d={Array.from({length: 13}, (_, i) => `${i ? 'L' : 'M'}${slotX + open * CW + i * (3 * CW) / 12},${ly + AS * 1.24 + (i % 2 ? 7 : -1)}`).join(' ')} stroke={C.red} strokeWidth={4} fill="none" opacity={sq} /></Svg> : null}
    {S.on('err') ? <CompilerMessage text={E0277_STR_HEAD} x={(1920 - 1390) / 2} y={590} s={26} at="err" style={{opacity: red * S.ease('err', 8)}} /> : null}
    {fixed ? <Tick x={x0 + W + 30} y={ly + 4} at="amp" d={20} s={64} /> : null}
    {what > 0 ? <div style={{position: 'absolute', left: slotX - 8, top: ly - 8, width: CW + 16, height: AS * 1.3 + 16, border: `4px solid ${C.gold}`, borderRadius: 10, opacity: what}} /> : null}
    {/* the ampersand itself */}
    {show && !inLine ? <div style={{position: 'absolute', left: 0, top: 0, opacity: appear}}>
      <Amp x={kx} y={ky - (ks - AS) * 0.12} s={ks} turn={turn} sheen={sheen} glow={S.on('amp', 18) ? S.ease('corner', 12) * (1 - S.lin('more', 14, 36)) : 1 - S.lin('amp', 10)} />
    </div> : null}
    {click > 0 ? <Svg><circle cx={slotX + CW / 2} cy={ly + AS * 0.65} r={30 + 40 * (1 - click)} fill="none" stroke={C.teal} strokeWidth={5} opacity={click} /></Svg> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const lit = lerp(0.12, 1, S.ease('shop', 40));
  const out = S.on('title') ? S.sp('title', 0, {damping: 16, stiffness: 90}) : 0;   // the bolt drawn out
  const hang = S.on('title') ? smooth(S.lin('title', 18, 8)) : 0;                      // the ticket drops to hang
  const sw = wob(S.f, S.at('title', 24), 7, 0.32, 0.06);
  const cx = 960, cy = lerp(313, 360, out), r = lerp(73, 112, out);
  return (<>
    <Svg>
      <PigeonWall x={-30} y={20} cols={11} rows={4} cw={180} ch={190} lit={lit * (1 - 0.35 * out)} skip={(i, j) => i === 5 && j === 1} />
      <Counter y={800} depth={110} apron={120} lit={lit} />
      {/* the drawn-out bolt: its shadow on the shelf, then its end */}
      <ellipse cx={cx + 30 * out} cy={cy + r + 34 * out} rx={r * 1.1} ry={18 + 10 * out} fill="#000" opacity={0.25 + 0.3 * out} />
      <circle cx={cx} cy={cy} r={r * 1.04} fill={dk(CLOTH[1], 0.5)} />
      <RollEnd cx={cx} cy={cy} r={r} c={CLOTH[1]} lit={Math.min(1, lit * 1.15)} seed="title" />
    </Svg>
    {/* warm pool of light on the bolt */}
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(700px 520px at 960px 560px, rgba(255,214,150,${0.2 * lit}), transparent 70%)`}} />
    {/* the ticket: tucked flat against the shelf until the bolt comes out, then hanging free */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 1400}}>
      <div style={{position: 'absolute', left: cx - 540, top: cy + 70, width: 1080, height: 380, transformOrigin: '540px 0px', transform: `rotateX(${(1 - hang) * 84}deg) rotate(${sw}deg)`, opacity: S.on('title') ? 1 : 0}}>
        <svg width={1080} height={420} style={{position: 'absolute', left: 0, top: -90, overflow: 'visible'}}>
          <path d={`M540,${-0} C540,30 520,60 540,94`} stroke="#e7dcc2" strokeWidth={4} fill="none" />
          <rect x={10} y={100} width={1070} height={380} rx={14} fill="#000" opacity={0.35} />
          <rect x={0} y={90} width={1080} height={380} rx={14} fill={mix('#100d0a', PAPER, lit)} stroke={dk(PAPER, 0.3)} strokeWidth={3} />
          <rect x={0} y={90} width={1080} height={22} rx={10} fill={CLOTH[1]} />
          <circle cx={540} cy={94} r={15} fill={BRASS} stroke={BRASS_D} strokeWidth={3} /><circle cx={540} cy={94} r={6} fill={WOOD_D} />
          <line x1={80} y1={360} x2={1000} y2={360} stroke={INK2} strokeWidth={2} strokeDasharray="10 8" opacity={0.6} />
        </svg>
        <div style={{position: 'absolute', left: 0, top: 60, width: 1080, textAlign: 'center', fontFamily: FONT, fontSize: 112, fontWeight: 800, color: INK, letterSpacing: -1}}>Behind a Pointer</div>
        <div style={{position: 'absolute', left: 0, top: 288, width: 1080, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 600, color: mix(PAPER, INK, 0.8), opacity: S.ease('sub', 16), lineHeight: 1.3}}>newtypes, aliases, the never type,<br />unsized types, and functions as values</div>
      </div>
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 Units in the type
/** The cutting-table ticket: a tag whose tongue is cut for one slot. Origin: the bottom centre of the tongue. */
export const UnitTicket: React.FC<{x: number; y: number; kind: 'mm' | 'm'; rot?: number; o?: number; lit?: number; sc?: number}> = ({x, y, kind, rot = 0, o = 1, lit = 0, sc = 1}) => {
  const c = kind === 'mm' ? MMC : MC;
  const outline = kind === 'mm'
    ? 'M-92,-232 L92,-232 L92,-92 L34,-92 L34,0 L12,0 L0,-16 L-12,0 L-34,0 L-34,-92 L-92,-92 Z'
    : 'M-92,-232 L92,-232 L92,-92 L58,-92 L58,-34 A58,46 0 0 1 -58,-34 L-58,-92 L-92,-92 Z';
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${sc})`} opacity={o}>
      <path d={outline} transform="translate(6,8)" fill="#000" opacity={0.3} />
      <path d={outline} fill={mix(PAPER, c, 0.5)} stroke={dk(c, 0.3)} strokeWidth={2.5} />
      <rect x={-90.5} y={-230.5} width={181} height={139} rx={8} fill={PAPER} />
      <rect x={-91} y={-231} width={182} height={16} rx={7} fill={c} />
      <circle cx={-62} cy={-196} r={10} fill={mix(PAPER, BRASS, 0.5)} stroke={BRASS_D} strokeWidth={2} /><circle cx={-62} cy={-196} r={4.5} fill="#16181d" />
      <Tx x={14} y={-178} s={24} c={dk(c, 0.35)} w={800}>{kind === 'mm' ? 'Millimeters' : 'Meters'}</Tx>
      <Tx x={0} y={-118} s={46} c={INK} m w={700}>{kind === 'mm' ? '1500' : '2'}</Tx>
      {lit > 0 ? <rect x={-96} y={-236} width={192} height={150} rx={12} fill="none" stroke={C.green} strokeWidth={4} opacity={lit} /> : null}
    </g>
  );
};
const SLOT_X = 1730, PLATE_TOP = 640, TABLE_Y = 730;
const mmX = (v: number) => 240 + v * 0.6;     // the rule: 0 mm at x 240, 2000 mm at x 1440
export const S0101: React.FC = () => {
  const S = useS();
  const sc = S.ease('nt', 22);
  // the blue ticket: next to its struct on "Millimeters", over the slot and down on "Write a function"
  const bx = path(S.f, [[S.at('mm'), 950], [S.at('fn', 4), 950], [S.at('fn', 26), SLOT_X]]);
  const by = path(S.f, [[S.at('mm'), 450], [S.at('fn', 4), 450], [S.at('fn', 26), 400], [S.at('fn', 32), 400]]);
  const drop = S.on('fn', 32) ? Math.min(1, ((S.f - S.at('fn', 32)) / 12) ** 2) : 0;
  const seatY = PLATE_TOP + 92;
  const byy = S.on('fn', 32) ? lerp(400, seatY, drop) - (S.on('fn', 44) ? Math.abs(wob(S.f, S.at('fn', 44), 10, 0.6, 0.25)) : 0) : by;
  const seated = S.on('fn', 44);
  // its job done, the blue ticket is pinned to the length it cut
  const away = S.on('fn', 66) ? smooth(S.lin('fn', 22, 66)) : 0;
  const cut = S.on('fn', 50) ? smooth(S.lin('fn', 14, 50)) : 0;
  const part = S.on('fn', 64) ? S.sp('fn', 64, {damping: 18}) : 0;
  // the orange ticket: beside its struct on "Meters"; offered on "found Meters", stops on the ledge, tips away
  const ox = path(S.f, [[S.at('m'), 1190], [S.at('found', -2), 1190], [S.at('found', 20), SLOT_X], [S.at('found', 40), SLOT_X], [S.at('found', 62), 1566]]);
  const oy0 = path(S.f, [[S.at('m'), 450], [S.at('found', -2), 450], [S.at('found', 20), 400], [S.at('found', 24), 400]]);
  const odrop = S.on('found', 24) ? Math.min(1, ((S.f - S.at('found', 24)) / 10) ** 2) : 0;
  const stopY = PLATE_TOP - 8;
  const oy = S.on('found', 40) ? path(S.f, [[S.at('found', 40), stopY], [S.at('found', 50), stopY - 60], [S.at('found', 62), TABLE_Y + 44]]) : S.on('found', 24) ? lerp(400, stopY, odrop) - Math.abs(wob(S.f, S.at('found', 34), 14, 0.7, 0.3)) : oy0;
  const orot = path(S.f, [[S.at('found', 40), 0], [S.at('found', 50), -6], [S.at('found', 62), -9]]);
  // the bare 2: over the slot on "a plain number", then falls through it and on out of the frame
  const tx = path(S.f, [[S.at('plain', -2), 1242], [S.at('plain', 16), SLOT_X]]);
  const tf = S.on('plain', 18) ? (S.f - S.at('plain', 18)) : -1;
  const ty = tf < 0 ? path(S.f, [[S.at('plain', -2), 581], [S.at('plain', 6), 462], [S.at('plain', 16), 470]]) : 470 + 2.2 * tf * tf;
  const unit = S.on('unit') ? 0.5 + 0.5 * Math.sin((S.f - S.at('unit')) / 5) : 0;
  return (<>
    <H at="nt" color={MMC}>Units in the type</H>
    <RustCard code={UNITS} x={100} y={262} s={22} at="nt" hl={[{line: 0, at: 'mm', out: 'm', color: MMC}, {line: 1, at: 'm', out: 'fn', color: MC}, {line: 3, at: 'fn', out: 'found', color: C.blue}, {line: 3, at: 'unit', from: 10, to: 29, color: MMC}]} />
    <Illus x={100} y={226} t="for example" o={S.ease('nt', 10)} />
    {[CUT_MM, CUT_M, CUT_2].map((t, i) => { const cue = ['fn', 'found', 'plain'][i]; return S.on(cue) ? <RustCard key={i} code={t} x={[100, 600, 1000][i]} y={522} s={22} at={cue} border={[MMC, MC, C.gold][i]} /> : null; })}
    {S.on('fn', 44) ? <Tick x={530} y={540} at="fn" d={44} s={36} /> : null}
    {S.on('found', 40) ? <Tick x={924} y={540} at="found" d={40} s={36} cross /> : null}
    {S.on('plain', 40) ? <Tick x={1218} y={540} at="plain" d={40} s={36} cross /> : null}
    <div style={{position: 'absolute', inset: 0, opacity: sc, transform: `translateY(${(1 - sc) * 40}px)`}}>
      <Svg>
        {/* under the table: the floor shelf, and the slot's exit */}
        <rect x={-40} y={970} width={2000} height={110} fill="#20150e" />
        <rect x={-40} y={966} width={2000} height={8} fill="#4a3322" />
        <Counter y={TABLE_Y} depth={100} apron={70} />
        <rect x={SLOT_X - 40} y={TABLE_Y + 178} width={80} height={10} rx={4} fill="#000" />
        {/* the roll and the run of cloth, cut at 1500 mm */}
        <ClothRun x0={190} x1={mmX(1500) - 2} y={TABLE_Y + 18} h={58} c={CLOTH[0]} />
        <ClothRun x0={mmX(1500) + 2 + 26 * part} x1={1400 + 26 * part} y={TABLE_Y + 18} h={58} c={CLOTH[0]} />
        <RollEnd cx={170} cy={TABLE_Y + 8} r={70} c={CLOTH[0]} seed="cut" />
        <Rule x0={mmX(0)} x1={mmX(2000)} y={TABLE_Y + 108} />
        {cut > 0 ? <g><line x1={mmX(1500)} y1={TABLE_Y + 10} x2={mmX(1500)} y2={lerp(TABLE_Y + 10, TABLE_Y + 84, cut)} stroke="#fff6dc" strokeWidth={4} /><path d={`M${mmX(1500)},${TABLE_Y + 104} l-12,-16 l24,0 z`} fill={C.green} opacity={cut} /></g> : null}
      </Svg>
      {cut > 0 ? <Lab x={mmX(1500) - 120} y={TABLE_Y - 52} w={240} center s={28} c={C.green} o={cut}>cut at 1500 mm</Lab> : null}
    </div>
    {/* the tickets live between the plate's back and front */}
    <Svg>
      {S.on('mm') ? <UnitTicket x={lerp(bx, 905, away)} y={lerp(byy, TABLE_Y + 66, away) - Math.sin(away * Math.PI) * 90} rot={-10 * away} sc={lerp(1, 0.46, away)} kind="mm" o={S.ease('mm', 10)} lit={seated ? S.ease('fn', 10, 44) * (1 - away) : 0} /> : null}
      {S.on('m') ? <UnitTicket x={ox} y={oy} rot={orot} kind="m" o={S.ease('m', 10)} /> : null}
      {S.on('plain') && ty < 1160 ? <g transform={`translate(${tx},${ty})`} opacity={S.ease('plain', 8)}><Tx x={0} y={0} s={64} c={C.gold} m w={800}>2</Tx></g> : null}
      {/* the slot plate: brass, its mouth cut to the blue ticket's tongue */}
      <g opacity={sc}>
        <rect x={SLOT_X - 110} y={PLATE_TOP} width={220} height={TABLE_Y + 100 - PLATE_TOP} rx={8} fill={BRASS} stroke={BRASS_D} strokeWidth={3} />
        <rect x={SLOT_X - 110} y={PLATE_TOP} width={220} height={14} rx={6} fill={lt(BRASS, 0.35)} />
        <rect x={SLOT_X - 36} y={PLATE_TOP + 2} width={72} height={10} rx={2} fill="#1a1208" />
        <path d={`M${SLOT_X - 36},${PLATE_TOP + 40} v86 h22 l12,-16 l12,16 h22 v-86`} fill="none" stroke={mix(MMC, BRASS, 0.3 - 0.3 * unit)} strokeWidth={3 + 2 * unit} strokeDasharray="8 6" opacity={0.85} />
        {[[-90, 30], [90, 30], [-90, 160], [90, 160]].map(([dx, dy], i) => <circle key={i} cx={SLOT_X + dx} cy={PLATE_TOP + dy} r={6} fill={dk(BRASS, 0.3)} />)}
        <Tx x={SLOT_X} y={PLATE_TOP + 172} s={22} c="#4a3612" w={800}>cut_to</Tx>
      </g>
    </Svg>
    {S.on('exp') && !S.on('plain', 10) ? <CompilerMessage text={UNITS_MSG} x={770} y={262} s={22} at="exp" out="plain" /> : null}
    {S.on('exp') ? <Illus x={770} y={226} t="output trimmed" o={S.on('plain', 32) ? S.ease('plain', 10, 32) : S.ease('exp', 10) * (1 - S.ease('plain', 10))} /> : null}
    {S.on('plain', 32) ? <CompilerMessage text={PLAIN_HELP} x={770} y={262} s={22} at="plain" d={32} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Hiding the insides
const BX = 1110, BY = 250, BW = 640, BH = 520;
export const S0102: React.FC = () => {
  const S = useS();
  const book = S.sp('hide', 0, {damping: 16});
  const glass = S.on('inside') ? smooth(S.lin('inside', 14)) * (1 - smooth(S.lin('later', 14, 6))) : 0;
  const slot = {x: BX + 120, y: BY + 300, w: 260, h: 34};
  const win = {x: BX + 500, y: BY + 317, r: 56};
  const post = (k: number) => S.on('two', k * 18) ? smooth(S.lin('two', 16, k * 18)) : 0;
  const count = S.on('two', 18) ? (S.on('two', 36) ? 2 : 1) : 0;
  const tick = interpolate(S.f, [S.at('two', 18), S.at('two', 22)], [0, 1], CL) + interpolate(S.f, [S.at('two', 36), S.at('two', 40)], [0, 1], CL);
  const ga = rustGeom(100, 470, 24), gc = rustGeom(100, 560, 24);
  return (<>
    <H at="hide" color={MMC}>Hiding the insides</H>
    <RustCard code={PEOPLE_STRUCT} x={100} y={262} s={26} at="people" hl={[{line: 1, at: 'inside', out: 'later', color: C.gold}]} />
    <RustCard code={PEOPLE_ADD} x={100} y={470} s={24} at="add" border={C.blue} />
    <RustCard code={PEOPLE_COUNT} x={100} y={560} s={24} at="count" border={C.blue} />
    <Illus x={100} y={222} t="for example" o={S.ease('people', 10)} />
    <Svg>
      {S.on('add') ? <Arrow x1={ga.colX(36) + 30} y1={ga.lineY(0)} x2={slot.x - 14} y2={slot.y + slot.h / 2} at="add" d={6} color={C.blue} bend={-30} w={4} /> : null}
      {S.on('count') ? <Arrow x1={gc.colX(30) + 30} y1={gc.lineY(0)} x2={win.x - win.r - 12} y2={win.y + 30} at="count" d={6} color={C.blue} bend={40} w={4} /> : null}
    </Svg>
    {/* the customer book: the page underneath, then the cover over it */}
    <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, book * 1.5), transform: `translateY(${(1 - book) * 50}px)`}}>
      <div style={{position: 'absolute', left: BX + 18, top: BY + 14, width: BW, height: BH, borderRadius: 18, background: '#000', opacity: 0.4}} />
      <div style={{position: 'absolute', left: BX + 6, top: BY + 8, width: BW, height: BH, borderRadius: 16, background: `repeating-linear-gradient(180deg, #efe6cf 0 6px, #d9ceb2 6px 8px)`}} />
      <div style={{position: 'absolute', left: BX + 40, top: BY + 40, width: BW - 80, height: BH - 80, background: '#f4ecd8', borderRadius: 6, backgroundImage: 'repeating-linear-gradient(180deg, transparent 0 46px, rgba(80,110,160,0.35) 46px 48px)'}}>
        <div style={{position: 'absolute', left: 56, top: 0, bottom: 0, width: 2, background: 'rgba(190,60,60,0.5)'}} />
        <div style={{position: 'absolute', left: 90, top: 130, fontFamily: mono, fontSize: 40, fontWeight: 700, color: '#2b3550', lineHeight: '48px'}}>{BOOK_1}<br />{BOOK_2}</div>
      </div>
      {/* cover */}
      <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 16, opacity: 1 - 0.86 * glass, background: 'linear-gradient(160deg, #2f5a46, #1d3a2d 70%)', border: '4px solid #142a20', boxShadow: 'inset 0 0 0 14px rgba(0,0,0,0.12)'}}>
        <div style={{position: 'absolute', inset: 22, border: `3px solid ${rgba(BRASS, 0.75)}`, borderRadius: 10}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, opacity: 1 - glass, textAlign: 'center', fontFamily: FONT, fontSize: 64, fontWeight: 800, color: '#e8c977', letterSpacing: 3, textShadow: '0 2px 0 #0d1d15'}}>People</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 160, opacity: 1 - glass, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: rgba('#e8c977', 0.7), letterSpacing: 4}}>CUSTOMERS</div>
      </div>
      {/* the two openings stay solid: they are the only way in */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={slot.x - 16} y={slot.y - 16} width={slot.w + 32} height={slot.h + 32} rx={12} fill={BRASS} stroke={BRASS_D} strokeWidth={3} />
        <rect x={slot.x} y={slot.y} width={slot.w} height={slot.h} rx={6} fill="#0d0a06" />
        <rect x={slot.x - 16} y={slot.y - 16} width={slot.w + 32} height={8} rx={4} fill="#fff" opacity={0.25} />
        <circle cx={win.x} cy={win.y} r={win.r + 14} fill={BRASS} stroke={BRASS_D} strokeWidth={3} />
        <circle cx={win.x} cy={win.y} r={win.r} fill="#f4ecd8" />
        <path d={`M${win.x - win.r * 0.7},${win.y - win.r * 0.5} A${win.r},${win.r} 0 0 1 ${win.x + win.r * 0.3},${win.y - win.r * 0.85}`} stroke="#fff" strokeWidth={6} opacity={0.6} fill="none" />
        <Tx x={win.x} y={win.y + 24} s={68} m c={INK} w={800} o={1}>{String(count)}</Tx>
        {tick > 0 && tick < 2 ? <circle cx={win.x} cy={win.y} r={win.r + 20 + 20 * (tick % 1)} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - (tick % 1)} /> : null}
      </svg>
      <Lab x={slot.x - 16} y={slot.y + slot.h + 26} w={slot.w + 32} center s={28} c="#e8c977">add a name</Lab>
      <Lab x={win.x - 120} y={win.y + win.r + 26} w={240} center s={28} c="#e8c977">how many?</Lab>
      {glass > 0 ? <Illus x={BX + BW - 200} y={BY + BH + 20} t="illustration" o={glass} /> : null}
    </div>
    {/* names posted through the slot */}
    {['Ada', 'Grace'].map((nm, k) => { const p = post(k); if (p <= 0 || p >= 1) return null; const x = lerp(slot.x - 260, slot.x + 40, p); return (
      <div key={nm} style={{position: 'absolute', left: x, top: slot.y + 4, width: 180, height: 26, background: PAPER, borderRadius: 3, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: INK, textAlign: 'center', lineHeight: '26px', boxShadow: '0 4px 8px rgba(0,0,0,0.4)', clipPath: `inset(0 ${Math.max(0, x + 180 - slot.x - 10)}px 0 0)`}}>{nm}</div>); })}
    {S.on('two') ? <TerminalCard x={100} y={680} lines={[{t: PEOPLE_OUT, at: 'two', d: 40}]} at="two" cmdAt={S.at('two', 14)} /> : null}
  </>);
};
