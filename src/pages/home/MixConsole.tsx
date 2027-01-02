import { useMemo, useState } from "react";
import { CopyButton } from "../../components/CodeBlock";
import { Icon } from "../../components/Icons";
import {
  PLAY_GROUPS,
  PLAY_OPTIONS,
  buildAnswer,
  buildCommand,
  conflictsWith,
} from "../../lib/data";

const DEFAULTS = ["frame916", "caps", "lufs"];

export function MixConsole() {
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
  const clear = () => setSelected(new Set());
  const surprise = () => {
    const pool = PLAY_OPTIONS.filter((o) => o.group !== "范围");
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const next = new Set<string>();
    for (const option of pool) {
      if (next.size >= 4) break;
      if (conflictsWith(option.id, next).length > 0) continue;
      next.add(option.id);
    }
    setSelected(next);
  };

  const has = (id: string) => selected.has(id);
  const frameMode = has("frame11")
    ? "1:1"
    : has("frame916") || has("shorts") || has("tiktok") || has("reels")
      ? "9:16"
      : "16:9";
  const resolution =
    frameMode === "9:16" ? "1080×1920" : frameMode === "1:1" ? "1080×1080" : "1920×1080";
  const fitSuffix = has("bars") ? " · 保留黑边" : has("blur") ? " · 模糊填充" : "";

  const filters: string[] = [];
  if (has("gray")) filters.push("grayscale(1)");
  if (has("bright")) filters.push("brightness(1.22)");
  if (has("contrast")) filters.push("contrast(1.2) saturate(1.12)");
  const filterCss = filters.length ? filters.join(" ") : "none";

  const hasTopLeft = has("mute") || has("speed") || has("gif");
  const hasTopRight = has("text");
  const hasTopBadges = hasTopLeft || hasTopRight;

  const groupActiveCount = (g: string) =>
    PLAY_OPTIONS.filter((o) => o.group === g && selected.has(o.id)).length;

  const paceItems: string[] = [];
  if (has("nopause")) paceItems.push("去停顿");
  if (has("noums")) paceItems.push("去口头语");
  if (has("speed")) paceItems.push("2× 变速");
  if (has("fade")) paceItems.push("首尾淡入淡出");

  const audioLabel = has("mute")
    ? "已静音"
    : `${has("clean") ? "已去底噪" : "原声"}${has("music") ? " + BGM" : ""}`;

  const outputLabel = has("gif")
    ? "输出 GIF"
    : has("maxmb")
      ? "≤ 10 MB"
      : has("smaller")
        ? "更小体积"
        : "标准画质";

  return (
    <section className="cr-section cr-section--mix" id="playground">
      <div className="wrap">
        <div className="cr-section-head" data-reveal>
          <div className="cr-eyebrow-row">
            <span className="cr-eyebrow-idx mono">03</span>
            <span className="cr-eyebrow mono">MIX CONSOLE · LIVE COMPOSITE</span>
          </div>
          <div className="cr-section-head__grid">
            <h2 className="cr-h2">
              把要求点出来，<em>画面与命令一起变</em>。
            </h2>
            <p className="cr-lede">
              左边拼参数，上方预览画幅、光影、字幕和响度效果，下面生成真正的{" "}
              <code>ffmpeg-skill edit</code> 命令与交付回显。互斥选项会自动替换，不会拼出矛盾参数。
            </p>
          </div>
        </div>

        <div className="cr-mix" data-reveal>
          <div className="cr-mix__controls">
            <div className="cr-mix__header mono">
              <span>CHANNEL STRIPS · 参数通道</span>
              <span className="cr-mix__count">{selected.size} ACTIVE</span>
            </div>

            <div className="cr-channels">
              {PLAY_GROUPS.map((group, gi) => {
                const count = groupActiveCount(group);
                return (
                  <div key={group} className={`cr-channel ${count > 0 ? "is-active" : ""}`}>
                    <div className="cr-channel__label">
                      <span className="mono cr-channel__no">C{gi + 1}</span>
                      <strong>{group}</strong>
                    </div>
                    <div className="cr-channel__chips">
                      {PLAY_OPTIONS.filter((o) => o.group === group).map((option) => {
                        const on = selected.has(option.id);
                        return (
                          <button
                            key={option.id}
                            type="button"
                            className={`cr-chip ${on ? "is-on" : ""}`}
                            aria-pressed={on}
                            onClick={() => toggle(option.id)}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cr-mix__actions">
              <button type="button" className="cr-btn-sm cr-btn-sm--accent" onClick={surprise}>
                <Icon name="spark" size={13} /> 随机灵感
              </button>
              <button type="button" className="cr-btn-sm" onClick={reset}>
                恢复默认
              </button>
              <button
                type="button"
                className="cr-btn-sm"
                onClick={clear}
                disabled={selected.size === 0}
              >
                清空
              </button>
            </div>
          </div>

          <div className="cr-mix__out">
            <div className="cr-stage-card">
              <div className="cr-stage-card__bar mono">
                <span>
                  <i className="cr-dot-green" aria-hidden="true" /> 预览合成 · COMPOSITE PREVIEW
                </span>
                <span className="cr-stage-dim">示意效果 · 以实际素材测量为准</span>
              </div>

              <div className="cr-preview-stage">
                <div className="cr-preview-col">
                  <div className={`cr-preview-frame ratio-${frameMode.replace(":", "-")}`}>
                    {has("blur") ? (
                      <>
                        <img
                          className="cr-pv-blur-bg"
                          src="./media/night.jpg"
                          alt=""
                          aria-hidden="true"
                          style={{ filter: `blur(14px) ${filterCss === "none" ? "" : filterCss}` }}
                        />
                        <img
                          className="cr-pv-img is-contain"
                          src="./media/night.jpg"
                          alt="预览画面（模糊填充）"
                          style={{ filter: filterCss }}
                        />
                      </>
                    ) : (
                      <img
                        className={`cr-pv-img ${has("bars") ? "is-contain" : ""}`}
                        src="./media/night.jpg"
                        alt={has("bars") ? "预览画面（保留全幅黑边）" : "合成预览画面"}
                        style={{ filter: filterCss }}
                      />
                    )}

                    {frameMode === "16:9" && has("bars") && (
                      <>
                        <span className="cr-letterbox cr-letterbox--top" aria-hidden="true" />
                        <span className="cr-letterbox cr-letterbox--bottom" aria-hidden="true" />
                      </>
                    )}

                    {(hasTopBadges || has("title")) && (
                      <div className="cr-pv-topstack">
                        {hasTopBadges && (
                          <div className="cr-pv-topbadges mono">
                            <div className="cr-pv-topbadges__left">
                              {has("mute") && (
                                <span className="cr-pv-badge cr-pv-badge--mute">
                                  <Icon name="mute" size={11} /> 已静音
                                </span>
                              )}
                              {has("speed") && (
                                <span className="cr-pv-badge cr-pv-badge--speed">2×</span>
                              )}
                              {has("gif") && (
                                <span className="cr-pv-badge cr-pv-badge--speed">GIF</span>
                              )}
                            </div>
                            <div className="cr-pv-topbadges__right">
                              {has("text") && (
                                <span className="cr-pv-badge cr-pv-badge--sticker">
                                  ANNA @ 1–4s
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {has("title") && <div className="cr-pv-title">说出要改什么</div>}
                      </div>
                    )}

                    {has("caps") && (
                      <div className="cr-pv-captions">
                        把 <span className="hl">要求</span> 点出来，
                        <br />
                        一句就 <span className="hl">剪好</span>
                      </div>
                    )}
                  </div>

                  <span className="cr-preview-meta mono">
                    {frameMode} · {resolution}
                    {fitSuffix}
                  </span>
                </div>

                <div className="cr-meter" aria-label="音频响度与状态">
                  <span className="mono cr-meter__title">LUFS</span>
                  <div
                    className={`cr-meter__bars ${has("lufs") ? "is-target" : ""} ${has("mute") ? "is-muted" : ""}`}
                    aria-hidden="true"
                  >
                    {Array.from({ length: 14 }, (_, i) => (
                      <i key={i} />
                    ))}
                  </div>
                  <strong className="mono cr-meter__val">
                    {has("mute") ? "−∞" : has("lufs") ? "−14.0" : "−19.4"}
                  </strong>
                  <span
                    className={`cr-meter__state mono ${has("mute") ? "is-muted" : has("lufs") ? "is-ok" : ""}`}
                  >
                    {has("mute") ? "MUTED" : has("lufs") ? "TARGET" : "RAW"}
                  </span>
                </div>
              </div>

              <div className="cr-stage-status mono">
                <span
                  className={
                    has("mute")
                      ? "is-muted"
                      : has("clean") || has("music") || has("lufs")
                        ? "is-on"
                        : ""
                  }
                >
                  音频：{audioLabel}
                </span>
                <span className={paceItems.length > 0 ? "is-on" : ""}>
                  节奏：{paceItems.length > 0 ? paceItems.join(" · ") : "保留原节奏"}
                </span>
                <span className={has("gif") || has("maxmb") || has("smaller") ? "is-on" : ""}>
                  {outputLabel}
                </span>
              </div>
            </div>

            <div className="cr-term cr-mix__term">
              <div className="cr-term__bar">
                <span className="mono cr-term__title">ffmpeg-skill edit — 命令与回执</span>
                <CopyButton text={command} label="复制命令" />
              </div>
              <div className="cr-term__body cr-term__body--scroll" key={command}>
                <p className="cr-term__cmd mono">
                  <span className="cr-term__prompt">$</span>
                  {command}
                </p>
                <div className="cr-term__out">
                  {answer.map((line, i) => (
                    <p key={i} className={`mono ${i === 1 ? "is-ok-strong" : ""}`}>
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
