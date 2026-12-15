'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, BookOpen, Braces, Code2, Github, GraduationCap, Instagram, Linkedin, Menu, MessageCircle, Palette, Play, Sparkles, X } from 'lucide-react';
import { englishUnits, faqs, projects } from '@/data/site';

const rise = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduce ? 0 : 0.55, ease: 'easeOut' }}>{children}</motion.div>;
}
function SectionHead({ index, eyebrow, title, note }: { index: string; eyebrow: string; title: string; note?: string }) {
  return <div className="section-head"><div className="section-index">{index} <span>///</span> {eyebrow}</div><div className="section-title-row"><h2>{title}</h2>{note && <p>{note}</p>}</div></div>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const nav = [['Projects', '#projects'], ['About', '#about'], ['School', '#school'], ['Contacts', '#contact']];
  const gallery = [
    { title: 'School days', sub: 'PHOTO PLACEHOLDER', tone: 'gallery-pink' },
    { title: 'Evening skies', sub: 'PHOTO PLACEHOLDER', tone: 'gallery-dark' },
    { title: 'Around Purworejo', sub: 'PHOTO PLACEHOLDER', tone: 'gallery-lime' },
    { title: 'A place to learn', sub: 'PHOTO PLACEHOLDER', tone: 'gallery-purple' },
  ];
  const closeMenu = () => setMenuOpen(false);

  // Keep the page from scrolling behind the gallery and support keyboard controls.
  useEffect(() => {
    if (lightbox === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowRight') setLightbox(current => current === null ? null : (current + 1) % gallery.length);
      if (event.key === 'ArrowLeft') setLightbox(current => current === null ? null : (current + gallery.length - 1) % gallery.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox, gallery.length]);

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-nav wrap">
      <a className="brand" href="#top" aria-label="STARGAZE home"><span className="brand-mark">S<span>✳</span></span><span>STAR<span className="brand-light">GAZE</span><small>PERSONAL PORTFOLIO / 2026</small></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <a key={label} href={href}>{label}<span>↗</span></a>)}</nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} aria-label="Mobile navigation">{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}<ArrowUpRight size={17}/></a>)}</motion.nav>}</AnimatePresence>
    </header>

    <main id="top" tabIndex={-1}>
      <section className="hero wrap" id="main-content" aria-labelledby="hero-title">
        <div className="hero-topline"><span>INDEPENDENTLY LEARNING & BUILDING</span><span>INDONESIA · 2026</span></div>
        <div className="hero-grid">
          <div className="hero-copy"><div className="sticker"><Sparkles size={14}/> HELLO, WORLD!</div><h1 id="hero-title">Welcome to<br/><span>My Portfolio</span><i>!</i></h1><p className="hero-motto">“Every Line Has Its Own Story.”</p><p className="hero-intro">I’m <strong>M. Gaza Fitra Alfarabi Hamdani</strong> — a student, beginner programmer, and curious mind exploring technology, design, and the things I can build with them.</p><div className="hero-actions"><a className="button button-dark" href="#projects">Go to My Projects <ArrowUpRight size={17}/></a><a className="button button-outline" href="#faq">FAQ <ArrowDownRight size={17}/></a></div></div>
          <div className="hero-art"><div className="art-top"><span>FIG. 001 — THE MAKER</span><span>✳</span></div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-monogram">S<span>✳</span></div><div className="hero-art-caption"><span>AZYMUTH / HANZ STARGAZE</span><span>BEGINNER DEVELOPER</span></div><div className="art-side-note">CURIOUS BY DEFAULT<br/>BUILDING AS I LEARN</div></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDownRight size={15}/></span><span>HTML · CSS · JS · PYTHON</span><span className="hero-coordinates">PERSONAL PORTFOLIO / ONLINE</span></div>
      </section>

      <section className="projects-section section-pad" id="projects"><div className="wrap"><SectionHead index="01" eyebrow="SELECTED WORKS" title="Things I’ve been building." note="A small collection of experiments, forks, and school projects. Still learning. Always making."/><div className="project-grid">{projects.map((project, i) => <Reveal key={project.number} className={`project-card project-${project.tone}`}><div className="project-visual"><Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: 'cover' }}/><span className="project-number">{project.number} / 04</span><span className="project-kind">{project.kind}</span></div><div className="project-info"><div><h3>{project.title}</h3><p>{project.description}</p></div><div className="project-meta"><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href={project.href} target="_blank" rel="noreferrer" className="project-link" aria-label={`View ${project.title}`}>VIEW PROJECT <ArrowUpRight size={17}/></a></div></div></Reveal>)}</div><div className="projects-foot"><span>MORE EXPERIMENTS COMING SOON <Asterisk size={17}/></span><a href="https://github.com/AzyymuthStargaze" target="_blank" rel="noreferrer">EXPLORE MY GITHUB <ArrowUpRight size={15}/></a></div></div></section>

      <section className="about-section section-pad" id="about"><div className="wrap about-grid"><Reveal><SectionHead index="02" eyebrow="A LITTLE ABOUT ME" title="Curiosity is my starting point."/><p className="about-lead">I’m Gaza — a student at HSI Boarding School who enjoys learning how digital things work, then trying to make something of my own.</p><p className="about-body">I have basic knowledge of HTML, CSS, JavaScript, and Python. Alongside coding, I’m exploring visual design and UI/UX through Figma and Canva. I’m interested in web development, artificial intelligence, and game development.</p><p className="about-body">My long-term goal is to become a full-stack web developer, while keeping game development as a creative side quest.</p><div className="about-signature">— M. GAZA FITRA ALFARABI HAMDANI</div></Reveal><Reveal className="about-photo"><div className="about-photo-frame"><Image src="/images/about.jpg" alt="Portrait of Gaza wearing glasses and a black cap" fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectFit: 'cover', objectPosition: 'center 42%' }}/><span>FIG. 002 — THE PERSON BEHIND THE CODE</span></div></Reveal><Reveal className="skills-panel"><div className="skills-panel-head"><span>TOOLKIT.EXE</span><span>STATUS: LEARNING</span></div><div className="skill-group"><h3><Code2 size={17}/> CODING</h3><div className="skill-chips"><span>HTML</span><span>CSS</span><span>JavaScript <small> BASIC</small></span><span>Python <small> BEGINNER</small></span></div></div><div className="skill-group"><h3><Palette size={17}/> DESIGN</h3><div className="skill-chips"><span>UI/UX <small> LEARNING</small></span><span>Figma</span><span>Canva</span></div></div><div className="skill-group"><h3><BookOpen size={17}/> LANGUAGES</h3><div className="language-list"><span>Indonesian <b>—</b> English <b>—</b> Arabic</span><span>German <small>BASIC</small> / Russian <small>BASIC</small></span></div></div><div className="skills-stamp">LEVEL UP<br/>IN PROGRESS</div></Reveal></div></section>

      <section className="school-section section-pad" id="school"><div className="wrap"><SectionHead index="03" eyebrow="THE LEARNING LOG" title="Where the journey continues." note="A timeline of the places that have shaped my learning so far."/><div className="education-layout"><div className="education-intro"><GraduationCap size={34}/><p>Education is more than a list of dates. It’s a collection of lessons, routines, and people.</p><span>EDUCATION / 2023—NOW</span></div><div className="timeline"><div className="timeline-item"><span className="timeline-year">2026 — PRESENT</span><div><h3>HSI Boarding School</h3><p>Currently studying and exploring IT, English, and Diniyyah learning.</p><span className="current-label">CURRENT CHAPTER ↗</span></div></div><div className="timeline-item"><span className="timeline-year">2023 — 2026</span><div><h3>Annaba Islamic Boarding School</h3><p>A previous chapter in my educational journey.</p></div></div></div></div></div></section>

      <section className="english-section section-pad" id="english"><div className="wrap"><SectionHead index="04" eyebrow="LANGUAGE LAB" title="Learning English, one unit at a time." note="A collection of English learning reviews and video assignments."/><div className="english-layout"><div className="english-feature"><div className="feature-icon"><Play size={26} fill="currentColor"/></div><span className="feature-label">ENGLISH / VIDEO LOG</span><h3>Seven units.<br/>One learning journey.</h3><p>My English video reviews from Unit 1 through Unit 7. Select a unit to open its Google Drive file.</p><div className="feature-bottom"><span>7 VIDEO REVIEWS</span><span>2026 ↗</span></div></div><div className="unit-grid">{englishUnits.map(([name, href], i) => <a className="unit-card" href={href} target="_blank" rel="noreferrer" key={name}><span className="unit-thumb"><Play size={20}/><small>VIDEO REVIEW</small></span><span className="unit-name">{name}</span><ArrowUpRight size={17}/></a>)}</div></div></div></section>

      <section className="diniyyah-section section-pad" id="diniyyah"><div className="wrap"><SectionHead index="05" eyebrow="STUDY NOTES" title="Diniyyah & IT." note="A snapshot of learning areas, creative work, and documentation. No scores or results are published here."/><div className="diniyyah-banner"><div><span>LEARNING ARCHIVE / HSI</span><h3>Language, Diniyyah<br/>& Information Technology.</h3><p>Hasil pelajaran satu semester di HSI Boarding School.</p></div><div className="banner-symbol"><Braces size={76}/><Asterisk size={40}/></div></div>
