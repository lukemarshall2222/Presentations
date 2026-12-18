// S2 load and store.
import React from 'react';
import {halftoneLinearGradient} from '@remotion/effects/halftone-linear-gradient';
import {C, FONT, rgba, useS, Ring} from '../kit';
import {Fx, Illus, Note, TH, ThreadTag} from '../series';
import {RustCard, TerminalCard, rustGeom, paintRust} from '../rustkit';
import {A, M, G, Tx, Room, Board, Person, LOOK, Painting, Easel, Slip, Ribbons, mix, seg, cl, arc} from '../world';
import * as X from '../code';

// S2-1: the board; load copies, store replaces, through &
export const S0201: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 130, 34);
  const ld = S.ease('load', 20), st = S.ease('store', 24, 4), swapped = st > 0.5, amp = S.ease('amp', 14);
  const bx = 1080, by = 430, bw = 480, bh = 290;
  return (
    <>
      <Room id="21" floor={880} lamp={[1300, 520]} />
      <RustCard code={X.SIGS} x={100} y={130} s={34} at={0} hl={[{line: 0, at: 'load', out: 'store'}, {line: 1, at: 'store', out: 'plain'}]} />
      <G><path d={`M${g.colX(13)},${g.lineTop(1) + 46} h${5 * g.cw * amp}`} stroke={C.gold} strokeWidth={7} strokeLinecap="round" /></G>
      <Board x={bx} y={by} w={bw} h={bh} name="a: AtomicI32" v={swapped ? '8' : '7'} s={180} cords glow={st * (1 - S.lin('store', 30, 30))} />
      {/* store: an attendant swaps the number whole */}
      <G>
        <Person {...LOOK.A} x={mix(1900, 1690, S.ease('store', 22, -14))} y={960} s={1.45} f={-1} l={[mix(-50, -104, st), mix(-150, -258, st)]} r={[-40, -170]} o={S.lin('store', 8, -14)} tag="store(8)" />
        {/* load: a bidder at the back raises opera glasses */}
        <Person {...LOOK.main} x={340} y={960} s={1.45} f={1} l={[mix(-40, 30, ld), mix(-120, -262, ld)]} r={[mix(50, 46, ld), mix(-120, -258, ld)]} tag="load()"
          front={ld > 0.3 ? <g transform="translate(44,-270)" opacity={seg(ld, 0.3, 0.7)}><rect x={-16} y={-13} width={34} height={14} rx={6} fill={A.brass} /><rect x={-16} y={2} width={34} height={14} rx={6} fill={A.brassD} /><rect x={14} y={-16} width={10} height={34} rx={4} fill={A.ink} /></g> : null} />
        {ld > 0 ? <g opacity={ld}><path d={`M450,552 L${mix(450, 620, ld)},480 M450,580 L${mix(450, 620, ld)},700`} stroke={rgba(A.brassL, 0.35)} strokeWidth={4} strokeDasharray="10 10" /><circle cx={740} cy={590} r={128} fill={A.greenD} stroke={A.brass} strokeWidth={16} /><text x={740} y={638} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={130} fill={A.brassL}>7</text></g> : null}
      </G>
      <Tx x={610} y={740} w={260} center s={32} b={700} c={A.brassL} o={S.lin('load', 12, 12)}>a copy</Tx>
      {swapped ? (() => { const p = S.lin('store', 26, 14); const [x, y] = arc(1270, 520, 1450, 1120, p, 60); return p < 1 ? <Slip x={x} y={y} w={120} h={150} s={96} rot={p * 50}>7</Slip> : null; })() : null}
      {/* onlookers, each holding a & */}
      <G>{[TH.main, TH.A, TH.B, TH.C].map((c, i) => { const L = [LOOK.auct, LOOK.D, LOOK.B, LOOK.C][i], p = S.ease('amp', 16, i * 4); void c; return <g key={i}><Person {...L} x={920 + i * 190} y={1230} s={1.25} f={0} r={[mix(40, 54, p), mix(-120, -300, p)]} front={p > 0.1 ? <g transform="translate(54,-336)" opacity={p}><rect x={-28} y={-30} width={56} height={56} rx={12} fill={C.gold} stroke={A.ink} strokeWidth={3} /><text x={0} y={14} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={42} fill={A.ink}>&amp;</text></g> : undefined} /></g>; })}</G>
      {S.on('plain') ? <div style={{position: 'absolute', left: 100, top: 290, opacity: S.lin('plain', 12), background: '#1b1e25', border: `3px solid ${rgba(C.red, 0.8)}`, borderRadius: 14, padding: '12px 26px', fontFamily: M, fontSize: 34, fontWeight: 700}}>{paintRust('&i32')}<span style={{fontFamily: FONT, color: C.red, marginLeft: 22}}>can't be changed</span></div> : null}
      <Ribbons on={0} />
    </>
  );
};

