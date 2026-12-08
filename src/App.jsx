import { useEffect, useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Code2,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Monitor,
  Moon,
  Phone,
  Send,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import { experiences, navItems, projects, services, skills } from "./data";

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: "easeOut" } },
};
const heroRoles = ["a MERN Stack Developer.", "a Python Developer."];
const coreSkillNames = new Set(["React.js", "Node.js", "Express.js", "MongoDB", "Python"]);

function Logo({ showName = true }) {
  return (
    <a className="brand" href="#home" aria-label="Aryan Choubey home">
      <img className="brand-mark" src="/brand/aryan-choubey-mark.png" alt="" width="39" height="39" />
      {showName && <span>Aryan Choubey</span>}
    </a>
  );
}

function Preloader() {
  return (
    <motion.div
      className="preloader"
      role="status"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
    >
      <div className="preloader-content">
        <div className="preloader-emblem" aria-hidden="true">
          <span className="preloader-emblem-backplate" />
          <img
            className="preloader-mark"
            src="/brand/aryan-choubey-mark.png"
            alt=""
            width="72"
            height="72"
          />
        </div>
        <span className="preloader-title" aria-hidden="true">
          {"IDEAS, BUILT WELL.".split("").map((letter, index) => (
            <span key={`${letter}-${index}`} style={{ "--letter-index": index }}>{letter}</span>
          ))}
        </span>
        <div className="preloader-progress">
          <span />
        </div>
        <span className="preloader-status">ARYAN</span>
      </div>
    </motion.div>
  );
}

