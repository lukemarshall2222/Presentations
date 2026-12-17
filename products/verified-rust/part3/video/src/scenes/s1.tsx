// Scenes for section 1: What to carry in
import React from 'react';
import {C, M, MONO, H, Svg, Arrow, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {PCode, Cells, Ledge, Inst, Cap, lerp, txt, useFade} from '../motifs';

const TILES = [[100, 240], [970, 240], [100, 625], [970, 625]];
const TW = 850, TH = 365;

const Tile: React.FC<{i: number; title: string; o: number; children?: React.ReactNode}> = ({i, title, o, children}) => {
  const [x, y] = TILES[i];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: TW, height: TH, opacity: o}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: 28, top: 18, ...txt(32, 800, C.text)}}>{title}</div>
      {children}
    </div>
  );
};

export const F03: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const act = S.on('s4') ? 3 : S.on('s3') ? 2 : S.on('s2') ? 1 : S.on('s1') ? 0 : -1;
  const op = (i: number) => {
    let o = act === i ? 1 : 0.4;
    if (i === 2 && S.on('55.0s')) o = lerp(0.4, 1, S.ease('55.0s', 10));
    return o * S.lin(0, 14, i * 4);
  };
  // tile 2: three modes
  const bright = (k: string) => 0.45 + 0.55 * S.lin(k, 8);
  const erased = S.ease('25.8s', 20);
  const drop = S.ease('31.3s', 16);
  return (
    <>
      <H color={C.teal}>What to carry in</H>
      <Illus x={1590} y={150} />
      {/* ---- contracts */}
      <Tile i={0} title="Contracts" o={op(0)}>
        <div style={{position: 'absolute', left: 40, top: 90, width: 330, height: 240, borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08)}}>
          <div style={{position: 'absolute', left: 20, top: 14, ...txt(26, 700, C.blue, true)}}>fn</div>
          <div style={{position: 'absolute', left: 20, top: 120, width: 290, height: 96, borderRadius: 10, border: `2px dashed ${rgba(C.blue, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 600, C.dim)}}>body</div>
        </div>
        {S.on('5.0s') ? (
          <div style={{position: 'absolute', left: lerp(520, 400, S.ease('5.0s', 16)), top: 80, width: 420, height: 262, opacity: S.lin('5.0s', 10), borderRadius: 14, overflow: 'hidden', border: `3px solid ${M.pf}`, background: '#f3efe6'}}>
            <div style={{height: 128, padding: '12px 18px', boxSizing: 'border-box', background: rgba(C.teal, 0.35 * S.lin('6.2s', 10))}}>
              <div style={{...txt(28, 800, '#1f6b62', true), opacity: S.lin('6.2s', 10)}}>requires</div>
              <div style={{...txt(26, 600, '#2a2d35'), opacity: S.lin('6.2s', 10)}}>what callers must promise</div>
            </div>
            <div style={{height: 3, background: '#c9c2b2'}} />
            <div style={{height: 128, padding: '12px 18px', boxSizing: 'border-box', background: rgba(C.teal, 0.35 * S.lin('9.3s', 10))}}>
              <div style={{...txt(28, 800, '#1f6b62', true), opacity: S.lin('9.3s', 10)}}>ensures</div>
              <div style={{...txt(26, 600, '#2a2d35'), opacity: S.lin('9.3s', 10)}}>what the function promises back</div>
            </div>
          </div>
        ) : null}
        {S.on('5.0s') ? <div style={{position: 'absolute', left: 362, top: 190, width: 46, height: 22, borderRadius: 6, background: M.pf, opacity: S.lin('5.0s', 10, 10)}} /> : null}
        <Svg style={{left: 0, top: 0}}>
          <Arrow x1={420} y1={150} x2={260} y2={250} at="13.3s" color={C.teal} w={5} bend={40} />
        </Svg>
      </Tile>
      {/* ---- three modes */}
      <Tile i={1} title="Three modes" o={op(1)}>
        <PCode x={20} y={70} w={810} s={22} at="s2" bg="transparent" border="transparent" style={{boxShadow: 'none'}} lines={[
          {t: 'spec fn is_even(i: int) -> bool', m: 's', o: bright('17.1s') * (1 - erased)},
          {t: 'proof fn lemma_even_f(i: int)', m: 'p', o: bright('19.2s') * (1 - erased)},
          {t: 'fn binary_search(v: &Vec<u64>, k: u64) -> (r: usize)', m: 'e', o: bright('21.1s')},
        ]} />
        {S.on('25.8s') ? <div style={{position: 'absolute', left: 300, top: 176, opacity: S.lin('25.8s', 10) * (1 - S.lin('28.3s', 10)), ...txt(26, 600, C.dim)}}>ghost: checked, then erased</div> : null}
        {S.on('28.3s') ? (
          <div style={{position: 'absolute', left: 40, top: 205, opacity: S.lin('28.3s', 12), width: 470, padding: '10px 16px', boxSizing: 'border-box', borderRadius: 12, background: rgba(C.teal, 0.1), border: `2.5px solid ${C.teal}`}}>
            <div style={txt(22, 700, C.teal, true)}>proof fn lemma_even_f(i: int)</div>
            <div style={txt(22, 500, C.text, true)}>    requires is_even(i),</div>
            <div style={{...txt(22, 500, C.text, true), opacity: 1 - drop}}>    ensures f(i),</div>
          </div>
        ) : null}
        {S.on('28.3s') ? <Ledge x={560} y={320} w={250} o={S.lin('28.3s', 12)} /> : null}
        {S.on('31.3s') ? <Inst x={lerp(170, 630, drop)} y={lerp(282, 262, drop) - Math.sin(drop * Math.PI) * 40} t="f(i)" s={26} /> : null}
        <Cap x={575} y={210} at="31.3s" s={24} c={C.dim}>a fact</Cap>
      </Tile>
      {/* ---- sequences */}
      <Tile i={2} title="Sequences" o={op(2)}>
        <Cells x={102} y={100} n={5} cw={64} h={64} gap={8} cell={i => ({
          bg: S.on('36.1s') && i === 2 ? rgba(C.violet, 0.3) : undefined, bd: S.on('36.1s') && i === 2 ? C.violet : undefined,
        })} />
        {S.on('55.0s') ? (
          <>
            <Cells x={30} y={100} n={1} first={-1} cw={64} h={64} gap={8} o={S.lin('55.0s', 10)} cell={() => ({bg: '#2a2d33', bd: C.slate, dash: true, tc: C.dim})} />
            <Cells x={102 + 5 * 72} y={100} n={1} first={5} cw={64} h={64} gap={8} o={S.lin('55.0s', 10)} cell={() => ({bg: '#2a2d33', bd: C.slate, dash: true, tc: C.dim})} />
            <div style={{position: 'absolute', left: 30, top: 300, opacity: S.lin('55.0s', 10, 6), ...txt(24, 600, C.slate)}}>s[-1], s[5]: (says nothing)</div>
          </>
        ) : null}
        <Cap x={100 + 2 * 72 - 8} y={62} at="36.1s" s={24} c={C.violet} mono wt={700}>s[i]</Cap>
        {S.on('38.7s') ? (
          <Svg style={{left: 0, top: 0}}>
            <path d={`M102,208 v12 h${5 * 72 - 8} v-12`} fill="none" stroke={C.dim} strokeWidth={3} opacity={S.lin('38.7s', 10)} />
          </Svg>
        ) : null}
        <Cap x={210} y={228} at="38.7s" s={24} c={C.dim} mono>s.len()</Cap>
        {/* a Vec casting its sequence shadow */}
        {S.on('42.4s') ? (
          <>
            <div style={{position: 'absolute', left: 560, top: 272, width: 270, height: 64, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), opacity: S.lin('42.4s', 10)}}>
              {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 8 + k * 64, top: 8, width: 56, height: 42, borderRadius: 6, background: rgba(C.blue, 0.3)}} />)}
            </div>
            <div style={{position: 'absolute', left: 560, top: 340, opacity: S.lin('42.4s', 10), ...txt(22, 700, C.blue, true)}}>Vec&lt;u64&gt;</div>
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}>
              <defs><linearGradient id="vshadow" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={C.violet} stopOpacity={0.5} /><stop offset="1" stopColor={C.violet} stopOpacity={0.05} /></linearGradient></defs>
              <polygon points={`560,272 830,272 830,${lerp(272, 164, S.ease('42.4s', 18))} 560,${lerp(272, 164, S.ease('42.4s', 18))}`} fill="url(#vshadow)" />
            </svg>
            {[0, 1, 2, 3].map(k => (
              <div key={k} style={{position: 'absolute', left: 568 + k * 64, top: 100, width: 56, height: 64, borderRadius: 8, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.15), opacity: S.lin('42.4s', 10, 14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.violet, true)}}>v[{k}]</div>
            ))}
            <div style={{position: 'absolute', left: 560, top: 62, opacity: S.lin('42.4s', 10, 18), ...txt(24, 700, C.violet)}}>v[i] in a spec</div>
          </>
        ) : null}
      </Tile>
      {/* ---- implies */}
      <Tile i={3} title="Implies" o={op(3)}>
        {(() => {
          const rows = [['true', 'true', 'true'], ['true', 'false', 'false'], ['false', 'true', 'true'], ['false', 'false', 'true']];
          const cx = [40, 190, 340];
          return (
            <div style={{position: 'absolute', left: 30, top: 74}}>
              {['a', 'b', 'a ==> b'].map((h, k) => <div key={k} style={{position: 'absolute', left: cx[k], top: 0, whiteSpace: 'pre', ...txt(26, 700, k === 2 ? C.teal : C.dim, true)}}>{h}</div>)}
              {rows.map((r, j) => {
                const lit = (j === 0 && S.on('48.0s')) ? S.lin('48.0s', 8) : 0;
                const green = (j >= 2 && S.on('50.5s')) ? S.lin('50.5s', 10) : 0;
                return (
                  <div key={j} style={{position: 'absolute', left: 20, top: 44 + j * 58, width: 520, height: 50, borderRadius: 10, background: green ? rgba(C.green, 0.25 * green) : lit ? rgba(C.teal, 0.25 * lit) : rgba('#ffffff', 0.04), border: `2px solid ${green ? rgba(C.green, green) : lit ? rgba(C.teal, lit) : 'transparent'}`}}>
                    {r.map((v, k) => <div key={k} style={{position: 'absolute', left: cx[k] - 20, top: 9, ...txt(26, 500, v === 'true' ? C.text : C.dim, true)}}>{v}</div>)}
                  </div>
                );
              })}
            </div>
          );
        })()}
        <Cap x={600} y={240} w={230} at="50.5s" s={26} c={C.green}>true whenever a is false</Cap>
        <Cap x={600} y={110} w={230} at="48.0s" s={26} c={C.teal}>if a, then b</Cap>
      </Tile>
    </>
  );
};
