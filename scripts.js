/* =========================================================
   USABILITY: collapsible module descriptions, reflections + year toolbar
   ========================================================= */
(function () {
  'use strict';
  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }

  ready(function () {
    var descs = document.querySelectorAll('.projects-grid .card-desc');
    var toggles = [];
    var reflections = Array.from(document.querySelectorAll("details.reflection-details"));

    function setState(desc, btn, open) {
      desc.classList.toggle('is-clamped', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Show less' : 'Read more';
    }

    function setup() {
      descs.forEach(function (d) {
        if (d.dataset.clampInit) return;
        d.classList.add('is-clamped');
        if (d.scrollHeight <= d.clientHeight + 1) { d.classList.remove('is-clamped'); return; }   /* short enough: no toggle */
        d.dataset.clampInit = '1';
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'read-more';
        setState(d, b, false);
        b.addEventListener('click', function () { setState(d, b, b.getAttribute('aria-expanded') !== 'true'); syncAll(); });
        d.after(b);
        toggles.push({ d: d, b: b });
      });
      buildToolbar();
    }

    var allBtn = null;
    function allOpen() {
      return toggles.every(function (t) { return t.b.getAttribute('aria-expanded') === 'true'; }) &&
        reflections.every(function (d) { return d.open; });
    }
    function syncAll() { if (allBtn) allBtn.textContent = allOpen() ? 'Collapse all' : 'Expand all details'; }
    reflections.forEach(function (d) { d.addEventListener('toggle', syncAll); });

    function buildToolbar() {
      var banner = document.querySelector('.year-banner');
      if (!banner || document.querySelector('.year-toolbar') || (!toggles.length && !reflections.length)) return;
      var secs = document.querySelectorAll('main section, body > section');
      var bar = document.createElement('div'); bar.className = 'year-toolbar';
      var inner = document.createElement('div'); inner.className = 'year-toolbar-inner';
      var jump = document.createElement('div'); jump.className = 'jump'; jump.setAttribute('role', 'navigation'); jump.setAttribute('aria-label', 'Sections on this page');
      var lbl = document.createElement('span'); lbl.className = 'jump-label'; lbl.textContent = 'Jump to'; jump.appendChild(lbl);
      if (secs.length > 1) secs.forEach(function (s, i) {
        var label = s.querySelector('.section-label'); if (!label) return;
        s.id = s.id || 'sec-' + (i + 1);
        var a = document.createElement('a'); a.href = '#' + s.id; a.textContent = label.textContent.replace('⭐', '').trim(); jump.appendChild(a);
      });
      allBtn = document.createElement('button'); allBtn.type = 'button'; allBtn.className = 'toggle-all';
      allBtn.addEventListener('click', function () {
        var open = !allOpen();
        toggles.forEach(function (t) { setState(t.d, t.b, open); });
        reflections.forEach(function (d) { d.open = open; });
        syncAll();
      });
      inner.append(jump, allBtn); bar.appendChild(inner); banner.after(bar); syncAll();
    }

    /* A card linked from the coursework map should open fully */
    function openTarget() {
      var el = document.getElementById(location.hash.slice(1));
      if (!el) return;
      toggles.forEach(function (t) { if (el.contains(t.d)) setState(t.d, t.b, true); });
      reflections.forEach(function (d) { if (el.contains(d)) d.open = true; });
      syncAll();
    }

    setup(); openTarget(); syncAll();
    window.addEventListener('hashchange', openTarget);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setup(); openTarget(); });
  });
})();

/* =========================================================
   MIDNIGHT BOTANICAL THEME: header (menu + light/dark toggle),
   sparkles, section numbers. Same behaviour as index.html.
   Uses the same "theme" localStorage key as index.html, so the
   chosen theme carries across every page.
   ========================================================= */
