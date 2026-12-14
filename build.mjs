import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { projects, zobiqueWork, skills, faq, email, linkedin, github } from './portfolio-data.mjs';

const fragment = name => readFileSync(new URL('./templates/' + name + '.html', import.meta.url), 'utf8');
const routes = [['About','/about'], ['Projects','/projects'], ['AI work','/ai-work'], ['FAQ','/faq']];
const link = ([title, href]) => `<a href="${href}">${title}</a>`;
const links = routes.map(link).join('');
const pill = (title, href, solid = false) => `<a class="pill ${solid ? 'pill-solid' : 'pill-outline'}" href="${href}">${title}</a>`;
const chips = tools => `<ul class="chips">${tools.map(tool => `<li>${tool}</li>`).join('')}</ul>`;
const picture = (image, alt) => `<img src="/shazan/${image}.webp" alt="${alt}" loading="lazy" decoding="async">`;
const cta = p => pill(p.action + ' ↗', p.url);
const previewLink = p => p.screenshots ? '/projects#' + p.image + '-screens' : '/shazan/' + p.image + '.webp';
const screenLink = screen => `<a href="/shazan/${screen.image}.webp" aria-label="Open ${screen.label.toLowerCase()} at full size">${picture(screen.image, '')}<span>${screen.label}</span></a>`;
const phonePreview = p => `<span class="phone-preview">${p.screenshots.slice(0,2).map(screen => picture(screen.image, '')).join('')}</span>`;
const menu = `<header id="site-header"><button type="button" id="menu-toggle" aria-expanded="false" aria-controls="site-menu" aria-label="Open menu"><span class="menu-lines"><i></i><i></i><i></i></span><span class="t-label" id="section-label"></span></button><a class="signature" href="/" aria-label="Shazan Khan home"><b>SK</b><span>Shazan Khan</span></a><a class="hello pill" href="mailto:${email}">Say hello</a></header>
<nav id="site-menu" data-lenis-prevent aria-label="Main navigation" hidden><div class="menu-inner"><div class="menu-major">${[['Intro','/'],['About','/#about'],['Projects','/#projects'],['Experience','/#experience'],['Toolkit','/#toolkit'],['Contact','/#contact']].map(item => `<span>${link(item)}</span>`).join('')}</div><div class="menu-minor">${links}${link(['Résumé ↗','/shazan/resume.pdf'])}</div></div></nav>`;
const footer = fragment('footer')
  .replace('{{links}}', links)
  .replace('{{linkedin}}', linkedin)
  .replace('{{github}}', github)
  .replace('{{email}}', email);
// Use the project tool lists where possible. Some skills relate to the
// design, deployment or data layer rather than the public stack summary.
const relatedWork = {
  React:'voicenity', Figma:'voicenity', Python:'ventureai', SQLAlchemy:'feedsense',
  PostgreSQL:'tutor_quest', SQLite:'ayurbalance', Java:'expense-tracker',
  'Azure VM':'ventureai', Git:'ventureai', 'GitHub Actions':'ventureai',
  Vercel:'feedsense', Nginx:'ventureai'
};
const letters = 'QWERTYUIOPASDFGHJKLZXCVBNM';
const shortNames = {
  TypeScript:'TS', JavaScript:'JS', 'Tailwind CSS':'Tailwind', PostgreSQL:'Postgres',
  SQLAlchemy:'SQLAlch.', 'GitHub Actions':'Actions', 'BERT–GRU':'BERT–GRU'
};
const skillKeys = Object.entries(skills).flatMap(([group,items], color) =>
  items.map(skill => ({ skill, group, color })));
