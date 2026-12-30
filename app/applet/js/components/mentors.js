/**
 * SAKYIX Find a Mentor Component
 */

import { recommendedMentors } from '../data/mockData.js';

export function renderMentors(container, onOpenMessage) {
  container.innerHTML = `
    <div style="margin-bottom: 2rem;">
      <h1 style="font-size: 1.75rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">Find Verified Mentors</h1>
      <p style="font-size: 0.95rem; color: var(--secondary-text);">Book guidance sessions, clinical reviews, and career counseling with elite faculty & alumni.</p>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr)); gap: 1.5rem;">
      ${recommendedMentors.map(m => `
        <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 1rem;">
              <div class="user-avatar" style="width: 48px; height: 48px; font-size: 1.1rem; background: var(--dark-navy); color: white;">${m.avatar}</div>
              <div>
                <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main);">${m.name}</h3>
                <div style="font-size: 0.8rem; font-weight: 600; color: var(--primary-blue);">${m.role}</div>
                <div style="font-size: 0.75rem; color: var(--secondary-text);">${m.institution}</div>
              </div>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-main); margin-bottom: 0.5rem;"><strong>Expertise:</strong> ${m.expertise}</div>
            <div style="font-size: 0.85rem; color: var(--success); margin-bottom: 1.25rem;">★ Rating: ${m.rating}</div>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-outline book-session-btn" style="flex: 1; font-size: 0.85rem;">Book Session</button>
            <button class="btn btn-primary message-mentor-btn" style="flex: 1; font-size: 0.85rem;" data-id="${m.id}">Message</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('.book-session-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Guidance session slot requested successfully!');
    });
  });

  container.querySelectorAll('.message-mentor-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = recommendedMentors.find(x => String(x.id) === btn.dataset.id);
      onOpenMessage({ name: m.name, role: `${m.role} • ${m.institution}`, avatar: m.avatar });
    });
  });
}
