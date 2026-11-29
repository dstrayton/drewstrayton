/* Layout and behavior. Most edits belong in content.js or styles.css. */
const $ = (selector) => document.querySelector(selector);
const e = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL = (value) => /^(https?:\/\/|mailto:)/i.test(value) || (value && !/^[a-z][a-z\d+.-]*:|^\/\//i.test(value)) ? e(value) : '#';
const tags = (items) => items.map(t => `<span class="tag">${e(t)}</span>`).join('');
function artwork(index = 0) {
  return `<div class="blueprint art-${index % 3}" aria-hidden="true"><div class="grid"></div><div class="shape shape-one"></div><div class="shape shape-two"></div><span class="drawing-label">CONCEPT / ${String(index + 1).padStart(2, '0')}</span><span class="cross">+</span></div>`;
}
// Lightweight illustrations stand in for project photography until images are added.
function projectPreview(p, i) {
 const illustrations = {
 cystoscope: `<path d="M112 94q0-17 17-17h75q20 0 20 18v31q0 15-15 15h-40l-5 63h-30l-9-63h-13Z M224 99h101q14 0 14 13t-14 13H224 M144 94h51v27h-51Z M144 148h17 M142 177h20 M339 111h33"/><circle cx="125" cy="104" r="4"/>`,
 spo2: `<path d="m120 121 102-45q22-9 38 7l50 51q13 15-8 25l-98 42q-16 8-32-6l-49-44q-14-12-3-30Z M125 150l81 28 103-44 M204 178v23 M154 112l59-26 42 38-60 26Z M253 182q75 1 67 46t-77 13l-57-31"/><path d="m184 118 8-3 7 9 6-27 12 14 15-6"/>`,
 disc: `<ellipse cx="135" cy="147" rx="65" ry="20"/><path d="M70 147v9q65 38 130 0v-9 M184 118Q263 39 343 105" stroke-dasharray="5 7"/><rect x="267" y="119" width="107" height="74" rx="4"/><path d="M319 193v24m-28 0h58 M281 177l19-19 19 8 35-28"/><circle cx="135" cy="147" r="7"/>`,
 boat: `<path d="m78 158 56 59h165l47-59Z M100 181h229 M134 217l-9 9m174-9 7 9 M115 158V98l16-34 16 34v60 M164 158V82l16-34 16 34v76 M213 158V99l16-34 16 34v59 M262 158V85l16-34 16 34v73 M115 112h32m17-15h32m17 30h32m17-25h32 M61 239q23-13 46 0t46 0 46 0 46 0 46 0 46 0 46 0"/>`
 };
 return `<div class="project-placeholder preview-${e(p.previewKind || 'cystoscope')}" aria-hidden="true"><span class="preview-number">${String(i+1).padStart(2,'0')}</span><svg viewBox="0 0 440 280" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${illustrations[p.previewKind] || illustrations.cystoscope}</svg><span class="preview-label">PROJECT IMAGE TO COME</span><span class="preview-cross">+</span></div>`;
}
function projectImage(p, i) {
 // Keep the illustration underneath so a missing local image never leaves a broken preview.
 return `<div class="project-visual">${projectPreview(p,i)}${p.image ? `<img class="project-photo" src="${safeURL(p.image)}" alt="${e(p.imageAlt)}" loading="lazy">` : ''}</div>`;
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
 return `<section class="hero creative-hero" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow">MECHANICAL ENGINEER + MAKER</p><h1 id="hero-title">${e(portfolio.name).replace(' ', '<br>')}</h1><p class="hero-statement"><span class="hero-tagline-lead">Ideas into</span><em class="hero-tagline-accent">products and<br>experiences</em></p><p class="intro">I connect mechanical design, hands-on prototyping, and manufacturing to bring ideas to life.</p><div class="actions"><a class="button primary" href="#portfolio">Explore my work <span aria-hidden="true">↗</span></a><a class="text-link" href="#resume">View resume →</a></div></div><figure class="portrait-figure"><div class="portrait-grid"><img class="full-portrait" src="${safeURL(portfolio.heroImage)}" alt="${e(portfolio.heroImageAlt)}" width="2048" height="2048" fetchpriority="high"><svg class="portrait-outline" style="transform:none" viewBox="0 0 2048 2048" fill="none" aria-hidden="true"><path d="M1121.7 200.0C1133.6 203.3 1172.6 213.3 1192.9 220.0C1213.2 226.7 1227.0 233.3 1243.3 240.0C1259.6 246.7 1274.3 253.3 1290.7 260.0C1307.2 266.7 1326.1 273.3 1342.0 280.0C1357.9 286.7 1370.4 293.3 1385.9 300.0C1401.3 306.7 1422.4 313.3 1434.9 320.0C1447.4 326.7 1454.1 333.3 1460.9 340.0C1467.7 346.7 1470.3 353.3 1475.7 360.0C1481.1 366.7 1488.6 373.3 1493.2 380.0C1497.9 386.7 1499.8 393.3 1503.5 400.0C1507.2 406.7 1511.8 413.3 1515.5 420.0C1519.1 426.7 1522.0 433.3 1525.5 440.0C1529.1 446.7 1533.5 453.3 1536.9 460.0C1540.3 466.7 1545.1 473.3 1546.2 480.0C1547.3 486.7 1543.5 493.3 1543.6 500.0C1543.6 506.7 1546.5 513.3 1546.5 520.0C1546.5 526.7 1544.5 533.3 1543.4 540.0C1542.2 546.7 1541.5 553.3 1539.6 560.0C1537.7 566.7 1535.0 573.3 1532.0 580.0C1529.0 586.7 1524.6 593.3 1521.6 600.0C1518.5 606.7 1516.0 613.3 1513.9 620.0C1511.8 626.7 1511.0 633.3 1508.9 640.0C1506.8 646.7 1503.0 653.3 1501.2 660.0C1499.5 666.7 1499.4 673.3 1498.4 680.0C1497.4 686.7 1495.9 693.3 1495.4 700.0C1494.9 706.7 1496.0 713.3 1495.4 720.0C1494.8 726.7 1492.4 733.3 1492.0 740.0C1491.6 746.7 1493.6 753.3 1493.1 760.0C1492.5 766.7 1489.7 773.3 1488.6 780.0C1487.5 786.7 1485.6 793.3 1486.3 800.0C1487.0 806.7 1491.3 813.3 1492.8 820.0C1494.3 826.7 1495.1 833.3 1495.3 840.0C1495.6 846.7 1494.6 853.3 1494.3 860.0C1493.9 866.7 1493.8 873.3 1493.2 880.0C1492.6 886.7 1489.8 893.3 1490.4 900.0C1491.0 906.7 1494.5 913.3 1496.8 920.0C1499.1 926.7 1502.2 933.3 1504.2 940.0C1506.3 946.7 1508.1 953.3 1509.2 960.0C1510.3 966.7 1510.5 973.3 1511.0 980.0C1511.6 986.7 1512.3 993.3 1512.6 1000.0C1512.8 1006.7 1513.3 1013.3 1512.6 1020.0C1511.8 1026.7 1509.1 1033.3 1508.0 1040.0C1506.8 1046.7 1506.8 1053.3 1505.6 1060.0C1504.4 1066.7 1504.7 1073.3 1500.8 1080.0C1496.8 1086.7 1487.8 1093.3 1481.8 1100.0C1475.7 1106.7 1467.9 1113.3 1464.7 1120.0C1461.5 1126.7 1463.3 1133.3 1462.4 1140.0C1461.5 1146.7 1460.5 1153.3 1459.1 1160.0C1457.8 1166.7 1456.3 1173.3 1454.4 1180.0C1452.5 1186.7 1450.3 1193.3 1447.8 1200.0C1445.3 1206.7 1442.7 1213.3 1439.5 1220.0C1436.3 1226.7 1432.6 1233.3 1428.6 1240.0C1424.6 1246.7 1420.3 1253.3 1415.5 1260.0C1410.7 1266.7 1405.3 1273.3 1399.7 1280.0C1394.0 1286.7 1387.8 1293.3 1381.5 1300.0C1375.2 1306.7 1368.6 1313.3 1361.8 1320.0C1355.1 1326.7 1347.7 1333.3 1341.2 1340.0C1334.7 1346.7 1326.8 1353.3 1323.1 1360.0C1319.4 1366.7 1319.9 1373.3 1319.0 1380.0C1318.0 1386.7 1317.7 1393.3 1317.1 1400.0C1316.5 1406.7 1315.9 1413.3 1315.3 1420.0C1314.8 1426.7 1313.8 1433.3 1313.7 1440.0C1313.6 1446.7 1311.3 1453.3 1315.0 1460.0C1318.6 1466.7 1328.0 1473.3 1335.4 1480.0C1342.7 1486.7 1351.8 1493.3 1359.2 1500.0C1366.6 1506.7 1373.6 1513.3 1380.0 1520.0C1386.4 1526.7 1392.2 1533.3 1397.7 1540.0C1403.1 1546.7 1408.2 1553.3 1412.7 1560.0C1417.1 1566.7 1420.5 1573.3 1424.5 1580.0C1428.4 1586.7 1432.3 1593.3 1436.2 1600.0C1440.1 1606.7 1443.8 1613.3 1447.8 1620.0C1451.8 1626.7 1453.3 1633.3 1460.0 1640.0C1466.7 1646.7 1477.8 1653.3 1488.0 1660.0C1498.1 1666.7 1508.9 1673.3 1520.8 1680.0C1532.7 1686.7 1548.0 1693.3 1559.5 1700.0C1570.9 1706.7 1581.3 1713.3 1589.7 1720.0C1598.1 1726.7 1604.3 1733.3 1610.0 1740.0C1615.7 1746.7 1619.7 1753.3 1623.9 1760.0C1628.1 1766.7 1631.0 1773.3 1635.0 1780.0C1639.0 1786.7 1638.3 1793.3 1648.1 1800.0C1657.9 1806.7 1678.5 1813.3 1693.9 1820.0C1709.3 1826.7 1727.2 1833.3 1740.4 1840.0C1753.5 1846.7 1762.6 1853.3 1772.6 1860.0C1782.7 1866.7 1791.6 1873.3 1800.6 1880.0C1809.6 1886.7 1818.7 1893.3 1826.6 1900.0C1834.5 1906.7 1839.1 1913.3 1847.9 1920.0C1856.7 1926.7 1870.0 1933.3 1879.3 1940.0C1888.5 1946.7 1896.3 1953.3 1903.6 1960.0C1910.9 1966.7 1917.7 1973.3 1923.0 1980.0C1928.4 1986.7 1932.1 1993.3 1935.7 2000.0C1939.4 2006.7 1942.4 2013.3 1945.0 2020.0C1947.6 2026.7 1950.0 2035.3 1951.2 2040.0C1952.4 2044.7 1952.1 2046.7 1952.2 2048.0"/></svg></div><figcaption>ENGINEER. DESIGNER. MAKER.</figcaption></figure><svg class="hero-connector" aria-hidden="true"><path class="hero-connector-curve"/><path class="hero-connector-tip"/></svg></section>
 <section class="section creative-about" id="about" aria-labelledby="about-title"><div class="about-text"><p class="eyebrow">01 / A LITTLE ABOUT ME</p><h2 id="about-title">Curiosity drives it.<br>Making brings it <span class="hand-underline">to life.</span></h2><p>I’m a mechanical engineer from Frederick, Maryland, with a background in design and manufacturing engineering. I’m drawn to projects that combine technical problem-solving with creativity and aesthetic appeal. I graduated from Wake Forest University in 2024 and am pursuing a Master of Engineering in Design and Technology Innovation at Duke University, with expected graduation in December 2027.</p><p>My professional experience has taken me from CAD models and rapid prototypes to automated equipment and fabrication-ready designs. I am passionate about solving hands-on engineering problems and turning ideas into physical products, processes, and experiences. My goal is to utilize my experience in mechanical and electrical engineering to design and build creative solutions that improve how people live and bring joy to their spaces.</p><div class="education-journey" aria-label="Education"><div><span class="school-mark wake"><img src="assets/images/portfolio/wake-forest.png" alt="Wake Forest University"></span><h3 class="sr-only">Wake Forest University</h3><p>BS Engineering<br>2024</p></div><span class="journey-arrow" aria-hidden="true"><svg viewBox="0 0 80 40" fill="none"><path d="M4 20H72M55 4l17 16-17 16"/></svg></span><div><span class="school-mark duke"><img src="assets/images/portfolio/duke.png" alt="Duke University"></span><h3 class="sr-only">Duke University</h3><p>MEng Design &amp;<br>Technology Innovation<br>2027</p></div></div></div><div class="approach-artwork"><img src="assets/images/portfolio/approach-cards.png" alt="Design with intent: a mechanical bracket. Learn by making: calipers and a machined block. Build for people: a walk-through arch installation." loading="lazy"></div></section>
 <section class="capabilities" aria-label="Core capabilities">${[['◇','Design','SolidWorks (CSWP) · Inventor · Fusion 360'],['▱','Make','3D printing · Prototyping · Fabrication'],['⌁','Automate','PLC programming · Electrical drawings']].map(([icon,title,copy])=>`<div><h3><span aria-hidden="true">${icon}</span>${title}</h3><p>${copy}</p></div>`).join('')}</section>
 <section class="section"><div class="section-heading"><div><p class="eyebrow">02 / SELECTED WORK</p><h2>From the workbench.</h2></div><a class="text-link" href="#portfolio">All projects ↗</a></div><div class="project-grid">${portfolio.projects.slice(0, 2).map(card).join('')}</div></section>
 <section class="contact-strip"><div><p class="eyebrow">Want to learn more?</p><h2>Lets Connect</h2></div><a class="button primary" href="mailto:${e(portfolio.email)}">Get in touch ↗</a></section>`;
}
function work() {
 const groups = [
  ['Conceptual Design', 'Exploring ideas through mechanical design, prototyping, and iteration.'],
  ['Design & Build', 'Projects brought to life through fabrication, electronics, and hands-on making.']
 ];
 return `<section class="page-heading work-heading"><p class="eyebrow">THE PORTFOLIO / SELECTED PROJECTS</p><h1>Ideas explored.<br><em>Things built.</em></h1><p class="intro">From medical device concepts to hands-on builds, a selection of projects at the intersection of engineering and imagination.</p><div class="work-index"><a href="#work-conceptual" data-work-jump="work-conceptual">01 / Conceptual Design ↓</a><a href="#work-build" data-work-jump="work-build">02 / Design &amp; Build ↓</a></div></section><div class="work-section">${groups.map(([name,description],j)=>`<section class="work-group" id="${j===0?'work-conceptual':'work-build'}" aria-labelledby="work-group-${j}"><header class="work-group-heading"><div><p class="eyebrow">${String(j+1).padStart(2,'0')} / ${j===0?'EXPLORE & REFINE':'MAKE & TEST'}</p><h2 id="work-group-${j}">${e(name)}</h2></div><p>${description}</p></header><div class="project-grid">${portfolio.projects.map((p,i)=>({p,i})).filter(({p})=>p.category===name).map(({p,i})=>card(p,i)).join('')}</div></section>`).join('')}</div><section class="contact-strip"><div><p class="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s make something meaningful.</h2></div><a class="button primary" href="mailto:${e(portfolio.email)}">Let’s talk ↗</a></section>`;
}
// SpO2 case study media: add local image/video paths in content.js when ready.
function caseMedia(item, extra='') {
 return `<figure class="case-media ${extra}"><div class="case-media-box">${item.src ? `<img class="case-photo" src="${safeURL(item.src)}" alt="${e(item.alt)}" loading="lazy">` : ''}<div class="case-media-placeholder"${item.src?' hidden':''}><span aria-hidden="true">+</span><strong>${e(item.label)}</strong><small>IMAGE TO COME</small></div></div><figcaption>${e(item.caption)}${item.download ? ` <a class="text-link" href="${safeURL(item.download)}" target="_blank" rel="noopener">View sketch PDF ↗</a>` : ''}</figcaption></figure>`;
}
function spo2Case(p) {
 return `<article class="spo2-case"><header class="page-heading case-heading"><a class="text-link" href="#portfolio">← All projects</a><p class="eyebrow project-eyebrow">CONCEPTUAL DESIGN / PEDIATRIC SpO₂ CLIP</p><h1>${e(p.caseTitle).replace(/\n/g,'<br>')}</h1><p class="intro">${e(p.caseIntro)}</p><div class="tags">${tags(p.tools)}</div></header>${caseMedia(p.caseHero,'case-hero')}<section class="case-overview" aria-label="Project overview"><div><p class="eyebrow">MY FOCUS</p><p>${e(p.role)}</p></div><div><p class="eyebrow">DESIGN GOAL</p><p>A more secure, approachable finger-clip concept for small, active hands.</p></div><div><p class="eyebrow">PROJECT STAGE</p><p>Concept, CAD, and visualization. Physical validation is a next step.</p></div></section><div class="case-stages">${p.caseSections.map(section=>`<section class="case-stage"><div class="case-stage-number" aria-hidden="true">${e(section.number)}</div><div><p class="eyebrow">${e(section.eyebrow)}</p><h2>${e(section.title)}</h2><div class="case-body-copy">${section.body.map(text=>`<p>${e(text)}</p>`).join('')}</div><div class="case-media-grid ${section.media.length===1?'single':''}">${section.media.map(item=>caseMedia(item)).join('')}</div></div></section>`).join('')}</div><section class="case-motion"><p class="eyebrow">DESIGN IN MOTION</p><h2>See the concept in motion.</h2>${p.caseVideo.src?`<video controls preload="metadata"${p.caseVideo.poster?` poster="${safeURL(p.caseVideo.poster)}"`:''}><source src="${safeURL(p.caseVideo.src)}" type="video/mp4">Your browser does not support this video.</video>`:'<div class="case-video-placeholder"><span aria-hidden="true">▷</span><p>Assembly / opening animation</p><small>VIDEO TO COME</small></div>'}<p class="muted">${e(p.caseVideo.caption)}</p></section><section class="case-takeaway"><div><p class="eyebrow">WHERE THE PROJECT STANDS</p><h2>A concept ready<br>for the next iteration.</h2></div><div><p>${e(p.caseOutcome)}</p><h3>What I would test next</h3><ul>${p.caseNextSteps.map(t=>`<li>${e(t)}</li>`).join('')}</ul><p class="case-scope">Conceptual design study. Retention, comfort, and measurement performance have not been validated.</p><a class="text-link" href="#portfolio">Explore more projects ↗</a></div></section></article>`;
}
function project(p) {
 if(p.id==='spo2-clip') return spo2Case(p);
 const i = portfolio.projects.indexOf(p);
 return `<section class="page-heading"><a class="text-link" href="#portfolio">← All projects</a><p class="eyebrow project-eyebrow">${e(p.category)}${p.year ? ` / ${e(p.year)}` : ''}</p><h1>${e(p.title)}</h1><p class="intro">${e(p.summary)}</p><div class="tags">${tags(p.tools)}</div>${p.placeholder ? '<p class="case-study-status">Full case study coming soon.</p>' : ''}</section><div class="detail-cover">${projectImage(p,i)}</div><section class="project-body section"><aside><p class="eyebrow">MY ROLE</p><p>${e(p.role)}</p><p class="eyebrow">TIMELINE</p><p>${e(p.timeline)}</p>${p.link ? `<a class="text-link" href="${safeURL(p.link)}" target="_blank" rel="noopener noreferrer">${e(p.linkLabel)} ↗</a>` : ''}</aside><div>${[['01','The challenge',p.challenge],['02','The process',p.process],['03','The outcome',p.outcome]].map(([n,t,c])=>`<article class="story"><p class="eyebrow">${n}</p><h2>${t}</h2><p>${e(c)}</p></article>`).join('')}</div></section><section class="gallery">${(p.gallery || []).map(g=>`<figure><img src="${safeURL(g.src)}" alt="${e(g.alt)}" loading="lazy"><figcaption>${e(g.caption)}</figcaption></figure>`).join('')}</section><a class="text-link end-link" href="#portfolio">← Back to all projects</a>`;
}
function resumeCaliper() {
 return `<svg viewBox="0 0 640 260" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="translate(110 5) rotate(18 260 100)"><path d="M82 98H650v28H82z M90 39v165h22l40-53v-25 M90 73l44-44v69 M90 168l39-42 M263 42v171h-23l-41-62v-25 M263 77l-44-48v69 M263 169l-35-43 M181 88h107v48H181z M195 99h53v24h-53z M263 147h23v-21 M120 105h52 M300 106h330 M300 116h330"/><path d="M315 98v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7m15-7v11m15-11v7"/><circle cx="273" cy="112" r="5"/></g></svg>`;
}
function credentialBadge(label) {
 return `<svg viewBox="0 0 70 70" aria-hidden="true"><path d="M35 3 42 7 50 7 54 14 61 18 61 26 66 35 61 43 61 51 54 55 50 63 42 63 35 67 27 63 19 63 15 55 8 51 8 43 3 35 8 26 8 18 15 14 19 7 27 7Z"/><text x="35" y="40" text-anchor="middle">${label}</text></svg>`;
}
function resume() {
 const r=portfolio.resume;
 const experience=r.experience.filter(x=>!/^Lean Manufacturing Engineering Intern$/i.test(x.title.trim()));
 const employerLogo=x=>/Dimensional Innovations/i.test(x.organization)
  ? `<img src="assets/images/companies/dimensional-innovations.png" alt="Dimensional Innovations" width="1151" height="364">`
  : /Parker Hannifin/i.test(x.organization)
   ? `<img src="assets/images/companies/parker.png" alt="Parker Hannifin" width="2048" height="786">`
   : `<span>${e(x.organization.split('·')[0])}</span>`;
 const companyRows=experience.map(x=>`<article class="experience-row"><div class="employer-mark">${employerLogo(x)}</div><div class="experience-copy"><h3>${e(x.title)}</h3><p class="employer-location">${e(x.organization)}</p><p class="experience-dates">${e(x.dates)}</p>${x.bullets.length?`<ul>${x.bullets.map(b=>`<li>${e(b)}</li>`).join('')}</ul>`:''}</div></article>`).join('');
 return `<div class="styled-resume"><section class="resume-hero"><div class="resume-hero-copy"><p class="eyebrow">EXPERIENCE &amp; BACKGROUND</p><h1>Resume.</h1><p class="intro">${e(r.summary)}</p>${r.pdf?`<a class="button primary" href="${safeURL(r.pdf)}" target="_blank" rel="noopener" download>Download resume PDF ↓</a>`:''}</div><div class="resume-caliper"><img src="assets/images/portfolio/calipers.png" alt="" aria-hidden="true"></div></section>
 <div class="resume-editorial-layout"><aside class="resume-sidebar"><div class="resume-identity"><h2>${e(portfolio.name)}</h2><p>${e(portfolio.title)}</p>${portfolio.email?`<a class="resume-email" href="mailto:${e(portfolio.email)}"><span aria-hidden="true">✉</span>${e(portfolio.email)}</a>`:''}</div>
 ${r.credentials?.length?`<section class="resume-sidebar-section"><h3 class="eyebrow">Credentials</h3>${r.credentials.map(c=>`<div class="credential-row">${credentialBadge(/SolidWorks/i.test(c)?'CSWP':'EIT')}<span>${e(c)}</span></div>`).join('')}</section>`:''}
 <section class="resume-sidebar-section"><h3 class="eyebrow">Skills</h3><dl class="resume-skill-groups"><div><dt>Design</dt><dd>SolidWorks · Inventor · Creo · Fusion 360</dd></div><div><dt>Make</dt><dd>Prototyping · 3D printing · Fabrication</dd></div><div><dt>Automate</dt><dd>PLC programming · Electrical drawings &amp; cabinet wiring</dd></div><div><dt>Systems</dt><dd>SAP · Power BI · Microsoft Office</dd></div></dl></section>
 <section class="resume-sidebar-section"><h3 class="eyebrow">Education</h3>${r.education.slice().reverse().map(x=>{const duke=/Duke/i.test(x.organization);return `<article class="resume-school"><div class="resume-school-logo"><img src="assets/images/portfolio/${duke?'duke.png':'wake-forest.png'}" alt="${duke?'Duke University':'Wake Forest University'}" loading="lazy"></div><div><h4 class="sr-only">${duke?'Duke University':'Wake Forest University'}</h4><p>${e(x.title)}</p><p class="resume-school-year">${duke?'2027':'2024'}</p>${duke?'<span class="sr-only">Expected graduation December 2027.</span>':''}${x.bullets.length?`<ul>${x.bullets.map(b=>`<li>${e(b)}</li>`).join('')}</ul>`:''}</div></article>`;}).join('')}</section></aside>
 <div class="resume-main-column"><section class="resume-experience" aria-labelledby="experience-heading"><h2 class="resume-section-title" id="experience-heading"><span>01 /</span> Experience</h2><div class="experience-timeline">${companyRows}</div></section>
 ${r.leadership?.length?`<section class="resume-community" aria-labelledby="community-heading"><h2 class="resume-section-title" id="community-heading"><span>02 /</span> Leadership &amp; Community</h2>${r.leadership.map(x=>`<article class="community-row"><div class="community-logo"><img src="assets/images/companies/make717.png" alt="make717 community makerspace" width="1254" height="1254" loading="lazy"></div><div><h3>${e(x.title)}</h3><p class="employer-location">${e(x.organization)}</p><p class="experience-dates">${e(x.dates)}</p><ul>${x.bullets.map(b=>`<li>${e(b)}</li>`).join('')}</ul></div></article>`).join('')}</section>`:''}</div></div></div>`;
}
let homeArrowObserver;
function positionHomeArrow() {
 const hero=document.querySelector('.creative-hero');
 const label=document.querySelector('.hero-tagline-accent');
 const photo=document.querySelector('.portrait-grid');
 const svg=document.querySelector('.hero-connector');
 if(!hero || !label || !photo || !svg) return;
 const box=hero.getBoundingClientRect(), text=label.getBoundingClientRect(), image=photo.getBoundingClientRect();
 const startX=text.right-box.left+14;
 const startY=text.bottom-box.top-parseFloat(getComputedStyle(label).fontSize)*.38;
 const endX=image.left-box.left+18;
 const endY=Math.max(image.top-box.top+30,Math.min(startY-45,image.bottom-box.top-30));
 svg.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
 svg.querySelector('.hero-connector-curve').setAttribute('d',`M${startX} ${startY} C${startX+45} ${startY-52} ${endX-60} ${endY-12} ${endX} ${endY}`);
 svg.querySelector('.hero-connector-tip').setAttribute('d',`M${endX-14} ${endY-12} L${endX} ${endY} L${endX-17} ${endY+9}`);
}
function observeHomeArrow() {
 if(homeArrowObserver) homeArrowObserver.disconnect();
 const hero=document.querySelector('.creative-hero');
 if(!hero) return;
 positionHomeArrow();
 if(typeof ResizeObserver!=='undefined') {
   homeArrowObserver=new ResizeObserver(positionHomeArrow);
   homeArrowObserver.observe(hero);
 }
}
window.addEventListener('resize',positionHomeArrow);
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
 if(typeof requestAnimationFrame==='function') requestAnimationFrame(observeHomeArrow);
 document.querySelectorAll('.case-photo').forEach(img=>{
   const showPlaceholder=()=>{img.hidden=true;img.nextElementSibling.hidden=false;};
   img.addEventListener('error',showPlaceholder);
   if(img.complete && !img.naturalWidth) showPlaceholder();
 });
 document.querySelectorAll('.project-photo').forEach(img=>{
   const hideBroken=()=>{img.hidden=true;};
   img.addEventListener('error',hideBroken);
   if(img.complete && !img.naturalWidth) hideBroken();
 });
 document.querySelectorAll('[data-work-jump]').forEach(a=>a.addEventListener('click',event=>{
   event.preventDefault();
   document.getElementById(a.dataset.workJump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }));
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
