// Chapters 5 and 6: tokens; grammars and BNF.
import React from 'react';
import {magnify} from '@remotion/effects/magnify';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, rnd} from '../kit';
import {Foot} from '../lib';
import {P, Fx, Illus, lerp, n, layoutTree, TreeView, Tok, TokSub, Gram, nt, TT} from '../motifs';

// ---------------------------------------------------------------- S0501 Tokens
const RIB = 'while x <= y do';
const GROUPS: [number, number][] = [[0, 4], [6, 6], [8, 9], [11, 11], [13, 14]];
const RS = 72, RW = RS * 0.6, RX = 960 - (RIB.length * RW) / 2, RY = 300;
export const S0501: React.FC = () => {
  const S = useS();
  const le = RX + 9 * RW;
  const x0 = RX - 60, x2 = RX + RIB.length * RW + 60;
  const lensX = !S.on('lens') ? x0 : S.f < S.at('le') + 30 ? lerp(x0, le, S.ease('lens', 70)) : lerp(le, x2, S.ease('dote', 40, -20));
  const lensO = S.on('lens') ? Math.min(S.lin('lens', 10), 1 - S.lin('dote', 12, 24)) : 0;
  const chipped = (g: [number, number]) => lensX >= RX + ((g[0] + g[1] + 1) / 2) * RW;
  const ribbon = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 260}}>
      {GROUPS.map((g, i) => chipped(g) ? <div key={i} style={{position: 'absolute', left: RX + g[0] * RW - 8, top: 76, width: (g[1] - g[0] + 1) * RW + 16, height: RS * 1.4, borderRadius: 14, background: rgba(P.tok, 0.16), border: `3px solid ${P.tok}`}} /> : null)}
      {RIB.split('').map((ch, i) => <div key={i} style={{position: 'absolute', left: RX + i * RW, top: 80, width: RW, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: RS, color: P.raw}}>{ch}</div>)}
    </div>
  );
  return (
    <>
      <H color={P.tok}>Words of a language: tokens</H>
      <In at="ribbon" x={0} y={RY - 80} w={1920} h={260} from="fade">
        <Fx w={1920} h={260} effects={lensO > 0 ? [magnify({center: [lensX / 1920, 0.5], magnification: 190, size: 96, feather: 6, opacity: lensO})] : []}>{ribbon}</Fx>
        {lensO > 0 ? <div style={{position: 'absolute', left: lensX - 100, top: 30, width: 200, height: 200, borderRadius: 200, border: `6px solid ${C.gold}`, opacity: lensO, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}} /> : null}
      </In>
      {S.on('ribbon') ? <Illus x={RX} y={RY + 190} t="for example" /> : null}
      <In at="le" x={le - 240} y={RY + 190} w={560}><T s={28} w={700} c={P.tok} center>one unit, not {'<'} then =</T></In>
      <In at="dote" x={160} y={600} w={800}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26, fontFamily: FONT, fontWeight: 800, fontSize: 54}}>
          <span><span style={{background: rgba(C.blue, 0.3), borderRadius: 6}}>dot</span>e</span>
          <span style={{color: P.bad}}>≠</span>
          <span><span style={{background: rgba(C.blue, 0.3), borderRadius: 6}}>dot</span></span>
          <T s={28} w={700} c={C.dim}>no relation</T>
        </div>
      </In>
      <In at="tok" x={160} y={720} w={1600}><T s={32} w={700}><span style={{color: P.tok}}>tokens</span> (terminals) · <span style={{color: C.dim}}>lexical syntax: characters → tokens</span></T></In>
      <In at="kw" x={160} y={810} w={900}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Tok s={34}>if</Tok><Tok s={34}>while</Tok>
          <T s={28} w={700} c={C.dim}>keywords · </T>
          <T s={28} w={800} c={C.gold}>🔒 reserved: not usable as names</T>
        </div>
      </In>
      <In at="spell" x={1100} y={790} w={720}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <TokSub t="while" s={36} />
          <T s={34} w={700} c={C.dim}>is spelled</T>
          <span style={{fontFamily: MONO, fontSize: 40, color: P.raw, borderBottom: `3px dashed ${C.dim}`}}>while</span>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0502 Same operation, different spellings
