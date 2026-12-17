// Scenes for section 4: Recursive exec functions
import React from 'react';
import {C, MONO, FONT, rgba, useS, H, Svg, Ring} from '../kit';
import {CodeCard, Contract, Ln} from '../verus';
import {Illus} from '../fx';
import {Strip, Abs, txt, mono, lerp, cl01, PTag, Switch, Ask, MBox, colX, lineY} from '../motifs';

export const REC: Ln[] = [
  {t: 'fn rec_triangle(n: u32) -> (sum: u32)', m: 'e'},
  {t: '    requires', m: 's'},
  {t: '        triangle(n as nat) <= u32::MAX,', m: 's'},
  {t: '    ensures', m: 's'},
  {t: '        sum == triangle(n as nat),', m: 's'},
  {t: '    decreases n,', m: 's'},
  {t: '{', m: 'e'},
  {t: '    if n == 0 {', m: 'e'},
  {t: '        0', m: 'e'},
  {t: '    } else {', m: 'e'},
  {t: '        n + rec_triangle(n - 1)', m: 'e'},
  {t: '    }', m: 'e'},
  {t: '}', m: 'e'},
];
export const TAIL: Ln[] = [
  {t: 'fn tail_triangle(n: u32, idx: u32, sum: &mut u32)', m: 'e'},
  {t: '    requires', m: 's'},
  {t: '        idx <= n,', m: 's'},
  {t: '        *old(sum) == triangle(idx as nat),', m: 's'},
  {t: '        triangle(n as nat) <= u32::MAX,', m: 's'},
  {t: '    ensures', m: 's'},
  {t: '        *final(sum) == triangle(n as nat),', m: 's'},
  {t: '    decreases n - idx,', m: 's'},
  {t: '{', m: 'e'},
  {t: '    if idx < n {', m: 'e'},
  {t: '        let idx = idx + 1;', m: 'e'},
  {t: '        *sum = *sum + idx;', m: 'e'},
  {t: '        tail_triangle(n, idx, sum);', m: 'e'},
  {t: '    }', m: 'e'},
  {t: '}', m: 'e'},
];
const lnT = (l: Ln) => (typeof l === 'string' ? l : l.t);

