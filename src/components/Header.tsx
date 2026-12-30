import { useEffect, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSection = (id: string) => {
    setMenuOpen(false);
    onSection(id);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap site-header__inner">
        <a className="brand" href="#/" aria-label="ffmpeg-skill 首页">
          <BrandMark size={32} />
          <span className="brand__name">ffmpeg-skill</span>
        </a>

        <nav className="site-nav" aria-label="主导航">
          {SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="site-nav__link"
              onClick={() => handleSection(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a
            className={`site-nav__link${route.name === "docs" ? " is-active" : ""}`}
            href="#/docs/getting-started"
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
            aria-label="上游 GitHub 仓库"
          >
            <Icon name="github" size={18} />
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={19} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="mobile-menu">
          <div className="wrap mobile-menu__inner">
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-menu__link"
                onClick={() => handleSection(item.id)}
              >
                {item.label}
              </button>
            ))}
            <a
              className="mobile-menu__link"
              href="#/docs/getting-started"
              onClick={() => setMenuOpen(false)}
            >
              文档
            </a>
            <a
              className="mobile-menu__link"
              href="https://github.com/kajisho5/ffmpeg-skill"
              target="_blank"
              rel="noreferrer"
            >
              GitHub 仓库
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
