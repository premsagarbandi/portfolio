import { useEffect } from 'react'
import { useSite } from './SiteContext'
import { T, Add, Del, LinkEdit, Photo } from './components/Editable'
import { AdminBar, AdminLink } from './components/AdminBar'

const NAV = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact']]

function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function Tags({ path, items }) {
  return (
    <div className="tags">
      {items.map((_, i) => (
        <span className="tag" key={i}>
          <T path={`${path}.${i}`} />
          <Del path={path} index={i} />
        </span>
      ))}
      <Add path={path} tpl="New" label="tag" />
    </div>
  )
}

function Head({ s }) {
  return (
    <div className="head reveal">
      <T as="p" className="eyebrow" path={`${s}.label`} />
      <T as="h2" path={`${s}.title`} />
      {s !== 'education' && s !== 'about' && <T as="p" className="lead" path={`${s}.intro`} multi />}
    </div>
  )
}

export default function App() {
  const { content: c, editMode } = useSite()
  useReveal(c)

  return (
    <>
      <header className="nav">
        <a href="#home" className="logo"><span>PS</span> <T path="brand" /></a>
        <nav>{NAV.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
        <a className="btn primary sm" href="#contact">Let’s Talk ↗</a>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="blob b1" /><div className="blob b2" />
          <div className="hero-text">
            <p className="pill"><i /> <T path="status" /></p>
            <T as="p" className="role" path="hero.role" />
            <T as="h1" path="hero.title" multi />
            <T as="p" className="lead" path="hero.intro" multi />
            <div className="cta">
              <a className="btn primary" href="#projects">View My Work ↓</a>
              <a className="btn ghost" href="#contact">Get In Touch ↗</a>
            </div>
            <Tags path="hero.tags" items={c.hero.tags} />
          </div>
          <div className="hero-art">
            <div className="code-card">
              <div className="bar"><i /><i /><i /><span>Backend.java</span></div>
              <pre><T as="code" path="hero.code" multi /></pre>
              <T as="small" path="hero.caption" />
            </div>
            <div className="profile-card">
              <Photo path="hero.photo" alt="Profile photo" />
              <div><T as="strong" path="hero.name" /><T as="span" path="hero.subtitle" /></div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about">
          <Head s="about" />
          <div className="about-grid">
            <div className="reveal">
              {c.about.paragraphs.map((_, i) => (
                <div className="para" key={i}>
                  <T as="p" path={`about.paragraphs.${i}`} multi />
                  <Del path="about.paragraphs" index={i} />
                </div>
              ))}
              <Add path="about.paragraphs" tpl="New paragraph…" label="paragraph" />
            </div>
            <div className="stats reveal">
              {c.about.stats.map((_, i) => (
                <div className="stat" key={i}>
                  <T as="b" path={`about.stats.${i}.value`} />
                  <T as="span" path={`about.stats.${i}.label`} />
                  <Del path="about.stats" index={i} />
                </div>
              ))}
              <Add path="about.stats" tpl={{ value: '0', label: 'New stat' }} label="stat" />
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <Head s="skills" />
          <div className="grid3">
            {c.skills.groups.map((_, i) => (
              <article className="card reveal" key={i}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <Del path="skills.groups" index={i} />
                <T as="h3" path={`skills.groups.${i}.title`} />
                <T as="p" path={`skills.groups.${i}.desc`} multi />
                <Tags path={`skills.groups.${i}.tags`} items={c.skills.groups[i].tags} />
              </article>
            ))}
          </div>
          <Add path="skills.groups" tpl={{ title: 'New category', desc: 'Describe it…', tags: ['Tag'] }} label="skill category" />
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <Head s="projects" />
          <div className="projects">
            {c.projects.items.map((p, i) => (
              <article className={'project reveal' + (i === 0 ? ' featured' : '')} key={i}>
                <Del path="projects.items" index={i} />
                <T as="p" className="eyebrow" path={`projects.items.${i}.tag`} />
                <T as="h3" path={`projects.items.${i}.title`} />
                <T as="p" path={`projects.items.${i}.desc`} multi />
                <ul>
                  {p.bullets.map((_, j) => (
                    <li key={j}><T path={`projects.items.${i}.bullets.${j}`} /><Del path={`projects.items.${i}.bullets`} index={j} /></li>
                  ))}
                </ul>
                <Add path={`projects.items.${i}.bullets`} tpl="New point" label="point" />
                <Tags path={`projects.items.${i}.stack`} items={p.stack} />
                {p.link && !editMode && <a className="btn ghost sm" href={p.link} target="_blank" rel="noreferrer">View code ↗</a>}
                <LinkEdit path={`projects.items.${i}.link`} label="Project link" />
              </article>
            ))}
          </div>
          <Add path="projects.items" tpl={{ tag: 'CATEGORY', title: 'New project', desc: 'What it does…', bullets: ['Highlight'], stack: ['Tech'], link: '' }} label="project" />
        </section>

        {/* EDUCATION */}
        <section id="education">
          <Head s="education" />
          <div className="timeline">
            {c.education.items.map((_, i) => (
              <div className="tl reveal" key={i}>
                <T as="span" className="years" path={`education.items.${i}.years`} />
                <T as="span" className="eyebrow" path={`education.items.${i}.degree`} />
                <T as="h3" path={`education.items.${i}.title`} />
                <T as="p" path={`education.items.${i}.school`} />
                <Del path="education.items" index={i} />
              </div>
            ))}
          </div>
          <Add path="education.items" tpl={{ years: '2000 — 2004', degree: 'DEGREE', title: 'Course', school: 'Institution' }} label="education" />
          <T as="h3" className="sub" path="education.certsLabel" />
          <div className="grid2">
            {c.education.certs.map((_, i) => (
              <div className="cert reveal" key={i}>
                <T as="span" className="years" path={`education.certs.${i}.year`} />
                <T as="strong" path={`education.certs.${i}.title`} />
                <T as="p" path={`education.certs.${i}.issuer`} />
                <Del path="education.certs" index={i} />
              </div>
            ))}
          </div>
          <Add path="education.certs" tpl={{ year: '2026', title: 'Certification', issuer: 'Issuer' }} label="certification" />
        </section>

        {/* CONTACT */}
        <section id="contact">
          <Head s="contact" />
          <div className="grid2">
            {c.contact.links.map((l, i) => {
              const inner = (
                <>
                  <T as="span" className="years" path={`contact.links.${i}.label`} />
                  <T as="strong" path={`contact.links.${i}.value`} />
                </>
              )
              return (
                <div className="cert reveal link-card" key={i}>
                  {editMode ? inner : <a href={l.href} target="_blank" rel="noreferrer">{inner}<em>↗</em></a>}
                  <LinkEdit path={`contact.links.${i}.href`} />
                  <Del path="contact.links" index={i} />
                </div>
              )
            })}
          </div>
          <Add path="contact.links" tpl={{ label: 'Label', value: 'Value', href: 'https://' }} label="contact link" />
        </section>
      </main>

      <footer>
        <T path="footer" />
        <AdminLink />
      </footer>
      <AdminBar />
    </>
  )
}
