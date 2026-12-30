import { motion } from 'framer-motion';
import { Download, Terminal, Zap } from 'lucide-react';
import portfolioAnime from '../assets/portfolio_anime.jpg';
import portfolioReal from '../assets/portfolio_real.jpg';
import { formatYearsExperience } from '../utils/date';
import './Hero.css';

const EXPERIENCE_START = { year: 2021, month: 5 }; // May 2021

export const Hero = () => {
  const stats = [
    {
      value: formatYearsExperience(EXPERIENCE_START),
      label: 'Years of Experience',
      cardClass: 'neu-clay-white',
      valueColor: 'var(--primary)',
      labelColor: 'var(--on-surface-variant)',
    },
    {
      value: '10+',
      label: 'Projects Built',
      cardClass: 'neu-clay-mint',
      valueColor: 'var(--primary)',
      labelColor: 'var(--on-secondary-container)',
    },
    {
      value: '99%',
      label: 'Crash-Free Users · Fluke',
      cardClass: 'neu-clay-amber',
      valueColor: 'var(--on-cyber-yellow)',
      labelColor: 'var(--on-cyber-yellow)',
    },
    {
      value: '6+',
      label: 'Core Technologies',
      cardClass: 'neu-clay-white',
      valueColor: 'var(--primary)',
      labelColor: 'var(--on-surface-variant)',
    },
  ];

  return (
    <section id="hero" className="page-container section-pad">
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
        >
          <div className="hero-badge neu-clay-mint-inset">
            <Terminal size={14} aria-hidden="true" />
            <span>BENGALURU // KOTLIN · COMPOSE · ANDROID</span>
          </div>

          <h1 className="hero-title">
            Hey, I&apos;m Anuraj Deep, a software engineer from Bengaluru
          </h1>

          <p className="hero-bio">
            I build high-quality applications with a focus on Kotlin, Jetpack Compose,
            Android SDK, and scalable architectures. Committed to delivering reliable
            products and seamless user experiences.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-neu-primary">
              <span>Hire Me</span>
              <Zap size={16} aria-hidden="true" />
            </a>

            <a
              href="https://drive.google.com/uc?export=download&id=1RtaKiWLIbBxZxiSVw56YSV8s3pyi0Htk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neu-secondary"
            >
              <Download size={16} style={{ color: 'var(--primary)' }} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0, 0, 1] }}
        >
          <div className="hero-portrait-card neu-clay-mint">
            <div
              className="hero-portrait-well neu-clay-inset"
              tabIndex={0}
              aria-label="Portrait of Anuraj Deep. Hover to flip between illustrated and real photo."
            >
              <div className="hero-portrait-flip">
                <div className="hero-portrait-face hero-portrait-front">
                  <img
                    src={portfolioAnime}
                    alt="Anime-style portrait illustration of Anuraj Deep"
                    className="hero-portrait-img"
                  />
                </div>
                <div className="hero-portrait-face hero-portrait-back">
                  <img
                    src={portfolioReal}
                    alt="Photo of Anuraj Deep"
                    className="hero-portrait-img"
                  />
                </div>
              </div>
            </div>
            <div className="hero-portrait-meta">
              <span style={{ color: 'var(--on-secondary-container)' }}>SDE-2 @ FLUKE</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="hero-stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className={`hero-stat-card ${stat.cardClass}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
          >
            <span
              className="hero-stat-value tabular-nums"
              style={{ color: stat.valueColor }}
            >
              {stat.value}
            </span>
            <span className="hero-stat-label" style={{ color: stat.labelColor }}>
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
