import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Server,
  X
} from "lucide-react";
import "./styles.css";

const skills = [
  {
    name: "Java",
    group: "Programming Language",
    icon: Code2,
    description: "OOP, Collections, Exception Handling, JDBC"
  },
  {
    name: "Spring Boot",
    group: "Backend Framework",
    icon: Server,
    description: "REST APIs, Dependency Injection, Layered Architecture"
  },
  {
    name: "Hibernate / JPA",
    group: "ORM",
    icon: Database,
    description: "Entity Mapping, Relationships, CRUD, JPQL"
  },
  {
    name: "REST APIs",
    group: "API Development",
    icon: ArrowUpRight,
    description: "HTTP Methods, JSON, Request/Response Handling"
  },
  {
    name: "MySQL",
    group: "Database",
    icon: Database,
    description: "SQL, Joins, Normalization, Database Design"
  },
  {
    name: "Git & GitHub",
    group: "Version Control",
    icon: Github,
    description: "Branching, Merging, Pull Requests, Collaboration"
  },
  {
    name: "Maven",
    group: "Build Tool",
    icon: Code2,
    description: "Dependency Management and Project Build"
  },
  {
    name: "C# / .NET",
    group: "Backend Technology",
    icon: Server,
    description: "ASP.NET Core, REST APIs, Entity Framework"
  }
];

