/**
 * SAKYIX Messaging Component
 * Private & group chats, image/PDF sharing, voice messages, video calls, scheduling, block/report.
 */

import { messagesData } from '../data/mockData.js';

import { escapeHtml } from '../utils/escapeHtml.js';

export function renderMessaging(container, contact = null) {
  let activeChat = messagesData[0];
  if (contact) {
    activeChat = messagesData.find(c => c.recipientName === contact.name);
    if (!activeChat) {
      activeChat = {
        id: `chat-${contact.name}`, recipientName: contact.name, recipientRole: contact.role,
        avatar: contact.avatar, online: false, lastMessage: '', time: '', unreadCount: 0, messages: []
      };
      messagesData.unshift(activeChat);
    }
  }
  let activeTab = 'chats'; // 'chats', 'requests', 'schedule'

  function render() {
    container.innerHTML = `
      <div style="display: grid; grid-template-columns: 340px 1fr; gap: 1.5rem; height: calc(100vh - 140px);" class="split-layout chat-layout">
        <!-- Sidebar Conversation List -->
        <div class="card" style="display: flex; flex-direction: column; padding: 1rem; height: 100%; overflow: hidden;">
          <div style="display: flex; gap: 8px; margin-bottom: 1rem;">
            <button class="btn ${activeTab === 'chats' ? 'btn-primary' : 'btn-outline'}" data-maintab="chats" style="flex: 1; padding: 0.4rem; font-size: 0.8rem;">Chats</button>
            <button class="btn ${activeTab === 'requests' ? 'btn-primary' : 'btn-outline'}" data-maintab="requests" style="flex: 1; padding: 0.4rem; font-size: 0.8rem;">Requests</button>
            <button class="btn ${activeTab === 'schedule' ? 'btn-primary' : 'btn-outline'}" data-maintab="schedule" style="flex: 1; padding: 0.4rem; font-size: 0.8rem;">Sessions</button>
          </div>

          <div class="topnav-search" style="width: 100%; margin-bottom: 1rem;">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input type="text" placeholder="Search conversations..." style="font-size: 0.85rem;" />
          </div>

          <div style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 6px;">
            ${activeTab === 'chats' ? messagesData.map(chat => `
              <div class="chat-conv-item ${activeChat.id === chat.id ? 'active' : ''}" data-id="${chat.id}" style="display: flex; align-items: center; gap: 12px; padding: 0.75rem; border-radius: 8px; cursor: pointer; background: ${activeChat.id === chat.id ? 'rgba(30, 92, 255, 0.1)' : 'transparent'}; transition: background 0.2s;">
                <div style="position: relative;">
                  <div class="user-avatar" style="width: 40px; height: 40px; font-size: 0.9rem;">${chat.avatar}</div>
                  ${chat.online ? '<span style="position: absolute; bottom: 0; right: 0; width: 10px; height: 10px; background: #10B981; border: 2px solid var(--surface); border-radius: 50%;"></span>' : ''}
                </div>
                <div style="flex: 1; min-width: 0;">
                  <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <h4 style="font-size: 0.9rem; font-weight: 600; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${chat.recipientName}</h4>
                    <span style="font-size: 0.7rem; color: var(--secondary-text);">${chat.time}</span>
                  </div>
                  <p style="font-size: 0.8rem; color: var(--secondary-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px;">${escapeHtml(chat.lastMessage)}</p>
                </div>
                ${chat.unreadCount > 0 ? `<span class="badge" style="background: var(--primary-blue); color: white; padding: 2px 6px; font-size: 0.7rem;">${chat.unreadCount}</span>` : ''}
              </div>
            `).join('') : activeTab === 'requests' ? `
              <div style="padding: 1rem; text-align: center;">
                <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-main); margin-bottom: 0.5rem;">Dr. Rajesh Kumar</div>
                <p style="font-size: 0.8rem; color: var(--secondary-text); margin-bottom: 1rem;">Wants to connect as your mentor in Cardiology.</p>
                <div style="display: flex; gap: 8px;">
                  <button class="btn btn-primary" style="padding: 0.4rem; font-size: 0.8rem;" onclick="alert('Connection accepted!')">Accept</button>
                  <button class="btn btn-outline" style="padding: 0.4rem; font-size: 0.8rem;">Decline</button>
                </div>
              </div>
            ` : `
              <div style="padding: 1rem; text-align: center;">
                <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-main); margin-bottom: 0.5rem;">Guidance Session #4</div>
                <p style="font-size: 0.8rem; color: var(--secondary-text); margin-bottom: 0.75rem;">Today at 4:00 PM with Dr. Priya Nair</p>
                <button class="btn btn-primary" style="padding: 0.4rem; font-size: 0.8rem;" onclick="alert('Launching video consultation room...')">Join Video Call</button>
              </div>
            `}
          </div>
        </div>

        <!-- Active Chat Window -->
        <div class="card" style="display: flex; flex-direction: column; height: 100%; padding: 1.25rem;">
          <!-- Chat Header -->
          <div style="display: flex; align-items: center; justify-content: space-between; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
            <div style="display: flex; align-items: center; gap: 12px;">
              <img src="assets/logo.png" alt="Logo" style="width: 32px; height: 32px; object-fit: contain; border-radius: 6px;" />
              <div>
                <h3 style="font-size: 1rem; font-weight: 700; color: var(--text-main);">${activeChat.recipientName}</h3>
                <div style="font-size: 0.75rem; color: var(--secondary-text);">${activeChat.recipientRole}</div>
              </div>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="icon-btn" id="video-call-btn" title="Start Video Call">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="m23 7-7 5 7 5V7z"/><rect width="15" height="14" x="1" y="5" rx="2"/></svg>
              </button>
              <button class="icon-btn" id="schedule-session-btn" title="Schedule Guidance Session">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              </button>
              <button class="icon-btn" id="block-report-btn" title="Block or Report">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="4.93" x2="19.07" y1="4.93" y2="19.07"/></svg>
              </button>
            </div>
          </div>

          <!-- Messages History -->
          <div style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; padding: 1rem 0;" id="chat-messages-list">
            ${activeChat.messages.map(msg => `
              <div style="display: flex; justify-content: ${msg.sender === 'me' ? 'flex-end' : 'flex-start'};">
                <div style="max-width: 70%; background: ${msg.sender === 'me' ? 'var(--primary-blue)' : 'var(--background)'}; color: ${msg.sender === 'me' ? 'white' : 'var(--text-main)'}; padding: 0.75rem 1rem; border-radius: 12px; box-shadow: var(--card-shadow);">
                  <p style="font-size: 0.9rem; line-height: 1.4;">${escapeHtml(msg.text)}</p>
                  <div style="font-size: 0.7rem; opacity: 0.8; text-align: right; margin-top: 4px;">${msg.time}</div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Attachment & Input Toolbar -->
          <div style="border-top: 1px solid var(--border); padding-top: 1rem; display: flex; flex-direction: column; gap: 8px;">
            <div style="display: flex; gap: 8px; align-items: center;">
              <button class="btn btn-outline" id="attach-img-btn" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.75rem;">📷 Share Image</button>
              <button class="btn btn-outline" id="attach-pdf-btn" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.75rem;">📎 Share Study PDF</button>
              <button class="btn btn-outline" id="voice-msg-btn" style="width: auto; padding: 0.35rem 0.75rem; font-size: 0.75rem;">🎙️ Voice Message</button>
            </div>
            <div style="display: flex; gap: 10px;">
              <input type="text" class="form-control" id="private-msg-input" placeholder="Type a message or share notes..." />
              <button class="btn btn-primary" id="send-private-btn" style="width: auto; padding: 0 1.5rem;">Send</button>
            </div>
          </div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function attachEvents() {
    container.querySelectorAll('[data-maintab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-maintab');
        render();
      });
    });

    container.querySelectorAll('.chat-conv-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.getAttribute('data-id');
        const found = messagesData.find(c => c.id === id);
        if (found) {
          activeChat = found;
          render();
        }
      });
    });

    const sendBtn = container.querySelector('#send-private-btn');
    const input = container.querySelector('#private-msg-input');
    const list = container.querySelector('#chat-messages-list');

    function send() {
      const text = input.value.trim();
      if (!text) return;

      activeChat.messages.push({ sender: 'me', text, time: 'Just now' });
      activeChat.lastMessage = text;
      input.value = '';
      render();
    }

    if (sendBtn) sendBtn.addEventListener('click', send);
    if (input) {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') send();
      });
    }

    const videoBtn = container.querySelector('#video-call-btn');
    if (videoBtn) {
      videoBtn.addEventListener('click', () => {
        alert('Starting SAKYIX secure video consultation with ' + activeChat.recipientName + '...');
      });
    }

    const scheduleBtn = container.querySelector('#schedule-session-btn');
    if (scheduleBtn) {
      scheduleBtn.addEventListener('click', () => {
        alert('Guidance session requested with ' + activeChat.recipientName + '. Calendar invitation sent.');
      });
    }

    const blockBtn = container.querySelector('#block-report-btn');
    if (blockBtn) {
      blockBtn.addEventListener('click', () => {
        if (confirm('Do you want to report or block this user?')) {
          alert('User reported. Safety team will review.');
        }
      });
    }

    const imgBtn = container.querySelector('#attach-img-btn');
    if (imgBtn) {
      imgBtn.addEventListener('click', () => {
        activeChat.messages.push({ sender: 'me', text: '[Shared Image: clinical_case_study.png]', time: 'Just now' });
        render();
      });
    }

    const pdfBtn = container.querySelector('#attach-pdf-btn');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        activeChat.messages.push({ sender: 'me', text: '[Shared Study Material PDF: high_yield_notes.pdf]', time: 'Just now' });
        render();
      });
    }

    const voiceBtn = container.querySelector('#voice-msg-btn');
    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        activeChat.messages.push({ sender: 'me', text: '🎙️ [Voice Message - 0:24]', time: 'Just now' });
        render();
      });
    }
  }

  render();
}
