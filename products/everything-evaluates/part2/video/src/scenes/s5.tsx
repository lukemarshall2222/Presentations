// Scenes for section 5: Recursion and termination (S5-1 … S5-5)
import React from 'react';
import {tile} from '@remotion/effects/tile';
import {C, MONO, FONT, rgba, useS, H, Svg, In, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {LeanCard, Nope, paintLean} from '../lean';
import {Beads, beadX, Steps, Says, sg, cg, CHi, Cap, At, lerp, clamp01, mix, txt, WOOD, hatch} from '../motifs';

type K = string | number;
const win = (S: ReturnType<typeof useS>, a: K, b?: K, dur = 8) => (S.on(a) && (b === undefined || !S.on(b)) ? S.lin(a, dur) : 0);

/** The shop card pinned to the wall (illustration): a heading and lines that write themselves. */
export const ShopCard: React.FC<{x: number; y: number; w: number; o: number; lines: {t: React.ReactNode; at?: K}[]; extra?: React.ReactNode; s?: number}> = ({x, y, w, o, lines, extra, s = 32}) => {
  const S = useS();
  if (o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, boxSizing: 'border-box', borderRadius: 8, padding: '34px 30px 26px', background: `${hatch(0.06)}, #23262d`, border: `2px solid ${rgba(WOOD, 0.6)}`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: w / 2 - 9, top: -9, width: 18, height: 18, borderRadius: 9, background: C.red, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} />
      <div style={{...txt(s + 4, 800, C.text)}}>the recipe</div>
      {extra}
      {lines.map((l, i) => (l.at === undefined || S.on(l.at)) ? (
        <div key={i} style={{marginTop: 14, opacity: l.at === undefined ? 1 : S.lin(l.at, 10), ...txt(s, 600, C.text), whiteSpace: 'normal'}}><span style={{color: C.dim}}>{i + 1}. </span>{l.t}</div>
      ) : <div key={i} style={{marginTop: 14, height: s * 1.25}} />)}
    </div>
  );
};

