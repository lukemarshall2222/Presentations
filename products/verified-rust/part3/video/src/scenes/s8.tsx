// Scenes for section 8: Proving forall, using exists
import React from 'react';
import {C, M, MONO, H, Svg, Arrow, rgba, useS} from '../kit';
import {ErrBlock, Mark} from '../verus';
import {Illus} from '../fx';
import {PCode, pcXY, Ledge, Inst, Cap, Token, ResLine, lerp, txt, useFade} from '../motifs';
import {Bag, Hook} from './s7';

// ---------------------------------------------------------------- F22 Proving and using
export const F22: React.FC = () => {
  const S = useS();
  const s = 22;
  const TX = 1000, CX = [1170, 1500], RY = [330, 470], CW = 310, CH = 120;
  const cell = (r: number, c: number, k: string, gold: boolean, pulseK?: string) => {
    if (!S.on(k)) return null;
    const pulse = pulseK && S.on(pulseK) ? Math.sin(Math.min(1, S.lin(pulseK, 20)) * Math.PI) : 0;
    const col = gold ? C.gold : C.slate;
    return (
      <div key={`${r}${c}`} style={{position: 'absolute', left: CX[c], top: RY[r], width: CW, height: CH, opacity: S.lin(k, 10), boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${col}`, background: rgba(col, 0.12 + 0.3 * pulse), display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: pulse ? `0 0 ${30 * pulse}px ${col}` : undefined, ...txt(28, 700, gold ? C.gold : C.text)}}>{gold ? 'trigger' : 'usually just works'}</div>
    );
  };
  const hoist = S.ease('22.7s', 22), hoist2 = S.ease('34.7s', 22);
  const ex = S.on('s5');
  const bind = pcXY(100, 260, s, 3, 8), bind2 = pcXY(100, 260, s, 3, 8);
  return (
    <>
      <H color={C.teal}>Proving and using</H>
      {/* the 2×2 */}
      {['proving', 'using'].map((h, c) => <div key={h} style={{position: 'absolute', left: CX[c], width: CW, top: 280, textAlign: 'center', ...txt(28, 700, C.dim)}}>{h}</div>)}
      {['forall', 'exists'].map((h, r) => <div key={h} style={{position: 'absolute', left: TX + 20, top: RY[r] + 42, ...txt(28, 700, C.text, true)}}>{h}</div>)}
      {[0, 1].map(r => [0, 1].map(c => <div key={`b${r}${c}`} style={{position: 'absolute', left: CX[c], top: RY[r], width: CW, height: CH, boxSizing: 'border-box', borderRadius: 14, border: `2px dashed ${C.line}`}} />))}
      {cell(0, 1, '8.1s', true, '36.7s')}
      {cell(1, 0, '13.0s', true, '36.7s')}
      {cell(0, 0, '18.6s', false, '39.4s')}
      {cell(1, 1, '18.6s', false, '39.4s')}
      {/* prove_forall, and its binder hoisted into the parameter list */}
      <PCode x={100} y={260} w={860} s={s} at="s4" out="s5" lines={[
        {t: 'proof fn prove_forall()', m: 'p', ok: '26.9s'},
        {t: '    ensures', m: 'p'},
        {t: '        forall|i: int, j: int|', m: 'p', o: 1 - 0.6 * hoist},
        {t: '            #![trigger dummy(i), dummy(j)]', m: 'p', dim: '30.2s'},
        {t: '            is_distinct(i, j) ==> is_distinct(j, i),', m: 'p'},
        {t: '{'},
        {t: '}'},
      ]} />
      <PCode x={100} y={260} w={860} s={s} at="s5" lines={[
        {t: 'proof fn use_exists(x: int)', m: 'p', ok: '36.7s'},
        {t: '    requires', m: 'p'},
        {t: '        exists|i: int| #![trigger dummy(i)]', m: 'p', o: 1 - 0.6 * hoist2},
        {t: '            x == i + 1 && is_distinct(i, 5),', m: 'p'},
        {t: '{'},
        {t: '    assert(x != 6);', m: 'p'},
        {t: '}'},
      ]} />
      {/* the hoisted versions (illustration) */}
      {S.on('22.7s') && !ex ? (
        <div style={{position: 'absolute', left: 100, top: 640, width: 860, opacity: S.lin('22.7s', 10), boxSizing: 'border-box', borderRadius: 14, border: `2px dashed ${C.teal}`, background: '#111318', padding: '14px 22px', ...txt(22, 500, C.text, true), whiteSpace: 'pre', lineHeight: 1.5}}>
          <div><span style={{color: C.teal, fontWeight: 700}}>proof</span> fn hoisted_forall(<span style={{opacity: hoist > 0.95 ? 1 : 0}}>i: int, j: int</span>)</div>
          <div>    <span style={{color: C.teal, fontWeight: 700}}>ensures</span> is_distinct(i, j) ==&gt; is_distinct(j, i),</div>
          <div>{'{ }'}</div>
        </div>
      ) : null}
      {S.on('22.7s') && hoist < 0.95 && !ex ? <div style={{position: 'absolute', left: lerp(bind.x + 7 * bind.cw, 100 + 22 + 22 * 13.2, hoist), top: lerp(bind.y, 654, hoist), ...txt(22, 700, C.teal, true), whiteSpace: 'pre'}}>i: int, j: int</div> : null}
      {S.on('34.7s') ? (
        <div style={{position: 'absolute', left: 100, top: 640, width: 860, opacity: S.lin('34.7s', 10), boxSizing: 'border-box', borderRadius: 14, border: `2px dashed ${C.teal}`, background: '#111318', padding: '14px 22px', ...txt(22, 500, C.text, true), whiteSpace: 'pre', lineHeight: 1.5}}>
          <div><span style={{color: C.teal, fontWeight: 700}}>proof</span> fn hoisted_exists(x: int, <span style={{opacity: hoist2 > 0.95 ? 1 : 0}}>i: int</span>)</div>
          <div>    <span style={{color: C.teal, fontWeight: 700}}>requires</span> x == i + 1 &amp;&amp; is_distinct(i, 5),</div>
          <div>{'{ assert(x != 6); }'}</div>
        </div>
      ) : null}
      {S.on('34.7s') && hoist2 < 0.95 ? <div style={{position: 'absolute', left: lerp(bind2.x + 7 * bind2.cw, 100 + 22 + 30 * 13.2, hoist2), top: lerp(bind2.y, 654, hoist2), ...txt(22, 700, C.teal, true), whiteSpace: 'pre'}}>i: int</div> : null}
      {S.on('26.9s') && !ex ? <Mark x={30} y={650} kind="ok" s={44} at="26.9s" /> : null}
      {S.on('22.7s') ? <Illus x={100} y={800} t="illustration" /> : null}
      <Cap x={480} y={560} at="30.2s" out="s5" s={26} c={C.dim}>trigger irrelevant here</Cap>
      <Cap x={1170} y={640} at="s4" s={28} c={C.text} w={640}>proving a forall: for an i you know nothing about</Cap>
      <Cap x={1170} y={740} at="s5" s={28} c={C.text} w={640}>using an exists: being handed an i</Cap>
      <Cap x={1170} y={850} at="36.7s" s={28} c={C.gold} w={640}>the solver picks i: it needs a trigger</Cap>
      <Cap x={1170} y={900} at="39.4s" s={28} c={C.text} w={640}>it's handed an arbitrary i: it doesn't</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F23 When "just works" doesn't
/** A glass dome over a span (x0..x1) of a code line whose top is y. */
const Dome: React.FC<{x0: number; x1: number; y: number; o?: number; glow?: number; door?: number}> = ({x0, x1, y, o = 1, glow = 0, door = 0}) => {
  const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2 + 30, ry = 42;
  return (
    <Svg>
      <defs><linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfe8ff" stopOpacity={0.22} /><stop offset="1" stopColor="#bfe8ff" stopOpacity={0.05} /></linearGradient></defs>
      <g opacity={o}>
        <path d={`M${cx - rx},${y + 40} A${rx},${ry} 0 0 1 ${cx + rx},${y + 40} Z`} fill="url(#glass)" stroke="#bfe8ff" strokeOpacity={0.7} strokeWidth={3} />
        <path d={`M${cx - rx * 0.7},${y - 10} A${rx * 0.75},${ry * 0.6} 0 0 1 ${cx - rx * 0.2},${y - ry + 40}`} fill="none" stroke="#ffffff" strokeOpacity={0.4} strokeWidth={4} />
        {door ? <rect x={cx + rx - 70} y={y - 20} width={48 * (1 - door) + 4} height={64} fill={rgba('#bfe8ff', 0.25)} stroke="#bfe8ff" strokeWidth={3} /> : null}
      </g>
    </Svg>
  );
};
const ENS = '        forall|i: int| is_even(i) ==> f(i),';
export const F23: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 240, s = 24;
  const fl = pcXY(PX, PY, s, 7, 8);
  const iDome = pcXY(PX, PY, s, 7, 15);
  const call = pcXY(PX, PY, s, 9, 17);
  const bump = S.on('24.0s') ? Math.abs(Math.sin(Math.min(1, S.lin('24.6s', 30)) * Math.PI * 2)) * S.lin('24.0s', 10) : 0;
  const glowI = S.on('33.3s') ? S.lin('33.3s', 10) : 0;
  return (
    <>
      <H color={C.teal}>When "just works" doesn't</H>
      <PCode x={PX} y={PY} w={1000} s={s} lines={[
        {t: 'spec fn f(i: int) -> bool {', m: 's', at: 's1', tw: true},
        {t: '    is_even(i * i)', m: 's', at: 's1'},
        {t: '}', m: 's', at: 's1'},
        {t: ''},
        {t: 'proof fn test_even_f()', m: 'p', at: '6.5s'},
        {t: '    ensures', m: 'p', at: '6.5s'},
        {t: ENS, m: 'p', at: '6.5s', bad: '11.9s', u: [{a: 8, b: 42, at: '11.9s'}]},
        {t: '{', at: '6.5s'},
        {t: '    lemma_even_f(i);', m: 'p', at: '24.0s', tw: true, u: [{a: 17, b: 18, at: '28.0s'}]},
        {t: '}', at: '6.5s'},
      ]} />
      <ErrBlock x={PX} y={680} w={1000} s={22} at="11.9s" out="s2" msg="postcondition not satisfied" src={ENS} caret={[8, 34]} extra={[{t: '   |         failed this postcondition', c: M.bad}]} results={[3, 1]} />
      <div style={{position: 'absolute', left: 1180, top: 300, opacity: S.on('16.5s') ? S.lin('16.5s', 10) * (1 - S.lin('s2', 10)) : 0}}>
        <div style={txt(30, 700, C.text, true)}>4 × 4 = 16</div>
        <div style={txt(30, 700, C.text, true)}>6 × 6 = 36</div>
        <div style={{...txt(28, 600, C.green), marginTop: 8}}>both even</div>
      </div>
      {S.on('16.5s') && !S.on('s2') ? <Illus x={1180} y={460} t="for example" /> : null}
      {/* the lemma card */}
      <PCode x={1180} y={PY} w={640} s={s} at="s2" lines={[
        {t: 'proof fn lemma_even_f(i: int)', m: 'p'},
        {t: '    requires', m: 'p'},
        {t: '        is_even(i),', m: 'p'},
        {t: '    ensures', m: 'p'},
        {t: '        f(i),', m: 'p'},
        {t: '{ … }', m: 'p'},
      ]} />
      {/* the dome over the forall, its i inside */}
      {S.on('23.0s') ? <Dome x0={fl.x} x1={fl.x + 34 * fl.cw} y={fl.y} o={S.lin('23.0s', 12)} /> : null}
      {glowI ? <div style={{position: 'absolute', left: iDome.x - 4, top: iDome.y + 2, width: iDome.cw + 8, height: iDome.lh - 4, borderRadius: 6, background: rgba(C.teal, 0.35 * glowI), boxShadow: `0 0 18px ${rgba(C.teal, glowI)}`}} /> : null}
      {/* the call's i reaching for the dome */}
      {S.on('24.6s') && !S.on('28.0s') ? (
        <Svg><path d={`M${call.x + 6},${call.y} C${call.x + 6},${call.y - 40} ${iDome.x + 30},${iDome.y + 110} ${iDome.x + 10},${iDome.y + 52 + 10 * (1 - bump)}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="6 6" /></Svg>
      ) : null}
      <ErrBlock x={PX} y={720} w={1000} s={22} at="28.0s" msg="cannot find value `i` in this scope" src="    lemma_even_f(i);" caret={[17, 1]} label="not found in this scope" />
      {S.on('31.7s') ? <div style={{position: 'absolute', left: call.x - 2, top: call.y + 4, width: call.cw + 4, height: call.lh - 8, borderRadius: 4, border: `2px dashed ${C.text}`, background: '#111318', opacity: S.lin('31.7s', 8)}} /> : null}
      <Cap x={1180} y={720} at="31.7s" s={28} c={C.text} w={620}>no i out here</Cap>
      <Cap x={1180} y={770} at="33.3s" s={28} c={C.teal} w={620}>it only exists inside the forall</Cap>
      {S.on('23.0s') ? <Illus x={1590} y={960} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F24 Step inside, or take it out
const AF = '    assert forall|i: int| is_even(i) implies f(i) by {';
export const F24: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 240, s = 24;
  const push = S.on('9.6s') ? S.ease('9.6s', 20) * (1 - S.ease('20.8s', 20)) : 0;
  const door = S.on('9.6s') ? S.ease('9.6s', 10) * (1 - S.ease('20.8s', 10, 10)) : 0;
  const g = S.on('s3');
  const DX = 1500, DY = 520; // dome centre (closed view)
  const fact = S.ease('23.4s', 18);
  const LY = 960;
  const arg = pcXY(PX, PY, s, 7, 24);
  const take = S.on('43.8s') ? S.ease('43.8s', 14) : 0, hand = S.ease('45.0s', 14);
  return (
    <>
      <H color={C.teal}>Step inside, or take it out</H>
      <PCode x={PX} y={PY} w={900} s={s} out="s3" lines={[
        {t: 'proof fn test_even_f()', m: 'p'},
        {t: '    ensures', m: 'p'},
        {t: '        forall|i: int| is_even(i) ==> f(i),', m: 'p', ok: '25.1s'},
        {t: '{'},
        {t: AF, m: 'p', at: 's1', tw: true},
        {t: '        lemma_even_f(i);', m: 'p', at: 's1'},
        {t: '    }', m: 'p', at: 's1'},
        {t: '}'},
      ]} />
      <ResLine x={PX} y={600} at="25.1s" out="s3" v={4} e={0} />
      {/* the dome, now with a door; the camera pushes through it */}
      {S.on('s1') && !g ? (
        <div style={{position: 'absolute', left: DX - 300, top: DY - 220, width: 600, height: 340, opacity: S.lin('s1', 10), transform: `scale(${1 + 0.3 * push})`, transformOrigin: '50% 70%'}}>
          <svg width={600} height={340} style={{position: 'absolute', overflow: 'visible'}}>
            <path d="M20,300 A280,260 0 0 1 580,300 Z" fill={rgba('#bfe8ff', 0.08 + 0.1 * push)} stroke="#bfe8ff" strokeOpacity={0.7} strokeWidth={3} />
            <line x1={0} y1={300} x2={600} y2={300} stroke={C.slate} strokeWidth={6} />
            <rect x={470} y={200} width={60} height={100} fill={rgba('#bfe8ff', 0.2)} stroke="#bfe8ff" strokeWidth={3} transform={`skewY(${-30 * door})`} style={{transformOrigin: '470px 300px'}} />
          </svg>
          {push < 0.4 ? <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: 1 - push * 2.5, ...txt(28, 700, C.text, true)}}>forall|i: int| …</div> : null}
          {/* inside */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, opacity: Math.min(1, push * 2)}}>
            {S.on('12.8s') ? <div style={{position: 'absolute', left: 90, top: 120, opacity: S.lin('12.8s', 8), padding: '4px 18px', borderRadius: 999, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.15), ...txt(28, 700, C.teal, true)}}>i <span style={{...txt(20, 600, C.dim)}}>local</span></div> : null}
            {S.on('15.2s') ? <div style={{position: 'absolute', left: 90, top: 236, opacity: S.lin('15.2s', 8), ...txt(24, 700, C.text, true)}}>is_even(i) <span style={txt(20, 600, C.dim)}>assumed</span></div> : null}
            {S.on('15.2s') ? <div style={{position: 'absolute', left: 80, top: 272, width: 360, height: 10, borderRadius: 4, background: C.slate, opacity: S.lin('15.2s', 8)}} /> : null}
            {S.on('19.0s') ? <div style={{position: 'absolute', left: 380, top: lerp(160, 236, S.ease('19.0s', 10)), opacity: S.lin('19.0s', 8), ...txt(24, 700, C.green, true)}}>f(i)</div> : null}
          </div>
        </div>
      ) : null}
      {S.on('23.4s') && !g ? <Inst x={lerp(DX - 260, 140, fact)} y={lerp(DY + 20, LY - 56, fact)} t="forall|i: int| is_even(i) ==> f(i)" s={24} /> : null}
      <Ledge x={100} y={LY} w={1000} o={S.on('23.4s') && !g ? S.lin('23.4s', 10) : 0} />
      {/* s3: the mirror case */}
      <PCode x={PX} y={PY} w={1060} s={s} at="s3" lines={[
        {t: 'proof fn test_g_proves_f(i: int)', m: 'p', ok: '46.6s'},
        {t: '    requires', m: 'p'},
        {t: '        exists|j: int| g(i, j),', m: 'p'},
        {t: '    ensures', m: 'p'},
        {t: '        f(i),', m: 'p'},
        {t: '{'},
        {t: '    lemma_g_proves_f(i, j);', m: 'p', at: '35.6s', tw: true, out: '39.8s', u: [{a: 24, b: 25, at: '36.3s'}]},
        {t: '    lemma_g_proves_f(i, choose|j: int| g(i, j));', m: 'p', at: '39.8s', row: 6, gold: [{a: 24, b: 46, at: '45.0s', c: C.teal}]},
        {t: '}', row: 7},
      ]} h={24 * 0.5 + 8 * 36 + 12} />
      <ErrBlock x={PX} y={580} w={1060} s={22} at="36.3s" out="39.8s" msg="cannot find value `j` in this scope" src="    lemma_g_proves_f(i, j);" caret={[24, 1]} label="not found in this scope" />
      {S.on('43.8s') ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, transform: 'scale(0.6)', transformOrigin: '1400px 560px'}}><Bag x={1300} y={520} o={S.lin('43.8s', 10)} /></div>
          {(() => {
            const tx = lerp(1490, arg.x + 40, hand), ty = lerp(lerp(700, 560, take), arg.y + 20, hand);
            return <><Hook x={1490} y={lerp(700, 560, take) - 30} top={470} o={1 - hand} /><Token x={tx} y={ty} t="j" s={28} r={32} c={C.teal} o={1 - 0.8 * S.lin('46.0s', 8)} /></>;
          })()}
        </>
      ) : null}
      <ResLine x={PX} y={600} at="46.6s" v={4} e={0} />
      {S.on('49.4s') ? (
        <div style={{position: 'absolute', left: 100, top: 760, display: 'flex', flexDirection: 'column', gap: 16}}>
          <div style={{opacity: S.lin('49.4s', 10), ...txt(32, 700, C.text)}}>to prove a forall: <span style={{color: C.teal}}>step inside it →</span></div>
          {S.on('52.9s') ? <div style={{opacity: S.lin('52.9s', 8), ...txt(32, 700, C.text)}}>to use an exists: <span style={{color: C.violet}}>take its witness out ←</span></div> : null}
        </div>
      ) : null}
      <Illus x={1590} y={960} at="9.6s" />
    </>
  );
};
