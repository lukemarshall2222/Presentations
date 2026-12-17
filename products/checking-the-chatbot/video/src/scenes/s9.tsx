// Scenes for section 9: Outro (S9-1)
import React from 'react';
import {C, rgba, useS, Svg, H} from '../kit';
import {Lb, Tx, Grid, Courier, Solver, Bridge, bridgeAt, Hand, Mark, Slot, ChatWin, Bubble, txt, lerp, clamp01} from '../motifs';

// the bot's new reply, word by word as said
const REPLY: [string, number][] = [['Yes.', 4.4], ['Buy', 5.28], ['15', 5.68], ['credits,', 6.16], ['and', 6.76], ["you'll", 6.88], ['pay', 7.12], ['about', 7.28], ['$35.34.', 7.68]];
const SQ5 = 170, X5 = 960 - 2.5 * SQ5, Y5 = 560;

export const F37: React.FC = () => {
  const S = useS();
  const win = S.ease('0.56s', 18);
  const typing = S.on('3.52s') && !S.on('4.40s');
  const blink = typing ? (Math.floor((S.f - S.at('3.52s')) / 8) % 2 === 0 ? 1 : 0.2) : 0;
  // the work shown, drawn together and shrunk into the five squares
  const gather = S.ease('20.90s', 34);
  const five = S.ease('21.80s', 26);
  const sc = lerp(1, 0.3, gather), wo = 1 - S.lin('21.40s', 20);
  const wrap: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: `960px ${Y5 + SQ5 / 2}px`, opacity: wo};
  const B = {x1: 1380, y1: 560, x2: 1840, y2: 560};
  return (
    <>
      {wo > 0 ? <div style={wrap}>
        <H color={C.green}>Valid, with its work shown</H>
        {S.on('0.56s') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: win, transform: `translateX(${(1 - win) * -40}px)`}}>
          <ChatWin x={80} y={240} w={900} h={580}>
            <div style={{position: 'absolute', right: 30, top: 30, width: 640, textAlign: 'right'}}>
              <Bubble who="visitor" s={34} w={640} style={{textAlign: 'left'}}>I'm a senior, it's the low season, and I have $35.40. Can I get in?</Bubble>
            </div>
            {S.on('3.52s') ? <div style={{position: 'absolute', left: 30, top: 250, width: 820}}>
              <Bubble who="bot" s={40} w={820} c={C.paper}>
                {typing ? <span style={{display: 'inline-block', width: 4, height: 44, background: C.paper, opacity: blink, verticalAlign: 'middle'}} /> : REPLY.map(([w, t], i) => (
                  <span key={i} style={{color: C.paper, opacity: S.on(`${t.toFixed(2)}s`) ? S.lin(`${t.toFixed(2)}s`, 5) : 0}}>{w}{i < REPLY.length - 1 ? ' ' : ''}</span>
                ))}
              </Bubble>
            </div> : null}
          </ChatWin>
        </div> : null}
        {/* the two scenario cards slide into the bot */}
        {[0, 1].map(i => {
          if (!S.on('2.24s', i * 4) || S.on('3.60s')) return null;
          const p = S.ease('2.24s', 24, 12 + i * 3);
          return (
            <div key={i} style={{position: 'absolute', left: lerp(1120, 150, p), top: lerp(330 + i * 110, 520, p), transform: `scale(${lerp(1, 0.3, p)})`, transformOrigin: 'top left', opacity: S.lin('2.24s', 6, i * 3) * (1 - clamp01((p - 0.7) / 0.3)),
              padding: '12px 20px', borderRadius: 12, border: `2.5px solid ${i ? C.green : C.red}`, background: C.panel2, ...txt(26, 600, C.text, true)}}>
              {i ? 'creditUnit = 3 · entry = true' : 'creditUnit = 0 · entry = false'}
            </div>
          );
        })}
        <Svg>
          {/* VALID (5) inks green beside the reply */}
          {S.on('9.68s') ? <Slot x={1060} y={250} k="VALID" q={60} ink={S.lin('9.68s', 14)} /> : null}
          {/* the pieces return, one per phrase */}
          {S.on('14.32s') ? <g opacity={S.lin('14.32s', 10)}>
            <Grid x={1060} y={470} q={34} ink={1} nums={false} sw={2.5} />
          </g> : null}
          {S.on('15.60s') ? <Hand x={lerp(1420, 1330, S.ease('15.60s', 16))} y={lerp(800, 690, S.ease('15.60s', 16))} s={0.7} o={S.lin('15.60s', 6) * (1 - S.lin('17.00s', 8))} /> : null}
          {S.on('16.24s') ? <Mark x={1330} y={650} ok s={0.8} c={C.you} p={S.ease('16.24s', 10)} /> : null}
          {S.on('18.24s') ? <g opacity={S.lin('18.24s', 8)}>
            <Bridge {...B} p={S.ease('18.24s', 14)} sag={36} />
            {[0.25, 0.5, 0.75].map((t, i) => {
              const q = bridgeAt(B.x1, B.y1, B.x2, B.y2, t, 0, 36);
              return <Courier key={i} x={q.x} y={q.y - 20} s={0.85} o={S.lin('18.24s', 8, 6 + i * 4)} />;
            })}
          </g> : null}
          {S.on('20.00s') ? <Solver x={1610} y={760} w={240} h={110} light={S.ease('20.40s', 10)} o={S.lin('20.00s', 8)} /> : null}
        </Svg>
        {S.on('9.68s') ? <div style={{position: 'absolute', left: 1060, top: 326, width: 360, opacity: S.lin('9.68s', 10, 10), transform: `scaleY(${S.ease('9.68s', 14, 10)})`, transformOrigin: 'top', padding: '10px 18px', boxSizing: 'border-box', border: `2.5px solid ${rgba(C.green, 0.7)}`, borderTop: 'none', borderRadius: '0 0 12px 12px', background: rgba(C.green, 0.08)}}>
          <div style={{...txt(28, 700, C.green)}}>the rules used</div>
        </div> : null}
      </div> : null}
      {/* the five squares (callback) */}
      {five > 0 ? <Svg>
        <g opacity={five}>
          {[0, 1, 2, 3, 4].map(i => <rect key={i} x={X5 + i * SQ5} y={Y5} width={SQ5} height={SQ5} fill={rgba(C.blue, 0.05)} stroke={C.blue} strokeWidth={4} />)}
          <Tx x={X5 + 5 * SQ5 + 20} y={Y5 + SQ5 / 2 + 14} s={40} c={C.dim} w={500} a="start" mono>(5)</Tx>
          <Grid x={X5 + 22} y={Y5 + 22} q={18} ink={1} nums={false} sw={1.5} />
          {[0, 1, 2].map(i => <Courier key={i} x={X5 + SQ5 + 45 + i * 40} y={Y5 + SQ5 / 2 + 8} s={0.7} slip={false} />)}
          <Tx x={X5 + 2.5 * SQ5} y={Y5 + SQ5 / 2 + 10} s={26} c={C.text} w={700} mono>M∧P⊨C</Tx>
          <Solver x={X5 + 3.5 * SQ5} y={Y5 + SQ5 / 2} w={120} h={76} light={1} label="" />
          <Mark x={X5 + 4.5 * SQ5} y={Y5 + SQ5 / 2} ok s={1.2} c={C.green} />
        </g>
      </Svg> : null}
      <Lb at="23.40s" x={0} y={300} w={1920} center s={88} c={C.text} wt={800}>Checking the Chatbot</Lb>
    </>
  );
};
