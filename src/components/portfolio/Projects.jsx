import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { portfolio as p } from "../../data/portfolio";
import { usePortfolio } from "./context";
import { DemoAccess, PageTitle } from "./Common";
import { ArrowUpRight, Download } from "./icons";
import ResponsiveImage from "./ResponsiveImage";
import BaseEmphasis from "./Emphasis";
import { imageSource } from "../../lib/images";
import "./projects.css";

function Emphasis({ text }) {
  return <BaseEmphasis text={text} terms={[...p.projectEmphasis, ...p.emphasis]} />;
}

function FeatureIcon({ name = "layout" }) {
  const paths = {
    lock: "M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3",
    chart: "M4 3v17h17M8 15v-4m5 4V7m5 8V4",
    calendar: "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4m-9 7h3m4 0h3",
    steps: "M3 18h6v-5h6V8h6M17 4h4v4",
    wallet: "M20 7V4H4v16h16V7H4m12 5h5v4h-5z",
    repeat: "M3 8h17l-4-4M21 16H4l4 4M3 8v5m18 3v-5",
    sparkles: "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12m10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
    layout: "M3 4h18v16H3zM3 9h18M9 9v11",
    book: "M12 6C8 3 4 4 2 5v15c4-2 7-1 10 1 3-2 6-3 10-1V5c-3-1-7-2-10 1v15",
    search: "M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    image: "M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M7 7h1",
    pin: "M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13m0-16a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
    chat: "M3 3h18v14H9l-6 4zM7 8h10M7 12h7",
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.layout} /></svg>;
}
function Badges({ project }) {
  return <div className="case-badges"><span>{project.type}</span>{project.platform && <span>{project.platform}</span>}<span className="case-status">{project.status && <i aria-hidden="true" />}{project.status || p.projectCopy.statusPending}</span></div>;
}
function Tags({ items }) {
  return <div className="tags">{items.map(tag => <span key={tag}>{tag}</span>)}</div>;
}
function Stack({ project, compact = false }) {
  return project.tags.length ? <Tags items={project.tags} /> : <div className="stack-pending">{compact && <><p className="highlights-label">{p.projectCopy.highlightsLabel}</p><Tags items={project.highlights || []} /></>}<p className="muted">{p.projectCopy.stackPending}</p></div>;
}
function ExternalLinks({ project }) {
  return project.links.map(link => <Fragment key={link.url}><a className="button secondary" href={link.url} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight /></a><DemoAccess link={link} /></Fragment>);
}
function ScreenshotFrame({ image, frame, loading = "lazy" }) {
  return <div className={`screenshot-frame ${frame === "phone" ? "phone-frame" : "browser-frame"}`}>
    {frame !== "phone" && <div className="browser-bar" aria-hidden="true"><span>● ● ●</span><span>Project preview</span></div>}
    <ResponsiveImage src={image.src} alt={image.alt || image.label} width={image.width} height={image.height} loading={loading} sizes={frame === "phone" ? "300px" : "(max-width: 767px) 90vw, 800px"} draggable="false" />
  </div>;
}
function ProjectVisual({ project, featured }) {
  const images = project.gallery.length ? project.gallery : project.image ? [{src: project.image, alt: project.imageAlt}] : [];
  if (!images.length) return <div className={`project-preview pending-preview ${project.frame === "phone" ? "phone-preview" : ""}`}>
    <FeatureIcon name={project.frame === "phone" ? "wallet" : "chart"} />
    <strong>{project.cardTitle}</strong>
    <span>{p.projectCopy.screenshotsPending}</span>
  </div>;
  return <div className={`project-preview ${project.frame === "phone" ? "phone-preview" : ""}`}>
    {images.slice(0, featured && project.frame === "phone" ? 2 : 1).map(image => <ScreenshotFrame key={image.src} image={image} frame={project.frame} />)}
  </div>;
}
function ProjectCard({ project, featured = false }) {
  return <article className={`panel case-card ${featured ? "case-featured" : ""}`}>
    <ProjectVisual project={project} featured={featured} />
    <div className="case-card-copy">
      <p className="eyebrow">{featured ? "01 / FEATURED PROJECT" : `${String(p.projects.indexOf(project) + 1).padStart(2, "0")} / ${project.category}`}</p>
      <Badges project={project} />
      <h2><Link to={`${project.url}?mode=ui`}>{project.name}</Link></h2>
      <p><Emphasis text={project.description} /></p>
      {project.statusDetail && <p className="case-note">{project.statusDetail}</p>}
      <Stack project={project} compact />
      <div className="actions"><Link className="button" to={`${project.url}?mode=ui`}>View case study <ArrowUpRight /></Link>{featured && <ExternalLinks project={project} />}</div>
    </div>
  </article>;
}
export function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const ref = useRef(null);
  const measuredWidth = useRef(0);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    const measure = () => {
      const width = el.clientWidth;
      const next = el.getBoundingClientRect().height;
      const resized = measuredWidth.current !== width;
      measuredWidth.current = width;
      setHeight(previous => resized || filter === "All" ? next : Math.max(previous, next));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, [filter]);
  const filtered = p.projects.filter(project => filter === "All" || (project.filter || project.category) === filter);
  const featured = filtered.find(project => project.featured);
  return <div className="projects-page">
    <PageTitle label="03 / PROJECTS" title={p.projectCopy.title}>{p.projectCopy.intro}</PageTitle>
    <div className="projects-toolbar"><div className="filter-chips" role="group" aria-label="Filter projects">{p.projectFilters.map(option => <button className="button secondary" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}</div><p className="filter-count" role="status">{filter === "All" ? `${p.projects.length} projects` : `${filtered.length} of ${p.projects.length} projects`}</p></div>
    <div style={{ minHeight: height || undefined }}><div ref={ref} className="filter-results" key={filter}>
      {featured && <ProjectCard project={featured} featured />}
      <div className="case-grid">{filtered.filter(project => project !== featured).map(project => <ProjectCard key={project.slug} project={project} />)}</div>
    </div></div>
  </div>;
}
export function CaseGallery({ project }) {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const { viewImage } = usePortfolio();
  const images = project.gallery;
  if (!images.length) return <div className="panel gallery-pending"><FeatureIcon name="image" /><p>{p.projectCopy.screenshotsPending}</p></div>;
  const image = images[index];
  const move = step => setIndex(value => (value + step + images.length) % images.length);
  return <div className="case-gallery" role="region" aria-label={`${project.cardTitle} screenshots`}>
    <div className="gallery-stage"
      onTouchStart={event => {touch.current = event.touches.length === 1 ? {x: event.touches[0].clientX, y: event.touches[0].clientY} : null;}}
      onTouchEnd={event => {
        const start = touch.current; touch.current = null;
        const end = event.changedTouches[0];
        if (!start || !end) return;
        const dx = end.clientX - start.x, dy = end.clientY - start.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
      }}
      onKeyDown={event => {
        if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
          event.preventDefault();
          if (event.key === "Home") setIndex(0);
          else if (event.key === "End") setIndex(images.length - 1);
          else move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <button className="gallery-open" aria-label={`Enlarge ${image.label}`} onClick={() => viewImage(image.src, image.label, images.map(item => ({src: item.src, title: item.label})))}><ScreenshotFrame image={image} frame={project.frame} /><span className="gallery-enlarge">Enlarge <ArrowUpRight /></span></button>
    </div>
    <div className="case-gallery-controls"><button className="button secondary" aria-label="Previous screenshot" onClick={() => move(-1)}>←</button><p aria-live="polite"><strong>{index + 1} / {images.length}</strong><span>{image.label}</span></p><button className="button secondary" aria-label="Next screenshot" onClick={() => move(1)}>→</button></div>
    <div className="gallery-thumbnails" aria-label="Choose screenshot">{images.map((item, i) => <button key={item.src} aria-label={`Show ${item.label}`} aria-pressed={index === i} onClick={() => setIndex(i)}><ResponsiveImage src={item.src} alt={item.alt || item.label} loading="lazy" sizes="100px" /><span>{i + 1}</span></button>)}</div>
  </div>;
}
function AtAGlance({ project }) {
  return <aside className="panel case-glance"><h2>At a glance</h2><dl>{[["Role", project.role], ["Type", project.type], ["Status", project.status], ["Timeline", project.timeline], ["Stack", project.tags.join(" · ")]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || p.projectCopy.factPending}</dd></div>)}<div><dt>Links</dt><dd>{project.links.length ? project.links.map(link => <Fragment key={link.url}><a href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a><DemoAccess link={link} /></Fragment>) : p.projectCopy.linksPending}</dd></div></dl>{project.statusDetail && <p className="case-note">{project.statusDetail}</p>}</aside>;
}
export function ProjectDetail({ project }) {
  return <article className="case-study">
    <header className="case-heading"><p className="eyebrow">{project.category} / CASE STUDY</p><h1>{project.name}</h1><Badges project={project} /><div className="actions"><ExternalLinks project={project} />{!project.links.length && <p className="case-note">{p.projectCopy.linksPending}</p>}</div></header>
    <div className="case-layout"><AtAGlance project={project} /><div className="case-body">
      <section><h2>Overview</h2><p><Emphasis text={project.description} /></p><h3>The problem</h3><p><Emphasis text={project.problem || p.projectCopy.problemPending} /></p>{project.unconfirmedOutcome?.confirmed === true && <p>{project.unconfirmedOutcome.text}</p>}</section>
      <section><h2>Key features</h2><div className="feature-grid">{project.features.map(feature => <div className="panel case-feature" key={feature.title}><FeatureIcon name={feature.icon} /><h3>{feature.title}</h3><p><Emphasis text={feature.description} /></p></div>)}</div></section>
      <section><h2>Screenshot gallery</h2><CaseGallery project={project} /></section>
      <section><h2>What I built</h2>{project.built?.length ? <ul className="built-list">{project.built.map(line => <li key={line}><Emphasis text={line} /></li>)}</ul> : <p className="muted">{p.projectCopy.notesPending}</p>}</section>
      {project.proposal && <section className="panel proposal-card"><p className="eyebrow">APP PROPOSAL</p><h2>{project.proposal.title}</h2><p><Emphasis text={project.proposal.description} /></p><p><strong>{project.proposal.status}</strong></p><h3>Proposed stack</h3><Tags items={project.proposal.tags} /></section>}
      <section><h2>Tech stack</h2><Stack project={project} /></section>
      {project.video && <section id="demo-video"><h2>Demo video</h2><video className="demo-video" controls preload="none" poster={imageSource(project.video.poster, 1280)} aria-label={project.video.label}><source src={project.video.src} type="video/mp4" />Your browser does not support this video.</video><a className="button secondary" href={project.video.src} download>Download demo video <Download /></a></section>}
      {project.pipelines?.map(pipeline => <section key={pipeline.name}><h2>Automation pipeline</h2><h3>{pipeline.name}</h3><ol className="pipeline">{pipeline.steps.map(step => <li className="panel" key={step}>{step}</li>)}</ol></section>)}
    </div></div>
  </article>;
}
export function ProjectPage() {
  const { slug } = useParams();
  const location = useLocation();
  const path = `/projects/${slug}`;
  // Keep stable content/CLI IDs while resolving the shareable URL from data.
  const index = p.projects.findIndex(project => project.url === path || project.slug === slug);
  const project = p.projects[index];
  if (!project) return <><PageTitle label="404" title="Project not found" /><Link className="button" to="/projects?mode=ui">Back to projects</Link></>;
  if (project.url !== path) return <Navigate replace to={{ pathname: project.url, search: location.search, hash: location.hash }} />;
  const previous = p.projects[index - 1], next = p.projects[index + 1];
  return <div className="project-page"><Link className="back-link" to="/projects?mode=ui">← Back to projects</Link><ProjectDetail key={slug} project={project} /><nav className="case-pagination" aria-label="More projects">{previous && <Link to={`${previous.url}?mode=ui`}><span>← Previous project</span><strong>{previous.cardTitle}</strong></Link>}{next && <Link to={`${next.url}?mode=ui`}><span>Next project →</span><strong>{next.cardTitle}</strong></Link>}</nav><Link className="back-link" to="/projects?mode=ui">← Back to projects</Link></div>;
}
