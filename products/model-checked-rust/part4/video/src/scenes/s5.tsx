// Scenes for section 5: What goes into it (S5-1 fields from separate clouds, S5-2 reel and cartridge, S5-3 gold lids).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {CodeCard, Mark} from '../kani';
import {Illus} from '../fx';
import {Cap, Shell, KTab, Mono, Cloud, Note, LockIcon, mix, clamp01} from '../motifs';

// ---------------------------------------------------------------- S5-1 · Values Kani can make
export const F11: React.FC = () => {
  const S = useS();
  const anyP = S.on('7.04s') ? S.ease('7.04s', 20) : 0;
  const alive = S.on('12.80s') ? S.ease('12.80s', 22) : 0;
  const fx = S.on('24.24s') ? S.ease('24.24s', 16) : 0, fy = S.on('24.96s') ? S.ease('24.96s', 16) : 0;
  const lockPulse = S.on('26.80s') ? Math.max(0, Math.sin((S.f - S.at('26.80s')) / 4)) * (1 - S.lin('26.80s', 30)) : 0;
  const flips = S.on('29.01s') ? Math.floor((S.f - S.at('29.01s')) / 6) : -1;
  const variant = flips < 0 ? -1 : flips >= 4 ? 1 : flips % 2;
  const vFill = S.on('29.01s', 26) ? S.ease('29.01s', 16, 26) : 0;
  const PX = 1000, PY = 250;
  return (
    <>
      {/* s1: an argument slot filled from kani::any() */}
      <In at="s1" x={100} y={160} w={330} h={100} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px dashed ${rgba(C.violet, 0.5 + 0.5 * anyP)}`, background: rgba(C.violet, 0.06), position: 'relative', overflow: 'hidden'}}>
          <svg width={330} height={100} style={{position: 'absolute', left: 0, top: 0}}><Cloud x={10} y={10} w={310} h={80} n={50} seed="slot" p={anyP} r={5} /></svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}><span style={{color: C.text, background: rgba(C.bg, 0.85), borderRadius: 8, padding: '0 10px'}}>x: u32</span></div>
        </div>
      </In>
      <Note at="3.84s" x={460} y={182} c={C.violet} s={30} mono>Arbitrary</Note>
      <In at="7.04s" x={680} y={186} from="fade"><Mono x={0} y={0} s={30} c={C.violet} w={700}>= kani::any()</Mono></In>

      {/* s2: a reference to a value kept alive for the whole harness */}
      <In at="s2" x={100} y={300} w={800} from="fade"><T s={26} w={700} c={C.teal}>the harness, start to end</T></In>
      <In at="s2" x={100} y={340} w={800} h={26} from="left"><div style={{width: '100%', height: '100%', borderRadius: 13, background: rgba(C.teal, 0.75)}} /></In>
      <In at="11.48s" x={120} y={390} w={150} h={64} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet}}>u32</div>
      </In>
      {alive > 0 ? <div style={{position: 'absolute', left: 120, top: 466, width: 150 + 630 * alive, height: 10, borderRadius: 5, background: rgba(C.violet, 0.7)}} /> : null}
      {alive > 0.9 ? <div style={{position: 'absolute', left: 120, top: 482, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.violet, opacity: S.lin('12.80s', 10, 20)}}>alive for the whole harness</div> : null}
      <In at="14.72s" x={560} y={520} from="fade">
        <div style={{padding: '8px 18px', borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.blue}}>f(r: <span style={{color: C.violet}}>&u32</span>)</div>
      </In>
      <Svg><Arrow x1={270} y1={440} x2={600} y2={540} at="14.72s" color={C.violet} w={5} bend={-40} /></Svg>
      {S.on('14.72s', 10) ? <div style={{position: 'absolute', left: 410, top: 520, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.violet, opacity: S.lin('14.72s', 8, 10)}}>&amp;</div> : null}

      {/* s3: Point filled field by field from separate clouds */}
      <In at="21.76s" x={PX} y={PY - 70} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: MONO, fontSize: 28, color: C.dim, padding: '4px 14px', border: `2px dashed ${rgba(C.dim, 0.6)}`, borderRadius: 8}}>#[derive(Arbitrary)]</div>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>not needed</div>
        </div>
      </In>
      <In at="s3" x={PX} y={PY} w={820} from="fade">
        <div style={{boxSizing: 'border-box', borderRadius: 18, background: '#111318', border: `2px solid ${rgba(C.blue, 0.6)}`, padding: '14px 24px'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: C.text}}><span style={{color: '#d6a8e8'}}>struct</span> Point</div>
          {[{n: 'x', p: fx}, {n: 'y', p: fy}].map((f, i) => (
            <div key={f.n} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, height: 70}}>
              <div style={{position: 'relative', width: 40, height: 48}}><LockIcon s={36} c={mix(0, 1, lockPulse) > 0.3 ? C.gold : C.slate} /></div>
              <div style={{width: 150, fontFamily: MONO, fontSize: 30, color: C.text}}>{f.n}: <span style={{color: '#e6c07b'}}>i32</span></div>
              <div style={{width: 200, height: 60, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba(C.violet, 0.4 + 0.6 * f.p)}`, background: rgba(C.violet, 0.3 * f.p), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.violet}}>{f.p > 0.5 ? 'any i32' : ''}</div>
              <svg width={300} height={70}><Cloud x={10} y={6} w={260} h={58} n={36} seed={'pf' + i} p={S.on('s3') ? S.ease('s3', 16, 8 + i * 6) : 0} r={5} /></svg>
            </div>
          ))}
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 6}}>private fields · each from its own cloud</div>
        </div>
      </In>
      <In at="28.36s" x={PX} y={640} w={820} from="up">
        <div style={{boxSizing: 'border-box', borderRadius: 18, background: '#111318', border: `2px solid ${rgba(C.blue, 0.6)}`, padding: '14px 24px'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: C.text}}><span style={{color: '#d6a8e8'}}>enum</span> Shape</div>
          <div style={{display: 'flex', gap: 20, marginTop: 12, alignItems: 'center'}}>
            {['Circle', 'Square'].map((v, i) => (
              <div key={v} style={{padding: '8px 18px', borderRadius: 12, border: `3px solid ${variant === i ? C.violet : rgba(C.slate, 0.5)}`, background: variant === i ? rgba(C.violet, 0.18) : 'transparent', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: variant === i ? C.text : C.dim}}>
                {v}(<span style={{color: variant === i && vFill > 0.5 ? C.violet : '#e6c07b'}}>{variant === i && vFill > 0.5 ? 'any u32' : 'u32'}</span>)
              </div>
            ))}
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>variant picked too</div>
          </div>
        </div>
      </In>
      {S.on('s3') ? <Illus x={1640} y={PY - 60} /> : null}

      {/* s4: manhattan overflows */}
      <CodeCard x={100} y={640} w={820} s={28} at="s4" gut title="Point::manhattan" lines={[
        {t: 'pub fn manhattan(&self) -> i32 {', m: 'c'}, {t: '    self.x.abs() + self.y.abs()', m: 'c'}, {t: '}', m: 'c'},
      ]} marks={[{at: '33.60s', line: 2, a: 17, b: 18, c: C.red}]} />
      {S.on('36.24s') ? <Mono x={100} y={860} s={26} c={C.red} w={700} style={{opacity: S.lin('36.24s', 8)}}>Failed Checks: attempt to add with overflow</Mono> : null}
      <In at="40.48s" x={100} y={910} from="fade">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}><span style={{fontFamily: MONO, color: C.red}}>i32::MIN.abs()</span> overflows too <span style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>(attempt to negate with overflow)</span></div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Vectors and slices of numbers
