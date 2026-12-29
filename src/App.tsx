import { useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { me, photos, projects, skills, journey, type Project } from './content'

const ease = [0.16, 1, 0.3, 1] as const
const links = [['about', 'About'], ['work', 'Work'], ['capabilities', 'Capabilities'], ['journey', 'Journey'], ['contact', 'Contact']]

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay, ease }}>{children}</motion.div>
}

function Photo({ src, className = '' }: { src: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['-8%', '8%'])
  return <div ref={ref} className={`photo ${className}`} aria-hidden="true">
    <motion.img src={src} alt="" style={{ y }} loading={className === 'bg' ? 'eager' : 'lazy'} onError={e => (e.currentTarget.style.display = 'none')} />
  </div>
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', v => setSolid(v > 40))
  return <header className={solid || open ? 'solid' : ''}>
    <a href="#top" className="brand">{me.name || 'Portfolio'}</a>
    <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="nav" className={open ? 'open' : ''}>{links.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}</nav>
  </header>
}

function Launch({ p }: { p: Project }) {
  return <article className="launch" style={{ background: p.tone }}>
    <motion.div className="stage" initial={{ clipPath: 'inset(12% 8%)' }} whileInView={{ clipPath: 'inset(0% 0%)' }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.2, ease }}>
      {p.image ? <img src={p.image} alt={`${p.name} screenshot`} /> : <span aria-hidden="true">{p.name}</span>}
    </motion.div>
    <Reveal><div className="info">
      <div><h3>{p.name}</h3><p className="line">{p.line}</p></div>
      <div><p>{p.text}</p>
        {p.tech.length > 0 && <p className="muted">Built with {p.tech.join(', ')}</p>}
        <p className="actions">{p.live && <a className="btn" href={p.live}>Live demo</a>}{p.code && <a className="btn ghost" href={p.code}>GitHub</a>}</p>
      </div>
    </div></Reveal>
  </article>
}

export default function App() {
  return <>
    <a className="skip" href="#about">Skip to content</a>
    <Nav />
    <main id="top">
      <section className="hero">
        <Photo src={photos.hero} className="bg" />
        <div className="heroCopy">
          <h1>{['Engineered for', 'what’s next.'].map((t, i) => <span className="mask" key={t}>
            <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.3, delay: 0.3 + i * 0.15, ease }}>{t} </motion.span></span>)}</h1>
          <Reveal delay={0.9}>
            <p>I’m a South African software developer building digital experiences, intelligent systems, and products designed to make an impact.</p>
            <p className="actions"><a className="btn" href="#work">Explore My Work</a><a className="btn ghost" href="#contact">Get In Touch</a></p>
          </Reveal>
        </div>
      </section>

      <section id="about" className="about light">
        <Reveal><h2>Ambition is the fuel. Engineering is the craft.</h2></Reveal>
        <Photo src={photos.about} className="tall" />
        <Reveal><div>
          <p className="lead">I’m a Bachelor of Information Technology in Business Systems student in South Africa, working toward a career as a software engineer.</p>
          <p>I care about the whole product: the business problem, the system behind it and how it feels to use. My interests are software engineering, full-stack and mobile development, AI and automation, business systems and user experience.</p>
        </div></Reveal>
      </section>

      <section id="work"><h2 className="pad">Selected work</h2>{projects.map(p => <Launch key={p.name} p={p} />)}</section>

      <section className="drive"><Photo src={photos.drive} className="bg" /><Reveal><h2>Built after hours. Aimed far ahead.</h2></Reveal></section>

      <section id="capabilities" className="pad light">
        <Reveal><h2>Capabilities</h2></Reveal>
        {skills.map(([k, v]) => <Reveal key={k}><div className="row"><h3>{k}</h3><p>{v}</p></div></Reveal>)}
      </section>

      <section id="journey" className="pad">
        <Reveal><h2>The journey so far</h2></Reveal>
        {journey.map(([k, v]) => <Reveal key={k}><div className="row"><h3>{k}</h3><p>{v}</p></div></Reveal>)}
      </section>

      <section id="contact" className="contact">
        <Photo src={photos.contact} className="bg" />
        <Reveal><h2 className="big">Let’s build something exceptional.</h2>
          <p className="actions">
            {me.email && <a className="btn" href={`mailto:${me.email}`}>{me.email}</a>}
            {me.linkedin && <a className="btn ghost" href={me.linkedin}>LinkedIn</a>}
            {me.github && <a className="btn ghost" href={me.github}>GitHub</a>}
          </p></Reveal>
      </section>
    </main>
    <footer><span>© {new Date().getFullYear()} {me.name}</span><span>Made in South Africa</span></footer>
  </>
}