// S2-2: the porter and the lamp
export const S0202: React.FC = () => {
  const S = useS();
  const f = S.f, on = S.on('set', 4);
  // trips: 150 frames each, out and back; the last one finishes at {finish}
  const end = S.at('finish', 14), T = 118, ph = f < end ? (((f - end) % T) + T) % T / T : 1;
  const out = ph < 0.5, p = out ? ph * 2 : 2 - ph * 2; const stopped = f >= end;
  const px = stopped ? 1010 : mix(1010, 1640, p);
  const minute = S.ease('minute', 16);
  return (
    <>
      <Room id="22" floor={900} lamp={[1000, 620]} />
      <RustCard code={X.STOP_LOOP} x={100} y={130} s={31} at={0} title="background thread" border={TH.A} hl={[{line: 0, at: 'check', out: 'listen'}, {line: 0, at: 'finish', color: C.red}]} />
      <RustCard code={X.STOP_MATCH} x={720} y={130} s={26} at="listen" title="main thread" border={TH.main} hl={[{line: 3, at: 'stop', out: 'set'}]} />
      <RustCard code={X.STOP_SET} x={100} y={370} s={31} at="set" border={TH.main} d={-4} hl={[{line: 0, at: 'set', d: 6, color: C.red}]} />
      {S.on('listen') ? <TerminalCard x={100} y={500} s={26} w={600} cmd="" title="Terminal" at="listen" rows={5} lines={[{t: 'hlep', at: 'listen', d: 14, c: '#fff'}, {t: 'unknown command: "hlep"', at: 'listen', d: 22}, {t: 'help', at: 'listen', d: 36, c: '#fff'}, {t: 'commands: help, stop', at: 'listen', d: 42}, {t: 'stop', at: 'stop', d: 8, c: '#fff'}]} /> : null}
      {/* the store door, the lamp, the stage */}
      <G>
        <rect x={880} y={606} width={210} height={296} fill="#0b0f0d" stroke={A.woodL} strokeWidth={16} />
        {on ? <circle cx={985} cy={550} r={90} fill={C.red} opacity={0.18} /> : null}
        <rect x={955} y={574} width={60} height={14} rx={4} fill={A.brassD} /><path d="M958,574 A27,27 0 1 1 1012,574 Z" fill={on ? C.red : '#4a5a52'} stroke={A.brass} strokeWidth={5} /><path d="M970,558 q4,-14 14,-16" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M1560,900 L1900,900 L1960,1000 L1500,1000 Z" fill={A.redD} /><rect x={1500} y={996} width={460} height={22} fill="#4d151a" />
        {Array.from({length: 2}, (_, i) => <Painting key={i} id={`22s${i}`} x={1570 + i * 150} y={790 - i * 4} w={140} h={104} v={i} />)}
        {minute > 0 ? <g opacity={minute}><path d="M1080,720 h460 M1080,704 v32 M1540,704 v32" stroke={A.brassL} strokeWidth={5} /></g> : null}
        {/* trolley and porter */}
        <g transform={`translate(${px + (stopped || out ? 96 : -96)},960)`}><rect x={-62} y={-40} width={124} height={12} rx={4} fill={A.brassD} /><circle cx={-42} cy={-14} r={15} fill="#15181c" stroke={A.brass} strokeWidth={4} /><circle cx={42} cy={-14} r={15} fill="#15181c" stroke={A.brass} strokeWidth={4} />{out && !stopped ? <Painting id="22t" x={-56} y={-122} w={112} h={82} v={2} /> : null}</g>
        <Person {...LOOK.A} x={px} y={962} s={1.02} f={stopped ? 0 : out ? 1 : -1} walk={stopped ? undefined : f / 4.2} l={stopped ? undefined : out ? [40, -128] : [-60, -120]} r={stopped ? undefined : out ? [64, -124] : [-40, -126]} look={ph < 0.08 || stopped ? -0.8 : 0} apron=" " />
      </G>
      {minute > 0 ? <Tx x={1100} y={640} w={440} center s={36} b={800} c={A.brassL} o={minute}>up to one round</Tx> : null}
      <Tx x={1040} y={530} s={34} mono b={700} c={on ? C.red : C.dim}>{on ? 'STOP = true' : 'STOP = false'}</Tx>
      <Ribbons on={0} />
    </>
  );
};

