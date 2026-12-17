// Scenes for section 3: Returning a mutable borrow
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, M, In, H, Svg, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {Env, Slot, Wire, Msg, At, Cap, Pill, tx, mn, lerp, clamp01} from '../motifs';

const GMF = [
  {t: 'fn get_mut_fst<A, B>(pair: &mut (A, B)) -> (ret: &mut A)', m: 'e' as const},
  {t: '    ensures', m: 's' as const},
  {t: '        *ret == old(pair).0,', m: 's' as const},
  {t: '        *final(pair) == (*final(ret), old(pair).1),', m: 's' as const},
  {t: '{', m: 'e' as const},
  {t: '    &mut pair.0', m: 'e' as const},
  {t: '}', m: 'e' as const},
];

/** A patch-bay socket: a dark ring holding a value (or an envelope face). */
const Socket: React.FC<{x: number; y: number; lit?: number; children?: React.ReactNode}> = ({x, y, lit = 0, children}) => (
  <div style={{position: 'absolute', left: x - 44, top: y - 44, width: 88, height: 88, borderRadius: 44, background: '#0b0c10', border: `6px solid ${lit ? C.gold : '#5a6070'}`, boxShadow: lit ? `0 0 18px ${rgba(C.gold, 0.6 * lit)}` : 'inset 0 4px 10px rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, C.text, 700), boxSizing: 'border-box'}}>{children}</div>
);
const Bay: React.FC<{x: number; y: number; w: number; label: string; c: string}> = ({x, y, w, label, c}) => (
  <>
    <div style={{position: 'absolute', left: x, top: y - 46, ...mn(30, c, 700)}}>{label}</div>
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 130, borderRadius: 12, background: 'linear-gradient(180deg, #3a3f4b, #2a2e37)', border: '3px solid #5a6070', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
      {[14, w - 26].map(xx => [14, 104].map(yy => <div key={`${xx}-${yy}`} style={{position: 'absolute', left: xx, top: yy, width: 12, height: 12, borderRadius: 6, background: '#1a1d24'}} />))}
    </div>
  </>
);

// ---------------------------------------------------------------- F07 The wiring
/** S3-1: a patch bay. Row 1 is a short lead into old(pair); row 2 a long cable from the envelope final(ret)
    into final(pair)'s first socket. The connection is known before either value is. */
export const F07: React.FC = () => {
  const S = useS();
  const S0 = {x: 1250, y: 365}, S1 = {x: 1600, y: 365}, F0 = {x: 1250, y: 705}, F1 = {x: 1600, y: 705};
  const lead = S.ease('s1', 24);
  const cable = S.ease('s2', 50);
  const click = S.sp('17.2s', 0, {damping: 8, stiffness: 220});
  const glow = S.lin('26.9s', 14);
  const q = S.on('32.0s');
  const drop20 = S.ease('22.5s', 20);
  const probe = S.ease('23.8s', 22);
  const cableD = `M440,815 C700,815 900,${F0.y} ${F0.x - 50},${F0.y}`;
  return (
    <>
      <H color={C.violet}>The wiring</H>
      <CodeCard x={100} y={240} w={830} s={22} gut lines={GMF} hl={[{at: 's1', a: 3, b: 3}, {at: 's2', a: 4, b: 4}]} />
      <Bay x={1080} y={300} w={720} label="old(pair)" c={C.blue} />
      <Bay x={1080} y={640} w={720} label="final(pair)" c={C.violet} />
      <Socket x={S0.x} y={S0.y} lit={S.on('12.4s') ? 1 : 0}>{S.on('12.4s') ? '10' : ''}</Socket>
      <Socket x={S1.x} y={S1.y}>20</Socket>
      <Socket x={F0.x} y={F0.y} lit={glow}>
        {S.on('19.8s') ? <div style={{position: 'relative', width: 60, height: 40, opacity: S.lin('19.8s', 10)}}><Env x={0} y={0} w={60} /></div> : null}
      </Socket>
      <Socket x={F1.x} y={F1.y}>{S.on('22.5s', 20) ? '20' : ''}</Socket>
      {S.on('22.5s') && drop20 < 1 ? <div style={{position: 'absolute', left: S1.x - 30, top: lerp(S1.y - 20, F1.y - 20, drop20), ...mn(34, C.gold, 700)}}>20</div> : null}
      {/* *ret and its short lead */}
      <At at="s1" x={520} y={540}><Pill c={C.blue} s={30} mono>*ret</Pill></At>
      <Svg>
        <Wire d={`M640,565 C900,565 1000,${S0.y} ${S0.x - 50},${S0.y}`} p={lead} c={C.blue} w={6} />
        {/* the probe from ret toward the second socket, stopped by a plate */}
        {S.on('23.8s') ? <Wire d={`M640,575 C1100,560 1400,580 1500,680`} p={probe} c={C.slate} w={4} dash o={1 - 0.5 * S.lin('s3', 10)} /> : null}
        {S.on('23.8s') ? <rect x={1510} y={F1.y - 60} width={16} height={120} rx={4} fill="#8a909c" opacity={S.lin('23.8s', 8)} /> : null}
        {/* the long cable from the envelope */}
        <Wire d={cableD} p={cable} c={glow > 0 ? C.gold : C.violet} w={lerp(6, 9, glow)} />
        {S.on('17.2s') ? <rect x={F0.x - 64 - (1 - click) * 26} y={F0.y - 12} width={26} height={24} rx={4} fill={glow > 0 ? C.gold : C.violet} /> : null}
      </Svg>
      {S.on('s2') ? <div style={{opacity: S.lin('s2', 10)}}><Env x={270} y={760} w={170} label="final(ret)" /></div> : null}
      <At at="s1" x={1480} y={60}><Illus x={0} y={0} /></At>
      {q ? <div style={{position: 'absolute', left: 330, top: 690, ...tx(60, 800, C.gold), opacity: S.lin('32.0s', 8)}}>?</div> : null}
      {q ? <div style={{position: 'absolute', left: F0.x - 16, top: F0.y + 46, ...tx(60, 800, C.gold), opacity: S.lin('32.0s', 8)}}>?</div> : null}
      <In at="26.9s" x={560} y={890} w={900} from="fade">
        <div style={{padding: '10px 20px', borderRadius: 12, background: rgba(C.gold, 0.14), border: `2px solid ${C.gold}`, textAlign: 'center', ...mn(28, C.text, 600)}}>*final(pair) == (*final(ret), old(pair).1)</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F08 The caller
const PIN_W = 640, PIN_H = 150, PERSP = 700, THETA = 38 * Math.PI / 180;
/** S3-2: the caller's copy of the contract goes onto a shelf (corner-pin); 100 runs down the wire;
    deleting the second row cuts it. */
export const F08: React.FC = () => {
  const S = useS();
  const fly = S.ease('4.7s', 26);
  const tilt = S.ease('4.7s', 30, 6);
  const pinOn = S.on('4.7s') && !S.on('4.7s', 62);
  const k = PERSP / (PERSP + PIN_H * Math.sin(THETA * tilt));
  const vTop = 1 - Math.cos(THETA * tilt) * k;
  // the card's place: flat beside the call, then on the shelf
  const cx = lerp(780, 1180, fly), cy = lerp(270, 250, fly);
  const opn = S.ease('18.2s', 18);
  const bead = S.ease('19.6s', 26);
  const cut = S.ease('29.0s', 22);
  const strike = S.ease('26.3s', 14);
  const T = {call: 420, w: 780, end: 1180, as: 1600}, TY = 540;
  const cur = S.on('s2') ? T.w : S.on('s1') ? T.call : 160;
  const card = (
    <div style={{width: PIN_W, height: PIN_H, boxSizing: 'border-box', borderRadius: 14, background: '#f3efe6', border: `3px solid ${M.pf}`, padding: '14px 20px'}}>
      <div style={{...tx(24, 800, '#6b5f45'), letterSpacing: 1.5, textTransform: 'uppercase'}}>caller's copy of the contract</div>
      <div style={{...mn(27, '#16181d', 600), marginTop: 10}}>*r == 10</div>
      <div style={{...mn(27, '#16181d', 600), position: 'relative', display: 'inline-block'}}>
        *final(p) == (*final(r), 20)
        {strike > 0 ? <div style={{position: 'absolute', left: 0, top: 17, width: `${strike * 100}%`, height: 4, background: C.red}} /> : null}
      </div>
    </div>
  );
  // wire from final(r) to final(p).0, cut in the middle
  const WX0 = 320, WX1 = 1250, WY = 745, mid = (WX0 + WX1) / 2;
  const sag = cut * 70;
  return (
    <>
      <H color={C.violet}>The caller</H>
      <CodeCard x={100} y={250} w={620} s={24} gut lines={[
        {t: 'fn get_mut_fst_test() {', m: 'e'},
        {t: '    let mut p = (10, 20);', m: 'e'},
        {t: '    let r = get_mut_fst(&mut p);', m: 'e'},
        {t: '    *r = 100;', m: 'e'},
        {t: '    assert(p == (100, 20));', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: 's1', a: 3, b: 3}, {at: 's2', a: 4, b: 4}, {at: '25.4s', a: 5, b: 5, c: C.green, until: 's4'}, {at: '34.5s', a: 5, b: 5, c: C.red}]} />
      {/* the shelf */}
      {S.on('4.7s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('4.7s', 10)}}>
          <polygon points={`1150,${250 + PIN_H} 1850,${250 + PIN_H} 1880,${250 + PIN_H + 26} 1120,${250 + PIN_H + 26}`} fill="#6b5640" stroke="#8a7158" strokeWidth={2} />
          <rect x={1120} y={250 + PIN_H + 26} width={760} height={10} fill="#4a3a2a" />
        </svg>
      ) : null}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: cx, top: cy, opacity: S.lin('s1', 10)}}>
          {pinOn ? (
            <Fx x={0} y={0} w={PIN_W} h={PIN_H} effects={[cornerPin({topLeft: [0.5 - 0.5 * k, vTop], topRight: [0.5 + 0.5 * k, vTop], bottomRight: [1, 1], bottomLeft: [0, 1]})]}>{card}</Fx>
          ) : (
            <div style={{transformOrigin: '50% 100%', transform: S.on('4.7s') ? `perspective(${PERSP}px) rotateX(${THETA * 180 / Math.PI}deg)` : undefined}}>{card}</div>
          )}
        </div>
      ) : null}
      {/* timeline */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={200} y1={TY} x2={1720} y2={TY} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
        {Object.values(T).map(x => <line key={x} x1={x} y1={TY - 14} x2={x} y2={TY + 14} stroke={C.dim} strokeWidth={4} />)}
        {S.on('s1') ? <polygon points={`${cur},${TY - 20} ${cur - 14},${TY - 44} ${cur + 14},${TY - 44}`} fill={C.gold} /> : null}
        {S.on('s3') ? <path d={`M${T.call},${TY + 70} V${TY + 86} H${lerp(T.call, T.end, S.ease('s3', 22))} V${TY + 70}`} fill="none" stroke={C.teal} strokeWidth={5} opacity={S.lin('s3', 8)} /> : null}
      </svg>
      {[['call', T.call], ['*r = 100', T.w], ['borrow ends', T.end], ['assert', T.as]].map(([t, x]) => (
        <div key={t as string} style={{position: 'absolute', left: (x as number) - 120, width: 240, top: TY + 22, textAlign: 'center', ...((t as string).startsWith('*') ? mn(26, C.text, 600) : tx(26, 700, C.dim))}}>{t}</div>
      ))}
      <Mark x={T.as + 30} y={TY - 80} s={50} at="25.4s" out="s4" />
      <At at="22.0s" x={T.end + 40} y={TY - 70} out="s4"><div style={mn(28, C.teal, 700)}>p = (100, 20)</div></At>
      {/* r, its envelope, the wire, final(p) */}
      <At at="s1" x={50} y={722}><Pill c={C.blue} s={30} mono>r</Pill></At>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s1', 10)}}>
        <line x1={106} y1={745} x2={150} y2={745} stroke={C.blue} strokeWidth={5} />
        {S.on('14.0s') ? <rect x={lerp(190, 136, S.sp('14.0s', 0, {damping: 9}))} y={731} width={22} height={28} rx={5} fill={C.slate} /> : null}
        {cut <= 0 ? <path d={`M${WX0},${WY} L${WX1 - 4},${WY}`} stroke={C.gold} strokeWidth={6} fill="none" /> : (
          <>
            <path d={`M${WX0},${WY} Q${mid - 120},${WY + sag * 0.3} ${mid - 30},${WY + sag}`} stroke={C.gold} strokeWidth={6} fill="none" />
            <path d={`M${mid + 30},${WY + sag} Q${mid + 120},${WY + sag * 0.3} ${WX1 - 4},${WY}`} stroke={C.gold} strokeWidth={6} fill="none" />
          </>
        )}
        {S.on('19.6s') && bead < 1 && cut <= 0 ? <circle cx={lerp(WX0, WX1, bead)} cy={WY} r={14} fill={C.gold} /> : null}
      </svg>
      {S.on('19.6s') && bead < 1 ? <div style={{position: 'absolute', left: lerp(WX0, WX1, bead) - 30, top: WY - 56, ...mn(28, C.gold, 800)}}>100</div> : null}
      <div style={{opacity: S.lin('s1', 10)}}>
        <Env x={150} y={690} w={170} open={opn} val="100" label="final(r)" />
        <div style={{position: 'absolute', left: WX1, top: WY - 100, ...mn(28, C.violet, 700)}}>final(p)</div>
        <Slot x={WX1} y={WY - 50} w={130} h={100} c={C.violet} dashed={!S.on('19.6s', 26)}>{S.on('19.6s', 26) && !S.on('29.0s') ? '100' : S.on('29.0s') ? '?' : ''}</Slot>
        <Slot x={WX1 + 150} y={WY - 50} w={130} h={100} c={C.violet}>20</Slot>
      </div>
      <At at="s1" x={1560} y={60}><Illus x={0} y={0} /></At>
      <Msg at="34.5s" x={760} y={845} w={1060} s={22} lines={[
        'error: assertion failed',
        '17 |     assert(p == (100, 20));',
        '   |            ^^^^^^^^^^^^^^ assertion failed',
        'verification results:: 2 verified, 1 errors',
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- F09 Same pattern, two more shapes
/** A film strip of cells (the view), with sprocket holes. */
const Film: React.FC<{x: number; y: number; n: number; cw?: number; c?: string; children?: React.ReactNode}> = ({x, y, n, cw = 150, c = C.violet, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: n * cw + 20, height: 150, background: '#0d0b14', borderRadius: 8, border: `2px solid ${rgba(c, 0.6)}`}}>
    {Array.from({length: n * 3}, (_, i) => <div key={'t' + i} style={{position: 'absolute', left: 16 + i * (cw / 3), top: 6, width: 18, height: 10, borderRadius: 3, background: rgba(c, 0.35)}} />)}
    {Array.from({length: n * 3}, (_, i) => <div key={'b' + i} style={{position: 'absolute', left: 16 + i * (cw / 3), top: 134, width: 18, height: 10, borderRadius: 3, background: rgba(c, 0.35)}} />)}
    {children}
  </div>
);
/** S3-3: two more shapes. pair_split plugs two envelopes into the final pair; vec_index_mut splices one
    envelope into a copy of the view. */
export const F09: React.FC = () => {
  const S = useS();
  const plug = S.ease('7.4s', 22);
  const shrink = S.ease('s3', 24);
  const ph2 = S.lin('s3', 12);
  const dup = S.ease('18.6s', 22);
  const cutP = S.ease('21.2s', 18);
  const splice = S.ease('22.2s', 22);
  const pulse = S.on('34.5s') ? Math.sin(clamp01((S.f - S.at('34.5s')) / 20) * Math.PI) : 0;
  const FX = 1250, FY0 = 420, FY1 = 660, CW = 150;
  return (
    <>
      <H color={C.violet}>Same pattern, two more shapes</H>
      <CodeCard out="s3" x={100} y={250} w={1060} s={22} gut lines={[
        {t: 'fn pair_split<T, U>(pair: &mut (T, U)) -> ((fst, snd): (&mut T, &mut U))', m: 'e'},
        {t: '    ensures', m: 's'},
        {t: '        *fst == old(pair).0,', m: 's'},
        {t: '        *snd == old(pair).1,', m: 's'},
        {t: '        *final(pair) == (*final(fst), *final(snd))', m: 's'},
        {t: '{', m: 'e'},
        {t: '    (&mut pair.0, &mut pair.1)', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '7.4s', a: 5, b: 5}]} />
      <CodeCard at="s2" out="s3" x={100} y={560} w={600} s={22} gut lines={[
        {t: 'let mut pair = (1, 2);', m: 'e'},
        {t: 'let (fst, snd) = pair_split(&mut pair);', m: 'e'},
        {t: '*fst = 10;', m: 'e'},
        {t: '*snd = 20;', m: 'e'},
        {t: 'assert(pair == (10, 20));', m: 'p'},
      ]} hl={[{at: '10.7s', a: 3, b: 3}, {at: '11.3s', a: 4, b: 4}]} />
      {/* the final pair; it shrinks to the corner in part 2 */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '1380px 455px', transform: `translate(${shrink * 300}px, ${shrink * -170}px) scale(${lerp(1, 0.55, shrink)})`}}>
        <At at="1.0s" x={1190} y={550} out="s3"><div style={mn(24, C.violet, 700)}>final(pair) == (final(fst), final(snd))</div></At>
        <At at="1.0s"><Slot x={1190} y={380} w={190} h={150} c={C.violet} dashed /><Slot x={1410} y={380} w={190} h={150} c={C.violet} dashed /></At>
        {S.on('7.4s') ? (
          <>
            <Env x={lerp(1170, 1210, plug)} y={lerp(640, 410, plug)} w={150} open={S.ease('10.7s', 16)} val="10" glow={pulse} />
            <Env x={lerp(1450, 1430, plug)} y={lerp(640, 410, plug)} w={150} open={S.ease('11.3s', 16)} val="20" glow={pulse} />
          </>
        ) : null}
      </div>
      {/* part 2: vec_index_mut */}
      <CodeCard at="s3" x={100} y={250} w={1000} s={22} gut lines={[
        {t: 'fn vec_index_mut<T>(vec: &mut Vec<T>, i: usize) -> (element: &mut T)', m: 'e'},
        {t: '    requires', m: 's'},
        {t: '        0 <= i < vec.len(),', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        *element == old(vec)@[i as int],', m: 's'},
        {t: '        final(vec)@ == old(vec)@.update(i as int, *final(element)),', m: 's'},
        {t: '{', m: 'e'},
        {t: '    &mut vec[i]', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '18.6s', a: 6, b: 6}]} />
      <CodeCard at="s4" x={100} y={600} w={640} s={22} gut lines={[
        {t: 'let mut v = vec![10, 20];', m: 'e'},
        {t: '*vec_index_mut(&mut v, 1) = 200;', m: 'e'},
        {t: 'assert(v.len() == 2);', m: 'p'},
        {t: 'assert(v[0] == 10);', m: 'p'},
        {t: 'assert(v[1] == 200);', m: 'p'},
      ]} hl={[{at: '24.9s', a: 2, b: 2}, {at: '27.6s', a: 3, b: 3, c: C.green}, {at: '29.8s', a: 4, b: 4, c: C.green}, {at: '30.5s', a: 5, b: 5, c: C.green}]} />
      {[['27.6s', 0], ['29.8s', 1], ['30.5s', 2]].map(([k, i]) => <Mark key={k as string} x={680} y={688 + (i as number) * 32} s={30} at={k as string} />)}
      {ph2 > 0 ? (
        <div style={{opacity: ph2}}>
          <div style={{position: 'absolute', left: FX, top: FY0 - 50, ...mn(28, C.violet, 700)}}>old(vec)@</div>
          <Film x={FX} y={FY0} n={2}>
            {[10, 20].map((v, i) => <div key={i} style={{position: 'absolute', left: 14 + i * CW, top: 22, width: CW - 10, height: 106, background: rgba(C.violet, 0.16), border: `2px solid ${C.violet}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(40, C.text, 700)}}>{v}</div>)}
          </Film>
          {S.on('18.6s') ? (
            <div style={{position: 'absolute', left: 0, top: lerp(FY0 - FY1, 0, dup), opacity: S.lin('18.6s', 8)}}>
              <div style={{position: 'absolute', left: FX - 215, top: FY1 + 55, ...mn(28, C.violet, 700)}}>final(vec)@</div>
              <Film x={FX} y={FY1} n={2}>
                <div style={{position: 'absolute', left: 14, top: 22, width: CW - 10, height: 106, background: rgba(C.violet, 0.16), border: `2px solid ${C.violet}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(40, C.text, 700)}}>10</div>
              </Film>
              {/* cell 1: cut out and lifted away */}
              {cutP < 1 ? <div style={{position: 'absolute', left: FX + 14 + CW, top: FY1 + 22 - cutP * 120, width: CW - 10, height: 106, opacity: 1 - cutP, background: rgba(C.violet, 0.16), border: `2px solid ${C.violet}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(40, C.text, 700), transform: `rotate(${cutP * 14}deg)`}}>20</div> : null}
              {S.on('21.2s') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{[FX + 8 + CW, FX + 8 + 2 * CW].map(x => <line key={x} x1={x} y1={FY1 - 14} x2={x} y2={FY1 + 164} stroke={C.red} strokeWidth={4} strokeDasharray="10 6" opacity={S.lin('21.2s', 6)} />)}</svg> : null}
              {S.on('22.2s') ? <Env x={FX + 14 + CW + lerp(260, 0, splice)} y={FY1 + 28} w={CW - 10} open={S.ease('24.9s', 16)} val="200" glow={pulse} /> : null}
              {S.on('22.2s') ? <div style={{position: 'absolute', left: FX + 2 * CW + 40, top: FY1 + 50, ...mn(24, C.violet, 700), opacity: S.lin('22.2s', 10, 16) * (1 - S.lin('s4', 8))}}>*final(element)</div> : null}
              {S.on('27.6s') ? (
                <div style={{position: 'absolute', left: FX, top: FY1 + 170, width: 2 * CW + 20, height: 24, borderLeft: `4px solid ${C.gold}`, borderRight: `4px solid ${C.gold}`, borderBottom: `4px solid ${C.gold}`, opacity: S.lin('27.6s', 8)}}>
                  <div style={{position: 'absolute', left: 0, width: '100%', top: 30, textAlign: 'center', ...mn(30, C.gold, 800)}}>2</div>
                </div>
              ) : null}
            </div>
          ) : null}
          <At at="s3" x={1560} y={60}><Illus x={0} y={0} /></At>
        </div>
      ) : null}
      <Cap at="34.5s" y={960} c={C.gold} s={30}>each contract says where the borrow's final value lands</Cap>
    </>
  );
};
