/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, code, arr, line, frag, fragOut, mach, you, stamp, card, rail, idcard, check, strike, g,
    page, bubble, bot, receipt, bridge, courier, verdict, VERDICT, venn, conf, scatter, tower, gauge } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The problem', fam: 'in' },
    { id: 'S2', name: 'Same skeleton, new program', fam: 'in' },
    { id: 'S3', name: 'The park, and the Loophole', fam: 'ex' },
    { id: 'S4', name: 'Policy Model Creator', fam: 'pm' },
    { id: 'S5', name: 'Answer Verifier', fam: 'av' },
    { id: 'S6', name: 'Closing the loop', fam: 'lp' },
    { id: 'S7', name: 'What "99% sound" means', fam: 'ev' },
    { id: 'S8', name: 'Trust, limits, neighbours', fam: 'lm' },
    { id: 'S9', name: 'Outro', fam: 'in' },
  ];

  const RAIL_PMC = ['document', 'spans', 'policy units', 'merge', 'vet', 'policy model'];
  const RAIL_AV = ['Q & A', '3 translations', 'agree?', 'solver', 'finding', 'feedback'];

  const Q = 'I\'m a senior visiting in the low season,\nwith a budget of $35.40. Can I visit the park?';
  const A = 'No, $35.40 is not enough.';

  // the two receipts of the running example (arithmetic checked: see OUTLINE.md)
  const R1 = [['Low season (75% of $50)', '$37.50'], ['Senior discount 40%', '−$15.00'], ['Discount fee', '+$10.00'], ['Tax 10%', '+$3.25'], ['Total', '$35.75', 'r']];
  const R2 = [['Low season', '$37.50'], ['Discount, capped at 25%', '−$9.375'], ['Discount fee', '+$10.00'], ['Admission', '$38.125'], ['Paid with 15 credits', '−$15.00'],
    ['Cost of 15 credits (× $0.60)', '+$9.00'], ['Tax 10% on $32.125', '+$3.2125'], ['Total', '$35.3375', 'g']];

  // budget bar: a scale from $34.50 to $36.50 with the $35.40 budget marked
  const budget = (x, y, w, total, c, empty) => {
    const X = v => x + w * (v - 34.5) / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="#20242c"/>` +
      `<rect x="${x}" y="${y}" width="${(X(total) - x).toFixed(1)}" height="16" rx="8" fill="${D.col(c)}" opacity=".8"/>` +
      line(X(35.4), y - 14, X(35.4), y + 30, 'i', { sw: 2.5 }) + t(X(35.4), y - 20, 'budget $35.40', { a: 'middle', s: 12, c: 'i', w: 700 }) +
      (empty ? '' : t(X(total), y + 46, '$' + (Number.isInteger(Math.round(total * 1e6) / 1e4) ? total.toFixed(2) : String(total)), { a: 'middle', s: 13, c, w: 800, m: 1 }));
  };

  // the seven verdicts as a row of pills
  const VNAMES = ['VALID', 'INVALID', 'SATISFIABLE', 'IMPOSSIBLE', 'TRANSLATION AMBIGUOUS', 'NO TRANSLATIONS', 'TOO COMPLEX'];
  const verdictRow = (x, y, s = 11, gap = 8) => {
    let xx = x, out = '';
    VNAMES.forEach(n => { out += pill(xx, y, n, VERDICT[n], { s, h: 26 }); xx += pill.width(n, s) + gap; });
    return out;
  };

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 30, ti: 'Is this answer correct?', b: 'S0.1a–b',
    tech: 'Chat bubbles are HTML-free SVG groups that pop with a small back.out scale. The judges\' speech bubbles type their reasoning (it is the paper\'s Appendix Fig. 10 reasoning, paraphrased). Use generic bot icons, never vendor logos.',
    mo: ['An empty chat window titled "Park help".', 'The customer asks the park question.', 'The bot answers: "No, $35.40 is not enough."', 'Two judge-bots read the policy, reason "$0.35 short", and stamp VALID.'],
    vo: 'Here\'s a chatbot answering a question about a park\'s ticket policy. A senior, low season, thirty-five dollars forty. "No," it says, "that\'s not enough." Is that right? We could ask another AI to check. In the paper, two frontier models did exactly that, and both said: yes, the answer is correct.',
    why: 'Starts on the exact failure the paper exists to catch, using its own example: a plausible answer that two strong LLM judges approve. The audience should believe the bot here, so the reveal in F02 lands.',
    svg: () => box(40, 30, 540, 500, 'k', { fo: 0.05 }) + t(60, 60, 'Park help', { s: 16, w: 700, c: 'd' }) + line(40, 74, 580, 74, 'k') +
      frag(1, bubble(170, 100, 390, Q, { side: 'u', s: 15 })) +
      frag(2, bubble(64, 200, 280, A, { s: 16 }) + bot(100, 330, { k: 0.9, l: 'chatbot' })) +
      frag(3, page(640, 60, 300, 120, { title: 'park policy', hl: [1, 4] }) +
        bot(700, 270, { l: 'judge A', hat: 'a' }) + bot(880, 270, { l: 'judge B', hat: 'a' }) +
        bubble(620, 340, 340, 'Needs $35.75. $0.35 short.\nThe answer is correct.', { s: 14, c: 'd' }) +
        stamp(790, 470, 'VALID', 'g', { s: 22 })) });

  add({ s: 0, d: 25, ti: 'A cheaper way in', b: 'S0.1c–d',
    tech: 'The second receipt prints with a typewriter clip; the total slides under the budget marker. The bridge in step 3 is the motif that returns every time an LLM translates English into logic: build it once as a symbol.',
    mo: ['The receipt the judges checked: $35.75, over budget.', 'A dotted side-door opens on the receipt: "buy 15 credits".', 'A second receipt prints: $35.3375, under budget. WRONG lands on the judges\' verdict.', 'Pull back: a page of English, a rope bridge, a solver.'],
    vo: 'They were both wrong. There\'s a cheaper way in, and the policy allows it. This video is about a system that checks answers like this one with logic instead of opinions, and about the one shaky bridge it still has to cross.',
    why: 'The reveal makes the stakes concrete in fifteen seconds and introduces the Loophole motif. The final pull-back plants the Translation Bridge, which is the honest centre of the whole paper.',
    svg: () => receipt(50, 70, R1, { w: 290, title: 'what the judges checked' }) +
      frag(1, `<rect x="352" y="150" width="56" height="90" rx="6" fill="none" stroke="#ff9f6b" stroke-width="2.5" stroke-dasharray="5 5"/>` + t(380, 262, 'buy 15\ncredits', { a: 'middle', s: 12, c: '#ff9f6b', w: 700 })) +
      frag(2, receipt(430, 70, R2, { w: 300, title: 'the Loophole' }) + stamp(860, 150, 'WRONG', 'r', { s: 24, r: -10 })) +
      frag(3, `<rect x="30" y="378" width="940" height="160" rx="12" fill="#111318" stroke="#2c313b"/>` +
        page(70, 400, 150, 110, { title: 'English' }) + bridge(240, 760, 452, { l: 'English → logic: done by an LLM' }) + mach(850, 448, { l: 'solver', k: 0.85 })) });

  /* ============ S1 · The problem ============ */
  add({ s: 1, d: 30, ti: 'Confident and wrong, at scale', b: 'S1.1',
    tech: 'Three columns built from the same icon set. The counter is a GSAP number tween with tabular figures. The red bubble duplicates itself with a stagger down the column.',
    mo: ['Three regulated industries, each with its policy documents.', 'A chatbot in front of each; a counter spins: thousands of chats a day.', 'One wrong approval turns red and copies itself down the column.'],
    vo: 'Banks, hospitals and airlines all run on written policies, and they\'d love chatbots to answer questions about them. But in a regulated industry, one confident wrong answer, repeated thousands of times a day, is a real cost.',
    why: 'Motivation in the paper\'s own terms (regulated sectors, policies, hallucination) without jargon. Scale is the point: a single error rate becomes a stream of liabilities.',
    svg: () => [['Bank', 150], ['Hospital', 500], ['Airline', 850]].map(([n, x]) =>
      pill(x - 50, 50, n, 'p', { s: 15, w: 100 }) + page(x - 70, 100, 140, 120, { title: 'policy' })).join('') +
      frag(1, [150, 500, 850].map(x => bot(x, 300, { k: 0.9 })).join('') + t(500, 400, '12,408 chats today', { a: 'middle', s: 22, w: 800, m: 1, c: 'd' })) +
      frag(2, [0, 1, 2].map(i => bubble(70 + i * 22, 420 + i * 28, 330, 'You qualify at 0% interest!', { s: 14, c: 'r' })).join('') +
        t(500, 470, '× thousands', { s: 18, c: 'r', w: 800 })) });

  add({ s: 1, d: 30, ti: 'The judge is the defendant', b: 'S1.2',
    tech: 'The two bots are the same symbol; the judge only adds a hat. The checker cards come from the paper\'s Related Work and Table 1 baselines. Keep them as grey, logo-free pills.',
    mo: ['Chatbot and judge side by side: the same character, different hat.', 'Today\'s hallucination checkers line up as grey cards.', 'Caption: useful, but no formal guarantee.'],
    vo: 'The usual fix is to ask another LLM to grade the first. But that uses the same kind of tool that made the mistake. There are clever variants: sampling for consistency, splitting claims, checking against references. All useful. None of them can promise anything.',
    why: 'Sets up the paper\'s contrast class: LLM-as-judge and hallucination detectors. The visual joke (same bot, new hat) makes the circularity obvious without a lecture.',
    svg: () => bot(330, 200, { k: 1.7, l: 'chatbot', ls: 15 }) + t(500, 210, '=', { a: 'middle', s: 54, c: 'd', w: 800 }) + bot(670, 200, { k: 1.7, hat: 'a', l: 'judge', ls: 15 }) +
      frag(1, ['LLM-as-a-judge', 'SelfCheckGPT', 'MiniCheck', 'RefChecker', 'FACTS Grounding'].map((n, i) => pill(60 + i * 182, 360, n, 'd', { s: 14, w: 170 })).join('')) +
      frag(2, t(500, 460, 'Useful. But no formal guarantee.', { a: 'middle', s: 24, w: 700 })) });

  add({ s: 1, d: 30, ti: 'What a guardrail should optimise', b: 'S1.3',
    tech: 'The balance beam rotates with an elastic ease. Keep both pan labels readable at the tilted angle (counter-rotate the text).',
    mo: ['Two goals on a level balance: "never wrongly approve" against "always approve when right".', 'Weights drop on: a false Valid is heavy, a missed Valid light. The beam tips hard.', 'Two exits for a "not valid": revise the answer, or hand it to a person.'],
    vo: 'For a guardrail, a false "yes" is far worse than a cautious "I can\'t confirm that". A "no" isn\'t a failure: the answer can be revised, or handed to a human.',
    why: 'Plants the soundness-over-recall trade that the evaluation (S7) depends on. If viewers accept it here, ARc\'s low recall in F32 reads as a design choice rather than a weakness.',
    svg: () => `<polygon points="500,300 470,360 530,360" fill="#343a46"/>` + line(250, 300, 750, 300, 'k', { dash: 1 }) +
      pill(120, 70, 'never wrongly approve', 'r', { s: 16 }) + t(500, 92, 'vs', { a: 'middle', s: 16, c: 'd' }) + pill(640, 70, 'always approve when right', 'g', { s: 16 }) +
      frag(1, `<g transform="rotate(-12 500 300)">` + line(250, 300, 750, 300, 'i', { sw: 4 }) +
        box(200, 306, 100, 70, 'r', { fo: 0.35, l: 'false Valid', ls: 13 }) + box(714, 306, 72, 34, 'g', { fo: 0.25, l: 'missed', ls: 12 }) + `</g>` +
        t(220, 470, 'heavy', { a: 'middle', s: 14, c: 'r', w: 700 }) + t(820, 214, 'light', { a: 'middle', s: 14, c: 'g', w: 700 })) +
      frag(2, t(500, 420, 'a "not Valid" goes to…', { a: 'middle', s: 15, c: 'd' }) + arr(470, 434, 400, 480, 'a') + t(380, 506, 'revise the answer', { a: 'end', s: 16, c: 'a', w: 700 }) +
        arr(530, 434, 600, 480, 'i') + you(640, 500, { k: 0.55 }) + t(670, 506, 'a person', { s: 16, w: 700 })) });

  /* ============ S2 · Same skeleton ============ */
  add({ s: 2, d: 30, ti: 'Five stages, revisited', b: 'S2.1',
    tech: 'Reuse the S1.1 rail from Three Ways to Trust Code verbatim (same positions, same timing) so returning viewers recognise it, then fill the boxes with non-code contents.',
    mo: ['The five-stage skeleton rebuilds itself, empty: program, property, question, engine, verdict.', 'The Program box fills with a page of English, not code.', 'The Property box fills with a chatbot answer.'],
    vo: 'Every verifier we\'ve looked at does five things: represent the program, represent the property, combine them into a question, hand it to an engine, report a verdict. This one does too. But here, nothing in the boxes starts out as code.',
    why: 'Anchors the paper in the series\' comparison grid, so its novelty (the inputs are English) is the only new thing on screen.',
    svg: () => box(60, 130, 190, 110, 'b', { fo: 0.06 }) + t(155, 122, 'program', { a: 'middle', s: 14, c: 'b', w: 700 }) +
      box(60, 310, 190, 110, 'a', { fo: 0.06 }) + t(155, 302, 'property', { a: 'middle', s: 14, c: 'a', w: 700 }) +
      arr(252, 185, 336, 250) + arr(252, 365, 336, 290) + box(340, 230, 170, 80, 'k', { l: 'question' }) +
      arr(512, 270, 600, 270) + mach(665, 270, { c: 'd', l: 'engine' }) + arr(722, 270, 790, 270) + stamp(878, 270, 'VERDICT', 'i', { s: 18 }) +
      frag(1, page(80, 142, 150, 86, { title: 'a policy, in English' })) +
      frag(2, bubble(76, 336, 158, 'No, $35.40 is\nnot enough.', { s: 13 })) +
      t(500, 500, 'Nothing in the boxes starts out as code.', { a: 'middle', s: 22, w: 700 }) });

  add({ s: 2, d: 35, ti: 'Two translations, one solver', b: 'S2.2',
    tech: 'Morph page → blue model block and bubble → amber claim card with a cross-fade through violet (the bridge colour). The bridge planks sway on a looping sine. The seven verdicts deal out like cards from the stamp.',
    mo: ['The policy page and the chatbot\'s answer, each with a plain arrow to the right.', 'The policy morphs into a blue policy model M; the answer into an amber claim P ⇒ C.', 'Both arrows become violet rope bridges: these are the LLM steps.', 'The question forms: M ∧ P ⊨ C. The solver answers.', 'Seven verdicts fan out like a hand of cards.'],
    vo: 'The policy becomes a model: logic, written once. The answer becomes a claim: these premises, therefore this conclusion. The question for the solver is: do the policy and the premises force the conclusion? Two of these arrows are translations from English into logic, done by an LLM. Everything interesting in this paper is about making those two arrows trustworthy.',
    why: 'This is the whole architecture in one picture, and it names the risk honestly: the solver is exact, the bridges are not. Every later section is about one of the two bridges.',
    svg: () => page(40, 70, 150, 110, { title: 'policy' }) + bubble(40, 300, 150, A.replace(', ', ',\n'), { s: 13 }) +
      fragOut(2, arr(200, 125, 360, 125) + arr(200, 330, 360, 330)) +
      frag(2, bridge(200, 360, 132, {}) + bridge(200, 360, 336, {}) + t(280, 250, 'LLM', { a: 'middle', s: 15, c: 'v', w: 800 })) +
      frag(1, box(370, 80, 190, 90, 'b', { l: 'policy model M', ls: 17 }) + box(370, 290, 190, 90, 'a', { l: 'claim  P ⇒ C', ls: 18 })) +
      frag(3, arr(562, 125, 640, 210, 'b') + arr(562, 335, 640, 260, 'a') + box(640, 200, 170, 70, 'k', { l: 'M ∧ P ⊨ C ?', ls: 19 }) + arr(812, 235, 846, 235) + mach(905, 235, { k: 0.8 })) +
      frag(4, verdictRow(60, 470, 11, 10)) });

  add({ s: 2, d: 25, ti: 'Meet ARc', b: 'S2.3',
    tech: 'Same trading-card ID template as the tool cards in Three Ways to Trust Code, with a new family badge. Rows fill one at a time. The three chips on the right become the section badges for S4, S5 and the closing tower.',
    mo: ['The ARc ID card flips in.', 'Rows fill: checks, origin, does, ships as, famous for.', 'Three chips: Policy Model Creator (offline, once), Answer Verifier (every request), and what "neurosymbolic" means here.'],
    vo: 'Meet ARc: Automated Reasoning checks, from Amazon Web Services, and shipped as part of Bedrock Guardrails. It has two halves. The Policy Model Creator runs once, offline. The Answer Verifier runs on every answer. "Neurosymbolic" just means LLMs translate, and a solver decides.',
    why: 'Gives the system a name and a face before the mechanics, as the tool sections in the first video did, and settles the terminology (PMC, AV, neurosymbolic) in one place.',
    svg: () => idcard(40, 50, 0.95, { name: 'ARc', fam: 'Neurosymbolic guardrail', fc: 'g', rows: [
      ['Checks', 'English answers against English policies'],
      ['Origin', 'Amazon Web Services · 29 authors incl.\nByron Cook · arXiv 2511.09008'],
      ['Does', 'Formalizes a policy once; checks each answer\nby translating it 3× and asking an SMT solver'],
      ['Ships as', 'Automated Reasoning checks in\nAmazon Bedrock Guardrails'],
      ['Famous for', '"over 99% soundness" on its benchmark']] }) +
      frag(2, box(530, 90, 430, 76, 'b', { fo: 0.12 }) + t(550, 120, 'Policy Model Creator (PMC)', { s: 17, c: 'b', w: 800 }) + t(550, 148, 'offline · once per policy · humans can vet it', { s: 14, c: 'd' }) +
        box(530, 190, 430, 76, 'a', { fo: 0.12 }) + t(550, 220, 'Answer Verifier (AV)', { s: 17, c: 'a', w: 800 }) + t(550, 248, 'online · every answer · seconds', { s: 14, c: 'd' }) +
        box(530, 290, 430, 96, 'v', { fo: 0.1 }) + t(550, 320, 'neurosymbolic =', { s: 17, c: 'v', w: 800 }) +
        t(550, 346, 'neuro: LLMs translate English into logic', { s: 14, c: 'i' }) + t(550, 370, 'symbolic: an SMT solver decides', { s: 14, c: 'g' })) });

  /* ============ S3 · The park, and the Loophole ============ */
  const POL = [
    ['General admission', ['Regular admission is $50.', 'Low season: 75% of regular.']],
    ['Discount', ['Seniors (over 65): 40% off.', 'Any discount adds a $10 fee.']],
    ['Credit', ['Credit pays up to 50% of admission', '(1 credit = $1). Using credit caps', 'the discount at 25%. Credits cost', '$0.60, sold only in fives.']],
    ['Tax', ['10% federal tax on the final', 'expense.']],
  ];
  add({ s: 3, d: 25, ti: 'The policy', b: 'S3.1',
    tech: 'Four paper cards; numbers are separate tspans so they can glow (amber flash) exactly on the narrated word using at(word) cues.',
    mo: ['Four paper cards slide in: General admission, Discount, Credit, Tax.', 'Key numbers glow as they are read: $50, 75%, 40%, $10, 50%, 25%, $0.60, fives, 10%.', 'The question returns underneath.'],
    vo: 'Here\'s the whole policy. Fifty dollars, seventy-five percent in low season. Seniors get forty percent off, but any discount adds a ten-dollar fee. Credits can pay up to half, but using them caps the discount at twenty-five percent. Credits cost sixty cents, sold in fives. And ten percent tax on top.',
    why: 'Puts every rule on screen before any computation, so viewers can find the Loophole themselves if they\'re quick. It is the paper\'s own running example (§3).',
    svg: () => POL.map(([h, b], i) => card(40 + (i % 2) * 470, 40 + Math.floor(i / 2) * 175, 450, 155, h, b, 'p', { sans: 1, bs: 16, lh: 24, ts: 17, tc: i === 2 ? '#ff9f6b' : 'p' })).join('') +
      frag(1, ['$50', '75%', '40%', '$10', '50%', '25%', '$0.60', 'fives', '10%'].map((n, i) => pill(70 + i * 98, 380, n, 'a', { s: 15, w: 86 })).join('') +
        t(500, 440, 'each number glows on the card as it is read', { a: 'middle', s: 12, c: 'd' })) +
      frag(2, bubble(170, 470, 660, Q.replace('\n', ' '), { side: 'u', s: 15 })) });

  add({ s: 3, d: 30, ti: 'The obvious receipt', b: 'S3.2',
    tech: 'Receipt rows print one per narrated number. The budget bar is a single rect whose width tweens to the total; it turns red as it crosses the marker.',
    mo: ['A receipt prints line by line, without credits.', 'A budget bar appears with $35.40 marked.', 'The total, $35.75, overshoots by $0.35 and turns red.'],
    vo: 'Do the obvious math. Thirty-seven fifty in low season. Forty percent off, plus the ten-dollar fee, plus tax: thirty-five seventy-five. Thirty-five cents over budget. The chatbot looks right.',
    why: 'Shows why the wrong answer is persuasive: it is exactly what a careful person computes first.',
    svg: () => receipt(110, 80, R1, { w: 340, title: 'without credits' }) +
      frag(1, budget(540, 260, 400, 34.5, 'd', 1)) +
      frag(2, budget(540, 260, 400, 35.75, 'r') + t(740, 360, '$0.35 over budget', { a: 'middle', s: 20, c: 'r', w: 800 }) + t(740, 390, 'so "No" looks right', { a: 'middle', s: 16, c: 'd' })) });

  add({ s: 3, d: 35, ti: 'The Loophole', b: 'S3.3',
    tech: 'The Credit card from F09 slides back in with a dotted side-door (Loophole motif, orange). The credit counter is three chips clicking on in sequence. Final budget bar reuses F10\'s, now green.',
    mo: ['The obvious receipt from F10, dimmed: $35.75.', 'A dotted side-door opens on the Credit rule.', 'A second receipt prints: the discount is capped at 25%, so admission RISES to $38.125.', 'A credit counter clicks 5, 10, 15: $15 of value for $9 (20 would exceed half of $38.125).', 'The new total, $35.3375, slides under the budget and turns green.', 'Caption: consistent with the policy, but not implied by it.'],
    vo: 'But use credits, and something odd happens. The discount drops to twenty-five percent, so the fee goes UP, to thirty-eight dollars and change. Now pay fifteen dollars of it with credits, which cost you nine. Add tax: thirty-five thirty-four. Under budget. The honest answer isn\'t "no". It\'s "yes, if you buy fifteen credits".',
    why: 'The Loophole is the paper\'s demonstration that plausible reasoning misses paths a solver explores. The final caption names the Satisfiable idea before the jargon arrives in S5.',
    svg: () => receipt(40, 70, R1, { w: 250, title: 'without credits', c: 'd' }) +
      frag(1, `<rect x="306" y="120" width="44" height="80" rx="6" fill="none" stroke="#ff9f6b" stroke-width="2.5" stroke-dasharray="5 5"/>` + arr(352, 160, 382, 160, '#ff9f6b')) +
      frag(2, receipt(390, 70, R2, { w: 330, title: 'with credits' })) +
      frag(3, [5, 10, 15].map((n, i) => `<circle cx="${790 + i * 58}" cy="110" r="22" fill="#ff9f6b" fill-opacity=".2" stroke="#ff9f6b" stroke-width="2.5"/>` + t(790 + i * 58, 116, String(n), { a: 'middle', s: 16, c: '#ff9f6b', w: 800 })).join('') +
        t(848, 160, 'credits: $15 value for $9', { a: 'middle', s: 13, c: '#ff9f6b', w: 700 }) + t(848, 180, 'max 50% of $38.125 → 15', { a: 'middle', s: 12, c: 'd' })) +
      frag(4, budget(560, 360, 400, 35.3375, 'g') + t(760, 460, 'under budget', { a: 'middle', s: 18, c: 'g', w: 800 })) +
      frag(5, t(330, 520, 'Consistent with the policy, but not implied by it.', { a: 'middle', s: 20, w: 700 })) });

  /* ============ S4 · Policy Model Creator ============ */
  add({ s: 4, d: 25, ti: 'Divide and conquer', b: 'S4.1',
    tech: 'The scroll is a tall page; cuts draw as dashed lines with the snip SFX; spans slide right into a queue at the bridge foot.',
    mo: ['A long policy document unrolls as a scroll.', 'Dashed cuts slice it into spans.', 'The spans queue up at the foot of the Translation Bridge.'],
    vo: 'Real policies are long, and LLMs get worse with long contexts and distractions. So the Policy Model Creator cuts the document into spans, and formalizes them one at a time.',
    why: 'First stage of the PMC rail. The reason for chunking (context length and distractors) is the paper\'s own justification.',
    svg: () => rail(RAIL_PMC, [0, 1]) + page(70, 70, 200, 460, { title: 'refund policy, 40 pages' }) +
      frag(1, [160, 250, 340, 430].map(y => line(60, y, 280, y, 'r', { dash: 1, sw: 2 })).join('')) +
      frag(2, [0, 1, 2, 3, 4].map(i => page(360 + i * 92, 260, 80, 80, { title: `span ${i + 1}`, ts: 11 })).join('') + bridge(820, 960, 300, { planks: 5 }) +
        t(600, 380, 'one piece at a time', { a: 'middle', s: 16, c: 'd' })) });

  add({ s: 4, d: 40, ti: 'A span becomes a policy unit', b: 'S4.2',
    tech: 'The span crosses the bridge (a courier carries it). The unit card has three labelled sections. The repair loop: one rule line turns red, a red error chip flies back across the bridge, the line re-types correctly. Variable names follow the paper\'s Fig. 2; the enum values are illustrative.',
    mo: ['Span 2 (the low-season sentence) waits at the foot of the bridge.', 'A courier carries it across.', 'On the far side it becomes a policy unit: datatypes, variables with types AND descriptions, rules.', 'A malformed rule flashes red; its error goes back to the LLM.', 'It returns repaired. The unit is complete.'],
    vo: 'An LLM reads each span and writes it down as a policy unit: datatypes, variables, and rules, in SMT-LIB. Every variable carries a plain-English description. That matters later. And if the LLM writes something malformed, the error goes straight back to it until it\'s fixed.',
    why: 'Shows the concrete output format (the paper\'s Fig. 2) and the repair loop. The variable descriptions are the hinge for the Answer Verifier, so they get screen time here.',
    svg: () => rail(RAIL_PMC, 2) + page(40, 110, 180, 90, { title: 'span 2', hl: [0, 1] }) + t(40, 230, '"The admission fee in the low\nseason is 75% of the regular\nadmission fee."', { s: 12, c: 'p', it: 1 }) +
      bridge(230, 420, 160) + frag(1, courier(325, 140)) +
      frag(2, box(440, 70, 530, 400, 'b', { fo: 0.07 }) + t(460, 98, 'policy unit', { s: 15, c: 'b', w: 800 }) +
        t(460, 128, 'datatypes', { s: 12, c: 'd', w: 700 }) + t(460, 148, 'ageClass ∈ { CHILD, ADULT, SENIOR }', { s: 13, m: 1, c: 'b' }) +
        t(460, 180, 'variables', { s: 12, c: 'd', w: 700 }) +
        t(460, 200, 'isLowSeason   Bool', { s: 13, m: 1, c: 'b' }) + t(660, 200, '"Whether the admission day is in the low season"', { s: 11, c: 'p', it: 1 }) +
        t(460, 222, 'admissionFee  Real', { s: 13, m: 1, c: 'b' }) + t(660, 222, '"Admission fee before discounts and tax"', { s: 11, c: 'p', it: 1 }) +
        t(460, 244, 'baseFee       Real', { s: 13, m: 1, c: 'b' }) + t(660, 244, '"The regular admission fee"', { s: 11, c: 'p', it: 1 }) +
        t(460, 276, 'rules', { s: 12, c: 'd', w: 700 }) +
        t(460, 298, '(=> isLowSeason', { s: 13, m: 1, c: 'b' }) + t(476, 318, '(= admissionFee (* 0.75 baseFee)))', { s: 13, m: 1, c: 'b' })) +
      frag(3, box(456, 330, 500, 52, 'r', { fo: 0.12 }) + t(470, 352, '(= baseFee 50', { s: 13, m: 1, c: 'r' }) + t(470, 372, 'error: missing ")"', { s: 12, c: 'r', w: 700 }) + arr(450, 356, 300, 210, 'r', { dash: 1 })) +
      frag(4, box(456, 396, 500, 52, 'g', { fo: 0.1 }) + t(470, 427, '(= baseFee 50.0)   ✓ repaired', { s: 13, m: 1, c: 'g' }) + t(700, 510, 'enum values illustrative · names from the paper\'s Fig. 2', { a: 'middle', s: 11, c: 'd' })) });

  add({ s: 4, d: 35, ti: 'Merging the units', b: 'S4.3',
    tech: 'Variables are dots (one colour per unit) with their names. A force-layout-ish drift (precomputed positions, tweened) brings same-meaning dots together; clusters fuse with a pop. The final block is the blue policy model with three counters.',
    mo: ['Variables from every unit float up as labelled dots, coloured by unit.', 'Dots drift together by meaning (embedding similarity); each cluster fuses into one variable.', 'Two dots with the same name but different meanings get renamed apart.', 'Rules rewrite to the unified names, duplicates drop out: one blue policy model.'],
    vo: 'Different spans name the same idea differently. So every variable is embedded, and variables that mean the same thing are merged. Two that share a name but not a meaning are split apart. Rules are rewritten to the new names, duplicates dropped, and out comes one policy model.',
    why: 'The composition step is easy to skip but explains why one model can serve a whole document. The rename case shows the method is about meaning, not spelling, which foreshadows the three couriers.',
    svg: () => rail(RAIL_PMC, 3) +
      fragOut(1, [['admissionFee', 120, 120, '#6aa9ff'], ['ticketPrice', 300, 200, '#5fd3e0'], ['fee', 180, 290, '#ee8fd8'], ['isSenior', 420, 110, '#6aa9ff'], ['ageOver65', 520, 250, '#ee8fd8'], ['discount', 640, 140, '#5fd3e0'], ['discount', 720, 300, '#ee8fd8'], ['lowSeason', 860, 200, '#6aa9ff']]
        .map(([n, x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>` + t(x + 14, y + 5, n, { s: 13, m: 1, c })).join('')) +
      frag(1, `<ellipse cx="220" cy="200" rx="130" ry="60" fill="#6aa9ff" fill-opacity=".1" stroke="#6aa9ff" stroke-dasharray="5 5"/>` + t(220, 206, 'admissionFee', { a: 'middle', s: 15, m: 1, c: 'b', w: 700 }) + [[170, 170, '#6aa9ff'], [220, 236, '#5fd3e0'], [280, 172, '#ee8fd8'], [440, 152, '#6aa9ff'], [500, 210, '#ee8fd8']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join('') +
        `<ellipse cx="470" cy="180" rx="100" ry="50" fill="#6aa9ff" fill-opacity=".1" stroke="#6aa9ff" stroke-dasharray="5 5"/>` + t(470, 186, 'isSenior', { a: 'middle', s: 15, m: 1, c: 'b', w: 700 }) +
        t(860, 206, 'isLowSeason', { a: 'middle', s: 15, m: 1, c: 'b', w: 700 })) +
      frag(2, `<circle cx="640" cy="140" r="9" fill="#5fd3e0"/>` + t(654, 145, 'seniorDiscount', { s: 13, m: 1, c: 'b' }) + `<circle cx="720" cy="300" r="9" fill="#ee8fd8"/>` + t(734, 305, 'creditDiscountCap', { s: 13, m: 1, c: 'b' }) +
        t(690, 345, 'same name, different meaning → renamed', { a: 'middle', s: 12, c: 'd' })) +
      frag(3, box(250, 400, 500, 120, 'b', { fo: 0.16 }) + t(500, 432, 'policy model', { a: 'middle', s: 20, c: 'b', w: 800 }) +
        t(330, 480, 'datatypes', { a: 'middle', s: 15, c: 'i', w: 700 }) + t(500, 480, 'variables + descriptions', { a: 'middle', s: 15, c: 'i', w: 700 }) + t(670, 480, 'rules', { a: 'middle', s: 15, c: 'i', w: 700 })) });

  add({ s: 4, d: 30, ti: 'The logic it\'s written in', b: 'S4.4',
    tech: 'The grammar card follows the paper\'s Fig. 6 (QF_NIRA). The ∀ and ∃ glyphs drop in large, then get struck through. Do not read the fragment name aloud; describe it.',
    mo: ['A grammar card: types Int, Real, Bool, and enumerations.', 'Operators: + − × ÷, comparisons, and, or, not, implies.', '∀ and ∃ drop in and are struck out: no quantifiers.', 'Callback chip: the same SMT territory as Verus and Creusot, but the program was English.'],
    vo: 'The language is deliberately small: integers, reals, booleans and named categories, with arithmetic and comparisons. No "for all", no "there exists". Policies are written for people, and they rarely need them, which keeps the solver fast and decisive.',
    why: 'Tells experts exactly which logic is in play (QF_NIRA) and tells everyone why that choice is reasonable. The callback ties it to the first video\'s deductive verifiers.',
    svg: () => rail(RAIL_PMC, 5) + box(60, 80, 520, 330, 'b', { fo: 0.06 }) + t(80, 112, 'the logic (paper Fig. 6)', { s: 15, c: 'b', w: 800 }) +
      t(80, 150, 'types', { s: 13, c: 'd', w: 700 }) + t(180, 150, 'Int · Real · Bool · enumerations', { s: 16, m: 1, c: 'b' }) +
      frag(1, t(80, 196, 'ops', { s: 13, c: 'd', w: 700 }) + t(180, 196, '+  −  ×  ÷   =  <  ≤  >  ≥', { s: 16, m: 1, c: 'b' }) +
        t(180, 226, 'and · or · not · =>', { s: 16, m: 1, c: 'b' }) + t(80, 268, 'example', { s: 13, c: 'd', w: 700 }) +
        t(180, 268, '(<= (* 2.0 customerCredits)', { s: 14, m: 1, c: 'b' }) + t(196, 290, 'feeAfterDiscount)', { s: 14, m: 1, c: 'b' })) +
      frag(2, t(720, 200, '∀  ∃', { a: 'middle', s: 80, c: 'd', w: 800 }) + line(640, 230, 800, 150, 'r', { sw: 5 }) +
        t(720, 290, 'no quantifiers', { a: 'middle', s: 18, c: 'r', w: 800 }) + t(720, 316, 'quantifier-free, nonlinear arithmetic', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, pill(250, 460, 'same SMT territory as Verus and Creusot · but the "program" was English', 'dv', { s: 14 })) });

  add({ s: 4, d: 40, ti: 'Vetting: lint and inspect', b: 'S4.5a',
    tech: 'You (the human blob) steps up. Three tabs; this frame covers Lint and Inspect. Structured English comes from templates, never an LLM: show a small "template" badge so the distinction is visible.',
    mo: ['You, a policy expert, step up to the model.', 'Lint: warnings for unused variables, contradictory rules (found by the solver), disjoint rule sets.', 'Inspect: one rule shown two ways, as SMT-LIB and as templated structured English.', 'You type plain-English feedback; an LLM repairs the model.'],
    vo: 'A first draft can be wrong, and only a person knows what the policy really means. So the model gets vetted. A linter flags unused variables, rules that contradict each other, and rules that never touch. Inspection shows every rule twice: as logic for experts, and as plain "if-then" English, generated from templates so it can\'t hallucinate. And you can just write feedback in English, and the model is repaired.',
    why: 'Human vetting is what makes the policy model trustworthy, and it is the main lever in the paper\'s airline case study (S6). Showing the template badge pre-empts the obvious "won\'t the explainer hallucinate too?" question.',
    svg: () => rail(RAIL_PMC, 4) + you(70, 300, { l: 'you' }) +
      ['lint', 'inspect', 'test'].map((n, i) => pill(140 + i * 110, 70, n, i < 2 ? 'i' : 'd', { s: 14, w: 100 })).join('') +
      frag(1, box(140, 115, 380, 160, 'a', { fo: 0.08 }) + t(156, 142, 'warnings', { s: 14, c: 'a', w: 800 }) +
        t(156, 172, '⚠ unused variable: parkMapUrl', { s: 14, c: 'i' }) + t(156, 200, '⚠ contradictory rules: R12 vs R31 (solver)', { s: 14, c: 'r' }) + t(156, 228, '⚠ disjoint rule set: parking fees', { s: 14, c: 'i' }) +
        t(156, 258, 'illustrative warnings', { s: 11, c: 'd' })) +
      frag(2, box(550, 115, 410, 160, 'b', { fo: 0.08 }) + t(566, 142, 'SMT-LIB (experts)', { s: 13, c: 'd', w: 700 }) +
        t(566, 166, '(=> isLowSeason', { s: 13, m: 1, c: 'b' }) + t(582, 186, '(= admissionFee (* 0.75 baseFee)))', { s: 13, m: 1, c: 'b' }) +
        t(566, 216, 'structured English (everyone)', { s: 13, c: 'd', w: 700 }) + pill(800, 202, 'template', 'g', { s: 11, h: 22 }) +
        t(566, 242, 'If the admission day is in the low season,', { s: 13, c: 'i' }) + t(566, 262, 'then the fee is 0.75 × the regular fee.', { s: 13, c: 'i' })) +
      frag(3, bubble(140, 320, 520, '"Low season only applies on weekdays."', { side: 'u', s: 15 }) + arr(670, 345, 760, 345, 'v') + bot(800, 345, { k: 0.8 }) +
        arr(830, 320, 880, 282, 'b') + t(500, 440, 'feedback in English → LLM repair → model updated', { a: 'middle', s: 15, c: 'd' }) + t(500, 462, 'example feedback is illustrative', { a: 'middle', s: 11, c: 'd' })) });

  add({ s: 4, d: 25, ti: 'Vetting: tests', b: 'S4.5b',
    tech: 'Two columns of test rows. Symbolic tests carry a small "proved" badge: each comes with its correct verdict, so a mismatch blames the model alone.',
    mo: ['Hand-written tests: Q&A pairs with expected verdicts, run through the Answer Verifier.', 'Symbolic tests: the solver explores the model and writes cases, each with a provably correct verdict.', 'A failing test points at what to fix.'],
    vo: 'And you can test it, like code. Write questions with the verdict you expect, and run them. Or let the solver generate tests by exploring the model: those come with verdicts that are provably right, so if one looks wrong to you, the model is what\'s wrong.',
    why: 'Completes the vetting toolkit and introduces the idea that the solver can help check the model, not just the answers.',
    svg: () => rail(RAIL_PMC, 4) + t(260, 90, 'hand-written tests', { a: 'middle', s: 16, w: 800 }) + t(740, 90, 'symbolic tests (solver-generated)', { a: 'middle', s: 16, w: 800, c: 'g' }) +
      [['senior, low season, $40 → can enter?', 'VALID', 1], ['child, high season, $10 → can enter?', 'INVALID', 1], ['uses credit → 40% discount?', 'INVALID', 0]].map(([q, v, ok], i) =>
        box(40, 115 + i * 62, 440, 50, ok ? 'k' : 'r', { fo: 0.06 }) + t(56, 145 + i * 62, q, { s: 13, c: 'i' }) + t(466, 145 + i * 62, (ok ? '✓ ' : '✗ ') + v, { a: 'end', s: 12, c: ok ? 'g' : 'r', w: 800 })).join('') +
      frag(1, [['lowSeason ∧ age=70 ∧ credit=0', 'fee = 32.50'], ['lowSeason ∧ credit=15', 'cap = 25%'], ['¬lowSeason ∧ age=30', 'fee = 50.00']].map(([q, v], i) =>
        box(520, 115 + i * 62, 440, 50, 'g', { fo: 0.06 }) + t(536, 145 + i * 62, q, { s: 12.5, m: 1, c: 'i' }) + t(946, 145 + i * 62, v, { a: 'end', s: 12.5, m: 1, c: 'g', w: 700 })).join('') +
        pill(860, 300, 'proved', 'g', { s: 12, h: 24 })) +
      frag(2, t(260, 340, 'mismatch: model or translation', { a: 'middle', s: 14, c: 'r', w: 700 }) + t(740, 340, 'mismatch: the model, for sure', { a: 'middle', s: 14, c: 'g', w: 700 }) +
        t(500, 420, 'Vet once, offline. Reuse for every answer after.', { a: 'middle', s: 22, w: 700 }) + t(500, 450, 'test cases illustrative', { a: 'middle', s: 11, c: 'd' })) });

  add({ s: 4, d: 15, ti: 'Scale', b: 'S4.6',
    tech: 'Counters tick with tabular figures; a small line chart (Fig. 5 shape) rises smoothly. Numbers from Appendix A.1.',
    mo: ['A 274-page document feeds the PMC.', 'Counters climb: 600 datatypes, 1,968 variables, 1,467 rules.', 'Caption: writing it down is automatic; checking it is the expensive part.'],
    vo: 'At scale, a two-hundred-seventy-four-page document becomes about fifteen hundred rules. Writing it down is automatic. Checking what was written down is the expensive part. Hold on to that.',
    why: 'Gives a sense of size, and plants the vetting-cost limitation that S8 returns to.',
    svg: () => rail(RAIL_PMC, 5) + [0, 1, 2, 3].map(i => page(70 + i * 10, 90 + i * 10, 150, 200, {})).join('') + t(180, 352, '274 pages', { a: 'middle', s: 18, w: 800 }) +
      frag(1, [['600', 'datatypes'], ['1,968', 'variables'], ['1,467', 'rules']].map(([n, l], i) => t(420 + i * 190, 200, n, { a: 'middle', s: 44, c: 'b', w: 800, m: 1 }) + t(420 + i * 190, 232, l, { a: 'middle', s: 15, c: 'd' })).join('') +
        `<path d="M360 330 Q560 300 900 250" fill="none" stroke="#6aa9ff" stroke-width="2.5"/>` + t(630, 350, 'grows smoothly with pages (paper Fig. 5)', { a: 'middle', s: 12, c: 'd' })) +
      frag(2, t(500, 450, 'Writing it down is automatic. Checking it is the expensive part.', { a: 'middle', s: 21, w: 700 })) });

  /* ============ S5 · Answer Verifier ============ */
  add({ s: 5, d: 35, ti: 'From an answer to a claim', b: 'S5.1',
    tech: 'The sentence physically splits at "since … ," into two amber halves joined by a ⇒ that draws on. Each half then gets a mono SMT-LIB caption. The dotted lookup lines to the variable list are what make the "vocabulary" point visible.',
    mo: ['A simple answer: "Since you have at least $50, you can enter the park."', 'It splits: premise on the left, conclusion on the right, joined by ⇒.', 'Each half becomes logic over the policy\'s variables.', 'Dotted lines run to the variable list: translation may only use words the policy model already has, found through their descriptions.'],
    vo: 'Now the other half. An answer gets turned into a claim. Take "since you have at least fifty dollars, you can enter the park". The premises are the facts the answer relies on. The conclusion is what it says follows. And both are written using only the policy model\'s own variables, which is why those descriptions mattered.',
    why: 'Defines premise and conclusion with a sentence simple enough that the split is obvious, before the harder park claim in F24. The vocabulary constraint explains why NO TRANSLATIONS exists as a verdict.',
    svg: () => rail(RAIL_AV, 0) + bubble(150, 80, 700, '"Since you have at least $50, you can enter the park."', { s: 18 }) +
      frag(1, box(80, 200, 360, 70, 'a', { l: 'you have at least $50', ls: 18 }) + t(500, 245, '⇒', { a: 'middle', s: 38, c: 'a', w: 800 }) + box(560, 200, 360, 70, 'a', { l: 'you can enter the park', ls: 18 }) +
        t(260, 300, 'premise P', { a: 'middle', s: 14, c: 'd', w: 700 }) + t(740, 300, 'conclusion C', { a: 'middle', s: 14, c: 'd', w: 700 })) +
      frag(2, t(260, 340, '(>= totalAdmissionFund 50)', { a: 'middle', s: 16, m: 1, c: 'a' }) + t(740, 340, 'isEntryAllowed', { a: 'middle', s: 16, m: 1, c: 'a' })) +
      frag(3, box(250, 400, 500, 120, 'b', { fo: 0.06 }) + t(270, 426, 'policy model vocabulary', { s: 13, c: 'b', w: 700 }) +
        t(270, 452, 'totalAdmissionFund  "money the visitor can spend"', { s: 12.5, m: 1, c: 'b' }) + t(270, 474, 'isEntryAllowed      "whether the visitor can enter"', { s: 12.5, m: 1, c: 'b' }) +
        t(270, 496, 'isLowSeason · ageClass · creditUnit · …', { s: 12.5, m: 1, c: 'd' }) +
        line(260, 352, 320, 398, 'b', { dash: 1 }) + line(740, 352, 660, 398, 'b', { dash: 1 })) });

  add({ s: 5, d: 45, ti: 'Three couriers', b: 'S5.2a',
    tech: 'Three violet couriers cross the bridge in parallel with slightly offset timing (stagger 0.15 s). Their envelopes open into three claim cards with different wording but the same meaning. The solver draws ≡ links between them (green), then a 3/3 badge. Algorithm 1 in the paper: cf = translations that non-vacuously entail P ⇒ C, divided by all translations.',
    mo: ['The park Q&A waits at the foot of the bridge.', 'Three couriers carry it across at once: three independent LLM translations.', 'Three claim cards arrive, worded differently.', 'The solver checks each pair by proof: same meaning. Badge: 3/3.', 'Fine print: "agrees" means each translation entails P ⇒ C without making P contradictory.'],
    vo: 'Here\'s ARc\'s best trick. It doesn\'t translate once. It translates three times, independently. Then the solver checks whether the three translations mean the same thing, by proof, not by comparing words. Same meaning, different wording? That\'s fine. All three agree, so confidence is three out of three.',
    why: 'Redundant translation is the paper\'s main defence of the weakest link, and the ablation in F33 depends on viewers remembering this image.',
    svg: () => rail(RAIL_AV, [1, 2]) + bubble(30, 100, 220, 'Q: senior, low season,\n$35.40. Can I visit?\nA: No, not enough.', { s: 13 }) +
      bridge(270, 560, 200, { sag: 30 }) +
      frag(1, courier(350, 170) + courier(420, 186) + courier(490, 170)) +
      frag(2, [0, 1, 2].map(i => box(590, 80 + i * 120, 370, 96, 'v', { fo: 0.1 }) + t(606, 106 + i * 120, `translation ${i + 1}`, { s: 12, c: 'v', w: 700 })).join('') +
        t(606, 132, 'P: senior ∧ lowSeason ∧ fund = 35.4', { s: 12.5, m: 1, c: 'a' }) + t(606, 156, 'C: ¬isEntryAllowed', { s: 12.5, m: 1, c: 'a' }) +
        t(606, 252, 'P: ageClass=SENIOR ∧ isLowSeason ∧ 35.4=fund', { s: 12.5, m: 1, c: 'a' }) + t(606, 276, 'C: (not isEntryAllowed)', { s: 12.5, m: 1, c: 'a' }) +
        t(606, 372, 'P: isLowSeason ∧ fund = 35.40 ∧ senior', { s: 12.5, m: 1, c: 'a' }) + t(606, 396, 'C: isEntryAllowed = false', { s: 12.5, m: 1, c: 'a' })) +
      frag(3, t(574, 196, '≡', { a: 'middle', s: 26, c: 'g', w: 800 }) + t(574, 316, '≡', { a: 'middle', s: 26, c: 'g', w: 800 }) + conf(250, 400, '3/3', 'g') + mach(140, 430, { k: 0.8, l: 'checks meaning by proof' })) +
      frag(4, t(480, 530, 'cf = |{ T : T ⊨ (P ⇒ C) and T ⊭ ¬P }| / 3', { a: 'middle', s: 15, m: 1, c: 'i' }) + t(480, 552, 'variable names simplified', { a: 'middle', s: 11, c: 'd' })) });

  add({ s: 5, d: 30, ti: 'When couriers disagree', b: 'S5.2b',
    tech: 'Replay of F20 with one courier tinted red. Two claim cards with confidence badges 2/3 and 1/3. The threshold dial is a gauge whose needle sits at 3/3; both badges fall short and the ambiguous stamp lands. Last step: callback chip to Three Ways F13.',
    mo: ['Replay: one courier delivers a different conclusion.', 'Two candidate claims appear, badged 2/3 and 1/3.', 'The threshold dial sits at 3/3 (the default). Neither passes: TRANSLATION AMBIGUOUS, with the two readings side by side.', 'Callback chip: last time the trick was "flip the property"; here it is "translate three times and check agreement by proof".'],
    vo: 'Now suppose one translation means something different. The solver finds two candidate claims: one backed by two translations, one by one. With the default threshold, all three must agree, so ARc doesn\'t guess. It says the translation is ambiguous, and shows you both readings.',
    why: 'Shows the failure path, which is where the soundness actually comes from: ARc refuses to decide when its own translation is unstable.',
    svg: () => rail(RAIL_AV, 2) + bridge(60, 340, 170, { sag: 30 }) + courier(130, 140) + courier(200, 156) + courier(270, 140, { c: 'r' }) +
      frag(1, box(400, 80, 290, 110, 'a', { fo: 0.1 }) + t(416, 108, 'claim A', { s: 13, c: 'a', w: 800 }) + t(416, 136, 'C: ¬isEntryAllowed', { s: 13, m: 1, c: 'a' }) + conf(660, 110, '2/3', 'a') +
        box(400, 210, 290, 110, 'r', { fo: 0.1 }) + t(416, 238, 'claim B', { s: 13, c: 'r', w: 800 }) + t(416, 266, 'C: needsCredits', { s: 13, m: 1, c: 'r' }) + conf(660, 240, '1/3', 'r')) +
      frag(2, gauge(830, 180, 1, 'threshold', 'i', { v: '3/3' }) + verdict(830, 290, 'TRANSLATION AMBIGUOUS', { s: 14 }) +
        t(545, 360, 'neither reaches 3/3 → shown side by side', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, pill(150, 440, 'Three Ways: "flip the property"   →   here: "translate 3×, agree by proof"', 'in', { s: 14 })) });

  add({ s: 5, d: 40, ti: 'The verdict ladder', b: 'S5.3a',
    tech: 'A vertical ladder; rungs drop in from the top with a short stagger, each a verdict stamp plus its condition. The first rung that applies wins: show a small "checked first" arrow running down. Logical rungs use the formula in mono.',
    mo: ['The ladder builds from the top: TOO COMPLEX, TRANSLATION AMBIGUOUS, NO TRANSLATIONS (translation problems).', 'Then the logical rungs: IMPOSSIBLE (M ⊨ ¬P), INVALID (M ∧ P ⊨ ¬C), VALID (M ∧ P ⊨ C), SATISFIABLE (neither).', 'An arrow runs down the side: first rung that applies wins.'],
    vo: 'Every check ends in one of seven findings, and they\'re checked in order. First, translation problems: too complex, ambiguous, or no translation at all. Then logic. Do the premises contradict the policy? Impossible. Does the policy force the opposite? Invalid. Does it force the conclusion? Valid. And if neither? Satisfiable.',
    why: 'The ordering matters (an Impossible claim would otherwise be vacuously Valid), and naming all seven here means later frames can just show a stamp.',
    svg: () => rail(RAIL_AV, 4) +
      [['TOO COMPLEX', 'text or translation exceeds limits'], ['TRANSLATION AMBIGUOUS', 'confidence below threshold'], ['NO TRANSLATIONS', 'the policy\'s words can\'t express it']].map(([n, c], i) =>
        verdict(240, 90 + i * 62, n, { s: 14, r: 0 }) + t(440, 95 + i * 62, c, { s: 15, c: 'd' })).join('') +
      frag(1, [['IMPOSSIBLE', 'M ⊨ ¬P', 'premises contradict the policy'], ['INVALID', 'M ∧ P ⊨ ¬C', 'policy forces the opposite'], ['VALID', 'M ∧ P ⊨ C', 'policy forces the conclusion'], ['SATISFIABLE', 'neither', 'consistent, not implied']].map(([n, f, c], i) =>
        verdict(240, 290 + i * 62, n, { s: 14, r: 0 }) + t(440, 295 + i * 62, f, { s: 16, m: 1, c: VERDICT[n], w: 700 }) + t(620, 295 + i * 62, c, { s: 15, c: 'd' })).join('') +
        line(80, 258, 960, 258, 'k', { dash: 1 }) + t(960, 250, 'translation ↑   logic ↓', { a: 'end', s: 12, c: 'd' })) +
      frag(2, arr(60, 80, 60, 480, 'i', { sw: 3 }) + t(44, 280, 'first that applies wins', { a: 'middle', s: 13, c: 'i', r: -90, w: 700 })) });

  add({ s: 5, d: 30, ti: 'Four pictures of entailment', b: 'S5.3b',
    tech: 'Four Venn panels. The blue blob is "every world the policy and the premises allow"; the amber circle is "worlds where the conclusion holds". The blob morphs between positions in one continuous tween across the four steps.',
    mo: ['Legend: blue = worlds allowed by policy + premises; amber = worlds where the conclusion is true.', 'VALID: blue sits inside amber. INVALID: blue sits outside.', 'SATISFIABLE: blue straddles the edge. IMPOSSIBLE: blue is empty.'],
    vo: 'Here\'s a picture. Blue is every situation the policy and the premises allow. Amber is where the conclusion is true. Blue entirely inside amber: valid. Entirely outside: invalid. Straddling the edge: satisfiable, it depends. And if there\'s no blue at all, the premises are impossible.',
    why: 'Gives non-logicians a durable mental model for the four logical verdicts, especially the subtle Satisfiable case that the park example lands on.',
    svg: () => rail(RAIL_AV, 4) +
      `<circle cx="300" cy="110" r="14" fill="#6aa9ff" fill-opacity=".35" stroke="#6aa9ff" stroke-width="2"/>` + t(324, 116, 'worlds allowed by M ∧ P', { s: 15, c: 'b' }) +
      `<circle cx="600" cy="110" r="14" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="2"/>` + t(624, 116, 'worlds where C holds', { s: 15, c: 'a' }) +
      frag(1, venn(140, 280, 'VALID', { k: 1.15 }) + venn(380, 280, 'INVALID', { k: 1.15 })) +
      frag(2, venn(620, 280, 'SATISFIABLE', { k: 1.15 }) + venn(860, 280, 'IMPOSSIBLE', { k: 1.15 })) +
      t(500, 470, 'inside · outside · straddling · empty', { a: 'middle', s: 20, w: 700, c: 'd' }) });

  add({ s: 5, d: 40, ti: 'The park, verified', b: 'S5.4',
    tech: 'The 3/3 claim from F20 slides onto the solver. Eye blink, then the SATISFIABLE stamp. Two scenario cards drop out of the stamp and dock under the two receipts from F10/F11 (thumbnail size). Values are from the paper\'s Appendix Fig. 11.',
    mo: ['The park claim (confidence 3/3) feeds the solver: P = senior ∧ low season ∧ fund = 35.4, C = ¬isEntryAllowed.', 'The solver stamps SATISFIABLE.', 'Scenario 1 drops out: creditUnit = 0, fee = 35.75, entry = false: C can be true.', 'Scenario 2 drops out: creditUnit = 3 (15 credits), fee = 38.125, entry = true: C can be false.', 'The cards line up with the two receipts from S3.'],
    vo: 'Back to the park. ARc translates the answer three times, all three agree, and the solver says: satisfiable. It\'s possible you can\'t get in, and it\'s possible you can. ARc doesn\'t just say "not valid". It hands back both worlds, and the difference between them is exactly the loophole.',
    why: 'Pays off the cold open. The two scenarios are the same two receipts the viewer already saw, which makes the formal output feel concrete rather than abstract.',
    svg: () => rail(RAIL_AV, [3, 4]) + box(40, 80, 400, 110, 'a', { fo: 0.1 }) + conf(410, 106, '3/3', 'g') +
      t(56, 110, 'P', { s: 14, c: 'a', w: 800 }) + t(80, 110, '(and (= ageClass SENIOR) isLowSeason', { s: 13, m: 1, c: 'a' }) + t(96, 132, '(= totalAdmissionFund 35.4))', { s: 13, m: 1, c: 'a' }) +
      t(56, 166, 'C', { s: 14, c: 'a', w: 800 }) + t(80, 166, '(not isEntryAllowed)', { s: 13, m: 1, c: 'a' }) +
      arr(442, 135, 520, 135) + mach(580, 135, { k: 0.9 }) +
      frag(1, verdict(800, 135, 'SATISFIABLE', { s: 22 })) +
      frag(2, box(80, 260, 400, 130, 'a', { fo: 0.08 }) + t(96, 288, 'scenario: C can be TRUE', { s: 14, c: 'a', w: 800 }) +
        t(96, 318, 'creditUnit = 0', { s: 14, m: 1, c: 'i' }) + t(96, 342, 'finalAdmissionFee = 35.75', { s: 14, m: 1, c: 'i' }) + t(96, 366, 'isEntryAllowed = false', { s: 14, m: 1, c: 'r' })) +
      frag(3, box(520, 260, 400, 130, 'a', { fo: 0.08 }) + t(536, 288, 'scenario: C can be FALSE', { s: 14, c: 'a', w: 800 }) +
        t(536, 318, 'creditUnit = 3   (15 credits)', { s: 14, m: 1, c: 'i' }) + t(536, 342, 'finalAdmissionFee = 38.125', { s: 14, m: 1, c: 'i' }) + t(536, 366, 'isEntryAllowed = true', { s: 14, m: 1, c: 'g' })) +
      frag(4, receipt(170, 430, [['Total', '$35.75', 'r']], { w: 220, total: false }) + receipt(610, 430, [['Total', '$35.3375', 'g']], { w: 220, total: false }) +
        t(500, 530, 'both worlds, and the difference is the Loophole', { a: 'middle', s: 16, c: '#ff9f6b', w: 700 })) });

  add({ s: 5, d: 20, ti: 'Feedback you can act on', b: 'S5.5',
    tech: 'A fan of five cards, one per kind of evidence. Each card borders in its verdict colour. Keep the text to one line per card.',
    mo: ['Five cards fan out: rules (Valid/Invalid/Impossible), scenarios (Satisfiable), two readings + a separating assignment (Ambiguous), untranslatable text (No Translations), logic warnings.', 'Caption: every verdict comes with evidence.'],
    vo: 'Every verdict comes with evidence. The rules that justify it, so anyone can re-check it with a theorem prover. Scenarios. The two readings that disagree. The words it couldn\'t translate. That evidence turns out to be the most useful part.',
    why: 'Bridges to S6: the feedback is what makes revision work.',
    svg: () => rail(RAIL_AV, 5) +
      [['the rules used', 'Valid · Invalid · Impossible', 'g'], ['scenarios', 'Satisfiable', 'a'], ['two readings +\nwhat separates them', 'Translation Ambiguous', 'v'], ['untranslatable text', 'No Translations', 'd'], ['always-true / false\npremises', 'logic warnings', 'r']].map(([h, s, c], i) =>
        g(box(-90, -80, 180, 160, c, { fo: 0.1 }) + t(0, -30, h, { a: 'middle', s: 15, c: 'i', w: 700 }) + t(0, 56, s, { a: 'middle', s: 11.5, c, w: 700 }),
          { x: 110 + i * 195, y: 240 }).replace('<g', `<g style="transform-box:fill-box"`).replace(`transform="translate(${110 + i * 195} 240)"`, `transform="translate(${110 + i * 195} 240) rotate(${(i - 2) * 4})"`)).join('') +
      frag(1, t(500, 440, 'Every verdict comes with evidence.', { a: 'middle', s: 24, w: 700 })) });

  /* ============ S6 · Closing the loop ============ */
  const BARS = [[9, 50, 26, 15], [30, 33, 22, 15], [40, 22, 23, 15], [46, 16, 23, 15]]; // illustrative split, Valid share from the paper (9% → 46%)
  add({ s: 6, d: 40, ti: 'Revising answers', b: 'S6.1',
    tech: 'Loop diagram on the left, stacked bars on the right (paper Fig. 4 shape: only the Valid share is quoted: 9% → 46%; the other bands are illustrative). Table 5 rows type in. Bars use verdict colours.',
    mo: ['A loop: answer → ARc → not Valid → feedback → revised answer → ARc again.', 'Bars over three rounds: Valid grows from 9% to 46%, mostly by eating Satisfiable.', 'Revision success within five rounds, by starting verdict (paper Table 5).', 'Lesson: Impossible, Ambiguous and No Translations usually mean the policy model needs fixing, not the answer.'],
    vo: 'Feed that evidence back to the chatbot, and its answers get better. Over three rounds, the share of valid answers goes from nine percent to forty-six. Scenarios are exactly what an LLM needs to fix a "depends" answer: here\'s the condition you forgot. But impossible answers never get fixed this way. That one\'s usually a problem with the policy model.',
    why: 'Shows the practical payoff of formal feedback and sets up the next two frames: other checkers\' feedback (F27) and fixing the policy itself (F28).',
    svg: () => rail(RAIL_AV, 5) + bot(90, 150, { l: 'chatbot' }) + arr(130, 140, 220, 140) + mach(270, 140, { k: 0.7 }) + arr(310, 140, 370, 140) +
      verdict(420, 140, 'SATISFIABLE', { s: 10, r: 0 }) + `<path d="M420 165 Q420 260 260 250 Q100 240 90 205" fill="none" stroke="#ffbf5e" stroke-width="2.5" stroke-dasharray="6 6"/>` + t(260, 272, 'feedback: scenarios', { a: 'middle', s: 13, c: 'a' }) +
      frag(1, BARS.map(([v, s, i2, o], k) => {
        const x = 560 + k * 100, H = 220, y0 = 290; let y = y0, out = '';
        [[v, 'g'], [s, 'a'], [i2, 'r'], [o, 'd']].forEach(([p, c]) => { const h = H * p / 100; y -= h; out += `<rect x="${x}" y="${y.toFixed(1)}" width="60" height="${h.toFixed(1)}" fill="${D.col(c)}" opacity=".75"/>`; });
        return out + t(x + 30, y0 + 20, k ? `round ${k}` : 'start', { a: 'middle', s: 12, c: 'd' }) + t(x + 30, y0 - H * v / 100 / 2 + 5, v + '%', { a: 'middle', s: 13, c: '#16181d', w: 800 });
      }).join('') + t(760, 340, 'Valid share from the paper; other bands illustrative', { a: 'middle', s: 11, c: 'd' })) +
      frag(2, [['Invalid', '83.3%', '2.40', 'r'], ['Satisfiable', '68.8%', '1.45', 'a'], ['No Translations', '40.0%', '2.33', 'd'], ['Ambiguous', '24.6%', '1.71', 'v'], ['Impossible', '0%', '—', 'r']].map(([n, s, r, c], i) =>
        t(60, 380 + i * 24, n, { s: 14, c, w: 700 }) + t(270, 380 + i * 24, s, { a: 'end', s: 14, m: 1, c: 'i' }) + t(360, 380 + i * 24, r, { a: 'end', s: 14, m: 1, c: 'd' })).join('') +
        t(60, 356, 'starting verdict', { s: 11, c: 'd' }) + t(270, 356, 'fixed ≤5 rounds', { a: 'end', s: 11, c: 'd' }) + t(360, 356, 'avg rounds', { a: 'end', s: 11, c: 'd' })) +
      frag(3, box(440, 380, 520, 100, 'b', { fo: 0.08 }) + t(700, 418, 'Impossible · Ambiguous · No Translations', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(700, 446, '→ usually fix the policy model, not the answer', { a: 'middle', s: 15, c: 'i' })) });

  add({ s: 6, d: 35, ti: 'Judges too easy to please', b: 'S6.2',
    tech: 'Two line charts racing over 10 rounds (paper Appendix Table 3). Approval rate on the left climbs steeply for single judges; the right panel shows those final answers re-judged by ARc. Keep axes minimal; the contrast is the point.',
    mo: ['The same loop, now with other checkers giving the feedback (10 rounds).', 'Single-judge checkers race to 99–100% "Valid". Three-judge ensemble: 77.6%. ARc: 23.6%.', 'Re-judged with ARc as the reference: the single judges\' final answers are 9.6–11.3% sound; the ensemble\'s 32.2%.', 'On 14 questions people marked unanswerable: ARc approved 1; the three-judge ensemble 9; the single judges all 14.'],
    vo: 'Try the same loop with other checkers as the teacher. The single-judge checkers are delighted: within a few rounds, nearly every answer is "valid". But check those final answers against the policy model, and only about one in ten holds up. A checker that\'s easy to satisfy teaches the chatbot to satisfy the checker, not the policy.',
    why: 'The paper\'s most quotable result for a general audience: lenient feedback actively trains the chatbot in the wrong direction.',
    svg: () => t(250, 80, 'approved as "Valid" after revision', { a: 'middle', s: 15, w: 700 }) + t(750, 80, 'actually sound (ARc as reference)', { a: 'middle', s: 15, w: 700 }) +
      line(60, 330, 440, 330, 'd') + line(60, 110, 60, 330, 'd') + line(560, 330, 940, 330, 'd') + line(560, 110, 560, 330, 'd') +
      frag(1, `<path d="M60 300 Q120 130 200 118 L440 112" fill="none" stroke="#8b919c" stroke-width="3"/>` + t(440, 104, 'single judges 99–100%', { a: 'end', s: 12, c: 'd', w: 700 }) +
        `<path d="M60 300 Q200 200 440 160" fill="none" stroke="#b39dff" stroke-width="3"/>` + t(440, 145, 'three judges 77.6%', { a: 'end', s: 12, c: 'v', w: 700 }) +
        `<path d="M60 310 Q200 290 440 278" fill="none" stroke="#5fd99a" stroke-width="3"/>` + t(440, 296, 'ARc 23.6%', { a: 'end', s: 12, c: 'g', w: 700 })) +
      frag(2, [['single judges', 11.3, 'd', '9.6–11.3%'], ['three judges', 32.2, 'v', '32.2%']].map(([n, v, c, l], i) => {
        const h = 220 * v / 100; return `<rect x="${620 + i * 160}" y="${(330 - h).toFixed(1)}" width="90" height="${h.toFixed(1)}" fill="${D.col(c)}" opacity=".75"/>` +
          t(665 + i * 160, 320 - h, l, { a: 'middle', s: 14, c, w: 800 }) + t(665 + i * 160, 350, n, { a: 'middle', s: 12, c: 'd' }); }).join('')) +
      frag(3, t(500, 410, '14 questions people marked "not answerable": answers approved', { a: 'middle', s: 15, w: 700 }) +
        [['ARc', 1, 'g'], ['three judges', 9, 'v'], ['single judges', 14, 'd']].map(([n, v, c], i) =>
          t(170 + i * 290, 448, n, { a: 'middle', s: 13, c: 'd' }) + Array.from({ length: 14 }, (_, k) => `<rect x="${100 + i * 290 + k * 10}" y="460" width="8" height="18" rx="2" fill="${k < v ? D.col(c) : '#2c313b'}"/>`).join('') +
          t(170 + i * 290, 500, `${v} / 14`, { a: 'middle', s: 14, c, w: 800 })).join('')) });

  add({ s: 6, d: 40, ti: 'The airline: Impossible', b: 'S6.3a',
    tech: 'Generic airline document (no logo; name it only in a caption). The two blue rules slide in from far-apart pages of the document and collide; the collision is a red spark with the IMPOSSIBLE stamp. SMT-LIB from the paper\'s Fig. 9 shown in small mono under the plain-English rules.',
    mo: ['A refund policy document. The customer: "My flight operated, but I was denied boarding. Refund?" Bot: "Yes."', 'Premises: flight operated ∧ didn\'t travel ∧ reason = denied boarding.', 'Two rules light up: operated ∧ didn\'t travel ⇒ no refund; denied boarding ⇒ refund.', 'They collide: IMPOSSIBLE. The premises contradict the model itself.', 'Caption: the document says "no refund" early and lists exceptions much later; the formalization missed the link.'],
    vo: 'Now a real one: an airline\'s refund policy. "My flight operated, but I was denied boarding. Do I get a refund?" ARc says: impossible. Two rules in the model collide. One says if the flight operated and you didn\'t travel, no refund. Another says denied boarding means a refund. The document says "no refund" early and lists the exceptions much later. The formalization missed the link, and the verdict points right at it.',
    why: 'Shows that verdicts debug the policy model, not just answers. Impossible here is the system honestly reporting its own broken model.',
    svg: () => page(40, 70, 150, 220, { title: 'refund policy', hl: [1, 9], hc: 'b' }) + t(115, 312, 'airline case study (RyanAir)', { a: 'middle', s: 11, c: 'd' }) +
      bubble(230, 70, 420, 'My flight operated, but I was denied\nboarding. Am I eligible for a refund?', { side: 'u', s: 14 }) + bubble(230, 150, 120, 'Yes.', { s: 15 }) +
      frag(1, box(400, 140, 560, 50, 'a', { fo: 0.1 }) + t(416, 170, 'P: operated ∧ ¬travelled ∧ reason = DENIED_BOARDING', { s: 13, m: 1, c: 'a' })) +
      frag(2, box(200, 230, 390, 90, 'b', { fo: 0.1 }) + t(216, 258, 'operated ∧ didn\'t travel ⇒ no refund', { s: 14, c: 'b', w: 700 }) + t(576, 252, 'early', { a: 'end', s: 11, c: 'd' }) +
        t(216, 284, '(=> (and didFlightOperate', { s: 11.5, m: 1, c: 'b' }) + t(232, 302, '(not didPassengerTravel)) (not isRefundEligible))', { s: 11.5, m: 1, c: 'b' }) +
        box(610, 230, 350, 90, 'b', { fo: 0.1 }) + t(626, 258, 'denied boarding ⇒ refund', { s: 14, c: 'b', w: 700 }) + t(946, 252, 'much later', { a: 'end', s: 11, c: 'd' }) +
        t(626, 284, '(=> (= flightDisruptionReason', { s: 11.5, m: 1, c: 'b' }) + t(642, 302, 'DENIED_BOARDING) isRefundEligible)', { s: 11.5, m: 1, c: 'b' })) +
      frag(3, `<polygon points="600,330 610,350 630,345 615,362 627,380 605,370 595,390 589,368 567,372 581,356 567,340 589,344" fill="#ff6b6b"/>` + verdict(600, 430, 'IMPOSSIBLE', { s: 22 })) +
      frag(4, t(500, 510, '"No refund" early, the exceptions much later: the formalization missed the link.', { a: 'middle', s: 16, c: 'i', w: 700 })) });

  add({ s: 6, d: 35, ti: 'Vetting pays', b: 'S6.3b',
    tech: 'Two sticky notes in "you" white, slightly rotated, with a pen icon. Then a before/after scoreboard using gauges (paper Appendix Table 2). The held-out caption is important: don\'t imply the vetted model was tuned on its own test set.',
    mo: ['Two genuine ambiguities in the document pop up as sticky notes only a person can resolve.', 'Note 1: does a death ON the day of travel count, or only before? Note 2: does the 5-hour-delay refund require that you didn\'t travel?', 'Before/after vetting: soundness 96.8% → 100%, recall 25% → 45.5%.', 'Caption: about a third of tests held out from vetting; vetting took several person-hours.'],
    vo: 'Vetting also surfaced real ambiguities in the document itself. Does a death on the day of travel count, or only before it? Does the five-hour-delay refund require that you didn\'t travel? Only a person can answer those. After a few hours of vetting, soundness went from ninety-six point eight percent to a hundred, and recall nearly doubled.',
    why: 'The paper\'s evidence that the human step is not ceremony: it measurably moves both numbers. Also shows that formalization exposes ambiguity in the source text.',
    svg: () => you(90, 160, { l: 'you' }) +
      frag(1, `<g transform="rotate(-3 330 150)">` + box(180, 80, 300, 140, 'i', { fo: 0.12 }) + t(196, 112, 'Death ON the day of travel:', { s: 15, w: 700 }) + t(196, 140, 'covered, or only before it?', { s: 15 }) + `</g>` +
        `<g transform="rotate(2 690 150)">` + box(540, 80, 320, 140, 'i', { fo: 0.12 }) + t(556, 112, '5-hour delay refund:', { s: 15, w: 700 }) + t(556, 140, 'only if you didn\'t travel?', { s: 15 }) + `</g>`) +
      frag(2, t(200, 300, 'unvetted', { a: 'middle', s: 16, c: 'd', w: 700 }) + t(700, 300, 'vetted', { a: 'middle', s: 16, c: 'g', w: 700 }) +
        gauge(130, 400, 0.968, 'soundness', 'a', { v: '96.8%' }) + gauge(280, 400, 0.25, 'recall', 'd', { v: '25%' }) +
        arr(380, 380, 560, 380, 'i') +
        gauge(630, 400, 1, 'soundness', 'g', { v: '100%' }) + gauge(780, 400, 0.455, 'recall', 'g', { v: '45.5%' })) +
      frag(3, t(500, 500, '≈⅓ of tests held out from vetting · "several person-hours" of vetting · airline case study, paper Appendix', { a: 'middle', s: 13, c: 'd' })) });

  /* ============ S7 · What "99% sound" means ============ */
  add({ s: 7, d: 35, ti: 'Precision vs soundness', b: 'S7.1',
    tech: 'Two gauges with their questions as headers. The definitions type in under each. The footnote card is not optional: it\'s the honest framing the paper itself gives.',
    mo: ['Two questions about a guardrail, as two gauges.', 'Precision: "When it says Valid, how often is it right?"', 'Soundness (this paper): "Out of all requests, how often does a wrong Valid slip through?" = 1 − false positives ÷ all decisions.', 'Footnote: soundness here is a measured rate, not a logical guarantee, and abstaining raises it, so recall is reported too.'],
    vo: 'What does "ninety-nine percent sound" mean? There are two questions you could ask. Precision: when it says valid, how often is it right? Or the paper\'s soundness: out of all the requests, how often does a wrong "valid" slip through? Someone running thousands of chats a day cares about the second. One caveat: this is a measured rate, not a proof. And refusing to answer makes it go up, which is why recall is always reported alongside.',
    why: 'Prevents the most likely misreading of the headline number. "Sound" means something stricter in the first video; this frame flags the difference.',
    svg: () => box(60, 60, 400, 300, 'd', { fo: 0.05 }) + box(540, 60, 400, 300, 'g', { fo: 0.06 }) +
      frag(1, t(260, 100, 'precision', { a: 'middle', s: 20, w: 800 }) + t(260, 130, '"When it says Valid,\nhow often is it right?"', { a: 'middle', s: 15, c: 'i' }) +
        t(260, 230, 'TP ÷ (TP + FP)', { a: 'middle', s: 20, m: 1, c: 'd' }) + t(260, 270, 'among its Valid verdicts', { a: 'middle', s: 13, c: 'd' })) +
      frag(2, t(740, 100, 'soundness (this paper)', { a: 'middle', s: 20, w: 800, c: 'g' }) + t(740, 130, '"Out of all requests, how often\ndoes a wrong Valid slip through?"', { a: 'middle', s: 15, c: 'i' }) +
        t(740, 230, '1 − FP ÷ all decisions', { a: 'middle', s: 20, m: 1, c: 'g' }) + t(740, 270, 'among everything it checks', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, box(120, 400, 760, 110, 'a', { fo: 0.08 }) + t(500, 436, 'Measured rate, not a logical guarantee.', { a: 'middle', s: 18, c: 'a', w: 800 }) +
        t(500, 468, 'Saying "not Valid" more often raises soundness, so recall is always reported with it.', { a: 'middle', s: 15, c: 'i' })) });

  add({ s: 7, d: 40, ti: 'The benchmark', b: 'S7.2',
    tech: 'ConditionalQA card grows into the -logic card. The mutation strip shows one example spawning three mutants (remove a condition, negate, contradict), each with its new label stamp. The pie uses verdict colours.',
    mo: ['ConditionalQA: 391 labelled Q&As over 59 documents.', 'Mutations make harder cases: remove a condition → Satisfiable; negate the claim → Invalid; merge contradictory conditions → Impossible.', 'ConditionalQA-logic: 563 examples, 377 Valid, 186 not (112 Invalid, 56 Satisfiable, 4 Impossible, 14 No Translations).', 'Each method runs every example 3 times: 1,689 decisions. Policy models auto-generated, NOT vetted.'],
    vo: 'The benchmark starts from ConditionalQA: questions about real government documents, with answers that depend on conditions. The authors mutated the answers to make harder cases: drop a condition, negate the claim, add a contradiction. That gives five hundred sixty-three examples, each run three times. And the policy models here were generated automatically, and never vetted. This is ARc with no human help.',
    why: 'Viewers need to know what was measured to read the scoreboard, especially that the models were unvetted, which is the paper\'s least favourable condition for ARc.',
    svg: () => box(40, 70, 260, 110, 'p', { fo: 0.06 }) + t(170, 104, 'ConditionalQA', { a: 'middle', s: 19, w: 800 }) + t(170, 134, '391 Q&As · 59 documents', { a: 'middle', s: 14, c: 'd' }) + t(170, 158, 'answers with conditions', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, arr(302, 125, 360, 125) + [['remove a condition', 'SATISFIABLE'], ['negate the claim', 'INVALID'], ['merge contradictions', 'IMPOSSIBLE']].map(([m, v], i) =>
        t(380, 90 + i * 44, m, { s: 14, c: 'i' }) + arr(540, 85 + i * 44, 580, 85 + i * 44, 'd', { sw: 1.5, h: 8 }) + verdict(680, 85 + i * 44, v, { s: 11, r: 0 })).join('')) +
      frag(2, (() => {
        const parts = [[377, 'g', 'Valid 377'], [112, 'r', 'Invalid 112'], [56, 'a', 'Satisfiable 56'], [4, '#ff3b3b', 'Impossible 4'], [14, 'd', 'No Translations 14']];
        let x = 60, out = '';
        parts.forEach(([n, c, l], i) => { const w = 880 * n / 563; out += `<rect x="${x.toFixed(1)}" y="290" width="${w.toFixed(1)}" height="40" fill="${D.col(c)}" opacity=".75"/>`; out += t(i < 3 ? x + w / 2 : 860 + (i - 3) * 0, i < 3 ? 316 : 360 + (i - 3) * 20, l, { a: 'middle', s: i < 3 ? 13 : 12, c: i < 3 ? '#16181d' : c, w: 800 }); x += w; });
        return t(500, 270, 'ConditionalQA-logic: 563 examples', { a: 'middle', s: 17, w: 800 }) + out;
      })()) +
      frag(3, t(500, 440, '× 3 runs per method = 1,689 decisions', { a: 'middle', s: 20, m: 1, w: 700 }) +
        pill(290, 470, 'policy models auto-generated · NOT vetted', 'r', { s: 15 })) });

  const PTS = [
    [14.9, 99.4, 'ARc (3/3)', 'g', 2, [10, -10]], [16.9, 99.2, '', 'g', 2], [28.0, 98.4, '', 'g', 2],
    [32.4, 98.2, 'LLM judges, 3/3', 'v', 1, [14, 22]], [55.0, 97.1, 'Sonnet 4.5 + thinking', 'v', 1], [35.4, 97.9, '', 'v', 1],
    [86.3, 93.0, 'SelfCheckGPT', 'd', 1], [84.4, 88.5, 'MiniCheck', 'd', 1], [76.0, 91.9, 'RefChecker', 'd', 1], [87.6, 83.8, 'FACTS response-level', 'd', 1], [70.6, 95.0, 'FACTS', 'd', 1],
    [18.6, 98.0, 'Logic-LM', '#ff9f6b', 1, [-10, 18, 'end']], [6.6, 99.9, 'LINC', '#ff9f6b', 1, [-8, -12, 'end']], [72.2, 88.8, 'Proof of Thought', '#ff9f6b', 1, [-11, 4, 'end']],
  ];
  add({ s: 7, d: 70, ti: 'The scoreboard', b: 'S7.3',
    tech: 'Scatter: recall on x, soundness on y (82–100), dashed 99% line. Dots drop in by family: LLM judges (violet), hallucination checkers (grey), other neurosymbolic methods (orange), then ARc (green) last for emphasis. Error counts appear as hollow-ring callouts. All numbers from Table 1 of v2.',
    mo: ['Empty axes: recall (x) vs soundness (y), dashed line at 99%.', 'The baselines drop in: LLM judges, hallucination detectors, other neurosymbolic reasoners.', 'ARc\'s three variants drop in last; ARc (3/3) sits above the line at 99.4%, recall 14.9%.', 'Only ARc and LINC clear 99%. Callouts: LINC gives no verdict on 696 of 1,689 decisions; ARc on 5.', 'Caption: soundness is bought with recall, on purpose. Not Valid means revise or escalate.'],
    vo: 'Here\'s the scoreboard. Up is safer, right approves more correct answers. The LLM judges sit just under ninety-nine. Hallucination detectors approve lots, but let far more bad answers through. Other neurosymbolic methods vary a lot. ARc lands at ninety-nine point four. Only one other method clears the line: LINC, which fails to give any verdict on over four in ten decisions. And ARc pays with recall: it approves only about one in seven correct answers. That\'s deliberate. A non-valid verdict means "revise or escalate", not "wrong".',
    why: 'The paper\'s headline result, presented with its trade-off visible. The scatter avoids a ranked bar chart that would hide recall.',
    svg: () => scatter(130, 70, 600, 380, PTS, { ymin: 82, ymax: 100 }) +
      frag(1, t(870, 110, 'LLM judges', { a: 'middle', s: 13, c: 'v', w: 700 }) + t(870, 132, 'hallucination checkers', { a: 'middle', s: 13, c: 'd', w: 700 }) + t(870, 154, 'neurosymbolic', { a: 'middle', s: 13, c: '#ff9f6b', w: 700 })) +
      frag(2, t(870, 176, 'ARc', { a: 'middle', s: 13, c: 'g', w: 700 })) +
      frag(3, box(770, 230, 200, 110, 'a', { fo: 0.08 }) + t(870, 258, 'no verdict at all', { a: 'middle', s: 13, c: 'a', w: 700 }) +
        t(870, 286, 'LINC   696 / 1,689', { a: 'middle', s: 13, m: 1, c: 'i' }) + t(870, 308, 'Logic-LM 1,149', { a: 'middle', s: 13, m: 1, c: 'i' }) + t(870, 330, 'ARc        5', { a: 'middle', s: 13, m: 1, c: 'g' })) +
      frag(4, t(500, 540, 'Soundness bought with recall, on purpose: "not Valid" means revise or escalate.', { a: 'middle', s: 16, w: 700 })) });

  add({ s: 7, d: 35, ti: 'What three couriers buy', b: 'S7.4',
    tech: 'Zoom into the top-left of the scatter (recall 0–40, soundness 97–100). The three ARc dots get courier icons (1 or 3) and threshold labels. Arrows show the moves.',
    mo: ['Zoom into ARc\'s corner of the scoreboard.', 'Single translation → three translations: soundness 98.4 → 99.4%, false-positive rate 4.8 → 1.8%, recall 28.0 → 14.9%.', 'Threshold 3/3 → 2/3: recall back to 16.9%, soundness 99.2%.', 'The three couriers take a bow.'],
    vo: 'Zoom in on ARc. With one translation, it\'s at ninety-eight point four, about the same as three LLM judges. Add the three couriers, and false approvals fall by more than half: the false-positive rate drops from four point eight percent to one point eight. Relax the vote to two out of three, and you get some recall back for a little soundness. That\'s the dial an operator gets.',
    why: 'Isolates the contribution of redundant translation, the paper\'s main ablation, and hands the operator a concrete knob.',
    svg: () => scatter(140, 70, 560, 380, [[28.0, 98.4, 'single translation', 'g'], [16.9, 99.2, '3 translations, 2/3', 'g', 2, [12, 5]], [14.9, 99.4, '3 translations, 3/3', 'g', 1, [8, -12]], [32.4, 98.2, 'LLM judges 3/3', 'v']], { ymin: 97, ymax: 100, r: 9 }) +
      frag(1, arr(290, 262, 232, 158, 'g', { dash: 1 }) +
        box(740, 90, 230, 140, 'g', { fo: 0.08 }) + t(756, 118, '1 → 3 translations', { s: 15, c: 'g', w: 800 }) +
        t(756, 146, 'soundness 98.4 → 99.4%', { s: 13, m: 1, c: 'i' }) + t(756, 170, 'FP rate    4.8 → 1.8%', { s: 13, m: 1, c: 'i' }) + t(756, 194, 'recall    28.0 → 14.9%', { s: 13, m: 1, c: 'd' })) +
      frag(2, box(740, 250, 230, 110, 'a', { fo: 0.08 }) + t(756, 278, 'vote 3/3 → 2/3', { s: 15, c: 'a', w: 800 }) +
        t(756, 306, 'recall    14.9 → 16.9%', { s: 13, m: 1, c: 'i' }) + t(756, 330, 'soundness 99.4 → 99.2%', { s: 13, m: 1, c: 'd' })) +
      frag(3, courier(820, 430) + courier(860, 440) + courier(900, 430) + t(860, 490, 'take a bow', { a: 'middle', s: 13, c: 'v', w: 700 })) });

  /* ============ S8 · Trust, limits, neighbours ============ */
  add({ s: 8, d: 45, ti: 'The trust tower', b: 'S8.1',
    tech: 'Tower blocks drop bottom-up. Block 2 gets a crack (the tax-on-credits question). The callback mini-tower from Three Ways (kernel on top of your model) appears small at the side for comparison.',
    mo: ['Block 1: the policy document. Is it consistent and unambiguous? (The airline sticky notes return.)', 'Block 2: the policy model. Did formalization capture it? Vetting earns this block.', 'Block 3: the translations. Do three readings agree by meaning?', 'Block 4: the SMT solver. The only fully mechanical block, and the smallest.', 'A crack runs through block 2: is the 10% tax also charged on the credit purchase? The model\'s reading decides the park verdict.', 'Callback: Lean\'s tower from Three Ways. Same shape, much softer bottom.'],
    vo: 'So what are you actually trusting? At the bottom, the document itself. Then the policy model: did it capture the document? That\'s what vetting is for. Then the translations, checked three ways. And on top, the solver: the only fully mechanical part. In the paper\'s words, soundness heavily depends on the quality of the policy model. Even the park has a crack: is the tax charged on credits too? The model\'s reading decides.',
    why: 'Puts the guarantee in proportion. The tower shows exactly which assumptions a "Valid" rests on, which is the honest conclusion of the paper.',
    svg: () => tower(330, 520, [['the policy document', 'p', 440], ['the policy model', 'b', 380], ['the 3 translations', 'v', 320], ['SMT solver', 'g', 200]], { h: 70, frag: 0 }) +
      t(560, 476, 'consistent? unambiguous?', { s: 14, c: 'd' }) +
      frag(1, t(530, 400, 'vetting earns this block', { s: 14, c: 'b' })) +
      frag(2, t(500, 324, 'agree by meaning?', { s: 14, c: 'v' })) +
      frag(3, t(440, 248, 'mechanical', { s: 14, c: 'g' })) +
      frag(4, `<path d="M300 376 l14 16 l-10 12 l16 20 l-6 12" fill="none" stroke="#ff6b6b" stroke-width="3"/>` + bubble(560, 120, 280, 'Is the 10% tax charged\non the credits too?', { side: 'u', s: 14 })) +
      frag(5, g(tower(0, 0, [['your model', 'b', 150], ['Lean kernel', 'g', 100]], { h: 36 }), { x: 880, y: 520 }) + t(880, 410, 'Three Ways: Lean', { a: 'middle', s: 12, c: 'd' })) });

  add({ s: 8, d: 40, ti: 'Limits', b: 'S8.2',
    tech: 'Five cards flip in on narration. Use the authors\' own phrasing where quoted. One-line future work strip at the bottom.',
    mo: ['Hard documents: tables, cross-references, implicit assumptions.', 'Language traps: ambiguous pronouns, implicit time scope.', 'Cost: three LLM calls per check, about 5–15 s.', 'People: vetting is "a significant upfront cost", amortised over time.', 'Benchmark realism: mutated answers may not look like real LLM mistakes.', 'Future work: focused vetting, fine-tuned translators, richer logics, "three nines".'],
    vo: 'The authors are upfront about the limits. Tables, cross-references and unstated assumptions are hard to formalize. Pronouns and time are slippery. Each check costs three LLM calls and several seconds. Vetting is a real upfront cost. And mutated benchmark answers may not look like a chatbot\'s real mistakes. Next: smarter vetting, better translators, richer logic, and three nines.',
    why: 'Credibility: the video should not oversell the paper. All five are from the paper\'s own discussion.',
    svg: () => [['Hard documents', 'tables · cross-references\nimplicit assumptions', 'p'], ['Language traps', 'ambiguous pronouns\nimplicit time scope', 'v'], ['Cost', '3 LLM calls per check\n≈ 5–15 s latency', 'a'], ['People', 'vetting: "a significant\nupfront cost"', 'i'], ['Benchmark realism', 'mutated answers ≠\nreal LLM mistakes', 'd']].map(([h, b, c], i) =>
      frag(i, card(40 + (i % 3) * 315, 60 + Math.floor(i / 3) * 190, 295, 160, h, b.split('\n'), c, { sans: 1, bs: 16, lh: 26, ts: 18 })), '').join('') +
      frag(5, t(500, 500, 'next: focused vetting · fine-tuned translators · richer logics · "three nines"', { a: 'middle', s: 16, c: 'd', w: 700 })) });

  add({ s: 8, d: 35, ti: 'Neighbours', b: 'S8.3',
    tech: 'A map with four islands, each a rounded blob with a label and one-line distinction. ARc\'s boat docks in the middle; its flag reads the distinguishing sentence.',
    mo: ['Four islands appear: LLM judges & hallucination checkers; other neurosymbolic reasoners (LINC, Logic-LM, SAT-LM, Proof of Thought); math autoformalization; policy languages like Catala.', 'Each island gets its one-line difference.', 'ARc\'s boat docks between them. Flag: formalize the policy once, vet it, cross-check every translation by logical equivalence.'],
    vo: 'Where does ARc sit? LLM judges and hallucination checkers give no formal guarantee. Other neurosymbolic reasoners formalize the background and the question together, every time. Math autoformalization starts from theories humans already formalized. And languages like Catala have people write the law in logic directly. ARc formalizes the policy once, has people vet it, and cross-checks every answer\'s translation by proof.',
    why: 'Situates the contribution precisely, using the paper\'s related-work framing, so viewers know what is new.',
    svg: () => [['LLM judges &\nhallucination checkers', 'no formal guarantee', 190, 150, 'd'], ['other neurosymbolic\nLINC · Logic-LM · SAT-LM · PoT', 'formalize everything, every query', 810, 150, '#ff9f6b'],
      ['math autoformalization', 'background already formal', 190, 420, 'v'], ['policy languages (Catala)', 'humans write the logic', 810, 420, 'b']].map(([n, d, x, y, c]) =>
      `<ellipse cx="${x}" cy="${y}" rx="170" ry="80" fill="${D.col(c)}" fill-opacity=".1" stroke="${D.col(c)}" stroke-width="2"/>` + t(x, y - 12, n, { a: 'middle', s: 15, c, w: 800 }) +
      frag(1, t(x, y + 40, d, { a: 'middle', s: 13, c: 'i' }))).join('') +
      frag(2, `<path d="M440 300 Q500 340 560 300 L545 320 Q500 345 455 320 Z" fill="#5fd99a" fill-opacity=".5" stroke="#5fd99a" stroke-width="2"/>` + line(500, 300, 500, 230, 'i', { sw: 2 }) +
        `<polygon points="500,230 548,244 500,258" fill="#5fd99a"/>` + t(512, 250, 'ARc', { s: 11, c: '#16181d', w: 800 }) +
        box(360, 360, 280, 84, 'g', { fo: 0.15 }) + t(500, 388, 'ARc\'s flag', { a: 'middle', s: 14, c: 'g', w: 800 }) + t(500, 410, 'formalize once · vet it', { a: 'middle', s: 13, c: 'i' }) + t(500, 430, 'cross-check translations by proof', { a: 'middle', s: 13, c: 'i' })) });

  /* ============ S9 · Outro ============ */
  add({ s: 9, d: 40, ti: 'Valid, with its work shown', b: 'S9',
    tech: 'Return to the F01 chat window. The revised answer types in; VALID stamps in green. Then the two rails (PMC and AV) merge into the paper\'s architecture (Fig. 1 shape) and shrink into the five-stage skeleton from F06.',
    mo: ['The park chat from F01. The chatbot revises using ARc\'s scenarios.', '"Yes: if you buy 15 credits, your total comes to $35.34, within your budget." VALID stamps in green.', 'The two rails merge into the full architecture, then shrink into the five-stage skeleton.', 'Title card: Checking the Chatbot.'],
    vo: 'Back at the park, the chatbot gets the scenarios and tries again. "Yes: buy fifteen credits, and you\'ll pay thirty-five thirty-four." Valid. You can\'t make a language model certain. But you can write the rules down once, check them with people, translate every answer three times, and let a solver decide. When it says valid, it shows its work.',
    why: 'Closes the loop opened in the cold open, then restates the thesis in one sentence that matches the architecture on screen.',
    svg: () => box(40, 30, 540, 360, 'k', { fo: 0.05 }) + t(60, 60, 'Park help', { s: 16, w: 700, c: 'd' }) + line(40, 74, 580, 74, 'k') +
      bubble(170, 90, 390, Q, { side: 'u', s: 14 }) + bubble(64, 170, 230, A, { s: 14, c: 'd', tc: 'd' }) + strike(76, 192, 270) +
      frag(1, bubble(64, 240, 490, 'Yes: if you buy 15 credits, your total\ncomes to $35.34, within your budget.', { s: 15, c: 'g' }) + stamp(430, 340, 'VALID', 'g', { s: 22 })) +
      frag(2, rail(RAIL_PMC, -1, 430).replace(/y="417"/g, 'y="417"') + `<g transform="translate(0 50)">${rail(RAIL_AV, -1, 430)}</g>` +
        t(800, 130, 'PMC: once, vetted', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(800, 160, 'AV: every answer, 3×', { a: 'middle', s: 15, c: 'a', w: 700 }) + mach(800, 260, { l: 'solver decides' })) +
      frag(3, t(500, 548, 'Checking the Chatbot', { a: 'middle', s: 22, w: 800 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
