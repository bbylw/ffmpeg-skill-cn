import { CopyButton } from "../../components/CodeBlock";
import { Icon } from "../../components/Icons";

const STATS = [
  { value: "42", label: "个命令，各司其职" },
  { value: "1", label: "次编码完成所有要求" },
  { value: "7", label: "项检查，写完就测" },
  { value: "0", label: "账号、密钥与云端依赖" },
];

export function Hero({ onSection }: { onSection: (id: string) => void }) {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid-lines" aria-hidden="true" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__badge" data-reveal>
            <span className="dot" aria-hidden="true" />
            v5.6.6 · 为 AI 智能体准备的视频剪辑工具
          </p>
          <h1 className="hero__title" data-reveal>
            说一句要改什么，
            <br />
            <em>一条命令</em>剪完。
          </h1>
          <p className="hero__lede" data-reveal>
            让 Claude Code、Cursor、Codex
            这类智能体真正会剪视频：剪切、竖屏、字幕、响度、配乐，任意多条要求写进一条命令，画面只编码一次；写完的成片还会重新打开测量——做没做好，它自己先说。
          </p>

          <div className="hero__install" data-reveal>
            <code>npx ffmpeg-skill setup</code>
            <CopyButton text="npx ffmpeg-skill setup" label="复制命令" />
          </div>

          <div className="hero__actions" data-reveal>
            <a className="btn btn--primary" href="#/docs/getting-started">
              快速开始
            </a>
            <button type="button" className="btn btn--ghost" onClick={() => onSection("say")}>
              看看它能做什么
            </button>
          </div>

          <p className="hero__agents" data-reveal>
            装进 Claude Code · Cursor · Codex · Gemini CLI · GitHub Copilot · OpenCode · Muse Code
          </p>
        </div>

        <div className="hero__stage" data-reveal>
          <div className="player">
            <span className="player__laser" aria-hidden="true" />
            <video
              className="player__video"
              src="./media/hero.mp4"
              poster="./media/hero.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="示例画面：港口夜色里，一排玻璃框依次映出剪辑前后的画面"
            />
            <div className="player__hud">
              <span className="player__tag">
                <i aria-hidden="true" />
                make short
              </span>
              <span className="player__meta">1080×1920 · 5.6 s · 7/7 通过</span>
            </div>
          </div>

          <div className="hero__cmd">
            <span className="hero__prompt">$</span>
            <code>ffmpeg-skill make short talk.mp4 --title &quot;说出要改什么&quot;</code>
          </div>

          <div className="hero__float hero__float--a">
            <Icon name="check" size={14} />
            成片已重新打开测量
          </div>
          <div className="hero__float hero__float--b">
            <Icon name="spark" size={14} />
            一次编码，41 个工具待命
          </div>
        </div>
      </div>

      <div className="wrap hero__stats" data-reveal>
        {STATS.map((stat) => (
          <div className="hero__stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