const certifications = [
  {
    title: "Java Programming",
    issuer: "Great Learning",
    date: "Dec 2024",
    file: "/certificates/Java.pdf"
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Career Credentials",
    date: "May 2026",
    file: "/certificates/DSA.png"
  },
  {
    title: "Industrial Training",
    issuer: "SUMAGO Infotech Pvt. Ltd.",
    date: "2022",
    file: "/certificates/Sumago.jpg"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <nav className="nav">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">JM</span>
          <span>
            Janardan<span className="brand-dot">.</span>
          </span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["about", "skills", "project", "education", "contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={closeMenu}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            )
          )}

          <a className="nav-cta" href="/resume.pdf" download>
            Resume <Download size={15} />
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section id="home" className="hero section">
  <div className="hero-grid">

    <div className="hero-copy">

      <div className="eyebrow">
        <span className="pulse"></span>
        OPEN TO JAVA DEVELOPER OPPORTUNITIES
      </div>

      <p className="hero-kicker">JAVA DEVELOPER</p>

      <h1>
        I build backend applications with{" "}
        <span>Java & Spring Boot.</span>
      </h1>

      <p className="hero-text">
        I'm Janardan Magadum, a Java Developer with hands-on experience
        developing REST APIs, working with JPA/Hibernate and MySQL, and
        contributing to a team-based Vehicle Configurator project.
      </p>

      <div className="hero-actions">

        <a className="button primary" href="#project">
          Explore My Work
          <ArrowUpRight size={17} />
        </a>

        <a
          className="button secondary"
          href="/Janardan_Magadum_Resume.pdf"
          download
        >
          View Resume
          <Download size={17} />
        </a>

      </div>

      <div className="quick-links">

        <a
          href="https://github.com/janardanmagadum-spec"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={18} />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/janardan-magadum-875848322"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={18} />
          LinkedIn
        </a>

      </div>

    </div>

    <div className="hero-visual">

      <div className="photo-glow"></div>

      <div className="photo-card">

        <div className="photo-topline">
          <span>DEVELOPER</span>
          <span>2026</span>
        </div>

        <img
          src="/profile.jpg"
          alt="Janardan Magadum"
        />

        <div className="photo-caption">
          <strong>Janardan Magadum</strong>
          <span></span>
        </div>

      </div>

      <div className="floating-card stack-card">
        <span>Primary Stack</span>
        <strong>Java · Spring Boot</strong>
      </div>

      <div className="floating-card api-card">
        <span>Specialization</span>
        <strong>Backend · REST APIs</strong>
      </div>

    </div>

  </div>

  <a className="scroll-hint" href="#about">
    <ArrowDown size={17} />
    Scroll to explore
  </a>

</section>

        {/* ABOUT */}
        <section id="about" className="section split-section">
  <div className="section-label">ABOUT</div>

  <div className="section-content">

    <h2>
      I enjoy turning requirements into working software.
    </h2>

    <p className="lead">
      I'm a Java Developer with a background in Computer Science and
      hands-on experience gained through PG-DAC and team-based software
      development.
    </p>

    <p>
      During my development journey, I have worked with Java, Spring Boot,
      REST APIs, JPA/Hibernate and MySQL. My recent project experience
      includes contributing to the backend of a Vehicle Configurator,
      where I worked with application logic, database structures,
      APIs and Git-based team collaboration.
    </p>

    <p>
      I'm currently focused on strengthening my Java backend development,
      problem-solving and software engineering skills while looking for
      opportunities where I can learn, contribute and grow as a developer.
    </p>

    <div className="stat-row">

      <div>
        <strong>Java</strong>
        <span>Primary language</span>
      </div>

      <div>
        <strong>Spring Boot</strong>
        <span>Backend development</span>
      </div>

      <div>
        <strong>REST APIs</strong>
        <span>Application integration</span>
      </div>

    </div>

  </div>
</section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section-label">TOOLKIT</div>

          <div className="section-heading">
            <div>
              <h2>Technologies I work with.</h2>
              <p>
                Focused rather than overloaded — the stack I’m building
                depth in.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {skills.map(({ name, group, icon: Icon, description }) => (
  <div className="skill-card" key={name}>

    <div className="skill-icon">
      <Icon size={20} />
    </div>

    <div className="skill-info">
      <strong>{name}</strong>
      <span>{group}</span>
      <p>{description}</p>
    </div>

  </div>
))}
          </div>
        </section>

        {/* PROJECT */}
        <section id="project" className="section project-section">
  <div className="section-label">
    FEATURED PROJECT
  </div>

  <div className="project-card">

    <div className="project-number">
      01
    </div>

    <div className="project-main">

      <div className="project-meta">
        TEAM PROJECT · JUL 2026 — AUG 2026
      </div>

      <h2>
        Vehicle Configurator
      </h2>

      <p className="project-description">
        A web-based vehicle configuration system designed to allow users
        to select vehicle segments, manufacturers, models and components
        based on configuration requirements and business rules.
      </p>

      <div className="project-points">

        <div>
          <span>01</span>
          Contributed to the backend application logic using Java and
          Spring Boot.
        </div>

        <div>
          <span>02</span>
          Designed and integrated MySQL database structures for managing
          vehicle configuration data.
        </div>

        <div>
          <span>03</span>
          Developed RESTful APIs to support communication between the
          frontend and backend.
        </div>

        <div>
          <span>04</span>
          Worked with Hibernate/JPA for persistence and database
          interaction.
        </div>

        <div>
          <span>05</span>
          Collaborated with team members using Git for branching,
          version control and integration.
        </div>

      </div>

      <div className="tech-tags">

        {[
          "Java",
          "Spring Boot",
          "Hibernate",
          "JPA",
          "MySQL",
          "REST APIs",
          "Git"
        ].map((t) => (
          <span key={t}>
            {t}
          </span>
        ))}

      </div>

      <div className="project-actions">

        <a
          className="button primary"
          href="https://github.com/janardanmagadum-spec/Vehicle_Configuration_Group9/tree/janardanmagadum-spec-patch-1"
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub
          <Github size={17} />
        </a>

        <a
          className="button secondary"
          href="#contact"
        >
          Discuss the project
          <ArrowUpRight size={17} />
        </a>

      </div>

    </div>

    <div className="project-side">

      <div className="project-highlight">

        <span className="highlight-label">
          PROJECT FOCUS
        </span>

        <h3>
          Configuration-driven
          vehicle selection
        </h3>

        <p>
          The system applies configuration requirements and business
          rules while managing relationships between vehicle segments,
          manufacturers, models and components.
        </p>

        <div className="architecture-list">

          <div>
            <span>01</span>
            <strong>Frontend</strong>
            <small>User interaction</small>
          </div>

          <div>
            <span>02</span>
            <strong>REST API</strong>
            <small>Application communication</small>
          </div>

          <div>
            <span>03</span>
            <strong>Backend</strong>
            <small>Business logic</small>
          </div>

          <div>
            <span>04</span>
            <strong>MySQL</strong>
            <small>Persistent data</small>
          </div>

        </div>

      </div>

    </div>

  </div>
</section>

        {/* EDUCATION */}
        <section id="education" className="section">
  <div className="section-label">
    EDUCATION & CREDENTIALS
  </div>

  <div className="section-heading">
    <div>
      <h2>Education & certifications.</h2>
      <p>
        A combination of academic foundation, structured training and
        continuous learning.
      </p>
    </div>
  </div>

  <div className="timeline">

    <div className="timeline-item">

      <div className="timeline-icon">
        <GraduationCap size={20} />
      </div>

      <div className="timeline-content">

        <span className="date">
          FEB 2026 — AUG 2026
        </span>

        <h3>
          PG-DAC — Advanced Computing
        </h3>

        <p>
          Centre for Development of Advanced Computing (C-DAC)
        </p>

        <span className="education-highlight">
          Grade: 73.75%
        </span>

      </div>

    </div>

    <div className="timeline-item">

      <div className="timeline-icon">
        <GraduationCap size={20} />
      </div>

      <div className="timeline-content">

        <span className="date">
          NOV 2022 — MAY 2025
        </span>

        <h3>
          B.E. — Computer Science (AI & ML)
        </h3>

        <p>
          University of Mumbai
        </p>

      </div>

    </div>

  </div>

  <div className="credentials-heading">
    <span>CONTINUOUS LEARNING</span>
    <h3>Certifications</h3>
  </div>

  <div className="cert-grid">

    {certifications.map((c) => (
  <article className="cert-card" key={c.title}>

    <span className="cert-date">
      {c.date}
    </span>

    <h3>
      {c.title}
    </h3>

    <p>
      {c.issuer}
    </p>

    <a
      className="certificate-link"
      href={c.file}
      target="_blank"
      rel="noreferrer"
    >
      View Certificate
      <ArrowUpRight size={15} />
    </a>

  </article>
))}

  </div>

</section>

        {/* CONTACT */}
        <section id="contact" className="section contact-section">
  <div className="contact-box">

    <div className="contact-content">

      <div className="section-label">
        CONTACT
      </div>

      <h2>
        Let's build something useful.
      </h2>

      <p>
        I'm currently looking for entry-level Java Developer opportunities.
        If you're a recruiter, hiring manager, developer, or someone
        interested in my work, I'd be happy to connect.
      </p>

      <div className="contact-links">

        <a href="mailto:janardanmagadum@gmail.com">
          <Mail size={18} />
          <span>janardanmagadum@gmail.com</span>
        </a>

        <a
          href="https://www.linkedin.com/in/janardan-magadum-875848322"
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={18} />
          <span>LinkedIn</span>
        </a>

        <a
          href="https://github.com/janardanmagadum-spec"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={18} />
          <span>GitHub</span>
        </a>

      </div>

    </div>

    <a
      className="button primary large"
      href="mailto:janardanmagadum@gmail.com"
    >
      Get in touch
      <ArrowUpRight size={18} />
    </a>

  </div>
</section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2026 Janardan Magadum</span>

        <span>Code. Learn. Improve. Repeat.</span>

        <a href="#home" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);