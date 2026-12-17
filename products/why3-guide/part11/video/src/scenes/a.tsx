// Chapters 0 and 1 (first half): opening, title, opening a session, a proof attempt, the session file, obsolete and detached.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, interpolate, CL, rnd} from '../kit';
import {colorKey} from '@remotion/effects/color-key';
import {Fx, Illus, Code, GoalChip, W, Lb, Note, ChipAt, Detached, Obsolete, lerp, clamp01, mix, useType, RingsSvg, RING_NAMES, MiniRings, RingIntro, Card2, lineMid} from './_shared';

// ---------------------------------------------------------------- S0001 A record that has to last
type Dot = {x: number; y: number; b: number; i: number};
const BR = 8;
const DOTS: Dot[] = (() => {
  const out: Dot[] = [];
  let i = 0;
  for (let b = 0; b < BR; b++) {
    const bx = 250 + b * 203;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) {
      if (r === 8 && c !== 1) continue;
      out.push({x: bx + (c - 1) * 40 + (r % 2 ? 10 : -10), y: 330 + r * 44, b, i: i++});
    }
  }
  return out;
})();
const SCATTER = new Set(DOTS.filter(d => d.b !== 2 && d.b !== 6 && rnd('sc' + d.i) < 0.07).map(d => d.i));
export const S0001: React.FC = () => {
  const S = useS();
  const TX0 = 160, TX1 = 1760, TY = 820;
  const ticks = [{x: 560, k: 'edit', t: 'edit'}, {x: 960, k: 'prover', t: 'prover 2.4 → 2.6'}, {x: 1360, k: 'upgrade', t: 'Why3 upgrade'}];
  // playhead position follows the ticks
  const ph = S.on('machine') ? lerp(1360, 1640, S.ease('machine', 30)) : S.on('upgrade') ? lerp(960, 1360, S.ease('upgrade', 24)) : S.on('prover') ? lerp(560, 960, S.ease('prover', 24)) : lerp(TX0, 560, S.ease('edit', 24));
  const amberOf = (d: Dot) => d.b === 2 ? S.lin('edit', 16, 10 + (d.i % 25)) : d.b === 6 ? S.lin('upgrade', 16, 10 + (d.i % 25)) : SCATTER.has(d.i) ? S.lin('prover', 12, 10 + (d.i % 7) * 3) : 0;
  const under = S.lin('record', 20);
  return (
    <>
      <Svg>
        {/* the project's root and branches */}
        <g opacity={S.lin('tree', 16)}>
          <circle cx={960} cy={200} r={16} fill={W.proved} />
          {Array.from({length: BR}, (_, b) => <line key={b} x1={960} y1={216} x2={250 + b * 203} y2={300} stroke={C.line} strokeWidth={3} />)}
        </g>
        {DOTS.map(d => {
          const o = S.lin('tree', 10, 4 + (d.i % 40) * 0.5);
          const a = amberOf(d);
          return (
            <g key={d.i} opacity={o}>
              <circle cx={d.x} cy={d.y} r={13} fill={mix(W.proved, W.unknown, a)} />
              {under > 0 ? <line x1={d.x - 14} y1={d.y + 20} x2={d.x - 14 + 28 * clamp01(under * 1.6 - (d.i % 30) / 60)} y2={d.y + 20} stroke={C.text} strokeWidth={2.5} opacity={0.8} /> : null}
            </g>
          );
        })}
        {/* the timeline */}
        <line x1={TX0} y1={TY} x2={TX1} y2={TY} stroke={C.slate} strokeWidth={4} opacity={S.lin('tree', 14, 10)} />
        {ticks.map(t => S.on(t.k) ? (
          <g key={t.k} opacity={S.lin(t.k, 10)}>
            <line x1={t.x} y1={TY - 16} x2={t.x} y2={TY + 16} stroke={C.gold} strokeWidth={4} />
            <text x={t.x} y={TY + 56} textAnchor="middle" fontFamily={t.k === 'prover' ? MONO : FONT} fontWeight={700} fontSize={28} fill={C.gold}>{t.t}</text>
          </g>
        ) : null)}
        <g opacity={S.lin('tree', 14, 10)} transform={`translate(${ph} ${TY})`}>
          <polygon points="-14,-34 14,-34 0,-12" fill={C.text} />
          <line x1={0} y1={-12} x2={0} y2={14} stroke={C.text} strokeWidth={3} />
        </g>
        {/* another machine, at the far end */}
        {S.on('machine') ? (
          <g opacity={S.lin('machine', 14, 10)} stroke={C.slate} strokeWidth={3} fill="none">
            <rect x={1650} y={866} width={70} height={44} rx={4} />
            <line x1={1638} y1={916} x2={1732} y2={916} />
            <rect x={1752} y={856} width={52} height={64} rx={4} />
            <line x1={1760} y1={872} x2={1796} y2={872} /><line x1={1760} y1={886} x2={1796} y2={886} />
          </g>
        ) : null}
      </Svg>
      <Lb at="machine" d={14} x={1560} y={930} s={24} c={C.dim} it wt={500}>months later, elsewhere</Lb>
      <Illus x={100} y={150} at="tree" d={6} />
      <Lb at="tree" d={8} x={100} y={196} s={26} c={C.dim} wt={500}>a project: about 200 goals</Lb>
      <Lb at="record" d={12} x={100} y={930} s={32} c={C.text} wt={700}>every attempt, written down</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const cues = ['session', 'replay', 'cmd', 'strat'];
  const draw = cues.map(k => S.ease(k, 24));
  const fill = cues.map(k => S.lin(k, 14, 10));
  const label = cues.map(k => S.lin(k, 14, 22));
  return (
    <>
      <In at="title" x={0} y={100} w={1920} from="fade"><T s={96} w={800} center>Proofs on Record</T></In>
      <In at="title" d={8} x={0} y={222} w={1920} from="fade"><T s={34} w={500} c={C.dim} center>Why3 sessions: what they keep, how to check them, and what fills them</T></In>
      <Svg><RingsSvg cx={960} cy={640} draw={draw} fill={fill} label={label} uid="title" /></Svg>
      <In at="title" d={20} x={100} y={880} from="fade">
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{display: 'flex', gap: 12}}><GoalChip name="proved" status="proved" size={24} /><GoalChip name="unknown or obsolete" status="unknown" size={24} /></div>
          <div style={{display: 'flex', gap: 12}}><GoalChip name="invalid" status="invalid" size={24} /><GoalChip name="timeout" status="timeout" size={24} /></div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Opening a session
export const S0101: React.FC = () => {
  const S = useS();
  const peel = S.ease('peel', 26);
  const fall = S.ease('peel', 30, 10);
  const swell = S.ease('peel', 24, 24);
  const slide = S.ease('xml', 24);
  const FX = 1400, FY = 640;     // filename centre
  const cw = 64 * 0.6;
  return (
    <>
      <RingIntro />
      <H color={W.proved} at="form">Opening a session</H>
      <In at="form" x={100} y={290}>
        <Code code={`$ why3 ide <session directory> [file …]`} lang="shell" size={34} title="the general form" />
      </In>
      <Lb at="created" x={360} y={420} s={26} c={W.proved} wt={700}>↑ created if missing</Lb>
      <Lb at="files" x={750} y={420} s={26} c={C.dim} wt={600}>↑ files added to the session</Lb>
      <In at="file" x={100} y={520}><Code code={`$ why3 ide max_sum.mlw`} lang="shell" size={34} tag="illustration" /></In>
      <Lb at="file" d={10} x={100} y={650} s={26} c={C.dim} wt={500} it>one argument, a file: the directory is its name, minus the extension</Lb>
      {/* the filename that sheds its extension and becomes a folder */}
      {S.on('file') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('file', 12, 14), color: C.text}}>
          <Svg>
            {swell > 0 ? (
              <g opacity={swell} transform={`translate(${FX} ${FY}) scale(${0.7 + 0.3 * swell})`}>
                <path d="M -260,-130 L -90,-130 L -60,-170 L 120,-170 L 120,-130 L 260,-130 L 260,150 L -260,150 Z" fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={5} strokeLinejoin="round" />
              </g>
            ) : null}
          </Svg>
          <div style={{position: 'absolute', left: FX - 7 * cw + 1.5 * cw * swell, top: FY - 40 - swell * 70, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: swell > 0.5 ? C.gold : C.text, whiteSpace: 'nowrap'}}>
            max_sum{swell > 0.5 ? '/' : ''}
          </div>
          {fall < 1 ? (
            <div style={{position: 'absolute', left: FX + fall * 60, top: FY - 40 + fall * 300, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text,
              transform: `rotate(${peel * 28 + fall * 50}deg)`, transformOrigin: '0% 100%', opacity: 1 - fall,
              background: peel > 0 ? rgba(C.slate, 0.18 * peel) : undefined, borderRadius: 8, padding: '0 6px'}}>.mlw</div>
          ) : null}
          {slide > 0 ? (
            <div style={{position: 'absolute', left: lerp(1700, FX - 200, slide), top: FY - 10, display: 'flex', alignItems: 'center', gap: 14, opacity: Math.min(1, slide * 2), color: C.text}}>
              <svg width={44} height={56}><path d="M2,2 L30,2 L42,14 L42,54 L2,54 Z" fill={rgba(W.proved, 0.2)} stroke={W.proved} strokeWidth={3} /><path d="M30,2 L30,14 L42,14" fill="none" stroke={W.proved} strokeWidth={3} /></svg>
              <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: W.proved}}>why3session.xml</span>
            </div>
          ) : null}
        </div>
      ) : null}
      <Lb at="xml" d={20} x={FX - 260} y={FY + 170} s={26} c={C.dim} wt={500}>the record: <span style={{fontFamily: MONO, color: C.text}}>max_sum/why3session.xml</span></Lb>
      <In at="opts" x={100} y={900} from="up">
        <div style={{fontFamily: FONT, fontSize: 30, color: C.text, fontWeight: 600}}>also takes: <span style={{fontFamily: MONO, color: C.gold}}>why3 prove</span>'s options + the options common to every command</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0102 What one proof attempt records
