import { lazy, Suspense, useEffect, useRef, useState } from "react";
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
} from "../../lib/preferences";
import { PortfolioContext } from "./context";
import { Check, Terminal, LayoutGrid, ArrowUpRight } from "./icons";
const loadTerminal = () => import("./TerminalView");
const TerminalView = lazy(loadTerminal);
import ResponsiveImage from "./ResponsiveImage";
import "./portfolio.css";

function ImageViewer({ image, onClose }) {
  const ref = useRef(null);
  const touch = useRef(null);
  const [index, setIndex] = useState(image.index);
  const current = image.items[index];
  const multiple = image.items.length > 1;
  const move = step => setIndex(value => (value + step + image.items.length) % image.items.length);
  useEffect(() => {
    const el = ref.current;
    if (!el.open) el.showModal();
  }, []);
  return <dialog className="image-viewer" ref={ref} onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) ref.current.close(); }}
    onKeyDown={event => {
      if (multiple && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault(); event.stopPropagation(); move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}
    onTouchStart={event => { if (event.touches.length === 1) touch.current = {x: event.touches[0].clientX, y: event.touches[0].clientY}; else touch.current = null; }}
    onTouchEnd={event => {
      const start = touch.current; touch.current = null;
      if (!start || !multiple || !event.changedTouches[0]) return;
      const dx = event.changedTouches[0].clientX - start.x;
      const dy = event.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
    }} aria-labelledby="viewer-title">
    <div>
      <button autoFocus className="button secondary viewer-close" onClick={() => ref.current.close()}>Close ×</button>
      <h2 id="viewer-title">{current.title}</h2>
      <ResponsiveImage src={current.src} alt={current.title} draggable="false" sizes="(max-width: 767px) calc(100vw - 60px), 90vw" />
      <div className="viewer-navigation">
        {multiple && <button className="button secondary" aria-label="Previous image" onClick={() => move(-1)}>← <span>Previous</span></button>}
        <span role="status">{index + 1} / {image.items.length}</span>
        {multiple && <button className="button secondary" aria-label="Next image" onClick={() => move(1)}><span>Next</span> →</button>}
      </div>
      <a className="button secondary" href={current.original || current.src} target="_blank" rel="noreferrer">View original <ArrowUpRight /></a>
    </div>
  </dialog>;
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
  const override = new URLSearchParams(location.search).get("mode");
  const mode = ["ui", "cli"].includes(override)
    ? override
    : location.pathname === "/" ? initialMode(location.search) : "ui";
  const [theme, setTheme] = useState(() => {
    const saved = readPreference("portfolio-theme");
    return themes.includes(saved) ? saved : "green";
  });
  const [menu, setMenu] = useState(false);
  const [image, setImage] = useState(null);
  const [notice, setNotice] = useState(null);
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
      if (!["Shift", "Control", "Alt", "Meta"].includes(e.key)) {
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
    if (mode === "ui" && location.hash === "#demo-video") {
      const frame = requestAnimationFrame(() => document.getElementById("demo-video")?.scrollIntoView({ block: "start" }));
      return () => cancelAnimationFrame(frame);
    }
  }, [location.pathname, location.hash, mode]);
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
    const params = new URLSearchParams(location.search);
    params.set("mode", next);
    navigate({
      pathname: location.pathname,
      search: params.toString(),
      hash: location.hash,
    });
  }
  function visit(path, correction) {
    setNotice(correction ? { path, text: `Showing results for ${correction}` } : null);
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
        viewImage: (src, title, items = [{ src, title }]) => setImage({ items, index: Math.max(0, items.findIndex(item => item.src === src)) }),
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
              <ResponsiveImage src="/favicon.png" alt="" sizes="(max-width: 767px) 32px, 36px" />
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
                  onPointerEnter={loadTerminal}
                  onFocus={loadTerminal}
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
          {mode === "ui" && notice?.path === location.pathname && <p className="correction-notice" role="status">{notice.text}</p>}
          <Suspense fallback={null}>{mode === "cli" ? <TerminalView /> : <Outlet />}</Suspense>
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
