// Scenes for section 7: Nonlinear arithmetic
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, Ring, rgba, useS} from '../kit';
import {ErrBlock, Mark} from '../verus';
import {Illus} from '../fx';
import {Code, L2, Lbl, lineTop, lerp, tx, mx, Strip, Mach, Room, Tok} from '../motifs';

const STRIP = ['arithmetic'];
const xMark = (k: 'ok' | 'bad', at: any, S: any, label?: string) => S.on(at) ? <div style={{position: 'absolute', left: 820, top: -2}}><Mark x={0} y={0} s={36} kind={k} at={at} /></div> : null;

// ---------------------------------------------------------------- F19 Linear, and not
export const F19: React.FC = () => {
  const S = useS();
  const PX = 1140, PY = 260, PW = 660, PH = 420;
  const l1 = S.ease('3.4s', 18), l2 = S.ease('7.0s', 14), bend = S.ease('8.2s', 22), off = S.ease('12.1s', 14);
  // the second line x + y = k bending into x * y = c
  const pts = Array.from({length: 41}, (_, i) => {
    const t = i / 40;
    const xl = PX + 40 + t * (PW - 80), yl = PY + 40 + t * (PH - 80);
    const u = 0.08 + t * 0.92;
    const xh = PX + 30 + u * (PW - 60), yh = PY + PH - 30 - (0.06 / u) * (PH - 60);
    return `${lerp(xl, xh, bend)},${lerp(yl, Math.max(PY + 20, yh), bend)}`;
  });
  const hopP = S.ease('23.2s', S.at('24.8s') - S.at('23.2s'));
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Linear, and not</H>
      {/* the plot */}
      <Svg>
        <rect x={PX} y={PY} width={PW} height={PH} rx={12} fill="#14161b" stroke={C.line} strokeWidth={2} />
        {l1 > 0 ? <g>
          <polygon points={`${PX + 2},${PY + PH - 2} ${PX + 2},${PY + 80} ${PX + 2 + (PW - 4) * l1},${PY + 80 + (PH - 160) * l1} ${PX + 2 + (PW - 4) * l1},${PY + PH - 2}`} fill={rgba(C.blue, 0.12)} />
          <line x1={PX + 2} y1={PY + 80} x2={PX + 2 + (PW - 4) * l1} y2={PY + 80 + (PH - 160) * l1} stroke={C.blue} strokeWidth={4} />
        </g> : null}
        {l2 > 0 ? <polyline points={pts.slice(0, Math.max(2, Math.ceil(l2 * 41))).join(' ')} fill="none" stroke={off > 0.5 ? C.dim : C.teal} strokeWidth={4} strokeDasharray={off > 0.5 ? '4 10' : undefined} opacity={1 - 0.4 * off} /> : null}
      </Svg>
      <Lbl x={PX + 20} y={PY + PH + 14} at="3.4s" s={24} c={C.blue} mono w={700}>4 * x + 3 * y - z &lt;= 20</Lbl>
      <Lbl x={PX + 20} y={PY + PH + 50} at="7.0s" out="8.2s" s={24} c={C.teal} mono w={700}>x + y &lt; 256</Lbl>
      <Lbl x={PX + 20} y={PY + PH + 50} at="8.6s" s={24} c={off > 0.5 ? C.dim : C.teal} mono w={700}>x * y = c</Lbl>
      <Lbl x={PX + 260} y={PY + PH + 50} at="12.1s" s={26} c={C.amber} w={700}>off by default</Lbl>
      <Lbl x={PX + PW - 230} y={PY - 40} at="3.4s" s={24} c={C.dim} w={600}>straight: linear</Lbl>
      <Illus x={PX} y={PY - 44} t="schematic" at="3.4s" />
      {/* the asserts */}
      <Code x={100} y={300} w={980} s={24} gut={false} at="s1" lines={[
        {t: 'use vstd::arithmetic::mul::*;', c: C.dim, at: 's3'},
        {t: 'assert(x * (y * z) == (x * y) * z);', node: xMark('bad', '16.0s', S, 'associativity')},
        {t: 'lemma_mul_is_distributive_add(x, a, b);', at: '31.0s', bg: C.teal, bgAt: '31.0s'},
        {t: 'assert(x * (a + b) == x * a + x * b);', node: S.on('35.0s') ? xMark('ok', '35.0s', S, 'distributivity') : xMark('bad', '17.7s', S, 'distributivity')},
        {t: 'assert(0 <= x <= y && 0 <= z <= w ==> x * z <= y * w);', node: xMark('bad', '20.2s', S)},
        {t: 'assert(x * y == y * x);', at: '23.2s', node: xMark('ok', '26.5s', S, 'commutativity')},
      ]} />
      {/* the factors hop */}
      {S.on('23.2s') ? (
        <div style={{position: 'absolute', left: 300, top: 700, width: 400, height: 140, opacity: S.lin('23.2s', 8)}}>
          {[['x', 0, 2], ['y', 2, 0]].map(([t, a, b]: any) => {
            const x = lerp(a, b, hopP) * 52, y = -Math.sin(hopP * Math.PI) * (t === 'x' ? 70 : -40);
            return <div key={t} style={{position: 'absolute', left: x, top: 50 + y, ...mx(52, C.text, 700)}}>{t}</div>;
          })}
          <div style={{position: 'absolute', left: 52, top: 50, ...mx(52, C.dim, 700)}}>*</div>
        </div>
      ) : null}
      <Lbl x={560} y={760} at="26.5s" s={30} c={C.green} w={700}>this one it does know</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F20 The specialist, and its rule
export const F20: React.FC = () => {
  const S = useS();
  const RX = 1380, RY = 560, RW = 420, RH = 330;
  const draw = S.ease('10.9s', 24), light = S.lin('15.0s', 10);
  const gauge = S.ease('19.4s', 14);
  const doorOpen = S.ease('20.8s', 10) * (1 - S.ease('s3', 10));
  const into = S.ease('s3', 14);
  const res = S.on('24.8s');
  const out = S.ease('27.8s', 14);
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>The specialist, and its rule</H>
      <Code x={100} y={260} w={800} s={24} lines={[
        {t: 'proof fn bound_check(x: u32, y: u32)', m: 'p'},
        {t: '    requires', m: 's'}, {t: '        x <= 8,', m: 's', bg: C.gold, bgAt: '19.4s', bgOut: 's3'}, {t: '        y <= 8,', m: 's'},
        {t: '{', m: 'p'},
        {t: '    assert(x * y <= 100);', m: 'p', out: 's1', bg: M.bad, bgAt: '6.1s'},
        {t: '    assert(x * y <= 100) by (nonlinear_arith)', m: 'p', at: 's1', bg: C.amber, bgAt: 's1', bgOut: '26.7s'},
        {t: '        requires', m: 'p', at: 's1', bg: C.amber, bgAt: 's1', bgOut: '26.7s'},
        {t: '            x <= 10,', m: 'p', at: 's1', bg: C.amber, bgAt: 's1', bgOut: '26.7s'},
        {t: '            y <= 10;', m: 'p', at: 's1', bg: C.amber, bgAt: 's1', bgOut: '26.7s'},
        {t: '    assert(x * y <= 1000);', m: 'p', at: 's1', bg: C.green, bgAt: '28.5s'},
        {t: '}', m: 'p'},
      ]} />
      {S.on('6.1s') && !S.on('s1') ? <Mark x={920} y={lineTop(260, 24, 5) - 4} s={44} kind="bad" at="6.1s" label="assertion failed" /> : null}
      {S.on('28.5s') ? <Mark x={920} y={lineTop(260, 24, 9) - 4} s={44} kind="ok" at="28.5s" /> : null}
      <Mach x={1000} y={280} ledge={[{t: 'x * y <= 100', at: '28.0s', c: C.teal}]} ledgeW={300} />
      <Lbl x={1000} y={240} at={0} s={24} c={C.dim} w={600}>the normal solver</Lbl>
      {S.on('10.9s') ? (
        <Room x={RX} y={RY} w={RW} h={RH} at="10.9s" draw={draw} light={light} door={doorOpen} doorRing={S.lin('32.1s', 8)} label="nonlinear">
          {res ? <div style={{position: 'absolute', left: 40 + 260 * out, top: lerp(190, -40, out), opacity: 1 - out, transform: `scale(${1 - out * 0.3})`}}><Tok c={C.teal} s={24}>x * y &lt;= 100</Tok></div> : null}
        </Room>
      ) : null}
      {S.on('10.9s') ? <Lbl x={RX + 120} y={RY + RH + 8} at="10.9s" s={24} c={C.dim} w={600}>side room: illustration</Lbl> : null}
      {/* the room's requires, waiting at the door, then inside */}
      {S.on('s2') ? ['x <= 10', 'y <= 10'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: lerp(1150, RX + 30, into), top: lerp(RY + 130 + i * 56, RY + 60 + i * 56, into), opacity: S.lin('s2', 8)}}><Tok c={C.amber} s={24}>{t}</Tok></div>
      )) : null}
      {/* the door gauge */}
      {S.on('19.4s') && !S.on('s3', 20) ? (
        <Svg>
          <g opacity={S.lin('19.4s', 8) * (1 - S.lin('s3', 12))}>
            <line x1={1020} y1={900} x2={1340} y2={900} stroke={C.dim} strokeWidth={3} />
            <path d={`M1030,880 V900 H1330 V880`} fill="none" stroke={C.amber} strokeWidth={4} />
            <rect x={1030} y={906} width={240 * gauge} height={18} rx={6} fill={S.on('20.8s') ? C.green : C.gold} />
          </g>
        </Svg>
      ) : null}
      <Lbl x={1030} y={840} at="19.4s" out="s3" s={24} c={C.amber} mono w={700}>x &lt;= 10</Lbl>
      <Lbl x={1200} y={930} at="19.4s" out="s3" s={24} c={C.gold} mono w={700}>x &lt;= 8</Lbl>
      <Lbl x={RX - 220} y={RY + 196} at="26.0s" out="27.8s" s={24} c={C.dim} w={600}>from those alone →</Lbl>
      <Lbl x={100} y={760} at="32.1s" s={32} c={C.text} w={700}>The specialist sees only what you carry in.</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F21 Your turn: no requires on the room
