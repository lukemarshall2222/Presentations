// Scenes for section 2: Where Verus looks
import React from 'react';
import {evolvePath, getPointAtLength, getLength} from '@remotion/paths';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Padlock, Mark} from '../verus';
import {Illus} from '../fx';
import {TrustMap, CornerMap, TBox, Typed, RLine, LockBadge, Lbl, Band, lerp, clamp01, lineY, colX, cardH, txt, mono, TILES, CORNER, MAP_W, WALL, GREY} from '../motifs';

// ---------------------------------------------------------------- F04 The trust map
const IN = 14; // the patrol path's inset from the wall
const patrol = (() => {
  const x = WALL.x + IN, y = WALL.y + IN, w = WALL.w - 2 * IN, h = WALL.h - 2 * IN, r = 10;
  return `M${x},${y + h / 2} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} Z`;
})();

/** S2-1: the map pushes in from its corner; a patrol dot walks the inside of the wall; its sight-lines stop
    at the wall; the four padlocks click shut; the caption band rises. */
export const F04: React.FC = () => {
  const S = useS();
  const MX = 100, MY = 236, MW = 980, k = MW / MAP_W;
  const push = S.ease('1.3s', 26);
  const mx = lerp(CORNER.x, MX, push), my = lerp(CORNER.y, MY, push), mw = lerp(CORNER.w, MW, push);
  const walkP = interp(S.f, S.at('2.4s'), S.at('7.1s'));
  const ev = evolvePath(walkP, patrol);
  const pt = pointAt(patrol, walkP);
  const toC = S.ease('s2', 14);
  const cxm = 198, cym = 125.5;
  const dx = lerp(pt.x, cxm, toC), dy = lerp(pt.y, cym, toC);
  const sight = S.ease('11.4s', 16);
  const shut = [0, 1, 2, 3].map(i => S.ease('15.0s', 6, i * 7));
  const mp = (u: number, v: number) => ({x: MX + u * k, y: MY + v * k});
  const lab = (at: string, y: number, c: string, t: string, sub: string) => (
    <In at={at} x={1160} y={y} w={660}>
      <div style={txt(34, 800, c)}>{t}</div>
      <div style={{...txt(28, 500, C.dim), marginTop: 6}}>{sub}</div>
    </In>
  );
  const g1 = mp(292, 76), g2 = mp(350, 150), g3 = mp(TILES[3][0] + 22, TILES[3][1] + 11);
  return (
    <>
      <H color={C.green}>The trust map</H>
      <TrustMap x={mx} y={my} w={mw} stage={2} shut={S.on('15.0s') ? shut : [0, 0, 0, 0]}>
        {S.on('2.4s') ? (
          <>
            <path d={patrol} fill="none" stroke={rgba(C.green, 0.4)} strokeWidth={3} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
            {sight > 0 ? (
              <g opacity={sight}>
                <line x1={dx} y1={dy} x2={lerp(dx, WALL.x + 4, sight)} y2={dy} stroke={C.green} strokeWidth={2.5} strokeDasharray="3 4" />
                <line x1={dx} y1={dy} x2={lerp(dx, WALL.x + WALL.w - 4, sight)} y2={dy} stroke={C.green} strokeWidth={2.5} strokeDasharray="3 4" />
                {sight >= 1 ? <><line x1={WALL.x + 4} y1={dy - 9} x2={WALL.x + 4} y2={dy + 9} stroke={C.red} strokeWidth={4} /><line x1={WALL.x + WALL.w - 4} y1={dy - 9} x2={WALL.x + WALL.w - 4} y2={dy + 9} stroke={C.red} strokeWidth={4} /></> : null}
              </g>
            ) : null}
            <circle cx={dx} cy={dy} r={7} fill={C.green} stroke={C.bg} strokeWidth={2} />
            {S.on('24.0s') ? TILES.map(([tx, ty], i) => <rect key={i} x={tx - 4} y={ty - 4} width={30} height={30} rx={7} fill="none" stroke={M.tr} strokeWidth={2.5} opacity={S.lin('24.0s', 10, i * 3)} />) : null}
          </>
        ) : null}
      </TrustMap>
      {lab('s1', 300, C.green, 'the garden: code inside verus!', 'Verus checks this, and only this')}
      {lab('s2', 500, '#c3c8d2', 'the grey land: everything else', 'never read; nothing promised about it')}
      {lab('s3', 680, M.tr, 'the orange tiles, along the wall', 'where verified code meets code Verus can’t see')}
      <Svg>
        <Arrow x1={1150} y1={330} x2={g1.x} y2={g1.y} at="s1" d={8} color={C.green} w={3} head={false} />
        <Arrow x1={1150} y1={530} x2={g2.x} y2={g2.y} at="s2" d={8} color="#c3c8d2" w={3} head={false} />
        <Arrow x1={1150} y1={710} x2={g3.x + 8} y2={g3.y} at="s3" d={8} color={M.tr} w={3} head={false} />
      </Svg>
      <In at="24.0s" x={1160} y={790} w={620}><span style={txt(32, 800, M.tr)}>assumed, not proved</span></In>
      <Illus x={1160} y={250} t="illustration" at="s1" />
      <Band at="s4" x={1140} w={680} y={880} c={C.green}>Verus checks only code that opts in.</Band>
    </>
  );
};
function interp(f: number, a: number, b: number) { return clamp01((f - a) / Math.max(1, b - a)); }
// point along the patrol path at fraction p
function pointAt(d: string, p: number) { const L = getLength(d); return getPointAtLength(d, L * clamp01(p)); }

