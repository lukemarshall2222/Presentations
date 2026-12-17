// Chapter 5, second half: a driver for your own theory, msb and lsb. Chapter 6: the close.
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, In, T, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, GoalChip, W, B, Lb, M, Term, CC, Cmd, CHARMS, Bracelet, Tx, plume, useBump, useSwing, lerp, clamp01, mix, DRV, OCA, WML, PAPER, INK} from './_shared';
import {BITS, MSB, LSB} from '../model';
const RC = CHARMS[4].c, HI = '#ffb45c', LO = '#5cc8ff';

// ================================================================ S0506 A sixteen-bar xylophone
const THY = `theory T
  use bv.BV8
  use bv.BV16
  function lsb BV16.t : BV8.t (** least significant bits *)
  function msb BV16.t : BV8.t (** most significant bits *)
end`;
const MYDRV = `theory bvmisc.T
  syntax function lsb "((_ extract 7 0) %1)"
  syntax function msb "((_ extract 15 8) %1)"
end`;
export const S0506: React.FC = () => {
  const S = useS();
  const gl = S.ease('lo', 44, 6), gh = S.ease('hi', 44, 6);
  const BW = 84, X0 = 130, MY = 730;
  const bx = (i: number) => X0 + i * (BW + 12) + BW / 2; // i = 0 is bit 15
  const lo = S.on('lo'), hi = S.on('hi');
  const pos = hi ? lerp(0, 7, gh) : lerp(8, 15, gl);
  const tap = hi ? interpolate(S.f - S.at('hi'), [0, 6], [1, 0], CL) : interpolate(S.f - S.at('lo'), [0, 6], [1, 0], CL);
  return (
    <>
      <H color={RC}>A driver for your own theory</H>
      <CC at="bv" x={80} y={224} s={24} code={THY} tab="WhyML" name="bvmisc.mlw" marks={[{s: 'lsb', at: 'l', c: LO, kind: 'bg'}, {s: 'msb', at: 'm', c: HI, kind: 'bg'}]} />
      <CC at="my" x={1060} y={224} s={24} code={MYDRV} tab="driver" name="my.drv" marks={[{s: '(_ extract 7 0)', at: 'lo', c: LO, kind: 'bg'}, {s: '(_ extract 15 8)', at: 'hi', c: HI, kind: 'bg'}]} />
      <In at="unk" x={80} y={516} from="fade"><div style={{display: 'flex', gap: 16, alignItems: 'center', fontFamily: FONT, fontSize: 27, color: C.slate, fontWeight: 600, whiteSpace: 'nowrap'}}>
        <span style={{width: 38, height: 38, borderRadius: 19, background: W.timeout, color: C.bg, fontWeight: 800, textAlign: 'center', lineHeight: '38px'}}>?</span><M c={C.text}>lsb</M> and <M c={C.text}>msb</M>: declared, no definition</div></In>
      <Term at="my" d={16} x={1060} y={470} w={766} word="extract" c={DRV} s={26}><M c={C.text}>(_ extract i j)</M> takes bits i down to j</Term>
      <Term at="bv" d={14} x={640} y={510} word="bit-vector" c={C.teal} s={25}>a fixed number of bits</Term>
      <Svg>
        <g opacity={S.lin('bv', 14, 6)}>
          <path d={`M${X0 - 30},${MY - 70} L${X0 + 16 * 96 + 20},${MY - 30} M${X0 - 30},${MY + 92} L${X0 + 16 * 96 + 20},${MY + 52}`} stroke="#6b4a2b" strokeWidth={22} strokeLinecap="round" />
          {Array.from({length: 16}, (_, i) => {
            const b = 15 - i, h = 320 - i * 10;
            const on = b <= 7 ? (lo ? clamp01((gl * 7 + 8 - i) * 2 + 1) : 0) : (hi ? clamp01((gh * 7 - i) * 2 + 1) : 0);
            const mk = b <= 7 ? S.lin('l', 10) : S.lin('m', 10);
            const c = b <= 7 ? LO : HI;
            return <g key={i}><rect x={bx(i) - BW / 2} y={MY - h / 2 + 10} width={BW} height={h} rx={10} fill={mix(mix('#3a466f', c, mk * 0.3), c, on)} stroke={mix('#8792b8', '#ffffff', on)} strokeWidth={4} /><Tx x={bx(i)} y={MY + 24} s={34} mono c={on > 0.5 ? INK : '#fff'} wt={800}>{b}</Tx></g>;
          })}
        </g>
        {lo ? <g transform={`translate(${bx(pos)},${MY + 60 - tap * 60}) rotate(24)`}><rect x={-5} y={0} width={10} height={230} rx={5} fill="#d8c48c" /><circle r={25} fill={C.red} stroke="#fff" strokeWidth={4} /></g> : null}
      </Svg>
      {([['lo', 8, 'lsb', LO, 'least significant eight bits', 'l'], ['hi', 0, 'msb', HI, 'most significant eight bits', 'm']] as any[]).map(([k, i, n, c, d, q]) => (
        <React.Fragment key={n}>
          <Lb at={q} x={bx(i) - 42} y={918} w={756} center s={30} c={c} wt={700}><span style={{display: 'block', height: 5, background: c, borderRadius: 3, marginBottom: 8}} /><M>{n}</M>: {d}</Lb>
        </React.Fragment>
      ))}
      <Illus x={1660} y={990} />
    </>
  );
};

