// Scenes for section 9: Messages, protocols and the API (S9-1 … S9-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Lock, EvCard, Badge, lerp, clamp01, bump, mix, txt} from '../motifs';

// ------------------------------------------------------------ S9-1: a queue that takes at the back and gives whole messages from the front
const QX = 560, QY = 400, SW = 260, SH = 130;
const Msg: React.FC<{x: number; y: number; c: string; t: string; o?: number; red?: boolean}> = ({x, y, c, t, o = 1, red}) => (
  <div style={{position: 'absolute', left: x, top: y, width: SW - 40, height: SH - 40, opacity: o, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${red ? C.red : c}`, background: rgba(red ? C.red : c, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6}}>
    {[0, 1, 2, 3].map(i => <div key={i} style={{width: 30, height: 34, borderRadius: 4, background: rgba(red ? C.red : c, 0.6)}} />)}
    <div style={{...txt(24, 700, C.text, true), marginLeft: 8}}>{t}</div>
  </div>
);
export const F40: React.FC = () => {
  const S = useS();
  const slot = (i: number) => QX + i * SW + 20;
  const sy = QY + 20;
  const p1Grey = S.on('15.68s') ? S.lin('15.68s', 12) : 0;
  const clear = S.on('18.08s') ? S.lin('18.08s', 10) : 0;
  // M1 already at the front (slot 2); M2 appended at the back (slot 1)
  const m2 = S.ease('4.48s', 18);
  const lift = S.ease('7.68s', 12), go = S.ease('9.20s', 18);
  const m1x = lerp(slot(2), 1590, go), m1y = sy - 40 * lift * (1 - go) + 0;
  const bounce = S.on('10.36s') ? clamp01((S.f - S.at('10.36s')) / 30) : 0;
  const bx = bounce < 0.5 ? lerp(140, QX - SW + 30, bounce * 2) : lerp(QX - SW + 30, 200, (bounce - 0.5) * 2);
  return (
    <>
      <H color={C.copper}>Endpoint services</H>
      {/* the two Partitions */}
      <In at="2.08s" x={100} y={370} w={300} h={190} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.sky}`, background: rgba(C.sky, 0.1), padding: '12px 18px', ...txt(30, 800, C.sky, true)}}>part0</div>
      </In>
      <In at="2.08s" x={1520} y={370} w={300} h={190} from="right">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${mix(C.sand, C.dim, p1Grey)}`, background: rgba(mix(C.sand, C.dim, p1Grey), 0.1), padding: '12px 18px', ...txt(30, 800, mix(C.sand, C.dim, p1Grey), true)}}>part1</div>
      </In>
      {S.on('15.68s') ? <Lb at="15.68s" x={1520} y={580} s={26} c={C.dim} wt={700}>stopped</Lb> : null}
      {/* the queue */}
      <In at="2.08s" d={6} x={QX} y={QY} w={SW * 3} h={SH} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.copper}`, background: rgba(C.copper, 0.08), display: 'flex'}}>
          {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: (i + 1) * SW - 2, top: 8, bottom: 8, width: 3, background: rgba(C.copper, 0.6)}} />)}
        </div>
      </In>
      <Lb at="2.08s" x={QX} y={QY - 50} s={24} c={C.dim} wt={700}>back</Lb>
      <Lb at="2.08s" x={QX + SW * 3 - 80} y={QY - 50} s={24} c={C.dim} wt={700}>front</Lb>
      <Lb at="2.08s" x={QX + 230} y={QY + SH + 20} s={26} c={C.copper} wt={700}>a Kernel-owned mailbox</Lb>
      {S.on('2.08s') && !S.on('9.20s', 18) ? <Msg x={m1x} y={m1y} c={C.sky} t="m1" o={S.lin('2.08s', 10)} /> : null}
      {S.on('9.20s', 18) && !S.on('15.68s') ? <Msg x={1590} y={sy} c={C.sky} t="m1" /> : null}
      {S.on('4.48s') && clear < 1 ? <Msg x={lerp(140, slot(1), m2)} y={sy} c={C.sky} t="m2" o={1 - clear} /> : null}
      {S.on('10.36s') && bounce < 1 ? <Msg x={bx} y={sy} c={C.sky} t="m3" red /> : null}
      {S.on('10.36s') ? <Lb at="10.36s" x={140} y={316} s={26} c={C.red} wt={700} out="14.64s">refused</Lb> : null}
      {/* faint outline of the earlier contents, matching cell for cell */}
      {S.on('12.28s') && !S.on('14.64s') ? (
        <div style={{position: 'absolute', left: QX, top: QY - 6, width: SW * 3, height: SH, opacity: S.lin('12.28s', 10) * 0.9}}>
          <div style={{position: 'absolute', left: SW + 14, top: 14, width: SW - 28, height: SH - 28, borderRadius: 10, border: `2.5px dashed ${C.text}`}} />
          <div style={{position: 'absolute', left: SW * 3 + 20, top: 30, ...txt(44, 800, C.green)}}>=</div>
        </div>
      ) : null}
      <Lb at="12.28s" x={QX} y={QY + SH + 70} s={26} c={C.text} wt={600} out="14.64s">every channel exactly as it was</Lb>
      <Lb at="18.08s" x={QX + 230} y={QY + SH + 70} s={26} c={C.dim} wt={700}>emptied</Lb>
      <In at="19.56s" x={100} y={590} from="pop"><Pill c={C.amber} s={26} mono>PeerChanged</Pill></In>
      <Svg>
        {S.on('19.56s') ? <g opacity={S.lin('19.56s', 8)}><line x1={380} y1={380} x2={380} y2={310} stroke={C.amber} strokeWidth={4} /><path d="M380,310 L430,325 L380,340 Z" fill={C.amber} /></g> : null}
      </Svg>
      <EvCard x={560} y={720} w={800} s={26} at="20.40s" ac="20.40s" ah="21.20s" aa="22.48s" claim="An accepted send appends at the back; an accepted receive delivers the oldest message whole; a refusal changes nothing; a stopped peer's channels are emptied and its peers told." how={['verus', 'lean']} assumes="the raw byte copy: Verus only" />
    </>
  );
};

