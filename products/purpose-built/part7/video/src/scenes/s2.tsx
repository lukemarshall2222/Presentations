// Scenes for section 2: Bitwise operators (S2-1 … S2-4)
import React from 'react';
import {C, MONO, FONT, rgba, useS, In, H, Svg, Ring, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Draw, lerp, clamp01, mix, txt, StopRow, cellL, rowW, Ok, No, WOOD, PIPE, bitsOf, hex2} from '../motifs';

// a chip that turns from one text into another on a key
const Turn: React.FC<{at: number | string; k: string; x: number; y: number; a: React.ReactNode; b: React.ReactNode; s?: number; ca?: string; cb?: string}> = ({at, k, x, y, a, b, s = 32, ca = C.lilac, cb = C.green}) => {
  const S = useS();
  const t = S.ease(k, 12);
  return (
    <In at={at} x={x} y={y} from="pop">
      <span style={{display: 'inline-flex', gap: 12, alignItems: 'center'}}>
        <Pill c={ca} s={s} mono>{a}</Pill>
        <span style={{...txt(s, 700, C.dim), opacity: t}}>→</span>
        <span style={{opacity: t, transform: `scale(${0.7 + 0.3 * t})`, display: 'inline-block'}}><Pill c={cb} s={s}>{b}</Pill></span>
      </span>
    </In>
  );
};

// one organ key, local SVG; down 0..1, sound 0..1 (gold)
const Key: React.FC<{x: number; y: number; w?: number; h?: number; down: number; sound: number}> = ({x, y, w = 64, h = 190, down, sound}) => (
  <g transform={`translate(0,${8 * down})`}>
    <rect x={x - w / 2} y={y} width={w} height={h} rx={8} fill={sound > 0 ? mix('#e9e4da', C.gold, sound) : mix('#e9e4da', '#b9b4aa', down)} stroke={WOOD} strokeWidth={3} />
    {sound > 0 ? <circle cx={x} cy={y - 26} r={10 + 6 * sound} fill={rgba(C.gold, 0.8 * sound)} /> : null}
  </g>
);

