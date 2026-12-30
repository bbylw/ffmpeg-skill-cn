import { TOOLS } from "../../lib/data";

export default function ToolsDoc() {
  return (
    <>
      <p>
        日常剪辑用 <code>edit</code>、<code>make short</code> 与 <code>review</code> 就够了。下面这
        42 个命令是留给「某件事必须分毫不差」的场合：每个只做一件事，需要时逐个点名。
      </p>
      <p>
        运行 <code>ffmpeg-skill</code> 可以列出全部命令，<code>ffmpeg-skill 名字 --help</code>{" "}
        会说明它接受哪些选项。其中 41 个是 4.x 就有的单点工具，<code>render</code>{" "}
        用来把整份剪辑写进一个项目文件后渲染。
      </p>

      <div className="table-wrap">
        <table className="data-table tools-table">
          <thead>
            <tr>
              <th>命令</th>
              <th>类别</th>
              <th>做什么</th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map((tool) => (
              <tr key={tool.name}>
                <th scope="row">
                  <code>{tool.name}</code>
                </th>
                <td>
                  <span className="tool__cat">{tool.cat}</span>
                </td>
                <td>{tool.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="examples">几个常见用法</h2>
      <pre className="code__pre code__pre--standalone">
        <code>{`ffmpeg-skill redact IN -o OUT --x 300 --y 400 --width 120 --height 40   # 模糊一块区域
ffmpeg-skill speedramp IN -o OUT --speed 0.5 --start 4 --end 6            # 只让这一段变慢
ffmpeg-skill overlay SCREEN -o OUT --video FACE --position bottom-right --scale-percent 25
ffmpeg-skill stabilize IN -o OUT                                           # 防抖
ffmpeg-skill check IN --platform youtube                                   # 是否符合平台规则
ffmpeg-skill grid A B C -o OUT --cols 2 --rows 2                           # 多画面拼一张
ffmpeg-skill cropdetect IN                                                 # 找出黑边`}</code>
      </pre>

      <div className="callout">
        <p>
          只测不改：<code>ffmpeg-skill check IN</code> 只测量尺寸、时长与响度，不写任何文件；配合{" "}
          <code>FFMPEG_SKILL_READ_ONLY=1</code>，<code>probe</code>、<code>check</code> 与{" "}
          <code>cropdetect</code> 会完全不写文件。
        </p>
      </div>
    </>
  );
}
