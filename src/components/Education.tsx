import { motion } from 'framer-motion';

export const Education = () => {
  return (
    <section id="education" className="page-container section-pad">
      <h2 className="section-heading" style={{ marginBottom: '24px' }}>
        Education
      </h2>
      <motion.article
        className="education-card neu-clay-white"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h3 className="font-headline" style={{ fontSize: '1.375rem', fontWeight: 600 }}>
            Bachelor of Engineering in Computer Science
          </h3>
          <p style={{ fontSize: '1.125rem', color: 'var(--on-surface-variant)' }}>
            Global Academy of Technology
          </p>
        </div>
        <span
          className="neu-clay-amber font-mono-code tabular-nums"
          style={{
            padding: '10px 22px',
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--on-cyber-yellow)',
          }}
        >
          Graduated: 2021
        </span>
      </motion.article>
    </section>
  );
};