// ================================================================ S0507 A decal slid onto two helmets
const CONF = `[prover_modifiers]
prover = "CVC4"
driver = "my.drv"

[prover_modifiers]
prover = "Z3"
driver = "my.drv"`;
const Helmet: React.FC<{x: number; y: number; c: string; t: string}> = ({x, y, c, t}) => (
  <g transform={`translate(${x},${y})`}><path d="M-190,120 C-210,-90 -110,-190 10,-190 C130,-190 205,-100 200,40 L120,60 L110,130 H-160 Z" fill={c} stroke="#0b1020" strokeWidth={6} /><path d="M60,-60 C130,-70 190,-40 198,30 L110,56 C80,40 60,0 60,-60 Z" fill="#101a38" stroke="#dfe5f5" strokeWidth={5} /><path d="M-160,130 H110" stroke="#0b1020" strokeWidth={16} strokeLinecap="round" /><path d="M-120,-90 C-90,-140 -40,-160 0,-160" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.4} /><Tx x={-60} y={-62} s={56} c="#fff" wt={800}>{t}</Tx></g>
);
export const S0507: React.FC = () => {
  const S = useS();
  const n1 = S.lin('conf', 22, 4) * 2, n2 = S.lin('p1', 18), n3 = S.lin('p2', 18);
  const show = (n1 + n2 * 2 + n3 * 3) / 7; // the second header arrives with its own section
  const hy = 560, HXs = [1200, 1620];
  const decal = (k: string, tx: number, d: number) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 40, d + 22), o = S.lin(k, 8, d);
    const x0 = tx - 60, y0 = 850, x = lerp(x0, tx - 60, p), y = lerp(y0, hy + 46, p), sw = Math.sin(p * Math.PI * 2) * 26 * (1 - p);
    return (
      <g key={k} opacity={o}>
        <rect x={x0 - 130} y={y0 - 46} width={260} height={92} rx={8} fill="#e9eef9" stroke="#8792b8" strokeWidth={3} opacity={1 - p * 0.75} />
        <g transform={`translate(${x + sw},${y}) rotate(${sw * 0.3})`}><rect x={-104} y={-32} width={208} height={64} rx={12} fill={DRV} stroke="#6d4a1d" strokeWidth={4} /><Tx x={0} y={11} s={34} mono c={INK} wt={800}>my.drv</Tx></g>
      </g>
    );
  };
  return (
    <>
      <H color={RC}>Attach it, run it</H>
      <CC at="conf" x={100} y={240} s={32} w={620} code={CONF} lang="plain" tab="config" name="my.conf" show={show}
        marks={[{s: 'prover = "CVC4"', at: 'p1', d: 14}, {s: 'driver = "my.drv"', at: 'p1', d: 20}, {s: 'prover = "Z3"', at: 'p2', d: 14}, {s: 'driver = "my.drv"', n: 1, at: 'p2', d: 20}]} />
      <Svg>
        <g opacity={S.lin(0, 14)}><rect x={970} y={hy + 138} width={870} height={26} rx={6} fill="#8f6a41" /><path d={`M1030,${hy + 164} v46 M1780,${hy + 164} v46`} stroke="#6b4a2b" strokeWidth={18} />
          <Helmet x={HXs[0]} y={hy} c="#3f6fc4" t="CVC4" /><Helmet x={HXs[1]} y={hy} c="#8a4fc0" t="Z3" /></g>
        {decal('p1', HXs[0], 14)}{decal('p2', HXs[1], 14)}
      </Svg>
      <Cmd at="run" x={100} y={690} s={30} text="why3 --extra-config=my.conf prove myfile.mlw" marks={[{s: '--extra-config=my.conf', at: 'run', d: 30}]} style={{zIndex: 3}} />
      <Lb at="run" d={30} x={104} y={784} s={28} c={C.slate}>any command accepts it</Lb>
      <In at="now" x={1290} y={318} from="pop"><div style={{background: W.unknown, color: INK, fontFamily: FONT, fontWeight: 800, fontSize: 34, padding: '8px 20px', borderRadius: 10, transform: 'rotate(5deg)', border: '3px solid #7a5310'}}>now cvc5</div></In>
      <Illus x={100} y={966} />
    </>
  );
};

