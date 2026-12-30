import { DOC_GROUPS, DOC_PAGES } from "../lib/site";
import { BrandMark } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <a className="brand" href="#/">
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
          <h4>文档</h4>
          <ul>
            {DOC_GROUPS.flatMap((group) => group.slugs).map((slug) => {
              const page = DOC_PAGES.find((item) => item.slug === slug);
              if (!page) return null;
              return (
                <li key={slug}>
                  <a href={`#/docs/${slug}`}>{page.label}</a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="site-footer__col">
          <h4>资源</h4>
          <ul>
            <li>
              <a href="https://github.com/kajisho5/ffmpeg-skill" target="_blank" rel="noreferrer">
                GitHub 仓库
              </a>
            </li>
            <li>
              <a href="https://www.npmjs.com/package/ffmpeg-skill" target="_blank" rel="noreferrer">
                npm 包
              </a>
            </li>
            <li>
              <a
                href="https://github.com/kajisho5/ffmpeg-skill/blob/main/README.md"
                target="_blank"
                rel="noreferrer"
              >
                上游 README
              </a>
            </li>
            <li>
              <a href="https://kajisho5.github.io/ffmpeg-skill/" target="_blank" rel="noreferrer">
                官方主页
              </a>
            </li>
            <li>
              <a href="https://github.com/sponsors/kajisho5" target="_blank" rel="noreferrer">
                支持作者
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap site-footer__bottom">
        <span>© 2026 ffmpeg-skill</span>
        <span className="site-footer__sig">说一句要改什么，剩下的交给它。</span>
      </div>
    </footer>
  );
}
