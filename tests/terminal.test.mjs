import test from "node:test";
import assert from "node:assert/strict";
import {
  commands,
  completions,
  findProject,
  initialMode,
  normalizeCommand,
  readPreference,
  resolveCommand,
  savePreference,
} from "../src/lib/terminal.js";
import { portfolio } from "../src/data/portfolio.js";
import { readFileSync } from "node:fs";

test("every populated command resolves; undocumented studio is omitted", () => {
  for (const { name } of commands)
    assert.notEqual(resolveCommand(name).type, "unknown", name);
  assert.equal(
    commands.some((c) => c.name === "studio"),
    false,
  );
  assert.equal(resolveCommand("experience").type, "experience");
});
test("phrases and punctuation resolve without losing open arguments", () => {
  for (const phrase of [
    "show me your projects",
    "Please show me your projects!",
    "can you list your projects?",
    "view projects",
  ])
    assert.equal(resolveCommand(phrase).type, "projects");
  assert.equal(normalizeCommand("  WHO ARE YOU?  "), "about");
  assert.equal(resolveCommand("download your resume").type, "resume");
  assert.equal(resolveCommand("i want to hire you").type, "hire");
  assert.equal(resolveCommand("how can i contact you?").type, "contact");
});
test("open supports every project slug, name, aliases and number", () => {
  portfolio.projects.forEach((p, i) => {
    for (const value of [p.slug, p.name, ...p.aliases, String(i + 1)])
      assert.equal(findProject(value)?.slug, p.slug, value);
    assert.equal(resolveCommand(`open ${p.slug}`).project, p);
  });
  assert.equal(resolveCommand("open nonexistent").type, "message");
  assert.equal(resolveCommand("open").type, "message");
});
test("clear typos run with a notice; unknown input offers useful chips", () => {
  assert.equal(resolveCommand("projets").type, "projects");
  assert.equal(resolveCommand("projets").correction, "projects");
  assert.equal(resolveCommand("zzzzzzzzzz").type, "unknown");
  assert.deepEqual(resolveCommand("zzzzzzzzzz").chips, ["about", "projects", "resume", "contact"]);
  assert.equal(resolveCommand("show me projects please").type, "projects");
});
test("only the three supported themes can run", () => {
  for (const theme of ["green", "amber", "light"])
    assert.deepEqual(resolveCommand(`theme ${theme}`), {
      type: "theme",
      theme,
    });
  for (const input of ["theme", "theme blue", "theme green extra"])
    assert.equal(resolveCommand(input).type, "message");
});
test("autocomplete includes commands, project slugs, and theme arguments", () => {
  assert.deepEqual(completions("pro"), ["projects"]);
  assert.deepEqual(completions("theme a"), ["theme amber"]);
  assert.equal(completions("open ").length, portfolio.projects.length);
  assert.deepEqual(completions("gibberish"), []);
});
test("URL override, saved mode, UI default, and unavailable storage", () => {
  const storage = new Map();
  globalThis.localStorage = {
    getItem: (key) => storage.get(key),
    setItem: (key, value) => storage.set(key, value),
  };
  globalThis.window = {
    location: { search: "" },
    matchMedia: () => ({ matches: false }),
  };
  assert.equal(initialMode(""), "ui");
  window.matchMedia = () => ({ matches: true });
  assert.equal(initialMode(""), "ui");
  savePreference("portfolio-mode", "cli");
  assert.equal(initialMode(""), "cli");
  assert.equal(initialMode("?mode=ui"), "ui");
  savePreference("portfolio-mode", "ui");
  assert.equal(initialMode("?mode=cli"), "cli");
  assert.equal(initialMode("?mode=invalid"), "ui");
  localStorage.getItem = () => {
    throw new Error("Storage disabled");
  };
  localStorage.setItem = () => {
    throw new Error("Storage disabled");
  };
  assert.equal(readPreference("portfolio-mode"), null);
  assert.doesNotThrow(() => savePreference("portfolio-mode", "cli"));
  assert.equal(initialMode("?mode=cli"), "cli");
  assert.equal(initialMode(""), "ui");
});
test("public page data has no phone number and all linked local assets exist", () => {
  assert.doesNotMatch(JSON.stringify(portfolio), /(?:\+91|tel:|\b\d{10}\b)/);
  for (const url of [
    portfolio.resume,
    portfolio.portrait,
    ...portfolio.projects.map((p) => p.image).filter(Boolean),
  ])
    assert.ok(readFileSync(`public${url}`).length, url);
  assert.match(
    readFileSync(`public${portfolio.resume}`).subarray(0, 5).toString(),
    /%PDF-/,
  );
});

test("round 2 command set is complete and social commands expose verified URLs", () => {
  const expected = [
    "help",
    "about",
    "whoami",
    "neofetch",
    "date",
    "education",
    "experience",
    "skills",
    "projects",
    "open",
    "certificates",
    "cert",
    "contact",
    "socials",
    "linkedin",
    "github",
    "twitter",
    "instagram",
    "email",
    "website",
    "resume",
    "hire",
    "theme",
    "clear",
    "ui",
    "goto",
  ];
  assert.deepEqual(commands.map((c) => c.name).sort(), expected.sort());
  for (const name of [
    "linkedin",
    "github",
    "twitter",
    "instagram",
    "email",
    "website",
  ]) {
    const result = resolveCommand(name);
    assert.equal(result.type, "social");
    assert.match(result.social.url, /^(https:\/\/|mailto:)/);
  }
  assert.equal(
    resolveCommand("instagram").social.url,
    "https://www.instagram.com/pranith_konda/",
  );
});
test("every certificate resolves by number, slug, name, and aliases", () => {
  portfolio.certificates.forEach((cert, i) => {
    for (const name of [String(i + 1), cert.slug, cert.name, ...cert.aliases])
      assert.equal(resolveCommand(`cert ${name}`).certificate, cert);
    if (cert.image) assert.ok(readFileSync(`public${cert.image}`).length);
  });
  assert.equal(resolveCommand("cert nonexistent").type, "message");
  assert.equal(completions("cert ").length, 7);
});
test("goto routes and project media inventory preserve the original content", () => {
  for (const page of [
    "home",
    "about",
    "skills",
    "projects",
    "certificates",
    "contact",
  ])
    assert.equal(
      resolveCommand(`goto ${page}`).path,
      page === "home" ? "/" : `/${page}`,
    );
  assert.equal(resolveCommand("goto missing").type, "message");
  assert.deepEqual(
    portfolio.projects.find(project => project.slug === "expense-tracker").gallery.map((i) => i.src),
    ["/image5.png", "/image3.png", "/image4.png", "/image1.png", "/image2.png"],
  );
  for (const image of portfolio.projects.find(project => project.slug === "expense-tracker").gallery)
    assert.ok(readFileSync(`public${image.src}`).length);
  assert.ok(readFileSync(`public${portfolio.projects.find(project => project.slug === "expense-tracker").video.src}`).length);
  assert.equal(portfolio.certificates.filter((c) => c.image).length, 6);
  assert.deepEqual(
    portfolio.projects.map((project) => project.slug),
    ["fynara", "aranyam", "expense-tracker", "customer-analytics", "portfolio"],
  );
  assert.equal(resolveCommand("open 6").type, "message");
  assert.ok(portfolio.education.some((e) => e.degree === "SSC"));
  for (const project of portfolio.projects)
    assert.equal(project.url, `/projects/${project.slug}`);
});
