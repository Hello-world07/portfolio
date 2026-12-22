import { useEffect, useRef, useState } from "react";
import { portfolio as p } from "../../data/portfolio";
import { commands, completions, resolveCommand } from "../../lib/terminal";
import { usePortfolio } from "./context";
import {
  AboutPage,
  SkillsPage,
  Education,
  Experience,
  ContactDetails,
  ContactForm,
  CertificateCard,
  Socials,
  ResumeLink,
} from "./Content";
import { Terminal, CornerDownLeft, ArrowUpRight } from "./icons";
import Emphasis from "./Emphasis";

function Output({ result, run }) {
  switch (result.type) {
    case "help":
      return (
        <div className="command-list">
          {commands.map((c) => (
            <button
              key={c.name}
              onClick={() =>
                run(
                  ["open", "cert"].includes(c.name)
                    ? `${c.name} 1`
                    : c.name === "goto"
                      ? "goto home"
                      : c.name === "theme"
                        ? "theme green"
                        : c.name,
                )
              }
            >
              <strong>{c.name}</strong>
              <span>{c.description}</span>
            </button>
          ))}
        </div>
      );
    case "about":
      return <AboutPage />;
    case "education":
      return <Education />;
    case "experience":
      return <Experience />;
    case "skills":
      return <SkillsPage />;
    case "projects":
      return (
        <ol className="numbered-items">
          {p.projects.map((project, i) => (
            <li key={project.slug}>
              <h3>{project.name}</h3>
              <p>
                <Emphasis text={project.outcome} />
              </p>
              <div className="tags">
                {project.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <button
                className="button secondary"
                onClick={() => run(`open ${i + 1}`)}
              >
                open {i + 1}
                <ArrowUpRight />
              </button>
            </li>
          ))}
        </ol>
      );
    case "certificates":
      return (
        <ol className="numbered-items">
          {p.certificates.map((cert, i) => (
            <li key={cert.slug}>
              <h3>{cert.name}</h3>
              <p>
                <strong>{cert.issuer}</strong> · {cert.year}
              </p>
              <button
                className="button secondary"
                onClick={() => run(`cert ${i + 1}`)}
              >
                cert {i + 1}
                <ArrowUpRight />
              </button>
            </li>
          ))}
        </ol>
      );
    case "cert":
      return (
        <CertificateCard
          certificate={result.certificate}
          index={p.certificates.indexOf(result.certificate)}
        />
      );
    case "contact":
      return (
        <>
          <ContactDetails />
          <ContactForm />
        </>
      );
    case "socials":
      return <Socials />;
    case "social":
      return (
        <>
          <h3>{result.social.label}</h3>
          {result.social.url ? (
            <a
              className="url-link"
              href={result.social.url}
              target={result.social.command === "email" ? undefined : "_blank"}
              rel="noreferrer"
            >
              {result.social.url.replace("mailto:", "")}
              <ArrowUpRight />
            </a>
          ) : (
            <p>This profile URL is not available yet.</p>
          )}
        </>
      );
    case "resume":
      return <ResumeLink />;
    case "hire":
      return (
        <>
          <h3>Let’s build something meaningful.</h3>
          <p>
            <Emphasis text={p.pitch} />
          </p>
          <div className="actions">
            <ResumeLink />
            <a className="button secondary" href={`mailto:${p.email}`}>
              Email {p.name}
              <ArrowUpRight />
            </a>
          </div>
        </>
      );
    case "theme":
      return <p>Theme set to {result.theme}.</p>;
    case "unknown":
      return (
        <p>
          Command not found.{" "}
          {result.suggestion ? (
            <>
              Did you mean{" "}
              <button
                className="text-command"
                onClick={() => run(result.suggestion)}
              >
                {result.suggestion}
              </button>
              ?
            </>
          ) : (
            <button className="text-command" onClick={() => run("help")}>
              See available commands
            </button>
          )}
        </p>
      );
    default:
      return <p>{result.text}</p>;
  }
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
  const logRef = useRef(null);
  const draftRef = useRef("");
  const completionRef = useRef(null);
  const { entries, history, welcome } = session;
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
  }, []);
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
    if (result.type === "goto") visit(result.path);
    if (result.type === "open") visit(result.project.url);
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
    <section className="cli-view">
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
                <Output result={entry.result} run={run} />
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
          <span>
            <kbd>Shift + Tab</kbd> leave input
          </span>
        </p>
      </div>
    </section>
  );
}
