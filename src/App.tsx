import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Download, MapPin, Menu, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile, experience, education, skills, type CareerEntry } from './cv'

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header id="top" className="wrap" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }}>
      <a className="brand" href="#top" aria-label="RS · Roger Sampaio home">RS<span>.</span></a>
      <button id="menu-toggle" aria-label="Navigation" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" aria-label="Main" onClick={() => setOpen(false)}>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="download button" href="/Roger-Sampaio-CV.pdf" download>
        <Download size={17} /> Download CV
      </a>
    </header>
  )
}

function Intro() {
  return (
    <section className="hero" aria-labelledby="name">
      <img className="landscape" src="/landscape.webp" alt="" fetchPriority="high" />
      <div className="wrap intro">
        <p className="location"><MapPin size={18} /> {profile.location}</p>
        <h1 id="name">{profile.name}<span>.</span></h1>
        <p className="role">{profile.role}</p>
        <p className="summary">{profile.summary}</p>
        <div className="actions">
          <a className="button primary" href="#contact">Get in touch <ArrowUpRight size={20} /></a>
          <a className="social" aria-label="GitHub" href={profile.github}><FaGithub /></a>
          <a className="social" aria-label="LinkedIn" href={profile.linkedin}><FaLinkedin /></a>
        </div>
      </div>
    </section>
  )
}

function CareerSection({ title, entries }: { title: string; entries: CareerEntry[] }) {
  const id = title.toLowerCase()
  return (
    <section id={id} className="wrap section details" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <div>
        {entries.map(({ title, organization, dates, description }) => (
          <article key={organization}>
            <h3>{title}</h3>
            <p className="dates">{dates}</p>
            <p className="organization">{organization}</p>
            {description && <p className="description">{description}</p>}
          </article>
        ))}
      </div>
    </section>
  )
}

export function App() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <CareerSection title="Experience" entries={experience} />
        <CareerSection title="Education" entries={education} />
        <section id="skills" className="wrap section details" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <dl>
            {skills.map(({area, tools}) => (
              <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>
            ))}
          </dl>
        </section>
        <section id="contact" className="section" aria-labelledby="contact-heading">
          <div className="wrap">
            <h2 id="contact-heading">Get in touch</h2>
            <a className="email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
            <div className="print-links">
              <a href={profile.github}>{profile.github}</a>
              <a href={profile.linkedin}>{profile.linkedin}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {profile.name}</span>
        <a className="text-link" href="#top">Back to top <ArrowUp size={17} /></a>
      </footer>
    </>
  )
}
