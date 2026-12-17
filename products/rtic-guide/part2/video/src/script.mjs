// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration; tools/meta.mjs maps them back for captions:
//   RTIC "R-T-I-C" (always spelled out); QEMU "Q-E-M-U"; lm3s6965 "L-M-3-S-6-9-6-5"; cargo xtask qemu "cargo x-task Q-E-M-U";
//   defmt "de-format"; RTT "R-T-T"; ARMv6-M / ARMv8-M-base "Arm-v6-M" / "Arm-v8-M baseline"; svd2rust "S-V-D-to-rust";
//   cortex_m_rt::entry "the entry attribute from cortex M R-T"; UART0 / UART1 "UART zero" / "UART one" (said "you-art");
//   local_to_foo "local to foo" (and bar, idle); -> ! "an arrow and an exclamation mark"; cs "C-S"; wfi "W-F-I";
//   nop "no-op"; nRF SoftDevice "Nordic's N-R-F soft-device"; 604 / 608 in words. PAC and NVIC are said in full.
//   Respellings for a voice that misreads a word go in spoken.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'One Module, Whole System';
export const SLUG = 'rtic-part2';
export const CHAPTERS = [
  'Cold open', 'Setting up', 'The app attribute', 'A first full program', 'init',
  'idle', 'Hardware tasks', 'The smallest application', 'Close',
];
export const SCENES = [...P1, ...P2];
