// Scenes for section 5: Outro
import React from 'react';
import {C, FONT, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, cl01, Proscenium, Curtain, PleatDef, CityMap, Valance} from '../motifs';
import {Placards, Batten, Theatre} from './s0';

const NAMES = ['feature embedding', 'factor analysis', 'SVD, factorisation', 'multidimensional scaling'];
const COLS = [C.blue, C.amber, C.violet, C.cyan];
const KEYS = ['3.12s', '7.12s', '13.68s', '20.88s'];

const Face: React.FC<{i: number}> = ({i}) => {
  const S = useS();
  const c = COLS[i];
  const grain = S.on('12.56s');
  const part = S.ease('17.6s', Math.round((19.6 - 17.6) * 30));
  const morph = S.ease('23.4s', Math.round((26.24 - 23.4) * 30));
  return (
    <div style={{position: 'relative', width: 340, height: 300}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', ...txt(28, 800, c), whiteSpace: 'normal'}}>{NAMES[i]}</div>
      <svg width={300} height={160} style={{position: 'absolute', left: 20, top: 74}}>
        {i === 0 ? (
          <g>
            {Array.from({length: 16}, (_, k) => <rect key={k} x={20 + (k % 4) * 26} y={20 + Math.floor(k / 4) * 26} width={22} height={22} rx={3} fill={rgba(C.violet, 0.2 + 0.6 * (((k * 7) % 5) / 5 + ((k % 4) === Math.floor(k / 4) ? 0.4 : 0)) / 1.4)} />)}
            <line x1={140} y1={72} x2={180} y2={72} stroke={C.text} strokeWidth={3} />
            <polygon points="190,72 178,65 178,79" fill={C.text} />
            <line x1={205} y1={130} x2={290} y2={20} stroke={rgba(C.blue, 0.5)} strokeWidth={2} />
            {[0.15, 0.35, 0.6, 0.85].map((t, k) => <circle key={k} cx={205 + 85 * t} cy={130 - 110 * t} r={8} fill={C.blue} />)}
          </g>
        ) : i === 1 ? (
          <g>
            {[60, 120, 180, 240].map((x, k) => <line key={k} x1={x} y1={40} x2={x} y2={112} stroke={C.text} strokeWidth={2 + [3, 2, 2.5, 1.5][k]} />)}
            <rect x={70} y={30} width={160} height={18} rx={6} fill={rgba(C.amber, 0.25)} stroke={C.amber} strokeWidth={3} />
            <Valance x={30} y={10} w={240} h={46} />
            {[60, 120, 180, 240].map((x, k) => (
              <g key={'t' + k}>
                <rect x={x - 18} y={112} width={36} height={30} rx={8} fill="#2a3a55" stroke={C.blue} strokeWidth={3} />
                {grain ? Array.from({length: 14}, (_, q) => <circle key={q} cx={x - 13 + ((q * 37 + k * 11) % 26)} cy={117 + ((q * 23 + k * 7) % 20)} r={1.6} fill={C.text} opacity={0.6 * S.lin('12.56s', 10)} />) : null}
              </g>
            ))}
          </g>
        ) : i === 2 ? (
          <g>
            <rect x={lerp(70, 50, part)} y={lerp(30, 14, part)} width={lerp(160, 40, part)} height={lerp(100, 132, part)} rx={6} fill={rgba(C.violet, 0.22)} stroke={C.violet} strokeWidth={3} />
            <rect x={lerp(70, 104, part)} y={lerp(30, 14, part)} width={lerp(160, 170, part)} height={lerp(100, 36, part)} rx={6} fill={rgba(C.violet, 0.22 * part)} stroke={C.violet} strokeWidth={3} opacity={part} />
          </g>
        ) : (
          <g>
            <g opacity={1 - morph}>
              {Array.from({length: 9}, (_, k) => <rect key={k} x={90 + (k % 3) * 42} y={20 + Math.floor(k / 3) * 42} width={38} height={38} rx={4} fill="none" stroke={rgba(C.cyan, 0.7)} strokeWidth={2} />)}
            </g>
            <g opacity={morph}><CityMap cx={150} cy={80} s={0.042} names={0} r={6} /></g>
          </g>
        )}
      </svg>
      {S.on('28.08s') ? <div style={{position: 'absolute', left: 0, right: 0, top: 246, textAlign: 'center', opacity: S.lin('28.08s', 10)}}>
        <span style={{display: 'inline-block', padding: '2px 14px', borderRadius: 999, border: `2px solid ${C.dim}`, ...txt(24, 700, C.dim)}}>no labels</span>
      </div> : null}
    </div>
  );
};

export const F20: React.FC = () => {
  const S = useS();
  const {X0, X1, Y0, Y1} = Theatre;
  const fall = S.ease('36.16s', 34);
  const curtH = (Y1 - Y0) * fall;
  const settle = 1 - S.sp('0.80s', 0, {damping: 12, stiffness: 120});
  const lit = (i: number) => (S.on(KEYS[i]) ? 0.3 + 0.7 * S.lin(KEYS[i], 10) : 0.3);
  return (
    <>
      <Svg>
        <PleatDef />
        <Proscenium x0={X0} y0={Y0} x1={X1} y1={Y1} />
        <Batten />
      </Svg>
      <div style={{position: 'absolute', left: 0, top: -18 * settle, width: 1920, height: 1080}}>
        <Placards hung lit={lit} face={i => <Face i={i} />} />
      </div>
      <div style={{position: 'absolute', left: 0, width: 1920, top: 110, textAlign: 'center', opacity: 1 - S.lin('36.16s', 10)}}>
        <span style={txt(44, 700, C.text)}>four readings of one trick</span>
      </div>
      <Svg><Curtain x0={X0} x1={X1} y0={Y0} h={curtH} /></Svg>
      {S.on('36.16s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(Y0 + 20, 540, fall), textAlign: 'center', opacity: cl01(S.lin('36.16s', 40))}}>
          <div style={txt(92, 800, C.text)}>Hidden Causes, Faithful Maps</div>
        </div>
      ) : null}
      <Illus x={1640} y={60} />
      <span style={{display: 'none', fontFamily: FONT}} />
    </>
  );
};
