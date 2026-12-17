// Scenes for section 12: Outro
import React from 'react';
import {C, FONT, MONO, H, In, rgba, useS} from '../kit';
import {Padlock} from '../verus';
import {Illus} from '../fx';
import {Tree, TN, MapT, Wire, CCard, Env, Cap, lerp, c01, P} from '../motifs';
import {TypePlate} from './s6';

const RECAP: {k: string; t: string; sub: string}[] = [
  {k: 's1', t: 'Specify the view', sub: "contracts are sentences about the map; the tree's shape never appears on the interface"},
  {k: 's2', t: 'Put the rule in the type', sub: 'checked whenever a value is built or changed, assumed with use_type_invariant, invisible to clients'},
  {k: 's3', t: 'Generic: prove what the solver used to know', sub: "the order trait carries its lemmas; clone passes through V's own contract"},
  {k: 's4', t: 'References flow back only when resolved', sub: 'from "the container is done" to "each element is done": a lemma'},
];

// ---------------------------------------------------------------- F33 Four ideas, one tree
/** S12-1: the split screen gathers one piece per recap line; it stands on a floor of trusted
    standard-library specs; end card. */
export const F33: React.FC = () => {
  const S = useS();
  const endOut = S.ease('s6', 14);
  const kTiles = S.ease('27.5s', 14);
  const sock = S.ease('31.2s', 14);
  const arrows = S.ease('s4', 14);
  const envOpen = S.ease('40.0s', 16);
  const floor = S.ease('s5', 16);
  const blocks = [S.sp('42.4s'), S.sp('45.8s')];
  const glint = S.on('47.4s') ? Math.sin(Math.PI * c01((S.f - S.at('47.4s')) / 18)) : 0;
  const shrink = S.ease('52.6s', 24);
  const ord = ['50', '30', '70', '40', '35'];
  const pos: Record<string, [number, number]> = {n50: [1010, 330], n30: [900, 420], n70: [1120, 420], n40: [950, 510], n35: [890, 600]};
  const nodes: TN[] = ord.map(k => ({id: k, k: kTiles > 0.5 ? 'K' : k, v: arrows > 0.5 ? '&mut' : 'v', x: pos['n' + k][0], y: pos['n' + k][1], w: 116, h: 48, s: 22, kbg: kTiles > 0.5 ? rgba(C.gold, 0.3) : undefined, vc: arrows > 0.5 ? C.teal : undefined}));
  const edges = [{a: '50', b: '30'}, {a: '50', b: '70'}, {a: '30', b: '40'}, {a: '40', b: '35'}];
  const rows = ['30', '35', '40', '50', '70'];
  const blockH = 64 * (1 - 0.25 * shrink);
  const floorY = 860;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - endOut}}>
        <H color={C.teal}>Four ideas, one tree</H>
        {RECAP.map((r, i) => (
          <In key={r.k} at={r.k} x={100} y={225 + i * 150} w={640} from="left">
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text}}>{r.t}</div>
            <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 6, lineHeight: 1.3}}>{r.sub}</div>
          </In>
        ))}
        <In at="s5" x={100} y={835} w={640} from="left">
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, lineHeight: 1.3}}>and a few standard-library specifications, like <span style={{fontFamily: MONO, color: C.orange}}>Box::new</span>'s, trusted without proof</div>
        </In>
        {/* the picture */}
        <div style={{position: 'absolute', left: 0, top: -floor * 30 * (shrink ? 0 : 0), width: 1920, height: 1080}}>
          <div style={{position: 'absolute', left: 780, top: 230, width: 470, height: 600, borderRadius: 20, border: `2px solid ${rgba(P.tree, 0.45)}`, background: rgba(P.tree, 0.04)}} />
          <div style={{position: 'absolute', left: 1330, top: 230, width: 490, height: 600, borderRadius: 20, border: `2px solid ${rgba(P.map, 0.45)}`, background: rgba(P.map, 0.04)}} />
          <Tree nodes={nodes} edges={edges} />
          <MapT x={1360} y={250} w={260} s={24} rh={44} title="self@" rows={rows.map(k => ({k: kTiles > 0.5 ? 'K' : k, v: arrows > 0.5 ? '&mut' : 'v', kc: kTiles > 0.5 ? C.gold : undefined, vc: arrows > 0.5 ? C.teal : undefined}))} />
          {S.on('s1') ? <Wire x1={1250} y1={450} x2={1330} y2={450} p={S.ease('s1', 16)} /> : null}
          <CCard x={1345} y={600} w={465} s={22} at="11.0s" hideReq ens={[{t: 'final(self)@ ==', c: 's'}, {t: 'old(self)@.insert(key, value),', c: 's'}]} />
          {S.on('s2') ? <div style={{position: 'absolute', left: 800, top: 690, transform: 'scale(0.8)', transformOrigin: 'left top'}}><TypePlate x={0} y={0} name="TreeMap" press={S.ease('21.1s', 12)} o={S.ease('s2', 10)} /></div> : null}
          {sock > 0 ? (
            <div style={{position: 'absolute', left: 1640, top: 300, opacity: sock, transform: `translateX(${(1 - sock) * 30}px)`, padding: '4px 12px', borderRadius: 18, border: `3px solid ${C.teal}`, background: C.bg, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>V::clone</div>
          ) : null}
          {arrows > 0 ? rows.map((k, i) => (
            <Env key={k} x={1690} y={378 + i * 44} w={34} open={envOpen} o={arrows} />
          )) : null}
          {S.on('40.0s') ? <Cap x={1722} y={380} at="40.0s" s={24} c={C.teal} w={90}>done</Cap> : null}
        </div>
        {/* the floor */}
        {floor > 0 ? (
          <>
            <div style={{position: 'absolute', left: 780, top: floorY - 10, width: 1040, height: 4, borderRadius: 2, background: rgba(C.text, 0.4 * floor)}} />
            {['Box::new', 'Vec'].map((t, i) => blocks[i] > 0.01 ? (
              <div key={t} style={{position: 'absolute', left: 900 + i * 420, top: floorY, width: 340, height: blockH, opacity: Math.min(1, blocks[i]), transform: `translateY(${(1 - blocks[i]) * 30}px)`, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.orange, 0.22), border: `3px solid ${C.orange}`, display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 18, boxShadow: glint ? `0 0 ${30 * glint}px ${C.orange}` : undefined}}>
                <div style={{position: 'relative', width: 34, height: 40}}><Padlock x={0} y={0} s={34} c={glint > 0.3 ? '#ffd9a8' : C.orange} /></div>
                <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{t}</span>
              </div>
            ) : null)}
            {S.on('42.4s') ? <Illus x={1660} y={floorY + 84} at="42.4s" /> : null}
          </>
        ) : null}
      </div>
      {S.on('s6', 8) ? (
        <In at="s6" d={8} x={0} y={440} w={1920} from="fade">
          <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 76, fontWeight: 800, color: C.text}}>
            A Tree That Is a <span style={{color: C.violet, opacity: S.ease('56.8s', 10), display: 'inline-block', transform: `scale(${1.2 - 0.2 * S.ease('56.8s', 10)})`}}>Map</span>
          </div>
        </In>
      ) : null}
    </>
  );
};
