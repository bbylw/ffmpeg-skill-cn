import { useState } from "react";
import { BENCH_ROWS, SPEED_ROWS } from "../../lib/data";

export function BenchBoard() {
  const [showAllSpeed, setShowAllSpeed] = useState(false);
  const [raw, oldSkill, newSkill] = BENCH_ROWS;
  const lanes = [
    {
      label: raw.name,
      tag: "FFmpeg",
      right: raw.right,
      rightNum: raw.rightNum,
      tokens: raw.tokens,
      tokensNum: raw.tokensNum,
      time: raw.time,
      sec: raw.secondsNum,
      calls: raw.calls,
      callsNum: raw.callsNum,
      cls: "lane-muted",
    },
    {
      label: oldSkill.name,
      tag: "4.40",
      right: oldSkill.right,
      rightNum: oldSkill.rightNum,
      tokens: oldSkill.tokens,
      tokensNum: oldSkill.tokensNum,
      time: oldSkill.time,
      sec: oldSkill.secondsNum,
      calls: oldSkill.calls,
      callsNum: oldSkill.callsNum,
      cls: "lane-amber",
    },
    {
      label: newSkill.name,
      tag: "当前代",
      right: newSkill.right,
      rightNum: newSkill.rightNum,
      tokens: newSkill.tokens,
      tokensNum: newSkill.tokensNum,
      time: newSkill.time,
      sec: newSkill.secondsNum,
      calls: newSkill.calls,
      callsNum: newSkill.callsNum,
      cls: "lane-go",
    },
  ];

  const visibleSpeed = showAllSpeed ? SPEED_ROWS : SPEED_ROWS.slice(0, 6);

  return (
    <section className="cr-section cr-section--bench" id="numbers">
      <div className="wrap">
        <div className="cr-section-head" data-reveal>
          <div className="cr-eyebrow-row">
            <span className="cr-eyebrow-idx mono">05</span>
            <span className="cr-eyebrow mono">MEASURED, NOT CLAIMED</span>
          </div>
          <div className="cr-section-head__grid">
            <h2 className="cr-h2">
              又对、又快、<em>又省。</em>
            </h2>
            <p className="cr-lede">
              智能体当然可以自己手写 FFmpeg。同样的 24
              个日常请求、三种做法各做三遍、同一个便宜的小模型——<strong>成片被实际测量</strong>
              ，自述不算数。
            </p>
          </div>
        </div>

        <div className="cr-bench" data-reveal>
          <div className="cr-bench__runners">
            <div className="cr-bench__legend mono">
              {lanes.map((l) => (
                <span key={l.label} className={`cr-lane-key ${l.cls}`}>
                  <i />
                  {l.label}
                </span>
              ))}
            </div>

            <div className="cr-bench__metrics">
              <div className="cr-bmetric">
                <div className="cr-bmetric__head">
                  <span>任务正确完成数（共 72 次）</span>
                  <strong className="mono cr-hl-green">72 / 72 全对</strong>
                </div>
                {lanes.map((l) => (
                  <div key={l.label} className="cr-bbar-row">
                    <span className="cr-bbar-name">{l.label}</span>
                    <div className={`cr-bbar ${l.cls}`}>
                      <i style={{ width: `${(l.rightNum / 72) * 100}%` }} />
                    </div>
                    <span className="mono cr-bbar-val">{l.right}</span>
                  </div>
                ))}
              </div>

              <div className="cr-bmetric">
                <div className="cr-bmetric__head">
                  <span>智能体写出的 Tokens 总量</span>
                  <strong className="mono cr-hl-green">少 69%</strong>
                </div>
                {lanes.map((l) => (
                  <div key={l.label} className="cr-bbar-row">
                    <span className="cr-bbar-name">{l.label}</span>
                    <div className={`cr-bbar ${l.cls}`}>
                      <i style={{ width: `${(l.tokensNum / 25000) * 100}%` }} />
                    </div>
                    <span className="mono cr-bbar-val">{l.tokens}</span>
                  </div>
                ))}
              </div>

              <div className="cr-bmetric">
                <div className="cr-bmetric__head">
                  <span>24 个任务连续完成总用时</span>
                  <strong className="mono cr-hl-green">快 36%</strong>
                </div>
                {lanes.map((l) => (
                  <div key={l.label} className="cr-bbar-row">
                    <span className="cr-bbar-name">{l.label}</span>
                    <div className={`cr-bbar ${l.cls}`}>
                      <i style={{ width: `${(l.sec / 340) * 100}%` }} />
                    </div>
                    <span className="mono cr-bbar-val">{l.time}</span>
                  </div>
                ))}
              </div>

              <div className="cr-bmetric">
                <div className="cr-bmetric__head">
                  <span>命令调用总次数</span>
                  <strong className="mono cr-hl-green">少 31%</strong>
                </div>
                {lanes.map((l) => (
                  <div key={l.label} className="cr-bbar-row">
                    <span className="cr-bbar-name">{l.label}</span>
                    <div className={`cr-bbar ${l.cls}`}>
                      <i style={{ width: `${(l.callsNum / 54) * 100}%` }} />
                    </div>
                    <span className="mono cr-bbar-val">{l.calls} 次</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cr-bench__speed">
            <div className="cr-speed__head">
              <h3>比 4.40 快多少？</h3>
              <span className="mono">同一素材 · 中位数</span>
            </div>

            <ul className="cr-speed-list">
              {visibleSpeed.map((r) => {
                const timesNum = parseFloat(r.times);
                return (
                  <li key={r.job} className="cr-speed-row">
                    <div className="cr-speed-row__top">
                      <strong>{r.job}</strong>
                      <span className="mono cr-speed-badge">{r.times}</span>
                    </div>
                    <div className="cr-speed-bars">
                      <span className="cr-sbar cr-sbar--old" style={{ width: "100%" }} />
                      <span
                        className="cr-sbar cr-sbar--new"
                        style={{ width: `${Math.max(8, Math.min(95, 100 / timesNum))}%` }}
                      />
                    </div>
                    <div className="cr-speed-row__meta mono">
                      <span>4.40: {r.v440}</span>
                      <span className="cr-hl-green">5.5: {r.v55}</span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              className="cr-speed-toggle mono"
              aria-expanded={showAllSpeed}
              onClick={() => setShowAllSpeed((open) => !open)}
            >
              {showAllSpeed ? "收起至精选 6 项" : `展开全部 ${SPEED_ROWS.length} 项`}
            </button>
          </div>
        </div>

        <p className="cr-bench-foot" data-reveal>
          24 个请求连续完成平均值，三种做法同一台机器同时跑（2026-12-23）。长片纯编码段耗时由 FFmpeg
          本身决定。{" "}
          <a href="#/docs/benchmarks" className="cr-inline-link">
            看完整基准方法与数据
          </a>
        </p>
      </div>
    </section>
  );
}
