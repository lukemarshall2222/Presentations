// "Switched on from outside".
import React from 'react';
import {C, FONT, H, Svg, Ring, useS, rgba, Chip, In, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Lab, Fx, Question, Val, Rs, useGapDim, useAfterGap} from '../motifs';
import {DeskFront, Fig, OfficeWindow, Tx, catchOn, mono, lerp, smooth, mix, PAPER, INK, SKIN, NEON} from '../world';
import {PoemCard, poemGeom, poemSize} from '../poem';
import {CONFIG, RUN_IF, USE_BOTH, E0063, IS_OK, TO_CMD, TO_OUT, IC1_CMD, IC0_CMD, IC_OUT, UNSET_CMD, PS_LINES} from '../code';
import {levels} from '@remotion/effects/levels';

const lines = (t: string) => t.split('\n');
const Wall: React.FC = () => <rect x={-60} y={-60} width={2040} height={900} fill="#171920" />;

// ------------------------------------------------------------------ S0501 One more setting
/** A seated detective in profile, facing right; hips at (0, 0). */
const Seated: React.FC<{color: string; hat: string}> = ({color, hat}) => (
  <g>
    <path d="M-4,-8 L96,-8 L98,112 L70,112 L66,34 L-4,34 Z" fill="#23262f" /><path d="M66,104 h40 q22,4 24,22 h-64 Z" fill="#14151a" />
    <path d="M-34,-6 C-42,-100 -36,-160 6,-168 C40,-166 46,-120 42,-60 L48,34 L-34,34 Z" fill={color} /><path d="M-34,-6 C-42,-100 -36,-160 6,-168 C-14,-120 -16,-40 -12,34 L-34,34 Z" fill="#000" opacity={0.2} />
    <path d="M12,-166 L34,-158 L38,-120 L24,-128 Z" fill="#e9e4d8" />
    <path d="M-2,-176 h26 v20 h-26 Z" fill={mix(SKIN, '#000000', 0.2)} /><path d="M-14,-206 C-16,-240 40,-244 42,-212 L50,-198 L42,-194 C42,-176 30,-168 14,-170 C-6,-172 -14,-186 -14,-206 Z" fill={SKIN} />
    <path d="M-16,-214 C-20,-256 -6,-266 12,-258 C34,-266 44,-250 42,-216 Z" fill={hat} /><path d="M-17,-226 L43,-226 L43,-214 L-17,-214 Z" fill="#14151a" /><path d="M-40,-212 C-16,-224 46,-224 70,-208 C50,-202 -20,-200 -40,-212 Z" fill={mix(hat, '#ffffff', 0.1)} />
    <path d="M6,-132 L34,-66 L92,-54" fill="none" stroke={mix(color, '#ffffff', 0.08)} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><circle cx={98} cy={-53} r={14} fill={SKIN} />
  </g>
);
export const S0501: React.FC = () => {
  const S = useS();
  const s = 23;
  // the chair: 0 = `search` faces the desk, 1 = the other does, 0.5 = side-on
  const a0 = smooth(S.lin('false', 22, -4)), a1 = smooth(S.lin('true', 26, -4)), a2 = smooth(S.lin('wont', 24));
  const th = (0.5 - 0.5 * a0 + a1 - 0.5 * a2) * Math.PI, co = Math.cos(th), si = Math.abs(Math.sin(th));
  const CX = 1250, SY = 596, FY = 790, prof = Math.abs(co) > 0.55;
  const val = S.on('wont', 10) ? '' : S.on('true') ? 'true' : S.on('false') ? 'false' : '';
  const nameP = (n: string, w: number, right: boolean, o: number) => { const k = right ? co : -co; return <g transform={`translate(${CX + (right ? 200 : 150) * k},${prof ? 296 : 222 + (right ? 0 : 60)})`} opacity={o}><rect x={-w / 2} y={-26} width={w} height={50} rx={8} fill="#15171c" stroke={C.blue} strokeWidth={3} /><Tx x={0} y={9} s={25} c={C.blue} m>{n}</Tx></g>; };
  return (<>
    <H at="know" color={C.violet}>One more setting</H>
    <RustCard x={60} y={214} s={s} at="field" title="src/main.rs" code={CONFIG} w={830} hl={[{line: 3, at: 'field', d: 10, color: C.gold, out: 'wont'}, {line: 3, at: 'wont', d: 6, color: C.red}]} />
    <RustCard x={60} y={490} s={s} at="run" title="src/main.rs, in run" code={RUN_IF} w={830} hl={[{line: 3, at: 'false', color: C.gold, out: 'true'}, {line: 1, at: 'true', color: C.gold, out: 'use'}]} />
    <RustCard x={60} y={766} s={s} at="use" code={USE_BOTH} w={830} />
    <Svg>
      <g opacity={S.ease('know', 16)}>
        <rect x={930} y={FY} width={960} height={10} fill="#565c6b" />
        {/* the desk, with what the setting says */}
        <rect x={1560} y={610} width={300} height={20} rx={4} fill="#7a5c40" /><rect x={1580} y={630} width={260} height={FY - 630} fill="#5b4430" /><rect x={1604} y={652} width={92} height={54} fill="#6b5138" stroke="#3f2f21" strokeWidth={3} /><rect x={1724} y={652} width={92} height={54} fill="#6b5138" stroke="#3f2f21" strokeWidth={3} />
        <g opacity={S.ease('field', 14, 20)}><rect x={1570} y={452} width={284} height={136} rx={8} fill={PAPER} stroke={S.on('wont', 10) ? C.red : '#b5a988'} strokeWidth={S.on('wont', 10) ? 6 : 3} strokeDasharray={S.on('wont', 10) ? '14 10' : undefined} /><path d="M1700,588 v24 h24 v-24" fill="#b5a988" /><Tx x={1712} y={494} s={26} c={INK} m>ignore_case</Tx><Tx x={1712} y={556} s={52} c={val ? '#8c5a1e' : '#b5312b'} m>{val || (S.on('wont', 10) ? '?' : '')}</Tx></g>
        {/* the swivel chair */}
        <path d={`M${CX - 90},${FY} L${CX},${FY - 46} L${CX + 90},${FY}`} fill="none" stroke="#8c93a3" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /><circle cx={CX - 90} cy={FY - 5} r={11} fill="#14151a" /><circle cx={CX + 90} cy={FY - 5} r={11} fill="#14151a" /><rect x={CX - 11} y={SY + 44} width={22} height={FY - SY - 84} fill="#8c93a3" />
        {prof ? <>
          <g transform={`translate(${CX - 52 * co},${SY}) scale(${-co * 1.12},1.12)`}><Seated color="#6d4b5a" hat="#4a313d" /></g>
          <g transform={`translate(${CX + 52 * co},${SY}) scale(${co * 1.12},1.12)`}><Seated color="#3f5c86" hat="#2b405f" /></g>
          <rect x={CX - 110 * Math.abs(co)} y={SY + 36} width={220 * Math.abs(co)} height={20} rx={10} fill="#343a47" /><rect x={CX - 9} y={SY - 130} width={18} height={170} rx={8} fill="#343a47" />
        </> : <>
          <Fig x={CX + 26} y={SY + 142} s={0.98} color="#6d4b5a" hatColor="#4a313d" back legs={false} />
          <Fig x={CX} y={SY + 150} s={1.02} color="#3f5c86" hatColor="#2b405f" legs={false} hl={[-40, -150]} hr={[40, -150]} />
          <path d={`M${CX - 62},${SY + 44} h124 l6,120 h-40 l-10,-92 h-36 l-10,92 h-40 Z`} fill="#23262f" /><rect x={CX - 92} y={SY + 40} width={184} height={22} rx={11} fill="#343a47" />
        </>}
        {nameP('search', 130, true, 1)}{nameP('search_case_insensitive', 388, false, 1)}
      </g>
    </Svg>
    {S.on('nothing') || S.on('wont', 20) ? <CompilerMessage text={E0063} x={950} y={808} s={20} w={910} at="wont" d={20} /> : null}
    {S.on('wont', 20) ? <Lab x={1696} y={862} s={20} o={S.ease('wont', 12, 40)}>output trimmed</Lab> : null}
    {void si}
  </>);
};

