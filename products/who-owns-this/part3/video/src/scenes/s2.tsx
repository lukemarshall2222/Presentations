// Scenes for section 2: String slices
import React from 'react';
import {magnify} from '@remotion/effects/magnify';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba} from '../kit';
import {Fx, Illus} from '../fx';
import {RustCard, TerminalCard, paintRust} from '../rustkit';
import {monoStack, R} from '../palette';
import {Lab, Strip, sg, Pencil, Mark, Entry, entryRow, Rs, lerp, mix, interpolate, CL, clamp01, RAIL} from '../motifs';

const HW = 'hello world'.split('').map(c => (c === ' ' ? '␣' : c));

// ---------------------------------------------------------------- S2-1 String slices
export const F07: React.FC = () => {
  const S = useS();
  const code = `let s = String::from("hello world");\nlet hello = &s[0..5];\nlet world = &s[6..11];`;
  const g = sg(660, 540, 11, 100, 100);
  const sW = [130, 150, 230], sX = 960, sY = 262;
  const eW = [130, 150], hX = 260, hY = 790, wX = 1140, wY = 790;
  const sPtr = entryRow(sX, sY, 0, sW), hPtr = entryRow(hX, hY, 0, eW), wPtr = entryRow(wX, wY, 0, eW);
  const lenLit = S.ease('19.76s', 12);
  const inA = S.sp('7.68s', 0, {damping: 13}), outA = S.sp('8.72s', 0, {damping: 13});
  const inB = S.sp('22.88s', 0, {damping: 13}), outB = S.sp('23.28s', 0, {damping: 13});
  const pulse = (k: string) => (S.on(k) ? Math.sin(Math.PI * S.lin(k, 30)) : 0);
  const win = S.sp('30.36s', 0, {damping: 16});
  const memO = S.ease('3.68s', 14);
  const fill = (i: number) => (i < 5 && lenLit > 0 ? rgba(C.violet, 0.12 + 0.22 * lenLit) : rgba(C.blue, 0.12));
  return (
    <>
      <H at="1.28s" color={C.violet}>String slices</H>
      <RustCard code={code} x={100} y={240} s={32} at="3.68s" border={C.orange} lineAt={[undefined, 's1', 's2']} />
      {S.on('3.68s') ? (
        <>
          <Svg>
            <g opacity={memO}>
              <Strip g={g} cells={HW.map((t, i) => ({t, fill: fill(i), stroke: i < 5 && lenLit > 0 ? C.violet : C.blue}))} s={44} edge />
            </g>
            <Arrow x1={sPtr.cx} y1={sPtr.bot - 4} x2={g.fx(0) + 30} y2={g.y - 4} at="3.68s" d={10} color={C.gold} w={4} bend={-30} />
            <Mark g={g} x={g.fx(0) - 4} kind="in" p={inA} glow={pulse('14.00s')} />
            <Mark g={g} x={g.fx(5)} kind="out" p={outA} glow={pulse('15.52s')} />
            <Mark g={g} x={g.fx(6) - 4} kind="in" p={inB} />
            <Mark g={g} x={g.fx(11) + 4} kind="out" p={outB} />
            {S.on('15.52s') ? <rect x={g.fx(5) + 4} y={g.top + 2} width={g.fw - 8} height={g.fh - 4} rx={8} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={S.ease('15.52s', 10) * (1 - S.lin('s2', 12))} /> : null}
            <Arrow x1={hPtr.cx} y1={hPtr.top + 2} x2={g.cx(0)} y2={g.edgeY + 14} at="18.16s" color={C.violet} w={4} bend={20} />
            <Arrow x1={wPtr.cx} y1={wPtr.top + 2} x2={g.cx(6)} y2={g.edgeY + 14} at="24.40s" d={6} color={C.violet} w={4} bend={-20} />
            {win > 0 ? (
              <rect x={g.fx(6) - 10 - (1 - win) * 30} y={g.y - 2 - (1 - win) * 30} width={5 * g.fw + 20 + (1 - win) * 60} height={g.fh + 2 * RAIL + 4 + (1 - win) * 60} rx={14}
                fill={rgba(C.violet, 0.06)} stroke={C.violet} strokeWidth={5} opacity={Math.min(1, win * 1.4)} />
            ) : null}
          </Svg>
          <div style={{opacity: memO}}><Entry x={sX} y={sY} name="s" rows={['ptr •', 'len 11', 'capacity 11']} rowW={sW} color={C.gold} sub="String" /></div>
        </>
      ) : null}
      <Lab x={g.fx(0) - 30} y={g.y - 86} at="14.00s" c={C.violet} s={28}>included</Lab>
      <Lab x={g.fx(5) - 70} y={g.y - 86} at="15.52s" c={C.red} s={28}>not included</Lab>
      {S.on('17.12s') ? <div style={{opacity: S.ease('17.12s', 12)}}><Entry x={hX} y={hY} name="hello" rows={['ptr •', 'len 5']} rowW={eW} lit={[0, lenLit]} litC={C.violet} sub="&str" side /></div> : null}
      {S.on('24.40s') ? <div style={{opacity: S.ease('24.40s', 12)}}><Entry x={wX} y={wY} name="world" rows={['ptr •', 'len 5']} rowW={eW} sub="&str" side /></div> : null}
      <Lab x={g.cx(6) + 40} y={g.edgeY + 26} at="24.40s" d={12} c={C.violet} s={28}>6 bytes past the start <span style={{color: C.dim, fontSize: 22, fontWeight: 600}}>(measured)</span></Lab>
      <Lab x={1450} y={848} at="26.44s" c={C.text} s={30}>len = end − start</Lab>
      <Lab x={100} y={940} at="28.48s" c={C.dim} s={30}>nothing copied: the marks sit on the original strip</Lab>
      <Lab x={1080} y={940} at="30.36s" d={6} c={C.violet} s={32} wt={700}>a window onto the String's own bytes</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Range shorthand
/** Per-character colours of a painted Rust fragment. */
const charColors = (t: string) => {
  const out: string[] = [];
  for (const n of paintRust(t)) {
    if (typeof n === 'string') { for (const _ of n) out.push(C.text); continue; }
    const el = n as React.ReactElement<any>;
    const txt = String(el.props.children);
    for (const _ of txt) out.push(el.props.style?.color ?? C.text);
  }
  return out;
};
/** A code fragment whose dropped characters lift out, then the rest closes up. */
const Morph: React.FC<{x: number; y: number; t: string; drop: number[]; lift: number; close: number; s?: number; o?: number}> = ({x, y, t, drop, lift, close, s = 50, o = 1}) => {
  const cols = charColors(t);
  const cw = s * 0.6;
  let cx = 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, height: s * 1.4, opacity: o}}>
      {[...t].map((ch, i) => {
        const gone = drop.includes(i);
        const left = cx;
        cx += gone ? cw * (1 - close) : cw;
        return <span key={i} style={{position: 'absolute', left, top: gone ? -50 * lift : 0, opacity: gone ? 1 - lift : 1, fontFamily: monoStack(MONO), fontSize: s, fontWeight: 600, color: cols[i] ?? C.text, whiteSpace: 'pre'}}>{ch}</span>;
      })}
    </div>
  );
};
const Leader: React.FC<{x: number; y: number; w: number; label: string; fh: number}> = ({x, y, w, label, fh}) => (
  <g>
    <rect x={x} y={y} width={w} height={fh + 2 * RAIL} rx={6} fill={rgba(C.slate, 0.07)} stroke={rgba(C.slate, 0.45)} strokeWidth={2} strokeDasharray="10 6" />
    <text x={x + w / 2} y={y + RAIL + fh / 2 + 9} textAnchor="middle" fill={C.slate} fontFamily={FONT} fontWeight={800} fontSize={26} letterSpacing={2}>{label}</text>
  </g>
);
export const F08: React.FC = () => {
  const S = useS();
  const g = sg(370, 300, 11, 110, 100);
  const HX = 190, TX = g.fx(11);
  const LW = 180;
  const rows = [
    {y: 590, t: '&s[0..2]', drop: [3], set: '3.92s', copy: '5.36s', close: '7.28s', eq: '8.24s'},
    {y: 730, t: '&s[3..len]', drop: [6, 7, 8], set: '13.44s', copy: '14.24s', close: '15.36s', eq: '15.36s'},
    {y: 870, t: '&s[0..len]', drop: [3, 6, 7, 8], set: 's3', copy: '18.32s', close: '19.00s', eq: '19.00s'},
  ];
  // brackets: row 1 above the strip (left end snaps to the head), row 2 below (right end snaps to the tail), row 3 head to tail
  const b1 = S.ease('3.92s', 14), s1 = S.ease('7.28s', 16);
  const b2 = S.ease('13.44s', 16), s2 = S.ease('15.36s', 16);
  const b3 = S.ease('20.00s', 20);
  const lock = (x: number, y: number, p: number, c: string) => p > 0.95 ? <g><circle cx={x} cy={y} r={11} fill={c} /><circle cx={x} cy={y} r={18} fill="none" stroke={c} strokeWidth={3} opacity={0.6} /></g> : null;
  const dim1 = S.on('s2') ? 0.45 : 1, dim2 = S.on('s3') ? 0.45 : 1;
  return (
    <>
      <H at="1.52s" color={C.violet}>Range shorthand</H>
      {S.on('1.52s') ? (
        <Svg>
          <g opacity={S.ease('1.52s', 14)}>
            <Leader x={HX} y={g.y} w={LW} label="HEAD" fh={g.fh} />
            <Leader x={TX} y={g.y} w={LW} label="TAIL" fh={g.fh} />
            <Strip g={g} cells={HW} s={42} edge />
          </g>
          <g opacity={dim1}>
            <Pencil x0={lerp(g.fx(0) + 6, HX + 10, s1)} x1={g.fx(2) - 6} y={g.y - 12} p={b1} c={C.violet} up />
            {lock(HX + 10, g.y - 12, s1, C.violet)}
          </g>
          <g opacity={dim2}>
            <Pencil x0={g.fx(3) + 6} x1={lerp(g.fx(11) - 6, TX + LW - 10, s2)} y={g.edgeY + 20} p={b2} c={C.gold} />
            {lock(TX + LW - 10, g.edgeY + 20, s2, C.gold)}
          </g>
          <Pencil x0={HX + 10} x1={TX + LW - 10} y={g.y - 58} p={b3} c={C.green} up />
          {lock(HX + 10, g.y - 58, b3, C.green)}{lock(TX + LW - 10, g.y - 58, b3, C.green)}
        </Svg>
      ) : null}
      {S.on('1.52s') ? <Illus x={HX} y={g.y1 + 20} at="1.52s" d={8} /> : null}
      {rows.map((r, i) => {
        if (!S.on(r.set)) return null;
        const o = S.ease(r.set, 12) * (i === 0 ? dim1 : i === 1 ? dim2 : 1);
        const cp = S.ease(r.copy, 12);
        const lift = S.ease(r.copy, 14, 8);
        const close = S.ease(r.close, 14);
        const col = [C.violet, C.gold, C.green][i];
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 300, top: r.y - 6, width: 8, height: 62, borderRadius: 4, background: col, opacity: o}} />
            <Morph x={340} y={r.y} t={r.t} drop={[]} lift={0} close={0} o={o} />
            {S.on(r.copy) ? <Morph x={lerp(340, 1000, cp)} y={r.y} t={r.t} drop={r.drop} lift={lift} close={close} o={o * Math.min(1, cp * 2)} /> : null}
            {S.on(r.eq) ? <div style={{position: 'absolute', left: 820, top: r.y, fontFamily: monoStack(MONO), fontSize: 50, fontWeight: 700, color: C.text, opacity: o * S.ease(r.eq, 10)}}>=</div> : null}
          </React.Fragment>
        );
      })}
      {S.on('16.88s') ? <div style={{position: 'absolute', left: 1330, top: 744, fontSize: 32, opacity: S.ease('16.88s', 12) * dim2, color: C.text}}><Rs t="let len = s.len();" /></div> : null}
      <Lab x={1330} y={884} at="20.00s" d={6} c={C.green} s={32} wt={700}>the whole String</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 Slices cut at characters
