// Scenes for section 12: Hard, not hopeless (S12-1, S12-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg} from '../kit';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, ChipD, AREAS, colPos, StatusBoard, ProbeField, DoubleV, TAGS, Tg, Panel, Out} from '../motifs';

const QUESTION = 'How do you produce test sets that reveal boundaries and faults?';
const BD = {x: 60, y: 760, w: 1800, h: 150};
const slotX = (i: number) => BD.x + 8 + i * ((BD.w - 16 - 56) / 8 + 8) + (BD.w - 16 - 56) / 16;
const cp = (n: number) => colPos(n, 160, 400, 270, 64);

// ---------------------------------------------------------------- S12-1 · Two maps, joined: threads from the challenges down to the assumptions
const LINKS: {n: number; k: string; to: number[]}[] = [
  {n: 1, k: '7.60s', to: [1, 2, 3]},
  {n: 11, k: '12.96s', to: [5, 6]},
  {n: 9, k: '16.72s', to: [0, 1, 2, 3, 4, 5, 6, 7]},
];
export const F33: React.FC = () => {
  const {S, e, l} = useP();
  const maps = e('0.88s', 20);
  const hang = e('3.68s', 18);
  const fade = 1 - e('19.36s', 16);
  const away = e('21.44s', 22);
  const card = e('21.44s', 30, 8);
  const lit = Array.from({length: 8}, (_, i) => {
    let v = 0;
    LINKS.forEach((L, li) => {
      if (!L.to.includes(i) || !S.on(L.k)) return;
      const cur = li === LINKS.length - 1 || !S.on(LINKS[li + 1].k);
      v = Math.max(v, e(L.k, 18, 10) * (cur ? 1 : 0.35));
    });
    return v * fade;
  });
  const land = S.on('25.84s') ? clamp01((S.f - S.at('25.84s')) / 36) : 0;
  const gather = S.on('27.60s') ? clamp01((S.f - S.at('27.60s')) / 48) : 0;
  const edge = e('29.40s', 20);
  const CY = lerp(1080, 250, card);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: maps * (1 - away), transform: `translateY(${-away * 60}px)`}}>
        {AREAS.map((A, i) => (
          <div key={i} style={{position: 'absolute', left: 170 + i * 400, top: 150, width: 380, height: 480, borderRadius: 18, border: `2.5px solid ${rgba(C.gold, 0.4)}`, background: rgba(C.gold, 0.04)}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 16, textAlign: 'center', ...txt(34, 800, C.gold)}}>{A.name}</div>
          </div>
        ))}
        <Svg>
          {hang > 0 ? Array.from({length: 27}, (_, k) => {
            const p = cp(k + 1);
            return <line key={k} x1={p.x} y1={p.y} x2={p.x} y2={p.y + 48 * hang} stroke={rgba(C.gold, 0.3)} strokeWidth={2} opacity={fade} />;
          }) : null}
          {LINKS.map(L => {
            if (!S.on(L.k)) return null;
            const p = cp(L.n);
            const d = e(L.k, 22);
            const later = LINKS.indexOf(L) < LINKS.length - 1 && S.on(LINKS[LINKS.indexOf(L) + 1].k) ? 0.4 : 1;
            return L.to.map(i => {
              const tx = slotX(i), ty = BD.y;
              return <line key={L.n + '-' + i} x1={p.x} y1={p.y} x2={lerp(p.x, tx, d)} y2={lerp(p.y, ty, d)} stroke={C.gold} strokeWidth={3.5} opacity={fade * later} />;
            });
          })}
          {Array.from({length: 27}, (_, k) => {
            const n = k + 1;
            const p = cp(n);
            const L = LINKS.find(x => x.n === n);
            const g = L && S.on(L.k) ? e(L.k, 14) * fade : 0;
            return <ChipD key={n} x={p.x} y={p.y} n={n} r={26} glow={g} dim={L ? 0 : 0.35 * e('7.60s', 14) * fade} />;
          })}
        </Svg>
        <StatusBoard {...BD} fill={1} lit={lit} />
      </div>
      {card > 0 ? (
        <div style={{position: 'absolute', left: 360, top: CY, width: 1200, height: 470, borderRadius: 22, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `3px solid ${C.gold}`, opacity: Math.min(1, card * 1.5)}}>
          <div style={{position: 'absolute', left: 40, right: 40, top: 26, textAlign: 'center', ...txt(40, 700, C.text)}}>{QUESTION}</div>
          <svg width={1200} height={470} style={{position: 'absolute', left: 0, top: 0}}>
            <ProbeField x={90} y={150} w={1020} h={290} land={land} gather={gather} edge={edge} o={l('25.84s', 10)} seed="f33" />
          </svg>
        </div>
      ) : null}
      <Lab x={960} y={760} a="c" at="31.20s" s={36} w={700}><span style={{color: C.gold}}>→</span> better analysis tools</Lab>
      <Lab x={960} y={830} a="c" at="33.28s" s={36} w={700}><span style={{color: C.gold}}>→</span> knowing which information matters</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S12-2 · Hard, not hopeless: the board turned over to show what the V took for granted
