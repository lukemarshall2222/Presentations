// Study figures, exactly as the source states them, and sums derived from them.
// Plain JS so tools/values-check.mjs can import it under Node.
export const FACES = {people: 40, per: 10, images: 400, train: 200, perPerson: 5, aug: 1400, errs: [
  {t: 'raw images', v: 5.5}, {t: 'heavier preprocessing', v: 3.7}, {t: 'shifted and zoomed copies', v: 1.5}, {t: 'best other method', v: 2.7, other: true},
]};
export const USPS = {total: 9298, train: 7291, test: 2007, side: 16};
export const NIST = {train: 60000, test: 10000};
export const GENES = {probes: 97802, samples: 30, colon: {tumour: 40, normal: 22, wrong: 6}, leuk: {train: 38, test: 34, voteRight: 29, voteDeclined: 5, svmLo: 30, svmHi: 32}};
export const SCALE = {qp: 'thousands', lp: 'tens to hundreds of thousands', points: 16000, lsvmLines: 11, big: 60_000_000, dims: 34};
export const PAUSE3 = {small: {n: 100, m: 1_000_000}, big: {n: 1_000_000, m: 100}};

// derived
export const FACES_TOTAL = FACES.people * FACES.per;                 // 400
export const FACES_PER = FACES.train / FACES.people;                 // 5
export const USPS_SUM = USPS.train + USPS.test;                      // 9,298
export const COLON_N = GENES.colon.tumour + GENES.colon.normal;      // 62
export const SCALE_ENTRIES = SCALE.points * SCALE.points;            // 256,000,000
export const PAUSE3_SMALL = PAUSE3.small.n ** 2;                     // 10,000
export const PAUSE3_BIG = PAUSE3.big.n ** 2;                         // 10^12
export const PIXELS = USPS.side * USPS.side;                         // 256
