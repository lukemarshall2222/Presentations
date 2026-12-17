// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {C, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Microwave, CarI, PhoneI, Whale, SatI, HeartMon, Rack, MiniChip, lerp, clamp01, mix, bump, txt, words} from '../motifs';

const XS = [260, 540, 820, 1100, 1380, 1660];
const NAMES = ['microwave', 'car', 'phone', 'whale tag', 'satellite', 'heart monitor'];
const KEYS = ['0.28s', '1.36s', '2.32s', '4.40s', '5.36s', '6.48s'];
const icon = (i: number, x: number, y: number, s: number, c: string = C.slate) => [
  <Microwave key="0" x={x} y={y} s={s} c={c} />, <CarI key="1" x={x} y={y} s={s} c={c} />, <PhoneI key="2" x={x} y={y} s={s} c={c} />,
  <Whale key="3" x={x} y={y} s={s} c={c} />, <SatI key="4" x={x} y={y} s={s} c={c} />, <HeartMon key="5" x={x} y={y} s={s} c={c} />,
][i];

// S0-1: the same phone measured on two yardsticks
export const F01: React.FC = () => {
  const S = useS();
  const RY = 330;
  const blink = (k: string) => bump(S.lin(k, 14));
  const fadeSticks = 1 - S.ease('29.84s', 18);
  // left yardstick: ruled in server racks (one rack = 380 px); right: ruled in 8-bit chips (one chip = 22 px)
  const LX = 330, RX = 1590, BASE = 990;
  const ph = 120; // the phone's height, the same on both
  const pL = S.ease('15.60s', 26), pR = S.ease('20.96s', 26);
  const phoneL = {x: lerp(XS[2], LX + 70, pL), y: lerp(RY, BASE - ph / 2, pL)};
  const phoneR = {x: lerp(XS[2], RX - 70, pR), y: lerp(RY, BASE - ph / 2, pR)};
  const pulse = 1 + 0.12 * bump(S.lin('28.00s', 16));
  return (
    <>
      <Svg>
        {XS.map((x, i) => {
          const p = S.sp(KEYS[i]);
          if (!S.on(KEYS[i])) return null;
          return (
            <g key={i} opacity={Math.min(1, p * 1.5)}>
              {icon(i, x, RY - (1 - p) * 30, 1.5)}
              <Tx x={x} y={RY + 104} s={28} c={C.dim} w={600}>{NAMES[i]}</Tx>
              {S.on('10.24s', i * 2) ? <MiniChip x={x + 52} y={RY + 40} s={0.8} light={blink(`10.24s`) } o={S.lin('10.24s', 8, i * 2)} /> : null}
            </g>
          );
        })}
        {S.on('12.80s') ? <Tx x={960} y={250} s={110} c={rgba(C.dim, 0.75)} w={800} o={S.lin('12.80s', 10) * (1 - S.ease('14.08s', 14) * 0.6)}>?</Tx> : null}
        {/* left: the server view */}
        <g opacity={fadeSticks}>
          {S.on('15.60s') ? (
            <g opacity={S.lin('15.60s', 10)}>
              <Rack x={170} y={880} s={1.5} />
              <line x1={LX} y1={BASE} x2={LX} y2={BASE - 400} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
              {[0, 380].map(h => <line key={h} x1={LX - 18} y1={BASE - h} x2={LX + 18} y2={BASE - h} stroke={C.text} strokeWidth={4} />)}
              {[0.25, 0.5, 0.75].map(t => <line key={t} x1={LX - 9} y1={BASE - 380 * t} x2={LX + 9} y2={BASE - 380 * t} stroke={C.dim} strokeWidth={3} />)}
              <Rack x={LX - 52} y={BASE - 380} s={0.42} />
              <Tx x={LX + 26} y={BASE - 392} s={24} c={C.dim} a="start" w={600}>1 rack</Tx>
            </g>
          ) : null}
          {/* right: the eight-bit view */}
          {S.on('20.96s') ? (
            <g opacity={S.lin('20.96s', 10)}>
              <MiniChip x={1770} y={880} s={1.8} />
              <Tx x={1770} y={960} s={24} c={C.dim} w={700}>8-bit</Tx>
              <line x1={RX} y1={BASE} x2={RX} y2={BASE - 64} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map(k => <line key={k} x1={RX - 14} y1={BASE - k * 16} x2={RX + 14} y2={BASE - k * 16} stroke={k % 4 === 0 ? C.text : C.dim} strokeWidth={3} />)}
              <MiniChip x={RX + 40} y={BASE - 64} s={0.5} />
              <Tx x={RX + 20} y={BASE - 96} s={24} c={C.dim} a="start" w={600}>4 chips</Tx>
            </g>
          ) : null}
          {S.on('15.60s') ? <PhoneI x={phoneL.x} y={phoneL.y} h={ph} s={1} c={C.blue} /> : null}
          {S.on('20.96s') ? (
            <g>
              <PhoneI x={phoneR.x} y={phoneR.y} h={ph} s={1} c={C.blue} />
              {S.on('23.16s') ? <g opacity={S.lin('23.16s', 10)}>
                <rect x={phoneR.x - 34} y={phoneR.y - 22} width={68} height={40} rx={8} fill={C.violet} />
                <Tx x={phoneR.x} y={phoneR.y + 9} s={26} c={C.bg} w={800}>OS</Tx>
              </g> : null}
            </g>
          ) : null}
          {/* the phone's height against the right scale's top */}
          {S.on('22.0s') ? <line x1={RX - 130} y1={BASE - ph} x2={RX - 10} y2={BASE - ph} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={S.lin('22.0s', 10)} /> : null}
          {S.on('16.6s') ? <line x1={LX + 10} y1={BASE - ph} x2={LX + 130} y2={BASE - ph} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={S.lin('16.6s', 10)} /> : null}
        </g>
      </Svg>
      <div style={{position: 'absolute', inset: 0, opacity: fadeSticks}}>
        <Lb at="17.84s" x={480} y={820} s={44} c={C.blue} style={{transform: `scale(${pulse})`, transformOrigin: 'left center'}}>embedded</Lb>
        <Lb at="17.84s" x={480} y={878} s={26} c={C.dim} wt={600}>a sliver of one rack</Lb>
        <Lb at="24.68s" x={940} y={820} w={480} right s={44} c={C.gold} style={{transform: `scale(${pulse})`, transformOrigin: 'right center'}}>hardly embedded</Lb>
        <Lb at="24.68s" x={940} y={878} w={480} right s={26} c={C.dim} wt={600}>off the top of the scale</Lb>
        <Illus x={810} y={960} t="illustration" at="15.60s" />
      </div>
      <Lb at="31.36s" x={0} y={500} w={1920} center s={60} c={C.text} wt={800}>the job?</Lb>
    </>
  );
};

