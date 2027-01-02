import { useEffect, useState, type KeyboardEvent } from "react";
import { InlineText } from "../../components/InlineText";
import { CopyButton } from "../../components/CodeBlock";

const CHECK_ITEMS = [
  { label: "尺寸与画幅", value: "1080×1920", note: "9:16 精确匹配目标比例" },
  { label: "时长与内容删减", value: "5.6 s", note: "剪掉 7.4 / 13.0 s：5 个口头语与停顿" },
  { label: "人脸保留在取景框", value: "28 / 28", note: "逐次抽样检测人脸均在画面内" },
  { label: "字幕识别与烧录", value: "2 条字幕", note: "来自 whisper small 逐词时间戳" },
  { label: "片头标题叠加", value: "前 3 秒", note: "标题只在开头短暂出现，不遮挡正片" },
  { label: "响度标准化", value: "-14.1 LUFS", note: "目标 -14 LUFS，平台播放不忽大忽小" },
  { label: "交付文件完整性", value: "all 7 passed", note: "写完后重新打开文件实测，非照抄参数" },
];

const RULES = [
  {
    title: "写完，就重新打开",
    desc: "尺寸、时长、声音、响度、大小限制——每一项都是对成片的实测，不是把输入参数再念一遍。",
  },
  {
    title: "没做好先说，没测到就说没测到",
    desc: "未达标项排在报告最前面；测不了的项明确标记「未测量」，绝不混进「已通过」。",
  },
  {
    title: "源文件永远不动",
    desc: "原片只读不写。已存在的输出文件只有加上 `--overwrite` 才会覆盖，交付物与原片始终分开。",
  },
];

const TABS: { id: "report" | "editor"; label: string }[] = [
  { id: "report", label: "前后对照图 · talk_short.png" },
  { id: "editor", label: "亲手来剪 · review 编辑器" },
];

export function VerifyDesk() {
  const [view, setView] = useState<"report" | "editor">("report");
  const [passedCount, setPassedCount] = useState(7);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    let n = 0;
    const timer = window.setInterval(() => {
      n += 1;
      setPassedCount(n);
      if (n >= CHECK_ITEMS.length) {
        window.clearInterval(timer);
        setRunning(false);
      }
    }, 170);
    return () => window.clearInterval(timer);
  }, [running]);

  const allPassed = passedCount >= CHECK_ITEMS.length;

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = TABS.findIndex((t) => t.id === view);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % TABS.length;
    if (event.key === "ArrowLeft") next = (current - 1 + TABS.length) % TABS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = TABS.length - 1;
    const target = TABS[next];
    setView(target.id);
    document.getElementById(`vd-tab-${target.id}`)?.focus();
  };

  return (
    <section className="cr-section cr-section--verify" id="checks">
      <div className="wrap">
        <div className="cr-section-head" data-reveal>
          <div className="cr-eyebrow-row">
            <span className="cr-eyebrow-idx mono">04</span>
            <span className="cr-eyebrow mono">VERIFY BEFORE DELIVERY</span>
          </div>
          <div className="cr-section-head__grid">
            <h2 className="cr-h2">
              做没做好，<em>它自己先说。</em>
            </h2>
            <p className="cr-lede">
              不只给你一条命令就完事。每个生成的文件都会被重新打开逐项测量，并在成片旁边留下一张前后对照图。
            </p>
          </div>
        </div>

        <div className="cr-verify" data-reveal>
          <div className="cr-verify__left">
            <div className="cr-vterm">
              <div className="cr-term__bar">
                <span className="mono cr-term__title">$ make short · 测量报告</span>
                <CopyButton
                  text='ffmpeg-skill make short talk.mp4 --title "说出要改什么"'
                  label="复制命令"
                />
              </div>
              <div className="cr-vterm__cmd mono">
                <span className="cr-term__prompt">$</span> ffmpeg-skill make short talk.mp4 --title
                "说出要改什么"
              </div>

              <ul className="cr-checklist">
                {CHECK_ITEMS.map((c, i) => {
                  const ok = i < passedCount;
                  const scanning = running && i === passedCount;
                  return (
                    <li
                      key={c.label}
                      className={`cr-checkitem${ok ? " is-ok" : ""}${scanning ? " is-scanning" : ""}`}
                    >
                      <span className="cr-checkitem__tick mono" aria-hidden="true">
                        {ok ? "✓" : scanning ? "•" : "·"}
                      </span>
                      <div className="cr-checkitem__text">
                        <strong>{c.label}</strong>
                        <small>{c.note}</small>
                      </div>
                      <span className="mono cr-checkitem__val">
                        {ok ? c.value : scanning ? "测量中…" : "待测"}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="cr-vterm__foot">
                <span className={`mono cr-verify-pill ${allPassed ? "is-pass" : "is-busy"}`}>
                  {allPassed ? "✓ all 7 checks passed" : "正在重新打开文件测量…"}
                </span>
                <button
                  type="button"
                  className="cr-btn-sm"
                  disabled={running}
                  onClick={() => {
                    setPassedCount(0);
                    setRunning(true);
                  }}
                >
                  {running ? "测量中" : "再测一次"}
                </button>
              </div>
            </div>

            <div className="cr-vrules">
              {RULES.map((r, i) => (
                <div key={r.title} className="cr-vrule">
                  <span className="mono cr-vrule__no">0{i + 1}</span>
                  <div>
                    <strong>{r.title}</strong>
                    <p>
                      <InlineText text={r.desc} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cr-verify__right">
            <div
              className="cr-vtabs"
              role="tablist"
              aria-label="成片验收视图"
              onKeyDown={onTabKeyDown}
            >
              {TABS.map((tab) => {
                const active = view === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`vd-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`vd-panel-${tab.id}`}
                    tabIndex={active ? 0 : -1}
                    className={active ? "is-on" : ""}
                    onClick={() => setView(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {view === "report" ? (
              <div id="vd-panel-report" role="tabpanel" aria-labelledby="vd-tab-report">
                <figure className="cr-vfigure">
                  <img
                    src="./brand/short.webp"
                    alt="make short 写在成片旁边的对照图：左侧原片与保留区间，右侧竖屏成片，底部保留与剪掉色条和测量值"
                    width={1600}
                    height={1000}
                    loading="lazy"
                  />
                  <figcaption>
                    黄色块是保留下来的片段，深色块是剪掉的停顿与口头语。每次 <code>make short</code>{" "}
                    都会自动生成这张对照图。
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div
                className="cr-veditor"
                id="vd-panel-editor"
                role="tabpanel"
                aria-labelledby="vd-tab-editor"
              >
                <figure className="cr-vfigure">
                  <img
                    src="./brand/review.jpg"
                    alt="浏览器里的 review 编辑器：左侧文字稿、中间竖屏预览、右侧面板与底部波形时间线"
                    width={1800}
                    height={1125}
                    loading="lazy"
                  />
                </figure>
                <ul className="cr-editor-points">
                  <li>
                    <strong>划掉一个词</strong>
                    <span>画面就在那个位置剪掉，时间线立刻重排。</span>
                  </li>
                  <li>
                    <strong>Make it 直接导出</strong>
                    <span>不调用智能体、不花 token，导出后同样过 7 项检查。</span>
                  </li>
                </ul>
                <div className="cr-editor-cmd mono">
                  <span className="cr-editor-cmd__text">$ ffmpeg-skill review talk.mp4</span>
                  <div className="cr-editor-cmd__actions">
                    <CopyButton text="ffmpeg-skill review talk.mp4" label="复制" />
                    <a href="#/docs/review">了解详情</a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
