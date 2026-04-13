const Resume = () => {
  return (
    <section id="resume" className="section resume-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Resume</span>
          <h2>Education, certifications, and technical credentials.</h2>
        </div>
        <div className="resume-grid">
          <article className="resume-card">
            <h3>Education</h3>
            <div className="resume-item">
              <strong>B.E. in Electronics and Communications Engineering</strong>
              <span>PSG Institute of Technology and Applied Research</span>
              <span>CGPA: 8.67 (2020–2024)</span>
            </div>
            <div className="resume-item">
              <strong>Higher Secondary</strong>
              <span>Suguna RIP V School</span>
              <span>Percentage: 92% (2018–2020)</span>
            </div>
          </article>
          <article className="resume-card">
            <h3>Certifications & activities</h3>
            <ul className="resume-list">
              <li>Android App Development – Internezy Internship</li>
              <li>Deep Learning with Keras and TensorFlow on Kaggle</li>
              <li>Basic / Intermediate Machine Learning on Kaggle</li>
              <li>Technical Engineer at Embedded Systems with PSG Team Aurora</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Resume;
