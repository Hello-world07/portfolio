import { portfolio } from "../data/portfolio.js";
import { themes, pages, socialLinks } from "./preferences.js";
export { themes, pages, socialLinks, initialMode, readPreference, savePreference } from "./preferences.js";
export const commands = [
  ["help", "All available commands"],
  ["about", "The introduction"],
  ["whoami", "Name, role, and location"],
  ["neofetch", "A quick portfolio summary"],
  ["date", "Your local date and time"],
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
  "linked in": "linkedin", li: "linkedin", insta: "instagram", ig: "instagram",
  twitter: "twitter", x: "twitter", mail: "email", "e-mail": "email",
  cv: "resume", "download resume": "resume", "download your resume": "resume",
  "show me your resume": "resume", site: "website", web: "website",
  "about me": "about", "who are you": "about", "who is pranith": "about",
  "tell me about yourself": "about", "tech stack": "skills", "your work": "projects",
  "get in touch": "contact", "help me": "help", "?": "help",
};
function clean(value) {
  return String(value).trim().toLowerCase().replace(/\s+/g, " ");
}
export function normalizeCommand(value) {
  const text = clean(value).replace(/[?!.]+$/, "") || (clean(value) === "?" ? "?" : "");
  if (aliases[text]) return aliases[text];
  if (/^(?:please |can you |could you |i want to |i would like to )?(?:show|list|view|see)(?: me)?(?: your| the| my)? (projects|skills|education|experience|resume|certificates|socials)$/.test(text))
    return text.split(" ").at(-1);
  return text;
}
function itemTerms(item) {
  return [item.slug, item.name, item.cardTitle, ...item.aliases].map(clean);
}
function exactItem(items, value) {
  const q = clean(value).replace(/^['"]|['"]$/g, "");
  return items.find((item, i) => String(i + 1) === q || itemTerms(item).includes(q));
}
function partialItems(items, value) {
  const q = clean(value);
  if (!q || /^\d+$/.test(q)) return [];
  return items.filter(item => itemTerms(item).some(term => term.includes(q)));
}
export const findProject = value => exactItem(portfolio.projects, value) ||
  (partialItems(portfolio.projects, value).length === 1 ? partialItems(portfolio.projects, value)[0] : undefined);
export const findCertificate = value => exactItem(portfolio.certificates, value) ||
  (partialItems(portfolio.certificates, value).length === 1 ? partialItems(portfolio.certificates, value)[0] : undefined);
export function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + Number(a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}
const commandTargets = commands.map(c => ({ command: c.name, terms: [c.name, ...Object.keys(aliases).filter(a => aliases[a] === c.name)] }));
function itemTargets(items, verb) {
  return items.map(item => ({command: `${verb} ${item.slug}`, terms: [...new Set(itemTerms(item).flatMap(term => [term, ...term.split(/[^a-z0-9]+/).filter(word => word.length >= 4)]))]}));
}
const pageTargets = pages.map(page => ({command: `goto ${page.label.toLowerCase()}`, terms: [page.label.toLowerCase(), page.path]}));
// Rank distinct actions, not duplicate names/aliases of the same action.
function fuzzy(value, targets) {
  const q = clean(value);
  if (q.length < 3) return [];
  const ranked = targets.map(target => ({...target, score: Math.min(...target.terms.map(term => distance(q, term)))}))
    .filter(target => target.score <= (q.length < 5 ? 1 : q.length < 10 ? 2 : Math.min(4, Math.floor(q.length * .22))))
    .sort((a, b) => a.score - b.score || a.command.localeCompare(b.command));
  if (!ranked.length) return [];
  return ranked.filter(target => target.score <= ranked[0].score + .25);
}
export function suggestCommand(value) { return fuzzy(value, commandTargets)[0]?.command || null; }
export function completions(value) {
  const text = clean(value) + (/\s$/.test(value) ? " " : "");
  const options = text.startsWith("open ") ? portfolio.projects.map(p => `open ${p.slug}`)
    : text.startsWith("cert ") ? portfolio.certificates.map(p => `cert ${p.slug}`)
    : text.startsWith("theme ") ? themes.map(t => `theme ${t}`)
    : text.startsWith("goto ") ? pages.map(p => `goto ${p.label.toLowerCase()}`)
    : commands.map(c => c.name);
  return options.filter(option => option.startsWith(text));
}
const fallbackChips = ["about", "projects", "resume", "contact"];
function unknown() { return {type: "unknown", text: "I didn’t catch that. Here is what you can try:", chips: fallbackChips}; }
function ambiguity(matches) { return {type: "suggestions", text: "Did you mean:", chips: [...new Set(matches.map(m => m.command))].slice(0, 5)}; }
function matched(value, targets, execute) {
  const matches = fuzzy(value, targets);
  if (matches.length > 1) return ambiguity(matches);
  if (matches.length === 1) return {...execute(matches[0].command), correction: matches[0].command};
  return null;
}
function conversation(text, now) {
  if (/\b(hi|hello|hey|namaste)\b|\bgood (morning|afternoon|evening)\b/.test(text)) {
    const hour = now.getHours();
    return {type: "message", text: `Good ${hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening"}! Welcome to ${portfolio.name}’s portfolio.`, chips: ["about", "projects", "resume"]};
  }
  if (/\b(thanks|thank you|great)\b/.test(text)) return {type: "message", text: "You’re welcome. Thanks for taking a look at my work!", chips: ["projects", "resume", "contact"]};
  if (/\b(bye|goodbye|exit|quit)\b/.test(text)) return {type: "message", text: "Thanks for visiting. Have a great day — you’re welcome back anytime!", chips: ["projects", "contact"]};
  if (/\b(who (?:are you|is pranith)|yourself)\b/.test(text)) return {type: "about", lead: portfolio.summary, chips: ["projects", "skills", "contact"]};
  if (/\b(available|availability|hire|job|internship|opportunit(?:y|ies))\b/.test(text)) return {type: "hire", chips: ["resume", "contact"]};
  const intents = [
    [/\b(where|location|based|live)\b/, "location"],
    [/\b(education|degree|college|study|studying|qualification)\b/, "education"],
    [/\b(experience|worked|work experience)\b/, "experience"],
    [/\b(certificates?|certifications?|credentials?)\b/, "certificates"],
    [/\b(resume|cv)\b/, "resume"],
    [/\b(skills?|tech stack|technologies|what do you do)\b/, "skills"],
    [/\b(projects?|your work|built|building)\b/, "projects"],
    [/\b(contact|reach you|email)\b/, "contact"],
    [/\b(help|what can i type|commands)\b/, "help"],
  ];
  const intent = intents.find(([pattern]) => pattern.test(text))?.[1];
  return intent ? {type: intent, chips: intent === "help" ? fallbackChips.slice(0, 3) : ["about", "projects", "contact"].filter(c => c !== intent).slice(0, 3)} : null;
}
export function resolveCommand(raw, now = new Date()) {
  const normalized = normalizeCommand(raw);
  const [name, ...rest] = normalized.split(" ");
  const argument = rest.join(" ");
  const original = clean(raw).replace(/[?!.]+$/, "");
  if (normalized === "sudo hire pranith") return {type: "hire", joke: "Permission granted. No root access needed — just a good opportunity.", chips: ["resume", "contact"]};
  const social = socialLinks.find(s => s.command === name);
  if (!argument && social) return {type: "social", social};
  if (name === "theme") return themes.includes(argument) ? {type: "theme", theme: argument}
    : {type: "message", text: "Choose a theme:", chips: themes.map(t => `theme ${t}`)};
  if (name === "open" || name === "cert") {
    const items = name === "open" ? portfolio.projects : portfolio.certificates;
    const exact = exactItem(items, argument);
    const matches = exact ? [exact] : partialItems(items, argument);
    if (matches.length === 1) return {type: name, [name === "open" ? "project" : "certificate"]: matches[0]};
    if (matches.length > 1) return {type: name === "cert" ? "certificates" : "projects", items: matches, lead: `Matches for “${argument}”`};
    return matched(argument, itemTargets(items, name), value => resolveCommand(value, now)) || {type: "message", text: `Choose an item name or number.`, chips: items.slice(0, 3).map((_, i) => `${name} ${i + 1}`)};
  }
  if (name === "goto") {
    const page = pages.find(p => [p.path, p.label.toLowerCase()].includes(argument));
    if (page) return {type: "goto", path: page.path};
    return matched(argument, pageTargets, value => resolveCommand(value, now)) || {type: "message", text: "Choose a page:", chips: pages.map(p => `goto ${p.label.toLowerCase()}`)};
  }
  if (name === "date" && !argument) return {type: "date", text: now.toLocaleString(undefined, { dateStyle: "full", timeStyle: "short" })};
  if (name === "about" && /who|yourself/.test(original)) return {type: "about", lead: portfolio.summary, chips: ["projects", "skills", "contact"]};
  if (commands.some(c => c.name === name) && !argument) return {type: name};
  // Item names are actionable even without an explicit open/cert verb.
  const project = exactItem(portfolio.projects, normalized);
  const certificate = exactItem(portfolio.certificates, normalized);
  if (project) return {type: "open", project};
  if (certificate) return {type: "cert", certificate};
  const conversational = conversation(original, now);
  if (conversational) return conversational;
  // Correct a misspelled verb while preserving its argument.
  if (argument) {
    const verbs = fuzzy(name, commandTargets.filter(t => ["open", "cert", "goto"].includes(t.command)));
    if (verbs.length === 1) {
      const corrected = `${verbs[0].command} ${argument}`;
      return {...resolveCommand(corrected, now), correction: corrected};
    }
  }
  const targets = [...commandTargets, ...itemTargets(portfolio.projects, "open"), ...itemTargets(portfolio.certificates, "cert"), ...pageTargets.filter(p => !commands.some(c => c.name === p.terms[0]))];
  return matched(normalized, targets, value => resolveCommand(value, now)) || unknown();
}
