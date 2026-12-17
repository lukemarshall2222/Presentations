// Chapter 3: the small commands doc, pp, show and wc.
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {C, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus, W, Code, Lst, lY, lX, cw, LH, lstH, pw, Lb, M, Note, Term, PenCorner, CMD, AMB, PAPER, PINK, lerp, clamp01, mix} from './_shared';
import {WC, SPEC_N, CODE_N} from '../model';

// ================================================================ S0301 why3 doc: a portfolio
const SRC = `(*** build notes: not for readers *)
(** {2 Maximum of an array} *)
let cfg max_array (a:array int) ...
  (** the ghost result locates the maximum *)
(* a code comment stays in the code *)`;
export const S0301: React.FC = () => {
  const S = useS();
  const SX = 90, SY = 226, s = 27, w = 810;
  const cut = S.ease('s3', 12, 4), fall = S.ease('s3', 22, 16), set2 = S.ease('s2', 22, 4), set1 = S.ease('s1', 18, 4);
  const y0 = lY(SY, 0, s, true), lh = s * LH;
  const aC = SRC.split('\n')[2].indexOf('array int');
  const slide = S.ease('opt', 30, 24);
  const line = SRC.split('\n');
  return (
    <>
      <PenCorner tab={2} at="sheet" />
      <H color={CMD}>why3 doc</H>
      {/* the source sheet on the artist's table */}
      <In at="sheet" x={SX} y={SY} w={w} from="up">
        <Lst code={SRC} lang="cfg" s={s} w={w} edge={CMD} title="max_array.mlcfg" tag="illustration" op={i => (i === 1 ? 1 - S.lin('s3', 4, 14) : 1)} hl={S.on('s1') && !S.on('mark') ? [5] : S.on('s2') && !S.on('s1') ? [2, 4] : S.on('s3') && !S.on('s3', 14) ? [1] : []} hlColor={CMD}
          nodes={{3: <>{pw(line[2].slice(0, aC), 'cfg')}<span style={{borderBottom: `3px solid ${rgba('#7fb2ff', S.lin('link', 8))}`}}>array</span>{pw(line[2].slice(aC + 5), 'cfg')}</>}} />
      </In>
      {/* the knife and the strip it cuts off */}
      {S.on('s3', 14) && fall < 1 ? <div style={{position: 'absolute', left: SX + 6, top: y0 + fall * 420, width: w - 10, height: lh, lineHeight: `${lh}px`, transform: `rotate(${fall * -9}deg)`, background: W.code, border: `2px dashed ${AMB}`, boxSizing: 'border-box', paddingLeft: 26, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', opacity: 1 - fall * fall, color: W.comment}}>{line[0]}</div> : null}
      {S.on('s3') && cut < 1 ? <Svg><g transform={`translate(${lerp(SX, SX + w, cut)},${y0 + lh}) rotate(-20)`}><path d="M0,0 L46,-16 L52,-2 L10,6 Z" fill="#dfe6f5" /><rect x={46} y={-20} width={110} height={22} rx={8} fill="#a8662f" /></g></Svg> : null}
      {/* the HTML page */}
      <In at="sheet" d={10} x={960} y={SY} w={870} from="right">
        <div style={{position: 'relative', height: 330, background: '#fbfaf4', color: PINK, borderRadius: 8, boxShadow: '0 14px 34px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 42, background: '#d9dfec', borderRadius: '8px 8px 0 0', lineHeight: '42px', paddingLeft: 20, fontFamily: FONT, fontSize: 24, color: '#4a5678'}}>the page, in a browser</div>
          <div style={{position: 'absolute', left: 30, top: 62, fontFamily: FONT, fontWeight: 800, fontSize: 42, color: '#1b2444', opacity: set2}}>Maximum of an array</div>
          <div style={{position: 'absolute', left: 30, top: 146, fontFamily: MONO, fontSize: 25, color: '#28324f', whiteSpace: 'pre'}}>let cfg max_array (a:<span style={{color: S.on('link') ? '#1d58c4' : '#28324f', textDecoration: S.on('link') ? 'underline' : undefined}}>array</span> int) ...</div>
          <div style={{position: 'absolute', left: lerp(60, 600, set2), top: lerp(190, 140, set2), width: 250, fontFamily: FONT, fontSize: 25, fontStyle: 'italic', color: '#5a4a2c', opacity: S.lin('s2', 10, 4), lineHeight: 1.22}}>the ghost result locates the maximum</div>
          <div style={{position: 'absolute', left: 30, top: 260, fontFamily: MONO, fontSize: 25, color: '#6d7690', opacity: set1}}>(* a code comment stays in the code *)</div>
        </div>
      </In>
      {S.on('link') && !S.on('mark', 8) ? <Svg><path d="M1346,404 C1346,480 1700,420 1700,586" fill="none" stroke="#1d58c4" strokeWidth={5} strokeDasharray="600 600" strokeDashoffset={600 * (1 - S.ease('link', 22, 4))} opacity={1 - S.lin('mark', 8)} /></Svg> : null}
      <In at="link" d={14} out="mark" x={1500} y={588} w={330} from="up"><div style={{background: PAPER, color: PINK, borderRadius: 6, padding: '14px 20px', fontFamily: FONT, fontSize: 27, lineHeight: 1.3}}>where <M c="#24508f">array</M> is defined</div></In>
      <In at="mark" x={960} y={580} w={870} from="up">
        <div style={{display: 'grid', gridTemplateColumns: '200px 1fr', rowGap: 4, fontFamily: FONT, fontSize: 27, color: C.slate, border: `1.5px solid ${rgba(CMD, 0.5)}`, borderRadius: 12, padding: '10px 20px', background: rgba(C.panel, 0.9)}}>
          <M c={CMD}>{'{1 …} {6 …}'}</M><span>headings, levels 1 to 6</span><M c={CMD}>{'{h …}'}</M><span>raw HTML</span><M c={CMD}>`code`</M><span>set as code</span>
        </div>
      </In>
      {/* the portfolio case and its options */}
      <Svg>
        <g opacity={S.lin('opt', 12)}>
          <path d="M270,724 q0,-34 34,-34 h150 q34,0 34,34" fill="none" stroke="#5b3316" strokeWidth={16} />
          <rect x={90} y={724} width={580} height={250} rx={18} fill="#6b3b1c" stroke="#3a1f0d" strokeWidth={6} />
        </g>
      </Svg>
      {S.on('opt') ? [['--index', 0], ['--title', 1]].map(([t, i]: any) => (
        <div key={t} style={{position: 'absolute', left: 130 + i * 250, top: lerp(600, 742 - 18 * i, S.ease('opt', 24, 10 + (1 - i) * 10)), width: 230, height: 120, background: i ? '#fbfaf4' : PAPER, border: '2px solid #b7a67d', boxSizing: 'border-box', borderRadius: 6, color: PINK, fontFamily: MONO, fontWeight: 700, fontSize: 28, textAlign: 'center', paddingTop: 14, opacity: S.lin('opt', 8, 8)}}>{t}</div>
      )) : null}
      {S.on('opt') ? <div style={{position: 'absolute', left: 96, top: 820, width: 568, height: 148, borderRadius: '0 0 14px 14px', background: '#7d4722', opacity: S.lin('opt', 12), color: C.text}}>
        <div style={{position: 'absolute', left: 24, top: 38, background: PAPER, color: PINK, border: '3px solid #a58d63', borderRadius: 6, fontFamily: MONO, fontWeight: 700, fontSize: 28, padding: '8px 16px'}}>-o &lt;dir&gt;</div></div> : null}
      {S.on('css') ? <div style={{position: 'absolute', left: 350, top: lerp(700, 850, S.ease('css', 20)), width: 280, opacity: S.lin('css', 8), background: '#e3edf9', color: PINK, borderRadius: 6, boxSizing: 'border-box', padding: '8px 14px', height: 100}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28}}>style.css<svg viewBox="0 0 24 26" width={28} height={30} style={{marginLeft: 14, verticalAlign: 'middle'}}><path d="M6,12 V8 a6,6 0 0 1 12,0 V12" fill="none" stroke="#6b3b1c" strokeWidth={3} /><rect x={2} y={11} width={20} height={14} rx={3} fill="#b07f1a" /></svg></div><div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: '#4a5678'}}>kept if it exists</div></div> : null}
      <In at="opt" d={10} x={720} y={744} w={1110} from="right">
        <div style={{display: 'grid', gridTemplateColumns: '380px 1fr', rowGap: 7, fontFamily: FONT, fontSize: 27, color: C.slate}}>
          {[['-o, --output=<dir>', 'where the pages go'], ['--index, --no-index', 'an index page; on by default for several files'], ['--title=<title>', 'title of the index page'], ['--stdlib-url=<url>', 'links into the standard library']].map(([a, b]) => <React.Fragment key={a}><M c={CMD}>{a}</M><span>{b}</span></React.Fragment>)}
        </div>
      </In>
      <Illus x={1640} y={968} at="sheet" />
    </>
  );
};

// ================================================================ S0302 why3 pp: a box grater with four faces
export const S0302: React.FC = () => {
  const S = useS();
  const K4 = ['mlw', 'sexp', 'latex', 'dep'];
  let face = -1; K4.forEach((k, i) => { if (S.on(k)) face = i; });
  const since = face >= 0 ? S.f - S.at(K4[face]) : 99;
  const turn = Math.min(1, since / 12), sx = face >= 0 ? Math.abs(Math.cos(Math.PI * turn)) : 1;
  const shown = face < 0 ? 0 : turn < 0.5 ? Math.max(0, face - 1) : face;
  const rub = since > 12 && since < 40 ? Math.sin((since - 12) / 28 * Math.PI * 2) * 60 : 0;
  const size = 1 - 0.18 * S.ease('narrow', 10) * 0 - 0.22 * S.ease('mod', 14) - 0.24 * S.ease('obj', 14);
  const label = S.on('obj') ? 'file.mlw.Module.object' : S.on('mod') ? 'file.mlw.Module' : 'file.mlw';
  const GX = 430, GY = 440;
  const holes = (f: number) => Array.from({length: 20}, (_, i) => {
    const x = GX - 84 + (i % 4) * 56, y = GY + 90 + Math.floor(i / 4) * 62;
    const st = {fill: '#4d566c', stroke: '#e9edf6', strokeWidth: 3};
    return f === 0 ? <ellipse key={i} cx={x} cy={y} rx={19} ry={10} {...st} /> : f === 1 ? <path key={i} d={`M${x - 8},${y - 14} q-12,14 0,28 M${x + 8},${y - 14} q12,14 0,28`} stroke="#4d566c" strokeWidth={6} fill="none" /> : f === 2 ? <rect key={i} x={x - 20} y={y - 4} width={40} height={9} rx={4} {...st} /> : <g key={i}><circle cx={x - 12} cy={y} r={7} {...st} /><circle cx={x + 12} cy={y - 8} r={7} {...st} /><line x1={x - 6} y1={y - 2} x2={x + 6} y2={y - 6} stroke="#4d566c" strokeWidth={4} /></g>;
  });
  const out = (k: string, i: number, node: React.ReactNode, cap: string) => {
    const p = S.ease(k, 22, 22); if (!S.on(k, 22)) return null;
    const x = 850 + (i % 2) * 500, y = 396 + Math.floor(i / 2) * 290;
    return (
      <div key={k} style={{position: 'absolute', left: lerp(GX - 100, x, p), top: lerp(GY + 440, y, p), width: 470, height: 270, transform: `scale(${(0.5 + 0.5 * p) * (1 - (1 - size) * 0.14)})`, transformOrigin: '0 0', opacity: S.lin(k, 8, 22), color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.slate, marginBottom: 10}}><M c={CMD}>{k}</M> · {cap}</div>{node}
      </div>
    );
  };
  return (
    <>
      <H color={CMD}>why3 pp</H>
      <In at={0} x={100} y={226} w={1250} from="up"><Code lang="shell" size={27} code={'why3 pp [--output=mlw|sexp|latex|dep] [--prefix=<prefix>] \\\n  <filename> <file>[[.<Module>].<object>] ...'} /></In>
      <Svg>
        <g opacity={S.lin('grater', 10)}>
          <path d={`M${GX - 70},${GY - 10} q0,-64 70,-64 q70,0 70,64`} fill="none" stroke="#39425a" strokeWidth={22} />
          <g transform={`translate(${GX},0) scale(${Math.max(0.06, sx)},1) translate(${-GX},0)`}>
            <path d={`M${GX - 110},${GY - 10} H${GX + 110} L${GX + 150},${GY + 430} H${GX - 150} Z`} fill="#b6bfd4" stroke="#6c7690" strokeWidth={6} />
            {face >= 0 ? <text x={GX} y={GY + 40} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={800} fill="#1b2444">{K4[shown]}</text> : null}
            {holes(face < 0 ? 0 : shown)}
          </g>
        </g>
        {/* the block of cheese */}
        <g transform={`translate(${GX - 320},${GY + 120 + rub}) scale(${size})`} opacity={S.lin('grater', 10, 6)}>
          <path d="M0,40 L150,0 L176,24 L176,150 L26,190 L0,166 Z" fill="#f2c14e" stroke="#b07f1a" strokeWidth={5} /><path d="M0,40 L26,62 L176,24 M26,62 V190" fill="none" stroke="#b07f1a" strokeWidth={4} />
          <circle cx={80} cy={100} r={14} fill="#d79f2b" /><circle cx={130} cy={74} r={9} fill="#d79f2b" /><circle cx={120} cy={130} r={11} fill="#d79f2b" />
        </g>
      </Svg>
      <Lb at="grater" d={8} x={90} y={900} s={32} mono c="#f2c14e" wt={700}>{label}</Lb>
      <Lb at="mod" x={90} y={944} s={27} c={C.slate} wt={500}>{S.on('obj') ? 'one object in one module' : 'one module of the file'}</Lb>
      {out('mlw', 0, <Lst code={'let f (x: int) : int\n  requires { x > 0 }\n= x + 1'} s={27} w={450} edge={CMD} />, 'reformatted source')}
      {out('sexp', 1, <Lst code={'(Dlet (f)\n  (Efun (x)\n    (Eapply …)))'} lang="plain" s={27} w={450} edge={CMD} />, 'the parse tree')}
      {out('latex', 2, <div style={{background: '#fbfaf4', color: PINK, borderRadius: 12, width: 440, boxSizing: 'border-box', padding: '16px 0', textAlign: 'center', fontFamily: '"Times New Roman", Times, serif', fontSize: 34}}><div style={{fontStyle: 'italic'}}>even n</div><div style={{height: 3, background: PINK, width: 240, margin: '6px auto'}} /><div style={{fontStyle: 'italic'}}>even (n + 2)</div></div>, 'a typeset fragment')}
      {out('dep', 3, <svg viewBox="0 0 440 170" width={440} height={170}>{[[220, 34, 'A'], [110, 134, 'B'], [330, 134, 'C']].map(([x, y, t]: any) => <g key={t}><ellipse cx={x} cy={y} rx={56} ry={30} fill={rgba(CMD, 0.16)} stroke={CMD} strokeWidth={4} /><text x={x} y={y + 11} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text}>{t}</text></g>)}
        <g stroke={CMD} strokeWidth={5}><line x1={186} y1={60} x2={146} y2={98} /><line x1={254} y1={60} x2={294} y2={98} /></g><polygon points="0,0 -18,-10 -18,10" fill={CMD} transform="translate(138,106) rotate(137)" /><polygon points="0,0 -18,-10 -18,10" fill={CMD} transform="translate(302,106) rotate(43)" /></svg>, 'module dependencies')}
      <Note at="sexp" d={20} x={850} y={976}><M>sexp</M> needs Why3 built with S-expression support</Note>
      <Illus x={1640} y={240} at="grater" />
    </>
  );
};

// ================================================================ S0303 A cyanotype; dummy definitions; dot
export const S0303: React.FC = () => {
  const S = useS();
  const exp = S.ease('rules', 26, 4), lift = S.ease('rules', 24, 22);
  const dev = S.lin('dummy', 26);
  const swap = S.lin('prefix', 8, 10) * (1 - S.lin('prefix', 8, 64));
  const P = swap > 0.5 ? 'MY' : 'WHY';
  const sh = S.ease('share', 22, 4);
  const paper = mix('#c9d6c0', '#15457f', exp);
  const com = (t: string, n: string, i: number) => <div key={i} style={{opacity: clamp01(dev * 2 - i * 0.5), fontFamily: MONO, fontSize: 28, whiteSpace: 'pre', color: W.comment, lineHeight: 1.5}}>% \newcommand{'{\\'}<span style={{color: S.on('prefix') ? C.gold : W.comment, fontWeight: 700}}>{P}</span>{n}{'}[1]{…}'}</div>;
  return (
    <>
      <H color={CMD}>LaTeX and dependencies</H>
      <div style={{position: 'absolute', left: 100, top: 236, width: 860, height: 400, background: paper, borderRadius: 6, border: '10px solid #3b2a18', boxSizing: 'border-box', opacity: S.lin('glass', 8), color: C.text, boxShadow: exp > 0 && exp < 1 ? `0 0 ${90 * Math.sin(Math.PI * exp)}px #ffe9a8` : undefined}}>
        <div style={{opacity: clamp01(exp * 1.4 - 0.4), color: '#f2f7ff', fontFamily: '"Times New Roman", Times, serif', fontSize: 44, fontStyle: 'italic'}}>
          {[['', 'even 0', 60], ['even n', 'even (n + 2)', 420]].map(([a, b, x]: any) => <div key={b} style={{position: 'absolute', left: x, top: 120, width: 340, textAlign: 'center'}}><div style={{height: 58}}>{a}</div><div style={{height: 4, background: '#f2f7ff', margin: '0 20px 8px'}} />{b}</div>)}
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 300 - lift * 340, opacity: S.lin('glass', 10, 4) * (1 - clamp01(lift * 1.3)), transform: `rotate(${-lift * 8}deg)`}}>
        <Lst code={'inductive even int =\n| even0: even 0\n| evenS: forall n. even n -> even (n + 2)'} s={29} w={780} edge={CMD} title="printed with --output=latex" tag="illustration" />
      </div>
      <Lb at="rules" d={34} x={100} y={648} w={860} center s={26} c={C.slate} wt={500}>inference rules, set with the <M>mathpartir</M> package</Lb>
      <In at="glass" d={12} x={1010} y={236} w={810} from="right">
        <div style={{fontFamily: FONT, fontSize: 28, lineHeight: 1.5, color: C.slate}}><b style={{color: CMD}}>--output=latex</b> covers<br />· algebraic types<br />· logic symbols with a direct definition<br />· inductive predicates</div>
      </In>
      {/* dummy definitions */}
      {S.on('dummy') ? <div style={{position: 'absolute', left: 100, top: 710, width: 860, height: 210, boxSizing: 'border-box', background: W.code, border: `2px solid ${W.codeEdge}`, borderLeft: `6px solid ${CMD}`, borderRadius: 16, padding: '14px 24px', opacity: S.lin('dummy', 8), color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, display: 'flex', justifyContent: 'space-between'}}><span>dummy definitions, for you to fill in</span><span style={{fontStyle: 'italic'}}>illustration</span></div>
        {com('', 'var', 0)}{com('', 'field', 1)}
        <div style={{fontFamily: MONO, fontSize: 28, marginTop: 4, color: CMD, opacity: S.lin('prefix', 10)}}>--prefix=<span style={{color: C.gold, fontWeight: 700}}>{P}</span></div>
      </div> : null}
      {/* x1 and x' share a command */}
      {S.on('share') ? (
        <div style={{position: 'absolute', left: 100, top: 932, width: 860, height: 66, opacity: S.lin('share', 8), fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>
          <span style={{position: 'absolute', left: 60, top: 6}}>x<span style={{display: 'inline-block', color: AMB, transform: `translateY(${sh * 9}px) rotate(${sh * 14}deg)`, opacity: 1 - 0.55 * sh, textDecoration: sh > 0.5 ? 'line-through' : undefined}}>1</span></span>
          <span style={{position: 'absolute', left: 190, top: 6}}>x<span style={{display: 'inline-block', color: AMB, transform: `translateY(${sh * 9}px) rotate(${sh * 14}deg)`, opacity: 1 - 0.55 * sh, textDecoration: sh > 0.5 ? 'line-through' : undefined}}>'</span></span>
          <span style={{position: 'absolute', left: 300, top: 6, color: C.dim, opacity: sh}}>→</span>
          <span style={{position: 'absolute', left: 380, top: 6, opacity: sh, color: C.gold}}>\WHYvar{'{x}'}</span>
        </div>
      ) : null}
      {/* dot */}
      <In at="dot" x={1010} y={470} w={810} from="up">
        <div style={{height: 450, boxSizing: 'border-box', background: '#15457f', border: '10px solid #3b2a18', borderRadius: 6, color: '#f2f7ff', position: 'relative'}}>
          <div style={{position: 'absolute', left: 30, top: 24, fontFamily: MONO, fontSize: 29, fontWeight: 700, lineHeight: 1.5, whiteSpace: 'pre', color: '#f2f7ff'}}>{'digraph {\n  "A" -> "B";\n  "A" -> "C";\n}'}</div>
          <svg viewBox="0 0 380 340" width={380} height={340} style={{position: 'absolute', left: 390, top: 40}}>
            {[[190, 60, 'A'], [80, 250, 'B'], [300, 250, 'C']].map(([x, y, t]: any) => <g key={t}><ellipse cx={x} cy={y} rx={66} ry={40} fill="none" stroke="#f2f7ff" strokeWidth={5} /><text x={x} y={y + 13} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={700} fill="#f2f7ff">{t}</text></g>)}
            <g stroke="#f2f7ff" strokeWidth={5}><line x1={166} y1={100} x2={110} y2={198} /><line x1={214} y1={100} x2={270} y2={198} /></g><polygon points="0,0 -22,-12 -22,12" fill="#f2f7ff" transform="translate(104,210) rotate(120)" /><polygon points="0,0 -22,-12 -22,12" fill="#f2f7ff" transform="translate(276,210) rotate(60)" />
          </svg>
          <div style={{position: 'absolute', left: 30, bottom: 22, fontFamily: FONT, fontSize: 26, color: '#cfe0f8'}}><M c="#ffffff">--output=dep</M>: which module uses which</div>
        </div>
      </In>
      <Illus x={1640} y={948} at="glass" />
    </>
  );
};

// ================================================================ S0304 show's tabs, and wc: a page leaning to its specification (skew)
export const S0304: React.FC = () => {
  const S = useS();
  const tabs = ['attributes', 'formats', 'metas', 'printers', 'transformations'];
  const lift = S.ease('fmt', 16);
  const r = S.ease('ratio', 40, 6);
  const ang = 11 * r;
  const PW = 430, PH = 560, FXW = 700, FXH = 600, PX = 1110, PY = 232;
  const page = (
    <div style={{position: 'absolute', left: (FXW - PW) / 2, top: 20, width: PW, height: PH, background: '#f7f3e6', borderRadius: 6, border: '3px solid #b7a67d', boxSizing: 'border-box'}}>
      {S.on('hdr') ? <div style={{position: 'absolute', left: 20, top: 14, right: 20, height: 34, borderRadius: 6, background: '#d8b96a', opacity: S.lin('hdr', 10), fontFamily: FONT, fontSize: 24, fontWeight: 700, color: PINK, textAlign: 'center', lineHeight: '32px'}}>(* heading *)</div> : null}
      {WC.map(([k, l], i) => <div key={i} style={{position: 'absolute', left: 24, top: 64 + i * 26.5, width: Math.max(12, l * 5.9), height: 16, borderRadius: 8, background: k === 's' ? W.proved : '#8a93ab'}} />)}
    </div>
  );
  // the bubble sits on the leaning top edge
  const topX = PX + FXW / 2 - Math.tan(ang * Math.PI / 180) * PH;
  const ns = Math.round(SPEC_N * r), nc = Math.round(CODE_N * r);
  return (
    <>
      <H color={CMD}>why3 show and why3 wc</H>
      <In at="show" x={100} y={236} w={820} from="up"><Code lang="shell" size={30} code={S.on('fmt') ? '$ why3 show formats' : '$ why3 show <subcommand>'} /></In>
      {tabs.map((t, i) => {
        const up = t === 'formats' ? lift : 0;
        return <In key={t} at="show" d={8 + i * 5} x={100 + up * 20} y={336 + i * 62} w={380} from="left">
          <div style={{height: 54, lineHeight: '50px', boxSizing: 'border-box', borderRadius: '8px 22px 22px 8px', paddingLeft: 22, background: up > 0.1 ? rgba(CMD, 0.2 + 0.15 * up) : rgba(C.panel2, 0.95), border: `2px solid ${up > 0.1 ? CMD : C.line}`, fontFamily: MONO, fontSize: 29, fontWeight: 700, color: up > 0.1 ? '#ffffff' : C.slate}}>{t}</div></In>;
      })}
      <In at="fmt" d={8} x={530} y={336} w={390} from="right">
        <div style={{borderRadius: 14, border: `2px solid ${rgba(CMD, 0.7)}`, background: W.code, padding: '14px 24px', color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim}}>example, not its exact output</div>
          {['WhyML', 'micro-C', 'micro-Python', 'MLCFG', 'Coma'].map(t => <div key={t} style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, lineHeight: 1.42}}>{t}</div>)}
        </div>
      </In>
      <In at="wc" x={100} y={680} w={820} from="up"><Code lang="shell" size={30} code={S.on('ratio') ? '$ why3 wc -f max_array.mlcfg' : S.on('tok') ? '$ why3 wc -t max_array.mlcfg' : '$ why3 wc max_array.mlcfg'} /></In>
      {[['wc', '-l, --lines', 'count lines (the default)'], ['tok', '-t, --tokens', 'count tokens'], ['ratio', '-f, --factor', 'ratio of specification over code'], ['hdr', '-a, --do-not-skip-header', 'count heading comments too']].map(([k, a, b], i) => (
        <In key={k} at={k} d={6} x={110} y={778 + i * 50} from="left"><div style={{display: 'flex', whiteSpace: 'nowrap', fontFamily: FONT, fontSize: 28, color: C.slate}}><span style={{width: 420, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: CMD}}>{a}</span>{b}</div></In>
      ))}
      {/* the page on its shelf */}
      <div style={{position: 'absolute', left: PX, top: PY + 40, width: FXW, height: FXH, opacity: S.lin('wc', 10), color: C.text}}>
        <Fx w={FXW} h={FXH} effects={r > 0.01 ? [skew({x: -ang, y: 0, origin: [0.5, 0.965]})] : []}>{page}</Fx>
      </div>
      <Svg>
        <g opacity={S.lin('wc', 10)}>
          <rect x={1060} y={PY + 40 + PH + 20} width={800} height={18} rx={6} fill="#8a6537" /><rect x={1110} y={PY + 40 + PH + 38} width={26} height={36} fill="#6e4f27" /><rect x={1784} y={PY + 40 + PH + 38} width={26} height={36} fill="#6e4f27" />
          <g transform={`translate(${topX},${PY + 38})`}>
            <rect x={-120} y={-22} width={240} height={40} rx={20} fill="#d7ef9a" stroke="#5c6685" strokeWidth={6} /><line x1={-30} y1={-20} x2={-30} y2={16} stroke="#5c6685" strokeWidth={3} /><line x1={30} y1={-20} x2={30} y2={16} stroke="#5c6685" strokeWidth={3} />
            <ellipse cx={-72 * r} cy={-3} rx={22} ry={12} fill="#ffffff" stroke="#8ba34a" strokeWidth={3} />
          </g>
        </g>
      </Svg>
      <In at="wc" d={12} x={1060} y={900} from="fade"><div style={{display: 'flex', gap: 34, fontFamily: FONT, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap', color: C.text}}><span style={{color: W.proved}}>▬ specification{S.on('ratio') ? `: ${ns} lines` : ''}</span><span style={{color: '#aeb6cc'}}>▬ code{S.on('ratio') ? `: ${nc} lines` : ''}</span></div></In>
      <Note at="ratio" d={30} x={1060} y={946}>counted by hand, for the picture</Note>
      <Illus x={1640} y={950} at="wc" />
    </>
  );
};
void cw; void lstH; void Term;
