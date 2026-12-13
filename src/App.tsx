import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, Moon, Sun, Terminal, X } from 'lucide-react'
import { resume } from './data/resume'
import { SectionHeading } from './components/SectionHeading'
import { ProjectCard } from './components/ProjectCard'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'

type Filter = 'All' | 'Backend & APIs' | 'Mobile' | 'Algorithms'

function AnimatedMetricValue({ value }: { value: string }) {
  const elementRef = useRef<HTMLElement | null>(null)
  const [count, setCount] = useState(0)
  const match = value.match(/^([\d,]+)(.*)$/)
  const target = match ? Number(match[1].replace(/,/g, '')) : 0

  useEffect(() => {
    if (!match || !elementRef.current) return

    const element = elementRef.current
    const showFinalValue = () => setCount(target)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showFinalValue()
      return
    }

    let frame = 0
    let startedAt = 0
    const duration = 1100
    const animate = (timestamp: number) => {
      if (!startedAt) startedAt = timestamp
      const progress = Math.min((timestamp - startedAt) / duration, 1)
      const easedProgress = 1 - (1 - progress) ** 3
      setCount(Math.round(target * easedProgress))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }

    if (!('IntersectionObserver' in window)) {
      frame = requestAnimationFrame(animate)
      return () => cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      frame = requestAnimationFrame(animate)
      observer.disconnect()
    }, { threshold: 0.35 })
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, target])

  if (!match) return <strong className="metric-value">{value}</strong>
  return <strong className="metric-value" ref={elementRef}>{count.toLocaleString('en-US')}{match[2]}</strong>
}

