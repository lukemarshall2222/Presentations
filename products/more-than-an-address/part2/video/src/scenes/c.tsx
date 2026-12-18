// "Dropping early".
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, H, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, termGeom} from '../rustkit';
import {Fx, Illus, Lab} from '../motifs';
import {Zones, Slot, port} from '../memory';
import {GUARD_ILLUS, METHOD_CALL, E0040, FN_CALL, STD_DROP, FN_OUT, AFTER_MAIN, E0382_AFTER_HEAD, E0382_AFTER_LABEL} from '../code';
import {WashRoom, KeyFlat, Walker, Table, SnowPlan, HutTop, Plot, TentTop, WalkerTop, Porch, Tx, lerp, smooth, cl, keys, mono, PARKA, INK} from '../world';

// ------------------------------------------------------------------ S0301 Sometimes you can't wait
export const S0301: React.FC = () => {
  const S = useS();
  const X = 1170, Y = 300, s = 30, g = rustGeom(X, Y, s);
  const BX = 1720;
  const bar = S.ease('want', 26);
  const hatch = S.ease('brace', 18);
  const cut = S.ease('want', 30, 8);
  const wait = S.sp('other');
  const knock = S.on('other', 20) ? Math.max(0, Math.sin((S.f - S.at('other', 20)) / 3)) * (S.f < S.at('other', 60) ? 1 : 0) : 0;
  const ty0 = g.lineTop(1) + 4, ty1 = g.lineTop(6) + g.lh - 4, tmid = g.lineY(2) + 10;
  return (<>
    <H at="usual">Sometimes you can't wait</H>
    <Svg>
      <rect x={60} y={230} width={1040} height={760} rx={26} fill="#3c2a1d" />
      {Array.from({length: 11}, (_, i) => <rect key={i} x={60} y={230 + i * 66} width={1040} height={60} fill={i % 2 ? '#4a3424' : '#55402c'} />)}
      <rect x={60} y={900} width={1040} height={90} fill="#3a281b" />
      <clipPath id="s0301c"><rect x={60} y={230} width={1040} height={760} rx={26} /></clipPath>
      <g clipPath="url(#s0301c)">
        <WashRoom x={520} y={340} s={0.85} cut={cut} boltGlow={S.ease('lock', 12) * (1 - S.lin('other', 10))} />
      </g>
      {/* whoever shut it, at the table with the key */}
      <Walker x={210} y={880} s={0.95} color={PARKA[2]} hat="cap" pack={false} hl={[-20, -170]} hr={[60, -175]} />
      <Table x={80} y={760} w={300} />
      <KeyFlat x={210} y={752} s={1.2} glow={S.ease('want', 14, 20)} />
      {/* someone waiting, towel over the arm */}
      {wait > 0 ? <g transform={`translate(${(1 - wait) * -200},0)`} opacity={Math.min(1, wait * 2)}>
        <Walker x={470} y={900} s={0.95} color={PARKA[0]} hat="beanie" pack={false} hl={[-60, -170]} hr={[86 + 8 * knock, -230 - 14 * knock]}>
          <path d="M-70,-178 L-38,-178 L-34,-90 L-74,-96 Z" fill="#f2efe6" /><path d="M-70,-178 L-38,-178 L-38,-168 L-70,-168 Z" fill="#c94a3a" />
        </Walker>
      </g> : null}
    </Svg>
    <Lab x={826} y={488} s={24} c={C.text} o={S.ease('want', 14, 30)}>nobody inside</Lab>
    <Lab x={90} y={440} s={26} c={C.gold} o={S.ease('want', 14, 30)}>finished, key on the table</Lab>
    <RustCard code={GUARD_ILLUS} x={X} y={Y} s={s} at="lock" d={10} hl={[{line: 1, at: 'lock', d: 20, out: 'other', color: C.gold, from: 4, to: 18}, {line: 5, at: 'other', color: C.red, from: 4, to: 24}]} />
    <Illus x={X} y={Y + 7 * s * 1.5 + 44 + 16} o={S.ease('lock', 12, 30)} />
    <Svg>
      {bar > 0 ? <g>
        <rect x={BX} y={ty0} width={22} height={(ty1 - ty0) * bar} rx={11} fill={C.gold} opacity={0.85} />
        {hatch > 0 ? <g opacity={hatch}>
          <clipPath id="s0301h"><rect x={BX} y={tmid} width={22} height={ty1 - tmid} rx={4} /></clipPath>
          <rect x={BX} y={tmid} width={22} height={ty1 - tmid} fill="#3a2c12" />
          <g clipPath="url(#s0301h)">{Array.from({length: 30}, (_, i) => <line key={i} x1={BX - 10} y1={tmid + i * 14} x2={BX + 40} y2={tmid + i * 14 - 30} stroke={C.gold} strokeWidth={4} />)}</g>
          <line x1={X + 510} x2={BX + 40} y1={tmid} y2={tmid} stroke={C.gold} strokeWidth={3} strokeDasharray="8 8" />
        </g> : null}
      </g> : null}
    </Svg>
    <Lab x={BX - 30} y={ty0 - 44} s={24} c={C.gold} o={bar}>lock held</Lab>
    <Lab x={X} y={Y + 7 * s * 1.5 + 44 + 70} w={640} s={26} c={C.gold} o={hatch}>last needed a third of the way down; held to the brace</Lab>
  </>);
};

