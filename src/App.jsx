import { useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
  FaDownload,
  FaExternalLinkAlt,
  FaCode,
  FaServer,
  FaTools,
  FaDatabase,
} from "react-icons/fa";

const projects = [
  {
    name: "Part Time Connect",
    description:
      "The Part-Time Job Finder App connects job seekers and recruiters for part-time opportunities. Users can post jobs, apply, track applications, and schedule interviews.",
    tech: ["HTML", "CSS", "JavaScript", "MERN"],
    github: "https://github.com/piyush7828/Part-Time-Connect",
    demo: "",
  },
  {
    name: "Map Nest",
    description:
      "Web-based navigation platform enabling location search, route guidance, and interactive mapping using modern frontend, backend, and database technologies.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/piyush7828/MapNest",
    demo: "",
  },
  {
    name: "Employee Management System",
    description:
      "A web-based application built using React to manage employee records efficiently with add, update, delete, and view operations in a structured manner.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "MySQL"],
    github: "https://github.com/piyush7828/Employee-Management-System",
    demo: "",
  },
];

export default function App() {
  const [cursor, setCursor] = useState({ x: -200, y: -200 });

  return (
    <div
      className="site"
      onMouseMove={(event) =>
        setCursor({ x: event.clientX, y: event.clientY })
      }
    >
      <div
        className="cursor-glow"
        style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
      />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <header className="navbar">
        <nav className="container nav-inner">
          <h1 className="brand">Piyush Patidar</h1>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main className="container main">
        <section className="hero reveal">
          <div className="hero-content">
            <p className="pill">Web Developer</p>
            <h2>Crafting modern, interactive web experiences.</h2>
            <p className="hero-text">
              Aspiring web developer with a strong interest in creating clean
              and interactive user experiences. Skilled in frontend
              technologies and continuously learning new tools to build
              efficient applications.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">View Projects</a>
              <a href="#contact" className="btn btn-ghost">Contact Me</a>
            </div>
          </div>
          <div className="hero-photo">
            <div className="photo-frame">
              <div className="photo-placeholder">
                Profile Photo
                <br />
                (Add `public/profile.jpg`)
              </div>
            </div>
          </div>
        </section>

        <section className="tech-strip reveal">
          <div className="tech-track">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
            <span>MySQL</span>
            <span>Git</span>
            <span>GitHub</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
            <span>MySQL</span>
            <span>Git</span>
            <span>GitHub</span>
          </div>
        </section>

        <section id="about" className="glass reveal">
          <h3>About Me</h3>
          <p>
            I am a Computer Science student passionate about web development and
            creating modern, responsive websites. During my internship I gained
            practical experience in developing and managing real-world projects.
            I am always learning new technologies and looking for opportunities
            to grow as a developer.
          </p>
          <div className="about-grid">
            <div><span>College:</span> Parul University</div>
            <div><span>Year:</span> 4th Year</div>
            <div className="full">
              <span>Goal:</span> To secure a challenging role as a web
              developer where I can enhance my skills and contribute to
              meaningful projects.
            </div>
          </div>
        </section>

        <section id="skills" className="reveal">
          <h3>Skills</h3>
          <div className="skills-grid">
            <article className="glass skill-card">
              <h4><FaCode /> Frontend</h4>
              <p>HTML | CSS | JavaScript | React</p>
            </article>
            <article className="glass skill-card">
              <h4><FaServer /> Backend</h4>
              <p>Node.js | Express.js</p>
            </article>
            <article className="glass skill-card">
              <h4><FaDatabase /> Databases</h4>
              <p>MongoDB | MySQL</p>
            </article>
            <article className="glass skill-card">
              <h4><FaTools /> Tools</h4>
              <p>Git | GitHub | VS Code | Command Line</p>
            </article>
            <article className="glass skill-card">
              <h4><FaTools /> Other Skills</h4>
              <p>Communication | Team Work | Time Management</p>
            </article>
          </div>
        </section>

        <section id="projects" className="reveal">
          <h3>Featured Projects</h3>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article key={project.name} className="glass project-card">
                <div className={`project-visual visual-${index + 1}`}>
                  <span>Live Project Preview</span>
                </div>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <small>Tech: {project.tech.join(", ")}</small>
                <div className="project-actions">
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost btn-small">
                    <FaGithub /> GitHub
                  </a>
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary btn-small">
                      <FaExternalLinkAlt /> Demo
                    </a>
                  ) : (
                    <span className="demo-soon">Demo Soon</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="glass resume reveal">
          <h3>Resume</h3>
          <p>Download my latest resume to know more about my technical profile.</p>
          <a href="/Resume.pdf" download className="btn btn-primary">
            <FaDownload /> Download Resume
          </a>
        </section>

        <section id="contact" className="glass contact reveal">
          <h3>Contact</h3>
          <div className="contact-list">
            <a href="mailto:piyushpatidar4775@gmail.com"><FaEnvelope /> piyushpatidar4775@gmail.com</a>
            <a href="tel:7828697593"><FaPhoneAlt /> 7828697593</a>
            <a href="https://www.linkedin.com/in/piyush-patidar-212a23224?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noreferrer">
              <FaLinkedin /> LinkedIn
            </a>
            <a href="https://github.com/piyush7828" target="_blank" rel="noreferrer">
              <FaGithub /> GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
