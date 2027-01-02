export interface Example {
  id: string;
  quote: string;
  command: string;
  note: string;
  image: string;
  tag: string;
}

export const EXAMPLES: Example[] = [
  {
    id: "short",
    tag: "make short",
    quote: "切掉停顿，做成竖屏，加上字幕。",
    command: 'ffmpeg-skill make short talk.mp4 --title "说出要改什么"',
    note: "去掉 7.4 秒里的停顿与 5 个口头语，人脸全程留在竖屏里，逐词字幕跟着声音亮起，响度定在 -14 LUFS。",
    image: "./brand/example-1.jpg",
  },
  {
    id: "behind",
    tag: "edit --behind",
    quote: "把她放到港口前面。",
    command: "ffmpeg-skill edit talk.mp4 -o out.mp4 --behind harbour.mp4 --frame 9:16",
    note: "绿幕直接换成另一段视频或一张照片，边缘干净，一次编码完成。",
    image: "./brand/example-2.jpg",
  },
  {
    id: "colour",
    tag: "edit --contrast",
    quote: "画面发灰，给它点颜色。",
    command: "ffmpeg-skill edit talk.mp4 -o out.mp4 --contrast +12% --saturation +18%",
    note: "曝光、对比度、白平衡、饱和度都能单独调；也可以整套换 LUT，或者把 HDR 转成 SDR。",
    image: "./brand/example-3.jpg",
  },
  {
    id: "boat",
    tag: "edit 多段拼接",
    quote: "把这几段剪成一条，就叫《船》。",
    command: 'ffmpeg-skill edit a.mp4 b.mp4@5-12 c.mp4 -o boat.mp4 --crossfade 1 --title "船"',
    note: "多段素材按顺序拼成一条，尺寸、帧率与声音自动对齐，段与段之间交叉淡化，标题压在前几秒。",
    image: "./brand/example-4.jpg",
  },
];

export type ToolCategory = "剪辑" | "画面" | "声音" | "字幕" | "分析" | "交付";

export interface Tool {
  name: string;
  desc: string;
  cat: ToolCategory;
}

export const TOOL_CATEGORIES: ToolCategory[] = ["剪辑", "画面", "声音", "字幕", "分析", "交付"];

