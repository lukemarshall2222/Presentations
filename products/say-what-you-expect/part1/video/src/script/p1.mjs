// Narration, one scene per outline beat (S2.3 -> S0203). See script.mjs for the conventions.
export const P1 = [
  // ---------------------------------------------------------------- 0 Cold open
  { id: 'S0001', ch: 0, vo: `{fn} Add two should add two. {str} Pass it a String, and the compiler stops you.
    {ten} But write a plus ten in its body, {fifty} or a minus fifty, {quiet} and it compiles without a word. The types fit.
    {wrong} The answer is wrong. {know} The compiler can't know what you meant, so you have to tell it. {test} And the way to do that is a test.` },
  { id: 'S0002', ch: 0, vo: `{slide} Say what you expect: {sub} writing tests in Rust.` },

  // ---------------------------------------------------------------- 1 What tests are for
  { id: 'S0101', ch: 1, vo: `{body} Correct code is code that does what you meant. {show} A test can show that something is wrong.
    {none} No pile of tests can show that nothing is wrong: {one} each one checks a single case {two} that you thought of.
    {worth} That's still worth a lot, because you can run them all again {swap} after every change,
    {read} and find out at once if something that worked has stopped working.` },

  // ---------------------------------------------------------------- 2 The first test
  { id: 'S0201', ch: 2, vo: `{rail} Almost every test does three things. {setup} Set up what the code needs. {run} Run the code.
    {assert} Then assert that the result is what you expect.` },
  { id: 'S0202', ch: 2, vo: `{new} Make a new library project, with cargo new adder, dash dash lib, {mod} and it already comes with a test in it.
    {line} What makes it a test is the line above it, the test attribute. {note} An attribute is a note attached to a piece of code.
    {helper} Functions without it, even in the same module, {plain} are ordinary helpers.` },
  { id: 'S0203', ch: 2, vo: `{cmd} Cargo test builds a program whose whole job is to run those functions, and report on each. {run} Here's the report. Running one test.
    {name} Then the test's full name, tests, it works: {parts} the module, then the function. {ok} It says okay.
    {sum} Then one line for the whole run: {pass} one passed, {fail} zero failed.` },
  { id: 'S0204', ch: 2, vo: `{zeros} The zeros count things we haven't used. {ign} Ignored: tests you've marked to skip.
    {filt} Filtered out: tests left out because you asked for others by name. {meas} Measured: performance tests, which need the nightly compiler.
    {doc} And there's a second part to the report, Doc-tests. {page} It runs any code examples in your documentation, so the docs can't drift from the code.
    {none} There are none here.` },

  // ---------------------------------------------------------------- 3 A test that fails
  { id: 'S0301', ch: 3, vo: `{two} Rename the first test exploration, {add} and add one called another, that just panics.
    {thread} Each test gets its own thread. {panic} And a test fails when something in it panics.
    {main} When the main thread sees that a test's thread has died, {mark} it marks that test as failed, {on} and the other tests carry on.` },
  { id: 'S0302', ch: 3, vo: `{rep} The report now has four parts. {which} A line for each test, in whatever order they finished.
    {why} Then the details: which test, {line} the file and line, {msg} and the message it panicked with.
    {names} Then just the names of the failures, handy when there are many. {total} Then the summary: {count} failed. One passed, one failed.` },

  // ---------------------------------------------------------------- 4 assert!
  { id: 'S0401', ch: 4, vo: `{weak} Calling panic yourself isn't much of a test. {assert} Assert takes a condition.
    {true} If it's true, nothing happens. {false} If it's false, it panics.
    {rect} Take a Rectangle, with a method can hold: {q} is this one both wider and taller than that one?
    {eight} An eight by seven should hold a five by one, {ok} so assert it.` },
  { id: 'S0402', ch: 4, vo: `{in} The test sits in an inner module, {blind} and an inner module doesn't automatically see the names outside it.
    {err} On its own, the compiler can't find Rectangle. {use} Use super star brings the names in: {super} super is the module around this one,
    {star} and the star means everything in it.` },
  { id: 'S0403', ch: 4, vo: `{one} One test isn't enough. {opp} Add the opposite: the smaller rectangle can't hold the larger.
    {false} Here the right answer is false, {not} so put an exclamation mark in front, {lit} and assert not can hold.
    {two} Two tests, {pass} two passes.` },
  { id: 'S0404', ch: 4, vo: `{brk} Now break the code on purpose. {flip} In can hold, the width check changes from greater than to less than.
    {q} Which of the two tests fails? <gap 4>
    {first} Only the first. {r1} Is eight less than five? No, {r1b} so the larger one claims it can't hold the smaller.
    {r2} The second test still passes: five is less than eight, {r2b} but one isn't greater than seven, {r2c} so the answer is still no.
    {both} One of the two tests caught it, which is why you write both.` },

  // ---------------------------------------------------------------- 5 Comparing values
  { id: 'S0501', ch: 5, vo: `{ask} Most tests ask one thing: {eq} is this result equal to that value? {plain} You could write assert, with two equals signs.
    {mac} But there's a macro made for it: assert E-Q, with two arguments. {four} Add two, called with two, should be four, {ok} and it is.` },
  { id: 'S0502', ch: 5, vo: `{brk} Break add two, so that it adds three. {fail} Assert E-Q fails, {why} and tells you why: left was five, right was four.
    {plain} With a plain assert, all you'd get is: assertion failed, result equals equals four.
    {knows} It knows the answer was no. {dont} It doesn't know what the two values were.` },
  { id: 'S0503', ch: 5, vo: `{some} Some languages call the two arguments expected and actual, {mix} and mix up their messages if you swap them.
    {lr} In Rust they're just left and right. {swap} Write them in {same} either order: the test means the same.` },
  { id: 'S0504', ch: 5, vo: `{ne} The opposite is assert N-E: it passes if the two values are different.
    {when} It's for when you don't know what a result will be, {must} but you know what it mustn't be.
    {say} Say a function always changes its input, {day} and how it changes depends on the day of the week.
    {cant} You can't write down the answer. But {not} you can say: not the input.` },
  { id: 'S0505', ch: 5, vo: `{need} To compare two values and print them, Rust needs to know how. {num} Numbers and strings can do both.
    {own} Your own struct can't, until you say so, {err} and the compiler tells you which two are missing:
    {cmp} partial E-Q to compare, {dbg} Debug to print. {derive} Usually one line is enough: derive both.
    {run} Now a failing test prints the two structs in full.` },

  // ---------------------------------------------------------------- 6 Say what went wrong
  { id: 'S0601', ch: 6, vo: `{fn} Greeting takes a name, and returns "Hello Carol!" {chg} The wording will probably change, {wel} so don't test the whole sentence.
    {part} Test the part you're sure of: {has} that the result contains the name.` },
  { id: 'S0602', ch: 6, vo: `{brk} Now break it, so the name is left out. {fail} The test fails with: assertion failed, result dot contains Carol.
    {what} True, but what did we get? {add} Add a message after the condition, with the value in it, and the failure says:
    {says} Greeting did not contain name, {val} value was "Hello!" {fmt} Anything after the required arguments is formatted just like print line.
    {too} Assert E-Q and assert N-E take one too.` },

  // ---------------------------------------------------------------- 7 Code that should panic
  { id: 'S0701', ch: 7, vo: `{some} Sometimes a panic is the right answer. {guess} Guess holds numbers from one to a hundred,
    {two} and Guess new, {fire} two hundred, should panic. {attr} Put should panic under the test attribute, {turn} and the verdict turns round:
    {pass} the test passes if the code panics, {not} and fails if it doesn't.` },
  { id: 'S0702', ch: 7, vo: `{lose} Now lose the check for numbers above a hundred. {none} Nothing panics, so the test fails.
    {empty} There's no panic message to show. {note} All it can say is: test did not panic as expected, {where} and where the test is.` },
  { id: 'S0703', ch: 7, vo: `{two} Guess new now has two messages, one for too small, and one for too big. {swap} Suppose someone swaps them.
    {run} Guess new, two hundred, panics, {says} and says the number must be greater than or equal to one.
    {q} The test has a plain should panic. Does it pass or fail? <gap 4>
    {pass} It passes. {any} Any panic will do, {wrong} even one for the wrong reason.` },
  { id: 'S0704', ch: 7, vo: `{say} So say which panic you expect. {exp} Expected takes a piece of the message, less than or equal to a hundred,
    {pin} and now the test passes only if the panic's message contains it.
    {swap} Run it on the swapped version: {fail} it fails, {both} and prints both the message it got, and the text it wanted.
    {much} Use as much of the message as makes it unmistakable, {leave} and leave out the parts that change.` },

  // ---------------------------------------------------------------- 8 Tests that return Result
  { id: 'S0801', ch: 8, vo: `{need} A test doesn't have to panic to fail. {ret} It can return a Result:
    {ok} okay, with nothing in it, when it passes, {err} or an err, with a reason, {why} when it doesn't.` },
  { id: 'S0802', ch: 8, vo: `{gain} The gain is that you can use the question mark. {parse} This test starts by parsing a number out of the word "two".
    {q} What happens? <gap 4>
    {fails} It fails, with parse int error, invalid digit. {ret} The question mark returned the error from the test,
    {rule} and a test that returns an error has failed. {any} Any step that can go wrong needs just the one character.` },
  { id: 'S0803', ch: 8, vo: `{two} Two things to know. {cant} A test that returns a Result can't also be should panic; {refuse} the compiler refuses.
    {want} And if an err is what you want, don't use the question mark, which would fail the test.
    {ask} Ask the value instead: {assert} assert that it's an error.` },

  // ---------------------------------------------------------------- 9 Close
  { id: 'S0901', ch: 9, vo: `{sum} A test sets something up, runs it, and says what it expects. {s1} Assert, for a condition.
    {s2} Assert E-Q and assert N-E, for values. {s3} Should panic, for panics. {s4} Result, for anything with steps that can fail.
    {no} But a test with no assertion passes too. {only} It only checks what you wrote down.
    {write} So write down what you mean, {again} and run it after every change.` },
];
