// Chapter 2, first half: Toolkit B1 (a record and its two links), B2 (depth, hops, addresses), Problem 2 Q1 and W1.
import React from 'react';
import {interpolate} from 'remotion';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {fisheye} from '@remotion/effects/fisheye';
import {C, FONT, MONO, rgba, useS, CL} from '../kit';
import {L, QScene, QStrip, Answer, Takeaway, Toolkit, Wrong, Lab, Mono, Illus, Fx, paintCode, ez, lerp, clamp01} from '../series';
import {Car, Track, Coupling, Towline, Lantern, BufferStop, AddrLabel, HexTag, LabelMaker, PC, TX0} from '../motifs';
import {ADDR, DEPTH} from '../model.mjs';
import {m} from './a';

// ================================================================ S0201 B1: a record and its two links
export const S0201: React.FC = () => {
  const S = useS();
  const FX = 930, FY = 250, FW = 890, FH = 650;
  const bottom = 830, cutX = 1440, cutW = 290, cutTop = 390;
  const midX = 1190, farX = 940;
  const panel = S.on('rec') ? ez(S, 'rec', 26) : 0;
  const rows = [
    {t: 'result', c: C.gold, at: 'res'}, {t: 'access link', c: C.amber, at: 'links'}, {t: 'control link', c: C.steel, at: 'links', d: 8},
    {t: 'saved state', c: C.dim, at: 'saved'}, {t: 'parameters', c: C.teal, at: 'params'}, {t: 'locals', c: C.slate, at: 'locals'},
  ];
  const rh = (bottom - cutTop) / 6;
  const midP = S.on('caller') ? ez(S, 'caller', 24) : 0;
  const cplP = S.on('caller') ? S.lin('caller', 8, 20) : 0;
  const farP = S.on('encl') ? ez(S, 'encl', 18) : 0;
  const towP = S.on('encl') ? ez(S, 'encl', 26, 12) : 0;
  const lanO = S.on('fp') ? S.lin('fp', 10) : 0;
  // the blur spreads from the lantern car on {fp}, and lifts along the towline on {top}
  const blur = S.on('fp') ? interpolate(S.f, [S.at('fp', 4), S.at('fp', 22), S.at('top'), S.at('top', 30)], [0, 1, 1, 0], CL) : 0;
  const bufO = S.on('top') ? ez(S, 'top', 16, 10) : 0;
  const u = (x: number) => (x - FX) / FW, v = (y: number) => (y - FY) / FH;
  const tAx = cutX + cutW / 2, tAy = cutTop - 8, tBx = farX + 105, tBy = bottom - 158;
  const towD = `M${tAx - FX},${tAy - FY} Q${(tAx + tBx) / 2 - FX},${190 - FY} ${tBx - FX},${tBy - FY}`;
  return (
    <>
      <Toolkit title="frames and links" w={800} s={27} rows={[
        {at: 'rec', k: 'Every call gets an activation record:', t: 'the function result, the access link, the control link, saved state (such as the return address), parameters and locals.'},
        {at: 'ctl', k: 'Control link:', t: "points to the caller's record. It is used on return, to go back."},
        {at: 'acc', k: 'Access link:', t: <>points to the most recent record of the procedure that <i>textually encloses</i> this one. It is used to reach nonlocal variables.</>},
        {at: 'ptrs', k: 'Two global pointers:', t: 'the frame pointer marks the record that is running, and the stack top marks where the next record goes.'},
      ]} />
      <Fx x={FX} y={FY} w={FW} h={FH} effects={blur > 0.01 ? [radialProgressiveBlur({center: [u(tAx), v(610)], width: 0.42, height: 0.95, start: 0.35, startBlur: 0, endBlur: 16 * blur})] : []}>
        <div style={{position: 'absolute', left: -FX, top: -FY, width: 1920, height: 1080}}>
          <Track y={bottom + 26} x1={FX + 10} x2={1810} p={ez(S, 'kit', 30)} />
          {/* the cutaway car */}
          <div style={{position: 'absolute', left: cutX, top: cutTop, width: cutW, height: bottom - cutTop, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), overflow: 'hidden', opacity: ez(S, 'kit', 20, 6)}}>
            {rows.map((r, i) => (
              <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * rh, height: rh, boxSizing: 'border-box', borderBottom: i < 5 ? `2px solid ${rgba(C.violet, 0.5)}` : undefined, background: rgba(r.c, 0.1), display: 'flex', alignItems: 'center', paddingLeft: 18}}>
                <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: r.c, opacity: S.on(r.at, r.d || 0) ? S.lin(r.at, 10, r.d || 0) : 0}}>{r.t}</div>
              </div>
            ))}
            {/* the side panel, slid off on "activation record" */}
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${rgba(C.violet, 0.75)}, ${rgba(C.violet, 0.5)})`, transform: `translateY(${-panel * 105}%)`}} />
          </div>
          {[cutX + 40, cutX + cutW - 70].map(wx => <div key={wx} style={{position: 'absolute', left: wx, top: bottom - 4, width: 30, height: 30, borderRadius: 15, background: '#1d2440', border: `4px solid ${C.steel}`, boxSizing: 'border-box'}} />)}
          {midP > 0 ? <Car id="P" label="caller" bare x={lerp(midX - 200, midX, midP)} y={bottom - 150} o={midP} color={C.teal} /> : null}
          <Coupling x1={midX + 210} x2={cutX} y={bottom - 40} p={cplP} />
          {farP > 0 ? <Car id="M" label="encloser" bare x={farX} y={bottom - 150} o={farP} /> : null}
          {towP > 0 ? <svg style={{position: 'absolute', left: FX, top: FY, overflow: 'visible'}} width={FW} height={FH}>
            <path d={towD} fill="none" stroke={C.amber} strokeWidth={6} strokeLinecap="round" strokeDasharray="1200 1200" strokeDashoffset={1200 * (1 - towP)} />
            <circle cx={tAx - FX} cy={tAy - FY} r={8} fill={C.amber} />
          </svg> : null}
          <Lantern x={cutX + cutW - 210} y={cutTop} o={lanO} />
          <BufferStop x={1752} y={bottom - 150} o={bufO} />
        </div>
      </Fx>
      <Lab x={cutX} y={bottom + 50} w={cutW} center s={24} c={C.violet}>this call</Lab>
      <Lab x={midX + 150} y={bottom + 50} s={24} c={C.steel} o={cplP}>control link</Lab>
      <Lab x={1150} y={232} s={26} c={C.amber} o={towP}>access link</Lab>
      <Lab x={1500} y={300} s={24} c={C.text} o={lanO}>frame pointer</Lab>
      <Lab x={1700} y={bottom + 50} s={24} c={C.red} o={bufO}>stack top</Lab>
      <Illus x={FX + 10} y={bottom + 52} t="train: illustration" />
    </>
  );
};

// ================================================================ S0202 B2: depth, hops and addresses
export const S0202: React.FC = () => {
  const S = useS();
  const nx = 1010, ny = 190, nw = 800, nh = 280;
  const mkP = S.on('pair') ? ez(S, 'pair', 18) : 0;
  const lab1 = S.on('pair') ? ez(S, 'pair', 20, 18) : 0;
  const diffP = S.on('diff') ? ez(S, 'diff', 16) : 0;
  const tagP = S.on('rule') ? ez(S, 'rule', 20, 6) : 0;
  const zeroP = S.on('zero') ? ez(S, 'zero', 18) : 0;
  const loopP = S.on('zero') ? ez(S, 'zero', 22, 12) : 0;
  const leave = S.on('thrown') ? ez(S, 'thrown', 34) : 0;
  const mx = 1080, my = 730, sc = 0.6;
  return (
    <>
      <Toolkit title="depth, hops and addresses" w={860} s={26} rows={[
        {at: 'depth', k: 'Nesting depth:', t: 'the main program is depth 1, and each procedure is one deeper than the one it is declared in.'},
        {at: 'pair', k: <>An address is a pair (hops, offset),</>, t: 'worked out by the compiler. Hops = depth of the use − depth of the declaration. Offset = the slot in that record.'},
        {at: 'rule', k: 'Setting a new access link:', t: <>follow depth(caller) − depth(callee) + 1 access links from the caller's record. Zero means the caller's record itself.</>},
        {at: 'ret', k: 'Return:', t: 'the result stays in its slot; the frame pointer goes back along the control link; the stack top drops back. The access link is thrown away with the record.'},
      ]} />
      {/* nested outline boxes, drawn outside in */}
      {[0, 1, 2, 3].map(i => {
        const p = S.on('depth') ? ez(S, 'depth', 16, i * 9) : 0;
        const ins = i * 40;
        const col = [C.slate, C.teal, C.violet, C.brown][i];
        return p > 0 ? (
          <div key={i} style={{position: 'absolute', left: nx + ins, top: ny + ins * 0.75, width: nw - 2 * ins, height: nh - 1.5 * ins, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${col}`, opacity: p, transform: `scale(${1.04 - 0.04 * p})`}}>
            <div style={{position: 'absolute', left: 12, top: 2, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: col}}>{`depth ${i + 1}`}</div>
          </div>
        ) : null;
      })}
      <Illus x={nx + nw - 280} y={ny + nh + 10} t="nesting: illustration" o={S.on('depth') ? 1 : 0} />
      <LabelMaker x={nx} y={520} p={mkP} print={S.on('pair') ? 1 - S.lin('pair', 20, 20) : 0} />
      <AddrLabel x={nx + 230} y={530} left="hops" right="offset" p={lab1} s={28} lw={300} rw={150} newLeft="d(use) − d(decl)" newP={diffP} />
      <HexTag x={nx} y={650} t={<>link: d(caller) − d(callee) + 1</>} p={tagP} s={28} w={600} />
      <HexTag x={nx + 620} y={650} t="0" p={zeroP} s={30} w={110} />
      {/* a tiny pair of cars: the callee's towline loops onto its left neighbour, then the callee leaves */}
      {zeroP > 0 ? <div style={{position: 'absolute', left: mx, top: my, width: 1000, height: 400, transform: `scale(${sc})`, transformOrigin: '0 0', opacity: zeroP}}>
        <Track y={210} x1={0} x2={1000} />
        <Car id="P" label=" " bare x={20} y={34} />
        <Coupling x1={230} x2={270 + leave * 520} y={144} p={1 - leave} />
        <Car id="Q" label=" " bare x={270 + leave * 520} y={34} o={1 - leave * 0.8} />
        <Towline xa={270} xb={20} y={34} p={loopP} o={1 - leave * 1.6} />
      </div> : null}
      <Illus x={1450} y={890} t="label maker and cars: illustration" o={mkP} />
      {zeroP > 0 ? <>
        <Lab x={mx + 12 * sc + 20} y={my + 240 * sc} s={24} c={C.teal}>caller</Lab>
        <Lab x={mx + 270 * sc + 20 + leave * 520 * sc} y={my + 240 * sc} s={24} c={C.violet} o={1 - leave * 0.8}>callee</Lab>
      </> : null}
    </>
  );
};

