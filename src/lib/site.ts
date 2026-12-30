import { useEffect, useState } from "react";

export type DocSlug =
  | "getting-started"
  | "edit"
  | "make-short"
  | "review"
  | "listeners"
  | "tools"
  | "settings"
  | "benchmarks"
  | "upgrade";

export interface DocPage {
  slug: DocSlug;
  label: string;
  title: string;
  blurb: string;
  group: string;
}

export const DOC_PAGES: DocPage[] = [
  {
    slug: "getting-started",
    label: "快速开始",
    title: "快速开始",
    blurb: "一条命令装好 skill 与 FFmpeg，然后直接对智能体说出你要改什么。",
    group: "开始",
  },
  {
    slug: "edit",
    label: "edit 命令",
    title: "edit：说出要改什么",
    blurb: "任意多条要求在一条命令里完成，画面只编码一次。这里是全部开关的对照表。",
    group: "使用",
  },
  {
    slug: "make-short",
    label: "make short",
    title: "make short：一段讲话变成成片",
    blurb: "去停顿、去口头语、人脸跟随竖屏、逐词字幕、响度，一次做完并逐项检查。",
    group: "使用",
  },
  {
    slug: "review",
    label: "review 编辑器",
    title: "review：在浏览器里自己动手",
    blurb: "划掉一个词就在那里剪掉；拖动画面、改标题、选颜色，成片自己导出。",
    group: "使用",
  },
  {
    slug: "listeners",
    label: "语音与监听器",
    title: "语音识别与监听器",
    blurb: "内置 Whisper small，也可以接入 whisper.cpp、faster-whisper、Parakeet 或你自己的脚本。",
    group: "使用",
  },
  {
    slug: "tools",
    label: "工具参考",
    title: "工具参考",
    blurb: "41 个单点工具加一个 render：每个只做一件事，做到精确。",
    group: "参考",
  },
  {
    slug: "settings",
    label: "环境变量",
    title: "环境变量与边界",
    blurb: "路径白名单、只读模式、超时、缓存、监听器与用量记录，全部可选。",
    group: "参考",
  },
  {
    slug: "benchmarks",
    label: "基准测试",
    title: "基准测试：实测，不靠感觉",
    blurb: "同样的 24 个请求，三种做法各做三遍；成片被测量，智能体的自述不算数。",
    group: "参考",
  },
  {
    slug: "upgrade",
    label: "从 4.x 升级",
    title: "从 4.x 升级到 5.x",
    blurb: "Python 换成了 Rust，41 个工具全部保留原名；日常剪辑收拢成三个命令。",
    group: "参考",
  },
];

export const DOC_GROUPS: { name: string; slugs: DocSlug[] }[] = [
  { name: "开始", slugs: ["getting-started"] },
  { name: "使用", slugs: ["edit", "make-short", "review", "listeners"] },
  { name: "参考", slugs: ["tools", "settings", "benchmarks", "upgrade"] },
];

export type Route = { name: "home" } | { name: "docs"; slug: DocSlug };

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#\/?/, "").replace(/\/$/, "");
  const match = /^docs\/([a-z-]+)$/.exec(path);
  if (match) {
    const slug = match[1] as DocSlug;
    if (DOC_PAGES.some((page) => page.slug === slug)) {
      return { name: "docs", slug };
    }
  }
  return { name: "home" };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export function useReveal(key: string) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (nodes.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [key]);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}
