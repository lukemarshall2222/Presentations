// Chapter 2, second half: the inclusive bound, errors, limits, attributes, S-expressions and Coma.
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS, interpolate, CL, rnd} from '../kit';
import {Fx, Illus, W, Lst, GoalChip, pw, Lb, M, Note, Term, GRAPH, AMB, PAPER, PINK, Person, lerp, clamp01, mix} from './_shared';
import {CEX} from '../model';

// ================================================================ S0208 Pause: why j <= i?
export const S0208: React.FC = () => {
  const op = (t: string, c: string, x: number) => (
    <In at="q" x={x} y={640} w={420} from="up"><div style={{boxSizing: 'border-box', height: 150, lineHeight: '142px', textAlign: 'center', borderRadius: 18, border: `4px solid ${c}`, background: rgba(c, 0.12), fontFamily: MONO, fontWeight: 700, fontSize: 64, color: c, whiteSpace: 'pre'}}>{t}</div></In>
  );
  return (
    <>
      <H color={GRAPH}>Why j &lt;= i?</H>
      <In at={0} x={100} y={300} w={1330} from="up">
        <Lst lang="cfg" s={36} w={1330} title="max_array.mlcfg" tag="from the source" code={'invariant m_is_max { forall j. 0 <= j <= i -> m >= a[j] };\n                     (* yes, j <= i, not j < i ! *)'} op={() => 1} nodes={{2: <Comment />}} />
      </In>
      <Lb at="q" d={4} x={100} y={530} s={46} wt={700}>Why does it need the equals?</Lb>
      {op('j <= i', W.proved, 100)}{op('j < i', AMB, 580)}
      <Ring x={1650} y={600} />
    </>
  );
};
const Comment: React.FC = () => { const S = useS(); return <span style={{opacity: S.lin('com', 10)}}>{pw('                     (* yes, j <= i, not j < i ! *)', 'cfg')}</span>; };