/** Animation S4-1: a weightlifting rack rated at u32::MAX; the requires row as a judge's light. */
export const F08: React.FC = () => {
  const S = useS();
  const lines = REC.map((l, i) => (i === 1 || i === 2 ? {...(l as object), at: '20.7s'} : l)) as Ln[];
  const load = S.on('s2') ? 0 : ['15.0s', '15.4s', '15.8s', '16.2s', '16.6s', '17.0s'].reduce((a, k) => a + S.ease(k, 8), 0) * (1 - S.ease('19.5s', 12));
  const off = S.ease('19.5s', 12);
  const bend = S.on('17.1s') ? S.ease('17.1s', 12) * (1 - off) : 0;
  const plates = S.on('19.5s') ? Math.round(6 * (1 - off)) : Math.round(load);
  const judge = S.on('20.7s');
  const lightC = S.on('25.6s') ? '#ffffff' : C.red;
  const small = S.ease('31.6s', 14);
  const RX = 1440, RW = 380, BY = 470;
  const barY = (x: number) => BY + bend * 34 * (1 - Math.pow((x - (RX + RW / 2)) / (RW / 2), 2)) * 0 + bend * 34 * Math.pow((x - (RX + RW / 2)) / (RW / 2), 2);
  return (
    <>
      <H color={C.blue}>First try: rec_triangle</H>
      <CodeCard x={100} y={250} w={660} s={24} gut lines={lines}
        marks={[{at: '11.0s', out: 's2', line: 11, a: 8, b: 31}]} />
      <Contract x={800} y={250} w={560} s={24} sig="fn rec_triangle(n: u32) -> (sum: u32)"
        req={S.on('20.7s') ? [{t: 'triangle(n as nat) <= u32::MAX', at: '20.7s'}] : []} ens={[{t: 'sum == triangle(n as nat)'}]} litTop="20.7s" />
      <Svg>
        {/* the rack */}
        {[RX + 120, RX + RW - 120].map((x, i) => (
          <g key={i}>
            <rect x={x - 12} y={BY - 40} width={24} height={330} rx={4} fill="#3a404d" stroke={C.slate} strokeWidth={2} />
            <path d={`M${x - 70},${BY + 290} L${x + 70},${BY + 290}`} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
            <path d={`M${x + 12},${BY + 6 + bend * 12} q22,0 22,-18`} fill="none" stroke={bend > 0.3 ? C.red : C.slate} strokeWidth={6} strokeLinecap="round" />
          </g>
        ))}
        <path d={`M${RX},${barY(RX)} Q${RX + RW / 2},${BY - bend * 30} ${RX + RW},${barY(RX + RW)}`} fill="none" stroke="#c9ced8" strokeWidth={10} strokeLinecap="round" />
        {Array.from({length: plates}, (_, i) => (
          <g key={i}>
            <rect x={RX + 6 + i * 16} y={barY(RX) - 52 + bend * 20} width={12} height={104} rx={3} fill={C.blue} opacity={0.9} />
            <rect x={RX + RW - 18 - i * 16} y={barY(RX) - 52 + bend * 20} width={12} height={104} rx={3} fill={C.blue} opacity={0.9} />
          </g>
        ))}
        {small > 0 ? (
          <g opacity={small}>
            <rect x={RX + 14} y={BY - 26} width={14} height={52} rx={3} fill={C.green} />
            <rect x={RX + RW - 28} y={BY - 26} width={14} height={52} rx={3} fill={C.green} />
            <text x={RX + RW / 2} y={BY - 26} textAnchor="middle" fill={C.green} fontFamily={MONO} fontSize={30} fontWeight={700}>55</text>
          </g>
        ) : null}
        {judge ? (
          <g opacity={S.lin('20.7s', 10)}>
            <circle cx={RX + RW / 2} cy={BY - 120} r={24} fill={lightC} style={{filter: `drop-shadow(0 0 14px ${lightC})`}} />
            <text x={RX + RW / 2 + 40} y={BY - 112} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>judge</text>
          </g>
        ) : null}
      </Svg>
      <Abs x={RX - 20} y={BY + 306} w={RW + 40} style={{textAlign: 'center'}}><span style={mono(24, C.slate, 700)}>u32 · rated 4 294 967 295</span></Abs>
      {S.on('15.0s') && !S.on('s2') ? <Abs x={RX - 60} y={BY + 350} w={RW + 80} o={S.lin('15.0s', 8)} style={{textAlign: 'center'}}><div style={txt(24, 600, C.dim)}>for example n = 100 000:</div><div style={mono(24, C.red, 700)}>triangle = 5 000 050 000</div></Abs> : null}
      {S.on('20.7s') ? <Abs x={RX - 60} y={BY - 220} w={RW + 80} o={S.lin('20.7s', 10)} style={{textAlign: 'center'}}><span style={txt(24, 600, C.dim)}>checks the total before any plate goes on</span></Abs> : null}
      <Illus x={RX + 60} y={BY + 440} t="rack: illustration" at={4} />
      <CodeCard x={800} y={640} w={560} s={22} at="s3" gut lines={[
        {t: 'assert(triangle(10) == 55) by {', m: 'p'}, {t: '    reveal_with_fuel(triangle, 11);', m: 'p'}, {t: '}', m: 'p'}, {t: 'let t = rec_triangle(10);', m: 'e'}, {t: 'assert(t == 55);', m: 'p'},
      ]} hl={[{at: '31.6s', a: 4, b: 5, c: C.green}]} />
      <Strip w={660} items={[
        {at: '11.0s', until: '27.2s', err: 'possible arithmetic underflow/overflow', src: '        n + rec_triangle(n - 1)', caret: [8, 23], results: [2, 1]},
        {at: '27.2s', results: [3, 0]},
      ]} />
    </>
  );
};