(function () {
  'use strict';
  var root = document.documentElement;

  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  ready(function () {
    var t = document.getElementById('tog');
    function paint() {
      var midnight = root.dataset.palette === 'midnight';
      var label = midnight ? 'Switch to Crimson Architecture' : 'Switch to Midnight Botanical';
      if (t) { t.textContent = midnight ? 'Crimson' : 'Midnight'; t.setAttribute('aria-label', label); t.title = label; }
      var logo = midnight ? 'assets/images/rvd-logo.png' : 'assets/images/crimson-logo.png';
      document.querySelectorAll('img.logo-img').forEach(function (img) { img.src = logo; });
      var favicon = document.querySelector('link[rel="icon"]'); if (favicon) favicon.href = logo;
      var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = midnight ? '#090813' : '#08090D';
    }
    if (t) t.addEventListener('click', function () {
      window.rvdTheme(root.dataset.palette === 'midnight' ? 'crimson' : 'midnight', true);
      paint();
    });
    paint();

    /* Mobile menu */
    var n = document.getElementById('nav'), m = document.getElementById('menu');
    if (n && m) {
      m.addEventListener('click', function (e) {
        e.stopPropagation();
        var o = n.classList.toggle('open');
        m.setAttribute('aria-expanded', o);
      });
      n.addEventListener('click', function () { n.classList.remove('open'); m.setAttribute('aria-expanded', 'false'); });
      document.addEventListener('click', function (e) {
        if (n.classList.contains('open') && !n.contains(e.target) && e.target !== m) { n.classList.remove('open'); m.setAttribute('aria-expanded', 'false'); }
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { n.classList.remove('open'); m.setAttribute('aria-expanded', 'false'); } });
    }

    /* Sparkles + big ghost section numbers (same look as index.html) */
    var seed = 11;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var num = 0;
    document.querySelectorAll('main section').forEach(function (sec) {
      if (!sec.classList.contains('cx')) { num++; sec.setAttribute('data-n', '0' + num); }
      for (var i = 0; i < 6; i++) {
        var el = document.createElement('i'), z = 10 + rnd() * 16;
        el.className = 'star spark bg';
        el.setAttribute('aria-hidden', 'true');
        el.style.cssText = 'top:' + (rnd() * 92).toFixed(1) + '%;left:' + (rnd() * 95).toFixed(1) +
          '%;width:' + z.toFixed(0) + 'px;height:' + z.toFixed(0) + 'px;animation-delay:' +
          (rnd() * 4).toFixed(1) + 's;animation-duration:' + (3 + rnd() * 3).toFixed(1) + 's';
        sec.appendChild(el);
      }
    });
  });
})();

/* ==========================================================
   HOME PAGE — section eyebrow labels
   Theme, navigation, sparkles and section numbering are
   handled by the shared initialisation above.
   ========================================================== */
(function () {
  'use strict';

  function addSectionLabels() {
    var labels = {
      work: 'Selected work',
      'what-i-do': 'What I do',
      about: 'About',
      portfolio: 'Portfolio',
      coursework: 'Coursework map',
      skills: 'Skills',
      experience: 'Experience',
      board: 'Project board',
      contact: 'Contact'
    };

    Object.keys(labels).forEach(function (id) {
      var section = document.getElementById(id);
      if (!section) return;

      var heading = section.querySelector('h2');
      if (!heading || heading.previousElementSibling?.classList.contains('eyebrow')) return;

      var eyebrow = document.createElement('div');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = labels[id];
      heading.parentNode.insertBefore(eyebrow, heading);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addSectionLabels);
  } else {
    addSectionLabels();
  }
})();

// Accessible media viewer and on-demand project snapshot.
document.addEventListener('DOMContentLoaded', () => {
 const lb=document.getElementById('lightbox'); let previous;
 if(lb){
  lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','Project media');
  const close=()=>{lb.classList.remove('open'); document.body.style.overflow=''; lb.querySelector('#lightbox-media-wrap').replaceChildren(); previous?.focus();};
  const open=card=>{previous=card; const media=document.createElement(card.dataset.lbVideo==='true'?'video':'img'); media.src=card.dataset.lbSrc; media.className='lightbox-media'; if(media.tagName==='VIDEO')media.controls=true;else media.alt=card.dataset.lbTitle||'Project media'; lb.querySelector('#lightbox-media-wrap').replaceChildren(media); lb.querySelector('#lightbox-title').textContent=card.dataset.lbTitle||''; lb.querySelector('#lightbox-subtitle').textContent=card.dataset.lbSub||''; lb.classList.add('open'); document.body.style.overflow='hidden'; lb.querySelector('.lightbox-close')?.focus();};
  document.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.lightbox-close'))close();else{const c=e.target.closest('[data-lb-src]');if(c)open(c);}});
  document.addEventListener('keydown',e=>{if(lb.classList.contains('open')){if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...lb.querySelectorAll('button,a[href],video[controls],[tabindex="0"]')];if(f.length){if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus();}}}}else if(['Enter',' '].includes(e.key)&&e.target.matches('[data-lb-src]')){e.preventDefault();open(e.target);}});
 }
 const board=document.getElementById('kanban-board'); if(!board)return;
 const status=document.getElementById('kanban-status'),retry=document.getElementById('kanban-retry');
 async function load(){retry.hidden=true;status.textContent='Loading project snapshot…';const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
 try{const res=await fetch('https://kanban-proxy.vercel.app/api/kanban',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',signal:controller.signal});if(!res.ok)throw Error('HTTP '+res.status);const data=await res.json();const items=data?.data?.user?.projectV2?.items?.nodes;if(data.errors||!Array.isArray(items))throw Error('Invalid response');const groups=new Map([['Todo',[]],['In Progress',[]],['Back Burner',[]],['Needs Reviewing',[]],['Done',[]]]);for(const item of items){const title=item?.content?.title;if(typeof title!=='string')continue;const key=item.fieldValues?.nodes?.find(f=>f?.field?.name==='Status')?.name||'Uncategorised';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(title);}board.replaceChildren();for(const [key,titles] of groups){const col=document.createElement('div'),head=document.createElement('h3');head.className='kanban-col-head';head.textContent=(key==='Back Burner'?'Planned':key)+' · '+titles.length;col.append(head);for(const title of titles.length?titles:['No items']){const card=document.createElement('p');card.className='kanban-card';card.textContent=title;col.append(card);}board.append(col);}status.textContent='Retrieved '+new Date().toLocaleString();}catch(e){status.textContent='Snapshot unavailable. Use the GitHub board link or retry.';retry.hidden=false;}finally{clearTimeout(timer);}}
 retry.addEventListener('click',load);if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}},{rootMargin:'200px'});observer.observe(document.getElementById('board'));}else load();
});