// S2-1: one key against an eight-key chord
export const F06: React.FC = () => {
  const S = useS();
  const RX = 1080, CS = 62, G = 10, NG = 20;
  const kx = (i: number) => cellL(RX, 8, CS, G, NG, i) + CS / 2;
  const A = 0xF0, B = 0xAA, R = A & B;
  const chord1 = S.lin('25.28s', 5);
  const answer = S.lin('26.72s', 8);
  const chord2 = S.lin('36.64s', 5) * (1 - S.lin('36.64s', 10, 40));
  const down = Math.max(chord1 * (1 - S.lin('29.36s', 8)), chord2);
  const snd = (i: number) => (((R >> i) & 1) ? Math.max(answer * (1 - S.lin('29.36s', 10, 10)), chord2) : 0);
  const collapse = S.ease('13.84s', 14);
  const one = S.lin('32.24s', 5) * (1 - S.lin('32.24s', 10, 40));
  return (
    <>
      <H color={C.lilac} at="0.20s">Logical or bitwise?</H>
      {/* left: logical */}
      <Lb at="3.52s" x={100} y={250} s={26} c={C.dim} wt={700}>LOGICAL</Lb>
      <In at="3.52s" x={100} y={292} from="left"><span style={{display: 'flex', gap: 18}}>{['&&', '||', '!'].map(o => <Pill key={o} c={C.blue} s={40} mono>{o}</Pill>)}</span></In>
      <Turn at="7.04s" k="7.04s" x={100} y={390} a="0" b="false" ca={C.lilac} cb={C.red} />
      <Turn at="8.64s" k="9.10s" x={100} y={462} a="1" b="true" s={28} />
      <Turn at="8.64s" k="9.30s" x={330} y={462} a="7" b="true" s={28} />
      <Turn at="8.64s" k="9.50s" x={560} y={462} a="0xA0" b="true" s={28} />
      {/* a && b */}
      <Lb at="11.12s" x={100} y={560} s={52} c={C.text} mono>a {mo2('&&')} b</Lb>
      <div style={{position: 'absolute', left: 100, top: 650, opacity: S.lin('11.12s', 10), display: 'flex', gap: 40}}>
        {[['a', '0xF0'], ['b', '0xAA']].map(([n, v]) => (
          <div key={n} style={{width: 260, height: 60, position: 'relative'}}>
            <div style={{position: 'absolute', opacity: 1 - collapse, ...txt(36, 700, C.text, true)}}>{n} = <span style={{color: C.lilac}}>{v}</span></div>
            <div style={{position: 'absolute', left: 30, opacity: collapse, transform: `scale(${0.6 + 0.4 * collapse})`}}><Pill c={C.green} s={32}>true</Pill></div>
          </div>
        ))}
      </div>
      <Lb at="15.68s" x={100} y={740} s={40} c={C.text}>⇒ <Pill c={C.green} s={36}>true</Pill></Lb>
      {/* s3: one key, one note */}
      <Svg>
        {S.on('32.24s') ? <g opacity={S.lin('32.24s', 8)}><Key x={560} y={780} w={70} h={170} down={one} sound={one} /></g> : null}
      </Svg>
      <Lb at="32.24s" x={620} y={830} s={34} c={C.gold} wt={700}>one note:</Lb>
      <Lb at="32.24s" x={620} y={876} s={34} c={C.text} wt={700}>zero or not?</Lb>
      {/* right: bitwise, the chord */}
      <Lb at="16.80s" x={RX - 120} y={250} s={26} c={C.dim} wt={700}>BITWISE</Lb>
      <StopRow x={RX} y={300} n={8} cs={CS} gap={G} ng={NG} d={bitsOf(A)} o={S.lin('21.12s', 10)} />
      <Lb at="21.12s" x={RX - 120} y={312} s={30} c={C.lilac} mono>0xF0</Lb>
      <StopRow x={RX} y={390} n={8} cs={CS} gap={G} ng={NG} d={bitsOf(B)} o={S.lin('22.72s', 10)} />
      <Lb at="22.72s" x={RX - 150} y={402} s={30} c={C.lilac} mono><span style={{color: C.text}}>&amp;</span> 0xAA</Lb>
      <Svg>
        {S.on('16.80s') ? (
          <g opacity={S.lin('16.80s', 10)}>
            <rect x={RX - 24} y={500} width={rowW(8, CS, G, NG) + 48} height={230} rx={14} fill={rgba(WOOD, 0.2)} stroke={WOOD} strokeWidth={3} />
            {Array.from({length: 8}, (_, i) => <Key key={i} x={kx(i)} y={520} down={down} sound={snd(i)} />)}
          </g>
        ) : null}
      </Svg>
      <Illus x={RX + rowW(8, CS, G, NG) - 140} y={740} at="16.80s" />
      <StopRow x={RX} y={800} n={8} cs={CS} gap={G} ng={NG} d={bitsOf(R)} o={S.lin('29.36s', 10)} hex={S.on('29.36s') ? '0xA0' : undefined} hexS={32} />
      <Lb at="36.64s" x={RX} y={890} s={32} c={C.gold} wt={700}>eight notes: one per column</Lb>
    </>
  );
};
const mo2 = (t: string) => <span style={{color: C.blue}}>{t}</span>;