export const F21: React.FC = () => {
  const S = useS();
  const RX = 1260, RY = 380, RW = 480, RH = 340;
  const far = S.ease('22.8s', 60);
  const zoom = Math.pow(200, far);
  const m100 = 160 + 600 / zoom;
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Your turn: no requires on the room</H>
      <Code x={100} y={260} w={860} s={26} lines={[
        {t: 'proof fn bound_check(x: u32, y: u32)', m: 'p'},
        {t: '    requires', m: 's'}, {t: '        x <= 8,', m: 's'}, {t: '        y <= 8,', m: 's'},
        {t: '{', m: 'p'},
        {t: '    assert(x * y <= 100) by (nonlinear_arith);', m: 'p', bg: S.on('s2') ? M.bad : C.amber, bgAt: 0},
        {t: '    assert(x * y <= 1000);', m: 'p'},
        {t: '}', m: 'p'},
      ]} />
      <Room x={RX} y={RY} w={RW} h={RH} light={1} label="nonlinear">
        {S.on('17.2s') ? (
          <div style={{position: 'absolute', left: 40, top: 70, display: 'flex', flexDirection: 'column', gap: 12, opacity: S.lin('17.2s', 10)}}>
            <Tok c={C.dim} s={26}>x: u32</Tok><Tok c={C.dim} s={26}>y: u32</Tok>
          </div>
        ) : null}
      </Room>
      <Lbl x={RX + 140} y={RY + RH + 8} at={0} s={24} c={C.dim} w={600}>side room: illustration</Lbl>
      {/* the empty tray beside the door */}
      {S.on('5.4s') && !S.on('15.1s') ? (
        <div style={{position: 'absolute', left: 1020, top: RY + 150, width: 200, height: 110, borderRadius: 10, border: `2.5px dashed ${C.dim}`, opacity: S.lin('5.4s', 8), display: 'flex', alignItems: 'center', justifyContent: 'center', ...tx(24, 600, C.dim)}}>no requires</div>
      ) : null}
      {S.on('15.1s') ? ['x <= 8', 'y <= 8'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: RX - 120, top: RY + 140 + i * 56, opacity: S.lin('15.1s', 8), transform: `translateX(${(1 - S.ease('15.1s', 10)) * -60}px)`}}><Tok c={C.violet} s={24}>{t}</Tok></div>
      )) : null}
      <Lbl x={RX - 200} y={RY + 270} at="15.1s" s={24} c={C.violet} w={700}>stayed outside</Lbl>
      <In at="s1" out="s2" x={100} y={680} w={1100}>
        <div style={{...tx(36, 700, C.text)}}>The function requires <span style={{fontFamily: MONO, color: C.violet}}>x &lt;= 8</span> and <span style={{fontFamily: MONO, color: C.violet}}>y &lt;= 8</span>.<br />Does the first assert verify?</div>
      </In>
      <Ring x={1760} y={160} />
      <ErrBlock x={100} y={620} w={900} s={22} at="s2" msg="assertion failed" src="    assert(x * y <= 100) by (nonlinear_arith);" caret={[11, 12]} label="assertion failed" results={[2, 1]} />
      {S.on('s2') ? <Mark x={1000} y={lineTop(260, 26, 5) - 2} s={44} kind="bad" at="s2" /> : null}
      {/* the ruler for x * y, the camera pulling back */}
      {S.on('22.8s') ? (
        <Svg>
          <g opacity={S.lin('22.8s', 8)}>
            <line x1={160} y1={880} x2={lerp(900, 1800, far)} y2={880} stroke={C.gold} strokeWidth={5} />
            {Array.from({length: 30}, (_, i) => { const x = 160 + (i * 100 / zoom) * 6; return x < lerp(900, 1800, far) ? <line key={i} x1={x} y1={868} x2={x} y2={892} stroke={C.gold} strokeWidth={2} /> : null; })}
            <line x1={m100} y1={850} x2={m100} y2={900} stroke={M.bad} strokeWidth={4} />
            <polygon points={`${lerp(900, 1800, far)},866 ${lerp(900, 1800, far) + 18},880 ${lerp(900, 1800, far)},894`} fill={C.gold} />
          </g>
        </Svg>
      ) : null}
      <Lbl x={130} y={900} at="22.8s" s={24} c={C.dim} mono w={700}>0</Lbl>
      {S.on('22.8s') ? <div style={{position: 'absolute', left: m100 - 20, top: 810, ...mx(24, M.bad, 700)}}>100</div> : null}
      <Lbl x={1260} y={900} at="24.2s" s={24} c={C.gold} w={700}>u32 × u32: up to about 1.8 × 10¹⁹ …</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F22 A lemma in nonlinear mode
