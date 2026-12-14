import { mountWheel } from './project-wheel.js';

const ease = 'cubic-bezier(.22,1,.36,1)';
const clamp = value => Math.min(1, Math.max(0, value));
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const hero = document.querySelector('.home main > section:first-child');
const orbit = hero?.querySelector('.hero-orbit');
const heroLayers = all('.hero-content');
const experience = document.querySelector('#experience');
const story = document.querySelector('.story-track');
const storyFrame = story?.parentElement;
const slides = story ? [...story.children] : [];
const slideNav = storyFrame?.querySelector('.story-nav');
const bottomBlur = document.querySelector('.bottom-blur');
const header = document.querySelector('#site-header');
const contactBody = document.querySelector('.contact-body');
const toggle = document.querySelector('#menu-toggle');
const menu = document.querySelector('#site-menu');
const sectionLabel = document.querySelector('#section-label');
const openMenu = () => toggle.getAttribute('aria-expanded') === 'true';
const smooth = new window.Lenis({ lerp: .1, smoothWheel: true, autoRaf: true });

function animate(element, keyframes, duration, delay = 0, easing = ease) {
  return element.animate(keyframes, { duration, delay, easing, fill: 'backwards' });
}
const reveal = [
  { opacity: 0, transform: 'translateY(14px)', filter: 'blur(6px)' },
  { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
];
function words(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const spans = [];
  for (const node of nodes) {
    const frag = document.createDocumentFragment();
    for (const token of node.textContent.split(/(\s+)/)) {
      if (!token.trim()) { frag.append(token); continue; }
      const span = document.createElement('span');
      span.className = 'inline-block';
      span.textContent = token;
      frag.append(span); spans.push(span);
    }
    node.replaceWith(frag);
  }
  return spans;
}

// Pause each entrance on its first frame until the same viewport boundary is crossed.
function inView(root, items, margin = '-8%') {
  if (!items.length) return;
  const animations = items.map(([el, delay = 0, frames = reveal, duration = 900, timing = ease]) => {
    const motion = animate(el, frames, duration, delay, timing);
    motion.pause();
    return motion;
  });
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    animations.forEach(a => a.play());
    observer.disconnect();
  }, { rootMargin: '0px 0px ' + margin + ' 0px' });
  observer.observe(root);
}