// S0-2: a general-purpose list under each object collapsing to one job; the title grows out of "purpose-built"
const DEF1 = ['An', 'embedded', 'system', 'is', 'a', 'computerized', 'system'];
const DEF2 = ['that', 'is', 'purpose-built', 'for', 'its', 'application.'];
const LIST = ['browse', 'edit', 'play', 'compile', 'chat', '…'];
const JOBS = ['heat food', 'track the whale', 'watch the heart'];
export const F02: React.FC = () => {
  const S = useS();
  // reveal times: each definition word on its recorded start
  const ws = words('F02').filter(w => w.s >= 3.6 && w.s <= 8.3);
  const tOf = (i: number) => (ws[i] ? `${ws[i].s.toFixed(2)}s` : '8.20s');
  const lift = S.ease('16.88s', 30);
  const defOut = S.ease('16.88s', 14);
  const collapse = S.ease('14.08s', 18);
  const blue = S.ease('14.48s', 12);
  const settle = S.ease('16.88s', 30);
  const OX = [480, 960, 1440];
  const word = (w: string, i: number) => {
    const k = tOf(i);
    const on = S.on(k);
    const pb = w === 'purpose-built';
    return (
      <span key={i} style={{display: 'inline-block', marginRight: 16, opacity: on ? (pb ? 1 - lift : 1) * Math.min(1, S.lin(k, 6) * 1.4) : 0, color: pb ? mix(C.text, C.blue, S.lin('6.80s', 8)) : C.text}}>{w}</span>
    );
  };
  // the lifted word: from its place in line 2 to the title
  const wx = lerp(735, 960, lift), wy = lerp(392, 360, lift), ws2 = lerp(1, 1.9, lift);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 270, width: 1920, textAlign: 'center', ...txt(56, 700), opacity: 1 - defOut}}>
        <div>{DEF1.map((w, i) => word(w, i))}</div>
        <div style={{marginTop: 8}}>{DEF2.map((w, i) => word(w, i + DEF1.length))}</div>
      </div>
      {S.on('16.88s') ? (
        <div style={{position: 'absolute', left: wx - 400, top: wy - 40, width: 800, textAlign: 'center', ...txt(56, 800, C.blue), transform: `scale(${ws2})`, opacity: 1 - S.lin('16.88s', 20, 12)}}>purpose-built</div>
      ) : null}
      {S.on('16.88s') ? (
        <div style={{position: 'absolute', left: 0, top: 300, width: 1920, textAlign: 'center', ...txt(110, 800, C.text), opacity: S.lin('16.88s', 16, 14), transform: `scale(${0.85 + 0.15 * S.ease('16.88s', 24, 14)})`}}>Made for One Job</div>
      ) : null}
      <Lb at="20.96s" x={0} y={450} w={1920} center s={38} c={C.dim} wt={600}>what makes this software hard to write</Lb>
      <Svg>
        {[0, 1, 2].map(i => {
          const k = ['9.32s', '10.24s', '11.32s'][i];
          if (!S.on(k)) return null;
          const p = S.sp(k);
          const x = OX[i];
          const y = lerp(560, 640, settle);
          const ic = i === 0 ? <Microwave x={x} y={y} s={1.3} /> : i === 1 ? <Whale x={x} y={y} s={1.3} /> : <HeartMon x={x} y={y} s={1.3} />;
          return <g key={i} opacity={Math.min(1, p * 1.5)}>{ic}</g>;
        })}
      </Svg>
      {[0, 1, 2].map(i => {
        const k = ['9.32s', '10.24s', '11.32s'][i];
        if (!S.on(k)) return null;
        const y0 = lerp(640, 720, settle);
        return (
          <div key={i} style={{position: 'absolute', left: OX[i] - 220, top: y0, width: 440, textAlign: 'center', opacity: S.lin(k, 10, 4)}}>
            {/* the general-purpose list, collapsing upward */}
            <div style={{height: lerp(300, 0, collapse), overflow: 'hidden', opacity: 1 - collapse}}>
              {LIST.map(t => <div key={t} style={{...txt(30, 500, C.dim), lineHeight: '50px'}}>{t}</div>)}
            </div>
            {collapse > 0 ? <div style={{...txt(36, 800, mix(C.dim, C.blue, blue)), opacity: collapse}}>{JOBS[i]}</div> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - S.ease('14.08s', 12)}}><Illus x={1660} y={960} t="illustration" at="9.32s" /></div>
      <div style={{position: 'absolute', inset: 0}}><Illus x={1660} y={960} t="for example" at="14.08s" /></div>
    </>
  );
};