// ================================================================ S0209 A lamplighter on a street of lamps
export const S0209: React.FC = () => {
  const S = useS();
  const take = S.on('take');
  const GY = 800;
  const lamp = (x: number, lit: number, val: string, i: number, warn = false) => (
    <g key={i}>
      {lit > 0 ? <circle cx={x} cy={GY - 330} r={120} fill="url(#lampglow)" opacity={lit} /> : null}
      <rect x={x - 7} y={GY - 270} width={14} height={270} fill="#5c6685" /><rect x={x - 34} y={GY - 10} width={68} height={14} rx={4} fill="#5c6685" />
      <path d={`M${x - 30},${GY - 370} L${x + 30},${GY - 370} L${x + 20},${GY - 276} L${x - 20},${GY - 276} Z`} fill={lit > 0.5 ? '#ffd980' : '#1b2444'} stroke={warn ? W.invalid : '#7d88a6'} strokeWidth={warn ? 7 : 5} />
      <path d={`M${x - 38},${GY - 370} L${x},${GY - 404} L${x + 38},${GY - 370} Z`} fill="#7d88a6" />
      {val ? <rect x={x - 44} y={GY + 14} width={88} height={60} rx={10} fill={W.code} stroke={C.line} strokeWidth={3} /> : null}<text x={x} y={GY + 56} textAnchor="middle" fontFamily={MONO} fontSize={val.length > 1 ? 30 : 34} fontWeight={700} fill={C.text}>{val}</text>
      <text x={x} y={GY + 108} textAnchor="middle" fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.dim}>{i}</text>
    </g>
  );
  const man = (x: number, y = GY, lift = 0) => (
    <g transform={`translate(${x},${y}) scale(1.35)`}><Person c="#8fa3cf" arm={[30, -110]} hat={<path d="M-18,-112 H18 V-118 H12 V-136 H-12 V-118 H-18 Z" fill="#33406b" stroke="none" />} /><line x1={26} y1={-84} x2={48 + lift * 4} y2={-196} stroke="#b98f55" strokeWidth={6} strokeLinecap="round" /><circle cx={48 + lift * 4} cy={-200} r={8} fill="#ffcf5c" /></g>
  );
  // long street: lamps 0..5, the man at lamp i = 3
  const X = (i: number) => 260 + i * 250;
  const dark = S.ease('forget', 14), go = S.ease('move', 24);
  const ex = S.ease('exit', 24);
  const X2 = [420, 760];
  const strong = !S.on('forget');
  return (
    <>
      <H color={GRAPH}>The element in hand</H>
      <Svg>
        <defs><radialGradient id="lampglow"><stop offset="0%" stopColor="#ffd980" stopOpacity={0.75} /><stop offset="100%" stopColor="#ffd980" stopOpacity={0} /></radialGradient></defs>
        <rect x={80} y={GY + 2} width={1760} height={8} rx={4} fill="#5c6685" opacity={S.lin(0, 8)} />
        {!take ? (
          <g opacity={S.lin(0, 10)}>
            {[0, 1, 2, 3, 4, 5].map(i => lamp(X(i), i < 3 ? 1 : i === 3 ? S.ease('cmp', 12) * (1 - dark) : 0, i === 3 ? 'a[i]' : '', i, i === 3 && dark > 0.5))}
            {man(X(3) - 78 + go * 250, GY, Math.sin(S.f / 14) * 0)}
            <text x={X(3) + go * 250} y={GY + 152} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={700} fill={C.gold}>i</text>
          </g>
        ) : (
          <g opacity={S.lin('take', 12)}>
            {CEX.a.map((v, i) => lamp(X2[i], i === 0 ? 1 : 0, String(v), i, i === 1 && S.on('exit', 12)))}
            {man(X2[1] - 78 + ex * 250)}
            <text x={X2[1] + ex * 340} y={GY + 152} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={700} fill={C.gold}>{ex > 0.6 ? 'i = 2: exit' : 'i = 1'}</text>
          </g>
        )}
      </Svg>
      {!take ? <Lb at={0} d={8} x={100} y={236} s={30} c={C.slate} wt={600}>a lit lamp: an element already compared with <M>m</M></Lb> : null}
      <div style={{position: 'absolute', right: 100, top: 226, opacity: S.lin(0, 10, 8), fontFamily: MONO, fontWeight: 700, fontSize: 38, color: strong ? W.proved : AMB, border: `3px solid ${strong ? W.proved : AMB}`, background: rgba(strong ? W.proved : AMB, 0.12), borderRadius: 12, padding: '8px 24px', whiteSpace: 'pre'}}>{strong ? 'j <= i' : 'j < i'}</div>
      <Lb at="forget" d={12} out="take" x={X(3) - 150} y={296} w={300} center s={28} c={W.invalid} wt={700}>compared, then forgotten</Lb>
      <Lb at="move" d={20} out="take" x={930} y={966} w={600} s={30} c={W.invalid} wt={700}>never covered again</Lb>
      {take ? (
        <>
          <In at="take" d={6} x={1180} y={330} w={640} from="right">
            <div style={{fontFamily: MONO, fontSize: 34, lineHeight: 1.5, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>a = [0, 1]{'\n'}i = {CEX.i}, m = {CEX.m}, ind = {CEX.ind}</div>
            <div style={{fontFamily: FONT, fontSize: 28, color: AMB, fontWeight: 700, marginTop: 6}}>satisfies the j &lt; i cut: m ≥ a[0]</div>
          </In>
          <In at="exit" d={16} x={1180} y={500} w={640} from="right"><div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>return (0, 0)</div></In>
          <In at="exit" d={30} x={1180} y={566} w={640} from="pop"><GoalChip name="a[ind] >= a[1]" status="invalid" size={32} /></In>
          <Lb at="exit" d={34} x={1180} y={634} s={28} c={W.invalid} wt={600}>0 ≥ 1 is false</Lb>
          <Term at="true" x={1180} y={696} w={640} word="true, but too weak" c={AMB}>this state never happens on a real run; the cut alone can’t rule it out</Term>
        </>
      ) : null}
      <Illus x={100} y={972} at={0} />
    </>
  );
};

// ================================================================ S0210 A dashboard of warning symbols
export const S0210: React.FC = () => {
  const S = useS();
  const cues = ['e1', 'e2', 'e3', 'e4', 'e5'];
  const MSG = ['cycle without invariant', 'cycle without invariant (starting from I)', 'label L not found for goto', 'unreachable code after goto', 'unsupported: trailing code after switch'];
  const SUB = ['nothing to cut the loop', 'reachable only from invariant I', 'no block has that name', 'nothing may follow a goto', 'a switch ends its block'];
  const icon = (i: number, c: string) => {
    const st = {stroke: c, strokeWidth: 12, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
    if (i < 2) return <g {...st}><path d="M52,-34 A62,62 0 1 0 60,16" /><path d="M58,-66 L54,-30 L20,-38" />{i === 1 ? <text x={0} y={18} textAnchor="middle" fontFamily={MONO} fontSize={56} fontWeight={700} fill={c} stroke="none">I</text> : null}</g>;
    if (i === 2) return <g {...st}><path d="M-10,66 V-66" /><path d="M-10,-58 H44 L64,-36 L44,-14 H-10 Z" /><text x={-46} y={30} textAnchor="middle" fontFamily={FONT} fontSize={64} fontWeight={800} fill={c} stroke="none">?</text></g>;
    if (i === 3) return <g {...st}><path d="M-70,0 H10 M-14,-26 L12,0 L-14,26" /><path d="M34,-58 H74 V58 H34 Z M34,-20 H74 M34,20 H74 M54,-58 V-20 M54,20 V58" strokeWidth={8} /></g>;
    return <g {...st}><path d="M-70,0 H-26 M-26,0 L14,-44 H30 M-26,0 L14,44 H30" /><path d="M38,0 H72" strokeDasharray="2 18" /><path d="M22,-60 L40,-44 L22,-28 M22,28 L40,44 L22,60" /></g>;
  };
  return (
    <>
      <H color={GRAPH}>What the translation refuses</H>
      <In at="dash" x={80} y={240} w={1760} from="up">
        <div style={{height: 480, borderRadius: '120px 120px 30px 30px', background: 'linear-gradient(180deg, #1a1d26, #0b0d13)', border: '4px solid #343a4c', boxShadow: 'inset 0 10px 40px rgba(0,0,0,0.8), 0 20px 50px rgba(0,0,0,0.5)'}} />
      </In>
      {cues.map((k, i) => {
        const on = S.lin(k, 8), flick = i === 0 && S.on(k) && S.f - S.at(k) < 24 ? (Math.floor((S.f - S.at(k)) / 4) % 2 ? 0.45 : 1) : 1;
        const x = 100 + i * 346, c = mix('#3a4156', '#ffb02e', on * flick);
        return (
          <React.Fragment key={k}>
            <svg viewBox="-100 -100 200 200" width={200} height={200} style={{position: 'absolute', left: x + 68, top: 276, opacity: S.lin('dash', 10, 6), filter: on > 0.5 ? 'drop-shadow(0 0 16px rgba(255,176,46,0.7))' : undefined}}>{icon(i, c)}</svg>
            <Lb at={k} d={4} x={x + 12} y={492} w={316} center s={27} mono c="#ffd08a" wt={700}>{MSG[i]}</Lb>
            <Lb at={k} d={10} x={x + 12} y={640} w={316} center s={26} c={C.slate} wt={500}>{SUB[i]}</Lb>
          </React.Fragment>
        );
      })}
      {/* a tiny map: a two-island loop with no compass rose */}
      <In at="e1" d={8} x={120} y={756} w={560} from="up">
        <svg viewBox="0 0 560 210" width={560} height={210}>
          <path d="M4,8 L280,2 L556,8 L552,204 L270,208 L6,202 Z" fill="#dcc592" stroke="#8d6c3a" strokeWidth={4} />
          {[[130, 'L3'], [430, 'L4']].map(([x, t]) => <g key={t}><ellipse cx={x as number} cy={105} rx={74} ry={44} fill="#9dab6b" stroke="#4a3018" strokeWidth={4} /><text x={x as number} y={117} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill="#23180b">{t}</text></g>)}
          <path d="M196,76 Q280,24 362,74" fill="none" stroke="#8c2f1b" strokeWidth={6} strokeDasharray="2 13" strokeLinecap="round" /><path d="M364,136 Q280,188 198,138" fill="none" stroke="#8c2f1b" strokeWidth={6} strokeDasharray="2 13" strokeLinecap="round" />
          <polygon points="6,0 -14,-10 -14,10" fill="#8c2f1b" transform="translate(364,76) rotate(32)" /><polygon points="6,0 -14,-10 -14,10" fill="#8c2f1b" transform="translate(196,136) rotate(212)" />
        </svg>
      </In>
      <Lb at="e1" d={14} x={710} y={800} w={560} s={30} c={C.slate} wt={600}>a loop with no invariant on it: no compass rose, so nowhere to cut</Lb>
      <Illus x={1640} y={960} at="dash" />
    </>
  );
};

// ================================================================ S0211 Four uncut stones
const stone = (w: number, h: number, seed: number) => {
  const p = (x: number, y: number, i: number) => `${x + (rnd(`s${seed}${i}a`) - 0.5) * 34},${y + (rnd(`s${seed}${i}b`) - 0.5) * 34}`;
  return [p(w * 0.06, h * 0.1, 0), p(w * 0.35, 8, 1), p(w * 0.7, 14, 2), p(w * 0.95, h * 0.08, 3), p(w - 8, h * 0.45, 4), p(w * 0.96, h * 0.9, 5), p(w * 0.6, h - 8, 6), p(w * 0.25, h - 12, 7), p(w * 0.04, h * 0.92, 8), p(10, h * 0.5, 9)].join(' ');
};
const Stone: React.FC<{x: number; y: number; w: number; h: number; seed: number; tag: React.ReactNode; carve?: number; at: string; d?: number; children?: React.ReactNode}> = ({x, y, w, h, seed, tag, carve = 0, at, d = 0, children}) => (
  <In at={at} d={d} x={x} y={y} w={w} h={h} from="down">
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      <polygon points={stone(w, h, seed)} fill="#69707f" stroke="#454b59" strokeWidth={6} strokeLinejoin="round" />
      {Array.from({length: 14}, (_, i) => { const a = w * (0.12 + 0.74 * rnd(`c${seed}${i}`)), b = h * (0.14 + 0.72 * rnd(`d${seed}${i}`)); return <path key={i} d={`M${a},${b} l${18 + 20 * rnd(`e${seed}${i}`)},${-12 + 24 * rnd(`f${seed}${i}`)}`} stroke="#515867" strokeWidth={5} strokeLinecap="round" opacity={1 - carve} />; })}
      {carve > 0 ? <rect x={w * 0.07} y={h * 0.2} width={w * 0.86} height={h * 0.68} rx={10} fill="#3b414e" stroke="#2c313c" strokeWidth={4} opacity={carve} /> : null}
    </svg>
    <div style={{position: 'absolute', left: w * 0.07 + 22, top: h * 0.2 + 18, width: w * 0.86 - 30, opacity: carve}}>{children}</div>
    <div style={{position: 'absolute', left: w / 2 - 230, top: -26, width: 460, textAlign: 'center'}}><span style={{display: 'inline-block', background: PAPER, color: PINK, borderRadius: 6, border: '3px solid #a58d63', padding: '4px 18px', fontFamily: FONT, fontWeight: 800, fontSize: 28, whiteSpace: 'nowrap'}}>{tag}</span></div>
  </In>
);
export const S0211: React.FC = () => {
  const S = useS();
  const c1 = S.ease('move', 30, 4), c2 = S.ease('ifte', 24, 10);
  const chips = (k: string, x: number, y: number, d: number) => Array.from({length: 12}, (_, i) => {
    const t = (S.f - S.at(k, d + i * 2)) / 24; if (!(t > 0 && t < 1)) return null;
    return <rect key={i} x={x + (rnd(`h${k}${i}`) - 0.5) * 240 * t * 2} y={y - 220 * t + 420 * t * t + rnd(`g${k}${i}`) * 60} width={16} height={11} fill="#9aa2b4" transform={`rotate(${t * 300} ${x} ${y})`} opacity={1 - t} />;
  });
  const carved = (t: string, lang: any = 'cfg') => <div style={{fontFamily: MONO, fontSize: 28, lineHeight: 1.45, whiteSpace: 'pre', color: C.text, fontWeight: 600}}>{t.split('\n').map((l, i) => <div key={i}>{pw(l, lang)}</div>)}</div>;
  return (
    <>
      <H color={GRAPH}>Not supported yet</H>
      <Stone x={90} y={290} w={700} h={430} seed={3} at="yard" tag="code after a switch" carve={c1}>{carved('L1 { switch (c)\n     | True  -> x <- 1; goto K\n     | False -> goto K end }\nK  { y <- x; return y }')}</Stone>
      <Stone x={830} y={290} w={500} h={430} seed={8} at="yard" d={5} tag="if … then … else" carve={c2}>{carved('switch (e)\n| True  -> …\n| False -> …\nend')}</Stone>
      <Stone x={1390} y={290} w={430} h={180} seed={11} at="yard" d={10} tag="termination proofs" />
      <Stone x={1390} y={560} w={430} h={170} seed={14} at="yard" d={15} tag={<>these words as names</>} />
      <Svg>{chips('move', 440, 480, 6)}{chips('ifte', 1080, 480, 12)}</Svg>
      <Lb at="term" x={1390} y={374} w={430} center s={34} c="#e9edf8" wt={800}>not yet</Lb>
      <Lb at="kw" x={1400} y={624} w={410} center s={28} mono c="#cfe0ff" wt={700}>cfg goto switch var</Lb>
      <Term at="move" d={20} x={100} y={770} w={1230} word="the workaround" c={GRAPH} s={29}>put the shared code in a new block <M>K</M>, and <M>goto K</M> from every branch that doesn’t already end in a <M>goto</M></Term>
      <Term at="term" d={6} x={1390} y={770} w={430} word="so" c={AMB} s={27}>nothing shows that the function finishes</Term>
      <Note at="kw" d={8} x={1390} y={896}>now keywords, in <M>.mlcfg</M> files</Note>
      <Illus x={100} y={960} at="yard" />
    </>
  );
};

// ================================================================ S0212 Nested lacquer boxes
export const S0212: React.FC = () => {
  const S = useS();
  const n = S.ease('nest', 34);
  // flat lids in a row -> boxes inside boxes
  const A = [
    {t: '{ … }', f: [110, 520, 190, 130], g: [110, 420, 820, 440], c: '#7a1f2b'},
    {t: 'L', f: [320, 520, 190, 130], g: [250, 470, 660, 372], c: '#23263a'},
    {t: 'L1', f: [530, 520, 190, 130], g: [400, 524, 490, 300], c: '#7a1f2b'},
    {t: 'L2', f: [740, 520, 190, 130], g: [570, 580, 300, 226], c: '#23263a'},
  ];
  const tagO = (k: string, t: string, x: number) => (
    <In at={k} d={4} x={x} y={296} from="right"><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: W.ghost, background: rgba(W.ghost, 0.14), border: `3px solid ${W.ghost}`, borderRadius: 10, padding: '8px 18px', whiteSpace: 'nowrap'}}>{t}</div></In>
  );
  const seal = S.ease('seal', 26);
  return (
    <>
      <H color={GRAPH}>Two attributes</H>
      <Lb at="lids" x={110} y={236} s={27} c={C.dim} wt={500}>attached to the function’s name, after <M c={C.text}>let cfg f</M></Lb>
      {tagO('stack', '[@cfg:stackify]', 110)}{tagO('sub', '[@cfg:subregion_analysis]', 1040)}
      {A.map((b, i) => {
        const r = [0, 1, 2, 3].map(j => lerp(b.f[j], b.g[j], n));
        const isLoop = i === 1 || i === 2;
        const o = S.lin('lids', 10, i * 3);
        return (
          <div key={i} style={{position: 'absolute', left: r[0], top: r[1] - Math.sin(Math.PI * n) * (30 + i * 16), width: r[2], height: r[3], boxSizing: 'border-box', borderRadius: 18, background: `linear-gradient(135deg, ${mix(b.c, '#ffffff', 0.16)}, ${b.c} 40%)`, border: '4px solid #d9a94a',
            boxShadow: '0 12px 26px rgba(0,0,0,0.5)', opacity: o, color: C.text}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: lerp(38, 3, n), textAlign: lerp(0, 1, n) > 0.5 ? 'left' : 'center', paddingLeft: n > 0.5 ? 18 : 0, fontFamily: MONO, fontSize: 32, fontWeight: 800, color: '#ffe3a1', whiteSpace: 'nowrap'}}>{b.t}{isLoop ? <span style={{fontFamily: FONT, fontSize: 28, opacity: clamp01(n * 4 - 3), position: 'absolute', marginLeft: 16}}>loop</span> : null}</div>
          </div>
        );
      })}
      <Term at="nest" d={30} x={110} y={892} w={820} word="stackify" c={W.ghost} s={28}>loops recovered where possible, instead of jumps</Term>
      {/* the sealed box of untouched cells */}
      {S.on('sub') ? (
        <div style={{position: 'absolute', left: 1040, top: 420, width: 780, height: 280, opacity: S.lin('sub', 12), color: C.text}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(135deg, #3c4264, #23263a 40%)', border: '4px solid #d9a94a', boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 30, top: 18, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: '#ffe3a1'}}>cells of a that the loop never writes</div>
          {[3, 1, 4, 1, 5, 2].map((v, i) => <div key={i} style={{position: 'absolute', left: 40 + i * 118, top: 96, width: 106, height: 106, lineHeight: '98px', boxSizing: 'border-box', textAlign: 'center', borderRadius: 10, border: '4px solid #8d97ba', background: W.code, fontFamily: MONO, fontSize: 48, fontWeight: 700}}>{v}</div>)}
          <div style={{position: 'absolute', left: -10, top: 218, height: 34, width: 800 * seal, background: 'repeating-linear-gradient(90deg, #a3192e 0 26px, #8c1426 26px 52px)', borderRadius: 4}} />
          {seal > 0.9 ? <div style={{position: 'absolute', left: 350, top: 190, width: 90, height: 90, lineHeight: '84px', boxSizing: 'border-box', borderRadius: 45, background: '#c22b3f', border: '4px solid #7d1223', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, color: '#ffe3c8', opacity: (seal - 0.9) * 10}}>intact</div> : null}
        </div>
      ) : null}
      <Lb at="seal" d={20} x={1040} y={730} w={780} s={32} c={W.proved} wt={700}>+ invariant: unchanged since the loop began</Lb>
      <Term at="sub" d={10} x={1040} y={892} w={780} word="subregion analysis" c={W.ghost} s={28}>invariants from a static analysis</Term>
      <Illus x={1640} y={972} at="lids" />
    </>
  );
};

// ================================================================ S0213 Parentheses falling as snow (snowFall); Coma
const TREE: {t: string; x: number; y: number; p?: number}[] = [
  {t: 'let', x: 300, y: 100}, {t: 'f', x: 140, y: 250, p: 0}, {t: 'fun', x: 460, y: 250, p: 0}, {t: 'x', x: 320, y: 410, p: 2}, {t: 'apply', x: 600, y: 410, p: 2},
  {t: '+', x: 450, y: 560, p: 4}, {t: 'x', x: 600, y: 560, p: 4}, {t: '1', x: 750, y: 560, p: 4},
];
export const S0213: React.FC = () => {
  const S = useS();
  const OX = 80, OY = 230;
  const fall = S.lin('snow', 60);
  const snowO = interpolate(S.f, [S.at('snow'), S.at('snow', 8), S.at('snow', 60), S.at('snow', 84)], [0, 1, 1, 0], CL);
  const sx = '(Dlet (f) (Efun (x) (Eapply (+) (x) (1))))';
  const typed = sx.slice(0, Math.ceil(sx.length * S.lin('snow', 40, 46)));
  const hw = (t: string) => Math.max(40, t.length * 12 + 22);
  const tree = (
    <svg viewBox="0 0 860 640" width={860} height={640} style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO}}>
      {TREE.map((n, i) => n.p === undefined ? null : <line key={i} x1={TREE[n.p].x} y1={TREE[n.p].y + 26} x2={n.x} y2={n.y - 28} stroke="#8a6b4a" strokeWidth={9} strokeLinecap="round" />)}
      {TREE.map((n, i) => {
        const w = hw(n.t), q = clamp01((fall - i * 0.07) / 0.45), e = q * q * (3 - 2 * q);
        const drift = (s: number) => Math.sin(q * 7 + i + s) * 46 * (1 - e);
        return (
          <g key={i}>
            <text x={n.x} y={n.y + 12} textAnchor="middle" fontFamily={MONO} fontSize={36} fontWeight={700} fill="#f1f4ff">{n.t}</text>
            {q > 0 ? <><text x={n.x - w + drift(0)} y={lerp(-60, n.y + 18, e)} textAnchor="middle" fontFamily={MONO} fontSize={60} fontWeight={700} fill="#dcecff">(</text><text x={n.x + w + drift(2)} y={lerp(-90, n.y + 18, e)} textAnchor="middle" fontFamily={MONO} fontSize={60} fontWeight={700} fill="#dcecff">)</text></> : null}
          </g>
        );
      })}
    </svg>
  );
  const loop = S.ease('round', 22), back = S.ease('round', 22, 18);
  return (
    <>
      <H color={GRAPH}>S-expressions and Coma</H>
      <Lb at="tree" x={960} y={236} s={28} c={C.dim} wt={500}>the parse tree of <M c={C.text}>let f x = x + 1</M></Lb>
      <Fx x={OX} y={OY} w={860} h={640} effects={snowO > 0.01 ? [snowFall({time: 2 + S.lin('snow', 84) * 2.8, flakes: 2000, size: 9, speed: 130, wind: 12, opacity: 0.75 * snowO, color: '#dcecff', seed: 4})] : []}>{tree}</Fx>
      {S.on('snow', 46) ? (
        <div style={{position: 'absolute', left: 960, top: 300, width: 860, boxSizing: 'border-box', background: W.code, border: `2px solid ${W.codeEdge}`, borderLeft: `6px solid ${W.proved}`, borderRadius: 16, padding: '16px 24px', opacity: S.lin('snow', 10, 46), color: C.text}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 24, color: C.dim}}><span>one big S-expression</span><span style={{fontStyle: 'italic'}}>illustration, schematic</span></div>
          <div style={{fontFamily: MONO, fontSize: 31, fontWeight: 600, whiteSpace: 'pre', marginTop: 10, height: 44}}>{typed.split(/([()])/).map((t, i) => <span key={i} style={{color: /[()]/.test(t) ? '#9fc6ff' : C.text}}>{t}</span>)}</div>
        </div>
      ) : null}
      <Term at="inter" x={960} y={450} w={860} word="an intermediate format" c={GRAPH} s={27}>for tools building parse trees in OCaml</Term>
      <Svg>
        {loop > 0 ? <g opacity={clamp01(loop * 3)}><path d="M960,570 H1800" stroke={W.proved} strokeWidth={6} strokeDasharray="840 840" strokeDashoffset={840 * (1 - loop)} /><polygon points="0,0 -24,-14 -24,14" fill={W.proved} transform={`translate(${966 + 840 * loop},570)`} /></g> : null}
        {back > 0 ? <g opacity={clamp01(back * 3)}><path d="M1800,640 H972" stroke={W.proved} strokeWidth={6} strokeDasharray="840 840" strokeDashoffset={840 * (1 - back)} /><polygon points="0,0 24,-14 24,14" fill={W.proved} transform={`translate(${1800 - 840 * back},640)`} /></g> : null}
      </Svg>
      <Lb at="round" d={6} x={1180} y={526} s={28} c={W.proved} wt={800}>tree → text: print ✓</Lb>
      <Lb at="round" d={24} x={1180} y={596} s={28} c={W.proved} wt={800}>text → tree: read back, the same tree ✓</Lb>
      <Note at="round" d={36} x={960} y={656} c={C.slate}>both generated automatically, so preferred to printing WhyML text</Note>
      <Term at="build" x={960} y={714} w={860} word="needs" c={AMB} s={27}>the <M>ppx_sexp_conv</M> library when Why3 is built</Term>
      <In at="coma" x={960} y={800} w={860} from="right">
        <div style={{boxSizing: 'border-box', borderRadius: 16, background: rgba('#5fe08a', 0.1), border: `3px solid ${rgba('#5fe08a', 0.7)}`, padding: '14px 24px', color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: '#5fe08a'}}>Coma <span style={{fontSize: 27, fontWeight: 600, color: C.slate}}>· Continuation Machine</span></div>
          <div style={{fontFamily: FONT, fontSize: 27, color: C.slate, marginTop: 4, lineHeight: 1.3}}>an intermediate verification language, a Why3 plugin<br /><M c={C.text}>coma-ivl.codeberg.page</M></div>
        </div>
      </In>
      <Illus x={100} y={960} at="tree" />
    </>
  );
};