// ------------------------------------------------------------------ S0302 Not like that
export const S0302: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 34;
  const cons = {x: 1180, y: 470, w: 280, h: 90}, des = {x: 1540, y: 470, w: 280, h: 90};
  const wp = S.ease('words', 16);
  return (<>
    <H at="try">Not like that</H>
    <RustCard code={METHOD_CALL} x={X} y={Y} s={s} at="try" type="call" typeDur={16} hl={[{line: 0, at: 'refuses', d: 10, color: C.red, from: 6, to: 10}]} />
    <CompilerMessage text={E0040} x={X} y={Y + 140} s={24} at="refuses" faded={[6, 7, 8, 9, 10]} />
    <Illus x={X} y={Y + 140 + 11 * 36 + 44 + 14} t="output trimmed" o={S.ease('refuses', 12, 30)} />
    <Svg>
      <Tx x={cons.x + cons.w / 2} y={cons.y - 40} s={40} c={C.teal} o={wp}>constructor</Tx>
      <Tx x={des.x + des.w / 2} y={des.y - 40} s={40} c={C.red} o={wp}>destructor</Tx>
      <Tx x={cons.x + cons.w / 2} y={cons.y + cons.h + 56} s={26} c={C.dim} w={600} o={S.ease('makes', 12)}>makes a value</Tx>
      <Tx x={des.x + des.w / 2} y={des.y + des.h + 56} s={26} c={C.dim} w={600} o={S.ease('cleans', 12)}>cleans one up</Tx>
      <Slot {...cons} s={32} p={wp} val={'"some data"'} empty={1 - S.ease('makes', 16)} lit={S.ease('makes', 8) * (1 - S.lin('makes', 10, 30))} litColor={C.teal} />
      <Slot {...des} s={32} p={wp} val={'"some data"'} empty={S.ease('cleans', 16)} lit={S.ease('cleans', 8) * (1 - S.lin('cleans', 10, 30))} litColor={C.red} />
    </Svg>
  </>);
};