// Sample the reference tile spring (mass 1, stiffness 160, damping 16).
const damped = Array.from({length:61}, (_, i) => {
  const t = i / 60 * .95;
  const w = Math.sqrt(96);
  return (1 - Math.exp(-8 * t) * (Math.cos(w * t) + 8 / w * Math.sin(w * t))).toFixed(5);
});
const tileSpring = 'linear(' + damped.join(',') + ')';
if (hero) {
  for (const layer of heroLayers) {
    all('.t-display .inline-block', layer).forEach((el, i) => animate(el, reveal, 900, 350 + 120 * i));
  }
  const controls = hero.querySelector('.hero-details');
  [...controls.children].forEach((el, i) => animate(el, reveal, 900, 750 + 150 * i));
  all('.orbit-item', hero).forEach((el, i) => animate(el, [
    {opacity:0, transform:'translateX(-50%) translateY(120%) scale(.4)'},
    {opacity:1, transform:'translateX(-50%) translateY(0) scale(1)'}
  ], 1100, 150 + 35 * i));
  animate(hero.querySelector('.hero-title .font-script'), [
    {opacity:0, clipPath:'inset(0 100% 0 0)'}, {opacity:1, clipPath:'inset(0 0% 0 0)'}
  ], 1400, 1100);
}
for (const heading of all('#about h2')) {
  let tiles = 0;
  const tilts = [-7, 5];
  const items = all(':scope > span > span', heading).map((el, i) => {
    if (!el.querySelector('.tile')) return [el, 70 * i];
    const tilt = tilts[tiles++] || 0;
    el.style.transform = 'rotate(' + tilt + 'deg)';
    el.style.setProperty('--hover-tilt', (-1.5 * tilt) + 'deg');
    return [el, 100 + 70 * i, [
      {opacity:0, transform:'scale(.5) rotate(' + (tilt - 14) + 'deg)'},
      {opacity:1, transform:'scale(1) rotate(' + tilt + 'deg)'}
    ], 950, tileSpring];
  });
  inView(heading, items, '-12%');
}
for (const el of all('.page-intro h1,.section-title,.wheel > h2,.story h2')) {
  inView(el, words(el).map((span, i) => [span, i * 60]));
}
for (const el of all('.page-intro .t-lede,.project-card,.ruled > p,.bio-grid > div > p,.faq-list details,#about .mt-10,#about h2 + div,.contact-body,.tool-heading')) {
  inView(el, [[el]]);
}
const bio = document.querySelector('#about [data-speakable]');
const bioWords = bio ? words(bio) : [];
bioWords.filter(el => ['AI', 'Python'].includes(el.textContent)).forEach(el => el.classList.add('text-brand-600'));
const floaters = all('#about > div:first-child > div').slice(0, 3);
const parallax = [[-140,4],[-220,-6],[-90,5]];
function setupKeyboard(board) {
  const keys = all('[data-skill]', board);
  const screen = board.querySelector('.key-display');
  const skill = screen.querySelector('strong');
  const group = screen.querySelector('small');
  const link = screen.querySelector('a');
  let selected = 0;
  function press(index) {
    keys[selected].setAttribute('aria-pressed', 'false');
    selected = (index + keys.length) % keys.length;
    const key = keys[selected];
    key.setAttribute('aria-pressed','true');
    key.classList.add('pressed');
    setTimeout(() => key.classList.remove('pressed'), 155);
    skill.textContent = key.dataset.skill;
    group.textContent = key.dataset.group;
    link.textContent = key.dataset.related + ' ↗';
    link.href = key.dataset.link;
    animate(screen, [{filter:'brightness(1.5)'},{filter:'none'}], 260);
  }
  board.addEventListener('click', event => {
    const key = event.target.closest('.key');
    if (key) press(key.dataset.skip ? selected + Number(key.dataset.skip) : keys.indexOf(key));
  });
  document.addEventListener('keydown', event => {
    if (event.repeat || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey ||
        openMenu() || document.querySelector('dialog[open]') || event.target.isContentEditable ||
        event.target.closest('input,textarea,select')) return;
    const index = keys.findIndex(key => key.getAttribute('aria-keyshortcuts') === event.key.toUpperCase());
    if (index < 0) return;
    const rect = board.getBoundingClientRect();
    if (rect.top < innerHeight * .6 && rect.bottom > innerHeight * .4) press(index);
  });
  inView(board, all('.key',board).map((key,i) => [key, 15*i, [
    {opacity:.45,transform:'translateY(-12px)'}, {opacity:1,transform:'none'}
  ], 420, tileSpring]));
}

function setupLetter(mail) {
  const letter = mail.querySelector('.letter');
  const setOpen = open => {
    mail.setAttribute('aria-expanded', String(open));
    mail.setAttribute('aria-label', open ? 'Close the letter from Shazan' : 'Open a letter from Shazan');
    letter.setAttribute('aria-hidden', String(!open));
  };
  let pinned = false;
  mail.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setOpen(true); });
  mail.addEventListener('pointerleave', () => { if (!pinned) setOpen(false); });
  mail.addEventListener('click', () => { pinned = !pinned; setOpen(pinned); });
  mail.addEventListener('keydown', e => { if (e.key === 'Escape') { pinned = false; setOpen(false); } });

  const copy = document.querySelector('.copy-email');
  const result = document.querySelector('.copy-result');
  const address = document.querySelector('.contact-email');
  let timer;
  copy.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const box = copy.getBoundingClientRect();
    copy.style.translate = (event.clientX-box.left-box.width/2)*.22 + 'px ' +
      (event.clientY-box.top-box.height/2)*.25 + 'px';
  });
  copy.addEventListener('pointerleave', () => { copy.style.translate = ''; });
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address.textContent);
      result.textContent = 'Email copied!';
      pinned = true;
      setOpen(true);
    } catch {
      window.getSelection().selectAllChildren(address);
      result.textContent = 'Email selected. Copy it from your browser menu.';
    }
    timer = setTimeout(() => { result.textContent = ''; }, 3000);
  });
}
if (hero) {
  setupKeyboard(document.querySelector('.keyboard'));
  setupLetter(document.querySelector('.mail'));
}


