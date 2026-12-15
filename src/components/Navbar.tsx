import { Moon, Sun } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { navItems } from "../data/portfolio";

type Props = {
  currentPath: string;
  onNavigate: (href: string) => void;
};

function ThemeSwitch() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      try {
        if (localStorage.getItem("theme")) return;
      } catch { /* Storage may be disabled. */ }
      document.documentElement.dataset.theme = system.matches ? "dark" : "light";
      setDark(system.matches);
    }
    system.addEventListener("change", sync);
    return () => system.removeEventListener("change", sync);
  }, []);

  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("theme", theme);
    } catch { /* Keep the current tab's choice. */ }
  }

  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="theme-switch" aria-label={label} title={label} onClick={toggle}>
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}

export function Navbar({ currentPath, onNavigate }: Props) {
  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(event.currentTarget.pathname);
  };

  return (
    <header className="navbar">
      <div className="wrap nav-inner">
        <a className="brand" href="/" onClick={handleNavigation} aria-label="Jinxin Yang — Home">
          <svg viewBox="0 0 36 32" width="33" height="30" aria-hidden="true">
            <path d="M4 23 14 6l8 20L32 9M4 23 32 9" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="4" cy="23" r="3.7" /><circle cx="14" cy="6" r="3.7" />
            <circle cx="22" cy="26" r="3.7" /><circle cx="32" cy="9" r="3.7" />
          </svg>
          Jinxin Yang
        </a>
        <nav aria-label="Main">
          {navItems.map(({ href, label }) => (
            <a key={href} href={href} onClick={handleNavigation}
              aria-current={currentPath.replace(/\/+$/, "") === href.slice(0, -1) ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeSwitch />
      </div>
    </header>
  );
}
