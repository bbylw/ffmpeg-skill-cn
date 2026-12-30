import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { CopyButton } from "../../components/CodeBlock";
import { Icon } from "../../components/Icons";

const CLIENTS = [
  "Claude Code",
  "Cursor",
  "Codex",
  "Gemini CLI",
  "Copilot",
  "OpenCode",
  "Muse Code",
];

/* Segments in a 13.0s source clip. Cut segments are pauses / filler words removed by make short. */
interface Seg {
  start: number;
  end: number;
  cut?: boolean;
  label?: string;
}

const SEGMENTS: Seg[] = [
  { start: 0, end: 2.0, label: "开场" },
  { start: 2.0, end: 3.4, cut: true, label: "停顿" },
  { start: 3.4, end: 5.2, label: "正文" },
  { start: 5.2, end: 6.1, cut: true, label: "呃…" },
  { start: 6.1, end: 8.5, label: "观点" },
  { start: 8.5, end: 10.3, cut: true, label: "气口" },
  { start: 10.3, end: 13.0, label: "收尾" },
];

const KEEP_SEGS = SEGMENTS.filter((s) => !s.cut);
const KEEP_TOTAL = KEEP_SEGS.reduce((acc, s) => acc + (s.end - s.start), 0); // 8.8s mapped to 5.6s preview
const OUTPUT_DURATION = 5.6;
const SOURCE_DURATION = 13.0;