// ------------------------------------------------------------------ S0303 Why not?
export const S0303: React.FC = () => {
  const S = useS();
  const f = S.f;
  const PX = 80, PY = 220, PW = 1180, PH = 760;
  const cx = 560, cy = 380; // the plot, in plan coordinates
  const tw = S.at('twice'), ru = S.at('rust'), fr = S.at('freeing');
  const off = S.lin(tw, 40, 6);
  const pitch = S.lin(tw, 30, 52);
  // the first crew carries the hut off; the tent's owner arrives with it
  const owner = keys(f, [[tw + 40, -1], [tw + 62, 0]]);
  // the second crew comes for the same rectangle
  const crew = keys(f, [[ru, 0], [ru + 40, 1]]);
  const work = S.lin(fr, 60);
  const jig = work > 0 && work < 1 ? Math.sin(f * 1.7) * 4 : 0;
  return (<>
    <H at="why">Why not?</H>
    <Svg>
      <clipPath id="s0303"><rect x={PX} y={PY} width={PW} height={PH} rx={24} /></clipPath>
      <g clipPath="url(#s0303)">
        <g transform={`translate(${PX},${PY})`}>
          <SnowPlan w={PW} h={PH} />
          <Plot x={cx} y={cy} o={cl(off * 2)} />
          <HutTop x={cx} y={cy} off={off} />
          {owner > -1 ? <WalkerTop x={cx + 260 + owner * 0} y={cy + 230 + (1 - (owner + 1)) * 200} rot={-90} color={PARKA[4]} step={f / 3} /> : null}
          {crew > 0 ? [0, 1].map(i => <WalkerTop key={i} x={lerp(PW + 80, cx + 280, crew) + i * 30 + jig * (i ? -1 : 1)} y={cy - 90 + i * 170} rot={180} color={PARKA[3]} tool step={crew < 1 ? f / 3 : 0} />) : null}
        </g>
      </g>
      <rect x={PX} y={PY} width={PW} height={PH} rx={24} fill="none" stroke={C.line} strokeWidth={4} />
    </Svg>
    {pitch > 0 ? <Fx x={PX + cx - 260} y={PY + cy - 180} w={520} h={360} effects={[roughenEdges({amount: cl(work * 1.3), border: lerp(2, 70, work), scale: 0.09, seed: 41})]}>
      <svg width={520} height={360} viewBox="-260 -180 520 360" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${jig},0)`}><TentTop x={0} y={0} up={pitch} /></g>
      </svg>
    </Fx> : null}
    {/* the two drops, listed */}
    <div style={{position: 'absolute', left: 1320, top: 300, width: 520}}>
      {[['1', 'yours: c.drop()', 'twice', C.blue], ['2', "Rust's, at the closing brace", 'rust', C.gold]].map(([n, t, at, c]) => (
        <div key={n} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26, opacity: S.ease(at, 14), transform: `translateX(${(1 - S.ease(at, 14)) * 30}px)`}}>
          <div style={{width: 54, height: 54, borderRadius: 27, background: c, color: '#111', fontFamily: mono, fontWeight: 700, fontSize: 30, textAlign: 'center', lineHeight: '54px', flex: 'none'}}>{n}</div>
          <div style={{fontFamily: mono, fontSize: 28, color: C.text}}>drop {t}</div>
        </div>
      ))}
      <div style={{marginTop: 40, fontFamily: mono, fontSize: 30, color: C.text, opacity: S.ease('freeing', 14)}}>the second frees memory that now belongs to something else</div>
      <div style={{marginTop: 40, display: 'inline-block', padding: '10px 24px', border: `3px solid ${C.red}`, borderRadius: 12, fontFamily: mono, fontWeight: 700, fontSize: 44, color: C.red, opacity: S.ease('double', 14), transform: `scale(${0.8 + 0.2 * S.sp('double')})`}}>double free</div>
    </div>
    <Illus x={PX + 20} y={PY + PH + 14} o={S.ease('why', 12, 20)} />
    <Lab x={PX + cx - 120} y={PY + cy + 190} s={24} c={INK} o={S.ease(tw, 12, 90) * (1 - S.lin('rust', 10))}>something new moved in</Lab>
  </>);
};

// ------------------------------------------------------------------ S0304 The function that does nothing
export const S0304: React.FC = () => {
  const S = useS();
  const f = S.f;
  const PX = 260, PY = 760;
  const tk = S.at('takes'), en = S.at('ends');
  const doorL = keys(f, [[tk - 10, 0], [tk + 6, 1], [en - 4, 1], [en + 10, 0]]);
  const wx = keys(f, [[tk - 30, 40], [tk + 30, PX + 300], [1e5, PX + 300]]);
  const walking = f > tk - 30 && f < tk + 30;
  const gone = S.ease('cleaned', 26);
  const g2 = rustGeom(1060, 390, 32);
  const ring = S.ease('nothing', 18);
  const OUT = FN_OUT.split('\n');
  return (<>
    <H at="want">The function that does nothing</H>
    <Svg>
      <Porch x={PX} y={PY} doorL={doorL} doorR={0} label={<Tx x={PX + 310} y={PY - 330} s={44} m c={C.blue}>drop</Tx>} />
      {S.on('want', 10) && gone < 1 ? <g opacity={1 - gone}>
        <Walker x={wx} y={PY} s={0.62} color={PARKA[1]} walk={walking ? f / 4 : undefined} back={false}>
          <rect x={-46} y={-250} width={92} height={60} rx={10} fill="#15171c" stroke={C.gold} strokeWidth={5} />
          <text x={0} y={-207} textAnchor="middle" fontFamily={mono} fontSize={40} fontWeight={700} fill={C.gold}>c</text>
        </Walker>
      </g> : null}
      {gone > 0 ? <circle cx={PX + 300} cy={PY - 130} r={40 + 120 * gone} fill="none" stroke={C.gold} strokeWidth={4} opacity={1 - gone} /> : null}
    </Svg>
    <Lab x={PX + 470} y={PY + 70} s={24} c={C.dim} o={S.ease('ends', 12, 24)}>this door never opens</Lab>
    <RustCard code={FN_CALL} x={1060} y={250} s={32} at="call" type="call" typeDur={14} />
    <RustCard code={STD_DROP} x={1060} y={390} s={32} at="nothing" d={-10} />
    <Svg>
      {ring > 0 ? <ellipse cx={g2.colX(23)} cy={g2.lineY(0)} rx={32} ry={30} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray={400} strokeDashoffset={400 * (1 - ring)} /> : null}
    </Svg>
    <Lab x={1060} y={500} s={22} c={C.dim} o={S.ease('nothing', 12, 4)}>from the standard library</Lab>
    <Lab x={1625} y={410} s={26} c={C.gold} o={ring}>nothing in it</Lab>
    <TerminalCard x={1060} y={600} s={24} at="call" d={20} cmdAt="call" lines={[{t: OUT[0], at: 'call', d: 50}, {t: OUT[1], at: 'cleaned', d: 6, c: C.gold}, {t: OUT[2], at: 'cleaned', d: 30}]} />
  </>);
};

// ------------------------------------------------------------------ S0305 Exactly once
export const S0305: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 28, g = rustGeom(X, Y, s);
  const Z = {x: 1040, y: 250, w: 780, h: 420};
  const cs = {x: 1200, y: 360, w: 520, h: 96};
  const reach = S.ease('use', 24, 6);
  const from: [number, number] = [g.colX(27) + 10, g.lineY(6)];
  const to = port(cs, 'l');
  const sweepY = keys(S.f, [[S.at('again', 14), Z.y + 60], [S.at('again', 60), Z.y + Z.h - 30]]);
  const sw = S.on('again', 14) && !S.on('again', 70);
  const label = E0382_AFTER_LABEL.replace(/^\s*\|\s*\^+\s*/, '');
  return (<>
    <H at="gone">Exactly once</H>
    <RustCard code={AFTER_MAIN} x={X} y={Y} s={s} at="gone" hl={[{line: 5, at: 'gone', out: 'use', color: C.blue, from: 4, to: 12}, {line: 6, at: 'use', color: C.red, from: 19, to: 25}, {line: 7, at: 'again', color: C.gold, from: 0, to: 1}]} />
    <CompilerMessage text={E0382_AFTER_HEAD} x={X} y={Y + 8 * s * 1.5 + 44 + 30} s={26} at="moved" />
    <Illus x={X} y={Y + 8 * s * 1.5 + 44 + 30 + 88} t="output trimmed" o={S.ease('moved', 12, 10)} />
    <Svg>
      <Zones stack={Z} o={S.ease('gone', 14)} />
      <Slot {...cs} name="c" s={34} p={S.sp('gone', 6)} ghost={1} />
      {reach > 0 ? <g>
        <path d={`M${from[0]},${from[1]} C${from[0] + 380},${from[1]} ${lerp(from[0], to[0], reach) - 160},${lerp(from[1], to[1], reach)} ${lerp(from[0], to[0], reach)},${lerp(from[1], to[1], reach)}`} stroke={C.red} strokeWidth={4} fill="none" />
        <circle cx={from[0]} cy={from[1]} r={6} fill={C.red} />
      </g> : null}
      {sw ? <g>
        <line x1={Z.x + 30} x2={Z.x + Z.w - 30} y1={sweepY} y2={sweepY} stroke={C.gold} strokeWidth={4} opacity={0.85} />
        <polygon points={`${Z.x + 14},${sweepY - 12} ${Z.x + 30},${sweepY} ${Z.x + 14},${sweepY + 12}`} fill={C.gold} />
      </g> : null}
    </Svg>
    <Lab x={cs.x + 20} y={cs.y + 28} w={cs.w - 40} center s={26} c={C.red} o={S.ease('use', 14, 26)}>{label}</Lab>
    <Lab x={Z.x + 30} y={Z.y + Z.h - 70} s={26} c={C.gold} o={S.ease('again', 14, 40)}>empty: nothing to drop at the brace</Lab>
    <div style={{position: 'absolute', left: Z.x, top: Z.y + Z.h + 60, fontFamily: mono, fontWeight: 700, fontSize: 56, color: C.gold, opacity: S.ease('once', 16), transform: `scale(${0.85 + 0.15 * S.sp('once')})`, transformOrigin: '0 50%'}}>exactly once</div>
    <Lab x={Z.x} y={Z.y + Z.h + 150} w={780} s={28} c={C.text} wt={600} o={S.ease('same', 14)}>never twice, never forgotten: ownership again</Lab>
  </>);
};
