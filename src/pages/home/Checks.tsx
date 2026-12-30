import { Terminal, type TermLine } from "../../components/CodeBlock";
import { InlineText } from "../../components/InlineText";

const LINES: TermLine[] = [
  { kind: "cmd", text: 'ffmpeg-skill make short talk.mp4 --title "说出要改什么"' },
  { kind: "out", text: "talk_short.mp4" },
  { kind: "ok", text: "1080×1920, 5.6 s, all 7 checks passed" },
  { kind: "ok", text: "took out 7.4 of 13.0 s: 5 ums and the pauses" },
  { kind: "ok", text: "face in the frame in 28 of 28 looks" },
  { kind: "ok", text: "2 captions from whisper small" },
  { kind: "ok", text: "title over the first seconds" },
  { kind: "ok", text: "loudness -14.1 LUFS" },
  { kind: "out", text: "before and after: talk_short.png" },
];

const RULES = [
  {
    title: "写完，就重新打开",
    desc: "尺寸与画幅、时长、帧率、声音在不在、响度对不对、有没有超过你给的限制——每一项都是对成片的实际测量，不是照抄参数。",
  },
  {
    title: "没做好先说，没测到就说没测到",
    desc: "没做好的地方排在最前面；无法测量的项目会明确标成「未测量」，而不是当作通过。",
  },
  {
    title: "源文件永远不动",
    desc: "你的原片只读不写。已存在的文件只有加上 `--overwrite` 才会被替换，交付物和源文件始终分开。",
  },
];

export function Checks() {
  return (
    <section className="section section--checks" id="checks">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">04 / 自己验收</p>
          <h2 className="section-title">
            做没做好，
            <br />
            它自己先说。
          </h2>
          <p className="section-lede">
            不只生成命令。每个写出的文件都会被重新打开、逐项测量；每一条成片旁边还会留下这样一张前后对照图。
          </p>
        </div>

        <div className="checks">
          <div className="checks__term" data-reveal>
            <Terminal lines={LINES} title="ffmpeg-skill" />
          </div>
          <figure className="checks__figure glass" data-reveal>
            <img
              src="./brand/short.webp"
              alt="make short 写在成片旁边的对照图：左侧是 1280×720 的原片与保留区间，右侧是 1080×1920 的成片瞬间，底部是保留与剪掉的色条和各项测量结果"
              loading="lazy"
              width={1600}
              height={1000}
            />
            <figcaption>
              <span className="mono">talk_short.png</span> ——每次 make short
              都会写在成片旁边：保留了什么、剪掉了哪几秒、脸在不在框里、响度多少。
            </figcaption>
          </figure>
        </div>

        <div className="rules">
          {RULES.map((rule, index) => (
            <article className="rule glass" key={rule.title} data-reveal>
              <span className="rule__no">0{index + 1}</span>
              <h3>{rule.title}</h3>
              <p>
                <InlineText text={rule.desc} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
