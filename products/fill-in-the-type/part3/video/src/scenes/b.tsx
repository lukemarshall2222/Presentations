// "A function that returns a borrow" and "Lifetime annotations".
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Fx, Lab, Illus, Tick} from '../motifs';
import {R} from '../palette';
import {W, mono, Phone, Record, Sleeve, Hand, Guest, Desk, Defs, Console, useE} from '../world';
import {LONGEST_BARE, E_BARE, LONGEST, LONGEST_SIG, LONGEST_BODY, O_ABCD, GOOD_CALL, BAD_CALL} from '../code';

/** Soft-wrap one long rustc line at a word, with a hanging indent (the text is unchanged). */
export const wrapAt = (text: string, n: number, indent = 10) => text.split('\n').flatMap(l => {
  const out: string[] = []; let cur = l;
  while (cur.length > n) { let k = cur.lastIndexOf(' ', n); if (k < indent + 4) k = n; out.push(cur.slice(0, k)); cur = ' '.repeat(indent) + cur.slice(k + 1); }
  return [...out, cur];
}).join('\n');

// ------------------------------------------------------------------ S0201 The longer of two
export const S0201: React.FC = () => {
  const S = useS(); const e = useE();
  const s = 32, X = 100, Y = 232;
  const g = rustGeom(X, Y, s);
  const err = wrapAt(E_BARE, 92), mg = msgGeom(100, 660, 22);
  const rows = [{n: 'x', t: '"abcd"', len: 4, y: 440}, {n: 'y', t: '"xyz"', len: 3, y: 540}];
  const grow = e('fn', 40, 20), pick = e('longer', 18) * (1 - e('no', 18));
  const blink = S.on('which') ? (S.f - S.at('which')) : -1;
  const lamp = (i: number) => blink >= 0 ? (Math.floor(blink / 14) % 2 === i ? 1 : 0.1) : i === 0 ? Math.max(0.4, pick) : 0.4 * (1 - pick) + 0.1 * pick;
  const SX = 1390, SY = 468, SW = 430, SH = 130;
  const cols = [C.gold, C.teal];
  return (<>
    <H color={C.blue}>Two in, the longer one out</H>
    <RustCard code={LONGEST_BARE} x={X} y={Y} s={s} at="fn" hl={[
      {line: 0, at: 'slices', from: 14, to: 18, color: C.teal}, {line: 0, at: 'slices', d: 6, from: 23, to: 27, color: C.teal}, {line: 0, at: 'one', from: 32, to: 36, color: C.teal}, {line: 0, at: 'but', from: 32, to: 36, color: C.red}]} />
    <Lab x={1030} y={262} s={30} c={C.text} wt={600} o={e('slices', 16)}><span style={{fontFamily: mono, color: C.teal}}>&str</span> in: it only borrows them</Lab>
    <Lab x={1030} y={316} s={30} c={C.text} wt={600} o={e('one', 16)}><span style={{fontFamily: mono, color: C.teal}}>&str</span> out: it returns a borrow</Lab>
    <Svg>
      {rows.map((r, i) => {
        const on = i === 0 ? pick : 0, q = blink >= 0 ? lamp(i) : 0;
        const y = r.y + 46, x0 = 290 + 170 + r.len * 130 * grow;
        return <path key={r.n} d={`M${x0 + 18},${y} H1180 C1280,${y} 1290,${SY + SH / 2} ${SX - 8},${SY + SH / 2}`} fill="none" stroke={cols[i]} strokeWidth={6} strokeDasharray={on > 0.5 ? undefined : '12 12'} opacity={(0.2 + 0.8 * Math.max(on, q)) * grow} strokeLinecap="round" />;
      })}
      {rows.map((r, i) => S.on('fn', 10 + i * 6) ? <g key={r.n} opacity={e('fn', 14, 10 + i * 6)}><Phone id={`ph${i}`} x={110} y={r.y} s={0.82} lit={lamp(i)} color={cols[i]} /></g> : null)}
    </Svg>
    {rows.map((r, i) => (
      <div key={r.n} style={{position: 'absolute', left: 270, top: r.y, height: 92, width: 900, opacity: e('fn', 14, 12 + i * 6)}}>
        <div style={{position: 'absolute', left: 0, top: 18, fontFamily: mono, fontSize: 44, fontWeight: 700, color: cols[i]}}>{r.n}</div>
        <div style={{position: 'absolute', left: 56, top: 26, width: 124, textAlign: 'right', fontFamily: mono, fontSize: 30, color: R.str}}>{r.t}</div>
        <div style={{position: 'absolute', left: 196, top: 24, height: 44, width: r.len * 130 * grow, borderRadius: 8, background: `repeating-linear-gradient(90deg, ${rgba(cols[i], 0.85)} 0 124px, ${C.bg} 124px 130px)`}} />
      </div>
    ))}
    {/* the return slot */}
    <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, boxSizing: 'border-box', borderRadius: 16, background: '#14161b', border: `4px solid ${S.on('no') ? C.red : pick > 0.5 ? C.gold : C.slate}`, opacity: e('longer', 14) }}>
      <div style={{position: 'absolute', left: 24, top: 12, fontFamily: mono, fontSize: 30}}>{paintRust('-> &str')}</div>
      <div style={{position: 'absolute', left: 24, right: 24, bottom: 14, height: 50, borderRadius: 8, border: `3px dashed ${S.on('no') ? C.red : C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: S.on('no') ? C.red : C.dim}}>{S.on('no') ? 'from which one?' : 'on its way out'}</div>
    </div>
    <CompilerMessage text={err} x={100} y={660} s={22} w={1720} at="no" d={10} stagger={3} />
    <Illus x={1576} y={676} t="output trimmed" o={e('no', 12, 18)} />
    {S.on('no', 30) ? <div style={{position: 'absolute', left: mg.colX(36) - 7, top: mg.lineTop(4), width: 27, height: mg.lh, border: `3px solid ${C.red}`, borderRadius: 6, opacity: e('no', 12, 30)}} /> : null}
    {S.on('help') ? <div style={{position: 'absolute', left: mg.colX(2) - 6, top: mg.lineTop(6) - 2, width: 1290 * e('help', 20), height: mg.lh * 2 + 4, background: rgba(C.gold, 0.12), border: `2.5px solid ${rgba(C.gold, 0.8)}`, borderRadius: 8}} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0202 Nobody can tell
export const S0202: React.FC = () => {
  const S = useS(); const e = useE();
  const s = 44, X = 383, Y = 450, g = rustGeom(X, Y, s);
  const bx = Math.round(g.colX(3)), bw = Math.round(g.colX(39)) - bx, by = 216, bh = 236;
  const x0 = g.colX(34) - bx, x1 = g.colX(20.5) - bx;
  const p = e('tell', 34);
  const blur = e('neither', 46);
  const pul = S.on('told') ? Math.sin(Math.min(1, (S.f - S.at('told')) / 36) * Math.PI) : 0;
  const L = 560;
  const q = (t: string, c: string, k: string) => <div style={{position: 'absolute', left: 250, top: t === 'x' ? 765 : 855, opacity: e(k, 16, t === 'x' ? 0 : 8), width: 1420}}>
    <div style={{position: 'absolute', left: 0, top: 0, fontFamily: mono, fontSize: 44, fontWeight: 700, color: c}}>{t}</div>
    <div style={{position: 'absolute', left: 70, top: 10, height: 42, width: 1150 * e(k, 40, t === 'x' ? 0 : 8), borderRadius: 8, background: `linear-gradient(90deg, ${rgba(c, 0.85)}, ${rgba(c, 0.6)} 35%, transparent 92%)`}} />
    <div style={{position: 'absolute', left: 1200, top: -2, fontFamily: FONT, fontSize: 42, fontWeight: 800, color: c, opacity: e(k, 16, 30)}}>?</div>
  </div>;
  return (<>
    <H color={C.orange}>Borrowed from which?</H>
    <RustCard code={LONGEST_BARE} x={X} y={Y} s={s} at={0} hl={[
      {line: 0, at: 'tell', from: 29, to: 36, color: C.orange},
      {line: 1, at: 'ifx', from: 4, to: 6, color: C.gold}, {line: 1, at: 'ifx', from: 25, to: 30, color: C.gold}, {line: 0, at: 'ifx', from: 11, to: 18, color: C.gold},
      {line: 1, at: 'elsey', from: 31, to: 41, color: C.teal}, {line: 0, at: 'elsey', from: 20, to: 27, color: C.teal}]} />
    {p > 0 ? (
      <Fx x={bx} y={by} w={bw} h={bh} effects={[linearProgressiveBlur({start: [(x0 - 60) / bw, 0.5], end: [(x1 - 30) / bw, 0.5], startBlur: 0, endBlur: 62 * blur})]}>
        <svg width={bw} height={bh} style={{position: 'absolute', inset: 0}}>
          <path d={`M${x0},${bh - 14} C${x0 - 10},${30} ${x1 + 60},${20} ${x1},${bh - 52}`} fill="none" stroke={C.orange} strokeWidth={17} strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />
          <polygon points={`${x1 - 14},${bh - 14} ${x1 - 36},${bh - 72} ${x1 + 32},${bh - 58}`} fill={C.orange} opacity={interpolate(p, [0.7, 1], [0, 1], CL)} />
        </svg>
      </Fx>
    ) : null}
    {pul > 0 ? <div style={{position: 'absolute', left: bx + x1 - 190, top: by - 10, width: 380, height: 260, borderRadius: '50%', background: `radial-gradient(closest-side, ${rgba(C.orange, 0.5 * pul)}, transparent)`, transform: `scale(${0.7 + 0.5 * pul})`}} /> : null}
    {q('x', C.gold, 'long')}{q('y', C.teal, 'long')}
    <Lab x={320} y={935} w={1240} s={32} c={C.dim} center o={e('cmp', 16) * (1 - e('told', 10))}>no ends to compare: how long each one lives isn't known here</Lab>
    <Lab x={320} y={935} w={1240} s={34} c={C.orange} center o={e('told', 16, 6)}>it needs to be told how the result is related to the parameters</Lab>
  </>);
};

// ------------------------------------------------------------------ S0301 A description, not a change
export const S0301: React.FC = () => {
  const S = useS(); const e = useE();
  const lines = [{a: '&', b: 'i32', c: 'a reference', w: false}, {a: '&', b: 'i32', c: 'a reference with an explicit lifetime', w: true}, {a: '&', b: 'mut i32', c: 'a mutable reference with an explicit lifetime', w: true}];
  const write = e('amp', 34, 6), out = e('live', 34);
  const leave = e('own', 26);
  const SX = 110, SY = 240, SW = 700, SH = 680;
  const second = S.on('two') ? S.sp('two', 0, {damping: 16, stiffness: 90}) : 0;
  const join = e('two', 24, 22);
  const lone = S.on('own', 8) ? S.sp('own', 8, {damping: 16, stiffness: 90}) : 0;
  const PW = 480, PY = 300, ax = 330, bx = 1110;
  const time = (x: number, y: number, t: React.ReactNode, o: number) => (
    <div style={{position: 'absolute', left: x, top: y, width: 350, opacity: o, fontFamily: FONT, color: C.text}}>
      <div style={{fontSize: 28, fontWeight: 600, color: C.dim}}>{t}</div>
      <div style={{fontFamily: mono, fontSize: 82, fontWeight: 700, color: C.gold, lineHeight: 1.1}}>3:42</div>
    </div>);
  return (<>
    <H color={C.orange}>{S.on('desc') ? 'It describes how borrows are related' : 'A lifetime annotation'}</H>
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${-1500 * leave}px)`, opacity: 1 - leave}}>
      {leave < 1 ? <>
        <Svg style={{clipPath: undefined}}><g opacity={e('sleeve', 14)}><Record cx={SX + SW - 300 + 500 * out} cy={SY + SH / 2 + 10} r={300} turn={out * 160} /></g></Svg>
        <In at="sleeve" x={SX} y={SY} w={SW} h={SH} from="left"><Sleeve x={0} y={0} w={SW} h={SH} title="TYPES" >
          {lines.map((l, i) => (
            <div key={i} style={{position: 'absolute', left: 50, top: 160 + i * 168, color: W.ink, opacity: e('sleeve', 14, 10 + i * 6)}}>
              <div style={{fontFamily: mono, fontSize: 66, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.15, height: 80, position: 'relative'}}>
                {l.a}{l.w ? <span style={{display: 'inline-block', width: 104 * write, position: 'relative', height: 60}}><span style={{position: 'absolute', left: -10, top: 4}}><Hand s={70} p={interpolate(write, [0.35 + 0.1 * i, 0.9 + 0.03 * i], [0, 1], CL)} /></span></span> : null}{l.b}
              </div>
              <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 600, color: '#5b4f38'}}>{l.c}</div>
            </div>
          ))}
        </Sleeve></In>
        {/* the mark on its own, big */}
        {S.on('looks') ? <div style={{position: 'absolute', left: 1130, top: 330, opacity: e('looks', 12) * (1 - e('live', 12)), textAlign: 'center', width: 520}}>
          <Hand s={300} p={e('looks', 30)} />
        </div> : null}
        <Lab x={1010} y={720} w={760} center s={34} c={C.text} wt={600} o={e('looks', 16, 16) * (1 - e('live', 12))}>an apostrophe and a short, lowercase name</Lab>
        <Lab x={1010} y={775} w={760} center s={30} c={C.dim} wt={600} o={e('start', 16) * (1 - e('live', 12))}>say it “tick a”</Lab>
        {time(1470, 330, <>without <span style={{fontFamily: mono}}>'a</span></>, e('live', 16, 14))}
        {time(1470, 560, <>with <span style={{fontFamily: mono, color: C.orange}}>'a</span></>, e('live', 16, 34))}
        <Lab x={1470} y={760} s={30} c={C.green} o={e('live', 14, 52)}>the same running time</Lab>
      </> : null}
    </div>
    {lone > 0 ? <>
      {[[ax, lone, 'x'], [bx, second, 'y']].map(([x, p, n], i) => (p as number) > 0 ? (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${(1 - (p as number)) * 900}px)`, opacity: Math.min(1, (p as number) * 1.4)}}>
          <Svg><Record cx={(x as number) + PW / 2 + 120} cy={PY + PW / 2} r={215} color={i ? C.teal : C.gold} /></Svg>
          <Sleeve x={x as number} y={PY} w={PW} h={PW} title={n as string}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', fontFamily: mono, fontSize: 82, fontWeight: 700, color: W.ink, whiteSpace: 'pre'}}>&amp;<Hand s={92} p={1} style={{margin: '0 30px 0 -16px'}} />str</div>
          </Sleeve>
        </div>) : null)}
      <Svg>{join > 0 ? (() => { const a = ax + 178, b = bx + 178, y = PY + 335, d = 170, mid = (a + b) / 2; return <>
        <path d={`M${a},${y} C${a},${y + d + 60} ${b},${y + d + 60} ${b},${y}`} fill="none" stroke={C.orange} strokeWidth={7} strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - join)} />
        {[a, b].map((v, i) => <circle key={i} cx={v} cy={y} r={11} fill={C.orange} opacity={i ? interpolate(join, [0.8, 1], [0, 1], CL) : 1} />)}
        <g opacity={interpolate(join, [0.6, 1], [0, 1], CL)}><rect x={mid - 185} y={y + 138} width={370} height={64} rx={32} fill={C.bg} stroke={C.orange} strokeWidth={4} /><text x={mid} y={y + 180} textAnchor="middle" fontFamily={FONT} fontSize={31} fontWeight={700} fill={C.text}>the same stretch</text></g>
      </>; })() : null}</Svg>
      <Lab x={1110} y={500} w={560} s={38} c={C.dim} wt={600} o={e('own', 16, 30) * (1 - e('two', 8))}>on its own, it says very little</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 The same 'a on all three
export const S0302: React.FC = () => {
  const S = useS(); const e = useE();
  const s = 42, X = 254, Y = 230, g = rustGeom(X, Y, s);
  const BY = 580, BH = 176, BX = 130, BW = 1660, mx = 960;
  const mark = S.on('decl') ? S.sp('decl', 6, {damping: 12, stiffness: 120}) : 0;
  const wide = e('some', 30), half = 6 + 146 * wide;
  const tune = [['both', 0, 18, 0, 'x'], ['both', 10, 30, 0, 'y'], ['ret', 0, 42, 0, 'the result']] as const;
  const hold = S.on('args') ? 0.5 + 0.5 * Math.sin((S.f - S.at('args')) / 5) * (S.on('prints') ? 0 : 1) : 0.5;
  const tx = [mx - 120, mx, mx + 120];
  return (<>
    <H color={C.orange}>The same <span style={{fontFamily: mono, color: C.orange}}>'a</span> on all three</H>
    <RustCard code={LONGEST} x={X} y={Y} s={s} at="fn" hl={[
      {line: 0, at: 'decl', from: 10, to: 14, color: C.orange}, ...tune.map(([k, d, a]) => ({line: 0, at: k, d, from: a, to: a + 3, color: C.orange}))]} />
    {/* the wireless set's frequency scale */}
    <In at="fn" d={8} x={BX} y={BY} w={BW} h={BH}>
      <div style={{position: 'absolute', inset: -18, borderRadius: 26, background: `linear-gradient(180deg,${W.woodL},${W.wood} 18%,${W.woodD})`, boxShadow: '0 22px 46px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: 'linear-gradient(180deg,#f9edcb,#e6cf96)', border: `5px solid ${W.brass}`, boxSizing: 'border-box', boxShadow: 'inset 0 6px 22px rgba(80,50,10,0.5)'}} />
      <svg width={BW} height={BH} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        {Array.from({length: 81}, (_, i) => <line key={i} x1={50 + i * 19.5} x2={50 + i * 19.5} y1={BH - 24} y2={BH - (i % 10 === 0 ? 72 : i % 5 === 0 ? 54 : 42)} stroke={W.ink} strokeWidth={i % 10 === 0 ? 4 : 2} opacity={0.75} />)}
        {Array.from({length: 9}, (_, i) => <text key={i} x={50 + i * 195} y={BH - 82} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={700} fill={W.ink} opacity={i === 4 ? 1 - Math.min(1, mark) : 0.8}>{88 + i * 2.5}</text>)}
        {mark > 0 ? <g opacity={Math.min(1, mark * 1.5)}>
          <rect x={mx - BX - half} y={8} width={half * 2} height={BH - 16} rx={5} fill="#e0702c" opacity={wide > 0 ? 0.82 : 1} />
        </g> : null}
      </svg>
    </In>
    {mark > 0 ? <div style={{position: 'absolute', left: mx - 60 + (1 - wide) * 56, top: BY + 52, width: 120, textAlign: 'center', fontFamily: mono, fontSize: 64, fontWeight: 700, color: wide > 0.5 ? '#fff3e0' : '#c0571a', transform: `translateY(${(1 - mark) * -80}px)`, opacity: Math.min(1, mark * 1.5)}}>'a</div> : null}
    <Svg>
      {tune.map(([k, d, a, , n], i) => {
        if (!S.on(k, d)) return null;
        const p = e(k, 22, d), cx = g.colX(a + 1.5), y1 = BY - 40;
        return <g key={n}>
          <path d={`M${cx},${g.lineTop(3) + 24} C${cx},${g.lineTop(3) + 80} ${tx[i]},${y1 - 70} ${tx[i]},${y1}`} fill="none" stroke={C.orange} strokeWidth={5} strokeDasharray={900} strokeDashoffset={900 * (1 - p)} />
          <circle cx={tx[i]} cy={y1 + 10} r={26} fill={C.orange} opacity={0.3 * p * (0.6 + 0.8 * hold)} /><circle cx={tx[i]} cy={y1 + 10} r={15} fill="#ffb27e" stroke="#7a3510" strokeWidth={4} opacity={p} />
        </g>;
      })}
    </Svg>
    {tune.map(([k, d, a, , n], i) => <Lab key={n} x={g.colX(a + 1.5) + (i === 0 ? -36 : 18)} y={g.lineTop(3) + 30} s={28} c={C.orange} mono={i < 2} o={e(k, 14, d + 6)}>{n}</Lab>)}
    <Lab x={BX} y={BY + BH + 44} w={BW} center s={32} c={C.text} wt={600} o={e('some', 14) * (1 - e('prints', 8))}>
      some stretch, <span style={{fontFamily: mono, color: C.orange}}>'a</span>{S.on('args') ? <span style={{opacity: e('args', 12)}}>: both arguments are valid for at least that long{S.on('back') ? <span style={{opacity: e('back', 12)}}>, and so is the result</span> : null}</span> : null}</Lab>
    <TerminalCard x={610} y={808} s={30} w={700} at="prints" d={14} lines={[O_ABCD]} />
  </>);
};

// ------------------------------------------------------------------ S0303 It's in the contract
export const S0303: React.FC = () => {
  const S = useS(); const e = useE();
  const GX = 110, GY = 240, GW = 1700, GH = 412;
  const ss = 48, sw = LONGEST_SIG.length * ss * 0.6, sx = GX + (GW - sw) / 2;
  const sigO = e('sig', 20);
  const calls = [{t: GOOD_CALL, y: 700, k: 'calls', d: 0}, {t: BAD_CALL, y: 814, k: 'calls', d: 10}];
  const cs = 28, cx = 420;
  const broke = e('broke', 14);
  return (<>
    <H color={C.orange}>The signature is the contract</H>
    {/* the studio, seen through the glass */}
    <svg style={{position: 'absolute', left: GX, top: GY, overflow: 'hidden', borderRadius: 14}} width={GW} height={GH}>
      <Defs id="gl" />
      <defs><radialGradient id="gl-room" cx="0.3" cy="0.2" r="0.95"><stop offset="0" stopColor="#8c6238" /><stop offset="0.6" stopColor="#4a3421" /><stop offset="1" stopColor="#271d15" /></radialGradient></defs>
      <rect width={GW} height={GH} fill="url(#gl-room)" />
      {Array.from({length: 22}, (_, i) => <rect key={i} x={i * 80} y={120} width={40} height={250} fill="#000" opacity={0.1} />)}
      <rect y={370} width={GW} height={60} fill="#1d150f" />
      <g transform="translate(90,106) scale(0.78)"><Guest id="gl" /><Desk id="gl" /></g>
      <path d={`M0,${GH} L520,0 H640 L120,${GH} Z`} fill="#fff" opacity={0.05} /><path d={`M900,${GH} L1420,0 H1470 L950,${GH} Z`} fill="#fff" opacity={0.05} />
    </svg>
    <div style={{position: 'absolute', left: GX - 16, top: GY - 16, width: GW + 32, height: GH + 32, boxSizing: 'border-box', border: `16px solid ${W.metalD}`, borderRadius: 20, boxShadow: 'inset 0 0 0 3px #14161b, 0 18px 40px rgba(0,0,0,0.5)'}} />
    {/* the signature, written on the glass */}
    {S.on('contract') ? <div style={{position: 'absolute', left: sx - 24, top: GY + 22, width: (sw + 48) * e('contract', 24), height: 86, borderRadius: 12, background: rgba(C.orange, 0.16), border: `3px solid ${rgba(C.orange, 0.9)}`, boxSizing: 'border-box'}} /> : null}
    <div style={{position: 'absolute', left: sx, top: GY + 30, fontFamily: mono, fontSize: ss, fontWeight: 700, whiteSpace: 'pre', lineHeight: '70px', clipPath: `inset(0 ${(1 - sigO) * 100}% 0 0)`, textShadow: '0 0 16px rgba(0,0,0,0.85), 0 2px 3px rgba(0,0,0,0.9)'}}>{paintRust(LONGEST_SIG)}</div>
    {/* the body, in the studio */}
    <div style={{position: 'absolute', left: 660, top: GY + 212, opacity: e('sig', 14, 22), background: R.code, border: `3px solid ${S.on('keep') ? C.green : rgba(C.violet, 0.5)}`, borderRadius: 14, padding: '14px 26px', fontFamily: mono, fontSize: 32, whiteSpace: 'pre'}}>{paintRust(LONGEST_BODY.trim())}</div>
    <Lab x={664} y={GY + 168} s={26} c={W.cream} o={e('sig', 14, 22)}>the body, in the studio</Lab>
    {S.on('keep') ? <Svg><path d={`M1010,${GY + 214} V${GY + 120}`} stroke={C.green} strokeWidth={6} strokeDasharray={100} strokeDashoffset={100 * (1 - e('keep', 16))} /><polygon points={`1010,${GY + 110} 996,${GY + 134} 1024,${GY + 134}`} fill={C.green} opacity={e('keep', 10, 10)} /></Svg> : null}
    <Tick x={1466} y={GY + 222} at="keep" d={14} s={60} />
    {/* the control room: console and callers */}
    <Console x={110} y={900} w={1700} h={100} />
    {calls.map((c, i) => {
      if (!S.on(c.k, c.d)) return null;
      const p = S.sp(c.k, c.d), bad = i === 1;
      return (
        <div key={i} style={{position: 'absolute', left: cx, top: c.y, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px)`, background: bad && broke > 0 ? `#2a171a` : R.code, border: `3px solid ${bad ? (broke > 0 ? C.red : rgba(C.blue, 0.5)) : S.on('own') ? C.green : rgba(C.blue, 0.5)}`, borderRadius: 12, padding: '10px 24px', fontFamily: mono, fontSize: cs, whiteSpace: 'pre', width: 900, boxSizing: 'border-box', height: 66, lineHeight: '40px'}}>{paintRust(c.t)}</div>);
    })}
    <Lab x={110} y={706} w={290} s={26} c={C.text} o={e('calls', 14)}>the callers, in the control room</Lab>
    <Illus x={110} y={830} t="for example" o={e('calls', 14, 10)} />
    <Tick x={1340} y={704} at="own" s={58} />
    {broke > 0 ? <Svg>
      {(() => { const x = cx + 27 + 39.5 * cs * 0.6; return <>
        <path d={`M1360,790 H${x} V804`} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray={420} strokeDashoffset={420 * (1 - broke)} strokeLinejoin="round" />
        <polygon points={`${x},820 ${x - 13},798 ${x + 13},798`} fill={C.red} opacity={broke} />
        <rect x={x - 14} y={824} width={28} height={46} rx={6} fill="none" stroke={C.red} strokeWidth={4} opacity={broke} /></>; })()}
    </Svg> : null}
    <Lab x={1380} y={772} s={28} c={C.red} o={broke}>broken here, and only here</Lab>
    <Lab x={1430} y={716} w={390} s={26} c={C.orange} o={e('fits', 14)}><span style={{fontFamily: mono}}>'a</span>: some stretch that fits</Lab>
  </>);
};
