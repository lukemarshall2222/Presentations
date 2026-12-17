// Scenes for section 1: What verification is (S1-1, S1-2)
import React from 'react';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Sub, Log, lerp, clamp01, mix, txt} from '../motifs';

// S1-1: the V&V line, built station by station, each a pair brought together
export const F03: React.FC = () => {
  const S = useS();
  const LY = 760, ST = [420, 960, 1500];
  const line = S.ease('2.48s', 24);
  const mid = S.ease('24.56s', 18);
  const dimO = 1 - 0.6 * mid;
  const meet1 = S.ease('7.28s', 18), slide1 = S.ease('4.72s', 18);
  const meet3 = S.ease('21.92s', 18), slide3 = S.ease('17.84s', 18);
  const req2 = S.ease('15.96s', 30);
  const CW = 270, CH = 120;
  // a station pair: two blocks that approach from both sides and meet edge to edge at cx
  const pair = (cx: number, sl: number, mt: number, a: React.ReactNode, b: React.ReactNode, k: string) => {
    const off = lerp(130, 0, mt);
    return (
      <div style={{position: 'absolute', inset: 0, opacity: sl}}>
        <div style={{position: 'absolute', left: cx - CW - off, top: 540, width: CW, height: CH}}>{a}</div>
        <div style={{position: 'absolute', left: cx + off, top: 540, width: CW, height: CH}}>{b}</div>
        {mt > 0.98 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M${cx - CW},${676} L${cx - CW},${692} L${cx + CW},${692} L${cx + CW},${676}`} fill="none" stroke={C.dim} strokeWidth={3} /></svg> : null}
        <span style={{display: 'none'}}>{k}</span>
      </div>
    );
  };
  const box = (c: string, t: React.ReactNode, soft = false) => (
    <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, soft ? 0.06 : 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(34, 700, c), whiteSpace: 'normal', lineHeight: 1.15}}>{t}</div>
  );
  return (
    <>
      <H color={C.teal} at="0.30s">Three checks</H>
      <Svg>
        <line x1={160} y1={LY} x2={160 + 1600 * line} y2={LY} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        {ST.map((x, i) => {
          const o = line > (x - 160) / 1600 ? 1 : 0;
          const lit = i === 1 ? mid : 0;
          const lift = i === 1 ? -14 * mid : 0;
          return (
            <g key={i} opacity={o * (i === 1 ? 1 : dimO)}>
              <circle cx={x} cy={LY + lift} r={26} fill={mix(C.bg, C.teal, lit)} stroke={i === 1 ? mix(C.text, C.teal, lit) : C.text} strokeWidth={5} />
              <text x={x} y={LY + lift + 10} textAnchor="middle" fill={lit > 0.5 ? C.bg : C.text} fontSize={28} fontWeight={800} fontFamily="sans-serif">{i + 1}</text>
            </g>
          );
        })}
      </Svg>
      <div style={{position: 'absolute', inset: 0, opacity: dimO}}>
        {pair(ST[0], slide1, meet1, box(C.gold, 'requirements'), box(C.slate, "what it's for"), 'a')}
        <Lb at="4.72s" x={ST[0] - 200} y={LY + 44} w={400} s={38} center>validate</Lb>
      </div>
      {/* station 2: the design, a model of it, and the requirements laid over */}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-14 * mid}px)`}}>
        <In at="14.24s" x={ST[1] - 130 + 26} y={520 - 26} w={260} h={140} from="fade"><div style={{width: '100%', height: '100%', borderRadius: 14, border: `3px dashed ${rgba(C.blue, 0.5)}`, background: rgba(C.blue, 0.05)}} /></In>
        <Lb at="14.24s" x={ST[1] + 156} y={470} s={26} c={C.dim} wt={600}>model of it</Lb>
        <In at="10.40s" x={ST[1] - 130} y={520} w={260} h={140} from="pop">{box(C.blue, 'design')}</In>
        {S.on('15.96s') ? (
          <div style={{position: 'absolute', left: lerp(ST[0] - CW, ST[1] - 115, req2), top: lerp(540, 440, req2), width: CW, height: 70, opacity: 0.95}}>{box(C.gold, 'requirements')}</div>
        ) : null}
        <Lb at="10.40s" x={ST[1] - 200} y={LY + 44} w={400} s={38} center c={mid > 0.5 ? C.teal : C.text}>verify</Lb>
        <Lb at="24.56s" x={ST[1] - 200} y={LY + 104} w={400} s={44} wt={800} center c={C.teal}>verification</Lb>
        <In at="26.68s" x={ST[1] - 200} y={LY + 172} w={400}><div style={{textAlign: 'center'}}><Pill c={C.teal} s={28}>our subject</Pill></div></In>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: dimO}}>
        {pair(ST[2], slide3, meet3, <div style={{width: '100%', height: '100%', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), position: 'relative'}}><svg width={CW} height={CH}><Sub x={CW / 2} y={CH / 2 + 6} s={0.95} /></svg></div>, box(C.slate, "users' real needs"), 'c')}
        <Lb at="17.84s" x={ST[2] - 200} y={LY + 44} w={400} s={38} center>validate again</Lb>
      </div>
    </>
  );
};

