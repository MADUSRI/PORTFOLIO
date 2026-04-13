const contacts = [
  { label: 'Email', value: 'Madusrikavitha@gmail.com', href: 'mailto:Madusrikavitha@gmail.com' },
  { label: 'Phone', value: '+91 9345794517', href: 'tel:+919345794517' },
  { label: 'LinkedIn', value: 'linkedin.com/in/madusri', href: 'https://www.linkedin.com/in/madusri-s-a214ba208?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
];

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-panel">
        <div>
          <span className="eyebrow">Let&apos;s connect</span>
          <h2>Available for full-time roles and technical collaboration.</h2>
          <p>
            I am focused on system-level design, optimized full-stack development, and real-time integration work.
            Reach out for opportunities in web applications, backend systems, and embedded-aware projects.
          </p>
          <a className="btn btn-primary" href="mailto:Madusrikavitha@gmail.com">
            Email me
          </a>
        </div>
        <div className="contact-details">
          {contacts.map((contact) => (
            <a key={contact.label} className="contact-link" href={contact.href} target="_blank" rel="noreferrer">
              <span>{contact.label}</span>
              <strong>{contact.value}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