/* Selected work — accessible, manual, wrapping card carousel. */
function initProjectCarousel() {
  const section = document.getElementById('selected-work');
  if (!section) return;
  const deck = section.querySelector('.case-grid');
  const cards = [...deck.querySelectorAll('.case-card')];
  if (cards.length < 3) return;
  const controls = section.querySelector('.project-controls');
  const counter = section.querySelector('.project-counter');
  const dots = section.querySelector('.project-dots');
  const previous = section.querySelector('[data-project-prev]');
  const next = section.querySelector('[data-project-next]');
  let current = 0;
  const wrap = index => (index + cards.length) % cards.length;
  const titles = cards.map(card => card.querySelector('h3').textContent.trim());
  const buttons = cards.map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-dot';
    button.setAttribute('aria-label', `Show project ${index + 1}: ${titles[index]}`);
    button.addEventListener('click', () => show(index));
    dots.append(button);
    return button;
  });
  function show(index) {
    current = wrap(index);
    cards.forEach((card, i) => {
      const active = i === current;
      if (!active && card.contains(document.activeElement)) next.focus();
      card.dataset.position = active ? 'active' : i === wrap(current - 1) ? 'prev' : i === wrap(current + 1) ? 'next' : 'hidden';
      card.setAttribute('aria-hidden', String(!active));
      card.querySelectorAll('a,button').forEach(link => { link.tabIndex = active ? 0 : -1; });
      buttons[i].setAttribute('aria-current', String(active));
    });
    counter.textContent = `${current + 1} / ${cards.length} · ${titles[current]}`;
  }
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  deck.addEventListener('click', event => {
    const card = event.target.closest('.case-card');
    if (!card || card.dataset.position === 'active') return;
    event.preventDefault();
    show(Number(card.dataset.projectIndex));
  });
  section.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    show(event.key === 'Home' ? 0 : event.key === 'End' ? cards.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  let start = null;
  let swiped = false;
  deck.addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    start = { x: touch.clientX, y: touch.clientY };
    swiped = false;
  }, { passive: true });
  deck.addEventListener('touchend', event => {
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x, dy = touch.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swiped = true;
      show(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });
  deck.addEventListener('touchcancel', () => { start = null; });
  deck.addEventListener('click', event => {
    if (swiped) { event.preventDefault(); event.stopImmediatePropagation(); swiped = false; }
  }, true);
  deck.addEventListener('pointerdown', event => { if (event.pointerType !== 'touch') swiped = false; });
  deck.classList.add('is-stacked');
  deck.setAttribute('role', 'region');
  deck.setAttribute('aria-roledescription', 'carousel');
  deck.setAttribute('aria-label', 'Selected projects');
  controls.hidden = false;
  section.querySelector('.project-hint').hidden = false;
  show(0);
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProjectCarousel);
} else {
  initProjectCarousel();
}

/* Homepage hero artwork parallax. No foreground movement. */
function initHeroParallax() {
  const hero = document.querySelector('body.home-page .hero');
  if (!hero) return;
  const motion = window.matchMedia('(min-width: 701px) and (prefers-reduced-motion: no-preference)');
  let frame = 0;
  function update() {
    frame = 0;
    hero.classList.toggle('hero-parallax', motion.matches);
    if (!motion.matches) {
      hero.style.removeProperty('--hero-parallax-y');
      return;
    }
    const rect = hero.getBoundingClientRect();
    const offset = Math.min(110, Math.max(0, -rect.top * .18));
    hero.style.setProperty('--hero-parallax-y', `${offset}px`);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  motion.addEventListener('change', schedule);
  schedule();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroParallax, { once: true });
} else { initHeroParallax(); }
