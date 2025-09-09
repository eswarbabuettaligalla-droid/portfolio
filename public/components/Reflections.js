function Reflections() {
  try {
    return (
      <section id="reflections" className="section-padding bg-gray-50 dark:bg-slate-800" data-name="reflections" data-file="components/Reflections.js">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4">Reflections & Personal Statement</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-lg text-[var(--text-secondary)] mt-6 max-w-2xl mx-auto">
              A brief personal statement and reflection on learning, goals, and what I value in software engineering.
            </p>
          </div>

          <div className="card p-8">
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              I am a curious and disciplined Computer Science student who enjoys tackling difficult algorithmic problems and building practical software.
              I believe in writing clean, testable code, and I value collaboration, continuous learning, and mentorship. My current goals include deepening my
              understanding of distributed systems, improving system design skills, and contributing to open-source projects that have real-world impact.
            </p>

            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mt-6">
              Outside of coding, I enjoy reading about new technologies, participating in hackathons, and mentoring juniors to help them grow.
            </p>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Reflections component error:', error);
    return null;
  }
}
