// Chapter 3: terms, quantifiers and theories.
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {tile} from '@remotion/effects/tile';
import {C, FONT, MONO, In, H, Svg, Ring, useS, rnd} from '../kit';
import {CARDS} from '../cards';
import {Fx, Illus, Code, W, CodeAt, Tok, colOf, Lb, Def, M, Output, ChipAt, Glyph, SigRow, SIGC, PAPER, INK, rgba, lerp, clamp01, mix, codeTop} from './_shared';
import {TASKS, taskOf} from '../model';

// ================================================================ S0301 Jigsaw pieces with typed tabs
const PC = {w: 150, h: 150};
/** A jigsaw piece: square sockets (s) or tabs (t) on the left and right, optionally a round tab. */
const Piece: React.FC<{x: number; y: number; l?: 's' | 't'; r?: 's' | 't' | 'o'; b?: 't'; label: string; c: string; o?: number; lr?: string; ll?: string; bl?: string; fs?: number}> = ({x, y, l, r, b, label, c, o = 1, lr, ll, bl, fs = 60}) => {
  const {w, h} = PC, t = 44, m = h / 2;
  let d = `M0,0 L${w},0 `;
  d += r === 's' ? `L${w},${m - 34} L${w - t},${m - 34} L${w - t},${m + 34} L${w},${m + 34} L${w},${h} ` : r === 't' ? `L${w},${m - 34} L${w + t},${m - 34} L${w + t},${m + 34} L${w},${m + 34} L${w},${h} `
    : `L${w},${h} `;
  d += b ? `L${w / 2 + 40},${h} L${w / 2 + 40},${h + 44} L${w / 2 - 40},${h + 44} L${w / 2 - 40},${h} L0,${h} ` : `L0,${h} `;
  d += l === 's' ? `L0,${m + 34} L${t},${m + 34} L${t},${m - 34} L0,${m - 34} Z` : l === 't' ? `L0,${m + 34} L${-t},${m + 34} L${-t},${m - 34} L0,${m - 34} Z` : 'Z';
  return (
    <g transform={`translate(${x},${y})`} opacity={o}>
      <path d={d} fill={c} stroke="rgba(0,0,0,0.45)" strokeWidth={4} strokeLinejoin="round" />
      {r === 'o' ? null : null}
      <text x={w / 2} y={h / 2 + fs * 0.36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={fs} fill="#10162c">{label}</text>
      {bl ? <text x={w / 2} y={h + 32} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#10162c">{bl}</text> : null}
      {ll ? <text x={22} y={m + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.text} transform={`rotate(-90 22 ${m})`}>{ll}</text> : null}
      {lr ? <text x={w - 22} y={m + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.text} transform={`rotate(90 ${w - 22} ${m})`}>{lr}</text> : null}
    </g>
  );
};
const c31 = CARDS.S0301[0];
const Exports: React.FC<{hl: string[]}> = ({hl}) => (
  <div style={{boxSizing: 'border-box', width: 400, padding: '16px 24px', background: rgba(C.panel, 0.92), border: `2px solid ${rgba(C.teal, 0.5)}`, borderRadius: 14, color: C.text, fontFamily: MONO, fontSize: 28}}>
    <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginBottom: 8}}>what <M>int.Int</M> exports</div>
    {['infix +', 'infix *', 'infix >=', '…'].map(n => <div key={n} style={{padding: '3px 12px', margin: '2px -12px', borderRadius: 8, background: hl.includes(n) ? rgba(C.gold, 0.2) : undefined, boxShadow: hl.includes(n) ? `inset 0 0 0 2px ${C.gold}` : undefined, color: hl.includes(n) ? C.gold : C.text}}>{n}</div>)}
  </div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const click = S.ease('typed', 26, 14), eq4 = S.ease('use', 18), lift = S.ease('use', 24, 22);
  const push = S.on('wrong') ? Math.min(1, S.lin('wrong', 14, 4)) : 0;
  const bump = S.on('wrong', 18) ? 10 * Math.exp(-(S.f - S.at('wrong', 18)) / 6) * Math.sin((S.f - S.at('wrong', 18)) * 1.1) : 0;
  const Y = 790 - lift * 30;
  const px = 430;
  return (
    <>
      <H color={SIGC[2]}>Terms that can't be ill-typed</H>
      <SigRow i={2} />
      <CodeAt x={100} y={225} s={25} code={c31} at="q" dur={110} hls={[{k: 'read', lines: [3], until: 'look'}, {k: 'look', lines: [4, 5], until: 'infer'}, {k: 'infer', lines: [6, 7], until: 'fs'}, {k: 'use', lines: [9]}]} />
      <In at="read" x={1290} y={236} from="right"><Exports hl={S.on('look') ? ['infix +'] : []} /></In>
      {/* backing board */}
      <Svg>
        <g opacity={lift}><rect x={110} y={742} width={930} height={236} rx={14} fill="#23406a" stroke="#5b9dff" strokeWidth={3} /><text x={1016} y={960} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={34} fill="#9cc3ff">int.Int</text></g>
        {S.on('typed') ? <g opacity={S.lin('typed', 10)}>
          <Piece x={px - 170} y={Y} l="s" r="s" b="t" label="+" c={C.teal} ll={click < 0.4 ? 'int' : undefined} lr={click < 0.4 ? 'int' : undefined} bl="int" />
          <Piece x={lerp(px - 400, px - 320, click)} y={Y} r="t" label="2" c="#8fb8ff" o={S.lin('typed', 10, 4)} />
          <Piece x={lerp(px + 90, px - 20, click)} y={Y} l="t" label="2" c="#8fb8ff" o={S.lin('typed', 10, 4)} />
        </g> : null}
        {eq4 > 0 ? <g opacity={eq4}><Piece x={lerp(px + 260, px + 130, eq4)} y={Y} r="s" label="=" c={C.gold} /><Piece x={lerp(px + 460, px + 280, eq4)} y={Y} l="t" label="4" c="#8fb8ff" /></g> : null}
        {/* the piece that doesn't fit */}
        {S.on('wrong') ? <g opacity={S.lin('wrong', 8)}>
          <Piece x={1230} y={760} l="s" r="s" b="t" label="+" c={C.teal} ll="int" bl="int" />
          <g transform={`translate(${lerp(260, 64, push) + bump},0)`}>
            <circle cx={1372} cy={835} r={40} fill="#d98aa8" stroke="rgba(0,0,0,0.45)" strokeWidth={4} />
            <rect x={1390} y={760} width={170} height={150} rx={4} fill="#d98aa8" stroke="rgba(0,0,0,0.45)" strokeWidth={4} /><rect x={1386} y={806} width={14} height={58} fill="#d98aa8" />
            <text x={1474} y={847} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#10162c">bool</text>
          </g>
        </g> : null}
      </Svg>
      {S.on('wrong', 20) ? <div style={{position: 'absolute', left: 1390, top: 706, transform: `scale(${S.sp('wrong', 20)})`}}><Glyph status="invalid" size={40} /></div> : null}
      <Lb at="wrong" d={22} x={1190} y={968} s={30} c={W.invalid} wt={700}>refused when built, not when proved</Lb>
      <In at="fs" out="use" x={470} y={520} from="pop"><Code size={27} lang="ocaml" code="Term.fs_app plus_symbol [two;two] Ty.ty_int" style={{border: `2.5px solid ${C.gold}`, background: '#1a2345', boxShadow: '0 16px 36px rgba(0,0,0,0.6)'}} /></In>
      <Lb at="typed" d={6} out="use" x={110} y={682} s={27} c={C.dim} wt={500}>each tab and socket carries its type</Lb>
      <Lb at="use" d={26} x={110} y={682} s={28} c="#9cc3ff" wt={700}>the task uses int.Int first, then states the goal</Lb>
      <Illus x={1600} y={676} at="typed" />
    </>
  );
};

