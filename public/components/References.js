function References() {
  try {
    const refs = [
      { name: 'Dr. A. Mentor', title: 'Professor, IIIT Sri City', contact: 'bheemappa@iiit.ac.in' },
      { name: 'S. Colleague', title: 'Product Manager, RELABTeams', contact: 'eswar.e1433@gmaile.com' }
    ];

    return (
      <section id="references" className="section-padding bg-white dark:bg-slate-900" data-name="references" data-file="components/References.js">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">Resume & References</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-lg text-[var(--text-secondary)] mt-6 max-w-2xl mx-auto">Download resume or view professional references.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="card p-6">
              <h3 className="text-xl font-bold text-[var(--text-primary)]">Resume</h3>
              <p className="text-[var(--text-secondary)] mt-3">You can download my resume below.</p>
              <div className="mt-4">
                <a href="/trickle/assets/resume.pdf" target="_blank" rel="noopener" className="btn-primary">Download Resume (PDF)</a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">References</h3>
              <div className="space-y-4">
                {refs.map((r, idx) => (
                  <div key={idx} className="card p-4">
                    <h4 className="font-semibold text-[var(--text-primary)]">{r.name}</h4>
                    <p className="text-[var(--text-secondary)]">{r.title}</p>
                    <p className="text-[var(--text-secondary)] mt-2">Contact: {r.contact}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('References component error:', error);
    return null;
  }
}