// ------------------------------------------------------------ S9-2: one field template laid over both sides of the word
const WCELL = 21; // 32 cells
const FIELDS: {t: string; a: number; b: number; k: string}[] = [
  {t: 'endpoint', a: 0, b: 8, k: '12.08s'}, {t: 'role', a: 8, b: 12, k: '12.88s'}, {t: 'channel', a: 12, b: 20, k: '13.44s'},
];
const Word: React.FC<{x: number; y: number; lit: (k: string) => number; tpl: number}> = ({x, y, lit, tpl}) => (
  <g>
    {Array.from({length: 32}, (_, i) => <rect key={i} x={x + i * WCELL} y={y} width={WCELL - 3} height={46} rx={3} fill={rgba(C.text, 0.1)} stroke={rgba(C.text, 0.35)} strokeWidth={1.5} />)}
    {FIELDS.map(f => {
      const l = lit(f.k);
      return <rect key={f.t} x={x + f.a * WCELL - 3} y={y - 6 - (1 - tpl) * 60} width={(f.b - f.a) * WCELL + 3} height={58} rx={6} fill={rgba(C.lean, 0.25 * l)} stroke={C.lean} strokeWidth={3} opacity={tpl} />;
    })}
  </g>
);
export const F41: React.FC = () => {
  const S = useS();
  const tpl = S.on('8.32s') ? S.ease('8.32s', 14) : 0;
  const lit = (k: string) => (S.on(k) ? S.lin(k, 8) : 0);
  const LX = 100, RX = 1130, WY = 500;
  const trav = S.ease('5.20s', 22);
  const rep = S.on('16.76s') ? S.ease('16.76s', 30) : 0;
  return (
    <>
      <H color={C.lean}>One specification for both sides of a call</H>
      <In at="0.64s" x={LX} y={250} w={300} h={130} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.sky}`, background: rgba(C.sky, 0.1), padding: '12px 18px', ...txt(30, 800, C.text)}}>application<div style={{...txt(24, 600, C.sky)}}>a Partition</div></div>
      </In>
      <In at="0.64s" x={1500} y={250} w={320} h={130} from="right">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.copper}`, background: rgba(C.copper, 0.12), padding: '12px 18px', ...txt(30, 800, C.text)}}>Kernel</div>
      </In>
      <Svg>
        <Arrow x1={410} y1={315} x2={1490} y2={315} at="0.64s" color={C.dim} w={4} />
        {S.on('3.04s') ? <g opacity={S.lin('3.04s', 10)}><Word x={LX} y={WY} lit={lit} tpl={tpl} /></g> : null}
        {S.on('5.20s') ? <g transform={`translate(${lerp(0, RX - LX, trav)},0)`} opacity={trav < 1 ? 0.8 : 1}><Word x={LX} y={WY} lit={lit} tpl={tpl} /></g> : null}
        {/* reply code travelling back left, under the template */}
        {S.on('16.76s') ? <g transform={`translate(${lerp(RX, LX, rep)},0)`}>
          <rect x={0} y={WY + 120} width={8 * WCELL} height={46} rx={6} fill={rgba(C.copper, 0.3)} stroke={C.copper} strokeWidth={2.5} />
          <rect x={-3} y={WY + 114} width={8 * WCELL + 6} height={58} rx={6} fill="none" stroke={C.lean} strokeWidth={3} />
          <text x={4 * WCELL} y={WY + 152} textAnchor="middle" style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, fill: C.text}}>reply</text>
        </g> : null}
        {/* padlock on the call arrow, and the Lean bracket stopping partway */}
        {S.on('24.24s') ? <Lock x={950} y={315 - 40 * (1 - S.ease('24.24s', 10))} s={1.3} o={S.lin('24.24s', 8)} /> : null}
        {S.on('30.64s') ? <g><line x1={410} y1={350} x2={lerp(410, 1180, S.ease('30.64s', 18))} y2={350} stroke={C.lean} strokeWidth={6} strokeLinecap="round" />
          <line x1={410} y1={338} x2={410} y2={362} stroke={C.lean} strokeWidth={4} /></g> : null}
      </Svg>
      <Lb at="3.04s" x={LX} y={WY - 50} s={24} c={C.dim} wt={700}>request word, packed</Lb>
      <Lb at="5.20s" d={14} x={RX} y={WY - 50} s={24} c={C.dim} wt={700}>unpacked by the Kernel</Lb>
      <Illus x={LX + 420} y={WY - 50} t="field layout: illustrative" at="3.04s" />
      {FIELDS.map(f => (
        <React.Fragment key={f.t}>
          <Lb at={f.k} x={LX + f.a * WCELL} y={WY + 60} s={22} c={C.lean} wt={700}>{f.t}</Lb>
          <Lb at={f.k} x={RX + f.a * WCELL} y={WY + 60} s={22} c={C.lean} wt={700}>{f.t}</Lb>
        </React.Fragment>
      ))}
      <In at="8.32s" x={820} y={WY - 10} from="pop"><Pill c={C.lean} s={26} mono>svc_abi</Pill></In>
      <Lb at="8.32s" x={820} y={WY + 50} s={22} c={C.verus} wt={700} mono>rsk · 78 verified</Lb>
      <Lb at="16.76s" x={RX + 200} y={WY + 128} s={24} c={C.copper} wt={700} out="19.68s">the Kernel's code</Lb>
      {/* the address bar under the Kernel */}
      <Svg>
        {S.on('21.68s') ? <g opacity={S.lin('21.68s', 8)}>
          <rect x={1130} y={760} width={690} height={40} rx={6} fill={rgba(C.text, 0.08)} stroke={rgba(C.text, 0.4)} strokeWidth={2} />
          <rect x={1170} y={760} width={260} height={40} rx={6} fill={rgba(C.slate, 0.45)} />
          {S.on('22.96s') ? <g><circle cx={1300} cy={780 - 60 * (1 - S.ease('22.96s', 10))} r={10} fill={C.text} /></g> : null}
        </g> : null}
      </Svg>
      <Lb at="21.68s" x={1170} y={810} s={24} c={C.slate} wt={700}>flash</Lb>
      <Lb at="21.68s" x={1130} y={712} s={24} c={C.dim} wt={600}>where the call number is read from</Lb>
      <Lb at="22.96s" x={1450} y={810} s={26} c={C.green} wt={800}>✓ checked in flash</Lb>
      <Lb at="24.24s" x={760} y={250} s={24} c={C.trust} wt={700}>trusted: one run of the Kernel's handler</Lb>
      <Lb at="30.64s" x={410} y={374} s={24} c={C.lean} wt={700}>proved in Lean up to the Rust half</Lb>
      <div style={{position: 'absolute', left: 100, top: 760, display: 'flex', flexDirection: 'column', gap: 14, width: 920}}>
        {(['Shared::lock runs the closure once', 'an EasyDMA buffer\'s bytes are reachable only when no transfer holds it']).map((t, i) => S.on('31.20s', i * 6) ? (
          <div key={t} style={{opacity: S.lin('31.20s', 8, i * 6), borderRadius: 12, border: `2px solid ${rgba(C.verus, 0.6)}`, background: rgba(C.verus, 0.08), padding: '8px 16px', ...txt(24, 600, C.text)}}>{t}</div>
        ) : null)}
      </div>
    </>
  );
};

