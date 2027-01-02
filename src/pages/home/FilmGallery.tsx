import { useState, type KeyboardEvent } from "react";
import { CopyButton } from "../../components/CodeBlock";
import { EXAMPLES } from "../../lib/data";

export function FilmGallery() {
  const [active, setActive] = useState(0);
  const example = EXAMPLES[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = active;
    if (event.key === "ArrowRight") next = (active + 1) % EXAMPLES.length;
    if (event.key === "ArrowLeft") next = (active - 1 + EXAMPLES.length) % EXAMPLES.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = EXAMPLES.length - 1;
    setActive(next);
    document.getElementById(`fg-tab-${EXAMPLES[next].id}`)?.focus();
  };

  return (
    <section className="cr-section cr-section--gallery" id="say">
      <div className="wrap">
        <div className="cr-section-head" data-reveal>
          <div className="cr-eyebrow-row">
            <span className="cr-eyebrow-idx mono">01</span>
            <span className="cr-eyebrow mono">SAY IT · GET IT CUT</span>
          </div>
          <div className="cr-section-head__grid">
            <h2 className="cr-h2">
              说一句，<em>就剪好了。</em>
            </h2>
            <p className="cr-lede">
              画面里那道绿光左边是你手头的素材，右边是剪完得到的成片。四段示例全部由本工具生成；画面里的人物由
              AI 生成，并不存在。
            </p>
          </div>
        </div>

        <div className="cr-gallery" data-reveal>
          <div
            className="cr-gallery__main"
            id="fg-panel"
            role="tabpanel"
            aria-labelledby={`fg-tab-${example.id}`}
          >
            <div className="cr-gallery__screen">
              <span className="cr-screen-tag mono">
                <i className="cr-dot-green" aria-hidden="true" />
                {example.tag}
              </span>
              <span className="cr-screen-no mono">
                {String(active + 1).padStart(2, "0")} / {String(EXAMPLES.length).padStart(2, "0")}
              </span>

              {EXAMPLES.map((item, i) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={i === active ? item.quote : ""}
                  className={i === active ? "is-on" : ""}
                  loading={i === 0 ? "eager" : "lazy"}
                  width={1200}
                  height={676}
                />
              ))}
            </div>

            <div className="cr-gallery__script">
              <div className="cr-script-quote">
                <span className="mono cr-script-label">你的指令 · PROMPT</span>
                <p>“{example.quote}”</p>
              </div>
              <div className="cr-script-cmd">
                <div className="cr-cmdline">
                  <span className="mono cr-cmdline__dollar">$</span>
                  <code>{example.command}</code>
                  <CopyButton text={example.command} label="复制命令" />
                </div>
                <p className="cr-script-note">{example.note}</p>
              </div>
            </div>
          </div>

          <div
            className="cr-filmstrip"
            role="tablist"
            aria-label="选择示例分镜"
            onKeyDown={onKeyDown}
          >
            {EXAMPLES.map((item, index) => (
              <button
                key={item.id}
                id={`fg-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-controls="fg-panel"
                tabIndex={index === active ? 0 : -1}
                className={`cr-reel ${index === active ? "is-active" : ""}`}
                onClick={() => setActive(index)}
              >
                <span className="cr-reel__holes" aria-hidden="true" />
                <span className="cr-reel__thumb">
                  <img src={item.image} alt="" loading="lazy" width={1200} height={676} />
                  <span className="mono cr-reel__no">0{index + 1}</span>
                </span>
                <span className="cr-reel__meta">
                  <strong>{item.quote}</strong>
                  <span className="mono">{item.tag}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