const FLAPS = [['not equal', '≠', '<>', '!='], ['equal', '=', '=', '=='], ['integer divide', 'div', 'div', '/'], ['remainder', 'mod', 'mod', '%']];
const Flap: React.FC<{a: string; b: string; p: number}> = ({a, b, p}) => {
  const ang = p * 180;
  const txt = ang < 90 ? a : b;
  const rot = ang < 90 ? ang : ang - 180;
  return (
    <div style={{perspective: 700, width: 220, height: 80}}>
      <div style={{width: '100%', height: '100%', transform: `rotateX(${rot}deg)`, borderRadius: 10, background: 'linear-gradient(180deg, #2b3456 0%, #222a48 49%, #10162b 50%, #1d2440 100%)', border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 46, color: P.raw, boxShadow: '0 8px 18px rgba(0,0,0,0.5)'}}>{txt}</div>
    </div>
  );
};
export const S0502: React.FC = () => {
  const S = useS();
  const lang = S.on('flip', 60) ? 'C' : 'Pascal';
  const pulse = S.on('ws') ? Math.sin(Math.PI * S.lin('ws', 70, 6)) : 0;
  const toks: React.ReactNode[] = [
    <TokSub t="name" sub="b" s={30} />, <Tok c={C.gold} s={30}>*</Tok>, <TokSub t="name" sub="b" s={30} />, <Tok c={C.gold} s={30}>−</Tok>,
    <TokSub t="number" sub="4" s={30} />, <Tok c={C.gold} s={30}>*</Tok>, <TokSub t="name" sub="a" s={30} />, <Tok c={C.gold} s={30}>*</Tok>, <TokSub t="name" sub="c" s={30} />,
  ];
  const junk: Record<number, string> = {1: '␣', 3: '↵', 5: '/* comment */', 7: '⇥'};
  return (
    <>
      <H color={P.tok}>Same operation, different spellings</H>
      <In at="board" x={300} y={250} w={1320}>
        <div style={{display: 'grid', gridTemplateColumns: '400px 200px 340px', columnGap: 40, rowGap: 18, alignItems: 'center'}}>
          <T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>operation</T>
          <T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>symbol</T>
          <T s={24} w={800} c={lang === 'C' ? C.gold : C.blue} style={{letterSpacing: 2, textTransform: 'uppercase'}}>spelling in {lang}</T>
          {FLAPS.map((r, i) => (
            <React.Fragment key={i}>
              <T s={36} w={700}>{r[0]}</T>
              <T s={44} w={700} mono c={C.gold}>{r[1]}</T>
              <Flap a={r[2]} b={r[3]} p={S.lin('flip', 14, 20 + i * 14)} />
            </React.Fragment>
          ))}
        </div>
      </In>
      <In at="chips" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10 + 14 * pulse}}>
          {toks.map((t, i) => (
            <React.Fragment key={i}>
              {t}
              {junk[i] && pulse > 0.02 ? <span style={{fontFamily: MONO, fontSize: 26, color: C.slate, opacity: pulse, border: `2px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 8, padding: '2px 8px', whiteSpace: 'nowrap'}}>{junk[i]}</span> : null}
            </React.Fragment>
          ))}
        </div>
        <T s={26} w={600} c={C.dim} center style={{position: 'absolute', left: 0, right: 0, top: 720}}>b*b − 4*a*c, as the grammar sees it</T>
      </In>
      <Foot at="ws" d={20} y={900} s={30}>blanks, tabs, newlines and comments between tokens change nothing</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0503 The hardest word
const REALS = ['314.E-2', '3.14', '0.314E+1', '0.314E1', '.314E1'];
const OPT: {cue: number; spots: [number, number, number][]; t: string}[] = [
  {cue: 0, spots: [[2, 0, 0], [3, 0, 0]], t: 'leading zero'},
  {cue: 40, spots: [[2, 6, 6]], t: 'sign of the exponent'},
  {cue: 80, spots: [[3, 5, 6], [4, 4, 5]], t: 'the exponent itself (3.14 has none)'},
];
export const S0503: React.FC = () => {
  const S = useS();
  const cw = 54 * 0.6;
  const nx0 = 1000, nx1 = 1700, ny = 560;
  const sx = (v: number) => nx0 + ((v - 3) / 0.3) * (nx1 - nx0);
  const mk = sx(3.14);
  const optK = S.on('opt') ? Math.min(2, Math.floor((S.f - S.at('opt')) / 40)) : -1;
  return (
    <>
      <H color={P.tok}>The hardest word: a real number</H>
      {REALS.map((r, i) => (
        <In key={r} at="col" d={i * 6} x={200} y={280 + i * 116} w={500}>
          <div style={{position: 'relative', fontFamily: MONO, fontWeight: 700, fontSize: 54, color: P.raw}}>
            {r}
            {optK >= 0 ? OPT[optK].spots.filter(s => s[0] === i).map((s, k) => (
              <div key={k} style={{position: 'absolute', left: (s[1]) * cw - 4, top: -4, width: (s[2] - s[1] + 1) * cw + 8, height: 76, border: `3px dashed ${C.gold}`, borderRadius: 8}} />
            )) : null}
          </div>
        </In>
      ))}
      {S.on('line') ? (
        <Svg>
          <line x1={nx0} y1={ny} x2={nx1} y2={ny} stroke={C.line} strokeWidth={4} opacity={S.lin('line', 10)} />
          {[3, 3.1, 3.2, 3.3].map(v => (
            <g key={v} opacity={S.lin('line', 10)}>
              <line x1={sx(v)} y1={ny - 10} x2={sx(v)} y2={ny + 10} stroke={C.dim} strokeWidth={3} />
              <text x={sx(v)} y={ny + 46} fill={C.dim} fontFamily={MONO} fontSize={26} textAnchor="middle">{v.toFixed(1)}</text>
            </g>
          ))}
          {REALS.map((r, i) => {
            const p = S.ease('line', 24, 10 + i * 8);
            const x1 = 200 + r.length * cw + 30, y1 = 280 + i * 116 + 36;
            return p > 0 ? <path key={r} d={`M${x1},${y1} Q${(x1 + mk) / 2},${(y1 + ny) / 2 - 40} ${lerp(x1, mk, p)},${lerp(y1, ny, p)}`} fill="none" stroke={rgba(P.val, 0.7)} strokeWidth={3} /> : null;
          })}
          <circle cx={mk} cy={ny} r={14} fill={P.val} opacity={S.lin('line', 10, 40)} />
          <text x={mk} y={ny - 30} fill={P.val} fontFamily={MONO} fontWeight={700} fontSize={40} textAnchor="middle" opacity={S.lin('line', 10, 40)}>3.14</text>
        </Svg>
      ) : null}
      {optK >= 0 ? <T s={32} w={800} c={C.gold} style={{position: 'absolute', left: 1000, top: 700}}>optional: {OPT[optK].t}</T> : null}
      <Foot at="first" y={900} s={32}>Optional parts make it a good first grammar.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0601 A tree over a string
const T314 = n('real-number', n('integer-part', n('digit', '3')), '.', n('fraction', n('digit', '1'), n('fraction', n('digit', '4'))));
const L314 = layoutTree(T314, {x0: 300, x1: 900, y0: 350, dy: 98, leafRow: true});
export const S0601: React.FC = () => {
  const S = useS();
  const lv = S.on('leaves') && !S.on('inner');
  const iv = S.on('inner') && !S.on('four');
  return (
    <>
      <H color={P.nt}>A tree over a string</H>
      <TreeView L={L314} kind="parse" at="tree" step={4} s={0.9} sty={id => {
        const nd = L314.byId[id];
        if (lv && nd.leaf) return {ring: rgba(P.tok, 0.8)};
        if (iv && !nd.leaf) return {ring: rgba(P.nt, 0.8)};
        return undefined;
      }} />
      <In at="str" x={160} y={250} w={700}><T s={28} w={600} c={C.dim}>a grammar imposes a structure: the parse tree</T></In>
      <In at="leaves" x={160} y={800} w={760}><T s={30} w={800} c={P.tok}>leaves: terminals, standing for themselves</T></In>
      <In at="inner" x={160} y={850} w={760}><T s={30} w={800} c={P.nt}>inner nodes: nonterminals, standing for constructs</T></In>
      <In at="four" x={1100} y={290} w={700} h={330}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(P.nt, 0.6)}`, background: rgba(C.panel2, 0.9), padding: '16px 24px'}}>
          <T s={24} w={800} c={P.nt} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>a grammar has four parts</T>
          {['terminals', 'nonterminals', 'productions (rules)', 'a starting nonterminal'].map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, opacity: S.lin('four', 10, 8 + i * 10)}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.bg, background: i === 0 ? P.tok : P.nt, borderRadius: 8, padding: '0 10px'}}>{i + 1}</div>
              <T s={32} w={700}>{t}</T>
            </div>
          ))}
        </div>
      </In>
      <In at="len" x={1100} y={700} w={700}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          {'teddy'.split('').map((ch, i) => <Tok key={i} c={C.blue} s={36} style={{opacity: S.on('len', i * 5) ? 1 : 0.2}}>{ch}</Tok>)}
          <T s={34} w={800} c={P.val}>length {Math.min(5, S.on('len') ? 1 + Math.floor((S.f - S.at('len')) / 5) : 0)}</T>
        </div>
      </In>
      <In at="empty" x={1100} y={810} w={700}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 56, color: C.slate}}>[<div style={{width: 60 * (1 - S.ease('empty', 20, 10))}} />]</div>
          <T s={34} w={800} c={P.val}>the empty string: length 0</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0602 BNF
