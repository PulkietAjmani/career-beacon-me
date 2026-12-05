import { useEffect, useRef } from "react";
import { Download, Mail, Github } from "lucide-react";
import { profile, work, teams, projects, skills, education, type Role } from "@/content";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="wordmark" href="#top">{profile.name}</a>
        <nav className="site-nav" aria-label="Sections">
          <a className="nav-section" href="#experience">Experience</a>
          <a className="nav-section" href="#projects">Projects</a>
          <a className="nav-section" href="#skills">Skills</a>
          <a className="nav-section" href="#contact">Contact</a>
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noopener">Resume</a>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  const [first, last] = profile.name.split(" ");
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <h1>
            <span>{first}</span>
            <span>{last}</span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <p className="hero-now">{profile.now}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={profile.resume} download>
              <Download aria-hidden="true" /> Download resume
            </a>
            <a className="btn btn-secondary" href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" /> Email me
            </a>
          </div>
        </div>
        <div className="footprint">
          <img src={profile.photo} alt={`${profile.name} in Paris`} width={900} height={1200} />
          <span className="pad" aria-hidden="true" />
          <span className="pad" aria-hidden="true" />
          <span className="pad" aria-hidden="true" />
          <span className="pad" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

/** One gold trace that draws itself down the roles the first time it scrolls into view. */
function Timeline({ roles }: { roles: Role[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-lit");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-lit");
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="timeline" ref={ref}>
      <span className="lit" aria-hidden="true" />
      <ol className="roles">
      {roles.map((r) => (
        <li key={r.title + r.org} className={r.current ? "role current" : "role"}>
          <div className="role-dates">
            {r.dates}
            {r.current && <><br />Current</>}
          </div>
          <div className="role-body">
            <span className="via" aria-hidden="true" />
            <h4>{r.title}</h4>
            <p className="role-org">
              {r.org} <span className="role-place">in {r.place}</span>
            </p>
            <ul>
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
      </ol>
    </div>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-h">
      <div className="wrap">
        <h2 id="experience-h">Experience</h2>
        <h3 className="subhead">Work</h3>
        <Timeline roles={work} />
        <h3 className="subhead">Teams and clubs</h3>
        <Timeline roles={teams} />
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <h2 id="projects-h">Projects</h2>
        <div className="projects">
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <h3>
                <a href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a>
              </h3>
              <p>{p.summary}</p>
              <p className="stack">{p.stack}</p>
              <a className="source" href={p.href} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" /> View code on GitHub
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <h2 id="skills-h">Skills</h2>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group} style={{ display: "contents" }}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-h">
      <div className="wrap">
        <h2 id="education-h">Education</h2>
        <div className="edu">
          <div className="edu-dates">{education.dates}</div>
          <div>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <p className="dim">{education.extra}</p>
            <p className="coursework">
              <span className="dim">Coursework: </span>
              {education.coursework.join(", ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h">Get in touch</h2>
        <p className="lede">I'm interested in AI, ML and systems roles. Email is the fastest way to reach me.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <ul className="contact-links">
          <li><a href={profile.resume} download>Download resume (PDF)</a></li>
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            </li>
          ))}
          <li><a href={`tel:${profile.phone}`}>{profile.phoneDisplay}</a></li>
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Toronto and Kingston, Ontario</span>
      </div>
    </footer>
  );
}
