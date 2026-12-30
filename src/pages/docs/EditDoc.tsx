import type { ReactNode } from "react";
import { CodeBlock, Terminal } from "../../components/CodeBlock";

const ROWS: [string, ReactNode][] = [
  [
    "截取一段，或者去掉一段",
    <>
      <code>--from 0:10 --to 0:40</code> · <code>--last 5</code> ·{" "}
      <code>--only 0:05-0:09,1:00-1:04</code> · <code>--cut 12-15</code>
    </>,
  ],
  [
    "多段素材拼成一条",
    <>
      <code>edit a.mp4 b.mp4@5-12 -o out.mp4</code>，加 <code>--crossfade 1</code>{" "}
      让每段融进下一段；照片也可以：<code>a.jpg@0-3 b.jpg@0-3</code>
    </>,
  ],
  [
    "换画幅，跟随人脸",
    <>
      <code>--frame 9:16</code> · <code>1:1</code> · <code>4:5</code>
      （多人时跟占据画面最多的那张脸）；完整画面用 <code>--bars</code> 或 <code>--fit blur</code>
      ；不跟脸而是跟指定位置：
      <code>--focus left</code> · <code>350,360</code>；从第 4 秒起换别的位置：
      <code>--bars --focus right@4</code> · <code>all@4-6</code>
    </>,
  ],
  [
    "适配某个平台",
    <>
      <code>--for tiktok</code> · <code>reels</code> · <code>shorts</code> · <code>x</code> ·{" "}
      <code>linkedin</code> · <code>youtube</code>
    </>,
  ],
  [
    "字幕与文字",
    <>
      <code>--captions subs.srt</code> · <code>--captions auto</code> ·{" "}
      <code>--title &quot;…&quot;</code> · <code>--text &quot;ANNA@1-4&quot;</code> ·{" "}
      <code>--logo logo.png</code> · 字幕另存为文件或字幕轨：<code>--captions-to out.srt</code>（或{" "}
      <code>track</code>）
    </>,
  ],
  [
    "绿幕抠像",
    <>
      <code>--behind harbour.mp4</code>，或者一张照片
    </>,
  ],
  [
    "换声音",
    <>
      <code>--lufs -14</code> · <code>--clean</code>（去电流声与底噪） ·{" "}
      <code>--music song.mp3</code> · <code>--audio new.wav</code> · <code>--gain 6</code> ·{" "}
      <code>--sound-delay 0.2</code> · <code>--mute</code>
    </>,
  ],
  [
    "去停顿、去口头语、变速、淡入淡出",
    <>
      <code>--no-pauses</code> · <code>--no-ums</code> · <code>--trim</code>（只剪首尾静音） ·{" "}
      <code>--speed 2</code> · <code>--fade 1</code>
    </>,
  ],
  [
    "调整光线",
    <>
      <code>--brightness +10%</code> · <code>--contrast +10%</code> · <code>--saturation -20%</code>{" "}
      · <code>--grayscale</code>
    </>,
  ],
  [
    "章节与标签",
    <>
      <code>--chapters &quot;0:00 开场, 0:20 正片&quot;</code> · <code>--tag artist=Anna</code> ·{" "}
      <code>--no-tags</code>
    </>,
  ],
  [
    "压小文件",
    <>
      <code>--max-mb 10</code> · <code>--smaller</code> · <code>--size 720p</code>
    </>,
  ],
  [
    "输出别的形态",
    <>
      <code>-o clip.gif</code> · <code>-o sound.mp3</code> · <code>-o frame.jpg --at 4</code> ·{" "}
      <code>-o talk.srt</code>（说出的话）
    </>,
  ],
];

