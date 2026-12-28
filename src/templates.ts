import { projects, type Project } from './projects.ts';
import { photographs } from './photography.ts';

export const escape = (value: unknown): string => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]!));
const initialsLogo = '<svg class="initials-mark" viewBox="5 11 53 42" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 16v26q0 6 7 6M27 48V30m0 8c0-11 13-11 13 0v10m0-10c0-11 13-11 13 0v10"/></svg>';
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const external = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
const copy = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>';
const githubLogo = '<svg class="social-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.16-3.01-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3.01 0 4.33-2.63 5.29-5.14 5.57.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg>';
const linkedinLogo = '<svg class="social-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.89a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.86H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.31h.04c.39-.75 1.36-1.55 2.79-1.55 2.99 0 3.58 1.97 3.58 4.53v5.26Z"/></svg>';
const linkedinProfile = 'https://www.linkedin.com/in/luisanm/';
const extLink = (href: string, label: string, cls = 'text-link', logo = '') => `<a class="${cls}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${logo}${escape(label)}${external}<span class="sr-only"> (opens in a new tab)</span></a>`;

type PageName = 'home' | 'projects' | 'experience' | 'about' | 'photography' | 'contact' | 'resume';

function themeSwitch() {
  return `<button class="theme-switch" type="button" role="switch" aria-label="Dark mode" aria-checked="true" data-theme-switch hidden><span class="theme-track" aria-hidden="true"><span class="theme-thumb"></span><svg class="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="3.5"/><g><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></g></svg><svg class="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7Z"/></svg></span></button>`;
}

function header(active?: PageName) {
  const links: [PageName, string, string][] = [['projects','/projects/','Projects'],['experience','/experience/','Experience'],['about','/about/','About'],['photography','/photography/','Photography'],['contact','/contact/','Contact']];
  return `<header class="site-header flex items-center"><a class="wordmark" href="/" aria-label="Luis-Angel Moreno, home"${active === 'home' ? ' aria-current="page"' : ''}>lm.</a><nav id="main-navigation" aria-label="Main navigation">${links.map(([page,href,label])=>`<a href="${href}"${active === page ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav><div class="header-actions"><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-navigation" data-nav-toggle hidden><span>Menu</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></button><a class="resume-link" href="/resume/"${active === 'resume' ? ' aria-current="page"' : ''}>Resume</a>${themeSwitch()}</div></header>`;
}

const showPortrait = false;

function footer(active?: PageName) {
  return `<footer class="site-footer"><a href="/">Luis-Angel Moreno</a><span class="footer-location">Miami, FL<time data-miami-time hidden aria-label="Current time in Miami"></time></span><a href="${active === 'contact' ? '/' : '/contact/'}" class="text-link">${active === 'contact' ? 'Back home' : 'Get in touch'}${arrow}</a>${showPortrait && active === 'home' ? '<a href="https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/LeePerrySmith" class="head-credit" target="_blank" rel="noopener noreferrer">Head model by Lee Perry-Smith<span class="sr-only"> (opens GitHub in a new tab)</span></a>' : ''}</footer>`;
}

interface PageOptions { title: string; description: string; body: string; home?: boolean; active?: PageName; image?: string }

function shell({title, description, body, home = false, active, image = '/assets/lm-social.png'}: PageOptions) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#1b1a18"><title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}"><link rel="icon" href="/favicon-lm.svg" type="image/svg+xml"><link rel="preload" href="/fonts/source-serif-4-variable.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="/fonts/manrope-variable.ttf" as="font" type="font/ttf" crossorigin><script>try{const t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.querySelector('meta[name="theme-color"]').content=t==='light'?'#f6f3ed':'#1b1a18'}}catch{}</script><link rel="stylesheet" href="/styles.css"><script type="module" src="/app.js"></script></head><body id="top" class="${home ? 'home-page' : active && active !== 'home' ? 'section-page' : 'detail-page'}"><a class="skip-link" href="#main">Skip to content</a><div class="page-shell mx-auto">${header(active)}${body}${footer(active)}</div><div class="sr-only" role="status" id="copy-status"></div></body></html>`;
}

