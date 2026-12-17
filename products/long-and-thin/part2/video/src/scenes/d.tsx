// Chapter 3 (second half): LSTM; pause 5; GRU.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Lbl, Txt, lerp, clamp01, LSTM_HOLD, LSTM_P, GRU_P, SENT, PLAIN_MEM} from './_shared';

// ---------------------------------------------------------------- the LSTM state track (recurring element 2)
const Valve: React.FC<{x: number; y: number; t: string; o?: number; v?: string}> = ({x, y, t, o = 1, v}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={28} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={3} />
    <text x={x} y={y + 9} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={26}>{t}</text>
    {v ? <text x={x + 34} y={y - 24} fill={C.violet} fontFamily={MONO} fontSize={22}>{v}</text> : null}
  </g>
);
const Track: React.FC<{y?: number; o?: number; f?: number; i?: number; fv?: string; iv?: string; show?: (k: string) => number}> = ({y = 420, o = 1, fv, iv, show = () => 1}) => (
  <g opacity={o}>
    <line x1={220} y1={y} x2={1700} y2={y} stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
    <text x={220} y={y - 26} fill={C.dim} fontFamily={FONT} fontSize={20}>internal state s</text>
    <g opacity={show('input')}>
      <rect x={890} y={y + 150} width={120} height={56} rx={10} fill={C.panel2} stroke={C.teal} strokeWidth={2} />
      <text x={950} y={y + 186} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontSize={20}>candidate</text>
      <line x1={950} y1={y + 150} x2={950} y2={y + 28} stroke={C.teal} strokeWidth={3} />
    </g>
    <g opacity={show('output')}>
      <line x1={1300} y1={y} x2={1300} y2={y + 150} stroke={C.teal} strokeWidth={3} />
      <text x={1320} y={y + 190} fill={C.teal} fontFamily={MONO} fontSize={22}>output z</text>
    </g>
    <Valve x={600} y={y} t="f" o={show('forget')} v={fv} />
    <Valve x={950} y={y + 80} t="i" o={show('input')} v={iv} />
    <Valve x={1300} y={y + 80} t="o" o={show('output')} />
  </g>
);

