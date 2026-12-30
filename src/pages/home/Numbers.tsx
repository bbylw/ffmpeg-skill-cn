import { BENCH_ROWS, SPEED_ROWS, type BenchRow } from "../../lib/data";

interface Metric {
  key: string;
  label: string;
  max: number;
  value: (row: BenchRow) => number;
  text: (row: BenchRow) => string;
}

const METRICS: Metric[] = [
  { key: "right", label: "正确", max: 72, value: (row) => row.rightNum, text: (row) => row.right },
  {
    key: "tokens",
    label: "写出的 tokens",
    max: 24666,
    value: (row) => row.tokensNum,
    text: (row) => row.tokens,
  },
  { key: "time", label: "用时", max: 330, value: (row) => row.secondsNum, text: (row) => row.time },
  {
    key: "calls",
    label: "命令数",
    max: 51,
    value: (row) => row.callsNum,
    text: (row) => row.calls,
  },
];

export function Numbers() {
  return (
    <section className="section section--numbers" id="numbers">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">05 / 实测</p>
          <h2 className="section-title">
            又对、又快、
            <br />
            又省。
          </h2>
          <p className="section-lede">
            智能体当然可以自己写 FFmpeg。同样的 24
            个日常请求，三种做法各做三遍，同一个便宜的小模型——成片被实际测量，智能体的自述不算数。
          </p>
        </div>

        <div className="bench">
          {BENCH_ROWS.map((row) => (
            <article
              key={row.name}
              className={`bench__card glass${row.highlight ? " is-best" : ""}`}
              data-reveal
            >
              <header className="bench__head">
                <h3>{row.name}</h3>
                {row.highlight ? <span className="bench__flag">推荐</span> : null}
              </header>
              <p className="bench__big">
                {row.right}
                <span> 正确</span>
              </p>
              {row.highlight ? (
                <p className="bench__delta">对比只用 FFmpeg：tokens 少 69%，用时少 36%</p>
              ) : null}
              <div className="bench__rows">
                {METRICS.slice(1).map((metric) => {
                  const value = metric.value(row);
                  return (
                    <div className="bench__row" key={metric.key}>
                      <span className="bench__label">{metric.label}</span>
                      <span className="bench__value">{metric.text(row)}</span>
                      <span className="bench__bar">
                        <i style={{ width: `${Math.max(6, (value / metric.max) * 100)}%` }} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        <p className="bench__foot" data-reveal>
          24 个请求连续做完的平均值；三种做法在同一台机器上同时运行（2026-12-23）。这些请求早于 5.0
          就已存在，编写 5.0 时作者知道它们的内容，所以不是盲测。{" "}
          <a className="text-link" href="#/docs/benchmarks">
            看完整方法与数据
          </a>
        </p>

        <div className="speed" data-reveal>
          <h3 className="speed__title">同一段素材、同一件事，比 4.40 快多少？</h3>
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
                {SPEED_ROWS.slice(0, 6).map((row) => (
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
          <p className="speed__foot">
            65 秒讲话（1920×1080），第一行取其 8 秒（2560×1440），短片取 5
            秒（640×360）；四核处理器，三轮取中位数。长片的编码时间 5.0 与 5.5 一样——那部分干活的是
            FFmpeg 本身。
          </p>
        </div>
      </div>
    </section>
  );
}