function contact() {
  return `<div class="contact-intro"><h1>Get in touch</h1><div class="email-copy"><a href="mailto:luismore200528@gmail.com">luismore200528@gmail.com</a><button type="button" class="copy-button" data-copy-email aria-label="Copy email address"><span class="copy-feedback" aria-hidden="true">${copy}<svg class="copy-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6" pathLength="1"/></svg></span><span class="copy-label">Copy email</span></button></div><div class="social-links">${extLink('https://github.com/Luimoe05','GitHub','text-link',githubLogo)}${extLink(linkedinProfile,'LinkedIn','text-link',linkedinLogo)}</div></div><form class="contact-form" action="https://formsubmit.co/3b25b005265be91151f709321abbb370" method="POST" data-contact-form aria-label="Send Luis a message"><input type="hidden" name="_subject" value="New portfolio message"><div class="form-field"><label for="contact-name">Name</label><input id="contact-name" name="name" type="text" autocomplete="name" required maxlength="100"></div><div class="form-field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="254"></div><div class="form-field"><label for="contact-message">Message <span class="muted">(at least 10 characters)</span></label><textarea id="contact-message" name="message" rows="5" required minlength="10" maxlength="5000"></textarea></div><div class="form-trap" aria-hidden="true"><label for="contact-website">Leave this empty</label><input id="contact-website" name="_honey" type="text" tabindex="-1" autocomplete="off"></div><button class="contact-submit" type="submit">Send message${arrow}</button><p class="form-status" id="contact-status" role="status" aria-live="polite" aria-atomic="true"></p><p class="form-note">Messages are processed by <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer">FormSubmit<span class="sr-only"> (opens in a new tab)</span></a>.</p></form>`;
}

const techIcons: Record<string, string> = {
  React:'react', TypeScript:'typescript', FastAPI:'fastapi', OpenAI:'openai',
  'Node.js':'nodedotjs', Express:'express', PostgreSQL:'postgresql',
  'Tailwind CSS':'tailwindcss', Firebase:'firebase', MongoDB:'mongodb',
  Python:'python', Docker:'docker', Kubernetes:'kubernetes', AWS:'aws',
  CodeMirror:'codemirror', Gemini:'gemini', Pinecone:'pinecone',
  'Tree-sitter':'treesitter.png', Judge0:'judge0.svg',
};

const salesforceMark = '<img class="salesforce-mark" src="/assets/salesforce.svg" width="26" height="18" alt="">';
const projectArtwork: Record<string,string> = {
  TypeScript:'typescript-color.svg', Gemini:'gemini-color.svg', CodeMirror:'codemirror-color.svg',
  PostgreSQL:'postgresql-color.png', FastAPI:'fastapi-color.png', Firebase:'firebase-color.png'
};

function techStack(names: string[], className = '') {
  return `<ul class="tech-list ${className}" aria-label="Technologies">${names.map(name => {
    const icon = (className === 'project-stack' && projectArtwork[name]) || techIcons[name];
    const image = icon?.includes('.');
    return `<li class="tech-item">${image ? `<img class="tech-logo-image" src="/assets/tech/${icon}" width="15" height="15" alt="" aria-hidden="true" loading="lazy">` : icon ? `<span class="tech-icon" data-tech="${icon}" style="--tech-icon:url('/assets/tech/${icon}.svg')" aria-hidden="true"></span>` : ''}<span>${escape(name)}</span></li>`;
  }).join('')}</ul>`;
}

function projectIndex(preview = false) {
  const heading = preview ? 'h3' : 'h2';
  return `<ul class="project-index">${projects.map(p => `
    <li>
      <a id="project-${p.slug}" class="project-card" href="/projects/${p.slug}/" aria-labelledby="project-name-${p.slug}">
        <${heading} id="project-name-${p.slug}">${escape(p.name)}</${heading}>
        <p>${escape(p.summary)}</p>
        ${preview ? '' : techStack(p.stack.slice(0,4),'project-stack')}
        ${arrow}
      </a>
    </li>`).join('')}</ul>`;
}

