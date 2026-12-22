import { Link } from "react-router-dom";
import { portfolio as p } from "../../data/portfolio";
import { ResumeLink } from "./Common";
import { ArrowUpRight, Mail } from "./icons";
import Emphasis from "./Emphasis";
import ResponsiveImage from "./ResponsiveImage";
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
        <ResponsiveImage src={p.portrait} alt={p.name} fetchPriority="high" loading="eager" sizes="(max-width: 767px) calc(100vw - 88px), (max-width: 1050px) 40vw, 424px" />
        <figcaption>DEVELOPER. LEARNER. BUILDER.</figcaption>
      </figure>
    </section>
  );
}