/** Animation S4-2: paper fact tags unfold and drop down the call stack; sums rise under them. */
export const F09: React.FC = () => {
  const S = useS();
  const SX = 100, SW = 560, SH = 52, sy = (k: number) => 262 + (10 - k) * 66;
  const TX = 700;
  const unf = S.ease('13.7s', 14);
  const tear = S.ease('18.6s', 16);
  const dropT = (k: number) => (k === 10 ? '6.2s' : k === 9 ? '18.6s' : S.at('21.5s') + (8 - k) * 8);
  const sumAt = (k: number) => S.at('26.4s') + k * 6;
  const vals = [0, 1, 3, 6, 10, 15, 21, 28, 36, 45, 55];
  const one = S.on('31.3s');
  return (
    <>
      <H color={C.blue}>Facts passed down the stack</H>
      {Array.from({length: 11}, (_, i) => 10 - i).map(k => {
        const y = sy(k);
        const sum = S.on(sumAt(k));
        return (
          <React.Fragment key={k}>
            <Abs x={SX} y={y} w={SW} h={SH} o={S.lin(k * 2, 8)} style={{boxSizing: 'border-box', borderRadius: 10, background: rgba(C.blue, k === 10 ? 0.2 : 0.1), border: `2px solid ${rgba(C.blue, 0.6)}`, display: 'flex', alignItems: 'center', padding: '0 18px', justifyContent: 'space-between'}}>
              <span style={mono(26, C.text, 600)}>{`rec_triangle(${k})`}</span>
              {sum ? <span style={{...mono(28, C.gold, 700), opacity: S.lin(sumAt(k), 6)}}>{k === 0 ? '0' : `${k} + ${vals[k - 1]} = ${vals[k]}`}</span> : null}
            </Abs>
            {(() => {
              const at = dropT(k);
              if (!S.on(at)) return null;
              const p = S.ease(at, 10);
              const lit = S.lin(sumAt(k), 6, 4);
              const isTop = k === 10;
              const hide = isTop && unf > 0 && tear < 1 ? 1 - Math.abs(unf - 0) * (1 - tear) : 1;
              return (
                <>
                  <PTag x={TX} y={y + 8 - (1 - p) * 50} t={`triangle(${k}) <= u32::MAX`} o={p * (isTop ? (S.on('13.7s') && !S.on('19.4s') ? 0.25 : 1) : 1) * hide} fold={1 - p} lit={lit} dashed={one && !isTop} />
                  {one ? <Abs x={TX + 400} y={y + 12} o={S.lin('31.3s', 10)}><span style={txt(24, 700, isTop ? C.text : C.dim)}>{isTop ? 'given' : 'derived'}</span></Abs> : null}
                </>
              );
            })()}
          </React.Fragment>
        );
      })}
      {/* the unfolding of the top tag */}
      {unf > 0 && !S.on('20.1s') ? (
        <>
          <MBox x={1240} y={sy(10) + 4} o={unf} c={C.teal} t="10 +" s={28} />
          <MBox x={lerp(1360, 1360, tear)} y={lerp(sy(10) + 4, sy(9) + 4, tear)} o={unf} c={C.teal} t={tear > 0.5 ? 'triangle(9) <= u32::MAX' : 'triangle(9)'} s={28} />
          <Abs x={1240} y={sy(10) - 52} o={unf}><span style={txt(24, 600, C.dim)}>one unfolding: <span style={{fontFamily: MONO, color: C.text}}>triangle(10) == 10 + triangle(9)</span></span></Abs>
        </>
      ) : null}
      {S.on('3.5s') ? <Abs x={1240} y={560} w={600} o={S.lin('3.5s', 10)}><span style={txt(30, 700, C.text)}>Why does one precondition cover every addition?</span></Abs> : null}
      {S.on('20.9s') ? <Abs x={1240} y={680} w={600} o={S.lin('20.9s', 10)}><span style={txt(28, 600, C.dim)}>facts pass <span style={{color: C.teal}}>down</span> the stack</span></Abs> : null}
      {S.on('26.4s') ? <Abs x={1240} y={740} w={600} o={S.lin('26.4s', 10)}><span style={txt(28, 600, C.dim)}>sums come back <span style={{color: C.gold}}>up</span>, each under its fact</span></Abs> : null}
      {S.on('30.0s') ? <Abs x={1240} y={840} w={600} o={S.lin('30.0s', 10)}><span style={txt(36, 800, C.text)}>Ten additions, one precondition.</span></Abs> : null}
      <Illus x={1240} y={950} t="paper tags: illustration" at="6.2s" />
    </>
  );
};

