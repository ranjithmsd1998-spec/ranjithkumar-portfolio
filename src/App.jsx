import React from "react";
import "./App.css";

const resumeFile = "/Ranjithkumar_Senior_Software_Developer.pdf";
const email = "ranjithmsd1998@gmail.com";
const phone = "+91-9788188347";
const linkedin = "https://www.linkedin.com/in/ranjithkumar-m-b42260176/";

const skillGroups = [
  {
    number: "01",
    title: "BACKEND DEVELOPMENT",
    description: "Building database-driven applications, business logic and backend features.",
    skills: ["PHP", "Laravel", "CodeIgniter", "CakePHP", "MySQL"],
    featured: true,
  },
  {
    number: "02",
    title: "FRONTEND DEVELOPMENT",
    description: "Creating responsive interfaces and integrating them with backend services.",
    skills: ["React.js", "Angular", "JavaScript", "TypeScript", "HTML5", "CSS3", "jQuery"],
  },
  {
    number: "03",
    title: "API, DATABASE & CLOUD",
    description: "Working with APIs, data management, development tools and cloud platforms.",
    skills: ["REST APIs", "Node.js", "Express.js", "MongoDB", "AWS", "Git", "GitHub", "Postman"],
  },
];

const experience = [
  {
    role: "SENIOR SOFTWARE ENGINEER",
    company: "Kliotech LLP",
    location: "Chennai",
    period: "Jun 2021 – Dec 2025",
    domain: "Retail & POS Product Development",
    description:
      "Contributed to retail point-of-sale and business analytics applications supporting day-to-day business operations.",
    points: [
      "Developed and maintained application features for billing, inventory, sales, purchases, customer management and reporting.",
      "Built and enhanced backend functionality using PHP, Laravel and CakePHP, with exposure to Node.js and Express.js.",
      "Developed responsive user interfaces and integrated frontend modules using React.js, Angular, JavaScript and TypeScript.",
      "Worked with MySQL and MongoDB for data handling, query improvements and application workflows.",
      "Contributed to REST API development, integration, authentication and role-based access functionality.",
      "Worked with AWS for cloud-based application deployment, configuration and monitoring.",
      "Collaborated with team members on issue resolution, code improvements and product enhancements.",
    ],
  },
  {
    role: "JUNIOR PROGRAMMER",
    company: "Harsha Infotech",
    location: "Tiruchirappalli",
    period: "Dec 2018 – May 2021",
    domain: "Financial Software & College Websites",
    description:
      "Developed and maintained web applications for financial operations and educational institutions.",
    points: [
      "Developed web application modules using PHP, Laravel, CodeIgniter, MySQL and JavaScript.",
      "Built functionality for billing, invoices, ledgers, payments, tax calculations and financial reports.",
      "Created and maintained database tables, SQL queries and backend business logic.",
      "Integrated third-party services and payment gateway functionality.",
      "Worked on authentication, bug fixing, application maintenance and client-requested enhancements.",
      "Built and updated user interfaces using HTML, CSS, JavaScript and jQuery.",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "PROFESSIONAL EXPERIENCE",
    title: "Retail POS & Business Analytics",
    description:
      "A retail business application supporting point-of-sale operations and business workflows, including billing, inventory, sales, purchases, customer management and reports.",
    highlights: [
      "POS billing and transaction workflows",
      "Inventory and product management",
      "Sales, purchase and business reports",
      "Customer records and management",
    ],
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "React.js", "Angular"],
    visual: "pos",
  },
  {
    number: "02",
    category: "PROFESSIONAL EXPERIENCE",
    title: "Financial Management System",
    description:
      "A financial web application for managing billing and accounting-related operations with structured records and reporting.",
    highlights: [
      "Invoices, ledgers and billing modules",
      "Payment and tax calculation workflows",
      "Financial reports and data handling",
      "Database-driven business logic",
    ],
    tech: ["PHP", "CodeIgniter", "Laravel", "MySQL", "jQuery"],
    visual: "finance",
  },
  {
    number: "03",
    category: "PROFESSIONAL EXPERIENCE",
    title: "Customer Management & Data Import",
    description:
      "Customer management workflows for business applications, including customer records, bulk data handling and import processing.",
    highlights: [
      "Customer record management",
      "Data import and validation workflows",
      "Backend processing and database operations",
      "Workflow and query optimization",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "REST APIs"],
    visual: "customer",
  },
  {
    number: "04",
    category: "PERSONAL PRACTICE PROJECT",
    title: "Employee Management – REST API",
    description:
      "A self-practice application built to strengthen practical skills in REST API development and frontend-to-backend integration.",
    highlights: [
      "Create, read, update and delete operations",
      "API request and response handling",
      "Frontend and backend integration",
      "Local development and testing",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "Axios"],
    visual: "api",
  },
];

