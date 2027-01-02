import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import { DOC_GROUPS, DOC_PAGES, type DocSlug } from "../lib/site";
import BenchmarksDoc from "./docs/BenchmarksDoc";
import EditDoc from "./docs/EditDoc";
import GettingStarted from "./docs/GettingStarted";
import ListenersDoc from "./docs/ListenersDoc";
import MakeShortDoc from "./docs/MakeShortDoc";
import ReviewDoc from "./docs/ReviewDoc";
import SettingsDoc from "./docs/SettingsDoc";
import ToolsDoc from "./docs/ToolsDoc";
import UpgradeDoc from "./docs/UpgradeDoc";

const PAGES: Record<DocSlug, ComponentType> = {
  "getting-started": GettingStarted,
  edit: EditDoc,
  "make-short": MakeShortDoc,
  review: ReviewDoc,
  listeners: ListenersDoc,
  tools: ToolsDoc,
  settings: SettingsDoc,
  benchmarks: BenchmarksDoc,
  upgrade: UpgradeDoc,
};

const TOC: Record<DocSlug, { id: string; label: string }[]> = {
  "getting-started": [
    { id: "install", label: "安装" },
    { id: "first", label: "第一次剪辑" },
    { id: "speech", label: "语音模型" },
    { id: "mcp", label: "MCP 服务器" },
    { id: "safety", label: "安全与隐私" },
  ],
  edit: [
    { id: "wishes", label: "常用要求对照表" },
    { id: "answer", label: "它怎么回答" },
    { id: "interview", label: "单机位双人访谈" },
    { id: "others", label: "交给单点工具" },
  ],
  "make-short": [
    { id: "too-long", label: "太长？先列句子" },
    { id: "options", label: "常用选项" },
    { id: "speech", label: "语音模型" },
    { id: "page", label: "审阅页与分享" },
  ],
  review: [
    { id: "editor", label: "编辑器里能做什么" },
    { id: "page", label: "审阅页" },
    { id: "more", label: "相关命令" },
  ],
  listeners: [
    { id: "placeholders", label: "占位符" },
    { id: "examples", label: "可以直接用的几行" },
    { id: "notes", label: "需要知道的几件事" },
  ],
  tools: [
    { id: "list", label: "全部 42 个命令" },
    { id: "examples", label: "几个常见用法" },
  ],
  settings: [
    { id: "bounds", label: "边界与只读" },
    { id: "cache", label: "缓存放在哪" },
    { id: "usage", label: "用量记录" },
  ],
  benchmarks: [
    { id: "three-ways", label: "三种做法" },
    { id: "speed", label: "快了多少" },
  ],
  upgrade: [
    { id: "compare", label: "4.x 与 5.0" },
    { id: "tools", label: "41 个工具还在" },
    { id: "new", label: "5.6 新东西" },
    { id: "install", label: "升级" },
  ],
};

export default function Docs({ slug }: { slug: DocSlug }) {
  const meta = DOC_PAGES.find((page) => page.slug === slug) ?? DOC_PAGES[0];
  const index = DOC_PAGES.findIndex((page) => page.slug === meta.slug);
  const prev = index > 0 ? DOC_PAGES[index - 1] : null;
  const next = index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : null;
  const Page = PAGES[meta.slug];
  const toc = TOC[meta.slug];
  const hasToc = toc.length > 1;
  const [activeToc, setActiveToc] = useState<{ slug: DocSlug; id: string }>({
    slug: meta.slug,
    id: toc[0]?.id ?? "",
  });
  const activeId = activeToc.slug === meta.slug ? activeToc.id : (toc[0]?.id ?? "");

  useEffect(() => {
    if (toc.length === 0 || !("IntersectionObserver" in window)) return;
    const nodes = toc
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiveToc({ slug: meta.slug, id: visible.target.id });
      },
      { rootMargin: "-96px 0px -62% 0px", threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [meta.slug, toc]);

  const jump = (id: string) => {
    setActiveToc({ slug: meta.slug, id });
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="docs">
      <div className={`wrap docs__grid${hasToc ? "" : " docs__grid--no-toc"}`}>
        <aside className="docs__side" aria-label="文档目录">
          <nav>
            {DOC_GROUPS.map((group) => (
              <div className="docs__group" key={group.name}>
                <p className="docs__group-name">{group.name}</p>
                <ul>
                  {group.slugs.map((item) => {
                    const page = DOC_PAGES.find((candidate) => candidate.slug === item);
                    if (!page) return null;
                    return (
                      <li key={item}>
                        <a
                          href={`#/docs/${item}`}
                          className={item === meta.slug ? "is-active" : ""}
                          aria-current={item === meta.slug ? "page" : undefined}
                        >
                          {page.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
          <div className="docs__side-foot">
            <p>内容对照 ffmpeg-skill 5.6.6 整理</p>
            <a href="https://github.com/kajisho5/ffmpeg-skill" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </aside>

        <article className="doc" key={meta.slug}>
          <header className="doc__header">
            <p className="doc__crumb">
              <a href="#/">首页</a>
              <span>/</span>
              <span>文档</span>
              <span>/</span>
              <span>{meta.label}</span>
            </p>
            <h1>{meta.title}</h1>
            <p className="doc__lede">{meta.blurb}</p>
          </header>

          <div className="doc__body">
            <Page />
          </div>

          <nav className="doc__pager" aria-label="上一篇与下一篇">
            {prev ? (
              <a className="doc__pager-link" href={`#/docs/${prev.slug}`}>
                <small>上一篇</small>
                <strong>{prev.title}</strong>
              </a>
            ) : (
              <span />
            )}
            {next ? (
              <a className="doc__pager-link doc__pager-link--next" href={`#/docs/${next.slug}`}>
                <small>下一篇</small>
                <strong>{next.title}</strong>
              </a>
            ) : (
              <span />
            )}
          </nav>
        </article>

        {toc.length > 1 ? (
          <aside className="docs__toc" aria-label="本页目录">
            <p className="docs__toc-title">本页目录</p>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={activeId === item.id ? "is-active" : ""}
                    aria-current={activeId === item.id ? "true" : undefined}
                    onClick={() => jump(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