/** Animation S4-3: the termination switch and the always-on bolt; old and final snapshots of *sum. */
export const F10: React.FC = () => {
  const S = useS();
  const p1o = 1 - S.lin('s3', 12);
  const sw = 1 - S.ease('9.1s', 10);
  const soft = S.lin('13.2s', 12);
  const errC = soft > 0.5 ? C.amber : C.red;
  const drawer = S.ease('5.0s', 16);
  const old = S.ease('25.7s', 14), fin = S.ease('28.4s', 14), ret = S.ease('31.6s', 18);
  const MX = 100, MY = 260, s = 24;
  const sumCol = 'fn mut_triangle(n: u32, sum: &mut u32)'.indexOf('sum');
  const boxX = 1300, boxY = 300;
  return (
    <>
      <H color={C.blue}>A lint, and &mut</H>
      {p1o > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: p1o}}>
          <CodeCard x={100} y={250} w={660} s={24} gut lines={[...REC.slice(0, 5), {...(REC[5] as object), out: '1.8s'} as Ln, {t: '{ … }', m: 'e'}]} />
          {S.on('1.8s') ? <Abs x={160 + 520 * S.ease('1.8s', 16)} y={lineY(250, 24, 6)} o={1 - S.lin('1.8s', 16, 10)}><span style={mono(24, C.violet, 600)}>decreases n,</span></Abs> : null}
          {S.on('3.3s') ? (
            <Abs x={100} y={540} w={1720} o={S.lin('3.3s', 10)}>
              <div style={{position: 'relative', zIndex: 2, boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(errC, 0.7)}`, padding: '12px 18px'}}>
                <div style={mono(24, C.text, 700)}><span style={{color: errC}}>error</span>: recursive function must have a `decreases` clause</div>
                <div style={mono(24, '#c9ced8', 500)}><span style={{color: C.blue}}>{'   | '}</span>fn rec_triangle(n: u32) -{'>'} (sum: u32)</div>
                <div style={mono(24, errC, 700)}><span style={{color: C.blue}}>{'   | '}</span>{soft > 0.5 ? '~'.repeat(37) : '^'.repeat(37)}</div>
              </div>
              {drawer > 0 ? (
                <div style={{position: 'relative', zIndex: 1, marginTop: -6, marginLeft: 20, marginRight: 20, transform: `translateY(${(drawer - 1) * 80}px)`, opacity: drawer, boxSizing: 'border-box', borderRadius: '0 0 12px 12px', background: '#1d2129', border: `2px solid ${C.line}`, padding: '14px 18px'}}>
                  <div style={mono(22, '#c9ced8', 500)}>= <span style={{color: C.teal, fontWeight: 700}}>help</span>: to disable this check, use `#[verifier::exec_allows_no_decreases_clause]` on the function</div>
                  <div style={{position: 'relative', height: 52}}><Switch x={0} y={10} on={sw} /></div>
                </div>
              ) : null}
            </Abs>
          ) : null}
          {S.on('13.2s') ? <Abs x={600} y={830} o={S.lin('13.2s', 10)}><span style={txt(30, 700, C.amber)}>exec code: termination is a lint</span></Abs> : null}
          {S.on('16.0s') ? [['spec fn', C.violet], ['proof fn', C.teal]].map(([t, c], i) => (
            <Abs key={t} x={820 + i * 500} y={280} w={460} o={S.lin('16.0s', 10, i * 4)} style={{boxSizing: 'border-box', borderRadius: 16, background: rgba(c, 0.12), border: `3px solid ${c}`, padding: '16px 22px'}}>
              <div style={mono(28, c, 700)}>{t}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10}}>
                <svg width={34} height={44}><path d="M20,0 L4,24 L16,24 L12,44 L30,16 L18,16 Z" fill={C.gold} /></svg>
                <span style={txt(26, 700, C.text)}>termination: always on</span>
              </div>
            </Abs>
          )) : null}
        </div>
      ) : null}
      {S.on('s3') ? (
        <>
          <CodeCard x={MX} y={MY} w={960} s={s} at="s3" gut lines={[
            {t: 'fn mut_triangle(n: u32, sum: &mut u32)', m: 'e'}, {t: '    requires', m: 's'}, {t: '        triangle(n as nat) <= u32::MAX,', m: 's'}, {t: '    ensures', m: 's'},
            {t: '        *final(sum) == triangle(n as nat),', m: 's'}, {t: '    decreases n,', m: 's'}, {t: '{', m: 'e'}, {t: '    if n == 0 {', m: 'e'}, {t: '        *sum = 0;', m: 'e'}, {t: '    } else {', m: 'e'},
            {t: '        mut_triangle(n - 1, sum);', m: 'e'}, {t: '        *sum = *sum + n;', m: 'e'}, {t: '    }', m: 'e'}, {t: '}', m: 'e'},
          ]} marks={[{at: '22.0s', line: 1, a: sumCol, b: sumCol + 3, c: C.gold}, {at: '28.4s', line: 5, a: 9, b: 19, c: C.gold}]} />
          <Svg>
            <path d={`M${colX(MX, s, sumCol + 1)},${lineY(MY, s, 1) - 2} C${colX(MX, s, sumCol + 1)},${MY - 70} ${boxX - 120},${boxY + 40} ${boxX - 8},${boxY + 40}`} fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('22.0s', 16)} />
          </Svg>
          {S.on('22.0s') ? <MBox x={boxX} y={boxY} o={S.lin('22.0s', 10, 10)} c={C.blue} t="*sum" s={36} /> : null}
          {S.on('22.0s') ? <Abs x={boxX + 140} y={boxY + 12} o={S.lin('22.0s', 10, 10)}><span style={txt(24, 600, C.dim)}>outside the function</span></Abs> : null}
          {[{p: old, t: '*old(sum)', cap: 'at entry', x: 1110, k: 0}, {p: fin, t: '*final(sum)', cap: 'at exit', x: 1440, k: 1}].map(sn => {
            if (sn.p <= 0) return null;
            const r = sn.k === 1 ? ret : 0;
            const x = lerp(lerp(boxX, sn.x, sn.p), colX(MX, s, 39), r);
            const y = lerp(lerp(boxY, 460, sn.p), lineY(MY, s, 1), r);
            if (r > 0.6) return <div key={sn.t} style={{position: 'absolute', left: x, top: y - 2, opacity: cl01((r - 0.6) * 4), padding: '0 8px', borderRadius: 6, background: rgba(C.gold, 0.18), border: `2px solid ${C.gold}`, ...mono(24, C.gold, 700)}}>{'→ *final(sum)'}</div>;
            return (
              <div key={sn.t} style={{position: 'absolute', left: x, top: y, opacity: 1 - cl01((r - 0.4) * 5), transform: `rotate(${lerp(sn.k ? 3 : -3, 0, r)}deg) scale(${lerp(1, 0.6, r)})`, transformOrigin: 'left top', padding: '12px 12px 6px', background: '#f3efe6', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', zIndex: 3}}>
                <div style={{width: 260, height: 110, background: '#1b1f27', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(30, C.gold, 700)}}>{sn.t}</div>
                <div style={{...txt(26, 700, '#2a2d35'), textAlign: 'center', marginTop: 4}}>{sn.cap}</div>
              </div>
            );
          })}
          {S.on('31.6s') ? <Abs x={1110} y={700} w={700} o={S.lin('31.6s', 10, 10)}><span style={txt(28, 600, C.dim)}>the final value is treated like a <span style={{color: C.text}}>return value</span></span></Abs> : null}
          <Illus x={1110} y={650} t="snapshots: illustration" at="25.7s" />
        </>
      ) : null}
      <Strip w={960} items={[{at: '33.1s', ok: 'verified'}]} />
    </>
  );
};

