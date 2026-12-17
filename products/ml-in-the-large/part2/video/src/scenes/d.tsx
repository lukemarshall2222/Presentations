// Chapters 4–5: substructures (S0401), sharing (S0501 magnify, pause 5; S0502 the typed slots).
import React from 'react';
import {magnify} from '@remotion/effects/magnify';
import {C, FONT, MONO, H, rgba, useS, Ring} from '../kit';
import {SmlListing, Fx, Lab, Mono, Mark, ez, lerp, clamp01, paintSml} from '../motifs';
import {SYMTBLSIG, SYMTBLFCT2, LEXSIG, PARSE1, PARSE2} from '../code';
import {Question, ModBox} from './common';

// ================================================================ S0401 One signature for every table
export const S0401: React.FC = () => {
  const S = useS();
  const fD = S.at('dep'), fE = S.at('explicit'), fC = S.at('contains'), fB = S.at('bound'), fY = S.at('body'), fN = S.at('bind');
  const dia = S.on('explicit') ? ez(S, fE, 14) : 0;
  const pull = S.on('contains') ? ez(S, fC, 30) : 0;
  const TB = {x: 360, y: 380, w: 460, h: 420};
  const out = {Val: {x: 70, y: 450}, Sym: {x: 70, y: 640}};
  const inn = {Val: {x: TB.x + 30, y: TB.y + 80}, Sym: {x: TB.x + 30, y: TB.y + 230}};
  const sz = {w: lerp(190, 200, pull), h: lerp(96, 100, pull)};
  return (
    <>
      <H>One signature for every table</H>
      {S.on('dep') ? <Lab x={100} y={250} w={760} s={28} c={C.text} weight={600} o={ez(S, fD, 12) * (1 - dia)}><span style={{fontFamily: MONO}}>MyTbl</span>'s signature mentions <span style={{fontFamily: MONO}}>Identifier</span> and <span style={{fontFamily: MONO}}>Data</span>: it depends on the arguments. No one signature fits every table.</Lab> : null}
      {dia > 0 ? (
        <div style={{opacity: dia}}>
          <ModBox x={TB.x} y={TB.y} w={TB.w} h={TB.h} name="a symbol table" c={C.blue} s={26}>
            <Mono x={250} y={110} s={26} c={C.dim}>type table</Mono>
            <Mono x={250} y={160} s={26} c={C.dim}>lookup</Mono>
            <Mono x={250} y={210} s={26} c={C.dim}>update</Mono>
          </ModBox>
          {(['Val', 'Sym'] as const).map(n => {
            const x = lerp(out[n].x, inn[n].x, pull), y = lerp(out[n].y, inn[n].y, pull);
            return (
              <ModBox key={n} x={x} y={y} w={sz.w} h={sz.h} name={n} c={n === 'Sym' ? C.teal : C.gold} s={24}>
                <Mono x={20} y={30} s={24} c={C.text}>{n === 'Sym' ? 'sym' : 'value'}</Mono>
              </ModBox>
            );
          })}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - pull}}>
            {(['Val', 'Sym'] as const).map(n => <g key={n}><line x1={out[n].x + 196} y1={out[n].y + 48} x2={TB.x - 14} y2={out[n].y + 48} stroke={n === 'Sym' ? C.teal : C.gold} strokeWidth={4} /><polygon points={`${TB.x - 2},${out[n].y + 48} ${TB.x - 20},${out[n].y + 39} ${TB.x - 20},${out[n].y + 57}`} fill={n === 'Sym' ? C.teal : C.gold} /></g>)}
          </svg>
          {S.on('contains') ? <Lab x={TB.x} y={TB.y + TB.h + 24} w={TB.w} s={26} c={C.text} weight={600} o={ez(S, fC + 24, 12)}>substructures: a table contains its <span style={{fontFamily: MONO}}>Val</span> and <span style={{fontFamily: MONO}}>Sym</span></Lab> : null}
        </div>
      ) : null}
      {S.on('bound') ? <SmlListing x={900} y={250} w={940} s={22} code={SYMTBLSIG} o={ez(S, fB, 14)} hl={[{at: 'bound', a: 3, b: 4, c: C.teal}]} /> : null}
      {S.on('body') ? <SmlListing x={900} y={580} w={940} s={22} code={SYMTBLFCT2} o={ez(S, fY, 14)} hl={[{at: 'bind', a: 6, b: 7, c: C.green}]} /> : null}
      {S.on('bind') ? <Lab x={900} y={930} w={940} s={26} c={C.green} weight={600} o={ez(S, fN + 20, 12)}>bound to the formal parameters, so the result matches <span style={{fontFamily: MONO}}>SymTblSig</span></Lab> : null}
    </>
  );
};

