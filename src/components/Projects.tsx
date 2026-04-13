const projects = [
  {
    title: 'Schedule Management System Application',
    description:
      'A schedule management system for weekly and daily planning across multiple users, built with CRUD features, authentication, and complex relational queries.',
    tags: ['Ruby on Rails', 'React.js', 'Node.js', 'MySQL'],
    link: '#contact',
  },
  {
    title: 'Gaming Application Using Socket Programming',
    description:
      'A multiplayer gaming app handling concurrent clients with a multithreaded server and WebSocket communication for low-latency interaction.',
    tags: ['C', 'C++', 'WebSockets', 'Multithreading'],
    link: '#contact',
  },
  {
    title: 'Cataract Detection and Grading',
    description:
      'A deep learning pipeline for cataract detection from fundus images, grading cases into four categories to support faster medical screening.',
    tags: ['Python', 'YOLO v5', 'TensorFlow', 'Deep Learning'],
    link: '#contact',
  },
  {
    title: 'Client Query Handling Chatbot',
    description:
      'A chatbot system for client query resolution using Rasa Core and TensorFlow/Keras, integrated with MySQL for storage and intent-driven conversation flows.',
    tags: ['Python', 'Rasa Core', 'TensorFlow', 'MySQL'],
    link: '#contact',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Selected work</span>
          <h2>Real systems, full-stack products, and machine learning solutions.</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div>
                <p className="project-tag">Featured project</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-footer">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
                {/* <a className="text-link" href={project.link}>
                  Contact to learn more
                </a> */}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