// ================================================================ S0302 A drawstring pouch closing over x
const c32 = CARDS.S0302[0];
export const S0302: React.FC = () => {
  const S = useS();
  const cl = S.ease('close', 32);
  const fs = 58, cw = fs * 0.6, fx = 1320, fy = 420;
  const tx = 1494, ty = lerp(680, 600, cl);
  const xs = [fx + cw * 0.5, fx + cw * 4.5];
  const bodyO = S.lin('body', 12), vo = S.lin('var', 12);
  const w0 = lerp(330, 250, cl);
  return (
    <>
      <H color={SIGC[2]}>Closing over a variable</H>
      <CodeAt x={100} y={225} s={26} code={c32} at="q" dur={100} hls={[{k: 'look', lines: [2, 3, 4, 5], until: 'var'}, {k: 'var', lines: [6, 7, 8], until: 'body'}, {k: 'body', lines: [9, 10], until: 'close'}, {k: 'close', lines: [11], until: 'g4'}, {k: 'g4', lines: [12]}]}>
        <Tok line={10} col={colOf(c32, 10, '[]')} len={2} s={26} at="trig" until="g4" c={C.gold} />
        <div style={{position: 'absolute', left: 962, background: W.code, top: codeTop(11, 26) + 1, opacity: S.lin('q', 10, 100), fontFamily: FONT, fontStyle: 'italic', fontSize: 25, color: S.on('g4') ? W.unknown : C.dim, border: `1.5px solid ${S.on('g4') ? W.unknown : rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '0 10px', lineHeight: '30px'}}>corrected</div>
      </CodeAt>
      <Svg>
        {/* pouch behind the formula */}
        {cl > 0 ? <g opacity={clamp01(cl * 2)}>
          <path d={`M${tx - w0 * 0.42},${lerp(300, 330, cl)} C${tx - w0 - 130},${lerp(300, 420, cl)} ${tx - w0 - 60},770 ${tx},770 C${tx + w0 + 60},770 ${tx + w0 + 130},${lerp(300, 420, cl)} ${tx + w0 * 0.42},${lerp(300, 330, cl)} Z`} fill="#5d4a86" fillOpacity={0.55} stroke="#b08cff" strokeWidth={5} />
          <path d={`M${tx - w0 * 0.42},${lerp(300, 330, cl)} q${w0 * 0.12},-${40 + 20 * cl} ${w0 * 0.2},-70 l${w0 * 0.44},0 q${w0 * 0.08},30 ${w0 * 0.2},70 Z`} fill="#6f59a0" stroke="#b08cff" strokeWidth={5} />
          <path d={`M${tx - w0 * 0.42},${lerp(300, 330, cl)} L${tx + w0 * 0.42},${lerp(300, 330, cl)}`} stroke="#ffe3a1" strokeWidth={9} />
          <path d={`M${tx + w0 * 0.42},${lerp(300, 330, cl)} q50,10 60,60`} fill="none" stroke="#ffe3a1" strokeWidth={6} strokeLinecap="round" />
        </g> : null}
        {bodyO > 0 ? xs.map((x, i) => <path key={i} d={`M${x},${fy + fs + 10} Q${x},${ty - 60} ${tx + (i ? 20 : -20)},${ty - 8}`} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="300" strokeDashoffset={300 * (1 - bodyO)} />) : null}
      </Svg>
      <div style={{position: 'absolute', left: fx, top: fy, fontFamily: MONO, fontSize: fs, fontWeight: 700, color: C.text, whiteSpace: 'pre', opacity: bodyO, lineHeight: 1.2}}><span style={{color: C.gold}}>x</span> * <span style={{color: C.gold}}>x</span>{' >= 0'}</div>
      {vo > 0 ? <div style={{position: 'absolute', left: tx - 105, top: ty - 6, width: 210, padding: '10px 0', textAlign: 'center', borderRadius: 999, border: `3px solid ${C.gold}`, background: '#3a3216', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.gold, opacity: vo}}>x : int</div> : null}
      {S.on('close', 20) ? <div style={{position: 'absolute', left: 1556, top: 318, padding: '10px 20px', background: PAPER, color: INK, fontFamily: MONO, fontWeight: 700, fontSize: 30, borderRadius: 6, opacity: S.lin('close', 10, 20), transform: 'rotate(4deg)', boxShadow: '0 8px 16px rgba(0,0,0,0.45)', whiteSpace: 'nowrap'}}>forall x:int.</div> : null}
      <Lb at="trig" x={1180} y={806} w={640} center s={30} c={C.gold} wt={700}>[ ] : no triggers</Lb>
      <Illus x={1610} y={236} at="var" />
      <Def at="var" x={100} y={730} w={1000} word="variable symbol">a named, typed variable that a quantifier can bind; type <M>vsymbol</M></Def>
      <Def at="close" d={10} x={100} y={842} w={1000} word="t_forall_close" mono>binds the listed variables in the body</Def>
      <Def at="g4" d={4} x={100} y={922} w={1000} word="goal_id4" mono c={W.unknown}>one more proposition symbol, ready for the theory</Def>
    </>
  );
};

// ================================================================ The sandcastle (S3-3, S3-4)
const SAND = '#e0bd7d', SAND2 = '#c79f5c', DARK = '#7b5a2a';
export type Cast = {g1: number; a: number; b: number; g2: number; court: number; g34: number; moat: number; done: number};
export const FULL: Cast = {g1: 1, a: 1, b: 1, g2: 1, court: 1, g34: 1, moat: 1, done: 1};
/** Drawn in a 1000 x 460 box, sand surface at y = 380. */
export const Castle: React.FC<{p: Cast}> = ({p}) => {
  const G = 380;
  const tower = (x: number, w: number, h: number, label: string, t: number, pointed?: boolean) => t <= 0 ? null : (
    <g opacity={clamp01(t * 2)} transform={`translate(0 ${(1 - t) * -50})`} key={label}>
      <rect x={x} y={G - h} width={w} height={h} fill={SAND} stroke={DARK} strokeWidth={3} />
      {pointed ? <polygon points={`${x - 8},${G - h} ${x + w / 2},${G - h - 62} ${x + w + 8},${G - h}`} fill={SAND2} stroke={DARK} strokeWidth={3} />
        : [0, 1, 2].map(k => <rect key={k} x={x + k * (w - 26) / 2} y={G - h - 22} width={26} height={24} fill={SAND} stroke={DARK} strokeWidth={3} />)}
      <path d={`M${x + w / 2 - 13},${G - h + 92} v-22 a13,13 0 0 1 26,0 v22 Z`} fill={DARK} />
      <text x={x + w / 2} y={G - h + 42} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={27} fill="#3a2607">{label}</text>
    </g>
  );
  const wall = (x: number, w: number, label: string, t: number) => t <= 0 ? null : (
    <g opacity={clamp01(t * 2)} transform={`translate(0 ${(1 - t) * -50})`} key={label}>
      <rect x={x} y={G - 100} width={w} height={100} fill={SAND2} stroke={DARK} strokeWidth={3} />{Array.from({length: Math.floor(w / 40)}, (_, k) => <rect key={k} x={x + 6 + k * 40} y={G - 116} width={22} height={18} fill={SAND2} stroke={DARK} strokeWidth={3} />)}
      <text x={x + w / 2} y={G - 36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill="#3a2607">{label}</text>
    </g>
  );
  return (
    <svg width={1000} height={470} viewBox="0 0 1000 470" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <ellipse cx={500} cy={G + 24} rx={495} ry={58} fill="#b08d51" /><ellipse cx={500} cy={G + 14} rx={480} ry={48} fill="#d3ae6d" />
      {p.moat > 0 ? <ellipse cx={500} cy={G + 16} rx={466} ry={42} fill="none" stroke="#4f9fd0" strokeWidth={13} strokeDasharray="1700" strokeDashoffset={1700 * (1 - p.moat)} /> : null}
      {wall(150, 100, 'A', p.a)}{wall(250, 100, 'B', p.b)}{tower(50, 108, 220, 'goal1', p.g1)}{tower(346, 108, 250, 'goal2', p.g2, true)}
      {p.court > 0 ? <g opacity={clamp01(p.court * 2)}><rect x={454} y={G - 84} width={196} height={84} fill="#b98f4d" stroke={DARK} strokeWidth={3} />
        <rect x={466} y={G - 84 + 12} width={172} height={lerp(0, 72, clamp01(p.court * 2 - 0.6))} fill="#8fcbe8" opacity={0.55} />
        <rect x={454} y={G - 100} width={lerp(0, 196, clamp01(p.court * 2 - 1))} height={18} fill={SAND2} stroke={DARK} strokeWidth={3} />
        <text x={552} y={G - 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#241703">int.Int</text></g> : null}
      {tower(650, 108, 270, 'goal3', clamp01(p.g34 * 1.6))}{tower(782, 108, 230, 'goal4', clamp01(p.g34 * 1.6 - 0.6), true)}
      <g><rect x={962} y={G - 70} width={8} height={90} fill="#6f5233" /><rect x={896} y={G - 122} width={142} height={54} rx={5} fill={p.done > 0.5 ? '#cfe9d6' : PAPER} stroke={p.done > 0.5 ? '#2d7a4c' : '#6f5233'} strokeWidth={4} />
        <text x={967} y={G - 86} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={p.done > 0.5 ? 29 : 24} fill={INK}>{p.done > 0.5 ? 'theory' : 'theory_uc'}</text></g>
    </svg>
  );
};

// ================================================================ S0303 A sandcastle built piece by piece
const c33 = CARDS.S0303;
export const S0303: React.FC = () => {
  const S = useS();
  const p: Cast = {g1: S.ease('g1', 16), a: S.ease('ab', 14), b: S.ease('ab', 14, 12), g2: S.ease('g2', 16), court: S.ease('scope', 70), g34: S.ease('g34', 36), moat: S.ease('close', 12), done: S.lin('close', 4, 6)};
  return (
    <>
      <H color={SIGC[2]}>A theory under construction</H>
      <CodeAt x={100} y={225} s={24} code={c33[0]} at="q" dur={60} out="using" hls={[{k: 'uc', lines: [1, 2], until: 'g1'}, {k: 'g1', lines: [3, 4], until: 'ab'}, {k: 'ab', lines: [5, 6], until: 'g2'}, {k: 'g2', lines: [7, 8]}]} />
      <CodeAt x={100} y={225} s={24} code={c33[1]} at="using" d={6} dur={40} hls={[{k: 'using', d: 10, lines: [1, 2], until: 'scope'}, {k: 'scope', lines: [3, 4, 5], until: 'g34'}, {k: 'g34', lines: [7, 8, 9, 10], until: 'close'}, {k: 'close', lines: [11]}]} />
      <div style={{position: 'absolute', left: 782, top: 574, width: 1000, height: 470, opacity: S.lin('uc', 12), color: C.text}}><Castle p={p} /></div>
      <Illus x={1600} y={540} at="uc" />
      <Def at="uc" out="close" x={100} y={660} w={620} word="theory_uc" mono>a theory still open for declarations</Def>
      <Def at="scope" d={10} out="close" x={100} y={790} w={620} word="use import" mono c={C.teal}><M>open_scope</M>, then <M>use_export</M>, then <M>close_scope ~import:true</M></Def>
      <In at="close" d={2} x={100} y={642} from="up"><Code lang="plain" size={24} w={662} code={c33[2]} style={{background: '#27314f', border: `2px solid ${rgba(C.slate, 0.55)}`}} />
        <div style={{position: 'absolute', right: 24, top: 16, fontFamily: FONT, fontStyle: 'italic', fontSize: 24, color: C.dim}}>example output</div></In>
    </>
  );
};

// ================================================================ S0304 The sandcastle crumbles into four jars
const JARC: Record<string, string> = {A: '#7fb2ff', B: '#7fb2ff', 'int.Int': '#5fc9b8'};
export const Jar: React.FC<{items: string[]; fill: number[]; name?: string; w?: number; h?: number; glow?: number}> = ({items, fill, name, w = 250, h = 290, glow = 0}) => (
  <div style={{position: 'relative', width: w, height: h, color: INK}}>
    <div style={{position: 'absolute', left: 26, right: 26, top: 0, height: 26, borderRadius: 8, background: '#a9793d', border: '2px solid #5e4020'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 26, bottom: 0, borderRadius: '30px 30px 22px 22px', background: 'rgba(200,225,245,0.14)', border: `4px solid ${mix('#b9d4ea', '#ffcf5c', glow)}`, boxSizing: 'border-box', boxShadow: glow > 0 ? `0 0 ${30 * glow}px ${rgba('#ffcf5c', 0.6 * glow)}` : undefined}} />
    {items.map((n, i) => {
      const t = fill[i] ?? 1, row = 50;
      return <div key={n} style={{position: 'absolute', left: 18, right: 18, bottom: 14 + i * row - (1 - t) * -70, height: row - 8, borderRadius: 8, background: n.startsWith('goal') ? SAND : JARC[n], opacity: clamp01(t * 3), textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 27, lineHeight: `${row - 8}px`, color: '#1b1308'}}>{n}</div>;
    })}
    {name ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 14, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text}}>{name}</div> : null}
  </div>
);
/** Where each goal's jar stands before the list order is revealed: deliberately shuffled. */
const SHUF = [[3, 130], [1, 600], [4, 1070], [2, 1540]];
export const S0304: React.FC = () => {
  const S = useS();
  const d = S.lin('split', 54, 6);
  const fl = (j: number, i: number) => S.ease('split', 24, 34 + j * 6 + i * 5);
  const grains = Array.from({length: 90}, (_, i) => i);
  const three = S.lin('three', 12);
  return (
    <>
      <H color={SIGC[2]}>One theory, many tasks</H>
      {/* the castle, dissolving */}
      {d < 1 ? <Fx x={440} y={150} w={1040} h={480} effects={S.on('split', 4) ? [pixelDissolve({progress: d, columns: 104, rows: 48, seed: 17, feather: 0.12})] : []}>
        <div style={{position: 'absolute', left: 20, top: 0, color: C.text}}><Castle p={FULL} /></div>
      </Fx> : null}
      {/* falling grains */}
      <Svg>{S.on('split', 6) && !S.on('split', 110) ? grains.map(i => {
        const t = (S.f - S.at('split', 8 + rnd('gd' + i) * 44)) / 34; if (t <= 0 || t >= 1) return null;
        const j = i % 4, x0 = 520 + rnd('gx' + i) * 880, x1 = SHUF[j][1] + 40 + rnd('gz' + i) * 180;
        return <rect key={i} x={lerp(x0, x1, t)} y={lerp(340 + rnd('gy' + i) * 180, 930, t * t)} width={9} height={9} fill={i % 3 ? SAND : SAND2} />;
      }) : null}</Svg>
      <Lb at="split" d={58} x={0} y={300} w={1920} center mono s={36} wt={700} c={C.text}>Task.split_theory my_theory None None</Lb>
      <Lb at="above" x={0} y={378} w={1920} center s={34} c={C.teal} wt={700}>each task: one goal, and the declarations above it</Lb>
      <Lb at="notin" x={0} y={448} w={1920} center s={34} c={W.unknown} wt={700}>goals are not assumptions</Lb>
      {SHUF.map(([g, x], j) => (
        <div key={g} style={{position: 'absolute', left: x, top: 620, opacity: S.lin('split', 14, 14) * (g === 3 ? 1 : 1 - 0.55 * three), color: C.text}}>
          <Jar items={taskOf(g)} fill={taskOf(g).map((_, i) => fl(j, i))} glow={g === 3 ? three : 0} />
        </div>
      ))}
      {/* the two earlier goals try to enter the third goal's jar, and fall away */}
      {S.on('three', 10) ? ['goal1', 'goal2'].map((n, i) => {
        const inn = S.ease('three', 20, 12 + i * 8), out = S.ease('notin', 30, i * 6);
        const flash = S.on('notin') ? 0.5 + 0.5 * Math.sin((S.f - S.at('notin')) / 2) : 1;
        return <div key={n} style={{position: 'absolute', left: 400 + i * 4 + out * 18, top: 660 + i * 58 + out * 300, width: 128, height: 44, borderRadius: 8, background: SAND, border: `3px dashed ${W.invalid}`, boxSizing: 'border-box', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 27, lineHeight: '38px', color: '#1b1308', opacity: inn * (1 - clamp01(out * 1.2 - 0.2)) * (out < 0.5 ? 0.5 + 0.5 * flash : 1), transform: `rotate(${out * 40}deg)`}}>{n}</div>;
      }) : null}
      <Svg><g opacity={S.lin('split', 12)}><rect x={80} y={914} width={1760} height={22} rx={6} fill="#96703f" /></g></Svg>
      <Illus x={100} y={966} at="split" />
    </>
  );
};

// ================================================================ S0305 Pause: in what order?
const SLOT = (i: number) => 130 + i * 360;
const Cloth: React.FC<{t?: number}> = ({t = 0}) => (
  <Svg><g transform={`translate(0 ${-t * 420})`} opacity={1 - clamp01(t * 1.3 - 0.3)}>
    <path d="M70,560 L1520,560 L1546,836 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 q-45,30 -91,0 L44,836 Z" fill="#33508a" stroke="#6d8fd0" strokeWidth={4} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${150 + i * 165},566 q${10 - (i % 3) * 10},140 ${(i % 2 ? 1 : -1) * 12},262`} fill="none" stroke="#27407a" strokeWidth={7} opacity={0.7} />)}
  </g></Svg>
);
export const S0305: React.FC = () => (
  <>
    <H color={SIGC[2]}>Your turn: in what order?</H>
    <In at={0} x={100} y={250} from="up"><Code lang="ocaml" size={34} code="Task.split_theory my_theory None None" /></In>
    <Lb at={0} d={10} x={104} y={366} s={36} wt={700} w={1400}>Goals were added in the order goal1, goal2, goal3, goal4.</Lb>
    <Lb at={0} d={16} x={104} y={424} s={36} wt={700} c={C.gold} w={1400}>Which goal's task comes first in the list?</Lb>
    <Cloth />
    <Svg><rect x={50} y={846} width={1500} height={20} rx={6} fill="#96703f" /></Svg>
    {[0, 1, 2, 3].map(i => <Lb key={i} at={0} x={SLOT(i) - 30} y={880} w={310} center s={28} c={C.dim}>list position {i + 1}</Lb>)}
    <Illus x={100} y={966} />
    <Ring x={1705} y={640} />
  </>
);

