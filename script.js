/* ═══════════════════════════════════════════════════════════
   TravelGenie AI — script.js
   All interactivity: navigation, trips, budget, weather UI,
   quick prompts, toast notifications, settings, animations.
   Zero backend — localStorage only.
   AI powered by IBM watsonx Orchestrate (embedded widget).
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── Constants & Data ─── */

const DESTINATIONS = [
  { id: 1,  name: 'Tokyo',        country: 'Japan',       emoji: '🗾', price: '$2,400', rating: '4.9', tag: 'Culture' },
  { id: 2,  name: 'Bali',         country: 'Indonesia',   emoji: '🌺', price: '$1,200', rating: '4.8', tag: 'Beach' },
  { id: 3,  name: 'Paris',        country: 'France',      emoji: '🗼', price: '$3,100', rating: '4.9', tag: 'Romance' },
  { id: 4,  name: 'Dubai',        country: 'UAE',         emoji: '🏙️', price: '$2,800', rating: '4.7', tag: 'Luxury' },
  { id: 5,  name: 'New York',     country: 'USA',         emoji: '🗽', price: '$3,400', rating: '4.8', tag: 'City' },
  { id: 6,  name: 'Safari Kenya', country: 'Kenya',       emoji: '🦁', price: '$4,200', rating: '5.0', tag: 'Adventure' },
  { id: 7,  name: 'Santorini',    country: 'Greece',      emoji: '🏛️', price: '$2,600', rating: '4.9', tag: 'Romance' },
  { id: 8,  name: 'Maldives',     country: 'Maldives',    emoji: '🏝️', price: '$5,000', rating: '5.0', tag: 'Luxury' },
  { id: 9,  name: 'Barcelona',    country: 'Spain',       emoji: '🎨', price: '$1,900', rating: '4.8', tag: 'Culture' },
  { id: 10, name: 'Sydney',       country: 'Australia',   emoji: '🦘', price: '$2,700', rating: '4.7', tag: 'City' },
  { id: 11, name: 'Kyoto',        country: 'Japan',       emoji: '⛩️', price: '$2,200', rating: '4.9', tag: 'Culture' },
  { id: 12, name: 'Rio de Janeiro', country: 'Brazil',   emoji: '🌊', price: '$1,800', rating: '4.7', tag: 'Beach' },
];

const TRENDING = [
  { emoji: '🇯🇵', name: 'Japan',        tag: '🔥 Trending' },
  { emoji: '🇨🇭', name: 'Switzerland',  tag: '❄️ Winter Pick' },
  { emoji: '🇲🇻', name: 'Maldives',     tag: '💎 Luxury' },
  { emoji: '🇹🇭', name: 'Thailand',     tag: '🌴 Popular' },
  { emoji: '🇮🇹', name: 'Italy',        tag: '🍕 Food & Culture' },
  { emoji: '🇦🇪', name: 'Dubai',        tag: '✨ Luxury' },
  { emoji: '🇵🇹', name: 'Portugal',     tag: '🌞 New Hot Spot' },
  { emoji: '🇮🇸', name: 'Iceland',      tag: '🌌 Northern Lights' },
];

const TIPS = [
  { icon: '💳', title: 'Book Early & Save',        text: 'Booking flights 6–8 weeks in advance can save up to 40% on average airfare costs.' },
  { icon: '📦', title: 'Pack Light, Pack Smart',   text: 'Use packing cubes and a carry-on only to avoid baggage fees and move faster.' },
  { icon: '🔒', title: 'Travel Insurance First',   text: 'Always purchase travel insurance before booking — medical emergencies abroad can be costly.' },
  { icon: '💱', title: 'Local Currency Tips',      text: 'Withdraw cash at airport ATMs on arrival rather than using hotel exchange desks.' },
  { icon: '📱', title: 'Offline Maps Are Key',     text: 'Download Google Maps or Maps.me offline to navigate without using mobile data.' },
  { icon: '🌐', title: 'Learn Basic Phrases',      text: 'Learning 10–15 phrases in the local language dramatically improves your travel experience.' },
];

