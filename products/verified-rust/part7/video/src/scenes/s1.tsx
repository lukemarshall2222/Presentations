// Scenes for section 1: What to carry in
import React from 'react';
import {C, M, FONT, MONO, H, In, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {CCard, MapT, Env, lerp} from '../motifs';

const Tile: React.FC<{x: number; y: number; n: string; t: string; at: string; live: number; children?: React.ReactNode}> = ({x, y, n, t, at, live, children}) => (
  <In at={at} x={x} y={y} w={850} h={370} from="pop">
    <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: rgba(C.panel, 0.85), border: `2px solid ${rgba(live ? C.gold : C.line, live ? 0.7 : 1)}`, boxShadow: '0 18px 44px rgba(0,0,0,0.4)'}} />
    <div style={{position: 'absolute', left: 26, top: 16, display: 'flex', alignItems: 'baseline', gap: 14}}>
      <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold}}>{n}</span>
      <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>{t}</span>
    </div>
    {children}
  </In>
);

/** S1-1: four tiles, each a small working model that runs once while it is described, then goes still. */
export const F03: React.FC = () => {
  const S = useS();
  const live = (a: string, b: string) => (S.on(a) && !S.on(b) ? 1 : 0);
  const dimBody = S.lin('12.2s', 14);
  const chip = (t: string, k: string) => {
    const on = S.on(k);
    return <span key={t} style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, padding: '6px 14px', borderRadius: 999, color: on ? C.bg : C.violet, background: on ? C.violet : rgba(C.violet, 0.12), border: `2px solid ${rgba(C.violet, 0.7)}`}}>{t}</span>;
  };
  const vecAt = S.ease('35.6s', 16);
  const oldIn = S.sp('39.5s');
  const seal = S.ease('41.7s', 16);
  const lands = S.ease('50.0s', 14);
  return (
    <>
      <H color={C.gold}>What to carry in</H>
      {/* 1. contracts */}
      <Tile x={100} y={240} n="1" t="Contracts" at="s1" live={live('s1', 's2')}>
        <div style={{position: 'absolute', left: 40, top: 80, width: 540, opacity: 1 - 0.75 * dimBody, filter: dimBody > 0 ? `grayscale(${dimBody})` : undefined}}>
          <CodeCard x={0} y={0} w={540} s={22} at="s1" d={4} lines={[
            '{', '    Node::<V>::insert_into_optional(', '        &mut self.root, key, value);', '}',
          ]} />
        </div>
        <CCard x={140} y={100} w={690} s={22} at="s1" d={16} sig="pub fn insert(&mut self, key: u64, value: V)"
          req={[{t: 'old(self).well_formed(),', c: 'g'}]}
          ens={[{t: 'final(self).well_formed(),', c: 'g'}, {t: 'final(self)@ == old(self)@.insert(key, value),', c: 's'}]} />
        <In at="12.2s" x={30} y={326} w={600}><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>a caller sees the card, never the body</span></In>
      </Tile>
      {/* 2. three modes */}
      <Tile x={970} y={240} n="2" t="Three modes" at="s2" live={live('s2', 's3')}>
        <CodeCard x={30} y={84} w={790} s={23} gut erase="23.8s" lines={[
          {t: 'spec fn as_map(self) -> Map<u64, V>', m: 's', at: '15.4s'},
          {t: 'proof fn reflexive(x: Self)', m: 'p', at: '17.4s'},
          {t: 'fn insert(&mut self, key: u64, value: V)', m: 'e', at: '19.1s'},
        ]} />
        <div style={{position: 'absolute', left: 34, top: 270, display: 'flex', gap: 30, fontFamily: FONT, fontSize: 26, fontWeight: 700}}>
          {S.on('15.4s') ? <span style={{color: M.sp}}>spec: what's true</span> : null}
          {S.on('17.4s') ? <span style={{color: M.pf}}>proof: why</span> : null}
          {S.on('19.1s') ? <span style={{color: M.ex}}>exec: the work</span> : null}
        </div>
        <In at="23.8s" x={34} y={316} w={780}><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>ghost code: checked, then erased</span></In>
      </Tile>
      {/* 3. maps and views */}
      <Tile x={100} y={630} n="3" t="Maps and views" at="s3" live={live('s3', 's4')}>
        <MapT x={34} y={80} w={330} s={24} rh={46} rows={[{k: '17', v: 'true'}, {k: '18', v: 'false'}]} title="Map<u64, bool>" />
        <div style={{position: 'absolute', left: 390, top: 84, width: 430, display: 'flex', flexWrap: 'wrap', gap: 12}}>
          {chip('.dom()', '29.4s')}{chip('m[k]', '30.0s')}{chip('.insert(k, v)', '30.9s')}{chip('.remove(k)', '31.3s')}
        </div>
        {S.on('35.6s') ? (
          <div style={{position: 'absolute', left: 34, top: 270, width: 800, height: 80, opacity: vecAt}}>
            <div style={{position: 'absolute', left: 0, top: 12, display: 'flex', gap: 4}}>
              <span style={{fontFamily: MONO, fontSize: 24, color: M.ex, fontWeight: 700, marginRight: 10, alignSelf: 'center'}}>v</span>
              {['3', '1', '4'].map(t => <div key={t} style={{width: 46, height: 46, borderRadius: 6, border: `2px solid ${M.ex}`, background: rgba(M.ex, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text}}>{t}</div>)}
            </div>
            <svg width={800} height={80} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={220} y1={35} x2={lerp(220, 420, vecAt)} y2={35} stroke={C.violet} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
              <circle cx={320} cy={35} r={22} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={2} opacity={vecAt} />
              <text x={320} y={45} textAnchor="middle" fontFamily={MONO} fontSize={28} fontWeight={700} fill={C.violet} opacity={vecAt}>@</text>
            </svg>
            <div style={{position: 'absolute', left: 440, top: 14, fontFamily: MONO, fontSize: 24, color: C.violet, fontWeight: 700, opacity: vecAt}}>v@ = seq![3, 1, 4]</div>
          </div>
        ) : null}
        <Illus x={630} y={18} at="35.6s" t="for example" />
      </Tile>
      {/* 4. old and final */}
      <Tile x={970} y={630} n="4" t={'A &mut has two moments'} at="s4" live={live('s4', '60s')}>
        <svg width={850} height={370} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={80} y1={196} x2={770} y2={196} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
          <text x={80} y={240} fontFamily={FONT} fontSize={24} fill={C.dim}>borrow starts</text>
          <text x={770} y={240} textAnchor="end" fontFamily={FONT} fontSize={24} fill={C.dim}>borrow ends</text>
        </svg>
        {S.on('39.5s') ? <div style={{position: 'absolute', left: 60, top: lerp(80, 130, oldIn), opacity: Math.min(1, oldIn * 1.5), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, background: '#111318', border: `2px solid ${C.line}`, borderRadius: 10, padding: '6px 14px'}}>old(x)</div> : null}
        {S.on('41.7s') ? <Env x={700} y={100} w={84} open={1 - seal} label="final(x)" o={Math.min(1, seal * 2)} /> : null}
        {S.on('50.0s') ? <>
          <svg width={850} height={370} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M680,150 Q560,150 ${lerp(680, 470, lands)},${lerp(150, 272, lands)}`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="4 8" />
          </svg>
          <div style={{position: 'absolute', left: 420, top: 272, width: 100, height: 44, borderRadius: 8, border: `2.5px dashed ${C.teal}`, opacity: lands}} />
          <div style={{position: 'absolute', left: 60, top: 288, fontFamily: FONT, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: C.teal, opacity: lands}}>the promise is where it goes</div>
        </> : null}
      </Tile>
    </>
  );
};