function ResumeButton({ compact = false }) {
  return (
    <a
      className={`button button-primary resume-button${compact ? " button-small" : ""}`}
      href="https://drive.google.com/file/d/1V1Dt-kxrCqr9IYiSmZhcqswZYAloqSIL/view"
      target="_blank"
      rel="noreferrer"
      aria-label="View Aryan's resume"
      title="View resume PDF"
    >
      <ArrowUpRight size={compact ? 15 : 16} />
      <span>View Resume</span>
    </a>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
      <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}

function Navbar({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Logo showName={false} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a
              className={activeSection === id ? "nav-link active" : "nav-link"}
              href={`#${id}`}
              key={id}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <ResumeButton compact />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navItems.map(([label, id]) => (
              <a
                href={`#${id}`}
                key={id}
                onClick={() => setMenuOpen(false)}
                className={activeSection === id ? "active" : ""}
              >
                {label}<ArrowRight size={15} />
              </a>
            ))}
            <ResumeButton />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function SocialLinks({ iconOnly = false }) {
  return (
    <div className={`social-links${iconOnly ? " social-links-icons" : ""}`} aria-label="Contact links">
      <a href="mailto:aryanchoubey878@gmail.com" aria-label="Email aryanchoubey878@gmail.com" title="Email aryanchoubey878@gmail.com">
        <Mail size={18} aria-hidden="true" />
        {!iconOnly && <span>Email me</span>}
      </a>
      <a href="https://github.com/ARYAN-CHOUBEY09" target="_blank" rel="noreferrer" aria-label="Aryan's GitHub profile">
        <Github size={18} aria-hidden="true" />
        {!iconOnly && <span>GitHub</span>}
      </a>
      <a href="https://www.linkedin.com/in/aryan-choubey-fullstack" target="_blank" rel="noreferrer" aria-label="Aryan's LinkedIn profile">
        <Linkedin size={18} aria-hidden="true" />
        {!iconOnly && <span>LinkedIn</span>}
      </a>
    </div>
  );
}

function SectionTitle({ children, eyebrow, id, action }) {
  return (
    <div className="section-title-row">
      <h2 className="section-title" id={id}>
        <span className="title-accent" />
        {children}
      </h2>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      {action}
    </div>
  );
}

function DeveloperVisual() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="hero-monogram"
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.75 }}
      animate={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -5, 0] }}
      transition={{
        opacity: { duration: reduceMotion ? 0 : 0.45 },
        scale: { duration: reduceMotion ? 0 : 0.5, ease: "easeOut" },
        y: reduceMotion
          ? { duration: 0 }
          : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
      }}
    >
      <img className="hero-logo-mark" src="/brand/aryan-choubey-mark.png" alt="" width="72" height="72" />
    </motion.div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleRole, setVisibleRole] = useState("");
  const [isDeletingRole, setIsDeletingRole] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleRole(heroRoles[0]);
      return undefined;
    }

    const currentRole = heroRoles[roleIndex];
    const delay = isDeletingRole ? 38 : visibleRole === currentRole ? 1250 : 65;
    const roleTimer = window.setTimeout(() => {
      if (isDeletingRole) {
        if (visibleRole.length > 0) {
          setVisibleRole(currentRole.slice(0, visibleRole.length - 1));
        } else {
          setIsDeletingRole(false);
          setRoleIndex((currentIndex) => (currentIndex + 1) % heroRoles.length);
        }
      } else if (visibleRole.length < currentRole.length) {
        setVisibleRole(currentRole.slice(0, visibleRole.length + 1));
      } else {
        setIsDeletingRole(true);
      }
    }, delay);
    return () => window.clearTimeout(roleTimer);
  }, [isDeletingRole, reduceMotion, roleIndex, visibleRole]);

  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.48, ease: "easeOut" },
    },
  };
  const sequenceVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reduceMotion ? 0 : 0.08,
        staggerChildren: reduceMotion ? 0 : 0.11,
      },
    },
  };

  return (
    <section className="hero-grid" id="home">
      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        variants={sequenceVariants}
      >
        <DeveloperVisual />
        <motion.div className="greeting" variants={itemVariants}>
          <span className="greeting-mark" />FULL-STACK DEVELOPMENT <span className="greeting-divider">/</span> INDIA
        </motion.div>
        <motion.h1
          variants={itemVariants}
          aria-label="Hi, I'm Aryan, a MERN Stack Developer and Python Developer."
        >
          Hi, I&apos;m Aryan,
          <br />
          <span className="hero-role-slot" aria-hidden="true">
            <span className="hero-role">{visibleRole}</span>
          </span>
        </motion.h1>
        <motion.p variants={itemVariants}>
          I build thoughtful web applications with React, Node.js, Express,
          MongoDB, and Python—bringing clear interfaces and dependable
          functionality together.
        </motion.p>
        <motion.div className="hero-actions" variants={itemVariants}>
          <a className="button button-primary" href="#contact">
            Get in Touch <ArrowRight size={17} />
          </a>
          <a className="button button-secondary" href="#projects">
            Explore my work <ArrowUpRight size={16} />
          </a>
        </motion.div>
        <motion.div variants={itemVariants}>
          <SocialLinks />
        </motion.div>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <span className="section-eyebrow">01 / ABOUT</span>
        <h2>Good software should feel simple.</h2>
        <p>
          I&apos;m Aryan Choubey, a developer who enjoys turning complex
          requirements into clear, dependable web experiences. My work spans
          MERN development and technical operations, with a focus on building
          useful products and interfaces that feel effortless to use.
        </p>
      </motion.div>
      <motion.article className="about-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <div className="about-card-heading">
          <span>PROFILE SNAPSHOT</span>
          <span>Education · Role · Location</span>
        </div>
        <div className="about-details">
          <div className="about-detail-item">
            <span className="about-detail-icon"><GraduationCap size={19} /></span>
            <span><b>Education</b><small>MCA · Rungta College, Bhilai</small></span>
          </div>
          <div className="about-detail-item">
            <span className="about-detail-icon"><BriefcaseBusiness size={19} /></span>
            <span><b>Currently</b><small>Zone Technical Officer<br />Municipal Corporation Zone 06</small></span>
          </div>
          <div className="about-detail-item">
            <span className="about-detail-icon"><MapPin size={19} /></span>
            <span><b>Based in</b><small>Raipur, Chhattisgarh, India</small></span>
          </div>
        </div>
      </motion.article>
    </section>
  );
}

