// Every value shown in Every Case Covered, computed by small models of the checked Rust programs
// (products/one-of-these/check, rustc/cargo 1.98.1). A scene that shows a value imports it from here;
// the asserts at the bottom compare each model with the outputs the real programs printed.

type Coin = {k: 'Penny' | 'Nickel' | 'Dime' | 'Quarter'; state?: 'Alabama' | 'Alaska'};
const P: Coin = {k: 'Penny'}, N: Coin = {k: 'Nickel'}, D: Coin = {k: 'Dime'};
const Q = (state: 'Alabama' | 'Alaska'): Coin => ({k: 'Quarter', state});

/** value_in_cents with the penny and quarter blocks; returns [cents, printed lines]. */
export function valueInCents(c: Coin): [number, string[]] {
  switch (c.k) {
    case 'Penny': return [1, ['Lucky penny!']];
    case 'Nickel': return [5, []];
    case 'Dime': return [10, []];
    case 'Quarter': return [25, [`State quarter from ${c.state}!`]];
  }
}
const run = [P, N, D, Q('Alaska')].map(valueInCents);
export const COIN_LINES = [...run.flatMap(r => r[1]), `total = ${run.reduce((a, r) => a + r[0], 0)}`];
export const COIN_CENTS = run.map(r => r[0]);             // [1, 5, 10, 25]
export const DIME_CENTS = valueInCents(D)[0];             // 10

/** plus_one: the match on Option<i32>, giving [result, arm index]. */
export function plusOne(x: number | null): [number | null, number] {
  return x === null ? [null, 0] : [x + 1, 1];
}
const show = (v: number | null) => (v === null ? 'None' : `Some(${v})`);
export const PLUS_ONE_LINE = `${show(plusOne(5)[0])} ${show(plusOne(null)[0])}`; // "Some(6) None"
export const PLUS_ONE_NONE_ARM = plusOne(null)[1];                                // 0

/** The dice match: arms tried in order. */
export function dice(roll: number, catchAllFirst = false): {arm: string; line?: string} {
  const arms = catchAllFirst ? ['other', '3', '7'] : ['3', '7', 'other'];
  for (const a of arms) {
    if (a === 'other') return {arm: 'other', line: `move ${roll} spaces`};
    if (+a === roll) return {arm: a};
  }
  throw new Error('non-exhaustive');
}
export const DICE_LINE = dice(9).line!;                    // "move 9 spaces"
export const UNREACHABLE_ARMS = [3, 7].filter(v => dice(v, true).arm === 'other').length; // 2: both unreachable

export const CONFIG_LINE = 'The maximum is configured to be ' + 3;

/** if let … else over five coins (for example): announce quarters, count the rest. */
const FIVE = [P, Q('Alaska'), D, N, Q('Alabama')];
export const COUNT_LINES = (() => {
  const out: string[] = []; let count = 0;
  for (const c of FIVE) { if (c.k === 'Quarter') out.push(`State quarter from ${c.state}!`); else count += 1; }
  return [...out, `non-quarters: ${count}`];
})();
export const FIVE_COINS = FIVE.map(c => (c.k === 'Quarter' ? c.state! : c.k));

/** existed_in and describe_state_quarter (the let…else version). */
export const ADMITTED = {Alabama: 1819, Alaska: 1959} as const;
const existedIn = (s: 'Alabama' | 'Alaska', y: number) => y >= ADMITTED[s];
export function describe(c: Coin): string {
  if (c.k !== 'Quarter') return 'None';
  return existedIn(c.state!, 1900) ? `Some("${c.state} is pretty old, for America!")` : `Some("${c.state} is relatively new.")`;
}
export const DESCRIBE_LINES = [describe(Q('Alabama')), describe(Q('Alaska')), describe(D)];

// ---- checks against the real programs' output (products/one-of-these/check/expected)
const expect = (name: string, got: unknown, want: unknown) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`values.ts: ${name} is ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
};
expect('coins', COIN_LINES, ['Lucky penny!', 'State quarter from Alaska!', 'total = 41']);
expect('dime', DIME_CENTS, 10);
expect('plus_one', PLUS_ONE_LINE, 'Some(6) None');
expect('dice', DICE_LINE, 'move 9 spaces');
expect('unreachable', UNREACHABLE_ARMS, 2);
expect('if_let', [CONFIG_LINE, ...COUNT_LINES], ['The maximum is configured to be 3', 'State quarter from Alaska!', 'State quarter from Alabama!', 'non-quarters: 3']);
expect('let_else', DESCRIBE_LINES, ['Some("Alabama is pretty old, for America!")', 'Some("Alaska is relatively new.")', 'None']);