const education = [
  {
    qualification: "B.Voc. – Software Development & System Administration",
    institution: "St. Joseph's College, Trichy",
    period: "2015 – 2018",
    result: "CGPA: 8.06 / 10",
  },
  {
    qualification: "Higher Secondary (XII)",
    institution: "Government Higher Secondary School, Thumbalam",
    period: "2014 – 2015",
    result: "72.42%",
  },
  {
    qualification: "SSLC (X)",
    institution: "Government Higher Secondary School, Thiruvellarai",
    period: "2012 – 2013",
    result: "93.20%",
  },
];

function App() {
  return (
    <div className="portfolio">
      <header className="header">
        <a href="#home" className="brand" aria-label="Ranjithkumar home">
          <span className="brand-icon">R</span>
          <span>RANJITHKUMAR M.</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href={resumeFile} download="Ranjithkumar_Senior_Software_Developer.pdf" className="header-resume">
          Download CV <span>↗</span>
        </a>
      </header>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
            <p className="small-label">HELLO, I'M</p>
            <h1>Ranjithkumar Manisekaran</h1>
            <h3>Senior Software Developer</h3>
            <p className="hero-description">
              Software Developer with 7+ years of IT experience building web applications
              and business solutions. Strong professional background in PHP, Laravel,
              CodeIgniter, CakePHP and MySQL, with frontend experience in React.js and Angular.
              Also developing practical skills in Node.js, Express.js and REST API development.
            </p>

            <div className="hero-tags" aria-label="Key technologies">
              <span>PHP</span><span>Laravel</span><span>React.js</span>
              <span>Angular</span><span>MySQL</span><span>REST APIs</span>
            </div>

            <div className="hero-actions">
              <a href={resumeFile} download="Ranjithkumar_Senior_Software_Developer.pdf" className="primary-button">
                Download Resume <span>↓</span>
              </a>
              <a href="#projects" className="secondary-button">Explore Projects <span>↗</span></a>
            </div>

            <div className="hero-contact">
              <a href={`mailto:${email}`}>{email}</a>
              <span className="contact-separator">•</span>
              <a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>
            </div>
          </div>

          <div className="hero-aside">
            <div className="portrait-card">
              <div className="portrait-topline"><span>PROFILE</span><span>01 / 04</span></div>
              <div className="portrait-placeholder">
                <img src="/profile.jpg" alt="Ranjithkumar M" className="profile-photo" />
              </div>
              <div className="portrait-bottomline">
                <span>TRICHY, INDIA</span>
                <span>7+ YEARS</span>
              </div>
            </div>
            <div className="aside-note">
              <span className="aside-note-mark">✳</span>
              <p>Building practical software solutions through clean, maintainable code.</p>
            </div>
          </div>
        </section>

        <section className="quick-details">
          <div><span>EXPERIENCE</span><strong>7+ Years</strong></div>
          <div><span>CORE BACKEND</span><strong>PHP & Frameworks</strong></div>
          <div><span>FRONTEND</span><strong>React.js & Angular</strong></div>
          <div><span>DATABASE</span><strong>MySQL & MongoDB</strong></div>
        </section>

        <section id="about" className="summary-section section-shell">
          <div className="section-heading">
            <p className="red-label">01 / PROFILE</p>
            <h2>Turning business needs<br /><span>into working software.</span></h2>
          </div>
          <div className="summary-content">
            <p>
              I'm Ranjithkumar M, a software developer with more than seven years of
              professional experience in the IT industry. My core experience is in PHP-based
              web application development, including Laravel, CodeIgniter, CakePHP and MySQL.
              I have also worked on frontend development with React.js, Angular, JavaScript
              and TypeScript, and have experience contributing to retail POS and financial
              management products.
            </p>
            <p>
              Alongside my core stack, I have practical exposure to Node.js, Express.js,
              REST APIs and MongoDB, as well as around two years of AWS experience.
              I focus on reliable application features, database-driven workflows,
              integration and maintainable code.
            </p>
            <div className="summary-stats">
              <div><strong>7+</strong><span>YEARS IN IT</span></div>
              <div><strong>3</strong><span>PHP FRAMEWORKS</span></div>
              <div><strong>2</strong><span>YEARS AWS EXPERIENCE</span></div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-section section-shell">
          <div className="section-title-row">
            <div>
              <p className="red-label">02 / TECHNICAL TOOLKIT</p>
              <h2>Skills & technologies</h2>
            </div>
            <p className="section-description">
              Technologies used across professional projects and personal development.
            </p>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <article className={`skill-group ${group.featured ? "skill-group-featured" : ""}`} key={group.number}>
                <div className="skill-card-top"><span>{group.number}</span><span>✳</span></div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="experience-section">
          <div className="section-shell">
            <div className="section-title-row">
              <div>
                <p className="red-label">03 / CAREER</p>
                <h2>Professional experience</h2>
              </div>
              <p className="section-description">
                Professional experience across product development, business applications and web solutions.
              </p>
            </div>
            <div className="experience-list">
              {experience.map((item, index) => (
                <article className="experience-card" key={item.company}>
                  <div className="experience-index">0{index + 1}</div>
                  <div className="experience-main">
                    <div className="experience-top">
                      <span className="experience-period">{item.period}</span>
                      <span className="experience-domain">{item.domain}</span>
                    </div>
                    <h3>{item.role}</h3>
                    <h4>{item.company} <span>· {item.location}</span></h4>
                    <p className="experience-description">{item.description}</p>
                    <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="featured-section">
          <div className="section-shell">
            <div className="section-title-row">
              <div>
                <p className="red-label">04 / SELECTED WORK</p>
                <p>Projects & product work</p>
              </div>
              <p className="section-description">
                A selection of product areas from professional experience and a clearly identified personal practice project.
              </p>
            </div>

            <div className="featured-projects">
              {projects.map((project) => (
                <article className="featured-card" key={project.number}>
                  <div className={`project-visual project-visual-${project.visual}`}>
                    <div className="visual-window">
                      <div className="visual-window-bar"><i /><i /><i /><span>{project.title}</span></div>
                      <div className="visual-window-body">
                        <div className="visual-sidebar"><b /><b /><b /><b /></div>
                        <div className="visual-content">
                          <div className="visual-heading" />
                          <div className="visual-metrics"><i /><i /><i /></div>
                          <div className="visual-chart"><b /><b /><b /><b /><b /><b /></div>
                        </div>
                      </div>
                    </div>
                    <span className="project-number">{project.number}</span>
                  </div>
                  <div className="featured-card-content">
                    <div className="project-meta"><span>{project.category}</span><span>WEB APPLICATION</span></div>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-highlights">
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <div className="project-tags">
                      {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="project-disclaimer">
              Project descriptions are summarized from the work areas in my experience.
              The employee management application is a personal practice project.
            </p>
          </div>
        </section>

        <section className="education-section section-shell">
          <div className="section-title-row">
            <div>
              <p className="red-label">05 / EDUCATION</p>
              <h2>Academic background</h2>
            </div>
          </div>
          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-card" key={item.qualification}>
                <span className="education-index">0{index + 1}</span>
                <div>
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                </div>
                <div className="education-result"><span>{item.period}</span><strong>{item.result}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-shell contact-inner">
            <p className="red-label">06 / LET'S CONNECT</p>

            <h2>
              Have an opportunity
              <br />
              or a project in mind?
            </h2>

            <p>
              I'm open to suitable software development opportunities
              and professional collaborations.
            </p>

            <a href={`mailto:${email}`} className="primary-button">
              Get in touch <span>↗</span>
            </a>

            <div className="contact-links">
            <a href={`mailto:${email}`}>
              <strong>Email:</strong> ranjithmsd1998@gmail.com
            </a>

            <a href={`tel:${phone}`}>
              <strong>Phone:</strong> 9788188347
            </a>

            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="footer-brand">RANJITHKUMAR M.</a>
        <span>© {new Date().getFullYear()} · SENIOR SOFTWARE DEVELOPER</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
