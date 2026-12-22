import { portfolio } from "../data/portfolio.js";
export const themes = ["green", "amber", "light"];
export const pages = [{ path: "/", label: "Home" }, ...portfolio.navigation];
export const socialLinks = [
  ...portfolio.socials,
  { label: "Email", command: "email", url: `mailto:${portfolio.email}` },
  { label: "Website", command: "website", url: portfolio.website },
].sort(
  (a, b) =>
    portfolio.contact.socialOrder.indexOf(a.command) -
    portfolio.contact.socialOrder.indexOf(b.command),
);
export const commands = [
  ["help", "All available commands"],
  ["about", "The introduction"],
  ["education", "B.Tech, Diploma, and SSC"],
  ["experience", "Android development internship"],
  ["skills", "Every skill category"],
  ["projects", "Numbered project list"],
  ["open", "open <project name or number>"],
  ["certificates", "Numbered certificate list"],
  ["cert", "cert <name or number>"],
  ["contact", "Contact details and form"],
  ["socials", "All social profiles"],
  ...socialLinks.map((s) => [s.command, s.label]),
  ["resume", "Download the resume"],
  ["hire", "A short introduction"],
  ["ui", "Switch to UI mode"],
  ["goto", "goto <home | about | skills | projects | certificates | contact>"],
  ["theme", "theme <green | amber | light>"],
  ["clear", "Clear terminal output"],
].map(([name, description]) => ({ name, description }));
const aliases = {
  "show me your projects": "projects",
  "show projects": "projects",
  "your projects": "projects",
  "tell me about yourself": "about",
  "who are you": "about",
  "about me": "about",
  "show me your skills": "skills",
  "what are your skills": "skills",
  "download resume": "resume",
  "download your resume": "resume",
  "show me your resume": "resume",
  "get in touch": "contact",
  "how can i contact you": "contact",
  "hire you": "hire",
  "i want to hire you": "hire",
  "help me": "help",
  x: "twitter",
  "show me your certificates": "certificates",
};
export function normalizeCommand(value) {
  const text = value
    .trim()
    .toLowerCase()
    .replace(/[?!.]+$/, "")
    .replace(/\s+/g, " ");
  if (aliases[text]) return aliases[text];
  if (
    /^(?:please |can you |could you |i want to |i would like to )?(?:show|list|view|see)(?: me)?(?: your| the| my)? (projects|skills|education|experience|resume|certificates|socials)$/.test(
      text,
    )
  )
    return text.split(" ").at(-1);
  return text;
}
function findItem(items, value) {
  const q = value
    .trim()
    .toLowerCase()
    .replace(/^['"]|['"]$/g, "");
  return items.find((p, i) =>
    [String(i + 1), p.slug, p.name.toLowerCase(), ...p.aliases].includes(q),
  );
}
export const findProject = (value) => findItem(portfolio.projects, value);
export const findCertificate = (value) =>
  findItem(portfolio.certificates, value);
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(
        next[j - 1] + 1,
        row[j] + 1,
        row[j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
    row = next;
  }
  return row[b.length];
}
export function suggestCommand(value) {
  const word = value.trim().split(/\s+/)[0].toLowerCase();
  const ranked = commands
    .map(({ name }) => ({ name, score: distance(word, name) }))
    .sort((a, b) => a.score - b.score);
  return ranked[0]?.score <= 2 ? ranked[0].name : null;
}
export function completions(value) {
  const text = value.trimStart().toLowerCase();
  const options = text.startsWith("open ")
    ? portfolio.projects.map((p) => `open ${p.slug}`)
    : text.startsWith("cert ")
      ? portfolio.certificates.map((p) => `cert ${p.slug}`)
      : text.startsWith("theme ")
        ? themes.map((t) => `theme ${t}`)
        : text.startsWith("goto ")
          ? pages.map((p) => `goto ${p.label.toLowerCase()}`)
          : commands.map((c) => c.name);
  return options.filter((x) => x.startsWith(text));
}
export function resolveCommand(raw) {
  const [name, ...rest] = normalizeCommand(raw).split(" ");
  const argument = rest.join(" ");
  if (!commands.some((c) => c.name === name))
    return { type: "unknown", suggestion: suggestCommand(raw) };
  if (name === "theme")
    return themes.includes(argument)
      ? { type: "theme", theme: argument }
      : {
          type: "message",
          text: "Choose a theme: theme green, theme amber, or theme light.",
        };
  if (name === "open" || name === "cert") {
    const item =
      name === "open" ? findProject(argument) : findCertificate(argument);
    return item
      ? { type: name, [name === "open" ? "project" : "certificate"]: item }
      : {
          type: "message",
          text: `Use ${name} with an item name or number. Try ${name} 1.`,
        };
  }
  if (name === "goto") {
    const page = pages.find((p) =>
      [p.path, p.label.toLowerCase()].includes(argument),
    );
    return page
      ? { type: "goto", path: page.path }
      : {
          type: "message",
          text: `Choose a page: ${pages.map((p) => p.label.toLowerCase()).join(", ")}.`,
        };
  }
  if (argument)
    return {
      type: "message",
      text: `“${name}” doesn’t need an argument. Try ${name}.`,
    };
  const social = socialLinks.find((s) => s.command === name);
  if (social) return { type: "social", social };
  return { type: name };
}
export function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Browser storage is optional. */
  }
}
export function initialMode(search = window.location.search) {
  const override = new URLSearchParams(search).get("mode");
  if (["cli", "ui"].includes(override)) return override;
  const saved = readPreference("portfolio-mode");
  return ["cli", "ui"].includes(saved) ? saved : "ui";
}
