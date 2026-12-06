/* Storyboard data for "Name the Parts": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beats (OUTLINE.md, Part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone. Every program and compiler message on screen was checked with rustc 1.98.1. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring,
    R_, C_, PA, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Define and build', fam: 'pe' },
    { id: 'S2', name: 'Update and move', fam: 'em' },
    { id: 'S3', name: 'Tuple and unit-like structs', fam: 'se' },
    { id: 'S4', name: 'Owning the data', fam: 'ac' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, strings and numbers gold, macros rose, comments dim, lifetimes rust
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'self']);
  const RTOK = /(\/\/.*$)|('[a-z]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a';
      else if (id) { if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|bool|str|[A-Z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500"${o.op != null ? ` opacity="${o.op}"` : ''}>${out}</text>`;
  }
  const rH = (n, s = 18) => 16 + n * s * 1.45 + 12;
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, rH(lines.length, s), RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => l == null ? '' : rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.35 : null })).join('');
  };
  const rLine = (px, py, s, k, src, o = {}) => rl(px + 16, py + 16 + k * s * 1.45 + s * 1.45 * 0.7, src, { s, ...o });
  const rY = (py, s, k) => py + 16 + k * s * 1.45 + s * 1.45 / 2;
  const mark = (px, py, s, k, i0, i1, c, top = 16, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + top + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, top = 16) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, top); };
  // a terminal: lines in mono; a leading "$ " is dimmed; compiler lines are tinted: error rose, help blue, notes dim
  const tint = l => {
    if (l.startsWith('$ ')) return '{d|$ }' + l.slice(2);
    if (l.includes('}') || l.includes('{')) return l;
    if (/^error/.test(l)) return '{r|' + l + '}';
    if (/^help/.test(l)) return '{b|' + l + '}';
    if (/^\s*(=|-->|note)/.test(l)) return '{d|' + l + '}';
    return l;
  };
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, tint(l), { s, m: 1, c: 'i', w: 500 })).join('');
  };
  const tH = (n, s = 17) => 40 + n * s * 1.55;
  // a struct instance as a card: title, then field rows [name, value, colour?]
  const card = (x, y, w, title, rows, o = {}) => {
    const rh = o.rh || 40, s = o.s || 15;
    return R_(x, y, w, 44 + rows.length * rh, o.c || 's', 0.05, { rx: 10, sw: 1.6 }) + t(x + 16, y + 28, title, { s: 16, m: 1, c: o.tc || 'c', w: 700 }) +
      rows.map(([n, v, c], i) => t(x + 16, y + 44 + i * rh + rh * 0.62, n, { s, m: 1, c: 'i', w: 600 }) + (v != null ? t(x + w - 16, y + 44 + i * rh + rh * 0.62, v, { s: s - 1, m: 1, c: c || 'a', a: 'end' }) : '')).join('');
  };
  const cardY = (y, i, rh = 40) => y + 44 + i * rh + rh / 2;

  const USER = ['struct User {', '    active: bool,', '    username: String,', '    email: String,', '    sign_in_count: u64,', '}'];
  const INST = ['let user1 = User {', '    active: true,', '    username: String::from("someusername123"),', '    email: String::from("someone@example.com"),', '    sign_in_count: 1,', '};'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'A tuple forgets what its values mean', b: '0',
    tech: 'Left: a Rust panel, a user account packed in a tuple, and the line user.2 with a dim comment "the email? or the name?". Step 1: right, a card listing the same four values with names (active, username, email, sign_in_count). Step 2: a green line across the bottom: "a struct: one name for the whole, one name for each piece".',
    mo: ['A tuple of four values.', 'The same values, named.', 'What a struct is.'],
    vo: "Here's a user account packed into a tuple: an active flag, a username, an email, and a sign in count. It works. But six months from now, is the email dot two, or dot one? Nothing in the tuple says. {s1} Now give every piece a name. Same four values, but each one says what it is, and the order stops mattering. {s2} That's what a struct is: one name for the whole group, and one name for each piece inside it.",
    why: 'The problem a struct solves, before any syntax.',
    svg: () => rcode(40, 90, 470, ['let user = (', '    true,', '    "someusername123",', '    "someone@example.com",', '    1,', ');', '', 'user.2  // the email? the name?'], { s: 17 }) +
      frag(1, card(560, 90, 400, 'User', [['active', 'true'], ['username', '"someusername123"'], ['email', '"someone@example.com"'], ['sign_in_count', '1']], { s: 15 })) +
      frag(2, box(40, 440, 920, 64, 'g', { fo: 0.08, l: 'a struct: one name for the whole, one name for each piece', ls: 21, lc: 'g' })) });

  add({ s: 0, ti: 'Title: Name the Parts', b: '0',
    tech: 'Title "Name the Parts" large; subtitle "Structs in Rust: building, copying and owning data". Step 1: five numbered stops joined by arrows: define · build · update and move · tuple structs · own your data.',
    mo: ['Name the Parts.', 'Five stops.'],
    vo: "Name the Parts. {s1} We'll define a struct, build instances of it, copy one into another and see what moves, meet two lighter kinds of struct, and finish with why a struct usually owns its data.",
    why: 'Sets the order of the video.',
    svg: () => {
      const S = [['define', 'b'], ['build', 'a'], ['update and move', 'r'], ['tuple structs', 'v'], ['own your data', 'g']];
      const xs = [120, 310, 500, 690, 880];
      return t(500, 190, 'Name the Parts', { a: 'middle', s: 56, w: 800 }) + t(500, 236, 'Structs in Rust: building, copying and owning data', { a: 'middle', s: 20, c: 'd' }) +
        frag(1, S.map(([l, c], i) => C_(xs[i], 350, 24, c, 0.15) + t(xs[i], 358, String(i + 1), { a: 'middle', s: 20, c, w: 800 }) + t(xs[i], 410, l, { a: 'middle', s: 16, w: 600 }) +
          (i < 4 ? arr(xs[i] + 30, 350, xs[i + 1] - 30, 350, 'd', { sw: 1.6 }) : '')).join(''));
    } });

  /* ============ S1 · Define and build ============ */
  add({ s: 1, ti: 'Defining a struct', b: '1',
    tech: 'A Rust panel (size 20) with struct User and its four fields; the name User boxed teal with the label "a name for the whole". Step 1: the four field names boxed blue, label "fields: each a name and a type". Step 2: a dim caption "a template: on its own it holds no data".',
    mo: ['struct User, named.', 'The fields: a name and a type each.', 'A template.'],
    vo: "To define one, write the keyword struct and a name for the whole thing, here User. {s1} Then, inside curly brackets, the pieces, called fields. Each field has a name and a type: active is a bool, username and email are Strings, and sign in count is a u64. {s2} This definition is a template. On its own it holds no data; instances fill it in.",
    why: 'Names the parts of a definition.',
    svg: () => {
      const x = 60, y = 100, s = 21;
      return hd('Defining a struct') + rcode(x, y, 430, USER, { s }) + markIn(x, y, s, 0, USER[0], 'User', 'c') + t(540, rY(y, s, 0) + 6, 'a name for the whole', { s: 18, c: 'c', w: 600 }) +
        frag(1, [1, 2, 3, 4].map(k => mark(x, y, s, k, 4, USER[k].indexOf(':'), 'b')).join('') + t(540, rY(y, s, 2.5) + 6, 'fields: each a name and a type', { s: 18, c: 'b', w: 600 })) +
        frag(2, cap(60, 440, 'a template: on its own it holds no data; instances fill it in', { s: 19 }));
    } });

  add({ s: 1, ti: 'An instance', b: '1',
    tech: 'Left panel: let user1 = User { … } with the four key: value pairs in definition order. Step 1: right panel, the same instance with the pairs shuffled (email, sign_in_count, active, username). Step 2: an "=" between them and the caption "names match values to fields, not positions" in green.',
    mo: ['key: value pairs.', 'In another order.', 'The same value.'],
    vo: "To make an instance, write the struct's name, then curly brackets holding key value pairs: each field's name, a colon, and the value to store. {s1} The pairs don't have to follow the order of the definition. Shuffle them, and you get exactly the same user. {s2} The names are what match values to fields, not the positions.",
    why: 'Instances, and why order no longer matters.',
    svg: () => hd('An instance') + rcode(30, 90, 460, INST, { s: 15 }) +
      frag(1, rcode(510, 90, 460, ['let user1 = User {', '    email: String::from("someone@example.com"),', '    sign_in_count: 1,', '    active: true,', '    username: String::from("someusername123"),', '};'], { s: 15 })) +
      frag(2, t(500, 330, '=', { a: 'middle', s: 44, c: 'g', w: 800 }) + t(500, 400, 'names match values to fields, not positions', { a: 'middle', s: 21, c: 'g', w: 600 })) });

  add({ s: 1, ti: 'Reading and writing a field', b: '1',
    tech: 'Left: a Rust panel, let mut user1 = User { … }; then user1.email = String::from("anotheremail@example.com"). Right: a User card with the four values. Step 1: the assignment line lit gold; on the card, the old email is replaced by the new one, in green.',
    mo: ['A mutable instance.', 'Assign through the dot.'],
    vo: "To get one value out, use dot notation: user one dot email is this user's email address. {s1} And if the instance is mutable, the same dot notation on the left of an equals sign changes that field. Here the email gets a new String.",
    why: 'Dot notation for both directions.',
    svg: () => {
      const L = INST.slice(); L[0] = 'let mut user1 = User {'; L.push('', 'user1.email =', '    String::from("anotheremail@example.com");');
      const x = 30, y = 80, s = 15;
      return hd('Reading and writing a field') + rcode(x, y, 470, L, { s }) + markIn(x, y, s, 0, L[0], 'mut', 'v') +
        card(540, 90, 430, 'user1', [['active', 'true'], ['username', '"someusername123"'], ['email', null], ['sign_in_count', '1']], { s: 14 }) +
        fragOut(1, t(954, 90 + 44 + 2 * 40 + 40 * 0.62, '"someone@example.com"', { s: 13, m: 1, c: 'a', a: 'end' })) +
        frag(1, mark(x, y, s, 7, 0, 13, 'a') + t(954, 90 + 44 + 2 * 40 + 40 * 0.62, '"anotheremail@example.com"', { s: 13, m: 1, c: 'g', a: 'end' }) +
          cap(540, 330, 'read:  user1.email      write:  user1.email = …', { m: 1, s: 15 }));
    } });

  add({ s: 1, ti: 'All or nothing', b: '1',
    tech: 'Top: a Rust panel, let user1 = User { … }; (no mut) and user1.email = String::from(…). Step 1: a terminal with the real E0594 error: "cannot assign to `user1.email`, as `user1` is not declared as mutable", and the help adding mut to the let. Step 2: caption "mut belongs to the binding: the whole instance, never one field".',
    mo: ['No mut on the binding.', 'The compiler refuses.', 'All or nothing.'],
    vo: "What you can't do is make just one field mutable. Mutability belongs to the whole instance. {s1} Leave off the mut and try to assign, and the compiler stops you: cannot assign to user one dot email, because user one is not declared as mutable. Its suggestion is to add mut to the let, for the whole thing. {s2} So it's all or nothing: either the entire instance can change, or none of it can.",
    why: 'Mutability is a property of the binding, not of fields.',
    svg: () => hd('All or nothing') + rcode(40, 72, 920, ['let user1 = User { /* … */ };', 'user1.email = String::from("anotheremail@example.com");'], { s: 16 }) +
      frag(1, term(40, 170, 920, ['error[E0594]: cannot assign to `user1.email`, as `user1` is not declared as mutable', '  --> src/main.rs:15:5', '   |', '15 |     user1.email = String::from("anotheremail@example.com");', '   |     ^^^^^^^^^^^ cannot assign', '   |', 'help: consider changing this to be mutable', '   |', ' 9 |     let mut user1 = User {', '   |         +++'], { s: 13.5, title: 'cargo build' })) +
      frag(2, t(500, 520, 'mut belongs to the binding: the whole instance, never one field', { a: 'middle', s: 20, c: 'g', w: 600 })) });

  const BUILD = ['fn build_user(email: String, username: String) -> User {', '    User {', '        active: true,', '        username: username,', '        email: email,', '        sign_in_count: 1,', '    }', '}'];
  add({ s: 1, ti: 'A function that builds one', b: '1',
    tech: 'A Rust panel (size 18) with build_user. Step 1: lines 2–7 (the User { … } expression) boxed green with the label "last expression: the return value". Step 2: "username: username" and "email: email" lit gold, label "every name twice".',
    mo: ['A builder function.', 'The instance is returned.', 'Every name twice.'],
    vo: "Instances are often built by a function. build user takes an email and a username and returns a User. {s1} The struct expression is the last thing in the body, with no semicolon, so it's the value the function returns. active is always true, and the sign in count starts at one. {s2} Naming the parameters after the fields makes sense, but now every name appears twice: username colon username, email colon email.",
    why: 'The repetition that the shorthand removes.',
    svg: () => {
      const x = 40, y = 90, s = 17;
      return hd('A function that builds one') + rcode(x, y, 620, BUILD, { s }) +
        frag(1, R_(x + 26, y + 16 + 1 * s * 1.45 + 1, 300, 6 * s * 1.45 - 2, 'g', 0.06, { rx: 6, sw: 1.6 }) + t(700, rY(y, s, 1) + 6, 'last expression:', { s: 17, c: 'g', w: 600 }) + t(700, rY(y, s, 1) + 30, 'the return value', { s: 17, c: 'g', w: 600 })) +
        frag(2, markIn(x, y, s, 3, BUILD[3], 'username: username', 'a') + markIn(x, y, s, 4, BUILD[4], 'email: email', 'a') + t(700, rY(y, s, 3.5) + 6, 'every name twice', { s: 17, c: 'a', w: 600 }));
    } });

  add({ s: 1, ti: 'Field init shorthand', b: '1',
    tech: 'The build_user panel again. Step 1: "username: username" and "email: email" fade out and "username," and "email," fade in, lit green; label "field init shorthand". Step 2: caption "same behaviour, less to type".',
    mo: ['Name: name.', 'Just the name.', 'The same behaviour.'],
    vo: "When a variable has exactly the same name as the field, you can skip the repetition. {s1} Write just username, and just email. This is the field init shorthand: the email field takes its value from the variable named email. {s2} The function behaves exactly as before; there's just less to type, and less to get wrong.",
    why: 'The shorthand, as a before and after on the same lines.',
    svg: () => {
      const x = 40, y = 90, s = 17, B = BUILD.slice(); B[3] = null; B[4] = null;
      return hd('Field init shorthand') + rcode(x, y, 620, B, { s }) +
        fragOut(1, rLine(x, y, s, 3, '        username: username,') + rLine(x, y, s, 4, '        email: email,')) +
        frag(1, rLine(x, y, s, 3, '        username,') + rLine(x, y, s, 4, '        email,') + mark(x, y, s, 3, 8, 17, 'g') + mark(x, y, s, 4, 8, 14, 'g') + t(700, rY(y, s, 3.5) + 6, 'field init shorthand', { s: 18, c: 'g', w: 700 })) +
        frag(2, cap(40, 420, 'the same function, with less to type and less to get wrong', { s: 19 }));
    } });

  /* ============ S2 · Update and move ============ */
  const U2 = ['let user2 = User {', '    active: user1.active,', '    username: user1.username,', '    email: String::from("another@example.com"),', '    sign_in_count: user1.sign_in_count,', '};'];
  add({ s: 2, ti: 'Copying most of another', b: '2',
    tech: 'A Rust panel (size 18): user2 built by hand, with active, username and sign_in_count taken from user1 and a new email. Step 1: the three user1.… lines lit gold, label "three fields copied by hand".',
    mo: ['user2 from user1, by hand.', 'Three fields repeated.'],
    vo: "Often you want a new instance that's mostly a copy of another, with a few changes. Here user two gets a new email, but its active flag, username and sign in count all come from user one. {s1} Three fields, each copied by hand. With more fields, this would get long.",
    why: 'The long form that struct update syntax shortens.',
    svg: () => {
      const x = 40, y = 100, s = 18;
      return hd('Copying most of another') + rcode(x, y, 560, U2, { s }) +
        frag(1, [1, 2, 4].map(k => markIn(x, y, s, k, U2[k], U2[k].trim().split(': ')[1].replace(',', ''), 'a')).join('') + t(640, rY(y, s, 2.5) + 6, 'three fields copied by hand', { s: 18, c: 'a', w: 600 }));
    } });

  const UPD = ['let user2 = User {', '    email: String::from("another@example.com"),', '    ..user1', '};'];
  add({ s: 2, ti: 'Struct update syntax', b: '2',
    tech: 'A Rust panel (size 20): user2 with email set and ..user1. Step 1: ..user1 boxed green, label "every other field: from user1". Step 2: two notes: "..user1 comes last" and "set fields: any number, any order".',
    mo: ['The short form.', 'The rest from user1.', 'Last, always.'],
    vo: "Struct update syntax does the same in less code. {s1} Dot dot user one means: every field you don't set explicitly takes its value from user one. {s2} The dot dot part must come last, but the fields you do set can go in any order, and there can be as many as you like.",
    why: 'The update syntax and its one rule.',
    svg: () => {
      const x = 40, y = 110, s = 20;
      return hd('Struct update syntax') + rcode(x, y, 600, UPD, { s }) +
        frag(1, markIn(x, y, s, 2, UPD[2], '..user1', 'g') + t(680, rY(y, s, 2) + 6, 'every other field: from user1', { s: 18, c: 'g', w: 600 })) +
        frag(2, t(60, 330, '..user1 comes last', { s: 19, w: 600 }) + t(60, 366, 'the fields you set: any number, in any order', { s: 19, c: 'd' }));
    } });

  const UROWS = [['active', 'bool'], ['username', 'String'], ['email', 'String'], ['sign_in_count', 'u64']];
  add({ s: 2, ti: 'It moves, field by field', b: '2',
    tech: 'Two instance cards, user1 left and user2 right, each with rows active (bool), username (String), email (String), sign_in_count (u64). email on the right is green "new". Step 1: teal arrows for active and sign_in_count labelled "copied (Copy types)". Step 2: a rose arrow for username labelled "moved"; user1\'s username row fades and is struck. Step 3: caption "user1 as a whole: unusable · its email and active: still there".',
    mo: ['Two instances.', 'Copy types are copied.', 'The String moves.', 'user1 is partly moved.'],
    vo: "But this isn't just copying. The update works like an assignment, and assignment moves. Look at it field by field. {s1} active and sign in count are a bool and a u64. Types like these implement Copy, so their values are simply copied, and user one keeps its own. {s2} username is a String. Strings aren't Copy, so it's moved: user two now owns that String, and user one's username is gone. {s3} So user one as a whole can no longer be used. But the fields that weren't moved are still there.",
    why: 'The ownership consequence the update syntax hides.',
    svg: () => {
      const rows = UROWS.map(([n, ty]) => [n, ty, 'c']);
      const y = 110, Y = i => cardY(y, i, 50);
      return hd('It moves, field by field') + card(60, y, 300, 'user1', rows, { rh: 50 }) + card(640, y, 300, 'user2', rows.map((r, i) => i === 2 ? [r[0], 'new', 'g'] : r), { rh: 50 }) +
        frag(1, [0, 3].map(i => arr(370, Y(i), 630, Y(i), 'c', { sw: 2.2 })).join('') + t(500, Y(0) - 10, 'copied', { a: 'middle', s: 15, c: 'c', w: 600 }) + t(500, Y(3) - 10, 'copied', { a: 'middle', s: 15, c: 'c', w: 600 })) +
        frag(2, arr(370, Y(1), 630, Y(1), 'r', { sw: 2.6 }) + t(500, Y(1) - 10, 'moved', { a: 'middle', s: 15, c: 'r', w: 700 }) + R_(66, Y(1) - 22, 288, 44, '#16181d', 0.75, { sw: 0, rx: 4 }) + line(76, Y(1), 344, Y(1), 'r', { sw: 2 })) +
        frag(3, t(500, 440, 'user1 as a whole: can’t be used', { a: 'middle', s: 20, c: 'r', w: 600 }) + t(500, 476, 'user1.email and user1.active: still there', { a: 'middle', s: 20, c: 'g', w: 600 }));
    } });

  add({ s: 2, ti: 'Pause: which still compile?', b: '2',
    tech: 'Gold question card: the update `let user2 = User { email: …, ..user1 };` and "Which still compile?" Three pills: user1.email, user1.username, user1.active. Ring top right. Step 1: ✓ ✗ ✓ on the pills; a terminal with the real E0382 error, three lines: "borrow of moved value: `user1.username`", the location, and the note that String does not implement Copy.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. After that update, which of these three still compile: user one dot email, user one dot username, and user one dot active? <gap 4> {s1} Email and active compile. The email was never taken from user one, because user two got a fresh one, and active was copied. Username doesn't: the compiler reports a borrow of a moved value, because that String now belongs to user two.",
    why: 'Checks the field-by-field move rule.',
    svg: () => {
      const P3 = [['user1.email', 'g', true], ['user1.username', 'r', false], ['user1.active', 'g', true]];
      return hd('Your turn') + pz() + box(60, 90, 820, 100, 'a', { fo: 0.07 }) + rl(84, 132, 'let user2 = User { email: String::from("…"), ..user1 };', { s: 17 }) + t(84, 172, 'Which of these still compile?', { s: 22, w: 700 }) +
        P3.map(([l], i) => R_(60 + i * 290, 220, 250, 52, 's', 0.06, { rx: 8, sw: 1.6 }) + t(185 + i * 290, 253, l, { a: 'middle', s: 18, m: 1, w: 600 })).join('') +
        frag(1, P3.map(([, c, ok], i) => (ok ? check(290 + i * 290, 256, 'g', 30) : cross(290 + i * 290, 256, 'r', 30))).join('') +
          term(60, 310, 880, ['error[E0382]: borrow of moved value: `user1.username`', '  --> src/main.rs:20:20', '   = note: move occurs because `user1.username` has type `String`,', '           which does not implement the `Copy` trait'], { s: 14, title: 'cargo build · trimmed' }));
    } });

  const UPD2 = ['let user2 = User {', '    username: String::from("anotherusername"),', '    email: String::from("another@example.com"),', '    ..user1', '};'];
  add({ s: 2, ti: 'When user1 survives', b: '2',
    tech: 'A Rust panel: user2 with new Strings for username and email, then ..user1. Right: user1 card with rows active and sign_in_count tinted teal "copied". Step 1: green caption "nothing moves: user1 is still fully usable" and a ✓.',
    mo: ['Two new Strings.', 'Nothing moves.'],
    vo: "Change one thing and the picture changes. Give user two new Strings for both the username and the email. {s1} Now the only fields taken from user one are active and sign in count, which are both copied. Nothing moves, so user one is still completely valid.",
    why: 'The move depends on which fields come from the old instance.',
    svg: () => {
      const x = 40, y = 100, s = 16;
      return hd('When user1 survives') + rcode(x, y, 500, UPD2, { s }) + markIn(x, y, s, 1, UPD2[1], 'String::from', 'g') + markIn(x, y, s, 2, UPD2[2], 'String::from', 'g') +
        card(600, 100, 340, 'from user1', [['active', 'copied', 'c'], ['sign_in_count', 'copied', 'c']]) +
        frag(1, check(140, 330, 'g', 36) + t(180, 340, 'nothing moves: user1 is still fully usable', { s: 21, c: 'g', w: 600 }));
    } });

  /* ============ S3 · Tuple and unit-like structs ============ */
  const TS = ['struct Color(i32, i32, i32);', 'struct Point(i32, i32, i32);', '', 'let black = Color(0, 0, 0);', 'let origin = Point(0, 0, 0);'];
  add({ s: 3, ti: 'Tuple structs', b: '3',
    tech: 'A Rust panel (size 20): Color and Point tuple structs and two instances. Step 1: the type lists lit teal, label "a name for the whole; only types for the parts". Step 2: two cards, black: Color and origin: Point, with a rose ≠ between them, caption "each struct is its own type".',
    mo: ['Two tuple structs.', 'Types, no field names.', 'Two different types.'],
    vo: "Sometimes naming every field is overkill, but you still want a name for the whole. That's a tuple struct: the keyword struct, a name, and then just the types, in parentheses. {s1} Color and Point each hold three i32 values, with no field names. {s2} Even so, black and origin have different types. Each struct you define is its own type, whatever its fields are.",
    why: 'Tuple structs, and that a name makes a distinct type.',
    svg: () => {
      const x = 40, y = 90, s = 20;
      return hd('Tuple structs') + rcode(x, y, 460, TS, { s }) +
        frag(1, markIn(x, y, s, 0, TS[0], '(i32, i32, i32)', 'c') + markIn(x, y, s, 1, TS[1], '(i32, i32, i32)', 'c') + t(540, rY(y, s, 0.5) + 6, 'a name for the whole;', { s: 18, c: 'c', w: 600 }) + t(540, rY(y, s, 0.5) + 30, 'only types for the parts', { s: 18, c: 'c', w: 600 })) +
        frag(2, box(80, 340, 300, 70, 'c', { fo: 0.06, l: 'black: Color', ls: 20, lm: 1 }) + t(500, 385, '≠', { a: 'middle', s: 44, c: 'r', w: 800 }) + box(620, 340, 300, 70, 'c', { fo: 0.06, l: 'origin: Point', ls: 20, lm: 1 }) +
          t(500, 460, 'each struct you define is its own type', { a: 'middle', s: 20, c: 'g', w: 600 }));
    } });

  add({ s: 3, ti: 'Pause: a Point where a Color goes?', b: '3',
    tech: 'Gold question card: fn takes_color(c: Color) -> i32 and the call takes_color(Point(0, 0, 0)); "Does it compile?" Ring top right. Step 1: a terminal with the real E0308 error: "mismatched types", the call line, and the underline "expected `Color`, found `Point`".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "A function takes a Color. Can you pass it a Point made of the same three zeros? <gap 4> {s1} No. The compiler reports mismatched types: expected Color, found Point. The values inside are identical, but the types aren't, and that's the point of naming them: a function that wants a color can't be handed a position by mistake.",
    why: 'Checks that tuple structs are distinct types.',
    svg: () => hd('Your turn') + pz() + box(60, 90, 820, 150, 'a', { fo: 0.07 }) + rl(84, 132, 'fn takes_color(c: Color) -> i32 { c.0 }', { s: 18 }) + rl(84, 172, 'takes_color(Point(0, 0, 0));', { s: 18 }) + t(84, 216, 'Does it compile?', { s: 22, w: 700 }) +
      frag(1, term(60, 270, 880, ['error[E0308]: mismatched types', ' --> src/main.rs:9:17', '  |', '9 |     takes_color(Point(0, 0, 0));', '  |     ----------- ^^^^^^^^^^^^^^ expected `Color`, found `Point`', '  |     |', '  |     arguments to this function are incorrect'], { s: 14, title: 'cargo build · trimmed' }) + cross(910, 300, 'r', 34)) });

  add({ s: 3, ti: 'Using a tuple struct', b: '3',
    tech: 'A Rust panel: let origin = Point(0, 0, 0); Step 1: origin.0 / origin.1 / origin.2, label "by position, like a tuple". Step 2: let Point(x, y, z) = origin; with Point boxed gold, label "destructuring names the type".',
    mo: ['A Point.', 'By position.', 'Destructured, with its name.'],
    vo: "Otherwise a tuple struct works much like a tuple. {s1} You reach a value by its position: origin dot zero, dot one, dot two. {s2} And you can destructure it into separate variables, with one difference: you name the type. Let Point of x, y, z equals origin.",
    why: 'How to get values back out.',
    svg: () => {
      const x = 40, y = 100, s = 20, L = ['let origin = Point(0, 0, 0);', null, null, null];
      return hd('Using a tuple struct') + rcode(x, y, 500, L, { s }) +
        frag(1, rLine(x, y, s, 1, 'let a = origin.0;') + t(580, rY(y, s, 1) + 6, 'by position, like a tuple', { s: 18, c: 'b', w: 600 })) +
        frag(2, rLine(x, y, s, 3, 'let Point(x, y, z) = origin;') + markIn(x, y, s, 3, 'let Point(x, y, z) = origin;', 'Point', 'a') + t(580, rY(y, s, 3) + 6, 'destructuring names the type', { s: 18, c: 'a', w: 600 }));
    } });

  add({ s: 3, ti: 'Unit-like structs', b: '3',
    tech: 'A Rust panel (size 22): struct AlwaysEqual; and, at step 1, let subject = AlwaysEqual; label "no fields, no brackets". Step 2: a card "like the unit type ( )". Step 3: green caption "a type to hang behaviour on, with no data to store".',
    mo: ['No fields.', 'An instance.', 'Like ().', 'Behaviour without data.'],
    vo: "You can even define a struct with no fields at all: just the keyword, the name, and a semicolon. {s1} To make one, write its name: no curly brackets, no parentheses. {s2} These are called unit like structs, because they behave like the unit type, the empty pair of parentheses. {s3} Why bother? Sometimes you need a type to hang behaviour on, but there's no data to store. A test helper that compares equal to everything is one example.",
    why: 'The smallest struct, and what it is for.',
    svg: () => {
      const x = 40, y = 100, s = 22;
      return hd('Unit-like structs') + rcode(x, y, 460, ['struct AlwaysEqual;', null, null], { s }) +
        frag(1, rLine(x, y, s, 2, 'let subject = AlwaysEqual;') + t(540, rY(y, s, 1) + 6, 'no fields, no brackets', { s: 18, c: 'b', w: 600 })) +
        frag(2, box(540, 230, 300, 64, 'c', { fo: 0.06, l: 'like the unit type  ( )', ls: 20 })) +
        frag(3, t(60, 380, 'a type to hang behaviour on, with no data to store', { s: 21, c: 'g', w: 600 }));
    } });

  /* ============ S4 · Owning the data ============ */
  add({ s: 4, ti: 'Why String, not a string slice', b: '4',
    tech: 'Left: struct User with the two String fields lit green. Step 1: an instance box containing two text blocks, label "owned: lives exactly as long as the instance". Step 2: below, a second box whose field is an arrow out to a text block elsewhere, with a rose "?" and the label "borrowed: who keeps this alive?".',
    mo: ['Owned Strings.', 'Owned: lives with the instance.', 'Borrowed: lives somewhere else.'],
    vo: "Back to the user account. Its username and email are Strings, not string slices, and that's deliberate. {s1} A String is owned. Each User owns its own text, so the data is valid for exactly as long as the User is. {s2} A string slice is a reference to text owned by something else. If a struct holds one, something has to guarantee that text outlives the struct.",
    why: 'Why the definition uses owned types.',
    svg: () => {
      const x = 40, y = 90, s = 18;
      return hd('Why String, not a string slice') + rcode(x, y, 380, USER, { s }) + markIn(x, y, s, 2, USER[2], 'String', 'g') + markIn(x, y, s, 3, USER[3], 'String', 'g') +
        frag(1, R_(470, 90, 260, 120, 'g', 0.05, { rx: 10, sw: 1.6 }) + t(486, 116, 'a User', { s: 15, c: 'g', w: 700 }) + R_(486, 130, 228, 28, 'a', 0.12, { rx: 4, sw: 1.2 }) + t(496, 150, '"someusername123"', { s: 13, m: 1, c: 'a' }) + R_(486, 166, 228, 28, 'a', 0.12, { rx: 4, sw: 1.2 }) + t(496, 186, '"someone@example.com"', { s: 13, m: 1, c: 'a' }) +
          t(750, 140, 'owned: lives exactly', { s: 16, c: 'g', w: 600 }) + t(750, 164, 'as long as the instance', { s: 16, c: 'g', w: 600 })) +
        frag(2, R_(470, 260, 260, 90, 'r', 0.04, { rx: 10, sw: 1.6, dash: 1 }) + t(486, 286, 'a struct with &str', { s: 15, c: 'r', w: 700 }) + t(486, 322, 'username: &', { s: 14, m: 1, c: 'i' }) + arr(600, 317, 600, 400, 'r', { sw: 2 }) +
          R_(520, 404, 220, 30, 'a', 0.08, { rx: 4, sw: 1.2, dash: 1 }) + t(530, 424, 'text owned elsewhere', { s: 13, c: 'a' }) + t(770, 330, '?', { s: 40, c: 'r', w: 800 }) + t(750, 380, 'borrowed: who keeps', { s: 16, c: 'r', w: 600 }) + t(750, 404, 'this alive?', { s: 16, c: 'r', w: 600 }));
    } });

  const UREF = ['struct User {', '    active: bool,', '    username: &str,', '    email: &str,', '    sign_in_count: u64,', '}'];
  add({ s: 4, ti: 'Try a reference', b: '4',
    tech: 'Left: struct User with username: &str and email: &str (the &str lit rose). Step 1: right, a terminal with the real E0106 error for username: "missing lifetime specifier", the caret "expected named lifetime parameter", and the help with struct User<\'a> and &\'a str; a dim last line "…and the same for email". Step 2: caption "lifetimes: the promise that borrowed data lives long enough · for now, owned types".',
    mo: ['References in fields.', 'A lifetime is needed.', 'Owned types, for now.'],
    vo: "Try it. Swap the Strings for string slices and build. {s1} The compiler wants a lifetime specifier, once for each reference field, and suggests one: struct User with a lifetime parameter, and that lifetime on each reference. {s2} A lifetime is how you promise the compiler that the borrowed text lives long enough. That's a topic of its own. Until you need it, give your structs owned types like String, and the problem never comes up.",
    why: 'The real error, and the practical rule that follows.',
    svg: () => {
      const x = 30, y = 80, s = 15;
      return hd('Try a reference') + rcode(x, y, 290, UREF, { s }) + markIn(x, y, s, 2, UREF[2], '&str', 'r') + markIn(x, y, s, 3, UREF[3], '&str', 'r') +
        frag(1, term(340, 72, 630, ['error[E0106]: missing lifetime specifier', ' --> src/main.rs:3:15', '  |', '3 |     username: &str,', '  |               ^ expected named lifetime parameter', '  |', 'help: consider introducing a named lifetime parameter', '  |', "1 ~ struct User<'a> {", '2 |     active: bool,', "3 ~     username: &'a str,", '  |', '…and the same for email'], { s: 13.5, title: 'cargo build · trimmed' })) +
        frag(2, t(30, 470, 'a lifetime: the promise that borrowed data lives long enough', { s: 19, c: 'b', w: 600 }) + t(30, 506, 'until you need one, use owned types like String', { s: 19, c: 'g', w: 600 }));
    } });

  const ITEM = ['struct Item {', '    active: bool,', '    name: String,', '    tag: &str,', '    count: u64,', '}'];
  add({ s: 4, ti: 'Pause: which fields need a lifetime?', b: '4',
    tech: 'Gold question card: struct Item { active: bool, name: String, tag: &str, count: u64 } and "Which fields would need a lifetime?". Ring top right. Step 1: tag boxed rose with "a reference"; the other three get green ticks with "a plain value", "owned", "a plain value".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "One more. In this struct, which fields would need a lifetime? <gap 4> {s1} Only tag. It's the only reference. A bool and a u64 are plain values, and the String is owned, so none of them borrow anything.",
    why: 'Checks the owned-versus-borrowed distinction.',
    svg: () => {
      const x = 80, y = 110, s = 20;
      const notes = [null, ['a plain value', 'g'], ['owned', 'g'], ['a reference', 'r'], ['a plain value', 'g']];
      return hd('Your turn') + pz() + t(80, 92, 'Which fields would need a lifetime?', { s: 22, w: 700 }) + rcode(x, y, 380, ITEM, { s }) +
        frag(1, markIn(x, y, s, 3, ITEM[3], 'tag: &str', 'r') + notes.map((n, k) => n ? (n[1] === 'g' ? check(520, rY(y, s, k) + 8, 'g', 24) : cross(520, rY(y, s, k) + 8, 'r', 24)) + t(550, rY(y, s, k) + 6, n[0], { s: 17, c: n[1], w: 600 }) : '').join(''));
    } });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'Three shapes', b: '5',
    tech: 'Three cards appear one by one: named fields (struct User { email: String, … }, "names for the whole and the parts"); tuple struct (struct Point(i32, i32, i32);, "a name for the whole"); unit-like (struct AlwaysEqual;, "a name, and nothing more").',
    mo: ['Three shapes.', 'Named fields.', 'Tuple structs.', 'Unit-like structs.'],
    vo: "So a struct comes in three shapes. {s1} With named fields, when the pieces need names. {s2} A tuple struct, when the whole needs a name but the parts don't. {s3} And a unit like struct, for a type with no data at all.",
    why: 'The three forms side by side.',
    svg: () => {
      const C = [['struct User { email: String, … }', 'names for the whole and the parts', 'b'], ['struct Point(i32, i32, i32);', 'a name for the whole', 'v'], ['struct AlwaysEqual;', 'a name, and nothing more', 'c']];
      return hd('Three shapes') + C.map(([code, l, c], i) => frag(i + 1, R_(60, 100 + i * 130, 880, 104, c, 0.05, { rx: 10, sw: 1.6 }) + rl(84, 142 + i * 130, code, { s: 20 }) + t(84, 180 + i * 130, l, { s: 18, c, w: 600 }))).join('');
    } });

  add({ s: 5, ti: 'Data with names', b: '5',
    tech: 'A recap list: define (struct Name { field: Type }) · build (Name { field: value }, any order) · update (..other, non-Copy fields move) · own (String, not &str). Step 1: green line "data is half the story: a type can also carry what it can do".',
    mo: ['Recap.', 'What comes after data.'],
    vo: "To recap: a struct names a group of values and each value in it. You build instances with key value pairs in any order, read and write them with a dot, and copy from another with dot dot, remembering that anything that isn't Copy moves. And for now, the struct owns its data. {s1} That's the data side. A type can also carry what it can do, and that's where methods come in.",
    why: 'Closes on the four rules.',
    svg: () => {
      const R = [['define', 'struct Name { field: Type }', 'b'], ['build', 'Name { field: value }   any order', 'a'], ['update', '..other   non-Copy fields move', 'r'], ['own', 'String, not &str', 'g']];
      return hd('Data with names') + R.map(([k, v, c], i) => t(80, 130 + i * 62, k, { s: 22, c, w: 700 }) + rl(240, 130 + i * 62, v, { s: 19 })).join('') +
        frag(1, box(60, 400, 880, 70, 'g', { fo: 0.08, l: 'data is half the story: a type can also carry what it can do', ls: 20, lc: 'g' }));
    } });

  // numbering and timing: d defaults to an estimate from the narration (2.55 words a second, plus gaps, plus 2 s)
  let start = 0;
  F.forEach((f, i) => {
    f.no = i + 1;
    if (f.d == null) {
      const words = f.vo.replace(/\{s\d+\}|<gap [\d.]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      const gaps = [...f.vo.matchAll(/<gap ([\d.]+)>/g)].reduce((a, m) => a + +m[1], 0);
      f.d = Math.round(words / 2.55 + gaps + 2);
    }
    f.start = start; start += f.d;
  });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: start };
})(typeof window !== 'undefined' ? window : globalThis);
