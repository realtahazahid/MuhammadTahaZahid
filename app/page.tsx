import {
  profile,
  stats,
  projects,
  experience,
  skills,
  marquee,
  education,
  awards,
  certifications,
  facts,
} from "@/data/profile";
import { Nav, Reveal, RoleTicker, LocalClock, Spotlight } from "@/components/client";
import type { CSSProperties } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
];

const Arrow = () => <span className="arrow">→</span>;
const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Home() {
  return (
    <main id="top">
      <Nav links={navLinks} />

      {/* ───────── HERO ───────── */}
      <section className="hero">
        <div className="hero-grid" aria-hidden />
        <div className="glow glow-a" aria-hidden />
        <div className="glow glow-b" aria-hidden />
        <div className="container">
          <div className="hero-top">
          <div>
          <div className="status">
            <span className="dot" />
            {profile.location} · <LocalClock timezone={profile.timezone} /> PKT
          </div>

          <h1>
            <span className="line">
              <span>Muhammad Taha</span>
            </span>
            <span className="line">
              <span>
                Zahid<em>, engineer.</em>
              </span>
            </span>
          </h1>

          <RoleTicker roles={profile.roles} />
          </div>
          <div className="portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/taha.jpg" alt={profile.name} width={400} height={400} />
            <span className="chip">
              <span className="dot" /> Open to work
            </span>
          </div>
          </div>

          <div className="hero-bottom">
            <div>
              <p className="lead">
                {profile.tagline} Final-year Computer Science at <strong>FAST NUCES Lahore</strong>.
              </p>
              <div className="actions">
                <a href="#work" className="btn btn-primary">
                  View my work <Arrow />
                </a>
                <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  GitHub
                </a>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="v">{s.value}</div>
                  <div className="l">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span className="marquee-item" key={i}>
              {m}
            </span>
          ))}
        </div>
      </div>

      {/* ───────── ABOUT ───────── */}
      <section id="about">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">About</p>
              <h2 className="section-title">
                Systems-first.<br /> <em>Product-minded.</em>
              </h2>
            </div>
          </Reveal>
          <div className="about-grid">
            <Reveal className="about-text">
              {profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <dl className="facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.15} className="edu-stack">
              {education.map((e, i) => (
                <Spotlight key={e.school} className={`edu-card ${i > 0 ? "small" : ""}`}>
                  <div className="badge">{i === 0 ? "Education" : "Summer School"}</div>
                  <h3>{e.school}</h3>
                  <div className="full">{e.full}</div>
                  <div className="row">
                    <span>{e.degree}</span>
                    <span>{e.period}</span>
                  </div>
                </Spotlight>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── EXPERIENCE ───────── */}
      <section id="experience">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Experience</p>
              <h2 className="section-title">
                Where I&apos;ve <em>built &amp; led.</em>
              </h2>
            </div>
          </Reveal>
          <div className="timeline">
            {experience.map((x, i) => (
              <Reveal key={x.role + x.org} delay={i * 0.05} className="exp">
                <div className="period">{x.period}</div>
                <div>
                  <h3>{x.role}</h3>
                  <div className="org">{x.org}</div>
                  <ul>
                    {x.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── WORK ───────── */}
      <section id="work">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="section-title">
                Things I&apos;ve <em>shipped.</em>
              </h2>
            </div>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              All repositories <Arrow />
            </a>
          </Reveal>

          <div className="projects">
            {projects.map((p, i) => (
              <Spotlight
                key={p.title}
                className={`project ${p.featured ? "featured" : ""}`}
                style={{ "--c": p.accent } as CSSProperties}
              >
                <div className="art" aria-hidden />
                <div className="top">
                  <span className="kicker">
                    <i />
                    {p.kicker}
                  </span>
                  <span className="num">{pad(i)}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.stack.map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                {(p.github || p.live) && (
                  <div className="links">
                    {p.live && (
                      <a className="icon-link" href={p.live} target="_blank" rel="noreferrer">
                        Live ↗
                      </a>
                    )}
                    {p.github && (
                      <a className="icon-link" href={p.github} target="_blank" rel="noreferrer">
                        Code ↗
                      </a>
                    )}
                  </div>
                )}
              </Spotlight>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── SKILLS + RECOGNITION ───────── */}
      <section id="skills">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Toolkit</p>
              <h2 className="section-title">
                Skills &amp; <em>recognition.</em>
              </h2>
            </div>
          </Reveal>

          <div className="skills">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 0.08}>
                <Spotlight className="skill-card">
                  <h4>{g.group}</h4>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </Spotlight>
              </Reveal>
            ))}
          </div>

          <div className="recog">
            <Reveal className="award-list">
              <p className="mini-title">Honors &amp; awards</p>
              {awards.map((a) => (
                <div className="award" key={a.detail}>
                  <span className="pos">{a.title.split(" ")[0]}</span>
                  <span className="what">
                    {a.detail}
                    <small>{a.title}</small>
                  </span>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="cert-list">
              <p className="mini-title">Certifications</p>
              <ul>
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── CONTACT ───────── */}
      <section id="contact" className="contact">
        <div className="glow glow-a" style={{ top: "20%", right: "20%" }} aria-hidden />
        <div className="container">
          <Reveal>
            <p className="eyebrow" style={{ justifyContent: "center" }}>
              Contact
            </p>
            <h2 style={{ marginTop: 24 }}>
              Let&apos;s build
              <br />
              <em>something real.</em>
            </h2>
            <p>Open to internships, full-time roles and interesting collaborations. My inbox is always open.</p>
            <div className="socials">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  {profile.email} <Arrow />
                </a>
              )}
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                LinkedIn
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                GitHub
              </a>
              <a href={profile.links.x} target="_blank" rel="noreferrer" className="btn btn-ghost">
                X / Twitter
              </a>
              {profile.resume && (
                <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  Résumé
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <footer>
        <div className="container foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>
    </main>
  );
}