/** Animation S4-4 (pause 1): rec_triangle and tail_triangle side by side; call and add tiles swap. */
export const F11: React.FC = () => {
  const S = useS();
  const s = 22, LX = 100, RX = 770, Y = 260;
  const idx = S.on('7.8s') ? Math.min(2, Math.floor((S.f - S.at('7.8s')) / 12)) : null;
  const same = S.lin('11.0s', 10);
  const tiles = S.lin('s2', 12);
  const swap = S.ease('21.5s', 18);
  const crack = S.on('32.2s');
  const ly = (y: number, i: number) => lineY(y, s, i) + s * 0.72;
  const recBody = REC.map((l, i) => (i >= 6 ? {...(l as object), dim: 's2'} : l)) as Ln[];
  const tailBody = TAIL.map((l, i) => (i >= 8 ? {...(l as object), dim: 's2'} : l)) as Ln[];
  const tile = (x: number, y: number, t: string, c: string, red = false) => (
    <div style={{position: 'absolute', left: x, top: y, width: 150, height: 40, boxSizing: 'border-box', borderRadius: 10, background: rgba(red ? C.red : c, 0.18), border: `3px solid ${red ? C.red : c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 800, C.text)}}>
      {t}
      {red ? <svg width={150} height={40} style={{position: 'absolute', left: 0, top: 0}}><path d="M70,0 L80,14 L66,22 L84,40" fill="none" stroke={C.red} strokeWidth={3} /></svg> : null}
    </div>
  );
  const TY = 784;
  const callY = lerp(TY, TY + 46, swap), addY = lerp(TY + 46, TY, swap), arcX = Math.sin(Math.PI * swap) * 60;
  return (
    <>
      <H color={C.blue}>Your turn: add first</H>
      <CodeCard x={LX} y={Y} w={620} s={s} gut lines={recBody} hl={[{at: '11.0s', a: 3, b: 3, c: C.gold}]} />
      <CodeCard x={RX} y={Y} w={720} s={s} gut lines={tailBody} hl={[{at: '11.0s', a: 5, b: 5, c: C.gold}]} marks={[{at: '35.5s', line: 12, a: 15, b: 25}]} />
      {same > 0 ? (
        <Svg>
          <path d={`M${LX + 600},${ly(Y, 3)} C${LX + 650},${ly(Y, 3)} ${RX - 40},${ly(Y, 5)} ${RX - 6},${ly(Y, 5)}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={same} />
          <circle cx={LX + 600} cy={ly(Y, 3)} r={6} fill={C.gold} opacity={same} /><circle cx={RX - 6} cy={ly(Y, 5)} r={6} fill={C.gold} opacity={same} />
        </Svg>
      ) : null}
      {idx !== null ? (
        <Abs x={1530} y={420} w={180} o={S.lin('7.8s', 8)} style={{textAlign: 'center', padding: '10px 0', borderRadius: 14, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.1)}}>
          <div style={mono(26, C.dim, 600)}>idx</div>
          <div style={mono(56, C.text, 700)}>{idx}</div>
        </Abs>
      ) : null}
      {tiles > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: tiles}}>
          {tile(LX + 40, TY, 'call', C.blue)}{tile(LX + 40, TY + 46, 'add', C.gold)}
          <div style={{position: 'absolute', left: LX + 210, top: TY + 26, whiteSpace: 'nowrap', ...txt(24, 600, C.dim)}}>recurse, then add</div>
          {tile(RX + 40 + arcX, callY, 'call', C.blue)}{tile(RX + 40 - arcX, addY, 'add', C.gold, crack)}
          {S.on('21.5s') ? <div style={{position: 'absolute', left: RX + 210, top: TY + 26, whiteSpace: 'nowrap', opacity: S.lin('21.5s', 10), ...txt(24, 600, C.dim)}}>add, then recurse</div> : null}
        </div>
      ) : null}
      <Illus x={1530} y={600} t="tiles: illustration" at="s2" />
      <Ask at="s3" out="s4" y={896} w={1300}>Same precondition as the version that verified. Does this one verify?</Ask>
      <Ring x={1760} y={160} />
      <Strip x={1210} w={620} items={[{at: '35.5s', err: 'possible arithmetic underflow/overflow', src: '        *sum = *sum + idx;', caret: [15, 10], results: [2, 1]}]} />
    </>
  );
};

