/**
 * SAKYIX Student Profile Details Component
 * Displays personal info, education background, certificates, projects, entrance exams, and verification status.
 */

import { currentUser, studentsList } from '../data/mockData.js';

import { getProfile, saveProfile, readPhoto } from '../data/profileStore.js';

export function renderProfileDetails(container, studentId = 'currentUser', onBack) {
  let student = currentUser;
  if (studentId !== 'currentUser') {
    const found = studentsList.find(s => s.id === studentId);
    if (found) student = found;
  }

  const own = student === currentUser;

  container.innerHTML = `
    <div style="max-width: 900px; margin: 0 auto;">
      <div style="margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: space-between;">
        <button class="btn btn-outline" id="back-btn" style="width: auto; padding: 0.5rem 1rem; font-size: 0.85rem;">← Back</button>
        <span class="badge badge-success" style="font-size: 0.85rem; padding: 0.35rem 0.75rem;">Verified SAKYIX Scholar</span>
      </div>

      <!-- Header Card -->
      <div class="card profile-header" style="display: flex; align-items: center; gap: 24px; margin-bottom: 1.5rem;">
        <div class="user-avatar" style="width: 88px; height: 88px; font-size: 2rem; background: ${student.avatarColor || 'var(--primary-blue)'};">${student.avatarText}</div>
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <h1 style="font-size: 1.75rem; font-weight: 800; color: var(--text-main);">${student.name}</h1>
            ${student.verified ? '<span title="Verified" style="color: #10B981;"><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></span>' : ''}
          </div>
          <div style="font-size: 1.05rem; color: var(--primary-blue); font-weight: 600; margin-top: 2px;">${student.role} • ${student.college}</div>
          <div style="font-size: 0.9rem; color: var(--secondary-text); margin-top: 4px;">${student.location} • ${student.email}</div>
        </div>
        <div style="display: flex; gap: 10px;">
          ${own ? '<button class="btn btn-primary" id="edit-profile-btn" style="width: auto;">Edit Profile</button>' : `<button class="btn btn-primary" id="profile-connect-btn" style="width: auto; padding: 0.55rem 1.25rem;">Connect</button>
          <button class="btn btn-outline" id="profile-msg-btn" style="width: auto; padding: 0.55rem 1.25rem;">Message</button>`}
        </div>
      </div>

      ${own ? `
        <div class="card edit-profile" id="edit-panel" hidden>
          <label class="form-label" for="edit-name">Name</label>
          <input class="form-control" id="edit-name" maxlength="40" />
          <label class="form-label" for="edit-photo">Photo</label>
          <input class="form-control" id="edit-photo" type="file" accept="image/*" />
          <div id="edit-error" role="alert"></div>
          <div class="edit-actions">
            <button class="btn btn-primary" id="save-profile">Save changes</button>
            <button class="btn btn-outline" id="remove-photo">Remove photo</button>
          </div>
        </div>` : ''}

      <!-- About & Bio -->
      <div class="card" style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.75rem;">About Me</h3>
        <p style="font-size: 0.95rem; color: var(--secondary-text); line-height: 1.6;">${student.bio}</p>
      </div>

      <!-- Educational Background & Academic Details -->
      <div class="card" style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;">Educational Background & Academic Details</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem;">
          <div>
            <div style="font-size: 0.8rem; color: var(--secondary-text);">College / University</div>
            <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${student.college}</div>
          </div>
          <div>
            <div style="font-size: 0.8rem; color: var(--secondary-text);">Education Level</div>
            <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${student.educationLevel || 'Undergraduate'}</div>
          </div>
          <div>
            <div style="font-size: 0.8rem; color: var(--secondary-text);">Course & Specialisation</div>
            <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${student.course} (${student.department})</div>
          </div>
          <div>
            <div style="font-size: 0.8rem; color: var(--secondary-text);">Semester & Academic Year</div>
            <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-main); margin-top: 2px;">${student.semester || 'Semester 8'} • ${student.year}</div>
          </div>
        </div>
      </div>

      <!-- Entrance Exam Details -->
      ${student.entranceExams && student.entranceExams.length > 0 ? `
        <div class="card" style="margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.75rem;">Entrance Examination Scores & Ranks</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${student.entranceExams.map(exam => `<span class="badge" style="font-size: 0.9rem; padding: 0.35rem 0.75rem; background: rgba(30, 92, 255, 0.1); color: var(--primary-blue); font-weight: 600;">${exam}</span>`).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Skills & Achievements -->
      <div class="card" style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.75rem;">Skills & Technical Competencies</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 1rem;">
          ${student.skills.map(skill => `<span class="badge" style="font-size: 0.85rem; padding: 0.35rem 0.75rem;">${skill}</span>`).join('')}
        </div>
      </div>

      <!-- Career & Research Interests -->
      <div class="card" style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;">Career Goals & Research Interests</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
          <div>
            <div style="font-size: 0.85rem; color: var(--secondary-text); font-weight: 600; margin-bottom: 4px;">Career Ambition</div>
            <div style="font-size: 0.95rem; color: var(--text-main);">${student.careerGoals || 'Not specified'}</div>
          </div>
          <div>
            <div style="font-size: 0.85rem; color: var(--secondary-text); font-weight: 600; margin-bottom: 4px;">Research Interests</div>
            <div style="font-size: 0.95rem; color: var(--text-main);">${student.researchInterests ? student.researchInterests.join(', ') : 'None'}</div>
          </div>
        </div>
      </div>

      <!-- Projects & Internships -->
      ${student.projects && student.projects.length > 0 ? `
        <div class="card" style="margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;">Projects & Internships</h3>
          <div>
            ${student.projects.map(proj => `
              <div style="padding: 0.75rem 0; border-bottom: 1px solid var(--border);">
                <div style="font-weight: 600; color: var(--text-main); font-size: 0.95rem;">${proj.title}</div>
                <div style="font-size: 0.85rem; color: var(--secondary-text); margin-top: 2px;">${proj.desc}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Guidance Subjects -->
      ${student.guidanceSubjects && student.guidanceSubjects.length > 0 ? `
        <div class="card" style="margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.75rem;">Subjects Available to Guide Others</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${student.guidanceSubjects.map(sub => `<span class="badge badge-success" style="font-size: 0.85rem; padding: 0.35rem 0.75rem;">${sub}</span>`).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Certificates -->
      ${student.certificates && student.certificates.length > 0 ? `
        <div class="card" style="margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.75rem;">Certificates & Licenses</h3>
          <ul style="padding-left: 20px; font-size: 0.9rem; color: var(--secondary-text);">
            ${student.certificates.map(cert => `<li style="margin-bottom: 4px; color: var(--text-main);">${cert}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <!-- Student Verification System Badge -->
      <div class="card" style="background: rgba(16, 185, 129, 0.05); border-color: #10B981; display: flex; align-items: center; gap: 16px;">
        <div style="width: 48px; height: 48px; border-radius: 50%; background: #10B981; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">✓</div>
        <div>
          <h4 style="font-size: 1rem; font-weight: 700; color: var(--text-main);">SAKYIX Institutional Verification System</h4>
          <p style="font-size: 0.85rem; color: var(--secondary-text); margin-top: 2px;">This profile is officially verified against university enrollment databases and institutional email credentials.</p>
        </div>
      </div>
    </div>
  `;

  if (own) {
    const panel = container.querySelector('#edit-panel');
    const nameInput = container.querySelector('#edit-name');
    const redraw = () => renderProfileDetails(container, studentId, onBack);
    container.querySelector('#edit-profile-btn').addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      nameInput.value = getProfile().name;
    });
    container.querySelector('#save-profile').addEventListener('click', async () => {
      const name = nameInput.value.trim();
      const file = container.querySelector('#edit-photo').files[0];
      const error = container.querySelector('#edit-error');
      if (!name) { error.textContent = 'Enter a name.'; return; }
      try {
        saveProfile(file ? { name, photo: await readPhoto(file) } : { name });
        redraw();
      } catch (e) {
        error.textContent = 'That file could not be read. Choose a JPG or PNG photo.';
      }
    });
    container.querySelector('#remove-photo').addEventListener('click', () => { saveProfile({ photo: '' }); redraw(); });
  }

  const backBtn = container.querySelector('#back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', onBack);
  }

  const connectBtn = container.querySelector('#profile-connect-btn');
  if (connectBtn) {
    connectBtn.addEventListener('click', () => {
      connectBtn.textContent = 'Connection Request Sent';
      connectBtn.disabled = true;
    });
  }
}