// ---------------------------------------------------------------- S5-1
export const F24: React.FC = () => {
  const S = useS();
  const col = S.on('3.20s') ? S.lin('3.20s', 12) * (1 - S.lin('7.60s', 12)) : 0;
  const card = S.on('7.60s') ? S.ease('7.60s', 14) : 0;
  const g = cg(860, 260, 30);
  // the two-faced block rolled over each bead
  const CAPX = 1560, BY = 820, n = 3;
  const str = S.on('28.00s') ? S.sp('28.00s') : 0;
  const rolls: K[] = ['31.28s', '32.08s', '32.64s'];
  const done = rolls.filter(k => S.on(k, 12)).length;
  const cur = rolls.findIndex(k => S.on(k) && !S.on(k, 12));
  const faces = ['true', 'false', 'true', 'false'];
  const posX = (j: number) => (j === 0 ? CAPX + 33 : beadX(CAPX, n, n - j));
  const B = 84;
  let bx = posX(done), rot = 0, face = faces[done];
  if (cur >= 0) {
    const t = S.ease(rolls[cur], 12);
    bx = lerp(posX(cur), posX(cur + 1), t);
    rot = -90 * t;
    face = t < 0.5 ? faces[cur] : faces[cur + 1];
  }
  const struct = S.on('36.56s') ? S.lin('36.56s', 10) : 0;
  return (
    <>
      <H color={C.blue} at="0.20s">Recursion follows the data</H>
      {col > 0 ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => (
        <div key={i} style={{position: 'absolute', left: 120, top: 270 + i * 100, opacity: col * Math.max(0, 1 - i * 0.14), fontFamily: MONO, fontSize: 40, color: C.slate, whiteSpace: 'pre'}}>{i < 4 ? `${i} =>` : i === 4 ? '…' : ''}</div>
      )) : null}
      {col > 0 ? <div style={{position: 'absolute', left: 300, top: 600, opacity: col, ...txt(30, 600, C.slate)}}>one arm per number? never ends</div> : null}
      <ShopCard x={100} y={280} w={730} s={30} o={card} lines={[{t: 'what to do at zero', at: '10.24s'}, {t: <span>the answer for <span style={{fontFamily: MONO, color: C.gold}}>k</span> ⇒ the answer for <span style={{fontFamily: MONO, color: C.gold}}>k + 1</span></span>, at: '15.68s'}]}
        extra={struct > 0 ? <div style={{opacity: struct, ...txt(30, 700, C.blue), marginTop: 4}}>structural recursion</div> : null} />
      {card > 0 ? <Illus x={100} y={244} at="7.60s" /> : null}
      <LeanCard x={860} y={260} w={900} s={30} at="16.88s" lines={['def even (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => not (even k)']}
        hl={[{at: '17.84s', a: 3, b: 3, until: '20.72s'}, {at: '20.72s', a: 4, b: 4, until: 's2'}]} />
      <CHi g={g} l={3} a={16} b={20} o={win(S, '19.80s', '20.72s')} />
      <CHi g={g} l={4} a={18} b={30} o={win(S, '25.52s', 's2')} />
      <CHi g={g} l={4} a={23} b={29} c={C.blue} kind="under" o={win(S, '25.52s', 's2')} />
      <Svg><Beads x={CAPX} y={BY} n={n} o={Math.min(1, str * 1.4)} /></Svg>
      {str > 0 ? (
        <div style={{position: 'absolute', left: bx - B / 2, top: BY - 48 - B, width: B, height: B, opacity: Math.min(1, str * 1.4), transformOrigin: '0% 100%', transform: `rotate(${rot}deg)`}}>
          <div style={{width: B, height: B, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${WOOD}`, background: `${hatch(0.2)}, #2a2620`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, face === 'true' ? C.gold : C.gold, true)}}>{face}</div>
        </div>
      ) : null}
      {S.on('28.00s') ? <Illus x={CAPX - 260} y={BY + 80} at="28.00s" /> : null}
      {S.on('33.60s') ? <div style={{position: 'absolute', left: 860, top: 900, opacity: S.lin('33.60s', 10), fontFamily: MONO, fontSize: 36, color: C.text, whiteSpace: 'pre'}}>{paintLean('even 3', 'e')}<span style={{color: C.dim}}> ⇒ </span>{paintLean('false', 'f')}</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2
export const F25: React.FC = () => {
  const S = useS();
  const g = cg(100, 420, 30);
  const SX = 1150, SY = 560, CAPX = 1640, n = 3, BY = SY - 60;
  const trip = (k: K) => (S.on(k) ? Math.sin(Math.PI * clamp01(S.lin(k, 22))) : 0);
  const lift = Math.max(trip('20.88s'), trip('21.84s'));
  const str = S.on('20.88s') ? S.lin('20.88s', 8) : 0;
  const markX = beadX(CAPX, n, 0) - 26;
  const forever = S.on('23.48s') ? S.lin('23.48s', 10) : 0;
  // Nope geometry (rows of the message), for lighting its last two lines
  const NY = 690, nl = (i: number) => NY + 47 + i * 26 * 1.45;
  const unch = S.on('29.76s') ? S.lin('29.76s', 8) : 0;
  return (
    <>
      <H color={C.red} at="0.20s">Every recursion must stop</H>
      <Cap at="2.00s" x={100} w={1700} y={250} left it={false} w8={700} s={40} c={C.text}>Lean checks that every recursive call reaches its base case</Cap>
      <In at="9.44s" x={100} y={320}><span style={{...txt(30, 700, C.green), padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.green}`, background: rgba(C.green, 0.1)}}>no accidental infinite loops</span></In>
      <In at="10.56s" x={580} y={320}><span style={{...txt(30, 700, C.green), padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.green}`, background: rgba(C.green, 0.1)}}>proofs depend on it</span></In>
      <LeanCard x={100} y={420} w={860} s={30} at="14.04s" lines={['def evenLoops (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => not (evenLoops n)']} />
      <CHi g={g} l={4} a={23} b={34} c={C.blue} o={S.on('17.76s') ? S.lin('17.76s', 8) : 0} />
      <CHi g={g} l={4} a={33} b={34} c={C.red} kind="ring" o={S.on('18.48s') ? S.lin('18.48s', 8) : 0} pad={6} />
      {S.on('19.92s') ? <div style={{position: 'absolute', left: g.col(33) + 2, top: g.line(4) - 44, opacity: S.lin('19.92s', 8), ...txt(30, 700, C.slate, true)}}>k</div> : null}
      {S.on('19.92s') ? <div style={{position: 'absolute', left: g.col(33) - 64, top: g.line(4) - 80, opacity: S.lin('19.92s', 8), ...txt(24, 600, C.slate)}}>should be</div> : null}
      {/* the story stick: a lath with one pencil mark at the string's length */}
      {str > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: str}}>
          <div style={{position: 'absolute', left: SX, top: SY, width: 600, height: 34, borderRadius: 4, border: `2px solid ${rgba(WOOD, 0.8)}`, background: hatch(0.2)}} />
          <div style={{position: 'absolute', left: markX, top: SY - 6, width: 5, height: 46, background: mix(C.dim, C.red, forever), boxShadow: forever ? `0 0 12px ${rgba(C.red, 0.7 * forever)}` : undefined}} />
          <Svg><Beads x={CAPX} y={BY - lift * 110} n={n} capLabel="" /></Svg>
          <Illus x={SX} y={SY + 50} />
          {lift > 0.3 ? <div style={{position: 'absolute', left: SX + 20, top: BY - lift * 110 - 70, ...txt(26, 600, C.blue, true)}}>evenLoops n</div> : null}
        </div>
      ) : null}
      <Cap at="21.84s" d={10} x={SX} w={620} y={SY + 100} c={C.text} s={30}>same mark, every time</Cap>
      <Cap at="23.48s" x={SX} w={620} y={SY + 150} c={C.red} s={30} it={false} w8={700}>it never moves</Cap>
      <Nope x={100} y={NY} w={860} at="25.04s" msg={['fail to show termination for', '  evenLoops', '…', 'it is unchanged in the', '  recursive calls']} plain="It never gets smaller." plainAt="31.20s" />
      {unch > 0 ? [3, 4].map(i => <div key={i} style={{position: 'absolute', left: 104, top: nl(i), width: 8, height: 34, borderRadius: 3, background: C.red, opacity: unch}} />) : null}
      {unch > 0 ? <div style={{position: 'absolute', left: 116, top: nl(3), width: 520, height: 72, borderRadius: 6, background: rgba(C.red, 0.16 * unch)}} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-3
export const F26: React.FC = () => {
  const S = useS();
  const g = cg(100, 250, 28);
  const prime = S.on('14.24s') ? S.lin('14.24s', 8) : 0;
  const A = {cap: 1640, y: 560}, Bs = {cap: 1640, y: 780};
  const str = S.on('31.76s') ? S.sp('31.76s') : 0;
  const mv = (k: K, d = 0) => (S.on(k) ? S.ease(k, 18, d) : 0);
  const b1 = mv('33.68s'), b2 = mv('34.32s');
  const thr = S.on('35.12s') ? S.ease('35.12s', 14) : 0;
  const nTop = thr >= 1 ? 5 : 3;
  const moving = (from: number, to: number, p: number, up: number) => ({x: lerp(from, to, p), y: lerp(Bs.y, A.y, p) - Math.sin(Math.PI * p) * 60 + 0 * up});
  const fromX = (i: number) => beadX(Bs.cap, 2, i);
  const toX = (i: number) => beadX(A.cap, 5, i);
  return (
    <>
      <H color={C.blue} at="0.20s">Adding by recursion</H>
      <LeanCard x={100} y={250} w={860} s={28} at="0.00s" lines={['def plus (n : Nat) (k : Nat) : Nat :=', '  match k with', '  | Nat.zero => n', "  | Nat.succ k' => Nat.succ (plus n k')"]}
        hl={[{at: '5.12s', a: 2, b: 2, until: '6.56s'}, {at: '6.56s', a: 3, b: 3, until: '9.44s'}, {at: '9.44s', a: 4, b: 4, until: 's1'}]} />
      <CHi g={g} l={4} a={14} b={15} o={prime} pad={3} /><CHi g={g} l={4} a={37} b={38} o={prime} pad={3} />
      <Cap at="14.24s" d={6} x={1000} w={700} y={g.line(4)} left c={C.dim} s={30}>k′: related to k, not the same</Cap>
      <Steps x={100} y={490} s={28} gap={12} rows={[
        {t: 'plus 3 2', at: '19.20s'}, {t: 'plus 3 (Nat.succ (Nat.succ Nat.zero))', at: '20.96s'},
        {t: 'Nat.succ (plus 3 (Nat.succ Nat.zero))', at: '23.92s', glow: 'Nat.succ', glowOut: '26.60s'}, {t: 'Nat.succ (Nat.succ (plus 3 Nat.zero))', at: '26.60s', glow: 'Nat.succ (Nat.succ', glowOut: '29.28s'},
        {t: 'Nat.succ (Nat.succ 3)', at: '29.28s', glow: '3', glowAt: '30.56s'}, {t: '5', at: '37.20s'},
      ]} />
      <Svg>
        <Beads x={A.cap} y={A.y} n={nTop} o={Math.min(1, str * 1.4)} mod={i => nTop === 5 && i < 2 ? {glow: 1 - S.lin('35.12s', 20, 14)} : undefined} />
        <Beads x={Bs.cap} y={Bs.y} n={2} o={Math.min(1, str * 1.4)} mod={i => ({o: (i === 0 ? b1 : b2) > 0 ? 0 : 1})} />
        {nTop === 3 && b1 > 0 ? <circle cx={moving(fromX(0), toX(0), b1, 0).x} cy={moving(fromX(0), toX(0), b1, 0).y} r={23} fill={rgba(C.violet, 0.78)} stroke={C.violet} strokeWidth={4} /> : null}
        {nTop === 3 && b2 > 0 ? <circle cx={moving(fromX(1), toX(1), b2, 0).x} cy={moving(fromX(1), toX(1), b2, 0).y} r={23} fill={rgba(C.violet, 0.78)} stroke={C.violet} strokeWidth={4} /> : null}
      </Svg>
      {str > 0 ? <div style={{position: 'absolute', left: 1250, top: A.y - 22, opacity: str * (1 - S.lin('37.20s', 6)), ...txt(36, 700, C.gold, true)}}>3</div> : null}
      {str > 0 ? <div style={{position: 'absolute', left: 1250, top: Bs.y - 22, opacity: str * (1 - b1), ...txt(36, 700, C.gold, true)}}>2</div> : null}
      {S.on('37.20s') ? <div style={{position: 'absolute', left: 1250, top: A.y - 22, opacity: S.lin('37.20s', 8), ...txt(36, 800, C.gold, true)}}>5</div> : null}
      {S.on('31.76s') ? <Illus x={1300} y={Bs.y + 70} at="31.76s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-4
export const F27: React.FC = () => {
  const S = useS();
  const gT = cg(100, 250, 26), gM = cg(960, 250, 26);
  const WX = 140, WY = 560, WW = 190, WH = 96;
  const win3 = S.on('17.64s') ? S.lin('17.64s', 8) : 0;
  const tp = S.ease('18.24s', 40);
  const fxOn = S.on('18.24s') && !S.on('19.80s');
  const hand = S.on('19.80s');
  const seven = S.on('19.84s') ? S.sp('19.84s') : 0;
  const off7 = S.on('20.72s') ? S.ease('20.72s', 16) : 0;
  const two = S.on('22.40s') ? S.sp('22.40s') : 0;
  const off2 = S.on('22.96s') ? S.ease('22.96s', 16) : 0;
  const bump = S.on('22.96s') ? Math.sin(Math.PI * clamp01(S.lin('22.96s', 10, 14))) : 0;
  const capG = S.on('25.20s') ? S.lin('25.20s', 10) : 0;
  const R1 = 800, R2 = 940;
  const c7 = 820, c2 = 820;
  const gE = cg(1000, 600, 28);
  return (
    <>
      <H color={C.blue} at="0.20s">Multiplying and subtracting</H>
      <LeanCard x={100} y={250} w={820} s={26} at="4.80s" lines={['def times (n : Nat) (k : Nat) : Nat :=', '  match k with', '  | Nat.zero => Nat.zero', "  | Nat.succ k' => plus n (times n k')"]}
        hl={[{at: '12.40s', a: 3, b: 3, until: '16.40s'}, {at: '16.40s', a: 4, b: 4, until: 's1'}]} />
      <Cap at="4.80s" d={8} x={100} w={820} y={448} left c={C.blue} s={30} it={false} w8={700}>repeated plus</Cap>
      <LeanCard x={960} y={250} w={860} s={26} at="8.16s" lines={['def minus (n : Nat) (k : Nat) : Nat :=', '  match k with', '  | Nat.zero => n', "  | Nat.succ k' => pred (minus n k')"]}
        hl={[{at: '12.40s', a: 3, b: 3, until: '16.40s'}, {at: '16.40s', a: 4, b: 4, until: 's1'}]} />
      <Cap at="8.16s" d={8} x={960} w={860} y={448} left c={C.blue} s={30} it={false} w8={700}>repeated pred</Cap>
      {/* three beads in a window, tiled four times */}
      {win3 > 0 && !hand ? (
        <div style={{position: 'absolute', left: WX, top: WY, width: WW * (1 + 3 * tp), height: WH, overflow: 'hidden', opacity: win3}}>
          <Fx x={0} y={0} w={WW * 4} h={WH} effects={fxOn ? [tile({horizontal: true, vertical: false})] : []}>
            <div style={{position: 'absolute', left: 0, top: 0, width: WW, height: WH, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${C.dim}`, background: '#1b1e24'}}>
              <svg width={WW} height={WH} style={{position: 'absolute', left: 0, top: 0}}>
                <line x1={0} y1={WH / 2} x2={WW} y2={WH / 2} stroke={C.dim} strokeWidth={4} />
                {[0, 1, 2].map(i => <circle key={i} cx={WW / 2 + (i - 1) * 58} cy={WH / 2} r={23} fill={rgba(C.violet, 0.78)} stroke={C.violet} strokeWidth={4} />)}
              </svg>
            </div>
          </Fx>
        </div>
      ) : null}
      {hand ? <Svg><Beads x={WX + WW * 4 + 10} y={WY + WH / 2} n={12} gap={63} o={S.lin('19.80s', 6)} capLabel="" /></Svg> : null}
      {win3 > 0 ? <Illus x={WX} y={WY - 46} at="17.64s" /> : null}
      {/* seven take away two; two take away seven */}
      <Svg>
        <Beads x={c7} y={R1} n={7} o={Math.min(1, seven * 1.4)} capLabel="" mod={i => i < 2 ? {dx: -off7 * 160, dy: -off7 * 20, o: 1 - off7 * 0.8, dash: off7 > 0.5} : undefined} />
        <Beads x={c2} y={R2} n={2} o={Math.min(1, two * 1.4)} capLabel="" capGlow={capG} capDx={bump * 0} cordFrom={c2 - 160 + bump * 10} mod={i => ({dx: -off2 * 180, o: 1 - off2 * 0.8, dash: off2 > 0.5})} />
      </Svg>
      <Cap at="25.20s" x={c2 + 90} w={320} y={R2 - 20} left c={C.gold} s={30} w8={700}>pred stops at zero</Cap>
      <LeanCard x={1000} y={600} w={440} s={28} at="18.88s" lines={['#eval times 3 4', {t: '#eval minus 7 2', at: '21.44s'}, {t: '#eval minus 2 7', at: '23.80s'}]} />
      <Says x={1470} y={gE.line(1) - 44} w={160} s={28} at="18.88s" minRows={3} rows={[{t: '12'}, {t: '5', at: '21.44s'}, {t: '0', at: '23.80s'}]} />
    </>
  );
};

// ---------------------------------------------------------------- S5-5
export const F28: React.FC = () => {
  const S = useS();
  const g = cg(100, 250, 30);
  const CAP = 1700, BY = 330, n = 6;
  const nS = S.on('17.84s') ? S.lin('17.84s', 8) : 0;
  const peelTry = S.on('17.84s') ? Math.sin(Math.PI * clamp01(S.lin('17.84s', 18, 6))) : 0;
  const saw = S.on('20.32s') ? S.ease('20.32s', 20) : 0;
  const cut = S.on('20.32s') ? S.ease('20.32s', 18, 20) : 0;
  const cutX = (beadX(CAP, n, 1) + beadX(CAP, n, 2)) / 2;
  const q = S.on('25.12s') ? S.lin('25.12s', 8) : 0;
  // the second string: div 5 0, the saw takes nothing
  const BY2 = 860, CAP2 = 1700;
  const s2 = S.on('27.68s') ? S.lin('27.68s', 10) : 0;
  const saw2 = S.on('30.56s') ? S.lin('30.56s', 22) : 0;
  const loop = S.on('33.76s') ? S.ease('33.76s', 18) * (1 - S.lin('36.88s', 12)) : 0;
  const sawEl = (x: number, y: number, o: number) => o <= 0 ? null : (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <path d="M-8,-90 L8,-90 L8,40 L-8,40 Z" fill={rgba(C.slate, 0.6)} stroke={C.slate} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M8,${-80 + i * 18} l8,9 l-8,9`} fill="none" stroke={C.slate} strokeWidth={2} />)}
      <rect x={-22} y={-140} width={44} height={56} rx={10} fill={rgba(WOOD, 0.3)} stroke={WOOD} strokeWidth={3} />
    </g>
  );
  return (
    <>
      <H color={C.red} at="0.20s">Not every recursion is structural</H>
      <LeanCard x={100} y={250} w={760} s={30} at="2.80s" lines={['def div (n : Nat) (k : Nat) : Nat :=', '  if n < k then', '    0', '  else Nat.succ (div (n - k) k)']} hl={[{at: '9.52s', a: 4, b: 4, until: 's1'}]} />
      <Cap at="2.80s" d={8} x={100} w={760} y={448} left c={C.dim} s={30}>division as repeated subtraction</Cap>
      <CHi g={g} l={2} a={5} b={10} o={win(S, '6.80s', '8.56s')} />
      <CHi g={g} l={3} a={4} b={5} o={win(S, '8.56s', '9.52s')} />
      <Nope x={100} y={520} w={760} at="14.88s" msg={['fail to show termination for', '  div', '…', 'failed to prove termination', '⊢ n - k < n']} plain="Smaller, but not by peeling a bead." plainAt="25.12s" />
      {/* n as beads: the peel would lift the outer bead; the recursion saws off a piece the size of k instead */}
      <Svg>
        <Beads x={CAP} y={BY} n={n} o={nS} capLabel="" mod={i => i < 2 ? {dy: (i === 0 ? -peelTry * 40 : 0) + cut * 10, dx: -cut * 120, o: 1 - 0.5 * cut} : undefined} />
        {sawEl(cutX, BY - 40 + saw * 50, saw * (1 - S.lin('20.32s', 10, 34)))}
        <Beads x={CAP2} y={BY2} n={5} o={s2} capLabel="" />
        {sawEl(lerp(beadX(CAP2, 5, 0) - 60, beadX(CAP2, 5, 0) - 30, saw2), BY2 - 40 + Math.sin(Math.PI * saw2) * 50, saw2 > 0 && saw2 < 1 ? 1 : 0)}
        {loop > 0 ? <path d={`M1450,600 C1580,560 1580,720 1450,690`} fill="none" stroke={C.red} strokeWidth={5} opacity={loop} /> : null}
        {loop > 0 ? <polygon points={`1444,689 1464,678 1462,702`} fill={C.red} opacity={loop} /> : null}
      </Svg>
      {nS > 0 ? <div style={{position: 'absolute', left: beadX(CAP, n, 4) - 8, top: BY + 40, opacity: nS, ...txt(30, 700, C.gold, true)}}>n</div> : null}
      {cut > 0.5 ? <div style={{position: 'absolute', left: beadX(CAP, n, 0) - 140, top: BY + 40, ...txt(28, 700, C.slate, true)}}>k</div> : null}
      {q > 0 ? <div style={{position: 'absolute', left: beadX(CAP, n, 3) - 20, top: BY - 110, opacity: q, ...txt(56, 800, C.slate)}}>?</div> : null}
      {S.on('17.84s') ? <Illus x={beadX(CAP, n, 0) - 30} y={BY + 90} at="17.84s" /> : null}
      <Steps x={960} y={520} s={28} arrowC={C.red} rows={[
        {t: 'div 5 0', at: '27.68s', c: C.red}, {t: 'Nat.succ (div (5 - 0) 0)', at: '29.84s', c: C.red}, {t: 'Nat.succ (div 5 0)', at: '31.44s', c: C.red}, {t: '…', at: '33.76s', c: C.red},
      ]} />
      {loop > 0 ? <div style={{position: 'absolute', left: 960, top: 760, opacity: loop, ...txt(30, 700, C.red)}}>with k = 0, it never stops</div> : null}
      <Cap at="38.64s" x={100} w={1720} y={960} c={C.green} s={34} it={false} w8={800}>Give Lean a reason the function stops, and it accepts it</Cap>
    </>
  );
};
