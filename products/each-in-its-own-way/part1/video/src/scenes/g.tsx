// "What you give up" and "Close".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba} from '../kit';
import {RustCard, CompilerMessage} from '../rustkit';
import {Illus, Lab, Question, useGapDim} from '../motifs';
import {Ring} from '../kit';
import {Baton, Control, Folder, Hall, Ideas, Ln, PAPER, INK, Player, Stand, Tx, mono, mix, dk, lt, lerp, smooth, cl01, BTN, TXT, SEL, BRASS, KIND} from '../world';
import {ONLY_MAIN, E0609, COLOUR, LOOP_CALL} from '../code';

// ------------------------------------------------------------------ S0701 The button's label (pause)
export const S0701: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.16);
  const no = S.ease('no', 12), marks = S.ease('know', 14, 6) * (1 - S.ease('know', 30, 80));
  const la = ONLY_MAIN.split('\n').map((_, k) => (k < 5 ? S.at('make', 4 + k * 5) : k === 6 ? S.at('put', 24) : k === 7 ? S.at('q') : S.at('make', 30)));
  // the slip that finds no pocket
  const a = S.f - S.at('add'), come = smooth(a / 22), slide = smooth((a - 22) / 24), fall = smooth((a - 50) / 26);
  const slipX = lerp(40, 330, come) + 70 * slide + 6 * Math.sin(a / 2.5) * slide * (1 - fall), slipY = lerp(1010, 800, come) + 12 * slide + 220 * fall * fall;
  const slipO = S.on('add') ? 1 - fall : 0;
  return (<>
    <H at="make" color={C.red}>What a trait object hides</H>
    <Svg>
      <g opacity={dim}>
        <Stand x={470} y={960} s={1.4}>
          <Folder x={0} y={-10} s={1} ribbons={0.55} plate={false}>
            <rect x={-98} y={lerp(-32, -80, no)} width={230} height={lerp(62, 42, no)} rx={6} fill={PAPER} stroke={dk('#3d4a5f', 0.45)} strokeWidth={3} /><text x={17} y={lerp(10, -51, no)} fontFamily={mono} fontSize={lerp(26, 23, no)} fontWeight={700} fill={INK} textAnchor="middle">Box&lt;dyn Draw&gt;</text>
            {no > 0 ? <g>
              <g opacity={no}><rect x={10} y={-12} width={120} height={50} rx={4} fill="#151619" /><rect x={14} y={-8} width={112} height={42} rx={3} fill={PAPER} /><text x={70} y={22} fontFamily={mono} fontSize={26} fontWeight={700} fill={INK} textAnchor="middle">draw</text></g>
              <g opacity={marks}>
                {['width', 'height', 'label'].map((t, i) => <text key={t} x={-92} y={0 + i * 30} fontFamily={mono} fontSize={20} fontWeight={700} fill={lt('#3d4a5f', 0.22)} stroke={dk('#3d4a5f', 0.3)} strokeWidth={0.8}>{t}</text>)}
              </g>
            </g> : null}
          </Folder>
        </Stand>
      </g>
    </Svg>
    <RustCard x={860} y={220} w={960} s={24} code={ONLY_MAIN} at="make" lineAt={la}
      hl={[{line: 0, at: 'put', from: 15, to: 28, color: C.violet}, {line: 0, at: 'put', d: 10, from: 4, to: 13}, {line: 7, at: 'q', d: 4, from: 15, to: 30, color: C.red}]}
      style={{opacity: Math.max(dim, 0.16)}} />
    {S.on('q') ? <Question at="q" x={860} y={610} w={960}>Can we print <span style={{fontFamily: mono}}>component.label</span>?</Question> : null}
    <Ring x={1340} y={820} />
    {S.on('err') ? <CompilerMessage text={E0609} x={860} y={600} s={22} at="err" /> : null}
    {S.on('err') ? <Illus x={860} y={806} t="for example" o={S.ease('err', 10, 10)} /> : null}
    {S.on('out') ? <Lab x={860} y={862} s={28} c={C.dim} o={S.ease('out', 12)}>everything but draw is out of reach</Lab> : null}
    {S.on('one') ? <Lab x={860} y={912} s={30} c={C.gold} o={S.ease('one', 12)}>one purpose: different types, one shared ability</Lab> : null}
    {slipO > 0 ? <>
      <Svg><g transform={`translate(${slipX},${slipY}) rotate(${-4 - 50 * fall})`} opacity={slipO}>
        <rect x={4} y={6} width={220} height={56} rx={4} fill="#000" opacity={0.3} /><rect width={220} height={56} rx={4} fill={PAPER} stroke={C.red} strokeWidth={3} />
        <Tx x={110} y={37} s={26} m c={INK}>{COLOUR}</Tx>
      </g></Svg>
      <Illus x={slipX} y={slipY + 70} t="illustration" o={slipO * (1 - slide)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0801 Which one?
type Seat = {x: number; y: number; c: string; sh: 'sq' | 'ci' | 'tri' | 'hex' | 'pill'; name?: string};
const SeatG: React.FC<{s: Seat; p: number}> = ({s, p}) => {
  const k = Math.min(1.1, p * 1.2) - Math.max(0, p - 0.85) * 0.7;
  if (p <= 0) return null;
  const f = s.c, st = dk(s.c, 0.4);
  const body = s.sh === 'ci' ? <circle r={25} fill={f} stroke={st} strokeWidth={3} />
    : s.sh === 'tri' ? <path d="M0,-27 L27,22 L-27,22 Z" fill={f} stroke={st} strokeWidth={3} strokeLinejoin="round" />
    : s.sh === 'hex' ? <path d="M-14,-24 H14 L28,0 L14,24 H-14 L-28,0 Z" fill={f} stroke={st} strokeWidth={3} />
    : s.sh === 'pill' ? <rect x={-34} y={-20} width={68} height={40} rx={20} fill={f} stroke={st} strokeWidth={3} />
    : <rect x={-26} y={-22} width={52} height={44} rx={8} fill={f} stroke={st} strokeWidth={3} />;
  return <g transform={`translate(${s.x},${s.y}) scale(${k})`}>{body}<path d="M-18,-12 h36" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} strokeLinecap="round" />{s.name ? <Tx x={0} y={56} s={20} c={C.text}>{s.name}</Tx> : null}</g>;
};
const Plan: React.FC<{y: number; p: number; rails: [number, number, number, number]; children?: React.ReactNode}> = ({y, p, rails, children}: any) => {
  const x = 120, w = 440, h = 170;
  return (
    <g opacity={cl01(p * 2)} transform={`translate(0,${(1 - p) * 20})`}>
      <rect x={x + 6} y={y + 8} width={w} height={h} rx={12} fill="#000" opacity={0.35} />
      <rect x={x} y={y} width={w} height={h} rx={12} fill="#5b4030" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${x + 8},${y + 22 + i * 22} H${x + w - 8}`} stroke="#3d2a1f" strokeWidth={2} />)}
      {rails[0] ? <path d={`M${x + 6},${y + 6} H${x + w - 6}`} stroke={BRASS} strokeWidth={7} strokeLinecap="round" /> : null}
      {rails[1] ? <path d={`M${x + w - 6},${y + 6} V${y + h - 6}`} stroke={BRASS} strokeWidth={7} strokeLinecap="round" /> : null}
      {rails[2] ? <path d={`M${x + 6},${y + h - 6} H${x + w - 6}`} stroke={BRASS} strokeWidth={7} strokeLinecap="round" /> : null}
      {rails[3] ? <path d={`M${x + 6},${y + 6} V${y + h - 6}`} stroke={BRASS} strokeWidth={7} strokeLinecap="round" /> : null}
      {children}
    </g>
  );
};
const Row: React.FC<{y: number; o: number; a: string; code: string; sub?: string; subO?: number}> = ({y, o, a, code, sub, subO = 0}) => (
  <div style={{position: 'absolute', left: 640, top: y + 34, opacity: o, transform: `translateX(${(1 - o) * 30}px)`, fontFamily: FONT, fontWeight: 700, color: C.text}}>
    <div style={{fontSize: 40, whiteSpace: 'nowrap'}}>{a} <span style={{color: C.dim}}>⇒</span> <span style={{fontFamily: mono, color: C.teal}}>{code}</span></div>
    {sub ? <div style={{fontSize: 28, color: C.dim, marginTop: 14, opacity: subO, whiteSpace: 'nowrap'}}>{sub}</div> : null}
  </div>
);
export const S0801: React.FC = () => {
  const S = useS();
  const Y = [230, 470, 710];
  const p1 = S.ease('enum', 18), p2 = S.ease('gen', 18), p3 = S.ease('mix', 18);
  const seat = (k: string, i: number) => S.ease(k, 14, 8 + i * 5);
  const mixed: Seat[] = [{x: 190, y: Y[2] + 60, c: BTN, sh: 'sq'}, {x: 270, y: Y[2] + 110, c: SEL, sh: 'ci'}, {x: 350, y: Y[2] + 56, c: TXT, sh: 'tri'}, {x: 420, y: Y[2] + 112, c: C.teal, sh: 'hex'}, {x: 200, y: Y[2] + 124, c: '#e98bb4', sh: 'pill'}];
  const fresh = S.ease('own', 26, 6);
  return (<>
    <H at="so" color={C.gold}>Which one?</H>
    <Svg>
      <Plan y={Y[0]} p={p1} rails={[1, 1, 1, 1]}>
        <SeatG s={{x: 250, y: Y[0] + 66, c: BTN, sh: 'sq', name: 'Button'}} p={seat('enum', 0)} />
        <SeatG s={{x: 420, y: Y[0] + 66, c: TXT, sh: 'sq', name: 'TextField'}} p={seat('enum', 1)} />
      </Plan>
      <Plan y={Y[1]} p={p2} rails={[1, 1, 1, 1]}>
        {Array.from({length: 6}, (_, i) => <SeatG key={i} s={{x: 172 + i * 67, y: Y[1] + 85, c: BTN, sh: 'sq'}} p={seat('gen', i)} />)}
      </Plan>
      <Plan y={Y[2]} p={p3} rails={[1, 0, 1, 1]}>
        {mixed.map((s, i) => <SeatG key={i} s={s} p={seat('mix', i)} />)}
        {fresh > 0 ? <SeatG s={{x: lerp(640, 512, fresh), y: Y[2] + 86, c: C.green, sh: 'hex'}} p={Math.min(1, fresh * 1.6)} /> : null}
      </Plan>
      {p3 > 0 ? <path d={`M558,${Y[2] + 14} V${Y[2] + 156}`} stroke={C.dim} strokeWidth={3} strokeDasharray="6 9" opacity={p3 * 0.7} /> : null}
    </Svg>
    <Row y={Y[0]} o={p1} a="a fixed set" code="enum" sub="you know every kind" subO={S.ease('enum', 14, 20)} />
    <Row y={Y[1]} o={p2} a="one kind per list" code="<T: Draw>" sub="every call settled in advance" subO={S.ease('settle', 14)} />
    <Row y={Y[2]} o={p3} a="mixed, and open" code="Box<dyn Draw>" sub="a small lookup on each call" subO={S.ease('pay', 14)} />
  </>);
};

// ------------------------------------------------------------------ S0802 Each in its own way
export const S0802: React.FC = () => {
  const S = useS();
  const aside = S.ease('ask', 28), rise = S.ease('ask', 34, 6);
  const XS = [560, 940, 1320], OX = 1680, PY = 900;
  const kinds = ['Button', 'TextField', 'SelectBox'] as const;
  const dip = S.on('line', 6) ? Math.sin(Math.PI * cl01((S.f - S.at('line', 6)) / 16)) : 0;
  const answer = S.ease('own', 16), lamp = S.ease('own', 24, 24);
  return (<>
    <Hall floor={720} front={890} light={0.75} o={rise} pools={[...XS.map(x => ({x, y: 820, r: 220, o: 0.5 + 0.5 * answer})), {x: OX, y: 820, r: 200, o: lamp}]} />
    <H at="is" color={C.gold}>Each in its own way</H>
    <Ideas x={lerp(660, 80, aside)} y={lerp(380, 200, aside)} s={lerp(1.5, 0.7, aside)} v={[S.on('data') ? S.sp('data') : 0, S.on('priv') ? S.sp('priv') : 0, S.on('none') ? S.sp('none') : 0]} o={S.ease('is', 12)} />
    <Svg>
      <g transform={`translate(0,${(1 - rise) * 320})`} opacity={rise}>
        {kinds.map((k, i) => <g key={k} transform={`translate(${XS[i]},${PY}) scale(${1 + 0.05 * Math.sin(Math.PI * cl01((S.f - S.at('own')) / 12))}) translate(${-XS[i]},${-PY})`}>
          <Player x={XS[i]} y={PY} s={0.85} c={KIND[k].c} inst={KIND[k].inst} hair={KIND[k].hair} bun={i === 1} />
        </g>)}
        <Stand x={OX} y={PY + 6} s={0.95} lamp={lamp} dark={0.4 * (1 - lamp)} />
        {kinds.map((k, i) => <Control key={k} kind={k} x={XS[i] - 130} y={430} w={260} p={answer} f={S.f} />)}
      </g>
      {S.on('line') ? <Baton x={640} y={1040 + 18 * dip} s={0.62} rot={-20 + 24 * dip} arm={420} o={S.ease('line', 10)} /> : null}
    </Svg>
    {S.on('ask') ? <div style={{position: 'absolute', left: 0, top: 210, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700}}>
      <span style={{color: C.dim, textDecoration: S.on('ask', 40) ? 'line-through' : 'none', opacity: S.ease('ask', 10)}}>what are you?</span>
      <span style={{color: C.gold, marginLeft: 30, opacity: S.ease('ask', 12, 40)}}>what can you do?</span>
    </div> : null}
    {S.on('line') ? <Ln x={960 - LOOP_CALL.length * 0.3 * 32} y={932} t={LOOP_CALL} s={32} bg o={S.ease('line', 10)} /> : null}
  </>);
};
