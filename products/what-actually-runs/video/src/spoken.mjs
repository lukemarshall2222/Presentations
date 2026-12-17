// Spoken forms: the script keeps written forms (shown in the storyboard); the voice gets these.
// Creusot -> Creu-zoh. No hyphens or underscores in spoken identifiers (they get read as "dash").
// tools/meta.mjs reverses them for captions.
export const SPOKEN = [
  [/\btest_foo2\b/g, 'test foo two'], [/\btest_foo\b/g, 'test foo'],
  [/\bfoo2\b/g, 'foo two'], [/\bquux2\b/g, 'quux two'], [/\badd2\b/g, 'add two'],
  [/\bf2\b/g, 'f two'], [/\bg2\b/g, 'g two'], [/\bh2\b/g, 'h two'], [/\bp2\b/g, 'p two'],
  [/\bp\.0\b/g, 'p dot zero'], [/\bi32\b/g, 'i thirty two'],
  [/\bfrom_box\b/g, 'from box'], [/\binto_raw\b/g, 'into raw'], [/\bextern_spec\b/g, 'extern spec'],
  [/-Zbuild-std\b/g, 'build std'], [/\bA-normal form\b/g, 'A normal form'], [/\bcross-crate\b/g, 'cross crate'],
  [/\bpermission-based\b/g, 'permission based'],
  [/\bCreusot's\b/g, "Creu-zoh's"], [/\bCreusot\b/g, 'Creu-zoh'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