const BACKS = ['complete specifications can be written', 'analysis tools exist', 'emergent behavior can be modeled', 'the relevant information can be known', 'experiments are reproducible', 'ground truth is available', 'communication can be modeled', "the system doesn't learn as it runs"];
const FL = ['s1', '5.56s', '7.12s', '9.48s', '11.60s', '13.68s', '15.44s', '18.00s'];
export const F34: React.FC = () => {
  const {S, e, l} = useP();
  const v = e('0.88s', 20);
  const back = e('20.96s', 14);
  const flip = FL.map(k => e(k, 14) * (1 - back));
  const tags: Tg[] = [];
  let j = 0;
  for (let n = 1; n <= 8; n++) for (const t of TAGS[n]) { const d = j++; tags.push({n, t, p: S.on('20.96s', 6 + d) ? S.sp('20.96s', 6 + d, {damping: 12, stiffness: 170}) : 0}); }
  const fork = e('22.88s', 18);
  const armL = e('25.60s', 18), armR = e('28.40s', 18);
  return (
    <>
      <Out k="s2">
        <Svg><DoubleV x={60} y={150} s={0.42} o={v} cross={0} tags={tags} labels={false} /></Svg>
        <Cap x={880} y={280} at="0.88s" s={36}>what the double-V quietly assumes</Cap>
        <StatusBoard x={60} y={500} w={1800} h={180} fs={24} o={v} fill={back} red={back} lit={Array.from({length: 8}, () => back * (1 - l('20.96s', 20, 20)))} flip={flip} back={BACKS} />
        <Lab x={960} y={730} a="c" at="20.96s" s={40} c={C.red} w={800}>autonomy breaks every one</Lab>
      </Out>
      {fork > 0 ? (
        <>
          <Panel x={410} y={250} w={1100} h={150} c={C.gold} o={fork} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
            <div style={{...txt(40, 700, C.text)}}>{QUESTION}</div>
          </Panel>
          <Svg>
            <line x1={960} y1={400} x2={960} y2={400 + 70 * fork} stroke={C.gold} strokeWidth={5} />
            {armL > 0 ? <path d={`M960,470 Q960,520 ${lerp(960, 620, armL)},${lerp(470, 590, armL)}`} fill="none" stroke={C.teal} strokeWidth={5} /> : null}
            {armR > 0 ? <path d={`M960,470 Q960,520 ${lerp(960, 1300, armR)},${lerp(470, 590, armR)}`} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
          </Svg>
        </>
      ) : null}
      <Lab x={620} y={610} a="c" at="25.60s" d={10} s={36} c={C.teal} w={700}>existing tools still apply</Lab>
      <Lab x={1300} y={610} a="c" at="28.40s" d={10} s={36} c={C.gold} w={700}>new tools needed</Lab>
      <Lab x={960} y={760} a="c" at="31.84s" s={56} c={C.gold} w={800}>a challenge</Lab>
      <Lab x={960} y={850} a="c" at="33.60s" s={44} c={C.green} w={700}>not an unsolvable one</Lab>
    </>
  );
};
