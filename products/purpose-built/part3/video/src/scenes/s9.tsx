// Scenes for section 9: Back to the sketches (S9-1, S9-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg, In} from '../kit';
import {Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Player, lerp, clamp01, mix} from '../motifs';

type K = string | number;
// S9-1: four overlays traced over one device in turn; an eraser
export const F30: React.FC = () => {
  const S = useS();
  const PX = 960, PY = 610;
  const win = (a: K, b?: K) => S.ease(a, 14) * (b === undefined ? 1 : 1 - S.ease(b, 14));
  const ctx = win('8.64s', 's2'), blk = win('15.92s', 's3'), org = win('23.12s', 's4'), lay = win('32.08s');
  const boxes: [string, string][] = [['processor', 'runs'], ['flash', 'stores'], ['DAC', 'sounds'], ['buttons', 'input']];
  const rub = S.on('22.00s') ? clamp01((S.f - S.at('22.00s')) / 10) : 0;
  const erase = S.on('40.76s') ? clamp01((S.f - S.at('40.76s')) / 12) : 0;
  const layers = ['application', 'audio', 'drivers', 'hardware'];
  return (
    <>
      <H color={C.blue} at={0}>Four sketches, four questions</H>
      <Lb at="4.32s" x={0} y={232} w={1920} s={36} c={C.text} center>sketches are cheap</Lb>
      <Lb at="7.44s" x={0} y={278} w={1920} s={28} c={C.dim} center>change the sketch before the code</Lb>
      <Svg>
        <Player x={PX} y={PY} s={2} c={C.slate} o={S.ease('2.00s', 14) * (S.on('8.64s') ? 0.45 : 1)} />
        {/* 1: context — the player's world */}
        {ctx > 0 ? <g opacity={ctx}>
          <Draw d={`M${PX - 140},${PY - 60} L560,470`} p={ctx} c={C.blue} w={3} len={500} />
          <rect x={410} y={420} width={150} height={100} rx={8} fill="none" stroke={C.blue} strokeWidth={3} />
          <Tx x={485} y={480} s={26} c={C.text}>PC</Tx>
          <Draw d={`M${PX - 140},${PY + 120} L560,780`} p={ctx} c={C.blue} w={3} len={500} />
          <rect x={410} y={740} width={150} height={80} rx={8} fill="none" stroke={C.blue} strokeWidth={3} />
          <Tx x={485} y={790} s={26} c={C.text}>charger</Tx>
          <Draw d={`M${PX + 140},${PY - 60} L1370,470`} p={ctx} c={C.blue} w={3} len={500} />
          <path d="M1380,500 q-10,-50 40,-50 q20,-40 70,-10 q50,-20 60,30 q40,10 20,50 z" fill="none" stroke={C.blue} strokeWidth={3} />
          <Tx x={1470} y={540} s={24} c={C.text}>network</Tx>
          {S.on('10.40s') ? <g transform={`translate(${PX},${lerp(260, 370, S.ease('10.40s', 12))})`}><path d="M0,0 C-18,-20 -18,-46 0,-46 C18,-46 18,-20 0,0 Z" fill={C.blue} /><circle cx={0} cy={-30} r={6} fill={C.bg} /></g> : null}
        </g> : null}
        {/* 2: block — generic boxes inside */}
        {blk > 0 ? <g opacity={blk}>
          {boxes.map(([n], i) => <rect key={n} x={PX - 110} y={PY - 190 + i * 96} width={220} height={66} rx={8} fill={C.bg} stroke={C.blue} strokeWidth={3} />)}
        </g> : null}
        {/* 3: organigram — bosses and what they boss */}
        {org > 0 ? <g opacity={org}>
          {[[PX - 160, 430, 'UI'], [PX + 160, 430, 'audio']].map(([x, y, n]) => <g key={n as string}><rect x={(x as number) - 90} y={(y as number) - 34} width={180} height={68} rx={10} fill={C.bg} stroke={C.rose} strokeWidth={3} /><Tx x={x as number} y={(y as number) + 10} s={28}>{n as string}</Tx></g>)}
          {[[PX - 300, 'display'], [PX, 'SPI bus'], [PX + 300, 'DAC']].map(([x, n]) => <g key={n as string}><rect x={(x as number) - 100} y={706} width={200} height={68} rx={10} fill={C.bg} stroke={C.slate} strokeWidth={3} /><Tx x={x as number} y={750} s={28}>{n as string}</Tx></g>)}
          {[[PX - 160, PX - 300], [PX - 160, PX], [PX + 160, PX], [PX + 160, PX + 300]].map(([a, b], i) => <Draw key={i} d={`M${a},464 L${b},700`} p={S.ease('24.80s', 14, i * 3)} c={C.rose} w={3} len={400} />)}
          {S.on('28.40s') ? <g opacity={S.ease('28.40s', 8)}>{Array.from({length: 8}, (_, k) => { const a = k * Math.PI / 4; return <line key={k} x1={PX + 14 * Math.cos(a)} y1={690 + 14 * Math.sin(a)} x2={PX + 34 * Math.cos(a)} y2={690 + 34 * Math.sin(a)} stroke={C.red} strokeWidth={4} />; })}</g> : null}
        </g> : null}
        {/* 4: layering — a small stack */}
        {lay > 0 ? <g opacity={lay}>
          {layers.map((n, i) => {
            const y = 420 + i * 100;
            const bulge = i === 1 ? S.ease('36.32s', 14) * 80 : 0;
            const cover = i === 0 ? S.ease('34.08s', 14) : 0;
            return <g key={n}>
              <rect x={PX - 200 - bulge} y={y + cover * 30} width={400 + 2 * bulge} height={80} rx={8} fill={C.bg} stroke={C.teal} strokeWidth={3} />
              <Tx x={PX} y={y + 50 + cover * 30} s={28}>{n}</Tx>
            </g>;
          })}
          {/* the eraser rubs out one line; it is drawn again */}
          {erase > 0 ? <g>
            <rect x={PX - 202} y={717} width={lerp(0, 404, clamp01(erase * 2))} height={6} fill={C.bg} opacity={1 - clamp01(erase * 2 - 1.2)} />
            <g transform={`translate(${lerp(PX - 220, PX + 220, clamp01(erase * 2))},700)`} opacity={1 - clamp01(erase * 2 - 1)}>
              <rect x={-30} y={-26} width={60} height={34} rx={6} fill={rgba(C.rose, 0.5)} stroke={C.rose} strokeWidth={3} transform="rotate(-20)" />
            </g>
          </g> : null}
        </g> : null}
      </Svg>
      {/* overlay labels */}
      {ctx > 0 ? <div style={{position: 'absolute', inset: 0, opacity: ctx}}>
        <Lb at="12.40s" x={1100} y={330} s={32} c={C.blue}>what are we building?</Lb>
        <Lb at="14.88s" x={1300} y={760} s={28} c={C.dim}>for talking requirements</Lb>
      </div> : null}
      {blk > 0 ? <div style={{position: 'absolute', inset: 0, opacity: blk}}>
        {boxes.map(([n, u], i) => (
          <div key={n}>
            <div style={{position: 'absolute', left: PX - 110, top: PY - 190 + i * 96 + 15, width: 220, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>{n}</div>
            {S.on('18.64s') ? <div style={{position: 'absolute', left: PX + 150, top: PY - 190 + i * 96 + 15, opacity: S.ease('18.64s', 10, i * 3), fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.blue}}>{u}</div> : null}
            {S.on('20.00s') ? <div style={{position: 'absolute', left: PX - 360, top: PY - 190 + i * 96 + 15, width: 220, textAlign: 'right', opacity: S.ease('20.00s', 10, i * 3) * (i === 1 ? (rub > 0 && rub < 1 ? 0.15 : 1) : 1), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim, clipPath: i === 1 && rub > 0 ? `inset(0 0 0 ${rub >= 1 ? 100 - 100 * S.ease('22.00s', 10, 10) : 100 * rub}%)` : undefined}}>chip: TBD</div> : null}
          </div>
        ))}
      </div> : null}
      {org > 0 ? <div style={{position: 'absolute', inset: 0, opacity: org}}>
        <Lb at="23.12s" x={PX - 600} y={330} s={30} c={C.rose}>who is bossing this component around?</Lb>
        <Lb at="30.56s" x={PX + 140} y={800} s={32} c={C.red}>weird bugs</Lb>
      </div> : null}
      {lay > 0 ? <div style={{position: 'absolute', inset: 0, opacity: lay}}>
        <Lb at="34.08s" x={PX + 300} y={430} s={28} c={C.teal}>what can be hidden?</Lb>
        <Lb at="36.32s" x={PX + 300} y={530} s={28} c={C.red}>grown too big?</Lb>
        <Lb at="40.76s" x={PX + 300} y={700} s={28} c={C.dim}>an eraser's worth</Lb>
      </div> : null}
      <Lb at="8.64s" x={100} y={900} s={28} c={C.blue} out="15.92s">1 · context diagram</Lb>
      <Lb at="15.92s" x={100} y={900} s={28} c={C.blue} out="23.12s">2 · block diagram</Lb>
      <Lb at="23.12s" x={100} y={900} s={28} c={C.rose} out="32.08s">3 · organigram</Lb>
      <Lb at="32.08s" x={100} y={900} s={28} c={C.teal}>4 · layering diagram</Lb>
      <Illus x={1700} y={980} t="sketch" at="8.64s" />
    </>
  );
};

// S9-2: a detail callout leading to a fresh sheet; a binder for the few that become documentation
export const F31: React.FC = () => {
  const S = useS();
  const knot = S.ease('4.12s', 40);
  const clear = S.ease('11.04s', 12);
  const fan = S.ease('14.64s', 18);
  const bind = S.ease('19.84s', 20);
  const edit = S.on('16.28s') ? clamp01(1 - Math.abs(S.f - S.at('16.28s') - 10) / 10) : 0;
  const sheet = (x: number, y: number, w: number, h: number, o = 1) => <rect x={x} y={y} width={w} height={h} rx={6} fill={C.panel} stroke={C.dim} strokeWidth={2.5} opacity={o} />;
  const plain: [number, number][] = [[160, 320], [160, 520], [560, 320], [560, 520]];
  return (
    <>
      <H color={C.blue} at={0}>Subsystems all the way down</H>
      <Svg>
        {/* sheets fanning out behind */}
        {fan > 0 ? [0, 1, 2].map(i => <g key={i} opacity={fan * (i === 2 ? 1 - bind : 1)} transform={`translate(${(i + 1) * 26 * fan},${(i + 1) * 20 * fan})`}>{sheet(100, 270, 720, 480)}</g>) : null}
        {fan > 0 ? [0, 1].map(i => <g key={'r' + i} opacity={fan * (i === 1 ? 1 - bind : 1)} transform={`translate(${(i + 1) * 26 * fan},${(i + 1) * 20 * fan})`}>{sheet(1000, 270, 800, 480)}</g>) : null}
        <g opacity={S.ease('1.20s', 14)}>
          {sheet(100, 270, 720, 480)}
          {plain.map(([x, y], i) => <rect key={i} x={x} y={y} width={180} height={90} rx={8} fill="none" stroke={C.blue} strokeWidth={3} />)}
          <rect x={360} y={420} width={220} height={110} rx={8} fill={rgba(C.blue, 0.12)} stroke={C.blue} strokeWidth={4} />
          {knot > 0 && clear < 1 ? <g opacity={1 - clear}>
            {Array.from({length: Math.round(knot * 14)}, (_, i) => <path key={i} d={`M${370 + (i * 37) % 200},${430 + (i * 23) % 90} q${20 - (i % 5) * 10},${30 - (i % 3) * 20} ${40 - (i % 4) * 25},${(i % 6) * 8 - 20}`} stroke={rgba(C.text, 0.6)} strokeWidth={2} fill="none" />)}
          </g> : null}
          {edit > 0 ? <rect x={96} y={266} width={728} height={488} rx={8} fill="none" stroke={C.gold} strokeWidth={4} opacity={edit} /> : null}
        </g>
        {S.on('8.16s') ? <g opacity={S.ease('8.16s', 10)}>
          <Draw d="M470,315 A160,160 0 1 1 469.9,315" p={S.ease('8.16s', 16)} c={C.gold} w={4} len={1100} />
        </g> : null}
        {S.on('9.60s') ? <Draw d="M620,420 C760,380 880,330 1000,330" p={S.ease('9.60s', 16)} c={C.gold} w={3} len={500} /> : null}
        {S.on('9.60s') ? <g opacity={S.ease('9.60s', 14, 6)}>
          {sheet(1000, 270, 800, 480)}
          {S.on('11.04s') ? <g opacity={S.ease('11.04s', 14)}>
            <rect x={1040} y={310} width={720} height={400} rx={12} fill={rgba(C.blue, 0.06)} stroke={C.blue} strokeWidth={4} />
            {['codec', 'buffer', 'DAC', 'amplifier'].map((n, i) => <g key={n}><rect x={1080 + i * 170} y={470} width={150} height={90} rx={8} fill="none" stroke={C.blue} strokeWidth={3} /><Tx x={1155 + i * 170} y={524} s={26}>{n}</Tx>{i < 3 ? <line x1={1230 + i * 170} y1={515} x2={1250 + i * 170} y2={515} stroke={C.blue} strokeWidth={3} /> : null}</g>)}
          </g> : null}
        </g> : null}
        {/* binder */}
        {bind > 0 ? <g opacity={bind}>
          {[0, 1].map(i => <rect key={i} x={330 + i * 14} y={850 - (1 - bind) * 70 + i * 8} width={360} height={110} rx={4} fill={C.panel} stroke={C.dim} strokeWidth={2} />)}
          <rect x={300} y={840} width={420} height={140} rx={14} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={4} />
          {[340, 380, 420].map(x => <circle key={x} cx={x} cy={866} r={8} fill="none" stroke={C.slate} strokeWidth={3} />)}
        </g> : null}
      </Svg>
      <Lb at="1.20s" x={380} y={445} w={180} s={32} c={C.text} center out="11.04s">Audio</Lb>
      <Lb at="11.04s" x={370} y={448} w={200} s={24} c={C.dim} center>see detail A</Lb>
      <Lb at="8.16s" x={410} y={650} s={28} c={C.gold}>detail A</Lb>
      <Lb at="11.04s" x={1060} y={330} s={36} c={C.blue}>Audio · detail A</Lb>
      <Illus x={1060} y={620} t="for example" at="11.04s" />
      <Lb at="19.84s" x={420} y={900} s={32} c={C.text}>documentation</Lb>
      <Lb at="22.36s" x={1000} y={820} s={30} c={C.dim}>the rest: for thinking and talking</Lb>
      <Lb at="28.00s" x={1000} y={930} s={30} c={C.text}>C4 model</Lb>
      <Lb at="29.52s" x={1180} y={930} s={30} c={C.text}>·  4+1 view model</Lb>
    </>
  );
};