// S2-3: a poster printing itself in halftone; flashes are the once-a-second looks
const POS = {x: 880, y: 140, w: 770, h: 560};
const Poster: React.FC<{id: string}> = ({id}) => (
  <div style={{position: 'absolute', inset: 0, background: '#efe3c6', color: A.ink, overflow: 'hidden'}}>
    <svg width={POS.w} height={POS.h}><Painting id={id} x={40} y={96} w={POS.w - 80} h={POS.h - 190} v={0} frame={false} /></svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 52, letterSpacing: 6}}>GRAND SALE</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 40}}>one hundred lots</div>
  </div>
);
const SHOWN = [0, 21, 44, 66, 88];
export const S0203: React.FC = () => {
  const S = useS();
  const f0 = S.at('items'), f1 = S.at('hundred', 4);
  const p = cl((S.f - f0) / (f1 - f0));
  const n = Math.floor(p * 100);
  // the look moments: when the bar crosses each recorded count
  const looks = SHOWN.map(v => f0 + (f1 - f0) * (v / 100)), since = looks.filter(t => S.f >= t && S.on('once'));
  const lastLook = since.length ? since[since.length - 1] : -99, fl = S.on('once') ? Math.max(0, 1 - (S.f - lastLook) / 9) : 0;
  const li = since.length - 1;
  return (
    <>
      <Room id="23" floor={930} lamp={[1260, 420]} />
      <RustCard code={X.PROG_W} x={100} y={130} s={26} at={0} border={TH.A} w={730} hl={[{line: 2, at: 'stores', out: 'once'}]}><ThreadTag name="background" c={TH.A} s={24} style={{position: 'absolute', right: 18, top: 18}} /></RustCard>
      <RustCard code={X.PROG_M} x={100} y={346} s={26} at="once" border={TH.main} w={730} hl={[{line: 1, at: 'once', d: 8, out: 'hundred'}, {line: 2, at: 'hundred'}]}><ThreadTag name="main" c={TH.main} s={24} style={{position: 'absolute', right: 18, top: 18}} /></RustCard>
      <TerminalCard x={100} y={644} w={730} s={26} cmd="" rows={6} at="once" lines={X.PROG_OUT.split('\n').map((t, i) => ({t, at: i < 5 ? Math.max(looks[i], S.at('once', 4)) : S.at('hundred', 8), c: i === 5 ? C.green : undefined}))} style={{transform: 'scale(1)'}} />
      <div style={{position: 'absolute', left: POS.x - 16, top: POS.y - 16, width: POS.w + 32, height: POS.h + 32, background: A.woodD, borderRadius: 8, boxShadow: '0 20px 50px rgba(0,0,0,0.55)'}} />
      <div style={{position: 'absolute', left: POS.x, top: POS.y, width: POS.w, height: POS.h, background: '#f6edd8'}} />
      {p > 0 ? <Fx x={POS.x} y={POS.y} w={POS.w} h={POS.h} effects={p < 1 ? [halftoneLinearGradient({colorMode: 'source', gridSize: 14, firstStopDotSize: 22, secondStopDotSize: 0, firstStopPosition: [mix(-0.28, 1, p), 0.5], secondStopPosition: [mix(0, 1.28, p), 0.5]})] : []}><Poster id="23p" /></Fx> : null}
      {/* what main saw: a flash and a mark at the edge */}
      <G>
        {S.on('once') ? looks.map((t, i) => S.f >= t && S.f >= S.at('once') ? <g key={i} opacity={i === li ? 1 : 0.55}><path d={`M${POS.x + POS.w * SHOWN[i] / 100},${POS.y + POS.h + 18} l-16,28 h32 z`} fill={TH.main} /><text x={POS.x + POS.w * SHOWN[i] / 100} y={POS.y + POS.h + 84} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={34} fill={TH.main}>{SHOWN[i]}</text></g> : null) : null}
      </G>
      {fl > 0 ? <div style={{position: 'absolute', left: POS.x - 120, top: POS.y - 60, width: POS.w + 240, height: POS.h + 120, background: `radial-gradient(circle at ${((120 + POS.w * (SHOWN[li] ?? 0) / 100) / (POS.w + 240)) * 100}% 60%, rgba(255,255,255,${0.75 * fl}), rgba(255,255,255,0) 45%)`}} /> : null}
      <Board x={1330} y={800} w={320} h={170} name="num_done" v={n} s={96} />
      <G><Person {...LOOK.main} x={1010} y={1014} s={0.7} f={1} l={[30, -236]} r={[44, -236]} front={<g transform="translate(44,-240)"><rect x={-26} y={-24} width={50} height={36} rx={5} fill="#16181d" stroke={A.brass} strokeWidth={3} /><circle cx={18} cy={-6} r={11} fill="#59626f" /><rect x={-12} y={-40} width={22} height={16} rx={3} fill={fl > 0.1 ? '#fff' : '#9aa3b5'} /></g>} /></G>
      <Tx x={1080} y={846} w={240} s={28} b={700} c={C.dim} o={S.lin('one', 12)}>{'one writes,\none reads,\nno lock'}</Tx>
      <Ribbons on={0} />
    </>
  );
};