// ================================================================ S0306 Answer: reverse it, then call (a wallpaper roll)
const c36 = CARDS.S0306[0];
export const S0306: React.FC = () => {
  const S = useS();
  const off = S.ease('ans', 24), rv = S.ease('rev', 30);
  const shrink = S.ease('run', 24);
  const roll = S.ease('one', 54, 16);
  const order = TASKS.map(t => t[t.length - 1]); // goal4 … goal1
  const PX = 100, PW = 1720, cell = 430;
  const jarW = 210;
  const pos = (i: number) => { const a = SLOT(i) + 20, b = SLOT(3 - i) + 20; const before = lerp(a, b, rv); const final = PX + (3 - i) * cell + (cell - jarW) / 2; return lerp(before, final, shrink); };
  const top = lerp(540, 700, shrink), K = 1;
  return (
    <>
      <H color={SIGC[2]}>Reverse it, then one call per task</H>
      <CodeAt x={100} y={225} s={24} code={c36} at="run" dur={40} hls={[{k: 'run', lines: [3, 4], until: 'one'}, {k: 'one', lines: [5, 6, 7, 8]}]} />
      <div style={{opacity: 1 - S.lin('run', 8), color: C.text}}>
        <Lb at="ans" d={8} x={100} y={280} mono s={40} wt={700} c={C.text}>[goal4; goal3; goal2; goal1]</Lb>
        <Lb at="ans" d={14} x={860} y={286} s={32} c={C.dim}>as split_theory returns them</Lb>
        <Lb at="rev" x={100} y={370} mono s={40} wt={700} c={W.proved}>[goal1; goal2; goal3; goal4]</Lb>
        <Lb at="rev" d={6} x={860} y={376} s={32} c={W.proved}>after List.rev</Lb>
      </div>
      {/* the roll of wallpaper: one printed call, repeated once per jar */}
      {roll > 0 ? <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(0 ${1920 - PX - PW * roll}px 0 0)`, color: C.text}}>
          <Fx x={PX} y={640} w={PW} h={366} effects={[tile({horizontal: true, vertical: false})]}>
            <div style={{position: 'absolute', left: 0, top: 0, width: cell, height: 366, background: '#24325e', boxSizing: 'border-box', borderRight: '3px dashed #4a5f9c'}}>
              <div style={{position: 'absolute', left: 60, right: 60, top: 44, height: 4, background: '#4a5f9c'}} />
              
              {[[24, 110], [380, 110], [24, 250], [380, 250]].map(([x, y]) => <div key={`${x}${y}`} style={{position: 'absolute', left: x, top: y, width: 26, height: 26, background: '#3b5190', transform: 'rotate(45deg)'}} />)}
            </div>
          </Fx>
          {/* tile mirrors every other repeat, so the words are printed over it */}
          {[0, 1, 2, 3].map(k => <React.Fragment key={k}>
            <div style={{position: 'absolute', left: PX + k * cell, top: 645, width: cell, textAlign: 'center', fontFamily: MONO, fontSize: 27, fontWeight: 700, color: '#ffe3a1'}}>prove_task … t</div>
            <div style={{position: 'absolute', left: PX + k * cell, top: 972, width: cell, textAlign: 'center', fontFamily: MONO, fontSize: 25, fontWeight: 700, color: '#ffe3a1'}}>wait_on_call call</div>
          </React.Fragment>)}
        </div>
        {roll < 1 ? <div style={{position: 'absolute', left: PX + PW * roll - 20, top: 628, width: 56, height: 390, borderRadius: 28, background: 'linear-gradient(90deg,#4a5f9c,#24325e 60%,#16214a)', boxShadow: '8px 0 20px rgba(0,0,0,0.5)'}} /> : null}
      </> : null}
      {/* the motif lifts off the card */}
      {S.on('one') && !S.on('one', 22) ? <div style={{position: 'absolute', left: lerp(130, PX, S.ease('one', 20)), top: lerp(370, 640, S.ease('one', 20)), width: cell, height: lerp(130, 366, S.ease('one', 20)), background: '#24325e', border: '2px solid #ffe3a1', boxSizing: 'border-box', opacity: 0.9}} /> : null}
      {order.map((n, i) => {
        const g = +n.slice(4);
        return <div key={n} style={{position: 'absolute', left: pos(i), top: top - Math.sin(Math.PI * rv) * (i < 2 ? 70 : -10), opacity: clamp01(off * 2), color: C.text}}>
          <Jar items={taskOf(g)} fill={[1, 1, 1, 1]} w={jarW * K} h={250} />
        </div>;
      })}
      {off < 1 ? <Cloth t={off} /> : null}
      <Svg><rect x={50} y={lerp(800, 956, shrink)} width={lerp(1500, 1800, shrink)} height={16} rx={6} fill="#96703f" /></Svg>
      {[0, 1, 2, 3].map(k => <In key={k} at="valid" d={k * 6} x={PX + k * cell + 292} y={694} from="pop"><Glyph status="proved" size={44} /></In>)}
      <Def at="run" d={14} x={1130} y={262} w={690} word="my_tasks" mono c={W.proved}>the reversed list: goal1 first</Def>
      <Illus x={1600} y={570} at="run" />
    </>
  );
};
