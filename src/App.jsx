import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { achievements, certifications, education, experiences, profile, projects, skillGroups } from "./data/portfolio.js";

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="brand" href="#home">bhavya<span>®</span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button><nav className={open ? "main-nav open" : "main-nav"}>{[["Work","work"],["Playground","playground"],["About","about"],["Capabilities","skills"],["Experience","experience"],["Ask me","ask-bhavya"]].map(([name,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{name}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a></nav></header>;
}

function Hero() {
  return <section className="hero page-wrap" id="home"><div className="hero-label"><span className="live-dot"/> CREATIVE FRONTEND DEVELOPER <span className="hero-location">BASED IN INDIA · OPEN TO OPPORTUNITIES</span></div><div className="hero-main"><div className="hero-copy"><h1>I make the<br/>web feel a little<br/><span>more alive.</span></h1><p className="hero-intro">I’m Bhavya — a creative frontend developer exploring the space between thoughtful design, playful interaction and useful technology.</p><div className="hero-links"><a className="button-primary" href="#work">Explore selected work <ArrowDown size={16}/></a><a className="quiet-link" href="#about">A little about me <ArrowUpRight size={15}/></a></div></div><div className="hero-composition hero-portrait" aria-label="Creative portrait artwork of Bhavya"><div className="portrait-art-wrap"><img src="/images/bhavya-hero.png" alt="Bhavya Shukla portrait" className="portrait-art" fetchPriority="high"/><span className="portrait-note portrait-note-one">BUILD<br/>CREATE<br/>EXPLORE</span><span className="portrait-note portrait-note-two">✳ DESIGN × CODE</span><span className="portrait-doodle portrait-doodle-one">↗</span><span className="portrait-doodle portrait-doodle-two">✳</span></div><span className="composition-caption">A little bit of curiosity, a lot of making.</span></div></div><div className="hero-index-strip"><span>01 / CREATIVE FRONTEND</span><span>02 / INTERACTIVE EXPERIENCES</span><span>03 / DIGITAL PRODUCTS</span><span>04 / ALWAYS IN PROGRESS</span></div><div className="hero-bottomline"><span>SCROLL A LITTLE</span><span>REACT · JAVASCRIPT · INTERACTION</span><span>© 2026</span></div></section>;
}

function Projects() {
 return <section className="work-section section-pad reveal" id="work"><div className="page-wrap">
  <div className="section-heading"><span className="eyebrow">01 / SELECTED WORK</span><h2>Made with curiosity.<br/><span>Built with intent.</span></h2><p>A closer look at the products, interfaces and digital experiences I’ve worked on.</p></div>
  <div className="featured-projects">{projects.map((project,index)=><article className="featured-project" key={project.title}>
   <a className="featured-project-visual" href={project.live||project.github} target="_blank" rel="noreferrer" aria-label={`Explore ${project.title}`}>
    <div className={`featured-art art-${project.visual}`}><img className="project-screenshot" src={`/images/projects/${project.visual}/${project.visual}.png`} alt={`Screenshot of the ${project.title} project`} loading={index<2?"eager":"lazy"} decoding="async"/><span className="art-index">SELECTED PROJECT / 0{index+1}</span></div>
    <span className="featured-open">EXPLORE PROJECT <ArrowUpRight size={15}/></span>
   </a>
   <div className="featured-project-copy"><div className="featured-meta"><span>0{index+1} / {project.period}</span><span>{project.type}</span></div><h3>{project.title}</h3><p>{project.summary}</p><div className="record-tags">{project.stack.map(tech=><span key={tech}>{tech}</span>)}</div><div className="record-actions">{project.live?<a href={project.live} target="_blank" rel="noreferrer">LIVE PROJECT <ArrowUpRight size={14}/></a>:<span>{project.status||"PROJECT DETAILS"}</span>}<a href={project.github} target="_blank" rel="noreferrer">SOURCE CODE <Github size={13}/></a></div></div>
  </article>)}</div>
  <div className="work-archive-note"><span>MORE EXPERIMENTS, SMALL BUILDS & IDEAS BELOW.</span><a href="#playground">DISCOVER THE PLAYGROUND <ArrowDown size={14}/></a></div>
 </div></section>;
}

const miniProjects=[
 {name:"Photo Booth",kind:"INTERACTIVE EXPERIMENT",copy:"A playful photo-booth experience exploring camera interaction and a little bit of personality.",mark:"PB",tone:"photo"},
 {name:"Flixly",kind:"DISCOVERY / ENTERTAINMENT",copy:"A movie-discovery project exploring how to make browsing and choosing something to watch feel simple.",mark:"FX",tone:"flix"},
 {name:"Weather Buddy",kind:"UTILITY / WEATHER",copy:"A friendly weather experience focused on making everyday forecast information approachable.",mark:"WB",tone:"weather"}
];
function Playground(){
 return <section className="playground-section section-pad reveal" id="playground"><div className="page-wrap"><div className="playground-heading"><div><span className="eyebrow">02 / SMALL BUILDS & EXPERIMENTS</span><h2>Little things.<br/><span>Big curiosity.</span></h2></div><p>Not every idea needs to become a big product. This is where I keep the smaller experiments, playful interfaces and things I build to learn.</p></div><div className="mini-project-grid">{miniProjects.map((item,i)=><article className={`mini-project mini-${item.tone}`} key={item.name}><div className="mini-art"><span className="mini-number">0{i+1} / MINI BUILD</span><strong>{item.mark}</strong><span className="mini-art-label">{item.name}</span><img className="mini-project-screenshot" src={`/images/projects/mini-projects/${item.name}.png`} alt={`${item.name} project screenshot`} loading="lazy" decoding="async" onError={event=>{event.currentTarget.style.display="none"}} /></div><div className="mini-copy"><span>{item.kind}</span><h3>{item.name}</h3><p>{item.copy}</p><small>PERSONAL PROJECT · DETAILS CAN BE EXPLORED ON REQUEST</small></div></article>)}</div></div></section>;
}
function Workbench(){
 const ideas=[["Creative utilities","Small tools that make everyday creative workflows easier."],["Interface experiments","Motion, interaction patterns and unusual ways to navigate a screen."],["AI-assisted products","Exploring useful ways to bring AI into practical digital experiences."]];
 return <section className="workbench-section section-pad reveal" id="workbench"><div className="page-wrap workbench-layout"><div><span className="eyebrow">03 / THE WORKBENCH</span><h2>Things I’m<br/><span>thinking about.</span></h2><p>A shelf for ideas in progress. These are directions I’m exploring—not finished products or shipped features.</p></div><div className="workbench-list">{ideas.map(([name,copy],i)=><article key={name}><span>0{i+1}</span><div><h3>{name}</h3><p>{copy}</p></div><span className="idea-status">EXPLORING</span></article>)}</div></div></section>;
}
function AskBhavya(){
 const [answer,setAnswer]=useState("Hi! I’m a little portfolio guide. Ask me about Bhavya’s projects, skills or experience.");
 const questions=[
  ["Which project shows frontend skills?","FRAME and MOOD are the strongest examples of interface-focused React work. FRAME explores a creative production workspace; MOOD is an expressive interactive playground. Both use React, JavaScript and CSS."],
  ["What is Bhavya looking for?","Bhavya is interested in frontend and full-stack developer opportunities, especially work involving thoughtful interfaces, useful products and creative problem-solving."],
  ["Tell me about her experience.","Bhavya is Co-Founder & Head of Technology at Creovis and a Founding Team Leader at Tech Dev Club. She has also been a Student Ambassador at Viral Fission."],
  ["What does she enjoy building?","Bhavya enjoys turning ideas into usable interfaces, exploring interaction and motion, and improving existing digital experiences through research and iteration."]
 ];
 return <section className="ask-section section-pad reveal" id="ask-bhavya"><div className="page-wrap ask-layout"><div><span className="eyebrow">04 / A LITTLE MORE ABOUT ME</span><h2>Curious?<br/><span>Just ask.</span></h2><p>A small portfolio guide with answers about my work and professional journey. It uses information I’ve chosen to share here.</p></div><div className="ask-card"><div className="ask-card-top"><span className="ask-live-dot"/> ASK BHAVYA <span>PORTFOLIO GUIDE / 01</span></div><div className="ask-answer" aria-live="polite">{answer}</div><div className="ask-prompts">{questions.map(([q,a])=><button key={q} onClick={()=>setAnswer(a)}>{q}<ArrowUpRight size={13}/></button>)}</div><div className="ask-disclaimer">PRE-WRITTEN ANSWERS · NOT A LIVE AI CHATBOT</div></div></div></section>;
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
 return <><Header/><main><Hero/><Projects/><Playground/><Workbench/><About/><Skills/><Experience/><Learning/><AskBhavya/><Contact/></main></>;
}
