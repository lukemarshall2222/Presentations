// Chapter 3, interfaces: S0301 to S0306.
import React from 'react';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, MONO, In, Svg, Arrow, rgba, useS} from '../kit';
import {W, Fx, Illus, GoalChip, Lb, Txt, CodeBox, lineY, colX, H, ChipAt, lerp, SET, LS_HEAD, LS_ADD, LS_MEM, MAIN_MOD} from './_shared';
import {MAIN} from '../model';

// ---------------------------------------------------------------- S0301 A high-level view (vignette)
const VF = {x: 100, y: 220, w: 1720, h: 780};
const SETC = {x: 420, y: 380, w: 440, h: 300};
const LSC = {x: 1040, y: 270, w: 520, h: 640};
export const S0301: React.FC = () => {
  const S = useS();
  const close = S.ease('only', 30) * (1 - S.ease('ext', 26));
  const amount = 0.97 * close;
  const cx = (SETC.x + SETC.w / 2 - VF.x) / VF.w, cy = (SETC.y + SETC.h / 2 - VF.y) / VF.h;
  const lines = ['type t = { ghost contents; list }', 'invariant { … <-> … }', 'invariant { sorted list }', 'by { … }', 'let empty () = …', 'let rec add_list x ys …', '  requires … variant …', '  ensures … ensures …', 'let add x s = …', 'let rec mem_list x ys …', '  requires … variant …', 'let mem x s = …'];
  return (
    <>
      <H color={C.teal}>A high-level view</H>
      <Fx x={VF.x} y={VF.y} w={VF.w} h={VF.h} effects={amount > 0.01 ? [vignette({amount, radius: lerp(0.9, 0.2, close), feather: 0.35, roundness: 1, color: '#0a0f1f', mode: 'alpha', center: [cx, cy]})] : []}>
        <div style={{position: 'absolute', left: SETC.x - VF.x, top: SETC.y - VF.y, width: SETC.w, height: SETC.h, boxSizing: 'border-box', borderRadius: 18, background: C.panel2,
          border: `3px solid ${C.teal}`, padding: '18px 24px', color: C.text, opacity: S.lin('view', 12)}}>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.teal}}>Set</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontStyle: 'italic', marginBottom: 12}}>the interface, shortened</div>
          {['type t', 'val empty …', 'val add …', 'val mem …'].map(l => <div key={l} style={{fontFamily: MONO, fontSize: 28, color: C.text, lineHeight: 1.45}}>{l}</div>)}
        </div>
        <div style={{position: 'absolute', left: LSC.x - VF.x, top: LSC.y - VF.y, width: LSC.w, height: LSC.h, boxSizing: 'border-box', borderRadius: 18, background: C.panel,
          border: `3px solid ${C.slate}`, padding: '18px 24px', color: C.text, opacity: S.lin('view', 12, 8)}}>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.slate}}>ListSet</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontStyle: 'italic', marginBottom: 10}}>the implementation, shortened</div>
          {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 24, color: C.dim, lineHeight: 1.45, whiteSpace: 'nowrap'}}>{l}</div>)}
        </div>
      </Fx>
      <Lb at="only" d={10} x={140} y={760} s={28} c={C.text} wt={700}>verifying other code: only the interface is used</Lb>
      <Svg>
        <Arrow x1={LSC.x - 10} y1={560} x2={SETC.x + SETC.w + 10} y2={560} at="check" color={W.proved} dash w={4} head={false} dur={18} />
        <Arrow x1={LSC.x + LSC.w + 10} y1={600} x2={1890} y2={600} at="ext" d={12} color={C.gold} w={5} dur={18} />
      </Svg>
      <In at="check" d={14} x={SETC.x + SETC.w + 14} y={578} from="pop"><GoalChip name="matches" status="proved" size={24} /></In>
      <Lb at="check" d={18} x={140} y={820} s={26} c={C.dim} it>cloning checks the implementation against it</Lb>
      <Lb at="ext" d={20} x={1590} y={540} s={28} c={C.gold} wt={700}>extraction</Lb>
      <Lb at="ext" d={26} x={1590} y={640} w={300} s={24} c={C.dim} it>the real implementation runs</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0302 The interface: Set (a pneumatic tube)
