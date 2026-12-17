// Scenes for section 5: Outro (S5-1, S5-2)
import React from 'react';
import {C, rgba, useS, H, Svg} from '../kit';
import {paintRust} from '../rustkit';
import {Illus} from '../fx';
import {Sheet, userRooms, USER_F, Banner, Cap, txt, mo, lerp, clamp01, MONOF} from '../motifs';

// ---------------------------------------------------------------- S5-1
export const F21: React.FC = () => {
  const S = useS();
  const W = 540, GAP = 50, Y = 250, HH = 460;
  const X = [100, 100 + W + GAP, 100 + 2 * (W + GAP)];
  const empty = S.ease('1.56s', 14);
  const f1 = S.ease('2.96s', 14), f2 = S.ease('6.08s', 14), f3 = S.ease('10.24s', 18);
  const code = (i: number, t: string, p: number) => p > 0 ? <div style={{position: 'absolute', left: X[i], top: Y + HH + 24, width: W, textAlign: 'center', opacity: p, ...txt(26, 600, C.text, true), whiteSpace: 'pre'}}>{paintRust(t)}</div> : null;
  const inner = {x: X[2] + 22, y: Y + 22, w: W - 44, h: HH - 44};
  return (
    <>
      <H color={C.blue} at="0.00s">Three shapes</H>
      <Sheet x={X[0]} y={Y} w={W} h={HH} cols={1} o={empty} title={f1 > 0 ? 'User' : undefined} titleW={220} titleS={28} illus={false} ls={24}
        rooms={USER_F.map(([n, t]) => ({name: n, type: t, labelO: f1, draw: f1}))} />
      <Sheet x={X[1]} y={Y} w={W} h={HH} cols={3} o={empty} title={f2 > 0 ? 'Point' : undefined} titleW={220} titleS={28} illus={false}
        rooms={[0, 1, 2].map(() => ({label: mo('i32', C.teal), labelO: f2, draw: f2}))} />
      <Sheet x={X[2]} y={Y} w={W} h={HH} rooms={[]} noRooms o={empty} tb={f3 > 0 ? 0 : 64} illus={false} />
      {f3 > 0 ? (
        <div style={{position: 'absolute', left: lerp(X[2] + W - 250, inner.x, f3), top: lerp(Y + HH - 94, inner.y, f3), width: lerp(220, inner.w, f3), height: lerp(64, inner.h, f3), boxSizing: 'border-box', border: `2px solid ${C.slate}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(lerp(28, 48, f3), 700, C.teal, true)}}>AlwaysEqual</div>
      ) : null}
      {code(0, 'struct User { email: String, … }', f1)}
      {code(1, 'struct Point(i32, i32, i32);', f2)}
      {code(2, 'struct AlwaysEqual;', f3)}
      <Cap at="4.96s" x={X[0]} y={Y + HH + 90} w={W} s={32} c={C.text} center>names for the whole and the parts</Cap>
      <Cap at="8.84s" x={X[1]} y={Y + HH + 90} w={W} s={32} c={C.text} center>a name for the whole</Cap>
      <Cap at="12.56s" x={X[2]} y={Y + HH + 90} w={W} s={32} c={C.text} center>a name, and nothing more</Cap>
      <Illus x={X[2] + W - 190} y={Y - 44} at="1.56s" />
    </>
  );
};

// ---------------------------------------------------------------- S5-2
const NOTES: [string, string, string, string, string][] = [
  ['2.00s', 'define', 'struct Name { field: Type }', '', C.violet],
  ['5.48s', 'build', 'Name { field: value }', 'any order', C.blue],
  ['11.04s', 'update', '..other', 'non-Copy fields move', C.gold],
  ['18.00s', 'own', 'String, not &str', '', C.green],
];
export const F22: React.FC = () => {
  const S = useS();
  const SX = 100, SY = 250, SW = 640, SH = 620;
  const NX = SX + SW, NW = 700;
  const fin = S.ease('20.40s', 16);
  const col = S.ease('23.68s', 20);
  const open = S.ease('0.24s', 14);
  const CX = NX + NW + 40, CW = 1820 - CX;
  return (
    <>
      <H color={C.blue} at="0.00s">Data with names</H>
      <Sheet x={SX} y={SY} w={SW} h={SH} o={open} title="User" titleW={220} vs={24}
        rooms={userRooms(['true', '"someusername123"', '"someone@example.com"', '1'], USER_F.map(() => ({dim: fin})))} cols={1} />
      {/* the general-notes panel, ruled down the sheet's right margin */}
      {open > 0 ? (
        <div style={{position: 'absolute', left: NX, top: SY, width: NW, height: SH, opacity: open, background: C.panel, borderTop: `2px solid ${rgba(C.text, 0.42)}`, borderRight: `2px solid ${rgba(C.text, 0.42)}`, borderBottom: `2px solid ${rgba(C.text, 0.42)}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, top: 12, bottom: 12, width: 2, background: rgba(C.slate, 0.6)}} />
          <div style={{position: 'absolute', left: 30, top: 24, ...txt(26, 800, C.dim), letterSpacing: 3}}>GENERAL NOTES</div>
          {NOTES.map(([at, w, code, note, c], i) => {
            const p = S.ease(at, 14);
            const top = 80 + i * 128;
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: 30, right: 30, top: top + 110, height: 1.5, background: rgba(C.slate, 0.35)}} />
                <div style={{position: 'absolute', left: 30, top: top + 8, ...txt(28, 700, C.dim, true)}}>{i + 1}.</div>
                {p > 0 ? (
                  <div style={{position: 'absolute', left: 80, top: top, width: 'max-content', opacity: p, clipPath: `inset(0 ${100 - 100 * p}% 0 0)`}}>
                    <div style={txt(32, 800, c)}>{w}</div>
                    <div style={{marginTop: 6, ...txt(28, 600, C.text, true), whiteSpace: 'pre'}}>{paintRust(code)}{note ? <span style={{...txt(26, 500, C.dim), fontStyle: 'italic', marginLeft: 16}}>{note}</span> : null}</div>
                  </div>
                ) : null}
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      {/* the empty column: what it can do */}
      {col > 0 ? (
        <Svg>
          <rect x={CX} y={SY} width={CW} height={SH * col} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="14 10" />
          <line x1={CX} y1={SY + 76} x2={CX + CW * col} y2={SY + 76} stroke={C.slate} strokeWidth={2} />
        </Svg>
      ) : null}
      {col > 0 ? <div style={{position: 'absolute', left: CX, top: SY + 18, width: CW, textAlign: 'center', opacity: col, ...txt(30, 700, C.text)}}>what it can do</div> : null}
      <Banner at="25.44s" x={100} y={910} w={1720} s={34}>data is half the story: a type can also carry what it can do</Banner>
    </>
  );
};
