// Scenes for section 5: Marking a harness (S5-1, S5-2).
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, rgba, useS, In, T, H, Chip} from '../kit';
import {CodeCard, Term, CBMC, Mark, ErrBlock, Padlock} from '../kani';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Move, lerp, clamp01, mo} from '../motifs';

// ---------------------------------------------------------------- S5-1 · Written on top of a harness
const TKX = 200, TKY = 230, TKW = 760;
/** The job ticket clipped to the harness card. live: whether its lines follow the narration (tile copies are static). */
const Ticket: React.FC<{live?: boolean}> = ({live = true}) => {
  const S = useS();
  const on = (k: string) => !live || S.on(k);
  const lin = (k: string, d = 10) => (live ? S.lin(k, d) : 1);
  const rows = [
    {k: '26.8s', t: '#[kani::should_panic]'}, {k: '27.8s', t: '#[kani::unwind(N)]'}, {k: '28.7s', t: '#[kani::solver(…)]'},
    {k: '29.6s', t: '#[kani::stub(…)]', x: true}, {k: '30.6s', t: 'contract attributes', x: true, sans: true},
  ];
  const exp = live ? S.lin('34.2s', 12) : 1;
  return (
    <>
      {/* the harness card */}
      <div style={{position: 'absolute', left: TKX, top: TKY + 470, width: TKW, height: 200, borderRadius: 18, background: '#111318', border: `2px solid ${C.teal}`, borderTop: `6px solid ${C.teal}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 30, top: 60, fontFamily: MONO, fontSize: 30, color: C.text, whiteSpace: 'pre', opacity: live ? 1 - 0.55 * S.lin('7.4s', 12) : 0.45}}>
          <span style={{color: '#d6a8e8'}}>fn</span> my_harness() {'{ … }'}
        </div>
        {on('22.8s') ? <div style={{position: 'absolute', left: 30, top: 118, opacity: lin('22.8s')}}><Chip color={C.violet} mono size={24}>kani::any()</Chip></div> : null}
      </div>
      {/* the ticket on its clipboard */}
      {on('3.0s') ? (
        <div style={{position: 'absolute', left: TKX + 40, top: TKY + (live ? (1 - S.ease('3.0s', 16)) * -40 : 0), width: TKW - 80, height: 490, opacity: lin('3.0s', 8)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: C.panel2, border: `3px solid ${C.slate}`}} />
          <div style={{position: 'absolute', left: (TKW - 80) / 2 - 70, top: -16, width: 140, height: 34, borderRadius: 8, background: C.slate}} />
          <div style={{position: 'absolute', left: 24, top: 26, fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: C.dim}}>how to check it</div>
          {on('9.5s') ? <div style={{position: 'absolute', left: 24, top: 74, width: TKW - 130, height: 52, borderRadius: 8, border: `2px dashed ${rgba(C.teal, 0.8)}`, opacity: lin('9.5s')}} /> : null}
          {on('13.0s') ? <div style={{position: 'absolute', left: 40, top: 80, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.teal, opacity: lin('13.0s')}}>#[kani::proof]</div> : null}
          {rows.map((r, i) => on(r.k) ? (
            <div key={i} style={{position: 'absolute', left: 24, top: 146 + i * 64, display: 'flex', alignItems: 'center', gap: 16, opacity: lin(r.k)}}>
              <div style={{width: 30, height: 30, borderRadius: 6, border: `3px solid ${r.x && exp > 0 ? C.orange : C.slate}`}} />
              <div style={{fontFamily: r.sans ? FONT : MONO, fontSize: 28, fontWeight: 700, color: r.x && exp > 0.5 ? C.orange : C.teal, whiteSpace: 'nowrap'}}>{r.t}</div>
              {r.x && exp > 0 ? <div style={{position: 'relative', width: 30, height: 36, opacity: exp}}><Padlock x={0} y={0} s={28} /></div> : null}
            </div>
          ) : null)}
          {on('37.0s') ? <div style={{position: 'absolute', left: TKW - 80 - 140, top: 146 + 3.5 * 64, opacity: lin('37.0s')}}><Chip color={C.orange} mono size={26}>-Z …</Chip></div> : null}
        </div>
      ) : null}
    </>
  );
};

export const F13: React.FC = () => {
  const S = useS();
  const shrink = S.ease('40.0s', 24);
  const SC = 0.42, tileW = TKW * SC;
  const tx = (i: number) => 100 + i * (tileW + 34);
  const TY = 400;
  return (
    <>
      <H color={C.teal} at={0}>Written on top of a harness</H>
      <Move dx={lerp(0, tx(0) - TKX, shrink)} dy={lerp(0, TY - TKY, shrink)} sc={lerp(1, SC, shrink)} ox={TKX} oy={TKY}>
        <In at="0.9s" x={0} y={0} from="up"><Ticket /></In>
      </Move>
      <Illus at="3.0s" x={TKX + TKW + 20} y={TKY} />
      {[1, 2, 3, 4].map(i => (
        <Move key={i} dx={tx(i) - TKX} dy={TY - TKY} sc={SC} ox={TKX} oy={TKY} o={S.lin('40.0s', 12, 8 + i * 3)}>
          <Ticket live={false} />
        </Move>
      ))}
      {[0, 1, 2, 3, 4].map(i => S.on('43.7s') ? (
        <div key={i} style={{position: 'absolute', left: tx(i) + tileW / 2 - 90, top: TY + 700 * SC + 34, width: 180, height: 64, borderRadius: 10, border: `3px dashed ${C.slate}`, opacity: S.lin('43.7s', 8, i * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>verdict</div>
      ) : null)}
      <Tx at="40.0s" d={12} x={100} y={TY - 100} s={32} c={C.text} wt={700}>a harness is the smallest unit Kani verifies</Tx>
      {/* what the attributes are for */}
      <Cap at="0.9s" d={8} out="40.0s" x={1120} y={260} w={700} c={C.teal}>everything Kani needs to know, apart from the body, goes on top as an attribute</Cap>
      <In at="17.1s" out="40.0s" x={1120} y={430}><div style={{fontFamily: MONO, fontSize: 30, color: rgba(C.dim, 0.7), opacity: 1 - S.lin('21.2s', 12), transform: `translateX(${S.ease('21.2s', 14) * 120}px)`}}>#[test]</div></In>
      <Tx at="17.1s" out="40.0s" x={1120} y={480} w={700} s={30} c={C.text} wt={600}>like a test, especially a property-based test</Tx>
      <Tx at="21.2s" out="40.0s" x={1120} y={560} w={700} s={30} c={C.text} wt={600}>… and allowed to use Kani's API, like {mo('kani::any()', C.violet)}</Tx>
      <Tx at="23.76s" out="40.0s" x={1120} y={660} w={700} s={30} c={C.teal} wt={700}>attributes that change how it's checked</Tx>
      <Tx at="34.2s" out="40.0s" x={1120} y={740} w={700} s={30} c={C.orange} wt={700}>experimental: switched on with a {mo('-Z', C.orange)} flag</Tx>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Collect, then check
const PAGES = [0, 1, 2].map(i => ({x: 140 + i * 400, at: i === 0 ? '1.0s' : '3.4s', d: i === 2 ? 6 : 0}));
const BLOCKS = [[0, 1, 0, 1], [1, 0, 1, 0], [0, 0, 1, 1]]; // per page: 1 = #[kani::proof] fn (teal), 0 = plain fn (grey)
export const F14: React.FC = () => {
  const S = useS();
  const PY = 330, PW = 340, BH = 54;
  const lift = S.ease('4.6s', 40);
  const fxOn = S.on('4.6s') && !S.on('4.6s', 90);
  const k = clamp01((S.f - S.at('4.6s')) / 90);
  const teal: {x: number; y: number}[] = [];
  BLOCKS.forEach((col, p) => col.forEach((b, j) => { if (b) teal.push({x: PAGES[p].x + 30, y: PY + 40 + j * 66}); }));
  const pass = (i: number) => S.ease('s1', 16, i * 9);
  const pageOut = 1 - S.lin('s2', 12);
  const pageRot = 52;
  return (
    <>
      <H color={C.teal} at={0}>Collect, then check</H>
      {/* flat pages of code */}
      {pageOut > 0 ? PAGES.map((p, i) => S.on(p.at, p.d) ? (
        <div key={i} style={{position: 'absolute', left: p.x, top: PY, width: PW, height: 300, perspective: 1100, opacity: S.lin(p.at, 10, p.d) * pageOut}}>
          <div style={{position: 'absolute', inset: 0, transform: `rotateX(${pageRot}deg)`, transformOrigin: '50% 100%', borderRadius: 10, background: '#e9e4d8', border: `2px solid ${C.slate}`}}>
            {BLOCKS[i].map((b, j) => (
              <div key={j} style={{position: 'absolute', left: 30, top: 40 + j * 66, width: PW - 60, height: BH, borderRadius: 8, background: b ? (S.on('4.6s') ? rgba(C.teal, 0.15) : C.teal) : '#9aa3b5', border: b && S.on('4.6s') ? `2px dashed ${C.teal}` : undefined, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg}}>{b ? (S.on('4.6s') ? '' : '#[kani::proof] fn') : 'fn'}</div>
            ))}
          </div>
        </div>
      ) : null) : null}
      {!S.on('s2') ? <Illus at="1.0s" x={140} y={PY - 50} /> : null}
      {/* the harnesses lift off the page; drop-shadow while they rise */}
      {S.on('4.6s') && pageOut > 0 ? (
        <Fx x={0} y={0} w={1920} h={1080} style={{opacity: pageOut}} effects={fxOn ? [dropShadow({offsetX: 10 * k, offsetY: lerp(6, 70, k), radius: lerp(4, 30, k), opacity: clamp01(0.75 * (1 - k * 0.7)), color: '#000000'})] : []}>
          {teal.map((b, i) => {
            const p = pass(i);
            const inMachine = S.on('s1', i * 9 + 16);
            const x0 = b.x, y0 = b.y + 120 - lift * 170;
            const x = lerp(x0, 1395, p), y = lerp(y0, 290, p);
            if (inMachine) return null;
            return <div key={i} style={{position: 'absolute', left: x, top: y, width: lerp(PW - 60, 120, p), height: BH, borderRadius: 8, background: C.teal, display: 'flex', alignItems: 'center', paddingLeft: 12, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.bg, overflow: 'hidden', whiteSpace: 'nowrap'}}>#[kani::proof] fn</div>;
          })}
        </Fx>
      ) : null}
      <Tx at="4.6s" d={6} out="s2" x={140} y={790} s={30} c={C.teal} wt={700}>every function with {mo('#[kani::proof]', C.teal)} is collected</Tx>
      <CBMC x={1450} y={240} s={0.95} at="s1" busy={['s1', '10.6s']} />
      {/* one verdict per harness */}
      {Array.from({length: teal.length}, (_, i) => S.on('10.6s') ? (
        <div key={i} style={{position: 'absolute', left: 1340 + (i % 3) * 170, top: 560 + Math.floor(i / 3) * 90, display: 'flex', alignItems: 'center', gap: 8, opacity: S.lin('10.6s', 8, i * 3)}}>
          <div style={{width: 70, height: 40, borderRadius: 8, background: C.teal}} />
          <div style={{position: 'relative', width: 44, height: 44}}><Mark x={0} y={0} s={44} kind="ok" at="10.6s" d={i * 3} /></div>
        </div>
      ) : null)}
      <Tx at="10.6s" d={10} x={1340} y={750} s={26} c={C.text} wt={700}>each harness: its own verdict</Tx>
      {/* the smallest harness */}
      <CodeCard x={100} y={260} w={600} s={26} gut at="s2" d={10} out="s3" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn my_harness() {', m: 'h'}, {t: '    assert!(1 + 1 == 2);', m: 'h'}, {t: '}', m: 'h'},
      ]} />
      <Term x={100} y={490} w={1100} s={22} at="17.2s" out="s3" rows={[
        {t: 'Checking harness my_harness...'}, {t: '…', c: C.dim, at: '20.1s'}, {t: ' ** 0 of 2 failed', c: C.green, at: '20.1s'}, {t: '…', c: C.dim, at: '20.1s'},
        {t: 'VERIFICATION:- SUCCESSFUL', c: C.green, at: '20.1s'}, {t: '…', c: C.dim, at: '23.1s'},
        {t: 'Complete - 1 successfully verified harnesses, 0 failures, 1 total.', c: C.green, at: '23.1s'},
      ]} />
      {/* two rules */}
      <Tx at="s3" x={100} y={250} s={30} c={C.red} wt={800}>two rules</Tx>
      <CodeCard x={100} y={310} w={760} s={26} gut at="28.5s" lines={[{t: '#[kani::proof]', m: 'h'}, {t: 'fn harness_with_input(x: u8) {', m: 'h'}, {t: '    assert!(x == x);', m: 'h'}, {t: '}', m: 'h'}]} />
      {S.on('28.5s') ? <div style={{position: 'absolute', left: 100 + 2 + 28.6 + 21 * 15.6 - 8, top: 310 + 15 + 37.7 - 4, width: 7 * 15.6 + 16, height: 44, borderRadius: 22, border: `3px solid ${C.red}`, opacity: S.lin('28.5s', 10, 6)}} /> : null}
      <ErrBlock x={100} y={510} w={1000} s={24} at="28.5s" d={8} msg="functions used as harnesses cannot have any arguments" />
      <In at="31.0s" x={900} y={385} from="left"><Chip color={C.violet} mono size={26}>let x: u8 = kani::any();</Chip></In>
      <Tx at="31.0s" x={900} y={340} s={26} c={C.violet} wt={700}>inputs come from inside the body:</Tx>
      <CodeCard x={100} y={620} w={760} s={26} gut at="37.8s" lines={[{t: '#[kani::unwind(4)]', m: 'h'}, {t: 'fn not_a_harness() {', m: 'c'}, {t: '    for i in 0..3 { assert!(i < 3); }', m: 'c'}, {t: '}', m: 'c'}]} />
      <ErrBlock x={100} y={820} w={1240} s={24} at="39.3s" msg="the `unwind` attribute also requires the `#[kani::proof]` attribute" />
    </>
  );
};
void T; void Move;
