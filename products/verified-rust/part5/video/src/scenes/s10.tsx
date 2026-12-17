// Scenes for section 10: Functions as values
import React from 'react';
import {C, M, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Wall, Msg, At, Ask, Cap, Pill, tx, mn, lerp, clamp01} from '../motifs';

/** A function as a cartridge: a grey block with a printed label (its contract) or a blank one. */
const Cart: React.FC<{x: number; y: number; name?: string; rows?: React.ReactNode[]; w?: number; blank?: boolean; o?: number; style?: React.CSSProperties}> = ({x, y, name, rows = [], w = 360, blank, o = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, ...style}}>
    <div style={{position: 'relative', width: w, height: 190, borderRadius: '14px 14px 6px 6px', background: 'linear-gradient(180deg, #5a6070, #434855)', border: '3px solid #7a8090', boxSizing: 'border-box', padding: 12}}>
      <div style={{height: 150, borderRadius: 8, background: '#f3efe6', padding: '8px 12px', boxSizing: 'border-box', display: blank ? 'flex' : 'block', alignItems: 'center', justifyContent: 'center'}}>
        {blank ? <div style={tx(60, 800, '#8a8070')}>?</div> : (
          <>
            {name ? <div style={mn(26, '#16181d', 800)}>{name}</div> : null}
            {rows.map((r, i) => <div key={i} style={{...mn(22, '#16181d', 600), marginTop: 4}}>{r}</div>)}
          </>
        )}
      </div>
    </div>
    <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: -2}}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{width: 20, height: 14, background: '#c9a24a'}} />)}</div>
  </div>
);
const DOUBLE_ROWS = [<><span style={{color: '#1f8a7d', fontWeight: 800}}>requires</span> 0 &lt;= x &lt; 128</>, <><span style={{color: '#1f8a7d', fontWeight: 800}}>ensures</span> res == 2 * x</>];