function formatTimecode(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  const frames = Math.floor((s % 1) * 24);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

/* Map 0..1 video progress to source position (0..13) skipping cut segments */
function progressToSourceTime(p: number): number {
  let target = p * KEEP_TOTAL;
  for (const seg of KEEP_SEGS) {
    const len = seg.end - seg.start;
    if (target <= len) return seg.start + target;
    target -= len;
  }
  return SOURCE_DURATION;
}

export function StudioHero({ onSection }: { onSection: (id: string) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const playheadRef = useRef<HTMLDivElement | null>(null);
  const tcRef = useRef<HTMLSpanElement | null>(null);
  const outTcRef = useRef<HTMLSpanElement | null>(null);
  const scrubberRef = useRef<HTMLInputElement | null>(null);

  const [playing, setPlaying] = useState(true);
  const [safeArea, setSafeArea] = useState(false);
  const [editedView, setEditedView] = useState(false); // false = 原始素材(13s, 剪掉停顿); true = 成片(5.6s 紧凑)
  const [dragging, setDragging] = useState(false);
  const dragModeRef = useRef(false);
  const lastSeekAtRef = useRef(0);

  // Waveform bars precomputed deterministically
  const waveBars = useMemo(() => {
    return Array.from({ length: 96 }, (_, i) => {
      const sec = (i / 96) * SOURCE_DURATION;
      const inCut = SEGMENTS.some((s) => s.cut && sec >= s.start && sec < s.end);
      if (inCut) return 0.08;
      const a = Math.abs(Math.sin(i * 1.7) * 0.55 + Math.cos(i * 0.63) * 0.45);
      return 0.22 + a * 0.78;
    });
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      if (
        v &&
        v.duration &&
        !dragModeRef.current &&
        performance.now() - lastSeekAtRef.current > 120
      ) {
        const vp = (v.currentTime % v.duration) / v.duration || 0;
        // In edited view, playhead sweeps 0..OUTPUT_DURATION evenly.
        // In source view, playhead sweeps kept segments and jumps across cut segments.
        const posSec = editedView ? vp * OUTPUT_DURATION : progressToSourceTime(vp);
        if (playheadRef.current) {
          playheadRef.current.style.left = `${(vp * 100).toFixed(3)}%`;
        }
        if (tcRef.current) tcRef.current.textContent = formatTimecode(v.currentTime);
        if (scrubberRef.current) scrubberRef.current.value = String(Math.round(vp * 1000));
        if (outTcRef.current) outTcRef.current.textContent = formatTimecode(posSec);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [editedView]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      const v = videoRef.current;
      if (!el || !v) return;
      const overlay = el.querySelector<HTMLElement>(".cr-playhead-layer") ?? el;
      const rect = overlay.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      let posInMode: number;
      if (editedView) {
        posInMode = ratio * OUTPUT_DURATION;
        if (outTcRef.current) outTcRef.current.textContent = formatTimecode(posInMode);
      } else {
        posInMode = ratio * SOURCE_DURATION;
        if (outTcRef.current) outTcRef.current.textContent = formatTimecode(posInMode);
      }
      lastSeekAtRef.current = performance.now();
      if (playheadRef.current) playheadRef.current.style.left = `${ratio * 100}%`;

      // Convert clicked position to corresponding source-video progress
      let vp = ratio;
      if (!editedView) {
        let keptBefore = 0;
        for (const seg of KEEP_SEGS) {
          if (posInMode >= seg.end) keptBefore += seg.end - seg.start;
          else if (posInMode >= seg.start) {
            keptBefore += posInMode - seg.start;
            break;
          } else break;
        }
        vp = keptBefore / KEEP_TOTAL;
      }
      if (v.duration) v.currentTime = vp * v.duration;
      if (tcRef.current) tcRef.current.textContent = formatTimecode(v.currentTime);
    },
    [editedView],
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragModeRef.current = true;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragModeRef.current) seekFromClientX(e.clientX);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragModeRef.current) {
      dragModeRef.current = false;
      lastSeekAtRef.current = performance.now();
      setDragging(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const totalSpan = editedView ? OUTPUT_DURATION : SOURCE_DURATION;
  const ticks = editedView ? [0, 1.4, 2.8, 4.2, 5.6] : [0, 3, 6, 9, 13];

  return (
    <section className="cr-hero" id="top">
      <div className="cr-hero__aurora" aria-hidden="true" />
      <div className="wrap cr-hero__wrap">
        <div className="cr-hero__top">
          <div className="cr-hero__copy" data-reveal>
            <div className="cr-clapper">
              <span className="cr-clapper__tag mono">SCENE 01 · TAKE 05</span>
              <span className="cr-clapper__sep" aria-hidden="true" />
              <span className="mono cr-clapper__ver">v5.6.6 · 本地 FFmpeg 引擎</span>
            </div>

            <h1 className="cr-hero__title">
              <span className="cr-nowrap">说一句要改什么，</span>
              <br />
              <span className="cr-nowrap">
                <span className="cr-cut-underline">一条命令</span>剪完。
              </span>
            </h1>

            <p className="cr-hero__lede">
              让 Claude Code、Cursor、Codex
              这类智能体真正会剪视频：剪切、竖屏、字幕、响度、配乐，任意多条要求写进一条命令，
              <strong>画面只编码一次</strong>；写完的成片还会重新打开测量——做没做好，它自己先说。
            </p>

            <div className="cr-install">
              <span className="mono cr-install__prompt">$</span>
              <code>npx ffmpeg-skill setup</code>
              <CopyButton text="npx ffmpeg-skill setup" label="复制命令" />
            </div>

            <div className="cr-hero__actions">
              <a className="cr-btn cr-btn--primary" href="#/docs/getting-started">
                快速开始
              </a>
              <button
                type="button"
                className="cr-btn cr-btn--ghost"
                onClick={() => onSection("say")}
              >
                看看它能做什么
              </button>
            </div>

            <p className="cr-hero__clients">
              <span className="mono">装进</span>
              {CLIENTS.map((c) => (
                <span key={c} className="cr-client-chip">
                  {c}
                </span>
              ))}
            </p>
          </div>

          <div className="cr-monitor-wrap" data-reveal>
            <div className="cr-monitor">
              <div className="cr-monitor__bar">
                <div className="cr-monitor__status">
                  <span className={`cr-rec-dot ${playing ? "is-live" : ""}`} aria-hidden="true" />
                  <span className="mono">{playing ? "PLAYING" : "PAUSED"}</span>
                  <span className="cr-monitor__label">PGM · 成片预览</span>
                </div>
                <div className="cr-monitor__bar-right">
                  <span className="mono cr-monitor__spec">1080×1920 · LUFS -14.1</span>
                  <button
                    type="button"
                    className={`cr-hud-btn mono ${safeArea ? "is-on" : ""}`}
                    onClick={() => setSafeArea((s) => !s)}
                    aria-pressed={safeArea}
                    title="显示人脸跟踪安全框与三分法参考线"
                  >
                    安全框
                  </button>
                </div>
              </div>

              <div className="cr-monitor__screen">
                <video
                  ref={videoRef}
                  src="./media/hero.mp4"
                  poster="./media/hero.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="港口夜色示例画面：玻璃框依次映出剪辑前后的效果"
                />
                <div className="cr-monitor__vignette" aria-hidden="true" />
                <span className="cr-monitor__corner cr-monitor__corner--tl" aria-hidden="true" />
                <span className="cr-monitor__corner cr-monitor__corner--tr" aria-hidden="true" />
                <span className="cr-monitor__corner cr-monitor__corner--bl" aria-hidden="true" />
                <span className="cr-monitor__corner cr-monitor__corner--br" aria-hidden="true" />

                <div className="cr-monitor__tc mono">
                  TC <span ref={tcRef}>00:00:00</span>
                </div>

                {safeArea && (
                  <div className="cr-safearea" aria-hidden="true">
                    <span className="cr-safearea__thirds" />
                    <span className="cr-safearea__face">FACE TRACK · 28/28</span>
                  </div>
                )}
              </div>

              <div className="cr-monitor__foot">
                <button
                  type="button"
                  className="cr-play-btn"
                  onClick={togglePlay}
                  aria-label={playing ? "暂停预览视频" : "播放预览视频"}
                >
                  <Icon name={playing ? "pause" : "play"} size={14} />
                </button>
                <input
                  className="cr-scrubber"
                  type="range"
                  min={0}
                  max={1000}
                  defaultValue={0}
                  aria-label="视频播放进度"
                  onChange={(e) => {
                    const v = videoRef.current;
                    if (v && v.duration) {
                      v.currentTime = (Number(e.target.value) / 1000) * v.duration;
                      e.currentTarget.value = String(
                        Math.round((v.currentTime / v.duration) * 1000),
                      );
                    }
                  }}
                  ref={scrubberRef}
                />
                <span className="mono cr-monitor__dur">05.6s</span>
              </div>
            </div>

            <div className="cr-monitor__float mono">
              <Icon name="check" size={13} />
              成片已重新打开测量 · 7/7 通过
            </div>
          </div>
        </div>

        {/* Multi-track timeline deck */}
        <div className="cr-timeline" data-reveal>
          <div className="cr-timeline__bar">
            <div className="cr-timeline__modes" role="group" aria-label="时间线视图切换">
              <button
                type="button"
                className={!editedView ? "is-on" : ""}
                onClick={() => setEditedView(false)}
                aria-pressed={!editedView}
              >
                剪辑前 · 13.0s 素材
              </button>
              <button
                type="button"
                className={editedView ? "is-on" : ""}
                onClick={() => setEditedView(true)}
                aria-pressed={editedView}
              >
                剪辑后 · 5.6s 成片
              </button>
            </div>

            <div className="cr-timeline__tc mono">
              <span className="cr-tc-label">CURSOR</span>
              <span ref={outTcRef}>00:00:00</span>
            </div>

            <ul className="cr-timeline__legend">
              <li>
                <i className="lg-keep" />
                保留片段
              </li>
              <li>
                <i className="lg-cut" />
                剪掉停顿
              </li>
              <li>
                <i className="lg-cap" />
                字幕轨
              </li>
            </ul>
          </div>

          <div
            ref={trackRef}
            className={`cr-tracks ${dragging ? "is-dragging" : ""}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            role="slider"
            aria-label="时间线播放头位置（可拖动）"
            aria-valuemin={0}
            aria-valuemax={totalSpan}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              const v = videoRef.current;
              if (!v || !v.duration) return;
              v.currentTime = Math.max(
                0,
                Math.min(v.duration, v.currentTime + (e.key === "ArrowRight" ? 0.3 : -0.3)),
              );
            }}
          >
            <div className="cr-track-row cr-track-ruler">
              <span className="cr-track-name mono">TC</span>
              <div className="cr-track-lane cr-ruler-lane">
                {ticks.map((t, i) => (
                  <span
                    key={t}
                    className="cr-ruler-tick mono"
                    style={{
                      left: `${(t / totalSpan) * 100}%`,
                      transform: i === ticks.length - 1 ? "translateX(-100%)" : undefined,
                    }}
                  >
                    {t.toFixed(1)}s
                  </span>
                ))}
              </div>
            </div>

            <div className="cr-track-row">
              <span className="cr-track-name mono">V1</span>
              <div className="cr-track-lane">
                {SEGMENTS.map((seg) => {
                  const width = seg.cut
                    ? editedView
                      ? 0
                      : ((seg.end - seg.start) / SOURCE_DURATION) * 100
                    : editedView
                      ? ((seg.end - seg.start) / KEEP_TOTAL) * 100
                      : ((seg.end - seg.start) / SOURCE_DURATION) * 100;
                  return (
                    <div
                      key={seg.start}
                      className={`cr-vclip ${seg.cut ? "is-cut" : "is-keep"}`}
                      style={{ width: `${width}%` }}
                      title={seg.cut ? `${seg.label}（已剪掉）` : `${seg.label}（保留）`}
                    >
                      {seg.cut ? (
                        <span className="mono cr-vclip__cutlabel">剪掉</span>
                      ) : (
                        <div className="cr-vclip__thumbs" aria-hidden="true" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="cr-track-row">
              <span className="cr-track-name mono">A1</span>
              <div className="cr-track-lane">
                <div className={`cr-wave ${editedView ? "is-edited" : ""}`} aria-hidden="true">
                  {waveBars.map((h, i) => {
                    const srcSec = (i / waveBars.length) * SOURCE_DURATION;
                    const isCut = SEGMENTS.some(
                      (s) => s.cut && srcSec >= s.start && srcSec < s.end,
                    );
                    if (editedView && isCut) return null;
                    return (
                      <i
                        key={i}
                        className={isCut ? "is-flat" : ""}
                        style={{
                          height: `${Math.max(8, (editedView && isCut ? 0.12 : h) * 100)}%`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="cr-track-row cr-track-caprow">
              <span className="cr-track-name mono">T1</span>
              <div className="cr-track-lane">
                {(editedView
                  ? [
                      { s: 0.2, e: 1.7, t: "切掉停顿" },
                      { s: 1.8, e: 3.5, t: "做成竖屏" },
                      { s: 3.7, e: 5.4, t: "加上字幕" },
                    ]
                  : [
                      { s: 0.3, e: 1.9, t: "切掉停顿" },
                      { s: 3.5, e: 5.1, t: "做成竖屏" },
                      { s: 6.3, e: 8.4, t: "加上字幕" },
                      { s: 10.5, e: 12.7, t: "响度 -14 LUFS" },
                    ]
                ).map((c) => (
                  <span
                    key={c.t}
                    className="cr-capblock"
                    style={{
                      left: `${(c.s / totalSpan) * 100}%`,
                      width: `${((c.e - c.s) / totalSpan) * 100}%`,
                    }}
                  >
                    {c.t}
                  </span>
                ))}
              </div>
            </div>

            <div className="cr-playhead-layer" aria-hidden="true">
              <div className="cr-playhead" ref={playheadRef}>
                <span className="cr-playhead__handle" />
                <span className="cr-playhead__line" />
              </div>
            </div>
          </div>

          <div className="cr-timeline__stats">
            <div className="cr-tstat">
              <strong>42</strong>
              <span>个命令各司其职</span>
            </div>
            <div className="cr-tstat">
              <strong>1</strong>
              <span>次编码完成所有要求</span>
            </div>
            <div className="cr-tstat">
              <strong>7</strong>
              <span>项检查写完就测</span>
            </div>
            <div className="cr-tstat">
              <strong>0</strong>
              <span>账号、密钥与云端依赖</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