export const S0302: React.FC = () => {
  const S = useS();
  const X = 90, Y = 240, Z = 27;
  const hl = S.on('vals') ? [5, 7, 9] : S.on('where') ? [6, 8] : S.on('coerce') ? [4] : S.on('abs') ? [3] : S.on('set') ? [1, 2] : [];
  const inY = lineY(Y, Z, 5) + Z * 0.7;
  // tube: from the right of line 6, up and across, down to an outlet
  const tube = `M${860},${inY} L1000,${inY} L1000,300 L1700,300 L1700,520`;
  const travel = (k: string) => S.ease(k, 36, 4);
  const pt = (p: number) => {
    // piecewise along the tube's segments
    const segs = [[860, inY, 1000, inY], [1000, inY, 1000, 300], [1000, 300, 1700, 300], [1700, 300, 1700, 520]];
    const lens = segs.map(([a, b, c, d]) => Math.hypot(c - a, d - b));
    let L = lens.reduce((x, y) => x + y, 0) * p;
    for (let i = 0; i < segs.length; i++) {
      if (L <= lens[i]) { const [a, b, c, d] = segs[i]; const t = L / lens[i]; return [a + (c - a) * t, b + (d - b) * t]; }
      L -= lens[i];
    }
    return [1700, 520];
  };
  const capsule = (k: string, word: string) => {
    if (!S.on(k)) return null;
    const p = travel(k);
    if (p >= 1) return null;
    const [x, y] = pt(p);
    return <div style={{position: 'absolute', left: x - 70, top: y - 24, width: 140, height: 48, borderRadius: 24, background: rgba(C.teal, 0.3), border: `3px solid ${C.teal}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{word}</div>;
  };
  return (
    <>
      <H color={C.teal}>The interface: Set</H>
      <Svg>
        <g opacity={S.lin('coerce', 12)}>
          <path d={tube} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={56} strokeLinejoin="round" />
          <path d={tube} fill="none" stroke={rgba(C.bg, 0.9)} strokeWidth={44} strokeLinejoin="round" />
        </g>
      </Svg>
      <CodeBox x={X} y={Y} code={SET} size={Z} title="module Set" tag="copied from the source" hl={hl} />
      {capsule('where', 'result')}
      {capsule('reads', 's')}
      <Lb at="coerce" d={8} x={1060} y={220} s={26} c={C.dim} it>meta coercion: a value of type t is read as its contents</Lb>
      <In at="where" d={40} x={1060} y={570} from="up">
        <div style={{fontFamily: MONO, fontSize: 28, color: C.text, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12, padding: '10px 18px'}}>
          {'ensures { '}<span style={{color: C.dim}}>contents</span>{' result = empty }'}
        </div>
      </In>
      <In at="reads" d={40} x={1060} y={660} from="up">
        <div style={{fontFamily: MONO, fontSize: 28, color: C.text, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12, padding: '10px 18px'}}>
          {'… = add x ('}<span style={{color: C.dim}}>contents</span>{' s) }'}
        </div>
      </In>
      <Lb at="where" d={50} x={1060} y={760} w={760} s={26} c={C.dim} it>result's contents is the empty set</Lb>
      <Lb at="vals" d={6} x={1060} y={830} s={28} c={C.gold} wt={700}>val: only contracts, no code</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0303 The implementation: ListSet (a seed packet)
export const S0303: React.FC = () => {
  const S = useS();
  const hl = S.on('wit') ? [11] : S.on('sorted') ? [10] : S.on('inv') ? [9] : S.on('rec') ? [7, 8] : S.on('impl') ? [1] : [];
  const P = {x: 1140, y: 270, w: 430, h: 600};
  const flowers = [{v: 3, x: 1230, y: 420}, {v: 5, x: 1355, y: 390}, {v: 8, x: 1480, y: 430}];
  const seedsOrder = [8, 3, 5];
  const sorted = S.ease('sorted', 24);
  const seedX = (v: number) => {
    const from = seedsOrder.indexOf(v), to = [3, 5, 8].indexOf(v);
    return P.x + 90 + lerp(from, to, sorted) * 125;
  };
  const SY = P.y + 470;
  return (
    <>
      <H color={C.teal}>The implementation: ListSet</H>
      <CodeBox x={70} y={240} code={LS_HEAD} size={25} title="module ListSet : Set" tag="copied from the source" hl={hl} hlColor={S.on('ghost') && !S.on('list') ? W.ghost : W.unknown} />
      <Lb at="impl" d={6} x={1140} y={210} s={24} c={C.dim} it>: Set names the interface it implements</Lb>
      {S.on('rec') ? <div style={{position: 'absolute', left: P.x, top: P.y, width: P.w, height: P.h, opacity: S.lin('rec', 12), color: C.text}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#efe4c8', border: '4px solid #b89a5a', boxShadow: '0 18px 40px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 26, background: 'repeating-linear-gradient(90deg, #b89a5a 0 14px, #efe4c8 14px 28px)', borderRadius: '10px 10px 0 0'}} />
        {/* the printed picture: ghost contents */}
        <div style={{position: 'absolute', left: 26, top: 50, width: P.w - 52, height: 270, borderRadius: 10, background: rgba(W.ghost, 0.12), border: `3px dashed ${W.ghost}`, opacity: S.on('ghost') ? 0.4 + 0.6 * S.lin('ghost', 10) : 0.4}} />
        <div style={{position: 'absolute', left: 40, top: 286, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#2f6b60'}}>contents · ghost, for proofs only</div>
        <div style={{position: 'absolute', left: 26, top: 340, width: P.w - 52, height: 230, borderRadius: 10, background: '#d9c9a0', border: '3px solid #a08850', opacity: S.on('list') ? 1 : 0.5}} />
        <div style={{position: 'absolute', left: 40, top: 526, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#5a4520'}}>list · the seeds inside</div>
      </div> : null}
      {S.on('rec') ? <Svg>
        <g opacity={S.lin('ghost', 12)}>
          {flowers.map(f => <g key={f.v}>
            <line x1={f.x} y1={f.y + 20} x2={f.x} y2={f.y + 110} stroke="#3f8a5a" strokeWidth={5} />
            {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx={f.x + Math.cos(a * Math.PI / 180) * 26} cy={f.y + Math.sin(a * Math.PI / 180) * 26} rx={20} ry={13} transform={`rotate(${a} ${f.x + Math.cos(a * Math.PI / 180) * 26} ${f.y + Math.sin(a * Math.PI / 180) * 26})`} fill={rgba(W.ghost, 0.55)} />)}
            <circle cx={f.x} cy={f.y} r={18} fill="#f4efe2" />
            <text x={f.x} y={f.y + 9} textAnchor="middle" fontFamily={MONO} fontSize={24} fontWeight={700} fill="#1a2238">{f.v}</text>
          </g>)}
        </g>
        {S.on('list') ? <g opacity={S.lin('list', 12)}>
          {[3, 5, 8].map(v => <g key={v}>
            <ellipse cx={seedX(v)} cy={SY} rx={34} ry={22} fill="#6b4a26" stroke="#3a2812" strokeWidth={3} />
            <text x={seedX(v)} y={SY + 9} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill="#f4efe2">{v}</text>
          </g>)}
        </g> : null}
        {S.on('inv') ? flowers.map(f => <line key={f.v} x1={seedX(f.v)} y1={SY - 24} x2={f.x} y2={f.y + 22} stroke={W.proved} strokeWidth={3} opacity={S.lin('inv', 12)} />) : null}
      </Svg> : null}
      <Lb at="inv" d={8} x={70} y={790} s={26} c={W.proved} wt={700}>{'1: in contents ⇔ in the list (one to one)'}</Lb>
      <Lb at="sorted" d={8} x={70} y={836} s={26} c={W.proved} wt={700}>2: the list is sorted</Lb>
      {/* the witness: an empty packet */}
      <In at="wit" x={1610} y={560} from="pop">
        <div style={{width: 200, height: 270, borderRadius: 8, background: '#efe4c8', border: '4px solid #b89a5a', position: 'relative', color: C.text}}>
          <div style={{position: 'absolute', left: 14, top: 20, width: 172, height: 110, borderRadius: 8, border: `3px dashed ${W.ghost}`}} />
          <div style={{position: 'absolute', left: 14, top: 146, width: 172, height: 90, borderRadius: 8, background: '#d9c9a0', border: '3px solid #a08850'}} />
        </div>
      </In>
      <Lb at="wit" d={10} x={1080} y={890} s={26} c={C.text} mono>{'{ contents = empty; list = Nil }'}</Lb>
      <Lb at="wit" d={16} x={1080} y={940} s={24} c={C.dim} it>empty picture, no seeds: both rules hold, so such a record exists</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0304 empty and add (a team bench)
export const S0304: React.FC = () => {
  const S = useS();
  const hl = S.on('add') ? [9, 10, 11, 12] : S.on('body') ? [8] : S.on('al') ? [3, 4, 5, 6, 7] : S.on('empty') ? [1, 2] : [];
  const B = {x: 1080, y: 560};
  const seat = (i: number) => B.x + 80 + i * 170;
  const walk = S.ease('al', 40, 8);
  const shuffle = S.ease('al', 18, 34);
  const players = [{n: 1, s: 0}, {n: 4, s: 1}, {n: 7, s: lerp(2, 3, shuffle)}];
  const newX = lerp(1880, seat(2), walk);
  const Jersey: React.FC<{x: number; n: number; c?: string; y?: number}> = ({x, n, c = C.blue, y = B.y - 110}) => (
    <div style={{position: 'absolute', left: x - 55, top: y, width: 110, height: 110, color: C.text}}>
      <svg width={110} height={110}><path d="M30,8 L80,8 L104,30 L90,48 L82,40 L82,104 L28,104 L28,40 L20,48 L6,30 Z" fill={rgba(c, 0.5)} stroke={c} strokeWidth={4} /></svg>
      <div style={{position: 'absolute', left: 0, top: 36, width: 110, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text}}>{n}</div>
    </div>
  );
  return (
    <>
      <H color={C.teal}>empty and add</H>
      <CodeBox x={70} y={240} code={LS_ADD} size={24} title="inside ListSet" tag="copied from the source" hl={hl} />
      {S.on('al') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('al', 10), color: C.text}}>
        <div style={{position: 'absolute', left: B.x, top: B.y, width: 760, height: 26, borderRadius: 8, background: '#8a6a44', border: '3px solid #5e4528'}} />
        <div style={{position: 'absolute', left: B.x + 30, top: B.y + 26, width: 16, height: 70, background: '#5e4528'}} />
        <div style={{position: 'absolute', left: B.x + 714, top: B.y + 26, width: 16, height: 70, background: '#5e4528'}} />
        {players.map(p => <Jersey key={p.n} x={seat(p.s)} n={p.n} />)}
        <Jersey x={newX} n={5} c={C.gold} y={B.y - 110 - Math.abs(Math.sin(walk * Math.PI * 4)) * 14 * (1 - walk)} />
      </div> : null}
      <Lb at="al" d={6} x={1080} y={360} w={760} s={26} c={C.dim} it>add_list: x joins a sorted list, which stays sorted</Lb>
      <Illus x={1080} y={700} at="al" />
      {S.on('body') ? <div style={{position: 'absolute', left: colX(70, 24, 8), top: lineY(240, 24, 7) - 2, opacity: S.lin('body', 10)}}>
        <div style={{position: 'absolute', left: 0, top: 0, fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.gold, whiteSpace: 'nowrap', background: rgba(C.bg, 0.85), padding: '0 8px', borderRadius: 6}}>← body not shown</div>
      </div> : null}
      <Lb at="add" d={8} x={1080} y={800} w={760} s={26} c={C.text}>add updates both fields: contents and the list</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0305 mem (a phone book)
export const S0305: React.FC = () => {
  const S = useS();
  const hl = S.on('mem') ? [6, 7] : S.on('ml') ? [1, 2, 3, 4, 5] : [];
  const PB = {x: 1180, y: 250, w: 520, rh: 62};
  const entries = [1, 2, 3, 7, 9];
  const fy = lerp(0, 3, S.ease('ml', 50, 10));
  const stop = S.on('ml', 62);
  return (
    <>
      <H color={C.teal}>mem</H>
      <CodeBox x={70} y={240} code={LS_MEM} size={26} title="inside ListSet" tag="copied from the source" hl={hl} />
      {S.on('ml') ? <div style={{position: 'absolute', left: PB.x, top: PB.y, width: PB.w, height: 420, borderRadius: 12, background: '#ece6d6', border: '3px solid #9a8a6a', opacity: S.lin('ml', 10), color: C.text}}>
        <div style={{position: 'absolute', left: 20, top: 14, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#3a3020'}}>looking for 4</div>
        {entries.map((e, i) => <div key={e} style={{position: 'absolute', left: 20, top: 66 + i * PB.rh, width: PB.w - 40, height: PB.rh - 10, borderBottom: '2px dotted #9a8a6a',
          fontFamily: MONO, fontSize: 32, fontWeight: 700, color: i === 3 && stop ? '#b8402e' : '#2a2418', display: 'flex', alignItems: 'center', paddingLeft: 60}}>{e}</div>)}
        <svg style={{position: 'absolute', left: -96, top: 66 + fy * PB.rh + 2}} width={120} height={50}>
          <path d="M4,14 L70,14 Q78,14 78,22 L78,22 L110,22 Q118,25 110,30 L78,30 L78,36 Q78,44 70,44 L4,44 Z" fill="#f0c9a0" stroke="#7a5a3a" strokeWidth={3} />
        </svg>
      </div> : null}
      <Lb at="ml" d={64} x={PB.x} y={690} s={28} c={C.text} wt={700}>{'stops at 7: sorted, so 4 is not there → false'}</Lb>
      <Illus x={PB.x + PB.w - 170} y={210} at="ml" />
      {/* the interface's vals, checked */}
      {S.on('check') ? <div style={{position: 'absolute', left: 70, top: 720, opacity: S.lin('check', 10), color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, fontStyle: 'italic', marginBottom: 6}}>in Set</div>
        {['val empty () : t', 'val add (x : int) (s : t) : t', 'val mem (x : int) (s : t) : bool'].map(v => <div key={v} style={{fontFamily: MONO, fontSize: 26, color: C.text, height: 56, lineHeight: '56px'}}>{v}</div>)}
      </div> : null}
      <Svg>
        {[0, 1, 2].map(i => <Arrow key={i} x1={660} y1={786 + i * 56} x2={980} y2={786 + i * 56} at="check" d={8 + i * 8} color={W.proved} dash w={3} head={false} />)}
      </Svg>
      {['empty', 'add', 'mem'].map((n, i) => <ChipAt key={n} at="check" d={14 + i * 8} x={1000} y={762 + i * 56} name={n} status="proved" size={26} />)}
      <Lb at="check" d={40} x={1240} y={806} w={600} s={26} c={C.dim} it>each keeps both invariants and meets Set's contract</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0306 Main sees the front (a tapestry)
export const S0306: React.FC = () => {
  const S = useS();
  const X = 70, Y = 240, Z = 25;
  const hl = S.on('assert') ? [10] : S.on('asks') ? [8, 9] : S.on('adds') ? [4, 5, 6, 7] : S.on('main') ? [1, 2] : [];
  const turn = S.ease('ext', 24); // the back stays in view to the end
  const showBack = turn >= 0.5;
  const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * turn)));
  const T = {x: 1020, y: 260, w: 780, h: 560};
  const chipY = lineY(Y, Z, 9) - 6;
  return (
    <>
      <H color={C.teal}>Main sees the front</H>
      <CodeBox x={X} y={Y} code={MAIN_MOD} size={Z} title="module Main" tag="copied from the source" hl={hl} />
      <In at="assert" d={6} x={760} y={chipY} from="pop"><GoalChip name="assert" status="proved" from="unknown" at="small" size={26} /></In>
      <Lb at="asks" d={14} x={X} y={850} s={26} c={C.dim} mono>{`main () = (${MAIN[0]}, ${MAIN[1]})`}</Lb>
      {/* the tapestry, hanging from a rod */}
      <div style={{position: 'absolute', left: T.x - 20, top: T.y - 18, width: T.w + 40, height: 14, borderRadius: 7, background: '#8a6a44', opacity: S.lin('main', 10)}} />
      <div style={{position: 'absolute', left: T.x, top: T.y, width: T.w, height: T.h, transform: `scaleX(${sx})`, opacity: S.lin('main', 10), color: C.text}}>
        {!showBack ? (
          <div style={{position: 'absolute', inset: 0, borderRadius: 6, boxSizing: 'border-box', padding: '30px 40px',
            background: `repeating-linear-gradient(0deg, ${rgba(C.teal, 0.1)} 0 4px, transparent 4px 8px), repeating-linear-gradient(90deg, ${rgba(C.violet, 0.12)} 0 4px, transparent 4px 8px), ${C.panel2}`,
            border: `6px double ${C.teal}`}}>
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.teal}}>the front: Set's contracts</div>
            {['empty () : result = empty', 'add x s : result = add x s', 'mem x s : result <-> mem x s'].map((l, i) => (
              <div key={l} style={{fontFamily: MONO, fontSize: 34, color: C.text, marginTop: 44, whiteSpace: 'nowrap', opacity: 0.6 + 0.4 * S.lin('sees', 10, i * 14)}}>{l}</div>
            ))}
            <div style={{position: 'absolute', left: 40, bottom: 26, fontFamily: FONT, fontSize: 26, fontStyle: 'italic', color: C.dim}}>what the prover sees</div>
          </div>
        ) : (
          <div style={{position: 'absolute', inset: 0, borderRadius: 6, boxSizing: 'border-box', padding: '30px 40px',
            background: `repeating-linear-gradient(35deg, ${rgba(C.gold, 0.12)} 0 3px, transparent 3px 11px), repeating-linear-gradient(-50deg, ${rgba(C.red, 0.1)} 0 3px, transparent 3px 13px), #1c1a2a`,
            border: `6px double ${C.gold}`}}>
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold}}>the back: ListSet's code</div>
            <div style={{display: 'flex', gap: 20, marginTop: 40}}>
              {[1, 2, 3].map(v => <div key={v} style={{width: 70, height: 70, borderRadius: 35, border: `4px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{v}</div>)}
              <div style={{fontFamily: MONO, fontSize: 30, color: C.dim, alignSelf: 'center'}}>sorted list</div>
            </div>
            <div style={{fontFamily: MONO, fontSize: 34, color: C.text, marginTop: 44}}>add_list x s.list</div>
            <div style={{fontFamily: MONO, fontSize: 34, color: C.text, marginTop: 18}}>mem_list x s.list</div>
            <div style={{position: 'absolute', left: 40, bottom: 26, fontFamily: FONT, fontSize: 26, fontStyle: 'italic', color: C.dim}}>what runs</div>
          </div>
        )}
      </div>
      <Lb at="small" d={6} x={1020} y={850} w={780} s={26} c={W.proved} wt={700}>ListSet's invariants never enter these goals: they stay small</Lb>
    </>
  );
};
