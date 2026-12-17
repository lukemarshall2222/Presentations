// Scenes for section 1: A new project (S1-1)
import React from 'react';
import {C, FONT, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Lab, TermRow, Folder, useP, lerp, MS} from '../motifs';

// ---------------------------------------------------------------- S1-1 cargo new
const TOML = `[package]
name = "guessing_game"
version = "0.1.0"
edition = "2024"

[dependencies]`;
export const F03: React.FC = () => {
  const {S, e} = useP();
  // the folder drops out of the end of the command, then the camera steps in on cd
  const drop = S.on('6.40s') ? S.sp('6.40s', 0, {damping: 11}) : 0;
  const push = e('8.08s', 30);
  const TX = 110, TY = 250;
  const FX = 150, FY = 445;
  const tree = e('10.16s', 14);
  const rowY = (i: number) => FY + 96 + i * 56;
  const srcLit = e('24.32s', 12);
  return (
    <>
      <H at="0.48s" color={C.blue}>cargo new</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${FX + 60}px ${FY + 40}px`, transform: `scale(${1 + 0.03 * push})`}}>
        <TerminalCard x={TX} y={TY} s={28} at="0.48s" cmd="cargo new guessing_game" cmdAt="4.40s" lines={[]} rows={2} w={620}>
          <TermRow row={1} at="8.08s" type={16} spans={[{t: '$ ', c: C.green}, {t: 'cd guessing_game'}]} />
        </TerminalCard>
        {S.on('6.40s') ? (
          <div style={{position: 'absolute', left: FX, top: lerp(TY + 60, FY, drop), opacity: Math.min(1, drop * 2), display: 'flex', alignItems: 'center', gap: 18}}>
            <Folder w={86} open={push} />
            <div style={{fontFamily: MS, fontSize: 32, fontWeight: 700, color: C.blue}}>guessing_game/</div>
          </div>
        ) : null}
        {/* the file tree */}
        {tree > 0 ? <>
          <Svg>
            <path d={`M${FX + 40},${FY + 70} V${rowY(1) + 20} M${FX + 40},${rowY(0) + 20} H${FX + 80} M${FX + 40},${rowY(1) + 20} H${FX + 80} M${FX + 120},${rowY(1) + 44} V${rowY(2) + 20} H${FX + 160}`} stroke={rgba(C.slate, 0.7)} strokeWidth={3} fill="none" opacity={tree} />
          </Svg>
          {[{t: 'Cargo.toml', x: 90, i: 0, k: '11.36s'}, {t: 'src/', x: 90, i: 1, k: '10.16s'}, {t: 'main.rs', x: 170, i: 2, k: '24.32s'}].map((r, j) => {
            const lit = r.t === 'Cargo.toml' ? e('11.36s', 10) : r.t === 'main.rs' ? srcLit : 0;
            return (
              <div key={j} style={{position: 'absolute', left: FX + r.x, top: rowY(r.i) + (1 - tree) * -30 * (j + 1), opacity: tree, fontFamily: MS, fontSize: 30, fontWeight: 700, color: lit > 0 ? C.gold : C.text, padding: '2px 10px', borderRadius: 8, background: rgba(C.gold, 0.14 * lit)}}>{r.t}</div>
            );
          })}
          <Lab x={FX + 360} y={rowY(2) + 4} s={28} c={C.text} o={e('30.16s', 14)}>a hello world program, already written</Lab>
        </> : null}
      </div>
      {/* Cargo.toml opens on the right */}
      <RustCard x={1080} y={250} s={30} at="11.36s" title="Cargo.toml" code={TOML} w={560}
        hl={[{line: 1, at: '14.32s', color: C.gold}, {line: 2, at: '15.12s', color: C.gold}, {line: 3, at: '18.16s', color: C.gold}, {line: 5, at: '20.12s', color: C.blue}]} />
      {S.on('20.12s') ? (
        <div style={{position: 'absolute', left: 1100, top: 640, width: 520, height: 76, border: `3px dashed ${C.gold}`, borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 24, opacity: e('20.12s', 12), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold}}>empty, for now</div>
      ) : null}
      {/* s2: cargo run */}
      <TerminalCard x={110} y={718} s={25} at="32.56s" cmd="cargo run" lines={[
        {t: '   Compiling guessing_game v0.1.0 (…)', at: '32.96s'},
        {t: '    Finished `dev` profile [unoptimized + debuginfo] target(s)', at: '32.96s', d: 8},
        {t: '     Running `target/debug/guessing_game`', at: '34.08s'},
        {t: 'Hello, world!', at: '35.76s'},
      ]} />
      {S.on('38.24s') ? <>
        <Svg>
          <path d="M1290,880 a70,56 0 1,1 0.1,0" fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray={`${440 * e('38.24s', 20)} 440`} />
          <polygon points="1296,872 1278,880 1296,890" fill={C.blue} opacity={e('38.24s', 6, 16)} />
        </Svg>
        <Lab x={1390} y={860} s={30} c={C.blue} o={e('38.24s', 14, 6)}>edit, then cargo run</Lab>
      </> : null}
    </>
  );
};
