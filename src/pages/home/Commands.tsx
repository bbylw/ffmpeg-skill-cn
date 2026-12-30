import { Terminal, type TermLine } from "../../components/CodeBlock";

interface CommandCard {
  name: string;
  sub: string;
  desc: string;
  lines: TermLine[];
  href: string;
  link: string;
}

const CARDS: CommandCard[] = [
  {
    name: "edit",
    sub: "说出要改什么",
    desc: "任意多条要求在一条命令里，按任意顺序。画面只编码一次，不管提了多少条。",
    lines: [
      {
        kind: "cmd",
        text: "ffmpeg-skill edit talk.mp4 -o out.mp4 --from 0:15 --to 0:25 \\\n  --frame 9:16 --captions auto --lufs -14",
      },
      { kind: "out", text: "out.mp4 · 1080×1920, 10.0 s, all 7 checks passed" },
    ],
    href: "#/docs/edit",
    link: "查看 edit 全部开关",
  },
  {
    name: "make short",
    sub: "一段讲话变成成片",
    desc: "去掉停顿和口头语，人脸留在竖屏里，逐词字幕跟着声音亮起，响度定在平台标准。太长时先列句子让你挑。",
    lines: [
      { kind: "cmd", text: "ffmpeg-skill make short talk.mp4 --max-seconds 8" },
      { kind: "out", text: "1 (1.7 s) Hey, hello there." },
      { kind: "out", text: "2 (1.6 s) Well, good morning." },
      {
        kind: "out",
        text: "4 (3.2 s) Artificial intelligence is changing how we work with video.",
      },
      {
        kind: "out",
        text: "without its pauses this is 20.7 s and may be 8 s: name the sentences to keep",
      },
      { kind: "out", text: "ffmpeg-skill make short talk.mp4 --keep NUMBERS" },
    ],
    href: "#/docs/make-short",
    link: "查看 make short 用法",
  },
  {
    name: "review",
    sub: "在浏览器里自己动手",
    desc: "划掉一个词，画面就在那里剪掉；拖动取景框、打标题、选颜色，所见即所得。Make it 直接导出，不调用智能体、不花 token。",
    lines: [
      { kind: "cmd", text: "ffmpeg-skill review talk.mp4" },
      { kind: "out", text: "编辑器在浏览器里打开，改完点 Make it 导出成片。" },
      { kind: "ok", text: "out.mp4 · 1080×1920, 5.6 s, all 7 checks passed" },
    ],
    href: "#/docs/review",
    link: "查看 review 编辑器",
  },
];

export function Commands() {
  return (
    <section className="section section--commands">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">02 / 三个命令</p>
          <h2 className="section-title">日常剪辑，只需要记住三个词。</h2>
          <p className="section-lede">
            41 个单点工具仍然都在，随时可以点名调用；但大多数时候，智能体只需要 edit、make short 和
            review。
          </p>
        </div>

        <div className="commands">
          {CARDS.map((card) => (
            <article className="cmd-card glass" key={card.name} data-reveal>
              <div className="cmd-card__copy">
                <div className="cmd-card__head">
                  <h3 className="cmd-card__name">
                    <span className="cmd-card__prompt">$</span> {card.name}
                  </h3>
                  <span className="cmd-card__sub">{card.sub}</span>
                </div>
                <p className="cmd-card__desc">{card.desc}</p>
                <a className="text-link cmd-card__link" href={card.href}>
                  {card.link}
                </a>
              </div>
              <Terminal
                lines={card.lines}
                title={`ffmpeg-skill ${card.name}`}
                className="cmd-card__term"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