// ---------------------------------------------------------------- F05 A contract with no proof behind it
type Row = {t: string; m?: string; at?: string; out?: string; c?: string};
const A_ROWS: Row[] = [
  {t: '#[verifier::external_body]'}, {t: 'fn fib_impl(n: u64) -> (result: u64)', m: 'e'}, {t: '    requires fib(n as nat) <= u64::MAX,', m: 's'}, {t: '    ensures result == fib(n as nat),', m: 's'},
  {t: '{'}, {t: '    if n == 0 { return 0; }'}, {t: '    let mut prev: u64 = 0;'}, {t: '    let mut cur: u64 = 1;'}, {t: '    let mut i: u64 = 1;'},
  {t: '    while i < n {', out: '11.3s'}, {t: '    while i < n', at: '11.3s'}, {t: '        decreases n - i,', at: '11.3s', m: 'p'}, {t: '        invariant …', at: '21.5s', c: C.gold}, {t: '    {', at: '11.3s'},
  {t: '        i = i + 1;'}, {t: '        let new_cur = cur + prev;'}, {t: '        prev = cur;'}, {t: '        cur = new_cur;'}, {t: '    }'}, {t: '    cur'}, {t: '}'},
];
const FIBOK = ['#[verifier::external_body]', 'fn fib_impl(n: u64) -> (result: u64)', '    requires fib(n as nat) <= u64::MAX,', '    ensures result == fib(n as nat),', '{', '    if n == 0 { return 0; }', '    let mut prev: u64 = 0;', '    let mut cur: u64 = 1;', '    let mut i: u64 = 1;', '    while i < n {', '        i = i + 1;', '        let new_cur = cur + prev;', '        prev = cur;', '        cur = new_cur;', '    }', '    cur', '}'];

/** S2-2: a gold reading cursor rests on the contract; with the attribute struck it descends the body, the
    body gains gutter bars, decreases unfolds; two failing lines and an empty invariant slot; the padlock
    drops back and callers stop at the contract. */
