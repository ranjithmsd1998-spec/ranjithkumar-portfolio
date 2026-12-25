
import React, { useState } from 'react';
import {
  Menu, X, Download, Mail, ArrowUpRight, Github, Linkedin, MapPin,
  Code2, BriefcaseBusiness, GraduationCap, Layers3, ExternalLink,
  ChevronDown, Send, Sparkles, Phone, Database, Server, Globe
} from 'lucide-react';
import './App.css';

const navItems = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact']
];

const skills = [
  { name: 'Node.js', detail: 'Express.js · Backend APIs', icon: '⬡', color: 'green' },
  { name: 'PHP', detail: 'Laravel · CodeIgniter', icon: 'php', color: 'blue' },
  { name: 'React.js', detail: 'Hooks · Components', icon: '⚛', color: 'cyan' },
  { name: 'Angular', detail: 'TypeScript · UI', icon: 'A', color: 'red' },
  { name: 'MongoDB', detail: 'Schema · Aggregation', icon: '◉', color: 'green' },
  { name: 'MySQL', detail: 'Queries · Optimization', icon: '▤', color: 'blue' },
  { name: 'REST APIs', detail: 'JWT · Integrations', icon: '⌘', color: 'purple' },
  { name: 'AWS & Git', detail: 'Cloud · Version control', icon: '⌁', color: 'orange' }
];

const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Harsha Infotech',
    place: 'Tiruchirappalli',
    date: 'Jan 2026 – Present',
    type: 'Financial Software Development',
    points: [
      'Developing and enhancing financial management software using Node.js, Express.js and React.js.',
      'Building REST APIs, handling database operations and supporting application integrations.',
      'Troubleshooting issues and contributing to product enhancements and production support.'
    ]
  },
  {
    role: 'Senior Software Engineer',
    company: 'Kliotech LLP',
    place: 'Chennai',
    date: 'Jun 2021 – Dec 2025',
    type: 'Retail POS & Enterprise Applications',
    points: [
      'Worked on a multi-tenant Retail POS platform supporting approximately 800 tenants.',
      'Built backend business logic and APIs using Node.js, Express.js, PHP and Laravel.',
      'Developed frontend features with React.js and JavaScript.',
      'Handled tenant, store and sub-store workflows across billing, inventory, sales, purchases and reporting.',
      'Created migration scripts, validated third-party data and optimized SQL queries within a 19-member team.'
    ]
  },
  {
    role: 'Junior Programmer',
    company: 'Harsha Infotech',
    place: 'Tiruchirappalli',
    date: 'Dec 2018 – May 2021',
    type: 'Financial Software & College Websites',
    points: [
      'Maintained and enhanced 20+ college websites.',
      'Developed features for a PHP/CodeIgniter financial management application.',
      'Worked with MySQL, JavaScript, jQuery, HTML and CSS.'
    ]
  }
];

const projects = [
  {
    number: '01',
    title: 'Multi-Tenant Retail POS',
    category: 'Enterprise SaaS',
    description: 'Retail point-of-sale platform supporting around 800 tenants, centralized tenant management and multiple stores or branches.',
    tags: ['Node.js', 'PHP', 'React.js', 'MongoDB', 'MySQL']
  },
  {
    number: '02',
    title: 'Financial Management Software',
    category: 'FinTech',
    description: 'Financial application development covering backend APIs, business workflows, database operations and application support.',
    tags: ['Node.js', 'Express.js', 'PHP', 'React.js']
  },
  {
    number: '03',
    title: 'College Website Solutions',
    category: 'Web Development',
    description: 'Development and maintenance of 20+ college websites with responsive interfaces and client-focused enhancements.',
    tags: ['PHP', 'CodeIgniter', 'JavaScript', 'MySQL']
  }
];

