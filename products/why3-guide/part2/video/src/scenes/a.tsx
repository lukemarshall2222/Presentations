// Chapter 0: two kinds of file (S0001-S0003).
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {W, GoalChip, Code, Illus} from '../series';
import {Lbl, Postcard, PostcardChip, codeGeo, MonoAt, lerp, clamp01, CARD_X, CARD_W} from './_m';

// ---------------------------------------------------------------- S0001 Three proofs
export const S0001: React.FC = () => {
  const S = useS();
  const cues = ['puzzle', 'programs', 'programs'];
  return (
    <>
      <H color={W.proved} sub="a logic puzzle and two array programs">Puzzles and Programs</H>
      {[0, 1, 2].map(i => (
        <Postcard key={i} i={i} swing={S.sp(cues[i], i === 2 ? 9 : 0, {damping: 7, stiffness: 90})} status="pending"
          kind={S.lin(i === 0 ? 'theories' : 'modules', 12, i === 2 ? 6 : 0)} />
      ))}
      {[0, 1, 2].map(i => S.on('proves', i * 5) ? <PostcardChip key={i} i={i} status="pending" o={S.lin('proves', 12, i * 5)} /> : null)}
      <Illus x={CARD_X[0]} y={290} at="puzzle" />
      <Lbl at="proves" d={20} x={CARD_X[0]} y={800} w={CARD_X[2] + CARD_W - CARD_X[0]} s={30} c={C.dim} center>· not yet proved</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0002 What a module holds
type TC = {t: React.ReactNode; at: string; d?: number; c?: string; mono?: boolean};
const TinChip: React.FC<TC> = ({t, at, d = 0, c = C.teal, mono = true}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.sp(at, d);
  return (
    <span style={{display: 'inline-block', opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * -40}px)`, padding: '6px 16px', borderRadius: 999, fontSize: 26, fontWeight: 700,
      fontFamily: mono ? MONO : FONT, color: c, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.7)}`, whiteSpace: 'nowrap', lineHeight: 1.2}}>{t}</span>
  );
};
const TX = 640, TW = 1180;
const TIERS = [
  {name: 'logic', y: 288, h: 190, cue: 'logic', c: C.violet},
  {name: 'program data', y: 500, h: 200, cue: 'data', c: C.gold},
  {name: 'programs', y: 722, h: 270, cue: 'programs', c: C.blue},
];
const Tin: React.FC<{k: number; children?: React.ReactNode}> = ({k, children}) => {
  const S = useS();
  const t = TIERS[k];
  const lid = S.ease(t.cue, 18);
  return (
    <div style={{position: 'absolute', left: TX, top: t.y, width: TW, height: t.h, color: C.text}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(180deg, ${rgba(t.c, 0.12)}, ${rgba(C.panel, 0.95)})`, border: `3px solid ${rgba(t.c, 0.6)}`}} />
      <div style={{position: 'absolute', left: 26, top: 22, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: t.c}}>{t.name}</div>
      <div style={{position: 'absolute', left: 26, right: 26, top: 66, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center'}}>{children}</div>
      <div style={{position: 'absolute', left: -8, right: -8, top: -10, height: 22, borderRadius: 11, background: C.slate, opacity: 1 - 0.75 * lid,
        transform: `translateY(${-14 * lid}px) translateX(${lid * 40}px)`, boxShadow: '0 6px 12px rgba(0,0,0,0.4)'}} />
    </div>
  );
};
const FileTab: React.FC<{y: number; at: string; name: string; kind: string; c: string}> = ({y, at, name, kind, c}) => (
  <In at={at} x={100} y={y} from="left">
    <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
      <div style={{position: 'relative', padding: '14px 22px 14px 18px', borderRadius: '6px 26px 6px 6px', background: C.panel2, border: `2px solid ${C.slate}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{name}</div>
    </div>
    <div style={{marginTop: 12, marginLeft: 20, fontFamily: FONT, fontSize: 26, color: C.dim}}>holds <span style={{fontFamily: MONO, fontWeight: 700, color: c}}>{kind}</span></div>
  </In>
);
export const S0002: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.blue}>What a module holds</H>
      <FileTab y={300} at="why" name="hello.why" kind="theories" c={C.violet} />
      <FileTab y={470} at="mlw" name="max_sum.mlw" kind="modules" c={C.blue} />
      <Svg><Arrow at="mlw" d={12} x1={430} y1={505} x2={TX - 16} y2={560} color={C.blue} bend={-30} /></Svg>
      {S.on('mlw', 10) ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('mlw', 14, 10)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${TX + 420},282 C${TX + 420},212 ${TX + 760},212 ${TX + 760},282`} fill="none" stroke={C.slate} strokeWidth={12} strokeLinecap="round" />
            <rect x={TX - 22} y={300} width={14} height={680} rx={7} fill={rgba(C.slate, 0.6)} />
            <rect x={TX + TW + 8} y={300} width={14} height={680} rx={7} fill={rgba(C.slate, 0.6)} />
          </svg>
          <Tin k={0}>
            <TinChip at="logic" t={<>type <span style={{color: C.dim, fontFamily: FONT, fontWeight: 600}}>abstract · record · algebraic</span></>} c={C.violet} />
            <TinChip at="fns" t="function" c={C.violet} />
            <TinChip at="fns" d={5} t="predicate" c={C.violet} />
            <TinChip at="axioms" t="axiom" c={C.violet} />
            <TinChip at="axioms" d={5} t="lemma" c={C.violet} />
            <TinChip at="axioms" d={10} t="goal" c={C.violet} />
          </Tin>
          <Tin k={1}>
            <TinChip at="data" t="mutable field" c={C.gold} />
            <TinChip at="data" d={8} t="ghost field" c={C.gold} />
            <TinChip at="abstract" t="abstract record" c={C.gold} />
            <TinChip at="abstract" d={8} mono={false} t="fields visible only to specs and ghost code" c={C.dim} />
          </Tin>
          <Tin k={2}>
            <TinChip at="programs" t="<- field assignment" />
            <TinChip at="programs" d={5} t="; sequence" />
            <TinChip at="programs" d={10} t="loops" />
            <TinChip at="programs" d={15} t="exceptions" />
            <TinChip at="local" t="local and anonymous functions" />
            <TinChip at="local" d={6} t="ghost parameters and code" />
            <TinChip at="annot" t="annotations" c={C.gold} />
            {['requires', 'ensures', 'assert', 'invariant'].map((w, i) => {
              const p = S.ease('annot', 18, 8 + i * 4);
              return S.on('annot', 8) ? (
                <span key={w} style={{display: 'inline-block', opacity: p, transform: `translateX(${(1 - p) * -(60 + i * 150)}px)`, padding: '6px 14px', borderRadius: 999, fontFamily: MONO, fontSize: 26, fontWeight: 700,
                  color: W.spec, background: rgba(W.spec, 0.12), border: `2px solid ${rgba(W.spec, 0.6)}`}}>{w}</span>
              ) : null;
            })}
          </Tin>
          <Illus x={TX + TW - 200} y={222} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0003 Asking for proofs
const TERM = {x: 100, y: 420, w: 1060, s: 30};
const TG = codeGeo(TERM.x, TERM.y, TERM.s, true);
const ZW = '​';
const VCS = ["goal f'VC : ...", "goal g'VC : ...", "goal h'VC : ..."];
export const S0003: React.FC = () => {
  const S = useS();
  const retype = S.ease('altergo', 14);
  const aside = S.ease('ide', 22);
  const shrink = (k: number) => S.ease('altergo', 14, 2 + k * 10);
  return (
    <>
      <H color={W.proved}>Asking for proofs</H>
      <In at="only" x={1230} y={250} w={590}>
        <div style={{padding: '14px 20px', borderRadius: 14, border: `2px dashed ${rgba(C.gold, 0.7)}`, background: rgba(C.gold, 0.08), fontFamily: FONT, fontSize: 26, color: C.text, lineHeight: 1.3}}>
          Loops and recursion must be shown to end, or the function is marked <span style={{fontFamily: MONO, color: W.kw, fontWeight: 700}}>diverges</span>.
        </div>
      </In>
      {S.on('run') ? (
        <div style={{position: 'absolute', inset: 0, opacity: (1 - aside) * S.lin('run', 10), transform: `translateX(${-aside * 400}px) scale(${1 - 0.2 * aside})`, transformOrigin: '0 50%'}}>
          <Code code={[ZW, ZW, ZW, ZW].join('\n')} lang="shell" size={TERM.s} title="terminal" tag="illustration" w={TERM.w} style={{position: 'absolute', left: TERM.x, top: TERM.y}} />
          <MonoAt x={TG.colX(0)} y={TG.lineY(1)} s={TERM.s} o={1 - retype}><span style={{color: W.comment}}>$ </span>why3 prove myfile.mlw</MonoAt>
          <MonoAt x={TG.colX(0)} y={TG.lineY(1)} s={TERM.s} o={retype}><span style={{color: W.comment}}>$ </span>why3 prove <span style={{color: C.gold}}>-P alt-ergo</span> myfile.mlw</MonoAt>
          {VCS.map((v, k) => S.on('lists', k * 6) ? (
            <MonoAt key={k} x={TG.colX(0)} y={TG.lineY(2 + k)} s={TERM.s} c={C.slate} o={S.lin('lists', 8, k * 6) * (1 - shrink(k))}
              style={{transform: `translateX(${shrink(k) * 500}px) scale(${1 - 0.6 * shrink(k)})`, transformOrigin: '100% 50%'}}>{v}</MonoAt>
          ) : null)}
        </div>
      ) : null}
      <In at="lists" d={20} x={100} y={680} w={1060} out="ide">
        <div style={{fontFamily: FONT, fontSize: 28, color: C.text, lineHeight: 1.35}}>
          <span style={{color: C.gold, fontWeight: 800}}>verification condition</span>: a formula that, once proved, means the code meets its contract.
        </div>
      </In>
      {VCS.map((v, k) => S.on('altergo', 6 + k * 10) ? (
        <div key={k} style={{position: 'absolute', left: 1300, top: 430 + k * 86, opacity: S.lin('altergo', 10, 6 + k * 10) * (1 - aside)}}>
          <GoalChip name={`${'fgh'[k]}'VC`} status="proved" from="pending" at={S.at('altergo', 22 + k * 12)} size={32} />
        </div>
      ) : null)}
      {S.on('ide') ? (
        <div style={{position: 'absolute', left: 560, top: 380, width: 900, height: 500, opacity: aside, transform: `translateY(${(1 - aside) * 30}px)`, borderRadius: 14, border: `3px solid ${C.slate}`, background: C.panel, color: C.text, boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
          <div style={{height: 52, borderBottom: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
            {[C.red, C.gold, C.green].map(c => <div key={c} style={{width: 16, height: 16, borderRadius: '50%', background: rgba(c, 0.7)}} />)}
            <div style={{marginLeft: 16, fontFamily: MONO, fontSize: 26, color: C.text}}>why3 ide myfile.mlw</div>
          </div>
          <div style={{padding: '24px 34px', display: 'flex', flexDirection: 'column', gap: 18}}>
            <div style={{fontFamily: MONO, fontSize: 28, color: C.slate}}>▾ myfile.mlw</div>
            {[0, 1, 2].map(k => <div key={k} style={{marginLeft: 46}}><GoalChip name={`${'fgh'[k]}'VC`} status="proved" size={30} /></div>)}
          </div>
        </div>
      ) : null}
      <Illus x={1260} y={900} at="ide" d={10} />
    </>
  );
};
