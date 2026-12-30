/**
 * SAKYIX Discover Students Component
 * Filters: college, course, department, education level, academic year, location, skills, entrance exams.
 * Student profile cards with photo, verified badge, skills, bio, Connect, Message, View Profile.
 */

import { studentsList, collegeList, coursesList, departmentsList, educationLevels, academicYears, stateList } from '../data/mockData.js';

import { escapeHtml } from '../utils/escapeHtml.js';

export function renderDiscover(container, onViewProfile, onOpenMessage, preset = {}) {
  const filterIds = ['college', 'course', 'dept', 'edu', 'year', 'location'];
  let selected = { college: preset.college || '' };
  const query = (preset.query || '').toLowerCase();

  function matches(s) {
    if (selected.college && s.college !== selected.college) return false;
    if (selected.course && s.course !== selected.course) return false;
    if (selected.dept && s.department !== selected.dept) return false;
    if (selected.edu && s.educationLevel !== selected.edu) return false;
    if (selected.year && !s.year.includes(selected.year)) return false;
    if (selected.location && !s.location.includes(selected.location)) return false;
    if (query && ![s.name, s.college, s.course, s.department, ...s.skills].join(' ').toLowerCase().includes(query)) return false;
    return true;
  }

  let filteredStudents = studentsList.filter(matches);

  function render() {
    container.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <h1 style="font-size: 1.75rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">Discover Students & Peers</h1>
        <p style="font-size: 0.95rem; color: var(--secondary-text);">Connect with verified students across top medical, engineering, and research institutions.</p>
      </div>

      <!-- Filters Bar -->
      <div class="card" style="margin-bottom: 2rem; padding: 1.25rem;">
        <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-main); margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
          <span>Filter Student Network</span>
          <button id="reset-filters" style="background: none; border: none; color: var(--primary-blue); font-size: 0.85rem; cursor: pointer; font-weight: 600;">Reset Filters</button>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
          <div>
            <label class="form-label">College / University</label>
            <select class="form-control" id="filter-college">
              <option value="">All Colleges</option>
              ${collegeList.map(c => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Course / Program</label>
            <select class="form-control" id="filter-course">
              <option value="">All Courses</option>
              ${coursesList.map(co => `<option value="${co}">${co}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Department</label>
            <select class="form-control" id="filter-dept">
              <option value="">All Departments</option>
              ${departmentsList.map(d => `<option value="${d}">${d}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Education Level</label>
            <select class="form-control" id="filter-edu">
              <option value="">All Levels</option>
              ${educationLevels.map(el => `<option value="${el}">${el}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">Academic Year</label>
            <select class="form-control" id="filter-year">
              <option value="">All Years</option>
              ${academicYears.map(ay => `<option value="${ay}">${ay}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label">State / Location</label>
            <select class="form-control" id="filter-location">
              <option value="">All Locations</option>
              ${stateList.map(st => `<option value="${st}">${st}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <!-- Results Count -->
      <div style="font-size: 0.9rem; font-weight: 600; color: var(--secondary-text); margin-bottom: 1.25rem;">
        Showing <span style="color: var(--text-main);">${filteredStudents.length}</span> verified student profiles${query ? ` matching "${escapeHtml(preset.query)}"` : ''}
      ${filteredStudents.length === 0 ? '<div style="margin-top: 0.5rem; font-weight: 400;">No students match yet. Use Reset Filters or try another search.</div>' : ''}
      </div>

      <!-- Student Cards Grid -->
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr)); gap: 1.5rem;" id="students-grid">
        ${filteredStudents.map(student => `
          <div class="card" style="display: flex; flex-direction: column; justify-content: space-between; transition: transform 0.2s ease, box-shadow 0.2s ease;">
            <div>
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 1rem;">
                <div class="user-avatar" style="width: 50px; height: 50px; font-size: 1.2rem; background: ${student.avatarColor || 'var(--primary-blue)'};">${student.avatarText}</div>
                <div>
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main);">${student.name}</h3>
                    ${student.verified ? '<span title="Verified Student" style="color: #10B981; display: inline-flex;"><svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg></span>' : ''}
                  </div>
                  <div style="font-size: 0.8rem; color: var(--primary-blue); font-weight: 500;">${student.college}</div>
                  <div style="font-size: 0.75rem; color: var(--secondary-text);">${student.course} • ${student.year}</div>
                </div>
              </div>

              <p style="font-size: 0.85rem; color: var(--secondary-text); margin-bottom: 1rem; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                ${student.bio}
              </p>

              <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 1.25rem;">
                ${student.skills.slice(0, 3).map(skill => `<span class="badge">${skill}</span>`).join('')}
                ${student.skills.length > 3 ? `<span class="badge" style="background: var(--border); color: var(--secondary-text);">+${student.skills.length - 3}</span>` : ''}
              </div>
            </div>

            <div style="display: flex; gap: 8px; border-top: 1px solid var(--border); padding-top: 1rem;">
              <button class="btn btn-outline view-profile-btn" data-id="${student.id}" style="flex: 1; padding: 0.5rem; font-size: 0.8rem;">View Profile</button>
              <button class="btn btn-primary connect-btn" data-id="${student.id}" style="flex: 1; padding: 0.5rem; font-size: 0.8rem;">Connect</button>
              <button class="btn btn-outline message-btn" data-id="${student.id}" title="Send Message" style="padding: 0.5rem; font-size: 0.8rem;">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    filterIds.forEach(k => {
      const el = container.querySelector(`#filter-${k}`);
      const value = selected[k] || '';
      if (value && ![...el.options].some(o => o.value === value)) el.add(new Option(value, value));
      el.value = value;
    });

    attachEvents();
  }

  function attachEvents() {
    const filterCollege = container.querySelector('#filter-college');
    const filterCourse = container.querySelector('#filter-course');
    const filterDept = container.querySelector('#filter-dept');
    const filterEdu = container.querySelector('#filter-edu');
    const filterYear = container.querySelector('#filter-year');
    const filterLocation = container.querySelector('#filter-location');
    const resetBtn = container.querySelector('#reset-filters');

    function applyFilters() {
      filterIds.forEach(k => { selected[k] = container.querySelector(`#filter-${k}`).value; });
      filteredStudents = studentsList.filter(matches);
      render();
    }

    if (filterCollege) filterCollege.addEventListener('change', applyFilters);
    if (filterCourse) filterCourse.addEventListener('change', applyFilters);
    if (filterDept) filterDept.addEventListener('change', applyFilters);
    if (filterEdu) filterEdu.addEventListener('change', applyFilters);
    if (filterYear) filterYear.addEventListener('change', applyFilters);
    if (filterLocation) filterLocation.addEventListener('change', applyFilters);

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        selected = {};
        filteredStudents = studentsList.filter(matches);
        render();
      });
    }

    container.querySelectorAll('.view-profile-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        onViewProfile(id);
      });
    });

    container.querySelectorAll('.connect-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.textContent = 'Requested';
        btn.style.background = 'var(--success)';
        btn.disabled = true;
      });
    });

    container.querySelectorAll('.message-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        onOpenMessage(id);
      });
    });
  }

  render();
}
