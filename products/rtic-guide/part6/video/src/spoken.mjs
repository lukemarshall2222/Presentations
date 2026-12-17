// Spoken forms (outline Appendix B). The narration in src/script/p*.mjs is already written the way it is said;
// WRITTEN maps each spoken form back to its written form, for captions (tools/meta.mjs).
// SPOKEN holds respellings applied only if a draft voice misreads a word (none needed yet).
export const WRITTEN = [
  // crate names first, before R-T-I-C on its own and the expansion file
  [/R-T-I-C expansion dot R-S/g, 'rtic-expansion.rs'], [/R-T-I-C sync/g, 'rtic-sync'], [/R-T-I-C time/g, 'rtic-time'], [/R-T-I-C monotonics/g, 'rtic-monotonics'],
  [/R-T-I-C/g, 'RTIC'], [/N-V-I-C/g, 'NVIC'], [/S-V-Call/g, 'SVCall'], [/PendS-V/g, 'PendSV'], [/sys-tick/g, 'SysTick'],
  [/the base-priority register/g, 'the base-priority register (BASEPRI)'],
  [/Cortex M zero plus/g, 'Cortex-M0+'], [/M zero plus/g, 'M0+'], [/Cortex M/g, 'Cortex-M'],
  [/M thirty-three/g, 'M33'], [/M twenty-three/g, 'M23'], [/M zero/g, 'M0'], [/M three/g, 'M3'], [/M four/g, 'M4'], [/M seven/g, 'M7'],
  [/Arm v6 M/g, 'ARMv6-M'], [/Arm v7 M/g, 'ARMv7-M'], [/Arm v8 M baseline/g, 'ARMv8-M-base'], [/v8 M baseline/g, 'ARMv8-M-base'], [/Arm v8 M mainline/g, 'ARMv8-M-main'],
  [/RISC five/g, 'RISC-V'], [/ESP thirty-two C three/g, 'ESP32-C3'], [/ESP thirty-two C six/g, 'ESP32-C6'],
  [/machine-environment-call backend/g, 'riscv-mecall-backend'], [/C-lint backend/g, 'riscv-clint-backend'], [/the C-lint/g, 'the CLINT'],
  [/\bhart\b/g, 'HART'], [/H zero/g, 'H0'], [/E three ten X/g, 'e310x'],
  [/rust-format/g, 'rustfmt'],
  [/S-E-L four/g, 'seL4'], [/F-A-Q/g, 'FAQ'], [/O-S kernel/g, 'OS kernel'], [/S-T-M thirty-two R-S/g, 'stm32-rs'],
  [/\bmono\b/g, 'Mono'], [/one point seventy-five/g, '1.75'], [/version two point one/g, 'version 2.1'],
  [/spawn after/g, 'spawn_after'], [/spawn at/g, 'spawn_at'], [/delay until/g, 'delay_until'], [/L-E-D/g, 'LED'],
];
export const SPOKEN = [
  // [/\basync\b/g, 'ay-sink'],   // enable if the voice says "a-sync"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
export const written = t => { let v = t; for (const [re, s] of WRITTEN) v = v.replace(re, s); return v; };