// S2-4: the red carpet between "done" and "noticed"
export const S0204: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 130, 32);
  const L = 470, W = 1140, y1 = 470, y2 = 760, t0 = 760, ms = 2.05;                    // px per ms after the last item
  const late = S.ease('sleeps', 60), lx = t0 + 342 * ms;
  const roll = S.ease('now', 26), tap = S.ease('unpark', 14);
  const nx = mix(t0 + 342 * ms, t0, roll);
  void g; void L; void W;
  const Carpet = ({x0, x1, y}: {x0: number; x1: number; y: number}) => x1 - x0 < 2 ? null : (
    <g><rect x={x0} y={y - 34} width={x1 - x0} height={68} fill={A.red} /><rect x={x0} y={y - 26} width={x1 - x0} height={6} fill={A.brass} /><rect x={x0} y={y + 20} width={x1 - x0} height={6} fill={A.brass} /></g>);
  const Pin = ({x, y, c, up}: {x: number; y: number; c: string; up?: boolean}) => <g><line x1={x} y1={y + (up ? 0 : 40)} x2={x} y2={y - 78} stroke={c} strokeWidth={7} strokeLinecap="round" /><circle cx={x} cy={y - 88} r={16} fill={c} /></g>;
  const lane = (y: number, t: string) => <g><line x1={300} y1={y} x2={1660} y2={y} stroke={rgba('#ffffff', 0.18)} strokeWidth={6} strokeLinecap="round" /><text x={280} y={y + 12} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={38} fill={C.text}>{t}</text></g>;
  return (
    <>
      <Room id="24" floor={960} lamp={[1000, 560]} />
      {!S.on('park') ? <RustCard code={X.SLEEP} x={100} y={130} s={26} title="main thread" border={TH.main} hl={[{line: 0, at: 'sleeps', color: C.red}]} /> : <RustCard code={X.PARK} x={100} y={130} s={26} title="main thread" border={TH.main} at="park" hl={[{line: 0, at: 'park', d: 4, out: 'unpark'}, {line: 0, at: 'still', from: 21, to: 43, color: C.green}]} />}
      <RustCard code={X.UNPARK} x={886} y={130} s={26} title="background thread" border={TH.A} at="wake" hl={[{line: 1, at: 'unpark'}]} w={840} />
      <G>
        {lane(y1, 'sleep')}
        {S.on('last') ? <><Carpet x0={t0} x1={mix(t0, lx, late)} y={y1} />{late > 0 && late < 1 ? <circle cx={mix(t0, lx, late)} cy={y1} r={mix(44, 20, late)} fill={A.redD} stroke={A.brass} strokeWidth={5} /> : null}<Pin x={t0} y={y1} c={TH.A} />{late >= 0.98 ? <Pin x={lx} y={y1} c={TH.main} /> : null}</> : null}
        {[0, 1, 2, 3].map(i => <rect key={i} x={330 + i * 106} y={y1 - 22} width={96} height={44} rx={9} fill={rgba(TH.A, 0.8)} opacity={S.lin(0, 10, i * 4)} />)}
        {S.on('wake') ? <g opacity={S.lin('wake', 12)}>{lane(y2, 'park')}{[0, 1, 2, 3].map(i => <rect key={i} x={330 + i * 106} y={y2 - 22} width={96} height={44} rx={9} fill={rgba(TH.A, 0.8)} />)}
          <Carpet x0={t0} x1={nx} y={y2} />{roll > 0 && roll < 1 ? <circle cx={nx} cy={y2} r={mix(20, 44, roll)} fill={A.redD} stroke={A.brass} strokeWidth={5} /> : null}<Pin x={t0} y={y2} c={TH.A} />
          {roll < 0.97 ? <Pin x={nx} y={y2} c={TH.main} /> : <Pin x={t0 + 34} y={y2} c={TH.main} />}</g> : null}
        {/* the worker taps main on the shoulder */}
        {S.on('park') ? <g opacity={S.lin('park', 10)}><Person {...LOOK.A} x={1330} y={1004} s={0.86} f={1} r={[mix(50, 108, tap), mix(-120, -214, tap)]} l={[-36, -120]} tag="worker" /><Person {...LOOK.main} x={1470} y={1004} s={0.86} f={1} look={1 - S.ease('now', 10) * 1.4} l={[-10, -120]} r={[40, -130]} tag="main" /></g> : null}
      </G>
      <Tx x={t0 - 160} y={y1 - 150} w={320} center s={30} b={700} c={TH.A} o={S.lin('last', 10)}>last item done</Tx>
      <Tx x={lx - 160} y={y1 - 150} w={320} center s={30} b={700} c={TH.main} o={S.lin('late', 10)}>main notices</Tx>
      <Tx x={t0} y={y1 + 44} w={342 * ms} center s={48} b={800} c={C.red} o={S.lin('late', 12)}>342 ms late</Tx>
      <Tx x={t0 + 70} y={y2 - 108} s={48} b={800} c={C.green} o={S.lin('now', 12, 16)}>0 ms</Tx>
      <Note x={300} y={y2 + 52} w={960} s={25} at="now" d={26}>both timed on one ARM64 laptop; with unpark it now prints after every item, too</Note>
      <Ribbons on={0} />
    </>
  );
};

