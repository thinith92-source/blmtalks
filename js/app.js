// ============================================================
// BLMTalks - APP.JS v2
// ============================================================

let currentTab = 'home';
let searchOpen = false;
let subscribeShown = false;

// ---- SPLASH ----
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('splash').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    initApp();
  }, 2000);
});

// ---- INIT ----
function initApp() {
  buildHomeSubjects();
  buildNotesList();
  buildPapersList();
  buildBlogList();
  buildVideosList();
  setupSearch();
  setupSubscribePopup();
  registerSW();
}

// ---- HOME SUBJECTS ----
function buildHomeSubjects() {
  const wrap = document.getElementById('home-subjects');
  wrap.innerHTML = SUBJECTS.map(s =>
    `<span class="chip" onclick="switchTab('blog');setTimeout(()=>scrollToBlogSubject('${s.code}'),120)">${s.code}</span>`
  ).join('');
}

function scrollToBlogSubject(code) {
  // just open blog tab — list already visible
}

// ---- NOTES LIST: Semester selector ----
function buildNotesList() {
  const wrap = document.getElementById('notes-list');
  wrap.innerHTML = `<div class="list-group-header">Select a Semester</div>` +
    NOTES_STRUCTURE.map((item, i) => `
      <a href="${item.url}" target="_blank" rel="noopener" class="resource-card accent-notes">
        <div class="rc-inner">
          <div class="rc-icon notes-bg">${item.icon}</div>
          <div class="rc-body">
            <div class="rc-title">${item.label}</div>
            <div class="rc-meta">${item.desc}</div>
          </div>
          <div class="rc-arrow">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9,18 15,12 9,6"/></svg>
          </div>
        </div>
      </a>
    `).join('');
}

// ---- PAPERS LIST: Year & Semester selector ----
function buildPapersList() {
  const wrap = document.getElementById('papers-list');
  wrap.innerHTML = `<div class="list-group-header">Select Year &amp; Semester</div>` +
    PAPERS_STRUCTURE.map(item => `
      <a href="${item.url}" target="_blank" rel="noopener" class="resource-card accent-papers">
        <div class="rc-inner">
          <div class="rc-icon papers-bg">${item.icon}</div>
          <div class="rc-body">
            <div class="rc-title">${item.label}</div>
            <div class="rc-meta">${item.desc}</div>
          </div>
          <div class="rc-arrow">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9,18 15,12 9,6"/></svg>
          </div>
        </div>
      </a>
    `).join('');
}

// ---- BLOG LIST: Subject selector ----
function buildBlogList() {
  const wrap = document.getElementById('blog-list');
  wrap.innerHTML = `<div class="list-group-header">Select a Subject</div>` +
    BLOG_SUBJECTS.map(sub => `
      <a href="${sub.url}" target="_blank" rel="noopener" class="resource-card accent-blog">
        <div class="rc-inner">
          <div class="rc-icon blog-bg">✍️</div>
          <div class="rc-body">
            <div class="rc-title">${sub.name}</div>
            <div class="rc-meta">${sub.code} · Blog Articles</div>
          </div>
          <span class="rc-code">${sub.code}</span>
          <div class="rc-arrow">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9,18 15,12 9,6"/></svg>
          </div>
        </div>
      </a>
    `).join('');
}

// ---- VIDEOS LIST: YouTube playlists ----
function buildVideosList() {
  const wrap = document.getElementById('videos-list');

  // Separate subject videos from special
  const subjectVideos = VIDEOS.filter(v => v.code !== 'SPECIAL' && v.code !== 'ALL');
  const specialVideos = VIDEOS.filter(v => v.code === 'SPECIAL' || v.code === 'ALL');

  let html = `<div class="list-group-header">Subject Playlists</div>`;
  html += subjectVideos.map(v => videoCard(v)).join('');
  html += `<div class="list-group-header" style="margin-top:0.5rem">Special &amp; Collections</div>`;
  html += specialVideos.map(v => videoCard(v, true)).join('');

  wrap.innerHTML = html;
}

function videoCard(v, isSpecial = false) {
  const accent = isSpecial ? 'accent-special' : 'accent-video';
  const bg = isSpecial ? 'special-bg' : 'video-bg';
  const codeBadge = (v.code !== 'SPECIAL' && v.code !== 'ALL')
    ? `<span class="rc-code">${v.code}</span>` : '';
  return `
    <a href="${v.url}" target="_blank" rel="noopener" class="resource-card ${accent}">
      <div class="rc-inner">
        <div class="rc-icon ${bg}">${v.icon}</div>
        <div class="rc-body">
          <div class="rc-title">${v.title}</div>
          <div class="rc-meta">${v.desc}</div>
        </div>
        ${codeBadge}
        <div class="rc-arrow">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9,18 15,12 9,6"/></svg>
        </div>
      </div>
    </a>`;
}

