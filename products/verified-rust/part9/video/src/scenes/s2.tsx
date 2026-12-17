// Scenes for section 2: What a value is
import React from 'react';
import {C, M, FONT, MONO, H, In, Svg, Arrow, rgba, useS, interpolate, CL} from '../kit';
import {Mark, CodeCard} from '../verus';
import {Illus} from '../fx';
import {Corner, Lb, IntLine, Seg, Tick, Bead, Err, Cap, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- F04 Values as points
const LY = 330;
const vx = (v: number) => (v <= 255 ? 220 + (v / 255) * 250 : 470 + ((v - 255) / (0x10ffff - 255)) * 1230);
const HOLE = [1180, 1290];
const zx = (v: number) => 400 + ((v - 40) / 30) * 1100;
export const F04: React.FC = () => {
  const S = useS();
  const u8 = S.ease('6.6s', 18), ch = S.ease('s1', 24);
  const punchDown = S.ease('17.0s', 8), punchUp = S.ease('17.0s', 14, 10);
  const punched = S.on('17.0s', 8);
  const py = lerp(150, 262, punchDown) - (punched ? 150 * punchUp : 0);
  const zoom = S.ease('s2', 16);
  const tk = S.sp('20.1s', 6);
  const slide = S.on('24.0s') ? 0.5 + 0.45 * Math.sin((S.f - S.at('24.0s')) / 9) : 0.5;
  // the 65 bead: lifts onto the char line in spec; bounces back in exec
  const lift = S.ease('28.8s', 18);
  const bounce = S.on('33.6s') ? Math.sin(clamp01((S.f - S.at('33.6s')) / 18) * Math.PI) : 0;
  const beadY = lerp(640, 520, lift);
  const s4 = S.on('s4');
  const glass = 1 - S.lin('39.4s', 18);
  return (
    <>
      <H color={C.violet}>Values as points</H>
      <Svg>
        <IntLine x0={140} x1={1780} y={LY} />
        <Tick x={vx(0)} y={LY} t="0" />
        <Seg a={vx(0)} b={vx(255)} y={LY} p={u8} c={C.blue} />
        {u8 > 0 ? <text x={vx(255)} y={LY + 44} textAnchor="middle" fill={C.blue} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={u8}>255</text> : null}
        {ch > 0 ? (
          punched ? (
            <>
              <Seg a={vx(0)} b={HOLE[0]} y={LY - 28} c={C.violet} />
              <Seg a={HOLE[1]} b={vx(0x10ffff)} y={LY - 28} c={C.violet} />
            </>
          ) : <Seg a={vx(0)} b={vx(0x10ffff)} y={LY - 28} p={ch} c={C.violet} />
        ) : null}
        {ch > 0 ? <text x={vx(0x10ffff)} y={LY + 44} textAnchor="end" fill={C.violet} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={ch}>0x10FFFF</text> : null}
        {S.on('17.0s') && punchUp < 1 ? (
          <g>
            <rect x={HOLE[0] - 10} y={py - 120} width={HOLE[1] - HOLE[0] + 20} height={120} rx={10} fill="#4a5160" stroke={C.slate} strokeWidth={3} />
            {punched ? <rect x={HOLE[0]} y={py + 2} width={HOLE[1] - HOLE[0]} height={14} rx={7} fill={C.violet} /> : null}
          </g>
        ) : null}
        {/* the zoomed char line */}
        {zoom > 0 ? (
          <g opacity={zoom}>
            <line x1={400} y1={520} x2={1500} y2={520} stroke={C.violet} strokeWidth={6} />
            {[48, 57].map(v => <g key={v} transform={`translate(0 ${(1 - tk) * -40})`} opacity={tk}><Tick x={zx(v)} y={520} t={v === 48 ? "48 '0'" : "57 '9'"} c={C.gold} /></g>)}
            {S.on('22s') ? <Bead x={lerp(zx(49), zx(56), slide)} y={520} c={C.gold} t="c" /> : null}
          </g>
        ) : null}
        {S.on('s3') ? (
          <g opacity={S.lin('s3', 12) * (s4 ? 1 - S.lin('s4', 10) : 1)}>
            <line x1={400} y1={640} x2={1500} y2={640} stroke={C.blue} strokeWidth={6} />
            <text x={1520} y={648} fill={C.blue} fontFamily={MONO} fontSize={24} fontWeight={700}>u16</text>
            <Tick x={zx(65)} y={640} t="65" c={C.blue} />
            <Bead x={zx(65)} y={S.on('33.6s') ? 640 - 70 * bounce : beadY} c={lift >= 1 && !S.on('33.6s') ? C.green : C.blue} t={lift > 0.95 && !S.on('33.6s') ? "'A'" : undefined} />
            {lift > 0.95 ? <Bead x={zx(65)} y={520} c={C.green} t="'A'" /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb x={vx(0) + 10} y={LY + 50} s={24} c={C.blue} at="6.6s" w={700}>u8: 0 to 255</Lb>
      <Lb x={600} y={LY - 84} s={24} c={C.violet} at="s1" w={700}>char: a Unicode scalar value</Lb>
      <Illus x={1000} y={LY - 86} t="not to scale" at="s1" />
      <Lb x={HOLE[0] - 80} y={LY + 50} s={24} c={C.amber} at="17.0s" d={10} w={700}>0xD800–0xDFFF surrogates: not chars</Lb>
      <Illus x={HOLE[0] + 240} y={LY - 160} t="illustration" at="17.0s" />
      {zoom > 0 ? <Lb x={1520} y={506} s={24} c={C.violet} w={700} at="s2">char</Lb> : null}
      <Lb x={zx(49)} y={570} s={28} mono at="24.0s"><span style={{color: C.gold}}>{"'0' <= c <= '9'"}</span></Lb>
      <Corner blink={1} at="20.1s" />
      {/* the two casts, then Box and & */}
      <CodeCard x={300} y={700} w={600} s={26} at="28.8s" out="s4" lines={[{t: "(65u16 as char) == 'A'", m: 's'}]} gut />
      <Mark x={920} y={708} kind="ok" at="28.8s" d={10} out="s4" />
      <CodeCard x={1010} y={700} w={600} s={26} at="33.6s" out="s4" lines={[{t: 'x as char        // x: u16', m: 'e'}]} gut />
      <Err x={1010} y={790} s={22} at="33.6s" d={14} out="s4" head="error[E0604]" msg="only `u8` can be cast as `char`, not `u16`" />
      {s4 ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={460} y={640} width={200} height={130} rx={14} fill={rgba('#cfe8ff', 0.12 * glass)} stroke={rgba('#cfe8ff', 0.8 * glass)} strokeWidth={4} />
            <rect x={1160} y={665} width={220} height={80} rx={40} fill="none" stroke={rgba(C.blue, 0.9 * glass)} strokeWidth={5} />
            <Bead x={560} y={705} c={C.gold} r={22} />
            <Bead x={1270} y={705} c={C.gold} r={22} />
          </svg>
          <Lb x={480} y={600} s={24} mono c={C.text} at="37.8s" out="39.8s">Box::new(x)</Lb>
          <Lb x={1180} y={620} s={24} mono c={C.blue} at="37.8s" out="39.8s">{'&  (x: &u64)'}</Lb>
          <Lb x={550} y={600} s={26} mono c={C.gold} at="39.8s">x</Lb>
          <Lb x={1260} y={600} s={26} mono c={C.gold} at="39.8s">y</Lb>
          <Lb x={360} y={800} s={26} mono at="39.4s"><span style={{color: C.text}}>{'*Box::new(x) == x  ·  Box::new(x) == Box::new(x)  ·  x == y'}</span></Lb>
          <Lb x={360} y={846} s={24} c={C.green} at="39.4s" d={8} w={700}>all verify: 3 verified, 0 errors</Lb>
          <Illus x={1500} y={640} t="illustration" at="37.8s" />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 Two references to one thing
const BOXX = 1160, BOXY = 270;
const Envelope: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g opacity={o}>
    <rect x={x} y={y - 22} width={66} height={44} rx={4} fill="#f3efe6" stroke="#8a7d5f" strokeWidth={2} />
    <path d={`M${x},${y - 22} L${x + 33},${y + 2} L${x + 66},${y - 22}`} fill="none" stroke="#8a7d5f" strokeWidth={2} />
  </g>
);
export const F05: React.FC = () => {
  const S = useS();
  const wrote = S.on('29.4s', 10);
  const a1 = {x1: 380, y1: 330, x2: BOXX - 8, y2: 335};
  const a2 = {x1: 380, y1: 470, x2: BOXX - 8, y2: 375};
  const g1 = S.ease('s1', 16), g2 = S.ease('10.7s', 18);
  const env = S.lin('17.7s', 12), ser = S.lin('21.0s', 12);
  const frame = (i: number, t: string, v: string, k: string) => (
    <In key={i} at={k} x={430 + i * 330} y={620} w={280} h={150} from="left">
      <div style={{position: 'absolute', inset: 0, background: '#0b0c10', border: `3px solid ${C.slate}`, borderRadius: 6}} />
      {[0, 1, 2, 3, 4, 5].map(j => <div key={j} style={{position: 'absolute', left: 14 + j * 44, top: 6, width: 22, height: 12, borderRadius: 3, background: rgba(C.slate, 0.5)}} />)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{t}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{v}</div>
    </In>
  );
  return (
    <>
      <H color={C.violet}>Two references to one thing</H>
      <div style={{position: 'absolute', left: BOXX, top: BOXY, width: 220, height: 160, borderRadius: 16, border: `4px solid ${C.blue}`, background: rgba(C.blue, 0.1), fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '152px'}}>a: {wrote ? <span style={{color: C.gold}}>30</span> : '0'}</div>
      <Svg>
        <Arrow {...a1} at="3.9s" color={C.violet} w={6} />
        <Arrow {...a2} at="3.9s" d={4} color={C.violet} w={6} />
        {S.on('s1') && !S.on('10.7s') ? <line x1={a1.x1} y1={a1.y1 + 60 * (1 - g1)} x2={a1.x2} y2={a1.y2 + 60 * (1 - g1)} stroke={rgba(C.violet, 0.45)} strokeWidth={14} strokeLinecap="round" /> : null}
        {S.on('10.7s') && !S.on('17.7s') ? <line x1={lerp(a2.x1, a1.x1, g2)} y1={lerp(a2.y1, a1.y1, g2)} x2={a1.x2} y2={lerp(a2.y2, a1.y2, g2)} stroke={rgba(C.violet, 0.45)} strokeWidth={14} strokeLinecap="round" /> : null}
        <Envelope x={620} y={333} o={env} />
        <Envelope x={620} y={430} o={env} />
        {env > 0 ? <><text x={653} y={300} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontSize={24} fontWeight={700} opacity={env}>final</text><text x={653} y={480} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontSize={24} fontWeight={700} opacity={env}>final</text></> : null}
        {ser > 0 ? (
          <>
            <text x={880} y={322} fill={C.teal} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={ser} transform="rotate(0.4 880 322)">borrow 1</text>
            <text x={880} y={392} fill={C.orange} fontFamily={MONO} fontSize={24} fontWeight={700} opacity={ser} transform="rotate(-7 880 392)">borrow 2</text>
          </>
        ) : null}
        {/* the == brackets over the filmstrip */}
        {S.on('29.4s', 20) ? (
          <g>
            <path d="M570,606 V590 H900 V606" fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('29.4s', 10, 20)} />
            <path d="M570,784 V800 H1230 V784" fill="none" stroke={C.red} strokeWidth={4} opacity={S.lin('29.4s', 10, 30)} />
          </g>
        ) : null}
      </Svg>
      <Lb x={200} y={312} s={30} mono c={C.violet} at="3.9s">a_ref1</Lb>
      <Lb x={200} y={452} s={30} mono c={C.violet} at="3.9s" d={4}>a_ref2</Lb>
      <Lb x={1420} y={286} s={26} mono at="s1"><span style={{color: C.text}}>a_ref1 == a_ref1</span></Lb>
      <Mark x={1700} y={274} kind="ok" s={46} at="s1" d={12} />
      <Lb x={1420} y={366} s={26} mono at="10.7s"><span style={{color: C.text}}>a_ref1 == a_ref2</span></Lb>
      <Mark x={1700} y={354} kind="bad" s={46} at="14.1s" />
      <Lb x={1420} y={412} s={24} c={C.red} at="14.1s">assertion failed</Lb>
      <Illus x={880} y={470} t="illustration" at="21.0s" />
      {frame(0, 'snapshot1', 'a: 0', 's3')}
      {frame(1, 'snapshot2', 'a: 0', 's3')}
      {frame(2, 'snapshot3', 'a: 30', '29.4s')}
      <Lb x={720} y={560} s={26} mono c={C.green} at="29.4s" d={20}>==</Lb>
      <Lb x={1270} y={784} s={26} mono c={C.red} at="29.4s" d={30}>{'!=  (assertion failed)'}</Lb>
      <Lb x={1440} y={640} s={26} mono c={C.gold} at="29.4s">*a_ref = 30</Lb>
      <Cap at="35.0s" y={860} c={C.violet}>For &amp;mut, equal means the same borrow, unchanged.</Cap>
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F06 Equal when running, not when proving
const PC = [{x: 240, n: 'x', prov: C.teal}, {x: 1280, n: 'y', prov: '#ff7aa8'}];
const NX = 960, NY = 470;
export const F06: React.FC = () => {
  const S = useS();
  const low = S.on('4.6s') ? S.lin('4.6s', 10) : 0;
  const top = S.lin('11.4s', 10);
  const ang = S.on('11.4s') ? lerp(0, 38, S.ease('11.4s', 18)) + Math.sin(S.f / 3) * 2 * top : lerp(-40, 0, S.ease('4.6s', 22));
  const fin = S.on('34.4s') ? S.lin('34.4s', 12) : 0;
  const dimO = 1 - 0.6 * fin;
  const addrLit = S.on('9.3s');
  const mem = S.lin('18.6s', 14);
  const str = S.on('s2');
  const needleCol = S.on('11.4s') ? C.red : S.on('4.6s') ? C.green : C.dim;
  return (
    <>
      <H color={C.violet}>Equal when running, not when proving</H>
      {PC.map((p, i) => (
        <div key={p.n} style={{position: 'absolute', left: p.x, top: 250, width: 400, height: 230, opacity: 1}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#111318', border: `3px solid ${C.blue}`}} />
          <div style={{position: 'absolute', left: 20, top: 12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue}}>{p.n}: *mut u8</div>
          <div style={{position: 'absolute', left: 20, top: 62, width: 250, height: 44, borderRadius: 8, background: rgba(p.prov, 0.75), opacity: dimO, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.bg, lineHeight: '44px', paddingLeft: 12}}>provenance</div>
          <div style={{position: 'absolute', left: 20, top: 116, fontFamily: MONO, fontSize: 26, color: C.text, opacity: dimO}}>metadata: ()</div>
          <div style={{position: 'absolute', left: 20, top: 164, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: addrLit ? C.green : C.text, background: addrLit ? rgba(C.green, 0.14 + 0.2 * fin) : undefined, borderRadius: 6, padding: '0 8px'}}>addr: 0x1000</div>
        </div>
      ))}
      <Svg>
        {/* the two staves, one beside each card */}
        {[{x: 660, i: 0}, {x: 1180, i: 1}].map(({x, i}) => (
          <g key={i} opacity={dimO}>
            {[0, 1, 2].map(k => <line key={k} x1={x} y1={284 + k * 52} x2={x + 80} y2={284 + k * 52} stroke={C.dim} strokeWidth={2} />)}
            {/* top note: provenance; middle: metadata; bottom: addr */}
            <circle cx={x + 40} cy={284} r={13} fill={PC[i].prov} opacity={0.35 + 0.65 * top} />
            <circle cx={x + 40} cy={336} r={13} fill={C.text} opacity={0.35 + 0.65 * low} />
            <circle cx={x + 40} cy={388} r={13} fill={C.text} opacity={0.35 + 0.65 * low} />
          </g>
        ))}
        {/* the beating between the two provenance notes */}
        {top > 0 ? <path d={Array.from({length: 22}, (_, k) => `${k ? 'L' : 'M'}${760 + k * 19},${284 + (k % 2 ? -1 : 1) * 12 * Math.sin(S.f / 2 + k)}`).join(' ')} stroke={C.red} strokeWidth={3} fill="none" opacity={top * dimO} /> : null}
        {/* the tuning needle */}
        <g opacity={dimO}>
          <path d={`M${NX - 110},${NY - 40} A130,130 0 0 1 ${NX + 110},${NY - 40}`} fill="none" stroke={C.line} strokeWidth={8} />
          <line x1={NX} y1={NY - 140} x2={NX} y2={NY - 116} stroke={C.green} strokeWidth={4} />
          <line x1={NX} y1={NY + 20} x2={NX + Math.sin(ang * Math.PI / 180) * 140} y2={NY + 20 - Math.cos(ang * Math.PI / 180) * 140} stroke={needleCol} strokeWidth={6} strokeLinecap="round" />
          <circle cx={NX} cy={NY + 20} r={12} fill={needleCol} />
        </g>
        {/* memory behind the cards */}
        {mem > 0 && !str ? (
          <g opacity={mem}>
            {Array.from({length: 12}, (_, k) => <rect key={k} x={420 + k * 90} y={650} width={84} height={50} rx={6} fill={rgba(C.slate, 0.15)} stroke={C.line} strokeWidth={2} />)}
            <rect x={414} y={644} width={456} height={62} rx={10} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 6" />
            <rect x={1044} y={644} width={456} height={62} rx={10} fill="none" stroke="#ff7aa8" strokeWidth={4} strokeDasharray="10 6" />
            <line x1={440} y1={340} x2={500} y2={644} stroke={C.teal} strokeWidth={2} strokeDasharray="5 6" />
            <line x1={1480} y1={340} x2={1420} y2={644} stroke="#ff7aa8" strokeWidth={2} strokeDasharray="5 6" />
          </g>
        ) : null}
      </Svg>
      <Lb x={NX - 200} y={NY + 50} s={26} mono at="4.6s" width={400} center><span style={{color: C.blue}}>let b = x == y;</span><span style={{color: C.green}}>  // true</span></Lb>
      <Lb x={680} y={NY + 92} s={24} mono at="9.3s"><span style={{color: C.text}}>assert(x.addr() == y.addr());</span></Lb>
      <Mark x={1130} y={NY + 86} s={40} kind="ok" at="9.3s" d={6} />
      <Lb x={680} y={NY + 130} s={24} mono at="11.4s"><span style={{color: C.text}}>assert(x == y);</span></Lb>
      <Mark x={940} y={NY + 124} s={40} kind="bad" at="11.4s" d={10} />
      <Lb x={1000} y={NY + 134} s={24} c={C.red} at="11.4s" d={10}>1 verified, 1 errors</Lb>
      <Lb x={420} y={714} s={24} c={C.dim} at="18.6s" out="s2">memory each pointer may touch</Lb>
      <Illus x={240} y={208} t="illustration: chords, needle, stripes" at="4.6s" />
      {/* strings: opaque cards with an @ window */}
      {str ? ['a', 'b'].map((n, i) => (
        <In key={n} at="s2" d={i * 4} x={i ? 1180 : 420} y={690} w={320} h={150}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#3a404d', border: `3px solid ${C.slate}`, opacity: dimO}} />
          <div style={{position: 'absolute', left: 16, top: 10, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{n}: &amp;str</div>
          <div style={{position: 'absolute', left: 60, top: 60, width: 200, height: 70, borderRadius: 10, background: '#0b0c10', border: `3px solid ${C.gold}`, boxShadow: fin ? `0 0 ${20 * fin}px ${C.gold}` : undefined, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.gold, lineHeight: '64px', textAlign: 'center'}}>@ "hi"</div>
        </In>
      )) : null}
      <Lb x={790} y={712} s={26} mono at="26.5s" width={340} center><span style={{color: C.green}}>{'a@ =~= b@ ✓'}</span></Lb>
      <Lb x={790} y={770} s={26} mono at="29.0s" width={340} center dim="34.4s"><span style={{color: C.red}}>{'a == b ✗'}</span></Lb>
      <Lb x={760} y={870} s={28} c={C.gold} w={800} at="34.4s">compare what you can see: the address, or the view</Lb>
      <Corner />
    </>
  );
};
