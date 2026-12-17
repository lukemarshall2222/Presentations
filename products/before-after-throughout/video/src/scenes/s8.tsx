// Scenes for section 8: Outro (S8-1 the plaques with one picture each; the vitrine, still not in operation)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, Chip} from '../kit';
import {CodeCard} from '../creusot';
import {Report, Vitrine, txt, lerp, bell} from '../motifs';
import {PlaqueRow} from './s0';
import {GoalPin} from './s7';

const PicTag = () => (
  <svg width={150} height={70}><polygon points="22,8 140,8 140,62 22,62 4,35" fill={rgba(C.text, 0.08)} stroke={rgba(C.text, 0.7)} strokeWidth={2.5} /><circle cx={24} cy={35} r={6} fill="none" stroke={rgba(C.text, 0.7)} strokeWidth={2.5} /><text x={84} y={42} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontSize={18} fontWeight={700}>in bounds</text></svg>
);
const PicPlinth = () => (
  <svg width={110} height={90}><rect x={8} y={8} width={94} height={12} rx={4} fill="#d9d4ca" /><rect x={18} y={20} width={74} height={66} fill="#c9c3b7" /><rect x={26} y={44} width={58} height={20} rx={3} fill="#c8a75a" /><text x={55} y={59} textAnchor="middle" fill="#2a2110" fontFamily={MONO} fontSize={13} fontWeight={700}>result</text></svg>
);
const PicCorr = () => (
  <svg width={150} height={80}>{[0, 1, 2].map(i => <g key={i}><line x1={6 + i * 50} y1={10} x2={44 + i * 50} y2={10} stroke={rgba(C.text, 0.7)} strokeWidth={4} /><line x1={6 + i * 50} y1={70} x2={44 + i * 50} y2={70} stroke={rgba(C.text, 0.7)} strokeWidth={4} /><rect x={6 + i * 50} y={14} width={38} height={52} fill={rgba(C.blue, 0.15)} /></g>)}</svg>
);
const PicGlass = () => (
  <svg width={80} height={100}><rect x={4} y={2} width={72} height={8} rx={3} fill="#8d8577" /><rect x={4} y={90} width={72} height={8} rx={3} fill="#8d8577" /><path d="M 12,10 L 68,10 L 44,50 L 68,90 L 12,90 L 36,50 Z" fill={rgba('#cfe3f5', 0.08)} stroke={rgba('#d8e6f0', 0.6)} strokeWidth={2.5} /><circle cx={40} cy={22} r={6} fill={C.gold} /><circle cx={32} cy={80} r={6} fill={C.gold} /><circle cx={48} cy={80} r={6} fill={C.gold} /></svg>
);
const PicPin = () => (
  <div style={{position: 'relative', width: 70, height: 100}}><GoalPin x={35} y={96} s={0.85} /></div>
);

export const F26: React.FC = () => {
  const S = useS();
  const up = S.ease('s1', 24);
  const plaqueY = lerp(420, 710, up);
  const VX = 560, VY = 210, VW = 640, s = 22;
  const plaqueGlow = S.on('17.28s') ? bell(S.lin('17.28s', 30)) : 0;
  const invGlow = S.on('19.52s') ? S.lin('19.52s', 12) : 0;
  const every = S.ease('20.32s', 16);
  return (
    <>
      <In at={0} x={100} y={200} out="s1" from="fade"><div style={{...txt(52, 800, C.text)}}>The toolkit</div></In>
      <PlaqueRow keys={['1.92s', '4.72s', '7.60s', '10.88s', '13.36s']} at="0s" y={plaqueY} h={260} pics={[<PicTag />, <PicPlinth />, <PicCorr />, <PicGlass />, <PicPin />]} />
      {/* the vitrine, still not in operation */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s1', 14)}}>
          <CodeCard x={VX} y={VY} w={VW} s={s} gut lines={[
            {t: '#[ensures(result == n)]', m: 'k'},
            {t: 'fn loop_add(n: u64) -> u64 {', m: 'c'},
            {t: '    let mut total = 0;', m: 'c'},
            {t: '    #[invariant(total <= n)]', m: 'k'},
            {t: '    while total < n {', m: 'c'},
            {t: '        total += 1;', m: 'c'},
            {t: '    }', m: 'c'},
            {t: '    total', m: 'c'},
            {t: '}', m: 'c'},
          ]} hl={[{at: '19.52s', a: 4, b: 4, c: C.violet}]} style={{background: rgba('#111318', 0.25), boxShadow: invGlow > 0 ? `0 0 ${30 * invGlow}px ${rgba(C.violet, 0.35)}` : 'none'}} />
          <Vitrine x={VX - 24} y={VY - 24} w={VW + 48} h={s * 1.45 * 9 + 2 * s * 0.5 + 60} p={S.ease('s1', 20)} glow={plaqueGlow} />
          <div style={{position: 'absolute', left: 110, top: 280, opacity: S.lin('s1', 12, 8)}}>
            <Chip mono={every < 0.5} color={C.gold} size={30}>{every < 0.5 ? 'n = 3' : 'for every n'}</Chip>
          </div>
          <Report x={1290} y={260} w={520} fn="loop_add" at="19.52s" rows={[{t: 'result == n', st: [['19.52s', 'ok']]}]} />
        </div>
      ) : null}
      {S.on('21.56s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 586, textAlign: 'center', opacity: S.lin('21.56s', 12), transform: `translateY(${(1 - S.ease('21.56s', 14)) * 20}px)`, ...txt(56, 800, C.text)}}>Before, After, Throughout</div> : null}
    </>
  );
};
