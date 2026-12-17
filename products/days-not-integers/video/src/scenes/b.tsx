// Chapters 2 and 3: building blocks and their layout; basic types.
import React from 'react';
import {C, FONT, MONO, In, T, H, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {Gram, Illus, lerp, clamp01, TC, Strip, cellX, PArrow, Code, kw, CLine, Token, codeY} from '../motifs';

const K = '#8fb8ff';

// ---------------------------------------------------------------- S0201 A small grammar of types
export const S0201: React.FC = () => {
  const S = useS();
  const st = S.on('onion') ? Math.min(3, Math.floor((S.f - S.at('onion', 10)) / 30)) : -1;
  const p = (k: number) => (st >= k ? S.ease('onion', 18, 10 + k * 30) : 0);
  const lit = st < 0 ? -1 : [0, 1, 2, 4][st];
  const cx = 1340, cy = 560;
  return (
    <>
      <H color={C.blue}>A small grammar of types</H>
      <Gram x={120} y={270} w={760} at="rules" s={30} step={6} lines={[
        <>simple ::= name | enumeration | subrange</>,
        <span style={{opacity: lit === 0 || lit < 0 ? 1 : 0.4}}>type   ::= simple</span>,
        <span style={{opacity: lit === 1 || lit < 0 ? 1 : 0.4}}>{'       | '}<span style={{color: K}}>array</span> [simple] <span style={{color: K}}>of</span> type</span>,
        <span style={{opacity: lit === 2 || lit < 0 ? 1 : 0.4}}>{'       | '}<span style={{color: K}}>record</span> fields <span style={{color: K}}>end</span></span>,
        <span style={{opacity: lit < 0 ? 1 : 0.4}}>{'       | '}<span style={{color: K}}>set of</span> simple</span>,
        <span style={{opacity: lit === 4 || lit < 0 ? 1 : 0.4}}>{'       | '}↑ name</span>,
      ]} />
      {st >= 3 ? (
        <>
          <div style={{position: 'absolute', left: 980, top: cy - 30, width: 60, height: 60, borderRadius: 8, border: `3px solid ${TC.ptr}`, background: rgba(TC.ptr, 0.15), opacity: p(3)}} />
          <PArrow x1={1040} y1={cy} x2={cx - 260} y2={cy - 60} bend={-60} p={p(3)} />
          <T s={24} w={800} c={TC.ptr} style={{position: 'absolute', left: 950, top: cy + 40, opacity: p(3)}}>↑ entry</T>
        </>
      ) : null}
      {[{w: 500, h: 300, c: C.slate, t: 'record', k: 2}, {w: 380, h: 140, c: K, t: 'array [0..99] of', k: 1}].map(b => st >= b.k ? (
        <div key={b.t} style={{position: 'absolute', left: cx - b.w / 2, top: cy - b.h / 2 - (b.k === 1 ? 30 : 0), width: b.w, height: b.h, borderRadius: 18, border: `3px solid ${b.c}`, background: rgba(b.c, 0.06), opacity: p(b.k), transform: `scale(${0.8 + 0.2 * p(b.k)})`}}>
          <T s={22} w={800} c={b.c} style={{position: 'absolute', left: 14, top: 8, fontFamily: MONO}}>{b.t}</T>
          {b.k === 2 ? <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 14, bottom: 14, fontFamily: MONO}}>length : integer</T> : null}
        </div>
      ) : null)}
      {st >= 0 ? (
        <div style={{position: 'absolute', left: cx - 130, top: cy - 30, display: 'flex', gap: 6, opacity: p(0)}}>
          {(st >= 1 ? ['c', 'h', 'a', 'r', '…'] : ['char']).map((t, i) => <div key={i} style={{padding: '6px 10px', borderRadius: 8, border: `2.5px solid ${TC.char}`, background: rgba(TC.char, 0.2), fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{t}</div>)}
        </div>
      ) : null}
      <Foot at="onion" d={120} y={880} s={30} c={C.text}>The rules compose freely: arrays of records, pointers to arrays, and so on.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0202 One memory strip
const U = 40;
export const S0202: React.FC = () => {
  const S = useS();
  const rows: {cue: string; label: string; cells: any[]; note?: string}[] = [
    {cue: 'basic', label: 'basic', cells: [{w: 1, t: "'a'", c: TC.char, sub: 'char'}, {w: 1, o: 0}, {w: 4, t: '42', c: TC.int, sub: 'integer'}, {w: 1, o: 0}, {w: 8, t: '3.14', c: TC.real, sub: 'real'}]},
    {cue: 'array', label: 'array', cells: [{w: 4, t: 'A[0]', c: TC.int}, {w: 4, t: 'A[1]', c: TC.int}, {w: 4, t: 'A[2]', c: TC.int}], note: 'equal cells, side by side'},
    {cue: 'record', label: 'record', cells: [{w: 4, t: '.a', c: TC.int}, {w: 8, t: '.b', c: TC.real}, {w: 1, t: '.c', c: TC.char}], note: 'fields of different sizes'},
    {cue: 'ptr', label: 'pointer', cells: [{w: 4, t: 'p', c: TC.ptr}, {w: 10, o: 0.25}, {w: 6, t: 'T', c: C.slate}], note: 'one word, whatever it points to'},
    {cue: 'set', label: 'set of [1..5]', cells: [0, 1, 1, 0, 1].map((b, i) => ({w: 1.4, t: String(b), c: TC.set, hi: b === 1, sub: String(i + 1)})), note: '{2, 3, 5}'},
  ];
  return (
    <>
      <H color={C.blue}>One memory strip</H>
      <In at="strip" x={160} y={250} w={1600}><T s={26} w={600} c={C.dim}>every layout drawn on the same strip of memory · one square = one byte</T></In>
      {rows.map((r, i) => {
        if (!S.on(r.cue)) return null;
        const y = 320 + i * 120;
        const p = S.sp(r.cue);
        return (
          <div key={r.cue} style={{opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -30}px)`}}>
            <T s={26} w={800} c={C.text} style={{position: 'absolute', left: 160, top: y + 14, width: 200}}>{r.label}</T>
            <Strip x={380} y={y} cells={r.cells} U={U} h={60} s={24} />
            {r.note ? <T s={22} w={600} c={C.dim} style={{position: 'absolute', left: 1300, top: y + 18}}>{r.note}</T> : null}
            {r.cue === 'ptr' ? <PArrow x1={380 + 2 * U} y1={y} x2={cellX(380, r.cells, 2, U) + 3 * U} y2={y} bend={-60} /> : null}
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0203 An index entry
export const S0203: React.FC = () => {
  const S = useS();
  const ap = S.ease('apart', 30);
  const typed = S.on('mariner') ? Math.min(7, Math.floor((S.f - S.at('mariner', 10)) / 5)) : 0;
  const word = 'Mariner';
  return (
    <>
      <H color={C.blue}>An index entry</H>
      {[['Backus, John', '11'], ['Babbage, Charles', '23'], ['Backus, John', '25']].map(([t, n], i) => (
        <In key={i} at="slips" d={i * 8} x={160 + i * 360} y={260} w={330}>
          <div style={{padding: '12px 18px', borderRadius: 10, background: '#eef1f8', boxShadow: '0 8px 20px rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'space-between', fontFamily: 'Georgia, serif', fontSize: 26, color: '#1a2140', opacity: i === 0 ? 1 - 0.7 * ap : 0.6}}>
            <span>{t}</span><span>{n}</span>
          </div>
        </In>
      ))}
      {S.on('apart') ? (
        <div style={{opacity: ap}}>
          <div style={{position: 'absolute', left: 160, top: 400, width: 1560, height: 360, borderRadius: 20, border: `3px solid ${C.slate}`}}>
            <T s={24} w={800} c={C.slate} style={{position: 'absolute', left: 16, top: 10, fontFamily: MONO}}>entryrep = record</T>
          </div>
          <div style={{position: 'absolute', left: 190, top: 460, width: 1220, height: 260, borderRadius: 16, border: `3px solid ${K}`}}>
            <T s={22} w={800} c={K} style={{position: 'absolute', left: 14, top: 8, fontFamily: MONO}}>term : termrep = record</T>
          </div>
          <T s={22} w={700} c={C.dim} style={{position: 'absolute', left: 220, top: 510, fontFamily: MONO}}>spell : array [0..99] of char</T>
          <Strip x={220} y={550} U={70} h={64} s={30} cells={[...Array.from({length: 11}, (_, i) => ({w: 1, t: i >= 1 && i <= typed ? word[i - 1] : '', c: TC.char, o: i === 0 ? 0.4 : 1, sub: String(i)})), {w: 2, t: '…', c: TC.char, sub: '99'}]} />
          <div style={{position: 'absolute', left: 1160, top: 550, width: 210, height: 64, borderRadius: 8, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text}}>length = {typed || (S.on('mariner') ? 0 : 12)}</div>
          <div style={{position: 'absolute', left: 1450, top: 550, width: 220, height: 64, borderRadius: 8, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text}}>page = 11</div>
          {!S.on('mariner') ? <T s={26} w={700} c={C.dim} style={{position: 'absolute', left: 220, top: 650}}>“Backus, John” is 12 characters</T> : null}
        </div>
      ) : null}
      {S.on('mariner', 40) ? <T s={30} w={800} c={TC.char} style={{position: 'absolute', left: 220, top: 790}}>“Mariner” in elements 1 to 7 · length 7</T> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0301 Enumerations
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const S0301: React.FC = () => {
  const S = useS();
  const RX = 300, RW = 170, RY = 330;
  const hop = S.on('ops', 50) ? Math.floor((S.f - S.at('ops', 50)) / 20) % 4 : -1;
  const sel = hop < 0 ? -1 : [2, 3, 2, 1][hop];
  const wr = S.lin('wrap', 30, 10);
  const tok = S.on('wrap', 10) && wr < 1 ? (wr < 1 ? {x: lerp(RX + 6 * RW + 80, RX + 80, wr), y: RY - 60 - 120 * Math.sin(Math.PI * wr)} : {x: RX + 80, y: RY - 60}) : null;
  return (
    <>
      <H color={C.violet}>Enumerations</H>
      <In at="rail" x={300} y={240} w={1400}><T s={28} w={700} mono><span style={{color: K}}>type</span> day = (Mon, Tue, Wed, Thu, Fri, Sat, Sun)</T></In>
      {DAYS.map((d, i) => S.on('rail', i * 4) ? (
        <div key={d} style={{position: 'absolute', left: RX + i * RW, top: RY, width: RW - 14, height: 80, borderRadius: 12, border: `3px solid ${i === sel ? C.gold : C.violet}`, background: rgba(C.violet, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.text, transform: `translateY(${(1 - S.sp('rail', i * 4)) * -40}px)`}}>
          {d}
          <div style={{position: 'absolute', top: 88, fontFamily: MONO, fontSize: 24, color: C.dim}}>{i}</div>
        </div>
      ) : null)}
      <In at="ops" x={300} y={470} w={1400}>
        <T s={30} w={700} mono style={{whiteSpace: 'pre'}}>ord(Sun) = <span style={{color: C.gold}}>6</span>   succ(Wed) = Thu   pred(Wed) = Tue</T>
        <T s={24} w={600} c={C.dim} style={{marginTop: 6}}>ord counts from 0</T>
      </In>
      {tok ? <div style={{position: 'absolute', left: tok.x - 50, top: tok.y - 20, padding: '4px 12px', borderRadius: 10, background: C.gold, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.bg}}>tomorrow</div> : null}
      <In at="wrap" x={300} y={560} w={1400}><T s={28} w={700} mono>tomorrow(x) = <span style={{color: K}}>if</span> x = Sun <span style={{color: K}}>then</span> Mon <span style={{color: K}}>else</span> succ(x)</T></In>
      <In at="bool" x={300} y={660} w={1400}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <T s={28} w={800} c={TC.bool} style={{width: 160}}>boolean</T>
          {['false', 'true'].map((b, i) => <div key={b} style={{padding: '8px 20px', borderRadius: 10, border: `3px solid ${TC.bool}`, background: rgba(TC.bool, 0.18), fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text}}>{b} <span style={{color: C.dim, fontSize: 22}}>{i}</span></div>)}
        </div>
      </In>
      <In at="bool" d={30} x={300} y={760} w={1500}>
        <div style={{display: 'flex', gap: 3, alignItems: 'center'}}>
          <T s={28} w={800} c={TC.char} style={{width: 160}}>char</T>
          {Array.from({length: 128}, (_, i) => <div key={i} style={{width: 8, height: 40, background: rgba(TC.char, i >= 32 && i < 127 ? 0.6 : 0.2)}} />)}
          <T s={24} w={600} c={C.dim} style={{marginLeft: 16}}>ASCII: 128</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Integers, reals and operators
const FLOORS = [['not'], ['*', '/', 'div', 'mod', 'and'], ['+', '−', 'or'], ['<', '<=', '=', '<>', '>=', '>', 'in']];
export const S0302: React.FC = () => {
  const S = useS();
  const fixed = S.on('paren', 60);
  const gate = S.on('gate');
  const gclose = S.ease('gate', 20, 50);
  return (
    <>
      <H color={C.blue}>Integers, reals and operators</H>
      <In at="tower" x={120} y={250} w={700}>
        {FLOORS.map((f, i) => (
          <div key={i} style={{display: 'flex', gap: 10, alignItems: 'center', height: 62, borderBottom: `3px solid ${C.line}`}}>
            <T s={20} w={700} c={C.dim} style={{width: 120}}>{['highest', '', '', 'lowest'][i]}</T>
            {f.map(o => <span key={o} style={{padding: '2px 10px', borderRadius: 8, border: `2px solid ${o === 'and' ? C.gold : C.slate}`, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: o === 'and' ? C.gold : C.text}}>{o}</span>)}
          </div>
        ))}
        <T s={26} w={700} mono style={{marginTop: 16, whiteSpace: 'pre'}}>5 div 3 = 1     5 mod 3 = 2</T>
      </In>
      {S.on('paren') ? (
        <div style={{position: 'absolute', left: 900, top: 280, width: 960}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text, whiteSpace: 'pre'}}>{fixed ? '(i >= 0) and (x <> A[i])' : 'i >= 0 and x <> A[i]'}</div>
          {!fixed ? (
            <svg width={960} height={80} style={{position: 'absolute', left: 0, top: 46}}>
              <path d="M150,10 Q240,70 340,10" fill="none" stroke={C.red} strokeWidth={4} />
              <text x={170} y={66} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={22}>and grabs 0 and x</text>
            </svg>
          ) : (
            <svg width={960} height={80} style={{position: 'absolute', left: 0, top: 46}}>
              <path d="M10,10 Q90,50 170,10" fill="none" stroke={C.green} strokeWidth={4} />
              <path d="M290,10 Q410,50 530,10" fill="none" stroke={C.green} strokeWidth={4} />
            </svg>
          )}
        </div>
      ) : null}
      {gate ? (
        <div style={{position: 'absolute', left: 900, top: 520, width: 960}}>
          <T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>C, short-circuit</T>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 12, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text}}>
            <span>i {'>='} 0</span>
            <span style={{color: C.amber}}>&&</span>
            <div style={{width: 14, height: 80, background: C.red, transformOrigin: 'bottom', transform: `rotate(${(1 - gclose) * -80}deg)`, borderRadius: 4}} />
            <span style={{opacity: 1 - 0.7 * gclose}}>x != A[i]</span>
          </div>
          <T s={26} w={700} c={C.dim} style={{marginTop: 14}}>i = −1 → the first test fails, so A[i] is <span style={{color: C.red}}>never evaluated</span></T>
          <Illus x={0} y={170} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 Subranges and layout
export const S0303: React.FC = () => {
  const S = useS();
  const cl = S.ease('clamp', 24);
  const rb = S.on('real') ? Math.sin(Math.PI * Math.min(1, S.lin('real', 24))) : 0;
  const L = 300, Wd = 1300;
  return (
    <>
      <H color={C.blue}>Subranges and layout</H>
      <In at="clamp" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: L, top: 360, width: Wd, height: 4, background: TC.int}} />
        {[-50, 0, 50, 99, 150].map(v => <T key={v} s={22} w={700} c={C.dim} style={{position: 'absolute', left: L + ((v + 100) / 300) * Wd - 16, top: 380}}>{v}</T>)}
        <div style={{position: 'absolute', left: lerp(L, L + (100 / 300) * Wd, cl), width: lerp(Wd, (99 / 300) * Wd, cl), top: 330, height: 60, border: `4px solid ${C.gold}`, borderRadius: 10}} />
        <T s={30} w={800} c={C.gold} style={{position: 'absolute', left: L + (130 / 300) * Wd, top: 280, opacity: cl}}>0..99</T>
        <T s={24} w={700} c={TC.int} style={{position: 'absolute', left: L - 140, top: 346}}>integer</T>
      </In>
      {S.on('real') ? (
        <>
          <div style={{position: 'absolute', left: L, top: 520, width: Wd, height: 4, background: TC.real}} />
          <T s={24} w={700} c={TC.real} style={{position: 'absolute', left: L - 110, top: 506}}>real</T>
          <div style={{position: 'absolute', left: L + 400, top: 490 - 60 * rb, width: 300, height: 60, border: `4px solid ${C.red}`, borderRadius: 10}} />
          <T s={28} w={800} c={C.red} style={{position: 'absolute', left: L + 760, top: 440}}>✗ no subranges of reals</T>
        </>
      ) : null}
      {[['char', 1, TC.char, 'a byte'], ['integer', 4, TC.int, 'a word'], ['real', 8, TC.real, 'two words']].map(([t, w, c, n], i) => S.on('width', i * 10) ? (
        <div key={String(t)} style={{position: 'absolute', left: L, top: 640 + i * 80, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin('width', 10, i * 10)}}>
          <T s={26} w={700} c={c as string} style={{width: 130}}>{t}</T>
          <div style={{width: (w as number) * 80, height: 50, borderRadius: 8, background: rgba(c as string, 0.35), border: `3px solid ${c}`}} />
          <T s={24} w={600} c={C.dim}>{n}</T>
        </div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Characters are integers in C
const KR: CLine[] = [
  {t: <>{'int c;'}</>},
  {t: <>{'c = getchar();'}</>},
  {t: <>{'while (c != EOF) {'}</>},
  {t: <>{'  putchar(c);'}</>},
  {t: <>{'  c = getchar();'}</>},
  {t: <>{'}'}</>},
];
const INP = [['h', 104], ['i', 105], ['EOF', -1]] as const;
export const S0304: React.FC = () => {
  const S = useS();
  const k = S.on('venn') ? Math.min(2, Math.floor((S.f - S.at('venn', 20)) / 40)) : -1;
  const bx = S.on('box') ? clamp01((S.f - S.at('box')) / 30) : 0;
  const pos = (i: number) => (i < 2 ? {x: 1260 + i * 120, y: 470} : {x: 1640, y: 560});
  return (
    <>
      <H color={C.amber}>Characters are integers in C</H>
      <In at="prog" x={0} y={0} w={1920} h={1080} from="fade">
        <Code x={140} y={270} w={600} lines={KR} lh={50} s={30} title="copy input to output" active={k >= 0 ? (k === 2 ? 2 : 3) : -1} color={C.amber} />
        <T s={22} w={600} c={C.dim} style={{position: 'absolute', left: 140, top: 640, fontStyle: 'italic'}}>adapted from Kernighan & Ritchie</T>
      </In>
      {S.on('venn') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <ellipse cx={1450} cy={520} rx={360} ry={190} fill={rgba(TC.int, 0.08)} stroke={TC.int} strokeWidth={4} />
          <ellipse cx={1340} cy={510} rx={190} ry={110} fill={rgba(TC.char, 0.1)} stroke={TC.char} strokeWidth={4} />
          <text x={1450} y={316} textAnchor="middle" fill={TC.int} fontFamily={FONT} fontWeight={800} fontSize={26}>integers</text>
          <text x={1340} y={420} textAnchor="middle" fill={TC.char} fontFamily={FONT} fontWeight={800} fontSize={24}>characters</text>
        </svg>
      ) : null}
      {INP.map(([c, n], i) => k >= i ? (
        <div key={c} style={{position: 'absolute', left: pos(i).x - 50, top: pos(i).y - 20, padding: '4px 10px', borderRadius: 10, border: `2.5px solid ${i < 2 ? TC.char : TC.int}`, background: rgba(i < 2 ? TC.char : TC.int, 0.25), fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text, whiteSpace: 'nowrap'}}>{i < 2 ? `'${c}' ${n}` : 'EOF'}</div>
      ) : null)}
      {S.on('box') ? (
        <div style={{position: 'absolute', left: 820, top: 760, display: 'flex', gap: 60, alignItems: 'center'}}>
          <div style={{position: 'relative', width: 140, height: 70, borderRadius: 10, border: `3px solid ${TC.char}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.dim}}>
            char c
            <div style={{position: 'absolute', left: 30, top: -60 + 40 * Math.sin(Math.PI * Math.min(1, bx * 2)) * (bx < 0.5 ? 1 : 0), padding: '2px 8px', borderRadius: 8, background: C.red, color: C.bg, fontWeight: 800, opacity: bx < 0.5 ? 1 : 0.4}}>EOF</div>
          </div>
          <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.red}}>✗</span>
          <div style={{width: 160, height: 70, borderRadius: 10, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text, gap: 10}}>int c {bx > 0.6 ? <span style={{padding: '2px 8px', borderRadius: 8, background: TC.int, color: C.bg, fontWeight: 800}}>EOF</span> : null}</div>
          <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.green}}>✓</span>
        </div>
      ) : null}
      <In at="pascal" x={140} y={880} w={1600}><T s={30} w={700} mono style={{whiteSpace: 'pre'}}>Pascal: ord('h') = 104     chr(104) = 'h'</T></In>
    </>
  );
};
void Token; void codeY; void kw; void Strip;
