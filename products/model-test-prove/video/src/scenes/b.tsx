// Chapter 2: The model (S0201, S0202, S0203).
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring} from '../kit';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';
import {Fx, Illus, Lab, L, Listing, Rail, Tabs, colX, listingLineY, lerp, clamp01} from '../motifs';
import {MODEL, ATTR} from '../code';
import {ERR_MAX} from '../values';

// ================================================================ S0201 Name it, place it, tag it
export const S0201: React.FC = () => {
  const S = useS();
  const rust = 'core::result::Result::map';
  // each '::' shrinks to '.' in place, left to right
  const segs = rust.split('::');
  const sepP = (k: number) => S.ease('names', 12, 10 + k * 10);
  const ns = 46;
  const line2 = segs.map((sg, k) => (
    <React.Fragment key={k}>
      <span style={{color: C.teal}}>{sg}</span>
      {k < segs.length - 1 ? <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', width: `${lerp(1.2, 0.6, sepP(k))}em`, color: sepP(k) > 0.5 ? C.teal : P.rust}}>{sepP(k) > 0.5 ? '.' : '::'}</span> : null}
    </React.Fragment>
  ));
  const headY = 490, hs = 20;
  const head = MODEL.split('\n').slice(0, 4).join('\n'); // docstring (2 lines), attribute, def line
  const press = S.ease('attr', 26, 14);
  const lower = S.ease('attr', 18);
  const attrY = listingLineY(headY, hs, 2);
  const urlA = colX(100, hs, 'Model of `Result::map` ('.length + 4), urlB = colX(100, hs, '/-- Model of `Result::map` (<https://doc.rust-lang.org/std/result/enum.Result.html#method.map>'.length + 1);
  return (
    <>
      <Tabs lit={0} />
      <H at={0}>Name it, place it, tag it</H>
      <In at="names" x={100} y={258}><div style={{fontFamily: monoStack(MONO), fontSize: ns, fontWeight: 700, color: P.rust, whiteSpace: 'pre'}}>{rust}</div></In>
      <In at="names" d={6} x={100} y={322}><div style={{fontFamily: monoStack(MONO), fontSize: ns, fontWeight: 700, whiteSpace: 'pre'}}>{line2}</div></In>
      <In at="file" x={100} y={400} from="left"><span style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.slate, border: `2px solid ${rgba(C.slate, 0.6)}`, borderRadius: 10, padding: '4px 14px'}}>Std/Core/CoreResult.lean</span></In>
      <In at="opt" x={560} y={400} from="left"><span style={{fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 600, color: C.dim}}>Option::map ⇒ </span><span style={{fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: C.teal}}>core.option.Option.map</span><span style={{fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 600, color: C.dim}}>  in CoreOption.lean</span></In>
      {S.on('attr') ? (
        <>
          {/* the model's header; the attribute line lowers onto it, then emboss presses the name pattern in */}
          <Listing x={100} y={headY} w={1500} code={head} s={hs} title="Std/Core/CoreResult.lean" lang={i => (i < 2 ? 'comment' : 'lean')}
            show={i => (i === 2 ? 0 : 1) * S.lin('attr', 10)} />
          <div style={{position: 'absolute', left: 100 + 7, top: attrY - (1 - lower) * 70, width: 1486, height: hs * 1.4 + 6}}>
            <Fx x={0} y={0} w={1486} h={hs * 1.4 + 6} effects={[emboss({amount: 0.75 * press, size: 3, lineWidth: 1.4, depth: 0.85, angle: 135})]}>
              <div style={{position: 'absolute', left: 0, top: 3, height: hs * 1.4, fontFamily: monoStack(MONO), fontSize: hs, lineHeight: `${hs * 1.4}px`, whiteSpace: 'pre', padding: `0 ${hs * 0.8}px`, background: rgba(C.gold, 0.12 * press), borderRadius: 6}}>{paintLean(ATTR)}</div>
            </Fx>
          </div>
        </>
      ) : null}
      {S.on('doc') ? <div style={{position: 'absolute', left: urlA, top: listingLineY(headY, hs, 0) + hs * 1.32, width: (urlB - urlA) * S.ease('doc', 16), height: 3, background: C.blue, borderRadius: 2}} /> : null}
      <In at="sib" x={100} y={700}>
        <div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>siblings</span>
          {['rust_type', 'rust_const', 'rust_trait', 'rust_trait_impl'].map((t, k) => (
            <span key={t} style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.slate, border: `2px solid ${rgba(C.slate, 0.5)}`, borderRadius: 10, padding: '3px 14px', opacity: S.lin('sib', 8, k * 5)}}>{t}</span>
          ))}
        </div>
      </In>
      <In at="pattern" x={100} y={790} w={1400}><T s={26} c={C.dim} w={500}>The name pattern is the one Aeneas prints in the templates it generates for unknown external items.</T></In>
      <Rail before={5} add={[{k: 'model', at: 'names', d: 30, py: 260}]} />
    </>
  );
};

