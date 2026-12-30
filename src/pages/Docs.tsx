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

export default function Docs({ slug }: { slug: DocSlug }) {
  const meta = DOC_PAGES.find((page) => page.slug === slug) ?? DOC_PAGES[0];
  const index = DOC_PAGES.findIndex((page) => page.slug === meta.slug);
  const prev = index > 0 ? DOC_PAGES[index - 1] : null;
  const next = index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : null;
  const Page = PAGES[meta.slug];

  return (
    <div className="docs">
      <div className="wrap docs__grid">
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
              查看上游仓库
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
      </div>
    </div>
  );
}
