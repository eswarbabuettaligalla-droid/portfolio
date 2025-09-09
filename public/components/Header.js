function Header() {
  try {
    const sections = [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'education', label: 'Education' },
      { id: 'achievements', label: 'Achievements' },
      { id: 'reflections', label: 'Reflections' },
      { id: 'samples', label: 'Samples' },
      { id: 'extracurricular', label: 'Activities' },
      { id: 'references', label: 'Resume & References' },
      { id: 'contact', label: 'Contact' }
    ];

    const scrollToSection = (sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerHeight = 80;
        const elementPosition = element.offsetTop - headerHeight;
        window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      }
    };

    return (
  <header className="fixed top-0 w-full bg-[rgba(2,6,23,0.75)] backdrop-blur-sm z-50 border-b border-[var(--border-color)]" data-name="header" data-file="components/Header.js">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between" style={{minHeight: '66px'}}>
          

          <div className="flex items-center space-x-4 justify-center w-full">

            <div className="flex items-center space-x-2 whitespace-nowrap overflow-hidden">
              {sections.map(s => (
                <button key={s.id} onClick={() => scrollToSection(s.id)} className="px-2 py-1 text-sm rounded-md hover:bg-gray-700 text-white transition-colors truncate">{s.label}</button>
              ))}
            </div>
            <div className="hidden md:flex items-center space-x-3">
              <a href="mailto:eswarbabuettaligalla@gmail.com" className="flex items-center space-x-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
                <div className="icon-mail text-lg"></div>
              </a>
              <a href="https://www.linkedin.com/in/eswar-babu-ettaligalla-1b4406382/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
                <div className="icon-linkedin text-lg"></div>
              </a>
              <a href="https://github.com/EswarbabuEttaligalla" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
                <div className="icon-github text-lg"></div>
              </a>
              <a href="tel:+919063980608" className="flex items-center space-x-1 text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">
                <div className="icon-phone text-lg"></div>
              </a>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}