// ---------------------------------------------------------------- the Ok/Err lanes (S0202, called back in S0203)
const Lanes: React.FC<{x: number; y: number; okToken: number; errToken: number; okFail?: number; errLabel?: React.ReactNode; okLabel?: React.ReactNode; openAt?: number; o?: number}> =
  ({x, y, okToken, errToken, okFail = 0, errLabel, okLabel, openAt = -1, o = 1}) => {
    const W = 600, BX = 270, BW = 120, BH = 80, OY = 0, EY = 170;
    // closure box lid: open while the Ok token passes through
    const lid = openAt >= 0 ? Math.sin(Math.PI * clamp01(openAt)) : 0;
    const tok = (p: number, ly: number, c: string, label: string) => {
      if (p <= 0 || p >= 1) return null;
      const tx = lerp(-20, W + 20, p);
      return <div style={{position: 'absolute', left: tx - 34, top: ly + 22, width: 68, height: 36, borderRadius: 18, background: rgba(c, 0.25), border: `3px solid ${c}`, fontFamily: monoStack(MONO), fontSize: 18, fontWeight: 800, color: c, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{label}</div>;
    };
    return (
      <div style={{position: 'absolute', left: x, top: y, width: W, height: 300, opacity: o}}>
        {[{ly: OY, l: '.Ok value', c: C.green}, {ly: EY, l: '.Err error', c: C.amber}].map(({ly, l, c}) => (
          <React.Fragment key={l}>
            <div style={{position: 'absolute', left: 0, top: ly + 38, width: W, height: 4, background: rgba(c, 0.55), borderRadius: 2}} />
            <div style={{position: 'absolute', left: -6, top: ly - 8, fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: c}}>{l}</div>
          </React.Fragment>
        ))}
        {/* closure boxes: the Ok lane's opens once; the Err lane's never does */}
        {[OY, EY].map((ly, k) => (
          <div key={k} style={{position: 'absolute', left: BX, top: ly, width: BW, height: BH}}>
            <div style={{position: 'absolute', left: 0, top: 10, width: BW, height: BH - 10, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.16)}} />
            <div style={{position: 'absolute', left: -4, top: 4, width: BW + 8, height: 10, borderRadius: 5, background: C.violet, transformOrigin: '0% 100%', transform: `rotate(${k === 0 ? -55 * lid : 0}deg)`}} />
            <div style={{position: 'absolute', left: 0, top: BH + 4, width: BW, textAlign: 'center', fontFamily: FONT, fontSize: 18, fontWeight: 700, color: C.violet}}>closure</div>
          </div>
        ))}
        {tok(okToken, OY, okToken > 0.5 ? (okFail > 0 ? C.red : C.green) : C.green, okToken > 0.5 ? (okFail > 0 ? 'fail' : 'mapped') : 'value')}
        {tok(errToken, EY, C.amber, 'error')}
        {okLabel ? <div style={{position: 'absolute', left: W + 24, top: OY + 22, whiteSpace: 'nowrap'}}>{okLabel}</div> : null}
        {errLabel ? <div style={{position: 'absolute', left: W + 24, top: EY + 22, whiteSpace: 'nowrap'}}>{errLabel}</div> : null}
      </div>
    );
  };

// ================================================================ S0202 Faithful where it matters, open to proofs
export const S0202: React.FC = () => {
  const S = useS();
  const body = MODEL.split('\n').slice(5).join('\n'); // match x with … (5 lines)
  const okRun = S.lin('ok', 46);
  const errRun = S.lin('err', 40);
  const ccTxt = (t: string, c: string) => <span style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 800, color: c}}>{t}</span>;
  return (
    <>
      <Tabs lit={0} />
      <H at={0}>Faithful where it matters</H>
      <In at="lanes" x={100} y={262}><Listing x={0} y={0} w={640} code={body} s={22} title="the model's body" hl={[{at: 'ok', a: 2, b: 4, c: C.green, until: 'err'}, {at: 'err', a: 5, b: 5, c: C.amber, until: 'unfold'}]} /></In>
      {S.on('lanes') ? (
        <In at="lanes" d={8} x={0} y={0} from="fade">
          <Lanes x={840} y={300} okToken={okRun} errToken={errRun} openAt={S.on('ok') ? (okRun - 0.36) / 0.28 : -1}
            okLabel={okRun >= 1 ? ccTxt('.Ok mapped', C.green) : null} errLabel={errRun >= 1 ? ccTxt('.Err error', C.amber) : null} />
        </In>
      ) : null}
      <In at="cant" x={840} y={590}><T s={26} c={C.dim} w={600}><span style={{color: C.text}}>map</span> itself can't panic; the closure can.</T></In>
      {/* open to proofs */}
      <In at="unfold" x={100} y={680}>
        <div style={{display: 'flex', gap: 20, alignItems: 'center'}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: C.bg, background: S.on('expose') ? P.attr : rgba(P.attr, 0.4), borderRadius: 10, padding: '4px 16px'}}>@[expose]</span>
          {['private', 'partial'].map((t, k) => (
            <span key={t} style={{position: 'relative', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.dim, border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 10, padding: '2px 16px', opacity: S.lin('expose', 8, 8 + k * 8)}}>
              {t}<span style={{position: 'absolute', left: 8, right: 8, top: '50%', height: 4, background: C.red, transformOrigin: 'left', transform: `scaleX(${S.ease('expose', 12, 22 + k * 8)})`}} />
            </span>
          ))}
          <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, opacity: S.lin('pfix', 10)}}>recursion: <span style={{fontFamily: monoStack(MONO), color: P.kw}}>partial_fixpoint</span></span>
        </div>
      </In>
      <In at="make" x={100} y={800}>
        <div style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.text, background: P.panel, border: `2px solid ${rgba(C.line, 0.9)}`, borderRadius: 12, padding: '8px 18px', display: 'inline-block'}}>
          <span style={{color: C.dim}}>$ </span>make extract-lean-std
        </div>
        <div style={{marginTop: 14, display: 'flex', gap: 16, alignItems: 'center'}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.slate}}>src/extract/ExtractBuiltinLean.ml</span>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.green, opacity: S.lin('ci', 10)}}>CI ✓</span>
        </div>
      </In>
      <Rail before={6} add={[{k: 'pfix', at: 'pfix', d: 6, py: 890, px: 1100}]} />
    </>
  );
};

