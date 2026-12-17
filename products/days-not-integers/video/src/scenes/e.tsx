// Chapters 7 and 8: pointers; two string tables.
import React from 'react';
import {turbulentDisplace} from '@remotion/effects/turbulent-displace';
import {C, FONT, MONO, In, T, H, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, lerp, clamp01, TC, Strip, PArrow, PtrBox, Code, codeY, CLine, Token} from '../motifs';

const K = '#8fb8ff';
/** A list cell: info | next, centred at (x, y). */
const Cell: React.FC<{x: number; y: number; info?: React.ReactNode; o?: number; hatch?: boolean; c?: string}> = ({x, y, info, o = 1, hatch, c = TC.int}) => (
  <div style={{position: 'absolute', left: x - 70, top: y - 32, width: 140, height: 64, display: 'flex', opacity: o}}>
    <div style={{width: 80, height: 64, border: `3px solid ${hatch ? C.red : c}`, background: hatch ? `repeating-linear-gradient(45deg, ${rgba(C.red, 0.25)} 0 6px, transparent 6px 12px)` : rgba(c, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.text, borderRadius: '8px 0 0 8px'}}>{info}</div>
    <div style={{width: 60, height: 64, border: `3px solid ${hatch ? C.red : TC.ptr}`, borderLeft: 'none', background: rgba(TC.ptr, 0.1), borderRadius: '0 8px 8px 0'}} />
  </div>
);

// ---------------------------------------------------------------- S0701 Why point?
export const S0701: React.FC = () => {
  const S = useS();
  const drag = S.lin('drag', 90);
  const sw = S.ease('swing', 16);
  const opsK = S.on('ops') ? Math.min(4, Math.floor((S.f - S.at('ops')) / 30)) : -1;
  const HX = 1000;
  return (
    <>
      <H color={TC.ptr}>Why point?</H>
      <In at="drag" x={0} y={0} w={1920} h={1080} from="fade" out="stamp">
        <div style={{position: 'absolute', left: lerp(160, 900, drag), top: 300, display: 'flex', gap: 3}}>
          {Array.from({length: 24}, (_, k) => <div key={k} style={{width: 22, height: 90, background: rgba(TC.char, 0.4), border: `1.5px solid ${TC.char}`}} />)}
        </div>
        <T s={26} w={700} c={C.dim} style={{position: 'absolute', left: 160, top: 410}}>moving a large structure: every cell, {Math.floor(drag * 24)} of 24</T>
        {S.on('swing') ? (
          <>
            <PtrBox x={240} y={560} name="p" />
            <PArrow x1={270} y1={560} x2={lerp(500, 1440, sw)} y2={600} bend={-120} />
            <T s={26} w={700} c={TC.ptr} style={{position: 'absolute', left: 160, top: 640}}>moving a pointer: one word</T>
          </>
        ) : null}
      </In>
      {S.on('stamp') ? (
        <>
          <div style={{position: 'absolute', left: 160, top: 280, padding: '12px 24px', borderRadius: 12, border: `4px solid ${C.gold}`, transform: `rotate(-2deg) scale(${Math.min(1, S.sp('stamp'))})`, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.gold}}>STATIC LAYOUT: every type's size is fixed before the run</div>
          <Strip x={160} y={420} U={40} h={70} cells={[{w: 4, t: 'p', c: TC.ptr}, {w: 16, o: 0.3}, {w: 1, o: 0}, ...Array.from({length: 10}, () => ({w: 1, c: C.slate, o: 0.35}))]} />
          <T s={22} w={800} c={C.dim} style={{position: 'absolute', left: HX - 20, top: 500}}>heap</T>
        </>
      ) : null}
      {opsK >= 0 ? (
        <>
          {opsK >= 0 && opsK < 4 ? <div style={{position: 'absolute', left: HX + 80, top: 420, width: 160, height: 70, border: `3px solid ${TC.int}`, background: rgba(TC.int, 0.25), opacity: opsK === 3 ? 1 - clamp01(((S.f - S.at('ops')) % 30) / 20) : 1}} /> : null}
          {opsK <= 1 ? <PArrow x1={240} y1={420} x2={HX + 160} y2={420} bend={-90} /> : null}
          {opsK === 2 ? <T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 200, top: 380}}>⏚ nil</T> : null}
          <div style={{position: 'absolute', left: 160, top: 580}}>
            {[['new(p)', 'make a cell on the heap; p points to it'], ['p↑', 'the cell p points to'], ['nil', 'points nowhere'], ['dispose(p)', 'give the cell back']].map(([o, d], k) => (
              <div key={o} style={{display: 'flex', gap: 24, alignItems: 'center', marginBottom: 12, opacity: k <= opsK ? 1 : 0.2}}>
                <span style={{width: 220, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: k === opsK ? C.gold : C.text}}>{o}</span>
                <T s={28} w={600} c={C.dim}>{d}</T>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0702 A list that grows at the front
const LIST_CODE: CLine[] = [
  {t: <><b style={{color: K}}>new</b>(p);</>},
  {t: <>p↑.info := i;</>},
  {t: <>p↑.next := front;</>},
  {t: <>front := p</>},
];
const POS = [{x: 1500, y: 760}, {x: 960, y: 560}, {x: 1560, y: 420}, {x: 1080, y: 820}];
export const S0702: React.FC = () => {
  const S = useS();
  const per = 11;
  const step = S.on('run') ? Math.min(15, Math.floor((S.f - S.at('run')) / per)) : -1;
  const ins = step < 0 ? -1 : Math.floor(step / 4), sub = step < 0 ? -1 : step % 4;
  const done = (k: number) => k < ins || (k === ins && sub === 3);
  const front = step < 0 ? -1 : (sub === 3 ? ins : ins - 1);
  return (
    <>
      <H color={TC.ptr}>A list that grows at the front</H>
      <In at="code" x={160} y={250} w={700}><T s={26} w={700} mono style={{whiteSpace: 'pre'}}>{'type cell = record info : integer; next : ↑cell end'}</T></In>
      <In at="code" d={10} x={0} y={0} w={1920} h={1080} from="fade">
        <Code x={160} y={320} w={520} lines={LIST_CODE} lh={56} s={32} active={sub} />
        {sub >= 0 ? <Token x={134} y={codeY(320, sub, 56)} /> : null}
        <PtrBox x={300} y={680} name="front" nil={front < 0} />
        {ins >= 0 ? <PtrBox x={300} y={820} name="p" /> : null}
        <div style={{position: 'absolute', left: 800, top: 330, width: 1000, height: 600, borderRadius: 24, border: `2px dashed ${C.line}`}}><T s={22} w={800} c={C.dim} style={{position: 'absolute', left: 16, top: 10}}>heap</T></div>
      </In>
      {[0, 1, 2, 3].map(k => {
        if (k > ins) return null;
        const pos = POS[k];
        const hasInfo = k < ins || sub >= 1;
        const linked = k < ins || sub >= 2;
        return (
          <React.Fragment key={k}>
            <Cell x={pos.x} y={pos.y} info={hasInfo ? k + 1 : ''} />
            {k > 0 && linked ? <PArrow x1={pos.x + 40} y1={pos.y} x2={POS[k - 1].x + 70} y2={POS[k - 1].y - 10} bend={-60} /> : null}
            {k === 0 && linked ? <T s={22} w={800} c={C.dim} style={{position: 'absolute', left: pos.x + 46, top: pos.y - 14}}>nil</T> : null}
          </React.Fragment>
        );
      })}
      {front >= 0 ? <PArrow x1={330} y1={680} x2={POS[front].x - 70} y2={POS[front].y} bend={-80} /> : null}
      {ins >= 0 && !done(ins) ? <PArrow x1={330} y1={820} x2={POS[ins].x - 70} y2={POS[ins].y + 10} bend={60} c={rgba(TC.ptr, 0.7)} /> : null}
      {ins >= 0 ? <T s={28} w={800} c={C.gold} style={{position: 'absolute', left: 560, top: 600}}>i = {ins + 1}</T> : null}
      <In at="read" x={160} y={940} w={1600}><T s={32} w={800} c={C.text}>front → 4 → 3 → 2 → 1 · scattered cells, linked in order</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Dangling and leaking
export const S0703: React.FC = () => {
  const S = useS();
  const drift = S.on('garb') ? Math.sin((S.f - S.at('garb')) / 20) * 10 : 0;
  return (
    <>
      <H color={C.red}>Dangling and leaking</H>
      <In at="dang" x={160} y={280} w={760} h={560}>
        <div style={{height: '100%', borderRadius: 20, border: `2px solid ${rgba(C.red, 0.6)}`, background: rgba(C.red, 0.05), position: 'relative'}}>
          <T s={36} w={800} c={C.red} style={{position: 'absolute', left: 24, top: 20}}>dangling pointer</T>
          <T s={26} w={600} style={{position: 'absolute', left: 24, top: 80, width: 700}}>points to storage that has been freed, or reused. Following it: unpredictable.</T>
          <PtrBox x={140} y={360} name="p" c={C.red} />
          <Cell x={520} y={360} hatch />
          <T s={22} w={700} c={C.red} style={{position: 'absolute', left: 450, top: 410}}>freed</T>
        </div>
      </In>
      <In at="dang" x={0} y={0} w={1920} h={1080} from="fade"><PArrow x1={330} y1={640} x2={610} y2={640} bend={-60} c={C.red} /></In>
      <In at="garb" x={1000} y={280} w={760} h={560}>
        <div style={{height: '100%', borderRadius: 20, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.05), position: 'relative'}}>
          <T s={36} w={800} c={C.slate} style={{position: 'absolute', left: 24, top: 20}}>garbage · a memory leak</T>
          <T s={26} w={600} style={{position: 'absolute', left: 24, top: 80, width: 700}}>still allocated, but nothing points to it any more.</T>
          <div style={{position: 'absolute', left: 260, top: 300 + drift}}><Cell x={70} y={32} info="?" c={C.slate} /></div>
          <T s={22} w={700} c={C.slate} style={{position: 'absolute', left: 230, top: 420}}>no arrows in</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0704 What's left?
export const S0704: React.FC = () => {
  const S = useS();
  const re = S.ease('leak', 20);
  const away = S.ease('leak', 50, 20);
  const dis = S.lin('disp', 40);
  const gone = S.on('disp', 40);
  const red = gone;
  const fence = S.on('fence');
  const PC = {x: 1000, y: 420}, QC = {x: 1000, y: 680};
  return (
    <>
      <H color={C.amber}>What's left?</H>
      <In at="q" x={160} y={260} w={700}><T s={34} w={700} mono style={{whiteSpace: 'pre'}}>p := q;  dispose(p)</T></In>
      <In at="q" x={0} y={0} w={1920} h={1080} from="fade" out="fence">
        <PtrBox x={420} y={420} name="p" c={red ? C.red : TC.ptr} />
        <PtrBox x={420} y={680} name="q" c={red ? C.red : TC.ptr} />
        <div style={{position: 'absolute', left: lerp(0, 600, away), top: lerp(0, -160, away), opacity: 1 - 0.4 * away}}>
          <Cell x={PC.x} y={PC.y} info="A" />
          {away > 0.5 ? <T s={26} w={800} c={C.slate} style={{position: 'absolute', left: PC.x - 90, top: PC.y + 44, whiteSpace: 'nowrap'}}>garbage: a leak</T> : null}
        </div>
        {!gone ? (
          <Fx x={QC.x - 110} y={QC.y - 70} w={220} h={140} effects={dis > 0 ? [turbulentDisplace({amount: 120 * dis, size: 40, evolution: dis * 3})] : []}>
            <div style={{position: 'absolute', left: 40, top: 38, opacity: 1 - dis}}><Cell x={70} y={32} info="B" /></div>
          </Fx>
        ) : <Cell x={QC.x} y={QC.y} hatch />}
        <PArrow x1={450} y1={420} x2={lerp(PC.x - 70, QC.x - 70, re)} y2={lerp(PC.y, QC.y - 20, re)} bend={lerp(-60, 60, re)} c={red ? C.red : TC.ptr} />
        <PArrow x1={450} y1={680} x2={QC.x - 70} y2={QC.y + 10} bend={40} c={red ? C.red : TC.ptr} />
        {gone ? <T s={32} w={800} c={C.red} style={{position: 'absolute', left: 1180, top: 660}}>p and q both dangle</T> : null}
      </In>
      <Ring x={1600} y={440} />
      {fence ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('fence', 14)}}>
          <div style={{position: 'absolute', left: 160, top: 360, width: 600, height: 420, borderRadius: 20, border: `2px solid ${C.line}`}}><T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 20, top: 14}}>variables</T></div>
          <div style={{position: 'absolute', left: 1000, top: 360, width: 760, height: 420, borderRadius: 20, border: `2px solid ${C.line}`}}><T s={26} w={800} c={C.dim} style={{position: 'absolute', left: 20, top: 14}}>heap</T></div>
          <div style={{position: 'absolute', left: 870, top: 330, width: 14, height: 480, background: C.green, borderRadius: 6}} />
          <PtrBox x={1200} y={560} name="p" />
          <PArrow x1={1170} y1={560} x2={lerp(900, 920, Math.sin(S.f / 6))} y2={560} bend={-30} />
          <T s={30} w={800} c={C.green} style={{position: 'absolute', left: 160, top: 820, width: 1600}}>Pascal confines pointers to the heap: only dispose can make one dangle. C trusts the programmer.</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0705 Pointers as proxies
const Entry: React.FC<{x: number; y: number; term: string; len: number; page: number; copied?: number}> = ({x, y, term, len, page, copied}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 2}}>
    {Array.from({length: 14}, (_, k) => <div key={k} style={{width: 44, height: 64, border: `2px solid ${TC.char}`, background: rgba(TC.char, copied !== undefined && k < copied ? 0.5 : 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{k < term.length ? term[k] : k === 13 ? '…' : ''}</div>)}
    <div style={{width: 70, height: 64, border: `2px solid ${TC.int}`, background: rgba(TC.int, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{len}</div>
    <div style={{width: 70, height: 64, border: `2px solid ${TC.int}`, background: rgba(TC.int, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.text}}>{page}</div>
  </div>
);
export const S0705: React.FC = () => {
  const S = useS();
  const sw = S.ease('swap', 24, 10);
  const moves = S.on('swap', 10) ? Math.min(3, 1 + Math.floor((S.f - S.at('swap', 10)) / 10)) : 0;
  const copyN = S.on('copy') ? Math.min(102, Math.floor((S.f - S.at('copy', 10)) * 1.6)) : 0;
  const copying = S.on('copy') && !S.on('procs');
  const E1 = {x: 760, y: 360}, E2 = {x: 760, y: 560};
  const eTo = copying || S.on('procs') ? E1 : sw > 0.5 ? E2 : E1, fTo = sw > 0.5 && !copying && !S.on('procs') ? E1 : E2;
  return (
    <>
      <H color={TC.ptr}>Pointers as proxies</H>
      <In at="two" x={0} y={0} w={1920} h={1080} from="fade" out="procs">
        <PtrBox x={400} y={392} name="e" />
        <PtrBox x={400} y={592} name="f" />
        <Entry x={E1.x} y={E1.y} term={(() => { const c = Math.min(13, Math.floor(copyN / 7.3)); return ('Babbage, Charles'.slice(0, 13).slice(0, c) + 'Backus, John '.slice(c)); })()} len={copyN >= 101 ? 16 : 12} page={copyN >= 102 ? 23 : 11} copied={copyN > 0 ? Math.min(14, copyN / 7) : undefined} />
        <Entry x={E2.x} y={E2.y} term={'Babbage, Charles'.slice(0, 13)} len={16} page={23} />
        <PArrow x1={430} y1={392} x2={eTo.x - 4} y2={eTo.y + 32} bend={eTo === E1 ? -40 : 80} />
        <PArrow x1={430} y1={592} x2={fTo.x - 4} y2={fTo.y + 32} bend={fTo === E2 ? 40 : -80} />
        {moves > 0 && !copying ? <T s={36} w={800} c={C.green} style={{position: 'absolute', left: 160, top: 720}}>swap the pointers: {moves} {moves === 1 ? 'move' : 'moves'} · the entries never budge</T> : null}
        {copying ? <T s={36} w={800} c={C.amber} style={{position: 'absolute', left: 160, top: 720}}>e↑ := f↑ copies the entry: {copyN} element moves</T> : null}
        <Illus x={760} y={660} t="entries shortened on screen: 100 characters each" />
      </In>
      {S.on('procs') ? (
        <div style={{position: 'absolute', left: 160, top: 300}}>
          <div style={{display: 'flex', gap: 16}}>
            {['readentry', 'writeentry', 'equalentry', 'copyentry'].map((p, k) => <div key={p} style={{padding: '12px 18px', borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text, opacity: S.lin('procs', 10, k * 6)}}>{p}</div>)}
          </div>
          <Code x={0} y={110} w={900} lh={48} s={28} lines={[
            {t: <>readentry(e);</>},
            {t: <><b style={{color: K}}>while not</b> endmarker(e) <b style={{color: K}}>do begin</b></>},
            {t: <>writeentry(e);</>, ind: 1},
            {t: <><b style={{color: K}}>repeat</b> readentry(f) <b style={{color: K}}>until not</b> equalentry(e, f);</>, ind: 1},
            {t: <>copyentry(e, f)</>, ind: 1},
            {t: <><b style={{color: K}}>end</b></>},
          ] as CLine[]} />
          <T s={28} w={700} c={C.green} style={{marginTop: 360}}>the duplicate-removal loop, now on index entries</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0801 Pascal: integers as pointers
const POOL = 'TeXtroffWord';
const STARTS = [0, 3, 8, 12];
export const S0801: React.FC = () => {
  const S = useS();
  const U = 92, PX = 300, PY = 600;
  const cx = (i: number) => PX + i * U + U / 2;
  return (
    <>
      <H color={C.blue}>Pascal: integers as pointers</H>
      <In at="pool" x={0} y={0} w={1920} h={1080} from="fade">
        <T s={26} w={800} style={{position: 'absolute', left: 160, top: 360}}>start</T>
        <Strip x={PX} y={340} U={U} h={64} s={30} cells={STARTS.map((v, k) => ({w: 1, t: String(v), c: TC.int, sub: String(k)}))} />
        <T s={26} w={800} style={{position: 'absolute', left: 160, top: PY + 18}}>pool</T>
        <Strip x={PX} y={PY} U={U} h={64} s={32} cells={[...POOL.split('').map((ch, k) => ({w: 1, t: ch, c: TC.char, sub: String(k)})), {w: 1, c: TC.char, o: 0.4, sub: '12'}]} />
        {STARTS.slice(0, 3).map((v, k) => <PArrow key={k} x1={PX + k * U + U / 2} y1={404} x2={cx(v)} y2={PY - 4} bend={0} dash />)}
        <T s={22} w={600} c={C.dim} style={{position: 'absolute', left: 720, top: 360}}>dashed: just numbers</T>
        <T s={22} w={600} c={C.dim} style={{position: 'absolute', left: 300, top: 260, fontStyle: 'italic'}}>adapted from the TeX source, Knuth</T>
      </In>
      {S.on('len') ? [[0, 3], [3, 8], [8, 12]].map(([a, b], k) => (
        <div key={k} style={{position: 'absolute', left: PX + a * U + 6, top: PY + 110, width: (b - a) * U - 12, opacity: S.lin('len', 10, k * 12)}}>
          <div style={{height: 12, borderLeft: `3px solid ${C.green}`, borderRight: `3px solid ${C.green}`, borderBottom: `3px solid ${C.green}`}} />
          <T s={26} w={800} c={C.green} center style={{marginTop: 6, whiteSpace: 'nowrap'}}>{b} − {a} = {b - a}</T>
        </div>
      )) : null}
      {S.on('stray') ? (
        <>
          <div style={{position: 'absolute', left: 1650, top: 340, width: 92, height: 64, borderRadius: 6, border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.red}}>5</div>
          <PArrow x1={1696} y1={404} x2={cx(5)} y2={PY - 4} bend={-40} dash c={C.red} />
          <Illus x={1650} y={420} t="illustration" />
          <T s={30} w={800} c={C.red} style={{position: 'absolute', left: 300, top: 860}}>an integer into the middle of “troff”: nothing checks it</T>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0802 C: real pointers
const CPOOL = ['EOS', 'C', 'P', 'L', 'EOS', 'B', 'C', 'P', 'L', 'EOS', 'C', 'EOS', 'C', '+', '+', 'EOS'];
const CSTART = [1, 5, 10, 12];
const BUF = ['M', 'L', 'EOS'];
export const S0802: React.FC = () => {
  const S = useS();
  const U = 78, PX = 300, PY = 560;
  const cx = (i: number) => PX + i * U + U / 2;
  const cp = S.on('copy') ? Math.min(3, Math.floor((S.f - S.at('copy', 20)) / 20) + 1) : 0;
  const pool = [...CPOOL, ...BUF.slice(0, cp)];
  return (
    <>
      <H color={C.amber}>C: real pointers</H>
      <In at="pool" x={0} y={0} w={1920} h={1080} from="fade">
        <T s={26} w={800} style={{position: 'absolute', left: 160, top: 360}}>start</T>
        <Strip x={PX} y={340} U={U} h={60} s={24} cells={[...CSTART.map((_, k) => ({w: 1, t: '•', c: TC.ptr, sub: String(k)})), ...(cp > 0 ? [{w: 1, t: '•', c: TC.ptr, sub: '4'}] : [])]} />
        <T s={26} w={800} style={{position: 'absolute', left: 160, top: PY + 16}}>pool</T>
        <Strip x={PX} y={PY} U={U} h={60} s={pool.length > 16 ? 22 : 24} cells={pool.map((ch, k) => ({w: 1, t: ch === 'EOS' ? 'EOS' : ch, c: ch === 'EOS' ? TC.raw : TC.char, sub: String(k), hi: k >= 16}))} />
        {CSTART.map((v, k) => <PArrow key={k} x1={PX + k * U + U / 2} y1={400} x2={cx(v)} y2={PY - 4} bend={-30} />)}
        {cp > 0 ? <PArrow x1={PX + 4 * U + U / 2} y1={400} x2={cx(16)} y2={PY - 4} bend={-50} /> : null}
        <T s={22} w={600} c={C.dim} style={{position: 'absolute', left: 300, top: 260, fontStyle: 'italic'}}>adapted from Yacc, Johnson · CPL, BCPL, C, C++</T>
      </In>
      <In at="arith" x={300} y={700} w={1300}><T s={30} w={700} mono style={{whiteSpace: 'pre'}}>A + i points to A[i]      *p follows p      &x points to x</T></In>
      {S.on('copy') ? (
        <>
          <Code x={1340} y={750} w={480} lh={36} s={24} lines={[
            {t: <>p = start[next];</>}, {t: <>q = buffer;</>}, {t: <><b style={{color: K}}>for</b> (;;) {'{'}</>},
            {t: <>*p = *q;</>, ind: 1}, {t: <><b style={{color: K}}>if</b> (*p == EOS) <b style={{color: K}}>break</b>;</>, ind: 1}, {t: <>p++; q++;</>, ind: 1}, {t: <>{'}'}</>},
          ] as CLine[]} active={cp > 0 && cp < 3 ? 5 : cp === 3 ? 4 : -1} />
          <div style={{position: 'absolute', left: 300, top: 790, display: 'flex', alignItems: 'center', gap: 4}}>
            <T s={26} w={800} style={{width: 140}}>buffer</T>
            {BUF.map((b, k) => <div key={k} style={{width: 78, height: 60, border: `2px solid ${b === 'EOS' ? TC.raw : TC.char}`, background: rgba(TC.char, k < cp ? 0.05 : 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: b === 'EOS' ? 20 : 28, color: C.text}}>{b}</div>)}
            <Illus x={420} y={10} />
          </div>
          {cp > 0 ? <T s={26} w={800} c={C.gold} style={{position: 'absolute', left: cx(15 + cp) - 10, top: PY + 90}}>p</T> : null}
          {cp > 0 ? <T s={26} w={800} c={C.gold} style={{position: 'absolute', left: 300 + 140 + (cp - 1) * 82 + 30, top: 860}}>q</T> : null}
          {cp === 3 ? <T s={28} w={800} c={C.green} style={{position: 'absolute', left: 900, top: 800}}>EOS copied: break</T> : null}
        </>
      ) : null}
    </>
  );
};
void Ring; void clamp01;