// ================================================================ S0508 / S0509 sixteen light switches
const SW = {x: 190, y: 330, w: 84, g: 12, grp: 22};
const swx = (i: number) => SW.x + i * (SW.w + SW.g) + Math.floor(i / 4) * SW.grp; // left edge of switch i (bit 15 - i)
const Switch: React.FC<{x: number; y: number; v: number; c?: string}> = ({x, y, v, c = C.gold}) => (
  <g transform={`translate(${x},${y})`}><rect width={SW.w} height={168} rx={14} fill="#dfe4f3" stroke="#8792b8" strokeWidth={4} /><rect x={20} y={22} width={SW.w - 40} height={86} rx={8} fill="#9aa3bf" />
    <rect x={14} y={v ? 18 : 62} width={SW.w - 28} height={50} rx={9} fill={v ? c : '#5a6488'} stroke="#39446d" strokeWidth={3} /><Tx x={SW.w / 2} y={154} s={38} mono c="#1c2442" wt={800}>{v}</Tx></g>
);
const Plate: React.FC<{children?: React.ReactNode; y?: number}> = ({children, y = SW.y}) => (
  <g><rect x={SW.x - 34} y={y - 78} width={swx(15) + SW.w - SW.x + 68} height={280} rx={24} fill="#1b2446" stroke="#55618c" strokeWidth={5} />
    {BITS.map((_, i) => <Tx key={i} x={swx(i) + SW.w / 2} y={y - 24} s={28} mono c={C.dim}>{15 - i}</Tx>)}{children}</g>
);
export const S0508: React.FC = () => (
  <>
    <H color={RC}>Your turn</H>
    <Svg><Plate>{BITS.map((v, i) => <Switch key={i} x={swx(i)} y={SW.y} v={v} />)}</Plate></Svg>
    <Lb at="q" x={190} y={620} s={52} mono wt={700}><span style={{color: HI}}>msb</span> = ____ ____</Lb>
    <Lb at="q" x={190} y={720} s={52} mono wt={700}><span style={{color: LO}}>lsb</span> = ____ ____</Lb>
    <Lb at={0} d={10} x={190} y={850} s={30} c={C.slate}><M c={HI}>msb</M>: the most significant eight bits · <M c={LO}>lsb</M>: the least significant eight</Lb>
    <Ring x={1500} y={700} r={84} />
    <Illus x={1660} y={966} />
  </>
);
export const S0509: React.FC = () => {
  const S = useS();
  const p = S.ease('shift', 40, 10);
  const D = (swx(8) - swx(0)) * p; // eight places
  const PX = SW.x - 34, FW = swx(15) + SW.w - SW.x + 68, FH = 186;
  const hiOn = S.lin('m', 12), loOn = S.lin('l', 12);
  const moved = p >= 0.98;
  return (
    <>
      <H color={RC}>The high byte and the low byte</H>
      <Svg>
        <Plate>
          {/* what the sliding block leaves behind, and what it covers */}
          {BITS.map((v, i) => i < 8 ? <Switch key={i} x={swx(i)} y={SW.y} v={0} /> : <Switch key={i} x={swx(i)} y={SW.y} v={v} c={mix('#ffcf5c', LO, loOn)} />)}
        </Plate>
      </Svg>
      {/* the high byte, sliding as one block */}
      <Fx x={PX} y={SW.y - 9} w={FW} h={FH} effects={[xyTranslate({x: D, y: 0})]}>
        <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={34 - 10} y={2} width={swx(7) + SW.w - SW.x + 20} height={FH - 4} rx={18} fill={p > 0 ? '#4a3418' : '#1b2446'} stroke={HI} strokeWidth={5} strokeOpacity={hiOn} />
          {BITS.slice(0, 8).map((v, i) => <Switch key={i} x={swx(i) - PX} y={9} v={v} c={mix('#ffcf5c', HI, hiOn)} />)}
        </svg>
      </Fx>
      <Lb at="m" x={190} y={560} s={46} mono wt={700}><span style={{color: HI}}>msb</span> = {MSB}</Lb>
      <Lb at="l" x={swx(8)} y={560} s={46} mono wt={700}><span style={{color: LO}}>lsb</span> = {LSB}</Lb>
      <Svg>{S.on('shift', 10) ? <g opacity={S.lin('shift', 12, 10)}><path d={`M${swx(3)},648 H${lerp(swx(3) + 30, swx(11), p)}`} stroke={HI} strokeWidth={6} /><path d={`M${lerp(swx(3) + 30, swx(11), p) + 4},648 l-22,-13 v26 Z`} fill={HI} /></g> : null}</Svg>
      <Lb at="shift" d={46} x={190} y={672} s={34} wt={700} c={HI}><M>msb</M> = value shifted right by 8</Lb>
      {moved ? <Lb at="shift" d={50} x={swx(8)} y={672} s={30} c={C.slate}>left half is now <M c={C.text}>0000 0000</M></Lb> : null}
      <In at="sees" x={190} y={770} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 30, color: C.text}}><span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, background: W.code, border: `3px solid ${W.proved}`, borderRadius: 12, padding: '10px 24px'}}>((_ extract 15 8) b)</span><GoalChip name="built in: it can reason about the bits" status="proved" size={28} style={{fontFamily: FONT}} /></div>
      </In>
      <In at="stay" x={190} y={876} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 30, color: C.text}}><span style={{position: 'relative', fontFamily: MONO, fontSize: 40, fontWeight: 700, background: W.code, border: `3px solid ${C.line}`, borderRadius: 12, padding: '10px 24px', opacity: 0.6}}>(msb b)<span style={{position: 'absolute', left: 16, right: 16, top: '50%', height: 5, background: W.invalid}} /></span><GoalChip name="unknown function" status="unknown" size={28} style={{fontFamily: FONT}} /></div>
      </In>
      <Illus x={1660} y={966} />
    </>
  );
};

