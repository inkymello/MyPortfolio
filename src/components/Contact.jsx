import SectionHeader from './SectionHeader'
import ScrollReveal from './ScrollReveal'

export default function Contact({ contact }) {
  const channels = [
    {
      title: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      title: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, '')}`,
    },
    {
      title: 'LinkedIn',
      value: 'imasha-ilamperuma',
      href: contact.linkedin,
      external: true,
    },
    {
      title: 'GitHub',
      value: 'inkymello',
      href: contact.github,
      external: true,
    },
  ].filter((channel) => channel.value)

  return (
    <section id="contact" className="section section-inverted">
      <div className="container">
        <SectionHeader label="Get In Touch" title="Let's Connect" number="07" />
        <div className="grid-two contact-cards">
          {channels.map((ch, i) => (
            <ScrollReveal key={ch.title} delay={i * 100}>
              <a
                href={ch.href}
                className="panel contact-panel"
                {...(ch.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <h3>{ch.title}</h3>
                <p>{ch.value}</p>
                <span className="contact-arrow" aria-hidden="true">→</span>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <div className="resume-row">
            <p className="availability-text">Open to new opportunities in systems support and business intelligence.</p>
            {contact.resume && (
              <a
                href={contact.resume}
                target="_blank"
                rel="noreferrer"
                className="button-secondary button-inverted"
                download="Imasha_Ilamperuma_Professional_CV.pdf"
              >
                Download Resume
              </a>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
