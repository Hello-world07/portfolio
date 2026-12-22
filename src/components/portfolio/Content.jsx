import { Link, useParams } from "react-router-dom";
import { useLayoutEffect, useRef, useState } from "react";
import { portfolio as p } from "../../data/portfolio";
import { ResumeLink, Socials, PageTitle } from "./Common";
export { ResumeLink, Socials, PageTitle } from "./Common";
import ResponsiveImage from "./ResponsiveImage";
import { imageSource } from "../../lib/images";
import { usePortfolio } from "./context";
import { ArrowUpRight, Download, Mail } from "./icons";
import Emphasis from "./Emphasis";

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
function FilterChips({ label, options, selected, onChange }) {
  return <div className="filter-chips" role="group" aria-label={label}>{options.map(option => <button key={option} className="button secondary" aria-pressed={selected === option} onClick={() => onChange(option)}>{option}</button>)}</div>;
}
// Reserve the measured unfiltered height so a filter never pulls the footer upward.
function useFilterHeight(selected) {
  const ref = useRef(null);
  const width = useRef(0);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    const update = () => {
      const nextWidth = element.clientWidth;
      const nextHeight = element.getBoundingClientRect().height;
      const resized = width.current !== nextWidth;
      width.current = nextWidth;
      setHeight(previous => resized || selected === "All" ? nextHeight : Math.max(previous, nextHeight));
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, [selected]);
  return [ref, height];
}
function ProjectCard({ project, featured = false }) {
  const number = p.projects.indexOf(project) + 1;
  return <article className={`panel project-card${featured ? " featured-project" : ""}`}>
    <div className="project-art" aria-hidden="true">{project.image ? <ResponsiveImage src={project.image} alt="" loading={featured ? "eager" : "lazy"} sizes="(max-width: 767px) calc(100vw - 84px), 520px" /> : <span>{project.glyph}</span>}</div>
    <div className="project-card-copy">
      <p className="eyebrow">{String(number).padStart(2, "0")} / {project.category}{featured && " / FEATURED"}</p>
      <h2>{project.cardTitle}</h2>
      <p className="project-outcome"><Emphasis text={project.outcome} /></p>
      <div className="tags">{project.tags.map(t => <span key={t}><strong>{t}</strong></span>)}</div>
      <div className="actions">
        <Link className="button" to={`${project.url}?mode=ui`}>Explore project <ArrowUpRight /></Link>
        {featured && (project.video ? <Link className="button secondary" to={`${project.url}?mode=ui#demo-video`}>Watch demo <ArrowUpRight /></Link> : project.links[0] && <a className="button secondary" href={project.links[0].url} target="_blank" rel="noreferrer">{project.links[0].label} <ArrowUpRight /></a>)}
      </div>
    </div>
  </article>;
}
export function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(p.projects.map(project => project.category))];
  const filtered = p.projects.filter(project => category === "All" || project.category === category);
  const featured = filtered.find(project => project.featured);
  const remaining = filtered.filter(project => project !== featured);
  const [resultsRef, height] = useFilterHeight(category);
  return <>
    <PageTitle label="03 / PROJECTS" title="Learning by building">{p.projectsIntro}</PageTitle>
    <FilterChips label="Filter projects by category" options={categories} selected={category} onChange={setCategory} />
    <p className="filter-count" role="status">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
    <div className="filter-stage" style={{minHeight: height || undefined}}>
      <div ref={resultsRef} className="filter-results" key={category}>
        {featured && <ProjectCard project={featured} featured />}
        <div className="project-grid two-column">{remaining.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
      </div>
    </div>
  </>;
}
export function Gallery({ images }) {
  const { viewImage } = usePortfolio();
  return (
    <div className="gallery">
      {images.map((image) => (
        <figure key={image.src}>
          <button
            onClick={() => viewImage(image.src, image.label, images.map(item => ({ src: item.src, title: item.label })))}
            aria-label={`Enlarge ${image.label}`}
          >
            <ResponsiveImage src={image.src} alt={image.label} loading="lazy" sizes="(max-width: 767px) calc(100vw - 36px), 540px" />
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
        <section className="content-section" id="demo-video">
          <h2>Demo video</h2>
          <video
            className="demo-video"
            controls
            preload="none"
            poster={imageSource(project.video.poster, 1280)}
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
export function CertificateCard({ certificate, gallery }) {
  const { viewImage } = usePortfolio();
  const images = gallery || p.certificates.filter(cert => cert.image).map(cert => ({ src: cert.image, title: cert.name, original: cert.originalUrl || cert.image }));
  const open = () => viewImage(certificate.image, certificate.name, images);
  return (
    <article className="panel certificate-card">
      {certificate.image ? (
        <button
          className="certificate-image"
          onClick={open}
          aria-label={`View ${certificate.name} certificate`}
        >
          <ResponsiveImage
            sizes="(max-width: 767px) calc(100vw - 84px), (max-width: 1023px) 44vw, 308px"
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
      <h2>{certificate.image ? <button className="certificate-title text-command" onClick={open}>{certificate.cardTitle}</button> : <a className="certificate-title" href={p.resume} target="_blank" rel="noreferrer">{certificate.cardTitle}</a>}</h2>
      <p className="certificate-meta">
        <strong className="issuer-badge">{certificate.issuer}</strong>
        <time dateTime={String(certificate.year)}>{certificate.year}</time>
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
  const [issuer, setIssuer] = useState("All");
  const issuers = ["All", ...new Set(p.certificates.flatMap(cert => cert.issuerGroups || [cert.issuer]))];
  const filtered = p.certificates.filter(cert => issuer === "All" || (cert.issuerGroups || [cert.issuer]).includes(issuer));
  const gallery = filtered.filter(cert => cert.image).map(cert => ({src: cert.image, title: cert.name, original: cert.originalUrl || cert.image}));
  const [resultsRef, height] = useFilterHeight(issuer);
  return <>
    <PageTitle label="04 / CERTIFICATES" title="Always learning">{p.certificatesIntro}</PageTitle>
    <FilterChips label="Filter certificates by issuer" options={issuers} selected={issuer} onChange={setIssuer} />
    <p className="filter-count" role="status">{filtered.length} {filtered.length === 1 ? "certificate" : "certificates"}{issuer !== "All" && ` of ${p.certificates.length}`}</p>
    <div className="filter-stage" style={{minHeight: height || undefined}}><div ref={resultsRef} key={issuer} className="filter-results two-column certificates-grid">{filtered.map(certificate => <CertificateCard key={certificate.slug} certificate={certificate} gallery={gallery} />)}</div></div>
  </>;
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