// ================================================================ the program of Problems 2 and 3
export const PROG = [
  'program M;  var x;',
  '  procedure P;  var w, y, z;',
  '    procedure Q;  var x;',
  '      procedure R;',
  '      begin (* R *)  … z := P; …  end;',
  '    begin (* Q *)  … y := R; …  end;',
  '  begin (* P *)  … x := Q; w := Q; …  end;',
  'begin (* M *)  … P; …  end.',
];
export const OWNER = ['M', 'P', 'Q', 'R', 'R', 'Q', 'P', 'M'];
/** The program as a code block, each line optionally washed in its procedure's colour (0..1). */
export const ProgBlock: React.FC<{s?: number; shown?: (i: number) => number; tintP?: number; pad?: number; w?: number}> = ({s = 26, shown, tintP = 0, pad = 16, w}) => (
  <div style={{width: w, boxSizing: 'border-box', padding: `${pad}px 0`, borderRadius: 14, background: '#0d1328', border: `1.5px solid ${rgba(C.line, 0.9)}`}}>
    {PROG.map((ln, i) => {
      const c = PC[OWNER[i]];
      return (
        <div key={i} style={{fontFamily: MONO, fontSize: s, lineHeight: 1.42, whiteSpace: 'pre', color: C.text, padding: `0 ${s * 0.9}px`, opacity: shown ? clamp01(shown(i)) : 1, borderLeft: `6px solid ${rgba(c, tintP)}`, background: rgba(c, 0.12 * tintP)}}>
          {paintCode(ln, 'pascal')}
        </div>
      );
    })}
  </div>
);