const Sheet: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; o?: number}> = ({x, y, w, h, children, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, background: 'linear-gradient(160deg, #efe6d2, #e2d6bc)', borderRadius: 6,
    boxShadow: '0 18px 40px rgba(0,0,0,0.5)', color: '#2a2418'}}>{children}</div>
);
const Field: React.FC<{k: string; v: React.ReactNode; o: number; lit?: number}> = ({k, v, o, lit = 0}) => (
  <div style={{opacity: o, display: 'flex', gap: 10, fontFamily: FONT, fontSize: 25, lineHeight: 1.35, color: '#2a2418', background: lit ? `rgba(224,168,74,${0.45 * lit})` : undefined, borderRadius: 4, padding: '0 4px'}}>
    <span style={{fontWeight: 700, minWidth: 158}}>{k}</span><span style={{fontFamily: MONO, fontSize: 24}}>{v}</span>
  </div>
);
const Specimen: React.FC<{goal: string; prover: string}> = ({goal, prover}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 18px', background: '#1b2444', borderRadius: 12, border: `2px solid ${C.line}`, color: C.text}}>
    <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>{goal}</span>
    <GoalChip name={prover} status="proved" size={26} />
  </div>
);
const Tape: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 70, height: 26, background: 'rgba(240,232,200,0.75)', transform: `rotate(${r}deg)`, boxShadow: '0 1px 3px rgba(0,0,0,0.25)'}} />
);
export const S0102: React.FC = () => {
  const S = useS();
  const lift = S.ease('lift', 30, 6);
  const sheetO = S.lin('lift', 14, 20);
  const treeO = 1 - S.lin('lift', 14, 22);
  const s2 = S.ease('two', 26);
  const lit = S.on('dev', 18) ? 1 : 0;
  const SX = 100, SY = 250, SW = 800, SH = 470;
  // the specimen row: from the sketched tree onto the sheet
  const rx = lerp(260, SX + 60, lift), ry = lerp(520, SY + 70, lift);
  return (
    <>
      <H color={W.proved} at="lift">One proof attempt</H>
      <MiniRings />
      {treeO > 0 ? (
        <Svg>
          <g opacity={S.lin('lift', 10) * treeO} stroke={C.dim} strokeWidth={3} fill="none" strokeDasharray="7 6">
            <path d="M200,300 L200,640 M200,360 L250,360 M200,440 L250,440 M200,520 L250,520 M200,600 L250,600" />
          </g>
          <g opacity={S.lin('lift', 10) * treeO} fontFamily={MONO} fontSize={28} fill={C.dim}>
            <text x={170} y={290}>HelloProof</text><text x={260} y={370}>G1</text><text x={260} y={450}>G2</text><text x={260} y={610}>…</text>
          </g>
        </Svg>
      ) : null}
      <Sheet x={SX} y={SY} w={SW} h={SH} o={sheetO}>
        <Tape x={40} y={46} r={-8} /><Tape x={490} y={46} r={7} />
        <div style={{position: 'absolute', right: 24, bottom: 24, width: 520, border: '2px solid #5a4a30', background: '#f7f1e2', padding: '10px 16px', boxSizing: 'border-box'}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#2a2418', borderBottom: '2px solid #5a4a30', marginBottom: 6}}>one proof attempt</div>
          <Field k="prover" v="Alt-Ergo" o={S.lin('name', 10)} />
          <Field k="version" v="2.1.0" o={S.lin('name', 10, 8)} />
          <Field k="alternative" v="—" o={S.lin('name', 10, 16)} />
          <Field k="time limit" v="5 s" o={S.lin('time', 10)} />
          <Field k="memory limit" v="1000 MB" o={S.lin('mem', 10)} />
          <Field k="result" v="Valid · 0.00 s" o={S.lin('result', 10)} />
        </div>
      </Sheet>
      {S.on('lift') ? <div style={{position: 'absolute', left: rx, top: ry, transform: `rotate(${-3 * lift}deg)`, color: C.text}}><Specimen goal="G3" prover="Alt-Ergo" /></div> : null}
      {s2 > 0 ? (
        <Sheet x={lerp(1920, 1000, s2)} y={SY} w={SW} h={SH}>
          <Tape x={40} y={46} r={6} /><Tape x={490} y={46} r={-6} />
          <div style={{position: 'absolute', left: 60, top: 70, transform: 'rotate(-3deg)', color: C.text}}><Specimen goal="G3" prover="CVC4" /></div>
          <div style={{position: 'absolute', right: 24, bottom: 24, width: 520, border: '2px solid #5a4a30', background: '#f7f1e2', padding: '10px 16px', boxSizing: 'border-box'}}>
            <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#2a2418', borderBottom: '2px solid #5a4a30', marginBottom: 6}}>one proof attempt</div>
            <Field k="prover" v="CVC4" o={1} />
            <Field k="version" v="1.5" o={1} />
            <Field k="alternative" v="cvc4-dev" o={1} lit={lit} />
            <Field k="time limit" v="5 s" o={1} />
            <Field k="memory limit" v="1000 MB" o={1} />
            <Field k="result" v="Valid · 0.01 s" o={1} />
          </div>
        </Sheet>
      ) : null}
      <Illus x={SX} y={SY - 48} at="lift" d={20} />
      <In at="dev" x={100} y={790}>
        <Code code={`$ why3 config add-prover CVC4 /usr/local/bin/cvc4-dev cvc4-dev`} lang="shell" size={34} tag="example" />
      </In>
      {lit ? <div style={{position: 'absolute', left: 100 + 26 + 2 + 54 * 34 * 0.6 - 6, top: 790 + 18 + 2 + 34 + 10 - 4, width: 8 * 34 * 0.6 + 12, height: 34 * 1.38 + 6, borderRadius: 8,
        border: `3px solid ${W.unknown}`, background: rgba(W.unknown, 0.15), opacity: S.lin('dev', 10, 18)}} /> : null}
      <Lb at="two" d={20} x={1000} y={740} s={26} c={C.dim} it wt={500}>two versions of one prover, side by side</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0103 The file underneath
const XML = `<why3session shape_version="6">
<prover id="0" name="Alt-Ergo" version="2.1.0"/>
<file format="why">
 <theory name="HelloProof">
  <goal name="G1" proved="true">
   <proof prover="0"><result status="valid" time="0.00"/></proof>
  </goal>
  <goal name="G2" proved="false">
   <transf name="split_goal_right"> … </transf>
  </goal> …`;
type XNode = {k: string; t: string; line: number; col: number; len: number; x: number; y: number; cue: string; d: number};
const XS = 24, XCX = 80, XCY = 250;
const XNODES: XNode[] = [
  {k: 'session', t: 'why3session', line: 1, col: 0, len: 12, x: 1470, y: 290, cue: 'session', d: 0},
  {k: 'prover', t: 'prover', line: 2, col: 0, len: 7, x: 1260, y: 410, cue: 'session', d: 12},
  {k: 'file', t: 'file', line: 3, col: 0, len: 5, x: 1680, y: 410, cue: 'session', d: 24},
  {k: 'theory', t: 'theory', line: 4, col: 1, len: 7, x: 1680, y: 520, cue: 'file', d: 0},
  {k: 'goal', t: 'goal', line: 5, col: 2, len: 5, x: 1680, y: 630, cue: 'file', d: 14},
  {k: 'proof', t: 'proof', line: 6, col: 3, len: 6, x: 1440, y: 750, cue: 'goal', d: 0},
  {k: 'transf', t: 'transf', line: 9, col: 3, len: 7, x: 1720, y: 750, cue: 'goal', d: 12},
  {k: 'goal2', t: 'goal', line: 9, col: 36, len: 1, x: 1720, y: 870, cue: 'transf', d: 0},
];
const XEDGES: [string, string][] = [['session', 'prover'], ['session', 'file'], ['file', 'theory'], ['theory', 'goal'], ['goal', 'proof'], ['goal', 'transf'], ['transf', 'goal2']];
const NW = 190, NH = 54;
const STATUSES = ['valid', 'invalid', 'unknown', 'timeout', 'outofmemory', 'steplimitexceeded', 'failure', 'highfailure'];
export const S0103: React.FC = () => {
  const S = useS();
  const cw = XS * 0.6;
  const holeOf = (n: XNode) => ({x: XCX + 28 + n.col * cw - 4, y: XCY + lineMid(n.line, XS, true) - XS * 0.75, w: n.len * cw + 8, h: XS * 1.5});
  const nodeById = (k: string) => XNODES.find(n => n.k === k)!;
  const shapeLock = S.ease('match', 24, 10);
  return (
    <>
      <H color={W.proved} at="xml">The file underneath</H>
      <MiniRings />
      <In at="xml" x={XCX} y={XCY} from="fade"><Card2 code={XML} kind="xml" size={XS} title="why3session.xml" tag="illustration" show={S.lin('xml', 60, 6)} /></In>
      <Lb at="xml" d={30} x={XCX} y={XCY + 428} s={24} c={C.dim} it wt={500}>following the session file's published structure · file: hello_proof.why (G1, G2, G3)</Lb>
      <Svg>
        {/* holes left in the card */}
        {XNODES.map(n => S.on(n.cue, n.d) ? (() => { const h = holeOf(n); return (
          <rect key={'h' + n.k} x={h.x} y={h.y} width={h.w} height={h.h} rx={6} fill={rgba('#000000', 0.45 * S.lin(n.cue, 8, n.d))} stroke={W.proved} strokeWidth={2} strokeDasharray="5 4" />
        ); })() : null)}
        {/* tree edges */}
        {XEDGES.map(([a, b]) => {
          const A = nodeById(a), B = nodeById(b);
          return <Arrow key={a + b} x1={A.x} y1={A.y + NH / 2} x2={B.x} y2={B.y - NH / 2 - 2} at={B.cue} d={B.d + 16} color={C.line} w={4} head={false} />;
        })}
        {S.on('deep') ? <Arrow x1={1720 + NW / 2 + 6} y1={870} x2={1680 + NW / 2 + 6} y2={640} at="deep" bend={70} color={W.proved} w={4} dash /> : null}
      </Svg>
      <Lb at="deep" d={10} x={1180} y={940} s={24} c={W.proved} it wt={600}>transf → goal → transf → … as deep as you split</Lb>
      {XNODES.map(n => {
        if (!S.on(n.cue, n.d)) return null;
        const h = holeOf(n);
        const p = S.ease(n.cue, 22, n.d + 4);
        const x = lerp(h.x, n.x - NW / 2, p), y = lerp(h.y, n.y - NH / 2, p);
        const w = lerp(h.w, NW, p), hh = lerp(h.h, NH, p);
        return (
          <div key={n.k} style={{position: 'absolute', left: x, top: y, width: w, height: hh, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${W.proved}`,
            background: '#16301f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: n.k === 'session' ? XS : lerp(XS, 28, p), color: W.proved,
            boxShadow: `0 ${8 * p}px ${20 * p}px rgba(0,0,0,0.5)`, overflow: 'hidden', whiteSpace: 'nowrap'}}>{p > 0.4 ? n.t : ''}</div>
        );
      })}
      {/* eight statuses */}
      <In at="eight" x={XCX} y={790} from="up">
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: '10px 12px', width: 1000}}>
          {STATUSES.map((s, i) => (
            <div key={s} style={{fontFamily: MONO, fontSize: 24, color: C.text, padding: '4px 10px', borderRadius: 8, textAlign: 'center',
              border: `2px solid ${s === 'steplimitexceeded' ? W.unknown : C.line}`, background: s === 'steplimitexceeded' ? rgba(W.unknown, 0.15 * S.lin('eight', 10, 30)) : '#121a33',
              opacity: S.lin('eight', 8, i * 3)}}>{s}</div>
          ))}
        </div>
      </In>
      <Lb at="eight" d={2} x={XCX} y={742} s={26} c={C.dim} wt={700}>result status: one of eight</Lb>
      {/* the shape: a fingerprint silhouette on the goal node */}
      {S.on('shape') ? (
        <Svg>
          <g opacity={S.lin('shape', 12)} transform={`translate(${1680 - NW / 2 - 50} 630)`}>
            <path d="M-22,10 C-22,-20 22,-20 22,4 C22,20 4,22 0,10 C-4,0 8,-4 10,6" fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
            <path d="M-14,14 C-14,-10 14,-10 14,4" fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
          </g>
          {S.on('match') ? (
            <g opacity={S.lin('match', 10)} transform={`translate(${1680 - NW / 2 - 50 - (1 - shapeLock) * 90} ${630 - (1 - shapeLock) * 60})`}>
              <path d="M-22,10 C-22,-20 22,-20 22,4 C22,20 4,22 0,10 C-4,0 8,-4 10,6" fill="none" stroke={C.teal} strokeWidth={4} strokeLinecap="round" strokeDasharray="6 4" />
              <path d="M-14,14 C-14,-10 14,-10 14,4" fill="none" stroke={C.teal} strokeWidth={4} strokeLinecap="round" strokeDasharray="6 4" />
            </g>
          ) : null}
          {shapeLock >= 1 ? <circle cx={1680 - NW / 2 - 50} cy={630} r={34} fill="none" stroke={W.proved} strokeWidth={3} /> : null}
        </Svg>
      ) : null}
      <Lb at="shape" d={8} x={1508} y={672} s={24} c={C.gold} wt={700}>shape</Lb>
      <Lb at="match" d={20} x={1180} y={990} s={24} c={C.teal} wt={600}>after an edit: new goal ↔ old goal, by shape</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Obsolete and detached
const KEY = '#2fb85e';
export const S0104: React.FC = () => {
  const S = useS();
  const tok = S.on('obs', 10);
  const det = S.on('det');
  const key = S.lin('det', 20, 6);         // keying: backdrop first, then the row
  const fade = S.lin('det', 24, 18);       // the goal row's own colours drift into the key colour
  const drift = S.ease('tray', 30);
  const copy = S.ease('paste', 28);
  // the left attempt: hangs where it was, then drifts into the tray
  const ax = lerp(150, 170, drift), ay = lerp(470, 848, drift);
  return (
    <>
      <H color={W.proved} at="rows">Obsolete and detached</H>
      <MiniRings />
      {/* the two source lines */}
      <Illus x={100} y={212} at="rows" d={6} />
      <In at="rows" x={100} y={260}>
        {/* the lemma leaves the source when its goal disappears */}
        <div style={{position: 'relative', opacity: 1 - 0.6 * fade}}>
          <Code code={`lemma L : forall x: int. x + 0 = x`} size={28} w={780} />
          <div style={{position: 'absolute', left: 24, top: 38, height: 4, width: 580 * fade, background: W.invalid}} />
        </div>
      </In>
      <In at="rows" d={6} x={1000} y={260}>
        <div style={{position: 'relative'}}>
          <Code code={tok ? `goal G : forall x: int. 1 * x = x` : `goal G : forall x: int. x * 1 = x`} size={28} w={780} hl={tok ? [1] : []} hlColor={W.unknown} />
        </div>
      </In>
      {/* the lemma's row, on a green backdrop, inside the keyer */}
      <Fx x={100} y={380} w={780} h={170} effects={det ? [colorKey({keyColor: KEY, similarity: 0.05 + 0.9 * key, smoothness: 0.1, spillSuppression: 0})] : []} style={{opacity: S.lin('rows', 12, 10)}}>
        <div style={{position: 'absolute', inset: 0, background: mix('#16301f', KEY, S.lin('det', 16, -22)), borderRadius: 0}} />
        <div style={{position: 'absolute', left: 30, top: 22, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: mix('#eef2ff', KEY, fade)}}>lemma L</div>      </Fx>
      {/* the attempt, which survives the keying */}
      {S.on('rows') ? (
        <div style={{position: 'absolute', left: ax, top: ay, opacity: S.lin('rows', 12, 10), color: C.text}}>
          {det && S.on('det', 20) ? <Detached name="Alt-Ergo" size={28} /> : <GoalChip name="Alt-Ergo" status="proved" size={28} />}
        </div>
      ) : null}
      {/* goal G's row: stays, flips to obsolete */}
      <In at="rows" d={10} x={1000} y={380} from="fade">
        <div style={{width: 780, height: 170, boxSizing: 'border-box', borderRadius: 0, background: '#16301f', border: `2px solid ${rgba(W.proved, 0.5)}`, padding: '22px 30px', color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>goal G</div>
          <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 14}}>
            {tok ? <Obsolete name="Z3" size={28} /> : <GoalChip name="Z3" status="proved" size={28} />}
          </div>
        </div>
      </In>
      <Lb at="obs" d={14} x={1000} y={570} w={800} s={26} c={W.unknown} wt={600}>ran on an earlier version of this task: kept, replay before trusting it</Lb>
      <Lb at="start" x={1000} y={650} w={800} s={24} c={C.dim} it wt={500}>at start-up every goal is rebuilt from the session and compared, so attempts often turn obsolete</Lb>
      <Lb at="det" d={30} x={100} y={570} w={780} s={26} c={W.timeout} wt={600}>attached to no task: the goal is gone, or the file failed to parse or type</Lb>
      {/* the tray */}
      <In at="tray" x={100} y={820} from="up">
        <div style={{width: 520, height: 120, boxSizing: 'border-box', borderRadius: '0 0 22px 22px', border: `3px solid ${W.timeout}`, borderTop: 'none', background: rgba(W.timeout, 0.08)}} />
      </In>
      <Lb at="tray" d={6} x={100} y={950} s={26} c={W.timeout} wt={700}>detached: kept until removed (or cleaned)</Lb>
      {/* paste: a copy goes under a new goal row */}
      <In at="paste" x={1000} y={790} from="left">
        <div style={{width: 780, boxSizing: 'border-box', background: '#16301f', border: `2px solid ${rgba(W.proved, 0.5)}`, padding: '16px 30px', color: C.text, height: 150}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text}}>lemma L'</div>
        </div>
      </In>
      {copy > 0 ? (
        <div style={{position: 'absolute', left: lerp(170, 1030, copy), top: lerp(848, 870, copy) - Math.sin(Math.PI * copy) * 160, color: C.text}}>
          <GoalChip name="Alt-Ergo" status="pending" size={28} />
        </div>
      ) : null}
      <Lb at="paste" d={30} x={1400} y={884} s={24} c={C.dim} it wt={500}>copy · paste</Lb>
    </>
  );
};
