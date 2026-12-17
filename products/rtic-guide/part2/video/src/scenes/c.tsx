// Chapters 3 and 4: A first full program; init (S0301, S0302, S0303, S0401, S0402).
import React from 'react';
import {grayscale} from '@remotion/effects/grayscale';
import {C, FONT, MONO, useS, Svg, rgba} from '../kit';
import {H, SERIF, HAND, Fx, Illus, Lab, Note, M, Sheet, CodePanel, Console, BellBoard, boardW, boardH, Key, paintRust, codeLineY, codeColX, clamp01, lerp} from '../motifs';
import {V, L, num, lastNum} from '../values';

// ---------------------------------------------------------------- the dresser of three locked drawers (S0301, S0302)
const NAMES = ['local_to_foo', 'local_to_bar', 'local_to_idle'];
const START = NAMES.map(n => num(L.common_init, new RegExp(`${n}: (\\d+)`)));
const DR = {w: 560, h: 150, gap: 18};
export const keyhole = (x: number, y: number, i: number) => ({x: x + DR.w - 90, y: y + 24 + i * (DR.h + DR.gap) + DR.h / 2});
type Drawer = {crack?: number; card?: string; drop?: number; flipP?: number; locked?: number};
const Dresser: React.FC<{x: number; y: number; d: Drawer[]; o?: number}> = ({x, y, d, o = 1}) => (
  <div style={{position: 'absolute', zIndex: 0, left: x - 24, top: y, width: DR.w + 48, height: 3 * DR.h + 2 * DR.gap + 48, opacity: o, borderRadius: 10, background: 'linear-gradient(180deg, #5a3a24, #3e2716)', border: '3px solid #2a1a10', boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>
    {d.map((dr, i) => {
      const top = 24 + i * (DR.h + DR.gap);
      const crack = clamp01(dr.crack ?? 0);
      const fp = dr.flipP ?? 0;
      return (
        <div key={i} style={{position: 'absolute', left: 24, top, width: DR.w, height: DR.h}}>
          <div style={{position: 'absolute', inset: 0, background: '#120b06', borderRadius: 6}} />
          {dr.card !== undefined && (dr.drop ?? 0) > 0 ? <div style={{position: 'absolute', left: DR.w / 2 - 34, top: lerp(-190, 6, clamp01(dr.drop ?? 0)), width: 68, height: 48, borderRadius: 4, background: H.enamel, border: '2px solid #8a7a5c',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: H.enamelInk, transform: `scaleY(${Math.abs(Math.cos(Math.PI * fp))})`, zIndex: 1}}>{dr.card}</div> : null}
          <div style={{position: 'absolute', left: 0, top: crack * 60, width: DR.w, height: DR.h, borderRadius: 6, background: 'linear-gradient(180deg, #6b4a2e, #57391f)', border: '2px solid #2f1e12', zIndex: 2, boxShadow: crack ? '0 -6px 12px rgba(0,0,0,0.6)' : undefined}}>
            <div style={{position: 'absolute', left: 30, top: DR.h / 2 - 26, width: 300, height: 52, borderRadius: 4, background: `linear-gradient(180deg, ${H.brassL}, ${H.brass})`, border: '2px solid #7a5c22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: H.enamelInk}}>{NAMES[i]}</div>
            <div style={{position: 'absolute', left: DR.w - 112, top: DR.h / 2 - 22, width: 44, height: 44, borderRadius: 22, background: H.brass, border: '2px solid #7a5c22'}}>
              <div style={{position: 'absolute', left: 17, top: 9, width: 10, height: 10, borderRadius: 5, background: '#1a120b'}} />
              <div style={{position: 'absolute', left: 19, top: 16, width: 6, height: 16, background: '#1a120b'}} />
            </div>
            {(dr.locked ?? 0) > 0 ? <div style={{position: 'absolute', left: DR.w - 58, top: DR.h / 2 - 14, opacity: dr.locked, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: H.brassL}}>✓</div> : null}
          </div>
        </div>
      );
    })}
  </div>
);

// ================================================================ S0301 Three locals, three tasks
const DS1 = {x: 1210, y: 430};
export const S0301: React.FC = () => {
  const S = useS();
  const part2 = S.on('p2');
  const sw = S.ease('disp', 16, 14);
  const card = (k: number) => S.sp('p2', 14 + k * 20);
  return (
    <>
      <CodePanel x={90} y={150} w={1010} h={640} s={22} code={L.common_head} o={S.lin('p1', 10) * (1 - S.lin('p2', 8))}
        hl={[{at: 'disp', a: 1, b: 1}]} mark={[{at: 'disp', line: 1, from: L.common_head.indexOf('dispatchers'), len: 'dispatchers = [UART0, UART1]'.length}]} />
      {part2 ? <CodePanel x={90} y={150} w={1010} h={640} s={22} code={L.common_init} o={S.lin('p2', 10)}
        hl={[{at: S.at('p2') + 12, a: 3, b: 3}, {at: S.at('p2') + 32, a: 4, b: 4}, {at: 'zero', a: 9, b: 11}]} /> : null}
      {/* the mini bell board in the panel's corner: two windows lent to software tasks */}
      {!part2 || S.lin('p2', 8) < 1 ? <div style={{opacity: S.lin('p1', 10, 10) * (1 - S.lin('p2', 8))}}>
        <Svg><BellBoard x={860} y={560} k={0.5} id="s31" wins={['UART0', 'UART1'].map(n => ({name: n, tint: S.on('disp', 14) ? H.sw : undefined, tintP: sw}))} /></Svg>
        <Lab x={560} y={700} s={24} c={H.sw} wt={700} o={sw} w={280} style={{textAlign: 'right'}}>lent to software tasks</Lab>
      </div> : null}
      {['foo', 'bar'].map((t, k) => S.on('p2', 14 + k * 20) ? (
        <div key={t} style={{position: 'absolute', left: lerp(1000, 1130, card(k)), top: 170 + k * 96, width: 180, height: 72, opacity: Math.min(1, card(k) * 2), borderRadius: 10, background: rgba(H.sw, 0.22), border: `2.5px solid ${H.sw}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: '#e8f3e4'}}>{t}</div>
      ) : null)}
      <Dresser x={DS1.x} y={DS1.y} o={S.lin('p1', 12, 10)} d={NAMES.map((_, i) => {
        const z = S.at('zero') + i * 22;
        const crack = clamp01((S.f - z) / 5) * (1 - clamp01((S.f - z - 14) / 5));
        return {crack, card: START[i], drop: clamp01((S.f - z - 3) / 8), locked: clamp01((S.f - z - 19) / 4)};
      })} />
      <Illus at="p1" d={10} />
    </>
  );
};

// ================================================================ S0302 Only your own drawer: a key that won't turn
const DS2 = {x: 1250, y: 300};
const FOO_ONE = lastNum(V.outputs.locals.find(l => l.startsWith('foo'))!);
const ERR = /error: (.*)$/m.exec(L.common_foo)![1].replace(/`/g, '');
export const S0302: React.FC = () => {
  const S = useS();
  const f = S.f, F = S.at('foo'), B = S.at('bar'), T = S.at('two');
  const seg = (a: number, b: number) => clamp01((f - a) / (b - a));
  const kh = [0, 1, 2].map(i => keyhole(DS2.x, DS2.y, i));
  const start = {x: codeColX(90, 24, L.common_foo.split('\n')[1].length) + 60, y: codeLineY(170, 24, 1)};
  // key 1: rises from the task line, flies to foo's drawer, turns; later tries bar's drawer and won't turn
  let kx = start.x, ky = start.y - 30 * seg(F, F + 10), rot = 0;
  const fly = seg(F + 10, F + 36);
  kx = lerp(kx, kh[0].x - 16, fly); ky = lerp(ky, kh[0].y, fly) - Math.sin(Math.PI * fly) * 80;
  rot = 90 * seg(F + 36, F + 44) * (1 - seg(B, B + 6));
  const mv = seg(B + 4, B + 22);
  kx = lerp(kx, kh[1].x - 16 - 12, mv); ky = lerp(ky, kh[1].y, mv);
  const push = seg(B + 22, B + 27);
  kx += push * 12;
  const jig = f > B + 27 && f < B + 51 ? Math.sin((f - B - 27) / 24 * 4 * Math.PI) * 13 : 0;
  rot += jig;
  const open = seg(F + 44, F + 52) * (1 - seg(F + 86, F + 94));
  const flipP = seg(F + 58, F + 70);
  const tag = S.sp('bar', 40);
  // two keys reach for idle's keyhole at once
  const tw = seg(T, T + 18), back = seg(T + 22, T + 34);
  const twoX = (side: number) => lerp(kh[2].x + side * 260, kh[2].x - 16 + side * 40, tw) + side * back * 140;
  return (
    <>
      <CodePanel x={90} y={170} w={1100} s={24} code={L.common_foo} o={S.lin('list', 10)} hl={[{at: 'foo', a: 2, b: 2}, {at: S.at('foo') + 50, a: 4, b: 5}, {at: 'bar', a: 6, b: 7, c: C.red}]} red={[{at: S.at('bar') + 30, a: 6, b: 7}]} />
      <Dresser x={DS2.x} y={DS2.y} o={S.lin('list', 12, 6)} d={[
        {crack: open, card: flipP > 0.5 ? FOO_ONE : START[0], drop: open > 0 ? 1 : 0, flipP},
        {}, {},
      ]} />
      {/* once foo's drawer closes, a small enamel tag on its front reads the new value */}
      {f > F + 94 ? <div style={{position: 'absolute', zIndex: 1, left: DS2.x + 344, top: DS2.y + 24 + DR.h / 2 - 22, width: 44, height: 44, borderRadius: 6, opacity: seg(F + 94, F + 102),
        background: H.enamel, border: '2px solid #8a7a5c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: H.enamelInk}}>{FOO_ONE}</div> : null}
      <Svg>
        {S.on('foo') ? <Key x={kx} y={ky} rot={rot} label="foo" /> : null}
        {S.on('two') && seg(T + 34, T + 46) < 1 ? <g opacity={1 - seg(T + 34, T + 46)}>{[-1, 1].map(side => <Key key={side} x={twoX(side)} y={kh[2].y + side * 4} rot={side > 0 ? 180 : 0} />)}</g> : null}
        {S.on('bar', 40) ? <g transform={`translate(${kh[1].x - 60},${kh[1].y + 20}) rotate(${Math.sin((f - B - 40) / 8) * 10 * Math.exp(-(f - B - 40) / 40)})`} opacity={Math.min(1, tag * 1.5)}>
          <line x1={0} y1={0} x2={0} y2={40} stroke={H.ink} strokeWidth={2} />
        </g> : null}
      </Svg>
      {S.on('bar', 40) ? <div style={{position: 'absolute', left: DS2.x - 380, top: kh[1].y + 58, width: 520, opacity: Math.min(1, tag * 1.5), transform: `rotate(${Math.sin((f - B - 40) / 8) * 3 * Math.exp(-(f - B - 40) / 40)}deg)`, transformOrigin: '90% 0',
        background: '#e8dec6', color: '#7a1f18', fontFamily: MONO, fontWeight: 700, fontSize: 20, padding: '8px 12px', borderRadius: 4, border: `2px solid ${H.flag}`, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}}>{ERR}</div> : null}
      {S.on('two', 22) ? <Lab x={kh[2].x - 120} y={kh[2].y + 50} s={28} c={C.red} wt={800} o={S.lin('two', 8, 22)}>build error</Lab> : null}
      <Note x={90} y={620} at="nolock" w={1000} s={32}>one local, one task: no lock needed</Note>
      <Illus at="list" d={6} />
    </>
  );
};

// ================================================================ S0303 Who runs when: the night book written up in ink
const LG = {x: 990, y: 180, w: 830, h: 660};
const ROWY = (i: number) => LG.y + 150 + i * 100;
const INK = {sw: '#3f6e3a', idle: '#5e574e'};
export const S0303: React.FC = () => {
  const S = useS();
  const lines = V.outputs.locals;
  const writeAt = [S.at('two'), S.at('two') + 30, S.at('idle')];
  const sw0 = S.at('swap');
  const swp = S.on('swap') ? Math.sin(Math.PI * clamp01((S.f - sw0) / 50)) : 0;
  const lift = swp > 0 ? 1 : 0;
  const ws = (i: number) => clamp01((S.f - writeAt[i]) / 26);
  const bracket = S.lin('swap', 10, 52);
  const penLaid = S.ease('idle', 14, 32);
  let pen: {x: number; y: number} | null = null;
  [0, 1, 2].forEach(i => { const p = ws(i); if (p > 0 && p < 1) pen = {x: LG.x + 190 + p * lines[i].length * 15.5, y: ROWY(i) + 10}; });
  return (
    <>
      <Console x={90} y={220} w={820} s={24} cmd={V.commands.locals} cmdAt="run" lines={lines.map((t, i) => ({t, at: writeAt[i]}))} o={S.lin('run', 10)} />
      <Note x={90} y={470} at="swap" w={820} s={30}>same priority: no promised order</Note>
      {/* the ledger */}
      <div style={{position: 'absolute', left: LG.x, top: LG.y, width: LG.w, height: LG.h, opacity: S.lin('run', 12, 8), borderRadius: 8, background: 'linear-gradient(90deg, #d9ccae, #ebe2cb 6%, #e8dec6)', border: '6px solid #3b2416', boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>
        <div style={{position: 'absolute', left: 150, top: 0, bottom: 0, width: 2, background: rgba('#b0503c', 0.6)}} />
        {Array.from({length: 7}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 110 + i * 100, height: 1.5, background: rgba('#6b8bb0', 0.45)}} />)}
        <div style={{position: 'absolute', left: 30, top: 40, fontFamily: SERIF, fontSize: 34, fontWeight: 700, color: '#4a3a2a'}}>time</div>
        <div style={{position: 'absolute', left: 180, top: 40, fontFamily: SERIF, fontSize: 34, fontWeight: 700, color: '#4a3a2a'}}>entry</div>
      </div>
      {lines.map((t, i) => {
        const p = ws(i);
        if (p <= 0) return null;
        // the first two entries swap places and back
        const y = i < 2 ? lerp(ROWY(i), ROWY(1 - i), swp) : ROWY(i);
        const x = LG.x + 180 + (i < 2 ? lift * swp * (i ? -26 : 26) : 0);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x, top: y - 30, width: 620 * p, overflow: 'hidden', whiteSpace: 'nowrap', fontFamily: HAND, fontSize: 44, fontWeight: 700, color: i < 2 ? INK.sw : INK.idle}}>{t}</div>
            <div style={{position: 'absolute', left: LG.x + 50, top: y - 30, fontFamily: HAND, fontSize: 44, fontWeight: 700, color: INK.idle, opacity: p}}>—</div>
          </React.Fragment>
        );
      })}
      <Svg>
        {bracket > 0 ? <g opacity={bracket}>
          <path d={`M${LG.x + LG.w - 70},${ROWY(0) - 36} q24,0 24,24 L${LG.x + LG.w - 46},${ROWY(1) + 14} q0,24 -24,24`} fill="none" stroke="#7a4a2a" strokeWidth={4} />
        </g> : null}
        {pen ? <g transform={`translate(${(pen as any).x},${(pen as any).y}) rotate(-35)`}><rect x={-7} y={-120} width={14} height={110} rx={4} fill="#2a2a34" /><path d="M-7,-10 L7,-10 L0,8 Z" fill="#c9a24a" /></g> : null}
        {penLaid > 0 && !pen ? <g opacity={penLaid} transform={`translate(${LG.x + 420},${LG.y + LG.h - 60}) rotate(${lerp(-35, -8, penLaid)})`}><rect x={-160} y={-7} width={300} height={14} rx={6} fill="#2a2a34" /><path d="M140,-7 L140,7 L160,0 Z" fill="#c9a24a" /></g> : null}
      </Svg>
      {bracket > 0 ? <Lab x={LG.x + LG.w - 40} y={(ROWY(0) + ROWY(1)) / 2 - 24} s={32} c="#7a4a2a" hand wt={700} o={bracket} right style={{left: LG.x + LG.w - 300, width: 230, textAlign: 'right', top: ROWY(1) + 40}}>either order</Lab> : null}
      <Illus at="run" d={8} />
    </>
  );
};

// ================================================================ S0401 Set up with interrupts off: bells muffled, colour drained
const B4 = {k: 1.15, n: 4};
const B4W = boardW(B4.n) * B4.k, B4H = boardH * B4.k;
const B4X = (1920 - B4W) / 2, B4Y = 250;
const CARDS = [{cue: 'c1', t: 'reset'}, {cue: 'c2', t: 'pre-init (optional)'}, {cue: 'c3', t: 'RTIC setup'}, {cue: 'c4', t: 'init', mono: true}, {cue: 'on', t: 'interrupts on'}];
const CW = 290, CG = 30, CX0 = (1920 - (5 * CW + 4 * CG)) / 2, CY = 700;
const SIG = 'fn(init::Context) -> (Shared, Local)';
const BoardSvg: React.FC = () => (
  <svg width={B4W + 40} height={B4H + 20} style={{position: 'absolute', left: 0, top: 0}}>
    <BellBoard x={20} y={10} k={B4.k} id="s41" wins={['UART0', 'UART1', 'SSI0', 'GPIOA'].map((n, i) => ({name: n, flag: i === 1 ? 1 : 0}))} />
  </svg>
);
export const S0401: React.FC = () => {
  const S = useS();
  const mask = S.lin('mask', 15);
  const back = S.on('on') ? clamp01((S.f - S.at('on')) / 24) : 0;
  const g = S.on('on') ? 1 : mask;
  const cloth = S.ease('mask', 16) * (1 - S.ease('on', 16));
  const clothX = S.on('on') ? B4W * S.ease('on', 16) : 0;
  const tok = S.sp('token', 0, {damping: 12});
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 140, padding: '10px 22px', background: C.panel, border: `1.5px solid ${C.line}`, borderRadius: 10, fontFamily: MONO, fontSize: 30, opacity: S.lin('board', 10)}}>{paintRust(SIG)}</div>
      <div style={{position: 'absolute', left: B4X - 20, top: B4Y - 10, opacity: S.lin('board', 12)}}><BoardSvg /></div>
      {/* the drained copy: grayscale, revealed from the left as colour flows back */}
      {g > 0 ? <div style={{position: 'absolute', left: B4X - 20, top: B4Y - 10, width: B4W + 40, height: B4H + 20, clipPath: `inset(0 0 0 ${back * 100}%)`}}>
        <Fx w={B4W + 40} h={B4H + 20} effects={[grayscale({amount: g})]}><BoardSvg /></Fx>
      </div> : null}
      {cloth > 0.01 ? <div style={{position: 'absolute', left: B4X + clothX, top: B4Y + 20, width: (B4W - clothX) * Math.min(1, cloth * 1.2), height: 120 * B4.k, borderRadius: 10,
        background: 'repeating-linear-gradient(90deg, #8d877b 0 26px, #7d776c 26px 52px)', boxShadow: '0 10px 20px rgba(0,0,0,0.5)', opacity: 0.96}} /> : null}
      {CARDS.map((c, i) => {
        const p = S.ease(c.cue, 18);
        const x = CX0 + i * (CW + CG);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x, top: CY, width: CW, height: 110, transform: `perspective(800px) rotateY(${(1 - p) * 180}deg)`, opacity: S.lin('c1', 10), borderRadius: 10,
              background: p > 0.5 ? (i === 4 ? rgba(H.hw, 0.25) : H.panel2) : '#3b2416', border: `2px solid ${p > 0.5 ? H.brass : '#2a1a10'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: c.mono ? MONO : FONT, fontWeight: 700, fontSize: 30, color: C.text}}>
              {p > 0.5 ? c.t : ''}
            </div>
            {i < 4 ? <div style={{position: 'absolute', left: x + CW + 2, top: CY + 32, fontFamily: FONT, fontSize: 30, color: C.dim, opacity: S.lin(CARDS[i + 1].cue, 10)}}>→</div> : null}
          </React.Fragment>
        );
      })}
      {S.on('token') ? <div style={{position: 'absolute', left: CX0 + 3 * (CW + CG) + CW - 62, top: CY - 22 - (1 - tok) * 120, width: 64, height: 64, borderRadius: 32, transform: `scale(${lerp(1.8, 1, tok)})`,
        background: `radial-gradient(circle at 35% 30%, ${H.brassL}, ${H.brass})`, border: '3px solid #7a5c22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 26, color: H.enamelInk, boxShadow: '0 6px 12px rgba(0,0,0,0.5)'}}>cs</div> : null}
      <Note x={CX0} y={860} at="token" d={12} w={1200} s={30}>critical section: no interrupt can run</Note>
      <Illus at="board" />
    </>
  );
};

// ================================================================ S0402 What init is handed: the housekeeper's chatelaine
const ATTR_FALSE = L.init_attr.replace('peripherals = true', 'peripherals = false');
const CL = {x: 1490, y: 200};
const CHAINS = [{cue: 'core', tag: 'cx.core', sub: 'every Cortex-M', dx: -230}, {cue: 'device', tag: 'cx.device', sub: 'this chip', dx: 0}, {cue: 'local', tag: 'cx.local.x', sub: "'static", dx: 230}];
const Chain: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => {
  const n = 12;
  return <g>{Array.from({length: n}, (_, i) => {
    const t = (i + 0.5) / n;
    return <ellipse key={i} cx={lerp(x1, x2, t)} cy={lerp(y1, y2, t)} rx={i % 2 ? 4 : 9} ry={i % 2 ? 9 : 5} fill="none" stroke={H.brassL} strokeWidth={3} transform={`rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - 90} ${lerp(x1, x2, t)} ${lerp(y1, y2, t)})`} />;
  })}</g>;
};
export const S0402: React.FC = () => {
  const S = useS();
  const swing = (cue: string) => S.on(cue) ? Math.sin((S.f - S.at(cue)) / 5) * 12 * Math.exp(-(S.f - S.at(cue)) / 30) : 0;
  const off = S.ease('local', 40, 40);
  const devFade = 1 - S.lin('false', 14, 10);
  return (
    <>
      <CodePanel x={90} y={140} w={1060} s={22} code={L.init_attr} swap={[{at: 'false', line: 1, text: ATTR_FALSE}]} hl={[{at: 'false', a: 1, b: 1}]} o={S.lin('chat', 10)} />
      <CodePanel x={90} y={270} w={1060} s={21} code={L.init_body} plate={false} o={S.lin('chat', 10, 6)}
        hl={[{at: 'core', a: 3, b: 4}, {at: 'device', a: 5, b: 6}, {at: 'local', a: 1, b: 1}, {at: S.at('local') + 26, a: 7, b: 8}, {at: 'false', a: 0, b: 0}, {at: 'out', a: 12, b: 12}]} />
      <Console x={90} y={800} w={760} s={24} cmd={V.commands.init} lines={V.outputs.init.map(t => ({t, at: 'out', d: 10}))} o={S.lin('out', 10)} />
      <Svg>
        <g opacity={S.lin('chat', 12)} transform={`translate(0,${(1 - S.sp('chat')) * -80})`}>
          {/* the clasp */}
          <rect x={CL.x - 150} y={CL.y - 30} width={300} height={70} rx={30} fill={H.brass} stroke="#7a5c22" strokeWidth={3} />
          <ellipse cx={CL.x} cy={CL.y + 5} rx={40} ry={22} fill={H.brassL} stroke="#7a5c22" strokeWidth={2} />
          {/* the cs token, hung on the clasp since init began */}
          <line x1={CL.x + 130} y1={CL.y + 30} x2={CL.x + 150} y2={CL.y + 90} stroke={H.brassL} strokeWidth={2} />
          <circle cx={CL.x + 150} cy={CL.y + 112} r={24} fill={H.brass} stroke="#7a5c22" strokeWidth={2.5} />
          <text x={CL.x + 150} y={CL.y + 120} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={20} fill={H.enamelInk}>cs</text>
          {CHAINS.map((c, i) => {
            const on = S.lin(c.cue, 12);
            if (on <= 0) return null;
            const a = swing(c.cue);
            const leave = i === 2 ? off : 0;
            const ex = CL.x + c.dx + leave * 600, ey = CL.y + 400;
            const o = i === 1 ? devFade : 1;
            return (
              <g key={i} opacity={on * o}>
                <g transform={`rotate(${a} ${CL.x + c.dx * 0.3} ${CL.y + 30})`}>
                  {leave < 0.05 ? <Chain x1={CL.x + c.dx * 0.3} y1={CL.y + 34} x2={ex} y2={ey - 40} /> : null}
                  <g transform={`translate(${ex},${ey})`}>
                    <ellipse cx={0} cy={0} rx={110} ry={40} fill={H.brass} stroke="#7a5c22" strokeWidth={3} />
                    <text x={0} y={9} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={26} fill={H.enamelInk}>{c.tag}</text>
                    {i < 2 ? <g fill="none" stroke={H.ink} strokeWidth={3}>
                      <path d="M-50,54 l0,50 M-62,64 l24,0" /><circle cx={0} cy={80} r={18} /><path d="M40,54 l16,46 M56,54 l-16,46" />
                    </g> : <text x={0} y={80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={H.brassL}>{c.sub}</text>}
                  </g>
                </g>
              </g>
            );
          })}
        </g>
      </Svg>
      <Lab x={CL.x - 230} y={CL.y + 540} s={26} c={H.ink} serif wt={700} o={S.lin('core', 12, 6)} center w={0} style={{left: CL.x - 330, width: 200, textAlign: 'center'}}>every Cortex-M</Lab>
      <Lab x={CL.x} y={CL.y + 540} s={26} c={H.ink} serif wt={700} o={S.lin('device', 12, 6) * devFade} style={{left: CL.x - 100, width: 200, textAlign: 'center'}}>this chip</Lab>
      <Lab x={CL.x + 130} y={CL.y + 560} s={28} c={H.brassL} serif wt={700} o={S.lin('local', 12, 46)} style={{left: CL.x + 110, width: 300, textAlign: 'center'}}>can be handed on →</Lab>
      <Illus at="chat" />
    </>
  );
};
void SERIF; void M; void Sheet; void Note;