// ------------------------------------------------------------ S9-3: the reachable-configuration graph grown node by node, none stuck
const LL = [{t: 'alpha', x: 180}, {t: 'beta', x: 400}, {t: 'gamma', x: 620}];
const MSGS: [number, number, number, string][] = [[0, 1, 360, '3.28s'], [1, 2, 450, '4.20s'], [2, 0, 540, '5.12s']];
const NODES: [number, number][] = [[1000, 330], [1160, 260], [1160, 420], [1330, 230], [1330, 340], [1330, 470], [1500, 290], [1500, 420], [1660, 360], [1780, 360]];
const EDGES: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [5, 7], [4, 7], [6, 8], [7, 8], [8, 9]];
export const F42: React.FC = () => {
  const S = useS();
  const grow = S.on('8.96s') ? clamp01((S.f - S.at('8.96s')) / (S.at('11.60s') - S.at('8.96s'))) : 0;
  const shown = (i: number) => i === 0 ? S.on('8.00s') : grow * (NODES.length - 1) >= i - 0.01;
  const done = S.on('13.84s');
  return (
    <>
      <H color={C.checkers}>Protocols that cannot deadlock</H>
      <Svg>
        {LL.map((l, i) => (
          <G key={l.t} at="1.20s" d={i * 3}>
            <Tx x={l.x} y={300} s={28} c={C.text}>{l.t}</Tx>
            <line x1={l.x} y1={320} x2={l.x} y2={620} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
          </G>
        ))}
        {MSGS.map(([a, b, y, k], i) => <Arrow key={i} x1={LL[a].x} y1={y} x2={LL[b].x + (b > a ? -8 : 8)} y2={y} at={k} color={C.checkers} w={4} bend={Math.abs(b - a) > 1 ? 30 : 0} />)}
        {EDGES.map(([a, b], i) => shown(b) ? <Arrow key={i} x1={NODES[a][0] + 26} y1={NODES[a][1]} x2={NODES[b][0] - 28} y2={NODES[b][1]} at={0} color={rgba(C.checkers, 0.75)} w={3} dur={1} /> : null)}
        {NODES.map(([x, y], i) => shown(i) ? (
          <g key={i}>
            <circle cx={x} cy={y} r={22} fill={C.panel} stroke={done ? C.green : C.checkers} strokeWidth={3} />
            {i === 9 ? <circle cx={x} cy={y} r={13} fill="none" stroke={done ? C.green : C.checkers} strokeWidth={3} /> : null}
          </g>
        ) : null)}
      </Svg>
      {MSGS.map(([a, b, y, k], i) => <Lb key={i} at={k} x={Math.min(LL[a].x, LL[b].x) + 20} y={y - 40} s={22} c={C.checkers} wt={600} mono>{`m${i + 1}`}</Lb>)}
      <Illus x={120} y={650} t="protocol: for example" at="1.20s" />
      <Lb at="8.00s" x={960} y={366} s={24} c={C.dim} wt={600}>start</Lb>
      <In at="8.00s" x={930} y={600} from="up"><Pill c={C.checkers} s={24}>Protocol_Checker · every build</Pill></In>
      <Lb at="11.60s" x={1700} y={410} s={22} c={C.dim} wt={600}>end</Lb>
      <Lb at="13.84s" x={1340} y={610} s={26} c={C.green} wt={700} w={480} wrap>every configuration moves on, or ends: none deadlocked</Lb>
      <Illus x={1520} y={200} t="illustration" at="8.00s" />
      <EvCard x={560} y={720} w={800} s={26} at="14.92s" ac="14.92s" ah="16.64s" aa="19.44s" file="19.70s" tray={14} claim="A protocol the checker accepts has no reachable deadlock." how={['checker', 'verus', 'lean']} assumes="checked on every build" />
    </>
  );
};

