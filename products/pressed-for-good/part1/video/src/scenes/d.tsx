// "Before you can publish".
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {emboss} from '@remotion/effects/emboss';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {TerminalCard} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {TomlCard} from '../tomlcard';
import {Hand, PageCard, Person, Pool, Tx, lerp, smooth, clamp01, mix, dk, lt, mono, INK, INK2, PAPER, RUST, STEEL, STEEL2, WOOD, BRASS, MUST} from '../world';
import {DESC, PUB_FAIL, PUB_WARN, TOML_NAME, TOML_READY} from '../code';

// ------------------------------------------------------------------ S0401 An account and a key
/** A studio pass on its lanyard; (x, y) is the top of the card, which is 210 x 300. */
const Pass: React.FC<{x: number; y: number; s?: number; rot?: number; tone?: string; strap?: boolean; who?: string}> = ({x, y, s = 1, rot = 0, tone = C.teal, strap = true, who = 'you'}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {strap ? <path d="M-60,-10 L-38,-210 M60,-10 L38,-210" stroke={RUST} strokeWidth={22} strokeLinecap="round" /> : null}
    <rect x={-22} y={-26} width={44} height={36} rx={6} fill={STEEL} /><rect x={-14} y={-14} width={28} height={10} rx={4} fill="#2a2c33" />
    <rect x={-101} y={8} width={210} height={300} rx={16} fill="#000" opacity={0.35} /><rect x={-105} y={0} width={210} height={300} rx={16} fill="#f4efe2" />
    <path d={`M-105,16 a16,16 0 0 1 16,-16 h178 a16,16 0 0 1 16,16 v58 h-210 Z`} fill={tone} /><Tx x={0} y={48} s={25} c="#fff" w={800}>STUDIO PASS</Tx>
    <rect x={-80} y={96} width={92} height={104} rx={8} fill={lt(tone, 0.5)} /><circle cx={-34} cy={136} r={22} fill={dk(tone, 0.3)} /><path d="M-72,200 q38,-58 76,0 Z" fill={dk(tone, 0.3)} />
    <Tx x={56} y={132} s={22} c={INK2} w={700}>{who}</Tx><rect x={26} y={150} width={60} height={8} rx={3} fill={INK2} opacity={0.3} /><rect x={26} y={168} width={46} height={8} rx={3} fill={INK2} opacity={0.3} />
    <Tx x={0} y={252} s={30} c={INK} m>••••••••••</Tx>
    {Array.from({length: 22}, (_, i) => <rect key={i} x={-84 + i * 7.8} y={268} width={i % 3 ? 3 : 5} height={22} fill={INK} opacity={0.75} />)}
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const tok = S.sp('token', 0, {damping: 13}), fall = smooth(S.lin('keeps', 22, 0)), shut = smooth(S.lin('keeps', 16, 26));
  const other = smooth(S.lin('anyone', 22)), door = smooth(S.lin('anyone', 20, 30)) * (1 - smooth(S.lin('revoke', 16, 12)));
  const reopen = smooth(S.lin('revoke', 12, -14)), g = smooth(S.lin('revoke', 26, 4)), nw = smooth(S.lin('new', 22, 0));
  // the drawer: pulled out (open = 1) it shows its inside, where the pass lies flat
  const DX = 150, DY = 660, open = Math.max(1 - shut, reopen);
  const fy = DY + 40 + 110 * open; // top of the drawer front
  const hang = {x: 450, y: 300};
  const lying = (x: number, y: number, sy: number, tone: string, who: string, k: number) => <g transform={`translate(${x},${y}) scale(${lerp(0.82, 0.62, k)},${lerp(0.82, sy, k)})`}><Pass x={0} y={0} strap={false} tone={tone} who={who} /></g>;
  const ours = (live: boolean) => {
    if (!S.on('token') || !live) return null;
    // hanging by the desk, then dropped into the drawer, lying flat
    const px = lerp(hang.x, DX + 300, fall), py = lerp(hang.y + (1 - tok) * -200, fy - 130, fall);
    return shut < 0.98 || reopen > 0 ? lying(px, py, 0.34, C.teal, 'you', fall) : null;
  };
  const drawer = (inner: React.ReactNode) => <g>
    <rect x={DX - 70} y={DY - 20} width={760} height={34} rx={6} fill={WOOD} /><rect x={DX - 70} y={DY - 20} width={760} height={6} fill="#fff" opacity={0.16} />
    <rect x={DX - 50} y={DY + 14} width={720} height={330} fill={dk(WOOD, 0.3)} /><rect x={DX} y={DY + 40} width={600} height={170} rx={6} fill="#1a120c" />
    {open > 0.02 ? <path d={`M${DX + 6},${DY + 42} L${DX + 594},${DY + 42} L${DX + 612},${fy + 4} L${DX - 12},${fy + 4} Z`} fill="#2e2017" /> : null}
    {inner}
  </g>;
  const front = <g>
    <rect x={DX - 12 * open} y={fy} width={600 + 24 * open} height={170} rx={8} fill={WOOD} /><rect x={DX - 12 * open} y={fy} width={600 + 24 * open} height={6} rx={3} fill="#fff" opacity={0.2} />
    <rect x={DX + 150} y={fy + 30} width={300} height={56} rx={6} fill={PAPER} stroke={BRASS} strokeWidth={4} /><Tx x={DX + 300} y={fy + 67} s={20} c={INK} m>~/.cargo/credentials.toml</Tx>
    <rect x={DX + 250} y={fy + 112} width={100} height={18} rx={9} fill={BRASS} />
  </g>;
  const theirs = other > 0 ? <g transform={`translate(${lerp(1640, 1230, other)},0)`}><Hand x={0} y={640} pose="grip" sleeve="#3d3f47" s={1.1} arm={400} thumb="none" /><Pass x={0} y={400} s={0.8} strap={false} /><Hand x={0} y={640} pose="grip" sleeve="#3d3f47" s={1.1} arm={400} thumb="only" /></g> : null;
  return (<>
    <H at="io"><span style={{fontFamily: mono}}>crates.io</span><span style={{color: C.dim, fontSize: 44}}>: an account and a key</span></H>
    {S.on('crate') ? <Lab x={104} y={222} s={30} c={C.dim} o={S.ease('crate', 12)}><span style={{color: C.text}}>crate</span>: Rust's word for a library or a program</Lab> : null}
    {S.on('sign') ? <PageCard x={720} y={290} w={600} h={160} url="crates.io/me" o={S.ease('sign', 14) * (1 - S.lin('anyone', 14))}>
      <div style={{padding: '16px 26px', fontFamily: FONT, color: INK}}><div style={{fontSize: 30, fontWeight: 800}}>API Tokens</div><div style={{marginTop: 10, display: 'flex', gap: 16, alignItems: 'center'}}><div style={{fontFamily: mono, fontSize: 26, background: '#ece7da', padding: '6px 12px', borderRadius: 8, minWidth: 300, height: 34}}>{S.on('token') ? '••••••••••••••••' : ''}</div><div style={{fontSize: 22, fontWeight: 700, color: '#fff', background: C.teal, padding: '8px 14px', borderRadius: 8}}>New Token</div></div></div>
    </PageCard> : null}
    {S.on('sign') ? <Illus x={1170} y={248} o={S.ease('sign', 14) * (1 - S.lin('anyone', 14))} /> : null}
    <Svg>
      {/* the door at the right */}
      <rect x={1440} y={330} width={360} height={610} fill="#120f0c" /><Pool x={1620} y={640} rx={250} ry={340} o={door} c="#ffd08a" />
      <path d={`M1440,330 L${1440 + 360 * (1 - 0.8 * door)},${330 - 30 * door} L${1440 + 360 * (1 - 0.8 * door)},${940 + 30 * door} L1440,940 Z`} fill={mix('#3a4a5c', '#2a3644', door)} />
      <circle cx={1440 + 322 * (1 - 0.8 * door)} cy={650} r={14} fill={BRASS} />
      <path d="M1420,950 V314 H1820 V950" fill="none" stroke="#6b4a32" strokeWidth={24} />
      <rect x={1510} y={250} width={220} height={44} rx={8} fill={PAPER} /><Tx x={1620} y={281} s={23} c={INK}>publish as you</Tx>
    </Svg>
    <Svg>{drawer(null)}</Svg>
    {/* everything that turns grey on "revoke" is drawn inside grayscale; the wrapper spans the frame's width so it never leaves it */}
    <Fx x={0} y={200} w={1920} h={860} effects={[grayscale({amount: g})]}><div style={{position: 'absolute', left: 0, top: -200, width: 1920, height: 1080}}><Svg>{ours(true)}{nw > 0 ? lying(DX + 300, lerp(200, fy - 130, nw), 0.34, C.gold, 'new', nw) : null}{theirs}</Svg></div></Fx>
    <Svg>{front}</Svg>
    {g > 0 ? <Svg>{[0, 1].map(i => { const x = i ? 1230 : DX + 300, y = i ? 470 : fy - 100; return <g key={i} opacity={g * (i ? 1 : 1 - nw)}><path d={`M${x - 54},${y} l108,108 M${x + 54},${y} l-108,108`} stroke={C.red} strokeWidth={10} strokeLinecap="round" /></g>; })}</Svg> : null}
    <TerminalCard x={720} y={500} s={28} w={600} at="login" d={-26} cmdAt={S.at('login', -22)} cmd="cargo login" lines={[{t: '••••••••••••••••••••', at: 'login', d: 10}]} out="anyone" />
    {S.on('login') ? <Illus x={1170} y={508} t="example" o={1 - S.lin('anyone', 8)} /> : null}
    {S.on('anyone') ? <Lab x={1010} y={880} w={360} center s={28} c={C.text} o={S.ease('anyone', 12, 18)}>same token,<br />same door</Lab> : null}
    {S.on('revoke') ? <Lab x={120} y={560} w={600} center s={30} c={C.text} o={S.ease('revoke', 12, 20)}>revoked, and a new one made</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 A name
const NAMES = ['sparrow', 'kettle', 'bramble', 'quill_rs', 'tallow', 'lantern', 'pebble', 'fjord', 'marigold', 'thimble', 'ember', 'cobalt', 'ripple', 'saffron', 'gantry', 'wicker', 'nutmeg', 'halyard', 'parsnip', 'cinder', 'tundra', 'larch', 'mortar', 'osprey', 'quarry', 'russet', 'skein', 'trowel', 'umber', 'vellum', 'willow', 'yarrow', 'zephyr', 'basalt', 'cairn', 'dapple'];
const SW = 44, SH = 214, WX0 = 100, ROWS = [236, 474, 712], N = 24, SLOT = {r: 1, i: 13}, SLOT2 = {r: 2, i: 6};
const spineX = (i: number) => WX0 + i * (SW + 6);
const Spine: React.FC<{x: number; y: number; name: string; c: string; metal?: boolean; o?: number}> = ({x, y, name, c, metal, o = 1}) => (
  <g opacity={o}><rect x={x} y={y} width={SW} height={SH} rx={3} fill={c} /><rect x={x} y={y} width={8} height={SH} fill="#fff" opacity={metal ? 0.35 : 0.13} /><rect x={x + SW - 7} y={y} width={7} height={SH} fill="#000" opacity={0.2} />
    <text transform={`translate(${x + SW / 2 + 7},${y + SH - 14}) rotate(-90)`} fontFamily={mono} fontSize={20} fontWeight={700} fill={metal ? '#2a2c33' : '#f3efe6'} opacity={0.92}>{name}</text></g>
);
export const S0402: React.FC = () => {
  const S = useS();
  const wall = S.ease('name', 22), plate = S.sp('first', 0, {damping: 14}), raise = S.ease('first', 26, 10), fit = smooth(S.lin('first', 30, 58));
  const push = S.on('taken', -6) ? (() => { const t = (S.f - S.at('taken', -6)) / 30; return t < 0.6 ? smooth(t / 0.6) : 1 - 0.12 * smooth((t - 0.6) / 0.4); })() : 0;
  const bump = S.on('taken', 12) && S.f < S.at('taken', 22) ? 7 * Math.sin((S.f - S.at('taken', 12)) * 1.6) : 0;
  const rub = S.lin('search', 22, 4), wr = S.lin('search', 22, 30), home = smooth(S.lin('change', 30, 4));
  const sx = spineX(SLOT.i), sy = ROWS[SLOT.r], s2x = spineX(SLOT2.i), s2y = ROWS[SLOT2.r];
  // the plate, large in front at first, then turned and shrunk into the empty slot
  const PW2 = 760, PH2 = 150, pcx = lerp(700, sx + SW / 2, fit), pcy = lerp(540, sy + SH / 2, fit), prot = lerp(0, -90, fit), psc = lerp(1, SH / PW2, fit);
  // the second spine: comes from below, stops at the slot's mouth, backs off, gets a new name, goes to its own slot
  const nx = lerp(lerp(1500, sx + 14, push), s2x, home), ny = lerp(sy - 8, s2y, home);
  const nm = wr > 0 ? 'number_hunt'.slice(0, Math.floor(11 * wr)) : 'guessing_game'.slice(0, Math.ceil(13 * (1 - rub)));
  return (<>
    <H at="name">A name nobody else has</H>
    <Svg>
      <g opacity={wall}>
        {ROWS.map((y, r) => <g key={r}><rect x={WX0 - 26} y={y - 16} width={N * (SW + 6) + 46} height={SH + 32} fill="#2b1d14" /><rect x={WX0 - 26} y={y + SH} width={N * (SW + 6) + 46} height={16} fill={WOOD} />
          {Array.from({length: N}, (_, i) => (r === SLOT.r && i === SLOT.i) || (r === SLOT2.r && i === SLOT2.i) ? null : <Spine key={i} x={spineX(i)} y={y} name={NAMES[(i * 7 + r * 11) % NAMES.length]} c={['#7d3b33', '#2f4f6f', '#8a6a2a', '#3c6655', '#5b4470', '#6b4a32', '#40546a', '#7a5a3a'][(i * 3 + r * 5) % 8]} />)}
          {[[SLOT, '#120c08'], [SLOT2, '#120c08']].map(([q, c]: any, k) => q.r === r ? <rect key={k} x={spineX(q.i)} y={y} width={SW} height={SH} fill={c} /> : null)}
        </g>)}
      </g>
      {S.on('own') ? <Lab x={0} y={0} /> as any : null}
    </Svg>
    {S.on('own') ? <Lab x={WX0} y={950} s={28} o={S.ease('own', 12) * (1 - S.lin('first', 10))}>on your own machine: any name you like</Lab> : null}
    {S.on('first') ? <div style={{position: 'absolute', left: pcx - PW2 / 2, top: pcy - PH2 / 2, width: PW2, height: PH2, transform: `rotate(${prot}deg) scale(${psc}) translateY(${(1 - plate) * 300}px)`, opacity: Math.min(1, plate * 1.5)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(180deg,#c9ced8,#8b93a1)', boxShadow: '0 16px 36px rgba(0,0,0,.5)'}} />
      {/* the letters struck into the metal: emboss raises them, inside the plate only */}
      {fit < 0.02 ? <Fx x={18} y={18} w={PW2 - 36} h={PH2 - 36} effects={[emboss({amount: 0.75, size: 22, lineWidth: 6, depth: 0.6, angle: 0, lightAngle: 135})]}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#a9b0bc'}} /></Fx>
        : <div style={{position: 'absolute', left: 18, top: 18, right: 18, bottom: 18, borderRadius: 8, background: '#a9b0bc'}} />}
      {/* the letters, struck: raised by a light and a dark copy, offset as they rise */}
      <div style={{position: 'absolute', left: 18, top: 18, right: 18, bottom: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 78, fontWeight: 700, color: '#b9c0cb', textShadow: `${-2 * raise}px ${-2 * raise}px 0 #f4f6fa, ${4 * raise}px ${4 * raise}px 0 #3f4552, ${6 * raise}px ${7 * raise}px 6px rgba(0,0,0,.35)`}}><span style={{background: '#a9b0bc', padding: '0 14px', borderRadius: 8}}>guessing_game</span></div>
      {[[30, 30], [PW2 - 30, 30], [30, PH2 - 30], [PW2 - 30, PH2 - 30]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, background: '#5d6472', boxShadow: 'inset 2px 2px 0 #d5d9e2'}} />)}
    </div> : null}
    {S.on('taken', -4) ? <Svg><g transform={`translate(${bump},0)`}><Spine x={nx} y={ny} name={nm} c={wr > 0 ? '#2f7f78' : '#7d3b33'} />
      {push > 0.5 && rub <= 0 ? <rect x={nx - 5} y={ny - 5} width={SW + 10} height={SH + 10} rx={5} fill="none" stroke={C.red} strokeWidth={5} opacity={S.ease('taken', 8, 12)} /> : null}
      {rub > 0 && wr <= 0 ? <rect x={nx + 4} y={ny + 30 + 150 * (1 - rub)} width={SW - 8} height={14} rx={4} fill="#d88a8a" /> : null}</g>
      {push > 0.45 && home <= 0 && !S.on('search', 30) ? <path d={`M${sx - 14},${sy - 30} l-24,-24 M${sx + SW + 40},${sy - 30} l24,-24`} stroke={C.red} strokeWidth={7} strokeLinecap="round" opacity={S.ease('taken', 8, 16)} /> : null}</Svg> : null}
    {S.on('taken', 10) ? <Lab x={1360} y={540} s={30} c={C.red} o={S.ease('taken', 10, 10) * (1 - S.lin('search', 10))}>taken</Lab> : null}
    {S.on('search', 30) ? <Illus x={s2x + SW + 26} y={s2y + 20} t="for example" o={S.ease('search', 10, 30)} /> : null}
    {S.on('first') ? <Lab x={1360} y={480} w={480} s={30} c={C.gold} o={S.ease('first', 12, 60)}>first come, first served</Lab> : null}
    <TomlCard x={1410} y={790} s={26} w={430} at="change" code={TOML_NAME} hl={[{line: 1, at: 'change', d: 10, from: 0, to: 22}]} />
  </>);
};

// ------------------------------------------------------------------ the job sheet (S0403, S0404)
export type Field = {k: string; v: string; ring?: number; type?: number; c?: string};
export const JobSheet: React.FC<{x: number; y: number; s?: number; rot?: number; fields: Field[]; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, rot = 0, fields, o = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 660, height: 600, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: '0 0', opacity: o, background: PAPER, boxShadow: '0 22px 50px rgba(0,0,0,.5)', borderRadius: 4}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: RUST, color: '#f7efdc', fontFamily: FONT, fontSize: 28, fontWeight: 800, letterSpacing: 4, lineHeight: '64px', paddingLeft: 32}}>PRESSING ORDER</div>
    {fields.map((f, i) => <div key={f.k} style={{position: 'absolute', left: 32, right: 32, top: 96 + i * 120}}>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: INK2, letterSpacing: 2}}>{f.k}</div>
      <div style={{position: 'relative', marginTop: 6, height: 62, borderBottom: '3px solid #9c8f6c', fontFamily: f.k === 'description' ? FONT : mono, fontSize: f.k === 'description' ? 24 : 32, fontWeight: 600, color: f.c ?? INK, lineHeight: f.k === 'description' ? '30px' : '60px', whiteSpace: f.k === 'description' ? 'normal' : 'pre'}}>
        {f.v.slice(0, f.type === undefined ? 999 : Math.floor(f.v.length * f.type))}
        {f.ring ? <svg style={{position: 'absolute', left: -26, top: -18, overflow: 'visible'}} width={652} height={100}><ellipse cx={326} cy={46} rx={322} ry={48} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="2100 2100" strokeDashoffset={2100 * (1 - f.ring)} transform="rotate(-1.5,326,46)" /></svg> : null}
      </div></div>)}
    {children}
  </div>
);
export const Hatch: React.FC<{x: number; y: number; w: number; h: number; lit?: number}> = ({x, y, w, h, lit = 1}) => (
  <Svg><rect x={x - 40} y={y - 40} width={w + 80} height={h + 80} fill="#3b3540" /><rect x={x} y={y} width={w} height={h} fill="#0d0c10" /><Pool x={x + w / 2} y={y + h * 0.6} rx={w * 0.6} ry={h * 0.6} o={0.5 * lit} c="#ffcf87" />
    <path d={`M${x + 40},${y + h} L${x + 140},${y + 120} L${x + 200},${y + 120} L${x + 180},${y + h} Z`} fill="#46302a" opacity={0.6} /><rect x={x - 60} y={y + h - 4} width={w + 120} height={30} rx={4} fill={WOOD} /><rect x={x - 60} y={y + h - 4} width={w + 120} height={6} fill="#fff" opacity={0.2} />
    <rect x={x + w / 2 - 130} y={y - 92} width={260} height={46} rx={6} fill={PAPER} /><Tx x={x + w / 2} y={y - 60} s={24} c={INK}>crates.io</Tx></Svg>
);
// ------------------------------------------------------------------ S0403 Two things it won't go without
export const S0403: React.FC = () => {
  const S = useS();
  const go = smooth(S.lin('try', 34, 10)), back = smooth(S.lin('away', 26, 4)), ring = S.lin('error', 26, 10), fill = S.lin('what', 34, 6), res = S.ease('search', 16);
  const x = back > 0 ? lerp(1300, 140, back) : lerp(140, 1300, go), sc = back > 0 ? lerp(0.5, 1, back) : lerp(1, 0.5, go), rot = back > 0 ? lerp(8, -2, back) : lerp(-2, 6, go);
  const fields: Field[] = [{k: 'name', v: '"guessing_game"'}, {k: 'version', v: '"0.1.0"'}, {k: 'description', v: S.on('what') ? DESC : '', type: fill, ring: back > 0 ? ring * (1 - fill) : 0}, {k: 'license', v: '', ring: back > 0 ? ring : 0}];
  return (<>
    <H at="try">Turned away</H>
    <Hatch x={1240} y={300} w={520} h={340} />
    <JobSheet x={x} y={lerp(240, 330, back > 0 ? 1 - back : go)} s={sc} rot={rot} fields={fields} o={back > 0 || go < 0.98 ? 1 : 0} />
    {S.on('error') ? <><TerminalCard x={940} y={704} s={20} w={920} at="error" d={-6} cmdAt={S.at('error', -10)} cmd="cargo publish" out="search" lines={[{t: PUB_WARN, at: 'error', d: 0, c: C.gold}, ...PUB_FAIL.split('\n').map((t, i) => ({t, at: 'error', d: 8 + i * 4, c: i === 0 ? C.red : undefined}))]} /><Illus x={1660} y={712} t="example output" o={1 - S.lin('search', 8)} /></> : null}
    {S.on('what') ? <Lab x={940} y={672} s={26} o={0} /> : null}
    {res > 0 ? <div style={{position: 'absolute', left: 940, top: 720, width: 900, opacity: res, transform: `translateY(${(1 - res) * 30}px)`}}>
      <div style={{background: '#faf8f2', borderRadius: 14, padding: '20px 28px', boxShadow: '0 18px 40px rgba(0,0,0,.45)'}}>
        <div style={{fontFamily: mono, fontSize: 28, fontWeight: 700, color: '#2f5fa8'}}>guessing_game <span style={{color: INK2, fontWeight: 500, fontSize: 24}}>v0.1.0</span></div>
        <div style={{fontFamily: FONT, fontSize: 25, color: INK, marginTop: 6}}>{DESC}</div></div>
    </div> : null}
    {res > 0 ? <Illus x={940} y={866} t="illustration: a search result" o={res} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 A licence
export const S0404: React.FC = () => {
  const S = useS();
  const t1 = S.lin('say', 10), pair = S.lin('pair', 20, 40), card = S.sp('pair', 66, {damping: 14}), toUsers = smooth(S.lin('either', 30, -24));
  const turn = smooth(S.lin('either', 26, 20)), nod = 8 * Math.sin(Math.PI * clamp01((S.f - S.at('either', 52)) / 22));
  const file = S.ease('file', 14) * (1 - S.lin('ready', 10, -16)), ready = smooth(S.lin('ready', 10)), shown = smooth(S.lin('ready', 14, 6));
  const lic = pair > 0 ? 'MIT' + ' OR Apache-2.0'.slice(0, Math.floor(14 * pair)) : 'MIT'.slice(0, Math.ceil(3 * t1));
  const fields: Field[] = [{k: 'name', v: '"guessing_game"'}, {k: 'version', v: '"0.1.0"'}, {k: 'description', v: DESC}, {k: 'license', v: S.on('say') ? `"${lic}"` : '', c: '#a3483a'}];
  // the two-sided card: one per user, the second user turns hers over
  const C2 = (x: number, y: number, flip: number, sc: number) => { const k = Math.cos(Math.PI * flip), back = k < 0; return <g transform={`translate(${x},${y}) scale(${sc * Math.max(0.03, Math.abs(k))},${sc})`}>
    <rect x={-150} y={-92} width={300} height={184} rx={10} fill="#000" opacity={0.3} transform="translate(5,8)" /><rect x={-150} y={-92} width={300} height={184} rx={10} fill={back ? '#2f5f8a' : '#efe7d2'} /><rect x={-150} y={-92} width={300} height={184} rx={10} fill="none" stroke={back ? '#1c3b57' : '#b9ad94'} strokeWidth={6} />
    <Tx x={0} y={20} s={back ? 46 : 64} c={back ? '#f3efe6' : INK} m>{back ? 'Apache-2.0' : 'MIT'}</Tx><Tx x={0} y={70} s={22} c={back ? '#c9d6e6' : INK2}>{back ? 'the back' : 'the front'}</Tx></g>; };
  return (<>
    <H at="sheet">A licence</H>
    {ready < 1 ? <JobSheet x={120} y={240} s={1} rot={-2} fields={fields} o={1 - ready}>
      {S.on('say') ? <div style={{position: 'absolute', right: 30, top: 100, opacity: S.ease('say', 10, 6)}}><Illus x={-150} y={0} t="SPDX" /></div> : null}
    </JobSheet> : null}
    {file > 0 ? <div style={{position: 'absolute', left: 830, top: 400 - 40 * file, width: 300, height: 400, background: '#f6f2e6', boxShadow: '0 14px 30px rgba(0,0,0,.45)', opacity: file, transform: 'rotate(5deg)', padding: '18px 22px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: mono, fontSize: 22, fontWeight: 700, color: '#a3483a'}}>license-file</div>{Array.from({length: 11}, (_, i) => <div key={i} style={{height: 8, background: INK2, opacity: 0.25, marginTop: 18, width: `${70 + (i * 37) % 30}%`}} />)}</div> : null}
    <Svg>
      {card > 0.02 && ready < 1 ? <g opacity={Math.min(1, card * 1.5) * (1 - ready)}>
        {/* the card as it's handed out, then one for each of the two users */}
        {toUsers < 1 ? <g>{C2(lerp(lerp(560, 1010, card), 1290, toUsers), lerp(1020 - 300 * card, 672, toUsers), 0, 1)}<Tx x={lerp(lerp(560, 1010, card), 1290, toUsers)} y={lerp(1020 - 300 * card, 672, toUsers) + 130} s={26} c={C.gold} m>OR</Tx></g> : null}
        {toUsers > 0 ? <>
          <Person x={1280} y={960} s={1.25} color="#4c6a8f" hl={[-46, -236]} hr={[60, -236]} nod={nod} hair="#2a2220" />
          <Person x={1640} y={960} s={1.25} color="#7a5a86" hl={[-60, -236]} hr={[46, -236]} nod={-nod} bun flip hair="#5a3626" />
          {C2(1286, 672, 0, 0.72 * toUsers)}{C2(1634, 672, turn, 0.72 * toUsers)}
        </> : null}
      </g> : null}
    </Svg>
    {S.on('pair') && ready < 1 ? <Lab x={1060} y={250} w={760} s={30} c={C.text} o={S.ease('pair', 12, 20) * (1 - ready)}><span style={{fontFamily: mono, color: C.gold}}>MIT OR Apache-2.0</span>: Rust's own pair</Lab> : null}
    {S.on('either') && ready < 1 ? <Lab x={1060} y={300} w={760} s={28} o={S.ease('either', 12, 20) * (1 - ready)}>whoever uses it picks either one</Lab> : null}
    {S.on('file') && ready < 1 ? <Lab x={820} y={850} w={360} s={24} o={file}>not on the list? a file of its own</Lab> : null}
    {shown > 0 ? <TomlCard x={240} y={lerp(420, 330, shown)} s={28} at="ready" d={6} code={TOML_READY} style={{opacity: shown}} /> : null}
  </>);
};
void rgba; void STEEL2; void MUST;
