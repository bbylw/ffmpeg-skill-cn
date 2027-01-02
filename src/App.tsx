import { useCallback, useEffect, useRef } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { DOC_PAGES, useReveal, useRoute } from "./lib/site";
import Docs from "./pages/Docs";
import Home from "./pages/Home";

const HOME_TITLE = "ffmpeg-skill · 说一句要改什么，一条命令剪完";

export default function App() {
  const route = useRoute();
  const key = route.name === "home" ? "home" : `docs:${route.slug}`;
  const pendingSectionRef = useRef<string | null>(null);
  useReveal(key);

  useEffect(() => {
    if (route.name === "home") {
      document.title = HOME_TITLE;
    } else {
      const meta = DOC_PAGES.find((page) => page.slug === route.slug) ?? DOC_PAGES[0];
      document.title = `${meta.title} · ffmpeg-skill 文档`;
    }
  }, [route]);

  useEffect(() => {
    if (route.name === "home" && pendingSectionRef.current) {
      const targetId = pendingSectionRef.current;
      pendingSectionRef.current = null;
      let innerRaf = 0;
      const outerRaf = requestAnimationFrame(() => {
        innerRaf = requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
      return () => {
        cancelAnimationFrame(outerRaf);
        cancelAnimationFrame(innerRaf);
      };
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [key, route.name]);

  const goSection = useCallback((id: string) => {
    const onHome =
      window.location.hash === "" || window.location.hash === "#" || window.location.hash === "#/";
    if (!onHome) {
      pendingSectionRef.current = id;
      window.location.hash = "#/";
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const skipToMain = () => {
    const main = document.getElementById("main");
    main?.focus();
    main?.scrollIntoView({ behavior: "auto", block: "start" });
  };

  return (
    <div className="site">
      <button type="button" className="skip-link" onClick={skipToMain}>
        跳到正文
      </button>
      <Header route={route} onSection={goSection} />
      <main className="site-main" id="main" tabIndex={-1}>
        {route.name === "home" ? <Home onSection={goSection} /> : <Docs slug={route.slug} />}
      </main>
      <Footer />
    </div>
  );
}
