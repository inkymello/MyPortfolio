export default function Footer({ contact }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <p className="footer-brand">Imasha Ilamperuma</p>
          <p className="footer-note">Systems Support Engineer | Business Intelligence & Analytics</p>
        </div>
        <div className="footer-right">
          {contact?.linkedin && (
            <a className="footer-social" href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          {contact?.github && (
            <a className="footer-social" href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {contact?.email && (
            <a className="footer-social" href={`mailto:${contact.email}`}>
              Email
            </a>
          )}
        </div>
      </div>
      <div className="container">
        <p className="footer-copy">© {new Date().getFullYear()} Imasha Ilamperuma. All rights reserved.</p>
      </div>
    </footer>
  )
}
