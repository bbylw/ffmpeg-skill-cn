import { useState } from "react";
import { CodeBlock } from "../../components/CodeBlock";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "../../lib/data";

type Filter = "全部" | ToolCategory;
const FILTERS: Filter[] = ["全部", ...TOOL_CATEGORIES];

const EXAMPLES_CODE = `ffmpeg-skill redact IN -o OUT --x 300 --y 400 --width 120 --height 40   # 模糊一块区域
ffmpeg-skill speedramp IN -o OUT --speed 0.5 --start 4 --end 6            # 只让这一段变慢
ffmpeg-skill overlay SCREEN -o OUT --video FACE --position bottom-right --scale-percent 25
ffmpeg-skill stabilize IN -o OUT                                           # 防抖
ffmpeg-skill check IN --platform youtube                                   # 是否符合平台规则
ffmpeg-skill grid A B C -o OUT --cols 2 --rows 2                           # 多画面拼一张
ffmpeg-skill cropdetect IN                                                 # 找出黑边`;

export default function ToolsDoc() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("全部");

  const filtered = TOOLS.filter((tool) => {
    if (filter !== "全部" && tool.cat !== filter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return tool.name.includes(q) || tool.desc.toLowerCase().includes(q);
  });

  return (
    <>
      <p>
        日常剪辑用 <code>edit</code>、<code>make short</code> 与 <code>review</code> 就够了。下面这
        42 个命令是留给「某件事必须分毫不差」的场合：每个只做一件事，需要时逐个点名。
      </p>
      <p>
        运行 <code>ffmpeg-skill</code> 可以列出全部命令，<code>ffmpeg-skill 名字 --help</code>{" "}
        会说明它接受哪些选项。其中 41 个是 4.x 就有的单点工具，<code>render</code>{" "}
        用来把整份剪辑写进一个项目文件后渲染。
      </p>

      <h2 id="list">全部 42 个命令</h2>
      <div className="doc-tools-bar">
        <div className="doc-tools-search">
          <label className="sr-only" htmlFor="doc-tools-input">
            搜索命令
          </label>
          <input
            id="doc-tools-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Escape") return;
              if (query) setQuery("");
              else e.currentTarget.blur();
            }}
            placeholder="筛选命令名或用途…"
            autoComplete="off"
            spellCheck={false}
          />
          {query ? (
            <button type="button" className="doc-tools-clear" onClick={() => setQuery("")}>
              清空
            </button>
          ) : null}
        </div>
        <div className="doc-tools-filters" role="group" aria-label="按类别筛选命令">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`doc-tools-chip${filter === cat ? " is-on" : ""}`}
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <span className="mono doc-tools-count" aria-live="polite">
          {filtered.length} / {TOOLS.length}
        </span>
      </div>

      <div className="table-wrap">
        <table className="data-table tools-table">
          <thead>
            <tr>
              <th>命令</th>
              <th>类别</th>
              <th>做什么</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tool) => (
              <tr key={tool.name}>
                <th scope="row">
                  <code>{tool.name}</code>
                </th>
                <td>
                  <span className="tool__cat">{tool.cat}</span>
                </td>
                <td>{tool.desc}</td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={3} className="doc-tools-empty">
                  没有匹配的命令。{" "}
                  <button
                    type="button"
                    className="doc-tools-chip is-on"
                    onClick={() => {
                      setQuery("");
                      setFilter("全部");
                    }}
                  >
                    清空筛选
                  </button>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <h2 id="examples">几个常见用法</h2>
      <CodeBlock filename="bash" code={EXAMPLES_CODE} />

      <div className="callout">
        <p>
          只测不改：<code>ffmpeg-skill check IN</code> 只测量尺寸、时长与响度，不写任何文件；配合{" "}
          <code>FFMPEG_SKILL_READ_ONLY=1</code>，<code>probe</code>、<code>check</code> 与{" "}
          <code>cropdetect</code> 会完全不写文件。
        </p>
      </div>
    </>
  );
}