export default function EditDoc() {
  return (
    <>
      <p>
        <code>edit</code>{" "}
        是日常剪辑的主力：任意多条要求在一条命令里，按任意顺序，画面只编码一次，不管提了多少条。
        输出文件的扩展名决定做出什么：mp4、mov、mkv、webm、gif、jpg、png、mp3、m4a、wav，或者
        srt、vtt、txt（说了什么）。
      </p>

      <CodeBlock
        filename="bash"
        code={`ffmpeg-skill edit talk.mp4 -o out.mp4 --from 0:15 --to 0:25 \\
  --frame 9:16 --captions auto --logo logo.png --lufs -14`}
      />

      <h2 id="wishes">常用要求对照表</h2>
      <div className="table-wrap">
        <table className="data-table data-table--kv">
          <thead>
            <tr>
              <th>你想要</th>
              <th>加上</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, code]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        完整开关见 <code>ffmpeg-skill edit --help</code>。
      </p>

      <h2 id="answer">它怎么回答</h2>
      <Terminal
        lines={[
          {
            kind: "cmd",
            text: "ffmpeg-skill edit talk.mp4 -o out.mp4 --from 0:15 --to 0:25 --frame 9:16 --captions auto --lufs -14",
          },
          { kind: "out", text: "out.mp4" },
          { kind: "ok", text: "1080×1920, 10.0 s, all 7 checks passed" },
          { kind: "ok", text: "face in the frame in 28 of 28 looks" },
          { kind: "ok", text: "2 captions from whisper small" },
          { kind: "ok", text: "loudness -14.1 LUFS" },
        ]}
      />
      <p>
        第一行是文件，接着是尺寸、时长、检查结果与做过的事。带 <code>!</code> 或{" "}
        <code>warning</code> 的行是写给你看的，请转告给用户。已存在的文件只有加{" "}
        <code>--overwrite</code> 才会被替换，源文件永远不动。
      </p>

      <h2 id="interview">单机位双人访谈</h2>
      <p>
        用已确认的人物位置与发言时间表（或已保存的说话人分离结果）在两个人之间切换镜头，先预览再渲染：
      </p>
      <CodeBlock
        filename="bash"
        code={`ffmpeg-skill edit interview.mp4 --frame 9:16 --speaker-plan turns.json --dry-run --json -o preview.mp4
ffmpeg-skill edit interview.mp4 --frame 9:16 --speaker-plan turns.json \\
  --captions words.srt --caption-clock source --captions-to out.srt -o out.mp4`}
      />
      <p>
        <code>turns.json</code> 里写清每个人的位置与发言区间，例如{" "}
        <code>{`{"clock":"source","speakers":{"A":"left","B":"right"},"turns":[{"start":0,"end":2,"speaker_id":"A"},{"start":2,"end":4,"speaker_id":"B"}]}`}</code>
        。未被映射、重叠或低置信度的语音默认回到宽画面，可以用 <code>--focus all@1-2</code>{" "}
        覆盖；只靠人脸跟踪并不能判断谁在说话。多人字幕按多段原始素材拼接后的时间编写时，使用{" "}
        <code>--caption-clock source</code>，<code>--json</code> 里的 <code>caption_reports</code>{" "}
        会列出被丢弃或缩短的字幕。
      </p>

      <h2 id="others">交给单点工具</h2>
      <p>
        有些事更适合单独的工具，例如模糊一块区域、变速曲线、叠小窗、防抖、检查平台规则、拼网格、检测黑边：
      </p>
      <CodeBlock
        filename="bash"
        code={`ffmpeg-skill redact IN -o OUT --x 300 --y 400 --width 120 --height 40
ffmpeg-skill speedramp IN -o OUT --speed 0.5 --start 4 --end 6
ffmpeg-skill overlay SCREEN -o OUT --video FACE --position bottom-right --scale-percent 25
ffmpeg-skill stabilize IN -o OUT
ffmpeg-skill check IN --platform youtube
ffmpeg-skill grid A B C -o OUT --cols 2 --rows 2
ffmpeg-skill cropdetect IN`}
      />
      <p>
        全部 42 个命令见 <a href="#/docs/tools">工具参考</a>。
      </p>
    </>
  );
}
