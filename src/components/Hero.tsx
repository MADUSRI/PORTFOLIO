const heroHighlights = [
  "React.js",
  "Node.js",
  "Ruby on Rails",
  "C/C++",
  "SQL",
  "Systems Design",
];

const Hero = () => {
  return (
    <section id="hero" className="hero section hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Full Stack Software Developer</span>
          <h1>Building secure, real-time full-stack systems.</h1>
          <p>
            I develop high-performance, full-stack applications with real-time features and modular architecture. My focus is on production-ready systems that leverage React.js, Node.js, Ruby on Rails, MySQL, WebSockets, REST APIs, and AWS to deliver reliable, scalable web and backend solutions.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Let&apos;s collaborate
            </a>
            <a className="btn btn-secondary" href="#projects">
              View my work
            </a>
          </div>
        </div>
        <div className="hero-panel">
          <div className="hero-panel-card">
            <p className="panel-label">Core strengths</p>
            <ul className="skill-list">
              {heroHighlights.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
