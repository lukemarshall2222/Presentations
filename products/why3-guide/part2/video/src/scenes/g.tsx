// Chapter 4: close (S0401), and the thumbnail's picture.
import React from 'react';
import {C, FONT, H, rgba, useS} from '../kit';
import {Postcard, PostcardChip, CARD_X, CARD_Y, CARD_H, CARD_W} from './_m';

const TAGS: [string, string, boolean?][][] = [
  [['clone', 'puzzle'], ['axioms', 'puzzle'], ['one solution', 'puzzle']],
  [['contract', 'modules'], ['invariant', 'modules']],
  [['lemma', 'lemma'], ['invariant', 'lemma'], ['says less than the task', 'lemma', true]],
];
const FLIP = ['puzzle', 'modules', 'lemma'];
export const S0401: React.FC = () => {
  const S = useS();
  const dark = S.lin('read', 40, 20);
  return (
    <>
      <H color={C.gold}>Two kinds of file, three proofs</H>
      {[0, 1, 2].map(i => <Postcard key={i} i={i} swing={S.sp(0, i * 5, {damping: 8, stiffness: 100})} status="proved" kind={1} />)}
      {[0, 1, 2].map(i => <PostcardChip key={i} i={i} status="proved" from="pending" at={FLIP[i]} />)}
      {TAGS.map((tags, i) => (
        <div key={i} style={{position: 'absolute', left: CARD_X[i], top: CARD_Y + CARD_H + 110, width: CARD_W, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center'}}>
          {tags.map(([t, cue, faint], k) => {
            const d = 10 + k * 8;
            if (!S.on(cue, d)) return null;
            const p = S.sp(cue, d);
            return (
              <span key={t} style={{opacity: Math.min(1, p * 1.5) * (faint ? 0.6 : 1), transform: `translateY(${(1 - p) * 20}px)`, padding: '5px 14px', borderRadius: 999, fontFamily: FONT, fontSize: 26, fontWeight: 700,
                color: faint ? C.dim : C.teal, border: `2px ${faint ? 'dashed' : 'solid'} ${faint ? C.dim : rgba(C.teal, 0.7)}`, background: faint ? undefined : rgba(C.teal, 0.12), whiteSpace: 'nowrap'}}>{t}</span>
            );
          })}
        </div>
      ))}
      <div style={{position: 'absolute', inset: 0, background: '#000', opacity: 0.55 * dark}} />
    </>
  );
};
