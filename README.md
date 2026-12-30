<p align="center">
  <img src="public/media/hero.jpg" width="960" alt="ffmpeg-skill：港口夜色里，一排玻璃框依次映出剪辑前后的画面。">
</p>

<h1 align="center">让你的 AI 智能体剪辑视频</h1>

<p align="center">
  你说要改什么，一条命令、一次编码就完成，并检查生成的文件。<br>
  <sub>基础编辑使用本机 FFmpeg · 无需账号和 API 密钥</sub>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/ffmpeg-skill"><img src="https://img.shields.io/npm/v/ffmpeg-skill?color=07111C&labelColor=07111C&label=npm" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/ffmpeg-skill"><img src="https://img.shields.io/npm/dm/ffmpeg-skill?color=07111C&labelColor=07111C" alt="npm downloads per month"></a>
  <a href="https://github.com/kajisho5/ffmpeg-skill/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-07111C?labelColor=07111C" alt="MIT license"></a>
</p>

`npx` 需要 Node.js 18 或更高版本。独立程序的基础编辑无需 Node.js。
**打开来源不明的媒体前，请先[隔离运行环境](https://github.com/kajisho5/ffmpeg-skill/blob/main/SECURITY.md#untrusted-uploads)，包括只读取媒体信息时。**
本工具不会自动创建沙箱。使用外部引擎、渲染项目或云端代理前，请阅读[隐私说明](https://github.com/kajisho5/ffmpeg-skill/blob/main/PRIVACY.md)。

```bash
npx ffmpeg-skill setup
```

这条命令会把 skill 放到你电脑上的智能体（Claude Code、Cursor、Codex、Gemini CLI、GitHub Copilot、OpenCode、Muse Code）查找的位置；如果没有 FFmpeg，也会一并安装。然后直接告诉你的智能体：

> 把 talk.mp4 做成一条 Short，标题是「说出要改什么」。

智能体只需要调用一次：

```bash
ffmpeg-skill make short talk.mp4 --title "说出要改什么"
```

<p><img src="public/brand/short.webp" alt="与视频一起生成的图片。之前：1280×720 的横屏画面，13.0 秒，保留的部分被标出。之后：1080×1920 竖屏视频中的两个瞬间，5.6 秒，正在说的词以黄色显示。"></p>

## 三个命令

### `edit`：说出要改什么

任意多条要求在一条调用里，按任意顺序。不管有多少条，画面只编码一次。

```bash
ffmpeg-skill edit talk.mp4 -o out.mp4 --from 0:15 --to 0:25 \
  --frame 9:16 --captions auto --logo logo.png --lufs -14
```

| 你想要                                           | 加上                                                                                                                                                                               |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 截取一段，或者去掉一段                           | `--from 0:10 --to 0:40` · `--last 5` · `--only 0:05-0:09,1:00-1:04` · `--cut 12-15`                                                                                                |
| 多段素材拼成一条                                 | `edit a.mp4 b.mp4@5-12 -o out.mp4`，加 `--crossfade 1` 让每段融进下一段                                                                                                            |
| 换画幅，跟随人脸（多人时跟占据画面最多的那张脸） | `--frame 9:16` · `1:1` · `4:5`，完整画面用 `--bars` 或 `--fit blur`；不跟脸而是跟指定位置：`--focus left` · `350,360`；从第 4 秒起换别的位置：`--bars --focus right@4` · `all@4-6` |
| 适配某个平台                                     | `--for tiktok` · `reels` · `shorts` · `x` · `linkedin` · `youtube`                                                                                                                 |
| 字幕与文字                                       | `--captions subs.srt` · `--captions auto` · `--title "…"` · `--text "ANNA@1-4"` · `--logo logo.png`                                                                                |
| 绿幕抠像                                         | `--behind harbour.mp4`，或者一张照片                                                                                                                                               |
| 换声音                                           | `--lufs -14` · `--clean`（去电流声与底噪） · `--music song.mp3` · `--audio new.wav` · `--gain 6` · `--sound-delay 0.2` · `--mute`                                                  |
| 去停顿、去口头语、变速、淡入淡出                 | `--no-pauses` · `--no-ums` · `--trim`（只剪首尾静音） · `--speed 2` · `--fade 1`                                                                                                   |
| 调整光线                                         | `--brightness +10%` · `--contrast +10%` · `--saturation -20%` · `--grayscale`                                                                                                      |
| 章节与标签                                       | `--chapters "0:00 开场, 0:20 正片"` · `--tag artist=Anna` · `--no-tags`                                                                                                            |
| 压小文件                                         | `--max-mb 10` · `--smaller` · `--size 720p`                                                                                                                                        |
| 输出别的形态                                     | `-o clip.gif` · `-o sound.mp3` · `-o frame.jpg --at 4` · `-o talk.srt`（说出的话）                                                                                                 |

`ffmpeg-skill edit --help` 里有全部开关。

想在长视频里找东西，`ffmpeg-skill look talk.mp4 --strip` 会把整段视频压成一张图，并标出画面发生变化的时刻。

### `make short`：一段讲话变成成片

太长，放不下？它不写任何文件，而是按编号列出句子，由你的智能体挑出值得保留的：

```
$ ffmpeg-skill make short talk.mp4 --max-seconds 8
1 (1.7 s) Hey, hello there.
2 (1.6 s) Well, good morning.
3 (1.5 s) Hope you're having a good day.
4 (3.2 s) Artificial intelligence is changing how we work with video.
5 (2.7 s) Today, we'll look at three practical examples.
6 (5.4 s) The first thing that matters is looking closely at your footage.
without its pauses this is 20.7 s and may be 8 s: name the sentences to keep
ffmpeg-skill make short talk.mp4 --keep NUMBERS
```

字幕来自说话内容本身，使用说话人实际使用的语言。这需要本机有一个语音模型，装一次即可：`ffmpeg-skill setup speech`（250 MB）。没有它也能出片，并会告诉你缺了什么。想换成 whisper.cpp、faster-whisper 或 Parakeet？[一项设置](https://github.com/kajisho5/ffmpeg-skill/blob/main/docs/listeners.md)就能接入。

### `review`：亲手剪，或者拥有最后的决定权

```bash
ffmpeg-skill review talk.mp4
```

<p><img src="public/brand/review.jpg" alt="浏览器里的编辑器：左侧是带时间码的文字稿，中间是竖屏画面与字幕，右侧是字幕、标题、停顿、取景与响度面板，底部是带波形的时间线。"></p>

它在你的浏览器里打开。划掉一个词，画面就在那里剪掉；打标题、拖取景框、选颜色，马上就能看到。**Make it** 直接写出成片，不需要智能体，也不消耗 token。想要审阅副本，给 `make short` 加上 `--page --json`。分享前请检查 `page_media.embedded`：为 `true` 时，HTML 里包含**整段源片**的预览，包括被剪掉的场景。审阅者可以把修改作为一行文字发回。源片超过 300 秒或预览失败时，页面需要 `page_media.required_source` 指向的原始文件，保持相同的相对目录结构即可；绝对路径只在那台机器上有效。成片始终单独保存。页面可能泄露什么，见[隐私说明](https://github.com/kajisho5/ffmpeg-skill/blob/main/PRIVACY.md)。

## 实测，不靠自述

每个写出的文件都会被重新打开并测量：大小与画幅、时长、帧率、声音在不在、响度是否达标、是否超过你给的上限。没做好的地方排在最前面，无法测量的项目会如实报告为「未测量」。已存在的文件只有你加 `--overwrite` 才会被替换，源文件永远不会被改动。

## 为什么不让智能体自己写 FFmpeg？

它可以。代价是这样的：同样的 24 个日常请求，三种做法各做三遍；成片被实际测量，智能体的自述不算数。

|                      | 正确              | 写出的 tokens | 用时           | 命令数 |
| -------------------- | ----------------- | ------------- | -------------- | ------ |
| 只用 FFmpeg          | 72 次中 70 次     | 20,129        | 3 分 32 秒     | 39     |
| ffmpeg-skill 4.40    | 72 次中 67 次     | 24,666        | 5 分 30 秒     | 51     |
| **ffmpeg-skill 5.0** | **72 次全部正确** | **6,157**     | **2 分 16 秒** | **27** |

<sub>24 个请求连续做完的平均值，使用同一个便宜的小模型，三种做法在同一台机器上同时运行（2026-12-23）。这些请求早于 5.0 就已存在，编写 5.0 时作者知道它们的内容。</sub>

### 比 4.x 快多少？

同一批任务、同样的文件，用三个版本各跑一遍：四核处理器，三轮取中位数。65 秒讲话（1920×1080），第一行取其 8 秒（2560×1440），短片取 5 秒（640×360）。

|                              | 4.40               | 5.0            | 5.5                | 相对 4.40 |
| ---------------------------- | ------------------ | -------------- | ------------------ | --------- |
| 整片先看全，再从 4 秒起推近  | 19.7 s（5 次调用） | 6.1 s（3 次）  | **2.1 s（1 次）**  | 9.5×      |
| 剪切、竖屏、字幕、响度一起做 | 90.7 s（3 次）     | 18.6 s（1 次） | **18.3 s（1 次）** | 5.0×      |
| 设定响度                     | 17.7 s             | 5.1 s          | **4.8 s**          | 3.7×      |
| 去掉停顿                     | 45.8 s             | 17.1 s         | **17.3 s**         | 2.6×      |
| 竖屏做 Shorts                | 74.8 s             | 33.0 s         | **31.8 s**         | 2.4×      |
| 取 30 秒，精确到帧           | 27.5 s             | 11.8 s         | **10.9 s**         | 2.5×      |
| 给画面加字幕                 | 59.5 s             | 31.3 s         | **31.8 s**         | 1.9×      |
| 一张图看完整片               | 4.8 s              | 3.0 s          | **3.0 s**          | 1.6×      |
| 让声音更响（短片）           | 0.87 s             | 0.80 s         | **0.43 s**         | 2.0×      |
| 截取一段画面（短片）         | 1.24 s             | 1.11 s         | **0.79 s**         | 1.6×      |

长片的编码时间 5.5 与 5.0 一样——那部分干活的是 FFmpeg 本身。真正缩短的是它周围的一切，以及调用的次数。

给剪好的成片换个标题、或在字幕里改一个词，只会重新编码发生变化的那几段：6 秒而不是 24 秒。

## 里面有什么

一个程序。它自带眼睛（找人脸）、耳朵（听哪里有人说话，有语音模型时还知道说了什么）和文字（只要你的字体里有对应文字，任何文字都能写）。基础编辑需要 FFmpeg 与 ffprobe 6.1 或更新版本。它可以离线运行，不需要 Python 或 GPU。可选的模型、渲染器与第三方项目有各自的依赖要求。

<details>
<summary><b>另外 41 个工具</b>，留给「某件事必须分毫不差」的场合</summary>

`ffmpeg-skill NAME --help` 会说明每个工具能做什么。

|               |                                                                           |
| ------------- | ------------------------------------------------------------------------- |
| `audio`       | 清理人声、铺音乐、调电平，淡入淡出、声像与声道                            |
| `background`  | 纯色或渐变的背景片段，也可以透明                                          |
| `batch`       | 对一个文件夹里的每个文件做同样的步骤；做过的不会再做                      |
| `broll`       | 插播另一段画面再切回来，主线时间线保持不变                                |
| `caption`     | 从 SRT、ASS、文本或语音生成字幕，烧进画面或做成字幕轨；多个智能体可以分工 |
| `check`       | 检查文件是否符合平台或你的规则：时长、画幅、大小、响度                    |
| `color`       | 曝光、对比度、白平衡、曲线、LUT、HDR 转 SDR、修正错误的色彩标签           |
| `crop`        | 保留画面中的一个矩形；也是 fit --rect 的独立命名版                        |
| `cropdetect`  | 找出黑边，以及去掉黑边后的矩形                                            |
| `cut`         | 保留一段或多段，能直拷时就不编码；可按时间、节拍或词来切                  |
| `deinterlace` | 把隔行扫描素材变成逐行                                                    |
| `denoise`     | 减少画面噪点与颗粒                                                        |
| `export`      | 交付文件：平台预设、指定编码，或压到不超过指定大小                        |
| `fit`         | 换尺寸、画幅或时长：裁切、黑边、模糊填充、缩放、旋转                      |
| `freeze`      | 把某一帧定格几秒                                                          |
| `graphics`    | 标题、人名条、章节、倒计时与进度条，绘制并做动画                          |
| `grid`        | 多段画面并排拼进一张图                                                    |
| `insert`      | 把一张静态图片做成片段，带缓慢推近或漂移                                  |
| `join`        | 多段依次拼接，可加转场；尺寸、帧率与声音自动对齐                          |
| `look`        | 用一张图展示整段视频，或其中一段里有什么                                  |
| `loop`        | 把片段重复指定次数或凑到指定时长，可往返播放、无接缝                      |
| `loudness`    | 两遍处理设定响度（EBU R128），也可以只测量                                |
| `metadata`    | 章节、标题、作者等标签；不重新编码                                        |
| `multicam`    | 按声音对齐多个机位，并在它们之间切换                                      |
| `overlay`     | 把 Logo、文字或另一段视频叠到画面上；支持绿幕                             |
| `pad`         | 在片段前后补黑场与静音                                                    |
| `probe`       | 文件是什么：时长、尺寸、帧率、编码、色彩、关键帧                          |
| `proxy`       | 生成一份小体积的工作副本                                                  |
| `redact`      | 对矩形区域做模糊、马赛克或填充                                            |
| `render`      | 把整份剪辑写进一个项目文件后渲染                                          |
| `report`      | 生成一页交付报告：前后对比、响度、检查项、命令                            |
| `reverse`     | 倒放，声音一起倒                                                          |
| `scenes`      | 找出切点、响亮的瞬间、人声与节拍，并推荐高光片段                          |
| `sequence`    | 编号图片合成视频                                                          |
| `silence`     | 去掉静音与口头语，或者只把它们列出来                                      |
| `speedramp`   | 同一片段里用不同的速度                                                    |
| `sphere`      | 从 360° 视频里取一块平面视角                                              |
| `stabilize`   | 让晃动的画面稳定下来                                                      |
| `straighten`  | 把倾斜的画面转正，任意角度                                                |
| `sync`        | 按声音对齐两段录制                                                        |
| `verify`      | 用你自己的素材把工具跑一遍，看哪些通过                                    |
| `waveform`    | 把声音做成动态图：波形或频谱                                              |

</details>

<details>
<summary><b>设置</b>，给整台机器定规矩</summary>

环境变量。一个都不设也能正常使用。

|                                |                                                                                                                                                                                              |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FFMPEG_SKILL_ROOTS`           | 允许读写的文件夹，用 `:` 分隔（Windows 用 `;`）：所有读写都必须落在其中一个里                                                                                                                |
| `FFMPEG_SKILL_READ_ONLY`       | 设为 `1`：`probe`、`check` 与 `cropdetect` 不写任何文件                                                                                                                                      |
| `FFMPEG_SKILL_TIMEOUT`         | 单次 FFmpeg 运行最多可用的秒数，默认 1800；`0` 表示不限                                                                                                                                      |
| `FFMPEG_SKILL_HW`              | 设为 `1`：单点工具用显卡编码，等同 `--hw`                                                                                                                                                    |
| `FFMPEG_SKILL_ENCODE`          | 单点工具如何编码：`codec=h264,quality=18,preset=medium,hw=0`；加上 `locked` 后任何调用都不得另选                                                                                             |
| `FFMPEG_SKILL_EMOJI_ASSETS`    | emoji 图片文件夹（如 `1f389.png`），供 `caption` 与 `graphics` 替代系统 emoji                                                                                                                |
| `FFMPEG_SKILL_CACHE`           | 缓存听到与看到的分析结果的位置；`off` 表示不保留                                                                                                                                             |
| `FFMPEG_SKILL_EXTENSIONS`      | 受信任的 CLI 兼容提供者所在的绝对路径文件夹                                                                                                                                                  |
| `FFMPEG_SKILL_ENGINE`          | CLI 启动兼容提供者时传入的当前二进制路径                                                                                                                                                     |
| `FFMPEG_SKILL_WORKERS`         | 受信任的本地推理 worker 文件夹，每个领域一个可执行文件                                                                                                                                       |
| `FFMPEG_SKILL_MODEL_PYTHON`    | 未配置 worker 文件夹时，运行可选模型包所用的 Python 解释器绝对路径                                                                                                                           |
| `FFMPEG_SKILL_HYPERFRAMES_CLI` | 受信任的 `hyperframes.mjs` 入口绝对路径，用于渲染                                                                                                                                            |
| `FFMPEG_SKILL_MODELS`          | 语音模型存放的位置                                                                                                                                                                           |
| `FFMPEG_SKILL_LISTENER`        | 代替内置模型进行识别的程序命令行，例如 `whisper-cli -m small.bin -ojf -of {out} -l {language:auto} -f {wav}`（[更多](https://github.com/kajisho5/ffmpeg-skill/blob/main/docs/listeners.md)） |
| `FFMPEG_SKILL_USAGE_LOG`       | 设为 `1` 或自定义文件路径：每次运行记一行，可用 `doctor --usage` 统计；不设则不记录                                                                                                          |

</details>

## 从 4.x 过来

|                  | 4.x                        | 5.0                          |
| ---------------- | -------------------------- | ---------------------------- |
| 运行需要         | Python 3.10 与 FFmpeg      | FFmpeg                       |
| 五条要求的请求   | 五个工具，或者一个项目文件 | 一条 `edit`，一次编码        |
| 智能体先读的内容 | 15,475 个字符              | 6,719 个字符                 |
| 审阅页           | 展示成片并收集意见         | 能直接改片、直接导出的编辑器 |
| 竖屏取景         | 画面中间，或你给的位置     | 跟随人脸                     |
| 语音字幕         | 需要自己装识别引擎         | `setup speech`               |

41 个工具仍在，名字不变：`python3 scripts/cut.py in.mp4 --start 5` 现在写作 `ffmpeg-skill cut in.mp4 --start 5`。其他逐项变化见上游的 [docs/changes-5.0.md](https://github.com/kajisho5/ffmpeg-skill/blob/main/docs/changes-5.0.md)。

## 更多

- [skills/ffmpeg-skill/SKILL.md](https://github.com/kajisho5/ffmpeg-skill/blob/main/skills/ffmpeg-skill/SKILL.md)：智能体需要读的全部内容
- [CONTRIBUTING.md](https://github.com/kajisho5/ffmpeg-skill/blob/main/CONTRIBUTING.md) 与 [SECURITY.md](https://github.com/kajisho5/ffmpeg-skill/blob/main/SECURITY.md)
- 背后的方法：Kajiyama, S. (2026). _What Is Verification-Driven Coding? A Discipline for Not Trusting Generation._ Zenodo. [doi.org/10.5281/zenodo.23720216](https://doi.org/10.5281/zenodo.23720216)

如果它为你省下了时间，可以通过 [GitHub Sponsors](https://github.com/sponsors/kajisho5) 支持作者继续维护。

[MIT](https://github.com/kajisho5/ffmpeg-skill/blob/main/LICENSE)。FFmpeg 是独立的程序，有[自己的许可](https://ffmpeg.org/legal.html)；带 x264 或 x265 的构建遵循 GPL。画面里的人物并不存在：片段由 AI 生成。