const wheel = document.querySelector('.wheel-track');
if (wheel) mountWheel(wheel);

let menuAnimation;
function setMenu(open, immediate = false) {
  const currentClip = menu.hidden ? 'circle(0% at 2.5rem 2rem)' : getComputedStyle(menu).clipPath;
  menuAnimation?.cancel();
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('menu-open',open);
  document.querySelector('main').inert = open;
  document.querySelector('footer').inert = open;
  menu.inert = !open;
  if (open) smooth.stop(); else smooth.start();
  menu.hidden = false;
  const goal = 'circle(' + (open ? '150%' : '0%') + ' at 2.5rem 2rem)';
  menu.style.clipPath = goal;
  if (immediate) menu.hidden = !open;
  else {
    menuAnimation = animate(menu, [{clipPath: currentClip === 'none' ? 'circle(150% at 2.5rem 2rem)' : currentClip}, {clipPath:goal}], 800);
    menuAnimation.onfinish = () => { menu.hidden = !openMenu(); };
    if (open) {
      all('.menu-major a', menu).forEach((el, i) => animate(el, [
        {opacity:0, transform:'translateY(100%)'}, {opacity:1, transform:'translateY(0)'}
      ], 800, 150 + i * 60));
      animate(menu.querySelector('.menu-minor'), [{opacity:0},{opacity:1}], 350, 500);
    }
  }
  schedule();
}
toggle.addEventListener('click', () => setMenu(!openMenu()));
document.addEventListener('click', event => {
  const a = event.target.closest('a');
  if (!a || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (openMenu()) setMenu(false);
  const url = new URL(a.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname) return;
  const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : 0;
  if (target === null) {
    const index = slides.findIndex(panel => panel.dataset.slide === url.hash.slice(1));
    if (index < 0) return;
    event.preventDefault();
    if (location.hash !== url.hash) history.pushState(null, '', url.hash);
    goToSlide(index,true);
    return;
  }
  event.preventDefault();
  if (url.hash !== location.hash) history.pushState(null,'',url.pathname + url.hash);
  smooth.scrollTo(target, { duration: 1, offset: menu.contains(a) || target === experience || a.closest("dialog") ? 0 : -64, force:true });
});
document.addEventListener('keydown', event => {
  if (!openMenu()) return;
  if (event.key === 'Escape') { setMenu(false); toggle.focus(); }
  if (event.key === 'Tab') {
    const last = menu.querySelector('.menu-minor a:last-child');
    if (event.shiftKey && document.activeElement === toggle) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggle.focus(); }
  }
});
window.addEventListener('pageshow', event => { if (event.persisted) setMenu(false,true); });

