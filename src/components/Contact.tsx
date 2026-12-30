import { Phone } from 'lucide-react';

const socialLinks = [
  { name: 'Github', url: 'https://github.com/anuraj07' },
  { name: 'Email', url: 'mailto:deep.anuraj10@gmail.com' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/anurajdeep07/' },
  { name: 'X', url: 'https://x.com/anuraj_deep' },
  { name: 'Youtube', url: 'https://www.youtube.com/@anurajdeep' },
  { name: 'Instagram', url: 'https://www.instagram.com/anu_raj07' },
  { name: 'Medium', url: 'https://medium.com/@anuraj_deep' },
];

export const Contact = () => {
  return (
    <footer id="contact" className="neu-clay-mint">
      <div className="page-container section-pad">
        <div className="contact-top">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2
              className="font-headline"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 700,
                lineHeight: 1.18,
                letterSpacing: '-0.02em',
                color: 'var(--primary)',
              }}
            >
              Keep In Touch.
            </h2>

            <a
              href="tel:+917903811835"
              className="font-mono-code tabular-nums"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '1.125rem',
                fontWeight: 600,
                color: 'var(--on-surface)',
              }}
            >
              <span
                className="neu-clay-amber"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--on-cyber-yellow)',
                }}
              >
                <Phone size={18} aria-hidden="true" />
              </span>
              <span>+91 79038 11835</span>
            </a>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="neu-clay-white font-mono-code"
                style={{
                  padding: '10px 22px',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: 'var(--on-surface)',
                }}
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        <div className="contact-bottom">
          <p style={{ fontSize: '0.875rem', color: 'var(--on-secondary-container)' }}>
            Designed and Developed by Anuraj Deep.
          </p>
          <span className="font-mono-code" style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>
            SYS_READY // 2026
          </span>
        </div>
      </div>
    </footer>
  );
};