const QUICK_PROMPTS = [
  { icon: '🗾', text: 'Plan a 5-day trip to Japan' },
  { icon: '🏝️', text: 'Budget trip to Bali under $1500' },
  { icon: '💑', text: 'Best honeymoon destinations 2025' },
  { icon: '👨‍👩‍👧‍👦', text: 'Family vacation in Switzerland' },
  { icon: '💎', text: 'Luxury Dubai itinerary' },
  { icon: '🌄', text: 'Best weekend getaway from London' },
  { icon: '🎒', text: 'Complete packing checklist for Europe' },
  { icon: '✈️', text: 'Cheapest destinations to fly to in 2025' },
];

const BUDGET_CATEGORIES = [
  { label: 'Flights',        pct: 30, color: '#6c3de8' },
  { label: 'Accommodation',  pct: 25, color: '#3b82f6' },
  { label: 'Food & Dining',  pct: 20, color: '#a855f7' },
  { label: 'Activities',     pct: 15, color: '#06b6d4' },
  { label: 'Transport',      pct: 7,  color: '#f59e0b' },
  { label: 'Miscellaneous',  pct: 3,  color: '#22c55e' },
];

const BUDGET_TIPS_BY_RANGE = {
  low:  ['Travel in the off-season for lower prices.', 'Stay in hostels or Airbnb to cut accommodation costs.', 'Use public transport instead of taxis.', 'Eat at local street food stalls and markets.'],
  mid:  ['Mix budget hotels with one or two splurge nights.', 'Buy a city tourist card for free museum entries.', 'Cook some meals in your accommodation.', 'Book activities and tours in advance online.'],
  high: ['Consider business class for long-haul flights.', 'Stay in boutique hotels for a unique experience.', 'Hire a private guide for exclusive sightseeing.', 'Pre-book fine-dining reservations.'],
};

const WEATHER_PLACEHOLDER = {
  Tokyo:        { temp: 18, desc: 'Partly Cloudy', emoji: '⛅', days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], high: [18,20,15,17,22,24,19], low: [12,13,10,11,14,15,13], icons: ['⛅','☀️','🌧️','⛅','☀️','☀️','🌤️'] },
  Paris:        { temp: 14, desc: 'Light Rain',    emoji: '🌧️', days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], high: [14,12,13,15,16,18,17], low: [8,7,8,9,10,11,10],   icons: ['🌧️','🌦️','⛅','⛅','☀️','☀️','⛅'] },
  Bali:         { temp: 30, desc: 'Sunny',         emoji: '☀️', days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], high: [30,31,29,30,32,33,30], low: [24,25,23,24,25,26,24], icons: ['☀️','☀️','⛅','☀️','☀️','🌤️','☀️'] },
  Dubai:        { temp: 35, desc: 'Hot & Sunny',   emoji: '🌞', days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], high: [35,36,34,37,38,36,35], low: [26,27,25,28,29,27,26], icons: ['🌞','🌞','☀️','🌞','🌞','☀️','☀️'] },
  'New York':   { temp: 22, desc: 'Clear',         emoji: '🌤️', days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], high: [22,24,21,20,23,25,22], low: [15,16,14,13,16,17,15], icons: ['🌤️','☀️','⛅','⛅','☀️','☀️','🌤️'] },
  Sydney:       { temp: 21, desc: 'Mostly Sunny',  emoji: '☀️', days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], high: [21,23,20,22,24,25,22], low: [14,15,13,14,16,17,15], icons: ['☀️','☀️','⛅','☀️','☀️','☀️','🌤️'] },
};
const DEFAULT_WEATHER = { temp: 20, desc: 'Partly Cloudy', emoji: '⛅', days: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], high: [20,22,19,21,23,24,21], low: [12,13,11,12,14,15,13], icons: ['⛅','☀️','🌧️','⛅','☀️','☀️','🌤️'] };

/* ─── App State ─── */
const state = {
  trips:     JSON.parse(localStorage.getItem('tg_trips')     || '[]'),
  saved:     JSON.parse(localStorage.getItem('tg_saved')     || '[]'),
  settings:  JSON.parse(localStorage.getItem('tg_settings')  || '{"theme":"dark","animations":true,"currency":"USD","distance":"km"}'),
  activeSection: 'home',
};

