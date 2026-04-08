/**
 * main.js — section loader and content renderer
 * Fetches each section partial from sections/ and JSON data from data/,
 * then injects them into the page placeholders.
 *
 * Requires a local server (e.g. VS Code Live Server) due to fetch() usage.
 */

async function loadSection(id, file) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const res = await fetch(`sections/${file}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    el.innerHTML = await res.text();
  } catch (err) {
    console.error(`Failed to load sections/${file}:`, err);
  }
}

async function renderExperience() {
  const container = document.getElementById('experience-list');
  if (!container) return;
  try {
    const res = await fetch('data/experience.json');
    const jobs = await res.json();
    container.innerHTML = jobs.map(job => `
      <div class="role-card">
        <div class="role-header">
          <h3 class="role-title">${job.title}</h3>
          <span class="role-dates">${job.dates}</span>
        </div>
        <p class="role-meta">${job.company} &mdash; ${job.location}</p>
        <ul class="role-bullets">
          ${job.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  } catch (err) {
    console.error('Failed to render experience:', err);
  }
}

async function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;
  try {
    const res = await fetch('data/projects.json');
    const projects = await res.json();
    container.innerHTML = projects.map(p => `
      <div class="project-card">
        <h3 class="project-name">${p.name}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">
          ${p.technologies.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
    `).join('');
  } catch (err) {
    console.error('Failed to render projects:', err);
  }
}

function initTypewriter() {
  const el = document.getElementById('typewriter-target');
  if (!el || typeof Typewriter === 'undefined') return;
  new Typewriter(el, { loop: true })
    .pauseFor(2500)
    .typeString('<b><i>A Software Engineer</i></b>')
    .pauseFor(1000)
    .deleteAll()
    .typeString('<b><i>A Security Engineer</i></b>')
    .pauseFor(1000)
    .deleteAll()
    .typeString('<b><i>An Applied AI Engineer</i></b>')
    .pauseFor(1000)
    .deleteAll()
    .start();
}

function initTermynal() {
  const el = document.getElementById('termynal');
  if (!el || typeof Termynal === 'undefined') return;
  new Termynal('#termynal', { startDelay: 200, typeDelay: 16, progressLength: 20 });
}

function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

async function init() {
  // Hero — load first so name is visible immediately, then start typewriter
  await loadSection('hero', 'hero.html');
  initTypewriter();

  // Terminal — load then re-init Termynal after HTML is in the DOM
  await loadSection('terminal', 'terminal.html');
  initTermynal();

  // Remaining sections can load sequentially top-to-bottom
  await loadSection('about', 'about.html');
  await loadSection('skills', 'skills.html');

  await loadSection('experience', 'experience.html');
  await renderExperience();

  await loadSection('projects', 'projects.html');
  await renderProjects();

  await loadSection('publications', 'publications.html');
  await loadSection('contact', 'contact.html');

  initYear();
}

document.addEventListener('DOMContentLoaded', init);
