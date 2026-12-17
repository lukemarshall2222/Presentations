// Scenes for section 12: Using an LLM
import React from 'react';
import {C, M, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Mark, Results, Term, Padlock} from '../verus';
import {Illus} from '../fx';
import {Code, Lbl, lerp, mx, tx, Mach} from '../motifs';

const MYSEQ = [
  'pub proof fn myseq_lemma<A>()',
  '    ensures',
  '        forall|s: Seq<A>, v: A, x: A|',
  '            !s.contains(x) && v != x ==> !s.push(v).contains(x),',
  '{',
  '}',
];

// ---------------------------------------------------------------- F34 With a language model
export const F34: React.FC = () => {
  const S = useS();
  // the turntable
  const TX = 560, TY = 610, TR = 250;
  const ang = -90 + 120 * (S.ease('3.9s', 16) + S.ease('5.0s', 16) + S.ease('6.1s', 16));
  const rad = (a: number) => (a * Math.PI) / 180;
  const px = TX + 150 * Math.cos(rad(ang)), py = TY + 150 * Math.sin(rad(ang));
  const st = (a: number, r = 330) => ({x: TX + r * Math.cos(rad(a)), y: TY + r * Math.sin(rad(a))});
  const turnO = 1 - S.lin('s2', 12);
  const typed = S.lin('3.2s', 14);
  // the page with cheats slipped in, then ejected
  const PX = 100, PY = 240, PW = 880, RH = 50;
  const rows: {k: string; t?: string; at?: string; tr?: boolean; spec?: boolean; w?: number}[] = [
    {k: 'b1', w: 520}, {k: 'b2', w: 380},
    {k: 'assume', t: '    assume(x * x >= 0);', at: '16.7s', tr: true},
    {k: 'b3', w: 600},
    {k: 'admit', t: '    admit();', at: '17.6s', tr: true},
    {k: 'ext', t: '#[verifier::external_body]', at: '18.5s', tr: true},
    {k: 'b4', w: 440},
    {k: 'axiom', t: 'an axiom', at: '19.8s', tr: true},
    {k: 'spec', t: '    ensures result >= 0,', at: '20.7s', spec: true},
    {k: 'b5', w: 300},
  ];
  const ejectOrder = ['assume', 'admit', 'ext', 'axiom'];
  return (
    <>
      <H color={C.slate}>With a language model</H>
      {turnO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: turnO}}>
          <Svg>
            <circle cx={TX} cy={TY} r={TR} fill="#20242c" stroke={C.slate} strokeWidth={4} />
            <circle cx={TX} cy={TY} r={TR - 24} fill="none" stroke={rgba(C.slate, 0.4)} strokeWidth={2} />
            {[0, 120, 240].map(a => <line key={a} x1={TX} y1={TY} x2={TX + TR * Math.cos(rad(ang + a + 60))} y2={TY + TR * Math.sin(rad(ang + a + 60))} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />)}
            <circle cx={TX} cy={TY} r={14} fill={C.slate} />
          </Svg>
          {/* the page rides the platter */}
          <div style={{position: 'absolute', left: px - 80, top: py - 56, width: 160, height: 112, borderRadius: 8, background: '#e9e4d6', boxShadow: '0 8px 20px rgba(0,0,0,0.5)'}}>
            {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 14, top: 16 + i * 22, width: i === 3 ? 100 * typed : [110, 80, 124][i], height: 8, borderRadius: 4, background: i === 3 ? C.blue : '#a7a091'}} />)}
          </div>
          {/* the three stations */}
          {S.on('3.2s') ? <div style={{position: 'absolute', left: st(-90).x - 14, top: st(-90).y - 34, width: 8, height: 52, background: C.text, opacity: Math.floor(S.f / 8) % 2 ? 1 : 0.4}} /> : null}
          <Lbl x={st(-90).x + 20} y={st(-90).y - 28} at="3.2s" s={26} c={C.text} w={700}>edit</Lbl>
          <Mach x={st(30).x - 50} y={st(30).y - 40} s={0.45} at="3.9s" ledgeW={0} busy={['3.9s', '5.0s']} />
          <Lbl x={st(30).x - 50} y={st(30).y + 50} at="3.9s" s={26} c={C.text} w={700}>run</Lbl>
          {S.on('5.0s') ? (
            <div style={{position: 'absolute', left: st(150).x - 110, top: st(150).y - 50, width: 160, height: 96, borderRadius: 8, background: '#0b0c10', border: `2px solid ${C.line}`, opacity: S.lin('5.0s', 8)}}>
              {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 12, top: 16 + i * 24, width: [120, 90, 110][i], height: 8, borderRadius: 4, background: i < 2 ? M.bad : C.dim}} />)}
            </div>
          ) : null}
          <Lbl x={st(150).x - 110} y={st(150).y + 56} at="5.0s" s={26} c={C.text} w={700}>read</Lbl>
          <Lbl x={TX} y={TY + 56} at="6.1s" s={28} c={C.gold} w={800} center width={200}>repeat</Lbl>
          {/* the tray */}
          {S.on('s1') ? <div style={{position: 'absolute', left: 1100, top: 300, width: 680, height: 460, borderRadius: 18, background: '#1a1d24', border: `2px solid ${C.line}`, opacity: S.lin('s1', 10)}} /> : null}
          <Lbl x={1130} y={316} at="s1" s={24} c={C.dim} w={700}>give it</Lbl>
          {[['a coding agent', '7.7s', C.blue], ['the vstd source', '10.2s', C.teal], ['a Verus binary', '13.4s', C.violet]].map(([t, at, c], i) => S.on(at) ? (
            <div key={t} style={{position: 'absolute', left: 1140, top: 370 + i * 120, width: 600, height: 96, borderRadius: 12, background: rgba(c, 0.1), border: `2.5px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, paddingLeft: 24, opacity: S.lin(at, 8), transform: `translateY(${(1 - S.ease(at, 12)) * -30}px)`}}>
              <svg width={52} height={52}>
                {i === 0 ? <><rect x={4} y={10} width={44} height={36} rx={8} fill="none" stroke={c} strokeWidth={3} /><circle cx={18} cy={28} r={4} fill={c} /><circle cx={34} cy={28} r={4} fill={c} /><line x1={26} y1={2} x2={26} y2={10} stroke={c} strokeWidth={3} /></>
                  : i === 1 ? <>{[0, 1, 2].map(k => <rect key={k} x={6 + k * 5} y={4 + k * 6} width={34} height={38} rx={4} fill="#1a1d24" stroke={c} strokeWidth={2.5} />)}</>
                  : <><rect x={4} y={8} width={44} height={36} rx={6} fill="none" stroke={c} strokeWidth={3} /><path d="M 14 20 L 22 26 L 14 32" fill="none" stroke={c} strokeWidth={3} /><line x1={26} y1={34} x2={38} y2={34} stroke={c} strokeWidth={3} /></>}
              </svg>
              <span style={tx(30, 700, C.text)}>{t}</span>
            </div>
          ) : null)}
        </div>
      ) : null}
      {/* the page, close up */}
      {S.on('s2') && !S.on('s4', 10) ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('s2', 12) * (1 - S.lin('s4', 10))}}>
          <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: rows.length * RH + 40, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`}} />
          {rows.map((r, i) => {
            const y = PY + 20 + i * RH;
            if (!r.t) return <div key={r.k} style={{position: 'absolute', left: PX + 40, top: y + 20, width: r.w, height: 10, borderRadius: 5, background: '#343a46'}} />;
            if (!S.on(r.at!)) return null;
            const ej = ejectOrder.indexOf(r.k);
            const out = ej >= 0 ? S.ease('23.8s', 16, ej * 9) : 0;
            const inn = S.ease(r.at!, 12);
            return (
              <div key={r.k} style={{position: 'absolute', left: PX + 24 + (1 - inn) * 200 + out * 1000, top: y + 4, opacity: Math.min(inn, 1 - out), display: 'flex', alignItems: 'center', gap: 14}}>
                {r.tr ? <div style={{position: 'relative', width: 30, height: 36}}><Padlock x={0} y={0} s={30} /></div> : <svg width={30} height={36}><path d="M 4 30 L 22 8 L 28 14 L 10 34 Z" fill={C.violet} /></svg>}
                <span style={{...(r.k === 'axiom' ? tx(26, 700, M.tr) : mx(26, r.spec ? C.text : M.tr, 600)), padding: '2px 10px', border: r.tr ? `2px dashed ${M.tr}` : `2px solid ${C.violet}`, borderRadius: 6, background: rgba(r.tr ? M.tr : C.violet, 0.1), fontStyle: r.k === 'axiom' ? 'italic' : undefined, marginLeft: r.t.startsWith('    ') ? 40 : 0}}>{r.t.trim()}</span>
              </div>
            );
          })}
          <Illus x={PX} y={PY + rows.length * RH + 60} t="illustration" />
          <Term x={1020} y={240} w={800} s={22} at="23.8s" title="terminal" rows={[
            {t: 'verus --no-cheating lemma.rs', cmd: true},
            {t: 'error: `assume`/`admit` not allowed with `--no-cheating`', c: M.bad},
            {t: '    assume(x * x >= 0);'},
            {t: '    ^^^^^^', c: M.bad},
          ]} />
          {S.on('27.2s') ? (
            <div style={{position: 'absolute', left: 1020, top: 560, opacity: S.lin('27.2s', 10)}}>
              <div style={{...tx(24, 700, C.dim), marginBottom: 10}}>a changed spec: check it yourself</div>
              <div style={{...mx(24, M.bad, 600), background: rgba(M.bad, 0.12), padding: '4px 12px'}}>{'-     ensures result == fib(n as nat),'}</div>
              <div style={{...mx(24, M.ok, 600), background: rgba(M.ok, 0.12), padding: '4px 12px'}}>{'+     ensures result >= 0,'}</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* longer than needed */}
      <Code x={100} y={300} w={1100} s={24} at="s4" lines={MYSEQ.map((t, i) => ({t, m: (i >= 1 && i <= 3 ? 's' : 'p') as any, bg: i >= 4 ? M.ok : undefined, bgAt: '32.2s'}))} />
      {S.on('32.2s') ? <Mark x={200} y={300 + 2 + 12 + 5 * 34.8 - 28} s={56} kind="ok" at={S.at('32.2s', 10)} /> : null}
      {S.on('s4') ? (
        <div style={{position: 'absolute', left: 1260, top: 300, width: 520, height: 560 * S.ease('s4', 22) * (1 - S.ease('32.2s', 18)), overflow: 'hidden', borderRadius: 12, background: '#e9e4d6', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
          {Array.from({length: 22}, (_, i) => <div key={i} style={{position: 'absolute', left: 24 + (i % 3) * 24, top: 20 + i * 25, width: 260 + ((i * 53) % 170), height: 9, borderRadius: 4, background: '#a7a091'}} />)}
        </div>
      ) : null}
      {S.on('s4') && !S.on('32.2s', 18) ? <Illus x={1260} y={258} t="illustration" at="s4" /> : null}
      <div style={{position: 'absolute', left: 100, top: 560, opacity: S.lin('32.2s', 10, 10)}}>{S.on('32.2s') ? <Results v={2} e={0} /> : null}</div>
      <Lbl x={100} y={700} at="34.2s" s={44} c={C.gold} w={800}>what: you</Lbl>
      <Lbl x={600} y={700} at="36.0s" s={44} c={C.teal} w={800}>how: it</Lbl>
    </>
  );
};
