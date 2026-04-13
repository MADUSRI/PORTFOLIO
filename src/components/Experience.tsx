const experience = [
  {
    title: "R&D Engineer (Intern)",
    period: "Jan 2024 - Oct 2024",
    summary: "Built secure educational systems and real-time interaction capabilities with a focus on modular architecture.",
    bullets: [
      "Built a secure educational platform using MVC and REST APIs for efficient CRUD operations.",
      "Integrated WebSockets for real-time collaboration and optimized asynchronous workflows for cleaner architecture.",
      "Improved code reuse and maintainability while focusing on performance and system interoperability."
    ]
  },
  {
    title: "R&D Engineer (Full-Time)",
    period: "Oct 2024 - Present",
    summary: "Driving platform growth through deeper system design, scalability improvements, and technical ownership.",
    bullets: [
      "Expanded the platform with scalable modules and performance-driven engineering principles.",
      "Led improvements for asynchronous components to boost reliability, maintainability, and deployment readiness.",
      "Collaborated in an agile team through daily standups, pair programming, code reviews & sprint planning."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Experience</span>
          <h2>Hands-on engineering roles that shaped my technical and systems focus.</h2>
        </div>
        <div className="experience-grid">
          {experience.map((item) => (
            <article key={item.title} className="experience-card">
              <div className="experience-meta">
                <strong>{item.title}</strong>
                <span className="experience-badge">{item.period}</span>
              </div>
              <p>{item.summary}</p>
              <ul className="resume-list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