export const TOOLS: Tool[] = [
  { name: "audio", cat: "声音", desc: "清理人声、铺音乐、调电平，淡入淡出、声像与声道" },
  { name: "background", cat: "画面", desc: "纯色或渐变的背景片段，也可以透明" },
  { name: "batch", cat: "交付", desc: "对一个文件夹里的每个文件做同样的步骤；做过的不会再做" },
  { name: "broll", cat: "剪辑", desc: "插播另一段画面再切回来，主线时间线保持不变" },
  {
    name: "caption",
    cat: "字幕",
    desc: "从 SRT、ASS、文本或语音生成字幕，烧进画面或做成字幕轨；多个智能体可以分工",
  },
  { name: "check", cat: "交付", desc: "检查文件是否符合平台或你的规则：时长、画幅、大小、响度" },
  {
    name: "color",
    cat: "画面",
    desc: "曝光、对比度、白平衡、曲线、LUT、HDR 转 SDR、修正错误的色彩标签",
  },
  { name: "crop", cat: "画面", desc: "保留画面中的一个矩形；也是 fit --rect 的独立命名版" },
  { name: "cropdetect", cat: "画面", desc: "找出黑边，以及去掉黑边后的矩形" },
  { name: "cut", cat: "剪辑", desc: "保留一段或多段，能直拷时就不编码；可按时间、节拍或词来切" },
  { name: "deinterlace", cat: "画面", desc: "把隔行扫描素材变成逐行" },
  { name: "denoise", cat: "画面", desc: "减少画面噪点与颗粒" },
  { name: "export", cat: "交付", desc: "交付文件：平台预设、指定编码，或压到不超过指定大小" },
  { name: "fit", cat: "画面", desc: "换尺寸、画幅或时长：裁切、黑边、模糊填充、缩放、旋转" },
  { name: "freeze", cat: "剪辑", desc: "把某一帧定格几秒" },
  { name: "graphics", cat: "字幕", desc: "标题、人名条、章节、倒计时与进度条，绘制并做动画" },
  { name: "grid", cat: "画面", desc: "多段画面并排拼进一张图" },
  { name: "insert", cat: "剪辑", desc: "把一张静态图片做成片段，带缓慢推近或漂移" },
  { name: "join", cat: "剪辑", desc: "多段依次拼接，可加转场；尺寸、帧率与声音自动对齐" },
  { name: "look", cat: "分析", desc: "用一张图展示整段视频，或其中一段里有什么" },
  { name: "loop", cat: "剪辑", desc: "把片段重复指定次数或凑到指定时长，可往返播放、无接缝" },
  { name: "loudness", cat: "声音", desc: "两遍处理设定响度（EBU R128），也可以只测量" },
  { name: "metadata", cat: "交付", desc: "章节、标题、作者等标签；不重新编码" },
  { name: "multicam", cat: "剪辑", desc: "按声音对齐多个机位，并在它们之间切换" },
  { name: "overlay", cat: "画面", desc: "把 Logo、文字或另一段视频叠到画面上；支持绿幕" },
  { name: "pad", cat: "剪辑", desc: "在片段前后补黑场与静音" },
  { name: "probe", cat: "分析", desc: "文件是什么：时长、尺寸、帧率、编码、色彩、关键帧" },
  { name: "proxy", cat: "交付", desc: "生成一份小体积的工作副本" },
  { name: "redact", cat: "画面", desc: "对矩形区域做模糊、马赛克或填充" },
  { name: "render", cat: "交付", desc: "把整份剪辑写进一个项目文件后渲染" },
  { name: "report", cat: "交付", desc: "生成一页交付报告：前后对比、响度、检查项、命令" },
  { name: "reverse", cat: "剪辑", desc: "倒放，声音一起倒" },
  { name: "scenes", cat: "分析", desc: "找出切点、响亮的瞬间、人声与节拍，并推荐高光片段" },
  { name: "sequence", cat: "剪辑", desc: "编号图片合成视频" },
  { name: "silence", cat: "声音", desc: "去掉静音与口头语，或者只把它们列出来" },
  { name: "speedramp", cat: "剪辑", desc: "同一片段里用不同的速度" },
  { name: "sphere", cat: "画面", desc: "从 360° 视频里取一块平面视角" },
  { name: "stabilize", cat: "画面", desc: "让晃动的画面稳定下来" },
  { name: "straighten", cat: "画面", desc: "把倾斜的画面转正，任意角度" },
  { name: "sync", cat: "声音", desc: "按声音对齐两段录制" },
  { name: "verify", cat: "交付", desc: "用你自己的素材把工具跑一遍，看哪些通过" },
  { name: "waveform", cat: "声音", desc: "把声音做成动态图：波形或频谱" },
];

export interface Setting {
  name: string;
  desc: string;
}

export const SETTINGS: Setting[] = [
  {
    name: "FFMPEG_SKILL_ROOTS",
    desc: "允许读写的文件夹，用 : 分隔（Windows 用 ;）：所有读写都必须落在其中一个里",
  },
  {
    name: "FFMPEG_SKILL_READ_ONLY",
    desc: "设为 1：probe、check 与 cropdetect 不写任何文件",
  },
  {
    name: "FFMPEG_SKILL_TIMEOUT",
    desc: "单次 FFmpeg 运行最多可用的秒数，默认 1800；0 表示不限",
  },
  {
    name: "FFMPEG_SKILL_HW",
    desc: "设为 1：单点工具用显卡编码，等同 --hw",
  },
  {
    name: "FFMPEG_SKILL_ENCODE",
    desc: "单点工具如何编码：codec=h264,quality=18,preset=medium,hw=0；加上 locked 后任何调用都不得另选",
  },
  {
    name: "FFMPEG_SKILL_EMOJI_ASSETS",
    desc: "emoji 图片文件夹（如 1f389.png），供 caption 与 graphics 替代系统 emoji",
  },
  {
    name: "FFMPEG_SKILL_CACHE",
    desc: "缓存听到与看到的分析结果的位置；off 表示不保留",
  },
  {
    name: "FFMPEG_SKILL_EXTENSIONS",
    desc: "受信任的 CLI 兼容提供者所在的绝对路径文件夹",
  },
  {
    name: "FFMPEG_SKILL_ENGINE",
    desc: "CLI 启动兼容提供者时传入的当前二进制路径",
  },
  {
    name: "FFMPEG_SKILL_WORKERS",
    desc: "受信任的本地推理 worker 文件夹，每个领域一个可执行文件",
  },
  {
    name: "FFMPEG_SKILL_MODEL_PYTHON",
    desc: "未配置 worker 文件夹时，运行可选模型包所用的 Python 解释器绝对路径",
  },
  {
    name: "FFMPEG_SKILL_HYPERFRAMES_CLI",
    desc: "受信任的 hyperframes.mjs 入口绝对路径，用于渲染",
  },
  {
    name: "FFMPEG_SKILL_MODELS",
    desc: "语音模型存放的位置",
  },
  {
    name: "FFMPEG_SKILL_LISTENER",
    desc: "代替内置模型进行识别的程序命令行，例如 whisper-cli -m small.bin -ojf -of {out} -l {language:auto} -f {wav}",
  },
  {
    name: "FFMPEG_SKILL_USAGE_LOG",
    desc: "设为 1 或自定义文件路径：每次运行记一行，可用 doctor --usage 统计；不设则不记录",
  },
];

