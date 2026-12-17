// Figures and text exactly as the source states them (outline S1.2, S3, S4.6, S4.7), and the listings drawn
// for the video (outline S6.1, S7.3), each checked against OUTLINE.md by tools/values-check.mjs.
export const LINEAGE = { school: 'Luleå University of Technology', lenses: ['Timber', 'RTFM-SRP scheduler', 'RTFM-core', 'abstract timer'] };
export const LOCK_CODE = ['old_ceiling = Π', 'Π = π(r)', 'execute code within critical section', 'Π = old_ceiling'];
export const LOCK_COST = { enter: 2, exit: 1 };
export const MASK = { perInstruction: 32, cores: 'Cortex-M0 / M0+' };
export const VECTOR_FIELDS = [['v[i].fn', 'what to run'], ['v[i].priority', 'how important'], ['v[i].enabled', 'allowed?'], ['v[i].pending', 'requested?']];
export const HW_RULE = ['pending ∧ enabled ∧ priority > BASEPRI', 'highest priority among those'];
export const SRP_RULE = ['requested ∧ priority > Π', 'highest priority among those'];
export const PAIRS = ['pending ↔ requested', 'BASEPRI ↔ Π'];
export const INTERRUPT_CONTROLLERS = { 'Cortex-M': 'NVIC', 'RISC-V': 'CLIC' };
// S6.1 (illustration): a threaded program whose thread-to-mutex wiring is only decided at run time
export const THREADED = [
  'static LOCKS: [Mutex<u32>; 2] = [Mutex::new(0), Mutex::new(0)];',
  '',
  'fn thread_a() {',
  '    let i = if read_sensor() > 7 { 0 } else { 1 };',
  '    *LOCKS[i].lock().unwrap() += 1;',
  '}',
  'fn thread_b(step: fn(&Mutex<u32>)) {',
  '    step(&LOCKS[0]);',
  '}',
];
export const THREADED_BLUR = [3, 4, 6, 7]; // the run-time lines: the branch, the indexed lock, the pointer call
// S7.3 (illustration): the hand-written state machine, then the same steps with awaits
export const MATCH = ['match state {', '    0 => { send(a); state = 1; }', '    1 => { send(b); state = 2; }', '    2 => { send(c); state = 3; }', '}'];
export const AWAITS = ['send(a).await;', 'send(b).await;', 'send(c).await;'];
