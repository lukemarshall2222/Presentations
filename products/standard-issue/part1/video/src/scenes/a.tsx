// Chapters 0 and 1: Cold open (S0001, S0002) and Talking to ML (S0101, S0102).
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {Session, ex, Exchange, exReplyAt, TypeChip, Fx, Mono, Cap, wordAt, clamp01, lerp, paintML, ERRC, TYC, VALC, tyColor} from '../motifs';

// ---------------------------------------------------------------- S0001 A language that answers back
const s01 = new Session();
const E_32 = ex(s01, '3+2;');
const WORDS: [string, string, string][] = [
  ['functional', 'functional', 'functions are values: passed, returned, stored'],
  ['interactive', 'interactive', 'each phrase analysed, compiled, run, reported'],
  ['strongly', 'strongly typed', 'no type error while a program runs'],
  ['polymorphic', 'polymorphic', 'each phrase gets its most general type'],
  ['abstract', 'abstract types', ''],
  ['static', 'static scope', ''],
  ['type-safe', 'type-safe exceptions', ''],
  ['modules', 'modules', ''],
];
export const S0001: React.FC = () => {
  const S = useS();
  const replay = S.at('before');
  const capO = S.lin('before', 12, 8) * (1 - S.lin('words', 12));
  return (
    <>
      <H>A language that answers back</H>
      <Exchange x={150} y={320} e={E_32} at="type" reply="reply" s={72} />
      {/* the same exchange again, at half speed: the type is there before the value */}
      {S.on('before') ? (
        <>
          <div style={{position: 'absolute', left: 150, top: 610, width: 860, height: 2, background: rgba(C.line, 0.9), opacity: S.lin('before', 10)}} />
          <Exchange x={150} y={650} e={E_32} at={replay} typed reply={replay + 10} slow={2.6} s={56} o={1 - 0.5 * S.lin('words', 12)} />
          <Cap x={150} y={850} s={34} c={C.text} wt={700} o={capO}>type first, <span style={{color: VALC}}>then value</span></Cap>
          <Cap x={560} y={668} s={24} c={C.dim} o={capO}>replayed at half speed</Cap>
        </>
      ) : null}
      {WORDS.map(([w, label, gloss], i) => {
        if (!S.on('words')) return null;
        const at = wordAt('S0001', w);
        if (S.f < at) return null;
        const p = S.sp(at);
        const strong = w === 'strongly';
        return (
          <div key={w} style={{position: 'absolute', left: 1130, top: 250 + i * 88, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 40}px)`}}>
            <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: strong ? TYC : C.text, lineHeight: 1.1}}>{label}</div>
            {gloss ? <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 500, color: C.dim, marginTop: 2}}>{gloss}</div> : null}
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0002 Where it came from
const STR = [
  {y: 330, label: 'Edinburgh LCF ML', sub: 'mid-1970s · Gordon, Milner, Wadsworth', c: C.teal},
  {y: 520, label: "Cardelli's ML", sub: 'Luca Cardelli', c: C.amber},
  {y: 710, label: 'HOPE', sub: 'Burstall, MacQueen, Sannella', c: C.green},
];
const BX = 930, BY = 540;   // where the strands meet
const CORD_END = 1290;
export const S0002: React.FC = () => {
  const S = useS();
  const braid = S.ease('braid', 30);
  const mod = S.ease('modules', 24);
  const book = S.sp('book');
  const turn = S.lin('revised', 60);
  const t = S.f / 30;
  // three strands drawn in from the left, then twisted into one cord
  const strandPath = (k: number) => {
    const s = STR[k];
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40, x = lerp(120, BX, u);
      const y = lerp(s.y, BY, Math.pow(u, 1.6));
      pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    if (braid > 0) {
      for (let i = 1; i <= 30; i++) {
        const u = i / 30, x = lerp(BX, lerp(BX, CORD_END, braid), u);
        const y = BY + 16 * Math.sin(u * Math.PI * 6 * braid + (k * 2 * Math.PI) / 3 + t * 0.6) * braid;
        pts.push(`L${x.toFixed(1)},${y.toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };
  const draw = (k: number) => S.ease('strands', 30, k * 9);
  return (
    <>
      <H>Where it came from</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {STR.map((s, k) => {
          const p = draw(k);
          if (p <= 0) return null;
          return <path key={k} d={strandPath(k)} fill="none" stroke={s.c} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} opacity={0.95} />;
        })}
        {mod > 0 ? <path d={`M ${760} ${860} C ${900} ${860}, ${1000} ${700}, ${1120} ${BY + 6}`} fill="none" stroke={C.violet} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${mod} 2`} /> : null}
      </svg>
      {STR.map((s, k) => (
        <In key={k} at="strands" d={k * 9 + 6} x={110} y={k === 2 ? s.y + 22 : s.y - 84} from="left">
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: s.c}}>{s.label}</div>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 500, color: C.dim}}>{s.sub}</div>
        </In>
      ))}
      <In at="braid" d={14} x={960} y={BY - 110} from="fade">
        <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: C.text}}>Standard ML</div>
        <div style={{fontFamily: FONT, fontSize: 22, color: C.dim}}>late 1980s · a synthesis</div>
      </In>
      <In at="modules" d={8} x={620} y={880} from="up">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.violet}}>modules: MacQueen</div>
      </In>
      {/* the Definition: a closed volume whose cover turns to the 1997 title page */}
      {S.on('book') ? (
        <div style={{position: 'absolute', left: 1330, top: 300, width: 480, height: 520, opacity: Math.min(1, book * 1.4), transform: `scale(${0.85 + 0.15 * book})`, transformOrigin: '0 50%'}}>
          {/* the title page underneath */}
          <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#f3efe4', boxShadow: '0 24px 50px rgba(0,0,0,0.5)', fontFamily: FONT, color: '#1d2338', textAlign: 'center', padding: '70px 40px', boxSizing: 'border-box'}}>
            <div style={{fontSize: 34, fontWeight: 800, lineHeight: 1.15}}>The Definition of Standard ML</div>
            <div style={{fontSize: 46, fontWeight: 800, color: '#b23a48', marginTop: 40}}>Revised</div>
            <div style={{fontSize: 30, fontWeight: 600, marginTop: 6}}>1997</div>
            <div style={{fontSize: 22, marginTop: 70, color: '#4a5270'}}>Milner, Tofte, Harper, MacQueen</div>
          </div>
          <Fx x={0} y={0} w={480} h={520} effects={turn > 0 ? [pageTurn({foldPosition: [lerp(1.25, -0.45, turn), lerp(1.25, -0.45, turn)], foldDirection: 315, foldRadius: 70, backPageOpacity: 0.15, paperColor: '#e9e4d6', render: 'both'})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: 'linear-gradient(160deg, #2b3f7a, #1a2652)', border: '3px solid #5b78c8', fontFamily: FONT, color: '#eef2ff', textAlign: 'center', padding: '80px 40px', boxSizing: 'border-box'}}>
              <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.15}}>The Definition of Standard ML</div>
              <div style={{width: 120, height: 4, background: C.gold, margin: '40px auto'}} />
              <div style={{fontSize: 26, fontWeight: 600}}>Milner, Tofte, Harper</div>
              <div style={{fontSize: 30, fontWeight: 700, marginTop: 70, color: C.gold}}>1990</div>
            </div>
          </Fx>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Prompt, phrase, reply
const E_32b = ex(new Session(), '3+2;');
export const S0101: React.FC = () => {
  const S = useS();
  const X = 220, Y = 380, FS = 72, CW = FS * 0.6;
  const px = X + 2 * CW;           // where the phrase starts, after '- '
  const segW = 260, uy = Y + FS * 1.42 + 8;
  const seg = [
    {at: S.at('sweep'), label: 'analysed', c: TYC},
    {at: wordAt('S0101', 'compiles'), label: 'compiled', c: C.violet},
    {at: wordAt('S0101', 'runs'), label: 'run', c: C.green},
  ];
  const R = S.at('reply');
  const replyY = 200; // the reply drops in under the phrase, below the underline
  return (
    <>
      <H>Prompt, phrase, reply</H>
      <Exchange x={X} y={Y} e={E_32b} at="phrase" noReply s={FS} />
      {seg.map((g, i) => {
        const p = interpolate(S.f, [g.at, g.at + 16], [0, 1], CL);
        if (p <= 0) return null;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: px + i * segW, top: uy, width: (segW - 10) * p, height: 10, borderRadius: 5, background: g.c}} />
            <Cap x={px + i * segW} y={uy + 22} s={30} c={g.c} wt={800} o={p}>{g.label}</Cap>
          </React.Fragment>
        );
      })}
      {/* the type is known the moment analysis completes */}
      {S.f >= seg[0].at + 16 ? (
        <div style={{position: 'absolute', left: px + 30, top: Y - 70, opacity: S.lin(seg[0].at + 16, 8), transform: `translateY(${(1 - S.sp(seg[0].at + 16)) * 20}px)`}}>
          <TypeChip t="int" s={44} />
        </div>
      ) : null}
      {S.on('reply') ? <Exchange x={X} y={Y + replyY} e={E_32b} at={R} replyOnly reply={R} s={FS} cursor /> : null}
      <Cap x={X} y={880} s={30} c={C.dim} o={S.lin(R + 70, 12)}>this conversation is the <span style={{color: C.text, fontWeight: 800}}>top level</span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Three kinds of error
const s0102 = new Session();
const E_parse = ex(s0102, 'let x=3 in x end;');
const E_div = ex(s0102, '3 div 0;');
const E_clash = ex(s0102, '3+true;');
const LX = 1000, LY = 830; // the "it runs" line and the timeline
export const S0102: React.FC = () => {
  const S = useS();
  const FS = 46, CW = FS * 0.6;
  const land = (k: string, d = 26) => S.sp(k, d, {damping: 13, stiffness: 120});
  const ab = S.ease('type', 26, 12);
  const abAmt = 12 * ab;
  const intr = wordAt('S0102', 'control-c');
  const spin = S.f < intr + 10 ? (S.f / 30) * 360 * 1.4 : ((intr + 10) / 30) * 360 * 1.4;
  const tap = interpolate(S.f, [intr, intr + 5, intr + 10], [0, 1, 0], CL);
  const pe = E_parse.lines[0], de = E_div.lines[0], ce = E_clash.lines[0];
  if (pe.k !== 'parse' || de.k !== 'raise' || ce.k !== 'tyerr') throw new Error('S0102: unexpected replies');
  return (
    <>
      <H>Three kinds of error</H>
      {/* the timeline, cut by the moment the phrase runs */}
      <In at="line" x={0} y={0} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={120} y1={LY} x2={1800} y2={LY} stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
          <line x1={LX} y1={560} x2={LX} y2={LY + 20} stroke={C.amber} strokeWidth={4} strokeDasharray="10 8" />
        </svg>
        <Cap x={LX - 100} y={516} w={200} s={32} c={C.amber} wt={800} center>it runs</Cap>
        <Cap x={120} y={LY + 18} w={LX - 140} s={26} c={C.dim} wt={700} center style={{letterSpacing: 2, textTransform: 'uppercase'}}>before running</Cap>
        <Cap x={LX + 20} y={LY + 18} w={780} s={26} c={C.dim} wt={700} center style={{letterSpacing: 2, textTransform: 'uppercase'}}>while running</Cap>
      </In>
      {/* syntax */}
      <Exchange x={150} y={250} e={E_parse} at="syntax" noReply s={FS} />
      {S.on('syntax') ? (
        <div style={{position: 'absolute', left: 150 + 6 * CW, top: 250 + FS * 1.25, opacity: S.lin('syntax', 8, 16), fontFamily: MONO, fontSize: 30, color: ERRC, fontWeight: 700}}>^ <span style={{fontFamily: FONT, fontSize: 24}}>val?</span></div>
      ) : null}
      {S.on('syntax', 26) ? <Mono x={140} y={LY - 70 - (1 - land('syntax')) * 300} s={36} c={ERRC} o={clamp01(land('syntax') * 1.4)}>{pe.text}</Mono> : null}
      {/* run time */}
      <Exchange x={150} y={364} e={E_div} at="runtime" noReply s={FS} />
      {S.on('runtime', 26) ? <Mono x={LX + 40} y={LY - 70 - (1 - land('runtime')) * 300} s={36} c={ERRC} o={clamp01(land('runtime') * 1.4)}>{de.text}</Mono> : null}
      {/* type: the two operands' types won't register on each other */}
      {S.on('type') ? (
        <Fx x={130} y={458} w={560} h={100} effects={abAmt > 0.2 ? [chromaticAberration({amount: abAmt, angle: 0})] : []}>
          <div style={{position: 'absolute', left: 20, top: 14, fontFamily: MONO, fontSize: FS, fontWeight: 600, whiteSpace: 'pre', opacity: S.lin('type', 8)}}>
            <span style={{color: C.dim}}>- </span><span style={{color: tyColor('int'), fontWeight: 800}}>3</span><span style={{color: C.text}}>+</span><span style={{color: tyColor('bool'), fontWeight: 800}}>true</span><span style={{color: C.text}}>;</span>
          </div>
        </Fx>
      ) : null}
      {S.on('type', 30) ? (
        <div style={{position: 'absolute', left: 150, top: LY - 262 - (1 - land('type', 30)) * 160, opacity: clamp01(land('type', 30) * 1.4), fontFamily: MONO, fontSize: 34, color: ERRC, lineHeight: 1.4, whiteSpace: 'pre'}}>
          <div style={{fontWeight: 700}}>{ce.text}</div>
          <div>{'  Looking for a: '}<b>{ce.want}</b></div>
          <div>{'  I have found a: '}<b>{ce.got}</b></div>
        </div>
      ) : null}
      {/* an endless loop, interrupted */}
      {S.on('interrupt') ? (
        <div style={{position: 'absolute', left: 1240, top: 560, opacity: S.lin('interrupt', 10)}}>
          <svg width={140} height={140} style={{position: 'absolute', left: 0, top: 0}}>
            <circle cx={70} cy={70} r={46} fill="none" stroke={rgba(C.slate, 0.3)} strokeWidth={8} />
            <path d="M 70 24 A 46 46 0 0 1 116 70" fill="none" stroke={S.f < intr + 10 ? C.slate : rgba(C.slate, 0.5)} strokeWidth={8} strokeLinecap="round" transform={`rotate(${spin} 70 70)`} />
          </svg>
          {S.f >= intr - 12 ? (
            <div style={{position: 'absolute', left: 170, top: 36, width: 88, height: 70, borderRadius: 12, background: C.panel2, border: `3px solid ${C.slate}`, borderBottomWidth: 8 - 5 * tap, transform: `translateY(${tap * 5}px)`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin(intr - 12, 8)}}>^C</div>
          ) : null}
          {S.f >= intr + 10 ? <Mono x={290} y={44} s={34} c={ERRC} o={S.lin(intr + 10, 8)} style={{transform: `translateY(${(1 - S.sp(intr + 10)) * -30}px)`, fontWeight: 800}}>Interrupt</Mono> : null}
        </div>
      ) : null}
      <Cap x={120} y={912} w={1680} s={26} c={C.dim} center o={S.lin('wording', 12)}>Error wording varies between compilers; these follow one compiler's style.</Cap>
    </>
  );
};
