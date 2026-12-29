import { useLayoutEffect } from "react";
import { imageSource, imageSrcSet } from "../../lib/images";
import { Link } from "react-router-dom";
import { portfolio as p } from "../../data/portfolio";
import { ResumeLink } from "./Common";
import { ArrowUpRight, Mail } from "./icons";
import Emphasis from "./Emphasis";
import ResponsiveImage from "./ResponsiveImage";
const portraitSizes = "(max-width: 767px) calc(100vw - 88px), (max-width: 1050px) 40vw, 424px";

export function HomePage() {
  useLayoutEffect(() => {
    // Only mounted for the UI home, never for CLI or other routes. Match the
    // image's responsive candidates so the preload cannot fetch a second size.
    const preload = document.createElement("link");
    preload.rel = "preload";
    preload.as = "image";
    preload.type = "image/webp";
    preload.imageSrcset = imageSrcSet(p.portrait) || "";
    preload.imageSizes = portraitSizes;
    preload.href = imageSource(p.portrait);
    preload.fetchPriority = "high";
    document.head.appendChild(preload);
    return () => preload.remove();
  }, []);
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
        <ResponsiveImage src={p.portrait} alt={p.name} fetchPriority="high" loading="eager" sizes={portraitSizes} />
        <figcaption>DEVELOPER. LEARNER. BUILDER.</figcaption>
      </figure>
    </section>
  );
}