// ================================================================ S0601 The bracelet and the plume, called back
export const S0601: React.FC = () => {
  const S = useS();
  const sw = useSwing(), ks = CHARMS.map(c => c.k);
  const lab: Record<string, string> = {press: 'as OCaml', ladle: 'one symbol or its whole closure', shell: 'functors from scopes', blank: 'a few lines of your own', radio: 'for the provers'};
  const draw = S.ease(0, 60, 4);
  return (
    <>
      <Svg>
        <g opacity={0.8}>{plume('M120,640 C260,250 900,70 1660,190', draw, 1900, 24)}</g>
        {draw > 0.97 ? <g transform="translate(1745,203) rotate(98) scale(0.42)" opacity={S.lin(0, 12, 50)}><g><path d="M-60,120 L-110,260 L-60,220 Z M60,120 L110,260 L60,220 Z" fill={DRV} /><path d="M-60,90 Q-60,36 0,0 Q60,36 60,90 V230 H-60 Z" fill="#dfe5f5" stroke="#39446d" strokeWidth={6} /><path d="M-58,70 Q-42,30 0,0 Q42,30 58,70 Z" fill={C.red} /></g></g> : null}
        <Bracelet x0={190} x1={1730} y={400} sag={70} scale={1.7} lit={ks.map(k => S.ease(k, 12))} swing={ks.map(k => sw(k, 10, 46))} />
      </Svg>
      {CHARMS.map((c, i) => <Lb key={c.k} at={c.k} d={6} x={190 + 1540 * (0.1 + i * 0.2) - 145} y={730} w={290} s={30} wt={800} center c={c.c}>{lab[c.k]}</Lb>)}
      <In at="blank" d={24} x={0} y={860} w={1920} from="up"><T s={84} w={800} center lh={1}>Proved, then compiled.</T></In>
      <Illus x={100} y={966} />
    </>
  );
};