/* ─── Persist State ─── */
function persist() {
  localStorage.setItem('tg_trips',    JSON.stringify(state.trips));
  localStorage.setItem('tg_saved',    JSON.stringify(state.saved));
  localStorage.setItem('tg_settings', JSON.stringify(state.settings));
}

/* ═══════════════════════════════════
   TOAST NOTIFICATIONS
   ═══════════════════════════════════ */
function showToast(message, type = 'info', duration = 3500) {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" aria-label="Dismiss notification">✕</button>
  `;
  container.appendChild(toast);

  const remove = () => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 320);
  };
  toast.querySelector('.toast-close').addEventListener('click', remove);
  setTimeout(remove, duration);
}

/* ═══════════════════════════════════
   CONFIRM MODAL
   ═══════════════════════════════════ */
function showConfirm(message, onConfirm) {
  const overlay = document.getElementById('confirmModal');
  document.getElementById('modalMessage').textContent = message;
  overlay.classList.add('active');
  const onConfirmClick = () => {
    onConfirm();
    close();
  };
  const close = () => {
    overlay.classList.remove('active');
    document.getElementById('modalConfirm').removeEventListener('click', onConfirmClick);
    document.getElementById('modalCancel').removeEventListener('click', close);
  };
  document.getElementById('modalConfirm').addEventListener('click', onConfirmClick);
  document.getElementById('modalCancel').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); }, { once: true });
}

/* ═══════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════ */
function navigateTo(sectionId) {
  if (!sectionId) return;
  // Hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  // Show target
  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === sectionId);
  });

  state.activeSection = sectionId;
  closeSidebar();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
}

/* ─── Setup Navigation ─── */
function setupNavigation() {
  // Sidebar nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.section);
    });
  });

  // Footer links
  document.querySelectorAll('.footer-links a[data-section]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.section);
    });
  });

  // "Start Exploring" empty state button
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.goto));
  });

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', () => {
    const open = document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('active', open);
    document.getElementById('hamburger').classList.toggle('open', open);
    document.getElementById('hamburger').setAttribute('aria-expanded', String(open));
  });

  // Overlay click
  document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);
}

/* ═══════════════════════════════════
   THEME
   ═══════════════════════════════════ */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  state.settings.theme = theme;
  persist();

  const isDark = theme === 'dark';
  // Sidebar toggle
  document.getElementById('themeIcon').textContent  = isDark ? '🌙' : '☀️';
  document.getElementById('themeLabel').textContent = isDark ? 'Dark Mode' : 'Light Mode';
  // Mobile toggle
  document.getElementById('themeIconMobile').textContent = isDark ? '🌙' : '☀️';
  // Settings toggle
  const settingsToggle = document.getElementById('settingsThemeToggle');
  if (settingsToggle) settingsToggle.checked = !isDark;
}

function setupTheme() {
  applyTheme(state.settings.theme);

  const toggle = (isDarkNow) => applyTheme(isDarkNow ? 'light' : 'dark');

  document.getElementById('themeToggle').addEventListener('click', () => {
    toggle(state.settings.theme === 'dark');
  });
  document.getElementById('themeToggleMobile').addEventListener('click', () => {
    toggle(state.settings.theme === 'dark');
  });
  document.getElementById('settingsThemeToggle').addEventListener('change', (e) => {
    applyTheme(e.target.checked ? 'light' : 'dark');
  });
}

/* ═══════════════════════════════════
   HERO PARTICLES
   ═══════════════════════════════════ */
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = window.innerWidth < 640 ? 8 : 18;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 20 + 6;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

/* ═══════════════════════════════════
   DESTINATION CARDS
   ═══════════════════════════════════ */
function renderDestinations() {
  const grid = document.getElementById('popularGrid');
  if (!grid) return;
  grid.innerHTML = DESTINATIONS.map(d => `
    <article class="dest-card" tabindex="0" aria-label="${d.name}, ${d.country}">
      <div class="dest-img-emoji">${d.emoji}</div>
      <button class="dest-save-btn ${state.saved.includes(d.id) ? 'saved' : ''}"
        data-id="${d.id}" aria-label="${state.saved.includes(d.id) ? 'Remove from saved' : 'Save destination'}">
        ${state.saved.includes(d.id) ? '❤️' : '🤍'}
      </button>
      <div class="dest-body">
        <div class="dest-name">${d.name}</div>
        <div class="dest-country">${d.country} · ${d.tag}</div>
        <div class="dest-meta">
          <span class="dest-price">From ${d.price}</span>
          <span class="dest-rating">⭐ ${d.rating}</span>
        </div>
      </div>
    </article>
  `).join('');

  // Save buttons
  grid.querySelectorAll('.dest-save-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = +btn.dataset.id;
      toggleSaved(id);
      renderDestinations();
      renderSavedTrips();
    });
  });

  // Card click → open AI chat with query
  grid.querySelectorAll('.dest-card').forEach((card, i) => {
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('dest-save-btn')) return;
      const dest = DESTINATIONS[i];
      navigateTo('ai-chat');
      prefillQuickPrompt(`Plan a trip to ${dest.name}, ${dest.country}`);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') card.click();
    });
  });
}

function toggleSaved(id) {
  const idx = state.saved.indexOf(id);
  if (idx === -1) {
    state.saved.push(id);
    showToast('Destination saved! ❤️', 'success');
  } else {
    state.saved.splice(idx, 1);
    showToast('Removed from saved.', 'info');
  }
  persist();
  updateSavedCount();
}

/* ═══════════════════════════════════
   TRENDING
   ═══════════════════════════════════ */
function renderTrending() {
  const el = document.getElementById('trendingScroll');
  if (!el) return;
  el.innerHTML = TRENDING.map(t => `
    <div class="trend-card" tabindex="0" role="button" aria-label="Explore ${t.name}">
      <div class="trend-emoji">${t.emoji}</div>
      <div class="trend-name">${t.name}</div>
      <span class="trend-tag">${t.tag}</span>
    </div>
  `).join('');
  el.querySelectorAll('.trend-card').forEach((card, i) => {
    card.addEventListener('click', () => {
      navigateTo('ai-chat');
      prefillQuickPrompt(`Best places to visit in ${TRENDING[i].name}`);
    });
    card.addEventListener('keydown', e => { if (e.key === 'Enter') card.click(); });
  });
}

/* ═══════════════════════════════════
   TRAVEL TIPS
   ═══════════════════════════════════ */
function renderTips() {
  const el = document.getElementById('tipsGrid');
  if (!el) return;
  el.innerHTML = TIPS.map(t => `
    <div class="tip-card">
      <div class="tip-icon">${t.icon}</div>
      <div class="tip-title">${t.title}</div>
      <div class="tip-text">${t.text}</div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════
   HERO SEARCH
   ═══════════════════════════════════ */
function setupHeroSearch() {
  const btn = document.getElementById('heroSearchBtn');
  const input = document.getElementById('heroSearch');
  const doSearch = () => {
    const query = input.value.trim();
    if (!query) { showToast('Please enter a destination or travel idea.', 'warning'); return; }
    navigateTo('ai-chat');
    prefillQuickPrompt(query);
    input.value = '';
  };
  btn.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  document.getElementById('viewAllPopular').addEventListener('click', () => {
    document.getElementById('popularGrid').scrollIntoView({ behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════
   QUICK PROMPTS
   ═══════════════════════════════════ */
function renderQuickPrompts() {
  const el = document.getElementById('quickPromptsList');
  if (!el) return;
  el.innerHTML = QUICK_PROMPTS.map((p, i) => `
    <button class="qp-btn" data-index="${i}" aria-label="Send prompt: ${p.text}">
      <span class="qp-icon">${p.icon}</span>
      <span>${p.text}</span>
    </button>
  `).join('');
  el.querySelectorAll('.qp-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => prefillQuickPrompt(QUICK_PROMPTS[i].text));
  });
}

/**
 * Sends a prompt to the IBM watsonx Orchestrate embedded widget.
 *
 * This project uses the wxoLoader embed API:
 *   hostURL: https://us-south.watson-orchestrate.cloud.ibm.com
 *   agentId: fdca923b-9fcf-481b-bec6-a0fa38b58279
 *
 * Priority order:
 *   1. window.wxoChatInstance.send()       — returned by wxoLoader.init()
 *   2. window.wxoLoader.sendMessage()      — direct loader API fallback
 *   3. postMessage into the widget iframe  — last-resort iframe bridge
 *   4. Clipboard copy                      — graceful UX fallback
 */
function prefillQuickPrompt(prompt) {
  const label = prompt.length > 50 ? prompt.substring(0, 50) + '…' : prompt;

  // ── Option 1: Instance returned by wxoLoader.init() ──
  if (window.wxoChatInstance &&
      typeof window.wxoChatInstance.send === 'function') {
    window.wxoChatInstance.send(prompt);
    showToast(`Sent to TravelGenie AI: "${label}"`, 'success');
    return;
  }

  // ── Option 2: wxoLoader direct API ──
  if (window.wxoLoader &&
      typeof window.wxoLoader.sendMessage === 'function') {
    window.wxoLoader.sendMessage(prompt);
    showToast(`Sent to TravelGenie AI: "${label}"`, 'success');
    return;
  }

  // ── Option 3: postMessage into the mounted widget iframe ──
  const iframe = document.getElementById('root')?.querySelector('iframe');
  if (iframe && iframe.contentWindow) {
    iframe.contentWindow.postMessage(
      { type: 'send', text: prompt, message: prompt },
      window.wxOConfiguration?.hostURL || '*'
    );
    showToast(`Prompt sent to chat: "${label}"`, 'info', 4000);
    return;
  }

  // ── Option 4: Clipboard fallback ──
  if (navigator.clipboard) {
    navigator.clipboard.writeText(prompt).then(() => {
      showToast(`Prompt copied — paste it in the chat below! 📋`, 'info', 4500);
    }).catch(() => {
      showToast(`Tip: "${label}" — type it in the chat below.`, 'info', 4500);
    });
  } else {
    showToast(`Tip: "${label}" — type it in the chat below.`, 'info', 4500);
  }
}

/* ─── Detect if WxO widget is mounted and hide overlay ─── */
function detectWidgetMount() {
  const overlay = document.getElementById('chatWidgetOverlay');
  const root    = document.getElementById('root');
  if (!overlay || !root) return;

  const observer = new MutationObserver(() => {
    if (root.children.length > 0) {
      overlay.classList.add('hidden');
      observer.disconnect();
    }
  });
  observer.observe(root, { childList: true, subtree: true });

  // Also check immediately (widget may have already mounted)
  if (root.children.length > 0) overlay.classList.add('hidden');
}

/* ═══════════════════════════════════
   TRIPS DASHBOARD
   ═══════════════════════════════════ */
const TRIP_EMOJIS = ['✈️','🏖️','🗺️','🏔️','🌴','🏙️','🌊','🎭','🦁','🗼','⛩️','🏛️'];

function renderTrips() {
  updateDashboardStats();
  const list = document.getElementById('tripsList');
  if (!list) return;
  if (state.trips.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">🗺️</div><p>No trips yet. Click <strong>+ New Trip</strong> to start planning!</p></div>`;
    return;
  }
  list.innerHTML = state.trips.map((t, i) => `
    <div class="trip-item" data-index="${i}">
      <div class="trip-emoji">${TRIP_EMOJIS[i % TRIP_EMOJIS.length]}</div>
      <div class="trip-info">
        <div class="trip-name">${escHtml(t.destination)}</div>
        <div class="trip-meta">${t.date ? `📅 ${t.date}` : ''} ${t.duration ? `· ${t.duration} days` : ''} ${t.notes ? `· ${escHtml(t.notes).substring(0,50)}…` : ''}</div>
      </div>
      <span class="trip-status ${t.status}">${capitalise(t.status)}</span>
      ${t.budget ? `<span class="trip-budget-badge">$${Number(t.budget).toLocaleString()}</span>` : ''}
      <button class="trip-del-btn" data-index="${i}" aria-label="Delete trip to ${escHtml(t.destination)}">🗑️</button>
    </div>
  `).join('');

  list.querySelectorAll('.trip-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.index;
      showConfirm(`Delete trip to "${state.trips[idx].destination}"?`, () => {
        state.trips.splice(idx, 1);
        persist();
        renderTrips();
        showToast('Trip deleted.', 'info');
      });
    });
  });
}

function updateDashboardStats() {
  const total     = state.trips.length;
  const completed = state.trips.filter(t => t.status === 'completed').length;
  const upcoming  = state.trips.filter(t => t.status === 'upcoming').length;
  const spent     = state.trips.reduce((sum, t) => sum + (Number(t.budget) || 0), 0);
  document.getElementById('totalTrips').textContent    = total;
  document.getElementById('completedTrips').textContent = completed;
  document.getElementById('upcomingTrips').textContent  = upcoming;
  document.getElementById('totalSpent').textContent     = '$' + spent.toLocaleString();
}

function setupTrips() {
  document.getElementById('newTripBtn').addEventListener('click', () => {
    const form = document.getElementById('tripPlannerForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
    if (form.style.display === 'block') document.getElementById('tripDest').focus();
  });
  document.getElementById('cancelTripBtn').addEventListener('click', () => {
    document.getElementById('tripPlannerForm').style.display = 'none';
  });
  document.getElementById('saveTripBtn').addEventListener('click', saveTrip);
}

function saveTrip() {
  const dest     = document.getElementById('tripDest').value.trim();
  const date     = document.getElementById('tripDates').value;
  const duration = document.getElementById('tripDuration').value;
  const budget   = document.getElementById('tripBudget').value;
  const notes    = document.getElementById('tripNotes').value.trim();
  if (!dest) { showToast('Please enter a destination.', 'warning'); return; }
  const trip = {
    destination: dest,
    date, duration, budget, notes,
    status: date && new Date(date) > new Date() ? 'upcoming' : 'planning',
    createdAt: Date.now(),
  };
  state.trips.unshift(trip);
  persist();
  // Reset form
  ['tripDest','tripDates','tripDuration','tripBudget','tripNotes'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('tripPlannerForm').style.display = 'none';
  renderTrips();
  showToast(`Trip to ${dest} saved! ✈️`, 'success');
}

/* ═══════════════════════════════════
   SAVED TRIPS
   ═══════════════════════════════════ */
function renderSavedTrips() {
  updateSavedCount();
  const grid = document.getElementById('savedTripsGrid');
  if (!grid) return;
  if (state.saved.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🗂️</div>
        <p>No saved trips yet.<br/>Explore destinations and tap ❤️ to save them.</p>
        <button class="btn-primary" data-goto="home">Start Exploring</button>
      </div>`;
    grid.querySelector('[data-goto]')?.addEventListener('click', () => navigateTo('home'));
    return;
  }
  const savedDests = DESTINATIONS.filter(d => state.saved.includes(d.id));
  grid.innerHTML = savedDests.map(d => `
    <article class="dest-card" tabindex="0" aria-label="${d.name}, ${d.country}">
      <div class="dest-img-emoji">${d.emoji}</div>
      <button class="dest-save-btn saved" data-id="${d.id}" aria-label="Remove from saved">❤️</button>
      <div class="dest-body">
        <div class="dest-name">${d.name}</div>
        <div class="dest-country">${d.country} · ${d.tag}</div>
        <div class="dest-meta">
          <span class="dest-price">From ${d.price}</span>
          <span class="dest-rating">⭐ ${d.rating}</span>
        </div>
      </div>
    </article>
  `).join('');
  grid.querySelectorAll('.dest-save-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleSaved(+btn.dataset.id);
      renderSavedTrips();
      renderDestinations();
    });
  });
}

function updateSavedCount() {
  const el = document.getElementById('savedCount');
  if (el) el.textContent = `${state.saved.length} saved`;
}

/* ═══════════════════════════════════
   BUDGET PLANNER
   ═══════════════════════════════════ */
function setupBudget() {
  document.getElementById('calcBudgetBtn').addEventListener('click', calcBudget);
}

function calcBudget() {
  const dest       = document.getElementById('budgetDest').value.trim() || 'your trip';
  const days       = Math.max(1, parseInt(document.getElementById('budgetDays').value) || 7);
  const total      = Math.max(1, parseFloat(document.getElementById('budgetTotal').value) || 3000);
  const travellers = Math.max(1, parseInt(document.getElementById('budgetTravellers').value) || 2);
  const currency   = state.settings.currency || 'USD';
  const fmt = n => `${getCurrencySymbol(currency)}${n.toLocaleString(undefined,{maximumFractionDigits:0})}`;

  // Per day / per person
  document.getElementById('perDayAmt').textContent    = fmt(total / days);
  document.getElementById('perPersonAmt').textContent = fmt(total / travellers);
  document.getElementById('totalBudgetAmt').textContent = fmt(total);

  drawBudgetPie(total);
  renderBudgetLegend(total, fmt);
  renderBudgetTips(total);
  showToast(`Budget for ${dest} calculated! 💰`, 'success');
}

function drawBudgetPie(total) {
  const svg = document.getElementById('budgetPie');
  const cx = 100, cy = 100, r = 80, strokeW = 28;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  svg.innerHTML = '';

  // Background circle
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  bg.setAttribute('cx', cx); bg.setAttribute('cy', cy); bg.setAttribute('r', r);
  bg.setAttribute('fill', 'none');
  bg.setAttribute('stroke', 'rgba(255,255,255,.06)');
  bg.setAttribute('stroke-width', strokeW);
  svg.appendChild(bg);

  BUDGET_CATEGORIES.forEach(cat => {
    const len = (cat.pct / 100) * circumference;
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', cx); circle.setAttribute('cy', cy); circle.setAttribute('r', r);
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', cat.color);
    circle.setAttribute('stroke-width', strokeW);
    circle.setAttribute('stroke-dasharray', `${len} ${circumference - len}`);
    circle.setAttribute('stroke-dashoffset', circumference - offset);
    circle.setAttribute('transform', `rotate(-90 ${cx} ${cy})`);
    svg.appendChild(circle);
    offset += len;

    // Tooltip title
    const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    title.textContent = `${cat.label}: ${cat.pct}%`;
    circle.appendChild(title);
  });

  // Centre text
  const amount = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  amount.setAttribute('x', cx); amount.setAttribute('y', cy - 6);
  amount.setAttribute('text-anchor', 'middle');
  amount.setAttribute('fill', '#a78bfa');
  amount.setAttribute('font-size', '18'); amount.setAttribute('font-weight', '700');
  amount.textContent = `$${Math.round(parseFloat(document.getElementById('budgetTotal').value) || 3000).toLocaleString()}`;
  svg.appendChild(amount);

  const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  label.setAttribute('x', cx); label.setAttribute('y', cy + 14);
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('fill', '#8b8ba0');
  label.setAttribute('font-size', '11');
  label.textContent = 'Total Budget';
  svg.appendChild(label);
}

function renderBudgetLegend(total, fmt) {
  const el = document.getElementById('budgetLegend');
  if (!el) return;
  el.innerHTML = BUDGET_CATEGORIES.map(cat => `
    <div class="legend-item">
      <span class="legend-dot" style="background:${cat.color}"></span>
      <span>${cat.label} (${cat.pct}%) — <strong>${fmt(total * cat.pct / 100)}</strong></span>
    </div>
  `).join('');
}

function renderBudgetTips(total) {
  const card = document.getElementById('budgetTipsCard');
  if (!card) return;
  const range = total < 1500 ? 'low' : total < 4000 ? 'mid' : 'high';
  const tips  = BUDGET_TIPS_BY_RANGE[range];
  card.innerHTML = `
    <h4>💡 Budget Tips (${total < 1500 ? 'Budget' : total < 4000 ? 'Mid-range' : 'Luxury'} Travel)</h4>
    <ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>
  `;
}

function getCurrencySymbol(code) {
  const map = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', INR: '₹', AUD: 'A$' };
  return map[code] || '$';
}

/* ═══════════════════════════════════
   WEATHER (Placeholder)
   ═══════════════════════════════════ */
function setupWeather() {
  document.getElementById('weatherSearchBtn').addEventListener('click', showWeather);
  document.getElementById('weatherCity').addEventListener('keydown', e => {
    if (e.key === 'Enter') showWeather();
  });
}

function showWeather() {
  const raw  = document.getElementById('weatherCity').value.trim();
  if (!raw) { showToast('Please enter a city name.', 'warning'); return; }
  const city = capitalise(raw);

  // Find closest match in placeholder data
  const key = Object.keys(WEATHER_PLACEHOLDER).find(k => k.toLowerCase() === raw.toLowerCase()) || null;
  const data = key ? WEATHER_PLACEHOLDER[key] : { ...DEFAULT_WEATHER };
  const displayCity = key || city;

  const el = document.getElementById('weatherDisplay');
  el.innerHTML = `
    <div class="weather-main-card">
      <div class="weather-city">${displayCity}</div>
      <div class="weather-temp">${data.temp}°C</div>
      <div class="weather-desc">${data.emoji} ${data.desc}</div>
    </div>
    <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:12px;">
      📌 Placeholder weather data. Connect a live Weather API (e.g. OpenWeatherMap) in <code>script.js</code> for real-time forecasts.
    </p>
    <div class="weather-grid">
      ${data.days.map((day, i) => `
        <div class="weather-day-card">
          <div class="weather-day">${day}</div>
          <div class="weather-emoji">${data.icons[i]}</div>
          <div class="weather-hi">${data.high[i]}°</div>
          <div class="weather-lo">${data.low[i]}°</div>
        </div>
      `).join('')}
    </div>
  `;
  showToast(`Weather overview loaded for ${displayCity}`, 'success');
}

/* ═══════════════════════════════════
   SETTINGS
   ═══════════════════════════════════ */
function setupSettings() {
  // Animations toggle
  document.getElementById('settingsAnimToggle').checked = state.settings.animations !== false;
  document.getElementById('settingsAnimToggle').addEventListener('change', (e) => {
    state.settings.animations = e.target.checked;
    persist();
    showToast(`Animations ${e.target.checked ? 'enabled' : 'disabled'}.`, 'info');
  });

  // Currency
  const currSel = document.getElementById('currencySelect');
  currSel.value = state.settings.currency || 'USD';
  currSel.addEventListener('change', (e) => {
    state.settings.currency = e.target.value;
    persist();
    showToast(`Currency set to ${e.target.value}.`, 'success');
  });

  // Distance
  const distSel = document.getElementById('distanceSelect');
  distSel.value = state.settings.distance || 'km';
  distSel.addEventListener('change', (e) => {
    state.settings.distance = e.target.value;
    persist();
    showToast(`Distance unit set to ${e.target.value}.`, 'success');
  });

  // Clear data
  document.getElementById('clearDataBtn').addEventListener('click', () => {
    showConfirm('This will permanently delete all your trips, saved destinations, and preferences.', () => {
      state.trips  = [];
      state.saved  = [];
      state.settings = { theme: 'dark', animations: true, currency: 'USD', distance: 'km' };
      persist();
      renderTrips();
      renderSavedTrips();
      renderDestinations();
      applyTheme('dark');
      showToast('All data cleared.', 'info');
    });
  });
}

/* ═══════════════════════════════════
   INTERSECTION OBSERVER (animations)
   ═══════════════════════════════════ */
function setupScrollAnimations() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.dest-card, .tip-card, .glass-card').forEach(el => {
    if (state.settings.animations !== false) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
    }
    observer.observe(el);
  });
}

/* ═══════════════════════════════════
   HELPERS
   ═══════════════════════════════════ */
function capitalise(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : '';
}
function escHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

/* ═══════════════════════════════════
   INIT
   ═══════════════════════════════════ */
function init() {
  setupNavigation();
  setupTheme();
  createParticles();
  renderDestinations();
  renderTrending();
  renderTips();
  setupHeroSearch();
  renderQuickPrompts();
  detectWidgetMount();
  renderTrips();
  setupTrips();
  renderSavedTrips();
  setupBudget();
  setupWeather();
  setupSettings();

  // Run budget on load with defaults
  calcBudget();

  // Small delay so DOM is fully painted before scroll animations
  setTimeout(setupScrollAnimations, 100);
}

// Wait for DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
