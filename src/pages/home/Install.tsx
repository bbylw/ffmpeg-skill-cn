import { CodeBlock, CopyButton } from "../../components/CodeBlock";
import { InlineText } from "../../components/InlineText";

const MCP_JSON = `{"mcpServers": {"ffmpeg-skill": {
  "command": "npx", "args": ["-y", "ffmpeg-skill", "mcp"],
  "env": {"FFMPEG_SKILL_ROOTS": "/Users/me/Movies"}}}}`;

const STEPS = [
  {
    no: "01",
    title: "装好 skill 与 FFmpeg",
    desc: "把 skill 放进 Claude Code、Cursor、Codex、Gemini CLI、GitHub Copilot、OpenCode、Muse Code 查找的位置；机器上没有 FFmpeg 时一并装好。不需要 Python、显卡或账号。",
  },
  {
    no: "02",
    title: "要字幕，再装一次语音模型",
    desc: "需要按说话内容生成字幕、去掉「嗯」「呃」时，运行 `npx ffmpeg-skill setup speech`（Whisper small，250 MB）。也可以换成 whisper.cpp、faster-whisper 或 Parakeet，只需一项设置。",
  },
  {
    no: "03",
    title: "直接对智能体说话",
    desc: "「把 talk.mp4 做成一条 Short，标题是『说出要改什么』」。智能体只调用一次 `ffmpeg-skill make short`，然后把它汇报的测量结果转述给你。",
  },
];

export function Install() {
  return (
    <section className="section section--install" id="start">
      <div className="wrap">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">08 / 开始</p>
          <h2 className="section-title">一行开始。</h2>
          <p className="section-lede">
            装好之后，剪辑完全在本机完成：无需账号，无需 API 密钥，离线也能用（基础编辑只需 FFmpeg
            与 ffprobe 6.1 或更新版本）。
          </p>
        </div>

        <div className="install__pill" data-reveal>
          <span className="install__prompt" aria-hidden="true">
            $
          </span>
          <code>npx ffmpeg-skill setup</code>
          <CopyButton text="npx ffmpeg-skill setup" label="复制" />
        </div>

        <div className="steps">
          {STEPS.map((step) => (
            <article className="step glass" key={step.no} data-reveal>
              <span className="step__no">{step.no}</span>
              <h3>{step.title}</h3>
              <p>
                <InlineText text={step.desc} />
              </p>
            </article>
          ))}
        </div>

        <div className="install__grid">
          <div className="install__mcp" data-reveal>
            <p className="eyebrow">没有终端界面的应用？当作 MCP 服务器用</p>
            <p className="install__mcp-lede">
              只暴露四个工具（<code>edit</code>、<code>make_short</code>、<code>look</code>、
              <code>tool</code>），整份清单不到 1,000 tokens。<code>FFMPEG_SKILL_ROOTS</code>{" "}
              指定它可以读写的文件夹；不写则不限。
            </p>
            <CodeBlock code={MCP_JSON} filename="mcp.json" />
          </div>

          <div className="install__notes" data-reveal>
            <div className="notice notice--warn">
              <p>
                <strong>打开来源不明的媒体前，请先隔离运行环境</strong>
                ，包括只读取媒体信息时。用更新到最新的
                FFmpeg、断网、不携带凭据、输入只读、输出到单独的空目录；本工具不会替你创建沙箱。
              </p>
            </div>
            <div className="notice">
              <p>
                内置的剪辑、人脸跟踪与语音识别都在本机处理，程序不发送用量遥测。安装与模型下载需要联网；外部引擎、监听器与渲染项目会以你的权限运行各自的代码，使用前请先确认来源。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
