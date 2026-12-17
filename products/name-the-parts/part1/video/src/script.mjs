// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Name the Parts";
export const SLUG = "name-the-parts";
export const CHAPTERS = ["Cold open","Define and build","Update and move","Tuple and unit-like structs","Owning the data","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A tuple forgets what its values mean",
  "vo": "Here's a user account packed into a tuple: an active flag, a username, an email, and a sign in count. It works. But six months from now, is the email dot two, or dot one? Nothing in the tuple says. {s1} Now give every piece a name. Same four values, but each one says what it is, and the order stops mattering. {s2} That's what a struct is: one name for the whole group, and one name for each piece inside it."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: Name the Parts",
  "vo": "Name the Parts. {s1} We'll define a struct, build instances of it, copy one into another and see what moves, meet two lighter kinds of struct, and finish with why a struct usually owns its data."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Defining a struct",
  "vo": "To define one, write the keyword struct and a name for the whole thing, here User. {s1} Then, inside curly brackets, the pieces, called fields. Each field has a name and a type: active is a bool, username and email are Strings, and sign in count is a u-sixty-four. {s2} This definition is a template. On its own it holds no data; instances fill it in."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "An instance",
  "vo": "To make an instance, write the struct's name, then curly brackets holding key value pairs: each field's name, a colon, and the value to store. {s1} The pairs don't have to follow the order of the definition. Shuffle them, and you get exactly the same user. {s2} The names are what match values to fields, not the positions."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Reading and writing a field",
  "vo": "To get one value out, use dot notation: user one dot email is this user's email address. {s1} And if the instance is mutable, the same dot notation on the left of an equals sign changes that field. Here the email gets a new String."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "All or nothing",
  "vo": "What you can't do is make just one field mutable. Mutability belongs to the whole instance. {s1} Leave off the mut and try to assign, and the compiler stops you: cannot assign to user one dot email, because user one is not declared as mutable. Its suggestion is to add mut to the let, for the whole thing. {s2} So it's all or nothing: either the entire instance can change, or none of it can."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "A function that builds one",
  "vo": "Instances are often built by a function. build user takes an email and a username and returns a User. {s1} The struct expression is the last thing in the body, with no semicolon, so it's the value the function returns. active is always true, and the sign in count starts at one. {s2} Naming the parameters after the fields makes sense, but now every name appears twice: username colon username, email colon email."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "Field init shorthand",
  "vo": "When a variable has exactly the same name as the field, you can skip the repetition. {s1} Write just username, and just email. This is the field init shorthand: the email field takes its value from the variable named email. {s2} The function behaves exactly as before; there's just less to type, and less to get wrong."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Copying most of another",
  "vo": "Often you want a new instance that's mostly a copy of another, with a few changes. Here user two gets a new email, but its active flag, username and sign in count all come from user one. {s1} Three fields, each copied by hand. With more fields, this would get long."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Struct update syntax",
  "vo": "Struct update syntax does the same in less code. {s1} Dot dot user one means: every field you don't set explicitly takes its value from user one. {s2} The dot dot part must come last, but the fields you do set can go in any order, and there can be as many as you like."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "It moves, field by field",
  "vo": "But this isn't just copying. The update works like an assignment, and assignment moves. Look at it field by field. {s1} active and sign in count are a bool and a u-sixty-four. Types like these implement Copy, so their values are simply copied, and user one keeps its own. {s2} username is a String. Strings aren't Copy, so it's moved: user two now owns that String, and user one's username is gone. {s3} So user one as a whole can no longer be used. But the fields that weren't moved are still there."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Your turn: which still compile?",
  "vo": "Your turn. After that update, which of these three still compile: user one dot email, user one dot username, and user one dot active? <gap 4> {s1} Email and active compile. The email was never taken from user one, because user two got a fresh one, and active was copied. Username doesn't: the compiler reports a borrow of a moved value, because that String now belongs to user two."
 },
 {
  "id": "F13",
  "ch": 2,
  "ti": "When user1 survives",
  "vo": "Change one thing and the picture changes. Give user two new Strings for both the username and the email. {s1} Now the only fields taken from user one are active and sign in count, which are both copied. Nothing moves, so user one is still completely valid."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Tuple structs",
  "vo": "Sometimes naming every field is overkill, but you still want a name for the whole. That's a tuple struct: the keyword struct, a name, and then just the types, in parentheses. {s1} Color and Point each hold three i-thirty-two values, with no field names. {s2} Even so, black and origin have different types. Each struct you define is its own type, whatever its fields are."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Your turn: a Point where a Color goes?",
  "vo": "A function takes a Color. Can you pass it a Point made of the same three zeros? <gap 4> {s1} No. The compiler reports mismatched types: expected Color, found Point. The values inside are identical, but the types aren't, and that's the point of naming them: a function that wants a color can't be handed a position by mistake."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Using a tuple struct",
  "vo": "Otherwise a tuple struct works much like a tuple. {s1} You reach a value by its position: origin dot zero, dot one, dot two. {s2} And you can destructure it into separate variables, with one difference: you name the type. Let Point of x, y, z equals origin."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "Unit-like structs",
  "vo": "You can even define a struct with no fields at all: just the keyword, the name, and a semicolon. {s1} To make one, write its name: no curly brackets, no parentheses. {s2} These are called unit like structs, because they behave like the unit type, the empty pair of parentheses. {s3} Why bother? Sometimes you need a type to hang behaviour on, but there's no data to store. A test helper that compares equal to everything is one example."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Why String, not a string slice",
  "vo": "Back to the user account. Its username and email are Strings, not string slices, and that's deliberate. {s1} A String is owned. Each User owns its own text, so the data is valid for exactly as long as the User is. {s2} A string slice is a reference to text owned by something else. If a struct holds one, something has to guarantee that text outlives the struct."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Try a reference",
  "vo": "Try it. Swap the Strings for string slices and build. {s1} The compiler wants a lifetime specifier, once for each reference field, and suggests one: struct User with a lifetime parameter, and that lifetime on each reference. {s2} A lifetime is how you promise the compiler that the borrowed text lives long enough. That's a topic of its own. Until you need it, give your structs owned types like String, and the problem never comes up."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Your turn: which fields need a lifetime?",
  "vo": "One more. In this struct, which fields would need a lifetime? <gap 4> {s1} Only tag. It's the only reference. A bool and a u-sixty-four are plain values, and the String is owned, so none of them borrow anything."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Three shapes",
  "vo": "So a struct comes in three shapes. {s1} With named fields, when the pieces need names. {s2} A tuple struct, when the whole needs a name but the parts don't. {s3} And a unit like struct, for a type with no data at all."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Data with names",
  "vo": "To recap: a struct names a group of values and each value in it. You build instances with key value pairs in any order, read and write them with a dot, and copy from another with dot dot, remembering that anything that isn't Copy moves. And for now, the struct owns its data. {s1} That's the data side. A type can also carry what it can do, and that's where methods come in."
 }
];
