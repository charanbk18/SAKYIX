/**
 * SAKYIX Coming Soon Component
 * Displayed when user clicks sidebar items that are under development.
 */

export function renderComingSoon(container, pageTitle, onReturnDashboard) {
  container.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 60vh; text-align: center; padding: 2rem;">
      <div style="width: 80px; height: 80px; background: rgba(30, 92, 255, 0.1); color: var(--primary-blue); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
        <svg width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
      <h2 style="font-size: 1.75rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">${pageTitle} is Coming Soon</h2>
      <p style="font-size: 1rem; color: var(--secondary-text); max-width: 500px; margin-bottom: 2rem; line-height: 1.5;">
        We are actively crafting this module as part of the SAKYIX student networking platform roadmap. Stay tuned for advanced student discovery, real-time messaging, and AI tools!
      </p>
      <button class="btn btn-primary" id="return-dash-btn" style="width: auto; padding: 0.75rem 1.5rem;">Return to Dashboard</button>
    </div>
  `;

  const btn = container.querySelector('#return-dash-btn');
  if (btn) {
    btn.addEventListener('click', onReturnDashboard);
  }
}
