import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Route } from "../lib/site";
import { BrandMark, Icon } from "./Icons";

interface HeaderProps {
  route: Route;
  onSection: (id: string) => void;
}

const SECTIONS = [
  { id: "say", label: "能做什么" },
  { id: "playground", label: "调参台" },
  { id: "numbers", label: "对比" },
  { id: "tools", label: "工具" },
];

export function Header({ route, onSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuRouteKey, setMenuRouteKey] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const routeKey = route.name === "home" ? "home" : `docs:${route.slug}`;
  const menuOpen = menuRouteKey === routeKey;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    onScroll();
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [routeKey]);

  useEffect(() => {
    if (!("matchMedia" in window)) return;
    const mq = window.matchMedia("(min-width: 981px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuRouteKey(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (route.name !== "home") return;
    if (!("IntersectionObserver" in window)) return;
    const navIds = new Set(SECTIONS.map((item) => item.id));
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".site-main section[id]"));
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        setActive(navIds.has(id) ? id : null);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: [0, 0.2, 0.5] },
    );
    const onTopScroll = () => {
      if (window.scrollY < 160) setActive(null);
    };
    nodes.forEach((node) => observer.observe(node));
    window.addEventListener("scroll", onTopScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTopScroll);
    };
  }, [route.name]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuRouteKey(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleSection = (id: string) => {
    setMenuRouteKey(null);
    onSection(id);
  };

  const handleHome = (event: MouseEvent<HTMLAnchorElement>) => {
    const onHome =
      window.location.hash === "" || window.location.hash === "#" || window.location.hash === "#/";
    setMenuRouteKey(null);
    if (onHome) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeSection = route.name === "home" ? active : null;

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" ref={progressRef} />
      </div>
      <div className="wrap site-header__inner">
        <a className="brand" href="#/" aria-label="ffmpeg-skill 首页" onClick={handleHome}>
          <BrandMark size={32} />
          <span className="brand__name">ffmpeg-skill</span>
        </a>

        <nav className="site-nav" aria-label="主导航">
          {SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`site-nav__link${activeSection === item.id ? " is-active" : ""}`}
              aria-current={activeSection === item.id ? "true" : undefined}
              onClick={() => handleSection(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a
            className={`site-nav__link${route.name === "docs" ? " is-active" : ""}`}
            href="#/docs/getting-started"
            aria-current={route.name === "docs" ? "page" : undefined}
          >
            文档
          </a>
        </nav>

        <div className="site-header__actions">
          <span className="version-pill">
            <i aria-hidden="true" />
            v5.6.6
          </span>
          <a
            className="icon-btn"
            href="https://github.com/kajisho5/ffmpeg-skill"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" size={18} />
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuRouteKey((prev) => (prev === routeKey ? null : routeKey))}
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={19} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="mobile-menu" id="mobile-menu">
          <div className="wrap mobile-menu__inner">
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-menu__link${activeSection === item.id ? " is-active" : ""}`}
                onClick={() => handleSection(item.id)}
              >
                {item.label}
              </button>
            ))}
            <a
              className="mobile-menu__link"
              href="#/docs/getting-started"
              onClick={() => setMenuRouteKey(null)}
            >
              文档
            </a>
            <a
              className="mobile-menu__link"
              href="https://github.com/kajisho5/ffmpeg-skill"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuRouteKey(null)}
            >
              GitHub
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
