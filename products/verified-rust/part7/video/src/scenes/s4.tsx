// Scenes for section 4: Handing out a &mut: get_mut
import React from 'react';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {Tree, TN, MapT, Env, CCard, Err, Cap, Lamp, lerp, c01, P} from '../motifs';

// ---------------------------------------------------------------- F11 Where the final value lands
/** S4-1: the value flows from the old map into r; the envelope seals around r's tip; then a wire runs from
    the envelope back into a socket in the final map: the promise runs the other way. */
export const F11: React.FC = () => {
  const S = useS();
  const T = {r: [1300, 560], l: [1200, 670], g: [1400, 670]};
  const nodes: TN[] = [
    {id: '18', k: '18', v: 'v', x: T.r[0], y: T.r[1], glow: S.on('s1') && !S.on('s4') ? rgba(C.gold, 0.4) : undefined},
    {id: '12', k: '12', v: 'v', x: T.l[0], y: T.l[1]},
    {id: '25', k: '25', v: 'v', x: T.g[0], y: T.g[1]},
  ];
  const OX = 1500, OY = 250, FY = 560, RH = 50;
  const rowC = (top: number, i: number) => top + 46 + 6 + i * RH + RH / 2;
  const rArrow = S.ease('10.3s', 16);
  const seal = S.ease('17.4s', 14);
  const fin = S.ease('s3', 18);
  const wire = S.ease('22.8s', 22);
  const pins = S.ease('29.7s', 12);
  const s4 = S.on('s4');
  const ax0 = OX - 6, ay0 = rowC(OY, 1), ax1 = T.r[0] + 40, ay1 = T.r[1] - 34;
  const ex = 1395, ey = 410;
  return (
    <>
      <H color={C.teal}>Where the final value lands</H>
      <CodeCard x={100} y={240} w={1015} s={22} gut lines={[
        {t: 'pub fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)', m: 'e'},
        {t: '  ensures', m: 's'},
        {t: '    (match ret {', m: 's'},
        {t: '      Some(r) =>', m: 's'},
        {t: '        old(self)@.dom().contains(key)', m: 's'},
        {t: '          && *r == old(self)@[key]', m: 's'},
        {t: '          && final(self).well_formed()', m: 's'},
        {t: '          && final(self).as_map() == old(self)@.insert(key, *final(r)),', m: 's'},
        {t: '      None =>', m: 's'},
        {t: '        !old(self)@.dom().contains(key)', m: 's'},
        {t: '          && *final(self) == *old(self)', m: 's'},
        {t: '    })', m: 's'},
      ]} hl={[{at: 's1', a: 6, b: 6, until: 's2'}, {at: 's3', a: 8, b: 8, until: 's4'}, {at: 's4', a: 9, b: 11}]} />
      <Cap x={100} y={700} at="s1" d={8} s={26} c={C.dim} w={960} out="s2">{'going in: *r is the old map\'s value at key'}</Cap>
      <Cap x={100} y={700} at="s2" d={8} s={26} c={C.dim} w={960} out="s3">{'what the caller writes: sealed in final(r), known when the borrow ends'}</Cap>
      <Cap x={100} y={700} at="s3" d={8} s={26} c={C.dim} w={960} out="s4">{'so the promise runs the other way: key set to *final(r), nothing else changes'}</Cap>
      <Cap x={100} y={700} at="s4" d={8} s={26} c={C.dim} w={960}>{'key not there: None, and the tree is unchanged'}</Cap>
      <Tree nodes={nodes} edges={[{a: '18', b: '12'}, {a: '18', b: '25'}]} />
      <MapT x={OX} y={OY} w={330} s={26} rh={RH} title="old(self)@" rows={[{k: '12'}, {k: '18', glow: S.on('s1') && !S.on('s3') ? 1 : 0}, {k: '25'}]} />
      {/* r: from the old map into the node's value slot */}
      {rArrow > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: s4 ? 0.25 : 1}}>
          <path d={`M${ax0},${ay0} Q${1420},${330} ${lerp(ax0, ax1, rArrow)},${lerp(ay0, ay1, rArrow)}`} fill="none" stroke={C.gold} strokeWidth={4} />
          <text x={1452} y={330} fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.gold} opacity={rArrow}>r</text>
        </svg>
      ) : null}
      {S.on('s2') ? <Env x={ex} y={ey} w={86} open={1 - seal} q={seal} label="final(r)" o={S.lin('s2', 10)} /> : null}
      {/* the final map, with a socket at 18 */}
      {fin > 0 ? (
        <div style={{opacity: fin}}>
          <MapT x={OX} y={FY} w={330} s={26} rh={RH} title="final(self)@" rows={[{k: '12'}, {k: '18', v: wire >= 1 ? '*final(r)' : ' ', vc: C.teal}, {k: '25'}]} />
          {wire < 1 ? <div style={{position: 'absolute', left: OX + 110, top: rowC(FY, 1) - 18, width: 60, height: 36, borderRadius: 18, border: `3px dashed ${C.teal}`}} /> : null}
          {pins > 0 ? [0, 2].map(i => <div key={i} style={{position: 'absolute', left: OX + 290, top: rowC(FY, i) - 10, width: 20, height: 20, borderRadius: 10, background: C.slate, border: `3px solid ${C.text}`, opacity: pins, transform: `scale(${lerp(1.8, 1, pins)})`}} />) : null}
        </div>
      ) : null}
      {wire > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${ex + 30},${ey + 20} Q${1430},${640} ${lerp(ex + 30, OX + 110, wire)},${lerp(ey + 20, rowC(FY, 1), wire)}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 6" />
        </svg>
      ) : null}
      {wire > 0 ? <Cap x={1170} y={800} at="22.8s" out="s4" s={24} c={C.teal} w={680}>{'old(self)@.insert(key, *final(r))'}</Cap> : null}
      {pins > 0 ? <Cap x={1170} y={850} at="29.7s" out="s4" s={24} c={C.dim} w={680}>every other row pinned</Cap> : null}
      {s4 ? (
        <In at="s4" x={1170} y={800} from="fade">
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>get_mut(40) <span style={{color: C.dim}}>→</span> None</div>
        </In>
      ) : null}
      {S.on('34.6s') ? <In at="34.6s" x={1170} y={870} from="pop"><div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.green}}>*final(self) == *old(self)</div></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- F12 Cut the wire
