import { useEffect, useRef, useState } from "react";
import { copyText } from "../lib/site";
import { Icon } from "./Icons";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyButton({ text, label = "复制", className = "" }: CopyButtonProps) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const onCopy = async () => {
    const ok = await copyText(text);
    if (!ok) return;
    setDone(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1600);
  };

  return (
    <button
      type="button"
      className={`copy-btn${done ? " is-done" : ""}${className ? ` ${className}` : ""}`}
      onClick={onCopy}
      aria-label={done ? "已复制" : label}
    >
      <Icon name={done ? "check" : "copy"} size={14} />
      <span>{done ? "已复制" : label}</span>
    </button>
  );
}

interface CodeBlockProps {
  code: string;
  filename?: string;
  lang?: string;
}

export function CodeBlock({ code, filename, lang }: CodeBlockProps) {
  return (
    <div className="code">
      <div className="code__bar">
        <span className="code__name">{filename ?? lang ?? "bash"}</span>
        <CopyButton text={code} />
      </div>
      <pre className="code__pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export interface TermLine {
  text: string;
  kind?: "cmd" | "out" | "ok" | "warn";
}

interface TerminalProps {
  lines: TermLine[];
  title?: string;
  className?: string;
}

export function Terminal({ lines, title = "ffmpeg-skill", className = "" }: TerminalProps) {
  const plain = lines.map((line) => line.text).join("\n");
  return (
    <div className={`term${className ? ` ${className}` : ""}`}>
      <div className="term__bar">
        <span className="term__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="term__title">{title}</span>
        <CopyButton text={plain} />
      </div>
      <div className="term__body">
        {lines.map((line, index) => (
          <p key={index} className={`term__line term__line--${line.kind ?? "out"}`}>
            {line.kind === "cmd" ? <span className="term__prompt">$</span> : null}
            {line.kind === "ok" ? <span className="term__tick">✓</span> : null}
            <span>{line.text}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
