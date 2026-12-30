/**
 * SAKYIX Top Navigation Bar Component
 * Search, Dark Mode toggle, Notifications, User profile badge.
 */

import { currentUser } from '../data/mockData.js';

export function renderTopNav(container, onToggleTheme, isDark, onNavigate) {
  container.innerHTML = `
    <header class="topnav">
      <button class="icon-btn menu-btn" id="menu-btn" title="Open menu" aria-label="Open menu">☰</button>
      <div class="topnav-search">
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input type="text" placeholder="Search students, mentors, colleges, or discussions..." id="global-search-input" />
      </div>

      <div class="topnav-actions">
        <button class="icon-btn" id="theme-toggle-btn" title="Toggle Light/Dark Mode">
          ${isDark ? '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>' : '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'}
        </button>

        <button class="icon-btn" id="notifications-btn" title="Notifications">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        </button>

        <div class="user-profile-badge" id="profile-badge-btn" title="View Profile">
          <div class="user-avatar">${currentUser.avatarText}</div>
          <div style="display: flex; flex-direction: column; text-align: left;" class="profile-text">
            <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-main);">${currentUser.name}</span>
            <span style="font-size: 0.7rem; color: var(--secondary-text);">${currentUser.role}</span>
          </div>
        </div>
      </div>
    </header>
  `;

  container.querySelector('#menu-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const sidebar = document.getElementById('app-sidebar');
    sidebar.classList.toggle('mobile-open');
    if (sidebar.classList.contains('mobile-open')) {
      document.addEventListener('click', function close(ev) {
        if (!sidebar.contains(ev.target)) sidebar.classList.remove('mobile-open');
        if (!sidebar.classList.contains('mobile-open') || !sidebar.isConnected) document.removeEventListener('click', close);
      });
    }
  });

  container.querySelector('#global-search-input').addEventListener('keydown', (e) => {
    const query = e.target.value.trim();
    if (e.key === 'Enter' && query) onNavigate('discover', { query });
  });
  container.querySelector('#global-search-input').placeholder = 'Search students, then press Enter';

  // Attach event handlers
  const themeBtn = container.querySelector('#theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', onToggleTheme);
  }

  const profileBtn = container.querySelector('#profile-badge-btn');
  if (profileBtn) {
    profileBtn.addEventListener('click', () => {
      onNavigate('profile');
    });
  }

  const notifBtn = container.querySelector('#notifications-btn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      onNavigate('notifications');
    });
  }
}
