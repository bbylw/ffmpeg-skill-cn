import { CodeBlock } from "../../components/CodeBlock";

export default function ReviewDoc() {
  return (
    <>
      <p>
        <code>review</code>{" "}
        让你在浏览器里亲手剪：划掉文字稿里的一个词，画面就在那里剪掉；拖动取景框、打标题、选颜色、调响度，所见即所得。编辑器在本机运行，不需要联网。
      </p>

      <CodeBlock filename="bash" code="ffmpeg-skill review talk.mp4" />

      <h2 id="editor">编辑器里能做什么</h2>
      <ul>
        <li>
          <strong>按词剪</strong>
          ：左侧是带时间码的文字稿，划掉一个词，时间线立刻重排；也可以整段保留或删除。
        </li>
        <li>
          <strong>画面与字幕</strong>
          ：中间是实时预览，字幕的字体、颜色、位置都能直接拖；右侧面板改标题、字幕样式、停顿、口头语、取景方式与响度。
        </li>
        <li>
          <strong>时间线</strong>：底部是缩略图与波形，黄色描边是保留下来的片段。
        </li>
        <li>
          <strong>Make it</strong>：直接导出成片，不需要智能体，也不消耗 token。
        </li>
        <li>
          <strong>Copy for AI</strong>：把你在编辑器里做的修改整理成一段文字，贴回给智能体继续处理。
        </li>
      </ul>

      <h2 id="page">审阅页：把修改权交给别人</h2>
      <p>
        <code>make short --page --json</code> 会生成一个自包含的 HTML
        页面，别人打开后可以在里面改片，并把修改作为一行文字发回。 分享之前请先确认两件事：
      </p>
      <ul>
        <li>
          <strong>预览可能包含整段源片。</strong>检查 <code>--json</code> 结果里的{" "}
          <code>page_media.embedded</code>：为 <code>true</code>{" "}
          时，页面里嵌着整个源视频的预览，包括被剪掉的场景。
        </li>
        <li>
          <strong>超过 300 秒或预览失败时需要原始文件。</strong>此时播放依赖{" "}
          <code>page_media.required_source</code>{" "}
          指向的原文件，需要保持相同的相对目录结构；绝对路径只在那台机器上有效。
        </li>
      </ul>
      <p>
        即使页面里没有视频，也可能泄露文字稿、本地路径与剪辑决定。只想让对方看到通过审核的成片时，请只发送导出的成片文件。
      </p>

      <div className="callout">
        <p>
          查看 <code>page_media</code> 的完整字段与含义，可在生成审阅页时加上 <code>--json</code>
          ；上游的隐私说明列出了页面可能包含的全部信息。
        </p>
      </div>

      <h2 id="more">相关命令</h2>
      <ul>
        <li>
          <code>ffmpeg-skill look talk.mp4 --strip</code>
          ：把整段视频压成一张图，并标出画面发生变化的时刻，适合先摸清长视频。
        </li>
        <li>
          <code>ffmpeg-skill caption talk.mp4 --split 4</code>
          ：把字幕任务按静音切成四份，分给多个智能体并行处理，再用 <code>--merge</code> 合并。
        </li>
        <li>
          <code>ffmpeg-skill check out.mp4 --platform youtube</code>：导出后再确认是否符合平台规则。
        </li>
      </ul>
    </>
  );
}
