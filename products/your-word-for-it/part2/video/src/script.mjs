// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   Self::Item "self item"; u32 "u thirty-two"; Iterator<T> "Iterator of tee"; let n = counter.next() "let en equal counter dot next";
//   std::ops "standard ops"; Rhs "R H S" (always after "the right-hand side"); Add<Meters> "Add of Meters", Add<Millimeters> "Add of Millimeters";
//   Pilot::fly "Pilot, colon colon, fly" (and Wizard::, Human::); person.fly() "person dot fly"; baby_name "baby name";
//   Dog::baby_name "Dog, colon colon, baby name"; Animal::baby_name "Animal, colon colon, baby name"; <Dog as Animal> "Dog as Animal";
//   OutlinePrint / outline_print "outline print"; OutlinePrint: Display "outline print, colon, Display"; to_string "to string";
//   self.0 "self dot zero"; Deref "deref"; Haskell (listen for "HASS-kel").
//   No sentence starts with "Impl". "x coordinates" and "y coordinates" are left as letters: listen for them.
import { P1 } from './script/p1.mjs';
export const TITLE = "Say Which One";
export const SLUG = 'say-which-one';
export const CHAPTERS = ['Cold open', 'Associated types', 'Operators and defaults', 'Same name, different functions', 'A trait that needs another', 'A wrapper of your own', 'Close'];
export const SCENES = [...P1];
