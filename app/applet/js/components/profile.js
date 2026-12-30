/**
 * SAKYIX Profile Component
 * Student profile summary and settings.
 */

import { currentUser } from '../data/mockData.js';

export function renderProfile(container) {
  container.innerHTML = `
    <div class="card" style="max-width: 800px; margin: 0 auto;">
      <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1.5rem;">
        <div class="user-avatar" style="width: 80px; height: 80px; font-size: 2rem;">${currentUser.avatarText}</div>
        <div>
          <h2 style="font-size: 1.5rem; font-weight: 700; color: var(--text-main);">${currentUser.name}</h2>
          <div style="font-size: 0.9rem; color: var(--primary-blue); font-weight: 500;">${currentUser.role} • ${currentUser.college}</div>
          <div style="font-size: 0.85rem; color: var(--secondary-text); margin-top: 4px;">${currentUser.email}</div>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.1rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.5rem;">About Me</h3>
        <p style="font-size: 0.95rem; color: var(--secondary-text); line-height: 1.5;">${currentUser.bio}</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 2rem;">
        <div>
          <div style="font-size: 0.85rem; color: var(--secondary-text);">Course & Department</div>
          <div style="font-size: 1rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${currentUser.course} (${currentUser.department})</div>
        </div>
        <div>
          <div style="font-size: 0.85rem; color: var(--secondary-text);">Academic Year</div>
          <div style="font-size: 1rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${currentUser.year}</div>
        </div>
        <div>
          <div style="font-size: 0.85rem; color: var(--secondary-text);">Connections</div>
          <div style="font-size: 1rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${currentUser.connections} connected peers</div>
        </div>
        <div>
          <div style="font-size: 0.85rem; color: var(--secondary-text);">Saved Profiles</div>
          <div style="font-size: 1rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${currentUser.savedProfiles} bookmarks</div>
        </div>
      </div>

      <button class="btn btn-primary" style="width: auto; padding: 0.5rem 1.5rem;" onclick="alert('Profile edit mode enabled!')">Edit Profile</button>
    </div>
  `;
}
