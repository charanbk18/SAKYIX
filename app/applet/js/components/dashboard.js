/**
 * SAKYIX Dashboard Component
 * Main statistics cards, welcome banner, recent activities, recommended mentors, discussions.
 */

import { dashboardStats, currentUser, recentActivities, recommendedMentors, communityDiscussions } from '../data/mockData.js';

export function renderDashboard(container, onNavigate) {
  container.innerHTML = `
    <div class="dash">
    <div class="welcome-banner">
      <h1>Welcome back, ${currentUser.name}!</h1>
      <p>"Connect Students. Share Knowledge. Build Futures." You have 3 new connection requests and 2 upcoming guidance sessions today.</p>
      <div style="margin-top: 1.25rem; display: flex; gap: 12px;">
        <button class="btn btn-primary" style="width: auto; padding: 0.5rem 1rem;" id="banner-discover-btn">Discover Students</button>
        <button class="btn btn-outline" style="width: auto; padding: 0.5rem 1rem; color: white; border-color: rgba(255,255,255,0.3);" id="banner-mentor-btn">Find a Mentor</button>
      </div>
    </div>

    <div class="stats-grid">
      ${dashboardStats.map(stat => `
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-title">${stat.title}</span>
            <div class="stat-icon">
              ${getStatIconSvg(stat.icon)}
            </div>
          </div>
          <div class="stat-value">${stat.value}</div>
          <div class="stat-footer">
            <span>↑ ${stat.change}</span>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="dashboard-grid">
      <div>
        <div class="card">
          <div class="card-title">
            <span>Recent Activities</span>
            <button class="btn btn-outline" style="width: auto; padding: 0.25rem 0.75rem; font-size: 0.8rem;" id="view-all-activities">View All</button>
          </div>
          <div>
            ${recentActivities.map(act => `
              <div class="activity-item">
                <span class="badge ${act.type === 'success' ? 'badge-success' : ''}">Activity</span>
                <div style="flex: 1;">
                  <div style="font-size: 0.9rem; color: var(--text-main); font-weight: 500;">${act.text}</div>
                  <div style="font-size: 0.75rem; color: var(--secondary-text); margin-top: 2px;">${act.time}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <span>Latest Community Discussions</span>
            <button class="btn btn-outline" style="width: auto; padding: 0.25rem 0.75rem; font-size: 0.8rem;" id="view-all-discussions">Join Discussion</button>
          </div>
          <div>
            ${communityDiscussions.map(disc => `
              <div class="community-item" style="display: flex; justify-content: space-between; align-items: flex-start; padding: 1rem 0; border-bottom: 1px solid var(--border);">
                <div>
                  <h4 style="font-size: 0.95rem; font-weight: 600; color: var(--text-main); margin-bottom: 4px; cursor: pointer;" class="disc-title" data-id="${disc.id}">${disc.title}</h4>
                  <div style="font-size: 0.8rem; color: var(--secondary-text);">Started by <span style="color: var(--primary-blue); font-weight: 500;">${disc.author}</span> • ${disc.time}</div>
                </div>
                <div style="display: flex; gap: 12px; font-size: 0.8rem; color: var(--secondary-text); align-items: center; text-align: right;">
                  <div><strong style="color: var(--text-main);">${disc.replies}</strong> replies</div>
                  <div><strong style="color: var(--text-main);">${disc.upvotes}</strong> upvotes</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div>
        <div class="card">
          <div class="card-title">
            <span>Recommended Mentors</span>
            <button class="btn btn-outline" style="width: auto; padding: 0.25rem 0.75rem; font-size: 0.8rem;" id="view-all-mentors">View All</button>
          </div>
          <div>
            ${recommendedMentors.map(mentor => `
              <div class="mentor-item" style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid var(--border);">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <div class="user-avatar" style="width: 40px; height: 40px; font-size: 0.95rem;">${mentor.avatar}</div>
                  <div>
                    <div style="font-size: 0.9rem; font-weight: 600; color: var(--text-main);">${mentor.name}</div>
                    <div style="font-size: 0.75rem; color: var(--secondary-text);">${mentor.role} • ${mentor.institution}</div>
                    <div style="font-size: 0.75rem; color: var(--primary-blue); margin-top: 2px;">★ ${mentor.rating}</div>
                  </div>
                </div>
                <button class="btn btn-primary" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.8rem;">Connect</button>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card" style="background: linear-gradient(135deg, rgba(30, 92, 255, 0.05) 0%, rgba(16, 32, 68, 0.05) 100%); border-color: var(--primary-blue);">
          <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">AI Learning Assistant</h3>
          <p style="font-size: 0.85rem; color: var(--secondary-text); margin-bottom: 1rem;">Need instant study notes, research paper summaries, or clinical case breakdowns? Ask SAKYIX AI.</p>
          <button class="btn btn-primary" id="launch-ai-assistant">Launch Assistant</button>
        </div>
      </div>
    </div>
    </div>
  `;

  // Attach button click events
  const discoverBtn = container.querySelector('#banner-discover-btn');
  if (discoverBtn) discoverBtn.addEventListener('click', () => onNavigate('discover'));

  const mentorBtn = container.querySelector('#banner-mentor-btn');
  if (mentorBtn) mentorBtn.addEventListener('click', () => onNavigate('mentors'));

  const aiBtn = container.querySelector('#launch-ai-assistant');
  if (aiBtn) aiBtn.addEventListener('click', () => onNavigate('ai_assistant'));

  const actBtn = container.querySelector('#view-all-activities');
  if (actBtn) actBtn.addEventListener('click', () => onNavigate('notifications'));

  const discBtn = container.querySelector('#view-all-discussions');
  if (discBtn) discBtn.addEventListener('click', () => onNavigate('community'));

  const mentBtn = container.querySelector('#view-all-mentors');
  if (mentBtn) mentBtn.addEventListener('click', () => onNavigate('mentors'));
}

function getStatIconSvg(icon) {
  return '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>';
}
