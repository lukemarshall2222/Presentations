// "Cold open": the shop with one chair, then four; the title under four lamps.
import React from 'react';
import {brightness} from '@remotion/effects/brightness';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {Fx, Lab, Illus} from '../motifs';
import {Shop, Station, Person, Token, Chair, Mirror, Lamp, CHAIR_SIT, MAIN_C, shopLayout, Interior} from '../shop';
import {lerp, cl01, smooth, path, mono, useUid, IdGuard, RoomClip} from '../world';
import {ANS_5, CURL_SLEEP, CURL_ROOT} from '../code';

const T5 = ANS_5.replace('--- answered after ', '');   // "5 s", as check.py measured it

/** A curl line under the picture, with the time it took once it's answered. */
export const CurlChip: React.FC<{x: number; y: number; w: number; cmd: string; t?: string; at: number; tAt: number; lit?: number; kind: 'root' | 'sleep'}> = ({x, y, w, cmd, t, at, tAt, lit = 0, kind}) => {
  const S = useS();
  if (S.f < at) return null;
  const p = cl01((S.f - at) / 10), q = cl01((S.f - tAt) / 8);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 58, opacity: p, transform: `translateY(${(1 - p) * 14}px)`, borderRadius: 12, background: '#101216', border: `2px solid ${lit > 0 ? rgba(C.gold, 0.5 + 0.5 * lit) : rgba(C.slate, 0.35)}`, boxShadow: lit > 0 ? `0 0 ${24 * lit}px ${rgba(C.gold, 0.45)}` : undefined, display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', boxSizing: 'border-box', fontFamily: mono, fontSize: 26, color: '#e6e2d8', whiteSpace: 'pre'}}>
      <svg width={36} height={36} viewBox="-40 -40 80 80" style={{flex: 'none'}}><Token x={0} y={0} r={34} kind={kind} /></svg>
      <span><span style={{color: C.green}}>$ </span>{cmd}</span>
      <span style={{marginLeft: 'auto', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.gold, opacity: q}}>{t}</span>
    </div>
  );
};