// ---------------------------------------------------------------- F26 Your turn: pass a function
/** S10-1: double is a cartridge with its contract on the label; test pushes it into higher_order_fn's slot. */
export const F26: React.FC = () => {
  const S = useS();
  const push = S.ease('16.5s', 22);
  const slots = [['4.7s', 'Fn'], ['5.5s', 'FnMut'], ['6.8s', 'FnOnce']];
  const BX = 1160, BY = 640;
  return (
    <>
      <H color={C.amber}>Your turn: pass a function</H>
      <CodeCard x={100} y={250} w={860} s={24} gut lines={[
        {t: 'fn double(x: u8) -> (res: u8)', m: 'e'},
        {t: '    requires 0 <= x < 128,', m: 's'},
        {t: '    ensures res == 2 * x,', m: 's'},
        {t: '{', m: 'e'},
        {t: '    2 * x', m: 'e'},
        {t: '}', m: 'e'},
        {t: '', m: ''},
        {t: 'fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8) {', m: 'e'},
        {t: '    f(50)', m: 'e'},
        {t: '}', m: 'e'},
        {t: '', m: ''},
        {t: 'fn test() {', m: 'e'},
        {t: '    higher_order_fn(double);', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '10.4s', a: 2, b: 2, until: '14.5s'}, {at: '14.5s', a: 9, b: 9, until: '16.5s'}, {at: '16.5s', a: 13, b: 13, until: 's1'}, {at: 's2', a: 9, b: 9, c: C.red}]} />
      <Mark x={300} y={552} s={44} kind="bad" at="s2" />
      {/* the cartridge */}
      {S.on('3.4s') ? (
        <div style={{opacity: S.lin('3.4s', 10)}}>
          <Cart x={lerp(BX + 30, BX + 130, push)} y={lerp(360, BY - 120, push)} name="double" rows={DOUBLE_ROWS} w={400} style={{filter: S.on('10.4s') && !S.on('14.5s') ? `drop-shadow(0 0 12px ${C.gold})` : undefined}} />
        </div>
      ) : null}
      {/* higher_order_fn: a box with a slot */}
      {S.on('3.4s') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: 660, height: 240, borderRadius: 18, background: C.panel2, border: `3px solid ${C.blue}`, boxSizing: 'border-box', opacity: S.lin('3.4s', 10)}}>
          <div style={{position: 'absolute', left: 110, top: -14, width: 440, height: 26, borderRadius: 6, background: '#0b0c10', border: `2px solid ${C.blue}`}} />
          <div style={{position: 'absolute', left: 24, top: 30, ...mn(26, C.blue, 700)}}>higher_order_fn</div>
          <div style={{position: 'absolute', left: 24, top: 72, ...mn(24, C.dim, 600)}}>slot: impl Fn(u8) -&gt; u8</div>
          <div style={{position: 'absolute', left: 24, top: 140, padding: '6px 14px', borderRadius: 8, background: S.on('14.5s') ? rgba(C.gold, 0.25) : 'transparent', border: `2px solid ${S.on('14.5s') ? C.gold : C.line}`, ...mn(28, C.text, 700)}}>f(50)</div>
        </div>
      ) : null}
      {/* the three closure traits as slot shapes; Fn stays */}
      {slots.map(([k, t], i) => S.on(k) ? (
        <div key={t} style={{position: 'absolute', left: BX + 220 + i * 170, top: BY + 140, opacity: S.lin(k, 8) * (i > 0 ? 1 - S.lin('7.8s', 10) : 1)}}>
          <div style={{padding: '6px 14px', borderRadius: i === 0 ? 6 : i === 1 ? 18 : 2, border: `3px dashed ${C.teal}`, ...mn(24, C.teal, 700)}}>{t}</div>
        </div>
      ) : null)}
      <At at="16.5s" x={BX} y={BY - 330 + 0}><div style={tx(26, 700, C.gold)}>test passes double</div></At>
      <At at="3.4s" x={100} y={985}><Illus x={0} y={0} /></At>
      <Ask at="s1" out="s2">double accepts 50, and test passes double. Does this verify?</Ask>
      <Ring x={1760} y={160} />
      <Msg at="26.4s" x={100} y={780} w={1100} s={22} lines={[
        'error: Call to non-static function fails to satisfy `callee.requires(args)`',
        '14 |     f(50)',
        '   |     ^^^^^',
        'verification results:: 3 verified, 1 errors',
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- F27 Why: a blank card
/** S10-2: inside higher_order_fn, f's contract is a blank card; call_requires fills it; the obligation slip changes hands. */
export const F27: React.FC = () => {
  const S = useS();
  const n = S.on('s3') ? '200' : '50';
  const fan = ['double', 'triple', 'add_100', 'id'];
  const slipP = S.ease('33.5s', 24);
  const slipX = lerp(470, 640, slipP), slipY = lerp(370, 556, slipP);
  const bad = S.on('39.0s');
  return (
    <>
      <H color={C.blue}>Why: a blank card</H>
      <CodeCard x={100} y={250} w={860} s={24} gut lines={[
        {t: 'fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8)', m: 'e'},
        {t: '    requires', m: 's', at: '27.5s'},
        {t: `        call_requires(f, (${n},)),`, m: 's', at: '27.5s'},
        {t: '{', m: 'e'},
        {t: `    f(${n})`, m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '27.5s', a: 2, b: 3, until: '31.8s'}, {at: 's3', a: 3, b: 3, c: C.red}]} />
      <Mark x={300} y={S.on('27.5s') ? 395 : 324} s={40} at="31.8s" out="s3" />
      <CodeCard x={100} y={520} w={560} s={24} gut lines={[
        {t: 'fn test() {', m: 'e'},
        {t: '    higher_order_fn(double);', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '33.5s', a: 2, b: 2, c: bad ? C.red : C.gold}]} />
      <In at="33.5s" x={100} y={680} w={560}>
        <div style={{padding: '10px 16px', borderRadius: 10, background: '#f3efe6', ...mn(22, '#16181d', 600)}}><b>double</b>: <span style={{color: '#1f8a7d', fontWeight: 800}}>requires</span> 0 &lt;= x &lt; 128</div>
      </In>
      {/* the slip */}
      {S.on('27.5s') ? (
        <div style={{position: 'absolute', left: S.on('35.2s') ? 680 : slipX, top: S.on('35.2s') ? lerp(556, 684, S.ease('35.2s', 14)) : slipY, padding: '8px 14px', borderRadius: 6, background: bad ? rgba(C.red, 0.85) : '#fff7d6', border: `2px solid ${bad ? C.red : C.gold}`, ...mn(22, '#16181d', 700), transform: 'rotate(-3deg)', opacity: S.lin('27.5s', 10, 10), whiteSpace: 'nowrap'}}>show: f accepts {n}</div>
      ) : null}
      <Mark x={940} y={688} s={44} at="35.2s" out="s3" />
      {/* the fan of functions passing the slot */}
      <div style={{position: 'absolute', left: 1080, top: 250, width: 700, height: 28, borderRadius: 6, background: '#0b0c10', border: `2px solid ${C.blue}`}} />
      <div style={{position: 'absolute', left: 1080, top: 210, ...mn(24, C.blue, 700)}}>f: impl Fn(u8) -&gt; u8</div>
      {S.on('4.7s') && !S.on('9.8s') ? fan.map((t, i) => {
        const p = S.ease('4.7s', 20, i * 5);
        const rej = i === 0 || i === 2;
        return (
          <div key={t} style={{position: 'absolute', left: 1080 + i * 180, top: lerp(420, 300, p), width: 160, height: 110, borderRadius: 10, background: '#f3efe6', border: '3px solid #7a8090', opacity: p, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={mn(24, '#16181d', 700)}>{t}</div>
            {S.on('6.2s') ? <div style={{...mn(22, rej ? C.red : '#1f8a7d', 700), marginTop: 6}}>{rej ? '✗ 50' : '✓ 50'}</div> : null}
          </div>
        );
      }) : null}
      <At at="4.7s" x={1080} y={430} out="9.8s"><Illus x={0} y={0} t="for example" /></At>
      {/* the blank card */}
      {S.on('9.8s') ? (
        <div style={{position: 'absolute', left: 1080, top: 300, width: 700, height: 300, borderRadius: 14, background: '#f3efe6', boxSizing: 'border-box', padding: '20px 26px', opacity: S.lin('9.8s', 10)}}>
          <div style={{...tx(24, 800, '#6b5f45'), letterSpacing: 1, textTransform: 'uppercase'}}>f's contract, inside higher_order_fn</div>
          {!S.on('13.3s') ? <div style={{...tx(90, 800, '#b8ae98'), textAlign: 'center', marginTop: 20}}>?</div> : null}
          {S.on('13.3s') ? <div style={{...mn(28, '#16181d', 700), marginTop: 30, paddingBottom: 10, borderBottom: '2px solid #c9c2b2', opacity: S.lin('13.3s', 10)}}>call_requires(f, args)</div> : null}
          {S.on('13.3s') ? <div style={{...tx(24, 600, '#6b5f45'), marginTop: 4, opacity: S.lin('13.3s', 10, 6)}}>f may be called with these arguments</div> : null}
          {S.on('17.1s') ? <div style={{...mn(28, '#16181d', 700), marginTop: 18, paddingBottom: 10, borderBottom: '2px solid #c9c2b2', opacity: S.lin('17.1s', 10)}}>call_ensures(f, args, ret)</div> : null}
          {S.on('17.1s') ? <div style={{...tx(24, 600, '#6b5f45'), marginTop: 4, opacity: S.lin('17.1s', 10, 6)}}>ret is one value f might return</div> : null}
        </div>
      ) : null}
      {/* a one-element tuple */}
      {S.on('22.6s') ? (
        <div style={{position: 'absolute', left: 1080, top: 640, display: 'flex', alignItems: 'baseline', gap: 18, opacity: S.lin('22.6s', 10)}}>
          <div style={tx(28, 700, C.dim)}>arguments go in a tuple:</div>
          <div style={mn(64, C.text, 800)}>(50<span style={{color: S.on('24.7s') ? C.gold : C.text, textShadow: S.on('24.7s') ? `0 0 18px ${C.gold}` : undefined}}>,</span>)</div>
        </div>
      ) : null}
      <Msg at="39.0s" x={1030} y={760} w={800} s={22} lines={[
        'error: precondition not satisfied',
        '15 |         call_requires(f, (200,)),',
        '   |         ------------------------ failed precondition',
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- F28 What comes back
/** S10-3: a fan of possible outputs of f(50): even everywhere; only one is 100; then all converge. */
export const F28: React.FC = () => {
  const S = useS();
  const O = {x: 250, y: 600};
  const ends = [300, 450, 600, 750, 900];
  const evens = ['0', '42', '100', '18', '64'];
  const drift = ['7', '63', '100', '250', '1'];
  const conv = S.ease('26.0s', 26);
  const phase2 = S.on('s2');
  const label = (i: number) => {
    if (S.on('26.0s')) return '100';
    if (phase2) {
      if (i === 2) return S.on('20.5s') ? '100' : '';
      return S.on('23.2s') ? drift[i] : S.on('20.5s') ? '?' : '';
    }
    return S.on('4.1s') ? evens[i] : '';
  };
  const col = (i: number) => (S.on('26.0s') ? C.green : phase2 ? (i === 2 && S.on('20.5s') ? C.gold : C.slate) : S.on('6.1s') ? C.teal : C.slate);
  const EX = 820;
  return (
    <>
      <H color={C.blue}>What comes back</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {ends.map((y, i) => {
          const ty = lerp(y, O.y, conv);
          const p = S.ease(0, 20, 6 + i * 3);
          return <path key={i} d={`M${O.x},${O.y} Q${lerp((O.x + EX) / 2, EX - 120, conv)},${lerp((O.y + y) / 2, y, conv)} ${lerp(O.x, EX, p)},${lerp(O.y, ty, p)}`} fill="none" stroke={col(i)} strokeWidth={i === 2 && phase2 && S.on('20.5s') ? 7 : 5} opacity={phase2 && !S.on('26.0s') && i !== 2 && S.on('20.5s') ? 0.5 : 1} />;
        })}
        <circle cx={O.x} cy={O.y} r={14} fill={C.gold} />
      </svg>
      <div style={{position: 'absolute', left: O.x - 120, top: O.y + 26, ...mn(30, C.gold, 700)}}>f(50)</div>
      {ends.map((y, i) => {
        const t = label(i);
        if (!t) return null;
        const ty = lerp(y, O.y, conv);
        return <div key={i} style={{position: 'absolute', left: EX + 14, top: ty - 20 - (conv > 0.95 ? i * 0 : 0), ...mn(32, col(i), 800), opacity: conv > 0.95 && i !== 2 ? 0 : 1}}>{t}</div>;
      })}
      <At at="0.5s" x={100} y={985}><Illus x={0} y={0} t="illustration · example values" /></At>
      <CodeCard at="s1" out="s2" x={950} y={250} w={870} s={22} gut lines={[
        {t: 'fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8)', m: 'e'},
        {t: '    requires', m: 's'},
        {t: '        call_requires(f, (50,)),', m: 's'},
        {t: '        forall|x, y| call_ensures(f, x, y) ==> y % 2 == 0,', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        res % 2 == 0,', m: 's'},
      ]} hl={[{at: '9.6s', a: 6, b: 6, c: C.green}]} />
      <Mark x={1400} y={400} s={44} at="9.6s" out="s2" />
      <CodeCard at="11.0s" x={950} y={250} w={870} s={22} gut lines={[
        {t: 'fn apply_expect_100(f: impl Fn(u8) -> u8) -> (res: u8)', m: 'e'},
        {t: '    requires', m: 's'},
        {t: '        call_requires(f, (50,)),', m: 's'},
        {t: '        call_ensures(f, (50,), 100),', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        res == 100,', m: 's'},
      ]} hl={[{at: '16.2s', a: 6, b: 6, until: '18.0s'}, {at: '18.0s', a: 6, b: 6, c: C.red}]} />
      <Mark x={1400} y={400} s={44} kind="bad" at="18.0s" />
      <CodeCard at="s3" x={950} y={520} w={870} s={22} gut lines={[
        {t: 'fn apply_expect_100_ok(f: impl Fn(u8) -> u8) -> (res: u8)', m: 'e'},
        {t: '    requires', m: 's'},
        {t: '        call_requires(f, (50,)),', m: 's'},
        {t: '        forall|ret| call_ensures(f, (50,), ret) ==> ret == 100,', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        res == 100,', m: 's'},
      ]} hl={[{at: '26.0s', a: 4, b: 4, until: '29.3s'}, {at: '29.3s', a: 6, b: 6, c: C.green}]} />
      <Mark x={1400} y={670} s={44} at="29.3s" />
      <At at="20.5s" x={160} y={880} out="s3"><div style={tx(24, 700, C.gold)}>a possible answer, not the answer</div></At>
      {/* rule of thumb */}
      <div style={{position: 'absolute', left: 100, top: 900, display: 'flex', gap: 30}}>
        <In at="s4" x={0} y={0} w={560}><Pill c={C.gold} s={28}><span style={mn(28, C.gold, 700)}>call_requires</span>: as it is</Pill></In>
        <In at="s4" d={8} x={600} y={0} w={760}>
          <Pill c={C.gold} s={28}>
            <span style={{display: 'inline-block', transform: `translateX(${lerp(330, 0, S.ease('36.2s', 18))}px)`, ...mn(28, C.gold, 700)}}>call_ensures</span>
            <span style={{display: 'inline-block', transform: `translateX(${lerp(-220, 0, S.ease('36.2s', 18))}px)`, ...mn(28, C.text, 700), margin: '0 14px'}}>==&gt;</span>
            <span style={{...tx(28, 700, C.gold), opacity: S.lin('36.2s', 8, 18)}}>left of the arrow</span>
          </Pill>
        </In>
      </div>
    </>
  );
};

// ---------------------------------------------------------------- F29 vec_map
/** S10-4: a gate over every cell of the Vec; f's contract travels in through the gates and out into result. */
export const F29: React.FC = () => {
  const S = useS();
  const CX = 330, CW = 190, VY = 640, RY = 820;
  const vals = [0, 10, S.on('27.6s') ? 200 : 20];
  const gateOpen = (i: number) => (S.on('27.6s') && i === 2 ? 0 : S.ease('5.7s', 10, i * 8));
  const fall = (i: number, k: string) => S.ease(k, 14);
  const ks = ['22.3s', '23.0s', '23.6s'];
  const jStep = S.on('15.4s') ? Math.min(3, Math.floor((S.f - S.at('15.4s')) / 18)) : -1;
  const trav = S.ease('31.4s', 50);
  return (
    <>
      <H color={C.blue}>vec_map</H>
      <CodeCard x={100} y={250} w={1200} s={22} gut lines={[
        {t: 'fn vec_map<T, U>(v: &Vec<T>, f: impl Fn(T) -> U) -> (result: Vec<U>) where T: Copy,', m: 'e'},
        {t: '    requires', m: 's'},
        {t: '        forall|i| #![auto] 0 <= i < v.len() ==> call_requires(f, (v[i],)),', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        result.len() == v.len(),', m: 's'},
        {t: '        forall|i| 0 <= i < v.len() ==> call_ensures(f, (v[i],), #[trigger] result[i]),', m: 's'},
      ]} hl={[{at: 's1', a: 3, b: 3, until: 's2'}, {at: 's2', a: 5, b: 6, until: 's3'}]} />
      {/* v and its gates */}
      <At at="2.6s" x={CX - 100} y={VY + 20}><div style={mn(30, C.blue, 700)}>v</div></At>
      {S.on('2.6s') ? vals.map((v, i) => {
        const g = gateOpen(i);
        const red = S.on('27.6s') && i === 2;
        return (
          <div key={i} style={{opacity: S.lin('2.6s', 10)}}>
            <div style={{position: 'absolute', left: CX + i * CW, top: VY, width: CW - 40, height: 80, borderRadius: 10, border: `3px solid ${red ? C.red : C.blue}`, background: rgba(red ? C.red : C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, C.text, 700)}}>{v}</div>
            <div style={{position: 'absolute', left: CX + i * CW - 6, top: VY - 40, width: 10, height: 34, background: '#7a8090'}} />
            <div style={{position: 'absolute', left: CX + i * CW, top: VY - 36, width: 100, height: 10, borderRadius: 5, background: red ? C.red : g > 0.5 ? C.green : C.slate, transformOrigin: '0 50%', transform: `rotate(${-50 * g}deg)`}} />
          </div>
        );
      }) : null}
      {[0, 1, 2].map(i => <Mark key={i} x={CX + i * CW + CW - 70} y={VY - 70} s={32} at="5.7s" d={i * 8 + 6} out={i === 2 ? '27.6s' : undefined} />)}
      {/* result */}
      {S.on('9.4s') ? (
        <div style={{opacity: S.lin('9.4s', 10)}}>
          <div style={{position: 'absolute', left: CX - 170, top: RY + 22, ...mn(30, C.violet, 700)}}>result</div>
          {[0, 1, 2].map(i => {
            const done = S.on(ks[i], 14) && !(i === 2 && S.on('27.6s'));
            return <div key={i} style={{position: 'absolute', left: CX + i * CW, top: RY, width: CW - 40, height: 80, borderRadius: 10, border: `3px ${done ? 'solid' : 'dashed'} ${S.on('11.0s') ? C.gold : C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, C.text, 700)}}>{done ? [0, 20, 40][i] : ''}</div>;
          })}
        </div>
      ) : null}
      <Svg>{[0, 1, 2].map(i => <Arrow key={i} x1={CX + i * CW + 75} y1={VY + 86} x2={CX + i * CW + 75} y2={RY - 6} at="11.0s" d={i * 4} color={C.gold} w={4} />)}</Svg>
      {/* values falling through the gates */}
      {ks.map((k, i) => S.on(k) && fall(i, k) < 1 && !(S.on('27.6s')) ? <div key={k} style={{position: 'absolute', left: CX + i * CW + 50, top: lerp(VY - 10, RY + 20, fall(i, k)), ...mn(34, C.gold, 800)}}>{[0, 20, 40][i]}</div> : null)}
      {/* the loop wall and the invariant pill */}
      <Wall x={CX - 200} y={VY - 90} w={CW * 3 + 230} h={RY - VY + 180} at="s3" o={S.on('s4') ? 0.35 : 1} />
      {S.on('15.4s') && !S.on('s4') ? <div style={{position: 'absolute', left: lerp(20, CX - 150, S.ease('15.4s', 24)), top: VY - 110}}><Pill c={C.teal} s={22} mono solid>call_requires(f, (v[i],))</Pill></div> : null}
      {jStep >= 0 && !S.on('s4') ? <div style={{position: 'absolute', left: CX + Math.min(jStep, 3) * CW - 20, top: VY + 92, ...mn(28, C.gold, 800)}}>▲ j</div> : null}
      {/* the test, and its failure */}
      <CodeCard at="s4" x={1220} y={500} w={600} s={22} gut lines={[
        {t: 'let w = vec_map(&v, double);', m: 'e'},
        {t: 'assert(w[2] == 40);', m: 'p'},
      ]} hl={[{at: '25.4s', a: 2, b: 2, c: C.green, until: 's5'}]} />
      <Mark x={1580} y={545} s={40} at="25.4s" out="s5" />
      <Msg at="29.0s" x={1220} y={640} w={600} s={22} lines={[
        'error: precondition not satisfied',
        '20 | |             ),',
        '   | |_____________- failed precondition',
        '...',
        '51 |       let w = vec_map(&v, double);',
        '   |               ^^^^^^^^^^^^^^^^^^^',
      ]} />
      {/* f's card travels in through the gates and out into result */}
      {S.on('31.4s') && trav < 1 ? (
        <div style={{position: 'absolute', left: lerp(CX - 40, CX + 2 * CW, trav), top: trav < 0.5 ? lerp(VY - 80, VY + 10, trav * 2) : lerp(VY + 10, RY + 10, (trav - 0.5) * 2), padding: '6px 12px', borderRadius: 8, background: '#f3efe6', border: `2px solid ${C.gold}`, ...mn(22, '#16181d', 700), opacity: Math.sin(trav * Math.PI) * 1.4}}>f's contract</div>
      ) : null}
      <At at="2.6s" x={1220} y={985}><Illus x={0} y={0} /></At>
      <Cap at="31.4s" y={940} x={1000} w={820} s={28}>f's contract travels into vec_map and back out in the result</Cap>
    </>
  );
};
