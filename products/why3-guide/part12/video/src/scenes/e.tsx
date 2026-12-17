// Chapters 5 and 6: counterexamples as data; close.
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus, Code, W, B, Lb, Ladder, MiniLadder, M, lerp, PAPER, INK} from './_shared';
import {CE} from '../model';

// ---------------------------------------------------------------- S0501 A tiered cake
const TIERS: {k: string; n: string; keys: string; c: string; w: number}[] = [
  {k: 'file', n: 'file', keys: 'filename   model', c: '#e9b8c4', w: 1120},
  {k: 'line', n: 'line', keys: 'line   is_vc_line   model_elements', c: '#f0d7a0', w: 980},
  {k: 'elem', n: 'element', keys: 'lsymbol  location  kind  attrs  value', c: '#bfe0c4', w: 850},
  {k: 'value', n: 'value', keys: 'value_concrete_term\nvalue_term   value_type', c: '#c9c4ee', w: 640},
];
export const S0501: React.FC = () => {
  const S = useS();
  const CX = 660, base = 940, th = 152;
  const fx = {x: 80, y: 250, w: 1180, h: 740};
  const relief = TIERS.reduce((m, t) => Math.max(m, S.lin(t.k, 24, 8)), 0);
  return (
    <>
      <H color={C.gold}>The shape of the JSON</H>
      <MiniLadder i={3} />
      <Lb at="json" out="layers" x={100} y={300} s={40} c={C.text} wt={700}>counterexamples, exported as JSON, with a published schema</Lb>
      <In at="flag" out="layers" x={100} y={390} from="up"><Code lang="shell" code={'$ why3 prove --json … file.mlw'} size={36} w={900} tag="illustration" title="print the output as JSON" /></In>
      <Fx x={fx.x} y={fx.y} w={fx.w} h={fx.h} effects={relief > 0 ? [emboss({amount: 0.75 * relief, size: 30, lineWidth: 8, depth: 0.8})] : []}>
        <svg width={fx.w} height={fx.h} style={{position: 'absolute', left: 0, top: 0}}>
          <ellipse cx={CX - fx.x} cy={base - fx.y + 6} rx={576} ry={32} fill="#8e9ab8" opacity={S.lin('layers', 12)} />
          {TIERS.map((t, i) => {
            const p = S.sp(t.k, 0, {damping: 13}); if (!S.on(t.k)) return null;
            const x = CX - fx.x - t.w / 2, y = base - fx.y - (i + 1) * th - (1 - p) * 120;
            const n = Math.round(t.w / 70), sw = t.w / n;
            return (
              <g key={t.k} opacity={Math.min(1, p * 2)}>
                <rect x={x} y={y} width={t.w} height={th} rx={18} fill={t.c} />
                <path d={`M${x},${y + 26} ` + Array.from({length: n}, (_, k) => `q${sw / 2},${k % 2 ? 30 : 42} ${sw},0`).join(' ') + ` V${y + 14} q0,-14 -14,-14 H${x + 14} q-14,0 -14,14 Z`} fill="#fffaf0" />
              </g>
            );
          })}
        </svg>
      </Fx>
      {TIERS.map((t, i) => {
        const y = base - (i + 1) * th + 46, lines = t.keys.split('\n');
        return (
          <In key={t.k} at={t.k} d={10} x={CX - t.w / 2 + 20} y={y} w={t.w - 40} h={th - 52} from="fade">
            <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: INK}}>
              <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: '#5a2b3a', background: t.c, padding: '0 8px', borderRadius: 8}}>{t.n}</span>
              <span style={{fontFamily: MONO, fontWeight: 700, fontSize: i === 3 ? 28 : 29, color: INK, whiteSpace: 'pre', lineHeight: 1.3, background: t.c, padding: '0 8px', borderRadius: 8}}>{lines.join('\n')}</span>
            </div>
          </In>
        );
      })}
      <Illus x={110} y={300} at="layers" d={10} />
      {S.on('line') ? <Lb at="line" d={10} x={1290} y={base - 2 * th + 40} w={560} s={30} c={C.slate}><M c={W.unknown}>line</M> is a string;<br />lines are sorted</Lb> : null}
      <Lb at="file" d={10} x={1290} y={base - th + 52} w={560} s={30} c={C.slate}>one entry per file</Lb>
      <In at="value" d={14} x={1270} y={262} w={590} from="right">
        <div style={{background: rgba('#c9c4ee', 0.1), border: `3px solid ${rgba('#c9c4ee', 0.6)}`, borderRadius: 18, padding: '16px 24px', color: C.text, fontFamily: FONT}}>
          <div style={{fontSize: 28, fontWeight: 800, color: '#c9c4ee', marginBottom: 8}}>a concrete term can be</div>
          <div style={{display: 'flex', gap: 24, fontFamily: MONO, fontSize: 25, lineHeight: 1.32, color: C.text}}>
            <div>Integer<br />Real<br />Fraction<br />BitVector<br />Float<br />Boolean<br />String</div>
            <div>FunctionLiteral<br />Record<br />Proj<br />Var<br />Apply<br />If</div><div>Epsilon<br />Quant<br />Binop<br />Not<br />Function</div>
          </div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 A jeweller's sorting tray
