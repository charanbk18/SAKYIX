/**
 * SAKYIX AI Learning Assistant Component
 */

import { escapeHtml } from '../utils/escapeHtml.js';

import { currentUser } from '../data/mockData.js';

export function renderAiAssistant(container) {
  container.innerHTML = `
    <div style="max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; height: calc(100vh - 140px);">
      <div style="margin-bottom: 1rem;">
        <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.25rem;">SAKYIX AI Learning Assistant</h1>
        <p style="font-size: 0.85rem; color: var(--secondary-text);">Get instant academic explanations, research paper summaries, and clinical case breakdowns.</p>
      </div>

      <div class="card" style="flex: 1; display: flex; flex-direction: column; overflow: hidden; padding: 1.25rem;">
        <div style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; padding-right: 4px;" id="ai-chat-history">
          <div style="display: flex; gap: 12px; align-items: flex-start;">
            <div class="user-avatar" style="width: 36px; height: 36px; background: var(--primary-blue); color: white; font-size: 0.85rem;">AI</div>
            <div style="background: var(--background); padding: 0.85rem 1rem; border-radius: 12px; max-width: 80%;">
              <p style="font-size: 0.9rem; color: var(--text-main); line-height: 1.5;">Hello ${currentUser.name}! I am your SAKYIX AI academic assistant. Ask me anything about medical diagnostics, algorithms, research methodology, or exam preparation.</p>
            </div>
          </div>
        </div>

        <div style="border-top: 1px solid var(--border); padding-top: 1rem; margin-top: 1rem; display: flex; gap: 10px;">
          <input type="text" class="form-control" id="ai-input" placeholder="Ask a study question or request a summary..." />
          <button class="btn btn-primary" id="ai-send-btn" style="width: auto; padding: 0 1.5rem;">Ask AI</button>
        </div>
      </div>
    </div>
  `;

  const input = container.querySelector('#ai-input');
  const sendBtn = container.querySelector('#ai-send-btn');
  const history = container.querySelector('#ai-chat-history');

  function handleAsk() {
    const q = input.value.trim();
    if (!q) return;

    // Append user query
    const userDiv = document.createElement('div');
    userDiv.style.cssText = 'display: flex; gap: 12px; align-items: flex-start; justify-content: flex-end;';
    userDiv.innerHTML = `
      <div style="background: var(--primary-blue); color: white; padding: 0.85rem 1rem; border-radius: 12px; max-width: 80%;">
        <p style="font-size: 0.9rem; line-height: 1.5;">${escapeHtml(q)}</p>
      </div>
    `;
    history.appendChild(userDiv);
    input.value = '';
    history.scrollTop = history.scrollHeight;

    // Simulate AI response
    setTimeout(() => {
      const aiDiv = document.createElement('div');
      aiDiv.style.cssText = 'display: flex; gap: 12px; align-items: flex-start;';
      aiDiv.innerHTML = `
        <div class="user-avatar" style="width: 36px; height: 36px; background: var(--primary-blue); color: white; font-size: 0.85rem;">AI</div>
        <div style="background: var(--background); padding: 0.85rem 1rem; border-radius: 12px; max-width: 80%;">
          <p style="font-size: 0.9rem; color: var(--text-main); line-height: 1.5;">That is an insightful question regarding "${escapeHtml(q)}". Based on current literature and clinical guidelines, key factors include differential diagnosis, standardized protocols, and multi-variable analysis. Let me know if you need specific reference papers or code snippets!</p>
        </div>
      `;
      history.appendChild(aiDiv);
      history.scrollTop = history.scrollHeight;
    }, 600);
  }

  if (sendBtn) sendBtn.addEventListener('click', handleAsk);
  if (input) {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleAsk();
    });
  }
}
