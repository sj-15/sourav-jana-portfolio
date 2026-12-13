import { useState } from 'react'
import { ChevronDown, Cpu, Github } from 'lucide-react'
import type { resume } from '../data/resume'

type Project = typeof resume.projects[number]
export function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false)
  return <article data-scroll-reveal className={`project-card ${expanded ? 'is-expanded' : ''}`}>
    <div className="project-topline"><span className="mono project-index">PROJECT / {project.id.toUpperCase()}</span><span className="mono project-period">{project.period}</span></div>
    <div className="project-title-row"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div>{project.link && <a className="project-mark" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><Github size={18} /></a>}</div>
    <p className="project-summary">{project.summary}</p>
    <div className="project-flow">
      <div><span className="flow-label">01 / PROBLEM</span><p>{project.problem}</p></div>
      <div><span className="flow-label"><Cpu size={12} /> 02 / ARCHITECTURE</span><p>{project.architecture}</p></div>
      <div><span className="flow-label">03 / OUTCOME</span><ul>{project.outcome.map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <div className="tag-row">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
    <button className="expand-button" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>
      {expanded ? 'Close technical notes' : 'Technical notes'} <ChevronDown size={15} className={expanded ? 'rotate' : ''} />
    </button>
    <div className={`project-detail ${expanded ? 'is-open' : ''}`} aria-hidden={!expanded}>
      <div className="project-detail-inner"><span className="flow-label">ENGINEERING NOTES</span><p>{project.detail}</p></div>
    </div>
  </article>
}
