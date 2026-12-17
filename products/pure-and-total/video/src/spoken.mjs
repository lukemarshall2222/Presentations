// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Creusot -> Creu-zoh, Pearlite -> Purl-ite, Seq -> seek. tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bpearlite!/g, 'the Purl-ite macro'],
  [/\bproof_assert!/g, 'proof assert'], [/\bsnapshot!/g, 'snapshot'],
  [/\ball_ones\b/g, 'all-ones'], [/\blogic_add\b/g, 'logic-add'], [/\badd_one\b/g, 'add-one'], [/\bmake_ones\b/g, 'make-ones'],
  [/\badds_one_closed\b/g, 'adds-one-closed'], [/\badds_one_open\b/g, 'adds-one-open'], [/\badds_one_bare\b/g, 'adds-one-bare'],
  [/\bgenerate_int\b/g, 'generate-int'], [/\bvariant_int\b/g, 'variant-int'], [/\bnum_of_pos\b/g, 'num-of-pos'],
  [/\badd_gt_zero\b/g, 'add G T zero'], [/\bj-i\b/g, 'j minus i'],
  [/\bfalso\b/g, 'falso'],
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'], [/\bPearlite's\b/g, "Purl-ite's"], [/\bPearlite\b/g, 'Purl-ite'],
  [/\bSeq\b/g, 'seek'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