// ================================================================ S0203 Problem 2 question
export const S0203: React.FC = () => {
  const S = useS();
  const tintP = S.on('nest') ? ez(S, 'nest', 30) : 0;
  return (
    <QScene k={2} n={3} y={160} w={1440} s={30} text={[
      'Lexical scope. P, Q and R return values, so ', {t: 'z := P', mono: true}, ' calls P and stores its result. Before anything runs: for each of the four assignments, which declaration does the assigned variable refer to, and what address pair does the compiler emit for it? And for each call, how many links does it follow to set the new access link?',
    ]}>
      <div style={{marginTop: 22}}>
        <ProgBlock s={26} tintP={tintP} shown={i => (S.f - lerp(S.at('q', 12), S.at('nest', -6), i / 7)) / 8} />
      </div>
    </QScene>
  );
};

// ================================================================ S0204 W1: four addresses, and the x trap
export const S0204: React.FC = () => {
  const S = useS();
  const cx = 140, cy = 230, cs = 27, pad = 16, lh = cs * 1.42, cw = 760, ch = pad * 2 + 8 * lh;
  const colX = (c: number) => cs * 0.9 + 6 + c * cs * 0.6;     // relative to the block
  const lnY = (i: number) => pad + (i + 0.5) * lh;
  const fa = S.on('trap') ? interpolate(S.f, [S.at('trap', 2), S.at('trap', 18), S.at('nox', 0), S.at('nox', 16)], [0, 1, 1, 0], CL) : 0;
  const fenceP = S.on('trap') ? ez(S, 'trap', 20, 14) : 0;
  const fenceO = S.on('l1') ? 1 - S.lin('l1', 12) : 1;
  const ulP = S.on('nox') ? ez(S, 'nox', 26, 6) : 0;
  const labels = [{k: 'l1', ...ADDR[0], who: "M's x", call: 0, ck: 'calls'}, {k: 'l2', ...ADDR[1], who: "P's w", call: 0, ck: 'calls'}, {k: 'l3', ...ADDR[2], who: "P's y", call: 0, ck: 'calls'}, {k: 'l4', ...ADDR[3], who: "P's z", call: 3, ck: 'three'}];
  const rx = 940, ry = (r: number) => 262 + r * 92;
  const printing = labels.some(l => S.on(l.k) && !S.on(l.k, 20)) || (S.on('calls') && !S.on('calls', 20)) || (S.on('three') && !S.on('three', 20));
  // the slate underline: from the x in "x := Q" (line 6, col 19) round to M's "var x" (line 0, col 16)
  const ux0 = cx + colX(19), uy0 = cy + lnY(6) + cs * 0.6, ux1 = cx + colX(16), uy1 = cy + lnY(0) + cs * 0.6;
  const ulD = `M${ux0 + cs * 0.6},${uy0} L${ux0},${uy0} L${cx + 8},${uy0} L${cx + 8},${uy1} L${ux1},${uy1} L${ux1 + cs * 0.6},${uy1}`;
  return (
    <>
      <QStrip k={2} n={3} shrink text={<>For each assignment: which declaration, which address pair? For each call: how many links?</>} />
      <Fx x={cx} y={cy} w={cw} h={ch} effects={fa > 0.02 ? [fisheye({fieldOfView: 2.0 * fa, center: [colX(20) / cw, lnY(2) / ch], radius: 0.34, zoom: 1})] : []}>
        <ProgBlock s={cs} pad={pad} w={cw} tintP={0.6} />
      </Fx>
      {[0, 1, 2, 3].map(i => <Mono key={i} x={100} y={cy + lnY(i) - cs * 0.7} s={30} c={PC[OWNER[i]]} o={S.on('depths') ? S.lin('depths', 10, i * 8) : 0}>{String(i + 1)}</Mono>)}
      <Lab x={100} y={cy + ch + 8} s={24} c={C.dim} o={S.on('depths') ? 1 : 0}>left: nesting depth</Lab>
      {fenceP > 0 && fenceO > 0 ? <div style={{opacity: fenceO}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <rect x={cx + colX(3)} y={cy + lnY(2) - lh / 2 - 2} width={cw - colX(3) - 14} height={lh * 4 + 4} rx={10} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="14 8" pathLength={100} style={{strokeDasharray: `${100 * fenceP} 100`}} />
        </svg>
        <Lab x={cx + cw + 16} y={cy + lnY(3) - 18} s={26} c={C.violet} o={fenceP}>visible in Q and R only</Lab>
      </div> : null}
      {ulP > 0 ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <path d={ulD} fill="none" stroke={C.slate} strokeWidth={4} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * ulP} 100`} />
      </svg> : null}
      <Wrong x={cx} y={cy + ch + 46} at="trap" d={40} reason={<>x in P is Q's x</>} />
      {/* the label maker's labels, one row per assignment */}
      <LabelMaker x={1620} y={196} p={S.on('l1') ? ez(S, 'l1', 14, -14) : 0} print={printing ? 1 : 0} />
      <Lab x={rx} y={212} s={24} c={C.dim} o={S.on('l1') ? 1 : 0}>assignment · variable · (hops | slot) · call follows</Lab>
      {labels.map((l, r) => {
        const p = S.on(l.k) ? ez(S, l.k, 18) : 0;
        const tp = S.on(l.ck) ? ez(S, l.ck, 18, l.ck === 'calls' ? r * 6 : 0) : 0;
        return (
          <div key={r} style={{opacity: p > 0 ? 1 : 0}}>
            <Mono x={rx} y={ry(r)} s={30} c={PC[l.in]}>{l.asg}</Mono>
            <Lab x={rx + 150} y={ry(r) + 4} s={26} c={C.text}>{l.who}</Lab>
            <AddrLabel x={rx + 300} y={ry(r) - 4} left={String(l.hops)} right={String(l.slot)} p={p} s={28} lw={70} rw={70} />
            <HexTag x={rx + 480} y={ry(r) - 4} t={String(l.call)} p={tp} s={28} w={86} c={l.call ? C.amber : C.steel} />
            {l.call ? <Lab x={rx + 580} y={ry(r) + 6} s={24} c={C.amber} o={tp}>4 − 2 + 1, up to M</Lab> : null}
          </div>
        );
      })}
      <Illus x={rx} y={ry(4) - 10} t="slots in declaration order: illustration" o={S.on('l1') ? 1 : 0} />
      <Answer x={100} y={720} w={1720} at="three" d={24} s={28}>x → (1, 0) in M; w → (0, 0); y → (1, 1); z → (2, 2). Calls to Q and R link to the caller; R's call to P follows 3 links, to M.</Answer>
      <Takeaway at="tw" d={4} s={28}>The compiler settles every name before the run: a hop count and a slot, both from the program text.</Takeaway>
    </>
  );
};
void DEPTH; void TX0; void L; void m;