export function homepage() {
  const intro = `<section class="introduction" aria-labelledby="intro-heading">
    <h1 id="intro-heading">Luis-Angel Moreno</h1>
    ${showPortrait ? '<figure class="head-study"><button class="head-control" type="button" data-head-control aria-label="Pause head rotation" aria-pressed="false" title="Pause head rotation" disabled><canvas class="head-canvas" data-head-study width="540" height="640" aria-hidden="true"></canvas></button></figure>' : ''}
    <p class="intro-lead">I study computer science at <a href="https://www.fiu.edu/" target="_blank" rel="noopener noreferrer">Florida International University<span class="sr-only"> (opens in a new tab)</span></a> in Miami.</p>
    <p>I build developer tools and web apps. I spent two summers at <a href="https://www.salesforce.com/" target="_blank" rel="noopener noreferrer">Salesforce<span class="sr-only"> (opens in a new tab)</span></a>, first creating a multilingual coding tutor, then building infrastructure tools for developers.</p>
    <nav class="home-links" aria-label="Contact and profiles">
      <a class="intro-email" href="mailto:luismore200528@gmail.com">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
        <span class="email-address">luismore200528@gmail.com</span><span class="email-short">Email</span>
      </a>
      ${extLink('https://github.com/Luimoe05','GitHub','',githubLogo)}
      ${extLink(linkedinProfile,'LinkedIn','',linkedinLogo)}
    </nav>
  </section>`;
  const work = `<section class="home-section" aria-labelledby="work-heading"><h2 id="work-heading">Projects</h2>${projectIndex(true)}</section>`;
  const experience = `<section class="home-section" aria-labelledby="experience-heading">
    <h2 id="experience-heading">Experience</h2>
    <ul class="home-experience">
      <li><a href="/experience/#salesforce-2026">
        <h3>Software Engineer Intern, Salesforce</h3><span>May – Aug 2026</span>
        <p>Automated Spark support tasks, saving on-call engineers about 15 hours a week.</p>
        ${arrow}
      </a></li>
      <li><a href="/experience/#salesforce-2025">
        <h3>Software Engineer Intern, Salesforce FTL</h3><span>Jun – Aug 2025</span>
        <p>Built Codifica’s multilingual tutor and cut its response time by 35%.</p>
        ${arrow}
      </a></li>
    </ul>
  </section>`;
  return shell({title:'Luis-Angel Moreno',description:'Computer science student at FIU and two-time Salesforce engineering intern. Projects, experience, and photography.',home:true,active:'home',body:`<main id="main">${intro}${work}${experience}${photographySection(true)}${photoViewer()}</main>`});
}

export function projectsPage() {
  return shell({title:'Projects | Luis-Angel Moreno',description:'Developer tools and web applications built by Luis-Angel Moreno.',active:'projects',body:`<main id="main" class="standalone-content"><h1>Projects</h1>${projectIndex()}</main>`});
}

export function experiencePage() {
  const experience = `<section id="experience" class="experience-section" aria-labelledby="experience-heading"><h1 id="experience-heading">Experience</h1><article id="salesforce-2026" class="experience-entry"><div class="experience-content"><div class="experience-title"><h2>${salesforceMark}Salesforce</h2><span>May – Aug 2026</span></div><p class="experience-role">Software Engineer Intern <span>Hyperforce Platform Services</span></p><ul><li>Replaced the team’s Splunk pipeline with a REST API that streams, decompresses, and searches gzipped logs in AWS S3. This cut Spark logging costs.</li><li>Connected AI agents to the API through an MCP tool so they could diagnose Spark job failures. The connection uses Envoy and mutual TLS.</li><li>Built a Claude Code plugin with four MCP servers and seven skills. It automated nearly 40% of Spark support tickets, saving on-call engineers about 15 hours a week.</li><li>Contributed 20 merged pull requests across two repositories, with 7,400+ lines added and 219+ tests in Vitest, pytest, and Jest. Fixed path traversal and shell injection vulnerabilities.</li><li>Fixed Kubernetes autoscaling with a zero-downtime Helm cutover and built Spark and Kafka testing tools.</li></ul></div></article><article id="salesforce-2025" class="experience-entry"><div class="experience-content"><div class="experience-title"><h2>${salesforceMark}Salesforce</h2><span>Jun – Aug 2025</span></div><p class="experience-role">Software Engineer Intern <span>Salesforce FTL</span></p><ul><li>Helped launch Codifica, a browser IDE, in ten weeks using PostgreSQL, Express, React, and Node.js.</li><li>Integrated CodeMirror and Judge0 so learners could write and run code in at least three languages without installing software.</li><li>Built a multilingual tutor with Gemini and refined it with feedback from 30+ users.</li><li>Cut the tutor’s response time by 35% by refining API calls and prompts.</li></ul><a id="experience-codifica" class="text-link" href="/projects/codifica/">View Codifica${arrow}</a></div></article></section>`;
  return shell({title:'Experience | Luis-Angel Moreno',description:'Software engineering internships at Salesforce, including Hyperforce Platform Services and Salesforce FTL.',active:'experience',body:`<main id="main" class="standalone-content">${experience}</main>`});
}

