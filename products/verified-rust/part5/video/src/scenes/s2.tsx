// Scenes for section 2: Borrows in contracts: old and final
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark, Results} from '../verus';
import {Fx, Illus} from '../fx';
import {Env, Slot, Pill, Msg, At, Cap, tx, mn, lerp, clamp01, Ttl} from '../motifs';

// ---------------------------------------------------------------- F04 Shared borrows are just values
/** S2-1: two reference arrows reel back into their labels; a shared reference is just its value. */
export const F04: React.FC = () => {
  const S = useS();
  const reel = S.ease('23.5s', 26);
  const goneA = 1 - S.lin('s3', 12);
  const lt = S.ease('28.7s', 28);
  const five = S.ease('34.0s', 24);
  const trace = S.lin('39.1s', 30);
  const Lab: React.FC<{x: number; t: string; i: number}> = ({x, t, i}) => (
    <>
      {/* the arrow, drawn up from the label, then reeled back in */}
      {S.on('17.3s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {(() => {
            const p = S.ease('17.3s', 16, i * 4) * (1 - reel);
            if (p <= 0.01) return null;
            const y0 = 700, y1 = 516, ye = lerp(y0, y1, p);
            return <g><line x1={x + 100} y1={y0} x2={x + 100} y2={ye + 14} stroke={C.slate} strokeWidth={5} strokeLinecap="round" /><polygon points={`${x + 100},${ye} ${x + 88},${ye + 22} ${x + 112},${ye + 22}`} fill={C.slate} /></g>;
          })()}
        </svg>
      ) : null}
      <At at="s1" d={6} x={x - 40} y={700} w={280}>
        <div style={{textAlign: 'center'}}>
          <Pill c={C.slate} s={26} mono>{t}</Pill>
          <div style={{...mn(40, C.gold, 800), marginTop: 8, opacity: S.lin('23.5s', 12, 18)}}>0</div>
        </div>
      </At>
      {/* lifetime tag 'a hangs on the label, then slides into the tray */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: lerp(x + 215, 1340 + i * 120, lt), top: lerp(700, 900, lt), opacity: S.lin('s2', 10, i * 4), ...mn(30, C.orange, 700), padding: '2px 12px', border: `2px solid ${C.orange}`, borderRadius: 8, background: rgba(C.orange, 0.12)}}>{"'a"}</div>
      ) : null}
    </>
  );
  return (
    <>
      <H color={C.blue}>Shared borrows are just values</H>
      {/* the rule strip */}
      <div style={{position: 'absolute', left: 100, top: 250, display: 'flex', gap: 18, alignItems: 'center'}}>
        {[['5.4s', <>any number of <span style={mn(30, C.blue, 700)}>&amp;T</span></>], ['7.0s', <>or exactly one <span style={mn(30, C.blue, 700)}>&amp;mut T</span></>]].map(([k, t], i) => (
          <div key={i} style={{padding: '10px 22px', borderRadius: 12, border: `2px solid ${S.on(k as string) ? C.gold : C.line}`, background: S.on(k as string) ? rgba(C.gold, 0.12 * (1 - 0.6 * S.lin('s1', 10))) : C.panel, ...tx(32, 700, S.on(k as string) ? C.text : C.dim), opacity: S.lin(0, 10)}}>{t}</div>
        ))}
      </div>
      <CodeCard at="s1" out="s3" x={100} y={350} w={820} s={25} gut lines={[
        {t: 'fn immutable_references_example() {', m: 'e'},
        {t: '    let x: u32 = 0;', m: 'e'},
        {t: '    let y: u32 = 0;', m: 'e'},
        {t: '    let immut_ref_x = &x;', m: 'e'},
        {t: '    let immut_ref_y = &y;', m: 'e'},
        {t: '    assert(x == 0);', m: 'p'},
        {t: '    assert(*immut_ref_x == 0);', m: 'p'},
        {t: '    assert(immut_ref_x == immut_ref_y);', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '17.3s', a: 4, b: 5}, {at: '20.5s', a: 8, b: 8, c: C.green}]} />
      <Mark x={860} y={622} s={46} at="20.5s" out="s3" />
      <In at="20.5s" out="s3" x={100} y={740}><div style={{background: '#0b0c10', border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 12, padding: '10px 18px'}}><Results v={2} e={0} s={24} /></div></In>
      {goneA > 0.01 ? (
        <div style={{opacity: goneA}}>
          <At at="s1"><Slot x={1080} y={420} w={200} h={96} s={36}>x = 0</Slot></At>
          <At at="s1" d={6}><Slot x={1560} y={420} w={200} h={96} s={36}>y = 0</Slot></At>
          <Lab x={1080} t="immut_ref_x" i={0} />
          <Lab x={1560} t="immut_ref_y" i={1} />
          <At at="23.5s" d={20} x={1020} y={590} w={800}><div style={{...tx(28, 700, C.gold), textAlign: 'center'}}>a shared reference is the value</div></At>
          {S.on('s2') ? (
            <div style={{position: 'absolute', left: 1300, top: 880, width: 400, height: 80, borderRadius: 14, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.12), opacity: S.lin('s2', 10)}}>
              <div style={{position: 'absolute', left: 0, top: 90, width: 400, textAlign: 'center', ...tx(26, 700, C.slate)}}>checked by Rust</div>
            </div>
          ) : null}
          <At at="s2" x={1560} y={60}><Illus x={0} y={0} /></At>
        </div>
      ) : null}
      {/* example_basic */}
      <CodeCard at="s3" x={100} y={350} w={720} s={28} gut lines={[
        {t: 'fn example_basic() {', m: 'e'},
        {t: '    let mut a = 0;', m: 'e'},
        {t: '    let a_ref = &mut a;', m: 'e'},
        {t: '    *a_ref = 5;', m: 'e'},
        {t: '    assert(a == 5);', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '34.0s', a: 4, b: 4}, {at: '35.6s', a: 5, b: 5, c: C.green}]} />
      <Mark x={500} y={530} s={46} at="35.6s" />
      {S.on('s3') ? (
        <>
          <At at="s3"><Slot x={1300} y={400} w={240} h={110} s={40}>{five >= 1 ? 'a = 5' : 'a = 0'}</Slot></At>
          <At at="s3" d={6} x={1330} y={760}><Pill c={C.blue} s={30} mono>a_ref</Pill></At>
          <Svg>
            <Arrow x1={1420} y1={752} x2={1420} y2={520} at="s3" d={8} color={C.blue} w={6} />
            {trace > 0 && trace < 1 ? <line x1={1420} y1={752} x2={1420} y2={lerp(752, 524, trace)} stroke={C.teal} strokeWidth={14} strokeLinecap="round" opacity={0.75} /> : null}
          </Svg>
          {S.on('34.0s') && five < 1 ? <div style={{position: 'absolute', left: 1450, top: lerp(700, 440, five), ...mn(44, C.gold, 800)}}>5</div> : null}
          <At at="39.1s" x={1020} y={860} w={800}><div style={{...tx(28, 700, C.teal), textAlign: 'center'}}>no loop in the way: Verus follows the borrow</div></At>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 Two moments
/** S2-2: the call as a span of time, a gradient bar from entry (gold) to end (lilac). old(x) pins to
    the left end, final(x) to the right; plain *x can't settle on either. */
export const F05: React.FC = () => {
  const S = useS();
  const BX = 200, BY = 720, BW = 1520, BH = 40;
  const grow = S.ease('s1', 46) * (1 - 0.0);
  const shrink = S.ease('33.7s', 22);
  const bw = BW * grow * lerp(1, 0.06, shrink);
  const fxOn = S.on('s1') && !S.on('33.7s', 30);
  const rest = 1 - S.lin('s4', 14);
  const env = S.sp('13.2s');
  const opn = S.ease('22.1s', 20);
  // the wandering *x marker
  const wander = S.on('s3') ? (S.on('27.0s') ? 0.5 : 0.5 + 0.34 * Math.sin((S.f - S.at('s3')) / 9)) : 0.5;
  return (
    <>
      <H color={C.violet}>Two moments</H>
      <CodeCard x={100} y={250} w={800} s={28} gut lines={[
        {t: 'fn add_1(x: &mut u8)', m: 'e'},
        {t: '    requires *x < 255', m: 's'},
        {t: '    ensures *final(x) == *old(x) + 1', m: 's', out: 's3'},
        {t: '    ensures *x == *old(x) + 1', m: 's', at: 's3', out: 's4', c: C.red},
        {t: '    ensures *final(x) == *old(x) + 1', m: 's', at: 's4'},
        {t: '{', m: 'e'},
        {t: '    *x += 1;', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: 's1', a: 3, b: 3, until: 's2'}, {at: 's4', a: 2, b: 2, c: C.teal}]} />
      <CodeCard at="s2" out="s3" x={1000} y={250} w={620} s={28} title={<Ttl>caller</Ttl>} gut lines={[
        {t: 'let mut z: u8 = 41;', m: 'e'},
        {t: 'add_1(&mut z);', m: 'e'},
        {t: 'assert(z == 42);', m: 'p'},
      ]} />
      <Mark x={1420} y={400} s={46} at="22.1s" out="s3" />
      {/* the bar */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: bw, height: BH, overflow: 'hidden', borderRadius: BH / 2}}>
          <Fx x={0} y={0} w={BW} h={BH} effects={fxOn ? [linearGradient({start: [0, 0.5], end: [1, 0.5], startColor: '#ffbf5e', endColor: '#b39dff'})] : []}>
            <div style={{position: 'absolute', inset: 0, background: fxOn ? '#808080' : C.gold}} />
          </Fx>
        </div>
      ) : null}
      <At at="s1" x={BX - 20} y={BY + 52} o={1}><div style={tx(26, 700, C.gold)}>entry</div></At>
      <At at="7.7s" x={BX + BW - 40} y={BY + 52} out="s4"><div style={tx(26, 700, C.violet)}>end</div></At>
      <At at="7.7s" x={BX + BW / 2 - 90} y={BY + 52} out="s3"><div style={tx(26, 600, C.dim)}>one call</div></At>
      <At at="s1" x={1560} y={60}><Illus x={0} y={0} /></At>
      {/* old(x): a snapshot at the left end; final(x): a sealed envelope at the right end */}
      <In at="10.6s" x={BX - 40} y={BY - 120} out="s4" from="down">
        <div style={{padding: '12px 18px', borderRadius: 10, background: '#f3efe6', border: `3px solid ${C.gold}`, ...mn(30, '#16181d', 700)}}>*old(x) = 41</div>
      </In>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: rest}}>
        {S.on('10.6s') ? <line x1={BX + 40} y1={BY - 46} x2={BX + 40} y2={BY} stroke={C.gold} strokeWidth={4} /> : null}
        {S.on('13.2s') ? <line x1={BX + BW - 60} y1={BY - 30} x2={BX + BW - 60} y2={BY} stroke={C.violet} strokeWidth={4} /> : null}
        {S.on('18.8s') ? <path d={`M${BX + 280},${BY - 80} Q${BX + BW / 2},${BY - 150} ${BX + BW - 160},${BY - 80}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" pathLength={1} opacity={S.lin('18.8s', 10)} /> : null}
      </svg>
      <At at="18.8s" x={BX + BW / 2 - 40} y={BY - 170} out="s4"><div style={mn(36, C.gold, 800)}>+1</div></At>
      {S.on('13.2s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, env * 1.4) * rest}}>
          <Env x={BX + BW - 140} y={BY - 130} w={160} open={opn} val="42" />
          <div style={{position: 'absolute', left: BX + BW - 150 - 180 * opn, top: BY - 180, ...mn(28, C.violet, 700)}}>*final(x)</div>
        </div>
      ) : null}
      {/* plain *x wandering, then refused */}
      {S.on('s3') && !S.on('s4') ? (
        <div style={{position: 'absolute', left: BX + BW * wander - 40, top: BY - 66, ...mn(32, C.red, 800), padding: '2px 10px', borderRadius: 8, border: `2px solid ${C.red}`, background: rgba(C.red, 0.12)}}>*x</div>
      ) : null}
      <Msg at="27.0s" out="s4" x={100} y={800} w={1720} s={22} lines={[
        'error: to dereference a mutable reference parameter in a postcondition, disambiguate by wrapping it in either `old` or `final`',
        ' --> add_1.rs:6:14',
        '6 |     ensures *x == *old(x) + 1',
        '  |              ^',
      ]} />
      <In at="30.0s" out="s4" x={BX + 140} y={BY - 6} from="pop"><Pill c={C.gold} s={26} mono solid>old</Pill></In>
      <In at="30.0s" out="s4" x={BX + BW - 340} y={BY - 6} from="pop"><Pill c={C.violet} s={26} mono solid>final</Pill></In>
      <Cap at="33.7s" y={810} c={C.teal}>in requires there is one moment: the entry</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F06 Inside the body
/** A split-flap counter: a dark tile whose number flips (top half folds) on each change. */
const Flap: React.FC<{x: number; y: number; v: string; flip: number; label: React.ReactNode; c?: string; w?: number}> = ({x, y, v, flip, label, c = C.blue, w = 200}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}>
    <div style={{...mn(30, c, 700), textAlign: 'center', marginBottom: 10}}>{label}</div>
    <div style={{position: 'relative', width: w, height: 150, borderRadius: 14, background: '#0d0f14', border: `3px solid ${c}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(96, C.text, 700), transform: `scaleY(${lerp(0.15, 1, flip)})`}}>{v}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 74, height: 3, background: '#000'}} />
    </div>
  </div>
);
/** S2-3: a flip counter (*a) beside a pinned photo (*old(a)); decrease drains b; final(a) mid-body stays sealed. */
export const F06: React.FC = () => {
  const S = useS();
  const A = S.on('8.6s') ? 2 : S.on('8.1s') ? 1 : 0;
  const aFlip = Math.min(S.on('7.3s') ? S.lin('7.3s', 4) : 1, S.on('8.1s') ? S.lin('8.1s', 4) : 1, S.on('8.6s') ? S.lin('8.6s', 4) : 1);
  const pin = S.sp('10.8s', 0, {damping: 9});
  // decrease: b drains 10 -> 0 in 3-frame steps
  const dk = S.on('14.5s') ? Math.min(10, Math.floor((S.f - S.at('14.5s')) / 4)) : 0;
  const bFlip = S.on('14.5s') && dk < 10 ? ((S.f - S.at('14.5s')) % 4) / 4 + 0.25 : 1;
  const pA = 1 - S.lin('s2', 10);
  const pB = S.on('s2') ? S.lin('s2', 10) * (1 - S.lin('s4', 10)) : 0;
  const opn = S.ease('25.7s', 20);
  const tug = S.on('31.4s') ? Math.sin((S.f - S.at('31.4s')) / 3) * clamp01((S.at('31.4s', 40) - S.f) / 40) : 0;
  const hand = S.ease('31.4s', 16, -10);
  return (
    <>
      <H color={C.blue}>Inside the body</H>
      {pA > 0.01 ? (
        <div style={{opacity: pA}}>
          <CodeCard x={100} y={250} w={760} s={27} gut lines={[
            {t: 'fn check_and_assert(a: &mut u32)', m: 'e'},
            {t: '    requires *old(a) == 0', m: 's'},
            {t: '{', m: 'e'},
            {t: '    assert(*old(a) == 0);', m: 'p'},
            {t: '    *a = *a + 1;', m: 'e'},
            {t: '    assert(*a == 1);', m: 'p'},
            {t: '    *a = *a + 1;', m: 'e'},
            {t: '    assert(*a == 2);', m: 'p'},
            {t: '    assert(*old(a) == 0);', m: 'p'},
            {t: '}', m: 'e'},
          ]} hl={[{at: '7.3s', a: 4, b: 4}, {at: '8.1s', a: 6, b: 6}, {at: '8.6s', a: 8, b: 8}, {at: '10.8s', a: 9, b: 9, c: C.teal}]} />
          <Flap x={1060} y={330} v={String(A)} flip={aFlip} label="*a" />
          <div style={{position: 'absolute', left: 1440, top: 330, width: 250}}>
            <div style={{...mn(30, C.gold, 700), textAlign: 'center', marginBottom: 10}}>*old(a)</div>
            <div style={{width: 230, height: 190, margin: '0 auto', background: '#f3efe6', borderRadius: 6, padding: 12, boxSizing: 'border-box', transform: 'rotate(-3deg)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>
              <div style={{width: '100%', height: 130, background: '#2c303a', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(80, C.gold, 700)}}>0</div>
              <div style={{...tx(24, 700, '#555'), textAlign: 'center', marginTop: 4}}>at entry</div>
            </div>
            {S.on('10.8s') ? <div style={{position: 'absolute', left: 112, top: lerp(-40, 40, pin), width: 26, height: 26, borderRadius: 13, background: C.red, boxShadow: '0 4px 8px rgba(0,0,0,0.6)'}} /> : null}
          </div>
          <At at="10.8s" x={1040} y={620} w={700}><div style={{...tx(30, 700, C.gold), textAlign: 'center'}}>old(a) stays the entry value: 0</div></At>
        </div>
      ) : null}
      {pB > 0.01 ? (
        <div style={{opacity: pB}}>
          <CodeCard x={100} y={250} w={760} s={25} gut lines={[
            {t: 'fn decrease(b: &mut u32)', m: 'e'},
            {t: '    requires *old(b) == 10,', m: 's'},
            {t: '    ensures *final(b) == 0,', m: 's'},
            {t: '{', m: 'e'},
            {t: '    let mut i: u32 = 0;', m: 'e'},
            {t: '    while (*b > 0)', m: 'e'},
            {t: '        invariant *b == (10 - i),', m: 's'},
            {t: '        decreases *b,', m: 's'},
            {t: '    {', m: 'e'},
            {t: '        *b = *b - 1;', m: 'e'},
            {t: '        i = i + 1;', m: 'e'},
            {t: '    }', m: 'e'},
            {t: '}', m: 'e'},
          ]} hl={[{at: '14.5s', a: 10, b: 11}, {at: '17.0s', a: 7, b: 7, c: C.teal}]} />
          <Flap x={1000} y={300} v={String(10 - dk)} flip={bFlip} label="*b" w={180} />
          <Flap x={1300} y={300} v={String(dk)} flip={bFlip} label="i" c={C.slate} w={180} />
          {S.on('17.0s') ? (
            <div style={{position: 'absolute', left: 1080, top: 500, width: 320, height: 30, borderLeft: `4px solid ${C.teal}`, borderRight: `4px solid ${C.teal}`, borderBottom: `4px solid ${C.teal}`, borderRadius: '0 0 10px 10px', opacity: S.lin('17.0s', 10)}}>
              <div style={{position: 'absolute', left: 0, top: 40, width: 320, textAlign: 'center', ...mn(28, C.teal, 700)}}>*b == 10 - i</div>
            </div>
          ) : null}
          <CodeCard at="s3" x={1000} y={630} w={560} s={24} gut lines={[
            {t: 'fn complex_example() {', m: 'e'},
            {t: '    let mut d: u32 = 10;', m: 'e'},
            {t: '    decrease(&mut d);', m: 'e'},
            {t: '    assert(d == 0);', m: 'p'},
            {t: '}', m: 'e'},
          ]} hl={[{at: '25.7s', a: 3, b: 3}, {at: '27.5s', a: 4, b: 4, c: C.green}]} />
          {S.on('s3') ? <div style={{opacity: S.lin('s3', 10)}}><Env x={1610} y={660} w={150} open={opn} val="0" label="final(b)" /></div> : null}
          <At at="s3" d={6} x={1610} y={830}><div style={{...mn(32, C.text, 700), padding: '6px 14px', border: `2px solid ${C.blue}`, borderRadius: 10, background: rgba(C.blue, 0.12)}}>d = {S.on('27.5s') ? '0' : '10'}</div></At>
          <Mark x={1790} y={832} s={44} at="27.5s" />
          <At at="s2" x={1560} y={60}><Illus x={0} y={0} /></At>
        </div>
      ) : null}
      {/* final(a) mid-body: still sealed */}
      {S.on('s4') ? (
        <>
          <CodeCard at="s4" x={200} y={300} w={760} s={30} gut lines={[
            {t: 'fn f(a: &mut u32)', m: 'e'},
            {t: '    requires *old(a) == 0', m: 's'},
            {t: '    ensures *final(a) == 2', m: 's'},
            {t: '{', m: 'e'},
            {t: '    *a = *a + 1;', m: 'e'},
            {t: '    assert(*final(a) == 2);', m: 'p'},
            {t: '    *a = *a + 1;', m: 'e'},
            {t: '}', m: 'e'},
          ]} hl={[{at: '31.4s', a: 6, b: 6}, {at: '35.9s', a: 6, b: 6, c: C.red}]} />
          <Mark x={880} y={538} s={50} kind="bad" at="35.9s" />
          <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s4', 12)}}>
            <Env x={1180} y={430} w={300} label="final(a)" labelS={30} />
          </div>
          {S.on('31.4s') ? (
            <svg width={120} height={140} style={{position: 'absolute', left: lerp(1650, 1320, hand), top: lerp(700, 470, hand) + tug * 10, transform: `rotate(${-20 + tug * 12}deg)`, opacity: Math.min(1, hand * 2)}}>
              <path d="M40,10 C40,0 56,0 56,10 L56,60 L62,60 L62,40 C62,32 76,32 76,40 L76,62 L80,62 L80,48 C80,40 94,40 94,48 L94,96 C94,122 76,134 58,134 L46,134 C30,134 20,122 14,108 L4,80 C0,70 12,64 18,72 L40,98 Z" fill="#f3efe6" stroke="#16181d" strokeWidth={3} />
            </svg>
          ) : null}
          <Cap at="31.4s" d={20} y={830}>final(a) is a promise about the end: mid-body it's still sealed</Cap>
          <At at="s4" x={1560} y={60}><Illus x={0} y={0} /></At>
        </>
      ) : null}
    </>
  );
};
