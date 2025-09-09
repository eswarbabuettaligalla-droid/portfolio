function Extracurricular() {
  try {
    const activities = [
      { title: 'Coding Club Lead', org: 'IIIT Sri City', year: '2024', desc: 'Organized coding workshops and peer programming sessions.' },
      { title: 'Hackathons', org: 'Various', year: '2023-2025', desc: 'Participated and placed in multiple college and online hackathons.' },
      { title: 'Volunteer Tutor', org: 'Local NGO', year: '2022-2024', desc: 'Tutored underprivileged students in basic programming and math.' }
    ];

    return (
      <section id="extracurricular" className="section-padding bg-gray-50 dark:bg-slate-800" data-name="extracurricular" data-file="components/Extracurricular.js">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">Extracurricular & Volunteering</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-lg text-[var(--text-secondary)] mt-6 max-w-2xl mx-auto">Activities that show leadership, teaching, and community involvement.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {activities.map((a, idx) => (
              <div key={idx} className="card p-6">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">{a.title}</h3>
                <p className="text-[var(--text-secondary)] mt-2">{a.org} • {a.year}</p>
                <p className="text-[var(--text-secondary)] mt-4">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Extracurricular component error:', error);
    return null;
  }
}
