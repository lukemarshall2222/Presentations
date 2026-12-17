// Scenes for section 9: Outro (S9-1 recap, written in as the video's own feature list)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Lb, Pill, Chip, Trike, FrontPage, Board, Syringe, Paper, Lines, Tick, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';

type Row = {at: string; t: string; c: string; sub?: [string, string][]; icon: (p: number) => React.ReactNode};
export const F32: React.FC = () => {
  const S = useS();
  const PX = 260, PY = 230, PW = 1400, PH = 780;
  const aside = S.ease('36.88s', 20);
  const tall = S.ease('37.44s', 20);
  const ledBlink = S.on('10.80s') ? bump(S.lin('10.80s', 18)) : 0;
  const tabsLit = ['26.64s', '27.36s', '28.64s', '29.20s'].map(k => S.ease(k, 8));
  const ROWS: Row[] = [
    {at: '4.56s', t: 'Plan for dependencies', c: C.blue, sub: [['write bring-up tests while the boards are made', '5.68s']], icon: (p) => (
      <svg width={150} height={60}><rect x={4} y={8} width={70} height={18} rx={4} fill={C.slate} /><rect x={4} y={34} width={56} height={18} rx={4} fill={C.blue} /><rect x={78} y={34} width={30} height={18} rx={4} fill={C.blue} /><path d="M74,26 C90,26 80,34 92,34" stroke={C.gold} strokeWidth={3} fill="none" /></svg>)},
    {at: '9.04s', t: 'Bring up in small steps', c: C.lilac, sub: [['one LED before the motor', '10.80s'], ['tests that run without you', '13.92s']], icon: () => (
      <svg width={150} height={60}><g transform="translate(75,30) scale(0.3)"><Syringe x={0} y={0} level={0.2} lit={[C.gold]} /></g></svg>)},
    {at: '15.44s', t: 'Read a datasheet like an API manual', c: C.teal, sub: [['the description first', '17.92s'], ['theory of operation and timing, as the driver’s author', '19.36s'], ['the errata', '22.92s']], icon: () => (
      <svg width={150} height={60}><g transform="translate(70,40) scale(0.28)"><Trike x={0} y={0} holes={1} /></g></svg>)},
    {at: '26.00s', t: 'Know where to look when things go wrong', c: C.red, sub: [['pinout · pin table · performance · sample schematics', '26.64s']], icon: () => (
      <svg width={150} height={60}>{tabsLit.map((p, i) => <rect key={i} x={8 + i * 34} y={14} width={28} height={32} rx={4} fill={mix(rgba(C.red, 0.3), C.red, p)} />)}</svg>)},
    {at: '31.60s', t: 'Evaluate by elimination', c: C.gold, sub: [['ratings first', '32.96s'], ['2 to 4 finalists', '34.16s']], icon: () => (
      <svg width={150} height={60}><rect x={40} y={4} width={70} height={52} rx={4} fill="none" stroke={C.text} strokeWidth={3} /><rect x={56} y={16} width={38} height={30} rx={4} fill={rgba(C.green, 0.4)} stroke={C.green} strokeWidth={3} /><rect x={40} y={0} width={70} height={4} fill={C.red} /></svg>)},
  ];
  return (
    <>
      {/* the page, then aside */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${-220 * aside}px, ${40 * aside}px) scale(${1 - 0.58 * aside})`, transformOrigin: `${PX}px ${PY}px`, opacity: 1 - 0.5 * aside}}>
        <In at="0.84s" x={0} y={0} from="fade">
          <FrontPage x={PX} y={PY} w={PW} h={PH} feat={0} desc={0} diag={0}>
            <div style={{position: 'absolute', left: 30, right: 30, top: 150}}>
              <div style={{...txt(30, 800, INK), borderBottom: `2px solid ${INK}`, paddingBottom: 4, marginBottom: 8}}>Features</div>
              {ROWS.map((r, i) => S.on(r.at) ? (
                <div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: 10, opacity: S.ease(r.at, 12)}}>
                  <div style={{width: 12, alignSelf: 'stretch', borderRadius: 6, background: r.c, flexShrink: 0}} />
                  <div style={{flex: 1}}>
                    <div style={txt(34, 800, INK)}>{r.t}</div>
                    <div style={{display: 'flex', flexWrap: 'wrap', gap: '0 18px'}}>
                      {(r.sub || []).map(([s, k], j) => S.on(k) ? <span key={j} style={{...txt(28, 600, INK2), opacity: S.ease(k, 10)}}>{j ? '· ' : ''}{s}</span> : null)}
                    </div>
                  </div>
                  <div style={{flexShrink: 0, background: C.bg, borderRadius: 10, padding: 4}}>{r.icon(1)}</div>
                </div>
              ) : null)}
            </div>
          </FrontPage>
        </In>
        <In at="2.08s" x={PX + PW - 250} y={PY - 70}><Pill c={C.teal} s={32} solid>API manual</Pill></In>
      </div>
      {/* the small board whose LED blinks on "L-E-D" */}
      {S.on('10.80s') && !S.on('15.44s') ? <Svg><Board x={1780} y={500} s={0.3} lit={ledBlink} o={S.ease('10.80s', 8) * (1 - S.ease('15.44s', 8, -8))} /></Svg> : null}
      {/* the processor, the biggest datasheet */}
      {aside > 0 ? (
        <>
          <div style={{position: 'absolute', left: 1180, top: lerp(700, 160, tall), width: 380, height: lerp(260, 820, tall), opacity: aside}}>
            {[3, 2, 1].map(k => <div key={k} style={{position: 'absolute', left: k * 8, top: k * 8, right: -k * 8, bottom: -k * 8, borderRadius: 8, background: mix(PAPER, '#9a958b', 0.18 * k)}} />)}
            <Paper w={380} h={lerp(260, 820, tall)} pad="16px 20px" style={{position: 'relative'}}><div style={txt(28, 800, INK)}>processor manual</div><Lines n={Math.round(lerp(6, 26, tall))} w={340} gap={28} h={8} seed={9} /></Paper>
          </div>
          <Svg>
            <g opacity={aside}>
              <Chip x={900} y={520} w={300} h={220} pins={6} fill={0.3} />
              {Array.from({length: 10}, (_, j) => {
                const lit = (j < 3 && S.on('41.12s')) || (j === 3 && S.on('42.32s'));
                return <rect key={j} x={650 + j * 50} y={680} width={44} height={56} rx={5} fill={lit ? rgba(C.lilac, 0.8) : rgba(C.lilac, 0.15)} stroke={C.lilac} strokeWidth={3} />;
              })}
            </g>
          </Svg>
          <Lb at="36.88s" d={10} x={650} y={760} s={28} c={C.lilac}>registers</Lb>
          <In at="40.48s" x={680} y={300} from="left"><Pill c={C.blue} s={36} solid>language</Pill></In>
          <Lb at="37.44s" x={1180} y={lerp(700, 160, tall) - 46} s={28} c={C.text}>the biggest datasheet of all</Lb>
        </>
      ) : null}
    </>
  );
};
