// Every code listing and terminal line shown in Every Case Covered, character for character.
// Sources: products/one-of-these/check/* (rustc/cargo 1.98.1) and scratchpad rpl67/check/ch6p2 (listings 6-3, 6-7, 6-8).

export const COIN_ENUM = `enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}`;

export const VALUE_IN_CENTS = `fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}`;

export const PENNY_BLOCK = `Coin::Penny => {
    println!("Lucky penny!");
    1
}`;

export const US_STATE = `#[derive(Debug)] // so we can inspect the state in a minute
enum UsState {
    Alabama,
    Alaska,
    // --snip--
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}`;

export const QUARTER_ARM = `Coin::Quarter(state) => {
    println!("State quarter from {state:?}!");
    25
}`;

export const PLUS_ONE = `fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        None => None,
        Some(i) => Some(i + 1),
    }
}`;

export const PLUS_ONE_CALLS = `let five = Some(5);
let six = plus_one(five);
let none = plus_one(None);`;

export const PLUS_ONE_BROKEN = `fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        Some(i) => Some(i + 1),
    }
}`;

// rustc 1.98.1, as checked (check/expected/non_exhaustive.txt); the note lines in the middle are cut with …
export const E0004 = [
  'error[E0004]: non-exhaustive patterns: `None` not covered',
  ' --> src/main.rs:3:15',
  '  |',
  '3 |         match x {',
  '  |               ^ pattern `None` not covered',
  '  |',
  'note: `Option<i32>` defined here',
  '…',
  '  = note: the matched value is of type `Option<i32>`',
  'help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown',
  '  |',
  '4 ~             Some(i) => Some(i + 1),',
  '5 ~             None => todo!(),',
  '  |',
];

export const DICE = `let dice_roll = 9;
match dice_roll {
    3 => add_fancy_hat(),
    7 => remove_fancy_hat(),
    other => move_player(other),
}`;

export const DICE_FIRST = `match dice_roll {
    other => move_player(other),
    3 => add_fancy_hat(),
    7 => remove_fancy_hat(),
}`;

// rustc 1.98.1 (check/expected/catch_all_order.txt), the first of the two warnings
export const UNREACHABLE = [
  'warning: unreachable pattern',
  ' --> src/main.rs:5:9',
  '  |',
  '4 |         other => move_player(other),',
  '  |         ----- matches any value',
  '5 |         3 => add_fancy_hat(),',
  '  |         ^ no value can reach this',
  '  |',
  '  = note: `#[warn(unreachable_patterns)]` (part of `#[warn(unused)]`) on by default',
];

export const LAST_ARM_OTHER = `other => move_player(other),`;
export const LAST_ARM_REROLL = `_ => reroll(),`;
export const LAST_ARM_UNIT = `_ => (),`;

export const CONFIG_MATCH = `let config_max = Some(3u8);
match config_max {
    Some(max) => println!("The maximum is configured to be {max}"),
    _ => (),
}`;

export const CONFIG_IF_LET = `let config_max = Some(3u8);
if let Some(max) = config_max {
    println!("The maximum is configured to be {max}");
}`;

export const COUNT_IF_LET = `let mut count = 0;
if let Coin::Quarter(state) = coin {
    println!("State quarter from {:?}!", state);
} else {
    count += 1;
}`;

export const EXISTED_IN = `impl UsState {
    fn existed_in(&self, year: u16) -> bool {
        match self {
            UsState::Alabama => year >= 1819,
            UsState::Alaska => year >= 1959,
            // --snip--
        }
    }
}`;

export const NESTED = `fn describe_state_quarter(coin: Coin) -> Option<String> {
    if let Coin::Quarter(state) = coin {
        if state.existed_in(1900) {
            Some(format!("{state:?} is pretty old, for America!"))
        } else {
            Some(format!("{state:?} is relatively new."))
        }
    } else {
        None
    }
}`;

export const PRODUCE = `fn describe_state_quarter(coin: Coin) -> Option<String> {
    let state = if let Coin::Quarter(state) = coin {
        state
    } else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!("{state:?} is pretty old, for America!"))
    } else {
        Some(format!("{state:?} is relatively new."))
    }
}`;

export const LET_ELSE = `fn describe_state_quarter(coin: Coin) -> Option<String> {
    let Coin::Quarter(state) = coin else {
        return None;
    };

    if state.existed_in(1900) {
        Some(format!("{state:?} is pretty old, for America!"))
    } else {
        Some(format!("{state:?} is relatively new."))
    }
}`;
