// Chapter 3: Types in signatures (S0301–S0304). Argument boxes are introduced here.
import React from 'react';
import {linearGradientTint} from '@remotion/effects/linear-gradient-tint';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Session, ex, Exchange, Fx, Mono, Cap, wordAt, clamp01, lerp, paintML, Question, Illus, TYC, VALC, CONC, ERRC, KWC, Ex} from '../motifs';
import {FramedStructure, structPlates, structRows, frameLayout, Listing, SigCard, ArgBoxes, paintSpec} from '../modmotifs';

const replyTxt = (e: Ex) => e.lines.map(l => (l as any).text ?? `${(l as any).value} : ${(l as any).type}`).join(' / ');
const must = (e: Ex, txt: string) => { if (replyTxt(e) !== txt) throw new Error(`${e.phrase}: ${replyTxt(e)}`); };
const ok = (e: Ex) => e.lines.length > 0 && e.lines[0].k !== 'tyerr' && e.lines[0].k !== 'raise' && e.lines[0].k !== 'parse';
const CW = (s: number) => s * 0.6;

// ---------------------------------------------------------------- S0301 Type specifications
const s31 = new Session();
ex(s31, 'structure S = struct type t = int end;');
const R31 = structRows(s31, 'S');
const E31 = ex(s31, "structure S = struct type 'a t = 'a * int val x = (true,3) end\n  : sig type 'a t val x : bool * int end;");
must(E31, "structure S : sig type 'a t = 'a * int val x : bool * int end");
if (R31[0].type !== 'type t = int') throw new Error('S0301 row');
export const S0301: React.FC = () => {
  const S = useS();
  const plates = structPlates(R31, 0);
  const FX = 200, FB = 600, FW = 420;
  const G = frameLayout(plates, {x: FX, base: FB, w: FW});
  const CX = 790, CWd = 330;
  const fold = S.ease('fold', 30, 40);
  const cy = G.plates['type t'].y + 30;
  const argP = S.sp('arg'), fillP = S.ease('arg', 14, 40);
  return (
    <>
      <H>Type specifications</H>
      <FramedStructure name="S" plates={plates} at={0} lintel={0} x={FX} base={FB} w={FW} />
      {/* the specification: `type t`, its `= int` folding back behind the card's edge, still attached */}
      <In at="fold" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: CX + CWd - 2, top: cy - 30, width: 150, height: 60, perspective: 500, zIndex: 0}}>
          <div style={{width: '100%', height: '100%', transformOrigin: '0% 50%', transform: `rotateY(${-170 * fold}deg)`, borderRadius: '0 12px 12px 0', background: `linear-gradient(90deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(TYC, 0.6)}`, borderLeft: 'none',
            display: 'flex', alignItems: 'center', paddingLeft: 16, boxSizing: 'border-box', fontFamily: MONO, fontSize: 30, fontWeight: 700, whiteSpace: 'pre', opacity: 1 - fold, filter: `brightness(${1 - 0.5 * fold})`}}>
            <span style={{color: C.dim}}>= </span><span style={{color: TYC}}>int</span>
          </div>
        </div>
        <SigCard x={CX} y={G.box.y} w={CWd} h={G.box.h} lines={['type t']} ys={[cy]} s={30} />
        {fold > 0.9 ? <div style={{position: 'absolute', left: CX + CWd - 4, top: cy - 26, width: 8, height: 52, borderRadius: 3, background: rgba(TYC, 0.7)}} /> : null}
        <Cap x={CX} y={G.box.y + G.box.h + 12} w={CWd + 140} s={24} c={C.dim} o={S.lin('fold', 10, 70)}>the definition: out of sight, still attached</Cap>
      </In>
      {/* one argument box per parameter */}
      {argP > 0 ? (
        <div style={{position: 'absolute', left: 1330, top: 400, opacity: Math.min(1, argP * 1.5)}}>
          <div style={{marginBottom: 26}}><ArgBoxes n={1} name="t" s={64} fill={[null]} /></div>
          <div style={{opacity: fillP}}><ArgBoxes n={1} name="t" s={64} fill={["'a"]} /></div>
          <Cap x={230} y={128} w={200} s={30} c={C.amber} wt={800} o={fillP}>arity 1</Cap>
        </div>
      ) : null}
      <Exchange x={100} y={780} e={E31} at="listing" rate={3} s={30} />
    </>
  );
};