// ---------------------------------------------------------------- S0303 LSTM
const wordX = (k: number) => 180 + k * 162;
export const S0303: React.FC = () => {
  const S = useS();
  const t0 = S.at('sentence', 10), run2 = 170;
  const r = S.f - t0;
  const second = r >= run2;
  const w = S.on('sentence', 10) ? Math.min(SENT.length - 1, Math.floor((second ? r - run2 : r) / 14)) : -1;
  const col = second ? C.teal : C.amber;
  const words = SENT.map(x => (second ? (x === 'man' ? 'woman' : x === 'his' ? 'her' : x) : x));
  const held = w >= 1;
  const pw = S.on('plain', 10) ? Math.min(SENT.length - 1, Math.floor((S.f - S.at('plain', 10)) / 14)) : -1;
  return (
    <>
      <H color={C.violet}>Long short-term memory</H>
      <Svg>
        <Track show={k => S.lin(k, 14)} />
        {held ? <rect x={1480} y={396} width={48} height={48} rx={6} fill={col} /> : null}
      </Svg>
      <Lbl at="track" d={30} x={220} y={300} c={C.violet} s={22}>each gate: a sigmoid of the input and the previous output</Lbl>
      <Lbl at="forget" d={6} x={540} y={480} c={C.violet} s={20}>scales the old state</Lbl>
      <Lbl at="input" d={6} x={760} y={630} c={C.violet} s={20}>scales the new candidate</Lbl>
      <Lbl at="output" d={6} x={1340} y={480} c={C.violet} s={20}>scales what goes out</Lbl>
      {held ? <Lbl x={1440} y={340} c={col} s={20}>{`holding "${words[1]}"`}</Lbl> : null}
      {w >= 0 ? words.map((x, k) => { const on = k <= w, pron = k === 8, subj = k === 1; return <div key={k} style={{position: 'absolute', left: wordX(k), top: 760, fontFamily: FONT, fontSize: 30, fontWeight: subj || pron ? 800 : 500, color: on ? (subj || (pron && on) ? col : C.text) : rgba(C.dim, 0.35)}}>{x}</div>; }) : null}
      {pw >= 0 ? <>
        <div style={{position: 'absolute', left: 180, top: 880, fontFamily: FONT, fontSize: 24, color: C.dim}}>plain recurrent unit:</div>
        <div style={{position: 'absolute', left: 460, top: 870, width: 48, height: 48, borderRadius: 6, background: pw >= 1 ? rgba(C.amber, PLAIN_MEM[pw]) : C.panel2, border: `2px solid ${C.line}`, color: C.text}} />
        <div style={{position: 'absolute', left: 540, top: 880, fontFamily: MONO, fontSize: 24, color: pw >= 8 ? C.dim : C.amber}}>{pw >= 1 ? `trace ${PLAIN_MEM[pw].toFixed(2)}${pw >= 8 ? ': his or her?' : ''}` : ''}</div>
      </> : null}
      <Lbl at="plain" d={10} x={1100} y={880} c={C.dim} s={20}>illustration: the trace decays by 0.6 per word</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0304 Pause: the copying gate
export const S0304: React.FC = () => {
  const S = useS();
  const n = S.on('a', 8) ? Math.min(3, 1 + Math.floor((S.f - S.at('a', 8)) / 24)) : 0;
  return (
    <>
      <H color={C.amber}>Pause: the copying gate</H>
      <Lbl at="q" x={140} y={250} c={C.text} s={30}>Forget gate = 1, input gate = 0.</Lbl>
      <Lbl at="q" d={6} x={140} y={296} c={C.gold} s={30}>What happens to the internal state?</Lbl>
      <Svg>
        <Track y={480} fv="1" iv="0" />
        <rect x={380} y={450} width={110} height={60} rx={8} fill={C.amber} />
        <text x={435} y={490} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={28}>{LSTM_HOLD.toFixed(2)}</text>
        {Array.from({length: n}, (_, k) => <g key={k}>
          <rect x={760 + k * 330} y={800} width={110} height={60} rx={8} fill={C.amber} />
          <text x={815 + k * 330} y={840} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={28}>{LSTM_HOLD.toFixed(2)}</text>
          {k > 0 ? <text x={815 + k * 330 - 165} y={842} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={34}>→</text> : null}
          <text x={815 + k * 330} y={890} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={20}>{`step ${k + 1}`}</text>
        </g>)}
      </Svg>
      <Lbl at="a" d={30} x={200} y={810} c={C.text} s={26}>copied unchanged:</Lbl>
      <Lbl at="skip" d={10} x={760} y={930} c={C.amber} s={28}>a skip connection through time</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0305 GRU
export const S0305: React.FC = () => {
  const S = useS();
  const ghost = lerp(1, 0.22, S.ease('gru', 30, 10));
  const lb = S.ease('small', 40, 10), gb = S.ease('small', 40, 40);
  return (
    <>
      <H color={C.violet}>Gated recurrent unit</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(80 60) scale(0.5)"><Track y={420} o={ghost} /></g>
        <text x={190} y={330} fill={C.dim} fontFamily={FONT} fontSize={20} opacity={ghost}>LSTM: 3 gates, separate state</text>
        {/* GRU: one line, the state is the output */}
        <g opacity={S.lin('gru', 14, 20)}>
          <line x1={1000} y1={330} x2={1780} y2={330} stroke={C.teal} strokeWidth={8} strokeLinecap="round" />
          <text x={1000} y={300} fill={C.teal} fontFamily={FONT} fontSize={20}>z: state and output in one</text>
        </g>
        <g opacity={S.lin('reset', 14)}>
          <rect x={1200} y={470} width={200} height={90} rx={12} fill={C.panel2} stroke={C.teal} strokeWidth={2} />
          <text x={1300} y={505} textAnchor="middle" fill={C.teal} fontFamily={MONO} fontSize={20}>candidate c</text>
          <Valve x={1300} y={535} t="r" />
          <line x1={1300} y1={470} x2={1500} y2={350} stroke={C.teal} strokeWidth={3} />
        </g>
        <g opacity={S.lin('update', 14)}>
          <Valve x={1500} y={330} t="i" />
          <text x={1250} y={300} fill={C.violet} fontFamily={MONO} fontSize={22}>(1 − i)·old</text>
          <text x={1520} y={420} fill={C.violet} fontFamily={MONO} fontSize={22}>+ i·new</text>
        </g>
        {S.on('small') ? <g>
          <rect x={300} y={720} width={900 * lb} height={50} rx={8} fill={rgba(C.slate, 0.8)} />
          <rect x={300} y={800} width={900 * (GRU_P / LSTM_P) * gb} height={50} rx={8} fill={C.teal} />
        </g> : null}
      </svg>
      <Lbl at="reset" d={10} x={1180} y={580} c={C.violet} s={20}>reset: how much past goes into the candidate</Lbl>
      <Lbl at="update" d={10} x={1180} y={620} c={C.violet} s={20}>update: blends old and new, weights add to one</Lbl>
      <Lbl at="small" d={10} x={140} y={730} c={C.text} s={22}>LSTM</Lbl>
      <Lbl at="small" d={40} x={140} y={810} c={C.teal} s={22}>GRU</Lbl>
      <Lbl at="small" d={50} x={1220} y={730} c={C.text} s={22} mono>{LSTM_P.toLocaleString('en-US')}</Lbl>
      <Lbl at="small" d={80} x={300 + 900 * (GRU_P / LSTM_P) + 20} y={810} c={C.teal} s={22} mono>{GRU_P.toLocaleString('en-US')}</Lbl>
      <Lbl at="small" d={80} x={300} y={880} c={C.dim} s={20}>parameters for 100 inputs and 100 units: fewer gates, less computation</Lbl>
    </>
  );
};
