import { CodeBlock, Terminal } from "../../components/CodeBlock";

export default function MakeShortDoc() {
  return (
    <>
      <p>
        <code>make short</code>{" "}
        把一段讲话变成可以直接发布的竖屏成片：去掉停顿与口头语，人脸始终留在画面里，把每个词按说出的时间写成字幕，把响度设成平台标准，最后逐项检查成片。
      </p>

      <CodeBlock
        filename="bash"
        code={`ffmpeg-skill make short talk.mp4 --for shorts --title "说出要改什么"`}
      />
      <p>
        <code>--for</code> 可以是 <code>shorts</code>（YouTube）、<code>reels</code>（Instagram）、
        <code>tiktok</code>、<code>x</code> 或 <code>linkedin</code>，它决定画幅与响度。
      </p>

      <h2 id="too-long">太长？先列句子，让你来挑</h2>
      <p>
        如果去掉停顿后仍超过时长上限，它不会写任何文件，而是按编号列出句子，由智能体或你挑出值得保留的：
      </p>
      <Terminal
        lines={[
          { kind: "cmd", text: "ffmpeg-skill make short talk.mp4 --max-seconds 8" },
          { kind: "out", text: "1 (1.7 s) Hey, hello there." },
          { kind: "out", text: "2 (1.6 s) Well, good morning." },
          { kind: "out", text: "3 (1.5 s) Hope you're having a good day." },
          {
            kind: "out",
            text: "4 (3.2 s) Artificial intelligence is changing how we work with video.",
          },
          { kind: "out", text: "5 (2.7 s) Today, we'll look at three practical examples." },
          {
            kind: "out",
            text: "6 (5.4 s) The first thing that matters is looking closely at your footage.",
          },
          {
            kind: "out",
            text: "without its pauses this is 20.7 s and may be 8 s: name the sentences to keep",
          },
          { kind: "out", text: "ffmpeg-skill make short talk.mp4 --keep NUMBERS" },
        ]}
      />
      <p>
        挑好之后用 <code>--keep 2,5-7</code> 再调用一次。也可以用 <code>--only 1:00-3:00</code>{" "}
        只取某一段，或用 <code>--take-out &quot;you know&quot;</code> 去掉某个口头禅。
      </p>

      <h2 id="options">常用选项</h2>
      <div className="table-wrap">
        <table className="data-table data-table--kv">
          <thead>
            <tr>
              <th>选项</th>
              <th>作用</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>--keep 2,5-7</code>
              </th>
              <td>保留指定编号的句子，其余去掉</td>
            </tr>
            <tr>
              <th scope="row">
                <code>--only 1:00-3:00</code>
              </th>
              <td>只处理这一段原始素材</td>
            </tr>
            <tr>
              <th scope="row">
                <code>--take-out &quot;you know&quot;</code>
              </th>
              <td>去掉指定口头禅</td>
            </tr>
            <tr>
              <th scope="row">
                <code>--fix HEARD=RIGHT</code>
              </th>
              <td>纠正听错的词</td>
            </tr>
            <tr>
              <th scope="row">
                <code>--max-seconds 45</code>
              </th>
              <td>成片时长上限</td>
            </tr>
            <tr>
              <th scope="row">
                <code>--who left</code>
              </th>
              <td>两人对话时以左边的人为主</td>
            </tr>
            <tr>
              <th scope="row">
                <code>--page</code>
              </th>
              <td>额外生成一个 HTML 审阅页，别人可以在浏览器里改，再把修改作为一行文字发回给你</td>
            </tr>
            <tr>
              <th scope="row">
                <code>--json</code>
              </th>
              <td>
                输出 JSON 结果，包含检查项与 <code>page_media</code> 信息
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="speech">字幕与口头语需要语音模型</h2>
      <p>字幕来自说话内容本身，使用说话人实际使用的语言。这需要一个本机语音模型，装一次即可：</p>
      <CodeBlock code="npx ffmpeg-skill setup speech" filename="bash" />
      <p>
        它会下载 Whisper small（约 250 MB）。没有它也能出片，并会告诉你缺了什么。想换成
        whisper.cpp、faster-whisper 或 Parakeet，见 <a href="#/docs/listeners">语音与监听器</a>。
      </p>

      <h2 id="page">审阅页与分享</h2>
      <p>
        加 <code>--page --json</code> 会生成一个 HTML 审阅页。分享前请检查结果里的{" "}
        <code>page_media.embedded</code>：为 <code>true</code> 时，页面里嵌着
        <strong>整段源片</strong>
        的预览，包括剪掉的片段。源片超过 300 秒或预览生成失败时，播放需要原始文件（见{" "}
        <code>page_media.required_source</code>
        ），保持相同的相对目录结构即可。成片始终单独保存，只分享成片是更稳妥的做法。
      </p>
    </>
  );
}
