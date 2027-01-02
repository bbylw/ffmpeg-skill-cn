import { useEffect, useRef, useState } from "react";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "../../lib/data";
import { copyText } from "../../lib/site";
import { Icon } from "../../components/Icons";

type Filter = "全部" | ToolCategory;
const FILTERS: Filter[] = ["全部", ...TOOL_CATEGORIES];
const COUNTS = new Map<Filter, number>([
  ["全部", TOOLS.length],
  ...TOOL_CATEGORIES.map((c): [Filter, number] => [c, TOOLS.filter((t) => t.cat === c).length]),
]);

const CAT_COLOR: Record<ToolCategory, string> = {
  剪辑: "#6ff7b2",
  画面: "#5aa2ff",
  声音: "#f7c555",
  字幕: "#d79cff",
  分析: "#5ad4d0",
  交付: "#ff8f6b",
};

export function ToolIndex() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("全部");
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;
      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const filtered = TOOLS.filter((t) => {
    if (filter !== "全部" && t.cat !== filter) return false;
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return t.name.includes(q) || t.desc.toLowerCase().includes(q);
  });

  const handleCopy = async (name: string) => {
    const ok = await copyText(`ffmpeg-skill ${name} --help`);
    if (!ok) return;
    setCopiedName(name);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedName(null), 1600);
  };

  return (
    <section className="cr-section cr-section--tools-idx" id="tools">
      <div className="wrap">
        <div className="cr-section-head" data-reveal>
          <div className="cr-eyebrow-row">
            <span className="cr-eyebrow-idx mono">06</span>
            <span className="cr-eyebrow mono">TOOL INDEX · 41 + 1</span>
          </div>
          <div className="cr-section-head__grid">
            <h2 className="cr-h2">
              41 个单点工具，<em>专治「就要这样」</em>。
            </h2>
            <p className="cr-lede">
              每个工具只做一件事、做到精确，外加一个整片项目渲染 <code>render</code>
              。日常交给智能体组合，需要手动指定时点击任意行即可复制调用命令。
            </p>
          </div>
        </div>

        <div className="cr-toolbox" data-reveal>
          <div className="cr-toolbox__bar">
            <div className="cr-toolsearch">
              <label className="sr-only" htmlFor="cr-tools-input">
                搜索工具
              </label>
              <input
                ref={inputRef}
                id="cr-tools-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== "Escape") return;
                  if (query) {
                    setQuery("");
                  } else {
                    e.currentTarget.blur();
                  }
                }}
                placeholder="搜索工具：字幕、响度、redact…"
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} className="cr-toolclear">
                  清空
                </button>
              ) : (
                <kbd className="mono cr-toolkbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <div className="cr-toolfilters" role="group" aria-label="按类别筛选工具">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`cr-filter-chip ${filter === f ? "is-on" : ""}`}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f !== "全部" && (
                    <i style={{ background: CAT_COLOR[f as ToolCategory] }} aria-hidden="true" />
                  )}
                  {f}
                  <span className="mono">{COUNTS.get(f)}</span>
                </button>
              ))}
            </div>

            <span className="mono cr-toolcount" aria-live="polite">
              {filtered.length} / {TOOLS.length}
            </span>
          </div>

          <div className="cr-toollist">
            {filtered.map((tool, idx) => {
              const copied = copiedName === tool.name;
              return (
                <button
                  key={tool.name}
                  type="button"
                  className={`cr-toolrow ${copied ? "is-copied" : ""}`}
                  onClick={() => void handleCopy(tool.name)}
                  aria-label={`复制命令 ffmpeg-skill ${tool.name} --help`}
                  title={`点击复制：ffmpeg-skill ${tool.name} --help`}
                >
                  <span className="mono cr-toolrow__idx">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="cr-toolrow__name mono">
                    <i style={{ background: CAT_COLOR[tool.cat] }} aria-hidden="true" />
                    {tool.name}
                  </span>
                  <span className="cr-toolrow__desc">{tool.desc}</span>
                  <span className={`cr-toolrow__act mono ${copied ? "is-done" : ""}`}>
                    {copied ? (
                      <>
                        <Icon name="check" size={12} /> 已复制
                      </>
                    ) : (
                      "复制命令"
                    )}
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="cr-toolempty">
                <p>没有找到匹配的工具，换个词或清空筛选试试。</p>
                <button
                  type="button"
                  className="cr-btn-sm"
                  onClick={() => {
                    setQuery("");
                    setFilter("全部");
                  }}
                >
                  清空搜索与筛选
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
