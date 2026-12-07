
"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Mail,
  Menu,
  X,
  Code2,
  Sparkles,
  Globe,
} from "lucide-react";
import { useState } from "react";

const githubProfiles = [
  {
    name: "Primary GitHub",
    username: "raghavsngh17",
    link: "https://github.com/raghavsngh17",
  },
  {
    name: "Projects GitHub",
    username: "rk30710001-collab",
    link: "https://github.com/rk30710001-collab",
  },
];

const skills = [
  "Java", "Python", "JavaScript", "Kotlin", "C++",
  "HTML", "CSS", "React.js", "Next.js",
  "Generative AI", "Machine Learning", "CGCNN",
  "Firebase", "Supabase", "Git", "GitHub",
];

const projects = [
  {
    number: "01",
    name: "VYOM AI",
    category: "AI POWERED ASSISTANT",
    description:
      "An AI assistant featuring conversational support, web search, deep research, image generation and analysis, and document interaction.",
    tech: ["Next.js", "TypeScript", "AI APIs", "Supabase"],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&q=85",
    imageAlt: "Abstract artificial intelligence technology",
    link: "https://aivyom.vercel.app/",
    label: "Visit Website",
    repositories: [
      {
        label: "Frontend",
        link: "https://github.com/rk30710001-collab/VYOM-AI-Frontend",
      },
      {
        label: "Backend",
        link: "https://github.com/rk30710001-collab/VYOM-AI-Backend",
      },
    ],
    color: "violet",
  },
  {
    number: "02",
    name: "CANDID",
    category: "ANONYMOUS SOCIAL PLATFORM",
    description:
      "An anonymous sharing platform with authentication, posts, categories, image uploads, reporting and admin features.",
    tech: ["React.js", "JavaScript", "Firebase", "Tailwind CSS"],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85",
    imageAlt: "People collaborating on a digital platform",
    link: "https://candid-16ee6.web.app/",
    label: "Visit Website",
    repositories: [],
    color: "blue",
  },
  {
    number: "03",
    name: "CGCNN",
    category: "MACHINE LEARNING",
    description:
      "Exploring machine-learning approaches to predict material bulk modulus from atomic structures using crystal graph neural networks.",
    tech: ["Python", "PyTorch", "PyTorch Geometric", "JARVIS"],
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1000&q=85",
    imageAlt: "Scientific laboratory and research equipment",
    link: "https://github.com/241107140001/AI-MatSci-Lab-raghav",
    label: "View Repository",
    repositories: [],
    color: "cyan",
  },
  {
    number: "04",
    name: "College Complaint System",
    category: "FULL STACK WEB APPLICATION",
    description:
      "A college complaint portal for submitting issues with photos, tracking complaint status, staff assignment and administration.",
    tech: ["Java", "Maven", "Tomcat", "MySQL"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=85",
    imageAlt: "Web analytics dashboard on a computer screen",
    link: "https://centurion-complain.vercel.app/",
    label: "Visit Website",
    repositories: [],
    color: "pink",
  },
  {
    number: "05",
    name: "RiverLink India",
    category: "ANDROID APPLICATION",
    description:
      "An Android application presenting river-interlinking information through modern mobile screens.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3"],
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1000&q=85",
    imageAlt: "Flowing river and natural water landscape",
    link: "",
    label: "Mobile Project",
    repositories: [],
    color: "green",
  },
];

