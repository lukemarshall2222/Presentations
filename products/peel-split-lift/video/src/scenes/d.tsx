import React from 'react';
import {rings} from '@remotion/effects/rings';
import {wave} from '@remotion/effects/wave';
import {C, FONT, MONO, rgba, useS, H, In, Svg, Arrow} from '../kit';
import {GoalView} from '../GoalView';
import {P, monoStack} from '../palette';
import {Shores, SHORE_XY, Fx, Illus, Lab, ferryPoint, lerp, clamp01} from '../motifs';
import {RackCorner, LeanAt, Pill} from './common';
import {NAT_X, NAT_AND, ZA, ZB, ZSUM, CONJS} from '../values';

// ---------------------------------------------------------------- S0503 When the road is closed
export const S0503: React.FC = () => {
  const S = useS();
  const MX = 200, MY = 250, MS = 1.0;
  const at = (s: keyof typeof SHORE_XY, dx = 0, dy = 0) => [MX + (SHORE_XY[s][0] + dx) * MS, MY + (SHORE_XY[s][1] + dy) * MS];
  const r1 = S.on('route1');
  const proved = r1 ? S.on('route1', 40) : false;
  const back = r1 ? S.ease('route1', 50, 60) : 0;
  const [bx, by] = ferryPoint('natify', back);
  const [sx0, sy0] = at('BitVec', -150, 130), [sx1, sy1] = at('Nat', -200, 130);
  const [cx, cy] = r1 ? [lerp(sx0, sx1, back), lerp(sy0, sy1, back) + 40 * Math.sin(Math.PI * back)] : [0, 0];
  void bx; void by;
  const tidy = r1 ? S.on('route1', 115) : false;
  const r2 = S.on('route2');
  const [nx, ny] = at('Nat', -170, 330);
  const [vx, vy] = at('BitVec', -230, 330);
  return (
    <>
      <H color={C.violet}>When the road is closed</H>
      <Shores x={MX} y={MY} scale={MS} ferriesAt={{bvify: -60, natify: -60}} closed={{bvify: 'closed'}} only={['Nat', 'BitVec']} />
      {r1 ? (
        <div style={{position: 'absolute', left: cx, top: cy, opacity: S.lin('route1', 10)}}>
          <div style={{padding: '8px 16px', borderRadius: 12, background: P.panel, border: `2px solid ${rgba(tidy ? C.blue : C.violet, 0.8)}`, fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>
            have h_bv : … {proved ? <span style={{color: P.tactic}}>:= by bv_tac 32 ✓</span> : null}
          </div>
          {tidy ? <div style={{marginTop: 6, fontFamily: monoStack(MONO), fontSize: 22, fontWeight: 700, color: P.tactic, opacity: S.lin('route1', 10, 115)}}>natify at h_bv · simp_scalar at h_bv → meets the goal</div> : null}
        </div>
      ) : null}
      {r1 ? <Lab x={MX + 20} y={MY - 40} s={26} c={C.violet} o={S.lin('route1', 10)}>route 1: a goal won't lift</Lab> : null}
      {r2 ? (
        <>
          <div style={{position: 'absolute', left: nx, top: ny, opacity: S.lin('route2', 10)}}><Pill c={C.blue}>h : x.val …</Pill></div>
          <div style={{position: 'absolute', left: vx, top: vy, opacity: S.lin('route2', 10, 16)}}><Pill c={C.violet}>have h_bv : … := by natify; simp [h]</Pill></div>
          <Svg><Arrow x1={vx - 10} y1={vy + 24} x2={nx + 240} y2={ny + 24} at="route2" d={30} color={C.teal} w={4} bend={-50} dash dur={24} /></Svg>
          <Lab x={(vx + nx + 240) / 2 - 40} y={vy - 50} s={24} c={C.teal} mono o={S.lin('route2', 10, 40)}>natify</Lab>
          <Lab x={MX + 20} y={MY + 480} s={26} c={C.teal} o={S.lin('route2', 10)}>route 2: a hypothesis won't lift</Lab>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0504 natify and zmodify (rings)
export const S0504: React.FC = () => {
  const S = useS();
  const DX = 300, DY = 520, DR = 190; // the dial
  const spin = S.on('rings') ? S.ease('rings', 50, 10) : 0;
  const ang = (v: number) => -Math.PI / 2 + (v / 256) * Math.PI * 2;
  const cur = ZA + ZB * spin; // 200 → 300, wrapping at 256
  const curMod = cur % 256;
  const ringOff = S.on('rings') ? (S.f - S.at('rings')) * 1.2 : 0;
  return (
    <>
      <H color={C.violet}>natify and zmodify</H>
      <LeanAt x={100} y={290} t="(x &&& 255).toNat = x % 256" s={38} o={S.lin('natify', 10)} />
      {S.on('natify', 30) ? <Lab x={880} y={296} s={32} c={C.blue} mono o={S.lin('natify', 10, 30)}>x = {NAT_X}:  {NAT_AND} = {NAT_AND}</Lab> : null}
      {S.on('zmod') ? (
        <>
          <div style={{position: 'absolute', left: 100, top: 390, padding: '8px 18px', borderRadius: 14, border: `2px solid ${rgba(C.gold, S.lin('zmod', 16, 20))}`, background: rgba(C.gold, 0.08 * S.lin('zmod', 16, 20))}}>
            <LeanAt x={0} y={0} t="(a + b) % 256 = (a % 256 + b % 256) % 256" s={36} style={{position: 'relative'}} />
          </div>
          <div style={{position: 'absolute', left: 1180, top: 398, opacity: S.lin('zmod', 10, 6)}}><Pill c={C.gold} s={30}>zmodify to 256</Pill></div>
          <Lab x={1180} y={460} s={24} c={C.gold} o={S.lin('zmod', 10, 20)}>now in ZMod 256</Lab>
        </>
      ) : null}
      {S.on('rings') ? (
        <>
          <Fx x={DX - DR - 20} y={DY - 20} w={2 * DR + 40} h={2 * DR + 40} effects={[rings({colors: [rgba(C.gold, 0.55), rgba(C.gold, 0.12)], center: [0.5, 0.5], thickness: 6, gap: 26, offset: ringOff, maskToSourceAlpha: true})]}>
            <div style={{position: 'absolute', left: 20, top: 20, width: 2 * DR, height: 2 * DR, borderRadius: '50%', background: rgba(C.panel2, 0.95)}} />
          </Fx>
          <Svg>
            <circle cx={DX} cy={DY + DR} r={DR} fill="none" stroke={rgba(C.gold, 0.7)} strokeWidth={3} />
            {[0, 64, 128, 192].map(v => {
              const a = ang(v); return <text key={v} x={DX + Math.cos(a) * (DR + 30)} y={DY + DR + Math.sin(a) * (DR + 30) + 9} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{v}</text>;
            })}
            {(() => { const a = ang(curMod); return <line x1={DX} y1={DY + DR} x2={DX + Math.cos(a) * (DR - 20)} y2={DY + DR + Math.sin(a) * (DR - 20)} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />; })()}
            <circle cx={DX} cy={DY + DR} r={9} fill={C.gold} />
          </Svg>
          <Lab x={DX + DR + 80} y={DY + 60} s={32} c={C.text} mono o={S.lin('rings', 10)}>a = {ZA}, b = {ZB}</Lab>
          <Lab x={DX + DR + 80} y={DY + 120} s={32} c={C.gold} mono o={S.lin('rings', 10, 50)}>(a + b) % 256 = {ZSUM}</Lab>
          <Lab x={DX + DR + 80} y={DY + 170} s={32} c={C.gold} mono o={S.lin('rings', 10, 58)}>(a % 256 + b % 256) % 256 = {ZSUM}</Lab>
          <Lab x={DX + DR + 80} y={DY + 220} s={24} c={C.dim} o={S.lin('rings', 10, 58)}>256 to a turn</Lab>
        </>
      ) : null}
      {S.on('ring') ? <div style={{position: 'absolute', left: DX + DR + 80, top: DY + 270, display: 'flex', gap: 14, alignItems: 'center', opacity: S.lin('ring', 10)}}><span style={{fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 800, color: P.tactic}}>ring</span><span style={{fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.green}}>✓</span></div> : null}
      {S.on('bounds') ? <Lab x={DX + DR + 80} y={DY + 340} s={26} c={C.blue} o={S.lin('bounds', 10)}>bounds like a &lt; n: stay in Nat or Int</Lab> : null}
      {S.on('bounds') ? <Lab x={DX + DR + 80} y={DY + 390} s={22} c={C.dim} o={S.lin('bounds', 10, 30)}>SymCrypt's Montgomery and Barrett reduction proofs split the work this way</Lab> : null}
      <RackCorner scene="S0504" />
    </>
  );
};

// ---------------------------------------------------------------- S0601 split_conjs (hinge pins)
export const S0601: React.FC = () => {
  const S = useS();
  const X = 140, Y = 380;
  const parts = ['A', ' ∧ (', 'B', ' ∧ (', 'C', ' ∧ ', 'D', '))'];
  const pinAt = (k: number) => S.on('pins') ? S.ease('pins', 14, k * 14) : 0;
  const all = S.on('pins') ? S.ease('pins', 20, 48) : 0;
  return (
    <>
      <H color={C.green}>split_conjs</H>
      <div style={{position: 'absolute', left: X, top: Y, display: 'flex', alignItems: 'center', fontFamily: monoStack(MONO), fontSize: 64, fontWeight: 800, whiteSpace: 'pre', opacity: S.lin('goal', 10) * (1 - all)}}>
        {parts.map((p, i) => {
          if (p.includes('∧')) {
            const k = [1, 3, 5].indexOf(i);
            const pull = pinAt(k);
            return (
              <span key={i} style={{position: 'relative', color: C.dim}}>
                {p.replace('∧', ' ')}
                <span style={{position: 'absolute', left: p.indexOf('∧') * 38.4, top: 8, width: 30, height: 60, transform: `translateY(${-60 * pull}px)`, opacity: 1 - pull}}>
                  <svg width={30} height={60}><circle cx={15} cy={30} r={13} fill={C.slate} stroke={C.text} strokeWidth={3} /><line x1={15} y1={8} x2={15} y2={52} stroke={C.text} strokeWidth={3} /></svg>
                </span>
              </span>
            );
          }
          return <span key={i} style={{color: C.text}}>{p}</span>;
        })}
      </div>
      <Lab x={X} y={Y - 60} s={24} c={C.dim} o={S.lin('goal', 10)}>each ∧ is a hinge pin</Lab>
      {CONJS.map((c, i) => {
        const p = S.on('pins', 48) ? S.sp('pins', 48 + i * 5) : 0;
        if (p <= 0) return null;
        const tick = S.on('partner') ? S.lin('partner', 8, 20 + i * 10) : 0;
        return (
          <div key={c} style={{position: 'absolute', left: X + i * 300, top: 560 + (1 - p) * -100, width: 260, height: 130, borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.teal, 0.4)}`, opacity: Math.min(1, p * 1.5), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 800, color: P.goal}}>⊢ {c}</span>
            {tick > 0 ? <span style={{fontFamily: FONT, fontSize: 48, fontWeight: 900, color: C.green, opacity: tick}}>✓</span> : null}
          </div>
        );
      })}
      {S.on('pins', 60) ? <Lab x={X + 4 * 300 + 10} y={600} s={60} c={C.green} mono o={S.lin('pins', 10, 60)}>4</Lab> : null}
      {S.on('partner') ? (
        <>
          <div style={{position: 'absolute', left: lerp(X - 40, X + 4 * 300 - 100, S.ease('partner', 50, 16)), top: 545, width: 8, height: 160, borderRadius: 4, background: C.teal, opacity: 0.8 * (1 - S.lin('partner', 10, 66))}} />
          <LeanAt x={X} y={740} t="split_conjs <;> agrind" s={40} o={S.lin('partner', 10)} />
        </>
      ) : null}
      <RackCorner scene="S0601" />
    </>
  );
};

// ---------------------------------------------------------------- S0602 Three more
const Mini: React.FC<{x: number; k: string; title: string; children: React.ReactNode}> = ({x, k, title, children}) => {
  const S = useS();
  const lit = S.on(k) ? S.lin(k, 10) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: 300, width: 540, height: 360, borderRadius: 18, background: P.panel, border: `2px solid ${rgba(lit > 0 ? C.teal : C.line, 0.4 + 0.5 * lit)}`, boxShadow: lit > 0 ? `0 0 30px ${rgba(C.teal, 0.25 * lit)}` : undefined, opacity: 0.4 + 0.6 * lit, boxSizing: 'border-box', padding: '20px 26px'}}>
      <div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 800, color: P.tactic}}>{title}</div>
      <div style={{position: 'relative', marginTop: 18}}>{children}</div>
    </div>
  );
};
export const S0602: React.FC = () => {
  const S = useS();
  const rw = S.on('ifs') ? S.ease('ifs', 14, 40) : 0;
  const pair = S.on('fcongr') ? S.ease('fcongr', 16, 30) : 0;
  return (
    <>
      <H color={C.gold}>Three more</H>
      <Mini x={100} k="ifs" title="simp_ifs">
        <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>
          <span style={{borderBottom: S.on('ifs', 10) ? `3px solid ${C.gold}` : undefined, color: rw > 0 ? C.gold : C.text}}>{rw >= 1 ? 'a' : '(if 3 < 5 then a else b)'}</span> + c * d
        </div>
        <div style={{marginTop: 26, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>only the if changes; the rest holds still</div>
      </Mini>
      <Mini x={690} k="fcongr" title="fcongr">
        <div style={{fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>f a b = f a' b'</div>
        {pair > 0 ? <div style={{marginTop: 22, display: 'flex', gap: 18, opacity: pair}}><Pill c={C.teal}>a = a'</Pill><Pill c={C.teal}>b = b'</Pill></div> : null}
        {S.on('depth') ? <div style={{marginTop: 26, fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: C.slate, opacity: S.lin('depth', 10)}}>fcongr 3  <span style={{color: C.amber}}>[ [ [ … ] ] ]</span></div> : null}
      </Mini>
      <Mini x={1280} k="bool" title="simp_bool_prop">
        <div style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.7, whiteSpace: 'pre'}}>
          <div>true ∧ P  ⇒  P</div><div>¬true  ⇒  False</div>
        </div>
        <div style={{marginTop: 14}}><Pill c={C.dim} mono={false} s={22}>lemma set, not a tactic</Pill></div>
      </Mini>
      <RackCorner scene="S0602" />
    </>
  );
};

// ---------------------------------------------------------------- S0701 agrind, not grind (wave)
const FLOOD = ['Nat.add_comm', 'Nat.mul_comm', 'List.length_append', 'List.getElem_set', 'Nat.lt_irrefl', 'Nat.le_refl', 'List.length_set', 'Nat.add_assoc'];
export const S0701: React.FC = () => {
  const S = useS();
  const floodN = S.on('wave') ? Math.min(FLOOD.length, Math.floor((S.f - S.at('wave')) / 5)) : 0;
  const calm = S.on('agrind') ? S.ease('agrind', 24) : 0;
  const amp = S.on('wave') ? 26 * S.ease('wave', 30) * (1 - calm) : 0;
  const phase = (S.f / 30) * 4;
  const hyps = S.on('agrind', 10) ? [{t: 'h : x.val < 100'}, {t: '@[agrind] lemma_1'}, {t: '@[agrind] lemma_2'}] : [{t: 'h : x.val < 100'}, ...FLOOD.slice(0, floodN).map(n => ({t: n + ' : …'}))];
  return (
    <>
      <H color={C.blue}>agrind, not grind</H>
      <Illus x={100} y={262} t="illustration" o={S.lin('grind', 10)} />
      <Fx x={100} y={300} w={920} h={560} effects={[wave({amplitude: amp, wavelength: 260, phase, direction: 'horizontal'})]}>
        <GoalView x={10} y={10} w={880} s={26} title={S.on('agrind', 10) ? 'agrind' : 'grind'} hyps={hyps} goals={[{t: 'P x', c: P.goal}]} />
      </Fx>
      {S.on('wave') && !S.on('agrind', 10) ? <Lab x={1060} y={360} s={28} c={C.red} o={S.lin('wave', 10, 20)}>pulls in too much</Lab> : null}
      {S.on('agrind') ? <Lab x={1060} y={430} s={28} c={C.green} o={S.lin('agrind', 10, 14)}>only lemmas tagged @[agrind]</Lab> : null}
      {S.on('trick') ? <LeanAt x={1060} y={540} t="simp [*]; agrind" s={40} o={S.lin('trick', 10)} /> : null}
      {S.on('trick') ? <Lab x={1060} y={610} s={24} c={C.dim} o={S.lin('trick', 10, 10)}>when agrind alone fails</Lab> : null}
      <RackCorner scene="S0701" />
    </>
  );
};
