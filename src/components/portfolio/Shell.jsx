import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { portfolio as p } from "../../data/portfolio";
import {
  initialMode,
  readPreference,
  savePreference,
  themes,
  socialLinks,
} from "../../lib/terminal";
import { PortfolioContext } from "./context";
import { Check, Terminal, LayoutGrid, ArrowUpRight } from "./icons";
import TerminalView from "./TerminalView";
import "./portfolio.css";

function ImageViewer({ image, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    // Strict Mode replays effects. Keep the native dialog open through that replay.
    if (!el.open) el.showModal();
  }, []);
  return (
    <dialog
      className="image-viewer"
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current.close();
      }}
      aria-labelledby="viewer-title"
    >
      <div>
        <button
          autoFocus
          className="button secondary viewer-close"
          onClick={() => ref.current.close()}
        >
          Close ×
        </button>
        <h2 id="viewer-title">{image.title}</h2>
        <img src={image.src} alt={image.title} />
        <a
          className="button secondary"
          href={image.src}
          target="_blank"
          rel="noreferrer"
        >
          Open full-size image <ArrowUpRight />
        </a>
      </div>
    </dialog>
  );
}
function ThemePicker({ theme, setTheme }) {
  return (
    <div className="theme-picker" role="group" aria-label="Color theme">
      {themes.map((t) => (
        <button
          className={`theme-dot dot-${t}`}
          key={t}
          onClick={() => setTheme(t)}
          aria-label={`${t} theme`}
          title={`${t} theme`}
          aria-pressed={theme === t}
        >
          {theme === t && <Check />}
        </button>
      ))}
    </div>
  );
}
export default function Shell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState(() =>
    new URLSearchParams(location.search).get("mode") === "cli"
      ? "cli"
      : location.pathname === "/"
        ? initialMode()
        : "ui",
  );
  const [theme, setTheme] = useState(() => {
    const saved = readPreference("portfolio-theme");
    return themes.includes(saved) ? saved : "green";
  });
  const [menu, setMenu] = useState(false);
  const [image, setImage] = useState(null);
  const [session, setSession] = useState({
    entries: [],
    history: [],
    welcome: true,
  });
  const menuRef = useRef(null);
  const mainRef = useRef(null);
  const previousPath = useRef(location.pathname);
  const keyboardRef = useRef(false);
  const [inputMethod, setInputMethod] = useState("pointer");
  useEffect(() => {
    const pointer = () => {
      keyboardRef.current = false;
      setInputMethod("pointer");
    };
    const keyboard = (e) => {
      if (
        [
          "Tab",
          "Enter",
          " ",
          "Escape",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
        ].includes(e.key)
      ) {
        keyboardRef.current = true;
        setInputMethod("keyboard");
      }
    };
    document.addEventListener("pointerdown", pointer, true);
    document.addEventListener("keydown", keyboard, true);
    return () => {
      document.removeEventListener("pointerdown", pointer, true);
      document.removeEventListener("keydown", keyboard, true);
    };
  }, []);
  useEffect(() => {
    const override = new URLSearchParams(location.search).get("mode");
    setMode(
      ["ui", "cli"].includes(override)
        ? override
        : location.pathname === "/"
          ? initialMode()
          : "ui",
    );
    setMenu(false);
    setImage(null);
    document.title = `${p.navigation.find((n) => location.pathname.startsWith(n.path))?.label || "Home"} | ${p.name}`;
    if (previousPath.current !== location.pathname) {
      window.scrollTo(0, 0);
      if (keyboardRef.current) mainRef.current?.focus({ preventScroll: true });
      previousPath.current = location.pathname;
    }
  }, [location.pathname, location.search]);
  useEffect(() => {
    savePreference("portfolio-mode", mode);
  }, [mode]);
  useEffect(() => {
    savePreference("portfolio-theme", theme);
  }, [theme]);
  useEffect(() => {
    const escape = (e) => {
      if (e.key === "Escape" && menu) {
        setMenu(false);
        menuRef.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menu]);
  function changeMode(next) {
    setMode(next);
    const params = new URLSearchParams(location.search);
    params.set("mode", next);
    navigate({
      pathname: location.pathname,
      search: params.toString(),
      hash: location.hash,
    });
  }
  function visit(path) {
    setMode("ui");
    navigate(`${path}?mode=ui`);
  }
  return (
    <PortfolioContext.Provider
      value={{
        theme,
        setTheme,
        mode,
        changeMode,
        visit,
        viewImage: (src, title) => setImage({ src, title }),
        session,
        setSession,
      }}
    >
      <div
        className="portfolio-site"
        data-theme={theme}
        data-input-method={inputMethod}
      >
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="header-top wrap">
            <Link
              className="brand"
              to="/?mode=ui"
              aria-label={`${p.name} home`}
            >
              <img src="/favicon.png" alt="" />
              <span>
                pranith<span className="muted">.konda</span>
                <span className="accent">_</span>
              </span>
            </Link>
            <div className="header-controls">
              <div className="desktop-themes">
                <ThemePicker theme={theme} setTheme={setTheme} />
              </div>
              <div
                className="mode-switch"
                role="group"
                aria-label="Portfolio mode"
              >
                <button
                  id="mode-cli"
                  onClick={() => changeMode("cli")}
                  aria-pressed={mode === "cli"}
                >
                  <Terminal />
                  CLI
                </button>
                <span aria-hidden="true">|</span>
                <button
                  id="mode-ui"
                  onClick={() => changeMode("ui")}
                  aria-pressed={mode === "ui"}
                >
                  <LayoutGrid />
                  UI
                </button>
              </div>
              <button
                className="menu-button icon-button"
                ref={menuRef}
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
                aria-controls="primary-nav"
                aria-label={
                  menu ? "Close navigation menu" : "Open navigation menu"
                }
              >
                {menu ? "×" : "☰"}
              </button>
            </div>
          </div>
          <nav
            id="primary-nav"
            className={`primary-nav wrap ${menu ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            <div className="mobile-themes">
              <ThemePicker theme={theme} setTheme={setTheme} />
            </div>
            {p.navigation.map((n) => (
              <NavLink
                key={n.path}
                to={`${n.path}?mode=ui`}
                onClick={() => setMenu(false)}
              >
                {n.label}
              </NavLink>
            ))}
            <a
              className="nav-resume"
              href={p.resume}
              download
              onClick={() => setMenu(false)}
            >
              Resume <ArrowUpRight />
            </a>
          </nav>
        </header>
        <main
          className="wrap site-main"
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
        >
          {mode === "cli" ? <TerminalView /> : <Outlet />}
        </main>
        <footer className="site-footer wrap">
          <p>
            © {new Date().getFullYear()} {p.name}
          </p>
          <div>
            {socialLinks
              .filter((s) => s.url)
              .map((s) => (
                <a
                  href={s.url}
                  key={s.command}
                  target={s.command === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  {s.label}
                  <ArrowUpRight />
                </a>
              ))}
          </div>
        </footer>
        {image && <ImageViewer image={image} onClose={() => setImage(null)} />}
      </div>
    </PortfolioContext.Provider>
  );
}
