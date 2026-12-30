export function ReviewSection() {
  return (
    <section className="section section--review" id="review">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">07 / 自己动手</p>
          <h2 className="section-title">或者，亲手来剪。</h2>
          <p className="section-lede">
            不放心让智能体全权处理？
            <code className="inline-code">ffmpeg-skill review talk.mp4</code>{" "}
            会在本机浏览器里打开编辑器，所有修改即时可见，成片自己导出。
          </p>
        </div>

        <div className="review">
          <figure className="review__shot glass" data-reveal>
            <img
              src="./brand/review.jpg"
              alt="浏览器里的 review 编辑器：左侧是带时间码的文字稿，中间是竖屏画面预览，右侧是字幕、标题、停顿、取景与响度面板，底部是带波形的时间线"
              loading="lazy"
              width={1800}
              height={1125}
            />
          </figure>

          <div className="review__side" data-reveal>
            <ul className="review__list">
              <li>
                <strong>划掉一个词</strong>
                <span>画面就在那个词的位置剪掉，时间线立刻重排。</span>
              </li>
              <li>
                <strong>拖动取景框、打标题、选颜色</strong>
                <span>字幕、标题、停顿、取景、响度都在右侧面板里改，所见即所得。</span>
              </li>
              <li>
                <strong>Make it 直接导出</strong>
                <span>不需要智能体，不花 token；导出的文件同样会逐项检查。</span>
              </li>
            </ul>

            <div className="notice">
              <p>
                分享 <code>make short --page --json</code> 生成的审阅页之前，先检查{" "}
                <code>page_media.embedded</code>：预览里可能包含<strong>整段源片</strong>
                ，包括剪掉的片段。源片超过 300
                秒或预览生成失败时，播放需要原始文件；成片始终单独保存。
              </p>
            </div>

            <a className="text-link" href="#/docs/review">
              了解 review 与审阅页
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