export interface BenchRow {
  name: string;
  right: string;
  tokens: string;
  time: string;
  calls: string;
  rightNum: number;
  tokensNum: number;
  secondsNum: number;
  callsNum: number;
  highlight: boolean;
}

export const BENCH_ROWS: BenchRow[] = [
  {
    name: "只用 FFmpeg",
    right: "70 / 72",
    tokens: "20,129",
    time: "3 分 32 秒",
    calls: "39",
    rightNum: 70,
    tokensNum: 20129,
    secondsNum: 212,
    callsNum: 39,
    highlight: false,
  },
  {
    name: "ffmpeg-skill 4.40",
    right: "67 / 72",
    tokens: "24,666",
    time: "5 分 30 秒",
    calls: "51",
    rightNum: 67,
    tokensNum: 24666,
    secondsNum: 330,
    callsNum: 51,
    highlight: false,
  },
  {
    name: "ffmpeg-skill 5.0",
    right: "72 / 72",
    tokens: "6,157",
    time: "2 分 16 秒",
    calls: "27",
    rightNum: 72,
    tokensNum: 6157,
    secondsNum: 136,
    callsNum: 27,
    highlight: true,
  },
];

export interface SpeedRow {
  job: string;
  v440: string;
  v50: string;
  v55: string;
  times: string;
}

export const SPEED_ROWS: SpeedRow[] = [
  {
    job: "整片先看全，再从 4 秒起推近",
    v440: "19.7 s（5 次调用）",
    v50: "6.1 s（3 次）",
    v55: "2.1 s（1 次）",
    times: "9.5×",
  },
  {
    job: "剪切、竖屏、字幕、响度一起做",
    v440: "90.7 s（3 次）",
    v50: "18.6 s（1 次）",
    v55: "18.3 s（1 次）",
    times: "5.0×",
  },
  { job: "设定响度", v440: "17.7 s", v50: "5.1 s", v55: "4.8 s", times: "3.7×" },
  { job: "去掉停顿", v440: "45.8 s", v50: "17.1 s", v55: "17.3 s", times: "2.6×" },
  { job: "竖屏做 Shorts", v440: "74.8 s", v50: "33.0 s", v55: "31.8 s", times: "2.4×" },
  { job: "取 30 秒，精确到帧", v440: "27.5 s", v50: "11.8 s", v55: "10.9 s", times: "2.5×" },
  { job: "给画面加字幕", v440: "59.5 s", v50: "31.3 s", v55: "31.8 s", times: "1.9×" },
  { job: "一张图看完整片", v440: "4.8 s", v50: "3.0 s", v55: "3.0 s", times: "1.6×" },
  { job: "让声音更响（短片）", v440: "0.87 s", v50: "0.80 s", v55: "0.43 s", times: "2.0×" },
  { job: "截取一段画面（短片）", v440: "1.24 s", v50: "1.11 s", v55: "0.79 s", times: "1.6×" },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "素材会离开我的电脑吗？",
    a: "内置的剪辑、人脸跟踪与语音识别都在本机运行。安装与下载语音模型需要联网。你的智能体、可选的外部引擎与渲染项目如何处理素材、转写与日志，需要单独确认。",
  },
  {
    q: "来源不明的上传也能打开吗？",
    a: "打开（哪怕只是探测或预览）之前先隔离运行环境：用更新到最新的 FFmpeg，断网、不携带凭据，输入只读，输出到单独的空目录，并限制 CPU、内存与磁盘。本工具不会替你创建沙箱。",
  },
  {
    q: "能识别哪些语言的字幕？",
    a: "按说话人实际使用的语言生成字幕，只要你的字体里有对应文字即可。语音模型用 `ffmpeg-skill setup speech` 获取一次（250 MB）；没有它也能出片，并会告诉你缺了什么。",
  },
  {
    q: "4.x 的 41 个工具去哪了？",
    a: "全部保留原名，用于需要精确控制某一件事的场合。日常剪辑由 `edit`、`make short`、`review` 三个命令覆盖，智能体不必再逐个记住它们。",
  },
  {
    q: "和 Remotion 是什么关系？",
    a: "互补。ffmpeg-skill 编辑你已有的素材；Remotion 用 React 组件渲染视频。",
  },
  {
    q: "要花多少钱？",
    a: "不花钱，MIT 许可。如果它帮你省了时间，可以通过 GitHub Sponsors 支持它继续维护。",
  },
];

