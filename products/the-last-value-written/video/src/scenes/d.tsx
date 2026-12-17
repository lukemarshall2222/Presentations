// Ids and the close: slides 9-1, 9-2, 10-1, 10-2, 10-3, 11-1, 11-2, 12-1.
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {lightLeak} from '@remotion/effects/light-leak';
import {skew} from '@remotion/effects/skew';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Src0, geo, ly, Mark, Head, Cap, mix, clamp01, bell} from '../base';
import {Ledger, LROWS, Tile, FaceCard, Print, Pair, REBORROW_ID, REBORROW_FIELD, INDEX_MUT_SLICE, STORE_CHANGES, NOT_FINAL, UNSOUND} from '../motifs';

/** A three-row check list: value, final, id. */
const Checks: React.FC<{x: number; y: number; at: string; ok: [boolean, boolean, boolean]; d?: number}> = ({x, y, at, ok, d = 0}) => (
  <>
    {['value', 'final', 'id'].map((n, i) => (
      <React.Fragment key={n}>
        <In at={at} d={d + i * 14} x={x} y={y + i * 70} from="fade"><T s={32} w={700} style={{fontFamily: MONO}}>{n}</T></In>
        <Mark x={x + 130} y={y + i * 70 - 6} kind={ok[i] ? 'ok' : 'bad'} at={at} d={d + i * 14 + 6} s={48} />
      </React.Fragment>
    ))}
  </>
);

// ---------------------------------------------------------------- 9-1 · fingerprints (rings)
export const S0401: React.FC = () => {
  const S = useS();
  const pr = S.ease('prints', 14);
  const pr2 = S.ease('prints', 14, 12);
  return (
    <>
      <Head at="two">Every borrow gets an id</Head>
      <In at="two" x={0} y={0} from="fade"><Pair x={180} y={420} name="b1" cur="3" fin="3" flip={1} print={pr > 0 ? 2 : null} press={pr} /></In>
      <In at="two" d={10} x={0} y={0} from="fade"><Pair x={760} y={420} name="b2" cur="3" fin="3" flip={1} print={pr2 > 0 ? 7 : null} press={pr2} /></In>
      {S.on('neq') ? (
        <div style={{position: 'absolute', left: 560, top: 470, width: 160, textAlign: 'center', opacity: S.lin('neq', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 58, fontWeight: 800, color: C.red}}>==</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red}}>false</div>
        </div>
      ) : null}
      {S.on('neq', 16) ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('neq', 10, 16)}}>
          <path d="M640,600 C 640,700 480,720 474,560" fill="none" stroke={C.red} strokeWidth={4} />
          <path d="M640,600 C 640,700 1050,720 1056,560" fill="none" stroke={C.red} strokeWidth={4} />
        </svg>
      ) : null}
      <In at="neq" d={30} x={180} y={760} w={1200} from="up"><T s={30} w={600} c={C.dim}>same current, same final, different prints: different borrows</T></In>
      <Ledger stage={8} at="ledger" />
    </>
  );
};

