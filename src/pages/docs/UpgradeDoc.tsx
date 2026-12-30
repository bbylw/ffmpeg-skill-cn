import { CodeBlock } from "../../components/CodeBlock";

const ROWS: [string, string, string][] = [
  ["运行环境", "Python 3.10 与 FFmpeg", "只需要 FFmpeg"],
  ["五条要求的请求", "五个工具，或者一个项目文件", "一条 edit，一次编码"],
  ["智能体先读的内容", "15,475 个字符", "6,719 个字符"],
  ["审阅页", "展示成片并收集意见", "能直接改片、直接导出的编辑器"],
  ["竖屏取景", "画面中间，或你给的位置", "跟随人脸"],
  ["语音字幕", "需要自己装识别引擎", "setup speech 一次装好"],
];

export default function UpgradeDoc() {
  return (
    <>
      <p>
        5.x 用 Rust 重写，把 4.x 的 41 个 Python
        工具全部搬了过来，每个工具的模式都保留；同时把日常剪辑收拢成 <code>edit</code>、
        <code>make short</code> 与 <code>review</code> 三个命令，智能体需要读的内容也大幅变短。
      </p>

      <h2 id="compare">4.x 与 5.0</h2>
      <div className="table-wrap">
        <table className="data-table data-table--kv">
          <thead>
            <tr>
              <th>对比项</th>
              <th>4.x</th>
              <th>5.0</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([item, old, now]) => (
              <tr key={item}>
                <th scope="row">{item}</th>
                <td>{old}</td>
                <td className="is-best">{now}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="tools">41 个工具还在，名字不变</h2>
      <p>原先的脚本调用现在直接变成同名命令，参数也基本对应：</p>
      <CodeBlock
        filename="bash"
        code={`# 4.x
python3 scripts/cut.py in.mp4 --start 5

# 5.x
ffmpeg-skill cut in.mp4 --start 5`}
      />
      <p>
        每个选项的增减与改名，上游在 <code>docs/changes-5.0.md</code> 里逐条列出；5.6
        新增的双人访谈切换、本地多机位素材工作流等，见 <code>docs/changes-5.6.md</code>。运行{" "}
        <code>ffmpeg-skill contract --json</code> 可以看到当前版本提供哪些能力，其中也包括来自 19
        个专项 skill 的操作。
      </p>

      <h2 id="new">5.6 带来的新东西</h2>
      <ul>
        <li>
          <strong>单机位双人访谈</strong>
          ：按人物位置与发言时间表（或已保存的说话人分离结果）切换镜头，先预览再渲染，见{" "}
          <a href="#/docs/edit">edit 文档</a>。
        </li>
        <li>
          <strong>本地多机位素材工作流</strong>
          ：把多次录制的开场与回答放在一起比较、排序、对齐标题，用 <code>
            video-editing/takes
          </code>{" "}
          在本地完成。
        </li>
        <li>
          <strong>专项操作</strong>：镜头匹配、音频参考匹配、字幕排版、OTIO 交换与交付检查等，来自
          19 个专项 skill，但不需要单独检出那些仓库。
        </li>
      </ul>

      <h2 id="install">升级</h2>
      <p>
        4.x 的 Python 依赖已经全部去掉，只需要 FFmpeg 与 ffprobe 6.1
        或更新版本。重新运行一次安装命令即可：
      </p>
      <CodeBlock code="npx ffmpeg-skill setup" filename="bash" />
      <p>
        卸载时可以先预览会删除什么：<code>ffmpeg-skill setup --uninstall --dry-run --json</code>
        。完整变更记录见上游的 <code>CHANGELOG.md</code>。
      </p>
    </>
  );
}
