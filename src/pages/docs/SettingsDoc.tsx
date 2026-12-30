import { SETTINGS } from "../../lib/data";

export default function SettingsDoc() {
  return (
    <>
      <p>
        下面这些环境变量都是可选的，一个都不设也能正常使用。它们用来给整台机器定规矩：能读写哪些文件夹、是否只读、超时多久、缓存放哪、由谁来听。
      </p>

      <div className="table-wrap">
        <table className="data-table data-table--kv">
          <thead>
            <tr>
              <th>变量</th>
              <th>作用</th>
            </tr>
          </thead>
          <tbody>
            {SETTINGS.map((item) => (
              <tr key={item.name}>
                <th scope="row">
                  <code>{item.name}</code>
                </th>
                <td>{item.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="bounds">边界与只读</h2>
      <p>
        <code>FFMPEG_SKILL_ROOTS</code> 用 <code>:</code>（Windows 上为 <code>;</code>
        ）分隔多个文件夹： 所有读写的文件在解析符号链接后都必须落在其中一个里，否则会在 FFmpeg
        启动之前就被拒绝。系统临时目录始终允许；你在字幕里指定的字体不做检查。
      </p>
      <p>
        <code>FFMPEG_SKILL_READ_ONLY=1</code> 时，<code>probe</code>、<code>check</code> 与{" "}
        <code>cropdetect</code> 不写任何文件。这两项设置适合在隔离环境里作为额外的限制使用。
      </p>

      <h2 id="cache">缓存放在哪</h2>
      <p>分析缓存可能包含带时间戳的词、人脸位置、切点与编码过的视频片段。默认位置随系统不同：</p>
      <div className="table-wrap">
        <table className="data-table data-table--kv">
          <thead>
            <tr>
              <th>系统</th>
              <th>默认缓存目录</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Linux</th>
              <td>
                <code>~/.cache/ffmpeg-skill/senses</code> 或{" "}
                <code>$XDG_CACHE_HOME/ffmpeg-skill/senses</code>
              </td>
            </tr>
            <tr>
              <th scope="row">macOS</th>
              <td>
                <code>~/Library/Caches/ffmpeg-skill/senses</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Windows</th>
              <td>
                <code>%LOCALAPPDATA%\ffmpeg-skill\senses</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <code>FFMPEG_SKILL_CACHE</code> 可以直接指定一个专用的私有目录，设为 <code>off</code>{" "}
        则之后的调用不再写入持久缓存；<code>make short --no-cache</code>{" "}
        只对当次调用生效。清理会在使用过程中进行：超过 30 天的分析条目、超过 7 天或 1 GiB
        的视频片段会被删除。没有后台清理服务。
      </p>

      <h2 id="usage">用量记录（默认关闭）</h2>
      <p>
        只有设置 <code>FFMPEG_SKILL_USAGE_LOG=1</code>
        （或指定一个文件路径）时，每次运行才会追加一行记录：命令名与版本、是否完成、失败类型、给出的选项名、耗时与
        FFmpeg
        主版本。它不会记录选项的值、路径、文件名、文本、素材里的任何内容，也不会记录时间或你与机器的名字。
        用 <code>ffmpeg-skill doctor --usage</code> 可以统计，方便贴进 issue。
      </p>

      <div className="callout">
        <p>
          <code>FFMPEG_SKILL_LISTENER</code> 是你自己的设置：任何调用都改不了它，MCP
          服务器也不提供这一项。它的写法与占位符见 <a href="#/docs/listeners">语音与监听器</a>。
        </p>
      </div>
    </>
  );
}
