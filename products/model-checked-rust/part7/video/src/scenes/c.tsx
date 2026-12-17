// Part 2, see what Kani sees: slides 7-7-1 to 7-12-2.
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Stamp, Mark} from '../kani';
import {Fx, Illus} from '../fx';
import {Src, Pane, Txt, TPanel, TP, Strip, Crumb, CRUMB, Legend, Cmd, Lk, Cap, LOOP_FN, LOOP_H, geo, ly, panelH, mix, clamp01, interpolate, CL} from '../motifs';
import DEBUG from '../debuglines.json';

// ---------------------------------------------------------------- 7-7-1 · What Kani keeps
const FILES = [
  ['t__…check_first.symtab.out', 'symbol table'], ['t__…check_first.out', 'GOTO program · 36 KB'],
  ['t__…check_first.pretty_name_map.json', ''], ['t__…check_first.type_map.json', ''],
  ['t.kani-metadata.json', ''], ['libt.rlib', ''],
];
export const S0201: React.FC = () => {
  const S = useS();
  const SX = 940, SY = 300;
  const tm = S.at('keep') + 80;
  const mv = interpolate(S.f, [tm, tm + 26], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 3)});
  const gone = S.on('gone') ? clamp01((S.f - S.at('gone')) / 26) : 0;
  const back = S.on('keep') ? clamp01((S.f - S.at('keep', 18)) / 26) : 0;
  const prog = gone * (1 - back);
  return (
    <>
      <TPanel at="panel" />
      <Illus x={TP.x} y={TP.y - 46} t="for example" at="panel" />
      {S.on('strip') ? <div style={{opacity: S.lin('strip', 12)}}><Strip x={mix(SX, CRUMB.x, mv)} y={mix(SY, CRUMB.y, mv)} scale={mix(1, CRUMB.scale, mv)} lit={mv > 0.5 ? 1 : -1} sub={mv < 0.5} /></div> : null}
      {S.on('files') ? (
        <Fx x={SX} y={440} w={890} h={330} effects={prog > 0.001 && prog < 0.999 ? [pixelDissolve({progress: prog, columns: 60, rows: 22, seed: 7, feather: 0.15})] : []}>
          <div style={{position: 'absolute', inset: 0, opacity: prog >= 0.999 ? 0 : 1}}>
            {FILES.map(([f, n], i) => (
              <div key={i} style={{position: 'absolute', left: (i % 2) * 450, top: Math.floor(i / 2) * 104, width: 430, opacity: S.lin('files', 10, i * 5), boxSizing: 'border-box', borderRadius: 12, background: '#111318', border: `2px solid ${rgba(i < 2 ? C.teal : C.slate, 0.7)}`, padding: '10px 14px'}}>
                <div style={{fontFamily: MONO, fontSize: 18, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden'}}>{f}</div>
                <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: i < 2 ? C.teal : C.dim, height: 26}}>{n}</div>
              </div>
            ))}
          </div>
        </Fx>
      ) : null}
      {S.on('gone') && !S.on('keep') ? <In at="gone" d={20} x={SX} y={790} from="fade"><T s={30} w={700} c={C.dim}>normally: deleted after the run</T></In> : null}
      <In at="keep" x={SX} y={790} from="up"><Cmd k="g" s={26}>kani t.rs --keep-temps</Cmd></In>
      {S.on('keep', 46) ? <div style={{position: 'absolute', left: SX - 16, top: 424, width: 30, height: 30, borderRadius: 99, background: C.teal, border: `4px solid ${C.bg}`, boxShadow: '0 4px 10px rgba(0,0,0,0.5)', transform: `scale(${S.sp('keep', 46)})`}} /> : null}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-8-1 · What Kani compiles: the MIR
const MIR = [
  'fn t::first(_1: std::option::Option<bool>) -> bool {', '    …', '    bb0: {', '        _2 = discriminant(_1);', '        switchInt(move _2) -> [0: bb2, 1: bb3, otherwise: bb1];', '    }',
  '    bb1: {', '        unreachable;', '    }', '    bb2: {', '        _0 = false;', '        goto -> bb4;', '    }', '    bb3: {', '        …', '        _3 = ((_1 as variant#1).0: bool);', '        _0 = _3;', '        …', '        goto -> bb4;', '    }',
  '    bb4: {', '        return;', '    }', '}',
].map(t => ({t, c: C.text}));
const FNLIST: [string, number, number, string][] = [
  ['kani::assert', 2, 10, C.teal], ['t::check_first', 11, 59, C.blue], ['<u8 as kani::Arbitrary>::any', 60, 69, C.teal], ['<Option<bool> as kani::Arbitrary>::any', 70, 99, C.teal],
  ['t::first', 100, 128, C.blue], ['kani::any::<Option<bool>>', 129, 138, C.teal], ['Option::<bool>::is_some (core)', 139, 162, C.slate], ['kani::assume', 163, 170, C.teal],
  ['kani::any_raw_internal::<u8>', 171, 180, C.teal], ['kani::kani_intrinsic::<u8>', 181, 190, C.teal], ['<bool as kani::Arbitrary>::any', 191, 211, C.teal], ['kani::any_raw::<u8>', 212, 220, C.teal],
];
export const S0202: React.FC = () => {
  const S = useS();
  const s = 19, MX = 900, MY = 190;
  const g = geo(s, true);
  const exits: [number, number, number, string, string][] = [[31, 37, 9, C.gold, '0 · None'], [39, 45, 13, C.blue, '1 · Some'], [47, 61, 6, C.slate, 'otherwise · unreachable']];
  const mY = (i: number) => MY + ly(s, i);
  const MM = {x: 900, y: 200, w: 70, h: 740};
  const lineY = (n: number) => MM.y + (n - 1) / 220 * MM.h;
  const bands = S.lin('bands', 14);
  return (
    <>
      <Crumb lit={1} />
      <TPanel at={0} hl={[{at: 'arrows', a: 2, b: 5}]} />
      <In at="mir" x={TP.x} y={TP.y + panelH(24, 14) + 20} from="up"><Cmd k="g" s={22}>RUSTFLAGS=--emit=mir kani t.rs</Cmd></In>
      <Src x={MX} y={MY} w={900} s={s} title="t__…check_first.symtab.kani.mir · cut" lines={MIR} at="mir" d={8} out="mini" plain>
        {exits.map(([a, b, line, c], i) => S.on('arrows', i * 8) ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: g.padL + a * g.cw, top: ly(s, 4) + g.lh - 6, width: (b - a) * g.cw, height: 4, background: c, opacity: S.lin('arrows', 8, i * 8)}} />
            <div style={{position: 'absolute', left: g.padL + 13 * g.cw, top: ly(s, line) + 2, opacity: S.lin('arrows', 8, 12 + i * 8), fontFamily: FONT, fontSize: 19, fontWeight: 800, color: c === C.slate ? C.dim : c, border: `2px solid ${c}`, borderRadius: 8, padding: '0 10px', whiteSpace: 'nowrap', background: '#111318'}}>← {['0 · None', '1 · Some', 'otherwise: unreachable'][i]}</div>
          </React.Fragment>
        ) : null)}
      </Src>
      <Svg>
        {S.on('arrows') && !S.on('mini') ? <path d={`M${TP.x + TP.w},${TP.y + ly(24, 1) + 18} C ${TP.x + TP.w + 40},${TP.y + ly(24, 1) + 18} ${MX - 40},${mY(4) + 14} ${MX},${mY(4) + 14}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="400" strokeDashoffset={400 * (1 - S.ease('arrows', 16))} /> : null}
      </Svg>
      {/* the whole file as a minimap, banded by who owns each function */}
      {S.on('mini') ? <>
        <div style={{position: 'absolute', left: MM.x, top: MM.y, width: MM.w, height: MM.h, borderRadius: 6, background: '#111318', border: `2px solid ${C.line}`, overflow: 'hidden', opacity: S.lin('mini', 12)}}>
          {Array.from({length: 74}, (_, k) => <div key={k} style={{position: 'absolute', left: 8, top: 4 + k * 10, width: 20 + ((k * 37) % 34), height: 3, background: rgba(C.dim, 0.35)}} />)}
          {FNLIST.map(([n, a, b, c], i) => <div key={i} style={{position: 'absolute', left: 0, top: lineY(a) - MM.y, width: MM.w, height: lineY(b + 1) - lineY(a) - 2, background: rgba(c, 0.55 * bands)}} />)}
        </div>
        {FNLIST.map(([n, a, b, c], i) => {
          if (!S.on('bands', i * 3)) return null;
          const ty = 200 + i * 61;
          return (
            <React.Fragment key={i}>
              <Svg><line x1={MM.x + MM.w + 4} y1={(lineY(a) + lineY(b + 1)) / 2} x2={1000} y2={ty + 16} stroke={rgba(c, 0.6)} strokeWidth={2} opacity={S.lin('bands', 10, i * 3)} /></Svg>
              <div style={{position: 'absolute', left: 1010, top: ty, opacity: S.lin('bands', 10, i * 3), fontFamily: MONO, fontSize: 21, color: c, whiteSpace: 'nowrap', fontWeight: c === C.blue ? 700 : 400}}>{n} <span style={{color: C.dim, fontSize: 17}}>· {b - a + 1} lines</span></div>
            </React.Fragment>
          );
        })}
        <In at="mini" d={10} x={1636} y={200} w={280} from="up">
          <T s={22} w={700} c={C.dim}>Rust</T><T s={46} w={800} mono>14 lines</T>
          <T s={22} w={700} c={C.dim} style={{marginTop: 14}}>MIR</T><T s={46} w={800} mono><span>{Math.round(mix(14, 220, S.ease('mini', 30, 10)))}</span> lines</T>
        </In>
        <In at="bands" x={1636} y={480} w={280} from="fade">
          {[[C.blue, 'your code'], [C.teal, "Kani's library"], [C.slate, 'core']].map(([c, t]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}><div style={{width: 26, height: 16, borderRadius: 4, background: c}} /><T s={24} w={700} c={c}>{t}</T></div>)}
        </In>
      </> : null}
      <Cap at="bands" d={40} y={960} s={32}>only what the harness can reach is compiled</Cap>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-9-1 · The same function in C
const CFILE = [
  '_Bool first(struct std::option::Option<bool> o)', '{', '  …', 'bb0:', '  var_2 = *((unsigned char *)&o) - 2 == 0 ? 0 + 0 : 1;', '  switch(var_2)', '  {', '    case 0:', '      goto bb2;', '    case 1:', '      break;', '    default:', '    {',
  '    bb1:', '      /* unreachable code */', '      assert(0);', '      __CPROVER_assume(0);', '    }', '  }', 'bb3:', '  b = o.Some.0;', '  var_0 = b;', '  goto bb4;', 'bb2:', '  var_0 = 0;', 'bb4:', '  return var_0;', '}',
];
const CLINE = 4, TWO = CFILE[CLINE].indexOf('- 2') + 2;
export const S0203: React.FC = () => {
  const S = useS();
  const s = 18, X = 900, Y = 166, W = 920;
  const g = geo(s, true);
  // MIR labels fly to their places in the C: [label, C line, colour]
  const fly: [string, number, string][] = [['bb2', 23, C.gold], ['bb3', 19, C.blue], ['bb4', 25, C.teal]];
  const push = S.ease('push', 30);
  const ox = X + g.padL + TWO * g.cw + g.cw / 2, oy = Y + ly(s, CLINE) + g.lh / 2;
  return (
    <>
      <Crumb lit={1} />
      <div style={{opacity: 1 - 0.7 * push}}>
        <TPanel at={0} />
        <In at="cmd" x={TP.x} y={TP.y + panelH(24, 14) + 20} from="up"><Cmd k="o" s={22}>kani t.rs -Z unstable-options --gen-c</Cmd></In>
        <In at="cmd" d={14} x={TP.x} y={TP.y + panelH(24, 14) + 86} from="up">
          <div style={{display: 'flex', gap: 12}}>
            <span style={{fontFamily: MONO, fontSize: 19, color: C.dim, border: `2px solid ${C.line}`, borderRadius: 8, padding: '3px 10px'}}>t__…check_first.c</span>
            <span style={{fontFamily: MONO, fontSize: 19, color: C.text, border: `2px solid ${C.teal}`, borderRadius: 8, padding: '3px 10px'}}>t__…check_first.demangled.c</span>
          </div>
        </In>
        <In at="labels" x={TP.x} y={TP.y + panelH(24, 14) + 150} from="fade" out="labels" d={0}><T s={22} w={700} c={C.dim}>from the MIR:</T></In>
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.45 * push})`, transformOrigin: `${ox}px ${oy}px`}}>
        <Src x={X} y={Y} w={W} s={s} title="t__…check_first.demangled.c · empty ; lines cut" lines={CFILE.map(t => ({t, c: C.text}))} at="cmd" d={20} plain hl={[{at: 'push', a: CLINE + 1, b: CLINE + 1}]}>
          {S.on('unr') ? <div style={{position: 'absolute', left: g.padL + 6 * g.cw - 6, top: ly(s, 15), width: 10 * g.cw + 12, height: g.lh, border: `3px solid ${C.red}`, borderRadius: 6, opacity: S.lin('unr', 8, 14)}} /> : null}
          {S.on('push', 16) ? (
            <svg style={{position: 'absolute', left: g.padL + TWO * g.cw - 14, top: ly(s, CLINE) - 10, overflow: 'visible'}} width={g.cw + 28} height={g.lh + 20}>
              <ellipse cx={(g.cw + 28) / 2} cy={(g.lh + 20) / 2} rx={g.cw / 2 + 9} ry={g.lh / 2 + 6} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="80" strokeDashoffset={80 * (1 - S.ease('push', 14, 16))} />
            </svg>
          ) : null}
        </Src>
        {/* the labels: from a row under the t.rs panel to their lines in the C */}
        {S.on('labels') ? fly.map(([t, line, c], i) => {
          const p = S.ease('labels', 26, i * 6);
          const x0 = TP.x + 190 + i * 110, y0 = TP.y + panelH(24, 14) + 148;
          const x1 = X + g.padL - 6, y1 = Y + ly(s, line) - 1;
          return <div key={t} style={{position: 'absolute', left: mix(x0, x1, p), top: mix(y0, y1, p) - Math.sin(Math.PI * p) * 60, fontFamily: MONO, fontSize: mix(24, s, p), fontWeight: 700, color: c, border: `2px solid ${c}`, borderRadius: 6, padding: '0 6px', background: rgba(c, 0.15)}}>{t}:</div>;
        }) : null}
        {S.on('labels') ? (() => {
          const p = S.ease('unr', 24);
          const x0 = TP.x + 520, y0 = TP.y + panelH(24, 14) + 148, x1 = X + g.padL + 6 * g.cw - 6, y1 = Y + ly(s, 15) - 1;
          const lab = p < 0.6 ? 'unreachable' : 'assert(0)';
          return <div style={{position: 'absolute', left: mix(x0, x1, p), top: mix(y0, y1, p) - Math.sin(Math.PI * p) * 60, opacity: S.lin('labels', 10, 18) * (1 - interpolate(p, [0.85, 1], [0, 1], CL)), fontFamily: MONO, fontSize: mix(24, s, p), fontWeight: 700, color: C.red, border: `2px solid ${C.red}`, borderRadius: 6, padding: '0 6px', background: rgba(C.red, 0.15)}}>{lab}</div>;
        })() : null}
      </div>
      {S.on('unr', 24) ? <div style={{position: 'absolute', left: X + g.padL + 18 * g.cw, top: Y + ly(s, 15) - 4, opacity: S.lin('unr', 10, 24) * (1 - push), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.red, whiteSpace: 'nowrap'}}>← if it were reachable after all: a failed check</div> : null}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-9-2 · Pause beat 2
