import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  ArrowRight, Sparkles, Code2, Layers3, MousePointer2, Smartphone,
} from "lucide-react";
import {
  profile, navItems, projects, skillGroups, experiences, education,
} from "./data/portfolio.js";

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="wordmark" href="#home" aria-label="Bhavya Shukla, home">
        <span className="wordmark-symbol">b<span>.</span></span>
        <span>bhavya shukla</span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  );
}

function Reveal({ children, className = "" }) {
  const [node, setNode] = useState(null);
  useEffect(() => {
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);
  return <div ref={setNode} className={`reveal ${className}`}>{children}</div>;
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="A collage representing creative interface work">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-stamp">INDEPENDENT<br />BY DESIGN</div>
      <div className="art-window">
        <div className="art-window-top"><span /><span /><span /><small>PLAY / EXPLORE / BUILD</small></div>
        <div className="art-window-body">
          <span className="art-kicker">DIGITAL PLAYGROUND — 001</span>
          <strong>Ideas<br />in motion<span>.</span></strong>
          <div className="art-window-bottom"><span>CREATIVE FRONTEND</span><span>2026 ↗</span></div>
        </div>
      </div>
      <div className="art-note note-one">UI / UX<br />WITH A POINT OF VIEW</div>
      <div className="art-note note-two"><span>✳</span> MADE TO<br />BE USED</div>
      <div className="art-cursor"><MousePointer2 size={20} /></div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <Reveal><p className="eyebrow"><span className="availability-dot" /> CREATIVE FRONTEND DEVELOPER <span className="eyebrow-index">— 2026</span></p></Reveal>
        <Reveal className="hero-title-wrap">
          <h1>I make the<br /><span>web feel</span> <em>alive.</em></h1>
        </Reveal>
        <Reveal><p className="hero-intro">I’m Bhavya — a developer drawn to the space where thoughtful design meets useful technology. I build expressive interfaces, interactive experiences and products that solve real problems.</p></Reveal>
        <Reveal>
          <div className="hero-cta">
            <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17} /></a>
            <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
          </div>
        </Reveal>
        <div className="hero-meta"><span>BASED IN INDIA</span><span>DESIGN-MINDED / CODE-DRIVEN</span></div>
      </div>
      <Reveal className="hero-art-wrap"><HeroArtwork /></Reveal>
    </section>
  );
}

function IntroLine() {
  return (
    <section className="statement-band" aria-label="Approach">
      <Reveal>
        <p className="statement-label">A LITTLE ABOUT HOW I WORK</p>
        <h2>Curious by default.<br /><span>Intentional by design.</span></h2>
        <p className="statement-copy">I look at what already exists, notice what could work better, then turn that gap into something people can actually use.</p>
      </Reveal>
    </section>
  );
}

function ProjectArtwork({ project }) {
  return (
    <div className={`project-art project-art--${project.art}`} aria-label={`${project.title} visual artwork`}>
      {project.art === "frame" && <>
        <div className="frame-film"><span>FRAME / 001</span><div className="film-frame"><i /><i /><i /></div><small>SCENE 04 — TAKE 02</small></div>
        <div className="frame-side"><span>STORYBOARD</span><b>04</b><span>SHOT LIST</span><b>12</b></div>
        <div className="art-label">MAKE<br />THE CUT.</div>
      </>}
      {project.art === "mood" && <>
        <div className="mood-shape mood-shape-a" /><div className="mood-shape mood-shape-b" /><div className="mood-shape mood-shape-c" />
        <span className="mood-word">MOOD<span>!</span></span><span className="mood-side">A PLAYFUL DIGITAL WORLD</span>
        <span className="mood-star">✳</span>
      </>}
      {project.art === "auraan" && <>
        <div className="player-card"><div className="player-top"><span>AURAAN RADIO</span><span>● LIVE UI</span></div><div className="album-art"><span>A</span></div><b>Find your frequency.</b><small>YOUR MUSIC. YOUR FLOW.</small><div className="waveform">{Array.from({length: 36}, (_, i) => <i key={i} style={{"--bar": `${18 + ((i * 17) % 64)}%`}} />)}</div><div className="player-controls">◀ <strong>Ⅱ</strong> ▶</div></div>
      </>}
      {project.art === "bookings" && <>
        <div className="booking-sheet"><div className="booking-head"><span>BOOKINGS / TODAY</span><span>↗</span></div><strong>Overview</strong><div className="booking-numbers"><b>08<small>NEW</small></b><b>24<small>ACTIVE</small></b><b>03<small>PENDING</small></b></div><div className="booking-lines"><i /><i /><i /><i /></div><div className="booking-pill">● ALL SYSTEMS READY</div></div>
      </>}
      {project.art === "creovis" && <>
        <div className="creovis-type">C<span>R</span><br />EOVIS<span>.</span></div><div className="creovis-orbit" /><small className="creovis-caption">DIGITAL / BRAND / EXPERIENCE</small>
      </>}
    </div>
  );
}

