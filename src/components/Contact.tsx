import { useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { resume } from '../data/resume'

export function Contact() {
  const [copied, setCopied] = useState(false)
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(resume.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${resume.email}`
    }
  }
  return <div className="contact-panel">
    <div className="contact-copy"><span className="section-kicker"><span>06</span><i /> CONTACT / OPEN CHANNEL</span><h2>Have a system to<br /><em>make more reliable?</em></h2><p>Open to conversations around backend engineering, APIs, and building dependable software.</p><div className="contact-location"><MapPin size={15} /> {resume.location}</div></div>
    <div className="contact-actions">
      <button className="email-action" onClick={copyEmail}><Mail size={17} /><span>{resume.email}</span>{copied ? <Check size={16} /> : <Copy size={15} />}</button>
      <a href={resume.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} /></a>
      <a href={resume.links.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
    </div>
  </div>
}