export const S0204: React.FC = () => {
  const S = useS();
  const s = 40, cw = s * 0.6, t = CFILE[CLINE].trim(), two = t.indexOf('- 2') + 2;
  const X = 960 - (t.length * cw) / 2, Y = 380;
  return (
    <>
      <Crumb lit={1} />
      <div style={{position: 'absolute', left: X, top: Y, fontFamily: MONO, fontSize: s, color: C.text, whiteSpace: 'pre'}}>{t}</div>
      <svg style={{position: 'absolute', left: X + two * cw - 20, top: Y - 14, overflow: 'visible'}} width={cw + 40} height={s * 1.4 + 20}>
        <ellipse cx={(cw + 40) / 2} cy={(s * 1.4 + 20) / 2} rx={cw / 2 + 14} ry={s * 0.7 + 6} fill="none" stroke={C.gold} strokeWidth={4} />
      </svg>
      <In at="q" x={260} y={560} w={1400} from="up">
        <T s={46} w={800} center><span style={{fontFamily: MONO}}>Option&lt;bool&gt;</span> is <span style={{fontFamily: MONO}}>None</span> when its byte is 2.</T>
        <T s={60} w={800} c={C.gold} center style={{marginTop: 14}}>Why 2?</T>
      </In>
      <Ring x={1760} y={250} />
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-10-1 · One byte, 256 values
export const S0205: React.FC = () => {
  const S = useS();
  const GX = 920, GY = 430, CS = 30, GP = 3;
  const cell = (v: number) => ({x: GX + (v % 16) * (CS + GP), y: GY + Math.floor(v / 16) * (CS + GP)});
  const gp = S.ease('grid', 30);
  const nd = S.ease('none', 18);
  const lk = S.ease('link', 18);
  const c2 = cell(2);
  const IX = 1500, IY = 720;
  return (
    <>
      <Crumb lit={1} />
      <TPanel at={0} />
      <Pane x={900} y={170} w={920} title="RUSTFLAGS=-Zprint-type-sizes kani t.rs" term at="print" s={19}>
        <Txt s={19} lines={[
          {t: 'print-type-size type: `std::option::Option<bool>`: 1 bytes, alignment: 1 bytes', at: 'print'},
          {t: 'print-type-size     variant `Some`: 1 bytes', at: S.at('print') + 8},
          {t: 'print-type-size         field `.0`: 1 bytes', at: S.at('print') + 16},
          {t: 'print-type-size     variant `None`: 0 bytes', at: S.at('print') + 24, c: C.violet},
        ]} />
      </Pane>
      <In at="grid" x={GX} y={GY - 44} from="fade"><T s={24} w={700} c={C.dim}>every value one byte can hold: 0 to 255</T></In>
      <Illus x={GX + 420} y={GY - 82} t="for example: one byte" at="grid" />
      {S.on('grid') ? Array.from({length: 256}, (_, v) => {
        const {x, y} = cell(v);
        const show = clamp01(gp * 1.3 - (v / 256) * 0.3);
        const isB = v < 2 && S.on('bool', v * 6);
        const isN = v === 2 && nd > 0.9;
        const col = isB ? C.blue : isN ? C.violet : C.line;
        return <div key={v} style={{position: 'absolute', left: x, top: y, width: CS, height: CS, borderRadius: 4, opacity: show, background: isB || isN ? rgba(col, 0.6) : rgba(C.slate, 0.12), border: `1.5px solid ${isB || isN ? col : rgba(C.slate, 0.3)}`, boxSizing: 'border-box'}} />;
      }) : null}
      {[0, 1].map(v => S.on('bool', v * 6) ? <div key={v} style={{position: 'absolute', left: cell(v).x - 4, top: GY + 4 * (CS + GP) + 540 - 540, opacity: 0}} /> : null)}
      <In at="bool" x={IX} y={GY} from="left"><div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
        <span style={{fontFamily: MONO, fontSize: 26, color: C.blue}}>0 · false</span><span style={{fontFamily: MONO, fontSize: 26, color: C.blue}}>1 · true</span>
      </div></In>
      <In at="none" d={14} x={IX} y={GY + 96} from="left"><span style={{fontFamily: MONO, fontSize: 26, color: C.violet, fontWeight: 700}}>2 · None</span></In>
      {S.on('none') && nd < 1 ? <div style={{position: 'absolute', left: c2.x - 10, top: mix(GY - 160, c2.y, nd) - 10, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.bg, background: C.violet, borderRadius: 8, padding: '2px 8px'}}>None</div> : null}
      {S.on('link') ? <>
        <Svg><path d={`M${c2.x + CS / 2},${c2.y + CS} C ${c2.x + 60},${IY + 60} ${IX - 120},${IY + 40} ${IX - 8},${IY + 30}`} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="900" strokeDashoffset={900 * (1 - lk)} /></Svg>
        <div style={{position: 'absolute', left: IX, top: IY, opacity: lk, fontFamily: MONO, fontSize: 22, color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 10, padding: '8px 12px', whiteSpace: 'pre'}}>… <span style={{border: `2px solid ${C.gold}`, borderRadius: 99, padding: '0 6px'}}>- 2</span> == 0 …</div>
        <div style={{position: 'absolute', left: IX, top: IY + 70, opacity: lk, width: 320, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>Kani models the bytes</div>
      </> : null}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-10-2 · Logs
const LINES = DEBUG as string[];
export const S0206: React.FC = () => {
  const S = useS();
  const X = 100, Y = 190, W = 1120, H = 560, s = 15.5, lh = 23;
  const nr = S.ease('narrow', 22);
  const scroll = S.on('stream') ? Math.min(LINES.length - 20, (S.f - S.at('stream')) * 0.35) * (1 - 0) : 0;
  const frozen = S.on('narrow') ? Math.min(LINES.length - 20, (S.at('narrow') - S.at('stream')) * 0.35) : scroll;
  const off = S.on('narrow') ? frozen : scroll;
  const first = Math.floor(off);
  // after narrowing: only kani_middle lines keep their height
  const rows = LINES.slice(first, first + 22);
  let y = 0;
  return (
    <>
      <Crumb lit={1} />
      <In at="stream" x={X} y={150 - 8} from="fade" out="narrow"><Cmd k="g" s={22}>kani t.rs --debug</Cmd></In>
      <In at="narrow" x={X} y={150 - 8} from="fade"><Cmd k="g" s={22}>KANI_LOG="kani_compiler::kani_middle=debug" kani t.rs</Cmd></In>
      <Pane x={X} y={Y + 20} w={W} h={H} title="terminal" term at="stream" s={20}>
        <div style={{position: 'relative', height: H - 60, overflow: 'hidden'}}>
          {nr > 0 ? LINES.filter(l => /kani_middle/.test(l)).map((l, i) => <div key={'m' + i} style={{position: 'absolute', left: 0, top: i * lh, height: lh, fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: C.text, opacity: clamp01(nr * 2 - 0.6 - i * 0.03)}}>{l}</div>) : null}
          {nr < 1 ? rows.map((l, i) => {
            const keep = /kani_middle/.test(l);
            const hgt = mix(lh, 3, nr);
            const top = y - (off - first) * lh * (1 - nr);
            y += hgt;
            return keep || nr < 0.98
              ? <div key={first + i} style={{position: 'absolute', left: 0, top, height: hgt, overflow: 'hidden', fontFamily: MONO, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: keep && nr > 0 ? C.text : '#9aa3b5', opacity: 1 - nr, background: !keep && nr > 0.5 ? rgba(C.slate, 0.35) : undefined}}>{nr > 0.5 && !keep ? '' : l}</div>
              : <div key={first + i} style={{position: 'absolute', left: 0, top, width: '100%', height: 2, background: rgba(C.slate, 0.4)}} />;
          }) : null}
        </div>
      </Pane>
      <In at="stream" d={6} x={1270} y={230} w={560} from="fade" out="narrow">
        <T s={26} w={700} c={C.dim}>debug lines, this small example</T>
        <T s={84} w={800} mono>{Math.round(mix(0, 1017, S.ease('stream', 90, 4))).toLocaleString('en-US')}</T>
        <T s={22} w={600} c={C.dim}>lines of output in all</T>
      </In>
      <In at="narrow" d={10} x={1270} y={230} w={560} from="fade">
        <T s={26} w={700} c={C.dim}>one module of Kani's compiler</T>
        <T s={84} w={800} mono>144</T>
        <T s={22} w={600} c={C.dim}>lines, at debug level</T>
      </In>
      <In at="narrow" d={30} x={X} y={Y + H + 40} w={W} from="up">
        <div style={{fontFamily: MONO, fontSize: 19, color: C.text, background: '#0b0c10', border: `2px solid ${C.teal}`, borderRadius: 10, padding: '10px 14px', whiteSpace: 'nowrap', overflow: 'hidden'}}>DEBUG kani_compiler::kani_middle::provide run_mir_passes, def_id=DefId(0:4 ~ t[8d3a]::first)</div>
      </In>
      <In at="trace" x={1270} y={560} w={560} from="up">
        <div style={{boxSizing: 'border-box', width: 560, borderRadius: 18, background: C.panel, border: `3px solid ${C.slate}`, padding: '18px 22px', position: 'relative', color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Lk k="s" s={30} /><T s={26} w={800}>trace level · reachability graph</T></div>
          <T s={22} w={600} c={C.dim} style={{marginTop: 6}}>need a debug build of Kani (<span style={{fontFamily: MONO}}>KANI_REACH_DEBUG</span>)</T>
          <svg width={500} height={120} style={{marginTop: 10}}>
            {[[60, 60, 170, 25], [60, 60, 170, 95], [170, 25, 300, 25], [170, 95, 300, 70], [300, 25, 430, 50], [300, 70, 430, 50]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={rgba(C.slate, 0.35)} strokeWidth={3} />)}
            {[[60, 60], [170, 25], [170, 95], [300, 25], [300, 70], [430, 50]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={14} fill={C.panel2} stroke={rgba(C.slate, 0.45)} strokeWidth={3} />)}
          </svg>
        </div>
      </In>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-11-1 · Talking to CBMC directly (the fault beat)
const PRE = ['CBMC version 6.11.0 (cbmc-6.11.0) 64-bit arm64 macos', 'Reading GOTO program from file …', 'Generating GOTO Program', 'Adding CPROVER library (arm64)', 'Removal of function pointers and virtual functions'];
export const S0207: React.FC = () => {
  const S = useS();
  const sp = S.ease('split', 26);
  const A = 'kani loops.rs -Z unstable-options --output-format old', H = '--cbmc-args', B = '--show-loops';
  const cw = 24 * 0.6;
  const BX = 960 - ((A.length + H.length + B.length + 2) * cw) / 2;
  const off = S.on('crash') ? clamp01((S.f - S.at('crash', 8)) / 20) : 0;
  const tS = 16;
  return (
    <>
      <Crumb lit={2} />
      <In at="bar" x={100} y={130} from="left"><T s={44} w={800}>Talking to CBMC directly</T></In>
      {S.on('bar') ? <>
        <div style={{position: 'absolute', left: mix(BX, 100, sp), top: mix(250, 300, sp), opacity: S.lin('bar', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text, background: '#0b0c10', border: `2px solid ${sp > 0.5 ? C.teal : C.line}`, borderRadius: 10, padding: '8px 14px', whiteSpace: 'pre'}}>{A}</div>
          {sp > 0.5 ? <T s={22} w={700} c={C.teal} style={{marginTop: 6, opacity: sp}}>Kani's arguments</T> : null}
        </div>
        <div style={{position: 'absolute', left: mix(BX + (A.length + 1) * cw + 28, 1040, sp), top: mix(250, 300, sp), opacity: S.lin('bar', 10), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 10, padding: '8px 14px', whiteSpace: 'pre'}}>{H}</div>
        <div style={{position: 'absolute', left: mix(BX + (A.length + H.length + 2) * cw + 56, 1300, sp), top: mix(250, 300, sp), opacity: S.lin('bar', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 24, color: C.text, background: '#0b0c10', border: `2px solid ${sp > 0.5 ? C.slate : C.line}`, borderRadius: 10, padding: '8px 14px', whiteSpace: 'pre'}}>{B}</div>
          {sp > 0.5 ? <T s={22} w={700} c={C.slate} style={{marginTop: 6, opacity: sp}}>CBMC's arguments</T> : null}
        </div>
        {sp > 0.8 ? <div style={{position: 'absolute', left: 100 + 15 * cw + 12, top: 252, opacity: S.lin('split', 10, 20)}}><Lk k="o" s={30} /></div> : null}
      </> : null}
      <In at="split" d={24} x={100} y={410} from="fade"><T s={24} w={600} c={C.dim}>in Kani 0.68 the switch itself needs <span style={{fontFamily: MONO, color: C.orange}}>-Z unstable-options</span></T></In>
      {/* two terminals: without and with the old output format */}
      {S.on('two') ? (
        <Fx x={100} y={480} w={850} h={330} style={{opacity: 1 - 0.5 * S.lin('crash', 16, 34)}} effects={off > 0.01 ? [tvSignalOff({amount: off})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#0b0c10', border: `2px solid ${C.line}`, overflow: 'hidden', opacity: S.lin('two', 10)}}>
            <div style={{padding: '10px 14px', background: C.panel, fontFamily: MONO, fontSize: 15, color: C.dim}}>without --output-format old</div>
            <div style={{padding: '8px 14px'}}>
              <Txt s={tS} lines={[{t: '$ kani loops.rs -Z unstable-options --cbmc-args --show-loops', c: C.text}, ...PRE.map((t, i) => ({t, at: S.at('two') + 10 + i * 6}))]} />
            </div>
          </div>
        </Fx>
      ) : null}
      <In at="crash" d={34} x={100} y={480 + 130} w={850} from="pop"><div style={{textAlign: 'center'}}><span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.text, background: rgba(C.bg, 0.9), border: `3px solid ${C.red}`, borderRadius: 14, padding: '10px 24px'}}>no signal: Kani crashed, no report</span></div></In>
      {S.on('crash', 28) ? (
        <div style={{position: 'absolute', left: 100, top: 830, width: 850, opacity: S.lin('crash', 10, 28)}}>
          <div style={{fontFamily: MONO, fontSize: 16, lineHeight: 1.45, color: C.red}}>thread '&lt;unnamed&gt;' panicked at kani-driver/src/cbmc_output_parser.rs:477:21:<br />called `Result::unwrap()` on an `Err` value: Error("data did not match any<br />variant of untagged enum ParserItem", line: 0, column: 0)</div>
        </div>
      ) : null}
      <Pane x={970} y={480} w={850} title="with --output-format old" term at="two" d={6} s={20}>
        <Txt s={tS} lines={[{t: '$ kani loops.rs -Z unstable-options --output-format old \\', c: C.text}, {t: '      --cbmc-args --show-loops', c: C.text}, ...PRE.map((t, i) => ({t, at: S.at('two') + 16 + i * 6})),
          {t: 'Loop _RNvCskxCDb1bS9oT_5loops17initialize_prefix.0:', c: C.gold, at: 'old'}, {t: '  file loops.rs line 11 column 5 function initialize_prefix', c: C.gold, at: S.at('old') + 6}]} />
      </Pane>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-11-2 · A label for one loop
const LABEL = '_RNvCskxCDb1bS9oT_5loops17initialize_prefix.0';
const NEW = '6JP7pnlEvdt';
export const S0208: React.FC = () => {
  const S = useS();
  const s = 44, cw = s * 0.6, X = 960 - (LABEL.length * cw) / 2, Y = 330;
  const H0 = 6, H1 = 17; // the crate hash, rolled
  const rollT = S.on('roll') ? S.f - S.at('roll') : -1;
  const chars = LABEL.split('').map((c, i) => {
    if (i < H0 || i >= H1 || rollT < 0) return c;
    if (rollT > 26 + (i - H0) * 2) return NEW[i - H0];
    const pool = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    return pool[Math.floor((rollT * 7 + i * 13) % pool.length)];
  });
  const brace = (a: number, b: number, t: string, c: string, at: string, d = 0, row = 0) => S.on(at, d) ? (
    <React.Fragment key={t}>
      <Svg><path d={`M${X + a * cw + 4},${Y + s * 1.5} v14 H${X + b * cw - 4} v-14 M${X + (a + b) / 2 * cw},${Y + s * 1.5 + 14} v${14 + row * 60}`} fill="none" stroke={c} strokeWidth={4} opacity={S.lin(at, 10, d)} /></Svg>
      <div style={{position: 'absolute', left: X + (a + b) / 2 * cw - 200, width: 400, top: Y + s * 1.5 + 34 + row * 60, textAlign: 'center', opacity: S.lin(at, 10, d), fontFamily: FONT, fontSize: 28, fontWeight: 700, color: c}}>{t}</div>
    </React.Fragment>
  ) : null;
  return (
    <>
      <Crumb lit={2} />
      <In at="label" x={100} y={150} from="left"><T s={40} w={800}>What <span style={{fontFamily: MONO}}>--show-loops</span> gives you: a label</T></In>
      <In at="label" x={X} y={Y} from="up">
        <div style={{fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>
          {chars.map((c, i) => <span key={i} style={{color: i >= 26 && i < 43 && S.on('parts') ? C.blue : i >= 43 ? C.gold : i >= H0 && i < H1 && rollT >= 0 ? C.amber : C.text, fontWeight: i >= 26 && i < 43 && S.on('parts') ? 700 : 400}}>{c}</span>)}
        </div>
      </In>
      {brace(0, 43, 'mangled function name', C.blue, 'parts')}
      {brace(43, 45, 'loop index 0', C.gold, 'parts', 12, 1)}
      <In at="roll" d={40} x={X + H0 * cw} y={Y - 70} from="fade"><T s={26} w={700} c={C.amber}>another build (for example): a different name</T></In>
      <In at="roll" d={60} x={X} y={Y + 230} w={LABEL.length * cw} from="up">
        <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.bg, background: C.amber, borderRadius: 12, padding: '8px 20px'}}>copy it fresh each time</div>
      </In>
      <In at="sum" x={X} y={700} from="up">
        <div style={{position: 'relative', display: 'inline-block', fontFamily: MONO, fontSize: 28, color: '#c9ced8', whiteSpace: 'pre'}}>
          Complete - 1 successfully verified harnesses, 0 failures, 1 total.
          <div style={{position: 'absolute', left: -6, top: '52%', height: 4, width: `${102 * S.ease('sum', 14, 14)}%`, background: C.red}} />
        </div>
      </In>
      <In at="sum" d={26} x={X} y={760} from="up"><T s={30} w={700} c={C.red}>ignore this: nothing was verified</T></In>
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-12-1 · One bound per loop
const FNX = 100, FNY = 190, FNW = 840, FNS = 22;
const FnPanel: React.FC<{at?: any; eq?: number; clip?: number}> = ({at = 0, eq = 0, clip = 0}) => {
  const g = geo(FNS, true);
  return (
    <Src x={FNX} y={FNY} w={FNW} s={FNS} title="docs/src/tutorial/loops-unwinding/src/lib.rs" lines={LOOP_FN} at={at}>
      {eq > 0 ? <div style={{position: 'absolute', left: g.padL + 14 * g.cw - 3, top: ly(FNS, 6) + 2, width: 3 * g.cw + 6, height: g.lh - 4, borderRadius: 6, background: rgba(C.gold, 0.5 * eq), border: `2px solid ${rgba(C.gold, eq)}`}} /> : null}
      {clip > 0 ? <>
        <div style={{position: 'absolute', left: 0, top: ly(FNS, 6), width: FNW, height: g.lh, background: rgba(C.gold, 0.12 * clip)}} />
        <svg style={{position: 'absolute', left: FNW - 120, top: ly(FNS, 6) - 14 - (1 - clip) * 40, opacity: clip}} width={40} height={60}><path d="M12,50 V12 Q12,4 20,4 Q28,4 28,12 V44 Q28,54 20,54 Q8,54 8,44 V18" fill="none" stroke={C.gold} strokeWidth={4} strokeLinecap="round" /></svg>
        <div style={{position: 'absolute', left: FNW - 76, top: ly(FNS, 6) + 2, opacity: clip, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.bg, background: C.gold, borderRadius: 6, padding: '0 8px'}}>:12</div>
      </> : null}
    </Src>
  );
};
export const S0209: React.FC = () => {
  const S = useS();
  return (
    <>
      <Crumb lit={2} />
      <FnPanel at="code" clip={S.ease('clip', 16, 40)} />
      <Src x={980} y={FNY} w={840} s={FNS} title="…/loops-unwinding/src/lib.rs · harness" lines={LOOP_H} at="code" d={10} hl={[{at: 'code', a: 3, b: 3, until: 'run'}]} />
      <Pane x={100} y={680} w={1720} title="terminal" term at="run" s={20}>
        <Txt s={19} lines={[
          {t: '$ kani loops.rs', c: C.text}, {t: '   - Status: FAILURE', c: C.red, at: S.at('run') + 8}, {t: '   - Description: "unwinding assertion loop 0"', at: S.at('run') + 8},
          {t: ' ** 1 of 52 failed (51 undetermined)', c: C.red, at: S.at('run') + 16},
          {t: '$ kani loops.rs -Z unstable-options --cbmc-args --unwindset _RNvCskxCDb1bS9oT_5loops17initialize_prefix.0:12', c: C.gold, at: 'clip'},
        ]} />
      </Pane>
      {S.on('clip') ? <div style={{position: 'absolute', left: 1772, top: 688 + 30 + 4 * 27.5, opacity: S.lin('clip', 10)}}><Lk k="o" s={24} /></div> : null}
      <Legend at={0} />
    </>
  );
};

// ---------------------------------------------------------------- 7-12-2 · Pause beat 3, then the real bug
export const S0210: React.FC = () => {
  const S = useS();
  const BX = 200, BY = 760, CS = 96, GP = 10;
  const tw = S.at('walk');
  const step = S.on('walk') ? Math.min(10, Math.floor((S.f - tw) / 7)) : -1;
  const gh = S.on('ghost') ? S.ease('ghost', 14) : 0;
  const idx = S.on('ghost') ? 10 : Math.min(step, 9);
  const eq = S.on('eq') ? Math.abs(Math.sin((S.f - S.at('eq')) / 6)) * (1 - S.lin('eq', 30, 30)) + S.lin('eq', 30, 30) * 0.5 : 0;
  return (
    <>
      <Crumb lit={2} />
      <FnPanel eq={eq} clip={1} />
      <In at="q" x={980} y={200} w={700} from="fade" out="fail">
        <T s={38} w={800} lh={1.2}>Twelve turns: more than the loop can ever take.</T>
        <T s={34} w={600} c={C.dim} style={{marginTop: 10}}>What does Kani report?</T>
      </In>
      <Ring x={1760} y={250} />
      <Pane x={980} y={200} w={840} title="terminal" term at="fail" s={20}>
        <Txt s={19} lines={[{t: ' ** 1 of 52 failed', c: C.red}, {t: 'Failed Checks: index out of bounds: the length', c: C.text}, {t: '  is less than or equal to the given index', c: C.text}, {t: ' File: "loops.rs", line 12, in initialize_prefix'}]} />
      </Pane>
      <Stamp x={1000} y={420} ok={false} at="fail" d={10} s={30} />
      <In at="walk" x={BX} y={BY - 70} from="fade"><T s={28} w={700} c={C.dim}><span style={{fontFamily: MONO, color: C.text}}>buffer: [u8; 10]</span> · <span style={{fontFamily: MONO, color: C.gold}}>length = 10</span></T></In>
      {S.on('walk') ? Array.from({length: 11}, (_, i) => {
        const ghost = i === 10;
        if (ghost && gh <= 0) return null;
        const done = !ghost && i < idx;
        return (
          <div key={i} style={{position: 'absolute', left: BX + i * (CS + GP), top: BY, width: CS, height: CS, boxSizing: 'border-box', borderRadius: 12, opacity: ghost ? gh : S.lin('walk', 8, i * 2), border: ghost ? `3px dashed ${C.red}` : `3px solid ${done ? C.green : C.line}`, background: ghost ? rgba(C.red, 0.12) : done ? rgba(C.green, 0.12) : C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, color: ghost ? C.red : C.dim}}>
            {ghost ? '[10]' : i}
          </div>
        );
      }) : null}
      {step >= 0 ? (
        <div style={{position: 'absolute', left: BX + idx * (CS + GP) + CS / 2 - 18, top: BY + CS + 10, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: idx === 10 ? C.red : C.gold, textAlign: 'center', width: 36}}>▲<br />i</div>
      ) : null}
      <In at="ghost" d={10} x={BX + 10 * (CS + GP) - 20} y={BY - 70} from="fade"><T s={28} w={800} c={C.red}>past the end</T></In>
      <Cap at="eq" d={20} y={968} s={30} c={C.dim}>a tool for a debugging session, not a build script: the label is a mangled name</Cap>
      <Legend at={0} />
    </>
  );
};