const BC2: L2[] = [
  {t: 'proof fn bound_check2(x: u32, y: u32) by (nonlinear_arith)', m: 'p', bg: C.amber, bgAt: '4.6s', bgOut: 's1'},
  {t: '    requires', m: 's'}, {t: '        x <= 8,', m: 's'}, {t: '        y <= 8,', m: 's'},
  {t: '    ensures', m: 's'}, {t: '        x * y <= 64', m: 's'},
  {t: '{ }', m: 'p'},
];
export const F22: React.FC = () => {
  const S = useS();
  const RX = 1130, RY = 240, RW = 690, RH = 300;
  const NX = 1180, NY = 740, U = 11;
  const b1 = S.ease('14.2s', 12), b2 = S.ease('16.1s', 12);
  const fadeN = 1 - S.lin('s3', 10);
  const into = S.ease('0.4s', 20);
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>A lemma in nonlinear mode</H>
      <Code x={100} y={240} w={980} s={22} lines={[
        ...BC2, {t: ''},
        {t: 'proof fn caller(a: u32, b: u32)', m: 'p', at: 's1'},
        {t: '    requires a < 5, b < 5,', m: 's', at: 's1'},
        {t: '{', m: 'p', at: 's1'},
        {t: '    bound_check2(a, b);', m: 'p', at: 's1'},
        {t: '    assert(a * b <= 64);', m: 'p', at: 's1', bg: C.green, bgAt: '14.8s'},
        {t: '}', m: 'p', at: 's1'},
        {t: '', at: 's2'},
        {t: 'proof fn caller_bad(a: u32, b: u32)', m: 'p', at: 's2'},
        {t: '    requires a < 50,', m: 's', at: 's2'},
        {t: '{', m: 'p', at: 's2'},
        {t: '    bound_check2(a, a);', m: 'p', at: 's2', bg: M.bad, bgAt: '17.4s'},
        {t: '}', m: 'p', at: 's2'},
      ]} />
      <Room x={RX} y={RY} w={RW} h={RH} light={1} hum={S.lin('8.5s', 6) * (1 - S.lin('8.5s', 10, 12))} label="nonlinear">
        {S.on('0.4s') ? (
          <div style={{position: 'absolute', left: 30, top: lerp(-30, 40, into), opacity: into, transform: `scale(${0.9})`, transformOrigin: 'top left'}}>
            <div style={{padding: '10px 16px', borderRadius: 10, background: '#111318', border: `2px solid ${C.teal}`}}>
              {['bound_check2(x, y)', 'requires x <= 8, y <= 8', 'ensures x * y <= 64', '{ }'].map((t, i) => <div key={i} style={{...mx(24, i === 2 && S.on('8.5s') ? C.green : C.text, i === 0 ? 700 : 500)}}>{t}</div>)}
            </div>
          </div>
        ) : null}
        {S.on('8.5s') ? <Mark x={420} y={130} s={46} kind="ok" at="8.5s" /> : null}
      </Room>
      <Lbl x={RX} y={RY + RH + 8} at={0} s={24} c={C.dim} w={600}>side room: illustration</Lbl>
      {/* callers' requires as intervals against the lemma's x <= 8 */}
      <div style={{opacity: fadeN}}>
        {S.on('s1') ? (
          <Svg>
            <g opacity={S.lin('s1', 10)}>
              <line x1={NX} y1={NY} x2={NX + 600} y2={NY} stroke={C.dim} strokeWidth={3} />
              {[0, 8, 50].map(v => <line key={v} x1={NX + v * U} y1={NY - 8} x2={NX + v * U} y2={NY + 8} stroke={C.dim} strokeWidth={3} />)}
              <path d={`M${NX},${NY - 60} V${NY - 70} H${NX + 8 * U} V${NY - 60}`} fill="none" stroke={C.teal} strokeWidth={5} />
              <rect x={NX} y={lerp(NY + 20, NY - 56, b1)} width={5 * U} height={16} rx={6} fill={C.green} />
              {S.on('s2') ? <rect x={NX} y={lerp(NY + 20, NY - 36, b2)} width={50 * U} height={16} rx={6} fill={b2 > 0.9 ? M.bad : C.amber} /> : null}
              {S.on('s2') && b2 > 0.9 ? <rect x={NX} y={NY - 36} width={8 * U} height={16} rx={6} fill={C.amber} /> : null}
            </g>
          </Svg>
        ) : null}
        <Lbl x={NX} y={NY + 14} at="s1" s={24} c={C.dim} mono w={600}>0</Lbl>
        <Lbl x={NX + 8 * U - 8} y={NY + 14} at="s1" s={24} c={C.dim} mono w={600}>8</Lbl>
        <Lbl x={NX + 50 * U - 16} y={NY + 14} at="s2" s={24} c={C.dim} mono w={600}>50</Lbl>
        <Lbl x={NX + 110} y={NY - 104} at="s1" s={24} c={C.teal} mono w={700}>x &lt;= 8</Lbl>
        {S.on('14.8s') ? <Mark x={NX + 260} y={NY - 120} s={40} kind="ok" at="14.8s" label="a, b < 5 fits" /> : null}
        <ErrBlock x={NX} y={NY + 50} w={640} s={22} at="17.4s" msg="precondition not satisfied" extra={[
          {t: '   |         x <= 8,'}, {t: '   |         ------ failed precondition', c: M.bad},
          {t: '   |     bound_check2(a, a);'},
        ]} />
      </div>
      {S.on('s3') ? (
        <In at="s3" x={RX} y={680} w={690}>
          <div style={{borderRadius: 16, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.08), padding: '16px 24px'}}>
            <div style={{...mx(28, C.violet, 700)}}>integer_ring</div>
            <div style={{...tx(26, 600, C.text), marginTop: 6}}>equalities over int, including divisibility, with a separate algebra tool</div>
            <div style={{display: 'flex', gap: 30, alignItems: 'center', marginTop: 12}}>
              {[['=', '22.5s', false], ['<', '27.4s', true], ['/', '28.6s', true]].map(([g, k, st]: any) => S.on(k) ? (
                <span key={g} style={{position: 'relative', ...mx(40, st ? M.bad : C.green, 700)}}>{g}{st ? <span style={{position: 'absolute', left: -6, top: 26, width: 40, height: 4, background: M.bad, transform: 'rotate(-30deg)'}} /> : null}</span>
              ) : null)}
              {S.on('30.5s') ? <svg width={90} height={40}><rect x={0} y={10} width={34} height={22} rx={4} fill={C.dim} /><line x1={34} y1={16} x2={46} y2={16} stroke={C.dim} strokeWidth={4} /><line x1={34} y1={26} x2={46} y2={26} stroke={C.dim} strokeWidth={4} /><path d="M60,20 H90" stroke={C.dim} strokeWidth={4} strokeDasharray="4 4" /></svg> : null}
              {S.on('30.5s') ? <span style={{...tx(24, 600, C.dim)}}>extra install</span> : null}
            </div>
          </div>
        </In>
      ) : null}
    </>
  );
};