// S1-2: evidence bound into an assurance case; "right thing" ⇒ "thing right"
const ENT = ['test', 'proof', 'simulation', 'field trial'];
export const F04: React.FC = () => {
  const S = useS();
  const up = S.ease('s3', 24);
  const k = lerp(1, 0.7, up);
  const bind = S.ease('13.12s', 16);
  const claim = S.ease('14.72s', 16);
  const swap = S.ease('26.64s', 22);
  const W = 150; // each word box in the swap
  const LX = 1080, LY = 330, LW = 640, LH = 380;
  return (
    <>
      <H color={C.teal} at="0.30s">What comes out</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '960px 250px', transform: `translateY(${-40 * up}px) scale(${k})`}}>
        <In at="2.32s" x={100} y={260} w={860} from="left">
          <div style={{borderRadius: 20, border: `2.5px solid ${rgba(C.teal, 0.6)}`, borderTop: `6px solid ${C.teal}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, padding: '26px 34px', ...txt(42, 600, C.text), whiteSpace: 'normal', lineHeight: 1.35}}>
            <span style={{color: C.teal, fontWeight: 800}}>Verification:</span> gaining confidence that a design is{' '}
            <span style={{color: S.on('4.08s') ? C.bg : C.text, background: S.on('4.08s') ? C.teal : 'transparent', borderRadius: 8, padding: '0 8px'}}>correct</span>, or that it has certain{' '}
            <span style={{color: S.on('5.92s') ? C.bg : C.text, background: S.on('5.92s') ? C.gold : 'transparent', borderRadius: 8, padding: '0 8px'}}>properties</span>
          </div>
        </In>
        {[['safety', '8.56s'], ['security', '9.52s'], ['ethics', '10.24s']].map(([t, kk], i) => (
          <In key={t} at={kk} x={130 + i * 250} y={600} from="down"><Pill c={C.gold} s={36}>{t}</Pill></In>
        ))}
        {/* the dive log bound into an assurance case */}
        {S.on('11.68s') ? (
          <>
            {bind > 0 ? <div style={{position: 'absolute', left: LX - 26, top: LY - 26 + 90 * claim * 0, width: LW + 52, height: LH + 52 + 74, borderRadius: 22, border: `4px solid ${rgba(C.teal, bind)}`, background: rgba(C.teal, 0.05 * bind)}} /> : null}
            <Log x={LX} y={LY + 74} w={LW} h={LH - 20} s={34} rowH={70} o={S.ease('11.68s', 10)} title="dive log" entries={ENT.map((t, i) => ({t, p: S.lin('11.68s', 10, 4 + i * 9)}))} />
            {bind > 0 ? <div style={{position: 'absolute', left: LX + LW - 300, top: LY - 74, ...txt(36, 800, C.teal), opacity: bind}}>assurance case</div> : null}
            <Illus x={LX} y={LY + LH + 90} t="for example" at="11.68s" />
          </>
        ) : null}
        {claim > 0 ? (
          <>
            <Svg>
              {ENT.map((_, i) => {
                const y = LY + 74 + 62 + i * 70 + 30;
                const p = clamp01(claim * 1.6 - i * 0.15);
                return <path key={i} d={`M${LX + LW - 40},${LY + 46} C${LX + LW + 40},${LY + 80} ${LX + LW + 40},${y} ${LX + LW - 20},${y}`} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={p * 0.9} />;
              })}
            </Svg>
            <div style={{position: 'absolute', left: LX, top: LY - 4, width: LW, opacity: claim, transform: `translateY(${(1 - claim) * -20}px)`}}>
              <div style={{borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.14), padding: '8px 18px', ...txt(30, 700, C.gold)}}>the system has these properties</div>
            </div>
          </>
        ) : null}
      </div>
      {/* two words that trade places */}
      {[['validation:', '20.72s', C.slate, 0], ['verification:', '24.24s', C.teal, swap]].map(([lab, kk, col, sw], j) => (
        <In key={j} at={kk as string} x={160} y={690 + j * 140} from={j ? 'down' : 'up'}>
          <div style={{...txt(60, 800, C.text), display: 'flex', alignItems: 'baseline'}}>
            <span style={{color: col as string}}>{lab}</span>&nbsp;building the&nbsp;
            <span style={{display: 'inline-block', width: W, textAlign: 'center', transform: `translate(${(W + 6) * (sw as number)}px, ${-50 * Math.sin(Math.PI * (sw as number))}px)`, color: (sw as number) > 0.5 ? C.teal : C.text}}>right</span>
            <span style={{display: 'inline-block', width: 6}} />
            <span style={{display: 'inline-block', width: W, textAlign: 'center', transform: `translate(${-(W + 6) * (sw as number)}px, ${50 * Math.sin(Math.PI * (sw as number))}px)`}}>thing</span>
          </div>
        </In>
      ))}
    </>
  );
};