<div className="diniyyah-grid">

  {/* 01 — Aqidatuna */}
  <a
    className="dini-card"
    href="/docs/Syarah_Matan_Aqidatuna_Rapih_1-112.pdf"
    target="_blank"
    rel="noreferrer"
  >
    <span>01 / ARCHIVE</span>
    <div className="dini-media">
      <Image
        src="/images/aqidatuna-preview.png"
        alt="First page preview of the Aqidatuna PDF"
        fill
        sizes="(max-width: 760px) 50vw, 25vw"
        style={{ objectFit: 'contain' }}
      />
    </div>
    <h3>Aqidatuna</h3>
    <p>Diniyyah study material · PDF</p>
    <b className="dini-card-action">
      OPEN DOCUMENT <ArrowUpRight size={14}/>
    </b>
  </a>

  {/* 02 — Nabiyyuna */}
  <a
    className="dini-card"
    href="/docs/Nabiyyuna.pdf"
    target="_blank"
    rel="noreferrer"
  >
    <span>02 / ARCHIVE</span>
    <div className="dini-media">
      <img
        src="/images/nabiyyuna_preview.png"
        alt="Nabiyyuna Book Cover"
        className="dini-cover"
      />
    </div>
    <h3>Nabiyyuna</h3>
    <p>Diniyyah study material · PDF</p>
    <b className="dini-card-action">
      OPEN DOCUMENT <ArrowUpRight size={14}/>
    </b>
  </a>

  {/* 03 — E-Book */}
  <a
    className="dini-card"
    href="https://canva.link/rzgtkm5p6y9xhlv"
    target="_blank"
    rel="noreferrer"
  >
    <span>03 / E-BOOK</span>
    <div className="dini-media">
      <Image
        src="/images/poster-rapi.webp"
        alt="Cover of Poster Rapi Tanpa Ribet e-book"
        fill
        sizes="(max-width: 760px) 50vw, 25vw"
        style={{ objectFit: 'contain' }}
      />
    </div>
    <h3>E-Book</h3>
    <p>Poster Rapi Tanpa Ribet · Canva Rulers & Guides</p>
    <b className="dini-card-action">
      VIEW E-BOOK <ArrowUpRight size={14}/>
    </b>
  </a>

  {/* 04 — STARGAZE Brand */}
  <a
    className="dini-card"
    href="/images/monogram-vector-light.svg"
    target="_blank"
    rel="noreferrer"
  >
    <span>04 / BRAND (STARGAZE)</span>
    <div className="dini-media brand-media">
      <Image
        src="/images/monogram-vector-light.svg"
        alt="STARGAZE monogram vector mark"
        fill
        sizes="(max-width: 760px) 50vw, 25vw"
        style={{ objectFit: 'contain' }}
      />
    </div>
    <h3>Brand (STARGAZE)</h3>
    <p>Personal brand monogram · SVG vector</p>
    <b className="dini-card-action">
      VIEW VECTOR <ArrowUpRight size={14}/>
    </b>
   </a>

