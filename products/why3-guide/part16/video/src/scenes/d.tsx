// Chapters 4 and 5: Isabelle; PVS.
import React from 'react';
import {sphere} from '@remotion/effects/sphere';
import {C, FONT, MONO, In, T, H, Ring, Arrow, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, GoalChip, Code, W, B, Lb, M, TagBox, Script, Svg, lerp, clamp01, useBump, MINE, GEN, MARK, LOST, INK, WOOD, WOOD2, BRASS, STEEL, PAPER, type SL} from './_shared';
import {PVS} from '../model';

const ISA = '#5fb0d9', PV = '#d98a5f';
/** An open notebook of handwritten (warm white) lines. */
const Notebook: React.FC<{w: number; h: number; title: string; lines: string[]; n?: number; s?: number}> = ({w, h, title, lines, n = lines.length, s = 30}) => (
  <div style={{position: 'relative', width: w, height: h, background: '#33291c', border: `4px solid ${rgba(MINE, 0.75)}`, borderRadius: '8px 16px 16px 8px', boxSizing: 'border-box', color: MINE, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
    {Array.from({length: Math.floor(h / 48)}, (_, i) => <div key={i} style={{position: 'absolute', left: -14, top: 18 + i * 48, width: 30, height: 14, borderRadius: 7, background: STEEL}} />)}
    <div style={{position: 'absolute', left: 40, top: 14, fontFamily: MONO, fontSize: s, fontWeight: 800, color: ISA}}>{title}</div>
    <div style={{position: 'absolute', left: 40, top: 14 + s * 1.7, fontFamily: MONO, fontSize: s, fontWeight: 600, lineHeight: 1.5, whiteSpace: 'pre'}}>{lines.map((l, i) => <div key={i} style={{opacity: clamp01(n - i)}}>{l || ' '}</div>)}</div>
  </div>
);

// ---------------------------------------------------------------- S0401 A ship in a bottle and a notebook
export const S0401: React.FC = () => {
  const S = useS();
  const hand = interpolate(S.f, [S.at('never'), S.at('never', 18), S.at('never', 40), S.at('never', 58)], [0, 1, 1, 0], CL);
  const step = (k: string, d: number, t: string, i: number) => S.on(k, d) ? <In key={i} at={k} d={d} x={100 + [0, 268, 560][i]} y={900} from="left"><div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{i ? <span style={{color: C.dim}}>→</span> : null}<span style={{border: `2px solid ${rgba(ISA, 0.7)}`, background: rgba(ISA, 0.13), borderRadius: 12, padding: '8px 16px'}}>{i + 1}. {t}</span></div></In> : null;
  return (
    <>
      <H color={ISA}>Isabelle: two files per goal</H>
      <Illus x={1620} y={140} />
      <div style={{opacity: S.lin('two', 12)}}>
        <Svg>
          {/* stand */}
          <path d="M200,650 L170,720 H660 L630,650" fill={WOOD2} stroke="#3c2512" strokeWidth={5} />
          {/* bottle */}
          <path d="M150,300 H610 C660,300 680,370 730,390 H840 V560 H730 C680,580 660,652 610,652 H150 C100,652 90,610 90,476 C90,342 100,300 150,300 Z" fill={rgba('#9fd0e8', 0.12)} stroke={rgba('#cfe9f6', 0.8)} strokeWidth={7} />
          <path d="M130,330 C112,370 110,420 112,470" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
          {/* cork */}
          <rect x={836} y={398} width={58} height={154} rx={10} fill="#c79a5f" stroke="#7a5a2c" strokeWidth={5} />
          {/* ship */}
          <path d="M100,596 H668 C650,630 636,645 610,646 H150 C118,646 104,630 100,596 Z" fill="#1c4d78" />
          <path d="M250,540 H500 L470,600 H285 Z" fill={WOOD} stroke="#3c2512" strokeWidth={4} /><path d="M375,540 V356" stroke="#a9814f" strokeWidth={8} />
          <path d="M383,364 Q474,430 383,516 Z" fill="#e9e1cc" /><path d="M367,386 Q296,450 367,516 Z" fill="#e9e1cc" />
        </Svg>
        {['<theory name="T">', '<goal name="double_f">', '</theory>'].map((t, i) => <B key={i} x={[330, 466, 500][i]} y={[318, 548, 440][i]} style={{fontFamily: MONO, fontSize: 24, color: rgba('#cfe9f6', i === 2 ? 0.45 : 0.45), whiteSpace: 'nowrap', transform: i === 1 ? 'translateX(-340px)' : undefined, opacity: i === 1 ? 0 : 1}}>{t}</B>)}
        <B x={240} y={664} w={350} style={{textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: GEN}}>f.xml</B>
        <B x={120} y={240} style={{fontSize: 29, fontWeight: 700, color: GEN}}>what Why3 generates, in its own XML format</B>
      </div>
      <TagBox at="never" x={220} y={736} c={W.invalid} s={30}>generated: do not edit</TagBox>
      {hand > 0 ? <Svg><g transform={`translate(${lerp(1120, 912, hand)},${lerp(470, 432, hand)})`} opacity={Math.min(1, hand * 3)}>
        <path d="M0,16 H92 C104,16 104,-12 92,-12 L132,-28 C200,-40 250,-30 290,-10 V104 H150 C110,104 84,92 64,84 L8,84 C-6,84 -6,60 8,60 H0 C-14,60 -14,38 0,38 Z" fill="#d9b08c" stroke="#7a5a3c" strokeWidth={5} strokeLinejoin="round" />
        <path d="M4,38 H80 M8,60 H80" stroke="#7a5a3c" strokeWidth={4} /></g></Svg> : null}
      {S.on('thy') ? (
        <In at="thy" x={1060} y={276} from="right">
          <Notebook w={740} h={370} title="f.thy" n={interpolate(S.f, [S.at('thy', 12), S.at('thy', 62)], [0, 4], CL)} lines={['why3_vc double_f', '  by (simp add: f_pos)', 'why3_vc f_ne', '  <proof>']} s={34} />
        </In>
      ) : null}
      <Lb at="thy" d={8} x={1060} y={664} w={740} center s={30} c={MINE} wt={800}>your proofs: an Isabelle theory</Lb>
      <In at="tools" x={660} y={778} from="up"><div style={{fontFamily: FONT, fontSize: 31, fontWeight: 800, color: C.text, background: '#2b3763', border: `2px solid ${C.line}`, borderRadius: 12, padding: '10px 24px', whiteSpace: 'nowrap'}}>Tools ▸ Edit</div></In>
      <Svg><Arrow x1={880} y1={806} x2={1046} y2={590} at="tools" d={8} color={W.unknown} bend={40} /></Svg>
      {step('inst', 0, 'install Isabelle', 0)}{step('inst', 18, 'build Why3', 1)}{step('reg', 0, "register Why3's Isabelle component", 2)}
      {S.on('ver') ? <In at="ver" x={1180} y={728} from="down"><div style={{position: 'relative', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: INK, background: W.unknown, borderRadius: 10, padding: '12px 22px', whiteSpace: 'nowrap'}}><span style={{position: 'absolute', left: 60, top: -26, width: 5, height: 28, background: '#c9a066'}} />Why3 1.9 lists: Isabelle2018, Isabelle2019<br /><span style={{fontWeight: 600}}>check what your own release supports</span></div></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 A chairlift between two stations
export const S0402: React.FC = () => {
  const S = useS();
  const on = S.lin('once', 14);
  const upP = S.ease('each', 62, 4), dnP = S.ease('back', 62, -16);
  const A = {x: 470, y: 560}, Z = {x: 1450, y: 420};
  const pos = (p: number, low = 0) => ({x: lerp(A.x, Z.x, p), y: lerp(A.y, Z.y, p) + 60 * Math.sin(Math.PI * p) + low});
  const spin = S.on('once') ? (S.f - S.at('once')) * 2.4 : 0;
  const riding = upP > 0 && upP < 1 ? upP : dnP > 0 && dnP < 1 ? 1 - dnP : null;
  const atR = upP >= 1 && dnP <= 0, home = dnP >= 1;
  const cp = riding ?? (atR ? 1 : home ? 0.02 : 0.02);
  const c = pos(cp);
  const bell = S.on('close') ? 24 * Math.exp(-(S.f - S.at('close')) / 14) * Math.sin((S.f - S.at('close')) / 2.4) : 0;
  const station = (x: number, y: number, w: number, h: number, col: string, t: string, lit: number) => (
    <B x={x} y={y} w={w} h={h} style={{background: `linear-gradient(180deg, ${rgba(col, 0.16 + 0.16 * lit)}, ${rgba(C.panel, 0.95)})`, border: `5px solid ${rgba(col, 0.5 + 0.5 * lit)}`, borderRadius: '18px 18px 6px 6px'}}>
      <div style={{background: rgba(col, 0.25 + 0.3 * lit), padding: '10px 0', textAlign: 'center', fontSize: 32, fontWeight: 800}}>{t}</div>
    </B>
  );
  return (
    <>
      <H color={ISA}>Editing in jEdit</H>
      <Illus x={1620} y={140} />
      <div style={{opacity: S.lin('lift', 12)}}>
        <Svg>
          <path d="M0,1000 L330,960 L760,900 L1100,820 L1380,790 L1920,770 V1080 H0 Z" fill="#141d3b" />
          <path d={`M${A.x},${A.y} Q960,610 ${Z.x},${Z.y}`} fill="none" stroke={STEEL} strokeWidth={7} /><path d={`M${A.x},${A.y + 50} Q960,670 ${Z.x},${Z.y + 50}`} fill="none" stroke={rgba(STEEL, 0.45)} strokeWidth={5} />
          <rect x={948} y={556} width={18} height={310} fill="#5d6579" /><rect x={900} y={552} width={114} height={14} rx={6} fill="#5d6579" />
          {[A, Z].map((p, i) => <g key={i} transform={`translate(${p.x},${p.y + 25}) rotate(${spin})`}><circle r={40} fill="#23305a" stroke={STEEL} strokeWidth={8} />{[0, 60, 120].map(a => <line key={a} x1={-32} x2={32} y1={0} y2={0} transform={`rotate(${a})`} stroke={STEEL} strokeWidth={5} />)}</g>)}
        </Svg>
        {station(90, 620, 440, 330, '#5b9dff', 'Why3 IDE', 1)}
        {station(1400, 480, 430, 380, ISA, 'jEdit (server mode)', on)}
      </div>
      {/* the chair */}
      <div style={{opacity: S.lin('lift', 12)}}>
        <Svg><g transform={`translate(${c.x + (riding === null ? (atR ? -160 : 60) : 0)},${c.y})`} stroke={BRASS} strokeWidth={8} fill="none" strokeLinecap="round"><path d="M0,0 V84 M-74,84 V168 H74 V84 M-74,84 H74" /></g></Svg>
        {riding !== null ? <B x={c.x - 66} y={c.y + 62}><div style={{width: 132, height: 100, background: '#33291c', border: `4px solid ${MINE}`, borderRadius: 8, boxSizing: 'border-box', color: MINE, fontFamily: MONO, fontSize: 27, fontWeight: 800, textAlign: 'center', lineHeight: '90px'}}>f.thy{dnP > 0 ? <span style={{color: W.proved}}> ✓</span> : null}</div></B> : null}
      </div>
      {/* at home in Why3 */}
      <B x={140} y={716}><GoalChip name="double_f" status="proved" from="unknown" at={S.at('back', 48)} size={34} /></B>
      {upP <= 0 || home ? <B x={180} y={808} w={260} h={104} style={{background: '#33291c', border: `4px solid ${MINE}`, borderRadius: 8, color: MINE, fontFamily: MONO, fontSize: 32, fontWeight: 800, textAlign: 'center', lineHeight: '94px', opacity: S.lin('lift', 12)}}>f.thy{home ? <span style={{color: W.proved}}> ✓</span> : null}</B> : null}
      {/* open in jEdit */}
      {atR ? <B x={1424} y={556} w={382} h={230} style={{background: '#0e1428', border: `3px solid ${ISA}`, borderRadius: 8, padding: '14px 18px', fontFamily: MONO, fontSize: 26, color: MINE, lineHeight: 1.5, whiteSpace: 'pre'}}><span style={{color: ISA, fontWeight: 800}}>f.thy</span>{'\n'}why3_vc double_f{'\n'}{'  by (simp add: f_pos)'.slice(0, Math.ceil(24 * S.lin('each', 60, 80)))}</B> : null}
      <In at="once" x={1140} y={244} from="down"><Code lang="shell" size={34} code={'$ isabelle why3_jedit'} title="once, before why3 ide" tag="example" w={680} /></In>
      <Lb at="each" x={560} y={420} s={30} c={W.unknown} wt={800}>each Tools ▸ Edit →</Lb>
      {S.on('close') ? (
        <>
          <Svg><g transform={`translate(1345,742) rotate(${bell})`}><path d="M-36,30 C-30,6 -32,-34 0,-38 C32,-34 30,6 36,30 Z" fill={BRASS} stroke="#7d6021" strokeWidth={5} /><circle cy={38} r={9} fill="#7d6021" /></g></Svg>
          <TagBox at="close" x={1400} y={880} c={BRASS} s={30}>close buffer (Ctrl W)</TagBox>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 One server for every replay (effect: sphere)
export const S0403: React.FC = () => {
  const S = useS();
  const g0 = S.at('norm', 4), step = 25;
  const gone = S.ease('serv', 12);
  const glob = S.ease('serv', 34, 8);
  const G = {x: 960, y: 515, r: 190};
  const SW = 900, SH = 450;
  const chips = Array.from({length: 6}, (_, i) => i);
  return (
    <>
      <H color={ISA}>{S.on('serv') ? 'One server for every replay' : 'Replaying is the slow part'}</H>
      <Illus x={1620} y={140} />
      {chips.map(i => {
        const t = S.f - (g0 + i * step);
        const r = interpolate(t, [0, 44, 60, 66], [0, 112, 112, 150], CL), o = t <= 0 ? 0 : interpolate(t, [0, 6, 60, 66], [0, 1, 1, 0], CL) * (1 - gone);
        const x = 180 + i * 312, done = t > 66;
        // docking: each chip travels to the globe's surface, goes green, then steps back a little
        const dt = S.on('serv') ? S.ease('serv', 26) : 0, dk = S.lin('dock', 22, i * 9);
        const ang = [-150, 180, 150, -30, 0, 30][i] * Math.PI / 180, far = 490, near = G.r + 92;
        const rad = lerp(far, near, S.ease('dock', 18, i * 9)) + 46 * S.ease('dock', 16, 22 + i * 9);
        const gx = G.x + rad * Math.cos(ang) * 1.1, gy = G.y + rad * 0.86 * Math.sin(ang);
        const X = lerp(x, gx, dt), Y = lerp(690, gy, dt);
        return (
          <React.Fragment key={i}>
            {o > 0 ? <B x={x - r} y={460 - r} w={2 * r} h={2 * r} style={{borderRadius: '50%', border: `5px solid ${rgba(STEEL, 0.9)}`, background: `radial-gradient(circle at 35% 30%, ${rgba('#dfe6fb', 0.35)}, ${rgba(STEEL, 0.18)})`, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 25, fontWeight: 700, lineHeight: 1.3, overflow: 'hidden'}}>{r > 84 ? <>Java/Scala<br />+ PolyML<br />+ heap</> : null}</B> : null}
            <B x={X - 80} y={Y - 24} w={160} style={{textAlign: 'center', opacity: S.lin('slow', 10, i * 2)}}><GoalChip name={`G${i + 1}`} status={S.on('dock') ? 'proved' : done && !S.on('serv') ? 'proved' : 'unknown'} from="unknown" at={S.on('dock') ? S.at('dock', 14 + i * 9) : undefined} size={32} /></B>
            {t > 0 ? <B x={x - 110} y={736} w={220} style={{textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: W.timeout, opacity: 1 - gone}}>{'several s'.slice(0, Math.ceil(9 * clamp01(t / 40)))}</B> : null}
          </React.Fragment>
        );
      })}
      {S.on('sec') && gone < 1 ? <B x={0} y={836} w={1920} style={{textAlign: 'center', fontSize: 50, fontWeight: 800, color: W.unknown, opacity: S.lin('sec', 10) * (1 - gone)}}>total: 6 × several s</B> : null}
      {glob > 0 ? (
        <>
          <Fx x={G.x - 250} y={G.y - 250} w={500} h={500} effects={[sphere({radius: Math.max(1, G.r * glob), rotationY: S.f * 0.7, rotationX: -14, position: [0.5, 0.5], shading: 0.5, render: 'front'})]}>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #1f5f86, #2f86b8 45%, #1f5f86)'}}>
              <svg width={500} height={500}>{Array.from({length: 11}, (_, i) => <line key={'v' + i} x1={i * 50} x2={i * 50} y1={0} y2={500} stroke="#9fd8f3" strokeWidth={3} opacity={0.7} />)}{Array.from({length: 9}, (_, i) => <line key={'h' + i} y1={i * 62} y2={i * 62} x1={0} x2={500} stroke="#9fd8f3" strokeWidth={3} opacity={0.7} />)}</svg>
            </div>
          </Fx>
          <B x={G.x - 150} y={G.y - 46} w={300} style={{textAlign: 'center', fontSize: 36, fontWeight: 800, lineHeight: 1.2, opacity: clamp01(glob * 2 - 1), textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>Isabelle<br />server</B>
        </>
      ) : null}
      {S.on('c1') ? <In at="c1" x={380} y={824} from="up"><Code lang="shell" size={34} w={1160} tag="example" code={'$ isabelle server &\n$ isabelle use_server why3 ide <your file>'} show={S.on('c2') ? 1 : 0.5} hl={S.on('dock') ? [] : S.on('c2') ? [2] : [1]} hlColor={ISA} /></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0404 An espalier
export const S0404: React.FC = () => {
  const S = useS();
  const cx = 1340, wires = [{y: 792, k: 'open'}, {y: 630, k: 'each'}, {y: 470, k: 'by'}, {y: 320, k: 'end'}];
  const trunk = interpolate(S.f, [S.at('hdr', 10), S.at('open'), S.at('open', 20), S.at('each'), S.at('each', 20), S.at('by'), S.at('by', 20), S.at('end'), S.at('end', 20)], [900, 830, 792, 792, 630, 630, 470, 470, 300], CL);
  const leaf = (x: number, y: number, r: number, k: number) => <ellipse key={k} cx={x} cy={y} rx={20} ry={10} transform={`rotate(${r} ${x} ${y})`} fill="#5f9a4f" />;
  const branch = (y: number, dir: number, p: number) => <g><path d={`M${cx},${y + 42} C${cx + dir * 40},${y + 6} ${cx + dir * 90},${y} ${cx + dir * (90 + 340 * p)},${y}`} fill="none" stroke={WOOD} strokeWidth={15} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />{p > 0.2 ? [0.25, 0.45, 0.65, 0.9].filter(u => u <= p).map((u, i) => leaf(cx + dir * (90 + 340 * u), y - 16, (i % 2 ? 28 : -28) * dir, i)) : null}</g>;
  const L = ['theory Why3_f', 'imports Why3_Setup', 'begin', 'why3_open "f/T.xml"', 'why3_vc <lemma>', '<proof>', 'why3_vc <lemma> by <proof>', 'why3_end', 'end'];
  const shown = S.on('end') ? 9 : S.on('by') ? 7 : S.on('each') ? 6 : S.on('open') ? 4 : 3;
  const hl = S.on('end') ? [8, 9] : S.on('by') ? [7] : S.on('each') ? [5, 6] : S.on('open') ? [4] : [];
  const plate = (x: number, y: number, w: number, c: string, t: string, at: string, d = 0) => <In at={at} d={d} x={x} y={y} w={w} from="pop"><div style={{boxSizing: 'border-box', background: '#101a2c', border: `3px solid ${c}`, borderRadius: 10, color: c, fontFamily: MONO, fontSize: 29, fontWeight: 700, textAlign: 'center', padding: '8px 0', whiteSpace: 'pre', lineHeight: 1.35}}>{t}</div></In>;
  const e = S.ease('each', 24, 4), b = S.ease('by', 24, 4);
  return (
    <>
      <H color={ISA}>A realization in Isabelle</H>
      <In at="hdr" x={100} y={250} from="left"><Code lang="isabelle" size={33} w={680} title="Why3_f.thy" tag="shortened" code={L.join('\n')} show={shown / 9} hl={hl} hlColor={W.proved} /></In>
      <Svg>
        <g opacity={S.lin('hdr', 14)}>
          <rect x={860} y={250} width={960} height={650} fill="#231c24" stroke="#3a2d36" strokeWidth={5} rx={8} />
          {Array.from({length: 10}, (_, r) => <line key={r} x1={862} x2={1818} y1={250 + r * 65} y2={250 + r * 65} stroke="#3a2d36" strokeWidth={4} />)}
          {Array.from({length: 10}, (_, r) => Array.from({length: 8}, (_, c) => <line key={r + '-' + c} x1={920 + c * 120 + (r % 2) * 60} x2={920 + c * 120 + (r % 2) * 60} y1={250 + r * 65} y2={315 + r * 65} stroke="#3a2d36" strokeWidth={4} />))}
        </g>
        {wires.map(w => { const p = S.ease(w.k, 16); return <g key={w.k} opacity={p > 0 ? 1 : 0}><line x1={880} x2={880 + 920 * p} y1={w.y} y2={w.y} stroke={STEEL} strokeWidth={5} /><circle cx={880} cy={w.y} r={9} fill={STEEL} />{p >= 1 ? <circle cx={1800} cy={w.y} r={9} fill={STEEL} /> : null}</g>; })}
        {S.on('hdr', 10) ? <line x1={cx} x2={cx} y1={920} y2={trunk} stroke={WOOD} strokeWidth={26} strokeLinecap="round" /> : null}
        {branch(630, -1, e)}{branch(470, 1, b)}
        {S.on('by', 16) ? <g><line x1={1696} y1={470} x2={1696} y2={500} stroke={WOOD2} strokeWidth={6} /></g> : null}
        {S.on('each', 22) ? <path d="M1000,632 V664" stroke={WOOD2} strokeWidth={6} /> : null}
      </Svg>
      {plate(1120, 866, 440, GEN, 'theory Why3_f\nimports Why3_Setup\nbegin', 'hdr', 6)}
      {plate(1430, 766, 380, W.proved, 'why3_open "f/T.xml"', 'open', 8)}
      {plate(890, 552, 320, C.gold, 'why3_vc <lemma>', 'each', 14)}
      {plate(890, 664, 220, MINE, '<proof>\n…', 'each', 24)}
      {plate(1480, 392, 320, C.gold, 'why3_vc <lemma>', 'by', 14)}
      <In at="by" d={20} x={1586} y={500} from="pop"><div style={{background: '#8f2f3c', border: '4px solid #d9606e', borderRadius: 60, color: '#fff3e0', fontFamily: MONO, fontSize: 29, fontWeight: 800, padding: '14px 26px', whiteSpace: 'nowrap'}}>by &lt;proof&gt;</div></In>
      {plate(900, 296, 250, W.proved, 'why3_end', 'end', 8)}
      {plate(1240, 262, 200, GEN, 'end', 'end', 18)}
      <Lb at="end" d={26} x={100} y={828} w={680} s={25} c={LOST} it>Shown without the template's title line, section {'{* … *}'}: newer Isabelle releases deprecate that syntax.</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0501 A sliced loaf with toothpick flags
export const S0501: React.FC = () => {
  const S = useS();
  const sep = S.ease('cut', 30, 4), w = 326;
  const why = (i: number) => PVS[i][0].startsWith('% Why3');
  let fi = 0;
  return (
    <>
      <H color={PV}>PVS: chunks and markers</H>
      <Illus x={1620} y={140} />
      <TagBox at="ver" x={960} y={138} c={W.unknown} s={28}>Why3 1.9 lists: PVS 6.0</TagBox>
      {PVS.map((c, i) => {
        const gap = 26 * sep, x = 960 - (5 * w + 4 * gap) / 2 + i * (w + gap);
        const cutP = S.ease('cut', 10, i * 5);
        const mine = !why(i), cr = mine ? S.lin('yours', 14) : 0;
        const body = mine ? [c[0], ...c[1].trim().replace('): ', '):\n').split('\n')] : [...c.slice(1).flatMap(l => l.trim().replace('): ', '):\n').split('\n'))];
        const k = why(i) ? fi++ : 0;
        const fl = why(i) ? S.sp('flag', k * 7, {damping: 11}) : 0;
        const zoom = i === 1 ? S.ease('f', 20) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 420 + (1 - cutP) * 0 - 14 * zoom, width: w, height: 350, opacity: S.lin('loaf', 12), color: C.text, transform: `rotate(${sep * [-1.5, 0.8, -0.6, 1, -0.8][i]}deg)`}}>
            <svg width={w} height={350} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <path d={`M18,350 V110 C-26,86 -4,6 ${w * 0.3},10 C${w * 0.42},-8 ${w * 0.58},-8 ${w * 0.7},10 C${w + 4},6 ${w + 26},86 ${w - 18},110 V350 Z`} fill="#e7cd9d" stroke={cr > 0.5 ? MINE : zoom > 0.5 ? MARK : '#9a6431'} strokeWidth={zoom > 0.5 || cr > 0.5 ? 15 : 13} strokeLinejoin="round" />
            </svg>
            <div style={{position: 'absolute', left: 34, top: 112, fontFamily: MONO, fontSize: 25, fontWeight: 700, lineHeight: 1.5, color: INK, whiteSpace: 'pre'}}>{body.map((l, j) => <div key={j}>{l}</div>)}</div>
            {cr > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 364, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: MINE, opacity: cr}}>user chunk</div> : null}
            {fl > 0.02 && S.on('flag', k * 7) ? (
              <div style={{position: 'absolute', left: w / 2 - 70, top: -104 + (1 - fl) * 60, opacity: clamp01(fl * 2)}}>
                <div style={{position: 'absolute', left: 0, top: 0, width: 8, height: 132, background: '#d9b98a', borderRadius: 4}} />
                <div style={{position: 'absolute', left: 8, top: 4, background: '#123a27', border: `3px solid ${MARK}`, borderRadius: '0 10px 10px 0', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: '#9be8bd', padding: '6px 14px', whiteSpace: 'nowrap'}}>{c[0]}</div>
              </div>
            ) : null}
          </div>
        );
      })}
      <In at="f" x={440} y={826} from="up"><Script s={42} w={620} tag="example" title="" lines={[{t: '% Why3 f', who: 'mark'}, {t: 'f(x: int) : int', who: 'gen'}]} style={{padding: '12px 28px 14px'}} /></In>
      <Lb at="cut" d={30} out="f" x={0} y={856} w={1920} center s={32} c={C.slate}>one chunk between each pair of blank lines</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0502 A page of sheet music
export const S0502: React.FC = () => {
  const S = useS();
  const X = 100, Y = 232, WD = 1130, rh = 146;
  const ins = S.ease('ins', 26), app = S.ease('app', 34);
  const row = {t: 0, g: lerp(1, 4, app), f: lerp(2, 1, app), sq: lerp(3, 2, app), fp: lerp(3 + ins, 3, app)};
  const bad = S.lin('ren', 10) * (1 - S.lin('mac', 8));
  const flash = (k: string, d = 0) => { const t = S.f - S.at(k, d); return t < 0 || t > 30 ? 0 : 1 - t / 30; };
  const re = flash('left', 4);
  const lem = S.lin('ax', 10, 4), rep = S.on('ax', 52), rf = flash('ax', 52);
  const Stave: React.FC<{r: number; c?: string; mine?: boolean; o?: number; x?: number; children?: React.ReactNode}> = ({r, c = GEN, mine, o = 1, x = 0, children}) => (
    <div style={{position: 'absolute', left: X + 24 + x, top: Y + 18 + r * rh, width: WD - 48, height: 116, opacity: o, background: mine ? '#33291c' : undefined, border: mine ? `3px solid ${MINE}` : undefined, borderRadius: 8, boxSizing: 'border-box'}}>
      {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 12 + i * 22, height: 2, background: rgba(mine ? MINE : GEN, 0.12)}} />)}
      <div style={{position: 'absolute', left: 24, top: 10, fontFamily: MONO, fontSize: 32, fontWeight: 600, lineHeight: '46px', whiteSpace: 'pre', color: mine ? MINE : c}}>{children}</div>
    </div>
  );
  const hand = (t: React.ReactNode) => <span style={{color: MINE, fontWeight: 700}}>{t}</span>;
  const y = bad > 0.5;
  const v = <span style={{color: y ? W.invalid : MINE, fontWeight: 800}}>{y ? 'y' : 'x'}</span>;
  const rhs = ' = x * x + 1', n = Math.ceil(rhs.length * S.lin('eq', 20));
  const note = (k: string, i: number, c: string, t: React.ReactNode, sub: React.ReactNode) => (
    <In at={k} x={1270} y={Y + i * 146} w={550} from="right"><div style={{color: C.text, borderLeft: `8px solid ${c}`, paddingLeft: 20}}><div style={{fontSize: 32, fontWeight: 800, color: c, fontFamily: FONT, lineHeight: 1.2}}>{t}</div><div style={{fontSize: 27, fontWeight: 500, color: C.slate, fontFamily: FONT, lineHeight: 1.28, marginTop: 4}}>{sub}</div></div></In>
  );
  return (
    <>
      <H color={PV}>What you may change</H>
      <Illus x={1620} y={140} />
      <B x={X} y={Y} w={WD} h={760} style={{background: '#111a30', border: `3px solid ${W.codeEdge}`, borderRadius: 12, opacity: S.lin('three', 12)}} />
      <div style={{opacity: S.lin('three', 12)}}>
        <Stave r={row.t}><span style={{color: MARK}}>% Why3 t</span>{'\n'}t: TYPE+</Stave>
        <Stave r={row.f} c={re > 0 ? '#e6fff1' : GEN}><span style={{color: MARK}}>% Why3 f</span>{'\n'}<span style={{background: rgba('#9be8bd', 0.35 * re)}}>f(x: int) : int</span>{S.on('mac') ? <span style={{color: C.gold, fontWeight: 800, opacity: S.lin('mac', 10)}}> MACRO</span> : null}{S.on('eq') ? (n < rhs.length ? hand(rhs.slice(0, n)) : hand(<> = {v} * {v} + 1</>)) : null}{y ? <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: W.invalid}}>   ✗ y is unbound</span> : null}</Stave>
        {S.on('ins') ? <Stave r={row.sq} mine o={clamp01(ins * 2)} x={(1 - ins) * -260}>sq_pos: LEMMA{'\n'}  FORALL (x: int): x * x {'>'}= 0</Stave> : null}
        <Stave r={row.fp}><span style={{color: MARK}}>% Why3 f_pos</span>{'\n'}f_pos: {rep ? <span style={{color: MINE, fontWeight: 800, background: rgba('#9be8bd', 0.35 * rf)}}>LEMMA</span> : <span style={{position: 'relative'}}>AXIOM{lem > 0 ? <><span style={{position: 'absolute', left: 0, top: 20, height: 5, width: `${lem * 100}%`, background: MINE}} /><span style={{position: 'absolute', left: 0, top: 42, color: MINE, fontWeight: 800, opacity: lem}}>LEMMA</span></> : null}</span>} FORALL (x: int): f(x) {'>'} 0</Stave>
        <Stave r={row.g} c={app > 0.5 ? C.dim : GEN}>{app > 0.5 ? '% % Why3 g\n% g(x: int) : int' : <><span style={{color: MARK}}>% Why3 g</span>{'\ng(x: int) : int'}</>}</Stave>
      </div>
      {note('eq', 0, MINE, <>1 · define it: add = …</>, S.on('left') ? 'left side regenerated, right side printed back as is' : 'a type, a function or a predicate')}
      {note('ren', 1, W.invalid, "don't rename the arguments", <>the keyword <M c={C.gold}>MACRO</M>, though, is kept</>)}
      {note('ax', 2, MINE, <>2 · <M>AXIOM</M> → <M>LEMMA</M> or <M>THEOREM</M></>, 'then prove it')}
      {note('ins', 3, MINE, '3 · insert anything', 'between generated chunks, blank lines around it')}
      {note('app', 4, LOST, "what can't be merged", 'goes to the end of the file, commented out')}
    </>
  );
};

// ---------------------------------------------------------------- S0503 Pause: the line that looked like a comment
export const S0503: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>{S.on('q') ? 'Regenerate. What do you get?' : 'Tidying the file'}</H>
      <Illus x={1620} y={140} />
      <In at="show" x={260} y={380} from="up">
        <Script s={46} lh={1.7} w={1400} padX={44} lines={[{t: '% Why3 f', who: S.on('del', 10) ? 'gone' : 'mark', strike: S.lin('del', 12), tag: S.on('del') ? <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: W.invalid, opacity: S.lin('del', 10, 8)}}>← deleted</span> : undefined},
          {t: <><span style={{color: GEN}}>f(x: int) : int</span><span style={{color: MINE}}> = x * x + 1</span></>}]} />
      </In>
      <Ring x={1560} y={790} r={80} />
    </>
  );
};

// ---------------------------------------------------------------- S0504 A double exposure
export const S0504: React.FC = () => {
  const S = useS();
  const dev = S.ease('two', 40), sep = S.ease('twice', 26);
  const ax = lerp(400, 130, sep), ay = lerp(390, 410, sep), bx = lerp(500, 1000, sep), by = lerp(530, 410, sep);
  const flag = S.sp('fresh', 2, {damping: 11}), crust = S.lin('user', 12), glow = S.lin('mark', 14);
  return (
    <>
      <H color={W.invalid}>Two declarations of f</H>
      <Illus x={1620} y={140} />
      {/* the developing tray */}
      <B x={70} y={264} w={1780} h={500} style={{background: 'linear-gradient(180deg, #3b1620, #26101a)', border: '12px solid #5f2a38', borderRadius: 26, opacity: S.lin(0, 12), boxShadow: 'inset 0 10px 40px rgba(0,0,0,0.6)'}} />
      <B x={110} y={286} style={{fontSize: 27, fontWeight: 700, color: '#d99aa6', opacity: S.lin(0, 12)}}>the regenerated file, developing</B>
      <div style={{position: 'absolute', left: ax, top: ay, width: 800, height: 200, boxSizing: 'border-box', background: rgba('#33291c', lerp(0.75, 1, sep)), border: `${3 + 6 * crust}px solid ${rgba(MINE, 0.55 + 0.45 * crust)}`, borderRadius: 14, opacity: dev, color: MINE, fontFamily: MONO, fontSize: 40, fontWeight: 700, padding: '26px 30px', whiteSpace: 'pre'}}>
        f(x: int) : int = x * x + 1
      </div>
      <B x={ax + 20} y={ay - 46} style={{fontSize: 32, fontWeight: 800, color: INK, background: MINE, borderRadius: 8, padding: '4px 16px', opacity: crust}}>user chunk</B>
      <div style={{position: 'absolute', left: bx, top: by, width: 780, height: 200, boxSizing: 'border-box', background: rgba('#123a27', lerp(0.72, 1, sep)), border: `4px solid ${MARK}`, borderRadius: 14, opacity: dev * 0.96, fontFamily: MONO, fontSize: 40, fontWeight: 700, lineHeight: 1.6, padding: '24px 30px', whiteSpace: 'pre', color: GEN}}>
        <span style={{color: MARK, background: rgba(MARK, 0.35 * glow), borderRadius: 6}}>% Why3 f</span>{'\n'}f(x: int) : int
      </div>
      {S.on('fresh') ? <B x={bx + 650} y={by - 84 + (1 - flag) * 50} style={{opacity: clamp01(flag * 2)}}><div style={{width: 8, height: 110, background: '#d9b98a', borderRadius: 4, position: 'absolute', left: 0, top: 0}} /><div style={{position: 'absolute', left: 8, top: 4, background: '#123a27', border: `3px solid ${MARK}`, borderRadius: '0 10px 10px 0', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: '#9be8bd', padding: '4px 14px', whiteSpace: 'nowrap'}}>fresh, bare</div></B> : null}
      {S.on('twice') ? (
        <>
          <Svg><g opacity={S.lin('twice', 10, 18)} stroke={W.invalid} strokeWidth={7} fill="none"><path d="M530,622 V684 H1390 V622" /></g></Svg>
          <B x={560} y={660} w={800} style={{textAlign: 'center', opacity: S.lin('twice', 10, 22)}}><span style={{background: '#26101a', border: `4px solid ${W.invalid}`, borderRadius: 12, color: W.invalid, fontSize: 36, fontWeight: 800, padding: '6px 24px'}}>✗ duplicate declaration of f</span></B>
        </>
      ) : null}
      <Lb at="mark" x={0} y={836} w={1920} center s={42} wt={800} c={MARK}><M>% Why3 f</M> is how Why3 recognizes its own chunk</Lb>
    </>
  );
};