export const F05: React.FC = () => {
  const S = useS();
  const cx = 330, cy = 250, s = 24, lh = s * 1.45, cw = 700;
  const vis = (r: Row) => (r.at === undefined || S.on(r.at)) && (r.out === undefined || !S.on(r.out));
  const top = (i: number) => { let y = cy + 2 + s * 0.5; for (let j = 0; j < i; j++) if (vis(A_ROWS[j])) y += lh; return y; };
  // the cursor descends the body from "reads" (9.3 s) over 1.7 s, row by row
  const r0 = S.at('9.3s'), rd = 3;
  const visRows = A_ROWS.map((r, i) => i).filter(i => i >= 4 && vis(A_ROWS[i]));
  const passed = (i: number) => S.on('9.3s') && S.f >= r0 + Math.max(0, visRows.indexOf(i)) * rd;
  const back = S.on('24.8s');
  const cur = (() => {
    if (back) return [1, 3];
    if (S.on('19.1s')) return [15, 15];
    if (S.on('16.6s')) return [3, 3];
    if (S.on('9.3s')) { const n = Math.min(visRows.length - 1, Math.floor((S.f - r0) / rd)); const r = visRows[Math.max(0, n)]; return [r, r]; }
    return [1, 3];
  })();
  const cTop = top(cur[0]), cBot = top(cur[1]) + lh;
  const strike = S.ease('8.0s', 10);
  const lines = A_ROWS.map((r, i) => ({t: r.t, at: r.at, out: r.out, c: r.c, m: (r.m || (i >= 4 && passed(i) ? 'e' : '')) as any, dim: i === 0 ? '8.0s' : undefined}));
  const slot = A_ROWS.findIndex(r => r.t.includes('invariant'));
  return (
    <>
      <H color={M.tr}>A contract with no proof behind it</H>
      <CornerMap stage={2} />
      <CodeCard x={cx} y={cy} w={cw} s={s} gut lines={lines} border={M.tr} out="24.8s"
        marks={[{at: '16.6s', line: 4, a: 12, b: 35, c: C.red}, {at: '19.1s', line: 16, a: 22, b: 32, c: C.red}]} />
      {!back ? <div style={{position: 'absolute', left: colX(cx, s, 0, true), top: lineY(cy, s, 1) + lh / 2, width: 27 * s * 0.6 * strike, height: 3, background: C.red}} /> : null}
      {!back ? <LockBadge x={cx + cw - 58} y={cy + 12} s={40} lift={S.ease('8.0s', 14)} /> : null}
      {S.on('21.5s') && !back ? <div style={{position: 'absolute', left: colX(cx, s, 7, true) - 8, top: top(slot) + 2, width: 13 * s * 0.6 + 16, height: lh - 4, border: `3px dashed ${C.gold}`, borderRadius: 8, opacity: S.lin('21.5s', 14)}} /> : null}
      {/* the padlocked card, back */}
      <CodeCard x={cx} y={cy} w={cw} s={s} gut at="24.8s" from="fade" border={M.tr} lines={FIBOK.map((t, i) => ({t, m: (['', 'e', 's', 's'][i] || '') as any}))} />
      {back ? <div style={{position: 'absolute', left: cx + cw - 58, top: cy + 12 - (1 - S.sp('24.8s')) * 60}}><Padlock x={0} y={0} s={40} /></div> : null}
      {/* the reading cursor */}
      <div style={{position: 'absolute', left: cx - 26, top: cTop, width: 9, height: cBot - cTop, borderRadius: 4, background: C.gold, boxShadow: `0 0 14px ${rgba(C.gold, 0.6)}`}} />
      <div style={{position: 'absolute', left: 100, top: cTop - 4, width: 196, textAlign: 'right', ...txt(24, 700, C.gold), lineHeight: 1.2}}>what Verus reads</div>
      <Illus x={100} y={cy - 4} t="illustration" />
      {/* the errors */}
      <TBox x={1080} y={250} w={740} h={370} at="s2" out="24.8s">
        {[
          ['error: postcondition not satisfied', C.red, '16.6s'], ['13 |     ensures result == fib(n as nat),', undefined, '16.6s'], ['   |             ^^^^^^ failed this postcondition', C.red, '16.6s'],
          ['error: possible arithmetic underflow/overflow', C.red, '19.1s'], ['23 |         let new_cur = cur + prev;', undefined, '19.1s'],
        ].map(([t, c, at], i) => <Typed key={i} x={18} y={12 + i * 34} t={t as string} at={at as string} d={(i % 3) * 3} s={22} c={c as string} w={c ? 700 : 500} />)}
        <RLine x={18} y={200} v={2} e={2} at="21.0s" s={22} />
        <Typed x={18} y={250} t="proving this loop needs loop invariants" at="21.5s" s={22} c={C.gold} />
      </TBox>
      <TBox x={1080} y={660} w={740} h={194} at="27.4s">
        <Typed x={18} y={12} t="verus fib.rs" at="27.4s" cmd s={22} />
        <RLine x={18} y={46} v={2} e={0} at="28.6s" s={22} />
        <Typed x={18} y={82} t="verus fib.rs --compile && ./fib" at="29.2s" cmd s={22} rate={0.6} />
        <Typed x={18} y={116} t="fib(10) = 55" at="30.2s" s={22} c={C.green} w={700} />
      </TBox>
      {/* callers stop at the contract */}
      <Svg>
        {[2, 3, 4].map((ln, i) => <Arrow key={i} x1={1320} y1={lineY(cy, s, ln) + lh / 2 - 40 + i * 40} x2={cx + cw + 8} y2={lineY(cy, s, ln) + lh / 2} at="31.5s" d={i * 4} color={C.blue} w={4} />)}
      </Svg>
      {S.on('31.5s') ? <Lbl x={1080} y={150 + 80} s={24} c={C.blue} o={S.lin('31.5s', 10)}>every call stops at the contract</Lbl> : null}
    </>
  );
};