function App() {
  const [filter, setFilter] = useState<Filter>('All')
  const [light, setLight] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal], [data-scroll-reveal]')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('revealed'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
        } else {
          entry.target.classList.remove('revealed')
        }
      })
    }, { threshold: 0.08 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const filters: Filter[] = ['All', 'Backend & APIs', 'Mobile', 'Algorithms']
  const projects = resume.projects.filter(project => filter === 'All' || project.filters.some(category => category === filter))
  const closeMenu = () => setMenuOpen(false)

  return <div className={light ? 'app light' : 'app'}>
    <div className="ambient-grid" aria-hidden="true" />
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Sourav Jana home"><span className="brand-mark">SJ<span>.</span></span><span className="brand-caption">ENGINEERING PORTFOLIO</span></a>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        <a href="#projects" onClick={closeMenu}>Projects</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#capabilities" onClick={closeMenu}>Capabilities</a><a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <div className="header-tools">
        <button className="icon-button theme-button" onClick={() => setLight(v => !v)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={16} /> : <Sun size={16} />}</button>
        <a className="header-cta" href="#contact">Let's connect <ArrowUpRight size={14} /></a>
        <button className="icon-button menu-button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
    </header>

    <main id="top">
      <section className="hero shell">
        <div className="hero-main">
          <div className="availability"><span className="status-dot" /> SOFTWARE ENGINEER <span className="availability-divider">/</span> KOLKATA, INDIA</div>
          <h1>Engineering systems<br />that <span className="typed-word">hold up</span><i>.</i></h1>
          <p className="hero-lede">I'm <strong>{resume.name}</strong> — a backend-focused software engineer building and supporting reliable applications with Java, Spring Boot, and pragmatic problem-solving.</p>
          <div className="hero-actions"><a className="button-primary" href="#projects">Explore projects <ArrowDown size={16} /></a><a className="button-secondary" href="#experience">Experience <ArrowUpRight size={15} /></a></div>
          <div className="hero-social"><a href={resume.links.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a><a href={resume.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a><span className="mono">JAVA / APIs / PRODUCTION</span></div>
        </div>
        <aside className="hero-aside" aria-label="Engineering profile summary">
          <div className="panel-head"><span><Terminal size={14} /> ENGINEERING SNAPSHOT</span><span className="mono">SJ / 01</span></div>
          <div className="snapshot-body">
            <div className="snapshot-row"><span>PRIMARY FOCUS</span><strong>Backend Engineering</strong></div>
            <div className="snapshot-row"><span>CORE STACK</span><strong>Java · Spring Boot</strong></div>
            <div className="snapshot-row"><span>DELIVERY CONTEXT</span><strong>Production systems</strong></div>
            <div className="snapshot-row"><span>APPROACH</span><strong>Analysis → RCA → Delivery</strong></div>
          </div>
          <div className="snapshot-foot"><span className="status-dot" /> <span>PROFILE STATUS</span><strong>ACTIVE</strong></div>
          <div className="panel-coordinate mono">22.5726° N&nbsp; 88.3639° E <span> // </span> IN</div>
        </aside>
        <div className="hero-bottomline"><span className="mono">01 — PROFILE OVERVIEW</span><span className="mono">SCROLL TO INSPECT <ArrowDown size={12} /></span></div>
      </section>

      <section className="telemetry shell" data-reveal>
        <div className="telemetry-label"><span className="mono">IMPACT TELEMETRY</span><span className="telemetry-rule" /><span className="mono">RESUME-DERIVED</span></div>
        <div className="telemetry-grid">{resume.telemetry.map((metric, i) => <div className="metric" key={metric.label}><span className="metric-index mono">0{i + 1} / SIGNAL</span><AnimatedMetricValue value={metric.value} /><span className="metric-label">{metric.label}</span><p>{metric.note}</p></div>)}</div>
      </section>

      <section className="section shell" id="projects" data-reveal>
        <SectionHeading index="02" eyebrow="SELECTED WORK" title="Projects & architecture" description="A closer look at the problems, implementation choices, and outcomes behind selected work." />
        <div className="filter-row" role="group" aria-label="Filter projects">{filters.map(item => <button key={item} className={filter === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter(item)}>{item}<span>{item === 'All' ? resume.projects.length : resume.projects.filter(p => p.filters.some(category => category === item)).length}</span></button>)}</div>
        <div className="projects-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
        <p className="section-footnote mono">PROJECT DATA / AS DOCUMENTED IN RESUME</p>
      </section>

      <section className="section shell" id="experience" data-reveal>
        <SectionHeading index="03" eyebrow="CAREER HISTORY" title="Experience in production" description="Working across feature delivery, incident resolution, and stakeholder-facing engineering." />
        <Experience />
        <div className="leadership-card"><div className="leadership-icon"><span>IC</span></div><div className="leadership-content"><div className="award-meta mono">JUL 2023 — JUN 2024 / LEADERSHIP</div><h3>{resume.leadership.role} · {resume.leadership.organization}</h3><p>{resume.leadership.impact}</p><span className="leadership-context">{resume.leadership.institution}</span></div><div className="leadership-stat"><strong>2,000+</strong><span>MEMBER COMMUNITY</span></div></div>
      </section>

      <section className="section shell" id="capabilities" data-reveal>
        <SectionHeading index="04" eyebrow="ENGINEERING TOOLKIT" title="Capabilities & foundations" description="A practical toolkit spanning backend development, client applications, data, and core CS concepts." />
        <div className="skills-grid">{resume.skills.map((group, i) => <div className="skill-group" key={group.group}><div className="skill-group-head"><span className="mono">0{i + 1}</span><h3>{group.group}</h3></div><div className="tag-row">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></div>)}</div>
        <div className="credentials-grid">
          <div className="credential-panel"><div className="panel-heading"><span>CERTIFICATION</span><span className="mono">01 RECORD</span></div>{resume.certifications.map(item => <div className="credential-item" key={item.name}><div><h3>{item.name}</h3><p>{item.date}</p></div><span className="credential-check">✓</span></div>)}</div>
          <div className="credential-panel"><div className="panel-heading"><span>COMPETITIVE PROGRAMMING</span><span className="mono">RATINGS</span></div>{resume.competitiveProgramming.map(item => <a className="rating-item" key={item.platform} href={item.platform === 'CodeChef' ? resume.links.codechef : resume.links.leetcode} target="_blank" rel="noreferrer"><span>{item.platform}</span><strong className="mono">{item.rating}</strong><ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>
        </div>
      </section>

      <section className="section shell" id="education" data-reveal>
        <SectionHeading index="05" eyebrow="FOUNDATION" title="Education" />
        <div className="education-card"><div className="education-mark">B.Tech</div><div className="education-main"><span className="mono">{resume.education.period}</span><h3>{resume.education.institution}</h3><p>{resume.education.degree}</p></div><div className="education-result"><span className="mono">ACADEMIC RESULT</span><strong>{resume.education.result}</strong></div></div>
      </section>

      <section className="shell contact-section" id="contact" data-reveal><Contact /></section>
    </main>

    <footer className="site-footer shell"><a className="brand" href="#top"><span className="brand-mark">SJ<span>.</span></span></a><span className="mono">DESIGNED TO BE READ. BUILT TO BE INSPECTED.</span><span className="mono">© {new Date().getFullYear()} SOURAV JANA</span></footer>
  </div>
}

export default App
