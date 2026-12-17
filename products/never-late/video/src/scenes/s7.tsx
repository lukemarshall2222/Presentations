// Scenes for section 7: Messages between Partitions (S7-1 … S7-3)
import React from 'react';
import {C, rgba, useS, In, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Draw, Lane, Up, Blk, Hull, range, lerp, clamp01, mix, txt, bump} from '../motifs';

// ---------------------------------------------------------------- S7-1: a pass-through port that takes copies, not hand-offs
export const F24: React.FC = () => {
  const S = useS();
  const PX = 800, PY = 360, PW = 320, PH = 170;
  const slotX = (k: number) => PX + 22 + k * 72;
  // how many cards sit in the port: copies arrive from "copies" to "full,", then the sand side draws them out
  const sends = ['10.24s', '11.60s', '12.60s', '13.68s'];
  const draws = ['17.76s', '18.30s', '18.70s', '19.05s'];
  let n = 0;
  sends.forEach(k => { if (S.on(k)) n++; });
  draws.forEach(k => { if (S.on(k)) n--; });
  const lastSend = [...sends].reverse().find(k => S.on(k));
  const sendP = lastSend && !S.on('16.24s') ? S.ease(lastSend, 10) : 1;
  const refused = S.on('15.24s') ? S.ease('15.24s', 20) : 0;
  const lastDraw = [...draws].reverse().find(k => S.on(k));
  const drawP = lastDraw ? S.ease(lastDraw, 10) : 1;
  const tools = S.ease('33.36s', 18);
  return (
    <>
      <Svg>
        <Hull x={100} y={250} w={660} h={400} c={C.sky} o={S.lin('1.36s', 10)} fill={0.07} />
        <Hull x={1160} y={250} w={660} h={400} c={C.sand} o={S.lin('1.36s', 10)} fill={0.07} />
        {S.on('5.20s') ? <g opacity={S.lin('5.20s', 10)}>
          <rect x={760} y={250} width={400} height={400} fill={rgba(C.hull, 0.06)} />
          <rect x={PX} y={PY} width={PW} height={PH} rx={16} fill={C.bg} stroke={C.copper} strokeWidth={8} />
        </g> : null}
        {S.on('6.20s') ? range(0, 4).map(k => <rect key={k} x={slotX(k)} y={PY + 30} width={60} height={110} rx={8} fill="none" stroke={rgba(C.copper, 0.6)} strokeWidth={2.5} strokeDasharray="6 5" opacity={S.lin('6.20s', 8, k * 2)} />) : null}
        {/* the cards in the port */}
        {range(0, Math.max(0, n)).map(k => {
          const isNew = k === n - 1 && !S.on('16.24s');
          const x = isNew ? lerp(560, slotX(k), sendP) : S.on('17.76s') ? lerp(slotX(k + 1), slotX(k), drawP) : slotX(k);
          return <rect key={k} x={x + 6} y={PY + 40} width={48} height={90} rx={6} fill={C.sky} />;
        })}
        {/* the drawn card, leaving to the sand side */}
        {S.on('17.76s') && drawP < 1 ? <rect x={lerp(slotX(0), 1260 + (draws.filter(k => S.on(k)).length - 1) * 70, drawP) + 6} y={PY + 40} width={48} height={90} rx={6} fill={C.sky} /> : null}
        {/* cards the sand side has drawn out */}
        {range(0, draws.filter(k => S.on(k)).length - (lastDraw && drawP < 1 ? 1 : 0)).map(k => <rect key={'r' + k} x={1260 + k * 70 + 6} y={PY + 40} width={48} height={90} rx={6} fill={C.sky} />)}
        {/* the refused copy */}
        {refused > 0 && refused < 1 ? <rect x={lerp(slotX(3) + 60, 560, refused)} y={PY + 40} width={48} height={90} rx={6} fill={C.sky} stroke={C.red} strokeWidth={4} /> : null}
        {/* the sender's own card stays put */}
        {S.on('10.24s') ? <rect x={500} y={PY + 40} width={48} height={90} rx={6} fill={C.sky} opacity={S.lin('10.24s', 6)} /> : null}
        {/* sky Task lane: never a gap */}
        {S.on('11.84s') ? <g opacity={S.lin('11.84s', 10)}>
          <Lane x0={260} x1={740} y={800} label="control" c={C.sky} mono s={26} />
          <Blk x1={260} x2={lerp(260, 740, S.ease('11.84s', 120))} y={800} h={36} c={C.sky} />
        </g> : null}
        {/* hand tools that stop at the frame */}
        {tools > 0 ? [0, 1].map(k => {
          const x0 = k ? 1560 : 360, x1 = k ? PX + PW + 14 : PX - 14;
          const x = lerp(x0, x1, tools);
          return <g key={k} transform={`translate(${x},${PY + PH / 2}) scale(${k ? -1 : 1},1)`}>
            <path d="M-80,0 L0,0" stroke={C.slate} strokeWidth={10} strokeLinecap="round" />
            <path d="M0,-18 a18,18 0 1 1 0,36 l-8,-10 l0,-16 Z" fill="none" stroke={C.slate} strokeWidth={6} />
          </g>;
        }) : null}
      </Svg>
      <Lb at="1.36s" x={130} y={270} s={30} c={C.sky}>part0</Lb>
      <Lb at="1.36s" x={1190} y={270} s={30} c={C.sand}>part1</Lb>
      <Lb at="5.20s" x={PX + PW / 2} w={400} center y={PY - 60} s={30} c={C.copper}>Endpoint</Lb>
      <Illus x={PX + 70} y={PY + PH + 140} at="5.20s" />
      <Lb at="8.48s" x={PX + PW / 2} w={500} center y={200} s={26} c={C.copper}>storage owned by the kernel</Lb>
      <Lb at="10.24s" x={440} y={PY + 150} s={24} c={C.dim}>the original stays</Lb>
      <Lb at="13.68s" x={PX + PW / 2} w={200} center y={PY + PH + 10} s={26} c={C.amber} out="16.24s">full</Lb>
      <Lb at="15.24s" x={420} y={PY - 40} s={28} c={C.red} mono out="20.24s">Err(full)</Lb>
      <Lb at="19.28s" x={1260} y={PY + 150} s={28} c={C.sand} mono out="26.32s">None</Lb>
      {([['capacity', '20.80s'], ['payload', '22.24s'], ['ops', '23.36s']] as [string, string][]).map(([t, k], i) => (
        <In key={t} at={k} x={PX - 40 + i * 140} y={PY + PH + 30} from="up"><span style={{display: 'inline-block', padding: '4px 12px', borderRadius: 8, border: `2px solid ${C.copper}`, background: rgba(C.copper, 0.12), ...txt(24, 700, C.text, true)}}>{t}</span></In>
      ))}
      <In at="26.32s" x={560} y={860} w={800} from="pop">
        <div style={{borderRadius: 14, border: `3px solid ${C.sky}`, background: rgba(C.sky, 0.1), padding: '14px 24px', ...txt(32, 700, C.text), textAlign: 'center'}}><span style={{...txt(32, 800, C.sky, true)}}>Plain</span>: Copy · no pointers · every bit pattern valid</div>
      </In>
      <Lb at="33.36s" x={1260} w={700} center y={740} s={30} c={C.text}>neither side can corrupt the box</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S7-2: the global loop casting one projection on each role's wall
const GProj: React.FC<{x: number; y: number; o: number; mirror?: boolean; s?: number}> = ({x, y, o, mirror, s = 1}) => {
  // a small image of the loop: L → (Req) → · → (Rep) → back to L; L → (Stop) → end. Sends solid, receives hollow.
  const send = (k: 'req' | 'rep' | 'stop') => (k === 'rep') === !!mirror;
  const head = (x2: number, y2: number, ang: number, solid: boolean) => <polygon points="0,0 -16,-8 -16,8" transform={`translate(${x2},${y2}) rotate(${ang})`} fill={solid ? C.text : C.bg} stroke={C.text} strokeWidth={2.5} />;
  return (
    <g opacity={o} transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={0} r={24} fill="none" stroke={C.text} strokeWidth={3} />
      <Tx x={0} y={9} s={24} c={C.text}>L</Tx>
      <line x1={20} y1={14} x2={130} y2={86} stroke={C.text} strokeWidth={3} strokeDasharray={send('req') ? undefined : '6 5'} />{head(130, 86, 33, send('req'))}
      <circle cx={150} cy={98} r={10} fill={C.text} />
      <path d="M150,110 Q120,190 10,30" fill="none" stroke={C.text} strokeWidth={3} strokeDasharray={send('rep') ? undefined : '6 5'} />{head(12, 32, -122, send('rep'))}
      <line x1={-18} y1={16} x2={-100} y2={96} stroke={C.text} strokeWidth={3} strokeDasharray={send('stop') ? undefined : '6 5'} />{head(-100, 96, 136, send('stop'))}
      <Tx x={-120} y={132} s={24} c={C.dim}>end</Tx>
    </g>
  );
};
export const F25: React.FC = () => {
  const S = useS();
  const GX = 960, GY = 300;
  const light = S.ease('15.76s', 20);
  const one = S.ease('32.32s', 16);
  return (
    <>
      <Lb at="0.48s" x={100} y={140} s={44} c={C.text} wt={800}>a Protocol: a contract about order</Lb>
      <Svg>
        {light > 0 ? <ellipse cx={GX} cy={GY + 160} rx={360} ry={260} fill={rgba(C.text, 0.05 * light)} /> : null}
        {S.on('3.52s') ? <g opacity={S.lin('3.52s', 10)}><circle cx={GX} cy={GY} r={40} fill={rgba(C.lilac, 0.12)} stroke={C.lilac} strokeWidth={4} /><Tx x={GX} y={GY + 12} s={34} c={C.lilac}>L</Tx></g> : null}
        <Arrow x1={GX + 30} y1={GY + 30} x2={GX + 170} y2={GY + 180} at="8.32s" color={C.text} w={4} />
        {S.on('8.32s') ? <circle cx={GX + 190} cy={GY + 200} r={14} fill={C.text} opacity={S.lin('8.32s', 8, 8)} /> : null}
        <Arrow x1={GX + 180} y1={GY + 220} x2={GX + 46} y2={GY + 12} at="10.40s" color={C.text} w={4} bend={-120} />
        <Arrow x1={GX - 30} y1={GY + 30} x2={GX - 170} y2={GY + 180} at="12.48s" color={C.text} w={4} />
        {S.on('14.08s') ? <g opacity={S.lin('14.08s', 8)}><rect x={GX - 250} y={GY + 190} width={110} height={52} rx={26} fill="none" stroke={C.dim} strokeWidth={3} /><Tx x={GX - 195} y={GY + 226} s={28} c={C.dim}>end</Tx></g> : null}
        {/* walls */}
        {S.on('15.76s') ? <g opacity={light}>
          <rect x={80} y={250} width={400} height={520} rx={20} fill={rgba(C.panel2, 0.7)} stroke={C.hull} strokeWidth={3} />
          <rect x={1440} y={250} width={400} height={520} rx={20} fill={rgba(C.panel2, 0.7)} stroke={C.hull} strokeWidth={3} />
        </g> : null}
        <GProj x={290} y={360} o={S.lin('18.40s', 14)} s={1.1} />
        <GProj x={1650} y={360} o={S.lin('24.40s', 14)} s={1.1} mirror />
        {/* channels between the walls */}
        {S.on('30.40s') ? [0, 1].map(k => {
          const y = 820 + k * 70;
          const slots = Math.round(lerp(4, 1, one));
          return <g key={k} opacity={S.lin('30.40s', 10)}>
            <Arrow x1={k ? 1440 : 480} y1={y} x2={k ? 480 : 1440} y2={y} at="30.40s" color={C.text} w={4} />
            {range(0, slots).map(i => <rect key={i} x={930 + (i - (slots - 1) / 2) * 70 - 26} y={y - 26} width={52} height={52} rx={8} fill={C.bg} stroke={C.copper} strokeWidth={4} />)}
          </g>;
        }) : null}
        {S.on('27.52s') ? <line x1={GX - 250} y1={GY + 300} x2={lerp(GX - 250, GX + 250, S.ease('27.52s', 12))} y2={GY + 300} stroke={C.green} strokeWidth={5} /> : null}
      </Svg>
      <Lb at="8.32s" x={GX + 120} y={GY + 40} s={28} c={C.text} mono>Req(u32): a → b</Lb>
      <Lb at="9.44s" x={GX + 120} y={GY + 240} s={28} c={C.text} mono>Rep(u32): b → a</Lb>
      <Lb at="12.48s" x={GX - 430} y={GY + 40} s={28} c={C.text} mono>Stop(): a → b</Lb>
      <Lb at="15.76s" x={100} y={270} s={30} c={C.text}>role a</Lb>
      <Lb at="15.76s" x={1460} y={270} s={30} c={C.text}>role b</Lb>
      <Lb at="18.40s" x={100} y={560} s={24} c={C.lilac} mono wrap w={360}>rec L.b!{'{'}Req(u32).b?{'{'}Rep(u32).L{'}'}, Stop().end{'}'}</Lb>
      <Lb at="18.40s" x={100} y={700} s={24} c={C.dim}>sends solid · receives hollow</Lb>
      <Lb at="24.40s" x={1460} y={560} s={26} c={C.dim} wrap w={360}>the mirror image: sends and receives swapped</Lb>
      <Lb at="27.52s" x={GX} w={500} center y={GY + 312} s={30} c={C.green}>can't deadlock</Lb>
      <Lb at="32.32s" x={GX} w={700} center y={GY + 640} s={28} c={C.copper}>one message in flight each way</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S7-3: a state token swallowed by its method, the next one handed out
const Tok: React.FC<{x: number; y: number; t: string; c?: string; o?: number; r?: number}> = ({x, y, t, c = C.lilac, o = 1, r = 40}) => o > 0 ? (
  <g opacity={o}><circle cx={x} cy={y} r={r} fill={rgba(c, 0.2)} stroke={c} strokeWidth={4} /><Tx x={x} y={y + 10} s={28} c={C.text} mono>{t}</Tx></g>
) : null;
export const F26: React.FC = () => {
  const S = useS();
  const A = {x: 240, y: 260, w: 520, h: 260}, B = {x: 1060, y: 260, w: 520, h: 200};
  const sockY = (k: number) => A.y + 110 + k * 80;
  // S0 → send_req socket, out comes S1, which goes into try_recv, out come Rep and a fresh S0
  const in1 = S.ease('16.48s', 16);
  const out1 = S.ease('18.72s', 20);
  const in2 = S.ease('21.84s', 16);
  const out2 = S.ease('24.00s', 16);
  const plug = S.ease('25.52s', 18);
  return (
    <>
      <Lb at="2.16s" x={100} y={140} s={40} c={C.text} wt={800}>typestate: one Rust type per protocol state</Lb>
      <Svg>
        {/* the two state types, with their method sockets on the right edge */}
        {S.on('5.76s') ? <g opacity={S.lin('5.76s', 10)}>
          <rect x={A.x} y={A.y} width={A.w} height={A.h} rx={18} fill={rgba(C.panel2, 0.9)} stroke={C.lilac} strokeWidth={3} />
          <rect x={B.x} y={B.y} width={B.w} height={B.h} rx={18} fill={rgba(C.panel2, 0.9)} stroke={C.lilac} strokeWidth={3} />
        </g> : null}
        {([['send_req', '10.72s', 0], ['send_stop', '11.92s', 1]] as [string, string, number][]).map(([t, k, i]) => S.on('7.20s') ? <g key={t} opacity={S.lin('7.20s', 8)}>
          <rect x={A.x + A.w - 24} y={sockY(i) - 28} width={48} height={56} rx={10} fill={C.bg} stroke={S.on(k) ? C.lilac : C.line} strokeWidth={4} />
        </g> : null)}
        {S.on('14.32s') ? <rect x={B.x + B.w - 24} y={B.y + 110 - 28} width={48} height={56} rx={10} fill={C.bg} stroke={C.lilac} strokeWidth={4} opacity={S.lin('14.32s', 8)} /> : null}
        {/* the tokens */}
        <Tok x={lerp(A.x - 70, A.x + A.w, in1)} y={lerp(A.y + 60, sockY(0), in1)} t="S0" o={S.lin('5.76s', 8) * (1 - clamp01(in1 * 3 - 2))} />
        {out1 > 0 ? <Tok x={lerp(A.x + A.w + 60, in2 > 0 ? B.x + B.w : B.x - 70, in2 > 0 ? in2 : out1)} y={lerp(sockY(0), B.y + 110, in2 > 0 ? in2 : out1 * 0.5)} t="S1" o={1 - clamp01(in2 * 3 - 2)} /> : null}
        {out2 > 0 ? <g>
          <Tok x={B.x + B.w + 60 + 60 * out2} y={B.y + 60} t="S0" o={out2} />
          <rect x={B.x + B.w + 40 + 60 * out2} y={B.y + 120} width={90} height={56} rx={10} fill={rgba(C.sky, 0.2)} stroke={C.sky} strokeWidth={3} opacity={out2} />
          <Tx x={B.x + B.w + 85 + 60 * out2} y={B.y + 158} s={26} c={C.text} mono o={out2}>Rep</Tx>
        </g> : null}
        {/* the misuse: a try_recv plug aimed at an S0 token that has no socket for it */}
        {S.on('25.52s') ? <g opacity={S.lin('25.52s', 8)}>
          <Tok x={620} y={700} t="S0" />
          <g transform={`translate(${lerp(140, 380, plug)},700)`}>
            <rect x={0} y={-26} width={150} height={52} rx={10} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={3} />
            <Tx x={75} y={9} s={24} c={C.text} mono>try_recv</Tx>
          </g>
        </g> : null}
        {/* more roles, a chain, a gate */}
        {S.on('36.00s') ? <g opacity={S.lin('36.00s', 8)}>
          <Tok x={1180} y={700} t="a" r={34} /><Tok x={1380} y={700} t="b" r={34} /><Tok x={1580} y={700} t="c" r={34} />
        </g> : null}
        {S.on('38.16s') ? <Draw d="M1146,760 Q1280,820 1380,760 Q1480,700 1614,760" p={S.ease('38.16s', 16)} c={C.amber} w={5} /> : null}
        {S.on('41.24s') ? <path d="M1380,666 Q1480,590 1580,666" fill="none" stroke={C.lilac} strokeWidth={4} strokeDasharray="8 6" opacity={S.lin('41.24s', 6)} /> : null}
      </Svg>
      <Lb at="5.76s" x={A.x + 24} y={A.y + 20} s={32} c={C.lilac} mono>state 0</Lb>
      <Lb at="5.76s" x={B.x + 24} y={B.y + 20} s={32} c={C.lilac} mono>state 1</Lb>
      <Lb at="10.72s" x={A.x + 24} y={sockY(0) - 20} s={30} c={C.text} mono>send_req</Lb>
      <Lb at="11.92s" x={A.x + 24} y={sockY(1) - 20} s={30} c={C.text} mono>send_stop</Lb>
      <Lb at="14.32s" x={B.x + 24} y={B.y + 90} s={30} c={C.text} mono>try_recv</Lb>
      <Lb at="16.48s" x={A.x} y={A.y + A.h + 20} s={26} c={C.dim} out="25.52s">each method consumes its state and returns the next</Lb>
      <Lb at="27.60s" x={140} y={780} s={28} c={C.red}>no method <span style={{fontFamily: 'JetBrains Mono'}}>try_recv</span> on the state-0 type</Lb>
      <Lb at="32.08s" x={140} y={850} s={32} c={C.text}>wrong message, wrong time: doesn't compile</Lb>
      <Lb at="36.00s" x={1140} y={600} s={26} c={C.dim}>more roles</Lb>
      <Lb at="38.16s" x={1200} y={800} s={26} c={C.amber}>end-to-end deadline</Lb>
      <Lb at="41.24s" x={1450} y={570} s={26} c={C.lilac} mono>after =</Lb>
    </>
  );
};