export const F09: React.FC = () => {
  const S = useS();
  const FW = 130;
  const g = sg(300, 380, 6, FW, 110);
  const cells = [{t: 'h'}, {t: 'é', w: 2}, {t: 'l'}, {t: 'l'}, {t: 'o'}];
  const eGlow = S.ease('12.80s', 12);
  const m0 = S.at('14.72s'), m1 = S.at('18.80s');
  const mOn = S.f >= m0 && S.f < m1;
  const mag = interpolate(S.f, [m0, m0 + 14, m1 - 10, m1], [100, 150, 150, 100], CL);
  const LX = g.fx(2), LY = 500, LR = 170;
  const FXX = 260, FXY = 340, FXW = 860, FXH = 290;
  const ecx = g.fx(1) + FW, ecy = g.top + g.fh / 2;
  const pulse = S.on('18.32s') ? Math.sin(Math.PI * S.lin('18.32s', 16)) : 0;
  const twoBytes = S.f >= m0;
  const cutX = lerp(g.fx(2), g.fx(3), S.ease('31.76s', 16));
  const cutGreen = S.ease('31.76s', 16);
  const stripSvg = (
    <svg width={FXW} height={FXH} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${-FXX} ${-FXY})`}>
        <Strip g={g} cells={cells.map((c, i) => ({...c, fill: i === 1 ? rgba(C.gold, 0.1 + 0.25 * eGlow) : undefined, stroke: i === 1 && eGlow > 0 ? C.gold : C.blue, c: i === 1 && eGlow > 0.5 ? C.gold : C.text}))} s={50}
          edge edgeS={30} edgeC={k => (k === 1 || k === 2) && pulse > 0.05 ? mix(C.dim, C.gold, pulse) : (k === 1 || k === 2) && twoBytes ? C.gold : C.dim} />
        {twoBytes ? <g stroke={C.gold} strokeWidth={3}><line x1={g.fx(2)} y1={g.top + 6} x2={g.fx(2)} y2={g.top + 26} /><line x1={g.fx(2)} y1={g.bot - 26} x2={g.fx(2)} y2={g.bot - 6} /></g> : null}
      </g>
    </svg>
  );
  return (
    <>
      <H at="1.04s" color={C.gold}>Slices cut at characters</H>
      <Lab x={960} y={150} at="2.72s" c={C.text} s={36} wt={700}>ranges count bytes{S.on('3.84s') ? <span style={{opacity: S.ease('3.84s', 10)}}>, not letters</span> : null}</Lab>
      <Lab x={960} y={204} w={860} at="6.24s" c={C.dim} s={30}>UTF-8: some characters take more than one byte</Lab>
      {S.on('11.28s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.ease('11.28s', 12)}}>
          <Fx x={FXX} y={FXY} w={FXW} h={FXH} effects={mOn ? [magnify({center: [(LX - FXX) / FXW, (LY - FXY) / FXH], magnification: mag, size: LR, feather: 4, shape: 'circle'})] : []}>
            {stripSvg}
          </Fx>
        </div>
      ) : null}
      {mOn ? (
        <>
          <div style={{position: 'absolute', left: LX - LR - 6, top: LY - LR - 6, width: 2 * LR + 12, height: 2 * LR + 12, borderRadius: LR + 6, boxSizing: 'border-box', border: `6px solid ${C.slate}`, boxShadow: `0 0 0 2px ${rgba(C.text, 0.3)} inset`, opacity: interpolate(S.f, [m0, m0 + 8, m1 - 6, m1], [0, 1, 1, 0], CL)}} />
          <div style={{position: 'absolute', left: LX + 0.71 * (LR + 6), top: LY + 0.71 * (LR + 6) - 11, width: 110, height: 22, borderRadius: 11, background: C.slate, transform: 'rotate(45deg)', transformOrigin: '0 50%', opacity: interpolate(S.f, [m0, m0 + 8, m1 - 6, m1], [0, 1, 1, 0], CL)}} />
          {/* inside the lens, sharp: the gold bracket joining bytes 1 and 2 */}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <Pencil x0={LX - 1.5 * 65 - 10} x1={LX + 1.5 * 65 + 10} y={LY + 128} p={S.ease('14.72s', 16, 12)} c={C.gold} w={6} depth={14} />
          </svg>
          <Illus x={g.fx(6) + 30} y={g.y + 40} />
        </>
      ) : null}
      {S.on('18.80s') ? <Svg><Pencil x0={g.fx(1) + 8} x1={g.fx(3) - 8} y={g.edgeY + 16} p={1} c={C.gold} /></Svg> : null}
      {S.on('14.72s') ? <Lab x={g.fx(1) - 20} w={2 * FW + 40} center y={lerp(LY + LR + 16, g.edgeY + 44, S.ease('18.80s', 12))} at="14.72s" d={14} c={C.gold} s={32} wt={700}>é: two bytes</Lab> : null}
      {S.on('19.60s') ? <div style={{position: 'absolute', left: 1240, top: 420, fontSize: 60, fontWeight: 600, opacity: S.ease('19.60s', 12), color: C.text}}><Rs t="&s[0..2]" /></div> : null}
      {S.on('21.80s') ? (
        <Svg>
          <line x1={cutX} y1={lerp(g.y - 120, g.y - 30, S.ease('21.80s', 12))} x2={cutX} y2={lerp(g.y - 120, g.y - 30, S.ease('21.80s', 12)) + 210} stroke={mix(C.red, C.green, cutGreen)} strokeWidth={6} strokeDasharray="14 9" opacity={S.ease('21.80s', 8)} />
        </Svg>
      ) : null}
      <TerminalCard x={100} y={672} s={26} at="25.20s" title="cargo run"
        lines={[{t: "thread 'main' panicked at src/main.rs:3:15:", at: '25.20s', d: 18}, {t: "end byte index 2 is not a char boundary; it is inside 'é' (bytes 1..3 of string)", at: '26.40s', c: C.red}]} />
      <Lab x={1240} y={530} w={640} at="31.76s" d={10} c={C.green} s={32} wt={700}>cut between characters, never inside one</Lab>
      <Lab x={100} y={905} at="36.56s" c={C.dim} s={32}>from here on: plain ASCII, one byte per character</Lab>
    </>
  );
};
