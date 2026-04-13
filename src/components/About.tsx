import profilePic from "../assets/profile_ pic_white.jpeg";

const skills = [
  "C programming", "C++", "Ruby on Rails",
  "React.js", "Node.js", "Express.js",
  "HTML", "CSS", "JavaScript",
  "jQuery", "MySQL", "Linux (Ubuntu)",
  "Operating Systems", "Object Oriented Programming", "Data Structure and Algorithms",
  "Multithreading", "Socket Programming", "Real-Time Communication"
];

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">About me</span>
          <h2>Reliable full-stack developer focused on performance and production quality.</h2>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              Qualified and professional full-stack software developer with nearly 2 years of experience in building scalable applications,
              database management, and modern web development. Strong collaborator in fast-paced agile teams with a focus on clean design,
              automated testing, and high-performance code.
            </p>
            <p>
              Passionate about continuous learning, mentoring, and delivering reliable, high-quality software.
            </p>
            <div className="hero-panel">
              <div className="hero-panel-card">
                <p className="panel-label">Featured skills</p>
                <ul className="skill-list">
                  {skills.map((skill) => (
                    <li key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contact">
                Reach out
              </a>
              <a className="btn btn-secondary" href="#projects">
                View projects
              </a>
            </div>
          </div>
          <aside className="about-panel">
            <div className="profile-card">
              <div className="profile-avatar">
                <img src={profilePic} alt="Profile photo" />
              </div>
              <div className="profile-copy">
                {/* <p className="profile-title">Profile Photo</p> */}
                {/* <p className="profile-description">
                  Use this space to show your professional headshot or brand identity.
                </p> */}
              </div>
            </div>
            <div className="about-stats">
              <div>
                <strong>1.5</strong>
                <span>years experience</span>
              </div>
              <div>
                <strong>4</strong>
                <span>core projects</span>
              </div>
              <div>
                <strong>80%</strong>
                <span>code usage improvement</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
