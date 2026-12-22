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