function photographySection(preview = false) {
  const heading = preview ? 'h2' : 'h1';
  const sizes = preview ? '(max-width: 760px) 30vw, 222px' : '(max-width: 600px) calc(100vw - 44px), 222px';
  const selection = preview ? photographs.filter((_,index) => [0,3,6].includes(index)) : photographs;
  const rows = Array.from({length:Math.ceil(selection.length / 3)},(_,index) => selection.slice(index * 3,index * 3 + 3));
  const gallery = rows.map((row,rowIndex) => `<div class="photography-row">${row.map((photo,columnIndex)=>{
    const number = String(rowIndex * 3 + columnIndex + 1).padStart(2,'0');
    return `<figure style="--photo-ratio:${photo.width / photo.height}"><a class="photo-trigger" href="/photography/${photo.id}-1800.jpg" data-photo-trigger aria-label="Enlarge photo ${number} of ${selection.length}: ${escape(photo.alt)}"><img src="/photography/${photo.id}-800.jpg" srcset="/photography/${photo.id}-800.jpg ${photo.width > photo.height ? 800 : 533}w, /photography/${photo.id}-1800.jpg ${photo.width}w" sizes="${sizes}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" loading="lazy" decoding="async"><span class="photo-number" aria-hidden="true">Photo ${number}</span><span class="photo-expand" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></span></a></figure>`;
  }).join('')}</div>`).join('');
  return `<section class="photography-section${preview ? ' home-section photography-preview' : ''}" aria-labelledby="photography-heading"><div class="photography-heading"><${heading} id="photography-heading">Photography</${heading}>${preview ? `<a class="text-link" href="/photography/">All ${photographs.length} photos${arrow}</a>` : `<span>${photographs.length} photographs</span>`}</div><div class="photography-grid">${gallery}</div></section>`;
}

function photoViewer() {
  return `<dialog id="photo-viewer" class="photo-viewer" aria-label="Photograph viewer" aria-describedby="photo-viewer-help" data-photo-viewer><p class="sr-only" id="photo-viewer-help">Click the photograph or focus it and press Enter or Space to toggle magnification. Scroll to explore a zoomed photograph. Use the Left and Right arrow keys to browse photographs. Press Escape or the Close button to return to the gallery.</p><div class="photo-viewer-toolbar"><p class="photo-viewer-counter" role="status" aria-live="polite" aria-atomic="true"></p><button type="button" class="photo-viewer-control" data-photo-close autofocus aria-label="Close photograph viewer">Close<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div><div class="photo-viewer-stage" tabindex="0" aria-label="Photograph; scroll to explore when zoomed"><img class="photo-viewer-image" role="button" tabindex="0" aria-label="Zoom in on photograph" aria-pressed="false" src="/photography/${photographs[0].id}-800.jpg" alt="${escape(photographs[0].alt)}"></div><div class="photo-viewer-bottom"><p class="photo-viewer-hint">Click photo to zoom. Arrow keys to browse. Esc to close.</p><div class="photo-viewer-navigation"><button type="button" class="photo-viewer-control" data-photo-prev aria-label="Previous photograph"><span class="photo-prev-arrow">${arrow}</span>Previous</button><button type="button" class="photo-viewer-control" data-photo-next aria-label="Next photograph">Next${arrow}</button></div></div><p class="photo-viewer-status" role="status" aria-live="polite"></p></dialog>`;
}

export function photographyPage() {
  return shell({title:'Photography | Luis-Angel Moreno',description:'Architecture, street scenes, and everyday details photographed by Luis-Angel Moreno.',active:'photography',image:'/photography/dscf0549-800.jpg',body:`<main id="main" class="standalone-content photography-page">${photographySection()}${photoViewer()}</main>`});
}

