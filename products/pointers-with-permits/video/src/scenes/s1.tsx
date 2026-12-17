// Scenes for section 1: Contracts, briefly (S1-1)
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {Strip, ZBadge, txt, lerp, clamp01} from '../motifs';

export const F03: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 32, cw = s * 0.6, lh = s * 1.45, padL = s * 1.1;
  const code = [
    '#[requires((*v)@ < u32::MAX@)]',
    '#[ensures((^v)@ == (*v)@ + 1)]',
    'pub fn bump(v: &mut u32) {',
    '    *v += 1;',
    '}',
  ];
  const cx = (c: number) => X + 2 + padL + c * cw;
  const cy = (l: number) => Y + 2 + s * 0.5 + l * lh;
  const lift = S.ease('5.12s', 14);
  // every @
  const ats: [number, number][] = [];
  code.forEach((ln, l) => { for (let i = 0; i < ln.length; i++) if (ln[i] === '@') ats.push([l, i]); });
  const ringP = S.ease('16.40s', 14);
  const brighten = S.lin('40.64s', 10);
  // folio
  const FX = 100, FY = 640, WW = 460, WH = 170;
  const fol = S.ease('s2', 16);
  const u = -0.5 * S.ease('33.36s', 24);
  const fxOn = S.on('33.36s') && S.f < S.at('33.36s') + 28;
  const right = S.lin('s1', 10);
  const dimR = 1 - 0.45 * S.lin('s2', 12);
  const half = (lab: string, eq: string, c: string) => (
    <div style={{width: WW, height: WH, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, background: '#1b1e25'}}>
      <div style={{...txt(26, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>{lab}</div>
      <div style={{...txt(46, 700, c, true)}}>{eq}</div>
    </div>
  );
  return (
    <>
      <H color={C.violet}>Contracts, in thirty seconds</H>
      <Illus x={X} y={Y - 46} t="for example" at={0} />
      {/* the attributes, pinned on: lift a few px */}
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${-10 * lift})`}}>
        <CodeCard x={X} y={Y} w={700} s={s} gut lines={[
          {t: code[0], m: 'k'}, {t: code[1], m: 'k', at: 6},
        ]} hl={[{at: '6.32s', a: 1, b: 1, c: C.violet, until: '9.52s'}, {at: '9.52s', a: 2, b: 2, c: C.violet, until: '16.16s'}, {at: '40.64s', a: 2, b: 2, c: C.gold}]} />
      </div>
      {lift > 0 ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: X - 9, top: cy(i) + lh / 2 - 9 - 10 * lift, width: 18, height: 18, borderRadius: 9, background: C.violet, opacity: lift}} />) : null}
      <CodeCard x={X} y={Y + 2 * lh + s * 0.5 + 18} w={700} s={s} gut at={12} lines={[
        {t: code[2], m: 'c'}, {t: code[3], m: 'c', at: 18}, {t: code[4], m: 'c', at: 24},
      ]} />
      {/* @ rings */}
      {ringP > 0 ? ats.map(([l, c], i) => {
        const yOff = l < 2 ? -10 * lift : 18 + s * 0.5 - (s * 0.5) + 0;
        return <div key={i} style={{position: 'absolute', left: cx(c) - 5, top: cy(l) + yOff + 4, width: cw + 10, height: lh - 8, borderRadius: 14, border: `3px solid ${C.violet}`, opacity: ringP * dimR, transform: `scale(${1.4 - 0.4 * ringP})`}} />;
      }) : null}
      {/* *v and ^v light */}
      {S.on('30.32s') ? <div style={{position: 'absolute', left: cx(21) - 4, top: cy(1) - 10 * lift + 2, width: cw * 4 + 8, height: lh - 4, borderRadius: 8, background: rgba(C.gold, 0.28), border: `2px solid ${C.gold}`, opacity: S.lin('30.32s', 8) * (1 - 0.6 * S.lin('33.36s', 8))}} /> : null}
      {S.on('33.36s') ? <div style={{position: 'absolute', left: cx(10) - 4, top: cy(1) - 10 * lift + 2, width: cw * 4 + 8, height: lh - 4, borderRadius: 8, background: rgba(C.gold, 0.28), border: `2px solid ${C.gold}`, opacity: S.lin('33.36s', 8)}} /> : null}
      {/* captions */}
      <In at="6.32s" x={840} y={cy(0) - 10} from="left"><div style={{...txt(30, 700, C.violet)}}>← <span style={{color: C.text}}>every caller promises</span></div></In>
      <In at="9.52s" x={840} y={cy(1) - 6} from="left"><div style={{...txt(30, 700, C.violet), opacity: 1}}>← <span style={{color: C.text}}>the function promises back</span></div></In>
      <In at="13.72s" x={840} y={cy(2) + 16} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Chip mono color={C.violet} size={28}>result</Chip><span style={{...txt(30, 600, C.text)}}>the value returned</span></div>
      </In>
      {/* s1: @ is the view */}
      <div style={{opacity: right * dimR}}>
        <In at="16.40s" x={1140} y={186} from="fade"><div style={{...txt(30, 700, C.violet)}}><span style={{fontFamily: MONO}}>@</span> <span style={{color: C.text}}>the view: a logical model</span></div></In>
        {S.on('20.96s') ? (
          <div style={{position: 'absolute', left: 840, top: 500, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin('20.96s', 10)}}>
            <div style={{position: 'relative', width: 150, height: 60}}>
              <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - S.lin('22.08s', 10)}}><Chip mono color={C.blue} size={30}>5_u32</Chip></div>
              <div style={{position: 'absolute', left: 20, top: 0, opacity: S.lin('22.08s', 10)}}><Chip mono color={C.violet} size={30}>5</Chip></div>
              <ZBadge x={84} y={-12} p={S.sp('22.08s', 4)} s={34} />
            </div>
            <span style={{...txt(30, 600, C.dim), opacity: S.lin('22.08s', 10, 6), fontStyle: 'italic'}}>a value as mathematics</span>
          </div>
        ) : null}
        {S.on('23.84s') ? <Strip x={1060} y={600} vals={['3', '1', '4']} cell={60} s={30} op={S.lin('23.84s', 10)} /> : null}
        {S.on('24.88s') ? <div style={{position: 'absolute', left: 1260, top: 612, opacity: S.lin('24.88s', 10), ...txt(28, 600, C.dim), fontStyle: 'italic'}}>the list's view</div> : null}
      </div>
      {/* s2: the folio */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: FX, top: FY, opacity: fol, transform: `translateY(${(1 - fol) * 30}px)`}}>
          <div style={{...txt(28, 800, C.text), marginBottom: 10}}>folio <span style={{...txt(24, 600, C.dim), fontStyle: 'italic'}}>· one borrow, two moments</span></div>
          <div style={{position: 'relative', width: WW, height: WH, borderRadius: 14, overflow: 'hidden', border: `3px solid ${C.violet}`, boxSizing: 'content-box'}}>
            <Fx w={WW * 2} h={WH} effects={fxOn ? [uvTranslate({u})] : []} style={{transform: S.on('33.36s') && !fxOn ? `translateX(${-WW}px)` : undefined}}>
              <div style={{display: 'flex'}}>{half('arrival', '(*v)@ = 5', C.violet)}{half('departure', '(^v)@ = 6', C.violet)}</div>
            </Fx>
          </div>
          {/* the two moments */}
          <div style={{position: 'relative', width: WW, height: 70, marginTop: 14}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 14, height: 3, background: C.line}} />
            {S.on('28.24s') ? [0, 1].map(i => (
              <div key={i} style={{position: 'absolute', left: WW * (0.2 + 0.6 * i) - 60, width: 120, top: 0, textAlign: 'center', opacity: S.lin('28.24s', 8, i * 5)}}>
                <div style={{margin: '0 auto', width: 4, height: 30, background: C.violet}} />
                <div style={{...txt(26, 700, C.violet, true)}}>{i ? '^v' : '*v'}</div>
              </div>
            )) : null}
            {S.on('30.32s') ? <div style={{position: 'absolute', left: WW * lerp(0.2, 0.8, S.ease('33.36s', 24)) - 11, top: 4, width: 22, height: 22, borderRadius: 11, background: C.gold, opacity: S.lin('30.32s', 8)}} /> : null}
          </div>
          <Illus x={WW + 30} y={44} t="for example" />
          {S.on('40.64s') ? <div style={{position: 'absolute', left: WW + 30, top: 110, opacity: brighten, ...txt(40, 700, C.gold, true)}}>6 == 5 + 1</div> : null}
        </div>
      ) : null}
    </>
  );
};
