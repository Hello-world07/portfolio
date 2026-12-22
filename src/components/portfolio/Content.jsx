import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { portfolio as p } from "../../data/portfolio";
import { socialLinks } from "../../lib/terminal";
import { usePortfolio } from "./context";
import { ArrowUpRight, Download, Mail } from "./icons";
import Emphasis from "./Emphasis";

export function ResumeLink() {
  return (
    <a className="button secondary" href={p.resume} download>
      Download Resume <Download />
    </a>
  );
}
export function Socials() {
  return (
    <div className="social-list">
      {socialLinks
        .filter((s) => s.url)
        .map((s) => (
          <a
            key={s.command}
            href={s.url}
            target={s.command === "email" ? undefined : "_blank"}
            rel="noreferrer"
          >
            <strong>{s.label}</strong>
            <span>{s.url.replace("mailto:", "")}</span>
            <ArrowUpRight />
          </a>
        ))}
    </div>
  );
}
export function PageTitle({ label, title, children }) {
  return (
    <div className="page-title">
      <p className="eyebrow">{label}</p>
      <h1>
        {title}
        <span className="accent">.</span>
      </h1>
      {children && <p>{children}</p>}
    </div>
  );
}
export function HomePage() {
  return (
    <section className="home-hero">
      <div>
        <h1>
          {p.name.split(" ")[0]}
          <br />
          {p.name.split(" ").slice(1).join(" ")}
          <span className="accent">.</span>
        </h1>
        <p className="hero-role">{p.role}</p>
        <p className="hero-summary">
          <Emphasis text={p.summary} />
        </p>
        <div className="actions">
          <Link className="button" to="/projects?mode=ui">
            View Projects <ArrowUpRight />
          </Link>
          <ResumeLink />
          <Link className="button secondary" to="/contact?mode=ui">
            Contact <Mail />
          </Link>
        </div>
        <ul className="home-facts" aria-label="Quick facts">
          <li>{p.location}</li>
          <li>
            <strong>{p.degreeSummary}</strong>
          </li>
          <li>
            <span className="status-dot" />
            {p.availability}
          </li>
        </ul>
      </div>
      <figure className="portrait-card">
        <img src={p.portrait} alt={p.name} fetchPriority="high" />
        <figcaption>DEVELOPER. LEARNER. BUILDER.</figcaption>
      </figure>
    </section>
  );
}
export function Education() {
  return (
    <section className="content-section">
      <h2>Education</h2>
      <div className="education-list">
        {p.education.map((e) => (
          <article className="panel" key={e.degree}>
            <p className="eyebrow">{e.detail}</p>
            <h3>{e.degree}</h3>
            <p>
              <Emphasis text={e.institution} />
            </p>
            {e.grade && (
              <p>
                <Emphasis text={e.grade} />
              </p>
            )}
            {e.focus && <p>{e.focus}</p>}
            {e.subjects && (
              <ul>
                {e.subjects.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section className="content-section">
      <h2>Experience</h2>
      {p.experience.map((e) => (
        <article className="panel" key={e.title}>
          <p className="eyebrow">{e.period}</p>
          <h3>{e.title}</h3>
          <p>
            <Emphasis text={e.organization} />
          </p>
          <p>
            <Emphasis text={e.description} />
          </p>
        </article>
      ))}
    </section>
  );
}
export function AboutPage() {
  return (
    <>
      <PageTitle label="01 / ABOUT" title="Curiosity, put into practice" />
      <div className="reading-copy">
        {p.about.map((t) => (
          <p key={t}>
            <Emphasis text={t} />
          </p>
        ))}
      </div>
      <section className="reading-copy content-section">
        <h2>How I approach development</h2>
        <p>
          <Emphasis text={p.approach} />
        </p>
      </section>
      <Education />
      <Experience />
      <div className="actions">
        <Link className="button secondary" to="/certificates?mode=ui">
          View certificates <ArrowUpRight />
        </Link>
        <ResumeLink />
      </div>
    </>
  );
}
export function SkillsPage() {
  return (
    <>
      <PageTitle label="02 / TOOLKIT" title="The tools behind the work" />
      <div className="two-column">
        {p.skills.map((s) => (
          <section className="panel" key={s.category}>
            <h2>{s.category}</h2>

            <div className="tags">
              {s.items.map((item) => (
                <span key={item}>
                  <strong>{item}</strong>
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="panel content-section">
        <h2>Currently exploring</h2>

        <div className="tags">
          {p.exploring.map((s) => (
            <span key={s}>
              <strong>{s}</strong>
            </span>
          ))}
        </div>
      </section>
      <ResumeLink />
    </>
  );
}
export function ProjectLinks({ project }) {
  return (
    <div className="actions">
      {project.links.map((link) => (
        <a
          className="button secondary"
          href={link.url}
          key={link.url}
          target="_blank"
          rel="noreferrer"
        >
          {link.label}
          <ArrowUpRight />
        </a>
      ))}
      {!project.links.length && !project.gallery.length && (
        <a
          className="button secondary"
          href={p.resume}
          target="_blank"
          rel="noreferrer"
        >
          Read in resume <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
export function ProjectsPage() {
  return (
    <>
      <PageTitle label="03 / PROJECTS" title="Learning by building">
        {p.projectsIntro}
      </PageTitle>
      <div className="two-column project-grid">
        {p.projects.map((project, i) => (
          <article className="panel project-card" key={project.slug}>
            <div className="project-art" aria-hidden="true">
              {project.image ? (
                <img src={project.image} alt="" loading="lazy" />
              ) : (
                <span>{project.glyph}</span>
              )}
            </div>
            <p className="eyebrow">
              {String(i + 1).padStart(2, "0")} / {project.category}
            </p>
            <h2>{project.cardTitle}</h2>
            <p className="project-outcome">
              <Emphasis text={project.outcome} />
            </p>
            <div className="tags">
              {project.tags.map((t) => (
                <span key={t}>
                  <strong>{t}</strong>
                </span>
              ))}
            </div>
            <Link className="button" to={`${project.url}?mode=ui`}>
              Explore project <ArrowUpRight />
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
export function Gallery({ images }) {
  const { viewImage } = usePortfolio();
  return (
    <div className="gallery">
      {images.map((image) => (
        <figure key={image.src}>
          <button
            onClick={() => viewImage(image.src, image.label)}
            aria-label={`Enlarge ${image.label}`}
          >
            <img src={image.src} alt={image.label} loading="lazy" />
            <span>
              Enlarge <ArrowUpRight />
            </span>
          </button>
          <figcaption>{image.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
export function ProjectDetail({ project }) {
  return (
    <article>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.name}</h1>
      <p className="detail-description">
        <Emphasis text={project.description} />
      </p>
      <h2>Tech stack</h2>
      <div className="tags">
        {project.tags.map((t) => (
          <span key={t}>
            <strong>{t}</strong>
          </span>
        ))}
      </div>
      <ProjectLinks project={project} />
      <section className="content-section">
        <h2>Key features</h2>
        <div className="two-column">
          {project.features.map((f) => (
            <section className="panel" key={f.title}>
              <h3>{f.title}</h3>
              {f.description && (
                <p>
                  <Emphasis text={f.description} />
                </p>
              )}
            </section>
          ))}
        </div>
      </section>
      {project.gallery.length > 0 && (
        <section className="content-section">
          <h2>Screenshot gallery</h2>
          <Gallery images={project.gallery} />
        </section>
      )}
      {project.video && (
        <section className="content-section">
          <h2>Demo video</h2>
          <video
            className="demo-video"
            controls
            preload="none"
            poster={project.video.poster}
            aria-label={project.video.label}
          >
            <source src={project.video.src} type="video/mp4" />
            Your browser does not support this video.{" "}
            <a href={project.video.src}>Download demo</a>
          </video>
          <a className="button secondary" href={project.video.src} download>
            Download demo video <Download />
          </a>
        </section>
      )}
      {project.pipelines?.map((pipeline) => (
        <section className="content-section" key={pipeline.name}>
          <h2>Automation pipeline</h2>
          <h3>{pipeline.name}</h3>
          <ol className="pipeline">
            {pipeline.steps.map((step) => (
              <li className="panel" key={step}>
                {step}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </article>
  );
}
export function ProjectPage() {
  const { slug } = useParams();
  const project = p.projects.find((p) => p.slug === slug);
  return project ? (
    <>
      <Link className="back-link" to="/projects?mode=ui">
        ← All projects
      </Link>
      <ProjectDetail project={project} />
    </>
  ) : (
    <NotFound />
  );
}
export function CertificateCard({ certificate }) {
  const { viewImage } = usePortfolio();
  return (
    <article className="panel certificate-card">
      {certificate.image ? (
        <button
          className="certificate-image"
          onClick={() => viewImage(certificate.image, certificate.name)}
          aria-label={`View ${certificate.name} certificate`}
        >
          <img
            src={certificate.image}
            alt={`${certificate.name} certificate`}
            loading="lazy"
          />
          <span>
            Click to view <ArrowUpRight />
          </span>
        </button>
      ) : (
        <a
          className="certificate-placeholder"
          href={p.resume}
          target="_blank"
          rel="noreferrer"
        >
          Documented in resume <ArrowUpRight />
        </a>
      )}
      <h2>{certificate.cardTitle}</h2>
      <p className="certificate-meta">
        <strong>{certificate.issuer}</strong>
        <strong>{certificate.year}</strong>
      </p>
      <details>
        <summary>Details</summary>
        <p>
          <Emphasis text={certificate.description} />
        </p>
      </details>
    </article>
  );
}
export function CertificatesPage() {
  return (
    <>
      <PageTitle label="04 / CERTIFICATES" title="Always learning">
        {p.certificatesIntro}
      </PageTitle>
      <div className="two-column certificates-grid">
        {p.certificates.map((certificate, i) => (
          <CertificateCard
            key={certificate.slug}
            certificate={certificate}
            index={i}
          />
        ))}
      </div>
    </>
  );
}
export function ContactDetails() {
  return (
    <>
      <p>{p.contact.intro}</p>
      <Socials />
      <ResumeLink />
    </>
  );
}
export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const next = {};
    if (!values.name.trim()) next.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Enter a valid email address";
    if (!values.message.trim()) next.message = "Message is required";
    if (values.message.length > p.contact.maxChars)
      next.message = `Use no more than ${p.contact.maxChars} characters`;
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    setStatus("Sending your message…");
    try {
      const response = await fetch(p.contact.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          Object.fromEntries(
            Object.entries(values).map(([k, v]) => [k, v.trim()]),
          ),
        ),
      });
      if (!response.ok) throw new Error("Send failed");
      setValues({ name: "", email: "", message: "" });
      setStatus("Message sent successfully! I’ll get back to you soon.");
    } catch {
      setStatus(
        "Message could not be sent. Please try again or email me directly.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="panel contact-form" onSubmit={submit} noValidate>
      <h2>Send a message</h2>
      {["name", "email", "message"].map((name) => (
        <div className="field" key={name}>
          <label htmlFor={`contact-${name}`}>
            {name[0].toUpperCase() + name.slice(1)}
          </label>
          {name === "message" ? (
            <textarea
              id={`contact-${name}`}
              name={name}
              rows={6}
              required
              value={values[name]}
              maxLength={p.contact.maxChars}
              aria-invalid={!!errors[name]}
              aria-describedby={
                errors[name] ? `${name}-error` : "message-count"
              }
              onChange={(e) => {
                setValues({ ...values, [name]: e.target.value });
                setErrors({ ...errors, [name]: "" });
              }}
            />
          ) : (
            <input
              id={`contact-${name}`}
              name={name}
              type={name === "email" ? "email" : "text"}
              autoComplete={name}
              required
              value={values[name]}
              aria-invalid={!!errors[name]}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              onChange={(e) => {
                setValues({ ...values, [name]: e.target.value });
                setErrors({ ...errors, [name]: "" });
              }}
            />
          )}
          {errors[name] && (
            <p className="field-error" id={`${name}-error`}>
              {errors[name]}
            </p>
          )}
        </div>
      ))}
      <p className="muted" id="message-count">
        {values.message.length}/{p.contact.maxChars} characters
      </p>
      <button className="button" disabled={busy} type="submit">
        {busy ? "Sending…" : "Send message"}
        <Mail />
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
export function ContactPage() {
  return (
    <>
      <PageTitle
        label="05 / CONTACT"
        title="Let’s build something meaningful"
      />
      <div className="contact-grid">
        <div>
          <ContactDetails />
        </div>
        <ContactForm />
      </div>
    </>
  );
}
export function NotFound() {
  return (
    <>
      <PageTitle label="404" title="Page not found" />
      <Link className="button" to="/?mode=ui">
        Back home
      </Link>
    </>
  );
}