const keycap = ({skill,group,color}, i) => {
  const id = relatedWork[skill] || projects.find(p => p.tools.includes(skill)).image;
  const project = projects.find(p => p.image === id);
  const name = project?.name || zobiqueWork.find(work => work.key === id).name;
  const href = project ? '/projects#' + id : '#' + id;
  return `<button type="button" class="key key-${color}" data-skill="${skill}" data-group="${group}"
    data-link="${href}" data-related="${name}" aria-pressed="${i === 0}" aria-label="${skill}, key ${letters[i]}" aria-keyshortcuts="${letters[i]}">
    <span><b>${letters[i]}</b><small>${shortNames[skill] || skill}</small></span></button>`;
};
const toolkit = `<section class="toolkit" id="toolkit" data-nav="light" data-label="Toolkit" aria-labelledby="tool-heading">
  <div class="tool-wrap">
    <div class="tool-heading">
      <div><h2 class="t-display" id="tool-heading">My <em>toolkit</em></h2>
        <p>Press a key to explore related work.</p>
      </div>
      <ul>${Object.keys(skills).map((group,i) => `<li class="key-${i}">${group}</li>`).join('')}</ul>
    </div>
    <div class="keyboard">
      <div class="key-console">
        <div class="key-brand" aria-hidden="true">SK<span>–26</span><i></i><i></i><i></i></div>
        <div class="key-display" aria-live="polite" aria-atomic="true">
          <strong>React</strong><small>Frontend</small><a href="#voicenity">Voicenity ↗</a>
        </div>
      </div>
      <div class="key-tray" role="group" aria-label="Interactive toolkit">
        ${skillKeys.slice(0,10).map(keycap).join('')}
        ${skillKeys.slice(10,19).map((item,i) => keycap(item,i+10)).join('')}
        <button type="button" class="key key-arrow" data-skip="-1" aria-label="Previous skill"><span>←</span></button>
        ${skillKeys.slice(19).map((item,i) => keycap(item,i+19)).join('')}
        <button type="button" class="key key-arrow" data-skip="1" aria-label="Next skill"><span>→</span></button>
      </div>
    </div>
  </div>
</section>`;
const contact = fragment('contact-heading').replaceAll('{{email}}', email).replace('{{linkedin}}', linkedin);

function projectCard(p) {
  const gallery = p.screenshots ? `<details class="screen-gallery" id="${p.image}-screens"><summary>Browse all ${p.screenshots.length} app screens</summary><ul>${p.screenshots.map(screen => `<li>${screenLink(screen)}</li>`).join('')}</ul></details>` : '';
  const preview = p.screenshots
    ? `<div class="phone-preview">${p.screenshots.slice(0,2).map(screenLink).join('')}</div>`
    : `<a class="project-preview" href="${previewLink(p)}" aria-label="Open the full-size screenshot for ${p.name}">${picture(p.image, '')}</a>`;
  const actions = `<div class="actions">${cta(p)}${p.repository ? pill('View on GitHub ↗',p.repository) : ''}</div>`;
  return `<article class="project-card" id="${p.image}">${preview}<div><p class="t-label">${p.category}</p><h2>${p.name}</h2><p>${p.description}</p>${chips(p.tools)}${actions}</div>${gallery}</article>`;
}
function wheel() {
  const cards = projects.map((p,i) => `<button class="tile wheel-tile" type="button" aria-label="Show ${p.name}" data-project="${i}" aria-current="${i===0}">${p.screenshots ? phonePreview(p) : picture(p.image + '-tile', '')}</button>`).join('');
  const captions = projects.map((p,i) => `<article ${i ? 'hidden' : ''}><h3 class="t-label">${p.name}</h3><p>${p.description}</p>${chips(p.tools)}<div class="actions">${cta(p)}${p.screenshots ? pill('See app screens',previewLink(p)) : ''}</div></article>`).join('');
  return `<section id="projects" data-label="Projects" data-nav="light" class="wheel" aria-label="Selected projects" aria-roledescription="carousel"><h2 class="t-label">Swipe to explore</h2><div class="wheel-track" tabindex="0" aria-label="Project carousel, use left and right arrow keys">${cards}</div><div class="wheel-caption" aria-live="polite">${captions}</div><div class="wheel-controls"><button type="button" aria-label="Previous project">←</button><span class="t-label">01 / ${String(projects.length).padStart(2,'0')}</span><button type="button" aria-label="Next project">→</button></div></section>`;
}

const number = n => String(n).padStart(2, '0');
function workPreview(work, device = 'desktop') {
  const key = work.key || work.image;
  const suffix = device === 'desktop' ? '-desktop-scroll' : '-scroll';
  return `<span class="site-preview preview-${device} screen-${key}" role="img" aria-label="${work.name} on ${device}"
    style="--screen:url('/experience/${key}${suffix}.webp')"></span>`;
}

