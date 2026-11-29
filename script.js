/* Layout and behavior. Most edits belong in content.js or styles.css. */
const $ = (selector) => document.querySelector(selector);
const e = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL = (value) => /^(https?:\/\/|mailto:)/i.test(value) || (value && !/^[a-z][a-z\d+.-]*:|^\/\//i.test(value)) ? e(value) : '#';
const tags = (items) => items.map(t => `<span class="tag">${e(t)}</span>`).join('');
function artwork(index = 0) {
  return `<div class="blueprint art-${index % 3}" aria-hidden="true"><div class="grid"></div><div class="shape shape-one"></div><div class="shape shape-two"></div><span class="drawing-label">CONCEPT / ${String(index + 1).padStart(2, '0')}</span><span class="cross">+</span></div>`;
}
function projectImage(p, i) {
  return p.image ? `<img src="${safeURL(p.image)}" alt="${e(p.imageAlt)}" loading="lazy">` : artwork(i);
}
function card(p, i) {
  const destination = p.page
    ? safeURL(p.page)
    : `#project/${encodeURIComponent(p.id)}`;

  return `
    <a class="project-card" href="${destination}">
      <div class="project-image">${projectImage(p, i)}</div>
      <div class="card-meta">
        <span>${e(p.category)}</span>
        <span>${e(p.year)}</span>
      </div>
      <h3>${e(p.title)} <span aria-hidden="true">↗</span></h3>
      <p>${e(p.summary)}</p>
      <div class="tags">${tags(p.tools)}</div>
    </a>
  `;
}
// Decorative line drawings stay sharp at every screen size.
function sketch(type) {
 const drawings = {
 design: `<path d="M25 143 124 180 252 120 151 84Z M25 143v15l99 38 128-60v-16 M124 180v16 M75 139V75q0-32 30-45l33-14q30-12 43 15l22 68 M75 75l36 15 52-23 M111 90v64 M181 31l-37 16q-30 12-30 43"/><ellipse cx="151" cy="94" rx="21" ry="30" transform="rotate(20 151 94)"/><path d="m44 148 18 7m151-26 16-8 M85 28l92 133" stroke-dasharray="4 5"/>`,
 make: `<path d="m28 142 111 39 100-54-111-39Z M28 142v22l111 38 100-53v-22 M139 181v21 M58 34l153 60-6 14L52 48Z M62 19l-8 46 21 8 9-29 M174 82l-10 43 19 7 10-44 M74 35l106 42"/><ellipse cx="100" cy="138" rx="14" ry="7"/><ellipse cx="171" cy="143" rx="14" ry="7"/><path d="m86 47 80 31" stroke-dasharray="3 5"/>`,
 people: `<path d="M24 187v-66q0-66 47-66t47 66v66h-14v-65q0-51-33-51t-33 51v65Z M114 187V83q0-66 47-66t47 66v104h-14V83q0-51-33-51t-33 51v104 M204 187v-54q0-51 32-51t32 51v54h-12v-54q0-38-20-38t-20 38v54 M12 188h270 M71 55l12-9q44-16 47 54 M161 17l13-5q45-7 45 66"/><circle cx="166" cy="145" r="5"/><path d="M166 150v22m0-16-9 10m9-10 8 10m-8 6-6 15m6-15 7 15"/>`
 };
 return `<svg class="line-sketch" viewBox="0 0 290 215" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[type]}</svg>`;
}
function home() {
 return `<section class="hero creative-hero" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow">MECHANICAL ENGINEER + MAKER</p><h1 id="hero-title">${e(portfolio.name).replace(' ', '<br>')}</h1><p class="hero-statement">Ideas into <em>things.</em><svg viewBox="0 0 100 70" aria-hidden="true"><path d="M4 65Q30 18 89 21m-13-12 15 12-14 12"/></svg></p><p class="intro">I connect mechanical design, hands-on prototyping, and manufacturing to bring useful, unexpected ideas to life.</p><div class="actions"><a class="button primary" href="#portfolio">Explore my work <span aria-hidden="true">↗</span></a><a class="text-link" href="#resume">View resume →</a></div></div><figure class="portrait-figure"><div class="portrait-grid"><img class="full-portrait" src="${safeURL(portfolio.heroImage)}" alt="${e(portfolio.heroImageAlt)}" width="2048" height="2048" fetchpriority="high"><svg class="portrait-outline" viewBox="0 0 2048 2048" fill="none" aria-hidden="true"><path d="M1160 193C1320 207 1450 258 1511 348L1540 394 1513 450 1502 517 1483 601 1501 685 1490 746 1504 817Q1535 895 1510 971L1476 1011Q1476 1111 1423 1195L1379 1252 1380 1420Q1510 1508 1578 1655L1698 1735Q1843 1818 1918 1920L1960 2048"/></svg></div><figcaption><span class="registration" aria-hidden="true">⊕</span>ENGINEER. DESIGNER. BUILDER.<span class="registration" aria-hidden="true">⊕</span></figcaption></figure></section>
 <section class="section creative-about" id="about" aria-labelledby="about-title"><div class="about-text"><p class="eyebrow">01 / A LITTLE ABOUT ME</p><h2 id="about-title">Curiosity drives it.<br>Making brings it <span class="hand-underline">to life.</span></h2><p>I’m a mechanical engineer from Frederick, Maryland, with a background in design and manufacturing. I’m drawn to projects that combine technical problem-solving with a little imagination.</p><p>From CAD models and rapid prototypes to automated equipment and custom fabrication, I enjoy turning ideas into physical products, processes, and experiences.</p><div class="education-journey" aria-label="Education"><div><span class="school-mark wake">WF</span><h3>Wake Forest</h3><p>BS Engineering<br>2024</p></div><span class="journey-arrow" aria-hidden="true">→</span><div><span class="school-mark duke">Duke</span><h3 class="sr-only">Duke University</h3><p>MEng Design &amp;<br>Technology Innovation<br>Expected Dec 2027</p></div></div></div><div class="approach-cards" aria-label="My approach">${[['design','Design<br>with intent.'],['make','Learn<br>by making.'],['people','Build<br>for people.']].map(([kind,label])=>`<article class="approach-card"><span class="card-cross" aria-hidden="true">+</span><h3>${label}</h3>${sketch(kind)}</article>`).join('')}</div></section>
 <section class="capabilities" aria-label="Core capabilities">${[['◇','Design','SolidWorks (CSWP) · Creo · Fusion 360'],['▱','Make','3D printing · Prototyping · Fabrication'],['⌁','Automate','PLC programming · Electrical drawings']].map(([icon,title,copy])=>`<div><h3><span aria-hidden="true">${icon}</span>${title}</h3><p>${copy}</p></div>`).join('')}</section>
 <section class="section"><div class="section-heading"><div><p class="eyebrow">02 / SELECTED WORK</p><h2>From the workbench.</h2></div><a class="text-link" href="#portfolio">All projects ↗</a></div><div class="project-grid">${portfolio.projects.slice(0, 2).map(card).join('')}</div></section>
 <section class="contact-strip"><div><p class="eyebrow">LET’S CONNECT</p><h2>Let’s make something meaningful.</h2></div><a class="button primary" href="mailto:${e(portfolio.email)}">Get in touch ↗</a></section>`;
}
function work() {
 return `<section class="page-heading"><p class="eyebrow">THE PORTFOLIO</p><h1>Work, in detail.</h1><p class="intro">A closer look at the problems, process, and prototypes behind each project.</p></section><section class="work-section"><div class="filters" role="group" aria-label="Filter projects">${['All', ...new Set(portfolio.projects.map(p => p.category))].map((c, i) => `<button class="filter ${i === 0 ? 'active' : ''}" aria-pressed="${i === 0}" data-filter="${e(c)}">${e(c)}</button>`).join('')}</div><div class="project-grid" id="project-list">${portfolio.projects.map(card).join('')}</div></section>`;
}
function project(p) {
 const i = portfolio.projects.indexOf(p);
 return `<section class="page-heading"><a class="text-link" href="#portfolio">← All projects</a><p class="eyebrow project-eyebrow">${e(p.category)} / ${e(p.year)}</p><h1>${e(p.title)}</h1><p class="intro">${e(p.summary)}</p><div class="tags">${tags(p.tools)}</div></section><div class="detail-cover">${projectImage(p,i)}</div><section class="project-body section"><aside><p class="eyebrow">MY ROLE</p><p>${e(p.role)}</p><p class="eyebrow">TIMELINE</p><p>${e(p.timeline)}</p>${p.link ? `<a class="text-link" href="${safeURL(p.link)}" target="_blank" rel="noopener noreferrer">${e(p.linkLabel)} ↗</a>` : ''}</aside><div>${[['01','The challenge',p.challenge],['02','The process',p.process],['03','The outcome',p.outcome]].map(([n,t,c])=>`<article class="story"><p class="eyebrow">${n}</p><h2>${t}</h2><p>${e(c)}</p></article>`).join('')}</div></section><section class="gallery">${(p.gallery || []).map(g=>`<figure><img src="${safeURL(g.src)}" alt="${e(g.alt)}" loading="lazy"><figcaption>${e(g.caption)}</figcaption></figure>`).join('')}</section><a class="text-link end-link" href="#portfolio">← Back to all projects</a>`;
}
function resume() {
 const r=portfolio.resume;
 const entries = (items) => items.map(x=>`<article class="resume-entry"><div><h3>${e(x.title)}</h3><p>${e(x.organization)}</p></div><span class="dates">${e(x.dates)}</span><ul>${x.bullets.map(b=>`<li>${e(b)}</li>`).join('')}</ul></article>`).join('');
 return `<section class="page-heading"><p class="eyebrow">EXPERIENCE & BACKGROUND</p><h1>Resume.</h1><p class="intro">${e(r.summary)}</p>${r.pdf ? `<a class="button primary" href="${safeURL(r.pdf)}" target="_blank" rel="noopener" download>Download resume PDF ↓</a>` : ''}</section><section class="resume-layout"><aside><h2>${e(portfolio.name)}</h2><p class="muted">${e(portfolio.title)}</p>${r.credentials?.length ? `<p class="eyebrow">CREDENTIALS</p><div class="tags">${tags(r.credentials)}</div>` : ''}<p class="eyebrow">SKILLS</p><div class="tags">${tags(portfolio.skills)}</div>${portfolio.email ? `<p><a class="text-link" href="mailto:${e(portfolio.email)}">${e(portfolio.email)}</a></p>` : ''}</aside><div><section class="resume-section"><h2>Experience</h2>${entries(r.experience)}</section><section class="resume-section"><h2>Education</h2>${entries(r.education)}</section>${r.leadership?.length ? `<section class="resume-section"><h2>Leadership & Community</h2>${entries(r.leadership)}</section>` : ''}</div></section>`;
}
function render() {
 const route=location.hash.slice(1) || 'home';
 let view='home'; let html;
 if(route==='portfolio') {view='portfolio'; html=work();}
 else if(route==='resume') {view='resume'; html=resume();}
 else if(route.startsWith('project/')) {
   const p=portfolio.projects.find(x=>`project/${encodeURIComponent(x.id)}`===route);
   view='portfolio'; html=p ? project(p) : '<section class="page-heading"><h1>Project not found.</h1><a href="#portfolio">Return to portfolio →</a></section>';
 } else html=home();
 $('#main').innerHTML=html;
 document.querySelectorAll('[data-page]').forEach(a=> {if(a.dataset.page===view) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');});
 document.title=`${portfolio.name} | ${view==='home'?'Engineering Portfolio':view.charAt(0).toUpperCase()+view.slice(1)}`;
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
   document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});
   $('#project-list').innerHTML=portfolio.projects.map((p,i)=>({p,i})).filter(({p})=>b.dataset.filter==='All'||p.category===b.dataset.filter).map(({p,i})=>card(p,i)).join('');
 }));
 if(route==='about') document.getElementById('about')?.scrollIntoView();
 else window.scrollTo(0,0);
}
$('#initials').textContent=portfolio.initials;
$('#brand-name').textContent=portfolio.name;
$('#footer-name').textContent=portfolio.name;
$('#year').textContent=new Date().getFullYear();
$('#social-links').innerHTML=[['Email',portfolio.email ? `mailto:${portfolio.email}`:''],['LinkedIn',portfolio.linkedin],['GitHub',portfolio.github]].filter(([,url])=>url).map(([label,url])=>`<a href="${safeURL(url)}">${label} ↗</a>`).join('');
window.addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true});});
render();