// ================================================================ S0501 A lexer and a first parser
const TY = {x: 140, y: 600, s: 46};
const TL = ['next:  Lex.Sym.sym', 'wants: SymTbl.Sym.sym'];
export const S0501: React.FC = () => {
  const S = useS();
  const fL = S.at('lex'), fP = S.at('parse'), fQ = S.at('q'), fA = S.at('ans'), f1 = S.at('m1'), f2 = S.at('m2'), fY = S.at('any'), fR = S.at('rej');
  const away = S.on('q') ? ez(S, fQ, 10) : 0;
  const ans = S.on('ans') ? ez(S, fA, 12) : 0;
  // the lens: over the first type, then glides to the second
  const cw = TY.s * 0.6, lh = 120;
  // the lens slides along Lex.Sym.sym (from "m1"), then along SymTbl.Sym.sym (from "m2")
  const along = (f0: number, c0: number, n: number, row: number, dur: number) => ({x: TY.x + (c0 + 1 + (n - 2) * ez(S, f0, dur)) * cw, y: TY.y + lh * row + TY.s * 0.75});
  const d1 = Math.max(20, f2 - f1 - 6);
  const lc = S.on('m2') ? along(f2, 7, 14, 1, 40) : along(f1, 7, 11, 0, d1);
  const lens = S.on('m1') ? ez(S, f1, 10) * (1 - (S.on('any') ? ez(S, fY + 10, 14) : 0)) : 0;
  const FXB = {x: 80, y: 560, w: 1000, h: 280};
  const tint = (t: string, i: number) => {
    const k = t.indexOf(':') + 1;
    const ty = t.slice(k).trimStart(), pad = t.slice(k, t.length - ty.length);
    const pre = ty.slice(0, ty.lastIndexOf('.sym') + 1 - 4);
    return <>{paintSml(t.slice(0, k))}{pad}<span style={{color: i === 0 ? C.teal : C.amber, fontWeight: 700}}>{pre}</span>{paintSml(ty.slice(pre.length))}</>;
  };
  // the diagram: Lex with its own Sym; the parser's parameters, each with a Sym
  const dg = ez(S, fP, 16);
  return (
    <>
      <H>A lexer and a first parser</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away}}>
        <SmlListing x={100} y={250} w={820} s={22} code={LEXSIG} o={ez(S, fL, 14)} />
        {S.on('parse') ? <SmlListing x={100} y={470} w={820} s={22} code={PARSE1} o={ez(S, fP, 14)} hl={[{at: 'parse', a: 6, b: 7, c: C.gold}]} /> : null}
        <ModBox x={1000} y={260} w={440} h={170} name="a lexer: LexSig" c={C.violet} s={24} o={ez(S, fL + 10, 14)}>
          <ModBox x={30} y={50} w={180} h={86} name="Sym" c={C.teal} s={22}><Mono x={18} y={24} s={24} c={C.text}>sym</Mono></ModBox>
          <Mono x={240} y={78} s={24} c={C.dim}>getsym</Mono>
        </ModBox>
      </div>
      {/* the parser's parameters: shown with the code, and again (Syms tinted, not joined) with the answer */}
      {S.on('parse') ? (
        <div style={{opacity: dg * (1 - away) + ans}}>
          <ModBox x={1000} y={500} w={840} h={360} name="ParseFct's parameters" c={C.slate} s={24}>
            <ModBox x={40} y={60} w={360} h={250} name="SymTbl" c={C.blue} s={24}>
              <ModBox x={30} y={60} w={180} h={86} name="Sym" c={ans > 0 ? C.amber : C.teal} s={22}><Mono x={18} y={24} s={24} c={C.text}>sym</Mono></ModBox>
            </ModBox>
            <ModBox x={440} y={60} w={360} h={250} name="Lex" c={C.violet} s={24}>
              <ModBox x={30} y={60} w={180} h={86} name="Sym" c={C.teal} s={22}><Mono x={18} y={24} s={24} c={C.text}>sym</Mono></ModBox>
            </ModBox>
          </ModBox>
          {ans > 0 && S.on('any') ? <Lab x={1010} y={880} s={28} c={C.red} o={ez(S, fY, 12)}>nothing says the two <span style={{fontFamily: MONO}}>Sym</span>s are one</Lab> : null}
        </div>
      ) : null}
      {/* countdown: the question only */}
      {S.on('q') ? (
        <Question x={140} y={260} w={1100} o={ez(S, fQ + 4, 10) * (1 - ans)}>
          <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('let val next = Lex.getsym()')}</span><br />
          <span style={{fontFamily: MONO, fontSize: 30}}>{paintSml('in SymTbl.update(table, next, "declared")')}</span><br />
          Why is this not type correct?
        </Question>
      ) : null}
      <Ring x={1500} y={560} />
      {ans > 0 ? (
        <div style={{opacity: ans}}>
          <Lab x={140} y={520} s={28} c={C.dim} weight={600}>what next is, and what update's second argument must be</Lab>
          <Fx x={FXB.x} y={FXB.y} w={FXB.w} h={FXB.h} effects={lens > 0.01 ? [magnify({center: [(lc.x - FXB.x) / FXB.w, (lc.y - FXB.y) / FXB.h], magnification: 100 + 60 * lens, size: 54, feather: 10, shape: 'circle'})] : []}>
            {TL.map((t, i) => (
              <div key={i} style={{position: 'absolute', left: TY.x - FXB.x, top: TY.y - FXB.y + i * lh, fontFamily: MONO, fontSize: TY.s, fontWeight: 600, whiteSpace: 'pre', lineHeight: 1.5}}>{tint(t, i)}</div>
            ))}
          </Fx>
          {S.on('any') ? <Lab x={140} y={860} w={820} s={28} c={C.text} weight={600} o={ez(S, fY + 10, 12)}>A functor must work for every argument that fits its parameters, not just ones that happen to share more.</Lab> : null}
          {S.on('rej') ? <Lab x={140} y={960} s={32} c={C.red} o={ez(S, fR, 10)}>rejected: <span style={{fontFamily: MONO}}>Lex.Sym.sym</span> is not <span style={{fontFamily: MONO}}>SymTbl.Sym.sym</span></Lab> : null}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0502 Sharing specifications
const CALLY = 400;
const SL = [{x: 470, w: 200, ty: 'table'}, {x: 710, w: 430, ty: 'SymTbl.Sym.sym'}, {x: 1180, w: 460, ty: 'SymTbl.Val.value'}];
export const S0502: React.FC = () => {
  const S = useS();
  const fS = S.at('slots'), fH = S.at('share'), fT = S.at('str'), fW = S.at('where'), fA = S.at('acc'), fK = S.at('kinds'), fR = S.at('rev');
  const slots = S.on('slots') ? ez(S, fS, 14) : 0;
  const d2 = S.on('share') ? ez(S, fH + 26, 18) : 0;
  const d3 = S.on('where') ? ez(S, fW + 20, 18) : 0;
  const tok = (x: number, w: number, d: number, t: string, c: string) => (
    <div style={{position: 'absolute', left: x + 14, top: lerp(CALLY - 130, CALLY + 12, d), width: w - 28, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap', padding: '6px 0', borderRadius: 10, color: d > 0.98 ? C.green : c, background: rgba(d > 0.98 ? C.green : c, 0.14), border: `2.5px solid ${d > 0.98 ? C.green : c}`, opacity: slots}}>{t}</div>
  );
  return (
    <>
      <H>Sharing specifications</H>
      {slots > 0 ? (
        <div style={{opacity: slots}}>
          <Mono x={100} y={CALLY + 14} s={36} c={C.text}>{paintSml('SymTbl.update(')}</Mono>
          {SL.map((s, i) => (
            <div key={i}>
              <div style={{position: 'absolute', left: s.x, top: CALLY, width: s.w, height: 74, boxSizing: 'border-box', border: `3px dashed ${rgba(i === 0 ? C.slate : C.gold, 0.7)}`, borderRadius: 12}} />
              <Mono x={s.x + 10} y={CALLY + 84} s={22} c={C.dim}>{s.ty}</Mono>
              {i < 2 ? <Mono x={s.x + s.w + 10} y={CALLY + 14} s={36} c={C.slate}>,</Mono> : <Mono x={s.x + s.w + 8} y={CALLY + 14} s={36} c={C.slate}>)</Mono>}
            </div>
          ))}
          <Mono x={SL[0].x + 40} y={CALLY + 16} s={30} c={C.text}>table</Mono>
          {/* the blocked tokens and their barriers */}
          {[{i: 1, d: d2}, {i: 2, d: d3}].map(({i, d}) => <div key={i} style={{position: 'absolute', left: SL[i].x + 10, top: CALLY - 40, width: SL[i].w - 20, height: 6, borderRadius: 3, background: C.red, opacity: 1 - clamp01(d * 4)}} />)}
          {tok(SL[1].x, SL[1].w, d2, 'next : Lex.Sym.sym', C.teal)}
          {tok(SL[2].x, SL[2].w, d3, '"declared" : string', C.amber)}
          {S.on('acc') ? <Mark x={1700} y={CALLY + 12} ok s={52} o={ez(S, fA, 8)} /> : null}
        </div>
      ) : null}
      <SmlListing x={100} y={570} w={800} s={21} code={PARSE2} hl={[{at: 'share', a: 5, b: 5, c: C.teal, until: 'str'}, {at: 'where', a: 2, b: 3, c: C.amber, until: 'kinds'}]} o={ez(S, 0, 14)} />
      {S.on('acc') ? <Lab x={980} y={600} w={860} s={28} c={C.text} weight={600} o={ez(S, fA, 12)}>With both, accepted. Without <span style={{fontFamily: MONO}}>= string</span>, <span style={{fontFamily: MONO, color: C.green}}>"declared"</span> is rejected.</Lab> : null}
      {S.on('kinds') ? <Lab x={980} y={720} w={860} s={28} c={C.text} weight={600} o={ez(S, fK, 12)}>Sharing: for structures and types; not for values or exceptions.</Lab> : null}
      {S.on('rev') ? <Lab x={980} y={830} w={860} s={25} c={C.dim} weight={600} o={ez(S, fR, 12)}>Standard ML '97 forbids sharing with a type already defined, such as <span style={{fontFamily: MONO}}>string</span>: <span style={{fontFamily: MONO, color: C.violet}}>where type</span> takes its place.</Lab> : null}
    </>
  );
};
