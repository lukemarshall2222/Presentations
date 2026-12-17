// Scenes for section 6: Calls without looking inside
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Code, geo, Mark, Lab, Cap, Y22, txt, clamp01, lerp, mix, bump, MONOF, paintRs, paintFstar, PathDraw, Strike, Rail, Hanger, Garment, Sil, Ticket, Bag, FWD, BACK, PAPER, INK, RAILC} from '../motifs';
import {SIG} from './s2';

// ---------------------------------------------------------------- S6-1 · Unknown values, refined by match
const OPT = ['fn f(mut o: Option<i32>) {', '    match o {', '        None => { … }', '        Some(v) => { … }', '    }', '}'];
export const F19: React.FC = () => {
  const S = useS();
  const RY = 300, OX = 1250, BY = 640, NX = 960, SX = 1520;
  const fork = S.on('15.68s') ? S.ease('15.68s', 20) : 0;
  const none = S.on('17.36s') ? S.lin('17.36s', 12) : 0;
  const some = S.on('20.32s') ? S.lin('20.32s', 12) : 0;
  const inner = S.on('24.48s') ? S.lin('24.48s', 10) : 0;
  const tick = S.on('30.56s') ? S.ease('30.56s', 12) : 0;
  const hasp = S.on('31.92s') ? S.ease('31.92s', 12) : 0;
  const ghostIn = S.on('33.68s') ? S.ease('33.68s', 16) : 0;
  const stop = S.on('33.68s', 16) ? bump(S.lin('33.68s', 12, 16)) : 0;
  return (
    <>
      <H at="1.20s" color={C.slate}>Inside a function: unknown values</H>
      <In at="7.84s" x={0} y={0} from="fade">
        <Code x={100} y={270} w={600} s={28} lang="rust" title="Rust" lines={OPT} />
        <Illus x={100} y={600} t="sketch" />
      </In>
      {S.on('s1') ? <>
        {S.on('15.68s') ? <Mark g={geo(100, 270, 28)} line={3} a={8} b={12} c={C.slate} kind="hl" o={none} /> : null}
        {S.on('20.32s') ? <Mark g={geo(100, 270, 28)} line={4} a={8} b={15} c={C.slate} kind="hl" o={some} /> : null}
      </> : null}
      {/* the unknown, on the rail */}
      {S.on('9.44s') ? (
        <div style={{opacity: S.lin('9.44s', 10) * (1 - 0.55 * fork)}}>
          <Rail x1={1000} x2={1500} y={RY} />
          <Hanger x={OX} y={RY} name="o">
            <Sil v={S.on('14.08s') ? <span>σ <span style={{color: C.dim, fontStyle: 'normal', fontSize: 34}}>?</span></span> : 'σ'} />
          </Hanger>
          {S.on('13.00s') ? <div style={{position: 'absolute', left: OX + 90, top: RY + 140, opacity: S.lin('13.00s', 10), ...txt(28, 700, C.slate), background: '#20294a', border: `2px solid ${rgba(C.slate, 0.6)}`, borderRadius: 8, padding: '2px 12px'}}><i>σ</i> : <span style={{fontFamily: MONOF}}>Option i32</span></div> : null}
        </div>
      ) : null}
      {/* s1: the rail forks; the match refines */}
      {fork > 0 ? (
        <div style={{opacity: fork}}>
          <Svg>
            <PathDraw d={`M${OX},${RY + 220} C${OX},${BY - 80} ${NX},${BY - 120} ${NX},${BY - 46}`} p={fork} c={rgba(RAILC, 0.6)} w={4} dash="10 8" />
            <PathDraw d={`M${OX},${RY + 220} C${OX},${BY - 80} ${SX},${BY - 120} ${SX},${BY - 46}`} p={fork} c={rgba(RAILC, 0.6)} w={4} dash="10 8" />
          </Svg>
          <Rail x1={NX - 170} x2={NX + 170} y={BY} />
          <Rail x1={SX - 220} x2={SX + 220} y={BY} />
          <Lab x={NX - 170} y={BY - 92} s={26} c={C.dim}>None branch</Lab>
          <Lab x={SX + 40} y={BY - 92} s={26} c={C.dim}>Some branch</Lab>
          <Hanger x={NX} y={BY} name="o">
            {none < 1 ? <div style={{opacity: 1 - none}}><Sil /></div> : null}
            {none > 0 ? <div style={{marginTop: none < 1 ? -126 : 0, opacity: none, ...txt(36, 800, C.text, true), background: '#2a3563', border: `3px solid ${C.slate}`, borderRadius: 12, padding: '14px 24px'}}>None</div> : null}
          </Hanger>
          <Hanger x={SX} y={BY} name="o">
            <div style={{position: 'relative', width: 210, height: 170}}>
              {some < 1 ? <div style={{position: 'absolute', left: 30, top: 0, opacity: 1 - some}}><Sil /></div> : null}
              {some > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: some}}>
                <Garment v="" w={210} h={170} c={C.slate}>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', ...txt(28, 800, C.text, true)}}>Some</div>
                  {inner > 0 ? <div style={{position: 'absolute', left: 60, top: 66, opacity: inner}}><Sil v="σ′" w={90} h={80} vs={30} /></div> : null}
                </Garment>
              </div> : null}
              {tick > 0 ? <div style={{position: 'absolute', left: 128, top: 128, opacity: tick, transform: `translateY(${(1 - tick) * 20}px)`}}><Ticket t="borrow" c={FWD} s={24} /></div> : null}
              {hasp > 0 ? <svg style={{position: 'absolute', left: 214, top: 40, opacity: hasp}} width={52} height={62}><path d={`M12,30 L12,${20 - 4 * (1 - hasp)} Q12,4 26,4 Q40,4 40,20 L40,30`} fill="none" stroke={C.slate} strokeWidth={5} /><rect x={4} y={28} width={44} height={30} rx={6} fill={C.slate} /></svg> : null}
            </div>
          </Hanger>
          {inner > 0 ? <Lab x={SX - 330} y={BY + 210} s={24} c={C.slate} o={inner}>a fresh unknown, σ′ →</Lab> : null}
        </div>
      ) : null}
      {ghostIn > 0 ? (
        <div style={{position: 'absolute', left: lerp(1900, SX + 180, ghostIn) + stop * 14, top: BY + 150, opacity: 0.6 * ghostIn, ...txt(30, 800, C.dim, true), border: `2px dashed ${C.dim}`, borderRadius: 10, padding: '8px 18px'}}>None</div>
      ) : null}
      {S.on('33.68s', 20) ? <Lab x={SX - 40} y={BY + 320} s={24} c={C.dim} o={S.lin('33.68s', 10, 20)}>stopped while the borrow lives</Lab> : null}
      {S.on('9.44s') ? <Illus x={100} y={960} at="9.44s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- shared caller lines (S6-2, S6-3)
const CALLER = ['let px = &mut x; let py = &mut y;', 'let pz = choose(true, move px, move py);', '*pz = *pz + 1;', 'assert!(x == 1);'];
const SIGN = SIG.replace(' {', '');
const sigTicks = () => { const r: number[] = []; let i = SIGN.indexOf("'a"); while (i >= 0) { r.push(i); i = SIGN.indexOf("'a", i + 1); } return r.slice(1); };
const RY2 = 640, XS = 300, YS = 520, BX = 920, PZ = 1420;
/** A ticket with a symbolic field: cream ticket, a dark inset holding σ (slate). dim: the σ in shadow. */
const TicketS: React.FC<{l: string; v: string; dim?: number}> = ({l, v, dim = 0}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: PAPER, borderRadius: 8, border: `2px solid ${rgba(FWD, 0.6)}`, padding: '4px 8px 4px 16px', boxShadow: '0 6px 14px rgba(0,0,0,0.35)'}}>
    <span style={{...txt(26, 800, FWD)}}>{l}</span>
    <span style={{display: 'inline-block', padding: '0 12px', borderRadius: 6, background: mix('#3a4366', '#1c2136', dim), fontFamily: FONT, fontStyle: 'italic', fontWeight: 700, fontSize: 28, color: mix('#c3cbe6', '#5d6584', dim), lineHeight: 1.3}}>{v}</span>
  </div>
);

