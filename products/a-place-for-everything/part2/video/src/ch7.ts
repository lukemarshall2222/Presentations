// Part 2's code and compiler text, all read from out7.ts (generated from the cargo 1.98.1 check cases).
import {OUT} from './out7';

const get = (k: string) => { const v = OUT[k]; if (v === undefined) throw new Error(`out7: no ${k}`); return v; };
/** One rustc message block (error or warning) from a case's expected output: from the line starting with
    `start` through the line before the next blank line that is followed by a new message or the end. */
export const block = (k: string, start: RegExp): string => {
  const L = get(`${k}:expected`).split('\n');
  const i = L.findIndex(l => start.test(l));
  if (i < 0) throw new Error(`out7: no ${start} in ${k}`);
  let j = i + 1;
  while (j < L.length && !(L[j] === '' && (j + 1 >= L.length || /^(error|warning|For more)/.test(L[j + 1])))) j++;
  return L.slice(i, j).join('\n');
};
export const src = (k: string, f: string) => get(`${k}:src/${f}`);
export const out = (k: string) => get(`${k}:expected`);
export const raw = (k: string) => get(k);

// ---------------------------------------------------------------- code shown
export const LONG = 'crate::front_of_house::hosting::add_to_waitlist();';
export const R711 = src('r7-11', 'lib.rs');            // use in the crate root, short call
export const R712 = src('r7-12', 'lib.rs');            // eat_at_restaurant moved into mod customer
export const R712FIX = raw('fixc:src/lib.rs');         // the use line moved into customer (compiles)
export const R712SUPER = src('r7-12super', 'lib.rs');  // super::hosting (compiles)
export const R713 = src('r7-13', 'lib.rs');            // use …::add_to_waitlist (compiles, not idiomatic)
export const B714 = src('b7-14', 'main.rs');           // use std::collections::HashMap
export const R715 = src('r7-15', 'lib.rs');            // fmt::Result and io::Result<()>
export const R715CLASH = src('r7-15clash', 'lib.rs');  // two Results
export const R716 = src('r7-16', 'lib.rs');            // as IoResult
export const R717 = src('r7-17', 'lib.rs');            // pub use
export const R717MAIN = src('r7-17', 'main.rs');
export const R717XMAIN = src('r7-17x', 'main.rs');
export const RAND_TOML = raw('brand:Cargo.toml');
export const RAND_MAIN = raw('brand:src/main.rs');
export const NESTED = raw('nested:src/main.rs');
export const NSELF = raw('nself:src/main.rs');
export const GLOB = raw('glob:src/main.rs');
export const SPLIT_LIB = src('rsplit', 'lib.rs');
export const SPLIT_FOH = src('rsplit', 'front_of_house.rs');
export const SPLIT_HOST = src('rsplit', 'front_of_house/hosting.rs');

// ---------------------------------------------------------------- compiler messages and runs shown
export const E0433 = block('r7-12', /^error\[E0433\]/);
export const W_UNUSED = block('r7-12', /^warning: unused import/);
export const E0252 = block('r7-15clash', /^error\[E0252\]/);
export const E0603 = block('r7-17x', /^error\[E0603\]/);
export const E0583_FOH = block('rsplit0', /^error\[E0583\]/);
export const E0583_HOST = block('rsplitw', /^error\[E0583\]/);
export const E0761 = block('rboth', /^error\[E0761\]/);
export const RUN717 = out('r7-17').split('\n');                 // Compiling … seated
export const RAND_BUILD = raw('brand:build').split('\n');
export const GLOB_RUN = raw('glob:run');                         // "1 2"
export const OK_LINES = (k: string) => out(k).split('\n');
export const MID_LIB = raw('mid:src/lib.rs');           // mod front_of_house; (body moved out)
export const MID_FOH = raw('mid:src/front_of_house.rs'); // hosting still inline (compiles)
