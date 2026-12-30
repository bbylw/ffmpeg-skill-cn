import { CodeBlock } from "../../components/CodeBlock";

const PY = `import json, sys
from faster_whisper import WhisperModel

wav, language = sys.argv[1:3]
model = WhisperModel("small", compute_type="int8")
segments, info = model.transcribe(
    wav, language=None if language == "auto" else language, word_timestamps=True
)
words = [
    {"word": w.word, "start": w.start, "end": w.end, "probability": w.probability}
    for s in segments
    for w in s.words
]
print(json.dumps({"language": info.language, "words": words}))`;

export default function ListenersDoc() {
  return (
    <>
      <p>
        ffmpeg-skill 自带一个监听器：运行一次 <code>npx ffmpeg-skill setup speech</code>{" "}
        即可，不需要别的东西。
        如果另一个程序更适合你——语言更多、在你的显卡上更快，或者只是更新——把它的命令行放进{" "}
        <code>FFMPEG_SKILL_LISTENER</code>，<code>edit</code>、<code>make short</code>、
        <code>caption</code> 与 <code>silence</code> 都会用它来听。
      </p>

      <h2 id="placeholders">命令行里的占位符</h2>
      <div className="table-wrap">
        <table className="data-table data-table--kv">
          <thead>
            <tr>
              <th>占位符</th>
              <th>会被替换成</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>{"{wav}"}</code>
              </th>
              <td>声音文件：16 kHz、单声道、16 位</td>
            </tr>
            <tr>
              <th scope="row">
                <code>{"{out}"}</code>
              </th>
              <td>一个不带扩展名的路径，给会自己加后缀的程序</td>
            </tr>
            <tr>
              <th scope="row">
                <code>{"{folder}"}</code>
              </th>
              <td>一个独立的文件夹，给需要输出目录的程序</td>
            </tr>
            <tr>
              <th scope="row">
                <code>{"{language}"}</code>
              </th>
              <td>指定的语言；没有指定时，这个占位符与前一个选项一起被省略</td>
            </tr>
            <tr>
              <th scope="row">
                <code>{"{language:auto}"}</code>
              </th>
              <td>
                指定的语言，未指定时为 <code>auto</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        转写结果会从该文件夹里的 <code>.json</code>、<code>.srt</code> 或 <code>.vtt</code>{" "}
        读取，或者直接从程序的标准输出里读。JSON 可以是
        whisper、whisper.cpp、faster-whisper、parakeet-mlx 的格式，也可以简单到：
      </p>
      <CodeBlock
        filename="transcript.json"
        code={`{"language": "en", "words": [{"word": "Hello", "start": 0.2, "end": 0.6}]}`}
      />

      <h2 id="examples">可以直接用的几行</h2>
      <CodeBlock
        filename="bash"
        code={`# whisper.cpp
export FFMPEG_SKILL_LISTENER='whisper-cli -m ggml-small.bin -ojf -of {out} -l {language:auto} -f {wav}'

# openai-whisper
export FFMPEG_SKILL_LISTENER='whisper {wav} --model small --language {language} --word_timestamps True --output_format json --output_dir {folder}'

# parakeet-mlx（Mac）
export FFMPEG_SKILL_LISTENER='parakeet-mlx {wav} --output-format json --output-dir {folder}'

# 任何包了几行 Python 的识别程序
export FFMPEG_SKILL_LISTENER='python listen.py {wav} {language:auto}'`}
      />
      <p>
        用 faster-whisper 的 <code>listen.py</code> 大约是这样：
      </p>
      <CodeBlock filename="listen.py" code={PY} />

      <h2 id="notes">需要知道的几件事</h2>
      <ul>
        <li>
          无论谁来听，「嗯」在哪里剪掉、句子怎么断、取景框怎么移动都保持一致。大多数程序会把「嗯」合并进相邻的词里并把它拉长到盖住原来的位置；
          ffmpeg-skill 不会切开任何听到的词，所以会要求监听器把每一个「嗯」都标出来。
        </li>
        <li>
          听过的内容会被缓存，同一个文件不会听第二遍。命令行里点名的程序或脚本按文件内容计入缓存：改了它就会重新听。它内部再调用的东西这里看不到——比如按自己的名字加载的模型；改过之后要么在命令行里点名，要么用空的{" "}
          <code>FFMPEG_SKILL_CACHE</code> 重新开始。
        </li>
        <li>
          调用里的 <code>--model NAME</code> 指的是 ffmpeg-skill 自带的模型，会用它来听。
        </li>
        <li>
          已经有的转写不需要监听器：<code>edit --captions talk.srt</code> 直接用字幕文件。
        </li>
        <li>
          <code>FFMPEG_SKILL_LISTENER</code> 是你自己的设置：任何调用都不能改它，MCP
          服务器也不提供这一项。
        </li>
      </ul>
    </>
  );
}
