import { useEffect, useMemo, useRef, useState } from "react";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "../../lib/data";

type Filter = "全部" | ToolCategory;

const FILTERS: Filter[] = ["全部", ...TOOL_CATEGORIES];

const COUNTS = new Map<Filter, number>([
  ["全部", TOOLS.length],
  ...TOOL_CATEGORIES.map((cat): [Filter, number] => [
    cat,
    TOOLS.filter((tool) => tool.cat === cat).length,
  ]),
]);

export function Tools() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("全部");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (filter !== "全部" && tool.cat !== filter) return false;
      if (!q) return true;
      return tool.name.includes(q) || tool.desc.toLowerCase().includes(q);
    });
  }, [query, filter]);

  const clearAll = () => {
    setQuery("");
    setFilter("全部");
  };

  return (
    <section className="section section--tools" id="tools">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">06 / 工具</p>
          <h2 className="section-title">41 个单点工具，专治「就要这样」。</h2>
          <p className="section-lede">
            每个工具只做一件事，做到精确；再加上一个把整份剪辑写进项目文件的{" "}
            <code className="inline-code">render</code>。日常不用记它们，需要时可以逐个点名：
            <code className="inline-code">ffmpeg-skill NAME --help</code>。
          </p>
        </div>

        <div className="tools__bar" data-reveal>
          <div className="tools__search">
            <label className="sr-only" htmlFor="tools-search">
              搜索工具
            </label>
            <input
              ref={inputRef}
              id="tools-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索工具，比如 字幕、响度、redact…"
              autoComplete="off"
              spellCheck={false}
            />
            {query ? (
              <button
                type="button"
                className="tools__clear"
                aria-label="清空搜索"
                onClick={() => setQuery("")}
              >
                清空
              </button>
            ) : (
              <kbd className="tools__kbd" aria-hidden="true">
                /
              </kbd>
            )}
          </div>
          <div className="tools__filters" role="group" aria-label="按类别筛选">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className={`chip${filter === item ? " is-on" : ""}`}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
                <span className="chip__count">{COUNTS.get(item)}</span>
              </button>
            ))}
          </div>
          <span className="tools__count" aria-live="polite">
            {filtered.length} / {TOOLS.length}
          </span>
        </div>

        <div className="tools__grid" data-reveal>
          {filtered.map((tool) => (
            <article className="tool" key={tool.name}>
              <div className="tool__top">
                <h3 className="tool__name">{tool.name}</h3>
                <span className="tool__cat">{tool.cat}</span>
              </div>
              <p className="tool__desc">{tool.desc}</p>
            </article>
          ))}
          {filtered.length === 0 ? (
            <div className="tools__empty">
              <p>没有找到这个工具——换个词试试，或者清空筛选。</p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={clearAll}>
                清空搜索与筛选
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
