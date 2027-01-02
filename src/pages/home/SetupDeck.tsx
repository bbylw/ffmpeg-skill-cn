import { CodeBlock, CopyButton } from "../../components/CodeBlock";
import { InlineText } from "../../components/InlineText";
import { DOC_PAGES } from "../../lib/site";

const MCP_JSON = `{"mcpServers": {"ffmpeg-skill": {
  "command": "npx", "args": ["-y", "ffmpeg-skill", "mcp"],
  "env": {"FFMPEG_SKILL_ROOTS": "/Users/me/Movies"}}}}`;

const STEPS = [
  {
    no: "01",
    title: "装好 skill 与 FFmpeg",
    desc: "自动放进 Claude Code、Cursor、Codex、Gemini CLI、Copilot、OpenCode、Muse Code 查找的位置；本机缺 FFmpeg 时一并装好。无需 Python、显卡或账号。",
    code: "npx ffmpeg-skill setup",
  },
  {
    no: "02",
    title: "要字幕，再装语音模型",
    desc: "需要逐词字幕或去口头语时安装内置 Whisper small（250 MB）；也可外接 whisper.cpp、faster-whisper 或 Parakeet。",
    code: "npx ffmpeg-skill setup speech",
  },
  {
    no: "03",
    title: "直接对智能体说话",
    desc: "「把 talk.mp4 做成一条 Short，标题是『说出要改什么』」。智能体调用一次命令，把实测结果转述给你。",
    code: 'ffmpeg-skill make short talk.mp4 --title "说出要改什么"',
  },
];

export function SetupDeck() {
  return (
    <section className="cr-section cr-section--setup" id="start">
      <div className="wrap">
        <div className="cr-section-head" data-reveal>
          <div className="cr-eyebrow-row">
            <span className="cr-eyebrow-idx mono">07</span>
            <span className="cr-eyebrow mono">SETUP · ONE LINE TO START</span>
          </div>
          <div className="cr-section-head__grid">
            <h2 className="cr-h2">
              一行开始，<em>剩下的交给它</em>。
            </h2>
            <p className="cr-lede">
              装好后剪辑完全在本机完成：无需账号、无需 API 密钥，离线也能剪（基础编辑只需 FFmpeg 与
              ffprobe 6.1 或更新版本）。
            </p>
          </div>
        </div>

        <div className="cr-setup" data-reveal>
          <div className="cr-setup__steps">
            {STEPS.map((s) => (
              <div key={s.no} className="cr-setup-step">
                <div className="cr-setup-step__no mono">{s.no}</div>
                <div className="cr-setup-step__body">
                  <h3>{s.title}</h3>
                  <p>
                    <InlineText text={s.desc} />
                  </p>
                  <div className="cr-cmdline cr-cmdline--sm">
                    <code>{s.code}</code>
                    <CopyButton text={s.code} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cr-setup__side">
            <div className="cr-mcp-box">
              <div className="cr-mcp-box__head">
                <h3>没有终端界面的应用？当作 MCP 服务器</h3>
                <span className="mono">&lt; 1,000 tokens</span>
              </div>
              <p>
                只暴露 <code>edit</code>、<code>make_short</code>、<code>look</code>、
                <code>tool</code> 四个工具，<code>FFMPEG_SKILL_ROOTS</code> 指定可读写目录。
              </p>
              <CodeBlock code={MCP_JSON} filename="mcp.json" />
            </div>

            <div className="cr-safety-box">
              <span className="mono cr-safety-box__tag">SAFETY · 安全边界</span>
              <p>
                <strong>打开来源不明的媒体前请先隔离运行环境</strong>
                （包括只读取媒体信息）：使用最新
                FFmpeg、断网、不携带凭据、输入只读、输出到独立空目录。本工具不会替你创建沙箱。
              </p>
              <p className="cr-safety-sub">
                内置剪辑、人脸跟踪与语音识别均在本机处理，不发送遥测；安装与模型下载需联网。
              </p>
            </div>
          </div>
        </div>

        <div className="cr-docs-cta" data-reveal>
          <div className="cr-docs-cta__text">
            <span className="mono cr-eyebrow">DOCUMENTATION · 完整文档</span>
            <h3>想把每个开关吃透？{DOC_PAGES.length} 篇手册已备好。</h3>
            <p>从快速开始、edit 全开关表、make short 到环境变量边界、基准方法与 4.x 升级说明。</p>
          </div>
          <div className="cr-docs-cta__actions">
            <a className="cr-btn cr-btn--primary" href="#/docs/getting-started">
              快速开始
            </a>
            <a className="cr-btn cr-btn--ghost" href="#/docs/edit">
              edit 命令对照表
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