// ---------------------------------------------------------------- S6-2 · A call is a bag of borrows
export const F20: React.FC = () => {
  const S = useS();
  const sy = 236, ss = 24, scw = ss * 0.6, sx = 100;
  const g = geo(100, 330, 26);
  const tk = sigTicks();
  const col = (c: number) => sx + 20 + c * scw;
  const inB = S.on('16.16s') ? S.ease('16.16s', 20) : 0;
  const sig2 = S.on('30.52s');
  const glow = S.on('33.60s') ? bump(S.lin('33.60s', 24)) : 0;
  return (
    <>
      <H at="0.3s" color={C.gold}>A call is a bag of borrows</H>
      <In at="4.44s" x={sx} y={sy} from="down">
        <div style={{fontFamily: MONOF, fontSize: ss, whiteSpace: 'pre', padding: '8px 20px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.orange, 0.45)}`}}>{paintRs(SIGN)}</div>
      </In>
      {S.on('9.76s') ? tk.map((c, i) => <div key={i} style={{position: 'absolute', left: col(c) - 4, top: sy + 52, ...txt(26, 800, C.orange), opacity: S.lin('9.76s', 10, i * 3)}}>ρ</div>) : null}
      <Svg>
        {[SIGN.indexOf('x: &'), SIGN.indexOf('y: &')].map((c, i) => S.on('5.92s') ? <g key={i} opacity={S.lin('5.92s', 8, i * 4)}><line x1={col(c) + 20} y1={sy - 4} x2={col(c) + 20} y2={sy - 26} stroke={FWD} strokeWidth={4} /><polygon points={`${col(c) + 20},${sy + 2} ${col(c) + 12},${sy - 12} ${col(c) + 28},${sy - 12}`} fill={FWD} /></g> : null)}
        {S.on('7.32s') ? <g opacity={S.lin('7.32s', 8)}><line x1={col(SIGN.length - 5)} y1={sy - 2} x2={col(SIGN.length - 5)} y2={sy - 26} stroke={FWD} strokeWidth={4} /><polygon points={`${col(SIGN.length - 5)},${sy - 32} ${col(SIGN.length - 5) - 8},${sy - 18} ${col(SIGN.length - 5) + 8},${sy - 18}`} fill={FWD} /></g> : null}
      </Svg>
      {S.on('5.92s') ? <Lab x={col(SIGN.indexOf('y: &')) + 50} y={sy - 40} s={24} c={FWD} o={S.lin('5.92s', 8, 6)}>2 in</Lab> : null}
      {S.on('7.32s') ? <Lab x={col(SIGN.length - 5) + 16} y={sy - 40} s={24} c={FWD} o={S.lin('7.32s', 8)}>1 out</Lab> : null}
      <In at="2.64s" x={0} y={0} from="fade">
        <Code x={100} y={330} w={760} s={26} lang="rust" title="the caller" lines={CALLER} />
      </In>
      {/* the rail: stubs on x and y, the bag, pz */}
      {S.on('2.64s') ? <>
        <Rail x1={140} x2={1760} y={RY2} p={S.ease('2.64s', 18)} />
        <Hanger x={XS} y={RY2} name="x" o={S.lin('2.64s', 10)}><Ticket t="loan ℓx" c={BACK} s={26} stub /></Hanger>
        <Hanger x={YS} y={RY2} name="y" o={S.lin('2.64s', 10)}><Ticket t="loan ℓy" c={BACK} s={26} stub /></Hanger>
      </> : null}
      {S.on('13.48s') ? (
        <div style={{position: 'absolute', left: 0, top: (1 - S.sp('13.48s', 0, {damping: 12})) * -120, opacity: S.lin('13.48s', 8)}}>
          <Bag x={BX} y={RY2} w={320} h={270} glow={glow}>
            {inB > 0 ? [0, 1].map(i => (
              <div key={i} style={{position: 'absolute', left: lerp(i ? 400 - 320 : 400 - 600, 40, inB), top: lerp(110, 116 + i * 58, inB), opacity: inB}}><Ticket t={i ? 'borrow ℓy 0' : 'borrow ℓx 0'} c={FWD} s={24} /></div>
            )) : null}
            {S.on('23.28s') ? <div style={{position: 'absolute', left: 40, top: 250, opacity: S.lin('23.28s', 10)}}><Ticket t="loan ℓr" c={BACK} s={24} stub /></div> : null}
          </Bag>
        </div>
      ) : null}
      {S.on('26.12s') ? <Lab x={BX + 175} y={RY2 + 104} s={26} c={FWD} o={S.lin('26.12s', 10)}>consumed</Lab> : null}
      {S.on('27.52s') ? <Lab x={BX + 175} y={RY2 + 230} s={26} c={BACK} o={S.lin('27.52s', 10)}>produced</Lab> : null}
      {S.on('19.12s') ? <Hanger x={PZ} y={RY2} name="pz" o={S.lin('19.12s', 10)}>
        {S.on('21.04s') ? <div style={{opacity: S.lin('21.04s', 10), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <Sil v={sig2 ? 'σ′' : 'σ'} />
          <Ticket t={sig2 ? 'borrow ℓr σ′' : 'borrow ℓr σ'} c={FWD} s={24} />
        </div> : null}
      </Hanger> : null}
      {S.on('23.28s') ? <Svg><PathDraw d={`M${BX + 70},${RY2 + 270} C${BX + 300},${RY2 + 330} ${PZ - 220},${RY2 + 320} ${PZ - 90},${RY2 + 280}`} p={S.ease('23.28s', 16, 4)} c={BACK} w={3} dash="8 8" /></Svg> : null}
      {S.on('2.64s') ? <Illus x={1640} y={950} at="2.64s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-3 · Opening the bag
export const F21: React.FC = () => {
  const S = useS();
  const g = geo(100, 330, 26);
  const toBag = S.on('4.16s') ? S.ease('4.16s', 18) : 0;
  const bot = S.on('7.52s');
  const open = S.on('11.12s') ? S.ease('11.12s', 18) : 0;
  const outT = S.on('15.04s') ? S.ease('15.04s', 18) : 0;
  const e0 = S.at('15.04s'), e1 = S.at('19.60s');
  const fxOn = S.f >= e0 && S.f < e1;
  const ep = clamp01((S.f - e0) / (e1 - e0));
  const shadow = -Math.min(1, ep * 2.2); // deepen, then hold, within [-1, 0]
  const dimAfter = S.on('19.60s') ? 1 : 0;
  const meet = S.on('24.88s') ? S.ease('24.88s', 20) : 0;
  const fold = S.on('24.88s') ? S.ease('24.88s', 12, 20) : 0;
  const lit = S.on('29.68s') ? S.ease('29.68s', 14, 16) : 0;
  const TX = 1110, TY0 = RY2 + 150; // where the returned tickets stand
  return (
    <>
      <H at="0.2s" color={BACK}>Opening the bag</H>
      <div style={{position: 'absolute', left: 100, top: 236}}><span style={{fontFamily: MONOF, fontSize: 24, whiteSpace: 'pre', padding: '8px 20px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.orange, 0.45)}`, display: 'inline-block'}}>{paintRs(SIGN)}</span></div>
      <Code x={100} y={330} w={760} s={26} lang="rust" title="the caller" lines={CALLER} />
      {S.on('0.64s') ? <Mark g={g} line={4} a={0} b={CALLER[3].length} c={C.gold} kind="hl" o={S.lin('0.64s', 10)} /> : null}
      <Rail x1={140} x2={1760} y={RY2} />
      <Hanger x={XS} y={RY2} name="x">
        {fold < 1 ? <div style={{opacity: 1 - fold, transform: `scaleY(${1 - fold})`}}><Ticket t="loan ℓx" c={BACK} s={26} stub /></div> : null}
        {fold > 0 ? <div style={{marginTop: fold < 1 ? -40 : 0, opacity: fold}}><Sil v="σx" fill={mix('#1c2136', '#2a3563', lit)} c={mix('#5d6584', C.slate, lit)} /></div> : null}
      </Hanger>
      {lit > 0 ? <div style={{position: 'absolute', left: XS - 110, top: RY2 + 70, width: 220, height: 180, borderRadius: 999, background: rgba(BACK, 0.18 * bump(lit)), pointerEvents: 'none'}} /> : null}
      <Hanger x={YS} y={RY2} name="y"><Ticket t="loan ℓy" c={BACK} s={26} stub /></Hanger>
      <Bag x={BX} y={RY2} w={320} h={270} open={open}>
        {outT < 1 ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: 40, top: 116 + i * 58, opacity: 1 - outT}}><Ticket t={i ? 'borrow ℓy 0' : 'borrow ℓx 0'} c={FWD} s={24} /></div>) : null}
        <div style={{position: 'absolute', left: 40, top: 250, opacity: 1 - open}}><Ticket t={bot ? 'loan ℓr σ′' : 'loan ℓr'} c={BACK} s={24} stub /></div>
      </Bag>
      <Hanger x={PZ} y={RY2} name={bot ? <span style={{color: '#8a93b0'}}>⊥</span> : 'pz'} empty={bot}>
        {!bot ? <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 1 - toBag}}>
          <Sil v="σ′" />
        </div> : null}
      </Hanger>
      {S.on('4.16s') && toBag < 1 ? <div style={{position: 'absolute', left: lerp(PZ - 90, BX - 40, toBag), top: lerp(RY2 + 240, RY2 + 260, toBag)}}><Ticket t="borrow ℓr σ′" c={FWD} s={24} /></div> : null}
      {/* s1: two fresh unknowns, handed back in shadow (shadowsHighlights 15.04–19.60 s) */}
      {outT > 0 ? (
        <Fx x={TX - 20} y={TY0 - 20} w={330} h={170} effects={fxOn ? [shadowsHighlights({shadows: shadow, highlights: 0}), shadowsHighlights({shadows: shadow, highlights: 0})] : []} style={{opacity: Math.min(1, outT * 2)}}>
          {[0, 1].map(i => {
            if (i === 0 && meet > 0) return null;
            return <div key={i} style={{position: 'absolute', left: 20 + (1 - outT) * 30, top: 20 + i * 70, opacity: outT}}><TicketS l={i ? 'borrow ℓy' : 'borrow ℓx'} v={i ? 'σy' : 'σx'} dim={dimAfter} /></div>;
          })}
        </Fx>
      ) : null}
      {meet > 0 && fold < 1 ? <div style={{position: 'absolute', left: lerp(TX, XS - 100, meet), top: lerp(TY0, RY2 + 100, meet), opacity: 1 - fold, transform: `scaleY(${1 - fold})`}}><TicketS l="borrow ℓx" v="σx" dim={1} /></div> : null}
      <Cap at="20.04s" out="29.68s" x={TX - 20} y={TY0 + 160} c={C.text} s={28}>fresh: we can't tell which one changed</Cap>
      {/* s3: the backward function names σx */}
      <In at="29.68s" x={1180} y={300} from="right">
        <div style={{fontFamily: MONOF, fontSize: 30, whiteSpace: 'pre', padding: '14px 24px', borderRadius: 14, background: rgba(BACK, 0.12), border: `3px solid ${BACK}`}}>{paintFstar('choose_back i32 true 0 0 z')}</div>
      </In>
      {S.on('29.68s') ? <Svg><PathDraw d={`M1190,380 C1160,590 1000,598 700,598 S420,610 ${XS + 70},${RY2 + 110}`} p={S.ease('29.68s', 18, 4)} c={BACK} w={4} /></Svg> : null}
      {S.on('29.68s') ? <Lab x={1180} y={256} s={24} c={BACK} o={S.lin('29.68s', 10, 10)}>its result is σx</Lab> : null}
      {S.on('33.36s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 952, textAlign: 'center', opacity: S.lin('33.36s', 12), ...txt(34, 700, C.text)}}>
          opening a bag <span style={{color: C.dim}}>(semantics)</span> <span style={{color: C.dim, margin: '0 16px'}}>=</span>
          <span style={{color: S.on('37.28s') ? mix(C.text, BACK, S.lin('37.28s', 10)) : C.text}}>calling a backward function <span style={{color: C.dim}}>(code)</span></span>
        </div>
      ) : null}
      <Illus x={1640} y={RY2 + 40} />
    </>
  );
};

// ---------------------------------------------------------------- S6-4 · One bag per region
const SWAP = "swap : ((&'α mut u32, &'β mut u32)) -> (&'β mut u32, &'α mut u32)";
export const F22: React.FC = () => {
  const S = useS();
  const sx = 120, sy = 250, ss = 32, cw = ss * 0.6;
  const colX = (c: number) => sx + 20 + c * cw;
  const pieces = (() => { const r: {c: number; a: boolean}[] = []; let i = SWAP.indexOf('&'); while (i >= 0) { r.push({c: i, a: SWAP[i + 2] === 'α'}); i = SWAP.indexOf('&', i + 1); } return r; })();
  const RY = 470, BA = 330, BB = 720;
  const drop = S.on('11.64s') ? S.sp('11.64s', 0, {damping: 12}) : 0;
  const sort = S.on('15.44s') ? S.ease('15.44s', 22) : 0;
  const tagLit = S.on('16.48s') ? S.lin('16.48s', 10) : 0;
  const cutP = S.on('11.64s') ? S.ease('11.64s', 14) : 0;
  const wandIn = S.on('25.68s') ? S.ease('25.68s', 20) : 0;
  const plen = 11; // "&'α mut u32"
  return (
    <>
      <H at="1.84s" color={C.gold}>Several regions: one bag each</H>
      <In at="4.88s" x={sx} y={sy} from="down">
        <div style={{fontFamily: MONOF, fontSize: ss, whiteSpace: 'pre', padding: '10px 20px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.orange, 0.45)}`}}>{paintRs(SWAP)}</div>
      </In>
      {pieces.map((p, i) => {
        const k = p.a ? '7.44s' : '8.08s';
        if (!S.on(k)) return null;
        return <div key={i} style={{position: 'absolute', left: colX(p.c) - 3, top: sy + 8, width: plen * cw + 6, height: ss * 1.3 + 4, borderRadius: 8, background: rgba(p.a ? C.orange : C.gold, 0.22), border: `2px solid ${p.a ? C.orange : C.gold}`, opacity: S.lin(k, 8) * (1 - 0.6 * sort)}} />;
      })}
      {/* the cut, at each comma between the parts */}
      {cutP > 0 ? [SWAP.indexOf(','), SWAP.lastIndexOf(',')].map((c, i) => (
        <div key={i} style={{position: 'absolute', left: colX(c + 1) - 2, top: sy - 14, width: 4, height: (ss * 1.3 + 50) * cutP, background: C.red, borderRadius: 2}} />
      )) : null}
      {/* two bags on the rail */}
      {S.on('11.64s') ? <>
        <Rail x1={140} x2={920} y={RY} />
        <div style={{position: 'absolute', left: 0, top: (1 - drop) * -120, opacity: Math.min(1, drop * 2)}}>
          <Bag x={BA} y={RY} w={300} h={250} label="A(α)" tagLit={tagLit} />
          <Bag x={BB} y={RY} w={300} h={250} label="A(β)" tagLit={tagLit} />
        </div>
      </> : null}
      {sort > 0 ? pieces.map((p, i) => {
        const tx = (p.a ? BA : BB) - 110, ty = RY + 120 + (i % 2 === 0 ? 0 : 0) + (i < 2 ? 0 : 70);
        return (
          <div key={i} style={{position: 'absolute', left: lerp(colX(p.c), tx, sort), top: lerp(sy + 10, ty, sort), fontFamily: MONOF, fontSize: lerp(ss, 26, sort), whiteSpace: 'pre', padding: '2px 8px', borderRadius: 8, background: '#0d1328', border: `2px solid ${p.a ? C.orange : C.gold}`}}>{paintRs(SWAP.slice(p.c, p.c + plen))}</div>
        );
      }) : null}
      {S.on('15.44s') ? <Lab x={BA - 140} y={RY + 290} w={680 + 260} s={24} c={C.dim} o={S.lin('15.44s', 10, 16)}>the argument's part and the result's part, by region</Lab> : null}
      {/* s1: the magic wand */}
      <In at="20.96s" x={1060} y={430} w={760} from="right">
        <div style={{borderRadius: 18, background: '#151c36', border: `2px solid ${rgba(C.gold, 0.6)}`, padding: '22px 30px', height: 200, boxSizing: 'border-box', position: 'relative'}}>
          <div style={{...txt(30, 800, C.gold)}}>a magic wand</div>
          <div style={{...txt(34, 700, C.text), marginTop: 20}}><span style={{fontFamily: MONOF}}>result</span> <span style={{color: C.gold, margin: '0 12px'}}>−∗</span> what you lent</div>
          {wandIn > 0 ? <>
            <div style={{position: 'absolute', left: lerp(-160, 30, wandIn), top: 140, opacity: 1 - S.lin('25.68s', 8, 18), ...txt(24, 800, FWD, true), background: rgba(FWD, 0.15), border: `2px solid ${FWD}`, borderRadius: 999, padding: '0 12px'}}>result</div>
            <div style={{position: 'absolute', left: lerp(400, 560, wandIn), top: 140, opacity: clamp01(wandIn * 2 - 0.6), ...txt(24, 800, BACK), background: rgba(BACK, 0.15), border: `2px solid ${BACK}`, borderRadius: 999, padding: '0 12px'}}>what you lent</div>
          </> : null}
        </div>
      </In>
      {/* s2: the 2022 limits */}
      <In at="28.52s" x={1060} y={680} from="fade"><Y22 s={26} /></In>
      {([['32.56s', 'no loops (recursion was fine)'], ['35.88s', 'no borrows nested in signatures'], ['39.12s', 'no borrows inside type definitions']] as [string, string][]).map(([k, t], i) => (
        <In key={k} at={k} x={1060} y={730 + i * 56} from="left"><div style={{...txt(32, 600, C.slate)}}>· {t}</div></In>
      ))}
      {S.on('11.64s') ? <Illus x={140} y={960} at="11.64s" /> : null}
    </>
  );
};