export interface PlayOption {
  id: string;
  group: string;
  label: string;
  flag: string;
}

export const PLAY_GROUPS = ["范围", "画幅", "平台", "字幕", "声音", "时间", "光影", "输出"];

export const PLAY_OPTIONS: PlayOption[] = [
  { id: "fromto", group: "范围", label: "只要 0:15–0:25", flag: "--from 0:15 --to 0:25" },
  { id: "cut", group: "范围", label: "去掉 12–15 秒", flag: "--cut 12-15" },
  { id: "last", group: "范围", label: "只要最后 5 秒", flag: "--last 5" },

  { id: "frame916", group: "画幅", label: "竖屏 9:16", flag: "--frame 9:16" },
  { id: "frame11", group: "画幅", label: "方形 1:1", flag: "--frame 1:1" },
  { id: "bars", group: "画幅", label: "完整画面 + 黑边", flag: "--bars" },
  { id: "blur", group: "画幅", label: "模糊填充", flag: "--fit blur" },

  { id: "shorts", group: "平台", label: "Shorts", flag: "--for shorts" },
  { id: "tiktok", group: "平台", label: "TikTok", flag: "--for tiktok" },
  { id: "reels", group: "平台", label: "Reels", flag: "--for reels" },

  { id: "caps", group: "字幕", label: "自动字幕", flag: "--captions auto" },
  { id: "title", group: "字幕", label: "标题", flag: '--title "说出要改什么"' },
  { id: "text", group: "字幕", label: "文字贴片", flag: '--text "ANNA@1-4"' },

  { id: "lufs", group: "声音", label: "响度 -14 LUFS", flag: "--lufs -14" },
  { id: "clean", group: "声音", label: "去底噪与电流声", flag: "--clean" },
  { id: "music", group: "声音", label: "铺背景音乐", flag: "--music song.mp3" },
  { id: "mute", group: "声音", label: "静音", flag: "--mute" },

  { id: "nopause", group: "时间", label: "去掉停顿", flag: "--no-pauses" },
  { id: "noums", group: "时间", label: "去掉口头语", flag: "--no-ums" },
  { id: "speed", group: "时间", label: "2 倍速", flag: "--speed 2" },
  { id: "fade", group: "时间", label: "首尾淡入淡出", flag: "--fade 1" },

  { id: "bright", group: "光影", label: "调亮 +10%", flag: "--brightness +10%" },
  { id: "contrast", group: "光影", label: "对比度 +10%", flag: "--contrast +10%" },
  { id: "gray", group: "光影", label: "黑白", flag: "--grayscale" },

  { id: "maxmb", group: "输出", label: "不超过 10 MB", flag: "--max-mb 10" },
  { id: "smaller", group: "输出", label: "再小一点", flag: "--smaller" },
  { id: "gif", group: "输出", label: "输出 GIF", flag: "-o clip.gif" },
];

