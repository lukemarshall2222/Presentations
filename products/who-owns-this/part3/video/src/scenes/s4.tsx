// Scenes for section 4: Slices everywhere
import React from 'react';
import {scale as scaleFx} from '@remotion/effects/scale';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba} from '../kit';
import {Fx, Illus} from '../fx';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import {monoStack} from '../palette';
import {Lab, Strip, sg, Pencil, Entry, entryRow, Tick, span, Rs, lerp, mix, interpolate, CL, clamp01} from '../motifs';

const mo = (t: string, c: string = C.text) => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;

// ---------------------------------------------------------------- S4-1 String literals are slices
export const F13: React.FC = () => {
  const S = useS();
  const code = `let s: &str = "Hello, world!";`;
  const X = 100, Y = 290, s = 48;
  const g = rustGeom(X, Y, s);
  const amp = span(code, 0, '&str');
  const eX = 100, eY = 480, eW = [130, 160];
  const ptr = entryRow(eX, eY, 0, eW);
  const gs = sg(560, 680, 13, 88, 90);
  const cells = 'Hello, world!'.split('').map(c => (c === ' ' ? '␣' : c));
  const FX = 540, FY = 650, FW = 1184, FH = 240;
  const ccx = FX + FW / 2, ccy = gs.top + gs.fh / 2;
  const p0 = S.at('15.40s'), p1 = S.at('17.40s');
  const pull = interpolate(S.f, [p0, p1], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  const sc = 1 - 0.75 * pull; // 1 → 0.25
  const pOn = S.f >= p0 && S.f < p1;
  const stripSvg = (
    <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${-FX} ${-FY})`}><Strip g={gs} cells={cells.map(t => ({t, stroke: C.slate, fill: rgba(C.slate, 0.16)}))} s={40} railC={C.slate} frameC={C.slate} /></g>
    </svg>
  );
  // where the band's left end sits at the current scale
  const bandL = ccx + (gs.x - ccx) * sc;
  const lenLit = S.ease('17.60s', 10);
  const lock = S.ease('20.40s', 12);
  return (
    <>
      <H at="0.30s" color={C.teal}>String literals are slices</H>
      <RustCard code={code} x={X} y={Y} s={s} at="0.96s" border={C.orange}
        hl={[{...span(code, 0, '"Hello, world!"'), at: '3.68s', color: C.gold}, {...amp, at: '8.84s', color: C.violet}]} />
      {/* the lock that closes on &str */}
      {S.on('20.40s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(${g.colX(amp.from) + 2 * g.cw - 24} ${Y - 66})`} opacity={Math.min(1, lock * 2)}>
            <path d={`M10,26 L10,${lerp(4, 14, lock)} a14,14 0 0 1 28,0 L38,${lerp(10, 26, lock)}`} fill="none" stroke={C.violet} strokeWidth={5} strokeLinecap="round" />
            <rect x={2} y={24} width={44} height={34} rx={6} fill={C.violet} />
            <circle cx={24} cy={40} r={5} fill={C.bg} />
          </g>
        </svg>
      ) : null}
      {S.on('13.04s') ? <div style={{opacity: S.ease('13.04s', 12)}}><Entry x={eX} y={eY} name="s" sub="&str" rows={['ptr •', 'len 13']} rowW={eW} lit={[0, lenLit]} litC={C.violet} /></div> : null}
      {/* the program file, drawn at its final size, behind the pulled-back band */}
      {pull > 0 ? (
        <>
          <div style={{position: 'absolute', left: 560, top: ccy - 36, width: 1220, height: 72, borderRadius: 10, background: rgba(C.slate, 0.1), border: `2.5px solid ${rgba(C.slate, 0.6)}`, opacity: pull,
            backgroundImage: `repeating-linear-gradient(90deg, ${rgba(C.slate, 0.12)} 0 6px, transparent 6px 22px)`}} />
          <Lab x={560} y={ccy - 86} c={C.slate} s={30} wt={700} o={pull}>the program file</Lab>
          {pull > 0.8 ? <div style={{opacity: (pull - 0.8) * 5}}><Illus x={830} y={ccy - 82} /></div> : null}
        </>
      ) : null}
      {S.on('14.20s') ? (
        pOn ? (
          <Fx x={FX} y={FY} w={FW} h={FH} effects={[scaleFx({scale: Math.max(0.25, sc)})]}>{stripSvg}</Fx>
        ) : (
          <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, opacity: S.ease('14.20s', 12), transform: `scale(${sc})`, transformOrigin: `${ccx - FX}px ${ccy - FY}px`}}>{stripSvg}</div>
        )
      ) : null}
      {S.on('14.20s') ? (
        <Svg>
          <path d={`M${ptr.cx},${ptr.bot} C${ptr.cx},${ccy} ${(ptr.cx + bandL) / 2},${ccy} ${bandL - 14},${ccy}`} fill="none" stroke={C.violet} strokeWidth={4}
            strokeDasharray="1400 1400" strokeDashoffset={1400 * (1 - S.ease('14.20s', 14))} />
          {S.ease('14.20s', 14) > 0.9 ? <polygon points={`0,0 -16,-9 -16,9`} fill={C.violet} transform={`translate(${bandL - 2} ${ccy})`} /> : null}
        </Svg>
      ) : null}
      <Lab x={560} y={gs.y1 + 14} at="14.20s" c={C.slate} s={28}>inside the program itself (read-only)</Lab>
      <Lab x={100} y={930} w={1720} at="23.52s" c={C.text} s={36} wt={600}>a literal is a {mo('&str', C.violet)}: an immutable reference, so it can't be changed</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 Take &str, accept more