export function aboutPage() {
  const about = `<section id="about" class="about-section" aria-labelledby="about-heading"><h1 id="about-heading">About me</h1><div class="about-story"><p>I’m Luis, a computer science student at FIU in Miami. At <a href="/experience/">Salesforce</a>, I built tools for people writing their first program and for engineers tracking down failures in the cloud.</p><p>Outside of code, I photograph architecture and street life. I also shoot photos and video for FIU’s tech community.</p><a class="text-link photography-link" href="/photography/">View photography${arrow}</a></div><h2 class="about-details-heading">Education & community</h2><div id="education" class="education-row"><div><h3>Florida International University</h3><p>B.S. Computer Science</p></div><div><span>Expected May 2027</span><span class="muted">GPA 3.61</span></div></div><div class="community-list"><div><h3>Director of Digital Media</h3><span>INIT FIU · Jan – Dec 2026</span><p>Creating photo and video content for a community of 6,000+ Instagram followers.</p></div><div><h3>Computer Science Tutor</h3><span>STARS FIU · 2025–2026</span><p>Supported 500+ students as they worked through computer science concepts.</p></div><div><h3>Hackathons & community</h3><span>ShellHacks · ColorStack</span><p>ShellHacks participant in 2024 and 2025, organizer in 2026, and ColorStack member.</p></div></div><div class="skills-line"><span>Tools</span>${techStack(['TypeScript','React','Python','FastAPI','PostgreSQL','Docker','Kubernetes','AWS'])}</div></section>`;
  return shell({title:'About | Luis-Angel Moreno',description:'Meet Luis-Angel Moreno: FIU computer science student building developer tools, supporting learners, and creating for the campus tech community.',active:'about',body:`<main id="main" class="standalone-content">${about}</main>`});
}

export function contactPage() {
  return shell({title:'Contact | Luis-Angel Moreno',description:'Get in touch with Luis-Angel Moreno about software engineering opportunities and projects.',active:'contact',body:`<main id="main" class="standalone-content contact-page">${contact()}</main>`});
}

export function resumePage() {
  return shell({title:'Resume | Luis-Angel Moreno',description:'View and download Luis-Angel Moreno’s resume.',active:'resume',body:`<main id="main" class="standalone-content resume-page"><div class="resume-heading"><h1>Resume</h1><a class="text-link" href="/luis-angel-moreno-resume.pdf" download="Luis-Angel-Moreno-Resume.pdf">Download PDF${arrow}</a></div><iframe class="resume-viewer" src="/luis-angel-moreno-resume.pdf#view=FitH" title="Luis-Angel Moreno’s resume PDF"></iframe></main>`});
}

export function projectPage(p: Project) {
  const next = projects[(projects.indexOf(p)+1)%projects.length];
  const returnLink = `<a class="text-link back-link" data-project-return href="/projects/">${arrow}<span>All projects</span></a>`;
  const body = `<main id="main" class="case-study">${returnLink}<section class="case-intro"><h1>${p.name}</h1><p class="case-summary">${p.problem}</p><p>${p.outcome}</p></section><dl class="project-facts grid"><div><dt>My role</dt><dd>${p.role}</dd></div><div><dt>Context</dt><dd>${p.context}</dd></div><div><dt>Built with</dt><dd>${techStack(p.stack,'project-stack')}</dd></div><div class="project-fact-links"><dt>Explore</dt><dd>${extLink(p.source,'Source code')}${p.live ? extLink(p.live,'Visit live site') : ''}</dd></div></dl><section class="technical-section"><h2>Inside the build</h2><ol class="build-decisions">${p.decisions.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol></section><nav class="case-pagination" aria-label="Project navigation">${returnLink}<a href="/projects/${next.slug}/" class="text-link" data-next-project>Next · ${next.name}${arrow}</a></nav></main>`;
  return shell({title:`${p.name} | Luis-Angel Moreno`,description:p.summary,body,active:'projects',image:p.image});
}

export function notFound() {
  return shell({title:'Page not found | Luis-Angel Moreno',description:'This page could not be found. Explore Luis’s projects instead.',body:`<main id="main" class="not-found"><span class="error-number">404</span><h1>A little off the map<span>.</span></h1><p>This page isn’t here, but there’s plenty to explore.</p><a class="primary-link" href="/projects/">Explore projects${arrow}</a></main>`});
}
