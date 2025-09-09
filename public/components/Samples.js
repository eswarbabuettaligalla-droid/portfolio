function Samples() {
  try {
    const samples = [
      {
        title: 'Personal Portfolio (this site)',
        description: 'A responsive portfolio showcasing projects, skills, and contact information. Built using React (UMD) and Tailwind for quick iteration.',
        link: '#',
      },
      {
        title: 'RELABTeams',
        description: 'A collaborative jobs & projects platform to connect students and recruiters with resume uploads and status workflows.',
        link: 'https://github.com/Sampreeth03/project',
      },
      {
        title: 'Invoice Chatbot (AI)',
        description: 'An NLP-driven assistant to extract and analyze invoice data and answer questions about vendor payments.',
        link: 'https://github.com/Srihesh/Invoice-Chatbot',
      }
    ];

    return (
      <section id="samples" className="section-padding bg-white dark:bg-slate-900" data-name="samples" data-file="components/Samples.js">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">Samples of Work</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-lg text-[var(--text-secondary)] mt-6 max-w-2xl mx-auto">Selected samples and links to live demos or repositories.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {samples.map((s, idx) => (
              <div key={idx} className="card p-6">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">{s.title}</h3>
                <p className="text-[var(--text-secondary)] mt-3">{s.description}</p>
                <div className="mt-4">
                  <a href={s.link} className="btn-secondary">View</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Samples component error:', error);
    return null;
  }
}