let slideStep = 0;
let currentSlide = -1;
function activateSlide(index) {
  if (index === currentSlide) return;
  currentSlide = index;
  slides.forEach((panel, i) => {
    panel.inert = index !== -1 && index !== i;
  });
  if (index === -1) return;
  slideNav.querySelector('.open-index span').textContent = String(index+1).padStart(2,'0') + ' / ' + slides.length;
  slideNav.dataset.tone = slides[index].dataset.nav;
  all('[data-story-to]', slideNav).forEach((dot, i) => dot.setAttribute('aria-current', i === index));
  slideNav.firstElementChild.disabled = index === 0;
  slideNav.lastElementChild.disabled = index === slides.length - 1;
}
function goToSlide(index, immediate = false) {
  if (index < 0 || index >= slides.length) return;
  const top = experience.getBoundingClientRect().top + window.scrollY;
  const target = slideStep ? top + slideStep * index : slides[index];
  smooth.scrollTo(target, {duration:.62, immediate:immediate || Math.abs(index-currentSlide)>2});
}
function setupSchoolComputer(computer) {
  const panel = computer.closest('.story-school');
  const face = computer.querySelector('.school-face');
  panel.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const rect = face.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / rect.width) - .5;
    const y = clamp((event.clientY - rect.top) / rect.height) - .5;
    face.style.setProperty('--look-x', x * 16 + '%');
    face.style.setProperty('--look-y', y * 14 + '%');
  });
  panel.addEventListener('pointerleave', () => {
    face.style.removeProperty('--look-x');
    face.style.removeProperty('--look-y');
  });
  computer.addEventListener('click', () => {
    const active = computer.getAttribute('aria-pressed') === 'true';
    computer.setAttribute('aria-pressed', String(!active));
    animate(computer, [
      { transform: 'scale(1)' },
      { transform: 'scale(.96) rotate(-2deg)', offset: .2 },
      { transform: 'scale(1.04) rotate(2deg)', offset: .55 },
      { transform: 'scale(1)' }
    ], 480, 0, 'ease-in-out');
  });
}
function openLinkedSlide() {
  const index = slides.findIndex(panel => panel.dataset.slide === location.hash.slice(1));
  if (index >= 0) goToSlide(index, true);
}
if (story) {
  window.addEventListener('hashchange', openLinkedSlide);
  const picker = document.querySelector('#story-index');
  const opener = slideNav.querySelector('.open-index');
  opener.addEventListener('click', () => {
    const active = slideStep ? currentSlide : slides.findIndex(panel => panel.getBoundingClientRect().bottom > innerHeight/2);
    all('[data-story-to]', picker).forEach((button,i) => button.setAttribute('aria-current', i === active));
    picker.showModal();
    picker.querySelector('[aria-current=true]')?.focus({preventScroll:true});
    picker.querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'});
    animate(picker,[{opacity:0,transform:'translateY(1rem) scale(.97)'},{opacity:1,transform:'none'}],320);
  });
  picker.querySelector('.index-heading button').addEventListener('click', () => picker.close());
  picker.addEventListener('click', event => {
    if (event.target.closest('a')) picker.close();
    if (event.target === picker) {
      const box = picker.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) picker.close();
    }
  });
  experience.addEventListener('click', event => {
    const button = event.target.closest('[data-story-to],[data-story-step]');
    if (!button) return;
    const index = button.hasAttribute('data-story-to') ? Number(button.dataset.storyTo) : currentSlide + Number(button.dataset.storyStep);
    if (picker.open) {
      picker.close();
      const hash = '#' + slides[index].dataset.slide;
      if (location.hash !== hash) history.pushState(null, '', hash);
      goToSlide(index,true);
      return;
    }
    goToSlide(index);
  });

  let swipeStart;
  story.addEventListener('touchstart', event => {
    swipeStart = slideStep && event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  story.addEventListener('touchend', event => {
    if (!swipeStart) return;
    const dx = event.changedTouches[0].clientX - swipeStart.clientX;
    const dy = event.changedTouches[0].clientY - swipeStart.clientY;
    swipeStart = null;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy)*1.5)) goToSlide(currentSlide - Math.sign(dx));
  }, {passive:true});
  document.addEventListener('keydown', event => {
    if (!slideStep || picker.open || openMenu() || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (Math.abs(storyFrame.getBoundingClientRect().top)>1) return;
    event.preventDefault();
    goToSlide(currentSlide + (event.key === 'ArrowRight' ? 1 : -1));
  });
  const previewObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    }
  });
  for (const panel of slides) {
    const art = panel.querySelector('.work-art');
    if (!art) continue;
    const computer = art.classList.contains('school-computer');
    if (computer) setupSchoolComputer(art);
    if (computer || art.querySelector('.site-preview')) previewObserver.observe(art);
    if (art.classList.contains('cover-fan')) continue;
    inView(panel, [[art, 80, [
      {opacity:0, transform:'translateY(28px) scale(.92)'},
      {opacity:1, transform:'translateY(0) scale(1)'}
    ], 950]]);
  }
}
let scheduled = false;
let floaterTops = [];
function documentTop(el) {
  let y = 0;
  for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
  return y;
}
function draw() {
  scheduled = false;
  const y = window.scrollY;
  let inStory = false;
  if (slideStep) {
    const position = -experience.getBoundingClientRect().top / slideStep;
    const limit = slides.length - 1;
    inStory = position >= -.25 && position <= limit+.25;
    const progress = Math.max(0, Math.min(position,limit));
    const index = Math.floor(progress);
    // Allow a short pause on each project before the next transition.
    const t = clamp((progress-index-.13)/.74);
    const shift = index + t*t*(3-2*t);
    story.style.transform = 'translateX(' + -100*shift + '%)';
    activateSlide(Math.round(progress));
  }
  if (hero) {
    const p = clamp(-hero.getBoundingClientRect().top / hero.offsetHeight);
    orbit.style.transform = 'translateY(' + (-60*p) + 'px) scale(' + (1-.38*p) + ') rotate(' + (75*p) + 'deg)';
    for (const layer of heroLayers) {
      layer.style.transform = 'translateY(' + 160*p + 'px)';
      layer.style.opacity = 1 - clamp(p/.75);
    }
    floaters.forEach((el,i) => {
      const p = clamp((y + innerHeight - floaterTops[i]) / (innerHeight + el.offsetHeight));
      el.style.transform = 'translateY(' + (p-.5)*parallax[i][0] + 'px) rotate(' + (p-.5)*parallax[i][1] + 'deg)';
    });
    const rect = bio.getBoundingClientRect();
    const progress = clamp((innerHeight*.85 - rect.top) / (innerHeight*.35 + rect.height));
    bioWords.forEach((el,i) => { el.style.opacity = .22 + .78 * clamp(progress*bioWords.length-i); });
  }
  const pageProgress = y / Math.max(1,document.documentElement.scrollHeight - innerHeight);
  bottomBlur.style.opacity = inStory ? 0 : 1 - clamp((pageProgress-.96)/.035);
  if (contactBody) {
    // Let the header scroll away before it covers the contact details.
    const shift = Math.max(-header.offsetHeight, Math.min(0, contactBody.getBoundingClientRect().top - header.offsetHeight - 16));
    header.style.setProperty('--header-shift', shift + 'px');
  }
  if (!openMenu()) {
    const item = document.elementsFromPoint(innerWidth / 2, 30).find(el => el.closest('[data-nav]'))?.closest('[data-nav]');
    header.dataset.tone = item?.dataset.nav || 'dark';
    updateLabel(item?.dataset.label || 'Contact');
  } else updateLabel('Close');
}
let labelMotion;
let nextLabel;
function updateLabel(label) {
  nextLabel = label;
  if (labelMotion || sectionLabel.textContent === label) return;
  if (!sectionLabel.textContent) { sectionLabel.textContent = label; return; }
  labelMotion = animate(sectionLabel,[{opacity:1,translate:'0 0',filter:'blur(0)'},{opacity:0,translate:'0 -6px',filter:'blur(4px)'}],350);
  labelMotion.onfinish = () => {
    sectionLabel.textContent = nextLabel;
    labelMotion = null;
    animate(sectionLabel,[{opacity:0,translate:'0 6px',filter:'blur(4px)'},{opacity:1,translate:'0 0',filter:'blur(0)'}],350);
  };
}
function schedule() { if (!scheduled) { scheduled = true; requestAnimationFrame(draw); } }
function resize() {
  if (story) {
    experience.classList.remove('story-stacked');
    // Larger text and short viewports can make a panel taller than the screen.
    const stacked = story.offsetHeight > window.innerHeight + 1;
    experience.classList.toggle('story-stacked', stacked);
    slideStep = stacked ? 0 : Math.min(story.clientWidth, story.clientHeight * .7);
    experience.style.height = stacked ? '' : (story.offsetHeight + slideStep*(slides.length-1)) + 'px';
    if (stacked) {
      story.style.transform = '';
      activateSlide(-1);
    }
    floaterTops = floaters.map(documentTop);
  }
  smooth.resize();
  draw();
}
window.addEventListener('resize',resize);
window.addEventListener('scroll',schedule,{passive:true});
document.fonts.ready.then(() => { resize(); openLinkedSlide(); });
resize();
