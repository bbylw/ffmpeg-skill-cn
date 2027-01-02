import { useState, type KeyboardEvent } from "react";
import { CopyButton } from "../../components/CodeBlock";

const COMMANDS = [
  {
    id: "edit",
    name: "edit",
    cn: "说出要改什么",
    role: "日常主力 · 多要求一次编码",
    desc: "任意多条要求写进一条命令，按任意顺序执行。画面只编码一次，不管提了多少条；还能用自然语言描述滤镜链无法表达的复杂剪辑意图。",
    cmd: "ffmpeg-skill edit talk.mp4 -o out.mp4 --from 0:15 --to 0:25 \\\n  --frame 9:16 --captions auto --lufs -14",
    out: ["out.mp4 · 1080×1920, 10.0 s, all 7 checks passed"],
    okLast: true,
    flags: ["--from / --to", "--frame", "--captions", "--lufs"],
    href: "#/docs/edit",
    link: "查看 edit 全部开关",
  },
  {
    id: "short",
    name: "make short",
    cn: "一段讲话变成片",
    role: "竖屏短视频 · 全自动流水线",
    desc: "去停顿、去口头语、人脸跟随竖屏、逐词字幕与平台响度一次做完。素材太长时不会硬塞，先列出句子编号让你挑选要保留哪几句。",
    cmd: "ffmpeg-skill make short talk.mp4 --max-seconds 8",
    out: [
      "1 (1.7 s) Hey, hello there.",
      "2 (1.6 s) Well, good morning.",
      "4 (3.2 s) Artificial intelligence is changing how we work with video.",
      "without its pauses this is 20.7 s and may be 8 s: name the sentences to keep",
      "ffmpeg-skill make short talk.mp4 --keep NUMBERS",
    ],
    okLast: false,
    flags: ["--max-seconds", "--keep", "--title", "--for shorts"],
    href: "#/docs/make-short",
    link: "查看 make short 用法",
  },
  {
    id: "review",
    name: "review",
    cn: "在浏览器里动手",
    role: "可视化精修 · 导出零 token",
    desc: "在本机浏览器里打开审阅页：划掉一个词就在那里剪掉，拖动取景框、打标题、选颜色。点 Make it 直接导出，不调用智能体、不花 token。",
    cmd: "ffmpeg-skill review talk.mp4",
    out: [
      "编辑器在浏览器里打开，改完点 Make it 导出成片。",
      "out.mp4 · 1080×1920, 5.6 s, all 7 checks passed",
    ],
    okLast: true,
    flags: ["浏览器审阅页", "--json", "Make it 导出"],
    href: "#/docs/review",
    link: "了解 review 与审阅页",
  },
];

export function CommandsDeck() {
  const [active, setActive] = useState(0);
  const item = COMMANDS[active];

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }
    event.preventDefault();
    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (active + 1) % COMMANDS.length;
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (active - 1 + COMMANDS.length) % COMMANDS.length;
    }
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = COMMANDS.length - 1;
    setActive(next);
    document.getElementById(`cmd-tab-${COMMANDS[next].id}`)?.focus();
  };

  return (
    <section className="cr-section cr-section--commands-deck" id="commands">
      <div className="wrap">
        <div className="cr-section-head" data-reveal>
          <div className="cr-eyebrow-row">
            <span className="cr-eyebrow-idx mono">02</span>
            <span className="cr-eyebrow mono">THREE COMMANDS · EVERYDAY WORK</span>
          </div>
          <div className="cr-section-head__grid">
            <h2 className="cr-h2">
              日常剪辑，只记<em>三个词</em>。
            </h2>
            <p className="cr-lede">
              41 个单点工具全部保留，需要时可以逐个点名；但绝大多数时候，智能体只需要在{" "}
              <code>edit</code>、<code>make short</code> 与 <code>review</code> 之间选择。
            </p>
          </div>
        </div>

        <div className="cr-cdeck" data-reveal>
          <div
            className="cr-cdeck__rail"
            role="tablist"
            aria-label="三个日常命令"
            onKeyDown={onTabKeyDown}
          >
            {COMMANDS.map((c, i) => (
              <button
                key={c.id}
                id={`cmd-tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="cmd-panel"
                tabIndex={i === active ? 0 : -1}
                className={`cr-cdeck-tab ${i === active ? "is-active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="mono cr-cdeck-tab__no">0{i + 1}</span>
                <div className="cr-cdeck-tab__body">
                  <strong className="mono">{c.name}</strong>
                  <span>{c.cn}</span>
                </div>
                <span className="cr-cdeck-tab__bar" aria-hidden="true" />
              </button>
            ))}

            <div className="cr-cdeck__note">
              <span className="mono">CLI · RUST CORE</span>
              <p>单文件 Rust 二进制，Python 时代的启动开销已经成为历史。</p>
            </div>
          </div>

          <div
            className="cr-cdeck__panel"
            id="cmd-panel"
            role="tabpanel"
            aria-labelledby={`cmd-tab-${item.id}`}
            key={item.id}
          >
            <div className="cr-cdeck__info">
              <span className="mono cr-cdeck__role">{item.role}</span>
              <h3 className="cr-cdeck__title mono">$ {item.name}</h3>
              <p className="cr-cdeck__desc">{item.desc}</p>
              <div className="cr-flag-row">
                {item.flags.map((f) => (
                  <span key={f} className="mono cr-flag-chip">
                    {f}
                  </span>
                ))}
              </div>
              <a className="cr-doc-link" href={item.href}>
                {item.link}
              </a>
            </div>

            <div className="cr-term">
              <div className="cr-term__bar">
                <span className="mono cr-term__title">terminal — ffmpeg-skill</span>
                <CopyButton text={item.cmd} label="复制命令" />
              </div>
              <div className="cr-term__body">
                <p className="cr-term__cmd mono">
                  <span className="cr-term__prompt">$</span>
                  {item.cmd}
                </p>
                <div className="cr-term__out">
                  {item.out.map((line, i) => (
                    <p
                      key={i}
                      className={`mono ${item.okLast && i === item.out.length - 1 ? "is-ok" : ""}`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