// S2-5: two valuers, one blank card, two identical answers
export const S0205: React.FC = () => {
  const S = useS();
  const two = S.ease('two', 26), w = S.ease('work', 18, 4), over = S.ease('over', 20), first = S.ease('work', 18, 30), vis = S.ease('noharm', 40);
  const cx = 1330, card = (extra: React.CSSProperties) => ({position: 'absolute' as const, width: 190, height: 96, background: `linear-gradient(175deg, ${A.paper}, ${A.paperD})`, border: `3px solid ${A.inkSoft}`, boxSizing: 'border-box' as const, color: A.ink, fontFamily: M, fontSize: 54, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.45)', ...extra});
  const Note2 = ({x, t, o}: {x: number; t: number; o: number}) => <g transform={`translate(${x},0)`} opacity={o}><path d="M-44,-190 L0,-178 L44,-190 V-132 L0,-118 L-44,-132 Z" fill={A.paper} stroke={A.inkSoft} strokeWidth={3} /><path d="M0,-178 V-118" stroke={A.inkSoft} strokeWidth={3} />{t > 0 ? <text x={22} y={-144} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={22} fill={A.ink} opacity={t}>400</text> : null}</g>;
  return (
    <>
      <Room id="25" floor={880} lamp={[1330, 460]} />
      <RustCard code={X.GETX} x={100} y={130} s={30} hl={[{line: 4, at: 'first', out: 'zero'}, {line: 5, at: 'first', d: 12, out: 'zero'}, {line: 3, at: 'zero', out: 'two'}, {line: 2, at: 'two', out: 'twice', color: C.gold}, {line: 4, at: 'work', out: 'over'}, {line: 5, at: 'over', out: 'race'}]} />
      <G><Easel x={cx} y={960} s={1.5} /><Painting id="25" x={cx - 240} y={330} w={480} h={350} v={1} /></G>
      <div style={card({left: cx - 95, top: 706, fontSize: 30, color: A.inkSoft})}>{S.on('zero') ? '0' : ''}</div>
      {first > 0 ? (() => { const [x, y] = arc(1010, 800, cx - 95, 706, first, 60); return <div style={card({left: x, top: y})}>400</div>; })() : null}
      {over > 0 ? (() => { const [x, y] = arc(1580, 800, cx - 95, 706, over, 60); return <div style={card({left: x, top: y, borderColor: TH.B})}>400</div>; })() : null}
      <G>
        <g opacity={cl(two * 3)}>
          <Person {...LOOK.A} x={mix(760, 1000, two)} y={985} s={1.35} f={1} l={[2, -138]} r={[60, -146]} walk={two < 0.98 ? two * 14 : undefined} front={<Note2 x={44} t={w} o={1} />} />
          <Person {...LOOK.B} x={mix(1980, 1660, two)} y={985} s={1.35} f={-1} l={[-60, -146]} r={[-2, -138]} walk={two < 0.98 ? two * 14 : undefined} front={<Note2 x={-44} t={w} o={1} />} />
        </g>
        {vis > 0 ? <Person {...LOOK.C} x={mix(700, 780, vis)} y={1012} s={1.2} f={1} walk={vis < 0.98 ? vis * 8 : undefined} tag="x = 400" /> : null}
      </G>
      <Tx x={104} y={594} s={42} b={800} c={C.gold} o={S.lin('twice', 10)}>calculated 2 times</Tx>
      {S.on('race') ? <div style={{opacity: S.lin('race', 12)}}>
        <Tx x={104} y={654} s={34} b={700} c={A.brassL}>a race: the order varies</Tx>
        <Tx x={104} y={700} s={32} b={700} c={C.dim}>{'not a data race: that would be\nundefined behaviour'}</Tx></div> : null}
      <Ring x={420} y={720} r={84} />
      <Ribbons on={0} />
    </>
  );
};

// S2-6: one at the easel, the rest on chairs behind a rope
export const S0206: React.FC = () => {
  const S = useS();
  const one = S.ease('one', 26), lock = S.ease('lock', 20), rise = S.ease('lock', 18, 14);
  const L = [LOOK.main, LOOK.B, LOOK.C, LOOK.D];
  const ropeY = (x: number) => 790 + Math.sin(((x - 1060) / 540) * Math.PI) * mix(54, 0, 0);
  void ropeY;
  return (
    <>
      <Room id="26" floor={880} lamp={[1330, 460]} />
      <RustCard code={X.ONCE} x={100} y={130} s={31} at="lib" hl={[{line: 2, at: 'lock'}]} />
      <G>
        <Easel x={1390} y={940} s={1.45} /><Painting id="26" x={1160} y={300} w={460} h={335} v={1} />
        <Person {...LOOK.A} x={mix(1000, 1180, one)} y={975} s={1.35} f={1} walk={one < 0.97 ? one * 10 : undefined} l={[-30, -130]} r={[mix(50, 88, S.ease('lock', 12)), mix(-130, -232, S.ease('lock', 12))]} tag="one works" />
      </G>
      <div style={{position: 'absolute', left: 1295, top: 662, width: 190, height: 96, background: `linear-gradient(175deg, ${A.paper}, ${A.paperD})`, border: `3px solid ${A.inkSoft}`, boxSizing: 'border-box', color: A.ink, fontFamily: M, fontSize: 54, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={{opacity: lock}}>400</span></div>
      <G>
        {/* four chairs fill, then all four rise together */}
        {L.map((k, i) => { const x = 190 + i * 190, p = S.ease('wait', 14, i * 5), sit = p * (1 - rise); return <g key={i}>
          <path d={`M${x - 46},1000 V${780} M${x - 46},900 H${x + 50} V1000`} stroke={A.woodL} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={x - 54} y={886} width={112} height={18} rx={7} fill={A.red} />
          {p > 0 ? <g opacity={cl(p * 2)}><g opacity={sit > 0.5 ? 1 : 0}><path d={`M${x},890 H${x + 62} V992`} stroke="#23252e" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g><Person {...k} x={x} y={mix(1000, 1032, sit)} s={1.15} f={1} legs={sit <= 0.5} l={[-10, -130]} r={[40, -126]} look={rise > 0.5 ? -0.4 : 0} /></g> : null}
        </g>; })}
        {/* the rope */}
        <g><rect x={930} y={770} width={16} height={236} rx={7} fill={A.brass} /><circle cx={938} cy={764} r={17} fill={A.brassL} /><ellipse cx={938} cy={1008} rx={40} ry={10} fill={A.brassD} /></g>
        <path d={`M938,800 Q${mix(1400, 1000, lock)},${mix(960, 1030, lock)} ${mix(1860, 1040, lock)},${mix(800, 1006, lock)}`} stroke={A.redL} strokeWidth={18} fill="none" strokeLinecap="round" opacity={one > 0.6 ? 1 : 0.0 + one} />
        {lock < 0.95 ? <g opacity={1 - lock}><rect x={1856} y={770} width={16} height={236} rx={7} fill={A.brass} /><circle cx={1864} cy={764} r={17} fill={A.brassL} /></g> : null}
      </G>
      <Illus x={100} y={378} t="for example" at="lib" />
      <Tx x={100} y={440} s={40} b={800} c={C.teal} mono o={S.lin('lib', 12)}>{'std::sync::Once\nstd::sync::OnceLock'}</Tx>
      <Ribbons on={0} />
    </>
  );
};
