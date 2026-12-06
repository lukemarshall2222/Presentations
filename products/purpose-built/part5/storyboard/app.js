/* Builds the storyboard slides from SB data, then starts reveal.js. */
{
  const { SECTIONS, FRAMES, TOTAL } = window.SB;
  // section families (timeline colours): in grey (cold open, outro), ex software, pf interfaces, hw hardware, cu pins and wiring,
  // sp registers and bits, a signals and time, rd interrupts and events, ok works, er fails (z and tr: old names of hw and cu)
  const FC = { in: '#8b919c', ex: '#6aa9ff', pf: '#5ec4b6', hw: '#9aa3b5', z: '#9aa3b5', cu: '#e08a5b', tr: '#e08a5b', sp: '#b39dff', a: '#ffbf5e', rd: '#ee8fd8', ok: '#5fd99a', er: '#ff6b6b' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const secs = SECTIONS.map((s, i) => {
    const fr = FRAMES.filter(f => f.s === i);
    if (!fr.length) return { ...s, i, start: TOTAL, dur: 0, first: 0, last: 0, empty: true };
    return { ...s, i, start: fr[0].start, dur: fr.reduce((a, f) => a + f.d, 0), first: fr[0].no, last: fr[fr.length - 1].no };
  });

  document.getElementById('sbMeta').textContent = `${FRAMES.length} frames · ${mmss(TOTAL)} · ${SECTIONS.length} sections`;
  document.getElementById('sbIndex').innerHTML = secs.filter(s => !s.empty).map(s =>
    `<li data-go="${s.first}"><span class="bar" style="background:${FC[s.fam]}"></span><span class="sid">${s.id}</span>` +
    `<span class="nm">${esc(s.name)}<small>F${s.first}–F${s.last} · ${s.dur} s</small></span><span class="when">${mmss(s.start)}</span></li>`).join('');

  const timeline = f => `<div class="tl" aria-hidden="true">${secs.map(s => `<i style="flex:${s.dur};background:${FC[s.fam]};opacity:${s.i === f.s ? 1 : 0.28}"></i>`).join('')}` +
    `<b style="left:${(f.start / TOTAL * 100).toFixed(2)}%"></b></div>`;

  const sketch = f => {
    try { return f.svg(); } catch (err) { return `<text x="40" y="60" fill="#ff6b6b" font-size="20">Sketch error: ${esc(err.message)}</text>`; }
  };

  document.getElementById('slides').insertAdjacentHTML('beforeend', FRAMES.map(f => {
    const s = secs[f.s];
    return `<section data-frame="${f.no}">
<div class="sb">
  <header class="sb-h"><span class="tc">${mmss(f.start)}</span><span class="badge" style="--c:${FC[s.fam]}">${s.id} · ${esc(s.name)}</span>
    <h2>${esc(f.ti)}</h2>${timeline(f)}<span class="fno">F${String(f.no).padStart(2, '0')} / ${FRAMES.length} · ${f.d} s</span></header>
  <div class="frame"><svg viewBox="0 0 1000 562.5" role="img" aria-label="${esc(f.ti)}">${sketch(f)}</svg></div>
  <aside class="panel">
    <h3>Voiceover (gist)</h3><p class="vo">${esc(f.vo.replace(/\s*\{s\d+\}\s*/g, ' ').replace(/\s*<gap [\d.]+>\s*/g, ' … ').replace(/\[[a-z ,]+\]\s*/g, '').trim())}</p>
    <h3>Why this frame</h3><p>${esc(f.why)}</p>
    <h3>Build notes</h3><p class="tech">${esc(f.tech)}</p>
  </aside>
  <div class="foot"><h3>Motion, step by step <span>outline beats ${esc(f.b)}</span></h3>
    <ol>${f.mo.map(m => `<li>${esc(m)}</li>`).join('')}</ol></div>
</div>
</section>`;
  }).join(''));

  const body = document.body;
  const highlight = () => {
    const cur = Reveal.getCurrentSlide();
    if (!cur) return;
    const lis = cur.querySelectorAll('.foot li');
    const shown = new Set([...cur.querySelectorAll('.fragment.visible')].map(el => el.getAttribute('data-fragment-index'))).size;
    const all = body.classList.contains('allb');
    lis.forEach((li, i) => { li.classList.toggle('on', !all && i === shown); li.classList.toggle('done', !all && i < shown); });
  };
  const toggle = cls => { body.classList.toggle(cls); highlight(); };

  Reveal.initialize({
    width: 1600, height: 900, margin: 0.03, minScale: 0.1, maxScale: 2,
    center: false, hash: false, history: false, progress: false, controlsTutorial: false,
    transition: 'fade', transitionSpeed: 'fast', backgroundTransition: 'none',
    keyboard: { 70: () => toggle('fo'), 65: () => toggle('allb') },
  }).then(() => {
    highlight();
    ['slidechanged', 'fragmentshown', 'fragmenthidden'].forEach(ev => Reveal.on(ev, highlight));
    Reveal.on('overviewshown', () => body.classList.add('ov'));
    Reveal.on('overviewhidden', () => body.classList.remove('ov'));
    document.getElementById('sbIndex').addEventListener('click', ev => {
      const li = ev.target.closest('li[data-go]');
      if (li) Reveal.slide(+li.dataset.go);
    });
  });
}
