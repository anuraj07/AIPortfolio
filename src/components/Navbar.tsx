const navItems = [
  { href: '#services', label: '01.SERVICES' },
  { href: '#projects', label: '02.PROJECTS' },
  { href: '#experience', label: '03.EXPERIENCE' },
  { href: '#education', label: '04.EDUCATION' },
  { href: '#contact', label: '05.CONTACT' },
];

export const Navbar = () => {
  return (
    <header className="site-header">
      <div className="page-container site-header-inner">
        <a href="#hero" className="brand-link">
          <span className="brand-badge neu-clay-amber">AD_</span>
          <span className="brand-name">ANURAJ DEEP</span>
        </a>

        <nav aria-label="Primary Navigation" className="nav-pill-group neu-clay-inset">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-pill-link">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="btn-neu-primary"
          style={{ padding: '10px 22px' }}
        >
          Hire Me
        </a>
      </div>
    </header>
  );
};