// ---------------------------------------------------------------- F06 external, and a door in the wall
const LL = ['#[verifier::external]', 'fn log_line(s: &str) {', '    println!("{}", s);', '}'];
const LH = ['#[verifier::external_body]', 'fn log_hello() {', '    log_line("hello");', '}'];

/** S2-3: log_line fades to a ghost; main's call hits the wall; a door is cut and log_hello stands in it;
    the call runs through the door; the orange family sets along the bottom. */
export const F06: React.FC = () => {
  const S = useS();
  const WX = 766, Y0 = 250, Y1 = 650;
  const ghost = S.ease('3.8s', 16);
  const mainX = 1220, mainY = 330, s = 24;
  const l2 = lineY(mainY, s, 2) + s * 0.72;
  const gap = S.ease('19.8s', 18);
  const dTop = 300, dBot = 500, mid = (dTop + dBot) / 2;
  const gTop = lerp(mid, dTop, gap), gBot = lerp(mid, dBot, gap);
  const doorX = 560, doorY = 316;
  const famAt = ['31.7s', '32.2s', '33.6s', '35.2s'];
  return (
    <>
      <H color={M.tr}>external, and a door in the wall</H>
      <CornerMap stage={2} />
      <Svg>
        <rect x={100} y={Y0} width={WX - 100} height={Y1 - Y0} rx={18} fill={GREY} opacity={0.75} />
        <rect x={WX} y={Y0} width={1820 - WX} height={Y1 - Y0} rx={18} fill={rgba(C.green, 0.06)} />
        {S.on('19.8s') ? (
          <>
            <line x1={WX} y1={Y0} x2={WX} y2={gTop} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
            <line x1={WX} y1={gBot} x2={WX} y2={Y1} stroke={C.green} strokeWidth={12} strokeLinecap="round" />
            <g opacity={gap}>
              <rect x={WX - 60} y={dTop - 14} width={120} height={14} rx={4} fill={M.tr} />
              <rect x={WX - 60} y={dBot} width={120} height={10} rx={4} fill={rgba(M.tr, 0.6)} />
            </g>
          </>
        ) : <line x1={WX} y1={Y0} x2={WX} y2={Y1} stroke={C.green} strokeWidth={12} strokeLinecap="round" />}
      </Svg>
      {S.on('19.8s') ? <div style={{position: 'absolute', left: WX - 18, top: dTop - 64, opacity: gap}}><Padlock x={0} y={0} s={40} /></div> : null}
      <Lbl x={120} y={600} s={26} c="#c3c8d2" w={600}>grey land: Verus never reads it</Lbl>
      <Lbl x={1700} y={600} s={26} c={C.green} m w={700}>verus!</Lbl>
      {/* log_line, fading to a ghost */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - 0.55 * ghost}}>
        <CodeCard x={120} y={330} w={400} s={s} lines={LL} />
      </div>
      {ghost > 0 ? <div style={{position: 'absolute', left: 114, top: 324, width: 412, height: cardH(s, 4) + 12, borderRadius: 18, border: `3px dashed ${rgba(C.dim, ghost)}`}} /> : null}
      <In at="3.8s" x={120} y={520} w={420} from="fade"><span style={txt(24, 600, C.dim)}>hidden from Verus completely</span></In>
      {/* main */}
      <CodeCard x={mainX} y={mainY} w={460} s={s} gut lines={[{t: 'fn main() {', m: 'e'}, {t: '    log_line("hello");', m: 'e', out: '21.1s'}, {t: '    log_hello();', m: 'e', at: '21.1s'}, {t: '}', m: 'e'}]} />
      {/* the blocked call */}
      {S.on('9.5s') && !S.on('19.8s') ? (
        <>
          <Svg><Arrow x1={mainX - 6} y1={l2} x2={WX + 14} y2={l2} at="9.5s" color={C.red} w={5} dash head={false} /></Svg>
          {S.on('9.5s', 14) ? <div style={{position: 'absolute', left: WX + 4, top: l2 - 26, ...txt(52, 800, C.red), lineHeight: 1}}>×</div> : null}
        </>
      ) : null}
      <TBox x={100} y={690} w={1460} h={214} at="s1" out="19.8s">
        <Typed x={18} y={12} t="error: cannot use function `log_line` which is ignored because it is either declared outside" at="s1" s={22} c={C.red} w={700} />
        <Typed x={18} y={44} t="       the verus! macro or it is marked as `external`" at="s1" d={6} s={22} c={C.red} w={700} />
        <Typed x={18} y={76} t='   |     log_line("hello");' at="s1" d={10} s={22} />
        <Typed x={18} y={108} t="   = help: the following declaration may resolve this error:" at="15.4s" s={22} c={C.dim} />
        <Typed x={18} y={140} t="           assume_specification [crate::log_line] (_0: &str);" at="15.4s" d={12} s={22} c={C.dim} />
      </TBox>
      {/* the door: log_hello */}
      <CodeCard x={doorX} y={doorY} w={420} s={s} at="21.1s" from="down" border={M.tr} lines={LH} />
      <Svg>
        <Arrow x1={mainX - 6} y1={lineY(mainY, s, 2) + s * 0.72} x2={doorX + 426} y2={lineY(doorY, s, 2) + s * 0.72} at="26.4s" color={C.green} w={5} />
        <Arrow x1={doorX - 4} y1={lineY(doorY, s, 3) + s * 0.72} x2={526} y2={lineY(330, s, 2) + s * 0.72} at="26.4s" d={12} color={M.tr} w={5} />
      </Svg>
      <TBox x={100} y={690} w={760} h={110} at="28.0s">
        <Typed x={18} y={10} t="verus log.rs" at="28.0s" cmd s={22} rate={0.5} />
        <RLine x={18} y={44} v={1} e={0} at="28.6s" s={22} />
      </TBox>
      <In at="28.6s" x={900} y={706} w={640} from="fade"><span style={txt(24, 500, C.dim)}>main alone is counted; external_body functions never are</span></In>
      {/* the orange family */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 100, top: 920 + (1 - S.ease('s3', 16)) * 40, width: 1460, height: 76, borderRadius: 14, background: rgba(M.tr, 0.12), border: `2px solid ${rgba(M.tr, 0.6)}`, opacity: S.ease('s3', 16), display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', boxSizing: 'border-box'}}>
          <span style={txt(28, 800, M.tr)}>the orange family:</span>
          {['assume', 'external_body', 'assume_specification', 'axioms'].map((t, i) => S.on(famAt[i]) ? (
            <span key={t} style={{opacity: S.lin(famAt[i], 8), padding: '6px 16px', borderRadius: 999, border: `2px solid ${M.tr}`, background: rgba(M.tr, 0.18), ...(i < 3 ? mono(26, M.tr, 700) : txt(26, 700, M.tr))}}>{t}</span>
          ) : null)}
        </div>
      ) : null}
    </>
  );
};