// ------------------------------------------------------------------ S0001 Five seconds for the fastest page
const SX = 170, SY = 832, SS = 0.72;          // the room: left end of the floor line, and its scale
const RW = 1960;                               // room width (local), wider than the default so four chairs and the barber fit
const L4 = shopLayout(4, {stations: [900, 1200, 1500, 1800]});   // where four stations stand
const DOOR = L4.door, CH0 = L4.stations[0];
export const S0001: React.FC = () => {
  const S = useS();
  const id = useUid();
  const room = S.sp('shop', 0, {damping: 18});
  const d0 = S.at('req', 34), d1 = Math.max(d0 + 90, S.at('one', -8));     // the dial runs 0..5 between these frames
  const dial = 5 * cl01((S.f - d0) / (d1 - d0));
  // A (/sleep): in from the door, into the chair, under the hood, out again
  const aX = path(S.f, [[S.at('req'), DOOR], [S.at('req', 28), CH0], [d1 + 6, CH0], [d1 + 30, DOOR - 40]]);
  const aSeated = S.f >= S.at('req', 28) && S.f < d1 + 6;
  const aIn = S.on('req') && S.f < d1 + 34;
  const hood = aSeated ? cl01((S.f - S.at('req', 28)) / 8) * (1 - cl01((S.f - d1) / 6)) : 0;
  // B (/): waits in the doorway the whole time, then a quick trim
  const bArr = S.at('req', 16), b0 = d1 + 14, b1 = b0 + 20, b2 = b1 + 16, b3 = b2 + 24;
  const bX = path(S.f, [[b0, DOOR], [b1, CH0], [b2, CH0], [b3, DOOR - 40]]);
  const bSeated = S.f >= b1 && S.f < b2;
  const bIn = S.f >= bArr && S.f < b3 + 4;
  const bO = cl01((S.f - bArr) / 8) * (1 - cl01((S.f - b3) / 4));
  const tokA = <Token x={0} y={0} r={30} kind="sleep" dial={aSeated ? dial : undefined} />;
  const tokB = <Token x={0} y={0} r={30} kind="root" />;
  // the barber: the main thread, cream, beside chair 0; his hand goes to whoever is in it
  const trim = bSeated ? Math.sin((S.f - b1) / 2.2) * 10 : 0;
  const barber = <Person x={CH0 + 140} y={-6} view="side" flip c={MAIN_C} hl={[60, -230]} hr={aSeated || bSeated ? [128 + trim, -300] : [40, -160]} />;
  // three more chairs slide in from the right on "a fixed team"
  const team = S.on('team') ? [0, 1, 2].map(k => smooth(S.lin('team', 22, k * 6))) : [0, 0, 0];
  return (<>
    <IdGuard />
    <Svg>
      <defs><clipPath id={id}><rect x={0} y={-780} width={RW} height={920} /></clipPath></defs>
      <g opacity={cl01(room * 1.5)}>
        <RoomClip x={SX} y={SY} s={SS} w={RW}><Shop x={SX} y={SY} s={SS} w={RW} chairs={1} lamps={[1]} hood={[hood]} dial={[dial]} sitters={[
          aSeated ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : bSeated ? <Person x={0} y={CHAIR_SIT.feet} sit={1} seat={CHAIR_SIT.seat} /> : null,
        ]}>
          <g clipPath={`url(#${id})`}>
            {team.map((p, k) => p > 0 ? <g key={k} transform={`translate(${(1 - p) * 900},0)`} opacity={cl01(p * 3)}><Station x={L4.stations[k + 1]} y={0} lamp={p} wall={230} ceil={780} /></g> : null)}
          </g>
          {barber}
          {aIn && !aSeated ? <><Person x={aX} y={0} view="side" walk={(S.f - S.at('req')) / 3.2} flip={S.f > d1} /><g transform={`translate(${aX},-400)`}>{tokA}</g></> : null}
          {aSeated ? <g transform={`translate(${CH0 - 150},-430)`}>{tokA}</g> : null}
          {bIn && !bSeated ? <><Person x={bX} y={0} view={S.f < b0 ? 'front' : 'side'} walk={S.f < b0 ? undefined : (S.f - b0) / 3} flip={S.f > b2} o={bO} /><g transform={`translate(${bX},-400)`} opacity={bO}>{tokB}</g></> : null}
          {bSeated ? <g transform={`translate(${CH0 - 150},-430)`}>{tokB}</g> : null}
        </Shop></RoomClip>
      </g>
      {/* the two kinds of request, as a key above the room */}
      {S.on('slash') ? <g opacity={S.ease('slash', 12)} transform={`translate(${SX + 30},224)`}><Token x={0} y={0} r={26} kind="root" /></g> : null}
      {S.on('sleep') ? <g opacity={S.ease('sleep', 12)} transform={`translate(${SX + 470},224)`}><Token x={0} y={0} r={26} kind="sleep" /></g> : null}
    </Svg>
    <Lab x={SX + 70} y={204} s={30} c={C.text} o={S.ease('slash', 12)}><span style={{fontFamily: mono}}>/</span>  ⇒ a page</Lab>
    <Lab x={SX + 510} y={204} s={30} c={C.text} o={S.ease('sleep', 12)}><span style={{fontFamily: mono}}>/sleep</span>  ⇒ the same page, after 5 s</Lab>
    {/* one chair, one connection at a time */}
    {S.on('one') ? <Lab x={SX + (CH0 + 170) * SS} y={SY - 600 * SS} w={560} s={32} c={MAIN_C} o={S.ease('one', 12) * (1 - S.lin('team', 8))}>one chair: one connection at a time</Lab> : null}
    <CurlChip x={SX} y={940} w={760} cmd={CURL_SLEEP} kind="sleep" at={S.at('req', 4)} tAt={d1 + 2} t={S.f >= d1 + 2 ? T5 : ''} />
    <CurlChip x={SX + 820} y={940} w={760} cmd={CURL_ROOT} kind="root" at={S.at('req', 16)} tAt={b3 - 4} t={S.f >= b3 - 4 ? T5 : ''} lit={S.ease('waits', 10) * (1 - S.lin('team', 12))} />
    {S.on('waits') ? <Lab x={SX + RW * SS + 20} y={846} w={1860 - (SX + RW * SS + 20)} s={28} c={C.gold} o={S.ease('waits', 12) * (1 - S.lin('team', 12))}>waited behind<br />the slow one</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title: four lamps come up (brightness)
// The stations are composed here from Chair, Mirror and Lamp (not Station), so that each mirror hangs clear above
// its chair and is wide enough to carry the title. Each station is drawn on its own, with no wall behind it, inside
// its own Fx: brightness lifts that station alone, and there are no hard edges between them.
const TX = 60, TY = 905, TS = 0.9;            // the room's left edge, its floor line, and the furniture's scale
const ST = [240, 680, 1120, 1560];             // the four stations, room-local px
const MW = 330, MH = 250, MB = 380, LB = 700;  // mirror width/height, mirror bottom and lamp bottom above the floor line (local)
export const S0002: React.FC = () => {
  const S = useS();
  const id = useUid();
  // lamp k comes up in turn; the last one on the title's word
  const t3 = Math.max(S.at('title', -4), 44);
  const on = [10, 22, 34].map(f => cl01((S.f - f) / 12)).concat([cl01((S.f - t3) / 14)]);
  const amount = (p: number) => lerp(-0.92, 0.06, smooth(p));
  const room = on.reduce((a, b) => a + smooth(b), 0) / 4;   // the room's own light rises with the lamps
  const sub = S.ease('sub', 18);
  const W = 1800, top = 180, bot = 1000;
  return (<>
    <IdGuard />
    <Svg>
      <defs><clipPath id={id}><rect x={TX} y={top} width={W} height={bot - top} rx={6} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><Interior x={TX} y={top - 20} w={W} h={bot - top + 40} base={TY - 110 * TS} light={0.05 + 0.95 * room} /></g>
    </Svg>
    {ST.map((sx, k) => {
      const cx = TX + sx, w = 440, x0 = cx - w / 2, y0 = top, h = bot - top;
      return (
        <Fx key={k} x={x0} y={y0} w={w} h={h} effects={[brightness({amount: amount(on[k])})]}>
          <svg width={w} height={h} viewBox={`${x0} ${y0} ${w} ${h}`} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform={`translate(${cx},${TY}) scale(${TS})`}>
              <Mirror x={0} y={-MB} w={MW} h={MH} lit={1} />
              {k === 3 ? <g>
                <text x={0} y={-MB - MH + 100} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={84} fill="#ffe2ae" stroke="#7a5420" strokeWidth={2}>Next,</text>
                <text x={0} y={-MB - MH + 192} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={84} fill="#ffe2ae" stroke="#7a5420" strokeWidth={2}>Please</text>
              </g> : null}
              <Lamp x={0} y={-LB} on={1} cord={(TY - top) / TS - LB} floor={0} />
              <Chair x={0} y={0} />
            </g>
          </svg>
        </Fx>
      );
    })}
    <Lab x={0} w={1920} center y={1000 - 58} s={40} wt={600} c="#f3dfc0" o={sub}>a thread pool for a web server, built one error at a time</Lab>
  </>);
};
