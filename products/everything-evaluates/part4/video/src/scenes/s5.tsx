// Scenes for section 5: Wrap-up (S5-1 … S5-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Sort, SortLine, sortLayout, Frisket, Press, Case, CordBlock, Ladder, Cap, L, Mark, txt, lerp, clamp01, bump, mix, useE} from '../motifs';

// ================================================================ S5-1 Everything, in six pictures
const PW = 560, PH = 360;
const PX = [100, 680, 1260], PY = [210, 590];

const Page: React.FC<{i: number; title: string; c: string; on: number; active: number; children?: React.ReactNode}> = ({i, title, c, on, active, children}) => {
  const x = PX[i % 3], y = PY[Math.floor(i / 3)];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: PW, height: PH}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 10, border: `2.5px ${on > 0 ? 'solid' : 'dashed'} ${on > 0 ? mix(rgba(C.text, 0.3), c, 0.35 + 0.65 * active) : rgba(C.text, 0.25)}`, background: rgba(C.text, 0.03 + 0.03 * on), boxShadow: active > 0 ? `0 0 ${26 * active}px ${rgba(c, 0.35 * active)}` : undefined}} />
      <div style={{position: 'absolute', left: 22, top: 14, display: 'flex', alignItems: 'center', gap: 12, opacity: on}}>
        <span style={txt(24, 800, C.dim, true)}>{i + 1}</span>
        <span style={txt(32, 800, c)}>{title}</span>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: on}}>{children}</div>
    </div>
  );
};

export const F31: React.FC = () => {
  const S = useS();
  const e = useE();
  const keys = ['s1', 's2', 's3', 's4', 's5', 's6'];
  const on = keys.map(k => e(k, 14));
  const active = (n: number) => (S.on(keys[n]) && (n === 5 || !S.on(keys[n + 1])) ? on[n] : 0);
  const sheet = e('0.96s', 14);
  // page 2: the press
  const sheetIn = e('18.00s', 26);
  const close2 = S.on('18.00s', 18) ? bump(S.lin('18.00s', 20, 18)) : 0;
  const born = e('20.00s', 26);
  // page 4: the 2 lifts out
  const lift = e('33.44s', 20);
  // page 5: brighten once
  const bright = S.on('39.92s') ? bump(S.lin('39.92s', 24)) : 0;
  // page 6: one turn unwinds
  const unw = e('47.04s', 18);
  const tsh = 'tortoiseshell'.split('');
  const SW5 = 34, SH5 = 50, G5 = 3, X5 = 22, Y5 = 150;
  const sl5 = sortLayout(tsh, X5 + 20, SW5, G5);
  return (
    <>
      <H color={C.gold} at="0.30s">Everything, in six pictures</H>
      <div style={{position: 'absolute', left: 80, top: 190, width: 1760, height: 780, borderRadius: 14, background: rgba(C.text, 0.04), border: `2px solid ${rgba(C.text, 0.18)}`, opacity: sheet}} />
      {sheet > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: sheet}}>
          <Page i={0} title="Evaluation" c={C.gold} on={on[0]} active={active(0)}>
            <Ladder x={30} y={74} s={34} gap={1.5} w={500} rungs={[{t: L({t: '(1 + 2) * 5', s: 34}), at: '5.12s'}, {t: L({t: '3 * 5', s: 34}), at: '7.84s'}, {t: <span style={{color: C.gold}}>15</span>, at: '9.84s'}]} />
            <In at="13.36s" x={30} y={270} w={500} from="fade"><div style={{...txt(28, 700, C.text)}}>names are labels for values</div><div style={{marginTop: 8, height: 3, width: 380, borderRadius: 2, background: rgba(C.gold, 0.7)}} /></In>
          </Page>
          <Page i={1} title="Functions" c={C.blue} on={on[1]} active={active(1)}>
            <Svg>
              <Press x={40} y={70} k={0.7} name="maximum" type="" close={close2} inV="3" inP={sheetIn} />
              {born > 0 ? <Press x={lerp(230, 340, born)} y={lerp(170, 120, born)} k={lerp(0.15, 0.45, born)} name="" type="" o={clamp01(born * 2)} /> : null}
            </Svg>
            <In at="20.00s" x={330} y={290} w={220} from="fade"><div style={{...txt(26, 700, C.blue, true), textAlign: 'center', width: 210}}>maximum 3</div></In>
            <In at="18.00s" x={40} y={306} w={280} from="fade"><div style={{...txt(24, 700, C.dim), whiteSpace: 'normal'}}>one argument at a time</div></In>
          </Page>
          <Page i={2} title="Types" c={C.teal} on={on[2]} active={active(2)}>
            {[{v: '14', t: ': Nat', y: 110}, {v: '"Hi"', t: ': String', y: 220}].map((r, j) => (
              <div key={j} style={{position: 'absolute', left: 50, top: r.y, display: 'flex', alignItems: 'center', gap: 18, opacity: e('s3', 12, j * 8)}}>
                <L t={r.v} s={52} />
                <span style={{padding: '4px 14px', borderRadius: 8, background: rgba(C.teal, 0.14), border: `2px solid ${C.teal}`, ...txt(32, 700, C.teal, true)}}>{r.t}</span>
                <div style={{opacity: e('27.20s', 10, j * 4), transform: `scale(${0.6 + 0.4 * e('27.20s', 10, j * 4)})`}}><Mark s={46} /></div>
              </div>
            ))}
          </Page>
          <Page i={3} title="Data" c={C.violet} on={on[3]} active={active(3)}>
            <Case x={50} y={120} w={250} h={190} card="some" s={44} cells={[{v: <span style={{...txt(44, 700, C.gold, true), opacity: 0.25 * lift}}>·</span>}]} />
            <div style={{position: 'absolute', left: lerp(140, 380, lift), top: lerp(183, 130, lift) - 50 * bump(lift), width: 70, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, background: lift > 0 ? rgba(C.gold, 0.12 * lift) : 'transparent', border: `2px solid ${rgba(C.gold, 0.8 * lift)}`, ...txt(44, 700, C.gold, true)}}>2</div>
            <div style={{position: 'absolute', left: 380, top: 225, width: 70, textAlign: 'center', opacity: e('33.44s', 10, 14), ...txt(32, 700, C.text, true)}}>x</div>
            <div style={{position: 'absolute', left: 340, top: 275, width: 160, textAlign: 'center', opacity: e('33.44s', 10, 18), ...txt(24, 700, C.dim)}}>taken apart</div>
          </Page>
          <Page i={4} title="Strings" c={C.green} on={on[4]} active={active(4)}>
            <SortLine x={X5} y={Y5} chars={tsh} sw={SW5} sh={SH5} gap={G5} glow={() => bright} gc={C.green} />
            <Frisket x0={X5 - 6} x1={sl5[12].x + SW5 + 20} y={Y5} h={SH5} l={sl5[0].x - G5 / 2 - 2} r={sl5[7].x + SW5 + G5 / 2} o={e('s5', 12, 10)} />
            <In at="s5" d={14} x={22} y={262} w={520} from="fade"><div style={{...txt(26, 700, C.dim), whiteSpace: 'normal'}}>UTF-8 bytes; a slice is a window, not a copy</div></In>
          </Page>
          <Page i={5} title="Recursion" c={C.slate} on={on[5]} active={active(5)}>
            <Svg>
              <CordBlock x={280} y={170} turns={2 - unw} label={unw > 0.5 ? 'n + 1' : 'n + 2'} w={130} h={130} />
            </Svg>
            <In at="s6" d={10} x={22} y={305} w={520} from="fade"><div style={{...txt(26, 700, C.dim), textAlign: 'center', width: 516}}>each call on something smaller</div></In>
          </Page>
        </div>
      ) : null}
      <Illus x={100} y={984} at="0.96s" />
    </>
  );
};

