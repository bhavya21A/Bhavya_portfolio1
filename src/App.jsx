import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { achievements, certifications, education, experiences, profile, projects, skillGroups } from "./data/portfolio.js";

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="brand" href="#home">bhavya<span>®</span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button><nav className={open ? "main-nav open" : "main-nav"}>{[["Work","work"],["About","about"],["Capabilities","skills"],["Experience","experience"]].map(([name,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{name}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a></nav></header>;
}

function Hero() {
  return <section className="hero page-wrap" id="home"><div className="hero-label"><span className="live-dot"/> CREATIVE FRONTEND DEVELOPER <span className="hero-location">BASED IN INDIA · OPEN TO OPPORTUNITIES</span></div><div className="hero-main"><div className="hero-copy"><h1>I make the<br/>web feel a little<br/><span>more alive.</span></h1><p className="hero-intro">I’m Bhavya — a creative frontend developer exploring the space between thoughtful design, playful interaction and useful technology.</p><div className="hero-links"><a className="button-primary" href="#work">Explore selected work <ArrowDown size={16}/></a><a className="quiet-link" href="#about">A little about me <ArrowUpRight size={15}/></a></div></div><div className="hero-composition hero-portrait" aria-label="Creative portrait artwork of Bhavya"><div className="portrait-art-wrap"><img src="/images/bhavya-hero.png" alt="Bhavya Shukla portrait" className="portrait-art" fetchPriority="high"/><span className="portrait-note portrait-note-one">BUILD<br/>CREATE<br/>EXPLORE</span><span className="portrait-note portrait-note-two">✳ DESIGN × CODE</span><span className="portrait-doodle portrait-doodle-one">↗</span><span className="portrait-doodle portrait-doodle-two">✳</span></div><span className="composition-caption">A little bit of curiosity, a lot of making.</span></div></div><div className="hero-index-strip"><span>01 / CREATIVE FRONTEND</span><span>02 / INTERACTIVE EXPERIENCES</span><span>03 / DIGITAL PRODUCTS</span><span>04 / ALWAYS IN PROGRESS</span></div><div className="hero-bottomline"><span>SCROLL A LITTLE</span><span>REACT · JAVASCRIPT · INTERACTION</span><span>© 2026</span></div></section>;
}

function ProjectVisual({project,index}) {
  return <div className={`record-stage record-${project.visual}`} aria-hidden="true">
    <div className="vinyl-disc"><div className="vinyl-grooves"/><div className="vinyl-label"><span>{project.title}</span><small> SIDE A · 0{index+1}</small></div></div>
    <div className="record-sleeve">
      <div className="sleeve-topline"><span>BHAVYA SHUKLA</span><span>SELECTED WORK / 0{index+1}</span></div>
      <div className="sleeve-art">
        {project.visual==="frame" && <><span className="sleeve-kicker">A CREATIVE PRODUCTION TOOL</span><strong className="sleeve-word">FRAME<span>®</span></strong><i className="frame-mark frame-mark-one"/><i className="frame-mark frame-mark-two"/><span className="sleeve-caption">MAKE THE NEXT<br/>FRAME COUNT.</span></>}
        {project.visual==="mood" && <><span className="sleeve-kicker">AN EXPERIMENT IN EXPRESSION</span><strong className="sleeve-word">MOOD<span>!</span></strong><i className="mood-mark mood-mark-one"/><i className="mood-mark mood-mark-two"/><span className="sleeve-caption">MAKE SOME<br/>NOISE.</span></>}
        {project.visual==="auraan" && <><span className="sleeve-kicker">A DESKTOP MUSIC EXPERIENCE</span><strong className="sleeve-word">auraan<span>♫</span></strong><i className="auraan-mark"/><span className="sleeve-caption">YOUR SOUND.<br/>YOUR SPACE.</span></>}
        {project.visual==="creovis" && <><span className="sleeve-kicker">DIGITAL STUDIO / 001</span><strong className="sleeve-word">creovis<span>®</span></strong><i className="creovis-mark-art"/><span className="sleeve-caption">IDEAS INTO<br/>IMPACT.</span></>}
      </div>
      <div className="sleeve-bottomline"><span>{project.category.toUpperCase()}</span><span>{project.period}</span></div>
    </div>
    <span className="record-hover-note">MOVE THE NEEDLE <span>↗</span></span>
  </div>;
}

function Projects() {
  const [activeFilter,setActiveFilter] = useState("all");
  const filters = [{id:"all",label:"All work"},{id:"interactive",label:"Interactive"},{id:"product",label:"Products"},{id:"web",label:"Websites"}];
  const visibleProjects = activeFilter==="all" ? projects : projects.filter(project=>project.category===activeFilter);
  return <section className="work-section section-pad reveal" id="work"><div className="page-wrap">
    <div className="record-heading">
      <div><span className="eyebrow">01 / THE PROJECT WALL</span><h2>Ideas worth<br/>putting on <span>record.</span></h2></div>
      <p>A collection of things I’ve designed, built, broken, refined and learned from. Every project has its own sound.</p>
    </div>
    <div className="record-wall-top"><span>THE COLLECTION / 2025—26</span><span>{String(visibleProjects.length).padStart(2,"0")} RECORDS ON DISPLAY</span></div>
    <div className="record-filters" role="group" aria-label="Filter projects">{filters.map(filter=><button key={filter.id} type="button" className={activeFilter===filter.id?"active":""} aria-pressed={activeFilter===filter.id} onClick={()=>setActiveFilter(filter.id)}>{filter.label}<span>{filter.id==="all"?projects.length:projects.filter(p=>p.category===filter.id).length}</span></button>)}</div>
    <div className="record-wall">{visibleProjects.map(project=>{
      const index=projects.indexOf(project);
      return <article className="record-card" key={project.title}>
        <a className="record-link" href={project.live || project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} project`}><ProjectVisual project={project} index={index}/></a>
        <div className="record-card-info">
          <div className="record-card-meta"><span>0{index+1} / {project.period}</span><span>{project.type}</span></div>
          <h3>{project.title}<a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`} ><Github size={19}/><ArrowUpRight size={14}/></a></h3>
          <p>{project.summary}</p>
          <div className="record-tags">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
          <div className="record-actions">{project.live?<a href={project.live} target="_blank" rel="noreferrer">OPEN PROJECT <ArrowUpRight size={14}/></a>:<span>{project.status || "IN PROGRESS"}</span>}<a href={project.github} target="_blank" rel="noreferrer">SOURCE CODE <Github size={13}/></a></div>
        </div>
      </article>;
    })}</div>
    <div className="record-wall-footer"><span>MORE TRACKS ARE BEING MADE.</span><a href={profile.github} target="_blank" rel="noreferrer">EXPLORE THE GITHUB ARCHIVE <ArrowUpRight size={15}/></a></div>
  </div></section>;
}

function About() {
 return <section className="about-section section-pad reveal" id="about"><div className="page-wrap about-wrap"><span className="eyebrow">02 / THE PERSON BEHIND THE PIXELS</span><div className="about-headline"><h2>I care about<br/>the <span>little details.</span></h2><div className="about-side"><span className="asterisk">✳</span><p>Because the little things are usually what make an experience feel considered.</p></div></div><div className="about-manifesto"><span>THE SHORT VERSION</span><strong>Curiosity first.<br/>Details always.</strong><span>DESIGN-MINDED / CODE-DRIVEN</span></div><div className="about-bottom"><p>I like looking at what already exists, noticing what could work better, and building a clearer or more delightful way to do it. I’m especially drawn to expressive interfaces, thoughtful motion and the space where design meets technology.</p><p>AI is part of my process for exploring, researching and prototyping — but the decisions, details and final experience still need a human point of view.</p><a href={profile.linkedin} target="_blank" rel="noreferrer">MORE ABOUT ME ON LINKEDIN <ArrowUpRight size={15}/></a></div></div></section>;
}

function Skills() {
 return <section className="skills-section section-pad reveal" id="skills"><div className="page-wrap"><div className="skills-intro"><span className="eyebrow">03 / THE TOOLKIT</span><div><h2>Things I use<br/>to make things <span>work.</span></h2><p>My day-to-day tools, technologies and the areas I'm actively exploring.</p></div><span className="skills-side-note">LEARNING BY<br/>MAKING / 2026</span></div><div className="toolkit-board"><div className="toolkit-row"><span className="toolkit-label">01 / BUILD</span><div className="toolkit-items"><span>React.js</span><span>JavaScript</span><span>HTML5</span><span>CSS3</span><span>Responsive UI</span></div><span className="toolkit-aside">FRONTEND</span></div><div className="toolkit-row"><span className="toolkit-label">02 / CREATE</span><div className="toolkit-items"><span>UI interactions</span><span>Prototyping</span><span>Wireframing</span><span>Canva</span><span>AI-assisted workflows</span></div><span className="toolkit-aside">DESIGN & IDEATION</span></div><div className="toolkit-row"><span className="toolkit-label">03 / SUPPORT</span><div className="toolkit-items"><span>Git & GitHub</span><span>VS Code</span><span>MySQL · foundational</span><span>C++</span></div><span className="toolkit-aside">TOOLS</span></div></div><div className="skills-footnote"><span>ALWAYS TESTING, REFINING AND LEARNING.</span><span>NO TOOL IS A SUBSTITUTE FOR GOOD JUDGEMENT ↗</span></div></div></section>;
}

function Experience() {
 return <section className="experience-section section-pad reveal" id="experience"><div className="page-wrap"><div className="section-heading compact"><span className="eyebrow">04 / EXPERIENCE & COMMUNITY</span><h2>Better things<br/>happen <span>together.</span></h2></div><div className="experience-list">{experiences.map((item,i)=><article className="experience-row" key={item.org+item.role}><span className="experience-num">0{i+1}</span><div><span className="experience-period">{item.period}</span><h3>{item.role}</h3><p className="experience-org">{item.org}</p><ul>{item.points.map(p=><li key={p}>{p}</li>)}</ul></div><ArrowUpRight className="experience-icon"/></article>)}</div></div></section>;
}

function Learning() {
 return <section className="learning-section section-pad reveal"><div className="page-wrap learning-layout"><div><span className="eyebrow">05 / KEEPING THE CURIOSITY GOING</span><h2>Always learning.<br/><span>Always building.</span></h2><div className="education"><small>EDUCATION</small><strong>{education.degree}</strong><p>{education.institution}</p></div></div><div className="credentials"><small>SELECTED CERTIFICATIONS</small>{certifications.map(c=><div className="credential" key={c}>{c}<ArrowUpRight size={14}/></div>)}<p className="achievement">{achievements[0]}</p></div></div></section>;
}

function Contact() {
 return <section className="contact-section" id="contact"><div className="page-wrap"><div className="contact-panel"><span className="eyebrow">06 / HAVE SOMETHING IN MIND?</span><h2>Let’s make<br/><span>it happen.</span></h2><div className="contact-bottom"><p>Have a role, a collaboration or an interesting problem? I’d love to hear about it.</p><a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={19}/></a></div><div className="contact-decoration">✳</div></div><footer className="footer"><a className="brand" href="#home">bhavya<span>®</span></a><p>Made with curiosity and a little bit of code.</p><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${profile.email}`}>Email</a></div><small>© 2026 BHAVYA SHUKLA</small></footer></div></section>;
}

export default function App() {
 useEffect(()=>{const nodes=document.querySelectorAll(".reveal");if(!("IntersectionObserver" in window)){nodes.forEach(n=>n.classList.add("visible"));return;}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});nodes.forEach(n=>observer.observe(n));return()=>observer.disconnect();},[]);
 return <><Header/><main><Hero/><Projects/><About/><Skills/><Experience/><Learning/><Contact/></main></>;
}
