/**
 * SAKYIX Top Colleges Component
 */

export function renderColleges(container, onViewStudents) {
  const colleges = [
    { name: 'AIIMS New Delhi', type: 'Medical & Research', students: '4,200', rating: '4.9 ★', desc: 'Premier medical institute of India renowned for healthcare excellence and research.' },
    { name: 'IIT Bombay', type: 'Engineering & Technology', students: '11,500', rating: '4.9 ★', desc: 'Leading engineering institution fostering technological innovation and startup culture.' },
    { name: 'IIT Delhi', type: 'Engineering & Technology', students: '10,800', rating: '4.8 ★', desc: 'World-class academic environment for computer science, AI, and core engineering.' },
    { name: 'CMC Vellore', type: 'Medical & Healthcare', students: '3,100', rating: '4.9 ★', desc: 'Renowned Christian Medical College providing top-tier patient care and medical training.' },
    { name: 'IIT Madras', type: 'Engineering & Research', students: '12,000', rating: '4.9 ★', desc: 'Ranked #1 Engineering Institute in India with robust incubation cell.' },
    { name: 'BITS Pilani', type: 'Science & Engineering', students: '9,500', rating: '4.8 ★', desc: 'Prestigious private university known for rigorous academics and industry practice school.' }
  ];

  container.innerHTML = `
    <div style="margin-bottom: 2rem;">
      <h1 style="font-size: 1.75rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">Top Colleges & Universities</h1>
      <p style="font-size: 0.95rem; color: var(--secondary-text);">Explore premier institutions and connect with students across campuses.</p>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr)); gap: 1.5rem;">
      ${colleges.map(c => `
        <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
              <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--text-main);">${c.name}</h3>
              <span class="badge" style="background: rgba(30, 92, 255, 0.1); color: var(--primary-blue);">${c.rating}</span>
            </div>
            <div style="font-size: 0.85rem; font-weight: 600; color: var(--primary-blue); margin-bottom: 0.5rem;">${c.type} • ${c.students} Students</div>
            <p style="font-size: 0.85rem; color: var(--secondary-text); line-height: 1.4; margin-bottom: 1.5rem;">${c.desc}</p>
          </div>
          <button class="btn btn-outline view-college-students" data-college="${c.name}" style="width: 100%; font-size: 0.85rem;">View Students (${c.name})</button>
        </div>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('.view-college-students').forEach(btn => {
    btn.addEventListener('click', () => {
      onViewStudents(btn.dataset.college);
    });
  });
}