// ---- TAB SWITCHING ----
function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${tab}`).classList.add('active');
  const navBtn = document.querySelector(`[data-tab="${tab}"]`);
  if (navBtn) navBtn.classList.add('active');
  document.querySelector('.main-content').scrollTop = 0;
  if (searchOpen) toggleSearch();
}

// ---- SEARCH ----
function setupSearch() {
  document.getElementById('search-toggle').addEventListener('click', toggleSearch);
  document.getElementById('search-clear').addEventListener('click', () => {
    document.getElementById('search-input').value = '';
    document.getElementById('search-input').focus();
    resetSearchResults();
  });
  document.getElementById('search-input').addEventListener('input', debounce(doSearch, 300));
}

function toggleSearch() {
  searchOpen = !searchOpen;
  document.getElementById('search-bar').classList.toggle('hidden', !searchOpen);
  if (searchOpen) document.getElementById('search-input').focus();
  else resetSearchResults();
}

function doSearch() {
  const q = document.getElementById('search-input').value.trim().toLowerCase();
  if (!q) { resetSearchResults(); return; }

  // Search across all videos and blog subjects
  const videoResults = VIDEOS.filter(v =>
    v.title.toLowerCase().includes(q) || v.code.toLowerCase().includes(q) || v.desc.toLowerCase().includes(q)
  );
  const blogResults = BLOG_SUBJECTS.filter(b =>
    b.name.toLowerCase().includes(q) || b.code.toLowerCase().includes(q)
  );

  // Show results in videos tab
  switchTab('videos');
  const wrap = document.getElementById('videos-list');
  document.querySelector('#tab-videos .page-header p').textContent = `${videoResults.length + blogResults.length} result(s) for "${q}"`;

  let html = '';
  if (videoResults.length) {
    html += `<div class="list-group-header">Videos</div>` + videoResults.map(v => videoCard(v)).join('');
  }
  if (blogResults.length) {
    html += `<div class="list-group-header">Blog Articles</div>` + blogResults.map(sub => `
      <a href="${sub.url}" target="_blank" rel="noopener" class="resource-card accent-blog">
        <div class="rc-inner">
          <div class="rc-icon blog-bg">✍️</div>
          <div class="rc-body">
            <div class="rc-title">${sub.name}</div>
            <div class="rc-meta">${sub.code} · Blog Articles</div>
          </div>
          <span class="rc-code">${sub.code}</span>
          <div class="rc-arrow"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9,18 15,12 9,6"/></svg></div>
        </div>
      </a>`).join('');
  }
  if (!html) html = `<div class="empty-state"><svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><p>No results found</p></div>`;
  wrap.innerHTML = html;
}

function resetSearchResults() {
  document.querySelector('#tab-videos .page-header p').textContent = 'YouTube playlists for each subject';
  buildVideosList();
}

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

// ---- SUBSCRIBE POPUP ----
function setupSubscribePopup() {
  document.getElementById('sub-close-btn').addEventListener('click', hideSubscribe);
  document.getElementById('subscribe-overlay').addEventListener('click', e => {
    if (e.target.id === 'subscribe-overlay') hideSubscribe();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && !subscribeShown) showSubscribe();
  });

  window.addEventListener('popstate', () => {
    if (!subscribeShown) showSubscribe();
  });

  history.pushState({ page: 'blmtalks' }, '', window.location.href);
}

function showSubscribe() {
  document.getElementById('subscribe-overlay').classList.remove('hidden');
}

function hideSubscribe() {
  subscribeShown = true;
  const overlay = document.getElementById('subscribe-overlay');
  const card = overlay.querySelector('.sub-card');
  card.style.animation = 'sheetDown 0.3s ease forwards';
  setTimeout(() => {
    overlay.classList.add('hidden');
    card.style.animation = '';
  }, 300);
}

const _sd = document.createElement('style');
_sd.textContent = `@keyframes sheetDown{from{transform:translateY(0);}to{transform:translateY(100%);}}`;
document.head.appendChild(_sd);

// ---- SERVICE WORKER ----
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