// ------------------------------------------------------------ S9-4: six rule-breakers, each paired with a twin that compiles
const FIX: {code: string; err: string; twin: string; k: string}[] = [
  {code: 'r.enter(|a| r.enter(|b| …))', err: 'borrow error · E0499', twin: 'r.enter(|a| …)', k: '2.96s'},
  {code: 'let v = cs.lock(|x| &x.f);', err: 'reference escapes', twin: 'let v = cs.lock(|x| x.f);', k: '7.20s'},
  {code: 'ctx.resource::<Undeclared>()', err: 'undeclared Resource', twin: 'ctx.resource::<Declared>()', k: '9.52s'},
  {code: 'ch.recv()  // state: send', err: 'no such method in this state', twin: 'ch.send(m)', k: '11.44s'},
  {code: 'go(role); go(role);', err: 'value used after move', twin: 'go(role);', k: '14.56s'},
  {code: 'struct M { a: u8, b: u32 }', err: 'const assertion fails', twin: 'struct M { a: u32, b: u32 }', k: '17.60s'},
];
export const F43: React.FC = () => {
  const S = useS();
  const shrink = S.on('24.96s') ? S.ease('24.96s', 18) : 0;
  const pulse = S.on('19.20s') ? bump((S.f - S.at('19.20s')) / 16) : 0;
  return (
    <>
      <H color={C.text}>The type checker as a prover</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '100px 240px', transform: `scale(${lerp(1, 0.42, shrink)})`, opacity: 1 - shrink}}>
        {FIX.map((f, i) => {
          if (!S.on(f.k)) return null;
          const x = 100 + (i % 2) * 880, y = 240 + Math.floor(i / 2) * 230;
          const tw = S.on('22.08s', i * 3);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: x, top: y, width: 500, opacity: S.lin(f.k, 8), borderRadius: 12, background: '#0b0e13', border: `2px solid ${rgba(C.text, 0.3)}`, padding: '12px 16px', boxSizing: 'border-box'}}>
                <div style={{...txt(23, 600, C.text, true)}}>{f.code}</div>
                <div style={{marginTop: 14, borderTop: `3px solid ${C.red}`, paddingTop: 8, ...txt(24, 700, C.red), textShadow: pulse > 0 ? `0 0 ${12 * pulse}px ${C.red}` : 'none'}}>✗ {f.err}</div>
              </div>
              {tw ? (
                <div style={{position: 'absolute', left: x + 520, top: y, width: 320, opacity: S.lin('22.08s', 8, i * 3), borderRadius: 12, background: '#0b0e13', border: `2px solid ${rgba(C.green, 0.6)}`, padding: '12px 16px', boxSizing: 'border-box'}}>
                  <div style={{...txt(22, 600, C.text, true), whiteSpace: 'normal'}}>{f.twin}</div>
                  <div style={{marginTop: 10, ...txt(24, 800, C.green)}}>✓ compiles</div>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
      <Illus x={100} y={196} t="for example" at="2.96s" />
      <Lb at="19.20s" x={1240} y={196} s={24} c={C.dim} wt={600} out="24.96s">error kinds, not the compiler's wording</Lb>
      {/* the crate rack */}
      {S.on('24.96s') ? (
        <div style={{position: 'absolute', left: 100, top: 600, opacity: S.lin('24.96s', 10, 8)}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 66px)', gap: 10}}>
            {Array.from({length: 21}, (_, i) => <div key={i} style={{height: 48, borderRadius: 6, border: `2px solid ${C.copper}`, background: rgba(C.copper, 0.15)}} />)}
          </div>
          <div style={{marginTop: 14, ...txt(30, 800, C.text)}}>21 crates</div>
          <div style={{...txt(24, 600, C.dim)}}>every rule-breaker fails with its named error</div>
          <div style={{...txt(24, 600, C.dim)}}>every twin compiles</div>
        </div>
      ) : null}
      <EvCard x={1000} y={640} w={800} s={28} at="27.60s" ac="27.60s" ah="30.40s" claim="API misuse does not compile." how={['rule']} />
    </>
  );
};