const experience = [
  {
    role: "AI Prompt Engineering Intern",
    company: "InAmigos Foundation",
    date: "September 2026",
    description:
      "Practiced prompt design to produce clear and relevant outputs from generative AI tools and explored AI-assisted problem-solving.",
  },
  {
    role: "AI Web Development Intern",
    company: "InAmigos Foundation",
    date: "September 2026",
    description:
      "Explored AI integration in web applications and developed foundational understanding of interactive web experiences.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="portfolio">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-overlay" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          R<span>.</span>S
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
        </nav>

        <a href="#contact" className="nav-contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero section-container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            COMPUTER SCIENCE ENGINEERING STUDENT
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-title">
            Raghav
            <br />
            <span>Singh.</span>
          </h1>

          <div className="hero-role">
            <span className="role-line" />
            FULL STACK DEVELOPER
          </div>

          <p className="hero-description">
            I build digital experiences by combining web development,
            artificial intelligence and creative problem-solving.
            Passionate about turning ideas into practical software solutions.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me <Mail size={17} />
            </a>
          </div>

          <div className="hero-socials">
            <span>CONNECT WITH ME</span>
            <a
              href="https://github.com/raghavsngh17"
              target="_blank"
              rel="noreferrer"
              aria-label="Primary GitHub"
              title="GitHub - raghavsngh17"
            >
              <Code2 size={19} />
            </a>
            <a
              href="https://github.com/rk30710001-collab"
              target="_blank"
              rel="noreferrer"
              aria-label="Projects GitHub"
              title="GitHub - rk30710001-collab"
            >
              <Code2 size={19} />
            </a>
            <a
              href="https://www.linkedin.com/in/raghavsingh17/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn Profile"
            >
              <Globe size={19} />
            </a>
            <a href="mailto:rk3071456@gmail.com" aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="floating-chip chip-top">
            <Code2 size={17} /> BUILDING THE FUTURE
          </div>

          <div className="profile-frame">
            <div className="profile-glow" />
            <div className="profile-image">
              <Image
                src="/profile.png"
                alt="Raghav Singh - Full Stack Developer"
                fill
                priority
                sizes="(max-width: 768px) 75vw, 420px"
                className="profile-photo"
              />
            </div>
            <div className="profile-ring" />
          </div>

          <div className="floating-chip chip-bottom">
            <Sparkles size={17} /> CREATIVITY × TECHNOLOGY
          </div>

          <div className="floating-card card-one">
            <span>01</span>
            <strong>Web Development</strong>
          </div>

          <div className="floating-card card-two">
            <span>02</span>
            <strong>Artificial Intelligence</strong>
          </div>

          <div className="visual-caption">
            <span>DESIGN. DEVELOP. INNOVATE.</span>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE <ArrowDown size={15} />
        </a>

        <div className="hero-index">PORTFOLIO / 2026</div>
      </section>

      {/* ABOUT */}
      <section className="content-section section-container" id="about">
        <div className="section-heading">
          <span className="eyebrow">01 / ABOUT ME</span>
          <h2>
            Turning ideas into
            <br />
            <span>digital reality.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p className="large-copy">
              I'm Raghav Singh, a Computer Science Engineering diploma
              student and aspiring full stack developer.
            </p>
            <p>
              My interests lie in building AI-powered applications,
              interactive web experiences and practical software solutions.
              I enjoy exploring new technologies and learning by building
              real-world projects.
            </p>
            <a href="#projects" className="text-link">
              Discover my projects <ArrowRight size={17} />
            </a>
          </div>

          <div className="education-card glass-card">
            <span className="card-label">EDUCATION</span>
            <div className="education-icon">
              <Code2 size={25} />
            </div>
            <h3>Diploma in Computer Science Engineering</h3>
            <p>Centurion University of Technology and Management</p>
            <span className="education-location">
              Paralakhemundi, Odisha
            </span>
            <div className="education-footer">
              <span>Currently Pursuing · 6th Semester</span>
              <span>CGPA 8.75*</span>
            </div>
            <small>*As stated in the supplied resume.</small>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="content-section section-container" id="skills">
        <div className="section-heading">
          <span className="eyebrow">02 / TECH STACK</span>
          <h2>
            Tools I use to
            <br />
            <span>create & innovate.</span>
          </h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{skill}</span>
              <ArrowUpRight size={15} className="skill-arrow" />
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="content-section section-container" id="projects">
        <div className="section-heading">
          <span className="eyebrow">03 / SELECTED WORK</span>
          <h2>
            Things I've
            <br />
            <span>built & explored.</span>
          </h2>
          <p className="section-subtitle">
            A selection of my development and machine learning projects.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card project-${project.color}`}
              key={project.number}
            >
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <ArrowUpRight size={21} />
              </div>

              <div
                className="project-art"
                style={{
                  position: "relative",
                  width: "100%",
                  height: "190px",
                  overflow: "hidden",
                  borderRadius: "14px",
                  marginBottom: "22px",
                  background: "#17152b",
                }}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.5s ease",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, transparent 45%, rgba(8, 8, 20, 0.65) 100%)",
                    pointerEvents: "none",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "15px",
                    color: "#fff",
                    fontSize: "12px",
                    letterSpacing: "2px",
                    fontWeight: 700,
                  }}
                >
                  PROJECT {project.number}
                </span>
              </div>

              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              {project.link ? (
                <a
  href={project.link}
  target="_blank"
  rel="noopener noreferrer"
  className="project-link"
>
  <span>Visit Website</span>
  <span className="project-link-icon">
    <ExternalLink size={18} />
  </span>
</a>
              ) : (
                <span className="project-link project-status">
                  {project.label}
                </span>
              )}

              {project.repositories.length > 0 && (
                <div className="project-repositories">
                  {project.repositories.map((repo) => (
                    <a
                      key={repo.label}
                      href={repo.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Code2 size={16} />
                      {repo.label} Repository
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* GITHUB PROFILES */}
      <section className="content-section section-container" id="github">
        <div className="section-heading">
          <span className="eyebrow">04 / OPEN SOURCE & CODE</span>
          <h2>
            Explore my
            <br />
            <span>GitHub profiles.</span>
          </h2>
          <p className="section-subtitle">
            Find my repositories, experiments and development work across my
            GitHub accounts.
          </p>
        </div>

        <div className="skills-grid">
          {githubProfiles.map((profile) => (
            <a
              href={profile.link}
              target="_blank"
              rel="noreferrer"
              className="skill-card github-profile-card"
              key={profile.username}
            >
              <Code2 size={22} />
              <span>
                <strong>{profile.name}</strong>
                <br />
                {profile.username}
              </span>
              <ArrowUpRight size={17} className="skill-arrow" />
            </a>
          ))}
        </div>

        <a
          href="https://github.com/241107140001/AI-MatSci-Lab-raghav"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          Explore CGCNN repository <ArrowUpRight size={17} />
        </a>
      </section>

      {/* EXPERIENCE */}
      <section
        className="content-section section-container"
        id="experience"
      >
        <div className="section-heading">
          <span className="eyebrow">05 / EXPERIENCE</span>
          <h2>
            Learning through
            <br />
            <span>real-world work.</span>
          </h2>
        </div>

        <div className="timeline">
          {experience.map((item, index) => (
            <div className="timeline-item" key={item.role}>
              <div className="timeline-marker">{index + 1}</div>
              <div className="timeline-content glass-card">
                <span className="timeline-date">{item.date}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section-container" id="contact">
        <span className="eyebrow">06 / GET IN TOUCH</span>
        <h2>
          Have an idea?
          <br />
          <span>Let's build it.</span>
        </h2>
        <p>
          Interested in collaborating, discussing technology or exploring
          opportunities? Feel free to reach out.
        </p>

        <a
          href="mailto:rk3071456@gmail.com"
          className="primary-btn contact-btn"
        >
          Say Hello <ArrowUpRight size={19} />
        </a>

        <div className="contact-details">
          <a href="mailto:rk3071456@gmail.com">
            <Mail size={17} /> rk3071456@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/raghavsingh17/"
            target="_blank"
            rel="noreferrer"
          >
            <Globe size={17} /> LinkedIn Profile
          </a>
          <span>Begusarai, Bihar, India</span>
        </div>

        <div className="contact-details github-contact-links">
          {githubProfiles.map((profile) => (
            <a
              key={profile.username}
              href={profile.link}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} /> {profile.username}
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer section-container">
        <a href="#home" className="brand">
          R<span>.</span>S
        </a>
        <p>Designed & developed by Raghav Singh © 2026</p>
        <a
          href="https://github.com/raghavsngh17"
          target="_blank"
          rel="noreferrer"
          className="back-top"
        >
          GITHUB <ArrowUpRight size={14} />
        </a>
      </footer>
    </main>
  );
}