function workPanel(work, i) {
  const { key, heading, role, url, contribution, name } = work;
  const tone = ['paper', 'dark', 'peach'][i % 3];
  const visual = key === 'vastav'
    ? fragment('lead-cost')
    : `<div class="work-screens">${workPreview(work)}${workPreview(work, 'mobile')}</div>`;
  const action = key === 'vastav' ? 'Read case study' : 'Visit website';
  return `<article class="story work-panel story-${tone} work-${key} ${i % 2 ? 'work-reverse' : ''}"
      aria-label="${name}" data-slide="${key}" data-nav="${tone === 'dark' ? 'dark' : 'light'}" data-label="Experience">
    <div class="work-text">
      <p class="t-label work-label"><span>${number(i + 1)} / ${number(zobiqueWork.length)}</span> ${role}</p>
      <h2 class="t-display" aria-label="${name}">${heading.slice(0,-1).map(line => line+'<br>').join('')}<em>${heading.at(-1)}</em></h2>
      <p class="story-copy">${contribution}</p>
      <a class="pill pill-outline" href="${url}" aria-label="${action} for ${name}" target="_blank" rel="noopener noreferrer">${action} ↗</a>
    </div>
    <div class="work-art">${visual}</div>
  </article>`;
}

const venture = projects.find(project => project.image === 'ventureai');
const chapters = ['Experience', ...zobiqueWork.map(work => work.name), 'VentureAI', 'Education', 'CGPA'];
const experience = `<section id="experience" class="story-stacked" aria-label="Experience and education">
  <div class="story-sticky">
    <div class="story-track">
      <article class="story story-dark story-cover" data-slide="experience" data-nav="dark" data-label="Experience">
        <div class="role-intro">
          <p class="t-label">Zobique Pvt. Ltd.</p>
          <h2 class="t-display">AI software<br>engineer<br><em>intern</em></h2>
          <p class="story-copy">I’ve worked on ${zobiqueWork.length} projects at Zobique, from designing and building Voicenity’s frontend to researching AI tools.</p>
          <button type="button" class="pill pill-solid" data-story-to="1">Explore the projects →</button>
        </div>
        <div class="work-art cover-fan" aria-hidden="true">
          ${['doctorrating', 'zobique', 'voicenity', 'silver'].map(key => workPreview(zobiqueWork.find(work => work.key === key), 'mobile')).join('')}
        </div>
      </article>
      ${zobiqueWork.map(workPanel).join('')}
      <article class="story story-project story-dark" data-nav="dark" data-label="AI work" data-slide="ventureai">
        <div class="work-text">
          <p class="t-label work-label"><span>Featured project</span> AI pitch deck analyzer</p>
          <h2 class="t-display">Venture<em>AI</em></h2>
          <p class="story-copy">I built four AI agents to review pitch decks. They summarize the business, flag risks, suggest questions for founders and score each pitch.</p>
          <ul class="venture-stack" aria-label="VentureAI technologies">
            <li>LangGraph</li><li>FastAPI</li><li>Azure</li>
          </ul>
          <div class="actions">
            ${pill('Visit VentureAI ↗',venture.url,true)}
            ${pill('Explore my AI work','/ai-work')}
          </div>
        </div>
        <div class="work-art venture-art">
          ${workPreview(venture)}
          <p class="venture-result">
            <svg aria-hidden="true" viewBox="0 0 48 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l14 14 10-10 17 20m-14 0h14V16"/></svg>
            <strong>80%+</strong> less manual review time
          </p>
        </div>
      </article>
      <article class="story story-school" data-slide="education" data-nav="light" data-label="Education">
        <div>
          <p class="t-label">Manav Rachna University · Faridabad · 2024–2028</p>
          <h2 class="t-display">Computer<br><span class="degree-accent">science &amp;</span><br>engineering</h2>
          <p class="story-copy">I’m pursuing a B.Tech with a specialization in artificial intelligence and machine learning.</p>
          <div class="actions">
            <button type="button" class="pill pill-ink" data-story-to="${chapters.indexOf('CGPA')}">View my CGPA →</button>
            ${pill('Download résumé ↗','/shazan/resume.pdf')}
          </div>
        </div>
        <button class="work-art school-computer" type="button" aria-label="Show heart eyes on the computer" aria-pressed="false">
          <img src="/shazan/grad-computer.webp" alt="" width="1254" height="1254" loading="lazy" decoding="async" draggable="false">
          <span class="school-glint" aria-hidden="true"></span>
          <span class="school-face" aria-hidden="true">
            <span class="school-expression">
              <span class="school-eye"></span>
              <span class="school-eye"></span>
              <span class="school-smile"></span>
            </span>
          </span>
        </button>
      </article>
      ${fragment('cgpa')}
    </div>
    <nav class="story-nav" aria-label="Experience slides" data-tone="dark">
      <button type="button" data-story-step="-1" aria-label="Previous slide">←</button>
      <button type="button" class="open-index" aria-haspopup="dialog" aria-controls="story-index">
        <svg width="15" height="15" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><rect width="7" height="7" rx="1.5"/><rect x="9" width="7" height="7" rx="1.5"/><rect y="9" width="7" height="7" rx="1.5"/><rect x="9" y="9" width="7" height="7" rx="1.5"/></svg>
        Project index <span>01 / ${number(chapters.length)}</span>
      </button>
      ${chapters.map((name,i) => `<button type="button" data-story-to="${i}" aria-label="${name}" title="${name}" aria-current="${i===0}"></button>`).join('')}
      <button type="button" data-story-step="1" aria-label="Next slide">→</button>
    </nav>
  </div>
  <dialog id="story-index" aria-labelledby="index-title" data-lenis-prevent>
    <div class="index-heading"><h2 id="index-title">Project index</h2>
      <button type="button" aria-label="Close index">×</button>
    </div>
    ${chapters.map((name,i) => `<button type="button" data-story-to="${i}"><small>${number(i+1)}</small>${name}</button>`).join('')}
    <a href="#toolkit">Skip to toolkit ↓</a>
  </dialog>
</section>`;