</div>

</div>
</section>

<section className="gallery-section section-pad" id="gallery"><div className="wrap"><SectionHead index="06" eyebrow="PERSONAL ARCHIVE" title="Memories in Purworejo." note="A little gallery for places, people, and moments worth remembering."/><div className="gallery-grid">{gallery.map((item, i) => <button className={`gallery-tile ${item.tone}`} key={item.title} onClick={() => setLightbox(i)} aria-label={`Open ${item.title} placeholder`}><span className="gallery-count">0{i + 1} / 04</span><span className="gallery-symbol">{i === 0 ? '✳' : i === 1 ? '☾' : i === 2 ? '↗' : '⌂'}</span><span className="gallery-caption"><b>{item.title}</b><small>{item.sub}</small></span><ArrowUpRight className="gallery-open"/></button>)}</div><p className="disclaimer-note">These are layout placeholders, not actual photographs. Replace them with your own gallery images.</p></div></section>

      <section className="faq-section section-pad" id="faq"><div className="wrap faq-layout"><div><SectionHead index="07" eyebrow="GOOD TO KNOW" title="Frequently asked questions."/><p className="faq-aside">A few quick answers about who I am, what I’m learning, and what I hope to build next.</p><span className="faq-aside-mark">Q&amp;A / 001—005</span></div><div className="faq-list">{faqs.map((faq, i) => <div className={`faq-item ${openFaq === i ? 'is-open' : ''}`} key={faq.q}><button id={`faq-trigger-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`}><span className="faq-num">0{i + 1}</span><b>{faq.q}</b><span className="faq-toggle">{openFaq === i ? '−' : '+'}</span></button><AnimatePresence initial={false}>{openFaq === i && <motion.div id={`faq-answer-${i}`} className="faq-answer" role="region" aria-labelledby={`faq-trigger-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}><p>{faq.a}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>

      <section className="contact-section section-pad" id="contact"><div className="wrap contact-box"><div className="contact-decoration">✳</div><span className="contact-kicker">GOT AN IDEA? / LET’S CONNECT</span><h2>Still have<br/><em>something</em> to ask?</h2><p>Have a question about a project, want to share an idea, or just say hello? Find me through one of these channels.</p><a className="button button-dark" href="https://github.com/AzyymuthStargaze" target="_blank" rel="noreferrer">Find me on GitHub <Github size={17}/><ArrowUpRight size={16}/></a><div className="social-links" aria-label="Social media links"><a href="https://www.instagram.com/hanz.faraby/" target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/gaza-alfarabi-b590b1426/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a><span className="discord-handle"><MessageCircle size={17}/> Discord: @IntelligentCreature</span></div><div className="contact-foot"><span>STARGAZE / OPEN TO LEARNING</span><span>THANKS FOR STOPPING BY ✳</span></div></div></section>
    </main>

    <footer className="footer wrap"><a className="footer-brand" href="#top">STARGAZE<span>✳</span></a><div className="footer-links">{nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}<a href="#english">English</a><a href="#diniyyah">Diniyyah</a></div><div className="footer-bottom"><span>© 2026 STARGAZE — M. GAZA FITRA ALFARABI HAMDANI</span><a href="#top">BACK TO TOP ↑</a><span>MADE WHILE LEARNING.</span></div></footer>

    <AnimatePresence>{lightbox !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label="Gallery placeholder"><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close gallery"><X/></button><motion.div className={`lightbox-content ${gallery[lightbox].tone}`} initial={{ scale: 0.92 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()}><span>GALLERY IMAGE PLACEHOLDER · USE ← → TO BROWSE</span><div>{gallery[lightbox].title}</div><small>Add your original photo here.</small><div className="lightbox-controls"><button onClick={() => setLightbox((lightbox + gallery.length - 1) % gallery.length)} aria-label="Previous image"><ArrowLeft/></button><span>{String(lightbox + 1).padStart(2, '0')} / 04</span><button onClick={() => setLightbox((lightbox + 1) % gallery.length)} aria-label="Next image"><ArrowRight/></button></div></motion.div></motion.div>}</AnimatePresence>
  </>;
}
