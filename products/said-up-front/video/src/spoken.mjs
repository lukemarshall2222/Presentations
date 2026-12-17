// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Ravenscar -> Ravens-car. No hyphens or underscores in spoken identifiers (they get read as "dash").
// tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\bSuspend_Until_True\b/g, 'suspend until true'], [/\bSet_True\b/g, 'set true'], [/\bSet_False\b/g, 'set false'],
  [/\bCurrent_State\b/g, 'current state'], [/\bAttach_Handler\b/g, 'attach handler'],
  [/\bInterrupt_Priority\b/g, 'interrupt priority'], [/\binterrupt ID\b/g, 'interrupt I D'],
  [/\bSeconds_Count\b/g, 'seconds count'], [/\bTime_Span\b/g, 'time span'], [/\bClockTime\b/g, 'clock time'],
  [/\bAda\.Real_Time\b/g, 'Ada real time'], [/\bAda\.Synchronous_Task_Control\b/g, 'Ada synchronous task control'],
  [/\bRavenSPARK\b/g, 'Raven spark'], [/\bRavenscar\b/g, 'Ravens-car'], [/\bravenscar\b/g, 'ravens-car'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