function hero() {
  const tiles = [
    { image: '/hero/ventureai-tile.webp', shape: 'landscape' },
    { script: 'Faridabad', background: '#fff' },
    { image: '/hero/sanket-tile.webp', shape: 'landscape' },
    { icon: 'android', background: '#138a3f' },
    { icon: 'figma', background: '#f9f7f3' },
    { icon: 'github', background: '#fff' },
    { icon: 'nextjs', background: '#141414', tone: 'invert' },
    { icon: 'postgresql', background: '#4169e1' },
    { icon: 'kotlin', background: '#211936' },
    { icon: 'fastapi', background: '#0b1f3a', tone: 'white' },
    { image: '/hero/ayurbalance-dashboard.webp', shape: 'portrait' },
    { icon: 'tailwindcss', background: '#2496ed', tone: 'white' },
    { image: '/hero/portrait.webp', shape: 'landscape' },
    { icon: 'react', background: '#20232a' },
    { icon: 'supabase', background: '#20bd75', tone: 'white' },
    { icon: 'vitejs', background: '#fff' },
    { icon: 'javascript', background: '#f0db4f' },
    { icon: 'python', background: '#3776ab', tone: 'yellow' },
    { image: '/hero/zobique-logo.webp' },
    { icon: 'typescript', background: '#3178c6', tone: 'invert' }
  ];
  const tilts = [-8, 5, -3, 9, -6, 4, -10, 7, -2, 6];
  const items = tiles.map((tile, index) => {
    const angle = 360 * index / tiles.length - 9;
    const tilt = tilts[(index + 8) % tilts.length];
    const art = tile.script
      ? `<span class="font-script">${tile.script}</span>`
      : `<img src="${tile.image || '/vendor/devicon/' + tile.icon + '.svg'}" alt="">`;
    const kind = tile.image ? 'work-sample' : 'tool-mark';
    return `<div class="orbit-slot" style="--angle:${angle}deg;--tilt:${tilt}deg">
        <div class="orbit-item">
          <div class="tile ${kind} ${tile.shape || 'square'} ${tile.tone || ''}" style="background:${tile.background || 'var(--peach)'}">${art}</div>
        </div>
      </div>`;
  });
  const name = '<span class="inline-block">Shazan</span> <span class="inline-block">Khan</span>';
  return fragment('hero').replaceAll('{{name}}', name).replace('{{tiles}}', items.join('\n      '));
}
const home = hero() + fragment('intro') + wheel() + experience + toolkit + contact;
const intro = (label,title,description) => `<header class="page-intro"><div class="t-label crumb">${link(['Home','/'])} / ${label}</div><h1 class="t-display">${title}</h1><p class="t-lede">${description}</p></header>`;
const about = intro('About','About Shazan Khan','Full-stack developer, AI engineer, and computer science student at Manav Rachna University.') + `<div class="inner-body"><section class="bio-grid"><img class="identity-card" src="/shazan/portrait.webp" alt="Portrait of Shazan Khan"><div><h2 class="section-title">Biography</h2><p>I like working on both sides of a product. I’ll take a design from Figma into React or Next.js, then build the API, data model, and AI workflow that make it useful.</p><p>Outside of work, I experiment with AI tools and build side projects. VentureAI, FeedSense, and my student performance predictor each explore a different way to turn data into something people can use.</p>${pill('See the projects','/projects')}</div></section><section class="ruled"><h2 class="section-title">Experience</h2><h3>AI Software Engineer Intern</h3><p class="t-label">Zobique Pvt. Ltd. · Aug 2026 – Present</p><p>I work on intelligent web applications and LLM-powered backend workflows in a production environment.</p>${['doctorrating','zobique','vastav','voicenity'].map(key => zobiqueWork.find(work => work.key === key)).map(work => `<h3>${work.name}</h3><p class="t-label">${work.role}</p><p>${work.contribution}</p>`).join('')}</section><section class="ruled"><h2 class="section-title">Skills</h2>${Object.entries(skills).map(([group,items]) => `<p class="t-label">${group}</p>${chips(items)}`).join('')}</section><section class="ruled"><h2 class="section-title">Education</h2><h3>B.Tech in Computer Science and Engineering</h3><p class="t-label">Manav Rachna University · Faridabad · 2024–2028</p><p>My focus is AI, machine learning systems, and full-stack development. I studied science in senior secondary school before pursuing engineering.</p></section><section class="ruled"><h2 class="section-title">Get in touch</h2><div class="actions">${pill('Email me','mailto:'+email,true)}${pill('GitHub ↗',github)}${pill('LinkedIn ↗',linkedin)}${pill('Download résumé ↗','/shazan/resume.pdf')}</div></section></div>`;
const projectPage = intro('Projects','Projects','Web and Android projects I’ve built for AI, education, wellness, and everyday tasks.') + `<div class="project-list">${projects.map(projectCard).join('')}</div>`;
const ai = intro('AI work','Applied AI','Projects that use AI to match investors, interpret feedback, predict academic performance, and screen tomato leaves for signs of blight.') + `<div class="project-list">${projects.filter(project => project.ai).map(projectCard).join('')}</div>`;
const questions = intro('FAQ','Frequently asked questions','A little more about my work, education, and how to reach me.') + `<div class="inner-body faq-list">${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a.replace(email,link([email,'mailto:'+email]))}</p></details>`).join('')}<div class="actions">${pill('Get in touch','mailto:'+email,true)}${pill('Download résumé ↗','/shazan/resume.pdf')}</div></div>`;
const pages = [
  ['', 'Full-stack Developer & AI Engineer', 'Intro', home],
  ['about','About Shazan Khan','About',about],
  ['projects','Projects','Projects',projectPage],
  ['ai-work','Applied AI','AI work',ai],
  ['faq','Frequently Asked Questions','FAQ',questions]
];
for (const [path,title,label,content] of pages) {
  const dir = new URL('./public/'+(path ? path+'/' : ''), import.meta.url);
  mkdirSync(dir,{recursive:true});
  const pageTitle = title+' | Shazan Khan';
  const description = 'Shazan Khan’s portfolio of full-stack web applications, AI engineering projects, and experience at Zobique.';
  const html = `<!doctype html><html lang="en" class="__variable_a80a2d __variable_e9cc7a"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${pageTitle}</title><meta name="description" content="${description}"><meta name="author" content="Shazan Khan"><meta name="theme-color" content="#200b03"><meta property="og:title" content="${pageTitle}"><meta property="og:description" content="${description}"><meta property="og:image" content="/shazan/portrait.webp"><link rel="icon" type="image/webp" sizes="128x128" href="/favicon.webp?v=2"><link rel="preload" as="font" href="/_next/static/media/7b0b24f36b1a6d0b-s.p.woff2" type="font/woff2" crossorigin><link rel="stylesheet" href="/_next/static/css/1ec09558292fcd69.css"><link rel="stylesheet" href="/portfolio.css"><script defer src="/vendor/lenis-1.3.4.min.js"></script><script type="module" src="/portfolio.js"></script></head><body class="${path ? 'inner' : 'home'}"><a class="skip" href="#main-content">Skip to content</a>${menu}<main id="main-content" data-nav="${path?'light':'dark'}" data-label="${label}">${content}</main>${footer}<div class="bottom-blur pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16 sm:h-24" aria-hidden="true"></div></body></html>`;
  writeFileSync(new URL('index.html',dir),html);
}


