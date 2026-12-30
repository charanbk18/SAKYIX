/**
 * SAKYIX Communities Component
 * Medical Hub, Engineering Hub, University Hub, Study Hub with channels and discussion threads.
 */

import { communityHubs, currentUser } from '../data/mockData.js';

import { escapeHtml } from '../utils/escapeHtml.js';

export function renderCommunities(container, initialTab = 'medical') {
  let activeTab = initialTab;
  let activeChannel = communityHubs[initialTab][0];

  function render() {
    const channels = communityHubs[activeTab] || [];

    container.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <h1 style="font-size: 1.75rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">Student Community Hubs</h1>
        <p style="font-size: 0.95rem; color: var(--secondary-text);">Collaborate, share notes, solve doubts, and discuss academic topics with peers.</p>
      </div>

      <!-- Hub Category Tabs -->
      <div style="display: flex; gap: 8px; margin-bottom: 1.5rem; overflow-x: auto; padding-bottom: 4px;">
        <button class="btn ${activeTab === 'medical' ? 'btn-primary' : 'btn-outline'}" data-tab="medical" style="width: auto; padding: 0.5rem 1.25rem;">Medical Hub</button>
        <button class="btn ${activeTab === 'engineering' ? 'btn-primary' : 'btn-outline'}" data-tab="engineering" style="width: auto; padding: 0.5rem 1.25rem;">Engineering Hub</button>
        <button class="btn ${activeTab === 'university' ? 'btn-primary' : 'btn-outline'}" data-tab="university" style="width: auto; padding: 0.5rem 1.25rem;">University Hub</button>
        <button class="btn ${activeTab === 'study' ? 'btn-primary' : 'btn-outline'}" data-tab="study" style="width: auto; padding: 0.5rem 1.25rem;">Study Hub</button>
      </div>

      <div style="display: grid; grid-template-columns: 300px 1fr; gap: 1.5rem;" class="split-layout">
        <!-- Channels Sidebar -->
        <div class="card" style="padding: 1rem; height: fit-content;">
          <h3 style="font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em;">Channels</h3>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            ${channels.map(ch => `
              <div class="channel-item ${activeChannel.id === ch.id ? 'active' : ''}" data-id="${ch.id}" style="padding: 0.75rem; border-radius: 8px; cursor: pointer; transition: background 0.2s; background: ${activeChannel.id === ch.id ? 'rgba(30, 92, 255, 0.1)' : 'transparent'}; color: ${activeChannel.id === ch.id ? 'var(--primary-blue)' : 'var(--text-main)'};">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-weight: 600; font-size: 0.9rem;"># ${ch.name}</span>
                  ${ch.unread > 0 ? `<span class="badge" style="background: var(--primary-blue); color: white; padding: 2px 6px; font-size: 0.7rem;">${ch.unread}</span>` : ''}
                </div>
                <div style="font-size: 0.75rem; color: var(--secondary-text); margin-top: 2px;">${ch.members.toLocaleString()} members</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Active Channel Discussion Feed -->
        <div class="card" style="display: flex; flex-direction: column; height: 600px;">
          <div style="padding-bottom: 1rem; border-bottom: 1px solid var(--border); margin-bottom: 1rem;">
            <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main);"># ${activeChannel.name}</h2>
            <p style="font-size: 0.85rem; color: var(--secondary-text); margin-top: 2px;">${activeChannel.desc}</p>
          </div>

          <div style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; padding-right: 4px;" id="channel-messages">
            <div style="display: flex; gap: 12px; align-items: flex-start;">
              <div class="user-avatar" style="width: 36px; height: 36px; font-size: 0.85rem;">SR</div>
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="font-weight: 600; font-size: 0.9rem; color: var(--text-main);">Dr. Sneha Roy</span>
                  <span style="font-size: 0.75rem; color: var(--secondary-text);">2 hours ago</span>
                </div>
                <p style="font-size: 0.9rem; color: var(--text-main); margin-top: 4px; line-height: 1.4;">Has anyone compiled the latest high-yield pharmacology notes for the upcoming semester exams?</p>
              </div>
            </div>

            <div style="display: flex; gap: 12px; align-items: flex-start;">
              <div class="user-avatar" style="width: 36px; height: 36px; font-size: 0.85rem; background: #10B981;">KV</div>
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="font-weight: 600; font-size: 0.9rem; color: var(--text-main);">Karan Verma</span>
                  <span style="font-size: 0.75rem; color: var(--secondary-text);">1 hour ago</span>
                </div>
                <p style="font-size: 0.9rem; color: var(--text-main); margin-top: 4px; line-height: 1.4;">Yes! I uploaded a comprehensive summary PDF to the study resources channel. Check it out.</p>
              </div>
            </div>
          </div>

          <!-- Message Input Box -->
          <div style="border-top: 1px solid var(--border); padding-top: 1rem; margin-top: 1rem; display: flex; gap: 10px;">
            <input type="text" class="form-control" id="chat-input" placeholder="Message #${activeChannel.name}..." />
            <button class="btn btn-primary" id="send-msg-btn" style="width: auto; padding: 0 1.5rem;">Send</button>
          </div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function attachEvents() {
    container.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-tab');
        activeChannel = communityHubs[activeTab][0];
        render();
      });
    });

    container.querySelectorAll('.channel-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.getAttribute('data-id');
        const channels = communityHubs[activeTab];
        const found = channels.find(c => c.id === id);
        if (found) {
          activeChannel = found;
          render();
        }
      });
    });

    const sendBtn = container.querySelector('#send-msg-btn');
    const input = container.querySelector('#chat-input');
    const msgContainer = container.querySelector('#channel-messages');

    function send() {
      const text = input.value.trim();
      if (!text) return;

      const div = document.createElement('div');
      div.style.cssText = 'display: flex; gap: 12px; align-items: flex-start;';
      div.innerHTML = `
        <div class="user-avatar" style="width: 36px; height: 36px; font-size: 0.85rem; background: var(--primary-blue);">${currentUser.avatarText}</div>
        <div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-weight: 600; font-size: 0.9rem; color: var(--text-main);">${currentUser.name}</span>
            <span style="font-size: 0.75rem; color: var(--secondary-text);">Just now</span>
          </div>
          <p style="font-size: 0.9rem; color: var(--text-main); margin-top: 4px; line-height: 1.4;">${escapeHtml(text)}</p>
        </div>
      `;
      msgContainer.appendChild(div);
      input.value = '';
      msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    if (sendBtn) sendBtn.addEventListener('click', send);
    if (input) {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') send();
      });
    }
  }

  render();
}
