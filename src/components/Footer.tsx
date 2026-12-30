import type { MouseEvent } from "react";
import { BrandMark } from "./Icons";

const RESOURCES = [
  { label: "GitHub 仓库", href: "https://github.com/kajisho5/ffmpeg-skill" },
  { label: "npm 包", href: "https://www.npmjs.com/package/ffmpeg-skill" },
  { label: "上游 README", href: "https://github.com/kajisho5/ffmpeg-skill/blob/main/README.md" },
  { label: "官方主页", href: "https://kajisho5.github.io/ffmpeg-skill/" },
  { label: "问题反馈", href: "https://github.com/kajisho5/ffmpeg-skill/issues" },
  { label: "支持作者", href: "https://github.com/sponsors/kajisho5" },
];

export function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleHome = (event: MouseEvent<HTMLAnchorElement>) => {
    const onHome =
      window.location.hash === "" || window.location.hash === "#" || window.location.hash === "#/";
    if (onHome) {
      event.preventDefault();
      toTop();
    }
  };

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <a className="brand" href="#/" aria-label="ffmpeg-skill 首页" onClick={handleHome}>
            <BrandMark size={30} />
            <span className="brand__name">ffmpeg-skill</span>
          </a>
          <p>
            为 AI
            智能体准备的视频剪辑工具。说一句要改什么，一条命令、一次编码就完成，写完的成片还会重新打开测量。
          </p>
          <p className="site-footer__note">
            非官方文档与示例站 · 内容整理自{" "}
            <a href="https://github.com/kajisho5/ffmpeg-skill" target="_blank" rel="noreferrer">
              kajisho5/ffmpeg-skill
            </a>{" "}
            · MIT 许可
          </p>
        </div>

        <div className="site-footer__col">
          <h4>资源</h4>
          <ul className="site-footer__links">
            {RESOURCES.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap site-footer__bottom">
        <span>© 2026 ffmpeg-skill</span>
        <span className="site-footer__sig">说一句要改什么，剩下的交给它。</span>
        <button type="button" className="site-footer__top" onClick={toTop}>
          回到顶部
        </button>
      </div>
    </footer>
  );
}
