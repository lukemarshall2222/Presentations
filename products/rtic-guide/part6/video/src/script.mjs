// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration; src/spoken.mjs maps them back for captions:
//   RTIC "R-T-I-C" (always); NVIC "N-V-I-C"; BASEPRI "the base-priority register"; RTOS "real-time operating system";
//   Cortex-M0/M0+/M23/M33 "Cortex M zero", "M zero plus", "M twenty-three", "M thirty-three";
//   ARMv6-M / v7-M / v8-M-base / -main "Arm v6 M", "Arm v7 M", "Arm v8 M baseline / mainline";
//   SVCall "S-V-Call"; PendSV "PendS-V"; SysTick "sys-tick"; Mono "mono"; RISC-V "RISC five";
//   ESP32-C3 / C6 "ESP thirty-two C three / six"; riscv-mecall-backend "the machine-environment-call backend";
//   CLINT "C-lint"; HART "hart"; H0 "H zero"; e310x "E three ten X"; rtic-expansion.rs "R-T-I-C expansion dot R-S";
//   rustfmt "rust-format"; seL4 "S-E-L four"; FAQ "F-A-Q"; OS "O-S"; stm32-rs "S-T-M thirty-two R-S";
//   1.75 "one point seventy-five"; v2.1.0 "version two point one"; spawn_after / spawn_at / delay_until as words; LED "L-E-D".
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Other Chips, Other Versions';
export const SLUG = 'rtic-part6';
export const CHAPTERS = [
  'Cold open', 'A lock on Arm', 'Source masking, step by step', 'RISC-V', 'Reading the generated code',
  'RTIC and the rest', 'From version one to version two', 'Blinky, before and after', 'Close',
];
export const SCENES = [...P1, ...P2];
