import { BENCH_ROWS, SPEED_ROWS } from "../../lib/data";

export default function BenchmarksDoc() {
  return (
    <>
      <p>
        智能体当然可以自己写 FFmpeg
        命令。问题在于：要写对、要快、要省。为了不靠感觉下结论，上游做了两组测量，所有结果都以实际写出的文件为准，智能体自己的汇报不算数。
      </p>

      <h2 id="three-ways">三种做法，24 个日常请求</h2>
      <p>
        同样的 24
        个日常请求，三种做法各做三遍，使用同一个便宜的小模型。评分方式是对生成的文件进行测量（尺寸、时长、响度、画面等），而不是看智能体说了什么。
      </p>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>做法</th>
              <th>正确</th>
              <th>写出的 tokens</th>
              <th>用时</th>
              <th>命令数</th>
            </tr>
          </thead>
          <tbody>
            {BENCH_ROWS.map((row) => (
              <tr key={row.name} className={row.highlight ? "is-best" : undefined}>
                <th scope="row">{row.name}</th>
                <td>{row.right}</td>
                <td>{row.tokens}</td>
                <td>{row.time}</td>
                <td>{row.calls}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        数据来自 2026-12-23 的一次连续测试：24
        个请求一个接一个做完，三种做法在同一台机器上同时运行，取三轮平均。这些请求在 5.0
        之前就已存在，编写 5.0 时作者知道它们的内容，所以这不是盲测。完整任务与评分方式见上游的{" "}
        <code>benchmarks/three_ways.py</code> 与 <code>benchmarks/results/2026-12-23.json</code>。
      </p>

      <h2 id="speed">同一件事，5.5 比 4.40 快多少</h2>
      <p>
        同一批任务、同样的素材，用三个版本各跑一遍：四核处理器，三轮取中位数。65
        秒讲话（1920×1080），第一行取其 8 秒（2560×1440），短片取 5 秒（640×360）。
      </p>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>任务</th>
              <th>4.40</th>
              <th>5.0</th>
              <th className="is-best">5.5</th>
              <th className="is-best">相对 4.40</th>
            </tr>
          </thead>
          <tbody>
            {SPEED_ROWS.map((row) => (
              <tr key={row.job}>
                <th scope="row">{row.job}</th>
                <td>{row.v440}</td>
                <td>{row.v50}</td>
                <td className="is-best">{row.v55}</td>
                <td className="is-best">{row.times}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        长片的编码时间 5.0 与 5.5 几乎一样——那部分干活的是 FFmpeg
        本身。真正缩短的是它周围的一切，以及调用的次数。当一个智能体想修改「上一次剪辑」时，它会被引导到那条一次做完所有事的命令上。
      </p>
      <p>
        给已经剪好的成片换个标题、或在字幕里改一个词，只会重新编码发生变化的那几秒：6 秒而不是 24
        秒。可以用 <code>benchmarks/speed.py</code> 自己测一遍。
      </p>
    </>
  );
}