function SkillIcon({ skill }) {
  return <span className={`skill-icon ${skill.color}`}>{skill.icon}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const resumePath = '/Ranjithkumar_Senior_Software_Developer.pdf';

  return (
    <div className="site-shell">

      {/* HEADER */}
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">R</span>
          <span className="brand-copy">
            <strong>Ranjithkumar M</strong>
            <small>FULL STACK DEVELOPER</small>
          </span>
        </a>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a className="nav-resume" href={resumePath} download onClick={closeMenu}>
            <Download size={15} /> Resume
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>

        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <Sparkles size={15} />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>Ranjithkumar <span>M.</span></h1>

            <h2>
              Building digital products with <em>purpose.</em>
            </h2>

            <p className="hero-description">
              Full Stack Developer with 8 years of professional experience
              building scalable web applications, enterprise platforms and
              business solutions using Node.js, PHP and modern frontend technologies.
            </p>

            <div className="hero-stack">
              <span>Node.js</span>
              <span>PHP</span>
              <span>React.js</span>
              <span>Angular</span>
            </div>

            <div className="hero-actions">
              <a className="button button-primary" href={resumePath} download>
                <Download size={18} /> Download Resume
              </a>

              <a className="button button-outline" href="#contact">
                <Mail size={18} /> Contact Me
              </a>
            </div>

            <div className="hero-location">
              <MapPin size={15} /> Trichy, Tamil Nadu, India
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="portrait-frame">
              <div className="portrait-placeholder">
                <span>RM</span>
                <small>
                  <img
                      src="/profile.jpg"
                      alt="Ranjithkumar M"
                      className="profile-image"
                    />
                </small>
              </div>
            </div>

            <div className="floating-card">
              <span className="pulse-dot"></span>
              <div>
                <strong>8 Years</strong>
                <small>Professional Experience</small>
              </div>
            </div>

            <div className="float-code">
              <Code2 size={25} />
            </div>
          </div>

          <a href="#about" className="scroll-cue">
            <span>SCROLL TO EXPLORE</span>
            <ChevronDown size={17} />
          </a>
        </section>

        {/* ABOUT */}
        <section className="section-wrap about-section" id="about">
          <div className="section-heading">
            <span>01 / ABOUT</span>
            <h2>A little <em>about me</em></h2>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p className="lead">
                I turn complex requirements into
                <em> reliable digital experiences.</em>
              </p>

              <p>
                I'm a Full Stack Developer with 8 years of professional
                experience designing, developing and maintaining web
                applications. My core strengths are backend development
                with Node.js and PHP, along with modern frontend development
                using React.js and Angular.
              </p>

              <p>
                I've worked on retail POS platforms, financial software,
                multi-tenant SaaS applications, data migration and production
                support — collaborating with teams to deliver dependable
                business solutions.
              </p>

              <a className="text-link" href="#experience">
                Explore my experience <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <strong>7<span>+</span></strong>
                <small>Years of experience</small>
              </div>

              <div className="stat-card">
                <strong>800<span>+</span></strong>
                <small>POS tenants supported</small>
              </div>

              <div className="stat-card">
                <strong>20<span>+</span></strong>
                <small>College websites maintained</small>
              </div>

              <div className="stat-card">
                <strong>3</strong>
                <small>Core technologies</small>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section-wrap" id="skills">
          <div className="section-heading">
            <span>02 / TOOLKIT</span>
            <h2>Technical <em>skills</em></h2>
            <p>Technologies I use to build and deliver solutions.</p>
          </div>

          <div className="skills-grid">
            {skills.map(skill => (
              <div className="skill-card" key={skill.name}>
                <SkillIcon skill={skill} />
                <div>
                  <strong>{skill.name}</strong>
                  <small>{skill.detail}</small>
                </div>
                <ArrowUpRight className="skill-arrow" size={16} />
              </div>
            ))}
          </div>

          <div className="skill-footnote">
            <Layers3 size={17} />
            Also experienced with Laravel, CodeIgniter, CakePHP,
            TypeScript, JavaScript, jQuery, HTML5 and CSS3.
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section-wrap experience-section" id="experience">
          <div className="section-heading">
            <span>03 / CAREER</span>
            <h2>Professional <em>experience</em></h2>
            <p>A journey through the products and teams I've contributed to.</p>
          </div>

          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.role + job.date}>
                <div className="timeline-marker">{index + 1}</div>

                <div className="experience-card">
                  <div className="experience-top">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="company">
                        {job.company} <span>· {job.place}</span>
                      </p>
                    </div>

                    <span className="date-pill">{job.date}</span>
                  </div>

                  <div className="job-type">
                    <BriefcaseBusiness size={14} />
                    {job.type}
                  </div>

                  <ul>
                    {job.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-wrap" id="projects">
          <div className="section-heading">
            <span>04 / SELECTED WORK</span>
            <h2>Featured <em>projects</em></h2>
            <p>Business-focused applications and platforms I've worked on.</p>
          </div>

          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number}</span>
                  <ExternalLink size={18} />
                </div>

                <div className="project-visual">
                  <div className="project-orb">
                    <Code2 size={38} />
                  </div>
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tag-list">
                  {project.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section-wrap education-section" id="education">
          <div className="section-heading">
            <span>05 / EDUCATION</span>
            <h2>Learning <em>foundation</em></h2>
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={25} />
            </div>

            <div>
              <h3>B.Voc – Software Development & System Administration</h3>
              <p>St. Joseph's College, Tiruchirappalli</p>
              <small>2015 – 2018 <span>·</span> CGPA 8.06 / 10</small>
            </div>
          </div>

          <div className="education-subgrid">
            <div>
              <strong>Higher Secondary (XII)</strong>
              <span>Govt. Higher Secondary School, Thumbalam</span>
              <small>2014 – 2015 · 72.42%</small>
            </div>

            <div>
              <strong>SSLC (X)</strong>
              <span>Govt. Higher Secondary School, Thiruvellarai</span>
              <small>2012 – 2013 · 93.20%</small>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-heading">
              <span>06 / LET'S CONNECT</span>
              <h2>Have a project in <em>mind?</em></h2>
              <p>
                I'm open to discussing full-stack development opportunities
                and interesting projects.
              </p>
            </div>

            <a
              className="contact-email"
              href="mailto:ranjithmsd1998@gmail.com"
            >
              ranjithmsd1998@gmail.com <ArrowUpRight size={22} />
            </a>

            <div className="contact-details">
              <a href="tel:+919788188347">
                <Phone size={17} /> +91 97881 88347
              </a>

              <a
                href="https://www.linkedin.com/in/ranjithkumar-m-b42260176/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
              </a>

              <a
                href="https://github.com/ranjithmsd1998-spec"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub <ArrowUpRight size={14} />
              </a>

              <span>
                <MapPin size={17} /> Trichy, Tamil Nadu
              </span>
            </div>

            <a
              className="button button-primary contact-button"
              href="mailto:ranjithmsd1998@gmail.com"
            >
              <Send size={17} /> Say Hello
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="footer-brand" href="#home">RM<span>.</span></a>
        <p>Designed & built with care by Ranjithkumar M.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>

      {/* MOBILE NAVIGATION */}
      <nav className="mobile-dock" aria-label="Mobile quick navigation">
        <a href="#home" onClick={closeMenu}>
          <Code2 /><span>Home</span>
        </a>
        <a href="#skills" onClick={closeMenu}>
          <Layers3 /><span>Skills</span>
        </a>
        <a href="#projects" onClick={closeMenu}>
          <Globe /><span>Projects</span>
        </a>
        <a href={resumePath} download>
          <Download /><span>Resume</span>
        </a>
        <a href="#contact" onClick={closeMenu}>
          <Send /><span>Contact</span>
        </a>
      </nav>

    </div>
  );
}

export default App;