// S2-2: four 2×2 rule tiles that fill, then become a legend
const OPS = [
  {op: '&', key: 's1', fill: '6.64s', on: [0, 0, 0, 1], word: 'both', wk: '39.28s', ex: ['0x01', '0x03', '0x01'], a: 0x01, b: 0x03, r: 0x01, ek: '8.72s', rk: '11.52s'},
  {op: '|', key: 's2', fill: '14.32s', on: [0, 1, 1, 1], word: 'either', wk: '39.92s', ex: ['0x01', '0x02', '0x03'], a: 0x01, b: 0x02, r: 0x03, ek: '16.00s', rk: '18.64s'},
  {op: '^', key: 's3', fill: '22.76s', on: [0, 1, 1, 0], word: 'exactly one', wk: '40.56s', ex: ['0x01', '0x03', '0x02'], a: 0x01, b: 0x03, r: 0x02, ek: '25.00s', rk: '27.84s'},
];
export const F07: React.FC = () => {
  const S = useS();
  const leg = S.ease('39.28s', 20);
  const TW = 330, TXS = [140, 560, 980, 1400];
  const ty = lerp(250, 640, leg), ts = lerp(1, 0.6, leg);
  const restO = 1 - S.ease('39.28s', 10);
  const flip = S.ease('29.76s', 14);
  const intG = S.ease('36.56s', 16);
  return (
    <>
      <H color={C.lilac} at="0.20s">The four bitwise operators</H>
      {/* tiles */}
      {[0, 1, 2, 3].map(t => {
        const x = lerp(TXS[t], 300 + t * 360, leg);
        const o = OPS[t];
        const cells = t < 3 ? ['00', '01', '10', '11'] : ['0', '1'];
        return (
          <In key={t} at="0.56s" d={t * 3} x={x} y={ty} w={TW} from="pop">
            <div style={{transform: `scale(${ts})`, transformOrigin: '0 0', width: TW}}>
              <div style={{borderRadius: 18, border: `3px solid ${rgba(C.lilac, 0.7)}`, background: C.panel, padding: 14}}>
                <div style={{textAlign: 'center', ...txt(56, 800, C.text, true), marginBottom: 8}}>{t < 3 ? o.op : '~'}</div>
                <div style={{display: 'grid', gridTemplateColumns: t < 3 ? '1fr 1fr' : '1fr 1fr', gap: 10, height: t < 3 ? 230 : 230}}>
                  {cells.map((c, k) => {
                    let f = 0;
                    if (t < 3) f = o.on[k] ? S.ease(o.fill, 8, k * 2) : 0;
                    else f = k === 1 ? 1 - flip : flip;
                    if (t === 3) f *= S.lin('0.56s', 10);
                    const glow = t === 0 && k === 3 ? S.lin('11.52s', 6) * (1 - S.lin('s2', 6)) : 0;
                    return (
                      <div key={k} style={{borderRadius: 10, border: `2.5px solid ${glow > 0 ? C.gold : rgba(C.lilac, 0.6)}`, background: rgba(C.lilac, 0.75 * f), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, f > 0.5 ? C.bg : C.dim, true), height: t < 3 ? undefined : 230}}>{c}</div>
                    );
                  })}
                </div>
              </div>
            </div>
          </In>
        );
      })}
      {/* worked rows under each tile */}
      <div style={{position: 'absolute', inset: 0, opacity: restO}}>
        {OPS.map((o, t) => {
          const x = TXS[t] + 14;
          const res = S.lin(o.rk, 10);
          return (
            <div key={t} style={{position: 'absolute', inset: 0, opacity: S.lin(o.ek, 10) * (1 - intG)}}>
              <div style={{position: 'absolute', left: x, top: 596, ...txt(32, 700, C.text, true)}}>{o.ex[0]} {o.op} {o.ex[1]}</div>
              <StopRow x={x} y={650} n={8} cs={34} gap={4} ng={8} d={bitsOf(o.a)} />
              <StopRow x={x} y={698} n={8} cs={34} gap={4} ng={8} d={bitsOf(o.b)} />
              <div style={{position: 'absolute', left: x, top: 744, width: 308, height: 3, background: C.dim}} />
              <StopRow x={x} y={758} n={8} cs={34} gap={4} ng={8} d={bitsOf(o.r)} o={res} />
              <div style={{position: 'absolute', left: x, top: 808, opacity: res, ...txt(34, 800, C.lilac, true)}}>= {o.ex[2]}</div>
            </div>
          );
        })}
        {/* NOT: 0101 0101 → 1010 1010, then the whole int */}
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('29.76s', 10) * (1 - intG)}}>
          <div style={{position: 'absolute', left: TXS[3] + 14, top: 600, ...txt(28, 700, C.text, true)}}>~0x55</div>
          <StopRow x={TXS[3] + 14} y={650} n={8} cs={30} gap={4} ng={8} d={bitsOf(0x55)} />
          <StopRow x={TXS[3] + 14} y={704} n={8} cs={30} gap={4} ng={8} d={bitsOf(0xAA)} o={S.lin('33.44s', 10)} />
          <div style={{position: 'absolute', left: TXS[3] + 14, top: 750, opacity: S.lin('33.44s', 10), ...txt(30, 800, C.lilac, true)}}>= 0xAA</div>
        </div>
        {intG > 0 ? (
          <div style={{opacity: intG}}>
            <div style={{position: 'absolute', left: 223, top: 620, ...txt(28, 700, C.text, true)}}>~0x55, as a whole int (32 bits)</div>
            <StopRow x={223} y={670} n={32} cs={40} gap={4} ng={10} d={(i) => (i < 8 ? (0xAA >> i) & 1 : 1)} co={(i) => (i < 8 ? 1 : 0.28)} />
            {S.on('37.84s') ? (
              <>
                <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                  <path d={`M${cellL(223, 32, 40, 4, 10, 7)},732 L${cellL(223, 32, 40, 4, 10, 7)},748 L${cellL(223, 32, 40, 4, 10, 0) + 40},748 L${cellL(223, 32, 40, 4, 10, 0) + 40},732`} stroke={C.gold} strokeWidth={4} fill="none" opacity={S.lin('37.84s', 8)} />
                </svg>
                <div style={{position: 'absolute', left: cellL(223, 32, 40, 4, 10, 7) - 40, width: 420, top: 760, textAlign: 'center', opacity: S.lin('37.84s', 8), ...txt(32, 700, C.gold)}}>(8 bits): 0xAA</div>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
      {/* legend words */}
      {['both', 'either', 'exactly one', 'flip'].map((w, t) => (
        <Lb key={w} at={['39.28s', '39.92s', '40.56s', '41.76s'][t]} x={300 + t * 360} y={860} w={TW * 0.6} s={34} c={C.gold} center wt={800}>{w}</Lb>
      ))}
    </>
  );
};

// S2-3: a screen that plays only for exactly one seat
const Seat: React.FC<{x: number; y: number; fill: number; c?: string}> = ({x, y, fill, c = C.blue}) => (
  <g>
    <rect x={x - 60} y={y - 70} width={120} height={80} rx={18} fill={rgba(c, 0.08 + 0.6 * fill)} stroke={c} strokeWidth={4} />
    <rect x={x - 74} y={y} width={148} height={40} rx={12} fill={rgba(c, 0.08 + 0.6 * fill)} stroke={c} strokeWidth={4} />
    <line x1={x - 50} y1={y + 40} x2={x - 50} y2={y + 72} stroke={c} strokeWidth={5} />
    <line x1={x + 50} y1={y + 40} x2={x + 50} y2={y + 72} stroke={c} strokeWidth={5} />
  </g>
);
export const F08: React.FC = () => {
  const S = useS();
  const lift = S.ease('1.52s', 18);
  const cin = S.on('11.52s');
  const st = S.on('s3') ? 3 : S.on('18.84s') ? 2 : S.on('16.72s') ? 1 : 0;
  const you = st === 1 || st === 3 ? 1 : 0, nem = st === 2 || st === 3 ? 1 : 0;
  const seatK = ['12.48s', '16.72s', '18.84s', '21.44s'][st];
  const sf = S.lin(seatK, 8);
  const screenK = ['15.68s', '17.60s', '20.32s', '22.56s'][st];
  const lit = st === 1 || st === 2 ? S.lin(screenK, 8) : st === 3 ? 1 - S.lin(screenK, 8) : 0;
  const prevLit = st === 2 ? 1 : 0;
  const scr = Math.max(lit, st === 2 && !S.on(screenK) ? 0 : 0) || (st === 3 && !S.on(screenK) ? 1 : lit);
  const fold = S.ease('26.40s', 22);
  const cinO = 1 - fold;
  const ven = S.ease('35.36s', 18);
  const tabO = fold * (1 - ven);
  const cres = S.ease('36.40s', 14);
  const pulse = S.lin('42.08s', 6) * (1 - S.lin('42.08s', 12, 8));
  const STATE = ['0 0 → 0', '1 0 → 1', '0 1 → 1', '1 1 → 0'][st];
  const stateO = S.lin(screenK, 8);
  void prevLit;
  return (
    <>
      <H color={C.lilac} at="0.20s">XOR, at the movies</H>
      {/* the exactly-one tile lifted from the legend */}
      <In at="0.30s" x={lerp(1060, 1480, lift)} y={lerp(900, 240, lift)} from="fade">
        <div style={{width: 300, borderRadius: 16, border: `3px solid ${rgba(C.lilac, 0.7)}`, background: C.panel, padding: 12, transform: `scale(${lerp(0.5, 0.8, lift)})`, transformOrigin: '0 0'}}>
          <div style={{textAlign: 'center', ...txt(48, 800, C.text, true)}}>^</div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8}}>
            {[0, 1, 1, 0].map((f, k) => <div key={k} style={{height: 70, borderRadius: 8, border: `2px solid ${rgba(C.lilac, 0.6)}`, background: rgba(C.lilac, 0.75 * f), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, f ? C.bg : C.dim, true)}}>{['00', '01', '10', '11'][k]}</div>)}
          </div>
          <div style={{textAlign: 'center', marginTop: 6, ...txt(30, 800, C.gold)}}>exactly one</div>
        </div>
      </In>
      <In at="3.36s" x={100} y={260} from="left">
        <span style={{display: 'flex', gap: 18, alignItems: 'center'}}>
          <Pill c={C.blue} s={40} mono>&amp;&amp;</Pill><Pill c={C.blue} s={40} mono>||</Pill>
          <span style={{position: 'relative'}}><Pill c={C.red} s={40} mono>^^</Pill><span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 5, background: C.red, transform: 'rotate(-12deg)'}} /></span>
          <span style={{...txt(32, 700, C.dim), marginLeft: 12}}>no logical XOR in C</span>
        </span>
      </In>
      {/* the cinema */}
      {cin ? (
        <div style={{position: 'absolute', inset: 0, opacity: cinO * S.lin('11.52s', 12), transform: `scale(${lerp(1, 0.6, fold)})`, transformOrigin: '50% 60%'}}>
          <Svg>
            <rect x={520} y={380} width={760} height={300} rx={12} fill={scr > 0 ? mix('#101318', rgba(C.gold, 0.85), scr) : '#101318'} stroke={C.slate} strokeWidth={4} />
            {scr > 0.2 ? <text x={900} y={548} textAnchor="middle" fill={C.bg} fontFamily={FONT} fontWeight={800} fontSize={52} opacity={scr}>now showing</text> : null}
            <Seat x={740} y={810} fill={you * sf + (st === 2 ? 0 : 0)} />
            <Seat x={1060} y={810} fill={nem * sf} />
            {/* the exit */}
            <rect x={1380} y={760} width={110} height={44} rx={6} fill={rgba(C.green, 0.15)} stroke={C.green} strokeWidth={3} />
            <text x={1435} y={792} textAnchor="middle" fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={26}>EXIT</text>
          </Svg>
          <div style={{position: 'absolute', left: 680, top: 900, width: 120, textAlign: 'center', ...txt(30, 700, C.blue)}}>you</div>
          <div style={{position: 'absolute', left: 980, top: 900, width: 160, textAlign: 'center', ...txt(30, 700, C.blue)}}>nemesis</div>
          <div style={{position: 'absolute', left: 1320, top: 480, opacity: stateO, ...txt(48, 700, lit > 0.5 ? C.gold : C.text, true)}}>{STATE}</div>
          {S.on('23.92s') ? <div style={{position: 'absolute', left: 1500, top: 752, opacity: S.lin('23.92s', 8)}}><No s={48} /></div> : null}
        </div>
      ) : null}
      {/* the folded truth table */}
      {tabO > 0 ? (
        <div style={{position: 'absolute', left: 690, top: 300, opacity: tabO}}>
          <div style={{position: 'absolute', left: 140, top: -10, width: 400, textAlign: 'center', ...txt(28, 700, C.blue)}}>nemesis</div>
          <div style={{position: 'absolute', left: 140, top: 30, width: 400, display: 'flex', ...txt(30, 700, C.dim, true)}}><span style={{width: 200, textAlign: 'center'}}>0</span><span style={{width: 200, textAlign: 'center'}}>1</span></div>
          <div style={{position: 'absolute', left: -40, top: 160, ...txt(28, 700, C.blue)}}>you</div>
          {[0, 1].map(y => <div key={y} style={{position: 'absolute', left: 90, top: 110 + y * 200 + 80, ...txt(30, 700, C.dim, true)}}>{y}</div>)}
          {[0, 1, 2, 3].map(k => {
            const y = k >> 1, n = k & 1;
            const v = y ^ n;
            const a = S.ease('26.40s', 12, 6 + k * 4);
            return <div key={k} style={{position: 'absolute', left: 140 + n * 200, top: 80 + y * 200, width: 190, height: 190, borderRadius: 12, border: `3px solid ${C.slate}`, background: v ? rgba(C.gold, 0.8) : '#101318', opacity: a, transform: `scale(${0.6 + 0.4 * a})`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(64, 800, v ? C.bg : C.dim, true)}}>{v}</div>;
          })}
        </div>
      ) : null}
      {/* two circles */}
      {ven > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ven}}>
          <Svg>
            <defs>
              <mask id="xorA"><rect x={0} y={0} width={1920} height={1080} fill="white" /><circle cx={1040} cy={600} r={230} fill="black" /></mask>
              <mask id="xorB"><rect x={0} y={0} width={1920} height={1080} fill="white" /><circle cx={820} cy={600} r={230} fill="black" /></mask>
            </defs>
            <rect x={460} y={330} width={940} height={540} rx={20} fill="none" stroke={C.line} strokeWidth={3} />
            <circle cx={820} cy={600} r={230} fill={rgba(C.gold, (0.75 + 0.25 * pulse) * cres)} mask="url(#xorA)" />
            <circle cx={1040} cy={600} r={230} fill={rgba(C.gold, (0.75 + 0.25 * pulse) * cres)} mask="url(#xorB)" />
            <circle cx={820} cy={600} r={230} fill="none" stroke={C.teal} strokeWidth={5} />
            <circle cx={1040} cy={600} r={230} fill="none" stroke={C.teal} strokeWidth={5} />
          </Svg>
          <Lb at="36.40s" x={640} y={580} w={160} s={34} c={C.bg} center wt={800}>you</Lb>
          <Lb at="36.40s" x={1060} y={580} w={170} s={34} c={C.bg} center wt={800}>nemesis</Lb>
          <Lb at="39.36s" x={850} y={585} w={160} s={28} c={C.dim} center wt={700}>both: false</Lb>
          <Lb at="40.96s" x={1430} y={810} s={28} c={C.dim} wt={700}>neither: false</Lb>
          <Lb at="42.08s" x={0} w={1920} y={900} s={40} c={C.gold} center wt={800}>exactly one</Lb>
        </div>
      ) : null}
    </>
  );
};