// ---------------------------------------------------------------- 9-2 · identity, first try
export const S0402: React.FC = () => {
  const S = useS();
  const nr = S.ease('fn', 16, 50);
  return (
    <>
      <Src x={100} y={150} w={880} s={28} title="reborrow_id" lines={REBORROW_ID} at="fn" />
      <Src0 x={100} y={400} t="tests/should_succeed/bug/final_borrows.rs" at="fn" />
      <In at="fn" d={20} x={0} y={0} from="fade"><Pair x={200} y={540} name="r" cur="5" fin="" flip={0} print={3} /></In>
      {nr > 0 ? <div style={{opacity: nr}}><Pair x={760} y={540} name="result" cur="5" fin="" flip={0} print={11} press={nr} /></div> : null}
      <In at="fn" d={60} x={560} y={790} w={360} from="fade"><T s={24} w={600} c={C.dim} center>returning <span style={{fontFamily: MONO}}>r</span> reborrows it</T></In>
      <In at="check" x={1280} y={420} from="fade"><T s={34} w={800} style={{fontFamily: MONO}}>result == r ?</T></In>
      <Checks x={1300} y={520} at="check" ok={[true, true, false]} d={6} />
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · handing over the print (xyTranslate)
export const S0403: React.FC = () => {
  const S = useS();
  const mv = S.ease('hand', 30, 30);
  const fadeX = S.lin('hand', 20, 60);
  const XA = 160, XB = 860, Y = 330;
  const dx = XB - XA;
  return (
    <>
      <Head at="hand">Final reborrows</Head>
      <Src x={1000} y={120} w={420} s={30} title="for example" lines={[{t: 'let y = &mut *x;'}]} at="hand" />
      <In at="hand" x={0} y={0} from="fade"><Pair x={XA} y={Y} name="x" cur="5" fin="" print={null} o={1 - 0.75 * fadeX} /></In>
      <In at="hand" d={10} x={0} y={0} from="fade"><Pair x={XB} y={Y} name="y" cur="5" fin="" print={null} /></In>
      {/* the print rides from x's pair to y's */}
      <Fx x={XA + 240} y={Y + 10} w={dx + 120} h={140} effects={mv > 0 ? [xyTranslate({x: dx * mv, y: 0})] : []}>
        <Print x={22} y={24} seed={5} />
      </Fx>
      <In at="hand" d={50} x={XA} y={Y + 190} w={1000} from="fade"><T s={26} w={600} c={C.dim}><span style={{fontFamily: MONO}}>x</span> is never used again, so <span style={{fontFamily: MONO}}>y</span> takes over its id</T></In>
      {/* field and index reborrows: derived prints */}
      <In at="field" x={0} y={0} from="fade"><Pair x={XA} y={700} name="&mut x.0" cur="·" fin="" print={5} tag="·0" s={0.8} /></In>
      <In at="index" x={0} y={0} from="fade"><Pair x={XA + 470} y={700} name="&mut v[12]" cur="·" fin="" print={5} tag="·12" s={0.8} /></In>
      <In at="fixed" x={1100} y={640} w={560} from="fade"><T s={28} w={800} style={{fontFamily: MONO, whiteSpace: 'nowrap'}}>reborrow_id: result == r</T></In>
      <Checks x={1140} y={720} at="fixed" ok={[true, true, true]} d={6} />
    </>
  );
};

// ---------------------------------------------------------------- 10-2 · final or not
export const S0404: React.FC = () => {
  const S = useS();
  const s = 19;
  return (
    <>
      <In at="ok" x={100} y={115} from="left"><T s={36} w={800} c={C.green}>final</T></In>
      <Src x={100} y={170} w={780} s={s} title="reborrow_id" lines={REBORROW_ID} at="ok" />
      <Src x={100} y={360} w={780} s={s} title="reborrow_field" lines={REBORROW_FIELD} at="ok" d={10} />
      <Src x={100} y={550} w={780} s={s} title="index_mut_slice" lines={INDEX_MUT_SLICE} at="ok" d={20} />
      <Src0 x={100} y={775} t="tests/should_succeed/bug/final_borrows.rs" at="ok" d={20} />
      <In at="ok" d={60} x={100} y={820} w={780} from="fade"><T s={24} w={600} c={C.dim}><span style={{fontFamily: MONO, color: C.violet}}>result == &amp;mut r.0</span>: same current, same final, derived id</T></In>
      <In at="bad" x={1000} y={115} from="left"><T s={36} w={800} c={C.red}>not final</T></In>
      <Src x={1000} y={170} w={820} s={s} title="store_changes_prophecy" lines={STORE_CHANGES} at="bad" hl={[{at: 'bad', a: 4, b: 4, c: C.red}]} />
      <Src x={1000} y={440} w={820} s={s} title="not_final_borrow" lines={NOT_FINAL} at="bad" d={20} hl={[{at: 'bad', a: 3, b: 3, c: C.red}]} />
      <Src0 x={1000} y={630} t="tests/should_fail/final_borrows.rs" at="bad" d={20} />
    </>
  );
};

// ---------------------------------------------------------------- 10-3 · pause
export const S0405: React.FC = () => {
  const S = useS();
  return (
    <>
      <In at="q" x={100} y={130} w={1340} from="fade"><T s={40} w={800}>Can you prove <span style={{fontFamily: MONO}}>b1 == bor</span>?</T></In>
      <Src x={100} y={220} w={880} s={28} title="not_final_borrow" lines={NOT_FINAL} at="q" hl={[{at: 'a', a: 3, b: 3, c: C.red}]} />
      <Src0 x={100} y={512} t="tests/should_fail/final_borrows.rs" at="q" />
      <In at="q" d={10} x={0} y={0} from="fade"><Pair x={160} y={640} name="bor" cur="·" fin="" print={4} s={0.85} /></In>
      <In at="q" d={18} x={0} y={0} from="fade"><Pair x={620} y={640} name="b1" cur="·" fin="" print={S.on('a', 20) ? 9 : null} press={S.ease('a', 14, 20)} s={0.85} /></In>
      <Mark x={1010} y={385} kind="bad" at="a" d={40} s={52} label="unprovable" />
      <In at="a" d={50} x={1000} y={640} w={460} from="fade"><T s={28} w={600} c={C.dim}><span style={{fontFamily: MONO}}>_b2</span> reborrows <span style={{fontFamily: MONO}}>bor</span> again, so <span style={{fontFamily: MONO}}>b1</span> isn't final: an id of its own</T></In>
      <Ring x={1680} y={250} />
    </>
  );
};

// ---------------------------------------------------------------- 11-1 · reading the future (lightLeak, skew)
const STEPS = [
  {k: 's1', t: <>keep a snapshot of <b style={{fontFamily: MONO}}>b</b>, final value <b>true</b></>},
  {k: 's2', t: <><b style={{fontFamily: MONO}}>evil == b</b> reads <b style={{fontFamily: MONO}}>evil</b>'s future</>},
  {k: 's3', t: <>write the opposite</>},
  {k: 's4', t: <>current ≠ final: a contradiction</>},
];
const Paradox: React.FC<{withIds: number}> = ({withIds}) => {
  const S = useS();
  // light seeps from under evil's card while the comparison reads it, then retracts as the write lands
  const leak = !withIds && S.on('s2', 10) ? 0.42 * S.ease('s2', 50, 10) + 0.58 * S.ease('s3', 30, 4) : 0;
  const wrote = !withIds && S.on('s3', 10);
  const turned = !withIds ? S.ease('s4', 16) : 0;
  const BX = 1060, EX = 1480, Y = 720;
  return (
    <>
      <Src x={60} y={190} w={930} s={19} title="unsound()" lines={UNSOUND} at={withIds ? 0 : 'code'} dimAll={withIds ? 0.5 : 0}
        hl={withIds ? [] : [{at: 's1', a: 4, b: 6, until: 's2'}, {at: 's2', a: 7, b: 8, until: 's3'}, {at: 's3', a: 9, b: 9, until: 's4'}, {at: 's4', a: 10, b: 11}]} />
      <Src0 x={60} y={620} t="tests/should_fail/bug/869.rs" at={withIds ? 0 : 'code'} />
      {STEPS.map((st, i) => withIds ? null : (
        <In key={st.k} at={st.k} x={1040} y={180 + i * 62} w={820} from="right">
          <T s={28} w={600}><span style={{fontFamily: MONO, color: C.gold, fontWeight: 700}}>{i + 1}.</span> {st.t}</T>
        </In>
      ))}
      {/* b, pinned */}
      {withIds || S.on('s1') ? (
        <div style={{opacity: withIds ? 1 : S.lin('s1', 12)}}>
          <div style={{position: 'absolute', left: BX + 79, top: Y + 4, zIndex: 2, width: 18, height: 18, borderRadius: 99, background: C.red, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} />
          <Pair x={BX - 60} y={Y} name="b (snapshot)" cur="true" fin="true" flip={1} print={withIds ? 3 : null} press={withIds ? S.ease('prints', 14) : 1} s={0.8} />
        </div>
      ) : null}
      {/* evil, face-down */}
      {withIds || S.on('s2') ? (
        <div style={{opacity: withIds ? 1 : S.lin('s2', 12)}}>
          {leak > 0 && leak < 0.99 ? (
            <Fx x={EX + 44 + 44 - 200} y={Y + 60 - 200} w={400} h={400} style={{opacity: 0.9, WebkitMaskImage: 'radial-gradient(circle, black 22%, transparent 62%)', maskImage: 'radial-gradient(circle, black 22%, transparent 62%)'}} effects={[lightLeak({progress: leak, seed: 3, hueShift: 0})]}>
              <div style={{position: 'absolute', inset: 0}} />
            </Fx>
          ) : null}
          <Pair x={EX - 60} y={Y} name="evil" cur={wrote ? 'false' : 'true'} fin="true" flip={turned} print={withIds ? 8 : null} press={withIds ? S.ease('prints', 14, 10) : 1} s={0.8} curC={wrote ? C.red : undefined} />
        </div>
      ) : null}
    </>
  );
};
export const S0406: React.FC = () => {
  const S = useS();
  const sk = S.ease('s4', 26, 14);
  return (
    <>
      <Head at="code">Why ids?</Head>
      <Fx x={0} y={0} w={1920} h={1030} effects={sk > 0 ? [skew({x: -9 * sk, y: 2.5 * sk, origin: [0.5, 0.5]})] : []}>
        <Paradox withIds={0} />
      </Fx>
      <Cap at="s4" d={40} x={100} y={930} w={1720} s={34} c={C.red}>a contradiction proves anything</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 11-2 · prints restore order
export const S0407: React.FC = () => {
  const S = useS();
  const sk = 1 - S.ease('straight', 22);
  return (
    <>
      <Head>Why ids?</Head>
      <Fx x={0} y={0} w={1920} h={1030} effects={sk > 0.001 ? [skew({x: -9 * sk, y: 2.5 * sk, origin: [0.5, 0.5]})] : []}>
        <Paradox withIds={1} />
      </Fx>
      {S.on('prints', 20) ? (
        <div style={{position: 'absolute', left: 1240, top: 570, width: 220, textAlign: 'center', opacity: S.lin('prints', 10, 20)}}>
          <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.green}}>evil == b</div>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.green}}>false</div>
        </div>
      ) : null}
      <In at="prints" d={40} x={1000} y={880} w={840} from="up"><T s={28} w={600} c={C.dim}>different prints: the comparison never looks at the card</T></In>
      <Cap at="file" x={100} y={930} w={1720} s={30} c={C.text}>a test that must fail, and does</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 12-1 · the ledger, full size
export const S0501: React.FC = () => {
  const S = useS();
  const grow = S.ease('table', 30);
  const flip = S.ease('turn', 18, 30);
  const ttl = S.sp('title');
  const tdim = S.lin('title', 16);
  const rows = LROWS(8);
  const x = mix(1490, 330, grow), y = mix(170, 150, grow), sc = mix(0.55, 1, grow);
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: 1260, transform: `scale(${sc})`, transformOrigin: '0 0', opacity: 1 - 0.88 * tdim, boxSizing: 'border-box', borderRadius: 18, background: rgba(C.panel, 0.95), border: `2px solid ${C.line}`, padding: '20px 34px 26px', color: C.text, fontFamily: FONT}}>
        <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: C.dim, marginBottom: 10}}>stand-ins</div>
        <div style={{display: 'grid', gridTemplateColumns: '400px 1fr', columnGap: 30, fontSize: 28, fontWeight: 700, color: C.dim, borderBottom: `2px solid ${C.line}`, paddingBottom: 10}}>
          <div>Rust</div><div>in logic</div>
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{display: 'grid', gridTemplateColumns: '400px 1fr', columnGap: 30, alignItems: 'center', padding: '16px 0', borderBottom: i < rows.length - 1 ? `1px solid ${rgba(C.line, 0.7)}` : undefined, minHeight: i === 4 ? 200 : undefined}}>
            <div style={{fontFamily: MONO, fontSize: 32, color: '#e6c07b'}}>{r.rust}</div>
            {i < 4 ? <div style={{fontSize: 32, fontWeight: 600}}>{r.logic}</div> : (
              <div style={{position: 'relative', height: 190}}>
                <div style={{position: 'absolute', left: 0, top: 0, fontSize: 32, fontWeight: 600, color: C.violet}}>current, final, id</div>
                <Tile x={20} y={60} v="6" w={90} h={120} s={44} />
                <FaceCard x={130} y={60} v="6" w={90} h={120} s={44} flip={clamp01(flip)} />
                <Print x={240} y={78} seed={5} />
              </div>
            )}
          </div>
        ))}
      </div>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', opacity: Math.min(1, ttl * 1.6), transform: `translateY(${(1 - ttl) * 30}px)`}}>
          <T s={124} w={800} center lh={1}>The Last Value Written</T>
          <T s={42} w={600} c={C.dim} center style={{marginTop: 22}}>How Creusot sees your types</T>
        </div>
      ) : null}
    </>
  );
};
