// Scenes for section 12: Outro (S12-1).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H} from '../kit';
import {Padlock} from '../kani';
import {Illus} from '../fx';
import {Tx, Cap, Move, Pegboard, Outline, Mould, Comb, Trough, mo} from '../motifs';

const BX = 80, BY = 220, BW = 1760, BH = 640;
const COL = (i: number) => 110 + i * 430;
const OY = 262, OW = 400, OH = 300;
// the empty parse outline inside the mini shadow board (column 4)
const MB = {x: COL(3) + 24, y: OY + 34, w: 352, h: 236};
const MO = (j: number) => ({x: MB.x + 14 + j * 84, y: MB.y + 40, w: 72, h: 170});

const Recap: React.FC<{i: number; c: string; at: string; dAt: string; head: React.ReactNode; detail: React.ReactNode}> = ({i, c, at, dAt, head, detail}) => (
  <>
    <Tx at={at} x={COL(i)} y={OY + OH + 26} w={OW} s={28} c={c} wt={800}>{head}</Tx>
    <Tx at={dAt} x={COL(i)} y={OY + OH + 116} w={OW} s={24} c={C.text} wt={500}>{detail}</Tx>
  </>
);

export const F31: React.FC = () => {
  const S = useS();
  const push = S.ease('44.1s', 30) * (1 - S.ease('46.16s', 24));
  const parse = MO(3);
  const px = parse.x + parse.w / 2, py = parse.y + parse.h / 2;
  const sc = 1 + 3.2 * push;
  const glowP = S.on('40.9s') ? 0.4 + 0.6 * S.lin('40.9s', 10) : 0;
  const ticket = [
    {t: '#[kani::proof]', k: '17.4s'}, {t: '#[kani::should_panic]', k: '18.7s'}, {t: '#[kani::unwind(N)]', k: '21.4s'}, {t: '#[kani::solver(…)]', k: '23.5s'},
    {t: '#[kani::stub(…)]', k: '26.9s', x: true}, {t: 'contracts', k: '26.9s', x: true, sans: true},
  ];
  return (
    <>
      <H color={C.gold} at="1.2s">Up to Sixteen</H>
      {[{x: 640, n: '16', ok: true}, {x: 900, n: '17', ok: false}].map((r, i) => (
        <In key={r.n} at="1.2s" d={6 + i * 5} x={r.x} y={92}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '6px 16px', borderRadius: 10, border: `2px solid ${r.ok ? C.green : C.red}`, background: rgba(r.ok ? C.green : C.red, 0.1)}}>
            <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.gold}}>{r.n}</span>
            <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: r.ok ? C.green : C.red}}>{r.ok ? 'SUCCESSFUL' : 'FAILED'}</span>
          </div>
        </In>
      ))}
      <Move dx={(960 - px) * push} dy={(500 - py) * push} sc={sc} ox={px} oy={py}>
        <In at="1.2s" d={4} x={0} y={0} from="fade" w={1920} h={1080}>
          <Pegboard x={BX} y={BY} w={BW} h={BH} />
          {[C.violet, C.teal, C.gold, C.slate].map((c, i) => <Outline key={i} x={COL(i)} y={OY} w={OW} h={OH} label="" c={c} />)}
        </In>
        {/* 1 · the type mould, the clay, the comb */}
        <In at="3.9s" x={0} y={0} w={1920} h={1080} from="down">
          <Mould x={COL(0) + 30} y={OY + 40} w={190} h={160} fill={1} label="u32" ls={28} />
        </In>
        {S.on('8.9s') ? <div style={{position: 'absolute', left: COL(0) + 240, top: OY + 40, width: 130, height: 96, borderRadius: 18, background: 'linear-gradient(180deg, #c9a27a, #a9805a)', border: '2px solid #7a5a3c', opacity: S.lin('8.9s', 10),
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#4a321c', textShadow: '1px 1px 0 #e3c39b'}}>Point</div> : null}
        {S.on('13.3s') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: S.lin('13.3s', 10)}}>
          <Comb x={COL(0) + 40} y={OY + 210} labels={['1', '2', '3', '4', '5', '6', '7', '8']} fw={30} fh={56} gap={6} cut={S.ease('13.6s', 20)} ls={22} isOdd={i => i % 2 === 0} />
        </div> : null}
        {/* 2 · the job ticket */}
        {S.on('14.6s') ? (
          <div style={{position: 'absolute', left: COL(1) + 24, top: OY + 26, width: OW - 48, height: OH - 44, borderRadius: 12, background: C.panel2, border: `3px solid ${C.slate}`, opacity: S.lin('14.6s', 10)}}>
            {ticket.map((r, i) => {
              const on = S.on(r.k);
              return (
                <div key={i} style={{position: 'absolute', left: 14, top: 14 + i * 40, display: 'flex', alignItems: 'center', gap: 10}}>
                  <div style={{width: 24, height: 24, boxSizing: 'border-box', borderRadius: 5, border: `3px solid ${r.x && on ? C.orange : on ? C.teal : C.slate}`, background: on && !r.x ? rgba(C.teal, 0.8) : undefined}} />
                  <div style={{fontFamily: r.sans ? FONT : MONO, fontSize: 22, fontWeight: 700, color: r.x && on ? C.orange : on ? C.teal : rgba(C.slate, 0.8), whiteSpace: 'nowrap'}}>{r.t}</div>
                  {r.x && on ? <div style={{position: 'relative', width: 26, height: 32, opacity: S.lin(r.k, 8)}}><Padlock x={0} y={0} s={24} /></div> : null}
                </div>
              );
            })}
          </div>
        ) : null}
        {/* 3 · the locked tape over the trough */}
        <In at="28.3s" x={0} y={0} w={1920} h={1080} from="down">
          <Trough x={COL(2) + 16} y={OY + 150} w={OW - 32} s={30} stopAt={8} stopDash={false} dark={S.lin('34.7s', 12)} darkFrom={8} />
          <div style={{position: 'absolute', left: COL(2) + 16, top: OY + 100, width: 8 + 8 * 36 - 3, height: 18, borderRadius: 3, background: 'linear-gradient(180deg, #ecd98a, #b89a3a)'}} />
          <div style={{position: 'absolute', left: COL(2) + 16 + 8 + 8 * 36 - 3 - 14, top: OY + 66, width: 28, height: 24, borderRadius: 6, background: C.gold, border: '3px solid #6b4f10', boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: COL(2) + 16 + 8 + 8 * 36 + 20, top: OY + 60, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.gold}}>16</div>
        </In>
        {S.on('34.7s') ? <div style={{position: 'absolute', left: COL(2) + 330, top: OY + 210, opacity: S.lin('34.7s', 10), fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.amber}}>?</div> : null}
        {/* 4 · a small shadow board */}
        <In at="37.1s" x={0} y={0} w={1920} h={1080} from="down">
          <Pegboard x={MB.x} y={MB.y} w={MB.w} h={MB.h} />
          {['bar', 'foo', 'func', 'parse'].map((n, j) => {
            const m = MO(j);
            return (
              <React.Fragment key={n}>
                <Outline x={m.x} y={m.y} w={m.w} h={m.h} label={n} ls={22} glow={j === 3 ? glowP : 0} />
                {j < 3 ? (j === 1 ? [0.28, 0.72] : [0.5]).map(f => <div key={f} style={{position: 'absolute', left: m.x + m.w * f - 9, top: m.y + 14, width: 18, height: 46, borderRadius: 5, background: rgba(C.teal, 0.45), border: `2px solid ${C.teal}`}} />) : null}
              </React.Fragment>
            );
          })}
        </In>
      </Move>
      <Illus at="1.2s" x={BX + BW - 170} y={BY + BH + 12} />
      {/* the four lines, beside their miniatures */}
      {push < 0.05 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - push * 20}}>
          <Recap i={0} c={C.violet} at="3.9s" dAt="5.6s" head={<>{mo('kani::any()', C.violet)} is every valid value of a type</>}
            detail={<>{mo('Arbitrary')} for primitives and arrays; derive it or write it; {mo('any_where')} and {mo('assume')} narrow it</>} />
          <Recap i={1} c={C.teal} at="14.6s" dAt="26.9s" head="Attributes say how a harness is checked" detail="stubs and contracts are experimental" />
          <Recap i={2} c={C.gold} at="28.3s" dAt="31.0s" head="A bounded proof is as strong as its bound" detail={<>{mo('bounded_any')} gives every value up to N, and nothing past it</>} />
          <Recap i={3} c={C.slate} at="37.1s" dAt="38.4s" head={<>{mo('kani list', C.slate)} shows what you have</>} detail="harnesses, contracts, and the contracts nothing checks" />
        </div>
      ) : null}
      {push > 0 ? <div style={{position: 'absolute', left: 420, top: 890, width: 1000, height: 70, borderRadius: 12, background: C.bg, opacity: Math.min(1, push * 3)}} /> : null}
      <Cap at="44.1s" d={8} out="s6" x={430} y={900} w={1060} c={C.amber}>a contract with no harness is a promise nobody has checked yet</Cap>
      {/* the one-line answer */}
      <div style={{position: 'absolute', left: 0, top: 908, width: 1920, display: 'flex', justifyContent: 'center', gap: 34}}>
        {[{k: '47.4s', t: 'let every input be possible', c: C.violet}, {k: '49.4s', t: 'know how far your proof reaches', c: C.gold}, {k: '52.1s', t: 'let Kani show you the one that breaks your code', c: C.green}].map(p => (
          <div key={p.k} style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: p.c, whiteSpace: 'nowrap', opacity: S.lin(p.k, 10), transform: `translateY(${(1 - S.ease(p.k, 14)) * 12}px)`}}>{p.t}</div>
        ))}
      </div>
    </>
  );
};