// ================================================================ S5-2 Build it, take it apart
export const F32: React.FC = () => {
  const S = useS();
  const e = useE();
  const BW = 380, BH = 130;
  const LX = 200, RX = 1340, Y = 600;
  const blk = e('3.68s', 14);
  const two = e('4.88s', 10);
  const mat = e('7.24s', 14);
  const mv = e('8.00s', 28);
  const seated = mv >= 1;
  const toC = e('10.40s', 24);
  const MX = lerp(RX, 960 - BW / 2, toC);
  const row = [
    {t: '.drop 6', k: '16.24s', d: 0},
    {t: '{α}', k: '16.24s', d: 4},
    {t: '| arms', k: '16.24s', d: 8},
    {t: 'let', k: '16.24s', d: 12},
    {t: 'fun', k: '16.24s', d: 16},
    {t: '⟨1, 2⟩', k: '16.24s', d: 20},
    {t: 's!"…"', k: '16.24s', d: 24},
    {t: '(· + 1)', k: '17.64s', d: 0},
  ];
  const fs = 30, cw = fs * 0.6, gap = 14;
  const ws = row.map(r => r.t.length * cw + 30);
  const RW = ws.reduce((a, b) => a + b, 0) + gap * (row.length - 1);
  const settle = e('19.60s', 26);
  const k = lerp(1, 0.78, settle);
  const rowY = lerp(420, Y - 88, settle);
  let acc = 0;
  const xs = ws.map(w => { const x = acc; acc += w + gap; return x; });
  const face = (o: number) => (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, opacity: o}}>
      <span style={txt(56, 700, C.violet, true)}>some</span>
      <span style={{...txt(56, 700, mix(C.text, C.gold, two), true), textShadow: two > 0 ? `0 0 ${18 * two}px ${rgba(C.gold, 0.7 * two)}` : undefined}}>2</span>
    </div>
  );
  const turn = Math.abs(Math.cos(Math.PI * mv));
  return (
    <>
      <H color={C.violet} at="0.30s">Build it, take it apart</H>
      {/* the matrix: the mould the sort was cast in */}
      {mat > 0 ? (
        <div style={{position: 'absolute', left: MX, top: Y, width: BW, height: BH, opacity: mat, borderRadius: 12, background: '#0b0c10', border: `3px solid ${rgba(C.violet, 0.75)}`, boxShadow: 'inset 0 8px 18px rgba(0,0,0,0.8)'}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>
            <span style={txt(56, 700, rgba(C.violet, 0.8), true)}>some</span>
            <span style={{width: 70, height: 84, borderRadius: 8, border: `3px dashed ${seated ? C.gold : rgba(C.text, 0.6)}`, background: seated ? rgba(C.gold, 0.16) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(56, 700, seated ? C.gold : C.dim, true)}}>{seated ? '2' : 'x'}</span>
          </div>
          {seated ? <div style={{position: 'absolute', right: 70, bottom: -34, ...txt(26, 700, C.dim, true)}}>x</div> : null}
        </div>
      ) : null}
      {/* the sort: the value as it is written */}
      {blk > 0 && !seated ? (
        <div style={{position: 'absolute', left: lerp(LX, RX, mv), top: Y - 60 * bump(mv), width: BW, height: BH, opacity: blk, transform: `scaleY(${lerp(0.25, 1, turn)})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: mv > 0.5 ? '#3a3f4c' : rgba(C.violet, 0.16), border: `3px solid ${C.violet}`, boxShadow: '0 12px 26px rgba(0,0,0,0.45)'}} />
          {face(mv > 0.5 ? 0 : 1)}
        </div>
      ) : null}
      <In at="3.68s" x={LX} y={Y + BH + 20} w={BW} from="fade" out="8.00s"><div style={{...txt(34, 700, C.text), textAlign: 'center', width: BW}}>build</div></In>
      <In at="7.24s" x={RX} y={Y + BH + 20} w={BW} from="fade" out="10.40s"><div style={{...txt(34, 700, C.text), textAlign: 'center', width: BW}}>take apart</div></In>
      <Illus x={100} y={960} at="3.68s" />
      <In at="10.40s" x={100} y={240} w={1720} from="up"><div style={{...txt(46, 800, C.text), textAlign: 'center'}}>Knowing how to build a value means knowing how to take it apart.</div></In>
      {/* the row of shorthand sorts */}
      <div style={{position: 'absolute', left: 960 - RW / 2, top: rowY, width: RW, height: 80, transform: `scale(${k})`, transformOrigin: '50% 100%'}}>
        {row.map((r, i) => {
          const p = e(r.k, 12, r.d);
          if (p <= 0) return null;
          return (
            <div key={i} style={{position: 'absolute', left: xs[i], top: -30 * (1 - p), width: ws[i], height: 80, opacity: p, borderRadius: 8, background: '#262b35', border: `2.5px solid ${i === row.length - 1 ? C.gold : C.slate}`, boxShadow: '0 6px 14px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <L t={r.t} s={fs} />
            </div>
          );
        })}
      </div>
      <Cap at="23.20s" y={880} c={C.green} s={40}>less to write, the same meaning underneath</Cap>
    </>
  );
};

// ================================================================ S5-3 Title card
export const F33: React.FC = () => {
  const S = useS();
  const e = useE();
  const ex = e('0.72s', 10);
  const res = e('2.00s', 8);
  const fl = e('3.84s', 8);
  const fr = 'tortoiseshell'.split('');
  const fsl = sortLayout(fr, 140 + 20, 40, 4);
  const ghost = 0.2 * ex;
  return (
    <>
      {/* faint callbacks */}
      <div style={{position: 'absolute', inset: 0, opacity: ghost}}>
        <SortLine x={140} y={800} chars={fr} sw={40} sh={58} gap={4} />
        <Frisket x0={134} x1={fsl[12].x + 60} y={800} h={58} l={fsl[0].x - 4} r={fsl[7].x + 42} />
        <Svg>
          <Press x={1420} y={640} k={0.8} name="add1" type="" />
          <CordBlock x={300} y={330} turns={2} w={120} h={120} />
        </Svg>
      </div>
      {ex > 0 ? <Illus x={100} y={970} at="0.72s" /> : null}
      <In at="3.20s" x={0} y={240} w={1920} from="down"><div style={{...txt(104, 800, C.text), textAlign: 'center', letterSpacing: -1}}>Saying It Shorter</div></In>
      <div style={{position: 'absolute', left: 0, top: 470 + (1 - ex) * 30, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, opacity: ex}}>
        <L t="#eval 1 + 2" s={64} />
        <span style={{...txt(64, 700, C.gold, true), opacity: res, transform: `translateX(${(1 - res) * -20}px)`, display: 'inline-block'}}>⇒ 3</span>
      </div>
      <div style={{position: 'absolute', left: 0, top: 590, width: 1920, textAlign: 'center', opacity: fl, transform: `scale(${0.7 + 0.3 * fl})`, ...txt(54, 700, C.gold)}}>❦</div>
      <div style={{position: 'absolute', left: 0, top: 670, width: 1920, textAlign: 'center', opacity: fl, ...txt(48, 800, C.gold)}}>Everything evaluates.</div>
    </>
  );
};
