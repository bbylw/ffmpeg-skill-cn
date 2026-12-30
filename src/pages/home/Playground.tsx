import { useMemo, useState } from "react";
import { CopyButton } from "../../components/CodeBlock";
import {
  PLAY_GROUPS,
  PLAY_OPTIONS,
  buildAnswer,
  buildCommand,
  conflictsWith,
} from "../../lib/data";

const DEFAULTS = ["frame916", "caps", "lufs"];

export function Playground() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set(DEFAULTS));

  const command = useMemo(() => buildCommand(selected), [selected]);
  const answer = useMemo(() => buildAnswer(selected), [selected]);

  const toggle = (id: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
        return next;
      }
      for (const other of conflictsWith(id, next)) next.delete(other);
      next.add(id);
      return next;
    });
  };

  const reset = () => setSelected(new Set(DEFAULTS));

  const surprise = () => {
    const pool = [...PLAY_OPTIONS.filter((option) => option.group !== "范围")];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const next = new Set<string>();
    for (const option of pool) {
      if (next.size >= 3) break;
      if (conflictsWith(option.id, next).length > 0) continue;
      next.add(option.id);
    }
    setSelected(next);
  };

  return (
    <section className="section section--playground" id="playground">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">03 / 调参台</p>
          <h2 className="section-title">把要求点出来，命令就写好了。</h2>
          <p className="section-lede">
            想改什么就点什么。左边的开关会拼成一条真正的{" "}
            <code className="inline-code">ffmpeg-skill edit</code>{" "}
            命令，右边的回显是它交付时会汇报的内容——每一条都来自对成片的实际测量。
          </p>
        </div>

        <div className="play glass" data-reveal>
          <div className="play__controls">
            {PLAY_GROUPS.map((group) => (
              <div className="play__group" key={group}>
                <p className="play__group-name">{group}</p>
                <div className="play__chips">
                  {PLAY_OPTIONS.filter((option) => option.group === group).map((option) => {
                    const on = selected.has(option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className={`chip${on ? " is-on" : ""}`}
                        aria-pressed={on}
                        onClick={() => toggle(option.id)}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="play__actions">
              <button type="button" className="btn btn--ghost btn--sm" onClick={surprise}>
                手气不错
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
                恢复默认
              </button>
              <span className="play__count">已选 {selected.size} 项</span>
            </div>
          </div>

          <div className="play__out">
            <div className="term play__term">
              <div className="term__bar">
                <span className="term__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="term__title">ffmpeg-skill</span>
                <CopyButton text={command} />
              </div>
              <div className="term__body" key={command}>
                <p className="term__line term__line--cmd">
                  <span className="term__prompt">$</span>
                  <span>{command}</span>
                </p>
                {answer.map((line, index) => (
                  <p
                    key={`${line}-${index}`}
                    className={`term__line term__line--out${index === 1 ? " term__line--strong" : ""}`}
                  >
                    <span>{line}</span>
                  </p>
                ))}
                <p className="term__line term__line--out term__cursor-line" aria-hidden="true">
                  <span className="term__prompt">$</span>
                  <span className="term__cursor" />
                </p>
              </div>
              <div className="term__foot">
                <span>
                  <i aria-hidden="true" />
                  本地执行
                </span>
                <span>FFmpeg 6.1+</span>
                <span>0 网络请求</span>
              </div>
            </div>
            <p className="play__hint">
              这只是示意：真实的 <code>edit</code>{" "}
              会按你的素材计算尺寸、时长与响度，任何没测到的项目都会如实标成「未测量」。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