const CELL = 54, CG = 4, TX0 = 330;
const cellX = (i: number) => TX0 + i * (CELL + CG);
const Reel: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 70, rot = 0}) => (
  <svg style={{position: 'absolute', left: x - r, top: y - r}} width={2 * r} height={2 * r}>
    <g transform={`rotate(${rot} ${r} ${r})`}>
      <circle cx={r} cy={r} r={r - 4} fill="#2a2f38" stroke={C.slate} strokeWidth={5} />
      {[0, 120, 240].map(a => <circle key={a} cx={r + r * 0.45 * Math.cos(a * Math.PI / 180)} cy={r + r * 0.45 * Math.sin(a * Math.PI / 180)} r={r * 0.18} fill={C.bg} stroke={C.slate} strokeWidth={3} />)}
      <circle cx={r} cy={r} r={r * 0.12} fill={C.slate} />
    </g>
  </svg>
);
const TapeCells: React.FC<{y: number; n: number; faint?: number}> = ({y, n, faint}) => (
  <>
    {Array.from({length: Math.max(0, Math.floor(n))}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: cellX(i), top: y, width: CELL, height: CELL, boxSizing: 'border-box', borderRadius: 6, background: '#3b3324', border: `2px solid #6b5a3a`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, color: '#d8c7a0', opacity: faint && i >= faint ? 0.5 : 1}}>{i}</div>
    ))}
  </>
);
export const F12: React.FC = () => {
  const S = useS();
  const VY = 330, SY = 640;
  const vecN = S.on('9.84s') ? mix(10, 25, S.ease('9.84s', 30)) : S.on('5.96s') ? mix(0, 10, S.ease('5.96s', 24)) : 0;
  const sliN = S.on('12.16s') ? mix(0, 16, S.ease('12.16s', 28)) : 0;
  const mark = (y: number, at: string) => S.on(at) ? (
    <>
      <div style={{position: 'absolute', left: cellX(20) - 5, top: y - 26, width: 6, height: CELL + 52, borderRadius: 3, background: C.gold, opacity: S.lin(at, 8)}} />
      <div style={{position: 'absolute', left: cellX(20) - 20, top: y + CELL + 28, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.gold, opacity: S.lin(at, 8)}}>20</div>
    </>
  ) : null;
  return (
    <>
      <Cap at="2.72s" x={100} y={150} w={1000} s={36} c={C.dim}>no length you set</Cap>
      <Illus x={1620} y={150} at="s1" />
      {/* Vec<u8>: an open reel */}
      <In at="s1" x={100} y={VY - 110} w={210} from="fade"><Mono x={0} y={0} s={30} c={C.text} w={700}>{'Vec<u8>'}</Mono></In>
      {S.on('s1') ? <Reel x={200} y={VY + CELL / 2 + 20} rot={vecN * 40} /> : null}
      <TapeCells y={VY} n={vecN} />
      {mark(VY, '7.04s')}
      <In at="7.04s" x={TX0} y={VY - 90} from="fade"><Mono x={0} y={0} s={26} c={C.text}>{'fn vec_len(v: Vec<u8>) { assert!(v.len() < 20); }'}</Mono></In>
      <Mark x={TX0} y={VY + CELL + 70} s={50} kind="bad" at="11.04s" />
      {S.on('11.04s') ? <Mono x={TX0 + 66} y={VY + CELL + 80} s={26} c={C.red} w={700} style={{opacity: S.lin('11.04s', 8)}}>Failure: assertion failed: v.len() &lt; 20</Mono> : null}

      {/* &[u8]: a closed cartridge */}
      <In at="s2" x={100} y={SY - 110} w={210} from="fade"><Mono x={0} y={0} s={30} c={C.text} w={700}>{'&[u8]'}</Mono></In>
      <In at="s2" x={110} y={SY - 30} w={200} h={120} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, background: '#2a2f38', border: `4px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
          {[0, 1].map(k => <div key={k} style={{width: 44, height: 44, borderRadius: 99, border: `4px solid ${C.slate}`, background: C.bg}} />)}
        </div>
      </In>
      <TapeCells y={SY} n={sliN} />
      {S.on('s2') ? mark(SY, 's2') : null}
      <In at="12.16s" x={TX0} y={SY - 90} from="fade"><Mono x={0} y={0} s={26} c={C.text}>{'fn lt20(data: &[u8]) { assert!(data.len() < 20); }'}</Mono></In>
      <Mark x={cellX(21) + 20} y={SY} s={54} kind="ok" at="15.68s" label="Success" />
      {S.on('20.56s') ? <div style={{position: 'absolute', left: cellX(16) + 6, top: SY - 2, width: 60, height: CELL + 4, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.text, opacity: S.lin('20.56s', 8)}}>16</div> : null}
      {S.on('20.56s') ? <div style={{position: 'absolute', left: cellX(16) - 3, top: SY - 6, width: 4, height: CELL + 12, background: C.text, opacity: S.lin('20.56s', 8)}} /> : null}

      {/* its real summary row: no marker */}
      <In at="22.80s" x={100} y={830} from="fade">
        <Mono x={0} y={0} s={28} c="#c9ced8">{'| slice_len2 | lt20 | #[kani::proof] '}<span style={{display: 'inline-block', width: 150, height: 34, verticalAlign: 'middle', boxSizing: 'border-box', border: `3px dashed ${rgba(C.dim, 0.8)}`, borderRadius: 8}} />{' | '}<span style={{color: C.green, fontWeight: 700}}>Success</span>{' |'}</Mono>
        <div style={{position: 'absolute', left: cellX(0) + 312, top: -38, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>no marker</div>
      </In>
      <Cap at="27.28s" x={100} y={920} s={32} c={C.text}>this version: slices of numbers hold at most 16 elements · a <span style={{fontFamily: MONO}}>Vec</span> can be any length</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-3 · Strings: opt in, and know the bound
export const F13: React.FC = () => {
  const S = useS();
  const lift = S.on('8.24s') ? S.ease('8.24s', 18) : 0;
  const lid = S.on('15.84s') ? S.ease('15.84s', 12) : 0;
  const COLX = (k: number) => 110 + k * 112, COLY = 600;
  const strs = ['""', '"a"', '"ab"', '"abc"', '"abcd"'];
  const lid2 = S.on('18.48s') ? S.ease('18.48s', 12) : 0;
  const SCX = (k: number) => 110 + k * 46, SCY = 770;
  const TY = 330;
  const rowY = (k: number) => TY + 38 + k * 38;
  return (
    <>
      <Shell x={100} y={140} s={26} at="s1" parts={[{t: 'cargo kani autoharness ', at: 's1'}, {t: '-Z autoharness', at: 's1', d: 14, c: C.orange, lock: true}, {t: ' --bounded-arguments', at: '6.80s', c: C.gold}]} />
      {/* the skipped tray */}
      <In at="s1" out="8.24s" x={1150} y={146} from="fade"><T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>skipped</T></In>
      {lift < 1 ? (
        <div style={{position: 'absolute', left: mix(1150, 100, lift), top: mix(184, rowY(1), lift), opacity: S.on('s1') ? S.lin('s1', 8) : 0}}>
          <Mono x={0} y={0} s={20} c="#c9ced8" style={{background: S.on('4.16s') && lift === 0 ? rgba(C.gold, 0.16) : undefined}}>{'| bounded | initial | Requires --bounded-arguments …'}</Mono>
        </div>
      ) : null}
      {/* the selected table, each row marked (bounded) */}
      <KTab x={100} y={TY} s={24} lh={1.58} widths={[7, 10, 24, 19]} rows={[
        {c: ['Crate', 'Selected Function', 'Kind of Automatic Harness', 'Verification Result'], head: true, at: '8.24s'},
        {c: ['bounded', 'flags', '#[kani::proof]', 'Success'], at: '8.24s', d: 2},
        {c: ['bounded', 'initial', '#[kani::proof]', 'Success'], at: '8.24s', d: 18, hl: '8.24s'},
        {c: ['bounded', 'short_name', '#[kani::proof]', 'Success'], at: '8.24s', d: 4},
      ]} cellNode={(r, c, t) => c === 2 && r > 0 ? <>{t.slice(0, 15)}<span style={{color: C.gold, fontWeight: 700, opacity: S.on('11.84s') ? S.lin('11.84s', 8) : 0}}>(bounded)</span>{t.slice(24)}</> : t} />

      {/* strings by byte length under a gold lid */}
      {S.on('s3') ? <Illus x={COLX(6)} y={COLY + 100} t="for example" /> : null}
      {Array.from({length: 9}, (_, k) => {
        const on = S.on('s3') ? S.lin('s3', 8, k * 2) : 0;
        const empty = k >= 5;
        return (
          <div key={k} style={{position: 'absolute', left: COLX(k), top: COLY, width: 100, opacity: on}}>
            <div style={{height: 60, boxSizing: 'border-box', borderRadius: 10, border: `2px ${empty ? 'dashed' : 'solid'} ${rgba(empty ? C.dim : C.text, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{empty ? '' : strs[k]}</div>
            <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.dim, marginTop: 6}}>{k} B</div>
          </div>
        );
      })}
      {lid > 0 ? <>
        <div style={{position: 'absolute', left: COLX(0) - 8, top: COLY - 22 - (1 - lid) * 40, width: COLX(4) + 116 - COLX(0), height: 12, borderRadius: 6, background: C.gold, opacity: lid}} />
        <div style={{position: 'absolute', left: COLX(4) + 104, top: COLY - 22, width: 8, height: 100, borderRadius: 4, background: C.gold, opacity: lid}} />
        <div style={{position: 'absolute', left: COLX(0), top: COLY - 62, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, opacity: lid}}>strings: up to 4 bytes</div>
      </> : null}
      <Note at="25.44s" x={COLX(5)} y={COLY - 66} c={C.dim} s={24}>never tried</Note>
      <Note at="38.64s" x={COLX(3)} y={COLY - 74} c={C.gold} s={24} mono>UTF-8</Note>
      {/* slices of other types, lidded at 16 */}
      {S.on('18.48s') ? Array.from({length: 20}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: SCX(k), top: SCY, width: 40, height: 40, boxSizing: 'border-box', borderRadius: 6, border: `2px ${k >= 16 ? 'dashed' : 'solid'} ${rgba(k >= 16 ? C.dim : C.text, 0.45)}`, opacity: S.lin('18.48s', 6, k), fontFamily: MONO, fontSize: 20, color: C.dim, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k + 1}</div>
      )) : null}
      {lid2 > 0 ? <>
        <div style={{position: 'absolute', left: SCX(0) - 6, top: SCY - 16, width: SCX(16) - SCX(0) + 4, height: 10, borderRadius: 5, background: C.gold, opacity: lid2}} />
        <div style={{position: 'absolute', left: SCX(16) - 6, top: SCY - 16, width: 6, height: 66, background: C.gold, opacity: lid2}} />
        <div style={{position: 'absolute', left: SCX(20) + 10, top: SCY + 4, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, opacity: lid2}}>other slices: up to 16 elements</div>
      </> : null}
      {/* short_name passes */}
      <CodeCard x={1180} y={COLY - 30} w={640} s={26} at="20.48s" gut title="short_name" lines={[{t: '    assert!(name.len() <= 4);', m: 'c'}]} />
      <Mark x={1180} y={COLY + 70} s={52} kind="ok" at="24.56s" label="Success" />
      {/* the note under the table */}
      {S.on('27.60s') ? ['Note: harnesses marked "(bounded)" use bounded nondeterministic values for some arguments (--bounded-arguments);', 'their verification results only hold up to the bounds, i.e., bugs that require larger input values may be missed.'].map((l, i) => (
        <Mono key={i} x={100} y={846 + i * 32} s={22} c={C.dim} style={{opacity: S.lin('27.60s', 8, i * 3)}}>{l}</Mono>
      )) : null}
      <Cap at="35.52s" x={100} y={928} s={36} c={C.text}>bounded green: no bug in anything this small</Cap>
    </>
  );
};
void Svg; void clamp01;
