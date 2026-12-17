// Scenes for section 1: Modules and init (S1-1, S1-2, S1-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Handwheel, Gauge, Drop, Mark, lerp, clamp01, mix, WATER} from '../motifs';

// ---------------------------------------------------------------- shared: a hardware block (slate, copper pins)
const HwBlock: React.FC<{x: number; y: number; w: number; h: number; label: string; o?: number; s?: number}> = ({x, y, w, h, label, o = 1, s = 30}) => o <= 0 ? null : (
  <g opacity={o}>
    {Array.from({length: Math.floor(w / 50)}, (_, i) => <line key={i} x1={x + 30 + i * 50} y1={y + h} x2={x + 30 + i * 50} y2={y + h + 14} stroke={C.copper} strokeWidth={4} />)}
    <rect x={x} y={y} width={w} height={h} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
    <text x={x + w / 2} y={y + h / 2 + s * 0.35} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={s} fontWeight={700}>{label}</text>
  </g>
);
/** A blue module box (software). see = 1: see-through face with its works showing; 0 = opaque. */
const ModBox: React.FC<{x: number; y: number; w: number; h: number; label: string; o?: number; see?: number; c?: string; glow?: number; green?: number; s?: number}> = ({x, y, w, h, label, o = 1, see = 0, c = C.blue, glow = 0, green = 0, s = 32}) => o <= 0 ? null : (
  <g opacity={o}>
    {glow > 0 ? <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={18} fill={rgba(c, 0.3 * glow)} /> : null}
    <rect x={x} y={y} width={w} height={h} rx={12} fill={mix(C.panel2, rgba(c, 0.05), see)} stroke={c} strokeWidth={4} />
    {see > 0 ? <g opacity={see}>{[0, 1, 2].map(i => <path key={i} d={`M${x + 30 + i * 30},${y + 20} q20,${h / 3} 0,${h - 40}`} stroke={rgba(c, 0.5)} strokeWidth={3} fill="none" strokeDasharray="6 6" />)}</g> : null}
    <text x={x + w / 2} y={y + h / 2 + s * 0.35} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={s} fontWeight={700}>{label}</text>
    {green > 0 ? <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={16} fill="none" stroke={C.green} strokeWidth={3} strokeDasharray={`${(w + h) * 2.2} 3000`} strokeDashoffset={(w + h) * 2.2 * (1 - green)} /> : null}
  </g>
);
/** A bolt-pattern flange face: a ring with five holes, each named as it is said. */
const Flange: React.FC<{x: number; y: number; r?: number; p: number; names: string[]; ks: (string | null)[]; c?: string}> = ({x, y, r = 82, p, names, ks, c = C.teal}) => {
  const S = useS();
  if (p <= 0) return null;
  return (
    <g opacity={p} transform={`translate(${x},${y}) scale(${lerp(0.4, 1, p)},1)`}>
      <circle r={r + 26} fill={rgba(c, 0.16)} stroke={c} strokeWidth={4} />
      <circle r={r - 38} fill={C.bg} stroke={c} strokeWidth={3} />
      {names.map((n, i) => {
        const a = (-90 + i * 72) * Math.PI / 180;
        const k = ks[i];
        const on = k === null ? 1 : S.ease(k, 10);
        const lx = (r + 66) * Math.cos(a), ly = (r + 66) * Math.sin(a);
        return (
          <g key={n}>
            <circle cx={r * Math.cos(a)} cy={r * Math.sin(a)} r={12} fill={on > 0.5 ? rgba(C.gold, 0.5) : C.bg} stroke={c} strokeWidth={3} />
            {on > 0 ? <text x={lx} y={ly + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={on}>{n}</text> : null}
          </g>
        );
      })}
    </g>
  );
};
const FIVE = ['open', 'close', 'read', 'write', 'ioctl'];

// S1-1: boxes, doors, one bolt pattern for every driver, and a reducer as the adapter
export const F03: React.FC = () => {
  const S = useS();
  const X = 560, W = 440, BH = 82;
  const rows: [string, number][] = [['Application', 250], ['Display', 368], ['Flash', 486], ['SPI driver', 604]];
  const see = 1 - S.ease('11.84s', 18);
  const gk = S.ease('15.04s', 16);
  const door = S.ease('17.92s', 12);
  const red = S.ease('26.48s', 22);
  const disOut = S.ease('32.80s', 14), disIn = S.ease('32.80s', 14, 12);
  const redraw = S.on('33.92s') ? clamp01(1 - Math.abs(S.f - S.at('33.92s') - 8) / 8) : 0;
  const green = S.ease('35.36s', 20);
  return (
    <>
      <H color={C.blue} at={0}>Boxes, doors, one shape</H>
      <Svg>
        {/* hardware along the lower third */}
        <HwBlock x={140} y={800} w={380} h={96} label="SPI peripheral" o={S.ease('5.36s', 14)} />
        <HwBlock x={600} y={800} w={380} h={96} label="flash chip" o={S.ease('6.96s', 14)} />
        <g transform={`translate(${disOut * 600},0)`} opacity={1 - disOut}><HwBlock x={1060} y={800} w={380} h={96} label="display" o={S.ease('8.12s', 14)} /></g>
        {disIn > 0 ? <g transform={`translate(${(1 - disIn) * -300},0)`} opacity={disIn}>
          <HwBlock x={1060} y={800} w={380} h={96} label="a different display" />
        </g> : null}
        {/* copper: SPI driver → peripheral → flash; Display → display */}
        <Draw d={`M${X + 120},${604 + BH} L${X + 120},740 L330,740 L330,800`} p={S.ease('10.08s', 16, 12)} c={C.copper} w={4} len={600} />
        <Draw d="M520,848 L600,848" p={S.ease('10.08s', 16, 12)} c={C.copper} w={4} len={100} />
        <Draw d={`M${X + W},409 L1180,409 L1180,800`} p={S.ease('10.08s', 16, 12)} c={C.copper} w={4} len={900} />
        {/* the blue boxes */}
        {rows.map(([n, y], i) => (
          <ModBox key={n} x={X} y={y} w={W} h={BH} label={n} o={S.ease('10.08s', 14, i * 4)} see={see}
            glow={n === 'Display' ? redraw : 0} green={n !== 'Display' ? green : 0} />
        ))}
        {/* gaskets in the seams, each with one opening */}
        {[0, 1, 2].map(i => {
          const y = rows[i][1] + BH + 8;
          if (i === 2 && red > 0) return null;
          return gk > 0 ? <g key={i} transform={`translate(${(1 - gk) * -500},0)`} opacity={gk}>
            <rect x={X + 40} y={y} width={W - 80} height={20} rx={6} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={3} />
            {door > 0 ? <rect x={X + W / 2 - 34 * door} y={y - 2} width={68 * door} height={24} fill={C.bg} /> : null}
          </g> : null;
        })}
        {/* the reducer: five holes below, Flash's own pattern above */}
        {red > 0 ? <g transform={`translate(0,${(1 - red) * -60})`} opacity={red}>
          <path d={`M${X + 60},${486 + BH + 4} L${X + W - 60},${486 + BH + 4} L${X + W - 20},${604 - 4} L${X + 20},${604 - 4} Z`} fill={rgba(C.teal, 0.35)} stroke={C.teal} strokeWidth={3.5} strokeLinejoin="round" />
        </g> : null}
        {/* flange faces, turned to the camera */}
        {S.on('20.88s') ? <path d={`M${X + W},620 L1190,540`} stroke={rgba(C.teal, 0.7)} strokeWidth={3} strokeDasharray="8 7" opacity={S.ease('20.88s', 12)} /> : null}
        <Flange x={1290} y={500} r={70} p={S.ease('20.88s', 14)} names={FIVE} ks={['21.68s', '22.40s', '23.28s', '23.92s', '24.56s']} />
        {S.on('31.12s') ? <path d={`M${X + W},500 L1610,430`} stroke={rgba(C.teal, 0.7)} strokeWidth={3} strokeDasharray="8 7" opacity={S.ease('31.12s', 12)} /> : null}
        <Flange x={1700} y={500} r={70} p={S.ease('31.12s', 14)} names={FIVE} ks={[null, null, null, null, null]} />
      </Svg>
      <Lb at="20.88s" x={1160} y={300} s={28} c={C.teal}>SPI driver's flange</Lb>
      <Lb at="17.92s" x={110} y={420} s={30} c={C.teal}>the only door in</Lb>
      <Lb at="26.48s" x={110} y={574} s={30} c={C.teal}>adapter</Lb>
      <Lb at="31.12s" x={1440} y={660} s={28} c={C.teal}>Flash: looks like any other driver</Lb>
      <Lb at="35.36s" x={110} y={690} s={30} c={C.green}>✓ unchanged</Lb>
      <Illus x={1560} y={250} t="illustration" at="20.88s" />
    </>
  );
};

// ---------------------------------------------------------------- the init column (S1-2, S1-3)
type ColState = {wheel: number[]; gauge: number[]; fill: number; labels: string[]; spray?: number; flick?: number; drain?: number; band?: number; push?: number};
const COLN = ['Application', 'Display', 'Flash', 'SPI driver'];
const COLY = [250, 400, 550, 700];
const BH2 = 92;
const InitColumn: React.FC<{X: number; st: ColState; o?: number}> = ({X, st, o = 1}) => {
  const W = 400;
  const fillY = lerp(700 + BH2, 250, st.fill);
  return (
    <g opacity={o}>
      <HwBlock x={X} y={850} w={W} h={90} label="SPI peripheral" />
      <line x1={X + W / 2} y1={700 + BH2} x2={X + W / 2} y2={850} stroke={C.copper} strokeWidth={4} />
      {COLN.map((n, i) => {
        const y = COLY[i];
        const top = Math.max(y, fillY);
        let fh = Math.max(0, y + BH2 - top);
        if (i === 2 && st.drain) fh *= 1 - st.drain;
        const flick = i < 2 && st.flick ? 0.5 + 0.5 * Math.sin(st.flick * 40) : 1;
        return (
          <g key={n}>
            <rect x={X} y={y} width={W} height={BH2} rx={12} fill={C.panel2} stroke={C.blue} strokeWidth={4} />
            {fh > 0 ? <rect x={X + 3} y={y + BH2 - fh} width={W - 6} height={fh - 2} rx={9} fill={WATER} opacity={flick} /> : null}
            <text x={X + W / 2 - 20} y={y + BH2 / 2 + 11} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={32} fontWeight={700}>{n}</text>
            <line x1={X - 40} y1={y + BH2 / 2} x2={X} y2={y + BH2 / 2} stroke={C.slate} strokeWidth={6} />
            <Handwheel x={X - 70} y={y + BH2 / 2} r={28} a={st.wheel[i]} stem={0} />
            <Gauge x={X + W - 44} y={y + BH2 / 2} r={28} v={st.gauge[i]} band={i === 2 && st.band ? [0.6, 0.95, rgba(C.green, st.band)] : undefined} />
            <text x={X - 112} y={y + BH2 / 2 + 9} textAnchor="end" fill={C.slate} fontFamily={MONO} fontSize={26} fontWeight={700}>{st.labels[i]}</text>
          </g>
        );
      })}
      {st.spray && st.spray > 0 ? <g opacity={st.spray}>
        {Array.from({length: 9}, (_, k) => {
          const a = (-60 + k * 15) * Math.PI / 180;
          return <line key={k} x1={X + W + 6} y1={550 + BH2 + 6} x2={X + W + 6 + 70 * st.spray! * Math.cos(a)} y2={550 + BH2 + 6 + 70 * st.spray! * Math.sin(a)} stroke={C.red} strokeWidth={4} strokeLinecap="round" />;
        })}
      </g> : null}
    </g>
  );
};
/** A call arrow between two boxes, on the column's right side, with its label. */
const CallArrow: React.FC<{X: number; i: number; p: number; label: string}> = ({X, i, p, label}) => {
  if (p <= 0) return null;
  const x = X + 400 + 30, y0 = COLY[i] + BH2 / 2, y1 = (i + 1 < 4 ? COLY[i + 1] : 850) + BH2 / 2;
  return (
    <g>
      <Draw d={`M${X + 400},${y0} C${x + 50},${y0} ${x + 50},${y1} ${X + 406},${y1}`} p={p} c={C.blue} w={5} len={400} />
      <path d={`M${X + 404},${y1} l14,-9 l0,18 z`} fill={C.blue} opacity={clamp01(p * 3 - 2)} />
      <text x={x + 52} y={(y0 + y1) / 2 + 9} fill={C.blue} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={p}>{label}</text>
    </g>
  );
};

// S1-2: priming the line, valve by valve
export const F04: React.FC = () => {
  const S = useS();
  const X = 940;
  const t = (k: string) => S.ease(k, 16) * 180;
  const fill = S.ease('22.48s', 40);
  const gauge = [3, 2, 1, 0].map(i => clamp01((fill - i * 0.22) * 4) * 0.85);
  const plate = S.ease('27.52s', 18);
  return (
    <>
      <H color={C.blue} at={0}>Start with init: who calls whom</H>
      <Svg>
        <g opacity={S.ease('1.52s', 16)}>
          <InitColumn X={X} st={{wheel: [t('11.24s'), t('14.96s'), t('19.68s'), t('22.48s')], gauge, fill,
            labels: S.on('5.36s') ? ['init', 'init', 'init', S.on('8.72s') ? 'open' : 'init'] : ['', '', '', '']}} />
        </g>
        <g opacity={S.ease('5.36s', 12)}>{null}</g>
        <CallArrow X={X} i={0} p={S.ease('12.80s', 14)} label="DisplayInit()" />
        <CallArrow X={X} i={1} p={S.ease('14.96s', 14, 6)} label="FlashInit()" />
        <CallArrow X={X} i={2} p={S.ease('19.68s', 14, 6)} label="SpiOpen()" />
        {plate > 0 ? <g transform={`translate(${(1 - plate) * 700},0)`} opacity={plate}>
          <rect x={X - 20} y={385} width={440} height={420} rx={18} fill={C.panel} stroke={C.slate} strokeWidth={4} />
          {[[X, 400], [X + 400, 400], [X, 790], [X + 400, 790]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill={C.slate} />)}
        </g> : null}
      </Svg>
      {/* handwheel labels sit left of the wheels */}
      <Lb at="31.16s" x={X - 10} y={545} w={420} s={34} c={C.text} center wrap>an SPI bus?<br />no need to know</Lb>
      <Cap at="24.08s" x={100} y={560} w={640} s={40} c={C.text}>each module initializes what it depends on</Cap>
      <Lb at="5.36s" x={100} y={330} s={34} c={C.dim} w={640} wrap>initialization function: <span style={{color: C.slate, fontFamily: MONO}}>init</span><br />drivers call it <span style={{color: C.slate, fontFamily: MONO}}>open</span></Lb>
      <Lb at="22.48s" d={30} x={X + 400 - 70} y={205} s={26} c={C.green}>up ✓</Lb>
      <Illus x={100} y={960} t="illustration" at="5.36s" />
    </>
  );
};

// S1-3: the handwheel against its stop; a flush back to the known-good band
export const F05: React.FC = () => {
  const S = useS();
  const X = 640;
  const wheelX = X - 70, wheelY = 700 + BH2 / 2;
  // camera push on the SPI driver's handwheel
  const push = S.ease('9.04s', 24) * (1 - S.ease('19.90s', 18));
  const sc = 1 + 0.3 * push;
  const turn = S.ease('11.68s', 16) * 40;
  const jolt = S.on('13.20s') ? Math.sin(clamp01((S.f - S.at('13.20s')) / 10) * Math.PI * 2) * 6 * (1 - clamp01((S.f - S.at('13.20s')) / 10)) : 0;
  const spray = S.ease('21.92s', 10) * (1 - S.ease('26.32s', 10));
  const flick = S.on('22.40s') && !S.on('26.32s') ? (S.f - S.at('22.40s')) / 30 : 0;
  const drain = S.ease('26.32s', 14) * (1 - S.ease('26.32s', 20, 16));
  const flashG = S.on('28.72s') ? lerp(0.25, 0.78, S.ease('28.72s', 16)) : S.on('21.92s') ? lerp(0.85, 0.25, S.ease('21.92s', 8)) : 0.85;
  const flashW = 180 + S.ease('25.76s', 16) * 180;
  const logIn = S.ease('3.76s', 16);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${sc})`, transformOrigin: `${wheelX}px ${wheelY}px`}}>
        <Svg>
          <g opacity={S.ease('2.16s', 12)}>
            <InitColumn X={X} st={{wheel: [180, 180, flashW, 180 + turn + jolt], gauge: [0.85, 0.85, flashG, 0.85], fill: 1, labels: ['init', 'init', 'init', 'open'], spray, flick, drain, band: S.ease('28.72s', 14)}} />
          </g>
          {/* Logging box and its branch pipe teed into the SPI driver */}
          {logIn > 0 ? <g opacity={logIn}>
            <rect x={1240} y={250} width={340} height={92} rx={12} fill={C.panel2} stroke={C.blue} strokeWidth={4} />
            <text x={1410} y={307} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={32} fontWeight={700}>Logging</text>
          </g> : null}
          <Draw d={`M1410,342 L1410,746 L${X + 400 + 6},746`} p={S.ease('7.52s', 18)} c={C.blue} w={5} len={1200} />
          {S.on('7.52s') ? <path d={`M${X + 404},746 l14,-9 l0,18 z`} fill={C.blue} opacity={S.ease('7.52s', 18, 10)} /> : null}
          <text x={1430} y={560} fill={C.blue} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={S.ease('7.52s', 14)}>SpiOpen()</text>
          {/* the second call travelling down the branch */}
          {S.on('11.68s') && !S.on('11.68s', 18) ? <Drop x={1410} y={lerp(360, 740, S.lin('11.68s', 16))} s={0.7} /> : null}
          {/* the stop: a peg the wheel's rim marker meets */}
          {S.on('9.04s') ? <circle cx={wheelX + 34 * Math.cos(222 * Math.PI / 180)} cy={wheelY + 34 * Math.sin(222 * Math.PI / 180)} r={6} fill={C.red} opacity={S.ease('9.04s', 12)} /> : null}
          {/* the flag note, a sketch, and its arrow curling back to the caller */}
          {S.on('25.76s') ? <g opacity={S.ease('25.76s', 10) * (1 - S.ease('28.72s', 10))}><text x={X + 430} y={612} fill={C.blue} fontFamily={MONO} fontSize={26} fontWeight={700}>FlashInit()</text></g> : null}
        </Svg>
        <Lb at="14.64s" x={wheelX - 150} y={wheelY - 92} s={28} c={C.green} out="19.90s">already up ✓</Lb>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - push}}><H color={C.blue} at={0}>Called twice, and after a fault</H></div>
      <In at="16.80s" x={100} y={820} out="20.20s">
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px', borderRadius: 12, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.12), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap', lineHeight: 1.3}}>
          <div>one way: a flag<br /><span style={{fontFamily: MONO}}>already open? ⇒ return</span></div>
          <svg width={60} height={70}><path d="M8,58 L8,22 C8,4 46,4 46,22 L46,40" fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="120 120" strokeDashoffset={120 * (1 - S.ease('19.52s', 10))} /><path d="M46,52 l-9,-14 l18,0 z" fill={C.teal} opacity={S.ease('19.52s', 10, 6)} /></svg>
        </div>
        <div style={{marginTop: 6, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim, letterSpacing: 2}}>SKETCH</div>
      </In>
      <Lb at="22.40s" x={X + 490} y={668} s={28} c={C.red} out="26.32s">partial failure ?</Lb>
      <Lb at="28.72s" x={X + 490} y={668} s={28} c={C.green}>✓ known good state</Lb>
      <Cap at="31.12s" x={1240} y={820} w={620} s={32} c={C.text}>good: survives being called twice</Cap>
      <Cap at="35.68s" x={1240} y={880} w={620} s={32} c={C.text}>very good: puts things right after a fault</Cap>
      <Illus x={100} y={960} t="illustration" at="2.16s" />
    </>
  );
};