const CALLS = `fn first_word(s: &str) -> &str { … }

let my_string = String::from("hello world");
first_word(&my_string[0..6]);  // a slice of a String
first_word(&my_string[..]);    // all of it
first_word(&my_string);        // a &String works too

let my_string_literal = "hello world";
first_word(&my_string_literal[0..6]);
first_word(my_string_literal); // already a &str`;
export const F14: React.FC = () => {
  const S = useS();
  const X = 80, Y = 240, s = 28;
  const code = CALLS;
  const g = rustGeom(X, Y, s);
  const W = Math.round(52 * s * 0.6 + 2 * 32 + 8);
  // the spindle
  const PX = 1300, PT = 400, PB = 730, RX = 92, RY = 22;
  const reels: {t: string; line: number; at: string; adapter?: boolean}[] = [
    {t: '&my_string[0..6]', line: 3, at: '12.28s'},
    {t: '&my_string[..]', line: 4, at: '14.08s'},
    {t: '&my_string', line: 5, at: '18.84s', adapter: true},
    {t: '&my_string_literal[0..6]', line: 8, at: '24.64s'},
    {t: 'my_string_literal', line: 9, at: '29.96s'},
  ];
  const ys = (k: number) => PB - 26 - k * 56;
  const disc = (y: number, hub: React.ReactNode, c: string, o = 1) => (
    <g opacity={o}>
      <ellipse cx={PX} cy={y + 8} rx={RX} ry={RY} fill="#14161b" stroke={rgba(c, 0.6)} strokeWidth={2} />
      <ellipse cx={PX} cy={y} rx={RX} ry={RY} fill={rgba(c, 0.22)} stroke={c} strokeWidth={3} />
      <ellipse cx={PX} cy={y} rx={RX * 0.62} ry={RY * 0.62} fill="none" stroke={rgba(c, 0.5)} strokeWidth={1.5} />
      {hub}
    </g>
  );
  const roundHub = (y: number) => <ellipse cx={PX} cy={y} rx={16} ry={6} fill={C.bg} stroke={C.violet} strokeWidth={2} />;
  return (
    <>
      <H at="0.30s" color={C.violet}>Take &amp;str, accept more</H>
      <RustCard code={code} x={X} y={Y} s={s} at="0.56s" border={C.orange}
        hl={[{...span(code, 0, 's: &str'), at: '3.04s', color: C.violet}, {...span(code, 0, '{ … }'), at: '9.44s', out: '11.36s', color: C.dim}]} />
      {S.on('7.72s') ? <Svg><line x1={X + W + 6} y1={g.lineY(0)} x2={X + W + 30} y2={g.lineY(0)} stroke={C.violet} strokeWidth={3} opacity={S.ease('7.72s', 10)} /></Svg> : null}
      <Lab x={X + W + 40} y={g.lineY(0) - 22} at="7.72s" c={C.violet} s={32} wt={700}>a slice parameter</Lab>
      <Lab x={X + W + 40} y={g.lineY(0) + 20} at="10.56s" c={C.dim} s={28}>body unchanged</Lab>
      {/* spindle */}
      {S.on('s2') ? (
        <>
          <Svg>
            <g opacity={S.ease('s2', 12)}>
              <ellipse cx={PX} cy={PB + 6} rx={RX + 30} ry={RY + 8} fill={rgba(C.slate, 0.12)} stroke={rgba(C.slate, 0.6)} strokeWidth={2.5} />
              <rect x={PX - 8} y={PT} width={16} height={PB - PT} rx={6} fill={C.violet} />
            </g>
          </Svg>
          <Lab x={PX - RX - 30} y={PB + 30} at="s2" c={C.violet} s={30} wt={700}>spindle <span style={{fontFamily: monoStack(MONO)}}>&amp;str</span></Lab>
          <Illus x={PX + RX + 80} y={PB + 36} at="s2" d={6} />
        </>
      ) : null}
      {reels.map((r, k) => {
        const first = r.adapter ? '16.40s' : r.at;
        if (!S.on(first)) return null;
        const y = ys(k);
        let cy: number;
        if (r.adapter) {
          const hov = S.sp('16.40s', 0, {damping: 14});
          const seat = S.sp('18.84s', 10, {damping: 14});
          cy = lerp(lerp(PT - 160, PT - 10, hov), y, seat);
        } else cy = lerp(PT - 160, y, S.sp(r.at, 0, {damping: 14}));
        const o = Math.min(1, S.ease(first, 8) * 1.2);
        const c = r.adapter ? C.teal : C.blue;
        const blocked = r.adapter && !S.on('18.84s');
        const adapterP = r.adapter ? S.ease('18.84s', 10) : 0;
        const hub = r.adapter ? (
          <g>
            <rect x={PX - 26} y={cy - 9} width={52} height={18} rx={3} fill={C.bg} stroke={blocked ? C.red : C.teal} strokeWidth={2.5} />
            {adapterP > 0 ? <ellipse cx={PX} cy={cy} rx={22} ry={8} fill={C.violet} opacity={adapterP} /> : null}
            {adapterP > 0 ? <ellipse cx={PX} cy={cy} rx={9} ry={3.5} fill={C.bg} opacity={adapterP} /> : null}
          </g>
        ) : roundHub(cy);
        return (
          <React.Fragment key={k}>
            <Svg>{disc(cy, hub, c, o)}</Svg>
            <div style={{position: 'absolute', left: PX + RX + 22, top: cy - 20, fontSize: 26, opacity: o, color: C.text}}><Rs t={r.t} /></div>
            <Tick x={X + W + 12} y={g.lineY(r.line) - 22} at={r.at} d={r.adapter ? 14 : 6} s={40} />
          </React.Fragment>
        );
      })}
      {S.on('16.40s') && !S.on('18.84s', 10) ? <Lab x={PX - RX - 128} y={PT - 30} at="16.40s" d={8} c={C.red} s={28} wt={700}>won't fit</Lab> : null}
      <Lab x={PX - RX - 30} y={PB + 80} at="22.16s" c={C.violet} s={30} wt={700}>adapter: deref coercion</Lab>
      <TerminalCard x={X} y={Y + 44 + 10 * 42 + 40} s={28} at="31.04s" cmd="" title="output (each result, printed)" lines={[{t: '[hello] [hello] [hello] [hello] [hello]', at: '31.04s', d: 8}]} />
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Other slices
export const F15: React.FC = () => {
  const S = useS();
  const code = `let a = [1, 2, 3, 4, 5];\nlet slice = &a[1..3];\nassert_eq!(slice, &[2, 3]);`;
  const X = 100, Y = 250, s = 34;
  const g = rustGeom(X, Y, s);
  const W = Math.round(27 * s * 0.6 + 2 * 32 + 8);
  const AX = 1010, AY = 270, CW = 140, CH = 100;
  const cx = (i: number) => AX + i * CW + CW / 2;
  const br = S.ease('5.92s', 10), brC = S.ease('6.64s', 10);
  const sW = [130, 150];
  const sX = 1150, sY = 500, wX0 = 1150, wY0 = 700;
  const sPtr = entryRow(sX, sY, 0, sW);
  const glow = S.on('12.48s') ? Math.sin(Math.PI * S.lin('12.48s', 24)) : 0;
  const over = S.ease('25.48s', 20);
  const wY = lerp(wY0, sY, over);
  const wIn = S.sp('19.60s', 0, {damping: 16});
  const lift = (k: string, i: number, tx: number) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 16);
    return <div style={{position: 'absolute', left: lerp(AX + i * CW + 20, tx, p), top: lerp(AY + 20, g.lineTop(2) + 2, p), width: 64, height: 64, borderRadius: 10, background: rgba(C.gold, 0.25), border: `3px solid ${C.gold}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.gold}}>{i + 1}</div>;
  };
  return (
    <>
      <H at="0.30s" color={C.gold}>Other slices</H>
      <RustCard code={code} x={X} y={Y} s={s} at="1.60s" border={C.orange} lineAt={['3.12s', '4.96s', '14.96s']} />
      {S.on('3.12s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('3.12s', 12)}}>
          <div style={{position: 'absolute', left: AX, top: AY - 52, fontSize: 30, color: C.text, whiteSpace: 'nowrap'}}><Rs t="a: [i32; 5]" /></div>
          {[1, 2, 3, 4, 5].map((v, i) => (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: AX + i * CW + 6, top: AY, width: CW - 12, height: CH, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${i >= 1 && i < 3 && brC > 0 ? C.violet : C.gold}`,
                background: rgba(C.gold, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 44, fontWeight: 700, color: C.gold}}>{v}</div>
              <div style={{position: 'absolute', left: AX + i * CW, width: CW, top: AY + CH + 10, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 26, color: C.dim}}>{i}</div>
            </React.Fragment>
          ))}
        </div>
      ) : null}
      <Svg>
        {br > 0 ? <Pencil x0={AX + CW + 6} x1={lerp(AX + CW + 40, AX + 3 * CW - 6, brC)} y={AY + CH + 54} p={1} c={C.violet} /> : null}
        {S.on('6.64s') ? <Arrow x1={sPtr.cx} y1={sPtr.top} x2={cx(1)} y2={AY + CH + 82} at="6.64s" d={4} color={C.violet} w={4} bend={-10} /> : null}
      </Svg>
      {S.on('6.64s') ? <div style={{opacity: S.ease('6.64s', 12)}}><Entry x={sX} y={sY} name="slice" rows={['ptr •', 'len 2']} rowW={sW} side /></div> : null}
      {S.on('7.76s') ? (
        <div style={{position: 'absolute', left: X, top: Y + 44 + 3 * 51 + 36, opacity: S.ease('7.76s', 12), fontSize: 42, fontWeight: 700, color: C.text, borderRadius: 12, padding: '4px 14px',
          background: rgba(C.violet, 0.1 + 0.25 * glow), boxShadow: glow > 0.05 ? `0 0 ${30 * glow}px ${rgba(C.violet, 0.6)}` : undefined, border: `2.5px solid ${rgba(C.violet, 0.7)}`}}>
          <Rs t="slice: &[i32]" />
        </div>
      ) : null}
      <Lab x={X + 14} y={Y + 44 + 3 * 51 + 112} at="7.76s" d={8} c={C.dim} s={30}>a slice of {mo('i32', C.teal)}s</Lab>
      {lift('15.36s', 1, X + W + 20)}
      {lift('15.92s', 2, X + W + 96)}
      <Tick x={X + W + 176} y={g.lineTop(2) + 8} at="17.24s" s={48} />
      {/* the overlay: world's entry, the same shape */}
      {S.on('19.60s') ? (
        <div style={{position: 'absolute', left: wX0 + (1 - wIn) * 200, top: wY, opacity: Math.min(1, wIn * 1.5)}}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - over}}><Entry x={0} y={0} name="" rows={['ptr •', 'len 5']} rowW={sW} color={C.blue} /></div>
          <div style={{position: 'absolute', left: 0, top: 40, width: sW[0] + sW[1], height: 58, boxSizing: 'border-box', border: `3px dashed ${C.blue}`, borderRadius: 10, opacity: over}} />
          <div style={{position: 'absolute', left: sW[0] + sW[1] + 18, top: 44 - 2, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.blue, lineHeight: '29px', whiteSpace: 'nowrap'}}>world<br /><span style={{fontSize: 24, color: C.dim}}>&amp;str</span></div>
        </div>
      ) : null}
      {S.on('20.88s') ? <Svg><line x1={sX + sW[0] / 2} y1={sY + 40 + 58} x2={sX + sW[0] / 2} y2={wY + 40} stroke={C.gold} strokeWidth={3} strokeDasharray="7 6" opacity={S.ease('20.88s', 10) * (1 - over)} /></Svg> : null}
      {S.on('22.72s') ? <Svg><line x1={sX + sW[0] + sW[1] / 2} y1={sY + 40 + 58} x2={sX + sW[0] + sW[1] / 2} y2={wY + 40} stroke={C.gold} strokeWidth={3} strokeDasharray="7 6" opacity={S.ease('22.72s', 10) * (1 - over)} /></Svg> : null}
      <Lab x={1150 - 120} y={sY + 120} at="25.48s" d={10} c={C.blue} s={28} wt={700}>the same shape</Lab>
      <Lab x={100} y={900} w={1720} at="26.80s" c={C.text} s={36} wt={700}>every slice: a pointer and a length · {mo('&str', C.violet)}, {mo('&[i32]', C.violet)}: 16 bytes <span style={{color: C.dim, fontSize: 24, fontWeight: 600}}>(measured)</span></Lab>
    </>
  );
};
