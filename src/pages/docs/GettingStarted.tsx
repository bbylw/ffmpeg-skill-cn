import { CodeBlock, Terminal } from "../../components/CodeBlock";

const MCP_JSON = `{"mcpServers": {"ffmpeg-skill": {
  "command": "npx", "args": ["-y", "ffmpeg-skill", "mcp"],
  "env": {"FFMPEG_SKILL_ROOTS": "/Users/me/Movies"}}}}`;

export default function GettingStarted() {
  return (
    <>
      <p>
        ffmpeg-skill 为 AI
        智能体准备了一套完整的视频剪辑能力：你说要改什么，它用一条命令、一次编码完成，并在写完后重新打开成片逐项测量。
        基础编辑在本机用 FFmpeg 完成，不需要账号、API 密钥、Python 或显卡。
      </p>

      <h2 id="install">安装</h2>
      <p>
        运行一次 <code>npx ffmpeg-skill setup</code>。它会把 skill
        放到你电脑上的智能体查找的位置，并在缺少 FFmpeg 时一并装好：
      </p>
      <CodeBlock code="npx ffmpeg-skill setup" filename="bash" />
      <p>
        支持 Claude Code、Cursor、Codex、Gemini CLI、GitHub Copilot、OpenCode 与 Muse
        Code。其他能读取 skill 的智能体，可以用{" "}
        <code>npx ffmpeg-skill setup --dir 它的 skill 文件夹</code> 指定位置。
      </p>
      <p>
        <code>npx</code> 需要 Node.js 18 或更新版本；装好后的独立程序做基础编辑不需要
        Node.js。基础编辑需要 FFmpeg 与 ffprobe 6.1 或更新版本。
      </p>

      <h2 id="first">第一次剪辑</h2>
      <p>装好之后，直接对你的智能体说：</p>
      <blockquote>把 talk.mp4 做成一条 Short，标题是「说出要改什么」。</blockquote>
      <p>智能体只需要调用一次：</p>
      <Terminal
        lines={[
          { kind: "cmd", text: 'ffmpeg-skill make short talk.mp4 --title "说出要改什么"' },
          { kind: "out", text: "talk_short.mp4" },
          { kind: "ok", text: "1080×1920, 5.6 s, all 7 checks passed" },
          { kind: "ok", text: "took out 7.4 of 13.0 s: 5 ums and the pauses" },
          { kind: "ok", text: "face in the frame in 28 of 28 looks" },
          { kind: "ok", text: "2 captions from whisper small" },
          { kind: "ok", text: "loudness -14.1 LUFS" },
          { kind: "out", text: "before and after: talk_short.png" },
        ]}
      />
      <p>
        它听了哪里没人说话，把说话人留在竖屏画面里，把每个词按说出的时间写成字幕，把响度设成各平台播放的标准，最后再测量一遍写出的文件。
        每次 <code>make short</code> 都会在成片旁边留下那张前后对照图。
      </p>

      <h2 id="speech">按说话内容生成字幕？装一次语音模型</h2>
      <p>要按说话内容生成字幕、去掉「嗯」「呃」这类口头语，需要先选好由谁来听，只需一次：</p>
      <CodeBlock code="npx ffmpeg-skill setup speech" filename="bash" />
      <p>
        它会下载 Whisper small（约 250 MB），在本机运行，不需要 Python。也可以换成
        whisper.cpp、faster-whisper 或 Parakeet，只需一项设置，详见{" "}
        <a href="#/docs/listeners">语音与监听器</a>。其他功能不装它也能用。
      </p>

      <h2 id="mcp">没有终端界面的应用：当作 MCP 服务器</h2>
      <p>
        只暴露四个工具（<code>edit</code>、<code>make_short</code>、<code>look</code>、
        <code>tool</code>），整份工具清单不到 1,000 tokens。<code>FFMPEG_SKILL_ROOTS</code>{" "}
        指定它可以读写的文件夹，不写则不限。
      </p>
      <CodeBlock code={MCP_JSON} filename="mcp.json" />

      <h2 id="safety">安全与隐私</h2>
      <div className="callout callout--warn">
        <p>
          <strong>打开来源不明的媒体前，请先隔离运行环境</strong>，包括只用 <code>ffprobe</code>{" "}
          读取信息时。用更新到最新的
          FFmpeg，以非特权用户运行，断网、不携带凭据，输入只读挂载，输出到单独的空目录，并限制
          CPU、内存与磁盘。本工具不会替你创建沙箱，隔离之后也无法完全约束一个有漏洞的解码器。
        </p>
      </div>
      <p>
        内置的剪辑、人脸跟踪与语音识别都在本机处理，程序不发送用量遥测。安装与模型下载需要联网；外部引擎、监听器与渲染项目会以你的权限运行各自的代码，使用前请确认来源。
        更多边界控制见 <a href="#/docs/settings">环境变量</a>。
      </p>
    </>
  );
}
