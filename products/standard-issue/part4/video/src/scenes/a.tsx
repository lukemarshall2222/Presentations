// Chapter 0: Cold open (S0001–S0003).
import React from 'react';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {Session, ex, Exchange, TypeChip, Illus, Mono, Cap, wordAt, clamp01, lerp, paintML, TYC, VALC, CONC, KWC} from '../motifs';

// ---------------------------------------------------------------- S0001 Programs too big to hold
// One top-level environment scrolling past (illustration), then three chunks and one straddling row.
const NOISE = [
  'val pos = ref 0 : int ref', 'type token', 'val keywords = [...] : string list', 'val trace = false : bool', 'type tree',
  'val emit = fn : string -> unit', 'val depth = 0 : int', 'type symbol', 'val error = fn : string -> unit', 'val buffer = "" : string',
  'val lineNo = 1 : int', 'val reset = fn : unit -> unit', 'type env', 'val lookup = fn : string -> int', 'val width = 72 : int',
  'val optimise = true : bool', 'val code = [] : int list', 'val parse = fn : token list -> tree', 'val x = 3 : int', 'val intern = fn : string -> symbol',
  'val table = [] : symbol list',
];
const BLOCKS: {label: string; rows: string[]}[] = [
  {label: 'lexer', rows: ['type token', 'val next = fn : unit -> token', 'val line = 1 : int']},
  {label: 'parser', rows: ['type tree', 'val parse = fn : token list -> tree', 'val depth = 0 : int']},
  {label: 'symbols', rows: ['val intern = fn : string -> symbol', 'val table = [] : symbol list', 'val size = 0 : int']},
];
const ROWS = [...NOISE, ...BLOCKS.flatMap(b => b.rows)];
const paintBinding = (t: string): React.ReactNode => {
  // `val name = value : type` and `type name`, in the tower's colours
  const m = /^val (\S+) = (.*) : (.*)$/.exec(t);
  if (m) return <><span style={{color: KWC, fontWeight: 700}}>val </span><span style={{color: C.text, fontWeight: 700}}>{m[1]}</span><span style={{color: C.dim}}> = </span><span style={{color: VALC, fontWeight: 700}}>{m[2]}</span><span style={{color: C.dim}}> : </span><span style={{color: TYC, fontWeight: 700}}>{m[3]}</span></>;
  return <><span style={{color: KWC, fontWeight: 700}}>type </span><span style={{color: TYC, fontWeight: 700}}>{t.slice(5)}</span></>;
};
export const S0001: React.FC = () => {
  const S = useS();
  const WX = 1000, WY = 230, WW = 820, WH = 770, ROW = 46;
  const settle = S.at('chunks');
  const sp = interpolate(S.f, [0, settle], [0, 1], {...CL, easing: (t: number) => 1 - Math.pow(1 - t, 2.4)});
  const off = (21 * ROW - 30) * sp;
  const gp = S.ease('chunks', 22), ip = S.ease('insulation', 22), sh = S.ease('sharing', 20);
  const lab = 44 * gp, gap = 70 * gp + 50 * ip;
  const yOf = (i: number) => WY + i * ROW - off + (i >= 21 ? lab : 0) + (i >= 24 ? gap : 0) + (i >= 27 ? gap : 0);
  const bTop = (b: number) => yOf(21 + 3 * b) - 8, bBot = (b: number) => yOf(21 + 3 * b + 2) + ROW - 2;
  const envAt = wordAt('S0001', 'after');
  return (
    <>
      <H>Programs too big to hold</H>
      <In at={envAt} x={110} y={330} from="up">
        <Cap x={0} y={0} s={28} c={C.dim} w={760}>the environment: where names get their meanings</Cap>
        <div style={{position: 'absolute', left: 0, top: 56, fontFamily: MONO, fontSize: 40, whiteSpace: 'pre'}}>{paintBinding('val x = 3 : int')}</div>
      </In>
      <In at="insulation" x={110} y={600} from="left"><div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text}}>insulation</div></In>
      <In at="sharing" x={110} y={690} from="left"><div style={{fontFamily: FONT, fontSize: 64, fontWeight: 800, color: VALC}}>sharing</div></In>
      <In at="insulation" d={8} x={112} y={790} from="up"><Cap x={0} y={0} s={28} c={C.dim} w={760}>two needs that pull against each other</Cap></In>
      {/* the scrolling environment, clipped to its window */}
      <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, overflow: 'hidden', borderRadius: 14}}>
        {ROWS.map((t, i) => {
          const y = yOf(i) - WY;
          if (y < -ROW || y > WH) return null;
          const inBlock = i >= 21;
          return (
            <div key={i} style={{position: 'absolute', left: 24, top: y, height: ROW - 6, lineHeight: `${ROW - 6}px`, fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', opacity: inBlock ? 1 : 1 - gp}}>{paintBinding(t)}</div>
          );
        })}
        {/* block outlines and labels, once the gaps open */}
        {gp > 0 ? BLOCKS.map((b, k) => (
          <React.Fragment key={b.label}>
            <div style={{position: 'absolute', left: 8, top: bTop(k) - WY, width: WW - 16, height: bBot(k) - bTop(k), borderRadius: 12, border: `2.5px solid ${rgba(C.slate, 0.6 * gp)}`, background: rgba(C.slate, 0.05 * gp)}} />
            <div style={{position: 'absolute', left: 14, top: bTop(k) - WY - 38, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim, opacity: gp}}>{b.label}</div>
          </React.Fragment>
        )) : null}
        {/* the one binding the parser and the symbol table must agree on, straddling the gap */}
        {sh > 0 ? (() => {
          const y0 = bBot(1) - 12 - WY, y1 = bTop(2) + 12 - WY;
          return (
            <div style={{position: 'absolute', left: 440, top: y0, width: 320, height: y1 - y0, borderRadius: 12, border: `3px solid ${VALC}`, background: rgba(VALC, 0.18), boxShadow: `0 0 ${26 * sh}px ${rgba(VALC, 0.5)}`, opacity: Math.min(1, sh * 1.5), transform: `scaleY(${0.4 + 0.6 * sh})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, whiteSpace: 'pre'}}>
              <span style={{color: VALC}}>type symbol</span>
            </div>
          );
        })() : null}
      </div>
      <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 14, border: `2px solid ${rgba(C.line, 0.8)}`, pointerEvents: 'none'}} />
      <Illus x={WX + WW - 168} y={WY - 46} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 Structures and their types
// A proportion: as 3 is to int, so a structure is to its signature. Colons share one column.
export const S0002: React.FC = () => {
  const S = useS();
  const CX = 960, fs = 56;
  const p1 = S.sp('ratio'), p2 = S.sp('sig'), p0 = S.sp('algebra');
  const cut = S.ease('cut', 24);
  const sigW = 380, structW0 = 640;
  const structW = lerp(structW0, sigW, cut);
  const Colon: React.FC<{y: number; o: number; serif?: boolean}> = ({y, o, serif}) => <div style={{position: 'absolute', left: CX - 14, top: y, width: 28, textAlign: 'center', fontFamily: serif ? 'STIXGeneral, Georgia, serif' : MONO, fontSize: fs, fontWeight: 700, color: C.dim, opacity: o}}>:</div>;
  const labels = ['structures', 'signatures and matching', 'types in signatures', 'dependence'];
  return (
    <>
      <H>Structures and their types</H>
      {/* algebra, above, in serif */}
      {p0 > 0 ? (
        <div style={{opacity: Math.min(1, p0 * 1.5)}}>
          <div style={{position: 'absolute', right: 1920 - CX + 34, top: 300, fontFamily: 'STIXGeneral, Georgia, serif', fontSize: 50, color: C.text, whiteSpace: 'pre'}}>(ℤ, +, 0)</div>
          <Colon y={296} o={1} serif />
          <div style={{position: 'absolute', left: CX + 34, top: 300, fontFamily: 'STIXGeneral, Georgia, serif', fontSize: 50, color: C.text, whiteSpace: 'pre'}}>(+ : binary, 0 : constant)</div>
          <div style={{position: 'absolute', left: CX + 34, top: 236}}><Illus x={0} y={0} /></div>
        </div>
      ) : null}
      {/* 3 : int */}
      {p1 > 0 ? (
        <div style={{opacity: Math.min(1, p1 * 1.5), transform: `translateY(${(1 - p1) * 20}px)`}}>
          <div style={{position: 'absolute', right: 1920 - CX + 34, top: 420, fontFamily: MONO, fontSize: fs, fontWeight: 700, color: VALC}}>3</div>
          <Colon y={420} o={1} />
          <div style={{position: 'absolute', left: CX + 34, top: 420, fontFamily: MONO, fontSize: fs, fontWeight: 700, color: TYC}}>int</div>
        </div>
      ) : null}
      {/* struct … end : sig … end, dropping in beneath with its colon under the first */}
      {p2 > 0 ? (
        <div style={{opacity: Math.min(1, p2 * 1.5), transform: `translateY(${(1 - p2) * -60}px)`}}>
          {/* the part matching cuts off: fades as the structure shortens to its signature's width */}
          {cut > 0 ? <div style={{position: 'absolute', left: CX - 34 - structW0, top: 520, width: structW0 - structW, height: 96, borderRadius: '16px 0 0 16px', border: `3px dashed ${rgba(C.slate, 0.6)}`, borderRight: 'none', opacity: 1 - cut}} /> : null}
          <div style={{position: 'absolute', left: CX - 34 - structW, top: 520, width: structW, height: 96, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', fontFamily: MONO, fontSize: fs * 0.74, fontWeight: 700, whiteSpace: 'pre'}}>
            <span style={{color: KWC}}>struct</span><span style={{color: C.dim}}>{cut < 0.5 ? ' … … … ' : ' … '}</span><span style={{color: KWC}}>end</span>
          </div>
          <Colon y={530} o={1} />
          <div style={{position: 'absolute', left: CX + 34, top: 520, width: sigW, height: 96, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${rgba(TYC, 0.85)}`, background: rgba(TYC, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: fs * 0.82, fontWeight: 700, whiteSpace: 'pre'}}>
            <span style={{color: KWC}}>sig</span><span style={{color: C.dim}}> … </span><span style={{color: KWC}}>end</span>
          </div>
        </div>
      ) : null}
      <In at="cut" d={20} x={CX - 34 - structW0} y={640} w={structW0} from="up"><Cap x={0} y={0} s={28} c={C.text} w={structW0} style={{textAlign: 'right'}}>ascribing a signature <span style={{color: VALC}}>cuts it down</span> to a view</Cap></In>
      {labels.map((t, i) => {
        const at = S.at('plan', 10 + i * 12);
        if (S.f < at) return null;
        const p = S.sp(at);
        return (
          <div key={t} style={{position: 'absolute', left: 170 + i * 405, top: 820, width: 370, height: 84, borderRadius: 16, border: `2px solid ${rgba(C.line, 1)}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
            fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 26}px)`}}>
            <span style={{fontFamily: MONO, color: C.dim, marginRight: 12}}>{i + 1}</span>{t}
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0003 Enough ML for this
// Five index tabs; each flips over to show its type, computed by the engine.
const s03 = new Session();
const T1 = ex(s03, 'val x = 3;');
const T2 = ex(s03, 'fun f(x) = if x=0 then 1 else x*f(x-1);');
const T3 = ex(s03, 'nil;');
const T4 = ex(s03, "datatype 'a List = Nil | Cons of 'a * 'a List;");
const T5 = ex(s03, 'exception Barf;');
const conLines = T4.lines.filter(l => l.k === 'type' && l.text.startsWith('con ')).map(l => (l as any).text.slice(4) as string);
const TABS: {cue: string; front: string; back: string; extra?: string[]}[] = [
  {cue: 't1', front: T1.phrase.slice(0, -1), back: s03.get('x').type},
  {cue: 't2', front: T2.phrase.slice(0, -1), back: s03.get('f').type},
  {cue: 't3', front: T3.phrase.slice(0, -1), back: (T3.lines[0] as any).type},
  {cue: 't4', front: T4.phrase.slice(0, -1), back: conLines[0].split(' : ')[1], extra: conLines},
  {cue: 't5', front: T5.phrase.slice(0, -1), back: s03.get('Barf').type},
];
if (TABS[0].back !== 'int' || TABS[1].back !== 'int -> int' || TABS[2].back !== "'a list" || TABS[3].back !== "'a List" || TABS[4].back !== 'exn') throw new Error('S0003: engine types changed: ' + JSON.stringify(TABS.map(t => t.back)));
export const S0003: React.FC = () => {
  const S = useS();
  const W = 940, Hh = 160;
  const settle = S.ease('settle', 26);
  return (
    <>
      <H>Enough M L for this</H>
      {TABS.map((t, i) => {
        const appear = S.sp('tabs', i * 5);
        const flip = S.ease(t.cue, 16, 4);
        const x0 = 150 + i * 150, y0 = 250 + i * 140;
        const x = lerp(x0, 100, settle), y = lerp(y0, 300 + i * 92, settle);
        const sc = 1 - 0.45 * settle;
        const ang = flip * 180;
        const back = ang > 90;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: W, height: Hh, opacity: Math.min(1, appear * 1.5) * (1 - 0.85 * settle), transform: `scale(${sc})`, transformOrigin: '0 0', perspective: 1400, zIndex: i}}>
            <div style={{position: 'absolute', inset: 0, transform: `rotateX(${back ? ang - 180 : ang}deg)`, transformOrigin: '50% 50%'}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: back ? `linear-gradient(180deg, ${rgba(TYC, 0.22)}, ${C.panel})` : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2.5px solid ${back ? rgba(TYC, 0.85) : rgba(C.line, 1)}`, borderTop: `7px solid ${back ? TYC : C.slate}`, boxShadow: '0 14px 34px rgba(0,0,0,0.5)'}} />
              {!back ? (
                <div style={{position: 'absolute', left: 26, top: 24, fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', color: C.text}}>{paintML(t.front)}</div>
              ) : (
                <div style={{position: 'absolute', left: 26, top: 16}}>
                  <TypeChip t={t.back} s={40} />
                  <div style={{position: 'absolute', left: 300, top: 8, width: 580, fontFamily: MONO, fontSize: 22, color: C.dim, whiteSpace: 'pre', overflow: 'hidden'}}>{t.front}</div>
                  {t.extra ? <div style={{marginTop: 8, fontFamily: MONO, fontSize: 24, color: C.dim, whiteSpace: 'pre'}}>{t.extra.map((c, k) => <div key={k}><span style={{color: CONC, fontWeight: 700}}>{c.split(' : ')[0]}</span> : <span style={{color: TYC}}>{c.split(' : ')[1]}</span></div>)}</div> : null}
                </div>
              )}
            </div>
          </div>
        );
      })}
      <In at="settle" d={10} x={720} y={520} w={1000} from="up">
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, lineHeight: 1.25}}>Every reply in this video<br />comes from <span style={{color: VALC}}>running the code</span>.</div>
      </In>
    </>
  );
};
