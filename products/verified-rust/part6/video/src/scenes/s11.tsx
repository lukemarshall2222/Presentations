// Scenes for section 11: Outro
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tx, MiniKey, KeyGlyph, Envelope, Strongbox, mono, txt, lerp, TEAL, GOLD, LIL} from '../motifs';

/** One recap line: a coloured rule on the left and wrapped text. */
const Recap: React.FC<{y: number; c: string; o: number; children: React.ReactNode}> = ({y, c, o, children}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: 1000, top: y + 20 * (1 - o), width: 820, opacity: o, display: 'flex', gap: 18}}>
    <div style={{width: 6, borderRadius: 3, background: c, flexShrink: 0}} />
    <div style={{...txt(28, 600, C.text), lineHeight: 1.35}}>{children}</div>
  </div>
);
/** Animation S11-1: a key ring collects the video's objects as the recap is said: the vault plate #1, the token with
    its two arrows, the gold strongbox with three tiny keys, the envelope folding into a gold line; the ring turns the
    plate's engraving to the front, the engraving is lit once, and the end title fades in under it. */
export const F32: React.FC = () => {
  const S = useS();
  const RX = 500, RY = 300, R = 70;
  const s5 = S.on('s5');
  const front = s5 ? S.ease('40.1s', 30) : 0;
  const lit = S.on('42.2s') ? S.lin('42.2s', 36) : 0;
  const titleO = S.lin('44.5s', 20);
  const hang = (k: string) => S.sp(k, 0, {damping: 9, stiffness: 120});
  const others = 1 - 0.65 * front;
  // the plate's hanging point moves to the front centre as the ring turns
  const tagX = 170, tagY = 450;
  const flatten = S.ease('39.0s', 20);
  const strings: [number, number, number][] = [
    [tagX + 150, tagY, S.on('2.2s') ? 1 : 0],
    [440, 600, S.on('10.9s') ? others : 0],
    [675, 440, S.on('20.9s') ? others : 0],
    [865, 520, S.on('32.4s') ? others : 0],
  ];
  return (
    <>
      <H color={LIL}>To sum up</H>
      {/* the ring and its strings */}
      <Svg>
        {strings.map(([x, y, o], i) => o > 0 ? <line key={i} x1={RX + R * 0.6 * Math.sign(x - RX)} y1={RY + R * 0.8} x2={x} y2={y} stroke={rgba(C.slate, 0.8)} strokeWidth={3} opacity={o} /> : null)}
        <circle cx={RX} cy={RY} r={R} fill="none" stroke="#c9a86a" strokeWidth={10} transform={`rotate(${-30 * front} ${RX} ${RY})`} />
        <circle cx={RX} cy={RY} r={R} fill="none" stroke="#f3dfae" strokeWidth={2} strokeDasharray="40 400" transform={`rotate(${-30 + 120 * front} ${RX} ${RY})`} />
      </Svg>
      {/* 1: the vault's plate #1 with its engraved rule */}
      {S.on('2.2s') ? (
        <div style={{position: 'absolute', left: tagX, top: tagY - 30 * (1 - hang('2.2s')), width: 300, padding: '10px 14px', boxSizing: 'border-box', borderRadius: 12, background: 'linear-gradient(180deg, #6f6a7d, #4d4a59)', border: `3px solid ${LIL}`, transform: `scale(${1 + 0.15 * front})`, transformOrigin: '50% 0%'}}>
          <div style={{...mono(26, C.text, 800), textAlign: 'center'}}>#1</div>
          <div style={{position: 'relative', ...mono(24, '#d7ccff', 700), textAlign: 'center', textShadow: '0 2px 0 rgba(0,0,0,0.6)'}}>
            v == 5 || v == 13
            {lit > 0 && lit < 1 ? <div style={{position: 'absolute', top: 0, bottom: 0, left: `${lit * 100 - 12}%`, width: '24%', background: `linear-gradient(90deg, transparent, ${rgba(GOLD, 0.6)}, transparent)`}} /> : null}
          </div>
        </div>
      ) : null}
      {/* 2: the token: an address arrow and a key card, travelling separately */}
      {S.on('10.9s') ? (
        <div style={{position: 'absolute', left: 340, top: 600 - 30 * (1 - hang('10.9s')), width: 200, height: 120, opacity: others}}>
          <svg width={200} height={120} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={10} y1={30} x2={180} y2={30} stroke={C.slate} strokeWidth={4} /><polygon points="180,22 196,30 180,38" fill={C.slate} />
            <line x1={10} y1={90} x2={180} y2={90} stroke={TEAL} strokeWidth={4} /><polygon points="180,82 196,90 180,98" fill={TEAL} />
          </svg>
          <div style={{position: 'absolute', left: 20, top: 2, ...mono(22, C.text, 700), background: C.bg, padding: '0 4px'}}>PCell</div>
          <div style={{position: 'absolute', left: 60, top: 70, background: C.bg, padding: '0 4px'}}><KeyGlyph s={34} /></div>
        </div>
      ) : null}
      {/* 3: the gold strongbox; three tiny keys clip on */}
      {S.on('20.9s') ? (
        <div style={{position: 'absolute', left: 0, top: -30 * (1 - hang('20.9s')), opacity: others}}>
          <Strongbox x={600} y={440} w={150} h={104} edge={GOLD} />
          {[0, 1, 2].map(i => S.on('31.0s', i * 4) ? <div key={i} style={{position: 'absolute', left: 598 + i * 52, top: 556 + 20 * (1 - S.sp('31.0s', i * 4))}}><KeyGlyph s={26} /></div> : null)}
        </div>
      ) : null}
      {/* 4: the envelope, folding flat into a short gold line */}
      {S.on('32.4s') ? (
        <div style={{position: 'absolute', left: 0, top: -30 * (1 - hang('32.4s')), opacity: others}}>
          {flatten < 1 ? <Envelope x={800} y={520} s={0.6} label="" flat={flatten} o={1 - flatten * 0.8} /> : null}
          {S.on('39.0s') ? <div style={{position: 'absolute', left: 820, top: 570, width: 90 * flatten, height: 8, borderRadius: 4, background: GOLD, boxShadow: `0 0 14px ${GOLD}`}} /> : null}
        </div>
      ) : null}
      {/* the recap */}
      <Recap y={250} c={LIL} o={S.lin('2.2s', 14)}>A cell is its identity: through a shared reference, its contents may be anything its invariant allows.</Recap>
      <Recap y={420} c={TEAL} o={S.lin('10.9s', 14)}>The data and the right to touch it travel separately: a PCell or PPtr is an address; a tracked PointsTo token holds the permission and the contents.</Recap>
      <Recap y={630} c={C.slate} o={S.lin('20.9s', 14)}>Share a key by locking it in an invariant: local for one thread, atomic for many, opened for one atomic step. VerusSync splits a protocol into keys.</Recap>
      <Recap y={840} c={GOLD} o={S.lin('32.4s', 14)}>Logical atomicity: many steps promise one linearization point, through an atomic update that commits once.</Recap>
      {/* the end title */}
      {titleO > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 820, width: 800, textAlign: 'center', opacity: titleO}}>
          <div style={txt(60, 800, C.text)}>Ownership You Can't See</div>
        </div>
      ) : null}
      <Illus x={100} y={975} at="2.2s" />
    </>
  );
};