/** Animation S4-5: two stacks; the left has its tags, the right holds one folded tag and empty sockets. */
export const F12: React.FC = () => {
  const S = useS();
  const sy = (k: number) => 300 + (10 - k) * 54;
  const vals = [0, 1, 3, 6, 10, 15, 21, 28, 36, 45, 55];
  const ban = S.ease('23.4s', 14);
  const handK = S.on('14.5s') ? Math.min(10, (S.f - S.at('14.5s')) / 7) : -1;
  return (
    <>
      <H color={C.blue}>Sums before facts</H>
      <Abs x={100} y={240}><span style={mono(28, C.blue, 700)}>rec_triangle(10)</span></Abs>
      <Abs x={1000} y={240}><span style={mono(28, C.blue, 700)}>tail_triangle</span></Abs>
      {Array.from({length: 11}, (_, i) => 10 - i).map(k => {
        const y = sy(k);
        const tagAt = S.at('3.4s') + (10 - k) * 3;
        const sumAt = S.at('5.3s') + k * 3;
        const tryAt = S.at('10.0s') + (10 - k) * 5;
        const rk = 10 - k; // the right stack, top to bottom: idx 0 … 10
        return (
          <React.Fragment key={k}>
            <Abs x={100} y={y} w={300} h={46} style={{boxSizing: 'border-box', borderRadius: 8, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.55)}`, display: 'flex', alignItems: 'center', padding: '0 14px', justifyContent: 'space-between'}}>
              <span style={mono(24, C.text, 600)}>{`rec_triangle(${k})`}</span>
              {S.on(sumAt) ? <span style={{...mono(24, C.gold, 700), opacity: S.lin(sumAt, 5)}}>{vals[k]}</span> : null}
            </Abs>
            {S.on(tagAt) ? <PTag x={420} y={y + 4 - (1 - S.ease(tagAt, 8)) * 30} t={`triangle(${k}) <= u32::MAX`} s={22} o={S.lin(tagAt, 6)} lit={S.lin(sumAt, 5)} /> : null}
            <Abs x={1000} y={y} w={230} h={46} style={{boxSizing: 'border-box', borderRadius: 8, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.55)}`, display: 'flex', alignItems: 'center', padding: '0 14px'}}>
              <span style={mono(24, C.text, 600)}>{`idx = ${rk}`}</span>
            </Abs>
            {S.on(tryAt) && rk < 10 ? <Abs x={1250} y={y + 6} o={S.lin(tryAt, 6)}><span style={mono(24, C.gold, 700)}>*sum + idx</span></Abs> : null}
            {S.on('18.4s') && rk < 10 ? <Abs x={1410} y={y + 2} o={S.lin('18.4s', 8, rk)}><span style={txt(30, 800, C.amber)}>?</span></Abs> : null}
            {ban > 0 && rk < 10 ? <div style={{position: 'absolute', left: 1450, top: y + 4, width: 70, height: 36, borderRadius: 8, border: `3px dashed ${C.gold}`, opacity: S.lin('23.4s', 8, 6 + rk)}} /> : null}
          </React.Fragment>
        );
      })}
      {handK >= 0 ? <PTag x={1560} y={sy(10 - handK) + 4} t="triangle(n) <= u32::MAX" s={22} fold={1} o={S.lin('14.5s', 6)} /> : null}
      {S.on('14.5s') ? <Abs x={1540} y={240} o={S.lin('14.5s', 8)}><span style={txt(24, 700, C.dim)}>held, never unfolded</span></Abs> : null}
      {ban > 0 ? (
        <Abs x={100} y={918} w={1720} o={ban} style={{boxSizing: 'border-box', textAlign: 'center', padding: '14px 20px', borderRadius: 14, background: rgba(C.gold, 0.14), border: `3px solid ${C.gold}`}}>
          <span style={txt(36, 800, C.text)}>needed: every partial sum ≤ the total</span>
        </Abs>
      ) : null}
      <Illus x={420} y={250} t="tags and sockets: illustration" at="3.4s" />
    </>
  );
};
void cl01;