/** S4-2: a lead from get_mut's card to a lamp beside the client's assert; strike the linking conjunct and
    the plug pulls out; get_mut's own lamp stays lit, the client's goes red. */
export const F12: React.FC = () => {
  const S = useS();
  const A = [1120, 408], E = [1350, 470], Pp = [1350, 640], L = [1060, 742];
  const unplug = S.ease('10.7s', 14);
  const cur = S.on('s1') && !S.on('s2') ? ((S.f - S.at('s1')) % 30) / 30 : -1;
  const lit = S.on('s1') && !S.on('s3') ? 1 : 0;
  const red = S.on('s3', 8);
  const handed = S.ease('22.9s', 14);
  const pathA = `M${A[0]},${A[1]} L${E[0]},${E[1]} L${Pp[0]},${Pp[1]}`;
  const segB = `M${Pp[0]},${Pp[1] + 30 * unplug} Q${Pp[0]},${L[1] + 20} ${L[0] + 22},${L[1]}`;
  // a point on the whole lead, t in 0..1
  const pt = (t: number) => {
    const segs = [[A, E], [E, Pp], [Pp, L]] as number[][][];
    const k = Math.min(2, Math.floor(t * 3)), u = t * 3 - k;
    return [lerp(segs[k][0][0], segs[k][1][0], u), lerp(segs[k][0][1], segs[k][1][1], u)];
  };
  return (
    <>
      <H color={C.teal}>Cut the wire</H>
      <CCard x={100} y={240} w={1000} s={22} hideReq sig="pub fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)"
        ens={[{t: 'Some(r) => old(self)@.dom().contains(key)', c: 's'}, {t: '  && *r == old(self)@[key]', c: 's'}, {t: '  && final(self).well_formed()', c: 'g'},
          {t: '  && final(self).as_map() == old(self)@.insert(key, *final(r)),', c: 's', strike: 's2'}, {t: 'None => …', c: 's'}]} />
      {/* get_mut's own lamp */}
      <Lamp x={1060} y={290} state={1} p={S.on('14.5s') ? 0.6 + 0.4 * Math.abs(Math.sin((S.f - S.at('14.5s')) / 6)) : 0.6} />
      {S.on('14.5s') ? <Cap x={880} y={196} at="14.5s" s={24} c={M.ok}>get_mut still verifies</Cap> : null}
      <CodeCard x={100} y={680} w={900} s={23} lines={[
        '*tree_map.get_mut(18).unwrap() = true;',
        'assert(tree_map@ == map![18u64 => true]);',
      ]} title="the client" />
      <Lamp x={L[0]} y={L[1]} r={22} state={red ? 2 : lit ? 1 : 0} />
      {/* the lead */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={pathA} fill="none" stroke={rgba(C.teal, 0.85)} strokeWidth={5} strokeLinejoin="round" />
        <path d={segB} fill="none" stroke={rgba(C.teal, 0.85)} strokeWidth={5} />
        <rect x={Pp[0] - 14} y={Pp[1] - 6 + 30 * unplug} width={28} height={22} rx={4} fill={C.slate} />
        <rect x={Pp[0] - 18} y={Pp[1] - 26} width={36} height={22} rx={4} fill={'#2a2f3a'} stroke={C.slate} strokeWidth={2} />
        {cur >= 0 ? <circle cx={pt(cur)[0]} cy={pt(cur)[1]} r={10} fill={C.gold} /> : null}
      </svg>
      <Env x={E[0]} y={E[1]} w={84} content="true" contentO={S.lin('5.4s', 10)} />
      <div style={{position: 'absolute', left: E[0] - 170, top: E[1] - 14, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal}}>final(r)</div>
      <Illus x={1150} y={560} />
      {/* what the client knows */}
      <MapT x={1500} y={250} w={320} s={26} rh={50} title="old(self)@" rows={[{k: '18', v: 'false'}]} />
      <div style={{opacity: 1 - 0.85 * handed}}>
        <MapT x={1500} y={420} w={320} s={26} rh={50} title="final(self)@" rows={[{k: '18', v: 'true'}]} />
      </div>
      {handed > 0 ? <div style={{position: 'absolute', left: 1500, top: 420, width: 320, height: 112, borderRadius: 16, border: `2.5px dashed ${rgba(P.map, 0.8)}`, opacity: handed}} /> : null}
      {handed > 0 ? <Cap x={1500} y={550} w={330} at="22.9s" s={24} c={C.dim}>{'known: what it was handed; unknown: what the tree turns into'}</Cap> : null}
      <Err x={100} y={830} w={1240} at="s3" d={8} rows={[
        'error: assertion failed',
        '370 |     assert(tree_map@ == map![18u64 => true]);',
        '    |            ' + '^'.repeat(32) + ' assertion failed',
      ]} res={[19, 1]} />
    </>
  );
};