// ================================================================ S0203 Pause: where does it fail?
export const S0203: React.FC = () => {
  const S = useS();
  const g = S.gaps[0];
  const ringEnd = g ? Math.round((g.at + 0.2 + g.d) * S.fps) + 10 : 0;
  const after = S.f > ringEnd;
  const okRun = S.lin('yes', 40, 4);
  const failBack = S.ease('yes', 22, 46);
  const errRun = S.lin('ex', 44, 4);
  must(ERR_MAX === 'Err(false)');
  return (
    <>
      <Tabs lit={0} />
      <In at="q" x={100} y={170} w={1380}>
        <div style={{borderRadius: 22, border: `3px solid ${rgba(C.amber, 0.8)}`, background: rgba(C.amber, 0.08), padding: '26px 34px'}}>
          <T s={30} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Where does it fail?</T>
          <T s={40} w={700} style={{marginTop: 12}}>If the closure overflows, does <span style={{fontFamily: monoStack(MONO), color: C.teal}}>map</span> fail? And on <span style={{fontFamily: monoStack(MONO), color: C.amber}}>Err</span>, is the closure called?</T>
        </div>
      </In>
      <Ring x={1460} y={600} />
      {after ? (
        <>
          <Lanes x={260} y={480} okToken={Math.min(okRun, 0.62)} errToken={errRun} okFail={okRun > 0.5 ? 1 : 0} openAt={S.on('yes') ? (okRun - 0.36) / 0.28 : -1}
            okLabel={failBack > 0 ? <span style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 800, color: C.red, opacity: failBack}}>map fails</span> : null}
            errLabel={errRun >= 1 ? <span style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 800, color: C.amber}}>{ERR_MAX}</span> : null} />
          {/* the fail rides back up through the bind arrow */}
          {failBack > 0 ? <div style={{position: 'absolute', left: lerp(260 + 270 + 130, 260 + 600 - 100, failBack), top: 480 + 22, fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 800, color: C.red}}>← fail</div> : null}
          <In at="ex" x={260} y={760}><div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, whiteSpace: 'pre'}}><span style={{color: C.text}}>scale(Err(false), U32::MAX)</span><span style={{color: C.dim}}>  ⇒  </span><span style={{color: C.amber}}>{ERR_MAX}</span></div>
            <T s={24} c={C.dim} w={500} style={{marginTop: 8}}>the closure never opens, though x * U32::MAX would overflow</T></In>
        </>
      ) : null}
      <Rail before={7} />
    </>
  );
};
function must(c: boolean) { if (!c) throw new Error('S0203 value'); }
