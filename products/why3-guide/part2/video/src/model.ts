// Every number shown on screen, computed here and asserted against the values printed by
// ../../check/part2-einstein.py, part2-maxsum.py and part2-invert.py (run 2026-12-15 with python3 -I).
const must = (ok: boolean, what: string) => { if (!ok) throw new Error(`model.ts: ${what}`); };
const eq = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// ---- Einstein's puzzle --------------------------------------------------------------------------
export const HOUSES = ['H1', 'H2', 'H3', 'H4', 'H5'];
export const TYPES: [string, string[]][] = [
  ['house', HOUSES],
  ['color', ['Blue', 'Green', 'Red', 'White', 'Yellow']],
  ['person', ['Dane', 'Englishman', 'German', 'Norwegian', 'Swede']],
  ['drink', ['Beer', 'Coffee', 'Milk', 'Tea', 'Water']],
  ['cigar', ['Blend', 'BlueMaster', 'Dunhill', 'PallMall', 'Prince']],
  ['pet', ['Birds', 'Cats', 'Dogs', 'Fish', 'Horse']],
];
/** The unique solution, house 1..5 (part2-einstein.py). */
export const SOLUTION: [string, string[]][] = [
  ['colour', ['Yellow', 'Blue', 'Red', 'Green', 'White']],
  ['person', ['Norwegian', 'Dane', 'Englishman', 'German', 'Swede']],
  ['drink', ['Water', 'Tea', 'Milk', 'Coffee', 'Beer']],
  ['cigar', ['Dunhill', 'Blend', 'PallMall', 'Prince', 'BlueMaster']],
  ['pet', ['Cats', 'Horse', 'Birds', 'Fish', 'Dogs']],
];
const sol = Object.fromEntries(SOLUTION);
// re-check every hint on the stated solution (leftof = immediately left)
{
  const at = (row: string, v: string) => sol[row].indexOf(v);
  const nb = (a: number, b: number) => Math.abs(a - b) === 1;
  const hints = [
    sol.colour[at('person', 'Englishman')] === 'Red',
    sol.pet[at('person', 'Swede')] === 'Dogs',
    sol.drink[at('person', 'Dane')] === 'Tea',
    at('colour', 'Green') + 1 === at('colour', 'White'),
    sol.drink[at('colour', 'Green')] === 'Coffee',
    sol.pet[at('cigar', 'PallMall')] === 'Birds',
    sol.cigar[at('colour', 'Yellow')] === 'Dunhill',
    sol.drink[2] === 'Milk',
    at('person', 'Norwegian') === 0,
    nb(at('cigar', 'Blend'), at('pet', 'Cats')),
    nb(at('pet', 'Horse'), at('cigar', 'Dunhill')),
    sol.drink[at('cigar', 'BlueMaster')] === 'Beer',
    sol.cigar[at('person', 'German')] === 'Prince',
    nb(at('person', 'Norwegian'), at('colour', 'Blue')),
    nb(at('cigar', 'Blend'), at('drink', 'Water')),
  ];
  must(hints.length === 15 && hints.every(Boolean), 'solution breaks a hint');
  must(sol.person[at('pet', 'Fish')] === 'German' && at('pet', 'Fish') === 3, 'fish owner');
}
export const HINTS = [
  'The Englishman lives in a red house',
  'The Swede has dogs',
  'The Dane drinks tea',
  'The green house is on the left of the white one',
  "The green house's owner drinks coffee",
  'The person who smokes Pall Mall has birds',
  "The yellow house's owner smokes Dunhill",
  'In the house in the center lives someone who drinks milk',
  'The Norwegian lives in the first house',
  'The man who smokes Blends lives next to the one who has cats',
  'The man who owns a horse lives next to the one who smokes Dunhills',
  'The man who smokes Blue Masters drinks beer',
  'The German smokes Prince',
  'The Norwegian lives next to the blue house',
  'The man who smokes Blends has a neighbour who drinks water',
];
/** leftof as the predicate defines it: (H1,H2), (H2,H3), (H3,H4), (H4,H5). */
export const LEFTOF: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4]];
export const WILDCARD = 25 - LEFTOF.length;
must(WILDCARD === 21, 'wildcard count');
export const SPACE = 120 ** 5;
must(SPACE === 24_883_200_000, 'search space');
export const SPACE_TXT = '24,883,200,000';
must(SPACE.toLocaleString('en-US') === SPACE_TXT, 'space text');
export const LOOSE_SOLUTIONS = 7; // part2-einstein.py: hint 4 read as "anywhere to the left"

// ---- max_sum --------------------------------------------------------------------------------------
export const MS_A = [3, 7, 2, 5];
/** Loop-head states (i, sum, max) of the program as written. */
export const maxSumTrace = (a: number[]) => {
  let sum = 0, max = 0;
  const out: [number, number, number][] = [[0, 0, 0]];
  a.forEach((v, i) => { if (max < v) max = v; sum += v; out.push([i + 1, sum, max]); });
  return out;
};
export const MS_TRACE = maxSumTrace(MS_A);
must(eq(MS_TRACE, [[0, 0, 0], [1, 3, 3], [2, 10, 7], [3, 12, 7], [4, 17, 7]]), 'max_sum trace vs part2-maxsum.py');
MS_TRACE.forEach(([i, s, m]) => must(s <= i * m, 'invariant on trace'));
export const MS_SUM = 17, MS_MAX = 7, MS_CAP = 28;
must(MS_TRACE[4][1] === MS_SUM && MS_TRACE[4][2] === MS_MAX && 4 * MS_MAX === MS_CAP, 'max_sum result');
/** The unused precondition: an array with negatives still satisfies the postcondition. */
export const NEG_A = [-4, 6, -1, 3];
export const NEG_TRACE = maxSumTrace(NEG_A);
export const NEG_SUM = NEG_TRACE[4][1], NEG_MAX = NEG_TRACE[4][2];
must(NEG_SUM === 4 && NEG_MAX === 6 && NEG_SUM <= 4 * NEG_MAX && 4 * NEG_MAX === 24, 'negative example');
must(eq(NEG_TRACE.map(t => t[2]), [0, 0, 6, 6, 6]), 'collar heights');

// ---- inverting an injection --------------------------------------------------------------------------
export const invert = (a: number[]) => { const b: (number | null)[] = a.map(() => null); a.forEach((v, i) => { b[v] = i; }); return b; };
export const INV5 = [3, 0, 4, 1, 2];
export const INV5_B = invert(INV5);
must(eq(INV5_B, [1, 3, 4, 0, 2]), 'five-cell inversion');
export const PZ_A = [2, 0, 3, 1];
export const PZ_B = invert(PZ_A);
must(eq(PZ_B, [1, 3, 0, 2]), 'pause example vs part2-invert.py');
PZ_A.forEach((v, i) => must(PZ_B[v] === i, 'b[a[i]] = i'));
export const injective = (a: number[]) => new Set(a).size === a.length;
export const surjective = (a: number[]) => a.every((_, i) => a.includes(i));
export const inRange = (a: number[]) => a.every(v => v >= 0 && v < a.length);
export const BAD_A = [0, 0, 3, 1];
must(injective(PZ_A) && surjective(PZ_A) && inRange(PZ_A), 'good scorecard');
must(!injective(BAD_A) && !surjective(BAD_A) && inRange(BAD_A), 'bad scorecard');
// a = [0, 0]: the second write lands on b[0]; b[1] is never written
{
  const b = invert([0, 0]);
  must(b[0] === 1 && b[1] === null, 'non-injective example');
}
