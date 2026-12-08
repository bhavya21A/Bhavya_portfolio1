import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Code2,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MousePointer2,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  achievements,
  certifications,
  education,
  experiences,
  navItems,
  profile,
  projects,
  skillGroups,
} from "./data/portfolio.js";

const filters = [
  ["all", "Everything"],
  ["interactive", "Interactive"],
  ["product", "Products"],
  ["experiments", "Experiments"],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting);
    }, { threshold: 0, rootMargin: "-72px 0px 0px 0px" });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={"site-header" + (scrolled ? " is-scrolled" : "")}>
      <a className="wordmark" href="#home" aria-label="Bhavya Shukla — home">
        <span className="wordmark-symbol">b<span>.</span></span>
        <span className="wordmark-name">BHAVYA SHUKLA</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {navItems.map(([label, id]) => (
          <a key={id} href={"#" + id} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Say hello <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero page-wrap" id="home">
      <div className="hero-copy reveal-on-scroll">
        <div className="availability">
          <span className="availability-dot"></span>
          CREATIVE FRONTEND DEVELOPER
        </div>
        <p className="hero-kicker">A little design instinct. A lot of curiosity.</p>
        <h1>
          I make the web<br />
          feel a little more <em>alive.</em>
        </h1>
        <div className="hero-bottom">
          <p className="hero-intro">
            I’m Bhavya — a frontend-focused developer who turns ideas into expressive,
            interactive and useful digital experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#contact">Let’s talk <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>

      <div className="hero-art reveal-on-scroll" aria-label="A preview of selected creative projects">
        <div className="hero-art-note note-top"><span>01 / 03</span> DESIGN × CODE × PLAY</div>
        <div className="hero-art-stage">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <div className="hero-sticker sticker-star"><Asterisk size={48} strokeWidth={1.4} /></div>
          <div className="hero-sticker sticker-type">MAKE<br />IT<br /><em>matter.</em></div>
          <div className="hero-mini-card mini-frame">
            <div className="mini-frame-top"><span>FRAME / 001</span><span>● REC</span></div>
            <div className="mini-frame-scene"><span></span><i></i><b></b></div>
            <div className="mini-frame-bottom">A STORY IN MOTION <ArrowUpRight size={13} /></div>
          </div>
          <div className="hero-mini-card mini-mood">
            <span className="mini-mood-label">MOOD®</span>
            <div className="mini-mood-shapes"><i></i><b></b><span></span></div>
            <strong>GOOD<br />THINGS<br /><em>happen.</em></strong>
          </div>
          <span className="hero-art-caption">A playground for thoughtful interfaces ↗</span>
        </div>
        <div className="hero-art-note note-bottom"><span>BASED IN INDIA</span><span>AVAILABLE FOR GOOD IDEAS ↗</span></div>
      </div>
      <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
    <div className="signal-strip" aria-label="Design, development and experimentation">
      <div className="signal-track"><span>DESIGN WITH INTENT</span><Asterisk size={16} /><span>BUILD WITH CURIOSITY</span><Asterisk size={16} /><span>DETAILS THAT MATTER</span><Asterisk size={16} /><span>DESIGN WITH INTENT</span><Asterisk size={16} /><span>BUILD WITH CURIOSITY</span><Asterisk size={16} /></div>
    </div>
  );
}

function SectionIntro({ number, label, title, children }) {
  return (
    <div className="section-intro reveal-on-scroll">
      <div className="section-index"><span>{number}</span><span>{label}</span></div>
      <div className="section-intro-copy">
        <h2>{title}</h2>
        {children ? <p>{children}</p> : null}
      </div>
    </div>
  );
}

function ProjectArtwork({ project }) {
  return (
    <div className={"project-art art-" + project.visual} aria-hidden="true">
      {project.visual === "frame" && (
        <div className="art-frame-window">
          <div className="art-frame-meta"><span>FRAME STUDIO</span><span>SHOT 024 / 08</span></div>
          <div className="art-frame-scene"><div className="scene-sun"></div><div className="scene-hill hill-a"></div><div className="scene-hill hill-b"></div><div className="scene-person"></div></div>
          <div className="art-frame-controls"><span>◉</span><span>00:24:08:12</span><span>PLAYBACK</span></div>
        </div>
      )}
      {project.visual === "mood" && (
        <div className="art-mood-board">
          <span className="mood-board-tag">MOOD® / PLAY MODE</span>
          <div className="mood-board-word">MAKE<br /><i>some</i><br />NOISE<span>!</span></div>
          <div className="mood-board-balloon balloon-a"></div><div className="mood-board-balloon balloon-b"></div><div className="mood-board-flower">✿</div>
          <span className="mood-board-foot">A CREATIVE PLAYGROUND ↗</span>
        </div>
      )}
      {project.visual === "auraan" && (
        <div className="art-player">
          <div className="player-top"><span>auraan</span><span>YOUR SOUND, YOUR SPACE</span></div>
          <div className="player-content"><div className="player-cover"><i></i><b></b><span></span></div><div className="player-track"><small>NOW PLAYING</small><strong>Midnight City</strong><span>M83 · Hurry Up, We're Dreaming</span><div className="player-progress"><i></i></div><div className="player-controls">‹　Ⅱ　›</div></div></div>
          <div className="player-bottom"><span>◖ NOW PLAYING</span><span>♫ QUEUE</span><span>♡ SAVED</span></div>
        </div>
      )}
      {project.visual === "booth" && (
        <div className="art-booth">
          <div className="booth-heading"><span>SNAP BOOTH</span><span>✳</span></div>
          <div className="booth-strip"><div className="booth-shot shot-one">✳</div><div className="booth-shot shot-two">☺</div><div className="booth-shot shot-three">✦</div></div>
          <div className="booth-stamp">SMILE<br />PLEASE!</div>
          <span className="booth-footer">CAPTURE A LITTLE JOY.</span>
        </div>
      )}
      {project.visual === "bookings" && (
        <div className="art-bookings">
          <div className="booking-top"><span>BOOKING OVERVIEW</span><span className="booking-live">● LIVE</span></div>
          <div className="booking-number"><strong>LIVE</strong><span>booking updates</span></div>
          <div className="booking-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div className="booking-rows"><span>Reservation feed <b>SYNC</b></span><span>Availability <b>TRACK</b></span><span>Updates <b>STREAM</b></span></div>
        </div>
      )}
      {project.visual === "flixly" && (
        <div className="art-flixly">
          <div className="flixly-top"><span>FLIXLY</span><span>DISCOVER YOUR NEXT FILM ↗</span></div>
          <div className="flixly-posters"><div className="poster poster-one"><span>AFTER<br />HOURS</span></div><div className="poster poster-two"><span>THE<br />OTHER<br />SIDE</span></div><div className="poster poster-three"><span>WILD<br />HEART</span></div></div>
          <div className="flixly-bottom"><span>TONIGHT'S PICKS</span><span>01 — 03</span></div>
        </div>
      )}
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState("all");
  const visibleProjects = useMemo(
    () => filter === "all" ? projects : projects.filter((project) => project.category === filter),
    [filter]
  );

  return (
    <section className="work-section section-pad" id="work">
      <div className="page-wrap">
        <SectionIntro number="01" label="SELECTED WORK" title={<>A few things I’ve<br />made along the way<span className="lime-dot">.</span></>}>
          From playful experiments to practical products — each one taught me something worth keeping.
        </SectionIntro>
        <div className="work-toolbar">
          <span>SELECTED PROJECTS / 2024—2026</span>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map(([id, label]) => (
              <button key={id} type="button" className={filter === id ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className={"project-card project-card-" + (index % 2 === 0 ? "wide" : "regular")} key={project.title}>
              <a className="project-art-link" href={project.live || project.github} target="_blank" rel="noreferrer" aria-label={"Open " + project.title}>
                <ProjectArtwork project={project} />
                <span className="project-open"><ArrowUpRight size={20} /></span>
              </a>
              <div className="project-details">
                <div>
                  <p className="project-category">{project.type} <span>·</span> {project.period}</p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                <div className="project-actions">
                  {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={15} /></a> : <span className="project-status">{project.status || "In progress"}</span>}
                  <a href={project.github} target="_blank" rel="noreferrer">Source <Github size={15} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="work-endnote"><span>MORE EXPERIMENTS, ITERATIONS & SIDE QUESTS</span><a href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-wrap">
        <SectionIntro number="02" label="A LITTLE ABOUT ME" title={<>I like finding the<br />interesting way <em>through.</em></>}>
          I’m drawn to the space where design meets technology — where a small interaction can make a product feel considered, and a good idea can become something people actually use.
        </SectionIntro>
        <div className="about-layout">
          <div className="about-statement reveal-on-scroll">
            <span className="about-mark"><Asterisk size={30} /></span>
            <p>“What if this could work a little better?”</p>
            <span>That’s usually where I start.</span>
          </div>
          <div className="about-copy reveal-on-scroll">
            <p>I look at what already exists, notice what feels missing or unnecessarily difficult, and try to make the experience clearer, more useful or simply more delightful.</p>
            <p>I enjoy building interfaces with personality, exploring motion and interaction, and using AI as a practical partner for research, iteration and prototyping — without letting it make the decisions for me.</p>
            <a className="underlined-link" href={profile.linkedin} target="_blank" rel="noreferrer">A little more on LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const icons = [Code2, Layers3, MousePointer2];
  return (
    <section className="skills-section section-pad" id="skills">
      <div className="page-wrap">
        <SectionIntro number="03" label="WHAT I BRING" title={<>Curious by nature.<br /><em>Hands-on</em> by default.</>}>
          I’m most at home bringing the interface to life, then learning whatever the product needs next.
        </SectionIntro>
        <div className="capability-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index] || Sparkles;
            return (
              <article className="capability-card reveal-on-scroll" key={group.title}>
                <div className="capability-top"><span>0{index + 1}</span><Icon size={22} strokeWidth={1.5} /></div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="capability-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section section-pad" id="experience">
      <div className="page-wrap">
        <SectionIntro number="04" label="EXPERIENCE & COMMUNITY" title={<>Good work is a<br />team sport<span className="lime-dot">.</span></>}>
          A mix of building, leading, learning and helping ideas move forward with other people.
        </SectionIntro>
        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-item reveal-on-scroll" key={item.org + item.role}>
              <div className="experience-count">0{index + 1}</div>
              <div className="experience-main">
                <p className="experience-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="experience-org">{item.org}</p>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
              <ArrowUpRight className="experience-arrow" size={20} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="learning-section section-pad" id="learning">
      <div className="page-wrap learning-grid">
        <div>
          <SectionIntro number="05" label="LEARNING & CREDENTIALS" title={<>Always adding<br />another layer.</>} />
          <div className="education-block">
            <span>EDUCATION</span>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
          </div>
        </div>
        <div className="learning-right">
          <div className="learning-heading"><span>CERTIFICATIONS</span><span>SELECTED</span></div>
          <ul className="cert-list">{certifications.map((item) => <li key={item}><span>{item}</span><ArrowUpRight size={15} /></li>)}</ul>
          <div className="achievement-note"><Sparkles size={18} /><p>{achievements[0]}</p></div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="page-wrap">
        <div className="contact-panel reveal-on-scroll">
          <div className="contact-topline"><span>06 / YOUR TURN</span><span>OPEN TO GOOD CONVERSATIONS</span></div>
          <h2>Have a good<br /><em>one in mind?</em></h2>
          <div className="contact-bottom">
            <p>Whether it’s a role, a collaboration or an idea that needs a frontend — I’d love to hear about it.</p>
            <a className="contact-email" href={"mailto:" + profile.email}>{profile.email} <ArrowUpRight size={19} /></a>
          </div>
          <Asterisk className="contact-spark" size={100} strokeWidth={0.8} />
        </div>
        <footer className="site-footer">
          <a className="footer-wordmark" href="#home">bhavya<span>.</span></a>
          <p>Made with curiosity, care & a little bit of code.</p>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
            <a href={"mailto:" + profile.email}>Email <ArrowUpRight size={14} /></a>
          </div>
          <span className="copyright">© {new Date().getFullYear()} BHAVYA SHUKLA</span>
        </footer>
      </div>
    </section>
  );
}

function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Learning />
        <Contact />
      </main>
    </>
  );
}

export default App;