function Work() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Creative", "Product"];
  const visible = useMemo(() => filter === "All" ? projects : projects.filter(p => p.category === filter), [filter]);
  return (
    <section className="work-section section-wrap" id="work">
      <div className="section-topline"><p className="eyebrow">SELECTED WORK / 01—05</p><span>A FEW THINGS I’VE PUT INTO THE WORLD</span></div>
      <div className="work-heading"><h2>Made with<br /><span>curiosity.</span></h2><div><p>Different ideas, different challenges. The common thread is making the experience feel considered — from the first interaction to the last detail.</p><div className="work-filters" role="group" aria-label="Filter projects">{categories.map(c => <button key={c} className={filter === c ? "is-active" : ""} onClick={() => setFilter(c)}>{c}</button>)}</div></div></div>
      <div className="project-list">
        {visible.map((project, index) => <Reveal key={project.title} className="project-reveal">
          <article className="project-row">
            <a className="project-art-link" href={project.live || project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ProjectArtwork project={project} /><span className="project-open"><ArrowUpRight /></span></a>
            <div className="project-details">
              <div className="project-overline"><span>0{index + 1} / {project.kind}</span><span>{project.status}</span></div>
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="project-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
              <div className="project-actions">{project.live && <a href={project.live} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={15} /></a>}<a href={project.github} target="_blank" rel="noreferrer">Source code <Github size={15} /></a></div>
            </div>
          </article>
        </Reveal>)}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-wrap" id="about">
      <div className="section-topline"><p className="eyebrow">A BIT ABOUT ME / 02</p><span>THE PERSON BEHIND THE PIXELS</span></div>
      <div className="about-layout">
        <div><h2>Good design<br />should <span>do</span><br />something.</h2><p className="about-note">Not just look good in a screenshot. It should guide, respond, explain, surprise — and make the next step feel obvious.</p></div>
        <div className="about-content"><p className="about-lead">I’m a Computer Science student specialising in IoT, with a strong interest in creative frontend development and digital product experiences.</p><p>I enjoy taking a product from a rough idea to a working interface: understanding the use case, shaping the visual language, building the interactions and refining the details. I’m especially interested in teams that bring creativity and technology together.</p><div className="education-note"><span>EDUCATION</span><strong>{education.degree}</strong><small>{education.institution}</small></div></div>
      </div>
    </section>
  );
}

function Capabilities() {
  const icons = [Layers3, Code2, Smartphone, Sparkles];
  return (
    <section className="capabilities-section section-wrap" id="capabilities">
      <div className="section-topline"><p className="eyebrow">WHAT I BRING / 03</p><span>TOOLS ARE ONLY PART OF THE STORY</span></div>
      <h2>From first sketch<br />to <span>final interaction.</span></h2>
      <div className="capability-grid">{skillGroups.map((group, i) => { const Icon = icons[i] || Code2; return <article key={group.title}><div className="capability-icon"><Icon size={20} /></div><h3>{group.title}</h3><p>{group.description}</p><div className="capability-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>; })}</div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section section-wrap" id="experience">
      <div className="section-topline"><p className="eyebrow">BEYOND THE BUILD / 04</p><span>COLLABORATION & OWNERSHIP</span></div>
      <div className="experience-layout"><h2>Good work<br />is a <span>team sport.</span></h2><div className="experience-list">{experiences.map(item => <article key={item.role + item.org}><div><span>{item.type}</span><small>{item.period}</small></div><h3>{item.role}</h3><p>{item.org}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}</div></div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-wrap" id="contact">
      <div className="contact-card"><p className="eyebrow">HAVE A GOOD ONE IN MIND? / 05</p><h2>Let’s make<br /><span>it happen.</span></h2><div className="contact-bottom"><p>Open to creative frontend opportunities, thoughtful collaborations and interesting problems.</p><a className="button button-light" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17} /></a></div></div>
      <div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a></div>
    </section>
  );
}

function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><IntroLine /><Work /><About /><Capabilities /><Experience /><Contact /></main><footer className="site-footer section-wrap"><a className="wordmark" href="#home"><span className="wordmark-symbol">b<span>.</span></span><span>bhavya shukla</span></a><span>DESIGNED WITH INTENTION. BUILT WITH CODE.</span><span>© {new Date().getFullYear()} BHAVYA SHUKLA</span></footer></>;
}

export default App;
