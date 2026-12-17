// Video 2, chapters 0 and 1: in one minute; a sieve of objects.
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {Envelope, ClassBox, Listing, Illus, Fx, lerp, clamp01, MSG, CLS, OBJ, CPP, PRIV} from '../motifs';

// ---------------------------------------------------------------- shared pieces for this file
/** An object: a rounded teal body with a small message slot on its left edge. */
const Obj: React.FC<{x: number; y: number; w?: number; h?: number; label: React.ReactNode; sub?: React.ReactNode; c?: string; o?: number; s?: number}> = ({x, y, w = 300, h = 150, label, sub, c = OBJ, o = 1, s = 30}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, boxSizing: 'border-box', borderRadius: 34, border: `3px solid ${c}`, background: `linear-gradient(180deg, ${rgba(c, 0.22)}, ${rgba(c, 0.08)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: C.text, boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>
    <div style={{position: 'absolute', left: -8, top: h / 2 - 22, width: 14, height: 44, borderRadius: 4, background: '#1b1408', border: `2px solid ${rgba(MSG, 0.8)}`}} />
    <div style={{fontSize: s, fontWeight: 800}}>{label}</div>
    {sub ? <div style={{fontSize: s * 0.75, fontWeight: 600, color: C.dim, marginTop: 4}}>{sub}</div> : null}
  </div>
);

/** The take-a-number dispenser: a red drum with a ticket tongue. n is the number on the newest ticket. */
const Dispenser: React.FC<{x: number; y: number; n: number; tear?: number; s?: number; o?: number; label?: string}> = ({x, y, n, tear = 0, s = 1, o = 1, label = 'counter'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 260, height: 260, transform: `scale(${s})`, transformOrigin: '0 0', opacity: o}}>
    <div style={{position: 'absolute', left: 30, top: 20, width: 180, height: 150, borderRadius: '90px 90px 30px 30px', background: 'linear-gradient(180deg,#e04a52,#a62a34)', boxShadow: '0 12px 24px rgba(0,0,0,0.5)'}} />
    <div style={{position: 'absolute', left: 56, top: 56, width: 128, height: 40, borderRadius: 8, background: '#2a0d10', color: '#ffd9a0', fontFamily: MONO, fontSize: 24, fontWeight: 700, textAlign: 'center', lineHeight: '40px'}}>TAKE A №</div>
    {/* the ticket being torn off */}
    <div style={{position: 'absolute', left: 176 + tear * 40, top: 104 + tear * 46, width: 92, height: 52, borderRadius: 4, background: '#f6eedb', transform: `rotate(${tear * 18}deg)`, opacity: 1 - 0.6 * tear, boxShadow: '0 4px 8px rgba(0,0,0,0.4)', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#2a2418', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{position: 'absolute', left: 0, top: 190, width: 240, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.red}}>{label}</div>
  </div>
);

/** A filter as a mesh tray: label above, mesh drawn as a crosshatch. */
const Mesh: React.FC<{x: number; y: number; w: number; label: React.ReactNode; o?: number; c?: string}> = ({x, y, w, label, o = 1, c = C.slate}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 22, opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 16, borderRadius: 4, border: `2.5px solid ${c}`, background: `repeating-linear-gradient(90deg, ${rgba(c, 0.55)} 0 2px, transparent 2px 12px), repeating-linear-gradient(0deg, ${rgba(c, 0.55)} 0 2px, transparent 2px 8px)`}} />
    <div style={{position: 'absolute', left: w + 16, top: -8, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);

const Grain: React.FC<{x: number; y: number; n: number; lit?: boolean; o?: number; r?: number}> = ({x, y, n, lit, o = 1, r = 24}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: lit ? C.gold : '#c9b48a', border: `2px solid ${lit ? '#fff3c4' : '#8a7652'}`, boxShadow: lit ? `0 0 16px ${rgba(C.gold, 0.8)}` : undefined, color: '#2a2418', fontFamily: MONO, fontSize: r * 0.95, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o}}>{n}</div>
);

/** A row of numbers where some are struck: in → out. */
const Stream: React.FC<{x: number; y: number; nums: number[]; strike?: (n: number) => boolean; p?: number; c?: string; s?: number}> = ({x, y, nums, strike = () => false, p = 1, c = C.text, s = 30}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, fontWeight: 700, whiteSpace: 'nowrap', color: c}}>
    {nums.map((n, i) => {
      const st = strike(n) && p > (i + 0.5) / nums.length;
      return <span key={i} style={{marginRight: s * 0.5, color: st ? rgba(C.red, 0.8) : c, textDecoration: st ? 'line-through' : undefined, opacity: st ? 0.6 : 1}}>{n},</span>;
    })}
    <span style={{color: C.dim}}>…</span>
  </div>
);

// ---------------------------------------------------------------- S0001 In one minute: a flip-book
const PANELS = ['p1', 'p2', 'p3', 'p4'];
export const S0001: React.FC = () => {
  const S = useS();
  let k = 0;
  PANELS.forEach((c, i) => { if (S.on(c)) k = i; });
  const BX = 360, BY = 250, BW = 1200, BH = 640;
  // the page that is turning away (previous panel), over 10 frames after each cue
  const turn = k > 0 ? S.lin(PANELS[k], 10) : 1;
  const panel = (i: number) => {
    const p = S.ease(PANELS[i], 24, 8);
    if (i === 0) return (
      <>
        <Obj x={700} y={200} w={340} h={170} label="an object" />
        <Envelope x={lerp(220, 600, p)} y={285} label="draw(p)" rot={lerp(-8, 0, p)} />
        <div style={{position: 'absolute', left: 80, top: 450, width: 1040, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text}}>Objects send messages; the receiver runs a method.</div>
      </>
    );
    if (i === 1) return (
      <>
        <ClassBox x={420} y={60} w={360} name="Shape" methods={['draw', 'offset']} vars={['width', 'height']} o={clamp01(p * 1.5)} />
        <div style={{position: 'absolute', left: 80, top: 470, width: 1040, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700}}>A class describes its objects: methods and variables.</div>
      </>
    );
    if (i === 2) return (
      <>
        <ClassBox x={150} y={60} w={320} name="Shape" methods={['draw', 'offset']} vars={['width', 'height']} s={24} />
        <div style={{position: 'absolute', left: 500, top: 170, fontFamily: FONT, fontSize: 60, color: C.dim, opacity: p}}>→</div>
        <ClassBox x={620} y={60} w={430} name="Ellipse" sup="Shape" s={24} o={clamp01(p * 1.5)} methods={[{t: 'draw   overrides', c: C.gold}, {t: 'inherits offset', c: C.dim}]} vars={[{t: 'inherits width, height', c: C.dim}]} />
        <div style={{position: 'absolute', left: 80, top: 470, width: 1040, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700}}>A subclass inherits, adds, and may override.</div>
      </>
    );
    return (
      <>
        <div style={{position: 'absolute', left: 150, top: 150, padding: '14px 26px', borderRadius: 14, border: `2.5px solid ${CPP}`, background: rgba(CPP, 0.12), fontFamily: MONO, fontSize: 34, fontWeight: 700}}>Shape * s</div>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1200} height={640}>
          <path d={`M 430 190 L ${lerp(430, 690, p)} 190`} stroke={CPP} strokeWidth={6} />
          {p > 0.95 ? <polygon points="700,190 676,178 676,202" fill={CPP} /> : null}
        </svg>
        <Obj x={710} y={110} w={330} h={160} label="an Ellipse" />
        <div style={{position: 'absolute', left: 150, top: 330, fontFamily: MONO, fontSize: 32, fontWeight: 700, opacity: S.lin(PANELS[3], 10, 30)}}>s-&gt;draw(p)  <span style={{color: C.dim}}>runs</span>  <span style={{color: C.gold}}>Ellipse::draw</span></div>
        <div style={{position: 'absolute', left: 80, top: 470, width: 1040, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 700}}>A virtual function runs the object's own class's body.</div>
      </>
    );
  };
  const page = (i: number, extra: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, borderRadius: 18, background: 'linear-gradient(180deg,#141c38,#0f1530)', border: `2px solid ${rgba(C.slate, 0.4)}`, boxShadow: '0 22px 50px rgba(0,0,0,0.5)', transformOrigin: '50% 0%', ...extra}}>
      <div style={{position: 'absolute', right: 26, top: 18, fontFamily: MONO, fontSize: 24, color: C.dim}}>{i + 1} / 4</div>
      {panel(i)}
    </div>
  );
  return (
    <>
      <H color={OBJ}>In one minute</H>
      {/* page edges of the pages still to come */}
      {[0, 1, 2].slice(0, 3 - k).map(j => (
        <div key={j} style={{position: 'absolute', left: BX + 8, top: BY + BH + 4 + j * 7, width: BW - 16, height: 6, borderRadius: 3, background: rgba(C.slate, 0.35 - j * 0.08)}} />
      ))}
      {page(k)}
      {k > 0 && turn < 1 ? page(k - 1, {transform: `perspective(1800px) rotateX(${turn * 92}deg)`, opacity: 1 - turn * 0.5}) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Sieving out primes
const TRAYS = [{p: 2, y: 430}, {p: 3, y: 560}, {p: 5, y: 690}];
const TX = 120, TW = 650, HOP = 300, BOT = 850, COL = 300;
const caughtAt = (n: number) => TRAYS.findIndex(t => n % t.p === 0 && n > t.p);
export const S0101: React.FC = () => {
  const S = useS();
  const t0 = S.at('grains', 30);
  const nums = Array.from({length: 24}, (_, i) => i + 2); // 2..25
  const count: number[] = [0, 0, 0, 0];
  const slots = nums.map(n => { const k = caughtAt(n); const b = k < 0 ? 3 : k; return count[b]++; });
  const SPEED = 16, GAP = 11;
  const dispOn = S.on('disp');
  const tick = Math.min(6, Math.max(0, Math.floor((S.f - S.at('disp', 20)) / 24)));
  const tear = dispOn && tick < 6 ? ((S.f - S.at('disp', 20)) % 24) / 24 : 0;
  return (
    <>
      <H color={C.gold} sub="the sieve credited to Eratosthenes">Sieving out primes</H>
      {/* hopper */}
      <div style={{position: 'absolute', left: COL - 70, top: HOP - 50, width: 140, height: 50, clipPath: 'polygon(0 0,100% 0,62% 100%,38% 100%)', background: rgba(C.slate, 0.4)}} />
      {TRAYS.map((t, i) => <Mesh key={i} x={TX} y={t.y} w={TW} label={<>multiples of <span style={{fontFamily: MONO, color: C.text}}>{t.p}</span></>} />)}
      <div style={{position: 'absolute', left: TX, top: BOT + 26, width: TW, height: 4, background: rgba(C.gold, 0.6)}} />
      <div style={{position: 'absolute', left: TX + TW + 16, top: BOT + 6, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.gold}}>primes</div>
      {nums.map((n, i) => {
        const st = t0 + i * GAP;
        if (S.f < st) return null;
        const k = caughtAt(n);
        const stopY = k < 0 ? BOT : TRAYS[k].y - 20;
        const travel = stopY - HOP;
        const y = Math.min(stopY, HOP + (S.f - st) * SPEED);
        const landed = y >= stopY;
        const tl = st + travel / SPEED;
        const slide = landed ? interpolate(S.f, [tl, tl + 8], [0, 1], CL) : 0;
        const sx = TX + 30 + slots[i] * 54;
        const x = lerp(COL, sx, slide);
        return <Grain key={n} x={x} y={y} n={n} lit={k < 0 && landed} />;
      })}
      {/* right side: the two kinds of object */}
      {dispOn ? <In at="disp" x={1000} y={250} w={300} h={260}><Dispenser x={0} y={0} n={2 + tick} tear={tear} /></In> : null}
      {dispOn ? <In at="disp" d={10} x={1290} y={300} w={560}><T s={30} w={600} c={C.dim}>emits</T><T s={34} w={700} mono>2, 3, 4, 5, …</T></In> : null}
      {S.on('f2') ? (
        <In at="f2" x={1000} y={560} w={860} h={180}>
          <div style={{position: 'relative', height: '100%'}}>
            <Stream x={0} y={0} nums={[3, 4, 5, 6, 7, 8, 9]} strike={n => n % 2 === 0} p={S.ease('f2', 50, 10)} />
            <Mesh x={0} y={60} w={420} label={<span style={{fontFamily: MONO, color: C.text}}>filter(2)</span>} />
            <Stream x={0} y={100} nums={[3, 5, 7, 9]} p={1} c={C.teal} />
          </div>
        </In>
      ) : null}
      {S.on('f3') ? (
        <In at="f3" x={1000} y={780} w={860} h={180}>
          <div style={{position: 'relative', height: '100%'}}>
            <Stream x={0} y={0} nums={[5, 7, 9, 11, 13, 15]} strike={n => n % 3 === 0} p={S.ease('f3', 50, 10)} />
            <Mesh x={0} y={60} w={420} label={<span style={{fontFamily: MONO, color: C.text}}>filter(3)</span>} />
            <Stream x={0} y={100} nums={[5, 7, 11, 13]} p={1} c={C.teal} />
          </div>
        </In>
      ) : null}
      {dispOn ? <div style={{position: 'absolute', left: 1000, top: 210, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: S.lin('disp', 10)}}>after McIlroy, 1968</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- the pull chain (S0102, called back in S0104)
type Ev = {n: number; t: number; stop?: string}; // a number leaving the counter at frame t; stop = filter that catches it
const NODE_W = 210, CY = 560;
const chainX = (i: number, count: number) => {
  // count nodes between counter (left) and sieve (right)
  const L = 200, R = 1580;
  return lerp(L, R, i / (count - 1));
};
const ChainNode: React.FC<{x: number; label: string; c: string; s?: number; o?: number}> = ({x, label, c, s = 1, o = 1}) => (
  <div style={{position: 'absolute', left: x - NODE_W / 2, top: CY - 50, width: NODE_W, height: 100, borderRadius: 18, border: `3px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, transform: `scale(${s})`, opacity: o, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>{label}</div>
);
export const S0102: React.FC = () => {
  const S = useS();
  const sp = S.at('spawn');
  // filters appear when their prime reaches the sieve
  const spawns = [{f: 'filter(2)', t: sp}, {f: 'filter(3)', t: sp + 90}, {f: 'filter(5)', t: sp + 250}];
  const evs: Ev[] = [
    {n: 2, t: S.at('chain', 40)},
    {n: 3, t: sp + 50},
    {n: 4, t: sp + 140, stop: 'filter(2)'},
    {n: 5, t: sp + 200},
  ];
  const nf = spawns.filter(s => S.f >= s.t).length;
  // positions: counter, filters (oldest next to counter), sieve; animate between layouts
  const pos = (name: string) => {
    const names = ['counter', ...spawns.map(s => s.f), 'sieve'];
    const idx = (k: number) => { const shown = ['counter', ...spawns.slice(0, k).map(s => s.f), 'sieve']; const j = shown.indexOf(name); return j < 0 ? null : chainX(j, shown.length); };
    void names;
    const cur = idx(nf);
    if (nf === 0) return cur;
    const p = S.sp(spawns[nf - 1].t, 0, {damping: 18});
    const prev = idx(nf - 1);
    if (prev === null) return cur;
    return lerp(prev, cur as number, p);
  };
  const out = evs.filter(e => !e.stop && S.f >= e.t + 50).map(e => e.n);
  return (
    <>
      <H color={C.gold}>A network that grows</H>
      <Svg><line x1={200} y1={CY} x2={1580} y2={CY} stroke={rgba(C.slate, 0.5)} strokeWidth={4} strokeDasharray="10 8" /></Svg>
      <ChainNode x={pos('counter') as number} label="counter(2)" c={C.red} />
      {spawns.map((s, i) => S.f >= s.t ? <ChainNode key={i} x={pos(s.f) as number} label={s.f} c={C.slate} s={0.6 + 0.4 * S.sp(s.t)} /> : null)}
      <ChainNode x={pos('sieve') as number} label="sieve" c={C.gold} />
      {/* legend: requests left, numbers right */}
      <In at="chain" d={10} x={200} y={700} w={900}><T s={26} w={700} c={CPP}>← requests travel left: out()</T><T s={26} w={700} c={C.gold} style={{marginTop: 6}}>numbers travel right →</T></In>
      {evs.map((e, i) => {
        if (S.f < e.t - 22) return null;
        // request pulse: sieve → counter over 22 frames before the number leaves
        const rq = interpolate(S.f, [e.t - 22, e.t], [0, 1], CL);
        const xs = pos('sieve') as number, xc = pos('counter') as number;
        const stopX = e.stop ? (pos(e.stop) as number) - NODE_W / 2 - 10 : xs - NODE_W / 2 - 10;
        const p = interpolate(S.f, [e.t, e.t + 46], [0, 1], CL);
        const bounce = e.stop ? interpolate(S.f, [e.t + 46, e.t + 66], [0, 1], CL) : 0;
        const x = lerp(xc + NODE_W / 2 + 10, stopX, p) - bounce * 60;
        const gone = e.stop ? 1 - bounce : (S.f > e.t + 50 ? 0 : 1);
        return (
          <React.Fragment key={i}>
            {rq < 1 ? <div style={{position: 'absolute', left: lerp(xs - 120, xc + 120, rq) - 14, top: CY - 92, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: CPP}}>◂</div> : null}
            {S.f >= e.t ? <div style={{position: 'absolute', left: x - 26, top: CY - 26, width: 52, height: 52, borderRadius: 26, background: e.stop && bounce > 0 ? rgba(C.red, 0.7) : C.gold, color: '#2a2418', fontFamily: MONO, fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: gone, zIndex: 4}}>{e.n}</div> : null}
          </React.Fragment>
        );
      })}
      {/* sieve output */}
      <div style={{position: 'absolute', left: 1360, top: 360, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>sieve outputs</div>
      <div style={{position: 'absolute', left: 1360, top: 396, fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.gold}}>{out.join('  ')}</div>
      <In at="prime" x={200} y={850} w={1520}><T s={36} w={800} c={C.green} center>got through every filter ⇒ prime</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Item and Counter
const Socket: React.FC<{fill?: number; label?: string; filled?: React.ReactNode}> = ({fill = 0, label = 'filled in by derived classes', filled}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, marginTop: 6}}>
    <div style={{width: 170, height: 44, borderRadius: 10, border: `2.5px dashed ${rgba(C.gold, 0.9)}`, background: rgba(C.gold, 0.25 * fill), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>{fill > 0.5 ? filled : ''}</div>
    <span style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>{fill > 0.5 ? 'filled in by Counter' : label}</span>
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const plug = S.ease('counter', 30, 30);
  const tick = S.on('counter', 70) ? Math.min(6, Math.floor((S.f - S.at('counter', 70)) / 26)) : 0;
  const tear = S.on('counter', 70) && tick < 6 ? ((S.f - S.at('counter', 70)) % 26) / 26 : 0;
  const zero = S.on('zero');
  return (
    <>
      <H color={CLS}>Item and Counter</H>
      <In at="item" x={100} y={260} w={760}>
        <ClassBox x={0} y={0} w={760} name="Item" s={26} vars={['Item *source;']} methods={['Item(Item *src) { source = src; }', 'virtual int out() { return 0; }']}>
          {S.on('socket') ? <div style={{opacity: S.lin('socket', 10)}}><Socket fill={plug >= 0.98 ? 1 : 0} filled={'value++'} /></div> : null}
        </ClassBox>
      </In>
      <In at="counter" x={980} y={260} w={860}>
        <ClassBox x={0} y={0} w={860} name="Counter" sup="public Item" s={24} vars={['int value;']} methods={[
          'int out() { return value++; }',
          {t: <>Counter(int v) <span style={{color: zero ? C.gold : C.text, background: zero ? rgba(C.gold, 0.18) : undefined, borderRadius: 6}}>: Item(0)</span> {'{ value = v; }'}</>},
        ]} />
      </In>
      {/* the plug traveling from Counter's out to Item's socket */}
      {S.on('counter', 20) && plug < 1 ? (
        <div style={{position: 'absolute', left: lerp(1150, 152, plug), top: lerp(430, 492, plug), padding: '6px 16px', borderRadius: 10, background: rgba(C.gold, 0.3), border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold}}>value++</div>
      ) : null}
      {/* a counter object, with the dispenser as its picture */}
      {S.on('counter', 60) ? (
        <In at="counter" d={60} x={980} y={640} w={860} h={330}>
          <div style={{position: 'relative', height: '100%'}}>
            <Dispenser x={0} y={20} n={2 + tick} tear={tear} label="Counter c(2)" />
            <div style={{position: 'absolute', left: 320, top: 40, fontFamily: MONO, fontSize: 28, fontWeight: 700, lineHeight: 1.6}}>
              <div>value <span style={{color: C.gold}}>= {2 + tick}</span></div>
              <div>source = <span style={{color: zero ? C.gold : C.dim}}>{zero ? '0  (no source)' : '…'}</span></div>
              <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 8}}>each call of out(): {Array.from({length: Math.min(tick + 1, 5)}, (_, i) => 2 + i).join(', ')}{tick >= 4 ? ', …' : ''}</div>
            </div>
          </div>
        </In>
      ) : null}
      <In at="socket" d={20} x={100} y={640} w={760}><T s={30} w={700} c={C.dim}>A placeholder: <span style={{color: C.text}}>virtual</span> lets a derived class supply the body.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Sieve and Filter
const SIEVE = `class Sieve : public Item {
public:
    int out();
    Sieve(Item *src) : Item(src) {}
};
int Sieve::out() {
    int n = source->out();
    source = new Filter(source, n);
    return n;
}`;
const FILTER = `class Filter : public Item {
    int factor;
public:
    int out();
    Filter(Item *src, int f) : Item(src) { factor = f; }
};
int Filter::out() {
    while (1) {
        int n = source->out();
        if (n % factor)
            return n;
    }
}`;
export const S0104: React.FC = () => {
  const S = useS();
  const sv = S.at('sieve');
  const fOn = S.on('filter');
  const swap = S.lin('filter', 12);
  // sieve part: a short chain, counter → filter(2) → sieve; n = 3 arrives, filter(3) spliced in, 3 goes out
  const l7 = sv + 120, l8 = sv + 200, l9 = sv + 290;
  const arrive = interpolate(S.f, [l7, l7 + 40], [0, 1], CL);
  const splice = S.sp(l8, 0, {damping: 18});
  const outP = interpolate(S.f, [l9, l9 + 30], [0, 1], CL);
  const RX = 1040, RY = 330;
  const CX0 = 1000;
  const X = {c: CX0 + 80, f2: CX0 + 290, f3: CX0 + 500, s: lerp(CX0 + 500, CX0 + 710, splice)};
  // filter part: filter(3) gets 9 (bounces), then 11 (goes out)
  const ft = S.at('filter', 40);
  const g9 = interpolate(S.f, [ft, ft + 40], [0, 1], CL), b9 = interpolate(S.f, [ft + 70, ft + 100], [0, 1], CL);
  const g11 = interpolate(S.f, [ft + 120, ft + 160], [0, 1], CL), o11 = interpolate(S.f, [ft + 190, ft + 230], [0, 1], CL);
  const node = (x: number, y: number, label: string, c: string, s = 1) => (
    <div style={{position: 'absolute', left: x - 95, top: y - 40, width: 190, height: 80, borderRadius: 16, border: `3px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, transform: `scale(${s})`}}>{label}</div>
  );
  const ball = (x: number, y: number, n: number, c = C.gold, o = 1) => (
    <div style={{position: 'absolute', left: x - 24, top: y - 24, width: 48, height: 48, borderRadius: 24, background: c, color: '#2a2418', fontFamily: MONO, fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, zIndex: 4}}>{n}</div>
  );
  return (
    <>
      <H color={CLS}>Sieve and Filter</H>
      <div style={{opacity: 1 - swap}}>
        <Listing x={100} y={260} w={860} s={26} code={SIEVE} hl={[{at: l7, a: 7, b: 7}, {at: l8, a: 8, b: 8}, {at: l9, a: 9, b: 9, until: 'filter'}]} />
        {node(X.c, RY + 60, 'counter(2)', C.red)}
        {node(X.f2, RY + 60, 'filter(2)', C.slate)}
        {S.f >= l8 ? node(X.f3, RY + 60, 'filter(3)', C.gold, 0.5 + 0.5 * splice) : null}
        {node(X.s, RY + 60, 'sieve', C.gold)}
        {S.f >= l7 && outP < 1 ? ball(lerp(X.f2 + 100, X.s - 100, arrive) + outP * 220, RY + 60, 3) : null}
        {S.f >= l7 ? <div style={{position: 'absolute', left: X.s - 60, top: RY - 20, fontFamily: MONO, fontSize: 26, color: C.dim}}>n = 3</div> : null}
        {outP > 0 ? <div style={{position: 'absolute', left: RX + 80, top: RY + 150, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, opacity: outP}}>returns 3 · a filter(3) now stands in front of the sieve</div> : null}
      </div>
      {fOn ? (
        <div style={{opacity: swap}}>
          <Listing x={100} y={260} w={860} s={24} code={FILTER} hl={[{at: ft, a: 9, b: 10}, {at: ft + 190, a: 11, b: 11}]} />
          {node(RX + 380, RY + 60, 'filter(3)', C.slate)}
          {/* 9 arrives, bounces */}
          {g9 > 0 && b9 < 1 ? ball(lerp(RX + 80, RX + 270, g9) - b9 * 120, RY + 60, 9, b9 > 0 ? C.red : C.gold, 1 - b9) : null}
          {g9 >= 1 ? <div style={{position: 'absolute', left: RX + 40, top: RY + 140, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.red, opacity: interpolate(S.f, [ft + 40, ft + 50], [0, 1], CL)}}>9 % 3 = 0 → passed over</div> : null}
          {g11 > 0 ? ball(lerp(RX + 80, RX + 270, g11) + o11 * 420, RY + 60, 11, C.gold) : null}
          {g11 >= 1 ? <div style={{position: 'absolute', left: RX + 40, top: RY + 190, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.green, opacity: interpolate(S.f, [ft + 160, ft + 170], [0, 1], CL)}}>11 % 3 = 2 → return 11</div> : null}
        </div>
      ) : null}
      <In at="bounce" x={1040} y={640} w={800}><T s={32} w={700} c={C.text}>Multiples are passed over; the first number that isn't one goes out.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0105 Subtypes, and why virtual matters
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
export const S0105: React.FC = () => {
  const S = useS();
  const q = S.on('q');
  const fadeQ = 1 - S.lin('q', 12);
  const slot = S.ease('syll', 30, 200);
  const nOut = S.on('out', 20) ? Math.min(PRIMES.length, Math.floor((S.f - S.at('out', 20)) / 9) + 1) : 0;
  const ans = S.on('ans');
  const nZero = ans ? Math.min(60, Math.floor((S.f - S.at('ans', 10)) / 7) + 1) : 0;
  const flat = S.ease('ans', 40, 50);
  const filters = ans ? Math.max(0, nZero) : 0;
  return (
    <>
      <H color={CPP}>Subtypes, and why <span style={{fontFamily: MONO}}>virtual</span> matters</H>
      {fadeQ > 0 ? (
        <div style={{opacity: fadeQ}}>
          {['All counters are items.', 'c is a counter.', 'So c is an item.'].map((t, i) => (
            <In key={i} at="syll" d={i * 30} x={100} y={270 + i * 52} w={700}><T s={34} w={i === 2 ? 800 : 600} c={i === 2 ? C.gold : C.text}>{t}</T></In>
          ))}
          <In at="syll" d={130} x={900} y={270} w={900}><T s={32} w={700} mono>Counter c(2);  Sieve s(&amp;c);</T></In>
          {S.on('syll', 150) ? (
            <div style={{position: 'absolute', left: 900, top: 340}}>
              <div style={{position: 'absolute', left: 300, top: 0, width: 240, height: 70, borderRadius: 12, border: `3px dashed ${CPP}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: CPP}}>Item *</div>
              <div style={{position: 'absolute', left: lerp(0, 306, slot), top: 6, width: 228, height: 58, borderRadius: 10, background: '#3a1a24', border: `2.5px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700}}>Counter *</div>
              <div style={{position: 'absolute', left: 0, top: 90, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: slot, whiteSpace: 'nowrap'}}>subtype where supertype expected ✓ · the converse is not allowed</div>
            </div>
          ) : null}
          {S.on('out') ? (
            <In at="out" x={100} y={560} w={1720} h={230}>
              <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.4)}`, padding: '18px 28px', fontFamily: MONO}}>
                <div style={{fontSize: 24, color: C.dim}}>{'do { next = s.out(); printf("%d ", next); } while (next < 61);'}</div>
                <div style={{fontSize: 40, fontWeight: 700, color: '#cfe8d6', marginTop: 20}}>{PRIMES.slice(0, nOut).join(' ')}</div>
                {nOut === PRIMES.length ? <div style={{fontSize: 24, color: C.green, marginTop: 14}}>stops: 61 is not &lt; 61</div> : null}
              </div>
            </In>
          ) : null}
        </div>
      ) : null}
      {q ? (
        <In at="q" d={6} x={300} y={300} w={1320} from="fade">
          <div style={{boxSizing: 'border-box', borderRadius: 18, border: `2.5px solid ${rgba(C.amber, 0.7)}`, background: rgba(C.amber, 0.08), padding: '24px 32px'}}>
            <T s={24} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Try it</T>
            <T s={36} w={700} style={{marginTop: 8}}>Remove <span style={{fontFamily: MONO, color: C.gold}}>virtual</span> from <span style={{fontFamily: MONO}}>out</span> in class <span style={{fontFamily: MONO}}>Item</span>. What does the program print?</T>
          </div>
        </In>
      ) : null}
      {q ? <Ring x={960} y={640} /> : null}
      {ans ? (
        <>
          <Fx x={100} y={560} w={1720} h={200} effects={[levels({outputBlack: lerp(0, 0.42, flat), outputWhite: lerp(1, 0.5, flat)})]}>
            <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', padding: '20px 28px', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.gold, lineHeight: 1.35, wordBreak: 'break-all'}}>
              {Array.from({length: nZero}, () => '0').join(' ')}
            </div>
          </Fx>
          <div style={{position: 'absolute', left: 100, top: 780, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim, opacity: S.lin('ans', 10, 60)}}>every call gets the placeholder: <span style={{fontFamily: MONO, color: C.text}}>Item::out</span> returns 0</div>
          <div style={{position: 'absolute', left: 1360, top: 780, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.red}}>filters spawned: {filters}</div>
          <In at="forever" x={100} y={860} w={1720}><T s={40} w={800} c={C.red} center>0 &lt; 61, so the loop never stops.</T></In>
        </>
      ) : null}
    </>
  );
};
