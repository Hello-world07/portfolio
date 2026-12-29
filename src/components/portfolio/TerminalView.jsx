import { Link } from "react-router-dom";
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DemoAccess } from "./Common";
import { portfolio as p } from "../../data/portfolio";
import { commands, completions, resolveCommand } from "../../lib/terminal";
import { usePortfolio } from "./context";
import {
  AboutPage,
  SkillsPage,
  Education,
  Experience,
  ContactForm,
  CertificateCard,
  Socials,
  ResumeLink,
} from "./Content";
import { Terminal, CornerDownLeft, ArrowUpRight } from "./icons";
import Emphasis from "./Emphasis";

function CommandChips({ items, run }) {
  return <div className="reply-chips">{items.map(command => <button key={command} className="button secondary" onClick={() => run(command)}>{command}</button>)}</div>;
}
function SummaryCard({ compact = false }) {
  return <div className="cli-summary">
    <strong className="accent">{p.name} @ portfolio</strong>
    <dl>
      <div><dt>Role</dt><dd>{p.role}</dd></div>
      <div><dt>Location</dt><dd>{p.location}</dd></div>
      {!compact && <><div><dt>Education</dt><dd>{p.degreeSummary}</dd></div><div><dt>Stack</dt><dd>{p.headlineSkills.join(" · ")}</dd></div></>}
      <div><dt>Status</dt><dd>{p.availability}</dd></div>
    </dl>
    {!compact && <p><Emphasis text={p.summary} /></p>}
  </div>;
}
function Output({ result, run }) {
  switch (result.type) {
    case "help":
      return <div className="command-list">{commands.map(c => <button key={c.name} onClick={() => run(["open", "cert"].includes(c.name) ? `${c.name} 1` : c.name === "goto" ? "goto home" : c.name === "theme" ? "theme green" : c.name)}><strong>{c.name}</strong><span>{c.description}</span></button>)}</div>;
    case "about":
    case "neofetch":
      return <><SummaryCard /><details className="cli-background"><summary>Full background, education and experience</summary><AboutPage /></details>{!result.chips && <CommandChips items={["projects", "skills", "contact"]} run={run} />}</>;
    case "whoami": return <><SummaryCard compact /><CommandChips items={["about", "projects", "contact"]} run={run} /></>;
    case "location": return <><p><strong>Location:</strong> {p.location}</p><CommandChips items={["about", "contact"]} run={run} /></>;
    case "education": return <Education />;
    case "experience": return <Experience />;
    case "skills": return <SkillsPage />;
    case "projects":
      return <ol className="numbered-items">{(result.items || p.projects).map(project => {
        const number = p.projects.indexOf(project) + 1;
        return <li key={project.slug} value={number}><h3><button className="text-command" onClick={() => run(`open ${number}`)}>{project.name} <ArrowUpRight /></button></h3><p><Emphasis text={project.outcome} /></p><div className="tags">{project.tags.map(t => <span key={t}>{t}</span>)}</div></li>;
      })}</ol>;
    case "open": {
      const project = result.project;
      return <div className="cli-case-summary"><h3>{project.name}</h3><p><Emphasis text={project.description} /></p><p><strong>Status:</strong> {project.status || p.projectCopy.factPending}{project.statusDetail && ` · ${project.statusDetail}`}</p><ul>{project.features.map(feature => <li key={feature.title}><strong>{feature.title}:</strong> {feature.description}</li>)}</ul><p><strong>Stack:</strong> {project.tags.join(" · ") || p.projectCopy.stackPending}</p><p><strong>Links:</strong> {!project.links.length && p.projectCopy.linksPending}{project.links.map(link => <Fragment key={link.url}><a className="url-link" href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a><DemoAccess link={link} /></Fragment>)}</p><Link className="button secondary" to={`${project.url}?mode=ui`}>View case study <ArrowUpRight /></Link></div>;
    }
    case "certificates":
      return <ol className="numbered-items">{(result.items || p.certificates).map(cert => {
        const number = p.certificates.indexOf(cert) + 1;
        return <li key={cert.slug} value={number}><h3><button className="text-command" onClick={() => run(`cert ${number}`)}>{cert.name} <ArrowUpRight /></button></h3><p><strong>{cert.issuer}</strong> · {cert.year}</p></li>;
      })}</ol>;
    case "cert": return <CertificateCard certificate={result.certificate} />;
    case "contact": return <><p><strong>Get in touch:</strong> {p.contact.intro}</p><Socials /><ResumeLink /><details><summary>Send a message</summary><ContactForm /></details></>;
    case "socials": return <Socials />;
    case "social": return <><p><strong>{result.social.label}:</strong></p><a className="url-link" href={result.social.url} target={result.social.command === "email" ? undefined : "_blank"} rel="noreferrer">{result.social.url.replace("mailto:", "")}<ArrowUpRight /></a></>;
    case "resume": return <><p><strong>Resume:</strong> Download the current PDF.</p><ResumeLink /></>;
    case "hire": return <>{result.joke && <p>{result.joke}</p>}<p><strong>{p.availability}.</strong></p><p><Emphasis text={p.pitch} /></p><div className="actions"><ResumeLink /><a className="button secondary" href={`mailto:${p.email}`}>Email {p.name}<ArrowUpRight /></a><button className="button secondary" onClick={() => run("contact")}>Contact <ArrowUpRight /></button></div></>;
    case "theme": return <p><strong>Theme:</strong> {result.theme}.</p>;
    case "suggestions":
    case "unknown":
    case "date":
    case "message": return <p><strong>{result.type === "date" ? "Local time: " : ""}</strong>{result.text}</p>;
    default: return null;
  }
}
function Reply({ result, run, animate }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!animate || reduced.matches) return;
    const root = ref.current;
    const lines = [...root.children].flatMap(el => el.matches(".numbered-items,.command-list") ? [...el.children] : [el]);
    // Stream short rows without delaying input, navigation, or assistive technology.
    const animations = lines.map((el, index) => el.animate(
      [{opacity: 0, clipPath: "inset(0 100% 0 0)"}, {opacity: 1, clipPath: "inset(0 0 0 0)"}],
      {duration: 180, delay: Math.min(index, 5) * 160, easing: "steps(12, end)", fill: "backwards"},
    ));
    const finish = () => animations.forEach(animation => animation.cancel());
    document.addEventListener("keydown", finish, true);
    document.addEventListener("pointerdown", finish, true);
    reduced.addEventListener("change", finish);
    return () => { finish(); document.removeEventListener("keydown", finish, true); document.removeEventListener("pointerdown", finish, true); reduced.removeEventListener("change", finish); };
  }, [animate]);
  return <>
    {result.correction && <p className="correction-notice">Showing results for {result.correction}</p>}
    {result.lead && <p>{result.lead}</p>}
    <div ref={ref} className="reply-lines"><Output result={result} run={run} />{result.chips && <CommandChips items={result.chips} run={run} />}</div>
  </>;
}
export default function TerminalView() {
  const { theme, setTheme, changeMode, visit, session, setSession } =
    usePortfolio();
  const [input, setInput] = useState("");
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [hint, setHint] = useState("");
  const inputRef = useRef(null);
  const terminalRef = useRef(null);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [keyboardInset, setKeyboardInset] = useState(0);
  const logRef = useRef(null);
  const draftRef = useRef("");
  const completionRef = useRef(null);
  const { entries, history, welcome } = session;
  const ghost = input && completions(input).find(value => value.startsWith(input.toLowerCase()));
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    let fullHeight = viewport.height;
    let frame;
    const update = () => {
      const focused = document.activeElement === inputRef.current;
      if (!focused) fullHeight = viewport.height;
      const open = focused && fullHeight - viewport.height > 120;
      setKeyboardOpen(open);
      // With the default visual-only keyboard resize, the layout viewport stays
      // tall. Reserve the obscured height so document scrolling is not clamped
      // before the terminal prompt reaches the visible part of the screen.
      setKeyboardInset(open ? Math.max(0, window.innerHeight - viewport.height) : 0);
      terminalRef.current?.style.setProperty(
        "--terminal-available-height",
        `${Math.max(150, viewport.height - 16)}px`,
      );
      cancelAnimationFrame(frame);
      if (open)
        frame = requestAnimationFrame(() => {
          const terminal = terminalRef.current?.getBoundingClientRect();
          const input = inputRef.current?.getBoundingClientRect();
          if (!terminal || !input) return;
          // Scroll the document, not the terminal's nested overflow container.
          const target =
            terminal.height <= viewport.height - 16
              ? terminal.top - viewport.offsetTop - 8
              : input.bottom - viewport.offsetTop - viewport.height + 8;
          if (Math.abs(target) > 1)
            window.scrollBy({ top: Math.ceil(target), behavior: "instant" });
        });
    };
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    const input = inputRef.current;
    input?.addEventListener("focus", update);
    input?.addEventListener("blur", update);
    const observer = new ResizeObserver(update);
    if (terminalRef.current) observer.observe(terminalRef.current);
    update();
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      input?.removeEventListener("focus", update);
      input?.removeEventListener("blur", update);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    const focus = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "l" && !e.target.closest("dialog")) {
        e.preventDefault();
        setSession(s => ({ ...s, entries: [], welcome: false }));
        inputRef.current?.focus({ preventScroll: true });
        return;
      }
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !e.target.closest(
          'input,textarea,select,dialog,[contenteditable="true"]',
        )
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", focus);
    return () => document.removeEventListener("keydown", focus);
  }, [setSession]);
  useEffect(() => {
    const log = logRef.current;
    if (log)
      log.scrollTop = entries.length ? log.lastElementChild.offsetTop : 0;
  }, [entries]);
  function run(raw) {
    if (!raw.trim()) return;
    const result = resolveCommand(raw);
    setInput("");
    setHint("");
    setHistoryIndex(-1);
    draftRef.current = "";
    completionRef.current = null;
    setSession((s) => ({
      entries: result.type === "clear" ? [] : [...s.entries, { raw, result }],
      history: [...s.history, raw],
      welcome: result.type === "clear" ? false : s.welcome,
    }));
    if (result.type === "theme") setTheme(result.theme);
    if (result.type === "ui") changeMode("ui");
    if (result.type === "goto") visit(result.path, result.correction);
    inputRef.current?.focus({ preventScroll: true });
  }
  function key(e) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Tab" && !e.shiftKey && input.trim()) {
      const prev = completionRef.current;
      const matches = prev?.value === input ? prev.matches : completions(input);
      if (!matches.length) return;
      e.preventDefault();
      const index =
        prev?.value === input ? (prev.index + 1) % matches.length : 0;
      const value = matches[index];
      completionRef.current = { matches, index, value };
      setInput(value);
      setHint(matches.length > 1 ? matches.join(" · ") : "");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      if (historyIndex === -1) draftRef.current = input;
      const index =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setInput(history[index]);
      completionRef.current = null;
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const index = historyIndex + 1;
      setHistoryIndex(index >= history.length ? -1 : index);
      setInput(index >= history.length ? draftRef.current : history[index]);
      completionRef.current = null;
    } else if (e.key === "Escape") {
      setInput("");
      setHint("");
      completionRef.current = null;
    }
  }
  return (
    <section className="cli-view" style={{ "--keyboard-inset": `${keyboardInset}px` }}>
      <div className="cli-intro">
        <p className="eyebrow">
          <span className="status-dot" />
          {p.availability}
        </p>
        <h1>
          {p.name}
          <span className="accent">.</span>
        </h1>
        <p>{p.role}</p>
      </div>
      <div
        className="terminal-window"
        ref={terminalRef}
        data-keyboard-open={keyboardOpen}
      >
        <div className="terminal-titlebar">
          <div className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>
            <Terminal />
            pranith — portfolio
          </span>
          <span>{theme}</span>
        </div>
        <div
          className="terminal-log"
          ref={logRef}
          role="log"
          aria-label="Terminal output"
          aria-live="polite"
          aria-relevant="additions"
          tabIndex={0}
        >
          {welcome && (
            <>
              <div className="terminal-welcome">
                <p className="eyebrow">HELLO, WORLD.</p>
                <h2>
                  Welcome to my corner
                  <br />
                  of the internet<span className="accent">_</span>
                </h2>
                <p>{p.intro}</p>
                <p>
                  {p.location} · {p.headlineSkills.join(" · ")}
                </p>
              </div>
              <p>
                Type{" "}
                <button className="text-command" onClick={() => run("help")}>
                  help
                </button>
                , choose a shortcut, or type{" "}
                <button className="text-command" onClick={() => run("ui")}>
                  ui
                </button>{" "}
                to switch views.
              </p>
            </>
          )}
          {entries.map((entry, i) => (
            <div className="terminal-entry" key={i}>
              <div className="past-prompt">
                <span>visitor@pranith:~$</span> {entry.raw}
              </div>
              <div className="command-output">
                <Reply result={entry.result} run={run} animate={i === entries.length - 1} />
              </div>
            </div>
          ))}
        </div>
        <form
          className="terminal-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            run(input);
          }}
        >
          <label htmlFor="terminal-command">visitor@pranith:~$</label>
          <div className="terminal-input-wrap">
            {ghost && ghost.length > input.length && <span className="ghost-completion" aria-hidden="true"><span>{input}</span>{ghost.slice(input.length)}</span>}
            <input
              id="terminal-command"
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setHistoryIndex(-1);
                completionRef.current = null;
                setHint("");
              }}
              onKeyDown={key}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="Type a command…"
              aria-describedby="terminal-shortcuts terminal-completion"
            />
            <span className="terminal-cursor" aria-hidden="true" />
          </div>
          <button
            className="icon-button"
            type="submit"
            aria-label="Run command"
          >
            <CornerDownLeft />
          </button>
        </form>
        <p id="terminal-completion" role="status" className="completion-hint">
          {hint}
        </p>
        <div className="quick-commands" aria-label="Quick commands">
          {[
            "about",
            "projects",
            "certificates",
            "skills",
            "contact",
            "hire",
            "help",
            "ui",
          ].map((cmd) => (
            <button key={cmd} onClick={() => run(cmd)}>
              {cmd}
              <ArrowUpRight />
            </button>
          ))}
        </div>
        <p id="terminal-shortcuts" className="terminal-statusbar">
          <span>
            <kbd>Tab</kbd> complete
          </span>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> history
          </span>
          <span>
            <kbd>/</kbd> focus
          </span>
          <span><kbd>Ctrl+L</kbd> clear</span>
          <span>
            <kbd>Shift + Tab</kbd> leave input
          </span>
        </p>
      </div>
    </section>
  );
}
