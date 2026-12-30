import { useState, type KeyboardEvent } from "react";
import { CopyButton } from "../../components/CodeBlock";
import { EXAMPLES } from "../../lib/data";

export function Examples() {
  const [active, setActive] = useState(0);
  const example = EXAMPLES[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowRight" &&
      event.key !== "ArrowUp" &&
      event.key !== "ArrowLeft"
    ) {
      return;
    }
    event.preventDefault();
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const next = (active + (forward ? 1 : EXAMPLES.length - 1)) % EXAMPLES.length;
    setActive(next);
    document.getElementById(`say-tab-${EXAMPLES[next].id}`)?.focus();
  };

  return (
    <section className="section section--say" id="say">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">01 / 你说要改什么</p>
          <h2 className="section-title">
            说一句。
            <br />
            就剪好了。
          </h2>
          <p className="section-lede">
            绿线左边是你手头的视频，右边是你得到的成片。四段示例都由这个工具剪出；画面里的人物由 AI
            生成，并不存在。
          </p>
        </div>

        <div className="say">
          <div
            className="say__list"
            role="tablist"
            aria-label="示例请求"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
          >
            {EXAMPLES.map((item, index) => (
              <button
                key={item.id}
                id={`say-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-controls="say-panel"
                tabIndex={index === active ? 0 : -1}
                className={`say__item${index === active ? " is-active" : ""}`}
                onClick={() => setActive(index)}
              >
                <span className="say__no">0{index + 1}</span>
                <span className="say__quote">{item.quote}</span>
                <span className="say__tag">{item.tag}</span>
              </button>
            ))}
          </div>

          <div
            className="say__view"
            role="tabpanel"
            id="say-panel"
            aria-labelledby={`say-tab-${example.id}`}
          >
            <figure className="say__frame">
              <span className="say__corner say__corner--tl" aria-hidden="true" />
              <span className="say__corner say__corner--tr" aria-hidden="true" />
              <span className="say__corner say__corner--bl" aria-hidden="true" />
              <span className="say__corner say__corner--br" aria-hidden="true" />
              {EXAMPLES.map((item, index) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={index === active ? item.quote : ""}
                  className={index === active ? "is-on" : ""}
                  loading={index === 0 ? "eager" : "lazy"}
                  width={1200}
                  height={676}
                />
              ))}
            </figure>
            <div className="say__meta">
              <div className="say__command">
                <code>{example.command}</code>
                <CopyButton text={example.command} />
              </div>
              <p className="say__note">{example.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