const SRC = ['use int.Int', 'use map.Map', 'let ghost test_map (ghost x : (map int int)) : map int int', '  ensures { result[0] <> result[1] }', ' =', '   Map.set x 0 3'];
const CELLS = [
  {k: 'l3', n: 3, code: '{ "line": "3", "is_vc_line": false,\n  "model_elements": [ { … x … } ] },', c: C.teal},
  {k: 'l4', n: 4, code: '{ "line": "4", "is_vc_line": true,\n  "model_elements": [ { … result … } ] },', c: W.proved},
  {k: 'l6', n: 6, code: '{ "line": "6", "is_vc_line": false,\n  "model_elements": [ { … result … } ] }', c: C.violet},
];
export const S0502: React.FC = () => {
  const S = useS();
  const cy = (i: number) => 440 + i * 182, ly = (n: number) => 430 + (n - 1) * 50;
  const vc = S.lin('vc', 12);
  return (
    <>
      <H color={C.gold}>The map example, as JSON</H>
      <Illus x={1600} y={140} />
      <B x={70} y={240} w={830} h={750} style={{background: '#5f4226', border: '6px solid #3a2815', borderRadius: 20, boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)'}} />
      <In at="tray" x={96} y={262} w={778} from="fade"><Code lang="json" code={'[ { "filename": "test_map.mlw",\n    "model": ['} size={28} style={{borderColor: S.on('file') && !S.on('l3') ? W.unknown : '#2a1c10', background: '#141a30'}} /></In>
      <Lb at="file" out="l3" x={640} y={340} s={28} c={W.unknown} wt={800}>one file</Lb>
      {CELLS.map((c, i) => {
        const on = S.on(c.k), yes = c.n === 4;
        return (
          <B key={c.n} x={110} y={cy(i) - 30} w={750} h={164} style={{background: '#3a2815', borderRadius: 14, border: `4px solid ${on ? rgba(c.c, yes ? 1 : 0.9 - 0.5 * vc) : '#2a1c10'}`, opacity: on ? (yes ? 1 : 1 - 0.45 * vc) : 0.25}}>
            <div style={{position: 'absolute', left: 14, top: 4, fontSize: 26, fontWeight: 800, color: on ? c.c : C.dim}}>line {c.n}</div>
            {on ? <div style={{position: 'absolute', left: 8, right: 8, top: 40, color: C.text}}><Code lang="json" code={c.code} size={28} style={{background: '#141a30', padding: '14px 14px', borderColor: '#2a1c10'}} />
              {c.n === 4 && vc > 0 ? <div style={{position: 'absolute', left: 16 + 29 * 16.8 - 6, top: 16, height: 38, width: 4 * 16.8 + 12, borderRadius: 8, border: `4px solid ${W.proved}`, background: rgba(W.proved, 0.25), opacity: vc}} /> : null}
              {S.on('str') && !S.on('vc') ? <div style={{position: 'absolute', left: 16 + 10 * 16.8 - 5, top: 16, height: 38, width: 3 * 16.8 + 10, borderRadius: 8, border: `4px solid ${W.unknown}`, opacity: S.lin('str', 10)}} /> : null}</div> : null}
          </B>
        );
      })}
      <B x={120} y={944} style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, whiteSpace: 'pre', color: PAPER}}>{'] } ]'}</B>
      <B x={980} y={360} style={{fontFamily: FONT, fontSize: 28, color: C.dim, fontStyle: 'italic'}}><M>test_map.mlw</M>, lines as numbered here</B>
      <B x={980} y={410} w={880} h={326} style={{background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 14}}>
        {SRC.map((t, i) => {
          const cell = CELLS.find(c => c.n === i + 1), on = cell && S.on(cell.k), lit = on && (!S.on('vc') || cell!.n === 4);
          return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 12 + i * 50, height: 50, display: 'flex', alignItems: 'center', background: lit ? rgba(cell!.c, 0.2) : undefined, color: C.text}}>
            <span style={{width: 46, textAlign: 'right', fontFamily: MONO, fontSize: 24, color: lit ? cell!.c : C.dim, fontWeight: 700}}>{i + 1}</span>
            <div style={{marginLeft: -8, color: C.text}}><Code code={t} size={22.5} style={{background: 'transparent', border: 'none', padding: '0 26px'}} /></div></div>;
        })}
      </B>
      <Svg>{CELLS.map((c, i) => { const p = S.ease(c.k, 18, 8); if (p <= 0) return null; const ya = cy(i) + 50, yb = ly(c.n) + 17;
        return <g key={c.n} opacity={c.n === 4 ? 1 : 1 - 0.7 * vc}><path d={`M864,${ya} C930,${ya} 910,${yb} 980,${yb}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={c.c} strokeWidth={6} /><circle cx={864} cy={ya} r={9} fill={c.c} /></g>; })}</Svg>
      <Lb at="str" x={980} y={790} w={880} s={34} c={W.unknown} wt={700}>line numbers are strings, in quotes</Lb>
      <Lb at="vc" x={980} y={850} w={880} s={34} c={W.proved} wt={800}><M>is_vc_line</M>: the goal comes from this line</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0503 A ship's porthole
const TRAY = `[ { "filename": "test_map.mlw",
    "model": [
      { "line": "3", "is_vc_line": false,
        "model_elements": [ { … x … } ] },
      { "line": "4", "is_vc_line": true,
        "model_elements": [ { … result … } ] },
      { "line": "6", "is_vc_line": false,
        "model_elements": [ { … result … } ] } ] } ]`;
const ELEM = `{ "lsymbol": { "name": "x" },
  "location": { "file-name": "test_map.mlw",
    "start-line": 3, "start-char": 26,
    "end-line": 3, "end-char": 27 },
  "value": {
    "value_type": { "Tyapp": { "ty_symbol": "map", "ty_args": [ … ] } },
    "value_concrete_term": { "type": "FunctionLiteral", "val": {
      "funliteral_elts": [ { "indice": 1, "value": 3 } ],
      "funliteral_others": 0 } } } }`;
export const S0503: React.FC = () => {
  const S = useS();
  const FW = 1480, FH = 500, fx = 220, fy = 240;
  const opened = S.on('elem', 6);
  const r = opened ? lerp(215, 1100, S.ease('elem', 34, 6)) : lerp(1100, 215, S.ease('find', 40, 4));
  const cx = 880, cy = 260; // the words "is_vc_line": true on the tray's fifth line
  const ring = Math.max(0, Math.min(1, (330 - r) / 70));
  const hl = S.on('others') ? [9] : S.on('fl') ? [7, 8] : S.on('tag') ? [7] : S.on('conc') ? [7] : S.on('val') ? [5, 6] : S.on('loc') ? [2, 3, 4] : S.on('name') ? [1] : [];
  return (
    <>
      <H color={C.gold}>Reading one element</H>
      <Illus x={1600} y={140} />
      <B x={fx} y={fy} w={FW} h={FH}>
        <div style={{position: 'absolute', inset: 0, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 16, overflow: 'hidden', color: C.text}}>
          {opened ? <Code lang="json" code={ELEM} size={32} w={FW} hl={hl} dimOthers title={'the element for x'} tag="illustration" style={{height: FH, border: 'none'}} />
            : <Code lang="json" code={TRAY} size={35} w={FW} hl={S.on('find') ? [5] : []} hlColor={W.proved} style={{height: FH, paddingLeft: 250, paddingTop: 42, border: 'none'}} />}
        </div>
      </B>
      {/* irisWipe cuts a hole, so it works on the hull plate in front: the iris is the porthole's opening */}
      {S.on('find') && r < 1090 ? (
        <Fx x={fx} y={fy} w={FW} h={FH} effects={[irisWipe({center: [cx / FW, cy / FH], points: 64, outerRadius: r, feather: 2})]}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#2b3658,#1b2442)', borderRadius: 16, color: C.text}}>
            {Array.from({length: 18}, (_, i) => [24, FH - 44].map(y => <div key={i + '-' + y} style={{position: 'absolute', left: 34 + i * 82, top: y, width: 18, height: 18, borderRadius: 9, background: '#4a5986'}} />))}
          </div>
        </Fx>
      ) : null}
      {S.on('find') && ring > 0 ? (
        <Svg style={{opacity: ring}}>
          <circle cx={fx + cx} cy={fy + cy} r={r + 24} fill="none" stroke="#b98e3e" strokeWidth={50} /><circle cx={fx + cx} cy={fy + cy} r={r + 47} fill="none" stroke="#6b4f1c" strokeWidth={6} /><circle cx={fx + cx} cy={fy + cy} r={r + 2} fill="none" stroke="#f1d28a" strokeWidth={6} />
          {Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4 + 0.39; return <circle key={i} cx={fx + cx + (r + 25) * Math.cos(a)} cy={fy + cy + (r + 25) * Math.sin(a)} r={11} fill="#6b4f1c" />; })}
        </Svg>
      ) : null}
      <Lb at="find" d={20} out="elem" x={0} y={776} w={1920} center s={36} c={W.proved} wt={800}>the failing goal comes from line 4</Lb>
      <Lb at="name" out="loc" x={fx} y={776} w={FW} center s={34} c={W.unknown} wt={700}>the variable</Lb>
      <Lb at="loc" out="val" x={fx} y={776} w={FW} center s={34} c={W.unknown} wt={700}>where it is, or <M>"NO_LOC"</M></Lb>
      <Lb at="val" out="conc" x={fx} y={776} w={FW} center s={34} c={W.unknown} wt={700}>type, logical term, concrete term</Lb>
      <Lb at="conc" out="fl" x={fx} y={776} w={FW} center s={34} c={W.unknown} wt={700}>the concrete term: a <M>type</M> tag and a <M>val</M></Lb>
      <Lb at="fl" out="ints" x={fx} y={776} w={FW} center s={40} mono c={W.unknown} wt={700}>x = [|1 =&gt; 3; _ =&gt; 0|]</Lb>
      <In at="ints" x={fx} y={766} w={FW} from="down"><Code lang="json" code={'{ "type": "Integer", "val": { "int_value": "3", "int_verbatim": "3" } }'} size={32} title="an integer, in full" tag="illustration" /></In>
      <Lb at="val" d={10} x={0} y={930} w={1920} center s={28} c={C.dim} it><M>value_term</M>, <M>kind</M> and <M>attrs</M> are also present; integers are shown in short here</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0504 Pattern pieces whose notches miss
const TIS = '#e9d9b6', TINK = '#3a2f16';
export const S0504: React.FC = () => {
  const S = useS();
  const j = S.ease('rejects', 24);
  const xa = lerp(90, 180, j), xb = lerp(1060, 955, j), ty = 254, th = 236;
  const edgeA = (x: number) => `M${x},${ty} H${x + 770} v50 l34,18 l-34,18 v${th - 86} H${x} Z`;       // one tab, high
  const edgeB = (x: number) => `M${x},${ty} H${x + 770} V${ty + th} H${x} v-54 l34,-18 l-34,-18 Z`;     // its notch, low
  const dot = S.ease('whole', 34);
  return (
    <>
      <H color={W.invalid}>Two slips in the schema</H>
      <Illus x={1600} y={140} />
      <Svg>
        {S.on('props') ? <g opacity={S.lin('props', 12)}><path d={edgeB(xb)} fill={TIS} stroke="#a58a4d" strokeWidth={4} strokeLinejoin="round" /><path d={`M${xb + 44},${ty + 20} H${xb + 748} V${ty + th - 20} H${xb + 44} Z`} fill="none" stroke="#a58a4d" strokeWidth={3} strokeDasharray="14 10" /></g> : null}
        {S.on('req') ? <g opacity={S.lin('req', 12)}><path d={edgeA(xa)} fill={TIS} stroke="#a58a4d" strokeWidth={4} strokeLinejoin="round" /><path d={`M${xa + 22},${ty + 20} H${xa + 742} V${ty + th - 20} H${xa + 22} Z`} fill="none" stroke="#a58a4d" strokeWidth={3} strokeDasharray="14 10" /></g> : null}
      </Svg>
      <Lb at="req" x={xa + 50} y={ty + 40} w={660} s={32} mono c={TINK} wt={700}>required:<br />[ "array_elts",<br />{'\u00a0\u00a0'}"array_others" ]</Lb>
      <Lb at="props" x={xb + 72} y={ty + 40} w={660} s={32} mono c={TINK} wt={700}>properties:<br />funliteral_elts,<br />funliteral_others</Lb>
      <Lb at="rejects" d={20} x={926} y={ty + 78} s={72} c={W.invalid} wt={800} from="pop" style={{lineHeight: 1, textShadow: `0 0 14px ${C.bg}, 0 0 14px ${C.bg}, 0 0 4px ${C.bg}`}}>✗</Lb>
      <Lb at="rejects" d={26} x={100} y={ty + th + 18} w={1720} center s={30} c={W.proved} wt={700}>corrected: <M>required</M> should name <M>funliteral_elts</M>, <M>funliteral_others</M></Lb>
      {/* the second slip */}
      <Svg>
        <rect x={90} y={586} width={1740} height={304} rx={26} fill={rgba(TIS, 0.05 + 0.1 * dot)} stroke={dot > 0.9 ? W.invalid : TIS} strokeWidth={dot > 0.9 ? 8 : 4} strokeDasharray="22 14" opacity={S.lin('ref', 12)} />
        {S.on('ref') ? <g opacity={S.lin('ref', 12)}><path d="M190,690 H590 v40 l30,18 l-30,18 v50 H190 Z" fill={TIS} stroke="#a58a4d" strokeWidth={4} strokeLinejoin="round" />
          <path d="M1130,690 H1430 V816 H1130 v-50 l30,-18 l-30,-18 Z" fill={rgba(TIS, 0.55)} stroke="#a58a4d" strokeWidth={4} strokeLinejoin="round" /></g> : null}
        {dot > 0 ? <path d="M622,748 C800,748 820,700 830,600" pathLength={1} fill="none" stroke={W.invalid} strokeWidth={7} strokeDasharray="0.03 0.022" style={{clipPath: `inset(0 0 0 0)`}} opacity={dot} /> : null}
        {dot > 0.9 ? <polygon points="830,590 816,620 846,618" fill={W.invalid} /> : null}
      </Svg>
      <Lb at="ref" x={206} y={728} w={370} center s={38} mono c={TINK} wt={700}>"$ref": "#"</Lb>
      <Lb at="ref" x={1170} y={730} w={250} center s={36} mono c={INK} wt={700}>term</Lb>
      <Lb at="whole" d={10} x={860} y={602} s={30} c={W.invalid} wt={800}>the whole document: an array of files</Lb>
      <Lb at="never" x={1470} y={690} w={340} s={32} c={W.invalid} wt={800}>✗ a nested value can never match</Lb>
      <Lb at="never" d={10} x={120} y={838} w={1680} center s={28} c={W.proved} wt={700}>corrected: <M>#/$defs/concrete_term</M>, <M>#/$defs/term</M>, <M>#/$defs/type</M></Lb>
      <Lb at="read" x={100} y={902} w={1720} center s={36} c={C.text} wt={800}>read by field name; don't lean on strict validation</Lb>
      <Lb at="read" d={12} x={100} y={960} w={1720} center s={26} c={C.dim}>also: float tags matched by a prefix only (<M>^NaN</M>), and the element <M>kind</M> values aren't listed</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0601 The ladder, called back
export const S0601: React.FC = () => {
  const S = useS();
  const ks = ['r1', 'r2', 'r3', 'r4'];
  return (
    <>
      <In at={0} x={0} y={66} w={1920} from="fade"><T s={92} w={800} center lh={1}>A no, with a reason</T></In>
      <Ladder top={230} chip={1} drop={[1, 1, 1, 1]} write={[1, 1, 1, 1]} lit={ks.map(k => S.lin(k, 14))} />
      <Svg style={{opacity: S.lin('reason', 8)}}><path d="M1070,240 C1150,240 1170,250 1230,262" fill="none" stroke={W.unknown} strokeWidth={5} /></Svg>
      <Lb at="reason" x={1226} y={232} s={44} mono c={C.bg} wt={700} from="pop" style={{background: W.unknown, borderRadius: 12, padding: '6px 22px', transform: 'rotate(2deg)'}}>x = {CE.x0}, y = {CE.y}</Lb>
    </>
  );
};