function SkillsCard() {
  const filters = ["All", "Frontend", "Backend", "Database", "Tools", "Others"];
  const [filter, setFilter] = useState("All");
  const reduceMotion = useReducedMotion();
  const coreSkills = useMemo(
    () => skills.filter((skill) => coreSkillNames.has(skill.name)),
    [],
  );
  const shownSkills = useMemo(
    () => (
      filter === "All"
        ? skills.filter((skill) => !coreSkillNames.has(skill.name))
        : skills.filter((skill) => skill.category === filter)
    ),
    [filter],
  );

  return (
    <motion.section className="card skill-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} id="skills">
      <SectionTitle eyebrow="02 / TOOLKIT">Tech stack &amp; skills</SectionTitle>
      <p className="section-description">The tools I use to design, build, and ship web experiences.</p>
      <div className="filter-list" aria-label="Filter skills">
        {filters.map((item) => (
          <button
            type="button"
            key={item}
            className={filter === item ? "filter-chip selected" : "filter-chip"}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>
      {filter === "All" && (
        <>
          <div className="core-stack-heading">
            <div>
              <span className="skills-group-label">PRIMARY STACK</span>
              <h3>Primary technologies</h3>
            </div>
            <span className="skills-group-count">05 PRIMARY SKILLS</span>
          </div>
          <div className="core-stack-grid">
            {coreSkills.map((skill, index) => (
              <motion.div
                className="core-skill-tile"
                key={skill.name}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: "easeOut" }}
              >
                <span className={`skill-symbol core-skill-symbol ${skill.color}`}>{skill.symbol}</span>
                <span className="core-skill-copy">
                  <small>{skill.displayCategory || skill.category}</small>
                  <strong>{skill.name}</strong>
                </span>
                <ArrowUpRight className="core-skill-arrow" size={16} aria-hidden="true" />
              </motion.div>
            ))}
          </div>
        </>
      )}
      <div className="skill-results-heading">
        <h3>{filter === "All" ? "Additional toolkit" : `${filter} skills`}</h3>
        <span>{String(shownSkills.length).padStart(2, "0")} SKILLS</span>
      </div>
      <div className="skill-grid">
        <AnimatePresence mode="popLayout">
          {shownSkills.map((skill, index) => (
            <motion.div
              className="skill-tile"
              key={skill.name}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, delay: (index % 5) * 0.035, ease: "easeOut" }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.16 } }}
              whileHover={reduceMotion ? undefined : { y: -4, scale: 1.02, transition: { duration: 0.18 } }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className={`skill-symbol ${skill.color}`}>{skill.symbol}</span>
              <span>{skill.name}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

function ExperienceCard() {
  const iconFor = {
    building: <Building2 size={17} />,
    code: <Code2 size={17} />,
    cap: <GraduationCap size={17} />,
  };
  return (
    <motion.section className="card experience-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} id="experience">
      <SectionTitle eyebrow="03 / CAREER">Experience</SectionTitle>
      <p className="section-description">A few steps that have shaped the way I work.</p>
      <div className="timeline">
        {experiences.map((item, index) => {
          const isCurrent = item.date.includes("Present");
          return (
            <article className={`timeline-item${isCurrent ? " is-current" : ""}`} key={item.role}>
              <div className="experience-rail">
                <span className="experience-marker">{iconFor[item.icon]}</span>
                <span className="experience-date">{item.date}</span>
              </div>
              <div className="experience-content">
                <div className="experience-heading">
                  <div className="experience-copy">
                    <span className="experience-index">0{index + 1} / EXPERIENCE</span>
                    <strong>{item.role}</strong>
                    <small>{item.company}</small>
                  </div>
                  {isCurrent && <span className="experience-current">Current</span>}
                </div>
                <ul className="experience-highlights">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </motion.section>
  );
}

function ServicesCard() {
  const iconFor = {
    code: <Code2 />,
    monitor: <Monitor />,
    layers: <Layers3 />,
    wrench: <Wrench />,
  };
  return (
    <motion.section className="card services-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} id="services">
      <SectionTitle eyebrow="04 / WHAT I DO">How I can help</SectionTitle>
      <p className="section-description">From the first interface to the systems behind it.</p>
      <div className="services-grid">
        {services.map((service, index) => (
          <article className={`service-tile ${service.color}`} key={service.title}>
            <div className="service-topline">
              <span className="service-number">0{index + 1}</span>
              <span className="service-icon">{iconFor[service.icon]}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <div className="service-tags">
              {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}

function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <img
        className="project-preview-image"
        src={project.image}
        alt={`${project.title} project screenshot`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div className={`project-preview ${project.theme}`} aria-hidden="true">
      <span className="preview-label">Illustrative preview</span>
      <div className="preview-sidebar"><i /><i /><i /><i /><i /></div>
      <div className="preview-window">
        <div className="preview-topbar"><span /><span /><span /></div>
        <div className="preview-content">
          <span className="preview-heading">{project.preview[0]}</span>
          {project.theme === "crm" ? (
            <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          ) : project.theme === "workflow" ? (
            <div className="workflow-layout">
              <span>{project.preview[1]}</span><i /><span>{project.preview[2]}</span><i /><span>Output</span>
            </div>
          ) : (
            <div className="chat-layout"><span>{project.preview[1]}</span><span>{project.preview[2]}</span><i /><i /></div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectPreview project={project} />
      <h4>{project.title}</h4>
      <div className="project-card-meta">
        <div className="project-role">
          <span className="project-section-label">My role</span>
          <span className="project-ownership">{project.ownership || "Independent build"}</span>
        </div>
        {project.demo && <span className="project-live-status"><i />Live</span>}
      </div>
      <div className="project-overview">
        <span className="project-section-label">Project overview</span>
        <p className="project-description">{project.description}</p>
      </div>
      {project.highlights && project.highlights.length > 0 && (
        <div className="project-contributions">
          <span className="project-section-label">Key contributions</span>
          <ul className="project-highlights">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </div>
      )}
      <div className="project-tag-group">
        <span className="project-section-label">{project.tagLabel || "Tech stack"}</span>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
      {(project.github || project.demo) && (
        <div className="project-links">
          {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Source code <ArrowUpRight size={14} /></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14} /></a>}
        </div>
      )}
    </article>
  );
}

function ProjectsCard() {
  const projectGroups = [
    { title: "Live freelance projects", projects: projects.filter((project) => project.demo) },
    { title: "Independent projects", projects: projects.filter((project) => !project.demo) },
  ];

  return (
    <motion.section className="card projects-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} id="projects">
      <SectionTitle
        eyebrow="05 / SELECTED WORK"
        action={
          <a
            className="projects-count"
            href="https://github.com/ARYAN-CHOUBEY09?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            View all repositories <ArrowUpRight size={15} />
          </a>
        }
      >
        Projects
      </SectionTitle>
      <p className="section-description">Client work and independently built products.</p>
      <div className="project-groups">
        {projectGroups.map((group) => (
          <section className="project-group" key={group.title} aria-label={group.title}>
            <div className="project-group-heading">
              <h3>{group.title}</h3>
              <span>{String(group.projects.length).padStart(2, "0")} projects</span>
            </div>
            <div className="project-grid">
              {group.projects.map((project) => <ProjectCard project={project} key={project.title} />)}
            </div>
          </section>
        ))}
      </div>
    </motion.section>
  );
}

function ContactForm() {
  const [formState, setFormState] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormState("error");
      setStatusMessage("Email delivery is not configured yet. Please email me directly.");
      return;
    }

    setFormState("sending");
    setStatusMessage("");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setFormState("success");
      setStatusMessage("Your message was sent. Thank you for reaching out!");
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setFormState("error");
      setStatusMessage("We couldn’t send your message. Please try again or email me directly.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <div>
          <span className="contact-form-kicker">CONTACT FORM</span>
          <h3>Send a message</h3>
          <p>Share a few details and I&apos;ll be in touch.</p>
        </div>
        <span className="contact-form-symbol" aria-hidden="true"><MessageSquareText size={19} /></span>
      </div>
      <label className="input-wrap">
        <BriefcaseBusiness size={16} aria-hidden="true" />
        <span className="input-field">
          <span className="input-label">Your name</span>
          <input name="from_name" type="text" placeholder="Enter your name" autoComplete="name" required />
        </span>
      </label>
      <label className="input-wrap">
        <Mail size={16} aria-hidden="true" />
        <span className="input-field">
          <span className="input-label">Your email</span>
          <input name="reply_to" type="email" placeholder="you@example.com" autoComplete="email" required />
        </span>
      </label>
      <label className="input-wrap message-wrap">
        <MessageSquareText size={16} aria-hidden="true" />
        <span className="input-field">
          <span className="input-label">Your message</span>
          <textarea name="message" placeholder="What would you like to discuss?" rows="3" required />
        </span>
      </label>
      <button className="button button-primary send-button" type="submit" disabled={formState === "sending"}>
        {formState === "sending" ? "Sending…" : formState === "success" ? "Message Sent" : "Send Message"}
        {formState === "success" ? <Check size={16} /> : <Send size={15} />}
      </button>
      <p className={`form-status ${formState}`} aria-live="polite">{statusMessage}</p>
    </form>
  );
}

function ContactCard() {
  return (
    <motion.section className="card contact-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} id="contact">
      <div className="contact-decoration" aria-hidden="true"><Send size={27} /></div>
      <div className="contact-copy">
        <span className="contact-kicker">06 / GET IN TOUCH</span>
        <h2>Have something<br />good in mind?</h2>
        <p>I&apos;m open to discussing thoughtful projects, opportunities, and ideas. Send me a note and I&apos;ll get back to you.</p>
        <div className="contact-details">
          <a href="mailto:aryanchoubey878@gmail.com"><Mail size={17} />aryanchoubey878@gmail.com</a>
          <a href="tel:+917389958837"><Phone size={17} />+91 73899 58837</a>
          <span><MapPin size={17} />Raipur, Chhattisgarh</span>
        </div>
        <SocialLinks iconOnly />
      </div>
      <ContactForm />
    </motion.section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <Logo />
      <nav aria-label="Footer navigation">
        {navItems.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
      </nav>
      <SocialLinks />
      <p>© {new Date().getFullYear()} Aryan Choubey</p>
    </footer>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    const timerId = window.setTimeout(() => setIsLoading(false), 2350);
    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').setAttribute(
      "content",
      theme === "dark" ? "#0e1511" : "#f5f7f3",
    );
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 100) {
          setActiveSection("home");
          return;
        }
        const visible = entries.filter((entry) => entry.isIntersecting).sort(
          (a, b) => b.boundingClientRect.top - a.boundingClientRect.top,
        )[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AnimatePresence>{isLoading && <Preloader key="portfolio-preloader" />}</AnimatePresence>
      <div className="page-shell">
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        />
        <main>
          <Hero />
          <AboutSection />
          <div className="middle-grid">
            <SkillsCard />
            <ExperienceCard />
            <ServicesCard />
          </div>
          <div className="bottom-grid">
            <ProjectsCard />
            <ContactCard />
          </div>
        </main>
        <Footer />
      </div>
      <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUpRight size={17} /></a>
    </>
  );
}
