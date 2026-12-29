import { portfolio as p } from "../../data/portfolio";
import { socialLinks } from "../../lib/preferences";
import { ArrowUpRight, Download } from "./icons";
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

export function DemoAccess({ link }) {
  if (!link.password) return null;
  return <span className="demo-access">Demo password: <code>{link.password}</code></span>;
}
