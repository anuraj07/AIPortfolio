import { motion } from 'framer-motion';
import { Braces, Dices, Lock, Send } from 'lucide-react';

const projects = [
  {
    code: 'PRJ_01 // ANDROID',
    title: 'Send WhatsApp Message',
    description:
      'Sometime it is very annoying to save a mobile number of a person to start a WhatsApp conversation with them. So, I made this Android app where users can type or paste the receiver’s number and press send and they are ready to start their conversation without saving the number.',
    stack: 'Kotlin · Deep Link',
    link: 'https://github.com/anuraj07/send_whatsapp_msg',
    cardClass: 'neu-clay-white',
    badgeClass: 'neu-clay-mint-inset',
    badgeColor: 'var(--primary)',
    iconWrapClass: 'neu-clay-raised-sm',
    textColor: 'var(--on-surface-variant)',
    icon: Send,
  },
  {
    code: 'PRJ_02 // SECURITY',
    title: 'Encrypted Messenger',
    description:
      'One can encrypt and decrypt their messages using different algorithms such as AES, DES, and RSA, and hash their message using MD5. The app has also integrated with Google API voice-to-text.',
    stack: 'AES · DES · RSA · MD5',
    link: 'https://github.com/anuraj07/EncryptedMessenger',
    cardClass: 'neu-clay-raised',
    badgeClass: 'neu-clay-amber',
    badgeColor: 'var(--on-cyber-yellow)',
    iconWrapClass: 'neu-clay-inset',
    textColor: 'var(--on-surface-variant)',
    icon: Lock,
  },
  {
    code: 'PRJ_03 // GRAPHICS',
    title: 'JsonToonConverter',
    description:
      'JsonToonConverter transforms structured JSON into vibrant toon-style illustrations or animated scenes, automatically generating characters, objects, and environments based on the data’s structure and meaning.',
    stack: 'JSON Parser · Scene Engine',
    link: 'https://github.com/anuraj07/JsonToonConverter',
    cardClass: 'neu-clay-mint',
    badgeClass: 'neu-clay-white',
    badgeColor: 'var(--primary)',
    iconWrapClass: 'neu-clay-mint-inset',
    textColor: 'var(--on-secondary-container)',
    icon: Braces,
  },
  {
    code: 'PRJ_04 // KOTLIN',
    title: 'CoinFlip',
    description:
      'CoinFlip is a simple Kotlin-based utility that simulates a coin toss, generating a random Heads or Tails outcome. Ideal for basic randomness tests, decision-making, or learning Kotlin project structure.',
    stack: 'Kotlin · RNG',
    link: 'https://github.com/anuraj07/CoinFlip',
    cardClass: 'neu-clay-white',
    badgeClass: 'neu-clay-mint-inset',
    badgeColor: 'var(--primary)',
    iconWrapClass: 'neu-clay-raised-sm',
    textColor: 'var(--on-surface-variant)',
    icon: Dices,
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="page-container section-pad">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '32px' }}>
        <h2 className="section-heading">My projects</h2>
        <p style={{ fontSize: '1rem', color: 'var(--on-surface-variant)' }}>
          Production Android utilities, encryption systems, and Kotlin tooling.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article
              key={project.code}
              className={project.cardClass}
              style={{
                height: '100%',
                padding: '32px',
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
              whileHover={{ y: -4 }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    className={`${project.badgeClass} font-mono-code`}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      color: project.badgeColor,
                    }}
                  >
                    {project.code}
                  </span>
                  <span
                    className={project.iconWrapClass}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '9999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary)',
                    }}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-headline" style={{ fontSize: '1.375rem', fontWeight: 600 }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: '1rem', lineHeight: 1.55, color: project.textColor }}>
                  {project.description}
                </p>
              </div>

              <div
                style={{
                  paddingTop: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <span className="font-mono-code" style={{ fontSize: '0.75rem', color: project.textColor }}>
                  {project.stack}
                </span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-clay-amber font-mono-code"
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: 'var(--on-cyber-yellow)',
                  }}
                >
                  INSPECT -&gt;
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
