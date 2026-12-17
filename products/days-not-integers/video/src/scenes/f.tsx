// Chapters 9 and 10: type checking; close.
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, In, T, H, rgba, useS, rnd} from '../kit';
import {Foot} from '../lib';
import {Fx, lerp, clamp01, TC, Strip} from '../motifs';
import {MayCard} from './a';

// ---------------------------------------------------------------- S0901 Types of variables and expressions
const NAMES = ['I', 'J', 'COUNT', 'N', 'X', 'Y'];
export const S0901: React.FC = () => {
  const S = useS();
  const tries = [{v: '3', c: TC.int}, {v: '4', c: TC.int}, {v: '3.14', c: TC.real}];
  const k = S.on('boxes') ? Math.min(2, Math.floor((S.f - S.at('boxes', 10)) / 30)) : -1;
  const ph = S.on('boxes') ? ((S.f - S.at('boxes', 10)) % 30) / 30 : 0;
  const stamps: [string, string, string][] = [['I + J', 'int', TC.int], ['X + Y', 'real', TC.real], ['X + I', 'REJECTED', C.red]];
  return (
    <>
      <H color={C.green}>Types of variables and expressions</H>
      <In at="boxes" x={0} y={0} w={1920} h={1080} from="fade" out="fortran">
        <T s={28} w={800} style={{position: 'absolute', left: 200, top: 270}}>Pascal, C: the type is fixed</T>
        <div style={{position: 'absolute', left: 260, top: 340, width: 200, height: 120, borderRadius: 14, border: `4px solid ${TC.int}`, background: rgba(TC.int, 0.1)}} />
        {k >= 0 ? (() => { const t = tries[k]; const ok = t.c === TC.int; const y = ok ? lerp(240, 370, Math.min(1, ph * 2)) : 370 - 140 * Math.sin(Math.PI * Math.min(1, ph * 1.4)); return <div style={{position: 'absolute', left: 310, top: y, padding: '8px 16px', borderRadius: 10, background: rgba(t.c, 0.3), border: `3px solid ${ok ? t.c : C.red}`, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.text}}>{t.v}</div>; })() : null}
        <T s={28} w={800} style={{position: 'absolute', left: 1060, top: 270}}>Lisp, Smalltalk: any type at run time</T>
        <div style={{position: 'absolute', left: 1120, top: 340, width: 200, height: 120, borderRadius: 60, border: `4px dashed ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{padding: '6px 12px', borderRadius: 10, background: rgba(k === 2 ? TC.real : TC.int, 0.3), fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.text}}>{k >= 0 ? tries[k].v : ''}</span>
        </div>
        <In at="sys" x={200} y={560} w={1500}><T s={32} w={700}>A <b style={{color: C.green}}>type system</b> gives every expression a type at compile time, and rejects any it can't.</T></In>
      </In>
      {S.on('fortran') ? (
        <>
          <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 200, top: 270, letterSpacing: 2, textTransform: 'uppercase'}}>the original Fortran rules</T>
          <div style={{position: 'absolute', left: 200, top: 320, display: 'flex', gap: 16}}>
            {NAMES.map((nm, i) => { const isInt = 'IJKLMN'.includes(nm[0]); const p = S.lin('fortran', 10, 10 + i * 6); return <div key={nm} style={{padding: '10px 20px', borderRadius: 10, border: `3px solid ${isInt ? TC.int : TC.real}`, background: rgba(isInt ? TC.int : TC.real, 0.3 * p), fontFamily: MONO, fontWeight: 800, fontSize: 32, color: C.text}}>{nm}</div>; })}
          </div>
          <T s={26} w={600} c={C.dim} style={{position: 'absolute', left: 200, top: 410}}>I to N: integer · otherwise real · a decimal point makes a number real</T>
        </>
      ) : null}
      {stamps.map(([e, t, c], i) => S.on('stamp', i * 22) ? (
        <div key={e} style={{position: 'absolute', left: 200 + i * 500, top: 520}}>
          <T s={44} w={800} mono>{e}</T>
          <div style={{marginTop: 18, display: 'inline-block', padding: '8px 22px', borderRadius: 10, border: `4px solid ${c}`, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: c, transform: `rotate(-4deg) scale(${Math.min(1, S.sp('stamp', i * 22))})`, letterSpacing: 2}}>{t}</div>
        </div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- S0902 One rule, three refinements
export const S0902: React.FC = () => {
  const S = useS();
  const gear = S.on('over') ? (Math.floor((S.f - S.at('over')) / 30) % 2) : 0;
  const cv = S.lin('coerce', 50, 10);
  const stackT = S.on('poly') ? (S.f - S.at('poly') < 45 ? 'int' : 'char') : 'int';
  return (
    <>
      <H color={C.green}>One rule, three refinements</H>
      <In at="fn" x={200} y={260} w={1500}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 70, height: 70, borderRadius: 10, border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.text}}>A</div>
          <T s={40} w={800} c={C.dim}>→</T>
          <div style={{padding: '14px 26px', borderRadius: 14, border: `3px solid ${C.slate}`, fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.text}}>f</div>
          <T s={40} w={800} c={C.dim}>→</T>
          <div style={{width: 70, height: 70, borderRadius: 35, border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.text}}>B</div>
          <T s={28} w={600} c={C.dim} style={{marginLeft: 24}}>applied to an element of A, f gives an element of B</T>
        </div>
      </In>
      <In at="over" x={200} y={420} w={760}>
        <T s={28} w={800}>overloading</T>
        <div style={{display: 'flex', gap: 20, marginTop: 14, alignItems: 'center'}}>
          {[['int + int → int', TC.int], ['real + real → real', TC.real]].map(([t, c], i) => <div key={t} style={{padding: '12px 18px', borderRadius: 12, border: `3px solid ${c}`, background: rgba(c, i === gear ? 0.3 : 0.05), fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.text, opacity: i === gear ? 1 : 0.5}}>{t}</div>)}
        </div>
      </In>
      <In at="coerce" x={1060} y={420} w={760}>
        <T s={28} w={800}>coercion: 2 * 3.142</T>
        <div style={{position: 'relative', height: 90, marginTop: 14}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 70, height: 6, background: C.line}} />
          <div style={{position: 'absolute', left: lerp(0, 420, cv), top: 4, padding: '10px 16px', borderRadius: 10, border: `3px solid ${cv > 0.5 ? TC.real : TC.int}`, background: rgba(cv > 0.5 ? TC.real : TC.int, 0.3), fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.text}}>{cv > 0.5 ? '2.0' : '2'}</div>
        </div>
      </In>
      <In at="poly" x={200} y={640} w={1500}>
        <T s={28} w={800}>polymorphism: stack of T</T>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 30, marginTop: 14}}>
          <div style={{width: 150, borderLeft: `4px solid ${C.slate}`, borderRight: `4px solid ${C.slate}`, borderBottom: `4px solid ${C.slate}`, padding: 8, display: 'flex', flexDirection: 'column-reverse', gap: 6, minHeight: 170}}>
            {(stackT === 'int' ? ['3', '17', '42'] : ["'x'", "'y'"]).map(v => <div key={v} style={{padding: 6, borderRadius: 8, textAlign: 'center', border: `2.5px solid ${stackT === 'int' ? TC.int : TC.char}`, background: rgba(stackT === 'int' ? TC.int : TC.char, 0.25), fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{v}</div>)}
          </div>
          <T s={30} w={700} mono>T = {stackT}</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0903 When are two types the same?
export const S0903: React.FC = () => {
  const S = useS();
  const lad = S.on('ladder') ? (S.f - S.at('ladder')) * 2 : 0;
  const rungs = ['p : link', 'p↑ : cell', 'p↑.next : link', 'p↑.next↑ : cell', 'p↑.next↑.next : link', 'p↑.next↑.next↑ : cell', '… : link', '… : cell'];
  return (
    <>
      <H color={C.green}>When are two types the same?</H>
      <In at="tags" x={200} y={260} w={1500} out="ladder">
        <T s={32} w={700} mono style={{whiteSpace: 'pre'}}>x, y : array [0..9] of integer;    z : array [0..9] of integer</T>
      </In>
      <In at="tags" d={20} x={0} y={0} w={1920} h={1080} from="fade" out="ladder">
        {[['x', 0], ['y', 0], ['z', 1]].map(([v, t], i) => (
          <div key={v as string} style={{position: 'absolute', left: 260 + i * 220, top: 360, width: 180, textAlign: 'center'}}>
            <div style={{padding: '14px 0', borderRadius: 12, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.15), fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.text}}>{v}</div>
            <div style={{marginTop: 10, display: 'inline-block', padding: '4px 12px', borderRadius: 8, background: t ? C.violet : C.gold, fontFamily: FONT, fontWeight: 800, fontSize: 22, color: C.bg}}>{t ? 'declaration 2' : 'declaration 1'}</div>
          </div>
        ))}
      </In>
      {S.on('pascal') && !S.on('ladder') ? (
        <div style={{position: 'absolute', left: 1000, top: 360}}>
          <T s={30} w={800} c={C.blue}>Pascal</T>
          <T s={30} w={700} mono style={{whiteSpace: 'pre'}}>x ≡ y  <span style={{color: C.green}}>✓</span>    x ≡ z  <span style={{color: C.red}}>✗</span></T>
        </div>
      ) : null}
      {S.on('c') && !S.on('ladder') ? (
        <div style={{position: 'absolute', left: 1000, top: 480}}>
          <T s={30} w={800} c={C.amber}>C</T>
          <T s={30} w={700} mono style={{whiteSpace: 'pre'}}>x ≡ y ≡ z  <span style={{color: C.green}}>✓</span></T>
          <T s={24} w={600} c={C.dim} style={{marginTop: 10, width: 760}}>structural: built the same way · name: the same name</T>
        </div>
      ) : null}
      {S.on('ladder') ? (
        <>
        <div style={{position: 'absolute', left: 300, top: 260, opacity: S.lin('ladder', 14)}}>
          <T s={30} w={700} mono style={{whiteSpace: 'pre'}}>link = ↑cell    cell = record info : integer; next : link end</T>
        </div>
        <div style={{position: 'absolute', left: 300, top: 330, width: 1000, height: 590, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 10 - Math.max(0, lad - 200), width: 900}}>
            {[...rungs, ...rungs.slice(6), ...rungs.slice(6)].map((r, i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, height: 72, opacity: clamp01((lad - i * 25) / 20)}}>
                <div style={{width: 18, height: 72, background: C.slate}} />
                <span style={{padding: '8px 16px', borderRadius: 10, border: `3px solid ${i % 2 ? TC.int : TC.ptr}`, background: rgba(i % 2 ? TC.int : TC.ptr, 0.15), fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text}}>{r}</span>
              </div>
            ))}
          </div>
        </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0904 Static or dynamic, strong or weak
const DOTS = Array.from({length: 70}, (_, i) => ({x: 120 + rnd('dx' + i) * 1500, y: 40 + rnd('dy' + i) * 360}));
export const S0904: React.FC = () => {
  const S = useS();
  const iris = S.on('iris') ? 1 - S.lin('iris', 60) : 1;
  const venn = (
    <svg width={1700} height={520} style={{position: 'absolute', left: 0, top: 0}}>
      <ellipse cx={420} cy={250} rx={380} ry={210} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={3} />
      <ellipse cx={330} cy={250} rx={170} ry={110} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={3} />
      <ellipse cx={520} cy={250} rx={170} ry={110} fill={rgba(C.green, 0.12)} stroke={C.green} strokeWidth={3} />
      <text x={420} y={70} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={800} fontSize={24}>ALL PROGRAMS</text>
      <text x={250} y={258} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={26}>weak</text>
      <text x={570} y={258} fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={26}>safe</text>
      <ellipse cx={1240} cy={250} rx={380} ry={210} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={3} />
      <ellipse cx={1290} cy={250} rx={230} ry={140} fill={rgba(C.green, 0.12)} stroke={C.green} strokeWidth={3} />
      <ellipse cx={1220} cy={250} rx={110} ry={80} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} />
      <text x={1240} y={70} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={800} fontSize={24}>ALL PROGRAMS</text>
      <text x={1175} y={258} fill={C.blue} fontFamily={FONT} fontWeight={800} fontSize={26}>strong</text>
      <text x={1400} y={258} fill={C.green} fontFamily={FONT} fontWeight={800} fontSize={26}>safe</text>
    </svg>
  );
  return (
    <>
      <H color={C.green}>Static or dynamic, strong or weak</H>
      <In at="gate" x={0} y={0} w={1920} h={1080} from="fade" out="venn">
        {DOTS.map((d, i) => <div key={i} style={{position: 'absolute', left: d.x + ((S.f * 3 + i * 40) % 300) - 150 + 100, top: 300 + d.y, width: 12, height: 12, borderRadius: 12, background: C.slate}} />)}
        <div style={{position: 'absolute', left: 560, top: 280, width: 12, height: 420, background: C.blue}} />
        <T s={26} w={800} c={C.blue} style={{position: 'absolute', left: 420, top: 720}}>static: checked once, before the run</T>
        {[900, 1200, 1500].map(x => <div key={x} style={{position: 'absolute', left: x, top: 300, width: 6, height: 380, background: rgba(C.amber, 0.6), borderRadius: 3}} />)}
        <T s={26} w={800} c={C.amber} style={{position: 'absolute', left: 1000, top: 720}}>dynamic: checks during the run, every time</T>
      </In>
      {S.on('venn') ? (
        <div style={{position: 'absolute', left: 110, top: 270, width: 1700, height: 520, opacity: S.lin('venn', 14)}}>
          <Fx w={1700} h={520} effects={iris < 0.999 ? [irisWipe({center: [0.5, 0.5], outerRadius: Math.max(1, (1 - iris) * 1000), points: 48, feather: 0.02} as any)] : []}>{venn}</Fx>
          {S.on('iris') ? <T s={40} w={800} c={C.text} center style={{position: 'absolute', left: 0, right: 0, top: 220, opacity: S.lin('iris', 12, 36)}}>rejects everything: strong, and useless</T> : null}
        </div>
      ) : null}
      {['static or dynamic?', 'how many safe programs accepted?', 'strong or weak?'].map((q, i) => (
        <In key={q} at="qs" d={i * 10} x={160 + i * 560} y={860} w={520}>
          <div style={{padding: '14px 0', textAlign: 'center', borderRadius: 14, border: `2px solid ${C.line}`, background: rgba(C.slate, 0.1), fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text}}>{q}</div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S1001 Where these came from
export const S1001: React.FC = () => {
  const S = useS();
  const node = (cue: string, d: number, x: number, y: number, t: string, sub: string, c: string) => S.on(cue, d) ? (
    <div style={{position: 'absolute', left: x - 150, top: y - 40, width: 300, textAlign: 'center', opacity: S.lin(cue, 12, d), transform: `scale(${0.8 + 0.2 * Math.min(1, S.sp(cue, d))})`}}>
      <div style={{padding: '10px 0', borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.15), fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.text}}>{t}</div>
      <T s={22} w={600} c={C.dim} style={{marginTop: 6}}>{sub}</T>
    </div>
  ) : null;
  const line = (cue: string, d: number, x1: number, y1: number, x2: number, y2: number) => S.on(cue, d) ? <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.line} strokeWidth={4} opacity={S.lin(cue, 12, d)} /> : null;
  return (
    <>
      <H color={C.gold}>Where these came from</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {line('branches', 0, 960, 330, 560, 520)}{line('branches', 0, 960, 330, 960, 520)}{line('branches', 20, 960, 330, 1360, 520)}
        {line('algolw', 0, 560, 560, 960, 720)}{line('algolw', 0, 1360, 560, 960, 720)}{line('algolw', 20, 960, 760, 960, 860)}
      </svg>
      {node('root', 0, 960, 300, 'Plankalkül', 'types built up in levels', C.gold)}
      {node('branches', 10, 560, 520, 'Fortran', 'arrays', TC.int)}
      {node('branches', 16, 960, 520, 'Algol 60', 'arrays', TC.int)}
      {node('branches', 26, 1360, 520, 'Cobol', 'records', TC.real)}
      {node('algolw', 10, 960, 720, 'Algol W, 1966', 'records + pointers', TC.ptr)}
      {node('algolw', 30, 960, 880, 'Pascal', '', C.blue)}
      <In at="algolw" d={10} x={1180} y={700} w={600}><T s={22} w={600} c={C.dim} style={{fontStyle: 'italic'}}>— Wirth & Hoare, 1966</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S1002 Recap and title card
export const S1002: React.FC = () => {
  const S = useS();
  const loop = (S.f % 90) / 90;
  const may = S.on('may');
  const card = (x: number, title: string, c: string, d: number, body: React.ReactNode) => (
    <In at="cards" d={d} x={x} y={260} w={540} h={440} out="may">
      <div style={{position: 'relative', height: '100%', borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.5)}`, borderTop: `6px solid ${c}`, overflow: 'hidden'}}>
        <T s={30} w={800} c={c} style={{position: 'absolute', left: 24, top: 16}}>{title}</T>
        {body}
      </div>
    </In>
  );
  return (
    <>
      {!may ? <H color={C.green}>Three ideas</H> : null}
      {card(120, 'Representation', C.blue, 0, (
        <>
          <div style={{position: 'absolute', left: 30, top: 260, width: 480, height: 30, background: rgba(C.blue, 0.2), border: `2px solid ${C.blue}`, borderRadius: 6}} />
          <div style={{position: 'absolute', left: 30 + 480 * (126 / 366) - 3, top: lerp(90, 250, Math.min(1, loop * 2)), width: 6, height: 40, background: C.gold}} />
          <T s={40} w={800} mono c={C.blue} style={{position: 'absolute', left: 30 + 480 * (126 / 366) - 40, top: 300}}>126</T>
          <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: 24, top: 380}}>a day is an integer, but not every integer operation fits</T>
        </>
      ))}
      {card(690, 'Layout', C.teal, 16, (
        <div style={{position: 'absolute', left: 24, top: 90}}>
          <Strip x={0} y={0} U={30} h={34} s={14} cells={[{w: 4, t: 'A[0]', c: TC.int}, {w: 4, t: 'A[1]', c: TC.int}, {w: 4, t: 'A[2]', c: TC.int}]} />
          <Strip x={0} y={60} U={30} h={34} s={14} cells={[{w: 4, t: '.a', c: TC.int}, {w: 8, t: '.b', c: TC.real}, {w: 1, t: 'c', c: TC.char}]} />
          <Strip x={0} y={120} U={30} h={34} s={14} cells={[{w: 4, t: 'p', c: TC.ptr}]} />
          <Strip x={0} y={180} U={30} h={34} s={16} cells={[0, 1, 1, 0, 1].map(b => ({w: 1, t: String(b), c: TC.set}))} />
          <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: 0, top: 260, width: 480}}>arrays by position, records by name, sets as bits, pointers as one word</T>
        </div>
      ))}
      {card(1260, 'Checking', C.red, 32, (
        <>
          <T s={44} w={800} mono style={{position: 'absolute', left: 30, top: 110}}>X + I</T>
          <div style={{position: 'absolute', left: 30, top: 190, padding: '8px 20px', borderRadius: 10, border: `4px solid ${C.red}`, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.red, transform: `rotate(-4deg) scale(${0.85 + 0.15 * Math.sin(loop * Math.PI)})`}}>REJECTED</div>
          <T s={24} w={600} c={C.dim} style={{position: 'absolute', left: 24, top: 300, width: 480}}>rules that catch mistakes, with holes where they can be fooled</T>
        </>
      ))}
      {may ? (
        <>
          <MayCard x={960} y={220} s={1.6} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 72, color: C.blue, opacity: S.lin('may', 14, 10)}}>126 <span style={{fontSize: 36, color: C.dim}}>or 127</span></div>
        </>
      ) : null}
      {S.on('title') ? <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 96, color: C.text, opacity: S.ease('title', 20)}}>Days are not <span style={{color: C.blue}}>integers</span></div> : null}
    </>
  );
};
void Foot;