// ------------------------------------------------------------------ S0502 Is it set?
export const S0502: React.FC = () => {
  const S = useS();
  const s = 25, g = rustGeom(60, 226, s, 'src/main.rs, in Config::build');
  const ON = (k: string, e: string) => S.on(k) && !S.on(e) ? catchOn(S.f - S.at(k)) : 0;
  const lit = Math.max(ON('ok', 'err'), ON('dont', 'isok') * 1, ON('true', 'false'));
  const note = S.on('false') ? 'false' : S.on('true') ? 'true' : '';
  const row = (k: string, r: string, v: string, c: string, y: number, words: string) => S.on(k) ? <div key={k} style={{position: 'absolute', left: 60, top: y, height: 74, display: 'flex', alignItems: 'center', gap: 24, opacity: S.ease(k, 12)}}>
    <div style={{width: 200}}><Val t={r} s={36} color={C.teal} /></div>
    {S.on('isok') ? <div style={{display: 'flex', alignItems: 'center', gap: 24}}><span style={{fontFamily: mono, fontSize: 40, color: C.dim}}>⇒</span>{S.on(v) ? <Val t={v} s={36} color={c} /> : null}</div> : <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim}}>{words}</span>}</div> : null;
  return (<>
    <Svg><Wall /><OfficeWindow x={1030} y={212} w={790} h={440} lit={lit} behind ns={1.05} o={S.ease('build', 14)} /><DeskFront y={736} glow={lit * 0.55} />
      {S.on('isok') ? <g transform="translate(1250,788) rotate(-1.5)" opacity={S.ease('isok', 14)}><path d="M0,0 H340 L366,170 H-26 Z" fill="#000" opacity={0.35} transform="translate(8,12)" /><path d="M0,0 H340 L366,170 H-26 Z" fill={mix(PAPER, NEON, lit * 0.18)} /><Tx x={170} y={46} s={28} c="#6d6350" m>is_ok()</Tx><Tx x={170} y={130} s={78} c={note === 'true' ? '#2f7a4d' : '#a33b34'} m>{note}</Tx></g> : null}</Svg>
    <H at="build" color={C.violet}>Is it set?</H>
    <RustCard x={60} y={226} s={s} at="build" title="src/main.rs, in Config::build" code={IS_OK} w={880} hl={[{line: 0, at: 'var', from: 18, to: 41, color: C.teal, out: 'isok'}, {line: 0, at: 'isok', from: 42, to: 49, color: C.gold}]} />
    {row('ok', 'Ok("…")', 'true', C.green, 400, "it's set, and this is the value")}
    {row('err', 'Err(…)', 'false', C.red, 496, "it isn't set")}
    {S.on('dont') && !S.on('isok') ? <Lab x={1030} y={790} w={790} center s={32} c={C.text} o={S.ease('dont', 12, 10)}>we can tell it's lit, not what it says</Lab> : null}
    {S.on('isok') ? <Lab x={60} y={610} s={30} c={C.dim} o={S.ease('isok', 12)}>set or not: that's all <Rs t="is_ok" /> says</Lab> : null}
    {void g}
  </>);
};

// ------------------------------------------------------------------ S0503 Try it
export const S0503: React.FC = () => {
  const S = useS();
  const PX = 1010, PY = 506, s = 27, g = poemGeom(0, 0, s), sz = poemSize(s);
  const lit = S.on('set') ? catchOn(S.f - S.at('set')) : 0;
  const lift = smooth(S.lin('set', 30, 8)), white = lerp(1, 0.16, lift);
  const two = S.ease('two', 16, -6), cut = (i: number) => i === 7 || i === 8 ? 0.855 : 0.955;
  const bright = (i: number) => (
    <div key={i} style={{position: 'absolute', left: PX + 10, top: PY + g.lineTop(i), width: sz.w - 20, height: g.lh, overflow: 'hidden', opacity: two}}>
      <div style={{position: 'absolute', left: -PX - 10, top: -PY - g.lineTop(i)}}><PoemCard x={PX} y={PY} s={s} at={0} hl={[{line: 1, at: 'two', from: 16, to: 18}, {line: 5, at: 'two', from: 11, to: 13}]} /></div>
    </div>);
  return (<>
    <Svg><Wall /><OfficeWindow x={1040} y={196} w={640} h={214} lit={lit} ns={0.66} o={S.ease('without', 12)} /><DeskFront y={470} glow={lit * 0.6} /></Svg>
    <H at="without" color={C.violet}>Try it</H>
    {/* the poem in the dark; levels lifts what the darkness hides */}
    <Fx x={PX} y={PY} w={sz.w} h={sz.h} effects={lift > 0 ? [levels({whitePoint: white, blackPoint: 0.02 * lift})] : []}>
      <PoemCard x={0} y={0} s={s} at={-60} hl={[{line: 7, at: 'set', from: 0, to: 2}, {line: 8, at: 'set', from: 0, to: 2}]} />
      <div style={{position: 'absolute', left: 0, top: 0, width: sz.w, height: g.lineTop(0), background: 'rgba(0,0,0,.955)', borderRadius: '10px 34px 0 0'}} />
      {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, top: g.lineTop(i) - 0.5, width: sz.w, height: g.lh + 1, background: `rgba(0,0,0,${cut(i)})`}} />)}
      <div style={{position: 'absolute', left: 0, top: g.lineTop(9), width: sz.w, height: 24, background: 'rgba(0,0,0,.955)', borderRadius: '0 0 10px 10px'}} />
    </Fx>
    {S.on('two', -6) ? [bright(1), bright(5)] : null}
    <TerminalCard x={60} y={236} s={25} w={830} at="without" cmd={TO_CMD} rows={3} lines={lines(TO_OUT).map((t, i) => ({t, at: 'two', d: i * 8}))} />
    {S.on('set') ? <TerminalCard x={60} y={506} s={25} w={830} at="set" d={-14} cmd={IC1_CMD} rows={5} lines={lines(IC_OUT).map((t, i) => ({t, at: 'four', d: i * 7, c: i > 1 ? C.gold : undefined}))} /> : null}
    <Lab x={60} y={806} s={22} o={S.ease('two', 12)}>Cargo's own lines not shown</Lab>
    {S.on('small') && !S.on('set') ? <Lab x={60} y={516} s={32} c={C.gold} o={S.ease('small', 12)}>the query is <span style={{fontFamily: mono}}>to</span>, in small letters</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Set to zero
export const S0504: React.FC = () => {
  const S = useS();
  const after = useAfterGap(), dim = useGapDim(0.08);
  const ask = Math.max(0, 1 - after * 3), show = Math.max(0, after - 0.33) / 0.67;
  const lit = after > 0 ? (S.on('unset', 6) ? 1 - S.lin('unset', 4, 6) : catchOn(S.f - S.at('four', -6))) : 0;
  const t = S.on('empty') ? '' : S.on('four', 20) ? '0' : 'IGNORE_CASE';
  const rows: [string, string, string, string, boolean][] = [['not', IC0_CMD.split(' ')[0], 'set', C.green, true], ['empty', 'IGNORE_CASE=', 'set, to nothing', C.green, true], ['unset', UNSET_CMD, 'not set', C.red, false]];
  return (<>
    {after > 0 ? <Svg style={{opacity: show}}><Wall /><OfficeWindow x={1030} y={222} w={790} h={440} lit={lit} t={t} ns={1.08} /><DeskFront y={744} glow={lit * 0.6} /></Svg> : null}
    <div style={{opacity: dim}}><H at="cmd" color={C.violet}>Set to zero</H></div>
    {ask > 0 ? <div style={{opacity: ask}}>
      <TerminalCard x={390} y={330} s={36} w={1140} at="cmd" cmd={IC0_CMD} rows={1} lines={[]} style={{boxShadow: 'none'}}><div style={{position: 'absolute', left: 32 + 13 * 21.6 - 4 + 2 * 21.6 - 21.6, top: 70, width: 30, height: 50, borderRadius: 8, border: `4px solid ${C.gold}`, opacity: S.ease('zero', 12), boxSizing: 'border-box'}} /></TerminalCard>
      <Question at="q" y={640} w={1000} x={390}>How many lines come back?</Question>
      <Ring x={1560} y={690} />
    </div> : null}
    {show > 0 ? <>
      <TerminalCard x={60} y={226} s={29} w={880} at="four" d={-10} cmd="" rows={5} lines={[{t: '$ ' + IC0_CMD, at: 'four', d: -8, c: C.green}, ...lines(IC_OUT).map((l, i) => ({t: l, at: 'four', d: 4 + i * 8}))]} />
      {rows.map(([k, l, w, c, on], i) => S.on(k) ? <div key={k} style={{position: 'absolute', left: 60, top: 782 + i * 72, display: 'flex', alignItems: 'center', gap: 24, opacity: S.ease(k, 12), transform: `translateX(${(1 - S.ease(k, 12)) * -30}px)`}}>
        <span style={{width: 24, height: 24, borderRadius: 12, background: on ? NEON : '#3b3a48', boxShadow: on ? `0 0 18px ${NEON}` : undefined}} /><span style={{width: 400, fontFamily: mono, fontSize: 36, fontWeight: 700, color: C.text}}>{l}</span><span style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: c, textShadow: '0 2px 6px rgba(0,0,0,.6)'}}>{w}</span></div> : null)}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 Keeping it, and who wins
export const S0505: React.FC = () => {
  const S = useS();
  const dawn = S.lin('stays', 92, 6) * (1 - smooth(S.lin('some', 34)));
  const lit = S.on('var') ? catchOn(S.f - S.at('var')) : S.on('remove', 10) ? 0 : S.on('ps', 34) ? catchOn(S.f - S.at('ps', 34)) : 0;
  const out = S.lin('some', 12), sg = S.ease('arg', 26, -8), nt = smooth(S.lin('arg', 18, 12));
  const look = S.on('dis') ? Math.sin((S.f - S.at('dis')) / 13) * Math.min(1, (S.f - S.at('dis')) / 10) * (1 - S.lin('try', 30, 20)) : 0, q = S.on('dis', 10) ? S.sp('dis', 10) : 0;
  const PSL = lines(PS_LINES);
  return (<>
    <Svg><Wall /><rect x={-60} y={-60} width={2040} height={900} fill="#c9a98a" opacity={0.16 * dawn} /><OfficeWindow x={1000} y={212} w={820} h={450} lit={lit} dawn={dawn} ns={1.1} o={S.ease('ps', 14)} />
      {S.on('some') ? <>
        <Fig x={lerp(-160, 250, sg)} y={966} s={1.22} color="#3f4d70" hat="cap" hatColor="#26304a" walk={sg < 0.98 ? S.f * 0.34 : undefined} hr={[96, -232]} />
        <Fig x={760} y={966} s={1.22} color="#7a6242" hat="fedora" lean={look * 5} o={S.ease('some', 16)} hl={[-50, -220]} hr={[50, -220]} />
      </> : null}
      <DeskFront y={748} glow={lit * 0.6 * (1 - dawn * 0.7)} warm={dawn * 0.8} />
      {nt > 0 ? <g transform={`translate(${lerp(260, 330, nt)},${lerp(690, 800, nt)}) rotate(${lerp(-14, -3, nt)})`} opacity={Math.min(1, nt * 2)}><path d="M0,0 H340 L362,160 H-22 Z" fill="#000" opacity={0.35} transform="translate(8,12)" /><path d="M0,0 H340 L362,160 H-22 Z" fill={PAPER} /><Tx x={170} y={46} s={25} c="#6d6350">the argument</Tx><Tx x={170} y={116} s={50} c="#2f5c8f" m>match case</Tx></g> : null}
      {S.on('var') ? <Tx x={1410} y={812} s={34} c={'#ff9ad6'} o={S.ease('var', 12)}>the variable: ignore case</Tx> : null}
      {q > 0 ? <text x={760} y={410} fontFamily={FONT} fontSize={150 * q} fontWeight={800} fill={C.gold} textAnchor="middle">?</text> : null}
    </Svg>
    <H at="ps" color={C.violet}>{S.on('some') ? 'Who wins?' : 'Keeping it'}</H>
    {out < 1 ? <div style={{opacity: 1 - out}}><TerminalCard x={60} y={250} s={25} w={860} title="PowerShell" at="ps" cmd="" rows={2} lines={[{t: PSL[0], at: 'ps', d: 12}, {t: PSL[1], at: 'remove', d: -4}]} /></div> : null}
    {S.on('stays') && out < 1 ? <Lab x={100} y={830} s={38} c={C.text} o={S.ease('stays', 12) * (1 - out)}>set for the rest of the session</Lab> : null}
    {S.on('try') ? <In at="try" x={1500} y={880} from="pop"><Chip color={C.gold} size={28}>worth trying</Chip></In> : null}
  </>);
};
void rgba; void interpolate; void CL;