export const EXCLUSIVE_GROUPS: string[][] = [
  ["fromto", "cut", "last"],
  ["frame916", "frame11"],
  ["bars", "blur"],
  ["shorts", "tiktok", "reels"],
  ["maxmb", "smaller", "gif"],
];

const AUDIO_ACTIVE_FLAGS = ["lufs", "clean", "music"];

export function conflictsWith(id: string, selected: Set<string>): string[] {
  const conflicts: string[] = [];
  const group = EXCLUSIVE_GROUPS.find((items) => items.includes(id));
  if (group) {
    for (const item of group) {
      if (item !== id && selected.has(item)) conflicts.push(item);
    }
  }
  if (id === "mute") {
    for (const item of AUDIO_ACTIVE_FLAGS) {
      if (selected.has(item)) conflicts.push(item);
    }
  } else if (AUDIO_ACTIVE_FLAGS.includes(id) && selected.has("mute")) {
    conflicts.push("mute");
  }
  return conflicts;
}

export function buildCommand(selected: Set<string>): string {
  const gif = selected.has("gif");
  let command = `ffmpeg-skill edit talk.mp4 -o ${gif ? "clip.gif" : "out.mp4"}`;
  for (const group of PLAY_GROUPS) {
    for (const option of PLAY_OPTIONS) {
      if (option.group !== group) continue;
      if (!selected.has(option.id)) continue;
      if (option.id === "gif") continue;
      command += ` ${option.flag}`;
    }
  }
  return command;
}

export function buildAnswer(selected: Set<string>): string[] {
  const lines: string[] = [];
  const gif = selected.has("gif");
  const square = selected.has("frame11");
  const vertical =
    !square &&
    (selected.has("frame916") ||
      selected.has("shorts") ||
      selected.has("tiktok") ||
      selected.has("reels"));
  const size = vertical ? "1080×1920" : square ? "1080×1080" : "1920×1080";
  const trimmed = selected.has("nopause") || selected.has("noums");
  const length = selected.has("fromto") || selected.has("last") || trimmed ? "5.6" : "13.0";
  lines.push(gif ? "clip.gif" : "out.mp4");
  lines.push(`${size}, ${length} s, all 7 checks passed`);
  if (selected.has("fromto")) lines.push("trimmed to 0:15–0:25");
  if (selected.has("cut")) lines.push("cut 3.0 s: 12.0–15.0");
  if (selected.has("last")) lines.push("kept last 5.0 s");
  if (trimmed) lines.push("took out 7.4 of 13.0 s: 5 ums and the pauses");
  if (vertical) lines.push("face in the frame in 28 of 28 looks");
  if (selected.has("bars")) lines.push("full frame preserved with letterbox bars");
  if (selected.has("blur")) lines.push("full frame preserved with blurred backdrop");
  if (selected.has("caps")) lines.push("2 captions from whisper small");
  if (selected.has("title")) lines.push("title over the first seconds");
  if (selected.has("text")) lines.push('text overlay "ANNA" at 1.0–4.0 s');
  if (selected.has("lufs")) lines.push("loudness -14.1 LUFS");
  if (selected.has("clean")) lines.push("hum and noise out");
  if (selected.has("music")) lines.push("music under the voice, quieter while somebody speaks");
  if (selected.has("mute")) lines.push("sound muted");
  if (selected.has("speed")) lines.push("speed 2×, sound kept in step");
  if (selected.has("fade")) lines.push("1.0 s fade in and fade out");
  if (selected.has("gray")) lines.push("black and white");
  const tone: string[] = [];
  if (selected.has("bright")) tone.push("brightness +10%");
  if (selected.has("contrast")) tone.push("contrast +10%");
  if (tone.length > 0) lines.push(`tone adjusted: ${tone.join(", ")}`);
  if (selected.has("maxmb")) lines.push("9.4 MB, under the 10 MB limit");
  if (selected.has("smaller")) lines.push("re-encoded smaller for sharing");
  if (!gif) lines.push("before and after: out.png");
  return lines;
}