const Rule: React.FC<{parts: (string | React.ReactNode)[]; aloud: boolean}> = ({parts, aloud}) => (
  <>{parts.map((p, i) => p === '::=' ? <span key={i} style={{color: aloud ? C.green : C.slate}}>{aloud ? ' can be ' : ' ::= '}</span> : p === '|' ? <span key={i} style={{color: aloud ? C.green : C.slate}}>{aloud ? ' or ' : ' | '}</span> : <React.Fragment key={i}>{p}</React.Fragment>)}</>
);
const Doll: React.FC<{d: number; depth: number; show: number}> = ({d, depth, show}) => {
  const digits = ['1', '4', '2'];
  if (depth >= 3) return null;
  const on = show > depth;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 14, border: `3px solid ${on ? P.nt : rgba(P.nt, 0.3)}`, background: rgba(P.nt, 0.07)}}>
      <T s={20} w={700} c={P.nt} style={{fontStyle: 'italic', writingMode: 'vertical-rl', transform: 'rotate(180deg)'}}>fraction</T>
      {on ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text, background: rgba(P.tok, 0.18), border: `2.5px solid ${P.tok}`, borderRadius: 10, padding: '0 12px'}}>{digits[depth]}</div> : <span style={{fontFamily: MONO, fontSize: 44, color: C.slate}}>{digits.slice(depth).join('')}</span>}
      {on && depth < 2 ? <Doll d={d} depth={depth + 1} show={show} /> : null}
    </div>
  );
};
export const S0602: React.FC = () => {
  const S = useS();
  const aloud = S.on('aloud') && !S.on('aloud', 100);
  const show = S.on('doll') ? 1 + Math.floor(Math.max(0, S.f - S.at('doll', 40)) / 30) : 0;
  return (
    <>
      <H color={P.nt}>BNF</H>
      <Gram x={120} y={250} w={1680} at="rules" s={36} step={8} title="Backus-Naur Form · real numbers" lines={[
        <Rule aloud={aloud} parts={[nt('real-number'), '::=', nt('integer-part'), ' . ', nt('fraction')]} />,
        <Rule aloud={aloud} parts={[nt('integer-part'), '::=', nt('digit'), '|', nt('integer-part'), ' ', nt('digit')]} />,
        <Rule aloud={aloud} parts={[nt('fraction'), '::=', nt('digit'), '|', nt('digit'), ' ', nt('fraction')]} />,
        <Rule aloud={aloud} parts={[nt('digit'), '::=', '0', '|', '1', '|', '2', '|', '3', '|', '4', '|', '5', '|', '6', '|', '7', '|', '8', '|', '9']} />,
      ]} lit={S.on('doll') && !S.on('empty') ? [2] : undefined} />
      <In at="doll" x={160} y={620} w={900}>
        <T s={28} w={700} c={C.dim} style={{marginBottom: 12}}>142 as a fraction:</T>
        <div style={{display: 'inline-block'}}><Doll d={0} depth={0} show={show} /></div>
      </In>
      <In at="empty" x={1120} y={620} w={700}>
        <T s={26} w={600} mono><span style={{color: P.nt}}>{'<integer-part>'}</span> ::= <span style={{color: P.nt}}>{'<empty>'}</span> | …</T>
        <div style={{display: 'flex', alignItems: 'center', marginTop: 26, fontFamily: MONO, fontWeight: 700, fontSize: 64, color: C.text}}>
          <div style={{width: 90 * (1 - S.ease('empty', 24, 30)), height: 74, border: `3px dashed ${P.nt}`, borderRadius: 10, marginRight: 8, opacity: 1 - S.lin('empty', 10, 46)}} />
          <span>.5</span>
          <T s={30} w={800} c={P.val} style={{marginLeft: 26}}>is a real number</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0603 Parse trees, and why they lean
const T123 = n('real-number',
  n('integer-part', n('integer-part', n('integer-part', n('digit', '1')), n('digit', '2')), n('digit', '3')),
  '.',
  n('fraction', n('digit', '7'), n('fraction', n('digit', '8'), n('fraction', n('digit', '9')))));
const L123 = layoutTree(T123, {x0: 360, x1: 1160, y0: 280, dy: 100});
const VALS: [string, string, string][] = [['r000', '1', ''], ['r00', '12', '1×10 + 2'], ['r0', '123', '12×10 + 3'], ['r211', '.9', ''], ['r21', '.89', '.8 + .9/10'], ['r2', '.789', '.7 + .89/10']];
// a large made-up parse tree, for the pull-back
const genT = (seed: string, depth: number): TT => {
  if (depth >= 7 || (depth > 3 && rnd(seed) < 0.18)) return 'x';
  const k = 1 + Math.floor(rnd(seed + 'k') * (depth < 2 ? 3 : 2.6));
  return n('n', ...Array.from({length: k}, (_, i) => genT(seed + i, depth + 1)));
};
const LBIG = layoutTree(n('n', genT('a', 1), genT('b', 1), genT('c', 1), genT('d', 1)), {x0: 60, x1: 1860, y0: 240, dy: 96});
const BigTree: React.FC<{o: number}> = ({o}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
    {LBIG.edges.map(([a, b]) => <line key={a + b} x1={LBIG.byId[a].x} y1={LBIG.byId[a].y} x2={LBIG.byId[b].x} y2={LBIG.byId[b].y} stroke={rgba(P.nt, 0.4)} strokeWidth={2} />)}
    {LBIG.nodes.map(nd => <rect key={nd.id} x={nd.x - 9} y={nd.y - 6} width={18} height={12} rx={3} fill={rgba(nd.leaf ? P.tok : P.nt, 0.7)} />)}
  </svg>
);
export const S0603: React.FC = () => {
  const S = useS();
  const big = S.ease('big', 40);
  return (
    <>
      <H color={P.nt}>Parse trees, and why they lean</H>
      {big > 0 ? <BigTree o={big} /> : null}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${1 - 0.6 * big})`, transformOrigin: '42% 50%', background: big > 0 ? rgba(C.bg, 0.0) : undefined}}>
        {big > 0 ? <div style={{position: 'absolute', left: 120, top: 220, width: 1200, height: 640, borderRadius: 40, background: rgba(C.bg, 0.92 * big), boxShadow: `0 0 80px 40px ${rgba(C.bg, 0.9 * big)}`}} /> : null}
        <TreeView L={L123} kind="parse" at="rules" d={10} step={3} s={0.82} />
        {VALS.map(([id, v, how], i) => {
          if (!S.on('vals', (i % 3) * 22 + (i >= 3 ? 90 : 0))) return null;
          const nd = L123.byId[id];
          const left = id.startsWith('r0');
          return (
            <div key={id} style={{position: 'absolute', left: left ? nd.x - 300 : nd.x + 110, top: nd.y - 22, width: 190, textAlign: left ? 'right' : 'left', opacity: S.lin('vals', 10, (i % 3) * 22 + (i >= 3 ? 90 : 0))}}>
              <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.bg, background: P.val, borderRadius: 8, padding: '0 10px'}}>{v}</span>
              {how ? <div style={{fontFamily: MONO, fontSize: 20, color: P.val, marginTop: 4}}>{how}</div> : null}
            </div>
          );
        })}
        {S.on('lean') ? (
          <Svg>
            <polyline points={['r0', 'r00', 'r000', 'r0000'].map(id => `${L123.byId[id].x - 70},${L123.byId[id].y}`).join(' ')} fill="none" stroke={rgba(C.gold, 0.85)} strokeWidth={6} strokeDasharray="14 10" opacity={S.lin('lean', 12)} />
            <polyline points={['r2', 'r21', 'r211', 'r2110'].map(id => `${L123.byId[id].x + 70},${L123.byId[id].y}`).join(' ')} fill="none" stroke={rgba(C.gold, 0.85)} strokeWidth={6} strokeDasharray="14 10" opacity={S.lin('lean', 12, 20)} />
            <text x={L123.byId['r00'].x - 130} y={L123.byId['r00'].y + 70} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={26} textAnchor="end" opacity={S.lin('lean', 12)}>grows down-left</text>
            <text x={L123.byId['r21'].x + 190} y={L123.byId['r21'].y + 150} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={26} opacity={S.lin('lean', 12, 20)}>grows down-right</text>
          </Svg>
        ) : null}
      </div>
      <In at="rules" x={1290} y={260} w={560} out="big">
        {['each leaf: a terminal, or empty', 'each inner node: a nonterminal; its children spell out one of its productions', 'the root: the start'].map((t, i) => (
          <div key={i} style={{display: 'flex', gap: 12, marginBottom: 14, opacity: S.lin('rules', 10, i * 30)}}>
            <div style={{width: 10, height: 10, borderRadius: 5, background: P.nt, marginTop: 14, flexShrink: 0}} />
            <T s={28} w={600} lh={1.3}>{t}</T>
          </div>
        ))}
      </In>
      <In at="gen" x={1290} y={620} w={560} out="big">
        <T s={26} w={600} c={C.dim}>leaves, left to right:</T>
        <T s={52} w={700} mono c={P.tok}>123.789</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 6}}>building the tree: <span style={{color: C.text, fontWeight: 800}}>parsing</span></T>
      </In>
      {big > 0 ? <Illus x={1600} y={240} t="stylized" /> : null}
      <Foot at="big" d={20} y={930} s={34} c={C.text}>Real programs have huge parse trees: parsing is a job for a computer.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0604 Derivations
const T2189 = n('real-number', n('integer-part', n('integer-part', n('digit', '2')), n('digit', '1')), '.', n('fraction', n('digit', '8'), n('fraction', n('digit', '9'))));
const L2189 = layoutTree(T2189, {x0: 190, x1: 790, y0: 330, dy: 100});
// the expansion step of each node's parent (the leftmost derivation)
const EXP: Record<string, number> = {r: 1, r0: 2, r00: 3, r000: 4, r01: 5, r2: 6, r20: 7, r21: 8, r210: 9};
const appearStep = (id: string) => (id === 'r' ? 0 : EXP[id.slice(0, -1)]);
type Sym = [string, boolean]; // text, is nonterminal
const DER: Sym[][] = [
  [['real-number', true]],
  [['integer-part', true], ['.', false], ['fraction', true]],
  [['integer-part', true], ['digit', true], ['.', false], ['fraction', true]],
  [['digit', true], ['digit', true], ['.', false], ['fraction', true]],
  [['2', false], ['digit', true], ['.', false], ['fraction', true]],
  [['2', false], ['1', false], ['.', false], ['fraction', true]],
  [['2', false], ['1', false], ['.', false], ['digit', true], ['fraction', true]],
  [['2', false], ['1', false], ['.', false], ['8', false], ['fraction', true]],
  [['2', false], ['1', false], ['.', false], ['8', false], ['digit', true]],
  [['2', false], ['1', false], ['.', false], ['8', false], ['9', false]],
];
const Form: React.FC<{syms: Sym[]; s?: number; ring?: boolean}> = ({syms, s = 26, ring}) => {
  const first = ring ? syms.findIndex(x => x[1]) : -1;
  return (
    <div style={{display: 'flex', gap: 8, alignItems: 'center', whiteSpace: 'nowrap'}}>
      {syms.map(([t, isNt], i) => (
        <span key={i} style={{fontFamily: isNt ? FONT : MONO, fontStyle: isNt ? 'italic' : 'normal', fontWeight: 700, fontSize: s, color: isNt ? P.nt : P.tok, padding: '0 6px', borderRadius: 8, outline: i === first ? `3px solid ${C.gold}` : undefined}}>{t}</span>
      ))}
    </div>
  );
};
const SnapList: React.FC<{times: number[]}> = ({times}) => {
  const S = useS();
  return (
    <>
      {DER.map((syms, i) => {
        if (S.f < times[i]) return null;
        const p = Math.min(1, (S.f - times[i]) / 6);
        return (
          <div key={i} style={{position: 'absolute', left: 1040, top: lerp(160, 250 + i * 66, p * p), opacity: Math.min(1, p * 2), display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{fontFamily: MONO, fontSize: 28, color: C.dim, width: 34}}>{i ? '⇒' : ''}</span>
            <Form syms={syms} />
          </div>
        );
      })}
    </>
  );
};
export const S0604: React.FC = () => {
  const S = useS();
  const g0 = S.at('grow'), g1 = S.at('list', 50);
  const times = DER.map((_, i) => g0 + (i * (g1 - g0)) / (DER.length - 1));
  const step = times.filter(t => S.f >= t).length - 1;
  return (
    <>
      <H color={P.nt}>Derivations</H>
      <In at="td" x={160} y={250} w={800}>
        <div style={{display: 'flex', gap: 30}}>
          <Tok c={C.blue} s={28} bold>↓ top-down: root to leaves</Tok>
          <Tok c={C.slate} s={28} bold>↑ bottom-up: leaves to root</Tok>
        </div>
      </In>
      {step >= 0 ? <TreeView L={L2189} kind="parse" s={0.78} vis={id => (appearStep(id) <= step ? Math.min(1, (S.f - times[appearStep(id)]) / 8 + 0.2) : 0)} /> : null}
      {step >= 0 && S.on('frieze') ? (
        <div style={{position: 'absolute', left: 160, top: 820, padding: '12px 18px', borderRadius: 14, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.07)}}>
          <T s={20} w={800} c={C.gold} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6}}>the leaves, right now</T>
          <Form syms={DER[step]} s={30} ring />
        </div>
      ) : null}
      {S.on('grow') ? <CameraMotionBlur shutterAngle={200} samples={6}><SnapList times={times} /></CameraMotionBlur> : null}
      <In at="list" d={30} x={1040} y={930} w={800}><T s={30} w={800} c={P.val}>a derivation: nine steps, ending in terminals</T></In>
    </>
  );
};
