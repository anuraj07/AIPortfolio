import { motion } from 'framer-motion';
import {
  ArrowDown,
  Code2,
  Cpu,
  Database,
  Layers,
  Palette,
  Smartphone,
  Webhook,
} from 'lucide-react';

const capabilities = [
  { label: 'Mobile App Development', icon: Smartphone },
  { label: 'IOT device integration', icon: Cpu },
  { label: 'Database Design', icon: Database },
  { label: 'API Integration', icon: Webhook },
  { label: 'UI/UX Design', icon: Palette },
];

const toolGroups = [
  {
    category: 'MOBILE APP DEVELOPMENT',
    tools: ['Jetpack Compose', 'Kotlin', 'Flutter', 'Java', 'Dart'],
  },
  {
    category: 'BACKEND & DATA',
    tools: ['Firebase (Auth, Firestore, Vertex AI)', 'Room', 'Spring Boot', 'MongoDB', 'PostgreSQL'],
  },
  {
    category: 'WEB & DESIGN',
    tools: ['React', 'TypeScript', 'Vite', 'Figma', 'Zeplin'],
  },
];

export const Services = () => {
  return (
    <section id="services" className="section-surface-low">
      <div className="page-container section-pad">
        <div className="services-header">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '672px' }}>
            <h2 className="section-heading">Building Digital Experiences</h2>
            <p style={{ fontSize: '1.125rem', lineHeight: 1.56, color: 'var(--on-surface-variant)' }}>
              I specialize in creating stunning user interfaces and developing high-quality
              applications that stand out.
            </p>
          </div>
          <a href="#projects" className="btn-neu-amber">
            <span>View My Projects</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="services-grid">
          <motion.article
            className="neu-clay-raised"
            style={{
              padding: '32px',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              height: '100%',
            }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          >
            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '8px' }}>
              <h3 className="font-headline" style={{ fontSize: '1.375rem', fontWeight: 600 }}>
                What I can do
              </h3>
              <span
                className="neu-clay-mint"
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
                <Layers size={20} aria-hidden="true" />
              </span>
            </header>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {capabilities.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="neu-clay-inset"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '16px',
                    borderRadius: '12px',
                  }}
                >
                  <Icon size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} aria-hidden="true" />
                  <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--on-surface)' }}>
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            className="neu-clay-white"
            style={{
              padding: '32px',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              height: '100%',
            }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.2, 0, 0, 1] }}
          >
            <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '8px' }}>
              <h3 className="font-headline" style={{ fontSize: '1.375rem', fontWeight: 600 }}>
                Tools I Use
              </h3>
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
                <Code2 size={20} aria-hidden="true" />
              </span>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {toolGroups.map((group) => (
                <div
                  key={group.category}
                  className="neu-clay-inset"
                  style={{
                    padding: '16px',
                    borderRadius: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <span
                    className="font-mono-code"
                    style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--primary)' }}
                  >
                    {group.category}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="neu-clay-raised-sm font-mono-code"
                        style={{
                          padding: '6px 14px',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          color: 'var(--on-surface)',
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