// ---------------------------------------------------------------- S0302 Matching through a type constructor
const s32 = new Session();
const SIG32 = ex(s32, "signature SIG = sig type 'a t val x : int t end;");
const E32 = ex(s32, "structure S : SIG = struct type 'a t = 'a * bool val x = (3,true) end;");
must(E32, "structure S : sig type 'a t = 'a * bool val x : int * bool end");
const X32 = s32.get('S.x').type; // int * bool
export const S0302: React.FC = () => {
  const S = useS();
  const fs = 32, lh = fs * 1.5;
  const LX = 100, RX = 1060, Y0 = 320;
  const ST = ['structure S : SIG = struct', '', '  val x = (3,true)', 'end'];
  const SG = ['signature SIG = sig', '', '  val x : int t', 'end'];
  const row1 = Y0 + lh, row2 = Y0 + 2 * lh;
  const tintAt = S.at('tint', 6);
  const flow = S.ease(tintAt, 46);
  const amt = S.lin(tintAt, 10);
  const read = S.ease('readout', 22, 20);
  const boxP = S.ease('readout', 14, 50);
  const bandX = LX - 20, bandW = 1500;
  return (
    <>
      <H>Matching through a type constructor</H>
      <Listing x={LX} y={Y0} lines={ST} at={0} typed s={fs} />
      <Listing x={RX} y={Y0} lines={SG.map((l, i) => (i === 2 ? '' : l))} at={0} typed s={fs} />
      {/* row 1: S's definition (violet) and the signature's t (grey), under one band the tint flows along */}
      <Fx x={bandX} y={row1 - 6} w={bandW} h={lh + 12} effects={amt > 0 ? [linearGradientTint({start: [0, 0.5], end: [0.02 + flow * 3, 0.5], startColor: CONC, endColor: '#8c93a8', amount: 0.9 * amt})] : []}>
        <div style={{position: 'absolute', left: LX - bandX, top: 6, fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', lineHeight: `${lh}px`}}>
          <span style={{color: KWC, fontWeight: 700}}>  type </span><span style={{color: CONC, fontWeight: 700}}>'a t = 'a * bool</span>
        </div>
        <div style={{position: 'absolute', left: RX - bandX, top: 6, fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', lineHeight: `${lh}px`}}>
          <span style={{color: KWC, fontWeight: 700}}>  type </span><span style={{color: '#8c93a8', fontWeight: 700}}>'a t</span>
        </div>
      </Fx>
      {/* row 2 of the signature: `int t` reads out as S's definition makes it */}
      <div style={{position: 'absolute', left: RX, top: row2, fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', lineHeight: `${lh}px`}}>
        <span style={{color: KWC, fontWeight: 700}}>  val </span><span style={{color: C.text}}>x</span><span style={{color: C.dim}}> : </span>
        <span style={{color: read > 0.5 ? CONC : TYC, fontWeight: 700}}>{read < 0.5 ? 'int t' : X32}</span>
      </div>
      {/* S.x's type, lined up beside the structure's row 2 */}
      <In at="readout" d={36} x={LX + CW(fs) * 19} y={row2} from="left"><div style={{fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', lineHeight: `${lh}px`}}><span style={{color: C.dim}}>: </span><span style={{color: TYC, fontWeight: 700}}>{X32}</span></div></In>
      {read > 0.6 ? <div style={{position: 'absolute', left: LX + CW(fs) * 21, top: row2 + lh - 4, width: RX + CW(fs) * 10 - (LX + CW(fs) * 21), height: 4, background: rgba(C.green, 0.8 * S.lin('readout', 10, 40)), borderRadius: 2}} /> : null}
      <In at="tint" d={30} x={RX} y={Y0 + 4 * lh + 30} w={700} from="up"><Cap x={0} y={0} w={760} s={28} c={C.text}>while matching, the signature's <span style={{fontFamily: MONO, color: CONC}}>t</span> is <span style={{fontFamily: MONO}}>S</span>'s <span style={{fontFamily: MONO, color: CONC}}>t</span></Cap></In>
      {boxP > 0 ? (
        <div style={{position: 'absolute', left: RX, top: Y0 + 4 * lh + 110, opacity: boxP, display: 'flex', alignItems: 'center', gap: 26, fontFamily: MONO, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>
          <ArgBoxes n={1} name="t" s={44} fill={['int']} c={CONC} />
          <span style={{color: C.dim}}>=</span><span style={{color: TYC}}>{X32}</span>
        </div>
      ) : null}
      <Exchange x={LX} y={880} e={E32} at={tintAt} d={0} replyOnly s={28} />
    </>
  );
};

// ---------------------------------------------------------------- S0303 Which signatures match? (pause beat 2)
const s33 = new Session();
const BASE33 = ex(s33, "structure S = struct type 'a t = 'a * int val x = (true, 3) end;");
const CANDS = [
  {k: 'a', sig: "sig type 'a t val x : bool * int end"},
  {k: 'b', sig: "sig type 'a t val x : bool t end"},
  {k: 'c', sig: "sig type 'a t val x : int t end"},
  {k: 'd', sig: 'sig type t val x : bool * int end'},
].map(c => ({...c, e: ex(s33, `structure ${c.k.toUpperCase()} : ${c.sig} = S;`)}));
const VERD = CANDS.map(c => ok(c.e));
if (VERD.join() !== 'true,true,false,false') throw new Error('S0303 verdicts ' + VERD.join());
const B_X = s33.specs('B').find(l => l.startsWith('val x'))!.slice('val x : '.length); // bool * int
const C_WANT = (CANDS[2].e.lines[0] as any).want as string, C_GOT = (CANDS[2].e.lines[0] as any).got as string; // int * int, bool * int
must(CANDS[3].e, 'Signature mismatch: type t takes 1 argument, the specification 0');
export const S0303: React.FC = () => {
  const S = useS();
  const aAt = S.at('a');
  const ans = S.f >= aAt - 6;
  const pos = [[100, 470], [1000, 470], [100, 730], [1000, 730]];
  const cw = 820, ch = 220, fs = 28;
  const typed = (txt: string, to: string, t0: number) => { const p = clamp01((S.f - t0) / 22); const n = Math.round(p * Math.max(txt.length, to.length)); return S.f < t0 ? txt : to.slice(0, n) + txt.slice(n); };
  return (
    <>
      <H>Which signatures match?</H>
      <Question x={100} y={230} w={1440}>
        <div style={{fontFamily: MONO, fontSize: 30, whiteSpace: 'pre'}}>{paintML(BASE33.phrase.slice(0, -1))}</div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, marginTop: 10}}>Which of these four signatures does it match?</div>
      </Question>
      {!ans ? <Ring x={1720} y={330} /> : null}
      {CANDS.map((c, i) => {
        const [x, y] = pos[i];
        const at = S.at(c.k);
        const v = S.f >= at + (c.k === 'b' || c.k === 'c' ? 26 : 6);
        const col = !v ? C.line : VERD[i] ? C.green : ERRC;
        let body: React.ReactNode = <div style={{fontFamily: MONO, fontSize: fs, whiteSpace: 'pre'}}>{paintML(c.sig)}</div>;
        if (c.k === 'b' || c.k === 'c') {
          const from = c.k === 'b' ? 'bool t' : 'int t', to = c.k === 'b' ? B_X : C_WANT;
          const head = c.sig.slice(0, c.sig.indexOf(from)), tail = c.sig.slice(c.sig.indexOf(from) + from.length);
          const shown = S.f >= at ? typed(from, to, at) : from;
          body = <div style={{fontFamily: MONO, fontSize: fs, whiteSpace: 'pre'}}>{paintML(head)}<span style={{color: S.f >= at ? VALC : TYC, fontWeight: 700}}>{shown}</span>{paintML(tail)}</div>;
        }
        return (
          <div key={c.k} style={{position: 'absolute', left: x, top: y, width: cw, height: ch, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${col}`, boxShadow: v ? `0 0 26px ${rgba(col, 0.35)}` : '0 14px 30px rgba(0,0,0,0.4)', padding: '18px 26px', boxSizing: 'border-box'}}>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.amber, marginBottom: 8}}>({c.k}){v ? <span style={{marginLeft: 16, color: col}}>{VERD[i] ? '✓ matches' : '✗ no match'}</span> : null}</div>
            {body}
            {/* (b), (c): x's type set under the rewritten one, column by column */}
            {(c.k === 'b' || c.k === 'c') && S.f >= at + 22 ? (
              <div style={{marginTop: 10, fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', opacity: S.lin(at + 22, 8)}}>
                <span style={{color: C.dim}}>{' '.repeat(c.sig.indexOf(c.k === 'b' ? 'bool t' : 'int t') - 8)}{'x is  '}</span>
                {c.k === 'b' ? <span style={{color: C.green, fontWeight: 700}}>{B_X}</span> : <><span style={{color: ERRC, fontWeight: 700, background: rgba(ERRC, 0.18), borderRadius: 4}}>{C_GOT.split(' * ')[0]}</span><span style={{color: TYC, fontWeight: 700}}>{' * ' + C_GOT.split(' * ')[1]}</span></>}
              </div>
            ) : null}
            {/* (d): the argument boxes, called back: S's t has one, (d)'s t has none */}
            {c.k === 'd' && S.f >= at + 6 ? (
              <div style={{marginTop: 12, display: 'flex', gap: 40, alignItems: 'center', opacity: S.lin(at + 6, 8)}}>
                <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>S:</span><ArgBoxes n={1} name="t" s={32} fill={["'a"]} />
                <span style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>(d):</span><ArgBoxes n={0} name="t" s={32} c={ERRC} />
              </div>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Datatypes in signatures, three ways
const SRC34 = ['structure S = struct', "  datatype 'a List = Nil | Cons of 'a * 'a List", '  fun Append(Nil, y) = y', '    | Append(Cons(h,t), y) = Cons(h, Append(t,y))', 'end'];
const WAYS = [
  ["sig type 'a List", "    val Append : 'a List * 'a List -> 'a List end"],
  ["sig type 'a List", "    val Nil : 'a List", "    val Cons : 'a * 'a List -> 'a List", "    val Append : 'a List * 'a List -> 'a List end"],
  ["sig datatype 'a List = Nil | Cons of 'a * 'a List", "    val Append : 'a List * 'a List -> 'a List end"],
];
const W34 = WAYS.map(w => {
  const s = new Session();
  ex(s, SRC34.join(' ').replace('structure S =', 'structure S0 =') + ';');
  const bind = ex(s, `structure S : ${w.join(' ')} = S0;`);
  const nil = ex(s, 'S.Nil;');
  const build = ex(s, 'S.Append(S.Cons(1, S.Nil), S.Nil);');
  const pat = ex(s, 'fun f(S.Nil) = 0 | f(_) = 1;');
  const app = ex(s, 'S.Append;');
  return {bind, nil, build: ok(build), pat: ok(pat), patE: pat, app: ok(app)};
});
if (W34.map(w => [ok(w.bind), w.build, w.pat, w.app].join('')).join('|') !== 'truefalsefalsetrue|truetruefalsetrue|truetruetruetrue') throw new Error('S0304 verdicts');
must(W34[0].nil, 'Unbound value identifier: S.Nil');
must(W34[1].patE, 'Not a constructor: S.Nil');
const Hammer: React.FC<{lit: number}> = ({lit}) => {
  const c = lit > 0.5 ? VALC : rgba(C.slate, 0.35);
  return (
    <svg width={80} height={80} viewBox="0 0 80 80">
      <rect x={14} y={14} width={42} height={20} rx={4} fill={c} transform="rotate(-30 35 24)" />
      <rect x={34} y={30} width={10} height={44} rx={4} fill={c} transform="rotate(-30 39 52)" />
    </svg>
  );
};
const Template: React.FC<{lit: number}> = ({lit}) => {
  const c = lit > 0.5 ? CONC : rgba(C.slate, 0.35);
  return (
    <svg width={90} height={80} viewBox="0 0 90 80">
      <circle cx={45} cy={22} r={16} fill="none" stroke={c} strokeWidth={4} strokeDasharray="6 5" />
      <line x1={36} y1={36} x2={22} y2={54} stroke={c} strokeWidth={3} /><line x1={54} y1={36} x2={68} y2={54} stroke={c} strokeWidth={3} />
      <rect x={6} y={54} width={30} height={20} rx={5} fill="none" stroke={c} strokeWidth={3.5} strokeDasharray="5 4" />
      <rect x={54} y={54} width={30} height={20} rx={5} fill="none" stroke={c} strokeWidth={3.5} strokeDasharray="5 4" />
    </svg>
  );
};
export const S0304: React.FC = () => {
  const S = useS();
  const cues = ['one', 'two', 'three'];
  const Y = [250, 480, 760], Hc = [200, 250, 200];
  return (
    <>
      <H>Datatypes in signatures, three ways</H>
      <Listing x={100} y={290} lines={SRC34} at="listing" rate={3} s={24} />
      {/* the two icons' meaning, once */}
      <In at="listing" d={20} x={1580} y={196} from="fade"><div style={{display: 'flex', gap: 34, fontFamily: FONT, fontSize: 20, fontWeight: 700, color: C.dim}}><span>build</span><span>take apart</span></div></In>
      {WAYS.map((w, i) => {
        const at = S.at(cues[i]);
        const p = S.sp('listing', 14 + i * 8);
        const live = S.f >= at + 6;
        const lit = (b: boolean) => (live && b ? 1 : 0);
        return (
          <div key={i} style={{opacity: Math.min(1, p * 1.5) * (S.f >= at || !live ? 1 : 1)}}>
            <div style={{position: 'absolute', left: 860, top: Y[i], width: 690, height: Hc[i], borderRadius: 18, border: `3px solid ${rgba(TYC, S.f >= at ? 0.95 : 0.45)}`, background: rgba(TYC, S.f >= at ? 0.09 : 0.03), padding: '16px 20px', boxSizing: 'border-box'}}>
              <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.amber, marginBottom: 4}}>{i + 1}</div>
              {w.map((ln, k) => <div key={k} style={{fontFamily: MONO, fontSize: 22, whiteSpace: 'pre', lineHeight: 1.45}}>{paintML(ln)}</div>)}
            </div>
            <div style={{position: 'absolute', left: 1580, top: Y[i] + Hc[i] / 2 - 40}}><Hammer lit={lit(W34[i].build)} /></div>
            <div style={{position: 'absolute', left: 1700, top: Y[i] + Hc[i] / 2 - 40}}><Template lit={lit(W34[i].pat)} /></div>
          </div>
        );
      })}
      <Exchange x={100} y={560} e={W34[0].nil} at="one" d={20} s={28} />
      <Exchange x={100} y={700} e={W34[1].patE} at="two" d={30} rate={3} s={28} />
      <In at="three" d={30} x={100} y={860} w={700} from="up"><Cap x={0} y={0} w={700} s={28} c={C.text}>none, half, all: three views of one structure</Cap></In>
    </>
  );
};
