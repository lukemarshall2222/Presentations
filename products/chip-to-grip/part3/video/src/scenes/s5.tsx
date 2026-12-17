// Scenes for section 5: The usual chips (S5-1)
import React from 'react';
import {C, MONO, rgba, useS, In} from '../kit';
import {txt, Rover, R} from '../motifs';

type Item = {at: string; el: React.ReactNode};
const Tag: React.FC<{c?: string; children?: React.ReactNode}> = ({c = C.blue, children}) => (
  <span style={{display: 'inline-block', padding: '4px 14px', borderRadius: 999, border: `2px solid ${c}`, background: rgba(c, 0.15), ...txt(26, 800, c), marginRight: 10, marginBottom: 10}}>{children}</span>
);
export const F15: React.FC = () => {
  const S = useS();
  const W = 400, GAP = 40, X0 = 100, Y0 = 150, HH = 780;
  const cards: {title: Item[]; body: Item[]; gauge: {at: string; lo: number; hi: number; at2?: string}; foot?: Item}[] = [
    {title: [{at: '4.00s', el: <div style={txt(56, 800, C.text)}>8051</div>}],
      body: [{at: '6.08s', el: <div style={txt(32, 700, C.text)}>Intel</div>}, {at: '6.72s', el: <div style={txt(32, 700, C.dim)}>1980</div>},
        {at: '8.64s', el: <Tag c={C.orange}>CISC</Tag>}, {at: '10.32s', el: <div style={txt(30, 600, C.text)}>still taught</div>}, {at: '12.32s', el: <div style={txt(30, 600, C.text)}>made by many</div>}],
      gauge: {at: '8.08s', lo: 0, hi: 8}},
    {title: [{at: '13.52s', el: <div style={txt(56, 800, C.text)}>PIC <span style={txt(28, 600, C.dim)}>"pick"</span></div>}],
      body: [{at: '16.72s', el: <div style={{...txt(30, 700, C.text), whiteSpace: 'normal'}}>General Instrument, 1970s</div>}, {at: '20.00s', el: <div style={txt(30, 700, C.text)}>→ Microchip</div>},
        {at: '21.44s', el: <div><Tag>RISC</Tag>{S.on('22.36s') ? <Tag c={C.teal}>Harvard</Tag> : null}</div>},
        {at: '26.72s', el: <div><Tag c={C.slate}>PWM</Tag>{S.on('27.84s') ? <Tag c={C.slate}>ADC</Tag> : null}{S.on('28.96s') ? <Tag c={C.slate}>serial</Tag> : null}</div>}],
      gauge: {at: '23.76s', lo: 8, hi: 32, at2: '24.32s'}},
    {title: [{at: '30.48s', el: <div style={txt(56, 800, C.text)}>AVR</div>}],
      body: [{at: '32.00s', el: <div><Tag>RISC</Tag>{S.on('32.56s') ? <Tag c={C.teal}>Harvard</Tag> : null}</div>}, {at: '34.08s', el: <div style={txt(32, 700, C.text)}>ATmega</div>}],
      gauge: {at: '30.48s', lo: 0, hi: 8},
      foot: {at: '36.08s', el: <div><svg width={220} height={110}><rect x={4} y={10} width={200} height={92} rx={10} fill="none" stroke={R.grey} strokeWidth={4} />{Array.from({length: 8}, (_, i) => <rect key={i} x={30 + i * 20} y={20} width={12} height={12} fill={R.grey} />)}<rect x={70} y={50} width={80} height={36} rx={4} fill="none" stroke={C.blue} strokeWidth={3} /></svg><div style={txt(28, 700, C.dim)}>Arduino Uno</div></div>}},
    {title: [{at: '39.36s', el: <div style={{...txt(48, 800, C.text)}}>ARM Cortex-M</div>}],
      body: [{at: '41.76s', el: <div style={txt(32, 700, C.text)}>e.g. STM32</div>}],
      gauge: {at: '38.20s', lo: 0, hi: 32},
      foot: {at: '44.20s', el: <div><svg width={200} height={130}><g transform="translate(10,6)"><Rover x={0} y={0} s={1.1} /></g></svg><div style={txt(28, 700, C.dim)}>today's robots</div></div>}},
  ];
  const gx = (v: number) => (v / 32) * (W - 80);
  return (
    <>
      {cards.map((cd, i) => {
        const x = X0 + i * (W + GAP);
        const g = cd.gauge;
        const gp = S.on(g.at) ? S.ease(g.at, 16) : 0;
        const hi = g.at2 ? (S.on(g.at2) ? g.lo + (g.hi - g.lo) * S.ease(g.at2, 14) : g.lo + 0.6) : g.lo + (g.hi - g.lo) * gp;
        const lo = g.lo;
        return (
          <In key={i} at="0.40s" d={i * 4} x={x} y={Y0} w={W} from="up">
            <div style={{boxSizing: 'border-box', height: HH, borderRadius: 22, background: C.panel2, border: `2px solid ${C.line}`, borderTop: `6px solid ${C.blue}`, padding: '24px 28px', position: 'relative'}}>
              {cd.title.map((t, j) => S.on(t.at) ? <div key={j} style={{opacity: S.lin(t.at, 8)}}>{t.el}</div> : null)}
              <div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12}}>
                {cd.body.map((b, j) => S.on(b.at) ? <div key={j} style={{opacity: S.lin(b.at, 8), transform: `translateY(${(1 - S.ease(b.at, 10)) * 14}px)`}}>{b.el}</div> : null)}
              </div>
              {cd.foot && S.on(cd.foot.at) ? <div style={{position: 'absolute', left: 28, top: 440, opacity: S.lin(cd.foot.at, 10)}}>{cd.foot.el}</div> : null}
              {/* the width gauge */}
              <div style={{position: 'absolute', left: 40, right: 40, bottom: 40, height: 80}}>
                <svg width={W - 80} height={80} style={{overflow: 'visible'}}>
                  <rect x={0} y={10} width={W - 80} height={24} rx={6} fill="#1a1e26" stroke="#5a6274" strokeWidth={2} />
                  {(gp > 0 || (g.at2 && S.on(g.at))) ? <rect x={gx(lo)} y={10} width={Math.max(0, gx(hi) - gx(lo))} height={24} rx={6} fill={C.blue} opacity={S.on(g.at) ? 1 : 0} /> : null}
                  {[8, 16, 32].map(v => (
                    <g key={v}>
                      <line x1={gx(v)} y1={4} x2={gx(v)} y2={40} stroke="#c9ced8" strokeWidth={2} />
                      <text x={gx(v)} y={70} fill={C.dim} fontSize={24} fontWeight={700} textAnchor={v === 32 ? 'end' : 'middle'} fontFamily={MONO}>{v}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </In>
        );
      })}
    </>
  );
};