// S2-4: pause. 0xAA ^ 0xF5; the mask's ones push the knobs over
export const F09: React.FC = () => {
  const S = useS();
  const CS = 96, G = 14, NG = 28, RX = 500;
  const kx = (i: number) => cellL(RX, 8, CS, G, NG, i) + CS / 2;
  const A = 0xAA, B = 0xF5, R = A ^ B;
  const s3 = S.on('s3');
  const sweep = S.lin('12.28s', 50);
  const mark = S.lin('14.32s', 10);
  const hiN = S.on('16.60s'), loN = S.on('18.52s');
  const resO = (s3 ? 1 - S.lin('s3', 10) : 1);
  const push = S.ease('25.32s', 12);
  const flipP = S.ease('27.64s', 14);
  const top = (i: number) => {
    const a = (A >> i) & 1;
    if (((B >> i) & 1) === 0) return a;
    return lerp(a, 1 - a, flipP);
  };
  const topHex = flipP > 0.5 ? '0x5F' : '0xAA';
  return (
    <>
      <H color={C.lilac} at="0.20s">Pause: 0xAA ^ 0xF5</H>
      <StopRow x={RX} y={270} n={8} cs={CS} gap={G} ng={NG} d={top} o={S.lin('1.92s', 10)} hex={topHex} hexS={40} />
      <StopRow x={RX} y={450} n={8} cs={CS} gap={G} ng={NG} d={bitsOf(B)} o={S.lin('3.76s', 10)} hex="0xF5" hexS={40} />
      <Lb at="4.88s" x={RX - 110} y={455} s={72} c={C.text} mono>^</Lb>
      <Svg>
        {/* sweep and the gold columns */}
        {S.on('12.28s') && !s3 ? <rect x={RX - 20 + sweep * (rowW(8, CS, G, NG) + 20)} y={250} width={8} height={330} fill={rgba(C.gold, 0.8 * (1 - S.lin('14.32s', 10)))} /> : null}
        {Array.from({length: 8}, (_, i) => ((R >> i) & 1) && !s3 ? <rect key={i} x={kx(i) - CS / 2 - 6} y={258} width={CS + 12} height={300} rx={14} fill="none" stroke={C.gold} strokeWidth={4} opacity={mark * resO} /> : null)}
        {/* s3: each 1 of the mask pushes up into the knob above */}
        {s3 ? Array.from({length: 8}, (_, i) => ((B >> i) & 1) ? (
          <g key={i} opacity={push * (1 - S.lin('31.08s', 10))}>
            <line x1={kx(i)} y1={450 - 4} x2={kx(i)} y2={lerp(446, 378, push)} stroke={C.lilac} strokeWidth={6} strokeLinecap="round" />
            <polygon points={`${kx(i) - 10},${lerp(446, 378, push) + 6} ${kx(i) + 10},${lerp(446, 378, push) + 6} ${kx(i)},${lerp(446, 378, push) - 10}`} fill={C.lilac} />
          </g>
        ) : null) : null}
      </Svg>
      {/* the result row */}
      <div style={{position: 'absolute', inset: 0, opacity: resO}}>
        {S.on('16.60s') ? <StopRow x={RX} y={640} n={8} cs={CS} gap={G} ng={NG} d={(i) => (i >= 4 ? (hiN ? (R >> i) & 1 : 0) : (loN ? (R >> i) & 1 : 0))} co={(i) => (i >= 4 ? 1 : loN ? 1 : 0.3)} hex={S.on('21.00s') ? '0x5F' : undefined} hexS={48} hexC={C.gold} /> : null}
        <Lb at="16.60s" x={RX} y={760} s={34} c={C.dim} wt={600} mono>{hiN ? '0101' : ''} {loN ? '1111' : ''}</Lb>
      </div>
      {s3 ? [3, 1].map(i => <div key={i} style={{position: 'absolute', left: kx(i) - 16, top: 200, opacity: S.lin('31.08s', 8)}}><Ok s={44} /></div>) : null}
      <Lb at="29.40s" x={RX} y={640} s={32} c={C.dim} wt={600}>where the mask has a 0: nothing pushed, bits 3 and 1 untouched</Lb>
      <Lb at="33.00s" x={RX} y={740} s={44} c={C.gold} wt={800}>a 1 flips, a 0 passes</Lb>
      {/* the question */}
      <Lb at="7.68s" x={RX} y={880} s={44} c={C.text} wt={700} out="s2"><span style={{fontFamily: MONO, color: C.lilac}}>0xAA ^ 0xF5</span> = ? <span style={{color: C.dim}}>(in hex)</span></Lb>
      <Ring x={1760} y={190} />
    </>
  );
};
